// hotspots.js — the three clickable things in the scene. Each one is drawn with
// a pulsing glow ring and a name label, so it always looks usable, and each one
// carries its own hit area. Clicking dispatches to the puzzle logic in state.js.

import { talkToSiti, takeLontar, useChest } from './state.js';

export const HOTSPOTS = [
  {
    id: 'siti',
    name: 'Mak Siti',
    hint: 'Tanya tentang Lontar',
    // circle around Mak Siti, behind the fruit stall
    cx: 185, cy: 300, r: 62,
    labelX: 185, labelY: 196,
  },
  {
    id: 'lontar',
    name: 'Lontar Pusaka',
    hint: 'Ambil lontar itu!',
    // circle around the scroll floating above the little boat
    cx: 420, cy: 528, r: 58,
    labelX: 420, labelY: 452,
  },
  {
    id: 'chest',
    name: 'Peti Pusaka',
    hint: 'Terkunci — butuh kunci',
    // circle around the chest at the end of the dock
    cx: 1105, cy: 330, r: 66,
    labelX: 1105, labelY: 216,
  },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const dx = x - h.cx;
    const dy = y - h.cy;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

// Draw the chest itself (it lives on the dock, right side).
export function drawChest(ctx, t, state) {
  const x = 1105;
  const y = 330;
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 52, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // wooden body
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(-48, -34, 96, 40);
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(-48, -34, 96, 12);
  // lid: closed dome, or flipped open once solved
  if (state.chestOpen) {
    ctx.fillStyle = '#8a5a33';
    ctx.save();
    ctx.translate(-48, -34);
    ctx.rotate(-1.9);
    ctx.fillRect(0, -26, 96, 26);
    ctx.restore();
    // golden glow spilling out of the open chest
    const glow = ctx.createRadialGradient(0, -30, 4, 0, -30, 70);
    glow.addColorStop(0, 'rgba(255,220,120,0.9)');
    glow.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-70, -100, 140, 110);
  } else {
    ctx.fillStyle = '#7a4a21';
    ctx.beginPath();
    ctx.moveTo(-48, -34);
    ctx.quadraticCurveTo(0, -66, 48, -34);
    ctx.lineTo(48, -22);
    ctx.lineTo(-48, -22);
    ctx.closePath();
    ctx.fill();
    // brass bands + big padlock
    ctx.fillStyle = '#e8b73c';
    ctx.fillRect(-8, -46, 16, 52);
    ctx.fillStyle = '#c9972a';
    ctx.fillRect(-14, -12, 28, 18);
    ctx.strokeStyle = '#e8b73c';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -14, 9, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();
}

// Draw the Lontar scroll floating above the little boat (until taken).
export function drawLontar(ctx, t, state) {
  if (state.hasLontar) return;
  const x = 420;
  const y = 512 + Math.sin(t * 1.2) * 6;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 0.8) * 0.08);

  // magic sparkle halo
  const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
  halo.addColorStop(0, 'rgba(255,230,150,0.75)');
  halo.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-52, -52, 104, 104);

  // rolled palm-leaf scroll
  ctx.fillStyle = '#c98a4b';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c07a';
  ctx.beginPath();
  ctx.ellipse(0, -2, 30, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a33';
  ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(-22, i * 5);
    ctx.lineTo(22, i * 5);
    ctx.stroke();
  }
  // ties
  ctx.strokeStyle = '#7a2e4d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-12, -13);
  ctx.lineTo(-12, 13);
  ctx.moveTo(12, -13);
  ctx.lineTo(12, 13);
  ctx.stroke();
  ctx.restore();
}

// The pulsing glow + label every hotspot wears, so the player can see it.
export function drawHotspotMarkers(ctx, t, state) {
  for (const h of HOTSPOTS) {
    // once the Lontar is in the inventory, its hotspot is spent: hide the marker
    if (h.id === 'lontar' && state.hasLontar) continue;
    const hovered = state.hoverHotspot === h.id;
    const pulse = 0.55 + Math.sin(t * 2.4 + h.cx) * 0.25 + (hovered ? 0.3 : 0);
    const r = h.r + (hovered ? 8 : 0) + Math.sin(t * 2.4) * 3;

    ctx.save();
    ctx.strokeStyle = `rgba(255,214,90,${pulse})`;
    ctx.lineWidth = hovered ? 4 : 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(h.cx, h.cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // name label above the hotspot
    ctx.font = 'bold 16px Georgia, serif';
    const w = ctx.measureText(h.name).width + 26;
    ctx.fillStyle = 'rgba(30,20,16,0.78)';
    roundRectPath(ctx, h.labelX - w / 2, h.labelY - 15, w, 28, 14);
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.name, h.labelX, h.labelY);
    ctx.textAlign = 'left';

    // hint under the label while hovered (or the chest's lock hint)
    if (hovered || (h.id === 'chest' && !state.chestOpen)) {
      const hint = h.id === 'chest' && state.hasKey
        ? 'Klik untuk membuka!'
        : h.id === 'chest' && state.chestOpen
          ? 'Terbuka!'
          : h.hint;
      ctx.font = 'italic 14px Georgia, serif';
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.textAlign = 'center';
      ctx.fillText(hint, h.cx, h.labelY + 30);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Route a click on a hotspot to the puzzle logic. Returns the event name.
export function activateHotspot(state, id) {
  state.moves += 1;
  if (id === 'siti') return talkToSiti(state);
  if (id === 'lontar') return takeLontar(state);
  if (id === 'chest') return useChest(state);
  return null;
}
