// --- CẤU HÌNH ---
const letterText = `Gửi Minh Khuê,

Có những ngày trôi qua thật bình thường, nhưng hôm nay thì khác.
Ngày này 17 năm trước là ngày thế giới nhận được một món quà vô giá, đó chính là em.

Anh không biết tặng gì để xứng đáng với em. Anh chỉ có những ký ức này, và một trái tim luôn mong cho em hạnh phúc.

Chúc Khuê tuổi mới rực rỡ như những vì sao, an yên như bầu trời đêm nay.
Cảm ơn vì em đã xuất hiện. ❤️

(Happy Birthday!!!)`;

// --- SAO RƠI ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let width, height;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const stars = [];
const starCount = window.innerWidth < 768 ? 80 : 200;

for (let i = 0; i < starCount; i++) {
  stars.push({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2,
    speed: Math.random() * 0.5 + 0.1
  });
}

function animateStars() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'white';
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
    star.y += star.speed;
    if (star.y > height) star.y = 0;
  });
  requestAnimationFrame(animateStars);
}
animateStars();

// --- LOGIC CHUYỂN CẢNH & NHẠC ---
function startJourney() {
  const music = document.getElementById('bgMusic');
  // Phát nhạc khi người dùng tương tác
  if (music.paused) {
    music.volume = 0.5;
    music.play().catch(e => console.log("Audio play failed: ", e));
  }
  switchScene('scene-intro', 'scene-gallery');
}

function nextScene(targetId) {
  const currentScene = document.querySelector('.scene.active');
  switchScene(currentScene.id, targetId);

  if (targetId === 'scene-letter') {
    setTimeout(() => typeWriter(letterText, 'typewriter'), 800);
  }

  if (targetId === 'scene-celebration') {
    setTimeout(startFireworks, 500);
  }
}

function switchScene(fromId, toId) {
  const fromEl = document.getElementById(fromId);
  const toEl = document.getElementById(toId);

  // Fade out
  fromEl.classList.remove('active');

  // Fade in sau khi animation tắt
  setTimeout(() => {
    toEl.classList.add('active');
  }, 800);
}

// --- GÕ CHỮ ---
function typeWriter(text, elementId) {
  const element = document.getElementById(elementId);
  element.innerHTML = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      if (text.charAt(i) === '\n') {
        element.innerHTML += '<br>';
      } else {
        element.innerHTML += text.charAt(i);
      }
      i++;
      setTimeout(type, 50);
    } else {
      const btn = document.getElementById('final-btn');
      if (btn) btn.classList.add('show');
    }
  }
  type();
}

// --- XỬ LÝ CLICK BÁNH KEM ---
function handleCakeClick() {
  const msgBox = document.getElementById('final-message');
  const hint = document.getElementById('click-hint');

  if (hint) hint.style.display = 'none';
  msgBox.classList.add('show');
  startFireworks();
}

// --- PHÁO HOA ---
function startFireworks() {
  var duration = 15 * 1000;
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) { return Math.random() * (max - min) + min; }

  var interval = setInterval(function () {
    var timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);
    var particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
  }, 250);
}