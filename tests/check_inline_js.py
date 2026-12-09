from pathlib import Path
import re, subprocess, sys, tempfile

for name in sys.argv[1:]:
    source = Path(name).read_text(encoding="utf-8")
    blocks = re.findall(r"<script(?:\\s[^>]*)?>([\\s\\S]*?)</script>", source, flags=re.I)
    for index, block in enumerate(blocks, 1):
        if not block.strip():
            continue
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as handle:
            handle.write(block)
            handle.flush()
            result = subprocess.run(["node", "--check", handle.name], text=True, capture_output=True)
        if result.returncode:
            print(f"{name}: inline script #{index} failed syntax check")
            print(result.stderr)
            sys.exit(result.returncode)
    print(f"{name}: {len(blocks)} inline script block(s) checked.")
