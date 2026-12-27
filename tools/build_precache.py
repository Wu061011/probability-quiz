# -*- coding: utf-8 -*-
"""生成 data/precache.json —— 供 sw.js 后台预取。"""
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
SKIP_DIRS = {'.git', 'tools', 'node_modules'}
SKIP_FILES = {'data/precache.json', '.DS_Store', 'README.md', '制作方法.md',
              'server.py', '启动刷题.command', '手机访问.command'}

urls = []
for path in sorted(BASE.rglob('*')):
    if not path.is_file():
        continue
    rel = path.relative_to(BASE).as_posix()
    if any(part in SKIP_DIRS for part in path.relative_to(BASE).parts):
        continue
    if rel in SKIP_FILES or path.name.startswith('.'):
        continue
    urls.append('./' + rel)

out = BASE / 'data' / 'precache.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(urls, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'precache {len(urls)} 项 → {out}')
for u in urls:
    print('  ', u)
