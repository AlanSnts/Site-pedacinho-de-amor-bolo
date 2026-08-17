document.addEventListener('DOMContentLoaded', () => {
  const target = document.getElementById('hero-typed');
  const cursor = document.querySelector('.typing-cursor');
  if (!target) return;

  const lines = ['Cada Pedacinho,', 'Feito com Amor'];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    target.innerHTML = lines.join('<br>');
    return;
  }

  const CHAR_DELAY = 55;
  const LINE_BREAK_PAUSE = 350;
  const COMMA_PAUSE = 220;

  let lineIndex = 0;
  let charIndex = 0;

  const typeNextChar = () => {
    if (lineIndex >= lines.length) {
      if (cursor) {
        setTimeout(() => cursor.classList.add('is-done'), 2000);
      }
      return;
    }

    const currentLine = lines[lineIndex];

    if (charIndex === 0 && lineIndex > 0) {
      target.innerHTML += '<br>';
    }

    if (charIndex < currentLine.length) {
      const char = currentLine[charIndex];
      target.innerHTML += char;
      charIndex += 1;
      const delay = char === ',' ? COMMA_PAUSE : CHAR_DELAY;
      setTimeout(typeNextChar, delay);
    } else {
      lineIndex += 1;
      charIndex = 0;
      setTimeout(typeNextChar, LINE_BREAK_PAUSE);
    }
  };

  setTimeout(typeNextChar, 300);
});
