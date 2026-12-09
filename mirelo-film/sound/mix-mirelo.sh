#!/usr/bin/env bash
# Lay Mirelo's audio under the rendered film.
# sound/mirelo/sfx-a.wav, sfx-b.wav: video_to_sfx (sfx-2.0, 2 variants, seed 3054840269)
# sound/mirelo/music.mp3: generate_music scored to the picture, no prompt
# sound/mirelo/glass-2.wav: text_to_sfx glass break (seed 1945007676, take 2), crash at 0.27 s
# sound/mirelo/sting-2.wav: text_to_sfx tense string sting (seed 3879075123, take 2)
# The glass hit lands on 3.65 s (shot 2 waveform grows), the sting starts at
# 6.55 s (shot 3 waveform grows) and fades out before the cut at 8.60 s.
# The music ducks under both.
# Usage: mix-mirelo.sh a|b   (run from repo root)
set -euo pipefail
v=${1:-a}
S=mirelo-film/sound/mirelo
ffmpeg -v error -y -i out/film.mp4 -i "$S/sfx-$v.wav" -i "$S/music.mp3" \
 -i "$S/glass-2.wav" -i "$S/sting-2.wav" -filter_complex "
 [1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=6dB[s];
 [3:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=-1dB,adelay=3380|3380[g];
 [4:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=-9dB,afade=t=out:st=1.65:d=0.4,adelay=6550|6550[t];
 [g][t]amix=inputs=2:normalize=0:duration=longest,apad=whole_dur=20[hero];
 [hero]asplit[hero1][key];
 [2:a]aresample=48000,volume=-5dB,afade=t=out:st=19.4:d=0.6[m0];
 [m0][key]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[m];
 [m][s][hero1]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.8:level=false[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -t 20 -movflags +faststart "out/film-mirelo-$v.mp4"
