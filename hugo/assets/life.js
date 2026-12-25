const canvas = document.querySelector('#life');
const ctx = canvas.getContext('2d');
const button = document.querySelector('#toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const spacing = 40;
const transitionMs = 850;
const generationMs = 2000;
let cols, rows, current, next;
let elapsed = 0;
let lastFrame = 0;
let playing = false;
let frameId, fallbackTimer;
let generation = 0;
const check = document.querySelector('#motion-check');

function reportMotion() {
  if (!check || check.hidden) return;
  const state = playing ? 'Playing' : 'Paused';
  const preference = reducedMotion.matches ? ' · Reduce Motion on' : '';
  check.textContent = state + ' · Gen ' + generation + preference;
}

function evolve() {
  for (let i = 0; i < current.length; i++) {
    const x = i % cols, y = Math.floor(i / cols);
    let count = 0;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue;
        const col = x + dx, row = y + dy;
        // As in the original site, new patterns can enter from beyond the edges.
        const outside = col < 0 || col >= cols || row < 0 || row >= rows;
        count += outside ? Math.round(Math.random()) : current[row * cols + col];
      }
    }
    next[i] = count === 3 || (current[i] && count === 2);
  }
}

function draw() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const ink = dark ? '#f6f6f5' : '#191919';
  const t = Math.min(elapsed / transitionMs, 1);
  const progress = t * t * (3 - 2 * t);
  const pulse = Math.sin(t * Math.PI);
  ctx.clearRect(0, 0, cols * spacing, rows * spacing);
  for (let i = 0; i < current.length; i++) {
    const value = current[i] + (next[i] - current[i]) * progress;
    const birth = next[i] > current[i];
    const x = (i % cols + 0.5) * spacing;
    const y = (Math.floor(i / cols) + 0.5) * spacing;
    const size = 1 + value;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(value * Math.PI / 4);
    ctx.scale(size, size);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(4, 0);
    ctx.moveTo(0, -4);
    ctx.lineTo(0, 4);
    ctx.strokeStyle = ink;
    ctx.globalAlpha = dark ? 0.035 + value * 0.07 : 0.05 + value * 0.1;
    ctx.stroke();
    if (birth) {
      ctx.strokeStyle = dark ? '#ff8668' : '#e54c29';
      ctx.globalAlpha = pulse * 0.14;
      ctx.stroke();
    }
    ctx.restore();
  }
}

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  ctx.scale(scale, scale);
  if (cols !== Math.ceil(w / spacing) || rows !== Math.ceil(h / spacing)) {
    cols = Math.ceil(w / spacing);
    rows = Math.ceil(h / spacing);
    current = Uint8Array.from({length: cols * rows}, () => Math.random() < 0.2);
    next = new Uint8Array(current.length);
    elapsed = 0;
    evolve();
  }
  draw();
}

function tick(now) {
  const delta = now - lastFrame;
  if (delta < 32) return;
  // Preserve real time on low frame rates, without replaying a long-hidden tab.
  const resting = elapsed >= transitionMs;
  elapsed += Math.min(delta, generationMs);
  lastFrame = now;
  if (elapsed >= generationMs) {
    elapsed -= generationMs;
    [current, next] = [next, current];
    evolve();
    generation++;
    reportMotion();
  } else if (resting) {
    return;
  }
  draw();
}

function animate(now) {
  tick(now);
  frameId = requestAnimationFrame(animate);
}

function play(active) {
  playing = active;
  cancelAnimationFrame(frameId);
  clearInterval(fallbackTimer);
  if (playing) {
    lastFrame = performance.now();
    frameId = requestAnimationFrame(animate);
    // Advance the board even in a visible webview that stops delivering frames.
    fallbackTimer = setInterval(() => {
      const now = performance.now();
      if (!document.hidden && now - lastFrame >= generationMs) tick(now);
    }, generationMs);
  }
  reportMotion();
  button.dataset.paused = String(!playing);
  button.title = (playing ? 'Pause' : 'Play') + ' background animation';
  button.setAttribute('aria-label', button.title);
}

resize();
window.addEventListener('resize', resize);
new MutationObserver(draw).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
// An explicit choice follows the visitor across Hugo pages in this tab.
function setMotion(choice) {
  document.documentElement.dataset.motion = choice;
  play(choice === 'auto' ? !reducedMotion.matches : choice === 'play');
}

function rememberMotion(choice) {
  setMotion(choice);
  try { sessionStorage.setItem('life-motion', choice); } catch { /* Storage is optional. */ }
}

let initialMotion = 'auto';
try { initialMotion = sessionStorage.getItem('life-motion') || 'auto'; } catch { /* Storage is optional. */ }
setMotion(initialMotion);
reducedMotion.addEventListener('change', () => rememberMotion('auto'));
button.hidden = false;
button.onclick = () => rememberMotion(playing ? 'pause' : 'play');
