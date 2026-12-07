"""Run the section 11 analytical examples, factorial ablations and transfer checks."""
import math
from itertools import product
from scientific_agent_lab import incline, pulley, replay

def rc_step(t_s, resistance_ohm, capacitance_f, initial_v, supply_v):
    """Ideal series RC after a constant voltage step. Current into capacitor positive."""
    if not all(math.isfinite(x) for x in (t_s, resistance_ohm, capacitance_f, initial_v, supply_v)):
        raise ValueError("Use finite SI values")
    if t_s < 0 or resistance_ohm <= 0 or capacitance_f <= 0:
        raise ValueError("Time must be nonnegative and R and C positive")
    tau = resistance_ohm * capacitance_f
    remaining = math.exp(-t_s / tau)
    voltage = supply_v + (initial_v - supply_v) * remaining
    current = (supply_v - initial_v) * remaining / resistance_ohm
    return {"tau_s": tau, "v_cap_V": voltage, "i_A": current}

def transport_time(value, unit, use_contract):
    if not use_contract:
        return value  # parent assumes every reported number is already in seconds
    return value * {"s": 1.0, "ms": 1e-3}[unit]

def benchmark():
    static, sliding = incline(30), incline(30, sliding=True)
    disk, light = pulley(2), pulley(0)
    charge = rc_step(1, 10000, .0001, 0, 5)
    discharge = rc_step(1, 10000, .0001, 5, 0)
    assert static["a"] == 0 and math.isclose(sliding["a"],2.3562872366623964)
    assert disk["T2"] > disk["T1"] and disk["a"] < light["a"]
    assert math.isclose(disk["a"], 3.27) and math.isclose(light["a"],3.924)
    assert math.isclose(charge["v_cap_V"],5*(1-1/math.e))
    assert math.isclose(discharge["v_cap_V"],5/math.e)
    assert math.isclose(charge["i_A"], -discharge["i_A"])
    # Transfer the handoff rule to new quantities and representations.
    # Independent expected voltages at t=0, tau and 2*tau for R*C=1 s.
    cases=[(0,"s",0.),(1000,"ms",5*(1-1/math.e)),(2,"s",5*(1-math.exp(-2)))]
    transfer={}
    for contract in (False,True):
        errors=[abs(rc_step(transport_time(v,u,contract),10000,.0001,0,5)["v_cap_V"]-ref) for v,u,ref in cases]
        transfer[str(contract)]={"correct":sum(error<1e-9 for error in errors),"absolute_errors_V":errors}
    assert [transfer[str(b)]["correct"] for b in (False,True)] == [2,3]
    ablations=[]
    for skill,protocol,roster in product((False,True),repeat=3):
        error,calls=replay(skill,protocol,roster)
        ablations.append({"skill":skill,"protocol":protocol,"roster":roster,"mean_absolute_error_m_s2":error,"extra_calls":calls})
    return {"ramp_from_rest":static,"ramp_already_sliding":sliding,"massive_pulley":disk,
            "massless_pulley":light,"charging":charge,"discharging":discharge,
            "ablations":ablations,"rc_handoff_transfer":transfer}

if __name__ == "__main__":
    import json
    print(json.dumps(benchmark(),indent=2))

