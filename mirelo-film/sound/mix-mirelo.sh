#!/usr/bin/env bash
# Lay Mirelo's audio under the rendered film.
# sound/mirelo/sfx-a.wav, sfx-b.wav: video_to_sfx (sfx-2.0, 2 variants, seed 3054840269)
# sound/mirelo/music.mp3: generate_music scored to the picture, no prompt
# Usage: mix-mirelo.sh a|b   (run from repo root)
set -euo pipefail
v=${1:-a}
S=mirelo-film/sound/mirelo
ffmpeg -v error -y -i out/film.mp4 -i "$S/sfx-$v.wav" -i "$S/music.mp3" -filter_complex \
 "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=6dB[s];[2:a]aresample=48000,volume=-5dB,afade=t=out:st=19.4:d=0.6[m];[m][s]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.8:level=false[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -t 20 -movflags +faststart "out/film-mirelo-$v.mp4"
