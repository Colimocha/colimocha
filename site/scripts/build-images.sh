#!/usr/bin/env bash
# Regenerates the responsive headshot set from the archival master.
#
#   site/images/headshot.jpg          <- master (1738x2612, do not delete)
#   site/images/headshot-<w>.webp     <- generated
#   site/images/headshot-<w>.jpg      <- generated (fallback for old Safari)
#
# Requires: sips (macOS) and cwebp (`brew install webp`).
set -euo pipefail

cd "$(dirname "$0")/.."
MASTER="images/headshot.jpg"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# Widths in CSS px, chosen from the two slots the portrait renders into:
#   mobile band  100vw x 62vh  -> ~440px wide at 1x, ~880px at 2x
#   desktop      48vw, max 922px at 1920 wide -> ~1400px at 1.5x
WIDTHS=(480 880 1400)

for w in "${WIDTHS[@]}"; do
  sips --resampleWidth "$w" "$MASTER" --out "$TMP/hs-$w.jpg" >/dev/null
  cwebp -q 78 -m 6 -sharp_yuv -quiet "$TMP/hs-$w.jpg" -o "images/headshot-$w.webp"
  printf 'images/headshot-%s.webp  %s bytes\n' "$w" "$(wc -c < "images/headshot-$w.webp" | tr -d ' ')"
done

# One JPEG fallback, at the middle width, for browsers without WebP.
cp "$TMP/hs-880.jpg" "images/headshot-880.jpg"
printf 'images/headshot-880.jpg   %s bytes\n' "$(wc -c < images/headshot-880.jpg | tr -d ' ')"
