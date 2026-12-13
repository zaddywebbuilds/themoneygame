/* Layout check, only with ?measure in the address: shows the page height and the
   blank space at the top and bottom of every section. Visitors never see it. */
export function measureLayout() {
  if (typeof window === 'undefined' || !new URLSearchParams(window.location.search).has('measure')) return;
  const run = () => {
    document.querySelectorAll('[data-reveal],[data-reveal-hl]').forEach((el) => el.classList.add('is-in'));
    const rows: string[] = [];
    let maxGap = 0;
    const secs = Array.from(document.querySelectorAll<HTMLElement>('header, main > section, footer'));
    secs.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const kids = Array.from(s.querySelectorAll<HTMLElement>('*')).filter((k) => {
        const kr = k.getBoundingClientRect();
        return kr.height > 0 && kr.width > 0 && k.children.length === 0 && getComputedStyle(k).visibility !== 'hidden';
      });
      if (!kids.length) return;
      const top = Math.min(...kids.map((k) => k.getBoundingClientRect().top)) - r.top;
      const bot = r.bottom - Math.max(...kids.map((k) => k.getBoundingClientRect().bottom));
      const name = (s.className.split(' ').pop() || s.tagName).slice(0, 14);
      rows.push(`${String(i).padStart(2)} ${name.padEnd(14)} h${Math.round(r.height)} top${Math.round(top)} bot${Math.round(bot)}`);
      maxGap = Math.max(maxGap, top, bot);
    });
    const box = document.createElement('pre');
    box.id = 'measure-box';
    box.style.cssText = 'position:fixed;top:8px;left:8px;z-index:99999;margin:0;padding:10px;background:#000;color:#0f0;font:11px/1.35 monospace;max-height:96vh;overflow:auto;white-space:pre';
    box.textContent = `width ${window.innerWidth}  page height ${document.documentElement.scrollHeight}  largest edge gap ${Math.round(maxGap)}\n` + rows.join('\n');
    document.getElementById('measure-box')?.remove();
    document.body.appendChild(box);
  };
  window.addEventListener('load', () => setTimeout(run, 1200));
}
