# Kiến Trúc Hệ Thống — HCMUS EndTerm Study App

## 1. Mục tiêu thiết kế

- **Local-first & Zero-backend:** Toàn bộ nội dung ôn tập được đóng gói tĩnh dưới dạng module TypeScript (`src/data/*`). Tiến độ học tập của sinh viên được lưu trực tiếp trong `localStorage` kèm tính năng xuất/nhập file JSON backup để chuyển giữa máy tính và điện thoại.
- **Academic Rendering-first:** Hỗ trợ render toán học **KaTeX**, mã nguồn có tô màu cú pháp **highlight.js** (C++, C, Python, Bash, TypeScript), và sơ đồ tư duy/trình tự/lớp **Mermaid** theo bảng màu **Everforest Dark**.
- **Mobile-first & Zero Horizontal Overflow:** Toàn bộ khối dễ tràn ngang (`$$...$$`, code block, Mermaid SVG, bảng so sánh) đều có container cuộn ngang cục bộ (`overflow-x: auto; max-width: 100%`), đảm bảo không bao giờ làm vỡ layout trên màn hình `360px–430px` (`100dvh`).

## 2. Cấu trúc thư mục

```text
├── index.html                  # Khai báo font Be Vietnam Pro & JetBrains Mono, metadata
├── vite.config.ts              # Vite + React + @tailwindcss/vite + manual chunk splitting
├── tsconfig.json               # Kế thừa tsconfig.app.json để `tsc --noEmit` kiểm tra toàn bộ src/
├── tsconfig.app.json           # Cấu hình TypeScript strict cho ứng dụng
├── tsconfig.node.json          # Cấu hình TypeScript cho vite.config.ts
├── docs/
│   └── architecture.md         # Tài liệu kiến trúc & hợp đồng dữ liệu
├── materials/
│   └── README.md               # Hướng dẫn thả tài liệu lý thuyết gốc từng môn
├── past-exams/
│   ├── README.md               # Hướng dẫn thả đề thi các năm trước (8 thư mục con theo mã môn)
│   └── <MA_MON>/.gitkeep       # Thư mục nhận đề thi cũ (PDF/ảnh) cho từng môn
└── src/
    ├── main.tsx                # Entry point, nạp katex/dist/katex.min.css và index.css
    ├── index.css               # Tailwind v4 + Everforest Dark tokens + KaTeX & hljs styles
    ├── App.tsx                 # Shell ứng dụng, điều hướng hash (#dashboard / #topic/<id> / #exams / #exam/<id>)
    ├── types/
    │   └── exam.ts             # Hợp đồng TypeScript dùng chung (Subject, Topic, MockExam, MockExamAttempt)
    ├── utils/
    │   ├── countdown.ts        # Tính đếm ngược & định dạng ngày thi an toàn múi giờ GMT+7
    │   └── storage.ts          # Đọc/ghi localStorage chống lỗi + validate JSON Export/Import (gồm mockExamAttempts)
    ├── hooks/
    │   └── useStudyStore.ts    # Hook quản lý mastery, checklist, bookmarks, notes, flashcards, mockExamAttempts
    ├── data/
    │   ├── index.ts            # Tổng hợp SUBJECTS, tra cứu nhanh & chỉ mục tìm kiếm Ctrl+K
    │   ├── schedule.ts         # Lịch thi gốc xác thực từ Google Calendar lớp 25CTT2
    │   ├── <SUBJECT_CODE>.ts   # Nội dung học thuật tách riêng từng môn (8 file độc lập)
    │   └── mockExams/          # Bộ đề thi thử (Demo & tổng hợp từ đề năm trước), code-split riêng theo môn
    └── components/
        ├── MathText.tsx        # Parser & renderer KaTeX (inline/display) + FormulaDisplay
        ├── CodeBlock.tsx       # Tô màu cú pháp highlight.js + nút sao chép
        ├── DiagramBlock.tsx    # Render Mermaid theme Everforest Dark + fallback an toàn
        ├── ContentRenderer.tsx # Render đa hình mọi ContentBlock (text/bullets/formula/code/diagram/table/callout)
        ├── Dashboard.tsx       # Lịch thi đếm ngược tự sắp xếp & tổng quan tiến độ
        ├── Sidebar.tsx         # Cây Môn → Chương → Topic (Desktop collapsible / Mobile drawer)
        ├── TopicView.tsx       # Giao diện học 4 tab + bài tập ẩn lời giải + MCQ + Flashcards
        ├── MockExamHub.tsx     # Kho đề thi thử (#exams), lọc theo môn, thống kê & lịch sử làm bài
        ├── MockExamRunner.tsx  # Phòng thi thử (#exam/<id>): đồng hồ đếm ngược, chấm MCQ tự động & thang tự chấm tự luận
        ├── SearchModal.tsx     # Tìm kiếm nhanh Ctrl+K & nút tìm kiếm trên Mobile
        └── BackupModal.tsx     # Xuất / nhập JSON backup & đặt lại tiến độ
```

## 3. Hợp đồng dữ liệu (`src/types/exam.ts`)

Mỗi môn học (`Subject`) có cấu trúc phân cấp `Subject -> Chapter[] -> Topic[]`:

- **`ExamInfo`**: Lưu `date` (`YYYY-MM-DD`) và `startTime` / `endTime` (`HH:mm`) theo múi giờ `Asia/Ho_Chi_Minh (GMT+7)`. Nếu lịch chỉ hiển thị giờ bắt đầu, `endTime` để `undefined` và dùng `estimatedDurationMin` (mặc định `60` phút) để ước lượng thời điểm kết thúc. `room` luôn để `undefined` nếu chưa có thông tin phòng thi chính thức.
- **`Topic`**:
  - `isSample?: boolean`: Cờ phân biệt dữ liệu mẫu kiểm thử khung UI (Bước 2) với dữ liệu thật nhập từ tài liệu bài giảng (Bước 3).
  - `coreTheory: ContentBlock[]`: Lý thuyết cốt lõi ngắn gọn, dễ quét.
  - `intuitionAndThinking`: Gồm `conceptIntuition` (gắn tag `[Gợi ý tư duy]`), `derivations` (biến đổi từng bước) và `patterns` (bảng nhận diện dấu hiệu đề bài → phương pháp giải).
  - `workedExamples: WorkedExample[]`: Tách riêng `problem`, `mcqOptions` (tùy chọn cho bài tập trắc nghiệm), `thinkingSteps` (Bước 1), `solutionSteps` (Bước 2) và `pitfalls` (bẫy thường gặp).
  - `quickChecklist: string[]` và `flashcards?: Flashcard[]`.
- **`MockExam` & `MockExamAttempt`**:
  - Mỗi đề thi thử (`src/data/mockExams/<MA_MON>.ts`) định nghĩa `format` (`mcq` | `written` | `mixed`), `durationMinutes`, `totalPoints`, cờ minh bạch nguồn gốc (`isDemo`, `basedOnPastExams`), danh sách `questions` hỗ trợ trắc nghiệm 1 chọn (`mcq_single`), nhiều chọn (`mcq_multi`), tự luận có thang điểm tự chấm (`written` + `rubricSteps`), và `relatedTopicId` liên kết ngược về bài học tương ứng.
  - Kết quả từng lượt thi lưu dưới dạng `MockExamAttempt[]` trong `StudyProgressStore.mockExamAttempts` (tương thích ngược với dữ liệu v1 cũ thiếu trường này, giữ tối đa 100 lượt thi gần nhất).
  - `vite.config.ts` tách chunk riêng `data-mock-<ma_mon>` và `data-mock-exams` để mở rộng cho đủ 8 môn mà không làm phình gói `index`.

## 4. Xử lý múi giờ & Lưu trữ bền vững

### Múi giờ GMT+7 (`src/utils/countdown.ts`)
- Mọi mốc giờ thi đều được parse tường minh bằng chuỗi ISO có offset `+07:00` (`YYYY-MM-DDTHH:mm:00+07:00`).
- So sánh ngày `today` và định dạng thứ tiếng Việt (`formatExamDateVi`) thực hiện bằng dịch chuyển offset `+7h` sang UTC thay vì gọi `Date.prototype.getDay()` theo giờ hệ điều hành, đảm bảo kết quả nhất quán 100% dù máy người dùng đặt múi giờ bất kỳ.
- `sortSubjectsByExam` xếp môn đang thi / sắp thi lên trên theo thứ tự `startTimestamp` tăng dần, đẩy môn đã thi (`completed`) xuống cuối theo `startTimestamp` giảm dần.

### Local-first Storage (`src/utils/storage.ts` & `src/hooks/useStudyStore.ts`)
- Key lưu trữ: `hcmus_endterm_study_store_v1`, schema có `version: 1`.
- `loadStudyStore()` tự phục hồi khi `localStorage` bị tắt, trống, JSON hỏng hoặc sai kiểu dữ liệu mà không bao giờ ném ngoại lệ làm trắng trang.
- `saveStudyStore()` bọc `try/catch` xử lý cả `QuotaExceededError` và báo lỗi thân thiện lên UI.
- `parseImportedStudyStore()` kiểm tra nghiêm ngặt mọi trường (`version`, `mastery`, `checklist`, `bookmarks`, `notes`, `knownFlashcards`, `updatedAt`) trước khi ghi đè tiến độ hiện tại.
- Đồng bộ tự động nhiều tab bằng sự kiện `window` `storage`.

## 5. Quy trình nạp lý thuyết thật (Bước 3)

Khi có tài liệu bài giảng từng môn, chỉ cần cập nhật đúng file `src/data/<MÃ_MÔN>.ts`:
1. Chuyển `hasTheoryUploaded: true` trên đối tượng `Subject`.
2. Thay/bổ sung các `Chapter` và `Topic` với `isSample: false` (hoặc bỏ cờ `isSample`).
3. Chạy `npm run typecheck && npm run build` và kiểm tra render KaTeX cho toàn bộ công thức mới.
