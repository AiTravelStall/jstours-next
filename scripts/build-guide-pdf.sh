#!/usr/bin/env bash
# Regenerates the free Hajj guide PDF from /hajj-guide/day-by-day using Chrome's print engine.
# Run against a local production server: npm run build && npm run start, then: npm run guide:pdf
set -euo pipefail
URL="${1:-http://localhost:3000/hajj-guide/day-by-day}"
OUT="public/guides/hajj-2027-day-by-day-guide.pdf"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$OUT" "$URL"
echo "Wrote $OUT"
