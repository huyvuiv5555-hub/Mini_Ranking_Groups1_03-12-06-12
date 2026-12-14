# Mini-Ranking – Vinh danh Nhà sáng tạo

Website HTML/CSS/JavaScript thuần, không cần Node.js, backend, API hay cơ sở dữ liệu. Tất cả tài nguyên có sẵn trong thư mục.

## Đưa lên GitHub và Render

1. Giải nén ZIP; đưa các file và thư mục **trực tiếp vào thư mục gốc** của repository GitHub (cần có index.html ngay ở root).
2. Trên Render chọn New → Static Site, kết nối repository và branch cần triển khai.
3. Root Directory: để trống nếu upload các file vào root repository.
4. Build Command: để trống nếu giao diện cho phép, hoặc nhập `echo "Static site"` (website không có bước build).
5. Publish Directory: `.`
6. Deploy. Khi thay dữ liệu, commit rồi redeploy. Có thể mở index.html trực tiếp trên máy để xem trước.

## Cập nhật đợt ranking mới

Chỉnh **data.js** (không cần sửa HTML). Dữ liệu gồm:
- group: tên nhóm hiển thị.
- period: ngày diễn ra.
- winners: danh sách gồm rank (thứ hạng), handle (tên TikTok không cần @), reward (giá trị coupon, số nguyên VNĐ).
- rewardTiers: các khoảng thứ hạng và mức coupon để hiển thị cơ cấu giải thưởng.

Website tự sắp xếp theo rank, tách top 1–5, tra cứu tất cả người thắng theo handle (không phân biệt hoa thường, có hoặc không có @), hiển thị Top 6–100 bên dưới. Chỉ lưu dữ liệu dành cho công bố; không đưa Excel gốc hoặc các dữ liệu nội bộ lên repository.

Ảnh hero lấy từ poster đính kèm; có thể thay `assets/hero.webp` nếu đổi concept, ưu tiên ảnh tỷ lệ rộng ~3,4:1. Tên website không cố định chặng để tái sử dụng.
