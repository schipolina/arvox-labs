"""Phone and laptop frames for the deck captures: python frames.py (all of capturas/ → marcos/).
web.py uses frame_all for the arvoxlabs.com.ar/gym images."""
from pathlib import Path
from PIL import Image, ImageDraw

def rounded(size, r):
    m = Image.new('L', size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), r, fill=255); return m

def phone(src, out):
    s = Image.open(src).convert('RGBA'); w, h = s.size; b = 34
    W, H = w + 2 * b, h + 2 * b
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, W - 1, H - 1), 150, fill=(40, 40, 40, 255))
    d.rounded_rectangle((6, 6, W - 7, H - 7), 144, fill=(12, 12, 12, 255))
    im.paste(s, (b, b), rounded(s.size, 118)); im.save(out)

def laptop(src, out):
    s = Image.open(src).convert('RGBA'); w, h = s.size; b = 40
    W, H = w + 2 * b, h + 2 * b; base = 70
    im = Image.new('RGBA', (W + 160, H + base), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((80, 0, 80 + W - 1, H + 20), 46, fill=(40, 40, 40, 255))
    d.rounded_rectangle((86, 6, 80 + W - 7, H + 14), 40, fill=(12, 12, 12, 255))
    im.paste(s, (80 + b, b), rounded(s.size, 10))
    d.rounded_rectangle((0, H, W + 159, H + base - 1), 30, fill=(58, 58, 58, 255))
    d.rounded_rectangle((W // 2 + 80 - 220, H, W // 2 + 80 + 220, H + 22), 12, fill=(40, 40, 40, 255))
    im.save(out)

def frame_all(src='capturas', dst='marcos'):
    Path(dst).mkdir(exist_ok=True)
    for f in Path(src).glob('*.png'):
        (phone if f.name.startswith(('m-', 'x-')) else laptop)(f, Path(dst) / f.name)


if __name__ == '__main__':
    frame_all()
    print('ok')
