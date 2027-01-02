#!/usr/bin/env python3
"""Photograph-source check for the animal cards.

Every card that shows a photograph must name where it came from, in a way a
reader can follow. A card passes when either:
  * its Commons file name contains the genus, the specific epithet, or the
    English name, so the file itself claims the species; or
  * it carries no Commons file name but carries a source URL (an observation
    page or the like) with the photographer and licence recorded.
A card that fails is listed below and the build stops. An exception must be
written into scripts/photo-exceptions.json with the page where the species
claim was read, never granted silently.

A file name can be right while the picture is wrong; that is not catchable
here. A new image is admitted only after its own source page names the
species - one page read per image, by hand.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def norm(x):
    return re.sub(r'[^a-z0-9]', '', (x or '').lower())

def records(src):
    out, i = [], 0
    while True:
        i = src.find('"n":', i)
        if i < 0:
            return out
        start = src.rfind('{', 0, i)
        depth, j = 0, start
        while j < len(src):
            if src[j] == '{':
                depth += 1
            elif src[j] == '}':
                depth -= 1
                if depth == 0:
                    break
            j += 1
        out.append(src[start:j + 1])
        i = j

def main():
    exc_path = os.path.join(ROOT, 'scripts', 'photo-exceptions.json')
    exceptions = {}
    if os.path.exists(exc_path):
        with open(exc_path, encoding='utf-8') as fh:
            exceptions = {str(k): v for k, v in json.load(fh).items()}
    total, passname, passurl, exc, fail = 0, 0, 0, 0, []
    for path in sorted(glob.glob(os.path.join(ROOT, 'src', 'animals*.ts'))):
        src = open(path, encoding='utf-8').read()
        for raw in records(src):
            try:
                o = json.loads(raw)
            except Exception:
                continue
            total += 1
            n = str(o.get('n'))
            fname = (o.get('file') or '').strip()
            if not fname:
                if (o.get('src') or '').startswith('http') and o.get('artist') and o.get('lic'):
                    passurl += 1
                else:
                    fail.append((n, o.get('en', ''), 'no file name and no source url'))
                continue
            parts = (o.get('lat') or '').split()
            genus = parts[0] if parts else ''
            epi = parts[1] if len(parts) > 1 else ''
            nf = norm(fname)
            words = [w for w in re.split(r'[^A-Za-z]', o.get('en') or '') if len(w) > 3]
            ok = (genus and norm(genus) in nf) or (epi and norm(epi) in nf) or any(norm(w) in nf for w in words[:2])
            if ok:
                passname += 1
            elif n in exceptions:
                exc += 1
            else:
                fail.append((n, o.get('en', ''), fname))
    print('photo-check: %d cards, %d name the species in the file name, %d carry a source url instead, %d recorded exceptions, %d failing'
          % (total, passname, passurl, exc, len(fail)))
    for f in fail:
        print('  FAIL card %s %s: %s' % f)
    return 1 if fail else 0

if __name__ == '__main__':
    sys.exit(main())
