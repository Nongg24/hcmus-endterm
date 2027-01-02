import type { MockExam } from '../../../types/exam';

export const csc10008Exam2: MockExam = {
  id: 'mock-CSC10008-exam-2',
  subjectCode: 'CSC10008',
  title: 'Đề luyện chuẩn #02 — Chuyên sâu Tính toán & Phân tích Mạng',
  subtitle:
    '80 câu trắc nghiệm (30 câu 1 chọn + 50 câu Nhiều lựa chọn) · 90 phút · Phạm vi KTHP chuẩn hóa · Subnet < 10 câu · Chuyên sâu Tính toán & Phân tích',
  yearLabel:
    'Bộ 5 Đề chuẩn 80 câu / 90 phút (Biên soạn từ 25 PDF CSC10008 · Cấu trúc Ques.pdf)',
  format: 'mcq',
  durationMinutes: 90,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    '**Cấu trúc & Thang điểm:** Đề gồm **80 câu trắc nghiệm** làm trong **90 phút**, tổng điểm **10.0 điểm** (`0.125 điểm/câu`).',
    '**Hai phần thi bám chuẩn `Ques.pdf`:** **Phần I (Câu 1–30 · `3.75đ`)** là trắc nghiệm **1 lựa chọn đúng duy nhất** (`mcq_single`); **Phần II (Câu 31–80 · `6.25đ`)** là trắc nghiệm **nhiều lựa chọn** (`mcq_multi`, mỗi câu có **2 hoặc 3 đáp án đúng**, chỉ được tính điểm khi chọn đúng và đủ toàn bộ đáp án đúng).',
    '**Phạm vi KTHP chuẩn hóa (Ch.1–Ch.5):** Bám sát phạm vi KTHP 80 câu (**Subnet < 10 câu**), tăng cường bài toán tính toán và phân tích đa bước (Độ trễ, P2P, HTTP, DNS, DHCP, TCP, Phân mảnh IPv4, IPv6, VLAN, Switch/CAM, CRC & Hamming); **đã loại bỏ hoàn toàn** *NIC, Modem, cáp quang/UTP/STP/đồng trục, wireless (Wi-Fi/Bluetooth), đồ hình mạng, Collision/CSMA/ALOHA chi tiết, lập bảng định tuyến/LPM/Route Aggregation, Dijkstra, Bellman-Ford, SDN/OpenFlow và cấu trúc bên trong Router*.',
    '**Lưu ý minh bạch về An ninh mạng:** Mục *An ninh mạng (slide tiếng Anh)* hiện chưa có tệp slide riêng trong `materials/CSC10008/`, nên các câu hỏi bảo mật trong đề chỉ bám sát phần đã có trong học liệu (*Cookies & An toàn mạng*, *Firewall*, *Proxy*, *HTTPS/TLS*, *SSH vs Telnet*).',
    '**Mẹo tính toán chính xác:** Luôn đổi ' + '`1 Byte = 8 bit`' + ' và ' + '`1 Mbps = 10^6 bps`' + ', trừ ' + '`20 B`' + ' IP Header & làm tròn bội của ' + '`8`' + String.raw` khi phân mảnh IPv4, kiểm tra quy ước **Even/Odd Parity** trong Mã Hamming, và xác minh dấu bằng ở $2^p \ge d + p + 1$ cũng như $2^h - 2 \ge H$.`,
  ],
  questions: [
    // =========================================================================
    // PHẦN I — TRẮC NGHIỆM 1 LỰA CHỌN (CÂU 1–30 · 0.125đ/câu = 3.75đ)
    // Phân bổ: Ch.1 (Q1–5) · Ch.2 (Q6–12) · Ch.3 (Q13–18) · Ch.4 (Q19–24) · Ch.5 (Q25–30)
    // =========================================================================

    // ----------------------- CHƯƠNG 1 (Q1–Q5) -----------------------
    {
      id: 'mock-csc10008-e2-q1',
      number: 1,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một gói tin có kích thước $L = 12\,000\ \text{bits}$ được truyền qua một liên kết đơn dài $d = 1\,000\ \text{km}$ có băng thông $R = 100\ \text{Mbps}$ và tốc độ lan truyền tín hiệu $s = 2 \times 10^8\ \text{m/s}$. Bỏ qua độ trễ xử lý ($d_{\text{proc}}$) và độ trễ hàng đợi ($d_{\text{queue}}$), giá trị $(d_{\text{trans}},\ d_{\text{prop}})$ và tổng độ trễ $d_{\text{trans}} + d_{\text{prop}}$ lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$d_{\text{trans}} = 0.96\ \text{ms}$, $d_{\text{prop}} = 5.0\ \text{ms}$, tổng $= 5.96\ \text{ms}$.`, isCorrect: false },
        { label: 'B', text: String.raw`$d_{\text{trans}} = 0.12\ \text{ms}$, $d_{\text{prop}} = 5.0\ \text{ms}$, tổng $= 5.12\ \text{ms}$.`, isCorrect: true },
        { label: 'C', text: String.raw`$d_{\text{trans}} = 0.12\ \text{ms}$, $d_{\text{prop}} = 0.5\ \text{ms}$, tổng $= 0.62\ \text{ms}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$d_{\text{trans}} = 1.2\ \text{ms}$, $d_{\text{prop}} = 5.0\ \text{ms}$, tổng $= 6.2\ \text{ms}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra đơn vị: $L = 12\,000\ \text{bits}$ đã ở sẵn đơn vị bit (KHÔNG nhân thêm $8$!), $R = 100 \times 10^6 = 10^8\ \text{bps}$, $d = 1\,000\ \text{km} = 10^6\ \text{m}$.`,
        String.raw`Tính tách biệt $d_{\text{trans}} = L/R$ và $d_{\text{prop}} = d/s$ rồi quy đổi cùng sang mili-giây ($\text{ms}$).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính chi tiết độ trễ truyền dẫn và độ trễ lan truyền — Chọn B',
          formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{L}{R} = \frac{12\,000\ \text{bits}}{100 \times 10^6\ \text{bps}} = 1.2 \times 10^{-4}\ \text{s} = 0.12\ \text{ms} \\
d_{\text{prop}} &= \frac{d}{s} = \frac{1\,000 \times 10^3\ \text{m}}{2 \times 10^8\ \text{m/s}} = 5 \times 10^{-3}\ \text{s} = 5.0\ \text{ms} \\
d_{\text{total}} &= 0.12 + 5.0 = 5.12\ \text{ms}
\end{aligned}`,
          condition:
            'Loại A (nhân thừa 8 khi L đã là bits); loại C (đổi sai 1000 km sang m, thiếu một bậc 10); loại D (nhầm 100 Mbps thành 10 Mbps).',
        },
      ],
      pitfalls: [
        String.raw`Bẫy phản xạ ngược: thấy số lớn liền nhân thêm $8$ dù đề đã cho sẵn $L$ bằng **bits** ($12\,000\ \text{bits} = 1\,500\ \text{bytes}$).`,
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q2',
      number: 2,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Xét sơ đồ mạng có $10$ cặp Server–Client đang truyền tệp đồng thời và chia đều băng thông trên một đường trục lõi chung $R = 250\ \text{Mbps}$ như hình dưới đây (mỗi liên kết truy cập Server có $R_s = 40\ \text{Mbps}$, mỗi liên kết truy cập Client có $R_c = 30\ \text{Mbps}$). Thông lượng trung bình đầu–cuối của mỗi luồng và thời gian tối thiểu để một Client tải xong tệp $100\ \text{MB}$ (quy ước $1\ \text{MB} = 10^6\ \text{bytes}$, $1\ \text{Byte} = 8\ \text{bits}$) lần lượt là bao nhiêu?`,
      promptDiagram: `flowchart LR
    S1["Server 1"] -->|"R_s = 40 Mbps"| R1["Router R1"]
    S10["Server 10"] -->|"R_s = 40 Mbps"| R1
    R1 ==>|"Core Link R = 250 Mbps (10 flows)"| R2["Router R2"]
    R2 -->|"R_c = 30 Mbps"| C1["Client 1"]
    R2 -->|"R_c = 30 Mbps"| C10["Client 10"]`,
      options: [
        { label: 'A', text: String.raw`$25\ \text{Mbps}$ và $32\ \text{s}$.`, isCorrect: true },
        { label: 'B', text: String.raw`$25\ \text{Mbps}$ và $4\ \text{s}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$30\ \text{Mbps}$ và $26.67\ \text{s}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$40\ \text{Mbps}$ và $20\ \text{s}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tìm nút cổ chai (bottleneck link): $\text{Throughput} = \min(R_s, R_c, R/N) = \min(40, 30, 250/10) = 25\ \text{Mbps}$.`,
        String.raw`Đổi kích thước tệp từ Byte sang bit trước khi chia: $100\ \text{MB} = 800\ \text{Mbits} \implies T = 800 / 25 = 32\ \text{s}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Xác định Bottleneck Link và thời gian tải tệp — Chọn A',
          formula: String.raw`\begin{aligned}
\text{Throughput} &= \min\!\left(R_s,\ R_c,\ \frac{R}{N}\right) = \min\!\left(40,\ 30,\ \frac{250}{10}\right) = 25\ \text{Mbps} \\
T &= \frac{100 \times 10^6 \times 8\ \text{bits}}{25 \times 10^6\ \text{bps}} = \frac{800}{25} = 32\ \text{s}
\end{aligned}`,
          condition:
            'Loại B (quên nhân 8 từ MB sang Mbit nên ra 4 s); loại C (quên chia đường trục R cho 10 luồng); loại D (lấy nhầm R_s = 40 Mbps).',
        },
      ],
      pitfalls: [
        String.raw`Quên chia băng thông đường trục chung $R$ cho $N = 10$ luồng trước khi lấy $\min$, hoặc quên nhân $8$ khi đổi ` + '`MB`' + ' sang ' + '`Mbit`' + '.',
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q3',
      number: 3,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một Router có đường truyền đầu ra tốc độ $R = 16\ \text{Mbps}$, các gói tin có kích thước đồng đều $L = 1\,000\ \text{bytes}$. Xét hai chế độ tải: **Chế độ 1** có tốc độ gói đến trung bình $a_1 = 1\,700\ \text{pkts/s}$ và **Chế độ 2** có $a_2 = 2\,200\ \text{pkts/s}$. Giá trị cường độ lưu lượng $(I_1,\ I_2)$ theo công thức $I = \dfrac{L \cdot a}{R}$ và hiện tượng xảy ra ở Chế độ 2 là gì?`,
      options: [
        { label: 'A', text: String.raw`$I_1 = 0.10625$, $I_2 = 0.1375$; cả hai chế độ đều không tắc nghẽn và không mất gói.`, isCorrect: false },
        { label: 'B', text: String.raw`$I_1 = 0.85$, $I_2 = 1.10$; Chế độ 2 chỉ làm tăng trễ lan truyền $d_{\text{prop}}$ mà không gây mất gói.`, isCorrect: false },
        { label: 'C', text: String.raw`$I_1 = 0.85$, $I_2 = 1.10 > 1$; ở Chế độ 2 tốc độ bit đến vượt tốc độ phát ra, độ trễ hàng đợi tăng ra vô hạn và xảy ra **mất gói (packet loss)** khi bộ đệm tràn.`, isCorrect: true },
        { label: 'D', text: String.raw`$I_1 = 0.85$, $I_2 = 0.95 < 1$; hàng đợi ở Chế độ 2 luôn rỗng vì $a_2$ vẫn nhỏ hơn $R$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 1\,000\ \text{bytes} = 8\,000\ \text{bits}$, rồi tính tốc độ bit đến $L \cdot a$ so với $R = 16 \times 10^6\ \text{bps}$.`,
        String.raw`Nhớ ngưỡng mất gói trọng tâm: $I = La/R > 1 \implies d_{\text{queue}} \to \infty$ và Router hủy gói (**packet loss**) khi bộ đệm đầy.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm chứng cường độ lưu lượng Traffic Intensity — Chọn C',
          formula: String.raw`\begin{aligned}
I_1 &= \frac{(1\,000 \times 8) \times 1\,700}{16 \times 10^6} = \frac{13.6 \times 10^6}{16 \times 10^6} = 0.85 < 1 \\
I_2 &= \frac{(1\,000 \times 8) \times 2\,200}{16 \times 10^6} = \frac{17.6 \times 10^6}{16 \times 10^6} = 1.10 > 1
\end{aligned}`,
          condition:
            'Khi I_2 = 1.10 > 1, hàng đợi tăng không giới hạn dẫn đến tràn buffer và mất gói (packet loss). Loại A (quên nhân 8 đổi byte sang bit); loại B (d_prop không phụ thuộc lưu lượng); loại D (tính sai I_2).',
        },
      ],
      pitfalls: [
        'Bẫy quên đổi ' + '`1,000 bytes`' + ' sang ' + '`8,000 bits`' + String.raw` dẫn đến chọn nhầm đáp án A ($I < 0.2$).`,
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q4',
      number: 4,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Trên một mạng chuyển mạch gói (Store-and-Forward), tuyến đường từ máy nguồn đến máy đích đi qua **$3$ Router trung gian**, tất cả các liên kết đều có băng thông $R = 2\ \text{Mbps}$ (bỏ qua độ trễ xử lý, hàng đợi và lan truyền). Mỗi gói tin có kích thước $L = 1\,250\ \text{bytes}$. Thời gian truyền hoàn tất **$1$ gói tin** và thời gian truyền hoàn tất **$6$ gói tin liên tiếp** (pipelining) lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$15\ \text{ms}$ và $40\ \text{ms}$.`, isCorrect: false },
        { label: 'B', text: String.raw`$20\ \text{ms}$ và $120\ \text{ms}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$2.5\ \text{ms}$ và $5.625\ \text{ms}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$20\ \text{ms}$ và $45\ \text{ms}$.`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Đếm đúng số liên kết $N$: có $3$ Router trung gian $\implies N = 3 + 1 = 4$ liên kết!`,
        String.raw`Tính $L/R = (1\,250 \times 8) / (2 \times 10^6) = 5\ \text{ms}$; áp dụng $N(L/R)$ cho $1$ gói và $(N + P - 1)(L/R)$ cho $P = 6$ gói.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Áp dụng công thức Store-and-Forward và Pipelining — Chọn D',
          formula: String.raw`\begin{aligned}
N &= 3 + 1 = 4\ \text{links}, \qquad \frac{L}{R} = \frac{1\,250 \times 8\ \text{bits}}{2 \times 10^6\ \text{bps}} = 5\ \text{ms} \\
T_1 &= N \cdot \frac{L}{R} = 4 \times 5 = 20\ \text{ms} \\
T_6 &= (N + P - 1) \cdot \frac{L}{R} = (4 + 6 - 1) \times 5 = 45\ \text{ms}
\end{aligned}`,
          condition:
            'Loại A (nhầm số liên kết N = 3 bằng số Router); loại B (quên hiệu ứng pipelining nên nhân 6 lần T_1); loại C (quên nhân 8 đổi byte sang bit).',
        },
      ],
      pitfalls: [
        String.raw`Rất dễ nhầm "$3$ Router trung gian" thành $N = 3$ liên kết — thực tế $k$ Router trung gian tạo thành $k + 1$ liên kết.`,
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q5',
      number: 5,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Theo bài giảng Tổng quan Mạng máy tính (`01 - Overview.pdf`), phát biểu nào sau đây mô tả **CHÍNH XÁC** về các tổ chức chuẩn hóa viễn thông/giao thức, 3 yếu tố của giao thức (Protocol) và kiểu truyền **Anycast**?',
      options: [
        { label: 'A', text: 'Các tổ chức chuẩn hóa giao thức gồm `IEEE, ANSI, TIA, EIA, ITU-T`; yếu tố **Syntax** quy định thứ tự và thời điểm gửi; **Anycast** gửi từ 1 node tới tất cả các node trong cùng nhóm.', isCorrect: false },
        { label: 'B', text: 'Các tổ chức chuẩn hóa gồm `IEEE, ANSI, TIA, EIA, ITU-T`; 3 yếu tố giao thức là **Syntax** (định dạng/cú pháp), **Semantics** (ý nghĩa & hành động), **Timing** (thời điểm/thứ tự); **Anycast** gửi từ 1 node đến **1 node bất kỳ (thường gần nhất)** trong một nhóm.', isCorrect: true },
        { label: 'C', text: 'Tại Việt Nam, các Local ISP kết nối với nhau qua trạm trung chuyển **ICANN**; yếu tố **Semantics** chỉ quy định tốc độ truyền bit trên đường truyền.', isCorrect: false },
        { label: 'D', text: 'Các tổ chức chuẩn hóa chỉ gồm duy nhất `IEEE`; **Anycast** là kiểu truyền 1–1 cố định tương đương hoàn toàn với **Unicast**.', isCorrect: false },
      ],
      thinkingSteps: [
        'Đối chiếu trực tiếp Slide 18–19 (`01 - Overview.pdf`): chuẩn hóa giao thức có `IEEE, ANSI, TIA, EIA, ITU-T`; 3 yếu tố là `Syntax` (cấu trúc/định dạng), `Semantics` (ý nghĩa/hành động), `Timing` (khi nào gửi, thứ tự, tốc độ).',
        'Phân biệt `Multicast` (1 → cả nhóm) với `Anycast` (1 → 1 đại diện bất kỳ/gần nhất trong nhóm) và trạm trung chuyển Việt Nam là **VNIX**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng (B) và loại phương án sai',
          items: [
            '**Chọn B:** Khớp chính xác 100% Slides 18–19 (`01 - Overview.pdf`) về nhóm tổ chức chuẩn hóa (`IEEE, ANSI, TIA, EIA, ITU-T`), ánh xạ đúng 3 thành phần `Syntax / Semantics / Timing` và định nghĩa **Anycast**.',
            '**Loại A:** Gán nhầm `Timing` cho `Syntax` và nhầm định nghĩa **Multicast** thành **Anycast**.',
            '**Loại C:** Trạm trung chuyển Internet tại Việt Nam là **VNIX** (ở Hà Nội & TP.HCM), không phải `ICANN` (ICANN quản lý IP/DNS gốc toàn cầu); sai định nghĩa `Semantics`.',
            '**Loại D:** Thu hẹp sai tổ chức chuẩn hóa và đánh đồng Anycast với Unicast.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 2 (Q6–Q12) -----------------------
    {
      id: 'mock-csc10008-e2-q6',
      number: 6,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một máy chủ cần phân phối một tệp có kích thước $F = 15\ \text{Gbits}$ ($15\,000\ \text{Mbits}$) tới $N = 50$ máy khách (peer). Biết tốc độ upload của máy chủ là $u_s = 30\ \text{Mbps}$, tốc độ download của mọi peer là $d_i = d_{\min} = 5\ \text{Mbps}$, và trong kiến trúc P2P mỗi peer đóng góp tốc độ upload $u_i = 1.4\ \text{Mbps}$. Thời gian phân phối tối thiểu $(D_{\text{CS}},\ D_{\text{P2P}})$ lần lượt bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$D_{\text{CS}} = 25\,000\ \text{s}$ và $D_{\text{P2P}} = 7\,500\ \text{s}$.`, isCorrect: true },
        { label: 'B', text: String.raw`$D_{\text{CS}} = 25\,000\ \text{s}$ và $D_{\text{P2P}} = 3\,000\ \text{s}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$D_{\text{CS}} = 3\,000\ \text{s}$ và $D_{\text{P2P}} = 500\ \text{s}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$D_{\text{CS}} = 25\,000\ \text{s}$ và $D_{\text{P2P}} = 10\,714.3\ \text{s}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đơn vị đã đồng nhất ($\text{Mbit}$ và $\text{Mbps}$): tính $D_{\text{CS}} = \max\{NF/u_s,\ F/d_{\min}\}$.`,
        String.raw`Với P2P, tính đủ cả $3$ chặn dưới gồm $\frac{NF}{u_s + \sum u_i}$ (chú ý tổng upload $= 30 + 50 \times 1.4 = 100\ \text{Mbps}$!).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính và so sánh thời gian phân phối Client–Server vs P2P — Chọn A',
          formula: String.raw`\begin{aligned}
D_{\text{CS}} &= \max\!\left\{\frac{50 \times 15\,000}{30},\ \frac{15\,000}{5}\right\} = \max\{25\,000,\ 3\,000\} = 25\,000\ \text{s} \\
D_{\text{P2P}} &= \max\!\left\{\frac{15\,000}{30},\ \frac{15\,000}{5},\ \frac{50 \times 15\,000}{30 + 50 \times 1.4}\right\} = \max\{500,\ 3\,000,\ 7\,500\} = 7\,500\ \text{s}
\end{aligned}`,
          condition:
            'Loại B (bỏ sót chặn thứ 3 của P2P); loại C (lấy nhầm min thay vì max); loại D (quên cộng u_s = 30 Mbps vào tổng upload dưới mẫu).',
        },
      ],
      pitfalls: [
        String.raw`Quên cộng $u_s$ vào mẫu số $u_s + \sum u_i$ (rơi vào bẫy D: $750\,000 / 70 \approx 10\,714.3\ \text{s}$) hoặc bỏ sót số hạng thứ 3 (bẫy B).`,
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q7',
      number: 7,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một trang web gồm $1$ tệp HTML gốc và $12$ đối tượng nhúng nhỏ trên cùng một máy chủ Web với $\text{RTT} = 40\ \text{ms}$ (bỏ qua thời gian truyền tệp $L/R$ và thời gian phân giải DNS). Tổng thời gian tải trọn trang web lần lượt theo 3 chế độ: **(1) Non-persistent HTTP tuần tự**, **(2) Non-persistent HTTP với $P = 4$ kết nối TCP song song**, và **(3) Persistent HTTP/1.1 không pipelining** là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$960\ \text{ms}$, $240\ \text{ms}$ và $520\ \text{ms}$.`, isCorrect: false },
        { label: 'B', text: String.raw`$1\,040\ \text{ms}$, $320\ \text{ms}$ và $120\ \text{ms}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$1\,040\ \text{ms}$, $320\ \text{ms}$ và $560\ \text{ms}$.`, isCorrect: true },
        { label: 'D', text: String.raw`$520\ \text{ms}$, $200\ \text{ms}$ và $560\ \text{ms}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đừng quên cộng tệp HTML gốc: có $1$ tệp HTML và $M = 12$ đối tượng tham chiếu (tổng $13$ đối tượng).`,
        String.raw`Áp dụng 3 công thức RTT với $\text{RTT} = 40\ \text{ms}$: $2(M+1)$, $2 + 2\lceil M/P \rceil$, và $2 + M$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'So sánh thời gian tải trang ở 3 chế độ HTTP — Chọn C',
          formula: String.raw`\begin{aligned}
T_{\text{non-pers, seq}} &= 2(1 + 12) \times 40 = 26 \times 40 = 1\,040\ \text{ms} \\
T_{\text{non-pers, par}(4)} &= \left(2 + 2\left\lceil \frac{12}{4} \right\rceil\right) \times 40 = 8 \times 40 = 320\ \text{ms} \\
T_{\text{pers, no-pipe}} &= (2 + 12) \times 40 = 14 \times 40 = 560\ \text{ms}
\end{aligned}`,
          condition:
            'Loại A (bỏ sót tệp HTML gốc, chỉ tính 12 đối tượng); loại B (120 ms = 3 RTT là của Persistent CÓ pipelining); loại D (quên 1 RTT bắt tay TCP cho mỗi đợt Non-persistent).',
        },
      ],
      pitfalls: [
        String.raw`Bẫy rất hay gặp: nhầm Persistent **không pipelining** ($(2 + M)\,\text{RTT} = 560\ \text{ms}$) với Persistent **có pipelining** ($3\,\text{RTT} = 120\ \text{ms}$).`,
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q8',
      number: 8,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Mạng nội bộ của một doanh nghiệp phát sinh trung bình $a = 20\ \text{req/s}$ ra Internet, kích thước trung bình mỗi đối tượng Web là $L = 125\ \text{KB}$ ($1\ \text{KB} = 1\,000\ \text{bytes}$), đường truyền truy cập (access link) có băng thông $R = 25\ \text{Mbps}$ và độ trễ đi ra Origin Server trên Internet là $T_{\text{Internet}} = 1.8\ \text{s}$. Khi triển khai một Web Cache cục bộ đạt tỷ lệ trúng cache $h = 0.6$ (bỏ qua trễ LAN và trễ hàng đợi access link sau khi lắp cache), cường độ tải mới trên access link $\rho_{\text{cache}}$ và độ trễ trung bình $T_{\text{avg}}$ bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$\rho_{\text{cache}} = 0.48$ và $T_{\text{avg}} = 1.08\ \text{s}$.`, isCorrect: false },
        { label: 'B', text: String.raw`$\rho_{\text{cache}} = 0.04$ và $T_{\text{avg}} = 0.72\ \text{s}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$\rho_{\text{cache}} = 0.80$ và $T_{\text{avg}} = 0.72\ \text{s}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$\rho_{\text{cache}} = 0.32$ và $T_{\text{avg}} = 0.72\ \text{s}$.`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 125\,000 \times 8 = 10^6\ \text{bits} = 1\ \text{Mbit} \implies \rho_{\text{no-cache}} = (20 \times 1) / 25 = 0.80$.`,
        String.raw`Tỷ lệ trượt cache (đi qua access link ra Internet) là $1 - h = 0.4$, nên $\rho_{\text{cache}} = 0.4 \times 0.80$ và $T_{\text{avg}} = 0.4 \times 1.8\ \text{s}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính hệ số tải Access Link và độ trễ trung bình với Web Cache — Chọn D',
          formula: String.raw`\begin{aligned}
\rho_{\text{no-cache}} &= \frac{a \cdot L}{R} = \frac{20 \times (125\,000 \times 8)}{25 \times 10^6} = 0.80 \\
\rho_{\text{cache}} &= (1 - h)\,\rho_{\text{no-cache}} = 0.4 \times 0.80 = 0.32 \\
T_{\text{avg}} &\approx h \cdot 0 + (1 - h) \cdot T_{\text{Internet}} = 0.4 \times 1.8 = 0.72\ \text{s}
\end{aligned}`,
          condition:
            'Loại A (nhân nhầm với h = 0.6 thay vì 1 - h = 0.4); loại B (quên nhân 8 từ KB sang Kbit); loại C (quên giảm tải access link theo 1 - h).',
        },
      ],
      pitfalls: [
        String.raw`Nhầm $h$ (tỷ lệ trúng cache tại LAN) với $1 - h$ (tỷ lệ trượt cache phải đi ra Internet), rơi thẳng vào bẫy đáp án A.`,
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q9',
      number: 9,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một trường đại học triển khai đồng thời 3 giải pháp tại biên mạng: **(I)** Thiết bị lọc và chặn toàn bộ kết nối TCP từ ngoài vào cổng `23` (Telnet) theo bộ quy tắc bảo mật; **(II)** Máy chủ trung gian tự động chuyển hướng lưu lượng Web để lưu cache và ẩn IP máy trạm mà sinh viên **không cần tự cấu hình trình duyệt**; **(III)** Bộ định tuyến biên dịch địa chỉ `10.x.x.x` nội bộ sang `203.162.4.1` công cộng. Ba giải pháp **(I), (II), (III)** lần lượt là gì?',
      options: [
        { label: 'A', text: '(I) Proxy Server · (II) Packet-Filtering Firewall · (III) NAT.', isCorrect: false },
        { label: 'B', text: '(I) Firewall · (II) Transparent Proxy · (III) NAT.', isCorrect: true },
        { label: 'C', text: '(I) NAT · (II) Transparent Proxy · (III) Application Firewall.', isCorrect: false },
        { label: 'D', text: '(I) Firewall · (II) Switch VLAN · (III) Proxy Server.', isCorrect: false },
      ],
      thinkingSteps: [
        'Ánh xạ 3 động từ cốt lõi trong `Tong_hop` Phần 9 và `01 - Overview.pdf` Slides 30–31: chặn theo quy tắc IP/Port = **Firewall**; trung gian lưu cache + ẩn IP + không cần cấu hình trình duyệt = **Transparent Proxy**; dịch Private IP sang Public IP = **NAT**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đối chiếu vai trò Firewall – Transparent Proxy – NAT — Chọn B',
          items: [
            '**(I) Firewall:** Lọc và kiểm soát lưu lượng theo chính sách bảo mật (chặn TCP cổng `23` ở tầng 3/4).',
            '**(II) Transparent Proxy:** Máy chủ trung gian lưu Web Cache, che giấu IP nội bộ và được hạ tầng mạng tự chuyển hướng nên client không cần cấu hình Proxy thủ công.',
            '**(III) NAT:** Chuyển đổi địa chỉ giữa miền Private (`10.x.x.x`) và Public (`203.162.4.1`). Các phương án A, C, D đều đánh tráo chức năng giữa 3 thành phần này.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q10',
      number: 10,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Minh dùng ứng dụng **Outlook** gửi email từ miền `fit.hcmus.edu.vn` cho Lan ở miền `company.com.vn`. Lan đọc và đồng bộ thư cùng cấu trúc thư mục trực tiếp trên Mail Server từ cả laptop lẫn điện thoại. Bộ giao thức và cổng TCP chuẩn trên 3 chặng *(1) Outlook của Minh → Mail Server Minh*, *(2) Mail Server Minh → Mail Server Lan*, *(3) Mail Server Lan → thiết bị của Lan* là gì?',
      options: [
        { label: 'A', text: '(1) `SMTP` (25/587) → (2) `SMTP` (25) → (3) `IMAP` (143).', isCorrect: true },
        { label: 'B', text: '(1) `SMTP` (25) → (2) `SMTP` (25) → (3) `POP3` (110).', isCorrect: false },
        { label: 'C', text: '(1) `SMTP` (25) → (2) `IMAP` (143) → (3) `SMTP` (25).', isCorrect: false },
        { label: 'D', text: '(1) `POP3` (110) → (2) `SMTP` (25) → (3) `IMAP` (143).', isCorrect: false },
      ],
      thinkingSteps: [
        'Chặng 1 (Mail Reader → Mail Server gửi) và Chặng 2 (Mail Server → Mail Server) đều là chiều đẩy thư → dùng **SMTP (TCP 25/587)**.',
        'Chặng 3 yêu cầu **đồng bộ thư và cấu trúc thư mục trên server cho nhiều thiết bị** → dùng **IMAP (TCP 143)**, KHÔNG phải POP3 (`110`, stateless across sessions) hay SMTP.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **A**. SMTP (`TCP 25`, submission `587/465`) là giao thức *Push* chỉ dùng để gửi và chuyển tiếp thư giữa các Mail Server; còn để kéo và đồng bộ hộp thư đa thiết bị phải dùng **IMAP (`TCP 143`)**. Loại **B** (POP3 tải về cục bộ, không đồng bộ cây thư mục trên server); loại **C, D** (sai chiều giao thức gửi/nhận).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q11',
      number: 11,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong kịch bản triển khai DNS doanh nghiệp `company.com.vn` (`DNS.pdf` Slides 19–34, giả sử mọi cache đang rỗng), khi một Client tại TP.HCM gửi truy vấn tới Local DNS Server TP.HCM: **(I)** Nếu truy vấn tên miền ngoài zone `www.yahoo.com` theo kiểu **Iterative** từ Root (không dùng Forwarder) sẽ có bao nhiêu thông điệp DNS trao đổi? **(II)** Nếu đã cấu hình **DNS Delegation** cho chi nhánh Hà Nội (`hanoi.company.com.vn`) và Client tại TP.HCM hỏi `www.hanoi.company.com.vn`, số thông điệp DNS trao đổi là bao nhiêu?',
      options: [
        { label: 'A', text: '(I) `10` thông điệp · (II) `2` thông điệp.', isCorrect: false },
        { label: 'B', text: '(I) `8` thông điệp · (II) `8` thông điệp.', isCorrect: false },
        { label: 'C', text: '(I) `8` thông điệp · (II) `4` thông điệp.', isCorrect: true },
        { label: 'D', text: '(I) `6` thông điệp · (II) `4` thông điệp.', isCorrect: false },
      ],
      thinkingSteps: [
        'Đếm từng cặp hỏi–đáp (mỗi chặng = 2 thông điệp): ngoài zone không Forwarder gồm `Client↔Local (2) + Local↔Root (2) + Local↔TLD (2) + Local↔Auth (2) = 8`.',
        'Khi đã Delegate zone `hanoi` sang HaNoi DNS: `Client↔HCM DNS (2) + HCM DNS↔HaNoi DNS (2) = 4` thông điệp.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đếm số thông điệp DNS chuẩn theo `DNS.pdf` — Chọn C',
          items: [
            '**(I) = `8` thông điệp:** Client hỏi Local DNS (Recursive: 2), Local DNS lần lượt hỏi Iterative tới Root (2), TLD `.com` (2) và Authoritative `yahoo.com` (2) → tổng `8` thông điệp (`10` thông điệp chỉ xảy ra khi đi qua Standard/Conditional Forwarder tới ISP DNS).',
            '**(II) = `4` thông điệp:** HCM DNS có bản ghi ủy thác (Delegation) trỏ thẳng sang HaNoi DNS nên chỉ trao đổi `Client↔HCM DNS (2)` và `HCM DNS↔HaNoi DNS (2)` → tổng `4` thông điệp (`2` thông điệp chỉ xảy ra khi chưa ủy thác và HCM DNS quản lý tập trung). Loại A, B, D.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q12',
      number: 12,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một máy trạm nhận được địa chỉ IP qua giao thức **DHCP** với thời hạn thuê (**Lease Time**) là $24$ giờ. Cặp cổng UDP chuẩn của ` + '`(DHCP Server / DHCP Client)`' + String.raw`, mốc thời gian $T_1$ để Client gửi **Unicast ` + '`DHCP Request`' + String.raw`** xin gia hạn (**Renew**), và mốc $T_2$ để Client gửi **Broadcast ` + '`DHCP Request`' + String.raw`** tái liên kết (**Rebind**) nếu không nhận được phản hồi lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`Server ` + '`UDP 68`' + String.raw` / Client ` + '`UDP 67`' + String.raw`; $T_1 = 12$ giờ; $T_2 = 21$ giờ.`, isCorrect: false },
        { label: 'B', text: String.raw`Server ` + '`UDP 67`' + String.raw` / Client ` + '`UDP 68`' + String.raw`; $T_1 = 12$ giờ; $T_2 = 24$ giờ.`, isCorrect: false },
        { label: 'C', text: String.raw`Server ` + '`UDP 67`' + String.raw` / Client ` + '`UDP 68`' + String.raw`; $T_1 = 18$ giờ; $T_2 = 21$ giờ.`, isCorrect: false },
        { label: 'D', text: String.raw`Server ` + '`UDP 67`' + String.raw` / Client ` + '`UDP 68`' + String.raw`; $T_1 = 12$ giờ; $T_2 = 21$ giờ.`, isCorrect: true },
      ],
      thinkingSteps: [
        'Nhớ quy tắc cổng DHCP: **Server = `UDP 67`**, **Client = `UDP 68`** (loại ngay A).',
        String.raw`Tính 2 mốc vòng đời thuê IP: $T_1 = 50\% \times 24 = 12$ giờ (Unicast Renew) và $T_2 = 87.5\% \times 24 = 21$ giờ (Broadcast Rebind).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm chứng cổng DHCP và mốc gia hạn T1, T2 — Chọn D',
          formula: String.raw`T_1 = 0.50 \times 24 = 12\ \text{h}, \qquad T_2 = 0.875 \times 24 = 21\ \text{h}`,
          condition:
            'DHCP dùng UDP 67 (Server) và UDP 68 (Client). Loại A (đảo ngược cổng 67/68); loại B (T2 = 87.5%, không đợi tới 100% = 24 h); loại C (sai T1 = 50%).',
        },
      ],
      pitfalls: [
        'Hay đảo ngược cặp cổng ' + '`67`' + ' (Server) – ' + '`68`' + String.raw` (Client) hoặc quên tỷ lệ chuẩn $T_2 = 87.5\%$ ($7/8$ thời hạn thuê).`,
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 3 (Q13–Q18) -----------------------
    {
      id: 'mock-csc10008-e2-q13',
      number: 13,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Tính giá trị **UDP Internet Checksum (16-bit bù 1)** cho 3 từ 16-bit nhị phân sau:
- $W_1 = \texttt{1011\ 0100\ 1100\ 1010}$
- $W_2 = \texttt{1100\ 1011\ 0110\ 0101}$
- $W_3 = \texttt{0110\ 1001\ 1011\ 0011}$`,
      options: [
        { label: 'A', text: '`1110 1001 1110 0011`', isCorrect: false },
        { label: 'B', text: '`0001 0110 0001 1100`', isCorrect: true },
        { label: 'C', text: '`0001 0110 0001 1101`', isCorrect: false },
        { label: 'D', text: '`0001 0110 0010 1100`', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Cộng $W_1 + W_2$ (chú ý bit nhớ tràn thứ 17 phải cộng vòng **wraparound ` + '`+1`' + String.raw`** vào LSB!), rồi cộng tiếp với $W_3$.`,
        'Cuối cùng **đảo toàn bộ 16 bit (' + '`0 ↔ 1`' + String.raw`)** để lấy bù 1; kiểm tra nhanh bằng cách cộng tổng $S$ với Checksum phải ra toàn bit ` + '`1`' + '.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Phép cộng bù 1 (16-bit) cho 3 từ nhị phân — Chọn B',
          language: 'text',
          code: `Bước 1: W1 + W2
    W1      = 1011 0100 1100 1010
  + W2      = 1100 1011 0110 0101
  -------------------------------
  Raw sum   = 1 1000 0000 0010 1111  (tràn bit 17 = 1)
  + Wrap    =                     1
  -------------------------------
  S12       = 1000 0000 0011 0000

Bước 2: S12 + W3
    S12     = 1000 0000 0011 0000
  + W3      = 0110 1001 1011 0011
  -------------------------------
  S         = 1110 1001 1110 0011    (không tràn bit 17)

Bước 3: Đảo toàn bộ 16 bit (Bù 1):
  Checksum  = 0001 0110 0001 1100    --> Chọn B!
  (Loại A: quên đảo bit; Loại C: quên wraparound +1; Loại D: cộng sai nhớ)`,
        },
      ],
      pitfalls: [
        'Quên cộng vòng bit nhớ tràn (' + '`wraparound carry`' + String.raw`) ở bước $W_1 + W_2$ sẽ rơi đúng vào bẫy đáp án **C** (` + '`...1101`' + ').',
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q14',
      number: 14,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Xét liên kết truyền tin cậy tốc độ $R = 100\ \text{Mbps}$ có $\text{RTT} = 19.9\ \text{ms}$ và kích thước gói $L = 1\,250\ \text{bytes}$. Hiệu suất kênh truyền $U_{\text{sender}}$ của **Stop-and-Wait (` + '`rdt3.0`' + String.raw`)**, kích thước cửa sổ tối thiểu $N_{\min}$ để Pipelining đạt $100\%$, và số bit Sequence Number tối thiểu $(k_{\text{GBN}},\ k_{\text{SR}})$ cần thiết lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$U = 0.5\%$, $N_{\min} = 200$, $k_{\text{GBN}} = 8$ bit và $k_{\text{SR}} = 9$ bit.`, isCorrect: true },
        { label: 'B', text: String.raw`$U = 0.5\%$, $N_{\min} = 200$, $k_{\text{GBN}} = 8$ bit và $k_{\text{SR}} = 8$ bit.`, isCorrect: false },
        { label: 'C', text: String.raw`$U = 5\%$, $N_{\min} = 20$, $k_{\text{GBN}} = 5$ bit và $k_{\text{SR}} = 6$ bit.`, isCorrect: false },
        { label: 'D', text: String.raw`$U = 0.0625\%$, $N_{\min} = 1\,600$, $k_{\text{GBN}} = 11$ bit và $k_{\text{SR}} = 12$ bit.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $L/R = (1\,250 \times 8) / 10^8 = 0.1\ \text{ms} \implies U = \frac{0.1}{19.9 + 0.1} = 0.005 = 0.5\%$ và $N_{\min} = 20 / 0.1 = 200$.`,
        String.raw`Áp dụng giới hạn cửa sổ: GBN cần $2^k - 1 \ge 200 \implies k = 8$ ($255 \ge 200$); SR cần $2^{k-1} \ge 200 \implies k = 9$ ($256 \ge 200$).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính hiệu suất rdt3.0 và số bit Sequence Number cho GBN vs SR — Chọn A',
          formula: String.raw`\begin{aligned}
\frac{L}{R} &= \frac{1\,250 \times 8}{100 \times 10^6} = 0.1\ \text{ms}, \qquad U = \frac{0.1}{19.9 + 0.1} = 0.005 = 0.5\% \\
N_{\min} &= \frac{\text{RTT} + L/R}{L/R} = \frac{20}{0.1} = 200 \\
\text{GBN: } 2^8 - 1 &= 255 \ge 200 \implies k_{\text{GBN}} = 8, \qquad \text{SR: } 2^{9-1} = 256 \ge 200 \implies k_{\text{SR}} = 9
\end{aligned}`,
          condition:
            'Loại B (với k=8 thì SR chỉ hỗ trợ tối đa 2^7 = 128 < 200); loại C (sai bậc 10 khi chia R); loại D (quên nhân 8 đổi byte sang bit).',
        },
      ],
      pitfalls: [
        String.raw`Quên điều kiện $N \le 2^{k-1}$ của **Selective Repeat** (chỉ bằng nửa không gian số thứ tự để tránh *SR Dilemma*).`,
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q15',
      number: 15,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP đang có $\text{EstimatedRTT} = 80\ \text{ms}$ và $\text{DevRTT} = 12\ \text{ms}$ (với các hệ số chuẩn $\alpha = 0.125$, $\beta = 0.25$). Khi nhận được một mẫu đo mới $\text{SampleRTT} = 120\ \text{ms}$ (từ segment không bị truyền lại), bộ ba giá trị mới $(\text{EstimatedRTT},\ \text{DevRTT},\ \text{TimeoutInterval})$ theo chuẩn Kurose–Ross / RFC 6298 là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$85\ \text{ms}$; $19\ \text{ms}$; $161\ \text{ms}$.`, isCorrect: false },
        { label: 'B', text: String.raw`$85\ \text{ms}$; $17.75\ \text{ms}$; $102.75\ \text{ms}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$85\ \text{ms}$; $17.75\ \text{ms}$; $156\ \text{ms}$.`, isCorrect: true },
        { label: 'D', text: String.raw`$90\ \text{ms}$; $16.5\ \text{ms}$; $156\ \text{ms}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $\text{EstimatedRTT}_{\text{new}} = 0.875 \times 80 + 0.125 \times 120 = 85\ \text{ms}$.`,
        String.raw`Thay $\text{EstimatedRTT}_{\text{new}} = 85$ (KHÔNG dùng $80$!) vào $\text{DevRTT}$ rồi tính $\text{TimeoutInterval} = \text{Est} + 4 \cdot \text{Dev}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính EWMA EstimatedRTT, DevRTT và TimeoutInterval — Chọn C',
          formula: String.raw`\begin{aligned}
\text{EstimatedRTT}_{\text{new}} &= 0.875 \times 80 + 0.125 \times 120 = 70 + 15 = 85\ \text{ms} \\
\text{DevRTT}_{\text{new}} &= 0.75 \times 12 + 0.25 \times |120 - 85| = 9 + 8.75 = 17.75\ \text{ms} \\
\text{TimeoutInterval} &= 85 + 4 \times 17.75 = 85 + 71 = 156\ \text{ms}
\end{aligned}`,
          condition:
            'Loại A (dùng nhầm EstimatedRTT cũ = 80 khi tính DevRTT); loại B (quên nhân 4 trước DevRTT); loại D (dùng sai alpha = 0.25).',
        },
      ],
      pitfalls: [
        'Bẫy đáp án **A**: thay ' + '`EstimatedRTT`' + String.raw` cũ ($80$) vào $|\text{SampleRTT} - \text{EstimatedRTT}|$ thay vì giá trị mới cập nhật ($85$).`,
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q16',
      number: 16,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát sơ đồ truyền 3 TCP segment liên tiếp từ Host A sang Host B dưới đây (Segment 2 bị mất trên đường truyền, sau đó được Host A truyền lại thành công; Host B có bộ đệm nhận đủ lớn). Giá trị trường `Ack` mà Host B gửi trả ở các mốc **(1) Sau Segment 1**, **(2) Sau Segment 3**, và **(3) Sau Segment 2 truyền lại** lần lượt là bao nhiêu?',
      promptDiagram: `sequenceDiagram
    autonumber
    participant A as Host A
    participant B as Host B
    A->>B: Seg 1 [Seq = 500, Len = 120 B]
    B-->>A: (1) Ack = ?
    A-xB: Seg 2 [Seq = 620, Len = 180 B] (LOST)
    A->>B: Seg 3 [Seq = 800, Len = 200 B]
    B-->>A: (2) Ack = ?
    A->>B: Retransmit Seg 2 [Seq = 620, Len = 180 B]
    B-->>A: (3) Ack = ?`,
      options: [
        { label: 'A', text: '(1) `620` · (2) `1000` · (3) `800`.', isCorrect: false },
        { label: 'B', text: '(1) `619` · (2) `619` · (3) `999`.', isCorrect: false },
        { label: 'C', text: '(1) `620` · (2) `620` · (3) `800`.', isCorrect: false },
        { label: 'D', text: '(1) `620` · (2) `620` · (3) `1000`.', isCorrect: true },
      ],
      thinkingSteps: [
        'TCP dùng **Cumulative ACK** báo **byte tiếp theo đang mong đợi**: sau Seg 1 (`500..619`), byte kế tiếp là `500 + 120 = 620`.',
        'Khi Seg 3 (`800..999`) đến trong lúc Seg 2 (`620..799`) bị mất, Host B đệm tạm Seg 3 nhưng vẫn phải trả `Ack = 620`; đến khi Seg 2 truyền lại lấp kín khoảng trống, `Ack` nhảy vọt qua cả Seg 2 và Seg 3 lên `800 + 200 = 1000`!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết Cumulative ACK theo dòng byte TCP — Chọn D',
          items: [
            '**(1) Sau Seg 1 (`Seq=500, 120 B`):** Nhận đủ byte `500..619` → gửi `Ack = 620`.',
            '**(2) Sau Seg 3 (`Seq=800, 200 B`):** Đệm tạm byte `800..999`, nhưng byte đầu tiên còn thiếu vẫn là `620` → gửi Duplicate ACK `Ack = 620` (loại A).',
            '**(3) Sau khi Seg 2 (`Seq=620, 180 B`) đến bù:** Các byte `620..799` nối liền với `800..999` đã nằm sẵn trong buffer → nhảy thẳng `Ack = 1000` (loại C; loại B vì nhầm sang byte cuối đã nhận thay vì byte kế tiếp).',
          ],
        },
      ],
      pitfalls: [
        'Bẫy đáp án **C**: quên cộng gộp phần dữ liệu của Seg 3 đã được Host B đệm sẵn khi Seg 2 đến bù.',
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q17',
      number: 17,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP khởi đầu ở vòng **RTT 1** với $\text{cwnd} = 1\ \text{MSS}$ và $\text{ssthresh} = 16\ \text{MSS}$ (dùng mô hình đơn giản hóa Kurose–Ross: TCP Reno đặt thẳng $\text{cwnd} = \text{ssthresh}$ sau 3 Duplicate ACKs). Ở cuối **RTT 9** (khi $\text{cwnd} = 20\ \text{MSS}$), xảy ra **3 Duplicate ACKs**; sau đó không mất thêm gói nào cho tới cuối **RTT 12**, rồi cuối RTT 12 xảy ra **Timeout** trên kết nối Reno. Cặp giá trị $(\text{cwnd},\ \text{ssthresh})$ tại **RTT 12** của **TCP Reno**, tại **RTT 12** của **TCP Tahoe**, và của **TCP Reno tại RTT 13** (ngay sau Timeout) lần lượt là gì?`,
      options: [
        { label: 'A', text: String.raw`Reno RTT 12: $(12,\ 10)$ · Tahoe RTT 12: $(3,\ 10)$ · Reno RTT 13: $(6,\ 6)$.`, isCorrect: false },
        { label: 'B', text: String.raw`Reno RTT 12: $(12,\ 10)$ · Tahoe RTT 12: $(4,\ 10)$ · Reno RTT 13: $(1,\ 6)$.`, isCorrect: true },
        { label: 'C', text: String.raw`Reno RTT 12: $(13,\ 10)$ · Tahoe RTT 12: $(8,\ 10)$ · Reno RTT 13: $(1,\ 6)$.`, isCorrect: false },
        { label: 'D', text: String.raw`Reno RTT 12: $(12,\ 10)$ · Tahoe RTT 12: $(4,\ 10)$ · Reno RTT 13: $(6,\ 6)$.`, isCorrect: false },
      ],
      thinkingSteps: [
        'Truy vết trước mất gói: RTT 1→5 là Slow Start (`1 → 2 → 4 → 8 → 16`), RTT 6→9 là Congestion Avoidance (`17 → 18 → 19 → 20`).',
        'Sau 3 Duplicate ACKs tại `cwnd = 20` → `ssthresh = 10`: Reno vào CA (`RTT 10: 10, RTT 11: 11, RTT 12: 12`); Tahoe vào Slow Start (`RTT 10: 1, RTT 11: 2, RTT 12: 4`). Cuối RTT 12 Timeout tại Reno `cwnd = 12` → `ssthresh = 6`, **`cwnd = 1`**!',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng truy vết (cwnd, ssthresh) của TCP Reno và TCP Tahoe — Chọn B',
          headers: ['Vòng RTT', 'TCP Reno (cwnd, ssthresh)', 'TCP Tahoe (cwnd, ssthresh)', 'Ghi chú pha'],
          rows: [
            ['RTT 1 → 5', '`(1,16) → (2,16) → (4,16) → (8,16) → (16,16)`', 'Giống Reno', 'Slow Start (×2/RTT)'],
            ['RTT 6 → 9', '`(17,16) → (18,16) → (19,16) → (20,16)`', 'Giống Reno', 'Congestion Avoidance (+1/RTT); cuối RTT 9 có 3 Dup ACKs'],
            ['RTT 10 → 12', '`(10,10) → (11,10) → (12,10)`', '`(1,10) → (2,10) → (4,10)`', 'Reno chạy CA (+1); Tahoe chạy Slow Start (×2)'],
            ['RTT 13 (Reno)', '**`(1, 6)`**', '—', 'Sau Timeout tại cwnd=12: ssthresh=6, cwnd=1 MSS'],
          ],
          content:
            'Loại A (nhầm Tahoe tăng tuyến tính +1 thay vì ×2 và sai Timeout của Reno); loại C (đếm lệch 1 vòng RTT); loại D (nhầm Reno chỉ cắt nửa khi Timeout!).',
        },
      ],
      pitfalls: [
        'Bẫy đáp án **D**: quên rằng khi gặp **Timeout**, TCP Reno cũng hạ `cwnd = 1 MSS` về Slow Start y hệt TCP Tahoe!',
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q18',
      number: 18,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP ở trạng thái ổn định có $\text{MSS} = 1\,400\ \text{bytes}$ và $\text{RTT} = 35\ \text{ms}$. Giả sử hiện tượng mất gói xảy ra đều đặn mỗi khi cửa sổ tắc nghẽn đạt cực đại $W = 60\ \text{MSS}$. Theo mô hình răng cưa ($0.75\,W/\text{RTT}$), thông lượng trung bình của kết nối TCP này bằng bao nhiêu **Mbps** ($1\ \text{Mbps} = 10^6\ \text{bps}$)?`,
      options: [
        { label: 'A', text: String.raw`$14.4\ \text{Mbps}$.`, isCorrect: true },
        { label: 'B', text: String.raw`$1.8\ \text{Mbps}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$19.2\ \text{Mbps}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$9.6\ \text{Mbps}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $W = 60 \times 1\,400 = 84\,000\ \text{bytes}$, áp dụng $\text{Avg Throughput} = \frac{3}{4}\cdot\frac{W}{\text{RTT}}$ ra đơn vị $\text{bytes/s}$.`,
        String.raw`Nhớ nhân $8$ để đổi từ $\text{bytes/s}$ sang $\text{bps}$ rồi chia $10^6$ ra $\text{Mbps}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính thông lượng trung bình TCP — Chọn A',
          formula: String.raw`\begin{aligned}
W &= 60 \times 1\,400 = 84\,000\ \text{bytes} \\
\text{Throughput}_{\text{B/s}} &= 0.75 \times \frac{84\,000}{0.035} = \frac{63\,000}{0.035} = 1\,800\,000\ \text{B/s} \\
\text{Throughput}_{\text{bps}} &= 1\,800\,000 \times 8 = 14.4 \times 10^6\ \text{bps} = 14.4\ \text{Mbps}
\end{aligned}`,
          condition:
            'Loại B (quên nhân 8 từ MB/s sang Mbps); loại C (quên hệ số 0.75 nên tính ra tốc độ đỉnh 19.2 Mbps); loại D (dùng nhầm 0.5 thay vì 0.75).',
        },
      ],
      pitfalls: [
        'Bẫy đáp án **B** (' + '`1.8`' + ' là ' + '`MB/s`' + ', KHÔNG phải ' + '`Mbps`' + String.raw`!): quên nhân $8$ khi đổi Byte sang bit.`,
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 4 (Q19–Q24) -----------------------
    {
      id: 'mock-csc10008-e2-q19',
      number: 19,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một **IPv4 Datagram** có tổng chiều dài $2\,400\ \text{bytes}$ (Header IP chuẩn $20\ \text{bytes}$, không có IP Options, ` + '`ID = 4210`' + String.raw`) đi qua một liên kết có $\text{MTU} = 620\ \text{bytes}$. Gói tin bị phân thành bao nhiêu mảnh, và bộ thông số ` + '`(Total Length, Data, MF, Fragment Offset)`' + String.raw` của **mảnh cuối cùng** là bao nhiêu?`,
      options: [
        { label: 'A', text: '`4` mảnh · Mảnh cuối: `(620, 600, MF = 0, Offset = 225)`.', isCorrect: false },
        { label: 'B', text: '`4` mảnh · Mảnh cuối: `(580, 560, MF = 0, Offset = 225)`.', isCorrect: false },
        { label: 'C', text: '`4` mảnh · Mảnh cuối: `(600, 580, MF = 0, Offset = 225)`.', isCorrect: true },
        { label: 'D', text: '`4` mảnh · Mảnh cuối: `(600, 580, MF = 0, Offset = 1800)`.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Trừ $20\ \text{B}$ IP Header khỏi Datagram gốc: $D = 2\,400 - 20 = 2\,380\ \text{bytes}$.`,
        String.raw`Kiểm tra $P_{\max} = 620 - 20 = 600\ \text{B}$ ($600 / 8 = 75$ chia hết cho $8$!) $\implies 2\,380 = 600 \times 3 + 580$, mảnh cuối có ` + '`Total Length = 580 + 20 = 600`' + String.raw`, ` + '`Offset = 1800 / 8 = 225`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng phân mảnh 4 gói cho IPv4 Datagram 2400 B qua MTU 620 B — Chọn C',
          headers: ['Mảnh', 'Data (B)', 'Total Length (B)', 'MF', 'Fragment Offset (÷8)'],
          rows: [
            ['Mảnh 1', '`600` (byte `0..599`)', '`620`', '`1`', '`0`'],
            ['Mảnh 2', '`600` (byte `600..1199`)', '`620`', '`1`', '`75` (`600/8`)'],
            ['Mảnh 3', '`600` (byte `1200..1799`)', '`620`', '`1`', '`150` (`1200/8`)'],
            ['**Mảnh 4**', '**`580`** (byte `1800..2379`)', '**`600`** (`580+20`)', '**`0`**', '**`225`** (`1800/8`)'],
          ],
          content:
            'Loại A (quên trừ 20 B IP Header từ gói gốc 2400 B); loại B (trừ nhầm 20 B hai lần); loại D (quên chia 8 cho trường Fragment Offset).',
        },
      ],
      pitfalls: [
        'Bẫy đáp án **A** (quên trừ `20 B` IP Header từ `2400 B`) và bẫy **D** (ghi `1800` byte thay vì `1800 / 8 = 225`).',
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q20',
      number: 20,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một gói tin IPv4 Datagram dài $1\,860\ \text{bytes}$ (Header chuẩn $20\ \text{bytes}$, không có Options) đi qua một liên kết có $\text{MTU} = 550\ \text{bytes}$. Kích thước dữ liệu cực đại mỗi mảnh không cuối $P_{\max}$ và cặp thông số ` + '`(Total Length, MF, Offset)`' + String.raw` của **Mảnh 2** và **Mảnh cuối cùng** lần lượt là gì?`,
      options: [
        { label: 'A', text: String.raw`$P_{\max} = 530\ \text{B}$; Mảnh 2: ` + '`(550, 1, 66.25)`' + '; Mảnh 4: ' + '`(270, 0, 198.75)`' + '.', isCorrect: false },
        { label: 'B', text: String.raw`$P_{\max} = 528\ \text{B}$; Mảnh 2: ` + '`(548, 1, 66)`' + '; Mảnh 4: ' + '`(276, 0, 198)`' + '.', isCorrect: true },
        { label: 'C', text: String.raw`$P_{\max} = 528\ \text{B}$; Mảnh 2: ` + '`(548, 1, 66)`' + '; Mảnh 4: ' + '`(256, 0, 198)`' + '.', isCorrect: false },
        { label: 'D', text: String.raw`$P_{\max} = 520\ \text{B}$; Mảnh 2: ` + '`(540, 1, 65)`' + '; Mảnh 4: ' + '`(300, 0, 195)`' + '.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $D = 1\,860 - 20 = 1\,840\ \text{B}$. Vì $\text{MTU} - 20 = 530$ KHÔNG chia hết cho $8$, bắt buộc làm tròn xuống bội của $8$: $P_{\max} = \lfloor 530/8 \rfloor \times 8 = 66 \times 8 = 528\ \text{B}$.`,
        String.raw`Chia $1\,840 = 528 \times 3 + 256 \implies 4$ mảnh; Mảnh 2 có ` + '`Len=548, Off=66`' + String.raw`, Mảnh 4 có ` + '`Len=256+20=276, Off=1584/8=198`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Phân mảnh IPv4 khi MTU - 20 không chia hết cho 8 — Chọn B',
          formula: String.raw`\begin{aligned}
D &= 1\,860 - 20 = 1\,840\ \text{B}, \qquad P_{\max} = \left\lfloor \frac{550 - 20}{8} \right\rfloor \times 8 = 66 \times 8 = 528\ \text{B} \\
\text{Frag 2: } &\text{TotalLen} = 528 + 20 = 548,\ \text{MF} = 1,\ \text{Offset} = \frac{528}{8} = 66 \\
\text{Frag 4: } &D_4 = 1\,840 - 3 \times 528 = 256\ \text{B} \implies \text{TotalLen} = 276,\ \text{MF} = 0,\ \text{Offset} = \frac{1\,584}{8} = 198
\end{aligned}`,
          condition:
            'Loại A (Offset phải nguyên, không thể là 66.25); loại C (ghi nhầm Data 256 thay vì Total Length 276); loại D (làm tròn sai P_max thành 520 thay vì 528).',
        },
      ],
      pitfalls: [
        'Quên làm tròn `MTU - 20 = 530` xuống bội lớn nhất của `8` là `528`, hoặc quên cộng lại `20 B` Header vào `Data = 256 B` của mảnh cuối.',
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q21',
      number: 21,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho khối địa chỉ mạng **`172.16.32.0/20`**. Thực hiện chia mạng con theo kỹ thuật **VLSM** tối ưu từ lớn đến nhỏ nối tiếp nhau cho 7 phòng ban: **2 mạng cần 1,000 hosts**, **3 mạng cần 400 hosts**, và **2 mạng cần 120 hosts**. Địa chỉ mạng của **subnet thứ 7** (mạng 120 hosts thứ hai) và khối địa chỉ **còn dư** sau khi chia lần lượt là gì?',
      options: [
        { label: 'A', text: 'Subnet 7: `172.16.46.128/25` (Broadcast `.46.255`) · Còn dư: `172.16.47.0/24` (`256` IP).', isCorrect: true },
        { label: 'B', text: 'Subnet 7: `172.16.46.0/25` (Broadcast `.46.127`) · Còn dư: `172.16.46.128/25` (`128` IP).', isCorrect: false },
        { label: 'C', text: 'Subnet 7: `172.16.47.0/25` (Broadcast `.47.127`) · Còn dư: `172.16.47.128/25` (`128` IP).', isCorrect: false },
        { label: 'D', text: 'Không thể chia được vì tổng nhu cầu vượt quá 4,096 địa chỉ của mạng `/20`.', isCorrect: false },
      ],
      thinkingSteps: [
        'Xác định prefix theo số host giảm dần: `1000` → `/22` (`1024` IP, bước `4` ở O3); `400` → `/23` (`512` IP, bước `2` ở O3); `120` → `/25` (`128` IP, bước `128` ở O4).',
        String.raw`Cộng tổng IP sử dụng: $2 \times 1024 + 3 \times 512 + 2 \times 128 = 2048 + 1536 + 256 = 3840 \le 4096 \implies$ dư đúng $256$ IP (` + '`172.16.47.0/24`' + ').',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng phân bổ VLSM tối ưu từ `172.16.32.0/20` (`.32.0` – `.47.255`) — Chọn A',
          headers: ['Nhóm Subnet', 'Prefix (Mask)', 'Các Network ID nối tiếp', 'Phạm vi IP'],
          rows: [
            ['S1–S2 (2 × 1000h)', '`/22` (`.252.0`, bước 4 O3)', '`172.16.32.0/22`, `172.16.36.0/22`', '`.32.0` – `.39.255`'],
            ['S3–S5 (3 × 400h)', '`/23` (`.254.0`, bước 2 O3)', '`172.16.40.0/23`, `.42.0/23`, `.44.0/23`', '`.40.0` – `.45.255`'],
            ['S6 (120h #1)', '`/25` (`.255.128`, bước 128 O4)', '`172.16.46.0/25`', '`.46.0` – `.46.127`'],
            ['**S7 (120h #2)**', '`/25` (`.255.128`)', '**`172.16.46.128/25`**', '`.46.128` – `.46.255`'],
            ['Còn dư', '`/24` (`256` IP)', '`172.16.47.0/24`', '`.47.0` – `.47.255`'],
          ],
          content: 'Loại B (nhầm sang S6); loại C (tính lệch 1 đơn vị ở octet 3); loại D (tổng dùng 3840 < 4096 nên chia dư 256 IP).',
        },
      ],
      pitfalls: [
        'Cộng nhầm bước nhảy ở octet 3: `32 + 2×4 + 3×2 = 32 + 8 + 6 = 46`, nên nhóm `/25` bắt đầu từ `172.16.46.0`.',
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q22',
      number: 22,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Chia đều mạng **' + '`203.162.4.0/24`' + String.raw`** thành **6 mạng con** có kích thước bằng nhau (số subnet dư để dự phòng). Số bit mượn $n$, Subnet Mask mới, số host khả dụng mỗi subnet và cặp ` + '`(Network ID, Broadcast)`' + ' của **subnet thứ 5** (tính từ subnet thứ 1 bắt đầu ở ' + '`.0`' + ') lần lượt là gì?',
      options: [
        { label: 'A', text: String.raw`$n = 3$, Mask ` + '`255.255.255.224`' + ' (' + '`/27`' + '), ' + '`30`' + ' host/subnet; Subnet #5: ' + '`203.162.4.160`' + ' – ' + '`203.162.4.191`' + '.', isCorrect: false },
        { label: 'B', text: String.raw`$n = 2$, Mask ` + '`255.255.255.192`' + ' (' + '`/26`' + '), ' + '`62`' + ' host/subnet; Subnet #5: ' + '`203.162.4.128`' + ' – ' + '`203.162.4.191`' + '.', isCorrect: false },
        { label: 'C', text: String.raw`$n = 3$, Mask ` + '`255.255.255.224`' + ' (' + '`/27`' + '), ' + '`32`' + ' host/subnet; Subnet #5: ' + '`203.162.4.128`' + ' – ' + '`203.162.4.159`' + '.', isCorrect: false },
        { label: 'D', text: String.raw`$n = 3$, Mask ` + '`255.255.255.224`' + ' (' + '`/27`' + '), ' + '`30`' + ' host/subnet; Subnet #5: ' + '`203.162.4.128`' + ' – ' + '`203.162.4.159`' + '.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Giải $2^n \ge 6$: $2^2 = 4 < 6 \le 2^3 = 8 \implies n = 3$ bit mượn, Prefix ` + '`/27`' + ' (' + '`255.255.255.224`' + String.raw`), Block size $= 32$, số host $= 2^5 - 2 = 30$.`,
        String.raw`Subnet thứ $k$ bắt đầu ở $(k - 1) \times 32$: Subnet #5 bắt đầu tại $4 \times 32 = 128 \implies$ ` + '`203.162.4.128`' + ' đến Broadcast ' + '`203.162.4.159`' + '.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Kiểm chứng chia subnet `203.162.4.0/24` — Chọn D',
          items: [
            String.raw`Mượn $n = 3$ bit từ ` + '`/24`' + String.raw` $\implies$ ` + '`/27`' + ' (' + '`255.255.255.224`' + String.raw`), tạo $8$ subnet (dùng 6, dư 2), mỗi subnet có $2^5 - 2 = 30$ host khả dụng (loại B và C).`,
            'Liệt kê tuần tự (Block `32`): #1 `.0–.31`, #2 `.32–.63`, #3 `.64–.95`, #4 `.96–.127`, **#5 `203.162.4.128/27` (Broadcast `203.162.4.159`)** (loại A vì `.160` là subnet #6).',
          ],
        },
      ],
      pitfalls: [
        String.raw`Bẫy lệch chỉ số: lấy $5 \times 32 = 160$ (rơi vào đáp án A) thay vì $(5 - 1) \times 32 = 128$.`,
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q23',
      number: 23,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho địa chỉ IPv6 dạng đầy đủ: `fe80:0000:0000:0000:0202:b3ff:fe1e:8329`. Áp dụng đúng quy tắc rút gọn **RFC 5952** (`IPaddress.pdf`), dạng rút gọn **CHUẨN NHẤT**, số nhóm `0000` được nén bởi dấu `::` và **loại địa chỉ IPv6** tương ứng của địa chỉ trên là gì?',
      options: [
        { label: 'A', text: '`fe80::22:b3ff:fe1e:8329` · nén `3` nhóm `0000` · thuộc loại **Link-Local (`fe80::/10`)**.', isCorrect: false },
        { label: 'B', text: '`fe80::202:b3ff:fe1e:8329` · nén `3` nhóm `0000` · thuộc loại **Link-Local (`fe80::/10`)**.', isCorrect: true },
        { label: 'C', text: '`fe80::202:b3ff:fe1e:8329` · nén `3` nhóm `0000` · thuộc loại **Global Unicast (`2000::/3`)**.', isCorrect: false },
        { label: 'D', text: '`fe80:0::202:b3ff:fe1e:8329` · nén `2` nhóm `0000` · thuộc loại **Unique Local (`fc00::/7`)**.', isCorrect: false },
      ],
      thinkingSteps: [
        'Bước 1 (Bỏ số `0` đứng đầu mỗi nhóm 16-bit, KHÔNG xóa số `0` ở giữa hay cuối): `fe80:0:0:0:202:b3ff:fe1e:8329` (lưu ý `0202 → 202`, không phải `22`!).',
        'Bước 2 (Nén chuỗi nhóm `0` liên tiếp dài nhất bằng `::` tối đa 1 lần): nén trọn `3` nhóm `0:0:0` thành `fe80::202:b3ff:fe1e:8329`; kiểm tra ngược `5` nhóm tường minh + `3` nhóm nén = `8` nhóm (`128 bit`). Tiền tố `fe80::/10` là **Link-Local**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Kiểm chứng rút gọn IPv6 RFC 5952 và phân loại Link-Local — Chọn B',
          items: [
            '**Chọn B (`fe80::202:b3ff:fe1e:8329`):** Bỏ số `0` đầu nhóm `0202 → 202` (giữ nguyên số `0` ở giữa), nén cả `3` nhóm `0000` liên tiếp thành `::`; mở rộng ngược lại thu đúng `8` nhóm `fe80:0000:0000:0000:0202:b3ff:fe1e:8329`. Tiền tố `fe80::/10` định danh địa chỉ **Link-Local** (chỉ có hiệu lực trong liên kết cục bộ, Router không chuyển tiếp).',
            '**Loại A:** Xóa sai chữ số `0` nằm giữa nhóm `0202` thành `22`.',
            '**Loại C:** Nhầm tiền tố `fe80::/10` (Link-Local) sang Global Unicast (`2000::/3`).',
            '**Loại D:** Không nén trọn chuỗi `3` nhóm `0000` liên tiếp theo RFC 5952 và nhầm sang Unique Local (`fc00::/7`).',
          ],
        },
      ],
      pitfalls: [
        'Bẫy kinh điển khi rút gọn IPv6: xóa nhầm số `0` ở **giữa hoặc cuối** nhóm (`0202` → `22` ở đáp án A) hoặc nhầm dải **Link-Local (`fe80::/10`)** với Global Unicast (`2000::/3`) / Unique Local (`fc00::/7`).',
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q24',
      number: 24,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong mạng LAN `192.168.10.0/24` đi ra Internet qua một **NAT Router** có địa chỉ WAN Public là `113.161.72.5`, máy trạm `192.168.10.25` mở kết nối HTTPS từ cổng nguồn `41230` tới Web Server `93.184.216.34` cổng `443`. NAT Router ánh xạ phiên này sang cổng WAN `60012`. Cặp `(Src IP:Port → Dst IP:Port)` của gói tin ở **Bước 2 (NAT đẩy ra WAN)** và **Bước 4 (NAT chuyển gói phản hồi vào LAN)** lần lượt là gì?',
      options: [
        { label: 'A', text: 'Bước 2: `113.161.72.5:60012 → 93.184.216.34:443` · Bước 4: `113.161.72.5:60012 → 192.168.10.25:41230`.', isCorrect: false },
        { label: 'B', text: 'Bước 2: `192.168.10.25:41230 → 113.161.72.5:60012` · Bước 4: `93.184.216.34:443 → 192.168.10.25:41230`.', isCorrect: false },
        { label: 'C', text: 'Bước 2: `113.161.72.5:60012 → 93.184.216.34:443` · Bước 4: `93.184.216.34:443 → 192.168.10.25:41230`.', isCorrect: true },
        { label: 'D', text: 'Bước 2: `113.161.72.5:41230 → 93.184.216.34:60012` · Bước 4: `93.184.216.34:443 → 113.161.72.5:60012`.', isCorrect: false },
      ],
      thinkingSteps: [
        'Chiều đi ra (Bước 2): NAT **chỉ thay Source** `(LAN IP:Port)` bằng `(WAN IP:WAN Port)` và giữ nguyên Destination là Web Server `93.184.216.34:443`.',
        'Chiều quay về (Bước 4): NAT **chỉ thay Destination** `(WAN IP:WAN Port)` về `(LAN IP:Port)` và giữ nguyên Source là Web Server `93.184.216.34:443`!',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Truy vết 4 bước dịch địa chỉ qua NAT Translation Table — Chọn C',
          headers: ['Bước', 'Chặng', 'Source IP:Port', 'Destination IP:Port'],
          rows: [
            ['1', 'Host → NAT (LAN)', '`192.168.10.25:41230`', '`93.184.216.34:443`'],
            ['**2**', '**NAT → Server (WAN)**', '**`113.161.72.5:60012`**', '**`93.184.216.34:443`**'],
            ['3', 'Server → NAT (WAN)', '`93.184.216.34:443`', '`113.161.72.5:60012`'],
            ['**4**', '**NAT → Host (LAN)**', '**`93.184.216.34:443`**', '**`192.168.10.25:41230`**'],
          ],
          content: 'Loại A (NAT không đổi Source của Web Server ở Bước 4); loại B, D (đổi sai trường đích/nguồn hoặc nhầm Bước 3 với Bước 4).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 5 (Q25–Q30) -----------------------
    {
      id: 'mock-csc10008-e2-q25',
      number: 25,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Trong thuật toán kiểm tra lỗi **CRC**, cho chuỗi dữ liệu $D = \texttt{11010110}$ ($8$ bit) và chuỗi bit sinh $G = \texttt{10011}$ (tương ứng đa thức $G(x) = x^4 + x + 1$, bậc $r = 4$). Phần dư CRC $R$ ($4$ bit) và khung truyền đi $T = D \parallel R$ lần lượt là gì?`,
      options: [
        { label: 'A', text: String.raw`$R = \texttt{0110}$ và $T = \texttt{110101100110}$.`, isCorrect: true },
        { label: 'B', text: String.raw`$R = \texttt{1110}$ và $T = \texttt{110101101110}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$R = \texttt{0101}$ và $T = \texttt{110101100101}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$R = \texttt{00110}$ và $T = \texttt{1101011000110}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Chuỗi sinh $G = \texttt{10011}$ có $5$ bit $\implies$ bậc $r = 4$ bit (loại ngay D có $5$ bit dư!): nối thêm đúng $4$ số ` + '`0`' + String.raw` vào sau $D$ thành ` + '`110101100000`' + '.',
        'Chia modulo-2 (dùng XOR không mượn) cho ' + '`10011`' + String.raw` cho tới khi hết bit hạ xuống để thu $4$ bit dư $R$.`,
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Truy vết chia Modulo-2 (XOR) của `110101100000` cho `10011` — Chọn A',
          language: 'text',
          code: `D * 2^4 = 110101100000,  G = 10011 (r = 4)
  Bước 1: 11010 XOR 10011 = 01001  -> hạ '1' -> 10011
  Bước 2: 10011 XOR 10011 = 00000  -> hạ '1','0','0','0','0' -> 10000
  Bước 3: 10000 XOR 10011 = 00011  -> hạ '0' cuối -> 00110 (chỉ còn 4 bit dư!)
  ==> R = 0110,  T = 110101100110 (kiểm tra T mod2 10011 = 0000).
  Chọn A; loại B, C (tính sai XOR); loại D (nhầm r = 5 thay vì 4).`,
        },
      ],
      pitfalls: [
        String.raw`Nhầm $r$ bằng độ dài $G$ ($5$) thay vì $\text{len}(G) - 1 = 4$, hoặc quên đệm số ` + '`0`' + ' phía trước phần dư (' + '`110`' + String.raw` $\to$ ` + '`0110`' + ').',
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q26',
      number: 26,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Theo **Mã Hamming $(7, 4)$ quy ước Lẻ (Odd Parity)** (` + '`HammingCode.pdf`' + ' Cách 1 — tổng số bit ' + '`1`' + ' hợp lệ trong mỗi nhóm kiểm tra là **số lẻ**, đánh số vị trí ' + '`1..7`' + String.raw` từ trái sang phải), bên nhận thu được chuỗi $7$ bit **` + '`0100010`' + '** (biết có tối đa 1 bit lỗi). Bit bị lỗi nằm ở **vị trí nào** và **chuỗi dữ liệu gốc 4 bit (' + '`d3 d5 d6 d7`' + ')** là gì?',
      options: [
        { label: 'A', text: 'Lỗi tại vị trí ' + '`4`' + String.raw` ($p_4$) · Dữ liệu gốc ` + '`0010`' + '.', isCorrect: false },
        { label: 'B', text: 'Lỗi tại vị trí ' + '`6`' + String.raw` ($d_6$) · Dữ liệu gốc ` + '`0000`' + '.', isCorrect: false },
        { label: 'C', text: 'Không có lỗi · Dữ liệu gốc `0010`.', isCorrect: false },
        { label: 'D', text: 'Lỗi tại vị trí ' + '`3`' + String.raw` ($d_3$) · Dữ liệu gốc ` + '`1010`' + '.', isCorrect: true },
      ],
      thinkingSteps: [
        'Gán vị trí `1..7` cho `0 1 0 0 0 1 0`: chú ý quy ước **Odd Parity** nên nhóm có số bit `1` **CHẴN** là nhóm bị lỗi (`k_i = 1`).',
        'Tính 3 nhóm ' + '`p1(1,3,5,7)`' + ', ' + '`p2(2,3,6,7)`' + ', ' + '`p4(4,5,6,7)`' + String.raw`, rồi ghép syndrome $(k_2 k_1 k_0)_2$ đúng thứ tự từ trọng số cao đến thấp!`,
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Kiểm tra 3 nhóm Odd Parity trên `0 1 0 0 0 1 0` — Chọn D',
          headers: ['Nhóm Parity', 'Các vị trí', 'Bit nhận', 'Số bit `1`', 'Trạng thái (Odd)', 'Hệ số'],
          rows: [
            [String.raw`$p_1$ ($2^0=1$)`, '`1, 3, 5, 7`', '`0, 0, 0, 0`', '`0` (chẵn)', '**LỖI**', String.raw`$k_0 = 1$`],
            [String.raw`$p_2$ ($2^1=2$)`, '`2, 3, 6, 7`', '`1, 0, 1, 0`', '`2` (chẵn)', '**LỖI**', String.raw`$k_1 = 1$`],
            [String.raw`$p_4$ ($2^2=4$)`, '`4, 5, 6, 7`', '`0, 0, 1, 0`', '`1` (lẻ)', 'Đúng', String.raw`$k_2 = 0$`],
          ],
          content:
            String.raw`Syndrome $= (k_2 k_1 k_0)_2 = (011)_2 = 1 + 2 = 3$. Đảo bit vị trí ` + '`3`' + ' (' + '`0 → 1`' + ') được ' + '`0110010`' + ' → dữ liệu gốc ' + '`(d3 d5 d6 d7) = 1010`' + '. Loại A (nhầm sang Even Parity); loại B (đọc ngược syndrome thành ' + '`110 = 6`' + '); loại C (bỏ sót lỗi).',
        },
      ],
      pitfalls: [
        'Hai bẫy kinh điển: áp dụng nhầm **Even Parity** (ra vị trí `4`, bẫy A) hoặc đọc ngược bit syndrome thành `(k0 k1 k2)_2 = 6` (bẫy B).',
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q27',
      number: 27,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Xét **Mã Hamming $11$ bit ($d = 7$ bit dữ liệu, $p = 4$ bit parity)** theo quy ước **Odd Parity** (đánh số vị trí ` + '`1..11`' + ' từ trái sang phải, parity đặt tại ' + '`1, 2, 4, 8`' + '). Bên nhận thu được từ mã **' + '`11110110011`' + String.raw`** (biết có đúng 1 bit bị lỗi). Những nhóm parity nào báo lỗi, vị trí bit bị lỗi và chuỗi dữ liệu gốc $7$ bit (` + '`d3 d5 d6 d7 d9 d10 d11`' + ') lần lượt là gì?',
      options: [
        { label: 'A', text: String.raw`Chỉ $p_4$ sai → lỗi vị trí ` + '`4`' + String.raw` ($p_4$) · Dữ liệu gốc ` + '`1011011`' + '.', isCorrect: false },
        { label: 'B', text: String.raw`$p_1, p_8$ sai → lỗi vị trí ` + '`9`' + String.raw` ($d_9$) · Dữ liệu gốc ` + '`1011111`' + '.', isCorrect: false },
        { label: 'C', text: String.raw`$p_1, p_2, p_8$ sai → lỗi vị trí ` + '`11`' + String.raw` ($d_{11}$) · Dữ liệu gốc ` + '`1011010`' + '.', isCorrect: true },
        { label: 'D', text: String.raw`$p_1, p_2, p_4, p_8$ đều sai → lỗi không thể định vị.`, isCorrect: false },
      ],
      thinkingSteps: [
        'Đánh số ' + '`1..11`' + ' cho ' + '`1 1 1 1  0 1 1 0  0 1 1`' + String.raw`: nhớ quy tắc kiểm tra $p_1(1,3,5,7,9,11)$, $p_2(2,3,6,7,10,11)$, $p_4(4,5,6,7)$, $p_8(8,9,10,11)$.`,
        'Theo **Odd Parity**, nhóm có tổng số bit `1` là **CHẴN** thì báo lỗi → cộng chỉ số các nhóm báo lỗi để ra vị trí bit hỏng.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Kiểm tra 4 nhóm Odd Parity trên từ mã 11-bit `11110110011` — Chọn C',
          headers: ['Parity', 'Vị trí kiểm tra', 'Các bit nhận', 'Số bit `1`', 'Kết luận (Odd)'],
          rows: [
            [String.raw`$p_1$ (1)`, '`1, 3, 5, 7, 9, 11`', '`1, 1, 0, 1, 0, 1`', '`4` (chẵn)', '**Sai (`+1`)**'],
            [String.raw`$p_2$ (2)`, '`2, 3, 6, 7, 10, 11`', '`1, 1, 1, 1, 1, 1`', '`6` (chẵn)', '**Sai (`+2`)**'],
            [String.raw`$p_4$ (4)`, '`4, 5, 6, 7`', '`1, 0, 1, 1`', '`3` (lẻ)', 'Đúng'],
            [String.raw`$p_8$ (8)`, '`8, 9, 10, 11`', '`0, 0, 1, 1`', '`2` (chẵn)', '**Sai (`+8`)**'],
          ],
          content:
            String.raw`Vị trí lỗi $= 1 + 2 + 8 = 11$ ($d_{11}$). Đảo vị trí ` + '`11`' + ' (' + '`1 → 0`' + ') thu từ mã đúng ' + '`11110110010`' + String.raw` và dữ liệu $7$ bit ` + '`(d3,d5,d6,d7,d9,d10,d11) = 1011010`' + '. Loại A (giải nhầm bằng Even Parity); loại B, D (đếm sai bit ' + '`1`' + ').',
        },
      ],
      pitfalls: [
        String.raw`Bẫy đáp án **A**: nhầm quy ước Even Parity khiến chỉ riêng $p_4$ (` + '`3`' + ' bit ' + '`1`' + ') bị đánh lỗi.',
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q28',
      number: 28,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một phiên TCP đang ở trạng thái `ESTABLISHED` (không còn dữ liệu ứng dụng chờ gửi thêm): Client (đang ở `Seq = 5000`) chủ động gọi `close()` để đóng kết nối theo quy trình **TCP 4-Way Teardown** với Server (đang ở `Seq = 8200`). Phương án nào mô tả **CHÍNH XÁC** chuỗi 4 bước đóng kết nối `(Flag, Seq/Ack)` và vai trò các cờ trong **6 cờ TCP Header (`URG, ACK, PSH, RST, SYN, FIN`)**?',
      options: [
        { label: 'A', text: 'Chuỗi 4 bước: `(1) FIN (Seq=5000) → (2) ACK (Ack=5000) → (3) FIN (Seq=8200) → (4) ACK (Ack=8200)`; cờ `RST` dùng để đóng kết nối bình thường thay cho `FIN`.', isCorrect: false },
        { label: 'B', text: 'Chuỗi 4 bước: `(1) FIN (Seq=5000) → (2) ACK (Ack=5001) → (3) FIN (Seq=8200) → (4) ACK (Ack=8201)` (Client chờ ở `TIME_WAIT`); trong 6 cờ TCP, `FIN` đóng kết nối bình thường từng chiều, `RST` ngắt/thiết lập lại kết nối khẩn cấp, `SYN` thiết lập kết nối, `ACK` xác nhận `Acknowledgment Number` hợp lệ, `PSH` đẩy dữ liệu ngay lên ứng dụng và `URG` báo `Urgent Pointer` hợp lệ.', isCorrect: true },
        { label: 'C', text: 'Chuỗi 4 bước: `(1) RST (Seq=5000) → (2) ACK (Ack=5001) → (3) FIN (Seq=8200) → (4) ACK (Ack=8201)`; trong đó cờ `URG` yêu cầu đẩy dữ liệu ngay lên ứng dụng còn `PSH` chỉ dữ liệu khẩn cấp.', isCorrect: false },
        { label: 'D', text: 'Chuỗi 4 bước: `(1) FIN (Seq=5000) → (2) SYN-ACK (Ack=5001) → (3) FIN (Seq=8200) → (4) ACK (Ack=8201)`; ngay sau bước 4 Client chuyển thẳng về `CLOSED` mà không cần `TIME_WAIT`.', isCorrect: false },
      ],
      thinkingSteps: [
        'Kiểm tra số học cờ `FIN`: dù không mang payload ứng dụng, mỗi gói `FIN` tiêu tốn đúng `1` số thứ tự ảo → `Ack` phản hồi cho `FIN(Seq=5000)` phải là `5001`, và `Ack` phản hồi cho `FIN(Seq=8200)` phải là `8201` (loại A).',
        'Đối chiếu vai trò 6 cờ TCP (`MMT.pdf` & `Transportlayer.pdf`): `FIN` = đóng kết nối bình thường, `RST` = ngắt/reset kết nối bất thường, `SYN` = thiết lập, `ACK` = xác nhận hợp lệ, `PSH` = đẩy dữ liệu ngay lên ứng dụng, `URG` = báo dữ liệu khẩn cấp hợp lệ.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Truy vết 4 bước TCP 4-Way Teardown & Vai trò 6 cờ TCP — Chọn B',
          headers: ['Bước', 'Chiều gửi', 'Cờ & Số thứ tự', 'Trạng thái sau bước'],
          rows: [
            ['1', 'Client → Server', '`FIN = 1, Seq = 5000`', 'Client: `FIN_WAIT_1`'],
            ['2', 'Server → Client', '`ACK = 1, Ack = 5001` (`+1` cho `FIN`)', 'Server: `CLOSE_WAIT` · Client: `FIN_WAIT_2`'],
            ['3', 'Server → Client', '`FIN = 1, Seq = 8200`', 'Server: `LAST_ACK`'],
            ['4', 'Client → Server', '`ACK = 1, Ack = 8201` (`+1` cho `FIN`)', 'Client: `TIME_WAIT` (`2×MSL`) → `CLOSED`; Server: `CLOSED`'],
          ],
          content:
            'Chọn B. Loại A (quên FIN tiêu tốn 1 số thứ tự và nhầm vai trò RST); loại C (đóng bình thường không dùng RST và đảo ngược PSH/URG); loại D (bước 2 không bật SYN và bỏ sót trạng thái TIME_WAIT của Client).',
        },
      ],
      pitfalls: [
        'Quên rằng cờ `FIN` tiêu tốn `1` số thứ tự (`Ack = Seq + 1`), hoặc nhầm lẫn cặp cờ `FIN` (đóng bình thường từng chiều) vs `RST` (ngắt/reset khẩn cấp) và `PSH` vs `URG`.',
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q29',
      number: 29,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Theo bảng phân loại **6 dịch vụ tầng Application** trong học liệu (`MMT.pdf` tr. 12) kết hợp kiến thức quản trị tên miền Internet, phương án nào ghép cặp **CHÍNH XÁC** nhóm dịch vụ chạy **TCP** / **UDP** và vai trò của tổ chức **ICANN**?',
      options: [
        { label: 'A', text: '**TCP:** Web (`HTTP/HTTPS`), Email (`SMTP/POP3/IMAP`), Truyền tệp (`FTP`) · **UDP:** Voice/Video (`VoIP/Streaming`), Game online, truy vấn `DNS` · **ICANN:** điều phối quản lý hệ thống tên miền toàn cầu (Root DNS, TLD) và phân bổ không gian địa chỉ IP.', isCorrect: true },
        { label: 'B', text: '**TCP:** Web (`HTTP/HTTPS`), Email (`SMTP/POP3/IMAP`), Game online · **UDP:** Truyền tệp (`FTP`), Voice/Video (`VoIP/Streaming`), `DNS` · **ICANN:** điều phối quản lý hệ thống tên miền toàn cầu và địa chỉ IP.', isCorrect: false },
        { label: 'C', text: '**TCP:** Web (`HTTP/HTTPS`), Email (`SMTP/POP3/IMAP`), Truyền tệp (`FTP`) · **UDP:** Voice/Video (`VoIP/Streaming`), Game online, `DNS` · **ICANN:** ban hành chuẩn khung Ethernet `802.3` và tiêu chuẩn HTML/CSS.', isCorrect: false },
        { label: 'D', text: '**TCP:** Email (`SMTP/POP3/IMAP`), Truyền tệp (`FTP`), Voice/Video (`VoIP`) · **UDP:** Web (`HTTP/1.1`), Game online, `DNS` · **ICANN:** là trạm trung chuyển Internet nội địa Việt Nam kết nối các Local ISP.', isCorrect: false },
      ],
      thinkingSteps: [
        'Đối chiếu bảng 6 dịch vụ tầng Application (`MMT.pdf` tr. 12): 3 dịch vụ không chấp nhận mất dữ liệu (`Web`, `Email`, `FTP`) dùng **TCP**; 3 dịch vụ ưu tiên độ trễ thấp (`Voice/Video VoIP–Streaming`, `Game online`, `truy vấn DNS`) dùng **UDP**.',
        'Xác minh tổ chức **ICANN**: quản lý không gian tên miền toàn cầu (Root DNS, TLD) và điều phối phân bổ IP (qua các RIRs) — KHÔNG phải IEEE (`802.3`), W3C (`HTML/CSS`) hay VNIX.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đối chiếu 6 dịch vụ Application (`MMT.pdf` tr. 12) & Vai trò ICANN — Chọn A',
          items: [
            '**Chọn A:** Ghép đúng 100% 3 dịch vụ chạy **TCP** (`Web, Email, FTP`), 3 dịch vụ chạy **UDP** (`VoIP/Streaming, Game online, DNS query`) và vai trò quản lý tên miền/IP toàn cầu của **ICANN**.',
            '**Loại B:** Đảo ngược giao vận của `FTP` (bắt buộc TCP vì không chấp nhận mất tệp) và `Game online` (ưu tiên UDP độ trễ thấp).',
            '**Loại C:** Gán nhầm chức năng của **IEEE** (`802.3`) và **W3C** (`HTML/CSS`) cho ICANN.',
            '**Loại D:** Xếp sai `HTTP/1.1` sang UDP, `VoIP` sang TCP và nhầm ICANN với **VNIX** (trạm trung chuyển Internet tại Việt Nam).',
          ],
        },
      ],
      pitfalls: [
        'Dễ nhầm `FTP` hoặc `HTTP/1.1` sang UDP, hoặc nhầm lẫn phạm vi trách nhiệm giữa các tổ chức **ICANN** (tên miền/IP), **IEEE** (`802.3`), **W3C** (Web) và **VNIX** (IXP Việt Nam).',
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q30',
      number: 30,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát sơ đồ mạng gồm 1 Router `R` nối với `SW1` (Switch Layer 2 đã chia thành **2 VLAN độc lập**: `VLAN 10` và `VLAN 20` theo chuẩn **IEEE 802.1Q**, kết nối lên `R` qua liên kết `802.1Q Trunk`) và `SW2` (Switch Layer 2 dùng mặc định 1 VLAN cho khu máy chủ) như hình dưới đây. Hãy xác định **(1) Tổng số Broadcast Domain (BD)** của toàn hệ thống, **(2) Phạm vi nhận gói `ARP Request` (Broadcast)** do `PC1` phát ra, và **(3) Điều kiện để `PC1` (`VLAN 10`) giao tiếp với `PC3` (`VLAN 20`)**?',
      promptDiagram: `flowchart LR
    PC1["PC1 (VLAN 10)"] --- SW1["SW1 (Switch L2 - 802.1Q)"]
    PC2["PC2 (VLAN 10)"] --- SW1
    PC3["PC3 (VLAN 20)"] --- SW1
    PC4["PC4 (VLAN 20)"] --- SW1
    SW1 ===|"802.1Q Trunk (VLAN 10 & 20)"| R["Router R (Layer 3)"]
    R ---|"G0/1 (Mang Server)"| SW2["SW2 (Switch L2 - 1 VLAN)"]
    SW2 --- SRV1["SRV1"]
    SW2 --- SRV2["SRV2"]
    SW2 --- SRV3["SRV3"]`,
      options: [
        { label: 'A', text: 'Tổng **`2` BD** (do `R` có 2 cổng vật lý); gói ARP từ `PC1` tới `PC2, PC3, PC4`; `PC1` và `PC3` cùng cắm trên `SW1` nên giao tiếp trực tiếp ở Tầng 2 mà không cần `Router R`.', isCorrect: false },
        { label: 'B', text: 'Tổng **`7` BD** (mỗi cổng Switch là 1 BD riêng); gói ARP từ `PC1` không tới được `PC2`; `PC1` muốn liên lạc với `PC2` phải đi qua `Router R`.', isCorrect: false },
        { label: 'C', text: 'Tổng **`3` BD**; gói ARP từ `PC1` lan sang cả `PC3` và `PC4` vì cùng gắn trên thiết bị `SW1`, chỉ bị chặn lại trước nhánh `SW2`.', isCorrect: false },
        { label: 'D', text: 'Tổng **`3` BD** (`VLAN 10`, `VLAN 20` và nhánh `SW2`); gói ARP Broadcast từ `PC1` chỉ tới `PC2` (và cổng logic VLAN 10 của `R`); để `PC1` (`VLAN 10`) giao tiếp với `PC3` (`VLAN 20`) bắt buộc phải đi qua **Router `R` (hoặc Switch Layer 3)**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Đếm Broadcast Domain (BD): trên `SW1`, chuẩn `IEEE 802.1Q` chia 1 Switch vật lý thành `2` VLAN độc lập (`VLAN 10` và `VLAN 20`) → tách thành **`2` BD** riêng biệt; bên nhánh `SW2` (chưa chia VLAN, gắn vào cổng `G0/1` của Router `R`) tạo thành **`1` BD** → tổng cộng **`2 + 1 = 3` BD**.',
        'Cô lập VLAN: hai máy khác VLAN (`PC1` thuộc VLAN 10, `PC3` thuộc VLAN 20) thuộc 2 Broadcast Domain và 2 mạng logic khác nhau nên gói Broadcast tầng 2 bị chặn hoàn toàn giữa chúng; muốn giao tiếp liên VLAN bắt buộc phải định tuyến qua **Router `R` (hoặc Switch Layer 3)**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Kiểm chứng đếm Broadcast Domain & Giao tiếp liên VLAN (802.1Q) — Chọn D',
          items: [
            '**Số Broadcast Domain = `3`:** (1) `VLAN 10` (`PC1, PC2` + sub-interface VLAN 10 trên `R`); (2) `VLAN 20` (`PC3, PC4` + sub-interface VLAN 20 trên `R`); (3) Nhánh `SW2` (`SRV1, SRV2, SRV3` + cổng `G0/1` của `R`). Loại A (quên VLAN tách BD ngay trên `SW1`) và B (Switch L2 không tách mỗi cổng Access cùng VLAN thành BD riêng).',
            '**Phạm vi Broadcast & Liên VLAN:** Gói `ARP Request` từ `PC1` chỉ lan trong `VLAN 10` (tới `PC2` và cổng logic VLAN 10 của `R`), không tràn sang `VLAN 20` hay `SW2` (loại C). Vì khác VLAN tương đương khác mạng logic, `PC1` (`VLAN 10`) giao tiếp với `PC3` (`VLAN 20`) bắt buộc đi qua **Router `R` (hoặc Switch Layer 3)** để thực hiện định tuyến liên VLAN (*Inter-VLAN Routing*).',
          ],
        },
      ],
      pitfalls: [
        'Hai ngộ nhận phổ biến về VLAN: tưởng 2 máy cắm chung 1 Switch L2 nhưng khác VLAN vẫn nhận được Broadcast của nhau hoặc giao tiếp trực tiếp ở Tầng 2 mà không cần Router/Switch L3.',
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // =========================================================================
    // PHẦN II — TRẮC NGHIỆM NHIỀU LỰA CHỌN (CÂU 31–80 · 0.125đ/câu = 6.25đ)
    // Mỗi câu có đúng 2 hoặc 3 đáp án đúng · Chọn đúng & đủ mới đạt điểm
    // Phân bổ: Ch.1 (Q31–39: 9) · Ch.2 (Q40–50: 11) · Ch.3 (Q51–60: 10) · Ch.4 (Q61–70: 10) · Ch.5 (Q71–80: 10)
    // =========================================================================

    // ----------------------- CHƯƠNG 1 (Q31–Q39 · 9 câu) -----------------------
    {
      id: 'mock-csc10008-e2-q31',
      number: 31,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc phân cấp Internet, vai trò của **Giao thức (Protocol)** và phân biệt khái niệm **Routing** vs **Forwarding** trong Network Core (`01 - Overview.pdf`):',
      options: [
        { label: 'A', text: 'Internet tổ chức phân cấp gồm **Tier-1 ISP** (cấp quốc gia/quốc tế), **Tier-2 ISP** (cấp vùng) và **Tier-3 / Local ISP** kết nối trực tiếp tới người dùng cuối; tại Việt Nam các ISP kết nối qua trạm trung chuyển **VNIX**.', isCorrect: true },
        { label: 'B', text: '**Routing (Định tuyến)** là quá trình xác định đường đi toàn cục từ nguồn tới đích trên toàn mạng, còn **Forwarding (Chuyển tiếp)** là hành động cục bộ tại mỗi Router đẩy gói tin từ cổng vào sang cổng ra phù hợp.', isCorrect: true },
        { label: 'C', text: '**Host / End System** (PC, server, smartphone) thuộc vùng **Network Core**, còn các **Router ISP** thuộc vùng **Network Edge**.', isCorrect: false },
        { label: 'D', text: '**Giao thức mạng (Protocol)** là tập hợp quy tắc chuẩn hóa cấu trúc, ý nghĩa và thứ tự trao đổi thông điệp; mọi giao tiếp giữa các hệ thống đầu cuối ở **Network Edge** đi qua **Network Core** đều vận hành theo giao thức.', isCorrect: true },
      ],
      thinkingSteps: [
        'Phân biệt rõ **Network Edge** = End Systems (Host) và **Network Core** = hệ thống Router lõi; phân biệt **Routing** (tìm đường toàn cục) vs **Forwarding** (chuyển tiếp cục bộ tại từng Router).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác cấu trúc phân cấp Tier-1/2/3 ISP + VNIX, phân biệt khái niệm Routing (toàn cục) vs Forwarding (cục bộ), và vai trò của Protocol trong trao đổi thông điệp Internet (`01 - Overview.pdf`).',
            '**C — SAI:** Đảo ngược hoàn toàn — **Host/End System** nằm ở **Network Edge**, còn **Router** nằm ở **Network Core**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q32',
      number: 32,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** So sánh định tính và định lượng giữa **Chuyển mạch mạch (Circuit Switching)** và **Chuyển mạch gói (Packet Switching)** trên đường truyền băng thông $1\ \text{Gbps}$ (mỗi user cần $100\ \text{Mbps}$ khi hoạt động và chỉ hoạt động $10\%$ thời gian):`,
      options: [
        { label: 'A', text: String.raw`Chuyển mạch mạch hỗ trợ tối đa đúng $10$ user ($1\,000 / 100$), còn chuyển mạch gói nhờ ghép kênh thống kê (*Statistical Multiplexing*) hỗ trợ tới $35$ user với xác suất tắc nghẽn $P(X > 10) < 0.0005$.`, isCorrect: true },
        { label: 'B', text: 'Trong chuyển mạch mạch, kỹ thuật **FDMA** chia thời gian thành các khe tuần hoàn đòi hỏi đồng bộ thời gian chặt, còn **TDMA** chia phổ tần số cố định.', isCorrect: false },
        { label: 'C', text: 'Chuyển mạch gói phù hợp dữ liệu rời rạc (*bursty*), không cần pha thiết lập mạch trước, nhưng có thể phát sinh trễ hàng đợi, mất gói và tốn overhead cho phần Header mỗi gói.', isCorrect: true },
        { label: 'D', text: String.raw`Chuyển mạch gói đảm bảo tuyệt đối $0\%$ xác suất tắc nghẽn cho mọi số lượng người dùng đồng thời nhờ cơ chế Store-and-Forward.`, isCorrect: false },
      ],
      thinkingSteps: [
        'Nhớ con số chuẩn: ' + '`1 Gbps`' + ', ' + '`100 Mbps/user`' + ', active ' + '`10%`' + ' → Circuit = ' + '`10`' + ' user, Packet = ' + '`35`' + String.raw` user (vẫn có xác suất nghẽn nhỏ $0.0424\% > 0$).`,
        'Kiểm tra viết tắt: **F**DMA = **F**requency (tần số), **T**DMA = **T**ime (khe thời gian).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            String.raw`**A, C — ĐÚNG:** Phản ánh chính xác tính toán phân phối nhị thức $B(35, 0.1)$ và ưu/nhược điểm của Packet Switching.`,
            '**B — SAI:** Đảo ngược định nghĩa FDMA (chia tần số) và TDMA (chia khe thời gian, cần đồng bộ).',
            '**D — SAI:** Packet Switching chia sẻ tài nguyên thống kê nên vẫn có xác suất tắc nghẽn/mất gói khi số user cùng phát vượt công suất link.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q33',
      number: 33,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân loại mạng theo phạm vi địa lý (**PAN, LAN, MAN, WAN**), phạm vi truy cập (**Intranet, Extranet, Internet**) và **4 kiểu truyền dữ liệu** (`01 - Overview.pdf`):',
      options: [
        { label: 'A', text: 'Theo phạm vi địa lý tăng dần: **PAN** (mạng cá nhân cự ly ngắn vài mét) → **LAN** (phòng máy, tòa nhà; tốc độ cao, chi phí thấp, ít lỗi) → **MAN** (phạm vi đô thị/thành phố) → **WAN** (phạm vi quốc gia, châu lục, quốc tế).', isCorrect: true },
        { label: 'B', text: 'So với **LAN**, mạng **WAN** luôn có tốc độ truyền cao hơn, chi phí triển khai thấp hơn và tỷ lệ lỗi thấp hơn.', isCorrect: false },
        { label: 'C', text: '**Intranet** là mạng nội bộ chỉ dùng trong 1 đơn vị/tổ chức; **Extranet** là Intranet mở rộng cho phép đối tác bên ngoài truy cập **thông qua chứng thực (authentication)**; còn **Internet** là mạng toàn cầu cho phép truy cập công cộng.', isCorrect: true },
        { label: 'D', text: 'Trong 4 kiểu truyền: **Unicast** gửi `1 → 1` node duy nhất; **Broadcast** gửi `1 → tất cả` các node trong miền mạng; **Multicast** gửi `1 → 1 nhóm` node đã đăng ký; còn **Anycast** gửi `1 → 1 node bất kỳ (thường gần nhất)` trong một nhóm.', isCorrect: true },
      ],
      thinkingSteps: [
        'Rà bảng so sánh phạm vi mạng (`PAN < LAN < MAN < WAN`, LAN nhanh/rẻ/ít lỗi hơn WAN), phân biệt `Intranet / Extranet / Internet` và 4 kiểu truyền (`01 - Overview.pdf` Slides 9–11 & 18).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác phân cấp phạm vi `PAN/LAN/MAN/WAN`, định nghĩa `Intranet/Extranet/Internet` và phân biệt 4 kiểu truyền `Unicast/Broadcast/Multicast/Anycast`.',
            '**B — SAI:** Đảo ngược đặc tính LAN và WAN — **LAN** mới có tốc độ cao, chi phí thấp, ít lỗi; **WAN** chậm hơn, đắt hơn và tỷ lệ lỗi cao hơn.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q34',
      number: 34,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **3 yếu tố của Giao thức mạng (Protocol)** và vai trò các tổ chức chuẩn hóa Internet (**IETF/RFC, ICANN, IEEE, W3C**) trong Chương 1:',
      options: [
        { label: 'A', text: 'Trong 3 yếu tố của giao thức, **Syntax** quy định thời điểm và thứ tự gửi gói tin, còn **Timing** chỉ quy định định dạng cấu trúc các trường bit trong thông điệp.', isCorrect: false },
        { label: 'B', text: 'Một giao thức (**Protocol**) gồm 3 yếu tố cốt lõi: **Syntax (Cú pháp)** quy định cấu trúc/định dạng thông điệp, **Semantics (Ngữ nghĩa)** quy định ý nghĩa từng trường và hành động xử lý tương ứng, và **Timing (Thời điểm)** quy định khi nào gửi, thứ tự và tốc độ trao đổi.', isCorrect: true },
        { label: 'C', text: 'Tổ chức **W3C** chịu trách nhiệm phân bổ địa chỉ IP toàn cầu và ban hành bộ tài liệu chuẩn **RFC** cho TCP/IP, trong khi **ICANN** chuyên phát triển chuẩn ngôn ngữ HTML/CSS.', isCorrect: false },
        { label: 'D', text: '**IETF** phát triển chuẩn kiến trúc Internet và ban hành tài liệu **RFC** (TCP, IP, HTTP...); **ICANN** điều phối hệ thống tên miền toàn cầu (Root DNS/TLD) và phân bổ địa chỉ IP; **IEEE** ban hành chuẩn mạng LAN (Ethernet `802.3`); và **W3C** chuẩn hóa các công nghệ Web (`HTML, CSS`).', isCorrect: true },
      ],
      thinkingSteps: [
        'Ánh xạ đúng 3 yếu tố giao thức: `Syntax` (cấu trúc/định dạng), `Semantics` (ý nghĩa/hành động), `Timing` (thời điểm/thứ tự/tốc độ).',
        'Ánh xạ đúng 4 tổ chức chuẩn hóa: `IETF` → `RFC` (TCP/IP/HTTP), `ICANN` → quản lý DNS gốc & phân bổ IP, `IEEE` → Ethernet `802.3`, `W3C` → chuẩn Web (`HTML/CSS`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Khớp chính xác định nghĩa 3 yếu tố của Protocol (`01 - Overview.pdf` Slide 19) và đúng vai trò chuẩn hóa của từng tổ chức `IETF/RFC`, `ICANN`, `IEEE`, `W3C`.',
            '**A — SAI:** Đảo ngược hoàn toàn định nghĩa `Syntax` và `Timing`.',
            '**C — SAI:** Đảo ngược và gán sai chức năng giữa `W3C`, `IETF` và `ICANN`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q35',
      number: 35,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích toán học 4 thành phần độ trễ nút mạng ($d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$):`,
      options: [
        { label: 'A', text: String.raw`Nếu tăng gấp đôi băng thông đường truyền $R$ (giữ nguyên $L, d, s$), độ trễ truyền dẫn $d_{\text{trans}} = L/R$ giảm đi một nửa, còn độ trễ lan truyền $d_{\text{prop}} = d/s$ **không đổi**.`, isCorrect: true },
        { label: 'B', text: String.raw`Với chiều dài liên kết $d = 600\ \text{km}$ và vận tốc lan truyền $s = 2 \times 10^8\ \text{m/s}$, độ trễ lan truyền $d_{\text{prop}}$ bằng đúng $3\ \text{ms}$ bất kể kích thước gói $L$ là $100\ \text{B}$ hay $1\,500\ \text{B}$.`, isCorrect: true },
        { label: 'C', text: String.raw`Khi gửi $5$ gói tin nối tiếp đã nằm sẵn trong hàng đợi đầu ra trên cùng một liên kết đơn (tốc độ $R$, trễ lan truyền $d_{\text{prop}}$), tổng thời gian đến khi bit cuối của gói thứ $5$ tới đầu kia là $5 \cdot d_{\text{trans}} + d_{\text{prop}}$ (chỉ cộng $1$ lần $d_{\text{prop}}$).`, isCorrect: true },
        { label: 'D', text: String.raw`Độ trễ xử lý $d_{\text{proc}}$ phụ thuộc tuyến tính vào chiều dài liên kết $d$, còn $d_{\text{trans}}$ phụ thuộc trực tiếp vào tốc độ lan truyền sóng $s$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra biến phụ thuộc: $d_{\text{trans}}(L, R)$, $d_{\text{prop}}(d, s)$, $d_{\text{proc}}$ (CPU router), $d_{\text{queue}}$ ($La/R$).`,
        String.raw`Kiểm tra phép tính B: $600\,000 / (2 \times 10^8) = 3 \times 10^{-3}\ \text{s} = 3\ \text{ms}$; và câu C theo đúng Ví dụ 1 Slide 26.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** $d_{\text{prop}} = d/s = 600\,000 / (2\times 10^8) = 3\ \text{ms}$ hoàn toàn độc lập với $L$ và $R$; 5 gói nối tiếp chỉ cộng $1$ lần $d_{\text{prop}}$ vì các gói trượt nối tiếp nhau dọc đường truyền.`,
            String.raw`**D — SAI:** $d_{\text{proc}}$ phụ thuộc tốc độ phần cứng/CPU router (không phụ thuộc $d$), và $d_{\text{trans}} = L/R$ không phụ thuộc $s$.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q36',
      number: 36,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các chỉ số hiệu năng mạng (**Bandwidth, Throughput, Jitter, Packet Loss**) và các công cụ chẩn đoán (`ping`, `tracert`, `pathping`):',
      options: [
        { label: 'A', text: '**Throughput** (thông lượng thực tế) luôn lớn hơn hoặc bằng **Bandwidth** (băng thông lý thuyết) của đường truyền cổ chai.', isCorrect: false },
        { label: 'B', text: '**Jitter** là sự biến thiên/chênh lệch độ trễ giữa các gói tin liên tiếp trong cùng một luồng, ảnh hưởng trực tiếp tới chất lượng các ứng dụng thời gian thực như VoIP và video.', isCorrect: true },
        { label: 'C', text: 'Lệnh **`pathping`** (Windows) kết hợp chức năng của `tracert` và `ping`: vừa liệt kê từng hop trung gian dọc đường đi, vừa thống kê tỷ lệ mất gói tại từng nút và từng liên kết.', isCorrect: true },
        { label: 'D', text: 'Lệnh **`ping`** chỉ dùng để phân giải tên miền sang địa chỉ IPv4 giống như `nslookup` và `dig`.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`So sánh Bandwidth vs Throughput (Throughput luôn $\le$ Bandwidth), nhớ định nghĩa Jitter và phân biệt 3 lệnh ` + '`ping`' + ', ' + '`tracert`' + ', ' + '`pathping`' + ' (Slides 21 & 27–29 ' + '`01 - Overview.pdf`' + ').',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Khớp định nghĩa Jitter và đặc trưng kết hợp dò hop + thống kê mất gói từng chặng của `pathping`.',
            '**A — SAI:** Ngược chiều bất đẳng thức — **Throughput** thực tế luôn **nhỏ hơn** Bandwidth lý thuyết.',
            '**D — SAI:** `ping` kiểm tra kết nối & đo RTT bằng **ICMP Echo Request/Reply**; phân giải DNS mới dùng `nslookup` và `dig`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q37',
      number: 37,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về mô hình OSI 7 tầng, mô hình TCP/IP (4/5 tầng) và quá trình **Đóng gói – Phân rã (Encapsulation – Decapsulation)**:',
      options: [
        { label: 'A', text: 'Hai tầng **Presentation (Tầng 6)** và **Session (Tầng 5)** của mô hình OSI không tách riêng trong chồng giao thức Internet (TCP/IP); các chức năng mã hóa, nén, quản lý phiên được gộp vào tầng **Application**.', isCorrect: true },
        { label: 'B', text: 'Trong quá trình đóng gói từ trên xuống dưới, tầng **Data Link** là tầng duy nhất bổ sung cả **Header (MAC/LLC)** lẫn **Trailer (FCS)** để tạo thành **Frame**.', isCorrect: true },
        { label: 'C', text: 'Khi gói tin đi theo tuyến `Source → Switch L2 → Router → Destination`, **Switch L2** mở tới tầng Network (3 tầng) còn **Router** mở tới tầng Transport (4 tầng).', isCorrect: false },
        { label: 'D', text: 'Thứ tự PDU trong quá trình **Phân rã (Decapsulation)** ở phía nhận (từ Tầng 1 lên Tầng 5 TCP/IP) là: `Bits → Frame → Packet → Segment → Message`.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra số tầng xử lý trên Slide 26 (`04 - OSI TCP.pdf`): Switch = **2 tầng** (L1–L2), Router = **3 tầng** (L1–L3), End Host = **5 tầng**.',
        'Kiểm tra chiều **Decapsulation** (từ dưới lên 1 → 5): `Bits → Frame → Packet → Segment → Message`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác `Introduction.pdf` Slide 1-85 và `04 - OSI TCP.pdf` Slides 18–26.',
            '**C — SAI:** **Switch L2** chỉ xử lý **2 tầng** (Physical, Data Link) và **Router** chỉ xử lý **3 tầng** (Physical, Data Link, Network); tầng Transport chỉ chạy ở End Systems.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q38',
      number: 38,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về tiến hóa **HTTP/1.1 vs HTTP/2 vs HTTP/3**, bản chất **Stateless vs Stateful** và cơ chế kiểm tra cập nhật **Web Cache (Conditional GET)** (`MMT.pdf` tr. 13–14):',
      options: [
        { label: 'A', text: 'HTTP thuần là giao thức **phi trạng thái (stateless)** giúp Web Server đơn giản, dễ mở rộng và tránh nhược điểm khó khôi phục trạng thái, dễ mất đồng bộ của mô hình *stateful*; để quản lý trạng thái phiên ứng dụng phải kết hợp **Cookies, Sessions hoặc Tokens**.', isCorrect: true },
        { label: 'B', text: '**HTTP/1.1** mặc định sử dụng Non-persistent (đóng TCP sau từng object), còn **HTTP/2** loại bỏ hoàn toàn TCP để chạy trên UDP nhằm triệt tiêu HOL blocking.', isCorrect: false },
        { label: 'C', text: 'Trong cơ chế **Conditional GET**, nếu đối tượng trên Origin Server **chưa thay đổi** kể từ thời điểm `If-Modified-Since:`, Origin Server vẫn phải trả mã `200 OK` kèm đầy đủ toàn bộ phần Entity Body.', isCorrect: false },
        { label: 'D', text: '**HTTP/1.1** mặc định dùng **Persistent TCP**; **HTTP/2** vẫn chạy trên **TCP** nhưng chia đối tượng thành các **frame** truyền xen kẽ (*multiplexing*) giảm HOL blocking tầng ứng dụng; **HTTP/3** chạy trên **QUIC/UDP** loại bỏ HOL blocking giữa các luồng tầng giao vận; và **Conditional GET** nhận phản hồi **`304 Not Modified`** (Entity Body rỗng) nếu tài nguyên chưa đổi.', isCorrect: true },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 13–14: HTTP stateless (tránh nhược điểm *stateful*: khó khôi phục, dễ mất đồng bộ); Persistent là mặc định từ `HTTP/1.1+`; `HTTP/2` chạy trên TCP với frame multiplexing; `HTTP/3` chạy trên QUIC/UDP.',
        'Kiểm tra Conditional GET: header yêu cầu là `If-Modified-Since:`; nếu đối tượng không đổi thì Origin Server trả `304 Not Modified` với thân thông điệp rỗng (loại C).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp chính xác `MMT.pdf` tr. 13–14 về ưu điểm Stateless so với Stateful, đặc trưng ba thế hệ `HTTP/1.1 → HTTP/2 → HTTP/3` và cơ chế `If-Modified-Since` → `304 Not Modified`.',
            '**B — SAI:** Non-persistent là mặc định của `HTTP/1.0` (không phải `HTTP/1.1`), và `HTTP/2` vẫn chạy trên **TCP** (`HTTP/3` mới chuyển sang QUIC/UDP).',
            '**C — SAI:** Khi đối tượng chưa đổi, Origin Server trả **`304 Not Modified`** với Entity Body rỗng để tiết kiệm băng thông.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q39',
      number: 39,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về bảng **CAM (`Content Addressable Memory`)**, hoạt động của **Bridge**, **Switch L2/L3** và **3 chế độ chuyển mạch** của Switch (`MMT.pdf` tr. 38–39):',
      options: [
        { label: 'A', text: '**Bridge** (Tầng 2) không có bảng địa chỉ `MAC – Port`, luôn sao chép mù mọi frame sang cả hai nhánh và có khả năng tự chạy thuật toán tìm đường đi tối ưu khi có nhiều tuyến.', isCorrect: false },
        { label: 'B', text: '**Bridge** (Tầng 2) nối 2 nhánh mạng vật lý, duy trì bảng `MAC – Port` (khởi tạo/cập nhật tự động hoặc thủ công): nếu trạm nhận **cùng nhánh** với trạm gửi thì **hủy (lọc) frame**, khác nhánh thì chuyển tiếp; Bridge không có khả năng tìm đường tối ưu.', isCorrect: true },
        { label: 'C', text: '**Switch L2** là Bridge nhiều cổng hỗ trợ **full-duplex**, duy trì bảng **CAM (`Content Addressable Memory`)** ánh xạ `MAC – Port` và hỗ trợ 3 chế độ chuyển mạch: **Store-and-forward** (đọc hết & kiểm lỗi), **Cut-through** (chỉ đọc `14 bytes` đầu chứa Preamble/SOF và Dest MAC nên trễ thấp nhưng không kiểm lỗi FCS), và **Fragment-free** (đọc `64 bytes` đầu); còn **Switch L3** tích hợp thêm định tuyến theo IP.', isCorrect: true },
        { label: 'D', text: 'Trong chế độ **Cut-through**, Switch phải chờ nhận đủ trọn vẹn toàn bộ khung Ethernet và kiểm tra xong `CRC-32` ở cuối khung rồi mới đẩy sang cổng ra.', isCorrect: false },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 38–39: Bridge nối 2 nhánh, bảng `MAC – Port` tự động/thủ công, hủy frame cùng nhánh, không tìm đường tối ưu.',
        'Switch L2 dùng bảng **CAM**, hỗ trợ full-duplex và 3 chế độ: `Store-and-forward` (đọc hết, kiểm lỗi), `Cut-through` (`14 bytes` đầu, không kiểm lỗi), `Fragment-free` (`64 bytes` đầu); Switch L3 có định tuyến tầng 3.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Khớp chính xác `MMT.pdf` tr. 33, 38–39 về Bridge, Switch L2/L3, bảng CAM và 3 chế độ chuyển mạch (`Store-and-forward`, `Cut-through 14B`, `Fragment-free 64B`).',
            '**A — SAI:** Bridge hoạt động ở Tầng 2 có bảng `MAC – Port` để lọc frame cùng nhánh và không có chức năng tìm đường tối ưu như Router.',
            '**D — SAI:** Chờ đọc toàn bộ khung và kiểm tra `CRC-32` là chế độ **Store-and-forward**, không phải `Cut-through`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 2 (Q40–Q50 · 11 câu) -----------------------
    {
      id: 'mock-csc10008-e2-q40',
      number: 40,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về kiến trúc **Client–Server vs P2P**, giao thức **BitTorrent**, **DASH** và chiến lược **CDN**:',
      options: [
        { label: 'A', text: 'P2P có tính **tự mở rộng (self-scalability)** vì mỗi peer mới vừa tạo thêm nhu cầu tải xuống vừa đóng góp thêm năng lực upload cho toàn hệ thống.', isCorrect: true },
        { label: 'B', text: 'Trong **BitTorrent**, tệp được chia thành các chunk chuẩn `256 KB`; peer ưu tiên tải mảnh hiếm nhất (**rarest first**), gửi theo **tit-for-tat** cho `top-4` peer (đánh giá mỗi `10 s`) và chọn ngẫu nhiên 1 peer (**optimistic unchoke**) mỗi `30 s`.', isCorrect: true },
        { label: 'C', text: 'Trong **DASH** (*Dynamic, Adaptive Streaming over HTTP*), chính **Client** đo băng thông khả dụng và chủ động chọn mức chất lượng (bitrate) phù hợp cho từng video chunk từ tệp manifest.', isCorrect: true },
        { label: 'D', text: 'Chiến lược CDN **Bring Home** đặt rất nhiều cụm server nhỏ phân tán sâu vào bên trong các mạng truy cập ISP, còn **Enter Deep** đặt ít cụm server lớn tại các điểm POP/IXP.', isCorrect: false },
      ],
      thinkingSteps: [
        'Kiểm tra từng thông số chuẩn BitTorrent (`256 KB`, `rarest first`, `top-4 / 10 s`, `optimistic unchoke / 30 s`), cơ chế chủ động của Client trong DASH, và cặp CDN **Enter Deep** vs **Bring Home**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp hoàn toàn lý thuyết P2P, BitTorrent và DASH trong Chương 2 (`chapter2.ts` Topic 1).',
            '**D — SAI:** Đảo ngược hai triết lý CDN — **Enter Deep** mới đặt sâu nhiều cụm server vào trong mạng truy cập ISP (VD: Akamai), còn **Bring Home** đặt ít cụm lớn tại POP/IXP (VD: Limelight).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q41',
      number: 41,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **định danh tiến trình**, dải số hiệu cổng (**Port**), dịch vụ giao vận TCP/UDP và lập trình **Socket**:',
      options: [
        { label: 'A', text: 'Để định danh duy nhất một tiến trình mạng trên Internet cần đủ cặp **(Địa chỉ IP, Số hiệu Port 16-bit)**; 3 dải Port chuẩn là `0–1023` (Well-known), `1024–49151` (Registered) và `49152–65535` (Dynamic/Ephemeral).', isCorrect: true },
        { label: 'B', text: 'Giao thức **TCP** cung cấp đầy đủ độ tin cậy, kiểm soát luồng, kiểm soát tắc nghẽn, đồng thời **đảm bảo băng thông tối thiểu (minimum throughput)** và **giới hạn độ trễ tối đa (timing)**.', isCorrect: false },
        { label: 'C', text: 'Trong lập trình **UDP Server**, bắt buộc phải gọi tuần tự hai hàm `listen()` và `accept()` trước khi gọi `recvfrom()`.', isCorrect: false },
        { label: 'D', text: 'Cả TCP và UDP gốc đều **không** cung cấp mã hóa dữ liệu (**Security**); muốn bảo mật truyền tải Web cần bổ sung lớp **TLS/SSL** chạy ở tầng Ứng dụng trên nền TCP (HTTPS).', isCorrect: true },
      ],
      thinkingSteps: [
        'Nhớ 3 dịch vụ TCP **KHÔNG** cung cấp: Timing, Minimum Throughput, Security.',
        'Nhớ Socket API: chỉ **TCP Server** mới gọi `listen()` và `accept()`; UDP Server chỉ gọi `socket() → bind() → recvfrom()/sendto()`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Định danh tiến trình `(IP, Port)` + 3 dải Port chuẩn và thực tế TCP/UDP gốc không tích hợp mã hóa (cần TLS/SSL).',
            '**B — SAI:** Cả TCP lẫn UDP đều **không** đảm bảo băng thông tối thiểu và giới hạn độ trễ thời gian thực.',
            '**C — SAI:** `listen()` và `accept()` chỉ dành cho **TCP Server** (hướng kết nối), không tồn tại ở UDP Server.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q42',
      number: 42,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích các phiên bản **HTTP/1.0, HTTP/1.1, HTTP/2, HTTP/3** và bài toán đếm RTT khi tải trang web gồm $1$ tệp HTML gốc cùng $5$ ảnh nhỏ trên cùng server (bỏ qua $L/R$ và DNS):`,
      options: [
        { label: 'A', text: String.raw`Với **Non-persistent HTTP/1.0 tuần tự**, tổng thời gian tải trang là $2(1 + 5)\,\text{RTT} = 12\,\text{RTT}$; với **Persistent HTTP/1.1 không pipelining** là $(2 + 5)\,\text{RTT} = 7\,\text{RTT}$; với **Persistent có pipelining** là $3\,\text{RTT}$.`, isCorrect: true },
        { label: 'B', text: 'Giao thức HTTP thuần là giao thức **stateful**, tự động lưu toàn bộ lịch sử yêu cầu của từng client ngay trong TCP header mà không cần Cookie.', isCorrect: false },
        { label: 'C', text: '**HTTP/2** vẫn chạy trên TCP nhưng chia các đối tượng thành nhiều **frame** nhỏ truyền xen kẽ (*multiplexing*) nhằm giảm hiện tượng tắc nghẽn đầu hàng (**HOL blocking**) ở tầng ứng dụng.', isCorrect: true },
        { label: 'D', text: '**HTTP/3** chuyển sang chạy trên giao thức **QUIC** (xây dựng trên nền **UDP**, port `443`), tích hợp bảo mật TLS và loại bỏ HOL blocking giữa các luồng ở tầng giao vận.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra nhanh công thức RTT cho $M = 5$: Non-pers seq $= 2(6) = 12$; Pers no-pipe $= 2 + 5 = 7$; Pers pipe $= 3$.`,
        'Kiểm tra bản chất **stateless** của HTTP thuần và đặc trưng HTTP/2 (frame trên TCP) vs HTTP/3 (QUIC/UDP).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** Cả 3 giá trị RTT ($12, 7, 3$) và tiến hóa HTTP/2 → HTTP/3 (QUIC/UDP) đều khớp chính xác tài liệu Chương 2.`,
            '**B — SAI:** HTTP thuần là giao thức **phi trạng thái (stateless)**; để lưu phiên đăng nhập/giỏ hàng cần **Cookies, Sessions hoặc Tokens**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q43',
      number: 43,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các phương thức **HTTP Methods** (đặc biệt `GET`, `POST`, `HEAD`, `PUT`) và mã trạng thái (**HTTP Status Codes**):',
      options: [
        { label: 'A', text: 'Phương thức **`GET`** đặt dữ liệu đầu vào trong phần **Entity Body**, còn phương thức **`POST`** gắn toàn bộ tham số trực tiếp vào chuỗi truy vấn URL (`?key=value`).', isCorrect: false },
        { label: 'B', text: 'Phương thức **`HEAD`** yêu cầu máy chủ chỉ trả về **phần Header** (không trả Entity Body), còn **`PUT`** dùng để tải lên hoặc thay thế toàn bộ tài nguyên tại URI chỉ định.', isCorrect: true },
        { label: 'C', text: 'Mã `301 Moved Permanently` báo tài nguyên đã chuyển vĩnh viễn sang URL mới (`Location:`), `401 Unauthorized` báo chưa xác thực đăng nhập, còn `403 Forbidden` báo đã nhận diện nhưng từ chối quyền truy cập.', isCorrect: true },
        { label: 'D', text: 'Mã `505` thuộc nhóm lỗi phía Client báo không tìm thấy trang web, còn mã `404` thuộc nhóm lỗi nội bộ Server.', isCorrect: false },
      ],
      thinkingSteps: [
        'Nhớ cặp `GET` (URL query string, Entity Body rỗng) vs `POST` (Entity Body); phân biệt `401` vs `403`, `4xx` (lỗi Client: `400, 401, 403, 404`) vs `5xx` (lỗi Server: `500, 505`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Định nghĩa `HEAD`, `PUT` và bộ mã `301`, `401`, `403` khớp 100% bảng HTTP Methods & Status Codes (`chapter2.ts` Topic 2).',
            '**A — SAI:** Đảo ngược hoàn toàn `GET` (tham số trên URL) và `POST` (dữ liệu trong Entity Body).',
            '**D — SAI:** `404 Not Found` là lỗi phía Client (`4xx`), còn `505 HTTP Version Not Supported` thuộc nhóm `5xx` (Server).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q44',
      number: 44,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế **HTTP Cookies** và mối liên hệ với **An toàn mạng & Quyền riêng tư** (Trọng tâm `Ques.pdf` Ch.2):',
      options: [
        { label: 'A', text: 'Cơ chế Cookie gồm 4 thành phần: dòng header **`Set-Cookie:`** trong HTTP Response, dòng header **`Cookie:`** trong các HTTP Request kế tiếp, **tệp cookie** do trình duyệt quản lý, và **CSDL back-end** tại website.', isCorrect: true },
        { label: 'B', text: 'Nếu Session Cookie bị đánh cắp do truyền qua HTTP không mã hóa hoặc lỗ hổng chèn mã (**XSS**), kẻ tấn công có thể chiếm đoạt phiên đăng nhập (**Session Hijacking**).', isCorrect: true },
        { label: 'C', text: 'Cookie tự động mã hóa toàn bộ gói tin HTTP ở tầng trình bày nên việc gắn Cookie giúp kết nối HTTP thường (`port 80`) an toàn ngang với **HTTPS (`port 443`)**.', isCorrect: false },
        { label: 'D', text: 'Các cờ bảo vệ Cookie chuẩn gồm **`Secure`** (chỉ gửi qua HTTPS), **`HttpOnly`** (chặn JavaScript đọc cookie, chống XSS) và **`SameSite`** (hạn chế tấn công CSRF); ngoài ra *third-party cookies* còn tiềm ẩn nguy cơ theo dõi quyền riêng tư (**tracking**).', isCorrect: true },
      ],
      thinkingSteps: [
        'Rà 4 thành phần của Cookie và 3 cờ bảo mật `Secure`, `HttpOnly`, `SameSite`; nhớ rõ Cookie **KHÔNG** mã hóa đường truyền.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Trình bày chuẩn xác 4 thành phần Cookie, nguy cơ Session Hijacking/Tracking và 3 cờ bảo vệ `Secure / HttpOnly / SameSite`.',
            '**C — SAI:** Cookie chỉ chứa chuỗi định danh phiên dạng văn bản (không phải cơ chế mã hóa); muốn chống nghe lén bắt buộc chạy **HTTPS (TLS/SSL, port 443)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q45',
      number: 45,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về hoạt động của **Web Cache (Proxy Server)** và cơ chế **Conditional GET**:',
      options: [
        { label: 'A', text: 'Web Cache (Proxy Server) đồng thời đóng vai trò **Server** đối với trình duyệt Client và là **Client** đối với Origin Server mỗi khi xảy ra *cache miss*.', isCorrect: true },
        { label: 'B', text: String.raw`Triển khai Web Cache cục bộ mang lại 2 lợi ích lớn: giảm thời gian phản hồi cho người dùng cuối và giảm lưu lượng (hệ số tải $\rho_{\text{cache}} = (1 - h)\rho_0$) trên đường truyền truy cập (access link) ra Internet.`, isCorrect: true },
        { label: 'C', text: 'Trong **Conditional GET**, Proxy gửi kèm header **`If-Modified-Since:`**; nếu đối tượng trên Origin Server chưa thay đổi, Origin Server trả về **`304 Not Modified`** với phần Entity Body rỗng.', isCorrect: true },
        { label: 'D', text: '**Transparent Proxy** bắt buộc quản trị viên phải nhập thủ công địa chỉ IP và port của Proxy vào phần cài đặt của từng trình duyệt trên máy người dùng.', isCorrect: false },
      ],
      thinkingSteps: [
        'Kiểm tra vai trò hai mặt của Proxy, 2 lợi ích Web Cache, Conditional GET (`If-Modified-Since` → `304 Not Modified`), và điểm đặc trưng của Transparent Proxy (KHÔNG cần cấu hình trên trình duyệt).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp hoàn toàn lý thuyết Web Cache và Conditional GET (`chapter2.ts` Topic 2).',
            '**D — SAI:** Ngược định nghĩa — điểm cốt lõi của **Transparent Proxy** là hạ tầng mạng tự chuyển hướng lưu lượng qua Proxy nên người dùng **không cần cấu hình** trên trình duyệt.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q46',
      number: 46,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về bảo mật biên mạng (**Firewall**, **Proxy Server**) và bảo mật giao thức ứng dụng (**HTTPS/TLS**, **SSH vs Telnet**):',
      options: [
        { label: 'A', text: '**Firewall** lọc gói truyền thống hoạt động ở **Layer 3/4** (kiểm tra IP, Port, cờ TCP), trong khi **Application Firewall** phân tích sâu lưu lượng tới **Layer 7** dựa trên bộ quy tắc bảo mật (*Access Policy*).', isCorrect: true },
        { label: 'B', text: '**Telnet (`TCP 23`)** mã hóa toàn bộ mật khẩu và phiên làm việc từ xa bằng TLS, còn **SSH (`TCP 22`)** truyền dữ liệu ở dạng văn bản rõ không mã hóa.', isCorrect: false },
        { label: 'C', text: '**SSH (`TCP 22`)** cung cấp kênh điều khiển từ xa có mã hóa bảo mật (thay thế an toàn cho **Telnet `TCP 23`** truyền văn bản thuần), còn **HTTPS (`TCP 443`)** bổ sung lớp mã hóa **TLS/SSL** cho HTTP để chống nghe lén.', isCorrect: true },
        { label: 'D', text: '**Proxy Server** chỉ hoạt động ở Tầng 1 (Physical) để chuyển tiếp tín hiệu bit thô mà không thể đọc hay phân tích thông điệp HTTP.', isCorrect: false },
      ],
      thinkingSteps: [
        'Kiểm tra tầng hoạt động: Packet-Filtering Firewall (L3/L4), Application Firewall (L7), Proxy Server (L7).',
        'Kiểm tra cặp bảo mật quản trị từ xa: **SSH (`22`)** = mã hóa bảo mật; **Telnet (`23`)** = văn bản rõ (*plaintext*).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp chính xác `Tong_hop` Phần 9, `chapter1.ts` (Firewall/Proxy) và bảng Master Ports (`SSH 22`, `Telnet 23`, `HTTPS 443`).',
            '**B — SAI:** Đảo ngược hoàn toàn tính bảo mật giữa SSH và Telnet.',
            '**D — SAI:** Proxy Server là ứng dụng trung gian ở **Layer 7 (Application)**, không phải thiết bị tầng vật lý.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q47',
      number: 47,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh cơ chế hoạt động của giao thức truyền tệp **FTP** với **HTTP**:',
      options: [
        { label: 'A', text: 'FTP truyền lệnh điều khiển và dữ liệu tệp chung trên **1 kết nối TCP duy nhất** ở cổng `21` (gọi là *in-band*) giống hệt HTTP.', isCorrect: false },
        { label: 'B', text: 'FTP truyền thông tin điều khiển theo kiểu **out-of-band** qua 2 kết nối **TCP** tách biệt: **Control Connection (`TCP 21`)** giữ mở suốt phiên và **Data Connection (`TCP 20` trong Active FTP)** mở riêng cho từng tệp/danh sách cần truyền.', isCorrect: true },
        { label: 'C', text: 'Trong FTP, kênh điều khiển dùng TCP cổng `21` nhưng kênh truyền dữ liệu tệp dùng **UDP** cổng `20` để tăng tốc độ tải tệp.', isCorrect: false },
        { label: 'D', text: 'Khác với HTTP (stateless), **FTP Server có lưu trạng thái (stateful)** như thông tin xác thực và thư mục làm việc hiện hành của từng người dùng suốt phiên.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra 3 đặc trưng cốt lõi của FTP: **out-of-band** (2 kết nối **TCP** riêng: `21` Control, `20` Active Data), **stateful** (lưu thư mục hiện tại & đăng nhập).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** FTP dùng 2 kết nối TCP riêng (`21` Control, `20` Active Data — *out-of-band*) và duy trì trạng thái phiên (*stateful*).',
            '**A — SAI:** *In-band* là đặc trưng của HTTP, không phải FTP.',
            '**C — SAI:** Truyền tệp không chấp nhận mất dữ liệu nên cả Control lẫn Data Connection của FTP đều chạy trên **TCP**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q48',
      number: 48,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về hệ thống Thư điện tử (**E-mail**), giao thức **SMTP** và so sánh **SMTP vs HTTP / POP3 / IMAP**:',
      options: [
        { label: 'A', text: 'Mỗi **Mail Server** gồm 2 thành phần chính là **Mailbox** (lưu trữ thư đến của từng người dùng) và **Message Queue** (hàng đợi chứa các thư chờ gửi đi và thử lại định kỳ nếu server đích chưa phản hồi).', isCorrect: true },
        { label: 'B', text: 'Khi cả hai người dùng đều sử dụng **Webmail** (trình duyệt), việc chuyển thư giữa **Mail Server của người gửi và Mail Server của người nhận** được thực hiện bằng giao thức **HTTP** thay cho SMTP.', isCorrect: false },
        { label: 'C', text: '**SMTP** (`TCP 25`) là giao thức **Push**, yêu cầu mã hóa thân thư ở dạng **7-bit ASCII**, gom nhiều đối tượng (văn bản, tệp đính kèm) vào 1 thông điệp *multipart*, và kết thúc nội dung thư bằng chuỗi **`CRLF.CRLF`** (dòng chỉ gồm một dấu `.`).', isCorrect: true },
        { label: 'D', text: '**POP3 (`TCP 110`)** có 3 pha (*Authorization, Transaction, Update*), mặc định tải thư về máy cục bộ (*download-and-delete*) và **stateless across sessions**, khác với **IMAP (`TCP 143`)** lưu giữ và đồng bộ cây thư mục trên server.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy "Mail vs SMTP": chặng giữa 2 Mail Server **LUÔN LUÔN là SMTP**, kể cả khi 2 người dùng xài Webmail!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác kiến trúc Mail Server (Mailbox + Message Queue), đặc trưng kỹ thuật của SMTP (Push, 7-bit ASCII, `CRLF.CRLF`, multipart) và 3 pha của POP3 so với IMAP.',
            '**B — SAI:** HTTP/HTTPS chỉ dùng giữa trình duyệt người dùng với Mail Server của chính họ; giữa hai Mail Server vẫn luôn dùng **SMTP (TCP 25)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q49',
      number: 49,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về hệ thống phân giải tên miền **DNS**, các loại bản ghi **Resource Records** và phân giải ngược (**Reverse DNS Lookup**):',
      options: [
        { label: 'A', text: 'Để phân giải ngược địa chỉ IPv4 `203.162.4.19` sang tên miền, DNS truy vấn tên `203.162.4.19.in-addr.arpa` với bản ghi loại `A`.', isCorrect: false },
        { label: 'B', text: 'Để phân giải ngược địa chỉ IPv4 `203.162.4.19` sang tên miền, phải đảo ngược 4 octet thành **`19.4.162.203.in-addr.arpa`** và sử dụng bản ghi loại **`PTR`**.', isCorrect: true },
        { label: 'C', text: 'Bản ghi **`MX`** trả về tên chính thức của **Mail Server** thuộc tên miền, **`CNAME`** ánh xạ bí danh sang tên miền chính thức (*canonical name*), **`NS`** chỉ định Name Server quản lý zone, và **`SOA`** lưu thông tin quản trị chính thức của zone.', isCorrect: true },
        { label: 'D', text: '**DNS** sử dụng **UDP port `53`** cho truy vấn thông thường và **TCP port `53`** cho **Zone Transfer** (đồng bộ giữa Primary NS và Secondary NS); máy chủ trả kết quả từ cache được gọi là **Non-authoritative DNS Server**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Nhớ quy tắc Reverse DNS (`DNS.pdf` Slide 17): **đảo ngược 4 octet** + `.in-addr.arpa` + bản ghi **`PTR`** (A sai cả hai yếu tố!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Khớp hoàn toàn `DNS.pdf` Slides 15–17 (đảo ngược octet + `PTR`, ý nghĩa `MX/CNAME/NS/SOA`, `UDP 53` vs `TCP 53` Zone Transfer, Authoritative vs Non-authoritative).',
            '**A — SAI:** Quên đảo ngược thứ tự 4 octet và nhầm bản ghi `A` (chiều thuận Tên miền → IPv4) thay vì `PTR`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q50',
      number: 50,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về triển khai **DNS Forwarder / Delegation** và cấu trúc hoạt động của giao thức **DHCP** (`DNS.pdf` & `DHCP.pdf`):',
      options: [
        { label: 'A', text: 'Khi doanh nghiệp muốn **chỉ chuyển tiếp riêng các truy vấn đuôi `.vn`** sang ISP DNS còn các đuôi miền khác thì Local DNS tự truy vấn từ Root DNS, giải pháp đúng là **Conditional Forwarder** (không phải Standard Forwarder).', isCorrect: true },
        { label: 'B', text: 'Trong quy trình **DHCP DORA**, gói `DHCP Request` luôn được gửi dạng **Unicast** vì Client đã biết chính xác địa chỉ IP của tất cả các DHCP Server.', isCorrect: false },
        { label: 'C', text: 'Trong gói tin DHCP, trường `yiaddr` chứa địa chỉ MAC của máy khách, còn `chaddr` chứa địa chỉ IP của DHCP Relay Agent.', isCorrect: false },
        { label: 'D', text: 'Khi DHCP Server đặt ở **subnet khác** (ngăn cách bởi Router), cần cấu hình **DHCP Relay Agent** (ghi IP giao diện vào trường **`giaddr`**) để chuyển tiếp yêu cầu Broadcast DHCP sang server; ngoài IP, DHCP còn cấp Subnet Mask, Default Gateway, DNS Server và Lease Time.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra `DHCP Request`: phải gửi **Broadcast** để các DHCP Server không được chọn thu hồi IP đã chào mời!',
        'Kiểm tra 3 trường DHCP: `yiaddr` = Your IP Address (IP cấp cho client), `chaddr` = MAC client, `giaddr` = IP của DHCP Relay Agent.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp chính xác `DNS.pdf` Slides 27–29 (Conditional Forwarder) và `DHCP.pdf` (Relay Agent `giaddr` + 5 thông số DHCP cấp phát).',
            '**B — SAI:** Gói `DHCP Request` trong quá trình xin IP mới gửi **Broadcast** (*"ALL máy trong mạng thấy"*) để thông báo cho các DHCP Server không được chọn hủy giữ chỗ IP.',
            '**C — SAI:** Đảo vai trò — `yiaddr` là IP cấp cho client, `chaddr` là MAC của client, còn `giaddr` mới là IP của Relay Agent.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 3 (Q51–Q60 · 10 câu) -----------------------
    {
      id: 'mock-csc10008-e2-q51',
      number: 51,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về dịch vụ Tầng Giao vận (**Transport Layer**) và cơ chế **Dồn kênh – Phân kênh (Multiplexing / Demultiplexing)**:',
      options: [
        { label: 'A', text: 'Tầng Giao vận cung cấp giao tiếp logic giữa các **tiến trình (process-to-process)** và chỉ chạy trên các **hệ thống đầu cuối (end systems)**, không chạy trên các Router lõi mạng.', isCorrect: true },
        { label: 'B', text: 'Một **UDP socket** được định danh duy nhất bởi bộ **2-tuple `(dest IP, dest port)`**, nên hai UDP datagram gửi từ 2 Client khác nhau tới cùng `(dest IP, dest port)` của Server sẽ đi vào **cùng 1 UDP socket**.', isCorrect: true },
        { label: 'C', text: 'Nếu hai tab trình duyệt trên **cùng một máy Client** cùng mở kết nối HTTP (TCP cổng `80`) tới cùng một Web Server, chúng sẽ buộc phải dùng chung 1 TCP connection socket duy nhất trên Server vì có cùng `src IP`.', isCorrect: false },
        { label: 'D', text: 'Một **TCP connection socket** được định danh bằng bộ **4-tuple `(src IP, src port, dest IP, dest port)`**, nên hai tab trình duyệt từ cùng một máy Client có `src port` tạm thời khác nhau vẫn được phân kênh vào **2 TCP socket tách biệt** trên Server.', isCorrect: true },
      ],
      thinkingSteps: [
        'Nhớ phân biệt: UDP demux = **2-tuple** `(dest IP, dest port)`; TCP demux = **4-tuple** `(src IP, src port, dest IP, dest port)` nên khác `src port` đã tạo 2 socket riêng!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác Kurose–Ross §3.1–3.2 và ví dụ 2 tab trình duyệt trong `MMT.pdf` tr. 19.',
            '**C — SAI:** Nhờ hệ điều hành cấp hai `src port` tạm thời (ephemeral port) khác nhau cho 2 tab trình duyệt, bộ 4-tuple của TCP khác nhau nên Server tạo 2 connection socket riêng biệt.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q52',
      number: 52,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **UDP Header**, đặc tính của **UDP Checksum** và ứng dụng của **UDP (RFC 768)**:',
      options: [
        { label: 'A', text: 'Header UDP có kích thước cố định **`8 bytes`** (gồm 4 trường × 16 bit: `Source Port`, `Dest Port`, `Length`, `Checksum`), trong đó trường **`Length`** tính tổng chiều dài toàn bộ UDP datagram **bao gồm cả 8 bytes Header**.', isCorrect: true },
        { label: 'B', text: 'Nếu kết quả cộng bù 1 tại bên nhận (gồm tất cả từ 16-bit và Checksum) thu được đúng ' + '`1111 1111 1111 1111`' + String.raw`, thì đảm bảo tuyệt đối $100\%$ không có bất kỳ lỗi bit nào xảy ra.`, isCorrect: false },
        { label: 'C', text: 'Các giao thức/ứng dụng tiêu biểu sử dụng UDP gồm **DNS (truy vấn)**, **DHCP**, **SNMP**, **TFTP**, **VoIP**, **Game trực tuyến** và **HTTP/3 (QUIC)** (ứng dụng tự cài đặt độ tin cậy ở tầng Application).', isCorrect: true },
        { label: 'D', text: 'Khi phát hiện Checksum sai ở bên nhận, bản thân giao thức UDP sẽ tự động gửi `NAK` và yêu cầu bên gửi truyền lại datagram đó ở tầng Giao vận.', isCorrect: false },
      ],
      thinkingSteps: [
        'Nhớ 2 bẫy kinh điển về UDP Checksum: (1) toàn bit `1` chỉ nghĩa là *không phát hiện lỗi* (vẫn có thể sót 2 bit sai triệt tiêu nhau cùng cột); (2) UDP không tự retransmit khi lỗi!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Header UDP cố định `8 B`, `Length = 8 + Payload`, và danh sách ứng dụng UDP (kể cả QUIC/HTTP-3) khớp hoàn toàn `chapter3.ts` Topic 1.',
            '**B — SAI:** Nếu 2 từ bị lật ngược chiều (`0 → 1` và `1 → 0`) ở cùng vị trí cột bit, tổng bù 1 không đổi nên Checksum vẫn ra toàn bit `1` và bỏ sót lỗi.',
            '**D — SAI:** UDP là *best-effort* và không trạng thái nên không có cơ chế ACK/NAK hay tự truyền lại.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q53',
      number: 53,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về tiến hóa các giao thức truyền dữ liệu tin cậy Stop-and-Wait (**`rdt1.0` → `rdt3.0`**):',
      options: [
        { label: 'A', text: '**`rdt2.0`** bổ sung Checksum và phản hồi `ACK`/`NAK`, nhưng mắc lỗ hổng nghiêm trọng khi chính gói `ACK`/`NAK` bị lỗi bit (dẫn tới nguy cơ trùng lặp gói); **`rdt2.1`** khắc phục bằng cách thêm **Sequence Number 1-bit (`0`/`1`)**.', isCorrect: true },
        { label: 'B', text: '**' + '`rdt3.0`' + String.raw`** sử dụng kỹ thuật **Pipelining** gửi đồng thời nhiều gói tin chưa được ACK nên đạt hiệu suất kênh truyền gần $100\%$ trên liên kết đường dài tốc độ cao.`, isCorrect: false },
        { label: 'C', text: '**`rdt2.2`** loại bỏ hoàn toàn gói **`NAK`** (*NAK-free*) bằng cách gắn số thứ tự của gói đúng gần nhất vào `ACK`; bên gửi nhận **Duplicate ACK** sẽ hiểu tương đương `NAK` và truyền lại.', isCorrect: true },
        { label: 'D', text: '**`rdt3.0`** (*Alternating-Bit Protocol*) bổ sung bộ định thời **Countdown Timer** ở bên gửi để xử lý cả lỗi bit lẫn mất gói (mất data hoặc mất ACK), và vẫn hoạt động đúng ngay cả khi xảy ra *premature timeout*.', isCorrect: true },
      ],
      thinkingSteps: [
        'Rà mạch tiến hóa: `1.0` (lý tưởng) → `2.0` (checksum + ACK/NAK) → `2.1` (+ seq# 0/1) → `2.2` (bỏ NAK, dùng Dup ACK) → `3.0` (+ Timer, vẫn là Stop-and-Wait!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác bảng tiến hóa RDT trong `chapter3.ts` Topic 2.',
            '**B — SAI:** **' + '`rdt3.0`' + String.raw`** vẫn chạy theo kiểu **Stop-and-Wait** (chỉ gửi 1 gói rồi chờ ACK) nên hiệu suất $U = \frac{L/R}{\text{RTT} + L/R}$ rất thấp; GBN và SR mới là Pipelining.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q54',
      number: 54,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh chi tiết cơ chế hoạt động của **Go-Back-N (GBN)** và **Selective Repeat (SR)** khi có một gói tin bị mất trong cửa sổ gửi:',
      options: [
        { label: 'A', text: 'Trong **Go-Back-N**, bên nhận có bộ đệm lưu tạm các gói đến không đúng thứ tự và chỉ yêu cầu bên gửi truyền lại đúng duy nhất gói bị mất khi xảy ra timeout.', isCorrect: false },
        { label: 'B', text: 'Trong **Go-Back-N**, bên gửi chỉ duy trì **1 timer duy nhất** (cho gói cũ nhất chưa được ACK `base`), nhận **Cumulative ACK**, còn bên nhận **không có bộ đệm** (hủy bỏ gói đến sai thứ tự và phát lại ACK cho `expectedseqnum - 1`).', isCorrect: true },
        { label: 'C', text: 'Trong **Selective Repeat**, bên gửi dùng **1 timer duy nhất** cho cả cửa sổ và khi hết hạn sẽ gửi lại toàn bộ các gói từ `send_base` đến `nextseqnum - 1`.', isCorrect: false },
        { label: 'D', text: 'Trong **Selective Repeat**, bên gửi duy trì **timer logic riêng cho từng gói** chưa được ACK (hết hạn chỉ gửi lại đúng gói đó), còn bên nhận có **bộ đệm lưu gói đến sai thứ tự** và gửi **Individual ACK** cho từng gói nhận đúng.', isCorrect: true },
      ],
      thinkingSteps: [
        'Đối chiếu bảng GBN vs SR (' + '`chapter3.ts`' + String.raw` Topic 2 & Slide 3-144): GBN = 1 timer, Cumulative ACK, no receiver buffer, timeout gửi lại cả cửa sổ; SR = $N$ timer, Individual ACK, có receiver buffer, timeout chỉ gửi lại đúng gói đó.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Mô tả chính xác hành vi Sender và Receiver của GBN và SR.',
            '**A, C — SAI:** Đảo ngược hoàn toàn đặc trưng của GBN và SR.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q55',
      number: 55,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích giới hạn kích thước cửa sổ $N$ theo số bit trường Sequence Number ($k$ bit) và **Selective Repeat Dilemma**:`,
      options: [
        { label: 'A', text: String.raw`Với trường Sequence Number dài $k = 4$ bit (không gian $2^4 = 16$ số hiệu từ ` + '`0`' + String.raw` đến ` + '`15`' + String.raw`), kích thước cửa sổ tối đa hợp lệ của **Go-Back-N** là $N_{\max} = 2^4 - 1 = 15$.`, isCorrect: true },
        { label: 'B', text: String.raw`Với $k = 4$ bit (cửa sổ gửi và nhận bằng nhau $N_S = N_R = N$), kích thước cửa sổ tối đa hợp lệ của **Selective Repeat** để tránh *SR Dilemma* là $N_{\max} = 2^{4 - 1} = 8$ (thỏa $N_S + N_R \le 2^k$).`, isCorrect: true },
        { label: 'C', text: 'Trong **Selective Repeat**, nếu bên nhận nhận được gói tin có số thứ tự nằm trong cửa sổ cũ `[rcv_base - N, rcv_base - 1]`, bên nhận **vẫn phải gửi lại ACK** cho gói đó (dù đã giao dữ liệu lên tầng trên) để cửa sổ `send_base` bên gửi không bị kẹt vĩnh viễn.', isCorrect: true },
        { label: 'D', text: String.raw`Với $k = 2$ bit (seq# ` + '`0, 1, 2, 3`' + String.raw`), chọn $N = 3$ cho **Selective Repeat** luôn đảm bảo bên nhận phân biệt rõ gói mới với bản gửi lại của gói cũ ngay cả khi toàn bộ ACK cửa sổ đầu bị mất.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra công thức với $k = 4$: GBN $N \le 2^4 - 1 = 15$; SR $N \le 2^{4-1} = 8$.`,
        String.raw`Kiểm tra phản ví dụ SR Dilemma ($k = 2, N = 3 > 2^{2-1} = 2$): nếu cả 3 ACK của ` + '`0,1,2`' + String.raw` bị mất, bên nhận đã trượt sang ` + '`[3, 0, 1]`' + String.raw` nên không phân biệt được ` + '`pkt 0`' + String.raw` cũ hay mới!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** Các giới hạn $2^k - 1 = 15$, $2^{k-1} = 8$ và quy tắc vẫn ACK cho cửa sổ cũ ` + '`[rcv_base - N, rcv_base - 1]`' + ' đều chuẩn xác tuyệt đối.',
            String.raw`**D — SAI:** $k = 2, N = 3$ chính là ví dụ kinh điển gây **Selective Repeat Dilemma** vì $N_S + N_R = 6 > 2^2 = 4$.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q56',
      number: 56,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **TCP Segment Header**, kích thước **MSS** và ý nghĩa các **cờ điều khiển TCP**:',
      options: [
        { label: 'A', text: '**MSS (Maximum Segment Size)** là kích thước tối đa của toàn bộ khung Ethernet bao gồm cả IP Header `20 B` và TCP Header `20 B` (nên trên Ethernet MTU `1500 B` thì `MSS = 1500 B`).', isCorrect: false },
        { label: 'B', text: 'TCP Header có kích thước **tối thiểu `20 bytes`** (khi không có Options, trường `Header Length` = `5` theo đơn vị từ 32-bit = `4 bytes`) và **tối đa `60 bytes`** (`Header Length` = `15`, Options `40 bytes`).', isCorrect: true },
        { label: 'C', text: 'Trong 6 cờ TCP chuẩn: **`SYN`** dùng thiết lập kết nối, **`FIN`** dùng đóng kết nối, **`RST`** dùng ngắt/reset kết nối khẩn, **`PSH`** yêu cầu đẩy dữ liệu ngay lên tầng ứng dụng, và **`URG`** báo trường `Urgent Data Pointer` hợp lệ.', isCorrect: true },
        { label: 'D', text: 'Trong TCP, `Checksum` chỉ kiểm tra duy nhất phần TCP Header `20 bytes` và không bao phủ phần payload ứng dụng giống như IPv4 Header Checksum.', isCorrect: false },
      ],
      thinkingSteps: [
        'Nhớ `MSS` chỉ tính phần **Application Data (payload)** (không tính TCP/IP header → trên Ethernet `1500 - 20 - 20 = 1460 B`).',
        'Nhớ TCP Checksum (RFC 793) kiểm tra **Pseudo-header IP + TCP Header + toàn bộ Payload**, khác IPv4 Checksum!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Kích thước TCP Header `20–60 B` (`Header Length = 5..15` × `4 B`) và chức năng 6 cờ TCP chuẩn khớp `chapter3.ts` Topic 3.',
            '**A — SAI:** `MSS` không bao gồm TCP/IP header (`MSS = 1500 - 20 - 20 = 1460 B` trên Ethernet).',
            '**D — SAI:** TCP Checksum (bắt buộc) kiểm tra toàn bộ Pseudo-header + TCP Header + Payload.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q57',
      number: 57,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về số học dòng byte `Seq/Ack`, cơ chế Timeout của **TCP Sender FSM** và **Fast Retransmit** (Slides Eng 3-145):',
      options: [
        { label: 'A', text: 'Cờ `SYN` và `FIN` (dù không mang dữ liệu ứng dụng) mỗi cờ đều tiêu tốn **1 số thứ tự ảo** (nên `Ack` phản hồi phải `+1`), còn gói `ACK` thuần (`payload = 0 B`, không bật `SYN`/`FIN`) tiêu tốn **0 số thứ tự**.', isCorrect: true },
        { label: 'B', text: 'Khi xảy ra **Timeout**, TCP Sender **chỉ truyền lại duy nhất 1 segment** chưa được ACK có `Seq` nhỏ nhất (`SendBase`), đồng thời khởi động lại timer và **nhân đôi `TimeoutInterval`** (tăng gấp đôi thời gian chờ cho lần truyền lại tiếp theo).', isCorrect: true },
        { label: 'C', text: 'Khi xảy ra **Timeout**, TCP Sender phải lập tức truyền lại **toàn bộ tất cả các segment** đang nằm trong cửa sổ từ `SendBase` đến `NextSeqNum - 1` giống hệt Go-Back-N.', isCorrect: false },
        { label: 'D', text: '**Fast Retransmit** được kích hoạt khi bên gửi nhận được **3 Duplicate ACKs** (tức tổng cộng **4 gói ACK giống hệt nhau**: 1 ACK gốc + 3 ACK trùng lặp) cho cùng một số thứ tự, giúp truyền lại ngay segment bị mất trước khi timer hết hạn.', isCorrect: true },
      ],
      thinkingSteps: [
        'Phân biệt hành vi Timeout của TCP (Slide 3-145: chỉ retransmit **1 segment** cũ nhất + nhân đôi `TimeoutInterval`) với GBN (retransmit toàn bộ cửa sổ).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác quy tắc tiêu tốn `Seq` của `SYN`/`FIN`/`ACK`, TCP Simplified Sender FSM và ngưỡng 3 Duplicate ACKs (= 4 ACK giống nhau) của Fast Retransmit.',
            '**C — SAI:** TCP không truyền lại cả cửa sổ như GBN mà chỉ truyền lại 1 segment tại `SendBase`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q58',
      number: 58,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quản lý kết nối TCP (**3-Way Handshake**, **4-Way Teardown**, **`TIME_WAIT`** và phòng chống **SYN Flood**):',
      options: [
        { label: 'A', text: 'Trong **3-Way Handshake**, bước 1 Client gửi `SYN=1, Seq=x` → `SYN_SENT`; bước 2 Server trả `SYN=1, ACK=1, Seq=y, Ack=x+1` → `SYN_RCVD`; bước 3 Client gửi `ACK=1, Seq=x+1, Ack=y+1` (có thể mang kèm dữ liệu) → hai bên vào `ESTABLISHED`.', isCorrect: true },
        { label: 'B', text: 'Ngay sau khi Client gửi `FIN` (bước 1) và Server trả lời `ACK` (bước 2 — Server vào `CLOSE_WAIT`), Server bị cấm tuyệt đối không được gửi nốt bất kỳ dữ liệu nào nữa sang Client.', isCorrect: false },
        { label: 'C', text: 'Tấn công **SYN Flood** làm tràn bộ nhớ Client; biện pháp phòng chống chuẩn là chuyển toàn bộ Web Server sang chạy UDP thay vì TCP.', isCorrect: false },
        { label: 'D', text: 'Sau khi nhận ' + '`FIN`' + ' của Server và gửi gói ' + '`ACK`' + ' cuối cùng (bước 4), Client nán lại ở trạng thái **' + '`TIME_WAIT`' + String.raw`** (chờ $2 \times \text{MSL}$, ví dụ ` + '`30 s`' + ') để kịp gửi lại ' + '`ACK`' + ' nếu bị mất và để các gói cũ trễ trên mạng hết hạn; còn **SYN Cookies** giúp Server chống **SYN Flood**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra ' + '`CLOSE_WAIT`' + ' (Slide 3-147: Server vẫn có thể gửi nốt dữ liệu chiều Server→Client vì TCP là full-duplex!), ' + '`TIME_WAIT`' + String.raw` ($2 \times \text{MSL}$) và **SYN Cookies**.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn Slides Eng 3-146, 3-147 và Slide VN 60.',
            '**B — SAI:** TCP là song công (*full-duplex*); khi ở `CLOSE_WAIT`, chỉ chiều Client→Server đã đóng, còn Server vẫn có thể tiếp tục gửi dữ liệu còn lại trước khi gửi `FIN`.',
            '**C — SAI:** SYN Flood làm cạn tài nguyên hàng đợi bán mở (`SYN_RCVD`) phía **Server** và được phòng chống bằng **SYN Cookies**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q59',
      number: 59,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét một phiên TCP có $\text{RcvBuffer} = 8\,192\ \text{bytes}$, tại thời điểm hiện tại bên nhận có $\text{LastByteRcvd} = 6\,500$, $\text{LastByteRead} = 4\,000$; bên gửi có $\text{LastByteSent} = 7\,600$, $\text{LastByteAcked} = 6\,500$ (bỏ qua tắc nghẽn mạng). Kết hợp lý thuyết **Flow Control** và **ước lượng RTT**:`,
      options: [
        { label: 'A', text: String.raw`Giá trị cửa sổ nhận mà bên nhận quảng bá trong TCP header là $\text{rwnd} = 8\,192 - (6\,500 - 4\,000) = 5\,692\ \text{bytes}$.`, isCorrect: true },
        { label: 'B', text: String.raw`Vì bên gửi đang có $7\,600 - 6\,500 = 1\,100\ \text{bytes}$ đang bay (*in-flight*) chưa được ACK, số byte tối đa bên gửi có thể phát thêm ngay lập tức là $5\,692 - 1\,100 = 4\,592\ \text{bytes}$.`, isCorrect: true },
        { label: 'C', text: 'Nếu bên nhận quảng bá `rwnd = 0`, bên gửi vẫn định kỳ gửi các **segment thăm dò 1 byte** (*Zero-Window Probe*) để tránh treo kết nối (deadlock); và trong ước lượng RTT, TCP **không đo `SampleRTT`** cho các segment phải truyền lại (thuật toán Karn).', isCorrect: true },
        { label: 'D', text: String.raw`Số byte tối đa bên gửi có thể phát thêm ngay lập tức là toàn bộ $\text{rwnd} = 5\,692\ \text{bytes}$ vì không cần trừ phần dữ liệu đang bay (*in-flight*).`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $\text{Buffered} = 6\,500 - 4\,000 = 2\,500 \implies \text{rwnd} = 8\,192 - 2\,500 = 5\,692\ \text{B}$.`,
        String.raw`Tính $\text{InFlight} = 7\,600 - 6\,500 = 1\,100 \implies \text{CanSendMore} = 5\,692 - 1\,100 = 4\,592\ \text{B}$ (loại D!).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm chứng Flow Control (rwnd, In-flight) & Quy tắc Karn — Đáp án đúng: A, B, C',
          formula: String.raw`\begin{aligned}
\text{rwnd} &= 8\,192 - (6\,500 - 4\,000) = 5\,692\ \text{B} \\
\text{InFlight} &= 7\,600 - 6\,500 = 1\,100\ \text{B} \implies \text{CanSendMore} = 5\,692 - 1\,100 = 4\,592\ \text{B}
\end{aligned}`,
          condition:
            'A, B, C đều đúng (gồm cả Zero-Window Probe 1-byte và thuật toán Karn không đo SampleRTT cho gói truyền lại). Loại D vì vi phạm ràng buộc LastByteSent - LastByteAcked <= rwnd.',
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q60',
      number: 60,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Kiểm soát tắc nghẽn TCP**, **Tính công bằng (TCP Fairness)**, **ECN** và **QUIC (HTTP/3)**:',
      options: [
        { label: 'A', text: 'Trong cơ chế **TCP Fairness**, nếu một ứng dụng mở ' + '`9`' + ' kết nối TCP song song cạnh tranh với một ứng dụng mở ' + '`1`' + String.raw` kết nối TCP trên cùng liên kết thắt cổ chai (cùng RTT), mỗi ứng dụng vẫn chia đều chính xác $50\%$ băng thông.`, isCorrect: false },
        { label: 'B', text: String.raw`Lượng dữ liệu chưa được xác nhận tối đa mà bên gửi TCP được phép đưa lên mạng bị chặn đồng thời bởi **$\min(\text{cwnd},\ \text{rwnd})$**; trong cơ chế **ECN**, Router đánh dấu bit ECN trong IP header, bên nhận bật cờ **` + '`ECE`' + '** trong TCP ACK và bên gửi xác nhận bằng cờ **' + '`CWR`' + '**.', isCorrect: true },
        { label: 'C', text: '**QUIC** là giao thức thay thế IP ở tầng Mạng (Layer 3) và bắt buộc phải qua 2 bắt tay nối tiếp (TCP + TLS) tốn ít nhất `2 RTT` mới bắt đầu gửi dữ liệu.', isCorrect: false },
        { label: 'D', text: '**QUIC** chạy ở **tầng Application trên nền UDP**, gộp thiết lập tin cậy + kiểm soát tắc nghẽn + mã hóa TLS vào **1 bắt tay duy nhất (`1 RTT`)** và ghép nhiều luồng độc lập giúp loại bỏ nghẽn đầu dòng (**no HOL blocking**).', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra TCP Fairness: AIMD chia đều theo **số kết nối TCP**, nên ' + '`9`' + String.raw` kết nối song song chiếm $9/(9+1) = 90\%$ băng thông (loại A!).`,
        'Kiểm tra QUIC: tầng Application trên UDP, 1 RTT handshake, không HOL blocking giữa các stream (loại C, chọn D!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** Bất đẳng thức $\min(\text{cwnd}, \text{rwnd})$, quy trình ` + '`ECN → ECE → CWR`' + ' và 3 đặc trưng cốt lõi của QUIC/HTTP-3 khớp chính xác ' + '`chapter3.ts`' + ' Topic 4.',
            '**A — SAI:** Ứng dụng mở ' + '`9`' + String.raw` kết nối TCP song song sẽ chiếm tới $9/10 = 90\%$ băng thông.`,
            '**C — SAI:** QUIC chạy ở tầng Application trên nền **UDP** và thiết lập trong **1 RTT**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 4 (Q61–Q70 · 10 câu) -----------------------
    {
      id: 'mock-csc10008-e2-q61',
      number: 61,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc và chức năng các trường trong **IPv4 Datagram Header** (`MMT.pdf`):',
      options: [
        { label: 'A', text: 'Trường **`IHL` (4 bit)** biểu diễn độ dài IPv4 Header theo đơn vị **4 bytes (từ 32-bit)**: không có Options thì `IHL = 5` (`20 bytes`), tối đa `IHL = 15` (`60 bytes`); khi Options chưa đủ bội của 32 bit phải chèn thêm bit `0` vào trường **Padding**.', isCorrect: true },
        { label: 'B', text: 'Trường **`TTL` (8 bit)** giảm đi `1` sau mỗi Router; nếu `TTL = 0` trước khi tới đích, Router hủy gói và gửi báo lỗi **ICMP Time Exceeded (`Type 11, Code 0`)** về nguồn để ngăn gói tin lặp vô tận.', isCorrect: true },
        { label: 'C', text: 'Trường **`Protocol` (8 bit)** chứa địa chỉ cổng (Port) của ứng dụng Web (`80`), còn trường **`Total Length` (16 bit)** chỉ tính chiều dài phần dữ liệu Payload (không tính IP Header).', isCorrect: false },
        { label: 'D', text: 'Các giá trị chuẩn của trường **`Protocol`** trong IPv4 Header gồm: **`1` = ICMP**, **`6` = TCP**, **`17` = UDP**; còn trường **`ToS`** phục vụ phân loại/quản lý chất lượng dịch vụ (**QoS**).', isCorrect: true },
      ],
      thinkingSteps: [
        'Rà từng trường IPv4 Header (`chapter4.ts` Topic 2): `IHL` (×4 B), `Padding` (bội 32 bit), `Total Length` (**Header + Data**, max `65,535 B`), `TTL` (giảm 1 mỗi hop), `Protocol` (`1/6/17`, KHÔNG phải số cổng!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Đúng từng chi tiết với `chapter4.ts` Topic 2 và ghi chú 100% thi về `TTL`, `IHL`, `Padding`, `ToS`, `Protocol`.',
            '**C — SAI:** Sai cả hai vế — `Protocol` chỉ định giao thức tầng trên (`1, 6, 17`), không chứa số cổng Port; `Total Length` tính tổng **Header + Data**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q62',
      number: 62,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **`Header Checksum`** và quy tắc **Phân mảnh / Lắp ghép (IPv4 Fragmentation & Reassembly)**:',
      options: [
        { label: 'A', text: '**`Header Checksum`** của IPv4 chỉ kiểm tra lỗi phần **IPv4 Header** (không kiểm tra Payload) và **phải được tính lại tại mỗi Router** dọc đường vì trường `TTL` giảm đi `1` ở mỗi chặng.', isCorrect: true },
        { label: 'B', text: 'Các mảnh IPv4 sau khi bị phân mảnh ở một Router sẽ được **lắp ghép lại ngay tại Router kế tiếp** nếu liên kết sau đó có MTU lớn hơn.', isCorrect: false },
        { label: 'C', text: String.raw`Trong IPv4, việc **lắp ghép (Reassembly)** chỉ diễn ra duy nhất tại **máy đích cuối cùng**; nếu một gói IP gốc bị chia thành $k$ mảnh (Header $H = 20\ \text{B}$), tổng ` + '`Total Length`' + String.raw` của cả $k$ mảnh sẽ lớn hơn gói gốc đúng $(k - 1) \times 20\ \text{bytes}$.`, isCorrect: true },
        { label: 'D', text: 'Nếu một gói tin IPv4 đến máy đích có `MF = 0` và `Fragment Offset > 0`, chứng tỏ gói tin đó là **mảnh đầu tiên** và vẫn còn các mảnh khác phía sau.', isCorrect: false },
      ],
      thinkingSteps: [
        'Nhớ quy tắc bất biến IPv4: Reassembly **CHỈ ở đích**; `MF = 0` & `Offset > 0` là **mảnh cuối cùng**; mỗi mảnh mới thêm 1 Header `20 B` nên tổng kích thước tăng `(k - 1) × 20 B`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp hoàn toàn `chapter4.ts` Topic 2 về `Header Checksum` (header-only, tính lại mỗi hop do TTL giảm) và tính chất Reassembly tại đích.',
            '**B — SAI:** Router trung gian **không bao giờ** lắp ghép mảnh IPv4 vì các mảnh có thể đi nhiều tuyến đường khác nhau.',
            '**D — SAI:** `MF = 0` (không còn mảnh sau) kết hợp `Offset > 0` xác định đó là **mảnh cuối cùng** (mảnh đầu có `MF = 1, Offset = 0`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q63',
      number: 63,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích bài toán phân mảnh cho một **IPv4 Datagram** dài $2\,820\ \text{bytes}$ (Header chuẩn $20\ \text{bytes}$, không Options, ` + '`ID = 9001`' + String.raw`) đi qua liên kết có $\text{MTU} = 770\ \text{bytes}$:`,
      options: [
        { label: 'A', text: String.raw`Dữ liệu gốc của gói là $D = 2\,800\ \text{bytes}$; vì $770 - 20 = 750$ không chia hết cho $8$, kích thước payload tối đa của các mảnh không cuối là $P_{\max} = \lfloor 750 / 8 \rfloor \times 8 = 744\ \text{bytes}$.`, isCorrect: true },
        { label: 'B', text: 'Gói tin bị phân thành đúng **`4` mảnh** có chung `ID = 9001`, trong đó **Mảnh 3** có `Total Length = 764 B`, `MF = 1` và `Fragment Offset = 186`.', isCorrect: true },
        { label: 'C', text: 'Mảnh cuối cùng (**Mảnh 4**) mang **`568 bytes` dữ liệu**, có `Total Length = 588 bytes`, cờ `MF = 0` và `Fragment Offset = 279`.', isCorrect: true },
        { label: 'D', text: String.raw`Tổng giá trị ` + '`Total Length`' + String.raw` của cả 4 mảnh cộng lại bằng đúng $2\,820\ \text{bytes}$ như gói gốc ban đầu.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $D = 2\,800\ \text{B}$, $P_{\max} = 93 \times 8 = 744\ \text{B}$ (` + '`TotalLen = 764 B`' + String.raw` cho 3 mảnh đầu).`,
        String.raw`Mảnh 4: $D_4 = 2\,800 - 3 \times 744 = 2\,800 - 2\,232 = 568\ \text{B} \implies \text{TotalLen}_4 = 588\ \text{B}$, $\text{Offset}_4 = 2\,232 / 8 = 279$. Tổng ` + '`Total Length`' + String.raw` $= 764 \times 3 + 588 = 2\,880 = 2\,820 + 3 \times 20$ (nên D sai!).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm chứng 4 mảnh của IPv4 Datagram 2820 B qua MTU 770 B — Đáp án đúng: A, B, C',
          formula: String.raw`\begin{aligned}
D &= 2\,820 - 20 = 2\,800\ \text{B}, \qquad P_{\max} = \lfloor 750 / 8 \rfloor \times 8 = 744\ \text{B} \\
\text{Frag 1..3:} &\quad \text{Data} = 744,\ \text{TotalLen} = 764,\ \text{MF} = 1,\ \text{Offset} = 0,\, 93,\, 186 \\
\text{Frag 4:} &\quad \text{Data} = 2\,800 - 2\,232 = 568,\ \text{TotalLen} = 588,\ \text{MF} = 0,\ \text{Offset} = \frac{2\,232}{8} = 279
\end{aligned}`,
          condition:
            'A, B, C đúng 100%. Loại D vì tổng Total Length là 764 × 3 + 588 = 2880 B (tăng thêm 3 × 20 = 60 B do 3 IP Header mới).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q64',
      number: 64,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân lớp địa chỉ IPv4, dải **Private IP (RFC 1918)**, địa chỉ đặc biệt và tính hợp lệ của **Subnet Mask**:',
      options: [
        { label: 'A', text: 'Cả hai địa chỉ `172.32.10.5` và `192.169.1.10` đều là địa chỉ **Private IP** không thể định tuyến trên Internet công cộng.', isCorrect: false },
        { label: 'B', text: 'Ba dải Private IPv4 chuẩn RFC 1918 là **`10.0.0.0/8`**, **`172.16.0.0/12`** (`172.16`–`172.31`) và **`192.168.0.0/16`**; dải **`127.0.0.0/8`** là Loopback, **`169.254.0.0/16`** là APIPA và Lớp D (`224–239`) là **Multicast**.', isCorrect: true },
        { label: 'C', text: 'Mặt nạ `255.255.200.0` là một Subnet Mask IPv4 hợp lệ vì mọi octet đều nằm trong đoạn `[0, 255]`.', isCorrect: false },
        { label: 'D', text: 'Vì các bit `1` trong Subnet Mask bắt buộc phải đứng liên tiếp từ trái sang phải, mỗi octet của Subnet Mask chỉ có thể nhận một trong 9 giá trị: `0, 128, 192, 224, 240, 248, 252, 254, 255`.', isCorrect: true },
      ],
      thinkingSteps: [
        'So bẫy ranh giới Private IP: `172.16–172.31` mới là Private → `172.32.x.x` và `192.169.x.x` là **Public**!',
        'Kiểm tra `200` nhị phân = `11001000_2` (bit `1` không liên tiếp!) → `255.255.200.0` bất hợp lệ.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Khớp chính xác bảng địa chỉ IPv4 đặc biệt/Private và quy tắc 9 giá trị octet Subnet Mask (`chapter4.ts` Topic 3).',
            '**A — SAI:** `172.32.10.5` (vượt ngoài `172.31`) và `192.169.1.10` (không phải `192.168`) đều là **Public IP**.',
            '**C — SAI:** `200 = (11001000)_2` có bit `1` bị ngắt quãng bởi `00` nên không thể là Subnet Mask hợp lệ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q65',
      number: 65,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích địa chỉ IPv4 CIDR **`172.16.38.190/21`**:',
      options: [
        { label: 'A', text: 'Subnet Mask của ' + '`/21`' + ' là **' + '`255.255.248.0`' + String.raw`** (Magic Number / bước nhảy tại octet thứ 3 là $256 - 248 = 8$).`, isCorrect: true },
        { label: 'B', text: 'Địa chỉ `172.16.40.1/21` nằm **cùng một mạng con (subnet)** với địa chỉ `172.16.38.190/21`.', isCorrect: false },
        { label: 'C', text: 'Địa chỉ đường mạng (**Network ID**) là **`172.16.32.0/21`**, địa chỉ **Broadcast** là **`172.16.39.255`** và dải IP host hợp lệ là `172.16.32.1 – 172.16.39.254`.', isCorrect: true },
        { label: 'D', text: String.raw`Số lượng địa chỉ IP khả dụng gán được cho host trong mạng con này là $2^{32 - 21} - 2 = 2^{11} - 2 = 2\,046$ host.`, isCorrect: true },
      ],
      thinkingSteps: [
        'Prefix ' + '`/21`' + String.raw`: octet 3 có $21 - 16 = 5$ bit ` + '`1`' + ' (' + '`11111000_2 = 248`' + String.raw`), bước nhảy $= 8$ → các bội của 8: ` + '`0, 8, 16, 24, 32, 40, ...`' + '.',
        'Vì `32 <= 38 <= 39`, NetID là `172.16.32.0`, Broadcast là `172.16.39.255`, còn `172.16.40.1` thuộc mạng kế tiếp `172.16.40.0/21`!',
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm chứng Subnet `172.16.38.190/21` — Đáp án đúng: A, C, D',
          formula: String.raw`\begin{aligned}
\text{Mask } /21 &= 255.255.248.0, \qquad \text{Step}_{O3} = 256 - 248 = 8 \\
\lfloor 38 / 8 \rfloor \times 8 &= 32 \implies \text{NetID} = 172.16.32.0,\ \text{Broadcast} = 172.16.39.255 \\
\text{Usable Hosts} &= 2^{11} - 2 = 2\,046
\end{aligned}`,
          condition:
            'A, C, D đúng 100%. Loại B vì 172.16.40.1/21 có NetID là 172.16.40.0/21 (khác 172.16.32.0/21).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q66',
      number: 66,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích kỹ thuật chia **VLSM** trên mạng **`203.162.4.0/24`** cho 4 nhóm yêu cầu lần lượt là `100`, `50`, `25`, và `10` hosts, cùng các prefix đặc biệt `/30`, `/31`, `/32`:',
      options: [
        { label: 'A', text: 'Cấp phát theo thứ tự giảm dần cho ra 4 subnet không chồng lấn: `203.162.4.0/25` (`100h`), `203.162.4.128/26` (`50h`), `203.162.4.192/27` (`25h`), `203.162.4.224/28` (`10h`), và còn dư đúng `16` IP (`203.162.4.240/28`).', isCorrect: true },
        { label: 'B', text: 'Mạng `/30` (`255.255.255.252`) có đúng `2` host khả dụng thường dùng cho liên kết Point-to-Point giữa 2 Router; `/31` (`255.255.255.254`, RFC 3021) cũng dùng cho Point-to-Point 2 host; còn `/32` (`255.255.255.255`) là *host route* chỉ định duy nhất 1 host.', isCorrect: true },
        { label: 'C', text: 'Trong VLSM có thể cấp khối nhỏ trước (ví dụ `/28` bắt đầu ở `.0`), rồi nối ngay khối `/26` bắt đầu ở `.16` vì `203.162.4.16/26` là Network ID hợp lệ.', isCorrect: false },
        { label: 'D', text: 'Bốn yêu cầu `100 + 50 + 25 + 10` hosts cần tổng cộng `256` IP nên chia vừa khít sạch hoàn toàn mạng `203.162.4.0/24`, không dư địa chỉ nào.', isCorrect: false },
      ],
      thinkingSteps: [
        'Tính kích thước từng block VLSM: ' + '`100h → /25 (128)`' + ', ' + '`50h → /26 (64)`' + ', ' + '`25h → /27 (32)`' + ', ' + '`10h → /28 (16)`' + String.raw`; tổng $= 128 + 64 + 32 + 16 = 240 \implies$ dư $256 - 240 = 16$ IP (` + '`.240/28`' + ').',
        'Kiểm tra quy tắc căn lề (alignment): `.16` KHÔNG chia hết cho `64` nên `.16/26` bất hợp lệ (loại C)!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Bốn khối nối tiếp `.0/25`, `.128/26`, `.192/27`, `.224/28` dùng `240` IP, dư đúng `203.162.4.240/28`; ý nghĩa `/30`, `/31`, `/32` khớp `review.ts` Topic 4.',
            String.raw`**C — SAI:** Địa chỉ mạng của block size $B = 64$ (` + '`/26`' + ') bắt buộc chia hết cho ' + '`64`' + ' (' + '`.0, .64, .128, .192`' + '), nên ' + '`.16/26`' + ' bất hợp lệ.',
            '**D — SAI:** Tổng dùng `240` IP `< 256` nên còn dư `16` IP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q67',
      number: 67,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **IPv6 Base Header cố định 40 bytes** và các đặc điểm kiến trúc của **IPv6** (`NetworkLayer.pdf` & `MMT.pdf`):',
      options: [
        { label: 'A', text: 'IPv6 Base Header có kích thước cố định **`40 bytes`** gồm 8 trường: `Version` (`4 bit`), `Traffic Class` (`8 bit`), **`Flow Label` (`20 bit`)**, `Payload Length` (`16 bit`), **`Next Header` (`8 bit`)**, **`Hop Limit` (`8 bit`)**, `Source Address` (`128 bit`) và `Destination Address` (`128 bit`).', isCorrect: true },
        { label: 'B', text: 'So với IPv4, IPv6 **loại bỏ trường `Header Checksum`** (giúp Router chuyển tiếp nhanh hơn), **bỏ phân mảnh tại Router trung gian** (Router hủy gói vượt MTU và gửi `ICMPv6 Packet Too Big` để nguồn tự điều chỉnh), và **bỏ hoàn toàn địa chỉ Broadcast** (thay bằng Multicast).', isCorrect: true },
        { label: 'C', text: 'Do không có trường `Options` trong Base Header, IPv6 không thể hỗ trợ các tiêu đề mở rộng hay bảo mật IPsec; đồng thời mọi máy trạm IPv6 bắt buộc phải có DHCPv6 Server mới cấu hình được địa chỉ.', isCorrect: false },
        { label: 'D', text: 'IPv6 hỗ trợ cơ chế tự cấu hình địa chỉ không trạng thái **SLAAC** (*Stateless Address Autoconfiguration*), hỗ trợ tích hợp kiến trúc bảo mật **IPsec** và dùng chuỗi **Extension Headers** liên kết qua trường `Next Header`; học liệu `MMT.pdf` ghi nhận 3 phiên bản IP là **`IPv4`**, **`IPv5` (RFC 1819)** và **`IPv6`**.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra tổng kích thước 8 trường IPv6 Base Header: $4 + 8 + 20 + 16 + 8 + 8 + 128 + 128 = 320\ \text{bits} = 40\ \text{bytes}$.`,
        'Rà 5 đặc trưng kiến trúc IPv6: bỏ Checksum, bỏ Router fragmentation, bỏ Broadcast, dùng chuỗi `Extension Headers` qua `Next Header`, hỗ trợ **IPsec** và **SLAAC**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác 8 trường của IPv6 Base Header (`320 bits = 40 bytes`), 3 điểm lược bỏ quan trọng so với IPv4 (Checksum, Router fragmentation, Broadcast), cơ chế **SLAAC**, **IPsec**, **Extension Headers** và 3 phiên bản `IPv4/IPv5/IPv6` (`MMT.pdf` & `NetworkLayer.pdf`).',
            '**C — SAI:** IPv6 hỗ trợ mở rộng linh hoạt qua chuỗi `Extension Headers` (kể cả IPsec) và cho phép máy trạm tự cấu hình địa chỉ qua **SLAAC** mà không bắt buộc phải có DHCPv6 Server.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q68',
      number: 68,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về kỹ thuật **NAT / NAPT**, **Port Forwarding** và các tranh cãi kiến trúc xung quanh NAT (`NetworkLayer.pdf` p.33–35 & `NetworkLayerEng.pdf` p.24, 28):',
      options: [
        { label: 'A', text: 'Một NAT Router dùng 1 địa chỉ IPv4 Public chỉ có thể phục vụ tối đa đúng `254` kết nối đồng thời từ mạng nội bộ ra Internet.', isCorrect: false },
        { label: 'B', text: 'NAT hoàn toàn tuân thủ tuyệt đối nguyên lý phân tầng và End-to-End vì Router NAT chỉ đọc địa chỉ IP ở Tầng 3 mà không bao giờ chỉnh sửa trường Port ở Tầng 4.', isCorrect: false },
        { label: 'C', text: String.raw`Nhờ sử dụng trường số hiệu cổng **16-bit (NAPT/PAT)**, 1 địa chỉ IPv4 Public trên NAT Router có thể hỗ trợ đồng thời hơn **$60\,000$ kết nối** từ các thiết bị Private IP nội bộ, đồng thời giúp đổi ISP mà không cần đổi dải IP bên trong LAN.`, isCorrect: true },
        { label: 'D', text: '**Port Forwarding** cấu hình ánh xạ tĩnh một cổng cố định trên WAN IP của NAT Router vào đúng `(LAN IP, Port)` của máy chủ bên trong mạng nội bộ để giải quyết bài toán *NAT Traversal*; tuy nhiên NAT gây tranh cãi vì vi phạm nguyên lý **End-to-End** khi Router can thiệp sửa Port tầng 4.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra sức chứa PAT (16-bit port $\implies > 60\,000$ kết nối, không phải ` + '`254`' + '!), vai trò Port Forwarding, và lý do NAT gây tranh cãi (sửa trường Port tầng 4, cản trở P2P/Server sau NAT).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: C, D',
          items: [
            '**C, D — ĐÚNG:** Khớp chính xác `chapter4.ts` Topic 4 (`NetworkLayer.pdf` p.33–35 & `NetworkLayerEng.pdf` p.28).',
            String.raw`**A — SAI:** PAT phân biệt kết nối bằng số hiệu cổng 16-bit nên 1 Public IP hỗ trợ $> 60\,000$ kết nối đồng thời.`,
            '**B — SAI:** Ngược sự thật — NAT Router chỉnh sửa cả trường **Port ở Tầng 4** (và tính lại checksum), vi phạm phân tầng thuần túy và nguyên lý End-to-End.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q69',
      number: 69,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao thức báo lỗi & chẩn đoán **ICMP**, cơ chế lệnh **`ping` / `traceroute`** và các ngoại lệ không gửi ICMP (`MMT.pdf` tr. 26–28):',
      options: [
        { label: 'A', text: '**ICMP** thuộc **Tầng Mạng (Layer 3)** (gói ICMP nằm trong payload của gói IP với `Protocol = 1`); lệnh **`ping`** dùng `Type 8, Code 0` (*Echo Request*) và `Type 0, Code 0` (*Echo Reply*).', isCorrect: true },
        { label: 'B', text: 'Lệnh **`traceroute`** tăng dần giá trị `TTL` (`1, 2, 3, ...`) khiến từng Router trung gian trả về **ICMP `Type 11, Code 0` (*TTL Expired*)**, và khi chạm tới máy đích cuối cùng (gửi tới cổng UDP không tồn tại) nhận được **ICMP `Type 3, Code 3` (*Port Unreachable*)**.', isCorrect: true },
        { label: 'C', text: 'Để tránh bão gói lỗi, Router/Host **KHÔNG** gửi thông điệp báo lỗi ICMP đối với: (1) bản thân một bản tin báo lỗi ICMP khác, (2) gói tin **Broadcast hoặc Multicast**, và (3) các mảnh phân mảnh **không phải mảnh đầu tiên (`Offset > 0`)**.', isCorrect: true },
        { label: 'D', text: 'ICMP là giao thức thuộc **Tầng Giao vận (Layer 4)** chạy trên nền TCP để đảm bảo mọi bản tin báo lỗi đều được truyền lại tin cậy.', isCorrect: false },
      ],
      thinkingSteps: [
        'Nhớ ICMP nằm ở **Tầng 3 (Network)** (dù đóng gói trên IP), thuộc các mã `Type 0, 8, 3 (Code 0..5), 11 (Code 0..1)` và 3 trường hợp không gửi báo lỗi ICMP.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp hoàn toàn `chapter4.ts` Topic 4 và `MMT.pdf` tr. 26–28.',
            '**D — SAI:** ICMP thuộc **Tầng 3 (Network)**, đóng gói trực tiếp trong IP (`Protocol = 1`), KHÔNG chạy trên TCP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q70',
      number: 70,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao thức **IPv6**, quy tắc rút gọn địa chỉ (`IPaddress.pdf`) và kỹ thuật **Tunneling** (`NetworkLayer.pdf` p.35–39):',
      options: [
        { label: 'A', text: 'Địa chỉ IPv6 `fe80:0000:0000:0000:0200:0000:0000:0010` được rút gọn chuẩn và hợp lệ thành `fe80::200::10` (dùng hai dấu `::`) hoặc `fe80::2::1`.', isCorrect: false },
        { label: 'B', text: 'Địa chỉ IPv6 dài **128 bit** (8 nhóm × 16 bit hex), **không còn địa chỉ Broadcast** (thay bằng Multicast `ff00::/8`); các tiền tố chuẩn gồm Global Unicast `2000::/3`, Link-Local `fe80::/10`, Unique Local `fc00::/7` và Loopback `::1`.', isCorrect: true },
        { label: 'C', text: 'IPv6 Header có độ dài biến thiên `20–60 bytes`, giữ nguyên trường `Header Checksum` và cho phép mọi Router trung gian phân mảnh gói tin trực tiếp giống IPv4.', isCorrect: false },
        { label: 'D', text: 'IPv6 Header cố định **`40 bytes`**, loại bỏ `Header Checksum`, thay `TTL` bằng **`Hop Limit`**, không cho Router trung gian phân mảnh; trong kỹ thuật **IPv6 Tunneling**, toàn bộ gói IPv6 gốc được đóng gói làm **Payload bên trong một gói IPv4** khi đi qua hạ tầng lõi IPv4.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy IPv6: `::` chỉ dùng **tối đa 1 lần** và tuyệt đối không xóa số `0` đứng cuối nhóm (`0200` → `200`, `0010` → `10`!) → loại A.',
        'Kiểm tra IPv6 Header: **cố định `40 B`**, bỏ Checksum, bỏ phân mảnh tại Router, bỏ Broadcast → loại C, chọn B & D!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Đúng toàn bộ đặc tả IPv6 128-bit, các tiền tố chuẩn, Header cố định `40 B` và cơ chế IPv6-in-IPv4 Tunneling (`chapter4.ts` Topic 4).',
            '**A — SAI:** Dùng `::` tới **2 lần** (vi phạm quy tắc tối đa 1 lần!) và xóa sai số `0` cuối nhóm (`0200 → 2`, `0010 → 1`); dạng rút gọn đúng phải là `fe80::200:0:0:10`.',
            '**C — SAI:** Mô tả sai toàn bộ đặc tính của IPv4 gán sang IPv6.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },

    // ----------------------- CHƯƠNG 5 (Q71–Q80 · 10 câu) -----------------------
    {
      id: 'mock-csc10008-e2-q71',
      number: 71,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh tổng hợp các giao thức **Email (`SMTP`, `POP3`, `IMAP`)** và truyền tệp **FTP** ở Tầng Ứng dụng:',
      options: [
        { label: 'A', text: '**SMTP (`TCP 25`)** là giao thức **Push** dùng để gửi và chuyển tiếp thư qua chuỗi lệnh văn bản (`HELO`, `MAIL FROM`, `RCPT TO`, `DATA`, `QUIT`), không dùng để kéo thư từ Mailbox về máy người nhận.', isCorrect: true },
        { label: 'B', text: '**POP3 (`TCP 110`)** là giao thức **Pull** tải thư về máy cục bộ (*download-and-delete* hoặc *download-and-keep*, không đồng bộ cấu trúc thư mục đa thiết bị), còn **IMAP (`TCP 143`)** lưu giữ và đồng bộ thư cùng cây thư mục trực tiếp trên Mail Server.', isCorrect: true },
        { label: 'C', text: 'Cả **FTP** và **HTTP** đều truyền lệnh điều khiển và dữ liệu tệp chung trên **1 kết nối TCP duy nhất (*in-band*)**, và **FTP Server** hoàn toàn phi trạng thái (*stateless*) giống HTTP.', isCorrect: false },
        { label: 'D', text: '**FTP** truyền thông tin điều khiển theo kiểu **out-of-band** qua 2 kết nối **TCP** tách biệt (**`TCP 21`** Control giữ mở suốt phiên và **`TCP 20`** Data trong Active FTP mở riêng cho từng tệp), đồng thời **FTP Server có lưu trạng thái (stateful)** như đăng nhập và thư mục làm việc hiện hành.', isCorrect: true },
      ],
      thinkingSteps: [
        'Đối chiếu bộ 4 giao thức: `SMTP` (Push, TCP 25), `POP3` (Pull, TCP 110, tải về cục bộ), `IMAP` (TCP 143, đồng bộ trên server), `FTP` (TCP 21 Control / TCP 20 Active Data, out-of-band, stateful).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn `Tong_hop` Phần 7.6–7.7 và `chapter2.ts` Topic 3 về cổng chuẩn, chiều Push/Pull, đồng bộ IMAP vs POP3 và tính chất out-of-band/stateful của FTP.',
            '**C — SAI:** Truyền *in-band* và *stateless* là đặc trưng của **HTTP**, trái ngược hoàn toàn với **FTP** (*out-of-band* 2 kết nối TCP và *stateful*).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q72',
      number: 72,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về toán học phép chia modulo-2 và khả năng phát hiện lỗi của **CRC (Cyclic Redundancy Check)** với đa thức sinh $G(x) = x^4 + x + 1$ ($G = \texttt{10011}$, bậc $r = 4$):`,
      options: [
        { label: 'A', text: String.raw`Phép cộng và phép trừ trong chia modulo-2 của CRC đều thực hiện bằng phép **XOR** (không nhớ, không mượn); bên gửi thêm đúng $r = 4$ bit ` + '`0`' + String.raw` vào sau dữ liệu $D$ để chia cho $G$ lấy $4$ bit dư $R$.`, isCorrect: true },
        { label: 'B', text: String.raw`Tại phía nhận, trước khi kiểm tra khung $T'$ ($d + r$ bit), bên nhận phải tiếp tục nối thêm $r = 4$ bit ` + '`0`' + String.raw` vào đuôi $T'$ rồi mới chia cho $G$; nếu số dư khác ` + '`0`' + String.raw` thì CRC tự động đảo bit để sửa lỗi.`, isCorrect: false },
        { label: 'C', text: String.raw`CRC với đa thức sinh bậc $r$ phát hiện được **mọi lỗi cụm (*burst error*) có độ dài $< r + 1$ bit** (tức $\le r$ bit liên tiếp; với $r = 4$ là $\le 4$ bit); khi phía nhận chia trực tiếp $T'$ cho $G$ mà thu số dư khác ` + '`0`' + String.raw` thì phát hiện có lỗi và hủy khung.`, isCorrect: true },
        { label: 'D', text: String.raw`Ethernet chuẩn sử dụng **CRC-32** ($r = 32$ bit) với đa thức bậc ` + '`32`' + ' để tự sửa tới ' + '`16`' + ' bit lỗi liên tiếp trên mỗi frame mà không cần hủy bỏ.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Nhớ 3 quy tắc vàng CRC: (1) cộng/trừ modulo-2 = XOR; (2) phía nhận chia **trực tiếp** $T'$ cho $G$ (KHÔNG thêm $r$ số ` + '`0`' + ' nữa!) và kiểm tra dư ' + '`== 0`' + '; (3) CRC chỉ **phát hiện** (hủy frame lỗi), KHÔNG tự sửa lỗi.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            String.raw`**A, C — ĐÚNG:** Khớp hoàn toàn nguyên lý toán học $T = D \cdot 2^r \oplus R$ và định lý lỗi cụm $< r + 1$ bit (` + '`chapter5.ts`' + ' Topic 1).',
            String.raw`**B — SAI:** Phía nhận chia thẳng $T'$ cho $G$ (không thêm ` + '`0`' + ' nữa) và CRC chỉ phát hiện, không tự sửa lỗi.',
            '**D — SAI:** Ethernet CRC-32 (`4 bytes`) chỉ dùng để phát hiện lỗi và hủy khung hỏng lặng lẽ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q73',
      number: 73,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Kiểm chứng công thức ràng buộc số bit parity **Mã Hamming ($2^p \ge d + p + 1$)** và **Khoảng cách Hamming ($d_{\min}$)**:`,
      options: [
        { label: 'A', text: String.raw`Với dữ liệu $d = 11$ bit, số bit parity tối thiểu là $p = 4$ (tạo từ mã Hamming(15,11) vì $2^4 = 16 \ge 11 + 4 + 1 = 16$ thỏa dấu bằng); với $d = 12$ bit cần tối thiểu $p = 5$ bit parity ($M = 17$ bit).`, isCorrect: true },
        { label: 'B', text: String.raw`Một bộ mã có khoảng cách Hamming tối thiểu $d_{\min} = 4$ phát hiện được tối đa $d_{\min} - 1 = 3$ bit lỗi, nhưng chỉ sửa được tối đa $\lfloor (d_{\min} - 1) / 2 \rfloor = 1$ bit lỗi.`, isCorrect: true },
        { label: 'C', text: String.raw`Khi giải mã Hamming phía nhận, nếu **chỉ có duy nhất 1 nhóm parity báo lỗi** (ví dụ chỉ $p_4$ sai), suy ra vị trí lỗi $\text{pos} = 4$ nằm tại **chính bản thân bit parity $p_4$**, còn toàn bộ các bit dữ liệu vẫn nguyên vẹn.`, isCorrect: true },
        { label: 'D', text: String.raw`Trong công thức $2^p \ge d + p + 1$, số hạng ` + '`+1`' + String.raw` ở vế phải là dư thừa nên có thể bỏ đi; ngoài ra các bit parity được đặt ở các vị trí chẵn ` + '`2, 4, 6, 8, ...`' + String.raw`.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra dấu bằng: $d=11, p=4 \implies 16 \ge 16$ (đúng!); $d=12, p=4 \implies 16 < 17$ (loại $\to p=5$).`,
        String.raw`Kiểm tra $d_{\min} = 4$: phát hiện $3$, sửa $\lfloor 3/2 \rfloor = 1$. Số hạng $+1$ đại diện cho trạng thái syndrome $= 0$ (không lỗi), và vị trí parity là lũy thừa của $2$ (` + '`1, 2, 4, 8, ...`' + String.raw`), KHÔNG phải mọi số chẵn!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** Cả 3 nhận định về mốc $d=11/12$, công thức khoảng cách Hamming $d_{\min}=4$ và trường hợp lỗi tại chính bit parity $p_4$ đều khớp chuẩn ` + '`HammingCode.pdf`' + '.',
            String.raw`**D — SAI:** Số hạng $+1$ bắt buộc để biểu diễn trạng thái "không lỗi" (` + '`syndrome = 0`' + '), và bit parity nằm tại vị trí **lũy thừa của 2** (' + '`1, 2, 4, 8, 16, ...`' + '), không phải vị trí chẵn (' + '`6`' + ' là bit dữ liệu!).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q74',
      number: 74,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích quy tắc nhóm kiểm tra **"Lấy $k$, bỏ $k$"** và giải mã **Mã Hamming (Even Parity)** theo ` + '`HammingCode.pdf`' + ':',
      options: [
        { label: 'A', text: 'Trong từ mã Hamming(12,8) đánh số ' + '`1..12`' + String.raw` từ trái sang phải, bit kiểm tra $p_4$ chỉ kiểm tra 4 vị trí ` + '`4, 5, 6, 7`' + ' và bỏ qua vị trí ' + '`12`' + '.', isCorrect: false },
        { label: 'B', text: 'Trong từ mã Hamming(12,8) đánh số ' + '`1..12`' + String.raw`, theo quy tắc "lấy 4, bỏ 4" (nhị phân có bit $2^2 = 1$), bit kiểm tra $p_4$ kiểm tra đúng 5 vị trí là **` + '`4, 5, 6, 7`' + ' và ' + '`12`' + String.raw`** (vì $12 = 8 + 4 = (1100)_2$).`, isCorrect: true },
        { label: 'C', text: 'Với từ mã Hamming(7,4) quy ước **Even Parity** nhận được là **' + '`1000101`' + String.raw`**, chỉ có nhóm $p_4$ sai nên lỗi nằm tại vị trí ` + '`4`' + '.', isCorrect: false },
        { label: 'D', text: 'Với từ mã Hamming(7,4) quy ước **Even Parity** nhận được là **' + '`1000101`' + String.raw`**, hai nhóm $p_1$ (` + '`1,3,5,7`' + ' → 3 số ' + '`1`' + String.raw`) và $p_2$ (` + '`2,3,6,7`' + ' → 1 số ' + '`1`' + String.raw`) đều sai còn $p_4$ đúng (` + '`2`' + ' số ' + '`1`' + '), nên lỗi ở vị trí **' + '`3`' + String.raw` ($1+2$)** và dữ liệu gốc ` + '`4`' + ' bit sau sửa là **' + '`1101`' + '**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra ' + '`d12`' + String.raw` trong $p_4$: lấy ` + '`4,5,6,7`' + ', bỏ ' + '`8,9,10,11`' + ', **lấy tiếp ' + '`12`' + '** → loại A, chọn B!',
        'Kiểm tra Even Parity trên ' + '`1 0 0 0 1 0 1`' + String.raw`: $p_1 = (1,0,1,1)$ lẻ → sai (` + '`+1`' + String.raw`); $p_2 = (0,0,0,1)$ lẻ → sai (` + '`+2`' + String.raw`); $p_4 = (0,1,0,1)$ chẵn → đúng ⇒ lỗi vị trí ` + '`3`' + ', sửa thành ' + '`1010101`' + ' → data ' + '`(d3,d5,d6,d7) = 1101`' + '!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Vị trí ' + '`12 = (1100)_2`' + String.raw` thuộc cả $p_4$ lẫn $p_8$; kiểm chứng syndrome Even Parity trên ` + '`1000101`' + String.raw` cho $p_1, p_2$ lẻ $\implies \text{pos} = 1 + 2 = 3$, sửa bit 3 thành ` + '`1`' + ' thu ' + '`1010101`' + ' và dữ liệu ' + '`1101`' + '.',
            '**A, C — SAI:** Bỏ sót bit ' + '`12`' + String.raw` ở $p_4$ và tính sai parity trên ` + '`1000101`' + '.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q75',
      number: 75,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân cấp hệ thống **DNS**, vai trò **ICANN**, giao thức **UDP `53` vs TCP `53`** và so sánh truy vấn **Recursive** vs **Iterative**:',
      options: [
        { label: 'A', text: 'Hệ thống **DNS** tổ chức cơ sở dữ liệu phân tán theo phân cấp từ trên xuống gồm **Root DNS Server** (`13` máy chủ gốc logic `A`–`M` phân tán toàn cầu bằng Anycast) → **TLD DNS Server** (`.com`, `.org`, `.vn`, `.edu`...) → **Authoritative DNS Server** của tổ chức, kết hợp **Local DNS Server** làm đầu mối truy vấn và lưu cache.', isCorrect: true },
        { label: 'B', text: 'Trong truy vấn **Iterative (Lặp)**, Root DNS Server tự mình đi hỏi tiếp TLD DNS và Authoritative DNS để lấy địa chỉ IP cuối cùng rồi mới trả kết quả cho Local DNS Server.', isCorrect: false },
        { label: 'C', text: 'DNS sử dụng **UDP cổng `53`** cho các truy vấn phân giải tên miền thông thường (giảm độ trễ bắt tay), và sử dụng **TCP cổng `53`** cho **Zone Transfer** (đồng bộ dữ liệu giữa Primary NS và Secondary NS) hoặc khi bản tin phản hồi vượt giới hạn kích thước UDP.', isCorrect: true },
        { label: 'D', text: 'Tổ chức **ICANN** điều phối quản lý hệ thống tên miền toàn cầu (vùng gốc Root DNS và các TLD); trên thực tế, chặng `Client → Local DNS` thường chạy **Recursive**, còn `Local DNS → Root / TLD / Authoritative` thường chạy **Iterative** (trả về địa chỉ máy chủ cấp kế tiếp nhằm tránh quá tải cho tầng Root/TLD).', isCorrect: true },
      ],
      thinkingSteps: [
        'Phân biệt **Recursive** (máy chủ được hỏi chịu trách nhiệm giải quyết trọn gói tới khi có đáp án cuối) vs **Iterative** (máy chủ được hỏi chỉ trả về địa chỉ tham chiếu của máy chủ DNS cấp tiếp theo).',
        'Nhớ quy tắc cổng `53`: **UDP 53** cho truy vấn thường, **TCP 53** cho Zone Transfer; và **ICANN** quản lý hệ thống tên miền gốc toàn cầu.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp hoàn toàn `DNS.pdf`, `Tong_hop` Phần 5 và `chapter2.ts` Topic 4 về phân cấp Root→TLD→Authoritative→Local, UDP/TCP 53, ICANN và phối hợp Recursive + Iterative.',
            '**B — SAI:** Mô tả sai sang **Recursive** — trong truy vấn **Iterative**, Root DNS chỉ trả về địa chỉ của TLD DNS để Local DNS tự hỏi tiếp.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q76',
      number: 76,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về tính chất **hướng kết nối (Connection-oriented)**, quá trình **TCP 3-Way Handshake** và cấu trúc **20 bytes TCP Header** chuẩn:',
      options: [
        { label: 'A', text: 'TCP là giao thức **hướng kết nối, điểm-tới-điểm và song công toàn phần (full-duplex)**; trong **3-Way Handshake** với `ISN` khởi tạo, Client gửi `SYN=1, Seq=1000` → Server trả `SYN=1, ACK=1, Seq=4000, Ack=1001` → Client xác nhận `ACK=1, Seq=1001, Ack=4001`.', isCorrect: true },
        { label: 'B', text: 'Trường **`Header Length` (4 bit)** trong TCP Header tính trực tiếp theo đơn vị `1 byte`, nên TCP Header chuẩn `20 bytes` (không có Options) mang giá trị `Header Length = 20`.', isCorrect: false },
        { label: 'C', text: 'Trường **`Receive Window (rwnd)`** (`16 bit`) dùng để chỉ vị trí kết thúc dữ liệu khẩn cấp khi `URG = 1`, còn **`Urgent Data Pointer`** (`16 bit`) thông báo khoảng trống bộ đệm cho Flow Control.', isCorrect: false },
        { label: 'D', text: 'TCP Header chuẩn tối thiểu **`20 bytes`** (`Header Length = 5` theo đơn vị từ `4 bytes`), gồm trường **`Seq` (`32 bit`)** đánh số byte đầu tiên của payload, **`Ack` (`32 bit`)** chỉ byte kế tiếp đang mong đợi, **`rwnd` (`16 bit`)** phục vụ kiểm soát luồng và **`Urgent Data Pointer` (`16 bit`)** có hiệu lực khi cờ `URG = 1`.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra số học 3-Way Handshake (`SYN` tiêu tốn 1 số thứ tự → `1000 → Ack=1001`, `4000 → Ack=4001`) và đơn vị trường `Header Length` (`5 × 4 bytes = 20 bytes`, không thể ghi giá trị `20` trong trường `4 bit` tối đa `15`!).',
        'Kiểm tra đúng chức năng `rwnd` (Flow Control) vs `Urgent Data Pointer` (đi cùng cờ `URG = 1`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp chính xác tính chất Connection-oriented/full-duplex, chuỗi 3-Way Handshake (`SYN / SYN-ACK / ACK`) và cấu trúc 20B TCP Header (`Transportlayer.pdf` & `chapter3.ts` Topic 3).',
            '**B — SAI:** Trường `Header Length` chỉ có `4 bit` (tối đa `15`), tính theo đơn vị từ `32-bit` (`4 bytes`), nên `20 bytes` tương ứng giá trị `5`.',
            '**C — SAI:** Đảo ngược hoàn toàn chức năng giữa `rwnd` (Flow Control) và `Urgent Data Pointer` (đi cùng cờ `URG`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q77',
      number: 77,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về triển khai **Proxy Server (`Forward / Reverse / Transparent`)**, phân loại **Firewall (L3/L4 vs L7)** và bảo mật ứng dụng Web (**Cookie**, **HTTPS/TLS**):',
      options: [
        { label: 'A', text: '**Forward Proxy** đứng phía mạng Client để đại diện gửi yêu cầu ra Internet (lưu cache, kiểm soát truy cập, ẩn IP Client); **Reverse Proxy** đứng trước cụm Web Server để tiếp nhận yêu cầu từ Internet (cân bằng tải, cache, che giấu server nội bộ); **Transparent Proxy** được hạ tầng mạng tự chuyển hướng mà Client **không cần cấu hình trình duyệt**.', isCorrect: true },
        { label: 'B', text: '**Packet-Filtering Firewall** kiểm soát gói tin ở **Layer 3/4** (dựa trên địa chỉ IP, Port, cờ TCP), trong khi **Application Firewall** phân tích sâu nội dung giao thức ở **Layer 7** (URL, HTTP header/method) theo chính sách bảo mật.', isCorrect: true },
        { label: 'C', text: 'Bật cờ `HttpOnly` trên **HTTP Cookie** đã tự động mã hóa toàn bộ dữ liệu trên đường truyền, giúp HTTP cổng `80` an toàn tuyệt đối mà không cần **HTTPS (`TLS/SSL`, port `443`)**.', isCorrect: false },
        { label: 'D', text: '**HTTPS (mặc định port `443`)** tích hợp lớp mã hóa **TLS/SSL** để bảo vệ tính bí mật và toàn vẹn dữ liệu Web; kết hợp với các cờ bảo vệ Cookie chuẩn (**`Secure`**, **`HttpOnly`**, **`SameSite`**) giúp giảm nguy cơ nghe lén và đánh cắp phiên.', isCorrect: true },
      ],
      thinkingSteps: [
        'Phân biệt 3 dạng Proxy: **Forward** (đại diện phía Client), **Reverse** (đại diện phía Server), **Transparent** (Client không cần cấu hình).',
        'Phân biệt Packet-Filtering Firewall (`L3/L4`) vs Application Firewall (`L7`), và nhớ rõ cờ `HttpOnly` chỉ chặn JavaScript truy cập Cookie (không mã hóa đường truyền — bắt buộc cần `HTTPS/TLS 443`!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác `Tong_hop` Phần 9, `01 - Overview.pdf` Slides 30–31 và lý thuyết bảo mật Web (`HTTPS/TLS port 443` + 3 cờ bảo vệ Cookie).',
            '**C — SAI:** Cờ `HttpOnly` chỉ ngăn JavaScript đọc Cookie (hạn chế XSS), hoàn toàn không mã hóa lưu lượng mạng — muốn chống nghe lén bắt buộc dùng **HTTPS (`TLS/SSL`, port `443`)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q78',
      number: 78,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Địa chỉ MAC (48-bit)**, phân biệt **MAC vs IP** và hoạt động của giao thức **ARP (`Address Resolution Protocol`)**:',
      options: [
        { label: 'A', text: 'Địa chỉ MAC có cấu trúc phân cấp giống địa chỉ IP, nên khi di chuyển một máy tính sang mạng LAN khác thì địa chỉ MAC của thiết bị phải tự động đổi lại theo tiền tố mạng mới.', isCorrect: false },
        { label: 'B', text: 'Địa chỉ MAC dài **48 bit (`6 bytes`)** có cấu trúc phẳng và di động (**`24 bit` đầu là mã OUI** do tổ chức **IEEE** quản lý cấp cho nhà sản xuất + `24 bit` sau định danh giao diện), địa chỉ Broadcast MAC là **`FF:FF:FF:FF:FF:FF`** (48 bit `1`); khác với địa chỉ IP mang tính phân cấp và thay đổi theo mạng.', isCorrect: true },
        { label: 'C', text: 'Giao thức **ARP** phân giải từ **IP → MAC trong cùng một mạng cục bộ**: `ARP Request` gửi **Broadcast**, `ARP Reply` gửi **Unicast**, kết quả `<IP; MAC; TTL>` lưu tạm trong **ARP Table** (RAM); khi gửi gói sang **mạng khác**, Host dùng ARP hỏi **MAC của Default Gateway (Router)**.', isCorrect: true },
        { label: 'D', text: 'Khi Host A gửi gói tin sang Host B ở một mạng khác phía sau Router R, Host A gửi gói `ARP Request` đi xuyên qua Router R sang mạng của B để lấy trực tiếp địa chỉ MAC của Host B.', isCorrect: false },
      ],
      thinkingSteps: [
        'Phân biệt **MAC** (48-bit, phẳng, di động, OUI của IEEE, Broadcast `FF:FF:FF:FF:FF:FF`, cục bộ từng chặng) vs **IP** (32/128-bit, phân cấp, đổi theo mạng, đầu–cuối).',
        'Nhớ quy tắc ARP: Router chặn Broadcast tầng 2 nên `ARP Request` **không bao giờ vượt qua Router**; để gửi ra mạng khác, Host dùng ARP tìm MAC của **Default Gateway**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Khớp hoàn toàn bảng so sánh MAC vs IP (`chapter5.ts` Topic 4) và cơ chế ARP / Default Gateway (`MMT.pdf` tr. 32).',
            '**A — SAI:** Địa chỉ MAC là phẳng (*flat*) và di động (*portable*, không đổi khi chuyển sang LAN khác); địa chỉ IP mới phân cấp và thay đổi theo mạng.',
            '**D — SAI:** Router không chuyển tiếp gói Broadcast ARP sang mạng khác.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q79',
      number: 79,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **Khung Ethernet (IEEE 802.3)**, bảng mã **EtherType**, cơ chế **Switch tự học bảng CAM** và cổng **Access vs Trunk** trong **VLAN (IEEE 802.1Q)**:',
      options: [
        { label: 'A', text: 'Trong khung **Ethernet (IEEE 802.3)**, sau `Preamble + SOF` (`8 bytes`), trường **`Destination MAC (6 B)` đứng TRƯỚC `Source MAC (6 B)`** để tối ưu chuyển mạch nhanh; phần `Data + Pad` dài `46–1500 bytes` (khung `64–1518 bytes` chưa tính Preamble) và kết thúc bằng **`CRC-32 / FCS` (`4 bytes`)**.', isCorrect: true },
        { label: 'B', text: 'Các mã **EtherType (`2 bytes`)** chuẩn gồm **`0x0800`** (IPv4), **`0x0806`** (ARP), **`0x8100`** (IEEE 802.1Q VLAN) và **`0x86DD`** (IPv6); Ethernet cung cấp dịch vụ **không kết nối (connectionless)** và **không tin cậy** (sai CRC thì hủy khung lặng lẽ, không gửi ACK/NAK ở tầng 2).', isCorrect: true },
        { label: 'C', text: 'Trong **VLAN (IEEE 802.1Q)**, **Access port** kết nối thiết bị đầu cuối thuộc 1 VLAN duy nhất (khung không gắn thẻ tag), còn **Trunk port** nối giữa các Switch (hoặc Switch–Router) truyền đồng thời nhiều VLAN bằng cách gắn thẻ **4-byte 802.1Q** (`TPID = 0x8100` + `12-bit VLAN ID`); Switch tự học bảng **CAM** từ **`Source MAC`** của khung đến.', isCorrect: true },
        { label: 'D', text: 'Mọi cổng **Access port** đều bắt buộc chèn thẻ `4-byte 802.1Q` vào khung gửi tới máy trạm đầu cuối, và Ethernet là giao thức hướng kết nối có bắt tay 3 bước tương tự TCP.', isCorrect: false },
      ],
      thinkingSteps: [
        'Kiểm tra thứ tự đặc biệt của Ethernet Frame (`MMT.pdf` tr. 33): `Destination MAC` đứng TRƯỚC `Source MAC`; độ dài `Data + Pad` `46–1500 B`, tổng khung `64–1518 B`, `CRC-32` `4 B`.',
        'Phân biệt **Access port** (1 VLAN, untagged) vs **Trunk port** (nhiều VLAN, gắn 4-byte 802.1Q tag `0x8100`) và bản chất **connectionless, unreliable** của Ethernet.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp 100% `Datalinklayer.pdf` Slides 67–68, `MMT.pdf` tr. 33, 39 và lý thuyết VLAN 802.1Q Access/Trunk (`chapter5.ts` Topic 4).',
            '**D — SAI:** Cổng **Access port** gửi khung không gắn thẻ tag tới thiết bị đầu cuối (chỉ cổng **Trunk** mới gắn thẻ `802.1Q`), và Ethernet là giao thức **không kết nối, không tin cậy** (không có bắt tay 3 bước hay ACK/NAK).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
    {
      id: 'mock-csc10008-e2-q80',
      number: 80,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế tự học của **Ethernet Switch**, mạng LAN ảo **VLAN (IEEE 802.1Q)** và tổng hợp chuỗi **"A Day in the Life of a Web Page Request"** (`Linkandlayers.pdf` Slides 6-96..6-101):',
      options: [
        { label: 'A', text: 'Ethernet Switch tự học (**self-learning**) bằng cách lưu cặp `(Source MAC, cổng vào, TTL)` vào Switch Table, rồi tra cứu theo **`Destination MAC`**: cùng cổng vào thì **Filtering (hủy)**, khác cổng đã biết thì **Forwarding**, chưa có trong bảng (hoặc Broadcast) thì **Flooding** ra tất cả các cổng trừ cổng vào.', isCorrect: true },
        { label: 'B', text: 'Switch tự học bảng MAC dựa trên trường **`Destination MAC`** của frame đến, và các cổng **Trunk** chuẩn `802.1Q` giữa hai Switch dùng để gộp chung tất cả Broadcast Domain của mọi VLAN lại thành 1 miền duy nhất.', isCorrect: false },
        { label: 'C', text: 'Khi một laptop mới cắm vào mạng LAN (chưa có IP, mọi cache đều rỗng) mở trình duyệt truy cập `www.google.com`, trình tự giao thức đầu tiên phải là **HTTP GET → TCP SYN → DNS → ARP → DHCP**.', isCorrect: false },
        { label: 'D', text: '**VLAN (IEEE 802.1Q)** chia 1 Switch vật lý thành nhiều mạng LAN ảo để **cô lập Broadcast Domain** ở tầng 2 (cổng Trunk chèn thẻ `4 bytes` mang TPID `0x8100` và 12-bit VLAN ID); và trình tự đúng trong *"A Day in the Life"* là **`DHCP (DORA) → ARP (MAC Gateway) → DNS → TCP 3-Way Handshake → HTTP GET`**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Nhớ quy tắc vàng Switch: **học từ `Source MAC`**, **tra bảng bằng `Destination MAC`**!',
        'Nhớ trình tự *"A Day in the Life"* (`Linkandlayers.pdf`): cần IP trước (**DHCP**) → cần MAC Gateway (**ARP**) → cần IP Google (**DNS**) → mở kết nối (**TCP 3-Way**) → tải trang (**HTTP GET**)!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp chính xác cơ chế Self-learning/Filtering/Forwarding/Flooding, cấu trúc 4-byte tag 802.1Q (`0x8100`) và 5 pha chuẩn *"A Day in the Life"* (`chapter5.ts` Topic 4).',
            '**B — SAI:** Switch học từ **`Source MAC`** (không phải `Destination MAC`), và VLAN 802.1Q dùng để **cô lập** (không phải gộp) Broadcast Domain.',
            '**C — SAI:** Đảo ngược hoàn toàn trình tự phụ thuộc giao thức — chưa có IP (DHCP) và chưa biết MAC Gateway (ARP) thì không thể gửi DNS, TCP hay HTTP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #02 · Chuyên sâu Tính toán & Phân tích',
    },
  ],
};
