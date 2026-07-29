const stars = document.getElementById('stars');
const floatingHearts = document.getElementById('floatingHearts');
const noButton = document.getElementById('noButton');
const yesButton = document.getElementById('yesButton');
const buttonArea = document.getElementById('buttonArea');
const confetti = document.getElementById('confetti');
const acceptanceForm = document.getElementById('acceptanceForm');

for (let i = 0; i < 95; i++) {
  const star = document.createElement('i');
  star.className = 'star';
  star.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--size:${Math.random() * 2.8 + 1}px;--opacity:${Math.random() * .65 + .2};--duration:${Math.random() * 2 + 1.4}s;--delay:-${Math.random() * 3}s`;
  stars.appendChild(star);
}
for (let i = 0; i < 16; i++) {
  const heart = document.createElement('span');
  heart.className = 'bg-heart'; heart.textContent = '♥';
  heart.style.cssText = `left:${Math.random() * 100}%;bottom:-10%;--size:${Math.random() * 21 + 12}px;--opacity:${Math.random() * .35 + .12};--duration:${Math.random() * 11 + 12}s;--delay:-${Math.random() * 20}s`;
  floatingHearts.appendChild(heart);
}

function escapeNoButton() {
  const area = buttonArea.getBoundingClientRect();
  const button = noButton.getBoundingClientRect();
  const yes = yesButton.getBoundingClientRect();
  noButton.style.position = 'absolute';
  const maxX = Math.max(0, area.width - button.width);
  const maxY = Math.max(0, area.height - button.height);
  let x = 0, y = 0, tries = 0;
  do {
    x = Math.random() * maxX;
    y = Math.random() * maxY;
    const left = area.left + x, top = area.top + y;
    const overlapsYes = left < yes.right + 12 && left + button.width > yes.left - 12 && top < yes.bottom + 12 && top + button.height > yes.top - 12;
    if (!overlapsYes) break;
    tries++;
  } while (tries < 24);
  noButton.style.left = x + 'px';
  noButton.style.top = y + 'px';
  noButton.style.zIndex = '4';
  noButton.style.transition = 'left .28s cubic-bezier(.25,.8,.35,1), top .28s cubic-bezier(.25,.8,.35,1), transform .2s';
  noButton.style.transform = 'rotate(' + ((Math.random() - .5) * 10) + 'deg)';
}

noButton.addEventListener('pointerenter', escapeNoButton);
noButton.addEventListener('pointerdown', (event) => { event.preventDefault(); escapeNoButton(); });
noButton.addEventListener('click', (event) => { event.preventDefault(); escapeNoButton(); });
document.addEventListener('mousemove', (event) => {
  const rect = noButton.getBoundingClientRect();
  const near = Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2)) < 92;
  if (near) escapeNoButton();
});

function createBurst() {
  for (let i = 0; i < 34; i++) {
    const heart = document.createElement('span'); heart.className = 'burst-heart'; heart.textContent = i % 4 ? '♥' : '✦';
    const angle = Math.random() * Math.PI * 2, distance = 80 + Math.random() * 330;
    heart.style.cssText = `left:50%;top:50%;--size:${16 + Math.random() * 26}px;--x:${Math.cos(angle) * distance}px;--y:${Math.sin(angle) * distance}px;--r:${(Math.random()-.5)*300}deg`;
    document.body.appendChild(heart); setTimeout(() => heart.remove(), 2000);
  }
}
function createConfetti() {
  const colors = ['#ff5a91','#ffd167','#ffffff','#b98bff','#ff9dbc'];
  for (let i = 0; i < 115; i++) {
    const piece = document.createElement('i'); piece.className = 'piece';
    piece.style.cssText = `left:${Math.random() * 100}%;--color:${colors[i % colors.length]};--x:${(Math.random()-.5)*150}px;--duration:${2.4 + Math.random() * 2.6}s;--delay:${Math.random()*.55}s;transform:rotate(${Math.random()*180}deg)`;
    confetti.appendChild(piece); setTimeout(() => piece.remove(), 5600);
  }
}
function playRomanticMusic() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain(); master.gain.setValueAtTime(.0001, ctx.currentTime); master.gain.exponentialRampToValueAtTime(.07, ctx.currentTime + 1.2); master.connect(ctx.destination);
    const notes = [261.63,329.63,392,523.25,392,329.63,293.66,369.99,440,587.33];
    notes.forEach((frequency, index) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain(); osc.type = index % 3 === 0 ? 'sine' : 'triangle'; osc.frequency.value = frequency;
      const time = ctx.currentTime + index * .42; gain.gain.setValueAtTime(.0001, time); gain.gain.exponentialRampToValueAtTime(.32, time + .08); gain.gain.exponentialRampToValueAtTime(.0001, time + .75);
      osc.connect(gain).connect(master); osc.start(time); osc.stop(time + .8);
    });
  } catch (_) { /* Music is a graceful enhancement when audio is unavailable. */ }
}
function updateCountdown() {
  const diff = new Date('2026-08-08T00:00:00').getTime() - Date.now();
  const total = Math.max(0, diff); const values = [Math.floor(total / 86400000), Math.floor(total / 3600000) % 24, Math.floor(total / 60000) % 60, Math.floor(total / 1000) % 60];
  ['days','hours','minutes','seconds'].forEach((id, i) => document.getElementById(id).textContent = String(values[i]).padStart(2, '0'));
}
yesButton.addEventListener('click', () => {
  acceptanceForm.requestSubmit();
  document.body.classList.add('accepted'); noButton.remove(); createBurst(); createConfetti(); playRomanticMusic(); setTimeout(createConfetti, 800);
});
setTimeout(() => document.body.classList.add("ready"), 620);
updateCountdown(); setInterval(updateCountdown, 1000);
