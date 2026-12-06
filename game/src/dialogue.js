// dialogue.js — the dialogue box at the bottom of the screen: speaker name,
// one readable line, and a "click to continue" nudge. Keyboard: Space/Enter
// advances the same way a click does.

export function drawDialogue(ctx, state) {
  const x = 24;
  const y = 548;
  const w = 1232;
  const h = 92;

  // parchment panel
  ctx.fillStyle = 'rgba(24,16,12,0.82)';
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 2;
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.stroke();

  // speaker tag
  ctx.fillStyle = '#f2c14e';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(state.dialogue.speaker + ':', x + 22, y + 28);

  // the line itself, wrapped to fit the panel
  ctx.fillStyle = '#fff6dd';
  ctx.font = '19px Georgia, serif';
  const lines = wrap(ctx, state.dialogue.line, w - 44);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, x + 22, y + 56 + i * 24);
  });

  // nudge, bottom-right of the panel
  ctx.fillStyle = 'rgba(255,233,176,0.75)';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('Klik / Spasi untuk lanjut  •  R = ulang', x + w - 218, y + h - 12);
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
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
