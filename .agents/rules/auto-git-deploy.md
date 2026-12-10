---
trigger: always_on
---

# Tự động đồng bộ Git & Deploy Cloudflare sau khi sửa

Trong dự án `d:\Tai_Lieu\Tieng_Trung` (đã liên kết Cloudflare tại `https://hunghoctiengtrung.gemtek.io.vn`):

- **Bắt buộc**: Sau khi hoàn thành bất kỳ thay đổi mã nguồn hoặc nội dung học tập nào (`.html`, `.css`, `.js`, `data/`), trước khi kết thúc lượt trả lời, hãy thực hiện quy trình trong skill `git-auto-deploy`:
  1. Kiểm tra cú pháp các file `.js` đã sửa bằng `node --check` (nếu có `node`).
  2. Chạy `git add`, `git commit -m "<mô tả ngắn gọn>"`, và `git push origin main`.
- **Ngoại lệ**: Không tự push nếu người dùng yêu cầu chỉ sửa nháp/local hoặc nếu bước `node --check` báo lỗi cú pháp.
