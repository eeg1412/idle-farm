#!/usr/bin/env python3
"""Register the drawn robot expressions and export lossless 2× display textures."""

import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'assets/source/art/managers/robot'
PUBLIC = ROOT / 'public/art/managers/portraits/robot'
MANAGERS = PUBLIC.parents[0]
ANCHORS = ROOT / 'src/content/manager-portraits.json'
EXPRESSIONS = ('smile', 'happy', 'sad', 'angry')
LOGICAL_SIZE = 460, 289
DENSITY = 2

# Source-pixel coordinates are independent of the banner's logical crop.
PORTRAITS = {
    'female': {
        'crop': (0, 0, 1086, 1060), 'face_x': 540, 'anchor_x': 224,
        'region': [(391, 260), (425, 232), (651, 231), (686, 287), (674, 365), (643, 395),
                   (630, 445), (598, 480), (526, 478), (472, 455), (425, 410), (397, 366)],
        'face_preview': (384, 237, 688, 503),
    },
    'male': {
        'crop': (0, 0, 1024, 1250), 'face_x': 518, 'anchor_x': 221,
        'region': [(385, 280), (415, 254), (597, 246), (637, 276), (636, 354), (615, 381),
                   (605, 457), (551, 490), (478, 476), (432, 447), (398, 386)],
        'face_preview': (377, 244, 650, 510),
    },
}


def read_rgba(path):
    with Image.open(path) as image:
        return image.convert('RGBA')


def expression_source(gender, expression):
    return SOURCE / f'{gender}-{expression}-hd.png'


def register_expression(base, edit, region):
    """Composite the drawn interior face only, keeping the exact base silhouette."""
    if edit.size != base.size:
        raise ValueError('Expressions must share the original canvas dimensions')
    mask = Image.new('L', base.size)
    ImageDraw.Draw(mask).polygon(region, fill=255)
    blended = Image.composite(edit, base, mask.filter(ImageFilter.GaussianBlur(7)))
    blended.putalpha(base.getchannel('A'))
    return blended


def render_texture(painted, layout):
    width, height = (dimension * DENSITY for dimension in LOGICAL_SIZE)
    bust = painted.crop(layout['crop'])
    top_padding = 12
    size = round(bust.width * (height - top_padding) / bust.height), height - top_padding
    if size[0] > bust.width or size[1] > bust.height:
        raise ValueError('Source crop must supply the 2× texture without enlargement')
    scaled = bust.resize(size, Image.Resampling.LANCZOS)
    source_face_x = layout['face_x'] - layout['crop'][0]
    offset = round(layout['anchor_x'] * DENSITY - source_face_x * scaled.width / bust.width)
    frame = Image.new('RGBA', (width, height))
    frame.alpha_composite(scaled, (offset, top_padding))
    ink_left, _, ink_right, _ = frame.getchannel('A').point(lambda a: 255 if a >= 128 else 0).getbbox()
    return frame, {
        'width': LOGICAL_SIZE[0],
        'height': LOGICAL_SIZE[1],
        'faceX': layout['anchor_x'],
        'inkLeft': ink_left / DENSITY,
        'inkRight': ink_right / DENSITY,
    }


def export_portraits():
    PUBLIC.mkdir(parents=True, exist_ok=True)
    anchors, registered = {}, {}
    for gender, layout in PORTRAITS.items():
        base = read_rgba(expression_source(gender, 'smile'))
        for expression in EXPRESSIONS:
            painted = base if expression == 'smile' else register_expression(
                base, read_rgba(expression_source(gender, expression)), layout['region'],
            )
            texture, anchor = render_texture(painted, layout)
            texture.save(PUBLIC / f'{gender}-{expression}.webp', lossless=True, exact=True, method=6)
            registered[gender, expression] = painted
            anchors[gender] = anchor
    (SOURCE / 'anchors.json').write_text(json.dumps(anchors, indent=2) + '\n', encoding='utf-8')
    data = json.loads(ANCHORS.read_text(encoding='utf-8'))
    data['robot'] = anchors
    ANCHORS.write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    return anchors, registered


def add_banner(sheet, texture, anchor, x, y, density=1):
    width, height = 390, 167
    with Image.open(MANAGERS.parent / 'backgrounds/field.webp') as background:
        banner = ImageOps.fit(background.convert('RGBA'), (width * density, height * density))
    left_size = round(width * 0.39)
    scale = min(left_size + 3, (height - 3) * 255 / anchor['height']) / 255
    texture_scale = density * scale * anchor['height'] / texture.height
    resized = texture.resize((round(texture.width * texture_scale), round(texture.height * texture_scale)),
                             Image.Resampling.NEAREST)
    left = round(density * (left_size / 2 - anchor['faceX'] * scale))
    banner.alpha_composite(resized, (left, banner.height - resized.height))
    sheet.paste(banner, (x, y))


def render_evidence(directory, anchors, registered, previous_dir):
    directory.mkdir(parents=True, exist_ok=True)
    banners = Image.new('RGB', (4 * 400, 2 * 290), '#e4d6bd')
    banner_labels = ImageDraw.Draw(banners)
    details = Image.new('RGB', (4 * 320, 2 * 280), '#6b5843')
    detail_labels = ImageDraw.Draw(details)
    comparisons = Image.new('RGB', (3 * 400, 2 * 196), '#e4d6bd')
    comparison_labels = ImageDraw.Draw(comparisons)
    comparisons_hd = Image.new('RGB', (3 * 800, 2 * 363), '#e4d6bd')
    comparison_labels_hd = ImageDraw.Draw(comparisons_hd)
    manager_anchors = json.loads(ANCHORS.read_text(encoding='utf-8'))['estate']
    old = {'female': {'height': 289, 'faceX': 224.05}, 'male': {'height': 289, 'faceX': 221.32}}
    for row, gender in enumerate(PORTRAITS):
        for column, expression in enumerate(EXPRESSIONS):
            asset = read_rgba(PUBLIC / f'{gender}-{expression}.webp')
            x, y = column * 400 + 5, row * 290 + 22
            banner_labels.text((x, y - 17), f'{gender} / {expression}', fill='#464038')
            add_banner(banners, asset, anchors[gender], x, y)
            card = ImageOps.fit(asset, (104, 92), method=Image.Resampling.NEAREST)
            banners.paste(card, (x + 9, y + 174), card)
            face = registered[gender, expression].crop(PORTRAITS[gender]['face_preview'])
            x, y = column * 320 + 6, row * 280 + 12
            detail_labels.text((x, y), f'{gender} / {expression}', fill='white')
            details.paste(face, (x, y + 13), face)
        references = [('human manager', MANAGERS / f'estate/{gender}-smile.webp', manager_anchors[gender])]
        if previous_dir:
            references.append(('prior robot', previous_dir / f'robot-{gender}.png', old[gender]))
        references.append(('redrawn robot', PUBLIC / f'{gender}-smile.webp', anchors[gender]))
        for column, (label, file, anchor) in enumerate(references):
            x, y = column * 400 + 5, row * 196 + 22
            comparison_labels.text((x, y - 17), f'{gender} / {label}', fill='#464038')
            texture = read_rgba(file)
            add_banner(comparisons, texture, anchor, x, y)
            x, y = column * 800 + 10, row * 363 + 22
            comparison_labels_hd.text((x, y - 17), f'{gender} / {label}', fill='#464038')
            add_banner(comparisons_hd, texture, anchor, x, y, density=2)
    for name, sheet in [('banners.png', banners), ('facial-detail.png', details),
                        ('comparison.png', comparisons), ('comparison-2x.png', comparisons_hd)]:
        sheet.save(directory / name)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--evidence', type=Path)
    parser.add_argument('--previous-dir', type=Path)
    args = parser.parse_args()
    exported_anchors, faces = export_portraits()
    if args.evidence:
        render_evidence(args.evidence, exported_anchors, faces, args.previous_dir)
