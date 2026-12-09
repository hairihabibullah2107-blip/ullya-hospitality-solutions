from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []

class Audit(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        ident = a.get("id")
        if ident:
            if ident in self.ids:
                errors.append(f"{self.path}: duplicate id #{ident}")
            self.ids.add(ident)
        for key in ("href", "src"):
            value = a.get(key, "").strip()
            if value:
                self.refs.append((key, value))

pages = sorted(ROOT.glob("*.html"))
audits = {}
for page in pages:
    audit = Audit(page)
    try:
        audit.feed(page.read_text(encoding="utf-8"))
        audit.close()
    except Exception as exc:
        errors.append(f"{page.name}: HTML parser error: {exc}")
    audits[page.resolve()] = audit

for page, audit in audits.items():
    for key, value in audit.refs:
        parts = urlsplit(value)
        if parts.scheme or value.startswith("//") or value.startswith("#") or not parts.path:
            if value.startswith("#") and unquote(value[1:]) not in audit.ids:
                errors.append(f"{page.name}: missing fragment {value}")
            continue
        target = (page.parent / unquote(parts.path)).resolve()
        if target.is_dir():
            target = target / "index.html"
        if not target.exists():
            errors.append(f"{page.name}: missing local {key} target {value}")
            continue
        if parts.fragment and target.suffix.lower() == ".html":
            target_audit = audits.get(target)
            if target_audit is None:
                target_audit = Audit(target)
                target_audit.feed(target.read_text(encoding="utf-8"))
            if unquote(parts.fragment) not in target_audit.ids:
                errors.append(f"{page.name}: missing fragment target {value}")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"HTML audit passed: {len(pages)} pages, local href/src targets and IDs checked.")
