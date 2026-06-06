const container = document.getElementById('bgDocs');
const W = () => container?.offsetWidth || 680;
const H = () => container?.offsetHeight || 540;

function makeDoc(withCheck) {
  const wrap = document.createElement('div');
  wrap.className = 'fdoc';
  const hasCheck = withCheck && Math.random() > 0.5;
  wrap.innerHTML = `<div class="fdoc-inner">
    <div class="fdoc-fold"></div>
    <div class="fdoc-line blue"></div>
    <div class="fdoc-line w80"></div>
    <div class="fdoc-line w65"></div>
    ${hasCheck ? '<div class="fdoc-check">✓</div>' : ''}
  </div>`;
  container?.appendChild(wrap);
  return wrap;
}

function animateDoc(el, delay) {
  const startX = Math.random() * (W() + 80) - 40;
  const startY = H() + 60;
  const endX = startX + (Math.random() - 0.5) * 120;
  const rot = (Math.random() - 0.5) * 40;
  const scale = 0.5 + Math.random() * 0.7;

  gsap.set(el, { x: startX, y: startY, rotation: rot, scale, opacity: 0 });

  gsap.timeline({ delay, onComplete: () => el.remove() })
    .to(el, { opacity: 0.18 + Math.random() * 0.18, duration: 0.4, ease: 'power1.out' })
    .to(el, {
      y: -70,
      x: endX,
      rotation: rot + (Math.random() - 0.5) * 20,
      duration: 4 + Math.random() * 3,
      ease: 'none',
    }, 0)
    .to(el, { opacity: 0, duration: 1, ease: 'power1.in' }, '-=1.2');
}

function spawnWave(count, baseDelay) {
  for (let i = 0; i < count; i++) {
    animateDoc(makeDoc(true), baseDelay + i * 0.18);
  }
}

if (container && typeof gsap !== 'undefined') {
  spawnWave(18, 0.2);
  window.setInterval(() => animateDoc(makeDoc(true), 0), 600);

  gsap.set('#checkBadge', { scale: 0, rotation: -180, opacity: 0 });
  gsap.set(['#brandName', '#tagline', '#headline', '#sub', '#ctaRow', '#trustRow'], { y: 16, opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('#mainDoc', { y: 40, opacity: 0, duration: 0.8 })
    .from('.doc-line', { scaleX: 0, transformOrigin: 'left', duration: 0.5, stagger: 0.12 }, '-=0.3')
    .from('#speedDots .sd', { scaleX: 0, transformOrigin: 'right', opacity: 0, duration: 0.4, stagger: 0.08 }, '-=0.2')
    .to('#checkBadge', { opacity: 1, scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.8)' }, '+=0.1')
    .to('#brandName', { y: 0, opacity: 1, duration: 0.6 }, '-=0.2')
    .to('#tagline', { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
    .to('#headline', { y: 0, opacity: 1, duration: 0.6 }, '-=0.2')
    .to('#sub', { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
    .to('#ctaRow', { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')
    .to('#trustRow', { y: 0, opacity: 1, duration: 0.5 }, '-=0.3');

  gsap.timeline({ repeat: -1, delay: 2.5 })
    .to('#pr1', { scale: 1.5, opacity: 0, duration: 1.5, ease: 'power1.out' })
    .set('#pr1', { scale: 1, opacity: 0.5 });
  gsap.timeline({ repeat: -1, delay: 2.9 })
    .to('#pr2', { scale: 1.5, opacity: 0, duration: 1.5, ease: 'power1.out' })
    .set('#pr2', { scale: 1, opacity: 0.3 });

  gsap.to('#mainDoc', { y: -7, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.5 });
}
