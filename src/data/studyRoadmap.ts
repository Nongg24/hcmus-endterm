import type { RoadmapDay, RoadmapPhase } from '../types/exam';

export const ROADMAP_STUDY_SUBJECT_CODES: string[] = [
  'MTH00044',
  'CSC10008',
  'MTH00050',
  'CSC10003',
  'PHY00002',
];

export const ROADMAP_EXCLUDED_POLITICS_CODES: string[] = [
  'BAA00103',
  'BAA00104',
  'BAA00102',
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    title: 'Giai đoạn 1: Dứt điểm Xác suất Thống kê & Rải nền 4 môn còn lại',
    shortLabel: 'GĐ 1 · XSTK',
    dateRange: '31/12 – 10/01',
    focusSummary:
      'Trục chính MTH00044 (65–85%): phủ toàn bộ Ch.1–Ch.8 + bấm giờ luyện đề thật 2023–2026 & 2 đề tổng hợp 25CTT2. Trục song song rải nền sớm CSC10008 (Ch.1–5), PHY00002 (Ch.3), MTH00050 (Tuần 7) & CSC10003 (P1).',
    accent: 'green',
  },
  {
    id: 'phase-2',
    title: 'Giai đoạn 2: Tăng tốc Mạng máy tính (5 bộ đề chuẩn 80 câu)',
    shortLabel: 'GĐ 2 · MMT',
    dateRange: '11/01 – 13/01',
    focusSummary:
      'Trục chính CSC10008 (75–100%): ôn cấp tốc 15 phút + bấm giờ trọn bộ 5 đề luyện chuẩn 80 câu / 90 phút theo cấu trúc Ques.pdf. Trục song song rải nhẹ MTH00050 Tuần 8 (Cây & DFS/BFS).',
    accent: 'aqua',
  },
  {
    id: 'phase-3',
    title: 'Giai đoạn 3: Chốt Toán học Tổ hợp & Dựng khung OOP + VLĐC 2',
    shortLabel: 'GĐ 3 · THTH',
    dateRange: '14/01 – 17/01',
    focusSummary:
      'Trục chính MTH00050 (65–90%): tổng ôn Đếm/Bù trừ/Truy hồi, Tuần 7–9 (Mạng & Luồng Ford–Fulkerson) và bấm giờ 120 phút đề chuẩn cấu trúc. Trục song song kéo đều CSC10003 (P2–P3) và PHY00002 Ch.4 + viết Tờ A4 #1.',
    accent: 'purple',
  },
  {
    id: 'phase-4',
    title: 'Giai đoạn 4: Về đích OOP (C++) & Vật lý đại cương 2 (Ch.3–6)',
    shortLabel: 'GĐ 4 · OOP & VLĐC 2',
    dateRange: '18/01 – 26/01',
    focusSummary:
      'Trục chính CSC10003 (65–85%): chuẩn đề 100 phút không tài liệu 3 câu (4đ UML + 2đ Lý thuyết + 4đ C++), phủ Đa hình, Exception, 5 Mẫu GoF & luyện trọn 5 đề (CQ2021, CQ2022 & 3 đề chuẩn 2026) đến 25/01. Trục song song chốt gọn PHY00002 Ch.5–6, hoàn thiện 2 tờ A4 viết tay & bấm giờ đề thật 2024–2026.',
    accent: 'orange',
  },
];

export const STUDY_ROADMAP_DAYS: RoadmapDay[] = [
  // =========================================================================
  // PHASE 1: 31/12/2026 – 10/01/2027 (Trục chính MTH00044)
  // =========================================================================
  {
    date: '2026-12-31',
    weekdayLabel: 'T5',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2026-12-31-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Ch.1: Đại cương Xác suất, Công thức Đầy đủ & Bayes',
        detail:
          'Ôn biến cố, phép toán xác suất, xác suất có điều kiện, hệ đầy đủ biến cố và sơ đồ cây Bayes; làm nhanh các ví dụ gốc trong chương.',
        weightHint: '70%',
        links: [
          { label: 'XSTK Ch.1 · Biến cố', kind: 'topic', targetId: 'MTH00044-c1-t1' },
          { label: 'XSTK Ch.1 · Đầy đủ & Bayes', kind: 'topic', targetId: 'MTH00044-c1-t4' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2026-12-31-s1',
        track: 'parallel',
        subjectCode: 'CSC10008',
        title: 'Ch.1: Tổng quan, 4 nguồn độ trễ, Mất gói, OSI/TCP-IP & CD/BD',
        detail:
          'Nắm Circuit vs Packet Switching, 4 thành phần độ trễ, lưu lượng hàng đợi, đóng gói 7 tầng và đếm Collision/Broadcast Domain.',
        weightHint: '30%',
        links: [
          { label: 'MMT Ch.1 · Tổng quan', kind: 'topic', targetId: 'CSC10008-c1-t1' },
          { label: 'MMT Ch.1 · 4 Độ trễ', kind: 'topic', targetId: 'CSC10008-c1-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-01',
    weekdayLabel: 'T6',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-01-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: String.raw`Ch.2 (P1): Biến ngẫu nhiên rời rạc & liên tục, $E[X], V[X]$`,
        detail: String.raw`Phân biệt PMF/PDF/CDF, luyện tích phân tìm hằng số chuẩn hóa $c$, tính nhanh kỳ vọng $E[X]$, phương sai $V[X]$ và trung vị.`,
        weightHint: '70%',
        links: [
          { label: 'XSTK Ch.2 · BNN rời rạc', kind: 'topic', targetId: 'MTH00044-c2-t1' },
          { label: 'XSTK Ch.2 · PDF & CDF', kind: 'topic', targetId: 'MTH00044-c2-t2' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-01-s1',
        track: 'parallel',
        subjectCode: 'CSC10008',
        title: 'Ch.2 (P1): Client–Server/P2P, HTTP GET/Cache/Cookies, Mail & FTP',
        detail:
          'So sánh thời gian phân phối CS vs P2P, HTTP Non-persistent/Persistent, Conditional GET, Cookie bảo mật, SMTP/POP3/IMAP và FTP 2 kết nối.',
        weightHint: '30%',
        links: [
          { label: 'MMT Ch.2 · Kiến trúc & Socket', kind: 'topic', targetId: 'CSC10008-c2-t1' },
          { label: 'MMT Ch.2 · HTTP & Cookies', kind: 'topic', targetId: 'CSC10008-c2-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-02',
    weekdayLabel: 'T7',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-02-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Ch.2 (P2): Các phân phối thường dùng & Kỹ năng tra bảng p.90–91',
        detail:
          'Thuộc tham số Nhị thức, Poisson, Đều, Mũ, Chuẩn, xấp xỉ CLT và thực hành thành thạo quy đổi đuôi trái trên Bảng Trang 90–91 HCMUS.',
        weightHint: '70%',
        links: [
          { label: 'XSTK Ch.2 · Rời rạc', kind: 'topic', targetId: 'MTH00044-c2-t4' },
          { label: 'Bảng tra p.90–91 HCMUS', kind: 'topic', targetId: 'MTH00044-review-t4' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-02-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Ch.3: Lý thuyết Từ trường tĩnh (Biot–Savart, Gauss, Ampère, Lorentz)',
        detail:
          'Nắm quy tắc bàn tay phải, cảm ứng từ dây thẳng/cung tròn/solenoid/toroid, định lý Gauss từ, lưu số Ampère và lực Ampère–Lorentz.',
        weightHint: '30%',
        links: [
          { label: 'VLĐC 2 Ch.3 · Biot–Savart', kind: 'topic', targetId: 'PHY00002-c3-t1' },
          { label: 'VLĐC 2 Ch.3 · Lực Ampère–Lorentz', kind: 'topic', targetId: 'PHY00002-c3-t4' },
        ],
      },
    ],
  },
  {
    date: '2027-01-03',
    weekdayLabel: 'CN',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-03-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Ch.4 & Ch.5: Mẫu ngẫu nhiên & Ước lượng khoảng tin cậy',
        detail: String.raw`Ôn phân phối mẫu ($\bar{X}$, $S^2$, $\chi^2$, Student-$t$), KTC kỳ vọng (biết/chưa biết $\sigma^2$), KTC tỷ lệ $p$ và bài toán tìm cỡ mẫu $n$.`,
        weightHint: '70%',
        links: [
          { label: 'XSTK Ch.4 · Thống kê mô tả', kind: 'topic', targetId: 'MTH00044-c4-t1' },
          { label: 'XSTK Ch.5 · Ước lượng KTC', kind: 'topic', targetId: 'MTH00044-c5-t1' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-03-s1',
        track: 'parallel',
        subjectCode: 'CSC10008',
        title: 'Ch.2 (P2): DNS đệ quy/lặp, DHCP DORA, Firewall & Proxy',
        detail:
          'Phân biệt DNS Iterative vs Recursive, bản ghi A/NS/CNAME/MX, quy trình DHCP 4 bước (UDP 67/68), Firewall L3/L4 vs L7 và Transparent Proxy.',
        weightHint: '30%',
        links: [
          { label: 'MMT Ch.2 · DNS & DHCP', kind: 'topic', targetId: 'CSC10008-c2-t4' },
          { label: 'MMT Ch.2 · Proxy & Firewall', kind: 'topic', targetId: 'CSC10008-c2-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-04',
    weekdayLabel: 'T2',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-04-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Ch.7: Kiểm định giả thuyết (1 mẫu, 2 mẫu độc lập/ghép cặp, tỷ lệ)',
        detail: String.raw`Thành thạo quy trình 5 bước, đặt đúng $H_0/H_1$, phân biệt kiểm định $Z$, $t$, $F$, Paired $t$-test, tỷ lệ và kiểm định $\chi^2$ độc lập/phân phối.`,
        weightHint: '70%',
        links: [
          { label: 'XSTK Ch.7 · Nền tảng KĐ', kind: 'topic', targetId: 'MTH00044-c7-t1' },
          { label: 'XSTK Ch.7 · 2 mẫu & F-test', kind: 'topic', targetId: 'MTH00044-c7-t3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-04-s1',
        track: 'parallel',
        subjectCode: 'MTH00050',
        title: String.raw`Tuần 7: Ma trận kề, Đếm walk $M^k$, Euler/Hamilton & Định lý Ore`,
        detail: String.raw`Nắm biểu diễn đồ thị bằng ma trận kề, dùng lũy thừa $M^k$ đếm số đường đi độ dài $k$, dấu hiệu Euler/Hamilton và điều kiện đủ Định lý Ore.`,
        weightHint: '30%',
        links: [
          { label: 'THTH Tuần 7 · Ma trận kề', kind: 'topic', targetId: 'MTH00050-w7-t1' },
          { label: 'THTH Tuần 7 · Euler/Hamilton & Ore', kind: 'topic', targetId: 'MTH00050-w7-t3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-05',
    weekdayLabel: 'T3',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-05-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Ch.8 & Ôn tập: Hồi quy tuyến tính, Tương quan & Sơ đồ công thức',
        detail: String.raw`Nắm OLS ($\hat{\beta}_0, \hat{\beta}_1$), phân rã $SST=SSR+SSE$, $R^2$, $r_{XY}$, KTC/Khoảng dự đoán, kiểm định $\beta_0, \beta_1, \rho$ (lưu ý bẫy Slide 41: $1/n$!).`,
        weightHint: '70%',
        links: [
          { label: 'XSTK Ch.8 · Hồi quy OLS', kind: 'topic', targetId: 'MTH00044-c8-t1' },
          { label: 'XSTK · Tổng hợp công thức A', kind: 'topic', targetId: 'MTH00044-review-t1' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-05-s1',
        track: 'parallel',
        subjectCode: 'CSC10008',
        title: 'Ch.3: Địa chỉ tiến trình/Socket, UDP Checksum, RDT/GBN/SR, TCP & QUIC',
        detail:
          'Luyện tính UDP Checksum 1-bù, so sánh cửa sổ GBN vs SR, theo dõi Seq/Ack, EWMA RTT, Slow Start/AIMD (Tahoe vs Reno) và QUIC.',
        weightHint: '30%',
        links: [
          { label: 'MMT Ch.3 · Mux/Demux & UDP', kind: 'topic', targetId: 'CSC10008-c3-t1' },
          { label: 'MMT Ch.3 · TCP & RTT', kind: 'topic', targetId: 'CSC10008-c3-t3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-06',
    weekdayLabel: 'T4',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-06-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Bấm giờ làm 2 đề thật 2025–2026 & Tự chấm theo Rubric',
        detail:
          'Làm nghiêm túc Đề CK1 2025–2026 Ca 1 và Ca 2 (trình bày ra giấy đủ bước, dùng bảng tra p.90–91), sau đó tự chấm rubric để ghi nhận điểm rơi.',
        weightHint: '75%',
        links: [
          { label: 'Đề XSTK 25–26 Ca 1', kind: 'exam', targetId: 'mock-MTH00044-2025-2026-ca1' },
          { label: 'Đề XSTK 25–26 Ca 2', kind: 'exam', targetId: 'mock-MTH00044-2025-2026-ca2' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-06-s1',
        track: 'parallel',
        subjectCode: 'CSC10003',
        title: 'OOP (P1): Class/Object, Đóng gói, Vòng đời Đối tượng & const/static',
        detail:
          'Khởi động sớm nền tảng C++ OOP: quy tắc Hộp đen, phạm vi truy cập private/protected/public, Member Initializer List, Constructor/Destructor và chuẩn viết mã.',
        weightHint: '25%',
        links: [
          { label: 'OOP Ch.1 · Đóng gói & Hộp đen', kind: 'topic', targetId: 'CSC10003-c1-t1' },
          { label: 'OOP Ch.1 · Vòng đời Đối tượng', kind: 'topic', targetId: 'CSC10003-c1-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-07',
    weekdayLabel: 'T5',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-07-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Bấm giờ làm 2 đề thật 2023–2025 & Vá các lỗi hay mất điểm',
        detail:
          'Giải Đề CK1 2024–2025 Ca 1 kèm 1 đề 2023–2024 trong kho đề XSTK; tổng hợp các lỗi bấm máy, nhầm 1 phía/2 phía hoặc tra nhầm cột bảng Student.',
        weightHint: '70%',
        links: [
          { label: 'Đề XSTK 24–25 Ca 1', kind: 'exam', targetId: 'mock-MTH00044-2024-2025-ca1' },
          { label: 'Kho 24 đề XSTK', kind: 'exams_filter', targetId: 'MTH00044' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-07-s1',
        track: 'parallel',
        subjectCode: 'CSC10008',
        title: 'Ch.4 (Slide TV): Phân mảnh IPv4, Subnet/VLSM, LPM, NAT & IPv6',
        detail:
          'Luyện phân mảnh IPv4 (bội của 8!), chia mạng con VLSM, Longest Prefix Match, NAT 4-tuple và quy tắc rút gọn IPv6 — bỏ hoàn toàn Dijkstra/Bellman-Ford/SDN theo Ques.pdf.',
        weightHint: '30%',
        links: [
          { label: 'MMT Ch.4 · Phân mảnh IPv4', kind: 'topic', targetId: 'CSC10008-c4-t2' },
          { label: 'MMT Ch.4 · Subnet & VLSM', kind: 'topic', targetId: 'CSC10008-c4-t3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-08',
    weekdayLabel: 'T6',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-08-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Đề Tổng hợp 25CTT2 #01 & 1 đề CTTA/CLC',
        detail:
          'Bấm giờ 120 phút Đề Tổng hợp Dự đoán #01 (chuẩn ma trận CNTT 2024–2026) và luyện thêm 1 đề Hóa CLC (CTTA) để mở rộng biến thể xác suất–thống kê.',
        weightHint: '70%',
        links: [
          { label: 'Đề Tổng hợp XSTK #01', kind: 'exam', targetId: 'mock-MTH00044-synth-1' },
          { label: 'Đề XSTK CTTA 23–24', kind: 'exam', targetId: 'mock-MTH00044-2023-2024-ctta' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-08-s1',
        track: 'parallel',
        subjectCode: 'CSC10008',
        title: 'Ch.5: Parity/CRC, Mã Hamming, MAC (ALOHA/CSMA/CDMA), ARP/Switch/VLAN',
        detail:
          'Nắm chia đa thức CRC modulo-2, quy tắc "lấy k bỏ k" Mã Hamming (Even/Odd), hiệu suất ALOHA, CSMA/CD vs CSMA/CA, bảng ARP và học tự động của Switch.',
        weightHint: '30%',
        links: [
          { label: 'MMT Ch.5 · Parity & CRC', kind: 'topic', targetId: 'CSC10008-c5-t1' },
          { label: 'MMT Ch.5 · Mã Hamming', kind: 'topic', targetId: 'CSC10008-c5-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-09',
    weekdayLabel: 'T7',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-09-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: 'Đề Tổng hợp 25CTT2 #02 & Rà toàn bộ câu sai tích lũy',
        detail:
          'Giải Đề Tổng hợp Dự đoán #02 (dạng nâng cao & phủ bẫy 2021–2026), sau đó rà soát tất cả các lỗi sai đã ghi chú từ 31/12 đến nay.',
        weightHint: '85%',
        links: [
          { label: 'Đề Tổng hợp XSTK #02', kind: 'exam', targetId: 'mock-MTH00044-synth-2' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-09-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Giải trọn 7 bài chắt lọc Ch.3 — Từ trường tĩnh (30–45p)',
        detail:
          'Đổi gió nhẹ nhàng bằng 7 bài trọng tâm Ch.3 đã chắt lọc từ sách bài tập VLĐC 2 để giữ nhịp phản xạ vectơ và đổi đơn vị SI.',
        weightHint: '15%',
        links: [
          { label: '7 bài trọng tâm Ch.3', kind: 'topic', targetId: 'PHY00002-review-t1' },
        ],
      },
    ],
  },
  {
    date: '2027-01-10',
    weekdayLabel: 'CN',
    phaseId: 'phase-1',
    primarySubjectCode: 'MTH00044',
    primaryTasks: [
      {
        id: 'rm-2027-01-10-p1',
        track: 'primary',
        subjectCode: 'MTH00044',
        title: String.raw`Tổng duyệt XSTK: Làm nhẹ 1 đề + Luyện tra bảng nhanh $z, t, \chi^2$`,
        detail: String.raw`Chọn 1 đề vừa sức để giữ cảm giác tay, ôn lại mẹo tra bảng $z, t, \chi^2$, chuẩn bị máy tính cầm tay/giấy tờ và ngủ trước 22:30.`,
        weightHint: '100%',
        links: [
          { label: 'Kỹ năng tra bảng p.90–91', kind: 'topic', targetId: 'MTH00044-review-t4' },
          { label: 'Kho 24 đề XSTK', kind: 'exams_filter', targetId: 'MTH00044' },
        ],
      },
    ],
    parallelTasks: [],
    note: 'Nghỉ trục phụ, thả lỏng đầu óc và ngủ trước 22:30 để giữ thể lực tốt nhất cho ca thi MTH00044 lúc 07:45 sáng mai.',
  },

  // =========================================================================
  // PHASE 2: 11/01/2027 – 13/01/2027 (Trục chính CSC10008 · 5 Đề 80 câu)
  // =========================================================================
  {
    date: '2027-01-11',
    weekdayLabel: 'T2',
    phaseId: 'phase-2',
    primarySubjectCode: 'CSC10008',
    examEvents: [
      {
        subjectCode: 'MTH00044',
        title: 'Xác suất thống kê',
        timeLabel: '07:45 – 09:45',
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-11-p1',
        track: 'primary',
        subjectCode: 'CSC10008',
        title: 'Đọc Ôn cấp tốc 15p & Bấm giờ 90p Đề chuẩn MMT #01 (80 câu)',
        detail:
          'Sau khi thi xong XSTK và nghỉ trưa, đọc nhanh bảng tra cứu toàn môn rồi bấm giờ trọn vẹn Đề chuẩn #01 (30 câu 1 chọn + 50 câu nhiều chọn).',
        weightHint: '80%',
        links: [
          { label: 'MMT · Ôn cấp tốc 15p', kind: 'topic', targetId: 'CSC10008-review-t1' },
          { label: 'Đề chuẩn MMT #01', kind: 'exam', targetId: 'mock-CSC10008-exam-1' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-11-s1',
        track: 'parallel',
        subjectCode: 'MTH00050',
        title: 'Đọc trước lý thuyết Tuần 8: Cây & Cây bao trùm (nhẹ 30p)',
        detail:
          'Lướt định nghĩa Cây, Định lý 1 (6 tính chất tương đương của cây) và thuật ngữ cây có gốc để làm nóng cho giai đoạn 3.',
        weightHint: '20%',
        links: [
          { label: 'THTH Tuần 8 · Cây & 6 tính chất', kind: 'topic', targetId: 'MTH00050-w8-t1' },
        ],
      },
    ],
  },
  {
    date: '2027-01-12',
    weekdayLabel: 'T3',
    phaseId: 'phase-2',
    primarySubjectCode: 'CSC10008',
    primaryTasks: [
      {
        id: 'rm-2027-01-12-p1',
        track: 'primary',
        subjectCode: 'CSC10008',
        title: 'Sáng: Bấm giờ 90p Đề chuẩn #02 (Tính toán) & Chữa kỹ',
        detail:
          'Luyện chuyên sâu tốc độ bấm máy Subnet/VLSM, Phân mảnh IPv4, UDP Checksum, TCP EWMA, CRC, Mã Hamming & rút gọn IPv6 RFC 5952.',
        weightHint: '40%',
        links: [
          { label: 'Đề chuẩn MMT #02', kind: 'exam', targetId: 'mock-CSC10008-exam-2' },
        ],
      },
      {
        id: 'rm-2027-01-12-p2',
        track: 'primary',
        subjectCode: 'CSC10008',
        title: 'Chiều: Bấm giờ 90p Đề chuẩn #03 (Tình huống giao thức) & Chữa kỹ',
        detail:
          'Xử lý trọn vẹn các kịch bản DNS, DHCP DORA, HTTP/Mail, TCP 3-way/4-way, NAT, ARP và hành trình "A Day in the Life".',
        weightHint: '40%',
        links: [
          { label: 'Đề chuẩn MMT #03', kind: 'exam', targetId: 'mock-CSC10008-exam-3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-12-s1',
        track: 'parallel',
        subjectCode: 'MTH00050',
        title: 'Làm bài tập áp dụng Tuần 8: Cây bao trùm & DFS/BFS (45p)',
        detail:
          'Thực hành tìm cây bao trùm và theo vết thứ tự duyệt đỉnh theo chiều sâu (DFS) / chiều rộng (BFS).',
        weightHint: '20%',
        links: [
          { label: 'THTH Tuần 8 · Cây bao trùm', kind: 'topic', targetId: 'MTH00050-w8-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-13',
    weekdayLabel: 'T4',
    phaseId: 'phase-2',
    primarySubjectCode: 'CSC10008',
    examEvents: [
      {
        subjectCode: 'BAA00103',
        title: 'Chủ nghĩa xã hội khoa học',
        timeLabel: '13:30 (60 phút)',
        isPoliticsExcluded: true,
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-13-p1',
        track: 'primary',
        subjectCode: 'CSC10008',
        title: 'Sáng: Bấm giờ 90p Đề chuẩn #04 (Quét bẫy trắc nghiệm)',
        detail:
          'Quét triệt để 12 cặp khái niệm dễ nhầm, 8 bẫy phòng thi và các câu phủ định "KHÔNG đúng / SAI" trước giờ đi thi buổi chiều.',
        weightHint: '50%',
        links: [
          { label: 'Đề chuẩn MMT #04', kind: 'exam', targetId: 'mock-CSC10008-exam-4' },
        ],
      },
      {
        id: 'rm-2027-01-13-p2',
        track: 'primary',
        subjectCode: 'CSC10008',
        title: 'Tối: Đề chuẩn #05 (Tổng lực) + Rà 12 con số vàng & Bảng Port',
        detail:
          'Chốt hạ Đề #05 độ phân hóa cao, rà nhanh bảng Port chuẩn (20/21, 22, 23, 25, 53, 67/68, 80, 110, 143, 443) và 12 con số vàng rồi ngủ sớm.',
        weightHint: '50%',
        links: [
          { label: 'Đề chuẩn MMT #05', kind: 'exam', targetId: 'mock-CSC10008-exam-5' },
          { label: 'Bảng Port & 12 số vàng', kind: 'topic', targetId: 'CSC10008-review-t1' },
        ],
      },
    ],
    parallelTasks: [],
    note: 'Chiều chỉ đi thi BAA00103 (không dành giờ ôn chính trị); nghỉ trục phụ và ngủ sớm trước ca thi CSC10008 lúc 09:55 sáng mai.',
  },

  // =========================================================================
  // PHASE 3: 14/01/2027 – 17/01/2027 (Trục chính MTH00050)
  // =========================================================================
  {
    date: '2027-01-14',
    weekdayLabel: 'T5',
    phaseId: 'phase-3',
    primarySubjectCode: 'MTH00050',
    examEvents: [
      {
        subjectCode: 'CSC10008',
        title: 'Mạng máy tính',
        timeLabel: '09:55 – 11:55',
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-14-p1',
        track: 'primary',
        subjectCode: 'MTH00050',
        title: 'Tổng ôn Phần đầu học kỳ (Đếm/Bù trừ/Truy hồi) & Ôn lại Tuần 7',
        detail:
          'Hệ thống lại nguyên lý cộng/nhân, nguyên lý bù trừ, hệ thức truy hồi (theo vở lớp) và củng cố chắc chắn Tuần 7 (Ma trận kề, Euler/Hamilton, Ore).',
        weightHint: '70%',
        links: [
          { label: 'THTH Tuần 7 · Ma trận kề', kind: 'topic', targetId: 'MTH00050-w7-t1' },
          { label: 'THTH Tuần 7 · Euler & Ore', kind: 'topic', targetId: 'MTH00050-w7-t3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-14-s1',
        track: 'parallel',
        subjectCode: 'CSC10003',
        title: 'OOP (P2 · 1h): Constructor/Destructor, Deep vs Shallow Copy & Nạp chồng toán tử',
        detail:
          'Nắm Rule of Three (Copy Constructor, Copy Assignment, Destructor), tránh lỗi double-free khi quản lý con trỏ động và cú pháp operator overloading.',
        weightHint: '30%',
        links: [
          { label: 'OOP Ch.2 · Nạp chồng Toán tử', kind: 'topic', targetId: 'CSC10003-c2-t1' },
          { label: 'OOP Ch.2 · Nhập/Xuất Dòng', kind: 'topic', targetId: 'CSC10003-c2-t2' },
          { label: 'OOP Ch.2 · Big Three & Deep Copy', kind: 'topic', targetId: 'CSC10003-c2-t3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-15',
    weekdayLabel: 'T6',
    phaseId: 'phase-3',
    primarySubjectCode: 'MTH00050',
    examEvents: [
      {
        subjectCode: 'BAA00104',
        title: 'Lịch sử Đảng Cộng sản Việt Nam',
        timeLabel: '15:40 (60 phút)',
        isPoliticsExcluded: true,
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-15-p1',
        track: 'primary',
        subjectCode: 'MTH00050',
        title: 'Học sâu Tuần 9: Mạng & Luồng cực đại, Lát cắt cực tiểu & Ford–Fulkerson',
        detail:
          'Nắm định nghĩa luồng hợp lệ, Định lý Max-Flow Min-Cut, cách dựng đồ thị thặng dư và chạy tay thuật toán tăng luồng Ford–Fulkerson không sai sót.',
        weightHint: '70%',
        links: [
          { label: 'THTH Tuần 9 · Mạng & Luồng', kind: 'topic', targetId: 'MTH00050-w9-t1' },
          { label: 'THTH Tuần 9 · Ford–Fulkerson', kind: 'topic', targetId: 'MTH00050-w9-t3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-15-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Ch.4 (1h): Lý thuyết Cảm ứng điện từ & Trọn 7 bài chắt lọc Ch.4',
        detail:
          'Ôn Faraday–Lenz, tự cảm $L$, mạch RL đóng/ngắt khóa K, năng lượng từ trường $W_m$ và giải trọn 7 bài trọng tâm Ch.4.',
        weightHint: '30%',
        links: [
          { label: 'VLĐC 2 Ch.4 · Faraday–Lenz', kind: 'topic', targetId: 'PHY00002-c4-t1' },
          { label: '7 bài trọng tâm Ch.4', kind: 'topic', targetId: 'PHY00002-review-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-16',
    weekdayLabel: 'T7',
    phaseId: 'phase-3',
    primarySubjectCode: 'MTH00050',
    examEvents: [
      {
        subjectCode: 'BAA00102',
        title: 'Kinh tế chính trị Mác - Lênin',
        timeLabel: '07:45 (60 phút)',
        isPoliticsExcluded: true,
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-16-p1',
        track: 'primary',
        subjectCode: 'MTH00050',
        title: 'Luyện tốc độ 10 TN + 10 TLN & Kỹ thuật trình bày 2 bài Tự luận',
        detail:
          'Ôn kỹ thuật duyệt DFS/BFS (thứ tự thăm đỉnh, cạnh cây/cạnh ngược) và luyện trình bày chứng minh ngắn gọn, chặt chẽ cho 2 câu Tự luận.',
        weightHint: '70%',
        links: [
          { label: 'THTH Tuần 8 · DFS & BFS', kind: 'topic', targetId: 'MTH00050-w8-t3' },
          { label: 'THTH Tuần 9 · Lát cắt cực tiểu', kind: 'topic', targetId: 'MTH00050-w9-t2' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-16-s1',
        track: 'parallel',
        subjectCode: 'CSC10003',
        title: 'OOP (P3 · 1h): Kế thừa (Đơn/Đa kế thừa, Thứ tự Ctor/Dtor & virtual inheritance)',
        detail:
          'Nắm bảng quyền kế thừa public/protected/private, thứ tự gọi Constructor (cha → con) và Destructor (con → cha), và cách giải bài toán kim cương bằng virtual inheritance.',
        weightHint: '30%',
        links: [
          { label: 'OOP Ch.4 · Kế thừa & Diamond', kind: 'topic', targetId: 'CSC10003-c4-t1' },
          { label: 'OOP Ch.4 · Vòng đời Kế thừa', kind: 'topic', targetId: 'CSC10003-c4-t2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-17',
    weekdayLabel: 'CN',
    phaseId: 'phase-3',
    primarySubjectCode: 'MTH00050',
    primaryTasks: [
      {
        id: 'rm-2027-01-17-p1',
        track: 'primary',
        subjectCode: 'MTH00050',
        title: 'Bấm giờ 120p Đề chuẩn cấu trúc (10 TN · 10 TLN · 2 Tự luận) & Rà lỗi sai',
        detail:
          'Thi thử trọn vẹn đúng cấu trúc 3 phần trong 120 phút, tự chấm rubric 2 câu tự luận và rà lại toàn bộ lỗi đếm nhầm/luồng thặng dư trước ngày thi.',
        weightHint: '90%',
        links: [
          { label: 'Đề chuẩn THTH (Demo)', kind: 'exam', targetId: 'mock-MTH00050-demo-1' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-17-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Chép hoàn chỉnh Tờ A4 #1 (Ch.3 + Ch.4) — nhẹ 30p',
        detail:
          'Viết tay gọn gàng Tờ A4 thứ nhất gồm sơ đồ công thức Từ trường tĩnh (Ch.3) + Cảm ứng điện từ & mạch RL (Ch.4) kèm quy ước dấu và hướng.',
        weightHint: '10%',
        links: [
          { label: 'VLĐC 2 · Mẫu Tờ A4 #1 (Ch.3–4)', kind: 'topic', targetId: 'PHY00002-a4-sheet1' },
          { label: 'Trọng tâm Ch.3', kind: 'topic', targetId: 'PHY00002-review-t1' },
          { label: 'Trọng tâm Ch.4', kind: 'topic', targetId: 'PHY00002-review-t2' },
        ],
      },
    ],
  },

  // =========================================================================
  // PHASE 4: 18/01/2027 – 26/01/2027 (Trục chính CSC10003 · Song song PHY00002)
  // =========================================================================
  {
    date: '2027-01-18',
    weekdayLabel: 'T2',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    examEvents: [
      {
        subjectCode: 'MTH00050',
        title: 'Toán học tổ hợp',
        timeLabel: '09:55 – 11:55',
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-18-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'OOP (P4): Đa hình (virtual, Abstract class, Virtual Destructor & vtable)',
        detail:
          'Nắm cơ chế liên kết động (vptr/vtable), hàm thuần ảo (= 0), lớp trừu tượng và lý do bắt buộc khai báo virtual destructor ở lớp cơ sở.',
        weightHint: '65%',
        links: [
          { label: 'OOP Ch.5 · Đa hình & vtable', kind: 'topic', targetId: 'CSC10003-c5-t1' },
          { label: 'OOP Ch.5 · Lớp Trừu tượng', kind: 'topic', targetId: 'CSC10003-c5-t2' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-18-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: String.raw`Ch.5 (P1): Quang lộ, 2 khe Young & Đổi pha $\lambda/2$ trên bản mỏng`,
        detail: String.raw`Nắm quang lộ $L = nd$, khoảng vân Young $i = \lambda D / a$, dịch vân khi đặt bản mỏng và phân biệt rạch ròi 2 chế độ phản xạ ($1 < n < n'$ vs $1 < n > n'$).`,
        weightHint: '35%',
        links: [
          { label: 'VLĐC 2 Ch.5 · 2 khe Young', kind: 'topic', targetId: 'PHY00002-c5-t2' },
          { label: 'VLĐC 2 Ch.5 · Bản mỏng & λ/2', kind: 'topic', targetId: 'PHY00002-c5-t3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-19',
    weekdayLabel: 'T3',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    primaryTasks: [
      {
        id: 'rm-2027-01-19-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Template, Exception/RAII, Sơ đồ lớp UML & 5 Mẫu Thiết kế GoF',
        detail:
          'Ôn Function/Class Template, try–throw–catch/RAII, 6 quan hệ UML Class Diagram (Câu 1 = 4đ) và 5 mẫu GoF trọng tâm (Singleton, Composite, Adapter, Factory Method, Prototype).',
        weightHint: '65%',
        links: [
          { label: 'OOP Ch.1 · Template', kind: 'topic', targetId: 'CSC10003-c1-t3' },
          { label: 'OOP Ch.3 · UML Class Diagram', kind: 'topic', targetId: 'CSC10003-c3-t1' },
          { label: 'OOP Ch.5 · Exception & RAII', kind: 'topic', targetId: 'CSC10003-c5-t3' },
          { label: 'OOP Ch.6 · 5 Mẫu GoF', kind: 'topic', targetId: 'CSC10003-c6-t1' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-19-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Ch.5 (P2): Nêm không khí, Vân tròn Newton & Trọn 7 bài chắt lọc Ch.5',
        detail:
          'Nắm quy ước đánh số vân sáng/vân tối của nêm không khí và vân tròn Newton (tâm tối $k = 0$), sau đó giải trọn 7 bài trọng tâm Ch.5.',
        weightHint: '35%',
        links: [
          { label: 'VLĐC 2 Ch.5 · Nêm & Newton', kind: 'topic', targetId: 'PHY00002-c5-t4' },
          { label: '7 bài trọng tâm Ch.5', kind: 'topic', targetId: 'PHY00002-review-t3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-20',
    weekdayLabel: 'T4',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    primaryTasks: [
      {
        id: 'rm-2027-01-20-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Luyện Trace Output trên giấy (Con trỏ cha/con, Object Slicing, Copy Ctor & Operator)',
        detail:
          'Luyện chạy tay từng dòng code C++ không cần máy biên dịch: phân biệt truyền tham trị (object slicing) vs tham chiếu/con trỏ, thứ tự khởi tạo–hủy và nạp chồng toán tử.',
        weightHint: '65%',
        links: [
          { label: 'OOP Ch.4 · Truy vết Output', kind: 'topic', targetId: 'CSC10003-c4-t3' },
          { label: 'OOP Ch.3 · Thiết kế Câu 1 (4đ)', kind: 'topic', targetId: 'CSC10003-c3-t2' },
          { label: 'OOP Ch.3 · Thiết kế Kinh điển', kind: 'topic', targetId: 'CSC10003-c3-t3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-20-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Ch.6: Nhiễu xạ 1 khe, Cách tử, Fresnel & Trọn 6 bài chắt lọc Ch.6',
        detail:
          'Nắm công thức cực tiểu/cực đại nhiễu xạ Fraunhofer 1 khe, cách tử nhiễu xạ, đới cầu Fresnel (chẵn tối/lẻ sáng) và giải trọn 6 bài trọng tâm Ch.6.',
        weightHint: '35%',
        links: [
          { label: 'VLĐC 2 Ch.6 · 1 khe & Cách tử', kind: 'topic', targetId: 'PHY00002-c6-t1' },
          { label: '6 bài trọng tâm Ch.6', kind: 'topic', targetId: 'PHY00002-review-t4' },
        ],
      },
    ],
  },
  {
    date: '2027-01-21',
    weekdayLabel: 'T5',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    primaryTasks: [
      {
        id: 'rm-2027-01-21-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Bấm giờ 100p làm Đề thật CQ2021 & Đề chuẩn 2026 #01 (không tài liệu)',
        detail:
          'Làm Đề thật CQ2021 (thang gốc 2đ + 3đ + 5đ) và Đề chuẩn 2026 #01 (4đ UML + 2đ Lý thuyết + 4đ C++ viết giấy không IDE), tự chấm rubric và rà lỗi cú pháp, thiếu virtual destructor hoặc rò rỉ bộ nhớ.',
        weightHint: '65%',
        links: [
          { label: 'Đề OOP thật CQ2021', kind: 'exam', targetId: 'mock-CSC10003-cq2021' },
          { label: 'Đề OOP chuẩn 2026 #01', kind: 'exam', targetId: 'mock-CSC10003-2026-1' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-21-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Viết hoàn chỉnh Tờ A4 #2 (Ch.5–6 + Bảng hằng số SI) & Làm Đề Tổng hợp #01 (90p)',
        detail:
          'Hoàn thiện Tờ A4 thứ hai (Giao thoa, Nhiễu xạ, bảng 7 màu ánh sáng khả kiến, hằng số SI) và kiểm thử thực chiến ngay với Đề Tổng hợp Dự đoán #01.',
        weightHint: '35%',
        links: [
          { label: 'VLĐC 2 · Mẫu Tờ A4 #2 (Ch.5–6)', kind: 'topic', targetId: 'PHY00002-a4-sheet2' },
          { label: 'Bảng Hằng số & CT Vàng', kind: 'topic', targetId: 'PHY00002-review-t4' },
          { label: 'Đề Tổng hợp VLĐC 2 #01', kind: 'exam', targetId: 'mock-PHY00002-synth-1' },
        ],
      },
    ],
  },
  {
    date: '2027-01-22',
    weekdayLabel: 'T6',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    primaryTasks: [
      {
        id: 'rm-2027-01-22-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Bấm giờ 100p Đề thật CQ2022 & Ôn Strategy/Decorator/SOLID (OCP)',
        detail:
          'Giải trọn vẹn Đề thật CQ2022 (thang gốc 2đ Lý thuyết + 3đ CTDL/Exception + 5đ Thiết kế UML/C++/Composite), khắc phục lỗ hổng từ hôm qua và ôn cách lập luận khả năng mở rộng chuẩn SOLID/OCP.',
        weightHint: '65%',
        links: [
          { label: 'Đề OOP thật CQ2022', kind: 'exam', targetId: 'mock-CSC10003-cq2022' },
          { label: 'OOP Ch.6 · Strategy & SOLID', kind: 'topic', targetId: 'CSC10003-c6-t2' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-22-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Bấm giờ 90p làm 2 đề thật 2024–2026 chỉ dùng 2 tờ A4 tự viết',
        detail:
          'Giải Đề HK2 25–26 Ca 1 và HK2 24–25 Ca 3 bằng đúng 2 tờ A4 viết tay; phát hiện công thức hay mẹo nào thiếu thì bổ sung ngay lên tờ A4.',
        weightHint: '35%',
        links: [
          { label: 'Đề VLĐC 2 · HK2 25–26 Ca 1', kind: 'exam', targetId: 'mock-PHY00002-2025-2026-hk2-c1' },
          { label: 'Đề VLĐC 2 · HK2 24–25 Ca 3', kind: 'exam', targetId: 'mock-PHY00002-2024-2025-hk2-c3' },
        ],
      },
    ],
  },
  {
    date: '2027-01-23',
    weekdayLabel: 'T7',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    primaryTasks: [
      {
        id: 'rm-2027-01-23-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Bấm giờ 100p làm Đề chuẩn 2026 #02 & Tổng hợp checklist lỗi cú pháp C++',
        detail:
          'Thi thử Đề chuẩn 2026 #02 viết giấy không tài liệu trong 100 phút và lập checklist các lỗi cú pháp C++ hay quên (dấu `;` cuối class, `const` method, `override`, giải phóng `delete`).',
        weightHint: '65%',
        links: [
          { label: 'Đề OOP chuẩn 2026 #02', kind: 'exam', targetId: 'mock-CSC10003-2026-2' },
          { label: 'OOP Ch.6 · Cẩm nang thi 100p', kind: 'topic', targetId: 'CSC10003-c6-t3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-23-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: String.raw`Bấm giờ 90p Đề Tổng hợp #02 & Đánh dấu bẫy $\lambda/2$ và 1 khe vs 2 khe`,
        detail: String.raw`Làm trọn vẹn Đề Tổng hợp Dự đoán #02 (biến thể nâng cao CK 50%) và tô nổi trên tờ A4 các bẫy đổi pha $\lambda/2$, góc lớn $\sin\theta \neq \tan\theta$ và công thức 1 khe vs 2 khe.`,
        weightHint: '35%',
        links: [
          { label: 'Đề Tổng hợp VLĐC 2 #02', kind: 'exam', targetId: 'mock-PHY00002-synth-2' },
        ],
      },
    ],
  },
  {
    date: '2027-01-24',
    weekdayLabel: 'CN',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    primaryTasks: [
      {
        id: 'rm-2027-01-24-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Tổng duyệt Đề chuẩn 2026 #03 & Rà bẫy UML / Đa hình / Con trỏ',
        detail:
          'Làm Đề chuẩn 2026 #03 (100 phút không tài liệu), rà lại checklist lỗi C++, các bẫy vtable/object slicing/deep copy và lập luận mở rộng Câu 1 trước ngày thi.',
        weightHint: '85%',
        links: [
          { label: 'Đề OOP chuẩn 2026 #03', kind: 'exam', targetId: 'mock-CSC10003-2026-3' },
          { label: 'OOP Ch.6 · Cẩm nang & Bẫy C++', kind: 'topic', targetId: 'CSC10003-c6-t3' },
          { label: 'Kho 5 đề OOP', kind: 'exams_filter', targetId: 'CSC10003' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-24-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Rà lại trọn bộ 2 tờ A4 viết tay & Flashcards bẫy Ch.3–Ch.6 (nhẹ 30p)',
        detail:
          'Kiểm tra độ rõ ràng của 2 tờ A4 viết tay và lướt nhanh bộ flashcards bẫy công thức Ch.3–Ch.6.',
        weightHint: '15%',
        links: [
          { label: 'VLĐC 2 · Mẫu Tờ A4 #1 (Ch.3–4)', kind: 'topic', targetId: 'PHY00002-a4-sheet1' },
          { label: 'VLĐC 2 · Mẫu Tờ A4 #2 (Ch.5–6)', kind: 'topic', targetId: 'PHY00002-a4-sheet2' },
          { label: 'Bảng Hằng số & Flashcards Ch.6', kind: 'topic', targetId: 'PHY00002-review-t4' },
        ],
      },
    ],
  },
  {
    date: '2027-01-25',
    weekdayLabel: 'T2',
    phaseId: 'phase-4',
    primarySubjectCode: 'CSC10003',
    examEvents: [
      {
        subjectCode: 'CSC10003',
        title: 'Phương pháp lập trình hướng đối tượng (OOP)',
        timeLabel: '13:30 – 15:30',
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-25-p1',
        track: 'primary',
        subjectCode: 'CSC10003',
        title: 'Sáng: Xem nhanh checklist OOP & Sẵn sàng cho ca thi 13:30–15:30',
        detail:
          'Đọc nhẹ cẩm nang thi 100 phút và checklist cú pháp C++, ăn trưa đủ chất và di chuyển sớm đến Cơ sở Linh Trung cho ca thi CSC10003 lúc 13:30.',
        weightHint: '45%',
        links: [
          { label: 'OOP · Cẩm nang thi 100p', kind: 'topic', targetId: 'CSC10003-c6-t3' },
        ],
      },
    ],
    parallelTasks: [
      {
        id: 'rm-2027-01-25-s1',
        track: 'parallel',
        subjectCode: 'PHY00002',
        title: 'Tối (18:30–22:00): Làm nhẹ Đề thật HK2 25–26 Ca 2 bằng 2 tờ A4 & Soát đổi đơn vị SI',
        detail:
          String.raw`Tổng duyệt lần cuối bằng Đề thật HK2 2025–2026 Ca 2 chỉ dùng 2 tờ A4 viết tay, rà kỹ đổi đơn vị SI ($\text{cm}, \text{mm}, \mu\text{m}, \text{nm}, \text{mT}, \text{mA}$) và ngủ trước 22:30.`,
        weightHint: '55%',
        links: [
          { label: 'VLĐC 2 · Mẫu Tờ A4 #1 (Ch.3–4)', kind: 'topic', targetId: 'PHY00002-a4-sheet1' },
          { label: 'VLĐC 2 · Mẫu Tờ A4 #2 (Ch.5–6)', kind: 'topic', targetId: 'PHY00002-a4-sheet2' },
          { label: 'Đề VLĐC 2 · HK2 25–26 Ca 2', kind: 'exam', targetId: 'mock-PHY00002-2025-2026-hk2-c2' },
          { label: 'Kho 25 đề VLĐC 2', kind: 'exams_filter', targetId: 'PHY00002' },
        ],
      },
    ],
  },
  {
    date: '2027-01-26',
    weekdayLabel: 'T3',
    phaseId: 'phase-4',
    primarySubjectCode: 'PHY00002',
    examEvents: [
      {
        subjectCode: 'PHY00002',
        title: 'Vật lý đại cương 2 (Điện từ - Quang)',
        timeLabel: '07:45 – 09:15',
      },
    ],
    primaryTasks: [
      {
        id: 'rm-2027-01-26-p1',
        track: 'primary',
        subjectCode: 'PHY00002',
        title: 'Sáng: Kiểm tra máy tính cầm tay + 02 tờ A4 viết tay & Đi thi PHY00002 — Hoàn thành kỳ thi Cuối kỳ!',
        detail:
          'Kiểm tra kỹ thẻ sinh viên, máy tính cầm tay (chế độ Deg/Rad!), bút và trọn vẹn 02 tờ A4 viết tay cho ca thi cuối cùng lúc 07:45–09:15. Chúc thi thật tốt!',
        weightHint: '100%',
      },
    ],
    parallelTasks: [],
    note: 'Ngày thi cuối cùng của kỳ thi Cuối kỳ (25CTT2 · Cơ sở Linh Trung) — hoàn thành chặng đua!',
  },
];

export function getAllRoadmapTaskIds(): string[] {
  const ids: string[] = [];
  for (const day of STUDY_ROADMAP_DAYS) {
    for (const task of day.primaryTasks) {
      ids.push(task.id);
    }
    for (const task of day.parallelTasks) {
      ids.push(task.id);
    }
  }
  return ids;
}

export function getTodayIsoVn(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const month = parts.find((p) => p.type === 'month')?.value ?? '12';
  const day = parts.find((p) => p.type === 'day')?.value ?? '31';
  return `${year}-${month}-${day}`;
}
