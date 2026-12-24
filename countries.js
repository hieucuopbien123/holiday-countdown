// Lịch nghỉ theo công bố chính thức, chỉ gồm những năm đã đối chiếu với nguồn (tháng 12/2026).
// Mỗi dòng: [tên, ngày nghỉ đầu, ngày nghỉ cuối (nếu nhiều ngày), các ngày cuối tuần phải đi làm bù]
const Countries = (() => {
  const Vietnam = typeof module !== 'undefined' ? require('./holidays.js') : VietnamHolidays;

  const DAY_MS = 86400000;
  const YEARS = [2026, 2027];
  const dayNumber = Vietnam.dayNumber;
  const weekday = (n) => new Date(n * DAY_MS).getUTCDay();

  const LIST = {
    // Lịch của công chức, viên chức theo thông báo của Bộ Nội vụ
    VN: {
      timeZone: 'Asia/Ho_Chi_Minh',
      source: 'https://xaydungchinhsach.chinhphu.vn/lich-nghi-tet-nghi-le-2027-119261115134738791.htm',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ["New Year's Day", '01-02', '01-02', ['01-10']],
          ['Lunar New Year', '02-16', '02-20'],
          ["Hung Kings' Commemoration Day", '04-26', '04-27'],
          ['Reunification Day', '04-30'],
          ['Labour Day', '05-01'],
          ['National Day', '08-31', '09-02', ['08-22']],
          ['Vietnamese Culture Day', '11-24'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Lunar New Year', '02-04', '02-10'],
          ["Hung Kings' Commemoration Day", '04-16'],
          ['Reunification Day', '04-30'],
          ['Labour Day', '05-01'],
          ['Labour Day', '05-03'],
          ['War Invalids and Martyrs Day', '07-27'],
          ['National Day', '09-02', '09-03'],
          ['Vietnamese Culture Day', '11-24'],
        ],
      },
    },
    // Ngày nghỉ liên bang. 31/12/2027 là ngày nghỉ bù cho Tết Dương lịch 2028.
    US: {
      timeZone: 'America/New_York',
      source: 'https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ['Martin Luther King Jr. Day', '01-19'],
          ["Washington's Birthday", '02-16'],
          ['Memorial Day', '05-25'],
          ['Juneteenth', '06-19'],
          ['Independence Day', '07-03'],
          ['Labour Day', '09-07'],
          ['Columbus Day', '10-12'],
          ['Veterans Day', '11-11'],
          ['Thanksgiving Day', '11-26'],
          ['Christmas Day', '12-25'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Martin Luther King Jr. Day', '01-18'],
          ["Washington's Birthday", '02-15'],
          ['Memorial Day', '05-31'],
          ['Juneteenth', '06-18'],
          ['Independence Day', '07-05'],
          ['Labour Day', '09-06'],
          ['Columbus Day', '10-11'],
          ['Veterans Day', '11-11'],
          ['Thanksgiving Day', '11-25'],
          ['Christmas Day', '12-24'],
          ["New Year's Day", '12-31'],
        ],
      },
    },
    // Anh và xứ Wales
    GB: {
      timeZone: 'Europe/London',
      suffix: ' (England & Wales)',
      source: 'https://www.gov.uk/bank-holidays',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ['Good Friday', '04-03'],
          ['Easter Monday', '04-06'],
          ['Early May bank holiday', '05-04'],
          ['Spring bank holiday', '05-25'],
          ['Summer bank holiday', '08-31'],
          ['Christmas Day', '12-25'],
          ['Boxing Day', '12-28'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Good Friday', '03-26'],
          ['Easter Monday', '03-29'],
          ['Early May bank holiday', '05-03'],
          ['Spring bank holiday', '05-31'],
          ['Summer bank holiday', '08-30'],
          ['Christmas Day', '12-27'],
          ['Boxing Day', '12-28'],
        ],
      },
    },
    // Chính quốc, không gồm Alsace-Moselle và hải ngoại
    FR: {
      timeZone: 'Europe/Paris',
      source: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2405',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ['Easter Monday', '04-06'],
          ['Labour Day', '05-01'],
          ['Victory Day', '05-08'],
          ['Ascension Day', '05-14'],
          ['Whit Monday', '05-25'],
          ['Bastille Day', '07-14'],
          ['Assumption', '08-15'],
          ["All Saints' Day", '11-01'],
          ['Armistice Day', '11-11'],
          ['Christmas Day', '12-25'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Easter Monday', '03-29'],
          ['Labour Day', '05-01'],
          ['Ascension Day', '05-06'],
          ['Victory Day', '05-08'],
          ['Whit Monday', '05-17'],
          ['Bastille Day', '07-14'],
          ['Assumption', '08-15'],
          ["All Saints' Day", '11-01'],
          ['Armistice Day', '11-11'],
          ['Christmas Day', '12-25'],
        ],
      },
    },
    // 9 ngày lễ chung của tất cả các bang
    DE: {
      timeZone: 'Europe/Berlin',
      source: 'https://www.bmi.bund.de/DE/themen/verfassung/staatliche-symbole/nationale-feiertage/nationale-feiertage-artikel.html',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ['Good Friday', '04-03'],
          ['Easter Monday', '04-06'],
          ['Labour Day', '05-01'],
          ['Ascension Day', '05-14'],
          ['Whit Monday', '05-25'],
          ['National Holiday', '10-03'],
          ['Christmas Day', '12-25'],
          ['Boxing Day', '12-26'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Good Friday', '03-26'],
          ['Easter Monday', '03-29'],
          ['Labour Day', '05-01'],
          ['Ascension Day', '05-06'],
          ['Whit Monday', '05-17'],
          ['National Holiday', '10-03'],
          ['Christmas Day', '12-25'],
          ['Boxing Day', '12-26'],
        ],
      },
    },
    JP: {
      timeZone: 'Asia/Tokyo',
      source: 'https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ['Coming of Age Day', '01-12'],
          ['Foundation Day', '02-11'],
          ["Emperor's Birthday", '02-23'],
          ['Spring Equinox Day', '03-20'],
          ['Showa Day', '04-29'],
          ['Constitution Day', '05-03'],
          ['Greenery Day', '05-04'],
          ["Children's Day", '05-05'],
          ['Constitution Day', '05-06'],
          ['Marine Day', '07-20'],
          ['Mountain Day', '08-11'],
          ['Respect-for-the-Aged Day', '09-21'],
          ["Citizens' Holiday", '09-22'],
          ['Autumnal Equinox Day', '09-23'],
          ['Sports Day', '10-12'],
          ['Culture Day', '11-03'],
          ['Labor Thanksgiving Day', '11-23'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Coming of Age Day', '01-11'],
          ['Foundation Day', '02-11'],
          ["Emperor's Birthday", '02-23'],
          ['Spring Equinox Day', '03-21', '03-22'],
          ['Showa Day', '04-29'],
          ['Constitution Day', '05-03'],
          ['Greenery Day', '05-04'],
          ["Children's Day", '05-05'],
          ['Marine Day', '07-19'],
          ['Mountain Day', '08-11'],
          ['Respect-for-the-Aged Day', '09-20'],
          ['Autumnal Equinox Day', '09-23'],
          ['Sports Day', '10-11'],
          ['Culture Day', '11-03'],
          ['Labor Thanksgiving Day', '11-23'],
        ],
      },
    },
    KR: {
      timeZone: 'Asia/Seoul',
      source: 'https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?mno=sub01_01_04&plcyBrfNo=431',
      years: {
        2026: [
          ["New Year's Day", '01-01'],
          ['Korean New Year', '02-16', '02-18'],
          ['Independence Movement Day', '03-01', '03-02'],
          ['Labour Day', '05-01'],
          ["Children's Day", '05-05'],
          ["Buddha's Birthday", '05-24', '05-25'],
          ['Election Day', '06-03'],
          ['Memorial Day', '06-06'],
          ['Constitution Day', '07-17'],
          ['Liberation Day', '08-15'],
          ['Liberation Day', '08-17'],
          ['Korean Thanksgiving', '09-24', '09-26'],
          ['National Foundation Day', '10-03'],
          ['National Foundation Day', '10-05'],
          ['Hangul Day', '10-09'],
          ['Christmas Day', '12-25'],
        ],
        2027: [
          ["New Year's Day", '01-01'],
          ['Korean New Year', '02-06', '02-09'],
          ['Independence Movement Day', '03-01'],
          ['Labour Day', '05-01'],
          ['Labour Day', '05-03'],
          ["Children's Day", '05-05'],
          ["Buddha's Birthday", '05-13'],
          ['Memorial Day', '06-06'],
          ['Constitution Day', '07-17'],
          ['Constitution Day', '07-19'],
          ['Liberation Day', '08-15', '08-16'],
          ['Korean Thanksgiving', '09-14', '09-16'],
          ['National Foundation Day', '10-03', '10-04'],
          ['Hangul Day', '10-09'],
          ['Hangul Day', '10-11'],
          ['Christmas Day', '12-25'],
          ['Christmas Day', '12-27'],
        ],
      },
    },
    CN: {
      timeZone: 'Asia/Shanghai',
      source: 'https://www.gov.cn/gongbao/2026/issue_13106/202611/content_7086651.html',
      years: {
        2026: [
          ["New Year's Day", '01-01', '01-03', ['01-04']],
          ['Spring Festival', '02-15', '02-23', ['02-14', '02-28']],
          ['Qingming Festival', '04-04', '04-06'],
          ['Labour Day', '05-01', '05-05', ['05-09']],
          ['Dragon Boat Festival', '06-19', '06-21'],
          ['Mid-Autumn Festival', '09-25', '09-27'],
          ['National Day', '10-01', '10-07', ['09-20', '10-10']],
        ],
        2027: [
          ["New Year's Day", '01-01', '01-03'],
          ['Spring Festival', '02-05', '02-13', ['01-31', '02-14']],
          ['Qingming Festival', '04-03', '04-05'],
          ['Labour Day', '05-01', '05-05', ['05-08']],
          ['Dragon Boat Festival', '06-09'],
          ['Mid-Autumn Festival', '09-15'],
          ['National Day', '10-01', '10-07', ['09-26', '10-09']],
        ],
      },
    },
  };

  const entries = (code) => Object.entries(LIST[code].years).flatMap(([year, list]) => {
    const parse = (text) => dayNumber(Number(year), ...text.split('-').map(Number));
    return list.map(([name, from, to = from, work = []]) => ({
      name,
      start: parse(from),
      end: parse(to),
      work: work.map(parse),
    }));
  });

  const daysOff = (code) => entries(code).flatMap(({ name, start, end }) =>
    Array.from({ length: end - start + 1 }, (_, i) => ({ date: start + i, name })));

  // Gộp ngày lễ và cuối tuần liền kề thành từng kỳ nghỉ
  function breaks(code) {
    const list = entries(code);
    const workdays = list.flatMap((e) => e.work);
    const holidays = daysOff(code).sort((a, b) => a.date - b.date);
    const off = new Set(holidays.map((h) => h.date));
    const isOff = (n) => off.has(n) || ((weekday(n) === 0 || weekday(n) === 6) && !workdays.includes(n));
    const result = [];

    for (const holiday of holidays) {
      let block = result[result.length - 1];
      if (!block || holiday.date > block.end) {
        let start = holiday.date;
        let end = holiday.date;
        while (isOff(start - 1)) start--;
        while (isOff(end + 1)) end++;
        const work = list.filter((e) => e.start >= start && e.end <= end).flatMap((e) => e.work);
        block = { start, end, work, names: [] };
        result.push(block);
      }
      if (!block.names.includes(holiday.name)) block.names.push(holiday.name);
    }

    return result;
  }

  // Ngày kỷ niệm không được nghỉ, hiện chỉ có cho Việt Nam
  const observances = (code, year) => (code === 'VN' ? Vietnam.observances(year) : []);

  const zoneFormatters = {};
  function offset(timeZone, instant) {
    zoneFormatters[timeZone] ??= new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    const p = Object.fromEntries(zoneFormatters[timeZone].formatToParts(instant).map((x) => [x.type, +x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(instant / 1000) * 1000;
  }

  // "Hôm nay" và thời điểm 0 giờ luôn tính theo múi giờ của quốc gia đang chọn
  const today = (code, now = Date.now()) => Math.floor((now + offset(LIST[code].timeZone, now)) / DAY_MS);

  function midnight(code, n) {
    const { timeZone } = LIST[code];
    const guess = n * DAY_MS - offset(timeZone, n * DAY_MS);
    return n * DAY_MS - offset(timeZone, guess);
  }

  return { LIST, YEARS, daysOff, breaks, observances, today, midnight, dayNumber };
})();

if (typeof module !== 'undefined') module.exports = Countries;
