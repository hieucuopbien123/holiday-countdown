// Vẽ thiệp chia sẻ (ảnh 1080x1350, tỉ lệ 4:5 hợp với Facebook, Instagram, Zalo)
const Card = (() => {
  const WIDTH = 1080;
  const HEIGHT = 1350;
  const FONT = 'system-ui, "Segoe UI", sans-serif';

  // Thu nhỏ chữ cho đến khi vừa chiều ngang
  function line(ctx, text, y, size, { weight = 400, color = '#2b2b2b', x = WIDTH / 2, width = 860 } = {}) {
    let px = size;
    do {
      ctx.font = `${weight} ${px}px ${FONT}`;
      px -= 2;
    } while (ctx.measureText(text).width > width && px > 16);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function box(ctx, x, y, w, h, radius, fill) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function draw(data) {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    gradient.addColorStop(0, '#d62828');
    gradient.addColorStop(1, '#f77f00');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = 'rgb(255 255 255 / 10%)';
    for (const [x, y, r] of [[1010, 90, 220], [60, 1290, 260]]) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    box(ctx, 60, 60, 960, 1230, 48, '#fffaf2');

    // Tờ lịch hôm nay
    line(ctx, data.todayLabel, 130, 34, { weight: 600, color: '#d62828' });
    line(ctx, data.weekday, 195, 48, { weight: 600 });
    line(ctx, data.day, 345, 230, { weight: 800, color: '#d62828' });
    line(ctx, data.monthYear, 500, 44, { weight: 600 });
    box(ctx, 140, 550, 800, 180, 32, '#fdeed6');
    line(ctx, `${data.zodiac}  ${data.lunarDate}`, 612, 54, { weight: 700, width: 760 });
    line(ctx, data.canChi, 684, 34, { color: '#7a5c3a', width: 760 });

    ctx.strokeStyle = '#e8cfa8';
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 14]);
    ctx.beginPath();
    ctx.moveTo(110, 780);
    ctx.lineTo(970, 780);
    ctx.stroke();

    // Kỳ nghỉ tiếp theo
    line(ctx, data.nextLabel, 840, 34, { color: '#666' });
    line(ctx, data.nextName, 915, 68, { weight: 800 });
    line(ctx, data.nextDate, 990, 34, { color: '#666' });
    if (data.countdown) {
      box(ctx, 140, 1045, 800, 120, 60, '#d62828');
      line(ctx, data.countdown, 1107, 52, { weight: 800, color: '#fff', width: 740 });
    }
    line(ctx, data.footer, 1230, 30, { color: '#8a8a8a' });

    return canvas;
  }

  // Ảnh ngang 1200x630 hiện khi dán link lên mạng xã hội
  function drawPreview(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, '#d62828');
    gradient.addColorStop(1, '#f77f00');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);
    box(ctx, 40, 40, 1120, 550, 36, '#fffaf2');
    box(ctx, 70, 70, 340, 490, 28, '#fdeed6');

    const left = { x: 240, width: 300 };
    line(ctx, data.weekday, 125, 40, { ...left, weight: 600 });
    line(ctx, data.day, 255, 180, { ...left, weight: 800, color: '#d62828' });
    line(ctx, data.monthYear, 375, 30, left);
    line(ctx, `${data.zodiac} ${data.lunarDate}`, 460, 32, { ...left, weight: 700 });
    line(ctx, data.canChi, 510, 24, { ...left, color: '#7a5c3a' });

    const right = { x: 785, width: 690 };
    line(ctx, data.nextLabel, 135, 34, { ...right, color: '#666' });
    line(ctx, data.nextName, 225, 70, { ...right, weight: 800 });
    line(ctx, data.nextDate, 310, 30, { ...right, color: '#666' });
    if (data.countdown) {
      box(ctx, 485, 375, 600, 110, 55, '#d62828');
      line(ctx, data.countdown, 432, 50, { x: 785, width: 540, weight: 800, color: '#fff' });
    }
    line(ctx, data.footer, 535, 26, { ...right, color: '#8a8a8a' });

    return canvas;
  }

  return { draw, drawPreview };
})();
