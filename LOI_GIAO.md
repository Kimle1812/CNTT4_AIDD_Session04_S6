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
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```

## Bước 3

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
