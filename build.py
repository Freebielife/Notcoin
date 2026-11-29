"""Bundle a configured, independent observatory into one HTML file."""
import base64
import json
from pathlib import Path
from scripts.icon_pack import embedded_script
from scripts.snapshot_codec import encode, decode
from scripts.bootstrap_snapshot import make_preview, MAX_PAGE_BYTES, PREVIEW_TRADE_LIMITS

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
template = (WEB / "page.html").read_text()
for marker, filename in (
    ("/*LOADER*/", "snapshot-loader.js"),
    ("/*MARKET_CAP*/", "market-cap.js"),
    ("/*STYLE*/", "style.css"),
    ("/*APP*/", "app.js"),
):
    content = (WEB / filename).read_text()
    if filename == "style.css":
        content += "\n" + (WEB / "telegram-taste.css").read_text()
    template = template.replace(marker, content)
template = template.replace("/*ICONS*/", embedded_script())
if (WEB / "project-logo.webp").exists():
    art = "data:image/webp;base64," + base64.b64encode((WEB / "project-logo.webp").read_bytes()).decode("ascii")
else:
    art = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciPjxzdG9wIHN0b3AtY29sb3I9IiMyNzdjZDIiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxNDJhNGUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgcng9IjMyIiBmaWxsPSJ1cmwoI2cpIi8+PHRleHQgeD0iNjQiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjM2IiBmb250LWZhbWlseT0ic3lzdGVtLXVpIiBmb250LXdlaWdodD0iODAwIiBmaWxsPSIjZTdmNWZmIj5OT1Q8L3RleHQ+PC9zdmc+'
background = "data:image/svg+xml;base64," + base64.b64encode(
    b'<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">'
    b'<rect width="120" height="120" fill="#090e18"/>'
    b'<path d="M0 0L120 120M120 0L0 120" stroke="#25415a" stroke-opacity=".3"/>'
    b'</svg>').decode("ascii")
if (WEB / "project-background.webp").exists():
    background = "data:image/webp;base64," + base64.b64encode(
        (WEB / "project-background.webp").read_bytes()).decode("ascii")
token_flag = WEB / "flag-notcoin-036.webp"
if not token_flag.is_file():
    raise ValueError("Missing local TONecoFlags #036 token marker")
flag = "data:image/webp;base64," + base64.b64encode(token_flag.read_bytes()).decode("ascii")
template = (template.replace("__PROJECT_ART__", art)
                    .replace("__PROJECT_BG__", background)
                    .replace("__TOKEN_FLAG__", flag))
snapshot = json.loads((ROOT / "data/snapshot.json").read_text())
result = None
preview = None
for count in PREVIEW_TRADE_LIMITS:
    preview = make_preview(snapshot, trade_limit=count)
    payload = encode(preview).replace("<", r"\u003c")
    assert decode(payload) == preview
    candidate = template.replace("__SNAPSHOT__", payload)
    if len(candidate.encode("utf-8")) <= MAX_PAGE_BYTES:
        result = candidate
        break
if result is None:
    raise ValueError("Offline snapshot exceeds TON Site HTML budget even without trade rows")
print(f"Bootstrap: {len(preview.get('trades', {}).get('rows', []))} recent swaps; "
      f"full source: {len(snapshot.get('trades', {}).get('rows', []))} swaps; "
      f"HTML {len(result.encode('utf-8'))} of {MAX_PAGE_BYTES} permitted bytes")
if any(x in result for x in ("/*APP*/", "/*STYLE*/", "/*LOADER*/", "/*MARKET_CAP*/",
                             "__PROJECT_ART__", "__PROJECT_BG__", "__TOKEN_FLAG__", "__BADGE_")):
    raise ValueError("Unresolved template marker")
(ROOT / "index.html").write_text(result)
