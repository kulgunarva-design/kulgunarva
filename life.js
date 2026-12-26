(() => {
  const labels = {
    ru: {
      title: 'Жизнь Кулгу', jump: 'Что обсуждают соседи ↓', report: 'Сообщить о проблеме',
      discussion: 'Сейчас обсуждаем', news: 'Новости кооператива', result: 'Что уже сделано',
      invite: 'Пригласите соседа по гаражу', invitation: 'Отправьте ссылку знакомому из кооператива, чтобы вместе обсуждать жизнь Кулгу.',
      copy: 'Скопировать ссылку на группу', copied: 'Ссылка скопирована', manual: 'Скопируйте выделенную ссылку.'
    },
    et: {
      title: 'Elu Kulgus', jump: 'Millest naabrid räägivad? ↓', report: 'Teata probleemist',
      discussion: 'Praegu arutame', news: 'Ühistu uudised', result: 'Tehtud tööd',
      invite: 'Kutsuge ka oma garaažinaaber', invitation: 'Saatke link ühistukaaslasele, et koos Kulgu elu üle arutada.',
      copy: 'Kopeeri grupi link', copied: 'Link on kopeeritud', manual: 'Kopeerige valitud link.'
    },
    en: {
      title: 'Life at Kulgu', jump: 'What’s being discussed ↓', report: 'Report a problem',
      discussion: 'Join the discussion', news: 'Association news', result: 'What’s been done',
      invite: 'Invite a garage neighbour', invitation: 'Share the link with another member of the association to join the conversation about Kulgu.',
      copy: 'Copy group link', copied: 'Link copied', manual: 'Copy the selected link.'
    }
  };
  const grid = document.getElementById('life-grid');
  const copy = document.getElementById('life-copy');
  const field = document.getElementById('life-url');
  const status = document.getElementById('life-status');
  const guide = document.getElementById('meter-guide');
  const lang = () => Object.hasOwn(labels, document.documentElement.lang) ? document.documentElement.lang : 'ru';
  const create = (tag, text, name) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (name) node.className = name;
    return node;
  };
  function render() {
    const language = lang();
    const t = labels[language];
    document.querySelectorAll('[data-life]').forEach(node => { node.textContent = t[node.dataset.life]; });
    status.textContent = '';
    if (!Array.isArray(window.KULGU_LIFE)) return;
    const items = [];
    for (const card of window.KULGU_LIFE) {
      if (!card || !['news','discussion','result'].includes(card.type)) continue;
      const data = card[language] || card.ru;
      const external = /^https:\/\/www\.facebook\.com\/groups\/2171012990297411(?:\/(?:posts|permalink)\/\d+)?\/?$/.test(card.href);
      if (!external && !/^(?:[\w-]+\.html(?:#[\w-]+)?|#[\w-]+)$/.test(card.href)) continue;
      if (!data?.title || !data.action) continue;
      const item = create('article', '', 'life-card life-' + card.type);
      if (/^img\/(?:[\w-]+\/)*[\w-]+\.(?:jpe?g|png|webp|avif)$/i.test(card.image)) {
        const image = create('img');
        image.alt = '';
        image.loading = 'lazy';
        image.addEventListener('error', () => image.remove(), {once:true});
        image.src = card.image;
        item.append(image);
      }
      const content = create('div');
      const action = create('a', data.action);
      action.href = card.href;
      if (external) {
        action.target = '_blank';
        action.rel = 'noopener noreferrer';
      }
      content.append(create('span', t[card.type], 'life-label'), create('h3', data.title), create('p', data.body), action);
      item.append(content);
      items.push(item);
    }
    if (items.length) grid.replaceChildren(...items);
  }
  const openGuide = () => { if (location.hash === '#meter-guide') guide.open = true; };
  grid.addEventListener('click', event => {
    if (event.target.closest('a[href="#meter-guide"]')) guide.open = true;
  });
  window.addEventListener('hashchange', openGuide);
  openGuide();
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      field.hidden = true;
      status.textContent = labels[lang()].copied;
    } catch {
      field.hidden = false;
      field.focus();
      field.select();
      status.textContent = labels[lang()].manual;
    }
  });
  render();
  new MutationObserver(render).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] });
})();
