# Thư mục đề thi các năm trước (`past-exams/`)

Đây là nơi lưu các **đề thi cuối kỳ / giữa kỳ / đề mẫu của các năm trước** (PDF, ảnh chụp, file Word/Markdown) phân chia sẵn theo đúng **8 môn học lớp `25CTT2`** để hệ thống kết hợp cùng lý thuyết gốc trong `materials/<MA_MON>/` và sinh ra các **Đề thi thử chuẩn cấu trúc đề thật** (`src/data/mockExams/<MA_MON>.ts`).

> **Lưu ý Git:** Toàn bộ file đề bạn thả vào `past-exams/<MA_MON>/` đã được bỏ qua trong `.gitignore` (`past-exams/*/*` và giữ lại `!past-exams/*/.gitkeep` cùng `past-exams/README.md`) để không đẩy file PDF/ảnh dung lượng lớn lên repository.

---

## 1. Cấu trúc 8 thư mục môn học (đã tạo sẵn)

Sắp xếp theo **thứ tự ngày thi cuối kỳ tăng dần** (Cơ sở Linh Trung, GMT+7):

| STT | Thư mục nhận đề cũ | Tên môn học | Lịch thi (GMT+7) | File đề thi thử đích |
|---:|---|---|---|---|
| 1 | `past-exams/MTH00044/` | Xác suất thống kê | Thứ 2, 11/01/2027 · `07:45 – 09:45` | `src/data/mockExams/MTH00044.ts` |
| 2 | `past-exams/BAA00103/` | Chủ nghĩa xã hội khoa học | Thứ 4, 13/01/2027 · `13:30 (~60p)` | `src/data/mockExams/BAA00103.ts` |
| 3 | `past-exams/CSC10008/` | Mạng máy tính *(Trắc nghiệm)* | Thứ 5, 14/01/2027 · `09:55 – 11:55` | `src/data/mockExams/CSC10008.ts` |
| 4 | `past-exams/BAA00104/` | Lịch sử Đảng Cộng sản Việt Nam | Thứ 6, 15/01/2027 · `15:40 (~60p)` | `src/data/mockExams/BAA00104.ts` |
| 5 | `past-exams/BAA00102/` | Kinh tế chính trị Mác - Lênin | Thứ 7, 16/01/2027 · `07:45 (~60p)` | `src/data/mockExams/BAA00102.ts` |
| 6 | `past-exams/MTH00050/` | Toán học tổ hợp | Thứ 2, 18/01/2027 · `09:55 – 11:55` | `src/data/mockExams/MTH00050.ts` |
| 7 | `past-exams/CSC10003/` | Phương pháp lập trình hướng đối tượng (OOP) | Thứ 2, 25/01/2027 · `13:30 – 15:30` | `src/data/mockExams/CSC10003.ts` |
| 8 | `past-exams/PHY00002/` | Vật lý đại cương 2 (Điện từ - Quang) | Thứ 3, 26/01/2027 · `07:45 – 09:15` | `src/data/mockExams/PHY00002.ts` |

---

## 2. Quy ước đặt tên file đề gợi ý

Đặt tên rõ **năm học + học kỳ + loại đề** bằng chữ thường không dấu (nối bằng dấu `-`) để dễ đối chiếu và phân tích ma trận câu hỏi:

```text
past-exams/
├── README.md
├── MTH00044/
│   ├── 2022-2023-HK1-CK.pdf
│   ├── 2023-2024-HK1-CK.pdf
│   ├── 2024-2025-CK.pdf
│   └── 2024-2025-CK-dap-an.pdf
├── CSC10008/
│   ├── 2023-2024-HK1-CK.pdf
│   ├── de-mau-01.png
│   └── de-mau-02.png
└── ...
```

- **Định dạng khuyên dùng:** `.pdf`, `.png`, `.jpg`, `.jpeg`, `.md`, `.txt`, `.docx`.
- Nếu có kèm đáp án/hướng dẫn chấm của giảng viên hoặc sinh viên khóa trước, đặt cùng tiền tố và thêm hậu tố `-dap-an` (ví dụ `2023-2024-HK1-CK-dap-an.pdf`).

---

## 3. Quy trình tạo Đề thi thử sát đề thật

1. Đảm bảo đã có tài liệu lý thuyết trong `materials/<MA_MON>/` và thả các đề năm trước vào `past-exams/<MA_MON>/`.
2. Yêu cầu hệ thống tạo đề thi thử cho môn đó (ví dụ: *"Phân tích đề các năm trước trong `past-exams/MTH00044/` và tạo Đề thi thử chuẩn cho `MTH00044`"*).
3. Hệ thống sẽ:
   - Đối chiếu cấu trúc đề thật (thời gian làm bài, hình thức trắc nghiệm 1 chọn / nhiều chọn / tự luận, phân bổ điểm từng câu, dạng bài lặp lại nhiều năm) với lý thuyết gốc trong `materials/<MA_MON>/`.
   - Sinh ra `MockExam` có cờ `basedOnPastExams: true` (`isDemo: false`) trong `src/data/mockExams/<MA_MON>.ts`, gắn đầy đủ đáp án đã kiểm chứng, thang điểm tự chấm (`rubricSteps` cho tự luận), hướng tư duy 2 bước và liên kết ngược (`relatedTopicId`) về đúng topic lý thuyết để ôn lại ngay sau khi nộp bài.
