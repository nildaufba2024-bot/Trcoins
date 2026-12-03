"""Run the production server and browser checks inside one local process tree."""
from __future__ import annotations

import os
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

root = Path(__file__).resolve().parents[1]
port = "3121"
base = f"http://127.0.0.1:{port}"
hidden = getattr(subprocess, "CREATE_NO_WINDOW", 0)
node = shutil.which("node")
if not node:
    raise RuntimeError("Node.js is required")
server = subprocess.Popen(
    [node, str(root / "node_modules/next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "-p", port],
    cwd=root,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.STDOUT,
    creationflags=hidden,
)
try:
    for _ in range(50):
        if server.poll() is not None:
            raise RuntimeError(f"Local server exited with {server.returncode}")
        try:
            with urllib.request.urlopen(base + "/dmes", timeout=1) as response:
                if response.status == 200:
                    break
        except Exception:
            time.sleep(0.2)
    else:
        raise RuntimeError("Local server did not become reachable")
    env = os.environ.copy()
    env["TR_COINS_TEST_BASE"] = base
    result = subprocess.run([sys.executable, "tests/e2e.py"], cwd=root, env=env)
    if result.returncode == 0:
        subprocess.run([sys.executable, "scripts/capture_references.py"], cwd=root, env=env, check=True)
    raise SystemExit(result.returncode)
finally:
    server.terminate()
    try:
        server.wait(timeout=5)
    except subprocess.TimeoutExpired:
        server.kill()
