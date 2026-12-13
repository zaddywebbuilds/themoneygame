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
      const topKid = kids.reduce((a, k) => (k.getBoundingClientRect().top < a.getBoundingClientRect().top ? k : a));
      const top = topKid.getBoundingClientRect().top - r.top;
      const who = (topKid.tagName + '.' + (topKid.className && typeof topKid.className === 'string' ? topKid.className.split(' ')[0] : '') + '<' + (topKid.parentElement?.className || '').toString().split(' ')[0]).slice(0, 34);
      const bot = r.bottom - Math.max(...kids.map((k) => k.getBoundingClientRect().bottom));
      const name = (s.className.split(' ').pop() || s.tagName).slice(0, 14);
      rows.push(`${String(i).padStart(2)} ${name.padEnd(14)} h${Math.round(r.height)} top${Math.round(top)} bot${Math.round(bot)} ${top > 90 ? who : ''}`);
      maxGap = Math.max(maxGap, top, bot);
    });
    // Blank space beside a shorter column: in every row of side-by-side columns,
    // how far each column's content stops short of the tallest one.
    const leafBox = (el: HTMLElement) => {
      const ls = [el, ...Array.from(el.querySelectorAll<HTMLElement>('*'))].filter((k) => {
        const kr = k.getBoundingClientRect();
        return kr.height > 0 && kr.width > 0 && (k.children.length === 0 || k.tagName === 'svg' || k.tagName === 'IMG');
      });
      if (!ls.length) return null;
      return { top: Math.min(...ls.map((k) => k.getBoundingClientRect().top)), bottom: Math.max(...ls.map((k) => k.getBoundingClientRect().bottom)) };
    };
    const side: string[] = [];
    secs.forEach((s, i) => {
      s.querySelectorAll<HTMLElement>('*').forEach((c) => {
        const d = getComputedStyle(c).display;
        if (!/grid|flex/.test(d)) return;
        const kids = Array.from(c.children).filter((k) => (k as HTMLElement).getBoundingClientRect().height > 40) as HTMLElement[];
        if (kids.length < 2) return;
        const rs = kids.map((k) => k.getBoundingClientRect());
        // only columns that sit next to each other
        const sideBySide = rs.some((a, x) => rs.some((b, y) => x !== y && a.left >= b.right - 2 && a.top < b.bottom && b.top < a.bottom));
        if (!sideBySide) return;
        const boxes = kids.map(leafBox);
        const cr = c.getBoundingClientRect();
        boxes.forEach((b, x) => {
          if (!b) return;
          const blank = Math.round(cr.bottom - b.bottom);
          if (blank > 140) side.push(`${String(i).padStart(2)} ${(c.className || c.tagName).toString().split(' ')[0].slice(0, 16).padEnd(16)} col${x} ${(kids[x].className || kids[x].tagName).toString().split(' ')[0].slice(0, 16).padEnd(16)} blank${blank}`);
        });
      });
    });
    rows.push('--- blank beside a shorter column (over 140px) ---', ...(side.length ? side : ['none']));
    const box = document.createElement('pre');
    box.id = 'measure-box';
    box.style.cssText = 'position:fixed;top:8px;left:8px;z-index:99999;margin:0;padding:10px;background:#000;color:#0f0;font:11px/1.35 monospace;max-height:96vh;overflow:auto;white-space:pre';
    box.textContent = `width ${window.innerWidth}  page height ${document.documentElement.scrollHeight}  largest edge gap ${Math.round(maxGap)}\n` + rows.join('\n');
    document.getElementById('measure-box')?.remove();
    document.body.appendChild(box);
  };
  window.addEventListener('load', () => setTimeout(run, 1200));
}
