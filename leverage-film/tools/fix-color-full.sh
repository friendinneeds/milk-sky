#!/usr/bin/env bash
# Remotion 4.0.508 writes full-range BT.601 (yuvj420p). The skill's fix-color-matrix.sh assumes limited range and
# stretches the levels, so convert here with zscale from full-range BT.601 to limited-range BT.709 with full tags.
set -e
ffmpeg -nostdin -v error -y -i "$1" \
  -vf "zscale=matrixin=470bg:rangein=full:matrix=709:range=limited,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv" \
  -c:v libx264 -crf 12 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -c:a copy -movflags +faststart "$2"
