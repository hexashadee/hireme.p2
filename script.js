const navButtons = document.querySelectorAll(".navButton");
const openButtons = document.querySelectorAll(".openPage");
const pages = document.querySelectorAll(".page");

function showPage(pageName) {

  pages.forEach(page => {
    page.classList.remove("active");
  });

  navButtons.forEach(button => {
    button.classList.remove("active");
  });

  const targetPage = document.getElementById(pageName);

  if (!targetPage) {
    console.error("Page not found:", pageName);
    return;
  }

  targetPage.classList.add("active");

  document
    .querySelectorAll(`[data-page="${pageName}"]`)
    .forEach(button => {
      button.classList.add("active");
    });
}

navButtons.forEach(button => {

  button.addEventListener("click", () => {

    showPage(button.dataset.page);

  });

});

openButtons.forEach(button => {

  button.addEventListener("click", () => {

    showPage(button.dataset.page);

  });

});

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let width;
let height;
let particles = [];

const mouse = {
  x: null,
  y: null
};

const colors = [
  "255, 42, 207",
  "130, 66, 255",
  "0, 222, 255",
  "255, 255, 255"
];

class Particle {

  constructor() {
    this.create();
  }

  create() {

    this.x = Math.random() * width;
    this.y = Math.random() * height;

    this.radius = Math.random() * 1.4 + 0.45;

    this.speedX = Math.random() * 0.16 - 0.08;
    this.speedY = Math.random() * 0.16 - 0.08;

    this.color = colors[Math.floor(Math.random() * colors.length)];

    this.opacity = Math.random() * 0.45 + 0.28;

  }

  update() {

    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;

    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;

    if (mouse.x !== null && mouse.y !== null) {

      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120 && distance > 0) {

        const force = (120 - distance) / 120;

        this.x -= (dx / distance) * force * 0.28;
        this.y -= (dy / distance) * force * 0.28;

      }

    }

  }

  draw() {

    ctx.beginPath();

    ctx.arc(
      this.x,
      this.y,
      this.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;

    ctx.shadowBlur = 7;
    ctx.shadowColor = `rgba(${this.color},0.55)`;

    ctx.fill();

    ctx.shadowBlur = 0;

  }

}

function setupCanvas() {

  const dpr = window.devicePixelRatio || 1;

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(
    dpr,
    0,
    0,
    dpr,
    0,
    0
  );

  createParticles();

}

function createParticles() {

  particles = [];

  const count = Math.min(
    90,
    Math.floor(width * height / 18000)
  );

  for (let i = 0; i < count; i++) {

    particles.push(new Particle());

  }

}

function drawConnections() {

  for (let a = 0; a < particles.length; a++) {

    for (let b = a + 1; b < particles.length; b++) {

      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;

      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 105) {

        const opacity = (1 - distance / 105) * 0.08;

        ctx.beginPath();

        ctx.moveTo(
          particles[a].x,
          particles[a].y
        );

        ctx.lineTo(
          particles[b].x,
          particles[b].y
        );

        ctx.strokeStyle =
          `rgba(180,105,255,${opacity})`;

        ctx.lineWidth = 0.7;

        ctx.stroke();

      }

    }

  }

}

function animate() {

  ctx.clearRect(
    0,
    0,
    width,
    height
  );

  particles.forEach(particle => {

    particle.update();
    particle.draw();

  });

  drawConnections();

  requestAnimationFrame(animate);

}

window.addEventListener(
  "mousemove",
  event => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

  }
);

window.addEventListener(
  "mouseleave",
  () => {

    mouse.x = null;
    mouse.y = null;

  }
);

window.addEventListener(
  "resize",
  setupCanvas
);

setupCanvas();

animate();

showPage("home");