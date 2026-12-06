// shots.js — screenshot presets. The game reads ?shot=<name> from the URL and
// jumps straight into that state, so the screenshots are real renders of the
// game's own code, each in a different state. Used by the maker only;
// a normal player opens the game with no query and starts at the beginning.

import { talkToSiti, takeLontar, useChest } from './state.js';

// Apply a preset to a fresh state. Unknown names leave the state alone.
export function applyShot(state, name) {
  if (name === 'start') {
    // the opening scene: nothing collected yet
    return;
  }
  if (name === 'dialogue') {
    talkToSiti(state);
    state.moves = 1;
    state.hoverHotspot = 'siti';
    return;
  }
  if (name === 'inventory') {
    talkToSiti(state);
    takeLontar(state);
    state.moves = 2;
    state.selectedItem = 'key';
    state.hoverHotspot = 'chest';
    state.dialogue = {
      speaker: 'Adi',
      line: '“Kunci dan Lontar sudah di tangan. Sekarang — buka Peti Pusaka!”',
    };
    return;
  }
  if (name === 'solved') {
    talkToSiti(state);
    takeLontar(state);
    useChest(state);
    state.moves = 3;
    state.hoverHotspot = null;
    return;
  }
}

export const SHOT_NAMES = ['start', 'dialogue', 'inventory', 'solved'];
