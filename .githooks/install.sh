#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
scope=${1:-main}
case "$scope" in main|both) ;; *) echo 'Usage: sh .githooks/install.sh [main|both]' >&2; exit 1 ;; esac
if git config --get core.hooksPath >/dev/null; then
    echo 'Custom hooks path detected. Keep your existing setup and integrate pre-push manually.' >&2
    exit 1
fi
target=$(git rev-parse --git-path hooks/pre-push)
if [ -L "$target" ] || { [ -e "$target" ] && ! cmp -s .githooks/pre-push "$target" && [ "$(git hash-object --no-filters "$target")" != 3ea6ed1429ef9c2d48e4ba2ef1bbd55298f0f6b4 ]; }; then
    echo 'Existing pre-push hook left unchanged. Integrate manually.' >&2
    exit 1
fi
mkdir -p "$(dirname "$target")"
cp .githooks/pre-push "$target"
chmod +x "$target"
git config --local registry.guardScope "$scope"
echo "Installed local push protection ($scope)."
