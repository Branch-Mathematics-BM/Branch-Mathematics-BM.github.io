"""Build BM's public data catalogue from an explicit public Git snapshot.
Usage: python3 data/build_catalog.py SOURCE_COMMIT YYYY-MM-DD
No private inputs or network calls; does not execute any included program.
"""
import collections, hashlib, html, json, mimetypes, pathlib, re, subprocess, sys
from urllib.parse import quote
BASE="https://branch-mathematics-bm.github.io"
REPO="https://github.com/Branch-Mathematics-BM/Branch-Mathematics-BM.github.io"
ref, date = sys.argv[1:]
if not re.fullmatch(r"\d{4}-\d{2}-\d{2}",date): raise ValueError("date")
def git(*args): return subprocess.check_output(("git",*args))
sha=git("rev-parse",ref+"^{commit}").decode().strip()
history=json.loads(pathlib.Path("data/history.json").read_text())
e=lambda s:html.escape(str(s),quote=True)
# Research question, observed/proved pattern, verification scope, implementation detail.
C={
    "bm-2027-01-01":("Derive necessary reusable mathematical structure and test receiver boundaries.","Rank-dependent conditional Roots, typed finite execution, exact Passport sampling and repair, GURF calibration and conditional SHGD source limits.","48 scoped verified runs; no physical confirmation. Run 727 corrects Run 725 source replay.","Proof, runnable source, original compact and full lossless raw replays with manifest."),
    "bm-2026-12-31":("Derive receiver contracts from native assumptions; test unknown boundaries.","Bounded integer and modular Tree synthesis, exact streaming Seed widths, robust randomized Passport games and conditional shared-affine geometry.","46 verified scoped runs; finite or conditional mathematics, no physical confirmation.","Proof, original source and compact output, full lossless raw replays and machine-readable manifest."),
    "bm-2026-12-30":("Derive the equations actually forced by structural and native response contracts; test unknown boundaries.","Integer-constrained mixed-degree Trees, exact adaptive and robust Passport games, stochastic stage receipts, coupled target and full-law conflict certificates, and conditional inverse moment geometry.","49 scoped verified runs; pure mathematics and conditional conventional physics, no new physical law or observational confirmation.","Proof, original source and compact output, full lossless raw replays and machine-readable manifest."),
        "bm-2026-12-29":("Derive exact Branch and Passport construction requirements, time-layer execution and conditional response boundaries.","Cubic and quartic Tree libraries, stochastic and graph receipts, finite-control affine execution and all-order exterior moments.","49 scoped verified runs; pure mathematics and conditional conventional physics, no new physical law or observational confirmation.","Proof, original source and compact output, full lossless raw replays and machine-readable manifest."),
    "bm-2026-12-28":("Derive the equations actually forced by structural and native response contracts; test unknown boundaries.","Exact widths, mixed-degree Trees, algebraic common-law Roots, labelled repair and conditional inverse stress/geometry.","48 scoped verified runs; pure mathematics and conditional conventional physics, no new physical law or observational confirmation.","Proof, original source and compact output, full lossless raw replays and machine-readable manifest."),
    "equation-handbook":("Provide a human construction reference and machine-readable equation registries while preserving each prior edition.","1353 references separate BM structural contracts from standard equations.","144 cumulative checked editions; original representative equation overview retained byte-for-byte. No claim of universal mathematical completion.","Static handbook editions, exact JSON registries, links to proofs, source programs, and raw outputs."),
    "bm-2026-12-27":("Derive and independently verify response, access and mathematical model boundaries without assuming physical hypotheses.","Exact receipts, limiting ratio hierarchies, conditional force geometry and optical recovery discriminate compatible states and specified access limits.","49 scoped verified runs, including all four framework combinations and regulated finite operator cases. No new physical law or empirical SHGD validation.","Proofs, original runnable programs and original compact outputs, lossless full replays, numeric control repeats where necessary and run manifest."),
    "bm-2026-12-26":("Derive and adversarially test the four mathematical frameworks independently and in compatible combinations; compare shared response models and retain executable evidence.","Joint constraints, stable receipts, and independent evidence gates reveal distinctions missed by marginal summaries; conventional flat-speed comparisons remain stronger on the retrospective aggregate.","49 scoped verified runs, including four pinned NOAA replays, two retrospective SPARC comparisons and independently matched report evidence. No new gravity mechanism demonstrated.","Proofs, runnable programs, original compact results, losslessly compressed full traces where available, protocols and run manifest."),
"bm-2026-12-26/shared-slope":(
    "Determine how many original readings can expose inconsistent measurements or preserve a prediction interval.",
    "With one shared slope, four readings can be required for conflict and six for precision. The general bounds are 2d + 2 and 4d + 2.",
    "Conditional affine models. Checked 80 subsets, constructions in dimensions 1 through 10, 400 generated systems and two exploratory galaxy applications. No causal halo mechanism is established.",
    "Research paper, interactive explorer, evidence ZIP and the same Python programs, CSV inputs, checksums and results as individual files."
),
'bm-2026-12-25':("Reconcile independent mathematical results, test joint receiver and inverse boundaries, and replay archived observations.","Preserve exact joint state, dependence and original reading identities; test where gravity or marginal summaries cannot identify hidden state.","49 scoped runs, seven pinned NOAA model replays, independent parallel research checks. No physical mechanism claimed.","Standalone proofs, programs, compact results, complete seven NOAA ledgers and protocols, machine-readable release manifest."),
'bm-2026-12-24':("Test unknown boundaries in Passport, group and moment receivers, shared-law geometry and ideal inverse profiles.","Preserve dependence, joint evidence, deletion-resilient certificates and exact scope; marginal constraints can leave distinct outcomes.","48 scoped runs; seven pinned NOAA replays with hypothetical receiver conditions. Ideal spherical models are synthetic, not new physical evidence.","Standalone proofs, programs, raw outputs, seven full lossless ledgers and manifest."),
'bm-2026-12-23':("Test exact Passport coding boundaries, shared drift and source constraints, persistent-law posterior bounds, and nested alert execution.","Distinguish shared versus separately fitted laws, and preserve joint compatibility and necessary receipt information.","47 scoped runs, four pinned NOAA replays with hypothetical drift and weights; ideal optical and toy transport controls are synthetic, not physical evidence.","Standalone proofs, programs, complete raw outputs, three lossless full NOAA archives and manifest."),
'bm-2026-12-22':("Test joint count bounds, persistent stochastic laws, ideal optical receiver assumptions and adaptive Passport resource choices.","Preserve linked evidence, route capacity, shared dependencies and robust uncertainty; local optimality need not certify joint optimality.","48 scoped replays: two historical NOAA records with retrospective pruning, mathematical and synthetic controls including ideal static inverse models. No actual gap recovery, observational interior inference or new physical law.","Standalone proof, program, raw result and manifest; two original and Node numerical outputs; lossless full NOAA date record."),
'bm-2026-12-21':('Test exact alert summaries, interval quotas, and randomized Passport boundaries.','Separate fixed evidence, possible joint laws, and exact pooled counts.','Finite mathematical models and synthetic examples, plus a pinned NOAA replay with artificial withholding; restrictions appear with each proof.','Standalone JavaScript, proofs, raw JSON outputs and a run manifest and a lossless NOAA CSV archive.'),
"bm-2026-12-20":("Preserve exact receipts, alternative evidence, fixed-design limits and a NOAA Boulder masking replay.","Decision guarantees depend on which evidence is available and how reports fail.","Standalone mathematical and synthetic replays plus observed NOAA data with artificial withholding and exact summaries.","Proofs, JavaScript/Python replays, raw JSON and NOAA all-query CSV."),
"bm-2026-10-23":("Collect the foundational and continuation material needed to distinguish proved claims from working assumptions.",None,"Read each original certificate or result for its verification status.","Canonical source, proof companions, example fixtures and Python solvers."),
"bm-2026-11-13":("Preserve the Seed research release and the checks used to trace public claims to their sources.",None,"Release manifest distinguishes source replays from external review.","Original source extracts, examples, software, result summaries and manifest."),
"bm-2026-11-13/comparison":("Compare BM with native methods on the same declared workloads.",None,"Use each comparison's stated inputs, baseline and scope.","Source-linked cases, comparison drivers and raw results."),
"bm-2026-11-13/source_evidence":("Keep primary evidence needed to check the release's source trail.",None,None,"Files from the public source-evidence collection."),
"bm-2026-11-13/sources":("Keep the public source material used to reconstruct the release.",None,None,"Files from the public November source collection."),
"bm-2026-12-09":("Test whether a four-state prediction problem needs distinctions that a smaller state cannot retain.",None,None,"Proof and JavaScript replay."),
"bm-2026-12-10":("Test boundaries for joining local Branch results, dynamic updates, adaptive guards, and repair.",None,"Individual proofs distinguish exact results from finite replay.","Worked proofs and standalone verifiers."),
"bm-2026-12-10/account-trees":("Test whether an Account Tree permits the right local state change and rejects unrelated handoffs.",None,None,"Local demonstration and test programs; no live network claims."),
"bm-2026-12-10/android-ics":("Test when Android's sparse boolean state can be represented more compactly without changing the declared behavior.","Never-recorded and explicitly false can look the same but remain distinguishable.","Checks against the pinned Android class and host-side benchmarks, not device performance.","Compare host implementations on the same lookups and edits."),
"bm-2026-12-10/hybrid-ledger":("Test what a local ledger checkpoint can reuse without confusing checkpointing with BM-specific savings.",None,"Local simulation; no claim of live or adversarial network security.","Checkpoint/replay comparison and archived outputs."),
"bm-2026-12-10/joint-seeds":("Test which information survives a jointly consumed handoff.",None,None,"Finite joint-Seed fixtures and replay."),
"bm-2026-12-10/ledger-batch":("Test whether ordered payment batches can be summarized without losing a required intermediate balance test.",None,"Local synthetic replay.","Compare batch summaries against direct payment replay."),
"bm-2026-12-10/sqlite-batch":("Compare storage and read cost for the same alert contract.",None,"Workload-specific benchmark; not a general compression claim.","Run the SQLite summary and history workloads using the attached programs."),
"bm-2026-12-11":("Test limits of profile updates, scheduling, sensor acquisition and gravity evidence handoffs.",None,"Check the named fixture's source for assumptions and scope.","Public proof, code, raw results and provenance files."),
"bm-2026-12-11/eht-phase":("Test whether compressing black-hole observations to amplitudes loses phase-sensitive distinctions.",None,"Public observation replay; no new physical law.","Compare amplitude-only and phase-aware handoffs."),
"bm-2026-12-11/gravity-frontier":("Test which grouped gravity summaries can be discarded without losing the best declared error guarantee.",None,None,"Enumerate allowed merge trees and compare certificate coordinates."),
"bm-2026-12-11/gravity-merge":("Test whether merge order changes the bound even when retained directional moments agree.",None,None,"Replay alternative binary merge trees and compare bound tightness."),
"bm-2026-12-11/quadrupole":("Test when directional gravity summaries certify a shortcut that a scalar summary cannot.",None,"Newtonian model and declared tolerance; not orbit measurement precision.","Evaluate monopole, directional and direct-force routes."),
"bm-2026-12-11/sparc":("Test whether the BM route improves predictions on galaxies held out from fitting.","The tested BM route did not beat the published radial-acceleration baseline.","Held-out replay; not evidence of a new gravity law.","Compare predictions under the same held-out split and declared error calculation."),
"bm-2026-12-11/tide":("Test whether a shared gravity approximation remains safe for a relative-acceleration question.",None,None,"Compute pairwise differences and compare against explicit grouped-body bounds."),
"bm-2026-12-11/triplet":("Test whether separately plausible detector delays are jointly possible.",None,None,"Compare pairwise delay checks with a common-source-direction check."),
"bm-2026-12-12":("Audit frozen formulas and distinguish proofs, finite cross-checks and unresolved cases.",None,"See exact formula and numbered-result crosswalks for coverage.","Public source registers, proof crosswalks, and runnable checks."),
"bm-2026-12-12/active-law":("Find the fewest probes that decide a specific property, instead of identifying an entire law.","A decision can take fewer probes on a fixed candidate menu; omitted laws can invalidate it.","Finite declared menu with a separate omitted-law check.","Compare adaptive probe trees with fixed probe sets."),
"bm-2026-12-12/affine-fields":("Compare binary and ternary representations under an identical receiver contract.","The same required distinctions can fit in ternary counters or packed binary.","Finite-field and guarded availability fixtures; no hardware claim.","Check exact observation rank and a separate non-affine availability example."),
"bm-2026-12-12/all-horizon":("Test whether a declared probability threshold can be checked without choosing a deadline.",None,"Scoped open-loop and fixed-kernel examples, not arbitrary policies.","Compare exact invariant-interval or spectral bounds to explicit model outputs."),
"bm-2026-12-12/unknown-law":("Test whether sampled agreement justifies treating a rule as known.",None,None,"Exact ambiguity and query-count witnesses under named model promises."),
"bm-2026-12-12/zero-evidence":("Separate a clean test log from a justified bound on latent failure.","Copies of the same report and imperfect detection change the guarantee.","Assumptions are part of each result; no evidence of zero actual risk.","Run the published detection and repeated-block examples."),
"bm-2026-12-15":("Find the boundary between valid endpoints, lawful migration, and safe rollback.","A staged switch can need more storage than either endpoint; a lawful switch can lack a lawful reverse.","5,609 declared endpoint cases and 1,104 forward/rollback verdict comparisons, not observed failure rates.","Construct a finite directed state graph; compare bounded-path calculations with rollback-filtered search."),
"steadman-yang-mills-2026-10-09":("Inspect returning responses and spectral bounds in a declared finite-lattice model.",None,"Finite-lattice certificates do not prove a continuum limit.","Review the archived finite-matrix proofs and replay outputs."),
"research":("Provide the technical source context for public datasets and runnable examples.",None,None,"Research notes and demos as served."),
"tests":("Check public software and publication behavior against fixed expected results.",None,None,"Existing repository test sources."),
"runtime":("Show how the browser calculator, verification and reference tools are implemented.",None,None,"Source code used by the public site."),
}
C["bm-2026-12-16"]=("Test which receiver distinctions survive compression, rule edits, and handoffs.","Forecasting can need less state than execution; paired and partial evidence can hide counterexamples.","Forty declared synthetic runs; negative and tied comparisons included. No deployment or physical validation.","Original Node programs generate their inputs; raw stdout and per-run commands are linked in the release manifest.")
C["bm-2026-12-17"]=("Test which joint receiver answers survive incomplete reports, changing laws, and common causes.","Locally valid reports may contradict each other; retaining common labels or declaring verified constraints can recover a sharp answer.","46 reproducible runs: mostly synthetic or mathematical, plus two NOAA USCRN archive replays at the same three stations.","Standalone programs, exact stdout, edited proofs, per-file checksums and a machine-readable run manifest.")
C["bm-2026-12-19"]=("Measure what linked detections and calibration constraints actually identify.", "An individual fit does not imply that all records share one feasible explanation.", "48 reproducible runs: 45 JavaScript, two NOAA archive replays, and one published lattice simulation analysis. J2141 checks are developmental, not new physics.", "Standalone proofs, replay source, exact stdout, and a machine-readable manifest.")
C["bm-2026-12-18"]=("Test which receiver answers survive ambiguous links, constrained laws, and incomplete observations.", "Equivalence can fail under a law switch, joint receipt, or alternate interpretation of missing data.", "47 scoped runs: 44 mathematical/synthetic programs and 3 NOAA archive programs; no new physics or field validation.", "Standalone proof, source and exact stdout; two compressed per-window records and a machine-readable run manifest.")
C["bm-2026-12-18"]=("Test which receiver answers survive ambiguous links, constrained laws, and incomplete observations.", "Equivalence can fail under a law switch, joint receipt, or alternate interpretation of missing data.", "47 scoped runs: 44 mathematical/synthetic programs and 3 NOAA archive programs; no new physics or field validation.", "Standalone proof, source and exact stdout; two compressed per-window records and a machine-readable run manifest.")
C["archive-bundles"]=("Provide original release bundles without extracting or rewriting their contents.",None,None,"Public repository downloads.")
def group(p):
    if p=="equations.html" or p.startswith("equations-") or p.startswith("data/equations-v"):return "equation-handbook"
    x=p.split("/")
    if x[0]=="downloads":
        if len(x)==2:return "archive-bundles"
        k="/".join(x[1:3])
        return k if k in C else x[1]
    if x[0]=="assets":return "runtime"
    if x[0]=="tests":return "tests"
    return "research"
def kind(p):
    x=pathlib.PurePosixPath(p); name=x.name.lower(); ext=x.suffix.lower()
    if ext in {".py",".js",".cjs",".sh",".java",".cpp",".ipynb",".m",".jl",".r"}:return "program"
    if "sha256" in name or "manifest" in name:return "manifest"
    if ext in {".zip",".gz",".tgz"}:return "archive"
    if re.search(r"(result|output|benchmark|certificate|verification|replay)",name) and ext in {".json",".txt",".tsv",".csv",".jsonl"}:return "result-or-certificate"
    if ext in {".json",".txt",".tsv",".csv",".jsonl",".npy",".npz",".h5",".parquet"}:return "data-or-record"
    if ext in {".html",".md",".pdf"}:return "proof-reference-or-demo"
    return "other"
roots=("downloads/","research/","tests/")
runtime={"assets/audit.js","assets/bm-core.js","assets/bm-verified.js","assets/calculator.js","assets/equation-worker.js","assets/registries.js","assets/verified-tools.js","assets/verified-worker.js"}
support={"branch-mathematics.html","definitions.html","passports.html","roots.html","gurf.html","audit.html","theorems.html","development.html","encyclopedia.html","status.html","updates.html"}
# Iterate the immutable committed tree, never untracked files or private workspaces.
raw=git("ls-tree","-r","-z",sha)
rows=[]
for rawrow in raw.split(b"\0"):
    if not rawrow:continue
    left, pathb=rawrow.split(b"\t",1); mode, typ, blob=left.decode().split(); p=pathb.decode()
    if typ!="blob" or mode not in {"100644","100755"}:continue
    if not (p.startswith(roots) or p in runtime or p in support or p=="equations.html" or p.startswith("equations-") or p.startswith("data/equations-v")):continue
    if any(x.startswith(".") for x in p.split("/")):continue
    file=git("cat-file","blob",blob); uri=quote(p,safe="/")
    rows.append(dict(path=p,collection=group(p),kind=kind(p),format=pathlib.PurePosixPath(p).suffix.lstrip("."),bytes=len(file),
                     sha256=hashlib.sha256(file).hexdigest(),git_blob=blob,url=BASE+"/"+uri,
                     pinned_url="https://raw.githubusercontent.com/Branch-Mathematics-BM/Branch-Mathematics-BM.github.io/"+sha+"/"+uri))
rows.sort(key=lambda a:(a["collection"],a["path"]))
groups=[]
for key in sorted(set(r["collection"] for r in rows)):
    why,pat,verify,implementation=C.get(key,(None,None,None,None))
    subset=[r for r in rows if r["collection"]==key]
    groups.append(dict(id=key,justification=why,pattern=pat,verification_scope=verify,implementation=implementation,
                       count=len(subset),programs=sum(r["kind"]=="program" for r in subset)))
snapshot=REPO+"/archive/"+sha+".zip"
counts=dict(sorted(collections.Counter(r["kind"] for r in rows).items()))
meta=dict(schema_version="1.0",title="Branch Mathematics public research data",catalog_url=BASE+"/data.html",index_date=date, schema_url=BASE+"/data/schema.json", history_url=BASE+"/data/history.json",
          source_commit=sha,source_repository=REPO,snapshot_zip=snapshot,counts=counts,
          scope="Published repository artifacts only. Original bytes at artifact URLs; no conversations or private material. A null field means no catalogue claim. Counts are files, not scientific trials.",
          justification="Test unknown boundaries; preserve worked proofs and verified patterns; expose how the checks are implemented.",
          collections=groups,artifacts=rows)
pathlib.Path("data/catalog.json").write_text(json.dumps(meta,ensure_ascii=False,separators=(",",":"))+"\n")
H=['<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
   '<title>Raw Research Data · Branch Mathematics</title><meta name="description" content="AI-readable index of original Branch Mathematics runs, programs, results and proofs.">',
   '<link rel="canonical" href="'+BASE+'/data.html"><link rel="alternate" type="application/json" href="/data/catalog.json"><link rel="stylesheet" href="/assets/styles.css?v=20261125">',
   '<style>main a,main code{overflow-wrap:anywhere}.file-list{padding-inline-start:1.25rem}.file-list li{margin-block:.35rem}.raw-meta{font-size:.86em;color:#aebed0}.raw-group{scroll-margin-top:5rem;padding-block:1.25rem;border-top:1px solid #344559} .raw-toc{columns:2;column-width:18rem} .raw-toc li{break-inside:avoid}</style></head><body><div data-site-header></div>',
   '<main class="section"><div class="wrap"><p><a href="/updates.html">Research updates</a> / Data</p><h1>Raw research data</h1>',
   f'<p><strong>{len(rows)} public artifacts</strong> · {counts.get("program",0)} programs · snapshot {e(date)}. Counts are files, not trials.</p>',
   '<ul><li><a href="/data/catalog.json">Machine-readable catalogue (JSON)</a></li><li><a href="'+e(snapshot)+'">Download unmodified public snapshot (ZIP)</a></li><li><a href="/data/schema.json">JSON Schema</a></li><li><a href="/data/build_catalog.py">Catalogue generator</a></li></ul>',
   '<p><strong>Why the work was done:</strong> test unknown boundaries; preserve worked proofs and verified patterns; show how the checks are implemented. No conversations. Follow the original files for exact assumptions, source data, code, and outputs.</p>',
   f'<p>Source commit: <a href="{REPO}/commit/{sha}"><code>{sha}</code></a>. JSON includes per-file SHA-256, blob identifiers and commit-pinned URLs.</p>',
   '<section id="history"><h2>Research history</h2><p>'+e(history["coverage"])+' <a href="/data/history.json">History JSON</a>.</p><ol>']
for event in history["milestones"]:
    H.append(f'<li><time datetime="{e(event["date"])}">{e(event["date"])}</time> · <a href="{e(event["url"])}">{e(event["label"])}</a> <span class="raw-meta">({e(event["date_kind"])})</span></li>')
H.append("</ol><h3>Immutable catalogue versions</h3><ul>")
for version in history["catalogue_snapshots"]:
    H.append(f'<li>{e(version["date"])} · <a href="{e(version["catalogue_url"])}">{e(version["label"])}</a> ({version["files"]} files) · <a href="{e(version["snapshot_zip"])}">Original raw snapshot</a></li>')
H.append("</ul></section><h2>Collections</h2><ul class=\"raw-toc\">")
def anchor(s):return "collection-"+re.sub(r"[^a-zA-Z0-9_-]+","-",s)
for g in groups:H.append(f'<li><a href="#{anchor(g["id"])}">{e(g["id"])}</a> ({g["count"]})</li>')
H.append("</ul>")
for g in groups:
    H.append(f'<section class="raw-group" id="{anchor(g["id"])}" aria-labelledby="{anchor(g["id"])}-title"><h2 id="{anchor(g["id"])}-title">{e(g["id"])}</h2>')
    for field,label in [("justification","Why"),("pattern","Pattern"),("verification_scope","Verification and limits"),("implementation","Implementation")]:
        if g[field]:H.append(f'<p><strong>{label}:</strong> {e(g[field])}</p>')
    H.append('<ul class="file-list">')
    for r in rows:
        if r["collection"]==g["id"]:H.append(f'<li><a href="{e(r["url"])}">{e(r["path"])}</a> <span class="raw-meta">[{e(r["kind"])} · {r["bytes"]:,} B]</span></li>')
    H.append("</ul></section>")
H.extend(['</div></main><div data-site-footer></div><script src="/assets/site.js?v=bm-data-1"></script></body></html>'])
pathlib.Path("data.html").write_text("\n".join(H)+"\n")
print(json.dumps({"artifacts":len(rows),"collections":len(groups),"counts":counts,"source_commit":sha}))
