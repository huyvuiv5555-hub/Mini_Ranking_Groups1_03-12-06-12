'use strict';
(() => {
  const data = window.RANKING_DATA;
  const q = (id) => document.getElementById(id);
  const all = [...data.winners].sort((a, b) => a.rank - b.rank);
  const other = all.filter(item => item.rank > 5);
  let query = '', limit = 20;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const currency = value => new Intl.NumberFormat('vi-VN').format(value) + 'đ';
  const normalize = value => String(value ?? '').trim().replace(/^@/, '').toLowerCase();

  const SVG = {
    crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l3.2 2.6L12 5l5.8 5.6L21 8l-1.4 10H4.4L3 8zm2.9 8.2h12.2l.5-3.4-2.3 1.9L12 9.9l-4.3 4.8-2.3-1.9.5 3.4zM9.5 19.5h5v1.6h-5z" fill="currentColor"/></svg>',
    bow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 11.2V7.5c0-1.9 1.4-3.2 3.1-3.2 1.4 0 2.4 1 2.4 2.3 0 1.8-2.3 3.4-5.5 4.6zM13 11.2c3.2-1.2 5.5-2.8 5.5-4.6 0-1.3-1-2.3-2.4-2.3-1.7 0-3.1 1.3-3.1 3.2v3.7z" fill="currentColor"/><rect x="11" y="10.5" width="2" height="9" rx="1" fill="currentColor"/></svg>',
    medalGold: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l-2.6 6.4a6 6 0 10-4.8 0L7 3zm2.4 2l1.5 3.7h2.2L14.6 5H9.4zM12 12.2a4.3 4.3 0 100 8.6 4.3 4.3 0 000-8.6z" fill="currentColor"/><path d="M12 14.1l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.3.8-1.6z" fill="currentColor"/></svg>',
    medalSilver: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l-2.6 6.4a6 6 0 10-4.8 0L7 3zm2.4 2l1.5 3.7h2.2L14.6 5H9.4zM12 12.2a4.3 4.3 0 100 8.6 4.3 4.3 0 000-8.6z" fill="currentColor"/></svg>',
    medalBronze: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l-2.6 6.4a6 6 0 10-4.8 0L7 3zm2.4 2l1.5 3.7h2.2L14.6 5H9.4zM12 12.2a4.3 4.3 0 100 8.6 4.3 4.3 0 000-8.6z" fill="currentColor"/></svg>'
  };

  const node = (tag, cls, content) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (content !== undefined) el.textContent = content;
    return el;
  };
  const icon = (cls, svg) => {
    const el = node('span', cls);
    el.innerHTML = svg;
    el.setAttribute('aria-hidden', 'true');
    return el;
  };

  // Tên hiển thị không còn tiền tố @
  function handle(item) {
    return node('span', 'handle' + (item.handle ? '' : ' missing'), item.handle || 'Đang cập nhật');
  }
  function prize(item) {
    const el = node('div', 'prize');
    el.append(node('span', 'amount', currency(item.reward)), node('span', 'reward-label', 'Coupon quảng bá Video'));
    return el;
  }

  q('group-name').textContent = data.group;
  q('period').textContent = data.period;
  document.title = 'Vinh danh Nhà sáng tạo | ' + data.group;

  all.filter(item => item.rank <= 5).forEach((item, i) => {
    const row = node('div', 'top-row rank-' + item.rank);
    if (!reduceMotion) { row.style.animationDelay = (0.15 + i * 0.09) + 's'; }
    const badge = node('span', 'rank-badge badge-' + item.rank);
    if (item.rank <= 3) {
      const svg = item.rank === 1 ? SVG.medalGold : item.rank === 2 ? SVG.medalSilver : SVG.medalBronze;
      badge.append(icon('medal', svg));
    }
    badge.append(node('span', 'badge-num', String(item.rank)));
    if (item.rank === 1) badge.append(icon('mini-crown', SVG.crown));
    row.append(badge, handle(item), prize(item));
    q('top-list').append(row);
  });

  data.rewardTiers.forEach((tier, i) => {
    const card = node('article', 'reward-card ticket tier-' + (i + 1) + (i === 0 ? ' is-featured' : ''));
    card.append(
      icon('ticket-ico', i === 0 ? SVG.crown : SVG.bow),
      node('h3', '', 'Top ' + tier.start + ' – ' + tier.end),
      node('span', 'reward-label', 'Coupon quảng bá Video'),
      node('strong', 'amount', currency(tier.reward))
    );
    q('reward-grid').append(card);
  });

  function render() {
    const matching = query ? all.filter(item => item.handle && normalize(item.handle).includes(query)) : other;
    const visible = matching.slice(0, limit);
    const body = q('ranking-list');
    body.replaceChildren();
    for (const item of visible) {
      const tr = node('tr', item.rank <= 10 ? 'hot-row' : '');
      const rank = node('td');
      rank.append(node('span', 'rank-chip' + (item.rank <= 10 ? ' rank-chip--hot' : ''), String(item.rank)));
      const name = node('td'); name.append(handle(item));
      const reward = node('td'); reward.append(prize(item));
      tr.append(rank, name, reward);
      body.append(tr);
    }
    q('empty').hidden = matching.length !== 0;
    q('show-more').hidden = visible.length >= matching.length;
    q('clear-search').hidden = !query;
    q('results-info').textContent = query
      ? (matching.length ? 'Tìm thấy ' + matching.length + ' kết quả' + (visible.length < matching.length ? ' · Hiển thị ' + visible.length : '') : 'Không tìm thấy kết quả')
      : 'Top 6 – ' + (other.at(-1)?.rank ?? 5) + ' · Hiển thị ' + visible.length + '/' + other.length + ' thứ hạng';
  }
  function applySearch() { query = normalize(q('search').value); limit = 20; render(); }
  q('search-form').addEventListener('submit', e => { e.preventDefault(); applySearch(); });
  q('search').addEventListener('input', applySearch);
  q('clear-search').addEventListener('click', () => { q('search').value = ''; applySearch(); q('search').focus(); });
  q('show-more').addEventListener('click', () => { limit += 25; render(); });
  render();

  // Tuyết rơi nhẹ (tự sinh bằng JS, không thêm tài nguyên)
  if (!reduceMotion) {
    const field = q('snowfield');
    const FLAKES = 34;
    for (let i = 0; i < FLAKES; i++) {
      const flake = document.createElement('span');
      flake.className = 'flake flake--' + (i % 3);
      const size = 0.55 + Math.random() * 1.15;
      flake.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      flake.style.setProperty('--size', size.toFixed(2));
      flake.style.setProperty('--dur', (9 + Math.random() * 12).toFixed(2) + 's');
      flake.style.setProperty('--delay', (-Math.random() * 16).toFixed(2) + 's');
      flake.style.setProperty('--drift', (-40 + Math.random() * 80).toFixed(0) + 'px');
      field.append(flake);
    }
  }
})();
