import type { MockExam } from '../../types/exam';

export const csc10008MockExams: MockExam[] = [
  {
    id: 'mock-CSC10008-demo-1',
    subjectCode: 'CSC10008',
    title: 'Đề thi thử #01 (Demo) — Mạng máy tính',
    subtitle: '15 câu trắc nghiệm mô phỏng đúng cấu trúc Ques.pdf (10 câu 1 chọn + 5 câu Nhiều lựa chọn · Phủ Ch.1–Ch.5)',
    yearLabel: 'Đề Demo (Cấu trúc Ques.pdf: 1 chọn + Nhiều chọn)',
    format: 'mcq',
    durationMinutes: 45,
    totalPoints: 10,
    isDemo: true,
    basedOnPastExams: false,
    instructions: [
      'Đề mô phỏng cấu trúc đề trắc nghiệm cuối kỳ HCMUS (`Ques.pdf`), gồm **2 phần** với tổng **10.0 điểm** trong **45 phút**:',
      '**Phần I (Câu 1–10 · `0.5đ/câu` = `5.0đ`):** Trắc nghiệm **1 lựa chọn đúng duy nhất** (`mcq_single`), phủ các bài toán tính toán và khái niệm trọng tâm Ch.1–Ch.5.',
      '**Phần II (Câu 11–15 · `1.0đ/câu` = `5.0đ`):** Trắc nghiệm **nhiều lựa chọn** (`mcq_multi`), mỗi câu có **2 đến 3 phát biểu ĐÚNG** — chỉ đạt điểm trọn vẹn khi chọn chính xác toàn bộ các phát biểu đúng (không thiếu, không dư).',
      'Khi làm câu tính toán, kiểm tra kỹ đơn vị (`1 Byte = 8 bit`), trừ `20B` IP Header trước khi phân mảnh, và phân biệt quy ước **Even Parity** / **Odd Parity** của Mã Hamming.',
    ],
    questions: [
      // ===================== PHẦN I: 10 CÂU 1 LỰA CHỌN (0.5đ x 10 = 5.0đ) =====================
      {
        id: 'mock-csc10008-1-q1',
        number: 1,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt: String.raw`Một gói tin có kích thước $L = 1\,500\ \text{bytes}$ được truyền qua một liên kết đơn có băng thông $R = 10\ \text{Mbps}$, chiều dài đường truyền $d = 240\ \text{km}$ và tốc độ lan truyền tín hiệu $s = 2 \times 10^8\ \text{m/s}$. Bỏ qua độ trễ xử lý và độ trễ hàng đợi, tổng độ trễ $d_{\text{trans}} + d_{\text{prop}}$ của gói tin bằng bao nhiêu?`,
        options: [
          { label: 'A', text: String.raw`$1.35\ \text{ms}$`, isCorrect: false },
          { label: 'B', text: String.raw`$2.4\ \text{ms}$`, isCorrect: true },
          { label: 'C', text: String.raw`$1.2\ \text{ms}$`, isCorrect: false },
          { label: 'D', text: String.raw`$12.12\ \text{ms}$`, isCorrect: false },
        ],
        thinkingSteps: [
          'Bước 1 — Đổi toàn bộ sang đơn vị chuẩn SI: $L = 1\\,500 \\times 8 = 12\\,000\\ \\text{bits}$, $R = 10 \\times 10^6\\ \\text{bit/s}$, $d = 240\\,000\\ \\text{m}$.',
          'Bước 2 — Tính tách biệt $d_{\\text{trans}} = L/R$ và $d_{\\text{prop}} = d/s$ theo cùng đơn vị mili-giây (`ms`), rồi cộng lại.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Tính độ trễ truyền dẫn và độ trễ lan truyền',
            formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{L}{R} = \frac{1\,500 \times 8\ \text{bits}}{10 \times 10^6\ \text{bit/s}} = \frac{12\,000}{10^7}\ \text{s} = 1.2\ \text{ms} \\
d_{\text{prop}} &= \frac{d}{s} = \frac{240 \times 10^3\ \text{m}}{2 \times 10^8\ \text{m/s}} = 1.2 \times 10^{-3}\ \text{s} = 1.2\ \text{ms} \\
d_{\text{total}} &= d_{\text{trans}} + d_{\text{prop}} = 1.2 + 1.2 = 2.4\ \text{ms}
\end{aligned}`,
          },
          {
            type: 'text',
            content:
              'Chọn **B (`2.4 ms`)**. Loại **A (`1.35 ms`)** do bẫy quên nhân $8$ từ Byte sang bit ($0.15 + 1.2 = 1.35\\ \\text{ms}$); loại **C** do chỉ tính 1 thành phần; loại **D** do sai bậc lũy thừa `10`.',
          },
        ],
        pitfalls: [
          'Quên nhân $8$ khi đổi $L$ từ Byte sang bit (ra $d_{\\text{trans}} = 0.15\\ \\text{ms}$, rơi ngay vào bẫy đáp án **A**).',
        ],
        relatedTopicId: 'CSC10008-c1-t2',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q2',
        number: 2,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Cho sơ đồ mạng gồm $1$ Router kết nối qua $2$ cổng Ethernet tới $1$ Switch (cắm $3$ máy tính PC1–PC3) và $1$ Hub (cắm $4$ máy tính PC4–PC7) như hình dưới đây. Hệ thống mạng này có tổng cộng bao nhiêu **Collision Domain (miền đụng độ)** và **Broadcast Domain (miền quảng bá)**?',
        promptDiagram: `flowchart LR
    PC1["PC1"] --- SW["Switch (Layer 2)"]
    PC2["PC2"] --- SW
    PC3["PC3"] --- SW
    SW --- R["Router (Layer 3)"]
    R --- HUB["Hub (Layer 1)"]
    HUB --- PC4["PC4"]
    HUB --- PC5["PC5"]
    HUB --- PC6["PC6"]
    HUB --- PC7["PC7"]`,
        options: [
          { label: 'A', text: '`4` Collision Domains và `2` Broadcast Domains', isCorrect: false },
          { label: 'B', text: '`5` Collision Domains và `2` Broadcast Domains', isCorrect: true },
          { label: 'C', text: '`5` Collision Domains và `1` Broadcast Domain', isCorrect: false },
          { label: 'D', text: '`8` Collision Domains và `2` Broadcast Domains', isCorrect: false },
        ],
        thinkingSteps: [
          'Đếm **Broadcast Domain (BD)** trước: chỉ có **Router (Layer 3)** chia tách BD (Switch và Hub đều giữ nguyên BD) $\\implies$ Router có 2 cổng đang nối tương ứng 2 BD.',
          'Đếm **Collision Domain (CD)**: mỗi đoạn dây gắn vào cổng **Switch** hoặc **Router** là 1 CD riêng (đừng quên đoạn nối trực tiếp `Switch — Router`!), còn toàn bộ nhánh gắn qua **Hub** gộp thành đúng 1 CD duy nhất.',
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Đếm chi tiết từng miền',
            items: [
              '**Broadcast Domain (BD) = 2:** Cổng trái của Router (gồm Switch + PC1..PC3) là BD #1; cổng phải của Router (gồm Hub + PC4..PC7) là BD #2.',
              '**Collision Domain (CD) = 5:** (1) `PC1–Switch`, (2) `PC2–Switch`, (3) `PC3–Switch`, (4) `Switch–Router`, và (5) toàn bộ nhánh `Router–Hub–PC4..PC7` gộp chung thành 1 CD duy nhất.',
            ],
          },
          {
            type: 'text',
            content:
              'Chọn **B (`5` CD, `2` BD)**. Loại **A** (quên đếm đoạn dây nối `Switch–Router`); loại **C** (quên Router tách BD); loại **D** (nhầm Hub tách CD như Switch).',
          },
        ],
        pitfalls: [
          'Rất dễ quên đếm đoạn liên kết giữa `Switch` và `Router` làm 1 Collision Domain riêng (dẫn đến đếm thiếu thành 4 CD).',
        ],
        relatedTopicId: 'CSC10008-c1-t4',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q3',
        number: 3,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Trong quá trình **đóng gói dữ liệu (Encapsulation)** từ trên xuống dưới theo chồng giao thức TCP/IP 5 tầng, thứ tự đúng tên gọi đơn vị dữ liệu (PDU) từ Tầng Ứng dụng (Layer 5) xuống Tầng Vật lý (Layer 1) là gì?',
        options: [
          { label: 'A', text: '`Message` → `Packet` → `Segment` → `Frame` → `Bits`', isCorrect: false },
          { label: 'B', text: '`Message` → `Segment` → `Frame` → `Packet` → `Bits`', isCorrect: false },
          { label: 'C', text: '`Message` → `Segment` → `Packet (Datagram)` → `Frame` → `Bits`', isCorrect: true },
          { label: 'D', text: '`Frame` → `Packet` → `Segment` → `Message` → `Bits`', isCorrect: false },
        ],
        thinkingSteps: [
          'Nhớ câu thần chú từ trên xuống: **Application (`Message`) → Transport (`Segment`) → Network (`Packet/Datagram`) → Data Link (`Frame` có cả Header + Trailer FCS) → Physical (`Bits`)**.',
        ],
        solutionSteps: [
          {
            type: 'text',
            content:
              'Chọn **C**. Tầng Giao vận (Transport) tạo `Segment` (TCP) / `Datagram` (UDP); Tầng Mạng (Network) bọc IP Header thành `Packet` (`IP Datagram`); Tầng Liên kết dữ liệu (Link) bọc MAC Header + FCS Trailer thành `Frame`; Tầng Vật lý truyền chuỗi `Bits`. Loại **A**, **B** do tráo thứ tự tầng và **D** do đảo ngược chiều.',
          },
        ],
        pitfalls: [
          'Đừng nhầm thứ tự `Segment` (Tầng 4) với `Packet` (Tầng 3) hay `Frame` (Tầng 2).',
        ],
        relatedTopicId: 'CSC10008-c1-t3',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q4',
        number: 4,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Một trình duyệt tải $1$ tệp HTML gốc có nhúng thêm $8$ hình ảnh từ cùng một máy chủ Web (bỏ qua thời gian truyền tệp và thời gian phân giải DNS). Nếu không dùng kết nối song song và không dùng Pipelining, số **RTT** cần thiết lần lượt cho **Non-persistent HTTP (HTTP/1.0)** và **Persistent HTTP (HTTP/1.1)** là bao nhiêu?',
        options: [
          { label: 'A', text: '`18 RTT` và `10 RTT`', isCorrect: true },
          { label: 'B', text: '`16 RTT` và `9 RTT`', isCorrect: false },
          { label: 'C', text: '`18 RTT` và `2 RTT`', isCorrect: false },
          { label: 'D', text: '`9 RTT` và `10 RTT`', isCorrect: false },
        ],
        thinkingSteps: [
          'Tổng số đối tượng cần tải là $1$ tệp HTML $+$ $8$ ảnh $= 9$ đối tượng.',
          'Non-persistent HTTP tuần tự: mỗi đối tượng mở 1 kết nối TCP mới ($1\\ \\text{RTT}$) $+$ yêu cầu/nhận đối tượng ($1\\ \\text{RTT}$) $= 2\\ \\text{RTT}$ mỗi đối tượng $\\implies 9 \\times 2 = 18\\ \\text{RTT}$.',
          'Persistent HTTP không pipelining: mở TCP **1 lần duy nhất** ($1\\ \\text{RTT}$) $+$ nhận tuần tự $9$ đối tượng ($9 \\times 1\\ \\text{RTT}$) $= 10\\ \\text{RTT}$.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'So sánh số RTT giữa Non-persistent và Persistent HTTP (không pipelining)',
            formula: String.raw`\begin{aligned}
\text{Non-persistent (sequential)} &: (1 + 8) \times 2\,\text{RTT} = 18\,\text{RTT} \\
\text{Persistent (no pipelining)} &: 1\,\text{RTT (TCP)} + (1 + 8) \times 1\,\text{RTT} = 10\,\text{RTT}
\end{aligned}`,
          },
          {
            type: 'text',
            content:
              'Chọn **A (`18 RTT` và `10 RTT`)**. Loại **B** (quên tính tệp HTML gốc, chỉ tính 8 ảnh); loại **C** (`2 RTT` chỉ đúng nếu có **Pipelining** cho 1 HTML + cả 8 ảnh gộp 1 đợt -> thực tế với Pipelining là $1 + 1 + 1 = 3\\text{ RTT}$!); loại **D** (quên 1 RTT thiết lập TCP cho mỗi đối tượng của HTTP/1.0).',
          },
        ],
        pitfalls: [
          'Quên cộng $1$ tệp HTML gốc vào tổng số đối tượng ($1 + 8 = 9$, không phải $8$).',
        ],
        relatedTopicId: 'CSC10008-c2-t2',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q5',
        number: 5,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Khi một máy trạm mới cắm vào mạng LAN và khởi chạy quy trình cấp phát IP động **DHCP (DORA)**, gói tin đầu tiên **`DHCP Discover`** sử dụng cặp địa chỉ nguồn/đích IP và cổng UDP nào?',
        options: [
          { label: 'A', text: 'Src `0.0.0.0:67` → Dst `255.255.255.255:68` (UDP)', isCorrect: false },
          { label: 'B', text: 'Src `0.0.0.0:68` → Dst `255.255.255.255:67` (UDP)', isCorrect: true },
          { label: 'C', text: 'Src `127.0.0.1:68` → Dst `255.255.255.255:67` (TCP)', isCorrect: false },
          { label: 'D', text: 'Src `0.0.0.0:53` → Dst `255.255.255.255:53` (UDP)', isCorrect: false },
        ],
        thinkingSteps: [
          'Máy trạm chưa có IP nên địa chỉ nguồn là `0.0.0.0`; chưa biết IP của DHCP Server nên gửi quảng bá `255.255.255.255`.',
          'Nhớ cặp cổng UDP của DHCP: **Server = `67`**, **Client = `68`** (Client gửi tới Server nên `68 → 67`).',
        ],
        solutionSteps: [
          {
            type: 'text',
            content:
              'Chọn **B (`0.0.0.0:68 → 255.255.255.255:67`, UDP)**. Loại **A** (đảo ngược cổng Client `68` và Server `67`); loại **C** (DHCP chạy trên UDP, không phải TCP và không dùng loopback `127.0.0.1`); loại **D** (cổng `53` là của DNS).',
          },
        ],
        pitfalls: [
          'Hay đảo ngược cổng DHCP Client (`68`) và DHCP Server (`67`). Mẹo nhớ: **S**erver đứng trước (`67`), **C**lient đứng sau (`68`)!',
        ],
        relatedTopicId: 'CSC10008-c2-t4',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q6',
        number: 6,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Tính **UDP Checksum (bù 1 trên 16-bit)** cho hai từ 16-bit sau:\n- Từ 1: `1010 1100 0101 0011`\n- Từ 2: `1101 0110 1010 1101`',
        options: [
          { label: 'A', text: '`1000 0011 0000 0001`', isCorrect: false },
          { label: 'B', text: '`0111 1100 1111 1111`', isCorrect: false },
          { label: 'C', text: '`0111 1100 1111 1110`', isCorrect: true },
          { label: 'D', text: '`0111 1101 0000 0000`', isCorrect: false },
        ],
        thinkingSteps: [
          'Cộng nhị phân từng nibble 4-bit từ phải sang trái: `0011 + 1101 = 1 0000` (nhớ 1), `0101 + 1010 + 1 = 1 0000` (nhớ 1), `1100 + 0110 + 1 = 1 0011` (nhớ 1), `1010 + 1101 + 1 = 1 1000` (tràn bit 17 = `1`).',
          '**Cộng vòng (wrap-around)** bit nhớ tràn `1` vào bit thấp nhất (LSB), sau đó **đảo toàn bộ 16 bit** (0 ↔ 1) để lấy bù 1.',
        ],
        solutionSteps: [
          {
            type: 'code',
            title: 'Phép cộng bù 1 (16-bit) từng bước',
            language: 'plaintext',
            code: `    1010 1100 0101 0011
  + 1101 0110 1010 1101
  ---------------------
  1 1000 0011 0000 0000   (tran bit thu 17 = 1)
  +                   1   (wrap-around carry)
  ---------------------
    1000 0011 0000 0001   (tong sau wrap-around)
  ~ 0111 1100 1111 1110   (dao bit -> UDP Checksum)`,
          },
          {
            type: 'text',
            content:
              'Chọn **C (`0111 1100 1111 1110`)**. Kiểm tra chéo: `1000 0011 0000 0001 + 0111 1100 1111 1110 = 1111 1111 1111 1111` (toàn bit 1). Loại **A** (quên đảo bit); loại **B** (quên cộng vòng wrap-around bit tràn `1`); loại **D** (cộng sai nhớ).',
          },
        ],
        pitfalls: [
          'Hai lỗi mất điểm kinh điển: quên **wrap-around** bit nhớ tràn ở bit 17 (rơi vào bẫy **B**) hoặc cộng xong quên **đảo bit** (rơi vào bẫy **A**).',
        ],
        relatedTopicId: 'CSC10008-c3-t1',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q7',
        number: 7,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Một kết nối TCP đang có kích thước cửa sổ tắc nghẽn `cwnd = 16 MSS` thì bất ngờ nhận được **3 Duplicate ACKs (Fast Retransmit)**. Giá trị mới của `(ssthresh, cwnd)` ngay sau sự kiện này ở **TCP Reno** và **TCP Tahoe** lần lượt là bao nhiêu?',
        options: [
          { label: 'A', text: 'TCP Reno: `(8, 8)` · TCP Tahoe: `(8, 1)`', isCorrect: true },
          { label: 'B', text: 'TCP Reno: `(8, 1)` · TCP Tahoe: `(8, 8)`', isCorrect: false },
          { label: 'C', text: 'TCP Reno: `(8, 8)` · TCP Tahoe: `(16, 1)`', isCorrect: false },
          { label: 'D', text: 'TCP Reno: `(8, 1)` · TCP Tahoe: `(8, 1)`', isCorrect: false },
        ],
        thinkingSteps: [
          'Khi phát hiện mất gói (dù Timeout hay 3 Duplicate ACKs), cả TCP Tahoe và TCP Reno đều cập nhật `ssthresh = cwnd / 2 = 16 / 2 = 8 MSS`.',
          'Điểm khác biệt cốt lõi khi gặp **3 Duplicate ACKs**: **TCP Tahoe** luôn đặt `cwnd = 1 MSS` (quay về Slow Start), còn **TCP Reno** giảm một nửa `cwnd = ssthresh = 8 MSS` (và tăng tuyến tính tiếp).',
        ],
        solutionSteps: [
          {
            type: 'text',
            content:
              'Chọn **A (`Reno: (8, 8)` · `Tahoe: (8, 1)`)**. Lưu ý **D (`(8, 1)` cho cả hai)** chỉ xảy ra khi mất gói do **Timeout**, KHÔNG phải 3 Duplicate ACKs! Loại **B** (đảo ngược Reno/Tahoe) và **C** (quên hạ `ssthresh` của Tahoe).',
          },
        ],
        pitfalls: [
          'Nhầm phản ứng của TCP Reno với **3 Duplicate ACKs** (`cwnd = ssthresh`) và **Timeout** (`cwnd = 1 MSS`).',
        ],
        relatedTopicId: 'CSC10008-c3-t4',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q8',
        number: 8,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Một **IPv4 Datagram** có tổng chiều dài **`3500 bytes`** (Header chuẩn `20 bytes`, không có IP Options) đi qua một liên kết có **`MTU = 1200 bytes`**. Gói tin được chia thành bao nhiêu mảnh, và **mảnh cuối cùng** có thông số `(Total Length, Data, MF, Fragment Offset)` bằng bao nhiêu?',
        options: [
          { label: 'A', text: '`3` mảnh · Mảnh cuối: `Total Length = 1148`, `Data = 1128`, `MF = 0`, `Offset = 294`', isCorrect: true },
          { label: 'B', text: '`3` mảnh · Mảnh cuối: `Total Length = 1140`, `Data = 1120`, `MF = 0`, `Offset = 295`', isCorrect: false },
          { label: 'C', text: '`3` mảnh · Mảnh cuối: `Total Length = 1168`, `Data = 1148`, `MF = 0`, `Offset = 294`', isCorrect: false },
          { label: 'D', text: '`3` mảnh · Mảnh cuối: `Total Length = 1148`, `Data = 1128`, `MF = 1`, `Offset = 2352`', isCorrect: false },
        ],
        thinkingSteps: [
          'Bước 1 — Trừ `20B` IP Header khỏi tổng chiều dài Datagram: $D = 3500 - 20 = 3480\\ \\text{bytes}$.',
          'Bước 2 — Tính dữ liệu tối đa mỗi mảnh không phải mảnh cuối (phải là **bội của 8**!): $1200 - 20 = 1180$ không chia hết cho $8 \\implies P_{\\max} = \\lfloor 1180 / 8 \\rfloor \\times 8 = 147 \\times 8 = 1176\\ \\text{bytes}$.',
          'Bước 3 — Chia $3480 = 1176 + 1176 + 1128 \\implies 3$ mảnh; mảnh 3 có `Data = 1128`, `Total Length = 1128 + 20 = 1148`, `MF = 0`, `Offset = (1176 + 1176) / 8 = 294`.',
        ],
        solutionSteps: [
          {
            type: 'table',
            title: 'Bảng phân mảnh chi tiết (IPv4 Datagram 3500B, MTU 1200B)',
            headers: ['Mảnh', 'Total Length (B)', 'Data Payload (B)', 'MF', 'Fragment Offset (đơn vị 8B)'],
            rows: [
              ['Mảnh 1', '`1196` (`1176 + 20`)', '`1176` (byte `0..1175`)', '`1`', '`0` (`0 / 8`)'],
              ['Mảnh 2', '`1196` (`1176 + 20`)', '`1176` (byte `1176..2351`)', '`1`', '`147` (`1176 / 8`)'],
              ['**Mảnh 3**', '**`1148`** (`1128 + 20`)', '**`1128`** (byte `2352..3479`)', '**`0`**', '**`294`** (`2352 / 8`)'],
            ],
          },
          {
            type: 'text',
            content:
              'Chọn **A**. Loại **B** (bẫy không làm tròn `1180` xuống bội của `8` thành `1176`!); loại **C** (bẫy quên trừ `20B` IP Header khỏi `3500B` giống lỗi nháp tay `NetworkLayerEx.pdf`!); loại **D** (sai cả `MF = 1` lẫn quên chia Offset cho `8`).',
          },
        ],
        pitfalls: [
          'Hai bẫy lớn nhất khi phân mảnh IPv4: (1) quên trừ `20B` Header từ tổng chiều dài Datagram; (2) quên làm tròn `MTU - 20` xuống **bội của 8** khi không chia hết cho 8 (`1180 → 1176`).',
        ],
        relatedTopicId: 'CSC10008-c4-t2',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q9',
        number: 9,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Cho địa chỉ IPv4 dạng CIDR **`172.16.45.200/20`**. Địa chỉ mạng (**Network ID**), địa chỉ quảng bá (**Broadcast IP**) và **số lượng host khả dụng** của mạng con chứa địa chỉ này lần lượt là gì?',
        options: [
          { label: 'A', text: 'NetID `172.16.32.0/20` · Broadcast `172.16.47.255` · `4094` hosts', isCorrect: true },
          { label: 'B', text: 'NetID `172.16.40.0/20` · Broadcast `172.16.47.255` · `2046` hosts', isCorrect: false },
          { label: 'C', text: 'NetID `172.16.32.0/20` · Broadcast `172.16.48.255` · `4096` hosts', isCorrect: false },
          { label: 'D', text: 'NetID `172.16.32.200/20` · Broadcast `172.16.47.255` · `4094` hosts', isCorrect: false },
        ],
        thinkingSteps: [
          'Prefix `/20` nằm trong octet thứ $3$ ($16 < 20 \\le 24$), số bit host ở octet 3 là $24 - 20 = 4 \\implies$ bước nhảy (Block size) ở octet 3 là $2^4 = 16$.',
          'Các bội số của $16$: `0, 16, 32, 48, ...`. Vì `32 <= 45 < 48` nên NetID là `172.16.32.0/20` (octet 4 bằng `0`!) và Broadcast là `172.16.47.255`.',
          'Tổng số bit host là $32 - 20 = 12 \\implies$ số host khả dụng $= 2^{12} - 2 = 4096 - 2 = 4094$.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Tính nhanh Subnet Mask, NetID, Broadcast & Host cho /20',
            formula: String.raw`\begin{aligned}
\text{Mask } /20 &: 255.255.240.0 \quad (\text{Block size at octet 3} = 256 - 240 = 16) \\
\lfloor 45 / 16 \rfloor \times 16 &= 2 \times 16 = 32 \implies \text{NetID} = 172.16.32.0/20 \\
\text{Next NetID} &= 172.16.48.0 \implies \text{Broadcast} = 172.16.47.255 \\
\text{Usable Hosts} &= 2^{32 - 20} - 2 = 2^{12} - 2 = 4094
\end{aligned}`,
          },
          {
            type: 'text',
            content:
              'Chọn **A**. Loại **B** (nhầm block size của `/21` = 8); loại **C** (quên trừ `1` ở Broadcast và quên trừ `2` cho số host khả dụng); loại **D** (bẫy quên xóa octet 4 về `0` giống lỗi typo Slide 31 `IPSubnet.pdf`!).',
          },
        ],
        pitfalls: [
          'Nhớ luôn đưa toàn bộ các octet sau octet chia mạng về `.0` khi viết Network ID (tuyệt đối không giữ lại `.200`!).',
        ],
        relatedTopicId: 'CSC10008-c4-t3',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q10',
        number: 10,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.5 điểm/câu = 5.0 điểm)',
        kind: 'mcq_single',
        points: 0.5,
        prompt:
          'Theo **Mã Hamming $(7, 4)$ quy ước Chẵn (Even Parity)** đánh số bit từ trái sang phải `1..7` với các bit kiểm tra tại vị trí $1, 2, 4$ (`p1, p2, d3, p4, d5, d6, d7`), bên nhận thu được chuỗi 7 bit **`0110111`** (biết có tối đa 1 bit lỗi). Bit bị lỗi nằm ở **vị trí nào** và **chuỗi dữ liệu gốc 4 bit (`d3 d5 d6 d7`)** sau khi sửa lỗi là gì?',
        options: [
          { label: 'A', text: 'Lỗi tại vị trí `3` · Dữ liệu gốc `0111`', isCorrect: false },
          { label: 'B', text: 'Lỗi tại vị trí `5` · Dữ liệu gốc `1011`', isCorrect: true },
          { label: 'C', text: 'Lỗi tại vị trí `6` · Dữ liệu gốc `1101`', isCorrect: false },
          { label: 'D', text: 'Không có lỗi · Dữ liệu gốc `1111`', isCorrect: false },
        ],
        thinkingSteps: [
          'Gán vị trí `1..7` cho `0 1 1 0 1 1 1`: $b_1=0, b_2=1, b_3=1, b_4=0, b_5=1, b_6=1, b_7=1$.',
          'Tính 3 bit Syndrome kiểm tra Chẵn (XOR = `0` là đúng chẵn, `1` là lỗi lẻ): $c_1 = b_1 \\oplus b_3 \\oplus b_5 \\oplus b_7$, $c_2 = b_2 \\oplus b_3 \\oplus b_6 \\oplus b_7$, $c_4 = b_4 \\oplus b_5 \\oplus b_6 \\oplus b_7$.',
          'Ghép vị trí lỗi $\\text{pos} = (c_4 c_2 c_1)_2$, đảo bit tại vị trí đó rồi trích 4 bit dữ liệu $(d_3, d_5, d_6, d_7)$.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Tính Syndrome (Even Parity) và sửa lỗi 1 bit',
            formula: String.raw`\begin{aligned}
(b_1, b_2, b_3, b_4, b_5, b_6, b_7) &= (0, 1, 1, 0, 1, 1, 1) \\
c_1 &= b_1 \oplus b_3 \oplus b_5 \oplus b_7 = 0 \oplus 1 \oplus 1 \oplus 1 = 1 \\
c_2 &= b_2 \oplus b_3 \oplus b_6 \oplus b_7 = 1 \oplus 1 \oplus 1 \oplus 1 = 0 \\
c_4 &= b_4 \oplus b_5 \oplus b_6 \oplus b_7 = 0 \oplus 1 \oplus 1 \oplus 1 = 1 \\
\text{Error position} &= (c_4 c_2 c_1)_2 = (101)_2 = 5
\end{aligned}`,
            condition: String.raw`Đảo bit $b_5$ từ ` + '`1`' + String.raw` sang ` + '`0`' + String.raw` thu được từ mã đúng ` + '`0110011`' + String.raw` $\implies$ dữ liệu gốc $(d_3 d_5 d_6 d_7) = \mathbf{1011}$.`,
          },
          {
            type: 'text',
            content:
              'Chọn **B (Lỗi vị trí `5` · Dữ liệu gốc `1011`)**. Loại **A**, **C** (tính sai tổ hợp kiểm tra hoặc đọc ngược thứ tự `c1 c2 c4`); loại **D** (không phát hiện sai parity chẵn ở nhóm 1 và nhóm 4).',
          },
        ],
        pitfalls: [
          'Đọc ngược thứ tự bit Syndrome thành $(c_1 c_2 c_4)_2$ (với `101` trùng đối xứng, nhưng với trường hợp khác sẽ sai hẳn vị trí!) hoặc nhầm quy ước Even Parity với Odd Parity.',
        ],
        relatedTopicId: 'CSC10008-c5-t2',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },

      // ===================== PHẦN II: 5 CÂU NHIỀU LỰA CHỌN (1.0đ x 5 = 5.0đ) =====================
      {
        id: 'mock-csc10008-1-q11',
        number: 11,
        section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 11–15 · 1.0 điểm/câu = 5.0 điểm)',
        kind: 'mcq_multi',
        points: 1.0,
        prompt:
          '**(Chọn tất cả các phát biểu ĐÚNG)** Xét các thiết bị mạng và môi trường truyền dẫn trong mạng máy tính:',
        options: [
          {
            label: 'A',
            text: '**Switch (Layer 2)** chia tách các Collision Domain trên từng cổng nhưng giữ chung một Broadcast Domain (nếu chưa chia VLAN).',
            isCorrect: true,
          },
          {
            label: 'B',
            text: '**Hub (Layer 1)** học địa chỉ MAC để lọc khung dữ liệu và tách mỗi cổng thành một Collision Domain độc lập.',
            isCorrect: false,
          },
          {
            label: 'C',
            text: '**Router (Layer 3)** chia tách cả Collision Domain lẫn Broadcast Domain giữa các giao diện mạng kết nối trực tiếp.',
            isCorrect: true,
          },
          {
            label: 'D',
            text: '**Cáp quang (Fiber Optic)** truyền tín hiệu bằng ánh sáng nên miễn nhiễm với nhiễu điện từ (EMI) và hỗ trợ khoảng cách xa hơn cáp xoắn đôi UTP.',
            isCorrect: true,
          },
        ],
        thinkingSteps: [
          'Rà từng phát biểu độc lập như một câu Đúng/Sai: kiểm tra đúng tầng OSI và chức năng của Switch, Hub, Router và cáp quang.',
          'Chú ý **B** gán chức năng học MAC & tách CD của Switch cho **Hub (Layer 1)** → sai hoàn toàn.',
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Phân tích từng phát biểu (Đáp án đúng: A, C, D)',
            items: [
              '**A — ĐÚNG:** Switch hoạt động ở Layer 2 (Data Link), mỗi cổng là một Collision Domain riêng (full-duplex không đụng độ), nhưng vẫn chuyển tiếp gói Broadcast (ví dụ ARP Request) ra mọi cổng trong cùng VLAN.',
              '**B — SAI:** Hub là thiết bị lặp tín hiệu Layer 1 (Physical), không hiểu địa chỉ MAC, phát lại tín hiệu ra tất cả các cổng còn lại nên toàn bộ Hub chỉ có **1 Collision Domain** và **1 Broadcast Domain**.',
              '**C — ĐÚNG:** Router hoạt động ở Layer 3 (Network), không chuyển tiếp gói Broadcast tầng 2 sang mạng con khác nên tách cả CD và BD.',
              '**D — ĐÚNG:** Cáp quang truyền xung ánh sáng (LED đa mode / LASER đơn mode) nên không bị ảnh hưởng bởi nhiễu điện từ EMI, suy hao thấp và đạt khoảng cách nhiều km (so với giới hạn `100 m` của UTP).',
            ],
          },
        ],
        pitfalls: [
          'Nhầm lẫn vai trò của Hub (Layer 1) với Switch/Bridge (Layer 2) — đây là câu bẫy tần suất cao nhất ở Chương 1.',
        ],
        relatedTopicId: 'CSC10008-c1-t4',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q12',
        number: 12,
        section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 11–15 · 1.0 điểm/câu = 5.0 điểm)',
        kind: 'mcq_multi',
        points: 1.0,
        prompt:
          '**(Chọn tất cả các phát biểu ĐÚNG)** Về các giao thức và số hiệu cổng (Port) ở **Tầng Ứng dụng (Application Layer)**:',
        options: [
          {
            label: 'A',
            text: '**FTP** sử dụng 2 kết nối TCP tách biệt (*out-of-band*): cổng `21` cho kênh điều khiển và cổng `20` cho kênh truyền dữ liệu.',
            isCorrect: true,
          },
          {
            label: 'B',
            text: '**SMTP** (cổng `25`, TCP) là giao thức dạng *Push* dùng để gửi thư từ máy khách đến máy chủ thư và chuyển tiếp giữa các máy chủ thư.',
            isCorrect: true,
          },
          {
            label: 'C',
            text: '**POP3** (cổng `110`) là giao thức *stateful* cho phép tổ chức, đồng bộ hóa cây thư mục email trực tiếp trên máy chủ giữa nhiều thiết bị.',
            isCorrect: false,
          },
          {
            label: 'D',
            text: '**DNS** mặc định chạy trên **UDP cổng `53`** cho truy vấn thông thường và sử dụng **TCP cổng `53`** cho truyền vùng (*Zone Transfer*) hoặc gói phản hồi kích thước lớn.',
            isCorrect: true,
          },
        ],
        thinkingSteps: [
          'Đối chiếu nhanh bảng Port & tính chất của 4 giao thức kinh điển: `FTP (21/20, stateful, out-of-band)`, `SMTP (25, Push)`, `POP3 (110, stateless across sessions, tải về)` vs `IMAP (143, stateful, thư mục trên server)`, `DNS (UDP/TCP 53)`.',
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Phân tích từng phát biểu (Đáp án đúng: A, B, D)',
            items: [
              '**A — ĐÚNG:** FTP giữ trạng thái (*stateful*) và tách riêng kênh điều khiển (`TCP 21`) với kênh dữ liệu (`TCP 20`) — gọi là *out-of-band* (trái ngược *in-band* của HTTP).',
              '**B — ĐÚNG:** SMTP (`TCP 25`) là giao thức *Push* (đẩy thư đi); còn để *kéo* (*Pull*) thư về hộp thư người dùng phải dùng POP3, IMAP hoặc HTTP Webmail.',
              '**C — SAI:** Đặc điểm tổ chức và đồng bộ cây thư mục trên máy chủ thuộc về **IMAP (`TCP 143`)**, KHÔNG phải POP3 (`TCP 110` là *stateless* giữa các phiên, không quản lý cây thư mục trên server).',
              '**D — ĐÚNG:** DNS dùng `UDP 53` cho truy vấn nhanh và chuyển sang `TCP 53` khi đồng bộ vùng (*Zone Transfer*) hoặc gói tin vượt giới hạn kích thước UDP.',
            ],
          },
        ],
        pitfalls: [
          'Rất hay nhầm tính năng đồng bộ thư mục giữa **POP3 (`110`)** và **IMAP (`143`)**, hoặc tưởng DNS **chỉ** dùng UDP mà quên `TCP 53`.',
        ],
        relatedTopicId: 'CSC10008-c2-t3',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q13',
        number: 13,
        section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 11–15 · 1.0 điểm/câu = 5.0 điểm)',
        kind: 'mcq_multi',
        points: 1.0,
        prompt:
          '**(Chọn tất cả các phát biểu ĐÚNG)** Xét các cơ chế ở **Tầng Giao vận (Transport Layer)** gồm UDP, Go-Back-N (GBN), Selective Repeat (SR) và TCP:',
        options: [
          {
            label: 'A',
            text: 'Với không gian số thứ tự $k$ bit, kích thước cửa sổ tối đa của **Go-Back-N** là $N \\le 2^k - 1$ và bên nhận GBN sử dụng cơ chế **Cumulative ACK**.',
            isCorrect: true,
          },
          {
            label: 'B',
            text: 'Trong **Selective Repeat (SR)**, bên nhận đệm các gói đến đúng nhưng sai thứ tự, gửi ACK riêng cho từng gói và yêu cầu $N \\le 2^{k-1}$ để tránh nhập nhằng gói cũ/mới.',
            isCorrect: true,
          },
          {
            label: 'C',
            text: '**UDP** phân kênh (demultiplexing) tại máy nhận dựa trên bộ 4 giá trị `(Source IP, Source Port, Dest IP, Dest Port)`.',
            isCorrect: false,
          },
          {
            label: 'D',
            text: 'Cơ chế **Kiểm soát luồng (Flow Control)** của TCP dựa vào biến `cwnd` để chống quá tải cho các Router trung gian trong mạng.',
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'So sánh chính xác cặp **GBN vs SR**: GBN = Cumulative ACK + $2^k - 1$; SR = Individual ACK + receiver buffer + $2^{k-1}$.',
          'Kiểm tra bẫy ở **C** (UDP dùng **2-tuple**, TCP mới dùng 4-tuple!) và **D** (Flow Control dùng **`rwnd`** bảo vệ **bên nhận**, còn Congestion Control mới dùng `cwnd` bảo vệ mạng!).',
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Phân tích từng phát biểu (Đáp án đúng: A, B)',
            items: [
              '**A — ĐÚNG:** GBN dùng `Cumulative ACK` (ACK $n$ xác nhận đủ tới gói $n$), không đệm gói sai thứ tự ở bên nhận và giới hạn cửa sổ $N \\le 2^k - 1$.',
              '**B — ĐÚNG:** SR đệm các gói đến sai thứ tự trong cửa sổ nhận, gửi ACK cá nhân từng gói và bắt buộc $N_{\\text{send}} + N_{\\text{recv}} \\le 2^k$ (với $N$ đối xứng thì $N \\le 2^{k-1}$).',
              '**C — SAI:** UDP demultiplexing chỉ dựa trên **bộ 2 giá trị `(Dest IP, Dest Port)`**; **TCP** mới phân kênh bằng bộ 4 giá trị `(Src IP, Src Port, Dest IP, Dest Port)`.',
              '**D — SAI:** Đã đánh tráo khái niệm! **Flow Control** dùng trường **`rwnd`** để không làm tràn bộ đệm **bên nhận**; còn **`cwnd`** là của **Congestion Control** để chống tắc nghẽn mạng.',
            ],
          },
        ],
        pitfalls: [
          'Nhầm giữa **Flow Control (`rwnd`)** và **Congestion Control (`cwnd`)**, hoặc nhầm bộ 2 giá trị của UDP với bộ 4 giá trị của TCP.',
        ],
        relatedTopicId: 'CSC10008-c3-t2',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q14',
        number: 14,
        section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 11–15 · 1.0 điểm/câu = 5.0 điểm)',
        kind: 'mcq_multi',
        points: 1.0,
        prompt:
          '**(Chọn tất cả các phát biểu ĐÚNG)** Xét các giao thức **IPv4, IPv6, NAT và ICMP** ở Tầng Mạng (Network Layer):',
        options: [
          {
            label: 'A',
            text: '**IPv6** sử dụng địa chỉ 128-bit, Header cơ bản cố định `40 bytes`, loại bỏ trường Header Checksum và **không cho phép Router trung gian phân mảnh** gói tin.',
            isCorrect: true,
          },
          {
            label: 'B',
            text: 'Trong quy tắc rút gọn địa chỉ **IPv6**, ký hiệu `::` có thể xuất hiện **nhiều lần** trong cùng một địa chỉ miễn là mỗi lần thay cho ít nhất hai nhóm `0000`.',
            isCorrect: false,
          },
          {
            label: 'C',
            text: 'Theo quy tắc giao thức **ICMP**, Router/Host **không gửi thông điệp báo lỗi ICMP** cho bản thân một gói lỗi ICMP, gói Broadcast/Multicast, hoặc các mảnh IP không phải mảnh đầu tiên (`Offset > 0`).',
            isCorrect: true,
          },
          {
            label: 'D',
            text: '**NAT (NAPT)** cho phép nhiều máy nội bộ dùng địa chỉ Private chia sẻ một địa chỉ IPv4 Public bằng cách ánh xạ cặp `(IP, Port)` trong bảng NAT Translation Table.',
            isCorrect: true,
          },
        ],
        thinkingSteps: [
          'Kiểm tra 4 kiến thức trọng tâm Chương 4: đặc điểm Header IPv6, quy tắc rút gọn `::` (`IPaddress.pdf`), 3 ngoại lệ không gửi lỗi ICMP (`MMT.pdf` tr. 28), và cơ chế NAT/NAPT.',
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Phân tích từng phát biểu (Đáp án đúng: A, C, D)',
            items: [
              '**A — ĐÚNG:** IPv6 có Header cố định `40 bytes`, bỏ Checksum để giảm tải cho Router, bỏ Broadcast (thay bằng Multicast/Anycast) và chỉ cho phép máy nguồn phân mảnh (Path MTU Discovery).',
              '**B — SAI:** Ký hiệu `::` chỉ được phép xuất hiện **TỐI ĐA 1 LẦN** duy nhất trong một địa chỉ IPv6 để tránh nhập nhằng không biết mỗi chỗ bị nén bao nhiêu nhóm `0000`!',
              '**C — ĐÚNG:** Đây chính là 3 trường hợp miễn sinh thông điệp lỗi ICMP nhằm ngăn bão gói tin (broadcast storm / vòng lặp lỗi ICMP).',
              '**D — ĐÚNG:** NAT/NAPT thay đổi cả địa chỉ IP và số hiệu Port nguồn (khi đi ra) / đích (khi quay về) dựa vào bảng NAT, giúp tiết kiệm không gian IPv4 Public.',
            ],
          },
        ],
        pitfalls: [
          'Quên quy tắc **`::` chỉ dùng tối đa 1 lần** trong IPv6 hoặc quên 3 ngoại lệ không gửi báo lỗi ICMP.',
        ],
        relatedTopicId: 'CSC10008-c4-t4',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
      {
        id: 'mock-csc10008-1-q15',
        number: 15,
        section: 'Phần II — Trắc nghiệm nhiều lựa chọn (Câu 11–15 · 1.0 điểm/câu = 5.0 điểm)',
        kind: 'mcq_multi',
        points: 1.0,
        prompt:
          '**(Chọn tất cả các phát biểu ĐÚNG)** Xét hoạt động của **ARP, Ethernet (802.3), Switch và Giao thức đa truy cập MAC** ở Tầng Liên kết dữ liệu:',
        options: [
          {
            label: 'A',
            text: 'Khi gói tin đi qua nhiều Router từ nguồn đến đích (không qua NAT), cặp **IP nguồn/đích giữ nguyên đầu cuối**, còn cặp **MAC nguồn/đích thay đổi qua từng chặng**.',
            isCorrect: true,
          },
          {
            label: 'B',
            text: 'Trong cơ chế phân giải địa chỉ **ARP**, gói `ARP Request` được gửi ở chế độ **Broadcast** (`FF-FF-FF-FF-FF-FF`), còn gói `ARP Reply` được gửi **Unicast** trực tiếp về máy hỏi.',
            isCorrect: true,
          },
          {
            label: 'C',
            text: 'Switch hoạt động ở chế độ **Cut-through** chỉ cần đọc `14 bytes` đầu khung vật lý (`8B Preamble/SOF + 6B Destination MAC`) là tra bảng CAM và chuyển tiếp ngay.',
            isCorrect: true,
          },
          {
            label: 'D',
            text: 'Mạng không dây **Wi-Fi (IEEE 802.11)** sử dụng giao thức **CSMA/CD** để phát hiện đụng độ ngay khi đang phát sóng và gửi tín hiệu `Jam`.',
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Kiểm tra từng câu với 3 trụ cột Chương 5: địa chỉ IP vs MAC qua Router, cơ chế ARP Request/Reply, Ethernet Cut-through 14B (`MMT.pdf` tr. 33), và cặp **CSMA/CD (Ethernet có dây)** vs **CSMA/CA (Wi-Fi không dây)**.',
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Phân tích từng phát biểu (Đáp án đúng: A, B, C)',
            items: [
              '**A — ĐÚNG:** IP mang định danh đầu cuối (*end-to-end*), còn MAC mang định danh cục bộ từng chặng (*hop-by-hop*); mỗi Router tháo Frame cũ và đóng Frame mới với MAC cổng ra và MAC chặng kế tiếp.',
              '**B — ĐÚNG:** Máy hỏi chưa biết MAC đích nên phải phát `ARP Request` Broadcast toàn LAN; máy có IP khớp đã biết MAC nguồn của máy hỏi nên trả `ARP Reply` Unicast.',
              '**C — ĐÚNG:** Khung Ethernet đặt `Destination MAC` ngay sau `8B Preamble/SOF` (`8 + 6 = 14 bytes`) cho phép Switch Cut-through tra bảng MAC và đẩy khung đi với độ trễ cực thấp (chưa cần chờ FCS).',
              '**D — SAI:** Wi-Fi (802.11) KHÔNG thể nghe đồng thời khi đang phát và gặp bài toán trạm ẩn (*Hidden Terminal*), nên dùng **CSMA/CA (Collision Avoidance)** kèm cơ chế tùy chọn `RTS/CTS` — còn **CSMA/CD** thuộc về **Ethernet có dây (802.3)**.',
            ],
          },
        ],
        pitfalls: [
          'Nhầm **CSMA/CD** (Ethernet 802.3 — phát hiện đụng độ) với **CSMA/CA** (Wi-Fi 802.11 — tránh đụng độ).',
        ],
        relatedTopicId: 'CSC10008-c5-t4',
        sourceTag: 'Đề Demo · Bám sát 25 PDF CSC10008',
      },
    ],
  },
];
