// state.js — the single source of truth for "Pasar Apung: Lontar yang Hilang".
// A tiny point-and-click adventure: talk to Mak Siti, collect the Lontar,
// open the Pusaka Chest with the Brass Key, and win.

export const CANVAS_W = 1280;
export const CANVAS_H = 720;

// The puzzle, as a short script the player walks through:
//   1. talk to Mak Siti  -> she hands over the Brass Key (dialogue)
//   2. take the Lontar   -> the Lontar Pusaka joins the inventory
//   3. open the chest    -> needs the Brass Key; opens the ending
export function freshState() {
  return {
    // progress flags
    talkedToSiti: false,
    hasKey: false,
    hasLontar: false,
    chestOpen: false,
    won: false,
    // what the player is doing right now
    selectedItem: null, // 'key' | 'lontar' | null
    hoverHotspot: null, // hotspot id under the mouse
    dialogue: {
      speaker: 'Narator',
      line: 'Selamat datang di Pasar Apung! Lontar Pusaka hilang — bantu Adi menemukannya.',
    },
    objective: 'Tanya Mak Siti tentang Lontar Pusaka.',
    moves: 0, // clicks so far, shown as a light score
    startedAt: Date.now(),
  };
}

export const ITEMS = {
  key: { id: 'key', name: 'Kunci Kuningan', color: '#e8b73c', glyph: 'key' },
  lontar: { id: 'lontar', name: 'Lontar Pusaka', color: '#c98a4b', glyph: 'scroll' },
};

// Talking to Mak Siti: she explains the quest and hands over the Brass Key.
export function talkToSiti(state) {
  if (!state.talkedToSiti) {
    state.talkedToSiti = true;
    state.hasKey = true;
    state.dialogue = {
      speaker: 'Mak Siti',
      line: '“Lontar Pusaka dicuri dan dikunci di Peti Pusaka! Ambil kunci ini, Nak — lalu rebut lontarnya.”',
    };
    state.objective = 'Ambil Lontar Pusaka, lalu buka Peti Pusaka.';
    return 'key';
  }
  state.dialogue = {
    speaker: 'Mak Siti',
    line: '“Cepat, Nak! Lontarnya di perahu itu, petinya di ujung dermaga. Pasar menunggu!”',
  };
  return null;
}

// Picking up the floating Lontar scroll from the little boat.
export function takeLontar(state) {
  if (state.hasLontar) {
    state.dialogue = {
      speaker: 'Adi',
      line: '“Lontar Pusaka sudah aman di tasku. Tinggal membuka petinya.”',
    };
    return null;
  }
  state.hasLontar = true;
  state.dialogue = {
    speaker: 'Adi',
    line: '“Dapat! Lontar Pusaka — aksara lontarnya masih utuh. Sekarang buka Peti Pusaka!”',
  };
  state.objective = 'Buka Peti Pusaka dengan Kunci Kuningan.';
  return 'lontar';
}

// The chest: locked until the player holds the Brass Key.
export function useChest(state) {
  if (state.chestOpen) {
    state.dialogue = {
      speaker: 'Narator',
      line: 'Peti Pusaka terbuka. Lontar Pusaka kembali ke tempatnya — Pasar Apung terselamatkan!',
    };
    return 'open';
  }
  if (!state.hasKey) {
    state.dialogue = {
      speaker: 'Adi',
      line: '“Terkunci rapat! Pasti ada kuncinya di sekitar sini. Tanya Mak Siti dulu, ah.”',
    };
    return 'locked';
  }
  state.chestOpen = true;
  state.won = true;
  state.dialogue = {
    speaker: 'Narator',
    line: 'KLIK! Kunci Kuningan memutar — Peti Pusaka terbuka! Lontar Pusaka kembali ke Pasar Apung!',
  };
  state.objective = 'SELESAI — Lontar kembali! Terima kasih sudah bermain.';
  return 'opened';
}

// Clicking an inventory item selects it (click again to put it away).
export function selectItem(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  if (state.selectedItem) {
    const item = ITEMS[itemId];
    state.dialogue = {
      speaker: 'Adi',
      line: `“${item.name} di tangan. Klik Peti Pusaka untuk memakainya.”`,
    };
  }
}

// A plain click on open water / sky: a small flavour line, never a dead end.
export function idleClick(state, x, y) {
  const lines = [
    'Air sungai berkilau. Perahu-perahu lewat membawa buah dan kain batik.',
    'Aroma sate dan kue lapis tercium dari kios-kios apung.',
    'Di kejauhan, atap Rumah Gadang menjulang seperti tanduk kerbau.',
  ];
  state.dialogue = { speaker: 'Narator', line: lines[(state.moves + x) % lines.length] };
}
