"""Deterministic undergraduate mechanics teaching models; SI units, no model calls."""
from math import sin, cos, radians, isfinite
from itertools import product

G = 9.81

def incline(angle, *, reference="horizontal", sliding=False, mass=2., mu_s=.65, mu_k=.30):
    """Downslope positive. Sliding denotes an object initially moving downhill."""
    if reference not in ("horizontal", "vertical"):
        raise ValueError("State the angle reference")
    if not all(isfinite(x) for x in (angle,mass,mu_s,mu_k)) or not (0<=angle<=90 and mass>0 and 0<=mu_k<=mu_s):
        raise ValueError("Use a physical angle, mass and coefficients")
    theta = angle if reference=="horizontal" else 90-angle
    t = radians(theta)
    down, normal = mass*G*sin(t), mass*G*cos(t)
    capacity = mu_s*normal
    sticks = not sliding and down<=capacity+1e-12*mass*G
    friction = down if sticks else mu_k*normal
    return dict(theta=theta,normal=normal,demand=down,capacity=capacity,friction=friction,
                a=(down-friction)/mass,regime="static" if sticks else "kinetic")

def pulley(disk_mass, angle=30., m1=2., m2=3.):
    """Uniform disk, taut massless string, no slip; positive down for m2."""
    if not all(isfinite(x) for x in (disk_mass,angle,m1,m2)) or not (m1>0 and m2>0 and disk_mass>=0 and 0<=angle<=90):
        raise ValueError("Invalid masses or incline")
    along=m1*G*sin(radians(angle))
    a=(m2*G-along)/(m1+m2+disk_mass/2)
    return dict(disk_mass=disk_mass,a=a,T1=along+m1*a,T2=m2*(G-a))

def replay(static_check, angle_handoff, recruit):
    """Ablate three fixed policies on the same nine synthetic cases. Error in m/s²."""
    differences=[]
    calls=0
    for angle in (18,30,46):
        reference=incline(angle)["a"]
        prediction=incline(angle,sliding=not static_check)["a"]
        differences.append(abs(prediction-reference))
        reference=incline(angle,reference="vertical",sliding=True,mu_k=.2)["a"]
        prediction=incline(angle,reference="vertical" if angle_handoff else "horizontal",sliding=True,mu_k=.2)["a"]
        differences.append(abs(prediction-reference))
    for mass in (0,2,4):
        reference=pulley(mass)["a"]
        prediction=pulley(mass if recruit else 0)["a"]
        calls+=int(recruit and mass>0)
        differences.append(abs(prediction-reference))
    return sum(differences)/len(differences),calls

if __name__=="__main__":
    import argparse, json
    from pathlib import Path
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--export",type=Path,help="Write the shared browser and animation cases")
    args=parser.parse_args()
    if args.export:
        data=dict(ramp=[incline(i) for i in range(61)],
                  angles=[incline(30,reference=ref,sliding=True,mu_k=.2) for ref in ("horizontal","vertical")],
                  pulley=[pulley(i/2) for i in range(13)])
        args.export.write_text(json.dumps(data,indent=1)+"\n",encoding="utf8")
    for bits in product((False,True),repeat=3):
        print(bits,replay(*bits))

