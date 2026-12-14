#!/usr/bin/env python3
"""Puts faculty photos into the directory (embed/faculty.js, images/faculty/).

    python3 tools/faculty.py FOLDER            show which photo goes to which person; changes nothing
    python3 tools/faculty.py FOLDER --write    do it
    python3 tools/faculty.py FILE --for SLUG --write    one photo for one person, whatever the file is called

Photos are matched to people by the names in the file name ("Briehn, Connie.jpg", "0112_Briehn_Mrs__Connie_01.jpg").
Only a first and last name together count. Half a match ("Fr Joel.heic", or a new married name), a file that fits
nobody, and two files for one person are listed and left alone: settle those with --for.
Each photo is saved twice, without its camera data: SLUG.jpg (900 px wide, the profile) and SLUG-s.jpg (500, the card).
Needs ffmpeg, and sips (part of macOS) for HEIC.
"""
import argparse, json, pathlib, re, subprocess, sys, tempfile, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
JS = ROOT / 'embed' / 'faculty.js'
OUT = ROOT / 'images' / 'faculty'
KINDS = {'.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.tif', '.tiff'}


def words(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    s = re.sub(r'([a-z])([A-Z])', r'\1 \2', s)          # ConnieBriehn -> Connie Briehn
    return set(re.findall(r'[a-z]+', s.lower()))


def people():
    m = re.search(r'/\* FACULTY \*/ (\[.*?\n  \]);', JS.read_text(), re.S)
    return json.loads(m.group(1))


def match(path, staff):
    """Everyone who fits the file name best: [] nobody, one person, or several (unclear)."""
    w = words(path.stem)
    joined = ''.join(re.findall(r'[a-z]+', path.stem.lower()))
    best, found = 0, []
    for p in staff:
        first, last = words(p['first']), words(p['last'])
        score = 2 * (last <= w) + bool(first & w)      # "Sr. Francis" is enough for Mary Francis
        if ''.join(re.findall('[a-z]+', (p['first'] + p['last']).lower())) in joined:
            score = 3
        if score > best:
            best, found = score, [p]
        elif score == best and score:
            found.append(p)
    return found, best


def save(src, slug):
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        if src.suffix.lower() in ('.heic', '.heif'):
            jpg = pathlib.Path(tmp) / 'in.jpg'
            subprocess.run(['sips', '-s', 'format', 'jpeg', str(src), '--out', str(jpg)], check=True, capture_output=True)
            src = jpg
        for name, width, q in ((slug + '.jpg', 900, 4), (slug + '-s.jpg', 500, 4)):
            subprocess.run(['ffmpeg', '-v', 'fatal', '-y', '-i', str(src), '-frames:v', '1', '-map_metadata', '-1',
                            '-vf', f"scale='min({width},iw)':-2:flags=lanczos,format=yuvj420p", '-q:v', str(q),
                            str(OUT / name)], check=True)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('path', type=pathlib.Path)
    a.add_argument('--for', dest='slug')
    a.add_argument('--write', action='store_true')
    a = a.parse_args()
    staff = people()

    if a.slug:
        if a.slug not in {p['slug'] for p in staff}:
            sys.exit(f'No one in the directory has the slug {a.slug!r}.')
        if not a.path.is_file():
            sys.exit(f'{a.path} is not a file.')
        jobs = {a.slug: [a.path]}
    else:
        if not a.path.is_dir():
            sys.exit(f'{a.path} is not a folder. For one photo, add --for SLUG.')
        jobs = {}
        for f in sorted(a.path.rglob('*')):
            if f.name.startswith('.') or f.suffix.lower() not in KINDS:
                continue
            found, score = match(f, staff)
            if len(found) == 1 and score == 3:
                jobs.setdefault(found[0]['slug'], []).append(f)
                print(f"  {f.name}  ->  {found[0]['name']}")
            elif found:
                print(f"? {f.name}  skipped, half a match: {', '.join(p['name'] for p in found)}")
            else:
                print(f'? {f.name}  fits nobody')

    for slug, files in jobs.items():
        if len(files) > 1:
            print(f"? {slug}: {len(files)} photos, skipped. Choose one with --for {slug}")
        elif a.write:
            save(files[0], slug)
    if not a.slug:
        print('\nNo new photo: ' + (', '.join(p['name'] for p in staff if p['slug'] not in jobs) or 'nobody'))
    n = sum(len(f) == 1 for f in jobs.values())
    print(f"{n} {'saved' if a.write else 'ready; add --write to save them'}")


if __name__ == '__main__':
    main()
