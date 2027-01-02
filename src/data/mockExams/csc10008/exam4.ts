import type { MockExam } from '../../../types/exam';

const SEC_I = 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)';
const SEC_II = 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)';

export const csc10008Exam4: MockExam = {
  id: 'mock-CSC10008-exam-4',
  subjectCode: 'CSC10008',
  title: 'Đề luyện chuẩn #04 — Quét Bẫy Trắc nghiệm & Phân biệt Khái niệm',
  subtitle:
    '80 câu trắc nghiệm (30 câu 1 chọn + 50 câu Nhiều lựa chọn) · 90 phút · Phạm vi KTHP chuẩn hóa · Subnet < 10 câu · Loại bỏ NIC, Modem, cáp quang, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến',
  yearLabel: 'Bộ 5 Đề chuẩn 80 câu / 90 phút (Biên soạn từ 25 PDF CSC10008 · Phạm vi KTHP chuẩn hóa)',
  format: 'mcq',
  durationMinutes: 90,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    'Cấu trúc chuẩn cuối kỳ HCMUS: **80 câu trắc nghiệm** làm trong **90 phút**, tổng điểm **10.0 điểm** (`0.125 điểm/câu`), không trừ điểm câu sai.',
    '**Phần I (Câu 1–30 · `3.75 điểm`):** Trắc nghiệm **1 lựa chọn đúng duy nhất** (`mcq_single`). **Phần II (Câu 31–80 · `6.25 điểm`):** Trắc nghiệm **nhiều lựa chọn** (`mcq_multi`), gồm đúng **25 câu có 2 đáp án đúng** và **25 câu có 3 đáp án đúng** — phải chọn đúng và đủ tất cả đáp án đúng mới được tính điểm.',
    '**Phạm vi KTHP chuẩn hóa (`MMT.pdf` & `Ques.pdf` · Subnet < 10 câu):** Tập trung cốt lõi Chương 1–5 (Hiệu năng mạng, OSI/TCP-IP, 6 dịch vụ Application, HTTP/1.1–3, Cookie, Cache, Email, DNS, DHCP, Proxy–Firewall, UDP, RDT/GBN/SR, TCP 3-Way/Header/Flow/Congestion, IPv4/Fragmentation/Subnet/NAT/ICMP/IPv6 RFC 5952, Parity/CRC/Hamming, Ethernet 802.3/MAC/ARP, Switch/CAM/VLAN). Đã loại bỏ hoàn toàn NIC, Modem, cáp quang, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến.',
    'Lưu ý minh bạch về học liệu: các câu hỏi bảo mật chỉ bám sát các nội dung đã có trong học liệu môn học (Cookies & An toàn mạng, Firewall, Proxy, HTTPS/TLS, IPsec, SSH vs Telnet).',
    'Chiến thuật làm Đề #04 (**Quét Bẫy & Phân biệt Khái niệm**): đọc thật kỹ các từ phủ định (**"KHÔNG đúng" / "SAI"**), kiểm tra đổi đơn vị `1 Byte = 8 bit`, quy tắc rút gọn IPv6 RFC 5952 và rà soát các cặp khái niệm dễ nhầm trước khi chốt đáp án.',
  ],
  questions: [
    // =========================================================================
    // PHẦN I — TRẮC NGHIỆM 1 LỰA CHỌN (Câu 1–30 · 0.125đ × 30 = 3.75đ)
    // Phạm vi KTHP chuẩn hóa · Subnet < 10 câu
    // =========================================================================

    // ----------------------- CHƯƠNG 1 (Câu 1–5) -----------------------
    {
      id: 'mock-csc10008-e4-q1',
      number: 1,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một gói dữ liệu kích thước $L = 500\ \text{KB}$ (quy ước truyền thông $1\ \text{KB} = 1000\ \text{B}$, $1\ \text{B} = 8\ \text{bits}$) được gửi qua một liên kết đơn có tốc độ truyền $R = 8\ \text{Mbps}$ ($8 \times 10^6\ \text{bps}$), chiều dài liên kết $d = 1000\ \text{km}$ và tốc độ lan truyền tín hiệu $s = 2 \times 10^8\ \text{m/s}$. Bỏ qua trễ xử lý và trễ hàng đợi, cặp giá trị $(d_{\text{trans}},\, d_{\text{prop}})$ và tổng độ trễ $d_{\text{trans}} + d_{\text{prop}}$ lần lượt bằng bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$d_{\text{trans}} = 62.5\ \text{ms}$, $d_{\text{prop}} = 5\ \text{ms}$, tổng $= 67.5\ \text{ms}$.`, isCorrect: false },
        { label: 'B', text: String.raw`$d_{\text{trans}} = 500\ \text{ms}$, $d_{\text{prop}} = 5\ \text{ms}$, tổng $= 505\ \text{ms}$.`, isCorrect: true },
        { label: 'C', text: String.raw`$d_{\text{trans}} = 5\ \text{ms}$, $d_{\text{prop}} = 500\ \text{ms}$, tổng $= 505\ \text{ms}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$d_{\text{trans}} = 500\ \text{ms}$, $d_{\text{prop}} = 50\ \text{ms}$, tổng $= 550\ \text{ms}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Quét Bẫy #1 (Byte $\to$ bit): $L = 500 \times 1000 \times 8 = 4 \times 10^6\ \text{bits}$, chia $R = 8 \times 10^6\ \text{bps}$ ra $d_{\text{trans}} = 0.5\ \text{s} = 500\ \text{ms}$.`,
        String.raw`Quét Bẫy #2 (tên độ trễ): $d_{\text{prop}} = d/s = 10^6 / (2 \times 10^8) = 5\ \text{ms}$, không đảo tên với $d_{\text{trans}}$.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Đáp án B.** Ta có $d_{\text{trans}} = \frac{L}{R} = \frac{500 \times 10^3 \times 8}{8 \times 10^6} = 0.5\ \text{s} = 500\ \text{ms}$ và $d_{\text{prop}} = \frac{d}{s} = \frac{1000 \times 10^3}{2 \times 10^8} = 0.005\ \text{s} = 5\ \text{ms}$, tổng $= 505\ \text{ms}$. Loại **A** vì quên nhân $8$ từ Byte sang bit ($62.5\ \text{ms}$); loại **C** vì tráo tên $d_{\text{trans}}$ và $d_{\text{prop}}$; loại **D** vì đổi sai bậc $10$ của $d_{\text{prop}}$.`,
        },
      ],
      pitfalls: ['Bẫy kinh điển: quên nhân 8 khi đổi KB sang bit (rơi vào A) hoặc tráo Transmission Delay (L/R) với Propagation Delay (d/s) (rơi vào C).'],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q2',
      number: 2,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một router có tốc độ đường truyền đầu ra $R = 20\ \text{Mbps}$. Các gói tin có kích thước cố định $L = 1250\ \text{B}$ đến bộ đệm hàng đợi với tốc độ trung bình $a = 2500\ \text{pkts/s}$. Cường độ lưu lượng (Traffic Intensity) $I = \frac{L \cdot a}{R}$ bằng bao nhiêu và hệ quả nào xảy ra tại router?`,
      options: [
        { label: 'A', text: String.raw`$I = 0.15625 < 1$; hàng đợi gần như rỗng và không xảy ra mất gói tin.`, isCorrect: false },
        { label: 'B', text: String.raw`$I = 1.25 > 1$; chỉ làm tăng Propagation Delay $d_{\text{prop}}$ mà không làm mất gói tin.`, isCorrect: false },
        { label: 'C', text: String.raw`$I = 1.25 > 1$; độ trễ hàng đợi $d_{\text{queue}}$ tăng không giới hạn và xảy ra mất gói (packet loss) khi bộ đệm tràn.`, isCorrect: true },
        { label: 'D', text: String.raw`$I = 0.80 < 1$; tốc độ phát vượt tốc độ đến nên hàng đợi luôn ổn định hữu hạn.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 1250\ \text{B} = 1250 \times 8 = 10\,000\ \text{bits}$, rồi tính $I = \frac{10\,000 \times 2500}{20 \times 10^6} = 1.25 > 1$.`,
        String.raw`Khi $I > 1$, tốc độ bit đến ($25\ \text{Mbps}$) vượt tốc độ truyền ra ($20\ \text{Mbps}$) $\implies$ tràn buffer gây Packet Loss.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Đáp án C.** Ta có $I = \frac{(1250 \times 8) \times 2500}{20 \times 10^6} = \frac{25 \times 10^6}{20 \times 10^6} = 1.25 > 1$. Do lưu lượng đến lớn hơn năng lực xả của đường ra, bộ đệm hữu hạn bị tràn và router buộc phải hủy gói (**Packet Loss**). Loại **A** vì quên nhân $8$ từ Byte sang bit; loại **B** vì $d_{\text{prop}}$ không phụ thuộc lưu lượng; loại **D** vì đảo ngược phân số ($20/25 = 0.8$).`,
        },
      ],
      pitfalls: ['Quên nhân 8 cho kích thước gói L tính bằng Byte sẽ tính nhầm I = 0.15625 và kết luận ngược hoàn toàn về mất gói.'],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q3',
      number: 3,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây **SAI** khi nói về chuyển mạch mạng (Circuit vs Packet Switching) và các tổ chức chuẩn hóa viễn thông?',
      options: [
        { label: 'A', text: String.raw`Trên liên kết $1\ \text{Gbps}$ với mỗi người dùng cần $100\ \text{Mbps}$ nhưng chỉ hoạt động $10\%$ thời gian, Circuit Switching hỗ trợ tối đa $10$ user còn Packet Switching hỗ trợ tới $35$ user (xác suất nghẽn $< 0.0005$).`, isCorrect: false },
        { label: 'B', text: 'Trong Circuit Switching, FDMA chia dải tần số thành các kênh cố định, còn TDMA chia thời gian thành các khe tuần hoàn và đòi hỏi đồng bộ hóa thời gian chặt chẽ.', isCorrect: false },
        { label: 'C', text: 'Các tổ chức như IEEE, ANSI, TIA, EIA và ITU-T xây dựng các chuẩn giao thức viễn thông và mạng máy tính.', isCorrect: false },
        { label: 'D', text: 'Circuit Switching sử dụng ghép kênh thống kê (Statistical Multiplexing) và cơ chế Store-and-Forward, trong khi Packet Switching dành riêng băng thông cố định suốt phiên gọi.', isCorrect: true },
      ],
      thinkingSteps: [
        'Đọc kỹ từ phủ định **SAI** trong câu hỏi và đối chiếu cặp khái niệm dễ nhầm Circuit Switching vs Packet Switching.',
        'Kiểm tra D: đảo ngược hoàn toàn đặc trưng của hai phương thức chuyển mạch!',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án D (Phát biểu SAI).** Ghép kênh thống kê (*Statistical Multiplexing*) và lưu–chuyển (*Store-and-Forward*) là đặc trưng của **Packet Switching**, còn dành riêng tài nguyên cố định suốt phiên gọi là đặc trưng của **Circuit Switching**. Các phát biểu **A, B, C** đều chính xác theo tài liệu Chương 1.',
        },
      ],
      pitfalls: ['Đọc lướt bỏ qua chữ **SAI** hoặc nhầm lẫn ghép kênh thống kê thuộc về Circuit Switching.'],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q4',
      number: 4,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Theo bảng phân loại **6 dịch vụ tầng Application** trong giáo trình (`MMT.pdf` tr. 12) kết hợp với cổng chuẩn tầng Giao vận, một quản trị viên cần cấu hình phân nhóm lưu lượng cho 6 dịch vụ: **Web**, **Email**, **Truyền file (FTP)**, **Voice/Video (VoIP, Streaming)**, **Game online** và **DNS (truy vấn thường)**. Nhận định nào sau đây là **CHÍNH XÁC**?',
      options: [
        { label: 'A', text: 'Ba nhóm dịch vụ **không chấp nhận mất dữ liệu** là **Web** (`HTTP 80`, `HTTPS 443`), **Email** (`SMTP 25`, `POP3 110`, `IMAP 143`) và **Truyền file** (`FTP 21/20`) dùng **TCP**; ba nhóm ưu tiên độ trễ thấp là **Voice/Video (VoIP, Streaming)**, **Game online** và **DNS (truy vấn thường, cổng `53`)** dùng **UDP**.', isCorrect: true },
        { label: 'B', text: 'Cả **Truyền file (FTP 21/20)** lẫn **Email (SMTP 25)** đều ưu tiên tốc độ nên dùng **UDP**, còn **Voice/Video thời gian thực** và **Game online** bắt buộc dùng **TCP** để không bao giờ mất gói.', isCorrect: false },
        { label: 'C', text: '**Web (HTTP 80)** và **Truyền file (FTP 21)** chạy trên **TCP**, nhưng **Email (SMTP 25, POP3 110, IMAP 143)** và **Game online** đều chạy hoàn toàn trên **UDP** vì chấp nhận mất dữ liệu.', isCorrect: false },
        { label: 'D', text: 'Cả 6 nhóm dịch vụ tầng Application (**Web, Email, FTP, Voice/Video, Game online, DNS**) đều bắt buộc chạy trên **TCP** để đảm bảo truyền tin cậy và giới hạn độ trễ dưới `100 ms`.', isCorrect: false },
      ],
      thinkingSteps: [
        'Đối chiếu bảng 6 dịch vụ tầng Application (`MMT.pdf` tr. 12): **TCP** gồm `Web (HTTP/HTTPS)`, `Email (SMTP/IMAP/POP3)`, `FTP`; **UDP** gồm `Voice/Video (VoIP/Streaming)`, `Game online`, `DNS` (truy vấn thường).',
        'Kiểm tra cổng chuẩn: `HTTP 80`, `HTTPS 443`, `SMTP 25`, `POP3 110`, `IMAP 143`, `FTP 21/20`, `DNS 53` — chỉ có phương án **A** đúng cả giao thức Transport lẫn cổng chuẩn!',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A.** Khớp 100% bảng 6 dịch vụ tầng Application (`MMT.pdf` tr. 12): **Web, Email, FTP** không chấp nhận mất dữ liệu nên dùng **TCP** (với bộ cổng chuẩn `80/443`, `25/110/143`, `21/20`); **Voice/Video, Game online** (chấp nhận mất nhẹ, yêu cầu độ trễ thấp) và **DNS truy vấn thường** (nhanh, gọn, cổng `53`) dùng **UDP** (lưu ý DNS chỉ dùng thêm TCP `53` cho Zone Transfer hoặc phản hồi lớn). Loại **B, C** vì xếp nhầm TCP/UDP; loại **D** vì gán tất cả cho TCP và gán nhầm bảo đảm trễ `< 100 ms` cho TCP.',
        },
      ],
      pitfalls: ['Đừng nhầm Email/FTP sang UDP hoặc tưởng TCP đảm bảo được giới hạn độ trễ thời gian thực `< 100 ms`.'],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q5',
      number: 5,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Quan sát sơ đồ ánh xạ mô hình OSI 7 tầng sang chồng giao thức TCP/IP 5 tầng và quá trình đóng gói dữ liệu (**Encapsulation**) bên dưới. Phương án nào điền **CHÍNH XÁC** các vị trí `[X]`, `[Y]`, `[Z]` và phạm vi tầng xử lý của thiết bị trung gian?',
      promptDiagram: `flowchart LR
    subgraph OSI["Mo hinh OSI (7 tang)"]
      direction TB
      O7["7. Application"] --- O6["6. [X]: Ma hoa, nen, dinh dang"]
      O6 --- O5["5. Session: Dong bo phien"]
      O5 --- O4["4. Transport"]
      O4 --- O3["3. Network"]
      O3 --- O2["2. Data Link"]
      O2 --- O1["1. Physical"]
    end
    subgraph TCPIP["TCP/IP 5 tang & PDU (Encapsulation)"]
      direction TB
      T5["Application -> Message"] --> T4["Transport -> [Y]"]
      T4 --> T3["Network -> Packet"]
      T3 --> T2["[Z] -> Frame (Header + Trailer FCS)"]
      T2 --> T1["Physical -> Bits"]
    end
    O7 -.-> T5
    O4 -.-> T4
    O3 -.-> T3
    O2 -.-> T2
    O1 -.-> T1`,
      options: [
        { label: 'A', text: '`[X]` = Session · `[Y]` = Packet · `[Z]` = Data Link · Switch xử lý 3 tầng, Router xử lý 4 tầng.', isCorrect: false },
        { label: 'B', text: '`[X]` = Presentation · `[Y]` = Frame · `[Z]` = Transport · Switch xử lý 2 tầng, Router xử lý 2 tầng.', isCorrect: false },
        { label: 'C', text: '`[X]` = Presentation · `[Y]` = Segment (TCP) / Datagram (UDP) · `[Z]` = Data Link · Switch L2 xử lý 2 tầng (L1–L2), Router xử lý 3 tầng (L1–L3).', isCorrect: true },
        { label: 'D', text: '`[X]` = Presentation · `[Y]` = Segment · `[Z]` = Network · Mọi tầng từ Transport xuống Physical đều gắn thêm Trailer FCS.', isCorrect: false },
      ],
      thinkingSteps: [
        'Tầng 6 OSI chuyên mã hóa/nén/định dạng là **Presentation** (`[X]`); PDU tầng Transport là **Segment/Datagram** (`[Y]`); tầng duy nhất gắn cả Header lẫn Trailer FCS tạo Frame là **Data Link** (`[Z]`).',
        'Trong mô hình 5 tầng, Switch L2 chỉ xử lý 2 tầng (Physical, Data Link), còn Router xử lý 3 tầng (Physical, Data Link, Network).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án C.** Tầng 6 OSI là **Presentation**; PDU tầng Transport là **Segment** (TCP) / **Datagram** (UDP); tầng **Data Link** là tầng duy nhất gắn thêm cả Header lẫn Trailer (FCS); Switch L2 xử lý 2 tầng và Router xử lý 3 tầng. Loại **A** (nhầm `[X]`/`[Y]` và số tầng), **B** (đảo PDU Frame và tầng), **D** (gán sai Trailer FCS cho mọi tầng).',
        },
      ],
      pitfalls: ['Dễ nhầm chức năng của Tầng 6 (Presentation: mã hóa/nén) với Tầng 5 (Session: đồng bộ phiên), hoặc tưởng Router xử lý tới tầng Transport.'],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề #04 · Ch.1',
    },

    // ----------------------- CHƯƠNG 2 (Câu 6–12) -----------------------
    {
      id: 'mock-csc10008-e4-q6',
      number: 6,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây **KHÔNG ĐÚNG** khi nói về giao thức **HTTP** ở tầng Ứng dụng?',
      options: [
        { label: 'A', text: 'HTTP là giao thức kiểu **Push** và tự thân là giao thức **stateful** (Web Server mặc định luôn lưu trạng thái các request trước đó mà không cần dùng Cookie hay Session).', isCorrect: true },
        { label: 'B', text: 'Phương thức `GET` gắn tham số đầu vào trực tiếp trên URL query string (Entity Body rỗng), còn `POST` gửi dữ liệu biểu mẫu trong phần Entity Body.', isCorrect: false },
        { label: 'C', text: 'Trong cơ chế Conditional `GET` (`If-Modified-Since:`), nếu đối tượng trên Origin Server chưa thay đổi, Server trả về `304 Not Modified` với Entity Body rỗng.', isCorrect: false },
        { label: 'D', text: 'Persistent HTTP (HTTP/1.1) tái sử dụng chung một kết nối TCP để truyền nhiều đối tượng, giúp giảm đáng kể số RTT so với Non-persistent HTTP (HTTP/1.0).', isCorrect: false },
      ],
      thinkingSteps: ['Quét Bẫy #4 & #5: HTTP là giao thức **Pull** và **stateless** (phi trạng thái) — phát biểu A sai cả hai vế!'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A (Phát biểu KHÔNG ĐÚNG).** Bản chất **HTTP** là giao thức **Pull** (Client chủ động kéo tài nguyên) và **stateless** (Server không tự lưu trạng thái giữa các request; muốn có phiên đăng nhập/giỏ hàng phải dùng Cookies, Sessions hoặc Tokens). Các phát biểu **B, C, D** đều đúng.',
        },
      ],
      pitfalls: ['Nhầm rằng vì đăng nhập được trên web nên HTTP là stateful, hoặc đảo chiều Pull (HTTP) với Push (SMTP).'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q7',
      number: 7,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Liên hệ giữa **HTTP Cookies** và **An toàn mạng / Quyền riêng tư** (`Ques.pdf`), phát biểu nào sau đây là **SAI**?',
      options: [
        { label: 'A', text: 'Cơ chế Cookie gồm 4 thành phần: header `Set-Cookie:` trong HTTP Response, header `Cookie:` trong HTTP Request, tệp cookie trên trình duyệt người dùng và cơ sở dữ liệu back-end của website.', isCorrect: false },
        { label: 'B', text: 'Third-party cookies cho phép theo dõi lịch sử duyệt web xuyên trang (tracking), còn Session Cookie bị lộ qua HTTP không mã hóa có thể dẫn tới chiếm đoạt phiên (Session Hijacking).', isCorrect: false },
        { label: 'C', text: 'Các cờ bảo vệ chuẩn cho Cookie gồm `Secure` (chỉ gửi qua HTTPS), `HttpOnly` (ngăn JavaScript đọc cookie, giảm rủi ro XSS) và `SameSite` (hạn chế tấn công CSRF).', isCorrect: false },
        { label: 'D', text: 'Cookie tự động mã hóa toàn bộ gói tin HTTP ở tầng Giao vận và tầng Liên kết, do đó khi bật Cookie người dùng không cần sử dụng HTTPS/TLS nữa.', isCorrect: true },
      ],
      thinkingSteps: ['Cookie chỉ mang mã định danh trạng thái (Session ID/User ID), **không hề mã hóa đường truyền**; ngược lại chính Cookie cần HTTPS (`Secure`) để khỏi bị nghe lén!'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án D (Phát biểu SAI).** Cookie hoàn toàn không có chức năng mã hóa đường truyền và không thể thay thế HTTPS/TLS; nếu gửi Cookie phiên qua HTTP văn bản rõ, kẻ nghe lén dễ dàng đánh cắp để mạo danh (**Session Hijacking**). Các phát biểu **A, B, C** đều chính xác.',
        },
      ],
      pitfalls: ['Hiểu lầm Cookie là cơ chế mã hóa bảo mật thay vì cơ chế duy trì trạng thái trên nền HTTP stateless.'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q8',
      number: 8,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Minh dùng ứng dụng Mail Reader (Thunderbird) gửi email cho Lan. Lan cần đọc và **đồng bộ hóa trạng thái thư cùng cây thư mục trực tiếp trên Mail Server** giữa laptop và điện thoại. Chuỗi giao thức đúng trên 3 chặng `(1) Minh → Mail Server Minh`, `(2) Mail Server Minh → Mail Server Lan`, `(3) Mail Server Lan → thiết bị của Lan` và lý do Lan **không** dùng SMTP ở chặng (3) là gì?',
      options: [
        { label: 'A', text: '`SMTP → SMTP → SMTP`; Lan có thể dùng SMTP ở chặng (3) vì SMTP là giao thức Pull.', isCorrect: false },
        { label: 'B', text: '`SMTP → SMTP → IMAP`; vì SMTP là giao thức Push (đẩy tới máy chủ bật 24/7), còn IMAP (`TCP 143`) là giao thức truy cập stateful giúp giữ và đồng bộ thư mục trên Mail Server.', isCorrect: true },
        { label: 'C', text: '`SMTP → POP3 → IMAP`; vì giữa hai Mail Server phải dùng POP3 để tải thư qua lại.', isCorrect: false },
        { label: 'D', text: '`HTTP → SMTP → POP3`; vì POP3 (`TCP 110`) đồng bộ cây thư mục trên Mail Server tốt hơn IMAP.', isCorrect: false },
      ],
      thinkingSteps: ['Tách 3 chặng: (1) Mail Reader gửi đi = **SMTP**; (2) Mail Server → Mail Server = luôn luôn **SMTP**; (3) đồng bộ đa thiết bị trên server = **IMAP (`TCP 143`)** (không phải POP3 hay SMTP).'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án B.** SMTP (`TCP 25`, Push) đảm nhận chặng (1) từ Mail Reader của Minh tới Mail Server Minh và chặng (2) giữa hai Mail Server. Chặng (3) cần giao thức kéo/đồng bộ đa thiết bị nên dùng **IMAP (`TCP 143`)**. Loại **A** (SMTP không dùng để User Agent nhận thư và là Push, không phải Pull); loại **C** (sai chặng 2); loại **D** (Minh dùng Mail Reader chứ không phải Webmail, và POP3 không đồng bộ cây thư mục trên server).',
        },
      ],
      pitfalls: ['Bẫy rất hay gặp: tưởng chặng (3) cũng dùng SMTP hoặc nhầm tính năng đồng bộ thư mục của IMAP sang POP3.'],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q9',
      number: 9,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Xét ngữ cảnh phân giải tên miền tiêu chuẩn trên Internet và giao thức tầng Giao vận của **DNS** (`Ques.pdf`), nhận định nào sau đây là **CHÍNH XÁC**?',
      options: [
        { label: 'A', text: 'DNS chỉ sử dụng duy nhất giao thức **UDP cổng `53`** cho mọi hoạt động, kể cả Zone Transfer giữa Primary NS và Secondary NS.', isCorrect: false },
        { label: 'B', text: 'Theo mô hình phổ biến trên Internet, chặng `Host → Local DNS` dùng **Iterative Query**, còn chặng `Local DNS → Root / TLD / Authoritative` dùng **Recursive Query**.', isCorrect: false },
        { label: 'C', text: 'DNS dùng **UDP cổng `53`** cho truy vấn thường và **TCP cổng `53`** cho Zone Transfer (hoặc phản hồi lớn); mô hình thực tế dùng **Recursive** ở chặng `Host → Local DNS` và **Iterative** ở chặng `Local DNS → Root / TLD / Authoritative` để tránh quá tải cho 13 Root DNS Server.', isCorrect: true },
        { label: 'D', text: 'Trong truy vấn **Iterative**, Root DNS Server tự liên hệ TLD và Authoritative DNS để lấy địa chỉ IP cuối cùng rồi trả về cho Local DNS.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Quét Bẫy #6: DNS dùng cả **UDP 53** (query) lẫn **TCP 53** (Zone Transfer) $\implies$ loại A.`,
        String.raw`Kiểm tra ngữ cảnh Recursive vs Iterative: Host → Local DNS là **Recursive**; Local DNS → Root/TLD/Auth là **Iterative** (chỉ trả địa chỉ NS kế tiếp) $\implies$ loại B, D.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án C.** Truy vấn thường dùng UDP 53 (nhanh, gọn), đồng bộ vùng (*Zone Transfer*) cần độ tin cậy dùng TCP 53. Mô hình Internet kết hợp **Recursive** (Host → Local DNS) và **Iterative** (Local DNS → Root → TLD → Authoritative) giúp giảm tải cho 13 logical Root servers. Loại **A** (quên TCP 53), **B** (đảo ngược hai chặng), **D** (mô tả Recursive chứ không phải Iterative).',
        },
      ],
      pitfalls: ['Dễ sập bẫy câu "DNS chỉ dùng UDP 53" hoặc đảo ngược chiều Recursive và Iterative giữa hai chặng.'],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q10',
      number: 10,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây **KHÔNG ĐÚNG** về quy trình cấp phát IP động **DHCP (DORA)**?',
      options: [
        { label: 'A', text: 'DHCP Server lắng nghe ở cổng **UDP `68`**, DHCP Client lắng nghe ở cổng **UDP `67`**, và thứ tự 4 gói tin chuẩn là `Discover → Request → Offer → ACK`.', isCorrect: true },
        { label: 'B', text: 'Gói tin `DHCP Discover` do máy mới vào mạng gửi đi có địa chỉ nguồn `0.0.0.0:68` và địa chỉ đích Broadcast `255.255.255.255:67`.', isCorrect: false },
        { label: 'C', text: 'Gói `DHCP Request` được gửi dạng **Broadcast** để thông báo cho DHCP Server được chọn và giúp các DHCP Server không được chọn thu hồi địa chỉ IP đã đề nghị.', isCorrect: false },
        { label: 'D', text: 'Để cấp IP qua Router tới subnet khác, cần cấu hình **DHCP Relay Agent** (lưu địa chỉ IP của Relay Agent trong trường `giaddr`).', isCorrect: false },
      ],
      thinkingSteps: ['Quét Bẫy #7 (DHCP): thứ tự đúng là **D-O-R-A** (`Discover → Offer → Request → ACK`) và cổng là **Server = `67`**, **Client = `68`**!'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A (Phát biểu KHÔNG ĐÚNG).** Phương án A đảo ngược cả cổng UDP (**Server là `67`, Client là `68`**) lẫn thứ tự 4 gói tin **DORA** (**`Discover → Offer → Request → ACK`**). Các phát biểu **B, C, D** đều đúng hoàn toàn theo `DHCP.pdf`.',
        },
      ],
      pitfalls: ['Mẹo chống đảo cổng DHCP: chữ **S** (Server) đứng trước **C** (Client) giống **67** đứng trước **68**.'],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q11',
      number: 11,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Một doanh nghiệp cần triển khai đồng thời 3 giải pháp: **(1)** Lọc và chặn lưu lượng TCP/UDP truy cập trái phép vào mạng nội bộ theo quy tắc bảo mật ở Layer 3/4; **(2)** Làm trung gian lưu Web Cache và che giấu IP Client mà **người dùng không phải tự cấu hình Proxy trên trình duyệt**; **(3)** Dịch nhiều địa chỉ Private IP (`10.0.0.0/24`) ra dùng chung 1 Public IPv4. Bộ 3 giải pháp tương ứng chính xác là gì?',
      options: [
        { label: 'A', text: '(1) Proxy Server · (2) NAT · (3) Packet-Filtering Firewall', isCorrect: false },
        { label: 'B', text: '(1) Packet-Filtering Firewall · (2) Transparent Proxy · (3) NAT (NAPT)', isCorrect: true },
        { label: 'C', text: '(1) Packet-Filtering Firewall · (2) Standard Proxy thủ công · (3) DHCP Relay', isCorrect: false },
        { label: 'D', text: '(1) NAT · (2) Transparent Proxy · (3) Application Firewall', isCorrect: false },
      ],
      thinkingSteps: ['Gắn đúng 3 động từ cốt lõi: Lọc theo quy tắc bảo mật L3/L4 = **Packet-Filtering Firewall**; Trung gian + Cache + không cần cấu hình trình duyệt = **Transparent Proxy**; Dịch Private ↔ Public IP = **NAT (NAPT)**.'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án B.** Khớp 1-1 bảng phân biệt **Firewall – Proxy – NAT** trong tài liệu (`Tong_hop` Phần 9 & trọng tâm `Ques.pdf`). Loại **A** và **D** vì tráo chức năng của Firewall, Proxy và NAT; loại **C** vì Proxy thủ công yêu cầu người dùng cấu hình trên trình duyệt và DHCP Relay dùng để chuyển gói DHCP chứ không dịch Private ↔ Public IP.',
        },
      ],
      pitfalls: ['Rất dễ nhầm **Proxy** (trung gian/cache/ẩn IP Client) với **NAT** (chuyển đổi IP Private ↔ Public) hoặc quên đặc điểm "không cần cấu hình client" của **Transparent Proxy**.'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q12',
      number: 12,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây là **ĐÚNG** về mạng phân phối nội dung (**CDN**), **DASH** và chia sẻ tệp P2P **BitTorrent**?',
      options: [
        { label: 'A', text: 'Chiến lược CDN **Bring Home** đặt nhiều cụm server nhỏ sâu bên trong hàng nghìn mạng truy cập ISP, còn **Enter Deep** đặt ít cụm lớn tại các điểm POP/IXP.', isCorrect: false },
        { label: 'B', text: 'Trong **DASH**, máy chủ phát video bắt buộc áp đặt cứng một mức bitrate duy nhất cho tất cả người xem bất kể băng thông đường truyền.', isCorrect: false },
        { label: 'C', text: 'Trong **BitTorrent**, mỗi chunk có kích thước chuẩn `256 MB`, peer chọn tải mảnh phổ biến nhất trước và chỉ trao đổi với các peer do Router chỉ định.', isCorrect: false },
        { label: 'D', text: 'Chiến lược **Enter Deep** đưa cụm CDN vào sâu trong nhiều mạng truy cập gần người dùng; **DASH** để **Client** chủ động đo băng thông chọn bitrate từng chunk; **BitTorrent** dùng chunk `256 KB`, chiến lược `rarest first`, `tit-for-tat` top-4 mỗi `10 s` và `optimistic unchoke` mỗi `30 s`.', isCorrect: true },
      ],
      thinkingSteps: ['Kiểm tra từng cặp bẫy: Enter Deep (sâu trong access network) vs Bring Home (ít cụm lớn ở IXP/POP); DASH = Client tự chọn bitrate; BitTorrent = `256 KB` (không phải MB), `rarest first`, `10 s` / `30 s`.'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án D.** Mô tả chính xác cả 3 công nghệ theo `MMT_OnThi_15Phut.pdf` và Chương 2. Loại **A** vì đảo ngược Enter Deep và Bring Home; loại **B** vì điểm cốt lõi của DASH là **Client** chủ động chọn mức chất lượng/URL dựa trên tệp manifest và băng thông đo được; loại **C** vì sai đơn vị `256 MB` (đúng là `256 KB`) và sai chiến lược (`rarest first` — hiếm nhất trước, danh sách peer lấy từ `tracker`).',
        },
      ],
      pitfalls: ['Chú ý bẫy đơn vị `256 KB` vs `256 MB` và nhớ "Enter Deep" = đi sâu vào các mạng truy cập ISP.'],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề #04 · Ch.2',
    },

    // ----------------------- CHƯƠNG 3 (Câu 13–18) -----------------------
    {
      id: 'mock-csc10008-e4-q13',
      number: 13,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây là **SAI** về dịch vụ mà tầng Giao vận (**TCP / UDP**) cung cấp cho tầng Ứng dụng và các giao thức bảo mật đi kèm?',
      options: [
        { label: 'A', text: 'TCP đảm bảo truyền dữ liệu không mất mát, giới hạn độ trễ tối đa (timing guarantee), băng thông tối thiểu (minimum throughput) và tự động mã hóa bảo mật dữ liệu mà không cần lớp TLS.', isCorrect: true },
        { label: 'B', text: 'Cả TCP lẫn UDP tiêu chuẩn trên Internet đều **không** đảm bảo độ trễ thời gian thực (timing) và **không** đảm bảo băng thông tối thiểu.', isCorrect: false },
        { label: 'C', text: 'Để mã hóa lưu lượng Web trên nền TCP, HTTPS bổ sung lớp bảo mật TLS/SSL ở tầng Ứng dụng (chạy mặc định ở cổng `443`).', isCorrect: false },
        { label: 'D', text: 'Cả SSH (`TCP 22`) và Telnet (`TCP 23`) đều dùng để truy cập điều khiển từ xa trên nền TCP, nhưng SSH có mã hóa bảo mật còn Telnet truyền văn bản rõ không mã hóa.', isCorrect: false },
      ],
      thinkingSteps: ['Quét Bẫy #3 kinh điển: 3 dịch vụ TCP **KHÔNG** cung cấp là **(1) Timing, (2) Minimum Throughput, (3) Security (mã hóa)**!'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A (Phát biểu SAI).** TCP chỉ đảm bảo truyền tin cậy đúng thứ tự, hướng kết nối, Flow Control và Congestion Control; TCP **không** đảm bảo timing, **không** đảm bảo băng thông tối thiểu và **không** tự mã hóa dữ liệu (phải bổ sung TLS/SSL như HTTPS). Các phát biểu **B, C, D** đều đúng.',
        },
      ],
      pitfalls: ['Ảo tưởng rằng "TCP tin cậy nên đảm bảo cả tốc độ tối thiểu, thời gian trễ và mã hóa bảo mật".'],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q14',
      number: 14,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Hai máy khách `Host X` (`10.1.0.5`) và `Host Y` (`10.1.0.6`) đều sử dụng cùng số hiệu cổng nguồn `51200` để đồng thời gửi truy vấn DNS tới `10.1.0.10:53` (UDP) và mở kết nối HTTP tới `10.1.0.10:80` (TCP). Số lượng socket xử lý dữ liệu tương ứng tại máy chủ `10.1.0.10` (không tính TCP welcoming socket) và phân loại dải cổng của port `51200` là gì?',
      options: [
        { label: 'A', text: '`2` UDP sockets, `1` TCP connection socket; cổng `51200` thuộc dải Registered (`1024–49151`).', isCorrect: false },
        { label: 'B', text: '`1` UDP socket, `1` TCP connection socket (vì trùng cổng nguồn `51200`); cổng `51200` thuộc dải Dynamic (`49152–65535`).', isCorrect: false },
        { label: 'C', text: '`1` UDP socket (2-tuple), `2` TCP connection sockets (4-tuple khác `Src IP`); cổng `51200` thuộc dải Port linh động / Dynamic (`49152–65535`).', isCorrect: true },
        { label: 'D', text: '`2` UDP sockets, `2` TCP connection sockets; cổng `51200` thuộc dải Well-known (`0–1023`).', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`UDP phân kênh theo 2-tuple ` + '`(Dst IP, Dst Port)`' + String.raw` $\implies$ cả ` + '`Host X`' + String.raw` và ` + '`Host Y`' + String.raw` đều vào chung **1 UDP socket** tại ` + '`(10.1.0.10, 53)`' + String.raw`.`,
        String.raw`TCP phân kênh theo 4-tuple ` + '`(Src IP, Src Port, Dst IP, Dst Port)`' + String.raw` $\implies$ khác ` + '`Src IP`' + String.raw` (` + '`10.1.0.5`' + String.raw` vs ` + '`10.1.0.6`' + String.raw`) nên tạo **2 TCP connection sockets** riêng; ` + '`51200 >= 49152`' + String.raw` thuộc dải Dynamic/Ephemeral.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án C.** UDP chỉ dùng `(Dst IP, Dst Port)` nên cả hai gói DNS đi vào **1 UDP socket**; TCP dùng đủ 4-tuple `(Src IP, Src Port, Dst IP, Dst Port)` nên dù trùng `Src Port = 51200`, khác `Src IP` vẫn tách thành **2 TCP connection sockets** riêng biệt. Dải cổng `49152–65535` là **Dynamic / Ephemeral ports**. Loại **A, B, D** vì nhầm bộ 2-tuple/4-tuple hoặc nhầm 3 dải Port.',
        },
      ],
      pitfalls: ['Bẫy rất hay mắc: thấy hai client trùng `Src Port = 51200` liền tưởng TCP gộp vào cùng 1 socket (quên `Src IP` cũng nằm trong 4-tuple!).'],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q15',
      number: 15,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Tính **UDP Checksum (bù 1 trên 16-bit)** cho hai từ 16-bit sau:
- $W_1 = \texttt{1100 1010 0110 1001}$
- $W_2 = \texttt{1011 0101 1011 1010}$`,
      options: [
        { label: 'A', text: '`1000 0000 0010 0100`', isCorrect: false },
        { label: 'B', text: '`0111 1111 1101 1011`', isCorrect: true },
        { label: 'C', text: '`0111 1111 1101 1100`', isCorrect: false },
        { label: 'D', text: '`0111 1111 1101 1010`', isCorrect: false },
      ],
      thinkingSteps: [
        'Cộng từng nhóm 4-bit từ phải sang trái: `1001+1010 = 1 0011` (nhớ 1); `0110+1011+1 = 1 0010` (nhớ 1); `1010+0101+1 = 1 0000` (nhớ 1); `1100+1011+1 = 1 1000` (tràn bit 17 = `1`).',
        'Cộng vòng wrap-around `+1` vào LSB (`1000 0000 0010 0011 + 1 = 1000 0000 0010 0100`), sau đó **đảo toàn bộ 16 bit** để lấy bù 1.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Phép cộng bù 1 (16-bit) có wrap-around carry',
          language: 'plaintext',
          code: `    1100 1010 0110 1001   (W1)
  + 1011 0101 1011 1010   (W2)
  ---------------------
  1 1000 0000 0010 0011   (tran bit thu 17 = 1)
  +                   1   (wrap-around carry)
  ---------------------
    1000 0000 0010 0100   (tong S)
  ~ 0111 1111 1101 1011   (dao bit -> Checksum: Dap an B)`,
        },
      ],
      pitfalls: ['Loại A (quên đảo bit cuối cùng), loại C (quên cộng vòng wrap-around bit tràn `1` trước khi đảo bit), loại D (cộng sai nhớ ở nibble thấp).'],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q16',
      number: 16,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Xét hai giao thức truyền dữ liệu tin cậy dạng Pipelining là **Go-Back-N (GBN)** và **Selective Repeat (SR)** sử dụng trường số thứ tự dài **$k = 5\ \text{bits}$** (không gian $2^5 = 32$ giá trị ` + '`0..31`' + String.raw`). Kích thước cửa sổ tối đa hợp lệ (với $N_{\text{send}} = N_{\text{recv}} = N$ ở SR) và hành vi của **bên nhận** khi có gói đến không đúng thứ tự lần lượt là gì?`,
      options: [
        { label: 'A', text: String.raw`GBN: $N \le 32$ (đệm gói sai thứ tự); SR: $N \le 16$ (hủy gói sai thứ tự).`, isCorrect: false },
        { label: 'B', text: String.raw`GBN: $N \le 16$ (Cumulative ACK); SR: $N \le 31$ (Individual ACK).`, isCorrect: false },
        { label: 'C', text: String.raw`GBN: $N \le 31$ (Individual ACK); SR: $N \le 31$ (không cần bộ đệm bên nhận).`, isCorrect: false },
        { label: 'D', text: String.raw`GBN: $N \le 31$ (không có bộ đệm bên nhận, hủy gói sai thứ tự, Cumulative ACK); SR: $N \le 16$ (đệm gói sai thứ tự, Individual ACK).`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Thay $k = 5$ vào hai chặn chuẩn: GBN $N \le 2^5 - 1 = 31$, SR $N \le 2^{5-1} = 16$.`,
        'Phân biệt bên nhận: GBN **không có bộ đệm** (hủy gói out-of-order + Cumulative ACK); SR **có bộ đệm** (lưu tạm gói out-of-order + Individual ACK).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Đáp án D.** Với $k = 5$ bit số thứ tự, GBN có $N \le 2^5 - 1 = 31$ (bên nhận không đệm gói sai thứ tự, hủy bỏ và gửi Cumulative ACK), còn SR đòi hỏi $N_S + N_R \le 2^5 \implies N \le 2^{5-1} = 16$ để tránh SR Dilemma (bên nhận đệm gói sai thứ tự và gửi Individual ACK). Loại **A** ($N \le 32$ sai biên GBN và đảo hành vi đệm), **B** (đảo ngược $31$ và $16$), **C** (SR với $N=31$ bị lỗi nhập nhằng gói cũ/mới).`,
        },
      ],
      pitfalls: [String.raw`Hay đảo ngược $2^k - 1$ (GBN) với $2^{k-1}$ (SR) hoặc tưởng GBN vẫn có bộ đệm bên nhận.`],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q17',
      number: 17,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Client thiết lập kết nối TCP với Server bằng `ISN_Client = 200` và `ISN_Server = 700`. Sau khi hoàn tất bắt tay 3 bước (gói 3 là `ACK` thuần không mang dữ liệu), Client gửi gói dữ liệu `150 bytes`, tiếp đó Server phản hồi gói xác nhận kèm `60 bytes` dữ liệu. Cặp `(Seq, Ack)` trên gói phản hồi của Server và kích thước TCP Header tương ứng khi trường `Header Length = 5` lần lượt là bao nhiêu?',
      options: [
        { label: 'A', text: '`Seq = 701, Ack = 352`; TCP Header dài `20 bytes`.', isCorrect: false },
        { label: 'B', text: '`Seq = 701, Ack = 351`; TCP Header dài `20 bytes`.', isCorrect: true },
        { label: 'C', text: '`Seq = 701, Ack = 350`; TCP Header dài `20 bytes`.', isCorrect: false },
        { label: 'D', text: '`Seq = 701, Ack = 351`; TCP Header dài `5 bytes`.', isCorrect: false },
      ],
      thinkingSteps: [
        'Truy vết 3-Way Handshake: (1) C→S `SYN Seq=200`; (2) S→C `SYN-ACK Seq=700, Ack=201`; (3) C→S `ACK (0B) Seq=201, Ack=701` (tiêu tốn 0 số thứ tự!).',
        String.raw`Gói dữ liệu Client mang ` + '`150 B`' + String.raw` (` + '`Seq=201`' + String.raw`, chiếm byte ` + '`201..350`' + String.raw`) $\implies$ Server phản hồi ` + '`Seq = 701`' + String.raw`, ` + '`Ack = 201 + 150 = 351`' + String.raw`. Trường ` + '`Header Length = 5`' + String.raw` đếm theo word 4-byte $\implies 5 \times 4 = 20\text{ B}$.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án B.** Cờ `SYN` của mỗi bên tốn `+1` số thứ tự nên sau bắt tay Client bắt đầu dữ liệu tại `201` và Server tại `701` (gói `ACK` thuần bước 3 tốn `+0`). Client gửi `150 bytes` (`201..350`), nên Server kỳ vọng byte kế tiếp `Ack = 351` và gửi dữ liệu từ `Seq = 701`. Trường `Header Length` tính theo từ 32-bit (`4 B`) nên `5` ứng với `20 bytes`. Loại **A** (tăng nhầm `Seq` cho gói ACK rỗng), **C** (lấy byte cuối `350` thay vì byte kế tiếp), **D** (nhầm đơn vị `Header Length` là 1 byte).',
        },
      ],
      pitfalls: ['Hai bẫy kinh điển: cộng nhầm `+1` cho gói ACK rỗng bước 3 (ra `352`) hoặc đọc `Header Length = 5` thành `5 bytes` thay vì `20 bytes`.'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q18',
      number: 18,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Tại một thời điểm, kết nối TCP đang có cửa sổ tắc nghẽn `cwnd = 24 MSS` và cửa sổ nhận do phía nhận quảng bá `rwnd = 18 MSS`. Lượng dữ liệu chưa được xác nhận tối đa mà bên gửi được phép đưa lên mạng là bao nhiêu, và nếu ngay lúc đó xảy ra mất gói do **Timeout** thì **TCP Reno** và **TCP Tahoe** lần lượt đặt `(ssthresh, cwnd)` bằng bao nhiêu?',
      options: [
        { label: 'A', text: 'Tối đa `18 MSS`; khi **Timeout**, cả TCP Reno lẫn TCP Tahoe đều đặt `(ssthresh = 12, cwnd = 1)` MSS.', isCorrect: true },
        { label: 'B', text: 'Tối đa `18 MSS`; khi **Timeout**, TCP Reno đặt `(12, 12)` MSS còn TCP Tahoe đặt `(12, 1)` MSS.', isCorrect: false },
        { label: 'C', text: 'Tối đa `24 MSS`; khi **Timeout**, cả TCP Reno lẫn TCP Tahoe đều đặt `(12, 1)` MSS.', isCorrect: false },
        { label: 'D', text: 'Tối đa `18 MSS`; khi **Timeout**, cả TCP Reno lẫn TCP Tahoe đều giữ `ssthresh = 24` và đặt `cwnd = 1` MSS.', isCorrect: false },
      ],
      thinkingSteps: [
        'Cửa sổ gửi hiệu dụng luôn là `min(cwnd, rwnd) = min(24, 18) = 18 MSS` (loại C).',
        String.raw`Cảnh giác bẫy sự kiện mất gói: đề nói **Timeout** (KHÔNG phải 3 Duplicate ACKs!) $\implies$ CẢ Reno lẫn Tahoe đều hạ ` + '`ssthresh = 24/2 = 12 MSS`' + String.raw` và ` + '`cwnd = 1 MSS`' + String.raw`!`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A.** TCP luôn giới hạn lượng byte đang bay không vượt quá `min(cwnd, rwnd) = 18 MSS`. Khi gặp **Timeout** (dấu hiệu tắc nghẽn nặng), cả **TCP Reno** lẫn **TCP Tahoe** đều phản ứng giống nhau: `ssthresh = cwnd / 2 = 12 MSS` và `cwnd = 1 MSS` (quay về Slow Start). Loại **B** (nhầm phản ứng Timeout với 3 Duplicate ACKs của Reno!), **C** (lấy `max` thay vì `min`), **D** (quên giảm `ssthresh` đi một nửa).',
        },
      ],
      pitfalls: ['Bẫy phổ biến nhất ở Chương 3: cứ thấy chữ "TCP Reno" là tự động chọn `cwnd = cwnd/2` mà quên kiểm tra sự kiện là **Timeout** hay **3 Duplicate ACKs**!'],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề #04 · Ch.3',
    },

    // ----------------------- CHƯƠNG 4 (Câu 19–24) -----------------------
    {
      id: 'mock-csc10008-e4-q19',
      number: 19,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Một gói tin **IPv4 Datagram** có tổng chiều dài **`2500 bytes`** (Header chuẩn `20 bytes`, không có IP Options) đi qua một liên kết có **`MTU = 1000 bytes`**. Gói tin bị phân thành bao nhiêu mảnh, và **mảnh cuối cùng** có thông số `(Total Length, Data, MF, Fragment Offset)` bằng bao nhiêu?',
      options: [
        { label: 'A', text: '`3` mảnh · Mảnh cuối: `Total Length = 540`, `Data = 520`, `MF = 0`, `Offset = 245`.', isCorrect: false },
        { label: 'B', text: '`3` mảnh · Mảnh cuối: `Total Length = 568`, `Data = 548`, `MF = 0`, `Offset = 244`.', isCorrect: false },
        { label: 'C', text: '`3` mảnh · Mảnh cuối: `Total Length = 548`, `Data = 528`, `MF = 0`, `Offset = 244`.', isCorrect: true },
        { label: 'D', text: '`3` mảnh · Mảnh cuối: `Total Length = 528`, `Data = 528`, `MF = 0`, `Offset = 1952`.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Trừ $20\ \text{B}$ IP Header gốc: $D = 2500 - 20 = 2480\ \text{B}$. Kiểm tra bẫy chia 8: $\text{MTU} - 20 = 980$ không chia hết cho $8 \implies P_{\max} = \lfloor 980 / 8 \rfloor \times 8 = 122 \times 8 = 976\ \text{B}$!`,
        String.raw`Chia $2480 = 976 + 976 + 528 \implies$ mảnh 3 có Data $= 528$, Total Length $= 528 + 20 = 548$, $\text{MF} = 0$, $\text{Offset} = 1952 / 8 = 244$.`,
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng phân mảnh IPv4 Datagram 2500B qua MTU 1000B — Đáp án C',
          headers: ['Mảnh', 'Data (B)', 'Total Length (Data + 20)', 'MF', 'Fragment Offset (chia 8)'],
          rows: [
            ['Mảnh 1', '`976` (byte `0..975`)', '`996`', '`1`', '`0`'],
            ['Mảnh 2', '`976` (byte `976..1951`)', '`996`', '`1`', '`122` (`976 / 8`)'],
            ['**Mảnh 3**', '**`528`** (byte `1952..2479`)', '**`548`**', '**`0`**', '**`244`** (`1952 / 8`)'],
          ],
          content:
            'Loại **A** (không làm tròn `980` xuống bội của 8 thành `976`); loại **B** (quên trừ `20 B` Header khỏi `2500 B`); loại **D** (quên cộng `20 B` Header vào `Total Length` và quên chia `Offset` cho 8).',
        },
      ],
      pitfalls: ['Ba bẫy chồng nhau trong một bài: (1) quên trừ 20B Header gốc; (2) dùng 980 thay vì làm tròn xuống bội của 8 là 976; (3) quên chia Offset cho 8.'],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q20',
      number: 20,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây **SAI** về phân lớp địa chỉ IPv4 (Classful) và các dải địa chỉ đặc biệt?',
      options: [
        { label: 'A', text: 'Dải `127.0.0.0/8` dành riêng cho **Loopback** (`localhost`), không gán cho mạng Unicast Lớp A (`1–126`).', isCorrect: false },
        { label: 'B', text: 'Địa chỉ `172.32.10.1` thuộc dải **Private IP Lớp B** (RFC 1918), còn địa chỉ `224.0.0.5` thuộc dải **Unicast Lớp C** dùng để cấp cho máy trạm LAN.', isCorrect: true },
        { label: 'C', text: 'Dải `169.254.0.0/16` là dải **APIPA** được hệ điều hành tự cấp cục bộ khi không liên hệ được DHCP Server.', isCorrect: false },
        { label: 'D', text: 'Ba dải Private IP theo RFC 1918 lần lượt là `10.0.0.0/8`, `172.16.0.0/12` và `192.168.0.0/16`.', isCorrect: false },
      ],
      thinkingSteps: ['Quét Bẫy #8 (IP đặc biệt): Private Lớp B dừng đúng ở **`172.31.255.255`**, nên `172.32.10.1` là **Public IP**; còn `224–239` là **Class D Multicast**, không phải Class C (`192–223`)!'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án B (Phát biểu SAI).** B sai ở cả hai vế: (1) Private Lớp B (`172.16.0.0/12`) chỉ trải từ `172.16.0.0` đến `172.31.255.255`, nên `172.32.10.1` là **Public IP**; (2) `224.0.0.5` nằm trong dải `224–239` thuộc **Lớp D (Multicast)**, không phải Lớp C (`192–223`). Các phát biểu **A, C, D** đều đúng.',
        },
      ],
      pitfalls: ['Rất dễ nhìn thấy đầu `172.` rồi mặc định là Private mà quên kiểm tra octet thứ 2 phải nằm trong `[16..31]`.'],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q21',
      number: 21,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Chia khối mạng **`172.20.0.0/16`** thành ít nhất **`12` mạng con (subnet) bằng nhau** theo phương pháp chia đều. Subnet Mask mới, số host khả dụng mỗi subnet và cặp **(Network ID, Broadcast)** của **subnet thứ 5** (đếm từ subnet thứ 1 bắt đầu tại `172.20.0.0`) lần lượt là gì?',
      options: [
        { label: 'A', text: 'Mask `255.255.240.0` (`/20`), `4094` hosts · Subnet #5: `172.20.80.0/20`, Broadcast `172.20.95.255`.', isCorrect: false },
        { label: 'B', text: 'Mask `255.255.240.0` (`/20`), `4096` hosts · Subnet #5: `172.20.64.0/20`, Broadcast `172.20.79.255`.', isCorrect: false },
        { label: 'C', text: 'Mask `255.255.224.0` (`/19`), `8190` hosts · Subnet #5: `172.20.128.0/19`, Broadcast `172.20.159.255`.', isCorrect: false },
        { label: 'D', text: 'Mask `255.255.240.0` (`/20`), `4094` hosts · Subnet #5: `172.20.64.0/20`, Broadcast `172.20.79.255`.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Cần $2^n \ge 12 \implies n = 4$ ($2^4 = 16$ subnets, $2^3 = 8 < 12$) $\implies$ Prefix mới $/16 + 4 = /20$ (` + '`255.255.240.0`' + String.raw`), Block size ở octet 3 $= 256 - 240 = 16$, số host $= 2^{12} - 2 = 4094$.`,
        'Đếm từ #1 = `0`: #1 (`0`), #2 (`16`), #3 (`32`), #4 (`48`), **#5 (`64`, Broadcast `79.255`)**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Đáp án D.** Mượn $n = 4$ bit tạo $16$ subnet ` + '`/20`' + String.raw` (Mask ` + '`255.255.240.0`' + String.raw`, bước nhảy $16$ ở octet 3, $2^{12}-2 = 4094$ host/subnet). Subnet thứ $5$ bắt đầu ở $(5 - 1) \times 16 = 64 \implies$ NetID ` + '`172.20.64.0/20`' + String.raw` và Broadcast ` + '`172.20.79.255`' + String.raw`. Loại **A** (lệch chỉ số sang subnet #6: ` + '`.80.0`' + String.raw`); loại **B** (quên trừ $2$ địa chỉ Network/Broadcast); loại **C** (` + '`/19`' + String.raw` chỉ tạo được $8 < 12$ subnet).`,
        },
      ],
      pitfalls: ['Bẫy lệch chỉ số: subnet thứ k bắt đầu ở `(k - 1) × BlockSize` (subnet #5 bắt đầu tại `4 × 16 = 64`, không phải `5 × 16 = 80`).'],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q22',
      number: 22,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Cho đường mạng **`192.168.128.0/25`** (`128` địa chỉ từ `.0` đến `.127`). Áp dụng kỹ thuật **VLSM** tối ưu (cấp phát theo thứ tự số host giảm dần) cho 3 phòng ban: Phòng A cần `50` hosts, Phòng B cần `25` hosts, Phòng C cần `10` hosts. Địa chỉ Network ID, Subnet Mask và Broadcast của **Phòng C** lần lượt là gì?',
      options: [
        { label: 'A', text: '`192.168.128.96/28` (`255.255.255.240`) · Broadcast `192.168.128.111`.', isCorrect: true },
        { label: 'B', text: '`192.168.128.96/27` (`255.255.255.224`) · Broadcast `192.168.128.127`.', isCorrect: false },
        { label: 'C', text: '`192.168.128.80/28` (`255.255.255.240`) · Broadcast `192.168.128.95`.', isCorrect: false },
        { label: 'D', text: '`192.168.128.112/28` (`255.255.255.240`) · Broadcast `192.168.128.127`.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Phòng A (50 hosts): ` + '`/26`' + String.raw` (block 64, 62 hosts) $\to$ ` + '`.0 – .63`' + String.raw`. Phòng B (25 hosts): ` + '`/27`' + String.raw` (block 32, 30 hosts) $\to$ ` + '`.64 – .95`' + String.raw`.`,
        String.raw`Phòng C (10 hosts): cần $2^4 - 2 = 14 \ge 10 \implies$ ` + '`/28`' + String.raw` (block 16, Mask ` + '`.240`' + String.raw`) nối tiếp từ ` + '`.96`' + String.raw` $\to$ ` + '`.96 – .111`' + String.raw` (dư ` + '`.112/28`' + String.raw`).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A.** Phân bổ VLSM giảm dần: Phòng A `192.168.128.0/26` (`.0–.63`), Phòng B `192.168.128.64/27` (`.64–.95`), Phòng C **`192.168.128.96/28`** (Mask `255.255.255.240`, Host `.97–.110`, Broadcast **`192.168.128.111`**) và còn dư khối `192.168.128.112/28`. Loại **B** (dùng `/27` lãng phí IP cho 10 hosts), **C** (chồng lấn vào Phòng B `.64–.95`), **D** (đây là khối dự phòng còn dư).',
        },
      ],
      pitfalls: [String.raw`Kiểm tra nhanh tổng block: $64 + 32 + 16 = 112 \le 128$, nên Phòng C kết thúc ở $112 - 1 = 111$.`],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q23',
      number: 23,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Cho địa chỉ IPv6 dạng đầy đủ: **`2001:0db8:0000:0000:0000:ff00:0042:8329`**. Theo đúng quy tắc rút gọn địa chỉ IPv6 (`IPaddress.pdf`), biểu diễn rút gọn chuẩn và hợp lệ nhất là phương án nào?',
      options: [
        { label: 'A', text: '`2001:db8::ff:42:8329`', isCorrect: false },
        { label: 'B', text: '`201:db8::ff00:42:8329`', isCorrect: false },
        { label: 'C', text: '`2001:db8::ff00:42:8329`', isCorrect: true },
        { label: 'D', text: '`2001:db8::0:ff00::42:8329`', isCorrect: false },
      ],
      thinkingSteps: [
        'Bước 1 — Chỉ bỏ các số `0` đứng **đầu** mỗi nhóm 16-bit (TUYỆT ĐỐI không bỏ số `0` đứng cuối như `ff00` hay ở giữa như `2001`): `2001:db8:0:0:0:ff00:42:8329`.',
        String.raw`Bước 2 — Thay chuỗi 3 nhóm ` + '`0`' + String.raw` liên tiếp bằng **duy nhất 1 dấu ` + '`::`' + String.raw`** $\implies$ ` + '`2001:db8::ff00:42:8329`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án C (`2001:db8::ff00:42:8329`).** Bung ngược lại có 5 nhóm tường minh nên `::` bù đúng `8 - 5 = 3` nhóm `0000`, khớp 100% địa chỉ gốc. Loại **A** vì xóa sai hai số `0` ở **cuối** nhóm `ff00` thành `ff`; loại **B** vì xóa sai số `0` ở **giữa** nhóm `2001` thành `201`; loại **D** vì vi phạm quy tắc **chỉ dùng `::` tối đa 1 lần** trong một địa chỉ IPv6!',
        },
      ],
      pitfalls: ['Ba lỗi sai kinh điển khi rút gọn IPv6: dùng hai dấu `::`, xóa số `0` cuối nhóm (`ff00 -> ff`), hoặc xóa số `0` giữa nhóm (`2001 -> 201`).'],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q24',
      number: 24,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây **KHÔNG ĐÚNG** về giao thức **IPv6** và giao thức báo lỗi **ICMP**?',
      options: [
        { label: 'A', text: 'Header cơ bản của IPv6 có kích thước cố định `40 bytes`, đã lược bỏ trường Header Checksum và không cho phép các Router trung gian phân mảnh gói tin.', isCorrect: false },
        { label: 'B', text: 'IPv6 vẫn giữ nguyên kiểu địa chỉ Broadcast như IPv4, đồng thời các Router phải gửi thông điệp báo lỗi ICMP cho cả gói Broadcast/Multicast và các mảnh IP không phải mảnh đầu tiên (`Offset > 0`).', isCorrect: true },
        { label: 'C', text: 'Kỹ thuật **IPv6 Tunneling** đóng gói toàn bộ gói tin IPv6 làm phần Payload bên trong gói tin IPv4 để đi xuyên qua vùng mạng lõi chỉ hỗ trợ IPv4.', isCorrect: false },
        { label: 'D', text: 'Lệnh `traceroute` tận dụng trường `TTL` để nhận ICMP `Type 11 Code 0` (TTL Expired) từ từng Router dọc đường và ICMP `Type 3 Code 3` (Port Unreachable) từ máy đích.', isCorrect: false },
      ],
      thinkingSteps: ['Quét hai quy tắc bất biến Chương 4: (1) IPv6 **không còn Broadcast** (thay bằng Multicast/Anycast); (2) ICMP **cấm** gửi thông điệp báo lỗi cho gói ICMP lỗi, gói Broadcast/Multicast và các mảnh `Offset > 0`!'],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án B (Phát biểu KHÔNG ĐÚNG).** B sai kép: IPv6 đã loại bỏ hoàn toàn Broadcast (thay bằng Multicast), và để tránh bão gói tin lỗi, ICMP cấm phát sinh thông điệp báo lỗi đối với bản thân gói lỗi ICMP, gói Broadcast/Multicast và các mảnh phân mảnh có `Fragment Offset > 0`. Các phát biểu **A, C, D** đều đúng.',
        },
      ],
      pitfalls: ['Quên rằng IPv6 bỏ hẳn Broadcast hoặc quên 3 ngoại lệ không gửi báo lỗi ICMP (`MMT.pdf` tr. 27–28).'],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề #04 · Ch.4',
    },

    // ----------------------- CHƯƠNG 5 (Câu 25–30) -----------------------
    {
      id: 'mock-csc10008-e4-q25',
      number: 25,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một bộ mã sửa lỗi khối có **khoảng cách Hamming tối thiểu $d_{\min} = 5$**. Bộ mã này có khả năng **phát hiện** tối đa bao nhiêu bit lỗi ($t_d$) và **tự sửa** tối đa bao nhiêu bit lỗi ($t_c$)? Đồng thời, với **Mã Hamming chuẩn** mã hóa $d = 10$ bit dữ liệu, số bit kiểm tra (parity) tối thiểu $p$ cần thêm là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`Phát hiện $t_d = 5$ bit, sửa $t_c = 2$ bit; với $d = 10$ cần $p = 4$.`, isCorrect: false },
        { label: 'B', text: String.raw`Phát hiện $t_d = 4$ bit, sửa $t_c = 1$ bit; với $d = 10$ cần $p = 4$.`, isCorrect: false },
        { label: 'C', text: String.raw`Phát hiện $t_d = 4$ bit, sửa $t_c = 2$ bit; với $d = 10$ cần $p = 3$.`, isCorrect: false },
        { label: 'D', text: String.raw`Phát hiện $t_d = 4$ bit, sửa $t_c = 2$ bit; với $d = 10$ cần $p = 4$.`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Áp dụng công thức khoảng cách Hamming với $d_{\min} = 5$: $t_d = d_{\min} - 1 = 4$ và $t_c = \lfloor (d_{\min} - 1)/2 \rfloor = 2$.`,
        String.raw`Giải $2^p \ge d + p + 1$ với $d = 10$: $p = 3 \implies 8 < 14$ (sai); $p = 4 \implies 16 \ge 10 + 4 + 1 = 15$ (đúng!).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Đáp án D.** Với $d_{\min} = 5$, mã phát hiện được tối đa $t_d = 5 - 1 = 4$ bit lỗi và sửa được tối đa $t_c = \lfloor 4/2 \rfloor = 2$ bit lỗi. Với $d = 10$ bit dữ liệu, điều kiện $2^p \ge 10 + p + 1$ cho giá trị nhỏ nhất $p = 4$ ($16 \ge 15$). Loại **A** (quên trừ 1 ở $t_d$), **B** (tính sai $t_c$), **C** ($2^3 = 8 < 14$ không đủ).`,
        },
      ],
      pitfalls: [String.raw`Quên trừ 1 trong $t_d = d_{\min} - 1$ hoặc quên cộng thêm 1 (trạng thái không lỗi) trong bất đẳng thức $2^p \ge d + p + 1$.`],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q26',
      number: 26,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Khi so sánh các kỹ thuật phát hiện và sửa lỗi (**1D Parity, 2D Parity, Checksum, CRC, Hamming**), phát biểu nào sau đây là **SAI**?',
      options: [
        { label: 'A', text: '**CRC** trong khung Ethernet tự động sửa mọi lỗi 1 bit mà không hủy frame, còn **Internet Checksum** coi dữ liệu hợp lệ khi tổng bù 1 (gồm cả Checksum) ở bên nhận bằng toàn bit `0`.', isCorrect: true },
        { label: 'B', text: String.raw`**1D Single-bit Parity** chỉ phát hiện được mọi lỗi có số bit lỗi là **lẻ** ($1, 3, 5, \dots$), bỏ sót lỗi số chẵn bit và không thể sửa lỗi.`, isCorrect: false },
        { label: 'C', text: '**2D Parity** phát hiện và tự sửa được mọi lỗi 1 bit tại giao điểm của hàng lỗi và cột lỗi (đồng thời phát hiện được lỗi 2 bit và 3 bit nhưng không sửa được).', isCorrect: false },
        { label: 'D', text: String.raw`**CRC** sử dụng đa thức sinh bậc $r$ (chuỗi $G$ dài $r + 1$ bit) có khả năng phát hiện mọi lỗi cụm (burst error) có chiều dài $\le r$ bit (nhỏ hơn $r + 1$ bit).`, isCorrect: false },
      ],
      thinkingSteps: [String.raw`Quét bẫy tráo đổi giữa CRC và Checksum ở phương án A: CRC **chỉ phát hiện lỗi** (hủy frame khi dư $\neq 0$, KHÔNG sửa lỗi!), còn Checksum hợp lệ khi tổng ở bên nhận ra **toàn bit ` + '`1`' + String.raw`** (không phải toàn bit ` + '`0`' + String.raw`!).`],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A (Phát biểu SAI).** Trong chuẩn Ethernet, CRC-32 chỉ phát hiện lỗi (kiểm tra số dư phép chia modulo-2 bằng `0`; nếu khác `0` thì tầng Liên kết hủy frame chứ không tự sửa lỗi). Ngược lại, trong **Internet Checksum** (cộng bù 1), kết quả không phát hiện lỗi ở bên nhận phải là **toàn bit `1`** (`1111...1111`), không phải toàn bit `0`. Các phát biểu **B, C, D** đều đúng.',
        },
      ],
      pitfalls: ['Bẫy kinh điển hay nhầm lẫn: kiểm tra hợp lệ ở **CRC là dư bằng `0`**, còn ở **Checksum là tổng bằng toàn bit `1`**!'],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q27',
      number: 27,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Cho chuỗi dữ liệu $D = 110110$ ($d = 6$ bits) và đa thức sinh CRC là $G(x) = x^3 + x + 1$. Theo thuật toán **CRC** (chia modulo-2 XOR), phần dư $R$ ($3$ bits) và khung truyền đi $T = D \parallel R$ lần lượt là gì?`,
      options: [
        { label: 'A', text: '`R = 110`, `T = 110110110`', isCorrect: false },
        { label: 'B', text: '`R = 001`, `T = 110110001`', isCorrect: false },
        { label: 'C', text: '`R = 010`, `T = 110110010`', isCorrect: true },
        { label: 'D', text: '`R = 0010`, `T = 1101100010`', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi $G(x) = x^3 + 0\cdot x^2 + x + 1 \implies G = 1011$ (bậc $r = 3$, loại ngay D vì $R$ có 4 bit!).`,
        String.raw`Thêm đúng 3 bit ` + '`0`' + String.raw` vào đuôi $D$: chia modulo-2 XOR ` + '`110110000`' + String.raw` cho ` + '`1011`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Truy vết phép chia modulo-2 (XOR) — Đáp án C',
          language: 'plaintext',
          code: `D * 2^3 = 110110000, G = 1011 (r = 3)
  1101 XOR 1011 = 0110 -> ha 1 -> 1101
  1101 XOR 1011 = 0110 -> ha 0 -> 1100
  1100 XOR 1011 = 0111 -> ha 0 -> 1110
  1110 XOR 1011 = 0101 -> ha 0 -> 1010
  1010 XOR 1011 = 0001 -> ha 0 -> 0010 (bit dau = 0 -> dung!)
  => So du 3-bit R = 010, Khung T = 110110010 (chia lai cho 1011 du 000).`,
        },
      ],
      pitfalls: [String.raw`Bẫy phổ biến: bỏ sót số hạng $0\cdot x^2$ trong $G(x)=x^3+x+1$ (viết nhầm $G=111$), hoặc quên đệm đủ 3 bit ` + '`010`' + String.raw` cho phần dư $R$.`],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q28',
      number: 28,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Quan sát sơ đồ quy trình **TCP Bắt tay 3 bước (`SYN → SYN-ACK → ACK`)** và quá trình Client truyền tiếp đoạn dữ liệu đầu tiên dài **`600 bytes`** bên dưới (cho `ISN_client = 2500`, `ISN_server = 7100`, thông điệp bước `(3)` là gói `ACK` thuần không mang dữ liệu). Phương án nào điền **CHÍNH XÁC** cờ điều khiển bật và cặp `(Seq, Ack)` của các thông điệp `(2)`, `(3)`, `(4)` và `(5)`?',
      promptDiagram: `sequenceDiagram
    participant C as Client (ISN = 2500)
    participant S as Server (ISN = 7100)
    C->>S: (1) SYN=1, ACK=0 | Seq = 2500
    S->>C: (2) [Flags?] | Seq = ?, Ack = ?
    C->>S: (3) SYN=0, ACK=1 | Seq = ?, Ack = ? (0 bytes)
    C->>S: (4) ACK=1 | Data = 600 bytes | Seq = ?, Ack = ?
    S->>C: (5) ACK=1 | 0 bytes | Seq = ?, Ack = ?`,
      options: [
        { label: 'A', text: '(2) `SYN=1, ACK=1, Seq=7100, Ack=2501` · (3) `Seq=2501, Ack=7101` · (4) `Seq=2502, Ack=7101` · (5) `Seq=7101, Ack=3102`.', isCorrect: false },
        { label: 'B', text: '(2) `SYN=1, ACK=1, Seq=7100, Ack=2501` · (3) `Seq=2501, Ack=7101` · (4) `Seq=2501, Ack=7101` · (5) `Seq=7101, Ack=3101`.', isCorrect: true },
        { label: 'C', text: '(2) `SYN=1, ACK=0, Seq=7100, Ack=2500` · (3) `Seq=2501, Ack=7101` · (4) `Seq=2501, Ack=7101` · (5) `Seq=7101, Ack=3100`.', isCorrect: false },
        { label: 'D', text: '(2) `SYN=1, ACK=1, Seq=7101, Ack=2501` · (3) `Seq=2501, Ack=7102` · (4) `Seq=2501, Ack=7102` · (5) `Seq=7102, Ack=3101`.', isCorrect: false },
      ],
      thinkingSteps: [
        'Cờ `SYN` ở bước `(1)` và `SYN-ACK` ở bước `(2)` mỗi gói tiêu tốn đúng **`1` số thứ tự ảo**: bước `(2)` mang `SYN=1, ACK=1, Seq=7100, Ack=2501`; bước `(3)` mang `SYN=0, ACK=1, Seq=2501, Ack=7101`.',
        'Quét bẫy ở bước `(3)` → `(4)`: gói `ACK` thuần không mang dữ liệu ở bước `(3)` tiêu tốn **`0` số thứ tự**, nên đoạn `600 bytes` ở bước `(4)` vẫn khởi đầu tại `Seq = 2501` (chiếm các byte `2501..3100`), và bước `(5)` Server xác nhận byte kế tiếp `Ack = 2501 + 600 = 3101`!',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Truy vết 5 thông điệp TCP 3-Way Handshake & truyền 600B — Đáp án B',
          headers: ['Bước', 'Chiều', 'Cờ bật', 'Seq', 'Ack', 'Ghi chú'],
          rows: [
            ['(1)', 'C → S', '`SYN=1`', '`2500`', '—', 'ISN Client (`SYN` tốn `+1`)'],
            ['(2)', 'S → C', '`SYN=1, ACK=1`', '`7100`', '`2501`', 'ISN Server (`SYN` tốn `+1`), `Ack = 2500 + 1`'],
            ['(3)', 'C → S', '`ACK=1`', '`2501`', '`7101`', 'ACK thuần `0 B` (tốn `+0` số thứ tự!)'],
            ['(4)', 'C → S', '`ACK=1`', '`2501`', '`7101`', 'Gửi `600 B` (byte `2501..3100`)'],
            ['(5)', 'S → C', '`ACK=1`', '`7101`', '`3101`', 'Xác nhận byte kế tiếp `2501 + 600 = 3101`'],
          ],
          content:
            'Loại **A** vì tăng nhầm `+1` số thứ tự cho gói `ACK` rỗng ở bước `(3)`; loại **C** vì thiếu cờ `ACK=1` ở bước `(2)` và nhầm `Ack = 3100` (byte cuối thay vì byte kế tiếp `3101`); loại **D** vì tăng sớm `ISN_server` thành `7101` ngay tại bước `(2)`.',
        },
      ],
      pitfalls: ['Nhớ quy tắc vàng TCP: `SYN` và `FIN` mỗi cờ tiêu tốn `+1` số thứ tự ảo, còn gói `ACK` thuần (`0 B` payload) tiêu tốn `0` số thứ tự!'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q29',
      number: 29,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Cho sơ đồ một **Switch Layer 2** đã được cấu hình tách thành **2 VLAN độc lập (`VLAN 10` và `VLAN 20`)** theo chuẩn **IEEE 802.1Q** (chưa có thiết bị Layer 3 kết nối giữa hai VLAN) như hình dưới. Khi `PC1` phát một khung **ARP Request Broadcast (`FF:FF:FF:FF:FF:FF`)**, nhận định nào sau đây là **CHÍNH XÁC** về số **Broadcast Domain**, bảng **CAM theo VLAN** và điều kiện liên thông giữa `PC1` với `PC4`?',
      promptDiagram: `flowchart TB
    subgraph SW["Switch L2 (IEEE 802.1Q - chua noi Router)"]
      P1["Port 1"]
      P2["Port 2"]
      P3["Port 3"]
      P4["Port 4"]
      P5["Port 5"]
    end
    subgraph V10["VLAN 10 (Cong 1, 2, 3)"]
      PC1["PC1 (MAC_1)"]
      PC2["PC2 (MAC_2)"]
      PC3["PC3 (MAC_3)"]
    end
    subgraph V20["VLAN 20 (Cong 4, 5)"]
      PC4["PC4 (MAC_4)"]
      PC5["PC5 (MAC_5)"]
    end
    P1 --- PC1
    P2 --- PC2
    P3 --- PC3
    P4 --- PC4
    P5 --- PC5`,
      options: [
        { label: 'A', text: 'Hệ thống chỉ có **`1` Broadcast Domain** chung cho cả Switch; khung ARP Request của `PC1` được flooding tới tất cả `PC2, PC3, PC4, PC5` và `PC1` giao tiếp trực tiếp được với `PC4`.', isCorrect: false },
        { label: 'B', text: 'Hệ thống có **`5` Broadcast Domains** (mỗi cổng Switch L2 là 1 Broadcast Domain); bảng CAM dùng chung không phân biệt VLAN và Switch L2 tự định tuyến giữa `VLAN 10` và `VLAN 20`.', isCorrect: false },
        { label: 'C', text: 'Hệ thống có **`2` Broadcast Domains**; khung ARP Request của `PC1` chỉ tới `PC2, PC3`, nhưng chỉ cần dùng thêm một **Bridge Layer 2** là định tuyến được lưu lượng IP giữa `VLAN 10` và `VLAN 20`.', isCorrect: false },
        { label: 'D', text: 'Hệ thống có đúng **`2` Broadcast Domains** độc lập; Switch quản lý bảng **CAM tách biệt theo từng VLAN**, khung ARP Request của `PC1` chỉ được flooding tới `PC2, PC3` (cùng `VLAN 10`), và để `PC1` liên lạc với `PC4` (`VLAN 20`) bắt buộc phải đi qua **Router hoặc Switch Layer 3**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Mỗi **VLAN (IEEE 802.1Q)** cô lập lưu lượng Broadcast thành đúng **1 Broadcast Domain** độc lập và tách biệt bảng tra cứu **CAM (`MAC–Port`) theo từng VLAN**.',
        'Vì `VLAN 10` và `VLAN 20` là hai miền quảng bá / hai mạng logic tách biệt, `PC1` gửi ARP Broadcast chỉ đến `PC2, PC3`, còn muốn giao tiếp sang `PC4` (`VLAN 20`) bắt buộc phải định tuyến qua **Router** hoặc **Switch Layer 3**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án D.** Chia 2 VLAN (`VLAN 10`, `VLAN 20`) theo IEEE 802.1Q tạo ra đúng **2 Broadcast Domains** độc lập và tách bảng **CAM** theo từng VLAN. Do đó khung Broadcast/ARP từ `PC1` chỉ được flooding trong nội bộ `VLAN 10` (`PC2, PC3`), hoàn toàn không tràn sang `VLAN 20`, và để liên thông giữa hai VLAN bắt buộc phải có **Router** hoặc **Switch Layer 3**. Loại **A** (quên VLAN tách Broadcast Domain), **B** (nhầm số cổng với số BD và gán nhầm chức năng định tuyến L3 cho Switch L2), **C** (Bridge chỉ hoạt động ở Layer 2 nên không định tuyến liên VLAN).',
        },
      ],
      pitfalls: ['Switch L2 mặc định giữ chung 1 Broadcast Domain, nhưng khi **chia VLAN (802.1Q)** thì mỗi VLAN trở thành **1 Broadcast Domain riêng** và cần **Router / Switch L3** để liên thông.'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q30',
      number: 30,
      section: SEC_I,
      kind: 'mcq_single',
      points: 0.125,
      prompt: 'Phát biểu nào sau đây **KHÔNG ĐÚNG** khi nói về cấu trúc **Ethernet Frame (802.3)**, giao thức **ARP** và **Switch**?',
      options: [
        { label: 'A', text: 'Trong Ethernet Frame, trường `Source MAC` luôn đứng **trước** `Destination MAC` giống thứ tự trong IP/TCP Header; đồng thời `ARP Request` được gửi **Unicast** còn `ARP Reply` được gửi **Broadcast**.', isCorrect: true },
        { label: 'B', text: 'Vì `Destination MAC` đứng trước `Source MAC`, Switch chế độ **Cut-through** chỉ cần đọc `14 bytes` đầu khung vật lý (`8 B Preamble/SOF + 6 B Dest MAC`) là tra bảng CAM và chuyển tiếp ngay (nhưng không kiểm lỗi CRC).', isCorrect: false },
        { label: 'C', text: 'Switch tự học (self-learning) bảng CAM từ địa chỉ **`Source MAC`** của frame đến, và tra cứu cổng ra dựa trên địa chỉ **`Destination MAC`**.', isCorrect: false },
        { label: 'D', text: 'Khi gói tin đi qua Router sang subnet khác (không có NAT), cặp `Src IP / Dst IP` giữ nguyên đầu–cuối còn cặp `Src MAC / Dst MAC` thay đổi mới hoàn toàn qua từng chặng.', isCorrect: false },
      ],
      thinkingSteps: [String.raw`Quét bẫy kinh điển Chương 5 (` + '`MMT.pdf`' + String.raw` tr. 33): duy nhất Ethernet Frame đặt **` + '`Destination MAC`' + String.raw` TRƯỚC ` + '`Source MAC`' + String.raw`**; và ` + '`ARP Request`' + String.raw` là **Broadcast**, ` + '`ARP Reply`' + String.raw` là **Unicast** $\implies$ A sai cả 2 vế!`],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Đáp án A (Phát biểu KHÔNG ĐÚNG).** Phương án A mắc hai bẫy đối lập: (1) Ethernet Frame đặt **`Destination MAC` trước `Source MAC`** (ngược với TCP và IP) để hỗ trợ chuyển mạch nhanh Cut-through; (2) `ARP Request` gửi **Broadcast** (`FF-FF-FF-FF-FF-FF`) để hỏi cả LAN, còn máy có IP khớp trả lời `ARP Reply` dạng **Unicast**. Các phát biểu **B, C, D** đều đúng.',
        },
      ],
      pitfalls: ['Nhớ quy tắc thứ tự địa chỉ: Transport (`Src → Dst Port`), Network (`Src → Dst IP`), riêng Ethernet Frame (`Dst → Src MAC`)!'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },

    // =========================================================================
    // PHẦN II — TRẮC NGHIỆM NHIỀU LỰA CHỌN (Câu 31–80 · 0.125đ × 50 = 6.25đ)
    // Mỗi câu có 4 phương án A..D · ĐÚNG 25 câu 2-đúng + 25 câu 3-đúng
    // =========================================================================

    // ----------------------- CHƯƠNG 1 & CỐT LÕI (Câu 31–39) -----------------------
    {
      id: 'mock-csc10008-e4-q31',
      number: 31,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt **Bandwidth (Băng thông)** và **Throughput (Thông lượng)** cùng bài toán nút cổ chai (*bottleneck link*):',
      options: [
        { label: 'A', text: String.raw`**Bandwidth** là khả năng truyền tối đa trên lý thuyết của kênh truyền, còn **Throughput** là tốc độ dữ liệu thực tế đạt được giữa bên gửi và bên nhận (luôn $\le$ Bandwidth).`, isCorrect: true },
        { label: 'B', text: String.raw`Khi $5$ kết nối cùng chia sẻ đều một đường trục lõi $R = 50\ \text{Mbps}$ (với tốc độ đường truy cập $R_s = 12\ \text{Mbps}$ và $R_c = 15\ \text{Mbps}$), thông lượng mỗi kết nối là $\min(12, 15, 50/5) = 10\ \text{Mbps}$.`, isCorrect: true },
        { label: 'C', text: String.raw`Trong kịch bản ở phương án B, nếu nâng riêng tốc độ đường truy cập server $R_s$ từ $12\ \text{Mbps}$ lên $100\ \text{Mbps}$ (giữ nguyên $R = 50\ \text{Mbps}$ và $5$ kết nối), thông lượng mỗi kết nối sẽ tăng lên $15\ \text{Mbps}$.`, isCorrect: false },
        { label: 'D', text: 'Thông lượng thực tế chịu ảnh hưởng bởi thiết bị liên mạng, số lượng người dùng đồng thời, tốc độ máy đầu cuối và liên kết cổ chai (*bottleneck link*).', isCorrect: true },
      ],
      thinkingSteps: [String.raw`Áp dụng công thức $\text{Throughput} = \min(R_s, R_c, R/N)$ và kiểm tra nút cổ chai ($R/5 = 10\ \text{Mbps}$).`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            String.raw`**A, B, D — ĐÚNG:** Định nghĩa Bandwidth vs Throughput và công thức nút cổ chai $\min(12, 15, 50/5) = 10\ \text{Mbps}$ hoàn toàn chính xác.`,
            String.raw`**C — SAI:** Nút cổ chai nằm ở đường trục chung ($R/5 = 10\ \text{Mbps}$), nên dù tăng $R_s$ lên $100\ \text{Mbps}$ thì $\min(100, 15, 10)$ vẫn giữ nguyên ở $10\ \text{Mbps}$.`,
          ],
        },
      ],
      pitfalls: ['Tưởng tăng băng thông bất kỳ liên kết nào cũng làm tăng Throughput tổng — thực tế chỉ tăng khi nâng đúng **bottleneck link**.'],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q32',
      number: 32,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt $4$ thành phần của **Độ trễ nút mạng ($d_{\text{nodal}}$)**:`,
      options: [
        { label: 'A', text: String.raw`Tăng băng thông đường truyền $R$ lên gấp đôi sẽ làm giảm **Propagation Delay ($d_{\text{prop}}$)** đi một nửa.`, isCorrect: false },
        { label: 'B', text: String.raw`**Transmission Delay ($d_{\text{trans}} = L/R$)** là thời gian đẩy toàn bộ các bit của gói tin lên đường truyền; đại lượng này phụ thuộc kích thước gói $L$ và tốc độ $R$, **không** phụ thuộc chiều dài liên kết $d$.`, isCorrect: true },
        { label: 'C', text: String.raw`**Propagation Delay ($d_{\text{prop}} = d/s$)** là thời gian một bit tín hiệu vật lý di chuyển dọc theo môi trường truyền; đại lượng này phụ thuộc khoảng cách $d$ và vận tốc sóng $s$, **không** phụ thuộc $L$ hay $R$.`, isCorrect: true },
        { label: 'D', text: String.raw`**Processing Delay ($d_{\text{proc}}$)** là thời gian gói tin nằm chờ trong bộ đệm (buffer) khi đường truyền đầu ra đang bận phát các gói đến trước.`, isCorrect: false },
      ],
      thinkingSteps: [String.raw`Quét Bẫy #2: $d_{\text{trans}} = L/R$ gắn với tốc độ $R$; $d_{\text{prop}} = d/s$ gắn với khoảng cách $d$; chờ trong buffer là $d_{\text{queue}}$, còn $d_{\text{proc}}$ là kiểm tra lỗi và tra bảng chuyển tiếp.`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Mô tả chính xác bản chất và biến phụ thuộc của Transmission Delay và Propagation Delay.',
            String.raw`**A — SAI:** Tăng $R$ gấp đôi chỉ giảm $d_{\text{trans}} = L/R$ đi một nửa, hoàn toàn không ảnh hưởng $d_{\text{prop}} = d/s$.`,
            String.raw`**D — SAI:** Thời gian chờ trong bộ đệm là **Queuing Delay ($d_{\text{queue}}$)**, không phải Processing Delay ($d_{\text{proc}}$).`,
          ],
        },
      ],
      pitfalls: [String.raw`Mẹo phân biệt: **T**ransmission = **T**ốc độ $R$; **P**ropagation = **P**hạm vi khoảng cách $d$.`],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q33',
      number: 33,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế **Store-and-Forward**, **Pipelining**, **Cường độ lưu lượng ($La/R$)** và **Mất gói tin (Packet Loss)**:`,
      options: [
        { label: 'A', text: 'Theo cơ chế **Store-and-Forward**, router phải nhận trọn vẹn toàn bộ các bit của gói tin trước khi bắt đầu đẩy bit đầu tiên của gói đó lên liên kết kế tiếp.', isCorrect: true },
        { label: 'B', text: String.raw`Truyền $1$ gói tin kích thước $L$ từ nguồn tới đích đi qua **$2$ router trung gian** trên các liên kết cùng tốc độ $R$ (bỏ qua $d_{\text{prop}}, d_{\text{proc}}, d_{\text{queue}}$) mất tổng thời gian bằng $2 \cdot \frac{L}{R}$.`, isCorrect: false },
        { label: 'C', text: String.raw`Truyền liên tiếp $P = 4$ gói tin kích thước $L$ qua $N = 3$ liên kết nối tiếp cùng tốc độ $R$ (bỏ qua $d_{\text{prop}}, d_{\text{proc}}, d_{\text{queue}}$) mất tổng thời gian $(N + P - 1)\frac{L}{R} = 6 \cdot \frac{L}{R}$.`, isCorrect: true },
        { label: 'D', text: String.raw`Khi cường độ lưu lượng $\frac{La}{R} \to 1^-$, độ trễ hàng đợi tăng vọt rất lớn; còn khi $\frac{La}{R} > 1$, hàng đợi phình to không giới hạn dẫn tới tràn bộ đệm và xảy ra **Packet Loss**.`, isCorrect: true },
      ],
      thinkingSteps: [String.raw`Cảnh giác bẫy ở B: **$2$ router trung gian** nối nguồn và đích tạo thành **$N = 2 + 1 = 3$ liên kết**, nên 1 gói tốn $3 \cdot L/R$ chứ không phải $2 \cdot L/R$!`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** Đúng nguyên lý Store-and-Forward, công thức pipelining $(3 + 4 - 1)L/R = 6L/R$, và hành vi trễ/mất gói khi $La/R \to 1$ hoặc $> 1$.`,
            String.raw`**B — SAI:** Đi qua $2$ router trung gian nghĩa là đi qua $N = 3$ liên kết (` + '`Source-R1-R2-Dest`' + String.raw`), nên thời gian đúng là $3 \cdot \frac{L}{R}$.`,
          ],
        },
      ],
      pitfalls: [String.raw`Đếm nhầm số router trung gian thành số liên kết $N$ (luôn nhớ $N$ bằng số router trung gian cộng $1$).`],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q34',
      number: 34,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh **Chuyển mạch mạch (Circuit Switching)** và **Chuyển mạch gói (Packet Switching)**:',
      options: [
        { label: 'A', text: String.raw`Với liên kết $1\ \text{Gbps}$, mỗi user cần $100\ \text{Mbps}$ khi hoạt động ($10\%$ thời gian), Circuit Switching phục vụ tối đa $10$ user còn Packet Switching phục vụ được $35$ user với xác suất tắc nghẽn rất nhỏ ($< 0.0005$).`, isCorrect: true },
        { label: 'B', text: 'Trong Circuit Switching, kỹ thuật **FDMA** chia thời gian thành các khe tuần hoàn (*time slots*) đòi hỏi đồng bộ thời gian chính xác, còn **TDMA** chia phổ tần số cố định.', isCorrect: false },
        { label: 'C', text: 'Packet Switching không bao giờ xảy ra tắc nghẽn, không có trễ hàng đợi và không tốn phần Header đi kèm mỗi gói tin.', isCorrect: false },
        { label: 'D', text: 'Circuit Switching dành riêng toàn bộ tài nguyên suốt phiên (như mạng PSTN) nên lãng phí băng thông khi dữ liệu rời rạc (*bursty*), còn Packet Switching chia sẻ tài nguyên linh hoạt theo nhu cầu nhưng có thể gây tắc nghẽn và mất gói.', isCorrect: true },
      ],
      thinkingSteps: ['Kiểm tra từng vế: B đảo ngược FDMA (Frequency) và TDMA (Time); C gán sai đặc điểm "không tắc nghẽn" của Circuit Switching cho Packet Switching.'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp con số kinh điển `10` vs `35` user và bảng so sánh ưu/nhược điểm Circuit vs Packet Switching.',
            '**B — SAI:** Đảo ngược **F**DMA (*Frequency* — chia tần số) và **T**DMA (*Time* — chia khe thời gian).',
            '**C — SAI:** Packet Switching có thể tắc nghẽn, có trễ hàng đợi/mất gói và tốn overhead Header cho từng gói.',
          ],
        },
      ],
      pitfalls: ['Nhầm chữ cái đầu F/T trong FDMA/TDMA hoặc quên Packet Switching vẫn tốn Header overhead.'],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q35',
      number: 35,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Giao thức mạng (Protocol)** và vai trò các **Tổ chức chuẩn hóa Internet / Mạng máy tính** (**ICANN, IETF/RFC, IEEE 802.3, W3C, ISO**):',
      options: [
        { label: 'A', text: 'Một giao thức mạng được cấu thành từ 3 yếu tố cơ bản: **Syntax** (cú pháp/định dạng thông điệp), **Semantics** (ngữ nghĩa và hành động kèm theo) và **Timing** (thời điểm, thứ tự và tốc độ trao đổi).', isCorrect: true },
        { label: 'B', text: '**IETF** xây dựng và ban hành các tài liệu chuẩn hóa giao thức Internet dạng **RFC** (như TCP, IP, HTTP, DNS, DHCP); **W3C** ban hành chuẩn công nghệ Web (HTML, CSS, XML); **ISO** chuẩn hóa mô hình tham chiếu **OSI 7 tầng**.', isCorrect: true },
        { label: 'C', text: '**IEEE** ban hành chuẩn mạng LAN **IEEE 802.3 (Ethernet)**, **IEEE 802.1Q (VLAN)** và cấp phát `3 bytes` đầu (**OUI**) của địa chỉ MAC 48-bit; còn **ICANN** điều phối khối địa chỉ IP toàn cầu (qua 5 RIR) và quản lý hệ thống tên miền DNS gốc.', isCorrect: true },
        { label: 'D', text: '**W3C** là tổ chức chuyên cấp phát địa chỉ IPv4/IPv6 toàn cầu và vận hành hệ thống DNS gốc, còn **ICANN** ban hành tiêu chuẩn khung Ethernet IEEE 802.3.', isCorrect: false },
      ],
      thinkingSteps: ['Đối chiếu đúng vai trò 5 tổ chức cốt lõi: **IETF** = RFC giao thức Internet; **W3C** = chuẩn Web; **IEEE** = Ethernet 802.3, VLAN 802.1Q & OUI MAC; **ISO** = OSI; **ICANN** = phân bổ IP toàn cầu & quản lý DNS gốc (loại D).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp chuẩn 3 thành phần Protocol (`Syntax, Semantics, Timing`) và đúng thẩm quyền của IETF/RFC, W3C, ISO, IEEE (802.3, 802.1Q, OUI) và ICANN.',
            '**D — SAI:** Đảo vai trò — cấp phát khối IP và điều phối DNS gốc thuộc **ICANN**, ban hành chuẩn Ethernet 802.3 thuộc **IEEE**, còn **W3C** phát triển chuẩn công nghệ Web.',
          ],
        },
      ],
      pitfalls: ['Đừng nhầm tổ chức điều phối tài nguyên Internet (**ICANN**), tổ chức ban hành RFC (**IETF**), chuẩn Web (**W3C**) và chuẩn Ethernet/OUI (**IEEE**).'],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q36',
      number: 36,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt **Phạm vi mạng (LAN/MAN/WAN)**, **Intranet / Extranet / Internet** và **4 kiểu truyền dữ liệu (Unicast, Broadcast, Multicast, Anycast)** (`MMT.pdf` tr. 4):',
      options: [
        { label: 'A', text: '**Multicast** là kiểu truyền từ `1` node nguồn đến đúng `1` node bất kỳ gần nhất trong một nhóm các node đích, còn **Anycast** gửi đồng thời tới mọi node trong toàn mạng.', isCorrect: false },
        { label: 'B', text: '**LAN** hoạt động trong phạm vi phòng máy/công ty với tốc độ cao, chi phí thấp, ít lỗi; **MAN** phủ quy mô quận/thành phố (tốc độ, chi phí, lỗi ở mức trung bình); **WAN** kết nối quy mô quốc gia/quốc tế với chi phí cao và tỉ lệ lỗi lớn hơn.', isCorrect: true },
        { label: 'C', text: '**Intranet** là mạng công cộng toàn cầu cho phép mọi người dùng Internet truy cập tự do không cần chứng thực, còn **Extranet** hoàn toàn cô lập với mọi đối tác bên ngoài.', isCorrect: false },
        { label: 'D', text: '**Extranet** là mạng nội bộ có cho phép đối tác bên ngoài truy cập **thông qua chứng thực (authentication)**; 4 kiểu truyền được phân biệt rõ: **Unicast** (`1 → 1`), **Broadcast** (`1 → tất cả`), **Multicast** (`1 → cả nhóm đăng ký`) và **Anycast** (`1 → 1` node đại diện trong nhóm).', isCorrect: true },
      ],
      thinkingSteps: [
        'Quét cặp bẫy A: đảo ngược **Multicast** (`1 → tất cả thành viên nhóm`) với **Anycast** (`1 → 1 node đại diện trong nhóm`) và **Broadcast** (`1 → tất cả node`).',
        'Quét cặp bẫy C: **Intranet** là mạng nội bộ riêng, **Extranet** mở có chứng thực cho đối tác, còn **Internet** mới là mạng toàn cầu.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Khớp chính xác bảng phân loại LAN/MAN/WAN, Intranet/Extranet/Internet và 4 kiểu truyền dữ liệu theo `MMT.pdf` tr. 4.',
            '**A — SAI:** `1 → 1` node đại diện trong nhóm là **Anycast**, còn `1 → tất cả` là **Broadcast**; **Multicast** gửi tới **cả nhóm** đã đăng ký.',
            '**C — SAI:** Mô tả ngược hoàn toàn — mạng nội bộ là **Intranet**, mạng nội bộ mở có chứng thực là **Extranet**, còn mạng toàn cầu là **Internet**.',
          ],
        },
      ],
      pitfalls: ['Rất hay nhầm **Multicast** (`1 → cả nhóm`) với **Anycast** (`1 → 1 đại diện trong nhóm`) và nhầm ranh giới **Intranet / Extranet**.'],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q37',
      number: 37,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh **Mô hình OSI 7 tầng** với **Mô hình TCP/IP (4 tầng / 5 tầng)** và quá trình **Đóng gói / Phân rã**:',
      options: [
        { label: 'A', text: 'Mô hình TCP/IP (Cerf & Kahn, 1974) gộp 3 tầng trên cùng của OSI (**Application, Presentation, Session**) vào 1 tầng Application duy nhất; bản 4 tầng còn gộp thêm Data Link và Physical thành **Network Interface**.', isCorrect: true },
        { label: 'B', text: 'Trong OSI 7 tầng, **Presentation (L6)** phụ trách định dạng, mã hóa và nén dữ liệu, còn **Session (L5)** phụ trách thiết lập, đồng bộ hóa (*checkpointing*) và phục hồi phiên.', isCorrect: true },
        { label: 'C', text: 'Trong chồng giao thức Internet 5 tầng chuẩn, hai tầng **Session** và **Presentation** vẫn tồn tại tách biệt bắt buộc giữa tầng Application và tầng Transport.', isCorrect: false },
        { label: 'D', text: 'Ở phía máy nhận (**Decapsulation**), đơn vị dữ liệu được mở dần từ dưới lên theo đúng thứ tự: `Bits → Frame → Packet → Segment → Message / Data`.', isCorrect: true },
      ],
      thinkingSteps: ['Nhớ Slide 1-85 (`Introduction.pdf`): Internet stack 5 tầng **không có riêng** Presentation và Session (loại C); kiểm tra đúng chiều **Decapsulation** từ L1 lên L5 ở D.'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Ánh xạ chính xác OSI ↔ TCP/IP 4/5 tầng, phân biệt L6/L5 và đúng chiều phân rã Decapsulation.',
            '**C — SAI:** Chồng giao thức Internet 5 tầng gồm `Application – Transport – Network – Link – Physical`, không tách riêng Presentation và Session.',
          ],
        },
      ],
      pitfalls: ['Đọc nhầm chiều **Encapsulation** (7 → 1) với **Decapsulation** (1 → 7).'],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề #04 · Ch.1',
    },
    {
      id: 'mock-csc10008-e4-q38',
      number: 38,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về bảng **CAM (`Content Addressable Memory`)**, hoạt động của **Bridge & Switch** và **3 chế độ chuyển mạch** (`MMT.pdf` tr. 33–34, 38–39):',
      options: [
        { label: 'A', text: '**Switch** duy trì bảng **CAM (`MAC–Port`)** bằng cơ chế tự học từ **`Source MAC`** của frame đến, rồi tra cứu **`Destination MAC`** để **Filtering** (hủy nếu đích cùng cổng), **Forwarding** (đẩy đúng cổng đích) hoặc **Flooding** (nếu chưa có trong bảng CAM hoặc là địa chỉ Broadcast).', isCorrect: true },
        { label: 'B', text: 'Chế độ **Cut-through** đọc trọn vẹn toàn bộ frame rồi kiểm tra mã **CRC-32** trước khi đẩy đi nên đảm bảo chính xác tuyệt đối; còn chế độ **Store-and-forward** chỉ đọc `14 bytes` đầu rồi đẩy ngay không kiểm lỗi.', isCorrect: false },
        { label: 'C', text: 'Vì **Ethernet Frame** đặt **`Destination MAC` trước `Source MAC`**, chế độ **Cut-through** chỉ cần đọc `14 bytes` đầu (`8 B Preamble/SOF + 6 B Dest MAC`) là tra bảng CAM và chuyển tiếp ngay (nhưng không kiểm lỗi); còn **Fragment-free** đọc trước `64 bytes` đầu của khung để lọc bớt các khung lỗi cụt trước khi chuyển tiếp.', isCorrect: true },
        { label: 'D', text: '**Bridge** (nối `2` nhánh mạng vật lý, duy trì bảng `MAC–Port` tự động hoặc thủ công) luôn tự chạy thuật toán tìm đường đi tối ưu khi tồn tại nhiều đường đi song song.', isCorrect: false },
      ],
      thinkingSteps: [
        'Quét bẫy B: đảo ngược hoàn toàn **Store-and-forward** (đọc hết + kiểm lỗi CRC) với **Cut-through** (đọc `14 bytes` đầu chứa `Dest MAC`, đẩy ngay, không kiểm lỗi)!',
        'Quét bẫy D (`MMT.pdf` tr. 38): Bridge lọc/chuyển frame dựa trên bảng `MAC–Port` nhưng **không có khả năng tìm đường đi tối ưu** khi có nhiều đường đi.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp chính xác cơ chế bảng CAM (`Source MAC` để học, `Dest MAC` để tra cứu Filtering/Forwarding/Flooding), lý do `Dest MAC` đứng trước `Src MAC` cho Cut-through `14 B`, và chế độ Fragment-free `64 B`.',
            '**B — SAI:** Đảo ngược định nghĩa giữa **Store-and-forward** (đọc hết khung và kiểm lỗi) với **Cut-through** (đọc `14 B` đầu, đẩy nhanh không kiểm lỗi).',
            '**D — SAI:** Theo `MMT.pdf` tr. 38, Bridge nối `2` nhánh vật lý và hủy frame cùng nhánh nhưng **không có khả năng tìm đường đi tối ưu** nếu có nhiều đường đi.',
          ],
        },
      ],
      pitfalls: ['Nhớ 3 mốc chế độ chuyển mạch Switch: **Store-and-forward** (cả khung + kiểm CRC), **Cut-through** (`14 B`, không kiểm lỗi), **Fragment-free** (`64 B` đầu).'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q39',
      number: 39,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh kiến trúc và phạm vi xử lý giữa **Bridge**, **Switch Layer 2**, **VLAN (IEEE 802.1Q)**, **Switch Layer 3** và **Router** (`MMT.pdf` tr. 38–40):',
      options: [
        { label: 'A', text: '**Bridge** và **Switch Layer 2** hoạt động ở **Tầng 3 (Network)**, xử lý đơn vị PDU là **Packet**, tự tách mỗi cổng vật lý thành một **Broadcast Domain** riêng và thay thế hoàn toàn Router.', isCorrect: false },
        { label: 'B', text: '**Bridge** (nối `2` nhánh mạng, hủy frame nếu đích cùng nhánh) và **Switch Layer 2** (nhiều cổng, dùng bảng **CAM**) đều hoạt động ở **Tầng 2 (Data Link)** với đơn vị PDU là **Frame** dựa trên địa chỉ **MAC**.', isCorrect: true },
        { label: 'C', text: '**Router** hoạt động ở **Tầng 3 (Network)** với đơn vị PDU là **Packet**, kết nối các mạng logic (subnet) khác nhau bằng địa chỉ **IP** và bảng tra cứu **IP Routing**, đồng thời phân tách **Broadcast Domain** trên từng giao diện.', isCorrect: true },
        { label: 'D', text: 'Một **Switch Layer 2** mặc định đặt mọi cổng trong cùng `1` **Broadcast Domain**; muốn cô lập miền Broadcast ngay trên Switch phải chia **VLAN (IEEE 802.1Q)**, và để chuyển tiếp lưu lượng giữa các VLAN cần **Router** hoặc **Switch Layer 3**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Đối chiếu 4 tiêu chí vàng: Tầng OSI (Bridge/Switch L2 = L2; Router/Switch L3 = L3), PDU (`Frame` vs `Packet`), bảng tra cứu (`CAM` vs `IP Routing`), miền Broadcast (tách bằng **Router**, **Switch L3** hoặc **Switch chia VLAN 802.1Q**).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Phân tầng chính xác Bridge/Switch L2 (L2, Frame, CAM), Router (L3, Packet, IP Routing, tách Broadcast Domain) và vai trò VLAN 802.1Q / Switch L3.',
            '**A — SAI:** Bridge và Switch L2 hoạt động ở **Tầng 2 (Data Link)**, xử lý **Frame** và không tự tách Broadcast Domain trên từng cổng nếu chưa chia VLAN.',
          ],
        },
      ],
      pitfalls: ['Phân biệt **Switch L2** (chỉ chuyển mạch Frame theo bảng CAM) với **Switch L3** (tích hợp thêm chức năng định tuyến IP giữa các VLAN/subnet).'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },

    // ----------------------- CHƯƠNG 2 (Câu 40–50 · 11 câu) -----------------------
    {
      id: 'mock-csc10008-e4-q40',
      number: 40,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** So sánh kiến trúc **Client–Server** và **Peer-to-Peer (P2P)** cùng bài toán phân phối tệp kích thước $F = 800\ \text{Mbit}$ tới $N = 20$ máy khách (biết $u_s = 20\ \text{Mbps}$, $d_{\min} = 4\ \text{Mbps}$, và ở P2P mỗi peer có $u_i = 1\ \text{Mbps}$):`,
      options: [
        { label: 'A', text: 'Trong Client–Server, Server luôn bật với IP tĩnh và các Client không giao tiếp trực tiếp với nhau; trong P2P, mỗi Peer vừa tải vừa phát lại nên có tính **tự mở rộng (self-scalability)**.', isCorrect: true },
        { label: 'B', text: String.raw`Với bộ thông số trên, thời gian phân phối tối thiểu là $D_{\text{CS}} = 800\ \text{s}$ và $D_{\text{P2P}} = 400\ \text{s}$.`, isCorrect: true },
        { label: 'C', text: String.raw`Công thức tính thời gian phân phối tối thiểu P2P lấy giá trị **nhỏ nhất**: $D_{\text{P2P}} = \min\!\left\{\frac{F}{u_s},\ \frac{F}{d_{\min}},\ \frac{NF}{u_s + \sum u_i}\right\}$.`, isCorrect: false },
        { label: 'D', text: String.raw`Nếu kích thước tệp $F$ được cho theo đơn vị **MB** (Megabyte) trong khi tốc độ cho theo **Mbps**, bắt buộc phải nhân $F$ với $8$ trước khi áp dụng công thức.`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Tính $D_{\text{CS}} = \max\{20 \times 800 / 20,\, 800/4\} = \max\{800, 200\} = 800\ \text{s}$.`,
        String.raw`Tính $D_{\text{P2P}} = \max\{800/20,\, 800/4,\, (20 \times 800)/(20 + 20 \times 1)\} = \max\{40, 200, 400\} = 400\ \text{s}$; C sai vì dùng $\min$ thay vì $\max$!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            String.raw`**A, B, D — ĐÚNG:** $D_{\text{CS}} = \max\{800, 200\} = 800\ \text{s}$; $D_{\text{P2P}} = \max\{40, 200, 16000/40\} = 400\ \text{s}$; và luôn đổi $\text{MB} \to \text{Mbit}$ bằng cách nhân $8$.`,
            String.raw`**C — SAI:** Toàn bộ hệ thống chỉ hoàn thành khi mọi nút cổ chai cùng hoàn tất, nên phải lấy **$\max$**, không phải $\min$.`,
          ],
        },
      ],
      pitfalls: [String.raw`Bẫy rất hay sai: dùng $\min$ thay vì $\max$ hoặc bỏ quên hạng tử thứ 3 $\frac{NF}{u_s + \sum u_i}$ trong $D_{\text{P2P}}$.`],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q41',
      number: 41,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao diện lập trình **Socket API** và bảng **Port chuẩn** các giao thức tầng Ứng dụng:',
      options: [
        { label: 'A', text: 'Trình tự hàm phía **TCP Server** là `socket() → bind() → listen() → accept() → recv()/send() → close()`, còn **UDP Server** dùng `socket() → bind() → recvfrom()/sendto() → close()` mà không gọi `listen()` và `accept()`.', isCorrect: true },
        { label: 'B', text: 'Trong mô hình TCP Socket, **Server** gọi hàm `connect()` để chủ động mở phiên còn **Client** gọi hàm `accept()` để đợi kết nối.', isCorrect: false },
        { label: 'C', text: 'Các cổng mặc định chuẩn xác là: FTP (`21` Control / `20` Active Data), SSH (`22`), Telnet (`23`), SMTP (`25`), DNS (`53`), HTTP (`80`), POP3 (`110`), IMAP (`143`), HTTPS (`443`).', isCorrect: true },
        { label: 'D', text: '**Telnet (`TCP 23`)** mã hóa toàn bộ mật khẩu và dữ liệu điều khiển từ xa an toàn hơn **SSH (`TCP 22`)** vốn truyền dưới dạng văn bản thuần.', isCorrect: false },
      ],
      thinkingSteps: ['Kiểm tra 2 bẫy đảo ngược: B đảo vai trò `connect()` (Client) và `accept()` (TCP Server); D đảo bảo mật giữa **SSH (`22`, mã hóa)** và **Telnet (`23`, văn bản rõ)**!'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Trình tự Socket TCP/UDP và toàn bộ 9 cặp giao thức–port chuẩn khớp 100% tài liệu Chương 2.',
            '**B — SAI:** **Client** luôn là bên khởi tạo kết nối bằng `connect()`, còn **TCP Server** chờ bằng `listen()` và đón bằng `accept()`.',
            '**D — SAI:** **SSH (`TCP 22`)** mới là giao thức mã hóa bảo mật; **Telnet (`TCP 23`)** truyền văn bản thuần (*plaintext*) dễ bị nghe lén.',
          ],
        },
      ],
      pitfalls: ['Hay đảo số cổng SSH (`22`) với Telnet (`23`) — mẹo nhớ: SSH bảo mật tốt hơn, xếp trước (`22`), Telnet cũ hơn xếp sau (`23`).'],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q42',
      number: 42,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Một trang Web gồm **$1$ tệp HTML gốc** và **$6$ hình ảnh nhỏ** nằm trên cùng một máy chủ Web với $\text{RTT} = 15\ \text{ms}$ (bỏ qua thời gian truyền $L/R$ và thời gian DNS):`,
      options: [
        { label: 'A', text: String.raw`Với **Non-persistent HTTP tuần tự** (không song song), tổng thời gian tải trang là $2 \times (1 + 6) = 14\ \text{RTT} = 210\ \text{ms}$.`, isCorrect: true },
        { label: 'B', text: String.raw`Với **Non-persistent HTTP tuần tự**, vì chỉ cần tải $6$ ảnh nên tổng thời gian là $12\ \text{RTT} = 180\ \text{ms}$.`, isCorrect: false },
        { label: 'C', text: String.raw`Với **Persistent HTTP không pipelining**, tổng thời gian là $(1 + 7) = 8\ \text{RTT} = 120\ \text{ms}$; nếu **có pipelining**, tổng thời gian giảm còn $3\ \text{RTT} = 45\ \text{ms}$.`, isCorrect: true },
        { label: 'D', text: String.raw`Với **Non-persistent HTTP song song** tối đa $P = 3$ kết nối TCP đồng thời để tải $6$ ảnh sau khi nhận tệp HTML, tổng thời gian là $\left(2 + 2\left\lceil \frac{6}{3} \right\rceil\right)\text{RTT} = 6\ \text{RTT} = 90\ \text{ms}$.`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Nhớ luôn tính đủ **$1 + 6 = 7$ đối tượng** (không bỏ sót tệp HTML gốc $\implies$ loại B!).`,
        String.raw`Kiểm tra đủ 4 công thức RTT: Non-pers seq $= 2(M+1) = 14$, Non-pers par(3) $= 2 + 2(6/3) = 6$, Pers no-pipe $= M+2 = 8$, Pers pipe $= 3$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** Với $M = 6$ ảnh và $\text{RTT} = 15\ \text{ms}$: Non-pers tuần tự $= 14\ \text{RTT} = 210\ \text{ms}$; Non-pers song song $P = 3$ $= 6\ \text{RTT} = 90\ \text{ms}$; Persistent không pipelining $= 8\ \text{RTT} = 120\ \text{ms}$; Persistent có pipelining $= 3\ \text{RTT} = 45\ \text{ms}$.`,
            String.raw`**B — SAI:** Quên cộng $1$ tệp HTML cơ sở vào tổng số đối tượng cần tải.`,
          ],
        },
      ],
      pitfalls: ['Quên tệp HTML gốc là lỗi mất điểm số 1 trong các bài tính RTT của HTTP.'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q43',
      number: 43,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt các **HTTP Methods** và **HTTP Status Codes**:',
      options: [
        { label: 'A', text: 'Phương thức `HEAD` yêu cầu Server chỉ trả về phần Entity Body mà lược bỏ toàn bộ Header, còn `GET` luôn ẩn tham số đầu vào bên trong Entity Body.', isCorrect: false },
        { label: 'B', text: 'Phương thức `POST` đặt dữ liệu đầu vào trong Entity Body; `PUT` tải lên hoặc thay thế toàn bộ tài nguyên tại URI chỉ định; `PATCH` cập nhật một phần tài nguyên hiện có.', isCorrect: true },
        { label: 'C', text: 'Mã `401 Unauthorized` có nghĩa là không tìm thấy tài nguyên trên Server, còn mã `304 Not Modified` có nghĩa là tài nguyên đã chuyển vĩnh viễn sang URL mới.', isCorrect: false },
        { label: 'D', text: 'Mã `304 Not Modified` được trả về (body rỗng) trong Conditional `GET` khi dữ liệu ở Web Cache chưa đổi; `403 Forbidden` báo đã nhận diện nhưng bị từ chối quyền truy cập; `505` báo không hỗ trợ phiên bản HTTP.', isCorrect: true },
      ],
      thinkingSteps: ['Kiểm tra bẫy ở A (`HEAD` chỉ lấy **Header**, không lấy Body; `GET` đưa tham số lên **URL**) và C (`404` mới là Not Found, `301` mới là Moved Permanently).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Định nghĩa chuẩn xác các phương thức `POST`, `PUT`, `PATCH` và nhóm mã trạng thái `304`, `403`, `505`.',
            '**A — SAI:** `HEAD` chỉ trả về **Header** (không có Entity Body); `GET` gắn tham số trên URL query string.',
            '**C — SAI:** Không tìm thấy tài nguyên là **`404 Not Found`**, chuyển hướng vĩnh viễn là **`301 Moved Permanently`**, còn `401` là chưa xác thực đăng nhập.',
          ],
        },
      ],
      pitfalls: ['Phân biệt cặp `401 Unauthorized` (chưa đăng nhập/xác thực) với `403 Forbidden` (đã biết nhưng không đủ quyền).'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q44',
      number: 44,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt cơ chế **Conditional `GET` (`If-Modified-Since`)**, **HTTPS (`TLS/SSL`)** và hiện tượng **Head-of-Line (HOL) Blocking** giữa **HTTP/2** và **HTTP/3 (QUIC/UDP)**:',
      options: [
        { label: 'A', text: 'Khi Web Cache gửi Conditional `GET` kèm header `If-Modified-Since:`, nếu đối tượng trên Origin Server **chưa thay đổi**, Server trả về **`304 Not Modified` với phần Entity Body rỗng** (tiết kiệm băng thông); chỉ khi đối tượng đã sửa đổi, Server mới gửi **`200 OK`** kèm toàn bộ nội dung mới.', isCorrect: true },
        { label: 'B', text: 'Trong **HTTP/3**, giao thức **QUIC** chạy trên nền **UDP** quản lý nhiều luồng (*streams*) độc lập có kiểm soát lỗi riêng từng luồng, nên khi mất gói ở luồng 1 thì các luồng còn lại vẫn tiếp tục giao dữ liệu mà không bị nghẽn đầu dòng (HOL blocking) ở tầng Giao vận.', isCorrect: true },
        { label: 'C', text: 'Vì **HTTP/2** chia đối tượng thành các frame truyền xen kẽ trên một kết nối **TCP** duy nhất, việc mất `1` segment TCP của luồng 1 không bao giờ làm đình trệ các luồng khác ở tầng Giao vận; đồng thời phản hồi `304 Not Modified` vẫn đính kèm đầy đủ Entity Body của đối tượng.', isCorrect: false },
        { label: 'D', text: '**HTTPS** (cổng mặc định **`443`**) kết hợp giao thức HTTP với lớp bảo mật **TLS/SSL** để mã hóa dữ liệu trao đổi và bảo vệ thông tin nhạy cảm (mật khẩu, Session Cookie), khắc phục nguy cơ nghe lén của HTTP văn bản rõ (`port 80`).', isCorrect: true },
      ],
      thinkingSteps: [
        'Quét bẫy kép ở C: (1) HTTP/2 vẫn dùng chung **1 kết nối TCP** truyền dòng byte theo thứ tự nghiêm ngặt, nên mất `1` segment TCP vẫn khiến bộ đệm nhận TCP chặn toàn bộ các luồng sau (HOL blocking tầng Giao vận — đây chính là lý do HTTP/3 chuyển sang QUIC/UDP!); (2) `304 Not Modified` luôn có **Entity Body rỗng**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Phản ánh chính xác Conditional `GET` (`304 Not Modified` body rỗng vs `200 OK`), tính độc lập từng luồng (*per-stream independence*) của QUIC/UDP trong HTTP/3 và vai trò mã hóa TLS/SSL cổng `443` của HTTPS.',
            '**C — SAI:** Sai kép — dù HTTP/2 giảm HOL blocking ở tầng Ứng dụng nhờ framing, việc dùng chung một kết nối TCP vẫn gây **HOL blocking ở tầng Giao vận** khi mất segment; và `304 Not Modified` không gửi lại Entity Body.',
          ],
        },
      ],
      pitfalls: ['Đừng nhầm HTTP/2 đã xóa bỏ hoàn toàn HOL blocking ở mọi tầng: HTTP/2 chỉ giải quyết ở tầng Ứng dụng, còn **HTTP/3 (QUIC/UDP)** mới giải quyết HOL blocking ở tầng Giao vận nhờ đa luồng độc lập.'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q45',
      number: 45,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt chuyên sâu **Firewall**, **Proxy Server (Transparent Proxy)** và **NAT** (Trọng tâm `Ques.pdf`):',
      options: [
        { label: 'A', text: '**Firewall lọc gói truyền thống** xét thông tin ở **Layer 3/4** (IP nguồn/đích, Port, cờ TCP), trong khi **Application Firewall** có thể phân tích sâu lưu lượng tới **Layer 7**.', isCorrect: true },
        { label: 'B', text: '**Transparent Proxy** bắt buộc mỗi người dùng phải tự nhập thủ công địa chỉ IP và cổng Proxy vào cài đặt trình duyệt mới kết nối được.', isCorrect: false },
        { label: 'C', text: '**NAT** hoạt động chủ yếu ở Layer 7 với chức năng lưu bộ nhớ đệm (Web Cache) các trang HTML/ảnh tương tự Proxy Server.', isCorrect: false },
        { label: 'D', text: '**Proxy Server** làm trung gian chuyển tiếp yêu cầu, hỗ trợ lưu Web Cache và che giấu IP nội bộ của Client trước Real Server; còn **Firewall** kiểm soát cho phép hoặc chặn lưu lượng theo bộ quy tắc bảo mật (*Access Policy*).', isCorrect: true },
      ],
      thinkingSteps: ['Rà 2 bẫy đối lập: B đảo ngược bản chất "trong suốt" (không cần cấu hình trên client) của Transparent Proxy; C gán sai tầng 7 và chức năng Web Cache cho NAT.'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Phân tầng chính xác Firewall (L3/L4 và Application L7) và vai trò trung gian/cache của Proxy Server.',
            '**B — SAI:** Điểm đặc trưng của **Transparent Proxy** là hạ tầng mạng tự chuyển hướng lưu lượng qua Proxy mà **người dùng không cần cấu hình** trên máy.',
            '**C — SAI:** **NAT** chạy tại Router biên ở **Layer 3/4** để dịch địa chỉ IP/Port, hoàn toàn không có chức năng Web Caching ở Layer 7.',
          ],
        },
      ],
      pitfalls: ['Phân biệt thật rành mạch bộ ba: Firewall = lọc theo luật bảo mật; Proxy = trung gian + cache; NAT = dịch IP Private ↔ Public.'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q46',
      number: 46,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh giao thức truyền tệp **FTP** (Active mode) và giao thức Web **HTTP**:',
      options: [
        { label: 'A', text: 'FTP truyền cả lệnh điều khiển lẫn dữ liệu tệp chung trên một kết nối TCP cổng `21` duy nhất (*in-band*) và là giao thức *stateless* giống hệt HTTP.', isCorrect: false },
        { label: 'B', text: 'FTP sử dụng cơ chế **out-of-band** với `2` kết nối **TCP** tách biệt: Control Connection (`TCP 21`, giữ mở suốt phiên) và Data Connection (`TCP 20` trong Active FTP, mở riêng cho mỗi lần truyền dữ liệu).', isCorrect: true },
        { label: 'C', text: 'FTP Server duy trì trạng thái phiên làm việc của người dùng (**stateful**: ghi nhớ xác thực đăng nhập và thư mục hiện tại), ngược với bản chất **stateless** của HTTP.', isCorrect: true },
        { label: 'D', text: 'Kênh truyền dữ liệu của FTP (`port 20`) sử dụng giao thức **UDP** để truyền tệp dung lượng lớn nhanh hơn.', isCorrect: false },
      ],
      thinkingSteps: ['Nhớ 3 từ khóa vàng của FTP: **2 kết nối TCP** (`21` Control, `20` Data), **out-of-band**, và **stateful** (không bao giờ dùng UDP cho truyền tệp FTP!).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** FTP tách kênh điều khiển (`TCP 21`) và kênh dữ liệu (`TCP 20`) theo kiểu out-of-band, đồng thời lưu trạng thái phiên (stateful).',
            '**A — SAI:** *In-band* và *stateless* là đặc trưng của **HTTP**, không phải FTP.',
            '**D — SAI:** Truyền tệp không chấp nhận mất dữ liệu nên cả hai kênh của FTP đều chạy trên **TCP**.',
          ],
        },
      ],
      pitfalls: ['Nhầm cổng `20` là Control và `21` là Data, hoặc tưởng kênh Data dùng UDP.'],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q47',
      number: 47,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về hệ thống Thư điện tử (**SMTP, POP3, IMAP, Webmail**):',
      options: [
        { label: 'A', text: 'Ngay cả khi cả người gửi (Alice) và người nhận (Bob) đều sử dụng trình duyệt **Webmail** (HTTP/HTTPS với Mail Server của mình), việc chuyển tiếp thư giữa Mail Server của Alice và Mail Server của Bob vẫn luôn dùng **SMTP (`TCP 25`)**.', isCorrect: true },
        { label: 'B', text: 'SMTP gốc yêu cầu thông điệp mã hóa **7-bit ASCII**, đóng gói nhiều tệp đính kèm trong cùng một thông điệp **multipart** và kết thúc phần thân thư bằng dòng dấu chấm đơn độc **`CRLF.CRLF`**.', isCorrect: true },
        { label: 'C', text: '**POP3 (`TCP 110`)** là giao thức *stateful* chuyên quản lý và đồng bộ cây thư mục trên Mail Server, còn **IMAP (`TCP 143`)** mặc định tải thư về xóa khỏi Server và không đồng bộ đa thiết bị.', isCorrect: false },
        { label: 'D', text: 'Mỗi Mail Server quản lý cả **Mailbox** (lưu thư đến cho từng người dùng) lẫn **Message Queue** (hàng đợi các thư đang chờ đẩy đi bằng SMTP và thử lại định kỳ nếu server đích tạm không liên lạc được).', isCorrect: true },
      ],
      thinkingSteps: ['Quét bẫy C: đảo ngược hoàn toàn đặc trưng giữa **POP3 (`110`, stateless across sessions, download-and-delete)** và **IMAP (`143`, stateful, giữ & đồng bộ thư mục trên server)**!'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chặng giữa hai Mail Server luôn là SMTP; SMTP dùng 7-bit ASCII, multipart và `CRLF.CRLF`; Mail Server chứa Mailbox và Message Queue.',
            '**C — SAI:** Đảo ngược hoàn toàn chức năng của POP3 và IMAP.',
          ],
        },
      ],
      pitfalls: ['Đừng quên rằng trong Webmail, HTTP chỉ chạy ở hai chặng biên (Browser ↔ Mail Server), còn chặng giữa hai Mail Server vẫn luôn là SMTP.'],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q48',
      number: 48,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về các loại **DNS Resource Records (`A, AAAA, NS, CNAME, MX, PTR, SOA`)** và **Phân giải ngược (Reverse DNS Lookup)**:',
      options: [
        { label: 'A', text: 'Để phân giải ngược địa chỉ IPv4 `203.162.4.191` sang tên miền, hệ thống DNS truy vấn tên **`191.4.162.203.in-addr.arpa`** với loại bản ghi **`PTR`**.', isCorrect: true },
        { label: 'B', text: 'Truy vấn phân giải ngược cho `203.162.4.191` giữ nguyên thứ tự octet thành `203.162.4.191.in-addr.arpa` và sử dụng bản ghi loại `A`.', isCorrect: false },
        { label: 'C', text: 'Bản ghi `CNAME` ánh xạ tên bí danh sang tên miền chính thức (*canonical name*); bản ghi `MX` chỉ định tên chính thức của Mail Server cho tên miền; bản ghi `SOA` chứa thông tin quản trị Zone.', isCorrect: true },
        { label: 'D', text: 'Bản ghi `AAAA` ánh xạ tên miền sang địa chỉ phần cứng MAC 48-bit của máy chủ đích.', isCorrect: false },
      ],
      thinkingSteps: ['Kiểm tra quy tắc Reverse DNS: phải **đảo ngược 4 octet** + `.in-addr.arpa` + bản ghi **`PTR`** (A đúng, B sai kép!). Bản ghi `AAAA` ánh xạ tên miền sang **IPv6 128-bit**, không phải MAC (loại D).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Đảo ngược 4 octet (`191.4.162.203.in-addr.arpa`) kèm bản ghi `PTR`; định nghĩa chuẩn `CNAME`, `MX`, `SOA`.',
            '**B — SAI:** Sai cả thứ tự octet (quên đảo ngược) lẫn loại bản ghi (`A` là phân giải xuôi Tên miền → IPv4).',
            '**D — SAI:** `AAAA` ánh xạ tên miền sang địa chỉ **IPv6 (128-bit)** (gấp 4 lần IPv4 32-bit của bản ghi `A`).',
          ],
        },
      ],
      pitfalls: ['Mẹo nhớ: `A` (32-bit IPv4) × 4 = `AAAA` (128-bit IPv6); `PTR` (*Pointer*) = trỏ ngược IP → tên miền với 4 octet viết ngược.'],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q49',
      number: 49,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **DNS Caching (TTL)**, **Authoritative vs Non-authoritative DNS**, **Forwarder** và **DNS Delegation** (`DNS.pdf`):',
      options: [
        { label: 'A', text: '**Authoritative DNS Server** trực tiếp quản lý tên miền đang truy vấn và trả câu trả lời chính thức có thẩm quyền; **Non-authoritative DNS Server** trả lời dựa trên bộ nhớ đệm (**caching**) hoặc **forwarder**.', isCorrect: true },
        { label: 'B', text: 'DNS Caching giúp dữ liệu phân giải tên miền luôn cập nhật tức thì 100% và không bao giờ bị lỗi thời (*out-of-date*) vì bản ghi cache tồn tại vĩnh viễn.', isCorrect: false },
        { label: 'C', text: '**Standard Forwarder** chuyển tiếp mọi truy vấn ngoài zone sang máy chủ DNS trung gian (như ISP DNS), còn **Conditional Forwarder** chỉ chuyển tiếp các truy vấn khớp đuôi tên miền chỉ định (VD `.vn`) sang ISP còn các miền khác tự hỏi từ Root.', isCorrect: true },
        { label: 'D', text: '**DNS Delegation (Ủy thác)** cho phép ủy thác quyền quản lý một subdomain chi nhánh (VD `hanoi.company.com.vn`) cho DNS Server đặt tại chi nhánh đó để giảm độ trễ truy vấn.', isCorrect: true },
      ],
      thinkingSteps: [String.raw`Nhớ nhược điểm của DNS Caching trên Slide 16 (` + '`DNS.pdf`' + String.raw`): bản ghi cache chỉ sống theo **TTL** và có thể tạm thời **lỗi thời (*out-of-date*)** cho tới khi hết TTL $\implies$ loại B.`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác kịch bản triển khai DNS doanh nghiệp (`DNS.pdf` Slides 15–34).',
            '**B — SAI:** Nhược điểm cố hữu của DNS Caching là bản ghi lưu tạm có thể bị lỗi thời (*out-of-date*) trong khoảng thời gian **TTL** trước khi hết hạn.',
          ],
        },
      ],
      pitfalls: ['Phân biệt 3 kịch bản triển khai: chuyển mọi tên miền ngoài = Standard Forwarder; chỉ chuyển riêng đuôi `.vn` = Conditional Forwarder; tách subdomain cho chi nhánh = Delegation.'],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q50',
      number: 50,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao thức **DHCP**, các thông số cấp phát, **DHCP Relay Agent** và vòng đời gia hạn **Lease Time**:',
      options: [
        { label: 'A', text: 'DHCP chạy trên giao thức **TCP** cổng `67/68` và chỉ cấp phát duy nhất địa chỉ IP mà không thể cấp Subnet Mask, Default Gateway hay DNS Server.', isCorrect: false },
        { label: 'B', text: 'DHCP (RFC 2131, kế thừa từ tiền thân **BOOTP**) chạy trên **UDP** (`67` Server / `68` Client) và cấp tự động 5 tham số chính: **IP Address (`yiaddr`), Subnet Mask, Default Gateway, DNS Server IP và Lease Time**.', isCorrect: true },
        { label: 'C', text: 'Router thông thường tự động chuyển tiếp mọi gói Broadcast `DHCP Discover` sang các subnet khác mà không cần cấu hình thêm bất kỳ cơ chế hỗ trợ nào.', isCorrect: false },
        { label: 'D', text: String.raw`Tại mốc $T_1 = 50\%$ Lease Time, Client gửi **Unicast ` + '`DHCP Request`' + String.raw`** để gia hạn (Renew); nếu không nhận phản hồi, tại mốc $T_2 = 87.5\%$ Client gửi **Broadcast ` + '`DHCP Request`' + String.raw`** để tái liên kết (Rebind); khi trả IP chủ động Client gửi ` + '`DHCP Release`' + String.raw`.`, isCorrect: true },
      ],
      thinkingSteps: ['Loại A (DHCP dùng **UDP**, cấp đủ 5 thông số); loại C (Router mặc định **chặn Broadcast**, phải cấu hình **DHCP Relay Agent** ghi vào `giaddr`!).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** Khớp chuẩn ` + '`DHCP.pdf`' + String.raw` và ` + '`MMT.pdf`' + String.raw` tr. 16 (BOOTP, UDP 67/68, 5 tham số, mốc $T_1 = 50\%$ Unicast Renew, $T_2 = 87.5\%$ Broadcast Rebind, ` + '`DHCP Release`' + String.raw`).`,
            '**A — SAI:** DHCP chạy trên **UDP** (không phải TCP) và cấp đầy đủ bộ tham số TCP/IP.',
            '**C — SAI:** Router chặn gói Broadcast giữa các subnet nên bắt buộc phải cấu hình **DHCP Relay Agent** (trường `giaddr`).',
          ],
        },
      ],
      pitfalls: [String.raw`Quên rằng Router mặc định không chuyển tiếp gói Broadcast DHCP (cần **DHCP Relay Agent**) hoặc nhầm mốc $T_1 = 50\%$ là Broadcast thay vì Unicast.`],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề #04 · Ch.2',
    },

    // ----------------------- CHƯƠNG 3 (Câu 51–55 trong Chunk 2) -----------------------
    {
      id: 'mock-csc10008-e4-q51',
      number: 51,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt **Tầng Mạng (Network Layer)** và **Tầng Giao vận (Transport Layer)** cùng cơ chế **Dồn kênh / Phân kênh (Mux/Demux)**:',
      options: [
        { label: 'A', text: 'Tầng Mạng cung cấp giao tiếp logic giữa các **máy chủ (host-to-host)** dựa trên địa chỉ IP, còn Tầng Giao vận cung cấp giao tiếp logic giữa các **tiến trình (process-to-process)** dựa trên số hiệu cổng (Port).', isCorrect: true },
        { label: 'B', text: 'Các giao thức tầng Giao vận (TCP, UDP) chỉ chạy trên các **hệ thống đầu cuối (end systems)**, không chạy trên các router lõi mạng thông thường.', isCorrect: true },
        { label: 'C', text: 'Router lõi mạng thực hiện phân kênh (demultiplexing) tầng Giao vận và quản lý truyền lại TCP cho từng ứng dụng của người dùng.', isCorrect: false },
        { label: 'D', text: '**Multiplexing** diễn ra tại bên gửi (gom dữ liệu từ nhiều socket và gắn header chứa `Src Port`, `Dst Port`), còn **Demultiplexing** diễn ra tại bên nhận (đọc header để giao segment vào đúng socket đích).', isCorrect: true },
      ],
      thinkingSteps: ['Nhớ ranh giới cốt lõi: Transport Layer = `process-to-process`, chỉ chạy tại **end systems** (loại C).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Phản ánh chính xác nguyên lý phân biệt tầng Mạng vs tầng Giao vận và cặp Multiplexing/Demultiplexing.',
            '**C — SAI:** Router lõi thông thường chỉ xử lý đến Layer 3 (IP), không thực hiện demultiplexing hay truyền lại tầng Giao vận.',
          ],
        },
      ],
      pitfalls: ['Nhầm chiều Multiplexing (bên gửi) với Demultiplexing (bên nhận) hoặc gán chức năng tầng 4 cho router lõi.'],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q52',
      number: 52,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc, ưu điểm và giới hạn của giao thức **UDP (RFC 768)**:',
      options: [
        { label: 'A', text: 'UDP Header có kích thước cố định **`8 bytes`** (`Src Port`, `Dst Port`, `Length`, `Checksum`); trường `Length` tính chiều dài toàn bộ gói UDP bao gồm cả header, nên một gói mang `240 bytes` payload có `Length = 248 bytes`.', isCorrect: true },
        { label: 'B', text: 'Nếu kết quả phép cộng bù 1 tại bên nhận (gồm cả Checksum) ra toàn bit `1` (`1111 1111 1111 1111`), điều đó đảm bảo tuyệt đối 100% không hề có bất kỳ bit lỗi nào xảy ra.', isCorrect: false },
        { label: 'C', text: 'Ứng dụng chọn UDP khi cần độ trễ thiết lập bằng 0 (không bắt tay), không duy trì trạng thái kết nối, header gọn (`8 B`) và chủ động kiểm soát tốc độ gửi (như DNS, DHCP, SNMP, TFTP, VoIP, HTTP/3 trên QUIC).', isCorrect: true },
        { label: 'D', text: 'Khi UDP phát hiện sai Checksum ở máy nhận, bản thân giao thức UDP sẽ gửi gói `NAK` yêu cầu bên gửi truyền lại gói bị hỏng.', isCorrect: false },
      ],
      thinkingSteps: ['Quét 2 bẫy tinh tế về UDP Checksum: (1) toàn bit `1` vẫn có thể bỏ sót lỗi nếu 2 bit lật ngược chiều cùng cột triệt tiêu nhau (loại B); (2) UDP không có truyền lại/NAK (loại D).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** UDP Header cố định 8 B (`Length = 8 + Payload = 248 B`) và 4 lý do ứng dụng chọn UDP đều chuẩn xác.',
            '**B — SAI:** Checksum 1-bù có thể bỏ sót lỗi nhiều bit triệt tiêu nhau ở cùng vị trí cột bit (ví dụ `0→1` ở từ 1 và `1→0` ở từ 2).',
            '**D — SAI:** UDP là dịch vụ *best-effort*, không có `ACK/NAK` hay truyền lại ở tầng Giao vận (nếu cần tin cậy, tầng Application tự cài đặt như QUIC).',
          ],
        },
      ],
      pitfalls: ['Đánh đồng "không phát hiện lỗi" bằng Checksum với "chắc chắn 100% không lỗi bit", hoặc quên cộng 8 byte header vào trường `Length`.'],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q53',
      number: 53,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về chuỗi tiến hóa các giao thức truyền tin cậy **`rdt1.0 → rdt2.0 → rdt2.1 → rdt2.2 → rdt3.0`**:',
      options: [
        { label: 'A', text: '`rdt2.0` bị lỗ hổng gây trùng lặp gói khi bản thân gói `ACK`/`NAK` bị lỗi bit; `rdt2.1` khắc phục lỗ hổng này bằng cách bổ sung **Sequence Number 1-bit (`0`/`1`)**.', isCorrect: true },
        { label: 'B', text: '`rdt2.2` loại bỏ hoàn toàn gói `NAK` (*NAK-free*): bên nhận gắn số thứ tự của gói đúng gần nhất vào `ACK`, và bên gửi coi **Duplicate ACK** tương đương với `NAK`.', isCorrect: true },
        { label: 'C', text: '`rdt3.0` (*Alternating-Bit Protocol*) bổ sung bộ định thời **Countdown Timer** để xử lý mất gói tin (data hoặc ACK) và hoạt động đúng cả khi xảy ra *premature timeout*, nhưng hiệu suất kênh truyền rất thấp.', isCorrect: true },
        { label: 'D', text: '`rdt3.0`' + String.raw` đã tích hợp sẵn kỹ thuật **Pipelining** với kích thước cửa sổ $N > 1$ nên đạt hiệu suất kênh truyền gần $100\%$ trên đường truyền tốc độ cao.`, isCorrect: false },
      ],
      thinkingSteps: [String.raw`Bẫy kinh điển ở D: ` + '`rdt3.0`' + String.raw` vẫn là giao thức **Stop-and-Wait** ($N = 1$), chưa hề có Pipelining (chính vì hiệu suất cực thấp của ` + '`rdt3.0`' + String.raw` mới dẫn tới GBN và SR!).`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Mô tả chính xác từng bước nâng cấp cốt lõi của `rdt2.0`, `rdt2.1`, `rdt2.2` và `rdt3.0`.',
            '**D — SAI:** `rdt3.0` là phiên bản **Stop-and-Wait** (chỉ gửi 1 gói rồi chờ ACK), không có Pipelining nên hiệu suất rất thấp trên mạng băng thông cao/RTT lớn.',
          ],
        },
      ],
      pitfalls: ['Nhầm `rdt3.0` đã có Pipelining hoặc nhầm `rdt2.1` đã có bộ định thời Timeout.'],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q54',
      number: 54,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Một kênh truyền có tốc độ $R = 100\ \text{Mbps}$, thời gian khứ hồi $\text{RTT} = 9.9\ \text{ms}$ và kích thước mỗi gói tin $L = 1250\ \text{B}$:`,
      options: [
        { label: 'A', text: String.raw`Hiệu suất sử dụng kênh của giao thức Stop-and-Wait (` + '`rdt3.0`' + String.raw`) bằng $0.125\%$.`, isCorrect: false },
        { label: 'B', text: String.raw`Thời gian truyền gói là $d_{\text{trans}} = L/R = 0.1\ \text{ms}$, do đó hiệu suất của Stop-and-Wait là $U_{\text{sender}} = \frac{0.1}{9.9 + 0.1} = 1\%$.`, isCorrect: true },
        { label: 'C', text: String.raw`Nếu áp dụng Pipelining với kích thước cửa sổ $N = 25$ gói, hiệu suất sử dụng kênh đạt tối đa $100\%$.`, isCorrect: false },
        { label: 'D', text: String.raw`Để hiệu suất sử dụng kênh của Pipelining đạt $100\%$, kích thước cửa sổ cần tối thiểu $N \ge 1 + \frac{\text{RTT}}{L/R} = 100$ gói.`, isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Đổi $L = 1250 \times 8 = 10\,000\ \text{bits} \implies d_{\text{trans}} = 10\,000 / 10^8 = 0.1\ \text{ms}$.`,
        String.raw`Tính $U_{\text{Stop-and-Wait}} = 0.1 / (9.9 + 0.1) = 0.01 = 1\%$; với $N = 25$ chỉ đạt $25\%$; để đạt $100\%$ cần $N \ge 1 + 9.9/0.1 = 100$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** $L/R = 10\,000 / 10^8 = 0.1\ \text{ms} \implies U = 0.1/10 = 1\%$; để đạt $100\%$ cần $N \ge 1 + 9.9/0.1 = 100$ gói.`,
            String.raw`**A — SAI:** Quên nhân $8$ đổi từ Byte sang bit (tính nhầm $L/R = 0.0125\ \text{ms}$).`,
            String.raw`**C — SAI:** Với $N = 25$, hiệu suất chỉ đạt $25 \times 1\% = 25\%$, chưa đạt $100\%$.`,
          ],
        },
      ],
      pitfalls: [String.raw`Bẫy quen thuộc ở A: quên nhân 8 cho $L = 1250\ \text{B}$ khi tính $L/R$.`],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q55',
      number: 55,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** So sánh cơ chế **Go-Back-N (GBN)**, **Selective Repeat (SR)** và nghịch lý **SR Dilemma** (với trường số thứ tự $k = 4\ \text{bits}$):`,
      options: [
        { label: 'A', text: 'Bên gửi GBN chỉ duy trì **1 timer duy nhất** (cho gói cũ nhất chưa ACK `base`); khi xảy ra timeout, GBN truyền lại **tất cả** các gói chưa được ACK từ `base` đến `nextseqnum - 1`.', isCorrect: true },
        { label: 'B', text: String.raw`Bên nhận GBN sử dụng một bộ đệm kích thước $N$ để lưu tạm các gói đến sai thứ tự và gửi Individual ACK cho từng gói đó.`, isCorrect: false },
        { label: 'C', text: 'Bên gửi SR dùng timer logic riêng cho từng gói chưa ACK và chỉ truyền lại đúng gói bị timeout; bên nhận SR vẫn **phải gửi lại ACK** cho các gói thuộc cửa sổ cũ `[rcv_base - N, rcv_base - 1]` để tránh kẹt `send_base`.', isCorrect: true },
        { label: 'D', text: String.raw`Với số thứ tự $4$ bit ($16$ số hiệu), nếu SR chọn cửa sổ đối xứng $N = 9 > 2^{4-1} = 8$ sẽ xảy ra **SR Dilemma** (bên nhận không phân biệt được ` + '`pkt 0`' + String.raw` mới với bản gửi lại của ` + '`pkt 0`' + String.raw` cũ khi mất toàn bộ ACK).`, isCorrect: true },
      ],
      thinkingSteps: [String.raw`Rà soát B: theo Slide 3-144, bên nhận GBN **KHÔNG có bộ đệm** (*no receiver buffering*), hủy mọi gói sai thứ tự và gửi Cumulative ACK $\implies$ loại B!`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** Mô tả chính xác cơ chế timer/retransmission của GBN, quy tắc re-ACK cửa sổ cũ ở SR Receiver và điều kiện gây SR Dilemma ($N = 9 > 8$ với $k = 4$).`,
            '**B — SAI:** Đệm gói sai thứ tự và gửi Individual ACK là đặc trưng của **Selective Repeat**, không phải Go-Back-N.',
          ],
        },
      ],
      pitfalls: ['Rất dễ quên quy tắc tinh tế ở SR Receiver: vẫn phải gửi lại ACK cho các gói nằm trong cửa sổ cũ `[rcv_base - N, rcv_base - 1]`.'],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề #04 · Ch.3',
    },

    // ----------------------- CHƯƠNG 3 (Câu 56–60 tiếp theo) -----------------------
    {
      id: 'mock-csc10008-e4-q56',
      number: 56,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **TCP Segment Header**, **MSS vs MTU** và ý nghĩa **6 cờ điều khiển**:',
      options: [
        { label: 'A', text: 'TCP Header có kích thước tối thiểu **`20 bytes`** (`Header Length = 5` từ 32-bit, không có Options) và tối đa **`60 bytes`** (`Header Length = 15`, trường Options dài tối đa `40 bytes`).', isCorrect: true },
        { label: 'B', text: '**MSS** (*Maximum Segment Size*) bao gồm cả `20 bytes` TCP Header và `20 bytes` IP Header, nên trên mạng Ethernet chuẩn `MTU = 1500 bytes` thì `MSS = 1500 bytes`.', isCorrect: false },
        { label: 'C', text: 'Trong 6 cờ TCP, cờ `RST` dùng để đóng kết nối một chiều êm ái theo quy trình 4 bước, còn cờ `FIN` dùng để ngắt khẩn cấp (reset) kết nối khi gặp lỗi.', isCorrect: false },
        { label: 'D', text: 'Trường **Checksum** 16-bit (bù 1) là bắt buộc trong TCP và kiểm tra tính toàn vẹn trên cả Pseudo-header IP, TCP Header lẫn toàn bộ phần dữ liệu (payload) của segment.', isCorrect: true },
      ],
      thinkingSteps: ['B sai vì **MSS chỉ tính phần payload tầng Ứng dụng** (`1500 - 20 - 20 = 1460 B` trên Ethernet!); C đảo ngược hai cờ `FIN` (đóng kết nối) và `RST` (ngắt/reset khẩn).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Độ dài TCP Header (`20–60 B`, đơn vị word 4-byte) và phạm vi bao phủ của TCP Checksum đều chính xác.',
            '**B — SAI:** **MSS** không bao gồm TCP/IP Header; với Ethernet `MTU = 1500 B`, `MSS = 1500 - 20 - 20 = 1460 B`.',
            '**C — SAI:** Đảo ngược cờ `FIN` (kết thúc truyền / đóng kết nối 4 bước) và `RST` (reset/ngắt kết nối bất thường).',
          ],
        },
      ],
      pitfalls: ['Nhầm `MSS` (payload tối đa của TCP segment) với `MTU` (kích thước tối đa cả khung IP trên liên kết).'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q57',
      number: 57,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **TCP Cumulative ACK**, **Fast Retransmit** và hành vi khi xảy ra **Timeout** (Slide Eng 3-145):',
      options: [
        { label: 'A', text: 'Khi xảy ra **Timeout**, bên gửi TCP truyền lại đồng loạt toàn bộ các segment chưa được ACK trong cửa sổ gửi giống hệt Go-Back-N.', isCorrect: false },
        { label: 'B', text: '**Fast Retransmit** được kích hoạt khi bên gửi nhận **3 Duplicate ACKs** (tức tổng cộng **4 ACK giống hệt nhau**: 1 ACK gốc + 3 ACK trùng lặp) cho cùng một số thứ tự, giúp truyền lại ngay segment bị mất trước khi hết timeout.', isCorrect: true },
        { label: 'C', text: 'Host A gửi 3 segment: S1 (`Seq=500, Len=30`), S2 (`Seq=530, Len=20`, **bị mất**), S3 (`Seq=550, Len=40`). Sau khi nhận S1 và S3, Host B đệm tạm S3 và gửi **Cumulative `Ack = 530`** (Duplicate ACK).', isCorrect: true },
        { label: 'D', text: 'Trong kịch bản ở phương án C, ngay khi bản gửi lại của S2 (`Seq=530, Len=20`) đến nơi nguyên vẹn, Host B ghép với S3 đã đệm và phản hồi **`Ack = 590`**.', isCorrect: true },
      ],
      thinkingSteps: ['Quét bẫy ở A: theo Slide Eng 3-145, khi **Timeout**, TCP **chỉ truyền lại duy nhất 1 segment** chưa được ACK có `Seq` nhỏ nhất (`SendBase`) và nhân đôi `TimeoutInterval`, KHÔNG truyền lại cả cửa sổ như GBN!'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Fast Retransmit cần 3 Duplicate ACKs (= 4 ACK giống nhau); Cumulative ACK giữ ở byte đầu bị thiếu (`530`) khi S2 mất, và nhảy vọt qua cả S2+S3 tới `550 + 40 = 590` khi S2 đến bù.',
            '**A — SAI:** Khác với GBN, khi Timeout, TCP chỉ truyền lại **1 segment duy nhất** có `Seq` nhỏ nhất chưa ACK (`SendBase`).',
          ],
        },
      ],
      pitfalls: ['Nhầm TCP Timeout gửi lại cả cửa sổ như GBN, hoặc đếm nhầm "3 Duplicate ACKs" thành chỉ 3 gói ACK tất cả.'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q58',
      number: 58,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về ước lượng **TCP RTT (` + '`EstimatedRTT, DevRTT, TimeoutInterval`' + String.raw`)** với $\alpha = 0.125$, $\beta = 0.25$ và cơ chế **Kiểm soát luồng (Flow Control)**:`,
      options: [
        { label: 'A', text: String.raw`Nếu $\text{EstimatedRTT} = 80\ \text{ms}$, $\text{DevRTT} = 12\ \text{ms}$ và đo được $\text{SampleRTT} = 120\ \text{ms}$, giá trị cập nhật mới là $\text{EstimatedRTT} = 85\ \text{ms}$, $\text{DevRTT} = 17.75\ \text{ms}$ và $\text{TimeoutInterval} = 156\ \text{ms}$.`, isCorrect: true },
        { label: 'B', text: 'TCP luôn đo `SampleRTT` cho cả những segment phải truyền lại (retransmitted segments) để phản ánh sát nhất tình trạng mạng.', isCorrect: false },
        { label: 'C', text: 'Khi bên nhận quảng bá `rwnd = 0` (bộ đệm nhận đầy), bên gửi TCP vẫn định kỳ gửi các **segment thăm dò `1 byte`** (*Zero-Window Probe*) để tránh rơi vào trạng thái treo bế tắc (*deadlock*).', isCorrect: true },
        { label: 'D', text: String.raw`Giá trị ` + '`rwnd`' + String.raw` được tính bởi bên gửi bằng công thức $\text{rwnd} = \text{LastByteRcvd} - \text{LastByteRead}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính EWMA: $\text{Est}_{\text{new}} = 0.875(80) + 0.125(120) = 85$; $\text{Dev}_{\text{new}} = 0.75(12) + 0.25|120-85| = 9 + 8.75 = 17.75$; $\text{Timeout} = 85 + 4(17.75) = 156\ \text{ms}$.`,
        'B sai theo thuật toán Karn (không đo `SampleRTT` trên gói truyền lại); D sai công thức `rwnd` (đó là phần đang chiếm chỗ, chưa lấy `RcvBuffer` trừ đi, và `rwnd` do **bên nhận** tính và gửi về!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            String.raw`**A, C — ĐÚNG:** Phép tính EWMA cho kết quả chính xác $(85,\ 17.75,\ 156)\ \text{ms}$, và cơ chế Zero-Window Probe 1 byte giúp thoát deadlock khi ` + '`rwnd = 0`' + String.raw`.`,
            '**B — SAI:** Theo quy tắc Karn, TCP **không** lấy `SampleRTT` cho các segment phải truyền lại vì không biết ACK ứng với bản gốc hay bản truyền lại.',
            String.raw`**D — SAI:** ` + '`rwnd`' + String.raw` do **bên nhận** tính bằng phần trống còn lại: $\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead})$.`,
          ],
        },
      ],
      pitfalls: [String.raw`Rất hay nhầm phần dữ liệu đang chứa trong buffer ($\text{LastByteRcvd} - \text{LastByteRead}$) với phần trống còn lại ` + '`rwnd`.'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q59',
      number: 59,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Thiết lập kết nối (3-Way Handshake)**, tấn công **SYN Flood** và **Đóng kết nối 4 bước (4-Way Teardown)** trong TCP:',
      options: [
        { label: 'A', text: 'Trong bắt tay 3 bước, cờ `SYN` ở bước 1 và `SYN-ACK` ở bước 2 mỗi gói tiêu tốn `1` số thứ tự ảo, còn gói `ACK` thuần (không mang dữ liệu) ở bước 3 tiêu tốn `0` số thứ tự.', isCorrect: true },
        { label: 'B', text: 'Tấn công **SYN Flood** gửi hàng loạt gói `SYN` mà không gửi `ACK` bước 3 nhằm làm cạn tài nguyên hàng đợi bán mở (`SYN_RCVD`) của Server; cơ chế **SYN Cookies** phòng chống bằng cách chưa cấp phát trạng thái ở bước 2.', isCorrect: true },
        { label: 'C', text: 'Ngay khi Client gửi `FIN` và nhận `ACK` từ Server (Client sang `FIN_WAIT_2`, Server sang `CLOSE_WAIT`), Server lập tức bị cấm gửi mọi dữ liệu còn lại về phía Client.', isCorrect: false },
        { label: 'D', text: String.raw`Sau khi nhận ` + '`FIN`' + String.raw` từ Server và gửi gói ` + '`ACK`' + String.raw` cuối cùng, Client chuyển vào trạng thái **` + '`TIME_WAIT`' + String.raw`** (chờ $2 \times \text{MSL}$, ví dụ $30\ \text{s}$ trên slide) để kịp gửi lại ` + '`ACK`' + String.raw` nếu bị mất và đợi các gói cũ hết hạn.`, isCorrect: true },
      ],
      thinkingSteps: ['Vì TCP là **song công toàn phần (full-duplex)**, khi Client đóng chiều gửi (`FIN_WAIT_2`), Server ở trạng thái **`CLOSE_WAIT`** vẫn hoàn toàn có thể gửi tiếp dữ liệu còn lại cho Client (loại C!).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn Slides 3-146, 3-147 và Slide VN 60 (quy tắc tiêu tốn Seq của `SYN`/`ACK`, tấn công SYN Flood & SYN Cookies, vai trò trạng thái `TIME_WAIT`).',
            '**C — SAI:** Trong trạng thái `CLOSE_WAIT`, chiều gửi từ Server sang Client vẫn còn mở nên Server vẫn tiếp tục gửi nốt dữ liệu trước khi gọi `close()` phát `FIN`.',
          ],
        },
      ],
      pitfalls: ['Nhầm rằng sau 2 bước đầu (`FIN → ACK`) là cả hai chiều TCP đã đóng hoàn toàn (quên tính full-duplex ở trạng thái `CLOSE_WAIT`).'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q60',
      number: 60,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Kiểm soát tắc nghẽn TCP (Slow Start, AIMD, Tahoe vs Reno)**, **Thông lượng TCP**, **TCP Fairness** và **QUIC (HTTP/3)**:',
      options: [
        { label: 'A', text: 'Trong pha **Slow Start** (`cwnd < ssthresh`), `cwnd` tăng tuyến tính `+1 MSS` mỗi RTT; còn trong pha **Congestion Avoidance** (`cwnd >= ssthresh`), `cwnd` tăng gấp đôi mỗi RTT.', isCorrect: false },
        { label: 'B', text: 'Khi xảy ra **3 Duplicate ACKs** lúc `cwnd = 16 MSS`, **TCP Reno** đặt `ssthresh = 8 MSS` và giảm cửa sổ về một nửa (`cwnd = 8 MSS` sau Fast Recovery vào Congestion Avoidance), còn **TCP Tahoe** luôn đặt `cwnd = 1 MSS` quay về Slow Start.', isCorrect: true },
        { label: 'C', text: String.raw`Một phiên TCP ổn định có cửa sổ cực đại $W = 20\ \text{MSS}$ ($\text{MSS} = 1500\ \text{B}$) và $\text{RTT} = 25\ \text{ms}$ đạt thông lượng trung bình $0.75\frac{W}{\text{RTT}} = 900\,000\ \text{B/s} = 7.2\ \text{Mbps}$; giao thức **QUIC** chạy ở tầng Application trên **UDP** với bắt tay **1 RTT** và đa luồng không bị HOL blocking.`, isCorrect: true },
        { label: 'D', text: 'Theo tính công bằng TCP (TCP Fairness), nếu ứng dụng X mở `4` kết nối TCP song song cạnh tranh cùng `1` kết nối TCP của ứng dụng Y trên cùng một liên kết cổ chai (cùng RTT), mỗi ứng dụng vẫn nhận đúng `50%` băng thông.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Quét bẫy ở A (đảo tốc độ tăng giữa Slow Start = **nhân đôi / hàm mũ** và Congestion Avoidance = **cộng 1 / tuyến tính**!) và D (AIMD chia đều theo **từng kết nối TCP**, nên 4 kết nối chiếm $4/5 = 80\%$!).`,
        String.raw`Kiểm tra số học C: $W = 30\,000\ \text{B}$, $0.75 \times 30\,000 / 0.025 = 900\,000\ \text{B/s} \times 8 = 7.2\ \text{Mbps}$ (chính xác!).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            String.raw`**B, C — ĐÚNG:** Phản ứng 3 Duplicate ACKs giữa Reno và Tahoe chuẩn xác; thông lượng trung bình $0.75 \times \frac{30\,000}{0.025} \times 8 = 7.2\ \text{Mbps}$ và 3 đặc trưng của QUIC đều đúng.`,
            '**A — SAI:** Đảo ngược quy luật tăng: **Slow Start** tăng theo hàm mũ (`×2` mỗi RTT), còn **Congestion Avoidance (AIMD)** tăng tuyến tính (`+1 MSS` mỗi RTT).',
            '**D — SAI:** TCP Fairness chia đều theo **số kết nối TCP**, không theo ứng dụng — mở `4` kết nối TCP song song chống `1` kết nối sẽ chiếm tới `80%` băng thông.',
          ],
        },
      ],
      pitfalls: ['Bẫy tên gọi "Slow Start": tên là *khởi động chậm* (vì bắt đầu từ `1 MSS`) nhưng tốc độ tăng lại là **hàm mũ (gấp đôi mỗi RTT)**!'],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề #04 · Ch.3',
    },

    // ----------------------- CHƯƠNG 4 (Câu 61–70 · 10 câu) -----------------------
    {
      id: 'mock-csc10008-e4-q61',
      number: 61,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc và chức năng các trường trong **IPv4 Datagram Header** (`NetworkLayerEng.pdf` p.17–19):',
      options: [
        { label: 'A', text: 'Trường `IHL` (4 bit) đo độ dài IPv4 Header theo đơn vị **từ 32-bit (4 bytes)** (`IHL = 5` tương ứng `20 B`, tối đa `IHL = 15` là `60 B`); trường `Padding` chèn thêm bit `0` khi `Options` chưa đủ bội số của 32 bit.', isCorrect: true },
        { label: 'B', text: 'Mỗi Router đi qua đều **giảm trường `TTL` đi `1`** (nếu `TTL = 0` trước khi tới đích thì hủy gói và gửi ICMP Time Exceeded để chống vòng lặp vô tận) và bắt buộc **tính lại `Header Checksum`**.', isCorrect: true },
        { label: 'C', text: 'Trường `Header Checksum` (16 bit) của IPv4 kiểm tra lỗi cho cả phần IPv4 Header lẫn toàn bộ phần dữ liệu (Payload) của tầng Transport bên trong.', isCorrect: false },
        { label: 'D', text: 'Trường `Protocol` (8 bit) chỉ định giao thức tầng trên nhận payload tại đích, với các mã chuẩn gồm `1` (ICMP), `6` (TCP) và `17` (UDP).', isCorrect: true },
      ],
      thinkingSteps: ['Quét bẫy ở C: `Header Checksum` của IPv4 **CHỈ kiểm tra phần IPv4 Header**, không bao phủ Payload (việc kiểm tra Payload do TCP/UDP Checksum đảm nhiệm!).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác vai trò `IHL`, `Padding`, `TTL` (giảm 1 mỗi hop & tính lại checksum) và mã `Protocol` (`1, 6, 17`).',
            '**C — SAI:** IPv4 `Header Checksum` chỉ kiểm tra phần IPv4 Header để giảm tải CPU cho Router khi phải tính lại ở mỗi chặng.',
          ],
        },
      ],
      pitfalls: ['Hay nhầm phạm vi của IPv4 `Header Checksum` (chỉ Header) với TCP/UDP Checksum (Pseudo-Header + Header + Payload).'],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q62',
      number: 62,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy tắc **Phân mảnh (Fragmentation)** và **Lắp ghép (Reassembly)** trong IPv4:',
      options: [
        { label: 'A', text: String.raw`Vì trường ` + '`Fragment Offset`' + String.raw` (13 bit) đo theo đơn vị **` + '`8 bytes`' + String.raw`**, phần dữ liệu của mọi mảnh không phải mảnh cuối bắt buộc là bội số của $8$: $P_{\max} = \left\lfloor \frac{\text{MTU} - H}{8} \right\rfloor \times 8$.`, isCorrect: true },
        { label: 'B', text: 'Các Router trung gian sẽ lập tức lắp ghép (reassemble) các mảnh IPv4 lại thành gói lớn ngay khi gói đi vào một liên kết kế tiếp có MTU đủ lớn.', isCorrect: false },
        { label: 'C', text: 'Các mảnh của cùng một gói IP gốc mang chung trường `Identification`; một mảnh có `MF = 0` và `Fragment Offset > 0` chắc chắn là **mảnh cuối cùng**; nếu cờ `DF = 1` mà gói lớn hơn MTU thì Router hủy gói và gửi ICMP `Type 3 Code 4`.', isCorrect: true },
        { label: 'D', text: 'Một gói IPv4 mang cờ `MF = 1` và `Fragment Offset = 0` là gói tin nguyên vẹn chưa từng bị phân mảnh.', isCorrect: false },
      ],
      thinkingSteps: ['Quét 2 bẫy kinh điển: (1) Lắp ghép (Reassembly) **CHỈ diễn ra tại máy đích cuối cùng**, KHÔNG bao giờ tại Router trung gian (loại B); (2) `MF = 1, Offset = 0` là **mảnh đầu tiên** của gói bị phân mảnh, còn gói chưa phân mảnh phải có `MF = 0, Offset = 0` (loại D).'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Quy tắc đơn vị 8 bytes cho `Fragment Offset`, chung `Identification`, nhận diện mảnh cuối (`MF = 0, Offset > 0`) và xử lý cờ `DF = 1`.',
            '**B — SAI:** Các mảnh có thể đi nhiều tuyến khác nhau, nên IPv4 chỉ thực hiện lắp ghép duy nhất tại **Destination Host**.',
            '**D — SAI:** `MF = 1` báo hiệu **còn mảnh phía sau**, nên `(MF = 1, Offset = 0)` là **mảnh đầu tiên** của một datagram bị phân mảnh.',
          ],
        },
      ],
      pitfalls: ['Nhớ 3 tổ hợp `(MF, Offset)`: `(0, 0)` = không phân mảnh; `(1, 0)` = mảnh đầu; `(1, >0)` = mảnh giữa; `(0, >0)` = mảnh cuối.'],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q63',
      number: 63,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích sâu các bẫy tính toán khi một **IPv4 Datagram dài `2500 bytes`** (Header chuẩn `20 bytes`) đi qua liên kết có **`MTU = 1000 bytes`**:',
      options: [
        { label: 'A', text: 'Vì `MTU - 20 = 980 bytes`, nên hai mảnh đầu tiên mỗi mảnh mang đúng `980 bytes` payload với `Total Length = 1000 bytes`.', isCorrect: false },
        { label: 'B', text: 'Mảnh thứ 2 trong 3 mảnh sinh ra mang thông số: `Data = 976 bytes`, `Total Length = 996 bytes`, `MF = 1` và `Fragment Offset = 122`.', isCorrect: true },
        { label: 'C', text: 'Tổng giá trị trường `Total Length` của cả 3 mảnh cộng lại luôn bằng đúng `2500 bytes` (bằng chiều dài gói gốc ban đầu).', isCorrect: false },
        { label: 'D', text: 'Tổng `Total Length` của 3 mảnh bằng `2540 bytes` (tăng thêm `40 bytes` do phát sinh thêm 2 IP Header mới), và nếu chỉ cần mất 1 mảnh bất kỳ thì máy đích sẽ hủy toàn bộ datagram gốc.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Bẫy A: ` + '`980`' + String.raw` không chia hết cho ` + '`8`' + String.raw` (` + '`980 / 8 = 122.5`' + String.raw`), nên phải làm tròn xuống **` + '`976 bytes`' + String.raw`** (` + '`Total Length = 996 B`' + String.raw`, ` + '`Offset`' + String.raw` mảnh 2 $= 976/8 = 122$).`,
        String.raw`Bẫy C: chia thành $k = 3$ mảnh làm phát sinh thêm $(k - 1) \times 20 = 40\ \text{B}$ Header mới, nên tổng ` + '`Total Length`' + String.raw` là $996 + 996 + 548 = 2540\ \text{B}$, không phải $2500\ \text{B}$!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** Với $P_{\max} = \lfloor 980/8 \rfloor \times 8 = 976\text{ B}$, mảnh 2 có ` + '`(Data=976, TotalLen=996, MF=1, Offset=122)`' + String.raw`. Tổng ` + '`Total Length`' + String.raw` $= 996 + 996 + 548 = 2540 = 2500 + 2 \times 20\text{ B}$; mất 1 mảnh làm thất bại lắp ghép toàn datagram.`,
            '**A — SAI:** `980` không chia hết cho 8 nên vi phạm đơn vị 8 bytes của `Fragment Offset`.',
            '**C — SAI:** Quên phần overhead của `2` IP Header mới sinh thêm (`+40 B`).',
          ],
        },
      ],
      pitfalls: [String.raw`Kiểm tra nhanh bất biến: tổng ` + '`Total Length`' + String.raw` của $k$ mảnh luôn bằng $L_{\text{orig}} + (k - 1) \times H$.`],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q64',
      number: 64,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt ranh giới **IPv4 Classful (A/B/C/D/E)**, **Private IP (RFC 1918)**, **Loopback**, **Multicast** và **APIPA**:',
      options: [
        { label: 'A', text: 'Các bit nhận dạng đầu tiên của 5 lớp IPv4 là: Lớp A (`0`, octet 1 từ `1–126`), Lớp B (`10`, `128–191`), Lớp C (`110`, `192–223`), Lớp D (`1110`, `224–239` — Multicast), Lớp E (`1111`, `240–255` — Dự phòng).', isCorrect: true },
        { label: 'B', text: 'Cả hai địa chỉ `172.15.20.1` và `172.32.0.1` đều nằm trong dải Private IP Lớp B theo RFC 1918.', isCorrect: false },
        { label: 'C', text: '`127.0.0.0/8` là dải **Loopback** kiểm tra ngăn xếp TCP/IP cục bộ; `169.254.0.0/16` là dải **APIPA** tự cấp khi lỗi DHCP; `255.255.255.255` là địa chỉ **Limited Broadcast**.', isCorrect: true },
        { label: 'D', text: 'Các địa chỉ thuộc 3 dải Private IP (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) không được định tuyến trực tiếp trên Internet công cộng và cần NAT để ra Internet.', isCorrect: true },
      ],
      thinkingSteps: [String.raw`Kiểm tra biên ranh giới ở B: Private Lớp B (` + '`172.16.0.0/12`' + String.raw`) chỉ gồm ` + '`172.16.x.x`' + String.raw` đến ` + '`172.31.x.x`' + String.raw` $\implies$ cả ` + '`172.15.20.1`' + String.raw` lẫn ` + '`172.32.0.1`' + String.raw` đều là **Public IP**!`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp hoàn toàn bảng phân lớp Classful và các dải địa chỉ đặc biệt (`IPaddress.pdf` & `IPSubnet.pdf`).',
            '**B — SAI:** Cả `172.15.20.1` (nhỏ hơn `172.16`) và `172.32.0.1` (lớn hơn `172.31`) đều nằm **ngoài** dải `172.16.0.0/12`, là Public IP.',
          ],
        },
      ],
      pitfalls: ['Cặp số biên cực hay gài bẫy: `172.15` (Public), `172.16–172.31` (Private), `172.32` (Public), `192.169` (Public).'],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q65',
      number: 65,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Kiểm tra **Subnet Mask hợp lệ**, **Network ID**, **Broadcast** và điều kiện **2 IP cùng Subnet** trên dải **`172.20.0.0/16`**:',
      options: [
        { label: 'A', text: '`255.255.220.0` là một Subnet Mask hợp lệ trong mạng IPv4 CIDR.', isCorrect: false },
        { label: 'B', text: 'Hai địa chỉ `172.20.29.15/21` và `172.20.31.250/21` thuộc **CÙNG một subnet** có Network ID `172.20.24.0/21`, Broadcast `172.20.31.255` và `2046` địa chỉ host khả dụng.', isCorrect: true },
        { label: 'C', text: 'Địa chỉ `172.20.32.1/21` nằm **khác subnet** với `172.20.29.15/21` (thuộc `172.20.32.0/21`), nên hai máy này phải đi qua Router mới liên lạc được với nhau.', isCorrect: true },
        { label: 'D', text: 'Địa chỉ đường mạng (Network ID) của `172.20.29.15/21` là `172.20.24.15/21`.', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Quét A: các octet Subnet Mask hợp lệ chỉ gồm ` + '`0, 128, 192, 224, 240, 248, 252, 254, 255`' + String.raw` (` + '`220 = 11011100`' + String.raw` có bit ` + '`0`' + String.raw` xen giữa các bit ` + '`1`' + String.raw` $\implies$ bất hợp lệ!).`,
        String.raw`Với ` + '`/21`' + String.raw` (` + '`255.255.248.0`' + String.raw`), bước nhảy ở octet 3 là $256 - 248 = 8$: bội của 8 là ` + '`0, 8, 16, 24, 32...`' + String.raw` $\implies$ ` + '`29`' + String.raw` và ` + '`31`' + String.raw` cùng khối ` + '`[24..31]`' + String.raw` (` + '`172.20.24.0/21`' + String.raw`), còn ` + '`32`' + String.raw` sang khối mới; D quên đưa octet 4 về ` + '`0`' + String.raw`!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            String.raw`**B, C — ĐÚNG:** Mask ` + '`/21`' + String.raw` có bước nhảy $8$ ở octet 3 (` + '`24..31`' + String.raw` và ` + '`32..39`' + String.raw`), số host khả dụng $2^{32-21}-2 = 2046$. Do đó ` + '`.29.15`' + String.raw` và ` + '`.31.250`' + String.raw` cùng subnet ` + '`172.20.24.0/21`' + String.raw`, còn ` + '`.32.1`' + String.raw` thuộc subnet kế tiếp ` + '`172.20.32.0/21`' + String.raw`.`,
            '**A — SAI:** `220` (`11011100`) không gồm các bit `1` liên tiếp từ trái sang phải nên không thể là octet của Subnet Mask.',
            '**D — SAI:** Mọi bit phần host ở Network ID bắt buộc bằng `0` (phải là `172.20.24.0/21`, không giữ lại `.15` — giống bẫy typo Slide 31 `IPSubnet.pdf`!).',
          ],
        },
      ],
      pitfalls: ['Luôn đưa tất cả các octet đứng sau octet bị chia về `.0` khi viết Network ID.'],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q66',
      number: 66,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy tắc **VLSM**, chia subnet theo số host trên **`192.168.128.0/25`** và các prefix đặc biệt **`/30, /31, /32`**:',
      options: [
        { label: 'A', text: 'Khi chia **VLSM**, bắt buộc phải sắp xếp các mạng con theo thứ tự **số lượng host giảm dần (lớn chia trước)** để mỗi Network ID luôn chia hết cho Block Size của nó và không bị chồng lấn.', isCorrect: true },
        { label: 'B', text: String.raw`Chia đều mạng ` + '`192.168.128.0/25`' + String.raw` sao cho mỗi mạng con chứa ít nhất $20$ host khả dụng cần $h = 5$ ($2^5 - 2 = 30 \ge 20$), tạo ra $4$ mạng con ` + '`/27` (`255.255.255.224`): `.0`, `.32`, `.64`, `.96`.', isCorrect: true },
        { label: 'C', text: 'Trong mạng `192.168.128.0/25`, sau khi cấp 1 subnet `/27` (`.0–.31`), ta có thể gán ngay địa chỉ `192.168.128.32/26` cho subnet kế tiếp mà không bị chồng lấn.', isCorrect: false },
        { label: 'D', text: 'Prefix `/30` (`255.255.255.252`) có đúng `2` host khả dụng (dùng cho liên kết Point-to-Point giữa 2 Router); `/32` định danh `1` host duy nhất (*host route*); `/31` hỗ trợ liên kết 2 host theo RFC 3021.', isCorrect: true },
      ],
      thinkingSteps: [String.raw`Quét bẫy căn lề VLSM ở C: khối ` + '`/26`' + String.raw` có Block Size $= 64$, nhưng ` + '`.32`' + String.raw` **không chia hết cho 64** (` + '`192.168.128.32/26`' + String.raw` thực chất nằm trong khối ` + '`.0–.63`' + String.raw`, chồng lấn ngay lên subnet ` + '`.0/27`' + String.raw`!).`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Quy tắc VLSM giảm dần, chia `192.168.128.0/25` thành 4 mạng `/27` (`30` host/mạng) và ý nghĩa các prefix `/30`, `/31`, `/32` đều chuẩn xác.',
            '**C — SAI:** Địa chỉ mạng của khối `/26` (block 64) bắt buộc là bội của 64 (`.0` hoặc `.64`), không thể bắt đầu ở `.32` — đây là hậu quả của việc vi phạm quy tắc "lớn chia trước" trong VLSM.',
          ],
        },
      ],
      pitfalls: [String.raw`Mọi Network ID của khối có Block Size $B$ bắt buộc chia hết cho $B$ — đây là cách phát hiện nhanh nhất các phương án VLSM sai.`],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q67',
      number: 67,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Áp dụng chuẩn rút gọn và mở rộng địa chỉ **IPv6 theo RFC 5952** (`IPaddress.pdf`):',
      options: [
        { label: 'A', text: 'Địa chỉ đầy đủ `2001:0db8:0000:0000:0000:ff00:0042:8329` rút gọn chuẩn thành **`2001:db8::ff00:42:8329`**; ngược lại, khi mở rộng `2001:db8::ff00:42:8329`, dấu `::` bù đúng `3` nhóm `0000` (để đủ `8` nhóm 16-bit) và giữ nguyên hai số `0` cuối của `ff00`.', isCorrect: true },
        { label: 'B', text: 'Địa chỉ `fd00:0000:0000:0001:0000:0000:0000:0000` rút gọn chuẩn theo RFC 5952 thành `fd::1::` (dùng hai dấu `::` và xóa cả hai số `0` cuối của `fd00`).', isCorrect: false },
        { label: 'C', text: 'Theo RFC 5952, khi địa chỉ IPv6 có **hai chuỗi `0000` dài bằng nhau** như `2001:0db8:0000:0000:00ab:0000:0000:0001`, bắt buộc phải rút chuỗi nằm **bên phải** bằng `::` thành `2001:db8:0:0:ab::1`.', isCorrect: false },
        { label: 'D', text: 'Địa chỉ `fd00:0000:0000:0001:0000:0000:0000:0000` rút gọn chuẩn RFC 5952 thành **`fd00:0:0:1::`** (rút chuỗi `4` nhóm `0000` dài nhất); còn khi hòa độ dài hai chuỗi `0000` (`2001:0db8:0000:0000:00ab:0000:0000:0001`), RFC 5952 rút **chuỗi bên trái trước** thành **`2001:db8::ab:0:0:1`**.', isCorrect: true },
      ],
      thinkingSteps: [
        'Kiểm tra từng quy tắc RFC 5952: (1) chỉ bỏ số `0` đứng đầu mỗi nhóm (`fd00` và `ff00` giữ nguyên `0` cuối); (2) dùng `::` tối đa `1` lần cho chuỗi `0000` dài nhất (`4` nhóm > `2` nhóm ở `fd00:0:0:1::`); (3) hòa độ dài thì rút **chuỗi bên trái trước**!',
        'Kiểm chứng mở rộng: `2001:db8::ff00:42:8329` có `5` nhóm tường minh → chèn `8 - 5 = 3` nhóm `0000` khớp chính xác `2001:0db8:0000:0000:0000:ff00:0042:8329`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp chuẩn RFC 5952 — `2001:0db8:0000:0000:0000:ff00:0042:8329` ↔ `2001:db8::ff00:42:8329`; `fd00:0000:0000:0001:0000:0000:0000:0000` → `fd00:0:0:1::` (chọn chuỗi 4 nhóm `0000`); và hòa độ dài 2 chuỗi `0000` rút chuỗi **bên trái trước** (`2001:db8::ab:0:0:1`).',
            '**B — SAI:** Sai kép — vi phạm quy tắc dùng `::` tối đa `1` lần và xóa sai hai số `0` đứng cuối trong `fd00`.',
            '**C — SAI:** Theo RFC 5952 mục 4.2.3, khi hai chuỗi `0000` có độ dài bằng nhau, phải nén chuỗi **bên trái trước** (`2001:db8::ab:0:0:1`), không phải chuỗi bên phải.',
          ],
        },
      ],
      pitfalls: ['Nhớ 3 quy tắc RFC 5952: chỉ bỏ `0` đầu nhóm; chọn chuỗi `0000` dài nhất; nếu hòa độ dài thì nén **chuỗi bên trái trước**.'],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q68',
      number: 68,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế **NAT / NAPT**, **Port Forwarding** và phân biệt với **Firewall / Proxy**:',
      options: [
        { label: 'A', text: 'Trên chiều đi ra (LAN → WAN), NAT Router thay cặp `(Src IP, Src Port)` nội bộ bằng `(WAN IP, Mapped Port)` và lưu vào NAT Translation Table; trên chiều đi về (WAN → LAN), NAT chỉ đổi ngược cặp `(Dst IP, Dst Port)` về máy LAN và giữ nguyên địa chỉ Source của Server bên ngoài.', isCorrect: true },
        { label: 'B', text: '**Port Forwarding NAT** cấu hình ánh xạ tĩnh một cổng WAN cố định vào `(LAN IP, Port)` để các máy khách ngoài Internet có thể chủ động kết nối tới máy chủ nằm sau NAT.', isCorrect: true },
        { label: 'C', text: 'NAT gây tranh cãi về mặt kiến trúc mạng vì một Router vốn thuộc tầng 3 lại can thiệp sửa số hiệu Port ở tầng 4, vi phạm nguyên lý **End-to-End** và gây trở ngại cho các ứng dụng P2P.', isCorrect: true },
        { label: 'D', text: 'NAT có thể thay thế hoàn toàn cả Application Firewall lẫn Web Proxy vì NAT tự động lưu cache các trang Web và lọc mã độc ở tầng Ứng dụng.', isCorrect: false },
      ],
      thinkingSteps: ['A, B, C khớp chính xác `NetworkLayer.pdf` p.33–35 và `NetworkLayerEng.pdf` p.24, 28; D gán sai chức năng Web Cache (Proxy) và lọc L7 (Application Firewall) cho NAT.'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Quy tắc đổi Source chiều ra / Destination chiều về của NAT, mục đích Port Forwarding và tranh cãi vi phạm End-to-End hoàn toàn chính xác.',
            '**D — SAI:** NAT chỉ chuyển đổi địa chỉ IP/Port (Layer 3/4), không có khả năng lưu Web Cache như Proxy hay lọc nội dung ứng dụng như Application Firewall.',
          ],
        },
      ],
      pitfalls: ['Lưu ý ở chiều đi về (WAN → LAN), NAT **không** đổi `Src IP` của Web Server — chỉ đổi `Dst IP:Port` về máy LAN để khớp socket TCP của Client.'],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q69',
      number: 69,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **IPv6 đặc điểm cốt lõi**, **Base Header cố định `40 bytes`**, **IPsec**, **SLAAC** và 3 phiên bản **IPv4 / IPv5 / IPv6**:',
      options: [
        { label: 'A', text: 'IPv6 giữ lại trường **Header Checksum** `16 bit` trong Base Header để mỗi Router tính lại trên từng chặng, đồng thời cho phép các Router trung gian tự phân mảnh gói IPv6 khi gặp MTU nhỏ.', isCorrect: false },
        { label: 'B', text: 'IPv6 Base Header cố định **`40 bytes`** gồm: `Version` (`4 bit`), `Traffic Class` (`8 bit`), **`Flow Label` (`20 bit`)**, `Payload Length` (`16 bit`), **`Next Header` (`8 bit`)**, **`Hop Limit` (`8 bit` — thay `TTL`)**, cùng `Source Address` và `Destination Address` (mỗi trường `128 bit`); đã lược bỏ **Header Checksum** và **không phân mảnh tại Router**.', isCorrect: true },
        { label: 'C', text: 'Trong 3 phiên bản **IPv4 / IPv5 / IPv6**, **IPv5** từng là chuẩn mạng thương mại phổ biến toàn cầu trước IPv6; và IPv6 vẫn giữ nguyên địa chỉ **Broadcast** để chạy ARP tìm MAC.', isCorrect: false },
        { label: 'D', text: 'Trong 3 phiên bản **IPv4 / IPv5 / IPv6**, **IPv5** là giao thức thử nghiệm truyền dòng đa phương tiện (ST) nên chuẩn kế nhiệm IPv4 mang tên **IPv6**; IPv6 loại bỏ hoàn toàn **Broadcast** (thay bằng **Multicast / Anycast**), hỗ trợ tự cấu hình địa chỉ phi trạng thái **SLAAC** và tích hợp khung bảo mật **IPsec** ở tầng Mạng.', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Cộng số bit IPv6 Base Header: $4 + 8 + 20 + 16 + 8 + 8 + 128 + 128 = 320\ \text{bits} = 40\ \text{bytes}$; IPv6 bỏ hẳn **Header Checksum**, bỏ **Router fragmentation** (loại A) và bỏ **Broadcast** (loại C).`,
        'Nhớ lý do nhảy từ IPv4 lên IPv6: **IPv5** là giao thức thử nghiệm dòng đa phương tiện (*Internet Stream Protocol*), không phát hành thay thế IPv4; IPv6 tích hợp **IPsec** và **SLAAC**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** Cấu trúc IPv6 Base Header cố định $40\ \text{bytes}$ (` + '`Flow Label 20b`, `Next Header 8b`, `Hop Limit 8b`' + String.raw`, bỏ Checksum & bỏ phân mảnh tại Router), lịch sử 3 phiên bản ` + '`IPv4/IPv5/IPv6`' + String.raw`, bỏ Broadcast (dùng Multicast/Anycast), **SLAAC** và **IPsec** đều chính xác.`,
            '**A — SAI:** IPv6 đã bỏ **Header Checksum** và cấm **Router trung gian phân mảnh** (chỉ máy nguồn mới phân mảnh trước khi gửi) để tăng tốc chuyển tiếp.',
            '**C — SAI:** IPv5 chỉ là giao thức thử nghiệm (ST), và IPv6 đã loại bỏ hoàn toàn Broadcast.',
          ],
        },
      ],
      pitfalls: ['Đừng nhầm trường `TTL` (IPv4) với `Hop Limit` (IPv6), hay nhầm IPv5 từng thay thế IPv4 trên Internet công cộng.'],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề #04 · Ch.4',
    },
    {
      id: 'mock-csc10008-e4-q70',
      number: 70,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về địa chỉ **IPv6 (128-bit)**, quy tắc rút gọn **`::`**, cấu trúc **Header 40 bytes** và kỹ thuật **Tunneling**:',
      options: [
        { label: 'A', text: 'Địa chỉ IPv6 gồm `8` nhóm `16-bit` hệ thập lục phân; trong rút gọn địa chỉ, chỉ được bỏ các số `0` đứng **đầu** mỗi nhóm (không bỏ số `0` cuối) và ký hiệu `::` chỉ được dùng **tối đa 1 lần** trong một địa chỉ.', isCorrect: true },
        { label: 'B', text: 'Chuỗi `fe80::1::a2` là một địa chỉ Link-Local IPv6 hợp lệ, và IPv6 dùng địa chỉ `255.255.255.255` để gửi gói Broadcast trong LAN.', isCorrect: false },
        { label: 'C', text: 'Các tiền tố địa chỉ IPv6 tiêu biểu gồm: Global Unicast (`2000::/3`), Link-Local (`fe80::/10`), Unique Local (`fc00::/7`), Multicast (`ff00::/8`) và Loopback (`::1`).', isCorrect: true },
        { label: 'D', text: 'IPv6 có Header cố định `40 bytes` (thay `TTL` bằng `Hop Limit`, bỏ `Header Checksum`, bỏ phân mảnh tại Router); khi đi qua vùng lõi chỉ hỗ trợ IPv4, gói IPv6 được đóng gói thành Payload bên trong gói IPv4 (**Tunneling**).', isCorrect: true },
      ],
      thinkingSteps: ['B sai kép: `fe80::1::a2` chứa tới **2 dấu `::`** (bất hợp lệ!) và IPv6 **không có Broadcast**!'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp toàn bộ nội dung IPv6 trong `IPaddress.pdf` và `NetworkLayer.pdf` p.35–39.',
            '**B — SAI:** Ký hiệu `::` chỉ được xuất hiện tối đa `1` lần (nên `fe80::1::a2` bất hợp lệ), và IPv6 thay Broadcast hoàn toàn bằng **Multicast**.',
          ],
        },
      ],
      pitfalls: ['Quét nhanh mọi đáp án IPv6 trong đề: cứ thấy **2 dấu `::`** hoặc thấy chữ **Broadcast trong IPv6** là loại ngay lập tức.'],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề #04 · Ch.4',
    },

    // ----------------------- CHƯƠNG 5 & TỔNG HỢP KTHP (Câu 71–80) -----------------------
    {
      id: 'mock-csc10008-e4-q71',
      number: 71,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp kiến trúc **DNS**: cổng **UDP `53` vs TCP `53`**, vai trò **ICANN**, phân cấp **Root → TLD → Authoritative → Local**, truy vấn **Recursive vs Iterative** và các bản ghi **`A / AAAA / CNAME / MX / NS / PTR`**:',
      options: [
        { label: 'A', text: 'DNS dùng **UDP cổng `53`** cho truy vấn tên miền thông thường (nhanh, nhẹ) và dùng **TCP cổng `53`** cho **Zone Transfer** giữa Primary NS với Secondary NS (hoặc phản hồi lớn); **ICANN** quản lý hệ thống tên miền gốc và điều phối các TLD toàn cầu.', isCorrect: true },
        { label: 'B', text: 'Hệ thống DNS phân cấp theo cây từ **Root DNS Server** (`13` máy chủ logic) → **TLD DNS Server** (`.com, .org, .edu, .vn`) → **Authoritative DNS Server**, kết hợp **Local DNS Server** (của ISP/tổ chức) tiếp nhận truy vấn ban đầu và lưu cache.', isCorrect: true },
        { label: 'C', text: 'Trong truy vấn **Iterative**, Root DNS Server tự mình liên hệ lần lượt TLD và Authoritative DNS để lấy IP cuối cùng trả cho Client; đồng thời bản ghi **`MX`** dùng để ánh xạ tên miền sang địa chỉ IPv6 `128-bit`.', isCorrect: false },
        { label: 'D', text: 'Trên Internet, chặng `Host → Local DNS` thường dùng **Recursive Query**, còn chặng `Local DNS → Root / TLD / Authoritative` dùng **Iterative Query**; 6 bản ghi cốt lõi gồm **`A`** (IPv4), **`AAAA`** (IPv6), **`CNAME`** (bí danh), **`MX`** (Mail Server), **`NS`** (Name Server) và **`PTR`** (phân giải ngược IP → tên miền).', isCorrect: true },
      ],
      thinkingSteps: [
        'Quét bẫy C: Root DNS tự đi hỏi hết tới kết quả cuối là **Recursive**, KHÔNG phải Iterative (Iterative chỉ trả lời địa chỉ NS kế tiếp!); và ánh xạ IPv6 là **`AAAA`**, còn **`MX`** là Mail Server!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 16–17 và `DNS.pdf` (UDP 53 query vs TCP 53 Zone Transfer, vai trò ICANN, phân cấp Root → TLD → Authoritative → Local, Recursive/Iterative và 6 bản ghi `A/AAAA/CNAME/MX/NS/PTR`).',
            '**C — SAI:** Sai kép — mô tả nhầm truy vấn **Recursive** thành **Iterative**, và nhầm bản ghi **`MX`** (Mail Exchange) với **`AAAA`** (IPv6).',
          ],
        },
      ],
      pitfalls: ['Đừng quên DNS dùng cả **TCP 53** (Zone Transfer) ngoài **UDP 53**, và phân biệt rành mạch `MX` (Mail Server) với `AAAA` (IPv6).'],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q72',
      number: 72,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh năng lực phát hiện/sửa lỗi giữa **1D Parity**, **2D Parity** và **CRC**:',
      options: [
        { label: 'A', text: String.raw`**1D Single-bit Parity** phát hiện được mọi lỗi có số bit bị đảo là **lẻ** ($1, 3, 5, \dots$), nhưng bỏ sót mọi lỗi có số bit bị đảo là chẵn và không sửa được lỗi.`, isCorrect: true },
        { label: 'B', text: '**2D Parity** vừa phát hiện vừa tự động **sửa được** mọi lỗi `2` bit và `3` bit nhờ xác định giao điểm hàng và cột.', isCorrect: false },
        { label: 'C', text: String.raw`**CRC** với chuỗi sinh $G$ dài $r + 1$ bit (bậc $r$) phát hiện được mọi lỗi cụm (burst error) có chiều dài $\le r$ bit (nhỏ hơn $r + 1$ bit); Ethernet chuẩn dùng **CRC-32** (` + '`4 bytes`' + String.raw`).`, isCorrect: true },
        { label: 'D', text: String.raw`Khi kiểm tra CRC tại **bên nhận**, tầng Liên kết cũng phải nối thêm $r$ bit ` + '`0`' + String.raw` vào đuôi khung nhận $T'$ rồi mới thực hiện phép chia modulo-2 cho $G$.`, isCorrect: false },
      ],
      thinkingSteps: [String.raw`Bẫy B: 2D Parity chỉ **sửa được lỗi 1 bit** (lỗi 2–3 bit chỉ phát hiện chứ không sửa được!). Bẫy D: chỉ **bên gửi** mới nối thêm $r$ số ` + '`0`' + String.raw` vào $D$; **bên nhận** chia thẳng khung $T'$ ($d + r$ bit) cho $G$!`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            String.raw`**A, C — ĐÚNG:** Chính xác khả năng phát hiện của 1D Parity (lỗi lẻ bit) và CRC bậc $r$ (lỗi cụm $\le r$ bit, Ethernet dùng CRC-32).`,
            '**B — SAI:** 2D Parity chỉ **sửa được lỗi 1 bit**; lỗi 2 bit và 3 bit chỉ phát hiện được chứ không định vị sửa được.',
            String.raw`**D — SAI:** Phía nhận chia trực tiếp toàn bộ khung $T'$ (đã chứa sẵn $r$ bit CRC) cho $G$, **không** thêm $r$ bit ` + '`0`' + String.raw` nữa.`,
          ],
        },
      ],
      pitfalls: [String.raw`Rất dễ sập bẫy thêm $r$ số ` + '`0`' + String.raw` ở cả phía nhận CRC — chỉ phía gửi mới dịch trái $D \cdot 2^r$.`],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q73',
      number: 73,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Mã Hamming** (`HammingCode.pdf`, đánh số vị trí `1..M` từ trái sang phải, quy ước **Even Parity**):',
      options: [
        { label: 'A', text: String.raw`Các bit kiểm tra nằm tại vị trí lũy thừa của $2$ (` + '`1, 2, 4, 8, ...`' + String.raw`) và thỏa $2^p \ge d + p + 1$; do đó để mã hóa $d = 12$ bit dữ liệu cần tối thiểu $p = 5$ bit parity ($2^4 = 16 < 17$, còn $2^5 = 32 \ge 18$).`, isCorrect: true },
        { label: 'B', text: String.raw`Với mã Hamming $(7, 4)$ quy ước Even Parity (` + '`p1, p2, d3, p4, d5, d6, d7`' + String.raw`), khi bên nhận thu được chuỗi **` + '`1000101`' + String.raw`** (biết có tối đa 1 bit lỗi), tính được $c_1 = 1, c_2 = 1, c_4 = 0 \implies \text{pos} = (c_4 c_2 c_1)_2 = (011)_2 = 3$, đảo bit 3 thu dữ liệu gốc **` + '`1101`' + String.raw`**.`, isCorrect: true },
        { label: 'C', text: String.raw`Mã Hamming chuẩn có $d_{\min} = 3$ (phát hiện $2$ lỗi, sửa $1$ lỗi); nếu khi giải mã **chỉ duy nhất nhóm $p_4$ báo lỗi** ($c_4 = 1, c_2 = 0, c_1 = 0$), thì lỗi nằm ở chính bit parity $p_4$ và các bit dữ liệu vẫn còn nguyên vẹn.`, isCorrect: true },
        { label: 'D', text: String.raw`Với chuỗi nhận **` + '`1000101`' + String.raw`** ở phương án B, do ghép syndrome theo thứ tự $(c_1 c_2 c_4)_2 = (110)_2 = 6$, nên bit bị lỗi nằm ở vị trí ` + '`6`' + String.raw`.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra ` + '`1000101`' + String.raw` (` + '`b1=1, b2=0, b3=0, b4=0, b5=1, b6=0, b7=1`' + String.raw`): $c_1 = b_1\oplus b_3\oplus b_5\oplus b_7 = 1\oplus 0\oplus 1\oplus 1 = 1$; $c_2 = b_2\oplus b_3\oplus b_6\oplus b_7 = 0\oplus 0\oplus 0\oplus 1 = 1$; $c_4 = b_4\oplus b_5\oplus b_6\oplus b_7 = 0\oplus 1\oplus 0\oplus 1 = 0$.`,
        String.raw`Syndrome ghép từ trọng số lớn xuống nhỏ: $(c_4 c_2 c_1)_2 = (011)_2 = 3$ (lật $b_3: 0\to 1$ ra ` + '`1010101`' + String.raw` $\implies$ data ` + '`1101`' + String.raw`); D sai vì đọc ngược thứ tự syndrome thành $(c_1 c_2 c_4)_2 = 6$!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** Với $d=12 \implies p=5$; chuỗi ` + '`1000101`' + String.raw` có $c_1=1, c_2=1, c_4=0 \implies \text{pos} = 4(0)+2(1)+1(1) = 3$ (sửa ` + '`b3`' + String.raw` thành ` + '`1`' + String.raw` thu ` + '`1010101`' + String.raw`, data ` + '`d3 d5 d6 d7 = 1101`' + String.raw`); khi chỉ $p_4$ sai thì lỗi nằm ngay tại vị trí ` + '`4`' + String.raw` (bit parity).`,
            String.raw`**D — SAI:** Ghép ngược thứ tự bit syndrome thành $(c_1 c_2 c_4)_2$ thay vì $(c_4 c_2 c_1)_2 = 4 c_4 + 2 c_2 + 1 c_1$.`,
          ],
        },
      ],
      pitfalls: [String.raw`Bẫy ngược thứ tự syndrome cực hay ra thi: luôn tính $\text{pos} = \sum 2^i k_i = 1\cdot c_1 + 2\cdot c_2 + 4\cdot c_4 + \dots$ để không bao giờ đọc ngược bit!`],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q74',
      number: 74,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Kiểm tra chi tiết cấu trúc **TCP Header cơ bản `20 bytes`**, ý nghĩa **6 cờ điều khiển** và **đóng kết nối 4 bước** (`MMT.pdf` tr. 21–22):',
      options: [
        { label: 'A', text: 'Trong TCP Header, `Source Port` và `Destination Port` mỗi trường dài `32 bit`, còn `Sequence Number` và `Acknowledgment Number` mỗi trường dài `16 bit`; trường `Header Length` (`4 bit`) đếm trực tiếp theo đơn vị `1 byte`.', isCorrect: false },
        { label: 'B', text: 'TCP Header cơ bản (không có Options) dài **`20 bytes`** (`160 bits`) gồm: `Src/Dst Port` (`16 bit` mỗi trường), `Seq/Ack Number` (`32 bit` mỗi trường), `Header Length` (`4 bit`, đơn vị word `4 bytes` nên `5` ứng với `20 B`), 6 bit cờ, **`Receive Window (rwnd)`** (`16 bit`, điều khiển luồng), `Checksum` (`16 bit`) và **`Urgent Pointer`** (`16 bit`).', isCorrect: true },
        { label: 'C', text: 'Trong 6 cờ TCP, cờ **`PSH`** chỉ thị trường `Urgent Pointer` hợp lệ còn cờ **`URG`** yêu cầu đẩy dữ liệu ngay cho ứng dụng; quá trình đóng kết nối hoàn chỉnh chỉ gồm đúng `2` gói `FIN` không cần xác nhận `ACK`.', isCorrect: false },
        { label: 'D', text: '6 cờ điều khiển TCP gồm: **`URG`** (`Urgent Pointer` hợp lệ), **`ACK`** (`Acknowledgment Number` hợp lệ), **`PSH`** (chuyển ngay dữ liệu lên ứng dụng), **`RST`** (ngắt/reset kết nối), **`SYN`** (khởi tạo kết nối) và **`FIN`** (đóng chiều gửi); đóng kết nối hoàn chỉnh diễn ra qua **4 bước `FIN → ACK → FIN → ACK`** (mỗi cờ `FIN` tiêu tốn `1` số thứ tự).', isCorrect: true },
      ],
      thinkingSteps: [
        String.raw`Cộng tổng bit TCP Header cơ bản: $16 + 16 + 32 + 32 + 4 + 6 + 6 + 16 + 16 + 16 = 160\ \text{bits} = 20\ \text{bytes}$ (A đảo ngược độ dài bit Port 16b với Seq/Ack 32b và nhầm đơn vị ` + '`Header Length`' + String.raw`!).`,
        'Kiểm tra C: đảo ngược `URG` (dữ liệu khẩn, `Urgent Pointer` hợp lệ) với `PSH` (đẩy ngay lên ứng dụng), và quên mỗi chiều `FIN` đều phải có `ACK` xác nhận (4 bước).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Khớp chính xác kích thước từng trường trong TCP Header `20 bytes` (`MMT.pdf` tr. 21–22), đủ 6 cờ `URG/ACK/PSH/RST/SYN/FIN` và quy trình đóng kết nối 4 bước `FIN/ACK`.',
            '**A — SAI:** `Port` dài `16 bit` (`0..65535`), `Seq/Ack` dài `32 bit`, còn `Header Length` tính theo word `32-bit` (`4 bytes`).',
            '**C — SAI:** Đảo ngược cờ `URG` với `PSH` và bỏ sót các gói `ACK` xác nhận `FIN` trong đóng kết nối 4 bước.',
          ],
        },
      ],
      pitfalls: ['Đừng đảo kích thước `Port` (`16 bit`) với `Seq/Ack` (`32 bit`), và đừng đảo 2 cờ `URG` vs `PSH`.'],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề #04 · Ch.3',
    },
    {
      id: 'mock-csc10008-e4-q75',
      number: 75,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp **HTTP/1.1 vs HTTP/2 vs HTTP/3**, **Stateful vs Stateless**, **Web Cache**, **Cookie & An toàn mạng** và **HTTPS** (`MMT.pdf` tr. 13–14):',
      options: [
        { label: 'A', text: '**HTTP/1.1** dùng Persistent TCP (vẫn có nguy cơ nghẽn đầu dòng HOL blocking khi truyền tuần tự); **HTTP/2** chia đối tượng thành các **frame** truyền xen kẽ trên một kết nối TCP để giảm delay; **HTTP/3** chuyển sang **QUIC trên nền UDP** tích hợp mã hóa TLS giúp thiết lập nhanh hơn và khử HOL blocking ở tầng Giao vận.', isCorrect: true },
        { label: 'B', text: 'Bản thân giao thức **HTTP** là giao thức **stateful** nên Web Server tự lưu lịch sử giỏ hàng không cần cơ chế bổ sung, còn **Cookie** tự mã hóa toàn bộ gói tin thay thế hoàn toàn **HTTPS/TLS**.', isCorrect: false },
        { label: 'C', text: '**HTTP** vốn là giao thức **stateless** (phi trạng thái) giúp đơn giản và dễ mở rộng, nên ứng dụng Web dùng **Cookie / Session / Token** để duy trì trạng thái (kết hợp cờ `Secure`, `HttpOnly`, `SameSite` và **HTTPS** để giảm nguy cơ đánh cắp phiên, XSS, CSRF).', isCorrect: true },
        { label: 'D', text: '**Web Cache** gửi Conditional `GET` kèm header **`If-Modified-Since`** để kiểm tra đối tượng trên Origin Server — nếu chưa thay đổi, Server trả **`304 Not Modified`** (body rỗng); còn **HTTPS** dùng cổng mặc định **`443`**, bổ sung lớp bảo mật **TLS/SSL** để mã hóa dữ liệu.', isCorrect: true },
      ],
      thinkingSteps: [
        'Quét bẫy B: HTTP vốn là **stateless** (phi trạng thái) và Cookie **không mã hóa** đường truyền (chính Cookie cần HTTPS/TLS để bảo vệ!).',
        'Kiểm tra A, C, D: tiến hóa HTTP/1.1 → HTTP/2 (framing trên TCP) → HTTP/3 (QUIC/UDP), Web Cache `If-Modified-Since` → `304 Not Modified` và HTTPS (`TLS/SSL`, port `443`) đều khớp chuẩn `MMT.pdf` tr. 13–14.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác tiến hóa HTTP/1.1–2–3, bản chất stateless + Cookie & An toàn mạng, Conditional `GET` (`If-Modified-Since` → `304 Not Modified`) và HTTPS (`TLS/SSL`, cổng `443`).',
            '**B — SAI:** Sai kép — HTTP là **stateless**, và Cookie chỉ mang định danh trạng thái, hoàn toàn không có chức năng mã hóa thay thế HTTPS/TLS.',
          ],
        },
      ],
      pitfalls: ['Đừng nhầm HTTP là stateful chỉ vì trình duyệt đăng nhập được, và nhớ HTTP/3 chạy trên **QUIC/UDP** chứ không chạy trên TCP.'],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q76',
      number: 76,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt **SMTP / POP3 / IMAP** (đẩy vs kéo, cổng chuẩn, đồng bộ thư mục) và **Proxy – Firewall** (`MMT.pdf` tr. 4, 14–16 & `Tong_hop`):',
      options: [
        { label: 'A', text: '**SMTP (`TCP 25`)** là giao thức kiểu **Push (đẩy)** dùng để gửi thư từ User Agent lên Mail Server và giữa hai Mail Server; **POP3 (`TCP 110`)** và **IMAP (`TCP 143`)** là giao thức kiểu **Pull (kéo)** — POP3 mặc định tải toàn bộ thư về máy rồi xóa trên server, còn IMAP lưu và **đồng bộ trạng thái/thư mục trực tiếp trên Mail Server** giữa nhiều thiết bị.', isCorrect: true },
        { label: 'B', text: '**POP3 (`TCP 143`)** đồng bộ cây thư mục đa thiết bị trực tiếp trên Mail Server, còn **IMAP (`TCP 110`)** là giao thức đẩy (Push) dùng để truyền thư giữa hai Mail Server thay cho SMTP.', isCorrect: false },
        { label: 'C', text: '**Forward Proxy** đứng đại diện cho Client nội bộ truy cập ra ngoài (cache, ẩn IP Client), **Reverse Proxy** đặt trước cụm máy chủ để cân bằng tải/bảo vệ Server, **Transparent Proxy** chuyển hướng lưu lượng mà người dùng không cần cấu hình; còn **Packet-Filtering Firewall** lọc theo header **Layer 3/4** trong khi **Application Firewall** phân tích sâu nội dung **Layer 7**.', isCorrect: true },
        { label: 'D', text: '**Packet-Filtering Firewall** chỉ kiểm tra nội dung HTTP ở **Layer 7** mà không đọc địa chỉ IP/Port, còn **Transparent Proxy** bắt buộc mỗi người dùng nhập thủ công địa chỉ Proxy trên trình duyệt.', isCorrect: false },
      ],
      thinkingSteps: [
        'Quét bẫy B: đảo ngược cổng (`POP3 = 110`, `IMAP = 143`), đảo tính năng đồng bộ thư mục và gán sai chức năng Push giữa 2 Mail Server (luôn là **SMTP `TCP 25`**!).',
        'Quét bẫy D: đảo ngược **Packet-Filtering Firewall (L3/L4)** với **Application Firewall (L7)** và ngược định nghĩa **Transparent Proxy** (không cần cấu hình client).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Phân biệt chính xác SMTP (Push, 25) vs POP3 (Pull, 110) vs IMAP (Pull, 143, đồng bộ server) và 3 loại Proxy (Forward/Reverse/Transparent) cùng 2 tầng Firewall (Packet-filter L3/L4 vs Application L7).',
            '**B — SAI:** Đảo cổng `110`/`143`, đảo POP3 với IMAP và gán nhầm chức năng Push liên Mail Server của SMTP.',
            '**D — SAI:** Packet-Filtering Firewall xét thông tin **Layer 3/4** (IP, Port, cờ TCP), còn Transparent Proxy không yêu cầu người dùng tự cấu hình.',
          ],
        },
      ],
      pitfalls: ['Nhớ 3 mốc cổng Email: `SMTP 25` (Push), `POP3 110` (tải về cục bộ), `IMAP 143` (đồng bộ trên server); và phân biệt **Forward** (đại diện Client) vs **Reverse** (đại diện Server) Proxy.'],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề #04 · Ch.2',
    },
    {
      id: 'mock-csc10008-e4-q77',
      number: 77,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Khung Ethernet (IEEE 802.3)**, **Địa chỉ MAC 48-bit**, bảng **`EtherType`** và **Switch VLAN (IEEE 802.1Q)** (`MMT.pdf` tr. 33 & `Datalinklayer.pdf`):',
      options: [
        { label: 'A', text: 'Ethernet Frame gồm: `Preamble` (`8 B`: 7B `10101010` + 1B SOF `10101011`), **`Dest MAC` (`6 B`) đứng trước `Src MAC` (`6 B`)**, `Type/Length` (`2 B`), `Data + Pad` (`46–1500 B`, nhỏ hơn `46 B` phải chèn Pad) và `CRC-32` (`4 B`).', isCorrect: true },
        { label: 'B', text: 'Địa chỉ **MAC** dài **`48 bit`** (`6 bytes`, biểu diễn thập lục phân gồm `3 bytes` đầu **OUI** do **IEEE** cấp phát cho hãng sản xuất và `3 bytes` sau định danh thiết bị); địa chỉ **MAC Broadcast** là **`FF:FF:FF:FF:FF:FF`** (toàn bit `1`).', isCorrect: true },
        { label: 'C', text: 'Mã `EtherType = 0x0806` định danh gói tin **IPv6**, `0x86DD` định danh **ARP**, và khi dữ liệu chỉ dài `20 bytes` thì khung Ethernet giữ nguyên `20 bytes` Data mà không cần đệm Pad.', isCorrect: false },
        { label: 'D', text: 'Các mã **`EtherType`** chuẩn gồm **`0x0800`** (IPv4), **`0x0806`** (ARP), **`0x86DD`** (IPv6) và **`0x8100`** (thẻ **IEEE 802.1Q VLAN**); Switch chia VLAN cho phép cô lập nhiều **Broadcast Domain** độc lập trên cùng một thiết bị Switch vật lý.', isCorrect: true },
      ],
      thinkingSteps: [
        'Quét bẫy C: tráo ngược `0x0806` (**ARP**) với `0x86DD` (**IPv6**) và quên quy tắc bắt buộc đệm **Pad** khi payload `< 46 bytes`!',
        'Kiểm tra A, B, D: thứ tự `Dest MAC → Src MAC`, cấu trúc MAC 48-bit (`3 B OUI IEEE + 3 B thiết bị`), Broadcast `FF:FF:FF:FF:FF:FF` và bảng `EtherType` đều khớp chuẩn 100%.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác cấu trúc Ethernet Frame 802.3, định dạng MAC 48-bit (OUI IEEE & Broadcast `FF:FF:FF:FF:FF:FF`), bảng `EtherType` (`0x0800`, `0x0806`, `0x86DD`, `0x8100`) và Switch VLAN.',
            '**C — SAI:** Sai kép — `0x0806` là **ARP**, `0x86DD` là **IPv6**, và mọi payload `< 46 bytes` đều bắt buộc chèn thêm **Pad** cho đủ tối thiểu `46 bytes`.',
          ],
        },
      ],
      pitfalls: ['Nhớ 4 mã `EtherType` hay ra thi: `0x0800` (IPv4), `0x0806` (ARP), `0x8100` (802.1Q VLAN), `0x86DD` (IPv6) và ngưỡng đệm Pad tối thiểu `46 bytes`.'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q78',
      number: 78,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế **Self-learning / Forwarding / Filtering / Flooding** của Switch Layer 2 và công nghệ **VLAN (IEEE 802.1Q)**:',
      options: [
        { label: 'A', text: String.raw`Mỗi khi nhận được một frame mới trên cổng $p$, Switch ghi nhận địa chỉ **` + '`Destination MAC`' + String.raw`** vào bảng CAM (Switch Table) ứng với cổng $p$.`, isCorrect: false },
        { label: 'B', text: String.raw`Nếu ` + '`Dest MAC`' + String.raw` chưa có trong bảng CAM (hoặc là ` + '`FF-FF-FF-FF-FF-FF`' + String.raw`), Switch thực hiện **Flooding** ra mọi cổng cùng VLAN trừ cổng vào $p$; nếu ` + '`Dest MAC`' + String.raw` nằm cùng cổng vào $p$, Switch thực hiện **Filtering** (hủy khung).`, isCorrect: true },
        { label: 'C', text: '**VLAN (IEEE 802.1Q)** cô lập các **Broadcast Domain** ngay trên cùng một Switch vật lý; trên cổng **Trunk** nối giữa các Switch, khung Ethernet được chèn thêm **4-byte 802.1Q tag** chứa `TPID = 0x8100` và `12-bit VLAN ID`.', isCorrect: true },
        { label: 'D', text: 'Một Switch Layer 2 mặc định (chưa cấu hình VLAN) tự động tách mỗi cổng thành một Broadcast Domain riêng giống hệt Router.', isCorrect: false },
      ],
      thinkingSteps: [String.raw`Bẫy A cực kinh điển: Switch **LUÔN tự học từ ` + '`Source MAC`' + String.raw`** (ai gửi từ cổng $p$ thì ở cổng $p$!), còn ` + '`Destination MAC`' + String.raw` dùng để **tra cứu** chuyển tiếp! Bẫy D: Switch L2 mặc định giữ chung **1 Broadcast Domain** (chỉ tách BD khi chia VLAN!).`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Đúng 3 hành động xử lý frame của Switch (Filtering/Forwarding/Flooding) và cơ chế thẻ 4-byte VLAN 802.1Q (`0x8100`, 12-bit VLAN ID) cô lập Broadcast Domain.',
            '**A — SAI:** Switch luôn học `(Source MAC, arrival port, TTL)` từ **`Source MAC`**, không bao giờ học từ `Destination MAC`.',
            '**D — SAI:** Switch L2 chưa chia VLAN giữ chung `1` **Broadcast Domain** cho mọi cổng, không tự tách Broadcast Domain như Router hay VLAN.',
          ],
        },
      ],
      pitfalls: ['Nhớ câu thần chú Switch: **Học bằng Source MAC — Tra bằng Destination MAC**; tách BD bằng **Router hoặc VLAN**.'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q79',
      number: 79,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao thức **ARP** và sự thay đổi của cặp địa chỉ **IP / MAC** khi gói tin đi qua **Switch** và **Router**:',
      options: [
        { label: 'A', text: 'ARP phân giải `IP → MAC` trong **cùng subnet**: gói `ARP Request` gửi **Broadcast** (`FF-FF-FF-FF-FF-FF`), gói `ARP Reply` gửi **Unicast**, và bảng ARP Table (`<IP; MAC; TTL>`) được lưu tạm trong **RAM** (TTL mặc định khoảng 20 phút).', isCorrect: true },
        { label: 'B', text: 'Khi Host A muốn gửi gói tin tới Host B nằm ở **subnet khác**, Host A chạy ARP để tìm **địa chỉ MAC của Default Gateway (Router)** chứ không phải địa chỉ MAC của Host B.', isCorrect: true },
        { label: 'C', text: 'Khi đi qua Switch L2, cả cặp địa chỉ IP lẫn cặp địa chỉ MAC đều **không thay đổi**; khi đi qua Router (không có NAT), cặp `Src IP / Dst IP` **giữ nguyên**, còn cặp `Src MAC / Dst MAC` **thay đổi mới** cho chặng kế tiếp.', isCorrect: true },
        { label: 'D', text: 'Router tự động chuyển tiếp gói `ARP Request` từ mạng LAN này sang mạng LAN khác để các máy khác subnet tự tìm MAC trực tiếp của nhau.', isCorrect: false },
      ],
      thinkingSteps: ['Bẫy D: `ARP Request` là khung Broadcast tầng 2 (`FF-FF-FF-FF-FF-FF`), nên **Router luôn chặn lại**, không bao giờ chuyển tiếp qua subnet khác!'],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Quy trình ARP Request/Reply & RAM cache, nguyên tắc hỏi MAC Default Gateway khi gửi khác subnet, và quy luật bất biến IP / đổi mới MAC qua Router.',
            '**D — SAI:** Router tách Broadcast Domain nên chặn toàn bộ `ARP Request` tầng 2; mỗi subnet chỉ phân giải ARP trong nội bộ mình.',
          ],
        },
      ],
      pitfalls: ['Bẫy rất hay sai trong bài truy vết chặng 1 `Host A → Router`: đặt nhầm `Dst MAC = MAC của Host B` thay vì `MAC cổng vào của Default Gateway`!'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },
    {
      id: 'mock-csc10008-e4-q80',
      number: 80,
      section: SEC_II,
      kind: 'mcq_multi',
      points: 0.125,
      prompt: '**(Chọn tất cả các phát biểu ĐÚNG)** Xét chuỗi kịch bản tổng hợp đầu–cuối **"A Day in the Life of a Web Page Request"** (`Linkandlayers.pdf` Slides 6-96..6-101) khi một laptop mới khởi động cắm dây vào mạng LAN (chưa có IP, ARP cache và DNS cache đều rỗng) và người dùng mở một trang Web bên ngoài:',
      options: [
        { label: 'A', text: 'Thứ tự tổng quát của chuỗi giao thức diễn ra là: **DHCP (DORA) → ARP (hỏi MAC Default Gateway) → DNS (UDP 53) → TCP 3-Way Handshake → HTTP GET / Response**.', isCorrect: true },
        { label: 'B', text: 'Laptop gửi truy vấn **DNS** trước cả khi chạy **DHCP**, vì DNS không cần địa chỉ IP nguồn hay địa chỉ IP của Local DNS Server.', isCorrect: false },
        { label: 'C', text: 'Switch tầng 2 chỉ bắt đầu tự học địa chỉ MAC của Laptop khi kết nối **TCP 3-Way Handshake** được khởi tạo (không học từ các gói DHCP hay ARP trước đó).', isCorrect: false },
        { label: 'D', text: 'Sau khi nhận IP của Default Gateway và DNS Server từ `DHCP ACK`, Laptop vẫn buộc phải chạy **ARP** lấy MAC của Default Gateway trước khi đóng gói Ethernet Frame gửi truy vấn DNS ra ngoài subnet.', isCorrect: true },
      ],
      thinkingSteps: [String.raw`Kiểm tra thứ tự phụ thuộc: Chưa có DHCP thì chưa có IP nguồn, IP Gateway và IP DNS Server $\implies$ không thể gửi DNS trước DHCP (loại B). Switch học ` + '`Src MAC`' + String.raw` ngay từ khung ` + '`DHCP Discover`' + String.raw` đầu tiên (loại C)!`],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Chuỗi phụ thuộc chặt chẽ 5 pha `DHCP → ARP → DNS → TCP → HTTP` và lý do phải chạy ARP hỏi MAC Gateway ngay sau DHCP để gửi được khung chứa DNS Query ra ngoài LAN.',
            '**B — SAI:** Laptop chưa có IP của chính mình và chưa biết IP của Local DNS Server nên bắt buộc phải chạy **DHCP** đầu tiên.',
            '**C — SAI:** Switch tự học `(MAC Laptop, port)` ngay khi khung Ethernet đầu tiên (`DHCP Discover`) đi vào cổng Switch.',
          ],
        },
      ],
      pitfalls: ['Dễ quên bước **ARP** nằm xen giữa **DHCP** và **DNS** (DHCP chỉ cấp địa chỉ **IP** của Gateway, chưa cấp địa chỉ **MAC** của Gateway!).'],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề #04 · Ch.5',
    },
  ],
};
