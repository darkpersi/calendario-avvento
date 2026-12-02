// ============================================
//  CALENDARIO DELL'AVVENTO - VERSIONE FINALE
// ============================================

const tagPositions = [
  { day: 1,  left: 22, top: 28 },
  { day: 2,  left: 38, top: 18 },
  { day: 3,  left: 88, top: 14 },
  { day: 4,  left: 68, top: 22 },
  { day: 5,  left: 82, top: 28 },
  { day: 6,  left: 8,  top: 36 },
  { day: 7,  left: 12, top: 16 },
  { day: 8,  left: 42, top: 30 },
  { day: 9,  left: 58, top: 38 },
  { day: 10, left: 78, top: 42 },
  { day: 11, left: 90, top: 52 },
  { day: 12, left: 18, top: 48 },
  { day: 13, left: 35, top: 46 },
  { day: 14, left: 48, top: 42 },
  { day: 15, left: 72, top: 55 },
  { day: 16, left: 86, top: 64 },
  { day: 17, left: 14, top: 62 },
  { day: 18, left: 30, top: 60 },
  { day: 19, left: 46, top: 68 },
  { day: 20, left: 64, top: 66 },
  { day: 21, left: 80, top: 72 },
  { day: 22, left: 16, top: 78 },
  { day: 23, left: 40, top: 82 },
  { day: 24, left: 58, top: 80 },
  { day: 25, left: 52, top: 50 }
];

const gifts = {
  1:  { photo: "assets/gifts/gift-01.jpg", text: "Buongiorno princiss 👑\nInizia il nostro piccolo viaggio di 25 giorni… e già non vedo l’ora di vederti sorridere." },
  2:  { photo: "assets/gifts/gift-02.jpg", text: "Cuoricino mio 🥹\nSai che il mio posto preferito al mondo è proprio accanto a te?" },
  3:  { photo: "assets/gifts/gift-03.jpg", text: "Amore della mia vita ❤️\nAnche solo pensare a te mi fa battere il cuore più forte." },
  4:  { photo: "assets/gifts/gift-04.jpg", text: "Mia moglie 💍\nSei la scelta più bella che abbia mai fatto." },
  5:  { photo: "assets/gifts/gift-05.jpg", text: "Princiss ✨\nIl tuo sorriso ha il potere di sistemarmi qualsiasi giornata." },
  6:  { photo: "assets/gifts/gift-06.jpg", text: "Donna della mia vita 🥰\nCon te anche i silenzi sono belli." },
  7:  { photo: "assets/gifts/gift-07.jpg", text: "Cuoricino mio 💕\nGrazie per tutte le volte che mi fai sentire amato senza dire una parola." },
  8:  { photo: "assets/gifts/gift-08.jpg", text: "Amore mio 🤍\nVorrei poterti stringere forte in questo momento." },
  9:  { photo: "assets/gifts/gift-09.jpg", text: "Princiss 👑\nSei la mia pace e la mia tempesta preferita." },
  10: { photo: "assets/gifts/gift-10.jpg", text: "Mia moglie ❤️\nOgni giorno ti scelgo di nuovo." },
  11: { photo: "assets/gifts/gift-11.jpg", text: "Cuoricino mio 🥹\nSei il motivo per cui sorrido senza motivo." },
  12: { photo: "assets/gifts/gift-12.jpg", text: "Amore della mia vita 💫\nIl mondo è più bello da quando ci sei tu." },
  13: { photo: "assets/gifts/gift-13.jpg", text: "Donna della mia vita 🌹\nMi innamoro di te un po’ di più ogni singolo giorno." },
  14: { photo: "assets/gifts/gift-14.jpg", text: "Princiss ✨\nSei il mio posto sicuro." },
  15: { photo: "assets/gifts/gift-15.jpg", text: "Cuoricino mio 💗\nGrazie per esistere esattamente come sei." },
  16: { photo: "assets/gifts/gift-16.jpg", text: "Mia moglie 💍\nNon vedo l’ora di invecchiare con te." },
  17: { photo: "assets/gifts/gift-17.jpg", text: "Amore della mia vita 🥰\nSei la mia persona preferita in assoluto." },
  18: { photo: "assets/gifts/gift-18.jpg", text: "Princiss 👑\nIl tuo amore è la cosa più bella che mi sia mai successa." },
  19: { photo: "assets/gifts/gift-19.jpg", text: "Cuoricino mio 🤍\nCon te ho trovato casa." },
  20: { photo: "assets/gifts/gift-20.jpg", text: "Donna della mia vita ❤️\nSei il mio oggi, il mio domani e tutti i giorni che verranno." },
  21: { photo: "assets/gifts/gift-21.jpg", text: "Amore mio 🥹\nAnche da lontano ti sento vicina." },
  22: { photo: "assets/gifts/gift-22.jpg", text: "Princiss ✨\nSei il regalo più bello della mia vita." },
  23: { photo: "assets/gifts/gift-23.jpg", text: "Hai visto, oggi è anche il nostro giorno… ti amo tanto cuoricino mio 🥹\nMetto questa foto anche se basic perché mi ricorda tutto il freddo che ci siamo presi su quelle panchine." },
  24: { photo: "assets/gifts/gift-24.jpg", text: "Oggi devi venire a mangiare a casa mia, chissà quanto ti vergogni scema 😏\nTi amo tanto tanto, speriamo di passare una bellissima giornata insieme… a me alla fine, basti tu." },
  25: { photo: "assets/gifts/gift-25.jpg", text: "Princiss, cuoricino mio, amore della mia vita, donna della mia vita, mia moglie…\nBuon Natale. Ti amo più di ogni cosa al mondo.\nVedi come sei bella in questa foto… chissà che foto epica ti aspettavi, ma io non riuscivo a resistere, ho dovuto mettere questa perché sei così bella e non ho parole per descrivere la tua perfezione. Sei la mia bambolina alla fine. ❤️" }
};

const openedDays = JSON.parse(localStorage.getItem('openedDays') || '[]');

const scene = document.getElementById('scene');
const overlay = document.getElementById('overlay');
const giftPhoto = document.getElementById('gift-photo');
const giftDay = document.getElementById('gift-day');
const giftText = document.getElementById('gift-text');
const closeBtn = document.getElementById('close-btn');
const toast = document.getElementById('toast');

function init() {
  createTags();
  updateTagsState();
  closeBtn.addEventListener('click', closeOverlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeOverlay();
  });
}

function createTags() {
  tagPositions.forEach(pos => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.textContent = pos.day;
    tag.dataset.day = pos.day;
    tag.style.left = pos.left + '%';
    tag.style.top = pos.top + '%';
    tag.addEventListener('click', () => onTagClick(pos.day));
    scene.appendChild(tag);
  });
}

function updateTagsState() {
  const today = getCurrentDay();
  document.querySelectorAll('.tag').forEach(tag => {
    const day = parseInt(tag.dataset.day);
    tag.classList.remove('available', 'opened');
    if (openedDays.includes(day)) {
      tag.classList.add('opened');
    } else if (day === today) {
      tag.classList.add('available');
    }
  });
}

function getCurrentDay() {
  const now = new Date();
  if (now.getMonth() === 11) {
    return Math.min(now.getDate(), 25);
  }
  return 0;
}

function onTagClick(day) {
  const today = getCurrentDay();
  if (openedDays.includes(day)) {
    openGift(day);
    return;
  }
  if (day !== today) {
    showToast(`Monella, devi aspettare ancora il ${day}… non imbrogliare 😏`);
    return;
  }
  openGift(day);
  if (!openedDays.includes(day)) {
    openedDays.push(day);
    localStorage.setItem('openedDays', JSON.stringify(openedDays));
    updateTagsState();
  }
}

function openGift(day) {
  const gift = gifts[day];
  giftDay.textContent = `Giorno ${day}`;
  giftText.innerHTML = gift.text.replace(/\n/g, "<br>");
  giftPhoto.src = gift.photo;
  giftPhoto.onerror = () => {
    giftPhoto.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect fill="%23f5e6c8" width="400" height="500"/><text x="200" y="240" font-size="24" text-anchor="middle" fill="%235c3d1e">Foto giorno ' + day + '</text><text x="200" y="280" font-size="16" text-anchor="middle" fill="%23888">Metti qui gift-' + String(day).padStart(2,'0') + '.jpg</text></svg>';
  };
  overlay.classList.remove('hidden');
  launchConfetti();
}

function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#e74c3c', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6', '#e67e22', '#ff69b4', '#ffffff'];
  const confetti = [];
  for (let i = 0; i < 120; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 40 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngle: 0,
      tiltAngleIncremental: Math.random() * 0.07 + 0.05
    });
  }
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((c, i) => {
      c.tiltAngle += c.tiltAngleIncremental;
      c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
      c.x += Math.sin(frame / 10 + i);
      c.tilt = Math.sin(c.tiltAngle) * 12;
      ctx.beginPath();
      ctx.lineWidth = c.r / 2;
      ctx.strokeStyle = c.color;
      ctx.moveTo(c.x + c.tilt + c.r / 4, c.y);
      ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 4);
      ctx.stroke();
    });
    frame++;
    if (frame < 180) requestAnimationFrame(draw);
    else canvas.remove();
  }
  draw();
}

function closeOverlay() {
  overlay.classList.add('hidden');
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => toast.classList.add('hidden'), 2500);
}

init();
