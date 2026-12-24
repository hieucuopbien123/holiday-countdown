const DAY_MS = 86400000;

const $ = (id) => document.getElementById(id);

// localStorage có thể bị chặn, khi đó chỉ không nhớ được lựa chọn
function load(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value in allowed ? value : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

let country = load('country', Countries.LIST, 'VN');
let language = load('language', I18n.LANGUAGES, 'vi');

let text;
let formatter;
const formatDate = (n) => formatter.format(n * DAY_MS);
const formatRange = (start, end) =>
  start === end ? formatDate(start) : `${formatDate(start)} → ${formatDate(end)}`;
const formatNames = (names) => [...new Set(names.map((n) => I18n.name(language, n)))].join(' & ');

const todayNumber = () => Countries.today(country);
const currentYear = () => new Date(todayNumber() * DAY_MS).getUTCFullYear();

let selectedYear = currentYear();
let renderedDay;
let renderedVietnamDay;
let nextBreak;

function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function item(title, detail, date, today) {
  const diff = date - today;
  const li = element('li', diff < 0 ? 'past' : '');
  const info = element('div');
  info.append(element('strong', '', title), element('span', 'detail', detail));
  const badge = diff > 0 ? text.inDays(diff) : diff === 0 ? text.today : text.past;
  li.append(info, element('span', 'badge', badge));
  return li;
}

function renderNextBreak(today) {
  nextBreak = Countries.breaks(country).find((b) => b.end >= today);
  if (!nextBreak) {
    $('next-label').textContent = text.next;
    $('next-name').textContent = text.noData;
    $('next-date').textContent = '';
    $('next-days').textContent = '';
    return;
  }

  const ongoing = nextBreak.start <= today;
  $('next-label').textContent = ongoing ? text.ongoing : text.next;
  $('next-name').textContent = formatNames(nextBreak.names);
  $('next-date').textContent =
    `${formatRange(nextBreak.start, nextBreak.end)} · ${text.length(nextBreak.end - nextBreak.start + 1)}`;
  $('next-days').textContent = ongoing
    ? text.daysOngoing(nextBreak.end - today + 1)
    : text.daysUntil(nextBreak.start - today);
}

function renderSummary(today) {
  renderNextBreak(today);

  const year = currentYear();
  const remaining = new Set(Countries.daysOff(country)
    .map((h) => h.date)
    .filter((date) => date > today && new Date(date * DAY_MS).getUTCFullYear() === year));
  $('stat-holidays').textContent = Countries.YEARS.includes(year) ? remaining.size : '–';
  $('stat-holidays-label').textContent = text.remaining(year);
  $('stat-year').textContent = Countries.dayNumber(year, 12, 31) - today;
  $('stat-year-label').textContent = text.yearEnd(year);
}

function renderList(id, items) {
  $(id).replaceChildren(...(items.length ? items : [element('li', '', text.empty)]));
}

function renderLists(today) {
  const inYear = (n) => new Date(n * DAY_MS).getUTCFullYear() === selectedYear;

  const official = Countries.breaks(country)
    .filter((b) => inYear(b.start) || inYear(b.end));
  renderList('official', official.map((b) => {
    let detail = `${formatRange(b.start, b.end)} · ${text.days(b.end - b.start + 1)}`;
    if (b.work.length) detail += ` · ${text.makeUp(b.work.map(formatDate).join(', '))}`;

    const li = item(formatNames(b.names), detail, b.start, today);
    if (b.start <= today && today <= b.end) {
      li.className = '';
      li.querySelector('.badge').textContent = text.onBreak;
    }
    return li;
  }));

  const observances = Countries.observances(country, selectedYear);
  $('others-section').hidden = !observances.length;
  renderList('others', observances.map((e) => {
    const detail = e.lunar ? `${formatDate(e.date)} · ${text.lunar(...e.lunar)}` : formatDate(e.date);
    return item(I18n.name(language, e.name), detail, e.date, today);
  }));
}

// Can chi theo từng ngôn ngữ; tiếng Anh dùng phiên âm tiếng Việt
function canChi([stem, branch]) {
  const names = I18n.CAN_CHI[language] ?? I18n.CAN_CHI.vi;
  return [names.stems[stem], names.branches[branch]].join(names.separator);
}

// Ngày dương và âm của hôm nay, luôn theo giờ Việt Nam
function todayInfo() {
  const n = Countries.today('VN');
  const date = new Date(n * DAY_MS);
  const format = (options) => new Intl.DateTimeFormat(I18n.LANGUAGES[language].locale, { timeZone: 'UTC', ...options })
    .format(date);
  const lunar = Lunar.fromSolar(n);
  const yearName = canChi(Lunar.yearCanChi(lunar.year));

  return {
    n,
    weekday: format({ weekday: 'long' }),
    day: String(date.getUTCDate()),
    monthYear: format({ month: 'long', year: 'numeric' }),
    lunar,
    lunarMonth: text.lunarMonth(lunar.month, lunar.leap, yearName),
    lunarDate: text.lunarDate(lunar.day, lunar.month, lunar.leap),
    yearName,
    canChi: text.canChi(canChi(Lunar.dayCanChi(n)), yearName),
    zodiac: I18n.ZODIAC[Lunar.yearCanChi(lunar.year)[1]],
  };
}

function renderToday() {
  const info = todayInfo();
  renderedVietnamDay = info.n;
  $('today-weekday').textContent = info.weekday;
  $('today-day').textContent = info.day;
  $('today-month').textContent = info.monthYear;
  $('lunar-day').textContent = info.lunar.day;
  $('lunar-month').textContent = `${info.zodiac} ${info.lunarMonth}`;
  $('lunar-canchi').textContent = info.canChi;
}

let cardFile;

function openCard() {
  const info = todayInfo();
  const countryName = $('country').selectedOptions[0].textContent;
  const canvas = Card.draw({
    ...info,
    todayLabel: text.todayInVietnam,
    nextLabel: `${$('next-label').textContent} · ${countryName}`,
    nextName: $('next-name').textContent,
    nextDate: $('next-date').textContent,
    countdown: $('next-days').textContent,
    footer: text.title,
  });

  canvas.toBlob((blob) => {
    cardFile = new File([blob], `holiday-${country}-${new Date(info.n * DAY_MS).toISOString().slice(0, 10)}.png`, { type: 'image/png' });
    URL.revokeObjectURL($('card-image').src);
    $('card-image').src = URL.createObjectURL(blob);
    $('card-share').hidden = !navigator.canShare?.({ files: [cardFile] });
    $('card-dialog').showModal();
  });
}

function downloadCard() {
  const link = element('a');
  link.href = $('card-image').src;
  link.download = cardFile.name;
  link.click();
}

async function shareCard() {
  try {
    await navigator.share({ files: [cardFile], title: text.title });
  } catch (error) {
    // Người dùng tự đóng bảng chia sẻ thì không làm gì thêm
    if (error.name !== 'AbortError') downloadCard();
  }
}

function renderYearTabs() {
  const year = currentYear();
  $('years').replaceChildren(...Countries.YEARS.filter((y) => y >= year).map((y) => {
    const button = element('button', y === selectedYear ? 'active' : '', text.year(y));
    button.type = 'button';
    button.addEventListener('click', () => {
      selectedYear = y;
      render();
    });
    return button;
  }));
}

function renderCountryOptions() {
  const names = new Intl.DisplayNames([I18n.LANGUAGES[language].locale], { type: 'region' });
  $('country').replaceChildren(...Object.entries(Countries.LIST).map(([code, { suffix = '' }]) =>
    new Option(names.of(code) + suffix, code, false, code === country)));
}

function renderStatic() {
  text = I18n.UI[language];
  formatter = new Intl.DateTimeFormat(I18n.LANGUAGES[language].locale, {
    timeZone: 'UTC',
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  document.documentElement.lang = language;
  document.title = text.title;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = text[el.dataset.i18n];
  }
  renderCountryOptions();
}

function render() {
  const today = todayNumber();
  renderedDay = today;
  renderToday();
  renderSummary(today);
  renderYearTabs();
  renderLists(today);
  $('note').textContent = text.notes[country];
  $('source').href = Countries.LIST[country].source;
  tick();
}

function tick() {
  if (Countries.today('VN') !== renderedVietnamDay) renderToday();

  if (todayNumber() !== renderedDay) {
    selectedYear = currentYear();
    render();
    return;
  }

  const left = nextBreak ? Countries.midnight(country, nextBreak.start) - Date.now() : 0;
  $('clock').hidden = left <= 0;
  if (left <= 0) return;

  const values = [
    Math.floor(left / DAY_MS),
    Math.floor(left / 3600000) % 24,
    Math.floor(left / 60000) % 60,
    Math.floor(left / 1000) % 60,
  ];
  $('clock').replaceChildren(...values.map((value, i) => {
    const box = element('div');
    box.append(element('b', '', String(value).padStart(2, '0')), element('small', '', text.units[i]));
    return box;
  }));
}

$('language').replaceChildren(...Object.entries(I18n.LANGUAGES).map(([code, { label }]) =>
  new Option(label, code, false, code === language)));

$('language').addEventListener('change', (event) => {
  language = event.target.value;
  save('language', language);
  renderStatic();
  render();
});

$('country').addEventListener('change', (event) => {
  country = event.target.value;
  save('country', country);
  selectedYear = currentYear();
  render();
});

$('share').addEventListener('click', openCard);
$('card-share').addEventListener('click', shareCard);
$('card-download').addEventListener('click', downloadCard);
$('card-close').addEventListener('click', () => $('card-dialog').close());
renderStatic();
render();
setInterval(tick, 1000);
