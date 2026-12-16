#!/bin/sh
# Step 2 of publishing: push, and only after scripts/verify.sh has exited clean on this working tree.
# Refuses when the tree is dirty, when no verify marker exists, or when the build in docs/ is older than the marker.
set -e
cd "$(git rev-parse --show-toplevel)"
[ -f .git/africa-verify-ok ] || { echo "push refused: no verify marker, run scripts/verify.sh first" >&2; exit 1; }
if [ -n "$(git status --porcelain)" ]; then
  echo "push refused: working tree is not clean, commit the verified build first" >&2
  git status --porcelain >&2
  exit 1
fi
newest_docs=$(find docs -type f -newer .git/africa-verify-ok -print -quit)
[ -z "$newest_docs" ] || { echo "push refused: docs/ has files newer than the verify run, re-run scripts/verify.sh" >&2; exit 1; }
node scripts/check-anatomy.mjs
# the sandbox injects core.hooksPath=/dev/null via GIT_CONFIG_PARAMETERS, which would skip the pre-push hook
env -u GIT_CONFIG_PARAMETERS GIT_ASKPASS=${GIT_ASKPASS:-/tmp/ap.sh} git push origin main
