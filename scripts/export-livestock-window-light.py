#!/usr/bin/env python3
"""Composite the drawn weather views into the lit indoor livestock backgrounds."""

import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageOps


ROOT = Path(__file__).resolve().parents[1]
TEXTURES = ROOT / 'public/art/livestock'
WEATHER = 'art/scene-variants/livestock'
SOURCES = ROOT / 'assets/source' / WEATHER / 'windows'
NIGHT_INTERIORS = SOURCES.parent / 'night-interiors'
OUTPUT = ROOT / 'public' / WEATHER
REGISTERED_SIZE = (320, 320)
VARIANTS = ('dawn', 'sunset', 'night', 'rain-day', 'rain-night')
NIGHT_VARIANTS = ('night', 'rain-night')

# Four glass apertures in top-left, top-right, bottom-left, bottom-right order.
# Rectangle ends are exclusive in pixel coordinates of the 320×320 layout.
APERTURES = {
    'barn': (
        (129, 55, 157, 75), (163, 55, 190, 75),
        (129, 81, 157, 99), (163, 81, 190, 99),
    ),
    'tiny/silkworm-rack': (
        (129, 55, 157, 76), (163, 55, 190, 76),
        (129, 81, 157, 100), (163, 81, 190, 100),
    ),
}
# Common landscape rectangle behind the two window frames.
WINDOW = (129, 55, 190, 100)


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def load_image(path):
    with Image.open(path) as image:
        return image.convert('RGB')


def draw_window(base, exterior, apertures):
    x, y, right, bottom = WINDOW
    outdoor = ImageOps.fit(exterior, (right - x, bottom - y), Image.Resampling.NEAREST)
    result = base.copy()
    for left, top, right, bottom in apertures:
        pane = outdoor.crop((left - x, top - y, right - x, bottom - y))
        result.paste(pane, (left, top))
    return result


def audit_pixels(base, result, apertures):
    mask = Image.new('L', base.size)
    draw = ImageDraw.Draw(mask)
    for left, top, right, bottom in apertures:
        draw.rectangle((left, top, right - 1, bottom - 1), fill=255)
    delta = ImageChops.difference(base, result)
    changed = ImageChops.lighter(ImageChops.lighter(*delta.split()[:2]), delta.getchannel('B'))
    outside_changes = ImageChops.subtract(changed, mask).histogram()
    if sum(outside_changes[1:]):
        raise ValueError('The decoded weather texture changes pixels outside the glass apertures')
    return sum(mask.histogram()[1:]), sum(changed.histogram()[1:])


def save_evidence(evidence_dir, scenes):
    evidence_dir.mkdir(parents=True, exist_ok=True)
    columns = max(map(len, scenes.values()))
    small = Image.new('RGB', (130 * columns, 151 * len(scenes)), '#202838')
    large = Image.new('RGB', (184 * columns, 161 * len(scenes)), '#202838')
    label_small, label_large = ImageDraw.Draw(small), ImageDraw.Draw(large)
    for row, (scene, images) in enumerate(scenes.items()):
        for col, (variant, image) in enumerate(images.items()):
            text = f'{Path(scene).name} {variant}'
            x, y = col * 130, row * 151
            label_small.text((x + 3, y + 4), text, fill='white')
            small.paste(image.resize((130, 130), Image.Resampling.NEAREST), (x, y + 20))
            x, y = col * 184, row * 161
            label_large.text((x + 3, y + 4), text, fill='white')
            frame = image.copy()
            for left, top, right, bottom in APERTURES[scene]:
                ImageDraw.Draw(frame).rectangle((left - 1, top - 1, right, bottom), outline='#f263e6')
            window = frame.crop((114, 43, 206, 112))
            large.paste(window.resize((184, 138), Image.Resampling.NEAREST), (x, y + 20))
    examples = {
        'livestock-window-130.png': small,
        'livestock-window-registration.png': large,
    }
    for name, sheet in examples.items():
        sheet.save(evidence_dir / name)
    return [{'path': str(evidence_dir / name), 'sha256': digest(evidence_dir / name)} for name in examples]


def main(args):
    evidence = {}
    results = []
    variants = NIGHT_VARIANTS if args.night_only else VARIANTS
    for scene, apertures in APERTURES.items():
        base_path = TEXTURES / f'{scene}.webp'
        base = load_image(base_path)
        if base.size != REGISTERED_SIZE:
            raise ValueError(f'{base_path} has an unexpected registered size')
        night_path = NIGHT_INTERIORS / f'{Path(scene).name}.png'
        night = load_image(night_path).resize(REGISTERED_SIZE, Image.Resampling.NEAREST)
        evidence[scene] = {'day': base}
        for variant in variants:
            is_night = variant in NIGHT_VARIANTS
            interior, interior_path = (night, night_path) if is_night else (base, base_path)
            source_path = SOURCES / f'{variant}.png'
            output_path = OUTPUT / f'{scene}-{variant}.webp'
            exterior = load_image(source_path)
            result = draw_window(interior, exterior, apertures)
            result.save(output_path, lossless=True, method=6, exact=True)
            decoded = load_image(output_path)
            aperture_pixels, changed_pixels = audit_pixels(interior, decoded, apertures)
            evidence[scene][variant] = decoded
            results.append({
                'scene': scene,
                'variant': variant,
                'base': {'path': str(interior_path.relative_to(ROOT)), 'sha256': digest(interior_path)},
                'exterior': {
                    'path': str(source_path.relative_to(ROOT)),
                    'size': exterior.size,
                    'sha256': digest(source_path),
                },
                'registeredWindow': WINDOW,
                'apertures': apertures,
                'aperturePixels': aperture_pixels,
                'changedPixels': changed_pixels,
                'changedPixelsOutsideApertures': 0,
                'output': {'path': str(output_path.relative_to(ROOT)), 'sha256': digest(output_path)},
            })
    sheets = save_evidence(args.evidence_dir, evidence) if args.evidence_dir else []
    if args.report:
        payload = {
            'date': '2026-12-01',
            'registeredSize': REGISTERED_SIZE,
            'sourceManifest': str((SOURCES / 'source-manifest.json').relative_to(ROOT)),
            'nightInteriorManifest': str((NIGHT_INTERIORS / 'source-manifest.json').relative_to(ROOT)),
            'exporter': 'scripts/export-livestock-window-light.py',
            'evidenceStorage': '证据图仅本地保存',
            'evidence': sheets,
            'assets': results,
        }
        args.report.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--evidence-dir', type=Path)
    parser.add_argument('--report', type=Path)
    parser.add_argument('--night-only', action='store_true')
    main(parser.parse_args())
