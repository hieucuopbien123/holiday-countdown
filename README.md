# Đếm ngược ngày nghỉ lễ

**Xem trang:** <https://hieucuopbien123.github.io/holiday-countdown/>

[![Thiệp hôm nay: ngày dương, ngày âm và kỳ nghỉ tiếp theo](https://hieucuopbien123.github.io/holiday-countdown/og.png)](https://hieucuopbien123.github.io/holiday-countdown/)

Thiệp trên được vẽ lại mỗi ngày (theo giờ Việt Nam). Bấm vào để mở trang.

Trang web tĩnh: không cần cài đặt, không cần build, không gọi API. Mở `index.html` là chạy.

## Đưa lên GitHub Pages

Việc triển khai đã cấu hình sẵn trong `.github/workflows/pages.yml`. Bạn chỉ cần làm các bước sau.

### 1. Chuẩn bị (làm một lần)

1. Tạo tài khoản tại <https://github.com/signup> nếu chưa có.
2. Tải và cài [GitHub Desktop](https://desktop.github.com/), rồi đăng nhập bằng tài khoản đó.

### 2. Đưa mã nguồn lên GitHub

1. Trong GitHub Desktop, chọn **File → Add local repository**, rồi chọn thư mục `holiday-countdown`.
2. Ứng dụng báo thư mục chưa phải repository. Bấm **create a repository**, rồi bấm **Create repository**.
3. Bấm **Publish repository**.
   - **Bỏ chọn** "Keep this code private". Tài khoản miễn phí chỉ dùng được Pages với repository công khai.
   - Bấm **Publish repository** để xác nhận.
4. Kiểm tra ô **Current branch** ở phía trên đang là `main`. Nếu là tên khác (ví dụ `master`), chọn **Branch → Rename**, đổi thành `main`, rồi bấm **Publish branch**.

### 3. Bật GitHub Pages

1. Mở repository trên github.com (trong GitHub Desktop: **Repository → View on GitHub**).
2. Vào **Settings → Pages**.
3. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.

### 4. Chạy triển khai

1. Vào tab **Actions**, chọn **Deploy to GitHub Pages** ở cột bên trái.
2. Bấm **Run workflow → Run workflow**.
3. Đợi đến khi có dấu tích xanh (thường khoảng một phút).

Lần chạy tự động đầu tiên có thể báo lỗi đỏ vì lúc đó Pages chưa được bật. Chạy lại như trên là được.

Trang của bạn ở địa chỉ:

```
https://<tên-tài-khoản>.github.io/holiday-countdown/
```

## Cập nhật sau này

1. Sửa file trên máy.
2. Trong GitHub Desktop, nhập mô tả ngắn vào ô **Summary**, bấm **Commit to main**.
3. Bấm **Push origin**.

Trang tự cập nhật sau khoảng một phút. Nếu vẫn thấy bản cũ, nhấn `Ctrl + F5`.

## Ảnh xem trước khi dán link

Workflow vẽ lại `og.png` (lịch Việt Nam, tiếng Việt) mỗi khi đẩy code và mỗi ngày lúc 0 giờ Việt Nam. GitHub có thể chạy trễ.

- Mạng xã hội lưu lại ảnh cũ. Bài đã đăng thường không đổi ảnh. Khi đăng bài mới, thêm ngày vào cuối link, ví dụ `?d=20261224`, hoặc làm mới bằng [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
- GitHub tự tắt lịch chạy nếu repository không có hoạt động trong 60 ngày. Khi đó vào tab **Actions** và bật lại.
- Nếu đổi tên tài khoản hoặc repository, sửa địa chỉ `og:image` trong `index.html`.

## Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không thấy mục Pages hoặc yêu cầu nâng cấp | Repository đang để riêng tư. Vào **Settings → General**, cuối trang chọn **Change visibility → Public**. |
| Trang báo 404 | Kiểm tra tab **Actions** đã có dấu tích xanh chưa, và địa chỉ có đúng tên repository không. |
| Tab Actions không có workflow | Thư mục `.github` chưa được đưa lên, hoặc nhánh không phải `main`. |

## Lưu ý

- Repository công khai nghĩa là ai cũng xem được mã nguồn.
- Lịch nghỉ hiện có cho 2026 và 2027. Khi có lịch mới, thêm vào `countries.js`.
- Nếu thêm file ảnh hoặc thư mục con cho trang, cần bổ sung vào lệnh `cp` trong `.github/workflows/pages.yml`.
