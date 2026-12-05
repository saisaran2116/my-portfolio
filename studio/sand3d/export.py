"""Run with a Python environment providing bpy and sand3d, or Blender --python."""
import hashlib
import json
import runpy
from pathlib import Path
import sand3d as s3d

directory = Path(__file__).resolve().parent
for record in json.loads((directory / "index.json").read_text()):
    name = record["name"]
    source = directory / "objects" / f"{name}.py"
    if hashlib.sha256(source.read_bytes()).hexdigest() != record["program_sha256"]:
        raise ValueError(f"Source changed for {name}. Review the edit and update its hash and credits.")
    s3d.empty_scene()
    build = runpy.run_path(str(source))[record["entry"]]
    target = directory.parents[1] / "dist" / "assets" / f"sand-{name}.glb"
    s3d.export(build(), str(target), trace=True)
    traces = directory / "traces"
    traces.mkdir(exist_ok=True)
    target.with_suffix(".trace.json").replace(traces / target.with_suffix(".trace.json").name)
    print(f"Exported {target}", flush=True)
