
# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Nguyễn Thị Kim Lệ
Lớp: CNTT04

## 1. Khung tổng cho cả tính năng

```text
Mục tiêu: Bổ sung tính năng quản lý hạn của công việc thông qua ba chức năng add có hạn, list hiển thị hạn và due xem các việc đến hạn hoặc quá hạn.

Bối cảnh: Ứng dụng Todo sử dụng JavaScript và Node.js 22, hiện có các lệnh add, list, done trong todo.js. Dữ liệu lưu tại todos.json. Hợp đồng hiện tại nằm trong HOP_DONG.md, hợp đồng mới nằm trong HOP_DONG_V2.md. Dữ liệu cũ dùng để kiểm tra nằm trong mau_du_lieu/todos_cu.json.

Ràng buộc:
- Chỉ sửa todo.js, không sửa bộ kiểm tra hoặc các tệp hợp đồng.
- Không cài thêm thư viện npm.
- Không thay đổi vị trí và cấu trúc dữ liệu hiện có, ngoại trừ bổ sung trường due cho việc có hạn.
- Ngày phải đúng định dạng YYYY-MM-DD và tồn tại trên lịch.
- Việc không có hạn không được thêm trường due.
- Dữ liệu cũ và các lệnh cũ phải hoạt động như trước.
- Khi đầu vào không hợp lệ, in một dòng lý do, thoát mã 1 và giữ nguyên dữ liệu.
- Lệnh due chỉ đọc, không ghi dữ liệu.
- Không tự commit Git hoặc sửa ngoài phạm vi được giao.

Tiêu chí hoàn thành:
- Chạy `node todo.js add "Nộp báo cáo" --han 2026-12-20`: thêm thành công, in tên và hạn, lưu trường due đúng ngày.
- Chạy `node todo.js add Gửi lịch demo`: nhận đủ tên nhiều từ, in như bản cũ và không tạo trường due.
- Chạy `node todo.js add A --han 20-12-2026`: báo một dòng lỗi định dạng, mã 1, dữ liệu giữ nguyên.
- Chạy `node todo.js add A --han 2026-02-30`: báo một dòng lỗi ngày không tồn tại, mã 1, dữ liệu giữ nguyên.
- Chạy `node todo.js add A --han`: báo một dòng lỗi thiếu ngày, mã 1, dữ liệu giữ nguyên.
- Chạy `node todo.js list` trên dữ liệu có hạn và không hạn: chỉ việc có hạn hiện thêm (hạn YYYY-MM-DD), dữ liệu cũ in y nguyên.
- Chạy `node todo.js due 2026-12-20`: chỉ hiện việc chưa xong có hạn không lớn hơn ngày đã chọn, sắp xếp theo hạn rồi theo ID, đánh dấu quá hạn đúng.
- Chạy `node todo.js due` không có tham số: sử dụng ngày hôm nay của máy, không thay đổi dữ liệu.
- Chạy `node todo.js due 2026-13-40`: báo một dòng lỗi, thoát mã 1, dữ liệu giữ nguyên.
- Chạy `node todo.js due 2020-01-01` trên dữ liệu không có việc đến hạn: in Không có việc đến hạn. và thoát mã 0.
```

## 2. Chia thành ba bước

| Bước | Việc làm | Lệnh kiểm và kết quả mong đợi | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Bổ sung add có hạn và kiểm tra ngày | node kiem_tra.js 1: 10/10 đạt | Cần tạo và lưu được dữ liệu hạn trước khi hiển thị hoặc lọc. |
| 2 | Bổ sung list hiển thị hạn | node kiem_tra.js 2: 14/14 đạt | Dựa trên dữ liệu đã tạo ở bước 1, đồng thời kiểm tra tương thích dữ liệu cũ. |
| 3 | Bổ sung lệnh due | node kiem_tra.js 3: 20/20 đạt | Dựa trên trường due và logic kiểm tra ngày đã có. |

## 3. Cách giao cho Antigravity cho từng bước

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Planning | Duyệt từng lệnh terminal và từng thay đổi tệp | Có xử lý ngày, phân tích tham số và lưu dữ liệu nên cần xem kế hoạch trước. |
| 2 | Fast | Duyệt từng lệnh terminal và từng thay đổi tệp | Thay đổi nhỏ, chủ yếu liên quan đến định dạng hiển thị. |
| 3 | Planning | Duyệt từng lệnh terminal và từng thay đổi tệp | Có nhiều quy tắc lọc, sắp xếp, ngày mặc định và đánh dấu quá hạn. |

## 4. Rủi ro đoán trước

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện |
|---|---|---|
| Chấp nhận ngày 2026-02-30 | JavaScript có thể tự chuẩn hóa ngày không tồn tại. | node todo.js add A --han 2026-02-30 phải báo lỗi, mã 1. |
| Làm mất tên nhiều từ | Agent có thể chỉ lấy tham số đầu tiên làm tên. | node todo.js add Gửi lịch demo --han 2026-12-20 phải lưu đủ tên. |
| Làm hỏng dữ liệu cũ | Agent có thể giả định mọi việc đều có trường due. | Chép todos_cu.json thành todos.json rồi chạy list và so với bản lưu. |
| Đánh dấu việc đến hạn hôm nay là quá hạn | Có thể nhầm phép so sánh nhỏ hơn với nhỏ hơn hoặc bằng. | Chạy due với ngày trùng hạn của việc, không được hiện quá hạn. |
| Sắp xếp sai khi hai việc cùng hạn | Agent có thể bỏ qua điều kiện sắp xếp theo ID. | Tạo hai việc cùng hạn rồi chạy due, ID nhỏ phải đứng trước. |
| Lệnh due làm thay đổi dữ liệu | Agent có thể gọi save không cần thiết. | So nội dung hoặc mã băm todos.json trước và sau khi chạy due. |
| Sửa tệp ngoài phạm vi | Agent có thể tự sửa test hoặc thêm tài liệu. | git status --short và git diff --stat chỉ được cho thấy todo.js thay đổi do agent. |
