// トップの写真切替（5.5秒ごとにふわっと）
const slides = document.querySelectorAll('.slides img');
const dish = document.querySelector('.dish');
if (slides.length > 1) {
  let i = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 次の写真を先に読み込んでおく
  slides.forEach((im) => im.removeAttribute('loading'));
  setInterval(() => {
    if (document.hidden) return;
    slides[i].classList.remove('on');
    i = (i + 1) % slides.length;
    slides[i].classList.add('on');
    if (dish) {
      dish.style.opacity = 0;
      setTimeout(() => { dish.textContent = slides[i].dataset.name; dish.style.opacity = 1; }, reduce ? 0 : 700);
    }
  }, 5500);
}

// お知らせ
const KIND = { info: 'お店', menu: 'メニュー', hours: '営業' };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const newsTop = document.getElementById('news-top');
if (newsTop && window.NEWS) {
  newsTop.innerHTML = window.NEWS.slice(0, 3).map((n) =>
    `<li><a href="news.html#${esc(n.id)}"><time>${esc(n.date)}</time><span class="t">${esc(n.title)}</span></a></li>`).join('');
}

const newsAll = document.getElementById('news-all');
if (newsAll && window.NEWS) {
  const render = (f) => {
    newsAll.innerHTML = window.NEWS.filter((n) => f === 'all' || n.tag === f).map((n) => `
      <article class="post" id="${esc(n.id)}">
        <time>${esc(n.date)}</time><span class="kind">${KIND[n.tag] || ''}</span>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.body)}</p>
        ${n.image ? `<figure class="snap"><img src="${esc(n.image)}" alt="" loading="lazy"></figure>` : ''}
      </article>`).join('') || '<p>まだありません。</p>';
  };
  document.querySelectorAll('.filter button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.filter button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    render(b.dataset.filter);
  }));
  render('all');
  if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 60);
}
