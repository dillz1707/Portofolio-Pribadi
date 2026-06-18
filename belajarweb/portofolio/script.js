/* ===== PORTFOLIO JAVASCRIPT ===== */

// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0, dotX = 0, dotY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
  const speed = 0.12;
  const cx = parseFloat(cursor.style.left) || 0;
  const cy = parseFloat(cursor.style.top) || 0;
  const nx = cx + (mouseX - cx - 15) * speed;
  const ny = cy + (mouseY - cy - 15) * speed;
  cursor.style.left = nx + 'px';
  cursor.style.top = ny + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .social-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(1.8)');
  el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});

// Particle on click
document.addEventListener('click', (e) => {
  for (let i = 0; i < 8; i++) {
    const p = document.createElement('div');
    p.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:6px;height:6px;border-radius:50%;background:var(--accent);pointer-events:none;z-index:99999;`;
    document.body.appendChild(p);
    const angle = (i / 8) * 360;
    const dist = 40 + Math.random() * 40;
    const tx = Math.cos(angle * Math.PI/180) * dist;
    const ty = Math.sin(angle * Math.PI/180) * dist;
    p.animate([
      { transform:'translate(-50%,-50%) scale(1)', opacity:1 },
      { transform:`translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`, opacity:0 }
    ], { duration:600, easing:'ease-out' }).onfinish = () => p.remove();
  }
});

// ===== LOADER =====
const loaderTexts = ['Initializing Portfolio...', 'Loading Experience...', 'Building Interface...', 'Welcome. 🚀'];
let loaderIdx = 0;
const loaderBar = document.getElementById('loader-bar');
const loaderText = document.getElementById('loader-text');

function runLoader() {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress > 100) progress = 100;
    loaderBar.style.width = progress + '%';
    const idx = Math.floor((progress / 100) * (loaderTexts.length - 1));
    if (idx !== loaderIdx) {
      loaderIdx = idx;
      loaderText.style.opacity = '0';
      setTimeout(() => {
        loaderText.textContent = loaderTexts[loaderIdx];
        loaderText.style.opacity = '1';
        loaderText.style.transition = 'opacity 0.4s';
      }, 200);
    }
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loaderText.textContent = 'Welcome. 🚀';
        setTimeout(() => {
          document.getElementById('loader').classList.add('hidden');
          document.body.style.overflow = '';
          initAfterLoad();
        }, 500);
      }, 300);
    }
  }, 120);
}

document.body.style.overflow = 'hidden';
window.addEventListener('load', runLoader);

function initAfterLoad() {
  AOS.init({ duration: 800, once: true, offset: 80 });
  startTyping();
  startCounters();
  animateSkillBars();
}

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('back-top').classList.toggle('show', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// Active nav on scroll
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ===== DARK MODE =====
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
let isDark = localStorage.getItem('theme') !== 'light';
applyTheme();

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  applyTheme();
});

function applyTheme() {
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// Restore saved theme
if (localStorage.getItem('theme') === 'light') isDark = false;
applyTheme();

// ===== COLOR THEME =====
const savedColor = localStorage.getItem('color') || 'purple';
html.setAttribute('data-color', savedColor);
document.querySelector(`.tc[data-color="${savedColor}"]`)?.classList.add('active');

document.querySelectorAll('.tc').forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.dataset.color;
    html.setAttribute('data-color', color);
    localStorage.setItem('color', color);
    document.querySelectorAll('.tc').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ===== LANGUAGE TOGGLE =====
let isEN = false;
const langToggle = document.getElementById('lang-toggle');
const langLabel = document.getElementById('lang-label');

langToggle.addEventListener('click', () => {
  isEN = !isEN;
  langLabel.textContent = isEN ? 'ID' : 'EN';
  document.querySelectorAll('[data-en][data-id]').forEach(el => {
    if (isEN) el.innerHTML = el.getAttribute('data-en');
    else el.innerHTML = el.getAttribute('data-id');
  });
  // Update textarea placeholder
  const msg = document.getElementById('f-msg');
  if (msg) msg.placeholder = isEN ? 'Write your message...' : 'Tulis pesan Anda...';
});

// ===== TYPED ANIMATION =====
const typedWords = [
  'Mahasiswa TRPL', 'Web Developer', 'Future Software Engineer',
  'Tech Enthusiast', 'UI/UX Designer'
];
const typedWordsEN = [
  'TRPL Student', 'Web Developer', 'Future Software Engineer',
  'Tech Enthusiast', 'UI/UX Designer'
];
let tIdx = 0, tChar = 0, tDel = false;
const typedEl = document.getElementById('typed-text');

function startTyping() {
  function type() {
    const words = isEN ? typedWordsEN : typedWords;
    const word = words[tIdx % words.length];
    if (!tDel) {
      typedEl.textContent = word.substring(0, ++tChar);
      if (tChar === word.length) { tDel = true; setTimeout(type, 1800); return; }
    } else {
      typedEl.textContent = word.substring(0, --tChar);
      if (tChar === 0) { tDel = false; tIdx++; }
    }
    setTimeout(type, tDel ? 60 : 100);
  }
  type();
}

// ===== COUNTERS =====
function startCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    let cur = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const timer = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur.toLocaleString();
      if (cur >= target) clearInterval(timer);
    }, 30);
  });
}

// ===== SKILL BARS =====
function animateSkillBars() {
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const bar = e.target;
        bar.style.width = bar.dataset.width + '%';
        barObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.skill-bar').forEach(b => barObserver.observe(b));
}

// ===== THREE.JS BACKGROUND =====
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const starCount = 1500;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) positions[i] = (Math.random() - 0.5) * 400;
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5, transparent: true, opacity: 0.6 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Digital cube
  const cubeGeo = new THREE.BoxGeometry(3, 3, 3);
  const cubeEdges = new THREE.EdgesGeometry(cubeGeo);
  const cubeMat = new THREE.LineBasicMaterial({ color: 0x7C3AED, transparent: true, opacity: 0.6 });
  const cube = new THREE.LineSegments(cubeEdges, cubeMat);
  cube.position.set(5, 0, -5);
  scene.add(cube);

  // Inner cube
  const cube2Geo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
  const cube2Edges = new THREE.EdgesGeometry(cube2Geo);
  const cube2Mat = new THREE.LineBasicMaterial({ color: 0x06B6D4, transparent: true, opacity: 0.4 });
  const cube2 = new THREE.LineSegments(cube2Edges, cube2Mat);
  cube2.position.set(5, 0, -5);
  scene.add(cube2);

  // Floating torus
  const torusGeo = new THREE.TorusGeometry(2, 0.05, 8, 60);
  const torusMat = new THREE.MeshBasicMaterial({ color: 0x06B6D4, transparent: true, opacity: 0.3 });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(-5, 1, -8);
  scene.add(torus);

  // Grid
  const gridHelper = new THREE.GridHelper(60, 30, 0x7C3AED, 0x1E293B);
  gridHelper.position.y = -6;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.15;
  scene.add(gridHelper);

  camera.position.z = 10;

  // Mouse parallax
  let targetRotX = 0, targetRotY = 0;
  document.addEventListener('mousemove', (e) => {
    targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.3;
    targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.2;
  });

  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame++;

    stars.rotation.y += 0.0005;
    stars.rotation.x += 0.0002;

    cube.rotation.x += 0.008;
    cube.rotation.y += 0.012;
    cube2.rotation.x -= 0.01;
    cube2.rotation.y -= 0.015;

    torus.rotation.x += 0.006;
    torus.rotation.z += 0.004;

    scene.rotation.y += (targetRotY - scene.rotation.y) * 0.04;
    scene.rotation.x += (targetRotX - scene.rotation.x) * 0.04;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

window.addEventListener('load', initThreeJS);

// ===== RIPPLE EFFECT =====
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function(e) {
    this.classList.remove('do-ripple');
    void this.offsetWidth;
    const rect = this.getBoundingClientRect();
    this.style.setProperty('--ripple-x', (e.clientX - rect.left - 50) + 'px');
    this.style.setProperty('--ripple-y', (e.clientY - rect.top - 50) + 'px');
    this.classList.add('do-ripple');
  });
});

// ===== CERTIFICATE FILTER =====
document.querySelectorAll('.cert-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cert-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.cert-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        card.offsetWidth;
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== LIGHTBOX =====
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('h4').textContent;
    document.getElementById('lightbox-title').textContent = title;
    document.getElementById('lightbox').classList.add('show');
  });
});
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('show');
}
window.closeLightbox = closeLightbox;

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('clock-date');
  if (clockEl) clockEl.textContent = `${h}:${m}:${s}`;
  if (dateEl) {
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }
}
updateClock();
setInterval(updateClock, 1000);

// ===== CONTACT FORM =====
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const msg = document.getElementById('f-msg').value.trim();
  let valid = true;

  document.getElementById('err-name').textContent = '';
  document.getElementById('err-email').textContent = '';
  document.getElementById('err-msg').textContent = '';

  if (!name) { document.getElementById('err-name').textContent = 'Nama tidak boleh kosong'; valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('err-email').textContent = 'Email tidak valid'; valid = false; }
  if (msg.length < 10) { document.getElementById('err-msg').textContent = 'Pesan minimal 10 karakter'; valid = false; }

  if (valid) {
    // Simulate sending
    const btn = this.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('contact-form').classList.add('hidden');
      document.getElementById('form-success').classList.remove('hidden');
      // Reset after 4s
      setTimeout(() => {
        document.getElementById('contact-form').classList.remove('hidden');
        document.getElementById('form-success').classList.add('hidden');
        document.getElementById('contact-form').reset();
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Pesan';
        btn.disabled = false;
      }, 4000);
    }, 1500);
  }
});

// ===== VISITOR COUNTER =====
let count = parseInt(localStorage.getItem('visitors') || '0') + 1;
localStorage.setItem('visitors', count);
const vcEl = document.getElementById('visitor-count');
if (vcEl) {
  let cur = 0;
  const timer = setInterval(() => {
    cur = Math.min(cur + Math.ceil(count / 40), count);
    vcEl.textContent = cur.toLocaleString();
    if (cur >= count) clearInterval(timer);
  }, 40);
}

// ===== BACK TO TOP =====
document.getElementById('back-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MUSIC PLAYER =====
let musicPlaying = false;
const musicToggle = document.getElementById('music-toggle');
const musicLabel = document.getElementById('music-label');
// Using Web Audio API for a simple ambient tone
let audioCtx = null;
let gainNode = null;
let oscillators = [];

musicToggle?.addEventListener('click', () => {
  musicPlaying = !musicPlaying;
  if (musicPlaying) {
    startAmbientMusic();
    musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
    musicLabel.textContent = '♪ Playing...';
  } else {
    stopAmbientMusic();
    musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    musicLabel.textContent = 'Background Music';
  }
});

function startAmbientMusic() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  gainNode = audioCtx.createGain();
  gainNode.gain.setValueAtTime(0.03, audioCtx.currentTime);
  gainNode.connect(audioCtx.destination);

  const freqs = [110, 165, 220, 330, 440];
  freqs.forEach((f, i) => {
    const osc = audioCtx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(f, audioCtx.currentTime);
    osc.connect(gainNode);
    osc.start();
    oscillators.push(osc);
  });
}

function stopAmbientMusic() {
  oscillators.forEach(o => { try { o.stop(); } catch(e) {} });
  oscillators = [];
  if (gainNode) gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
}

// ===== EASTER EGG =====
let konamiCode = [];
const konamiSequence = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.key);
  if (konamiCode.length > konamiSequence.length) konamiCode.shift();
  if (konamiCode.join() === konamiSequence.join()) {
    showEasterEgg();
    konamiCode = [];
  }
});

// Hello trigger
let helloBuffer = '';
document.addEventListener('keypress', (e) => {
  helloBuffer += e.key.toLowerCase();
  if (helloBuffer.length > 10) helloBuffer = helloBuffer.slice(-10);
  if (helloBuffer.includes('hello')) {
    showEasterEgg();
    helloBuffer = '';
  }
});

function showEasterEgg() {
  document.getElementById('easter-egg').classList.add('show');
  // Confetti effect
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.style.cssText = `position:fixed;left:${Math.random()*100}%;top:-10px;width:8px;height:8px;border-radius:2px;background:hsl(${Math.random()*360},80%,60%);z-index:99999;pointer-events:none;`;
      document.body.appendChild(c);
      c.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random()*720}deg)`, opacity: 0 }
      ], { duration: 2000 + Math.random() * 1000, easing: 'ease-in' }).onfinish = () => c.remove();
    }, i * 30);
  }
}

function closeEasterEgg() {
  document.getElementById('easter-egg').classList.remove('show');
}
window.closeEasterEgg = closeEasterEgg;

// ===== SMOOTH SECTION REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.style.opacity = '1';
  });
}, { threshold: 0.1 });
document.querySelectorAll('.section').forEach(s => {
  s.style.opacity = '0';
  s.style.transition = 'opacity 0.6s ease';
  revealObserver.observe(s);
});

// ===== HAMBURGER ANIMATION =====
document.getElementById('hamburger')?.addEventListener('click', function() {
  const spans = this.querySelectorAll('span');
  if (this.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  }
});

console.log('%c🚀 Welcome to Portfolio!', 'color:#7C3AED;font-size:1.5rem;font-weight:bold;');
console.log('%c💡 Type "hello" or ↑↑↓↓←→←→BA for a surprise!', 'color:#06B6D4;');
