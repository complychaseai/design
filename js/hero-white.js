const pts = document.getElementById('pts');
if (pts) {
  for (let i = 0; i < 16; i++) {
    const d = document.createElement('div');
    d.className = 'p';
    const sz = Math.random() * 3 + 2;
    d.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random() * 100}%;bottom:${-sz}px;background:${Math.random() > 0.5 ? 'rgba(59,130,246,0.25)' : 'rgba(29,78,216,0.15)'};--dx:${(Math.random() - 0.5) * 80}px;animation-duration:${6 + Math.random() * 6}s;animation-delay:${Math.random() * 5}s;`;
    pts.appendChild(d);
  }
}
