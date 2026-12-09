import {writeFileSync} from 'fs';
import {exportCursorTrack} from './src/cursorPhysics';
import {CURSOR_CFG} from './src/connect-config';
writeFileSync('cursor-track.json', JSON.stringify(exportCursorTrack(CURSOR_CFG, 60, 2.4), null, 1));
console.log('wrote cursor-track.json');
