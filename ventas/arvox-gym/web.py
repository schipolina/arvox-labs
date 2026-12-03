"""Images for arvoxlabs.com.ar/gym: frames web/ (WEB=1 node capture.mjs and cap_mock.mjs) and writes
small WebP files into ../../../arvoxlabs-web/gym/img/. python web.py"""
from pathlib import Path
from PIL import Image
from frames import frame_all

OUT = Path(__file__).resolve().parents[3] / 'arvoxlabs-web' / 'gym' / 'img'
frame_all('web', 'web-marcos')
OUT.mkdir(parents=True, exist_ok=True)
for f in sorted(Path('web-marcos').glob('*.png')):
    im = Image.open(f)
    width = 560 if f.name.startswith(('m-', 'x-')) else 1400
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / (f.stem + '.webp'), 'WEBP', quality=82, method=6)
    print(f.stem, im.size, (OUT / (f.stem + '.webp')).stat().st_size // 1024, 'KB')
