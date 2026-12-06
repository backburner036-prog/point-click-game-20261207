// character.js — draws the two people of the floating market in code:
// Mak Siti the trader (batik kebaya, headscarf, warm smile) and Adi the
// village boy (the player, standing on the dock with a woven hat).

// Mak Siti stands behind the fruit stall, left side of the dock.
export function drawMakSiti(ctx, t, state) {
  const x = 185;
  const y = 330; // feet on the dock
  const bob = Math.sin(t * 1.4) * 2;
  const talking = state.hoverHotspot === 'siti';

  ctx.save();
  ctx.translate(x, y + bob);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 34, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // long kebaya dress, deep red with gold trim
  ctx.fillStyle = '#a8323e';
  ctx.beginPath();
  ctx.moveTo(-26, -58);
  ctx.quadraticCurveTo(-30, -6, -24, 0);
  ctx.lineTo(24, 0);
  ctx.quadraticCurveTo(30, -6, 26, -58);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-24, -40);
  ctx.lineTo(24, -40);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-26, -12);
  ctx.lineTo(26, -12);
  ctx.stroke();

  // arms, one raised in a welcoming wave when hovered
  ctx.strokeStyle = '#e8b58a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, -52);
  ctx.lineTo(-40, -28);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(24, -52);
  ctx.lineTo(talking ? 44 : 38, talking ? -74 : -30);
  ctx.stroke();

  // head + headscarf (warm orange, tied at the side)
  ctx.fillStyle = '#e8b58a';
  ctx.beginPath();
  ctx.arc(0, -78, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e07840';
  ctx.beginPath();
  ctx.arc(0, -82, 19, Math.PI, 0);
  ctx.quadraticCurveTo(20, -70, 14, -58);
  ctx.lineTo(8, -66);
  ctx.quadraticCurveTo(10, -78, 0, -80);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e07840';
  ctx.beginPath();
  ctx.ellipse(20, -64, 7, 12, 0.5, 0, Math.PI * 2);
  ctx.fill();

  // face: eyes, smile, blush
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.arc(-6, -80, 2.2, 0, Math.PI * 2);
  ctx.arc(6, -80, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a2e1d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -74, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,90,60,0.45)';
  ctx.beginPath();
  ctx.arc(-11, -72, 3.5, 0, Math.PI * 2);
  ctx.arc(11, -72, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Adi, the player character, stands mid-dock looking toward the chest.
export function drawAdi(ctx, t, state) {
  const x = 560;
  const y = 336;
  const bob = Math.sin(t * 1.8 + 1) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // woven hat (caping), wide brim
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.ellipse(0, -96, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-22, -96);
  ctx.quadraticCurveTo(0, -122, 22, -96);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#a8762a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, -100);
  ctx.quadraticCurveTo(0, -116, 18, -100);
  ctx.stroke();

  // head
  ctx.fillStyle = '#e8b58a';
  ctx.beginPath();
  ctx.arc(0, -84, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.arc(-5, -86, 2, 0, Math.PI * 2);
  ctx.arc(5, -86, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a2e1d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -80, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // green shirt + sarong
  ctx.fillStyle = '#2f7d5b';
  ctx.beginPath();
  ctx.moveTo(-18, -70);
  ctx.lineTo(18, -70);
  ctx.lineTo(20, -28);
  ctx.lineTo(-20, -28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a2e4d';
  ctx.fillRect(-19, -28, 38, 28);

  // arms pointing toward the chest when the player has the key
  ctx.strokeStyle = '#e8b58a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, -64);
  ctx.lineTo(-28, -44);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(16, -64);
  ctx.lineTo(state.hasKey ? 34 : 28, state.hasKey ? -58 : -44);
  ctx.stroke();

  ctx.restore();
}
