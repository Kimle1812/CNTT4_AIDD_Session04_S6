# Tổng kết

Họ tên: Nguyễn Thị Kim Lệ
Lớp: CNTT04

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 0 agent riêng | 0 | Không áp dụng | 10/10 | Không |
| 2 | 0 agent riêng | 0 | Không áp dụng; lần kiểm tra đầu 12/14 | 14/14 | `NHAT_KY.md` (ghi nhật ký theo yêu cầu) |
| 3 | 0 agent riêng | 0 | Không áp dụng | 20/20 | `LOI_GIAO.md`, `NHAT_KY.md` (khung giao việc và nhật ký theo yêu cầu) |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Ngày nhuận 29/2/2028 | `node todo.js add "Kiểm tra năm nhuận" --han 2028-02-29` | Trong thư mục tạm: mã 0, in `Đã thêm #4: Kiểm tra năm nhuận (hạn 2028-02-29)`, lưu đúng `due`. | Giữ — ngày nhuận hợp lệ được chấp nhận. |
| Ngày 29/2/2027 không nhuận | `node todo.js add "Kiểm tra ngày sai" --han 2027-02-29` | Mã 1, stderr một dòng `Ngày không tồn tại: "2027-02-29".`; hash `todos.json` không đổi. | Giữ — ngày không tồn tại bị từ chối, không sửa dữ liệu. |
| Thiếu tên việc có hạn | `node todo.js add --han 2026-12-20` | Mã 1, stderr một dòng `Tên việc không được rỗng.`; hash `todos.json` không đổi. | Giữ — kiểm tra tên sau khi tách `--han` hoạt động đúng. |
| Tháng bằng 00 | `node todo.js add "Kiểm tra tháng" --han 2026-00-15` | Mã 1, stderr một dòng `Ngày không tồn tại: "2026-00-15".`; hash `todos.json` không đổi. | Giữ — tháng ngoài lịch bị từ chối. |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Chấp nhận ngày không tồn tại `2026-02-30`. | Không | `node kiem_tra.js 1`: ca ngày không hợp lệ đạt; lệnh trả mã 1 và giữ dữ liệu. |
| Mất phần còn lại của tên nhiều từ khi có `--han`. | Không | `node kiem_tra.js 1`: ca `Gửi lịch demo` đạt và tên được lưu đủ. |
| Làm hỏng dữ liệu cũ không có `due`. | Không | `node kiem_tra.js 2`: dữ liệu mẫu cũ được đọc và hiển thị đúng. |
| Đánh dấu hạn bằng ngày chọn là quá hạn. | Không | `node kiem_tra.js 3` và thử `due 2026-12-20`: chỉ hạn nhỏ hơn ngày chọn có nhãn quá hạn. |
| Sắp xếp sai khi có nhiều việc cùng hạn. | Không | `node kiem_tra.js 3` và chạy thật: việc cùng hạn được xếp theo ID tăng dần. |
| Lệnh `due` làm thay đổi `todos.json`. | Không | Ca chỉ đọc trong `node kiem_tra.js 3` đạt; so SHA-256 trước/sau chạy thật cho kết quả giống nhau. |
| Sửa tệp ngoài phạm vi. | Không có sửa ngoài phạm vi không được yêu cầu | `git status --short`: các thay đổi tài liệu là nhật ký/tổng kết theo yêu cầu; không có sửa `kiem_tra.js` hoặc `todos.json`. |

Rủi ro không đoán trước: khi bắt đầu bước 2, `list` vẫn chưa hiện trường `due`; lần chạy đầu `node kiem_tra.js 2` chỉ đạt 12/14 do hai ca hiển thị hạn thất bại. Đã bổ sung hiển thị hạn và kiểm tra lại đạt 14/14.

## 4. Một lần "đã xong" nhưng chưa đúng

Kể một lần agent báo xong (hoặc bạn tưởng đã xong) mà kiểm ra chưa đúng hoặc làm thừa: bạn thấy qua nguồn nào (bộ kiểm tra, diff hay chạy thật), và nếu chỉ đọc lời agent thì có phát hiện không.

Ở bước 2, ban đầu tôi cho rằng dữ liệu có `due` sau bước 1 đã sẵn sàng để `list` dùng. Bộ kiểm tra `node kiem_tra.js 2` cho thấy chỉ đạt 12/14: cả việc chưa xong lẫn đã xong đều chưa hiện hạn. Đây là bằng chứng từ bộ kiểm tra; chỉ đọc kết quả 10/10 của bước 1 sẽ không phát hiện thiếu sót ở `list`. Sau khi sửa, kiểm tra đạt 14/14.

## 5. Nếu làm lại

Viết 3 điều bạn sẽ đổi (ở khung, ở cách chia bước, hoặc ở cách kiểm), mỗi điều một câu và nêu lý do dựa trên điều bạn thấy khi làm.

1. Chạy bộ kiểm tra tích lũy trước khi tuyên bố xong mỗi bước, vì lượt đầu bước 2 phát hiện hai ca `list` còn thiếu dù bước 1 đã đạt 10/10.
2. Thực hiện lệnh thử trên thư mục dữ liệu tạm và so hash trước/sau, để kiểm chứng hành vi mà không làm thay đổi dữ liệu thật.
3. Kiểm tra sự tồn tại của bản lưu trước khi ghi kết quả đối chiếu; các tệp bản lưu B3 không có nên cần ghi rõ giới hạn thay vì giả định đã so sánh.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
ba51c9a Bước 3: lệnh due
ce0e4e1 Yêu cầu bước 2
3d12e30 Bước 1: add có hạn
3b569ae Yêu cầu bước 1
4f33274 Thiết kế: hạn của việc
eb9925a first commit

20/20 tình huống đạt.
```
