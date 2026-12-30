// ====================================
//  اسکریپت تولد علی BRG (ترمینال + پرونده روانشناسی)
// ====================================

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// ---- خطوط ترمینال هکری ----
const terminalLines = [
  { text: '> initializing hack_protocol_v3.7...', type: 'info' },
  { text: '> bypassing firewall & security layers... [OK]', type: 'success' },
  { text: '> connecting to central database...', type: 'info' },
  { text: '> scanning target: علی BRG...', type: 'warn' },
  { text: '> TARGET LOCKED!', type: 'error' },
  { text: '> major: روانشناسی (Psychology)', type: 'info' },
  { text: '> analyzing travel logs... 5 مشترک با پارسا', type: 'success' },
  { text: '> checking substance & party logs... قلیون: ∞ | سیگار: ∞ | مشروب: ∞', type: 'warn' },
  { text: '> alias detected: "علی مفت‌کش" / "علی همولنفی" 😂', type: 'warn' },
  { text: '> diagnosing friendship level...', type: 'info' },
  { text: '> WARNING: Acute Bestie Syndrome detected (غیرقابل درمان)', type: 'error' },
  { text: '> generating psychological case file...', type: 'info' },
  { text: '> ACCESS GRANTED. Opening classified file...', type: 'success' },
];

// ---- عناصر صفحه ----
const terminalScreen = document.getElementById('terminal-screen');
const casefileScreen = document.getElementById('casefile-screen');
const celebrationScreen = document.getElementById('celebration-screen');

const terminalOutput = document.getElementById('terminal-output');
const startHackBtn = document.getElementById('start-hack-btn');
const openGiftBtn = document.getElementById('open-gift-btn');
const replayBtn = document.getElementById('replay-btn');

const photoFrame = document.getElementById('photo-frame');
const birthdayMessage = document.getElementById('birthday-message');
const bgMusic = document.getElementById('bg-music');

let audioUnlocked = false;
let confettiStarted = false;
let isRunning = false;

// ---- باز کردن قفل صدا با اولین کلیک ----
function unlockAudio() {
  if (audioUnlocked || !bgMusic) return;
  audioUnlocked = true;
  bgMusic.volume = 0.5;
  bgMusic.play().then(() => {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }).catch(() => {});
}

// ---- مدیریت نمایش صفحه‌ها ----
function showScreen(screenEl) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  screenEl.classList.add('active');
}

// ---- تایپ کاراکتر به کاراکتر یک خط ترمینال ----
function typeTerminalLine(text, type = '') {
  return new Promise(resolve => {
    const line = document.createElement('div');
    line.className = `terminal-line ${type}`;
    line.setAttribute('dir', 'auto');
    terminalOutput.appendChild(line);

    let i = 0;
    const interval = setInterval(() => {
      line.textContent = text.slice(0, i + 1);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(resolve, 140);
      }
    }, 18);
  });
}

// ---- اجرای کل سکانس ترمینال ----
async function runTerminalSequence() {
  if (isRunning) return;
  isRunning = true;

  startHackBtn.style.display = 'none';
  terminalOutput.innerHTML = '';

  for (const item of terminalLines) {
    await typeTerminalLine(item.text, item.type);
  }

  // یه مکث کوتاه و بعد رفتن به پرونده روانشناسی
  await sleep(900);
  showScreen(casefileScreen);
  isRunning = false;
}

// ---- رفتن به صفحه جشن تولد ----
function goToCelebration() {
  showScreen(celebrationScreen);

  birthdayMessage.innerHTML = `
    علی BRG عزیز،<br><br>
    تولدت مبارک رفیق! 🎂🔥<br><br>
    با اینکه گاهی بهت می‌گیم «علی مفت‌کش» یا «علی همولنفی»، ولی واقعاً یکی از صمیمی‌ترین و بهترین رفیق‌های عمرمی.<br><br>
    ۵ تا سفر، کلی خاطره‌ی قلیون و سیگار و مشروب و خنده‌های بی‌دلیل... امیدوارم سال جدید زندگیت پر از موفقیت، شادی و لحظه‌های خفن باشه.<br><br>
    همیشه بمون برام رفیق! ❤️
  `;

  // بارگذاری عکس
  const img = new Image();
  img.onload = () => {
    photoFrame.innerHTML = '';
    photoFrame.appendChild(img);
    photoFrame.classList.add('has-photo');
  };
  img.src = 'assets/photo.jpg';

  // کانفتی
  if (!confettiStarted) {
    startConfetti();
    confettiStarted = true;
  }

  // پخش آهنگ گنگ هم‌زمان با پیام تولد
  if (bgMusic) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.5;
    bgMusic.play().catch(() => {});
  }
}

// ---- کانفتی ----
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#00ff41', '#ffd700', '#ff2a85', '#00e5ff', '#ff6b6b', '#ffffff'];
  const pieces = [];

  for (let i = 0; i < 160; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3.5,
      vx: -1.2 + Math.random() * 2.4,
      rot: Math.random() * Math.PI,
      vrot: -0.12 + Math.random() * 0.24,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vrot;

      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ---- رویدادها ----
startHackBtn.addEventListener('click', () => {
  unlockAudio();
  runTerminalSequence();
});

openGiftBtn.addEventListener('click', () => {
  unlockAudio();
  goToCelebration();
});

replayBtn.addEventListener('click', () => {
  if (bgMusic) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }
  terminalOutput.innerHTML = '';
  startHackBtn.style.display = 'inline-block';
  showScreen(terminalScreen);
});

// ---- شروع اولیه ----
window.addEventListener('load', () => {
  showScreen(terminalScreen);
});