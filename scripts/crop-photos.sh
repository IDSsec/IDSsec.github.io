#!/bin/sh
# Re-crop member photos so every face has the same size and position (macOS only, uses the Vision framework).
# Usage: scripts/crop-photos.sh <input-dir> [output-dir]
# Faces fill ~52% of a 400x400 square, centred; missing margins are padded by extending the photo's edges.
set -e
IN=${1:?input dir}; OUT=${2:-public/images/people}
TOOL=$(mktemp -d)/facecrop
swiftc -O -o "$TOOL" "$(dirname "$0")/facecrop.swift"
mkdir -p "$OUT"
for f in "$IN"/*.jpg "$IN"/*.jpeg "$IN"/*.png "$IN"/*.webp; do
  [ -e "$f" ] || continue
  n=$(basename "${f%.*}").jpg
  printf '%-32s ' "$n"; "$TOOL" crop "$f" "$OUT/$n" 0.52 0.50 400 || echo "(no face detected, skipped)"
done
