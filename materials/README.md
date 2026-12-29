# Thư mục tài liệu lý thuyết gốc (`materials/`)

Đây là **thư mục gốc duy nhất** để bạn thả các thư mục tài liệu từng môn học (slide, PDF bài giảng, đề cương, ghi chú, đề ôn tập) phục vụ **Bước 3: Nạp lý thuyết thật** vào ứng dụng (`src/data/<MA_MON>.ts`).

> **Lưu ý:** Toàn bộ file/thư mục bạn thả vào `materials/` đã được cấu hình bỏ qua trong `.gitignore` (chỉ giữ lại `materials/README.md`), nên không làm nặng Git repo hoặc đẩy nhầm file bản quyền/PDF lớn lên remote.

---

## 1. Quy ước đặt tên thư mục từng môn

Đặt mỗi môn thành **1 thư mục con trực tiếp** bên trong `materials/`, đặt tên theo **mã môn viết hoa** `<MA_MON>` (khuyến nghị), hoặc `<MA_MON>-<ten-khong-dau>` nếu bạn muốn dễ nhận diện bằng mắt thường.

Danh sách 8 môn theo **thứ tự ngày thi tăng dần** (lớp `25CTT2`, Cơ sở Linh Trung):

| STT | Tên thư mục khuyến nghị (`<MA_MON>`) | Tên có nhãn tùy chọn (cũng được chấp nhận) | Tên môn học | Lịch thi (GMT+7) | File dữ liệu đích |
|---:|---|---|---|---|---|
| 1 | `MTH00044` | `MTH00044-xac-suat-thong-ke` | Xác suất thống kê | Thứ 2, 11/01/2027 · `07:45 – 09:45` | `src/data/MTH00044.ts` |
| 2 | `BAA00103` | `BAA00103-cnxhkh` | Chủ nghĩa xã hội khoa học | Thứ 4, 13/01/2027 · `13:30 (~60p)` | `src/data/BAA00103.ts` |
| 3 | `CSC10008` | `CSC10008-mang-may-tinh` | Mạng máy tính | Thứ 5, 14/01/2027 · `09:55 – 11:55` | `src/data/CSC10008.ts` |
| 4 | `BAA00104` | `BAA00104-lich-su-dang` | Lịch sử Đảng Cộng sản Việt Nam | Thứ 6, 15/01/2027 · `15:40 (~60p)` | `src/data/BAA00104.ts` |
| 5 | `BAA00102` | `BAA00102-ktct-mac-lenin` | Kinh tế chính trị Mác - Lênin | Thứ 7, 16/01/2027 · `07:45 (~60p)` | `src/data/BAA00102.ts` |
| 6 | `MTH00050` | `MTH00050-toan-hoc-to-hop` | Toán học tổ hợp | Thứ 2, 18/01/2027 · `09:55 – 11:55` | `src/data/MTH00050.ts` |
| 7 | `CSC10003` | `CSC10003-oop` | Phương pháp lập trình hướng đối tượng (OOP) | Thứ 2, 25/01/2027 · `13:30 – 15:30` | `src/data/CSC10003.ts` |
| 8 | `PHY00002` | `PHY00002-vat-ly-dai-cuong-2` | Vật lý đại cương 2 (Điện từ - Quang) | Thứ 3, 26/01/2027 · `07:45 – 09:15` | `src/data/PHY00002.ts` |

---

## 2. Gợi ý tổ chức file bên trong mỗi thư mục môn

Bạn có thể giữ nguyên cấu trúc sẵn có hoặc đặt tên rõ thứ tự chương để quá trình trích xuất và đối chiếu diễn ra chính xác nhất:

```text
materials/
├── README.md
├── MTH00044/
│   ├── 00-de-cuong.pdf
│   ├── 01-chuong-1-xac-suat.pdf
│   ├── 02-chuong-2-bien-ngau-nhien.pdf
│   ├── slides/
│   ├── bai-tap/
│   └── notes.md
└── CSC10008/
    ├── slides/
    ├── lab/
    └── notes.md
```

- **Quy tắc đặt tên file gợi ý:** Dùng tiền tố hai chữ số (`01-chuong-1.pdf`, `02-chuong-2.pdf`, `03-bai-tap-on.pdf`), chữ thường không dấu, nối bằng dấu gạch ngang `-`.
- **Định dạng khuyên dùng:** `.pdf`, `.md`, `.txt`, `.docx`, `.pptx`, hoặc ảnh chụp bảng/đề rõ nét (`.png`, `.jpg`).

## 3. Cách sử dụng ở Bước 3

1. Kéo/thả thư mục tài liệu của môn muốn nạp vào `materials/<MA_MON>/` (ví dụ `materials/MTH00044/`).
2. Nhắn tên mã môn (ví dụ: *"Nạp lý thuyết môn `MTH00044` từ `materials/MTH00044`"*).
3. Hệ thống sẽ đọc tài liệu gốc, chuyển hóa thành cấu trúc 4 phần chuẩn hóa (Lý thuyết cốt lõi, Bản chất & Hướng tư duy, Bài tập ví dụ, Ôn nhanh / Checklist / Flashcards) trong `src/data/<MA_MON>.ts`, tắt cờ `isSample`, bật `hasTheoryUploaded: true` và chạy kiểm định KaTeX + build.
