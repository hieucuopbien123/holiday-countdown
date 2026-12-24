// Chạy trên GitHub Actions để tạo og.png (lịch Việt Nam, tiếng Việt)
(() => {
  const DAY_MS = 86400000;
  const text = I18n.UI.vi;
  const format = (n, options) => new Intl.DateTimeFormat('vi-VN', { timeZone: 'UTC', ...options }).format(n * DAY_MS);
  const short = (n) => format(n, { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });
  const canChi = ([stem, branch]) => `${I18n.CAN_CHI.vi.stems[stem]} ${I18n.CAN_CHI.vi.branches[branch]}`;

  const today = Countries.today('VN');
  const lunar = Lunar.fromSolar(today);
  const next = Countries.breaks('VN').find((b) => b.end >= today);

  let countdown = '';
  if (next) {
    countdown = next.start <= today
      ? text.daysOngoing(next.end - today + 1)
      : text.daysUntil(next.start - today);
  }

  const canvas = Card.drawPreview({
    weekday: format(today, { weekday: 'long' }),
    day: String(new Date(today * DAY_MS).getUTCDate()),
    monthYear: format(today, { month: 'long', year: 'numeric' }),
    zodiac: I18n.ZODIAC[Lunar.yearCanChi(lunar.year)[1]],
    lunarDate: `${lunar.day}/${lunar.month}${lunar.leap ? ' nhuận' : ''} âm lịch`,
    canChi: `Năm ${canChi(Lunar.yearCanChi(lunar.year))}`,
    nextLabel: next && next.start <= today ? text.ongoing : text.next,
    nextName: next ? next.names.map((name) => I18n.name('vi', name)).join(' & ') : text.noData,
    nextDate: next ? `${short(next.start)} → ${short(next.end)}` : '',
    countdown,
    footer: text.title,
  });

  document.querySelector('pre').textContent = canvas.toDataURL('image/png');
})();
