(() => {
'use strict';
const source = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSGxfbWHSKP-M_pg_vmih8OH1demukme48YMaTcVQzaHzBoKFdUN4Iv35RvnhyUS6uXo4uE1z1OXrmO/pub?output=csv';
function parseCSV(text) {
  const rows = [];
  let row = [], value = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') value += c;
      else if (text[i+1] === '"') { value += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && !value) quoted = true;
    else if (c === ',') { row.push(value.trim()); value = ''; }
    else if (c === '\r' || c === '\n') {
      rows.push([...row, value.trim()]);
      row = []; value = '';
      if (c === '\r' && text[i+1] === '\n') i++;
    } else value += c;
  }
  if (quoted) throw Error('Incomplete CSV');
  if (row.length || value) rows.push([...row, value.trim()]);
  return rows;
}
function approved(text) {
  const [header, ...rows] = parseCSV(text);
  const fields = ['Тип объявления','Заголовок','Описание','Дата и время','Места','Цена','Имя','Контакт','Статус'];
  const indexes = fields.map(key => header.indexOf(key));
  if (indexes.includes(-1)) throw Error('Unexpected columns');
  return rows.map(row => indexes.map(i => row[i] || ''))
    .filter(row => row[8].toLowerCase() === 'одобрено')
    .map(row => row.slice(0,8));
}

const labels = {
  nav_home:'Главная|Avaleht|Home', nav_about:'О нас|Meist|About', nav_board:'Доска объявлений|Kuulutused|Listings',
  nav_gallery:'Галерея|Galerii|Gallery', nav_contacts:'Контакты|Kontaktid|Contacts',
  footer_tagline:'место для тех, кто любит воду|koht neile, kes armastavad vett|a place for those who love water',
  footer_design:'дизайн Aleksandr|disain Aleksandr|design Aleksandr',
  board:'Доска объявлений Кулгу в Нарве|Kulgu kuulutused Narvas|Kulgu community listings in Narva',
  create:'Добавить объявление|Lisa kuulutus|Add a listing',
  add:'+ Добавить объявление|+ Lisa kuulutus|+ Add a listing',
  back:'← Все объявления|← Kõik kuulutused|← All listings',
  type:'Тип объявления|Kuulutuse liik|Listing type', search:'Поиск по объявлениям|Otsi kuulutusi|Search listings',
  all:'Все типы|Kõik liigid|All types', choose:'Выберите тип|Vali liik|Choose a type',
  loading:'Загрузка объявлений…|Kuulutuste laadimine…|Loading listings…',
  failed:'Не удалось загрузить объявления.|Kuulutusi ei saanud laadida.|Could not load listings.',
  retry:'Повторить|Proovi uuesti|Retry', empty:'Пока нет объявлений.|Kuulutusi veel ei ole.|No listings yet.',
  count:'Найдено|Leitud|Results', none:'Ничего не найдено. Измените запрос или тип.|Muuda otsingut või liiki.|Try another search or type.',
  title:'Заголовок|Pealkiri|Title', description:'Описание|Kirjeldus|Description',
  date:'Дата или срок|Kuupäev või tähtaeg|Date or period', terms:'Количество или условия|Kogus või tingimused|Quantity or terms',
  place:'Место|Asukoht|Location', price:'Цена|Hind|Price', author:'Ваше имя|Sinu nimi|Your name',
  contact:'Телефон или эл. почта|Telefon või e-post|Phone or email',
  note:'Поля со звёздочкой обязательны. Заявка уйдёт через FormSubmit на kulgunarva@gmail.com. Администратор проверит её перед публикацией.|Tärniga väljad on kohustuslikud. FormSubmit saadab kuulutuse aadressile kulgunarva@gmail.com. Haldur kontrollib seda enne avaldamist.|Starred fields are required. FormSubmit sends your listing to kulgunarva@gmail.com for review before publication.',
  consent:'Согласен на публикацию объявления, включая имя и контакт.|Nõustun kuulutuse, sh nime ja kontaktandmete avaldamisega.|I agree to publish this listing including my name and contact details.',
  preview:'Предпросмотр|Eelvaade|Preview', send:'Отправить на проверку|Saada kontrollimiseks|Submit for review',
  missing:'Заполните поле.|Täida väli.|Please fill in this field.',
  invalid:'Укажите телефон или адрес электронной почты.|Sisesta telefoninumber või e-posti aadress.|Enter a phone number or email address.'
};
const types = ['Продам|Müün|For sale','Куплю|Ostan|Wanted','Сдам в аренду|Annan rendile|For rent','Сниму|Soovin rentida|Seeking rental',
  'Предлагаю услуги|Pakun teenuseid|Offering services','Ищу помощь|Vajan abi|Help wanted','Отдам даром|Annan tasuta|Free',
  'Обмен|Vahetus|Exchange','Работа|Töö|Jobs','Потери и находки|Kaotatud ja leitud|Lost and found','Событие|Üritus|Event','Другое|Muu|Other'];
const names = new Map([...types,'Продажа / Покупка|Müük / ost|Sale / purchase'].map(item => [item.split('|')[0],item.split('|')]));
const byId = id => document.getElementById(id);
const form = byId('listingForm');
let lang = 0, items = [], state = 'loading';
const t = key => labels[key].split('|')[lang];
const typeName = key => names.get(key)?.[lang] || key;
function node(tag, text, cls) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function link(value) {
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)) return 'mailto:' + encodeURIComponent(value).replace('%40','@');
  if (/^\+?[\d ()-]+$/.test(value) && /^\d{5,15}$/.test(value.replace(/\D/g,''))) return 'tel:' + value.replace(/[ ()-]/g,'');
  return '';
}
function card([kind,title,details,date,terms,price,author,contact]) {
  const article = node('article','','notice');
  if (kind) article.append(node('span',typeName(kind),'badge'));
  article.append(node('h2',title || t('title')),node('div',details,'copy'));
  for (const [key,value] of Object.entries({price,date,terms})) {
    if (value) {
      const field = node('div','','fact');
      field.append(node('strong',t(key)+' '),value);
      article.append(field);
    }
  }
  if (author || contact) {
    const info = node('div','','reply');
    const href = link(contact);
    const address = node(href?'a':'span',contact);
    if (href) address.href = href;
    info.append(node('strong',author),address);
    article.append(info);
  }
  return article;
}
function render() {
  const query = byId('query').value.toLowerCase().trim(), kind = byId('filter').value;
  const results = items.filter(row => (!kind || row[0] === kind) &&
    [typeName(row[0]),...row.slice(1)].join(' ').toLowerCase().includes(query));
  byId('status').textContent = state ? t(state) : !items.length ? t('empty') : results.length ? t('count')+' · '+results.length : t('none');
  byId('retry').hidden = state !== 'failed';
  byId('listingsGrid').replaceChildren(...results.map(card));
}
function refresh() {
  const select = byId(form?'kind':'filter'), value = select.value;
  const keys = form ? types.map(s=>s.split('|')[0]) : [...new Set(items.map(row=>row[0]).filter(Boolean))];
  select.replaceChildren(new Option(t(form?'choose':'all'),''), ...keys.map(k=>new Option(typeName(k),k)));
  select.value = value;
  if (form) preview(); else render();
}
async function load() {
  state = 'loading';
  render();
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),20000);
  try {
    const res = await fetch(source,{signal:controller.signal,cache:'no-store'});
    if (!res.ok) throw Error('HTTP '+res.status);
    items = approved(await res.text());
    state = '';
  } catch { state = 'failed'; }
  finally {clearTimeout(timeout);}
  refresh();
}
function preview() {
  const get = id=>byId(id).value.trim();
  for (const id of ['headline','details','author','contact']) {
    byId(id).setCustomValidity(!get(id)?t('missing'):id==='contact' && !link(get(id))?t('invalid'):'');
  }
  const description = get('details') + (get('place')?'\n\n'+t('place')+' — '+get('place'):'');
  byId('full').value = description;
  byId('preview').replaceChildren(card([get('kind'),get('headline'),description,get('date'),get('terms'),get('price'),get('author'),get('contact')]));
}
function language(code) {
  lang = Math.max(0,['ru','et','en'].indexOf(code));
  document.documentElement.lang = ['ru','et','en'][lang];
  try {localStorage.setItem('preferredLanguage',document.documentElement.lang);} catch {}
  document.querySelectorAll('.lang-btn').forEach(el=>el.classList.toggle('active',el.dataset.lang===code));
  document.querySelectorAll('[data-i],[data-key]').forEach(el=>{
    const key = el.dataset.i || el.dataset.key;
    if (labels[key]) el.textContent = t(key);
  });
  refresh();
}
document.querySelectorAll('.lang-btn').forEach(el=>el.addEventListener('click',()=>language(el.dataset.lang)));
let initial = 'ru';
try {initial = localStorage.getItem('preferredLanguage') || initial;} catch {}
language(initial);
if (form) {
  form.addEventListener('input',preview);
  form.addEventListener('change',preview);
  form.addEventListener('submit',event=>{preview();if(!form.reportValidity())event.preventDefault();});
  window.addEventListener('pageshow',preview);
} else {
  byId('query').addEventListener('input',render);
  byId('filter').addEventListener('change',render);
  byId('retry').addEventListener('click',load);
  load();
}
})();
