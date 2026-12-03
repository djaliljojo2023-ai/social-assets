#!/usr/bin/env bash
# Brings up the editing studio (Remotion, HyperFrames, ffmpeg, Whisper, yt-dlp + music/voice helpers).
# Works in a fresh Claude cloud container and on GitHub Actions (ubuntu-latest). Safe to re-run.
#   bash studio/setup.sh            # install everything
#   source studio/env.sh            # then use the tools
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SUDO=""; [ "$(id -u)" != 0 ] && SUDO="sudo"
log(){ printf '\n== %s\n' "$*"; }

log "apt: ffmpeg, fluidsynth (music), espeak-ng (fallback voice), emoji font"
PKGS="ffmpeg fluidsynth fluid-soundfont-gm espeak-ng fonts-noto-color-emoji"
$SUDO apt-get install -y -q $PKGS >/dev/null 2>&1 || { $SUDO apt-get update -q >/dev/null 2>&1; $SUDO apt-get install -y -q $PKGS >/dev/null; }

log "pip: whisper, yt-dlp, pretty_midi, edge-tts"
PIP="python3 -m pip install -q"; python3 -m pip --version >/dev/null || PIP="pip install -q"
python3 -c "import torch" 2>/dev/null || $PIP torch --index-url https://download.pytorch.org/whl/cpu 2>/dev/null || $PIP torch
$PIP -U openai-whisper yt-dlp pretty_midi edge-tts 2>&1 | grep -v -i warning || true

log "npm: remotion + hyperframes (pinned in studio/package.json)"
( cd "$HERE" && npm install --no-audit --no-fund --loglevel=error )

log "whisper models (official CDN, else the copy in this repo's GitHub release 'studio-models')"
WDIR="$HOME/.cache/whisper"; mkdir -p "$WDIR"
for m in ${WHISPER_MODELS:-small}; do
  [ -s "$WDIR/$m.pt" ] && continue
  python3 -c "import whisper; whisper.load_model('$m')" >/dev/null 2>&1 \
  || curl -fsSL -o "$WDIR/$m.pt" "https://github.com/djaliljojo2023-ai/social-assets/releases/download/studio-models/$m.pt" \
  || echo "!! could not fetch whisper model $m"
done

# Browser for Remotion: use a local headless shell if one exists (cloud container blocks Remotion's CDN).
BROWSER=""
for c in /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell; do [ -x "$c" ] && BROWSER="$c"; done
cat > "$HERE/env.sh" <<ENV
export STUDIO="$HERE"
export PATH="$HERE/node_modules/.bin:\$PATH"
export REMOTION_BROWSER_FLAG="${BROWSER:+--browser-executable=$BROWSER}"
ENV
log "done. Next: source studio/env.sh && bash studio/selftest.sh"
