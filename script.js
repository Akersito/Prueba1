const canvas = document.getElementById('background');
const ctx = canvas.getContext('2d');
const music = document.getElementById('music');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Star {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.r = Math.random() * 1.5;
    this.alpha = Math.random();
    this.da = Math.random() * 0.02;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  update() {
    this.alpha += this.da;
    if (this.alpha <= 0 || this.alpha >= 1) this.da *= -1;
    this.draw();
  }
}

let stars = [];
for (let i = 0; i < 150; i++) stars.push(new Star());
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => s.update());
  requestAnimationFrame(animate);
}
animate();

// Pantallas
const screens = document.querySelectorAll('.screen');
const storyText = [
  "Holaaa...",
  "¿Cómo andas? Aparte de hermosa como siempre.",
  "Desde el primer momento en que te vi, supe que había algo especial en ti.Tal vez en ese instante no lo comprendí del todo, pero mi corazón ya lo sabía.",
  "Con el tiempo pasaron muchas cosas, y fui entendiendo que no fue casualidad haberte conocido. Volverte a ver hizo que reviviera esa sensación que creí olvidada… pero fue al bailar contigo cuando realmente lo sentí: ese momento en que todo alrededor desaparece y solo quedamos tú y yo, y no es necesario que explique lo que sentí cuando me diste la flor, ¿verdad? Jajaja.",
  "Irte conociendo ha sido como descubrir un libro que no quieres dejar de leer. Cada palabra, cada gesto tuyo, me deja con más ganas de saber quién eres realmente. Y mientras más te conozco, más me convenzo de que quiero quedarme, que quiero ser parte de tu historia… no por un rato, sino por mucho tiempo (toda la vida).",
  "Incluso el que dejáramos de hablar por un tiempo, y luego volviéramos a encontrarnos, me hizo darme cuenta de algo muy fuerte: lo que siento por ti no desapareció, solo estaba ahí, esperando el momento de volver a surgir. Y cuando resurgió, fue con más fuerza, como si el tiempo no hubiera pasado. Eso me dice que esto que siento no es cualquier cosa… que hay algo real, algo que simplemente no se puede explicar con palabras, pero que se siente con el corazón.",
  "Aunque la distancia nos separe físicamente, siento tu presencia en cada instante. Tu forma de ser, tu dulzura, tu alegría… han iluminado mi mundo de una forma que nunca imaginé posible. Estás en mis pensamientos, en mis sonrisas y en cada pequeño detalle que me recuerda a ti.",
  "Eres esa persona que me inspira a ser mejor, la que me hace soñar, reír y desear construir algo verdadero. Siento que todo encaja cuando estoy contigo, incluso a través de una pantalla. Y sé, con el corazón, que en un futuro estaremos muy cerca, más unidos que nunca… y que jamás volveremos a estar lejos el uno del otro.",
  "Por eso hoy, con todo mi corazón, quiero hacerte una pregunta..."
];

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const textContainer = document.getElementById('textContainer');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const finalScreen = document.getElementById('final');

let index = 0;

startBtn.onclick = () => {
  screens[0].classList.remove('active');
  screens[1].classList.add('active');
  music.play();
  showText(storyText[index]);
};

nextBtn.onclick = () => {
  index++;
  if (index < storyText.length) showText(storyText[index]);
  else {
    screens[1].classList.remove('active');
    screens[2].classList.add('active');
  }
};

function showText(text) {
  textContainer.innerHTML = '';
  let i = 0;
  const interval = setInterval(() => {
    textContainer.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 40);
}

noBtn.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

yesBtn.onclick = () => {
  screens[2].classList.remove('active');
  finalScreen.classList.add('active');
  createHearts();
};

function createHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 15 + 'px';
    heart.style.animation = `floatHeart ${Math.random() * 4 + 3}s linear infinite`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }
}
