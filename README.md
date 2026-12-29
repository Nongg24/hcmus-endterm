# HCMUS 25CTT2 — Ứng Dụng Ôn Thi Cuối Kỳ (Local-First)

Ứng dụng web ôn thi cuối kỳ tối giản, chạy hoàn toàn tại trình duyệt (**Local-first**, không cần backend/database) thiết kế theo tông màu **Everforest Dark** dịu mắt, tối ưu đọc công thức Toán/Lý (**KaTeX**), mã nguồn (**highlight.js**), sơ đồ (**Mermaid**), bài tập ẩn lời giải từng bước và **Flashcards** cho cả Desktop & Mobile (`360px–430px`).

## Tính năng chính

- **Dashboard lịch thi đếm ngược thông minh (GMT+7 / Asia/Ho_Chi_Minh):** Tự động sắp xếp môn thi sắp tới lên đầu, đánh dấu trạng thái `Đang thi` / `Hôm nay` / `Sắp tới` / `Đã thi` an toàn múi giờ.
- **4 phần chuẩn hóa cho mỗi Topic:**
  1. *Lý thuyết cốt lõi* (cheat sheet, công thức KaTeX, điều kiện áp dụng, code, sơ đồ, bảng)
  2. *Bản chất & Hướng tư duy* (`[Gợi ý tư duy]`, chứng minh từng bước, bảng nhận diện dạng bài)
  3. *Bài tập ví dụ* (ẩn lời giải mặc định, tách rõ Bước 1: Hướng tư duy & Bước 2: Lời giải chi tiết + Bẫy thường gặp)
  4. *Ôn nhanh & Checklist* (trạng thái `Chưa học` / `Đang ôn` / `Vững`, checklist ôn tập, Flashcards lật thẻ, ghi chú cá nhân)
- **Tìm kiếm nhanh (`Ctrl+K` / nút Search trên mobile)** trên toàn bộ môn học, công thức, từ khóa, dạng bài và ví dụ.
- **Chế độ tập trung (Focus Mode)** ẩn sidebar giúp học toàn màn hình.
- **Lưu trữ cục bộ an toàn (`localStorage`) + Backup Export/Import JSON** có kiểm tra cấu trúc chặt chẽ.

## Khởi chạy cục bộ

```bash
npm install
npm run dev
```

Kiểm tra TypeScript và build bản production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Kiến trúc & Dữ liệu

Xem chi tiết kiến trúc thư mục, schema dữ liệu và hướng dẫn thêm tài liệu lý thuyết từng môn tại [`docs/architecture.md`](./docs/architecture.md).
