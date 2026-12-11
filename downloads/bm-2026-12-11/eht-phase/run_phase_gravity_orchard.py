#!/usr/bin/env python3
"""Replay new EHT and three-detector fields in one integrated Gravity Orchard."""
import importlib.util,json,os,pathlib,subprocess,sys
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
src=pathlib.Path(__file__).with_name('run_eht_phase_root.py')
spec=importlib.util.spec_from_file_location('eht_phase_root',src); module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
merged=json.loads(subprocess.check_output([sys.executable,str(root/'bm_triplet/run_three_detector_orchard.py'),str(root)],env=dict(os.environ,OPENBLAS_NUM_THREADS='1',PYTHONDONTWRITEBYTECODE='1')))
phase=module.main(root/'bm_eht_m87/EHTC_FirstM87Results_Apr2019_csv.tgz')
assert phase['sha256']==merged['earlier_black_hole_joint']['input_provenance']['M87*']['archive_sha256']
merged['gravity_orchard']['receiver']['Leaves']['M87_phase_response']=phase
print(json.dumps(merged,sort_keys=True,indent=2,allow_nan=False))
