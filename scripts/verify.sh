#!/bin/sh
# Step 1 of publishing: build and run both checks. Writes a marker only if everything passed.
# Run this on its own, let it exit clean, then commit, then run scripts/push.sh.
set -e
cd "$(git rev-parse --show-toplevel)"
npm run build
python3 scripts/check-photos.py
node scripts/check-anatomy.mjs
node scripts/check-routes.mjs
date -u +%Y-%m-%dT%H:%M:%SZ > .git/africa-verify-ok
echo "verify: build and both checks passed at $(cat .git/africa-verify-ok)"
