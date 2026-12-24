// Chuyển âm lịch Việt Nam (múi giờ +7) sang dương lịch, theo thuật toán của Hồ Ngọc Đức.
// Mọi ngày được biểu diễn bằng "số ngày" tính từ 01/01/1970 để cộng trừ cho dễ.
const Lunar = (() => {
  const TIME_ZONE = 7;
  const JD_1970 = 2440588;
  const RAD = Math.PI / 180;

  const dayNumber = (y, m, d) => Date.UTC(y, m - 1, d) / 86400000;

  // Ngày Julius của điểm sóc (trăng non) thứ k tính từ 01/1900
  function newMoonDay(k) {
    const T = k / 1236.85;
    const T2 = T * T;
    const T3 = T2 * T;
    let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * RAD);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;

    let c1 = (0.1734 - 0.000393 * T) * Math.sin(M * RAD) + 0.0021 * Math.sin(2 * RAD * M);
    c1 += -0.4068 * Math.sin(Mpr * RAD) + 0.0161 * Math.sin(2 * RAD * Mpr);
    c1 += -0.0004 * Math.sin(3 * RAD * Mpr);
    c1 += 0.0104 * Math.sin(2 * RAD * F) - 0.0051 * Math.sin(RAD * (M + Mpr));
    c1 += -0.0074 * Math.sin(RAD * (M - Mpr)) + 0.0004 * Math.sin(RAD * (2 * F + M));
    c1 += -0.0004 * Math.sin(RAD * (2 * F - M)) - 0.0006 * Math.sin(RAD * (2 * F + Mpr));
    c1 += 0.001 * Math.sin(RAD * (2 * F - Mpr)) + 0.0005 * Math.sin(RAD * (2 * Mpr + M));

    const deltaT = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;

    return Math.floor(jd1 + c1 - deltaT + 0.5 + TIME_ZONE / 24);
  }

  // Cung hoàng đạo (0-11) chứa mặt trời lúc đầu ngày, dùng để tìm tháng nhuận
  function sunSector(jdn) {
    const T = (jdn - 2451545.5 - TIME_ZONE / 24) / 36525;
    const T2 = T * T;
    const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(RAD * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(RAD * 2 * M) + 0.00029 * Math.sin(RAD * 3 * M);
    let L = (L0 + DL) * RAD;
    L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2));
    return Math.floor((L / Math.PI) * 6);
  }

  // Ngày bắt đầu tháng 11 âm lịch (tháng chứa Đông chí) của năm dương lịch y
  function month11(y) {
    const off = dayNumber(y, 12, 31) + JD_1970 - 2415021;
    const k = Math.floor(off / 29.530588853);
    const nm = newMoonDay(k);
    return sunSector(nm) >= 9 ? newMoonDay(k - 1) : nm;
  }

  function leapMonthOffset(a11) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let i = 1;
    let arc = sunSector(newMoonDay(k + i));
    let last;
    do {
      last = arc;
      i++;
      arc = sunSector(newMoonDay(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }

  // Trả về số ngày dương lịch của ngày âm (tháng thường, không phải tháng nhuận)
  function toSolar(day, month, year) {
    const a11 = month11(month < 11 ? year - 1 : year);
    const b11 = month11(month < 11 ? year : year + 1);
    const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = month - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      let leapMonth = leapMonthOffset(a11) - 2;
      if (leapMonth < 0) leapMonth += 12;
      if (off >= leapMonthOffset(a11)) off += 1;
    }
    return newMoonDay(k + off) + day - 1 - JD_1970;
  }

  // Đổi số ngày dương lịch sang ngày âm, có đánh dấu tháng nhuận
  function fromSolar(n) {
    const jdn = n + JD_1970;
    const k = Math.floor((jdn - 2415021.076998695) / 29.530588853);
    let monthStart = newMoonDay(k + 1);
    if (monthStart > jdn) monthStart = newMoonDay(k);

    const solarYear = new Date(n * 86400000).getUTCFullYear();
    let a11 = month11(solarYear);
    let b11 = a11;
    let year;
    if (a11 >= monthStart) {
      year = solarYear;
      a11 = month11(solarYear - 1);
    } else {
      year = solarYear + 1;
      b11 = month11(solarYear + 1);
    }

    const diff = Math.floor((monthStart - a11) / 29);
    let month = diff + 11;
    let leap = false;
    if (b11 - a11 > 365) {
      const leapDiff = leapMonthOffset(a11);
      if (diff >= leapDiff) {
        month = diff + 10;
        leap = diff === leapDiff;
      }
    }
    if (month > 12) month -= 12;
    if (month >= 11 && diff < 4) year -= 1;

    return { day: jdn - monthStart + 1, month, year, leap };
  }

  // Vị trí can (0 = Giáp) và chi (0 = Tý) của năm âm và của ngày
  const yearCanChi = (year) => [(year + 6) % 10, (year + 8) % 12];
  const dayCanChi = (n) => [(n + JD_1970 + 9) % 10, (n + JD_1970 + 1) % 12];

  return { toSolar, fromSolar, yearCanChi, dayCanChi, dayNumber };
})();

if (typeof module !== 'undefined') module.exports = Lunar;
