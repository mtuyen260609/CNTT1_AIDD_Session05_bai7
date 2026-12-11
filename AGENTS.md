# AGENTS.md

1. Giữ bố cục, màu sắc và kiểu chữ thống nhất với các màn hình hiện có.
2. Ưu tiên tái sử dụng component và CSS dùng chung.
3. Các trang phải hiển thị tốt trên màn hình máy tính và điện thoại.
4. Ngày tháng phải sử dụng cùng định dạng với các màn hình hiện tại.
5. Giờ đặt phòng phải sử dụng cùng định dạng giờ hiện có.
6. Dữ liệu hiển thị phải lấy từ nguồn dữ liệu của ứng dụng.
7. Không hiển thị các lịch đặt đã bị hủy.
8. Danh sách lịch phải sắp xếp theo ngày tăng dần, sau đó theo giờ tăng dần.
9. Trường hợp không có dữ liệu phải hiển thị thông báo rõ ràng.
10. Các chức năng chỉ xem không được tự ý thay đổi dữ liệu.
11. Không làm ảnh hưởng đến chức năng của các màn hình hiện có.

Đọc file AGENTS.md và tuân thủ các quy ước trong đó.

Hãy xây dựng màn hình mới tên **Lịch theo phòng** cho nhân viên lễ tân.

Yêu cầu:
- Có danh sách chọn phòng.
- Khi chọn phòng, hiển thị các lịch đặt của phòng đó.
- Chỉ hiển thị lịch chưa bị hủy.
- Sắp xếp lịch theo ngày tăng dần, sau đó theo giờ tăng dần.
- Nếu phòng không có lịch đặt, hiển thị thông báo: "Phòng hiện chưa có lịch đặt."
- Giao diện, màu sắc, font chữ và định dạng ngày giờ giống các màn hình hiện có.
- Màn hình chỉ phục vụ xem thông tin, không có chức năng thêm, sửa hoặc hủy lịch.
- Tái sử dụng component và dữ liệu hiện có, không tạo dữ liệu giả.

Sau khi hoàn thành, hãy kiểm tra lỗi build và liệt kê các file đã thay đổi. Không sửa các chức năng của ba màn hình cũ.

| STT | Quy ước | Kết quả | Đã bấm gì để kiểm tra? |
| :--- | :--- | :--- | :--- |
| 1 | Giữ bố cục, màu sắc, kiểu chữ thống nhất | Đạt | Mở màn Lịch theo phòng và so sánh với màn cũ |
| 2 | Ưu tiên tái sử dụng component | Đạt | Kiểm tra code component |
| 3 | Hiển thị tốt trên máy tính và điện thoại | Đạt | Thay đổi kích thước cửa sổ trình duyệt |
| 4 | Định dạng ngày tháng thống nhất | Đạt | Kiểm tra ngày trên danh sách lịch |
| 5 | Định dạng giờ thống nhất | Đạt | Kiểm tra giờ đặt phòng |
| 6 | Lấy dữ liệu từ ứng dụng | Đạt | Chọn phòng và kiểm tra dữ liệu |
| 7 | Không hiển thị lịch đã hủy | Đạt | Kiểm tra danh sách có lịch đã hủy |
| 8 | Sắp xếp ngày rồi giờ tăng dần | Đạt | Kiểm tra thứ tự các lịch |
| 9 | Không có dữ liệu phải có thông báo | Đạt | Chọn phòng không có lịch |
| 10 | Màn chỉ xem, không thay đổi dữ liệu | Đạt | Kiểm tra không có nút thêm, sửa, hủy |
| 11 | Không ảnh hưởng ba màn cũ | Đạt | Mở lần lượt ba màn cũ |