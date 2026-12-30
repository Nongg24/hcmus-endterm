import type { MockExam } from '../../../types/exam';

export const csc10008Exam5: MockExam = {
  id: 'mock-CSC10008-exam-5',
  subjectCode: 'CSC10008',
  title: 'Đề luyện chuẩn #05 — Tổng lực Phòng thi Thật (Độ phân hóa cao)',
  subtitle:
    '80 câu trắc nghiệm (30 câu 1 chọn + 50 câu Nhiều lựa chọn) · 90 phút · Tổng hợp khó: VLSM/Gộp tuyến, LPM, Phân mảnh đa chặng, TCP/QUIC & CDMA/Hamming',
  yearLabel: 'Bộ 5 Đề chuẩn 80 câu / 90 phút (Biên soạn từ 25 PDF CSC10008 · Cấu trúc Ques.pdf)',
  format: 'mcq',
  durationMinutes: 90,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    'Đề thi gồm **80 câu trắc nghiệm** làm trong **90 phút**, tổng điểm **10.0 điểm** (`0.125 điểm/câu`), thiết kế độ phân hóa cao mô phỏng áp lực phòng thi thật.',
    '**Phần I (Câu 1–30 · `0.125đ/câu` = `3.75đ`):** Trắc nghiệm **1 lựa chọn đúng duy nhất** (`mcq_single`), tập trung các bài toán tính toán và phân tích tình huống trọng tâm Ch.1–Ch.5.',
    '**Phần II (Câu 31–80 · `0.125đ/câu` = `6.25đ`):** Trắc nghiệm **nhiều lựa chọn** (`mcq_multi`), mỗi câu có **2 đến 3 đáp án đúng** — chỉ được tính điểm khi chọn **đúng và đủ** toàn bộ các phát biểu đúng (không thiếu, không dư).',
    'Phạm vi bám sát `Ques.pdf` từ Chương 1 đến Chương 5 (đã **loại bỏ** các phần được miễn thi gồm thuật toán Dijkstra, Bellman-Ford, SDN/OpenFlow và cấu trúc chuyển mạch bên trong Router).',
    '**Lưu ý minh bạch:** Mục *An ninh mạng (slide tiếng Anh)* trong `Ques.pdf` hiện chưa có tệp slide riêng trong thư mục `materials/CSC10008/`, do đó các câu hỏi bảo mật trong đề chỉ bám sát phần đã có trong học liệu chính thức (Cookies & An toàn mạng, Firewall, Proxy/Transparent Proxy, HTTPS/TLS, SSH vs Telnet).',
  ],
  questions: [
    // =========================================================================
    // PHẦN I: 30 CÂU TRẮC NGHIỆM 1 LỰA CHỌN (Câu 1–30 · 0.125đ/câu = 3.75đ)
    // Phân bổ: Ch.1 (Q1–5), Ch.2 (Q6–12), Ch.3 (Q13–18), Ch.4 (Q19–24), Ch.5 (Q25–30)
    // =========================================================================

    // ----------------------------- CHƯƠNG 1 (Q1–Q5) -----------------------------
    {
      id: 'mock-csc10008-e5-q1',
      number: 1,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một mạng chuyển mạch gói (Store-and-Forward) nối từ máy nguồn tới máy đích qua **$2$ Router trung gian** (tạo thành $N = 3$ liên kết nối tiếp giống nhau). Mỗi liên kết có băng thông $R = 8\ \text{Mbps}$, chiều dài $d = 200\ \text{km}$ và tốc độ lan truyền tín hiệu $s = 2 \times 10^8\ \text{m/s}$. Mỗi gói tin có kích thước $L = 1\,000\ \text{bytes}$ (bỏ qua trễ xử lý và trễ hàng đợi). Tổng thời gian truyền hết **$1$ gói tin** và tổng thời gian truyền hết **$4$ gói tin gửi liên tiếp (pipelining)** từ nguồn tới đích lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$1$ gói: $4\ \text{ms}$ · $4$ gói: $7\ \text{ms}$`, isCorrect: false },
        { label: 'B', text: String.raw`$1$ gói: $6\ \text{ms}$ · $4$ gói: $9\ \text{ms}$`, isCorrect: true },
        { label: 'C', text: String.raw`$1$ gói: $6\ \text{ms}$ · $4$ gói: $24\ \text{ms}$`, isCorrect: false },
        { label: 'D', text: String.raw`$1$ gói: $3.375\ \text{ms}$ · $4$ gói: $3.75\ \text{ms}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 1\,000 \times 8 = 8\,000\ \text{bits}$, suy ra trên mỗi liên kết: $d_{\text{trans}} = \frac{L}{R} = 1\ \text{ms}$ và $d_{\text{prop}} = \frac{d}{s} = 1\ \text{ms}$.`,
        String.raw`Với $N = 3$ liên kết nối tiếp (qua $2$ Router): $1$ gói tốn $N(d_{\text{trans}} + d_{\text{prop}})$; $P = 4$ gói pipelining tốn $(N + P - 1)d_{\text{trans}} + N d_{\text{prop}}$ (chỉ cộng $N$ lần $d_{\text{prop}}$, không nhân với $P$).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính trễ Store-and-Forward 3 chặng (Đáp án B)',
          formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{1\,000 \times 8}{8 \times 10^6} = 1\ \text{ms}, \qquad d_{\text{prop}} = \frac{200 \times 10^3}{2 \times 10^8} = 1\ \text{ms} \\
T_{1\text{ pkt}} &= 3 \times 1 + 3 \times 1 = 6\ \text{ms} \\
T_{4\text{ pkts}} &= (3 + 4 - 1) \times 1 + 3 \times 1 = 6 + 3 = 9\ \text{ms}
\end{aligned}`,
          condition: String.raw`Chọn **B**. Loại **A** (đếm nhầm $N = 2$ theo số Router thay vì $3$ liên kết); loại **C** (nhân $4 \times 6 = 24\ \text{ms}$, quên pipelining); loại **D** (quên nhân $8$ đổi Byte sang bit).`,
        },
      ],
      pitfalls: [
        String.raw`Bẫy kép: $2$ Router trung gian tạo thành $3$ liên kết ($N = 3$), và khi gửi $P$ gói liên tiếp thì $d_{\text{prop}}$ chỉ tính $1$ lượt dọc $N$ chặng, KHÔNG nhân $P$.`,
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Hiệu năng Store-and-Forward',
    },
    {
      id: 'mock-csc10008-e5-q2',
      number: 2,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho sơ đồ mạng doanh nghiệp gồm **$2$ Router (`R1`, `R2`)**, **$2$ Switch Layer 2 (`SW1`, `SW2`, không chia VLAN)** và **$2$ Hub (`HUB1`, `HUB2`)** kết nối như hình vẽ dưới đây. Toàn bộ hệ thống mạng này có bao nhiêu **Collision Domain (miền đụng độ)** và bao nhiêu **Broadcast Domain (miền quảng bá)**?',
      promptDiagram: `flowchart LR
    PC1["PC1"] --- SW1["SW1 (L2)"]
    PC2["PC2"] --- SW1
    PC3["PC3"] --- SW1
    SW1 --- R1["Router R1"]
    HUB1["HUB1 (L1)"] --- R1
    PC4["PC4..PC7 (4 PC)"] --- HUB1
    R1 --- R2["Router R2"]
    R2 --- SW2["SW2 (L2)"]
    SW2 --- PC8["PC8"]
    SW2 --- PC9["PC9"]
    SW2 --- HUB2["HUB2 (L1)"]
    HUB2 --- PC10["PC10..PC12 (3 PC)"]
    R2 --- SRV1["Server SRV1"]`,
      options: [
        { label: 'A', text: '`9` Collision Domains và `5` Broadcast Domains', isCorrect: false },
        { label: 'B', text: '`11` Collision Domains và `6` Broadcast Domains', isCorrect: false },
        { label: 'C', text: '`11` Collision Domains và `5` Broadcast Domains', isCorrect: true },
        { label: 'D', text: '`14` Collision Domains và `5` Broadcast Domains', isCorrect: false },
      ],
      thinkingSteps: [
        'Đếm Broadcast Domain (BD): chỉ Router tách BD; đoạn dây nối trực tiếp `R1 — R2` tính là **1 BD chung** (không phải 2), còn `SW2 + HUB2` vẫn nằm chung 1 BD.',
        'Đếm Collision Domain (CD): mỗi cổng đang nối dây của Switch/Router là 1 CD (gồm cả các dây uplink `SW1–R1`, `SW2–R2`, `R1–R2`), còn mỗi cụm Hub cùng toàn bộ PC và dây uplink của nó chỉ gộp thành **1 CD**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Kiểm đếm từng miền trên sơ đồ (Đáp án C)',
          items: [
            '**Broadcast Domain = 5:** (1) nhánh `SW1` (PC1–PC3); (2) nhánh `HUB1` (PC4–PC7); (3) đoạn liên kết `R1 — R2`; (4) nhánh `SW2 + HUB2` (PC8–PC12); (5) đoạn `R2 — SRV1`.',
            '**Collision Domain = 11:** nhánh `SW1` có `3` link PC + `1` link `SW1–R1` = **`4` CD**; nhánh `HUB1` gộp thành **`1` CD**; link `R1–R2` = **`1` CD**; nhánh `SW2` có `2` link PC (`PC8, PC9`) + `1` nhánh `HUB2` + `1` link `SW2–R2` = **`4` CD**; link `R2–SRV1` = **`1` CD**. Tổng $= 4 + 1 + 1 + 4 + 1 = 11$ CD.',
            '**Chọn C (`11` CD, `5` BD).** Loại **A** (quên đếm 2 đoạn uplink `SW1–R1` và `SW2–R2`); loại **B** (đếm trùng đoạn `R1–R2` thành 2 BD hoặc tưởng `SW2` tách BD của `HUB2`); loại **D** (đếm từng PC cắm vào `HUB1`/`HUB2` thành CD riêng).',
          ],
        },
      ],
      pitfalls: [
        'Ba bẫy kinh điển: (1) quên đếm dây `Switch–Router` làm 1 CD riêng; (2) đếm dây `R1–R2` thành 2 BD thay vì 1 BD; (3) đếm nhầm các máy gắn vào Hub thành nhiều CD.',
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Collision & Broadcast Domain',
    },
    {
      id: 'mock-csc10008-e5-q3',
      number: 3,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một giao diện đầu ra của Router có băng thông $R = 20\ \text{Mbps}$. Các gói tin có kích thước cố định $L = 1\,250\ \text{bytes}$ đến bộ đệm đầu ra với tốc độ trung bình $a = 2\,400\ \text{packets/s}$. Cường độ lưu lượng $I = \frac{L \cdot a}{R}$, tốc độ gói đến cực đại $a_{\max}$ để không quá tải ($I \le 1$) và trạng thái hàng đợi hiện tại là gì?`,
      options: [
        {
          label: 'A',
          text: String.raw`$I = 1.2 > 1$, $a_{\max} = 2\,000\ \text{packets/s}$; hàng đợi tăng không giới hạn và xảy ra mất gói (packet loss).`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`$I = 0.15 < 1$, $a_{\max} = 16\,000\ \text{packets/s}$; hàng đợi gần như rỗng và không mất gói.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`$I = 1.2 > 1$, $a_{\max} = 2\,000\ \text{packets/s}$; độ trễ lan truyền $d_{\text{prop}}$ tăng vọt ra vô cùng.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`$I = 0.83 < 1$, $a_{\max} = 2\,880\ \text{packets/s}$; hàng đợi ổn định với trễ hữu hạn.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 1\,250 \times 8 = 10\,000\ \text{bits}$, tính tốc độ bit đến $L \cdot a = 24\ \text{Mbps}$ so với $R = 20\ \text{Mbps}$.`,
        String.raw`Khi $I = La/R > 1$, độ trễ hàng đợi $d_{\text{queue}} \to \infty$ và bộ đệm hữu hạn sẽ tràn gây mất gói (còn $d_{\text{prop}}$ không đổi).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm tra cường độ lưu lượng và ngưỡng mất gói (Đáp án A)',
          formula: String.raw`\begin{aligned}
L &= 1\,250 \times 8 = 10\,000\ \text{bits} \\
I &= \frac{L \cdot a}{R} = \frac{10\,000 \times 2\,400}{20 \times 10^6} = \frac{24}{20} = 1.2 > 1 \\
a_{\max} &= \frac{R}{L} = \frac{20 \times 10^6}{10\,000} = 2\,000\ \text{packets/s}
\end{aligned}`,
          condition:
            String.raw`Chọn **A**. Loại **B** (quên nhân $8$ từ Byte sang bit); loại **C** (nhầm $d_{\text{queue}}$ thành $d_{\text{prop}}$); loại **D** (lấy ngược $R/(La) = 20/24 \approx 0.83$).`,
        },
      ],
      pitfalls: [
        'Quên nhân $8$ đổi $L$ từ bytes sang bits sẽ tính nhầm $I = 0.15$ và kết luận ngược rằng mạng không mất gói!',
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Traffic Intensity & Packet Loss',
    },
    {
      id: 'mock-csc10008-e5-q4',
      number: 4,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Về **giao thức mạng (Protocol)**, **các tổ chức chuẩn hóa viễn thông / mạng** và **cấu trúc phân cấp Internet** theo tài liệu học phần (`01 - Overview.pdf`, `IPaddress.pdf`, `NetworkLayer.pdf`), phát biểu nào sau đây là **CHÍNH XÁC**?',
      options: [
        {
          label: 'A',
          text: 'Ba yếu tố cấu thành giao thức là Bandwidth, Latency và Throughput; các chuẩn mạng chỉ do duy nhất tổ chức VNIX ban hành.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cơ quan ICANN cấp phát trực tiếp từng địa chỉ MAC 48-bit cho card mạng, còn IEEE quản lý hệ thống tên miền gốc DNS.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trong phân cấp Internet, Tier-3 ISP (Local ISP) kết nối quốc tế trực tiếp với nhau ở cấp cao nhất còn Tier-1 ISP chỉ phục vụ hộ gia đình.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Giao thức gồm 3 yếu tố `Syntax` (cú pháp/định dạng), `Semantics` (ngữ nghĩa/hành động) và `Timing` (thời điểm/thứ tự), do các tổ chức như `IEEE, ANSI, TIA, EIA, ITU-T` chuẩn hóa; `IEEE` quy định mã OUI 24-bit của địa chỉ MAC và các chuẩn `802.3 / 802.11 / 802.1Q`, còn `ICANN` phân bổ khối IP (qua 5 RIRs) và quản lý vùng DNS gốc.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu 3 yếu tố giao thức (`Syntax, Semantics, Timing`) và 5 tổ chức chuẩn hóa trong `01 - Overview.pdf` (`IEEE, ANSI, TIA, EIA, ITU-T`).',
        'Phân biệt vai trò: `IEEE` (chuẩn LAN 802.3/802.11/802.1Q & 3 byte OUI của MAC), `ICANN` (phân bổ IP qua 5 RIRs & quản lý DNS root/TLD), `VNIX` (trạm trung chuyển kết nối các ISP tại Việt Nam).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích từng phương án (Đáp án D)',
          items: [
            '**D — ĐÚNG:** Khớp chính xác `01 - Overview.pdf` (Slide 19 & phân cấp ISP), `IPaddress.pdf` (IEEE OUI), `Datalinklayer.pdf` (IEEE 802.3/802.11/802.1Q) và `NetworkLayer.pdf` (ICANN & 5 RIRs).',
            '**A — SAI:** Bandwidth/Latency/Throughput là đại lượng hiệu năng, còn `VNIX` là trạm trung chuyển Internet quốc gia tại Hà Nội và TP.HCM, không phải tổ chức ban hành mọi chuẩn.',
            '**B — SAI:** Đảo ngược hoàn toàn vai trò của `ICANN` và `IEEE`.',
            '**C — SAI:** Đảo ngược phân cấp ISP (`Tier-1` là cấp quốc gia/quốc tế cao nhất, `Tier-3` là Local ISP nối tới người dùng cuối).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Protocol & Tổ chức chuẩn hóa',
    },
    {
      id: 'mock-csc10008-e5-q5',
      number: 5,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một gói tin ứng dụng đi từ `Host A` qua `Switch L2` rồi qua `Router R` tới `Host B`. Xét mô hình OSI 7 tầng và quá trình đóng gói/phân rã (`04 - OSI TCP.pdf`), khẳng định nào sau đây là **CHÍNH XÁC**?',
      options: [
        {
          label: 'A',
          text: 'Trong quá trình phân rã (Decapsulation) tại `Host B`, thứ tự PDU đi từ trên xuống dưới là `Message → Segment → Packet → Frame → Bits`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`Switch L2` chỉ xử lý 2 tầng (Physical, Data Link); `Router R` xử lý 3 tầng (Physical, Data Link, Network — mở tới IP Header và đóng lại Frame mới); tầng **Data Link** là tầng duy nhất bổ sung cả Header (LLC/MAC) lẫn Trailer (FCS), còn tầng **Presentation (L6)** trong OSI phụ trách định dạng, mã hóa và nén dữ liệu.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong mô hình TCP/IP 4 tầng (Cerf & Kahn, 1974), hai tầng `Presentation` và `Session` được tách thành hai tầng độc lập nằm dưới tầng `Transport`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Công cụ `Wireshark` chỉ giải mã được từ tầng Transport trở lên vì bộ `pcap` nằm phía trên tầng Application.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Phân biệt chiều Encapsulation (7→1) với Decapsulation (1→7: `Bits → Frame → Packet → Segment → Message`).',
        'Kiểm tra số tầng hoạt động trên thiết bị trung gian (Switch = 2 tầng, Router = 3 tầng) và vị trí `pcap` của Wireshark (đặt giữa tầng Link và hệ điều hành).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B.** Đúng hoàn toàn theo `04 - OSI TCP.pdf` Slides 22–26. Loại **A** vì mô tả ngược chiều (đó là Encapsulation, không phải Decapsulation); loại **C** vì TCP/IP gộp OSI L5–L7 vào một tầng `Application` duy nhất; loại **D** vì `pcap` của Wireshark nằm ngay ranh giới tầng Link–OS nên bắt trọn Ethernet Frame từ L2 đến L5.',
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.1 OSI/TCP-IP & Encapsulation',
    },

    // ----------------------------- CHƯƠNG 2 (Q6–Q12) -----------------------------
    {
      id: 'mock-csc10008-e5-q6',
      number: 6,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một trang Web gồm $1$ tệp HTML gốc tham chiếu tới $12$ ảnh nhỏ cùng nằm trên một máy chủ Web (bỏ qua thời gian truyền tệp $\frac{L}{R}$ và thời gian phân giải DNS). Biết thời gian khứ hồi $\text{RTT} = 25\ \text{ms}$. Thời gian tải trọn vẹn trang Web theo hai chế độ: **(1) Non-persistent HTTP với tối đa $P = 4$ kết nối TCP song song** và **(2) Persistent HTTP không pipelining** lần lượt bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`(1) $200\ \text{ms}$ · (2) $350\ \text{ms}$`, isCorrect: true },
        { label: 'B', text: String.raw`(1) $650\ \text{ms}$ · (2) $350\ \text{ms}$`, isCorrect: false },
        { label: 'C', text: String.raw`(1) $150\ \text{ms}$ · (2) $325\ \text{ms}$`, isCorrect: false },
        { label: 'D', text: String.raw`(1) $200\ \text{ms}$ · (2) $75\ \text{ms}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Áp dụng công thức với $M = 12$, $P = 4$: Non-persistent song song $= \left(2 + 2\left\lceil \frac{M}{P} \right\rceil\right)\text{RTT}$.`,
        String.raw`Persistent HTTP không pipelining $= (2 + M)\,\text{RTT}$ ($1\ \text{RTT}$ mở TCP + $1\ \text{RTT}$ HTML + $12\ \text{RTT}$ cho $12$ ảnh tuần tự).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính tổng thời gian tải trang Web theo RTT (Đáp án A)',
          formula: String.raw`\begin{aligned}
T_{\text{non-pers, par}(4)} &= \left(2 + 2\left\lceil \frac{12}{4} \right\rceil\right)\text{RTT} = (2 + 6) \times 25 = 200\ \text{ms} \\
T_{\text{pers, no-pipe}} &= (2 + 12)\,\text{RTT} = 14 \times 25 = 350\ \text{ms}
\end{aligned}`,
          condition:
            String.raw`Chọn **A**. Loại **B** ($650\ \text{ms}$ là Non-persistent tuần tự $26\ \text{RTT}$); loại **C** (quên $2\ \text{RTT}$ của tệp HTML gốc ở ý 1 và quên $1\ \text{RTT}$ HTML ở ý 2); loại **D** ($75\ \text{ms} = 3\ \text{RTT}$ là Persistent **có pipelining**).`,
        },
      ],
      pitfalls: [
        String.raw`Tệp HTML gốc luôn phải tải xong trước ($2\ \text{RTT}$) rồi trình duyệt mới biết URL của $12$ ảnh để mở $P = 4$ kết nối song song chia làm $3$ đợt ($3 \times 2 = 6\ \text{RTT}$)!`,
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 HTTP RTT Parallel vs Persistent',
    },
    {
      id: 'mock-csc10008-e5-q7',
      number: 7,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Mạng nội bộ một trường đại học phát sinh trung bình $a = 10\ \text{req/s}$ ra Internet, kích thước trung bình mỗi đối tượng Web là $L = 120\,000\ \text{bits}$, đường truyền truy cập (access link) có băng thông $R = 1.5\ \text{Mbps}$ và độ trễ Internet tới Origin Server là $T_{\text{Internet}} = 1.8\ \text{s}$. Khi triển khai một **Web Cache (Proxy)** nội bộ đạt tỷ lệ trúng cache $h = 0.5$ (bỏ qua trễ LAN và trễ access link sau khi giảm tải), hệ số tải access link mới $\rho_{\text{cache}}$, độ trễ trung bình $T_{\text{avg}}$ và mã phản hồi khi đối tượng kiểm tra bằng ` + '`Conditional GET`' + String.raw` chưa thay đổi lần lượt là gì?`,
      options: [
        { label: 'A', text: String.raw`$\rho_{\text{cache}} = 0.80$ · $T_{\text{avg}} = 1.8\ \text{s}$ · ` + '`200 OK`' + String.raw``, isCorrect: false },
        { label: 'B', text: String.raw`$\rho_{\text{cache}} = 0.40$ · $T_{\text{avg}} = 1.8\ \text{s}$ · ` + '`301 Moved Permanently`' + String.raw``, isCorrect: false },
        { label: 'C', text: String.raw`$\rho_{\text{cache}} = 0.40$ · $T_{\text{avg}} = 0.9\ \text{s}$ · ` + '`304 Not Modified`' + String.raw``, isCorrect: true },
        { label: 'D', text: String.raw`$\rho_{\text{cache}} = 0.60$ · $T_{\text{avg}} = 0.9\ \text{s}$ · ` + '`304 Not Modified`' + String.raw``, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính $\rho_{\text{no-cache}} = \frac{a L}{R} = \frac{10 \times 120\,000}{1.5 \times 10^6} = 0.80$, sau đó nhân với tỷ lệ trượt cache $(1 - h) = 0.5$.`,
        'Trong Conditional GET, Proxy gửi header `If-Modified-Since:` và nhận `304 Not Modified` (body rỗng) nếu tài nguyên chưa đổi.',
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính hiệu quả Web Cache và Conditional GET (Đáp án C)',
          formula: String.raw`\begin{aligned}
\rho_{\text{no-cache}} &= \frac{10 \times 120\,000}{1.5 \times 10^6} = 0.80 \\
\rho_{\text{cache}} &= (1 - 0.5) \times 0.80 = 0.40 \\
T_{\text{avg}} &\approx 0.5 \times 0 + (1 - 0.5) \times 1.8 = 0.9\ \text{s}
\end{aligned}`,
          condition:
            'Kết hợp `Conditional GET` nhận `304 Not Modified` (Entity Body rỗng). Chọn **C**. Loại **A** (chưa tính hiệu ứng cache); loại **B** (quên trọng số ' + String.raw`$(1-h)$ cho $T_{\text{avg}}$` + ' và sai mã `301`); loại **D** (tính sai ' + String.raw`$\rho_{\text{cache}}$` + ').',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Web Cache & Conditional GET',
    },
    {
      id: 'mock-csc10008-e5-q8',
      number: 8,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một doanh nghiệp triển khai 3 giải pháp bảo vệ và trung gian lưu lượng mạng với các yêu cầu sau:\n- **(I)** Chặn toàn bộ gói tin TCP từ ngoài vào cổng đích `23` (Telnet) và chỉ cho phép cổng `443` (HTTPS) dựa trên địa chỉ IP và số hiệu Port.\n- **(II)** Phân tích sâu nội dung thông điệp HTTP/ứng dụng để kiểm soát truy cập theo chính sách.\n- **(III)** Lưu bộ nhớ đệm (Web Cache) và che giấu IP Client nội bộ trước Web Server bên ngoài mà **người dùng KHÔNG cần tự cấu hình địa chỉ Proxy trên trình duyệt**.\n\nCặp giải pháp tương ứng chính xác nhất cho **(I), (II), (III)** là gì?',
      options: [
        {
          label: 'A',
          text: '(I) NAT · (II) Transparent Proxy · (III) Packet-Filtering Firewall',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(I) Application Firewall (L7) · (II) Packet-Filtering Firewall (L3/L4) · (III) NAT',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(I) Packet-Filtering Firewall (L3/L4) · (II) NAT · (III) Standard Proxy (cấu hình thủ công)',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '(I) Packet-Filtering Firewall (L3/L4) · (II) Application Firewall (L7) · (III) Transparent Proxy',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt từ khóa theo tầng: lọc theo IP/Port/Flags = **Packet-Filtering Firewall (L3/L4)**; phân tích nội dung ứng dụng = **Application Firewall (L7)**.',
        'Trung gian + Web Cache + che IP Client + **không cần cấu hình trên trình duyệt** = **Transparent Proxy**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D.** Theo `Tong_hop` Phần 9 & `01 - Overview.pdf` Slides 30–31: Firewall lọc gói truyền thống hoạt động ở Layer 3/4 (IP, Port, cờ TCP); Application Firewall kiểm tra sâu ở Layer 7; Transparent Proxy là máy chủ trung gian lưu cache/ẩn IP nhưng hạ tầng mạng tự chuyển hướng lưu lượng mà không cần cấu hình thủ công trên máy người dùng (khác NAT chỉ dịch địa chỉ IP Private ↔ Public).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Firewall (L3/L4 vs L7) & Transparent Proxy',
    },
    {
      id: 'mock-csc10008-e5-q9',
      number: 9,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Về cơ chế **HTTP Cookies** và vấn đề **An toàn mạng** trên ứng dụng Web, phát biểu nào sau đây **SAI**?',
      options: [
        {
          label: 'A',
          text: 'Cơ chế Cookie gồm 4 thành phần: dòng header `Set-Cookie:` trong HTTP Response, dòng header `Cookie:` trong các HTTP Request kế tiếp, tệp cookie trên trình duyệt người dùng và cơ sở dữ liệu back-end phía website.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cờ `HttpOnly` trên Cookie có tác dụng mã hóa toàn bộ dữ liệu HTTP tương đương TLS/SSL nên khi bật `HttpOnly` website có thể chạy an toàn trên HTTP cổng `80` mà không cần HTTPS.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Nếu Session Cookie bị đánh cắp qua mạng không mã hóa hoặc lỗ hổng chèn mã (XSS), kẻ tấn công có thể chiếm đoạt phiên đăng nhập (`Session Hijacking`).',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Cờ `Secure` yêu cầu trình duyệt chỉ gửi Cookie qua kết nối HTTPS mã hóa, còn cờ `SameSite` giúp hạn chế tấn công giả mạo yêu cầu liên trang (CSRF).',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chú ý từ khóa phủ định **SAI**! Kiểm tra đúng chức năng của 3 cờ bảo mật Cookie: `Secure` (chỉ gửi qua HTTPS), `HttpOnly` (chặn JavaScript đọc Cookie để chống XSS), `SameSite` (hạn chế CSRF).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B (phát biểu SAI).** Cờ `HttpOnly` chỉ ngăn mã JavaScript trên trình duyệt truy cập vào Cookie (giảm thiểu rủi ro đánh cắp phiên qua XSS), **hoàn toàn KHÔNG mã hóa đường truyền** và không thể thay thế HTTPS/TLS! Các phát biểu **A, C, D** đều đúng hoàn toàn với tài liệu Chương 2.',
        },
      ],
      pitfalls: [
        'Nhầm lẫn chức năng giữa cờ `HttpOnly` (chống JS/XSS đọc cookie) và cờ `Secure` (chỉ truyền cookie qua HTTPS mã hóa).',
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Cookies & An toàn mạng',
    },
    {
      id: 'mock-csc10008-e5-q10',
      number: 10,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'An dùng ứng dụng **Outlook (Mail Reader)** trên máy tính gửi một email có đính kèm ảnh JPEG cho Bình. Bình mở trình duyệt **Webmail** để đọc email này. Bộ giao thức tầng Ứng dụng lần lượt trên 3 chặng *(1) An → Mail Server của An*, *(2) Mail Server của An → Mail Server của Bình*, *(3) Mail Server của Bình → Trình duyệt của Bình*, cùng dấu hiệu kết thúc phần thân thư trong SMTP là gì?',
      options: [
        {
          label: 'A',
          text: '`SMTP → SMTP → HTTP/HTTPS`; kết thúc phần thân thư bằng chuỗi `CRLF.CRLF` (dòng chỉ gồm dấu `.`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '`SMTP → HTTP/HTTPS → IMAP`; kết thúc phần thân thư bằng dòng trống `<CR><LF>`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`POP3 → SMTP → HTTP/HTTPS`; kết thúc phần thân thư bằng chuỗi `CRLF.CRLF`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`SMTP → SMTP → SMTP`; kết thúc phần thân thư bằng lệnh `HELO`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Tách 3 chặng: Outlook đẩy thư đi dùng **SMTP**; giữa 2 Mail Server **luôn là SMTP**; Bình đọc bằng trình duyệt Webmail dùng **HTTP/HTTPS**.',
        'Trong phiên SMTP persistent (`TCP 25`), phần thân `DATA` (7-bit ASCII, ảnh đính kèm mã hóa MIME/Base64) kết thúc bằng dòng chứa duy nhất một dấu chấm (`CRLF.CRLF`).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A (`SMTP → SMTP → HTTP/HTTPS`, kết thúc `CRLF.CRLF`).** Loại **B** (giữa hai Mail Server không dùng HTTP và `<CR><LF>` trống là kết thúc Header HTTP, không phải thân SMTP); loại **C** (POP3 chỉ dùng để kéo thư, không gửi thư); loại **D** (SMTP là giao thức Push nên không dùng để người nhận kéo thư về đọc, và `HELO` là pha bắt đầu Handshaking).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Mail (SMTP/Webmail) 3 chặng',
    },
    {
      id: 'mock-csc10008-e5-q11',
      number: 11,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Xét hai nghiệp vụ phân giải DNS thực tế:\n- **(1)** Một máy chủ thư muốn tìm địa chỉ IP của Mail Server quản lý miền `hcmus.edu.vn` (đồng thời có tên miền phụ là bí danh `webmail.hcmus.edu.vn` trỏ về tên thật).\n- **(2)** Quản trị viên cần thực hiện **phân giải ngược (Reverse DNS Lookup)** cho địa chỉ IPv4 `203.162.4.190`.\n\nChuỗi loại bản ghi DNS cần dùng cho **(1)** và tên miền truy vấn kèm loại bản ghi đúng cho **(2)** lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: '(1) `A` rồi `PTR` · (2) `203.162.4.190.in-addr.arpa` (bản ghi `PTR`)',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(1) `NS` rồi `AAAA` · (2) `190.4.162.203.in-addr.arpa` (bản ghi `A`)',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(1) `MX` rồi `CNAME` · (2) `203.162.4.190.in-addr.arpa` (bản ghi `SOA`)',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '(1) `MX` (lấy tên Mail Server) kết hợp `A` (lấy IPv4), bí danh dùng `CNAME` · (2) `190.4.162.203.in-addr.arpa` (bản ghi `PTR`)',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Muốn gửi thư tới 1 domain phải hỏi bản ghi `MX` để lấy tên Mail Server, sau đó dùng bản ghi `A` (thường đính kèm trong Additional RRs) để lấy IPv4; bí danh dùng `CNAME`.',
        'Phân giải ngược IPv4 luôn **đảo ngược 4 octet** (`203.162.4.190` → `190.4.162.203.in-addr.arpa`) và dùng bản ghi `PTR`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D.** Bản ghi `MX` ánh xạ domain → tên chính thức của Mail Server, bản ghi `A` ánh xạ tên → IPv4, `CNAME` ánh xạ bí danh → tên thật; phân giải ngược `203.162.4.190` phải đảo thứ tự octet thành `190.4.162.203.in-addr.arpa` với bản ghi `PTR`. Loại **A, C** (quên đảo 4 octet); loại **B** (dùng sai bản ghi `A` cho phân giải ngược).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.2 DNS Records & Reverse Lookup',
    },
    {
      id: 'mock-csc10008-e5-q12',
      number: 12,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong một mạng doanh nghiệp có 2 mạng con ngăn cách bởi một Router: các máy trạm mới nằm ở **Subnet B**, còn **DHCP Server** đặt tập trung tại **Subnet A**. Để máy trạm ở Subnet B xin được IP động từ DHCP Server ở Subnet A, cần cấu hình cơ chế nào trên Router, trường nào trong bản tin DHCP lưu địa chỉ IP giao diện của Router đó, và tại mốc thời gian nào Client gửi **Unicast `DHCP Request`** để gia hạn (Renew)?',
      options: [
        {
          label: 'A',
          text: 'Bật NAT tĩnh · Trường `chaddr` · Gia hạn tại mốc ' + String.raw`$100\%$` + ' Lease Time.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cấu hình DNS Forwarder · Trường `yiaddr` · Gia hạn tại mốc ' + String.raw`$87.5\%$` + ' Lease Time (' + String.raw`$T_2$` + ').',
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`Cấu hình **DHCP Relay Agent** · Trường ` + '`giaddr`' + String.raw` · Gia hạn (Unicast Renew) tại mốc $T_1 = 50\%$ Lease Time.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Cấu hình **DHCP Relay Agent** · Trường ` + '`xid`' + String.raw` · Gia hạn bằng Broadcast ` + '`DHCP Discover`' + String.raw` tại mốc $T_1 = 50\%$ Lease Time.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Gói `DHCP Discover` gửi Broadcast (`255.255.255.255`) nên bị Router chặn lại; phải cấu hình **DHCP Relay Agent** trên Router để chuyển tiếp sang Subnet A và ghi IP giao diện nhận vào trường **`giaddr`**.',
        String.raw`Vòng đời thuê IP: mốc $T_1 = 50\%$ gửi **Unicast ` + '`DHCP Request`' + String.raw`** (Renew); nếu thất bại, mốc $T_2 = 87.5\%$ mới gửi Broadcast ` + '`DHCP Request`' + String.raw` (Rebind).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C.** Router mặc định chặn gói Broadcast tầng 3 (`255.255.255.255`) nên cần **DHCP Relay Agent** điền trường **`giaddr`** (Gateway IP Address) để DHCP Server ở subnet khác biết cần cấp IP thuộc dải Subnet B. Tại mốc ' + String.raw`$T_1 = 50\%$` + ' Lease Time, Client đã có IP nên gửi Unicast `DHCP Request` để Renew. Loại **A** (`chaddr` là MAC Client); loại **B** (`yiaddr` là IP cấp cho Client, ' + String.raw`$T_2$` + ' là Broadcast Rebind); loại **D** (`xid` là Transaction ID và Renew dùng `DHCP Request`, không phải `Discover`).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.2 DHCP Relay Agent & Lease Lifecycle',
    },

    // ----------------------------- CHƯƠNG 3 (Q13–Q18) -----------------------------
    {
      id: 'mock-csc10008-e5-q13',
      number: 13,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Tính **UDP Internet Checksum (phép cộng bù 1 trên 16-bit có cộng vòng bit tràn)** cho 3 từ 16-bit sau:\n- $W_1 =$ `1011 0101 0011 1010`\n- $W_2 =$ `1100 1010 1100 0111`\n- $W_3 =$ `0110 1100 0101 0011`',
      options: [
        { label: 'A', text: '`1110 1100 0101 0101`', isCorrect: false },
        { label: 'B', text: '`0001 0011 1010 1010`', isCorrect: true },
        { label: 'C', text: '`0001 0011 1010 1011`', isCorrect: false },
        { label: 'D', text: '`0001 0011 1010 1001`', isCorrect: false },
      ],
      thinkingSteps: [
        'Cộng $W_1 + W_2$: chú ý bit tràn thứ 17 bằng `1` → phải **cộng vòng (`+1` vào LSB)** rồi mới cộng tiếp với $W_3$.',
        'Sau khi cộng xong 3 từ thành tổng $S$, **đảo toàn bộ 16 bit (`0 ↔ 1`)** để thu được Checksum.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Chi tiết phép cộng bù 1 16-bit (Đáp án B)',
          language: 'plaintext',
          code: `  W1      =   1011 0101 0011 1010
+ W2      =   1100 1010 1100 0111
---------------------------------
  W1 + W2 = 1 1000 0000 0000 0001   (tran MSB = 1 -> wrap +1)
  Wrap1   =   1000 0000 0000 0010
+ W3      =   0110 1100 0101 0011
---------------------------------
  S       =   1110 1100 0101 0101   (khong tran bit 17)
~ Checksum=   0001 0011 1010 1010   (dao 16 bit -> Chon B!)`,
        },
        {
          type: 'text',
          content:
            'Chọn **B (`0001 0011 1010 1010`)**. Kiểm chứng: `S + Checksum = 1111 1111 1111 1111`. Loại **A** (quên đảo bit lấy bù 1); loại **C** (quên cộng vòng bit tràn `1` từ $W_1 + W_2$); loại **D** (cộng sai bit nhớ ở nibble cuối).',
        },
      ],
      pitfalls: [
        'Quên cộng vòng (wrap-around) bit nhớ tràn ra từ $W_1 + W_2$ sẽ ra tổng `1110 1100 0101 0100` và đảo nhầm thành đáp án **C**!',
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.3 UDP 1s Complement Checksum',
    },
    {
      id: 'mock-csc10008-e5-q14',
      number: 14,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kênh truyền có tốc độ $R = 1\ \text{Gbps}$ ($10^9\ \text{bps}$), thời gian khứ hồi $\text{RTT} = 19.92\ \text{ms}$ và kích thước mỗi gói dữ liệu $L = 10\,000\ \text{bytes}$. Hiệu suất sử dụng kênh của giao thức **Stop-and-Wait (` + '`rdt3.0`' + String.raw`)** là bao nhiêu, và cần kích thước cửa sổ **Pipelining** tối thiểu $N$ bằng bao nhiêu gói để hiệu suất đạt $100\%$?`,
      options: [
        { label: 'A', text: String.raw`$U_{\text{sender}} = 0.4\%$ · Cần tối thiểu $N = 250$ gói`, isCorrect: true },
        { label: 'B', text: String.raw`$U_{\text{sender}} \approx 0.05\%$ · Cần tối thiểu $N = 1\,993$ gói`, isCorrect: false },
        { label: 'C', text: String.raw`$U_{\text{sender}} = 4\%$ · Cần tối thiểu $N = 25$ gói`, isCorrect: false },
        { label: 'D', text: String.raw`$U_{\text{sender}} = 0.4\%$ · Cần tối thiểu $N = 249$ gói`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 10\,000 \times 8 = 80\,000\ \text{bits}$, tính $d_{\text{trans}} = \frac{80\,000}{10^9} = 8 \times 10^{-5}\ \text{s} = 0.08\ \text{ms}$.`,
        String.raw`Áp dụng $U_{\text{sender}} = \frac{L/R}{\text{RTT} + L/R}$ và điều kiện $U_{\text{pipelined}} = 1 \iff N \ge 1 + \frac{\text{RTT}}{L/R}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Hiệu suất Stop-and-Wait và kích thước cửa sổ Pipelining (Đáp án A)',
          formula: String.raw`\begin{aligned}
\frac{L}{R} &= \frac{10\,000 \times 8}{10^9} = 0.08\ \text{ms} \\
U_{\text{sender}} &= \frac{0.08}{19.92 + 0.08} = \frac{0.08}{20} = 0.004 = 0.4\% \\
N_{\min} &= \left\lceil 1 + \frac{19.92}{0.08} \right\rceil = 1 + 249 = 250\ \text{packets}
\end{aligned}`,
          condition:
            String.raw`Chọn **A**. Loại **B** (quên nhân $8$ đổi Byte sang bit: $d_{\text{trans}} = 0.01\ \text{ms}$); loại **C** (lệch $10$ lần bậc lũy thừa); loại **D** (quên cộng $1$ trong $1 + \text{RTT}/(L/R)$).`,
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.3 RDT 3.0 & Pipelining Utilization',
    },
    {
      id: 'mock-csc10008-e5-q15',
      number: 15,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP hiện có $\text{EstimatedRTT} = 100\ \text{ms}$ và $\text{DevRTT} = 16\ \text{ms}$ (dùng hệ số chuẩn RFC 6298 / Kurose–Ross: $\alpha = 0.125$, $\beta = 0.25$). Ngay sau đó, một segment truyền lần đầu (không truyền lại) cho giá trị đo thấp hơn là $\text{SampleRTT} = 60\ \text{ms}$. Bộ ba giá trị $(\text{EstimatedRTT}_{\text{new}},\ \text{DevRTT}_{\text{new}},\ \text{TimeoutInterval})$ mới lần lượt bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$(95\ \text{ms},\ 22\ \text{ms},\ 183\ \text{ms})$`, isCorrect: false },
        { label: 'B', text: String.raw`$(95\ \text{ms},\ 20.75\ \text{ms},\ 115.75\ \text{ms})$`, isCorrect: false },
        { label: 'C', text: String.raw`$(90\ \text{ms},\ 19.5\ \text{ms},\ 168\ \text{ms})$`, isCorrect: false },
        { label: 'D', text: String.raw`$(95\ \text{ms},\ 20.75\ \text{ms},\ 178\ \text{ms})$`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Cập nhật $\text{EstimatedRTT}_{\text{new}}$ trước theo EWMA ($\alpha = 1/8$), rồi thay $\text{EstimatedRTT}_{\text{new}}$ vào công thức trị tuyệt đối $|60 - \text{EstimatedRTT}_{\text{new}}|$ để tính $\text{DevRTT}_{\text{new}}$ ($\beta = 1/4$).`,
        String.raw`Cuối cùng tính $\text{TimeoutInterval} = \text{EstimatedRTT}_{\text{new}} + 4 \cdot \text{DevRTT}_{\text{new}}$ (nhớ hệ số $4$!).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Cập nhật EWMA cho TCP TimeoutInterval (Đáp án D)',
          formula: String.raw`\begin{aligned}
\text{EstimatedRTT}_{\text{new}} &= 0.875 \times 100 + 0.125 \times 60 = 87.5 + 7.5 = 95\ \text{ms} \\
\text{DevRTT}_{\text{new}} &= 0.75 \times 16 + 0.25 \times |60 - 95| = 12 + 8.75 = 20.75\ \text{ms} \\
\text{TimeoutInterval} &= 95 + 4 \times 20.75 = 95 + 83 = 178\ \text{ms}
\end{aligned}`,
          condition:
            String.raw`Chọn **D**. Loại **A** (bẫy dùng $\text{EstimatedRTT}_{\text{old}} = 100$ thay vì $95$ trong công thức $\text{DevRTT}$); loại **B** (quên nhân hệ số $4$ trước $\text{DevRTT}$); loại **C** (dùng nhầm $\alpha = 0.25$).`,
        },
      ],
      pitfalls: [
        'Theo chuẩn giáo trình Kurose–Ross và học liệu `chapter3`, phải dùng ' + String.raw`$\text{EstimatedRTT}_{\text{new}}$ khi tính $|\text{SampleRTT} - \text{EstimatedRTT}|$` + ' (nếu dùng giá trị cũ sẽ rơi vào bẫy **A**).',
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP EWMA RTT & TimeoutInterval',
    },
    {
      id: 'mock-csc10008-e5-q16',
      number: 16,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trên một kết nối TCP đã thiết lập, Host A gửi liên tiếp 3 segment tới Host B:\n- Segment 1: `Seq = 500`, dài `120 bytes` (đến B nguyên vẹn).\n- Segment 2: `Seq = 620`, dài `80 bytes` (**bị mất** trên đường truyền).\n- Segment 3: `Seq = 700`, dài `100 bytes` (đến B nguyên vẹn và được B lưu tạm vào bộ đệm nhận).\n\nSau đó Host A truyền lại Segment 2 và lần này Segment 2 đến B thành công. Giá trị trường `Ack` mà Host B gửi trả ngay sau khi nhận: **(1) Segment 1**, **(2) Segment 3**, và **(3) bản truyền lại của Segment 2** lần lượt là bao nhiêu?',
      options: [
        { label: 'A', text: '`620`, `800`, `700`', isCorrect: false },
        { label: 'B', text: '`619`, `619`, `799`', isCorrect: false },
        { label: 'C', text: '`620`, `620`, `800`', isCorrect: true },
        { label: 'D', text: '`620`, `700`, `800`', isCorrect: false },
      ],
      thinkingSteps: [
        'TCP dùng **Cumulative ACK**: `Ack` luôn là số thứ tự của **byte đầu tiên chưa nhận được** (byte tiếp theo mong đợi).',
        'Khi Segment 3 (`700..799`) đến trong lúc `620..699` bị thiếu, B vẫn trả Duplicate `Ack = 620`; khi Segment 2 (`620..699`) đến bù, lỗ hổng được lấp kín nên `Ack` nhảy vọt qua cả Segment 3 đã đệm lên `800`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết Cumulative ACK theo dòng byte (Đáp án C)',
          items: [
            '**Sau Segment 1 (`500..619`):** Byte tiếp theo mong đợi là ' + String.raw`$500 + 120 = 620 \implies$` + ' `Ack = 620`.',
            '**Sau Segment 3 (`700..799`):** Do `620..699` vẫn mất, B đệm Segment 3 và phát lại Cumulative ACK cho byte đầu tiên còn thiếu ' + String.raw`$\implies$` + ' `Ack = 620` (Duplicate ACK).',
            '**Sau bản truyền lại Segment 2 (`620..699`):** Ghép liền mạch `500..619` + `620..699` + `700..799` (đã đệm) ' + String.raw`$\implies$` + ' byte tiếp theo là `800` ' + String.raw`$\implies$` + ' `Ack = 800`. **Chọn C.**',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Byte-Stream Seq/Ack',
    },
    {
      id: 'mock-csc10008-e5-q17',
      number: 17,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP ở trạng thái ổn định (AIMD răng cưa, bỏ qua pha Slow Start) có thời gian khứ hồi $\text{RTT} = 50\ \text{ms}$ và luôn gặp mất gói khi kích thước cửa sổ tắc nghẽn đạt $W = 64\ \text{KB} = 64\,000\ \text{bytes}$ (quy ước truyền thông $1\ \text{KB} = 10^3\ \text{bytes}$, $1\ \text{Mbps} = 10^6\ \text{bps}$). Theo công thức $\text{Avg TCP Throughput} = \frac{0.75\,W}{\text{RTT}}$, thông lượng trung bình của kết nối này bằng bao nhiêu **Mbps**?`,
      options: [
        { label: 'A', text: String.raw`$7.68\ \text{Mbps}$`, isCorrect: true },
        { label: 'B', text: String.raw`$0.96\ \text{Mbps}$`, isCorrect: false },
        { label: 'C', text: String.raw`$10.24\ \text{Mbps}$`, isCorrect: false },
        { label: 'D', text: String.raw`$5.12\ \text{Mbps}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính thông lượng theo Byte/giây trước: $\frac{0.75 \times 64\,000}{0.05} = 960\,000\ \text{bytes/s}$.`,
        String.raw`Đừng quên nhân $8$ để đổi sang bit/giây (` + '`Mbps`' + String.raw`)!`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính thông lượng trung bình TCP (Đáp án A)',
          formula: String.raw`\begin{aligned}
\text{Throughput}_{\text{B/s}} &= \frac{0.75 \times 64\,000\ \text{bytes}}{0.05\ \text{s}} = 960\,000\ \text{bytes/s} \\
\text{Throughput}_{\text{bps}} &= 960\,000 \times 8 = 7\,680\,000\ \text{bps} = 7.68\ \text{Mbps}
\end{aligned}`,
          condition:
            String.raw`Chọn **A**. Loại **B** ($0.96\ \text{MB/s}$, quên nhân $8$ đổi sang Mbps); loại **C** (quên hệ số $0.75$, dùng $W/\text{RTT}$); loại **D** (dùng nhầm $0.5\,W/\text{RTT}$).`,
        },
      ],
      pitfalls: [
        String.raw`Bẫy số 1 của bài TCP Throughput: công thức $0.75W/\text{RTT}$ ra đơn vị **bytes/s** nếu $W$ là bytes — phải nhân $8$ mới ra **Mbps**!`,
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Congestion Throughput',
    },
    {
      id: 'mock-csc10008-e5-q18',
      number: 18,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP bắt đầu tại vòng RTT 1 với $\text{cwnd} = 1\ \text{MSS}$ và $\text{ssthresh} = 4\ \text{MSS}$ (áp dụng mô hình đơn giản hóa Kurose–Ross: khi gặp 3 Duplicate ACKs, TCP Reno đặt $\text{cwnd} = \text{ssthresh}$ và vào Congestion Avoidance). Cuối vòng **RTT 9** (khi $\text{cwnd} = 10\ \text{MSS}$), kết nối nhận được **3 Duplicate ACKs** và sau đó không mất gói nào đến hết RTT 12. Cặp giá trị $(\text{cwnd},\ \text{ssthresh})$ tại **vòng RTT 12** của **TCP Reno** và **TCP Tahoe** lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`TCP Reno: $(8,\ 5)$ · TCP Tahoe: $(5,\ 5)$`, isCorrect: false },
        { label: 'B', text: String.raw`TCP Reno: $(7,\ 5)$ · TCP Tahoe: $(4,\ 5)$`, isCorrect: true },
        { label: 'C', text: String.raw`TCP Reno: $(7,\ 5)$ · TCP Tahoe: $(3,\ 5)$`, isCorrect: false },
        { label: 'D', text: String.raw`TCP Reno: $(4,\ 5)$ · TCP Tahoe: $(4,\ 5)$`, isCorrect: false },
      ],
      thinkingSteps: [
        'Trước mất gói: RTT 1→3 là Slow Start (`1 → 2 → 4`), chạm `ssthresh = 4` sang Congestion Avoidance: RTT 4→9 (`5 → 6 → 7 → 8 → 9 → 10`).',
        'Cuối RTT 9 (`cwnd = 10`) gặp **3 Duplicate ACKs**: cả hai đặt `ssthresh = 10/2 = 5 MSS`. Từ RTT 10→12: Reno chạy CA (`5 → 6 → 7`), Tahoe chạy SS (`1 → 2 → 4`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết từng vòng RTT từ RTT 10 đến RTT 12 (Đáp án B)',
          items: [
            String.raw`**Cập nhật ngưỡng chung:** $\text{ssthresh} = 10 / 2 = 5\ \text{MSS}$.`,
            '**TCP Reno (3 Dup ACKs → CA):** RTT 10: `5` → RTT 11: `6` → **RTT 12: `cwnd = 7`, `ssthresh = 5`**.',
            '**TCP Tahoe (3 Dup ACKs → SS):** RTT 10: `1` → RTT 11: `2` → **RTT 12: `cwnd = 4`, `ssthresh = 5`** (vẫn trong Slow Start vì ' + String.raw`$4 < 5$` + ').',
            String.raw`**Chọn B.** Loại **A** (đếm lệch 1 RTT); loại **C** (nhầm Tahoe tăng tuyến tính $+1$ thay vì $\times 2$ trong Slow Start); loại **D** (nhầm Reno phản ứng với 3 Dup ACKs giống Timeout).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Reno vs Tahoe Trace',
    },

    // ----------------------------- CHƯƠNG 4 (Q19–Q24) -----------------------------
    {
      id: 'mock-csc10008-e5-q19',
      number: 19,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một trường đại học được cấp khối địa chỉ **`10.48.0.0/16`** và triển khai chia mạng con không đều (**VLSM**) nối tiếp từ nhu cầu lớn nhất đến nhỏ nhất như sau:\n- `2` subnet cần **`4000` hosts** (`S1, S2`)\n- `3` subnet cần **`1000` hosts** (`S3, S4, S5`)\n- `2` subnet cần **`500` hosts** (`S6, S7`)\n- `1` subnet cần **`100` hosts** (`S8`)\n\nĐịa chỉ mạng, Broadcast của **`S7`** (subnet 500 hosts thứ 2) và **`S8`** (subnet 100 hosts) lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: '`S7`: `10.48.44.0/23` (`Bcast 10.48.45.255`) · `S8`: `10.48.46.0/25` (`Bcast 10.48.46.127`)',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`S7`: `10.48.46.0/23` (`Bcast 10.48.47.255`) · `S8`: `10.48.48.0/24` (`Bcast 10.48.48.255`)',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`S7`: `10.48.42.0/23` (`Bcast 10.48.43.255`) · `S8`: `10.48.44.0/25` (`Bcast 10.48.44.127`)',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`S7`: `10.48.46.0/23` (`Bcast 10.48.47.255`) · `S8`: `10.48.48.0/25` (`Bcast 10.48.48.127`)',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Chọn prefix tối ưu: $4000 \to /20$ (bước $16$ ở O3, $4094$ host); $1000 \to /22$ (bước $4$ ở O3, $1022$ host); $500 \to /23$ (bước $2$ ở O3, $510$ host); $100 \to /25$ (bước $128$ ở O4, $126$ host).`,
        String.raw`Cộng dồn bước nhảy octet 3: $2 \times 16 + 3 \times 4 = 32 + 12 = 44 \implies S6$ tại ` + '`44.0/23`' + String.raw`, $S7$ tại ` + '`46.0/23`' + String.raw`, $S8$ tại ` + '`48.0/25`' + '.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng phân bổ VLSM từ 10.48.0.0/16 (Đáp án D)',
          headers: ['Nhóm Subnet', 'Prefix / Mask', 'Network ID', 'Broadcast'],
          rows: [
            ['S1–S2 (2 × 4000)', '`/20` (bước 16 O3)', '`10.48.0.0`, `10.48.16.0`', '`15.255`, `31.255`'],
            ['S3–S5 (3 × 1000)', '`/22` (bước 4 O3)', '`10.48.32.0`, `36.0`, `40.0`', '`35.255`, `39.255`, `43.255`'],
            ['S6 (500 #1)', '`/23` (bước 2 O3)', '`10.48.44.0/23`', '`10.48.45.255`'],
            ['**S7 (500 #2)**', '`/23` (`255.255.254.0`)', '**`10.48.46.0/23`**', '**`10.48.47.255`**'],
            ['**S8 (100)**', '`/25` (`255.255.255.128`)', '**`10.48.48.0/25`**', '**`10.48.48.127`**'],
          ],
          content:
            '**Chọn D.** Loại **A** (nhầm S6 thành S7); loại **B** (dùng `/24` thay vì `/25` tối ưu cho 100 hosts); loại **C** (cộng thiếu 1 block `/22`).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 VLSM 10.48.0.0/16',
    },
    {
      id: 'mock-csc10008-e5-q20',
      number: 20,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một gói tin **IPv4 Datagram** gốc có ` + '`Total Length = 2620 bytes`' + String.raw` (IP Header chuẩn $20\ \text{bytes}$, ` + '`ID = 777`' + String.raw`, ` + '`DF = 0`' + String.raw`, ` + '`MF = 0`' + String.raw`, ` + '`Offset = 0`' + String.raw`) đi qua tuyến 2 chặng có ` + '`MTU = 1500 bytes`' + String.raw` tại Router ` + '`R1`' + String.raw` và ` + '`MTU = 500 bytes`' + String.raw` tại Router ` + '`R2`' + String.raw` như hình dưới. Tổng số mảnh đến được máy đích ` + '`Dest`' + String.raw`, thông số ` + '`(Total Length, MF, Offset)`' + String.raw` của **mảnh thứ 4** (mảnh con cuối tách từ mảnh 1 của ` + '`R1`' + String.raw`) và của **mảnh cuối cùng** đến đích lần lượt là gì?`,
      promptDiagram: `flowchart LR
    Src["Source: IPv4 2620B (Data 2600B)"] --> R1["Router R1 (Out MTU = 1500B)"]
    R1 -->|"2 manh"| R2["Router R2 (Out MTU = 500B)"]
    R2 -->|"Phan manh tiep"| Dst["Dest Host (Reassembly)"]`,
      options: [
        {
          label: 'A',
          text: '`7` mảnh · Mảnh thứ 4: `(60, MF=1, Offset=180)` · Mảnh cuối: `(180, MF=0, Offset=305)`',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '`7` mảnh · Mảnh thứ 4: `(60, MF=0, Offset=180)` · Mảnh cuối: `(180, MF=0, Offset=305)`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`6` mảnh · Mảnh thứ 4: `(500, MF=1, Offset=180)` · Mảnh cuối: `(220, MF=0, Offset=300)`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`7` mảnh · Mảnh thứ 4: `(40, MF=1, Offset=1440)` · Mảnh cuối: `(160, MF=0, Offset=2440)`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Chặng ` + '`R1`' + String.raw` ($\text{MTU} = 1500 \implies P_{\max,1} = 1480$): dữ liệu gốc $D = 2620 - 20 = 2600\ \text{B}$ tách thành Mảnh 1 (` + '`Data 1480, MF=1, Off=0`' + String.raw`) và Mảnh 2 (` + '`Data 1120, MF=0, Off=185`' + String.raw`).`,
        String.raw`Router ` + '`R2`' + String.raw` **KHÔNG lắp ghép** mà phân mảnh tiếp từng mảnh với $P_{\max,2} = 500 - 20 = 480\ \text{B}$ (chia hết cho $8$): Mảnh 1 tách thành $4$ mảnh con (` + '`480+480+480+40`' + String.raw`, **tất cả giữ ` + '`MF=1`' + String.raw`!**); Mảnh 2 tách thành $3$ mảnh con (` + '`480+480+160`' + String.raw`, mảnh cuối ` + '`MF=0`' + String.raw`).`,
      ],
      solutionSteps: [
        {
          type: 'table',
          title: '7 mảnh IPv4 sau 2 chặng MTU 1500 → 500 (Đáp án A)',
          headers: ['Nguồn từ R1', 'Mảnh tại R2', 'Data (B)', 'Total Length (B)', 'MF', 'Fragment Offset (chia 8)'],
          rows: [
            ['Mảnh 1 (`1480B, MF=1, Off=0`)', 'F1a / F1b / F1c', '`480` × 3', '`500` × 3', '`1`', '`0`, `60`, `120`'],
            ['Mảnh 1 (phần dư cuối)', '**F1d (Mảnh #4)**', '**`40`** (`1440..1479`)', '**`60`** (`40+20`)', '**`1`** (giữ MF=1!)', '**`180`** (`1440/8`)'],
            ['Mảnh 2 (`1120B, MF=0, Off=185`)', 'F2a / F2b', '`480` × 2', '`500` × 2', '`1`', '`185`, `245`'],
            ['Mảnh 2 (phần dư cuối)', '**F2c (Mảnh #7)**', '**`160`** (`2440..2599`)', '**`180`** (`160+20`)', '**`0`**', '**`305`** (`185+120`)'],
          ],
          content:
            '**Chọn A.** Loại **B** (bẫy đặt nhầm `MF=0` ở mảnh F1d dù phía sau vẫn còn Mảnh 2!); loại **C** (bẫy tưởng R2 lắp ghép lại gói `2600B` rồi mới chia thành `6` mảnh); loại **D** (quên cộng `20B` IP Header và quên chia Offset cho `8`).',
        },
      ],
      pitfalls: [
        'Cực kỳ cẩn thận khi phân mảnh chặng 2: mảnh con cuối cùng của một mảnh có sẵn `MF = 1` **BẮT BUỘC giữ `MF = 1`** để máy đích biết vẫn còn dữ liệu phía sau!',
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.4 Multi-Hop IPv4 Fragmentation',
    },
    {
      id: 'mock-csc10008-e5-q21',
      number: 21,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một nhà cung cấp dịch vụ (ISP A) sở hữu 4 khối mạng `/24` liên tiếp: `195.20.16.0/24`, `195.20.17.0/24`, `195.20.18.0/24` và `195.20.19.0/24`. Tiền tố **gộp tuyến (Route Aggregation / Supernetting)** duy nhất mà ISP A quảng bá ra Internet là gì? Và nếu khách hàng giữ khối `195.20.18.0/24` chuyển sang dùng ISP B nhưng vẫn giữ nguyên dải IP này, Internet định tuyến chính xác tới khách hàng bằng cơ chế nào?',
      options: [
        {
          label: 'A',
          text: '`195.20.16.0/21` (`255.255.248.0`); ISP A phải xóa toàn bộ tuyến gộp của mình.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`195.20.16.0/23` (`255.255.254.0`); các Router ưu tiên chọn tuyến có prefix ngắn nhất.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`195.20.16.0/22` (`255.255.252.0`); ISP B quảng bá tuyến cụ thể hơn `195.20.18.0/24` và các Router chọn qua ISP B nhờ quy tắc **Longest Prefix Matching** (`/24 > /22`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Không thể gộp tuyến 4 khối trên vì địa chỉ `195` thuộc Lớp C nên cố định ở `/24`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Gộp $4 = 2^2$ khối $/24$ liên tiếp bắt đầu tại bội của $4$ ($16 = \texttt{00010000}_2$ đến $19 = \texttt{00010011}_2$): giảm prefix $24 - 2 = 22$ bit $\implies \texttt{195.20.16.0/22}$.`,
        'Khi một tổ chức chuyển ISP mà giữ IP, ISP mới quảng bá tuyến cụ thể hơn (`/24`), thắng tuyến gộp (`/22`) nhờ Longest Prefix Matching.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C (`195.20.16.0/22`).** Bốn giá trị octet 3 `16, 17, 18, 19` có nhị phân `00010000`..`00010011`, trùng khớp đúng 6 bit đầu → $16 + 6 = 22$ bit tiền tố (`255.255.252.0`). Khi tổ chức `195.20.18.0/24` chuyển sang ISP B, ISP A vẫn giữ tuyến gộp `/22` còn ISP B quảng bá `/24` cụ thể hơn; theo LPM (`/24 > /22`), lưu lượng đi đúng qua ISP B. Loại **A** (`/21` gộp 8 khối `/24`); loại **B** (`/23` chỉ gộp 2 khối); loại **D** (nhầm Classful với CIDR).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 Route Aggregation 195.20.16.0/22',
    },
    {
      id: 'mock-csc10008-e5-q22',
      number: 22,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Một Router có bảng chuyển tiếp dùng tiền tố nhị phân như bảng dưới đây (biết $195_{10} = \texttt{11000011}_2$ và $20_{10} = \texttt{00010100}_2$). Ba gói tin có địa chỉ IPv4 đích lần lượt là **` + '`195.20.21.77`' + String.raw`**, **` + '`195.20.22.9`' + String.raw`** và **` + '`195.20.19.250`' + String.raw`** sẽ được chuyển tiếp ra bộ 3 cổng giao diện nào theo quy tắc **Longest Prefix Matching (LPM)**?`,
      promptTable: {
        headers: ['Mục', 'Tiền tố nhị phân (Prefix Match)', 'Tương đương CIDR', 'Cổng ra (Interface)'],
        rows: [
          ['1', '`11000011 00010100 00010*** ********`', '`195.20.16.0/21`', 'Interface 0'],
          ['2', '`11000011 00010100 000101** ********`', '`195.20.20.0/22`', 'Interface 1'],
          ['3', '`11000011 00010100 00010101 ********`', '`195.20.21.0/24`', 'Interface 2'],
          ['4', '`otherwise` (Mặc định)', '`0.0.0.0/0`', 'Interface 3'],
        ],
      },
      options: [
        { label: 'A', text: '`Interface 0`, `Interface 0`, `Interface 0`', isCorrect: false },
        { label: 'B', text: '`Interface 2`, `Interface 1`, `Interface 0`', isCorrect: true },
        { label: 'C', text: '`Interface 2`, `Interface 0`, `Interface 3`', isCorrect: false },
        { label: 'D', text: '`Interface 1`, `Interface 1`, `Interface 0`', isCorrect: false },
      ],
      thinkingSteps: [
        'Đổi octet thứ 3 của 3 IP đích sang nhị phân 8-bit: `21 = 00010101`, `22 = 00010110`, `19 = 00010011`.',
        'Liệt kê TẤT CẢ các mục khớp với từng IP và luôn chọn mục có độ dài tiền tố (`/prefix`) lớn nhất, bất kể thứ tự dòng!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'So khớp nhị phân theo Longest Prefix Matching (Đáp án B)',
          items: [
            '**`195.20.21.77`** (O3 = `00010101`): khớp Mục 1 (`/21`), Mục 2 (`/22`), Mục 3 (`/24`) và Mục 4 (`/0`) → dài nhất là `/24` → **`Interface 2`**.',
            '**`195.20.22.9`** (O3 = `00010110`): khớp Mục 1 (`/21`), Mục 2 (`/22`) và Mục 4 (`/0`) → dài nhất là `/22` → **`Interface 1`**.',
            '**`195.20.19.250`** (O3 = `00010011`): chỉ khớp Mục 1 (`/21`) và Mục 4 (`/0`) → dài nhất là `/21` → **`Interface 0`**.',
            '**Chọn B (`Interface 2, Interface 1, Interface 0`).** Loại **A** (dừng sớm ở dòng khớp đầu tiên); loại **C, D** (đổi nhị phân sai ở octet 3).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 Longest Prefix Matching (LPM)',
    },
    {
      id: 'mock-csc10008-e5-q23',
      number: 23,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong một mạng văn phòng dùng **NAT/NAPT**, máy nội bộ `192.168.10.25` (cổng nguồn `41200`) mở kết nối HTTPS tới máy chủ bên ngoài `93.184.216.34` (cổng `443`). Router NAT có IP WAN là `203.113.50.8` và ánh xạ phiên này sang cổng WAN `52100`. Cặp địa chỉ `(Src IP:Port → Dst IP:Port)` của **(1) gói tin sau khi ra khỏi NAT lên WAN** và **(2) gói tin phản hồi từ Server sau khi NAT chuyển vào mạng LAN** lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: '(1) `192.168.10.25:52100 → 93.184.216.34:443` · (2) `93.184.216.34:443 → 203.113.50.8:52100`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(1) `203.113.50.8:52100 → 93.184.216.34:443` · (2) `203.113.50.8:52100 → 192.168.10.25:41200`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(1) `203.113.50.8:41200 → 93.184.216.34:52100` · (2) `93.184.216.34:443 → 192.168.10.25:41200`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '(1) `203.113.50.8:52100 → 93.184.216.34:443` · (2) `93.184.216.34:443 → 192.168.10.25:41200`',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Chiều đi ra (LAN → WAN): NAT chỉ thay cặp **Source** `(192.168.10.25:41200 → 203.113.50.8:52100)`, giữ nguyên Destination `93.184.216.34:443`.',
        'Chiều đi về (WAN → LAN): NAT chỉ thay cặp **Destination** `(203.113.50.8:52100 → 192.168.10.25:41200)`, giữ nguyên Source `93.184.216.34:443`!',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D.** NAT ghi cặp `(203.113.50.8:52100 ↔ 192.168.10.25:41200)` vào bảng NAT Translation Table; địa chỉ máy chủ đích `93.184.216.34:443` không bao giờ bị Router NAT thay đổi ở cả hai chiều. Loại **A** (giữ nguyên IP Private ra WAN và quên dịch chiều về); loại **B** (thay nhầm Source chiều về thành IP WAN của NAT); loại **C** (sửa nhầm cổng đích của Server).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 NAT/NAPT 4-Step Trace',
    },
    {
      id: 'mock-csc10008-e5-q24',
      number: 24,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho địa chỉ IPv6 đầy đủ: **`fe80:0000:0000:0500:0000:0000:0000:001a`**. Cách rút gọn chuẩn, hợp lệ và ngắn gọn nhất cùng phân loại của địa chỉ IPv6 này là gì?',
      options: [
        { label: 'A', text: '`fe80:0:0:500::1a` — Địa chỉ **Link-Local** (`fe80::/10`).', isCorrect: true },
        { label: 'B', text: '`fe80::500::1a` — Địa chỉ **Link-Local** (`fe80::/10`).', isCorrect: false },
        { label: 'C', text: '`fe80:0:0:5::1a` — Địa chỉ **Global Unicast** (`2000::/3`).', isCorrect: false },
        { label: 'D', text: '`fe80::500:0:0:0:1a` — Địa chỉ **Multicast** (`ff00::/8`).', isCorrect: false },
      ],
      thinkingSteps: [
        'Bỏ các số `0` đứng đầu từng nhóm (tuyệt đối không bỏ số `0` ở cuối như `0500 → 500`, không thành `5`!): `fe80:0:0:500:0:0:0:1a`.',
        'Dùng dấu `::` **tối đa 1 lần** thay cho chuỗi nhóm `0` liên tiếp dài nhất (3 nhóm cuối); nhận diện tiền tố `fe80::/10` là **Link-Local**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A (`fe80:0:0:500::1a`, Link-Local).** Bung ngược 5 nhóm tường minh → `::` bù đúng $8 - 5 = 3$ nhóm `0000`, khớp 100%. Loại **B** (vi phạm quy tắc chỉ dùng `::` tối đa 1 lần!); loại **C** (xóa nhầm hai chữ số `0` cuối của `0500` và sai loại địa chỉ); loại **D** (chưa nén chuỗi dài nhất và sai phân loại Multicast `ff00::/8`).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv6 Compression & Address Types',
    },

    // ----------------------------- CHƯƠNG 5 (Q25–Q30) -----------------------------
    {
      id: 'mock-csc10008-e5-q25',
      number: 25,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Trong thuật toán phát hiện lỗi **CRC**, bên gửi truyền chuỗi dữ liệu $D = \texttt{1011010}$ ($7$ bit) sử dụng chuỗi bit sinh $G = \texttt{11001}$ (tương ứng đa thức sinh $G(x) = x^4 + x^3 + 1$, bậc $r = 4$). Phần dư CRC $R$ ($4$ bit) và khung bit truyền đi $T = D \parallel R$ lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$R = \texttt{0100}$ · $T = \texttt{10110100100}$`, isCorrect: false },
        { label: 'B', text: String.raw`$R = \texttt{1010}$ · $T = \texttt{10110101010}$`, isCorrect: false },
        { label: 'C', text: String.raw`$R = \texttt{1000}$ · $T = \texttt{10110101000}$`, isCorrect: true },
        { label: 'D', text: String.raw`$R = \texttt{01000}$ · $T = \texttt{101101001000}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Độ dài $G = \texttt{11001}$ là $5$ bit $\implies r = 4$ (loại ngay D vì $R$ dài $5$ bit!). Thêm $4$ bit ` + '`0`' + String.raw` vào sau $D$: ` + '`10110100000`' + String.raw`.`,
        'Thực hiện phép chia modulo-2 (dùng XOR không mượn) cho `11001` cho đến khi hết bit hạ xuống để thu đúng $4$ bit dư cuối.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Phép chia modulo-2 XOR cho G = 11001 (Đáp án C)',
          language: 'plaintext',
          code: `Số bị chia D * 2^4 = 10110100000 (11 bit), G = 11001 (5 bit)
Bước 1: 10110 XOR 11001 = 01111 -> hạ bit '1' -> 11111
Bước 2: 11111 XOR 11001 = 00110 -> hạ '0','0','0' -> 11000
Bước 3: 11000 XOR 11001 = 00001 -> hạ '0','0','0' cuối -> còn 4 bit dư: 1000
=> R = 1000, khung truyền T = 10110101000 (Kiểm tra: T mod2 G = 0000)`,
        },
        {
          type: 'text',
          content:
            '**Chọn C (`R = 1000`, `T = 10110101000`).** Loại **A, B** (nhầm trừ có mượn hoặc hạ sai số bit); loại **D** (thêm nhầm $5$ bit `0` thay vì $r = 4$).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.5 CRC Modulo-2 (G = 11001)',
    },
    {
      id: 'mock-csc10008-e5-q26',
      number: 26,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Hệ thống sử dụng **Mã Hamming $(7, 4)$ quy ước Chẵn (Even Parity)** đánh số vị trí `1..7` từ trái sang phải (`p1, p2, d3, p4, d5, d6, d7`). Bên nhận thu được từ mã 7 bit **`1011000`** (biết có tối đa 1 bit bị lỗi). Vị trí bit bị lỗi và chuỗi dữ liệu 4 bit gốc (`d3 d5 d6 d7`) sau khi sửa là gì?',
      options: [
        { label: 'A', text: 'Lỗi tại vị trí `3` · Dữ liệu gốc `0000`', isCorrect: false },
        { label: 'B', text: 'Lỗi tại vị trí `6` · Dữ liệu gốc `1010`', isCorrect: true },
        { label: 'C', text: 'Lỗi tại vị trí `5` · Dữ liệu gốc `1100`', isCorrect: false },
        { label: 'D', text: 'Không có lỗi · Dữ liệu gốc `1000`', isCorrect: false },
      ],
      thinkingSteps: [
        'Gán `b1..b7 = 1, 0, 1, 1, 0, 0, 0`. Kiểm tra Even Parity cho 3 nhóm: $c_1$ (`1,3,5,7`), $c_2$ (`2,3,6,7`), $c_4$ (`4,5,6,7`).',
        String.raw`Xếp Syndrome đúng trọng số từ cao đến thấp $\text{pos} = (c_4 c_2 c_1)_2$ (cẩn thận không đọc ngược thành $(c_1 c_2 c_4)_2$!).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính Syndrome Even Parity cho 1011000 (Đáp án B)',
          formula: String.raw`\begin{aligned}
c_1 &= b_1 \oplus b_3 \oplus b_5 \oplus b_7 = 1 \oplus 1 \oplus 0 \oplus 0 = 0 \quad (\text{OK}) \\
c_2 &= b_2 \oplus b_3 \oplus b_6 \oplus b_7 = 0 \oplus 1 \oplus 0 \oplus 0 = 1 \quad (\text{Error}) \\
c_4 &= b_4 \oplus b_5 \oplus b_6 \oplus b_7 = 1 \oplus 0 \oplus 0 \oplus 0 = 1 \quad (\text{Error}) \\
\text{pos} &= (c_4 c_2 c_1)_2 = (110)_2 = 4 + 2 = 6
\end{aligned}`,
          condition:
            String.raw`Đảo bit $b_6$ từ ` + '`0`' + String.raw` sang ` + '`1`' + String.raw` thu từ mã đúng ` + '`1011010`' + String.raw` $\implies$ rút các vị trí dữ liệu ` + '`(d3, d5, d6, d7) = 1010`' + '. **Chọn B.** Loại **A** (bẫy đọc ngược thứ tự syndrome `(011)_2 = 3`!); loại **C, D** (tính sai XOR nhóm kiểm tra).',
        },
      ],
      pitfalls: [
        'Syndrome bất đối xứng `(c4, c2, c1) = (1, 1, 0)` cố tình kiểm tra bẫy đọc ngược `(c1, c2, c4) = (0, 1, 1) = 3` (phương án A)!',
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Hamming(7,4) Repair',
    },
    {
      id: 'mock-csc10008-e5-q27',
      number: 27,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một hệ thống **CDMA** dùng 4 chuỗi mã chip trực giao độ dài $M = 4$ (bit ` + '`1`' + String.raw` $\mapsto +1$, bit ` + '`0`' + String.raw` $\mapsto -1$, im lặng $\mapsto 0$):
- Trạm A: $c_A = (+1, +1, +1, +1)$
- Trạm B: $c_B = (+1, -1, +1, -1)$
- Trạm C: $c_C = (+1, +1, -1, -1)$
- Trạm D: $c_D = (+1, -1, -1, +1)$

Bên nhận thu được tín hiệu cộng gộp trên kênh truyền là $S = (+1,\ +3,\ -1,\ +1)$. Kết quả giải mã trạng thái phát của 4 trạm ` + '`(A, B, C, D)`' + String.raw` lần lượt là gì?`,
      options: [
        { label: 'A', text: 'A phát bit `1`, B phát bit `0`, C phát bit `1`, D **im lặng**.', isCorrect: true },
        { label: 'B', text: 'A phát bit `1`, B phát bit `1`, C phát bit `0`, D **im lặng**.', isCorrect: false },
        { label: 'C', text: 'A phát bit `0`, B phát bit `1`, C phát bit `0`, D phát bit `1`.', isCorrect: false },
        { label: 'D', text: 'A phát bit `1`, B **im lặng**, C phát bit `1`, D phát bit `0`.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Áp dụng công thức giải mã CDMA (` + '`Datalinklayer.pdf`' + String.raw` Slide 75): $d_k = \frac{1}{M} \sum_{m=1}^{4} S_m \cdot c_{k,m}$.`,
        String.raw`Tích vô hướng chia $4$ ra $+1 \implies$ bit ` + '`1`' + String.raw`; ra $-1 \implies$ bit ` + '`0`' + String.raw`; ra $0 \implies$ trạm im lặng.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Giải mã trực giao CDMA cho 4 trạm (Đáp án A)',
          formula: String.raw`\begin{aligned}
d_A &= \frac{1(1) + 3(1) + (-1)(1) + 1(1)}{4} = \frac{4}{4} = +1 \implies \text{bit } 1 \\
d_B &= \frac{1(1) + 3(-1) + (-1)(1) + 1(-1)}{4} = \frac{-4}{4} = -1 \implies \text{bit } 0 \\
d_C &= \frac{1(1) + 3(1) + (-1)(-1) + 1(-1)}{4} = \frac{4}{4} = +1 \implies \text{bit } 1 \\
d_D &= \frac{1(1) + 3(-1) + (-1)(-1) + 1(1)}{4} = \frac{0}{4} = 0 \implies \text{silent}
\end{aligned}`,
          condition:
            'Kiểm chứng ngược: $(+1)c_A + (-1)c_B + (+1)c_C = (1,1,1,1) + (-1,1,-1,1) + (1,1,-1,-1) = (1, 3, -1, 1) = S$. **Chọn A.**',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.5 CDMA 4-Chip Decoding',
    },
    {
      id: 'mock-csc10008-e5-q28',
      number: 28,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Xét một mạng LAN dùng giao thức **CSMA/CD** có tốc độ truyền $R = 100\ \text{Mbps}$, chiều dài tối đa giữa hai trạm là $d = 2\,500\ \text{m}$ và vận tốc lan truyền tín hiệu $s = 2.5 \times 10^8\ \text{m/s}$. Kích thước khung tối thiểu $L_{\min}$ (tính theo **bytes**) để đảm bảo phát hiện đụng độ, cùng giá trị $K_{\max}$ trong thuật toán **Binary Exponential Backoff** sau lần đụng độ thứ **$n = 4$** và thứ **$n = 14$** liên tiếp lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$L_{\min} = 125\ \text{bytes}$ · $n = 4: K_{\max} = 15$ · $n = 14: K_{\max} = 1023$`, isCorrect: false },
        { label: 'B', text: String.raw`$L_{\min} = 250\ \text{bytes}$ · $n = 4: K_{\max} = 16$ · $n = 14: K_{\max} = 16\,383$`, isCorrect: false },
        { label: 'C', text: String.raw`$L_{\min} = 64\ \text{bytes}$ · $n = 4: K_{\max} = 15$ · $n = 14:$ hủy truyền (abort)`, isCorrect: false },
        { label: 'D', text: String.raw`$L_{\min} = 250\ \text{bytes}$ · $n = 4: K_{\max} = 15$ · $n = 14: K_{\max} = 1023$`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Áp dụng $L_{\min} = \frac{2 d R}{s}$ (nhớ hệ số $2$ của khứ hồi RTT, sau đó chia $8$ đổi sang byte).`,
        String.raw`Binary Exponential Backoff chọn $K \in \{0, \dots, 2^{\min(n, 10)} - 1\}$ và chỉ hủy truyền (abort) sau lần đụng độ thứ $16$ ($n > 16$).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Khung tối thiểu CSMA/CD và Binary Exponential Backoff (Đáp án D)',
          formula: String.raw`\begin{aligned}
d_{\text{prop}} &= \frac{2\,500}{2.5 \times 10^8} = 10\ \mu\text{s} \implies L_{\min} = 2 \cdot d_{\text{prop}} \cdot R = 20 \times 10^{-6} \times 10^8 = 2\,000\ \text{bits} = 250\ \text{bytes} \\
n = 4 &: K_{\max} = 2^{\min(4, 10)} - 1 = 15, \qquad n = 14 \le 16 : K_{\max} = 2^{\min(14, 10)} - 1 = 2^{10} - 1 = 1023
\end{aligned}`,
          condition:
            String.raw`Chọn **D**. Loại **A** (quên hệ số $2$ trong $2d/s$); loại **B** (quên trừ $1$ và quên chặn trần số mũ ở $10$); loại **C** (học vẹt $64\ \text{bytes}$ và nhầm mốc abort $16$).`,
        },
      ],
      relatedTopicId: 'CSC10008-c5-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.5 CSMA/CD Min Frame & Backoff',
    },
    {
      id: 'mock-csc10008-e5-q29',
      number: 29,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Xét tuyến đường mạng (không dùng NAT): `Host A (10.1.0.5, MAC AA) — SW1 — R1 (cổng trái R1a, cổng phải R1b) — R2 (cổng trái R2a, cổng phải R2b) — SW2 — Host B (10.3.0.9, MAC BB)`. Khi `Host A` gửi gói tin IP tới `Host B`, bộ 4 địa chỉ `(Src MAC, Dst MAC, Src IP, Dst IP)` trên **chặng giữa (`R1 → R2`)** là gì và `Host A` gửi `ARP Request` để hỏi MAC của thiết bị nào?',
      options: [
        {
          label: 'A',
          text: 'Chặng `R1 → R2`: `(AA, BB, 10.1.0.5, 10.3.0.9)` · A hỏi ARP cho `Host B`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Chặng `R1 → R2`: `(R1b, R2a, IP(R1b), IP(R2a))` · A hỏi ARP cho `R1a`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Chặng `R1 → R2`: `(R1b, R2a, 10.1.0.5, 10.3.0.9)` · A hỏi ARP cho cổng Default Gateway `R1a`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Chặng `R1 → R2`: `(R1a, R2b, 10.1.0.5, 10.3.0.9)` · A hỏi ARP cho `SW1`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Không có NAT nên cặp `(Src IP, Dst IP) = (10.1.0.5, 10.3.0.9)` giữ nguyên từ đầu đến cuối; cặp MAC đổi mới ở mỗi chặng Router (`R1b → R2a`).',
        'Vì `Host B` nằm khác subnet nên `Host A` chỉ gửi ARP hỏi MAC của Default Gateway `R1a` (Switch L2 không có địa chỉ IP/MAC làm next-hop định tuyến).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C.** Trên chặng `R1 → R2`, Router R1 đóng khung Ethernet mới với `Src MAC = R1b` (cổng ra của R1) và `Dst MAC = R2a` (cổng vào của R2), giữ nguyên IP đầu cuối `(10.1.0.5, 10.3.0.9)`. Tại LAN của A, do B khác subnet, A dùng ARP lấy MAC của Default Gateway `R1a`. Loại **A** (MAC không đổi qua Router và ARP không xuyên Router); loại **B** (sửa nhầm IP đầu cuối); loại **D** (chọn sai cổng Router và nhầm ARP cho Switch).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Multi-Router MAC/IP & ARP',
    },
    {
      id: 'mock-csc10008-e5-q30',
      number: 30,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Theo chuỗi tổng hợp **"A Day in the Life of a Web Page Request"** (`Linkandlayers.pdf` Slides 6-96..6-101), một máy tính xách tay mới khởi động lần đầu (chưa có IP, bảng ARP và DNS Cache đều rỗng) cắm dây vào mạng LAN qua Switch nối tới Router (kiêm DHCP Server/Default Gateway) rồi mở trình duyệt truy cập `http://www.google.com`. Trình tự thời gian **ĐÚNG** của 5 bước giao thức diễn ra là gì?',
      options: [
        {
          label: 'A',
          text: '1. DNS Query → 2. DHCP DORA → 3. ARP cho Gateway → 4. TCP 3-Way Handshake → 5. HTTP GET/Reply.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '1. DHCP DORA (đồng thời Switch tự học MAC Laptop) → 2. ARP lấy MAC Default Gateway → 3. DNS Query (UDP 53) lấy IP Web Server → 4. TCP 3-Way Handshake → 5. HTTP GET/Reply.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '1. ARP lấy MAC Web Server → 2. DHCP DORA → 3. TCP 3-Way Handshake → 4. DNS Query → 5. HTTP GET/Reply.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '1. DHCP DORA → 2. TCP 3-Way Handshake → 3. ARP lấy MAC Default Gateway → 4. DNS Query → 5. HTTP GET/Reply.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chưa có IP thì chưa gửi được gói DNS hay TCP → **DHCP DORA** bắt buộc chạy đầu tiên để nhận IP, Mask, Gateway IP và DNS IP.',
        'Có IP Gateway và DNS rồi nhưng muốn đẩy khung Ethernet chứa DNS Query tới Router thì phải chạy **ARP** hỏi MAC Gateway trước → **DNS** lấy IP Web Server → **TCP 3-Way Handshake** → **HTTP GET**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B.** Đúng 100% trình tự 5 pha trong `Linkandlayers.pdf` Slides 6-96..6-101: (1) DHCP DORA cấp cấu hình TCP/IP (và Switch L2 tranh thủ học MAC Laptop từ khung DHCP), (2) ARP phân giải MAC của Default Gateway, (3) DNS phân giải `www.google.com` ra IP, (4) mở kết nối TCP 3 bước, (5) gửi `HTTP GET` và nhận `HTTP Reply`. Loại **A, C, D** vì đảo sai quan hệ phụ thuộc giữa DHCP, ARP, DNS và TCP.',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 A Day in the Life',
    },

    // =========================================================================
    // PHẦN II: 50 CÂU TRẮC NGHIỆM NHIỀU LỰA CHỌN (Câu 31–80 · 0.125đ/câu = 6.25đ)
    // Phân bổ: Ch.1 (Q31–39), Ch.2 (Q40–50), Ch.3 (Q51–60), Ch.4 (Q61–70), Ch.5 (Q71–80)
    // Mỗi câu có ĐÚNG 2 hoặc 3 đáp án đúng (25 câu 2 đúng + 25 câu 3 đúng)
    // =========================================================================

    // ----------------------------- CHƯƠNG 1 (Q31–Q39) -----------------------------
    {
      id: 'mock-csc10008-e5-q31',
      number: 31,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc Internet phân cấp, thành phần mạng lõi (Network Core) và định nghĩa giao thức mạng (`01 - Overview.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Internet tổ chức phân cấp gồm Tier-1 ISP (quốc gia/quốc tế), Tier-2 ISP (vùng) và Tier-3 / Local ISP (kết nối người dùng cuối); tại Việt Nam các ISP kết nối trao đổi lưu lượng qua trạm trung chuyển **VNIX**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Forwarding (Chuyển tiếp)** là quá trình toàn cục tính toán đường đi tối ưu từ nguồn tới đích, còn **Routing (Định tuyến)** là hành động cục bộ đẩy gói từ cổng vào ra cổng ra của 1 Router.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Một giao thức mạng (Protocol) gồm 3 yếu tố cốt lõi là **Syntax** (cú pháp/định dạng), **Semantics** (ngữ nghĩa/hành động) và **Timing** (thời điểm/thứ tự/tốc độ), do các tổ chức như **IEEE, ANSI, TIA, EIA, ITU-T** chuẩn hóa.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Các máy chủ và thiết bị người dùng cuối (PC, smartphone, server) nằm ở **Network Edge**, kết nối tới **Network Core** thông qua **Access Network** (DSL, Cable/HFC, FTTH, Ethernet, Wi-Fi).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Rà từng phát biểu độc lập theo `01 - Overview.pdf`: kiểm tra sự phân cấp ISP/VNIX, 3 yếu tố Protocol và 3 vùng Edge–Access–Core.',
        'Chú ý phương án **B** cố tình tráo đổi định nghĩa giữa **Routing** (toàn cục) và **Forwarding** (cục bộ).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác `01 - Overview.pdf` về phân cấp Tier-1/2/3 ISP, trạm VNIX, 3 yếu tố giao thức (`Syntax, Semantics, Timing`), 5 tổ chức chuẩn hóa (`IEEE, ANSI, TIA, EIA, ITU-T`) và cấu trúc Edge/Access/Core.',
            '**B — SAI:** Đảo ngược định nghĩa! **Routing** là xác định đường đi toàn cục, còn **Forwarding** là hành động cục bộ tại từng Router.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Internet & Protocol',
    },
    {
      id: 'mock-csc10008-e5-q32',
      number: 32,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân loại mạng theo địa hình/phạm vi và 4 kiểu truyền dữ liệu (`01 - Overview.pdf` Slides 9–18):',
      options: [
        {
          label: 'A',
          text: 'So với mạng LAN, mạng **WAN** có tốc độ cao hơn, chi phí thấp hơn và tỷ lệ lỗi truyền dẫn thấp hơn.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '**Extranet** là mạng Intranet có mở rộng cho phép đối tác bên ngoài truy cập vào thông qua cơ chế **chứng thực (authentication)**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Kiểu truyền **Multicast** gửi gói tin từ 1 nút đến duy nhất 1 nút bất kỳ gần nhất trong nhóm, còn **Anycast** gửi đồng thời tới toàn bộ các thành viên trong nhóm.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Mạng không dây gồm hai chế độ hoạt động là **Infrastructure** (truy cập qua Access Point / trạm gốc) và **Ad-hoc** (các nút kết nối trực tiếp với nhau).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Phân biệt cặp đối lập: **LAN** nhanh/rẻ/ít lỗi hơn WAN; **Multicast** = 1 tới cả nhóm, **Anycast** = 1 tới 1 đại diện bất kỳ (thường gần nhất) trong nhóm.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Khớp chính xác Slide 10–11 (`Extranet` = Intranet + chứng thực bên ngoài; không dây gồm `Infrastructure` và `Ad-hoc`).',
            '**A — SAI:** Đảo ngược đặc tính LAN và WAN (LAN mới nhanh, rẻ, ít lỗi hơn MAN và WAN).',
            '**C — SAI:** Đảo ngược định nghĩa **Multicast** (1 → cả nhóm) và **Anycast** (1 → 1 nút bất kỳ trong nhóm).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Phân loại mạng & Kiểu truyền',
    },
    {
      id: 'mock-csc10008-e5-q33',
      number: 33,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế chia kênh (**FDMA/TDMA**), bài toán ghép kênh thống kê ($10$ vs $35$ users) và đánh đổi hiệu năng giữa **Circuit Switching** và **Packet Switching**:`,
      options: [
        {
          label: 'A',
          text: 'Chuyển mạch mạch dành riêng tài nguyên cho từng cuộc gọi suốt phiên (dùng **FDMA** chia dải tần như AMPS hoặc **TDMA** chia khe thời gian đòi hỏi đồng bộ chặt như GSM) nên không bị tắc nghẽn sau khi thiết lập mạch.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Trên đường truyền $1\ \text{Gbps}$, mỗi user cần $100\ \text{Mbps}$ khi truyền nhưng chỉ active $10\%$ thời gian: Circuit Switching hỗ trợ tối đa **$10$ users**, còn Packet Switching (ghép kênh thống kê) hỗ trợ tới **$35$ users** với xác suất nghẽn $P(X > 10) < 0.0005$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Chuyển mạch gói đảm bảo độ trễ cố định và không bao giờ xảy ra mất gói nhờ cơ chế Store-and-Forward tại các Router.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Nhược điểm của Chuyển mạch gói là phát sinh chi phí phụ (overhead) cho Header mỗi gói, các gói có thể đến sai thứ tự và có thể gặp trễ hàng đợi hoặc mất gói khi tắc nghẽn.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Nhớ cặp định lượng kinh điển (`1 Gbps`, `100 Mbps/user`, active `10%`): Circuit = `10`, Packet = `35`.',
        'Loại **C**: ngược lại, chính chuyển mạch gói chia sẻ tài nguyên theo nhu cầu nên có nguy cơ tắc nghẽn, trễ hàng đợi biến thiên và mất gói.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Phản ánh chính xác nguyên lý FDMA/TDMA, kết quả định lượng $10$ vs $35$ user và các đánh đổi của Packet Switching.',
            '**C — SAI:** Độ trễ cố định và không tắc nghẽn sau khi thiết lập là đặc trưng của **Circuit Switching**, không phải Packet Switching.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Circuit vs Packet Switching',
    },
    {
      id: 'mock-csc10008-e5-q34',
      number: 34,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về 4 đồ hình mạng (**Bus, Star, Ring, Mesh**) và sự khác biệt giữa đồ hình vật lý và đồ hình logic (`01 - Overview.pdf` Slides 39–44):',
      options: [
        {
          label: 'A',
          text: 'Đồ hình **Star** dễ thêm/bớt máy và 1 máy trạm hỏng không ảnh hưởng các máy khác, nhưng tồn tại điểm lỗi đơn (**Single Point of Failure**) ở thiết bị trung tâm.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Đồ hình **Bus** có chi phí cáp đắt nhất và khả năng khoanh vùng sự cố dễ nhất trong 4 đồ hình.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Mạng LAN đấu dây vào một **Hub** có **đồ hình vật lý** là dạng *Star*, nhưng dữ liệu phát quảng bá chung một đường truyền nên **đồ hình logic** tương tự *Bus*.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong đồ hình **Ring**, khi một máy trạm trên vòng hỏng thì toàn bộ các máy còn lại vẫn liên lạc bình thường mà không hề bị gián đoạn.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đối chiếu bảng 4 Topology: Bus (rẻ nhất, cần Terminator ở 2 đầu, khó khoanh vùng sự cố), Star (SPOF ở tâm), Ring (1 máy/đoạn hỏng dễ sập vòng), Mesh (đắt nhất, dự phòng cao nhất).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp chính xác Slide 39 (Physical vs Logical Topology với Hub) và Slide 44 (ưu/nhược điểm đồ hình Star).',
            '**B — SAI:** Đắt cáp nhất và dễ khoanh vùng dự phòng nhất là **Mesh**, còn **Bus** rẻ nhất và khó khoanh vùng sự cố.',
            '**D — SAI:** Trong **Ring** chuẩn, 1 máy hoặc 1 đoạn dây hỏng có thể làm gián đoạn cả vòng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Network Topologies',
    },
    {
      id: 'mock-csc10008-e5-q35',
      number: 35,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét 4 thành phần của độ trễ nút mạng $d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$:`,
      options: [
        {
          label: 'A',
          text: String.raw`Tăng băng thông đường truyền $R$ lên gấp đôi sẽ làm giảm một nửa $d_{\text{trans}} = \frac{L}{R}$, nhưng **KHÔNG** làm thay đổi $d_{\text{prop}} = \frac{d}{s}$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Độ trễ xử lý $d_{\text{proc}}$ là thời gian Router kiểm tra lỗi bit, đọc Header và xác định cổng ra (thường rất nhỏ, cỡ vài micro-giây).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Khi cường độ lưu lượng $I = \frac{L \cdot a}{R} \to 1^-$ độ trễ hàng đợi $d_{\text{queue}}$ tăng vọt rất lớn, và khi $I > 1$ thì hàng đợi tràn gây mất gói tin (**Packet Loss**).`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Độ trễ lan truyền $d_{\text{prop}}$ tỉ lệ thuận với kích thước gói tin $L$ nên gói tin càng lớn thì $d_{\text{prop}}$ càng dài.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Phân tách rạch ròi: $d_{\text{trans}} = L/R$ chỉ phụ thuộc $(L, R)$; $d_{\text{prop}} = d/s$ chỉ phụ thuộc khoảng cách $d$ và tốc độ sóng $s$, hoàn toàn độc lập với $L$ và $R$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Phản ánh chính xác bản chất vật lý 4 thành phần độ trễ và hành vi hàng đợi theo $I = La/R$.',
            String.raw`**D — SAI:** $d_{\text{prop}} = d/s$ là thời gian $1$ bit tín hiệu lan truyền dọc dây dẫn, **không phụ thuộc** kích thước gói tin $L$.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.1 4 Thành phần Độ trễ',
    },
    {
      id: 'mock-csc10008-e5-q36',
      number: 36,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Bandwidth vs Throughput**, **Jitter** và các lệnh chẩn đoán mạng (`ping`, `tracert`, `pathping`):',
      options: [
        {
          label: 'A',
          text: String.raw`Nếu $10$ kết nối chia sẻ đường trục lõi $R = 100\ \text{Mbps}$ với tốc độ đường truy cập $R_s = 25\ \text{Mbps}$ và $R_c = 12\ \text{Mbps}$, thì thông lượng trung bình đầu-cuối mỗi kết nối là $12\ \text{Mbps}$.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: '**Throughput** là tốc độ truyền dữ liệu thực tế đạt được (luôn nhỏ hơn hoặc bằng **Bandwidth** lý thuyết) và bị khống chế bởi liên kết cổ chai (**bottleneck link**).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Lệnh **`pathping`** (Windows) kết hợp chức năng của `tracert` và `ping` — vừa dò lộ trình từng chặng (hop) vừa thống kê tỷ lệ mất gói tại từng nút và từng liên kết; còn **Jitter** đo độ biến thiên độ trễ giữa các gói tin liên tiếp.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Lệnh **`ping`** giúp hiển thị đầy đủ danh sách IP của tất cả các Router trung gian nằm dọc đường đi từ nguồn đến đích.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra **A**: $\min(R_s, R_c, R/N) = \min(25, 12, 100/10) = \min(25, 12, 10) = 10\ \text{Mbps}$ (không phải $12\ \text{Mbps}$!).`,
        'Phân biệt 3 công cụ (`01 - Overview.pdf` Slides 27–29): `ping` (RTT & mất gói tới 1 đích), `tracert` (liệt kê các hop trung gian), `pathping` (kết hợp cả hai).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Đúng định nghĩa Throughput, Bottleneck Link, Jitter và chức năng của `pathping`.',
            String.raw`**A — SAI:** Nút cổ chai là đường trục chia đều $R/N = 100/10 = 10\ \text{Mbps} < 12\ \text{Mbps}$.`,
            '**D — SAI:** Liệt kê các Router trung gian là chức năng của **`tracert` / `traceroute`**, không phải `ping`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Throughput & Diagnostic Tools',
    },
    {
      id: 'mock-csc10008-e5-q37',
      number: 37,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về mô hình **OSI 7 tầng**, mô hình **TCP/IP (4/5 tầng)** và nguyên lý kiến trúc phân tầng:',
      options: [
        {
          label: 'A',
          text: 'Trong mô hình OSI, 3 tầng trên (**Upper Layers**: Application, Presentation, Session) được gộp thành tầng **Application** duy nhất trong mô hình TCP/IP.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong mô hình OSI, tầng **Session (L5)** chịu trách nhiệm định tuyến gói tin IP giữa các mạng khác nhau, còn tầng **Presentation (L6)** phụ trách kiểm soát lỗi từng chặng bằng địa chỉ MAC.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Mô hình TCP/IP 4 tầng do **Vint Cerf và Bob Kahn** định nghĩa năm **1974** gồm: *Application, Transport, Internet, Network Interface*; nếu ứng dụng cần mã hóa hoặc quản lý phiên thì tầng **Application** phải tự đảm nhận.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Kiến trúc phân tầng giúp ứng dụng và môi trường truyền dẫn vật lý độc lập với nhau, dễ bảo trì và cho phép thay đổi cài đặt bên trong một tầng mà không ảnh hưởng các tầng khác.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu `04 - OSI TCP.pdf` Slides 18, 28 và `Introduction.pdf` Slide 1-85: L5 Session = thiết lập/đồng bộ/phục hồi phiên; L6 Presentation = định dạng/mã hóa/nén; L3 Network = IP/routing; L2 Data Link = MAC/Frame.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp hoàn toàn lý thuyết phân tầng, ánh xạ OSI ↔ TCP/IP và mốc Cerf & Kahn (1974).',
            '**B — SAI:** Gán nhầm chức năng của L3 (Network) và L2 (Data Link) sang L5 (Session) và L6 (Presentation).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.1 OSI vs TCP/IP Architecture',
    },
    {
      id: 'mock-csc10008-e5-q38',
      number: 38,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **phương tiện truyền dẫn hữu tuyến và vô tuyến** (`Network media.pdf` & `MMT.pdf` Mục 08):',
      options: [
        {
          label: 'A',
          text: 'Trong cáp xoắn đôi (**UTP/STP**, dài tối đa `100 m`, đầu nối `RJ-45`), việc xoắn hai dây dẫn lại giúp giảm nhiễu điện từ bên ngoài và triệt **nhiễu xuyên âm (crosstalk)**; bấm cáp thẳng dùng cùng chuẩn (`T568A–T568A` hoặc `T568B–T568B`) để nối thiết bị khác loại (PC–Switch).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Cáp đồng trục **Thinnet (`10BASE2`)** đạt chiều dài tối đa `500 m`, xa hơn cáp đồng trục **Thicknet (`10BASE5`)** chỉ dài `185 m`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Cáp quang dùng **LASER** cho chế độ đa mode (Multi-mode) và **LED** cho chế độ đơn mode (Single-mode); cáp quang dễ bị ảnh hưởng bởi nhiễu điện từ (EMI).',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Cáp quang truyền tín hiệu bằng xung ánh sáng (bộ thu Rx dùng **PIN photodiode**) nên miễn nhiễm EMI, suy hao rất thấp và bảo mật cao; ngược lại truyền dẫn vô tuyến (Radio, Microwave, Vệ tinh...) linh hoạt nhưng dễ bị nghe lén và ảnh hưởng bởi thời tiết/môi trường.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra nhanh 2 cặp số hay bị tráo: `10BASE2` (Thinnet) = `185 m` < `10BASE5` (Thicknet) = `500 m`; Cáp quang: **LED = Đa mode**, **LASER = Đơn mode**, miễn nhiễm EMI!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 34–36 về UTP/STP, chuẩn bấm cáp RJ-45, đặc tính cáp quang (PIN photodiode, miễn EMI) và vô tuyến.',
            '**B — SAI:** Đảo ngược chiều dài tối đa (`10BASE2` = `185 m`, `10BASE5` = `500 m`).',
            '**C — SAI:** Đảo ngược nguồn phát (**LED** cho Đa mode, **LASER** cho Đơn mode) và cáp quang miễn nhiễm EMI.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Phương tiện truyền dẫn',
    },
    {
      id: 'mock-csc10008-e5-q39',
      number: 39,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân loại **thiết bị mạng theo tầng OSI** và cơ chế chuyển mạch của **Switch / Hub / Router** (`Thietbimang.pdf` & `MMT.pdf` Mục 09):',
      options: [
        {
          label: 'A',
          text: '**Repeater** và **Hub** hoạt động ở Tầng 2 (Data Link), có khả năng đọc địa chỉ MAC để lọc khung và chia nhỏ Collision Domain.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '**Modem** (Tầng 1) điều chế tín hiệu Digital → Analog và giải điều chế ngược lại để truyền qua mạng điện thoại; **Repeater** (Tầng 1) khuếch đại tín hiệu để kéo dài dây cáp nhưng khuếch đại cả nhiễu.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**Switch L2** có 3 chế độ chuyển mạch: **Store-and-forward** (đọc trọn frame & kiểm lỗi FCS), **Cut-through** (đọc `14 bytes` đầu gồm `8B Preamble + 6B Dest MAC` rồi đẩy ngay, không kiểm lỗi) và **Fragment-free** (đọc một phần đầu frame).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Mọi thiết bị trong cùng một **Collision Domain** luôn thuộc cùng một **Broadcast Domain**, nhưng nhiều Collision Domain khác nhau (ví dụ các cổng của Switch L2 không VLAN) vẫn có thể nằm chung một Broadcast Domain.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Phân tầng chuẩn: L1 = Modem, Repeater, Hub (mở rộng CD); L2 = Bridge, Switch (tách CD, giữ BD trừ khi có VLAN); L3 = Router (tách cả CD và BD).',
        'Kiểm tra quan hệ bao hàm Slide 27 (`Thietbimang.pdf`): 1 BD gồm ' + String.raw`$1 \dots n$` + ' CD.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Khớp chính xác `Thietbimang.pdf` Slides 27–32 và `MMT.pdf` tr. 36–40.',
            '**A — SAI:** Repeater và Hub thuộc **Tầng 1 (Physical)**, không đọc MAC và **mở rộng** Collision Domain thay vì chia nhỏ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Thiết bị mạng & Chế độ Switch',
    },

    // ----------------------------- CHƯƠNG 2 (Q40–Q50) -----------------------------
    {
      id: 'mock-csc10008-e5-q40',
      number: 40,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về mô hình **Client–Server vs P2P**, **BitTorrent**, **DASH** và **CDN**:',
      options: [
        {
          label: 'A',
          text: String.raw`Để phân phối tệp $F = 7\,000\ \text{Mbit}$ tới $N = 50$ peers với $u_s = 40\ \text{Mbps}$, $d_{\min} = 4\ \text{Mbps}$ và $u_i = 2\ \text{Mbps}$, thời gian tối thiểu là $D_{\text{CS}} = 8\,750\ \text{s}$ và $D_{\text{P2P}} = 2\,500\ \text{s}$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **BitTorrent**, tệp được chia thành các chunk `256 KB`; peer chọn mảnh theo chiến lược `rarest first`, áp dụng `tit-for-tat` gửi cho `top-4` peer upload nhanh nhất (đánh giá mỗi `10 s`) và `optimistic unchoke` ngẫu nhiên mỗi `30 s`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong chiến lược CDN **Bring Home**, nhà cung cấp đặt hàng nghìn cụm server nhỏ sâu vào trong các mạng truy cập ISP của người dùng cuối (như Akamai).',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong **DASH** (*Dynamic, Adaptive Streaming over HTTP*), chính phía **Client** tải tệp *manifest*, đo băng thông khả dụng và chủ động chọn mức bitrate/máy chủ cho từng chunk video.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm chứng số học ý A: $D_{\text{CS}} = \max(50\times 7000/40,\ 7000/4) = \max(8750,\ 1750) = 8750\ \text{s}$; $D_{\text{P2P}} = \max(175,\ 1750,\ 350000/(40+100)) = \max(175,\ 1750,\ 2500) = 2500\ \text{s}$.`,
        'Phân biệt 2 chiến lược CDN: **Enter Deep** = nhiều cụm nhỏ sâu trong access network ISP; **Bring Home** = ít cụm lớn ở POP/IXP.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            String.raw`**A — ĐÚNG:** $D_{\text{CS}} = \max\{8750, 1750\} = 8750\ \text{s}$ và $D_{\text{P2P}} = \max\{175, 1750, \frac{350000}{140}\} = 2500\ \text{s}$.`,
            '**B, D — ĐÚNG:** Chính xác toàn bộ thông số BitTorrent (`256 KB`, `rarest first`, `top-4 / 10 s`, `30 s`) và nguyên lý Client tự thích nghi bitrate của DASH.',
            '**C — SAI:** Mô tả đặt nhiều cụm nhỏ sâu trong mạng truy cập ISP là của **Enter Deep**, không phải Bring Home.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.2 P2P, BitTorrent, DASH & CDN',
    },
    {
      id: 'mock-csc10008-e5-q41',
      number: 41,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về yêu cầu dịch vụ giao vận của ứng dụng và vòng đời lập trình **Socket (TCP vs UDP)**:',
      options: [
        {
          label: 'A',
          text: 'Cả giao thức **TCP** lẫn **UDP** tiêu chuẩn trên Internet đều **KHÔNG** cung cấp 3 dịch vụ: đảm bảo giới hạn thời gian trễ (**Timing**), đảm bảo băng thông tối thiểu (**Minimum Throughput**) và mã hóa bảo mật (**Security**).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Khi lập trình **UDP Server**, trình tự gọi hàm chuẩn bắt buộc phải gọi `listen()` và `accept()` ngay sau `bind()` để tạo connection socket riêng cho từng client.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trình tự hàm phía **TCP Server** là `socket() → bind() → listen() → accept() → recv()/send() → close()`, còn **UDP** trao đổi gói độc lập qua `sendto()` và `recvfrom()`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Các ứng dụng truyền tệp (FTP) và thư điện tử (SMTP) chấp nhận mất một phần dữ liệu nên chạy trên UDP để đạt độ trễ dưới `100 ms`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Nhớ 3 thứ TCP gốc KHÔNG đảm bảo: Timing, Minimum Throughput, Security (muốn bảo mật phải dùng TLS/SSL ở tầng Application).',
        'Phân biệt Socket API: chỉ **TCP Server** gọi `listen()` và `accept()`; FTP & Email không chấp nhận mất dữ liệu nên bắt buộc chạy trên **TCP**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp hoàn toàn `chapter2-t1` về giới hạn dịch vụ TCP/UDP và trình tự hàm BSD/Winsock Socket.',
            '**B — SAI:** `listen()` và `accept()` chỉ tồn tại ở **TCP Server** (hướng kết nối), không có ở UDP Server.',
            '**D — SAI:** FTP và Email là ứng dụng co giãn, **không chấp nhận mất dữ liệu** nên chạy trên **TCP**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Transport Services & Socket API',
    },
    {
      id: 'mock-csc10008-e5-q42',
      number: 42,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Quan sát sơ đồ đối chiếu chồng giao thức giữa **HTTP/1.1**, **HTTP/2** và **HTTP/3** dưới đây và chọn các nhận định chính xác:',
      promptDiagram: `flowchart TB
    subgraph H1["HTTP/1.1"]
      A1["HTTP/1.1 (Persistent TCP)"] --> T1["TLS (optional)"] --> TR1["TCP (Port 80/443)"]
    end
    subgraph H2["HTTP/2"]
      A2["HTTP/2 (Frames + Priority)"] --> T2["TLS"] --> TR2["TCP (Port 443)"]
    end
    subgraph H3["HTTP/3"]
      A3["HTTP/3 (Multi-Stream)"] --> Q3["QUIC (RDT + CC + TLS 1-RTT)"] --> TR3["UDP (Port 443)"]
    end`,
      options: [
        {
          label: 'A',
          text: '**HTTP/1.1** mặc định sử dụng **Persistent TCP** (tái sử dụng 1 kết nối TCP cho nhiều đối tượng), nhưng truyền đối tượng tuần tự theo thứ tự yêu cầu nên dễ gặp tắc nghẽn đầu hàng (HOL blocking) khi một đối tượng lớn nằm phía trước.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**HTTP/2** vẫn chạy trên nền **TCP**, nhưng chia các đối tượng thành các **frame** nhỏ truyền xen kẽ (*multiplexing*) và hỗ trợ gán độ ưu tiên, giúp giảm HOL blocking ở tầng ứng dụng.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**HTTP/3** chuyển xuống chạy trên giao thức **QUIC** (xây dựng trên nền **UDP cổng 443**), tích hợp sẵn bảo mật TLS vào bắt tay **1 RTT** và khắc phục HOL blocking ở tầng giao vận nhờ truyền tin cậy độc lập từng luồng (*stream*).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Vì **HTTP/3** chạy trên UDP nên không có kiểm soát tắc nghẽn (congestion control) và chấp nhận mất dữ liệu trang Web mà không truyền lại.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đối chiếu tiến hóa HTTP/1.1 → HTTP/2 → HTTP/3 theo `chapter2-t2` và `chapter3-t4`: HTTP/3 KHÔNG mất độ tin cậy vì chính **QUIC** cài đặt truyền tin cậy từng stream và kiểm soát tắc nghẽn trên nền UDP!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Mô tả chính xác kiến trúc và cải tiến của HTTP/1.1, HTTP/2 (framing trên TCP) và HTTP/3 (QUIC trên UDP 443).',
            '**D — SAI:** QUIC cài đặt đầy đủ truyền tin cậy, phục hồi lỗi độc lập từng stream và kiểm soát tắc nghẽn tương tự TCP ngay ở tầng Application trên nền UDP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)',
    },
    {
      id: 'mock-csc10008-e5-q43',
      number: 43,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về định dạng bản tin HTTP, các phương thức (**HTTP Methods**) và nhóm mã trạng thái (**Status Codes**):',
      options: [
        {
          label: 'A',
          text: 'Phương thức **`HEAD`** yêu cầu Web Server chỉ trả về phần **Entity Body** và lược bỏ toàn bộ dòng Header để tiết kiệm băng thông.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Phương thức **`GET`** gắn tham số đầu vào lên chuỗi URL (Entity Body rỗng), còn **`POST`** đặt dữ liệu biểu mẫu trong **Entity Body**; **`PUT`** thay thế toàn bộ tài nguyên tại URI, còn **`PATCH`** cập nhật một phần.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Mã **`401 Unauthorized`** nghĩa là lỗi nội bộ của Web Server, còn mã **`505`** nghĩa là tài nguyên đã chuyển vĩnh viễn sang địa chỉ mới.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong bản tin HTTP dạng văn bản ASCII, dòng trạng thái/yêu cầu và các dòng Header phân tách với phần Entity Body bằng một dòng trống `<CR><LF>`; mã **`401`** báo chưa xác thực đăng nhập, còn **`403 Forbidden`** báo đã nhận diện nhưng bị từ chối quyền truy cập.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở **A** (`HEAD` chỉ lấy **Header**, KHÔNG lấy Body!) và **C** (`401` thuộc nhóm `4xx` lỗi Client chưa xác thực; `505` là `HTTP Version Not Supported`, còn chuyển vĩnh viễn là `301`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Chính xác ý nghĩa các phương thức `GET, POST, PUT, PATCH`, cấu trúc dòng trống `<CR><LF>` và cặp mã `401` vs `403`.',
            '**A — SAI:** Ngược nghĩa hoàn toàn — `HEAD` chỉ trả về **Header**, không trả Entity Body.',
            '**C — SAI:** Lỗi nội bộ Server là `500 Internal Server Error`; chuyển vĩnh viễn là `301 Moved Permanently`; `505` là `HTTP Version Not Supported`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 HTTP Methods & Status Codes',
    },
    {
      id: 'mock-csc10008-e5-q44',
      number: 44,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế hoạt động của **Web Cache (Proxy Server)** và **Conditional GET**:',
      options: [
        {
          label: 'A',
          text: 'Web Cache (Proxy Server) đồng thời đóng hai vai trò: là **Server** đối với trình duyệt Client và là **Client** đối với Origin Server khi xảy ra trượt cache (*cache miss*).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Khi Proxy gửi `Conditional GET` kèm header `If-Modified-Since:` và tài nguyên trên Origin Server **đã bị sửa đổi**, Origin Server trả về mã `304 Not Modified` kèm toàn bộ dữ liệu mới.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Triển khai Web Cache cục bộ mang lại hai lợi ích lớn: giảm thời gian phản hồi cho Client và giảm đáng kể lưu lượng trên đường truyền truy cập (access link) ra Internet.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Nếu hệ số tải đường truy cập ban đầu $\rho_{\text{no-cache}} = \frac{a L}{R}$ tiến gần $1$, lắp Web Cache với tỷ lệ trúng $h$ kéo hệ số tải xuống $\rho_{\text{cache}} = (1 - h)\frac{a L}{R}$, làm giảm mạnh độ trễ hàng đợi trên access link.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở **B**: nếu tài nguyên **đã sửa đổi** thì Origin Server phải trả **`200 OK`** kèm dữ liệu mới; mã `304 Not Modified` (body rỗng) chỉ trả về khi tài nguyên **chưa thay đổi**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Phản ánh chính xác vai trò kép của Proxy, 2 lợi ích lớn của Web Cache và công thức giảm tải access link.',
            '**B — SAI:** Khi đối tượng **đã thay đổi**, Origin Server trả về **`200 OK`** kèm đối tượng mới (chỉ trả `304 Not Modified` không có body khi đối tượng chưa thay đổi).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Web Cache & Conditional GET',
    },
    {
      id: 'mock-csc10008-e5-q45',
      number: 45,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về tính **Stateless** của HTTP, **Cookies** và khía cạnh **An toàn mạng / Quyền riêng tư**:',
      options: [
        {
          label: 'A',
          text: 'Bản thân giao thức HTTP thuần là **stateless** (Server không lưu trạng thái các request trước) để thiết kế đơn giản, dễ mở rộng và tránh phức tạp khi khôi phục sự cố; ứng dụng Web dùng **Cookies / Sessions / Tokens** để quản lý trạng thái đăng nhập và giỏ hàng.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Các **third-party cookies** cho phép mạng quảng cáo theo dõi lịch sử duyệt web xuyên trang của người dùng; để giảm nguy cơ đánh cắp phiên (`Session Hijacking`), cần truyền Cookie qua **HTTPS** và kết hợp các thuộc tính `Secure`, `HttpOnly`, `SameSite`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Sau khi Web Server gửi header `Set-Cookie:` trong phản hồi đầu tiên, trình duyệt sẽ gửi lại giá trị đó trong dòng header `Set-Cookie:` ở mọi HTTP Request kế tiếp.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Tệp Cookie được lưu hoàn toàn tại Router lõi của ISP và tự động biến giao thức TCP thành kết nối mã hóa đầu cuối.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy tinh tế ở **C**: Server gửi header **`Set-Cookie:`** trong Response, còn trình duyệt gửi lại bằng header **`Cookie:`** (không có chữ `Set-`!) trong các Request sau.',
        'Bẫy ở **D**: tệp Cookie lưu trên **máy người dùng** do trình duyệt quản lý (và ánh xạ với CSDL back-end tại Website), không liên quan Router ISP.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Khớp chính xác `chapter2-t2` về bản chất stateless của HTTP và rủi ro bảo mật/quyền riêng tư của Cookies.',
            '**C — SAI:** Trong các HTTP Request kế tiếp, trình duyệt dùng dòng header **`Cookie:`**, không phải `Set-Cookie:`.',
            '**D — SAI:** Tệp Cookie do trình duyệt lưu trên máy khách và Cookie không cung cấp mã hóa đường truyền.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Stateless HTTP & Cookie Security',
    },
    {
      id: 'mock-csc10008-e5-q46',
      number: 46,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các cơ chế bảo mật và kiểm soát truy cập mạng đã học (**Firewall, Proxy, Transparent Proxy, HTTPS/TLS, SSH vs Telnet**):',
      options: [
        {
          label: 'A',
          text: '**Telnet (`TCP 23`)** mã hóa toàn bộ mật khẩu và lệnh điều khiển từ xa bằng TLS, còn **SSH (`TCP 22`)** truyền dữ liệu ở dạng văn bản rõ không mã hóa.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '**Firewall** bảo vệ hệ thống bằng cách lọc/kiểm soát luồng dữ liệu vào–ra theo chính sách bảo mật (*Access Policy*), bao gồm tường lửa lọc gói truyền thống ở **Layer 3/4** (IP, Port, cờ TCP) và **Application Firewall** ở **Layer 7**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**HTTPS (`Port 443`)** bổ sung lớp bảo mật **TLS/SSL** phía trên tầng Giao vận nhằm chống nghe lén và bảo vệ dữ liệu trao đổi Web (khác với HTTP thuần `TCP 80` không mã hóa).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Proxy Server** hoạt động như máy chủ trung gian "thay thế" kết nối giữa Internal Host và Real Server bên ngoài (che giấu IP Client, kiểm soát nội dung, lưu cache), trong khi **Transparent Proxy** cho phép hạ tầng mạng tự chuyển hướng mà không cần cấu hình Proxy trên máy người dùng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt ngay bẫy đảo ngược ở **A**: **SSH (`TCP 22`)** mới là giao thức điều khiển từ xa có **mã hóa bảo mật**, còn **Telnet (`TCP 23`)** truyền **văn bản thuần (plaintext)**!',
        'Kiểm tra **B, C, D**: bám sát 100% nội dung Firewall, Proxy/Transparent Proxy, HTTPS/TLS trong học liệu `chapter1-t1`, `chapter2-t1/t2`, `review-t1`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Chính xác chức năng của Firewall (L3/L4 vs L7), HTTPS/TLS (`443`) và Proxy / Transparent Proxy.',
            '**A — SAI:** Đảo ngược hoàn toàn giữa **SSH (`TCP 22`, có mã hóa)** và **Telnet (`TCP 23`, văn bản thuần không mã hóa)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Firewall, Proxy & Security Protocols',
    },
    {
      id: 'mock-csc10008-e5-q47',
      number: 47,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh đặc tính kỹ thuật của giao thức **FTP**, **SMTP** và **HTTP**:',
      options: [
        {
          label: 'A',
          text: '**FTP** là giao thức **stateful** (nhớ trạng thái đăng nhập và thư mục hiện hành) và gửi lệnh điều khiển **out-of-band** qua 2 kết nối TCP riêng: **Control (`TCP 21`)** giữ suốt phiên và **Data (`TCP 20` trong Active FTP)** mở riêng cho từng tệp.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **Active FTP**, kênh điều khiển dùng **TCP cổng `20`** còn kênh truyền dữ liệu tệp dùng **UDP cổng `21`** để tăng tốc tải file.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**SMTP** là giao thức **Pull** giống HTTP và gửi mỗi tệp đính kèm trong một kết nối TCP tách biệt thay vì đóng gói multipart.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**SMTP (`TCP 25`)** là giao thức **Push**, dùng kết nối TCP persistent, yêu cầu phần thân mã hóa **7-bit ASCII** (nên tệp nhị phân cần mã hóa MIME/Base64) và gom nhiều đối tượng vào chung một thông điệp **multipart**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'So sánh cặp cổng FTP (`21` Control, `20` Data — cả hai đều **TCP**!) và cặp đối lập **SMTP = Push / 7-bit ASCII / multipart** vs **HTTP = Pull / binary body / 1 object per response**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn đặc tính out-of-band/stateful của FTP và Push/7-bit ASCII/multipart của SMTP.',
            '**B — SAI:** Đảo ngược hai cổng (`21` là Control, `20` là Data) và cả hai kênh FTP đều dùng **TCP**.',
            '**C — SAI:** SMTP là giao thức **Push** và đóng gói nhiều đối tượng trong **1 thông điệp multipart**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.2 FTP & SMTP vs HTTP',
    },
    {
      id: 'mock-csc10008-e5-q48',
      number: 48,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về kiến trúc 3 thành phần của hệ thống **Thư điện tử (E-mail)** và các giao thức truy cập hộp thư (**POP3, IMAP, Webmail**):',
      options: [
        {
          label: 'A',
          text: 'Hệ thống E-mail gồm 3 thành phần chính là **User Agent**, **Mail Server** (bên trong có **Mailbox** lưu thư đến và **Message Queue** xếp hàng thư chờ gửi đi) và giao thức **SMTP**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**POP3 (`TCP 110`)** là giao thức *stateless across sessions*, tải thư về máy cục bộ theo chế độ *download-and-delete* (mặc định truyền thống) hoặc *download-and-keep*, không hỗ trợ đồng bộ cây thư mục trên nhiều thiết bị.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**IMAP (`TCP 143`)** là giao thức *stateful across sessions*, giữ thư và cấu trúc thư mục trực tiếp trên Mail Server, cho phép tải tiêu đề/từng phần thư trước và đồng bộ trạng thái tốt trên nhiều thiết bị.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi cả người gửi và người nhận đều dùng **Webmail** (qua trình duyệt), việc chuyển tiếp email giữa hai Mail Server của hai miền khác nhau sẽ dùng trực tiếp giao thức **HTTP** thay cho SMTP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bắt ngay bẫy kinh điển ở **D**: dù cả hai phía đều dùng Webmail (HTTP/HTTPS ở chặng 1 và chặng 3), chặng 2 giữa **Mail Server gửi → Mail Server nhận** LUÔN LUÔN dùng **SMTP (`TCP 25`)**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Phản ánh chính xác cấu trúc Mail Server (`Mailbox` + `Message Queue`) và so sánh `POP3 (110)` vs `IMAP (143)`.',
            '**D — SAI:** Chuyển tiếp thư giữa hai Mail Server trên Internet luôn sử dụng **SMTP** (không dùng HTTP).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.2 E-mail System (POP3 vs IMAP)',
    },
    {
      id: 'mock-csc10008-e5-q49',
      number: 49,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về hệ thống phân giải tên miền **DNS** (phân cấp, truy vấn Recursive/Iterative, Caching và giao vận):',
      options: [
        {
          label: 'A',
          text: 'Trên Internet thực tế, các **Root DNS Server** (`13` máy chủ gốc logic `A`–`M`) luôn chạy chế độ **Recursive Query** để tự đi hỏi hộ tới tận Authoritative Server cho mọi máy khách toàn cầu.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Mô hình phân giải DNS chuẩn kết hợp **Recursive Query** ở chặng `Host → Local DNS Server` và **Iterative Query** ở các chặng `Local DNS → Root → TLD → Authoritative DNS`, giúp tránh quá tải cho các máy chủ cấp cao.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**DNS Caching** lưu tạm ánh xạ kèm thời gian sống **TTL** giúp giảm độ trễ và lưu lượng truy vấn (nhưng có thể tạm thời lỗi thời trước khi hết TTL); câu trả lời từ cache/forwarder gọi là **Non-authoritative**; DNS dùng **UDP `53`** cho truy vấn thường và **TCP `53`** cho **Zone Transfer** (Primary ↔ Secondary NS).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Hai công cụ dòng lệnh chuyên dùng để kiểm tra đường đi từng Router (hop) bằng cách tăng dần TTL là `dig` và `nslookup`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Loại **A** (Root DNS mà chạy Recursive sẽ sập vì tải toàn cầu; Root chạy Iterative chỉ trả địa chỉ TLD) và **D** (`dig` và `nslookup` là công cụ tra cứu **DNS**, còn dò hop bằng TTL là `traceroute`/`tracert`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác mô hình Recursive+Iterative, cơ chế Caching/TTL, phân biệt Authoritative vs Non-authoritative và cặp cổng `UDP 53 / TCP 53`.',
            '**A — SAI:** Root DNS sử dụng **Iterative Query** để phân tán tải xuống Local DNS Server.',
            '**D — SAI:** `dig` và `nslookup` dùng để tra cứu/phân tích bản ghi **DNS**, không phải dò lộ trình Router.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.2 DNS Recursive/Iterative & Caching',
    },
    {
      id: 'mock-csc10008-e5-q50',
      number: 50,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về triển khai **DNS Doanh nghiệp** (`DNS.pdf` Slides 19–34) và quy trình **DHCP DORA** (`DHCP.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Trong mô hình doanh nghiệp có chi nhánh ở xa (như `hanoi.company.com.vn`), **DNS Delegation** ủy thác quản lý subdomain cho DNS Server đặt tại chi nhánh giúp giảm độ trễ, còn **Conditional Forwarder** chỉ chuyển tiếp truy vấn khớp đuôi miền chỉ định (như `.vn`) sang ISP DNS trong khi các miền khác vẫn tự hỏi từ Root.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong quy trình **DHCP** (tiền thân là **BOOTP**), máy chủ DHCP lắng nghe cổng **`UDP 68`** còn máy khách DHCP lắng nghe cổng **`UDP 67`**; thứ tự 4 gói tin chuẩn là `Discover → Request → Offer → ACK`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Giao thức DHCP chỉ cấp phát duy nhất địa chỉ IPv4 (`yiaddr`), còn Subnet Mask, Default Gateway và DNS Server bắt buộc quản trị viên phải nhập thủ công trên từng máy.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Gói **`DHCP Request`** trong bước 3 của quy trình DORA được gửi dạng **Broadcast** (`0.0.0.0:68 → 255.255.255.255:67`) để thông báo cho tất cả các DHCP Server trong mạng biết Server nào được chọn, giúp các Server không được chọn thu hồi địa chỉ IP đã đề nghị.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt 2 lỗi trong **B** (đảo cả cổng `Server=67, Client=68` lẫn thứ tự `Offer` trước `Request`!) và 1 lỗi trong **C** (DHCP cấp đủ 5 thông số: IP, Subnet Mask, Default Gateway, DNS Server, Lease Time).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn `DNS.pdf` (Delegation vs Conditional Forwarder) và lý do `DHCP Request` gửi Broadcast (`DHCP.pdf` p.4).',
            '**B — SAI:** Đúng phải là **DHCP Server = `UDP 67`**, **DHCP Client = `UDP 68`** và thứ tự **DORA** (`Discover → Offer → Request → ACK`).',
            '**C — SAI:** DHCP Reply cấp đồng thời cả IP, Subnet Mask (Option 1), Default Gateway (Option 3), DNS Server (Option 6) và Lease Time.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Enterprise DNS & DHCP DORA',
    },

    // ----------------------------- CHƯƠNG 3 (Q51–Q55) -----------------------------
    {
      id: 'mock-csc10008-e5-q51',
      number: 51,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Địa chỉ tiến trình (`IP + Port`)** và cơ chế **Dồn kênh / Phân kênh (Multiplexing / Demultiplexing)** ở Tầng Giao vận:',
      options: [
        {
          label: 'A',
          text: 'Tầng Giao vận cung cấp giao tiếp logic **tiến trình–tiến trình** (*process-to-process*) và chỉ triển khai trên các **hệ thống đầu cuối (end systems)**, không chạy trên các Router lõi mạng.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Nếu hai máy khách khác nhau cùng gửi gói tin **UDP** đến cùng một `(Dest IP, Dest Port)` trên máy chủ DNS (cổng `53`), máy chủ sẽ tạo ra **2 UDP socket tách biệt** nhờ khác `Source IP`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Một **TCP connection socket** được phân kênh bằng bộ **4-tuple** `(Src IP, Src Port, Dest IP, Dest Port)`, nên hai tab trình duyệt mở từ cùng 1 máy Client tới cùng Web Server vẫn đi vào 2 TCP socket riêng nhờ khác `Src Port` tạm thời.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Không gian số hiệu cổng 16-bit (`0–65535`) chia thành 3 dải: `0–1023` (**Well-known / cổng chuẩn**), `1024–49151` (**Registered / cổng đăng ký**) và `49152–65535` (**Dynamic / Ephemeral / cổng linh động**).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra quy tắc vàng Demux: **UDP = 2-tuple `(Dest IP, Dest Port)`** (mọi client gửi vào cùng 1 UDP socket!) vs **TCP = 4-tuple `(Src IP, Src Port, Dest IP, Dest Port)`**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác vai trò tầng Giao vận, cơ chế phân kênh 4-tuple của TCP và 3 dải Port 16-bit (`MMT.pdf` tr. 11 & `chapter3-t1`).',
            '**B — SAI:** UDP phân kênh theo **2-tuple** `(Dest IP, Dest Port)`, nên gói UDP từ nhiều Client khác nhau gửi tới cùng `(Dest IP, 53)` sẽ đi vào **cùng 1 UDP socket duy nhất**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.3 Process Addressing & Mux/Demux',
    },
    {
      id: 'mock-csc10008-e5-q52',
      number: 52,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc và đặc tính của giao thức **UDP (RFC 768)**:',
      options: [
        {
          label: 'A',
          text: 'Nếu một thông điệp ứng dụng dài `120 bytes` được đóng gói vào UDP Datagram, trường `Length` trong UDP Header sẽ mang giá trị `120` (không tính phần Header).',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'UDP Header có kích thước cố định **`8 bytes`** gồm 4 trường 16-bit (`Source Port`, `Dest Port`, `Length`, `Checksum`); ưu điểm của UDP là không tốn RTT bắt tay, không lưu trạng thái kết nối, header gọn và ứng dụng tự kiểm soát thời điểm gửi.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi bên nhận cộng bù 1 toàn bộ các từ 16-bit kèm UDP Checksum và thu được kết quả `1111 1111 1111 1111`, điều đó chứng minh chắc chắn ' + String.raw`$100\%$` + ' không hề xảy ra lỗi bit nào trên đường truyền.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Các giao thức và ứng dụng tiêu biểu chạy trên UDP gồm **DNS (truy vấn thường), DHCP, SNMP, TFTP, VoIP, Video Streaming, Game trực tuyến** và **HTTP/3 (qua QUIC)**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt 2 bẫy quen thuộc: (1) trường `Length` của UDP **LUÔN bao gồm cả 8 byte header** (`120 + 8 = 128`); (2) UDP Checksum toàn bit `1` chỉ có nghĩa **không phát hiện ra lỗi** (vẫn có thể sót lỗi nếu 2 lỗi bit triệt tiêu nhau cùng cột!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Chính xác cấu trúc UDP Header 8 byte, 4 lý do chọn UDP và danh sách giao thức dùng UDP (`chapter3-t1`).',
            '**A — SAI:** `UDP Length = 8 + PayloadBytes = 8 + 120 = 128 bytes`.',
            '**C — SAI:** Phép cộng bù 1 có thể bỏ sót khi hai bit ở cùng cột bị đảo ngược chiều nhau (`0 → 1` và `1 → 0`) làm tổng không đổi.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.3 UDP Header & Checksum Limit',
    },
    {
      id: 'mock-csc10008-e5-q53',
      number: 53,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về chuỗi tiến hóa nguyên lý truyền dữ liệu tin cậy **RDT (`rdt1.0 → rdt3.0`)**:',
      options: [
        {
          label: 'A',
          text: 'Lỗ hổng lớn nhất của **`rdt2.0`** là nếu bản tin phản hồi `ACK`/`NAK` bị lỗi bit, bên gửi không biết bên nhận đã nhận đúng gói dữ liệu hay chưa, dẫn tới nguy cơ gửi trùng lặp gói; **`rdt2.1`** khắc phục bằng cách bổ sung **Sequence Number 1-bit (`0`/`1`)**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**`rdt2.2`** loại bỏ hoàn toàn gói `NAK` (*NAK-free*) bằng cách gắn số thứ tự của gói đúng gần nhất vào gói `ACK`; khi bên gửi nhận **Duplicate ACK**, nó hiểu tương đương `NAK` và truyền lại gói hiện tại.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**`rdt3.0`** (*Alternating-Bit Protocol*) bổ sung **Countdown Timer** ở bên gửi để xử lý cả lỗi bit lẫn **mất gói tin / mất ACK** (và xử lý đúng cả trường hợp *premature timeout* nhờ số thứ tự `0`/`1`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**`rdt3.0`** đã tích hợp sẵn cơ chế Pipelining gửi đồng thời nhiều gói tin chưa được xác nhận nên đạt hiệu suất kênh truyền gần `100%` trên đường truyền tốc độ cao.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy kinh điển ở **D**: `rdt3.0` vẫn là giao thức **Stop-and-Wait** (mỗi lần chỉ gửi 1 gói rồi chờ ACK) nên hiệu suất cực thấp trên liên kết tốc độ cao!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Đúng hoàn toàn từng bước tiến hóa từ `rdt2.0` → `rdt2.1` → `rdt2.2` → `rdt3.0` trong Kurose–Ross 3.4.',
            '**D — SAI:** `rdt3.0` hoạt động theo kiểu **Stop-and-Wait**, chưa có Pipelining (GBN và SR mới là Pipelining).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.3 RDT 1.0 → 3.0 Evolution',
    },
    {
      id: 'mock-csc10008-e5-q54',
      number: 54,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh hai giao thức Pipelining **Go-Back-N (GBN)** và **Selective Repeat (SR)** với không gian số thứ tự $k$ bit:',
      options: [
        {
          label: 'A',
          text: String.raw`Trong **Go-Back-N (GBN)**, bên gửi chỉ dùng **1 timer duy nhất** cho gói cũ nhất chưa được ACK (` + '`base`' + String.raw`), khi timeout sẽ gửi lại **toàn bộ** các gói chưa được ACK từ ` + '`base`' + String.raw` đến ` + '`nextseqnum - 1`' + String.raw`, và giới hạn cửa sổ tối đa là $N \le 2^k - 1$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Bên nhận **GBN** sử dụng bộ đệm nhận kích thước $N$ để lưu tạm các gói đến không đúng thứ tự và gửi Individual ACK cho từng gói đó.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trong **Selective Repeat (SR)**, nếu bên nhận thu được một gói thuộc cửa sổ cũ `[rcv_base - N, rcv_base - 1]` (dữ liệu đã giao lên tầng trên trước đó), bên nhận sẽ **im lặng hủy bỏ** mà không gửi lại ACK.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Để tránh hiện tượng nhập nhằng giữa gói mới và gói cũ gửi lại (**SR Dilemma**), giao thức **Selective Repeat** bắt buộc thỏa mãn $N_{\text{send}} + N_{\text{recv}} \le 2^k$ (tức $N \le 2^{k-1}$ nếu $N_{\text{send}} = N_{\text{recv}} = N$; ví dụ $k = 4 \implies N_{\max}^{\text{SR}} = 8$).`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy **B** (Slide Eng 3-144: GBN receiver **không có bộ đệm** — hủy bỏ gói out-of-order và gửi lại Cumulative ACK!) và bẫy **C** (SR receiver **VẪN PHẢI gửi lại ACK** cho gói thuộc cửa sổ cũ `[rcv_base - N, rcv_base - 1]`, nếu không `send_base` của bên gửi kẹt vĩnh viễn!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            String.raw`**A, D — ĐÚNG:** Chính xác cơ chế GBN (1 timer, Cumulative ACK, $N \le 2^k - 1$) và điều kiện tránh SR Dilemma ($N_S + N_R \le 2^k \implies N \le 2^{k-1}$).`,
            '**B — SAI:** Đệm gói sai thứ tự và dùng Individual ACK là đặc trưng của **Selective Repeat**, không phải GBN.',
            '**C — SAI:** Bên nhận SR bắt buộc vẫn phải gửi lại ACK cho gói nằm trong cửa sổ cũ `[rcv_base - N, rcv_base - 1]` (vì gói ACK trước đó có thể đã bị mất trên đường về bên gửi).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.3 GBN vs Selective Repeat',
    },
    {
      id: 'mock-csc10008-e5-q55',
      number: 55,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về công thức thông lượng trung bình của TCP ở trạng thái ổn định ($\frac{0.75\,W}{\text{RTT}}$ và công thức **Mathis** $\frac{1.22 \cdot \text{MSS}}{\text{RTT}\sqrt{L}}$ — Slides Eng 3-148 & 3-149):`,
      options: [
        {
          label: 'A',
          text: String.raw`Hệ số $\frac{3}{4} = 0.75$ trong công thức $\frac{0.75\,W}{\text{RTT}}$ xuất phát từ việc cửa sổ tắc nghẽn AIMD dao động dạng răng cưa giữa $\frac{W}{2}$ và $W$, nên giá trị trung bình bằng $\frac{W/2 + W}{2} = \frac{3}{4}W$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Với $\text{MSS} = 1\,500\ \text{bytes}$, $\text{RTT} = 100\ \text{ms}$ và tỷ lệ mất gói $L = 10^{-4}$, công thức Mathis cho thông lượng trung bình là $1\,830\,000\ \text{bytes/s} = 14.64\ \text{Mbps}$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Theo công thức Mathis, thông lượng TCP tỉ lệ thuận với $\text{RTT}$ và tỉ lệ thuận với $\sqrt{L}$, nghĩa là mạng càng có độ trễ lớn và mất gói nhiều thì thông lượng càng cao.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Trên các đường ống tốc độ rất cao và trễ lớn (**Long, Fat Pipes**, ví dụ $10\ \text{Gbps}$, $\text{MSS} = 1\,500\ \text{B}$, $\text{RTT} = 100\ \text{ms}$), TCP truyền thống đòi hỏi tỷ lệ mất gói cực nhỏ ($L \approx 2 \times 10^{-10}$) và số lượng segment đang bay khổng lồ ($\approx 83\,333$ segments).`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm chứng số học ý B: $\frac{1.22 \times 1500}{0.1 \times \sqrt{10^{-4}}} = \frac{1830}{0.1 \times 0.01} = \frac{1830}{0.001} = 1\,830\,000\ \text{B/s}$; nhân $8$ ra $14.64\ \text{Mbps}$!`,
        String.raw`Kiểm tra ý C: ngược hoàn toàn — thông lượng Mathis **tỉ lệ nghịch** với cả $\text{RTT}$ lẫn $\sqrt{L}$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            String.raw`**A, B, D — ĐÚNG:** Nguồn gốc hệ số $0.75$, phép tính Mathis $\frac{1.22 \times 1500}{0.1 \times 0.01} \times 8 = 14.64\ \text{Mbps}$ và ví dụ Long Fat Pipes ($10\ \text{Gbps}$) khớp hoàn toàn Slides Eng 3-148 & 3-149.`,
            String.raw`**C — SAI:** Thông lượng TCP **tỉ lệ nghịch** với $\text{RTT}$ và $\sqrt{L}$ (trễ và mất gói tăng sẽ làm thông lượng sụt giảm).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Throughput & Mathis Formula',
    },

    // ----------------------------- CHƯƠNG 3 (Q56–Q60) -----------------------------
    {
      id: 'mock-csc10008-e5-q56',
      number: 56,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **TCP Segment Header**, **MSS** và các cờ điều khiển (RFC 793):',
      options: [
        {
          label: 'A',
          text: String.raw`Trên mạng Ethernet chuẩn có $\text{MTU} = 1\,500\ \text{bytes}$, giá trị **MSS** chuẩn của TCP bằng $1\,500\ \text{bytes}$ vì MSS đã bao gồm cả IP Header ($20\ \text{B}$) và TCP Header ($20\ \text{B}$).`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`TCP Header có kích thước tối thiểu **$20\ \text{bytes}$** (khi ` + '`Header Length / Data Offset = 5`' + String.raw`, đơn vị từ $4\ \text{bytes}$) và tối đa **$60\ \text{bytes}$** (khi có tối đa $40\ \text{bytes}$ trường ` + '`Options`' + String.raw`).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Sáu cờ điều khiển chuẩn của TCP gồm `SYN` (thiết lập kết nối), `ACK` (xác nhận hợp lệ), `FIN` (đóng kết nối), `RST` (ngắt/reset kết nối), `PSH` (đẩy dữ liệu ngay lên ứng dụng) và `URG` (dữ liệu khẩn cấp); **TCP Checksum** là bắt buộc và tính trên Pseudo-header IP + TCP Header + Payload.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong TCP, `Sequence Number` (32-bit) là số thứ tự của từng gói tin (packet index `1, 2, 3...`), không phải số thứ tự theo dòng byte.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bắt 2 bẫy quen thuộc: (1) **MSS** chỉ tính phần **dữ liệu ứng dụng (payload)**, KHÔNG gồm IP+TCP header (`1500 - 20 - 20 = 1460 bytes`!); (2) `Seq` của TCP đếm theo **dòng byte** (byte đầu tiên của payload), không phải đếm số gói!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Khớp chính xác kích thước TCP Header `20–60 bytes` (`Header Length = 5..15`), ý nghĩa 6 cờ TCP và phạm vi tính TCP Checksum.',
            String.raw`**A — SAI:** MSS không bao gồm IP Header và TCP Header, nên với Ethernet $\text{MTU} = 1\,500\ \text{B}$ thì $\text{MSS} = 1\,500 - 20 - 20 = 1\,460\ \text{B}$.`,
            '**D — SAI:** `Sequence Number` trong TCP đánh số theo **vị trí byte đầu tiên** của phần payload trong dòng byte.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Header, MSS & Flags',
    },
    {
      id: 'mock-csc10008-e5-q57',
      number: 57,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế truyền tin cậy, ước lượng RTT, Timeout và **Fast Retransmit** của **TCP** (Slide Eng 3-145):',
      options: [
        {
          label: 'A',
          text: 'Theo thuật toán Karn, TCP **KHÔNG** lấy mẫu `SampleRTT` từ các segment phải truyền lại (retransmitted segments) để tránh nhập nhằng xem ACK ứng với bản gốc hay bản truyền lại.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Khi xảy ra **Timeout** trong TCP, bên gửi truyền lại **TẤT CẢ** các segment chưa được xác nhận trong cửa sổ gửi giống hệt Go-Back-N và tính lại `TimeoutInterval` ngay từ `SampleRTT` cũ.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Khi xảy ra **Timeout**, bên gửi TCP chỉ truyền lại **duy nhất 1 segment** chưa được ACK có `Seq` nhỏ nhất (`SendBase`), đồng thời khởi động lại timer và **nhân đôi `TimeoutInterval`** (*exponential backoff*).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Cơ chế **Fast Retransmit** kích hoạt khi bên gửi nhận được **3 Duplicate ACKs** (tức tổng cộng **4 ACK giống hệt nhau**: 1 ACK gốc + 3 ACK trùng lặp) cho cùng một byte `y`, cho phép gửi lại ngay segment bị mất trước khi hết hạn timer.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu trực tiếp Slide Eng 3-145 (TCP Sender Simplified FSM): khi Timeout, TCP chỉ truyền lại **1 segment duy nhất** tại `SendBase` và **nhân đôi `TimeoutInterval`** (loại B!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác quy tắc Karn, hành động timeout trong Slide Eng 3-145 (chỉ gửi lại 1 segment cũ nhất + nhân đôi `TimeoutInterval`) và điều kiện kích hoạt Fast Retransmit (3 Dup ACKs = 4 ACK giống nhau).',
            '**B — SAI:** Trái với Slide Eng 3-145 — TCP không gửi lại toàn bộ cửa sổ khi timeout và nhân đôi `TimeoutInterval` thay vì giữ nguyên.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Timeout & Fast Retransmit',
    },
    {
      id: 'mock-csc10008-e5-q58',
      number: 58,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về **Kiểm soát luồng (Flow Control)** và **Quản lý kết nối TCP (3-Way Handshake & 4-Way Teardown)**:`,
      options: [
        {
          label: 'A',
          text: String.raw`Với $\text{RcvBuffer} = 8\,192\ \text{B}$, $\text{LastByteRcvd} = 6\,400$, $\text{LastByteRead} = 2\,200$, $\text{LastByteSent} = 7\,500$ và $\text{LastByteAcked} = 6\,400$ (bỏ qua tắc nghẽn), bên nhận quảng bá $\text{rwnd} = 3\,992\ \text{B}$ và bên gửi chỉ được gửi thêm tối đa $2\,892\ \text{B}$ ngay lập tức.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Khi bên nhận báo ` + '`rwnd = 0`' + String.raw`, bên gửi định kỳ gửi **segment thăm dò 1 byte** (*Zero-Window Probe*) để tránh treo kết nối; trong quá trình đóng kết nối 4 bước, Client phải nán lại trạng thái **` + '`TIME_WAIT`' + String.raw`** ($2 \times \text{MSL}$, ví dụ $30\ \text{s}$) để kịp gửi lại ` + '`ACK`' + String.raw` cuối nếu bị mất.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong bước 3 của **3-Way Handshake**, gói `ACK` thuần (không có `SYN`/`FIN`, payload = 0 byte) tiêu tốn `1` số thứ tự ảo giống như cờ `SYN` và `FIN`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Khi Server chuyển sang trạng thái `CLOSE_WAIT` (đã nhận `FIN` từ Client và trả `ACK`), Server bị cấm gửi thêm bất kỳ byte dữ liệu nào về cho Client nữa; biện pháp chống tấn công **SYN Flood** là tắt cờ `SYN` ở bước 1.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm chứng số học ý A: $\text{Buffered} = 6400 - 2200 = 4200\ \text{B} \implies \text{rwnd} = 8192 - 4200 = 3992\ \text{B}$; $\text{InFlight} = 7500 - 6400 = 1100\ \text{B} \implies \text{CanSend} = 3992 - 1100 = 2892\ \text{B}$!`,
        'Loại **C** (`ACK` thuần 0 byte tốn **0** số thứ tự!) và **D** (ở `CLOSE_WAIT` Server vẫn có thể gửi nốt dữ liệu chiều về, còn chống SYN Flood dùng **SYN Cookies**!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            String.raw`**A — ĐÚNG:** $\text{rwnd} = 8\,192 - (6\,400 - 2\,200) = 3\,992\ \text{B}$; trừ đi $7\,500 - 6\,400 = 1\,100\ \text{B}$ đang bay $\implies$ gửi thêm tối đa $2\,892\ \text{B}$.`,
            '**B — ĐÚNG:** Khớp hoàn toàn cơ chế Zero-Window Probe (`1 byte`) và ý nghĩa trạng thái `TIME_WAIT` (Slide VN 60 & Slide Eng 3-147).',
            '**C — SAI:** Chỉ cờ `SYN` và `FIN` tiêu tốn `1` số thứ tự ảo; gói `ACK` thuần (0 B payload) tiêu tốn `0` số thứ tự.',
            '**D — SAI:** Vì TCP là full-duplex nên ở `CLOSE_WAIT` Server vẫn tiếp tục gửi dữ liệu còn lại; biện pháp chống SYN Flood là **SYN Cookies**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Flow Control & Connection Mgmt',
    },
    {
      id: 'mock-csc10008-e5-q59',
      number: 59,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Kiểm soát tắc nghẽn TCP (Congestion Control)**, **ECN** và so sánh **TCP Tahoe vs TCP Reno**:',
      options: [
        {
          label: 'A',
          text: 'Khi xảy ra **Timeout** (tắc nghẽn nghiêm trọng), **TCP Tahoe** hạ `cwnd = 1 MSS`, còn **TCP Reno** chỉ cắt một nửa `cwnd = ssthresh` nhờ có pha Fast Recovery.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Ba chi phí kinh điển của tắc nghẽn mạng gồm: trễ hàng đợi tăng tiến ra vô cùng khi $\lambda_{\text{in}} \to R$; truyền lại dư thừa do mất gói/timeout sớm; và **lãng phí băng thông thượng nguồn** khi gói tin bị hủy ở Router phía sau.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Trong cơ chế kiểm soát tắc nghẽn có hỗ trợ mạng **ECN**, Router tắc nghẽn đánh dấu 2 bit **ECN** trong IP Header, bên nhận bật cờ **ECE** trong TCP ACK gửi về và bên gửi giảm ` + '`cwnd`' + String.raw` kèm bật cờ **CWR** xác nhận; giới hạn gửi thực tế của TCP luôn là $\min(\text{cwnd},\ \text{rwnd})$.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Trong **Slow Start** (` + '`cwnd < ssthresh`' + String.raw`), ` + '`cwnd`' + String.raw` khởi đầu ở $1\ \text{MSS}$ và tăng theo hàm mũ (gấp đôi mỗi RTT); khi ` + '`cwnd >= ssthresh`' + String.raw` chuyển sang **Congestion Avoidance (AIMD)** tăng tuyến tính $+1\ \text{MSS}$ mỗi RTT.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt ngay bẫy số 1 ở **A**: khi xảy ra **Timeout**, CẢ **TCP Tahoe** LẪN **TCP Reno** đều hạ `cwnd = 1 MSS` và quay về Slow Start! Hai phiên bản chỉ khác nhau khi gặp **3 Duplicate ACKs**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Chính xác 3 chi phí tắc nghẽn, chuỗi cờ ECN (`IP ECN → TCP ECE → TCP CWR`), ràng buộc ' + String.raw`$\min(\text{cwnd}, \text{rwnd})$` + ' và quy luật Slow Start / AIMD.',
            '**A — SAI:** Khi xảy ra **Timeout**, **TCP Reno cũng hạ `cwnd = 1 MSS`** giống hệt TCP Tahoe (Fast Recovery chỉ áp dụng cho **3 Duplicate ACKs**).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Congestion Control & ECN',
    },
    {
      id: 'mock-csc10008-e5-q60',
      number: 60,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Tính công bằng của TCP (TCP Fairness)** và giao thức **QUIC** (Slides Eng 3-137..3-140):',
      options: [
        {
          label: 'A',
          text: String.raw`Nếu $K$ phiên TCP (có cùng $\text{RTT}$) cùng chia sẻ một liên kết cổ chai băng thông $R$, cơ chế AIMD giúp mỗi phiên hội tụ về mức băng thông công bằng $\approx R / K$; tuy nhiên nếu một ứng dụng mở $9$ kết nối TCP song song cạnh tranh với $1$ kết nối TCP khác thì ứng dụng đó sẽ chiếm tới $90\%$ băng thông.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giao thức **UDP** tự động tuân thủ nghiêm ngặt tính công bằng AIMD nên không bao giờ lấn át băng thông của các kết nối TCP chạy cùng đường truyền.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**QUIC** là giao thức **tầng Application** chạy trên nền **UDP**, gộp bắt tay vận chuyển và mã hóa **TLS** vào **1 bắt tay duy nhất (1 RTT)**, đồng thời ghép kênh nhiều luồng (*streams*) với truyền tin cậy độc lập từng luồng (loại bỏ HOL blocking) và kiểm soát tắc nghẽn dùng chung.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong **TCP Fairness**, hai kết nối TCP chia sẻ cùng đường truyền nhưng kết nối có **RTT lớn hơn** sẽ tăng `cwnd` nhanh hơn và chiếm nhiều băng thông hơn kết nối có RTT nhỏ.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Nhớ 3 yếu tố phá vỡ TCP Fairness: (1) UDP không có congestion control → chèn ép TCP; (2) Mở nhiều kết nối TCP song song; (3) Kết nối có **RTT nhỏ hơn** nhận ACK nhanh hơn nên tăng `cwnd` nhanh hơn và chiếm băng thông lớn hơn!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Chính xác cơ chế TCP Fairness theo từng kết nối TCP và kiến trúc QUIC (Slides Eng 3-137..3-140).',
            '**B — SAI:** UDP không có cơ chế kiểm soát tắc nghẽn nên có thể chèn ép băng thông của TCP.',
            '**D — SAI:** Ngược lại — kết nối có **RTT nhỏ hơn** mới tăng `cwnd` nhanh hơn và chiếm nhiều băng thông hơn.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Fairness & QUIC',
    },

    // ----------------------------- CHƯƠNG 4 (Q61–Q70) -----------------------------
    {
      id: 'mock-csc10008-e5-q61',
      number: 61,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các trường trong **Header gói tin IPv4** (`NetworkLayerEng.pdf` & `MMT.pdf` tr. 25–26):',
      options: [
        {
          label: 'A',
          text: String.raw`Trường ` + '`IHL`' + String.raw` (4 bit) đo chiều dài IPv4 Header theo đơn vị **4 bytes (word 32-bit)** (` + '`IHL = 5`' + String.raw` là $20\ \text{bytes}$ chuẩn, tối đa ` + '`IHL = 15`' + String.raw` là $60\ \text{bytes}$); khi có ` + '`Options`' + String.raw` chưa đủ bội của 32 bit phải chèn thêm bit ` + '`0`' + String.raw` vào trường **` + '`Padding`' + String.raw`**.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trường **`TTL` (8-bit)** giảm `1` tại mỗi Router; nếu `TTL = 0` trước khi tới đích thì Router hủy gói tin và gửi thông điệp báo lỗi **ICMP Time Exceeded** về nguồn nhằm ngăn vòng lặp định tuyến vô tận.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trường **`Header Checksum` (16-bit)** kiểm tra lỗi cho cả phần IP Header lẫn toàn bộ phần dữ liệu Payload, và giữ nguyên không đổi trên mọi Router dọc đường đi.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trường **`Protocol` (8-bit)** xác định giao thức tầng trên nhận dữ liệu tại máy đích (`1` = ICMP, `6` = TCP, `17` = UDP, `89` = OSPF), còn trường **`ToS`** hỗ trợ quản lý chất lượng dịch vụ (QoS) và báo hiệu tắc nghẽn ECN.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt lỗi kép ở **C**: `Header Checksum` của IPv4 **CHỈ kiểm tra phần IP Header** (không kiểm tra Payload) và **bắt buộc phải tính lại tại mỗi Router** vì `TTL` bị giảm đi `1` ở mỗi chặng!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn các trọng tâm IPv4 Header (`IHL`, `Padding`, `TTL`, `Protocol`, `ToS`) trong `chapter4-t2`.',
            '**C — SAI:** IPv4 Header Checksum chỉ bao phủ phần **IP Header** và **phải tính toán lại tại mỗi Router** do `TTL` thay đổi.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv4 Header Fields',
    },
    {
      id: 'mock-csc10008-e5-q62',
      number: 62,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy tắc **Phân mảnh (Fragmentation)** và **Lắp ghép (Reassembly)** gói tin IPv4:',
      options: [
        {
          label: 'A',
          text: 'Nếu một gói tin IPv4 bị phân mảnh tại Router R1 rồi đi qua Router R2 có MTU lớn hơn, Router R2 sẽ tự động lắp ghép các mảnh lại thành gói gốc trước khi chuyển tiếp.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Vì trường ` + '`Fragment Offset`' + String.raw` (13-bit) tính theo đơn vị **$8\ \text{bytes}$**, phần dữ liệu (payload) của **mọi mảnh trừ mảnh cuối cùng** bắt buộc là bội số của $8\ \text{bytes}$ ($P_{\max} = \lfloor (\text{MTU} - H)/8 \rfloor \times 8$), và tất cả các mảnh của cùng 1 datagram đều mang chung giá trị ` + '`Identification (ID)`' + String.raw`.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Một mảnh IPv4 có ` + '`MF = 0`' + String.raw` và ` + '`Offset > 0`' + String.raw` chắc chắn là **mảnh cuối cùng** của một datagram đã bị phân mảnh; khi 1 gói gốc (Header $H$) bị tách thành $k$ mảnh, tổng ` + '`Total Length`' + String.raw` của $k$ mảnh tăng thêm đúng $(k - 1)H\ \text{bytes}$ so với gói gốc.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Nếu cờ `DF = 1` (*Don\'t Fragment*) được bật và gói tin lớn hơn MTU đường ra, Router vẫn tiến hành phân mảnh bình thường nhưng đánh dấu cờ `MF = 0` trên mọi mảnh.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy **A** (Lắp ghép **CHỈ diễn ra duy nhất tại máy đích cuối cùng**, KHÔNG bao giờ lắp ghép ở Router trung gian!) và **D** (`DF = 1` cấm phân mảnh → Router hủy gói và trả ICMP Type 3 Code 4).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác quy tắc bội số 8 bytes của `Fragment Offset`, chung `ID`, nhận diện mảnh cuối (`MF=0, Offset>0`) và tổng kích thước tăng $(k-1)H$ do thêm $(k-1)$ IP Header mới.',
            '**A — SAI:** Reassembly chỉ thực hiện tại **máy đích cuối cùng** (vì các mảnh có thể đi theo nhiều đường khác nhau).',
            '**D — SAI:** Khi `DF = 1` và gói lớn hơn MTU, Router **cấm phân mảnh**, phải hủy gói và gửi **ICMP Type 3 Code 4** về nguồn.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv4 Fragmentation Rules',
    },
    {
      id: 'mock-csc10008-e5-q63',
      number: 63,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân lớp địa chỉ **IPv4 Classful**, dải **Private IP (RFC 1918)** và các địa chỉ đặc biệt (`IPaddress.pdf` & `chapter4-t3`):',
      options: [
        {
          label: 'A',
          text: 'Ba dải **Private IPv4** theo RFC 1918 (chỉ dùng nội bộ, không định tuyến trên Internet công cộng) gồm: `10.0.0.0/8`, `172.16.0.0/12` (`172.16.0.0 – 172.31.255.255`) và `192.168.0.0/16`.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Hai địa chỉ `172.32.10.1` và `127.0.0.1` đều thuộc dải **Private IP** hợp lệ của Lớp A và Lớp B dùng để cấp cho các máy trạm trong mạng LAN.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trong phân lớp Classful: Lớp A (`1–126`, bit đầu `0`), Lớp B (`128–191`, bit đầu `10`), Lớp C (`192–223`, bit đầu `110`), Lớp D (`224–239`, bit đầu `1110`) dành cho **Multicast** và Lớp E (`240–255`) dự phòng nghiên cứu.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Dải `127.0.0.0/8` là địa chỉ **Loopback** (`localhost`), dải `169.254.0.0/16` là **APIPA** (tự gán khi lỗi DHCP), và mỗi giao diện mạng (interface) của một Router có một địa chỉ IP riêng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt ngay bẫy kinh điển ở **B**: `172.32.10.1` nằm ngoài `172.16–172.31` nên là **Public IP**; còn `127.0.0.1` là **Loopback**, không phải Private IP cấp cho LAN!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác ranh giới Class A–E, 3 dải Private RFC 1918, Loopback `127/8` và APIPA `169.254/16`.',
            '**B — SAI:** `172.32.10.1` là **Public IP** (Private Class B dừng ở `172.31.255.255`), và `127.0.0.1` là địa chỉ **Loopback** kiểm tra ngăn xếp TCP/IP cục bộ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv4 Classful, Private & Special Ranges',
    },
    {
      id: 'mock-csc10008-e5-q64',
      number: 64,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **CIDR, Subnet Mask hợp lệ**, phép tính **Network ID / Broadcast** và các tiền tố đặc biệt (`/30, /31, /32`):',
      options: [
        {
          label: 'A',
          text: String.raw`Với địa chỉ ` + '`10.48.75.130/21`' + String.raw` (Mask ` + '`255.255.248.0`' + String.raw`, bước nhảy $8$ ở octet 3), địa chỉ đường mạng là **` + '`10.48.72.0/21`' + String.raw`**, Broadcast là **` + '`10.48.79.255`' + String.raw`** và có đúng $2^{11} - 2 = 2\,046$ host khả dụng.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Mặt nạ `255.255.200.0` là một Subnet Mask hợp lệ trong CIDR vì `200` nhỏ hơn `255`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Địa chỉ đường mạng (Network ID) của `10.48.75.130/21` là `10.48.72.130/21` vì phép AND chỉ áp dụng lên octet thứ 3 và giữ nguyên octet thứ 4.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Mạng ` + '`/30`' + String.raw` (` + '`255.255.255.252`' + String.raw`) có đúng $2$ địa chỉ host dùng cho liên kết điểm–điểm (Point-to-Point); ` + '`/31`' + String.raw` (` + '`255.255.255.254`' + String.raw`) hỗ trợ $2$ host điểm–điểm theo RFC 3021, còn ` + '`/32`' + String.raw` (` + '`255.255.255.255`' + String.raw`) định danh duy nhất $1$ host (*host route*).`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm chứng ý A: ` + '`256 - 248 = 8`' + String.raw`; bội của $8$: ` + '`64, 72, 80`' + String.raw`; vì $72 \le 75 < 80 \implies$ NetID ` + '`10.48.72.0/21`' + String.raw`, Broadcast ` + '`10.48.79.255`' + String.raw`, host $= 2^{32-21} - 2 = 2046$.`,
        'Loại **B** (`200 = 11001000`$_2$ có bit `1` không liên tiếp! 9 giá trị octet hợp lệ chỉ là `0, 128, 192, 224, 240, 248, 252, 254, 255`) và **C** (octet 4 AND với `0` bắt buộc bằng `0`!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            String.raw`**A, D — ĐÚNG:** Phép tính cho ` + '`10.48.75.130/21`' + String.raw` (bước $8$: ` + '`72..79`' + String.raw`, $2\,046$ host) và ý nghĩa ` + '`/30, /31, /32`' + String.raw` hoàn toàn chính xác.`,
            '**B — SAI:** Một octet Subnet Mask hợp lệ chỉ nhận 1 trong 9 giá trị có bit `1` liên tiếp từ trái sang phải (`0, 128, 192, 224, 240, 248, 252, 254, 255`), không có `200`.',
            '**C — SAI:** Mọi bit phần Host (gồm cả octet 4) của Network ID đều phải bằng `0` (`130 AND 0 = 0`, tránh lỗi giống typo Slide 31 `IPSubnet.pdf`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 CIDR & Subnet Mask',
    },
    {
      id: 'mock-csc10008-e5-q65',
      number: 65,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy tắc chia **VLSM**, chia mạng theo số subnet không phải lũy thừa của 2, và **Gộp tuyến (Route Aggregation / Supernetting)**:',
      options: [
        {
          label: 'A',
          text: 'Trong kỹ thuật **VLSM**, bắt buộc phải sắp xếp và cấp phát các mạng con theo thứ tự **số host giảm dần (mạng lớn nhất chia trước)** để mọi địa chỉ Network ID đều chia hết cho Block Size tương ứng và không bị chồng lấn.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Khi cần chia đều một mạng ` + '`/24`' + String.raw` thành **$5$ subnet** bằng nhau, vì $2^2 = 4 < 5 \le 2^3 = 8$ nên phải mượn $n = 3$ bit (tạo $8$ subnet ` + '`/27`' + String.raw`, dùng $5$ và dự phòng $3$, mỗi subnet có $30$ host khả dụng).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**Route Aggregation (Supernetting)** gộp nhiều tiền tố con liên tiếp thành một tuyến cha duy nhất (ví dụ gộp 8 khối `/23` thành 1 khối `/20`, hoặc 4 khối `/24` thành 1 khối `/22`) nhằm thu gọn kích thước bảng định tuyến Internet.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Bốn mạng `/24` liên tiếp `195.20.18.0/24`, `195.20.19.0/24`, `195.20.20.0/24` và `195.20.21.0/24` có thể gộp chính xác thành một tuyến duy nhất `195.20.18.0/22` mà không bao trùm thêm mạng nào khác.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy căn lề siêu hay ở **D**: một khối `/22` có bước nhảy ở octet 3 là `4`, nên địa chỉ bắt đầu PHẢI chia hết cho `4` (`16, 20, 24...`)! Số `18` (`00010010`) không chia hết cho `4` nên `195.20.18.0/22` là bất hợp lệ (`18..19` thuộc `16.0/22`, còn `20..21` thuộc `20.0/22`!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Phản ánh chính xác quy tắc căn lề VLSM, làm tròn lũy thừa 2 (`exercise.pdf` tr. 3) và mục đích của Route Aggregation.',
            '**D — SAI:** Khối `/22` yêu cầu octet 3 bắt đầu tại bội số của `4` (`16` hoặc `20`); `18` không chia hết cho `4` (4 khối `18..21` nằm vắt ngang hai block `/22` khác nhau là `16..19` và `20..23`!).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 VLSM Alignment & Supernetting',
    },
    {
      id: 'mock-csc10008-e5-q66',
      number: 66,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về kiểm tra **2 địa chỉ IP cùng Subnet**, cấu hình **Bảng định tuyến tĩnh** (`MMT.pdf` tr. 25) và **phân loại giao thức định tuyến** (`Tong_hop` Phần 10.2):',
      options: [
        {
          label: 'A',
          text: 'Hai máy trạm `10.48.35.200/22` và `10.48.36.5/22` thuộc **cùng một Subnet** nên có thể liên lạc trực tiếp với nhau qua Switch L2 mà không cần đi qua Router.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Trong bảng định tuyến tĩnh của Router `R1` (nối với Router `R2` qua liên kết trung gian), **`Out Interface`** là địa chỉ/cổng đi ra của **chính `R1`**, còn **`Next Hop`** là địa chỉ IP cổng nhận của **Router hàng xóm `R2`** nằm cùng subnet kết nối trực tiếp.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong phân loại giao thức định tuyến động: **BGP** là giao thức định tuyến nội vùng (Interior / IGP) chạy trong một doanh nghiệp, còn **RIP** và **OSPF** là các giao thức định tuyến liên vùng (Exterior / EGP) chạy giữa các ISP.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong phân loại giao thức định tuyến động: **RIP** (Distance Vector), **OSPF** (Link State) và **EIGRP** (Advanced Distance Vector) thuộc nhóm **Interior (IGP)**, còn **BGP** (Path Vector) là giao thức **Exterior (EGP)** định tuyến giữa các Hệ thống tự trị (AS).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra ý A: `/22` có bước nhảy `4` ở octet 3 (`32..35`, `36..39`), nên `35.200` thuộc `10.48.32.0/22` còn `36.5` thuộc `10.48.36.0/22` → **KHÁC SUBNET**!',
        'Kiểm tra ý B (định tuyến tĩnh `MMT.pdf` tr. 25) và phân loại IGP vs EGP ở ý C vs D.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Chính xác phân biệt `Out Interface` vs `Next Hop` (`MMT.pdf` tr. 25) và phân loại giao thức định tuyến IGP (`RIP, OSPF, EIGRP`) vs EGP (`BGP`) trong `Tong_hop` Phần 10.2.',
            '**A — SAI:** `10.48.35.200/22` nằm trong mạng `10.48.32.0/22` (`32–35`), còn `10.48.36.5/22` nằm trong mạng `10.48.36.0/22` (`36–39`) — hai máy khác subnet!',
            '**C — SAI:** Đảo ngược hoàn toàn giữa Interior (IGP: RIP/OSPF/EIGRP) và Exterior (EGP: BGP).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-review-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 Same-Subnet, Static Route & IGP/EGP',
    },
    {
      id: 'mock-csc10008-e5-q67',
      number: 67,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế **NAT / NAPT**, **Port Forwarding** và tranh luận kiến trúc Internet (`NetworkLayer.pdf` p.33–35):',
      options: [
        {
          label: 'A',
          text: String.raw`Nhờ sử dụng trường số hiệu cổng 16-bit (**PAT / NAPT**), một địa chỉ Public IPv4 duy nhất tại Router biên có thể hỗ trợ đồng thời hơn $60\,000$ kết nối ra Internet từ nhiều thiết bị Private IP trong mạng LAN.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Port Forwarding (Static NAT)** cho phép cấu hình ánh xạ cố định một cổng trên địa chỉ WAN vào đúng `(LAN IP, Port)` của máy chủ bên trong mạng nội bộ, giúp máy ngoài Internet chủ động kết nối vào server đứng sau NAT (*NAT Traversal*).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'NAT Router thực hiện chức năng lưu bộ nhớ đệm các đối tượng Web (`Web Cache`) ở Tầng 7 giống hệt Transparent Proxy Server.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'NAT giúp tiết kiệm IPv4, đổi ISP không phải đổi IP nội bộ và tăng bảo mật bằng cách che giấu máy LAN; tuy nhiên NAT gây tranh cãi vì Router (tầng 3) lại can thiệp sửa đổi trường **Port ở tầng 4**, vi phạm nguyên lý **End-to-End**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy ở **C**: NAT hoạt động tại Router biên (Layer 3/4) chỉ để dịch địa chỉ IP/Port, **KHÔNG có chức năng lưu Web Cache** như Proxy Server!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chính xác cơ chế PAT/NAPT (>60,000 kết nối), Port Forwarding và tranh luận End-to-End của NAT (`chapter4-t4`).',
            '**C — SAI:** Lưu Web Cache ở Layer 7 là chức năng của **Proxy Server**, không phải NAT.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 NAT/NAPT & Port Forwarding',
    },
    {
      id: 'mock-csc10008-e5-q68',
      number: 68,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao thức báo lỗi & chẩn đoán **ICMP** (`NetworkLayerEng.pdf` p.20 & `MMT.pdf` tr. 26–28):',
      options: [
        {
          label: 'A',
          text: 'ICMP thuộc **Tầng Mạng (Layer 3)** (đóng gói trong payload của IP với `Protocol = 1`); lệnh `ping` dùng **Type 8** (*Echo Request*) và **Type 0** (*Echo Reply*), còn `traceroute` kết hợp **Type 11 Code 0** (*TTL Expired*) từ các Router trung gian và **Type 3 Code 3** (*Port Unreachable*) khi tới máy đích.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Để đảm bảo không bỏ sót bất kỳ lỗi nào trên mạng, Router luôn gửi thông điệp báo lỗi ICMP khi gặp lỗi trên gói **Broadcast**, gói **Multicast** và tất cả các mảnh phân mảnh `Offset > 0`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Nhằm ngăn bão gói tin lỗi, chuẩn ICMP quy định **3 trường hợp KHÔNG gửi thông điệp báo lỗi ICMP**: (1) bản thân gói lỗi là thông điệp báo lỗi ICMP, (2) gói tin có đích là Broadcast/Multicast, và (3) các mảnh phân mảnh không phải mảnh đầu tiên (`Fragment Offset > 0`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'ICMP hoạt động ở Tầng Giao vận (Layer 4) ngang hàng với TCP/UDP và tự đảm bảo truyền tin cậy có bắt tay 3 bước.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra nhanh 2 cặp đối lập: **ICMP = Layer 3 (`Protocol = 1`)** (loại D) và **3 ngoại lệ KHÔNG gửi lỗi ICMP** (C đúng, B sai hoàn toàn!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Chính xác tầng hoạt động của ICMP, các mã Type/Code dùng trong `ping` / `traceroute` và 3 ngoại lệ cấm gửi lỗi ICMP (`MMT.pdf` tr. 27–28).',
            '**B — SAI:** Ngược hoàn toàn với 3 ngoại lệ chống bão gói lỗi ICMP.',
            '**D — SAI:** ICMP thuộc Tầng 3 (Network), không phải Tầng 4 và không có bắt tay 3 bước.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 ICMP Codes & 3 Exceptions',
    },
    {
      id: 'mock-csc10008-e5-q69',
      number: 69,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh kiến trúc và cấu trúc Header của **IPv6** so với **IPv4** (`NetworkLayer.pdf` p.35–36):',
      options: [
        {
          label: 'A',
          text: 'IPv6 giữ lại trường **Header Checksum** và cho phép các **Router trung gian phân mảnh** gói tin nhanh hơn IPv4 nhờ mở rộng Header lên `60 bytes`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Địa chỉ IPv6 dài **128 bit** (8 nhóm × 16 bit viết dạng thập lục phân, chuẩn chia gồm **64 bit Network Prefix** và **64 bit Interface ID**) và **loại bỏ hoàn toàn địa chỉ Broadcast** (thay bằng Multicast và Anycast).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Header cơ bản của IPv6 có kích thước **cố định `40 bytes`**, loại bỏ `Header Checksum` để giảm tải cho Router, thay trường `TTL` bằng **`Hop Limit` (8-bit)** và chuyển các tùy chọn sang chuỗi *Extension Headers* liên kết qua trường **`Next Header`**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong IPv6, các Router trung gian **KHÔNG phân mảnh** gói tin; nếu gói vượt quá MTU đường ra, Router hủy gói và gửi phản hồi **`ICMPv6 Packet Too Big`** để máy nguồn tự điều chỉnh kích thước (*Path MTU Discovery*).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Nhớ 3 lược bỏ kinh điển của IPv6 Header (`40 bytes` cố định): (1) KHÔNG Checksum, (2) KHÔNG phân mảnh tại Router, (3) KHÔNG trường Options cố định (và bỏ Broadcast!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Phản ánh chính xác toàn bộ đặc trưng cốt lõi của IPv6 (`chapter4-t4`).',
            '**A — SAI:** IPv6 có Header cố định `40 bytes`, **loại bỏ** Header Checksum và **cấm** Router trung gian phân mảnh.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv6 Header & Design',
    },
    {
      id: 'mock-csc10008-e5-q70',
      number: 70,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân loại địa chỉ **IPv6**, quy tắc rút gọn và kỹ thuật chuyển đổi **IPv6 Tunneling** (`IPaddress.pdf` & `NetworkLayer.pdf` p.36–38):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ IPv6 rút gọn `2001:db8::1a::2b` là biểu diễn hoàn toàn hợp lệ vì mỗi dấu `::` có thể đại diện cho số lượng nhóm `0000` tùy ý.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khi một gói IPv6 đi qua đường hầm (**Tunneling**) giữa hai Router song ngăn xếp `B` và `E` xuyên qua mạng lõi IPv4 (`B — C — D — E`), các Router lõi IPv4 (`C, D`) phải dịch lại toàn bộ địa chỉ nguồn/đích IPv6 bên trong thành địa chỉ IPv4 mới.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Các dải tiền tố địa chỉ IPv6 chuẩn gồm: **Global Unicast** (`2000::/3`), **Link-Local** (`fe80::/10`), **Unique Local** (`fc00::/7`, tương đương Private IPv4), **Multicast** (`ff00::/8`) và **Loopback** (`::1`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong kỹ thuật **IPv6 Tunneling** qua mạng lõi IPv4 (`A[IPv6] — B[IPv6/v4] — C[IPv4] — D[IPv4] — E[IPv6/v4] — F[IPv6]`), Router `B` bọc trọn gói IPv6 `(Src: A, Dst: F)` làm **Payload** bên trong gói IPv4 `(Src: B, Dst: E)`, và Router `E` gỡ bỏ IPv4 Header ngoài để chuyển tiếp nguyên vẹn gói IPv6 tới `F`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Loại **A** (vi phạm quy tắc `::` chỉ được xuất hiện **tối đa 1 lần**!) và **B** (Tunneling đóng gói *"packet within a packet"*, giữ nguyên datagram IPv6 ở trong phần Payload chứ không dịch địa chỉ bên trong!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: C, D',
          items: [
            '**C, D — ĐÚNG:** Chính xác bảng tiền tố địa chỉ IPv6 (`IPaddress.pdf`) và cơ chế đóng gói gói IPv6 bên trong gói IPv4 của Tunneling (`NetworkLayer.pdf` p.36–38).',
            '**A — SAI:** Dùng dấu `::` hai lần gây nhập nhằng độ dài chuỗi `0000` nên hoàn toàn bất hợp lệ.',
            '**B — SAI:** Các Router lõi IPv4 (`C, D`) chỉ thấy và định tuyến theo Header IPv4 ngoài cùng `(Src: B, Dst: E)`, không hề đụng vào gói IPv6 nằm trong Payload.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv6 Prefixes & Tunneling',
    },

    // ----------------------------- CHƯƠNG 5 (Q71–Q80) -----------------------------
    {
      id: 'mock-csc10008-e5-q71',
      number: 71,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về mục tiêu, hai lớp con (**LLC & MAC**), nơi cài đặt và dịch vụ của **Tầng Liên kết dữ liệu (Data Link Layer)**:',
      options: [
        {
          label: 'A',
          text: 'Tầng Liên kết dữ liệu gồm 2 lớp con là **LLC** (*Logical Link Control* — điều khiển liên kết, kiểm lỗi) và **MAC** (*Media Access Control* — điều khiển truy cập môi trường truyền & địa chỉ phần cứng), truyền dữ liệu giữa hai nút kề nhau (*hop-by-hop*).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Tầng Liên kết dữ liệu được cài đặt chủ yếu bằng **phần cứng trên Card mạng (NIC / Adapter)** (chip controller đảm nhiệm framing, MAC, kiểm lỗi CRC), kết hợp phần mềm driver chạy trên CPU host.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Dịch vụ **truyền tin cậy tầng 2 (Reliable Delivery)** rất hay dùng trên mạng không dây **Wi-Fi (802.11)** do tỷ lệ lỗi bit cao, còn trên Ethernet có dây/cáp quang ít dùng (để TCP ở tầng 4 đảm nhận); Ethernet nối qua Switch hiện đại chạy **Full-duplex** nên không xảy ra đụng độ.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Vì tầng Liên kết dữ liệu đã có kiểm tra lỗi CRC cực mạnh trên từng liên kết nên tầng Giao vận (TCP/UDP) không còn cần trường Checksum nữa.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở **D**: CRC chỉ bảo vệ từng chặng liên kết (*link-by-link*); bit vẫn có thể lỗi bên trong RAM/bus của Router nên tầng 4 vẫn giữ Checksum theo nguyên lý **end-to-end**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp chính xác `chapter5-t1` về 2 sublayers LLC/MAC, cài đặt phần cứng trên NIC và lý do Wi-Fi dùng L2 reliable delivery.',
            '**D — SAI:** Theo nguyên lý *end-to-end*, tầng Transport vẫn cần Checksum đầu–cuối vì lỗi vẫn có thể phát sinh trong bộ nhớ/xử lý bên trong Router.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Data Link Services & NIC',
    },
    {
      id: 'mock-csc10008-e5-q72',
      number: 72,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét bảng dữ liệu nhận được dùng kiểm tra chẵn lẻ 2 chiều (**2D Even Parity**, có đúng 1 bit dữ liệu bị đảo) dưới đây cùng lý thuyết so sánh các kỹ thuật **1D Parity, 2D Parity, Checksum và CRC**:',
      promptTable: {
        headers: ['Hàng / Cột', 'Cột 1', 'Cột 2', 'Cột 3', 'Cột 4', 'Parity Hàng (Even)'],
        rows: [
          ['Hàng 1', '`1`', '`0`', '`1`', '`1`', '`1`'],
          ['Hàng 2', '`0`', '`1`', '`1`', '`0`', '`0`'],
          ['Hàng 3', '`1`', '`0`', '`0`', '`1`', '`1`'],
          ['Parity Cột (Even)', '`0`', '`0`', '`0`', '`0`', '`0`'],
        ],
      },
      options: [
        {
          label: 'A',
          text: 'Trong bảng 2D Even Parity trên, bit bị lỗi nằm tại **(Hàng 2, Cột 3)** và giá trị đúng ban đầu của nó là `0`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Trong bảng 2D Even Parity trên, **Hàng 3** (`3` bit `1`, lẻ) và **Cột 2** (`1` bit `1`, lẻ) cùng vi phạm Even Parity ' + String.raw`$\implies$` + ' bit lỗi nằm ở **(Hàng 3, Cột 2)** và giá trị gốc đúng là **`1`**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Kiểm tra chẵn lẻ 1 chiều (**1D Parity**) phát hiện được mọi lỗi có số bit lỗi là chẵn (`2, 4, 6...`), còn **CRC-32** trong Ethernet chuẩn có khả năng tự sửa mọi lỗi cụm dưới `32` bit mà không cần hủy frame.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`**CRC** dùng đa thức sinh bậc $r$ (chuỗi $G$ dài $r + 1$ bit) phát hiện được mọi lỗi cụm (*burst error*) dài $< r + 1$ bit (tức $\le r$ bit); bên nhận chia khung nhận trực tiếp cho $G$ (không thêm $r$ bit ` + '`0`' + String.raw`) và hủy khung nếu số dư khác $0$.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đếm số bit `1` (kể cả bit parity!) trên từng hàng: H1=`4`(chẵn), H2=`2`(chẵn), **H3=`3`(LẺ!)**; trên từng cột: C1=`2`, **C2=`1`(LẺ!)**, C3=`2`, C4=`2` → giao điểm **(Hàng 3, Cột 2)** đang là `0`, sửa thành `1`!',
        'Kiểm tra **C** sai 2 ý: 1D Parity chỉ phát hiện số **lẻ** bit lỗi (`1, 3, 5...`), còn CRC là mã **chỉ phát hiện lỗi** (không tự sửa!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B — ĐÚNG:** Hàng 3 (`1, 0, 0, 1 | 1` = 3 số `1`) và Cột 2 (`0, 1, 0 | 0` = 1 số `1`) cùng lẻ → bit lỗi tại **(Hàng 3, Cột 2)** cần đảo từ `0` thành `1`.',
            String.raw`**D — ĐÚNG:** Khớp hoàn toàn tính chất phát hiện lỗi cụm $\le r$ bit và quy trình kiểm tra phía nhận của CRC (` + '`chapter5-t1`' + String.raw`).`,
            '**A, C — SAI:** Sai tọa độ lỗi bảng 2D Parity; 1D Parity chỉ phát hiện số **lẻ** bit lỗi và CRC không tự sửa lỗi.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.5 2D Parity & CRC Properties',
    },
    {
      id: 'mock-csc10008-e5-q73',
      number: 73,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về công thức ràng buộc **Mã Hamming ($2^p \ge d + p + 1$)** và **Khoảng cách Hamming tối thiểu ($d_{\min} \ge s + 1$, $d_{\min} \ge 2t + 1$)**:`,
      options: [
        {
          label: 'A',
          text: String.raw`Để truyền $d = 11$ bit dữ liệu bằng mã Hamming sửa lỗi $1$ bit, số bit parity tối thiểu là $p = 4$ (thỏa dấu bằng $2^4 = 16 \ge 11 + 4 + 1 = 16$, từ mã $M = 15$ bit); còn với $d = 12$ bit dữ liệu phải tăng lên $p = 5$ bit parity.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Một bộ mã có khoảng cách Hamming tối thiểu $d_{\min} = 4$ có thể phát hiện tối đa $4$ lỗi bit và tự sửa tối đa $2$ lỗi bit.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`Để phát hiện tối đa $s$ lỗi cần $d_{\min} \ge s + 1$ (tức phát hiện được $d_{\min} - 1$ lỗi) và để tự sửa tối đa $t$ lỗi cần $d_{\min} \ge 2t + 1$ (tức sửa được $\lfloor (d_{\min} - 1)/2 \rfloor$ lỗi); do đó $d_{\min} = 5$ phát hiện được $4$ lỗi và sửa được $2$ lỗi.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Trong mã Hamming (đánh số $1 \dots M$ từ trái sang phải, đặt bit parity tại các vị trí lũy thừa $2^k$: $1, 2, 4, 8, \dots$), nếu phía nhận tính ra chỉ có **duy nhất một nhóm parity $p_4$ báo lỗi** ($\text{pos} = 4$) thì lỗi nằm ở **chính bit parity $p_4$**, còn toàn bộ bit dữ liệu vẫn nguyên vẹn.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra bẫy ở **B**: với $d_{\min} = 4$, phát hiện tối đa $d_{\min} - 1 = 3$ lỗi và sửa tối đa $\lfloor (4-1)/2 \rfloor = 1$ lỗi (không phải 4 và 2!).`,
        String.raw`Kiểm tra **A** ($d=11 \to p=4$; $d=12 \to 2^4 = 16 < 12+4+1=17 \implies p=5$), **C** ($d_{\min}=5 \to$ phát hiện 4, sửa 2) và **D** (1 parity sai $\implies$ lỗi tại chính bit parity đó!).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** Khớp hoàn toàn ` + '`HammingCode.pdf`' + String.raw` và hai bất đẳng thức khoảng cách Hamming $d_{\min} \ge s + 1$, $d_{\min} \ge 2t + 1$.`,
            String.raw`**B — SAI:** Với $d_{\min} = 4$, chỉ phát hiện tối đa $4 - 1 = 3$ lỗi và sửa tối đa $\lfloor 3/2 \rfloor = 1$ lỗi.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Hamming Bounds & d_min',
    },
    {
      id: 'mock-csc10008-e5-q74',
      number: 74,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về mã hóa/giải mã **Hamming(12,8)** (đánh số $1 \dots 12$ từ trái sang phải, quy tắc "lấy $k$, bỏ $k$") và quy ước **Even Parity vs Odd Parity** trong ` + '`HammingCode.pdf`' + ':',
      options: [
        {
          label: 'A',
          text: String.raw`Với dữ liệu $8$ bit ` + '`1010 1110`' + String.raw` (xếp vào các vị trí ` + '`3, 5, 6, 7, 9, 10, 11, 12`' + String.raw`) theo **Even Parity**, bộ 4 bit kiểm tra là $(p_1, p_2, p_4, p_8) = (1, 0, 1, 1)$ và từ mã $12$ bit gửi đi là **` + '`1011 0101 1110`' + String.raw`**.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Nếu từ mã ` + '`1011 0101 1110`' + String.raw` (Even Parity) bị đảo 1 bit trên đường truyền và bên nhận thu được ` + '`1011 0101 1100`' + String.raw`, các nhóm parity báo lỗi sẽ là $p_1, p_2, p_8 \implies \text{pos} = 1 + 2 + 8 = 11$, đảo bit 11 khôi phục đúng dữ liệu ` + '`1010 1110`' + '.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong `HammingCode.pdf`, vị trí `12` (`d12`) chỉ thuộc duy nhất nhóm kiểm tra của `p8` và không thuộc nhóm kiểm tra của `p4`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Toàn bộ tài liệu `HammingCode.pdf` (cả Cách 1 Slides 9–14 lẫn Cách 2 Slides 15–24) chỉ dùng duy nhất quy ước Even Parity và không bao giờ xuất hiện ví dụ Odd Parity.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra nhanh dữ liệu `1010 1110` (`d3=1, d5=0, d6=1, d7=0, d9=1, d10=1, d11=1, d12=0`): `p1`(3,5,7,9,11)=`1,0,0,1,1`→3 lẻ→`1`; `p2`(3,6,7,10,11)=`1,1,0,1,1`→4 chẵn→`0`; `p4`(5,6,7,12)=`0,1,0,0`→1 lẻ→`1`; `p8`(9,10,11,12)=`1,1,1,0`→3 lẻ→`1`!',
        String.raw`Kiểm tra bẫy **C** ($12 = 8 + 4 = (1100)_2 \implies d_{12}$ thuộc **CẢ $p_4$ lẫn $p_8$**!) và **D** (Cách 1 Slides 9–14 trong ` + '`HammingCode.pdf`' + String.raw` dùng **Odd Parity**!).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Mã hóa Even Parity của `1010 1110` cho `(p1,p2,p4,p8) = (1,0,1,1)` → từ mã `1011 0101 1110`; khi bit 11 đảo thành `0` (`1011 0101 1100`), 3 nhóm `p1, p2, p8` cùng lẻ → `pos = 1 + 2 + 8 = 11` sửa đúng hoàn toàn!',
            String.raw`**C — SAI:** Theo quy tắc lấy $4$ bỏ $4$ (hoặc $12 = (1100)_2 = 8 + 4$), vị trí ` + '`12`' + String.raw` thuộc **cả $p_4$ lẫn $p_8$**.`,
            '**D — SAI:** Trong `HammingCode.pdf`, Cách 1 (Slides 9–14, ví dụ `1011001`) dùng **Odd Parity**, còn Cách 2 (Slides 15–24) dùng **Even Parity**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Hamming(12,8) & Even/Odd Parity',
    },
    {
      id: 'mock-csc10008-e5-q75',
      number: 75,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh 3 nhóm giao thức **Đa truy cập (Multiple Access — MAC)**: Phân chia kênh (**TDMA/FDMA/CDMA**), Truy cập ngẫu nhiên (**ALOHA/CSMA**) và Luân phiên (**Polling/Token Passing**):',
      options: [
        {
          label: 'A',
          text: String.raw`Nhóm **Phân chia kênh (TDMA/FDMA)** không bao giờ gây đụng độ và công bằng khi tải nặng, nhưng kém hiệu quả khi tải nhẹ vì một nút đang hoạt động chỉ dùng tối đa tốc độ $R/N$ ngay cả khi $N-1$ nút kia đang rỗi.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Trong **CDMA**, bit ` + '`0`' + String.raw` được mã hóa thành mức $-1$ (KHÔNG phải $0$) và bit ` + '`1`' + String.raw` thành $+1$, nhân với chuỗi chip trực giao riêng để nhiều trạm phát đồng thời trên cùng phổ tần mà bên nhận vẫn tách chính xác từng trạm.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Hai giao thức nhóm Luân phiên (**Polling** và **Token Passing**) không có điểm lỗi đơn (single point of failure) và luôn đạt độ trễ thấp hơn CSMA khi mạng có tải rất nhẹ.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Polling** có nhược điểm là chi phí thăm dò (*polling overhead*), độ trễ chờ lượt và phụ thuộc nút chủ **Master**; **Token Passing** hỗ trợ thiết lập độ ưu tiên và phù hợp tải nặng nhưng mất thẻ bài hoặc hỏng 1 nút có thể làm tê liệt toàn vòng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt lỗi kép ở **C**: cả Polling (Master hỏng) và Token Passing (mất token/hỏng 1 nút) ĐỀU có **single point of failure** và **chậm hơn CSMA khi tải nhẹ** do phải chờ lượt/thẻ bài!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Phản ánh chính xác ưu/nhược điểm 3 họ giao thức MAC và nguyên lý mã hóa lưỡng cực (`-1 / +1`) của CDMA (`chapter5-t3`).',
            '**C — SAI:** Cả Polling và Token Passing đều tồn tại **single point of failure** và có độ trễ lớn hơn CSMA khi tải nhẹ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.5 MAC Families & CDMA',
    },
    {
      id: 'mock-csc10008-e5-q76',
      number: 76,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Pure ALOHA**, **Slotted ALOHA**, **CSMA** và **CSMA/CD** (Ethernet IEEE 802.3 half-duplex):',
      options: [
        {
          label: 'A',
          text: String.raw`Hiệu suất cực đại của **Pure ALOHA** là $1/e \approx 37\%$, cao gấp đôi **Slotted ALOHA** ($1/(2e) \approx 18\%$) vì các nút không phải chờ đến đầu khe thời gian.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Giao thức **CSMA** (*Listen before talk*) triệt tiêu hoàn toàn $100\%$ khả năng xảy ra đụng độ miễn là mọi trạm đều lắng nghe kênh rỗi trước khi phát.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`Trong **CSMA**, đụng độ vẫn xảy ra do **độ trễ lan truyền $d_{\text{prop}} > 0$** (hai trạm xa nhau cùng cảm nhận kênh rỗi trước khi tín hiệu của trạm kia kịp truyền tới); **Slotted ALOHA** đạt hiệu suất cực đại $1/e \approx 37\%$, gấp đôi **Pure ALOHA** ($1/(2e) \approx 18\%$).`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Trong **CSMA/CD** (14 bước chuẩn ` + '`Datalinklayer.pdf`' + String.raw` Slide 66), khi phát hiện đụng độ, NIC lập tức dừng truyền sớm, phát **Jam signal (48 bit)**, tăng biến đếm đụng độ (hủy truyền sau $16$ lần) và chờ theo **Binary Exponential Backoff** với $K \in \{0, \dots, 2^{\min(n, 10)} - 1\}$.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt ngay 2 bẫy kinh điển: **A** đảo ngược hiệu suất Slotted (`37%`) vs Pure (`18%`); **B** quên tác động của độ trễ lan truyền ' + String.raw`$d_{\text{prop}} > 0$` + ' khiến CSMA vẫn có thể đụng độ!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: C, D',
          items: [
            '**C, D — ĐÚNG:** Chính xác nguyên nhân đụng độ trong CSMA (' + String.raw`$d_{\text{prop}} > 0$` + '), tỉ lệ hiệu suất Slotted/Pure ALOHA (`37%` vs `18%`) và quy trình CSMA/CD 14 bước.',
            String.raw`**A — SAI:** Đảo ngược hiệu suất của Slotted ALOHA ($1/e \approx 37\%$) và Pure ALOHA ($1/(2e) \approx 18\%$).`,
            String.raw`**B — SAI:** CSMA không triệt tiêu hoàn toàn đụng độ vì tồn tại độ trễ lan truyền $d_{\text{prop}} > 0$.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.5 ALOHA & CSMA/CD',
    },
    {
      id: 'mock-csc10008-e5-q77',
      number: 77,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về **CSMA/CA trên Wi-Fi (IEEE 802.11)** và công thức hiệu suất **CSMA/CD** ($E = \frac{1}{1 + 5\,d_{\text{prop}}/d_{\text{trans}}}$):`,
      options: [
        {
          label: 'A',
          text: 'Mạng không dây **Wi-Fi (802.11)** dùng **CSMA/CA** thay vì CSMA/CD vì công suất tín hiệu phát tại ăng-ten mạnh gấp hàng nghìn lần tín hiệu thu nên rất khó vừa phát vừa phát hiện đụng độ, đồng thời tồn tại **bài toán nút ẩn (Hidden Terminal Problem)**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong cơ chế **RTS/CTS** của Wi-Fi, bên gửi truyền trọn vẹn khung dữ liệu trước rồi Access Point mới gửi `CTS` để xác nhận tránh đụng độ.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Để tránh đụng độ và xử lý nút ẩn trong **CSMA/CA**, Wi-Fi kết hợp cảm nhận kênh (DIFS + backoff), khung xác nhận **ACK tầng 2** và tùy chọn bắt tay **`RTS → CTS`** (AP/bên nhận phát `CTS` **trước** khi bên gửi truyền dữ liệu để các trạm ẩn tạm im lặng).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Trên một mạng LAN chạy CSMA/CD có thời gian lan truyền tối đa $d_{\text{prop}} = 12\ \mu\text{s}$ và thời gian phát khung $d_{\text{trans}} = 40\ \mu\text{s}$, hiệu suất xấp xỉ đạt $E_{\text{CSMA/CD}} = \frac{1}{1 + 5(12/40)} = 40\%$.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm chứng số học ý D: $5 \times (12/40) = 5 \times 0.3 = 1.5 \implies E = \frac{1}{1 + 1.5} = \frac{1}{2.5} = 0.4 = 40\%$!`,
        'Kiểm tra ý B vs C: theo hiệu đính kỹ thuật `review-t3`, `RTS → CTS` phải diễn ra **TRƯỚC** khi truyền khung dữ liệu (loại B!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** Chính xác lý do Wi-Fi dùng CSMA/CA, thứ tự ` + '`RTS → CTS → Data → ACK`' + String.raw` và phép tính hiệu suất $E = \frac{1}{1 + 1.5} = 40\%$.`,
            '**B — SAI:** Khung `CTS` (*Clear to Send*) phải được gửi **trước** khi bên gửi truyền dữ liệu để đặt chỗ kênh truyền và báo các nút ẩn tạm im lặng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Wi-Fi CSMA/CA & CSMA/CD Efficiency',
    },
    {
      id: 'mock-csc10008-e5-q78',
      number: 78,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Địa chỉ MAC (48-bit) vs Địa chỉ IP (32-bit)** và hoạt động của giao thức **ARP** (`Datalinklayer.pdf` Slide 63):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ **MAC (48-bit = 6 bytes)** có cấu trúc **phẳng (flat)** và **di động (portable)** (24 bit đầu là mã nhà sản xuất **OUI** do IEEE cấp, 24 bit sau do hãng NIC gán), còn địa chỉ **IPv4 (32-bit)** có cấu trúc **phân cấp (hierarchical)** và thay đổi khi thiết bị chuyển sang subnet khác.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giao thức **ARP** phân giải **IP đã biết → MAC chưa biết** trong cùng subnet nhờ bảng **ARP Table** `<IP, MAC, TTL>` lưu trong RAM; gói **`ARP Request`** gửi dạng **Broadcast** (`FF-FF-FF-FF-FF-FF`), còn gói **`ARP Reply`** gửi dạng **Unicast** trực tiếp về máy hỏi.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi `Host A` gửi gói tin tới `Host B` ở **subnet khác**, gói `ARP Request` của `Host A` sẽ đi xuyên qua các Router trung gian tới tận `Host B` để lấy trực tiếp địa chỉ MAC của `Host B`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Địa chỉ Broadcast của tầng Liên kết dữ liệu là `255.255.255.255`, còn địa chỉ MAC thay đổi theo từng nút mỗi khi khung đi qua một **Switch Layer 2**.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Loại **C** (Router chặn gói Broadcast ARP tầng 2 — khi khác subnet, Host A chỉ gửi ARP hỏi MAC của **Default Gateway**!) và **D** (Broadcast MAC là `FF-FF-FF-FF-FF-FF`, và khung đi qua **Switch L2** giữ nguyên cả MAC lẫn IP!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Chính xác so sánh MAC vs IP và cơ chế ARP Caching / Request Broadcast / Reply Unicast (`chapter5-t4`).',
            '**C — SAI:** ARP chỉ hoạt động trong cùng 1 mạng LAN (Router chặn broadcast tầng 2); khi gửi khác subnet, máy gửi dùng ARP lấy MAC của **Default Gateway**.',
            '**D — SAI:** Broadcast MAC là `FF-FF-FF-FF-FF-FF`, và Switch L2 không thay đổi địa chỉ MAC nguồn/đích (chỉ **Router** mới đóng khung với cặp MAC mới!).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 MAC vs IP & ARP',
    },
    {
      id: 'mock-csc10008-e5-q79',
      number: 79,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **Khung Ethernet (IEEE 802.3)**, bảng mã **EtherType** và các **chuẩn Ethernet** (`Datalinklayer.pdf` Slides 67–73):',
      options: [
        {
          label: 'A',
          text: 'Trong khung Ethernet chuẩn, địa chỉ **`Source MAC` (6B)** luôn đứng **trước** **`Destination MAC` (6B)** giống thứ tự `Src IP → Dst IP` của gói IPv4; và nếu Data nhỏ hơn `46 bytes` thì khung bị hủy bỏ ngay tại máy gửi.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Trường **`Destination MAC` (6B)** đứng **trước** **`Source MAC` (6B)** ngay sau `8 bytes` Preamble (`7B 10101010 + 1B SOF 10101011`) để Switch chế độ **Cut-through** chỉ cần đọc `14 bytes` đầu là xác định được cổng ra ngay lập tức.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong bảng mã **EtherType** (`2 bytes`): `0x0800` là **IPv4**, `0x0806` là **ARP**, `0x8100` là **IEEE 802.1Q VLAN** và `0x86DD` là **IPv6**; phần `Data + Pad` dài `46–1500 bytes` giúp khung (không tính Preamble) đạt chuẩn `64–1518 bytes` kèm `4 bytes` **CRC-32**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Về cự ly và cáp chuẩn Ethernet (`Slides 70–73`): `10BASE5` (`500 m`, đồng trục dày), `10BASE2` (`185 m`, đồng trục mỏng), `100BASE-TX` & `1000BASE-T` (`100 m`, UTP), `1000BASE-CX` (`25 m`, STP) và `1000BASE-LX` (`5000 m`, cáp quang).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy kinh điển (`MMT.pdf` tr. 33) ở **A**: riêng tầng Data Link đặt **`Dst MAC` TRƯỚC `Src MAC`** (trái với Transport/Network!), và nếu Data `< 46 B` thì NIC chèn **Pad** cho đủ `46 B` (tổng khung min `64 B`) chứ không hủy!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Chính xác cấu trúc Ethernet Frame, thứ tự `Dst MAC → Src MAC`, bảng EtherType (`0x0800, 0x0806, 0x8100, 0x86DD`), kích thước `64–1518 B` và chuẩn cự ly Ethernet Slides 70–73.',
            '**A — SAI:** Ethernet đặt `Dst MAC` trước `Src MAC`, và dữ liệu `< 46 B` được chèn thêm `Pad` để đạt kích thước tối thiểu `64 B`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Ethernet Frame, EtherType & Standards',
    },
    {
      id: 'mock-csc10008-e5-q80',
      number: 80,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế tự học & chuyển tiếp của **Ethernet Switch** và công nghệ **VLAN (IEEE 802.1Q)**:',
      options: [
        {
          label: 'A',
          text: 'Switch thực hiện **tự học (Self-learning)** hoàn toàn *plug-and-play* bằng cách đọc trường **`Source MAC`** kèm cổng vào của mỗi frame đến để ghi vào Switch Table, và tra cứu **`Destination MAC`** để thực hiện **Filtering** (cùng cổng vào → hủy), **Forwarding** (khác cổng → đẩy ra đúng 1 cổng) hoặc **Flooding** (chưa biết đích hoặc Broadcast → đẩy ra mọi cổng trừ cổng vào).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Switch học bảng MAC từ trường **`Destination MAC`** của frame đến, và khi không tìm thấy đích trong bảng Switch Table thì lập tức hủy bỏ frame.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Chia nhiều **VLAN** trên một Switch vật lý không làm thay đổi số lượng Broadcast Domain vì Switch vẫn hoạt động ở Layer 2.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**VLAN (IEEE 802.1Q)** chia một Switch vật lý thành nhiều mạng LAN ảo độc lập giúp **cô lập Broadcast Domain ngay ở Tầng 2**; các liên kết **Trunk** giữa các Switch chèn thêm **4-byte 802.1Q tag** (gồm 2-byte `TPID = 0x8100` và `12-bit VLAN ID`) vào Ethernet Header.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt 2 bẫy kinh điển: **B** (Switch LUÔN học từ **`Source MAC`**, tra chuyển tiếp bằng **`Destination MAC`**, và chưa biết đích thì **Flooding** trừ cổng vào!); **C** (**VLAN** chính là cơ chế tách **Broadcast Domain** ngay ở tầng 2!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Chính xác cơ chế Self-learning (`Src MAC`), 3 hành động Filtering/Forwarding/Flooding (`Dst MAC`) và chuẩn IEEE 802.1Q VLAN (`4-byte tag`, `0x8100`, `12-bit VLAN ID`, cô lập Broadcast Domain).',
            '**B — SAI:** Đảo ngược `Src MAC` / `Dst MAC` khi học bảng và sai hành động khi miss bảng (phải Flooding trừ cổng vào, không hủy!).',
            '**C — SAI:** Mục tiêu cốt lõi của VLAN là **tách Broadcast Domain** ngay trên hạ tầng Switch Layer 2.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Switch Self-Learning & 802.1Q VLAN',
    },
  ],
};
