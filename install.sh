#!/usr/bin/env bash
set -euo pipefail

SKILL_NAME="creative-web-craft"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

MODE="symlink"
TARGET="all"
PROJECT_DIR=""
ACTION="install"

usage() {
  cat <<'EOF'
Usage: ./install.sh [options]

Options:
  --copy              Copy skill files instead of creating symlinks
  --project <path>    Install into a specific project directory instead of globally
  --only <tool>       Target one tool: all (default), codex, claude, antigravity
  --uninstall         Remove symlinks created by this script
  -h, --help          Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --copy) MODE="copy"; shift ;;
    --project)
      [[ $# -ge 2 ]] || { echo "Error: --project requires a path" >&2; exit 1; }
      PROJECT_DIR="$(cd "$2" && pwd)"
      shift 2
      ;;
    --only)
      [[ $# -ge 2 ]] || { echo "Error: --only requires a value" >&2; exit 1; }
      TARGET="$2"
      shift 2
      ;;
    --uninstall) ACTION="uninstall"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage; exit 1 ;;
  esac
done

case "$TARGET" in
  all|codex|claude|antigravity) ;;
  *) echo "Error: invalid --only value '$TARGET' (expected: all|codex|claude|antigravity)" >&2; exit 1 ;;
esac

install_to() {
  local label="$1"
  local base_dir="$2"
  local dest="$base_dir/$SKILL_NAME"

  if [[ "$ACTION" == "uninstall" ]]; then
    if [[ -L "$dest" ]]; then
      local link_target
      link_target="$(readlink "$dest")"
      if [[ "$link_target" == "$SCRIPT_DIR" ]]; then
        rm -f "$dest"
        echo "[removed] $label -> $dest"
      else
        echo "[skipped] $label -> $dest points elsewhere ($link_target)"
      fi
    elif [[ -e "$dest" ]]; then
      echo "[skipped] $label -> $dest is not a symlink (remove manually if copied)"
    else
      echo "[absent]  $label -> $dest"
    fi
    return
  fi

  mkdir -p "$base_dir"

  if [[ "$MODE" == "symlink" ]]; then
    if [[ -e "$dest" && ! -L "$dest" ]]; then
      echo "[skipped] $label -> $dest already exists as a real folder (back up or use --copy after removing it)" >&2
      return 1
    fi
    ln -sfn "$SCRIPT_DIR" "$dest"
    echo "[linked]  $label -> $dest"
  else
    rm -rf "$dest"
    mkdir -p "$dest/references" "$dest/scripts"
    cp "$SCRIPT_DIR/SKILL.md" "$dest/SKILL.md"
    cp "$SCRIPT_DIR/references/"*.md "$dest/references/"
    cp "$SCRIPT_DIR/scripts/"* "$dest/scripts/"
    chmod +x "$dest/scripts/"*.mjs 2>/dev/null || true
    echo "[copied]  $label -> $dest"
  fi
}

should_install() {
  local tool="$1"
  [[ "$TARGET" == "all" || "$TARGET" == "$tool" ]]
}

if [[ -n "$PROJECT_DIR" ]]; then
  # Codex CLI & Antigravity both discover .agents/skills/ in project scope
  if should_install "codex" || should_install "antigravity"; then
    install_to "Codex/Antigravity (project)" "$PROJECT_DIR/.agents/skills"
  fi
  if should_install "claude"; then
    install_to "Claude Code (project)" "$PROJECT_DIR/.claude/skills"
  fi
else
  if should_install "codex"; then
    install_to "Codex CLI" "$HOME/.agents/skills"
  fi
  if should_install "claude"; then
    install_to "Claude Code" "$HOME/.claude/skills"
  fi
  if should_install "antigravity"; then
    install_to "Antigravity" "$HOME/.gemini/config/skills"
  fi
fi

if [[ "$ACTION" == "install" ]]; then
  echo ""
  echo "Done. Tips:"
  echo "  - Claude Code: run /reload-skills in an active session, or invoke /creative-web-craft"
  echo "  - Codex CLI:   run /skills to confirm discovery"
  echo "  - Update all symlinked tools later with: ./update.sh"
fi
