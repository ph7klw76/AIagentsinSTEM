"""Replay the finite-matrix certificates and export every cell for inspection.

Usage: python export_field_witnesses.py Source_and_Data.zip field_witnesses.zip
Requires Python 3.10+, NumPy and SciPy. No PySCF calculation is run here.
"""
import argparse
import hashlib
import io
import json
import os
import platform
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


ARCHIVE_SHA256 = '16101f65d049b1c743ad8a2d40535ca57a9c879fa43565b0ec75325a1e49be35'


def encode(value):
    return (json.dumps(value, indent=2, allow_nan=False) + '\n').encode('utf-8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    if args.archive.resolve() == args.output.resolve():
        parser.error('Choose a separate destination file.')
    if hashlib.sha256(args.archive.read_bytes()).hexdigest() != ARCHIVE_SHA256:
        raise ValueError('The input differs from the pinned research archive.')
    for key in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'MKL_NUM_THREADS', 'BLIS_NUM_THREADS'):
        os.environ[key] = '1'
    import numpy as np
    import scipy

    documents = {}
    index = {
        'input_archive_sha256': ARCHIVE_SHA256,
        'environment': {'python': platform.python_version(), 'numpy': np.__version__, 'scipy': scipy.__version__},
        'scope': 'Stored binary64 H0 and V, fixed-nuclei total energy, t in [-1,1].',
        'field': 'F=t*radius*direction/norm(direction) in atomic units; coordinates in bohr; Cartesian origin (0,0,0).',
        'root_sector': 'All determinants with the declared Nalpha-Nbeta (spin), no further spin or parity projection.',
        'enclosure': 'For each real field coordinate on the cell, the energy is within outward_error_microEh of the model readout in microhartrees. The model readout in Eh is overlap.compile_model(model)(t).',
        'cases': [],
    }
    with ZipFile(args.archive) as source, TemporaryDirectory() as temporary:
        root = Path(temporary)
        for name in ('universal/solver/overlap.py', 'universal/solver/verify_overlap.py', 'transfer/threefold/boxes.py'):
            path = root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(source.read('discovery/' + name))
        sys.path.insert(0, str(root / 'universal/solver'))
        from overlap import fit, compile_model
        from verify_overlap import verify
        for dataset in ('evaluation', 'reserve'):
            prefix = 'discovery/universal/' + dataset + '/'
            protocol = json.loads(source.read(prefix + 'protocol.json'))
            references = {row['id']: row for row in json.loads(source.read(prefix + 'reference.json'))['cases']}
            for case in protocol['cases']:
                name = case['id']
                matrix_path = prefix + 'matrices/' + name + '.npz'
                matrix_bytes = source.read(matrix_path)
                with np.load(io.BytesIO(matrix_bytes), allow_pickle=False) as matrix:
                    h, v = matrix['H0'], matrix['V']
                entry = dict(case, dataset=dataset, dimension=len(h), matrix_member=matrix_path,
                             matrix_sha256=hashlib.sha256(matrix_bytes).hexdigest(),
                             AO_root_spot_check=references[name]['independent'], models={})
                for method in (('overlap', 'weyl') if dataset == 'reserve' else ('overlap',)):
                    model_name = name + '_' + method + '.json'
                    if dataset == 'reserve':
                        model = json.loads(source.read(prefix + model_name))
                    else:
                        model = fit(h, v)
                    bounds = verify(h, v, model)
                    prediction = compile_model(model)
                    records = []
                    for cell, bound in zip(model['cells'], bounds, strict=True):
                        t = (cell['a'] + cell['b']) / 2
                        records.append({'t_interval': [cell['a'], cell['b']],
                                        'outward_error_microEh': bound,
                                        'midfield_t': t, 'midfield_readout_Eh': float(prediction(t))})
                    model_path = dataset + '/' + model_name
                    documents[model_path] = encode(model)
                    entry['models'][method] = {'file': model_path, 'sha256': hashlib.sha256(documents[model_path]).hexdigest(),
                                              'provenance': 'archived coefficients' if dataset == 'reserve' else 'fit reconstructed from archived pencil',
                                              'cells': records}
                index['cases'].append(entry)
    documents['index.json'] = encode(index)
    with ZipFile(args.output, 'w') as output:
        for name, data in sorted(documents.items()):
            output.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED, compresslevel=6)
    print(f'{len(index["cases"])} pencils, {len(documents) - 1} checked models; SHA-256 ' +
          hashlib.sha256(args.output.read_bytes()).hexdigest())


if __name__ == '__main__':
    main()
