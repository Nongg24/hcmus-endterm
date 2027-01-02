import type { MockExam } from '../../../types/exam';

export const csc10008Exam5: MockExam = {
  id: 'mock-CSC10008-exam-5',
  subjectCode: 'CSC10008',
  title: 'Đề luyện chuẩn #05 — Tổng lực Phòng thi Thật (Độ phân hóa cao)',
  subtitle:
    '80 câu trắc nghiệm (30 câu 1 chọn + 50 câu Nhiều lựa chọn) · 90 phút · Phạm vi KTHP chuẩn hóa · Subnet < 10 câu · Loại bỏ NIC, Modem, cáp quang, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến',
  yearLabel: 'Bộ 5 Đề chuẩn 80 câu / 90 phút (Biên soạn từ MMT.pdf & 25 PDF CSC10008 · Phạm vi KTHP chuẩn hóa)',
  format: 'mcq',
  durationMinutes: 90,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    'Đề thi gồm **80 câu trắc nghiệm** làm trong **90 phút**, tổng điểm **10.0 điểm** (`0.125 điểm/câu`), thiết kế độ phân hóa cao mô phỏng áp lực phòng thi KTHP thật.',
    '**Phần I (Câu 1–30 · `0.125đ/câu` = `3.75đ`):** Trắc nghiệm **1 lựa chọn đúng duy nhất** (`mcq_single`), tập trung các bài toán tính toán và phân tích tình huống trọng tâm Ch.1–Ch.5.',
    '**Phần II (Câu 31–80 · `0.125đ/câu` = `6.25đ`):** Trắc nghiệm **nhiều lựa chọn** (`mcq_multi`), mỗi câu có **2 đến 3 đáp án đúng** (`25` câu 2 đúng + `25` câu 3 đúng) — chỉ được tính điểm khi chọn **đúng và đủ** toàn bộ các phát biểu đúng (không thiếu, không dư).',
    '**Phạm vi KTHP chuẩn hóa** (Chương 1–Chương 5 theo `MMT.pdf` & học liệu CSC10008): kiểm soát tỷ lệ **Subnet `< 10` câu** (`4` câu trọng tâm), **loại bỏ hoàn toàn** phần cứng NIC/card mạng, Modem, cáp quang/UTP/STP/đồng trục/media vật lý, wireless (Wi-Fi 802.11/Bluetooth), đồ hình mạng (Bus/Star/Ring/Mesh), Collision/CSMA chi tiết, lập bảng định tuyến/LPM/Route Aggregation, Dijkstra, Bellman-Ford, SDN/OpenFlow và cấu trúc chuyển mạch bên trong Router.',
    '**Lưu ý minh bạch:** Mục *An ninh mạng (slide tiếng Anh)* trong `Ques.pdf` hiện chưa có tệp slide riêng trong thư mục `materials/CSC10008/`, do đó các câu hỏi bảo mật trong đề chỉ bám sát phần đã có trong học liệu chính thức (Cookies & An toàn mạng, Firewall L3/L4 & L7, Reverse/Transparent Proxy, HTTPS/TLS, SSH vs Telnet).',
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
        'Cho sơ đồ mạng doanh nghiệp gồm **$2$ Router (`R1`, `R2`)** và **$2$ Switch Layer 2 (`SW1`, `SW2`)** như hình vẽ: `SW1` được cấu hình chia thành **2 VLAN độc lập (`VLAN 10`: `PC1, PC2`; `VLAN 20`: `PC3, PC4`)** nối tới `R1` qua đường **Trunk 802.1Q** (định tuyến liên VLAN); `SW2` **không chia VLAN** nối `PC5, PC6, PC7`; `R2` còn một cổng riêng nối tới máy chủ `SRV1`. Toàn bộ hệ thống có tổng cộng bao nhiêu **Broadcast Domain (miền quảng bá)** (tính cả liên kết `R1—R2`), và một gói **`ARP Request` Broadcast (`FF:FF:FF:FF:FF:FF`)** do `PC1` phát ra sẽ lan tới phạm vi nào?',
      promptDiagram: `flowchart LR
    PC1["PC1 (VLAN 10)"] --- SW1["SW1 (L2: VLAN 10 & VLAN 20)"]
    PC2["PC2 (VLAN 10)"] --- SW1
    PC3["PC3 (VLAN 20)"] --- SW1
    PC4["PC4 (VLAN 20)"] --- SW1
    SW1 ---|"Trunk 802.1Q"| R1["Router R1"]
    R1 --- R2["Router R2"]
    R2 --- SW2["SW2 (L2: khong chia VLAN)"]
    SW2 --- PC5["PC5"]
    SW2 --- PC6["PC6"]
    SW2 --- PC7["PC7"]
    R2 --- SRV1["Server SRV1"]`,
      options: [
        {
          label: 'A',
          text: '`4` Broadcast Domains; gói `ARP Request` từ `PC1` lan tới cả `PC2, PC3, PC4` trên `SW1` rồi dừng tại `R1`.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`6` Broadcast Domains; gói `ARP Request` từ `PC1` đi xuyên qua `R1` và `R2` sang tận `PC5, PC6, PC7` trên `SW2`.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`5` Broadcast Domains (`VLAN 10`, `VLAN 20`, liên kết `R1—R2`, nhánh `SW2` và nhánh `R2—SRV1`); gói `ARP Request` từ `PC1` chỉ lan trong **`VLAN 10`** (tới `PC2` và sub-interface `VLAN 10` của `R1`), không sang `VLAN 20` và bị `R1` chặn lại.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`7` Broadcast Domains (vì mỗi cổng máy trạm trên `SW2` tạo một Broadcast Domain riêng); gói `ARP Request` từ `PC1` bị chặn ngay tại cổng vào của `SW1`.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Quy tắc tách Broadcast Domain (`MMT.pdf` tr. 40): **Router** tách Broadcast Domain theo từng cổng/mạng L3 (lưu ý đoạn nối trực tiếp `R1—R2` là **1 Broadcast Domain chung**, không đếm đôi thành 2); **Switch Layer 2 không chia VLAN** giữ tất cả cổng trong **1 Broadcast Domain**; **Switch L2 chia VLAN (802.1Q)** tách mỗi VLAN thành **1 Broadcast Domain độc lập**.',
        'Đường Trunk 802.1Q giữa `SW1` và `R1` chỉ vận chuyển khung gắn thẻ của `VLAN 10` và `VLAN 20` (không tạo thêm Broadcast Domain thứ 3); gói `ARP Request` là Broadcast tầng 2 nên chỉ lan trong cùng VLAN của máy gửi và bị Router chặn lại.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Kiểm đếm từng Broadcast Domain và phạm vi ARP Broadcast (Đáp án C)',
          items: [
            '**5 Broadcast Domains gồm:** (1) `VLAN 10` trên `SW1` (`PC1, PC2` + sub-interface VLAN 10 của `R1`); (2) `VLAN 20` trên `SW1` (`PC3, PC4` + sub-interface VLAN 20 của `R1`); (3) liên kết điểm–điểm `R1 — R2`; (4) nhánh `SW2` không chia VLAN (`PC5, PC6, PC7` + cổng tương ứng của `R2`); (5) nhánh `R2 — SRV1`.',
            '**Phạm vi `ARP Request` từ `PC1` (`VLAN 10`):** `SW1` chỉ flood ra các cổng thuộc **`VLAN 10`** (tới `PC2` và sub-interface `VLAN 10` của `R1`), hoàn toàn **cô lập với `VLAN 20`** (`PC3, PC4`), và `R1` chặn Broadcast tầng 2 nên không truyền tiếp sang `R1—R2`, `SW2` hay `SRV1`.',
            '**Chọn C.** Loại **A** (quên rằng chia 2 VLAN trên `SW1` tách thành 2 BD độc lập); loại **B** (đếm trùng đoạn `R1—R2` thành 2 BD và sai phạm vi ARP xuyên Router); loại **D** (nhầm từng cổng của Switch L2 không VLAN là các BD riêng).',
          ],
        },
      ],
      pitfalls: [
        'Hai bẫy kinh điển: (1) quên tính liên kết `R1—R2` làm 1 Broadcast Domain (hoặc đếm trùng thành 2); (2) quên rằng **VLAN trên Switch L2** tách Broadcast Domain nên gói ARP Broadcast ở `VLAN 10` không bao giờ lọt sang `VLAN 20`!',
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Broadcast Domain & VLAN ARP Scope',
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
        'Một nhóm kỹ sư thiết kế hạ tầng dịch vụ Internet cần phân định rõ vai trò các tổ chức điều phối/chuẩn hóa (**ICANN, IETF/RFC, IEEE**) đồng thời phân loại **6 nhóm dịch vụ tầng Application** theo giao thức tầng Giao vận (`MMT.pdf` tr. 12). Nhận định nào sau đây là **CHÍNH XÁC**?',
      options: [
        {
          label: 'A',
          text: '**IETF** trực tiếp cấp phát mã OUI 24-bit của địa chỉ MAC và quản lý tên miền cấp cao (TLD); ba dịch vụ chạy trên **TCP** là Voice/Video, Game online và truy vấn DNS thông thường.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '**ICANN** ban hành chuẩn khung Ethernet `IEEE 802.3` và các tài liệu chuẩn hóa RFC; cả 6 dịch vụ Web (`HTTP/1.1–2`), Email, FTP, Voice/Video, Game online và truy vấn DNS đều bắt buộc chạy trên **TCP**.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**IEEE** điều phối hệ thống Root DNS và phân bổ khối địa chỉ IP toàn cầu thông qua 5 RIRs; hai dịch vụ Truyền file (**FTP**) và Thư điện tử (**SMTP/POP3/IMAP**) chạy trên **UDP** để giảm độ trễ.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**ICANN** điều phối không gian tên miền toàn cầu (Root DNS, TLD) và phân bổ khối địa chỉ IP qua 5 RIRs; **IETF** ban hành chuẩn giao thức Internet qua hệ thống tài liệu **RFC**; **IEEE** quy định mã OUI 24-bit của MAC cùng các chuẩn `802.3` (Ethernet) và `802.1Q` (VLAN); về giao vận, **TCP** phục vụ Web (`HTTP/1.1–2`), Email, FTP, còn **UDP** phục vụ Voice/Video (`VoIP/Streaming`), Game online và truy vấn **DNS** thường.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Phân biệt 3 tổ chức: **ICANN** (tên miền Root DNS/TLD + phân bổ khối IP qua 5 RIRs), **IETF** (tài liệu chuẩn hóa **RFC** cho TCP/UDP/IP/HTTP/DNS), **IEEE** (chuẩn mạng cục bộ `802.3`, `802.1Q` & mã nhà sản xuất 24-bit **OUI** trong MAC).',
        'Đối chiếu bảng 6 dịch vụ tầng Application (`MMT.pdf` tr. 12): nhóm **TCP** (`Web HTTP/1.1–2, Email, FTP` — không chấp nhận mất dữ liệu) vs nhóm **UDP** (`Voice/Video, Game online, DNS query` — ưu tiên tốc độ/độ trễ thấp).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích từng phương án (Đáp án D)',
          items: [
            '**D — ĐÚNG:** Khớp hoàn toàn vai trò của **ICANN**, **IETF/RFC**, **IEEE** và bảng phân loại 6 dịch vụ TCP vs UDP trong `MMT.pdf` tr. 12.',
            '**A — SAI:** Gán nhầm vai trò cấp OUI (`IEEE`) và quản lý TLD (`ICANN`) sang `IETF`, đồng thời xếp ngược nhóm dịch vụ UDP (`Voice/Video, Game online, DNS query`) sang TCP.',
            '**B — SAI:** Đảo vai trò `ICANN` với `IEEE`/`IETF` và sai khi cho rằng mọi dịch vụ đều chạy trên TCP.',
            '**C — SAI:** Đảo vai trò `IEEE` với `ICANN` và xếp sai `FTP/Email` (bắt buộc không mất dữ liệu → TCP) sang UDP.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 ICANN/IETF/IEEE & 6 Dịch vụ App',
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
        'Cho địa chỉ IPv6 đang viết ở dạng rút gọn chuẩn RFC 5952: **`2001:db8:0:1::a0:5`**. Khi **mở rộng ngược về dạng đầy đủ 128-bit** (gồm đúng 8 nhóm thập lục phân 16-bit, mỗi nhóm đủ 4 chữ số hex), kết quả chính xác là địa chỉ nào sau đây?',
      options: [
        {
          label: 'A',
          text: '`2001:0db8:0000:0001:0000:00a0:0005`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '`2001:db80:0000:1000:0000:0000:a000:5000`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '`2001:0db8:0000:0001:0000:0000:00a0:0005`',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '`2001:0db8:0000:0001:0000:0000:0000:00a0:0005`',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đếm số nhóm tường minh hai bên dấu `::`: bên trái có `4` nhóm (`2001`, `db8`, `0`, `1`) và bên phải có `2` nhóm (`a0`, `5`), tổng `4 + 2 = 6` nhóm.',
        'Vì địa chỉ IPv6 luôn có đúng `8` nhóm 16-bit nên dấu `::` thay thế cho đúng `8 - 6 = 2` nhóm `0000`; sau đó bổ sung chữ số `0` **vào đầu** mỗi nhóm cho đủ 4 ký tự hex (`db8 → 0db8`, `1 → 0001`, `a0 → 00a0`, `5 → 0005`).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Mở rộng ngược IPv6 theo từng bước (Đáp án C)',
          items: [
            '**Bước 1 — Bù chuỗi `::`:** Có `4` nhóm trước `::` và `2` nhóm sau `::` (tổng `6` nhóm) → cần chèn đúng `8 - 6 = 2` nhóm `0000`: `2001:db8:0:1:0000:0000:a0:5`.',
            '**Bước 2 — Khôi phục các số `0` đứng đầu (leading zeros) cho đủ 4 chữ số hex/nhóm:** `2001` → `2001`, `db8` → `0db8`, `0` → `0000`, `1` → `0001`, `a0` → `00a0`, `5` → `0005`.',
            '**Kết quả:** `2001:0db8:0000:0001:0000:0000:00a0:0005` (đúng `8` nhóm = `128` bit). **Chọn C.** Loại **A** (chỉ có 7 nhóm, thiếu 1 nhóm `0000`); loại **B** (chèn nhầm số `0` vào cuối thay vì vào đầu!); loại **D** (chèn thừa thành 9 nhóm).',
          ],
        },
      ],
      pitfalls: [
        'Hai lỗi kinh điển khi bung ngược IPv6: đếm sai tổng số nhóm nên chèn thừa/thiếu nhóm `0000` (bẫy A, D) và thêm chữ số `0` vào bên phải thay vì bên trái nhóm hex (bẫy B)!',
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv6 Expansion (RFC 5952)',
    },
    {
      id: 'mock-csc10008-e5-q22',
      number: 22,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt:
        'Một doanh nghiệp triển khai lớp bảo vệ và tăng tốc phía trước cụm Web Server nội bộ bằng cách kết hợp đồng thời 3 thành phần: **Reverse Proxy**, **Application Firewall (L7)** và **Web Cache** (dùng `Conditional GET`). Khẳng định nào sau đây mô tả **CHÍNH XÁC** chức năng phối hợp của cả 3 thành phần đối với lưu lượng truy cập website từ Internet?',
      options: [
        {
          label: 'A',
          text: '**Reverse Proxy** che giấu IP trình duyệt của khách hàng ngoài Internet; **Application Firewall (L7)** chỉ lọc gói dựa trên địa chỉ MAC ở Tầng 2; **Web Cache** trả về mã `404 Not Found` khi tài nguyên trên máy chủ gốc chưa thay đổi.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '**Reverse Proxy** đứng đại diện phía trước cụm Web Server (ẩn IP/kiến trúc máy chủ nội bộ, tiếp nhận kết nối và điều phối tải thay cho máy chủ gốc); **Application Firewall (L7)** phân tích sâu nội dung thông điệp HTTP/ứng dụng để chặn truy vấn độc hại theo chính sách; **Web Cache** lưu bản sao đối tượng tĩnh và dùng header `If-Modified-Since:` để kiểm chứng (nhận `304 Not Modified` body rỗng nếu tài nguyên chưa đổi).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '**Reverse Proxy** buộc mọi khách hàng ngoài Internet phải tự nhập địa chỉ Proxy thủ công trong cài đặt trình duyệt; **Application Firewall (L7)** chỉ kiểm tra giá trị `TTL` của gói IPv4; **Web Cache** trả về mã `304 Not Modified` kèm toàn bộ nội dung tệp mới khi tài nguyên đã bị sửa đổi.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Reverse Proxy** chỉ dịch địa chỉ IP Private sang Public cho nhân viên LAN đi ra ngoài giống NAT; **Application Firewall (L7)** thay thế hoàn toàn lớp mã hóa TLS/SSL của HTTPS; **Web Cache** chỉ lưu đệm các gói tin UDP cổng `53` của DNS.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Phân biệt hướng bảo vệ: **Reverse Proxy** đặt ở phía **Server** (đại diện cụm máy chủ nội bộ, ẩn IP thật của Server và cân bằng tải, khách hàng không cần cấu hình Proxy trên trình duyệt).',
        'Phân biệt vai trò: **Application Firewall (L7)** kiểm tra sâu nội dung ứng dụng HTTP (không chỉ IP/Port L3–L4); **Web Cache** dùng `If-Modified-Since:` nhận `304 Not Modified` (body rỗng) nếu tài nguyên chưa đổi và `200 OK` kèm dữ liệu mới nếu đã đổi.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích từng thành phần kiến trúc Proxy–Firewall–Cache (Đáp án B)',
          items: [
            '**B — ĐÚNG:** Mô tả chính xác bộ ba **Reverse Proxy** (đại diện phía cụm Server, ẩn cấu trúc nội bộ), **Application Firewall L7** (kiểm tra sâu dữ liệu tầng Ứng dụng) và **Web Cache** (`If-Modified-Since:` → `304 Not Modified` không kèm Entity Body khi chưa đổi).',
            '**A — SAI:** Đảo ngược hướng của Reverse Proxy (ẩn IP Server, không phải ẩn IP trình duyệt khách), sai tầng hoạt động của L7 Firewall và sai mã `404` (phải là `304`).',
            '**C — SAI:** Khách hàng Internet không cần tự cấu hình Reverse Proxy; khi tài nguyên đã sửa đổi, máy chủ gốc phải trả **`200 OK`** kèm dữ liệu mới, không phải `304`.',
            '**D — SAI:** Nhầm Reverse Proxy với NAT chiều ra; Firewall L7 không thay thế mã hóa đầu cuối TLS/SSL; Web Cache lưu đối tượng HTTP chứ không phải chỉ gói DNS.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 Reverse Proxy, L7 Firewall & Web Cache',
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
      prompt: String.raw`Xét đồng thời hai tình huống ở **Tầng Liên kết dữ liệu (Ethernet IEEE 802.3 & Switch Layer 2)**:
- **(1)** Một gói dữ liệu tầng Mạng dài $30\ \text{bytes}$ (` + '`EtherType = 0x0800`' + String.raw`) được đóng gói thành khung **Ethernet 802.3** chuẩn. Cần chèn bao nhiêu byte **` + '`Pad`' + String.raw`**, tổng kích thước khung (không tính ` + '`8 B`' + String.raw` Preamble/SFD) bằng bao nhiêu byte, và Switch ở chế độ **Cut-through** chỉ cần đọc tối thiểu bao nhiêu byte đầu tiên để xác định cổng ra?
- **(2)** Một **Switch Layer 2** nối 4 máy ` + '`H1..H4`' + String.raw` vào ` + '`Port 1..4`' + String.raw` có **bảng CAM ban đầu rỗng**, lần lượt xử lý 3 khung: **(F1)** ` + '`H1`' + String.raw` gửi Broadcast (` + '`Dst = FF:FF:FF:FF:FF:FF`' + String.raw`), **(F2)** ` + '`H3`' + String.raw` gửi Unicast về ` + '`H1`' + String.raw`, **(F3)** ` + '`H2`' + String.raw` gửi Unicast tới ` + '`H3`' + String.raw`. Chuỗi hành động chuyển tiếp tương ứng của ` + '`(F1, F2, F3)`' + String.raw` và số mục địa chỉ lưu trong bảng CAM sau 3 khung là gì?`,
      options: [
        {
          label: 'A',
          text: String.raw`(1) ` + '`Pad = 16 B`' + String.raw`, khung ` + '`64 B`' + String.raw`, Cut-through ` + '`14 B`' + String.raw` · (2) ` + '`Flooding → Forwarding → Forwarding`' + String.raw`, CAM lưu **` + '`3`' + String.raw` mục** (` + '`MAC_1, MAC_2, MAC_3`' + String.raw`).`,
          isCorrect: true,
        },
        {
          label: 'B',
          text: String.raw`(1) ` + '`Pad = 0 B`' + String.raw`, khung ` + '`48 B`' + String.raw`, Cut-through ` + '`20 B`' + String.raw` · (2) ` + '`Flooding → Flooding → Forwarding`' + String.raw`, CAM lưu ` + '`3`' + String.raw` mục (` + '`MAC_1, MAC_2, MAC_3`' + String.raw`).`,
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`(1) ` + '`Pad = 16 B`' + String.raw`, khung ` + '`72 B`' + String.raw`, Cut-through ` + '`14 B`' + String.raw` · (2) ` + '`Flooding → Forwarding → Forwarding`' + String.raw`, CAM học đủ cả ` + '`4`' + String.raw` mục (` + '`MAC_1..MAC_4`' + String.raw`).`,
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`(1) ` + '`Pad = 16 B`' + String.raw`, khung ` + '`64 B`' + String.raw`, Cut-through ` + '`64 B`' + String.raw` · (2) ` + '`Filtering → Forwarding → Forwarding`' + String.raw`, CAM lưu ` + '`2`' + String.raw` mục (` + '`MAC_1, MAC_3`' + String.raw`).`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        String.raw`Khung Ethernet 802.3 yêu cầu vùng ` + '`Data + Pad`' + String.raw` tối thiểu $46\ \text{B}$ $\implies \text{Pad} = 46 - 30 = 16\ \text{B}$; kích thước khung (không tính $8\ \text{B}$ Preamble/SFD) $= 6 + 6 + 2 + 46 + 4 = 64\ \text{B}$; chế độ **Cut-through** đọc $8\ \text{B}$ Preamble/SFD $+ 6\ \text{B}$ ` + '`Dest MAC`' + String.raw` $= 14\ \text{B}$ đầu tiên.`,
        'Truy vết bảng CAM (luôn tự học từ **`Src MAC`** + cổng vào): (F1) học `MAC_1 → Port 1`, Broadcast → **Flooding** (`Port 2, 3, 4`); (F2) học `MAC_3 → Port 3`, đã biết `MAC_1` ở `Port 1` → **Forwarding** (`Port 1`); (F3) học `MAC_2 → Port 2`, đã biết `MAC_3` ở `Port 3` → **Forwarding** (`Port 3`). `H4` chưa gửi khung nào nên CAM chỉ có đúng `3` mục!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Kiểm tra kích thước khung Ethernet 802.3 & truy vết CAM 3 khung (Đáp án A)',
          items: [
            String.raw`**Ý (1) — Khung Ethernet & Cut-through:** Vì dữ liệu $30\ \text{B} < 46\ \text{B}$, cần đệm **` + '`Pad = 46 - 30 = 16 bytes`' + String.raw`**. Tổng khung (không tính Preamble/SFD) $= 6\ (\text{Dest MAC}) + 6\ (\text{Src MAC}) + 2\ (\text{EtherType}) + 46\ (\text{Data+Pad}) + 4\ (\text{FCS}) = 64\ \text{bytes}$. Chế độ **Cut-through** chỉ cần đọc **` + '`14 bytes`' + String.raw`** đầu (` + '`8 B Preamble/SFD + 6 B Dest MAC`' + String.raw`) để tra CAM và chuyển tiếp ngay.`,
            '**Ý (2) — Truy vết bảng CAM rỗng qua 3 khung:** (F1) `H1 → Broadcast` (vào `Port 1`) → học `(MAC_1 → Port 1)`, **Flooding** ra `Port 2, 3, 4`; (F2) `H3 → H1` (vào `Port 3`) → học `(MAC_3 → Port 3)`, tra thấy `MAC_1` ở `Port 1` → **Forwarding** duy nhất ra `Port 1`; (F3) `H2 → H3` (vào `Port 2`) → học `(MAC_2 → Port 2)`, tra thấy `MAC_3` ở `Port 3` → **Forwarding** duy nhất ra `Port 3`. Do `H4` chưa phát khung nào nên CAM lưu đúng **`3` mục** (`MAC_1, MAC_2, MAC_3`).',
            '**Chọn A.** Loại **B** (quên chèn `Pad` tối thiểu `46 B`, đọc nhầm `20 B` thay vì `14 B` và tưởng F2 phải Flooding); loại **C** (cộng nhầm `8 B` Preamble vào tổng khung `64 B` thành `72 B` và tưởng CAM tự biết `MAC_4` dù `H4` chưa gửi); loại **D** (nhầm `64 B` của Fragment-free với `14 B` của Cut-through và nhầm Broadcast Flooding thành Filtering).',
          ],
        },
      ],
      pitfalls: [
        'Ba bẫy kinh điển: (1) kích thước chuẩn `64–1518 bytes` của khung Ethernet **không tính `8 bytes` Preamble/SFD**; (2) **Cut-through** đọc `14 B` còn **Fragment-free** mới đọc `64 B`; (3) Switch chỉ học địa chỉ vào bảng CAM khi máy đó **phát khung** (`Src MAC`), nên máy chỉ nhận khung chưa có trong CAM!',
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Ethernet 802.3 Padding, Cut-through & CAM Trace',
    },
    {
      id: 'mock-csc10008-e5-q28',
      number: 28,
      section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–30 · 0.125 điểm/câu = 3.75 điểm)',
      kind: 'mcq_single',
      points: 0.125,
      prompt: String.raw`Xét cấu trúc **TCP Segment Header** (trường ` + '`Header Length / Data Offset`' + String.raw` dài $4$ bit, tính theo đơn vị từ $32$-bit $= 4\ \text{bytes}$) và quy trình **bắt tay 3 bước (3-Way Handshake)** thiết lập kết nối TCP (` + '`MMT.pdf`' + String.raw` tr. 21–22):
- **(1)** Giá trị trường ` + '`Header Length`' + String.raw` khi TCP Header có kích thước chuẩn $20\ \text{bytes}$ (không có ` + '`Options`' + String.raw`) và khi có thêm $12\ \text{bytes}$ trường ` + '`Options`' + String.raw` (tổng $32\ \text{bytes}$) lần lượt bằng bao nhiêu?
- **(2)** Trạng thái cặp cờ ` + '`(SYN, ACK)`' + String.raw` ở 3 bước liên tiếp *(Bước 1: Client → Server; Bước 2: Server → Client; Bước 3: Client → Server)* lần lượt là gì?`,
      options: [
        {
          label: 'A',
          text: String.raw`(1) Giá trị $20$ và $32$ · (2) ` + '`(SYN=1, ACK=0) → (SYN=1, ACK=1) → (SYN=0, ACK=1)`',
          isCorrect: false,
        },
        {
          label: 'B',
          text: String.raw`(1) Giá trị $5$ và $8$ · (2) ` + '`(SYN=1, ACK=1) → (SYN=1, ACK=0) → (SYN=0, ACK=1)`',
          isCorrect: false,
        },
        {
          label: 'C',
          text: String.raw`(1) Giá trị $5$ và $12$ · (2) ` + '`(SYN=1, ACK=0) → (SYN=0, ACK=1) → (SYN=1, ACK=1)`',
          isCorrect: false,
        },
        {
          label: 'D',
          text: String.raw`(1) Giá trị $5$ và $8$ · (2) ` + '`(SYN=1, ACK=0) → (SYN=1, ACK=1) → (SYN=0, ACK=1)`',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        String.raw`Trường ` + '`Header Length (Data Offset)`' + String.raw` dài $4$ bit ($0 \dots 15$) lưu số từ $32$-bit ($4\ \text{bytes}$/từ): chia tổng kích thước TCP Header cho $4$ để ra giá trị trường.`,
        'Trong bắt tay 3 bước TCP: Bước 1 Client mở bằng `SYN` (`SYN=1, ACK=0`), Bước 2 Server đồng ý và xác nhận bằng `SYN-ACK` (`SYN=1, ACK=1`), Bước 3 Client hoàn tất bằng `ACK` (`SYN=0, ACK=1`).',
      ],
      solutionSteps: [
        {
          type: 'formula',
          title: 'Tính trường Header Length (Data Offset) & cặp cờ 3-Way Handshake (Đáp án D)',
          formula: String.raw`\begin{aligned}
\text{DataOffset}_{20\text{B}} &= \frac{20}{4} = 5 \quad (0101_2) \\
\text{DataOffset}_{32\text{B}} &= \frac{20 + 12}{4} = \frac{32}{4} = 8 \quad (1000_2)
\end{aligned}`,
          condition:
            'Kết hợp trình tự cờ bắt tay 3 bước: `(SYN=1, ACK=0) → (SYN=1, ACK=1) → (SYN=0, ACK=1)`. **Chọn D.** Loại **A** (quên chia `4` bytes/word, ghi trực tiếp `20` và `32` vượt quá giới hạn 4 bit là `15`!); loại **B** (đảo ngược Bước 1 và Bước 2); loại **C** (ghi số byte Options `12` thay vì `32/4 = 8` và sai cờ).',
        },
      ],
      pitfalls: [
        'Trường `Header Length` chỉ dài `4` bit (tối đa `15`), tương ứng `15 × 4 = 60 bytes`, nên KHÔNG BAO GIỜ chứa trực tiếp giá trị `20` hay `32`!',
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Header Length & 3-Way Handshake',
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
          text: 'Các máy chủ và thiết bị người dùng cuối (PC, máy chủ Web, máy trạm) nằm ở **Network Edge**, kết nối tới **Network Core** thông qua **Access Network** (mạng truy cập hộ gia đình, mạng truy cập doanh nghiệp, mạng LAN Ethernet).',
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
          text: 'Kiểu truyền **Unicast** gửi dữ liệu từ 1 nút tới duy nhất 1 nút đích xác định, **Broadcast** gửi tới mọi nút trong cùng miền quảng bá, còn **Intranet** là mạng riêng nội bộ của một tổ chức.',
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
            '**B, D — ĐÚNG:** Khớp chính xác `01 - Overview.pdf` và `MMT.pdf` tr. 4 (`Intranet` nội bộ, `Extranet` mở rộng có chứng thực cho đối tác bên ngoài; `Unicast` 1→1, `Broadcast` 1→tất cả trong miền quảng bá).',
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
          text: 'Chuyển mạch mạch dành riêng tài nguyên cho từng cuộc gọi suốt phiên (dùng **FDMA** chia phổ tần thành các kênh tần số riêng hoặc **TDMA** chia thời gian thành các khe thời gian riêng đòi hỏi đồng bộ chặt) nên không bị tắc nghẽn sau khi thiết lập mạch.',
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
        '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp các khái niệm nền tảng Chương 1 về **LAN/MAN/WAN**, **Intranet/Extranet/Internet**, **4 kiểu truyền dữ liệu** và **3 yếu tố Giao thức (Protocol)** (`MMT.pdf` tr. 4–5):',
      options: [
        {
          label: 'A',
          text: 'Theo phạm vi địa lý (`MMT.pdf` tr. 4): **LAN** phủ phòng máy/công ty với tốc độ cao, chi phí thấp và tỷ lệ lỗi ít; **MAN** phủ quận/thành phố với tốc độ–chi phí–lỗi ở mức trung bình; **WAN** phủ quốc gia/quốc tế với chi phí cao hơn và tỷ lệ lỗi nhiều hơn.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Intranet** là mạng công cộng toàn cầu cho phép mọi người truy cập tự do không cần xác thực, còn **Extranet** hoàn toàn đóng kín chỉ dành cho nhân viên nội bộ một doanh nghiệp.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Về 4 kiểu truyền và giao thức: **Unicast** (1→1), **Broadcast** (1→tất cả), **Multicast** (1→cả nhóm) và **Anycast** (1→1 nút đại diện trong nhóm); mọi giao thức mạng đều quy định đồng thời **Syntax** (cú pháp/định dạng), **Semantics** (ngữ nghĩa/hành động) và **Timing** (thời điểm/thứ tự).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong định nghĩa giao thức mạng, thành phần **Syntax** quyết định tốc độ và thứ tự gửi gói tin, còn thành phần **Timing** quy định định dạng các trường bit trong Header của gói tin.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Đối chiếu bảng phân loại `LAN / MAN / WAN` và `Intranet / Extranet / Internet` (`MMT.pdf` tr. 4): Internet mới là mạng toàn cầu công cộng, Intranet là mạng nội bộ, Extranet mở rộng cho đối tác qua xác thực.',
        'Kiểm tra bẫy tráo đổi ở **D**: **Syntax** = cú pháp/định dạng dữ liệu, còn **Timing** = thời điểm/thứ tự/tốc độ truyền!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C',
          items: [
            '**A, C — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 4–5 về đặc tính `LAN/MAN/WAN`, 4 kiểu truyền (`Unicast/Broadcast/Multicast/Anycast`) và 3 thành phần `Syntax/Semantics/Timing` của giao thức.',
            '**B — SAI:** Đảo ngược định nghĩa của **Internet** (toàn cầu), **Intranet** (nội bộ) và **Extranet** (nội bộ có mở truy cập xác thực từ bên ngoài).',
            '**D — SAI:** Đảo ngược vai trò của **Syntax** (cú pháp/định dạng) và **Timing** (thời điểm/thứ tự/tốc độ).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t1',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Khái niệm cơ bản & Protocol',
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
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về cơ chế hoạt động của **Bridge** và **Switch Layer 2** cùng **bảng CAM (`Content Addressable Memory`)** (`MMT.pdf` tr. 38–39):',
      options: [
        {
          label: 'A',
          text: '**Bridge** (Tầng 2) là thiết bị nối kết **2 nhánh mạng vật lý**, duy trì bảng địa chỉ `MAC – Port` có thể khởi tạo và cập nhật **tự động hoặc thủ công**; nếu trạm nhận nằm **cùng nhánh** với trạm gửi thì Bridge **hủy frame** (lọc cục bộ), còn khác nhánh thì chuyển sang nhánh kia, nhưng Bridge **không có khả năng tìm đường đi tối ưu** khi có nhiều đường đi.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '**Switch Layer 2** tự học bảng **CAM** từ trường `Destination MAC` của khung đến và lập tức hủy bỏ khung nếu chưa tìm thấy địa chỉ đích trong bảng CAM.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '**Bridge** hoạt động ở Tầng 3 (Network), sử dụng địa chỉ IP để tìm đường đi tối ưu nhất giữa nhiều tuyến song song và luôn gửi lại frame ngược về chính cổng vào.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Switch** là một Bridge nhiều cổng hỗ trợ **full-duplex**, duy trì bảng **CAM** (*Content Addressable Memory* lưu cặp `MAC – Port`) để thực hiện **Self-learning** (ghi nhận `Source MAC` + cổng vào), **Filtering** (cùng cổng vào → hủy), **Forwarding** (khác cổng → đẩy đúng 1 cổng đích) và **Flooding** (chưa biết đích hoặc Broadcast → đẩy ra mọi cổng trừ cổng vào).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu từng ý về **Bridge** trong `MMT.pdf` tr. 38: nối 2 nhánh vật lý, bảng `MAC – Port` tự động/thủ công, cùng nhánh → hủy, khác nhánh → chuyển tiếp, **không tìm đường tối ưu**.',
        'Đối chiếu **Switch** trong `MMT.pdf` tr. 39: Bridge nhiều cổng, bảng **CAM (`Content Addressable Memory`)**, luôn học từ **`Source MAC`**, tra chuyển tiếp theo **`Destination MAC`**, chưa có trong CAM thì **Flooding** (trừ cổng vào)!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, D',
          items: [
            '**A, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 38–39 về đặc điểm Bridge (2 nhánh vật lý, tự động/thủ công, lọc hủy cùng nhánh, không tìm đường tối ưu) và Switch (bảng CAM, self-learning, filtering, forwarding, flooding).',
            '**B — SAI:** Switch luôn học bảng CAM từ **`Source MAC`** và khi chưa tìm thấy `Destination MAC` trong CAM thì thực hiện **Flooding** ra mọi cổng trừ cổng vào (không hủy frame).',
            '**C — SAI:** Bridge hoạt động ở **Tầng 2 (Data Link)** dựa vào địa chỉ MAC, không tìm đường tối ưu và lọc hủy khi cùng nhánh.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Switch CAM & Bridge',
    },
    {
      id: 'mock-csc10008-e5-q39',
      number: 39,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **3 chế độ chuyển mạch của Switch**, sự khác biệt giữa **Switch Layer 2 vs Layer 3** và **VLAN (IEEE 802.1Q)** (`MMT.pdf` tr. 33, 39–40):',
      options: [
        {
          label: 'A',
          text: 'Ở chế độ **Cut-through**, Switch phải đọc trọn vẹn toàn bộ khung Ethernet và kiểm tra xong mã `CRC-32` ở cuối khung trước khi chuyển tiếp nên đảm bảo loại bỏ hoàn toàn mọi khung lỗi.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Chế độ **Store-and-forward** đọc trọn vẹn khung và kiểm tra lỗi FCS nên chính xác nhất; chế độ **Cut-through** chỉ đọc **`14 bytes` đầu** (`8B Preamble + 6B Dest MAC`) rồi đẩy đi ngay (không kiểm lỗi) — đó là lý do tầng Data Link đặt **`Dest MAC` đứng trước `Src MAC`** (khác với tầng Transport và Network).',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Chế độ **Fragment-free** đọc trước phần đầu khung (**`64 bytes` đầu**, bằng kích thước khung Ethernet tối thiểu hợp lệ) trước khi chuyển tiếp nhằm loại bỏ các mảnh khung ngắn lỗi (*runt frames*), cân bằng giữa tốc độ và độ tin cậy.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**Switch Layer 2** không chia VLAN giữ mọi cổng trong cùng một **Broadcast Domain**; khi chia **VLAN (IEEE 802.1Q)** (gắn thẻ 4-byte trên đường Trunk) sẽ cô lập Broadcast Domain ngay ở Tầng 2, còn **Switch Layer 3** tích hợp thêm khả năng **định tuyến IP** để phân tách Broadcast Domain và định tuyến liên VLAN trong mạng lớn.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Phân biệt 3 chế độ Switch (`MMT.pdf` tr. 33 & 39): **Store-and-forward** (đọc hết, kiểm lỗi FCS), **Cut-through** (đọc `14B` đầu gồm `8B Preamble + 6B Dest MAC`, không kiểm lỗi → lý do `Dest MAC` đứng trước `Src MAC`!), **Fragment-free** (đọc `64B` đầu để lọc khung ngắn lỗi).',
        'Phân biệt Switch L2 vs L3 & VLAN (`MMT.pdf` tr. 39–40): Switch L2 cần **VLAN 802.1Q** để tách Broadcast Domain; Switch L3 tích hợp thêm định tuyến IP nên tách Broadcast Domain giữa các VLAN/mạng con.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 33–34 và tr. 39–40 về 3 chế độ chuyển mạch Switch, thứ tự `Dest MAC → Src MAC`, VLAN 802.1Q và Switch L2 vs L3.',
            '**A — SAI:** Mô tả đọc hết khung và kiểm tra `CRC-32` là của **Store-and-forward**, còn **Cut-through** chỉ đọc `14 bytes` đầu và **không kiểm lỗi**.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c1-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.1 Switch Modes, L2/L3 & VLAN 802.1Q',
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
          text: 'Khi xảy ra **Timeout**, bên gửi TCP chỉ truyền lại **duy nhất 1 segment** chưa được ACK có `Seq` nhỏ nhất (`SendBase`), đồng thời khởi động lại timer và **nhân đôi `TimeoutInterval`** (tăng gấp đôi thời gian chờ sau mỗi lần timeout liên tiếp).',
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
          text: 'Trường **`Protocol` (8-bit)** xác định giao thức tầng trên nhận dữ liệu tại máy đích (`1` = ICMP, `6` = TCP, `17` = UDP), còn trường **`ToS`** hỗ trợ quản lý chất lượng dịch vụ (QoS) và báo hiệu tắc nghẽn ECN.',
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
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về quy tắc chia **VLSM**, chia mạng theo số subnet không phải lũy thừa của 2 và kiểm tra **2 địa chỉ IP cùng/khác Subnet**:',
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
          text: String.raw`Hai máy trạm ` + '`10.48.35.200/22`' + String.raw` và ` + '`10.48.36.5/22`' + String.raw` thuộc **hai subnet khác nhau** (vì mặt nạ ` + '`/22`' + String.raw` có bước nhảy $4$ ở octet 3: ` + '`35.200`' + String.raw` thuộc ` + '`10.48.32.0/22`' + String.raw`, còn ` + '`36.5`' + String.raw` thuộc ` + '`10.48.36.0/22`' + String.raw`), nên lưu lượng giữa chúng bắt buộc đi qua Router.`,
          isCorrect: true,
        },
        {
          label: 'D',
          text: String.raw`Một mạng con có prefix ` + '`/26`' + String.raw` (dành $6$ bit cho phần Host ID) có thể gán đồng thời cho tối đa **$64$ máy trạm** vì cả địa chỉ Network ID lẫn địa chỉ Broadcast đều cấp phát được cho host.`,
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Kiểm tra ý C: `/22` (`255.255.252.0`) có bước nhảy `4` ở octet 3 (`32..35`, `36..39`), nên `35.200` và `36.5` nằm ở 2 subnet khác nhau.',
        String.raw`Bắt bẫy cơ bản ở **D**: số địa chỉ host hợp lệ luôn là $2^h - 2$ (trừ Network ID và Broadcast), nên ` + '`/26`' + String.raw` chỉ cấp được tối đa $2^6 - 2 = 62$ host, không phải $64$!`,
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Phản ánh chính xác quy tắc căn lề VLSM (chia từ lớn đến nhỏ), làm tròn lũy thừa 2 (`exercise.pdf` tr. 3) và phép kiểm tra 2 IP thuộc hai block `/22` khác nhau (`10.48.32.0/22` vs `10.48.36.0/22`).',
            String.raw`**D — SAI:** Mạng ` + '`/26`' + String.raw` chỉ cấp được tối đa $2^6 - 2 = 62$ địa chỉ host khả dụng (2 địa chỉ Network ID và Broadcast không được gán cho máy trạm).`,
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.4 VLSM Alignment & Same-Subnet Check',
    },
    {
      id: 'mock-csc10008-e5-q66',
      number: 66,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **3 phiên bản IP (`IPv4/IPv5/IPv6`)**, cấu trúc **IPv6 Base Header `40 bytes`** và các đặc điểm cốt lõi của **IPv6** (`MMT.pdf` tr. 7 & `NetworkLayer.pdf`):',
      options: [
        {
          label: 'A',
          text: 'Trong lịch sử Internet chỉ tồn tại đúng 2 phiên bản IPv4 và IPv6 (không có IPv5); trong IPv6 Base Header, trường `Payload Length` đã bao gồm luôn cả `40 bytes` Base Header giống trường `Total Length` của IPv4.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Giao thức IP gồm 3 phiên bản định danh là **IPv4**, **IPv5** (thử nghiệm truyền luồng thời gian thực — **RFC 1819**) và **IPv6**; **IPv6 Base Header** có kích thước cố định **`40 bytes`** với **`Flow Label` (20-bit)** nhận diện luồng ưu tiên, **`Hop Limit` (8-bit)** thay TTL và **`Next Header`** liên kết tới Extension Header hoặc giao thức tầng Giao vận.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'IPv6 bổ sung trường **Header Checksum** 32-bit bắt buộc tính lại tại mọi Router trung gian, tiếp tục cho phép Router phân mảnh datagram và giữ nguyên địa chỉ **Broadcast** tầng Mạng như IPv4.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: 'Nhằm tăng tốc độ chuyển tiếp và nâng cấp bảo mật, IPv6 **loại bỏ Header Checksum**, **cấm Router trung gian phân mảnh** (chỉ máy nguồn thực hiện phân mảnh nếu cần), **loại bỏ địa chỉ Broadcast** (thay bằng Multicast/Anycast), hỗ trợ tích hợp bảo mật **IPsec** và cơ chế tự cấu hình địa chỉ không trạng thái **SLAAC**.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 7 (3 phiên bản `IPv4, IPv5 RFC 1819, IPv6`) và cấu trúc IPv6 Base Header `40 bytes`: `Payload Length` **CHỈ đo độ dài phần payload sau Base Header** (KHÔNG tính 40B Base Header!).',
        'Nhớ trọn bộ đặc trưng IPv6: có `Flow Label`, `Hop Limit`, `Next Header`, hỗ trợ **IPsec** và **SLAAC**; **bỏ Checksum**, **bỏ Router fragmentation**, **bỏ Broadcast**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, D',
          items: [
            '**B, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 7 (`IPv4, IPv5 RFC 1819, IPv6`) và các đặc tính cốt lõi của IPv6 Base Header `40 bytes` (`Flow Label`, `Hop Limit`, `Next Header`, bỏ Checksum/Router fragmentation/Broadcast, hỗ trợ `IPsec` & `SLAAC`).',
            '**A — SAI:** Tồn tại phiên bản thử nghiệm **IPv5 (RFC 1819)**, và trường `Payload Length` của IPv6 **không** bao gồm `40 bytes` Base Header.',
            '**C — SAI:** Trái ngược hoàn toàn với thiết kế IPv6 (IPv6 bỏ Checksum, cấm Router phân mảnh và bỏ Broadcast).',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c4-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.4 IPv4/IPv5/IPv6 & IPv6 Features',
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
        '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp **6 dịch vụ tầng Application**, bảng **Port chuẩn (Well-known Ports)** và đối chiếu **SMTP / POP3 / IMAP** (`MMT.pdf` tr. 12–16):',
      options: [
        {
          label: 'A',
          text: 'Theo bảng 6 dịch vụ tiêu biểu (`MMT.pdf` tr. 12): 3 dịch vụ đòi hỏi truyền không mất dữ liệu và dùng **TCP** là **Web (`HTTP/HTTPS` 1.1–2), Email (`SMTP/POP3/IMAP`), Truyền file (`FTP`)**; 3 dịch vụ ưu tiên tốc độ/độ trễ thấp và dùng **UDP** là **Voice/Video (`VoIP/Streaming`), Game online, DNS** (truy vấn thông thường).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Bảng ghép giao thức với cổng chuẩn (`0–1023`) chính xác gồm: **FTP (`20/21`)**, **SSH (`22`)**, **Telnet (`23`)**, **SMTP (`25`)**, **DNS (`53`)**, **DHCP (`67` Server / `68` Client)**, **HTTP (`80`)**, **POP3 (`110`)**, **IMAP (`143`)** và **HTTPS (`443`)**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'So sánh bộ giao thức Email (`MMT.pdf` tr. 15–16): **SMTP** đảm nhiệm đẩy thư đi và chuyển thư giữa các Mail Server; **POP3** tải toàn bộ thư về máy cục bộ (mặc định xóa trên Mail Server, không đồng bộ nhiều thiết bị); còn **IMAP** chỉ tải danh sách thư trước, giữ thư trên Mail Server và đồng bộ tốt trên nhiều thiết bị.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '**POP3** lắng nghe trên cổng `TCP 143` để đồng bộ thư nhiều thiết bị, **IMAP** lắng nghe trên cổng `TCP 110` và tự động xóa thư khỏi Server ngay sau khi tải, còn **Telnet (`22`)** có mã hóa mạnh hơn **SSH (`23`)**.',
          isCorrect: false,
        },
      ],
      thinkingSteps: [
        'Rà soát toàn bộ cặp cổng Well-known (`20/21, 22, 23, 25, 53, 67/68, 80, 110, 143, 443`) và bảng so sánh POP vs IMAP trong `MMT.pdf` tr. 15–16.',
        'Bắt lỗi tam trùng ở **D**: đảo ngược cổng `POP3 (110)` với `IMAP (143)`, đảo ngược tính năng đồng bộ của POP3/IMAP, và đảo ngược `SSH (22, mã hóa)` với `Telnet (23, không mã hóa)`!',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, C',
          items: [
            '**A, B, C — ĐÚNG:** Khớp chính xác `MMT.pdf` tr. 12–16 về 6 dịch vụ tầng Application, 10 cặp Port chuẩn và so sánh `SMTP / POP3 / IMAP`.',
            '**D — SAI:** Đảo ngược cả cổng lẫn tính năng của `POP3 (110)` vs `IMAP (143)` và đảo ngược `SSH (22, mã hóa)` vs `Telnet (23, văn bản rõ)`.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.2 App Services, Well-known Ports & Mail',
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
        '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp trọng tâm về **HTTP/1.1 vs HTTP/2 vs HTTP/3**, **Stateless vs Stateful**, **Cookie (An toàn mạng)**, **Web Cache** và **HTTPS** (`MMT.pdf` tr. 13–14):',
      options: [
        {
          label: 'A',
          text: 'Từ **HTTP/1.1** (mặc định Persistent TCP, truyền đối tượng tuần tự dễ gặp HOL blocking) tiến hóa lên **HTTP/2** (chia đối tượng thành frame truyền xen kẽ song song trên 1 kết nối TCP giúp giảm trễ) và **HTTP/3** (chạy trên **QUIC/UDP cổng `443`**, tích hợp bảo mật và truyền đa luồng độc lập).',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'HTTP thuần là **stateless** (mỗi request độc lập, tránh phức tạp khôi phục/mất đồng bộ của mô hình **stateful**); ứng dụng Web quản lý trạng thái bằng **Cookie / Session / Token**, và để bảo vệ phiên khỏi bị nghe lén/đánh cắp cần chạy qua **HTTPS (HTTP + TLS/SSL, cổng `443`)** cùng các cờ `Secure`, `HttpOnly`, `SameSite`.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Khi **Web Cache** gửi truy vấn xác thực kèm header `If-Modified-Since:` và tài nguyên trên Origin Server **chưa hề thay đổi**, Origin Server vẫn gửi mã `200 OK` kèm trọn bộ nội dung đối tượng để Proxy tải lại từ đầu.',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '**Web Cache (Proxy Server)** giúp giảm đồng thời thời gian phản hồi cho người dùng lẫn lưu lượng trên đường truyền ra Internet; khi xác thực bằng `If-Modified-Since:` mà đối tượng chưa thay đổi, Origin Server phản hồi **`304 Not Modified`** (Entity Body rỗng).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu `MMT.pdf` tr. 13–14: HTTP stateless vs stateful, HTTP/1.1 → HTTP/2 → HTTP/3, HTTPS (`TLS/SSL`, cổng `443`), và quy tắc `If-Modified-Since:` → `304 Not Modified` (body rỗng) khi chưa đổi vs `200 OK` kèm dữ liệu mới khi đã đổi.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B, D',
          items: [
            '**A, B, D — ĐÚNG:** Tổng hợp chính xác tiến hóa HTTP/1.1–2–3, bản chất stateless vs stateful, an toàn Cookie qua HTTPS (`443`) và cơ chế `Conditional GET` (`304 Not Modified`).',
            '**C — SAI:** Khi tài nguyên **chưa thay đổi**, Origin Server trả về **`304 Not Modified`** (không gửi lại body) nhằm tiết kiệm băng thông.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t2',
      sourceTag: 'Đề chuẩn #05 · Ch.2 HTTP/1.1-2-3, Cookie, Cache & HTTPS',
    },
    {
      id: 'mock-csc10008-e5-q76',
      number: 76,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp kiến trúc phân cấp **DNS**, tổ chức **ICANN**, giao vận **`UDP 53` vs `TCP 53`** và các loại **bản ghi DNS** (`MMT.pdf` tr. 16–17):',
      options: [
        {
          label: 'A',
          text: 'Hệ thống **Root DNS** trên toàn cầu chỉ có đúng 13 máy chủ vật lý duy nhất, sử dụng **TCP cổng `53`** cho mọi truy vấn phân giải tên miền thường và luôn thực thi **Recursive Query** thay cho Local DNS.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Bản ghi **`PTR`** dùng để chỉ định Mail Server nhận thư của tên miền, bản ghi **`MX`** dùng để phân giải ngược IP thành tên miền, còn bản ghi **`SOA`** dùng để khai báo bí danh (alias) cho tên miền.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Tổ chức **ICANN** điều phối hệ thống tên miền toàn cầu theo mô hình phân cấp (**13 hệ thống Root DNS logic `A–M`** → **TLD** → **Authoritative DNS**, kết hợp **Local DNS**); DNS dùng **`UDP 53`** cho truy vấn phân giải thông thường và dùng **`TCP 53`** cho đồng bộ dữ liệu vùng (**Zone Transfer** giữa Primary NS và Secondary NS).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trong phân giải chuẩn, chặng `Client → Local DNS` dùng **Recursive Query** (Local DNS đi tìm tới kết quả cuối), còn chặng `Local DNS → Root → TLD → Authoritative` dùng **Iterative Query** (chỉ trả địa chỉ Name Server gần nhất); các bản ghi cốt lõi gồm **`A / AAAA`** (IPv4/IPv6), **`NS`** (Name Server), **`MX`** (Mail Exchange), **`CNAME`** (alias), **`SOA`** (thông tin quản lý Zone) và **`PTR`** (phân giải ngược IP → tên miền).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy kép ở **A** (`13` hệ thống Root **logic** `A–M` phân tán hàng trăm cụm máy chủ Anycast toàn cầu, dùng `UDP 53` cho query thường và chạy **Iterative**, không phải Recursive!) và **B** (tráo đổi hoàn toàn 3 bản ghi `PTR`, `MX`, `SOA`/`CNAME`!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: C, D',
          items: [
            '**C, D — ĐÚNG:** Khớp hoàn toàn `MMT.pdf` tr. 16–17 về ICANN, phân cấp 13 Root DNS logic → TLD → Authoritative → Local, cặp `UDP 53` (query) vs `TCP 53` (Zone Transfer), Recursive vs Iterative và 6 nhóm bản ghi DNS.',
            '**A — SAI:** `13` là số hệ thống Root **logic** (không phải 13 máy vật lý), truy vấn thường dùng `UDP 53` và Root DNS chạy **Iterative Query**.',
            '**B — SAI:** Đúng phải là `MX` = Mail Server, `PTR` = phân giải ngược, `CNAME` = alias và `SOA` = Start of Authority quản lý Zone.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c2-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.2 DNS Hierarchy, ICANN & Zone Transfer',
    },
    {
      id: 'mock-csc10008-e5-q77',
      number: 77,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp quy trình **TCP 3-Way Handshake**, **4-Way Teardown (`FIN/ACK`)**, đầy đủ **6 cờ TCP (`URG, ACK, PSH, RST, SYN, FIN`)**, trường **`rwnd`** và **`Urgent Pointer`** (`MMT.pdf` tr. 21–22):',
      options: [
        {
          label: 'A',
          text: 'TCP thiết lập kết nối bằng **bắt tay 3 bước** (`SYN → SYN-ACK → ACK`) để đồng bộ số thứ tự khởi tạo (ISN) và chuẩn bị bộ đệm ở cả hai phía; khi kết thúc hoàn toàn hai chiều full-duplex, mỗi phía tự gửi `FIN` và nhận `ACK` tạo thành quy trình đóng **4 bước (`FIN → ACK → FIN → ACK`)**.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Cờ **`RST`** báo hiệu cần đẩy dữ liệu ngay lên tầng ứng dụng, cờ **`PSH`** dùng để ngắt khẩn kết nối lỗi, còn trường **`Window Size (rwnd)`** do Router lõi mạng ghi đè để báo băng thông đường trục.',
          isCorrect: false,
        },
        {
          label: 'C',
          text: 'Đầy đủ 6 cờ điều khiển chuẩn trong TCP Header gồm: **`SYN`** (thiết lập kết nối), **`FIN`** (đóng chiều gửi), **`ACK`** (chỉ thị trường `Acknowledgment Number` hợp lệ), **`RST`** (thiết lập lại/ngắt khẩn kết nối), **`PSH`** (yêu cầu đẩy dữ liệu lên ứng dụng ngay lập tức) và **`URG`** (chỉ thị trường **`Urgent Pointer`** hợp lệ).',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Trường **`Window Size (rwnd)`** (16-bit) phục vụ **Kiểm soát luồng (Flow Control)** — bên nhận thông báo số byte trống còn nhận thêm được để ngăn bên gửi làm tràn bộ đệm nhận; còn **`Urgent Pointer`** (16-bit) chỉ vị trí dữ liệu khẩn cấp trong phần payload khi cờ `URG = 1`.',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Đối chiếu từng trường và 6 cờ TCP theo `MMT.pdf` tr. 21–22 (`URG, ACK, PSH, RST, SYN, FIN`, `Window Size / rwnd`, `Urgent Pointer`).',
        'Bắt lỗi ở **B**: tráo ngược `RST` (reset/ngắt kết nối) với `PSH` (đẩy dữ liệu ngay lên ứng dụng), và nhầm `rwnd` (do **bên nhận đầu cuối** quảng bá cho Flow Control, Router không ghi đè!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, C, D',
          items: [
            '**A, C, D — ĐÚNG:** Khớp chính xác `MMT.pdf` tr. 21–22 và giáo trình Chương 3 về bắt tay 3 bước, đóng kết nối 4 bước `FIN/ACK`, đủ 6 cờ TCP, vai trò `rwnd` và `Urgent Pointer`.',
            '**B — SAI:** Đảo ngược ý nghĩa của `RST` và `PSH`, đồng thời `rwnd` do **host nhận** điền để kiểm soát luồng chứ không do Router ghi đè.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c3-t3',
      sourceTag: 'Đề chuẩn #05 · Ch.3 TCP Handshake, 6 Flags, rwnd & Urgent Pointer',
    },
    {
      id: 'mock-csc10008-e5-q78',
      number: 78,
      section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 31–80 · 0.125 điểm/câu = 6.25 điểm)',
      kind: 'mcq_multi',
      points: 0.125,
      prompt:
        '**(Chọn tất cả các phát biểu ĐÚNG)** Về **Địa chỉ MAC (48-bit) vs Địa chỉ IP (32-bit)** và hoạt động của giao thức **ARP** (`MMT.pdf` tr. 8, 32):',
      options: [
        {
          label: 'A',
          text: 'Địa chỉ **MAC (48-bit = 6 bytes)** có cấu trúc **phẳng (flat)** và **di động (portable)** (`24` bit đầu là mã định danh nhà sản xuất **OUI** do **IEEE** cấp, `24` bit sau do nhà sản xuất thiết bị gán duy nhất), còn địa chỉ **IPv4 (32-bit)** có cấu trúc **phân cấp (hierarchical)** và thay đổi khi thiết bị chuyển sang subnet khác.',
          isCorrect: true,
        },
        {
          label: 'B',
          text: 'Giao thức **ARP** phân giải **IP đã biết → MAC chưa biết** trong cùng subnet nhờ bảng **ARP Table** `<IP, MAC, TTL>` lưu trong RAM; gói **`ARP Request`** gửi dạng **Broadcast** (`FF:FF:FF:FF:FF:FF`), còn gói **`ARP Reply`** gửi dạng **Unicast** trực tiếp về máy hỏi.',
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
        'Loại **C** (Router chặn gói Broadcast ARP tầng 2 — khi khác subnet, Host A chỉ gửi ARP hỏi MAC của **Default Gateway**!) và **D** (Broadcast MAC là `FF:FF:FF:FF:FF:FF`, và khung đi qua **Switch L2** giữ nguyên cả MAC lẫn IP!).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: A, B',
          items: [
            '**A, B — ĐÚNG:** Chính xác so sánh MAC vs IP (`48-bit`, OUI của IEEE, flat vs hierarchical) và cơ chế ARP Caching / Request Broadcast (`FF:FF:FF:FF:FF:FF`) / Reply Unicast (`chapter5-t4`).',
            '**C — SAI:** ARP chỉ hoạt động trong cùng 1 mạng LAN (Router chặn broadcast tầng 2); khi gửi khác subnet, máy gửi dùng ARP lấy MAC của **Default Gateway**.',
            '**D — SAI:** Broadcast MAC là `FF:FF:FF:FF:FF:FF`, và Switch L2 không thay đổi địa chỉ MAC nguồn/đích (chỉ **Router** mới đóng khung với cặp MAC mới!).',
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
        '**(Chọn tất cả các phát biểu ĐÚNG)** Tổng hợp về **Khung Ethernet (IEEE 802.3)**, bảng mã **`EtherType`**, phân biệt **Proxy–Firewall vs NAT** và **VLAN tách miền quảng bá** (`MMT.pdf` tr. 4, 33, 40):',
      options: [
        {
          label: 'A',
          text: 'Trong khung Ethernet chuẩn (`IEEE 802.3`), địa chỉ **`Source MAC` (6B)** luôn đứng **trước** **`Destination MAC` (6B)** giống thứ tự `Src IP → Dst IP` của IPv4; và nếu dữ liệu nhỏ hơn `46 bytes` thì khung bị hủy bỏ ngay tại máy gửi.',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'Khung Ethernet đặt **`Destination MAC` (6B)** đứng **trước** **`Source MAC` (6B)** ngay sau `8 bytes` Preamble (`7B 10101010 + 1B SOF 10101011`); phần `Data + Pad` dài `46–1500 bytes` (chèn `Pad` nếu dữ liệu `< 46B`) giúp khung (không tính Preamble) đạt chuẩn `64–1518 bytes` kèm `4 bytes` **CRC-32**.',
          isCorrect: true,
        },
        {
          label: 'C',
          text: 'Trong bảng mã **`EtherType`** (`2 bytes`): **`0x0800`** là **IPv4**, **`0x0806`** là **ARP**, **`0x86DD`** là **IPv6** (và **`0x8100`** đánh dấu thẻ **IEEE 802.1Q VLAN**); việc chia **VLAN** trên Switch Layer 2 giúp **tách miền quảng bá (Broadcast Domain)** ngay ở Tầng 2.',
          isCorrect: true,
        },
        {
          label: 'D',
          text: 'Phân biệt 3 cơ chế biên mạng: **NAT** hoạt động ở tầng 3/4 để dịch địa chỉ IP Private ↔ Public (và Port với NAPT) nhưng không lưu Web Cache; **Proxy** làm máy chủ trung gian đại diện kết nối (hỗ trợ Web Cache, ẩn IP, lọc yêu cầu); **Firewall** kiểm soát/lọc lưu lượng vào–ra theo chính sách bảo mật (L3/L4 hoặc Application Firewall L7).',
          isCorrect: true,
        },
      ],
      thinkingSteps: [
        'Bắt bẫy kinh điển (`MMT.pdf` tr. 33) ở **A**: riêng tầng Data Link đặt **`Dest MAC` TRƯỚC `Src MAC`**, và dữ liệu `< 46 bytes` được đệm thêm **`Pad`** để đạt tối thiểu `64 bytes` (không hủy!).',
        'Kiểm tra bảng `EtherType` (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6, `0x8100` VLAN 802.1Q), vai trò tách Broadcast Domain của VLAN và ranh giới chức năng giữa **NAT**, **Proxy** và **Firewall**.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Đáp án đúng: B, C, D',
          items: [
            '**B, C, D — ĐÚNG:** Chính xác cấu trúc khung Ethernet (`Dest MAC → Src MAC`, `64–1518 B`, `Pad`, `CRC-32`), mã `EtherType` (`0x0800, 0x0806, 0x86DD, 0x8100`), VLAN tách Broadcast Domain và so sánh Proxy–Firewall vs NAT.',
            '**A — SAI:** Ethernet đặt `Destination MAC` trước `Source MAC`, và phần dữ liệu `< 46 B` được chèn `Pad` chứ không bị hủy bỏ.',
          ],
        },
      ],
      relatedTopicId: 'CSC10008-c5-t4',
      sourceTag: 'Đề chuẩn #05 · Ch.5 Ethernet Frame, EtherType, Proxy/NAT & VLAN',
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
