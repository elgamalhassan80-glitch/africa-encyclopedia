#!/bin/sh
# The only supported way to publish: build, check the build renders, check anatomy keys, then push.
# The pre-push hook runs the same two checks, so a plain `git push` is blocked too.
set -e
cd "$(git rev-parse --show-toplevel)"
npm run build
node scripts/check-anatomy.mjs
node scripts/check-render.mjs
# the sandbox injects core.hooksPath=/dev/null via GIT_CONFIG_PARAMETERS, which would skip the pre-push hook
env -u GIT_CONFIG_PARAMETERS GIT_ASKPASS=${GIT_ASKPASS:-/tmp/ap.sh} git push origin main
