import type { MockExam } from '../../../types/exam';

export const csc10008Exam1: MockExam = {
  id: 'mock-CSC10008-exam-1',
  subjectCode: 'CSC10008',
  title: 'Đề luyện chuẩn #01 — Nền tảng & Toàn diện Mạng máy tính',
  subtitle:
    '80 câu trắc nghiệm (30 câu 1 chọn + 50 câu Nhiều lựa chọn) · 90 phút · Phạm vi KTHP chuẩn hóa · Subnet < 10 câu · Loại bỏ NIC, Modem, cáp quang, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến',
  yearLabel:
    'Bộ 5 Đề chuẩn 80 câu / 90 phút (Phạm vi KTHP chuẩn hóa CSC10008 · MMT.pdf & 25 tài liệu môn học)',
  format: 'mcq',
  durationMinutes: 90,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    'Đề gồm **80 câu trắc nghiệm** làm trong **90 phút**, tổng điểm **10.0 điểm** (`0.125 điểm/câu`), biên soạn theo **Phạm vi KTHP chuẩn hóa** dựa trên `MMT.pdf` và hệ thống học liệu CSC10008.',
    '**Phần I — Câu 1–30 (`mcq_single`, `3.75 điểm`):** Trắc nghiệm **1 lựa chọn đúng duy nhất**, bao phủ lý thuyết trọng tâm và bài toán tính toán cốt lõi (hiệu năng, HTTP RTT, P2P/C-S, TCP Seq/Ack & RTT & Congestion, IPv4 Fragmentation, Subnet `< 10` câu, IPv6 RFC 5952, CRC, Hamming, bảng CAM Switch).',
    '**Phần II — Câu 31–80 (`mcq_multi`, `6.25 điểm`):** Trắc nghiệm **nhiều lựa chọn**, gồm đúng **25 câu 2 đáp án đúng** và **25 câu 3 đáp án đúng** — chỉ đạt điểm khi chọn đúng và đủ tất cả các phát biểu đúng (không thiếu, không dư).',
    '**Phạm vi KTHP chuẩn hóa (`Subnet < 10 câu`):** Tập trung vào Switch, Router, VLAN, Bridge, địa chỉ MAC, bảng CAM; tầng Application (6 dịch vụ, HTTP/1.1–2–3, stateful/stateless, Port, DNS UDP/TCP, ICANN, phân cấp DNS, Web Cache `If-Modified-Since`, Cookie, HTTPS, SMTP/POP3/IMAP); Proxy–Firewall; TCP bắt tay 3 bước & Header; IPv6 (đặc điểm, rút gọn); Subnet (`< 10` câu) và khái niệm cơ bản. Đã **loại bỏ hoàn toàn** NIC, Modem, cáp quang/media vật lý, chuẩn wireless, đồ hình mạng, Collision/CSMA chi tiết, lập bảng định tuyến/LPM/Route Aggregation, Dijkstra, Bellman-Ford, SDN/OpenFlow và cấu trúc bên trong Router.',
    '**Lưu ý minh bạch về An ninh mạng:** Các câu bảo mật bám sát phần đã có trong học liệu CSC10008 (Cookies & An toàn mạng, Firewall L3/L4 vs L7, Forward/Reverse/Transparent Proxy, HTTPS/TLS, SSH vs Telnet, SYN Flood/SYN Cookies).',
  ],
  questions: [
    // =========================================================================
    // PHẦN I — TRẮC NGHIỆM 1 LỰA CHỌN (CÂU 1–30 · 0.125đ/câu = 3.75đ)
    // =========================================================================

    // ----------------------- CHƯƠNG 1 (CÂU 1–5) ------------------------------
    {
      id: 'mock-csc10008-e1-q1',
      number: 1,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một đường truyền tốc độ $1\ \text{Gbps}$ phục vụ các người dùng cần $100\ \text{Mbps}$ khi truyền dữ liệu nhưng mỗi người chỉ hoạt động $10\%$ thời gian. Với xác suất nghẽn chấp nhận rất nhỏ ($< 0.0005$), nhận định nào sau đây **ĐÚNG** khi so sánh **Chuyển mạch mạch (Circuit Switching)** và **Chuyển mạch gói (Packet Switching)**?`,
      options: [
        {
          label: 'A',
          text: String.raw`Circuit Switching hỗ trợ tối đa $35$ user; Packet Switching hỗ trợ tối đa $10$ user nhờ kỹ thuật FDMA.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Circuit Switching chỉ hỗ trợ tối đa $10$ user (dành riêng $100\ \text{Mbps}$/user); Packet Switching tận dụng ghép kênh thống kê (*statistical multiplexing*) nên hỗ trợ tới $35$ user.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Circuit Switching hỗ trợ $100$ user nhờ chia đều $10\%$ thời gian; Packet Switching không bao giờ xảy ra trễ hàng đợi hay mất gói.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Cả hai cơ chế đều chỉ hỗ trợ đúng $10$ user vì tổng băng thông $1\ \text{Gbps}$ không đổi.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Circuit Switching cấp cố định $100\ \text{Mbps}$ cho mỗi kết nối nên tối đa chỉ phục vụ $1000 / 100 = 10$ user.`,
        String.raw`Packet Switching dùng *statistical multiplexing* cho phép chia sẻ băng thông theo nhu cầu (*on-demand*), hỗ trợ tới $35$ user với xác suất $> 10$ user cùng hoạt động rất nhỏ ($\approx 0.000424$).`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm chứng số lượng user (Circuit vs Packet Switching)',
          formula: String.raw`\begin{aligned}
N_{\text{circuit}} &= \frac{1000\ \text{Mbps}}{100\ \text{Mbps/user}} = 10\ \text{users} \\
P(X > 10 \mid N = 35,\ p = 0.1) &= \sum_{k=11}^{35} \binom{35}{k} (0.1)^k (0.9)^{35-k} \approx 0.000424 < 0.0005
\end{aligned}`,
          condition:
            'Chọn B. Loại A (đảo ngược Circuit và Packet); loại C (sai số user và Packet Switching vẫn có thể tắc nghẽn/mất gói); loại D (bỏ qua ghép kênh thống kê).',
        },
      ],
      pitfalls: [
        'Không nhầm lẫn rằng Packet Switching không bao giờ nghẽn: với `35` user vẫn có xác suất nhỏ (~`0.042%`) có từ `11` user trở lên cùng phát.',
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Tổng quan',
    },
    {
      id: 'mock-csc10008-e1-q2',
      number: 2,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một gói tin có kích thước $L = 1\,500\ \text{bytes}$ đi qua một nút mạng để lên liên kết tốc độ $R = 10\ \text{Mbps}$, chiều dài $d = 240\ \text{km}$ với tốc độ lan truyền tín hiệu $s = 2 \times 10^8\ \text{m/s}$. Biết độ trễ xử lý $d_{\text{proc}} = 0.2\ \text{ms}$ và độ trễ hàng đợi $d_{\text{queue}} = 0.4\ \text{ms}$. Tổng độ trễ nút mạng $d_{\text{nodal}}$ bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$1.95\ \text{ms}$`, isCorrect: false },
        { label: 'B', text: String.raw`$2.40\ \text{ms}$`, isCorrect: false },
        { label: 'C', text: String.raw`$3.00\ \text{ms}$`, isCorrect: true },
        { label: 'D', text: String.raw`$13.80\ \text{ms}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi đơn vị chuẩn: $L = 1\,500 \times 8 = 12\,000\ \text{bits}$, $R = 10^7\ \text{bps}$, $d = 240\,000\ \text{m}$.`,
        String.raw`Tính $d_{\text{trans}} = L/R$, $d_{\text{prop}} = d/s$ rồi cộng đủ cả 4 thành phần $d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính 4 thành phần độ trễ nút mạng',
          formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{1\,500 \times 8\ \text{bits}}{10 \times 10^6\ \text{bps}} = 1.2\ \text{ms}, \qquad d_{\text{prop}} = \frac{240 \times 10^3\ \text{m}}{2 \times 10^8\ \text{m/s}} = 1.2\ \text{ms} \\
d_{\text{nodal}} &= d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}} = 0.2 + 0.4 + 1.2 + 1.2 = 3.00\ \text{ms}
\end{aligned}`,
          condition:
            'Chọn C. Loại A (quên đổi Byte sang bit nên ra 0.15 + 1.2 + 0.6 = 1.95 ms); loại B (quên cộng d_proc và d_queue); loại D (nhầm 10 Mbps thành 1 Mbps).',
        },
      ],
      pitfalls: [
        'Luôn nhân `8` khi đổi kích thước gói từ Byte sang bit và đọc kỹ xem đề có cho `d_proc`, `d_queue` hay không.',
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Hiệu năng',
    },
    {
      id: 'mock-csc10008-e1-q3',
      number: 3,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Tại một cổng ra của Router có băng thông $R = 8\ \text{Mbps}$, các gói tin có kích thước đồng đều $L = 1\,500\ \text{bytes}$ đến hàng đợi với tốc độ trung bình $a = 1\,000\ \text{packets/s}$. Cường độ lưu lượng $I = \dfrac{L \cdot a}{R}$ bằng bao nhiêu và hiện tượng gì xảy ra?`,
      options: [
        {
          label: 'A',
          text: String.raw`$I = 1.50 > 1$; hàng đợi tăng không giới hạn, độ trễ hàng đợi tiến tới vô cùng và xảy ra mất gói (*packet loss*) khi bộ đệm đầy.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`$I = 0.1875 < 1$; hàng đợi luôn gần rỗng và không có mất gói.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`$I = 1.20 > 1$; chỉ làm tăng độ trễ lan truyền $d_{\text{prop}}$ mà không gây mất gói.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`$I = 0.75 < 1$; Router truyền ổn định với trễ hàng đợi hữu hạn.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 1\,500 \times 8 = 12\,000\ \text{bits}$, suy ra tốc độ bit đến trung bình $L \cdot a = 12\ \text{Mbps}$.`,
        String.raw`So sánh $L \cdot a = 12\ \text{Mbps}$ với băng thông ra $R = 8\ \text{Mbps}$ để kết luận $I > 1$ gây tràn buffer và mất gói.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính cường độ lưu lượng Traffic Intensity',
          formula: String.raw`I = \frac{L \cdot a}{R} = \frac{(1\,500 \times 8\ \text{bits}) \times 1\,000\ \text{packets/s}}{8 \times 10^6\ \text{bps}} = \frac{12 \times 10^6}{8 \times 10^6} = 1.50 > 1`,
          condition:
            'Chọn A. Tốc độ bit đổ vào (12 Mbps) vượt tốc độ phát ra (8 Mbps) làm buffer tràn và gây Packet Loss. Loại B (quên nhân 8: 1.5 / 8 = 0.1875); loại C (sai cả giá trị lẫn bản chất d_prop); loại D (tính sai).',
        },
      ],
      pitfalls: [
        'Bẫy lớn nhất là quên đổi `1500 bytes` sang `12000 bits`, cho kết quả sai `0.1875` (phương án B).',
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Mất gói',
    },
    {
      id: 'mock-csc10008-e1-q4',
      number: 4,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong mô hình tham chiếu **OSI 7 tầng** và quá trình đóng gói/phân rã dữ liệu, phát biểu nào sau đây **ĐÚNG** về tầng thực hiện mã hóa/nén, tầng gắn thêm Trailer (`FCS`) và thứ tự PDU theo chiều **phân rã (Decapsulation)** ở máy nhận?',
      options: [
        {
          label: 'A',
          text: 'Mã hóa/nén thuộc **Session (L5)**; **Transport (L4)** thêm Trailer `FCS`; Decapsulation: `Message → Segment → Packet → Frame → Bits`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Mã hóa/nén thuộc **Presentation (L6)**; **Network (L3)** thêm Trailer `FCS`; Decapsulation: `Bits → Packet → Frame → Segment → Message`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Mã hóa/nén thuộc **Application (L7)**; **Data Link (L2)** thêm Trailer `FCS`; Decapsulation: `Bits → Frame → Segment → Packet → Message`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Mã hóa/nén thuộc **Presentation (L6)**; **Data Link (L2)** thêm cả Header lẫn Trailer `FCS`; Decapsulation: `Bits → Frame → Packet → Segment → Message`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Tầng 6 (**Presentation**) phụ trách định dạng, mã hóa/giải mã và nén dữ liệu; chỉ duy nhất Tầng 2 (**Data Link**) gắn cả Header lẫn Trailer (`FCS`).',
        '**Decapsulation** (phân rã ở máy nhận) đi ngược từ dưới lên trên (L1 → L5/L7): `Bits → Frame → Packet → Segment → Message`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **D**. Chiều **Encapsulation** (gửi) là `Message → Segment → Packet → Frame → Bits`, nên chiều **Decapsulation** (nhận) đảo ngược thành `Bits → Frame → Packet → Segment → Message`. Loại **A** (nhầm Session L5, sai tầng FCS và chiều Encapsulation); loại **B** và **C** (tráo thứ tự `Frame`/`Packet`/`Segment` và sai tầng Presentation).',
        },
      ],
      pitfalls: [
        'Đọc kỹ đề hỏi chiều **Decapsulation (từ dưới lên)** hay **Encapsulation (từ trên xuống)** để không bị chọn ngược chiều.',
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.1 OSI/TCP-IP',
    },
    {
      id: 'mock-csc10008-e1-q5',
      number: 5,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho một **Switch Layer 2** có **bảng CAM (`Content Addressable Memory`) ban đầu hoàn toàn rỗng**, kết nối 4 máy trạm `A, B, C, D` lần lượt vào các cổng `Port 1..4` như hình dưới đây. Xét tuần tự 2 khung Ethernet Unicast: **(Bước 1)** `Host A` gửi khung tới `Host C` (`Src = MAC_A, Dst = MAC_C`), ngay sau đó **(Bước 2)** `Host C` gửi khung phản hồi về `Host A` (`Src = MAC_C, Dst = MAC_A`). Sau khi hoàn tất cả 2 bước, nội dung **bảng CAM** và tập cổng nhận được khung ở từng bước là gì?',
      promptDiagram: `flowchart TB
    SW["Switch Layer 2 (Bang CAM ban dau rong)"]
    SW ---|"Port 1"| A["Host A (MAC_A)"]
    SW ---|"Port 2"| B["Host B (MAC_B)"]
    SW ---|"Port 3"| C["Host C (MAC_C)"]
    SW ---|"Port 4"| D["Host D (MAC_D)"]`,
      options: [
        {
          label: 'A',
          text: 'Bảng CAM chỉ lưu `(MAC_C → Port 3)`; Bước 1 Forwarding trực tiếp ra `Port 3`; Bước 2 Flooding ra `Port 1, Port 2, Port 4`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Bảng CAM có `2` mục `(MAC_A → Port 1)` và `(MAC_C → Port 3)`; Bước 1 **Flooding** ra `Port 2, Port 3, Port 4`; Bước 2 **Forwarding** duy nhất ra `Port 1`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Bảng CAM học đủ cả `4` mục `(MAC_A..MAC_D)`; Bước 1 **Flooding** ra cả `4` cổng (`Port 1..Port 4`); Bước 2 **Forwarding** ra `Port 1`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Bảng CAM có `2` mục `(MAC_A → Port 1)` và `(MAC_C → Port 3)`; Bước 1 Switch **Filtering (hủy)** khung vì chưa biết `MAC_C` nên `Host C` không nhận được khung.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Switch luôn tự học (**Self-learning**) vào bảng **CAM** từ địa chỉ **`Src MAC`** + cổng vào của mỗi khung đi tới.',
        'Bước 1 (`A → C`): học `(MAC_A → Port 1)`, tra `MAC_C` chưa có ⇒ **Flooding** ra mọi cổng trừ cổng vào (`Port 2, 3, 4`). Bước 2 (`C → A`): học `(MAC_C → Port 3)`, tra `MAC_A` đã có ở `Port 1` ⇒ **Forwarding** duy nhất ra `Port 1`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết bảng CAM và chuyển tiếp từng bước (Đáp án B)',
          items: [
            '**Bước 1 (`Host A → Host C`, vào `Port 1`):** Switch ghi `(MAC_A → Port 1)` vào bảng CAM. Vì `MAC_C` chưa tồn tại trong bảng CAM, Switch thực hiện **Flooding** đẩy khung ra tất cả cổng còn lại (`Port 2, Port 3, Port 4`, **không** gửi ngược ra `Port 1`).',
            '**Bước 2 (`Host C → Host A`, vào `Port 3`):** Switch ghi `(MAC_C → Port 3)` vào bảng CAM. Tra `MAC_A` thấy ánh xạ ở `Port 1` (khác cổng vào `Port 3`) ⇒ Switch thực hiện **Forwarding** đích danh duy nhất ra **`Port 1`**.',
            '**Kết luận:** Chọn **B**. Loại **A** (học nhầm từ `Dst MAC` và đảo 2 bước); loại **C** (`Host B, D` chưa phát khung nào nên Switch không thể học và Flooding không gửi ngược cổng vào); loại **D** (chưa có `Dst MAC` trong bảng CAM thì **Flooding**, không phải Filtering).',
          ],
        },
      ],
      pitfalls: [
        'Hai bẫy phổ biến với bảng CAM: (1) Flooding **không bao giờ** gửi ngược lại cổng nhận vào; (2) Chỉ khi `Dst MAC` nằm trên **cùng cổng vào** Switch mới hủy (**Filtering**), còn chưa biết thì phải **Flooding**.',
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Switch & Bảng CAM',
    },

    // ----------------------- CHƯƠNG 2 (CÂU 6–12) -----------------------------
    {
      id: 'mock-csc10008-e1-q6',
      number: 6,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một trang web gồm **$1$ tệp HTML cơ sở** và **$9$ hình ảnh nhỏ tham chiếu** (tổng cộng $10$ đối tượng) đặt trên cùng một Web Server. Biết thời gian khứ hồi $\text{RTT} = 25\ \text{ms}$ (bỏ qua thời gian truyền tệp $L/R$ và thời gian phân giải DNS). Tổng thời gian tải trọn vẹn trang web lần lượt theo **(1) Non-persistent HTTP tuần tự (không song song)**, **(2) Persistent HTTP không pipelining**, và **(3) Persistent HTTP có pipelining** là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$500\ \text{ms}$ · $275\ \text{ms}$ · $75\ \text{ms}$`, isCorrect: true },
        { label: 'B', text: String.raw`$450\ \text{ms}$ · $250\ \text{ms}$ · $75\ \text{ms}$`, isCorrect: false },
        { label: 'C', text: String.raw`$500\ \text{ms}$ · $250\ \text{ms}$ · $50\ \text{ms}$`, isCorrect: false },
        { label: 'D', text: String.raw`$250\ \text{ms}$ · $275\ \text{ms}$ · $100\ \text{ms}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tổng số đối tượng là $1 + 9 = 10$ ($M = 9$ ảnh nhúng).`,
        String.raw`Áp dụng 3 công thức chuẩn với $\text{RTT} = 25\ \text{ms}$: Non-pers tuần tự $= 2(M+1)\,\text{RTT}$, Pers không pipe $= (M+2)\,\text{RTT}$, Pers có pipe $= 3\,\text{RTT}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính tổng thời gian tải trang theo 3 chế độ HTTP',
          formula: String.raw`\begin{aligned}
T_{\text{non-pers, seq}} &= 2 \times (1 + 9) \times 25 = 20 \times 25 = 500\ \text{ms} \\
T_{\text{pers, no-pipe}} &= (1 + 1 + 9) \times 25 = 11 \times 25 = 275\ \text{ms} \\
T_{\text{pers, pipe}} &= (1_{\text{TCP}} + 1_{\text{HTML}} + 1_{\text{imgs}}) \times 25 = 3 \times 25 = 75\ \text{ms}
\end{aligned}`,
          condition:
            'Chọn A. Loại B (quên tệp HTML gốc, chỉ tính 9 ảnh); loại C (quên 1 RTT mở TCP ở Persistent); loại D (quên 1 RTT TCP mỗi đối tượng ở Non-persistent).',
        },
      ],
      pitfalls: [
        'Phải tính cả `1` tệp HTML gốc (`10` đối tượng) và nhớ Persistent HTTP có pipelining tốn `3 RTT` (1 TCP + 1 HTML + 1 gửi dồn cả 9 ảnh).',
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 HTTP RTT',
    },
    {
      id: 'mock-csc10008-e1-q7',
      number: 7,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong giao thức **HTTP/1.1**, phát biểu nào sau đây mô tả **CHÍNH XÁC** cách hoạt động của phương thức `GET`, cơ chế `Conditional GET` và trạng thái của Web Server?',
      options: [
        {
          label: 'A',
          text: 'Phương thức `GET` luôn đặt tham số truy vấn trong Entity Body để bảo mật, và HTTP mặc định là giao thức có trạng thái (*stateful*).',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khi dùng `Conditional GET` kèm header `If-Modified-Since:`, nếu tài nguyên trên Origin Server chưa thay đổi thì Server trả về mã `200 OK` cùng toàn bộ file mới.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'HTTP là giao thức phi trạng thái (*stateless*), phương thức `GET` gắn tham số đầu vào trên URL query string (Entity Body rỗng); trong `Conditional GET`, nếu đối tượng chưa đổi kể từ mốc `If-Modified-Since:`, Origin Server trả `304 Not Modified` với body rỗng.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Mã `304 Not Modified` có nghĩa là tài nguyên đã bị chuyển vĩnh viễn sang một URL khác nằm trong header `Location:`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'HTTP gốc là **stateless**; `GET` đưa tham số lên URL (còn `POST` mới đặt trong Entity Body).',
        '`Conditional GET` gửi `If-Modified-Since:` → đối tượng chưa đổi trả `304 Not Modified` (body rỗng), còn chuyển hướng vĩnh viễn là `301 Moved Permanently`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **C**. Loại **A** (đảo ngược `GET`/`POST` và nhầm HTTP là stateful); loại **B** (`200 OK` kèm body chỉ trả về khi tài nguyên **đã thay đổi**); loại **D** (đó là ý nghĩa của mã **`301 Moved Permanently`**).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 HTTP GET',
    },
    {
      id: 'mock-csc10008-e1-q8',
      number: 8,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'An sử dụng trình duyệt **Webmail** gửi thư điện tử cho Bình. Bình dùng ứng dụng Mail Reader trên cả laptop và điện thoại để **giữ thư và đồng bộ cây thư mục trực tiếp trên Mail Server**. Chuỗi giao thức tầng Ứng dụng trên 3 chặng *(1) An → Mail Server của An*, *(2) Mail Server của An → Mail Server của Bình*, *(3) Mail Server của Bình → thiết bị của Bình* lần lượt là gì?',
      options: [
        { label: 'A', text: '`HTTP/HTTPS` → `HTTP/HTTPS` → `IMAP`', isCorrect: false },
        { label: 'B', text: '`HTTP/HTTPS` → `SMTP` → `SMTP`', isCorrect: false },
        { label: 'C', text: '`SMTP` → `SMTP` → `POP3`', isCorrect: false },
        { label: 'D', text: '`HTTP/HTTPS` → `SMTP` → `IMAP`', isCorrect: true },
      ],
      thinkingSteps: [
        'Chặng 1: An dùng Webmail trên trình duyệt ⇒ `HTTP/HTTPS`. Chặng 2: giữa hai Mail Server **luôn dùng `SMTP` (TCP 25)**.',
        'Chặng 3: Bình muốn đồng bộ thư và thư mục trên nhiều thiết bị ⇒ **`IMAP` (TCP 143)** (không dùng SMTP và không dùng POP3 download-and-delete).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **D (`HTTP/HTTPS → SMTP → IMAP`)**. Loại **A** (giữa hai Mail Server luôn là SMTP, không phải HTTP); loại **B** (SMTP là giao thức Push, không dùng kéo thư từ Mailbox về máy người nhận); loại **C** (An dùng Webmail và POP3 không đồng bộ đa thiết bị trên server như IMAP).',
        },
      ],
      pitfalls: [
        'Đừng bao giờ chọn `SMTP` cho chặng thứ 3 (nhận thư từ Mail Server về User Agent)!',
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Mail vs SMTP',
    },
    {
      id: 'mock-csc10008-e1-q9',
      number: 9,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một máy trạm mới cắm dây vào mạng LAN và khởi chạy quy trình cấp phát IP động **DHCP**. Thứ tự đúng của 4 bản tin **DORA**, địa chỉ `(Src IP:Port → Dst IP:Port)` của bản tin đầu tiên, và lý do bản tin thứ 3 được gửi dạng **Broadcast** là gì?',
      options: [
        {
          label: 'A',
          text: '`Discover → Request → Offer → ACK`; `0.0.0.0:67 → 255.255.255.255:68` (UDP); để hỏi địa chỉ MAC của Default Gateway.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`Discover → Offer → Request → ACK`; `0.0.0.0:68 → 255.255.255.255:67` (UDP); để thông báo server nào được chọn và giúp các DHCP Server khác thu hồi IP đã chào mời.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '`Offer → Discover → Request → ACK`; `0.0.0.0:68 → 255.255.255.255:67` (TCP); để mã hóa thông tin Lease Time.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`Discover → Offer → Request → ACK`; `127.0.0.1:68 → 255.255.255.255:67` (UDP); vì DHCP Server không hỗ trợ gửi Unicast.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Thứ tự chuẩn **DORA**: `Discover → Offer → Request → ACK` trên **UDP** với **Server = `67`**, **Client = `68`**.',
        'Client chưa có IP dùng `0.0.0.0`, gửi Broadcast tới `255.255.255.255:67`; gói `DHCP Request` gửi Broadcast để mọi DHCP Server trong LAN biết máy nào được chọn.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **B**. Loại **A** (đảo `Offer`/`Request` và đảo cổng `67`/`68`); loại **C** (sai thứ tự và DHCP dùng UDP, không phải TCP); loại **D** (chưa có IP dùng `0.0.0.0`, không phải Loopback `127.0.0.1`).',
        },
      ],
      pitfalls: [
        'Nhớ cặp cổng UDP: **Server `67` — Client `68`**; đừng đảo ngược thành `67 → 68` cho gói `Discover`!',
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.2 DHCP DORA',
    },
    {
      id: 'mock-csc10008-e1-q10',
      number: 10,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một máy chủ cần phân phối tệp có kích thước $F = 6\,000\ \text{Mbit}$ tới $N = 50$ máy khách (peers). Biết tốc độ tải lên của máy chủ là $u_s = 15\ \text{Mbps}$, tốc độ tải xuống tối thiểu của các peer là $d_{\min} = 3\ \text{Mbps}$, và trong mô hình P2P mỗi peer có tốc độ tải lên $u_i = 0.5\ \text{Mbps}$. Thời gian phân phối tối thiểu $(D_{\text{cs}},\ D_{\text{P2P}})$ lần lượt bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$D_{\text{cs}} = 20\,000\ \text{s}$ và $D_{\text{P2P}} = 7\,500\ \text{s}$`, isCorrect: true },
        { label: 'B', text: String.raw`$D_{\text{cs}} = 20\,000\ \text{s}$ và $D_{\text{P2P}} = 2\,000\ \text{s}$`, isCorrect: false },
        { label: 'C', text: String.raw`$D_{\text{cs}} = 2\,000\ \text{s}$ và $D_{\text{P2P}} = 400\ \text{s}$`, isCorrect: false },
        { label: 'D', text: String.raw`$D_{\text{cs}} = 12\,000\ \text{s}$ và $D_{\text{P2P}} = 7\,500\ \text{s}$`, isCorrect: false },
      ],
      thinkingSteps: [
        'Đơn vị đã đồng bộ (`Mbit` và `Mbps`), áp dụng trực tiếp công thức chặn dưới lấy `max`.',
        String.raw`Không bỏ sót hạng tử thứ 3 của P2P: $\dfrac{NF}{u_s + \sum u_i} = \dfrac{50 \times 6\,000}{15 + 50 \times 0.5}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính thời gian phân phối tối thiểu Client–Server và P2P',
          formula: String.raw`\begin{aligned}
D_{\text{cs}} &= \max\!\left\{\frac{NF}{u_s},\ \frac{F}{d_{\min}}\right\} = \max\!\left\{\frac{50 \times 6\,000}{15},\ \frac{6\,000}{3}\right\} = \max\{20\,000,\ 2\,000\} = 20\,000\ \text{s} \\
D_{\text{P2P}} &= \max\!\left\{\frac{F}{u_s},\ \frac{F}{d_{\min}},\ \frac{NF}{u_s + N u_i}\right\} = \max\!\left\{\frac{6\,000}{15},\ \frac{6\,000}{3},\ \frac{300\,000}{15 + 25}\right\} = \max\{400,\ 2\,000,\ 7\,500\} = 7\,500\ \text{s}
\end{aligned}`,
          condition:
            'Chọn A. Loại B (quên hạng tử thứ 3 của P2P); loại C (lấy nhầm min thay vì max); loại D (tính sai NF/u_s).',
        },
      ],
      pitfalls: [
        String.raw`Phải luôn lấy **max** của đủ 3 chặn dưới trong công thức $D_{\text{P2P}}$, đặc biệt không bỏ sót $\dfrac{NF}{u_s + \sum u_i}$.`,
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.2 P2P vs C-S',
    },
    {
      id: 'mock-csc10008-e1-q11',
      number: 11,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát sơ đồ luồng truy vấn **DNS** phân giải tên miền `www.hcmus.edu.vn` dưới đây. Hãy xác định đúng kiểu truy vấn ở **Chặng (1) Host ↔ Local DNS**, **Chặng (2) Local DNS ↔ Root/TLD/Authoritative**, và tên miền truy vấn ngược (Reverse DNS Lookup) tương ứng cho địa chỉ IP `172.29.100.4`:',
      promptDiagram: `sequenceDiagram
    autonumber
    participant H as Host
    participant L as Local DNS
    participant R as Root DNS
    participant T as TLD (.vn)
    participant A as Auth (hcmus.edu.vn)
    H->>L: Hoi IP cua www.hcmus.edu.vn?
    L->>R: Hoi www.hcmus.edu.vn
    R-->>L: Hay hoi TLD (.vn)
    L->>T: Hoi www.hcmus.edu.vn
    T-->>L: Hay hoi Auth (hcmus.edu.vn)
    L->>A: Hoi www.hcmus.edu.vn
    A-->>L: Tra IP 172.29.100.4
    L-->>H: Tra IP cuoi cung 172.29.100.4`,
      options: [
        {
          label: 'A',
          text: '(1) Iterative · (2) Recursive · Reverse DNS: `172.29.100.4.in-addr.arpa` (bản ghi `A`).',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(1) Iterative · (2) Iterative · Reverse DNS: `4.100.29.172.in-addr.arpa` (bản ghi `CNAME`).',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(1) Recursive · (2) Iterative · Reverse DNS: `4.100.29.172.in-addr.arpa` (bản ghi `PTR`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '(1) Recursive · (2) Recursive · Reverse DNS: `172.29.100.4.in-addr.arpa` (bản ghi `PTR`).',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Ở Chặng (1), Host gửi 1 truy vấn và chờ Local DNS trả kết quả IP cuối cùng ⇒ **Recursive**. Ở Chặng (2), Root và TLD chỉ trả địa chỉ máy chủ tiếp theo để Local DNS tự đi hỏi ⇒ **Iterative**.',
        'Phân giải ngược IPv4 phải **đảo ngược 4 octet** + `.in-addr.arpa` (`4.100.29.172.in-addr.arpa`) và tra bản ghi **`PTR`**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **C**. Mô hình kết hợp *Recursive* ở chặng biên (`Host → Local DNS`) và *Iterative* ở hệ thống phân cấp trên (`Local DNS → Root/TLD/Auth`) giúp tránh quá tải cho 13 Root DNS Server; đồng thời phân giải ngược dùng tên đảo octet `4.100.29.172.in-addr.arpa` với bản ghi `PTR`. Loại **A, B, D** do đảo kiểu truy vấn hoặc quên đảo thứ tự octet/sai loại bản ghi.',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.2 DNS Ngữ cảnh',
    },
    {
      id: 'mock-csc10008-e1-q12',
      number: 12,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một doanh nghiệp muốn triển khai giải pháp vừa **kiểm soát, lọc chặn các kết nối trái phép vào/ra mạng theo quy tắc bảo mật**, vừa có một hệ thống **trung gian lưu bộ nhớ đệm (Web Cache), che giấu IP nội bộ mà người dùng không cần tự cấu hình địa chỉ máy chủ trung gian trên trình duyệt**. Cặp giải pháp tương ứng chính xác nhất là gì?',
      options: [
        { label: 'A', text: 'NAT và Switch Layer 2.', isCorrect: false },
        { label: 'B', text: 'Proxy Server thuần túy và DHCP Relay Agent.', isCorrect: false },
        { label: 'C', text: 'NAT và DNS Conditional Forwarder.', isCorrect: false },
        { label: 'D', text: 'Firewall và Transparent Proxy Server.', isCorrect: true },
      ],
      thinkingSteps: [
        'Bắt từ khóa 1: "kiểm soát, lọc chặn lưu lượng theo quy tắc bảo mật" ⇒ **Firewall**.',
        'Bắt từ khóa 2: "trung gian lưu Web Cache + che giấu IP + người dùng không cần tự cấu hình trên trình duyệt" ⇒ **Transparent Proxy Server**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **D (`Firewall` và `Transparent Proxy Server`)**. Firewall lọc/kiểm soát lưu lượng theo bộ quy tắc bảo mật (Layer 3/4 hoặc Layer 7); Transparent Proxy đóng vai trò trung gian cache/ẩn IP được hạ tầng mạng tự động chuyển hướng mà client không cần cấu hình thủ công. Loại **A, B, C** vì NAT chỉ dịch IP (không làm Web Cache), còn DHCP Relay/DNS Forwarder không lọc bảo mật hay cache Web.',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Firewall & Proxy',
    },

    // ----------------------- CHƯƠNG 3 (CÂU 13–18) ----------------------------
    {
      id: 'mock-csc10008-e1-q13',
      number: 13,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một máy chủ có IP `10.10.1.5` chạy đồng thời dịch vụ **DNS (UDP cổng `53`)** và **Web HTTP (TCP cổng `80`)**. Hai máy trạm `A` (`10.10.2.1`) và `B` (`10.10.2.2`) cùng sử dụng cổng nguồn `51000` gửi truy vấn DNS và mở kết nối HTTP tới máy chủ trên. Phát biểu nào sau đây **ĐÚNG** về định danh tiến trình, dải cổng `49152–65535` và cơ chế phân kênh (Demultiplexing) tại máy chủ?',
      options: [
        {
          label: 'A',
          text: 'Cả lưu lượng DNS và HTTP từ `A` và `B` đều đi vào đúng 1 socket duy nhất trên mỗi dịch vụ; cổng `51000` thuộc dải Well-known ports.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cả hai truy vấn DNS (UDP) đi vào **cùng 1 UDP socket** theo bộ 2-tuple `(Dest IP, Dest Port)`, còn hai phiên HTTP (TCP) đi vào **2 TCP connection socket riêng biệt** theo bộ 4-tuple; cổng `51000` thuộc dải **Dynamic/Ephemeral ports (`49152–65535`)**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Hai phiên HTTP đi vào cùng 1 TCP socket vì `A` và `B` dùng trùng cổng nguồn `51000`; cổng `51000` thuộc dải Registered ports (`1024–49151`).',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Các Router trung gian đọc cặp `(IP, Port)` để phân kênh dữ liệu vào đúng tiến trình ứng dụng trên máy chủ.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'UDP phân kênh theo 2-tuple `(Dest IP, Dest Port)` ⇒ cùng `(10.10.1.5, 53)` vào chung 1 UDP socket. TCP phân kênh theo 4-tuple `(Src IP, Src Port, Dest IP, Dest Port)` ⇒ khác `Src IP` nên tạo 2 socket riêng.',
        'Kiểm tra 3 dải Port: `0–1023` (Well-known), `1024–49151` (Registered), `49152–65535` (Dynamic/Ephemeral) ⇒ `51000` thuộc dải Dynamic.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **B**. Định danh tiến trình gồm `(IP, Port)`. Với UDP cổng `53`, cả hai gói từ `A` và `B` có chung `(Dest IP, Dest Port)` nên vào chung 1 socket; với TCP cổng `80`, 4-tuple của `A` và `B` khác nhau ở `Src IP` nên vào 2 connection socket riêng biệt. Loại **A** và **C** (sai phân kênh và sai phân loại dải cổng `51000`); loại **D** (Tầng Giao vận chỉ chạy trên End Systems, không chạy trên Router).',
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.3 Process & Demux',
    },
    {
      id: 'mock-csc10008-e1-q14',
      number: 14,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Tính giá trị **UDP Internet Checksum (16-bit bù 1)** cho hai từ 16-bit sau:
- $W_1 = \texttt{1001 1100 1010 0101}$
- $W_2 = \texttt{1010 0111 0101 1011}$`,
      options: [
        { label: 'A', text: '`1011 1011 1111 1110`', isCorrect: true },
        { label: 'B', text: '`1011 1011 1111 1111`', isCorrect: false },
        { label: 'C', text: '`0100 0100 0000 0001`', isCorrect: false },
        { label: 'D', text: '`1011 1100 0000 0000`', isCorrect: false },
      ],
      thinkingSteps: [
        'Cộng nhị phân hai từ 16-bit từ phải sang trái để xác định bit nhớ tràn (MSB carry ở bit thứ 17).',
        'Cộng vòng (*wraparound carry*) bit nhớ tràn vào bit thấp nhất (LSB), sau đó **đảo tất cả 16 bit** (`0 ↔ 1`) để ra Checksum.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Phép cộng bù 1 (16-bit) cho W1 và W2',
          language: 'plaintext',
          code: `    1001 1100 1010 0101   (W1)
  + 1010 0111 0101 1011   (W2)
  ---------------------
  1 0100 0100 0000 0000   (tran bit 17 = 1)
  +                   1   (wraparound carry)
  ---------------------
    0100 0100 0000 0001   (tong S)
  ~ 1011 1011 1111 1110   (dao 16 bit -> Checksum)`,
        },
        {
          type: 'text',
          content:
            'Chọn **A (`1011 1011 1111 1110`)**. Kiểm tra tại bên nhận: `S + Checksum = 1111 1111 1111 1111`. Loại **B** (quên cộng vòng wraparound carry); loại **C** (quên đảo bit lấy bù 1); loại **D** (cộng sai bit nhớ).',
        },
      ],
      pitfalls: [
        'Hai lỗi mất điểm quen thuộc nhất: quên cộng vòng bit tràn vào LSB (ra **B**) hoặc quên đảo bit sau khi cộng (ra **C**).',
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.3 UDP Checksum',
    },
    {
      id: 'mock-csc10008-e1-q15',
      number: 15,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một giao thức truyền tin tin cậy dạng Pipelining sử dụng trường **Sequence Number dài $k = 4\ \text{bit}$** (không gian $2^4 = 16$ số thứ tự). Kích thước cửa sổ gửi tối đa $N_{\max}$ hợp lệ của **Go-Back-N (GBN)** và **Selective Repeat (SR)** (với $N_{\text{send}} = N_{\text{recv}} = N$) lần lượt là bao nhiêu, và bên nhận GBN xử lý gói đến **sai thứ tự** như thế nào?`,
      options: [
        {
          label: 'A',
          text: String.raw`GBN: $16$; SR: $8$; bên nhận GBN đệm gói sai thứ tự và gửi Individual ACK.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`GBN: $8$; SR: $15$; bên nhận GBN hủy bỏ gói sai thứ tự và không gửi gì.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`GBN: $15$; SR: $8$; bên nhận GBN không có bộ đệm, hủy bỏ (*discard*) gói sai thứ tự và gửi lại Cumulative ACK của gói đúng thứ tự lớn nhất đã nhận.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`GBN: $15$; SR: $15$; bên nhận GBN gửi gói NAK yêu cầu gửi lại riêng gói bị thiếu.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Thay $k = 4$ vào giới hạn cửa sổ: GBN $N \le 2^k - 1 = 15$; SR $N \le 2^{k-1} = 8$ (tránh SR Dilemma).`,
        'Theo FSM mở rộng của bên nhận GBN: không có receiver buffer, hủy gói out-of-order và phát lại Cumulative ACK cho `expectedseqnum - 1`.',
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Giới hạn cửa sổ với không gian Sequence Number k = 4 bit',
          formula: String.raw`\begin{aligned}
N_{\max}^{(\text{GBN})} &= 2^4 - 1 = 15 \\
N_{\max}^{(\text{SR})} &= 2^{4 - 1} = 8 \qquad (N_{\text{send}} + N_{\text{recv}} \le 2^4 = 16)
\end{aligned}`,
          condition:
            'Chọn C. Loại A (GBN tối đa 15, không phải 16, và GBN không đệm ở bên nhận); loại B (đảo ngược GBN/SR); loại D (SR tối đa 8, không phải 15).',
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.3 GBN vs SR',
    },
    {
      id: 'mock-csc10008-e1-q16',
      number: 16,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong một phiên TCP đã thiết lập, Host A gửi liên tiếp 3 segment tới Host B: **Segment 1** có `Seq = 100`, payload ' +
        String.raw`$120\ \text{bytes}$` +
        '; **Segment 2** có `Seq = 220`, payload ' +
        String.raw`$80\ \text{bytes}$` +
        '; **Segment 3** có `Seq = 300`, payload ' +
        String.raw`$60\ \text{bytes}$` +
        '. Giả sử Segment 1 và Segment 3 tới B nguyên vẹn (B đệm tạm Segment 3), còn **Segment 2 bị mất** và sau đó được A truyền lại thành công. Giá trị trường `Ack` mà Host B gửi trả lần lượt **(1) sau Segment 1**, **(2) sau Segment 3**, và **(3) sau khi nhận bản truyền lại của Segment 2** là bao nhiêu?',
      options: [
        { label: 'A', text: '`220` · `360` · `300`', isCorrect: false },
        { label: 'B', text: '`219` · `219` · `359`', isCorrect: false },
        { label: 'C', text: '`220` · `300` · `360`', isCorrect: false },
        { label: 'D', text: '`220` · `220` · `360`', isCorrect: true },
      ],
      thinkingSteps: [
        'TCP dùng **Cumulative ACK**: `Ack` luôn là số thứ tự của **byte đầu tiên chưa nhận được** (byte tiếp theo mong đợi).',
        'Seg 1 (`100..219`) → `Ack = 220`; Seg 2 mất nên khi Seg 3 (`300..359`) đến vẫn thiếu byte `220` → `Ack = 220`; khi Seg 2 (`220..299`) đến bù, lắp kín `100..359` → nhảy vọt lên `Ack = 360`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết Cumulative ACK theo dòng byte (Đáp án D)',
          items: [
            '**Sau Segment 1 (`Seq = 100, Len = 120`):** Nhận đủ byte `100..219` ⇒ gửi **`Ack = 100 + 120 = 220`**.',
            '**Sau Segment 3 (`Seq = 300, Len = 60`):** Vì Segment 2 (`220..299`) bị mất, B đệm tạm byte `300..359` nhưng vẫn gửi Duplicate **`Ack = 220`** (byte đầu tiên còn thiếu).',
            '**Sau bản truyền lại Segment 2 (`Seq = 220, Len = 80`):** Ghép liền mạch với Segment 3 trong bộ đệm (`100..359`) ⇒ gửi **`Ack = 300 + 60 = 360`**. Loại **A, C** (nhầm Individual ACK); loại **B** (nhầm byte cuối thay vì byte tiếp theo).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Seq/Ack',
    },
    {
      id: 'mock-csc10008-e1-q17',
      number: 17,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP có $\text{EstimatedRTT} = 80\ \text{ms}$ và $\text{DevRTT} = 8\ \text{ms}$ (với các hệ số chuẩn $\alpha = 0.125$, $\beta = 0.25$). Nếu phép đo mới ghi nhận $\text{SampleRTT} = 120\ \text{ms}$, giá trị mới của $(\text{EstimatedRTT},\ \text{DevRTT},\ \text{TimeoutInterval})$ theo chuẩn Kurose–Ross / RFC 6298 lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$85\ \text{ms}$ · $14.75\ \text{ms}$ · $144\ \text{ms}$`, isCorrect: true },
        { label: 'B', text: String.raw`$85\ \text{ms}$ · $16.00\ \text{ms}$ · $149\ \text{ms}$`, isCorrect: false },
        { label: 'C', text: String.raw`$85\ \text{ms}$ · $14.75\ \text{ms}$ · $99.75\ \text{ms}$`, isCorrect: false },
        { label: 'D', text: String.raw`$90\ \text{ms}$ · $13.50\ \text{ms}$ · $144\ \text{ms}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Cập nhật $\text{EstimatedRTT}_{\text{new}} = 0.875 \times 80 + 0.125 \times 120 = 85\ \text{ms}$ trước.`,
        String.raw`Dùng $\text{EstimatedRTT}_{\text{new}} = 85$ để tính $\text{DevRTT}_{\text{new}}$, sau đó tính $\text{TimeoutInterval} = \text{EstimatedRTT}_{\text{new}} + 4\,\text{DevRTT}_{\text{new}}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính EWMA cho EstimatedRTT, DevRTT và TimeoutInterval',
          formula: String.raw`\begin{aligned}
\text{EstimatedRTT}_{\text{new}} &= 0.875 \times 80 + 0.125 \times 120 = 70 + 15 = 85\ \text{ms} \\
\text{DevRTT}_{\text{new}} &= 0.75 \times 8 + 0.25 \times |120 - 85| = 6 + 8.75 = 14.75\ \text{ms} \\
\text{TimeoutInterval} &= 85 + 4 \times 14.75 = 85 + 59 = 144\ \text{ms}
\end{aligned}`,
          condition:
            'Chọn A. Loại B (dùng nhầm EstimatedRTT cũ = 80 khi tính DevRTT); loại C (quên nhân 4 trước DevRTT); loại D (dùng sai hệ số alpha = 0.25).',
        },
      ],
      pitfalls: [
        'Luôn dùng `EstimatedRTT` **mới** (`85 ms`) trong biểu thức `|SampleRTT - EstimatedRTT|` và không quên hệ số **`4`** ở `TimeoutInterval`.',
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP RTT',
    },
    {
      id: 'mock-csc10008-e1-q18',
      number: 18,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một kết nối TCP bắt đầu ở vòng RTT 1 với $\text{cwnd} = 1\ \text{MSS}$ và $\text{ssthresh} = 8\ \text{MSS}$ (mô hình đơn giản hóa Kurose–Ross). Cuối vòng RTT 8 (khi $\text{cwnd} = 12\ \text{MSS}$), bên gửi nhận được **3 Duplicate ACKs** và sau đó không còn mất gói. Cặp giá trị $(\text{cwnd},\ \text{ssthresh})$ tại **vòng RTT 11** của **TCP Reno** và **TCP Tahoe** lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`TCP Reno: $(6,\ 6)$ · TCP Tahoe: $(4,\ 6)$`, isCorrect: false },
        { label: 'B', text: String.raw`TCP Reno: $(8,\ 6)$ · TCP Tahoe: $(4,\ 6)$`, isCorrect: true },
        { label: 'C', text: String.raw`TCP Reno: $(9,\ 6)$ · TCP Tahoe: $(6,\ 6)$`, isCorrect: false },
        { label: 'D', text: String.raw`TCP Reno: $(8,\ 6)$ · TCP Tahoe: $(3,\ 6)$`, isCorrect: false },
      ],
      thinkingSteps: [
        'Khi gặp 3 Duplicate ACKs tại `cwnd = 12`, cả Reno và Tahoe đều đặt `ssthresh = 12 / 2 = 6 MSS`.',
        'Reno đặt `cwnd = 6` ở RTT 9 và tăng tuyến tính `+1/RTT` (`6 → 7 → 8`); Tahoe đặt `cwnd = 1` ở RTT 9 và tăng mũ Slow Start `×2/RTT` (`1 → 2 → 4`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết cwnd từ RTT 8 đến RTT 11 (Đáp án B)',
          items: [
            '**Trước sự kiện mất gói:** RTT 1→4 (Slow Start): `1, 2, 4, 8`; RTT 5→8 (Congestion Avoidance): `9, 10, 11, 12`.',
            '**Sau 3 Duplicate ACKs (cuối RTT 8):** `ssthresh = 12 / 2 = 6 MSS`.',
            '**TCP Reno (RTT 9 → 11):** vào Congestion Avoidance từ `cwnd = 6` ⇒ RTT 9: `6`, RTT 10: `7`, **RTT 11: `(8, 6)`**.',
            '**TCP Tahoe (RTT 9 → 11):** về Slow Start từ `cwnd = 1` ⇒ RTT 9: `1`, RTT 10: `2`, **RTT 11: `(4, 6)`**. Loại **A** (không tăng Reno); loại **C** (lệch 1 vòng RTT); loại **D** (tăng nhầm Tahoe tuyến tính `+1`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Congestion',
    },

    // ----------------------- CHƯƠNG 4 (CÂU 19–24) ----------------------------
    {
      id: 'mock-csc10008-e1-q19',
      number: 19,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Một **IPv4 Datagram** có tổng chiều dài $3\,800\ \text{bytes}$ (IP Header chuẩn $20\ \text{bytes}$, không có Options) đi qua liên kết có $\text{MTU} = 1\,500\ \text{bytes}$. Gói tin bị phân mảnh thành bao nhiêu mảnh, và bộ thông số ` +
        '`(Total Length, Data, MF, Fragment Offset)` của **mảnh cuối cùng** là bao nhiêu?',
      options: [
        {
          label: 'A',
          text: '`3` mảnh · `Total Length = 860`, `Data = 840`, `MF = 0`, `Offset = 370`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`3` mảnh · `Total Length = 820`, `Data = 820`, `MF = 0`, `Offset = 370`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`3` mảnh · `Total Length = 840`, `Data = 820`, `MF = 0`, `Offset = 370`',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`3` mảnh · `Total Length = 840`, `Data = 820`, `MF = 1`, `Offset = 2960`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Trừ $20\ \text{bytes}$ Header gốc: $D = 3\,800 - 20 = 3\,780\ \text{bytes}$. Payload tối đa mỗi mảnh đầu: $P_{\max} = \lfloor(1\,500 - 20)/8\rfloor \times 8 = 1\,480\ \text{bytes}$.`,
        String.raw`Chia $3\,780 = 1\,480 + 1\,480 + 820 \implies$ mảnh 3 có ` +
          '`Data = 820`, `Total Length = 820 + 20 = 840`, `MF = 0`, `Offset = 2960 / 8 = 370`.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng phân mảnh IPv4 cho Datagram 3800 B qua MTU 1500 B (Đáp án C)',
          headers: ['Mảnh', 'Data (bytes)', 'Total Length (+20 B)', 'MF', 'Fragment Offset (chia 8)'],
          rows: [
            ['Mảnh 1', '`1480` (`0..1479`)', '`1500`', '`1`', '`0`'],
            ['Mảnh 2', '`1480` (`1480..2959`)', '`1500`', '`1`', '`185`'],
            ['**Mảnh 3**', '**`820`** (`2960..3779`)', '**`840`**', '**`0`**', '**`370`**'],
          ],
          content:
            'Chọn **C**. Loại **A** (quên trừ `20 B` Header khỏi `3800 B` gốc); loại **B** (quên cộng `20 B` Header vào `Total Length` của mảnh 3); loại **D** (sai `MF = 1` và quên chia Offset cho `8`).',
        },
      ],
      pitfalls: [
        'Luôn kiểm tra tổng `Total Length` các mảnh: `1500 + 1500 + 840 = 3840 = 3800 + 2 × 20` (thêm đúng 2 Header mới)!',
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv4 Fragmentation',
    },
    {
      id: 'mock-csc10008-e1-q20',
      number: 20,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Chia khối mạng **`192.168.10.0/24`** thành **4 mạng con (subnet) bằng nhau**. Hãy xác định **Subnet Mask mới**, **số địa chỉ host khả dụng mỗi subnet**, và thông tin đầy đủ của **subnet thứ 3** (tính từ subnet thứ 1 bắt đầu ở `.0`):',
      options: [
        {
          label: 'A',
          text: 'Mask `255.255.255.192` (`/26`), `62` hosts/subnet; Subnet #3: `192.168.10.128/26` (Host `.129 – .190`, Broadcast `.191`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Mask `255.255.255.192` (`/26`), `64` hosts/subnet; Subnet #3: `192.168.10.192/26` (Host `.193 – .254`, Broadcast `.255`).',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Mask `255.255.255.224` (`/27`), `30` hosts/subnet; Subnet #3: `192.168.10.64/27` (Host `.65 – .94`, Broadcast `.95`).',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Mask `255.255.255.192` (`/26`), `62` hosts/subnet; Subnet #3: `192.168.10.64/26` (Host `.65 – .126`, Broadcast `.127`).',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Cần $4 = 2^2$ subnet $\implies$ mượn $2$ bit từ ` +
          '`/24` thành `/26` (`255.255.255.192`), Block size ' +
          String.raw`$= 256 - 192 = 64$, số host khả dụng $= 2^6 - 2 = 62$.`,
        'Liệt kê tuần tự 4 subnet: #1 `.0`, #2 `.64`, **#3 `.128`** (Broadcast `.191`), #4 `.192`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **A**. Mượn `2` bit cho Prefix `/26` (`255.255.255.192`), bước nhảy `64`, mỗi subnet có `62` host hợp lệ. Subnet thứ 3 bắt đầu tại `(3 - 1) × 64 = 128` (`192.168.10.128/26`, Host `.129–.190`, Broadcast `.191`). Loại **B** (quên trừ 2 và nhầm sang subnet #4); loại **C** (mượn thừa 3 bit); loại **D** (nhầm sang subnet #2).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.4 Subnetting',
    },
    {
      id: 'mock-csc10008-e1-q21',
      number: 21,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Sử dụng kỹ thuật **VLSM** (cấp phát nối tiếp tối ưu theo thứ tự giảm dần số host) để chia mạng **`192.168.10.0/24`** cho 3 phòng ban: **Phòng A cần `100` hosts**, **Phòng B cần `50` hosts**, **Phòng C cần `25` hosts**. Địa chỉ mạng con tối ưu của **Phòng C** và khối IP còn dư là gì?',
      options: [
        {
          label: 'A',
          text: 'Phòng C: `192.168.10.192/26` (Broadcast `.255`); không còn dư IP.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Phòng C: `192.168.10.160/27` (Broadcast `.191`); còn dư `64` IP (`192.168.10.192/26`).',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Phòng C: `192.168.10.192/28` (Broadcast `.207`); còn dư `48` IP.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Phòng C: `192.168.10.192/27` (Host `.193 – .222`, Broadcast `.223`); còn dư `32` IP (`192.168.10.224/27`).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Chọn prefix nhỏ nhất đủ chứa số host cho từng phòng theo thứ tự giảm dần: `100 → /25` (`128` IP), `50 → /26` (`64` IP), `25 → /27` (`32` IP).',
        'Cấp phát nối tiếp: A = `.0/25` (`.0–.127`), B = `.128/26` (`.128–.191`), **C = `.192/27` (`.192–.223`)**, dư `.224/27` (`32` IP).',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng chia VLSM cho 192.168.10.0/24 (Đáp án D)',
          headers: ['Phòng ban', 'Nhu cầu', 'Network ID / Prefix', 'Subnet Mask', 'Broadcast'],
          rows: [
            ['Phòng A', '100 hosts', '`192.168.10.0/25` (`126` host)', '`255.255.255.128`', '`192.168.10.127`'],
            ['Phòng B', '50 hosts', '`192.168.10.128/26` (`62` host)', '`255.255.255.192`', '`192.168.10.191`'],
            ['**Phòng C**', '25 hosts', '**`192.168.10.192/27`** (`30` host)', '`255.255.255.224`', '**`192.168.10.223`**'],
            ['Còn dư', '32 IP', '`192.168.10.224/27`', '`255.255.255.224`', '`192.168.10.255`'],
          ],
          content:
            'Chọn **D**. Loại **A** (dùng `/26` cho 25 host gây lãng phí); loại **B** (chồng lấn với Phòng B `.128–.191`); loại **C** (`/28` chỉ có `14 < 25` host).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.4 VLSM',
    },
    {
      id: 'mock-csc10008-e1-q22',
      number: 22,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho địa chỉ **IPv6** đầy đủ 128-bit: `2001:0db8:0000:0000:0042:0000:0000:0000`. Theo quy tắc rút gọn chuẩn hóa **RFC 5952** (bỏ chữ số `0` đầu mỗi nhóm 16-bit và dùng `::` đúng 1 lần thay cho chuỗi nhóm `0` liên tiếp **dài nhất**), dạng rút gọn chuẩn nhất là phương án nào?',
      options: [
        { label: 'A', text: '`2001:db8::42:0:0:0`', isCorrect: false },
        { label: 'B', text: '`2001:db8:0:0:42::`', isCorrect: true },
        { label: 'C', text: '`2001:db8::42::`', isCorrect: false },
        { label: 'D', text: '`201:db8:0:0:42::`', isCorrect: false },
      ],
      thinkingSteps: [
        'Bước 1 — Bỏ chữ số `0` đứng đầu mỗi nhóm 16-bit (giữ ít nhất `1` chữ số `0`, không xóa số `0` ở giữa/cuối): `2001:db8:0:0:42:0:0:0`.',
        'Bước 2 — So sánh độ dài 2 chuỗi nhóm `0` liên tiếp: chuỗi bên trái dài **`2` nhóm** (`0:0`), chuỗi bên phải dài **`3` nhóm** (`0:0:0`) ⇒ theo RFC 5952 bắt buộc thay chuỗi dài nhất bên phải bằng `::` ⇒ `2001:db8:0:0:42::`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Chuẩn hóa rút gọn IPv6 theo RFC 5952 (Đáp án B)',
          items: [
            '**Rút gọn chữ số `0` đầu mỗi nhóm:** `2001:0db8:0000:0000:0042:0000:0000:0000` → `2001:db8:0:0:42:0:0:0`.',
            '**Chọn chuỗi nhóm `0` dài nhất để thay `::`:** Chuỗi cuối gồm `3` nhóm `0` liên tiếp (dài hơn chuỗi `2` nhóm `0` ở giữa) ⇒ thay chuỗi cuối thành `::` cho kết quả chuẩn RFC 5952 là **`2001:db8:0:0:42::`**.',
            'Chọn **B**. Loại **A** (nén chuỗi ngắn hơn `2` nhóm thay vì chuỗi dài nhất `3` nhóm — sai chuẩn RFC 5952); loại **C** (dùng `::` hai lần — bất hợp lệ); loại **D** (xóa nhầm chữ số `0` ở giữa `2001`).',
          ],
        },
      ],
      pitfalls: [
        'Chỉ khi hai chuỗi `0` có độ dài **bằng nhau** mới ưu tiên chuỗi bên trái; khi chuỗi bên phải **dài hơn** (`3 > 2`), RFC 5952 bắt buộc thay chuỗi dài hơn bằng `::`!',
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv6 RFC 5952',
    },
    {
      id: 'mock-csc10008-e1-q23',
      number: 23,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong mạng LAN `192.168.10.0/24` đi ra Internet qua **NAT Router** có địa chỉ WAN `203.162.4.19`, máy trạm `192.168.10.15` dùng cổng nguồn `4100` gửi yêu cầu HTTP tới Web Server `93.184.216.34` cổng `80`. NAT Router ánh xạ phiên này sang cổng WAN `6200`. Bộ địa chỉ `(Src IP:Port → Dst IP:Port)` của gói tin **(1) khi vừa rời NAT Router ra Internet** và **(2) khi gói phản hồi từ Web Server vừa rời NAT Router vào lại mạng LAN** lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: '(1) `192.168.10.15:4100 → 93.184.216.34:80` · (2) `93.184.216.34:80 → 203.162.4.19:6200`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(1) `203.162.4.19:6200 → 93.184.216.34:80` · (2) `203.162.4.19:6200 → 192.168.10.15:4100`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(1) `203.162.4.19:6200 → 93.184.216.34:80` · (2) `93.184.216.34:80 → 192.168.10.15:4100`',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '(1) `203.162.4.19:4100 → 93.184.216.34:6200` · (2) `93.184.216.34:80 → 192.168.10.15:6200`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chiều đi ra WAN: NAT **chỉ đổi Source** `(LAN IP:Port → WAN IP:WAN Port)` và giữ nguyên Destination của Web Server.',
        'Chiều phản hồi vào LAN: NAT tra bảng dịch **chỉ đổi Destination** `(WAN IP:WAN Port → LAN IP:Port)` và giữ nguyên Source của Web Server.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **C**. Bảng NAT lưu ánh xạ `203.162.4.19:6200 ↔ 192.168.10.15:4100`. Gói ra WAN mang `203.162.4.19:6200 → 93.184.216.34:80`; gói phản hồi về LAN mang `93.184.216.34:80 → 192.168.10.15:4100`. Loại **A** (lấy nhầm gói trước khi qua NAT); loại **B** (NAT không đổi Source IP của Web Server); loại **D** (đổi nhầm cổng đích).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 NAT/PAT',
    },
    {
      id: 'mock-csc10008-e1-q24',
      number: 24,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho địa chỉ **IPv6** đầy đủ 128-bit: `2001:0db8:0000:0000:0050:0000:0000:000a`. Cách rút gọn **hợp lệ và chuẩn hóa** nhất (theo quy tắc rút gọn IPv6) là phương án nào?',
      options: [
        { label: 'A', text: '`2001:db8::50:0:0:a`', isCorrect: true },
        { label: 'B', text: '`2001:db8::50::a`', isCorrect: false },
        { label: 'C', text: '`2001:db8::5:0:0:a`', isCorrect: false },
        { label: 'D', text: '`201:db8::50:0:0:a`', isCorrect: false },
      ],
      thinkingSteps: [
        'Bỏ các chữ số `0` đứng **đầu** mỗi nhóm 16-bit (không xóa số `0` ở giữa/cuối): `2001:db8:0:0:50:0:0:a`.',
        'Chỉ được thay tối đa **1 lần** bằng `::`; vì hai cụm `0:0` dài bằng nhau (2 nhóm), chọn cụm bên trái ⇒ `2001:db8::50:0:0:a`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **A (`2001:db8::50:0:0:a`)**. Loại **B** (dùng `::` tới 2 lần — bất hợp lệ tuyệt đối); loại **C** (xóa nhầm số `0` ở cuối nhóm `0050` thành `5`); loại **D** (xóa nhầm số `0` ở giữa nhóm `2001` thành `201`).',
        },
      ],
      pitfalls: [
        'Tuyệt đối không dùng hai dấu `::` trong cùng một địa chỉ IPv6 và không bao giờ xóa chữ số `0` ở giữa hoặc cuối nhóm hex!',
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv6 Compression',
    },

    // ----------------------- CHƯƠNG 5 (CÂU 25–30) ----------------------------
    {
      id: 'mock-csc10008-e1-q25',
      number: 25,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Áp dụng thuật toán phát hiện lỗi **CRC** với chuỗi dữ liệu $D = \texttt{1100101}$ ($7\ \text{bit}$) và chuỗi bit sinh $G = \texttt{1011}$ (tương ứng đa thức sinh $G(x) = x^3 + x + 1$, bậc $r = 3$). Phần dư CRC $R$ ($3\ \text{bit}$) và khung truyền đi $T$ lần lượt là gì?`,
      options: [
        { label: 'A', text: String.raw`$R = \texttt{110}$, $T = \texttt{1100101110}$`, isCorrect: false },
        { label: 'B', text: String.raw`$R = \texttt{011}$, $T = \texttt{1100101011}$`, isCorrect: false },
        { label: 'C', text: String.raw`$R = \texttt{0010}$, $T = \texttt{11001010010}$`, isCorrect: false },
        { label: 'D', text: String.raw`$R = \texttt{010}$, $T = \texttt{1100101010}$`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Chuỗi sinh $G = \texttt{1011}$ có $4$ bit nên bậc $r = 3 \implies$ thêm đúng $3$ bit ` +
          '`0` vào sau `D`: `1100101000` (loại ngay C vì `R` có 4 bit).',
        'Chia modulo-2 (dùng XOR, không mượn) cho `1011` rồi giữ đủ đúng 3 bit dư cuối cùng (đệm `0` đầu nếu cần).',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Phép chia modulo-2 (XOR) 1100101000 cho G = 1011 (Đáp án D)',
          language: 'plaintext',
          code: `So bi chia D*2^3 = 1100101000, G = 1011 (r = 3):
Buoc 1: 1100 XOR 1011 = 0111  -> ha 1    -> 1111
Buoc 2: 1111 XOR 1011 = 0100  -> ha 0    -> 1000
Buoc 3: 1000 XOR 1011 = 0011  -> ha 1, 0 -> 1110
Buoc 4: 1110 XOR 1011 = 0101  -> ha 0    -> 1010
Buoc 5: 1010 XOR 1011 = 0001  -> ha 0    -> 0010 -> lay 3 bit du R = 010`,
        },
        {
          type: 'text',
          content:
            'Chọn **D (`R = 010`, `T = 1100101010`)**. Kiểm chứng: chia `1100101010` cho `1011` theo modulo-2 cho số dư `000`. Loại **A, B** (XOR sai bước); loại **C** (nhầm độ dài `R` bằng `4` thay vì `r = 3`).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.5 CRC',
    },
    {
      id: 'mock-csc10008-e1-q26',
      number: 26,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong **Mã Hamming (7, 4) quy ước Chẵn (Even Parity)** đánh số vị trí từ trái sang phải `1..7` (`p1, p2, d3, p4, d5, d6, d7`), bên nhận thu được từ mã **`1110110`** (biết có tối đa 1 bit lỗi). Bit bị lỗi nằm ở **vị trí nào** và **chuỗi dữ liệu gốc 4 bit (`d3 d5 d6 d7`)** sau khi sửa là gì?',
      options: [
        { label: 'A', text: 'Lỗi tại vị trí `6` · Dữ liệu gốc `1100`', isCorrect: false },
        { label: 'B', text: 'Lỗi tại vị trí `3` · Dữ liệu gốc `0110`', isCorrect: true },
        { label: 'C', text: 'Lỗi tại vị trí `5` · Dữ liệu gốc `1010`', isCorrect: false },
        { label: 'D', text: 'Không có lỗi · Dữ liệu gốc `1110`', isCorrect: false },
      ],
      thinkingSteps: [
        'Gán `b1..b7 = 1 1 1 0 1 1 0`. Kiểm tra Even Parity cho 3 nhóm `P1 (1,3,5,7)`, `P2 (2,3,6,7)`, `P4 (4,5,6,7)`.',
        'Ghép Syndrome theo thứ tự trọng số giảm dần `(c4 c2 c1)_2` để tìm vị trí bit lỗi, đảo bit đó rồi rút `(d3, d5, d6, d7)`.',
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính Syndrome Hamming(7,4) Even Parity (Đáp án B)',
          formula: String.raw`\begin{aligned}
c_1 &= b_1 \oplus b_3 \oplus b_5 \oplus b_7 = 1 \oplus 1 \oplus 1 \oplus 0 = 1 \\
c_2 &= b_2 \oplus b_3 \oplus b_6 \oplus b_7 = 1 \oplus 1 \oplus 1 \oplus 0 = 1 \\
c_4 &= b_4 \oplus b_5 \oplus b_6 \oplus b_7 = 0 \oplus 1 \oplus 1 \oplus 0 = 0 \\
\text{pos} &= (c_4 c_2 c_1)_2 = (011)_2 = 3
\end{aligned}`,
          condition:
            'Đảo bit b3 (1 -> 0) thu từ mã đúng 1100110 => dữ liệu gốc (d3 d5 d6 d7) = 0110. Chọn B. Loại A (bẫy ghép ngược (c1 c2 c4)_2 = 110 = 6); loại C, D (tính sai parity).',
        },
      ],
      pitfalls: [
        String.raw`Luôn ghép Syndrome theo thứ tự **$(c_4 c_2 c_1)_2$**; ghép ngược $(c_1 c_2 c_4)_2$ sẽ ra nhầm vị trí ` +
          '`6` (bẫy phương án **A**)!',
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Hamming Code',
    },
    {
      id: 'mock-csc10008-e1-q27',
      number: 27,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong quá trình thiết lập kết nối **TCP bắt tay 3 bước (`SYN → SYN-ACK → ACK`)**, Client gửi gói bước 1 `SYN` (`Seq = 1000, Len = 0`) và Server phản hồi bước 2 `SYN-ACK` (`Seq = 5200, Ack = 1001, Len = 0`). Sau đó Client hoàn tất bước 3 bằng gói `ACK` thuần (`Len = 0`), rồi gửi ngay một TCP segment mang **`400` bytes dữ liệu đầu tiên** và được Server gửi gói `ACK` (`Len = 0`) xác nhận. Bộ giá trị đúng của **(1) gói bước 3 (`ACK` thuần)**, **(2) segment `400` bytes của Client**, và **(3) gói `ACK` xác nhận của Server** lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: '(1) `ACK=1 (SYN=0), Seq=1001, Ack=5201` · (2) `ACK=1, Seq=1001, Ack=5201` · (3) `ACK=1, Seq=5201, Ack=1401`',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '(1) `ACK=1 (SYN=0), Seq=1001, Ack=5201` · (2) `ACK=1, Seq=1002, Ack=5201` · (3) `ACK=1, Seq=5201, Ack=1402`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(1) `SYN=1, ACK=1, Seq=1001, Ack=5200` · (2) `ACK=1, Seq=1001, Ack=5200` · (3) `ACK=1, Seq=5200, Ack=1401`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '(1) `ACK=1 (SYN=0), Seq=1000, Ack=5201` · (2) `ACK=1, Seq=1000, Ack=5201` · (3) `ACK=1, Seq=5201, Ack=1400`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Cờ `SYN` tiêu tốn **`1` số thứ tự ảo** ở cả hai chiều (`1000 → 1001` cho Client và `5200 → 5201` cho Server), còn gói `ACK` thuần (`Len = 0, SYN = 0, FIN = 0`) tiêu tốn **`0` số thứ tự**!',
        'Do đó segment `400` bytes đầu tiên của Client vẫn bắt đầu tại `Seq = 1001` (gồm các byte `1001..1400`), nên Server trả `Ack = 1001 + 400 = 1401`.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Truy vết đầy đủ TCP 3-Way Handshake + 400 bytes đầu tiên (Đáp án A)',
          headers: ['Bước', 'Chiều', 'Cờ bật', 'Seq', 'Ack', 'Payload (Len)'],
          rows: [
            ['Bước 1', 'Client → Server', '`SYN=1`', '`1000`', '—', '`0 B` (`SYN` tốn `1`)'],
            ['Bước 2', 'Server → Client', '`SYN=1, ACK=1`', '`5200`', '`1001`', '`0 B` (`SYN` tốn `1`)'],
            ['**Bước 3 (1)**', 'Client → Server', '**`ACK=1` (`SYN=0`)**', '**`1001`**', '**`5201`**', '`0 B` (`ACK` tốn `0`)'],
            ['**Dữ liệu (2)**', 'Client → Server', '**`ACK=1`**', '**`1001`**', '**`5201`**', '`400 B` (`1001..1400`)'],
            ['**Xác nhận (3)**', 'Server → Client', '**`ACK=1`**', '**`5201`**', '**`1401`**', '`0 B` (`1001 + 400`)'],
          ],
          content:
            'Chọn **A**. Loại **B** (bẫy nhầm gói `ACK` thuần ở bước 3 tiêu tốn `1` số thứ tự làm lệch thành `1002/1402`); loại **C** (quên `SYN` của Server tốn `1` số thứ tự và bật thừa `SYN=1` ở bước 3); loại **D** (quên `SYN` của Client tốn `1` số thứ tự).',
        },
      ],
      pitfalls: [
        'Bẫy kinh điển nhất của TCP Handshake: gói `ACK` thuần bước 3 tiêu tốn **`0` số thứ tự**, nên segment dữ liệu đầu tiên ngay sau đó giữ nguyên **`Seq = ISN_client + 1 = 1001`** chứ KHÔNG tăng lên `1002`!',
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP 3-Way Handshake',
    },
    {
      id: 'mock-csc10008-e1-q28',
      number: 28,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Dựa theo tài liệu `MMT.pdf` (tr. 33 & 38–39) về **3 chế độ chuyển mạch của Switch**, lý do sắp xếp địa chỉ trong **khung Ethernet**, và sự khác biệt giữa **Bridge** với **Switch**, phát biểu nào sau đây **ĐÚNG**?',
      options: [
        {
          label: 'A',
          text: 'Chế độ **Cut-through** đọc đủ toàn bộ khung và kiểm tra `CRC-32` trước khi chuyển tiếp; còn **Bridge** có khả năng tự tìm đường đi tối ưu khi giữa hai nhánh có nhiều tuyến song song.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khung Ethernet đặt `Src MAC` đứng trước `Dest MAC` giống gói tin IP; chế độ **Fragment-free** chỉ đọc `14 bytes` đầu tiên rồi đẩy đi ngay không kiểm tra độ dài khung.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Khung Ethernet đặt **`Dest MAC` đứng trước `Src MAC`** để Switch ở chế độ **Cut-through** chỉ cần đọc **`14 bytes` đầu** (`8 B` Preamble + `6 B` `Dest MAC`) là chuyển tiếp ngay (nhanh nhưng không kiểm lỗi); **Store-and-forward** đọc hết khung và kiểm lỗi `FCS`; **Fragment-free** đọc `64 bytes` đầu; còn **Switch** là một **Bridge nhiều cổng** dùng bảng **CAM**, hỗ trợ full-duplex (trong khi **Bridge** chỉ nối 2 nhánh vật lý và không tìm được đường tối ưu).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi máy gửi và máy nhận nằm trên **cùng một nhánh mạng (segment)**, **Bridge** vẫn chuyển khung sang nhánh còn lại; còn **Switch Layer 2** hoạt động ở Tầng 1 nên không duy trì bảng ánh xạ địa chỉ MAC.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 33 & 39: `Dest MAC` đặt trước `Src MAC` riêng ở Tầng Data Link để **Cut-through** chỉ đọc `14 bytes` (`8 B` Preamble + `6 B` `Dest MAC`) là chuyển đi ngay; **Store-and-forward** đọc toàn bộ khung và kiểm lỗi `FCS`; **Fragment-free** đọc `64 bytes` đầu.',
        'Đối chiếu `MMT.pdf` tr. 38–39: **Bridge** nối 2 nhánh, hủy khung nếu trạm nhận cùng segment, không tìm đường tối ưu; **Switch** là Bridge nhiều cổng dùng bảng **CAM (`MAC–Port`)**, hỗ trợ full-duplex.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **C**. Loại **A** (đảo ngược Cut-through với Store-and-forward, đồng thời Bridge không tìm được đường đi tối ưu); loại **B** (khung Ethernet đặt `Dest MAC` trước `Src MAC`, còn `14 bytes` là của Cut-through chứ không phải Fragment-free `64 bytes`); loại **D** (Bridge hủy khung cùng segment và Switch hoạt động ở Tầng 2/3 với bảng CAM).',
        },
      ],
      pitfalls: [
        'Phân biệt thứ tự địa chỉ theo tầng (`MMT.pdf` tr. 33): Tầng 4 (`Src Port → Dst Port`), Tầng 3 (`Src IP → Dst IP`), riêng **Tầng 2 Ethernet (`Dest MAC → Src MAC`)** để tối ưu chế độ Cut-through `14 bytes`!',
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Switch Modes & Bridge',
    },
    {
      id: 'mock-csc10008-e1-q29',
      number: 29,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Xét sơ đồ mạng dưới đây khi `Host A` gửi một gói tin IP tới `Host B` (ở khác subnet, không dùng NAT). Bộ địa chỉ `(Src MAC, Dst MAC, Src IP, Dst IP)` của khung Ethernet trên **Chặng 1 (`A → Switch → R`)** và **Chặng 2 (`R → B`)** lần lượt là gì?',
      promptDiagram: `flowchart LR
    A["Host A (IP_A | MAC_A)"] --- SW["Switch (L2)"]
    SW --- R["Router R (Trai: MAC_R1 | Phai: MAC_R2)"]
    R --- B["Host B (IP_B | MAC_B)"]`,
      options: [
        {
          label: 'A',
          text: 'Chặng 1: `(MAC_A, MAC_B, IP_A, IP_B)` · Chặng 2: `(MAC_A, MAC_B, IP_A, IP_B)`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Chặng 1: `(MAC_A, MAC_R1, IP_A, IP_R1)` · Chặng 2: `(MAC_R2, MAC_B, IP_R2, IP_B)`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Chặng 1: `(MAC_A, MAC_SW, IP_A, IP_B)` · Chặng 2: `(MAC_R1, MAC_B, IP_A, IP_B)`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Chặng 1: `(MAC_A, MAC_R1, IP_A, IP_B)` · Chặng 2: `(MAC_R2, MAC_B, IP_A, IP_B)`',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Không có NAT nên cặp `(Src IP, Dst IP) = (IP_A, IP_B)` **giữ nguyên** suốt từ đầu tới cuối; Switch L2 trong suốt không đổi MAC hay IP.',
        'Địa chỉ MAC đổi qua mỗi chặng Router: Chặng 1 đi tới Default Gateway (`MAC_A → MAC_R1`), Chặng 2 rời cổng phải Router tới B (`MAC_R2 → MAC_B`).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **D**. Vì `B` ở khác subnet, `A` dùng ARP hỏi MAC của cổng Default Gateway (`MAC_R1`), đi qua Switch không đổi MAC; khi tới `Router R`, Router tháo khung cũ và đóng khung mới với `Src MAC = MAC_R2`, `Dst MAC = MAC_B`, trong khi giữ nguyên `Src IP = IP_A` và `Dst IP = IP_B`. Loại **A** (A không biết và không ghi `MAC_B`); loại **B** (đổi nhầm IP đầu-cuối); loại **C** (Switch L2 trong suốt không thay MAC và sai cổng ra `MAC_R1`).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.5 MAC/IP & ARP',
    },
    {
      id: 'mock-csc10008-e1-q30',
      number: 30,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong kịch bản tổng hợp **"A Day in the Life of a Web Page Request"**, một laptop lần đầu cắm dây vào mạng LAN (chưa có IP, bảng ARP và DNS cache đều rỗng), sau đó người dùng mở trình duyệt gõ `http://www.google.com`. Thứ tự **ĐÚNG** của 5 pha giao thức diễn ra từ đầu đến khi nhận được trang HTML là gì?',
      options: [
        {
          label: 'A',
          text: '`DNS` → `DHCP` → `ARP` → `TCP 3-Way Handshake` → `HTTP GET/Reply`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`DHCP (DORA)` → `ARP (hỏi MAC Default Gateway)` → `DNS Query/Reply` → `TCP 3-Way Handshake` → `HTTP GET/Reply`',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '`ARP` → `DHCP (DORA)` → `TCP 3-Way Handshake` → `DNS Query/Reply` → `HTTP GET/Reply`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`DHCP (DORA)` → `DNS Query/Reply` → `ARP (hỏi MAC Web Server Google)` → `TCP 3-Way Handshake` → `HTTP GET/Reply`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chưa có IP thì bước 1 bắt buộc là **DHCP** (xin IP, Subnet Mask, Gateway IP, DNS IP).',
        'Muốn gửi truy vấn DNS ra ngoài subnet thì bước 2 phải chạy **ARP** hỏi **MAC của Default Gateway** → bước 3 **DNS** lấy IP Google → bước 4 **TCP Handshake** → bước 5 **HTTP GET/Reply**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            'Chọn **B**. Trình tự logic bắt buộc: (1) `DHCP` cấp IP/Mask/Gateway/DNS; (2) `ARP` phân giải IP Gateway sang MAC Gateway để đóng Ethernet frame gửi ra ngoài LAN; (3) `DNS` phân giải `www.google.com` sang IP; (4) `TCP 3-Way Handshake` mở kết nối tới cổng `80`; (5) `HTTP GET/Reply` tải trang web. Loại **A, C** (sai thứ tự phụ thuộc); loại **D** (không thể gửi DNS ra ngoài khi chưa có MAC Gateway và ARP không đi qua Router tới Google).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Day in the Life',
    },

    // =========================================================================
    // PHẦN II — TRẮC NGHIỆM NHIỀU LỰA CHỌN (CÂU 31–80 · 0.125đ/câu = 6.25đ)
    // =========================================================================

    // ----------------------- CHƯƠNG 1 (CÂU 31–39 · 9 CÂU) --------------------
    {
      id: 'mock-csc10008-e1-q31',
      number: 31,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cấu trúc Internet, phân loại mạng và hai chức năng trong Network Core:',
      options: [
        {
          label: 'A',
          text: 'Internet tổ chức phân cấp gồm **Tier-1 ISP**, **Tier-2 ISP** và **Tier-3 / Local ISP**; tại Việt Nam các ISP kết nối qua trạm trung chuyển **VNIX** ở Hà Nội và TP.HCM.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Routing (Định tuyến)** là hành động toàn cục xác định đường đi từ nguồn đến đích, còn **Forwarding (Chuyển tiếp)** là hành động cục bộ tại router đẩy gói tin từ cổng vào sang cổng ra phù hợp.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Mạng **WAN** luôn có tốc độ cao hơn, chi phí thấp hơn và ít lỗi hơn mạng **LAN**.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Extranet** là mạng nội bộ (Intranet) nhưng cho phép đối tác bên ngoài truy cập vào thông qua cơ chế **chứng thực (authentication)**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu từng ý với `01 - Overview.pdf`: Internet phân cấp ISP + VNIX (A đúng), Routing toàn cục vs Forwarding cục bộ (B đúng), Extranet = Intranet có xác thực cho bên ngoài (D đúng).',
        'C đảo ngược hoàn toàn đặc tính của LAN (tốc độ cao, rẻ, ít lỗi) và WAN (chậm hơn, đắt, nhiều lỗi hơn).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác lý thuyết cấu trúc Internet phân cấp, định nghĩa Routing/Forwarding và phân loại Intranet/Extranet.',
            '**C — SAI:** Mạng **LAN** mới có tốc độ cao, chi phí thấp và ít lỗi; mạng **WAN** trải rộng quốc gia/quốc tế nên chậm hơn, đắt hơn và nhiều lỗi hơn.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Tổng quan',
    },
    {
      id: 'mock-csc10008-e1-q32',
      number: 32,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Kiểu truyền dữ liệu**, **Giao thức mạng (Protocol)** và **Các tổ chức chuẩn hóa viễn thông**:',
      options: [
        {
          label: 'A',
          text: 'Một giao thức mạng gồm **3 yếu tố cốt lõi**: **Syntax** (cú pháp/định dạng thông điệp), **Semantics** (ngữ nghĩa và hành động tương ứng) và **Timing** (thời điểm, thứ tự và tốc độ trao đổi).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Kiểu truyền **Multicast** gửi gói tin từ 1 node nguồn đến **duy nhất 1 node bất kỳ gần nhất** trong một nhóm, còn **Anycast** gửi cho tất cả mọi thành viên trong nhóm.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Các chuẩn giao thức và mạng viễn thông tiêu biểu được xây dựng bởi các tổ chức như **IEEE, ANSI, TIA, EIA, ITU-T**, trong khi **ICANN** quản lý phân bổ khối địa chỉ IP và hệ thống DNS gốc.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Kiểu truyền **Broadcast** chỉ gửi dữ liệu từ 1 node nguồn tới đúng 1 node đích duy nhất có địa chỉ cụ thể.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra 3 yếu tố Protocol (`Syntax, Semantics, Timing`) và danh sách tổ chức chuẩn hóa từ `01 - Overview.pdf` Slide 19 (`IEEE, ANSI, TIA, EIA, ITU-T`) & `ICANN` → A, C đúng.',
        'B đảo ngược **Multicast** (1 → cả nhóm) với **Anycast** (1 → 1 đại diện bất kỳ trong nhóm); D mô tả **Unicast**, không phải Broadcast.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp chuẩn định nghĩa 3 yếu tố giao thức và các tổ chức chuẩn hóa viễn thông (`IEEE, ANSI, TIA, EIA, ITU-T`, `ICANN`).',
            '**B — SAI:** Đảo ngược định nghĩa Multicast (1–group) và Anycast (1–one-of-many).',
            '**D — SAI:** Truyền `1 → 1` là **Unicast**; **Broadcast** là truyền `1 → tất cả` các node trong cùng vùng mạng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Tổ chức & Giao thức',
    },
    {
      id: 'mock-csc10008-e1-q33',
      number: 33,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi so sánh **Chuyển mạch mạch (Circuit Switching)** và **Chuyển mạch gói (Packet Switching)**:',
      options: [
        {
          label: 'A',
          text: '**Circuit Switching** thiết lập mạch riêng và dành riêng tài nguyên suốt cuộc gọi (tiêu biểu là mạng điện thoại **PSTN**), nên không bị tắc nghẽn khi mạch đã thiết lập nhưng lãng phí băng thông lúc im lặng.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong chuyển mạch mạch, **FDMA** chia thời gian thành các khe tuần hoàn (cần đồng bộ thời gian chặt), còn **TDMA** chia phổ tần số thành các băng tần con cố định.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Packet Switching** chia dữ liệu thành các gói mang Header, dùng cơ chế **Store-and-Forward** và **Statistical Multiplexing** nên tận dụng băng thông hiệu quả cho lưu lượng rời rạc (*bursty*).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Nhược điểm của **Packet Switching** là có thể xảy ra tắc nghẽn, trễ hàng đợi, mất gói, tốn overhead cho Header mỗi gói và các gói có thể đến sai thứ tự.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A, C, D nêu đúng bản chất ưu/nhược điểm của Circuit Switching và Packet Switching.',
        'B tráo đổi tên chữ cái **F**DMA (Frequency — tần số, AMPS) và **T**DMA (Time — khe thời gian, GSM).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Phản ánh chính xác bảng so sánh Circuit Switching vs Packet Switching.',
            '**B — SAI:** **FDMA** chia theo **tần số** (*Frequency*), còn **TDMA** chia theo **khe thời gian** (*Time*) và đòi hỏi đồng bộ thời gian chặt.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Chuyển mạch',
    },
    {
      id: 'mock-csc10008-e1-q34',
      number: 34,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **các khái niệm cơ bản mạng máy tính** (`LAN/MAN/WAN`, `Intranet/Extranet/Internet` và 4 kiểu truyền dữ liệu theo `MMT.pdf` tr. 4–5):',
      options: [
        {
          label: 'A',
          text: 'Theo phạm vi địa lý, **LAN** (phòng máy/công ty) có tốc độ cao, chi phí thấp, ít lỗi; **MAN** (quận/thành phố) có tốc độ, chi phí và tỷ lệ lỗi ở mức trung bình; **WAN** (quốc gia/quốc tế) có tốc độ thấp hơn, chi phí cao và nhiều lỗi hơn.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Intranet** là mạng mở công khai toàn cầu không cần kiểm soát truy cập, còn **Extranet** chỉ cho phép duy nhất các máy tính nội bộ trong cùng một phòng máy liên lạc với nhau mà không cần xác thực.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trong 4 kiểu truyền dữ liệu, **Anycast** gửi đồng thời tới **tất cả** mọi nút trong mạng LAN, còn **Unicast** gửi tới một nhóm nút đã đăng ký chung địa chỉ nhóm.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Theo phạm vi hoạt động, **Intranet** là mạng nội bộ, **Extranet** là mạng nội bộ cho phép đối tác bên ngoài truy cập qua **xác thực**, còn **Internet** là mạng toàn cầu; theo kiểu truyền: **Unicast** (`1 → 1`), **Broadcast** (`1 → tất cả`), **Multicast** (`1 → cả nhóm`) và **Anycast** (`1 → 1 nút đại diện trong nhóm`).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A và D khớp hoàn toàn bảng phân loại `LAN/MAN/WAN`, `Intranet/Extranet/Internet` và 4 kiểu truyền (`Unicast/Broadcast/Multicast/Anycast`) trong `MMT.pdf` tr. 4.',
        'B tráo đổi khái niệm `Internet`/`Intranet`/`Extranet`; C tráo đổi `Anycast` với `Broadcast` và `Unicast` với `Multicast`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Chính xác theo phân loại mạng theo địa lý (`LAN/MAN/WAN`), theo phạm vi hoạt động (`Intranet/Extranet/Internet`) và 4 phương thức truyền dữ liệu (`Unicast, Broadcast, Multicast, Anycast`).',
            '**B — SAI:** Mạng công khai toàn cầu là **Internet**; **Intranet** là mạng nội bộ và **Extranet** mở rộng có xác thực cho đối tác bên ngoài.',
            '**C — SAI:** Truyền `1 → tất cả` là **Broadcast**, `1 → cả nhóm` là **Multicast**, còn **Unicast** là `1 → 1` và **Anycast** là `1 → 1 nút trong nhóm`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Khái niệm cơ bản',
    },
    {
      id: 'mock-csc10008-e1-q35',
      number: 35,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét 4 thành phần độ trễ nút mạng ($d_{\text{nodal}}$) và hiện tượng mất gói tin:`,
      options: [
        {
          label: 'A',
          text: String.raw`Độ trễ truyền dẫn $d_{\text{trans}} = L/R$ là thời gian đẩy toàn bộ $L$ bit của gói tin lên đường truyền tốc độ $R$ và **không** phụ thuộc vào chiều dài dây dẫn $d$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Độ trễ lan truyền $d_{\text{prop}} = d/s$ là thời gian 1 tín hiệu/bit di chuyển dọc theo môi trường truyền và **không** giảm đi khi ta nâng băng thông đường truyền $R$ lên gấp đôi.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Độ trễ hàng đợi $d_{\text{queue}}$ biến động mạnh theo cường độ lưu lượng $I = La/R$; khi $I > 1$ thì hàng đợi phình to và gây **mất gói (Packet Loss)** khi bộ đệm tràn.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Jitter** là tổng chiều dài tối đa của dây dẫn vật lý nối giữa nguồn và đích, đo bằng mét.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra A, B, C: đúng hoàn toàn bản chất độc lập của `d_trans = L/R`, `d_prop = d/s` và sự bùng nổ của `d_queue` / Packet Loss khi `La/R > 1`.',
        'D sai hoàn toàn: **Jitter** là **sự biến thiên độ trễ** giữa các gói tin liên tiếp (đo bằng `ms`), rất quan trọng cho VoIP/video thời gian thực.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Tách bạch chính xác các biến phụ thuộc của 4 thành phần trễ và cơ chế Packet Loss.',
            '**D — SAI:** **Jitter** là độ biến thiên độ trễ (chênh lệch trễ giữa các gói liên tiếp), không phải chiều dài dây dẫn.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Độ trễ & Mất gói',
    },
    {
      id: 'mock-csc10008-e1-q36',
      number: 36,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Store-and-Forward**, **Thông lượng (Throughput)** và các **lệnh chẩn đoán mạng**:',
      options: [
        {
          label: 'A',
          text: String.raw`Truyền $P$ gói tin kích thước $L$ liên tiếp (pipelining) qua $N$ liên kết nối tiếp cùng tốc độ $R$ (bỏ qua $d_{\text{prop}}, d_{\text{proc}}, d_{\text{queue}}$) tốn tổng thời gian $(N + P - 1)\dfrac{L}{R}$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Nếu $10$ kết nối chia sẻ chung đường trục lõi $R = 100\ \text{Mbps}$, với $R_s = 25\ \text{Mbps}$ và $R_c = 15\ \text{Mbps}$, thông lượng trung bình mỗi kết nối là $15\ \text{Mbps}$.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Throughput (Thông lượng thực tế)** luôn lớn hơn hoặc bằng **Bandwidth (Băng thông lý thuyết)** của đường truyền.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Lệnh `ping` đo RTT và tỷ lệ mất gói tới 1 đích; `tracert`/`traceroute` liệt kê từng hop dọc đường đi; còn **`pathping`** kết hợp cả hai để thống kê tỷ lệ mất gói tại từng nút/liên kết trung gian.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A đúng công thức Store-and-Forward pipelining `(N + P - 1) * L/R`; D đúng phân biệt `ping`, `tracert`, `pathping` (Slide 27–29).',
        String.raw`B sai vì nút cổ chai là đường trục chia 10: $\min(25, 15, 100/10) = 10\ \text{Mbps}$; C sai vì Throughput thực tế luôn **nhỏ hơn** Bandwidth lý thuyết.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Chính xác theo công thức Store-and-Forward pipelining và chức năng `ping`/`tracert`/`pathping`.',
            String.raw`**B — SAI:** Đường trục lõi chia đều $100 / 10 = 10\ \text{Mbps}$ là nút cổ chai nên Throughput $= \min(25, 15, 10) = 10\ \text{Mbps}$.`,
            '**C — SAI:** Throughput thực tế luôn nhỏ hơn Bandwidth lý thuyết do overhead, thiết bị và chia sẻ lưu lượng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Throughput & Tools',
    },
    {
      id: 'mock-csc10008-e1-q37',
      number: 37,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi đối chiếu **Mô hình OSI 7 tầng**, **Mô hình TCP/IP** và phạm vi xử lý tầng trên thiết bị mạng:',
      options: [
        {
          label: 'A',
          text: 'Trong mô hình TCP/IP 4 tầng (Cerf & Kahn, 1974), hai tầng **Network** và **Transport** được gộp chung thành tầng **Application**.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Chồng giao thức Internet 5 tầng (Kurose–Ross) **không tách riêng** hai tầng **Presentation (L6)** và **Session (L5)**; nếu ứng dụng cần mã hóa hay đồng bộ phiên thì tầng **Application** tự đảm nhiệm.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong luồng truyền qua `Source → Switch → Router → Destination`, **Switch L2** chỉ xử lý 2 tầng (`Physical, Data Link`), còn **Router** xử lý 3 tầng (`Physical, Data Link, Network`) và đóng lại Frame mới cho chặng tiếp theo.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Công cụ **Wireshark** gồm 2 khối chính: **Packet Capture (`pcap`)** sao chép các Ethernet frame gửi/nhận giữa tầng Link và OS, cùng **Packet Analyzer** giải mã header của từng tầng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A sai vì TCP/IP gộp 3 tầng trên cùng của OSI (**Application, Presentation, Session**) vào tầng Application (giữ riêng Transport và Internet/Network).',
        'B, C, D đều khớp chuẩn `04 - OSI TCP.pdf` và `Introduction.pdf` Slides 1-85, 1-86.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Chính xác về kiến trúc TCP/IP (thiếu L5, L6 riêng), phạm vi tầng của Switch (2 tầng) / Router (3 tầng) và kiến trúc Wireshark.',
            '**A — SAI:** Tầng Application của TCP/IP gộp 3 tầng trên của OSI (`Session, Presentation, Application`), KHÔNG gộp `Transport` và `Network`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.1 OSI vs TCP/IP',
    },
    {
      id: 'mock-csc10008-e1-q38',
      number: 38,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **6 dịch vụ tầng Application theo `MMT.pdf` (tr. 12)**, yêu cầu dịch vụ ánh xạ sang **TCP / UDP** và hệ thống **Port chuẩn**:',
      options: [
        {
          label: 'A',
          text: 'Các dịch vụ **Web (`HTTP/HTTPS`)**, **Email (`SMTP/IMAP/POP3`)** và **Truyền file (`FTP`)** chấp nhận mất gói tin nên sử dụng **UDP** để truyền nhanh nhất có thể.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Theo bảng 6 dịch vụ tầng Application (`MMT.pdf` tr. 12), **Web (`HTTP/HTTPS`)**, **Email (`SMTP/IMAP/POP3`)** và **Truyền file (`FTP`)** không chấp nhận mất dữ liệu nên dùng **TCP** (riêng HTTP/3 chạy trên QUIC/UDP); còn **Voice/Video (`VoIP, Streaming`)**, **Game online** và **DNS** (truy vấn thường) ưu tiên tốc độ/độ trễ thấp nên dùng **UDP**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Số hiệu **Port** dài **16 bit (`0–65535`)** chia 3 dải (`0–1023` Well-known, `1024–49151` Registered, `49152–65535` Dynamic); các cổng chuẩn quan trọng gồm `HTTP (TCP 80)`, `HTTPS (TCP 443)`, `FTP (TCP 21/20)`, `SMTP (TCP 25)`, `POP3 (TCP 110)`, `IMAP (TCP 143)`, `DNS (UDP/TCP 53)` và `DHCP (UDP 67/68)`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Các ứng dụng thời gian thực như **Voice/Video (VoIP)** và **Game tương tác** không hề nhạy cảm với độ trễ thời gian (cho phép trễ hàng chục giây) nhưng tuyệt đối không được mất dù chỉ 1 gói tin.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'B khớp đúng bảng 6 dịch vụ tầng Application và ánh xạ TCP/UDP trong `MMT.pdf` tr. 12; C khớp đúng phân dải Port (`MMT.pdf` tr. 11) và bảng Port chuẩn.',
        'A đảo ngược nhóm TCP và UDP; D đảo ngược hoàn toàn yêu cầu của ứng dụng thời gian thực (nhạy cảm độ trễ `< 100 ms` nhưng chịu được mất gói nhẹ).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác ánh xạ 6 dịch vụ tầng Application sang TCP/UDP (`MMT.pdf` tr. 12) cùng 3 dải Port và bảng Port chuẩn.',
            '**A — SAI:** Web (HTTP/1.1, HTTP/2), Email và FTP đòi hỏi **không mất dữ liệu** nên dùng **TCP**, không dùng UDP.',
            '**D — SAI:** Voice/Video thời gian thực và Game tương tác **nhạy cảm độ trễ** (thường yêu cầu `< 100 ms`) nhưng **chấp nhận mất nhẹ** dữ liệu.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.2 6 Dịch vụ & Port',
    },
    {
      id: 'mock-csc10008-e1-q39',
      number: 39,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Bridge, Switch (L2/L3), VLAN (IEEE 802.1Q) và Router** (`MMT.pdf` tr. 38–40):',
      options: [
        {
          label: 'A',
          text: '**Bridge** (Tầng 2) nối 2 nhánh mạng vật lý, duy trì bảng `MAC – Port` (khởi tạo tự động hoặc thủ công), **hủy khung** nếu máy nhận cùng nhánh với máy gửi nhằm giảm lưu lượng, nhưng **không có khả năng tìm đường đi tối ưu** khi có nhiều tuyến.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Switch Layer 2** mặc định (chưa chia VLAN) tự động cô lập **Broadcast Domain** trên từng cổng nên khung Broadcast từ `Port 1` không bao giờ truyền sang các cổng còn lại.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Router** hoạt động ở Tầng 2 sử dụng địa chỉ MAC và bảng CAM để kết nối các máy trong cùng một mạng LAN, còn **Switch** hoạt động ở Tầng 1 không đọc địa chỉ MAC.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Switch Layer 2** là một Bridge nhiều cổng hỗ trợ **full-duplex**, duy trì **bảng CAM (`Content Addressable Memory`: `MAC – Port`)** với 3 chế độ chuyển mạch (`Store-and-forward`, `Cut-through`, `Fragment-free`); để phân tách **Broadcast Domain**, ta dùng **Router** (Tầng 3), **Switch Layer 3** (tích hợp định tuyến) hoặc chia **VLAN (IEEE 802.1Q)** trên Switch.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A mô tả chính xác mọi đặc điểm của **Bridge** trong `MMT.pdf` tr. 38–39; D mô tả chính xác **Switch L2/L3**, bảng **CAM**, 3 chế độ chuyển mạch và 3 giải pháp tách **Broadcast Domain** (`Router`, `Switch L3`, `VLAN 802.1Q`).',
        'B sai vì Switch L2 chưa chia VLAN giữ chung 1 Broadcast Domain (Flooding mọi khung Broadcast); C tráo tầng và sai chức năng của Router và Switch.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn lý thuyết Bridge, Switch L2/L3, bảng CAM, 3 chế độ chuyển mạch và các thiết bị phân tách Broadcast Domain (`MMT.pdf` tr. 38–40).',
            '**B — SAI:** Switch Layer 2 mặc định **không** tách Broadcast Domain (phải cấu hình **VLAN** hoặc dùng **Router / Switch L3**).',
            '**C — SAI:** **Router** ở Tầng 3 xử lý địa chỉ IP nối các mạng logic khác nhau; **Switch L2** ở Tầng 2 dùng địa chỉ MAC và bảng CAM.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.1 Switch, Bridge, VLAN & Router',
    },

    // ----------------------- CHƯƠNG 2 (CÂU 40–50 · 11 CÂU) -------------------
    {
      id: 'mock-csc10008-e1-q40',
      number: 40,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **Kiến trúc Ứng dụng Mạng (Client–Server vs P2P)** và **Dịch vụ của Tầng Giao vận**:',
      options: [
        {
          label: 'A',
          text: 'Trong mô hình **Client–Server**, Server luôn hoạt động (*always-on*) với địa chỉ IP tĩnh, các Client không giao tiếp trực tiếp với nhau và Client luôn là bên khởi tạo kết nối.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Ưu điểm nổi bật của kiến trúc **P2P** là tính **tự mở rộng (*self-scalability*)**: mỗi peer mới tham gia vừa tạo thêm nhu cầu tải, vừa đóng góp thêm băng thông tải lên cho hệ thống.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Giao thức **TCP** đảm bảo đầy đủ 3 dịch vụ: giới hạn độ trễ tối đa (*timing*), băng thông tối thiểu (*minimum throughput*) và mã hóa bảo mật dữ liệu (*security*).',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Các ứng dụng không chấp nhận mất dữ liệu như Web (`HTTP`), truyền tệp (`FTP`) và E-mail (`SMTP`) sử dụng **TCP**, còn ứng dụng thời gian thực chịu mất nhẹ như VoIP hay game tương tác thường dùng **UDP**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A, B, D đúng theo lý thuyết Ch.2 Topic 1.',
        'C rơi trúng bẫy kinh điển: Timing, Minimum Throughput và Security chính là **3 dịch vụ mà TCP KHÔNG cung cấp**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Đúng đặc trưng kiến trúc Client–Server, self-scalability của P2P và yêu cầu ứng dụng.',
            '**C — SAI:** TCP chỉ cung cấp truyền tin cậy, đúng thứ tự, hướng kết nối, Flow Control và Congestion Control; TCP **KHÔNG** đảm bảo timing, minimum throughput hay mã hóa bảo mật (muốn bảo mật phải dùng thêm TLS/SSL).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Kiến trúc Ứng dụng',
    },
    {
      id: 'mock-csc10008-e1-q41',
      number: 41,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về ứng dụng **BitTorrent (P2P)**, **Video Streaming DASH** và mạng phân phối nội dung **CDN**:',
      options: [
        {
          label: 'A',
          text: 'Trong **BitTorrent**, tệp được chia thành các chunk kích thước `256 MB` và peer luôn ưu tiên tải các mảnh phổ biến nhất trước.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Trong **BitTorrent**, máy chủ **tracker** lưu danh sách peer; peer tải mảnh theo chiến lược **`rarest first`** và gửi đi theo cơ chế **`tit-for-tat`** ưu tiên `top-4` peer mỗi `10 s` kèm `optimistic unchoke` mỗi `30 s`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong **DASH** (*Dynamic, Adaptive Streaming over HTTP*), chính **Client** tải tệp *manifest*, tự đo băng thông khả dụng và chủ động chọn mức bitrate phù hợp cho từng chunk video.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Chiến lược CDN **Enter Deep** đặt rất ít cụm máy chủ lớn tại các điểm trao đổi mạng IXP/POP, còn **Bring Home** đặt nhiều cụm nhỏ sâu vào hàng nghìn mạng truy cập ISP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'B đúng các thông số BitTorrent (`tracker`, `rarest first`, `tit-for-tat` top-4/`10 s`, `optimistic unchoke` `30 s`, chunk `256 KB`); C đúng bản chất DASH.',
        'A sai kép (`256 KB` chứ không phải `256 MB`, và `rarest first` chứ không phải phổ biến nhất); D đảo ngược **Enter Deep** và **Bring Home**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác cơ chế BitTorrent và DASH.',
            '**A — SAI:** Chunk BitTorrent chuẩn là **`256 KB`** và chọn mảnh hiếm nhất (**`rarest first`**).',
            '**D — SAI:** Đảo ngược hai triết lý CDN — **Enter Deep** đặt server sâu trong nhiều mạng truy cập ISP (gần user nhất), còn **Bring Home** đặt ít cụm lớn tại POP/IXP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.2 BitTorrent & CDN',
    },
    {
      id: 'mock-csc10008-e1-q42',
      number: 42,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Master Ports của các giao thức tầng Ứng dụng** và **Lập trình Socket (TCP vs UDP)**:',
      options: [
        {
          label: 'A',
          text: 'Cổng chuẩn mặc định trên nền **TCP** gồm: **HTTP (`80`)**, **HTTPS (`443`)**, **SSH (`22`)**, **Telnet (`23`)**, **SMTP (`25`)**, **POP3 (`110`)**, **IMAP (`143`)** và **FTP (`21` Control / `20` Data)**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Để xây dựng một **UDP Server**, lập trình viên bắt buộc phải gọi tuần tự hai hàm `listen()` và `accept()` ngay sau hàm `bind()`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trình tự lời gọi hàm chuẩn phía **TCP Server** trước khi trao đổi dữ liệu là `socket()` → `bind()` → `listen()` → `accept()`, trong đó `accept()` tạo ra một `connectionSocket` riêng cho từng kết nối khách.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Với **Datagram Socket (UDP)**, các bên truyền nhận từng gói độc lập qua `sendto()` và `recvfrom()` mà không cần thiết lập kết nối trước.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A kiểm tra đủ bảng Master Ports (tất cả đều đúng 100%); C và D đúng vòng đời Socket API của TCP Server và UDP.',
        'B sai vì UDP không kết nối nên **không bao giờ** gọi `listen()` và `accept()`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp hoàn toàn bảng cổng chuẩn và trình tự hàm Socket TCP/UDP.',
            '**B — SAI:** Chỉ **TCP Server** mới sử dụng `listen()` và `accept()`; UDP Server dùng `socket() → bind() → recvfrom()/sendto()`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Ports & Socket',
    },
    {
      id: 'mock-csc10008-e1-q43',
      number: 43,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các **HTTP Methods** và **HTTP Status Codes**:',
      options: [
        {
          label: 'A',
          text: 'Phương thức `HEAD` yêu cầu Server trả về **chỉ phần Header** (không kèm Entity Body), thường dùng để kiểm tra tài nguyên hoặc debug; còn `PUT` dùng để tải lên hoặc thay thế toàn bộ tài nguyên tại URI chỉ định.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Mã trạng thái `401 Unauthorized` và `403 Forbidden` thuộc nhóm lỗi phía Server (`5xx`), trong đó `404 Not Found` nghĩa là phiên bản HTTP không được hỗ trợ.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Phương thức `PATCH` dùng để xóa tài nguyên trên Server, còn `DELETE` dùng để cập nhật một phần tài nguyên.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Nhóm `2xx` biểu thị thành công (`200 OK`), `3xx` chuyển hướng/cache (`301`, `304`), `4xx` lỗi Client (`400 Bad Request`, `401`, `403`, `404`), và `5xx` lỗi Server (`500`, `505 HTTP Version Not Supported`).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A và D mô tả chuẩn xác `HEAD`, `PUT` và 4 nhóm mã trạng thái HTTP kinh điển.',
        'B sai vì `401/403/404` thuộc nhóm **`4xx` (Lỗi Client)** và `505` mới là HTTP Version Not Supported; C đảo ngược `PATCH` (cập nhật 1 phần) và `DELETE` (xóa).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Chính xác ý nghĩa các HTTP Methods và phân nhóm mã trạng thái `2xx–5xx`.',
            '**B — SAI:** `401, 403, 404` là lỗi Client (`4xx`); không hỗ trợ phiên bản HTTP là mã **`505`**. ',
            '**C — SAI:** Đảo ngược chức năng của `PATCH` (cập nhật một phần) và `DELETE` (xóa tài nguyên).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 HTTP Methods & Codes',
    },
    {
      id: 'mock-csc10008-e1-q44',
      number: 44,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **Web Cache (Proxy Server)** và quá trình tiến hóa **HTTP/1.1 → HTTP/2 → HTTP/3**:',
      options: [
        {
          label: 'A',
          text: 'Web Cache vừa đóng vai trò **Server** đối với trình duyệt Client, vừa đóng vai trò **Client** đối với Origin Server khi xảy ra *cache miss*.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Khi triển khai Web Cache có tỷ lệ trúng cache $h$, cường độ lưu lượng trên đường truyền truy cập giảm từ $\rho = \dfrac{aL}{R}$ xuống còn $\rho_{\text{cache}} = (1 - h)\dfrac{aL}{R}$, giúp giảm mạnh độ trễ hàng đợi và thời gian phản hồi.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**HTTP/2** chia các đối tượng thành các **frame** truyền xen kẽ (*multiplexing*) trên TCP để giảm HOL blocking ở tầng ứng dụng; còn **HTTP/3** chạy trên **QUIC/UDP**, tích hợp TLS và khắc phục HOL blocking ở tầng giao vận.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Non-persistent HTTP (HTTP/1.0)** tái sử dụng duy nhất 1 kết nối TCP mở sẵn cho mọi đối tượng nên luôn tải trang nhanh hơn Persistent HTTP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A, B, C đúng chuẩn cơ chế Web Cache (`(1 - h)` đi qua access link) và cải tiến của HTTP/2, HTTP/3.',
        'D đảo ngược hoàn toàn: **Persistent HTTP (HTTP/1.1+)** mới giữ chung 1 kết nối TCP, còn Non-persistent (HTTP/1.0) mở kết nối TCP riêng cho từng đối tượng.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Chính xác vai trò kép của Web Cache, hệ số giảm tải `(1 - h)` và điểm mới của HTTP/2, HTTP/3.',
            '**D — SAI:** Non-persistent HTTP đóng kết nối TCP sau mỗi đối tượng (tốn `2 RTT + L/R` cho từng đối tượng), chậm hơn Persistent HTTP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Web Cache & HTTP/2-3',
    },
    {
      id: 'mock-csc10008-e1-q45',
      number: 45,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **HTTP Cookies** và các vấn đề **An toàn mạng / Quyền riêng tư**:',
      options: [
        {
          label: 'A',
          text: 'Cookie tự động mã hóa toàn bộ gói tin HTTP ở tầng Mạng nên có thể thay thế hoàn toàn giao thức HTTPS/TLS.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cơ chế Cookie gồm **4 thành phần**: header `Set-Cookie:` trong HTTP Response, header `Cookie:` trong các HTTP Request sau đó, tệp cookie trên trình duyệt người dùng và CSDL back-end tại Website.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Cookie giúp duy trì phiên đăng nhập, giỏ hàng trên nền HTTP stateless, nhưng **third-party cookies** tiềm ẩn nguy cơ theo dõi quyền riêng tư (*tracking*) và lộ Session Cookie dẫn tới chiếm đoạt phiên (**Session Hijacking**).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Để giảm rủi ro bảo mật cho Cookie, cần truyền qua **HTTPS** và gắn các cờ bảo vệ như **`Secure`** (chỉ gửi qua HTTPS), **`HttpOnly`** (chặn JavaScript đọc nhằm chống XSS) và **`SameSite`** (hạn chế CSRF).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'B (4 thành phần), C (rủi ro tracking & Session Hijacking) và D (cờ `Secure`, `HttpOnly`, `SameSite` + HTTPS) đều đúng chuẩn trọng tâm `Ques.pdf` Ch.2.',
        'A sai vì Cookie chỉ là mã định danh văn bản lưu trạng thái phiên, hoàn toàn **không** mã hóa đường truyền thay thế HTTPS/TLS.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Phản ánh đầy đủ cấu tạo 4 thành phần, nguy cơ an toàn mạng và các cờ bảo vệ Cookie.',
            '**A — SAI:** Cookie không có chức năng mã hóa đường truyền; ngược lại, gửi Cookie trên HTTP không mã hóa rất dễ bị nghe lén đánh cắp phiên.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Cookies & An toàn mạng',
    },
    {
      id: 'mock-csc10008-e1-q46',
      number: 46,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi so sánh giao thức truyền tệp **FTP**, giao thức **HTTP** và giao thức **SMTP**:',
      options: [
        {
          label: 'A',
          text: '**FTP** là giao thức **stateful** (nhớ thư mục hiện hành và trạng thái đăng nhập) hoạt động theo kiểu **out-of-band** với 2 kết nối TCP tách biệt (`21` Control giữ suốt phiên và `20` Data mở riêng trong Active FTP).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**HTTP** là giao thức **Pull** (kéo, gửi mỗi đối tượng trong 1 Response riêng, Entity Body hỗ trợ dữ liệu nhị phân), còn **SMTP** là giao thức **Push** (đẩy, đóng gói nhiều đối tượng trong 1 thông điệp multipart, yêu cầu mã hóa **7-bit ASCII**).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong **FTP**, kết nối điều khiển (`port 21`) chạy trên TCP còn kết nối truyền dữ liệu (`port 20`) chạy trên UDP để tăng tốc độ tải tệp.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Giống như HTTP, **FTP** gửi cả lệnh điều khiển và dữ liệu tệp chung trên một kết nối TCP duy nhất (*in-band*) và hoàn toàn không lưu trạng thái (*stateless*).',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A và B khớp chuẩn bảng so sánh FTP (stateful, out-of-band, TCP 21/20) và HTTP vs SMTP (Pull vs Push, 7-bit ASCII, multipart).',
        'C sai vì cả Control lẫn Data Connection của FTP đều chạy trên **TCP** (truyền file không được mất dữ liệu); D ngược hoàn toàn bản chất FTP.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Chính xác các đặc điểm kỹ thuật của FTP, HTTP và SMTP.',
            '**C — SAI:** Cả hai kết nối của FTP đều sử dụng **TCP** để đảm bảo toàn vẹn tệp tin.',
            '**D — SAI:** FTP là **out-of-band** và **stateful**, trái ngược với HTTP (*in-band*, *stateless*).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.2 FTP & SMTP vs HTTP',
    },
    {
      id: 'mock-csc10008-e1-q47',
      number: 47,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Hệ thống Thư điện tử (E-mail)** gồm **SMTP, POP3 và IMAP**:',
      options: [
        {
          label: 'A',
          text: 'Hệ thống E-mail gồm **3 thành phần chính**: **User Agent**, **Mail Server** (chứa *Mailbox* lưu thư đến và *Message Queue* lưu thư chờ gửi đi) và giao thức **SMTP**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giao thức **POP3 (`TCP 110`)** là giao thức *stateful* giữa các phiên, luôn giữ cấu trúc thư mục trên Mail Server để đồng bộ tự động trên nhiều thiết bị.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Một phiên đẩy thư **SMTP** chuẩn trải qua 3 pha (*Handshaking → Transfer → Closure*) với chuỗi lệnh `HELO` → `MAIL FROM:` → `RCPT TO:` → `DATA` → kết thúc nội dung bằng dòng chứa duy nhất dấu chấm **`CRLF.CRLF`** → `QUIT`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**IMAP (`TCP 143`)** cho phép tải trước tiêu đề/danh sách thư, quản lý thư mục trực tiếp trên Mail Server và đồng bộ trạng thái đọc trên nhiều thiết bị.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (3 thành phần + Mailbox & Message Queue), C (chuỗi lệnh SMTP và `CRLF.CRLF`) và D (IMAP 143) đều đúng 100%.',
        'B gán sai tính năng của **IMAP** sang cho **POP3** (POP3 tải về máy cục bộ, chế độ mặc định *download-and-delete*, *stateless across sessions*).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Phản ánh chuẩn kiến trúc Email, quy trình SMTP và ưu điểm của IMAP.',
            '**B — SAI:** POP3 là *stateless across sessions* và tải thư về máy cục bộ, không đồng bộ cấu trúc thư mục đa thiết bị trên server như IMAP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Email (SMTP/POP3/IMAP)',
    },
    {
      id: 'mock-csc10008-e1-q48',
      number: 48,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét hệ thống **DNS** (phân cấp, cổng giao vận, bản ghi tài nguyên và Caching):',
      options: [
        {
          label: 'A',
          text: 'DNS chỉ sử dụng duy nhất **UDP cổng `53`** cho mọi hoạt động, kể cả khi đồng bộ dữ liệu vùng (*Zone Transfer*) giữa Primary NS và Secondary NS.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Hệ thống DNS phân cấp có **13 Root DNS Server logic** (`A`–`M`); các loại bản ghi chuẩn gồm `A` (IPv4), `AAAA` (IPv6), `NS` (Name Server), `CNAME` (bí danh), `MX` (Mail Server), `PTR` (phân giải ngược) và `SOA` (quản trị Zone).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**Non-authoritative DNS Server** là máy chủ trực tiếp quản lý zone gốc của tên miền và luôn đưa ra câu trả lời có thẩm quyền cao nhất mà không bao giờ dùng cache.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**DNS Caching** lưu tạm bản ghi kèm thời gian sống **TTL** giúp giảm thời gian truy vấn và giảm lưu lượng mạng, nhưng có thể tạm thời lưu thông tin lỗi thời (*out-of-date*) cho tới khi hết TTL.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'B và D khớp đúng bảng Resource Records, `13` logical root servers và ưu/nhược điểm của DNS Caching + TTL.',
        'A sai vì **Zone Transfer** dùng **TCP cổng `53`**; C đảo ngược định nghĩa **Authoritative** và **Non-authoritative** DNS Server.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Chính xác kiến trúc phân cấp, 7 bản ghi DNS và cơ chế DNS Caching theo TTL.',
            '**A — SAI:** Truy vấn thường dùng **UDP 53**, nhưng **Zone Transfer** và gói phản hồi lớn dùng **TCP 53**.',
            '**C — SAI:** Máy chủ trực tiếp quản lý tên miền là **Authoritative DNS Server**; **Non-authoritative** trả lời nhờ cache hoặc forwarder.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.2 DNS Records & Cache',
    },
    {
      id: 'mock-csc10008-e1-q49',
      number: 49,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **triển khai DNS doanh nghiệp** và **vòng đời cấp phát IP trong DHCP**:',
      options: [
        {
          label: 'A',
          text: '**DNS Conditional Forwarder** chỉ chuyển tiếp truy vấn của các đuôi tên miền chỉ định (VD: `.vn`) sang máy chủ chuyển tiếp (ISP DNS), còn các miền khác Local DNS tự phân giải từ Root; **DNS Delegation** ủy thác quyền quản lý subdomain cho DNS Server tại chi nhánh nhằm giảm độ trễ.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Ngoài địa chỉ IP (`yiaddr`), **DHCP** còn tự động cấp **Subnet Mask**, **Default Gateway**, **DNS Server IP** và **Lease Time**; khi DHCP Server đặt ở subnet khác cần dùng **DHCP Relay Agent** (trường `giaddr`).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'DHCP Client chỉ liên hệ gia hạn IP sau khi đã hết `100%` Lease Time bằng cách gửi gói `DHCP Release` dạng Broadcast.',
          isCorrect: false,
        },
        {
          label: 'D',
          text:
            String.raw`Tại mốc $T_1 = 50\%$ Lease Time, DHCP Client gửi **Unicast ` +
            '`DHCP Request`** để gia hạn (*Renew*); nếu không có phản hồi, đến mốc ' +
            String.raw`$T_2 = 87.5\%$` +
            ' Client gửi **Broadcast `DHCP Request`** để tái liên kết (*Rebind*).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A khớp 100% mô hình `company.com.vn` trong `DNS.pdf`; B và D khớp chuẩn 5 tham số DHCP, Relay Agent (`giaddr`) và hai mốc `T1 = 50%`, `T2 = 87.5%`.',
        'C sai vì Client gia hạn từ `50%` Lease Time, còn `DHCP Release` dùng để chủ động **trả lại IP** khi ngắt mạng.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chính xác theo `DNS.pdf` (Conditional Forwarder, Delegation) và `DHCP.pdf` (5 tham số, `giaddr`, mốc `T1`/`T2`).',
            '**C — SAI:** Client gia hạn ở mốc `50%` (`T1`) và `87.5%` (`T2`); `DHCP Release` là gói trả IP về pool khi ngắt kết nối.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.2 DNS Deployment & DHCP',
    },
    {
      id: 'mock-csc10008-e1-q50',
      number: 50,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **Firewall, Proxy Server** và các giao thức **bảo mật kết nối tầng Ứng dụng** trong học liệu CSC10008:',
      options: [
        {
          label: 'A',
          text: '**Packet-Filtering Firewall** lọc lưu lượng dựa trên thông tin **Layer 3/4** (địa chỉ IP, số hiệu Port, cờ TCP), còn **Application Firewall** phân tích sâu đến **Layer 7**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Telnet (`TCP 23`)** mã hóa toàn bộ phiên đăng nhập điều khiển từ xa bằng TLS, còn **SSH (`TCP 22`)** truyền mật khẩu dưới dạng văn bản rõ (*plaintext*).',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Proxy Server** (Layer 7) đứng trung gian thay thế kết nối giữa Client và Real Server để chuyển tiếp yêu cầu, lưu Web Cache và ẩn IP Client; còn **HTTPS (`TCP 443`)** bổ sung mã hóa bảo mật **TLS/SSL** cho HTTP.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Firewall** có chức năng chính là cấp phát tự động địa chỉ IP động và dịch địa chỉ Private IP sang Public IP thay cho DHCP và NAT.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A và C đúng chuẩn định nghĩa Firewall (L3/4 & L7), Proxy Server và HTTPS/TLS (`443`).',
        'B đảo ngược hoàn toàn **SSH (`22`, có mã hóa)** và **Telnet (`23`, văn bản rõ)**; D gán nhầm chức năng DHCP và NAT cho Firewall.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Chính xác vai trò Firewall (L3/L4 vs L7), Proxy Server và HTTPS/TLS.',
            '**B — SAI:** **SSH (`TCP 22`)** mới là giao thức điều khiển từ xa có mã hóa bảo mật, còn **Telnet (`TCP 23`)** truyền văn bản thuần không mã hóa.',
            '**D — SAI:** Cấp IP động là của **DHCP** và dịch địa chỉ Private ↔ Public là của **NAT**, không phải chức năng chính của Firewall.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Firewall, Proxy & Security',
    },

    // ----------------------- CHƯƠNG 3 (CÂU 51–55 · NỬA ĐẦU) ------------------
    {
      id: 'mock-csc10008-e1-q51',
      number: 51,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về vai trò và dịch vụ của **Tầng Giao vận (Transport Layer)**:',
      options: [
        {
          label: 'A',
          text: 'Tầng Giao vận cung cấp giao tiếp logic giữa các **tiến trình (*process-to-process*)** và chỉ chạy trên các **hệ thống đầu cuối (*end systems*)**, không chạy trên các router lõi mạng.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Dồn kênh (*Multiplexing*)** diễn ra ở phía gửi (thu dữ liệu từ nhiều socket, gắn header chứa `Src/Dst Port`), còn **Phân kênh (*Demultiplexing*)** diễn ra ở phía nhận để chuyển segment vào đúng socket đích.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trên cùng một máy khách mở đồng thời 2 tab trình duyệt tới cùng 1 Web Server (cổng `80`), hai kết nối TCP này dùng chung một TCP connection socket duy nhất trên máy chủ.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Cả **TCP** lẫn **UDP** đều **KHÔNG** cung cấp dịch vụ đảm bảo độ trễ tối đa (*delay guarantee*) và **KHÔNG** đảm bảo băng thông tối thiểu (*bandwidth guarantee*).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A, B, D khớp 100% chương 3 Topic 1.',
        'C sai vì hai tab trình duyệt trên cùng máy khách được OS cấp 2 `Src Port` tạm thời khác nhau ⇒ khác 4-tuple nên Web Server tạo **2 TCP connection socket riêng biệt**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chính xác phạm vi triển khai tầng Transport, Mux/Demux và các dịch vụ không được TCP/UDP đảm bảo.',
            '**C — SAI:** Mỗi tab mở kết nối TCP có một `Src Port` riêng nên tạo thành bộ 4-tuple khác nhau và đi vào 2 TCP connection socket độc lập trên Server.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.3 Transport Services',
    },
    {
      id: 'mock-csc10008-e1-q52',
      number: 52,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét giao thức **UDP (RFC 768)** và cơ chế **UDP Checksum**:',
      options: [
        {
          label: 'A',
          text: 'Header UDP dài tối thiểu `20 bytes`, và trường `Length` trong UDP Header chỉ tính kích thước phần payload ứng dụng (không tính phần header).',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Header UDP cố định **`8 bytes`** gồm 4 trường 16-bit (`Source Port`, `Dest Port`, `Length`, `Checksum`), trong đó `Length = 8 + PayloadBytes`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Tại bên nhận, phép cộng bù 1 tất cả các từ 16-bit (gồm cả Checksum) ra toàn bit `1` (`0xFFFF`) cho biết không phát hiện lỗi, nhưng vẫn có thể bỏ sót khi hai bit sai ở cùng cột triệt tiêu nhau; ngoài ra ứng dụng vẫn có thể tự cài đặt độ tin cậy ở tầng Application trên UDP (VD: **QUIC / HTTP/3**).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi phát hiện lỗi Checksum, giao thức UDP tự động yêu cầu bên gửi truyền lại gói tin bị hỏng ở tầng Giao vận.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'B (`8 bytes` cố định, `Length` tính cả 8B header) và C (hạn chế Checksum & truyền tin cậy trên UDP qua tầng Application như QUIC) đúng 100%.',
        'A sai (nhầm header 20B của TCP và quên `Length` gồm cả header); D sai vì UDP không có cơ chế tự truyền lại (*retransmission*).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác cấu trúc UDP Header 8 bytes, bản chất trường `Length`, giới hạn phát hiện lỗi Checksum và ví dụ HTTP/3 (QUIC).',
            '**A — SAI:** UDP Header cố định `8 bytes` (không phải 20 bytes) và `Length` bao gồm cả `8 bytes` header.',
            '**D — SAI:** UDP không có cơ chế truyền lại; gói lỗi bị hủy hoặc chuyển kèm cảnh báo lên tầng ứng dụng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.3 UDP',
    },
    {
      id: 'mock-csc10008-e1-q53',
      number: 53,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét chuỗi tiến hóa các giao thức truyền dữ liệu tin cậy **RDT (`rdt1.0 → rdt3.0`)**:',
      options: [
        {
          label: 'A',
          text: '**`rdt2.0`** bổ sung Checksum, phản hồi `ACK/NAK` và truyền lại, nhưng có lỗ hổng chí mạng là khi gói `ACK`/`NAK` bị lỗi bit thì việc gửi lại gây ra gói trùng lặp (*duplicate*).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**`rdt3.0`** áp dụng kỹ thuật Pipelining gửi đồng thời nhiều gói nên luôn đạt hiệu suất sử dụng kênh gần `100%` trên đường truyền tốc độ cao.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**`rdt2.1`** thêm số thứ tự 1-bit (`0`/`1`) để xử lý lỗi `ACK/NAK`, còn **`rdt2.2`** loại bỏ hoàn toàn `NAK` (*NAK-free*) bằng cách gắn số thứ tự vào `ACK` và coi **Duplicate ACK** tương đương `NAK`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`**rdt3.0** bổ sung bộ định thời (*countdown timer*) để khôi phục khi mất gói (data hoặc ACK), nhưng do hoạt động theo kiểu Stop-and-Wait nên hiệu suất $U_{\text{sender}} = \dfrac{L/R}{\text{RTT} + L/R}$ rất thấp.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A, C, D phản ánh chính xác bảng tiến hóa `rdt2.0 → 2.1 → 2.2 → 3.0` và công thức hiệu suất Stop-and-Wait.',
        'B sai vì `rdt3.0` vẫn là giao thức **Stop-and-Wait** (gửi từng gói một, chưa có Pipelining).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác vai trò từng phiên bản `rdt2.0, 2.1, 2.2, 3.0` và công thức hiệu suất Stop-and-Wait.',
            '**B — SAI:** `rdt3.0` là giao thức Stop-and-Wait (*Alternating-Bit Protocol*), hiệu suất cực thấp trên liên kết tốc độ cao; muốn tăng hiệu suất phải nâng cấp lên Pipelining (GBN/SR).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.3 RDT 1.0-3.0',
    },
    {
      id: 'mock-csc10008-e1-q54',
      number: 54,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi so sánh hai giao thức Pipelining **Go-Back-N (GBN)** và **Selective Repeat (SR)**:',
      options: [
        {
          label: 'A',
          text: 'Trong **Go-Back-N**, bên gửi chỉ dùng **1 timer duy nhất** cho gói cũ nhất chưa được ACK (`base`), và khi xảy ra timeout sẽ gửi lại **toàn bộ** các gói từ `base` đến `nextseqnum - 1`.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **Selective Repeat**, bên gửi duy trì timer riêng cho từng gói chưa được ACK, chỉ gửi lại đúng gói bị timeout; bên nhận có bộ đệm lưu gói sai thứ tự và vẫn phải gửi lại ACK cho các gói thuộc cửa sổ cũ `[rcv_base - N, rcv_base - 1]`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**Selective Repeat** sử dụng Cumulative ACK, không có bộ đệm bên nhận và hủy bỏ toàn bộ gói đến sai thứ tự.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Hiện tượng **SR Dilemma** (không phân biệt được gói mới với gói gửi lại) chỉ xảy ra khi $N_{\text{send}} + N_{\text{recv}} \le 2^k$.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A và B mô tả chuẩn xác hoạt động của GBN (1 timer, timeout gửi lại cả cửa sổ) và SR (timer riêng từng gói, có receiver buffer, gửi lại ACK cho cửa sổ cũ tránh kẹt `send_base`).',
        String.raw`C mô tả nhầm GBN sang SR; D đảo ngược điều kiện: SR Dilemma xảy ra khi **$N_{\text{send}} + N_{\text{recv}} > 2^k$** (còn $\le 2^k$ là điều kiện an toàn để TRÁNH SR Dilemma!).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Chính xác theo bảng so sánh GBN vs SR và quy tắc xử lý cửa sổ cũ ở SR Receiver.',
            '**C — SAI:** Cumulative ACK và không có bộ đệm bên nhận là đặc trưng của **Go-Back-N**, không phải SR.',
            String.raw`**D — SAI:** Điều kiện $N_{\text{send}} + N_{\text{recv}} \le 2^k$ giúp **tránh** SR Dilemma; nghịch lý xảy ra khi vượt quá giới hạn này (` +
              '`> 2^k`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.3 GBN vs SR',
    },
    {
      id: 'mock-csc10008-e1-q55',
      number: 55,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **cấu trúc TCP Segment Header**, **MSS** và các **cờ điều khiển (Flags)**:',
      options: [
        {
          label: 'A',
          text: 'Kích thước **TCP Header** tối thiểu là **`20 bytes`** (khi không có `Options`, ứng với trường `Header Length = 5` tính theo đơn vị từ 32-bit = `4 bytes`) và tối đa là **`60 bytes`** (`Header Length = 15`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**MSS (Maximum Segment Size)** là kích thước tối đa của **phần dữ liệu ứng dụng (payload)** trong một TCP segment, **không** bao gồm TCP Header và IP Header (với Ethernet MTU `1500 B`, MSS chuẩn là `1460 B`).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong 6 cờ điều khiển cơ bản của TCP Header: `SYN` thiết lập kết nối, `FIN` đóng kết nối, `RST` ngắt/reset kết nối, `PSH` yêu cầu đẩy dữ liệu ngay lên tầng ứng dụng, `ACK` xác nhận trường Ack hợp lệ và `URG` báo dữ liệu khẩn cấp.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trường `Internet Checksum` trong TCP Header chỉ là tùy chọn (có thể bỏ qua) và chỉ kiểm tra duy nhất 20 byte TCP Header mà không kiểm tra payload.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (`20–60 bytes`, đơn vị 4-byte word), B (`MSS = 1460 B` không gồm header) và C (đủ 6 cờ TCP) đều chuẩn 100%.',
        'D sai vì Checksum trong TCP là **bắt buộc** và kiểm tra toàn bộ segment (pseudo-header + TCP header + payload).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Chính xác cấu trúc TCP Header (RFC 793), định nghĩa MSS và chức năng 6 cờ điều khiển.',
            '**D — SAI:** TCP Checksum là **bắt buộc** và bao phủ toàn bộ segment (khác với IPv4 Header Checksum chỉ kiểm tra IP header).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Header',
    },
    // ----------------------- CHƯƠNG 3 (CÂU 56–60 · NỬA SAU) ------------------
    {
      id: 'mock-csc10008-e1-q56',
      number: 56,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế **số thứ tự `Seq/Ack`, Timeout và Fast Retransmit** trong TCP:',
      options: [
        {
          label: 'A',
          text: 'Trong bước 3 của 3-Way Handshake, gói `ACK` thuần (không mang dữ liệu và không bật `SYN`/`FIN`) vẫn tiêu tốn `1` số thứ tự nên gói dữ liệu ngay sau nó phải tăng `Seq` thêm `1`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khi xảy ra **Timeout**, giống hệt Go-Back-N, bên gửi TCP lập tức truyền lại toàn bộ mọi segment đang nằm trong cửa sổ chưa được ACK.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Cờ `SYN` và `FIN` (dù không mang payload) mỗi cờ tiêu tốn `1` số thứ tự ảo; khi **Timeout**, TCP chỉ truyền lại **duy nhất 1 segment** chưa được ACK có `Seq` nhỏ nhất (`SendBase`) và nhân đôi `TimeoutInterval`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Fast Retransmit** kích hoạt truyền lại ngay segment bị thiếu trước khi timer hết hạn khi bên gửi nhận được **3 Duplicate ACKs** (tức tổng cộng **4 ACK giống hệt nhau**: 1 ACK gốc + 3 ACK trùng lặp); ngoài ra TCP không đo `SampleRTT` cho các segment truyền lại.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'C và D đúng tuyệt đối theo Slide Eng 3-145 và thuật toán Karn (`SYN`/`FIN` +1, Timeout gửi lại đúng 1 segment `SendBase` + nhân đôi Timeout, Fast Retransmit = 3 Duplicate ACKs = 4 ACK giống nhau).',
        'A sai vì gói `ACK` thuần tốn **0** số thứ tự; B sai vì TCP không gửi lại cả cửa sổ như GBN.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: C, D',
          items: [
            '**C, D — ĐÚNG:** Chính xác quy tắc số học cờ `SYN`/`FIN`, cơ chế Timeout 1 segment của TCP và Fast Retransmit.',
            '**A — SAI:** Gói `ACK` thuần (payload = `0 B`, không bật `SYN`/`FIN`) tiêu tốn **`0`** số thứ tự.',
            '**B — SAI:** Khi Timeout, TCP chỉ truyền lại duy nhất segment cũ nhất chưa được ACK (`SendBase`), khác với GBN.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Retransmit',
    },
    {
      id: 'mock-csc10008-e1-q57',
      number: 57,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **quản lý kết nối TCP** (3-Way Handshake, SYN Flood, 4-Way Teardown và `TIME_WAIT`):',
      options: [
        {
          label: 'A',
          text: 'Khi Client gọi `close()` và gửi `FIN` ở bước 1, Server ngay lập tức bị cấm gửi thêm bất kỳ dữ liệu nào còn tồn đọng về cho Client.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Trong tấn công **SYN Flood**, kẻ tấn công gửi hàng loạt gói `SYN` mà không gửi bước 3 `ACK` làm đầy hàng đợi bán mở (`SYN_RCVD`) của Server; biện pháp phòng chống kinh điển là **SYN Cookies**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Do TCP là kênh song công toàn phần (*full-duplex*), đóng kết nối đầy đủ hai chiều cần **4 bước** (`FIN → ACK` chiều 1 và `FIN → ACK` chiều 2); khi ở trạng thái `CLOSE_WAIT`, Server vẫn có thể gửi nốt dữ liệu cho Client.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Sau khi nhận `FIN` từ Server và gửi `ACK` cuối cùng, Client chuyển vào trạng thái **`TIME_WAIT`** (chờ khoảng ' +
            String.raw`$2 \times \text{MSL}$` +
            ' / `30 s`) để kịp gửi lại `ACK` nếu bị mất và để các gói tin cũ trễ trên mạng hết hạn trước khi về `CLOSED`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'B (SYN Flood & SYN Cookies), C (4-Way Teardown & `CLOSE_WAIT` vẫn gửi được dữ liệu) và D (`TIME_WAIT` chờ `2 × MSL`) đều khớp Slide 3-146, 3-147 và Slide VN 60.',
        'A sai vì `FIN` của Client chỉ đóng chiều `Client → Server`; Server ở `CLOSE_WAIT` vẫn được gửi dữ liệu chiều `Server → Client`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Phản ánh chính xác SYN Flood/SYN Cookies, đóng kết nối 4 bước full-duplex và mục đích trạng thái `TIME_WAIT`.',
            '**A — SAI:** Trong `CLOSE_WAIT`, Server vẫn tiếp tục gửi nốt dữ liệu còn lại trước khi tự gửi `FIN` của riêng mình.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Connection',
    },
    {
      id: 'mock-csc10008-e1-q58',
      number: 58,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế **Kiểm soát luồng (Flow Control)** của giao thức TCP:',
      options: [
        {
          label: 'A',
          text: String.raw`Bên nhận tính không gian trống trong bộ đệm nhận $\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead})$ và quảng bá giá trị ` +
            '`rwnd` trong mọi TCP Header gửi ngược về bên gửi.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Nếu bên nhận có `RcvBuffer = 4096 B`, `LastByteRcvd = 3000` và `LastByteRead = 1000`, thì giá trị `rwnd` quảng bá là `2000 B`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Khi bên nhận quảng bá `rwnd = 0`, bên gửi đóng băng hoàn toàn không bao giờ gửi bất kỳ byte nào nữa cho tới khi kết nối bị ngắt.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Kết hợp cả Kiểm soát luồng và Kiểm soát tắc nghẽn, lượng dữ liệu đang bay chưa được xác nhận thỏa $\text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd},\ \text{rwnd})$; khi ` +
            '`rwnd = 0`, bên gửi định kỳ gửi segment thăm dò **1 byte** (*Zero-Window Probe*) để tránh bế tắc.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A và D đúng công thức `rwnd`, ràng buộc `min(cwnd, rwnd)` và cơ chế Zero-Window Probe 1 byte.',
        'B tính sai: số byte đang chiếm đệm là `3000 - 1000 = 2000 B`, nên phần trống `rwnd = 4096 - 2000 = 2096 B` (không phải `2000 B`!); C sai vì có 1-byte probe tránh deadlock.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp công thức Flow Control, cửa sổ gửi hiệu dụng `min(cwnd, rwnd)` và Zero-Window Probe 1 byte.',
            '**B — SAI:** `rwnd = 4096 - (3000 - 1000) = 2096 B` (`2000 B` là lượng dữ liệu đang nằm trong buffer, không phải khoảng trống).',
            '**C — SAI:** Nếu đứng im hoàn toàn sẽ xảy ra deadlock khi ứng dụng nhận đọc bớt buffer mà không có dữ liệu gửi ngược; TCP khắc phục bằng segment thăm dò 1 byte.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Flow Control',
    },
    {
      id: 'mock-csc10008-e1-q59',
      number: 59,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Kiểm soát tắc nghẽn TCP** (*Slow Start, AIMD, Tahoe vs Reno, ECN*):',
      options: [
        {
          label: 'A',
          text: String.raw`Trong pha **Slow Start** ($\text{cwnd} < \text{ssthresh}$), ` +
            '`cwnd` khởi đầu ở `1 MSS` và tăng theo **hàm mũ (gấp đôi mỗi RTT)**; khi ' +
            String.raw`$\text{cwnd} \ge \text{ssthresh}$` +
            ', TCP chuyển sang **Congestion Avoidance (AIMD)** tăng tuyến tính **`+1 MSS` mỗi RTT**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Khi xảy ra **Timeout** (tắc nghẽn nghiêm trọng), **CẢ TCP Tahoe lẫn TCP Reno** đều đặt `ssthresh = cwnd / 2` và hạ `cwnd = 1 MSS` để quay về Slow Start.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi xảy ra **3 Duplicate ACKs**, **TCP Tahoe** chỉ giảm `cwnd` xuống một nửa nhờ Fast Recovery, còn **TCP Reno** hạ thẳng `cwnd` về `1 MSS`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong cơ chế kiểm soát tắc nghẽn có hỗ trợ mạng **ECN**, Router sắp nghẽn đánh dấu 2 bit **ECN** trong IP Header → bên nhận bật cờ **ECE** trong TCP ACK báo về → bên gửi giảm `cwnd` và xác nhận bằng cờ **CWR**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (Slow Start x2/RTT & AIMD +1/RTT), B (cả Tahoe và Reno gặp Timeout đều về `1 MSS`) và D (luồng ECN → ECE → CWR) đều chuẩn 100%.',
        'C đảo ngược **TCP Tahoe** và **TCP Reno**: chính **Reno** mới có Fast Recovery giảm một nửa khi gặp 3 Dup ACKs, còn **Tahoe** luôn hạ về `1 MSS`!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Đúng cơ chế 3 pha TCP Congestion Control, phản ứng Timeout và quy trình ECN.',
            '**C — SAI:** Đảo ngược hoàn toàn — khi gặp 3 Duplicate ACKs, **TCP Reno** giảm cửa sổ về một nửa (`cwnd = ssthresh`, Fast Recovery), còn **TCP Tahoe** rơi về `1 MSS`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Congestion',
    },
    {
      id: 'mock-csc10008-e1-q60',
      number: 60,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **Thông lượng TCP**, **Tính công bằng (TCP Fairness)** và giao thức **QUIC (HTTP/3)**:',
      options: [
        {
          label: 'A',
          text: String.raw`Một kết nối TCP có cửa sổ tối đa $W = 40\ \text{KB}$ ($40\,000\ \text{bytes}$) và $\text{RTT} = 40\ \text{ms}$ đạt thông lượng trung bình $0.75 \cdot W / \text{RTT} = 0.75\ \text{Mbps}$.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cơ chế AIMD chia băng thông công bằng theo **từng kết nối TCP** (cùng RTT), nên tính công bằng bị phá vỡ bởi lưu lượng **UDP** (không kiểm soát tắc nghẽn), ứng dụng mở **nhiều kết nối TCP song song**, hoặc sự chênh lệch **RTT**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**QUIC** (nền tảng của **HTTP/3**) là giao thức tầng **Application** chạy trên nền **UDP**, gộp thiết lập vận chuyển và mã hóa TLS vào **1 bắt tay duy nhất (1 RTT)** và hỗ trợ đa luồng song song **không bị HOL blocking** giữa các stream.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong công thức Mathis ' +
            String.raw`$\text{Throughput} = \dfrac{1.22 \cdot \text{MSS}}{\text{RTT}\sqrt{L}}$` +
            ', thông lượng TCP tỷ lệ thuận với căn bậc hai của xác suất mất gói ' +
            String.raw`$\sqrt{L}$` +
            '.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'B và C khớp hoàn toàn Slide Eng 3-137..3-140 (TCP Fairness và QUIC).',
        String.raw`A sập bẫy đơn vị Byte/bit: $0.75 \times 40\,000 / 0.04 = 750\,000\ \text{bytes/s} = 0.75\ \text{MB/s} = 6\ \text{Mbps}$ (quên nhân 8!); D sai vì thông lượng tỷ lệ **nghịch** với $\sqrt{L}$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác 3 nguyên nhân phá vỡ TCP Fairness và 3 đặc trưng nổi bật của QUIC/HTTP-3.',
            String.raw`**A — SAI:** $0.75 \times 40\,000 / 0.04 = 750\,000\ \text{bytes/s} = 6\ \text{Mbps}$ (đáp án A quên nhân $8$ khi đổi từ MB/s sang Mbps).`,
            String.raw`**D — SAI:** $\sqrt{L}$ nằm ở mẫu số nên thông lượng TCP tỷ lệ **nghịch** với $\sqrt{L}$ (tỷ lệ mất gói càng lớn thì thông lượng càng giảm).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.3 Throughput & QUIC',
    },

    // ----------------------- CHƯƠNG 4 (CÂU 61–70 · 10 CÂU) -------------------
    {
      id: 'mock-csc10008-e1-q61',
      number: 61,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các trường trong **Header gói tin IPv4** (`20–60 bytes`):',
      options: [
        {
          label: 'A',
          text: 'Trường `IHL` (4 bit) đo chiều dài IPv4 Header theo đơn vị **4 bytes (word 32-bit)** (không Options: `IHL = 5` tương ứng `20 bytes`); nếu có `Options` chưa tròn bội của 32 bit thì chèn thêm bit `0` (**Padding**).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trường **`TTL` (8 bit)** giảm đi `1` mỗi khi gói đi qua một Router nhằm chống vòng lặp vô tận; khi `TTL = 0` trước khi đến đích, Router hủy gói và gửi thông điệp **ICMP Time Exceeded** về nguồn.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trường `Protocol` (8 bit) cho biết giao thức tầng trên (`1 = ICMP`, `6 = TCP`, `17 = UDP`), còn `Header Checksum` **chỉ kiểm tra lỗi cho phần IPv4 Header** và phải **tính lại tại mỗi Router** vì `TTL` thay đổi.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi gói tin đi qua một Router thông thường (không phân mảnh, không NAT), `Source IP` và `Destination IP` luôn bị Router thay đổi ở mỗi chặng giống địa chỉ MAC.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (`IHL`, `Padding`), B (`TTL` giảm 1 chống loop + ICMP) và C (`Protocol 1/6/17`, `Header Checksum` chỉ kiểm header và tính lại mỗi hop) đều chuẩn xác 100%.',
        'D sai vì qua Router thông thường chỉ có `TTL` và `Header Checksum` thay đổi; `Source IP` và `Destination IP` giữ nguyên đầu–cuối!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp hoàn toàn bảng các trường IPv4 Header (trọng tâm 100% thi).',
            '**D — SAI:** Qua Router bình thường, `Src IP` và `Dst IP` **giữ nguyên** (chỉ có `TTL`, `Header Checksum` ở tầng 3 và cặp địa chỉ MAC tầng 2 thay đổi).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv4 Header',
    },
    {
      id: 'mock-csc10008-e1-q62',
      number: 62,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế **Phân mảnh (Fragmentation) và Lắp ghép (Reassembly)** của IPv4:',
      options: [
        {
          label: 'A',
          text: 'Tất cả các mảnh tách ra từ cùng một IPv4 Datagram mang chung trường `Identification (ID)`; trường `Fragment Offset` (13 bit) tính theo đơn vị **`8 bytes`** nên phần dữ liệu của mọi mảnh không phải mảnh cuối bắt buộc chia hết cho `8`.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Mỗi Router trung gian ngay sau chặng có MTU nhỏ sẽ lắp ghép các mảnh trở lại thành gói IP gốc trước khi định tuyến đi tiếp.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Một gói IPv4 có cờ `MF = 0` và `Fragment Offset = 185` chắc chắn là mảnh **đầu tiên** của một gói tin đang còn nhiều mảnh phía sau.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Quá trình lắp ghép (*Reassembly*) chỉ thực hiện duy nhất tại **máy đích cuối cùng**; nếu bật cờ `DF = 1` (*Don\'t Fragment*) mà kích thước gói vượt MTU đường ra thì Router không được phân mảnh gói tin đó.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (chung `ID`, Offset đơn vị `8 bytes`) và D (lắp ghép chỉ tại máy đích, ý nghĩa `DF = 1`) đúng 100%.',
        'B sai vì Router **không bao giờ lắp ghép**; C sai vì `MF = 0` và `Offset > 0` là **mảnh cuối cùng** (mảnh đầu tiên phải có `MF = 1` và `Offset = 0`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Chính xác quy tắc `ID`, `Fragment Offset` (8B), `DF` và nguyên tắc lắp ghép tại máy đích.',
            '**B — SAI:** Các mảnh có thể đi theo nhiều tuyến khác nhau nên Router trung gian không lắp ghép lại.',
            '**C — SAI:** `MF = 0` (không còn mảnh sau) kết hợp `Offset = 185 > 0` chứng tỏ đây là **mảnh cuối cùng** của một gói bị phân mảnh.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv4 Fragmentation',
    },
    {
      id: 'mock-csc10008-e1-q63',
      number: 63,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Phân lớp địa chỉ IPv4 (Classful)**, **dải Private IP (RFC 1918)** và **địa chỉ IPv4 đặc biệt**:',
      options: [
        {
          label: 'A',
          text: 'Trong phân lớp Classful: Lớp A có octet đầu `1–126` (bit đầu `0`, `/8`), Lớp B là `128–191` (`10`, `/16`), Lớp C là `192–223` (`110`, `/24`), Lớp D là `224–239` (**Multicast**) và Lớp E là `240–255` (dự phòng nghiên cứu).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Các địa chỉ `172.32.5.1` và `192.169.10.2` đều nằm trong dải Private IP theo RFC 1918 nên không thể định tuyến trên Internet công cộng.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Ba dải **Private IP** theo RFC 1918 là `10.0.0.0/8`, `172.16.0.0/12` (`172.16.0.0 – 172.31.255.255`) và `192.168.0.0/16`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Dải `127.0.0.0/8` (phổ biến là `127.0.0.1`) là địa chỉ **Loopback** kiểm tra ngăn xếp TCP/IP cục bộ, còn `169.254.0.0/16` là dải **APIPA** tự cấp khi lỗi DHCP.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (A/B/C/D/E), C (3 dải Private chuẩn) và D (Loopback `127/8` & APIPA `169.254/16`) đều đúng chuẩn.',
        'B là bẫy kinh điển: Private Lớp B chỉ đến `172.31.255.255` (nên `172.32.5.1` là **Public**) và Private Lớp C là `192.168.x.x` (nên `192.169.10.2` là **Public**)!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác ranh giới 5 lớp địa chỉ, 3 dải Private RFC 1918, Loopback và APIPA.',
            '**B — SAI:** Cả `172.32.5.1` (ngoài `172.16–172.31`) lẫn `192.169.10.2` (ngoài `192.168`) đều là **Public IP** hợp lệ trên Internet.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv4 Addressing',
    },
    {
      id: 'mock-csc10008-e1-q64',
      number: 64,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **CIDR, Subnet Mask** và quy tắc đếm địa chỉ Host khả dụng:',
      options: [
        {
          label: 'A',
          text: 'Mặt nạ `255.255.200.0` là một Subnet Mask hợp lệ trong chuẩn CIDR vì `200 < 255`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Vì các bit `1` trong Subnet Mask phải liên tiếp từ trái sang phải, mỗi octet của Subnet Mask chỉ có thể nhận một trong 9 giá trị: `0, 128, 192, 224, 240, 248, 252, 254, 255`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Với mạng con có $h$ bit phần Host, số địa chỉ gán cho host là $2^h - 2$ (trừ Network Address có bit host toàn ` +
            '`0` và Broadcast Address có bit host toàn `1`); tiền tố `/30` (`255.255.255.252`) có đúng `2` host khả dụng, thường dùng cho liên kết Point-to-Point giữa 2 Router.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Một Router có 4 giao diện (interface) kết nối 4 mạng LAN khác nhau thì chỉ được gán duy nhất 1 địa chỉ IPv4 dùng chung cho cả 4 giao diện.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'B (9 giá trị octet hợp lệ của Mask) và C (`2^h - 2`, `/30` = 2 host Point-to-Point) đều chuẩn 100%.',
        'A sai vì `200 = 1100 1000_2` có bit `0` xen giữa bit `1` nên không phải Subnet Mask hợp lệ; D sai vì địa chỉ IP gắn với từng **interface** nên Router 4 cổng có 4 IP thuộc 4 subnet khác nhau.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Đúng nguyên tắc liên tiếp của bit `1` trong Subnet Mask, công thức `2^h - 2` và ứng dụng `/30`.',
            '**A — SAI:** `200 = (11001000)_2` không gồm các bit `1` liên tiếp từ trái sang phải nên không hợp lệ.',
            '**D — SAI:** Mỗi interface của Router kết nối tới một mạng riêng và mang một địa chỉ IP riêng thuộc mạng đó.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.4 CIDR & Subnet Mask',
    },
    {
      id: 'mock-csc10008-e1-q65',
      number: 65,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Kiểm tra nhanh các phép tính **Subnetting & VLSM**:',
      options: [
        {
          label: 'A',
          text: 'Hai địa chỉ `192.168.10.60/26` và `192.168.10.70/26` nằm trong **cùng một mạng con (subnet)** nên có thể giao tiếp trực tiếp không cần Router.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Địa chỉ `172.16.20.5/20` (Subnet Mask `255.255.240.0`, bước nhảy `16` ở octet 3) thuộc đường mạng `172.16.16.0/20`, có Broadcast `172.16.31.255` và `4,094` địa chỉ host khả dụng.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi chia **VLSM**, luôn phải sắp xếp các yêu cầu theo **số lượng host giảm dần** (mạng con lớn nhất cấp phát trước) để các khối địa chỉ liên tiếp luôn căn lề hợp lệ và không chồng lấn.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Hai địa chỉ `192.168.10.60/26` (thuộc `.0/26`) và `192.168.10.70/26` (thuộc `.64/26`) nằm ở **hai mạng con khác nhau** nên muốn liên lạc phải đi qua Router.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Với `/26`, bước nhảy là `64`: block 1 là `.0–.63` (chứa `.60`), block 2 là `.64–.127` (chứa `.70`) ⇒ khác subnet (A sai, D đúng).',
        'Với `172.16.20.5/20`, block ở octet 3 là `16`: `16 <= 20 < 32` ⇒ NetID `172.16.16.0/20`, Broadcast `172.16.31.255`, `2^12 - 2 = 4094` host (B đúng); quy tắc VLSM sắp giảm dần (C đúng).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Phép tính `/20` (`172.16.16.0 – 172.16.31.255`, `4094` hosts), quy tắc VLSM lớn chia trước và phép kiểm tra cùng subnet `/26` đều chính xác.',
            '**A — SAI:** `192.168.10.60` thuộc subnet `192.168.10.0/26` (`.0–.63`), còn `192.168.10.70` thuộc subnet `192.168.10.64/26` (`.64–.127`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.4 Subnetting & VLSM',
    },
    {
      id: 'mock-csc10008-e1-q66',
      number: 66,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **đặc điểm cốt lõi của IPv6**, **3 phiên bản IP** và cấu trúc **IPv6 Base Header cố định 40 bytes**:',
      options: [
        {
          label: 'A',
          text: 'Theo `MMT.pdf` (tr. 7), họ giao thức IP có 3 phiên bản (`IPv4`, `IPv5 — RFC 1819`, `IPv6`); trong đó **IPv6** dài **128 bit**, **bỏ Broadcast** (thay bằng **Multicast** và **Anycast**), tích hợp bảo mật **IPsec** và hỗ trợ tự cấu hình không trạng thái **SLAAC** (*Stateless Address Autoconfiguration*).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **IPv6 Base Header (`40 bytes`)**, trường `Flow Label` dài `8 bit` dùng thay thế cho `TTL`, đồng thời mỗi Router trung gian phải phân mảnh gói IPv6 nếu vượt MTU và tính lại `Header Checksum` ở từng chặng.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**IPv6 Base Header (`40 bytes`)** gồm 8 trường cố định: `Version (4b)`, `Traffic Class (8b)`, **`Flow Label (20b)`**, `Payload Length (16b)`, **`Next Header (8b)`**, **`Hop Limit (8b)`** (thay `TTL`), `Source Address (128b)` và `Destination Address (128b)` — bỏ hoàn toàn `Header Checksum` và không phân mảnh tại Router trung gian.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trường `Payload Length` trong IPv6 Header tính bao gồm cả `40 bytes` Base Header, và mạng IPv6 bắt buộc phải chạy **NAT** mới có thể cấp địa chỉ cho thiết bị truy cập Internet.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A đúng 3 phiên bản IP (`IPv4, IPv5 RFC 1819, IPv6`), 128-bit, bỏ Broadcast (thay bằng Multicast/Anycast), hỗ trợ IPsec và SLAAC; C đúng đủ 8 trường của 40-byte IPv6 Base Header (`4+8+20+16+8+8+128+128 = 320 bits = 40 B`).',
        'B sai ba lỗi (`Flow Label` là **20 bit**, `Hop Limit` 8 bit mới thay `TTL`, và IPv6 không có Header Checksum cũng không phân mảnh tại Router); D sai vì `Payload Length` **không** gồm 40B Base Header và IPv6 loại bỏ nhu cầu phụ thuộc NAT.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp chính xác 3 phiên bản IP (`MMT.pdf` tr. 7), các tính năng cốt lõi của IPv6 (`Multicast/Anycast`, `IPsec`, `SLAAC`, bỏ Checksum, bỏ phân mảnh tại Router) và bảng 8 trường `40 bytes` Base Header.',
            '**B — SAI:** `Flow Label` dài **`20 bit`** (định danh luồng gói), trường thay `TTL` là **`Hop Limit (8 bit)`**, và Router IPv6 không tính Header Checksum cũng không phân mảnh.',
            '**D — SAI:** `Payload Length` chỉ tính độ dài dữ liệu (và Extension Headers) **sau** 40B Base Header; không gian $2^{128}$ địa chỉ của IPv6 giúp khôi phục kết nối đầu–cuối mà không cần NAT.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv6 Base Header & Đặc điểm',
    },
    {
      id: 'mock-csc10008-e1-q67',
      number: 67,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế **NAT / PAT (NAPT)** và **Port Forwarding**:',
      options: [
        {
          label: 'A',
          text: 'NAT/PAT cho phép nhiều thiết bị dùng **Private IP** trong LAN chia sẻ chỉ 1 (hoặc ít) **Public IPv4** ra Internet bằng cách dịch cả IP lẫn trường **Port 16-bit** (1 Public IP hỗ trợ hơn `60,000` kết nối đồng thời).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Port Forwarding NAT** ánh xạ tĩnh một cổng cố định trên WAN IP vào đúng `(LAN IP, Port)` của máy chủ nội bộ, giúp máy ngoài Internet chủ động kết nối vào server đứng sau NAT.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'NAT hoạt động hoàn toàn tuân thủ nguyên lý phân tầng OSI vì NAT Router chỉ đọc địa chỉ IP ở Tầng 3 mà không bao giờ thay đổi trường Port của Tầng 4.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Ưu điểm của NAT là tiết kiệm địa chỉ IPv4, dễ đổi ISP mà không phải đổi IP nội bộ và che giấu cấu trúc mạng LAN; nhưng bị chỉ trích vì vi phạm nguyên lý **End-to-End** và cản trở ứng dụng P2P.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A, B, D khớp hoàn toàn lý thuyết NAT/PAT và Port Forwarding (`NetworkLayer.pdf` & `NetworkLayerEng.pdf`).',
        'C sai vì NAT/PAT buộc Router tầng 3 phải **can thiệp sửa cả trường Port của tầng 4** — đây chính là điểm bị giới kiến trúc mạng chỉ trích!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chính xác cơ chế PAT/NAPT, Port Forwarding và ưu/nhược điểm của NAT.',
            '**C — SAI:** PAT/NAPT sửa trực tiếp trường **Port tầng 4** (và tính lại checksum tầng 4), vi phạm tính phân tách tầng và nguyên lý End-to-End.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 NAT & PAT',
    },
    {
      id: 'mock-csc10008-e1-q68',
      number: 68,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét giao thức báo lỗi và chẩn đoán mạng **ICMP**:',
      options: [
        {
          label: 'A',
          text: 'ICMP là giao thức thuộc Tầng Ứng dụng, chạy trên UDP cổng `7` để phục vụ lệnh `ping` và `traceroute`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'ICMP thuộc **Tầng Mạng (Layer 3)** (đóng gói trực tiếp trong IP với `Protocol = 1`); lệnh `ping` dùng **`Type 8` (Echo Request)** và **`Type 0` (Echo Reply)**, còn `traceroute` dựa vào **`Type 11` (TTL Expired)** và **`Type 3 Code 3` (Port Unreachable)**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi một gói tin Broadcast hoặc mảnh phân mảnh thứ 2 (`Fragment Offset > 0`) gặp lỗi, Router bắt buộc phải gửi thông điệp báo lỗi ICMP về máy nguồn.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Để tránh bão gói tin lỗi, chuẩn ICMP **KHÔNG** gửi thông điệp báo lỗi cho: (1) chính một bản tin báo lỗi ICMP khác, (2) gói tin đích Broadcast/Multicast, và (3) các mảnh phân mảnh không phải mảnh đầu tiên (`Offset > 0`).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'B (ICMP thuộc Layer 3, `Protocol = 1`, mã `8/0`, `11`, `3/3`) và D (3 trường hợp miễn gửi báo lỗi ICMP) đều chính xác 100%.',
        'A sai tầng và giao thức đóng gói; C trái ngược hoàn toàn với 3 ngoại lệ ICMP ở D.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Chính xác vị trí tầng, bảng mã Type/Code ICMP và 3 quy tắc không sinh báo lỗi ICMP.',
            '**A — SAI:** ICMP nằm ở **Tầng Mạng (Layer 3)**, đóng gói trực tiếp trong IPv4 (`Protocol = 1`), không chạy trên UDP.',
            '**C — SAI:** Gói Broadcast/Multicast và các fragment sau mảnh đầu tiên nằm trong 3 trường hợp cấm gửi báo lỗi ICMP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 ICMP',
    },
    {
      id: 'mock-csc10008-e1-q69',
      number: 69,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **cấu trúc địa chỉ IPv6 (128-bit)** và **phân loại địa chỉ IPv6** (`IPaddress.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ IPv6 dài **128 bit** gồm **8 nhóm × 16 bit** viết ở hệ thập lục phân phân tách bằng dấu `:`, chia chuẩn thành **64 bit Network Prefix** và **64 bit Interface ID**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giống IPv4, IPv6 vẫn duy trì địa chỉ **Broadcast** toàn mạng (`ffff:ffff:...`) và cho phép dùng ký hiệu rút gọn `::` hai lần nếu địa chỉ có hai cụm `0000` tách rời.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'IPv6 **không còn địa chỉ Broadcast** (thay bằng Multicast); các dải tiền tố đặc trưng gồm **Global Unicast** (`2000::/3`), **Link-Local** (`fe80::/10`), **Unique Local** (`fc00::/7`), **Multicast** (`ff00::/8`) và **Loopback** (`::1`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi rút gọn địa chỉ IPv6, chỉ được phép bỏ các chữ số `0` đứng **đầu** mỗi nhóm 16-bit (không bỏ số `0` ở giữa hoặc cuối nhóm) và chỉ được dùng `::` **tối đa 1 lần** trong toàn địa chỉ.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A, C, D đúng chuẩn `IPaddress.pdf` (128-bit = 8×16-bit hex, không Broadcast, tiền tố `2000::/3`, `fe80::/10`, `fc00::/7`, `ff00::/8`, `::1`, quy tắc rút gọn).',
        'B sai kép: IPv6 **không có Broadcast** và `::` chỉ được dùng **tối đa 1 lần**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác cấu trúc, các dải tiền tố và quy tắc nén địa chỉ IPv6.',
            '**B — SAI:** IPv6 loại bỏ Broadcast và tuyệt đối cấm dùng dấu `::` quá 1 lần trong một địa chỉ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv6 Addressing',
    },
    {
      id: 'mock-csc10008-e1-q70',
      number: 70,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **Header IPv6** và kỹ thuật chuyển đổi **IPv6 Tunneling**:',
      options: [
        {
          label: 'A',
          text: 'Header cơ bản của **IPv6 cố định `40 bytes`**, dùng trường `Hop Limit` (8 bit) thay `TTL` và **loại bỏ 3 tính năng** so với IPv4: không có `Header Checksum`, không phân mảnh tại Router trung gian và không có trường `Options` trong header cố định (chuyển sang Extension Headers qua `Next Header`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong kỹ thuật **IPv6 Tunneling**, Router song ngăn xếp đầu đường hầm đóng gói toàn bộ **IPv6 Datagram làm Payload của một gói IPv4** (*packet within a packet*) đi qua mạng lõi IPv4 tới Router cuối hầm để mở vỏ lấy lại gói IPv6 gốc.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Header IPv6 có chiều dài thay đổi từ `20` đến `60 bytes` và yêu cầu mọi Router trung gian phải tính lại `Header Checksum` mỗi khi giảm `Hop Limit`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong IPv6 Tunneling (`A[IPv6] — B[v6/v4] — C[v4] — D[v4] — E[v6/v4] — F[IPv6]`), khi gói tin đi qua chặng `C → D`, header IPv4 bên ngoài mang địa chỉ nguồn/đích `(Src: C, Dst: D)`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (Header cố định `40 B`, bỏ Checksum/Router Fragmentation/Options) và B (Tunneling đóng gói IPv6 trong IPv4) đúng 100%.',
        'C mô tả nhầm Header **IPv4**; D sai vì địa chỉ IPv4 ngoài đường hầm luôn cố định là hai đầu mút hầm **`(Src: B, Dst: E)`**, không đổi thành `(C, D)`!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Chính xác thiết kế tinh gọn 40 bytes của Header IPv6 và nguyên lý Tunneling.',
            '**C — SAI:** Đó là đặc điểm của **IPv4**; IPv6 cố định `40 bytes` và không có `Header Checksum`.',
            '**D — SAI:** Trên mọi chặng bên trong đường hầm (`B → C → D → E`), header IPv4 ngoài giữ nguyên hai đầu đường hầm `(Src: B, Dst: E)`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.4 IPv6 Header & Tunneling',
    },

    // ----------------------- CHƯƠNG 5 (CÂU 71–80 · 10 CÂU) -------------------
    {
      id: 'mock-csc10008-e1-q71',
      number: 71,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Web Cache (`If-Modified-Since` & `304 Not Modified`)**, **Cookie trên nền HTTP stateless** và giao thức **HTTPS** (`MMT.pdf` tr. 13–14):',
      options: [
        {
          label: 'A',
          text: '**HTTP** là giao thức **stateless** (mỗi request độc lập nên đơn giản, dễ mở rộng); để quản lý trạng thái phiên (*stateful*), web sử dụng **Cookie / Session / Token**, tuy nhiên cần lưu ý vấn đề **An toàn mạng** (nguy cơ nghe lén đánh cắp phiên *Session Hijacking* hoặc *third-party tracking*).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Để xác thực đối tượng lưu trong **Web Cache**, Proxy/Client gửi `Conditional GET` kèm header **`If-Modified-Since:`**; nếu đối tượng trên Origin Server chưa đổi, Server trả mã **`304 Not Modified`** (không kèm body) giúp tiết kiệm băng thông.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**HTTPS** chạy mặc định trên **UDP cổng `80`**, và khi đối tượng trong Web Cache chưa thay đổi, Origin Server bắt buộc gửi lại toàn bộ tệp kèm mã **`404 Not Found`**.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**HTTPS (`HTTP + TLS/SSL`, mặc định TCP cổng `443`)** mã hóa toàn bộ thông điệp HTTP (kể cả mật khẩu và Cookie) và xác thực máy chủ, khắc phục rủi ro lộ thông tin dạng rõ trên HTTP thuần.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (HTTP stateless + Cookie/Session/Token + rủi ro An toàn mạng), B (`If-Modified-Since` → `304 Not Modified` body rỗng) và D (`HTTPS = HTTP + TLS/SSL`, TCP `443`) đều khớp chuẩn `MMT.pdf` tr. 13–14.',
        'C sai kép: HTTPS dùng **TCP cổng `443`** (không phải UDP 80) và đối tượng chưa đổi trả **`304 Not Modified`** không kèm body (không phải `404`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chính xác bản chất HTTP stateless/Cookie, cơ chế Conditional GET (`If-Modified-Since` → `304 Not Modified`) và HTTPS (`TLS/SSL`, port `443`).',
            '**C — SAI:** HTTPS chạy trên **TCP cổng `443`**; đối tượng chưa thay đổi trả về mã **`304 Not Modified`** với phần thân rỗng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Web Cache, Cookie & HTTPS',
    },
    {
      id: 'mock-csc10008-e1-q72',
      number: 72,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi so sánh các kỹ thuật **Phát hiện và Sửa lỗi** (`1D Parity`, `2D Parity`, `Internet Checksum`, `CRC`):',
      options: [
        {
          label: 'A',
          text: '**1D Parity** chỉ phát hiện được lỗi số **lẻ** bit (bỏ sót lỗi 2 bit và không sửa lỗi); **2D Parity** vừa phát hiện vừa **sửa được mọi lỗi 1 bit** tại giao điểm hàng lỗi và cột lỗi (đồng thời phát hiện lỗi 2 và 3 bit).',
          isCorrect: true,
        },
        {
          label: 'B',
          text:
            String.raw`Trong **CRC**, nếu đa thức sinh $G(x)$ có bậc $r$ (chuỗi $G$ gồm $r + 1$ bit) thì bên gửi phải thêm $r + 1$ bit ` +
            '`0` vào sau dữ liệu, và chuẩn Ethernet dùng **CRC-32** để tự sửa lỗi cụm dài 32 bit.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`Trong **CRC**, phép chia modulo-2 thực hiện bằng phép **XOR** không mượn; đa thức sinh bậc $r$ phát hiện được mọi lỗi cụm (*burst error*) dài **$\le r$ bit** ($< r + 1$ bit), và tại bên nhận chia khung $T'$ cho $G$ ra số dư bằng ` +
            '`0` thì không phát hiện lỗi.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong **Internet Checksum** (cộng bù 1), bên nhận cộng tất cả các từ dữ liệu cùng Checksum; nếu kết quả ra toàn bit `0` (`0000...0000`) thì gói tin hợp lệ không lỗi.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (1D vs 2D Parity) và C (CRC modulo-2 XOR, phát hiện lỗi cụm `<= r` bit, bên nhận dư `0`) đều chính xác 100%.',
        'B sai kép: chỉ thêm đúng **`r` bit `0`** (không phải `r+1`) và CRC-32 trên Ethernet chỉ **phát hiện lỗi và hủy khung**, không tự sửa; D sai vì tổng kiểm chứng Checksum phải ra **toàn bit `1`** (không phải toàn bit `0`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Chính xác năng lực của 1D/2D Parity và cơ chế toán học của CRC.',
            String.raw`**B — SAI:** Chỉ thêm đúng $r$ bit ` +
              '`0` (phần dư dài ' +
              String.raw`$r$` +
              ' bit) và CRC là kỹ thuật **phát hiện lỗi** (hủy frame lỗi), không tự sửa lỗi.',
            '**D — SAI:** Tổng kiểm tra ở bên nhận của Internet Checksum (phần bù 1) phải là **toàn bit `1`** (`0xFFFF`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Error Detection & CRC',
    },
    {
      id: 'mock-csc10008-e1-q73',
      number: 73,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về **Mã sửa lỗi Hamming Code** và **Khoảng cách Hamming ($d_{\min}$)** (` +
        '`HammingCode.pdf`):',
      options: [
        {
          label: 'A',
          text: String.raw`Số bit kiểm tra tối thiểu $p$ cần thêm cho $d$ bit dữ liệu thỏa bất đẳng thức $2^p \ge d + p + 1$ (trong đó $+1$ dành cho trạng thái "không có lỗi" ` +
            '`syndrome = 0`), và các bit parity được đặt tại các vị trí lũy thừa của 2 (`1, 2, 4, 8, ...`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text:
            String.raw`Theo quy tắc "lấy $k$, bỏ $k$" (đánh số từ $1$ từ trái sang phải): $p_1$ kiểm tra vị trí ` +
            '`1, 3, 5, 7, 9, 11...`, ' +
            String.raw`$p_2$` +
            ' kiểm tra `2, 3, 6, 7, 10, 11...`, ' +
            String.raw`$p_4$` +
            ' kiểm tra `4, 5, 6, 7, 12...`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Một bộ mã có khoảng cách Hamming tối thiểu $d_{\min}$ phát hiện được tối đa $d_{\min} - 1$ bit lỗi và sửa được tối đa $\lfloor(d_{\min} - 1)/2\rfloor$ bit lỗi (mã Hamming chuẩn có $d_{\min} = 3 \implies$ phát hiện $2$ lỗi, sửa $1$ lỗi).`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Mã Hamming chỉ hoạt động với quy ước **Even Parity**, hoàn toàn không thể áp dụng cho quy ước **Odd Parity**.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (`2^p >= d + p + 1`, vị trí `2^k`), B (quy tắc lấy `k` bỏ `k`) và C (công thức `d_min`, chuẩn Hamming `d_min = 3`) đều đúng 100%.',
        'D sai vì ngay trong `HammingCode.pdf` có cả **Cách 1 (Odd Parity, Slides 9–14)** và **Cách 2 (Even Parity, Slides 15–24)**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Chính xác bất đẳng thức Hamming, quy tắc nhóm bit kiểm tra và công thức khoảng cách Hamming.',
            '**D — SAI:** Mã Hamming áp dụng được cho cả **Even Parity** (tổng bit `1` chẵn) và **Odd Parity** (tổng bit `1` lẻ) miễn hai đầu thống nhất quy ước.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Hamming Theory',
    },
    {
      id: 'mock-csc10008-e1-q74',
      number: 74,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Kiểm tra nhanh các bài toán về **Mã Hamming và Khoảng cách Hamming**:',
      options: [
        {
          label: 'A',
          text: String.raw`Để mã hóa khối dữ liệu $d = 7\ \text{bit}$ bằng Mã Hamming, chỉ cần $p = 3\ \text{bit}$ parity (tạo từ mã $M = 10\ \text{bit}$).`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Với dữ liệu $d = 7\ \text{bit}$ (hoặc $d = 8\ \text{bit}$), số bit parity tối thiểu là $p = 4$ (tạo từ mã $M = 11$ hoặc $M = 12\ \text{bit}$), vì $p = 3$ chỉ thỏa tối đa đến $d = 4$ ($2^3 = 8 \ge 4 + 3 + 1$).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Một bộ mã có khoảng cách Hamming tối thiểu $d_{\min} = 4$ có khả năng tự sửa được tới **$2$ bit lỗi** trong cùng một từ mã.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Khi giải mã Hamming 1-bit lỗi ở phía nhận, nếu **chỉ có duy nhất nhóm $p_4$ báo lỗi** (các nhóm $p_1, p_2, p_8$ đều đúng) thì vị trí lỗi là $\text{pos} = 4$ — tức lỗi nằm ở chính bit parity $p_4$, các bit dữ liệu vẫn nguyên vẹn.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Thử $d = 7$: với $p = 3 \implies 2^3 = 8 < 7 + 3 + 1 = 11$ (sai!); với $p = 4 \implies 2^4 = 16 \ge 7 + 4 + 1 = 12$ (đúng) ⇒ A sai, B đúng.`,
        String.raw`Với $d_{\min} = 4$: phát hiện $4 - 1 = 3$ lỗi nhưng chỉ sửa $\lfloor 3/2 \rfloor = 1$ lỗi (C sai); chỉ duy nhất $p_4$ sai thì syndrome $= 4$ đúng vị trí bit parity $p_4$ (D đúng).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** $p = 4$ đáp ứng cho $d \in [5, 11]$ (nên $d = 7, 8$ đều cần $p = 4$); khi chỉ 1 nhóm $p_k$ lỗi thì bit bị đảo chính là bit parity tại vị trí $k$.`,
            String.raw`**A — SAI:** $2^3 = 8 < 7 + 3 + 1 = 11$, không đủ mã hóa 10 vị trí + trạng thái không lỗi.`,
            String.raw`**C — SAI:** $\lfloor (4 - 1)/2 \rfloor = 1$, nên $d_{\min} = 4$ chỉ sửa được tối đa **$1$ bit lỗi** (phát hiện được 3 lỗi).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Hamming Calculation',
    },
    {
      id: 'mock-csc10008-e1-q75',
      number: 75,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **hệ thống DNS nâng cao** (vai trò **ICANN**, `UDP 53` vs `TCP 53`, phân cấp DNS, `Recursive` vs `Iterative` và các bản ghi tài nguyên):',
      options: [
        {
          label: 'A',
          text: 'Tổ chức **ICANN** (*Internet Corporation for Assigned Names and Numbers*) chịu trách nhiệm điều phối hệ thống tên miền toàn cầu (quản lý **Root DNS**, cấp phát các miền cấp cao **TLD**) và phối hợp phân bổ không gian địa chỉ IP.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong cơ chế phân giải DNS, truy vấn **Iterative (tuần tự)** buộc máy chủ DNS nhận yêu cầu phải tự đi hỏi trọn chuỗi máy chủ khác đến khi có IP cuối cùng trả về, còn truy vấn **Recursive (đệ quy)** chỉ trả về địa chỉ Name Server gần đích hơn.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Hệ thống phân cấp DNS gồm **Root (`13` máy chủ logic) → TLD → Authoritative → Local DNS**; ở tầng giao vận, DNS dùng **UDP cổng `53`** cho truy vấn thường và **TCP cổng `53`** cho **Zone Transfer** (đồng bộ giữa Primary NS và Secondary NS).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Các bản ghi DNS cốt lõi gồm: **`A`** (tên miền → IPv4), **`AAAA`** (tên miền → IPv6), **`CNAME`** (bí danh tên miền), **`MX`** (Mail Server), **`NS`** (Name Server của zone) và **`PTR`** (phân giải ngược IP → tên miền).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (vai trò ICANN), C (phân cấp Root 13 logical → TLD → Authoritative → Local + UDP 53 truy vấn thường vs TCP 53 Zone Transfer theo `MMT.pdf` tr. 16) và D (6 bản ghi `A/AAAA/CNAME/MX/NS/PTR`) đều đúng 100%.',
        'B đảo ngược hoàn toàn định nghĩa **Recursive** (server tự đi tìm câu trả lời cuối cùng) và **Iterative** (server trả địa chỉ Name Server gần nhất để bên hỏi tự đi hỏi tiếp).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác vai trò ICANN, phân cấp DNS, cặp giao thức UDP/TCP cổng 53 (`MMT.pdf` tr. 16) và ý nghĩa các bản ghi `A, AAAA, CNAME, MX, NS, PTR`.',
            '**B — SAI:** **Recursive** là server tự đi phân giải đến kết quả cuối cùng; **Iterative** là server trả gợi ý Name Server kế tiếp cho bên truy vấn tự hỏi tiếp.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.2 DNS & ICANN',
    },
    {
      id: 'mock-csc10008-e1-q76',
      number: 76,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **cấu trúc TCP Header 20 bytes (`MMT.pdf` tr. 21–22)**, 6 cờ điều khiển và cơ chế **mở / đóng kết nối TCP**:',
      options: [
        {
          label: 'A',
          text: '**TCP Header cơ bản (`20 bytes`)** gồm `Source/Dest Port (16b)`, `Sequence Number (32b)`, `Acknowledgment Number (32b)`, **`Header Length (4b)`** (đơn vị 4 bytes), 6 cờ **`URG, ACK, PSH, RST, SYN, FIN`**, **`Receive Window / rwnd (16b)`**, **`Checksum (16b)`** và **`Urgent Pointer (16b)`**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong 6 cờ TCP Header, cờ **`RST`** dùng để mở kết nối mới trong bắt tay 3 bước, cờ **`FIN`** dùng để báo dữ liệu khẩn cấp kèm `Urgent Pointer`, còn cờ **`PSH`** dùng để đóng kết nối.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Do TCP là giao thức bán song công (*half-duplex*), quá trình thiết lập kết nối cần **4 bước** còn đóng kết nối hợp lệ hai chiều chỉ cần duy nhất **1 gói `RST`** mà hai bên không cần xác nhận `ACK`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'TCP thiết lập kết nối bằng **bắt tay 3 bước (`SYN → SYN-ACK → ACK`)** để đồng bộ số thứ tự khởi đầu (ISN) và chuẩn bị tài nguyên; do hoạt động song công toàn phần (*full-duplex*), đóng kết nối đầy đủ hai chiều thực hiện theo **4 bước** (mỗi chiều gửi độc lập cặp `FIN → ACK`).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A liệt kê chính xác đầy đủ các trường trong 20-byte TCP Header (`16+16+32+32+4+6+6+16+16+16 = 160 bits = 20 B`); D phân biệt chuẩn 3-way Handshake và 4-way Teardown trên kênh full-duplex.',
        'B tráo đổi sai chức năng của `RST` (reset/ngắt bất thường), `FIN` (đóng kết nối), `URG` (dữ liệu khẩn cấp) và `PSH` (đẩy dữ liệu ngay); C sai vì TCP là full-duplex, mở 3 bước và đóng hợp lệ 4 bước.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn cấu trúc 20 bytes TCP Header (`MMT.pdf` tr. 21–22), đủ 6 cờ điều khiển và cơ chế mở 3 bước / đóng 4 bước full-duplex.',
            '**B — SAI:** `SYN` mở kết nối, `FIN` đóng kết nối, `RST` thiết lập lại/ngắt đột ngột, `URG` báo `Urgent Pointer` hợp lệ, `PSH` yêu cầu đẩy dữ liệu ngay lên tầng ứng dụng.',
            '**C — SAI:** TCP hỗ trợ **full-duplex**, mở bằng **3-way handshake** và đóng chuẩn bằng **4-way teardown (`FIN/ACK`)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #01 · Ch.3 TCP Header & Handshake',
    },
    {
      id: 'mock-csc10008-e1-q77',
      number: 77,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Proxy–Firewall chuyên sâu** (phân loại Firewall L3/L4 vs L7, 3 mô hình Proxy, Web Cache và khác biệt với NAT):',
      options: [
        {
          label: 'A',
          text: '**Packet-filtering Firewall (Tầng 3/4)** lọc gói tin dựa trên địa chỉ IP, Port, giao thức và cờ TCP (nhanh nhưng không hiểu ngữ nghĩa ứng dụng); còn **Application Firewall (Tầng 7)** phân tích sâu nội dung giao thức ứng dụng (như URL, header HTTP, lệnh dịch vụ).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Forward Proxy** đứng phía Client đại diện truy cập Internet (ẩn IP Client, kiểm soát truy cập, cache); **Reverse Proxy** đứng phía trước cụm Server (che giấu máy chủ nội bộ, cân bằng tải, cache); còn **Transparent Proxy** được hạ tầng mạng tự chuyển hướng mà Client **không cần tự cấu hình** trên trình duyệt.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khác với **NAT** (Tầng 3/4 chỉ dịch trực tiếp địa chỉ IP/Port trên gói tin, **không** lưu Web Cache), **Proxy Server** (Tầng 7) chấm dứt kết nối từ Client và mở kết nối riêng tới Origin Server nên có thể **lưu Web Cache** và kiểm soát chính sách ở mức ứng dụng.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Reverse Proxy** có chức năng chính là cấp phát địa chỉ IP động cho các máy trong LAN, còn **Packet-filtering Firewall** tự động giải mã toàn bộ nội dung HTML và Cookie trong tầng ứng dụng.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (Firewall L3/L4 vs L7), B (Forward vs Reverse vs Transparent Proxy) và C (khác biệt cốt lõi giữa Proxy L7 có Web Cache với NAT L3/L4) đều chính xác 100%.',
        'D sai kép: cấp phát IP động là của **DHCP**, và Packet-filtering Firewall hoạt động ở L3/L4 nên **không** phân tích nội dung HTML/Cookie tầng 7.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Phân biệt sắc nét Packet-filtering vs Application Firewall, 3 mô hình Proxy (Forward/Reverse/Transparent) và sự khác biệt giữa Proxy Server với NAT.',
            '**D — SAI:** Cấp IP động là chức năng của **DHCP**; kiểm tra sâu nội dung HTML/Cookie ở Tầng 7 thuộc về **Application Firewall / Proxy**, không phải Packet-filtering Firewall.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #01 · Ch.2 Proxy–Firewall Chuyên sâu',
    },
    {
      id: 'mock-csc10008-e1-q78',
      number: 78,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét **Địa chỉ MAC (48-bit)**, phân biệt **MAC vs IP** và giao thức phân giải địa chỉ **ARP**:',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ **MAC** (Tầng 2) dài **48 bit (6 bytes)**, có cấu trúc **phẳng (*flat*)** và **di động (*portable*)** gồm **3 bytes đầu OUI** do **IEEE** cấp cho nhà sản xuất và **3 bytes sau** định danh duy nhất cho giao diện mạng; địa chỉ Broadcast tầng 2 là **`FF:FF:FF:FF:FF:FF`**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**ARP** phân giải từ địa chỉ IP sang địa chỉ MAC trong cùng một mạng LAN: **`ARP Request`** gửi dạng **Broadcast** (không vượt qua Router), còn **`ARP Reply`** gửi dạng **Unicast**; ánh xạ `<IP; MAC; TTL>` được lưu tạm trong **ARP Table (RAM)**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi Host A muốn gửi gói tin tới Host B nằm ở một **mạng con khác**, Host A sẽ phát `ARP Request` vượt qua Router sang mạng của B để lấy trực tiếp địa chỉ MAC của Host B.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Địa chỉ **MAC** có cấu trúc phân cấp theo vùng mạng nên tự động thay đổi mỗi khi thiết bị di chuyển sang mạng LAN khác, trong khi địa chỉ **IP** luôn cố định không đổi theo mạng.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'A (MAC 48-bit, phẳng, di động, OUI IEEE, Broadcast `FF:FF:FF:FF:FF:FF`) và B (ARP Request Broadcast → Reply Unicast, ARP Table trong RAM) đúng 100%.',
        'C sai vì Router chặn Broadcast tầng 2 nên A chỉ ARP hỏi **MAC của Default Gateway**; D đảo ngược hoàn toàn đặc tính giữa **MAC** (phẳng, di động, không đổi khi chuyển LAN) và **IP** (phân cấp, thay đổi theo mạng con).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Chính xác cấu trúc địa chỉ MAC 48-bit (OUI IEEE, `FF:FF:FF:FF:FF:FF`) và quy trình hỏi–đáp/lưu đệm của ARP.',
            '**C — SAI:** Khi đích ở mạng con khác, Host A chỉ gửi ARP hỏi địa chỉ MAC của **Default Gateway (Router)** trong cùng LAN.',
            '**D — SAI:** Địa chỉ **IP** mới có cấu trúc phân cấp và thay đổi theo mạng con; địa chỉ **MAC** phẳng và di động theo thiết bị.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.5 MAC & ARP',
    },
    {
      id: 'mock-csc10008-e1-q79',
      number: 79,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **cấu trúc khung Ethernet (IEEE 802.3)**, **EtherType**, **bảng CAM** và **Switch Cut-through / VLAN 802.1Q**:',
      options: [
        {
          label: 'A',
          text: 'Khung Ethernet mở đầu bằng **`8 bytes` Preamble + SFD**, tiếp theo là **`Dest MAC (6 B)` đứng TRƯỚC `Src MAC (6 B)`**, `EtherType/Length (2 B)`, `Data + Pad (46–1500 B)` và `CRC-32 / FCS (4 B)`; chính việc đặt `Dest MAC` trước giúp Switch **Cut-through** chỉ cần đọc **`14 bytes` đầu** là tra **bảng CAM** chuyển tiếp ngay.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Ethernet là giao thức hướng kết nối, truyền tin cậy ở Tầng 2: mỗi khi nhận khung hợp lệ, bên nhận luôn gửi khung `ACK` tầng 2 và yêu cầu gửi lại ngay nếu phát hiện lỗi `CRC-32`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Các giá trị **EtherType** chuẩn gồm: **`0x0800` (IPv4)**, **`0x0806` (ARP)**, **`0x8100` (VLAN IEEE 802.1Q)** và **`0x86DD` (IPv6)**; nếu dữ liệu nhỏ hơn `46 bytes` phải chèn **Pad** để chiều dài khung (không tính Preamble) đạt tối thiểu **`64 bytes`**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trên **Switch hỗ trợ VLAN (IEEE 802.1Q)**, các cổng **Trunk** nối giữa các Switch chèn thêm thẻ **802.1Q (`4 bytes`, chứa `TPID = 0x8100` và `12-bit VLAN ID`)**, giúp tách biệt **Broadcast Domain** và bảng **CAM** theo từng VLAN ngay tại Tầng 2.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'A (cấu trúc Ethernet Frame + lý do `Dest MAC` trước `Src MAC` cho Cut-through `14 B` & bảng CAM), C (bảng EtherType `0x0800, 0x0806, 0x8100, 0x86DD` + Pad `46 B` / min `64 B`) và D (VLAN 802.1Q tag `4 B` tách Broadcast Domain & bảng CAM) đúng 100%.',
        'B sai vì Ethernet chuẩn là **không kết nối (*connectionless*) và không tin cậy (*unreliable*)**: sai `CRC-32` thì hủy bỏ khung lặng lẽ, không gửi ACK/NAK tầng 2.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Chính xác cấu trúc khung Ethernet 802.3, tối ưu Cut-through `14 bytes`, bảng EtherType và cơ chế gắn thẻ VLAN 802.1Q trên cổng Trunk.',
            '**B — SAI:** Ethernet không thiết lập kết nối và không gửi ACK/NAK tầng 2; khung lỗi `CRC-32` bị hủy bỏ và để giao thức tầng trên (như TCP) khôi phục nếu cần.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Ethernet Frame, CAM & VLAN',
    },
    {
      id: 'mock-csc10008-e1-q80',
      number: 80,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế tự học của **Ethernet Switch** và mạng LAN ảo **VLAN (IEEE 802.1Q)**:',
      options: [
        {
          label: 'A',
          text: 'Ethernet Switch tự động học bảng chuyển mạch (*Switch Table*) bằng cách ghi nhận **`Destination MAC`** của khung vừa nhận kèm cổng vào.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khi nhận một khung có `Destination MAC` chưa tồn tại trong bảng Switch Table, Switch sẽ hủy bỏ (*Filtering*) khung đó để tiết kiệm băng thông.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Switch luôn tự học từ **`Source MAC`** kèm cổng vào; khi tra `Destination MAC`: cùng cổng vào thì **Filtering (hủy)**, khác cổng thì **Forwarding (chuyển đúng cổng đích)**, chưa có trong bảng hoặc là Broadcast `FF-FF-FF-FF-FF-FF` thì **Flooding (đẩy ra mọi cổng trừ cổng vào)**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**VLAN (IEEE 802.1Q)** chia một Switch vật lý thành nhiều mạng LAN ảo độc lập nhằm **cô lập Broadcast Domain ngay tại Tầng 2**; các cổng **Trunk** nối giữa các Switch chèn thêm **4-byte 802.1Q tag** (TPID `0x8100` + 12-bit VLAN ID).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'C (học từ `Source MAC`, 3 hành động Filtering/Forwarding/Flooding theo `Destination MAC`) và D (VLAN 802.1Q cô lập BD ở L2, Trunk tag 4 byte `0x8100`) đúng 100%.',
        'A sập bẫy học nhầm từ `Destination MAC`; B sai vì chưa có trong bảng Switch phải **Flooding**, không phải Filtering!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: C, D',
          items: [
            '**C, D — ĐÚNG:** Chính xác quy tắc Self-learning/Filtering/Forwarding/Flooding của Switch và cấu trúc VLAN 802.1Q.',
            '**A — SAI:** Switch **luôn học từ `Source MAC`** và chỉ tra cứu chuyển tiếp dựa vào `Destination MAC`.',
            '**B — SAI:** Khi `Destination MAC` chưa có trong bảng, Switch thực hiện **Flooding** (phát ra tất cả các cổng ngoại trừ cổng nhận vào).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #01 · Ch.5 Switch & VLAN',
    },
  ],
};
