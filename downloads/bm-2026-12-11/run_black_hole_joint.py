#!/usr/bin/env python3
"""One evidence graph, with explicit special-relativistic and GR calibration branches."""
import contextlib
import importlib.util
import io
import json
import math
from pathlib import Path
import sys

C=299792458
H=(-2161414.92636,-3834695.17889,4600350.22664)
L=(-74276.0447238,-5496283.71971,3224257.01744)
BOUND_MS=1000*math.dist(H,L)/C
# EHT Paper VI, Table 7. Bounds are quoted ranges, not joint posteriors.
ANGULAR_RADIUS_UAS={"stellar":[3.62-.34,3.62+.60],"gas":[2.05-.16,2.05+.48]}
# EHT Paper I GRMHD-based period-specific calibration. Not exact for our estimator.
SCALE={"quoted_nominal":[10.7,11.5],"sensitivity_expansion":[10.7*.9,11.5*1.1]}
SOURCES={
 "detector_coordinates":"https://lscsoft.docs.ligo.org/lalsuite/7.26/lal/group___detector_constants.html",
 "GW150914":"https://dcc.ligo.org/LIGO-G1600204-v6/public",
 "GW170814":"https://dcc.ligo.org/LIGO-P1700341/public",
 "M87*":"https://github.com/eventhorizontelescope/2019-D01-01",
 "M87_dynamics":"https://doi.org/10.3847/2041-8213/ab1141",
 "GRMHD_scale":"https://doi.org/10.3847/2041-8213/ab0ec7",
}

def import_file(path,name):
    spec=importlib.util.spec_from_file_location(name,path)
    m=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m

def capture(fn,arg):
    buf=io.StringIO()
    with contextlib.redirect_stdout(buf):
        fn(arg)
    return json.loads(buf.getvalue())

def timing(vals):
    if vals is None:
        return {"status":"insufficient"}
    lags=list(map(float,vals))
    return {"status":"within-test-bound" if all(abs(x)<=BOUND_MS for x in lags) else "outside-test-bound",
            "signed_lag_range_ms":[min(lags),max(lags)],"checks":len(lags)}

def size_check(values,scale):
    if values is None or scale is None:
        return {"status":"insufficient","reason":"Needs a measured emission size and a declared conversion."}
    ranges={k:[q[0]*scale[0],q[1]*scale[1]] for k,q in ANGULAR_RADIUS_UAS.items()}
    return {k:dict(model_emission_envelope_uas=q,within=sum(q[0]<=x<=q[1] for x in values),checks=len(values))
            for k,q in ranges.items()}

def joint(lags,ring,phase,include_physics=True):
    return {"causal_arrival":{k:timing(v) for k,v in sorted(lags.items())},
            "M87_dynamics_comparison":{k:size_check(ring,s if include_physics else None) for k,s in SCALE.items()},
            "M87_oriented_phase":None if phase is None else phase,
            "cross_object_parameter_pooling":"not-defined",
            "unified_GR_likelihood":"not-estimated"}

def full(root):
    g1=import_file(root/"bm_gw150914/replay_gw150914.py","g1")
    g2=import_file(root/"bm_gw170814/replay_gw170814.py","g2")
    e=import_file(root/"bm_eht_m87/replay_eht_m87.py","eht")
    # Timing scans go well beyond the physical envelope. First-event windows
    # end earlier to allow the wider offset scan without touching the ZIP edge.
    g1.MAX_LAG=math.floor(.02*g1.FS)
    g1.WINDOWS=((.34,.438),(.38,.438),(.39,.438),(.28,.34))
    g2.MAX_LAG=math.floor(.02*g2.FS)
    first=g1.run(root/"bm_gw150914")
    second=capture(g2.main,root/"bm_gw170814")
    eht=capture(e.main,root/"bm_eht_m87/EHTC_FirstM87Results_Apr2019_csv.tgz")
    inputs={k:dict(sha256=v["files_sha256"]) for k,v in (("GW150914",first),("GW170814",second))}
    inputs["M87*"]={"archive_sha256":eht["source_sha256"],"files":len(eht["results"])}
    lags={"GW150914":[x["hanford_delay_ms"] for x in first["windows"][:3]],
          "GW170814":[x["on"]["lag_ms"] for x in second["records"]]}
    off = [x["lag_ms"] for r in second["records"] for x in r["off"]]
    sizes=[f["models"]["thin_ring"]["size_uas"] for r in eht["results"] for f in r["fits"]]
    phase=eht["phase_example"]["closure_phase_deg"]
    result=joint(lags,sizes,phase)
    assert 9.99<BOUND_MS<10.03
    assert all(x["status"]=="within-test-bound" for x in result["causal_arrival"].values())
    assert all(v["stellar"]["within"]==len(sizes) and v["gas"]["within"]==0
               for v in result["M87_dynamics_comparison"].values())
    changed=dict(lags,GW170814=[max(lags["GW170814"])+4.5])
    injected=joint(changed,sizes,phase)
    assert injected["causal_arrival"]["GW170814"]["status"]=="outside-test-bound"
    no_adapter=joint(lags,sizes,phase,include_physics=False)
    assert no_adapter["M87_dynamics_comparison"]["quoted_nominal"]["status"]=="insufficient"
    assert joint(lags,sizes,None)["M87_oriented_phase"] is None
    flipped=joint(lags,sizes,-phase)
    assert flipped["M87_dynamics_comparison"]==result["M87_dynamics_comparison"]
    assert flipped["M87_oriented_phase"]==-result["M87_oriented_phase"]
    return {"input_provenance":inputs,"primary_sources":SOURCES,
            "timing_maximum_ms":BOUND_MS,"requested_scan_limit_ms":20,
            "ring_fit_range_uas":[min(sizes),max(sizes)],"joint_response":result,
            "nearby_GW170814_control_scan_results":{"total_peaks":len(off),
                         "timing_only_passes":sum(abs(x)<=BOUND_MS for x in off)},
            "perturbations":{"injected_offset_ms":4.5,"injected":injected["causal_arrival"]["GW170814"],
                             "no_GR_calibration":no_adapter["M87_dynamics_comparison"],
                             "conjugation_keeps_ring_but_flips_phase":flipped["M87_oriented_phase"]}}

if __name__=="__main__":
    print(json.dumps(full(Path(sys.argv[1]) if len(sys.argv)>1 else Path(".")),indent=2))
