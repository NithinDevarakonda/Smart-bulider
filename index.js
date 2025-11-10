// === Snow generation ===
const SNOW_COUNT = 36; // adjust for more/less flakes
const snow = document.getElementById('snow');

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

for (let i = 0; i < SNOW_COUNT; i++) {
  const span = document.createElement('span');
  span.className = 'flake';

  const size = Math.floor(rand(6, 20));
  span.style.left = rand(0, 100) + 'vw';
  span.style.width = size + 'px';
  span.style.height = size + 'px';
  span.style.opacity = rand(0.2, 0.9);
  span.style.transform = `translateY(${-rand(0, 50)}vh)`;
  span.style.animationDelay = rand(0, 10) + 's';
  span.style.animationDuration = rand(8, 18) + 's';
  span.style.filter = `blur(${rand(0, 1.2)}px)`;
  snow.appendChild(span);
}

// Snow CSS
const flakeStyle = document.createElement('style');
flakeStyle.innerHTML = `
  #snow .flake {
    position: fixed;
    top: -10vh;
    z-index: 1;
    background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,255,255,0.6));
    border-radius: 50%;
    pointer-events: none;
  }
  @keyframes fall {
    0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
    100% { transform: translateY(115vh) rotate(360deg); opacity: 0.6; }
  }
  #snow .flake {
    animation-name: fall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
`;
document.head.appendChild(flakeStyle);

// === Template Selection Logic ===
document.querySelectorAll('.select-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const card = e.target.closest('.card');
    const template = card.getAttribute('data-template') || 'template1';

    // Save the template choice
    localStorage.setItem('selectedTemplate', template);

    // Optional feedback
    btn.textContent = 'Selected ✓';
    btn.disabled = true;

    // Redirect to form page
    setTimeout(() => {
      window.location.href = `form.html?template=${template}`;
    }, 700);
  });
});