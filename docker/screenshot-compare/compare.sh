#!/bin/sh
# Joins <page>-android.png and <page>-ios.png side by side, each labelled with its platform.
set -eu

PAGE="${1:?Usage: compare-screenshots <page>, e.g. compare-screenshots products}"
DIR="${COMPARE_DIR:-/work/reports/screenshots/compare}"
FONT='/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf'

ANDROID="$DIR/$PAGE-android.png"
IOS="$DIR/$PAGE-ios.png"
OUT="$DIR/$PAGE-compare.png"

for file in "$ANDROID" "$IOS"; do
	if [ ! -f "$file" ]; then
		echo "Missing screenshot: $file" >&2
		exit 1
	fi
done

# Scale both to the same height, add a label band on top, then join with a 40px gap
magick \
	\( "$ANDROID" -resize x2000 -background white -gravity north -splice 0x100 \
		-font "$FONT" -pointsize 56 -fill black -annotate +0+20 'Android' \) \
	\( "$IOS" -resize x2000 -background white -gravity north -splice 0x100 \
		-font "$FONT" -pointsize 56 -fill black -annotate +0+20 'iOS' \) \
	-background white +smush 40 \
	"$OUT"

echo "Saved $OUT"
