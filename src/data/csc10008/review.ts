import type { Chapter } from '../../types/exam';

export const csc10008ReviewChapters: Chapter[] = [
  {
    id: 'CSC10008-review',
    number: 0,
    title: 'Ôn tập tổng hợp & Ngân hàng Trắc nghiệm',
    topics: [
      {
        id: 'CSC10008-review-t1',
        title:
          'Ôn thi Cấp tốc 15 phút, Ma trận Phạm vi KTHP 80 câu & Bảng tra cứu Toàn môn',
        summary:
          'Ma trận phạm vi KTHP chuẩn hóa 80 câu (Trong phạm vi vs [Ngoài trọng tâm KTHP]), tổng hợp 100% kiến thức cốt lõi từ MMT_OnThi_15Phut.pdf, MMT.pdf, Tong_hop và Ques.pdf: 12 con số vàng, ma trận OSI/TCP-IP, 5 dòng công thức toàn môn, 12 cặp dễ nhầm, 6 dịch vụ tầng Application (TCP vs UDP), Bảng CAM/Switch/Bridge/VLAN/Router, TCP Header 20B & Bắt tay 3 bước, IPv6 & RFC 5952, 8 bẫy phòng thi.',
        keywords: [
          'ôn thi 15 phút',
          'phạm vi đề thi',
          'ma trận kthp 80 câu',
          'trắc nghiệm',
          'bảng port',
          'osi 7 tầng',
          'tcp/ip',
          'pdu',
          'nodal delay',
          'traffic intensity',
          'firewall',
          'proxy',
          'nat',
          'bảng cam',
          'switch bridge vlan',
          'tcp header 20b',
          'ipv6 rfc 5952',
          '6 dịch vụ application',
          'bẫy trắc nghiệm',
          'từ khóa nhận diện',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Ma trận Phạm vi Đề thi KTHP 80 câu (~30 câu 1 chọn + ~50 câu nhiều chọn) & Chiến thuật phòng thi',
            content:
              '**1. Ma trận 2 nhóm Phạm vi KTHP chuẩn hóa (đối chiếu `Ques.pdf` & đề thi thử 80 câu / 90 phút):**\n' +
              '- **✓ Phạm vi thi trong đề 80 câu:**\n' +
              '  + **Thiết bị & Tầng 2–3 trọng tâm:** **Switch**, **Router**, **VLAN (IEEE 802.1Q)**, **Bridge**, **địa chỉ MAC (48-bit)**, **Bảng CAM (`Content Addressable Memory`)** và **Broadcast Domain**.\n' +
              '  + **Tầng Application:** **6 dịch vụ tầng Application** (`MMT.pdf` tr. 12 — TCP vs UDP), **HTTP/1.1, HTTP/2, HTTP/3**, **stateful vs stateless**, **Port** (`0–65535`, 3 dải & bảng port chuẩn), **DNS UDP/TCP (`53`)**, **ICANN**, **phân cấp DNS** (`Root → TLD → Authoritative → Local`, Recursive vs Iterative theo ngữ cảnh), **Web Cache (`If-Modified-Since` → `304 Not Modified`)**, **Cookie** (và liên hệ **An toàn mạng**), **HTTPS** (`TLS/SSL`, 443), **SMTP / POP3 / IMAP**, và **DHCP DORA (`UDP 67/68`)**.\n' +
              '  + **An toàn & Trung gian mạng:** **Proxy – Firewall** (L3/L4 vs L7, Forward/Reverse/Transparent Proxy, phân biệt với NAT).\n' +
              '  + **Tầng Transport:** **TCP bắt tay 3 bước (`SYN → SYN-ACK → ACK`)** & **TCP Header (20 bytes)** (6 cờ `URG/ACK/PSH/RST/SYN/FIN`, `Header Length`, `Seq/Ack`, `rwnd`, `Urgent Pointer`), **Địa chỉ tiến trình (`IP + Port`)**, TCP vs UDP.\n' +
              '  + **Tầng Network & Khái niệm cơ bản:** **IPv6 (đặc điểm, Base Header 40B, rút gọn & mở rộng chuẩn RFC 5952)**, **Subnet / CIDR / VLSM (mật độ `< 10` câu / đề 80 câu)**, IPv4 Header, Phân mảnh, NAT, ICMP, cùng **khái niệm cơ bản** (LAN/MAN/WAN, Intranet/Extranet/Internet, Unicast/Broadcast/Multicast/Anycast, OSI/TCP-IP, PDU, hiệu năng/độ trễ/mất gói tin).\n' +
              '- **× Loại khỏi đề thi thử 80 câu (KHÔNG thi — gắn nhãn `[Ngoài trọng tâm KTHP]` trong gói ôn theo chương để vẫn giữ đủ 100% `MMT.pdf`):**\n' +
              '  + **NIC (card mạng phần cứng)**, **Modem**, **cáp quang / cáp đồng trục / cáp xoắn UTP–STP (media vật lý)**, **chuẩn wireless (Wi-Fi 802.11, Bluetooth)**.\n' +
              '  + **Đồ hình mạng (Bus / Ring / Star / Mesh)**.\n' +
              String.raw`  + **Collision / Collision Domain chi tiết & CSMA/CD ($L_{\min}$, backoff), CSMA/CA (RTS/CTS, Hidden Terminal), ALOHA chi tiết**.` + '\n' +
              '  + **Lập bảng định tuyến / Longest Prefix Matching (LPM) / Gộp tuyến (Route Aggregation)** cùng **Dijkstra, Bellman-Ford, RIP/OSPF/BGP chi tiết, SDN/OpenFlow, cấu trúc bên trong Router** (khớp ghi chú `Ques.pdf`: *"Chương 4: Học slide tiếng Việt, bỏ slide TA; Bỏ Dijkstra, Bellman-Ford; Bỏ SDN, cấu trúc Router"*).\n\n' +
              '**2. Chiến thuật làm bài trắc nghiệm (`MMT_OnThi_15Phut.pdf`, tr. 2):**\n' +
              String.raw`- Quản trị nhịp độ: **80 câu / 90 phút ($\approx 67$ giây/câu)** (đề mẫu tham khảo 57 câu / 40 phút $\approx 42$ giây/câu).` + '\n' +
              '- **Lượt 1:** xử lý ngay các câu lý thuyết chắc chắn (6 dịch vụ Application, Port, HTTP/DNS/SMTP/DHCP, Switch/CAM/Bridge/VLAN, TCP Header/3-way, IPv6, Proxy–Firewall).\n' +
              '- **Lượt 2:** quay lại các câu tính Subnet/VLSM (`< 10` câu), độ trễ, thông lượng, phân mảnh, rút gọn/mở rộng IPv6.\n' +
              '- Đọc thật kỹ các từ phủ định (**"KHÔNG"**, **"ngoại trừ"**, **"sai"**) và tuyệt đối **không bỏ trống** câu nào.',
          },
          {
            type: 'table',
            title: '1. 12 con số vàng & Bảng Port – Giao thức bắt buộc thuộc (MMT_OnThi_15Phut.pdf tr. 1 & Tong_hop Phần 11)',
            headers: ['Hạng mục / Giao thức', 'Giá trị / Port chuẩn', 'Tầng Transport / Ghi chú thi'],
            rows: [
              ['IPv4 / IPv6 / MAC', '`32 bit` / `128 bit` / `48 bit` (6 byte)', 'MAC = 3 byte OUI (IEEE) + 3 byte NIC; Broadcast `FF:FF:FF:FF:FF:FF`'],
              ['Mô hình OSI / TCP-IP', '`7 tầng` / `4 tầng` (hoặc `5 tầng` Kurose–Ross)', 'OSI: Upper 5–7, Lower 1–4; TCP/IP 4 tầng gộp L1+L2 thành Network Access'],
              ['HTTP / HTTPS', 'Port `80` / Port `443`', 'TCP (riêng HTTP/3 chạy QUIC trên **UDP 443**)'],
              ['FTP / SSH / Telnet', '`20–21` / `22` / `23`', 'TCP (FTP: `21` Control, `20` Data trong Active FTP; SSH bảo mật, Telnet văn bản thuần)'],
              ['SMTP / POP3 / IMAP', '`25` (submission `587/465`) / `110` / `143`', 'TCP (SMTP gửi/chuyển tiếp; POP3 tải về; IMAP đồng bộ trên server)'],
              ['DNS', 'Port `53`', '**UDP 53** cho truy vấn thường; **TCP 53** cho Zone Transfer'],
              ['DHCP', 'Server `67` – Client `68`', '**UDP** (DORA: Discover → Offer → Request → ACK)'],
              ['Root DNS Server', '`13` logical root servers', 'Phân cấp: Root → TLD (`.com`, `.vn`) → Authoritative → Local (cache)'],
              ['BitTorrent (P2P)', 'Chunk `256 KB`; top-4 đổi mỗi `10 s`; optimistic unchoke `30 s`', 'Tracker giữ danh sách peer; chọn mảnh `rarest first`; `tit-for-tat`'],
              ['HTTP Non-persistent', '$2 \\cdot \\text{RTT} + L/R$ cho mỗi object', 'Mỗi object 1 kết nối TCP riêng; Persistent HTTP/1.1 giữ kết nối $\\approx 1 \\cdot \\text{RTT}$'],
              ['Nodal Delay & Subnet', '`4` thành phần trễ; $2^m - 2$ host; $2^n$ subnet', '4 trễ: `proc + queue + trans + prop`; trừ Network & Broadcast'],
              ['Circuit vs Packet Switching', 'Link `1 Gb/s`, `100 Mb/s/user`, active `10%`', 'Circuit: tối đa **`10` user**; Packet: **`35` user** (xác suất $>10$ user cùng active $< 0.0004$)'],
            ],
          },
          {
            type: 'table',
            title: '2. Ma trận tổng hợp OSI (7 tầng) – TCP/IP – PDU – Giao thức – Thiết bị (Tong_hop Phần 6 & MMT.pdf)',
            headers: ['OSI', 'TCP/IP (5 / 4 tầng)', 'PDU', 'Chức năng cốt lõi', 'Giao thức / Thiết bị tiêu biểu'],
            rows: [
              ['7. Application', 'Application (5–7)', 'Message / Data', 'Dịch vụ mạng cho ứng dụng người dùng', 'HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, Telnet'],
              ['6. Presentation', 'Application (5–7)', 'Data', 'Định dạng, mã hóa/giải mã, nén dữ liệu', 'SSL/TLS, mã hóa (Encryption), nén (Compression), MIME, mp4/png'],
              ['5. Session', 'Application (5–7)', 'Data', 'Thiết lập, quản lý, đồng bộ, phục hồi phiên', 'Session management, NetBIOS, RPC'],
              ['4. Transport', 'Transport', 'Segment (TCP) / Datagram (UDP)', 'Truyền đầu cuối tiến trình–tiến trình, kiểm soát luồng/lỗi/tắc nghẽn', 'TCP, UDP (địa chỉ Port 16-bit); Firewall L4'],
              ['3. Network', 'Network / Internet', 'Packet (IP Datagram)', 'Địa chỉ logic IP, định tuyến giữa các mạng', 'IPv4, IPv6, ICMP, NAT, RIP, OSPF, EIGRP, BGP — **Router**, Switch L3'],
              ['2. Data Link', 'Data Link / Network Access', 'Frame', 'Truyền giữa 2 nút kề, địa chỉ MAC, phát hiện/sửa lỗi liên kết', 'Ethernet (802.3), Wi-Fi (802.11), ARP, PPP — **Switch**, **Bridge**, NIC'],
              ['1. Physical', 'Physical / Network Access', 'Bit', 'Truyền bit 0/1 dưới dạng tín hiệu điện/quang/vô tuyến', 'Cáp đồng, cáp quang, sóng radio — **Hub**, **Repeater**, **Modem**'],
            ],
          },
          {
            type: 'formula',
            title: '3. Toàn bộ Công thức Trọng tâm trong 5 dòng (MMT_OnThi_15Phut.pdf tr. 1 & Tong_hop Phần 2–3)',
            formula: String.raw`\begin{aligned}
D_{\text{nodal}} &= d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}} = d_{\text{proc}} + d_{\text{queue}} + \frac{L}{R} + \frac{d}{s} \\
\text{Traffic Intensity} &= \frac{L \cdot a}{R}, \qquad \text{Throughput} = \min\!\left(R_s,\, R_c,\, \frac{R}{N}\right) \\
h &= 32 - \text{prefix}, \qquad N_{\text{usable}} = 2^h - 2, \qquad N_{\text{subnet}} = 2^n, \qquad \text{Block} = 2^m \\
T_{\text{non-persistent}} &= 2 \cdot \text{RTT} + \frac{L}{R}, \qquad T_{\text{persistent}} \approx 1 \cdot \text{RTT} + \frac{L}{R}\text{ (subsequent objects)} \\
D_{\text{CS}} &\ge \max\!\left\{\frac{NF}{u_s},\, \frac{F}{d_{\min}}\right\}, \qquad D_{\text{P2P}} \ge \max\!\left\{\frac{F}{u_s},\, \frac{F}{d_{\min}},\, \frac{NF}{u_s + \sum_{i=1}^{N} u_i}\right\}
\end{aligned}`,
            condition: String.raw`Quy chuẩn đơn vị bắt buộc: $L$ tính bằng bit ($1\text{ Byte} = 8\text{ bit}$, $100\text{ KB} = 800\text{ Kbit}$); $R$ tính bằng bit/s; $d$ tính bằng mét; tốc độ lan truyền trên cáp $s \approx 2 \times 10^8\text{ m/s}$ (ký hiệu $c$ hoặc $S$ tùy tài liệu). Với $N = 10$ luồng chia sẻ đường trục $R$, Throughput là $\min(R_s, R_c, R/10)$.`,
          },
          {
            type: 'diagram',
            title: 'Quá trình Đóng gói (Encapsulation) và Phân rã (Decapsulation) qua 5 tầng TCP/IP',
            mermaid: `flowchart LR
    subgraph Send["Bên gửi (Encapsulation - thêm Header)"]
        direction TB
        S5["Tầng 5 Application: Data"] --> S4["Tầng 4 Transport: Ht + Data (Segment)"]
        S4 --> S3["Tầng 3 Network: Hn + Ht + Data (Packet)"]
        S3 --> S2["Tầng 2 Data Link: Hd + Packet + FCS (Frame)"]
        S2 --> S1["Tầng 1 Physical: Chuỗi Bit 0/1"]
    end
    S1 -->|"Môi trường truyền dẫn"| R1
    subgraph Recv["Bên nhận (Decapsulation - tháo Header)"]
        direction TB
        R1["Tầng 1 Physical: Nhận Bit"] --> R2["Tầng 2 Data Link: Kiểm FCS, tháo Hd"]
        R2 --> R3["Tầng 3 Network: Kiểm IP, tháo Hn"]
        R3 --> R4["Tầng 4 Transport: Phân kênh Port, tháo Ht"]
        R4 --> R5["Tầng 5 Application: Data gốc"]
    end`,
          },
          {
            type: 'table',
            title: '4. 12 cặp khái niệm dễ nhầm & Bảng từ khóa phản xạ nhanh (MMT_OnThi_15Phut.pdf tr. 2 & Tong_hop Phần 12, 14)',
            headers: ['Cặp khái niệm dễ nhầm', 'Điểm phân biệt cốt lõi', 'Từ khóa trong câu hỏi → Đáp án ngay'],
            rows: [
              ['Bandwidth vs Throughput', 'Khả năng tối đa lý thuyết / Tốc độ thực tế đạt được (luôn $\\le$ Bandwidth)', '`Bit 0 và 1` → **Physical (L1)**; `Frame, MAC` → **Data Link (L2)**'],
              ['$d_{\\text{trans}}$ vs $d_{\\text{prop}}$', 'Đẩy gói lên đường truyền $L/R$ / Tín hiệu chạy trên dây $d/s$', '`IP, Routing, Packet` → **Network (L3)**; `TCP, UDP, Segment` → **Transport (L4)**'],
              ['Routing vs Forwarding', 'Tính toán/chọn đường đi (toàn cục) / Chuyển gói từ cổng vào ra cổng ra (cục bộ)', '`Mã hóa, nén` → **Presentation (L6)**; `HTTP, DNS, SMTP, FTP` → **Application (L7)**'],
              ['Packet vs Circuit Switching', 'Chia gói, dùng chung, có thể nghẽn / Dành mạch riêng, cần setup, không nghẽn', '`Connection-oriented` → **TCP**; `Connectionless` → **UDP**'],
              ['HTTP vs SMTP', '**Pull** (kéo), mỗi object 1 response / **Push** (đẩy), nhiều object trong multipart', '`Gửi email` → **SMTP (25)**; `Đồng bộ email` → **IMAP (143)**; `Tải email về` → **POP3 (110)**'],
              ['POP3 vs IMAP', 'Tải thư về máy (mặc định xóa trên server) / Giữ & đồng bộ thư trên server', '`Tên miền → IPv4` → **DNS A**; `Mail Server` → **DNS MX**; `IP → tên` → **DNS PTR**'],
              ['Iterative vs Recursive DNS', 'Trả về địa chỉ NS gần nhất (tự hỏi tiếp) / Server tự đi tìm và trả kết quả cuối', '`Tự động cấp IP` → **DHCP**; `Discover–Offer–Request–ACK` → **DORA**'],
              ['A / CNAME / MX / NS / PTR', 'Tên→IPv4 / Alias→tên thật / Domain→Mail server / Domain→NS / IP→tên', '`Không tìm thấy tài nguyên` → **HTTP 404**; `Chưa đổi ở Cache` → **HTTP 304**'],
              ['Hub / Switch / Router', 'L1 phát mọi cổng / L2 chuyển theo MAC / L3 định tuyến theo IP', '`Định tuyến Exterior` → **BGP** (Interior: RIP, OSPF, EIGRP)'],
              ['Public vs Private IP', 'Định tuyến trên Internet / Nội bộ: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`', '`Host bit toàn 0` → **Network Addr**; `Host bit toàn 1` → **Broadcast Addr**'],
              ['Firewall vs Proxy vs NAT', 'Lọc lưu lượng theo quy tắc bảo mật / Trung gian chuyển tiếp & cache / Dịch IP', '`Lọc lưu lượng` → **Firewall**; `Trung gian / cache` → **Proxy**'],
              ['Enter Deep vs Bring Home (CDN)', 'Đặt server sâu trong nhiều access network gần user / Ít cụm lớn tại POP gần', '`Client tự chọn bitrate video` → **DASH**; `Chống nghe lén Web` → **HTTPS (443)**'],
            ],
          },
          {
            type: 'table',
            title: '5. Tra cứu nhanh 6 Dịch vụ Tầng Application: Yêu cầu & TCP vs UDP (`MMT.pdf` tr. 12)',
            headers: ['Dịch vụ tầng Application', 'Giao thức & Port chuẩn', 'TCP / UDP', 'Yêu cầu dịch vụ & Ghi chú KTHP'],
            rows: [
              ['**1. Web**', 'HTTP (`80`), HTTPS (`443` + TLS/SSL)', '**TCP** *(HTTP/3: QUIC/UDP 443)*', 'Không mất dữ liệu; HTTP stateless (Cookie/Session/Token tạo state); HTTP/1.1 persistent, HTTP/2 frame xen kẽ, HTTP/3 QUIC; Cache `If-Modified-Since` → `304`.'],
              ['**2. Email**', 'SMTP (`25/587`), IMAP (`143`), POP3 (`110`)', '**TCP**', 'Không mất dữ liệu; SMTP = **Push** gửi thư (7-bit ASCII), POP3 tải về & mặc định xóa, IMAP giữ & đồng bộ đa thiết bị trên server.'],
              ['**3. Truyền file**', 'FTP (`21` Control, `20` Data)', '**TCP**', 'Không mất dữ liệu; FTP tách kênh điều khiển ngoài băng (*out-of-band*) và có trạng thái (*stateful*).'],
              ['**4. Voice / Video**', 'VoIP, Streaming (RTP/UDP)', '**UDP**', 'Chấp nhận mất gói nhẹ, thông lượng cao, nhạy độ trễ (`< 100 ms` real-time / vài giây livestream).'],
              ['**5. Game online**', 'Game tương tác trực tuyến', '**UDP**', 'Chấp nhận mất gói nhẹ, ưu tiên độ trễ cực thấp (`< 100 ms`), không chờ truyền lại TCP.'],
              ['**6. DNS**', 'DNS (`53`) — điều phối bởi **ICANN**', '**UDP 53** *(TCP 53: Zone Transfer)*', 'Phân cấp: `Root (13 logical) → TLD → Authoritative → Local (cache TTL)`; Recursive (Host→Local) vs Iterative (Local→Root/TLD).'],
            ],
          },
          {
            type: 'table',
            title: '6. Tra cứu nhanh Trọng tâm KTHP: Bảng CAM, Switch (3 chế độ), Bridge, VLAN (802.1Q) & Router (`MMT.pdf` tr. 38–40)',
            headers: ['Thành phần / Thiết bị', 'Tầng OSI & Bảng dữ liệu', 'Cơ chế cốt lõi & Tách Broadcast Domain'],
            rows: [
              ['**Bảng CAM** *(Content Addressable Memory)*', 'Tầng 2 · Ánh xạ **`MAC – Port`** (kèm TTL)', '4 chức năng của Switch: **tự học** (`Src MAC`), **lọc/chuyển tiếp** (`filtering/forwarding` theo `Dest MAC`), **phát tràn** (`flooding` khi chưa biết đích/Broadcast), **chống lặp** (`loop avoidance`).'],
              ['**Switch L2 & 3 chế độ chuyển mạch**', 'Tầng 2 · Full-duplex, Bridge nhiều cổng', '**`Store-and-forward`** (đọc hết, kiểm CRC); **`Cut-through`** (đọc **14B đầu** = 8B Preamble + 6B `Dest MAC` → lý do `Dest MAC` đứng trước `Src MAC`, không kiểm lỗi); **`Fragment-free`** (đọc **64B đầu**). Mặc định chung **1 Broadcast Domain**.'],
              ['**Bridge** (`MMT.pdf` tr. 38–39)', 'Tầng 2 · Bảng `MAC – Port` (tự động/thủ công)', 'Nối **2 nhánh vật lý**; **hủy frame** nếu nguồn & đích cùng nhánh; mở rộng mạng logic nhiều kiểu cáp; **KHÔNG tìm được đường đi tối ưu** khi có nhiều đường.'],
              ['**VLAN (IEEE 802.1Q) & Switch L3**', 'VLAN: L2 (tag 4B `0x8100`) · Switch L3: L3', '**PHÂN TÁCH Broadcast Domain**: VLAN cô lập LAN ảo ngay trên 1 Switch vật lý; **Switch L3** tích hợp định tuyến IP cho mạng doanh nghiệp lớn.'],
              ['**Router**', 'Tầng 3 · Địa chỉ IP (32b/128b)', 'Nối các mạng logic khác nhau, **chặn gói ARP Broadcast** → mỗi cổng Router mở ra **1 Broadcast Domain** độc lập.'],
            ],
          },
          {
            type: 'table',
            title: '7. Tra cứu nhanh TCP Header (Tối thiểu 20 bytes) & Bắt tay 3 bước (`MMT.pdf` tr. 21–22)',
            headers: ['Thành phần TCP', 'Kích thước / Giá trị', 'Chức năng & Điểm bẫy trắc nghiệm'],
            rows: [
              ['`Src Port` / `Dst Port`', '16 bit / 16 bit', 'Định danh tiến trình đầu–cuối (kết hợp IP tạo 4-tuple định danh TCP socket).'],
              ['`Sequence Number` / `Ack Number`', '32 bit / 32 bit', '`Seq` = số thứ tự byte đầu của payload; `Ack` = số thứ tự byte kế tiếp đang mong chờ (**ACK tích lũy**).'],
              ['`Header Length (Data Offset)`', '4 bit (đơn vị **4 bytes**)', 'Giá trị từ `5` ' + String.raw`($5\times 4 = 20\text{ B}$, không Options) đến ` + '`15` ' + String.raw`($60\text{ B}$). VD có 12B Options → ` + '`32B` → giá trị **`8`**.'],
              ['6 cờ điều khiển (`Flags`)', 'Mỗi cờ 1 bit', '**`URG`** (Urgent Pointer hợp lệ), **`ACK`** (Ack hợp lệ), **`PSH`** (đẩy dữ liệu ngay), **`RST`** (reset kết nối), **`SYN`** (thiết lập), **`FIN`** (đóng).'],
              ['`Window Size` / `Checksum` / `Urgent Ptr`', '16 bit / 16 bit / 16 bit', '`Window Size` (`rwnd`) cho **Flow Control**; `Checksum` bảo vệ Pseudo-header + TCP Header + Data; `Urgent Pointer` trỏ dữ liệu khẩn khi `URG=1`.'],
              ['**Bắt tay 3 bước (3-Way Handshake)**', '3 gói (`SYN → SYN-ACK → ACK`)', '(1) Client gửi `SYN=1, Seq=x`; (2) Server trả `SYN=1, ACK=1, Seq=y, Ack=x+1`; (3) Client gửi `ACK=1, Seq=x+1, Ack=y+1` (gói ACK rỗng tốn `0` Seq). Đóng đầy đủ 2 chiều là **4 bước `FIN/ACK`**.'],
            ],
          },
          {
            type: 'table',
            title: '8. Tra cứu nhanh IPv6 — Base Header 40B, Đặc điểm, Địa chỉ Đặc biệt & Rút gọn RFC 5952 (`IPaddress.pdf` & `MMT.pdf` tr. 7)',
            headers: ['Hạng mục IPv6', 'Thông số / Quy tắc chuẩn', 'Ghi chú bẫy KTHP'],
            rows: [
              ['3 phiên bản IP & Độ dài IPv6', '`IPv4`, `IPv5 (RFC 1819)`, `IPv6`; IPv6 = **128 bit (16 B)**', 'Viết **8 nhóm × 16 bit** thập lục phân cách bằng `:`; 64-bit Network Prefix + 64-bit Interface ID.'],
              ['**Base Header cố định 40 bytes**', '`Version (4b)`, `Traffic Class (8b)`, `Flow Label (20b)`, `Payload Length (16b)`, `Next Header (8b)`, `Hop Limit (8b)`, `Src/Dst (128b × 2)`', String.raw`Tổng $= 320\text{ bits} = \mathbf{40\text{ B}}$. ` + '`Payload Length` KHÔNG tính 40B Base Header; `Hop Limit` thay `TTL`; `Next Header` thay `Protocol`.'],
              ['5 Đặc điểm vượt trội vs IPv4', '**Bỏ Header Checksum**, **Không phân mảnh tại Router**, **Bỏ Broadcast** (dùng Multicast/Anycast), tích hợp **IPsec**, hỗ trợ **SLAAC**', 'Chỉ phân mảnh ở **nguồn** (Path MTU Discovery, Router gửi `ICMPv6 Packet Too Big`); chuyển đổi qua IPv4 bằng **Tunneling**.'],
              ['**Quy tắc Rút gọn RFC 5952**', '(1) Bỏ `0` đứng đầu mỗi nhóm (giữ ít nhất `1` chữ số `0`, cấm bỏ `0` cuối); (2) Dùng `::` thay chuỗi `0000` dài nhất **tối đa 1 lần**', 'Bằng độ dài → rút **chuỗi bên trái**; RFC 5952 **KHÔNG thay 1 nhóm `0000` đơn lẻ bằng `::`**. Mở rộng ngược: chèn đúng $8 - k$ nhóm `0000`.'],
              ['**6 Địa chỉ IPv6 đặc biệt**', '`::1` (Loopback), `::` (Unspecified), `fe80::/10` (Link-Local), `ff00::/8` (Multicast), `2000::/3` (Global Unicast), `fc00::/7` (Unique Local)', 'Nhớ ngay: IPv6 **KHÔNG còn Broadcast**; `fe80::/10` chỉ chạy cục bộ trên 1 liên kết (không qua Router).'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] 8 Bẫy Trắc nghiệm Kinh điển (quét sạch trong 2 phút cuối giờ!)',
              content:
                '[Gợi ý tư duy] Từ tổng kết trực tiếp của `MMT_OnThi_15Phut.pdf` (tr. 2), 8 bẫy khiến sinh viên mất điểm oan nhất là:\n' +
                '1. **Quên đổi Byte sang bit:** $1\\text{ Byte} = 8\\text{ bit}$; $100\\text{ KB} = 800\\text{ Kbit}$; tốc độ $R$ luôn tính theo **bit/s**.\n' +
                '2. **Nhầm tên độ trễ:** "Trễ do tốc độ truyền / băng thông link" là **Transmission Delay ($L/R$)**, KHÔNG phải Propagation Delay ($d/s$).\n' +
                '3. **Ảo tưởng về TCP:** TCP bảo đảm truyền tin cậy, đúng thứ tự, flow + congestion control, nhưng **KHÔNG bảo đảm timing (độ trễ tối đa) hay băng thông tối thiểu**; còn UDP không bảo đảm gói đến đích.\n' +
                '4. **HTTP có trạng thái?** SAI! **HTTP thuần là stateless**; chỉ **Cookie / Session / Token** mới tạo trạng thái cho ứng dụng web.\n' +
                '5. **Đảo chiều Push/Pull:** **SMTP là Push** (đẩy thư đi), **HTTP là Pull** (kéo tài nguyên về) — không bao giờ đảo ngược.\n' +
                '6. **DNS chỉ dùng UDP?** Bẫy! Truy vấn thường dùng **UDP 53**, nhưng **Zone Transfer** (và gói tin lớn) dùng **TCP 53**.\n' +
                '7. **Đảo cổng & thứ tự DHCP:** Thứ tự bắt buộc là **Discover → Offer → Request → ACK**; **Server nghe UDP 67**, **Client nghe UDP 68**.\n' +
                '8. **IP đặc biệt khi chia Subnet:** Network Address và Broadcast Address **không gán cho host**; Class D (`224–239`) là **Multicast**; `127.0.0.0/8` là **Loopback** (không thuộc Class A `1–126`).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] 3 Câu thần chú ghi nhớ tức thì trong phòng thi',
              content:
                '[Gợi ý tư duy]\n' +
                '- **7 tầng OSI từ 7 xuống 1:** *"All People Seem To Need Data Processing"* (Application → Presentation → Session → Transport → Network → Data Link → Physical).\n' +
                '- **DHCP:** **D-O-R-A** (Discover – Offer – Request – ACK). Nhớ số cổng tăng dần theo chiều Server→Client: **67 (Server) → 68 (Client)**.\n' +
                '- **DNS Records:** **A** (Address IPv4), **AAAA** (IPv6 dài gấp 4 lần), **NS** (Name Server), **CNAME** (Canonical NAME – bí danh), **MX** (Mail eXchange), **PTR** (PoinTeR – trỏ ngược IP→tên).',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: '5 Chuỗi quy trình giao thức bắt buộc thuộc lòng (MMT_OnThi_15Phut.pdf tr. 2)',
              items: [
                '**DHCP:** `Discover` $\\to$ `Offer` $\\to$ `Request` $\\to$ `ACK` (`NAK` = từ chối). Gia hạn: `Renew` (`Request` $\\to$ `ACK/NAK`); trả IP: `Release`. Các trường trọng yếu: `yiaddr` (IP cấp cho client), `giaddr` (địa chỉ relay agent), `chaddr` (MAC client).',
                '**DNS:** `Local DNS` $\\to$ `Root` (chỉ tới TLD) $\\to$ `TLD` (chỉ tới Authoritative) $\\to$ `Authoritative` (trả IP). Lưu cache theo trường `TTL`.',
                '**HTTP:** Mở kết nối TCP (`1 RTT`) $\\to$ gửi HTTP Request $\\to$ nhận HTTP Response $\\to$ đóng (non-persistent) hoặc giữ kết nối (persistent).',
                '**SMTP:** `HELO` $\\to$ `MAIL FROM` $\\to$ `RCPT TO` $\\to$ `DATA` $\\to$ nội dung kết thúc bằng dòng chứa dấu chấm `CRLF.CRLF` (`"."`) $\\to$ `QUIT`.',
                '**Socket API:** UDP: `socket` $\\to$ `bind` $\\to$ `recvfrom`/`sendto`. TCP Server: `socket` $\\to$ `bind` $\\to$ `listen` $\\to$ `accept` $\\to$ `recv`/`send` $\\to$ `close`. TCP Client: `socket` $\\to$ `connect` $\\to$ `send`/`recv` $\\to$ `close`.',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Câu hỏi nêu từ khóa mô tả chức năng (mã hóa/nén, định tuyến, đóng khung MAC, lọc gói, trung gian cache) và hỏi tầng OSI hoặc thành phần mạng.',
              method: 'Ánh xạ 1-1 ngay theo Bảng 19 từ khóa (Phần 14 `Tong_hop`): Mã hóa/nén $\\to$ L6; IP/Routing $\\to$ L3; MAC/Frame $\\to$ L2; Lọc bảo mật $\\to$ Firewall; Trung gian/Cache $\\to$ Proxy; Dịch IP $\\to$ NAT.',
            },
            {
              signal: 'Câu hỏi có cụm "KHÔNG ĐÚNG", "ngoại trừ", "sai" kèm phát biểu về TCP/UDP, HTTP, DNS, DHCP.',
              method: 'Quét ngay danh sách 8 bẫy kinh điển: TCP không đảm bảo timing/bandwidth tối thiểu; HTTP là stateless; DNS có cả TCP 53; DHCP Server là 67 còn Client là 68.',
            },
            {
              signal: 'Câu hỏi nhắc tới công cụ dòng lệnh mạng (`dig`, `nslookup`, `ping`, `traceroute`).',
              method: 'Phân loại nhanh theo `Tong_hop` Phần 5.4: `dig` & `nslookup` $\\to$ tra cứu DNS; `ping` $\\to$ kiểm tra kết nối (ICMP Echo); `traceroute` $\\to$ theo dõi từng chặng router (TTL + ICMP Time Exceeded).',
            },
            {
              signal: 'Câu hỏi đề cập Firewall hoạt động ở tầng nào hoặc phân biệt Transparent Proxy với Proxy thường.',
              method: 'Theo `Tong_hop` Phần 9: Firewall lọc gói truyền thống xét **Layer 3/4**, Application Firewall xét **Layer 7**; **Transparent Proxy** không yêu cầu người dùng tự cấu hình Proxy trên máy, lưu lượng được hạ tầng mạng tự chuyển hướng qua Proxy.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-review-ex1',
            title: 'Phân biệt 4 nguồn trễ Nodal Delay & Bẫy "trễ do tốc độ truyền"',
            difficulty: 'basic',
            problem:
              'Theo mô hình độ trễ nút mạng ($d_{\\text{nodal}}$), thời gian cần thiết để một router đẩy toàn bộ các bit của một gói tin kích thước $L$ lên đường truyền có tốc độ $R$ được gọi là gì?',
            mcqOptions: [
              { label: 'A', text: 'Propagation Delay (Trễ lan truyền), tính bằng $d/s$.', isCorrect: false },
              { label: 'B', text: 'Transmission Delay (Trễ truyền dẫn / phát gói), tính bằng $L/R$.', isCorrect: true },
              { label: 'C', text: 'Queuing Delay (Trễ hàng đợi), phụ thuộc cường độ lưu lượng $La/R$.', isCorrect: false },
              { label: 'D', text: 'Processing Delay (Trễ xử lý), dùng để kiểm tra lỗi bit và tra bảng chuyển tiếp.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đọc cụm từ khóa: "đẩy toàn bộ các bit của gói tin ($L$) lên đường truyền tốc độ $R$".',
              'Nhớ Bẫy số 2 trong `MMT_OnThi_15Phut.pdf`: trễ gắn với **tốc độ truyền $R$** là Transmission Delay ($L/R$), còn trễ gắn với **khoảng cách $d$** và vận tốc tín hiệu $s$ mới là Propagation Delay ($d/s$).',
              'Loại C (chờ trong bộ đệm) và D (router kiểm tra header/lỗi bit).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** $d_{\\text{trans}} = L/R$ là thời gian đẩy toàn bộ $L$ bit của gói tin lên đường truyền có tốc độ truyền $R$ (bit/s).',
                  '**A sai:** Propagation Delay ($d_{\\text{prop}} = d/s$) là thời gian một bit tín hiệu vật lý di chuyển từ đầu dây này tới đầu dây kia qua khoảng cách $d$ với vận tốc lan truyền $s \\approx 2 \\times 10^8\\text{ m/s}$.',
                  '**C, D sai:** Queuing Delay là thời gian gói chờ trong bộ đệm khi đường ra bận; Processing Delay là thời gian router kiểm tra lỗi header và xác định cổng ra.',
                ],
              },
            ],
            pitfalls: [
              'Rất nhiều thí sinh thấy chữ "lan truyền" nên nhầm sang $L/R$. Hãy nhớ mẹo: **T**ransmission = **T**ốc độ $R$ ($L/R$); **P**ropagation = **P**hạm vi khoảng cách $d$ ($d/s$).',
            ],
          },
          {
            id: 'csc10008-review-ex2',
            title: 'Cường độ lưu lượng (Traffic Intensity) & Hiện tượng mất gói tin',
            difficulty: 'basic',
            problem:
              'Xét một router có tốc độ truyền ra $R$ (bit/s), các gói tin có kích thước $L$ (bit) đến hàng đợi với tốc độ trung bình $a$ (gói/giây). Khi cường độ lưu lượng $\\dfrac{L \\cdot a}{R} > 1$, hiện tượng nào sau đây xảy ra?',
            mcqOptions: [
              { label: 'A', text: 'Độ trễ hàng đợi tiến về $0$ vì đường truyền còn dư băng thông.', isCorrect: false },
              { label: 'B', text: 'Độ trễ hàng đợi ổn định ở một hằng số nhỏ, không bao giờ mất gói.', isCorrect: false },
              { label: 'C', text: 'Tốc độ bit đến vượt tốc độ phát, hàng đợi tăng không giới hạn dẫn đến trễ tiến ra vô cùng và xảy ra mất gói (packet loss) khi bộ đệm đầy.', isCorrect: true },
              { label: 'D', text: 'Chỉ làm tăng Propagation Delay mà không ảnh hưởng tới Queuing Delay.', isCorrect: false },
            ],
            thinkingSteps: [
              'Nhận diện công thức cường độ lưu lượng: $\\text{Traffic Intensity} = \\dfrac{L \\cdot a}{R}$ (tốc độ bit đến chia cho tốc độ bit đi ra).',
              'Khi tử số $L \\cdot a > R$, lượng dữ liệu đổ vào hàng đợi lớn hơn lượng router kịp phát đi.',
              'Kết nối ngay với Câu 2 trong `MMT_OnThi_15Phut.pdf` tr. 2 và ghi chú *"Thi có mất gói tin"* trong `exercise.pdf`: hàng đợi đầy dẫn tới **trễ vô hạn và mất gói (packet loss)**.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  '**C đúng:** Vì $L \\cdot a$ là tốc độ đến trung bình (bit/s) và $R$ là tốc độ phục vụ (bit/s), khi $La/R > 1$, số gói tích tụ trong buffer tăng liên tục; với bộ đệm hữu hạn ở thực tế, các gói đến sau khi buffer đầy sẽ bị router hủy bỏ (**Packet Loss**).',
                  '**A, B sai:** Trễ hàng đợi chỉ nhỏ khi $La/R \\approx 0$ và vẫn tăng nhanh khi $La/R \\to 1^-$.',
                  '**D sai:** Propagation Delay chỉ phụ thuộc khoảng cách và môi trường vật lý, không phụ thuộc lưu lượng.',
                ],
              },
            ],
            pitfalls: [
              'Đừng tưởng chỉ cần $La/R = 1$ là mạng chạy êm: khi $La/R \\to 1^-$, trễ hàng đợi trung bình đã tăng vọt rất lớn; thiết kế mạng thực tế luôn giữ $La/R$ thấp hơn 1 đáng kể.',
            ],
          },
          {
            id: 'csc10008-review-ex3',
            title: 'Đơn vị dữ liệu (PDU) theo thứ tự đóng gói từ trên xuống dưới',
            difficulty: 'basic',
            problem:
              'Trong quá trình đóng gói dữ liệu (Encapsulation) theo mô hình TCP/IP 5 tầng, tên gọi chính xác của đơn vị dữ liệu (PDU) lần lượt tại các tầng **Application → Transport → Network → Data Link → Physical** là gì?',
            mcqOptions: [
              { label: 'A', text: 'Message → Segment → Packet → Frame → Bit.', isCorrect: true },
              { label: 'B', text: 'Message → Packet → Segment → Frame → Bit.', isCorrect: false },
              { label: 'C', text: 'Data → Frame → Packet → Segment → Bit.', isCorrect: false },
              { label: 'D', text: 'Segment → Message → Frame → Packet → Bit.', isCorrect: false },
            ],
            thinkingSteps: [
              'Dò từ trên xuống (5 → 1): ứng dụng tạo **Message** (Data), Transport cắt thành **Segment** (TCP) / Datagram (UDP).',
              'Tầng Network bọc IP thành **Packet** (Datagram), Data Link đóng khung thành **Frame**, Physical truyền thành **Bit**.',
              'Loại ngay B (đảo Packet và Segment), C và D (sai thứ tự tầng).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: A',
                items: [
                  '**A đúng:** Khớp 100% với `MMT_OnThi_15Phut.pdf` tr. 1 (*"Đóng gói: message → segment → packet → frame → bit"*) và `Tong_hop` Phần 6.3.',
                  '**B, C, D sai:** Đảo vị trí giữa Segment (L4), Packet (L3) và Frame (L2).',
                ],
              },
            ],
            pitfalls: [
              'Câu trắc nghiệm đôi khi hỏi ngược từ dưới lên (Physical → Application) hoặc chỉ hỏi 3 tầng giữa (Transport / Network / Data Link). Hãy đọc kỹ chiều câu hỏi trước khi chọn.',
            ],
          },
          {
            id: 'csc10008-review-ex4',
            title: 'Tổ hợp Port & Giao thức tầng Transport (HTTP, SMTP, DNS, DHCP)',
            difficulty: 'basic',
            problem:
              'Phát biểu nào sau đây là **CHÍNH XÁC** về cổng mặc định (well-known port) và giao thức tầng Transport của các giao thức ứng dụng phổ biến?',
            mcqOptions: [
              { label: 'A', text: 'HTTP dùng UDP 80; SMTP dùng UDP 25; DHCP Server dùng TCP 67.', isCorrect: false },
              { label: 'B', text: 'DNS chỉ sử dụng duy nhất UDP 53 cho mọi hoạt động, kể cả Zone Transfer.', isCorrect: false },
              { label: 'C', text: 'DHCP Server lắng nghe ở UDP 68 còn DHCP Client lắng nghe ở UDP 67.', isCorrect: false },
              { label: 'D', text: 'HTTP dùng TCP 80; SMTP dùng TCP 25; DNS dùng UDP 53 cho truy vấn thường và TCP 53 cho Zone Transfer; DHCP dùng UDP 67 (Server) và UDP 68 (Client).', isCorrect: true },
            ],
            thinkingSteps: [
              'Kiểm tra nhanh bằng danh sách 8 bẫy từ `MMT_OnThi_15Phut.pdf`:',
              '- A sai vì HTTP và SMTP chạy trên TCP (cần tin cậy), DHCP chạy trên UDP.',
              '- B sai vì DNS dùng cả **TCP 53** cho Zone Transfer (và phản hồi lớn).',
              '- C sai vì đảo ngược cổng DHCP: **Server là 67, Client là 68**.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: D',
                items: [
                  '**D đúng:** Khớp toàn bộ bảng Port ở `MMT_OnThi_15Phut.pdf` tr. 1–2 và `Tong_hop` Phần 11.',
                  'Ghi nhớ thêm các port phụ hay đi kèm: **FTP** (`21` Control, `20` Active Data, TCP), **SSH** (`22`, TCP), **Telnet** (`23`, TCP), **POP3** (`110`, TCP), **IMAP** (`143`, TCP), **HTTPS** (`443`, TCP với HTTP/1.1–2 hoặc UDP/QUIC với HTTP/3).',
                ],
              },
            ],
            pitfalls: [
              'Bẫy kinh điển nhất là câu "DNS chỉ dùng UDP" và đảo ngược DHCP `67/68`. Hãy nhớ mẹo: **Server có trước (67), Client đến sau (68)**.',
            ],
          },
          {
            id: 'csc10008-review-ex5',
            title: 'Phân biệt HTTP vs SMTP & Bản chất Stateless của HTTP',
            difficulty: 'basic',
            problem:
              'Nhận định nào sau đây mô tả **ĐÚNG** sự khác biệt giữa giao thức HTTP và giao thức SMTP?',
            mcqOptions: [
              { label: 'A', text: 'HTTP là giao thức Push (đẩy), còn SMTP là giao thức Pull (kéo).', isCorrect: false },
              { label: 'B', text: 'HTTP tự thân là giao thức stateful (lưu trạng thái người dùng trên server mà không cần Cookie).', isCorrect: false },
              { label: 'C', text: 'HTTP là giao thức Pull và stateless (dùng Cookie để duy trì trạng thái); SMTP là giao thức Push dùng 7-bit ASCII và có thể đóng gói nhiều đối tượng trong thông điệp multipart.', isCorrect: true },
              { label: 'D', text: 'Cả HTTP và SMTP đều dùng UDP để giảm độ trễ thiết lập kết nối.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra hai từ khóa đối lập trong `MMT_OnThi_15Phut.pdf`: **HTTP = Pull** (trình duyệt chủ động kéo trang web về), **SMTP = Push** (bên gửi chủ động đẩy thư sang mail server).',
              'Kiểm tra trạng thái: HTTP thuần là **stateless**; Cookie (4 thành phần) mới tạo trạng thái.',
              'Loại A (đảo Pull/Push), B (sai stateless), D (cả hai đều dùng TCP).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  '**C đúng:** HTTP kéo từng đối tượng theo từng response (Pull, stateless, port TCP 80), trong khi SMTP đẩy thông điệp (Push, port TCP 25, yêu cầu mã hóa 7-bit ASCII, nhiều tệp đính kèm đặt trong một thông điệp MIME multipart, kết thúc bằng `CRLF.CRLF`).',
                  '**A, B, D sai:** Đảo khái niệm Push/Pull, nhầm stateless thành stateful, và nhầm TCP thành UDP.',
                ],
              },
            ],
            pitfalls: [
              'Chú ý: trình duyệt gửi dữ liệu form bằng `HTTP POST` vẫn thuộc kiến trúc HTTP Pull tổng thể khi so với SMTP trong câu hỏi kinh điển của Kurose–Ross và `MMT_OnThi_15Phut.pdf`!',
            ],
          },
          {
            id: 'csc10008-review-ex6',
            title: 'Bản ghi DNS phân giải ngược IP sang tên miền (PTR Record)',
            difficulty: 'basic',
            problem:
              'Khi hệ thống cần thực hiện **phân giải ngược (Reverse DNS Lookup)** từ một địa chỉ IPv4 sang tên miền tương ứng (thường dùng vùng `in-addr.arpa`), loại bản ghi DNS (Resource Record) nào được sử dụng?',
            mcqOptions: [
              { label: 'A', text: 'Bản ghi `A` (Address Record).', isCorrect: false },
              { label: 'B', text: 'Bản ghi `CNAME` (Canonical Name Record).', isCorrect: false },
              { label: 'C', text: 'Bản ghi `MX` (Mail Exchange Record).', isCorrect: false },
              { label: 'D', text: 'Bản ghi `PTR` (Pointer Record).', isCorrect: true },
            ],
            thinkingSteps: [
              'Đọc cụm "phân giải ngược IP $\\to$ tên miền" và miền đặc trưng `in-addr.arpa`.',
              'Đối chiếu nhanh 6 bản ghi DNS trong `Tong_hop` Phần 5.3 và `MMT_OnThi_15Phut.pdf` Câu 7 tr. 2:',
              '- `A`: Tên miền $\\to$ IPv4; `AAAA`: Tên miền $\\to$ IPv6; `CNAME`: Bí danh $\\to$ tên thật; `MX`: Domain $\\to$ Mail Server; `NS`: Domain $\\to$ Name Server; **`PTR`: IP $\\to$ tên miền**.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: D',
                items: [
                  '**D đúng:** `PTR` (Pointer) ánh xạ ngược địa chỉ IP về tên miền trong vùng đặc biệt `in-addr.arpa` (ví dụ IP `192.0.2.1` tra cứu `1.2.0.192.in-addr.arpa`).',
                  '**A sai:** `A` phân giải xuôi Tên miền $\\to$ IPv4.',
                  '**B sai:** `CNAME` tạo tên bí danh (alias) trỏ tới tên miền chính thức (canonical name).',
                  '**C sai:** `MX` xác định Mail Server cho tên miền.',
                ],
              },
            ],
            pitfalls: [
              'Nhiều bạn nhầm `A` và `PTR` khi đọc lướt. Nhớ: `A` = **A**ddress (hỏi lấy IP); `PTR` = **P**oin**T**e**R** (trỏ ngược từ IP về tên).',
            ],
          },
          {
            id: 'csc10008-review-ex7',
            title: 'Chiến lược CDN "Enter Deep" vs "Bring Home" & BitTorrent P2P',
            difficulty: 'medium',
            problem:
              'Trong mạng phân phối nội dung (CDN) và chia sẻ P2P BitTorrent (`MMT_OnThi_15Phut.pdf`), phát biểu nào sau đây là **ĐÚNG**?',
            mcqOptions: [
              { label: 'A', text: 'Chiến lược CDN "Enter Deep" đặt rất ít cụm server cỡ lớn tại các điểm POP gần mạng lõi để dễ bảo trì.', isCorrect: false },
              { label: 'B', text: 'Chiến lược CDN "Enter Deep" triển khai server sâu vào trong nhiều mạng truy cập (access networks) gần người dùng cuối để giảm độ trễ và tăng thông lượng.', isCorrect: true },
              { label: 'C', text: 'Trong BitTorrent, mỗi chunk chuẩn có kích thước 256 MB và peer luôn ưu tiên tải mảnh phổ biến nhất trước.', isCorrect: false },
              { label: 'D', text: 'DASH yêu cầu server áp đặt cứng một tốc độ bit duy nhất cho mọi client bất kể băng thông hiện tại.', isCorrect: false },
            ],
            thinkingSteps: [
              'Phân biệt cặp **Enter Deep** vs **Bring Home** (Câu 10 & Bảng 10 cặp dễ nhầm trong `MMT_OnThi_15Phut.pdf` tr. 2):',
              '- **Enter Deep** (đi sâu vào): đặt server phân tán sâu trong nhiều *access networks* (gần người dùng nhất, ví dụ Akamai).',
              '- **Bring Home** (đưa về nhà): đặt ít cụm server lớn hơn tại các điểm IXP/POP gần các mạng truy cập (ví dụ Limelight).',
              'Kiểm tra bẫy C (BitTorrent dùng chunk **256 KB**, không phải 256 MB, và chọn mảnh **rarest first** — hiếm nhất trước) và D (DASH cho phép **client tự chọn** chất lượng/bitrate từng chunk theo băng thông đo được).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** "Enter Deep" đưa cụm máy chủ CDN vào sâu trong hàng nghìn access networks để giảm số chặng và độ trễ tới người dùng cuối.',
                  '**A sai:** Đó là mô tả của chiến lược **Bring Home**.',
                  '**C sai:** BitTorrent chia tệp thành các chunk **`256 KB`** (không phải MB), chọn mảnh hiếm nhất (**rarest first**), đánh giá top-4 peer mỗi **10 s** (`tit-for-tat`) và mở khóa ngẫu nhiên (`optimistic unchoke`) mỗi **30 s**.',
                  '**D sai:** **DASH** (Dynamic Adaptive Streaming over HTTP) để **client** tự chọn mức chất lượng/máy chủ tải chunk dựa trên băng thông khả dụng.',
                ],
              },
            ],
            pitfalls: [
              'Cẩn thận đơn vị `256 KB` (không phải `256 MB` hay `256 B`) và nhớ cặp `10 s` (top-4 tit-for-tat) – `30 s` (optimistic unchoke).',
            ],
          },
          {
            id: 'csc10008-review-ex8',
            title: 'Phân biệt Firewall, Proxy Server (Transparent Proxy) và NAT (Trọng tâm Ques.pdf)',
            difficulty: 'medium',
            problem:
              'Theo tài liệu ôn tập (`Tong_hop` Phần 9 & trọng tâm `Ques.pdf`: *"Firewall, Proxy (1 câu)"*), phát biểu nào sau đây là **CHÍNH XÁC** nhất?',
            mcqOptions: [
              { label: 'A', text: 'Firewall có chức năng chính là dịch địa chỉ Private IP sang Public IP để các máy LAN ra Internet.', isCorrect: false },
              { label: 'B', text: 'Transparent Proxy bắt buộc người dùng phải tự cấu hình địa chỉ IP và port Proxy thủ công trên từng trình duyệt.', isCorrect: false },
              { label: 'C', text: 'Firewall chỉ hoạt động duy nhất ở Tầng 2 (Data Link) dựa trên địa chỉ MAC.', isCorrect: false },
              { label: 'D', text: 'Firewall lọc/kiểm soát lưu lượng theo quy tắc bảo mật (lọc gói ở L3/L4 hoặc Application Firewall ở L7); Proxy đóng vai trò trung gian chuyển tiếp/cache (Transparent Proxy không cần cấu hình trực tiếp trên máy người dùng); NAT chuyển đổi địa chỉ IP giữa các miền.', isCorrect: true },
            ],
            thinkingSteps: [
              'Tách rõ 3 vai trò theo bảng Phần 9.3 (`Tong_hop` tr. 10):',
              '- **Firewall** = Lọc & kiểm soát truy cập theo luật bảo mật (Packet filter L3/L4; Application Firewall L7).',
              '- **Proxy** = Máy chủ trung gian chuyển tiếp yêu cầu, có thể lưu cache & che giấu IP Client; **Transparent Proxy** được mạng tự chuyển hướng, user không cần cấu hình.',
              '- **NAT** = Chuyển đổi địa chỉ IP (Private $\\leftrightarrow$ Public).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: D',
                items: [
                  '**D đúng:** Phản ánh chính xác toàn bộ Phần 9.1, 9.2 và 9.3 của `Tong_hop_ly_thuyet_on_thi_Mang_may_tinh_CSC10008.pdf`.',
                  '**A sai:** Dịch Private IP $\\leftrightarrow$ Public IP là chức năng của **NAT**.',
                  '**B sai:** Ngược nghĩa hoàn toàn — điểm đặc trưng của **Transparent Proxy** là người dùng **không cần** cấu hình Proxy trên thiết bị.',
                  '**C sai:** Packet-filtering Firewall làm việc ở **Layer 3/4** (IP/Port/Flags), còn Application Firewall làm việc ở **Layer 7**.',
                ],
              },
            ],
            pitfalls: [
              'Trong đề thi trắc nghiệm dễ đánh tráo chức năng giữa Proxy (che IP client, lưu cache, chuyển tiếp yêu cầu) với NAT (chuyển đổi IP Private/Public) và Firewall (chặn/cho phép theo rule bảo mật).',
            ],
          },
        ],
        quickChecklist: [
          'Nắm rõ Ma trận 2 nhóm phạm vi KTHP 80 câu (~30 câu 1 chọn + ~50 câu nhiều chọn; Subnet < 10 câu; loại bỏ NIC, Modem, cáp quang/media, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến/Dijkstra/Bellman-Ford/SDN/cấu trúc Router).',
          'Thuộc lòng 6 dịch vụ tầng Application (`MMT.pdf` tr. 12: TCP vs UDP), 12 con số vàng & bảng Port chuẩn (HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53 UDP/TCP, DHCP 67/68 UDP, POP3 110, IMAP 143).',
          'Ánh xạ tức thì 7 tầng OSI ↔ 5/4 tầng TCP/IP ↔ PDU ↔ Thiết bị trọng tâm (Switch + Bảng CAM + 3 chế độ, Bridge, VLAN 802.1Q, Switch L3, Router).',
          'Thuộc đầy đủ TCP Header 20 bytes (6 cờ, Header Length đơn vị 4B, rwnd, Urgent Pointer) & Bắt tay 3 bước, cùng IPv6 Base Header 40B, đặc điểm (IPsec, SLAAC, bỏ Checksum/Broadcast/Router fragmentation) và quy tắc rút gọn/mở rộng RFC 5952.',
          'Viết lại không cần nhìn 5 dòng công thức: Nodal Delay, Traffic Intensity, Throughput, Subnet, HTTP RTT và P2P vs CS.',
          'Phân biệt sắc nét 12 cặp khái niệm dễ nhầm (đặc biệt Bandwidth/Throughput, Transmission/Propagation, Routing/Forwarding, Firewall/Proxy/NAT).',
          'Thuộc 8 bẫy trắc nghiệm kinh điển để kiểm tra chéo các câu "KHÔNG/ngoại trừ/sai".',
          'Nhận diện nhanh 4 công cụ mạng (`dig`, `nslookup`, `ping`, `traceroute`) và 5 chuỗi giao thức (DHCP DORA, DNS phân cấp, HTTP, SMTP, Socket TCP/UDP).',
        ],
        flashcards: [
          {
            id: 'csc10008-review-fc1',
            question: 'Nêu nhanh 2 nhóm Phạm vi của đề thi KTHP 80 câu (~30 câu 1 chọn + ~50 câu nhiều chọn)?',
            answer:
              '**✓ Có thi:** Switch, Router, VLAN, Bridge, MAC, bảng CAM; tầng Application (6 dịch vụ, HTTP/1.1–2–3, stateless/stateful, Port, DNS UDP/TCP, ICANN, phân cấp DNS, Web cache `If-Modified-Since`, Cookie, HTTPS, SMTP/POP3/IMAP); Proxy–Firewall; TCP bắt tay 3 bước & header 20B; IPv6 (đặc điểm, RFC 5952); Subnet (`< 10` câu) & khái niệm cơ bản. **× Không thi (`[Ngoài trọng tâm KTHP]`):** NIC, Modem, cáp quang/media, wireless, đồ hình mạng, Collision/CSMA chi tiết và lập bảng định tuyến/Dijkstra/Bellman-Ford/SDN/cấu trúc Router.',
            tag: 'Phạm vi KTHP',
          },
          {
            id: 'csc10008-review-fc2',
            question: 'Nêu nhanh Port & Giao thức Transport của: FTP, SSH, Telnet, SMTP, DNS, DHCP, HTTP, POP3, IMAP, HTTPS.',
            answer: 'FTP `20–21` (TCP) · SSH `22` (TCP) · Telnet `23` (TCP) · SMTP `25` (TCP) · DNS `53` (**UDP** query / **TCP** zone transfer) · DHCP `67` server / `68` client (**UDP**) · HTTP `80` (TCP) · POP3 `110` (TCP) · IMAP `143` (TCP) · HTTPS `443` (TCP; HTTP/3 dùng QUIC/UDP).',
            tag: 'Bảng Port',
          },
          {
            id: 'csc10008-review-fc3',
            question: '4 thành phần của Nodal Delay là gì? Công thức của $d_{\\text{trans}}$ và $d_{\\text{prop}}$?',
            answer: '$d_{\\text{nodal}} = d_{\\text{proc}} + d_{\\text{queue}} + d_{\\text{trans}} + d_{\\text{prop}}$, trong đó $d_{\\text{trans}} = L/R$ (đẩy gói lên link) và $d_{\\text{prop}} = d/s$ (lan truyền tín hiệu trên dây, $s \\approx 2 \\times 10^8\\text{ m/s}$).',
            tag: 'Hiệu năng',
          },
          {
            id: 'csc10008-review-fc4',
            question: 'Điều gì xảy ra khi cường độ lưu lượng (Traffic Intensity) $L \\cdot a / R > 1$?',
            answer: 'Tốc độ bit đến vượt tốc độ phát ra $\\implies$ hàng đợi tăng không giới hạn, độ trễ hàng đợi tiến ra vô cùng và **xảy ra mất gói (packet loss)** khi bộ đệm tràn.',
            tag: 'Hiệu năng',
          },
          {
            id: 'csc10008-review-fc5',
            question: 'Đọc câu thần chú nhớ 7 tầng OSI từ 7 xuống 1 và PDU tương ứng từ Transport xuống Physical.',
            answer: '*"All People Seem To Need Data Processing"* (Application → Presentation → Session → Transport → Network → Data Link → Physical). PDU: **Segment** (L4) → **Packet** (L3) → **Frame** (L2) → **Bit** (L1).',
            tag: 'OSI / PDU',
          },
          {
            id: 'csc10008-review-fc6',
            question: 'Phân biệt Firewall, Proxy (và Transparent Proxy) với NAT trong 1 câu mỗi loại?',
            answer: '**Firewall:** lọc & kiểm soát lưu lượng theo quy tắc bảo mật (L3/L4 hoặc L7). **Proxy:** trung gian chuyển tiếp yêu cầu & có thể lưu cache (**Transparent Proxy** không cần user tự cấu hình trên máy). **NAT:** chuyển đổi địa chỉ IP giữa các miền (Private $\\leftrightarrow$ Public).',
            tag: 'Ques.pdf Trọng tâm',
          },
          {
            id: 'csc10008-review-fc7',
            question: 'Bài toán kinh điển so sánh Circuit Switching vs Packet Switching (1 Gb/s, 100 Mb/s/user, active 10%) cho kết quả bao nhiêu user?',
            answer: '**Circuit Switching:** tối đa $1000/100 = 10$ user (dành băng thông cố định). **Packet Switching:** hỗ trợ tới **$35$ user** với xác suất nghẽn ($>10$ user cùng active) nhỏ hơn $0.0004$.',
            tag: 'Chuyển mạch',
          },
          {
            id: 'csc10008-review-fc8',
            question: 'Các con số phải nhớ về BitTorrent và phân biệt 2 chiến lược CDN?',
            answer: 'BitTorrent: chunk **`256 KB`**, chọn mảnh **`rarest first`**, `tit-for-tat` đổi top-4 mỗi **`10 s`**, `optimistic unchoke` mỗi **`30 s`**. CDN: **Enter Deep** (đặt sâu trong nhiều access network gần user) vs **Bring Home** (ít cụm lớn ở POP gần).',
            tag: 'P2P / CDN',
          },
          {
            id: 'csc10008-review-fc9',
            question: '4 công cụ dòng lệnh mạng (`dig`, `nslookup`, `ping`, `traceroute`) dùng để làm gì?',
            answer: '`dig` và `nslookup`: truy vấn/phân tích bản ghi **DNS**. `ping`: kiểm tra kết nối tới host bằng **ICMP Echo Request/Reply**. `traceroute`: theo dõi đường đi qua từng router (dựa vào `TTL` và ICMP Time Exceeded).',
            tag: 'Công cụ mạng',
          },
          {
            id: 'csc10008-review-fc10',
            question: '3 yếu tố cơ bản cấu thành một giao thức mạng (Protocol) theo `Tong_hop` Phần 1.4 là gì?',
            answer: '**Syntax** (cấu trúc và định dạng thông điệp), **Semantics** (ý nghĩa của thông điệp) và **Timing** (thời điểm và thứ tự trao đổi thông điệp).',
            tag: 'Tổng quan',
          },
          {
            id: 'csc10008-review-fc10b',
            question: 'Liệt kê 6 dịch vụ tầng Application (`MMT.pdf` tr. 12) và phân loại dịch vụ nào dùng TCP, dịch vụ nào dùng UDP?',
            answer: '**3 dịch vụ dùng TCP:** Web (`HTTP/HTTPS`; riêng HTTP/3 dùng QUIC/UDP), Email (`SMTP/IMAP/POP3`), Truyền file (`FTP`). **3 dịch vụ dùng UDP:** Voice/Video (`VoIP, Streaming`), Game online, `DNS` (truy vấn thường UDP 53; Zone Transfer dùng TCP 53).',
            tag: '6 dịch vụ App',
          },
          {
            id: 'csc10008-review-fc10c',
            question: 'Nêu vai trò Bảng CAM, 3 chế độ chuyển mạch của Switch và đặc điểm của Bridge (`MMT.pdf` tr. 38–39)?',
            answer: '**Bảng CAM** lưu ánh xạ `MAC – Port` (tự học, lọc/chuyển tiếp, phát tràn, chống lặp). **3 chế độ Switch:** `Store-and-forward` (đọc hết, kiểm CRC), `Cut-through` (đọc 14B đầu → lý do `Dest MAC` đứng trước `Src MAC`, không kiểm lỗi), `Fragment-free` (64B đầu). **Bridge:** nối 2 nhánh vật lý, hủy frame cùng nhánh, không tìm được đường tối ưu.',
            tag: 'Switch & Bridge',
          },
          {
            id: 'csc10008-review-fc10d',
            question: 'Tóm tắt IPv6 Base Header 40B, 5 đặc điểm cốt lõi và quy tắc rút gọn RFC 5952?',
            answer:
              '**40B cố định** (`Version 4b, Traffic Class 8b, Flow Label 20b, Payload Len 16b, Next Header 8b, Hop Limit 8b, Src/Dst 128b`). **5 đặc điểm:** bỏ Checksum, không phân mảnh tại Router, bỏ Broadcast (dùng Multicast/Anycast), tích hợp **IPsec**, hỗ trợ **SLAAC**. **RFC 5952:** bỏ `0` đầu (cấm bỏ `0` cuối), dùng `::` tối đa 1 lần cho chuỗi `0000` dài nhất ' +
              String.raw`$\ge 2$ nhóm (bằng nhau chọn bên trái).`,
            tag: 'IPv6 RFC 5952',
          },
        ],
      },
      {
        id: 'CSC10008-review-t2',
        title:
          'Ngân hàng Trắc nghiệm Lý thuyết — Tổng quan, Tầng Ứng dụng & Tầng Giao vận',
        summary:
          'Hệ thống lý thuyết cô đọng và câu hỏi trắc nghiệm bám sát MMT.pdf (Chuyên đề 01, 03, 04, 05), Tong_hop và Ques.pdf (Ch.1–Ch.3): phân loại mạng, FDMA/TDMA, Topology, HTTP GET/Cache/Cookies, SMTP/POP3/IMAP, DNS đệ quy vs tuần tự theo ngữ cảnh, DHCP DORA, địa chỉ tiến trình, RDT 1.0–3.0, GBN/SR và TCP/UDP.',
        keywords: [
          'lan man wan',
          'unicast multicast anycast',
          'fdma tdma',
          'topology',
          'http get',
          'cookie an toàn mạng',
          'smtp pop3 imap',
          'dns recursive iterative',
          'dhcp dora',
          'địa chỉ tiến trình',
          'socket',
          'rdt',
          'go-back-n',
          'selective repeat',
          'tcp flags',
          'udp',
        ],
        coreTheory: [
          {
            type: 'table',
            title: '1. Tổng quan Mạng, Chuyển mạch, FDMA/TDMA & Topology (MMT.pdf tr. 4–6)',
            headers: ['Nhóm kiến thức', 'Phân loại chi tiết', 'Đặc trưng cốt lõi hay ra trắc nghiệm'],
            rows: [
              ['Địa hình mạng', 'LAN / MAN / WAN', 'LAN (phòng/công ty: tốc độ cao, chi phí thấp, ít lỗi) → MAN (quận/TP) → WAN (quốc gia/quốc tế: thấp, đắt, nhiều lỗi)'],
              ['Phạm vi & Truyền dẫn', 'Intranet / Extranet / Internet; Có dây / Không dây', '**Extranet** = mạng nội bộ cho phép truy cập từ bên ngoài **qua xác thực**; Không dây có 2 chế độ: Infrastructure và Ad-hoc'],
              ['4 kiểu truyền', 'Unicast · Broadcast · Multicast · Anycast', '1-1 (Unicast) · 1-tất cả (Broadcast) · 1-nhóm (Multicast) · **1-một nút gần/bất kỳ trong nhóm (Anycast)**'],
              ['Chuyển mạch', 'Circuit Switching (Lớp Vật lý) vs Packet Switching (Lớp Mạng)', 'Circuit dùng **FDMA / TDMA** (mạng PSTN); Packet dùng **Mạch ảo (VC) / Datagram** (Internet)'],
              ['FDMA vs TDMA', 'Chia tần số cố định vs Chia khe thời gian', 'FDMA: đơn giản, trễ thấp, dùng trong analog **AMPS**; TDMA: tận dụng phổ tốt hơn, cần đồng bộ thời gian, dùng trong số **GSM**'],
              ['Đồ hình (Topology) `[Ngoài trọng tâm KTHP]`', 'Bus · Ring · Star · Mesh', '**Bus** (rẻ, đứt cáp chính sập nhiều máy) · **Ring** (1 máy hỏng ảnh hưởng cả vòng) · **Star** (dễ mở rộng, hỏng tâm sập hết) · **Mesh** (dự phòng/chịu lỗi cao nhất, tốn cáp nhất)'],
            ],
          },
          {
            type: 'table',
            title: '2. Trọng tâm Tầng Ứng dụng theo Ques.pdf Ch.2 & MMT.pdf tr. 11–18',
            headers: ['Giao thức / Chủ đề', 'Cơ chế & Thông số chuẩn', 'Điểm dễ bị hỏi lắt léo trong đề'],
            rows: [
              ['Process & Địa chỉ tiến trình', 'Địa chỉ tiến trình = **IP + Port (16-bit)**', '3 dải Port: `0–1023` (chuẩn/Well-known), `1024–49151` (đăng ký/Registered), `49152–65535` (linh động/Dynamic)'],
              ['Client–Server vs P2P', 'Server luôn bật + IP tĩnh; Peer vừa Client vừa Server + IP động', 'P2P tự mở rộng tốt (BitTorrent, Skype) nhưng khó quản lý & bảo mật tập trung kém hơn Client–Server'],
              ['HTTP Methods & Codes', '`GET, POST, HEAD, PUT, PATCH, DELETE, OPTIONS`; `1xx–5xx`', '`GET` gửi tham số trên URL; `POST` gửi trong body; `HEAD` chỉ lấy header; `PUT` thay thế toàn bộ; `PATCH` cập nhật một phần; `304 Not Modified` (Cache), `401` Unauthorized vs `403` Forbidden'],
              ['Cookie & An toàn mạng', '4 phần: `Set-Cookie` (response), `Cookie` (request), file trình duyệt, DB server', 'Biến HTTP stateless thành có phiên (đăng nhập, giỏ hàng) nhưng tiềm ẩn rủi ro **theo dõi quyền riêng tư (tracking)** và **đánh cắp phiên (session hijacking)** nếu không mã hóa/bảo vệ (`HTTPS`, `HttpOnly`, `Secure`)'],
              ['Email (SMTP / POP3 / IMAP)', '3 thành phần: User Agent, Mail Server (Mailbox + Message Queue), SMTP', '**SMTP** (TCP 25, Push, 7-bit ASCII): gửi Client→Server và Server→Server. **POP3** (110): tải toàn bộ về máy & mặc định xóa trên server. **IMAP** (143): giữ & đồng bộ thư trên server cho nhiều thiết bị'],
              ['DNS (Phân cấp & Truy vấn)', 'UDP 53 (query) / TCP 53 (Zone Transfer); Primary NS & Secondary NS', 'Bản ghi: **SOA** (quản lý Zone), `A`, `AAAA`, `NS`, `CNAME`, `MX`, `PTR`. **Recursive** (server đi tìm đến kết quả cuối) vs **Iterative** (server chỉ trả về NS gần nhất)'],
              ['DHCP (Tiền thân: BOOTP)', 'RFC 2131; UDP Server `67`, Client `68`; cấp IP, Mask, Gateway, DNS, Lease Time', '4 bước **DORA**: `DISCOVER` (Broadcast) → `OFFER` → `REQUEST` (Broadcast) → `ACK`; kèm `RENEW` (gia hạn) & `RELEASE` (trả IP)'],
            ],
          },
          {
            type: 'diagram',
            title: 'Chu trình 4 gói tin DHCP (DORA) & Cổng UDP 67/68',
            mermaid: `sequenceDiagram
    autonumber
    participant Client as DHCP Client (UDP 68)
    participant Server as DHCP Server (UDP 67)
    Client->>Server: 1. DHCP DISCOVER (Broadcast 255.255.255.255)
    Server->>Client: 2. DHCP OFFER (yiaddr + Mask + Gateway + DNS + Lease)
    Client->>Server: 3. DHCP REQUEST (Broadcast chọn IP đã đề xuất)
    Server->>Client: 4. DHCP ACK (Xác nhận cấp phát chính thức)`,
          },
          {
            type: 'table',
            title: '3. Tầng Giao vận: Chuỗi tiến hóa RDT (1.0 → 3.0), Pipelining & TCP vs UDP (MMT.pdf tr. 18–23)',
            headers: ['Cơ chế / Giao thức', 'Giả định kênh / Đặc điểm', 'Giải pháp kỹ thuật cốt lõi'],
            rows: [
              ['RDT 1.0', 'Kênh lý tưởng (không lỗi bit, không mất gói)', 'Gửi và nhận thẳng, không cần kiểm tra lỗi hay ACK'],
              ['RDT 2.0', 'Có lỗi bit (chưa lỗi ACK/NAK)', 'Thêm **Checksum** + phản hồi **ACK/NAK** (nhược: nếu ACK/NAK bị lỗi sẽ gây gói trùng lặp)'],
              ['RDT 2.1', 'Có lỗi bit cả gói dữ liệu lẫn ACK/NAK', 'Thêm **Sequence Number (0 hoặc 1)** để bên nhận phát hiện và loại gói trùng lặp'],
              ['RDT 2.2', 'Có lỗi bit, **bỏ hoàn toàn NAK**', 'Chỉ dùng **ACK kèm số thứ tự** gói gần nhất nhận đúng (Duplicate ACK thay cho NAK)'],
              ['RDT 3.0', 'Có **cả lỗi bit lẫn mất gói** (Alternating-Bit)', 'Bổ sung bộ đếm thời gian **Timeout** ở bên gửi để gửi lại khi mất gói/mất ACK (hiệu suất thấp vì Stop-and-Wait)'],
              ['Pipelining: GBN vs SR', 'Gửi nhiều gói đồng thời theo Window size', '**Go-Back-N:** dùng ACK tích lũy, mất 1 gói phải gửi lại toàn bộ từ gói mất. **Selective Repeat:** ACK riêng từng gói, chỉ gửi lại đúng gói bị mất'],
              ['TCP (Stream Socket)', 'Hướng kết nối, tin cậy, full-duplex, theo dòng byte, MSS', 'Header tối thiểu `20 B`; 6 cờ cơ bản **`URG, ACK, PSH, RST, SYN, FIN`**; 3-way handshake; Flow control (`rwnd` / Window size); Congestion control (Slow Start, Congestion Avoidance)'],
              ['UDP (Datagram Socket)', 'Không kết nối, nỗ lực tối đa (best-effort), không thứ tự', 'Header gọn **`8 B`** (`Src Port, Dst Port, Length, Checksum`); dùng cho **DNS, DHCP, SNMP, TFTP, VoIP, Streaming, Game**'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đánh đúng trọng tâm Ques.pdf Ch.2: Ngữ cảnh chọn DNS Recursive vs Iterative',
              content:
                '[Gợi ý tư duy] Khi đề cho một **ngữ cảnh thực tế** truy vấn tên miền (ví dụ máy người dùng truy cập `www.hcmus.edu.vn`), cần tách làm **2 chặng** rõ ràng:\n' +
                '1. **Host (Client) $\\leftrightarrow$ Local DNS Server (ISP/trường):** thường là **Truy vấn đệ quy (Recursive Query)** — máy người dùng giao trọn trách nhiệm cho Local DNS tự đi hỏi và trả về IP cuối cùng.\n' +
                '2. **Local DNS Server $\\leftrightarrow$ Root $\\to$ TLD (`.vn`/`.edu.vn`) $\\to$ Authoritative DNS:** thường là **Truy vấn lặp/tuần tự (Iterative Query)** — Root không tự đi hỏi giùm (tránh quá tải 13 Root server toàn cầu!) mà chỉ trả địa chỉ TLD; TLD chỉ trả địa chỉ Authoritative; Authoritative trả IP cuối cùng cho Local DNS (rồi Local DNS lưu cache theo TTL và trả về Host).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hai điểm hiệu đính kỹ thuật khi ôn từ tài liệu MMT.pdf (Chuyên đề 05)',
              content:
                '[Gợi ý tư duy] Khi đối chiếu `MMT.pdf` với chuẩn RFC/Kurose–Ross, chú ý 2 chi tiết tinh tế để không bị sập bẫy câu khó:\n' +
                '- **TCP Checksum:** `MMT.pdf` tr. 21 ghi ngắn gọn là "kiểm tra tính toàn vẹn phần header TCP", nhưng chuẩn RFC 793 tính Checksum trên **Pseudo-header IP + TCP Header + toàn bộ dữ liệu (payload)** (khác với IPv4 Checksum chỉ kiểm tra IP Header!).\n' +
                '- **Đóng kết nối TCP:** `MMT.pdf` tr. 22 tóm tắt là "bắt tay 2 bước", nhưng vì TCP là **full-duplex**, đóng đầy đủ hai chiều gồm **4 bước (4-way termination)**: `FIN` $\\to$ `ACK` (đóng chiều 1) và `FIN` $\\to$ `ACK` (đóng chiều 2).',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Phân kênh (Demultiplexing): Tại sao TCP cần bộ 4-tuple còn UDP chỉ cần bộ 2-tuple?',
              items: [
                '**UDP Socket** được định danh bởi bộ **2-tuple** `(Dest IP, Dest Port)`: hai gói UDP từ hai client khác nhau gửi đến cùng một `Dest IP` và `Dest Port` trên server sẽ đi vào **cùng một socket**.',
                '**TCP Socket** được định danh bởi bộ **4-tuple** `(Src IP, Src Port, Dest IP, Dest Port)`: server tạo một connection socket riêng (qua lệnh `accept()`) cho mỗi kết nối client (hoặc mỗi tab trình duyệt mở trên client có `Src Port` riêng như ví dụ 2 tab Google trong `MMT.pdf` tr. 19).',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề hỏi địa chỉ xác định một tiến trình mạng hoặc phân loại một số Port cụ thể (ví dụ 80, 3306, 55123).',
              method: 'Địa chỉ tiến trình = `(IP, Port)`. Đối chiếu 3 dải: `0–1023` (Well-known/chuẩn), `1024–49151` (Registered), `49152–65535` (Dynamic/Ephemeral).',
            },
            {
              signal: 'Đề cho sơ đồ chuỗi gói tin DNS (Root chỉ TLD, TLD chỉ Authoritative) và hỏi kiểu truy vấn.',
              method: 'Nếu server trung gian tự hỏi tiếp giúp bên gọi $\\to$ **Recursive**; nếu server chỉ trả về địa chỉ Name Server tiếp theo để bên gọi tự hỏi $\\to$ **Iterative**.',
            },
            {
              signal: 'Đề hỏi loại lỗi kênh truyền và yêu cầu chọn phiên bản RDT thấp nhất xử lý được.',
              method: 'Không lỗi $\\to$ `1.0`; Lỗi bit gói data $\\to$ `2.0`; Lỗi bit cả ACK/NAK $\\to$ `2.1`; Bỏ NAK dùng Duplicate ACK $\\to$ `2.2`; Có mất gói (cần Timer) $\\to$ `3.0`.',
            },
            {
              signal: 'Đề hỏi giao thức ứng dụng nào dùng UDP thay vì TCP (đặc biệt những tên ít gặp hơn HTTP/FTP).',
              method: 'Ghi nhớ danh sách UDP chuẩn từ `MMT.pdf` tr. 23 & `MMT_OnThi_15Phut.pdf`: **DNS (query), DHCP, SNMP, TFTP, VoIP, Video Streaming, Game online, HTTP/3 (QUIC)**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-review-ex9',
            title: '[Ngoài trọng tâm KTHP] Chuyển mạch mạch (FDMA/TDMA) vs Chuyển mạch gói & Đồ hình mạng',
            difficulty: 'basic',
            problem:
              'Theo bảng so sánh phương thức truyền dữ liệu và đồ hình mạng (`MMT.pdf` tr. 5–6), phát biểu nào sau đây là **CHÍNH XÁC**?',
            mcqOptions: [
              { label: 'A', text: 'Chuyển mạch mạch hoạt động ở lớp Mạng và chia sẻ băng thông linh hoạt giữa nhiều kết nối.', isCorrect: false },
              { label: 'B', text: 'FDMA chia thời gian thành các khe riêng (dùng trong GSM), còn TDMA chia phổ tần số (dùng trong AMPS).', isCorrect: false },
              { label: 'C', text: 'Chuyển mạch mạch dành riêng tài nguyên cho kết nối (sử dụng FDMA/TDMA), còn đồ hình Mesh có khả năng dự phòng và chịu lỗi cao nhất nhưng tốn kém chi phí cáp nhất.', isCorrect: true },
              { label: 'D', text: 'Trong đồ hình Star, nếu một trạm đầu cuối bất kỳ bị hỏng thì toàn bộ mạng sẽ ngừng hoạt động.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra A: đảo ngược — Chuyển mạch mạch dành riêng tài nguyên (lớp Vật lý), Chuyển mạch gói mới chia sẻ tài nguyên (lớp Mạng).',
              'Kiểm tra B: đảo ngược tên chữ cái — **F**DMA là **F**requency (tần số, AMPS), **T**DMA là **T**ime (thời gian, GSM).',
              'Kiểm tra D: trong Star, hỏng **nút trung tâm** mới làm sập cả mạng, hỏng 1 máy con không ảnh hưởng phần còn lại.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  '**C đúng:** Circuit Switching dành riêng mạch (FDMA/TDMA); Mesh kết nối nhiều đường dự phòng nên độ tin cậy cao nhất nhưng đắt đỏ nhất (`MMT.pdf` tr. 5–6).',
                  '**A sai:** Circuit Switching không chia sẻ tài nguyên linh hoạt; đó là ưu điểm của Packet Switching.',
                  '**B sai:** Đảo ngược định nghĩa FDMA (Frequency, AMPS) và TDMA (Time, GSM).',
                  '**D sai:** Ở Star, hỏng 1 máy trạm không ảnh hưởng mạng; chỉ hỏng thiết bị trung tâm mới gây ngừng toàn mạng (còn Ring mới dễ bị ảnh hưởng khi 1 máy hỏng).',
                ],
              },
            ],
            pitfalls: [
              'Nhớ cặp viết tắt: **F**DMA = **F**requency (tần số) — analog AMPS; **T**DMA = **T**ime (khe thời gian) — số GSM.',
            ],
          },
          {
            id: 'csc10008-review-ex10',
            title: 'Địa chỉ tiến trình & Phân loại 3 dải Port (Trọng tâm Ques.pdf Ch.3)',
            difficulty: 'basic',
            problem:
              'Để xác định duy nhất một tiến trình mạng đang chạy trên một host Internet, cần cặp thông tin nào và dải cổng `0 – 1023` được gọi là gì?',
            mcqOptions: [
              { label: 'A', text: 'Địa chỉ MAC + Địa chỉ IP; dải `0 – 1023` là Port linh động.', isCorrect: false },
              { label: 'B', text: 'Địa chỉ IP + Số hiệu cổng (Port); dải `0 – 1023` là Port chuẩn (Well-known Ports) dành cho các dịch vụ phổ biến.', isCorrect: true },
              { label: 'C', text: 'Chỉ cần địa chỉ IP; dải `0 – 1023` là Port đăng ký riêng cho người dùng.', isCorrect: false },
              { label: 'D', text: 'Tên miền + Địa chỉ MAC; dải `0 – 1023` chỉ dành riêng cho giao thức UDP.', isCorrect: false },
            ],
            thinkingSteps: [
              'Địa chỉ IP mới xác định đến đúng **máy chủ (host)**; để đến đúng **tiến trình (process)** trong máy đó phải có thêm **Port**.',
              'Nhớ 3 dải Port trong `MMT.pdf` tr. 11: `0–1023` (Port chuẩn / Well-known), `1024–49151` (Port cố định đăng ký trước / Registered), `49152–65535` (Port linh động / Dynamic).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** Một tiến trình trên Internet được định danh bởi `(IP Address, Port Number)`. Dải `0–1023` là các cổng chuẩn (HTTP 80, HTTPS 443, SMTP 25, DNS 53, SSH 22...).',
                  '**A, C, D sai:** Thiếu Port hoặc nhầm MAC với định danh tiến trình; sai tên dải cổng `0–1023`.',
                ],
              },
            ],
            pitfalls: [
              'Nhiều sinh viên nhầm ranh giới dải Registered (`1024–49151`) và Dynamic (`49152–65535`, tức từ $3 \\times 2^{14}$ đến $2^{16}-1$).',
            ],
          },
          {
            id: 'csc10008-review-ex11',
            title: 'HTTP GET, Conditional GET & Web Cache (Trọng tâm Ques.pdf Ch.2)',
            difficulty: 'medium',
            problem:
              'Một Web Cache (Proxy) đang lưu bản sao của đối tượng `/logo.png` và gửi yêu cầu **Conditional `GET`** kèm tiêu đề `If-Modified-Since` tới Origin Server. Nếu đối tượng trên Origin Server **chưa hề thay đổi** kể từ thời điểm đó, Origin Server sẽ phản hồi như thế nào?',
            mcqOptions: [
              { label: 'A', text: 'Trả về mã `200 OK` kèm toàn bộ nội dung file `/logo.png` mới nhất.', isCorrect: false },
              { label: 'B', text: 'Trả về mã `404 Not Found` để báo Cache xóa đối tượng cũ.', isCorrect: false },
              { label: 'C', text: 'Trả về mã `304 Not Modified` với phần thân (entity body) rỗng để tiết kiệm băng thông.', isCorrect: true },
              { label: 'D', text: 'Trả về mã `301 Moved Permanently` kèm URL mới của Web Cache.', isCorrect: false },
            ],
            thinkingSteps: [
              'Xác định mục tiêu của Conditional GET (`If-Modified-Since`): kiểm tra xem bản lưu ở Cache còn tươi mới không mà **không phải truyền lại dữ liệu nặng** nếu chưa đổi.',
              'Đối chiếu `MMT_OnThi_15Phut.pdf` tr. 1 & `MMT.pdf` tr. 14: đối tượng chưa đổi $\\implies$ `304 Not Modified` (không kèm body).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  '**C đúng:** Origin Server gửi phản hồi ngắn `HTTP/1.1 304 Not Modified` không chứa nội dung đối tượng; Cache lập tức trả bản đang lưu cho trình duyệt, giảm cả thời gian phản hồi lẫn lưu lượng mạng.',
                  '**A sai:** `200 OK` kèm đầy đủ đối tượng chỉ gửi khi đối tượng **đã bị sửa đổi** sau mốc `If-Modified-Since`.',
                  '**B, D sai:** `404` là không tìm thấy tài nguyên; `301` là chuyển hướng vĩnh viễn.',
                ],
              },
            ],
            pitfalls: [
              'Nhớ phân biệt thêm phương thức `GET` (lấy tài nguyên, tham số gắn trên URL) với `HEAD` (chỉ lấy Header, không lấy Body) và `POST` (gửi dữ liệu trong Body).',
            ],
          },
          {
            id: 'csc10008-review-ex12',
            title: 'Hệ thống Email: Phân biệt vai trò SMTP, POP3 và IMAP (Ques.pdf Ch.2)',
            difficulty: 'basic',
            problem:
              'Một sinh viên muốn đọc và quản lý cùng một hộp thư điện tử trên cả laptop, điện thoại và máy tính bảng sao cho trạng thái thư (đã đọc, thư mục, thư đã gửi) luôn được **đồng bộ trên Mail Server**. Sinh viên đó cần dùng giao thức nào để **gửi thư** và giao thức nào để **đồng bộ đọc thư**?',
            mcqOptions: [
              { label: 'A', text: 'Gửi thư: `SMTP` (port 25); Đồng bộ đọc thư: `IMAP` (port 143).', isCorrect: true },
              { label: 'B', text: 'Gửi thư: `POP3` (port 110); Đồng bộ đọc thư: `SMTP` (port 25).', isCorrect: false },
              { label: 'C', text: 'Gửi thư: `SMTP` (port 25); Đồng bộ đọc thư: `POP3` (port 110).', isCorrect: false },
              { label: 'D', text: 'Gửi thư: `IMAP` (port 143); Đồng bộ đọc thư: `HTTP` (port 80).', isCorrect: false },
            ],
            thinkingSteps: [
              'Tách 2 hành động: **Gửi thư** luôn là `SMTP` (port 25; submission 587/465) — loại ngay B và D.',
              'So sánh **POP3** vs **IMAP** (`MMT.pdf` tr. 15–16 & `Tong_hop` Phần 7.6): POP3 tải toàn bộ về máy cục bộ (mặc định xóa trên server, không đồng bộ nhiều thiết bị); **IMAP** giữ và quản lý thư mục ngay trên server $\\implies$ đồng bộ đa thiết bị.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: A',
                items: [
                  '**A đúng:** `SMTP` đảm nhận gửi và chuyển tiếp thư (User Agent → Mail Server gửi → Mail Server nhận), còn `IMAP` (TCP 143) lưu và đồng bộ thư trên Mail Server cho nhiều thiết bị.',
                  '**C sai:** `POP3` (TCP 110) hướng tới tải thư về một thiết bị cá nhân, không hỗ trợ đồng bộ thư mục đa thiết bị như IMAP.',
                  '**B, D sai:** Gán sai vai trò gửi/nhận của SMTP, POP3 và IMAP.',
                ],
              },
            ],
            pitfalls: [
              'Lưu ý bẫy hay gặp: **SMTP KHÔNG được dùng để User Agent của người nhận kéo thư từ hộp thư (Mailbox) về đọc** — chiều đọc thư dùng POP3, IMAP hoặc HTTP (Webmail).',
            ],
          },
          {
            id: 'csc10008-review-ex13',
            title: 'Ngữ cảnh Truy vấn DNS: Đệ quy (Recursive) vs Tuần tự/Lặp (Iterative) (Ques.pdf Ch.2)',
            difficulty: 'medium',
            problem:
              'Máy tính người dùng truy vấn địa chỉ IP của `www.fit.hcmus.edu.vn`. Máy người dùng gửi yêu cầu đến Local DNS Server của trường và chờ nhận kết quả IP cuối cùng. Local DNS Server lần lượt hỏi Root DNS (được chỉ sang `.vn`), rồi hỏi TLD `.vn` (được chỉ sang Authoritative DNS của `hcmus.edu.vn`), rồi hỏi Authoritative DNS để lấy IP. Kiểu truy vấn ở hai giai đoạn này lần lượt là gì?',
            mcqOptions: [
              { label: 'A', text: 'Giai đoạn 1 (Host → Local DNS): Iterative; Giai đoạn 2 (Local DNS → Root/TLD/Auth): Recursive.', isCorrect: false },
              { label: 'B', text: 'Giai đoạn 1 (Host → Local DNS): Recursive; Giai đoạn 2 (Local DNS → Root/TLD/Auth): Iterative.', isCorrect: true },
              { label: 'C', text: 'Cả hai giai đoạn đều bắt buộc là Recursive để Root DNS tự truy vấn hộ mọi client trên Internet.', isCorrect: false },
              { label: 'D', text: 'Cả hai giai đoạn đều dùng TCP 53 dưới dạng Zone Transfer.', isCorrect: false },
            ],
            thinkingSteps: [
              'Xét Giai đoạn 1: Host chỉ gửi 1 yêu cầu cho Local DNS và **chờ nhận kết quả IP cuối cùng** $\\implies$ **Recursive Query**.',
              'Xét Giai đoạn 2: Root và TLD không tự đi hỏi thay mà **chỉ trả về địa chỉ Name Server gần nhất** để Local DNS tự đi hỏi tiếp $\\implies$ **Iterative Query**.',
              'Kiểm tra lý do thực tế: nếu để Root làm Recursive thì 13 logical root servers sẽ sập vì quá tải toàn cầu!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** Đây là mô hình phân giải DNS chuẩn trong thực tế Internet (kết hợp Recursive ở chặng biên và Iterative ở hệ thống phân cấp trên).',
                  '**A sai:** Đảo ngược hai kiểu truy vấn.',
                  '**C sai:** Root DNS chỉ hỗ trợ Iterative nhằm tránh gánh nặng lưu lượng toàn cầu.',
                  '**D sai:** Truy vấn phân giải tên miền thông thường dùng **UDP 53**; TCP 53 dùng cho đồng bộ cơ sở dữ liệu vùng (Zone Transfer) giữa Primary NS và Secondary NS.',
                ],
              },
            ],
            pitfalls: [
              'Đọc kỹ xem câu hỏi hỏi **chặng nào** (Host→Local DNS hay Local DNS→Root/TLD) hoặc mô tả xem server được hỏi **tự đi tìm kết quả cuối** (Recursive) hay **chỉ chỉ dẫn sang server khác** (Iterative).',
            ],
          },
          {
            id: 'csc10008-review-ex14',
            title: 'Quy trình 4 gói tin DHCP (DORA) & Thông tin cấp phát (Ques.pdf Ch.2)',
            difficulty: 'basic',
            problem:
              'Khi một máy tính mới kết nối vào mạng LAN và chưa có địa chỉ IP, thứ tự đúng của 4 thông điệp trong quy trình DHCP (tiền thân là BOOTP) là gì?',
            mcqOptions: [
              { label: 'A', text: 'DHCP Offer → DHCP Discover → DHCP Request → DHCP ACK.', isCorrect: false },
              { label: 'B', text: 'DHCP Request → DHCP Offer → DHCP Discover → DHCP ACK.', isCorrect: false },
              { label: 'C', text: 'DHCP Discover → DHCP Request → DHCP Offer → DHCP ACK.', isCorrect: false },
              { label: 'D', text: 'DHCP Discover → DHCP Offer → DHCP Request → DHCP ACK.', isCorrect: true },
            ],
            thinkingSteps: [
              'Áp dụng ngay từ khóa **DORA** (`MMT_OnThi_15Phut.pdf` & `Tong_hop` Phần 4.2):',
              '- **D**iscover (Client broadcast tìm server) → **O**ffer (Server đề nghị IP) → **R**equest (Client broadcast chọn IP) → **A**CK (Server xác nhận cấp phát).',
              'Kiểm tra nhanh Bẫy số 7: luôn là **Discover trước, Offer sau**!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: D',
                items: [
                  '**D đúng:** Đúng quy trình **DORA**: Discover (Client→Server, Broadcast) → Offer (Server→Client) → Request (Client→Server, Broadcast) → ACK (Server→Client).',
                  'Ngoài địa chỉ IP, DHCP còn cấp: **Subnet Mask, Default Gateway, DNS Server và Lease Time** (thời hạn thuê). Các gói mở rộng gồm `DHCP RENEW` (gia hạn), `DHCP RELEASE` (trả lại IP) và `DHCP NAK` (từ chối).',
                  '**A, B, C sai:** Sai thứ tự trao đổi DORA.',
                ],
              },
            ],
            pitfalls: [
              'Đề hay hỏi thêm vì sao gói **DHCP REQUEST** vẫn phải gửi **Broadcast** dù Client đã nhận được Offer từ Server: vì có thể có **nhiều DHCP Server** cùng gửi Offer, gửi Broadcast giúp các server không được chọn biết để thu hồi IP đã đề nghị!',
            ],
          },
          {
            id: 'csc10008-review-ex15',
            title: 'HTTP Cookie & Mối liên hệ với An toàn mạng (Trọng tâm Ques.pdf Ch.2)',
            difficulty: 'medium',
            problem:
              'Vì sao cơ chế **HTTP Cookie** (gồm tiêu đề `Set-Cookie`, `Cookie`, tệp cookie trên trình duyệt và CSDL phía server) thường được nhắc tới trong các câu hỏi về **An toàn mạng & Quyền riêng tư** (`Ques.pdf`)?',
            mcqOptions: [
              { label: 'A', text: 'Vì Cookie tự động mã hóa toàn bộ lưu lượng ở tầng Physical nên thay thế được HTTPS.', isCorrect: false },
              { label: 'B', text: 'Vì Cookie chứa mã định danh phiên giúp duy trì trạng thái đăng nhập/theo dõi người dùng; nếu bị đánh cắp qua mạng không mã hóa (HTTP) hoặc lỗ hổng web có thể dẫn đến chiếm đoạt phiên (Session Hijacking) và theo dõi hành vi (Tracking).', isCorrect: true },
              { label: 'C', text: 'Vì Cookie chạy trên giao thức UDP port 53 nên không thể kiểm soát bằng Firewall.', isCorrect: false },
              { label: 'D', text: 'Vì Cookie trực tiếp thay đổi bảng định tuyến của Router trong mạng LAN.', isCorrect: false },
            ],
            thinkingSteps: [
              'Loại ngay các phương án vô lý về kỹ thuật tầng mạng: A (Cookie không phải mã hóa tầng 1 và không thay thế HTTPS), C (Cookie thuộc HTTP TCP 80/443, không phải UDP 53), D (không dính tới bảng định tuyến Router).',
              'Nhớ vai trò thực của Cookie: mang **Session ID / User ID** để server nhận diện client giữa các request HTTP stateless $\\implies$ hai rủi ro lớn nhất là **xâm phạm quyền riêng tư (tracking)** và **đánh cắp phiên (session hijacking)**.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** Khi gửi qua HTTP không mã hóa, kẻ nghe lén có thể bắt gói lấy giá trị `Cookie` (Session ID) để mạo danh người dùng; ngoài ra third-party cookie cho phép theo dõi lịch sử duyệt web xuyên trang. Biện pháp giảm thiểu chuẩn gồm truyền qua **HTTPS** và gắn cờ bảo mật (`Secure`, `HttpOnly`, `SameSite`).',
                  '**A, C, D sai:** Gán sai bản chất tầng giao thức và chức năng của Cookie.',
                ],
              },
            ],
            pitfalls: [
              'Nhớ đủ 4 thành phần của Cookie (`MMT_OnThi_15Phut.pdf` tr. 1): (1) dòng header `Set-Cookie:` trong HTTP response, (2) dòng header `Cookie:` trong HTTP request tiếp theo, (3) tệp cookie lưu ở máy người dùng (trình duyệt quản lý), và (4) cơ sở dữ liệu backend ở Website.',
            ],
          },
          {
            id: 'csc10008-review-ex16',
            title: 'Tiến hóa RDT (2.0 → 3.0), Go-Back-N vs Selective Repeat & Cờ TCP',
            difficulty: 'medium',
            problem:
              'Trong các cơ chế truyền tin tin cậy ở tầng Transport (`MMT.pdf` tr. 20–22), phát biểu nào sau đây là **SAI**?',
            mcqOptions: [
              { label: 'A', text: 'RDT 2.2 loại bỏ gói NAK bằng cách gửi lại ACK kèm số thứ tự của gói tin đúng gần nhất đã nhận.', isCorrect: false },
              { label: 'B', text: 'RDT 3.0 bổ sung cơ chế đếm thời gian (Timeout) để xử lý trường hợp gói tin hoặc ACK bị mất trên kênh truyền.', isCorrect: false },
              { label: 'C', text: 'Khi một gói trong cửa sổ bị mất, Go-Back-N chỉ gửi lại duy nhất gói bị mất đó còn Selective Repeat phải gửi lại toàn bộ các gói từ gói bị mất trở đi.', isCorrect: true },
              { label: 'D', text: 'Trong TCP Header, cờ `SYN` dùng khi thiết lập kết nối, `FIN` dùng khi đóng kết nối và `RST` dùng để thiết lập lại (reset) kết nối.', isCorrect: false },
            ],
            thinkingSteps: [
              'Chú ý từ khóa phủ định **"SAI"** trong đề!',
              'Kiểm tra từng phương án theo `MMT.pdf` tr. 20–22:',
              '- A đúng (RDT 2.2 là NAK-free, dùng Duplicate ACK).',
              '- B đúng (RDT 3.0 thêm Timeout để đối phó mất gói).',
              '- C **SAI vì bị đảo ngược**: **Go-Back-N** ("quay lại N") mới phải gửi lại toàn bộ các gói kể từ gói mất; **Selective Repeat** ("lặp có chọn lọc") chỉ gửi lại đúng gói mất!',
              '- D đúng (định nghĩa chuẩn các cờ TCP `SYN`, `FIN`, `RST`).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng (phát biểu SAI): C',
                items: [
                  '**C là phát biểu SAI (đáp án cần chọn):** Hai cơ chế đã bị tráo đổi tên cho nhau. Đúng phải là: **Go-Back-N** gửi lại tất cả các gói chưa được ACK kể từ gói mất; **Selective Repeat** dùng bộ đệm bên nhận và chỉ gửi lại chọn lọc đúng gói bị mất.',
                  '**A, B, D đều ĐÚNG** theo `MMT.pdf` Chuyên đề 05 (tr. 20–22).',
                ],
              },
            ],
            pitfalls: [
              'Đọc kỹ đề có chữ **"SAI" / "KHÔNG ĐÚNG"**! Mẹo dịch tên tiếng Anh: **Go-Back-N** = lùi lại gửi hết từ gói lỗi; **Selective Repeat** = chọn lọc đúng gói mất để gửi lại.',
            ],
          },
        ],
        quickChecklist: [
          '[Ngoài trọng tâm KTHP] Phân biệt LAN/MAN/WAN, Intranet/Extranet/Internet, Unicast/Broadcast/Multicast/Anycast (trọng tâm KTHP), cùng FDMA/TDMA và 4 Topology Bus/Ring/Star/Mesh (ngoài trọng tâm KTHP).',
          'Nhớ địa chỉ tiến trình = IP + Port và 3 dải Port (`0–1023`, `1024–49151`, `49152–65535`).',
          'Nắm chắc 7 HTTP Methods (GET/POST/HEAD/PUT/PATCH/DELETE/OPTIONS), 5 nhóm mã trạng thái (1xx–5xx) và cơ chế Conditional GET → `304 Not Modified`.',
          'Phân biệt rạch ròi SMTP (gửi, Push, 7-bit ASCII, port 25), POP3 (tải về, port 110) và IMAP (đồng bộ trên server, port 143).',
          'Giải thích được ngữ cảnh thực tế khi nào DNS dùng Recursive (Host → Local DNS) và khi nào dùng Iterative (Local DNS → Root → TLD → Auth).',
          'Thuộc lòng 4 gói tin DHCP DORA (Broadcast/Unicast), tiền thân BOOTP, và rủi ro bảo mật/quyền riêng tư của HTTP Cookie.',
          'Nắm rõ chuỗi tiến hóa RDT 1.0 → 2.0 → 2.1 → 2.2 → 3.0 và khác biệt giữa Go-Back-N với Selective Repeat.',
          'Thuộc chức năng 6 cờ TCP (`URG, ACK, PSH, RST, SYN, FIN`), khác biệt 4-tuple TCP vs 2-tuple UDP và các ứng dụng dùng UDP (DNS, DHCP, SNMP, TFTP, VoIP, Game).',
        ],
        flashcards: [
          {
            id: 'csc10008-review-fc11',
            question: 'Phân biệt nhanh 4 kiểu truyền: Unicast, Broadcast, Multicast và Anycast?',
            answer: '**Unicast:** 1 nút → 1 nút. **Broadcast:** 1 nút → tất cả nút trong miền. **Multicast:** 1 nút → một nhóm nút. **Anycast:** 1 nút → **một nút (thường gần nhất) trong một nhóm**.',
            tag: 'Tổng quan',
          },
          {
            id: 'csc10008-review-fc12',
            question: '3 dải Port của địa chỉ tiến trình là gì? (Trọng tâm `Ques.pdf` Ch.3)',
            answer: '`0 – 1023`: Port chuẩn (Well-known); `1024 – 49151`: Port cố định đã đăng ký (Registered); `49152 – 65535`: Port linh động (Dynamic/Ephemeral).',
            tag: 'Địa chỉ tiến trình',
          },
          {
            id: 'csc10008-review-fc13',
            question: 'Phân biệt 4 mã lỗi HTTP hay bị hỏi: `301`, `304`, `401`, `403`, `404`, `500`, `505`?',
            answer: '`301` Moved Permanently · `304` Not Modified (Cache còn mới) · `401` Unauthorized (chưa xác thực) · `403` Forbidden (bị từ chối quyền) · `404` Not Found · `500` Internal Server Error · `505` HTTP Version Not Supported.',
            tag: 'HTTP',
          },
          {
            id: 'csc10008-review-fc14',
            question: 'Trong phân giải tên miền thực tế, chặng nào là DNS Recursive và chặng nào là DNS Iterative?',
            answer: '**Host → Local DNS:** thường là **Recursive** (Local DNS trả IP cuối). **Local DNS → Root → TLD → Authoritative:** thường là **Iterative** (mỗi server chỉ trả về NS tiếp theo).',
            tag: 'DNS Ngữ cảnh',
          },
          {
            id: 'csc10008-review-fc15',
            question: 'Bản ghi `SOA` và vai trò `Primary NS` vs `Secondary NS` trong DNS (`MMT.pdf` tr. 16) là gì?',
            answer: '`SOA` (Start of Authority) chứa thông tin quản lý chính thức của một Zone. **Primary NS** lưu bản ghi gốc của Zone; **Secondary NS** sao lưu từ Primary NS qua **Zone Transfer (TCP 53)**.',
            tag: 'DNS',
          },
          {
            id: 'csc10008-review-fc16',
            question: 'Tiền thân của DHCP là gì? Nêu đầy đủ 6 thông điệp DHCP thường gặp.',
            answer: 'Tiền thân là **BOOTP** (Bootstrap Protocol). 4 thông điệp cấp mới **DORA** (`DISCOVER`, `OFFER`, `REQUEST`, `ACK`) + `RENEW` (gia hạn trước khi hết Lease Time) + `RELEASE` (giải phóng IP); từ chối là `NAK`.',
            tag: 'DHCP',
          },
          {
            id: 'csc10008-review-fc17',
            question: 'Điểm nâng cấp cốt lõi từ RDT 2.0 → 2.1 → 2.2 → 3.0 là gì?',
            answer: '**2.0:** Checksum + ACK/NAK (chống lỗi bit data). **2.1:** thêm Sequence Number `0/1` (chống lỗi ACK/NAK). **2.2:** bỏ NAK, dùng Duplicate ACK. **3.0:** thêm **Timeout** (chống mất gói).',
            tag: 'RDT',
          },
          {
            id: 'csc10008-review-fc18',
            question: 'Nêu chức năng của 6 cờ trong TCP Header: `URG`, `ACK`, `PSH`, `RST`, `SYN`, `FIN`.',
            answer: '`URG`: trường Urgent Pointer hợp lệ · `ACK`: số Ack hợp lệ · `PSH`: đẩy dữ liệu lên ứng dụng ngay · `RST`: reset/ngắt khẩn kết nối · `SYN`: đồng bộ thiết lập kết nối · `FIN`: kết thúc truyền/đóng kết nối.',
            tag: 'TCP Header',
          },
        ],
      },
      {
        id: 'CSC10008-review-t3',
        title:
          'Ngân hàng Trắc nghiệm Lý thuyết — Tầng Mạng, Liên kết dữ liệu, Truyền dẫn & Thiết bị mạng',
        summary:
          'Tổng hợp chuyên sâu Chuyên đề 06–09 của MMT.pdf và Phần 10 của Tong_hop: Virtual Circuit vs Datagram, Giao thức định tuyến (RIP/OSPF/EIGRP/BGP), IPv4 Header, ICMP (Type/Code & 3 trường hợp không gửi), LLC/MAC, Phát hiện & sửa lỗi (Parity/Hamming/Checksum), Điều khiển truy cập (TDM/CDMA/ALOHA/CSMA-CD/CSMA-CA/Token), ARP, Ethernet 802.3, 8 phương tiện truyền dẫn và Collision/Broadcast Domain.',
        keywords: [
          'virtual circuit',
          'datagram',
          'rip ospf eigrp bgp',
          'ipv4 header',
          'icmp',
          'parity',
          'hamming code',
          'checksum',
          'csma/cd',
          'csma/ca',
          'arp',
          'ethernet frame',
          'cut-through',
          'cáp quang',
          'utp stp coax',
          'collision domain',
          'broadcast domain',
        ],
        coreTheory: [
          {
            type: 'table',
            title: '1. Tầng Mạng: Dịch vụ, Giao thức Định tuyến, IPv4 Header & ICMP (MMT.pdf tr. 23–27 & Tong_hop Phần 10)',
            headers: ['Chuyên mục', 'Nội dung cốt lõi', 'Chi tiết hay ra câu hỏi trắc nghiệm'],
            rows: [
              ['Virtual Circuit vs Datagram', 'VC (hướng kết nối, lưu trạng thái `II, VCI, OI, VCO`); Datagram (không kết nối, không lưu trạng thái)', 'VC: **ATM, X.25, Frame-Relay**. Datagram: **Internet (IP)**. Mỗi kiến trúc mạng chỉ hỗ trợ duy nhất 1 loại dịch vụ'],
              ['Routing Protocols `[Ngoài trọng tâm KTHP]`', 'Interior (IGP): RIP, OSPF, EIGRP; Exterior (EGP): **BGP**', '**RIP** = Distance Vector (gửi định kỳ toàn bảng); **OSPF / IS-IS** = Link State (gửi khi có thay đổi); **EIGRP** = Advanced Distance Vector; **BGP** = Path Vector (giữa các AS)'],
              ['IPv4 Header (tối thiểu 20 B)', 'Version (4b), IHL (4b), ToS (8b), Total Length (16b), ID (16b), Flags (3b), Frag Offset (13b), TTL (8b), Protocol (8b), Checksum (16b), Src/Dst IP (32b)', 'Cờ phân mảnh: **`DF`** (Don\'t Fragment) và **`MF`** (More Fragments = 1 trừ mảnh cuối). `TTL` giảm 1 qua mỗi router (về 0 thì hủy). `Protocol` chỉ định TCP/UDP ở trên. `Options` tối đa 40 B'],
              ['ICMP — Mã lỗi phổ biến', 'Cấu trúc: Type (8b), Code (8b), Checksum (16b), Rest of Header', '**Type 3** (*Destination Unreachable*): Code 0 net, 1 host, 2 protocol, 3 port, 4 không thể fragment, 5 source route sai. **Type 11** (*Time Exceeded*): Code 0 TTL = 0, Code 1 quá hạn ghép mảnh. `ping` dùng Echo Request/Reply'],
              ['3 trường hợp KHÔNG gửi ICMP', 'Quy tắc chống bão gói tin lỗi (`MMT.pdf` tr. 27)', '(1) Bản thân thông điệp ICMP bị lỗi; (2) Gói tin **Broadcast hoặc Multicast**; (3) Các **fragment không phải là fragment đầu tiên**'],
            ],
          },
          {
            type: 'table',
            title: '2. Tầng Liên kết dữ liệu: LLC/MAC, Phát hiện lỗi, Truy cập đường truyền, ARP & Ethernet (MMT.pdf tr. 27–34)',
            headers: ['Chuyên mục', 'Cơ chế & Công thức', 'Điểm phân biệt trọng tâm'],
            rows: [
              ['2 tầng con (Sublayers)', '**LLC** (Logical Link Control) & **MAC** (Media Access Control)', 'LLC: điều khiển luồng, kiểm tra lỗi, ACK. MAC: quản lý quyền truy cập đường truyền & địa chỉ phần cứng **MAC (48-bit)**'],
              ['Phát hiện & Sửa lỗi', 'Parity 1D · Parity 2D · Hamming Code · Checksum', '**Parity 1D:** phát hiện số **lẻ** bit lỗi, không sửa. **Parity 2D:** phát hiện & sửa **1 bit** lỗi (giao hàng–cột). **Hamming:** sửa **1 bit**, phát hiện **2 bit**, $2^p \\ge d + p + 1$, bit parity ở vị trí $2^k$ ($1,2,4,8,\\dots$). **Checksum:** cộng tràn (wrap-around) rồi lấy **bù 1**'],
              ['Phân chia kênh (Partitioning) `[Ngoài trọng tâm KTHP]`', 'TDM · FDM · CDMA', 'TDM/FDM: mỗi node nhận $R/N$, không đụng độ nhưng lãng phí khi tải thấp (**2G**). **CDMA:** truyền đồng thời dùng mã riêng (**2.5G** / 3G)'],
              ['Tranh chấp (Random Access) `[Ngoài trọng tâm KTHP]`', 'ALOHA · CSMA · CSMA/CD · CSMA/CA', 'Pure ALOHA (gửi bất kỳ lúc nào) vs Slotted ALOHA (đầu khe thời gian, xác suất $p$). **CSMA/CD** (Ethernet có dây): nghe trước & trong khi truyền, phát **Jam Signal** + Exponential Backoff. **CSMA/CA** (không dây Wi-Fi): tránh đụng độ với **RTS/CTS**'],
              ['Luân phiên (Taking-Turns) `[Ngoài trọng tâm KTHP]`', 'Token Passing & Polling', 'Phù hợp mạng **tải nặng**, thiết lập được **độ ưu tiên** nhưng thiết bị đắt tiền, chậm hơn CSMA khi tải nhẹ (Token Ring)'],
              ['Giao thức ARP', 'IP $\\to$ MAC **trong cùng đường mạng LAN**', 'Bảng ARP (`IP, MAC, TTL`) lưu trong **RAM**. **ARP Request gửi Broadcast** (`FF:FF:FF:FF:FF:FF`); **ARP Reply gửi Unicast** về máy nguồn'],
              ['Ethernet Frame (IEEE 802.3)', 'Preamble (8B: 7B `10101010` + 1B SOF `10101011`), **Dst MAC (6B) → Src MAC (6B)**, Type/Len (2B), Data+Pad (46–1500B), CRC (4B)', 'Nếu Data $< 46\\text{ B}$ phải chèn **Pad**; $> 1500\\text{ B}$ phải phân đoạn ở tầng trên. **Dst MAC đứng TRƯỚC Src MAC** để chuyển mạch nhanh Cut-through! Ký hiệu `10BaseT` (T=xoắn đôi, F=quang, 2/5=đồng trục)'],
            ],
          },
          {
            type: 'table',
            title: '3. [Ngoài trọng tâm KTHP] So sánh 8 Phương tiện truyền dẫn (Bảng nguyên bản MMT.pdf tr. 34–36)',
            headers: ['Phương tiện', 'Chi phí', 'Tốc độ', 'Suy hao (Atten)', 'Nhiễu (Interfere)', 'Bảo mật / Đặc điểm kỹ thuật'],
            rows: [
              ['UTP (Xoắn đôi không bọc)', 'Low (Rẻ nhất)', '1–100 Mbps', 'High', 'High (dễ EMI)', 'Low · Max `100 m`, đầu nối **RJ-45** (`T568A/T568B`), xoắn càng chặt càng ít nhiễu xuyên âm'],
              ['STP (Xoắn đôi có bọc)', 'Medium', '1–150 Mbps', 'High', 'Medium (tốt hơn UTP)', 'Low · Max `100 m`, đầu nối RJ-45 hoặc DB-9'],
              ['Coax (Cáp đồng trục)', 'Medium', '1 Mbps–1 Gbps', 'Medium', 'Medium', 'Low · **Thinnet `10BASE2`** (`6 mm`, max `185 m`, 30 node); **Thicknet `10BASE5`** (`13 mm`, max `500 m`)'],
              ['Fibre (Cáp quang)', 'High (Rất đắt)', '10 Mbps–2 Gbps+', 'Low (Rất thấp)', 'Low (Miễn EMI)', '**High** · Vài km; **Đa mode dùng LED**, **Đơn mode dùng LASER**; bộ thu Rx dùng **PIN photodiode**'],
              ['Radio (Sóng vô tuyến)', 'Medium', '1–10 Mbps', 'Varies', 'High', 'Low · Dễ nghe lén, ảnh hưởng môi trường'],
              ['Microwave (Viba)', 'High', '1 Mbps–10 Gbps', 'Varies', 'High', 'Medium · Truyền thẳng (line-of-sight)'],
              ['Satellite (Vệ tinh)', 'High', '1 Mbps–10 Gbps', 'Varies', 'High', 'Medium · Phủ sóng rộng, độ trễ lan truyền lớn'],
              ['Cellular (Di động)', 'High', '9.6–19.2 Kbps (bảng gốc)', 'Low', 'Medium', 'Low · Bảng gốc phản ánh chuẩn di động 2G cổ điển trong slide HCMUS'],
            ],
          },
          {
            type: 'table',
            title: '4. Phân tầng Thiết bị mạng & Miền Đụng độ (CD) – Miền Quảng bá (BD) (MMT.pdf tr. 36–40)',
            headers: ['Thiết bị', 'Tầng OSI', 'Cơ chế & Đặc trưng kỹ thuật', 'Ảnh hưởng tới CD & BD'],
            rows: [
              ['Modem (Modulate/Demodulate) `[Ngoài KTHP]`', 'Tầng 1 (Physical)', String.raw`Điều chế Digital $\to$ Analog và Giải điều chế Analog $\to$ Digital qua mạng điện thoại`, 'Biến đổi bản chất tín hiệu vật lý'],
              ['Repeater', 'Tầng 1 (Physical)', 'Khuếch đại tín hiệu nối 2 nhánh mạng (không đọc nội dung; số lượng giới hạn vì khuếch đại cả nhiễu)', '**Mở rộng** Collision Domain `[Ngoài KTHP]` (không tách CD/BD)'],
              ['Hub (Passive / Active / Intelligent)', 'Tầng 1 (Physical)', 'Broadcast mọi cổng (shared link, **half-duplex**); Active Hub như Repeater nhiều cổng; không tách mạng khác loại', '**Mở rộng** Collision Domain `[Ngoài KTHP]` (toàn bộ cổng chung 1 CD & 1 BD)'],
              ['Bridge', 'Tầng 2 (Data Link)', 'Nối 2 nhánh vật lý, bảng `MAC – Port` (tự động/thủ công), lọc hủy frame cùng segment, không tìm đường tối ưu; chậm & đắt hơn Repeater', '**Phân tách** Collision Domain `[Ngoài KTHP]`, vẫn chung 1 BD'],
              ['Switch (L2)', 'Tầng 2 (Data Link)', 'Bridge nhiều port, **full-duplex**, bảng **CAM (`MAC–Port`)**, self-learning/filtering/forwarding/flooding/chống lặp; 3 chế độ: **Store-and-forward**, **Cut-through (14B)**, **Fragment-free (64B)**', 'Mặc định chung 1 BD (**chỉ tách BD khi chia VLAN 802.1Q / Switch L3**!)'],
              ['Router (và Switch L3)', 'Tầng 3 (Network)', 'Nối các mạng logic khác nhau dựa trên IP, chạy giao thức định tuyến và Forwarding theo bảng định tuyến', '**Phân tách Broadcast Domain** (mỗi cổng Router là 1 BD riêng, chặn ARP Broadcast)'],
              ['NIC & Access Point (AP) `[Ngoài KTHP]`', 'L1–L2', String.raw`NIC chuyển tín hiệu máy tính $\leftrightarrow$ đường truyền; AP cung cấp truy cập Wi-Fi (hoạt động chia sẻ kênh vô tuyến tương tự Hub, hiện đại tích hợp Router)`, 'AP không dây chia sẻ kênh truyền sóng vô tuyến (chung miền tranh chấp)'],
            ],
          },
          {
            type: 'diagram',
            title: '[Ngoài trọng tâm KTHP] Phân biệt nhanh Collision Domain (CD — ngoài KTHP) và Broadcast Domain (BD — trọng tâm KTHP) qua Hub – Switch – Router',
            mermaid: `flowchart LR
    H1["PC1 + PC2 nối vào Hub"] -->|"Chung 1 CD"| SW["Switch L2 (Mỗi cổng = 1 CD riêng)"]
    PC3["PC3 nối trực tiếp Switch"] -->|"CD riêng"| SW
    SW -->|"Toàn nhánh trái = 1 Broadcast Domain"| R["Router L3 (Chặn Broadcast - Tách BD)"]
    R -->|"Nhánh phải = 1 Broadcast Domain khác"| SW2["Switch L2 nhánh 2"]
    SW2 --> PC4["PC4 (CD riêng)"]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Bẫy trắc nghiệm "kinh điển" trong MMT.pdf tr. 33 & 39: Thứ tự Địa chỉ Nguồn – Đích ở 3 tầng!',
              content:
                '[Gợi ý tư duy] Tác giả `MMT.pdf` nhấn mạnh trực tiếp dòng *"Trắc nghiệm"* ở trang 33:\n' +
                '- **Tầng Transport (Segment):** `Src Port` $\\to$ `Dst Port` (Nguồn trước, Đích sau).\n' +
                '- **Tầng Network (IP Datagram):** `Src IP` $\\to$ `Dst IP` (Nguồn trước, Đích sau).\n' +
                '- **RIÊNG Tầng Data Link (Ethernet Frame):** **`Dst MAC` $\\to$ `Src MAC`** (**Đích trước, Nguồn sau**!).\n\n' +
                'Tại sao? Để bộ chuyển mạch chế độ **Cut-through** chỉ cần đọc đúng **14 byte đầu tiên** (`8 byte Preamble` + `6 byte Destination MAC`) là biết ngay cổng đích và đẩy frame đi lập tức (đánh đổi là **không kịp kiểm tra lỗi CRC** ở cuối frame như Store-and-forward!).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hai điểm hiệu đính kỹ thuật khi đối chiếu MMT.pdf (Chuyên đề 06 & 07)',
              content:
                '[Gợi ý tư duy] Để trả lời chuẩn 100% các câu hỏi trắc nghiệm chuyên sâu theo chuẩn RFC/Kurose–Ross:\n' +
                '1. **Trường `IHL` (Header Length 4-bit) trong IPv4 (`MMT.pdf` tr. 25):** 4 bit chỉ biểu diễn được từ $0$ đến $15$, nên đơn vị của `IHL` là **word 32-bit (= 4 byte)** chứ không phải 1 byte! Giá trị chuẩn `IHL = 5` tương ứng $5 \\times 4 = 20\\text{ bytes}$ (tối đa `IHL = 15` $\\Rightarrow 60\\text{ bytes}$).\n' +
                '2. **[Ngoài trọng tâm KTHP] Cơ chế `RTS/CTS` trong Wi-Fi CSMA/CA (`MMT.pdf` tr. 31):** Bên gửi phát `RTS` (Request to Send) ' +
                String.raw`$\to$` +
                ' **bên nhận (AP) lập tức phản hồi `CTS` (Clear to Send) TRƯỚC khi bên gửi truyền dữ liệu** để các trạm ẩn (hidden terminals) biết và tạm im lặng, tránh xung đột khi truyền frame dữ liệu.',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: '[Ngoài trọng tâm KTHP] Quy tắc 3 giây đếm số Collision Domain (CD — ngoài KTHP) & Broadcast Domain (BD — trọng tâm KTHP) trên sơ đồ mạng',
              items: [
                '**Bước 1 (Đếm Broadcast Domain):** Tìm tất cả các **Router** (và Switch L3 / VLAN nếu đề nói rõ). Mỗi cổng đang kết nối của Router mở ra **1 Broadcast Domain** riêng biệt (một mạng LAN chỉ có Switch và Hub thì luôn có đúng **1 Broadcast Domain**).',
                '**Bước 2 (Đếm Collision Domain):** Xóa bỏ **Repeater** và **Hub** trong đầu (vì chúng chỉ kéo dài dây, không chia CD). Mỗi cổng đang kết nối của **Switch, Bridge, Router** tạo thành **1 Collision Domain** riêng! (Lưu ý: nhiều PC nối vào cùng 1 Hub rồi cắm vào 1 cổng Switch thì toàn bộ nhánh Hub đó tính là **1 CD** duy nhất).',
              ],
            },
          ],
          patterns: [
            {
              signal: '[Ngoài trọng tâm KTHP] Câu hỏi nhắc tới `BGP`, `OSPF`, `RIP`, `EIGRP` và hỏi phạm vi Interior/Exterior hay thuật toán Link State/Distance Vector.',
              method: 'Tách nhanh: **Exterior** duy nhất trong nhóm là **BGP** (Path Vector); 3 giao thức **Interior** gồm **RIP** (Distance Vector), **OSPF** (Link State) và **EIGRP** (Advanced Distance Vector).',
            },
            {
              signal: 'Câu hỏi nêu tình huống lỗi mạng (`TTL = 0`, `port unreachable`, `ping`, gói broadcast bị lỗi) và hỏi thông điệp ICMP.',
              method: 'Nhớ cặp mã vàng: **Type 3** = Destination Unreachable (Code 0–5); **Type 11** = Time Exceeded (`TTL = 0` là Code 0). Nếu gói lỗi là **ICMP lỗi / Broadcast / Multicast / Fragment thứ 2 trở đi** $\\implies$ **KHÔNG gửi ICMP**.',
            },
            {
              signal: 'Câu hỏi yêu cầu chọn kỹ thuật kiểm soát lỗi nào có thể **SỬA 1 bit lỗi** hoặc phát hiện số bit lỗi.',
              method: 'Parity 1D: chỉ phát hiện số **lẻ** bit lỗi (KHÔNG sửa). Parity 2D: phát hiện & sửa 1 bit. **Hamming Code**: sửa 1 bit, phát hiện 2 bit (nhanh hơn Parity 2D).',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Câu hỏi mô tả môi trường truyền dẫn (185m, 500m, 100m, LED/LASER, miễn nhiễu EMI, đầu nối RJ-45).',
              method: '`185 m` $\\to$ Coax Thinnet (`10BASE2`); `500 m` $\\to$ Coax Thicknet (`10BASE5`); `100 m` + `RJ-45` $\\to$ UTP/STP; Miễn EMI + `LED` (đa mode) / `LASER` (đơn mode) + `PIN photodiode` $\\to$ **Cáp quang**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-review-ex17',
            title: '[Ngoài trọng tâm KTHP] Phân loại Giao thức Định tuyến: RIP, OSPF, EIGRP và BGP',
            difficulty: 'basic',
            problem:
              'Trong các giao thức định tuyến động sau đây (`Tong_hop` Phần 10.2 & `MMT.pdf` tr. 25), cặp phân loại nào là **CHÍNH XÁC**?',
            mcqOptions: [
              { label: 'A', text: 'OSPF là giao thức Distance Vector (Interior); BGP là giao thức Link State (Interior).', isCorrect: false },
              { label: 'B', text: 'RIP là giao thức Distance Vector (Interior); OSPF là Link State (Interior); BGP là Path Vector (Exterior — định tuyến giữa các Autonomous Systems).', isCorrect: true },
              { label: 'C', text: 'RIP là giao thức Exterior dùng giữa các ISP; EIGRP là giao thức Link State thuần túy.', isCorrect: false },
              { label: 'D', text: 'BGP chỉ sử dụng bảng định tuyến tĩnh do quản trị viên nhập thủ công.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra nhanh theo Bảng Phần 10.2 (`Tong_hop` tr. 10):',
              '- Interior: **RIP** (Distance Vector), **OSPF** (Link State), **EIGRP** (Advanced Distance Vector).',
              '- Exterior: **BGP** (Path Vector, liên kết giữa các Autonomous Systems).',
              'Loại ngay A, C, D vì gán sai thuật toán và sai phạm vi Interior/Exterior.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** Khớp hoàn toàn bảng phân loại của `Tong_hop` Phần 10.2 và `MMT.pdf` tr. 25 (RIP gửi định kỳ toàn bảng định tuyến; OSPF gửi khi có thay đổi trạng thái liên kết; BGP định tuyến liên hệ thống tự trị AS).',
                  '**A, C, D sai:** Đảo Distance Vector/Link State giữa RIP và OSPF, nhầm BGP là Interior hoặc Static.',
                ],
              },
            ],
            pitfalls: [
              'Theo phạm vi KTHP 80 câu (loại bỏ lập bảng định tuyến, Dijkstra/Bellman-Ford, RIP/OSPF/BGP), câu này mang nhãn `[Ngoài trọng tâm KTHP]` nhưng vẫn được giữ nguyên từ `MMT.pdf` tr. 25 & `Tong_hop` Phần 10.2 để tra cứu đầy đủ!',
            ],
          },
          {
            id: 'csc10008-review-ex18',
            title: 'Cấu trúc IPv4 Header: IHL, Flags (DF/MF), Fragment Offset & TTL',
            difficulty: 'medium',
            problem:
              'Xét các trường trong tiêu đề gói tin IPv4 (IPv4 Header, `MMT.pdf` tr. 25–26), phát biểu nào sau đây là **CHÍNH XÁC**?',
            mcqOptions: [
              { label: 'A', text: 'Trường `TTL` tăng thêm $1$ sau mỗi router mà gói tin đi qua để đếm tổng số hop.', isCorrect: false },
              { label: 'B', text: 'Cờ `MF` (More Fragments) bằng $1$ ở mảnh cuối cùng và bằng $0$ ở tất cả các mảnh trước đó.', isCorrect: false },
              { label: 'C', text: 'Các mảnh của cùng một gói IP gốc chia sẻ cùng giá trị `Identifier` (16-bit); cờ `MF = 1` báo còn mảnh tiếp theo (mảnh cuối có `MF = 0`); trường `TTL` giảm $1$ tại mỗi router và gói bị hủy khi `TTL = 0`.', isCorrect: true },
              { label: 'D', text: 'Trường `Protocol` (8-bit) dùng để lưu địa chỉ MAC của router kế tiếp.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra A: sai — `TTL` (Time to Live) **giảm 1** qua mỗi router để tránh gói tin lặp vô hạn (routing loop).',
              'Kiểm tra B: ngược — **M**ore **F**ragments = 1 nghĩa là **còn mảnh phía sau**, nên mảnh cuối cùng phải có **`MF = 0`**!',
              'Kiểm tra D: sai — trường `Protocol` (8-bit) chỉ ra giao thức tầng Transport bên trên sẽ nhận payload (ví dụ `6` = TCP, `17` = UDP, `1` = ICMP).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  '**C đúng:** Bộ ba trường phục vụ phân mảnh là `Identifier` (16-bit, chung cho các mảnh cùng gói), `Flags` (3-bit gồm `DF` không phân mảnh và `MF` còn mảnh kế tiếp) và `Fragment Offset` (13-bit, tính theo đơn vị 8 byte). `TTL` giảm 1 tại mỗi chặng router.',
                  '**A, B, D sai:** Sai chiều tăng/giảm của TTL, ngược giá trị cờ `MF`, và sai chức năng trường `Protocol`.',
                ],
              },
            ],
            pitfalls: [
              'Cũng cần nhớ trường `Internet Header Checksum` (16-bit) của IPv4 **chỉ kiểm tra lỗi phần IP Header** (không kiểm tra payload) và phải được tính lại ở mỗi router vì `TTL` thay đổi sau từng chặng!',
            ],
          },
          {
            id: 'csc10008-review-ex19',
            title: 'Giao thức ICMP: Mã lỗi Type/Code & 3 trường hợp KHÔNG gửi thông điệp ICMP',
            difficulty: 'medium',
            problem:
              'Theo Chuyên đề 06 (`MMT.pdf` tr. 26–27), trong tình huống nào sau đây router/host **KHÔNG** được gửi thông điệp báo lỗi ICMP?',
            mcqOptions: [
              { label: 'A', text: 'Gói IP Unicast bị hết thời gian sống (`TTL = 0`) tại một router trung gian.', isCorrect: false },
              { label: 'B', text: 'Gói IP Unicast gửi tới một cổng UDP không có tiến trình lắng nghe tại host đích.', isCorrect: false },
              { label: 'C', text: 'Router không thể phân mảnh gói IP Unicast vì cờ `DF = 1` trong khi gói lớn hơn MTU.', isCorrect: false },
              { label: 'D', text: 'Lỗi xảy ra đối với một gói Broadcast/Multicast, hoặc bản thân thông điệp ICMP bị lỗi, hoặc với một fragment không phải là fragment đầu tiên.', isCorrect: true },
            ],
            thinkingSteps: [
              'Đối chiếu 3 trường hợp **CÓ** gửi ICMP: A sinh `Type 11, Code 0` (TTL exceeded); B sinh `Type 3, Code 3` (Port unreachable); C sinh `Type 3, Code 4` (Fragmentation needed & DF set).',
              'Đối chiếu Mục 4 trang 27 `MMT.pdf` — **3 trường hợp KHÔNG gửi ICMP**: (1) bản thân thông điệp ICMP có lỗi, (2) gói Broadcast/Multicast, (3) các fragment không phải fragment đầu tiên (tránh bão gói lỗi trên mạng!).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: D',
                items: [
                  '**D đúng:** Nhằm ngăn chặn hiệu ứng phản hồi dây chuyền (ICMP storm), chuẩn ICMP cấm gửi báo lỗi cho chính gói ICMP lỗi, gói Broadcast/Multicast và các fragment sau fragment đầu tiên.',
                  '**A, B, C sai:** Cả 3 đều là tình huống chuẩn phát sinh ICMP (`Type 11 Code 0`, `Type 3 Code 3`, `Type 3 Code 4`).',
                ],
              },
            ],
            pitfalls: [
              'Rất dễ nhầm số `Type`: nhớ **Type 3** = Destination Unreachable (6 mã Code 0..5), **Type 11** = Time Exceeded (`Code 0`: TTL exceeded; `Code 1`: quá hạn tái lắp ghép fragment).',
            ],
          },
          {
            id: 'csc10008-review-ex20',
            title: 'So sánh Kỹ thuật Phát hiện & Sửa lỗi: Parity 1D, Parity 2D, Hamming Code & Checksum',
            difficulty: 'basic',
            problem:
              'Khi so sánh các kỹ thuật phát hiện và sửa lỗi ở tầng Data Link (`MMT.pdf` tr. 28–29), nhận định nào sau đây là **ĐÚNG**?',
            mcqOptions: [
              { label: 'A', text: 'Kiểm tra chẵn lẻ 1 chiều (1D Parity Check) phát hiện được mọi số bit lỗi và tự sửa được 1 bit lỗi.', isCorrect: false },
              { label: 'B', text: 'Mã Hamming (Hamming Code) có khả năng sửa được 1 bit lỗi, phát hiện được 2 bit lỗi và đặt các bit kiểm tra (parity bits) tại các vị trí lũy thừa của $2$ ($1, 2, 4, 8, \\dots$).', isCorrect: true },
              { label: 'C', text: 'Trong Checksum (tổng kiểm tra), bên nhận cộng tất cả các từ dữ liệu cùng Checksum; nếu kết quả toàn bit `0` thì dữ liệu không có lỗi.', isCorrect: false },
              { label: 'D', text: 'Kiểm tra chẵn lẻ 2 chiều (2D Parity) chỉ phát hiện được lỗi mà hoàn toàn không xác định được vị trí bit lỗi để sửa.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra A: sai — Parity 1D chỉ phát hiện được số **lẻ** bit lỗi (2 bit lỗi triệt tiêu nhau) và **không sửa được lỗi**.',
              'Kiểm tra C: bẫy kinh điển! Vì Checksum lấy **phần bù 1** của tổng $S$, nên khi bên nhận cộng $S + \\bar{S}$ kết quả không lỗi phải là **toàn bộ bit `1`** (không phải toàn bit `0`!).',
              'Kiểm tra D: sai — Parity 2D phát hiện và **sửa được 1 bit lỗi** tại giao điểm của hàng lỗi và cột lỗi.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** Khớp chính xác Mục II.1–II.2 `MMT.pdf` tr. 28–29: Hamming Code sửa 1 bit lỗi, nhận dạng 2 bit lỗi, nhanh hơn 2D Parity, với số bit kiểm tra $p$ thỏa $2^p \\ge d + p + 1$ đặt tại vị trí $1, 2, 4, 8, \\dots$',
                  '**A sai:** Parity 1D không phát hiện được số chẵn bit lỗi và không có khả năng sửa lỗi.',
                  '**C sai:** Tổng kiểm tra tại bên nhận (gồm cả Checksum) phải ra **toàn bit `1`** mới hợp lệ.',
                  '**D sai:** Parity 2D sửa được 1 bit lỗi nhờ tọa độ giao điểm hàng–cột.',
                ],
              },
            ],
            pitfalls: [
              'Đừng nhầm Checksum (tổng + bù 1 $\\implies$ bên nhận kiểm tra **toàn bit 1**) với phép chia CRC (bên nhận kiểm tra số dư **bằng 0**)!',
            ],
          },
          {
            id: 'csc10008-review-ex21',
            title: '[Ngoài trọng tâm KTHP] Giao thức Điều khiển truy cập đường truyền: TDM/CDMA, ALOHA, CSMA/CD, CSMA/CA & Token Passing',
            difficulty: 'medium',
            problem:
              'Trong các phương pháp điều khiển truy cập môi trường chia sẻ (`MMT.pdf` tr. 29–32), ghép nối nào sau đây là **CHÍNH XÁC**?',
            mcqOptions: [
              { label: 'A', text: 'Ethernet (IEEE 802.3) sử dụng CSMA/CD: lắng nghe trước và trong khi truyền, khi phát hiện đụng độ thì dừng truyền, gửi `Jam Signal` và chờ thời gian ngẫu nhiên theo cơ chế lùi mũ (Exponential Backoff).', isCorrect: true },
              { label: 'B', text: 'TDM và FDM cho phép một node rảnh chiếm toàn bộ băng thông $R$ của các node khác nên không bao giờ gây lãng phí đường truyền khi tải thấp.', isCorrect: false },
              { label: 'C', text: 'CSMA/CD được thiết kế chuyên biệt cho mạng không dây Wi-Fi vì sóng vô tuyến dễ phát hiện đụng độ trong lúc đang phát.', isCorrect: false },
              { label: 'D', text: 'Token Passing không thể thiết lập độ ưu tiên cho thiết bị và luôn nhanh hơn CSMA khi mạng có tải nhẹ.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra B: sai — nhược điểm lớn nhất của TDM/FDM (`MMT.pdf` tr. 30) là chia cứng $R/N$ nên **lãng phí băng thông** khi tải thấp (chỉ có 1–2 node truyền vẫn chỉ dùng phần của mình).',
              'Kiểm tra C: sai — mạng không dây khó vừa phát vừa nghe đụng độ nên dùng **CSMA/CA** (Collision Avoidance), còn **CSMA/CD** dùng cho **Ethernet có dây**.',
              'Kiểm tra D: ngược hoàn toàn — **Token Passing** thiết lập được **độ ưu tiên**, hợp tải nặng, nhưng **chậm hơn CSMA khi tải nhẹ** (vì phải chờ thẻ bài).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: A',
                items: [
                  '**A đúng:** Đúng hoàn toàn cơ chế CSMA/CD của mạng Ethernet (`MMT.pdf` tr. 31 & 33).',
                  '**B, C, D sai:** Trái ngược hoàn toàn với bảng đánh giá 3 họ giao thức (Channel Partitioning / Random Access / Taking-Turns) ở `MMT.pdf` tr. 30–32.',
                ],
              },
            ],
            pitfalls: [
              'Phân biệt cặp viết tắt dễ nhầm: **CD = Collision Detection** (Ethernet có dây, phát hiện rồi dừng + Jam Signal) vs **CA = Collision Avoidance** (Wi-Fi không dây, phòng tránh trước bằng lắng nghe + RTS/CTS).',
            ],
          },
          {
            id: 'csc10008-review-ex22',
            title: 'Cơ chế ARP & Thứ tự địa chỉ trong Ethernet Frame (Bẫy Cut-through 14 byte)',
            difficulty: 'medium',
            problem:
              'Xét giao thức ARP và cấu trúc Ethernet Frame 802.3 (`MMT.pdf` tr. 32–34 & 39), phát biểu nào sau đây là **CHÍNH XÁC**?',
            mcqOptions: [
              { label: 'A', text: 'ARP Request được gửi dạng Unicast, còn ARP Reply được gửi dạng Broadcast trên toàn Internet.', isCorrect: false },
              { label: 'B', text: 'Trong Ethernet Frame, `Source MAC` đứng trước `Destination MAC` giống như thứ tự địa chỉ trong IP Datagram và TCP Segment.', isCorrect: false },
              { label: 'C', text: 'ARP phân giải IP $\\to$ MAC trong cùng mạng LAN (ARP Request gửi Broadcast, ARP Reply gửi Unicast); trong Ethernet Frame, `Destination MAC` đứng TRƯỚC `Source MAC` giúp Switch Cut-through chỉ cần đọc 14 byte đầu để chuyển tiếp ngay.', isCorrect: true },
              { label: 'D', text: 'Trường dữ liệu của Ethernet Frame có thể nhỏ tùy ý (ví dụ 10 byte) mà không cần chèn Padding và tối đa lên đến 65535 byte.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra ARP: máy gửi chưa biết MAC đích nên **ARP Request bắt buộc gửi Broadcast**, còn máy đích đã biết MAC nguồn trong gói Request nên **ARP Reply gửi Unicast** (và chỉ trong cùng mạng LAN) $\\implies$ loại A.',
              'Kiểm tra thứ tự MAC: nhớ bẫy kinh điển `MMT.pdf` tr. 33 — chỉ riêng Ethernet Frame đặt **`Destination MAC` trước `Source MAC`** (8B Preamble + 6B Dst MAC = 14B cho Cut-through) $\\implies$ loại B.',
              'Kiểm tra giới hạn Data Ethernet: tối thiểu `46 B` (nhỏ hơn phải thêm **Pad**), tối đa `1500 B` (MTU Ethernet) $\\implies$ loại D.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  '**C đúng:** Tổng hợp chuẩn xác cả ARP (Request Broadcast → Reply Unicast, ARP Table lưu trong RAM với TTL) lẫn Ethernet Frame (`Preamble 8B → Dst MAC 6B → Src MAC 6B → Type/Len 2B → Data+Pad 46..1500B → CRC 4B`).',
                  '**A sai:** Đảo Broadcast/Unicast và ARP không vượt qua Router ra Internet.',
                  '**B sai:** Nhầm thứ tự MAC trong Ethernet Frame với IP/TCP.',
                  '**D sai:** Ethernet yêu cầu payload tối thiểu `46 bytes` (đệm Pad nếu thiếu) và tối đa `1500 bytes`.',
                ],
              },
            ],
            pitfalls: [
              'Lưu ý: **14 byte** mà `MMT.pdf` tr. 33 & 39 nhắc cho chế độ **Cut-through** gồm `8 byte Preamble (7B đồng bộ + 1B SOF)` + `6 byte Destination MAC`. Nhờ đó Switch biết ngay cổng ra nhưng **không phát hiện được frame lỗi**!',
            ],
          },
          {
            id: 'csc10008-review-ex23',
            title: '[Ngoài trọng tâm KTHP] Phương tiện truyền dẫn: Đồng trục, Xoắn đôi UTP/STP & Cáp quang (MMT.pdf tr. 34–36)',
            difficulty: 'basic',
            problem:
              'Theo Chuyên đề 08 (`MMT.pdf` tr. 34–36), nhận định nào sau đây là **SAI** về các loại phương tiện truyền dẫn hữu tuyến?',
            mcqOptions: [
              { label: 'A', text: 'Cáp đồng trục Thinnet (`10BASE2`) có chiều dài tối đa `185 m`, còn Thicknet (`10BASE5`) có chiều dài tối đa `500 m`.', isCorrect: false },
              { label: 'B', text: 'Cáp xoắn đôi UTP có chi phí rẻ nhất, chiều dài tối đa `100 m`, sử dụng đầu nối `RJ-45` theo chuẩn bấm `T568A/T568B`.', isCorrect: false },
              { label: 'C', text: 'Cáp quang truyền tín hiệu bằng xung ánh sáng, không bị ảnh hưởng bởi nhiễu điện từ (EMI), dùng `LED` cho sợi đa mode và `LASER` cho sợi đơn mode.', isCorrect: false },
              { label: 'D', text: 'Cáp UTP có khả năng chống nhiễu điện từ và bảo mật cao nhất trong tất cả các loại cáp, vượt trội hơn cả STP và cáp quang.', isCorrect: true },
            ],
            thinkingSteps: [
              'Chú ý yêu cầu tìm phát biểu **SAI**!',
              'Đối chiếu từng ý với `MMT.pdf` tr. 34–36: A đúng (`10BASE2` 185m, `10BASE5` 500m); B đúng (UTP rẻ nhất, 100m, RJ-45); C đúng (Quang miễn EMI, đa mode LED, đơn mode LASER, thu bằng PIN photodiode).',
              'D rõ ràng **SAI**: theo bảng so sánh trang 36, **UTP** có Nhiễu = `High`, Bảo mật = `Low`; ngược lại **Cáp quang (Fibre)** mới có Nhiễu = `Low` và Bảo mật = `High` nhất!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng (phát biểu SAI): D',
                items: [
                  '**D là phát biểu SAI:** UTP (Unshielded Twisted Pair) không có lớp bọc chống nhiễu nên dễ bị nhiễu EMI (`High`) và bảo mật thấp (`Low`); STP chống nhiễu tốt hơn UTP (`Medium`), và **Cáp quang (Fibre)** mới có khả năng chống nhiễu và bảo mật cao nhất.',
                  '**A, B, C đều ĐÚNG** theo `MMT.pdf` Chuyên đề 08.',
                ],
              },
            ],
            pitfalls: [
              'Nhớ cặp công nghệ quang rất hay ra câu hỏi ngắn: **Đa mode (Multimode) $\\leftrightarrow$ LED**; **Đơn mode (Single-mode) $\\leftrightarrow$ LASER**; bộ thu Rx $\\leftrightarrow$ **PIN photodiode**.',
            ],
          },
          {
            id: 'csc10008-review-ex24',
            title: '[Ngoài trọng tâm KTHP] Thiết bị mạng & Đếm Miền Đụng độ (CD) – Miền Quảng bá (BD) (MMT.pdf tr. 36–40)',
            difficulty: 'medium',
            problem:
              'Một mạng LAN gồm **1 Router** nối tới **2 Switch L2** ở hai cổng khác nhau. Switch 1 nối trực tiếp với `3 PC` và `1 Hub` (Hub này nối thêm `4 PC`). Switch 2 nối trực tiếp với `2 PC`. Hỏi toàn hệ thống này có bao nhiêu **Broadcast Domain (BD)** và bao nhiêu **Collision Domain (CD)**?',
            mcqOptions: [
              { label: 'A', text: '`1` Broadcast Domain và `11` Collision Domains.', isCorrect: false },
              { label: 'B', text: '`2` Broadcast Domains và `8` Collision Domains.', isCorrect: true },
              { label: 'C', text: '`2` Broadcast Domains và `11` Collision Domains.', isCorrect: false },
              { label: 'D', text: '`3` Broadcast Domains và `6` Collision Domains.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đếm **Broadcast Domain (BD):** chỉ **Router** phân tách Broadcast Domain. Router có `2` nhánh mạng nối tới Switch 1 và Switch 2 $\\implies$ có đúng **`2` Broadcast Domains** (loại A và D).',
              'Đếm **Collision Domain (CD):** nhớ Switch tách CD trên từng liên kết (link), còn Hub mở rộng CD (không tách!).',
              '- Nhánh Switch 1: `1` link Router–Switch 1 + `3` link tới 3 PC + `1` link tới cả cụm Hub (gồm Hub và 4 PC nối vào nó chung đúng **1 CD**!) = $1 + 3 + 1 = 5$ CD.',
              '- Nhánh Switch 2: `1` link Router–Switch 2 + `2` link tới 2 PC = $1 + 2 = 3$ CD.',
              '- Tổng số Collision Domain $= 5 + 3 = 8$ CD!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B (`2` BD và `8` CD)',
                items: [
                  '**Số Broadcast Domain = `2`:** Vì Switch L2 và Hub đều truyền tiếp gói Broadcast; chỉ có **Router** (Tầng 3) ngăn Broadcast, chia hệ thống thành 2 miền quảng bá tương ứng 2 cổng của Router.',
                  '**Số Collision Domain = `8`:** Mỗi liên kết điểm–điểm nối vào cổng của Router hoặc Switch là 1 CD riêng; riêng toàn bộ các thiết bị nối qua **Hub** (4 PC + dây lên Switch 1) gộp thành **1 CD duy nhất**. Tổng: $(1_{\\text{R-SW1}} + 3_{\\text{PC}} + 1_{\\text{Hub}}) + (1_{\\text{R-SW2}} + 2_{\\text{PC}}) = 5 + 3 = 8$ CD.',
                  '**C sai:** Nhầm tưởng 4 PC gắn vào Hub tạo ra 4 CD riêng (như Switch), tính dư 3 CD thành 11.',
                ],
              },
            ],
            pitfalls: [
              'Lưu ý phạm vi KTHP 80 câu: **đếm Broadcast Domain (Switch + VLAN + Router)** là **Trọng tâm KTHP**, còn phần **đếm Collision Domain (CD)** mang nhãn `[Ngoài trọng tâm KTHP]`. Hai bẫy khi đếm CD (để tham khảo đủ `MMT.pdf`): (1) Quên tính đoạn dây nối giữa Router và Switch; (2) Tách nhầm các cổng của Hub thành từng CD riêng.',
            ],
          },
        ],
        quickChecklist: [
          '[Ngoài trọng tâm KTHP] Phân biệt Virtual Circuit (ATM, X.25, Frame-Relay) với Datagram Network (Internet) và 4 giao thức định tuyến (RIP, OSPF, EIGRP, BGP).',
          'Nhớ ý nghĩa các trường IPv4 Header: IHL (đơn vị word 32-bit), Total Length, ID, DF/MF, Fragment Offset, TTL, Protocol, Header Checksum.',
          'Thuộc mã ICMP Type 3 (Code 0–5), Type 11 (Code 0–1) và 3 trường hợp KHÔNG gửi ICMP.',
          'Phân biệt năng lực phát hiện/sửa lỗi của Parity 1D, Parity 2D, Hamming Code ($2^p \\ge d+p+1$) và Checksum bù 1.',
          '[Ngoài trọng tâm KTHP] Phân biệt 3 họ MAC access: Channel Partitioning (TDM/FDM/CDMA), Random Access (ALOHA/CSMA-CD/CSMA-CA), Taking-Turns (Token/Polling).',
          'Thuộc cơ chế ARP (Request Broadcast → Reply Unicast, RAM table) và thứ tự `Dst MAC → Src MAC` trong Ethernet Frame 802.3 (Cut-through 14 byte).',
          '[Ngoài trọng tâm KTHP] Thuộc thông số cáp Thinnet 185m, Thicknet 500m, UTP/STP 100m RJ-45, Quang LED (đa mode) / LASER (đơn mode) / PIN photodiode.',
          '[Ngoài trọng tâm KTHP] Đếm thành thạo Collision Domain (ngoài KTHP) và Broadcast Domain (trọng tâm KTHP) trên mọi sơ đồ có Hub, Repeater, Bridge, Switch L2 và Router.',
        ],
        flashcards: [
          {
            id: 'csc10008-review-fc19',
            question: '[Ngoài trọng tâm KTHP] Nêu phạm vi (Interior/Exterior) và loại thuật toán của RIP, OSPF, EIGRP và BGP?',
            answer: '**RIP:** Interior, Distance Vector · **OSPF:** Interior, Link State · **EIGRP:** Interior, Advanced Distance Vector · **BGP:** **Exterior**, Path Vector (định tuyến giữa các AS).',
            tag: 'Định tuyến [Ngoài KTHP]',
          },
          {
            id: 'csc10008-review-fc20',
            question: 'Nêu 3 trường hợp KHÔNG gửi thông điệp báo lỗi ICMP (`MMT.pdf` tr. 27)?',
            answer: '(1) Bản thân thông điệp **ICMP bị lỗi**; (2) Gói tin **Broadcast hoặc Multicast**; (3) Các **fragment không phải là fragment đầu tiên**.',
            tag: 'ICMP',
          },
          {
            id: 'csc10008-review-fc21',
            question: 'ICMP `Type 3` và `Type 11` là gì? `TTL = 0` sinh mã nào?',
            answer: '`Type 3`: **Destination Unreachable** (Code 0 net, 1 host, 2 protocol, 3 port, 4 không thể fragment, 5 source route sai). `Type 11`: **Time Exceeded** — `TTL = 0` sinh **`Type 11, Code 0`** (quá hạn ghép mảnh là `Code 1`).',
            tag: 'ICMP',
          },
          {
            id: 'csc10008-review-fc22',
            question: 'So sánh khả năng phát hiện & sửa lỗi của Parity 1D, Parity 2D và Hamming Code?',
            answer: '**Parity 1D:** phát hiện số lẻ bit lỗi, không sửa. **Parity 2D:** phát hiện & sửa 1 bit lỗi (giao hàng–cột). **Hamming Code:** **sửa 1 bit lỗi, phát hiện 2 bit lỗi**, nhanh hơn 2D Parity, thỏa $2^p \\ge d + p + 1$.',
            tag: 'Sửa lỗi L2',
          },
          {
            id: 'csc10008-review-fc23',
            question: 'Tại sao Ethernet Frame đặt `Destination MAC` TRƯỚC `Source MAC` (ngược với TCP Segment và IP Datagram)?',
            answer: 'Để Switch chế độ **Cut-through** chỉ cần đọc **14 byte đầu** (`8B Preamble` + `6B Dst MAC`) là tra bảng CAM và chuyển tiếp frame đi ngay lập tức (nhanh nhất nhưng không kiểm lỗi CRC).',
            tag: 'Ethernet / Switch',
          },
          {
            id: 'csc10008-review-fc24',
            question: 'Gói `ARP Request` và `ARP Reply` được gửi theo kiểu nào? Bảng ARP lưu ở đâu?',
            answer: '**ARP Request** gửi **Broadcast** trong cùng LAN; **ARP Reply** gửi **Unicast** trả về máy nguồn. Bảng ARP (`IP, MAC, TTL`) được lưu tạm trong **RAM**.',
            tag: 'ARP',
          },
          {
            id: 'csc10008-review-fc25',
            question: '[Ngoài trọng tâm KTHP] Nêu chiều dài tối đa của `10BASE2`, `10BASE5`, `UTP/STP`, và nguồn phát ánh sáng của cáp quang đa mode vs đơn mode?',
            answer: '`10BASE2` (Thinnet): **`185 m`** · `10BASE5` (Thicknet): **`500 m`** · UTP/STP: **`100 m`** (đầu nối RJ-45) · Cáp quang: **Đa mode dùng `LED`**, **Đơn mode dùng `LASER`**, đầu thu Rx dùng **`PIN photodiode`**.',
            tag: 'Truyền dẫn [Ngoài KTHP]',
          },
          {
            id: 'csc10008-review-fc26',
            question: '[Ngoài trọng tâm KTHP] Thiết bị nào mở rộng CD, thiết bị nào tách CD (ngoài KTHP), và thiết bị nào tách cả BD (trọng tâm KTHP)?',
            answer: '**Mở rộng CD:** Repeater, Hub (Tầng 1). **Tách CD (nhưng vẫn chung BD):** Bridge, Switch L2 (Tầng 2). **Tách cả CD lẫn BD:** Router, Switch L3 và Switch chia VLAN (Tầng 3).',
            tag: 'Thiết bị mạng [CD: Ngoài KTHP]',
          },
        ],
      },
      {
        id: 'CSC10008-review-t4',
        title:
          'Ngân hàng Bài tập Tính toán Trắc nghiệm — IPv4 Subnetting & VLSM (< 10 câu KTHP) · [Ngoài trọng tâm KTHP] Bảng Định tuyến',
        summary:
          'Giải chi tiết và kiểm chứng 100% toàn bộ bài tập chia mạng con (Trong phạm vi KTHP, mật độ < 10 câu/đề 80 câu) từ exercise.pdf (3 bài luyện tập + 2 quy trình chuẩn hóa Kiểu 1 & Kiểu 2), 3 bài Subnet/VLSM từ MMT_OnThi_15Phut.pdf, Phần 3 Tong_hop và bài tập cấu hình định tuyến tĩnh R1–R2 [Ngoài trọng tâm KTHP] từ MMT.pdf (tr. 25).',
        keywords: [
          'ipv4',
          'subnetting',
          'vlsm',
          'subnet mask',
          'prefix',
          'block size',
          'network address',
          'broadcast address',
          'host khả dụng',
          'private ip',
          'classful',
          'cidr',
          'bảng định tuyến tĩnh',
          'next hop',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Phạm vi KTHP 80 câu: IPv4 Subnetting & VLSM (< 10 câu) · [Ngoài trọng tâm KTHP] Lập bảng định tuyến tĩnh',
            content:
              '- **✓ Trong phạm vi KTHP (mật độ `< 10` câu / đề 80 câu):** Các bài tính Subnet Mask, Network ID, Broadcast, số host khả dụng ($2^h - 2$), chia Subnet đều (Kiểu 1 & Kiểu 2) và chia VLSM tối ưu (`ex25–ex31`).\n' +
              '- **× `[Ngoài trọng tâm KTHP]`:** Bài tập cấu hình **bảng định tuyến tĩnh** (`ex32`, `MMT.pdf` tr. 25) được giữ nguyên đầy đủ học liệu nhưng KHÔNG ra trong đề thi thử 80 câu.',
          },
          {
            type: 'table',
            title: '1. Bảng tra nhanh Subnet Mask `/24` → `/32` & Các lớp IPv4 đặc biệt (MMT_OnThi_15Phut.pdf tr. 2 & Tong_hop Phần 3)',
            headers: ['Prefix', 'Subnet Mask', 'Bit Host ($h$)', 'Block size', 'Tổng IP ($2^h$)', 'Host khả dụng ($2^h - 2$)'],
            rows: [
              ['`/24`', '`255.255.255.0`', '$8$', '$256$ (octet 3 nhảy $1$)', '$256$', '$254$'],
              ['`/25`', '`255.255.255.128`', '$7$', '$128$', '$128$', '$126$'],
              ['`/26`', '`255.255.255.192`', '$6$', '$64$', '$64$', '$62$'],
              ['`/27`', '`255.255.255.224`', '$5$', '$32$', '$32$', '$30$'],
              ['`/28`', '`255.255.255.240`', '$4$', '$16$', '$16$', '$14$'],
              ['`/29`', '`255.255.255.248`', '$3$', '$8$', '$8$', '$6$'],
              ['`/30`', '`255.255.255.252`', '$2$', '$4$', '$4$', '$2$'],
              ['`/31` & `/32`', '`...254` / `...255`', '$1$ / $0$', '$2$ / $1$', '$2$ / $1$', '`/31`: 2 host (link point-to-point RFC 3021); `/32`: 1 host (host route)'],
            ],
            content:
              '**Nhắc nhanh Phân lớp & Dải đặc biệt:** Class A `1–126` (`/8`, đầu `0...`), Class B `128–191` (`/16`, đầu `10...`), Class C `192–223` (`/24`, đầu `110...`), Class D `224–239` (**Multicast**), Class E `240–255` (Experimental). **Private IP:** `10.0.0.0/8`, `172.16.0.0/12` (`172.16`–`172.31`), `192.168.0.0/16`. **Loopback:** `127.0.0.0/8` (`127.0.0.1`).',
          },
          {
            type: 'bullets',
            title: '2. Hai Quy trình Chia Subnet 6 Bước chuẩn hóa (exercise.pdf tr. 1–3) & Quy tắc VLSM',
            items: [
              '**Kiểu 1 — Chia theo SỐ SUBNET yêu cầu (`exercise.pdf` tr. 3):** (B1) Tìm $n$ nhỏ nhất sao cho $2^n \\ge K$ (số subnet cần); (B2) $\\text{Prefix}_{\\text{new}} = \\text{Prefix}_{\\text{old}} + n$; (B3) $h = 32 - \\text{Prefix}_{\\text{new}}$; (B4) $N_{\\text{host}} = 2^h - 2$; (B5) $\\text{Block} = 256 - M_{\\text{octet}}$ (với $M_{\\text{octet}}$ là giá trị octet mask đang chia, hoặc $2^h$ khi $h < 8$); (B6) Liệt kê cộng dồn Block size: `NetID` = đầu block, `Broadcast` = cuối block (`NetID kế - 1`), `Host` = `[NetID + 1, Broadcast - 1]`.',
              '**Kiểu 2 — Chia theo SỐ HOST yêu cầu (`exercise.pdf` tr. 1–2):** (B1) Tìm $h$ nhỏ nhất sao cho $2^h - 2 \\ge H$ (số host cần); (B2) $\\text{Prefix}_{\\text{new}} = 32 - h$; (B3) $n = \\text{Prefix}_{\\text{new}} - \\text{Prefix}_{\\text{old}}$; (B4) $N_{\\text{subnet}} = 2^n$; (B5) Tính Block size; (B6) Liệt kê các subnet.',
              '**Quy tắc VLSM (Chia không đều tối ưu, `MMT_OnThi_15Phut.pdf` tr. 2 & `MMT.pdf` tr. 9):** Luôn **sắp xếp các subnet theo số host yêu cầu GIẢM DẦN** (khối lớn nhất cấp trước để đảm bảo địa chỉ mạng luôn là bội của Block size và không chồng lấn!).',
            ],
          },
          {
            type: 'table',
            title: '3. Bảng ví dụ chuẩn Kiểu 2 từ exercise.pdf (tr. 2): Chia 192.168.1.0/24, mỗi subnet cần >= 30 host',
            headers: ['Subnet #', 'Nhị phân octet 4 (`3b mượn | 5b host`)', 'Network ID (`/27`)', 'Host đầu', 'Host cuối', 'Broadcast'],
            rows: [
              ['1', '`000 | 00000` ($= 0$)', '`192.168.1.0`', '`192.168.1.1`', '`192.168.1.30`', '`192.168.1.31`'],
              ['2', '`001 | 00000` ($= 32$)', '`192.168.1.32`', '`192.168.1.33`', '`192.168.1.62`', '`192.168.1.63`'],
              ['3', '`010 | 00000` ($= 64$)', '`192.168.1.64`', '`192.168.1.65`', '`192.168.1.94`', '`192.168.1.95`'],
              ['4', '`011 | 00000` ($= 96$)', '`192.168.1.96`', '`192.168.1.97`', '`192.168.1.126`', '`192.168.1.127`'],
              ['5', '`100 | 00000` ($= 128$)', '`192.168.1.128`', '`192.168.1.129`', '`192.168.1.158`', '`192.168.1.159`'],
              ['6', '`101 | 00000` ($= 160$)', '`192.168.1.160`', '`192.168.1.161`', '`192.168.1.190`', '`192.168.1.191`'],
              ['7', '`110 | 00000` ($= 192$)', '`192.168.1.192`', '`192.168.1.193`', '`192.168.1.222`', '`192.168.1.223`'],
              ['8', '`111 | 00000` ($= 224$)', '`192.168.1.224`', '`192.168.1.225`', '`192.168.1.254`', '`192.168.1.255`'],
            ],
            content:
              'Giải thích nhanh (`exercise.pdf` tr. 2): $2^4 - 2 = 14 < 30$, $2^5 - 2 = 30 \\ge 30 \\implies h = 5$, Prefix mới $= 32 - 5 = /27$ (`255.255.255.224`), $n = 27 - 24 = 3 \\implies 2^3 = 8$ subnet, Block size $= 2^5 = 32$. Tương tự ví dụ Kiểu 1 (`exercise.pdf` tr. 3): chia `192.168.10.0/24` thành 4 subnet `/26` (block $64$) được `.0`, `.64`, `.128`, `.192`.',
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo tìm Network & Broadcast trong 15 giây bằng "Octet thú vị"',
              content:
                '[Gợi ý tư duy] Không cần đổi cả 32 bit IP sang nhị phân khi làm trắc nghiệm!\n' +
                '1. Xác định **octet đang bị cắt (octet thú vị)**: `/9–/16` cắt **octet 2**; `/17–/24` cắt **octet 3**; `/25–/30` cắt **octet 4**.\n' +
                '2. Tính giá trị mask ở octet đó ($k$ bit 1 đầu tiên: $1 \\to 128$, $2 \\to 192$, $3 \\to 224$, $4 \\to 240$, $5 \\to 248$, $6 \\to 252$, $7 \\to 254$), rồi tính ngay **Block size** $= 256 - \\text{mask}$.\n' +
                '3. Lấy bội lớn nhất của Block size $\\le$ giá trị IP tại octet thú vị $\\implies$ ra ngay **Network Address** (các octet sau điền `0`); cộng `Block - 1` (các octet sau điền `255`) $\\implies$ ra ngay **Broadcast Address**!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đính chính minh bạch 2 lỗi nháp nhỏ trong PDF gốc khi đối chiếu kỹ thuật',
              content:
                '[Gợi ý tư duy] Trong quá trình kiểm chứng 100% nguồn gốc:\n' +
                '- **Trong nháp viết tay `exercise.pdf` (tr. 1, Bài 1):** người viết nháp ghi đảo dòng 4 và dòng 5 là `100 = 128` phía trên `011 = 96`. Thứ tự tăng dần chuẩn bắt buộc là `000 (0) → 001 (32) → 010 (64) → 011 (96) → 100 (128) → 101 (160) → 110 (192) → 111 (224)` (đúng như bảng chuẩn ở trang 2 `exercise.pdf`!).\n' +
                '- **Trong `MMT.pdf` (tr. 7–8):** ví dụ `172.29.1.10` viết thiếu 1 bit đầu cho số `172` (`0101100` chỉ có 7 bit; đúng 8 bit là **`10101100`**$_2 = 128 + 32 + 8 + 4 = 172$), và câu "trừ 2 địa chỉ là NetID và HostID" phải hiểu chính xác là trừ **Network Address (Host bit toàn 0)** và **Broadcast Address (Host bit toàn 1)**.',
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Bảng quy đổi nhanh k bit 1 liên tiếp sang thập phân (dùng cho mọi Subnet Mask)',
              formula: String.raw`\begin{aligned}
10000000_2 &= 128\ (\text{Block } 128), & 11000000_2 &= 192\ (\text{Block } 64), & 11100000_2 &= 224\ (\text{Block } 32) \\
11110000_2 &= 240\ (\text{Block } 16), & 11111000_2 &= 248\ (\text{Block } 8), & 11111100_2 &= 252\ (\text{Block } 4)
\end{aligned}`,
              condition: String.raw`[Gợi ý tư duy] Thuộc 6 con số vàng ` + '`128, 192, 224, 240, 248, 252`' + String.raw` giúp bạn giải mọi câu Subnet từ ` + '`/9`' + String.raw` tới ` + '`/30`' + String.raw` chỉ trong vài giây.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho mạng gốc + yêu cầu chia thành $K$ subnet (ví dụ 8 subnet, 20 subnet, 5 subnet).',
              method: 'Dùng **Kiểu 1**: tìm $n = \\lceil \\log_2 K \\rceil$ (sao cho $2^n \\ge K$) $\\to$ Prefix mới $= \\text{Prefix}_{\\text{old}} + n$ $\\to$ Block size $= 256 - M_{\\text{octet}}$.',
            },
            {
              signal: 'Đề cho mạng gốc + yêu cầu mỗi subnet chứa ít nhất $H$ host (ví dụ 30 host, 50 host).',
              method: 'Dùng **Kiểu 2**: tìm $h$ nhỏ nhất sao cho $2^h - 2 \\ge H$ $\\to$ Prefix mới $= 32 - h$ $\\to$ số subnet $= 2^{\\text{Prefix}_{\\text{new}} - \\text{Prefix}_{\\text{old}}}$.',
            },
            {
              signal: 'Đề cho nhiều nhóm/phòng ban với số host khác nhau (VLSM), ví dụ 2 subnet 60 host và 3 subnet 30 host.',
              method: 'Sắp xếp yêu cầu **giảm dần theo số host** $\\to$ cấp các block lớn trước (`/26` block 64), nối tiếp ngay sau Broadcast là block nhỏ hơn (`/27` block 32).',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề cho sơ đồ 2 Router `R1–R2` nối `LAN 1` và `LAN 2`, yêu cầu điền bảng định tuyến tĩnh `(Destination, Out Interface, Next Hop)`.',
              method: 'Đứng tại `R1` muốn tới mạng xa `LAN 2`: `Destination` = địa chỉ mạng `LAN 2`; `Out Interface` = IP cổng ra **của chính R1** hướng về R2; `Next Hop` = IP cổng vào **của R2** ở đầu bên kia dây nối.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-review-ex25',
            title: '[exercise.pdf — Bài luyện tập 1] Chia 192.168.5.0/24 thành 8 subnet',
            difficulty: 'basic',
            problem:
              'Chia mạng `192.168.5.0/24` thành **8 subnet** bằng nhau. Hãy xác định **Subnet Mask mới**, **Block size**, **số host khả dụng mỗi subnet** và thông tin đầy đủ của **subnet thứ 3** (tính từ subnet thứ 1 bắt đầu ở `.0`).',
            mcqOptions: [
              { label: 'A', text: 'Mask `/27` (`255.255.255.224`), block `32`, `30` host/subnet; Subnet #3: `192.168.5.64/27` (Host `.65 – .94`, Broadcast `.95`).', isCorrect: true },
              { label: 'B', text: 'Mask `/27` (`255.255.255.224`), block `32`, `32` host/subnet; Subnet #3: `192.168.5.96/27` (Host `.97 – .126`, Broadcast `.127`).', isCorrect: false },
              { label: 'C', text: 'Mask `/26` (`255.255.255.192`), block `64`, `62` host/subnet; Subnet #3: `192.168.5.128/26` (Host `.129 – .190`, Broadcast `.191`).', isCorrect: false },
              { label: 'D', text: 'Mask `/28` (`255.255.255.240`), block `16`, `14` host/subnet; Subnet #3: `192.168.5.32/28` (Host `.33 – .46`, Broadcast `.47`).', isCorrect: false },
            ],
            thinkingSteps: [
              'Đây là **Kiểu 1** (chia theo số subnet $= 8$): tìm $n$ nhỏ nhất thỏa $2^n \\ge 8 \\implies n = 3$ (vì $2^3 = 8$).',
              'Prefix mới $= 24 + 3 = /27$ (`255.255.255.224`). Bit host còn lại $h = 32 - 27 = 5$.',
              'Block size $= 2^5 = 32$ ($256 - 224 = 32$); số host khả dụng $= 2^5 - 2 = 30$.',
              'Liệt kê tuần tự từ `.0`: Subnet #1 = `.0`, Subnet #2 = `.32`, **Subnet #3 = `.64`** (Broadcast = $64 + 32 - 1 = 95$, Host `.65 – .94`).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: A',
                items: [
                  'Số bit mượn: $2^3 = 8 \\implies n = 3$. Prefix mới: $/24 + 3 = /27$ (Mask `255.255.255.224`).',
                  'Số bit host còn lại: $h = 32 - 27 = 5 \\implies$ Block size $= 2^5 = 32$; số host khả dụng mỗi subnet $= 2^5 - 2 = 30$.',
                  'Danh sách 3 subnet đầu: #1 `192.168.5.0/27` (`.0–.31`); #2 `192.168.5.32/27` (`.32–.63`); **#3 `192.168.5.64/27`** (Host `192.168.5.65` – `192.168.5.94`, Broadcast `192.168.5.95`).',
                  '**B sai** ở cả số host (quên trừ 2) lẫn chỉ số subnet thứ 3 (nhầm sang subnet thứ 4 `.96`). **C, D sai** số bit mượn.',
                ],
              },
            ],
            pitfalls: [
              'Bẫy lệch chỉ số kinh điển: Subnet #1 bắt đầu tại $0 \\times 32 = 0$, nên Subnet thứ $k$ bắt đầu tại $(k - 1) \\times \\text{Block}$ (Subnet #3 là $2 \\times 32 = 64$, KHÔNG phải $3 \\times 32 = 96$!).',
            ],
          },
          {
            id: 'csc10008-review-ex26',
            title: '[exercise.pdf — Bài luyện tập 2] Chia 10.0.0.0/24, mỗi subnet ít nhất 50 host',
            difficulty: 'basic',
            problem:
              'Chia mạng `10.0.0.0/24` sao cho mỗi subnet có **ít nhất 50 host** khả dụng. Hãy xác định **Prefix mới**, **số subnet tạo ra** và **dải địa chỉ host khả dụng của subnet thứ 2**.',
            mcqOptions: [
              { label: 'A', text: 'Prefix `/27`, tạo `8` subnet; Dải host subnet #2: `10.0.0.33 – 10.0.0.62`.', isCorrect: false },
              { label: 'B', text: 'Prefix `/26`, tạo `4` subnet; Dải host subnet #2: `10.0.0.65 – 10.0.0.126`.', isCorrect: true },
              { label: 'C', text: 'Prefix `/26`, tạo `4` subnet; Dải host subnet #2: `10.0.0.64 – 10.0.0.127`.', isCorrect: false },
              { label: 'D', text: 'Prefix `/25`, tạo `2` subnet; Dải host subnet #2: `10.0.0.129 – 10.0.0.254`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đây là **Kiểu 2** (chia theo số host $\\ge 50$): thử $h = 5 \\Rightarrow 2^5 - 2 = 30 < 50$ (thiếu); thử $h = 6 \\Rightarrow 2^6 - 2 = 62 \\ge 50$ (đủ!).',
              'Prefix mới $= 32 - 6 = /26$ (`255.255.255.192`). Số bit mượn $n = 26 - 24 = 2 \\implies 2^2 = 4$ subnet. Block size $= 2^6 = 64$.',
              'Subnet #1: `10.0.0.0/26` (`.0–.63`); Subnet #2: `10.0.0.64/26` (Network `.64`, Broadcast `.127`, **Host `.65 – .126`**).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  'Tìm $h$ nhỏ nhất thỏa $2^h - 2 \\ge 50$: chọn **$h = 6$** ($2^6 - 2 = 62$ host khả dụng).',
                  'Prefix mới $= 32 - 6 = /26$ (`255.255.255.192`); số bit mượn $n = 26 - 24 = 2 \\implies$ tạo ra **$2^2 = 4$ subnet**, Block size $= 64$.',
                  'Subnet #2 có Network ID `10.0.0.64`, Broadcast `10.0.0.127` $\\implies$ **dải host khả dụng là `10.0.0.65 – 10.0.0.126`**.',
                  '**C sai** vì lấy cả Network ID (`.64`) và Broadcast (`.127`) vào dải host! **A sai** vì `/27` chỉ được 30 host (thiếu); **D sai** vì `/25` lãng phí bit ($h=7$).',
                ],
              },
            ],
            pitfalls: [
              'Đừng bị lừa bởi địa chỉ `10.0.0.0` (đầu Class A): đề đã ghi rõ prefix gốc là **`/24`** (CIDR), nên $n = 26 - 24 = 2$ (4 subnet), KHÔNG tính từ `/8`!',
            ],
          },
          {
            id: 'csc10008-review-ex27',
            title: '[exercise.pdf — Bài luyện tập 3] Chia 172.16.0.0/16 thành 20 subnet',
            difficulty: 'medium',
            problem:
              'Chia mạng `172.16.0.0/16` thành **20 subnet** đều nhau. Hãy xác định **Subnet Mask mới** và **Block size** (bước nhảy tại octet đang chia subnet).',
            mcqOptions: [
              { label: 'A', text: 'Mask `/20` (`255.255.240.0`), Block size $= 16$ ở octet thứ 3.', isCorrect: false },
              { label: 'B', text: 'Mask `/21` (`255.255.248.0`), Block size $= 16$ ở octet thứ 3.', isCorrect: false },
              { label: 'C', text: 'Mask `/21` (`255.255.248.0`), Block size $= 8$ ở octet thứ 3.', isCorrect: true },
              { label: 'D', text: 'Mask `/22` (`255.255.252.0`), Block size $= 4$ ở octet thứ 3.', isCorrect: false },
            ],
            thinkingSteps: [
              'Áp dụng Kiểu 1 với $20$ subnet: $2^4 = 16 < 20$ (thiếu!) $\\implies$ bắt buộc mượn **$n = 5$** bit ($2^5 = 32 \\ge 20$ subnet, dùng 20 và dư 12).',
              'Prefix mới $= 16 + 5 = /21$ (cắt tại **octet thứ 3** với 5 bit 1 đầu tiên: `11111000`$_2 = 248$).',
              'Mask mới là **`255.255.248.0`**; Block size tại octet 3 là $256 - 248 = 8$ (các mạng con: `172.16.0.0/21`, `172.16.8.0/21`, `172.16.16.0/21`, ...).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: C',
                items: [
                  'Số bit mượn: $2^4 = 16 < 20 \\le 2^5 = 32 \\implies n = 5$.',
                  'Prefix mới $= 16 + 5 = /21$. Tại octet thứ 3 có 5 bit 1: $128 + 64 + 32 + 16 + 8 = 248 \\implies$ Mask mới **`255.255.248.0`**.',
                  'Block size tại octet thứ 3 $= 256 - 248 = 8$ (mỗi subnet có $h = 32 - 21 = 11$ bit host $\\implies 2^{11} - 2 = 2046$ host khả dụng).',
                  '**A sai** vì `/20` chỉ tạo $2^4 = 16 < 20$ subnet. **B sai** Block size ($256 - 248 = 8$, không phải $16$). **D sai** vì mượn thừa 1 bit.',
                ],
              },
            ],
            pitfalls: [
              'Khi prefix nằm trong khoảng `/17–/24` (chia ở octet 3), nhớ công thức `Block size = 256 - giá trị octet 3 của mask` (ở đây $256 - 248 = 8$), KHÔNG dùng nhầm $2^h = 2^{11} = 2048$ (đó là tổng IP trên cả 2 octet cuối)!',
            ],
          },
          {
            id: 'csc10008-review-ex28',
            title: '[MMT_OnThi_15Phut.pdf — tr. 2] Tìm Network, Broadcast & Số host của 172.100.112.4/19',
            difficulty: 'medium',
            problem:
              'Cho địa chỉ IP `172.100.112.4/19`. Hãy xác định **Network Address**, **Broadcast Address** và **số lượng địa chỉ host khả dụng** của mạng con chứa IP này.',
            mcqOptions: [
              { label: 'A', text: 'Network `172.100.112.0`, Broadcast `172.100.127.255`, `4094` host.', isCorrect: false },
              { label: 'B', text: 'Network `172.100.96.0`, Broadcast `172.100.127.255`, `8190` host.', isCorrect: true },
              { label: 'C', text: 'Network `172.100.96.0`, Broadcast `172.100.128.255`, `8192` host.', isCorrect: false },
              { label: 'D', text: 'Network `172.100.64.0`, Broadcast `172.100.127.255`, `16382` host.', isCorrect: false },
            ],
            thinkingSteps: [
              'Với `/19`, octet thú vị là **octet 3** có $19 - 16 = 3$ bit 1 $\\implies$ mask octet 3 là `11100000`$_2 = 224$ (`255.255.224.0`).',
              'Block size ở octet 3 $= 256 - 224 = 32$. Các bội của $32$: $0, 32, 64, 96, 128, \\dots$',
              'Số `112` nằm trong khoảng $[96, 127]$ (hoặc tính phép AND: `112 (0111 0000) AND 224 (1110 0000) = 96`) $\\implies$ Network `172.100.96.0`, Broadcast `172.100.127.255`.',
              'Số bit host $h = 32 - 19 = 13 \\implies$ số host khả dụng $= 2^{13} - 2 = 8192 - 2 = 8190$.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  'Subnet Mask `/19`: `255.255.224.0`; Block size tại octet 3 $= 256 - 224 = 32$.',
                  'Phép AND nhị phân octet 3: $112_{10} = \\texttt{0111\\,0000}_2$ AND $224_{10} = \\texttt{1110\\,0000}_2$ $= \\texttt{0110\\,0000}_2 = 96_{10}$.',
                  'Suy ra **Network Address:** `172.100.96.0`; **Broadcast Address:** `172.100.127.255` (vì $96 + 32 - 1 = 127$, octet 4 toàn 1 là `255`).',
                  '**Số host khả dụng:** $2^{32 - 19} - 2 = 2^{13} - 2 = 8192 - 2 = 8190$ host (khớp 100% `MMT_OnThi_15Phut.pdf` tr. 2).',
                ],
              },
            ],
            pitfalls: [
              'Đừng bị đánh lừa bởi số `112` chia hết cho `16` mà chọn nhầm `172.100.112.0` (đó là của `/20`, không phải `/19` có block size `32`!).',
            ],
          },
          {
            id: 'csc10008-review-ex29',
            title: '[MMT_OnThi_15Phut.pdf — Câu tự hỏi 9, tr. 2] Xác định mạng con của 172.16.5.9/20',
            difficulty: 'basic',
            problem:
              'Địa chỉ `172.16.5.9/20` thuộc đường mạng nào, có địa chỉ Broadcast và số lượng host khả dụng là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: 'Mạng `172.16.0.0`, Broadcast `172.16.15.255`, `4094` host.', isCorrect: true },
              { label: 'B', text: 'Mạng `172.16.5.0`, Broadcast `172.16.5.255`, `254` host.', isCorrect: false },
              { label: 'C', text: 'Mạng `172.16.0.0`, Broadcast `172.16.31.255`, `8190` host.', isCorrect: false },
              { label: 'D', text: 'Mạng `172.16.4.0`, Broadcast `172.16.7.255`, `1022` host.', isCorrect: false },
            ],
            thinkingSteps: [
              'Với `/20`, octet 3 có $20 - 16 = 4$ bit 1 $\\implies$ mask `255.255.240.0`, Block size $= 256 - 240 = 16$.',
              'Số `5` ở octet 3 nằm trong block đầu tiên $[0, 15]$ $\\implies$ Network `172.16.0.0`, Broadcast `172.16.15.255`.',
              'Số bit host $h = 32 - 20 = 12 \\implies 2^{12} - 2 = 4096 - 2 = 4094$ host.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: A',
                items: [
                  'Mask `/20` = `255.255.240.0` $\\implies$ Block size ở octet 3 là $256 - 240 = 16$.',
                  'Do $0 \\le 5 < 16$, mạng con đầu tiên trải từ `172.16.0.0` đến `172.16.15.255`.',
                  'Số host khả dụng $= 2^{12} - 2 = 4094$ (khớp hoàn toàn Câu 9 trang 2 `MMT_OnThi_15Phut.pdf`).',
                  '**B, C, D sai:** Lần lượt nhầm với `/24`, `/19` và `/22`.',
                ],
              },
            ],
            pitfalls: [
              'Lưu ý `172.16.5.9` nằm gọn trong dải Private Class B (`172.16.0.0/12`, từ `172.16.0.0` đến `172.31.255.255`) — câu trắc nghiệm hay hỏi kèm IP này là Public hay Private!',
            ],
          },
          {
            id: 'csc10008-review-ex30',
            title: '[MMT_OnThi_15Phut.pdf — VLSM tr. 2] Chia VLSM 192.168.1.0/24 cho 2 subnet 60 host + 3 subnet 30 host',
            difficulty: 'hard',
            problem:
              'Cho mạng `192.168.1.0/24`. Cần chia VLSM (chia không đều tối ưu) để đáp ứng **3 subnet cần 30 host** và **2 subnet cần 60 host**. Thứ tự cấp phát chuẩn (ưu tiên mạng lớn trước) cho ra 5 địa chỉ mạng nào sau đây?',
            mcqOptions: [
              { label: 'A', text: '`.0/27`, `.32/27`, `.64/27`, `.96/26`, `.160/26`.', isCorrect: false },
              { label: 'B', text: '`.0/26`, `.64/26`, `.128/27`, `.160/27`, `.192/27`.', isCorrect: true },
              { label: 'C', text: '`.0/26`, `.64/26`, `.128/26`, `.192/27`, `.224/27`.', isCorrect: false },
              { label: 'D', text: '`.0/25`, `.128/26`, `.192/27`, `.224/27`, `.240/27`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Quy tắc vàng VLSM: **cấp phát từ subnet có số host LỚN NHẤT xuống NHỎ NHẤT**!',
              '- **2 subnet 60 host:** $2^6 - 2 = 62 \\ge 60 \\implies h = 6 \\implies$ **`/26`** (Block size `64`): lấy ngay `192.168.1.0/26` (`.0–.63`) và `192.168.1.64/26` (`.64–.127`).',
              '- **3 subnet 30 host:** $2^5 - 2 = 30 \\ge 30 \\implies h = 5 \\implies$ **`/27`** (Block size `32`): nối tiếp từ `.128`: `192.168.1.128/27` (`.128–.159`), `192.168.1.160/27` (`.160–.191`), `192.168.1.192/27` (`.192–.223`).',
              'Kiểm tra tổng IP sử dụng: $64 + 64 + 32 + 32 + 32 = 224 \\le 256$ (còn dư 1 khối `.224/27`!).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Đáp án đúng: B — Bảng phân bổ VLSM tối ưu cho 192.168.1.0/24',
                headers: ['Subnet', 'Yêu cầu', 'Prefix & Block', 'Network ID', 'Dải Host khả dụng', 'Broadcast'],
                rows: [
                  ['Lớn 1', '60 host', '`/26` (64)', '`192.168.1.0/26`', '`.1 – .62` (62 host)', '`192.168.1.63`'],
                  ['Lớn 2', '60 host', '`/26` (64)', '`192.168.1.64/26`', '`.65 – .126` (62 host)', '`192.168.1.127`'],
                  ['Nhỏ 1', '30 host', '`/27` (32)', '`192.168.1.128/27`', '`.129 – .158` (30 host)', '`192.168.1.159`'],
                  ['Nhỏ 2', '30 host', '`/27` (32)', '`192.168.1.160/27`', '`.161 – .190` (30 host)', '`192.168.1.191`'],
                  ['Nhỏ 3', '30 host', '`/27` (32)', '`192.168.1.192/27`', '`.193 – .222` (30 host)', '`192.168.1.223`'],
                ],
                content:
                  '**Tại sao A sai nghiêm trọng?** Nếu chia `/27` trước đến `.95`, địa chỉ `.96` **KHÔNG chia hết cho 64** nên `192.168.1.96/26` là địa chỉ mạng **bất hợp lệ** (nằm giữa block `.64–.127`, gây chồng lấn với subnet `.64/27`!).',
              },
            ],
            pitfalls: [
              'Mọi địa chỉ mạng của khối Block size $B$ **bắt buộc phải chia hết cho $B$**! Chính vì thế VLSM luôn phải sắp xếp nhu cầu host giảm dần trước khi chia.',
            ],
          },
          {
            id: 'csc10008-review-ex31',
            title: '[exercise.pdf — Lưu ý tr. 3] Chia mạng thành số subnet không phải lũy thừa của 2',
            difficulty: 'basic',
            problem:
              'Cần chia mạng `192.168.10.0/24` thành **5 subnet** có kích thước bằng nhau. Số bit cần mượn ($n$), Prefix mới, tổng số subnet được tạo ra và số host khả dụng mỗi subnet lần lượt là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: '$n = 2$, Prefix `/26`, tạo `4` subnet (dùng tạm thiếu 1), `62` host/subnet.', isCorrect: false },
              { label: 'B', text: '$n = 3$, Prefix `/27`, tạo `8` subnet (dùng 5, dự phòng 3), `30` host/subnet.', isCorrect: true },
              { label: 'C', text: '$n = 5$, Prefix `/29`, tạo `32` subnet, `6` host/subnet.', isCorrect: false },
              { label: 'D', text: '$n = 3$, Prefix `/27`, tạo `5` subnet vừa khít, `50` host/subnet.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đọc trực tiếp Lưu ý cuối trang 3 `exercise.pdf`: $2^2 = 4 < 5$ (không đủ!) nên bắt buộc phải lấy **$n = 3$** ($2^3 = 8 \\ge 5$).',
              'Prefix mới $= 24 + 3 = /27$; tạo ra $8$ subnet (sử dụng 5, để dự phòng 3); số host mỗi subnet $= 2^{32-27} - 2 = 30$.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**B đúng:** Vì số subnet tạo ra khi chia đều luôn là lũy thừa của 2 ($2^n$), để đủ 5 subnet phải chọn $n = 3 \\implies 2^3 = 8$ subnet (`/27`, mỗi subnet có $2^5 - 2 = 30$ host), dùng 5 subnet và 3 subnet còn lại để dự phòng.',
                  '**A sai:** $2^2 = 4 < 5$ không đủ yêu cầu đề bài.',
                  '**C sai:** Nhầm số bit mượn $n$ bằng chính số subnet ($n = 5$).',
                  '**D sai:** Không thể tạo "5 subnet vừa khít" với 50 host khi chia đều bằng subnet mask.',
                ],
              },
            ],
            pitfalls: [
              'Bẫy rất hay gặp với người mới học: thấy "5 subnet" liền lấy $n = 5$ (nhầm $n$ với $2^n$)! Luôn giải bất phương trình $2^n \\ge K$ (với $K$ là số subnet cần).',
            ],
          },
          {
            id: 'csc10008-review-ex32',
            title: '[Ngoài trọng tâm KTHP] [MMT.pdf — Bài tập Định tuyến tĩnh R1–R2, tr. 25] Cấu hình bảng định tuyến cho LAN 1 và LAN 2',
            difficulty: 'medium',
            problem:
              'Cho sơ đồ mạng trong `MMT.pdf` (tr. 25): **LAN 1** (`192.168.7.0/24`) nối vào cổng `192.168.7.1/24` của **Router R1**; **Router R1** nối với **Router R2** qua đường mạng `172.29.50.0/24` với cổng R1 là `172.29.50.7/24` và cổng R2 là `172.29.50.8/24`; **LAN 2** (`192.168.8.0/24`) nối vào cổng `192.168.8.1/24` của **Router R2**. Dòng định tuyến tĩnh đúng cần cấu hình tại **R1** (để LAN 1 tới được LAN 2) và tại **R2** (để LAN 2 tới được LAN 1) là gì?',
            mcqOptions: [
              { label: 'A', text: 'Tại R1: Dest `192.168.8.0/24`, Out Interface `172.29.50.7`, Next Hop `172.29.50.8` · Tại R2: Dest `192.168.7.0/24`, Out Interface `172.29.50.8`, Next Hop `172.29.50.7`.', isCorrect: true },
              { label: 'B', text: 'Tại R1: Dest `192.168.8.0/24`, Out Interface `172.29.50.8`, Next Hop `172.29.50.7` · Tại R2: Dest `192.168.7.0/24`, Out Interface `172.29.50.7`, Next Hop `172.29.50.8`.', isCorrect: false },
              { label: 'C', text: 'Tại R1: Dest `192.168.7.0/24`, Out Interface `192.168.7.1`, Next Hop `192.168.8.1` · Tại R2: Dest `192.168.8.0/24`, Out Interface `192.168.8.1`, Next Hop `192.168.7.1`.', isCorrect: false },
              { label: 'D', text: 'Tại R1: Dest `192.168.8.2/24`, Out Interface `192.168.7.1`, Next Hop `172.29.50.8` · Tại R2: Dest `192.168.7.2/24`, Out Interface `192.168.8.1`, Next Hop `172.29.50.7`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đứng tại **R1**: mạng xa chưa kết nối trực tiếp là **LAN 2 (`192.168.8.0/24`)** (chú ý là địa chỉ **mạng**, không phải IP host `.2`!).',
              'Cổng đi ra khỏi R1 hướng tới R2 (`Out Interface`) phải là cổng thuộc **chính R1**: `172.29.50.7`; bước nhảy kế tiếp (`Next Hop`) phải là cổng vào của **R2**: `172.29.50.8`.',
              'Làm đối xứng hoàn toàn tại **R2**: đích `192.168.7.0/24`, Out Interface `172.29.50.8` (cổng của R2), Next Hop `172.29.50.7` (cổng của R1).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Đáp án đúng: A — Đối chiếu đúng nguyên bản bảng định tuyến R1 & R2 (MMT.pdf tr. 25)',
                headers: ['Router', 'Destination Network', 'Out Interface (Cổng ra của chính Router)', 'Next Hop (Cổng nhận của Router kế)'],
                rows: [
                  ['Tại R1', '`192.168.8.0/24`', '`172.29.50.7`', '`172.29.50.8`'],
                  ['Tại R2', '`192.168.7.0/24`', '`172.29.50.8`', '`172.29.50.7`'],
                ],
                content:
                  '**B sai** do đảo ngược `Out Interface` và `Next Hop`. **C sai** vì đặt mạng đích là mạng đã nối trực tiếp và đặt Next Hop không nằm trên cùng đường mạng kề `172.29.50.0/24`. **D sai** vì ghi IP máy lẻ (`.8.2`, `.7.2`) và sai cổng ra.',
              },
            ],
            pitfalls: [
              'Lỗi phổ biến nhất trong bài định tuyến là đảo `Out Interface` (IP cổng của **router mình đang cấu hình**) với `Next Hop` (IP cổng của **router hàng xóm** nằm cùng subnet kết nối trực tiếp!).',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc lòng bảng Subnet `/24` → `/30` (Mask, Block size, số host) và 6 mốc nhị phân `128, 192, 224, 240, 248, 252`.',
          'Thành thạo cả 2 kiểu chia subnet từ `exercise.pdf`: Kiểu 1 (từ số subnet $2^n \\ge K$) và Kiểu 2 (từ số host $2^h - 2 \\ge H$).',
          'Nhớ quy tắc VLSM: luôn sắp xếp các mạng con theo số host giảm dần trước khi gán block địa chỉ.',
          'Tính nhanh Network Address & Broadcast Address ở mọi prefix (`/17–/24` cắt octet 3, `/25–/30` cắt octet 4) mà không bị nhầm chỉ số subnet thứ $k$.',
          'Phân biệt chính xác IP Public, Private (`10/8`, `172.16/12`, `192.168/16`), Loopback (`127/8`) và Multicast (`224–239`).',
          '[Ngoài trọng tâm KTHP] Đọc bảng định tuyến tĩnh: phân biệt đúng `Destination Network`, `Out Interface` (cổng của mình) và `Next Hop` (cổng router kế).',
          'Hiểu rõ trường hợp số subnet không phải lũy thừa của 2 (phải làm tròn lên lũy thừa 2 gần nhất, phần thừa để dự phòng).',
        ],
        flashcards: [
          {
            id: 'csc10008-review-fc27',
            question: 'Nêu 3 dải địa chỉ IPv4 Private (RFC 1918), dải Loopback và dải Multicast?',
            answer: '**Private:** `10.0.0.0/8` (Class A), `172.16.0.0/12` (`172.16`–`172.31`, Class B), `192.168.0.0/16` (Class C). **Loopback:** `127.0.0.0/8`. **Multicast:** Class D `224.0.0.0 – 239.255.255.255`.',
            tag: 'IPv4',
          },
          {
            id: 'csc10008-review-fc28',
            question: 'Đọc nhanh Subnet Mask và số host khả dụng của `/25`, `/26`, `/27`, `/28`, `/29`, `/30`?',
            answer: '`/25`: `.128` (126 host) · `/26`: `.192` (62 host) · `/27`: `.224` (30 host) · `/28`: `.240` (14 host) · `/29`: `.248` (6 host) · `/30`: `.252` (2 host).',
            tag: 'Subnetting',
          },
          {
            id: 'csc10008-review-fc29',
            question: 'Nêu công thức tính nhanh `Block size` và số subnet khi biết số bit mượn $n$ & bit host $h$?',
            answer: '$h = 32 - \\text{prefix}$; tổng IP $= 2^h$; host khả dụng $= 2^h - 2$; số subnet $= 2^n$; $\\text{Block} = 256 - M_{\\text{octet}}$ (với $M_{\\text{octet}}$ là giá trị octet thú vị của mask, bằng $2^h$ khi $h < 8$).',
            tag: 'Công thức Subnet',
          },
          {
            id: 'csc10008-review-fc30',
            question: 'Tại sao chia VLSM bắt buộc phải cấp phát cho subnet có nhiều host nhất trước?',
            answer: 'Vì mọi địa chỉ Network ID của một khối có Block size $B$ **phải là bội số của $B$**. Cấp khối lớn trước đảm bảo các khối nhỏ nối tiếp phía sau luôn chia hết cho block nhỏ của nó mà không bị chồng lấn.',
            tag: 'VLSM',
          },
          {
            id: 'csc10008-review-fc31',
            question: 'Chia `172.16.0.0/16` thành `20` subnet (`exercise.pdf` Bài 3): cần mượn mấy bit, mask mới và block size là gì?',
            answer: '$2^4 = 16 < 20 \\le 2^5 = 32 \\implies$ mượn $n = 5$ bit $\\implies$ Prefix **`/21`** (`255.255.248.0`), Block size ở octet 3 là $256 - 248 = 8$.',
            tag: 'exercise.pdf',
          },
          {
            id: 'csc10008-review-fc32',
            question: 'Địa chỉ `172.100.112.4/19` (`MMT_OnThi_15Phut.pdf`) thuộc mạng nào, Broadcast và số host là bao nhiêu?',
            answer: 'Mask `255.255.224.0` (block 32 ở octet 3); `112 AND 224 = 96` $\\implies$ Mạng **`172.100.96.0`**, Broadcast **`172.100.127.255`**, số host $= 2^{13} - 2 = 8190$.',
            tag: 'Subnetting',
          },
          {
            id: 'csc10008-review-fc33',
            question: '[Ngoài trọng tâm KTHP] Trong bảng định tuyến tĩnh của Router R1 nối với R2, phân biệt `Out Interface` và `Next Hop`?',
            answer: '`Out Interface` là địa chỉ/cổng đi ra **của chính R1**; `Next Hop` là địa chỉ IP cổng đi vào **của router kế tiếp (R2)** trên cùng liên kết vật lý.',
            tag: 'Định tuyến tĩnh [Ngoài KTHP]',
          },
          {
            id: 'csc10008-review-fc34',
            question: 'Ý nghĩa đặc biệt của prefix `/31` và `/32` trong `MMT_OnThi_15Phut.pdf` tr. 2?',
            answer: '`/31` (`255.255.255.254`): dùng cho liên kết **point-to-point** với **2 host** theo RFC 3021 (không cần network/broadcast). `/32` (`255.255.255.255`): định danh duy nhất **1 host** (*host route*).',
            tag: 'CIDR',
          },
        ],
      },
      {
        id: 'CSC10008-review-t5',
        title:
          'Ngân hàng Bài tập Tính toán Trắc nghiệm — Hiệu năng Mạng, HTTP/P2P, TCP, Phân mảnh IPv4, Checksum & Mã Hamming',
        summary:
          'Hệ thống bài tập tính toán trắc nghiệm áp dụng trực tiếp bộ công thức từ MMT_OnThi_15Phut.pdf, Tong_hop và MMT.pdf (Chuyên đề 04–07): tính Nodal Delay & bẫy Byte/bit, Throughput nút cổ chai & Circuit vs Packet Switching, HTTP Non-persistent vs Persistent RTT, phân phối file CS vs P2P, truy vết TCP Seq/Ack, phân mảnh IPv4, Checksum bù 1 và Mã Hamming.',
        keywords: [
          'transmission delay',
          'propagation delay',
          'throughput',
          'circuit vs packet',
          'http rtt',
          'p2p vs client-server',
          'tcp seq ack',
          'ipv4 fragmentation',
          'fragment offset',
          'checksum bù 1',
          'hamming code',
          'syndrome',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Bộ Công thức Hiệu năng, HTTP & Phân phối File (MMT_OnThi_15Phut.pdf tr. 1 & Tong_hop Phần 2)',
            formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{L}{R}, \qquad d_{\text{prop}} = \frac{d}{s}, \qquad \text{Throughput} = \min\!\left(R_s,\, R_c,\, \frac{R}{N}\right) \\
T_{\text{non-pers, seq}} &= (1 + k) \cdot \left(2\cdot\text{RTT} + \frac{L}{R}\right), \qquad T_{\text{pers, non-pipe}} = 2\cdot\text{RTT} + k\cdot\text{RTT} + T_{\text{file}} \\
D_{\text{CS}} &= \max\!\left\{\frac{NF}{u_s},\, \frac{F}{d_{\min}}\right\}, \qquad D_{\text{P2P}} = \max\!\left\{\frac{F}{u_s},\, \frac{F}{d_{\min}},\, \frac{NF}{u_s + \sum_{i=1}^{N} u_i}\right\}
\end{aligned}`,
            condition: String.raw`Với trang web gồm 1 tệp HTML gốc và $k$ đối tượng (ảnh) nhúng: trong Non-persistent tuần tự, mỗi đối tượng mở 1 kết nối TCP mới ($1\text{ RTT}$ bắt tay + $1\text{ RTT}$ request/response); trong Persistent không pipelining, chỉ tốn $1\text{ RTT}$ mở TCP chung ban đầu rồi mỗi đối tượng tốn $1\text{ RTT}$ nhận.`,
          },
          {
            type: 'formula',
            title: '2. Bộ Công thức TCP, Phân mảnh IPv4, Checksum & Mã Hamming (MMT.pdf tr. 21–29)',
            formula: String.raw`\begin{aligned}
\text{NextAck} &= \text{Seq} + \text{PayloadLen} + \text{flag}_{\text{SYN/FIN}} \\
\text{MaxData}_{\text{frag}} &= 8 \cdot \left\lfloor \frac{\text{MTU} - H_{\text{IP}}}{8} \right\rfloor, \qquad \text{Offset}_i = \frac{\text{StartByte}_i}{8} \\
\text{Checksum} &= \overline{\text{WrapSum}(W_1, W_2, \dots, W_m)}, \qquad 2^p \ge d + p + 1
\end{aligned}`,
            condition: String.raw`Trong IPv4 chuẩn không có Options, $H_{\text{IP}} = 20\text{ B}$; dữ liệu mỗi mảnh (trừ mảnh cuối) phải là **bội của $8\text{ B}$** vì trường Fragment Offset tính theo đơn vị 8 byte. Trong Checksum bù 1, bit tràn (carry) được cộng vòng lại vào bit LSB trước khi đảo toàn bộ bit (bù 1). Trong Mã Hamming, $d$ là số bit dữ liệu và $p$ là số bit kiểm tra đặt tại các vị trí $2^0, 2^1, 2^2, \dots$`,
          },
          {
            type: 'table',
            title: '3. Bảng Đổi Đơn vị & Hằng số Bẫy Tính toán Trắc nghiệm',
            headers: ['Đại lượng', 'Quy chuẩn tính mạng máy tính', 'Bẫy thường gặp cần tránh'],
            rows: [
              ['Kích thước gói ($L$)', '$1\\text{ Byte} = 8\\text{ bit}$; $100\\text{ KB} = 800\\text{ Kbit} = 8 \\times 10^5\\text{ bit}$', 'Quên nhân $8$ khi đề cho `Byte/KB/MB` còn tốc độ $R$ cho `bps/Mbps`'],
              ['Tốc độ truyền ($R$)', '$1\\text{ Kbps} = 10^3\\text{ bit/s}$; $1\\text{ Mbps} = 10^6\\text{ bit/s}$; $1\\text{ Gbps} = 10^9\\text{ bit/s}$', 'Nhầm hệ số $10^3$ (truyền thông) hoặc đổi sai `s` $\\leftrightarrow$ `ms` ($1\\text{ s} = 1000\\text{ ms}$)'],
              ['Vận tốc lan truyền ($s$)', 'Cáp đồng / cáp quang: $s \\approx 2 \\times 10^8\\text{ m/s}$; không khí/vệ tinh: $3 \\times 10^8\\text{ m/s}$', 'Quên đổi khoảng cách `km` $\\to$ `m` ($1\\text{ km} = 10^3\\text{ m}$) trước khi chia $s$'],
              ['IPv4 Fragment Offset', 'Đơn vị là **khối 8 byte** ($\\text{Offset} = \\text{StartByte} / 8$)', 'Ghi trực tiếp vị trí byte (ví dụ `1480`) thay vì chia 8 (`185`)!'],
              ['Cờ TCP `SYN` / `FIN` / `ACK`', '`SYN` và `FIN` tốn **1** số thứ tự; gói `ACK` thuần (`Len = 0`) tốn **0**', 'Tăng nhầm `Seq` thêm 1 sau gói `ACK` rỗng của bước 3 bắt tay!'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc 3 giây "Kiểm tra Đơn vị" trước khi bấm máy tính',
              content:
                '[Gợi ý tư duy] Trước khi nhân chia bất kỳ bài toán hiệu năng nào, hãy viết nhanh 2 vạch đổi đơn vị ra nháp:\n' +
                '- $L$ đã là **bit** chưa? (Nếu thấy chữ `B`, `KB`, `MB` in hoa $\\implies$ **nhân ngay 8**!).\n' +
                '- $d$ đã là **mét** và kết quả hỏi **ms** hay **s**? (Với $s = 2 \\times 10^8\\text{ m/s}$, mẹo siêu tốc: **cứ $200\\text{ km}$ tương ứng đúng $1\\text{ ms}$** trễ lan truyền, nên $2000\\text{ km} = 10\\text{ ms}$!).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo giải nhanh Checksum bù 1 và Syndrome của Mã Hamming',
              content:
                '[Gợi ý tư duy]\n' +
                '- **Checksum bù 1:** Nếu phép cộng nhị phân $k$-bit tạo bit nhớ $1$ ở bên trái (tràn bit thứ $k+1$), **đừng vứt bỏ** — kéo số $1$ đó xuống cộng vào cột cuối cùng (wrap-around), sau đó **đảo hết `0 ↔ 1`** để lấy Checksum. Khi kiểm tra bên nhận, tổng cuối phải là **toàn bit `1`**.\n' +
                '- **Dò lỗi 1 bit trong Mã Hamming (Even Parity):** Tính các bit kiểm tra $c_1$ (vị trí lẻ $1,3,5,7$), $c_2$ ($2,3,6,7$), $c_4$ ($4,5,6,7$). Nếu nhóm nào có số bit 1 là **lẻ** thì ghi `1` (lỗi), chẵn ghi `0` (đúng). Ghép ngược thành số nhị phân $(c_4 c_2 c_1)_2$ $\\implies$ **ra ngay chỉ số vị trí bit bị sai**!',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Kiểm tra chéo 2 quy tắc bất biến khi làm trắc nghiệm Phân mảnh IPv4',
              items: [
                '**Bất biến 1 (Tổng Payload):** Cộng `Payload` (tức `Total Length - 20`) của tất cả các mảnh lại phải bằng **chính xác Payload gốc** (`Total Length gốc - 20`).',
                '**Bất biến 2 (Offset & Cờ MF):** Mảnh đầu tiên luôn có `Offset = 0`; mảnh cuối cùng luôn có `MF = 0` (tất cả mảnh trước đó có `MF = 1`); và `Offset` của mảnh kế tiếp luôn bằng `(StartByte mảnh trước + Payload mảnh trước) / 8`.',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho kích thước gói tin $L$ (Byte/KB), băng thông $R$ (Mbps), khoảng cách $d$ (km) và tốc độ tín hiệu $s$.',
              method: 'Đổi $L$ sang **bit** ($\\times 8$), $d$ sang **m** ($\\times 10^3$), tính $d_{\\text{trans}} = L/R$ và $d_{\\text{prop}} = d/s$, chú ý đổi sang `ms` ($\\times 10^3$).',
            },
            {
              signal: 'Đề cho tốc độ server $R_s$, client $R_c$, đường trục $R$ chia cho $N$ luồng và hỏi Throughput trung bình mỗi kết nối.',
              method: 'Áp dụng công thức nút cổ chai: $\\text{Throughput} = \\min(R_s, R_c, R/N)$.',
            },
            {
              signal: 'Đề cho gói IPv4 lớn (ví dụ 4000 B, header 20 B) đi qua link có `MTU = 1500 B`.',
              method: 'Tính payload gốc $= 4000 - 20 = 3980\\text{ B}$; max payload mỗi mảnh $= \\lfloor (1500 - 20)/8 \\rfloor \\times 8 = 1480\\text{ B}$ $\\to$ chia đều từng khối $1480\\text{ B}$, mảnh cuối lấy phần dư rồi cộng lại $20\\text{ B}$ header.',
            },
            {
              signal: 'Đề cho chuỗi bit nhận được theo Mã Hamming (Even/Odd Parity) và hỏi bit nào bị lỗi, hoặc hỏi số bit parity $p$ cần thêm cho $d$ bit dữ liệu.',
              method: 'Tìm $p$: giải $2^p \\ge d + p + 1$. Tìm bit lỗi: tính từng bit kiểm tra $c_1, c_2, c_4, \\dots$ rồi ghép thành số nhị phân $(\\dots c_4 c_2 c_1)_2$ ra ngay vị trí bit cần lật.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-review-ex33',
            title: '[Gợi ý tư duy] Tính d_trans và d_prop với bẫy đổi đơn vị Byte sang bit (MMT_OnThi_15Phut.pdf)',
            difficulty: 'basic',
            problem:
              'Một gói tin có kích thước $L = 100\\text{ KB}$ (quy ước truyền thông $1\\text{ KB} = 1000\\text{ Bytes}$, $1\\text{ Byte} = 8\\text{ bit}$) được truyền qua một liên kết dài $d = 2000\\text{ km}$ có tốc độ truyền $R = 10\\text{ Mbps}$ ($10^7\\text{ bit/s}$) và tốc độ lan truyền tín hiệu $s = 2 \\times 10^8\\text{ m/s}$. Giá trị của $(d_{\\text{trans}},\\ d_{\\text{prop}})$ và tổng $d_{\\text{trans}} + d_{\\text{prop}}$ lần lượt là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: '$d_{\\text{trans}} = 10\\text{ ms}$, $d_{\\text{prop}} = 10\\text{ ms}$, tổng $= 20\\text{ ms}$.', isCorrect: false },
              { label: 'B', text: '$d_{\\text{trans}} = 80\\text{ ms}$, $d_{\\text{prop}} = 10\\text{ ms}$, tổng $= 90\\text{ ms}$.', isCorrect: true },
              { label: 'C', text: '$d_{\\text{trans}} = 80\\text{ ms}$, $d_{\\text{prop}} = 100\\text{ ms}$, tổng $= 180\\text{ ms}$.', isCorrect: false },
              { label: 'D', text: '$d_{\\text{trans}} = 10\\text{ ms}$, $d_{\\text{prop}} = 80\\text{ ms}$, tổng $= 90\\text{ ms}$.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra ngay Bẫy số 1 của `MMT_OnThi_15Phut.pdf`: $100\\text{ KB} = 100 \\times 8 = 800\\text{ Kbit} = 800{,}000\\text{ bit}$!',
              'Tính $d_{\\text{trans}} = L / R = 8 \\times 10^5 / 10^7 = 0.08\\text{ s} = 80\\text{ ms}$ (loại ngay A và D — đây là bẫy quên nhân 8 hoặc đảo tên!).',
              'Đổi $d = 2000\\text{ km} = 2 \\times 10^6\\text{ m}$ $\\implies d_{\\text{prop}} = d / s = (2 \\times 10^6) / (2 \\times 10^8) = 0.01\\text{ s} = 10\\text{ ms}$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Đáp án đúng: B ($80\\text{ ms},\\ 10\\text{ ms}$, tổng $90\\text{ ms}$)',
                formula: String.raw`\begin{aligned}
L &= 100\text{ KB} = 100 \times 10^3 \times 8 = 8 \times 10^5\text{ bit} \\
d_{\text{trans}} &= \frac{L}{R} = \frac{8 \times 10^5}{10 \times 10^6} = 0.08\text{ s} = 80\text{ ms} \\
d_{\text{prop}} &= \frac{d}{s} = \frac{2000 \times 10^3}{2 \times 10^8} = 0.01\text{ s} = 10\text{ ms} \\
d_{\text{trans}} + d_{\text{prop}} &= 80 + 10 = 90\text{ ms}
\end{aligned}`,
                condition: String.raw`**A sai** vì quên nhân $8$ (để $L = 100{,}000$ nên ra $10\text{ ms}$); **C sai** dấu thập phân khi tính $d_{\text{prop}}$; **D sai** vì tráo đổi tên $d_{\text{trans}}$ và $d_{\text{prop}}$.`,
              },
            ],
            pitfalls: [
              'Đáp án nhiễu A ($10\\text{ ms}$) luôn có mặt trong đề thi trắc nghiệm để bẫy thí sinh quên nhân $8$ từ Byte sang bit!',
            ],
          },
          {
            id: 'csc10008-review-ex34',
            title: '[MMT_OnThi_15Phut.pdf — tr. 1] Throughput nút cổ chai & Bài toán Circuit vs Packet Switching',
            difficulty: 'basic',
            problem:
              'Xét hai bài toán hiệu năng tiêu biểu trong `MMT_OnThi_15Phut.pdf` (tr. 1):\n' +
              '1. Có $10$ kết nối tải file đồng thời chia sẻ một đường trục chung có băng thông $R = 100\\text{ Mbps}$; tốc độ đường vào từ server là $R_s = 20\\text{ Mbps}$ và đường ra tới mỗi client là $R_c = 15\\text{ Mbps}$. Throughput trung bình mỗi kết nối là bao nhiêu?\n' +
              '2. Một liên kết `1 Gb/s` phục vụ người dùng cần `100 Mb/s` khi hoạt động (nhưng mỗi người chỉ active `10%` thời gian). Mạng **Circuit Switching** hỗ trợ tối đa bao nhiêu user so với **Packet Switching** (xác suất nghẽn $< 0.0004$)?',
            mcqOptions: [
              { label: 'A', text: '(1) `15 Mbps`; (2) Circuit tối đa `35` user, Packet tối đa `10` user.', isCorrect: false },
              { label: 'B', text: '(1) `10 Mbps`; (2) Circuit tối đa `10` user, Packet hỗ trợ được `35` user.', isCorrect: true },
              { label: 'C', text: '(1) `20 Mbps`; (2) Circuit tối đa `10` user, Packet tối đa `10` user.', isCorrect: false },
              { label: 'D', text: '(1) `100 Mbps`; (2) Circuit tối đa `100` user, Packet hỗ trợ `350` user.', isCorrect: false },
            ],
            thinkingSteps: [
              'Phần (1): áp dụng công thức nút cổ chai $\\text{Throughput} = \\min(R_s,\\ R_c,\\ R/10) = \\min(20,\\ 15,\\ 100/10) = \\min(20,\\ 15,\\ 10) = 10\\text{ Mbps}$!',
              'Phần (2): với Circuit Switching, mỗi user chiếm cố định `100 Mb/s` trên link `1 Gb/s` (`1000 Mb/s`) $\\implies$ tối đa $1000/100 = 10$ user. Với Packet Switching (active `10%`), con số chuẩn kinh điển trong `MMT_OnThi_15Phut.pdf` tr. 1 là **`35` user**!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đáp án đúng: B',
                items: [
                  '**Phần (1):** Đường trục $R = 100\\text{ Mbps}$ chia đều cho $10$ kết nối chỉ còn $R/10 = 10\\text{ Mbps}$, nhỏ hơn cả $R_s = 20\\text{ Mbps}$ và $R_c = 15\\text{ Mbps}$. Nút cổ chai nằm ở đường trục chung $\\implies \\text{Throughput} = 10\\text{ Mbps}$.',
                  '**Phần (2):** Circuit Switching cấp cố định `100 Mb/s` nên chỉ chứa được tối đa `10` user; Packet Switching tận dụng ghép kênh thống kê (mỗi user chỉ active $p = 0.1$) nên hỗ trợ tới **`35` user** (gấp $3.5$ lần) trong khi xác suất có $>10$ user cùng phát chỉ là $\\sum_{k=11}^{35} C_{35}^k (0.1)^k (0.9)^{35-k} \\approx 0.0004$.',
                ],
              },
            ],
            pitfalls: [
              'Nhớ kỹ con số **`10 user vs 35 user`** ở hạng mục cuối bảng "12 con số phải thuộc" của `MMT_OnThi_15Phut.pdf` — câu hỏi này xuất hiện rất thường xuyên trong đề thi trắc nghiệm Kurose–Ross!',
            ],
          },
          {
            id: 'csc10008-review-ex35',
            title: '[Gợi ý tư duy] Tính thời gian tải trang Web: Non-persistent HTTP vs Persistent HTTP',
            difficulty: 'medium',
            problem:
              'Một trang web gồm **1 tệp HTML gốc** và **5 tệp ảnh nhúng nhỏ** (bỏ qua thời gian truyền file $L/R$ và thời gian phân giải DNS). Biết $\\text{RTT} = 20\\text{ ms}$. Tổng thời gian tải xong toàn bộ trang web bằng **Non-persistent HTTP (tuần tự, không mở kết nối song song)** và bằng **Persistent HTTP (không pipelining)** lần lượt là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: 'Non-persistent: `200 ms`; Persistent: `120 ms`.', isCorrect: false },
              { label: 'B', text: 'Non-persistent: `240 ms`; Persistent: `140 ms`.', isCorrect: true },
              { label: 'C', text: 'Non-persistent: `120 ms`; Persistent: `140 ms`.', isCorrect: false },
              { label: 'D', text: 'Non-persistent: `240 ms`; Persistent: `40 ms`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đếm tổng số đối tượng cần tải: `1` tệp HTML + `5` tệp ảnh = **`6` đối tượng** (rất dễ quên cộng tệp HTML gốc!).',
              '- **Non-persistent HTTP (tuần tự):** mỗi đối tượng tốn $2\\cdot\\text{RTT}$ (1 RTT mở TCP + 1 RTT tải object) $\\implies 6 \\times 2\\cdot\\text{RTT} = 12\\cdot\\text{RTT} = 12 \\times 20 = 240\\text{ ms}$.',
              '- **Persistent HTTP (không pipelining):** tốn $1\\cdot\\text{RTT}$ mở duy nhất 1 kết nối TCP chung, rồi tải lần lượt 6 đối tượng (mỗi đối tượng $1\\cdot\\text{RTT}$) $\\implies (1 + 6)\\cdot\\text{RTT} = 7\\cdot\\text{RTT} = 7 \\times 20 = 140\\text{ ms}$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Đáp án đúng: B (`240 ms` và `140 ms`)',
                formula: String.raw`\begin{aligned}
T_{\text{non-pers}} &= (1 + 5) \times 2\cdot\text{RTT} = 12 \times 20\text{ ms} = 240\text{ ms} \\
T_{\text{pers, non-pipe}} &= 1\cdot\text{RTT}_{\text{TCP}} + (1 + 5)\cdot\text{RTT}_{\text{obj}} = 7 \times 20\text{ ms} = 140\text{ ms}
\end{aligned}`,
                condition: String.raw`Mở rộng: nếu **Persistent HTTP CÓ Pipelining** (gửi dồn cả 5 request ảnh cùng lúc sau khi đọc HTML), thời gian giảm xuống chỉ còn $1\cdot\text{RTT}_{\text{TCP}} + 1\cdot\text{RTT}_{\text{HTML}} + 1\cdot\text{RTT}_{\text{5 imgs}} = 3\cdot\text{RTT} = 60\text{ ms}$.`,
              },
            ],
            pitfalls: [
              'Hai bẫy cực phổ biến: (1) Quên tính tệp HTML gốc nên nhân với `5` thay vì `6` (ra `200 ms` và `120 ms` như đáp án A); (2) Nhầm Persistent không pipelining với Persistent có pipelining!',
            ],
          },
          {
            id: 'csc10008-review-ex36',
            title: '[Gợi ý tư duy] Thời gian phân phối file tối thiểu: Client–Server vs P2P (MMT_OnThi_15Phut.pdf)',
            difficulty: 'medium',
            problem:
              'Một máy chủ có tốc độ tải lên $u_s = 30\\text{ Mbps}$ cần phân phối một tệp kích thước $F = 1200\\text{ Mbit}$ đến $N = 90$ máy khách (peers). Mỗi peer có tốc độ tải xuống $d_i = d_{\\min} = 4\\text{ Mbps}$ và tốc độ tải lên $u_i = 1\\text{ Mbps}$. Thời gian phân phối tối thiểu theo kiến trúc **Client–Server ($D_{\\text{CS}}$)** và **P2P ($D_{\\text{P2P}}$)** lần lượt là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: '$D_{\\text{CS}} = 300\\text{ s}$ và $D_{\\text{P2P}} = 300\\text{ s}$.', isCorrect: false },
              { label: 'B', text: '$D_{\\text{CS}} = 3600\\text{ s}$ và $D_{\\text{P2P}} = 300\\text{ s}$.', isCorrect: false },
              { label: 'C', text: '$D_{\\text{CS}} = 3600\\text{ s}$ và $D_{\\text{P2P}} = 900\\text{ s}$.', isCorrect: true },
              { label: 'D', text: '$D_{\\text{CS}} = 1200\\text{ s}$ và $D_{\\text{P2P}} = 900\\text{ s}$.', isCorrect: false },
            ],
            thinkingSteps: [
              'Áp dụng đúng 2 công thức dòng cuối của mục "Công thức trong 5 dòng" (`MMT_OnThi_15Phut.pdf` tr. 1):',
              '- $D_{\\text{CS}} = \\max\\{NF/u_s,\\ F/d_{\\min}\\} = \\max\\{90 \\times 1200 / 30,\\ 1200 / 4\\} = \\max\\{3600,\\ 300\\} = 3600\\text{ s}$.',
              '- $D_{\\text{P2P}} = \\max\\{F/u_s,\\ F/d_{\\min},\\ NF / (u_s + N u_i)\\}$:',
              '  + $F/u_s = 1200/30 = 40\\text{ s}$; $F/d_{\\min} = 1200/4 = 300\\text{ s}$;',
              '  + $NF / (u_s + N u_i) = (90 \\times 1200) / (30 + 90 \\times 1) = 108000 / 120 = 900\\text{ s}$.',
              '  + Lấy $\\max\\{40,\\ 300,\\ 900\\} = 900\\text{ s}$!',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Đáp án đúng: C ($D_{\\text{CS}} = 3600\\text{ s}$, $D_{\\text{P2P}} = 900\\text{ s}$)',
                formula: String.raw`\begin{aligned}
D_{\text{CS}} &= \max\!\left\{\frac{90 \times 1200}{30},\, \frac{1200}{4}\right\} = \max\{3600,\, 300\} = 3600\text{ s} \\
D_{\text{P2P}} &= \max\!\left\{\frac{1200}{30},\, \frac{1200}{4},\, \frac{90 \times 1200}{30 + 90 \times 1}\right\} = \max\{40,\, 300,\, 900\} = 900\text{ s}
\end{aligned}`,
                condition: String.raw`Nhờ đóng góp băng thông upload của 90 peer ($+90\text{ Mbps}$), thời gian phân phối P2P giảm $4$ lần so với Client–Server (và tăng rất chậm khi $N$ lớn).`,
              },
            ],
            pitfalls: [
              'Nhiều thí sinh quên hạng tử thứ 3 $\\dfrac{NF}{u_s + \\sum u_i}$ trong $D_{\\text{P2P}}$ nên chọn nhầm B ($300\\text{ s}$)! Luôn phải lấy **$\\max$ của đủ cả 3 đại lượng**.',
            ],
          },
          {
            id: 'csc10008-review-ex37',
            title: '[Gợi ý tư duy] Truy vết TCP Sequence Number và Acknowledgment Number sau 3-Way Handshake',
            difficulty: 'medium',
            problem:
              'Client thiết lập kết nối TCP tới Server với $\\text{ISN}_{\\text{Client}} = 100$ và $\\text{ISN}_{\\text{Server}} = 500$. Sau khi hoàn tất bắt tay 3 bước:\n' +
              '- Gói 4: Client gửi segment chứa **$80\\text{ bytes}$** dữ liệu tới Server.\n' +
              '- Gói 5: Server nhận đủ và lập tức gửi phản hồi (piggybacked ACK) chứa **$120\\text{ bytes}$** dữ liệu về Client.\n' +
              'Bộ giá trị `(Seq, Ack)` của **Gói 4 (Client → Server)** và **Gói 5 (Server → Client)** lần lượt là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: 'Gói 4: `(Seq = 102, Ack = 501)`; Gói 5: `(Seq = 501, Ack = 182)`.', isCorrect: false },
              { label: 'B', text: 'Gói 4: `(Seq = 101, Ack = 501)`; Gói 5: `(Seq = 501, Ack = 181)`.', isCorrect: true },
              { label: 'C', text: 'Gói 4: `(Seq = 101, Ack = 501)`; Gói 5: `(Seq = 501, Ack = 180)`.', isCorrect: false },
              { label: 'D', text: 'Gói 4: `(Seq = 100, Ack = 500)`; Gói 5: `(Seq = 500, Ack = 180)`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Truy vết 3 gói bắt tay: (1) Client `SYN`: `Seq = 100`; (2) Server `SYN-ACK`: `Seq = 500, Ack = 101`; (3) Client `ACK` thuần (`Len = 0`): `Seq = 101, Ack = 501`.',
              'Quy tắc vàng: gói `ACK` thuần ở bước 3 **KHÔNG tiêu tốn số thứ tự**, nên **Gói 4** (Client gửi 80 byte) vẫn bắt đầu từ **`Seq = 101`**, `Ack = 501` (mang các byte từ `101` đến `180`).',
              '**Gói 5** (Server trả lời): Server vẫn bắt đầu dữ liệu ở **`Seq = 501`** (do `SYN` tốn 1), và mong đợi byte kế tiếp sau byte `180` là **`Ack = 101 + 80 = 181`**!',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Đáp án đúng: B — Bảng truy vết 5 gói TCP',
                headers: ['Gói', 'Chiều', 'Flags', 'Seq', 'Ack', 'Len', 'Giải thích'],
                rows: [
                  ['1', 'Client → Server', '`SYN`', '`100`', '—', '0', 'ISN Client = 100 (`SYN` tốn 1 số thứ tự)'],
                  ['2', 'Server → Client', '`SYN, ACK`', '`500`', '`101`', '0', 'ISN Server = 500; `Ack = 100 + 1`'],
                  ['3', 'Client → Server', '`ACK`', '`101`', '`501`', '0', '`Ack = 500 + 1`; ACK thuần tốn 0 số thứ tự'],
                  ['4', 'Client → Server', '`ACK, PSH`', '**`101`**', '**`501`**', '80', 'Dữ liệu gồm 80 byte: từ byte `101` đến `180`'],
                  ['5', 'Server → Client', '`ACK, PSH`', '**`501`**', '**`181`**', '120', '`Ack = 101 + 80 = 181`; gửi byte `501` đến `620`'],
                ],
                content:
                  '**A sai** vì tăng nhầm `Seq` lên `102` sau gói ACK rỗng bước 3. **C sai** vì đặt `Ack = 180` (byte cuối) thay vì `181` (byte kế tiếp đang mong chờ). **D sai** vì quên `SYN` tốn 1 số thứ tự.',
              },
            ],
            pitfalls: [
              'Đừng bao giờ cộng thêm 1 cho gói `ACK` không mang dữ liệu ở bước 3! Chỉ có cờ `SYN`, cờ `FIN` (mỗi cờ +1) và số byte payload (`+Len`) mới làm tăng `Seq`.',
            ],
          },
          {
            id: 'csc10008-review-ex38',
            title: '[Gợi ý tư duy] Phân mảnh IPv4 Datagram (4000 bytes qua liên kết MTU = 1500 bytes)',
            difficulty: 'hard',
            problem:
              'Một gói IPv4 Datagram có **Total Length = `4000 bytes`** (trong đó IP Header chuẩn dài `20 bytes`, không có Options, phần dữ liệu dài `3980 bytes`) đi qua một liên kết Ethernet có **`MTU = 1500 bytes`**. Gói này bị chia thành mấy mảnh, và bộ `(Total Length, MF, Fragment Offset)` của **mảnh thứ 2** và **mảnh thứ 3** lần lượt là gì?',
            mcqOptions: [
              { label: 'A', text: '`3` mảnh · Mảnh 2: `(1500, MF=1, Offset=1480)` · Mảnh 3: `(1040, MF=0, Offset=2960)`.', isCorrect: false },
              { label: 'B', text: '`3` mảnh · Mảnh 2: `(1500, MF=1, Offset=185)` · Mảnh 3: `(1040, MF=0, Offset=370)`.', isCorrect: true },
              { label: 'C', text: '`3` mảnh · Mảnh 2: `(1500, MF=1, Offset=185)` · Mảnh 3: `(1020, MF=0, Offset=370)`.', isCorrect: false },
              { label: 'D', text: '`3` mảnh · Mảnh 2: `(1500, MF=0, Offset=185)` · Mảnh 3: `(1040, MF=1, Offset=370)`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Payload gốc $= 4000 - 20 = 3980\\text{ bytes}$.',
              'Payload tối đa mỗi mảnh $\\le \\text{MTU} - 20 = 1480\\text{ bytes}$. Kiểm tra $1480 / 8 = 185$ (chia hết hoàn toàn cho 8!) $\\implies$ mỗi mảnh đầu mang tối đa `1480 bytes` payload.',
              'Chia `3980 bytes` thành 3 mảnh: Mảnh 1 (`1480 B`, byte `0..1479`), Mảnh 2 (`1480 B`, byte `1480..2959`), Mảnh 3 (`3980 - 2960 = 1020 B`, byte `2960..3979`).',
              'Cộng lại `20 B` IP Header cho mỗi mảnh để ra `Total Length`: `1500`, `1500`, **`1040`**! Chia byte đầu cho **`8`** để ra `Offset`: `0`, **`185`**, **`370`**! Mảnh cuối có **`MF = 0`**.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Đáp án đúng: B — Bảng thông số 3 mảnh IPv4',
                headers: ['Mảnh', 'Payload (bytes)', 'Total Length (+20B hdr)', 'MF', 'Byte đầu', 'Fragment Offset (chia 8)'],
                rows: [
                  ['Mảnh 1', '`1480`', '`1500`', '`1`', '`0`', '$0 / 8 = 0$'],
                  ['Mảnh 2', '`1480`', '**`1500`**', '**`1`**', '`1480`', '**$1480 / 8 = 185$**'],
                  ['Mảnh 3 (cuối)', '`1020`', '**`1040`**', '**`0`**', '`2960`', '**$2960 / 8 = 370$**'],
                ],
                content:
                  '**A sai** vì quên chia `Offset` cho 8 (ghi `1480`, `2960`). **C sai** vì quên cộng `20 bytes` IP Header cho `Total Length` của mảnh 3 (`1020` là payload, không phải Total Length). **D sai** vì đảo ngược cờ `MF` giữa mảnh 2 và mảnh cuối.',
              },
            ],
            pitfalls: [
              'Ba bẫy kinh điển gói gọn trong cùng một bài: (1) Quên chia `Offset` cho 8; (2) Quên cộng `20 B` header vào `Total Length` của mảnh cuối; (3) Ghi nhầm `MF = 1` ở mảnh cuối!',
            ],
          },
          {
            id: 'csc10008-review-ex39',
            title: '[Gợi ý tư duy] Tính Checksum bù 1 có cộng tràn Wrap-around (MMT.pdf tr. 29)',
            difficulty: 'medium',
            problem:
              'Áp dụng quy trình tính **Checksum bù 1 (1\'s complement)** trong `MMT.pdf` (tr. 29) cho hai đoạn dữ liệu 8-bit: $W_1 = \\texttt{11001010}_2$ và $W_2 = \\texttt{10101101}_2$. Giá trị **Checksum 8-bit** được gửi kèm đi là chuỗi bit nào?',
            mcqOptions: [
              { label: 'A', text: '`01111000`', isCorrect: false },
              { label: 'B', text: '`10001000`', isCorrect: false },
              { label: 'C', text: '`10000111`', isCorrect: true },
              { label: 'D', text: '`11111111`', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Cộng nhị phân): $11001010_2 + 10101101_2 = 1\\,01110111_2$ (có bit tràn `1` ở vị trí thứ 9; kiểm tra thập phân: $202 + 173 = 375 = 256 + 119$).',
              'Bước 2 (Cộng tràn wrap-around): lấy 8 bit thấp `01110111` cộng thêm bit tràn `1` $\\implies$ `01111000` ($119 + 1 = 120$).',
              'Bước 3 (Lấy phần bù 1 — đảo tất cả bit `0 ↔ 1`): đảo `01111000` $\\implies$ **`10000111`**!',
              'Kiểm tra nhanh tại bên nhận: `01111000 + 10000111 = 11111111` (toàn bit 1 $\\implies$ chính xác 100%!).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Đáp án đúng: C (`10000111`)',
                formula: String.raw`\begin{aligned}
W_1 + W_2 &= 11001010_2 + 10101101_2 = \mathbf{1}\,01110111_2 \\
\text{WrapSum} &= 01110111_2 + 1_2 = 01111000_2 \\
\text{Checksum} &= \overline{01111000_2} = 10000111_2
\end{aligned}`,
                condition: String.raw`**A sai** vì quên bước lấy bù 1 (để nguyên tổng ` + '`01111000`' + String.raw`); **B sai** vì quên cộng bit tràn wrap-around (đảo ngay ` + '`01110111`' + String.raw` ra ` + '`10001000`' + String.raw`); **D sai** vì ` + '`11111111`' + String.raw` là tổng kiểm chứng ở bên nhận, không phải bản thân Checksum.`,
              },
            ],
            pitfalls: [
              'Mẹo bấm máy kiểm tra cực nhanh trong phòng thi trắc nghiệm: đổi 2 số 8-bit sang thập phân ($202 + 173 = 375$), vì $\\ge 256$ nên lấy $375 - 256 + 1 = 120$, rồi lấy $255 - 120 = 135 = 128 + 4 + 2 + 1 = \\texttt{10000111}_2$!',
            ],
          },
          {
            id: 'csc10008-review-ex40',
            title: '[Gợi ý tư duy] Mã Hamming: Tìm số bit kiểm tra p và Định vị sửa 1 bit lỗi (MMT.pdf tr. 28–29)',
            difficulty: 'hard',
            problem:
              'Theo quy tắc **Mã Hamming** (`MMT.pdf` tr. 28–29):\n' +
              '1. Để mã hóa khối dữ liệu có $d = 8$ bit, cần tối thiểu bao nhiêu bit kiểm tra ($p$)?\n' +
              '2. Bên nhận thu được từ mã Hamming 7-bit (dùng **Even Parity**, các bit đánh số vị trí từ trái sang phải `1..7` với $P_1, P_2, P_4$ ở vị trí `1, 2, 4`) là **`0110001`**. Biết có đúng 1 bit bị lỗi trong quá trình truyền, bit bị lỗi nằm ở vị trí nào và từ mã đúng sau khi sửa là gì?',
            mcqOptions: [
              { label: 'A', text: '(1) $p = 3$; (2) Lỗi ở vị trí `3`, từ mã đúng `0100001`.', isCorrect: false },
              { label: 'B', text: '(1) $p = 4$; (2) Lỗi ở vị trí `6`, từ mã đúng `0110011`.', isCorrect: true },
              { label: 'C', text: '(1) $p = 4$; (2) Lỗi ở vị trí `5`, từ mã đúng `0110101`.', isCorrect: false },
              { label: 'D', text: '(1) $p = 5$; (2) Không có bit nào bị lỗi (`0110001` hợp lệ).', isCorrect: false },
            ],
            thinkingSteps: [
              'Phần (1): giải $2^p \\ge d + p + 1$ với $d = 8$: thử $p = 3 \\Rightarrow 2^3 = 8 < 8 + 3 + 1 = 12$ (thiếu); thử **$p = 4$** $\\Rightarrow 2^4 = 16 \\ge 8 + 4 + 1 = 13$ (đủ!) $\\implies p = 4$.',
              'Phần (2): gán vị trí `1..7` cho chuỗi nhận **`0 1 1 0 0 0 1`** ($b_1=0, b_2=1, b_3=1, b_4=0, b_5=0, b_6=0, b_7=1$) và kiểm tra **Even Parity** (tổng số bit 1 phải chẵn):',
              '- Nhóm $P_1$ (`1, 3, 5, 7`): `0, 1, 0, 1` (hai bit 1 $\\to$ chẵn $\\implies c_1 = 0$).',
              '- Nhóm $P_2$ (`2, 3, 6, 7`): `1, 1, 0, 1` (ba bit 1 $\\to$ lẻ $\\implies c_2 = 1$).',
              '- Nhóm $P_4$ (`4, 5, 6, 7`): `0, 0, 0, 1` (một bit 1 $\\to$ lẻ $\\implies c_4 = 1$).',
              'Ghép Syndrome: $(c_4 c_2 c_1)_2 = \\texttt{110}_2 = 6$ $\\implies$ lỗi đúng tại **vị trí `6`**! Lật $b_6$ từ `0` sang `1` được **`0110011`**!',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Đáp án đúng: B ($p = 4$; lỗi tại vị trí `6`, sửa thành `0110011`)',
                headers: ['Nhóm Parity', 'Các vị trí kiểm tra', 'Bit nhận được', 'Số bit 1 (Even?)', 'Bit Syndrome'],
                rows: [
                  ['$P_1$ (bit 0 = 1)', '`1, 3, 5, 7`', '`0, 1, 0, 1`', '2 (Chẵn — Đúng)', '$c_1 = 0$'],
                  ['$P_2$ (bit 1 = 1)', '`2, 3, 6, 7`', '`1, 1, 0, 1`', '3 (Lẻ — Sai)', '$c_2 = 1$'],
                  ['$P_4$ (bit 2 = 1)', '`4, 5, 6, 7`', '`0, 0, 0, 1`', '1 (Lẻ — Sai)', '$c_4 = 1$'],
                ],
                content:
                  'Syndrome $= (c_4 c_2 c_1)_2 = 110_2 = 6$. Lật bit ở vị trí 6 ($0 \\to 1$) ta thu được từ mã hợp lệ **`0110011`** (cả 3 nhóm $P_1, P_2, P_4$ đều có số bit 1 chẵn: 2, 4, 2). Với phần (1), $2^4 = 16 \\ge 8 + 4 + 1 = 13$ nên $p = 4$.',
              },
            ],
            pitfalls: [
              'Chú ý thứ tự ghép Syndrome là **từ bit trọng số lớn xuống nhỏ $(c_4 c_2 c_1)_2$**! Nếu ghép nhầm ngược thành $(c_1 c_2 c_4)_2 = 011_2 = 3$ sẽ chọn nhầm vị trí `3`!',
            ],
          },
        ],
        quickChecklist: [
          'Luôn kiểm tra đổi đơn vị $1\\text{ Byte} = 8\\text{ bit}$, `km` $\\to$ `m`, `s` $\\leftrightarrow$ `ms` trước khi tính $d_{\\text{trans}}$ và $d_{\\text{prop}}$.',
          'Áp dụng đúng công thức nút cổ chai Throughput $= \\min(R_s, R_c, R/N)$ và nhớ cặp `10 user vs 35 user` của Circuit vs Packet Switching.',
          'Tính chính xác số RTT của Non-persistent HTTP (tuần tự) vs Persistent HTTP (không/có pipelining) và không quên tệp HTML gốc.',
          'Thuộc và tính đủ cả 3 thành phần trong $D_{\\text{P2P}} = \\max\\{F/u_s,\\ F/d_{\\min},\\ NF/(u_s + \\sum u_i)\\}$ so với $D_{\\text{CS}}$.',
          'Truy vết chuẩn `Seq`/`Ack` trong TCP: `SYN`/`FIN` +1, payload `+Len`, gói `ACK` thuần +0.',
          'Tính chính xác phân mảnh IPv4: `MaxPayload` là bội của 8, `Offset = StartByte / 8`, `TotalLength = Payload + 20`, mảnh cuối `MF = 0`.',
          'Thực hiện trơn tru Checksum bù 1 (có wrap-around) và Mã Hamming ($2^p \\ge d + p + 1$, ghép Syndrome $c_4 c_2 c_1$).',
        ],
        flashcards: [
          {
            id: 'csc10008-review-fc35',
            question: 'Nêu công thức tính $d_{\\text{trans}}$, $d_{\\text{prop}}$ và mẹo tính nhẩm $d_{\\text{prop}}$ khi $s = 2 \\times 10^8\\text{ m/s}$?',
            answer: '$d_{\\text{trans}} = L/R$ ($L$ tính bằng bit!) và $d_{\\text{prop}} = d/s$. Mẹo: với $s = 2 \\times 10^8\\text{ m/s}$, cứ **`200 km` mất đúng `1 ms`** (nên `2000 km` = `10 ms`).',
            tag: 'Delay',
          },
          {
            id: 'csc10008-review-fc36',
            question: 'So sánh số RTT tải trang gồm 1 HTML + $k$ ảnh nhỏ (bỏ qua $L/R$) giữa Non-persistent tuần tự, Persistent không pipelining và Persistent có pipelining?',
            answer: 'Non-persistent tuần tự: **$2(1 + k)\\cdot\\text{RTT}$** · Persistent không pipelining: **$(2 + k)\\cdot\\text{RTT}$** · Persistent có pipelining: **$3\\cdot\\text{RTT}$**.',
            tag: 'HTTP RTT',
          },
          {
            id: 'csc10008-review-fc37',
            question: 'Viết công thức thời gian phân phối file tối thiểu $D_{\\text{CS}}$ và $D_{\\text{P2P}}$?',
            answer: '$D_{\\text{CS}} \\ge \\max\\{NF/u_s,\\ F/d_{\\min}\\}$ và $D_{\\text{P2P}} \\ge \\max\\{F/u_s,\\ F/d_{\\min},\\ NF/(u_s + \\sum_{i=1}^N u_i)\\}$.',
            tag: 'P2P / CS',
          },
          {
            id: 'csc10008-review-fc38',
            question: 'Quy tắc tiêu tốn số thứ tự `Seq` của `SYN`, `FIN`, gói dữ liệu dài `Len` và gói `ACK` rỗng trong TCP?',
            answer: '`SYN`: **+1** · `FIN`: **+1** · Dữ liệu: **`+Len`** · Gói `ACK` thuần (`Len = 0`, không SYN/FIN): **+0** (gói tiếp theo giữ nguyên `Seq`).',
            tag: 'TCP Seq/Ack',
          },
          {
            id: 'csc10008-review-fc39',
            question: '3 quy tắc vàng khi phân mảnh một IPv4 Datagram qua link có `MTU` (IP Header = 20 B)?',
            answer: '(1) Payload mỗi mảnh đầu $\\le \\text{MTU} - 20$ và phải là **bội của 8** (`MTU = 1500` $\\implies 1480\\text{ B}$); (2) `Offset = StartByte / 8`; (3) Mảnh cuối có `MF = 0`, các mảnh trước `MF = 1`, và `Total Length = Payload + 20`.',
            tag: 'Phân mảnh IP',
          },
          {
            id: 'csc10008-review-fc40',
            question: '3 bước tính Internet Checksum (bù 1) và cách bên nhận phát hiện lỗi?',
            answer: 'Bên gửi: (1) Cộng các từ $k$-bit; (2) Nếu có bit nhớ tràn, cộng vòng bit tràn vào LSB (**wrap-around**); (3) Lấy **phần bù 1** (đảo `0 ↔ 1`). Bên nhận: cộng tất cả dữ liệu + Checksum, nếu ra **toàn bit `1`** thì hợp lệ.',
            tag: 'Checksum',
          },
          {
            id: 'csc10008-review-fc41',
            question: 'Bất đẳng thức xác định số bit kiểm tra $p$ của Mã Hamming và vị trí đặt các bit parity?',
            answer: '$2^p \\ge d + p + 1$ (với $d$ là số bit dữ liệu; ví dụ $d = 4 \\Rightarrow p = 3$, $d = 8 \\Rightarrow p = 4$). Các bit parity đặt tại các vị trí lũy thừa của 2: **`1, 2, 4, 8, ...`**',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-review-fc42',
            question: 'Cách đọc vị trí bit lỗi 1-bit từ các bit kiểm tra $c_1, c_2, c_4$ trong Mã Hamming(7,4)?',
            answer: 'Nếu nhóm $P_i$ sai tính chẵn/lẻ thì $c_i = 1$, đúng thì $c_i = 0$. Ghép theo thứ tự từ trọng số lớn xuống nhỏ **$(c_4 c_2 c_1)_2$** sẽ ra trực tiếp chỉ số vị trí bit bị lật (từ 1 đến 7); bằng `000` nghĩa là không có lỗi.',
            tag: 'Hamming Code',
          },
        ],
      },
    ],
  },
];
