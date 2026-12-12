# Bảng đối chiếu quy ước

Chưa có lượt bấm trình duyệt trong đợt sửa này. Đánh giá dưới đây là đọc mã, không thay thế kiểm thử thao tác.

| Dòng | Quy ước | Đánh giá hiện tại | Đã bấm gì | Cách kiểm còn lại |
|---|---|---|---|---|
| 1 | Giữ màu chính #b3121b, font system-ui và kiểu thẻ/nút từ styles.css. | Phù hợp khi đọc mã: Màu/font/thẻ trong CSS dùng chung | Chưa bấm | Mở màn mới và Lịch của tôi để so sánh |
| 2 | Tái sử dụng CSS dùng chung; không tạo bộ giao diện riêng cho màn mới. | Phù hợp khi đọc mã: Dùng booking-list, booking-card, app-nav | Chưa bấm | Đọc src/RoomSchedule.jsx và main.jsx |
| 3 | Điều hướng và nội dung phải đọc, thao tác được ở chiều rộng 375px và 1280px. | Chưa xác nhận: Chưa kiểm kích thước thực tế | Chưa bấm | Mở ở 375px và 1280px, kiểm tra không cuộn ngang |
| 4 | Ngày hiển thị dạng Thứ Hai, 14/12 như màn Lịch của tôi. | Phù hợp khi đọc mã: formatDate cho thứ và dd/mm | Chưa bấm | Chọn phòng có lịch, đối chiếu ngày |
| 5 | Giờ hiển thị 24 giờ dạng 09:00–10:00. | Phù hợp khi đọc mã: Ghép startTime–endTime | Chưa bấm | Đối chiếu giờ với Lịch của tôi |
| 6 | Lấy phòng và lịch từ API hiện có; không hardcode dữ liệu nghiệp vụ. | Phù hợp khi đọc mã: Hai yêu cầu GET tới API | Chưa bấm | Mở Network và chọn phòng, đối chiếu JSON |
| 7 | Chỉ hiển thị lịch chưa hủy của phòng đang chọn. | Phù hợp khi đọc mã: API loại cancelled_at; UI lọc roomId | Chưa bấm | Chọn phòng, đối chiếu lịch đã hủy trên dữ liệu kiểm thử |
| 8 | Sắp xếp lịch theo ngày tăng dần, cùng ngày theo giờ bắt đầu tăng dần. | Phù hợp khi đọc mã: sort theo date rồi startTime | Chưa bấm | Chọn phòng có nhiều lịch khác ngày/giờ |
| 9 | Phòng rỗng hiển thị đúng: Phòng hiện chưa có lịch đặt. | Phù hợp khi đọc mã: Có thông báo đúng câu yêu cầu | Chưa bấm | Chọn phòng không có lịch |
| 10 | Màn Lịch theo phòng chỉ đọc; không có nút hoặc yêu cầu mạng thêm, sửa, hủy. | Phù hợp khi đọc mã: Component không có POST/PATCH/DELETE | Chưa bấm | Mở Network khi chọn phòng, kiểm tra không có yêu cầu ghi |
| 11 | Giữ nguyên hành vi của Phòng họp, Đặt phòng và Lịch của tôi. | Phù hợp khi đọc mã: Không sửa component ba màn cũ | Chưa bấm | Mở Phòng họp, Đặt phòng, Lịch của tôi và thử chức năng |

## Ảnh người nộp bổ sung
- evidence/5.jpg: màn Lịch theo phòng chọn Phòng Mai, lịch Demo cho khách, Nam, Thứ Ba 15/12, 14:00–15:30. Xác nhận có hiển thị người đặt, ngày và giờ; không thấy nút sửa/hủy trên màn này.
- evidence/6.jpg: màn Lịch của tôi mở được, có hai thẻ lịch.
Hai ảnh không chứng minh phòng rỗng, kích thước 375px, lọc lịch hủy hay thử đầy đủ ba màn cũ; giữ các mục đó chưa xác nhận.
