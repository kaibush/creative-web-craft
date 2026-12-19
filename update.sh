#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ ! -d "$SCRIPT_DIR/.git" ]]; then
  echo "Error: $SCRIPT_DIR is not a Git repository." >&2
  exit 1
fi

echo "Pulling latest updates (fast-forward only)..."
git -C "$SCRIPT_DIR" pull --ff-only

echo ""
echo "Updated to:"
git -C "$SCRIPT_DIR" log -n 1 --oneline
