# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: ...
- Lớp: ...
- Ngày làm: ...

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Planning, duyệt từng lệnh và từng thay đổi tệp.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | .../10 đạt |
| Diff | `git status --short`, `git diff --stat` | ... |
| Chạy thật | `node todo.js add "Nộp báo cáo" --han 2026-12-20` | ... |
| Chạy thật | `node todo.js add A --han 2026-02-30` | ... |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | ... |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Xử lý tham số --han | ... | ... |
| Kiểm tra ngày hợp lệ | ... | ... |
| Bảo toàn dữ liệu cũ | ... | ... |

Số lượt gửi cho agent: ...
Số lần quay lui: ...
Bộ kiểm tra ngay khi agent báo xong: .../10
Sau khi xử lý: .../10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Fast; người dùng yêu cầu hoàn tất bước 2 trực tiếp, không yêu cầu duyệt riêng trước từng lệnh hoặc thay đổi.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra ban đầu | `node kiem_tra.js 2` | 12/14 đạt; hai lỗi là list chưa hiện hạn cho việc chưa xong và đã xong. |
| Bộ kiểm tra sau thay đổi | `node kiem_tra.js 2` | 14/14 tình huống đạt. |
| Diff | `git status --short`; `git diff --stat -- todo.js` | `M todo.js`; 1 tệp, 2 dòng thêm, 1 dòng xóa. |
| Chạy thật trong thư mục tạm | `node todo.js add A --han 2026-12-20`; `node todo.js add B`; `node todo.js done 1`; `node todo.js list` | In `#1 [x] A (hạn 2026-12-20)` và `#2 [ ] B`; SHA-256 của `todos.json` trước và sau `list` giống nhau. |
| Dữ liệu cũ | Chép `mau_du_lieu/todos_cu.json` vào thư mục tạm rồi chạy `node todo.js list` | Ba dòng trùng nội dung `../ban_luu_b2.txt`; `ban_sau_b2.txt` không có nên không thể chạy phép so sánh no-index được ghi trong mẫu. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| List chưa hiện hạn cho việc có trường `due` (hai ca lỗi ở lượt kiểm tra ban đầu). | Sửa | Bổ sung hậu tố `(hạn <ngày>)` khi trường `due` tồn tại; kiểm tra sau sửa đạt 14/14. |
| Việc không có hạn và dữ liệu cũ không có `due`. | Giữ | Không thêm hậu tố khi thiếu trường; nhóm kiểm tra xác nhận dữ liệu cũ vẫn hiển thị đúng. |
| ID, trạng thái, thứ tự và dữ liệu khi chạy `list`; trường hạn sau lệnh `done`. | Giữ | Kết quả chạy thật và bộ kiểm tra xác nhận trạng thái/thứ tự không đổi, `done` vẫn giữ `due`, và `list` không ghi dữ liệu. |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: Không áp dụng (không giao agent riêng) | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Planning theo hướng dẫn chặng; người dùng giao trực tiếp, không giao agent riêng và yêu cầu không commit.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra tích lũy | `node kiem_tra.js 3` | 20/20 tình huống đạt (gồm các bước 1, 2 và 3). |
| Kiểm tra khung | `node kiem_khung.js LOI_GIAO.md 3 6 3` | 12/12 mục hình thức đạt; khung bước 3 có 6 tiêu chí. |
| Diff | `git status --short`; `git diff --stat -- todo.js LOI_GIAO.md` | Chỉ các tệp trong phạm vi được sửa: `todo.js`, `LOI_GIAO.md`, `NHAT_KY.md`; phần mã và khung có 64 dòng thêm, 12 dòng xóa. Không commit. |
| Chạy thật trong thư mục tạm | Thêm 5 việc có hạn, `node todo.js done 8`, `node todo.js due 2026-12-20` | In đúng `#4`, `#6`, `#5`; hai hạn 2026-12-18 được đánh dấu quá hạn, hạn 2026-12-20 không bị đánh dấu. |
| Lỗi, không có kết quả và tính chỉ đọc | `node todo.js due 2026-12-01`; `node todo.js due 2026-02-30`; `node todo.js due abc`; so SHA-256 trước/sau lệnh due | Không có việc phù hợp in `Không có việc đến hạn.` và mã 0; hai ngày sai mỗi lệnh một dòng lỗi, mã 1; SHA-256 trước/sau giống nhau. |
| Thử phá ngoài bộ kiểm tra | `add --han` với 2028-02-29, 2027-02-29, không có tên, và 2026-00-15; chạy bằng `spawnSync` trên bản sao tạm | Năm nhuận được nhận (mã 0); ba trường hợp lỗi mỗi trường hợp stderr đúng một dòng, mã 1, và dữ liệu giữ nguyên. |
| Bản lưu | Kiểm tra `../ban_luu_b3.txt` và `../ban_sau_b3.txt` | Không có hai tệp bản lưu này nên không chạy được phép so sánh no-index. Không tạo bản lưu mới; dữ liệu thật không bị thay đổi. |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Chưa có lệnh `due`; cần lọc, sắp xếp và phân biệt quá hạn với đến hạn. | Sửa | Thêm lệnh đọc dữ liệu, lọc việc chưa xong có hạn không lớn hơn ngày chọn, sắp xếp theo hạn rồi ID; chỉ đánh dấu quá hạn khi hạn nhỏ hơn ngày chọn. Bộ kiểm tra đạt 20/20. |
| Kiểm tra ngày và ngày mặc định địa phương. | Giữ | Dùng chung hàm kiểm tra định dạng/ngày lịch cho `add` và `due`; ngày mặc định lấy theo giờ địa phương. Các ca ngày sai và ngày hôm nay trong bộ kiểm tra đều đạt. |
| Tính chỉ đọc và các chức năng `add`, `list`, `done` đã có. | Giữ | Kiểm tra tích lũy đạt 20/20; chạy thật xác nhận hash dữ liệu không đổi sau `due`. |

Số lượt gửi cho agent: 0 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: Không áp dụng (không giao agent riêng) | Sau khi xử lý: 20/20
