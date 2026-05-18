const canvas = document.querySelector('#confetti');
const ctx = canvas.getContext('2d');
const button = document.querySelector('#partyButton');

let confetti = [];
let animationFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function createPiece() {
  const colors = ['#ffcf4a', '#ff6b9a', '#7dd3fc', '#86efac', '#f8fafc'];
  return {
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * 80,
    size: 6 + Math.random() * 8,
    speed: 2 + Math.random() * 4,
    rotation: Math.random() * Math.PI,
    spin: -0.12 + Math.random() * 0.24,
    drift: -1.4 + Math.random() * 2.8,
    color: colors[Math.floor(Math.random() * colors.length)]
  };
}

function burst(amount = 160) {
  for (let i = 0; i < amount; i += 1) {
    confetti.push(createPiece());
  }

  if (!animationFrame) {
    animate();
  }
}

function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confetti = confetti.filter((piece) => piece.y < window.innerHeight + 30);

  confetti.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.rotation += piece.spin;

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.rotation);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.62);
    ctx.restore();
  });

  if (confetti.length) {
    animationFrame = requestAnimationFrame(animate);
  } else {
    animationFrame = null;
  }
}

button.addEventListener('click', () => burst());
window.addEventListener('resize', resizeCanvas);

resizeCanvas();
setTimeout(() => burst(120), 600);
