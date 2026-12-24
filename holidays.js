// Ngày kỷ niệm (không nghỉ) của Việt Nam. Tên ngày lễ là khóa tiếng Anh, bản dịch nằm trong i18n.js.
const VietnamHolidays = (() => {
  const { toSolar, dayNumber } = typeof module !== 'undefined' ? require('./lunar.js') : Lunar;

  const yearOf = (n) => new Date(n * 86400000).getUTCFullYear();

  // Các ngày lễ, ngày kỷ niệm phổ biến nhưng không được nghỉ
  const SOLAR_EVENTS = [
    [1, 9, "Students' Day"],
    [2, 3, 'Founding of the Communist Party of Vietnam'],
    [2, 14, "Valentine's Day"],
    [2, 27, "Vietnamese Doctors' Day"],
    [3, 8, "International Women's Day"],
    [3, 26, 'Founding of the Ho Chi Minh Youth Union'],
    [4, 1, "April Fools' Day"],
    [5, 7, 'Dien Bien Phu Victory Day'],
    [5, 19, "Ho Chi Minh's Birthday"],
    [6, 1, "Children's Day"],
    [6, 21, 'Revolutionary Press Day'],
    [6, 28, 'Vietnamese Family Day'],
    [8, 19, 'August Revolution Day'],
    [10, 10, 'Liberation of Hanoi'],
    [10, 13, "Entrepreneurs' Day"],
    [10, 20, "Vietnamese Women's Day"],
    [10, 31, 'Halloween'],
    [11, 20, "Teachers' Day"],
    [12, 22, "People's Army Day"],
    [12, 24, 'Christmas Eve'],
    [12, 25, 'Christmas Day'],
  ];

  // [ngày âm, tháng âm, tên]
  const LUNAR_EVENTS = [
    [15, 1, 'Lantern Festival'],
    [3, 3, 'Cold Food Festival'],
    [15, 4, "Buddha's Birthday"],
    [5, 5, 'Dragon Boat Festival'],
    [7, 7, 'Qixi Festival'],
    [15, 7, 'Ullambana Festival'],
    [15, 8, 'Mid-Autumn Festival'],
    [9, 9, 'Chongyang Festival'],
    [15, 10, 'Lower Yuan Festival'],
    [23, 12, 'Kitchen Gods Day'],
  ];

  function observances(year) {
    const events = SOLAR_EVENTS.map(([m, d, name]) => ({ date: dayNumber(year, m, d), name }));
    // Từ 2027 ngày 27/7 là ngày nghỉ lễ
    if (year < 2027) events.push({ date: dayNumber(year, 7, 27), name: 'War Invalids and Martyrs Day' });

    // Ngày âm cuối năm trước có thể rơi vào đầu năm dương lịch này
    for (const lunarYear of [year - 1, year]) {
      for (const [d, m, name] of LUNAR_EVENTS) {
        const date = toSolar(d, m, lunarYear);
        if (yearOf(date) === year) events.push({ date, name, lunar: [d, m] });
      }
    }

    return events.sort((a, b) => a.date - b.date);
  }

  return { observances, dayNumber };
})();

if (typeof module !== 'undefined') module.exports = VietnamHolidays;
