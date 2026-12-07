"""Two equally probable, real coupling snapshots under one fixed rate prefactor."""
from math import isfinite
from statistics import fmean

def coupling_pair(mean_mev=20, spread_mev=10):
    if not all(isfinite(x) for x in (mean_mev, spread_mev)) or spread_mev < 0:
        raise ValueError("Use finite energies and a nonnegative half-spread in meV")
    samples = [mean_mev - spread_mev, mean_mev + spread_mev]
    mean_square = fmean(x*x for x in samples)
    squared_mean = fmean(samples)**2
    return dict(samples=samples, mean_square=mean_square, squared_mean=squared_mean,
                relative_shortfall=(mean_square-squared_mean)/mean_square if mean_square else None)

def paired_gain(parent, candidate):
    if len(parent)!=len(candidate) or not parent:
        raise ValueError("Supply one parent and candidate error for each matched compound")
    changes = [a-b for a,b in zip(parent,candidate)]
    return fmean(changes), changes

