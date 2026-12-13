"""Turn the supplied image folders into web-ready WebP files under public/assets.

Usage: python3 scripts/process-images.py /path/to/The-Money-Game-30-Images
Re-run whenever the client supplies new or updated images.
"""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image
from cutout import cutout

SRC = sys.argv[1] if len(sys.argv) > 1 else 'source-images'
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets')

MANIFEST = {}

def save(im, rel, widths=(800, 1400), q=82):
    key = os.path.splitext(rel)[0]
    MANIFEST[key] = {'w': im.width, 'h': im.height, 'widths': [min(w, im.width) if False else w for w in widths]}
    path = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    base, _ = os.path.splitext(path)
    for w in widths:
        c = im.copy()
        if c.width > w:
            c = c.resize((w, round(c.height * w / c.width)), Image.LANCZOS)
        c.save(f'{base}-{w}.webp', 'WEBP', quality=q, method=6)
        print(f'{base}-{w}.webp', c.size)

def src(*p):
    return Image.open(os.path.join(SRC, *p))

# Lifestyle and hero visuals
save(src('01-Generated-Visuals', '01-Hero.png').convert('RGB'), 'images/hero-composition.webp', (640, 1122))
save(src('01-Generated-Visuals', '02-Payday.png').convert('RGB'), 'images/payday.webp', (640, 1122))
save(src('01-Generated-Visuals', '03-Family-Savings.png').convert('RGB'), 'images/family-savings.webp', (640, 1122))

# Main product: originals plus transparent cutouts for dark sections
for name, crop in [('Book', None), ('Bundle', None), ('Tablet', 0.79), ('Phone', 0.775)]:
    im = src('02-Main-Product', f'{name}.jpg')
    save(im.convert('RGB'), f'products/{name.lower()}.webp', (800, 1400))
    save(cutout(im, crop_bottom=crop), f'products/{name.lower()}-cutout.webp', (800, 1400), q=88)

# Bonus books (shown on warm ivory panels, so the white studio backgrounds blend)
for folder, names in [('03-Wealth-Books', ['Strategic-Thinking', 'Time-Compression', 'Hedge-Funding', 'One-Big-Why', 'Social-Capital']),
                      ('04-Agriculture-Books', ['Beans', 'Ginger', 'Banana', 'Snail', 'Potato'])]:
    for n in names:
        slug = n.lower()
        save(src(folder, f'{n}-Book.jpg').convert('RGB'), f'books/{slug}-book.webp', (540, 1080))
        save(src(folder, f'{n}-Devices.jpg').convert('RGB'), f'books/{slug}-devices.webp', (800, 1080))

# Author portraits
for i in (1, 2, 3):
    save(src('05-Author', f'Dan-Arubasa-{i}.jpg').convert('RGB'), f'author/dan-arubasa-{i}.webp', (640, 1200))

# Image sizes for width/height attributes (prevents layout shift)
mp = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'imageManifest.json')
os.makedirs(os.path.dirname(mp), exist_ok=True)
json.dump(MANIFEST, open(mp, 'w'), indent=1)
print('manifest', len(MANIFEST))
