#!/usr/bin/env zsh
set -euo pipefail
export PATH="$PWD/.local/node/bin:$PATH"
npm run dev -- --host 127.0.0.1 --port 5173
