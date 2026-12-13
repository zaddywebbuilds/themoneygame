import numpy as np
from PIL import Image, ImageDraw, ImageFilter
def cutout(im, T=40, crop_bottom=None):
    im = im.convert('RGB')
    if crop_bottom:
        im = im.crop((0, 0, im.width, int(im.height * crop_bottom)))
    a = np.asarray(im).astype(np.float32)
    h, w, _ = a.shape
    border = np.concatenate([a[0], a[:,0], a[:,-1]])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(-1))
    m = Image.fromarray(((dist < T) * 255).astype(np.uint8), 'L').copy()
    seeds = [(x, y) for x in range(0, w, 5) for y in (0, h-1)] + [(x, y) for y in range(0, h, 5) for x in (0, w-1)]
    for s in seeds:
        if m.getpixel(s) == 255: ImageDraw.floodfill(m, s, 128)
    region = np.asarray(m) == 128
    lum = a.mean(-1); lbg = bg.mean()
    shadow = np.clip((1 - lum / lbg) * 1.7, 0, 0.85)
    rgb = a.copy(); alpha = np.ones((h, w), np.float32)
    rgb[region] = 0
    alpha[region] = shadow[region]
    al = Image.fromarray((alpha * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(0.7))
    out = np.dstack([rgb, np.asarray(al)]).astype(np.uint8)
    o = Image.fromarray(out, 'RGBA')
    bbox = o.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox()
    if bbox:
        p = 16
        o = o.crop((max(0, bbox[0]-p), max(0, bbox[1]-p), min(w, bbox[2]+p), min(h, bbox[3]+p)))
    return o
