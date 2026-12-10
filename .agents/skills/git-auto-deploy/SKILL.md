---
name: git-auto-deploy
description: >-
  Quy trình tự động kiểm tra cú pháp JS, commit và push lên GitHub (origin main)
  để Cloudflare tự động build và deploy trang web học tiếng Trung sau mỗi lần sửa.
---

# Skill: Auto Git Deploy (Cloudflare)

Thực hiện tuần tự các bước sau bằng `run_command` (PowerShell) tại `d:\Tai_Lieu\Tieng_Trung`:

1. **Kiểm tra cú pháp JS** (chỉ các file `.js` vừa sửa hoặc toàn bộ `js/*.js`, `data/**/*.js`):
   ```powershell
   Get-ChildItem -Recurse -Filter "*.js" -Path "d:\Tai_Lieu\Tieng_Trung" | ForEach-Object { node --check $_.FullName }
   ```
   Nếu có lỗi cú pháp, dừng lại và sửa lỗi trước khi commit.

2. **Kiểm tra trạng thái Git**:
   ```powershell
   git -C "d:\Tai_Lieu\Tieng_Trung" status -s
   ```
   Nếu không có thay đổi nào, bỏ qua bước commit/push.

3. **Commit & Push lên `origin main`**:
   ```powershell
   git -C "d:\Tai_Lieu\Tieng_Trung" add .
   git -C "d:\Tai_Lieu\Tieng_Trung" commit -m "<mô tả ngắn gọn thay đổi bằng tiếng Anh hoặc tiếng Việt>"
   git -C "d:\Tai_Lieu\Tieng_Trung" push origin main
   ```

4. **Xác nhận**: Báo ngắn gọn cho người dùng biết đã push thành công lên `origin/main` để Cloudflare tự cập nhật.
