document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.testimonials-track');
  if (!track) return;

  const cards = Array.from(track.children);
  const prevBtn = document.querySelector('.carousel-arrow--prev');
  const nextBtn = document.querySelector('.carousel-arrow--next');
  const dotsWrap = document.querySelector('.testimonials-dots');

  const dots = cards.map((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
    dot.addEventListener('click', () => {
      track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  const setActiveDot = (index) => {
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  };

  const closestCardIndex = () => {
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let smallestDiff = Infinity;
    cards.forEach((card, i) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const diff = Math.abs(cardCenter - trackCenter);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        closest = i;
      }
    });
    return closest;
  };

  let scrollTimeout;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => setActiveDot(closestCardIndex()), 100);
  });

  const stepBy = (direction) => {
    const nextIndex = Math.min(Math.max(closestCardIndex() + direction, 0), cards.length - 1);
    track.scrollTo({ left: cards[nextIndex].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
  };

  prevBtn && prevBtn.addEventListener('click', () => stepBy(-1));
  nextBtn && nextBtn.addEventListener('click', () => stepBy(1));

  setActiveDot(0);
});
