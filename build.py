#!/usr/bin/env python3
"""이 저장소의 원본을 한 파일짜리 발표 HTML로 묶는다.

사용법:  python3 build.py
결과:    dist/ZONE2_Interactive.html  (외부 파일 없이 브라우저에서 바로 열림)
"""
import base64, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT
OUT = ROOT / 'dist' / 'ZONE2_Interactive.html'
MIME = {'jpg': 'image/jpeg', 'png': 'image/png', 'mp4': 'video/mp4', 'm4a': 'audio/mp4',
        'mp3': 'audio/mpeg', 'woff2': 'font/woff2'}


def inline(m):
    path = SRC / m.group(0)
    if not path.exists():
        raise SystemExit(f'파일이 없습니다: {m.group(0)}')
    return f'data:{MIME[m.group(1)]};base64,' + base64.b64encode(path.read_bytes()).decode()


html = (SRC / 'index.html').read_text(encoding='utf-8')
css = (SRC / 'style.css').read_text(encoding='utf-8')
js = (SRC / 'content.js').read_text(encoding='utf-8') + '\n' + (SRC / 'app.js').read_text(encoding='utf-8')
html = re.sub(r'<link rel="stylesheet" href="style\.css(?:\?v=[\w-]+)?">',
              lambda _: '<style>' + css + '</style>', html, count=1)
html = re.sub(r'<script src="content\.js(?:\?v=[\w-]+)?"></script><script src="app\.js(?:\?v=[\w-]+)?"></script>',
              lambda _: '<script>' + js + '</script>', html, count=1)
if '<script src=' in html or 'rel="stylesheet"' in html:
    raise SystemExit('스크립트 또는 스타일을 한 파일에 넣지 못했습니다.')
html = re.sub(r'(?:media|fonts)/[\w-]+\.(jpg|png|mp4|m4a|mp3|woff2)', inline, html)

OUT.parent.mkdir(exist_ok=True)
OUT.write_text(html, encoding='utf-8')
print(f'완료: {OUT.relative_to(ROOT)} ({OUT.stat().st_size / 1024 / 1024:.1f}MB)')
