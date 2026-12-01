from pathlib import Path
t=Path('demo-template.html').read_text()
Path('index.html').write_text(t.replace('/* CORE */',Path('hybrid.js').read_text()))
