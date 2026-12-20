// 논문 페이지의 검색과 연도 필터. 다른 페이지에서는 아무것도 하지 않습니다.
{
  const q = document.getElementById('q');
  const yr = document.getElementById('yr');
  const list = document.getElementById('publist');
  const shown = document.getElementById('shown');
  if (q && yr && list) {
    const items = [...list.querySelectorAll('li.p')];
    const heads = [...list.querySelectorAll('li.yh')];
    const text = items.map(li => li.textContent.toLowerCase());
    const apply = () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      const y = yr.value;
      const years = new Set();
      let n = 0;
      items.forEach((li, i) => {
        const ok = (!y || li.dataset.year === y) && words.every(w => text[i].includes(w));
        li.hidden = !ok;
        if (ok) { n++; years.add(li.dataset.year); }
      });
      heads.forEach(h => { h.hidden = !years.has(h.dataset.year); });
      shown.textContent = (words.length || y) ? `${n} ${shown.dataset.suffix}` : '';
    };
    q.addEventListener('input', apply);
    yr.addEventListener('change', apply);
  }
}
