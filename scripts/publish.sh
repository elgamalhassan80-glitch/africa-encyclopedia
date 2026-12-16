#!/bin/sh
# Publishing is two invocations so neither step can be killed mid-sequence by a command time limit.
#   1. sh scripts/verify.sh        build + both checks, writes the verify marker
#   2. git add -A && git commit    commit the verified build
#   3. sh scripts/push.sh          pushes only if the tree is clean and the marker is newer than docs/
set -e
cd "$(git rev-parse --show-toplevel)"
echo "publish is two steps now:" >&2
echo "  1. sh scripts/verify.sh" >&2
echo "  2. git add -A && git commit -m '...'" >&2
echo "  3. sh scripts/push.sh" >&2
exit 1
