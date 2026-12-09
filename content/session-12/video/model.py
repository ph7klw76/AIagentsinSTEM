"""Canonical numerical examples used by the video diagrams; see the research archive for FCI."""
from fractions import Fraction as F
from math import ceil, comb, log2

def two_level(p, gap):
    if not 0<=p<=1 or gap<=0:
        raise ValueError("Excited-state probability must be in [0,1] and the gap positive")
    return p*gap

def fixed_lower(n):
    b=F("0.08715037")
    missing=F("0.00000108")/F("0.00260")
    required=1-missing
    rank=0
    for j in range(n+1):
        weight=(1-b)**(n-j)*b**j
        count=min(comb(n,j),ceil(required/weight))
        rank+=count
        required-=count*weight
        if required<=0:
            return rank

def render_data():
    s=.825699243
    b=(1-s)/2
    rate=-b*log2(b)-(1-b)*log2(1-b)
    assert fixed_lower(32)==38982644
    overlap_cap=F("0.825699245")
    gram_floor=(1-overlap_cap)/(1+overlap_cap)
    minimum_loss=gram_floor/33
    loss_budget=F(".00000108")/F(".00260")
    assert minimum_loss>loss_budget and gram_floor>F(".09547")
    assert comb(4+3-1,3-1)==15 and 3**4==81
    assert two_level(.25,4)==1 and abs(two_level(.01,2)-.02)<1e-12
    examples=[[2,-1,-1],[-2,1,1]]
    assert [sum(x*x for x in row)/3 for row in examples]==[2,2]
    return {"rank":fixed_lower(32),"sorted":33,"overlap":s,"rate":rate,
            "mixtureWeights":[1-b,b],"overlapCap":float(overlap_cap),
            "gramFloor":float(gram_floor),"minMeanLoss":float(minimum_loss),
            "lossBudget":float(loss_budget),"histogramsThreeLettersFourSites":comb(6,2),
            "methane":{"example":examples,"invariant":.01647826763928606,"radial":219.72539528292145},
            "field":[["H₃ radical",58.88793,77.37971],["Stretched H₄",14.12374,37.22428]]}

if __name__=="__main__":
    import argparse,json
    from pathlib import Path
    p=argparse.ArgumentParser();p.add_argument("--output",type=Path)
    target=p.parse_args().output
    result=json.dumps(render_data(),indent=2,ensure_ascii=False)
    if target:
        target.write_text(result+"\n",encoding="utf-8",newline="\n")
    else:
        print(result)
