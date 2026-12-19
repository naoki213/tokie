// ナビ開閉
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// ふわっと表示
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade').forEach((el) => io.observe(el));

// お知らせ表示（data/news.js の NEWS を使う）
const TAGS = { info: 'お知らせ', menu: 'メニュー', hours: '営業' };
const tagClass = (t) => (t === 'info' ? 'info' : t === 'menu' ? 'menu' : '');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// トップ：最新3件
const topList = document.getElementById('news-top');
if (topList && window.NEWS) {
  topList.innerHTML = window.NEWS.slice(0, 3).map((n) => `
    <li><a href="news.html#${esc(n.id)}">
      <span class="news-date">${esc(n.date)}</span>
      <span><span class="tag ${tagClass(n.tag)}">${TAGS[n.tag] || ''}</span></span>
      <span>${esc(n.title)}</span>
    </a></li>`).join('');
}

// お知らせページ：一覧＋絞り込み
const postList = document.getElementById('news-all');
if (postList && window.NEWS) {
  const render = (filter) => {
    const items = window.NEWS.filter((n) => filter === 'all' || n.tag === filter);
    postList.innerHTML = items.map((n) => `
      <article class="post ${n.image ? '' : 'noimg'}" id="${esc(n.id)}">
        ${n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy">` : ''}
        <div>
          <div class="meta"><span class="news-date">${esc(n.date)}</span><span class="tag ${tagClass(n.tag)}">${TAGS[n.tag] || ''}</span></div>
          <h2>${esc(n.title)}</h2>
          <p>${esc(n.body)}</p>
        </div>
      </article>`).join('') || '<p style="text-align:center">該当するお知らせはありません。</p>';
  };
  document.querySelectorAll('.filter button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.filter button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    render(b.dataset.filter);
  }));
  render('all');
  if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 50);
}
