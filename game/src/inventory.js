// inventory.js — the inventory strip pinned to the bottom of the screen.
// Two slots: the Brass Key and the Lontar Pusaka. A slot is empty (dashed
// outline + "?"), filled (drawn item + name), or selected (gold border).
// Click a filled slot to pick the item up; click again to put it away.

import { ITEMS } from './state.js';

const STRIP_Y = 648;
const SLOT_W = 168;
const SLOT_H = 58;

export function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(24,16,12,0.78)';
  ctx.fillRect(0, STRIP_Y, 1280, 72);

  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎒 TAS ADI', 24, STRIP_Y + 36);

  const ids = ['key', 'lontar'];
  ids.forEach((id, i) => {
    const x = 150 + i * (SLOT_W + 14);
    const y = STRIP_Y + 7;
    const item = ITEMS[id];
    const owned = id === 'key' ? state.hasKey : state.hasLontar;
    const selected = state.selectedItem === id;

    ctx.save();
    ctx.fillStyle = owned ? '#4a3220' : 'rgba(255,255,255,0.06)';
    roundRectPath(ctx, x, y, SLOT_W, SLOT_H, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd65a' : owned ? '#f2c14e' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = selected ? 3 : 2;
    if (!owned) ctx.setLineDash([6, 5]);
    roundRectPath(ctx, x, y, SLOT_W, SLOT_H, 10);
    ctx.stroke();
    ctx.setLineDash([]);

    if (owned) {
      drawItemGlyph(ctx, item.glyph, x + 26, y + SLOT_H / 2, item.color);
      ctx.fillStyle = '#fff6dd';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.fillText(item.name, x + 52, y + 24);
      ctx.fillStyle = 'rgba(255,233,176,0.8)';
      ctx.font = '12px Georgia, serif';
      ctx.fillText(selected ? 'dipakai ✓' : 'klik untuk pakai', x + 52, y + 42);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText('?', x + 52, y + SLOT_H / 2);
    }
    ctx.restore();
  });

  // move counter + restart hint, right side
  ctx.fillStyle = 'rgba(255,233,176,0.85)';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Langkah: ${state.moves}   •   Klik hotspot yang bercahaya`, 1256, STRIP_Y + 36);
  ctx.textAlign = 'left';
}

// Which inventory slot (if any) sits under this point? 'key' | 'lontar' | null.
export function inventorySlotAt(x, y) {
  if (y < STRIP_Y + 7 || y > STRIP_Y + 7 + SLOT_H) return null;
  const ids = ['key', 'lontar'];
  for (let i = 0; i < ids.length; i++) {
    const sx = 150 + i * (SLOT_W + 14);
    if (x >= sx && x <= sx + SLOT_W) return ids[i];
  }
  return null;
}

// The two item glyphs, drawn in code: a brass key and a rolled scroll.
export function drawItemGlyph(ctx, glyph, cx, cy, color) {
  ctx.save();
  ctx.translate(cx, cy);
  if (glyph === 'key') {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-6, 0, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.lineTo(16, 0);
    ctx.moveTo(12, 0);
    ctx.lineTo(12, 7);
    ctx.moveTo(16, 0);
    ctx.lineTo(16, 6);
    ctx.stroke();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8c07a';
    ctx.beginPath();
    ctx.ellipse(0, -1.5, 11, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a2e4d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-5, -7);
    ctx.lineTo(-5, 7);
    ctx.moveTo(5, -7);
    ctx.lineTo(5, 7);
    ctx.stroke();
  }
  ctx.restore();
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
