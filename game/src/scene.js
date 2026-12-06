// scene.js — paints the floating market: dawn sky, river, boats, stalls and a
// Rumah Gadang silhouette. Everything is drawn in code: gradients, soft shapes
// and a batik band, no external images.

export function drawScene(ctx, t, state) {
  const W = 1280;
  const H = 720;

  // --- dawn sky, warm over the river ---
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#ffd9a0');
  sky.addColorStop(0.45, '#ffb37a');
  sky.addColorStop(1, '#ff8f6b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 430);

  // sun with a soft halo
  const sun = ctx.createRadialGradient(1010, 120, 10, 1010, 120, 150);
  sun.addColorStop(0, 'rgba(255,244,200,0.95)');
  sun.addColorStop(0.35, 'rgba(255,214,120,0.55)');
  sun.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(830, -40, 360, 320);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(1010, 120, 46, 0, Math.PI * 2);
  ctx.fill();

  // drifting clouds
  ctx.fillStyle = 'rgba(255,240,220,0.85)';
  cloud(ctx, 180, 90, 1.0, t);
  cloud(ctx, 560, 60, 0.7, t);
  cloud(ctx, 860, 170, 0.55, t);

  // --- distant Rumah Gadang roofs (the classic horned roofs) ---
  ctx.fillStyle = '#5d3a4a';
  rumahGadang(ctx, 120, 300, 150);
  ctx.fillStyle = '#6e4657';
  rumahGadang(ctx, 330, 315, 110);

  // palm trees framing the market
  palm(ctx, 60, 330, 1.0, t);
  palm(ctx, 1230, 320, 0.9, t);

  // --- the river: deep teal with painted ripples ---
  const river = ctx.createLinearGradient(0, 400, 0, H);
  river.addColorStop(0, '#2e7f7a');
  river.addColorStop(0.5, '#1f6a66');
  river.addColorStop(1, '#15504e');
  ctx.fillStyle = river;
  ctx.fillRect(0, 400, W, 320);

  // sun glitter on the water
  ctx.strokeStyle = 'rgba(255,220,140,0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const y = 430 + i * 34;
    const w = 60 + i * 22;
    const x = 940 + Math.sin(t * 0.7 + i * 1.3) * 26;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.lineTo(x + w / 2, y);
    ctx.stroke();
  }
  // slow ripples
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const x = ((i * 173 + t * 12) % 1400) - 60;
    const y = 450 + (i % 4) * 62;
    ctx.beginPath();
    ctx.ellipse(x, y, 42, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // --- wooden dock planks across the middle ---
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(0, 388, W, 26);
  ctx.fillStyle = '#a06a3d';
  for (let x = 0; x < W; x += 64) ctx.fillRect(x, 388, 4, 26);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 408, W, 6);

  // --- market stalls on the dock: striped awnings, fruit, batik cloth ---
  stall(ctx, 90, 330, '#d94f3d', '#f6e7c9'); // fruit stall (left)
  stall(ctx, 700, 322, '#2f7d5b', '#f6e7c9'); // batik stall (right)
  drawFruit(ctx, 150, 372);
  drawBatikCloth(ctx, 760, 372);

  // --- boats bobbing on the river (kept above the dialogue box) ---
  boat(ctx, 420, 530, 1.0, t, '#7a3b2e'); // the little boat carrying the Lontar
  boat(ctx, 880, 600, 1.25, t + 2, '#3d5a80'); // a passing boat with baskets
  drawBaskets(ctx, 900, 572);

  // --- batik band along the very bottom of the play area ---
  batikBand(ctx, 0, 640, W, 18, t);

  // objective ribbon, top-left, sized to fit the text so it never clips
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textBaseline = 'middle';
  const objText = '★ Tujuan: ' + state.objective;
  const ribbonW = Math.min(1244, ctx.measureText(objText).width + 32);
  ctx.fillStyle = 'rgba(30,20,16,0.72)';
  roundRect(ctx, 18, 16, ribbonW, 40, 10);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.fillText(objText, 34, 37);
}

function cloud(ctx, x, y, s, t) {
  const dx = Math.sin(t * 0.12 + x) * 8;
  ctx.beginPath();
  ctx.ellipse(x + dx, y, 70 * s, 20 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + dx + 44 * s, y + 6 * s, 52 * s, 16 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + dx - 48 * s, y + 8 * s, 46 * s, 14 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function rumahGadang(ctx, x, y, w) {
  // horned roof: two sweeping curves meeting in the middle
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + w * 0.25, y - 52, x + w * 0.5, y - 8);
  ctx.quadraticCurveTo(x + w * 0.75, y - 52, x + w, y);
  ctx.lineTo(x + w - 8, y + 10);
  ctx.lineTo(x + 8, y + 10);
  ctx.closePath();
  ctx.fill();
  // a solid base under the roof so the two horn peaks read as one roof
  ctx.fillRect(x + 2, y - 6, w - 4, 16);
  // little house body under the roof
  ctx.fillRect(x + w * 0.22, y + 10, w * 0.56, 26);
  ctx.fillStyle = 'rgba(255,220,140,0.8)';
  ctx.fillRect(x + w * 0.42, y + 16, 10, 12);
  ctx.fillRect(x + w * 0.56, y + 16, 10, 12);
}

function palm(ctx, x, y, s, t) {
  const sway = Math.sin(t * 0.5 + x) * 4;
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 9 * s;
  ctx.beginPath();
  ctx.moveTo(x, y + 70);
  ctx.quadraticCurveTo(x + 12 * s, y, x + 26 * s + sway, y - 46 * s);
  ctx.stroke();
  ctx.strokeStyle = '#2f7d4f';
  ctx.lineWidth = 6 * s;
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI * (0.15 + i * 0.17);
    const tx = x + 26 * s + Math.cos(a) * 52 * s + sway;
    const ty = y - 46 * s + Math.sin(a) * 26 * s;
    ctx.beginPath();
    ctx.moveTo(x + 26 * s + sway, y - 46 * s);
    ctx.quadraticCurveTo(x + 26 * s + Math.cos(a) * 30 * s, y - 60 * s, tx, ty);
    ctx.stroke();
  }
  // coconuts
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.arc(x + 18 * s, y - 38 * s, 7 * s, 0, Math.PI * 2);
  ctx.arc(x + 30 * s, y - 34 * s, 7 * s, 0, Math.PI * 2);
  ctx.fill();
}

function stall(ctx, x, y, awn, cloth) {
  // posts
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x, y + 30, 10, 78);
  ctx.fillRect(x + 170, y + 30, 10, 78);
  // striped awning
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? awn : cloth;
    ctx.beginPath();
    ctx.moveTo(x - 6 + i * 32, y);
    ctx.lineTo(x - 6 + (i + 1) * 32, y);
    ctx.lineTo(x - 2 + (i + 1) * 32, y + 34);
    ctx.lineTo(x - 2 + i * 32, y + 34);
    ctx.closePath();
    ctx.fill();
  }
  // counter
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(x - 6, y + 66, 192, 14);
  ctx.fillStyle = '#a06a3d';
  ctx.fillRect(x - 6, y + 80, 192, 28);
}

function drawFruit(ctx, x, y) {
  const fruits = ['#e84a2f', '#f2a007', '#7fb069', '#e84a2f', '#f2a007'];
  fruits.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x + i * 26, y - (i % 2) * 6, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.arc(x + i * 26 - 3, y - (i % 2) * 6 - 4, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawBatikCloth(ctx, x, y) {
  ctx.fillStyle = '#7a2e4d';
  ctx.fillRect(x, y - 14, 74, 30);
  ctx.fillStyle = '#f2c14e';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 14 + i * 24, y + 1, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#f6e7c9';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 2, y - 12, 70, 26);
}

function boat(ctx, x, y, s, t, color) {
  const bob = Math.sin(t * 0.9 + x) * 4;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 90 * s, y + bob);
  ctx.lineTo(x + 90 * s, y + bob);
  ctx.lineTo(x + 66 * s, y + 26 * s + bob);
  ctx.lineTo(x - 66 * s, y + 26 * s + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(x - 78 * s, y + 4 * s + bob, 156 * s, 5 * s);
  // reflection
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(x, y + 34 * s, 84 * s, 8 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBaskets(ctx, x, y) {
  ctx.fillStyle = '#b07a3a';
  ctx.fillRect(x - 30, y, 26, 18);
  ctx.fillRect(x + 4, y - 4, 26, 22);
  ctx.fillStyle = '#7fb069';
  ctx.beginPath();
  ctx.arc(x - 17, y - 4, 8, 0, Math.PI * 2);
  ctx.arc(x + 17, y - 8, 8, 0, Math.PI * 2);
  ctx.fill();
}

function batikBand(ctx, x, y, w, h, t) {
  ctx.fillStyle = '#3d2b3f';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#f2c14e';
  for (let px = x + 12; px < x + w; px += 34) {
    const r = 4 + Math.sin(t + px * 0.05) * 1.5;
    ctx.beginPath();
    ctx.arc(px, y + h / 2, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
