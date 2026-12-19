"""Bounded mobile snapshot; the complete source archive stays unchanged."""
import json
from .offline_snapshot import fit_snapshot

CLIENT_LIMIT = 2_000_000

def write_client_snapshot(root, snapshot):
    view, payload = fit_snapshot(snapshot, CLIENT_LIMIT)
    path = root / "data/client-snapshot.json"
    temporary = path.with_suffix(".tmp")
    temporary.write_text(payload, encoding="utf-8")
    temporary.replace(path)
    return view
