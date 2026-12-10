# Lời giao cho từng bước

Họ tên: ...
Lớp: ...

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1


```text
Mục tiêu: Bổ sung khả năng thêm công việc có hạn bằng lệnh add <tên việc> --han <YYYY-MM-DD>.

Bối cảnh: App Todo hiện có add, list, done trong todo.js và lưu dữ liệu tại todos.json. Đọc HOP_DONG.md, HOP_DONG_V2.md và nhóm kiểm tra bước 1 trong kiem_tra.js. Đây là bước đầu tiên trong ba bước triển khai tính năng hạn của việc.

Ràng buộc:
- Chỉ sửa todo.js, không sửa bộ kiểm tra và không thêm tệp.
- Không cài thêm thư viện npm.
- --han và giá trị ngày phải nằm cuối lệnh.
- Tên việc là toàn bộ phần đứng trước --han, hỗ trợ nhiều từ không cần dấu nháy.
- Kiểm tra cả định dạng YYYY-MM-DD và ngày thực sự tồn tại trên lịch.
- Khi thành công, lưu trường due và in đúng mẫu hợp đồng.
- Việc không có hạn không được thêm trường due.
- Khi lỗi, in một dòng lý do ra stderr, mã thoát 1, không thay đổi dữ liệu.
- Giữ nguyên list và done; chưa triển khai lệnh due.
- Xin duyệt trước khi chạy lệnh hoặc sửa tệp. Không tự commit Git.

Tiêu chí hoàn thành:
- Chạy `node todo.js add "Nộp báo cáo" --han 2026-12-20`: in Đã thêm #<số>: Nộp báo cáo (hạn 2026-12-20), mã 0 và lưu due đúng ngày.
- Chạy `node todo.js add Gửi lịch demo --han 2026-12-21`: lưu đủ tên Gửi lịch demo và hạn 2026-12-21.
- Chạy `node todo.js add "Việc không hạn"`: in đúng mẫu cũ và không thêm trường due.
- Chạy `node todo.js add A --han 20-12-2026`: báo một dòng lỗi định dạng, mã 1, dữ liệu không đổi.
- Chạy `node todo.js add A --han 2026-02-30`: báo một dòng lỗi ngày không tồn tại, mã 1, dữ liệu không đổi.
- Chạy `node todo.js add A --han`: báo một dòng lỗi thiếu ngày, mã 1, dữ liệu không đổi.
```


## Bước 2


```text
Mục tiêu: Cập nhật lệnh list để hiển thị hạn của công việc nếu công việc có trường due.

Bối cảnh: Bước 1 đã bổ sung add có --han, kiểm tra ngày và lưu trường due trong todos.json. Các việc không có hạn và dữ liệu cũ không có trường due. Đọc HOP_DONG_V2.md và nhóm kiểm tra bước 2 trong kiem_tra.js.

Ràng buộc:
- Chỉ sửa todo.js, không sửa bộ kiểm tra hoặc thêm tệp.
- Việc có hạn phải hiện thêm (hạn YYYY-MM-DD) sau tên.
- Việc không có hạn phải hiển thị y nguyên như bản cũ.
- Giữ nguyên ID, tên, trạng thái và thứ tự hiển thị.
- Việc đã hoàn thành vẫn phải hiện hạn nếu có.
- Lệnh done không được làm mất trường due.
- Không thay đổi cấu trúc dữ liệu và không ghi dữ liệu khi list.
- Không triển khai lệnh due ở bước này.
- Giữ nguyên kết quả bước 1, không tự commit Git.

Tiêu chí hoàn thành:
- Chạy `node todo.js add A --han 2026-12-20` rồi `node todo.js list`: việc A hiện thêm (hạn 2026-12-20).
- Chạy `node todo.js add B` rồi `node todo.js list`: việc B không có phần hiển thị hạn.
- Trên dữ liệu trống, chạy `node todo.js add A --han 2026-12-20`, `node todo.js done 1` và `node todo.js list`: hiện #1 [x] A (hạn 2026-12-20), trường due vẫn được giữ.
- Chép dữ liệu mẫu cũ vào todos.json rồi chạy `node todo.js list`: ba dòng công việc giống hoàn toàn bản lưu trước khi giao agent.
```


## Bước 3

```text
Mục tiêu: Bổ sung lệnh due [<ngày>] để xem các công việc chưa hoàn thành có hạn đến hoặc quá ngày được chọn.

Bối cảnh: Bước 1 đã bổ sung add có hạn, kiểm tra ngày và lưu trường due. Bước 2 đã bổ sung list hiển thị hạn và giữ tương thích dữ liệu cũ. Đọc HOP_DONG_V2.md và nhóm kiểm tra bước 3 trong kiem_tra.js.

Ràng buộc:
- Chỉ sửa todo.js, không sửa bộ kiểm tra hoặc thêm tệp.
- Tái sử dụng logic kiểm tra ngày đã triển khai ở bước 1 nếu phù hợp.
- Ngày phải đúng định dạng YYYY-MM-DD và tồn tại trên lịch.
- Nếu không truyền ngày, sử dụng ngày hôm nay theo giờ địa phương của máy.
- Chỉ lấy việc chưa hoàn thành, có hạn và hạn nhỏ hơn hoặc bằng ngày được chọn.
- Sắp xếp theo hạn tăng dần; nếu cùng hạn thì ID nhỏ đứng trước.
- Việc có hạn nhỏ hơn ngày được chọn phải thêm ", quá hạn" trước dấu đóng ngoặc.
- Việc có hạn bằng ngày được chọn không được đánh dấu quá hạn.
- Không có việc phù hợp thì in Không có việc đến hạn. và thoát mã 0.
- Ngày không hợp lệ phải báo một dòng lý do và thoát mã 1.
- Lệnh due chỉ đọc, không được thay đổi todos.json.
- Giữ nguyên các chức năng đã triển khai, không tự commit Git.

Tiêu chí hoàn thành:
- Chạy `node todo.js due 2026-12-20` trên dữ liệu có hạn 2026-12-18, 2026-12-20 và 2026-12-30: chỉ hiện hai việc đầu, việc hạn 18 được đánh dấu quá hạn.
- Chạy `node todo.js due 2026-12-31` trên dữ liệu có việc cùng hạn, việc đã xong và việc không hạn: sắp xếp theo hạn rồi ID, loại việc đã xong và việc không hạn.
- Chạy `node todo.js due 2026-12-01` khi không có việc phù hợp: in Không có việc đến hạn. và thoát mã 0.
- Chạy `node todo.js due` không có tham số: dùng ngày hôm nay theo giờ địa phương và không đánh dấu quá hạn cho việc có hạn đúng hôm nay.
- Chạy `node todo.js due 2026-02-30` và `node todo.js due abc`: mỗi lệnh báo một dòng lý do và thoát mã 1.
- Chạy `node todo.js due 2026-12-31` rồi so nội dung todos.json trước và sau: dữ liệu phải giống hoàn toàn.
```
