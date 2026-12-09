"""Session 12. Refit the models and check the finite rank argument with standard Python."""
import argparse
import hashlib
import json
import math
from fractions import Fraction
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
SOURCE_COMMIT = "38d93c2e737af3ae6abdf83a805d818527fa8153"
ARCHIVE_INPUTS = {
    "universal/limits/sorting.json": "4d1f4777016351b53f8430cc5e7044f35bbe89ed1427b560a629a75fd8e90a1a",
    "transfer/methane_example/results.json": "605fd751e3e8bb756db2d5f3bbe6cea9b15b9586d504515c6e6cada8fe537cd5",
    "universal/solver/verified_cost.json": "1f7aab0c4f7a0580c93d3398090b02b56dc894fd00d25a06c8bd6c34ee9df247",
}


def read_archive(path):
    """Extract measured inputs and comparison targets from the research snapshot."""
    with ZipFile(path) as archive:
        def read(member):
            raw = archive.read("discovery/" + member)
            if hashlib.sha256(raw).hexdigest() != ARCHIVE_INPUTS[member]:
                raise ValueError(f"Archive member differs from the published run: {member}")
            return json.loads(raw)

        methane = read("transfer/methane_example/results.json")
        costs = read("universal/solver/verified_cost.json")
        ranks = read("universal/limits/sorting.json")
        result = {
            "source_commit": SOURCE_COMMIT,
            "published_fixed_rank_bounds": {
                str(row["n"]): row["unpermuted_shared_ritz_dimension_lower"] for row in ranks
            },
            "anchors": [[row["radius_bohr"], row["theta_rad"], row["energy_Eh"]]
                        for row in methane["anchors"]],
            "held": [[row["radius_bohr"], row["theta_rad"], row["fci_Eh"],
                      row["abs_error_microEh"], row["radial_error_microEh"]]
                     for row in methane["held"]],
            "field": [[row["id"], row["methods"]["overlap"]["complete_1024_ms"],
                       row["methods"]["weyl"]["complete_1024_ms"]] for row in costs],
        }
    return result


def ranks(n):
    # Conservative decimal endpoints from the local H2 spectral and overlap checks.
    # gamma and all three energy terms are in hartree. Projection loss is dimensionless.
    eps = Fraction("0.000001")
    eta = Fraction("0.00000004")
    gamma = Fraction("0.00260")
    delta = (eps + 2 * eta) / gamma
    b = Fraction("0.08715037")      # conservative lower bound on (1-s)/2
    s = Fraction("0.825699245")     # upper bound on the local overlap
    kappa = (1 - s) / (1 + s)
    # Descending probabilities of the averaged product states, grouped by multiplicity.
    mass_needed = 1 - delta
    count = 0
    for j in range(n + 1):
        copies = math.comb(n, j)
        mass_per_vector = (1 - b) ** (n - j) * b ** j
        used = min(copies, math.ceil(mass_needed / mass_per_vector))
        count += used
        mass_needed -= used * mass_per_vector
        if mass_needed <= 0:
            break
    histograms = n + 1
    sorted_lower = histograms - math.floor(histograms * delta / kappa)
    return count, sorted_lower, histograms


def methane_models(anchors):
    # Opposite angular extremes have the same u and opposite v.
    # Their mean fixes the radial curve. Their difference fixes the angular coefficient.
    points = {(r, round(theta, 9)): e for r, theta, e in anchors}
    base = points[0.0, 0.0]
    radial = []
    angular = []
    for r in (0.04, 0.08):
        u = (r / 0.08) ** 2
        v_max = (r / 0.08) ** 3 / math.sqrt(2)
        plus = points[r, 0.0] - base
        minus = points[r, round(math.pi / 3, 9)] - base
        radial.append((u, (plus + minus) / (2 * u)))
        angular.append((u, (plus - minus) / (2 * v_max)))

    def line(points, u):
        (u0, y0), (u1, y1) = points
        return y0 + (u - u0) * (y1 - y0) / (u1 - u0)

    def predict(r, theta):
        x = r / 0.08
        u = x * x
        v = x ** 3 * math.cos(3 * theta) / math.sqrt(2)
        even = u * line(radial, u)
        return base + (even + v * line(angular, u)), base + even

    return predict


def run(data, sites):
    fixed, lower, upper = ranks(sites)
    recorded = data["published_fixed_rank_bounds"].get(str(sites))
    if recorded is not None and fixed != recorded:
        raise ArithmeticError("Fixed-chart bound disagrees with the archived rational check")
    noun = "site" if sites == 1 else "sites"
    print(f"H2, {sites} {noun}: fixed shared rank >= {fixed:,}")
    if lower == upper:
        print(f"Sorted shared rank = {upper:,}")
    else:
        print(f"Sorted shared rank lies in [{lower:,}, {upper:,}] by these bounds")

    predict = methane_models(data["anchors"])
    for r, theta, reference in data["anchors"]:
        if abs(predict(r, theta)[0] - reference) > 2e-13:
            raise ArithmeticError("Invariant fit does not reproduce a training energy")
    errors = []
    for r, theta, reference, reported_full, reported_radial in data["held"]:
        full, radial = predict(r, theta)
        pair = abs(full - reference) * 1e6, abs(radial - reference) * 1e6
        # This implementation recovers the coefficients through even/odd pairs.
        # The archived PySCF example uses a general five-by-five linear solve.
        if max(abs(pair[0] - reported_full), abs(pair[1] - reported_radial)) > 1e-7:
            raise ArithmeticError(f"Independent fit disagrees at R={r}, theta={theta}")
        errors.append(pair)
    full_max, radial_max = map(max, zip(*errors))
    print(f"Methane, {len(errors)} held geometries: maximum error (microhartree)")
    print(f"  symmetry fit {full_max:.7f}; radial fit {radial_max:.7f}")
    print("Field curves, 1,024 queries: stored audited time (ms), Weyl / overlap")
    for molecule, overlap_ms, weyl_ms in data["field"]:
        print(f"  {molecule:6s} {weyl_ms:7.2f} / {overlap_ms:7.2f} = {weyl_ms/overlap_ms:.3f}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sites", type=int, default=32,
                        help="H2 sites to check (1–256; this cap keeps the classroom calculation short)")
    parser.add_argument("--archive", type=Path,
                        help="read the original Source_and_Data.zip instead of the compact data")
    parser.add_argument("--export-data", type=Path,
                        help="write the classroom data from --archive at this path")
    args = parser.parse_args()
    if not 1 <= args.sites <= 256:
        parser.error("--sites must be between 1 and 256")
    if args.export_data and not args.archive:
        parser.error("--export-data requires --archive")
    if args.archive:
        data = read_archive(args.archive)
    else:
        data = json.loads((HERE / "evidence/lab-data.json").read_text(encoding="utf-8"))
    if args.export_data:
        args.export_data.write_bytes((json.dumps(data, indent=2) + "\n").encode("utf-8"))
    run(data, args.sites)


if __name__ == "__main__":
    main()
