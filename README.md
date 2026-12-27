# Thu tiền CLB — app trên màn hình chính

Trang "vỏ" để cài trang thu tiền (Google Apps Script, repo riêng `thu-tien-clb`) lên màn hình chính iPhone/Android với biểu tượng riêng và chạy toàn màn hình.

- Mở: https://hoangnamgithub.github.io/thu-tien/ bằng Safari → Chia sẻ → Thêm vào MH chính.
- Repo này chỉ có giao diện vỏ + biểu tượng, **không chứa dữ liệu, mật khẩu hay khóa** nào.
- Trang thật được nhúng qua link deployment cố định trong `index.html` (`APP_URL`); deploy code mới không cần sửa repo này.

## thu-tien-v3 (thư mục `v3/`)

App mới, mở tức thì: https://hoangnamgithub.github.io/thu-tien/v3/ — giao diện lưu sẵn trên máy, số liệu lần trước hiện ngay rồi tự cập nhật từ Google Apps Script.
Thư mục `v3/` được tạo tự động bởi `tools/build-v3.js` trong repo riêng `thu-tien-clb`, đừng sửa tay.
