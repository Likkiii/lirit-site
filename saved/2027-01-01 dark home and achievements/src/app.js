{
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // sprint line
  const line = document.getElementById('sprint');
  let queued = false;
  const run = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    line.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)).toFixed(4) : 0})`;
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  run();

  // hand-drawn lines draw themselves once, when you reach them
  const see = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('drawn'); see.unobserve(x.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.mark-up,.marker').forEach(m => see.observe(m));

  // changing word, only while it is on screen
  const word = document.querySelector('[data-words]');
  if (word) {
    const words = word.dataset.words.split('|');
    let i = 0, visible = true;
    new IntersectionObserver(([x]) => { visible = x.isIntersecting; }).observe(word);
    setInterval(() => {
      if (still.matches || document.hidden || !visible) return;
      word.classList.add('swap');
      setTimeout(() => { word.textContent = words[i = (i + 1) % words.length]; word.classList.remove('swap'); }, 160);
    }, 2200);
  }
}
