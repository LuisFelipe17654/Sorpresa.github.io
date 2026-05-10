const card = document.getElementById('card');
const envelopeBtn = document.getElementById('envelopeBtn');
const scene = document.getElementById('scene');
const decors = document.querySelectorAll('.decor');
const cardWrapper = document.getElementById('cardWrapper');

envelopeBtn.addEventListener('click', (event) => {
  event.preventDefault();
  card.classList.toggle('open');
  cardWrapper.classList.toggle('open');
});

scene.addEventListener('mousemove', (event) => {
  const rect = scene.getBoundingClientRect();
  const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
  const y = (event.clientY - rect.top - rect.height / 2) / rect.height;

  const rotateX = y * 12;
  const rotateY = x * 16;
  card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  decors.forEach((decor, index) => {
    const factor = (index + 1) * 8;
    const moveX = x * factor;
    const moveY = y * factor;
    decor.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
  });
});

scene.addEventListener('mouseleave', () => {
  card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  decors.forEach((decor) => {
    decor.style.transform = 'translate3d(0, 0, 0)';
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    card.classList.remove('open');
  }
});
