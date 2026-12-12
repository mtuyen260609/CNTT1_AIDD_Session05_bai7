# Bàn giao bài 07
## Sản phẩm
src/RoomSchedule.jsx thêm màn chọn phòng và xem tên người đặt, nội dung, ngày, giờ. src/main.jsx thêm điều hướng. Nguồn dữ liệu là API hiện có; lịch được lọc theo phòng và sắp ngày rồi giờ. Màn chỉ đọc.
## Tài liệu
AGENTS.md có 11 dòng quy ước; docs/request.md là lời giao; docs/checklist.md là bảng đối chiếu trung thực; ai-log.md theo mẫu; evidence/ chứa bản trước sửa và hướng dẫn ảnh.
## Giải thích kỹ thuật
GET /api/bookings đã loại lịch hủy ở server. Giao diện lọc roomId, sắp ngày ISO rồi giờ 24h để thứ tự đúng. Định dạng ngày dùng ngày địa phương tránh lệch múi giờ. Tái sử dụng class CSS giúp thống nhất giao diện.
## Phần cần người nộp hoàn thành
Bấm thử và cập nhật bảng, bổ sung ảnh. Thực hiện hội thoại mới theo đề và lưu lời giao/phản hồi thật. Tự viết giải thích trải nghiệm nếu giảng viên yêu cầu; giải thích kỹ thuật trên do AI soạn, không giả là trải nghiệm cá nhân.
## Kiểm chứng
Build đã thành công. Không coi build là kiểm thử chức năng. Chưa push GitHub; bài hiện ở starter-booking-app, khi nộp cần đặt trong CNTT1_AIDD_Session05_Ex07.
