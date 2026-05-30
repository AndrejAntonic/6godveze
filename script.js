const pages = [...document.querySelectorAll('.page')];
const progressDots = document.getElementById('progressDots');
const randomContainer = document.getElementById('floatingRandom');
const parallaxEl = document.querySelector('.parallax');

let currentPageIndex = 0;

const travelSteps = [
  'rijeka',
  'pula',
  'vodice',
  'sziget',
  'bled',
  'prag',
  'finale'
];

function updateProgress() {
  const page = pages[currentPageIndex];
  const pageName = page.dataset.page;
  const activeStepIndex = travelSteps.indexOf(pageName);

  const dots = travelSteps
    .map((_, index) => (index <= activeStepIndex ? '●' : '○'))
    .join(' ');

  progressDots.textContent = dots;
}

function showPage(newIndex) {
  if (newIndex < 0 || newIndex >= pages.length || newIndex === currentPageIndex) {
    return;
  }

  const outgoing = pages[currentPageIndex];
  const incoming = pages[newIndex];

  outgoing.classList.add('page-exit');
  outgoing.classList.remove('page-active');

  incoming.classList.add('page-active');
  incoming.classList.remove('page-exit');

  setTimeout(() => {
    outgoing.classList.remove('page-exit');
  }, 720);

  currentPageIndex = newIndex;
  updateProgress();

  if (incoming.dataset.page === 'finale') {
    resetGiftBox();
  }
}

function bindNavigation() {
  pages.forEach((page, index) => {
    const next = page.querySelector('[data-next]');
    const prev = page.querySelector('[data-prev]');
    const restart = page.querySelector('[data-restart]');

    if (next) {
      next.addEventListener('click', () => showPage(index + 1));
    }

    if (prev) {
      prev.addEventListener('click', () => showPage(index - 1));
    }

    if (restart) {
      restart.addEventListener('click', () => showPage(0));
    }
  });
}

function randomFloatItem() {
  const symbols = ['💗', '🌸', '✨', '💮', '⭐'];
  const item = document.createElement('span');
  item.className = 'float-item';
  item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  const left = Math.floor(Math.random() * 90);
  const duration = 12000 + Math.floor(Math.random() * 9000);
  const drift = Math.floor(Math.random() * 180) - 90;

  item.style.left = `${left}%`;
  item.style.bottom = '-30px';
  item.style.setProperty('--time', `${duration}ms`);
  item.style.setProperty('--drift', `${drift}px`);

  randomContainer.appendChild(item);

  setTimeout(() => {
    item.remove();
  }, duration + 200);
}

function scheduleFloatingItems() {
  randomFloatItem();

  function loop() {
    const delay = 2500 + Math.floor(Math.random() * 5000);
    setTimeout(() => {
      randomFloatItem();
      loop();
    }, delay);
  }

  loop();
}

function setupParallax() {
  if (!parallaxEl) {
    return;
  }

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const offset = Math.min(18, y * 0.05);
    parallaxEl.style.setProperty('--parallax-y', `${offset}px`);
  });
}

const counterValue = document.getElementById('counterValue');
const counterUnit = document.getElementById('counterUnit');
const flipCounter = document.getElementById('flipCounter');

function calculateDuration(fromDate, toDate) {
  let years = toDate.getFullYear() - fromDate.getFullYear();
  let months = toDate.getMonth() - fromDate.getMonth();
  let days = toDate.getDate() - fromDate.getDate();
  let hours = toDate.getHours() - fromDate.getHours();
  let minutes = toDate.getMinutes() - fromDate.getMinutes();
  let seconds = toDate.getSeconds() - fromDate.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }

  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }

  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  if (days < 0) {
    const previousMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0).getDate();
    days += previousMonth;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, hours, minutes, seconds };
}

function initRotatingCounter() {
  if (!counterValue || !counterUnit || !flipCounter) {
    return;
  }

  const startDate = new Date('2020-06-05T00:00:00');
  var index = 0;

  function refreshCounter() {
    const now = new Date();
    const duration = calculateDuration(startDate, now);

    const yearVal = duration.years;
    const monthVal = duration.years * 12 + duration.months;
    const dayVal = Math.floor((now - startDate) / (24 * 60 * 60 * 1000));
    const hourVal = Math.floor((now - startDate) / (60 * 60 * 1000));
    const minuteVal = Math.floor((now - startDate) / (60 * 1000));
    const secondVal = Math.floor((now - startDate) / 1000);

    flipCounter.classList.remove('flip');
    void flipCounter.offsetWidth;
    flipCounter.classList.add('flip');

    const values = [
      [yearVal, 'godina'],
      [monthVal, 'mjeseci'],
      [dayVal, 'dana'],
      [hourVal, 'sati'],
      [minuteVal, 'minute'],
      [secondVal, 'sekunde']
    ];

    if(index >= values.length) {
      index = 0;
    }

    counterValue.textContent = values[index][0];
    counterUnit.textContent = values[index][1];
    index++;
  }

  refreshCounter();
  setInterval(refreshCounter, 4500);
}

const giftBox = document.getElementById('giftBox');
const coupon = document.getElementById('coupon');

function burstConfetti(originElement) {
  const colors = ['#ffbad8', '#cdbbff', '#ffe1ae', '#bde8ff'];
  const container = originElement.parentElement;

  for (let i = 0; i < 26; i += 1) {
    const confetti = document.createElement('span');
    confetti.className = 'confetti';
    confetti.style.left = `${40 + Math.random() * 20}%`;
    confetti.style.top = `${80 + Math.random() * 6}px`;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.transform = `translate(${Math.random() * 180 - 90}px, ${Math.random() * -120}px)`;
    confetti.style.animationDelay = `${Math.random() * 220}ms`;
    container.appendChild(confetti);

    setTimeout(() => confetti.remove(), 1600);
  }
}

function initGiftReveal() {
  if (!giftBox || !coupon) {
    return;
  }

  giftBox.addEventListener('click', () => {
    if (giftBox.classList.contains('open')) {
      return;
    }

    giftBox.classList.add('open');
    burstConfetti(giftBox);

    setTimeout(() => {
      coupon.classList.add('show');
      coupon.setAttribute('aria-hidden', 'false');
    }, 580);
  });
}

function resetGiftBox() {
  if (giftBox && coupon) {
    giftBox.classList.remove('open');
    coupon.classList.remove('show');
    coupon.setAttribute('aria-hidden', 'true');
  }
}

function initLandingHoverHearts() {
  const startButton = document.querySelector('.landing [data-next]');

  if (!startButton) {
    return;
  }

  startButton.addEventListener('mouseenter', () => {
    for (let i = 0; i < 4; i += 1) {
      setTimeout(() => randomFloatItem(), i * 120);
    }
  });
}

bindNavigation();
updateProgress();
scheduleFloatingItems();
setupParallax();
initRotatingCounter();
initGiftReveal();
initLandingHoverHearts();
