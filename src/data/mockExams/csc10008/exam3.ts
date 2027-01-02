import type { MockExam } from '../../../types/exam';

export const csc10008Exam3: MockExam = {
  id: 'mock-CSC10008-exam-3',
  subjectCode: 'CSC10008',
  title: 'Đề luyện chuẩn #03 — Tình huống Giao thức & Quy trình Thực tế',
  subtitle:
    '80 câu trắc nghiệm (30 câu 1 chọn + 50 câu Nhiều lựa chọn) · 90 phút · Phạm vi KTHP chuẩn hóa · Subnet < 10 câu · Loại bỏ NIC, Modem, cáp quang, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến',
  yearLabel:
    'Bộ 5 Đề chuẩn 80 câu / 90 phút (Biên soạn từ 25 PDF CSC10008 · Phạm vi KTHP chuẩn hóa)',
  format: 'mcq',
  durationMinutes: 90,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    'Đề thi chuẩn gồm **80 câu trắc nghiệm**, thời gian làm bài **90 phút**, tổng điểm **10.0 điểm** (`0.125 điểm/câu`).',
    '**Phần I (Câu 1–30 · `mcq_single` · `3.75 điểm`):** Trắc nghiệm **1 lựa chọn đúng duy nhất**. **Phần II (Câu 31–80 · `mcq_multi` · `6.25 điểm`):** Trắc nghiệm **nhiều lựa chọn** (gồm đúng **25 câu có 2 đáp án đúng** và **25 câu có 3 đáp án đúng**) — phải chọn đúng và đủ tất cả các đáp án đúng mới được tính điểm.',
    'Phạm vi KTHP chuẩn hóa (`Subnet < 10 câu`) bám sát học liệu CSC10008 từ Chương 1 đến Chương 5: đã loại bỏ hoàn toàn các nội dung miễn thi (**NIC/card mạng phần cứng, Modem, cáp quang/UTP/STP/media vật lý, chuẩn wireless Wi-Fi 802.11/Bluetooth, đồ hình mạng, Collision/CSMA chi tiết, lập bảng định tuyến/LPM/Route Aggregation, Dijkstra, Bellman-Ford, SDN/OpenFlow và cấu trúc bên trong Router**).',
    '**Lưu ý minh bạch về học liệu bảo mật:** Mục *An ninh mạng (slide tiếng Anh)* hiện chưa có tệp slide riêng trong `materials/CSC10008/`, nên toàn bộ câu hỏi bảo mật trong đề chỉ bám sát các nội dung đã có trong học liệu hiện hành (Cookies & An toàn mạng, Firewall, Proxy / Transparent Proxy, HTTPS/TLS, IPsec, SSH vs Telnet).',
    'Đề #03 tập trung vào **tình huống giao thức & quy trình thực tế** (Bridge/Switch CAM, DNS Recursive/Iterative, DHCP DORA, HTTP Conditional GET & HTTP/2–3, SMTP/IMAP/POP3, TCP Handshake/Teardown, IPv6 RFC 5952, NAT, ARP & *A Day in the Life*): đọc kỹ chiều gói tin, đổi đơn vị `1 Byte = 8 bit` trước khi tính toán và gạch chân các từ khóa phủ định.',
  ],
  questions: [
    // =========================================================================
    // PHẦN I — TRẮC NGHIỆM 1 LỰA CHỌN (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)
    // =========================================================================

    // --------------------- CHƯƠNG 1 (Câu 1–5) ---------------------
    {
      id: 'mock-csc10008-e3-q1',
      number: 1,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một gói tin kích thước $L = 2000\ \text{bytes}$ đi qua một router có độ trễ xử lý $d_{\text{proc}} = 0.2\ \text{ms}$ và độ trễ hàng đợi $d_{\text{queue}} = 0.8\ \text{ms}$ trước khi đẩy lên liên kết băng thông $R = 4\ \text{Mbps}$, chiều dài $d = 400\ \text{km}$ với tốc độ lan truyền tín hiệu $s = 2 \times 10^8\ \text{m/s}$. Bộ giá trị $(d_{\text{trans}},\ d_{\text{prop}},\ d_{\text{nodal}})$ lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$0.5\ \text{ms};\ 2.0\ \text{ms};\ 3.5\ \text{ms}$`, isCorrect: false },
        { label: 'B', text: String.raw`$4.0\ \text{ms};\ 2.0\ \text{ms};\ 7.0\ \text{ms}$`, isCorrect: true },
        { label: 'C', text: String.raw`$2.0\ \text{ms};\ 4.0\ \text{ms};\ 7.0\ \text{ms}$`, isCorrect: false },
        { label: 'D', text: String.raw`$4.0\ \text{ms};\ 2.0\ \text{ms};\ 6.0\ \text{ms}$`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Đổi đơn vị: $L = 2000 \times 8 = 16\,000\ \text{bits}$, $R = 4 \times 10^6\ \text{bps}$, $d = 400 \times 10^3\ \text{m}$.`,
        String.raw`Tính $d_{\text{trans}} = L/R = 4\ \text{ms}$, $d_{\text{prop}} = d/s = 2\ \text{ms}$, cộng đủ cả 4 thành phần độ trễ nút mạng.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính 4 thành phần độ trễ nút mạng (Đáp án B)',
          formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{2000 \times 8}{4 \times 10^6} = 4 \times 10^{-3}\ \text{s} = 4.0\ \text{ms}, \qquad d_{\text{prop}} = \frac{400 \times 10^3}{2 \times 10^8} = 2.0\ \text{ms} \\
d_{\text{nodal}} &= d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}} = 0.2 + 0.8 + 4.0 + 2.0 = 7.0\ \text{ms}
\end{aligned}`,
          condition: 'Chọn B. Loại A (quên đổi Byte sang bit), C (đảo tên d_trans và d_prop), D (quên cộng d_proc + d_queue).',
        },
      ],
      pitfalls: [
        'Luôn nhân 8 để đổi Byte sang bit trước khi chia cho băng thông tính bằng bps.',
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q2',
      number: 2,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Tại cổng ra của một router có băng thông $R = 4\ \text{Mbps}$, các gói tin kích thước $L = 2000\ \text{bytes}$ đến hàng đợi với tốc độ trung bình $a = 300\ \text{packets/s}$. Cường độ lưu lượng $I = \frac{L \cdot a}{R}$ bằng bao nhiêu và hiện tượng nào xảy ra tại hàng đợi?`,
      options: [
        { label: 'A', text: String.raw`$I = 0.15 < 1$; hàng đợi luôn ổn định, không có mất gói.`, isCorrect: false },
        { label: 'B', text: String.raw`$I = 0.80 < 1$; độ trễ hàng đợi bằng $0$ tuyệt đối.`, isCorrect: false },
        { label: 'C', text: String.raw`$I = 1.20 > 1$; hàng đợi tăng không giới hạn, độ trễ tiến ra vô cùng và xảy ra mất gói khi bộ đệm tràn.`, isCorrect: true },
        { label: 'D', text: String.raw`$I = 1.20 > 1$; tốc độ lan truyền tín hiệu $s$ giảm đi $1.2$ lần nhưng không mất gói.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính tốc độ bit đến: $L \cdot a = (2000 \times 8)\ \text{bits} \times 300\ \text{packets/s} = 4.8\ \text{Mbps}$.`,
        String.raw`So với tốc độ phát $R = 4\ \text{Mbps}$: $I = 4.8 / 4 = 1.2 > 1 \implies$ bộ đệm tràn gây mất gói (packet loss).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Chọn C:** $I = \frac{(2000 \times 8) \times 300}{4 \times 10^6} = \frac{4.8 \times 10^6}{4 \times 10^6} = 1.2 > 1$. Vì tốc độ dữ liệu đến vượt tốc độ xả ra khỏi liên kết, hàng đợi tích tụ vô hạn và router phải hủy gói khi đầy bộ đệm. Loại **A** (quên nhân 8), **B** (sai số liệu và $d_{\text{queue}} \neq 0$), **D** (sai vì $I$ không làm đổi tốc độ lan truyền vật lý $s$).`,
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q3',
      number: 3,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một doanh nghiệp mở rộng mạng nội bộ để các đối tác bên ngoài được phép truy cập hệ thống đặt hàng **thông qua chứng thực (authentication)**; đồng thời triển khai nhóm máy chủ phân tán sao cho gói tin từ 1 máy khách chỉ được giao tới **1 máy chủ bất kỳ gần nhất trong nhóm**. Hai khái niệm tương ứng lần lượt là gì?',
      options: [
        { label: 'A', text: '**Extranet** và **Anycast**', isCorrect: true },
        { label: 'B', text: '**Intranet** và **Multicast**', isCorrect: false },
        { label: 'C', text: '**Extranet** và **Multicast**', isCorrect: false },
        { label: 'D', text: '**Internet** và **Broadcast**', isCorrect: false },
      ],
      thinkingSteps: [
        'Mạng nội bộ cho phép đối tác bên ngoài truy cập có chứng thực là **Extranet** (khác Intranet chỉ nội bộ và Internet công cộng).',
        'Truyền từ 1 nút tới 1 nút bất kỳ (thường gần nhất) trong một nhóm là **Anycast** (khác Multicast gửi tới toàn bộ thành viên nhóm).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A (`Extranet` và `Anycast`):** Khớp chính xác phân loại theo phạm vi và 4 kiểu truyền trong `01 - Overview.pdf`. Loại **B** (Intranet không mở cho bên ngoài), **C** (Multicast giao tới cả nhóm chứ không phải 1 nút đại diện), **D** (Internet công cộng và Broadcast gửi tới mọi nút trong vùng mạng).',
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q4',
      number: 4,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Trong quá trình truyền thông điệp $M$ theo lộ trình ` + '`Source Host → Switch L2 → Router L3 → Destination Host`' + String.raw` theo chồng giao thức TCP/IP 5 tầng, mô tả nào sau đây là **CHÍNH XÁC** về số tầng xử lý và hành động đóng gói tại các thiết bị trung gian?`,
      options: [
        {
          label: 'A',
          text: 'Switch xử lý 3 tầng (đến Network) để đọc IP; Router xử lý 4 tầng (đến Transport) để đọc số hiệu Port.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Cả Switch và Router đều chỉ xử lý 2 tầng (Physical và Data Link) và không bao giờ thay đổi Frame Header.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`Router mở gói tin lên tận tầng Application để kiểm tra nội dung $M$ trước khi chuyển tiếp sang cổng ra.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Switch xử lý 2 tầng (Physical, Data Link — chỉ đọc MAC trong Frame); Router xử lý 3 tầng (Physical, Data Link, Network — gỡ Frame cũ, đọc IP trong Packet và đóng gói Frame mới với Header MAC + Trailer FCS mới).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu mô hình Encapsulation qua thiết bị trung gian (`04 - OSI TCP.pdf` Slide 26): Host xử lý 5 tầng, Switch L2 xử lý 2 tầng, Router L3 xử lý 3 tầng.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D:** Switch L2 chỉ hoạt động ở tầng Physical và Data Link nên chỉ đọc MAC Header mà không sửa Packet tầng 3; Router L3 tháo Frame cũ lên tới tầng Network để đọc IP đích nhằm xác định cổng chuyển tiếp, rồi đóng lại Frame mới cho liên kết chặng kế. Loại **A, B, C** vì sai phạm vi tầng (Transport và Application là end-to-end ở hai Host).',
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q5',
      number: 5,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát sơ đồ một **Bridge** (Tầng 2 — Data Link) kết nối 2 nhánh LAN: `Segment 1` gắn vào **Port 1** (`PC1: MAC AA-11`, `PC2: MAC BB-22`) và `Segment 2` gắn vào **Port 2** (`PC3: MAC CC-33`, `PC4: MAC DD-44`). Biết bảng địa chỉ **`MAC–Port`** của Bridge đã học đầy đủ cả 4 máy. Hành động chính xác của Bridge khi **(1) `PC1` gửi frame tới `PC2`** và **(2) `PC1` gửi frame tới `PC4`** lần lượt là gì?',
      promptDiagram: `flowchart LR
    subgraph S1["Segment 1 (Port 1)"]
        PC1["PC1 (MAC AA-11)"]
        PC2["PC2 (MAC BB-22)"]
    end
    BR["Bridge L2 (Bang MAC-Port: AA-11->P1, BB-22->P1, CC-33->P2, DD-44->P2)"]
    subgraph S2["Segment 2 (Port 2)"]
        PC3["PC3 (MAC CC-33)"]
        PC4["PC4 (MAC DD-44)"]
    end
    S1 ---|"Port 1"| BR
    BR ---|"Port 2"| S2`,
      options: [
        {
          label: 'A',
          text: '(1) Chuyển tiếp frame sang **Port 2** để đồng bộ; (2) Chuyển tiếp frame sang **Port 2**.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(1) **Hủy/lọc (Filter)** frame, không chuyển sang `Segment 2` vì `PC1` và `PC2` nằm cùng nhánh `Port 1`; (2) **Chuyển tiếp (Forward)** frame sang **Port 2** tới `Segment 2`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '(1) **Hủy/lọc (Filter)** frame; (2) **Hủy/lọc (Filter)** frame vì Bridge tầng 2 không chuyển tiếp được frame giữa hai nhánh LAN khác nhau.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '(1) Gỡ frame lên tầng 3 để tra địa chỉ IP của `PC2`; (2) Ghi lại IP nguồn mới rồi chuyển sang **Port 2**.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Theo `MMT.pdf` tr. 38–39, Bridge hoạt động ở tầng 2 (Data Link), duy trì bảng địa chỉ `MAC–Port` để nối 2 nhánh mạng và giảm lưu lượng truyền thừa.',
        'Tra bảng `MAC–Port`: `PC1 → PC2` có cổng vào (`Port 1`) trùng cổng đích (`Port 1`) → **hủy/lọc**; `PC1 → PC4` có cổng vào (`Port 1`) khác cổng đích (`Port 2`) → **chuyển tiếp sang Port 2**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B:** Theo nguyên lý Bridge (`MMT.pdf` tr. 38–39), nếu trạm nhận nằm **cùng segment** với trạm gửi (`PC1` và `PC2` cùng ở `Port 1`), Bridge **hủy/lọc** gói tin (không chuyển sang `Segment 2`) giúp cô lập lưu lượng nội bộ từng nhánh; nếu trạm nhận ở **segment khác** (`PC4` ở `Port 2`), Bridge **chuyển tiếp** frame sang `Port 2`. Loại **A** (không cô lập lưu lượng cùng nhánh), **C** (sai chức năng nối 2 nhánh của Bridge), **D** (Bridge là thiết bị tầng 2, chỉ đọc địa chỉ MAC chứ không xử lý địa chỉ IP tầng 3).',
        },
      ],
      pitfalls: [
        'Đừng nhầm hành động "hủy/lọc (filter)" của Bridge khi hai máy cùng segment là làm mất gói: `PC2` đã nhận trực tiếp frame trên `Segment 1`, Bridge chỉ không đẩy thừa sang `Segment 2`!',
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 2 (Câu 6–12) ---------------------
    {
      id: 'mock-csc10008-e3-q6',
      number: 6,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một Web Cache (Proxy Server) đang lưu sẵn bản sao của đối tượng `/reports/q4.html` có thời điểm chỉnh sửa cuối cùng là `Mon, 10 Nov 2026 09:00:00 GMT`. Khi trình duyệt yêu cầu lại trang này, Proxy thực hiện **Conditional GET** tới Origin Server. Dòng header nào được Proxy đính kèm trong HTTP Request và Origin Server phản hồi như thế nào nếu đối tượng **chưa thay đổi**?',
      options: [
        {
          label: 'A',
          text: 'Header `Last-Modified:` và phản hồi `200 OK` kèm toàn bộ nội dung tệp HTML.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Header `If-Modified-Since:` và phản hồi `301 Moved Permanently` kèm URL mới.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Header `Cache-Check:` và phản hồi `404 Not Found` để báo Proxy dùng bản cũ.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Header `If-Modified-Since:` và phản hồi `304 Not Modified` với phần Entity Body rỗng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Cơ chế Conditional GET dùng dòng header `If-Modified-Since: <date>` trong bản tin `GET`.',
        'Nếu tài nguyên chưa cập nhật kể từ mốc đó, Origin Server trả về `304 Not Modified` và không gửi lại phần body để tiết kiệm băng thông.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D:** Proxy gửi `GET /reports/q4.html` kèm `If-Modified-Since: Mon, 10 Nov 2026 09:00:00 GMT`; nếu đối tượng còn mới, Origin Server trả `HTTP/1.1 304 Not Modified` với Entity Body rỗng để Proxy phục vụ ngay bản cache. Loại **A** (`Last-Modified` là header của Response; `200 OK` chỉ trả khi đối tượng đã thay đổi), **B** (`301` là chuyển hướng vĩnh viễn), **C** (sai cả tên header lẫn mã lỗi).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q7',
      number: 7,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát luồng phân giải tên miền `portal.hcmus.edu.vn` theo chuẩn vận hành thực tế trên Internet dưới đây (giả sử bộ nhớ đệm DNS đang rỗng). Kiểu truy vấn ở **chặng (1): Client → Local DNS** và **chặng (2): Local DNS → Root / TLD / Authoritative** lần lượt là gì, và vì sao hệ thống DNS thực tế chọn mô hình kết hợp này?',
      promptDiagram: `sequenceDiagram
    autonumber
    participant C as Client Host
    participant L as Local DNS Server
    participant R as Root DNS
    participant T as TLD DNS (.vn)
    participant A as Authoritative DNS
    C->>L: Query portal.hcmus.edu.vn
    L->>R: Query portal.hcmus.edu.vn
    R-->>L: Referral -> TLD (.vn)
    L->>T: Query portal.hcmus.edu.vn
    T-->>L: Referral -> Auth DNS
    L->>A: Query portal.hcmus.edu.vn
    A-->>L: Answer IP (A Record)
    L-->>C: Final IP (and Cache with TTL)`,
      options: [
        {
          label: 'A',
          text: '(1) **Recursive** — (2) **Iterative**; giúp máy khách đơn giản và giảm tải xử lý cho 13 Root DNS Server cùng các TLD Server.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '(1) **Iterative** — (2) **Recursive**; vì Root DNS Server phải tự đi hỏi hết mọi máy chủ cấp dưới để giữ kết quả.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Cả hai chặng đều là **Iterative**; máy khách tự gửi truy vấn trực tiếp tới Root, TLD và Authoritative DNS.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Cả hai chặng đều là **Recursive**; giúp giảm số lượng thông điệp chạy qua Local DNS Server về 0.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Client chỉ gửi 1 truy vấn và đợi Local DNS trả kết quả IP cuối cùng → **Recursive**. Root và TLD chỉ trả về địa chỉ máy chủ cấp tiếp theo (referral) để Local DNS tự đi hỏi tiếp → **Iterative**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A:** Trong thực tế Internet, chặng Client → Local DNS là **Recursive** (ủy quyền cho Local DNS tìm kết quả cuối và cache lại), còn Local DNS → Root → TLD → Authoritative là **Iterative** để tránh dồn tải khổng lồ lên 13 máy chủ Root logic và TLD. Loại **B** (đảo ngược hai kiểu truy vấn), **C** (bỏ sót chặng Recursive đầu tiên), **D** (không khớp sơ đồ referral ở các bước 3 và 5).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q8',
      number: 8,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong hệ thống DNS doanh nghiệp, quản trị viên cần giải quyết 2 yêu cầu: **(I)** chỉ chuyển tiếp các truy vấn tên miền bên ngoài có đuôi **`.vn`** sang **ISP DNS Server**, còn các tên miền quốc tế khác để Local DNS tự phân giải từ Root; **(II)** thực hiện **phân giải ngược (Reverse DNS Lookup)** cho địa chỉ IPv4 `198.51.100.45`. Cặp cấu hình DNS và chuỗi truy vấn + bản ghi đúng là gì?',
      options: [
        {
          label: 'A',
          text: '(I) Standard Forwarder · (II) `198.51.100.45.in-addr.arpa` (bản ghi `PTR`)',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(I) DNS Delegation · (II) `45.100.51.198.in-addr.arpa` (bản ghi `A`)',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '(I) Conditional Forwarder · (II) `45.100.51.198.in-addr.arpa` (bản ghi `PTR`)',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '(I) Conditional Forwarder · (II) `198.51.100.45.in-addr.arpa` (bản ghi `CNAME`)',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chỉ chuyển tiếp theo một đuôi tên miền nhất định (`.vn`) là **Conditional Forwarder** (khác Standard Forwarder chuyển tiếp mọi miền ngoài zone và Delegation ủy thác subdomain nội bộ).',
        'Phân giải ngược IPv4 phải **đảo ngược 4 octet** kèm `.in-addr.arpa` và tra bản ghi **`PTR`**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C:** Theo `DNS.pdf` (Slides 17 & 27–29), chuyển tiếp có điều kiện riêng đuôi `.vn` là **Conditional Forwarder**; truy vấn ngược cho `198.51.100.45` phải đảo ngược thành **`45.100.51.198.in-addr.arpa`** với loại bản ghi **`PTR`**. Loại **A** (sai Standard Forwarder và quên đảo octet), **B** (sai Delegation và bản ghi `A` là chiều thuận), **D** (quên đảo octet và sai bản ghi `CNAME`).',
        },
      ],
      pitfalls: [
        'Rất dễ quên đảo ngược thứ tự 4 octet khi tạo tên miền `.in-addr.arpa`.',
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q9',
      number: 9,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một máy trạm mới kết nối vào mạng LAN `192.168.50.0/24` thực hiện quy trình cấp phát IP động **DHCP (DORA)**. Cặp địa chỉ `(Src IP:Port → Dst IP:Port)` của bản tin **`DHCP Discover`** & **`DHCP Request`**, và lý do **`DHCP Request`** vẫn được gửi ở chế độ **Broadcast** dù máy trạm đã nhận `DHCP Offer` là gì?',
      options: [
        {
          label: 'A',
          text: '`0.0.0.0:67 → 255.255.255.255:68` (UDP); gửi Broadcast để mã hóa địa chỉ MAC của máy trạm.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`0.0.0.0:68 → 255.255.255.255:67` (UDP); gửi Broadcast để mọi DHCP Server trong LAN đều thấy server nào được chọn và các server không được chọn thu hồi IP đã đề nghị.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '`192.168.50.1:68 → 255.255.255.255:67` (TCP); gửi Broadcast vì máy trạm cần hỏi đồng thời DNS Server.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`0.0.0.0:68 → 192.168.50.255:67` (UDP); gửi Broadcast để thay thế hoàn toàn gói `DHCP ACK`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Máy trạm chưa có IP nên `Src IP = 0.0.0.0`, cổng Client là `UDP 68`, gửi tới `255.255.255.255` cổng Server `UDP 67`.',
        'Trong LAN có thể có nhiều DHCP Server cùng chào Offer nên `DHCP Request` gửi Broadcast để server không được chọn giải phóng IP đã giữ chỗ.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B:** Theo `DHCP.pdf`, Client chưa được cấp IP chính thức nên cả `DHCP Discover` lẫn `DHCP Request` đều dùng `Src = 0.0.0.0:68`, `Dst = 255.255.255.255:67` trên **UDP**; gửi Broadcast ở bước Request giúp các DHCP Server còn lại thu hồi IP dự giữ. Loại **A** (đảo ngược cổng Server `67` và Client `68`), **C** (DHCP chạy UDP, chưa có IP), **D** (không thay thế `DHCP ACK`).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q10',
      number: 10,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong mạng doanh nghiệp nhiều subnet ngăn cách bởi Router, quản trị viên chỉ đặt **1 DHCP Server tập trung** ở subnet khác với máy trạm. Trường nào trong bản tin DHCP giúp **DHCP Relay Agent** chuyển tiếp yêu cầu qua Router, và sau khi nhận IP (`yiaddr`) với thời hạn thuê **Lease Time = `8 giờ`**, máy trạm bắt đầu gửi **Unicast `DHCP Request`** để gia hạn (`Renew`) tại mốc nào?',
      options: [
        {
          label: 'A',
          text: String.raw`Trường ` + '`giaddr`' + String.raw`; máy trạm gửi Unicast ` + '`DHCP Request`' + String.raw` tại mốc ` + '`4 giờ`' + String.raw` ($T_1 = 50\%$ Lease Time).`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Trường ` + '`chaddr`' + String.raw`; máy trạm chờ hết hẳn ` + '`8 giờ`' + String.raw` ($100\%$ Lease Time) rồi mới gửi ` + '`DHCP Discover`' + String.raw` lại.`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trường `yiaddr`; máy trạm gửi `DHCP Release` tại mốc `4 giờ` rồi xin IP mới.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Trường ` + '`xid`' + String.raw`; máy trạm gửi Broadcast ` + '`DHCP Offer`' + String.raw` tại mốc ` + '`7 giờ`' + String.raw` ($T_2 = 87.5\%$).`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Router chặn Broadcast nên cần **DHCP Relay Agent**, ghi địa chỉ IP giao diện của nó vào trường `giaddr` (khác `chaddr` = MAC client, `yiaddr` = IP cấp cho client, `xid` = Transaction ID).',
        String.raw`Mốc gia hạn chuẩn: $T_1 = 50\%$ Lease Time ($4$ giờ) gửi Unicast ` + '`DHCP Request`' + String.raw` (Renew); nếu thất bại mới đến $T_2 = 87.5\%$ ($7$ giờ) gửi Broadcast ` + '`DHCP Request`' + String.raw` (Rebind).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            String.raw`**Chọn A:** Trường ` + '`giaddr`' + String.raw` lưu IP của DHCP Relay Agent giúp chuyển tiếp bản tin DHCP giữa các subnet; tại $T_1 = 50\% \times 8 = 4$ giờ, Client gửi Unicast ` + '`DHCP Request`' + String.raw` để Renew trực tiếp với server đã cấp IP. Loại **B** (` + '`chaddr`' + String.raw` là MAC client và sai mốc gia hạn), **C** (` + '`DHCP Release`' + String.raw` dùng để trả lại IP khi ngắt mạng), **D** (Client không gửi ` + '`DHCP Offer`' + String.raw`).`,
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q11',
      number: 11,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'An sử dụng ứng dụng **Mail Reader trên máy tính cá nhân** để soạn và đẩy email lên Mail Server của mình gửi cho Bình. Bình mở trình duyệt **Webmail** để đọc email từ Mail Server của Bình. Chuỗi giao thức trên 3 chặng `(An → Mail Server An → Mail Server Bình → Trình duyệt Bình)` và dấu hiệu kết thúc phần thân thư của giao thức chuyển tiếp giữa hai Mail Server là gì?',
      options: [
        {
          label: 'A',
          text: '`HTTP/HTTPS → SMTP (TCP 25) → IMAP (TCP 143)`; kết thúc thân thư bằng lệnh `END`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`SMTP (TCP 25) → HTTP/HTTPS → POP3 (TCP 110)`; kết thúc thân thư bằng dòng trống kép.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`SMTP (TCP 25/587) → SMTP (TCP 25) → HTTP/HTTPS`; kết thúc thân thư SMTP bằng chuỗi `CRLF.CRLF` (dòng chỉ gồm dấu chấm `.`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`SMTP (UDP 25) → SMTP (UDP 25) → HTTP/HTTPS`; kết thúc thân thư bằng lệnh `QUIT`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chặng 1: An dùng ứng dụng Mail Reader đẩy thư lên Mail Server gửi bằng **SMTP (`TCP 25/587`)**. Chặng 2: giữa hai Mail Server luôn dùng **SMTP (`TCP 25`)** kết thúc thân thư bằng `CRLF.CRLF`.',
        'Chặng 3: Bình đọc thư qua trình duyệt Webmail nên giao tiếp với Mail Server nhận bằng **HTTP/HTTPS**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C:** Mail Reader gửi thư qua **SMTP (`TCP 25/587`)**; truyền thư giữa hai Mail Server luôn dùng **SMTP (`TCP 25`)** với dấu hiệu kết thúc phần thân là `CRLF.CRLF`; Bình đọc trên trình duyệt Webmail dùng **HTTP/HTTPS**. Loại **A** (nhầm chiều Webmail/Mail Reader và sai ký hiệu `END`), **B** (giữa hai Mail Server không dùng HTTP và Bình dùng Webmail), **D** (SMTP chạy TCP, không phải UDP, và `QUIT` là lệnh đóng phiên chứ không phải kết thúc thân thư).',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q12',
      number: 12,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Phòng CNTT của trường triển khai đồng thời 2 cơ chế bảo vệ và tối ưu mạng: **(I)** hệ thống trung gian tự động chuyển hướng lưu lượng Web của sinh viên để lưu cache và che giấu IP nội bộ mà **không yêu cầu sinh viên cấu hình tay trên trình duyệt**; **(II)** hệ thống áp dụng quy tắc chặn toàn bộ lưu lượng vào cổng `TCP 23` (Telnet) ở tầng 3/4 và kiểm tra lọc nội dung HTTP ở tầng 7. Hai giải pháp này lần lượt là gì?',
      options: [
        { label: 'A', text: '(I) Packet-Filtering Firewall · (II) NAT tĩnh', isCorrect: false },
        { label: 'B', text: '(I) NAT Router · (II) Transparent Proxy', isCorrect: false },
        { label: 'C', text: '(I) Proxy thủ công · (II) Switch tầng 2', isCorrect: false },
        {
          label: 'D',
          text: '(I) Transparent Proxy Server · (II) Firewall (kết hợp Packet Filter L3/L4 và Application Firewall L7)',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt từ khóa: trung gian + lưu cache + ẩn IP + **không cần người dùng cấu hình** = **Transparent Proxy**.',
        'Lọc/chặn lưu lượng theo quy tắc bảo mật ở L3/L4 (IP/Port) và L7 (ứng dụng) = **Firewall**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D:** Theo bảng phân biệt Firewall – Proxy – NAT (`chapter2.ts` / `Tong_hop` Phần 9), **Transparent Proxy** tự động chuyển hướng lưu lượng qua Proxy mà không cần cấu hình trình duyệt client, còn **Firewall** đảm nhiệm lọc lưu lượng ở tầng 3/4 (IP/Port/Flags) và tầng 7 (Application Firewall). Loại **A, B, C** do gán nhầm chức năng giữa NAT, Switch, Proxy và Firewall.',
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 3 (Câu 13–18) ---------------------
    {
      id: 'mock-csc10008-e3-q13',
      number: 13,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Máy chủ `198.51.100.20` chạy đồng thời dịch vụ DNS (`UDP 53`) và Web HTTPS (`TCP 443`). Trên máy khách `H1` (`192.168.50.10`) có **2 tab trình duyệt** lần lượt mở cổng nguồn `52100` và `52101`; trên máy khách `H2` (`192.168.50.11`) có **1 tab trình duyệt** cũng tình cờ mở cổng nguồn `52100`. Cả 3 luồng đồng thời gửi truy vấn DNS tới cổng `53` và mở kết nối HTTPS tới cổng `443` của máy chủ. Khi phân kênh (demultiplexing) tại máy chủ, phát biểu nào sau đây **ĐÚNG**?',
      options: [
        {
          label: 'A',
          text: 'Cả 3 luồng DNS cùng đi vào **1 UDP socket duy nhất** (2-tuple); còn 3 luồng HTTPS đi vào **3 TCP connection socket riêng biệt** (3 bộ 4-tuple phân biệt nhau về `Src IP` hoặc `Src Port`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Do 2 tab trên `H1` có cùng `Src IP` nên gộp thành 1 TCP socket; tổng cộng máy chủ chỉ tạo 1 UDP socket và 2 TCP connection socket.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'UDP phân kênh bằng bộ 4-tuple nên máy chủ tạo 3 UDP socket riêng cho 3 luồng DNS và 3 TCP connection socket cho HTTPS.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Tab 1 của `H1` và tab của `H2` bị xung đột và hủy bỏ kết nối HTTPS do dùng chung số hiệu cổng nguồn `52100`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'UDP socket định danh bởi **2-tuple `(Dst IP, Dst Port)`** → cả 3 luồng DNS cùng đích `(198.51.100.20, 53)` nên vào chung **1 UDP socket**.',
        'TCP connection socket định danh bởi **4-tuple `(Src IP, Src Port, Dst IP, Dst Port)`** → 3 luồng tạo 3 bộ 4-tuple hoàn toàn khác nhau: `(H1, 52100, S, 443)`, `(H1, 52101, S, 443)`, `(H2, 52100, S, 443)` → **3 TCP socket riêng biệt**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A:** UDP chỉ dựa vào `(Dst IP, Dst Port)` nên 1 UDP socket phục vụ cả 3 luồng; TCP dựa vào bộ 4 thành phần nên 2 tab của `H1` tách nhau nhờ khác `Src Port` (`52100` vs `52101`), còn tab `H1:52100` và `H2:52100` tách nhau nhờ khác `Src IP`, tạo đúng **3 TCP connection socket**. Loại **B, C, D** do nhầm quy tắc 2-tuple của UDP và 4-tuple của TCP.',
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q14',
      number: 14,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong lập trình mạng dùng giao diện Socket (Stream Socket cho TCP và Datagram Socket cho UDP), trình tự gọi hàm chuẩn phía **TCP Server** trước khi đóng kết nối là gì, và địa chỉ định danh một tiến trình mạng gồm những thành phần nào?',
      options: [
        {
          label: 'A',
          text: '`socket() → connect() → send()/recv() → close()`; định danh bởi `(MAC, Port)`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`socket() → bind() → recvfrom()/sendto() → close()`; định danh bởi duy nhất địa chỉ `IP`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`socket() → bind() → listen() → accept() → recv()/send() → close()`; định danh bởi cặp `(IP Address, Port 16-bit)`.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`socket() → listen() → bind() → accept() → recv()/send() → close()`; định danh bởi cặp `(IP Address, Port 8-bit)`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'TCP Server phải tạo socket → gán địa chỉ (`bind`) → lắng nghe (`listen`) → chấp nhận kết nối (`accept`) tạo connectionSocket riêng.',
        'Định danh tiến trình mạng gồm Địa chỉ IP (xác định host) + Số hiệu Port 16-bit (`0..65535`, xác định tiến trình).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C:** Khớp chính xác vòng đời TCP Server trong `chapter2.ts` / `review.ts` và quy tắc định danh tiến trình `(IP, Port 16-bit)`. Loại **A** (trình tự của TCP Client và sai MAC), **B** (trình tự của UDP Server và thiếu Port), **D** (đảo ngược `listen()` trước `bind()` và sai độ dài Port là 16-bit, không phải 8-bit).',
        },
      ],
      relatedTopicId: 'CSC10008-review-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q15',
      number: 15,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một giao thức truyền tin cậy kiểu ống dẫn (Pipelining) dùng trường số thứ tự $k = 4\ \text{bit}$ và kích thước cửa sổ $N = 6$. Bên gửi phát liên tiếp các gói ` + '`pkt 0..5`' + String.raw`; giả sử ` + '`pkt 0, pkt 1`' + String.raw` đã được xác nhận đúng, ` + '`pkt 2`' + String.raw` bị mất trên mạng, còn ` + '`pkt 3, pkt 4, pkt 5`' + String.raw` đến nơi nguyên vẹn. Mô tả nào **ĐÚNG** về hành vi của **Go-Back-N (GBN)** so với **Selective Repeat (SR)** và giới hạn cửa sổ tối đa của SR với $k = 4\ \text{bit}$?`,
      options: [
        {
          label: 'A',
          text: String.raw`GBN đệm ` + '`pkt 3, 4, 5`' + String.raw` và chỉ gửi lại ` + '`pkt 2`' + String.raw`; SR hủy ` + '`pkt 3, 4, 5`' + String.raw` và gửi lại ` + '`pkt 2..5`' + String.raw`; $N_{\max,\text{SR}} = 15$.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`GBN hủy ` + '`pkt 3, 4, 5`' + String.raw` (trả lại ` + '`ACK 1`' + String.raw` trùng lặp) và timeout gửi lại ` + '`pkt 2, 3, 4, 5`' + String.raw`; SR đệm ` + '`pkt 3, 4, 5`' + String.raw` (trả individual ACK ` + '`3, 4, 5`' + String.raw`) và timeout chỉ gửi lại ` + '`pkt 2`' + String.raw`; $N_{\max,\text{SR}} = 8$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`GBN hủy ` + '`pkt 3, 4, 5`' + String.raw` và chỉ gửi lại ` + '`pkt 2`' + String.raw`; SR đệm ` + '`pkt 3, 4, 5`' + String.raw` và chỉ gửi lại ` + '`pkt 2`' + String.raw`; $N_{\max,\text{SR}} = 16$.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Cả GBN và SR đều chỉ dùng 1 timer duy nhất và đều cho phép $N \le 2^k - 1 = 15$.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'GBN không có receiver buffer nên hủy mọi gói out-of-order, trả Cumulative ACK của gói đúng lớn nhất (`ACK 1`), timeout gửi lại toàn bộ `2..5`.',
        String.raw`SR đệm gói sai thứ tự, trả Individual ACK từng gói, timeout chỉ gửi lại gói ` + '`pkt 2`' + String.raw`, và giới hạn $N_{\max,\text{SR}} = 2^{k-1} = 2^3 = 8$.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content: String.raw`**Chọn B:** GBN dùng Cumulative ACK, 1 timer và không đệm bên nhận; SR dùng Individual ACK, $N$ timer logic, có đệm bên nhận và ràng buộc $N \le 2^{4-1} = 8$ để tránh SR Dilemma. Loại **A** (đảo ngược GBN và SR, sai $N_{\max,\text{SR}}$), **C** (GBN timeout phải gửi lại cả ` + '`2..5`' + String.raw`, sai $N_{\max,\text{SR}}$), **D** (SR dùng $N$ timer và $N \le 8$, không phải $15$).`,
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q16',
      number: 16,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Trên một kết nối TCP đã thiết lập, Host A gửi liên tiếp 3 segment tới Host B: Segment 1 (` + '`Seq = 501`' + String.raw`, payload $300\ \text{bytes}$), Segment 2 (` + '`Seq = 801`' + String.raw`, payload $250\ \text{bytes}$) và Segment 3 (` + '`Seq = 1051`' + String.raw`, payload $150\ \text{bytes}$). Biết Segment 1 đến đúng và Host B phản hồi kèm $120\ \text{bytes}$ dữ liệu (` + '`Seq = 2001`' + String.raw`), sau đó **Segment 2 bị mất**, còn Segment 3 đến được Host B. Bộ ba giá trị: **(1) ` + '`Ack`' + String.raw` của B sau Segment 1**, **(2) ` + '`Ack`' + String.raw` của A xác nhận $120\ \text{bytes}$ từ B**, và **(3) ` + '`Ack`' + String.raw` của B gửi ngay sau khi nhận Segment 3** lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: '`800`, `2120`, `1201`', isCorrect: false },
        { label: 'B', text: '`801`, `2121`, `1201`', isCorrect: false },
        { label: 'C', text: '`801`, `2121`, `1051`', isCorrect: false },
        { label: 'D', text: '`801`, `2121`, `801`', isCorrect: true },
      ],
      thinkingSteps: [
        'TCP dùng số học byte-stream và Cumulative ACK: `Ack` luôn là số thứ tự của **byte tiếp theo mong đợi**.',
        'Seg 1 (`501..800`) → `Ack = 501 + 300 = 801`; dữ liệu của B (`2001..2120`) → `Ack = 2001 + 120 = 2121`; Seg 2 (`801..1050`) bị mất nên khi Seg 3 đến, B đệm lại nhưng vẫn gửi Duplicate `Ack = 801`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Truy vết số học Seq/Ack (Đáp án D)',
          items: [
            '**(1)** Nhận Segment 1 (`Seq = 501`, `300 B`, byte `501..800`) → B gửi **`Ack = 801`**.',
            '**(2)** B gửi `Seq = 2001`, `120 B` (byte `2001..2120`) → A xác nhận **`Ack = 2121`**.',
            '**(3)** Segment 2 (`801..1050`) bị mất nên khi Segment 3 (`1051..1200`) tới, do TCP dùng Cumulative ACK, B vẫn phải phản hồi **`Ack = 801`** (chỉ khi nhận bù Segment 2 mới nhảy lên `1201`). Loại **A** (nhầm byte cuối thay vì byte tiếp theo), **B** và **C** (nhầm TCP dùng Individual ACK).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q17',
      number: 17,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Xét cơ chế **Kiểm soát luồng (Flow Control)** của một phiên TCP có kích thước bộ đệm nhận $\text{RcvBuffer} = 8192\ \text{bytes}$. Tại thời điểm hiện tại, phía nhận có $\text{LastByteRcvd} = 5400$ và ứng dụng đã đọc tới $\text{LastByteRead} = 2200$; phía gửi có $\text{LastByteSent} = 6400$ và $\text{LastByteAcked} = 5400$ (bỏ qua tắc nghẽn mạng). Giá trị ` + '`rwnd`' + String.raw` mà bên nhận quảng bá và số byte tối đa bên gửi có thể phát thêm ngay lập tức lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: String.raw`$\text{rwnd} = 4992\ \text{bytes}$; gửi thêm tối đa $3992\ \text{bytes}$.`, isCorrect: true },
        { label: 'B', text: String.raw`$\text{rwnd} = 4992\ \text{bytes}$; gửi thêm tối đa $4992\ \text{bytes}$.`, isCorrect: false },
        { label: 'C', text: String.raw`$\text{rwnd} = 3200\ \text{bytes}$; gửi thêm tối đa $2200\ \text{bytes}$.`, isCorrect: false },
        { label: 'D', text: String.raw`$\text{rwnd} = 5992\ \text{bytes}$; gửi thêm tối đa $4992\ \text{bytes}$.`, isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Tính phần trống bộ đệm nhận: $\text{rwnd} = 8192 - (5400 - 2200) = 8192 - 3200 = 4992\ \text{bytes}$.`,
        String.raw`Trừ số byte đang bay chưa được ACK ($\text{InFlight} = 6400 - 5400 = 1000\ \text{bytes}$) để tìm lượng được phép gửi thêm: $4992 - 1000 = 3992\ \text{bytes}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Kiểm soát luồng TCP (Đáp án A)',
          formula: String.raw`\begin{aligned}
\text{rwnd} &= \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead}) = 8192 - 3200 = 4992\ \text{bytes} \\
\text{InFlight} &= 6400 - 5400 = 1000\ \text{bytes} \implies \text{CanSend} = 4992 - 1000 = 3992\ \text{bytes}
\end{aligned}`,
          condition: 'Chọn A. Loại B (quên trừ 1000 bytes in-flight), C (nhầm rwnd bằng lượng dữ liệu đang nằm trong buffer), D (tính sai phép trừ).',
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q18',
      number: 18,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        String.raw`Trong quá trình **đóng kết nối TCP 4 bước (4-Way Teardown)** của kênh full-duplex: (1) Client gọi ` + '`close()`' + String.raw` gửi ` + '`FIN=1, Seq=900`' + String.raw`; (2) Server trả ` + '`ACK=1, Ack=901`' + String.raw`; (3) sau khi gửi nốt dữ liệu, Server gọi ` + '`close()`' + String.raw` gửi ` + '`FIN=1, Seq=1500`' + String.raw`; (4) Client gửi ` + '`ACK`' + String.raw` cuối cùng. Trạng thái của **Server sau bước (2)**, giá trị **` + '`Ack`' + String.raw` ở bước (4)**, và lý do Client phải chờ ở trạng thái **` + '`TIME_WAIT`' + String.raw`** ($2 \times \text{MSL}$) trước khi về ` + '`CLOSED`' + String.raw` là gì?`,
      options: [
        {
          label: 'A',
          text: 'Server vào `FIN_WAIT_2`; bước (4) mang `Ack = 1500`; `TIME_WAIT` để Server kịp mở kết nối mới.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Server vào `CLOSE_WAIT` (vẫn gửi được dữ liệu còn lại); bước (4) mang `Ack = 1501`; `TIME_WAIT` để kịp gửi lại `ACK` cuối nếu bị mất và để các segment trễ cũ hết hạn trên mạng.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Server vào `CLOSED` ngay lập tức; bước (4) mang `Ack = 1501`; `TIME_WAIT` để tăng gấp đôi `cwnd`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Server vào `LAST_ACK`; bước (4) mang `Ack = 901`; `TIME_WAIT` chỉ áp dụng cho giao thức UDP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Sau bước 2: Client ở `FIN_WAIT_2`, còn Server ở **`CLOSE_WAIT`** (chiều Server → Client vẫn mở).',
        String.raw`Cờ ` + '`FIN`' + String.raw` ở bước 3 (` + '`Seq = 1500`' + String.raw`) tiêu tốn 1 số thứ tự → bước 4 mang ` + '`Ack = 1501`' + String.raw`, Client vào ` + '`TIME_WAIT`' + String.raw` ($2 \times \text{MSL}$).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            String.raw`**Chọn B:** Theo Slide VN 60 & Eng 3-147 (` + '`chapter3.ts`' + String.raw`), Server chuyển sang ` + '`CLOSE_WAIT`' + String.raw` sau khi xác nhận ` + '`FIN`' + String.raw` của Client; cờ ` + '`FIN (Seq=1500)`' + String.raw` tốn 1 số thứ tự nên ` + '`ACK`' + String.raw` cuối mang ` + '`Ack = 1501`' + String.raw`; Client chờ ` + '`TIME_WAIT`' + String.raw` ($2 \times \text{MSL}$) phòng trường hợp ` + '`ACK`' + String.raw` cuối bị mất khiến Server gửi lại ` + '`FIN`' + String.raw`, đồng thời tránh gói tin cũ trùng cặp port. Loại **A, C, D** do sai trạng thái TCP và quy tắc cộng 1 cho ` + '`FIN`' + String.raw`.`,
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 4 (Câu 19–24) ---------------------
    {
      id: 'mock-csc10008-e3-q19',
      number: 19,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một **IPv4 Datagram** có tổng chiều dài ` + '`Total Length = 3620 bytes`' + String.raw` (IP Header chuẩn $20\ \text{bytes}$, không có IP Options) đi qua một router sang liên kết có ` + '`MTU = 1420 bytes`' + String.raw`. Gói tin được phân thành bao nhiêu mảnh, và bộ thông số ` + '`(Total Length, Data, MF, Fragment Offset)`' + String.raw` của **mảnh cuối cùng** là bao nhiêu?`,
      options: [
        {
          label: 'A',
          text: '`3` mảnh · Mảnh cuối: `(840, 820, MF = 0, Offset = 350)`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`3` mảnh · Mảnh cuối: `(820, 800, MF = 1, Offset = 2800)`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`3` mảnh · Mảnh cuối: `(820, 800, MF = 0, Offset = 350)`',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`4` mảnh · Mảnh cuối: `(800, 780, MF = 0, Offset = 350)`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Trừ $20\ \text{B}$ IP Header: $D = 3620 - 20 = 3600\ \text{B}$. Payload tối đa mỗi mảnh: $P_{\max} = \lfloor (1420 - 20)/8 \rfloor \times 8 = 1400\ \text{B}$ (chia hết cho 8: $1400/8 = 175$).`,
        String.raw`Chia $3600 = 1400 + 1400 + 800 \implies 3$ mảnh; mảnh cuối có ` + '`Data = 800`' + String.raw`, ` + '`Total Length = 820`' + String.raw`, ` + '`MF = 0`' + String.raw`, ` + '`Offset = 2800/8 = 350`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Bảng phân mảnh IPv4 (Datagram 3620B, MTU 1420B — Đáp án C)',
          headers: ['Mảnh', 'Data (B)', 'Total Length (Data + 20)', 'MF', 'Fragment Offset (đơn vị 8B)'],
          rows: [
            ['Mảnh 1', '`1400`', '`1420`', '`1`', '`0` (`0 / 8`)'],
            ['Mảnh 2', '`1400`', '`1420`', '`1`', '`175` (`1400 / 8`)'],
            ['**Mảnh 3 (cuối)**', '**`800`**', '**`820`**', '**`0`**', '**`350`** (`2800 / 8`)'],
          ],
          content:
            'Chọn **C**. Loại **A** (quên trừ 20B Header khỏi 3620B), **B** (sai `MF = 1` và quên chia Offset cho 8), **D** (sai số mảnh và kích thước mảnh cuối).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q20',
      number: 20,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quản trị viên chia mạng nội bộ **`172.16.40.0/23`** theo kỹ thuật **VLSM** (cấp phát nối tiếp từ nhu cầu lớn nhất xuống nhỏ nhất) cho 4 đơn vị: **Phòng R&D (`200 hosts`)**, **Phòng Kinh doanh (`60 hosts`)**, **Phòng Nhân sự (`12 hosts`)** và **Liên kết WAN Router–Router (`2 hosts`)**. Địa chỉ mạng con, Subnet Mask và địa chỉ Broadcast tối ưu của **Liên kết WAN (subnet thứ 4)** là gì?',
      options: [
        {
          label: 'A',
          text: '`172.16.41.80/29` (`255.255.255.248`) · Broadcast `172.16.41.87`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`172.16.41.76/30` (`255.255.255.252`) · Broadcast `172.16.41.79`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`172.16.41.80/30` (`255.255.255.252`) · Broadcast `172.16.41.84`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`172.16.41.80/30` (`255.255.255.252`) · Broadcast `172.16.41.83`',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Cấp nối tiếp từ lớn đến nhỏ: R&D (`200 hosts` → `/24`, `254 hosts`): `172.16.40.0/24` (`.40.0–.40.255`); Kinh doanh (`60 hosts` → `/26`, `62 hosts`): `172.16.41.0/26` (`.41.0–.41.63`); Nhân sự (`12 hosts` → `/28`, `14 hosts`): `172.16.41.64/28` (`.41.64–.41.79`).',
        String.raw`Liên kết WAN (` + '`2 hosts`' + String.raw`): $2^2 - 2 = 2 \ge 2 \implies$ ` + '`/30`' + String.raw` (block $4$, Mask ` + '`255.255.255.252`' + String.raw`): bắt đầu ngay sau ` + '`.79`' + String.raw` là ` + '`172.16.41.80/30`' + String.raw`, Broadcast ` + '`172.16.41.83`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D:** Phân bổ VLSM không chồng lấn trên `172.16.40.0/23`: (1) R&D dùng `172.16.40.0/24`, (2) Kinh doanh dùng `172.16.41.0/26` (`.0–.63`), (3) Nhân sự dùng `172.16.41.64/28` (`.64–.79`), nên (4) Liên kết WAN (`2 hosts`) lấy tối ưu **`172.16.41.80/30`** (`255.255.255.252`), dải host `.81–.82`, Broadcast **`172.16.41.83`**. Loại **A** (`/29` lãng phí IP), **B** (chồng lấn vào cuối dải Nhân sự `.64–.79`), **C** (`.84` là NetID của khối `/30` kế tiếp, không phải Broadcast).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q21',
      number: 21,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Cho địa chỉ IPv4 CIDR **`198.51.100.140/26`**. Địa chỉ mạng (**Network ID**), địa chỉ **Broadcast**, số host khả dụng, và nhận xét xem địa chỉ `198.51.100.190/26` có thuộc **cùng subnet** hay không là phương án nào?',
      options: [
        {
          label: 'A',
          text: 'NetID `198.51.100.128/26`, Broadcast `198.51.100.191`, `64` hosts; khác subnet với `.190`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'NetID `198.51.100.128/26`, Broadcast `198.51.100.191`, `62` hosts; cùng subnet với `.190`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'NetID `198.51.100.128/26`, Broadcast `198.51.100.159`, `30` hosts; khác subnet với `.190`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'NetID `198.51.100.0/26`, Broadcast `198.51.100.255`, `62` hosts; cùng subnet với `.190`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Prefix ` + '`/26`' + String.raw` → Mask ` + '`255.255.255.192`' + String.raw`, bước nhảy octet 4 là $256 - 192 = 64$ (các mạng con ` + '`.0`' + String.raw`, ` + '`.64`' + String.raw`, ` + '`.128`' + String.raw`, ` + '`.192`' + String.raw`).`,
        String.raw`Vì $128 \le 140, 190 \le 191$ nên cả hai đều thuộc mạng ` + '`198.51.100.128/26`' + String.raw` (Broadcast ` + '`.191`' + String.raw`, số host $2^6 - 2 = 62$).`,
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B:** Với `/26`, khối địa chỉ chứa `.140` là `198.51.100.128` đến `198.51.100.191` (`62` host khả dụng `.129–.190`). Địa chỉ `.190` chính là host cuối cùng của cùng subnet này. Loại **A** (quên trừ 2 ở số host và sai cùng subnet), **C** (nhầm block size của `/27` = 32), **D** (nhầm dải `/24`).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q22',
      number: 22,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát sơ đồ dịch địa chỉ **NAT/PAT** bên dưới: máy trạm LAN `192.168.50.12` (cổng nguồn `4102`) gửi yêu cầu HTTP tới Web Server `198.51.100.80:80` qua NAT Router có địa chỉ WAN **`138.76.29.7`**. NAT cấp cổng WAN `6005` trong NAT Translation Table. Bộ `(Src IP:Port → Dst IP:Port)` của gói tin tại **Bước 2 (ra Internet)** và **Bước 4 (phản hồi vào LAN tới máy trạm)** lần lượt là gì?',
      promptDiagram: `flowchart LR
    H["Host LAN 192.168.50.12:4102"] -->|"Buoc 1 (LAN->NAT)"| N["NAT Router WAN 138.76.29.7 (Map 6005 <-> 4102)"]
    N -->|"Buoc 2 (NAT->WAN)"| S["Web Server 198.51.100.80:80"]
    S -.->|"Buoc 3 (WAN->NAT)"| N
    N -.->|"Buoc 4 (NAT->LAN)"| H`,
      options: [
        {
          label: 'A',
          text: 'Bước 2: `138.76.29.7:6005 → 198.51.100.80:80` · Bước 4: `198.51.100.80:80 → 192.168.50.12:4102`',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Bước 2: `192.168.50.12:6005 → 198.51.100.80:80` · Bước 4: `138.76.29.7:6005 → 192.168.50.12:4102`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Bước 2: `138.76.29.7:4102 → 198.51.100.80:80` · Bước 4: `198.51.100.80:80 → 138.76.29.7:6005`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Bước 2: `138.76.29.7:6005 → 138.76.29.7:80` · Bước 4: `198.51.100.80:6005 → 192.168.50.12:4102`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chiều đi ra (Bước 2): NAT chỉ thay cặp **Source** `(192.168.50.12:4102) → (138.76.29.7:6005)`, giữ nguyên Destination Web Server.',
        'Chiều đi về (Bước 4): NAT tra bảng chỉ thay cặp **Destination** `(138.76.29.7:6005) → (192.168.50.12:4102)`, giữ nguyên Source `198.51.100.80:80`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A:** Bước 2 thay nguồn bằng `(WAN IP, WAN Port) = 138.76.29.7:6005`; Bước 3 server trả về `198.51.100.80:80 → 138.76.29.7:6005`; Bước 4 NAT dịch ngược đích về `192.168.50.12:4102` và giữ nguyên địa chỉ nguồn của Web Server. Loại **B, C, D** do giữ nhầm Private IP/Port hoặc sửa sai địa chỉ Web Server.',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q23',
      number: 23,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Kỹ sư mạng chạy lệnh **`traceroute`** từ máy trạm `192.168.50.12` tới máy chủ `198.51.100.80` (đi qua 3 router trung gian). Khi gói dò đầu tiên (`TTL = 1`) chạm Router 1 và khi gói dò thứ tư (`TTL = 4`, gửi tới cổng UDP không tồn tại) chạm máy chủ đích, hai bản tin **ICMP** phản hồi về máy nguồn lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: 'Router 1 trả `ICMP Type 8 (Echo Request)`; máy đích trả `ICMP Type 0 (Echo Reply)`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Router 1 trả `ICMP Type 3 Code 3 (Port Unreachable)`; máy đích trả `ICMP Type 11 Code 0 (TTL Expired)`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Cả Router 1 và máy đích đều trả `ICMP Type 11 Code 0 (TTL Expired)`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Router 1 trả `ICMP Type 11 Code 0 (TTL Expired)`; máy đích trả `ICMP Type 3 Code 3 (Port Unreachable)`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        '`traceroute` tăng dần `TTL = 1, 2, 3, ...`: tại mỗi router trung gian `TTL` giảm về `0` → gửi **ICMP Type 11 Code 0 (TTL Expired)**.',
        'Khi chạm đích với cổng UDP không mở, máy đích báo kết thúc bằng **ICMP Type 3 Code 3 (Port Unreachable)**.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D:** Router 1 giảm `TTL = 1` về `0` nên hủy gói và gửi **ICMP Type 11 Code 0**; máy đích không có tiến trình lắng nghe cổng UDP dò nên trả **ICMP Type 3 Code 3** để kết thúc `traceroute`. Loại **A** (cơ chế của `ping`), **B** (đảo ngược hai loại thông điệp), **C** (tại đích `TTL` chưa về 0 mà dừng bằng Port Unreachable).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q24',
      number: 24,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Dạng rút gọn **chuẩn và hợp lệ** của địa chỉ IPv6 **`2001:0db8:0050:0000:0000:0000:0000:0010`** là gì, và một Router trung gian xử lý thế nào khi nhận gói tin **IPv6** có kích thước lớn hơn MTU của liên kết đầu ra?',
      options: [
        {
          label: 'A',
          text: '`2001:db8:5::1`; Router tự phân mảnh gói IPv6 thành các mảnh nhỏ rồi chuyển tiếp.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`2001:db8:50::10`; Router tự phân mảnh gói IPv6 và tính lại trường Header Checksum.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`2001:db8:50::10`; Router **không phân mảnh**, hủy gói và gửi thông điệp `ICMPv6 Packet Too Big` về máy nguồn.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`201:db8:50::10`; Router **không phân mảnh** và âm thầm chuyển tiếp gói bị cắt đuôi.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bỏ các số `0` **đứng đầu** mỗi nhóm (tuyệt đối giữ số `0` cuối của `0050 → 50` và `0010 → 10`!), thay 4 nhóm `0000` liên tiếp bằng 1 dấu `::` → `2001:db8:50::10`.',
        'Trong IPv6, Router không phân mảnh và không có Header Checksum; gói vượt MTU bị hủy kèm `ICMPv6 Packet Too Big`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn C:** Địa chỉ rút gọn đúng là **`2001:db8:50::10`** (bung ngược 4 nhóm tường minh + `::` thay cho 4 nhóm `0000` = đủ 8 nhóm). IPv6 cấm Router phân mảnh gói tin (chỉ máy nguồn phân mảnh) nên Router hủy gói và gửi `ICMPv6 Packet Too Big`. Loại **A** (bỏ nhầm số `0` cuối và sai phân mảnh), **B** (IPv6 không phân mảnh ở Router và không có Checksum), **D** (xóa nhầm số `0` giữa trong `2001`).',
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 5 (Câu 25–30) ---------------------
    {
      id: 'mock-csc10008-e3-q25',
      number: 25,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Tầng Liên kết dữ liệu sử dụng kỹ thuật phát hiện lỗi **CRC** với chuỗi sinh **` + '`G = 1101`' + String.raw`** ($r = 3$, tương ứng đa thức sinh $G(x) = x^3 + x^2 + 1$) để truyền chuỗi dữ liệu $6\ \text{bit}$ là **` + '`D = 101011`' + String.raw`**. Phần dư CRC $R$ ($3\ \text{bit}$) và khung bit gửi đi $T = D \parallel R$ lần lượt là bao nhiêu?`,
      options: [
        { label: 'A', text: '`R = 101`, `T = 101011101`', isCorrect: false },
        { label: 'B', text: '`R = 110`, `T = 101011110`', isCorrect: true },
        { label: 'C', text: '`R = 011`, `T = 101011011`', isCorrect: false },
        { label: 'D', text: '`R = 0110`, `T = 1010110110`', isCorrect: false },
      ],
      thinkingSteps: [
        String.raw`Chuỗi sinh ` + '`G = 1101`' + String.raw` dài 4 bit → bậc $r = 3$, thêm đúng 3 số ` + '`0`' + String.raw` vào sau ` + '`D`' + String.raw`: ` + '`101011000`' + String.raw` (loại ngay D có 4 bit dư).`,
        'Chia modulo-2 (phép XOR không mượn) `101011000` cho `1101` đến hết bit để thu 3 bit dư `R`.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Truy vết phép chia modulo-2 (XOR) `101011000` cho `G = 1101` (Đáp án B)',
          headers: ['Bước', 'Đoạn 4 bit', 'XOR với `1101`', 'Kết quả', 'Hạ bit tiếp theo'],
          rows: [
            ['1', '`1010`', '`1101`', '`0111`', 'Hạ `1` → `1111`'],
            ['2', '`1111`', '`1101`', '`0010`', 'Hạ `1, 0` → `1010`'],
            ['3', '`1010`', '`1101`', '`0111`', 'Hạ `0` → `1110`'],
            ['4', '`1110`', '`1101`', '`0011`', 'Hạ `0` cuối → `0110` (dừng, lấy 3 bit cuối **`110`**)'],
          ],
          content:
            String.raw`Chọn **B** (` + '`R = 110`' + String.raw`, ` + '`T = 101011110`' + String.raw`). Kiểm chứng: chia ` + '`101011110`' + String.raw` cho ` + '`1101`' + String.raw` theo XOR cho số dư ` + '`000`' + String.raw`. Loại **A, C** (tính sai XOR hoặc trừ có mượn), **D** (thêm nhầm 4 bit thay vì $r = 3$ bit).`,
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q26',
      number: 26,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Dùng **Mã Hamming $(7, 4)$ theo quy ước Chẵn (Even Parity)** đánh số vị trí ` + '`1..7`' + String.raw` từ trái sang phải (` + '`p1, p2, d3, p4, d5, d6, d7`' + String.raw`), hãy mã hóa chuỗi dữ liệu $4\ \text{bit}$ **` + '`1011`' + String.raw`**. Bộ 3 bit parity $(p_1, p_2, p_4)$ và từ mã $7\ \text{bit}$ gửi đi lần lượt là gì?`,
      options: [
        { label: 'A', text: '`(p1, p2, p4) = (0, 1, 0)` · Từ mã `0110011`', isCorrect: true },
        { label: 'B', text: '`(p1, p2, p4) = (1, 0, 1)` · Từ mã `1011011`', isCorrect: false },
        { label: 'C', text: '`(p1, p2, p4) = (0, 0, 1)` · Từ mã `0011011`', isCorrect: false },
        { label: 'D', text: '`(p1, p2, p4) = (1, 1, 0)` · Từ mã `1110011`', isCorrect: false },
      ],
      thinkingSteps: [
        'Xếp dữ liệu `1011` vào các ô không phải lũy thừa 2: `d3 = 1, d5 = 0, d6 = 1, d7 = 1`.',
        String.raw`Tính Even Parity theo quy tắc lấy $k$ bỏ $k$: ` + '`p1`' + String.raw` (` + '`3,5,7`' + String.raw` → ` + '`1,0,1`' + String.raw` chẵn → ` + '`0`' + String.raw`); ` + '`p2`' + String.raw` (` + '`3,6,7`' + String.raw` → ` + '`1,1,1`' + String.raw` lẻ → ` + '`1`' + String.raw`); ` + '`p4`' + String.raw` (` + '`5,6,7`' + String.raw` → ` + '`0,1,1`' + String.raw` chẵn → ` + '`0`' + String.raw`).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Mã hóa Hamming(7,4) Even Parity cho `1011` (Đáp án A)',
          items: [
            'Đặt `d3 = 1, d5 = 0, d6 = 1, d7 = 1`.',
            '`p1` (vị trí `1,3,5,7`): `d3 + d5 + d7 = 1 + 0 + 1 = 2` (chẵn) → `p1 = 0`.',
            '`p2` (vị trí `2,3,6,7`): `d3 + d6 + d7 = 1 + 1 + 1 = 3` (lẻ) → `p2 = 1`.',
            '`p4` (vị trí `4,5,6,7`): `d5 + d6 + d7 = 0 + 1 + 1 = 2` (chẵn) → `p4 = 0`. Ghép `1..7`: **`0110011`**. Loại **B** (nhầm sang Odd Parity), **C, D** (tính sai nhóm kiểm tra).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q27',
      number: 27,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Một Web Cache (Proxy Server) đang lưu bản sao tệp tài liệu ` + '`/docs/handbook.pdf`' + String.raw` kích thước $L = 2\,000\,000\ \text{bytes}$ ($16\ \text{Mbit}$). Đường truyền truy cập giữa Proxy và Origin Server có băng thông $R = 8\ \text{Mbps}$ và độ trễ vòng $\text{RTT} = 50\ \text{ms}$ (giả sử kết nối Persistent TCP tới Origin Server đã mở sẵn, bỏ qua kích thước HTTP Header và trễ trong mạng LAN). Khi Proxy gửi **Conditional GET** kèm ` + '`If-Modified-Since:`' + String.raw`, so sánh chính xác mã phản hồi và thời gian nhận phản hồi từ Origin Server giữa 2 tình huống **(I) tài nguyên chưa thay đổi** và **(II) tài nguyên đã được cập nhật** là gì?`,
      options: [
        {
          label: 'A',
          text: String.raw`(I) Trả ` + '`200 OK`' + String.raw` kèm toàn bộ thân tệp (tốn $2050\ \text{ms}$); (II) Trả ` + '`304 Not Modified`' + String.raw` (tốn $50\ \text{ms}$).`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`(I) Trả ` + '`304 Not Modified`' + String.raw` với phần thân rỗng (tốn $50\ \text{ms}$); (II) Trả ` + '`200 OK`' + String.raw` kèm thân tệp mới (tốn $300\ \text{ms}$ vì $L/R = 250\ \text{ms}$).`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`(I) Trả ` + '`304 Not Modified`' + String.raw` với phần thân rỗng (tiết kiệm $16\ \text{Mbit}$ băng thông access link, thời gian kiểm tra $\approx 50\ \text{ms}$); (II) Trả ` + '`200 OK`' + String.raw` kèm toàn bộ thân tệp mới (tốn $2050\ \text{ms}$).`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`(I) Trả ` + '`304 Not Modified`' + String.raw` kèm một nửa thân tệp để kiểm chứng (tốn $1050\ \text{ms}$); (II) Trả ` + '`200 OK`' + String.raw` kèm thân tệp mới (tốn $2050\ \text{ms}$).`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Nếu đối tượng **chưa đổi**, Origin Server trả ` + '`304 Not Modified`' + String.raw` và **không gửi lại Entity Body** → tiết kiệm toàn bộ $2\,000\,000\ \text{bytes} = 16\ \text{Mbit}$ trên access link, chỉ tốn $1\,\text{RTT} = 50\ \text{ms}$.`,
        String.raw`Nếu đối tượng **đã đổi**, Origin Server trả ` + '`200 OK`' + String.raw` kèm thân mới → tốn $1\,\text{RTT} + L/R = 50\ \text{ms} + \frac{2\,000\,000 \times 8}{8 \times 10^6}\ \text{s} = 0.05 + 2.00 = 2.05\ \text{s} = 2050\ \text{ms}$.`,
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'So sánh thời gian phản hồi Conditional GET: 304 Not Modified vs 200 OK (Đáp án C)',
          formula: String.raw`\begin{aligned}
T_{304} &\approx 1 \cdot \text{RTT} = 50\ \text{ms} \qquad (\text{body} = 0\ \text{bytes},\ \text{saved } 16\ \text{Mbit}) \\
T_{200} &= 1 \cdot \text{RTT} + \frac{L}{R} = 50\ \text{ms} + \frac{2\,000\,000 \times 8\ \text{bits}}{8 \times 10^6\ \text{bps}} = 50\ \text{ms} + 2000\ \text{ms} = 2050\ \text{ms}
\end{aligned}`,
          condition: 'Chọn C. Loại A (đảo ngược ý nghĩa 304 và 200), B (quên nhân 8 đổi Byte sang bit nên tính nhầm L/R = 250 ms), D (mã 304 luôn có Entity Body rỗng).',
        },
      ],
      pitfalls: [
        'Luôn nhân 8 để đổi `2,000,000 bytes` thành `16 Mbit` trước khi chia cho băng thông `8 Mbps`; nhớ mã `304 Not Modified` không bao giờ gửi lại phần thân object.',
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q28',
      number: 28,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Quan sát sơ đồ gửi gói IP từ Host A (`192.168.50.10`, MAC `AA-01`) sang Host B (`198.51.100.25`, MAC `BB-02`) qua Switch S1 và Router R (không NAT). Ban đầu bảng ARP của Host A đang rỗng. Host A phải dùng **ARP Request** hỏi địa chỉ MAC của thiết bị nào, và bộ `(Src MAC, Dst MAC, Src IP, Dst IP)` trên **Chặng 1 (A → S1 → R)** và **Chặng 2 (R → B)** lần lượt là gì?',
      promptDiagram: `flowchart LR
    A["Host A: 192.168.50.10 / MAC AA-01"] --- SW["Switch S1 (Layer 2)"]
    SW ---|"Chang 1"| R["Router R (Trai: 192.168.50.1 R1-AA | Phai: 198.51.100.1 R2-BB)"]
    R ---|"Chang 2"| B["Host B: 198.51.100.25 / MAC BB-02"]`,
      options: [
        {
          label: 'A',
          text: 'Hỏi MAC của Host B; Chặng 1: `(AA-01, BB-02, 192.168.50.10, 198.51.100.25)`; Chặng 2: `(R2-BB, BB-02, 198.51.100.1, 198.51.100.25)`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Hỏi MAC của Switch S1; Chặng 1: `(AA-01, R1-AA, 192.168.50.10, 192.168.50.1)`; Chặng 2: `(R2-BB, BB-02, 192.168.50.10, 198.51.100.25)`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Hỏi MAC của Default Gateway `192.168.50.1`; Chặng 1: `(AA-01, R2-BB, 192.168.50.10, 198.51.100.25)`; Chặng 2: `(R1-AA, BB-02, 192.168.50.10, 198.51.100.25)`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Hỏi MAC của Default Gateway `192.168.50.1` (`R1-AA`); Chặng 1: `(AA-01, R1-AA, 192.168.50.10, 198.51.100.25)`; Chặng 2: `(R2-BB, BB-02, 192.168.50.10, 198.51.100.25)`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Host A và Host B khác subnet (`192.168.50.0/24` vs `198.51.100.0/24`) nên ARP Request Broadcast chỉ gửi trong LAN để hỏi MAC của Default Gateway `192.168.50.1` (`R1-AA`).',
        'IP nguồn/đích giữ nguyên đầu–cuối qua Router (không NAT); MAC nguồn/đích đổi mới hoàn toàn ở mỗi chặng qua Router (Switch S1 không đổi MAC).',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn D:** A không thể ARP trực tiếp tới B vì Router chặn broadcast tầng 2, nên A hỏi ARP lấy MAC `R1-AA` của cổng trái Router R. Trên cả 2 chặng, `(Src IP, Dst IP) = (192.168.50.10, 198.51.100.25)` giữ nguyên; Chặng 1 dùng MAC `(AA-01 → R1-AA)` (Switch S1 giữ nguyên), Chặng 2 Router đóng Frame mới dùng MAC `(R2-BB → BB-02)`. Loại **A** (A không biết MAC của B và sai đổi IP), **B** (sai Dst IP = Gateway ở chặng 1), **C** (tráo ngược MAC hai cổng Router).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q29',
      number: 29,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một Ethernet Switch 4 cổng kết nối lần lượt với 4 máy: `H1` (cổng 1), `H2` (cổng 2), `H3` (cổng 3), `H4` (cổng 4). Ban đầu **Switch Table đang rỗng**. Xét 4 frame gửi nối tiếp nhau:\n1. `H2 → H4`\n2. `H4 → H2`\n3. `H1 → H4`\n4. `H2 → H3`\n\nHành động chuyển tiếp của Switch đối với 4 frame trên lần lượt là gì?',
      options: [
        {
          label: 'A',
          text: '(1) Flood ra cổng `1, 3, 4`; (2) Flood ra cổng `1, 2, 3`; (3) Forward ra cổng `4`; (4) Forward ra cổng `3`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '(1) Flood ra cổng `1, 3, 4`; (2) Forward ra cổng `2`; (3) Forward ra cổng `4`; (4) Flood ra cổng `1, 3, 4`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '(1) Forward ra cổng `4`; (2) Forward ra cổng `2`; (3) Forward ra cổng `4`; (4) Flood ra cổng `1, 3, 4`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '(1) Flood ra cổng `1, 2, 3, 4`; (2) Forward ra cổng `2`; (3) Flood ra cổng `2, 3, 4`; (4) Flood ra cổng `1, 3, 4`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Mỗi frame đến, Switch học `(Src MAC, cổng vào)` rồi tra `Dst MAC`: chưa có thì Flood mọi cổng trừ cổng vào, có rồi thì Forward đúng 1 cổng.',
        'Bảng sau từng bước: (1) `{H2:2}`, Flood `1,3,4`; (2) `{H2:2, H4:4}`, Forward `2`; (3) `{H2:2, H4:4, H1:1}`, Forward `4`; (4) `H3` chưa từng gửi frame nào nên vẫn chưa có trong bảng → Flood `1,3,4`.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn B:** (1) `H2 → H4`: học `(H2, 2)`, chưa biết `H4` → Flood `1, 3, 4`; (2) `H4 → H2`: học `(H4, 4)`, đã biết `(H2, 2)` → Forward cổng `2`; (3) `H1 → H4`: học `(H1, 1)`, đã biết `(H4, 4)` → Forward cổng `4`; (4) `H2 → H3`: `H3` chưa từng phát frame nên chưa được học → Flood `1, 3, 4`. Loại **A** (quên Switch đã học `H2` ở bước 1 và tưởng biết `H3`), **C** (bảng ban đầu rỗng không thể Forward bước 1), **D** (Flood không đẩy ngược ra cổng vào `2` và bước 3 đã biết `H4`).',
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q30',
      number: 30,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Trong kịch bản kinh điển **"A Day in the Life of a Web Page Request"**, một laptop mới bật nguồn và cắm cáp LAN trường học lần đầu (chưa có IP, bảng ARP và bộ nhớ đệm DNS đều rỗng), sau đó người dùng gõ `http://www.google.com` vào trình duyệt. Thứ tự chính xác của 5 giao thức diễn ra và lý do bước thứ 2 bắt buộc xảy ra trước bước thứ 3 là gì?',
      options: [
        {
          label: 'A',
          text: '`DHCP → ARP → DNS → TCP → HTTP`; vì sau khi DHCP cấp IP Gateway & IP DNS, laptop bắt buộc chạy **ARP** lấy MAC của Default Gateway mới đóng gói được Ethernet Frame đưa truy vấn DNS rời khỏi LAN.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '`DHCP → DNS → ARP → TCP → HTTP`; vì laptop phải biết IP của `www.google.com` trước rồi mới chạy ARP hỏi MAC của Google Web Server.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`ARP → DHCP → DNS → TCP → HTTP`; vì laptop phải dùng ARP lấy IP của máy mình trước khi liên lạc với DHCP Server.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`DHCP → ARP → TCP → DNS → HTTP`; vì truy vấn DNS bắt buộc mở kết nối TCP tới Google Web Server trước khi phân giải tên miền.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Chuỗi chuẩn `Linkandlayers.pdf`: (1) `DHCP` xin IP, Mask, Gateway IP, DNS IP → (2) `ARP` hỏi MAC của Default Gateway → (3) `DNS` phân giải tên miền → (4) `TCP` bắt tay 3 bước → (5) `HTTP` GET/Reply.',
      ],
      solutionSteps: [
        {
          type: 'text',
          content:
            '**Chọn A:** Không có IP trước thì không thể gửi gói IP, nên **DHCP** chạy đầu tiên; có IP Local DNS rồi nhưng Local DNS nằm ngoài mạng con nên bắt buộc phải dùng **ARP** tìm MAC của Default Gateway trước khi gửi gói **DNS**, sau đó mới bắt tay **TCP** và tải trang bằng **HTTP**. Loại **B** (chưa có MAC Gateway thì gói DNS không thể đóng Frame gửi đi), **C** (ARP không cấp IP), **D** (chưa biết IP Web Server thì không thể mở TCP tới Web Server).',
        },
      ],
      pitfalls: [
        'Bẫy tinh vi nhất là đáp án B (`DHCP → DNS → ARP`): hãy nhớ ngay cả gói tin DNS cũng cần Ethernet Frame mang `Dst MAC = Gateway`!',
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // =========================================================================
    // PHẦN II — TRẮC NGHIỆM NHIỀU LỰA CHỌN (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)
    // =========================================================================

    // --------------------- CHƯƠNG 1 (Câu 31–39) ---------------------
    {
      id: 'mock-csc10008-e3-q31',
      number: 31,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc phân cấp Internet, phân biệt Routing–Forwarding và các mốc lịch sử mạng máy tính:',
      options: [
        {
          label: 'A',
          text: 'Internet tổ chức phân cấp gồm Tier-1 ISP, Tier-2 ISP và Tier-3 / Local ISP; tại Việt Nam các ISP kết nối qua trạm trung chuyển quốc gia **VNIX** ở Hà Nội và TP.HCM.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Routing** là hành động toàn cục xác định đường đi từ nguồn đến đích, còn **Forwarding** là hành động cục bộ tại router đẩy gói tin từ cổng vào sang cổng ra phù hợp.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Các máy chủ Web, laptop và điện thoại thông minh của người dùng cuối nằm trong phần **Network Core**, còn các router chuyển mạch gói nằm ở **Network Edge**.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Năm **1969** đánh dấu sự ra đời của **ARPANET** dựa trên phát minh chuyển mạch gói của **Leonard Kleinrock**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra từng mệnh đề theo `01 - Overview.pdf` & `Introduction.pdf`: chú ý câu C đảo ngược vị trí Network Edge (hosts) và Network Core (routers).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn kiến trúc phân cấp ISP/VNIX, định nghĩa Routing vs Forwarding và mốc lịch sử ARPANET 1969.',
            '**C — SAI:** Đảo ngược khái niệm — Host/End Systems nằm ở **Network Edge**, còn Router/Packet Switches nằm trong **Network Core**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q32',
      number: 32,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi phân loại mạng theo địa hình (LAN/MAN/WAN), phạm vi hoạt động (Intranet/Extranet/Internet) và 4 kiểu truyền (Unicast, Broadcast, Multicast, Anycast):',
      options: [
        {
          label: 'A',
          text: 'So với MAN và WAN, mạng **LAN** có phạm vi cục bộ (phòng máy, tòa nhà), tốc độ cao, chi phí thấp và tỷ lệ lỗi ít hơn.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Intranet** là mạng công cộng mở cho mọi người dùng toàn cầu không cần xác thực, còn **Extranet** là mạng nội bộ tuyệt đối không cho bất kỳ đối tác bên ngoài nào truy cập.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Multicast** gửi gói tin từ 1 nút tới **cả một nhóm nút đã đăng ký**, còn **Broadcast** gửi tới **tất cả các nút** trong cùng vùng mạng.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Unicast** truyền dữ liệu từ 1 nút đến một nhóm nhiều nút cùng lúc mà không cần địa chỉ đích cụ thể.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đối chiếu bảng phân loại LAN/MAN/WAN, Intranet/Extranet/Internet và 4 kiểu truyền (`01 - Overview.pdf` Slides 9–18, `MMT.pdf` tr. 4).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** LAN có tốc độ cao, rẻ, ít lỗi; Multicast là 1–nhóm, Broadcast là 1–tất cả trong vùng mạng.',
            '**B — SAI:** Đảo ngược khái niệm — **Intranet** là mạng nội bộ trong 1 đơn vị/tổ chức, còn **Extranet** là Intranet cho phép đối tác bên ngoài truy cập có **xác thực (authentication)**; mạng toàn cầu công cộng là **Internet**.',
            '**D — SAI:** Unicast là truyền 1–1 tới đúng 1 nút đích xác định.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q33',
      number: 33,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét 3 yếu tố của Giao thức (Protocol), các tổ chức chuẩn hóa viễn thông và hai phương thức Chuyển mạch (Circuit Switching vs Packet Switching):`,
      options: [
        {
          label: 'A',
          text: 'Một giao thức mạng gồm 3 yếu tố cốt lõi là **Syntax** (định dạng thông điệp), **Semantics** (ý nghĩa và hành động) và **Timing** (thời điểm, thứ tự, tốc độ), được chuẩn hóa bởi các tổ chức như **IEEE, ANSI, TIA, EIA, ITU-T**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong chuyển mạch mạch, kỹ thuật **FDMA** chia thời gian thành các khe tuần hoàn đòi hỏi đồng bộ thời gian chặt, còn **TDMA** chia phổ tần số thành các băng tần riêng.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`Với liên kết $1\ \text{Gbps}$, mỗi người dùng cần $100\ \text{Mbps}$ khi truyền nhưng chỉ hoạt động $10\%$ thời gian, **Circuit Switching** hỗ trợ tối đa $10$ người dùng còn **Packet Switching** hỗ trợ tới $35$ người dùng với xác suất tắc nghẽn $< 0.0005$.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Packet Switching** chia sẻ tài nguyên theo nhu cầu (*statistical multiplexing*) và áp dụng cơ chế **Store-and-Forward**, phù hợp dữ liệu rời rạc (*bursty*) nhưng có thể phát sinh trễ hàng đợi và mất gói.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở B: FDMA (Frequency) chia **tần số**, TDMA (Time) chia **thời gian** — câu B bị đảo ngược!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chuẩn 3 yếu tố Protocol + các tổ chức chuẩn hóa (`01 - Overview.pdf` Slide 19), kết quả định lượng 10 vs 35 user và đặc trưng Packet Switching.',
            '**B — SAI:** Đảo ngược khái niệm giữa **FDMA** (chia theo tần số) và **TDMA** (chia theo khe thời gian, cần đồng bộ thời gian).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q34',
      number: 34,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Theo bảng yêu cầu dịch vụ của tầng Ứng dụng (` + '`MMT.pdf`' + String.raw` tr. 12) về 6 nhóm dịch vụ tiêu biểu (**Web, Email, FTP, Voice/Video, Game online, DNS**), ánh xạ **TCP vs UDP** và danh mục **Port chuẩn**:`,
      options: [
        {
          label: 'A',
          text: String.raw`Ba nhóm dịch vụ **Web (` + '`HTTP/HTTPS`' + String.raw`)**, **Email (` + '`SMTP/IMAP/POP3`' + String.raw`)** và **Truyền tệp (` + '`FTP`' + String.raw`)** không chấp nhận mất dữ liệu và không yêu cầu thời gian thực chặt nên dùng **TCP**; trong khi **Voice/Video (` + '`VoIP, Streaming`' + String.raw`)** và **Game online** chấp nhận mất ít gói nhưng nhạy độ trễ ($< 100\ \text{ms}$), cùng truy vấn **DNS** thường dùng **UDP**.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Danh mục Port chuẩn (*Well-known ports*) chuẩn xác gồm: **SSH (`23`)**, **Telnet (`22`)**, **POP3 (`143`)**, **IMAP (`110`)** và **DHCP (`68` Server / `67` Client)**.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Danh mục Port chuẩn cần nắm vững gồm: **FTP (`20/21`)**, **SSH (`22`)**, **Telnet (`23`)**, **SMTP (`25`)**, **DNS (`53`)**, **DHCP (`67` Server / `68` Client)**, **HTTP (`80`)**, **POP3 (`110`)**, **IMAP (`143`)** và **HTTPS (`443`)**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Vì giao thức **TCP** đảm bảo độ trễ thời gian thực dưới `100 ms` và cam kết băng thông tối thiểu cố định nên luôn được ưu tiên cho Voice/Video thời gian thực và Game tương tác.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đối chiếu bảng 6 dịch vụ TCP vs UDP (`MMT.pdf` tr. 12): Web/Email/FTP → TCP; Voice-Video/Game online/DNS query → UDP.',
        'Kiểm tra bẫy đảo cổng ở B (`SSH 22 / Telnet 23`, `POP3 110 / IMAP 143`, `DHCP Server 67 / Client 68`) và bẫy ở D (TCP KHÔNG đảm bảo thời gian thực hay băng thông tối thiểu).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp hoàn toàn bảng 6 dịch vụ TCP vs UDP (`MMT.pdf` tr. 12) và danh mục 10 Port chuẩn trọng tâm môn học.',
            '**B — SAI:** Đảo ngược toàn bộ 3 cặp cổng dễ nhầm: đúng phải là **SSH (`22`) / Telnet (`23`)**, **POP3 (`110`) / IMAP (`143`)**, và **DHCP Server (`67`) / Client (`68`)**.',
            '**D — SAI:** TCP **không** đảm bảo giới hạn thời gian thực hay băng thông tối thiểu; các dịch vụ Voice/Video và Game online ưu tiên độ trễ thấp nên thường dùng **UDP**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q35',
      number: 35,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về các đại lượng hiệu năng mạng (Bandwidth, Throughput, Jitter) và 4 thành phần độ trễ nút mạng ($d_{\text{nodal}}$):`,
      options: [
        {
          label: 'A',
          text: '**Throughput** là tốc độ dữ liệu thực tế truyền đạt được giữa bên gửi và bên nhận, luôn nhỏ hơn hoặc bằng **Bandwidth** (băng thông lý thuyết tối đa của liên kết).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Tăng băng thông liên kết $R$ lên gấp đôi làm giảm **Transmission Delay** ($d_{\text{trans}} = L/R$) đi một nửa, nhưng **không** làm thay đổi **Propagation Delay** ($d_{\text{prop}} = d/s$).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**Jitter** là sự biến thiên (chênh lệch) độ trễ giữa các gói tin liên tiếp trong cùng một luồng, ảnh hưởng mạnh đến các ứng dụng thời gian thực như VoIP và hội nghị truyền hình.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`**Queuing Delay** ($d_{\text{queue}}$) là hằng số cố định chỉ phụ thuộc chiều dài liên kết $d$ và không phụ thuộc mức độ tắc nghẽn lưu lượng.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Tách rạch ròi 4 nguồn trễ: ` + '`proc`' + String.raw` (CPU router), ` + '`queue`' + String.raw` (tắc nghẽn $La/R$, biến động mạnh), ` + '`trans`' + String.raw` ($L/R$, không phụ thuộc $d$), ` + '`prop`' + String.raw` ($d/s$, không phụ thuộc $L, R$).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** Khớp chính xác định nghĩa Bandwidth/Throughput, Jitter và tính độc lập giữa $d_{\text{trans}}$ và $d_{\text{prop}}$.`,
            String.raw`**D — SAI:** $d_{\text{queue}}$ biến động mạnh theo cường độ lưu lượng $La/R$ (không phụ thuộc chiều dài liên kết $d$; chỉ $d_{\text{prop}}$ mới phụ thuộc $d$).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q36',
      number: 36,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét mạng chuyển mạch gói **Store-and-Forward** gồm $N = 3$ liên kết nối tiếp (qua 2 router trung gian) cùng tốc độ $R = 4\ \text{Mbps}$, kích thước mỗi gói tin $L = 2000\ \text{bytes}$ (bỏ qua trễ lan truyền, xử lý và hàng đợi), cùng công thức Throughput nút cổ chai và các công cụ đo mạng:`,
      options: [
        {
          label: 'A',
          text: String.raw`Thời gian truyền hết $1$ gói tin từ nguồn đến đích là $8\ \text{ms}$ (vì đi qua $2$ router).`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Thời gian truyền hết $1$ gói tin là $12\ \text{ms}$ và thời gian truyền hết $P = 4$ gói tin liên tiếp (pipelining) là $24\ \text{ms}$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Nếu $10$ kết nối chia sẻ đường trục chung $R = 80\ \text{Mbps}$ với tốc độ đường truy cập $R_s = 15\ \text{Mbps}$ và $R_c = 12\ \text{Mbps}$, thông lượng trung bình mỗi kết nối là $8\ \text{Mbps}$; công cụ ` + '`pathping`' + String.raw` kết hợp dò từng chặng như ` + '`tracert`' + String.raw` và thống kê tỷ lệ mất gói như ` + '`ping`' + String.raw`.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Khi truyền $P = 4$ gói tin liên tiếp qua $N = 3$ liên kết, gói thứ $2$ phải chờ gói thứ $1$ đến hẳn đích cuối mới bắt đầu gửi nên tổng thời gian là $48\ \text{ms}$.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Tính $L/R = (2000 \times 8) / (4 \times 10^6) = 4\ \text{ms}$. Qua $N = 3$ liên kết: $1$ gói $= 3 \times 4 = 12\ \text{ms}$; $P = 4$ gói $= (N + P - 1) \cdot L/R = (3 + 4 - 1) \times 4 = 24\ \text{ms}$.`,
        String.raw`Bottleneck Throughput $= \min(15, 12, 80/10) = \min(15, 12, 8) = 8\ \text{Mbps}$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C',
          items: [
            String.raw`**B, C — ĐÚNG:** $L/R = 4\ \text{ms} \implies 1$ gói mất $3 \times 4 = 12\ \text{ms}$, $4$ gói pipelining mất $(3 + 4 - 1) \times 4 = 24\ \text{ms}$; $\text{Throughput} = \min(15, 12, 80/10) = 8\ \text{Mbps}$; ` + '`pathping`' + String.raw` kết hợp tính năng của ` + '`ping`' + String.raw` và ` + '`tracert`' + String.raw`.`,
            String.raw`**A, D — SAI:** A nhầm số liên kết $N = 2$ (số router) thay vì $N = 3$; D bỏ qua hiệu ứng pipelining giữa các liên kết nối tiếp.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q37',
      number: 37,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi đối chiếu mô hình tham chiếu **OSI 7 tầng** với mô hình **TCP/IP (4 tầng và 5 tầng)**:',
      options: [
        {
          label: 'A',
          text: 'Trong mô hình OSI, **Tầng 6 (Presentation)** chịu trách nhiệm định dạng, mã hóa/giải mã và nén dữ liệu, còn **Tầng 5 (Session)** quản lý thiết lập, đồng bộ hóa (*checkpointing*) và phục hồi phiên.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong chồng giao thức Internet (TCP/IP), **Tầng Transport** được gộp chung với **Tầng Network** thành một tầng duy nhất gọi là Internet.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Mô hình **TCP/IP 4 tầng** (Cerf & Kahn, 1974) gộp 3 tầng trên cùng của OSI (Application, Presentation, Session) thành 1 tầng **Application** và gộp Data Link + Physical thành **Network Interface**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Chồng giao thức Internet 5 tầng không có hai tầng riêng **Presentation** và **Session**; nếu ứng dụng cần mã hóa hay đồng bộ phiên thì tầng **Application** tự đảm nhiệm.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra ánh xạ OSI ↔ TCP/IP (`04 - OSI TCP.pdf` & `Introduction.pdf` Slide 1-85): Transport và Network/Internet LUÔN là hai tầng tách biệt.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Đúng chức năng L5/L6 OSI, mô hình 4 tầng của Cerf & Kahn (1974) và lý do thiếu Presentation/Session trong Internet Stack 5 tầng.',
            '**B — SAI:** Transport (TCP/UDP) và Network/Internet (IP) luôn tách riêng trong cả mô hình TCP/IP 4 tầng lẫn 5 tầng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q38',
      number: 38,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quá trình Đóng gói (**Encapsulation**), Phân rã (**Decapsulation**), đơn vị PDU và công cụ **Wireshark**:',
      options: [
        {
          label: 'A',
          text: 'Theo chiều **Encapsulation** từ tầng Application xuống Physical, thứ tự đúng của các đơn vị dữ liệu (PDU) là: `Message/Data → Segment → Packet (Datagram) → Frame → Bits`.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong quá trình đóng gói thông thường, **Tầng Network (Layer 3)** là tầng duy nhất gắn thêm cả Header lẫn Trailer kiểm lỗi **FCS** vào gói tin.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Ở phía nhận (**Decapsulation**), tầng **Transport** gỡ bỏ header trước rồi mới chuyển phần còn lại xuống tầng **Data Link** kiểm tra FCS.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Wireshark** gồm 2 thành phần kiến trúc chính: **Packet Capture (`pcap`)** sao chép các Ethernet frame ở ranh giới giữa tầng Link và hệ điều hành, cùng **Packet Analyzer** giải mã từng trường header của các tầng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Nhớ: chỉ **Tầng Data Link (Layer 2)** thêm cả Header (LLC/MAC) lẫn Trailer (FCS); Decapsulation đi từ dưới lên (Physical → Data Link → Network → Transport → Application).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Đúng thứ tự PDU chiều Encapsulation và cấu trúc 2 khối của Wireshark (`Introduction.pdf` Slide 1-86).',
            '**B — SAI:** Tầng thêm cả Header lẫn Trailer (FCS) là **Data Link (Layer 2)**, không phải Network.',
            '**C — SAI:** Ngược chiều Decapsulation — máy nhận gỡ header từ dưới lên (Link kiểm FCS trước → Network → Transport → Application).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q39',
      number: 39,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét nguyên lý hoạt động của **Switch, Bridge, Router**, bảng **CAM (`Content Addressable Memory`)**, 3 chế độ chuyển mạch của Switch và mạng LAN ảo **VLAN (IEEE 802.1Q)** (`MMT.pdf` tr. 38–40):',
      options: [
        {
          label: 'A',
          text: '**Switch** (là Bridge nhiều cổng hỗ trợ *full-duplex*) duy trì **bảng CAM (`Content Addressable Memory`)** ánh xạ `MAC–Port`, luôn **tự học từ MAC nguồn** của frame đến, tra cứu **MAC đích** để lọc/chuyển tiếp và thực hiện **flooding** ra mọi cổng trừ cổng vào khi chưa biết MAC đích.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Ba chế độ chuyển mạch của Switch gồm: **Store-and-forward** (đọc hết nội dung frame và kiểm lỗi đầy đủ trước khi chuyển), **Cut-through** (chỉ đọc **`14 bytes`** đầu tới `Dest MAC` rồi đẩy đi ngay nên nhanh nhưng không phát hiện gói tin lỗi) và **Fragment-free** (đọc **`64 bytes`** đầu khung để lọc mảnh lỗi ngắn).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Mặc định mỗi cổng của **Switch Layer 2** tự động tách thành một **Broadcast Domain** riêng giống **Router**, còn **Bridge** có khả năng tự tìm đường đi tối ưu ở tầng 3 theo địa chỉ IP khi có nhiều đường đi.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Bridge** nối 2 nhánh LAN theo bảng `MAC–Port` (cùng segment thì hủy/lọc, khác segment thì chuyển tiếp), còn **Router** hoạt động ở tầng 3 để nối các mạng logic khác nhau theo địa chỉ IP và **tách Broadcast Domain**; trên Switch, để tách Broadcast Domain ta dùng **VLAN (IEEE 802.1Q)** (hoặc Switch Layer 3).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 38–40: Switch dùng bảng CAM học MAC nguồn, tra MAC đích, 3 chế độ Store-and-forward / Cut-through 14 bytes / Fragment-free 64 bytes.',
        'Kiểm tra bẫy ở C: Switch Layer 2 mặc định chỉ có **1 Broadcast Domain** chung (muốn tách phải dùng VLAN 802.1Q hoặc Router/Switch L3), còn Bridge tầng 2 **không** có khả năng tìm đường tối ưu theo IP!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 38–40 về bảng CAM, cơ chế Self-learning/Flooding, 3 chế độ chuyển mạch (`Store-and-forward`, `Cut-through 14B`, `Fragment-free 64B`), vai trò Bridge/Router và VLAN 802.1Q tách Broadcast Domain.',
            '**C — SAI:** Switch L2 mặc định **không** tách Broadcast Domain giữa các cổng (trừ khi cấu hình VLAN 802.1Q), và Bridge ở tầng 2 không định tuyến IP hay tìm đường tối ưu.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 2 (Câu 40–50) ---------------------
    {
      id: 'mock-csc10008-e3-q40',
      number: 40,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét các kiến trúc ứng dụng mạng **Client–Server**, **P2P (BitTorrent)**, **DASH** và **CDN**:',
      options: [
        {
          label: 'A',
          text: 'Trong mô hình **Client–Server**, Server luôn hoạt động (*always-on*) với IP tĩnh và các Client không liên lạc trực tiếp với nhau; còn **P2P** có tính tự mở rộng (*self-scalability*) vì mỗi peer mới vừa tạo nhu cầu tải vừa đóng góp băng thông upload.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **BitTorrent**, tệp được chia thành các chunk `256 MB`, peer luôn tải mảnh phổ biến nhất trước và chỉ trao đổi với 1 peer duy nhất suốt phiên.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trong **DASH**, chính **Client** chủ động đo băng thông khả dụng để quyết định chọn mức chất lượng (bitrate) cho từng chunk video; còn chiến lược CDN **Enter Deep** đặt cụm server sâu vào trong nhiều mạng truy cập ISP gần người dùng.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Chiến lược CDN **Bring Home** triển khai hàng chục nghìn cụm server nhỏ vào từng mạng truy cập địa phương thay vì đặt cụm lớn tại các điểm POP/IXP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'BitTorrent dùng chunk `256 KB` (không phải MB), chọn **`rarest first`** (hiếm nhất trước), `tit-for-tat` top-4 mỗi `10 s` và `optimistic unchoke` mỗi `30 s`.',
        'CDN: **Enter Deep** = nhiều cụm nhỏ sâu trong access networks; **Bring Home** = ít cụm lớn tại POP/IXP.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Đúng đặc trưng Client–Server vs P2P, cơ chế client-driven của DASH và triết lý Enter Deep của CDN.',
            '**B — SAI:** Chunk BitTorrent chuẩn là **`256 KB`** (không phải MB), chọn **`rarest first`** và gửi song song cho `top-4` peer (`tit-for-tat`).',
            '**D — SAI:** Mô tả này thuộc về **Enter Deep**, không phải Bring Home.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q41',
      number: 41,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Một máy chủ (tốc độ upload $u_s = 20\ \text{Mbps}$) cần phân phối tệp $F = 1200\ \text{Mbit}$ tới $N = 15$ máy khách (mỗi máy có tốc độ download $d_i = 5\ \text{Mbps}$ và trong P2P có tốc độ upload $u_i = 2\ \text{Mbps}$). Kết hợp yêu cầu dịch vụ giao vận TCP/UDP, xét các phát biểu sau:`,
      options: [
        {
          label: 'A',
          text: String.raw`Thời gian phân phối tối thiểu theo kiến trúc **Client–Server** là $D_{\text{CS}} = 900\ \text{s}$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Thời gian phân phối tối thiểu theo kiến trúc **P2P** là $D_{\text{P2P}} = 360\ \text{s}$ (nhanh gấp $2.5$ lần Client–Server).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Giao thức **TCP** cung cấp đầy đủ cả độ tin cậy không mất gói, đảm bảo băng thông tối thiểu (*minimum throughput*), giới hạn độ trễ (*timing*) và mã hóa bảo mật sẵn ở tầng Transport.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Các ứng dụng truyền tệp (FTP), thư điện tử (SMTP) và tài liệu Web truyền thống (HTTP/1.1) không chấp nhận mất dữ liệu nên sử dụng **TCP**, trong khi VoIP và Game tương tác thời gian thực thường ưu tiên **UDP**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Tính $D_{\text{CS}} = \max\{15 \times 1200 / 20,\ 1200 / 5\} = \max\{900,\ 240\} = 900\ \text{s}$.`,
        String.raw`Tính $D_{\text{P2P}} = \max\{1200/20,\ 1200/5,\ 15 \times 1200 / (20 + 15 \times 2)\} = \max\{60,\ 240,\ 360\} = 360\ \text{s}$. Nhớ 3 dịch vụ TCP KHÔNG cung cấp: Timing, Minimum Throughput, Security!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            String.raw`**A, B — ĐÚNG:** $D_{\text{CS}} = \max\{900,\ 240\} = 900\ \text{s}$; $D_{\text{P2P}} = \max\{60,\ 240,\ 18000/50\} = 360\ \text{s}$ ($900/360 = 2.5$).`,
            '**C — SAI:** TCP **không** cung cấp Timing, Minimum Throughput hay Security (muốn bảo mật phải dùng TLS/SSL ở tầng Application).',
            '**D — ĐÚNG:** Khớp bảng yêu cầu dịch vụ ứng dụng trong `chapter2.ts`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q42',
      number: 42,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét một trình duyệt tải trang web gồm **1 tệp HTML gốc** và **6 ảnh nhỏ** trên cùng một Web Server (bỏ qua $L/R$ và DNS) cùng sự tiến hóa từ HTTP/1.0 đến HTTP/3:`,
      options: [
        {
          label: 'A',
          text: String.raw`Với **Non-persistent HTTP (HTTP/1.0)** tuần tự (không mở kết nối song song), tổng thời gian tải trang là $12\,\text{RTT}$.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Với **Persistent HTTP (HTTP/1.1)** không pipelining, tổng thời gian tải trang là $8\,\text{RTT}$; nếu bật **Pipelining**, tổng thời gian giảm xuống còn $3\,\text{RTT}$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**HTTP** tự bản thân là giao thức có trạng thái (*stateful*) theo kiểu *Push*, luôn lưu lịch sử các yêu cầu trước đó của người dùng trên Web Server.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**HTTP/2** chia đối tượng thành các **frame** truyền xen kẽ trên TCP nhằm giảm tắc nghẽn đầu hàng (HOL blocking) ở tầng ứng dụng, còn **HTTP/3** chạy trên **QUIC/UDP** tích hợp sẵn TLS.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Tổng đối tượng $= 1 + 6 = 7$: Non-persistent tuần tự $= 2 \times 7 = 14\,\text{RTT}$ (câu A quên tệp HTML gốc nên ra 12!); Persistent không pipelining $= 1 + 7 = 8\,\text{RTT}$; Persistent có pipelining $= 3\,\text{RTT}$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** $T_{\text{pers, no-pipe}} = (6 + 2)\,\text{RTT} = 8\,\text{RTT}$, $T_{\text{pers, pipe}} = 3\,\text{RTT}$; đặc điểm HTTP/2 và HTTP/3 khớp ` + '`chapter2.ts`' + String.raw`.`,
            String.raw`**A — SAI:** Tổng có $1 + 6 = 7$ đối tượng nên Non-persistent tuần tự tốn $2 \times 7 = 14\,\text{RTT}$ (không phải $12\,\text{RTT}$).`,
            '**C — SAI:** HTTP là giao thức **Pull** và **stateless** (không lưu trạng thái request trước đó nếu không dùng Cookie/Session).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q43',
      number: 43,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về các phương thức **HTTP Methods** và mã trạng thái **HTTP Status Codes** trong tình huống ứng dụng Web thực tế:',
      options: [
        {
          label: 'A',
          text: 'Phương thức **`GET`** gắn tham số đầu vào trực tiếp lên **URL query string** (Entity Body rỗng), còn **`POST`** đặt dữ liệu biểu mẫu vào **Entity Body** để gửi lên Server xử lý.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Phương thức **`HEAD`** yêu cầu Web Server chỉ trả về phần **Entity Body** và lược bỏ toàn bộ phần **Header** để giảm kích thước bản tin.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Mã **`401 Unauthorized`** báo client chưa xác thực đăng nhập, mã **`403 Forbidden`** báo máy chủ hiểu yêu cầu nhưng từ chối quyền truy cập, và **`505`** báo phiên bản HTTP không được hỗ trợ.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Mã **`301 Moved Permanently`** báo lỗi cú pháp bản tin yêu cầu từ phía Client, còn **`400 Bad Request`** báo tài nguyên không tìm thấy trên máy chủ.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở B (`HEAD` trả **Header** không trả Body!) và D (`301` là chuyển hướng vĩnh viễn, `400` là lỗi cú pháp Request, `404` mới là Not Found).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp bảng 7 HTTP Methods và 5 nhóm Status Codes trong `chapter2.ts`.',
            '**B — SAI:** Đảo ngược định nghĩa — `HEAD` chỉ trả về **Header** (không trả Entity Body).',
            '**D — SAI:** `301` là chuyển hướng vĩnh viễn (`Location:`), `400` là lỗi cú pháp Request, còn không tìm thấy tài nguyên là `404 Not Found`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q44',
      number: 44,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Mạng LAN một cơ quan gửi trung bình $a = 20\ \text{req/s}$ ra Internet, kích thước trung bình mỗi đối tượng $L = 100\ \text{Kbit}$ ($10^5\ \text{bit}$), băng thông đường truyền truy cập $R = 2.5\ \text{Mbps}$ và độ trễ Internet tới Origin Server là $T_{\text{Internet}} = 1.6\ \text{s}$. Cơ quan triển khai một **Web Cache (Proxy Server)** có tỷ lệ trúng cache $h = 0.5$ (coi $T_{\text{LAN}}$ và $T_{\text{access}}$ sau khi lắp cache $\approx 0$):`,
      options: [
        {
          label: 'A',
          text: 'Web Cache đồng thời đóng vai trò **Server** đối với trình duyệt nội bộ và đóng vai trò **Client** đối với Origin Server khi xảy ra trượt cache (*cache miss*).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Cường độ sử dụng đường truyền truy cập giảm từ $\rho_{\text{no-cache}} = 0.8$ xuống còn $\rho_{\text{cache}} = 0.4$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Độ trễ phản hồi trung bình sau khi lắp Web Cache xấp xỉ $T_{\text{avg}} = 0.8\ \text{s}$, giúp giảm một nửa độ trễ trung bình và giảm lưu lượng trên đường truyền ra Internet.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi đối tượng trong Web Cache bị cũ, Origin Server sẽ tự động chủ động đẩy bản mới xuống mọi Proxy trên toàn cầu mà Proxy không cần dùng Conditional GET.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Tính $\rho_{\text{no-cache}} = (20 \times 10^5) / (2.5 \times 10^6) = 0.8$; với $h = 0.5 \implies \rho_{\text{cache}} = (1 - 0.5) \times 0.8 = 0.4$ và $T_{\text{avg}} \approx 0.5 \times 0 + 0.5 \times 1.6 = 0.8\ \text{s}$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** Vai trò kép của Proxy, $\rho_{\text{no-cache}} = 0.8 \to \rho_{\text{cache}} = 0.4$ và $T_{\text{avg}} = 0.5 \times 1.6 = 0.8\ \text{s}$ đều chính xác.`,
            '**D — SAI:** HTTP là giao thức Pull, Proxy chủ động kiểm tra tính mới với Origin Server bằng **Conditional GET (`If-Modified-Since`)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q45',
      number: 45,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế **HTTP Cookies** và mối liên hệ với **An toàn mạng & Quyền riêng tư**:',
      options: [
        {
          label: 'A',
          text: 'Cookie chỉ gồm 2 thành phần là tệp cookie trên trình duyệt và mật khẩu mã hóa tầng Physical nên tự động bảo vệ dữ liệu thay thế cho HTTPS.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '4 thành phần chuẩn của Cookie gồm: dòng header `Set-Cookie:` trong HTTP Response, dòng header `Cookie:` trong các HTTP Request kế tiếp, tệp cookie trên máy người dùng do trình duyệt quản lý và cơ sở dữ liệu back-end tại Website.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Cờ **`HttpOnly`** cho phép mọi mã JavaScript trên trình duyệt đọc trực tiếp Cookie phiên để tăng tốc xác thực, còn cờ **`Secure`** chỉ cho phép gửi Cookie qua HTTP thường.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Cookie giúp duy trì trạng thái phiên (đăng nhập, giỏ hàng) nhưng tiềm ẩn rủi ro theo dõi hành vi (*third-party tracking*) và chiếm đoạt phiên (**Session Hijacking**) nếu lộ qua HTTP không mã hóa hoặc lỗ hổng **XSS**; cần kết hợp HTTPS cùng các cờ `Secure`, `HttpOnly`, `SameSite`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Rà 4 thành phần Cookie và các cờ bảo mật (`chapter2.ts` mục 5): `Secure` = chỉ gửi qua HTTPS; `HttpOnly` = **chặn** JavaScript đọc cookie (chống XSS); `SameSite` = hạn chế CSRF.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Trình bày chính xác 4 thành phần, rủi ro Tracking/Session Hijacking/XSS và biện pháp phòng vệ chuẩn trong học liệu.',
            '**A — SAI:** Cookie có 4 thành phần và **không** mã hóa lưu lượng thay thế HTTPS.',
            '**C — SAI:** Đảo ngược ý nghĩa — `HttpOnly` **ngăn** JavaScript đọc cookie, còn `Secure` chỉ cho gửi qua **HTTPS**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q46',
      number: 46,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế bảo vệ & trung gian (**Firewall, Proxy, NAT**) và các giao thức ứng dụng có/không mã hóa (**HTTPS/TLS, SSH vs Telnet**):',
      options: [
        {
          label: 'A',
          text: '**Firewall** kiểm soát/lọc lưu lượng vào–ra theo quy tắc bảo mật: tường lửa lọc gói truyền thống xét **Layer 3/4** (IP, Port, cờ TCP), còn **Application Firewall** phân tích sâu tới **Layer 7**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Telnet (TCP 23)** mã hóa toàn bộ phiên đăng nhập từ xa bằng TLS, còn **SSH (TCP 22)** truyền thông tin đăng nhập dưới dạng văn bản rõ (*plaintext*).',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Proxy Server** hoạt động chủ yếu ở **Layer 7** để chuyển tiếp yêu cầu, lưu Web Cache và ẩn IP Client; khác với **NAT** chủ yếu chuyển đổi địa chỉ IP/Port ở Router biên (Layer 3/4) và không lưu Web Cache.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**HTTPS (port `443`)** bổ sung lớp bảo mật **TLS/SSL** bên trên TCP (hoặc tích hợp trong QUIC/UDP với HTTP/3) để mã hóa dữ liệu Web, chống nghe lén so với HTTP thường (`port 80`).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở B: **SSH (`TCP 22`)** mới là truy cập từ xa có **mã hóa bảo mật**, còn **Telnet (`TCP 23`)** là văn bản rõ không mã hóa!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Phân tầng Firewall (L3/L4 vs L7), phân biệt Proxy vs NAT và vai trò HTTPS/TLS port 443 đều khớp học liệu.',
            '**B — SAI:** Đảo ngược hoàn toàn giữa **SSH (`22`, mã hóa)** và **Telnet (`23`, văn bản rõ)**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q47',
      number: 47,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy trình giao thức gửi thư **SMTP** và so sánh trực diện giữa **SMTP** và **HTTP**:',
      options: [
        {
          label: 'A',
          text: '**SMTP** là giao thức kéo (*Pull*) chạy trên **UDP port 25**, cho phép gửi trực tiếp dữ liệu nhị phân trong phần thân mà không cần mã hóa sang 7-bit ASCII.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Một phiên gửi thư **SMTP** chuẩn trải qua 3 pha: Handshaking (`HELO`), truyền thư (`MAIL FROM:`, `RCPT TO:`, `DATA`, nội dung 7-bit ASCII kết thúc bằng `CRLF.CRLF`) và đóng phiên (`QUIT`).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Mỗi **Mail Server** gồm **Mailbox** (lưu thư đến của người dùng) và **Message Queue** (hàng đợi thư chờ gửi đi); **SMTP** gom nhiều đối tượng (chữ, tệp đính kèm) vào 1 thông điệp **multipart**, còn **HTTP** gửi mỗi đối tượng trong 1 bản tin Response riêng.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'SMTP chỉ sử dụng kết nối TCP không duy trì (*non-persistent*), bắt buộc đóng và mở lại kết nối TCP mới cho từng bức thư liên tiếp.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'SMTP: **Push**, **TCP port 25**, **persistent TCP**, **7-bit ASCII**, **multipart**, 3 pha `HELO → MAIL FROM/RCPT TO/DATA/CRLF.CRLF → QUIT`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Khớp chính xác 3 pha SMTP, cấu trúc Mail Server và bảng đối chiếu SMTP vs HTTP (`chapter2.ts` Topic 3).',
            '**A — SAI:** SMTP là giao thức **Push** trên **TCP port 25** và yêu cầu mã hóa **7-bit ASCII**.',
            '**D — SAI:** SMTP sử dụng kết nối TCP **persistent** (đẩy nhiều thư liên tiếp rồi mới `QUIT`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q48',
      number: 48,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét các giao thức truy cập hộp thư (**POP3, IMAP**) và giao thức truyền tệp (**FTP**):',
      options: [
        {
          label: 'A',
          text: '**POP3 (`TCP port 110`)** có 3 pha (*Authorization, Transaction, Update*), tải toàn bộ thư về máy cục bộ (mặc định *download-and-delete*), *stateless across sessions* nên không đồng bộ thư mục giữa nhiều thiết bị.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**IMAP (`TCP port 143`)** là giao thức *stateful across sessions*, giữ toàn bộ thư và cấu trúc thư mục trên Mail Server, cho phép tải danh sách/tiêu đề trước và đồng bộ tốt trên nhiều thiết bị.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**FTP** là giao thức *in-band* và *stateless* giống HTTP, truyền chung cả lệnh điều khiển lẫn dữ liệu tệp trên duy nhất một kết nối `TCP port 21`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**FTP** sử dụng 2 kết nối TCP tách biệt (*out-of-band*): **Control Connection (`TCP 21`)** giữ mở suốt phiên (gửi lệnh `USER, PASS, LIST, RETR, STOR`) và **Data Connection (`TCP 20` trong Active FTP)** mở riêng cho từng tệp; FTP Server duy trì trạng thái (*stateful*) của phiên người dùng.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'POP3 (`110`) = tải về cục bộ, stateless across sessions; IMAP (`143`) = giữ & đồng bộ trên server, stateful; FTP = **out-of-band** (`21` Control + `20` Data Active, đều TCP) và **stateful**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn đặc tính POP3, IMAP và cơ chế out-of-band/stateful của FTP trong `chapter2.ts`.',
            '**C — SAI:** FTP là **out-of-band** (2 kết nối TCP riêng) và **stateful** (ghi nhớ trạng thái đăng nhập và thư mục làm việc hiện tại).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q49',
      number: 49,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Trong hệ thống phân giải tên miền **DNS** (bản ghi Resource Record, Caching, Zone Transfer, Delegation và công cụ chẩn đoán):',
      options: [
        {
          label: 'A',
          text: 'DNS dùng **UDP port `53`** cho các truy vấn tên miền thông thường và dùng **TCP port `53`** cho **Zone Transfer** (đồng bộ giữa Primary NS và Secondary NS) hoặc các phản hồi kích thước lớn.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Bản ghi **`MX`** dùng để tạo bí danh cho tên miền khác, còn bản ghi **`CNAME`** dùng để chỉ định Mail Server nhận thư cho tên miền.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Authoritative DNS Server** trực tiếp quản lý zone chứa tên miền đang hỏi, còn **Non-authoritative DNS Server** trả lời dựa trên bộ nhớ đệm (**Cache** kèm bộ đếm **TTL**) hoặc **Forwarder** (nhược điểm của cache là có thể tạm lỗi thời cho tới khi hết TTL).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi một chi nhánh ở xa bị độ trễ cao do phải hỏi về DNS trụ sở chính, giải pháp phù hợp là **DNS Delegation** (ủy thác subdomain cho DNS Server tại chi nhánh); có thể kiểm tra phân giải DNS bằng lệnh `dig` hoặc `nslookup`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở B: **`CNAME`** = bí danh (Canonical Name), **`MX`** = Mail Server — câu B đảo ngược hai bản ghi!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Đúng vai trò UDP/TCP 53, Authoritative vs Non-authoritative, Caching & TTL, DNS Delegation và `dig`/`nslookup`.',
            '**B — SAI:** Đảo ngược định nghĩa giữa bản ghi **`CNAME`** (bí danh → tên thật) và **`MX`** (Domain → Mail Server).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q50',
      number: 50,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét toàn bộ vòng đời và cấu trúc bản tin của giao thức cấp phát IP động **DHCP**:`,
      options: [
        {
          label: 'A',
          text: 'DHCP có tiền thân là **ARP**, chạy trên **TCP** với cổng Server `68` và cổng Client `67`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'DHCP kế thừa từ **BOOTP**, hoạt động theo mô hình *Plug-and-Play* với 4 gói tin **Discover → Offer → Request → ACK** và cấp tối thiểu 5 tham số: **IP (`yiaddr`), Subnet Mask, Default Gateway, DNS Server IP và Lease Time**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Nếu việc gia hạn Unicast tại $T_1 = 50\%$ Lease Time thất bại, máy trạm gửi **Broadcast ` + '`DHCP Request`' + String.raw`** tại mốc $T_2 = 87.5\%$ (*Rebind*); khi chủ động ngắt mạng, máy trạm gửi **` + '`DHCP Release`' + String.raw`** để trả IP về pool.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Nếu địa chỉ IP yêu cầu không hợp lệ hoặc đã bị thu hồi, DHCP Server sẽ gửi bản tin **`DHCP Offer`** thứ hai mang cờ `FIN` để bắt buộc máy trạm tắt máy.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Tiền thân DHCP là **BOOTP** (chạy UDP 67 Server / 68 Client); khi từ chối cấp IP, DHCP Server gửi **`DHCP NAK`**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C',
          items: [
            String.raw`**B, C — ĐÚNG:** Khớp hoàn toàn ` + '`DHCP.pdf`' + String.raw` và ` + '`chapter2.ts`' + String.raw` về tiền thân BOOTP, DORA, 5 tham số cấp phát, mốc $T_2 = 87.5\%$ Rebind và ` + '`DHCP Release`' + String.raw`.`,
            '**A — SAI:** Tiền thân là BOOTP (không phải ARP), chạy trên **UDP**, Server cổng **`67`** và Client cổng **`68`**.',
            '**D — SAI:** Bản tin từ chối của DHCP Server là **`DHCP NAK`**, không phải `DHCP Offer` mang cờ `FIN` (cờ `FIN` thuộc TCP).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 3 (Câu 51–55) ---------------------
    {
      id: 'mock-csc10008-e3-q51',
      number: 51,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về dịch vụ Tầng Giao vận, định danh tiến trình (`IP + Port`), 3 dải Port và cơ chế Dồn kênh/Phân kênh (Mux/Demux):',
      options: [
        {
          label: 'A',
          text: 'Tầng Giao vận cung cấp kênh truyền logic giữa các **tiến trình (process-to-process)** và chỉ chạy trên các **hệ thống đầu cuối (end systems)**, không chạy trên các router lõi mạng.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Hai tab trình duyệt trên **cùng một máy khách** mở đồng thời hai kết nối HTTP tới cùng một Web Server (`TCP 80`) sẽ dùng chung duy nhất 1 TCP connection socket trên Server.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Dải số hiệu cổng `0–1023` là các **Port linh động (Dynamic/Ephemeral)** cấp tạm cho máy khách, còn `49152–65535` là các **Port chuẩn (Well-known)** cho dịch vụ hệ thống.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong phân loại 16-bit Port (`0..65535`): `0–1023` là **Well-known ports**, `1024–49151` là **Registered ports**, và `49152–65535` là **Dynamic/Ephemeral ports**; bên gửi thực hiện **Multiplexing** bằng cách gắn `Src Port` và `Dst Port` vào header segment.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Hai tab trình duyệt từ cùng 1 máy khách có `Src Port` tạm thời khác nhau → khác 4-tuple → Server tạo **2 TCP connection socket riêng biệt**!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Tầng Giao vận chạy ở end systems cho process-to-process; 3 dải Port và cơ chế Multiplexing chính xác tuyệt đối.',
            '**B — SAI:** Hai tab có `Src Port` khác nhau nên 4-tuple khác nhau → 2 TCP socket tách biệt trên Server.',
            '**C — SAI:** Đảo ngược hoàn toàn dải Well-known (`0–1023`) và Dynamic/Ephemeral (`49152–65535`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q52',
      number: 52,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét giao thức **UDP (RFC 768)**, cấu trúc Header 8 byte và thuật toán tính **UDP Internet Checksum 16-bit bù 1**:`,
      options: [
        {
          label: 'A',
          text: String.raw`UDP Header có kích thước cố định **8 bytes** (4 trường $\times 16\ \text{bit}$: ` + '`Source Port, Dest Port, Length, Checksum`' + String.raw`); nếu dữ liệu ứng dụng dài $240\ \text{bytes}$ thì trường ` + '`Length`' + String.raw` mang giá trị $248\ \text{bytes}$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Với hai từ 16-bit `W1 = 1011 0100 0010 1010` và `W2 = 1001 1100 0101 0101`, tổng sau cộng vòng bit tràn (*wraparound carry*) là `0101 0000 1000 0000`, suy ra **UDP Checksum** bằng **`1010 1111 0111 1111`**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Tại bên nhận UDP, kết quả cộng bù 1 tất cả các từ 16-bit (gồm cả Checksum) ra toàn bit `1` (`1111 1111 1111 1111`) nghĩa là không phát hiện lỗi, nhưng vẫn có thể sót lỗi nếu hai bit sai ở cùng cột triệt tiêu nhau.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Khi phát hiện Checksum sai ở tầng Giao vận, UDP sẽ tự động gửi gói `NAK` yêu cầu bên gửi truyền lại segment bị hỏng.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra `Length = 8 + 240 = 248 B`. Kiểm tra phép cộng bù 1: `0xB42A + 0x9C55 = 0x1507F` → cộng vòng `+1` ra `0x5080 = 0101 0000 1000 0000` → đảo bit ra `1010 1111 0111 1111` (chính xác!).',
        'UDP không có cơ chế truyền lại (nếu cần tin cậy phải tự cài ở tầng Application như QUIC/HTTP-3).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** `Length` tính cả 8B header (`240 + 8 = 248`); phép cộng bù 1 có wraparound cho `0x5080`, đảo bit được `0xAF7F = 1010 1111 0111 1111`; hạn chế bỏ sót lỗi triệt tiêu của Checksum là chính xác.',
            '**D — SAI:** UDP là giao thức best-effort, **không** gửi `NAK` và **không** tự truyền lại gói lỗi.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q53',
      number: 53,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét mạch tiến hóa của các giao thức truyền dữ liệu tin cậy **Stop-and-Wait (`rdt1.0 → rdt3.0`)**:',
      options: [
        {
          label: 'A',
          text: '`rdt2.0` đã giải quyết triệt để trường hợp gói `ACK`/`NAK` bị lỗi bit trên đường truyền mà không cần dùng số thứ tự (Sequence Number).',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`rdt2.1` bổ sung **Sequence Number 1-bit (`0`/`1`)** để bên nhận phát hiện và loại bỏ gói trùng lặp khi `ACK`/`NAK` bị lỗi; còn **`rdt2.2`** bỏ hẳn gói `NAK` bằng cách gắn số thứ tự vào `ACK` và xem **Duplicate ACK** tương đương `NAK`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '`rdt3.0`' + String.raw` chuyển sang cơ chế ống dẫn (Pipelining) gửi đồng thời nhiều gói tin nên đạt hiệu suất kênh truyền gần $100\%$ trên liên kết băng thông lớn.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: '`rdt3.0` (*Alternating-Bit Protocol*) bổ sung **Countdown Timer (Timeout)** ở bên gửi để phục hồi khi mất gói dữ liệu hoặc mất `ACK`, đồng thời vẫn xử lý đúng khi xảy ra *premature timeout* nhờ số thứ tự `0`/`1`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Rà từng mốc: `2.0` lỗ hổng khi ACK/NAK lỗi → `2.1` thêm seq# 0/1 → `2.2` bỏ NAK dùng dup ACK → `3.0` thêm Timer nhưng vẫn là **Stop-and-Wait** (hiệu suất rất thấp!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Mô tả chính xác vai trò của `rdt2.1`, `rdt2.2` (NAK-free) và `rdt3.0` (Countdown Timer + Alternating-Bit).',
            '**A — SAI:** Đó chính là lỗ hổng chí mạng của `rdt2.0` khiến phải nâng cấp lên `rdt2.1`.',
            '**C — SAI:** `rdt3.0` vẫn là **Stop-and-Wait** (mỗi lần chỉ gửi 1 gói) nên hiệu suất rất thấp trên mạng tốc độ cao.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q54',
      number: 54,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét đường truyền có tốc độ $R = 4\ \text{Mbps}$, gói tin kích thước $L = 2000\ \text{bytes}$ và $\text{RTT} = 36\ \text{ms}$, cùng so sánh hai giao thức ống dẫn **Go-Back-N (GBN)** và **Selective Repeat (SR)**:`,
      options: [
        {
          label: 'A',
          text: String.raw`Hiệu suất bên gửi của **Stop-and-Wait (` + '`rdt3.0`' + String.raw`)** trên liên kết này chỉ đạt $U_{\text{sender}} = 10\%$, và để đạt hiệu suất $100\%$ bằng Pipelining cần kích thước cửa sổ tối thiểu $N = 10$ gói.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **Go-Back-N**, bên gửi duy trì một timer riêng cho từng gói đang bay và khi timeout chỉ truyền lại duy nhất gói bị hết hạn.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Bên nhận **Go-Back-N** không có bộ đệm (*no receiver buffering*), chỉ theo dõi duy nhất biến `expectedseqnum`, hủy bỏ mọi gói đến sai thứ tự và dùng **Cumulative ACK**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Bên nhận **Selective Repeat** có bộ đệm kích thước $N$ để lưu tạm các gói đến sai thứ tự trong cửa sổ nhận, gửi **Individual ACK** cho từng gói và chỉ giao lên tầng trên khi có dãy gói liên tiếp từ ` + '`rcv_base`' + String.raw`.`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Tính $L/R = (2000 \times 8) / (4 \times 10^6) = 4\ \text{ms} \implies U_{\text{sender}} = \frac{4}{36 + 4} = \frac{4}{40} = 10\%$; cần $N \ge 1 + 36/4 = 10$ để đạt $100\%$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            String.raw`**A, C, D — ĐÚNG:** $L/R = 4\ \text{ms}$, $U_{\text{sender}} = 4/40 = 10\%$, $N_{\min} = 10$; cơ chế GBN Receiver (Slide 3-144) và SR Receiver chính xác.`,
            '**B — SAI:** Mô tả này thuộc về **Selective Repeat** — GBN chỉ có **1 timer duy nhất** (cho `base`) và khi timeout phải gửi lại **toàn bộ** gói từ `base` đến `nextseqnum - 1`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q55',
      number: 55,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về điều kiện kích thước cửa sổ theo số bit Sequence Number ($k$ bit) và **Nghịch lý Selective Repeat (SR Dilemma)**:`,
      options: [
        {
          label: 'A',
          text: String.raw`Với trường số thứ tự $k$ bit (không gian $2^k$ giá trị), **Go-Back-N** yêu cầu $N \le 2^k - 1$, còn **Selective Repeat** yêu cầu $N_{\text{send}} + N_{\text{recv}} \le 2^k$ (khi đối xứng: $N \le 2^{k-1}$).`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **Selective Repeat**, nếu bên nhận nhận được gói nằm trong cửa sổ cũ `[rcv_base - N, rcv_base - 1]`, bên nhận **vẫn bắt buộc phải gửi lại ACK** (dù đã giao dữ liệu đó rồi) để tránh `send_base` của bên gửi bị kẹt vĩnh viễn.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Với không gian số thứ tự $k = 2\ \text{bit}$ (` + '`0, 1, 2, 3`' + String.raw`), **Selective Repeat** dùng kích thước cửa sổ $N = 3$ vẫn luôn phân biệt chính xác gói mới và gói gửi lại ngay cả khi toàn bộ ACK cửa sổ đầu bị mất.`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`Với $k = 3\ \text{bit}$ (không gian $8$ số hiệu), kích thước cửa sổ hợp lệ lớn nhất của **Go-Back-N** là $4$ và của **Selective Repeat** là $7$.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Công thức vàng: GBN $N \le 2^k - 1$, SR $N \le 2^{k-1}$. Với $k=2$, SR chỉ tối đa $N = 2$ ($N=3$ gây **SR Dilemma**!). Với $k=3$, GBN tối đa $7$, SR tối đa $4$ (câu D bị đảo ngược!).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Đúng điều kiện biên cửa sổ GBN/SR và nguyên tắc gửi lại ACK cho cửa sổ cũ trong SR Receiver.',
            String.raw`**C — SAI:** $k = 2, N = 3 > 2^{2-1} = 2$ chính là ví dụ kinh điển gây **SR Dilemma** (không phân biệt được ` + '`pkt 0`' + String.raw` mới hay cũ).`,
            String.raw`**D — SAI:** Đảo ngược hai giá trị — với $k = 3$, GBN tối đa là **` + '`7`' + String.raw`** và SR tối đa là **` + '`4`' + String.raw`**.`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 3 (Câu 56–60) ---------------------
    {
      id: 'mock-csc10008-e3-q56',
      number: 56,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc **TCP Segment Header**, kích thước **MSS**, 6 cờ điều khiển và quy tắc đánh số thứ tự của TCP:`,
      options: [
        {
          label: 'A',
          text: String.raw`TCP Header có kích thước tối thiểu **$20\ \text{bytes}$** (khi ` + '`Header Length = 5`' + String.raw`, đơn vị từ $4\ \text{bytes}$) và tối đa **$60\ \text{bytes}$** (khi ` + '`Options`' + String.raw` đạt $40\ \text{bytes}$).`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`**MSS (Maximum Segment Size)** là kích thước tối đa của **phần dữ liệu tầng Ứng dụng** trong một TCP segment (không tính header TCP và IP); trên Ethernet chuẩn $\text{MTU} = 1500\ \text{B}$ (không Options), $\text{MSS} = 1460\ \text{bytes}$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong TCP, cờ `SYN` và `FIN` không mang payload nên tiêu tốn `0` số thứ tự, còn gói `ACK` thuần (payload `0` byte) tiêu tốn `1` số thứ tự.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '6 cờ điều khiển chuẩn trong TCP Header gồm: `SYN` (thiết lập), `ACK` (xác nhận hợp lệ), `FIN` (đóng kết nối), `RST` (ngắt/reset khẩn), `PSH` (đẩy dữ liệu lên ứng dụng ngay) và `URG` (dữ liệu khẩn cấp hợp lệ).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bẫy ngược ở C: cờ **`SYN` và `FIN`** mỗi cờ tiêu tốn **`1`** số thứ tự ảo, còn gói **`ACK` thuần** (không payload, không SYN/FIN) tiêu tốn **`0`** số thứ tự!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** TCP Header `20–60 B`, MSS `1460 B` (`1500 - 20 - 20`) và chức năng 6 cờ điều khiển đều chính xác.',
            '**C — SAI:** Đảo ngược quy tắc — `SYN` và `FIN` tiêu tốn `1` số thứ tự, còn `ACK` thuần tiêu tốn `0` số thứ tự.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q57',
      number: 57,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế truyền lại (Timeout & **Fast Retransmit**) và thuật toán ước lượng RTT (EWMA với $\alpha = 0.125$, $\beta = 0.25$) trong TCP. Giả sử một kết nối đang có $\text{EstimatedRTT} = 100\ \text{ms}$, $\text{DevRTT} = 10\ \text{ms}$ và vừa đo được $\text{SampleRTT} = 68\ \text{ms}$:`,
      options: [
        {
          label: 'A',
          text: String.raw`Giá trị mới tính theo chuẩn Kurose–Ross/RFC 6298 là $\text{EstimatedRTT}_{\text{new}} = 96\ \text{ms}$, $\text{DevRTT}_{\text{new}} = 14.5\ \text{ms}$ và $\text{TimeoutInterval} = 154\ \text{ms}$.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Khi xảy ra **Timeout** trong TCP Sender đơn giản (Slide 3-145), bên gửi truyền lại đồng loạt **tất cả** các segment chưa được xác nhận trong cửa sổ và giảm một nửa `TimeoutInterval`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Cơ chế **Fast Retransmit** kích hoạt khi bên gửi nhận được **3 Duplicate ACKs** (tổng cộng 4 ACK mang cùng số thứ tự: 1 ACK gốc + 3 ACK trùng lặp) để truyền lại ngay segment bị mất trước khi timer hết hạn.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'TCP luôn đo `SampleRTT` cho cả các segment đã phải truyền lại (*retransmitted segments*) để tăng độ chính xác cho `EstimatedRTT`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Tính EWMA: $\text{Est}_{\text{new}} = 0.875 \times 100 + 0.125 \times 68 = 96\ \text{ms}$; $\text{Dev}_{\text{new}} = 0.75 \times 10 + 0.25 \times |68 - 96| = 7.5 + 7.0 = 14.5\ \text{ms}$; $\text{Timeout} = 96 + 4 \times 14.5 = 154\ \text{ms}$.`,
        'Khi timeout, TCP chỉ truyền lại **1 segment** cũ nhất (`SendBase`) và **nhân đôi** `TimeoutInterval`; không đo `SampleRTT` cho segment truyền lại (thuật toán Karn).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C',
          items: [
            String.raw`**A, C — ĐÚNG:** $\text{Est} = 96\ \text{ms}$, $\text{Dev} = 14.5\ \text{ms}$, $\text{TimeoutInterval} = 96 + 4 \times 14.5 = 154\ \text{ms}$; Fast Retransmit kích hoạt ở 3 Duplicate ACKs (tổng 4 ACK giống nhau).`,
            '**B — SAI:** Khi timeout, TCP chỉ truyền lại **1 segment** chưa ACK có `Seq` nhỏ nhất và **nhân đôi** `TimeoutInterval` (tăng gấp đôi theo cấp số nhân).',
            '**D — SAI:** Theo thuật toán Karn, TCP **không** đo `SampleRTT` cho các segment truyền lại để tránh nhập nhằng.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q58',
      number: 58,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về thiết lập kết nối **TCP 3-Way Handshake**, phòng chống **SYN Flood** và cơ chế tránh treo kết nối khi `rwnd = 0`:',
      options: [
        {
          label: 'A',
          text: 'Trong bước 3 của **3-Way Handshake**, Client gửi `ACK=1, Seq=x+1, Ack=y+1` (có thể mang kèm dữ liệu ứng dụng ngay) và chuyển sang trạng thái `ESTABLISHED`.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong tấn công **SYN Flood**, kẻ tấn công gửi ồ ạt các gói `SYN` mà không hoàn tất bước 3 `ACK` làm cạn hàng đợi bán mở (`SYN_RCVD`); biện pháp phòng chống kinh điển là **SYN Cookies**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi bên nhận quảng bá `rwnd = 0`, bên gửi dừng gửi dữ liệu lớn nhưng định kỳ gửi các **segment thăm dò 1 byte** (*Zero-Window Probe*) để tránh bế tắc (*deadlock*) khi bộ đệm nhận trống trở lại.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Ở bước 2 của 3-Way Handshake, Server từ trạng thái `LISTEN` gửi lại `SYN-ACK` và lập tức chuyển sang trạng thái `ESTABLISHED` mà không cần chờ gói `ACK` bước 3 từ Client.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Ở bước 2, Server mới chỉ chuyển từ `LISTEN` sang **`SYN_RCVD`**; chỉ sau khi nhận `ACK` bước 3 từ Client thì Server mới vào `ESTABLISHED`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp chính xác 3-Way Handshake (Slide 3-146), SYN Flood/SYN Cookies và Zero-Window Probe 1 byte (`chapter3.ts` Topic 3).',
            '**D — SAI:** Sau bước 2, Server ở trạng thái **`SYN_RCVD`** (bán mở), chưa vào `ESTABLISHED`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q59',
      number: 59,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Phân biệt **Kiểm soát luồng (Flow Control)** với **Kiểm soát tắc nghẽn (Congestion Control)**, 3 chi phí tắc nghẽn và cơ chế **ECN** trong TCP:`,
      options: [
        {
          label: 'A',
          text: String.raw`Khi một phiên TCP có $\text{cwnd} = 24\ \text{KB}$ và $\text{rwnd} = 10\ \text{KB}$, lượng dữ liệu chưa ACK tối đa trên đường truyền được giới hạn bởi $\max(\text{cwnd}, \text{rwnd}) = 24\ \text{KB}$.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`**Flow Control** dùng ` + '`rwnd`' + String.raw` (bên nhận báo về) để bảo vệ bộ đệm bên nhận, còn **Congestion Control** dùng ` + '`cwnd`' + String.raw` (bên gửi tự điều chỉnh) để bảo vệ lõi mạng; cửa sổ gửi hiệu dụng luôn là $\min(\text{cwnd}, \text{rwnd})$.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong cơ chế **ECN (Explicit Congestion Notification)**, router khi bị tắc nghẽn sẽ trực tiếp tự tạo một gói TCP `RST` gửi ngược về bên gửi mà không cần đi qua bên nhận.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Một trong 3 chi phí kinh điển của tắc nghẽn mạng là **lãng phí thượng nguồn (*downstream drop*)**: khi gói tin bị hủy ở router phía sau, toàn bộ băng thông các router phía trước đã dùng để chuyển tiếp nó trở nên vô ích; còn trong **ECN**, router đánh dấu bit ECN ở IP Header → bên nhận bật cờ **`ECE`** trong TCP ACK → bên gửi giảm `cwnd` và bật cờ **`CWR`**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Cửa sổ gửi hiệu dụng là $\min(\text{cwnd}, \text{rwnd})$ (không phải $\max$); ECN hoạt động theo chuỗi 3 mắt xích ` + '`IP ECN → TCP ECE → TCP CWR`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, D',
          items: [
            String.raw`**B, D — ĐÚNG:** Phân biệt đúng ` + '`rwnd`' + String.raw` vs ` + '`cwnd`' + String.raw`, hiệu quả $\min(\text{cwnd}, \text{rwnd})$, chi phí downstream drop và cơ chế ECN/ECE/CWR.`,
            String.raw`**A — SAI:** Phải lấy **` + '`min`' + String.raw`**, tức $10\ \text{KB}$, để đồng thời không tràn buffer bên nhận và không gây nghẽn mạng.`,
            '**C — SAI:** Router ECN chỉ đánh dấu 2 bit trong IP Header chuyển tiếp tới bên nhận, không gửi TCP `RST` trực tiếp về nguồn.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q60',
      number: 60,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét **TCP Tahoe vs TCP Reno**, thông lượng TCP trung bình, tính công bằng **TCP Fairness** và giao thức **QUIC (HTTP/3)**:`,
      options: [
        {
          label: 'A',
          text: 'Khi xảy ra **Timeout**, **TCP Reno** chỉ cắt giảm `cwnd` đi một nửa nhờ Fast Recovery, khác với **TCP Tahoe** cắt về `1 MSS`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khi nhận **3 Duplicate ACKs** tại `cwnd = 12 MSS`, cả Tahoe và Reno đều đặt `ssthresh = 6 MSS`, nhưng **TCP Tahoe** đặt `cwnd = 1 MSS` (về Slow Start) còn **TCP Reno** hạ `cwnd` về khoảng một nửa (`6 MSS`) và tăng tuyến tính (`+1 MSS/RTT`) trong Congestion Avoidance.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Một kết nối TCP có $\text{MSS} = 1500\ \text{bytes}$, $\text{RTT} = 45\ \text{ms}$, mất gói đều đặn tại $W = 32\ \text{MSS} = 48\,000\ \text{bytes}$ sẽ đạt thông lượng trung bình $0.75 \cdot \frac{W}{\text{RTT}} = 800\,000\ \text{bytes/s} = 6.4\ \text{Mbps}$; ngoài ra lưu lượng UDP hoặc việc mở nhiều kết nối TCP song song làm suy giảm **TCP Fairness**.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**QUIC** chạy ở **tầng Application trên nền UDP** (nền tảng HTTP/3), gộp bắt tay vận chuyển và mã hóa TLS thành **1 RTT** duy nhất và hỗ trợ nhiều luồng song song độc lập **không bị nghẽn đầu dòng (no HOL blocking)**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bẫy kinh điển ở A: gặp **Timeout**, CẢ TCP Reno lẫn TCP Tahoe đều hạ **`cwnd = 1 MSS`**!',
        String.raw`Kiểm tra thông lượng ở C: $0.75 \times 48\,000 / 0.045 = 800\,000\ \text{B/s} \times 8 = 6.4\ \text{Mbps}$.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C, D',
          items: [
            String.raw`**B, C, D — ĐÚNG:** Khác biệt Tahoe vs Reno ở 3 Duplicate ACKs, tính toán $0.75 \times 48\,000 / 0.045 \times 8 = 6.4\ \text{Mbps}$, yếu tố phá vỡ TCP Fairness và 3 ưu điểm cốt lõi của QUIC (Slides Eng 3-137..3-148).`,
            '**A — SAI:** Khi xảy ra **Timeout**, TCP Reno cũng hạ **`cwnd = 1 MSS`** về Slow Start giống hệt TCP Tahoe.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 4 (Câu 61–70) ---------------------
    {
      id: 'mock-csc10008-e3-q61',
      number: 61,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cấu trúc và hoạt động các trường trong **Header IPv4 (20–60 bytes)** khi gói tin đi qua các Router:',
      options: [
        {
          label: 'A',
          text: 'Trường **`IHL` (4 bit)** đo chiều dài IP Header theo đơn vị **4 bytes (word 32-bit)** (không Options thì `IHL = 5` = `20 bytes`); nếu có `Options` chưa tròn bội số 32 bit thì phải chèn thêm bit `0` vào trường **`Padding`**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trường **`Header Checksum`** của IPv4 kiểm tra lỗi cho cả phần IP Header lẫn toàn bộ phần dữ liệu (Payload) và không bao giờ phải tính lại tại các Router trung gian.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Trường **`TTL` (8 bit)** giảm đi `1` sau mỗi Router đi qua để ngăn gói tin lặp vô tận; khi `TTL` giảm về `0` trước khi đến đích, Router hủy gói và gửi thông điệp báo lỗi **ICMP Time Exceeded** về nguồn.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trường **`ToS`** phục vụ quản lý chất lượng dịch vụ (QoS/ECN), còn trường **`Protocol` (8 bit)** chỉ ra giao thức tầng trên nhận dữ liệu tại đích: **`1` = ICMP**, **`6` = TCP** và **`17` = UDP**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bẫy ở B: IPv4 `Header Checksum` **chỉ kiểm tra phần IP Header** (không kiểm tra Payload) và **phải tính lại tại mỗi Router** vì trường `TTL` giảm đi 1 sau từng chặng!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp hoàn toàn bảng trường IPv4 Header (`chapter4.ts` Topic 2, trọng tâm `NetworkLayerEng.pdf` p.17–19).',
            '**B — SAI:** `Header Checksum` chỉ bao phủ phần Header và bắt buộc tính lại tại mỗi Router do `TTL` thay đổi.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q62',
      number: 62,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Một gói IPv4 Datagram có ` + '`Total Length = 2420 bytes`' + String.raw` (Header chuẩn $20\ \text{bytes}$, cờ ` + '`DF = 0`' + String.raw`) đi qua liên kết có ` + '`MTU = 1000 bytes`' + String.raw`. Về kết quả phân mảnh và nguyên tắc lắp ghép IPv4:`,
      options: [
        {
          label: 'A',
          text: String.raw`Vì $\text{MTU} - 20 = 980$ không chia hết cho $8$, payload cực đại của mỗi mảnh không cuối bắt buộc làm tròn xuống $P_{\max} = \lfloor 980/8 \rfloor \times 8 = 976\ \text{bytes}$ (tức ` + '`Total Length = 996 bytes`' + String.raw`).`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Gói tin bị chia thành **3 mảnh** có cùng `Identification`, trong đó mảnh 2 có `(Total Length = 996, MF = 1, Offset = 122)` và mảnh 3 (cuối) có `(Total Length = 468, MF = 0, Offset = 244)`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Nếu một mảnh phân mảnh đi tới Router tiếp theo có MTU lớn hơn, Router trung gian đó sẽ tự động lắp ghép (*reassembly*) tất cả các mảnh lại thành gói gốc `2420 bytes` trước khi chuyển tiếp.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Nếu gói IPv4 có cờ `DF = 1` và kích thước lớn hơn MTU của đường ra, Router vẫn cứ phân mảnh bình thường và chỉ gửi cảnh báo lên tầng Ứng dụng.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Tính: $D = 2420 - 20 = 2400\ \text{B}$; $P_{\max} = \lfloor 980/8 \rfloor \times 8 = 122 \times 8 = 976\ \text{B}$; $2400 = 976 + 976 + 448 \implies 3$ mảnh; mảnh 3: ` + '`Total = 448 + 20 = 468`' + String.raw`, ` + '`Offset = 1952/8 = 244`' + String.raw`.`,
        'Lắp ghép (reassembly) **CHỈ** diễn ra tại máy đích cuối cùng; nếu `DF = 1` mà gói > MTU thì Router hủy gói và gửi ICMP Fragmentation Needed.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B',
          items: [
            String.raw`**A, B — ĐÚNG:** $P_{\max} = 976\ \text{B}$; 3 mảnh lần lượt là ` + '`(996, MF=1, Off=0)`' + String.raw`, ` + '`(996, MF=1, Off=122)`' + String.raw`, ` + '`(468, MF=0, Off=244)`' + String.raw` (tổng payload $976+976+448 = 2400\ \text{B}$).`,
            '**C — SAI:** Các mảnh có thể đi đường khác nhau nên Router trung gian **không** lắp ghép; chỉ Destination Host mới lắp ghép.',
            '**D — SAI:** Cờ `DF = 1` (*Don\'t Fragment*) cấm phân mảnh — Router buộc hủy gói và gửi ICMP Type 3 Code 4.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q63',
      number: 63,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về phân lớp địa chỉ IPv4 (Class A–E), các dải **Private IP (RFC 1918)**, địa chỉ đặc biệt và tổ chức quản lý địa chỉ:',
      options: [
        {
          label: 'A',
          text: 'Ba dải **Private IPv4** theo RFC 1918 gồm: `10.0.0.0/8`, `172.16.0.0/12` (`172.16.x.x` – `172.31.x.x`) và `192.168.0.0/16`; địa chỉ `172.32.5.1` là **Public IP**, không thuộc dải Private.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Lớp **D** (`224.0.0.0 – 239.255.255.255`, bit đầu `1110`) dành cho truyền **Multicast**; dải `127.0.0.0/8` là **Loopback** (`localhost`); dải `169.254.0.0/16` là **APIPA** (tự cấp khi lỗi DHCP).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Mỗi thiết bị Router có 3 cổng mạng chỉ sử dụng duy nhất 1 địa chỉ IPv4 chung cho cả 3 cổng để tiết kiệm không gian địa chỉ.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Tổ chức **ICANN** phân bổ các khối địa chỉ IP thông qua 5 tổ chức đăng ký khu vực (**RIRs**) và quản lý vùng tên miền gốc (DNS root zone).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Địa chỉ IP gắn với từng **giao diện mạng (interface)** nên 1 Router có 3 cổng nối 3 subnet sẽ có 3 địa chỉ IP khác nhau.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Chính xác 3 dải RFC 1918 (và bẫy `172.32.5.1` là Public), lớp D Multicast / Loopback / APIPA và vai trò ICANN (`chapter4.ts` Topic 3).',
            '**C — SAI:** Địa chỉ IP gắn với từng **interface**; Router nối nhiều mạng phải có một IP riêng cho mỗi interface.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q64',
      number: 64,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Xét kỹ thuật chia mạng con **Subnetting** trên khối ` + '`192.168.50.0/24`' + String.raw` và các prefix CIDR đặc biệt:`,
      options: [
        {
          label: 'A',
          text: 'Địa chỉ mặt nạ `255.255.200.0` là một Subnet Mask hợp lệ để chia mạng con vì số `200` nhỏ hơn `255`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Để chia ` + '`192.168.50.0/24`' + String.raw` thành **6 subnet bằng nhau**, cần mượn $n = 3$ bit (vì $2^2 = 4 < 6 \le 2^3 = 8$), thu được prefix **` + '`/27`' + String.raw`** (` + '`255.255.255.224`' + String.raw`), tạo ra ` + '`8`' + String.raw` subnet (dùng 6, dự phòng 2), mỗi subnet có **$30$ host khả dụng**.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Mạng `/30` (`255.255.255.252`) có đúng `2` địa chỉ host hợp lệ, thường dùng cho liên kết **Point-to-Point** giữa 2 Router; prefix `/32` biểu diễn tuyến định danh duy nhất `1` host (*host route*).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong phương pháp chia không đều **VLSM**, ta bắt buộc phải cấp phát cho subnet có **số lượng host nhỏ nhất trước** rồi mới cấp tới subnet lớn nhất để tránh chồng lấn địa chỉ.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Octet của Subnet Mask chỉ có thể nhận 9 giá trị có bit 1 liên tiếp (`0, 128, 192, 224, 240, 248, 252, 254, 255`) → `200` (`11001000`) không hợp lệ!',
        'VLSM luôn sắp xếp số host **giảm dần (lớn nhất chia trước)** để mọi Network ID chia hết cho Block Size.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C',
          items: [
            String.raw`**B, C — ĐÚNG:** Chia 6 subnet cần $n = 3$ bit → ` + '`/27`' + String.raw` (8 subnet, 30 host/subnet); ` + '`/30`' + String.raw` cho Point-to-Point (2 host) và ` + '`/32`' + String.raw` cho host route.`,
            '**A — SAI:** `200 = 11001000` có các bit `1` không liên tiếp nên không phải Subnet Mask hợp lệ.',
            '**D — SAI:** VLSM phải chia từ **lớn nhất xuống nhỏ nhất**, nếu chia nhỏ trước sẽ làm sai căn lề block size và chồng lấn địa chỉ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q65',
      number: 65,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy tắc rút gọn và mở rộng địa chỉ **IPv6 (128 bit)** theo chuẩn **RFC 5952** (`IPaddress.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ IPv6 đầy đủ `2001:0000:0000:00a0:0000:0000:0000:0001` rút gọn chuẩn nhất theo RFC 5952 thành **`2001:0:0:a0::1`** (bỏ chữ số `0` đứng đầu mỗi nhóm, giữ nguyên số `0` đứng cuối trong `00a0 → a0` và thay cụm `0000` liên tiếp dài nhất gồm 3 nhóm bằng duy nhất 1 dấu `::`).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Địa chỉ `2001:0000:0000:00a0:0000:0000:0000:0001` có thể rút gọn hợp lệ thành `2001::a::1` bằng cách dùng hai dấu `::` cho cả hai cụm `0000` và xóa luôn số `0` ở cuối nhóm `00a0`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Địa chỉ Loopback đầy đủ `0000:0000:0000:0000:0000:0000:0000:0001` rút gọn chuẩn thành **`::1`**, còn địa chỉ toàn bit `0` rút gọn thành **`::`**; theo RFC 5952, không dùng `::` thay cho chỉ 1 nhóm `0000` đơn lẻ và khi hai cụm `0000` dài bằng nhau thì rút gọn cụm nằm bên trái.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Khi mở rộng đầy đủ 8 nhóm $\times$ 4 ký tự hex, địa chỉ Link-Local rút gọn **` + '`fe80::20c:0:10`' + String.raw`** tương ứng chính xác với **` + '`fe80:0000:0000:0000:0000:020c:0000:0010`' + String.raw`** (vì có $4$ nhóm tường minh nên ` + '`::`' + String.raw` bù đúng $8 - 4 = 4$ nhóm ` + '`0000`' + String.raw`).`,
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra `2001:0000:0000:00a0:0000:0000:0000:0001`: bỏ số `0` đầu → `2001:0:0:a0:0:0:0:1`; cụm dài nhất là 3 nhóm `0:0:0` → **`2001:0:0:a0::1`**.',
        'Kiểm tra 2 bẫy ở B: (1) tuyệt đối cấm dùng `::` 2 lần trong cùng 1 địa chỉ; (2) tuyệt đối không bỏ số `0` ở cuối (`00a0` là `a0`, không phải `a`!).',
        String.raw`Kiểm tra mở rộng ` + '`fe80::20c:0:10`' + String.raw`: có 4 nhóm tường minh (` + '`fe80`' + String.raw`, ` + '`020c`' + String.raw`, ` + '`0000`' + String.raw`, ` + '`0010`' + String.raw`) nên ` + '`::`' + String.raw` bù $8 - 4 = 4$ nhóm ` + '`0000`' + String.raw`.`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Rút gọn `2001:0:0:a0::1`, Loopback `::1`, quy tắc RFC 5952 (không rút 1 nhóm `0` đơn lẻ, ưu tiên cụm bên trái khi hòa) và mở rộng `fe80::20c:0:10` → `fe80:0000:0000:0000:0000:020c:0000:0010` đều chính xác tuyệt đối.',
            '**B — SAI:** Mắc đồng thời 2 lỗi cấm kỵ của IPv6: dùng dấu `::` hai lần (gây nhập nhằng khi bung ngược) và xóa nhầm số `0` đứng cuối của nhóm `00a0` thành `a` (làm sai giá trị `0x00a0 ≠ 0x000a`).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q66',
      number: 66,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế dịch địa chỉ **NAT / PAT (NAPT)** và **Port Forwarding** trên Router biên có WAN IP `138.76.29.7`:',
      options: [
        {
          label: 'A',
          text: 'Nhờ dùng số hiệu **Port 16-bit**, một địa chỉ Public IPv4 duy nhất (`138.76.29.7`) có thể phục vụ đồng thời hơn `60,000` kết nối từ các máy Private IP trong LAN, giúp tiết kiệm IPv4 và cho phép đổi ISP mà không phải đổi IP nội bộ.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'NAT chỉ xử lý thuần túy ở Tầng 3 (chỉ đọc/ghi địa chỉ IP), hoàn toàn không bao giờ chỉnh sửa trường Port của Tầng 4 nên tuân thủ tuyệt đối nguyên lý End-to-End.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Không có bất kỳ cách nào để một máy ngoài Internet chủ động kết nối tới một Web Server đặt sau NAT Router.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Để cho phép máy ngoài Internet chủ động truy cập một máy chủ nằm bên trong mạng nội bộ sau NAT, quản trị viên cấu hình **Port Forwarding** ánh xạ tĩnh một cổng WAN cố định vào đúng `(LAN IP, Port)` của máy chủ đó; mặt khác NAT gây tranh cãi vì can thiệp sửa cả trường **Port ở tầng 4**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'NAT/PAT sửa cả IP (L3) lẫn Port (L4) → vi phạm phân tầng & nguyên lý End-to-End; Port Forwarding giải quyết bài toán truy cập vào server đứng sau NAT (`chapter4.ts` Topic 4).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, D',
          items: [
            String.raw`**A, D — ĐÚNG:** Khớp hoàn toàn lợi ích NAPT (1 Public IP hỗ trợ $> 60{,}000$ kết nối), Port Forwarding (` + '`NetworkLayerEng.pdf`' + String.raw` p.28) và tranh cãi kiến trúc của NAT.`,
            '**B — SAI:** NAPT/PAT bắt buộc phải đọc và viết lại số hiệu **Port ở tầng 4** (và tính lại checksum), đây chính là điểm gây tranh cãi vi phạm End-to-End.',
            '**C — SAI:** Có thể giải quyết bằng cấu hình **Port Forwarding** tĩnh trên NAT Router.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q67',
      number: 67,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về giao thức báo lỗi & chẩn đoán mạng **ICMP** (tầng hoạt động, các mã Type/Code tiêu biểu và 3 ngoại lệ không gửi ICMP):',
      options: [
        {
          label: 'A',
          text: '**ICMP** là giao thức thuộc **Tầng Mạng (Layer 3)** (được đóng gói trong phần payload của IP với `Protocol = 1`); lệnh **`ping`** sử dụng cặp **Type 8 (`Echo Request`)** và **Type 0 (`Echo Reply`)**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **ICMP Type 3 (`Destination Unreachable`)**, các mã `Code 0, 1, 2, 3` lần lượt biểu thị không tới được mạng (`network`), máy (`host`), giao thức (`protocol`) và cổng (`port`).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Để tránh bão gói tin lỗi, hệ thống **KHÔNG** gửi thông điệp báo lỗi ICMP cho: (1) bản thân một thông điệp lỗi ICMP, (2) gói Broadcast hoặc Multicast, và (3) các mảnh phân mảnh không phải mảnh đầu tiên (`Fragment Offset > 0`).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'ICMP là giao thức thuộc **Tầng Giao vận (Layer 4)** chạy trên TCP cổng `7` để đảm bảo báo lỗi tin cậy không mất gói.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'ICMP thuộc **Tầng Mạng (Layer 3)** (`Protocol = 1`), KHÔNG phải tầng Transport; thuộc lòng 3 trường hợp không gửi ICMP (`MMT.pdf` tr. 27–28).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Đúng tầng hoạt động, mã `ping` (8/0), bảng `Type 3 Code 0..3` và 3 quy tắc miễn sinh báo lỗi ICMP.',
            '**D — SAI:** ICMP nằm ở **Tầng Mạng (Layer 3)** trực tiếp trên IP (`Protocol = 1`), không chạy trên TCP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q68',
      number: 68,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cấu trúc địa chỉ **IPv6 (128-bit)**, quy tắc rút gọn và các loại địa chỉ IPv6 (`IPaddress.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ rút gọn `2001:db8::50::1` hoàn toàn hợp lệ vì cả hai dấu `::` đều thay thế cho các nhóm `0000` liên tiếp.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Địa chỉ IPv6 dài **128 bit** gồm 8 nhóm 16-bit thập lục phân (chuẩn chia 64 bit Network Prefix + 64 bit Interface ID); ký hiệu `::` chỉ được xuất hiện **tối đa 1 lần** trong một địa chỉ.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'IPv6 vẫn duy trì địa chỉ Broadcast `FFFF:FFFF::FFFF` để gửi gói tin quảng bá tới mọi thiết bị trên toàn mạng LAN giống IPv4.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'IPv6 **không còn khái niệm Broadcast** (thay bằng **Multicast** `ff00::/8`); các tiền tố chuẩn gồm **Global Unicast (`2000::/3`)**, **Link-Local (`fe80::/10`)**, **Unique Local (`fc00::/7`)** và Loopback **`::1`**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Hai quy tắc vàng IPv6: (1) dấu `::` **tối đa 1 lần** duy nhất; (2) IPv6 **bỏ hẳn Broadcast**, thay bằng Multicast `ff00::/8`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Đúng cấu trúc 128-bit, giới hạn 1 dấu `::` và các dải địa chỉ IPv6 trong `IPaddress.pdf`.',
            '**A — SAI:** Dùng 2 dấu `::` trong cùng địa chỉ là **bất hợp lệ** vì gây nhập nhằng số nhóm `0000` ở mỗi vị trí.',
            '**C — SAI:** IPv6 đã loại bỏ hoàn toàn Broadcast.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q69',
      number: 69,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Khi so sánh **Header IPv6 với IPv4** và cơ chế chuyển đổi **IPv6 Tunneling** qua vùng lõi mạng IPv4 (`NetworkLayer.pdf` p.35–38):',
      options: [
        {
          label: 'A',
          text: 'Header cơ bản của **IPv6** có kích thước **cố định `40 bytes`**, dùng trường **`Hop Limit`** (8 bit) thay cho `TTL` của IPv4 và dùng chuỗi **`Extension Headers`** trỏ qua trường **`Next Header`** thay cho phần Options cố định.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'So với IPv4, Header IPv6 lược bỏ hoàn toàn **`Header Checksum`** (giúp Router không phải tính lại checksum ở mỗi hop) và không hỗ trợ phân mảnh tại Router trung gian.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Để triển khai IPv6 trên Internet toàn cầu, mọi Router bắt buộc phải nâng cấp đồng loạt trong cùng một ngày (*flag day*) vì gói IPv6 không thể đi qua mạng lõi IPv4.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong kỹ thuật **IPv6 Tunneling**, giữa hai Router song ngăn xếp (`IPv6/v4`) ngăn cách bởi các Router thuần IPv4, toàn bộ gói **IPv6 gốc được đóng gói làm Payload bên trong gói IPv4** đi qua đường hầm rồi tháo vỏ IPv4 ở đầu ra đường hầm.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Không thể có *flag day* cho toàn Internet → dùng **IPv6 Tunneling** (*"packet within a packet"*): bọc datagram IPv6 vào payload của IPv4 qua lõi IPv4.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Header IPv6 cố định `40 B`, `Hop Limit`, `Next Header`, bỏ Checksum/Fragmentation tại Router và cơ chế IPv6 Tunneling khớp 100% `NetworkLayer.pdf` p.35–38.',
            '**C — SAI:** Thực tế áp dụng chuyển đổi dần dần (*no flag days*) nhờ kỹ thuật **Tunneling** qua lõi IPv4.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q70',
      number: 70,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh **IPv6 Base Header (40 bytes)** với **IPv4 Header**, 3 phiên bản giao thức IP và các đặc tính cốt lõi của **IPv6** (`MMT.pdf` tr. 7 & `NetworkLayer.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Giao thức IP gồm 3 phiên bản là **IPv4**, **IPv5 (`RFC 1819`)** và **IPv6**; **IPv6 Base Header** có kích thước cố định **`40 bytes`** gồm các trường: `Version` (`4 bit`), `Traffic Class` (`8 bit`), **`Flow Label` (`20 bit`)**, `Payload Length` (`16 bit`), **`Next Header`** (`8 bit`), **`Hop Limit`** (`8 bit` thay `TTL`) và hai địa chỉ `128 bit`.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giống IPv4, Header cơ bản của IPv6 vẫn giữ lại trường **`Header Checksum` (`16 bit`)** tính lại tại mỗi Router, vẫn hỗ trợ phân mảnh gói tin tại Router trung gian và giữ nguyên địa chỉ **Broadcast** tầng mạng.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'So với IPv4, **IPv6** lược bỏ hoàn toàn **`Header Checksum`** và phân mảnh tại Router để tăng tốc chuyển tiếp, xóa bỏ **Broadcast** (thay bằng **Multicast** và **Anycast**), đồng thời hỗ trợ bảo mật tầng mạng **IPsec** và tự động cấu hình địa chỉ không trạng thái **SLAAC**.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'IPv6 có kích thước Header cơ bản thay đổi linh hoạt từ `20` đến `60 bytes` nhờ trường `IHL` và `Padding`, đồng thời không hỗ trợ **IPsec** hay **SLAAC** nên mọi máy trạm IPv6 vẫn bắt buộc dùng NAT.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra tổng độ dài IPv6 Base Header: `4 + 8 + 20 + 16 + 8 + 8 + 128 + 128 = 320 bits = 40 bytes` cố định!',
        'Đối chiếu `MMT.pdf` tr. 7 (3 phiên bản `IPv4, IPv5 RFC 1819, IPv6`) và `NetworkLayer.pdf` p.35–36: IPv6 bỏ Checksum, bỏ Router fragmentation, bỏ Broadcast (thay bằng Multicast & Anycast), hỗ trợ IPsec và SLAAC.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Chính xác 3 phiên bản `IPv4/IPv5/IPv6`, đầy đủ các trường trong `40 bytes` IPv6 Base Header (`Flow Label 20-bit`, `Next Header`, `Hop Limit`), bỏ Checksum/Router fragmentation/Broadcast (thay bằng Multicast & Anycast), cùng hỗ trợ **IPsec** và **SLAAC**.',
            '**B — SAI:** IPv6 đã **lược bỏ** `Header Checksum`, **cấm** Router phân mảnh và **không còn** Broadcast.',
            '**D — SAI:** Header biến thiên `20–60 bytes` có `IHL` và `Padding` là đặc trưng của **IPv4**; IPv6 cố định `40 bytes` và hỗ trợ cả **IPsec** lẫn **SLAAC**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },

    // --------------------- CHƯƠNG 5 (Câu 71–80) ---------------------
    {
      id: 'mock-csc10008-e3-q71',
      number: 71,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh các phiên bản **HTTP/1.1, HTTP/2, HTTP/3**, đặc tính **Stateful vs Stateless**, cơ chế **Cookie** và giao thức bảo mật **HTTPS** (`MMT.pdf` tr. 13–14):',
      options: [
        {
          label: 'A',
          text: '**HTTP** là giao thức **stateless** (mỗi request độc lập) giúp đơn giản, dễ quản lý và mở rộng (tránh nhược điểm khó khôi phục và dễ mất đồng bộ của mô hình **stateful**); để duy trì phiên người dùng, ứng dụng Web dùng **Cookie** gồm **4 thành phần** (`Set-Cookie:` trong Response, `Cookie:` trong Request, tệp cookie trên trình duyệt và CSDL back-end tại Server).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**HTTP/1.1** mặc định đóng kết nối TCP sau mỗi đối tượng giống HTTP/1.0, còn **HTTP/2** bỏ hoàn toàn TCP để chạy trên UDP và **HTTP/3** quay lại dùng TCP không mã hóa.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Chỉ cần sử dụng **Cookie** trên kết nối **HTTP thường (`port 80`)** thì toàn bộ mật khẩu và nội dung Web đã được mã hóa tương đương **TLS/SSL**, hoàn toàn loại bỏ nguy cơ nghe lén và **Session Hijacking**.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**HTTP/1.1** mặc định dùng kết nối TCP duy trì (*persistent*), **HTTP/2** gửi nhiều đối tượng song song bằng chia **frame** truyền xen kẽ trên TCP (giảm trễ tải trang và HOL blocking tầng ứng dụng), **HTTP/3** chạy trên **QUIC/UDP** tích hợp bảo mật nhanh hơn, còn **HTTPS (`port 443`)** là **HTTP + TLS/SSL** giúp mã hóa dữ liệu và bảo vệ Cookie phiên trước rủi ro An toàn mạng khi kết hợp cờ `Secure`, `HttpOnly`, `SameSite`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 13–14: HTTP stateless (tránh khó khôi phục, dễ mất đồng bộ của stateful); HTTP/1.1 = Persistent TCP, HTTP/2 = frame multiplexing trên TCP, HTTP/3 = QUIC/UDP + TLS, HTTPS = HTTP + TLS/SSL.',
        'Cookie có 4 thành phần nhưng **không** tự mã hóa đường truyền — phải kết hợp HTTPS (`Secure`), `HttpOnly`, `SameSite` để giảm rủi ro Session Hijacking/XSS.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 13–14 và `chapter2.ts` về Stateless vs Stateful, 4 thành phần Cookie, lộ trình tiến hóa HTTP/1.1 → HTTP/2 → HTTP/3 và bảo mật HTTPS (HTTP + TLS/SSL).',
            '**B — SAI:** HTTP/1.1 mặc định là **Persistent TCP**; **HTTP/2** vẫn chạy trên TCP (chỉ **HTTP/3** mới chuyển sang **QUIC/UDP** tích hợp TLS).',
            '**C — SAI:** Cookie **không** mã hóa lưu lượng — gửi Cookie phiên qua HTTP thường (`port 80`) rất dễ bị nghe lén và chiếm quyền phiên (**Session Hijacking**).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q72',
      number: 72,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** So sánh các kỹ thuật phát hiện và sửa lỗi (**1D Parity, 2D Parity, Checksum và CRC**):`,
      options: [
        {
          label: 'A',
          text: String.raw`**Single-bit Parity (1D)** chỉ phát hiện được mọi lỗi có **số bit lỗi là lẻ** ($1, 3, 5, \dots$), bỏ sót lỗi số chẵn bit và không sửa lỗi; **2D Parity** vừa phát hiện vừa **sửa được mọi lỗi $1$ bit** tại giao điểm hàng sai và cột sai.`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`Trong thuật toán **CRC** dùng chuỗi sinh $G$ dài $r + 1$ bit (bậc $r$), phép cộng và trừ đều là phép **XOR** không mượn; CRC có thể phát hiện mọi lỗi cụm (*burst error*) dài **$< r + 1$ bit** ($\le r$ bit).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Ở phía nhận **CRC**, bên nhận chia **trực tiếp** toàn bộ khung nhận được $T'$ ($d + r$ bit, **không thêm $r$ số ` + '`0`' + String.raw`**) cho $G$ theo modulo-2; nếu số dư khác $0$ thì phát hiện có lỗi và hủy khung.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong Ethernet chuẩn, mã **CRC-32** ở cuối khung dùng để tự động xác định vị trí bit lỗi và sửa ngay mọi lỗi cụm dài tới 32 bit mà không cần hủy khung.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Bẫy ở D: **CRC là mã phát hiện lỗi**, KHÔNG tự sửa lỗi trong Ethernet chuẩn — khi dư $\neq 0$, bên nhận hủy khung (*discard*)!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            String.raw`**A, B, C — ĐÚNG:** Chính xác khả năng của 1D/2D Parity, phép chia XOR trong CRC, phát hiện burst error $\le r$ bit và quy trình kiểm tra phía nhận không đệm thêm ` + '`0`' + String.raw`.`,
            '**D — SAI:** CRC chỉ **phát hiện** lỗi; Ethernet gặp lỗi CRC sẽ hủy frame lặng lẽ thay vì tự sửa.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t1',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q73',
      number: 73,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Kiểm chứng giới hạn phát hiện/sửa lỗi theo **$d_{\min}$**, bất đẳng thức $2^p \ge d + p + 1$ và giải mã Syndrome **Hamming(7,4)** (` + '`HammingCode.pdf`' + String.raw`):`,
      options: [
        {
          label: 'A',
          text: String.raw`Một bộ mã có khoảng cách Hamming tối thiểu $d_{\min} = 4$ có thể phát hiện tối đa $4$ lỗi và tự sửa tối đa $2$ lỗi.`,
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Để truyền $d$ bit dữ liệu với khả năng sửa 1 bit lỗi, số bit parity tối thiểu $p$ phải thỏa $2^p \ge d + p + 1$ (cộng thêm $1$ cho trạng thái *không có lỗi*); chẳng hạn $d = 8$ cần $p = 4$ bit parity ($M = 12$ bit), đặt tại các vị trí lũy thừa của $2$ (` + '`1, 2, 4, 8`' + String.raw`).`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: String.raw`Theo quy tắc nhóm bit "lấy $k$, bỏ $k$" (đánh số ` + '`1..M`' + String.raw` từ trái sang phải), nếu từ mã Hamming(7,4) Even Parity chuẩn ` + '`0110011`' + String.raw` bị đảo bit tại vị trí ` + '`6`' + String.raw` thành ` + '`0110001`' + String.raw`, các nhóm $p_2$ và $p_4$ sẽ báo lỗi, cho syndrome $\text{pos} = 4 + 2 = 6$ định vị chính xác bit lỗi.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Nếu trong một từ mã Hamming(7,4) chỉ có duy nhất một bit parity (ví dụ `p4`) bị lật trên đường truyền, công thức syndrome sẽ trả về `0` và không thể phát hiện lỗi.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Kiểm tra A: với $d_{\min} = 4$, phát hiện $d_{\min} - 1 = 3$ lỗi và sửa $\lfloor (4-1)/2 \rfloor = 1$ lỗi (không phải 4 và 2!).`,
        String.raw`Kiểm tra C: ` + '`0110001`' + String.raw` → $p_1(1,3,5,7)=0\oplus 1\oplus 0\oplus 1 = 0$ (đúng), $p_2(2,3,6,7)=1\oplus 1\oplus 0\oplus 1 = 1$ (lỗi), $p_4(4,5,6,7)=0\oplus 0\oplus 0\oplus 1 = 1$ (lỗi) $\implies \text{pos} = 4 + 2 = 6$! Nếu riêng ` + '`p4`' + String.raw` lỗi thì chỉ ` + '`p4`' + String.raw` sai $\implies \text{pos} = 4$ (định vị được!).`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C',
          items: [
            String.raw`**B, C — ĐÚNG:** Bất đẳng thức $2^p \ge d + p + 1$ ($d = 8 \implies p = 4$), vị trí $2^k$ và phép kiểm syndrome cho ` + '`0110001`' + String.raw` ra $\text{pos} = 6$ hoàn toàn chính xác.`,
            String.raw`**A — SAI:** Với $d_{\min} = 4$, chỉ phát hiện tối đa $3$ lỗi và sửa tối đa $\lfloor 3/2 \rfloor = 1$ lỗi.`,
            String.raw`**D — SAI:** Nếu chính bit parity ` + '`p4`' + String.raw` bị lỗi, chỉ một mình nhóm ` + '`p4`' + String.raw` sai nên syndrome trả $\text{pos} = 4$, vẫn định vị chính xác (và dữ liệu còn nguyên vẹn).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t2',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q74',
      number: 74,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy trình **TCP bắt tay 3 bước (`SYN → SYN-ACK → ACK`)**, **đóng kết nối (`FIN/ACK`)** và cấu trúc **TCP Header tối thiểu 20 bytes** (`MMT.pdf` tr. 21–22):',
      options: [
        {
          label: 'A',
          text: 'Trong **TCP bắt tay 3 bước** với số thứ tự khởi tạo `ISN_client = 400` và `ISN_server = 900`: (1) Client gửi `SYN=1, Seq=400`; (2) Server phản hồi `SYN=1, ACK=1, Seq=900, Ack=401`; (3) Client gửi `ACK=1, Seq=401, Ack=901` để hoàn tất thiết lập kết nối và chuẩn bị bộ đệm hai đầu.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**TCP Header chuẩn (không Options) dài `20 bytes`** gồm các trường: `Src/Dst Port` (`16 bit`/trường), `Seq` và `Ack` (`32 bit`/trường), `Header Length` (`4 bit`), 6 cờ **`URG, ACK, PSH, RST, SYN, FIN`**, `Window Size (rwnd)` (`16 bit`), `TCP Checksum` (`16 bit`) và `Urgent Pointer` (`16 bit`).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong TCP Header, trường `Window Size (rwnd)` do bên gửi tự đặt để điều khiển tắc nghẽn lõi mạng, còn khi đóng kết nối bằng cờ `FIN`, toàn bộ hai chiều truyền lập tức bị cắt đứt sau duy nhất 1 segment `FIN` mà không cần `ACK`.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Vì TCP truyền **full-duplex**, quy trình **đóng kết nối (`FIN/ACK`)** đóng độc lập từng chiều (mỗi bên gửi `FIN` tiêu tốn `1` số thứ tự và nhận `ACK` xác nhận; bên nhận `FIN` đầu tiên vẫn gửi được nốt dữ liệu còn lại trước khi phát `FIN` của chính mình); ngoài ra cờ `URG` báo `Urgent Pointer` hợp lệ, `PSH` đẩy dữ liệu ngay và `RST` thiết lập lại/ngắt kết nối khẩn.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra số học 3-Way Handshake: `SYN` tiêu tốn 1 số thứ tự nên `400 → Ack 401`, `900 → Ack 901`.',
        'Kiểm tra kích thước TCP Header chuẩn: `16 + 16 + 32 + 32 + (4 + 6 + 6) + 16 + 16 + 16 = 160 bits = 20 bytes`; `rwnd` thuộc Flow Control (bên nhận báo về), không phải Congestion Control!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 21–22 và `chapter3.ts` về 3-Way Handshake (`400/900 → 401/901`), đủ các trường trong `20 bytes` TCP Header (`Src/Dst Port`, `Seq/Ack`, `Header Length`, 6 cờ `URG/ACK/PSH/RST/SYN/FIN`, `rwnd`, `Checksum`, `Urgent Pointer`) và cơ chế đóng từng chiều `FIN/ACK`.',
            '**C — SAI:** Trường `rwnd` dùng cho **Kiểm soát luồng (Flow Control)** do bên nhận thông báo khoảng trống bộ đệm (không phải kiểm soát tắc nghẽn `cwnd`), và đóng kết nối TCP cần xác nhận `ACK` cho mỗi chiều `FIN`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q75',
      number: 75,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét kiến trúc phân giải tên miền **DNS** (`UDP/TCP 53`, tổ chức **ICANN**, phân cấp **Root → TLD → Authoritative → Local**, **Recursive vs Iterative** và bộ bản ghi **`A/AAAA/CNAME/MX/NS/PTR`** theo `MMT.pdf` tr. 16–17):',
      options: [
        {
          label: 'A',
          text: '**DNS** tổ chức phân cấp gồm **Root DNS (`13` máy chủ gốc logic, vùng gốc do tổ chức ICANN quản lý)** → **TLD DNS (`.com`, `.edu`, `.vn`)** → **Authoritative DNS** kết hợp **Local DNS**; sử dụng **`UDP port 53`** cho truy vấn tên miền thông thường và **`TCP port 53`** cho **Zone Transfer** (hoặc phản hồi lớn).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Trong **Iterative Query (truy vấn tuần tự)**, máy chủ DNS được hỏi buộc phải tự đi tìm qua mọi cấp dưới rồi trả kết quả IP cuối cùng về cho Client; còn trong **Recursive Query (truy vấn đệ quy)**, máy chủ DNS chỉ trả địa chỉ Name Server gần nhất để Client tự đi hỏi tiếp.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Bản ghi **`AAAA`** dùng để phân giải ngược IPv4 thành tên miền, bản ghi **`PTR`** ánh xạ tên miền sang địa chỉ IPv6 128 bit, còn bản ghi **`NS`** chỉ định địa chỉ Mail Server nhận thư cho tên miền.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Trong **Recursive Query**, DNS Server chịu trách nhiệm tìm và trả kết quả cuối cùng cho bên hỏi, còn trong **Iterative Query**, DNS Server chỉ trả về địa chỉ Name Server gần nhất; 6 bản ghi DNS chuẩn gồm **`A`** (tên → IPv4), **`AAAA`** (tên → IPv6), **`CNAME`** (bí danh → tên chính thức), **`MX`** (Mail Server), **`NS`** (Name Server của zone) và **`PTR`** (phân giải ngược IP → tên miền).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Kiểm tra bẫy ở B: đảo ngược định nghĩa **Recursive** (tìm kết quả cuối) và **Iterative** (chỉ trả địa chỉ NS gần nhất).',
        'Kiểm tra bẫy ở C: `AAAA` = tên → IPv6, `PTR` = phân giải ngược IP → tên, `MX` = Mail Server, `NS` = Name Server.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 16–17 và `DNS.pdf` về phân cấp `Root (13 logical, ICANN) → TLD → Authoritative → Local`, cổng `UDP/TCP 53`, Recursive vs Iterative và đủ 6 bản ghi `A/AAAA/CNAME/MX/NS/PTR`.',
            '**B — SAI:** Đảo ngược khái niệm giữa **Recursive Query** và **Iterative Query**.',
            '**C — SAI:** Tráo ngược chức năng các bản ghi — `AAAA` ánh xạ sang **IPv6**, `PTR` phân giải ngược **IP → tên miền**, `MX` chỉ định **Mail Server**, còn `NS` chỉ định **Name Server** của zone.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q76',
      number: 76,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** So sánh **Địa chỉ MAC (48 bit)** với **Địa chỉ IP (32 bit)** và cơ chế hoạt động của giao thức **ARP** (`MMT.pdf` tr. 8 & 32, `Datalinklayer.pdf` Slide 63):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ **MAC** dài **48 bit (6 bytes)** có cấu trúc **phẳng (flat)** gồm `3 bytes` đầu **OUI** do **IEEE** cấp + `3 bytes` sau do nhà sản xuất ấn định duy nhất cho từng giao diện (mang tính **di động**, khác với cấu trúc **phân cấp** gồm phần mạng và phần máy của địa chỉ IP); địa chỉ Broadcast tầng 2 là **`FF:FF:FF:FF:FF:FF`**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giao thức **ARP** phân giải từ **địa chỉ IP đã biết → địa chỉ MAC** trong cùng mạng LAN: **`ARP Request`** gửi **Broadcast** tới mọi máy trong LAN, còn **`ARP Reply`** gửi **Unicast** trả riêng cho máy hỏi.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Gói tin **`ARP Request`** có thể đi xuyên qua nhiều Router tới tận máy đích ở mạng khác để lấy trực tiếp địa chỉ MAC của máy đích đó.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Nhờ cơ chế **ARP Caching**, mỗi nút duy trì bảng **ARP Table (`<IP; MAC; TTL>`)** trong RAM (TTL mặc định khoảng `20 phút`); nếu đã có sẵn mục của đích cùng mạng LAN trong bảng, máy nguồn đóng Frame gửi thẳng mà không cần phát ARP Request lại.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bẫy ở C: `ARP Request` là Broadcast tầng 2 nên bị **Router chặn lại**, chỉ hoạt động trong cùng 1 mạng LAN!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Khớp chính xác đặc tính MAC 48-bit phẳng (OUI IEEE, `FF:FF:FF:FF:FF:FF`) so với IP phân cấp, ARP Request (Broadcast) → ARP Reply (Unicast) và ARP Caching (`MMT.pdf` tr. 8 & 32, `Datalinklayer.pdf` Slide 63).',
            '**C — SAI:** Router không chuyển tiếp Broadcast tầng 2; muốn gửi sang mạng khác, host phải dùng ARP lấy MAC của **Default Gateway**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q77',
      number: 77,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt: String.raw`**(Chọn tất cả các phát biểu ĐÚNG)** Về cấu trúc khung **Ethernet (IEEE 802.3)**, bảng **EtherType**, phân biệt **Switch Layer 2 vs Switch Layer 3 / VLAN** và vai trò **Proxy–Firewall** (` + '`MMT.pdf`' + String.raw` tr. 33–39 & ` + '`Datalinklayer.pdf`' + String.raw`):`,
      options: [
        {
          label: 'A',
          text: 'Giống Segment tầng Transport (`Src Port → Dst Port`) và Datagram tầng Network (`Src IP → Dst IP`), trong khung **Ethernet** trường **`Src MAC` luôn đứng trước `Dest MAC`**, và chiều dài tối thiểu của một khung Ethernet (không tính Preamble) là `46 bytes`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`Khung **Ethernet (802.3)** gồm ` + '`Preamble + SOF`' + String.raw` ($8\ \text{B}$), **` + '`Dest MAC`' + String.raw` ($6\ \text{B}$) đứng trước ` + '`Src MAC`' + String.raw` ($6\ \text{B}$)** nhằm phục vụ chuyển mạch nhanh **Cut-through ` + '`14 bytes`' + String.raw`** (đọc ` + '`8 B`' + String.raw` Preamble + ` + '`6 B`' + String.raw` Dest MAC để xác định cổng ra sớm nhất), ` + '`EtherType/Length`' + String.raw` ($2\ \text{B}$), ` + '`Data + Pad`' + String.raw` ($46\text{--}1500\ \text{B}$) và ` + '`CRC-32`' + String.raw` ($4\ \text{B}$), tạo kích thước khung (không tính Preamble) từ **$64\ \text{B}$ đến $1518\ \text{B}$**.`,
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Các giá trị **EtherType** chuẩn gồm `0x0800` (**IPv4**), `0x0806` (**ARP**), `0x8100` (**IEEE 802.1Q VLAN**) và `0x86DD` (**IPv6**); khác với **Switch Layer 2** chỉ chuyển tiếp theo MAC trong 1 Broadcast Domain, **Switch Layer 3 / VLAN** có thể tách Broadcast Domain, còn **Proxy Server** làm trung gian chuyển tiếp/cache (L7) khác với **Firewall** lọc lưu lượng theo quy tắc bảo mật (L3/L4 hoặc L7).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Nếu một bản tin ARP dài `28 bytes` được đóng gói vào khung Ethernet, không cần chèn thêm bất kỳ byte đệm **Pad** nào; đồng thời **Firewall** chuyên lưu Web Cache thay cho Proxy và **Switch Layer 2** tự động thực hiện NAT địa chỉ IP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Bẫy kinh điển ở A (`MMT.pdf` tr. 33): riêng khung Ethernet đặt **`Dest MAC` TRƯỚC `Src MAC`** để phục vụ Cut-through `14 bytes`, và kích thước khung tối thiểu (không tính Preamble) là **`64 bytes`** (`46 B` chỉ là phần `Data + Pad`).',
        'Bẫy ở D: bản tin ARP `28 B < 46 B` bắt buộc đệm thêm `46 - 28 = 18 bytes` Pad; Proxy mới lưu Web Cache, Firewall lọc lưu lượng theo luật bảo mật, còn NAT là chức năng Router biên (L3/L4).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: B, C',
          items: [
            '**B, C — ĐÚNG:** Chính xác cấu trúc khung Ethernet `64–1518 B`, thứ tự `Dest MAC → Src MAC` tối ưu Cut-through `14 B`, bảng EtherType (`0x0800`, `0x0806`, `0x8100`, `0x86DD`), phân biệt Switch L2 vs Switch L3/VLAN và phân biệt Proxy vs Firewall (`MMT.pdf` tr. 33–39).',
            '**A — SAI:** Ethernet đặt **`Dest MAC` trước `Src MAC`** và khung tối thiểu (không tính Preamble) là **`64 bytes`** (không phải `46 bytes`).',
            '**D — SAI:** Payload tối thiểu là `46 bytes` nên ARP `28 bytes` phải chèn thêm **`18 bytes` Pad**; đồng thời gán nhầm chức năng của Proxy, Firewall và NAT.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q78',
      number: 78,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Xét cơ chế tự học (**Self-learning**), 3 hành động chuyển tiếp của **Ethernet Switch** và mạng LAN ảo **VLAN (IEEE 802.1Q)**:',
      options: [
        {
          label: 'A',
          text: 'Switch luôn cập nhật bảng chuyển mạch (Switch Table / CAM) bằng cách học cặp **`(Src MAC, cổng vào)`** của mỗi frame đến, sau đó mới tra **`Dst MAC`** để quyết định Filtering, Forwarding hoặc Flooding.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Switch tự học địa chỉ MAC từ trường **`Dst MAC`** của frame đến; khi không tìm thấy đích trong bảng, Switch sẽ hủy bỏ (*drop*) frame đó thay vì Flooding.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Khi `Dst MAC` khớp mục bảng tại **cùng cổng vào**, Switch thực hiện **Filtering (hủy)**; khi khớp tại **cổng khác `q`**, Switch **Forwarding** ra duy nhất cổng `q`; khi chưa có trong bảng hoặc là `FF-FF-FF-FF-FF-FF`, Switch **Flooding** ra mọi cổng trừ cổng vào.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**VLAN (IEEE 802.1Q)** chia một Switch vật lý thành nhiều mạng LAN ảo độc lập nhằm **cô lập Broadcast Domain** ngay ở tầng 2; các liên kết **Trunk** giữa các Switch chèn thẻ **4-byte 802.1Q tag** (gồm TPID `0x8100` và 12-bit VLAN ID).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bẫy ngược ở B: Switch học từ **`Src MAC`** (không phải `Dst MAC`) và khi chưa biết đích sẽ **Flooding** (không drop).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp hoàn toàn nguyên tắc Self-learning, 3 hành động Filtering/Forwarding/Flooding và kỹ thuật VLAN 802.1Q (`0x8100`) trong `chapter5.ts` Topic 4.',
            '**B — SAI:** Switch học từ **`Src MAC`** và khi không tìm thấy đích sẽ **Flood** ra tất cả các cổng trừ cổng vào.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q79',
      number: 79,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Theo dõi sự thay đổi các trường Header ở Tầng 2, Tầng 3 và Tầng 4 khi gói tin đi qua **Switch L2**, **Router thông thường (không NAT)** và **NAT Router**:',
      options: [
        {
          label: 'A',
          text: 'Khi frame đi qua **Switch L2** (không VLAN tagging mới), cả cặp địa chỉ **MAC nguồn/đích** lẫn cặp **IP nguồn/đích** và trường `TTL` đều **giữ nguyên không đổi**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Khi gói tin đi qua **Router thông thường (không NAT)**, cặp **IP nguồn/đích giữ nguyên**, nhưng **`TTL` giảm 1** (kéo theo tính lại IPv4 `Header Checksum`) và cặp **MAC nguồn/đích bị thay mới hoàn toàn** ở chặng kế tiếp.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi gói tin đi qua **Router thông thường (không NAT)**, Router sẽ thay `Src IP` bằng địa chỉ IP cổng ra của chính nó để Router tiếp theo biết đường trả lời.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Khi gói tin đi qua **NAT Router (PAT)** từ LAN ra Internet, chỉ có địa chỉ MAC thay đổi còn `Src IP` nội bộ (`192.168.50.x`) và `Src Port` được giữ nguyên ra ngoài Internet.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Tách 3 thiết bị: **Switch L2** = không đổi MAC/IP/TTL; **Router thường** = giữ IP, đổi MAC + giảm TTL + tính lại IP Checksum; **NAT Router** = đổi cả IP, Port (chiều ra đổi Src, chiều về đổi Dst) và MAC!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Mô tả chuẩn xác tính bất biến qua Switch L2 và quy tắc đổi MAC/TTL/Checksum nhưng giữ nguyên IP qua Router thường.',
            '**C — SAI:** Router thông thường **không** đổi `Src IP` (chỉ NAT Router mới đổi IP).',
            '**D — SAI:** NAT/PAT bắt buộc viết lại `(Src IP, Src Port)` thành `(WAN IP, WAN Port)` khi đi từ LAN ra Internet.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
    {
      id: 'mock-csc10008-e3-q80',
      number: 80,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Phân tích chi tiết từng lớp đóng gói trong kịch bản tổng hợp **"A Day in the Life of a Web Page Request"** (`Linkandlayers.pdf` Slides 6-96 đến 6-101) khi laptop mới cắm dây vào LAN để truy cập `http://www.google.com`:',
      options: [
        {
          label: 'A',
          text: 'Ở Pha 1 (**DHCP**), laptop gửi `DHCP Discover` trong khung Ethernet có `Dst MAC = FF-FF-FF-FF-FF-FF`, gói IP có `Src IP = 0.0.0.0`, `Dst IP = 255.255.255.255` (`UDP 68 → 67`); ngay khi khung này đi qua, **Switch L2 tự học luôn `(MAC Laptop, cổng vào)`**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Ở Pha 2–3 (**ARP → DNS**), laptop dùng ARP lấy MAC của Default Gateway rồi đóng gói truy vấn DNS `www.google.com` theo chuỗi `DNS → UDP (53) → IP (Dst = Local DNS) → Ethernet (Dst MAC = Gateway)` để nhận về IP máy chủ Web (`64.233.169.105`).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Ở Pha 4–5 (**TCP → HTTP**), laptop thực hiện bắt tay 3 bước TCP (`SYN / SYN-ACK / ACK`) tới cổng `80` của Web Server rồi gửi `HTTP GET` và nhận `HTTP Reply` chứa nội dung HTML để trình duyệt hiển thị.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong toàn bộ kịch bản trên, laptop gửi thẳng truy vấn `DNS Query` với `Dst MAC` là địa chỉ MAC của Google Web Server mà không cần qua Default Gateway hay ARP.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Khớp đủ 5 pha `Linkandlayers.pdf`: (1) DHCP Broadcast + Switch học MAC laptop → (2) ARP tìm MAC Gateway → (3) DNS Query với `Dst MAC = Gateway` → (4) TCP 3-way handshake → (5) HTTP GET/Reply.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Trình bày chuẩn xác từng lớp đóng gói qua cả 5 pha `DHCP → ARP → DNS → TCP → HTTP` theo `Linkandlayers.pdf` Slides 6-96..6-101.',
            '**D — SAI:** Laptop không bao giờ biết MAC của máy chủ ngoài LAN (Google hay Local DNS ngoài subnet), nên khung Ethernet rời khỏi laptop luôn phải mang `Dst MAC = Default Gateway` học được qua ARP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #03 · Bám sát 25 PDF CSC10008',
    },
  ],
};
