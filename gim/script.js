/* BURGER MENU */
function toggleMenu() {
  const menu = document.getElementById('menu');
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

/* MODAL */
function openModal(type) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const text = document.getElementById('modalText');

  if (type === 'faq') {
    title.innerText = 'FAQ';
    text.innerText = 'Selamat datang di Piyu’s Journey.\n\nPilih PiyuNova atau Passage of Stars untuk memulai petualangan.';
  }

  if (type === 'settings') {
    title.innerText = 'Pengaturan';
    text.innerText = 'Pengaturan suara dan grafis akan hadir di versi selanjutnya.';
  }

  if (type === 'credits') {
    title.innerText = 'Credits';
    text.innerText = 'Game Concept & Design:\nPiyu\n\nVisual & Programming:\nPiyu’s Journey';
  }

  modal.style.display = 'flex';
  document.getElementById('menu').style.display = 'none';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

/* CANVAS STARS */
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
window.addEventListener('resize', resize);

class ShootingStar {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -Math.random() * canvas.height;
    this.length = Math.random() * 120 + 80;
    this.speed = Math.random() * 6 + 6;
    this.angle = Math.PI / 2 + (Math.random() * 0.3 - 0.15);
    this.life = Math.random() * 80 + 60;
  }

  draw() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const endX = this.x - Math.cos(this.angle) * this.length;
    const endY = this.y - Math.sin(this.angle) * this.length;

    const grad = ctx.createLinearGradient(this.x, this.y, endX, endY);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(1, 'rgba(255,180,255,0)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 25;
    ctx.shadowColor = 'rgba(255,200,255,0.9)';

    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    ctx.restore();
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.life--;

    if (this.y > canvas.height + 200 || this.life <= 0) {
      this.reset();
    }
  }
}

let stars = [];
for (let i = 0; i < 14; i++) stars.push(new ShootingStar());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(star => {
    star.draw();
    star.update();
  });
  requestAnimationFrame(animate);
}

animate();
