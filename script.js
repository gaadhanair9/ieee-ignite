// AURORA CANVAS
(function(){
  const canvas = document.getElementById('auroraCanvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize(){ W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize(); window.addEventListener('resize', resize);

  const waves = [
    { y:0.55, amp:90, freq:0.0012, speed:0.0008, color:'rgba(168,85,247,0.12)' },
    { y:0.60, amp:70, freq:0.0015, speed:0.0012, color:'rgba(34,211,238,0.09)' },
    { y:0.65, amp:60, freq:0.0010, speed:0.0006, color:'rgba(236,72,153,0.08)' },
  ];
  let t = 0;

  function drawWave(wave){
    ctx.beginPath();
    ctx.moveTo(0, H);
    for(let x=0; x<=W; x+=4){
      const y = wave.y * H + Math.sin(x * wave.freq + t * wave.speed * 10000) * wave.amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = wave.color; ctx.fill();
  }

  function loop(){
    ctx.clearRect(0,0,W,H);
    t += 0.016;
    waves.forEach(drawWave);
    requestAnimationFrame(loop);
  }
  loop();
})();

// NAV SCROLL + ACTIVE
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(5,3,15,0.95)' : 'rgba(5,3,15,0.7)';
  let cur = '';
  sections.forEach(s => { if(window.scrollY >= s.offsetTop - 110) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle('active-link', l.getAttribute('href') === '#'+cur));
});

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinksEl.classList.toggle('open'));
navLinksEl.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => navLinksEl.classList.remove('open')));

// FILTER + SEARCH
const cards = document.querySelectorAll('.event-card');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';

function filterCards(){
  const q = searchInput.value.trim().toLowerCase();
  let n = 0;
  cards.forEach(c => {
    const show = (activeFilter === 'all' || c.dataset.category === activeFilter) && c.dataset.name.includes(q);
    c.style.display = show ? 'flex' : 'none';
    if(show) n++;
  });
  noResults.style.display = n === 0 ? 'block' : 'none';
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    filterCards();
  });
});
searchInput.addEventListener('input', filterCards);

// FAQ
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-ans').classList.remove('open');
    });
    if(!isOpen){ item.classList.add('open'); item.querySelector('.faq-ans').classList.add('open'); }
  });
});

// SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// TIMELINE ANIMATION
const tlObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if(e.isIntersecting){
      setTimeout(() => e.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.tl-item').forEach(el => tlObserver.observe(el));