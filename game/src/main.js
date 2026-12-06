// main.js — bootstrap + game loop + input for "Pasar Apung: Lontar yang Hilang".
// Mouse: move to hover a hotspot, click to use it or an inventory item.
// Keyboard: Tab cycles the hotspots, Enter/Space activates the focused one,
// 1/2 select an inventory item, R restarts, M toggles the music loop.

import { CANVAS_W, CANVAS_H, freshState, selectItem, idleClick } from './state.js';
import { drawScene } from './scene.js';
import { drawMakSiti, drawAdi } from './character.js';
import {
  HOTSPOTS, hotspotAt, drawChest, drawLontar, drawHotspotMarkers, activateHotspot,
} from './hotspots.js';
import { drawDialogue } from './dialogue.js';
import { drawInventory, inventorySlotAt } from './inventory.js';
import { playClick, playPickup, playUnlock, playLocked, toggleMusic } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

let state = freshState();
let focusIndex = 0; // keyboard focus: which hotspot Tab has selected
let musicOn = false;

// A ?shot= preset jumps straight into a state for screenshots.
const params = new URLSearchParams(location.search);
applyShot(state, params.get('shot'));

// Fit the 1280x720 stage into the window, keeping the aspect ratio.
function resize() {
  const scale = Math.min(window.innerWidth / CANVAS_W, window.innerHeight / CANVAS_H);
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  canvas.style.width = `${Math.floor(CANVAS_W * scale)}px`;
  canvas.style.height = `${Math.floor(CANVAS_H * scale)}px`;
}
window.addEventListener('resize', resize);
resize();

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (CANVAS_W / rect.width),
    y: (event.clientY - rect.top) * (CANVAS_H / rect.height),
  };
}

function announce() {
  statusEl.textContent = `${state.dialogue.speaker}: ${state.dialogue.line} ${state.objective}`;
}

// --- mouse input -----------------------------------------------------------
canvas.addEventListener('mousemove', (event) => {
  const { x, y } = canvasPoint(event);
  const hit = hotspotAt(x, y);
  state.hoverHotspot = hit ? hit.id : null;
  canvas.style.cursor = hit || inventorySlotAt(x, y) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  const { x, y } = canvasPoint(event);

  // inventory first: clicking a filled slot picks the item up
  const slot = inventorySlotAt(x, y);
  if (slot) {
    const owned = slot === 'key' ? state.hasKey : state.hasLontar;
    if (owned) {
      selectItem(state, slot);
      playClick();
      announce();
    }
    return;
  }

  const hit = hotspotAt(x, y);
  if (hit) {
    const result = activateHotspot(state, hit.id);
    if (result === 'key' || result === 'lontar') playPickup();
    else if (result === 'opened') playUnlock();
    else if (result === 'locked') playLocked();
    else playClick();
    announce();
    return;
  }

  idleClick(state, Math.floor(x), Math.floor(y));
  playClick();
  announce();
});

// --- keyboard input --------------------------------------------------------
window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    focusIndex = (focusIndex + 1) % HOTSPOTS.length;
    state.hoverHotspot = HOTSPOTS[focusIndex].id;
    return;
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const id = state.hoverHotspot ?? HOTSPOTS[focusIndex].id;
    const result = activateHotspot(state, id);
    if (result === 'key' || result === 'lontar') playPickup();
    else if (result === 'opened') playUnlock();
    else if (result === 'locked') playLocked();
    announce();
    return;
  }
  if (event.key === '1' && state.hasKey) { selectItem(state, 'key'); announce(); }
  if (event.key === '2' && state.hasLontar) { selectItem(state, 'lontar'); announce(); }
  if (event.key === 'r' || event.key === 'R') {
    state = freshState();
    focusIndex = 0;
    announce();
  }
  if (event.key === 'm' || event.key === 'M') {
    musicOn = toggleMusic(!musicOn);
  }
});

// --- the win banner --------------------------------------------------------
function drawWinBanner(ctx, t) {
  const pulse = 0.85 + Math.sin(t * 3) * 0.15;
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = 'rgba(20,12,8,0.55)';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.fillStyle = '#fff3c4';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎉 LONTAR KEMBALI! 🎉', CANVAS_W / 2, 300);
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = '#ffe9b0';
  ctx.fillText('Pasar Apung terselamatkan — terima kasih sudah bermain!', CANVAS_W / 2, 348);
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillStyle = 'rgba(255,233,176,0.85)';
  ctx.fillText('Tekan R untuk bermain lagi', CANVAS_W / 2, 388);
  ctx.textAlign = 'left';
  ctx.restore();
}

// --- render loop -----------------------------------------------------------
function draw(t) {
  drawScene(ctx, t, state);
  drawLontar(ctx, t, state);
  drawMakSiti(ctx, t, state);
  drawAdi(ctx, t, state);
  drawChest(ctx, t, state);
  drawHotspotMarkers(ctx, t, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  if (state.won) drawWinBanner(ctx, t);
}

let last = 0;
function frame(now) {
  const t = now / 1000;
  if (now - last > 1000 / 30 || last === 0) draw(t);
  last = now;
  requestAnimationFrame(frame);
}

announce();
requestAnimationFrame(frame);
