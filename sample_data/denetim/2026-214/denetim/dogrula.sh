#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../../.." && pwd)"
cd "$ROOT"
node tools/denetim-dogrula.mjs
node tools/denetim-varyant-dogrula.mjs
