"""Offline teaching replay derived from the lecture specification. All data are synthetic."""
from math import cos, hypot, radians, sqrt
from random import Random
from statistics import mean

def make_cases(seed, count):
    rng = Random(seed)
    cases = []
    for i in range(count):
        latent = [rng.uniform(-85, 85) for _ in range(4)]
        directional = i % 4 >= 2
        unit = "eV" if i % 2 else "meV"
        angles = [rng.uniform(0, 70) if directional else 0 for _ in latent]
        inputs = [j/1000 if unit == "eV" else j for j in latent]
        reference = hypot(*(j*cos(radians(a)) for j,a in zip(latent,angles))) / sqrt(len(latent))
        cases.append((inputs, unit, directional, angles, reference))
    return cases

def execute(case, policy):
    values, unit, directional, angles, _ = case
    rms, send_unit, geometry = policy
    call = geometry == "always" or (geometry == "conditional" and directional)
    scale = 1000 if send_unit and unit == "eV" else 1
    projected = [v*scale*(cos(radians(a)) if call else 1) for v,a in zip(values,angles)]
    output = sqrt(mean(j*j for j in projected)) if rms else abs(mean(projected))
    return output, int(call)

def assess(cases, policy):
    pairs = [execute(case, policy) for case in cases]
    return mean(abs(pair[0]-case[-1]) for pair,case in zip(pairs,cases)), sum(p[1] for p in pairs)

def replay(seed=17, geometry_budget=48):
    train, validation, test = [make_cases(seed+k,n) for k,n in enumerate((48,48,96))]
    parent = (False,False,"never")
    proposals = [(True,False,"never"),(True,True,"never"),(True,True,"conditional"),(True,True,"always")]
    log = []
    for candidate in proposals:
        old, old_calls = assess(validation,parent)
        new, calls = assess(validation,candidate)
        accept = calls<=geometry_budget and (old-new >= .25 or (abs(old-new)<1e-10 and calls<old_calls))
        log.append((candidate,round(new,3),calls,accept))
        if accept:
            parent = candidate
    # The candidate menu is predefined. Development cases serve as a baseline diagnostic.
    return dict(development=assess(train,(False,False,"never")),validation=log,
                frozen_policy=parent,test=assess(test,parent),baseline_test=assess(test,(False,False,"never")))

if __name__ == "__main__":
    from argparse import ArgumentParser
    parser=ArgumentParser()
    parser.add_argument("--seed",type=int,default=17)
    parser.add_argument("--geometry-budget",type=int,default=48)
    args=parser.parse_args()
    for label,value in replay(args.seed,args.geometry_budget).items():
        print(label,value)

