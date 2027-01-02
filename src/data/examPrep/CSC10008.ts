import type { ExamPrepGuide } from '../../types/exam';

export const csc10008ExamPrepGuides: ExamPrepGuide[] = [
  // =========================================================================
  // 1. ĐỀ LUYỆN CHUẨN #01 — NỀN TẢNG & TOÀN DIỆN MẠNG MÁY TÍNH
  // =========================================================================
  {
    examId: 'mock-CSC10008-exam-1',
    subjectCode: 'CSC10008',
    estimatedMinutes: 12,
    summary: String.raw`Đề 90 phút gồm **80 câu trắc nghiệm** (30 câu 1 chọn · 50 câu Nhiều lựa chọn) bám sát **phạm vi KTHP chuẩn hóa** (**Subnet $< 10$ câu**, loại bỏ NIC, Modem, cáp quang/media vật lý, wireless, đồ hình mạng, Collision/CSMA chi tiết và lập bảng định tuyến). Đề #01 kiểm tra nền tảng toàn diện từ hiệu năng–OSI, bảng CAM/Switch/VLAN, 6 dịch vụ tầng Application, DNS/DHCP/Proxy–Firewall, TCP Header 20B & bắt tay 3 bước, đến IPv4/VLSM, IPv6 RFC 5952 và CRC/Hamming.`,
    items: [
      {
        id: 'prep-csc10008-exam1-i1',
        questionRefs: 'Câu 1–4, 31–37',
        topicTitle: String.raw`Khái niệm cơ bản, Hiệu năng mạng (4 Độ trễ, $La/R$, Throughput) & OSI / TCP-IP / PDU`,
        relatedTopicId: 'CSC10008-c1-t2',
        coreFormulas: [
          {
            label: '4 thành phần Độ trễ nút mạng (Nodal Delay) & Cường độ lưu lượng',
            formula: String.raw`d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}} = d_{\text{proc}} + d_{\text{queue}} + \frac{L}{R} + \frac{d}{s}, \qquad I = \frac{L \cdot a}{R}`,
            condition: String.raw`Đổi $L$ sang **bit** ($1\ \text{Byte} = 8\ \text{bit}$), $R$ theo $\text{bit/s}$, $d$ theo $\text{m}$, vận tốc lan truyền cáp $s \approx 2 \times 10^8\ \text{m/s}$. Khi $I \to 1$, $d_{\text{queue}} \to \infty$; khi $I > 1$, hàng đợi tràn gây mất gói.`,
          },
          {
            label: 'Store-and-Forward & Thông lượng nút cổ chai (Bottleneck Throughput)',
            formula: String.raw`T_{\text{e2e}} = N \cdot \frac{L}{R} \quad (\text{1 packet, } N \text{ equal links}), \qquad \text{Throughput} = \min\!\left(R_s,\, R_c,\, \frac{R_{\text{core}}}{M}\right)`,
            condition: String.raw`Router nhận đủ $L$ bit mới đẩy tiếp lên liên kết kế tiếp; đường trục $R_{\text{core}}$ chia đều cho $M$ luồng đồng thời.`,
          },
          {
            label: 'Ánh xạ 7 tầng OSI ↔ 4/5 tầng TCP-IP & Chuỗi đóng gói PDU',
            formula: String.raw`\text{L7--L5 (Data/Message)} \to \text{L4 (Segment/Datagram)} \to \text{L3 (Packet)} \to \text{L2 (Frame)} \to \text{L1 (Bit)}`,
            condition: String.raw`OSI tách L6 Presentation (mã hóa, nén, định dạng) và L5 Session (quản lý phiên); TCP/IP gộp L5–L7 thành Application.`,
          },
        ],
        quickMethod: String.raw`1) Với câu chuyển mạch mạch vs gói, nhớ nguyên lý ghép kênh thống kê: dành mạch cố định chỉ phục vụ số người bằng tỷ số băng thông, còn chuyển mạch gói chia sẻ động phục vụ nhiều người hơn đáng kể khi mỗi người chỉ hoạt động theo xác suất thấp. 2) Tính độ trễ luôn đổi $L$ ra **bit** trước khi chia $R$, phân biệt rõ $L/R$ (phụ thuộc kích thước gói và tốc độ link) với $d/s$ (phụ thuộc chiều dài dây và vận tốc tín hiệu). 3) Gặp câu phân loại mạng, chốt cặp **Intranet** (nội bộ) – **Extranet** (mở có xác thực cho đối tác) – **Internet** (toàn cầu) và 4 kiểu truyền **Unicast / Broadcast / Multicast / Anycast**.`,
        pitfall: String.raw`Quên nhân $8$ khi đổi Byte sang bit lúc tính $d_{\text{trans}} = L/R$ hoặc $I = La/R$; nhầm vai trò **Presentation (L6)** với **Application (L7)** khi hỏi về mã hóa/nén; nhầm **Bandwidth** (trần lý thuyết) với **Throughput** (tốc độ thực tế).`,
      },
      {
        id: 'prep-csc10008-exam1-i2',
        questionRefs: 'Câu 5, 28, 39, 79, 80',
        topicTitle: 'Switch (Bảng CAM & 3 Chế độ chuyển mạch), Bridge, VLAN (802.1Q) & Router',
        relatedTopicId: 'CSC10008-c5-t4',
        coreFormulas: [
          {
            label: 'Logic tự học (Self-Learning) & 3 hành động của Switch / Bridge trên Bảng CAM',
            formula: String.raw`\text{Learn: } (\text{Src MAC} \mapsto \text{Ingress Port}); \qquad \text{Dest MAC} \implies \begin{cases} \text{same port} & \to \text{Filter / Drop} \\ \text{other known port} & \to \text{Forward (unicast)} \\ \text{unknown / Broadcast} & \to \text{Flood (all other ports)} \end{cases}`,
            condition:
              'Bảng CAM (`Content Addressable Memory`) ánh xạ cặp `MAC – Port` kèm thời gian sống (TTL). Switch **chỉ học từ `Src MAC`**, không học từ `Dest MAC`.',
          },
          {
            label: '3 chế độ chuyển mạch của Switch Layer 2 & Cấu trúc đầu khung Ethernet',
            formula: String.raw`\text{Cut-through: } 14\ \text{B}\ (8\ \text{B Preamble} + 6\ \text{B Dest MAC}) \;<\; \text{Fragment-free: } 64\ \text{B} \;<\; \text{Store-and-Forward: full frame + CRC}`,
            condition:
              'Độ trễ tăng dần nhưng khả năng loại khung lỗi cũng tăng dần: **Cut-through** không kiểm lỗi và chính là lý do `Dest MAC` đặt trước `Src MAC` trong khung Ethernet.',
          },
        ],
        quickMethod:
          '1) Truy vết bảng CAM rỗng theo từng khung bằng 2 bước cố định: **(a)** Ghi `(Src MAC → cổng vào)` vào bảng; **(b)** Tra `Dest MAC`: chưa thấy thì **Flood** ra mọi cổng trừ cổng vào, thấy khác cổng thì **Forward** đúng 1 cổng, thấy cùng cổng (nhánh Bridge) thì **Drop/Filter**. 2) Phân biệt thiết bị: **Bridge** nối 2 nhánh vật lý và **không tìm đường tối ưu** khi có nhiều đường; **Switch L2** là Bridge nhiều cổng full-duplex, mặc định chung **1 Broadcast Domain**; muốn tách Broadcast Domain phải dùng **VLAN (IEEE 802.1Q, tag 4 byte mã `0x8100`)**, **Switch L3** hoặc **Router**.',
        pitfall:
          'Nhầm thứ tự đọc của **Cut-through** (đọc `14 bytes` đầu = `8B Preamble + 6B Dest MAC`, KHÔNG kiểm FCS/CRC); quên rằng Switch L2 **không tách Broadcast Domain** nếu chưa chia VLAN; ghi nhầm `Dest MAC` vào bảng CAM lúc tự học.',
      },
      {
        id: 'prep-csc10008-exam1-i3',
        questionRefs: 'Câu 6–8, 10, 38, 40–47, 71',
        topicTitle: 'Tầng Application: 6 Dịch vụ (TCP vs UDP), P2P/CDN, HTTP/1.1–2–3, Cookie, Web Cache & Email',
        relatedTopicId: 'CSC10008-c2-t2',
        coreFormulas: [
          {
            label: String.raw`Thời gian tải trang HTTP ($1$ HTML + $M$ đối tượng) — Non-persistent vs Persistent`,
            formula: String.raw`T_{\text{non-pers}} = 2(M + 1)\,\text{RTT}, \qquad T_{\text{pers}} = (M + 2)\,\text{RTT} \text{ (or } 3\,\text{RTT pipelined)}`,
            condition: String.raw`Khi bỏ qua $L/R$: Non-persistent tốn $2\,\text{RTT}$ (1 TCP + 1 HTTP) cho **mỗi** đối tượng; Persistent chỉ tốn $1\,\text{RTT}$ mở TCP ban đầu.`,
          },
          {
            label: String.raw`Cận dưới thời gian phân phối tệp kích thước $F$ tới $N$ máy khách (Client–Server vs P2P)`,
            formula: String.raw`D_{\text{CS}} \ge \max\!\left\{\frac{NF}{u_s},\, \frac{F}{d_{\min}}\right\}, \qquad D_{\text{P2P}} \ge \max\!\left\{\frac{F}{u_s},\, \frac{F}{d_{\min}},\, \frac{NF}{u_s + \sum_{i=1}^{N} u_i}\right\}`,
            condition: String.raw`Client–Server tăng tuyến tính theo $N$ ($O(N)$), còn P2P tự mở rộng nhờ tổng băng thông tải lên $u_s + \sum u_i$ của các peer.`,
          },
          {
            label: '6 dịch vụ tầng Application chuẩn (`MMT.pdf` tr. 12) & Bảng Port bắt buộc thuộc',
            formula: String.raw`\text{TCP: Web (80/443), Email (25/110/143), FTP (21/20)} \quad \big|\quad \text{UDP: Voice/Video, Online Games, DNS (53)}`,
            condition:
              'Ngoại lệ trọng tâm: **HTTP/3** chạy **QUIC trên UDP 443**; **DNS** dùng **TCP 53** cho Zone Transfer / bản tin lớn; **SSH = 22**, **Telnet = 23**.',
          },
        ],
        quickMethod:
          '1) Nắm chắc 4 trục của Web: **HTTP thuần là stateless**, dùng **Cookie/Session** (`Set-Cookie` / `Cookie`) tạo trạng thái (và lưu ý rủi ro đánh cắp phiên/quyền riêng tư); **Conditional GET** gửi `If-Modified-Since` và nhận **`304 Not Modified`** (thân rỗng) khi bản cache còn mới; tiến hóa **HTTP/1.1** (persistent) → **HTTP/2** (nhị phân, khung xen kẽ giảm HOL tầng ứng dụng) → **HTTP/3** (QUIC/UDP loại HOL tầng vận chuyển); **HTTPS** bọc **TLS/SSL** trên cổng `443`. 2) Với Email/FTP: **SMTP (`25`)** là **Push** gửi/chuyển tiếp thư; **POP3 (`110`)** tải về máy (mặc định xóa trên server); **IMAP (`143`)** giữ và đồng bộ thư mục đa thiết bị; **Webmail** dùng HTTP/HTTPS tới mail server; **FTP** tách kênh **out-of-band** (`21` Control, `20` Data) và **stateful**.',
        pitfall:
          'Nhầm **HTTP có trạng thái** (thực chất HTTP stateless, chỉ Cookie tạo state); đảo chiều **SMTP (Push)** với **HTTP (Pull)**; chọn **POP3** khi đề yêu cầu giữ và đồng bộ thư mục đa thiết bị (phải là **IMAP**); quên mã **`304 Not Modified`** của Conditional GET.',
      },
      {
        id: 'prep-csc10008-exam1-i4',
        questionRefs: 'Câu 9, 11, 12, 48–50, 75, 77',
        topicTitle: 'DNS (UDP/TCP 53, ICANN, Phân cấp, Recursive/Iterative), DHCP DORA & Proxy–Firewall',
        relatedTopicId: 'CSC10008-c2-t4',
        coreFormulas: [
          {
            label: 'Phân cấp DNS (điều phối bởi ICANN) & 6 bản ghi tài nguyên chuẩn',
            formula: String.raw`\text{Host} \xrightarrow{\text{Recursive}} \text{Local DNS} \xrightarrow{\text{Iterative}} \text{Root (13 logical)} \to \text{TLD} \to \text{Authoritative}`,
            condition:
              'Cổng chuẩn **53**: **UDP 53** cho truy vấn thường, **TCP 53** cho Zone Transfer. Bản ghi: `A` (IPv4), `AAAA` (IPv6), `NS` (Name Server), `CNAME` (alias), `MX` (Mail Server), `PTR` (reverse IP → tên).',
          },
          {
            label: 'Chuỗi 4 bước cấp phát IP động DHCP (DORA) & Cổng UDP cố định',
            formula: String.raw`\text{Discover (0.0.0.0}\to\text{255.255.255.255)} \to \text{Offer} \to \text{Request (Broadcast)} \to \text{ACK}`,
            condition:
              '**DHCP Server nghe UDP 67**, **DHCP Client nghe UDP 68**. Gói `Request` vẫn gửi Broadcast để thông báo các DHCP Server khác rút lại đề nghị.',
          },
        ],
        quickMethod:
          '1) Với DNS: phân định rõ vai trò từng chặng — **Host → Local DNS** thường là **Recursive** (đòi câu trả lời cuối), còn **Local DNS → Root/TLD/Authoritative** mặc định là **Iterative** (chỉ đường tới máy chủ kế tiếp); mọi bản ghi cache đều hết hạn theo **`TTL`**. 2) Với **Proxy – Firewall – NAT**: **Firewall** (L3/L4 lọc theo IP/Port/trạng thái kết nối; L7 Application/WAF soi nội dung HTTP/DNS) làm nhiệm vụ **bảo mật/lọc chặn**; **Proxy Server** làm **trung gian chuyển tiếp, lưu Web Cache và ẩn IP** (`Forward Proxy` phục vụ Client, `Reverse Proxy` đứng trước Server, `Transparent Proxy` tự chặn/chuyển hướng không cần cấu hình tay ở trình duyệt); **NAT** chỉ **dịch địa chỉ IP/Port**.',
        pitfall:
          'Khẳng định **DNS chỉ dùng UDP** (bỏ quên **TCP 53** cho Zone Transfer); đảo ngược cổng **DHCP Server (67)** và **Client (68)**; gộp nhầm vai trò **Firewall** (lọc bảo mật) với **Transparent Proxy** (trung gian cache không cần cấu hình client) hoặc **NAT** (dịch IP).',
      },
      {
        id: 'prep-csc10008-exam1-i5',
        questionRefs: 'Câu 13–18, 27, 51–60, 76',
        topicTitle: 'Tầng Giao vận: UDP Checksum, RDT/GBN/SR, TCP Header 20B, Bắt tay 3 bước, RTT & Tắc nghẽn',
        relatedTopicId: 'CSC10008-c3-t3',
        coreFormulas: [
          {
            label: String.raw`UDP Checksum (cộng bù 1 trên 16-bit) & Giới hạn cửa sổ GBN / SR ($k$ bit Seq)`,
            formula: String.raw`\text{Checksum} = \overline{\left(\sum W_i\right)_{\text{1's comp}}}, \qquad W_{\text{GBN}} \le 2^k - 1, \qquad W_{\text{SR}} \le 2^{k-1}`,
            condition: String.raw`Cộng 16-bit có bit nhớ tràn (carry-out) thì **cộng vòng $+1$** vào LSB rồi mới đảo tất cả các bit ($0 \leftrightarrow 1$). Không gian Seq có $2^k$ giá trị.`,
          },
          {
            label: 'TCP Header (tối thiểu 20 B), Số học Seq/Ack, Bắt tay 3 bước & Ước lượng RTT',
            formula: String.raw`\begin{aligned}
H_{\text{TCP}} &= 4 \times \text{DataOffset}\ (\in [20, 60]\ \text{B}), \qquad \text{Next Ack} = \text{Seq} + \text{PayloadBytes} \\
\text{EstRTT}' &= (1 - \alpha)\,\text{EstRTT} + \alpha\,\text{SampleRTT}, \qquad \text{DevRTT}' = (1 - \beta)\,\text{DevRTT} + \beta\,|\text{SampleRTT} - \text{EstRTT}'|
\end{aligned}`,
            condition:
              String.raw`Hệ số chuẩn $\alpha = 0.125$, $\beta = 0.25$; $\text{TimeoutInterval} = \text{EstRTT}' + 4\,\text{DevRTT}'$. 6 cờ TCP: ` +
              '`URG, ACK, PSH, RST, SYN, FIN`; cờ `SYN` và `FIN` mỗi cờ tiêu tốn **1 đơn vị Seq** (dù không mang dữ liệu), còn gói `ACK` thuần tốn **0 Seq**.',
          },
          {
            label: 'Kiểm soát luồng (Flow Control) & Kiểm soát tắc nghẽn (Slow Start / AIMD / Reno)',
            formula: String.raw`\text{InFlight} \le \min(\text{cwnd},\, \text{rwnd}), \qquad \text{Slow Start: } \text{cwnd} \times 2/\text{RTT}, \qquad \text{CA: } \text{cwnd} + 1\ \text{MSS}/\text{RTT}`,
            condition: String.raw`Timeout (Tahoe & Reno): $\text{ssthresh} \leftarrow \text{cwnd}/2$, $\text{cwnd} \leftarrow 1\ \text{MSS}$. **3 Duplicate ACKs** (Fast Retransmit): Tahoe về $1\ \text{MSS}$, còn **Reno** hạ $\text{cwnd} \leftarrow \text{ssthresh}$ (Fast Recovery).`,
          },
        ],
        quickMethod:
          '1) **Mux/Demux**: Socket **UDP** định danh bằng **2-tuple** (`Dst IP, Dst Port`), còn Socket **TCP** định danh bằng **4-tuple** (`Src IP, Src Port, Dst IP, Dst Port`) nên 2 client khác nhau vào cùng cổng 80 mở 2 socket riêng. 2) **TCP 3-Way Handshake**: `(1) SYN=1, Seq=x` → `(2) SYN=1, ACK=1, Seq=y, Ack=x+1` → `(3) ACK=1, Seq=x+1, Ack=y+1`; đóng đầy đủ 2 chiều là **4 bước `FIN/ACK`** và bên chủ động đóng chờ **`TIME_WAIT`**. 3) **TCP Header 20B**: nhớ chức năng **`rwnd` (Window Size)** cho Flow Control và **`Urgent Pointer`** chỉ có hiệu lực khi cờ **`URG=1`**.',
        pitfall:
          'Quên cộng vòng bit nhớ (wrap-around carry) khi tính UDP Checksum; tính nhầm gói `ACK` thuần ở bước 3 bắt tay tăng Seq thêm 1 (thực ra tốn `0` Seq); tưởng TCP bảo đảm băng thông tối thiểu hay độ trễ tối đa; nhầm Timeout với `3 Duplicate ACKs` trong TCP Reno.',
      },
      {
        id: 'prep-csc10008-exam1-i6',
        questionRefs: 'Câu 19–21, 23, 61–65, 67, 68',
        topicTitle: 'Tầng Mạng IPv4: Header, Phân mảnh, Subnetting / CIDR / VLSM (< 10 câu), NAT & ICMP',
        relatedTopicId: 'CSC10008-c4-t3',
        coreFormulas: [
          {
            label: 'Quy tắc Phân mảnh gói tin IPv4 (Fragmentation)',
            formula: String.raw`P_{\max} = \left\lfloor \frac{\text{MTU} - H_{\text{IP}}}{8} \right\rfloor \times 8, \qquad \text{Offset}_k = \frac{\text{StartByte}_k}{8}, \qquad \text{MF} = \begin{cases} 1, & \text{non-last fragment} \\ 0, & \text{last fragment} \end{cases}`,
            condition:
              'Mọi mảnh trừ mảnh cuối đều mang phần dữ liệu là **bội số của 8 bytes**; giữ chung `Identification`; chỉ lắp ghép lại ở **host đích** (không lắp ở Router).',
          },
          {
            label: 'Công thức chia Subnet đều & VLSM (mật độ KTHP < 10 câu/đề)',
            formula: String.raw`N_{\text{subnet}} = 2^n \ge S, \qquad N_{\text{host}} = 2^h - 2 \ge H \quad (h = 32 - \text{prefix}), \qquad \text{BlockSize} = 2^{h \bmod 8}`,
            condition:
              String.raw`Trừ $2$ địa chỉ không gán host: **Network ID** (bit host toàn ` +
              '`0`) và **Broadcast** (bit host toàn `1`). VLSM luôn cấp phát **từ phòng ban cần nhiều host nhất xuống nhỏ nhất**.',
          },
        ],
        quickMethod:
          '1) **Phân mảnh**: trừ `20 B` Header khỏi tổng chiều dài gốc để lấy Payload gốc, tìm ' +
          String.raw`$P_{\max}$ chia hết cho $8$` +
          ', rồi chia tuần tự ra từng mảnh (cộng lại `20 B` Header khi tính `Total Length` từng mảnh và chia `8` để ra `Offset`). 2) **Subnet/VLSM**: nhớ 3 dải **Private IP (RFC 1918)** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), **Loopback** (`127.0.0.0/8`), **Class D Multicast** (`224–239`). 3) **NAT/PAT**: chiều đi ra thay `(Src IP nội bộ, Src Port)` → `(WAN IP, Port ánh xạ mới)` và lưu bảng NAT; chiều về tra bảng dịch ngược lại `(Dst IP, Dst Port)`. **ICMP** chạy trên IP (Protocol `1`), không sinh thông báo lỗi ICMP cho chính gói lỗi ICMP hay gói broadcast/multicast.',
        pitfall:
          'Quên làm tròn xuống bội số của `8 bytes` cho phần dữ liệu mảnh IPv4 hoặc quên chia `8` khi tính `Fragment Offset`; chia VLSM theo thứ tự xuất hiện trong đề thay vì sắp xếp **giảm dần theo số host**; gán nhầm địa chỉ Network hoặc Broadcast cho host.',
      },
      {
        id: 'prep-csc10008-exam1-i7',
        questionRefs: 'Câu 22, 24, 66, 69, 70',
        topicTitle: 'Trọng tâm IPv6: 3 Phiên bản IP, Base Header 40B, 5 Đặc điểm & Rút gọn chuẩn RFC 5952',
        relatedTopicId: 'CSC10008-c4-t4',
        coreFormulas: [
          {
            label: 'Cấu trúc IPv6 Base Header cố định 40 bytes (320 bits)',
            formula: String.raw`40\ \text{B} = \text{Ver (4b)} + \text{TC (8b)} + \text{Flow (20b)} + \text{PayloadLen (16b)} + \text{NextHdr (8b)} + \text{HopLimit (8b)} + 2 \times 128\text{b}`,
            condition:
              'Trường `Payload Length` **KHÔNG** tính 40B Base Header (khác `Total Length` của IPv4). 3 phiên bản IP: `IPv4`, `IPv5 (RFC 1819)`, `IPv6`.',
          },
          {
            label: 'Quy tắc rút gọn & mở rộng địa chỉ IPv6 (128 bit = 8 nhóm × 16 bit) theo RFC 5952',
            formula: String.raw`\text{Rule 1: strip leading 0s per hextet} \quad \big|\quad \text{Rule 2: replace longest } \ge 2 \text{ zero-hextets by } \texttt{::} \text{ (at most once)}`,
            condition:
              String.raw`Nếu có $2$ chuỗi ` +
              '`0000` dài bằng nhau, RFC 5952 bắt buộc rút **chuỗi bên trái**; **KHÔNG** thay 1 nhóm `0000` đơn lẻ bằng `::`; mở rộng ngược bằng cách chèn đúng ' +
              String.raw`$8 - k$ nhóm ` +
              '`0000`.',
          },
        ],
        quickMethod:
          '1) Thuộc 5 ưu điểm kiến trúc IPv6 vs IPv4: **Header cố định 40 B** (bỏ Options khỏi Base Header, nối Extension Header qua `Next Header`), **bỏ Header Checksum**, **Router KHÔNG phân mảnh** (chỉ phân mảnh tại nguồn nhờ Path MTU Discovery), **loại bỏ Broadcast** (dùng Multicast/Anycast), tích hợp **IPsec** & cấu hình tự động **SLAAC**. 2) Thuộc 6 địa chỉ đặc biệt: `::1` (Loopback), `::` (Unspecified), `fe80::/10` (Link-Local), `ff00::/8` (Multicast), `2000::/3` (Global Unicast), `fc00::/7` (Unique Local). 3) Truyền IPv6 băng qua lõi mạng IPv4 dùng kỹ thuật **Tunneling** (đóng gói toàn bộ gói IPv6 làm payload bên trong gói IPv4).',
        pitfall:
          'Dùng `::` **hai lần** trong cùng một địa chỉ IPv6 (vi phạm tuyệt đối); xóa nhầm chữ số `0` đứng **cuối** nhóm (chỉ được bỏ `0` đứng **đầu**); khi có 2 chuỗi `0000` dài bằng nhau lại rút chuỗi bên phải thay vì **chuỗi bên trái** theo RFC 5952.',
      },
      {
        id: 'prep-csc10008-exam1-i8',
        questionRefs: 'Câu 25, 26, 29, 30, 72–74, 78',
        topicTitle: 'Tầng Liên kết dữ liệu: Phát hiện/Sửa lỗi (Parity, CRC, Hamming) & Ethernet 802.3 / ARP',
        relatedTopicId: 'CSC10008-c5-t1',
        coreFormulas: [
          {
            label: String.raw`Thuật toán CRC (chia đa thức modulo-2 XOR) với bậc sinh $r = |G| - 1$`,
            formula: String.raw`R = \left(D \cdot 2^r\right) \bmod_2 G, \qquad T = D \cdot 2^r \oplus R \implies T \bmod_2 G = 0`,
            condition:
              String.raw`Chèn đúng $r$ bit ` +
              '`0` vào cuối dữ liệu $D$ trước khi chia XOR cho $G$; phép trừ và cộng modulo-2 đều là **XOR** (không nhớ, không mượn).',
          },
          {
            label: String.raw`Ràng buộc Mã Hamming & Giới hạn phát hiện/sửa lỗi theo khoảng cách $d_{\min}$`,
            formula: String.raw`2^p \ge d + p + 1, \qquad t_{\text{detect}} = d_{\min} - 1, \qquad t_{\text{correct}} = \left\lfloor \frac{d_{\min} - 1}{2} \right\rfloor`,
            condition: String.raw`Đánh số vị trí $1 \dots (d+p)$ từ trái sang phải; bit kiểm tra đặt tại $2^0, 2^1, 2^2, \dots$; mỗi bit parity $p_k$ kiểm tra theo quy tắc **"lấy $k$, bỏ $k$"**.`,
          },
          {
            label: 'Biến đổi địa chỉ (MAC vs IP) qua Switch L2 và Router (không NAT)',
            formula: String.raw`\text{Across Switch L2: } (\text{MAC, IP}) \text{ unchanged}; \qquad \text{Across Router: } \text{MAC changes per hop},\ \text{IP unchanged}`,
            condition:
              'ARP phân giải `IP → MAC` trong cùng LAN: **ARP Request = Broadcast (`FF:FF:FF:FF:FF:FF`)**, **ARP Reply = Unicast**.',
          },
        ],
        quickMethod:
          String.raw`1) **Hamming(7,4) Even Parity**: tính 3 bit kiểm tra tại vị trí $1, 2, 4$ — nhóm $p_1$ gồm $\{1,3,5,7\}$, $p_2$ gồm $\{2,3,6,7\}$, $p_4$ gồm $\{4,5,6,7\}$; khi giải mã, tổng trọng số các nhóm sai parity cho đúng **vị trí bit lỗi** ($0$ = không lỗi). 2) **So sánh kỹ thuật lỗi**: ` +
          '`1D Parity` chỉ phát hiện số lẻ bit lỗi; `2D Parity` phát hiện và **sửa được 1 bit lỗi** (giao hàng–cột sai); `CRC` mạnh nhất về phát hiện lỗi chùm (burst error) tại tầng Data Link. 3) **"A Day in the Life"**: thuộc thứ tự 5 pha khi laptop mới cắm dây vào LAN: **DHCP** (lấy IP, Gateway, DNS) → **ARP** (hỏi MAC Gateway) → **DNS** (hỏi IP web server) → **TCP 3-Way Handshake** → **HTTP GET/Response**.',
        pitfall:
          String.raw`Nhầm thứ tự bit hội chứng (syndrome) của Hamming khi cộng trọng số ($p_4 p_2 p_1$, bit vị trí $1$ mang trọng số $1$, KHÔNG đảo ngược); quên rằng qua Router **chỉ cặp MAC đổi theo từng chặng**, còn **Src IP / Dst IP giữ nguyên** nếu không có NAT; nhầm chiều gửi Broadcast của ARP Request và Unicast của ARP Reply.`,
      },
    ],
    examChecklist: [
      String.raw`Quản trị nhịp độ **80 câu / 90 phút** ($\approx 67\ \text{s}$/câu): quét nhanh lý thuyết chắc chắn ở lượt 1 (OSI, 6 dịch vụ App, Port, CAM/Switch/VLAN, TCP 20B, IPv6), dành lượt 2 cho các câu tính độ trễ, UDP Checksum, phân mảnh IPv4, Subnet/VLSM ($< 10$ câu), CRC và Hamming.`,
      String.raw`Luôn kiểm tra đổi đơn vị **Byte $\to$ bit ($\times 8$)** ở mọi câu $d_{\text{trans}} = L/R$, $I = La/R$ và công thức phân phối tệp C–S / P2P.`,
      'Với **50 câu Nhiều lựa chọn (Câu 31–80)**, đánh giá độc lập từng mệnh đề Đúng/Sai; soi kỹ các từ bẫy như *"chỉ dùng UDP"*, *"có trạng thái"*, *"lắp ghép tại Router"*, *"Switch tách Broadcast Domain mặc định"*.',
      'Kiểm tra chéo quy tắc **RFC 5952** (chỉ 1 lần `::`, ưu tiên chuỗi `0000` dài nhất/bên trái) và bit nhớ cộng vòng của **UDP Checksum** trước khi nộp bài.',
    ],
  },

  // =========================================================================
  // 2. ĐỀ LUYỆN CHUẨN #02 — CHUYÊN SÂU TÍNH TOÁN & PHÂN TÍCH MẠNG
  // =========================================================================
  {
    examId: 'mock-CSC10008-exam-2',
    subjectCode: 'CSC10008',
    estimatedMinutes: 12,
    summary:
      String.raw`Đề 90 phút gồm **80 câu trắc nghiệm** (30 câu 1 chọn · 50 câu Nhiều lựa chọn) theo **phạm vi KTHP chuẩn hóa** (**Subnet $< 10$ câu**, loại bỏ NIC, Modem, cáp quang/media vật lý, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến). Đề #02 thiên về **chuyên sâu tính toán & phân tích định lượng**: hiệu năng đa chặng, Web Cache hit-rate, hiệu suất Pipelining, TCP ` +
      '`rwnd`/AIMD/Mathis, phân mảnh IPv4 hai mức, VLSM đa phòng ban và **Hamming cả Odd Parity lẫn Even Parity**.',
    items: [
      {
        id: 'prep-csc10008-exam2-i1',
        questionRefs: 'Câu 1–5, 31–37',
        topicTitle: 'Phân tích Định lượng Hiệu năng: 4 Độ trễ, Store-and-Forward Đa chặng, Bottleneck Throughput & OSI',
        relatedTopicId: 'CSC10008-c1-t2',
        coreFormulas: [
          {
            label: String.raw`Độ trễ nút mạng, Trễ đầu–cuối qua $K$ Router ($N = K + 1$ liên kết) & $P$ gói Pipelining`,
            formula: String.raw`d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + \frac{L}{R} + \frac{d}{s}, \qquad T_{\text{1 pkt}} = \sum_{i=1}^{N}\left(\frac{L}{R_i} + \frac{d_i}{s_i}\right), \qquad T_{P\text{ pkts, equal } R} = (N + P - 1)\frac{L}{R}`,
            condition: String.raw`Chú ý phân biệt **số Router trung gian $K$** với **số liên kết $N = K + 1$**. Nếu $N$ liên kết giống hệt nhau (bỏ qua $d_{\text{prop}}$), $1$ gói mất $N\cdot L/R$, và $P$ gói mất $(N + P - 1)\cdot L/R$.`,
          },
          {
            label: String.raw`Thông lượng nút cổ chai với $M$ luồng chia sẻ đường trục $R$ & Cường độ lưu lượng`,
            formula: String.raw`\text{Throughput}_{\text{per flow}} = \min\!\left(R_s,\, R_c,\, \frac{R}{M}\right), \qquad I = \frac{L \cdot a}{R}`,
            condition: String.raw`Để đạt cường độ $I < 1$ (không tràn hàng đợi), tốc độ đến phải thỏa $a < R/L$ (gói/giây).`,
          },
        ],
        quickMethod: String.raw`1) Đọc kỹ đề cho **số Router $K$** hay **số liên kết $N$** — luôn vẽ nhanh sơ đồ nối tiếp để khỏi thiếu $+1$ chặng truyền. 2) Với bài toán $M$ cặp Server–Client chia sẻ đường trục $R$, chia $R/M$ trước rồi lấy $\min$ với tốc độ truy nhập $R_s, R_c$ của từng đầu cuối. 3) Thuộc nhanh chức năng các tổ chức chuẩn hóa: **IETF** (chuẩn giao thức Internet qua tài liệu **RFC**), **IEEE** (chuẩn LAN Ethernet 802.3 / VLAN 802.1Q), **ICANN** (tên miền & IP toàn cầu), **ITU** (viễn thông).`,
        pitfall: String.raw`Đếm nhầm $K$ Router thành $K$ liên kết thay vì $N = K + 1$ liên kết; quên đổi $\text{km} \to \text{m}$ khi tính $d/s$ hoặc quên đổi $\text{Byte} \to \text{bit}$ khi tính $L/R$ và $La/R$; nhầm $1\ \text{Mbps} = 10^6\ \text{bps}$ với $2^{20}$.`,
      },
      {
        id: 'prep-csc10008-exam2-i2',
        questionRefs: 'Câu 30, 39, 79, 80',
        topicTitle: 'Switch (Bảng CAM & 3 Chế độ), Bridge, VLAN (802.1Q Access vs Trunk) & Đếm Broadcast Domain',
        relatedTopicId: 'CSC10008-c5-t4',
        coreFormulas: [
          {
            label: 'Quy tắc đếm Broadcast Domain khi kết hợp Router, Switch L2 và VLAN 802.1Q',
            formula: String.raw`N_{\text{BD}} = N_{\text{distinct VLANs / L3 Router subnets}} \qquad (\text{1 VLAN} = \text{1 Broadcast Domain})`,
            condition: String.raw`Mỗi cổng Router mở $1$ Broadcast Domain riêng; một Switch L2 chia $V$ VLAN độc lập tạo ra $V$ Broadcast Domain riêng (liên lạc giữa các VLAN phải đi qua Router / Switch L3 qua đường **802.1Q Trunk**).`,
          },
          {
            label: '3 chế độ chuyển mạch Switch & Gắn thẻ VLAN IEEE 802.1Q (4 bytes)',
            formula: String.raw`\text{Cut-through (14 B)} \;\to\; \text{Fragment-free (64 B)} \;\to\; \text{Store-and-Forward (full + CRC)}; \qquad \text{TPID} = \texttt{0x8100}`,
            condition:
              'Cổng **Access** gắn cho thiết bị đầu cuối thuộc 1 VLAN (khung không thẻ); cổng **Trunk** nối giữa Switch–Switch hoặc Switch–Router mang lưu lượng nhiều VLAN (chèn thẻ 4B chứa `VID 12-bit`).',
          },
        ],
        quickMethod:
          '1) Gặp sơ đồ kết hợp Router + Switch chia VLAN + Switch mặc định: khoanh từng vùng bị chặn bởi **cổng Router** hoặc ranh giới **VLAN** — mỗi vùng kín đó là đúng **1 Broadcast Domain** (gói ARP Broadcast không vượt qua ranh giới này). 2) Đối chiếu 4 thành phần bảng CAM: tự học `Src MAC`, chuyển tiếp/lọc theo `Dest MAC`, phát tràn khi chưa có mục/Broadcast, và giữ TTL để xóa mục cũ. 3) Kiểm tra lại 3 chế độ Switch: chỉ **Store-and-Forward** kiểm toàn bộ CRC, còn **Cut-through** đọc `14B` đầu nên có độ trễ thấp nhất nhưng vẫn đẩy khung lỗi đi.',
        pitfall:
          'Đếm mỗi cổng của Switch L2 là 1 Broadcast Domain (sai — đó là Collision Domain, không thuộc trọng tâm KTHP); quên rằng 2 VLAN trên cùng 1 Switch L2 **không thể tự giao tiếp** nếu không có Router / Switch L3; nhầm vai trò cổng **Access** với **Trunk**.',
      },
      {
        id: 'prep-csc10008-exam2-i3',
        questionRefs: 'Câu 6–8, 10, 29, 38, 40–45, 47, 48, 71',
        topicTitle: 'Tầng Application Định lượng: Phân phối tệp P2P, RTT HTTP, Web Cache Hit-Rate, 6 Dịch vụ & Email/FTP',
        relatedTopicId: 'CSC10008-c2-t2',
        coreFormulas: [
          {
            label: String.raw`Phân tích Hiệu năng Web Cache (Proxy) theo tỉ lệ trúng cache $p$ (Hit Rate)`,
            formula: String.raw`I_{\text{access}} = \frac{(1 - p) \cdot a \cdot L}{R_{\text{access}}}, \qquad d_{\text{total}} = p \cdot d_{\text{LAN}} + (1 - p) \cdot \left(d_{\text{access}} + d_{\text{Internet}}\right)`,
            condition: String.raw`Tỉ lệ trúng cache $p \in [0, 1]$ giúp giảm trực tiếp cường độ lưu lượng trên đường truy nhập ra Internet đi hệ số $(1 - p)$, tránh hiện tượng $I_{\text{access}} \to 1$.`,
          },
          {
            label: 'So sánh thời gian phân phối tệp C–S vs P2P & Đếm RTT của HTTP',
            formula: String.raw`D_{\text{CS}} = \max\!\left\{\frac{NF}{u_s},\, \frac{F}{d_{\min}}\right\}, \qquad D_{\text{P2P}} = \max\!\left\{\frac{F}{u_s},\, \frac{F}{d_{\min}},\, \frac{NF}{u_s + \sum u_i}\right\}`,
            condition: String.raw`HTTP không bền vững (non-persistent): $2(M+1)\,\text{RTT}$ (1 TCP + 1 HTTP mỗi đối tượng); bền vững (persistent) không pipelining: $(M+2)\,\text{RTT}$; có pipelining: $3\,\text{RTT}$ (1 TCP + 1 HTML + 1 lượt song song cho $M$ đối tượng).`,
          },
        ],
        quickMethod:
          String.raw`1) Gặp bài Web Cache có tốc độ yêu cầu $a$ (` +
          '`req/s`), kích thước $L$ và băng thông truy nhập $R$: tính ngay $I = aL/R$ trước khi lắp Cache (nếu ' +
          String.raw`$\approx 1$ thì trễ hàng đợi bùng nổ), sau đó nhân thêm $(1 - p)$ khi lắp Cache để tính $I_{\text{access}}$ mới và thời gian phản hồi trung bình $d_{\text{total}}$. 2) Thuộc gọn **6 dịch vụ Application (` +
          '`MMT.pdf` tr. 12)**: nhóm **TCP** (Web, Email, FTP — cấm mất dữ liệu) vs nhóm **UDP** (Voice/Video, Game online, DNS — ưu tiên độ trễ/nhẹ). 3) So sánh **FTP vs HTTP vs SMTP**: FTP tách 2 kết nối TCP (`21` Control out-of-band, `20` Data) và **stateful**; HTTP gửi in-band và **stateless** (Cookie tạo state); SMTP là **Push** (`25`), POP3 (`110`) tải về, IMAP (`143`) đồng bộ thư mục.',
        pitfall:
          String.raw`Nhầm tỉ lệ trượt cache $(1 - p)$ với tỉ lệ trúng cache $p$ khi tính lưu lượng còn đi ra đường truy nhập Internet; quên đồng bộ đơn vị ` +
          '`Gbit`/`Mbit`/`Kbit` khi tính ' +
          String.raw`$D_{\text{CS}}$ và $D_{\text{P2P}}$; nhầm phương thức **` +
          '`HEAD`** (chỉ trả Header, không trả Body) với **`GET`**.',
      },
      {
        id: 'prep-csc10008-exam2-i4',
        questionRefs: 'Câu 9, 11, 12, 46, 49, 50, 75, 77',
        topicTitle: 'DNS Doanh nghiệp (ICANN, Forwarder/Delegation, PTR), DHCP Lease (T1/T2) & Proxy–Firewall',
        relatedTopicId: 'CSC10008-c2-t4',
        coreFormulas: [
          {
            label: String.raw`Chu kỳ gia hạn thời hạn thuê DHCP (Lease Time $T$)`,
            formula: String.raw`T_1 = 0.5\,T \quad (\text{Renew: Unicast Request}), \qquad T_2 = 0.875\,T \quad (\text{Rebind: Broadcast Request})`,
            condition: String.raw`Server dùng **UDP 67**, Client dùng **UDP 68**. Hết $T$ mà không gia hạn được, Client phải bỏ IP cũ và chạy lại **DORA** từ đầu.`,
          },
          {
            label: 'Phân giải DNS xuôi/ngược, UDP/TCP 53 & Ba mô hình Proxy – Hai lớp Firewall',
            formula: String.raw`\text{DNS: UDP 53 (query) / TCP 53 (zone transfer)}; \qquad \text{Firewall (L3/L4 vs L7)} \;\neq\; \text{Proxy (Forward/Reverse/Transparent)}`,
            condition:
              'Phân giải ngược dùng bản ghi `PTR` trong miền `in-addr.arpa` (viết ngược 4 octet IPv4). **ICANN** điều phối không gian tên miền & hệ thống Root DNS.',
          },
        ],
        quickMethod:
          '1) Với kịch bản DNS doanh nghiệp (cache rỗng): lần theo chuỗi chuẩn `Client → Local DNS (Recursive)` rồi `Local DNS → Root → TLD → Authoritative (Iterative)`; phân biệt **Forwarder** (nhờ máy chủ DNS ngoài đi hỏi hộ) với **Delegation** (ủy quyền miền con sang máy chủ tên riêng bằng bản ghi `NS` + `A` glue). 2) Với câu DHCP Lease Time: nhân ngay $0.5$ ra mốc **Renew ($T_1$)** gửi Unicast tới DHCP Server cũ, và nhân $0.875$ ($7/8$) ra mốc **Rebind ($T_2$)** gửi Broadcast tới mọi DHCP Server. 3) Tách bạch 3 vai trò biên mạng: lọc chặn cổng/gói tin → **Firewall**; trung gian Web Cache không cần chỉnh trình duyệt → **Transparent Proxy**; bảo vệ/cân bằng tải trước cụm server → **Reverse Proxy**; đổi IP Private ↔ Public → **NAT**.',
        pitfall:
          String.raw`Nhầm mốc gia hạn **DHCP Renew $T_1 = 50\%$** và **Rebind $T_2 = 87.5\%$** (hoặc tưởng $T_1$ gửi Broadcast thay vì Unicast); nhầm bản ghi **` +
          '`PTR`** (IP → tên) với **`A`** (tên → IPv4); quên **DNS dùng TCP 53** khi đồng bộ Zone Transfer.',
      },
      {
        id: 'prep-csc10008-exam2-i5',
        questionRefs: 'Câu 13–18, 28, 51–60, 76',
        topicTitle: 'Tầng Giao vận Chuyên sâu: UDP Checksum 3 từ, Hiệu suất Pipelining, TCP rwnd/RTT/4-Way & Mathis',
        relatedTopicId: 'CSC10008-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Hiệu suất kênh Stop-and-Wait & Pipelining ($N$ gói trên đường truyền)`,
            formula: String.raw`U_{\text{sender}} = \frac{N \cdot (L / R)}{\text{RTT} + L / R} \quad (N = 1\text{ for Stop-and-Wait}), \qquad W_{\text{GBN}} \le 2^k - 1,\quad W_{\text{SR}} \le 2^{k-1}`,
            condition: String.raw`Để đạt hiệu suất gần $100\%$, kích thước cửa sổ cần xấp xỉ $N \approx 1 + \frac{\text{RTT}}{L/R}$ (tích băng thông – độ trễ).`,
          },
          {
            label: 'Kiểm soát luồng (Flow Control `rwnd`) & Đóng kết nối TCP 4 bước (4-Way Teardown)',
            formula: String.raw`\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead}), \qquad \text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd}, \text{rwnd})`,
            condition:
              'Đóng kết nối 4 bước: `FIN (Seq=u)` → `ACK (Ack=u+1)` → `FIN (Seq=v)` → `ACK (Ack=v+1)`. Mỗi cờ `FIN` tiêu tốn **1 đơn vị Seq**.',
          },
          {
            label: 'Thông lượng trung bình TCP ổn định (AIMD răng cưa & Công thức Mathis)',
            formula: String.raw`\text{Avg Throughput} = \frac{0.75\,W}{\text{RTT}}, \qquad \text{Throughput}_{\text{Mathis}} \approx \frac{1.22 \cdot \text{MSS}}{\text{RTT}\sqrt{p_{\text{loss}}}}`,
            condition: String.raw`Trong pha AIMD ổn định, cửa sổ dao động tuyến tính giữa $W/2$ và $W$ (trung bình $0.75\,W$ mỗi RTT); đổi $W$ hoặc $\text{MSS}$ sang **bit** ($\times 8$) khi tính $\text{bit/s}$.`,
          },
        ],
        quickMethod:
          '1) **UDP Checksum 3 từ 16-bit**: cộng từng đôi $W_1 + W_2$, xử lý ngay bit nhớ tràn (cộng vòng $+1$), rồi cộng tiếp $W_3$ (xử lý tràn lần nữa nếu có), cuối cùng đảo bit toàn bộ 16 bit. 2) **TCP mất 1 segment ở giữa**: nhớ **TCP dùng ACK tích lũy** — khi Segment 2 mất còn Segment 3 đến đích, bên nhận vẫn trả lại `Ack` bằng byte đầu của Segment 2 (Duplicate ACK); sau khi Segment 2 đến, `Ack` nhảy vọt qua **cả Segment 2 lẫn Segment 3** đã lưu đệm. 3) **Ước lượng RTT**: luôn tính `EstimatedRTT` mới trước, rồi tính `DevRTT` và `TimeoutInterval = EstRTT + 4 DevRTT`.',
        pitfall:
          String.raw`Quên nhân $8$ đổi $\text{MSS}$ từ **bytes sang bits** khi tính thông lượng TCP bằng $\text{Mbps}$; cộng sai số liệu ` +
          '`rwnd` (nhầm số byte còn trống với số byte đang chiếm đệm); quên rằng mỗi cờ `FIN` trong 4-Way Teardown cũng tăng `Ack` thêm 1 giống như `SYN`.',
      },
      {
        id: 'prep-csc10008-exam2-i6',
        questionRefs: 'Câu 19–22, 24, 61–66, 68, 69',
        topicTitle: 'Tầng Mạng IPv4 Chuyên sâu: Phân mảnh 2 mức, Phân tích CIDR, VLSM Đa phòng ban (< 10 câu), NAT & ICMP',
        relatedTopicId: 'CSC10008-c4-t2',
        coreFormulas: [
          {
            label: 'Số mảnh & Bộ 3 thông số (Length, MF, Offset) trong Phân mảnh IPv4',
            formula: String.raw`P_{\max} = \left\lfloor \frac{\text{MTU} - H_{\text{IP}}}{8} \right\rfloor \times 8, \qquad K = \left\lceil \frac{L_{\text{orig}} - H_{\text{IP}}}{P_{\max}} \right\rceil, \qquad \text{Offset}_j = \frac{(j - 1) P_{\max}}{8}`,
            condition:
              String.raw`Tổng chiều dài mỗi mảnh bằng $\text{Payload}_j + H_{\text{IP}}$ (với $H_{\text{IP}} = 20\ \text{B}$ khi không có Options); chỉ mảnh cuối có ` +
              '`MF = 0`.',
          },
          {
            label: 'Phân tích nhanh địa chỉ CIDR & Thiết kế VLSM tối ưu từ lớn xuống nhỏ',
            formula: String.raw`h = \lceil \log_2(H_{\text{req}} + 2) \rceil, \qquad \text{Prefix} = 32 - h, \qquad \text{NetID} = \text{IP} \mathbin{\&} \text{Mask}`,
            condition: String.raw`Với prefix $/p$ rơi vào octet thứ $3$ ($17 \le p \le 24$), bước nhảy trên octet $3$ là $B = 2^{24 - p}$, và Network ID có octet $3$ là bội số lớn nhất của $B$ không vượt quá giá trị octet $3$ của IP.`,
          },
        ],
        quickMethod:
          String.raw`1) **Bài toán phân mảnh 2 câu liền nhau**: luôn tách rõ $L_{\text{payload}} = L_{\text{orig}} - 20$ ngay bước đầu, tìm $P_{\max}$ chia hết cho $8$, kiểm tra tổng $\sum \text{Payload}_j = L_{\text{payload}}$ rồi mới cộng lại ` +
          '`20 B` Header để ra `Total Length` từng mảnh. 2) **VLSM nhiều phòng ban**: xếp nhu cầu host giảm dần, ánh xạ nhanh ' +
          String.raw`$H + 2 \le 2^h$ ($4, 8, 16, 32, 64, 128, 256, 512\dots$)` +
          ', cộng nối tiếp kích thước khối địa chỉ (khối kích thước $2^h$ luôn căn chỉnh tại bội số của $2^h$). 3) **NAT/PAT & ICMP**: NAT đổi IP/Port trên Router biên; `ping` dùng **ICMP Echo Request (Type 8) / Reply (Type 0)**, `traceroute` tăng dần `TTL = 1, 2, 3...` để nhận **ICMP Time Exceeded (Type 11)**.',
        pitfall:
          'Quên trừ `20 B` IP Header trước khi chia payload lúc phân mảnh (hoặc quên cộng lại `20 B` khi hỏi `Total Length`); quên cộng $+2$ (Network + Broadcast) khi chọn kích thước khối VLSM cho phòng ban có đúng $2^k$ hoặc $2^k - 1$ máy; tính sai bước nhảy ở octet $3$ khi gặp prefix `/20, /21, /22`.',
      },
      {
        id: 'prep-csc10008-exam2-i7',
        questionRefs: 'Câu 23, 67, 70',
        topicTitle: 'Trọng tâm IPv6: Base Header 40B, Rút gọn RFC 5952 (Link-Local) & IPv6 Tunneling',
        relatedTopicId: 'CSC10008-c4-t4',
        coreFormulas: [
          {
            label: 'Cấu trúc IPv6 Base Header (40 B cố định) & Tunneling qua lõi IPv4',
            formula: String.raw`\text{IPv6 Base Header} = 40\ \text{B (fixed)}; \qquad \text{Tunnel Frame: } [\text{IPv4 Hdr (Proto=41)} \mid \text{IPv6 Hdr + Payload}]`,
            condition:
              'Không có `Header Checksum` và không có `Fragment Offset` trong Base Header; Router chỉ giảm `Hop Limit` đi 1 (bằng 0 thì hủy và gửi ICMPv6).',
          },
          {
            label: 'Rút gọn chuẩn RFC 5952 & Phân loại tiền tố IPv6 trọng tâm',
            formula: String.raw`\texttt{fe80::/10}\ (\text{Link-Local}), \quad \texttt{ff00::/8}\ (\text{Multicast}), \quad \texttt{2000::/3}\ (\text{Global Unicast}), \quad \texttt{::1}\ (\text{Loopback})`,
            condition:
              'Viết chữ thường (`a–f`), bỏ `0` đứng đầu mỗi nhóm 16-bit, dùng `::` thay duy nhất 1 chuỗi ' +
              String.raw`$\ge 2$ nhóm ` +
              '`0000` liên tiếp dài nhất.',
          },
        ],
        quickMethod:
          '1) Rút gọn địa chỉ IPv6 theo đúng 3 bước: **(a)** viết thường toàn bộ và bỏ mọi chữ số `0` đứng đầu mỗi nhóm (giữ đúng `0` nếu cả nhóm là `0000`); **(b)** xác định chuỗi nhóm `0` liên tiếp dài nhất có ' +
          String.raw`$\ge 2$ nhóm` +
          ' (bằng nhau lấy bên trái) để thay bằng `::`; **(c)** kiểm tra tuyệt đối không xóa `0` cuối nhóm và không xuất hiện hai dấu `::`. 2) Nhận diện ngay vai trò địa chỉ `fe80::/10` (chỉ giao tiếp nội bộ trên 1 liên kết vật lý, Router không định tuyến ra ngoài).',
        pitfall:
          'Giữ nhầm chữ số `0` đứng đầu một nhóm 4 ký tự hexa sau dấu `:`, hoặc xóa nhầm `0` nằm giữa/cuối nhóm; tưởng rằng IPv6 vẫn còn Header Checksum hoặc cho phép Router trung gian phân mảnh.',
      },
      {
        id: 'prep-csc10008-exam2-i8',
        questionRefs: 'Câu 25–27, 72–74, 78',
        topicTitle: 'Tầng Liên kết dữ liệu: CRC Modulo-2, Mã Hamming (Odd & Even Parity) & MAC / ARP',
        relatedTopicId: 'CSC10008-c5-t2',
        coreFormulas: [
          {
            label: 'Quy tắc mã hóa & giải mã Mã Hamming — Phân biệt Even Parity vs Odd Parity',
            formula: String.raw`2^p \ge d + p + 1, \qquad \text{Even Parity: } \bigoplus_{i \in S_k} b_i = 0, \qquad \text{Odd Parity: } \bigoplus_{i \in S_k} b_i = 1`,
            condition: String.raw`Đánh số vị trí $1 \dots (d+p)$ từ trái sang phải; bit parity ở vị trí $k \in \{1, 2, 4, 8, \dots\}$ kiểm tra tập $S_k$ theo quy tắc **"lấy $k$, bỏ $k$"** (tức các chỉ số có bit thứ $\log_2 k$ bằng $1$).`,
          },
          {
            label: String.raw`Khả năng phát hiện lỗi của CRC (đa thức sinh $G(x)$ bậc $r$) & Khoảng cách $d_{\min}$`,
            formula: String.raw`\text{Burst error length } \le r \text{ detected 100\%}; \qquad t_{\text{detect}} = d_{\min} - 1, \qquad t_{\text{correct}} = \left\lfloor \frac{d_{\min} - 1}{2} \right\rfloor`,
            condition: String.raw`Nếu $G(x)$ có hệ số tự do khác $0$ và chia hết cho $(x + 1)$ (số hạng chẵn), CRC phát hiện $100\%$ mọi lỗi $1$ bit, $2$ bit và mọi lỗi số lẻ bit.`,
          },
        ],
        quickMethod:
          '1) **CỰC KỲ LƯU Ý Ở ĐỀ #02**: Đề kiểm tra **CẢ HAI quy ước Odd Parity và Even Parity** trên cả Hamming(7,4) lẫn Hamming(11,7)! Luôn gạch chân ngay chữ **Odd Parity** (tổng số bit `1` trong mỗi nhóm kiểm tra là số **LẺ**) hay **Even Parity** (tổng số bit `1` là số **CHẴN**) trước khi đặt bút tính. 2) Khi tìm bit lỗi ở bộ mã $11$ bit ($p = 4$ tại vị trí $1, 2, 4, 8$): kiểm tra từng nhóm $S_1, S_2, S_4, S_8$ xem nhóm nào **vi phạm** quy ước chẵn/lẻ, rồi cộng các trọng số $k$ vi phạm → vị trí lỗi duy nhất! 3) Với **CRC**: nối $r$ số `0` sau $D$, chia XOR từng bước khi bit đầu còn là `1` (không bao giờ nhớ/mượn).',
        pitfall:
          'Áp nhầm công thức **Even Parity** cho câu hỏi ghi rõ **Odd Parity** (làm đảo ngược toàn bộ bit kiểm tra hoặc ra sai hội chứng); đếm nhầm vị trí dữ liệu `d3, d5, d6, d7, d9, d10, d11` (quên chừa trống vị trí lũy thừa của 2 là `1, 2, 4, 8`); quên rằng bảng **ARP** chỉ ánh xạ IP sang MAC trong phạm vi **1 LAN cục bộ**.',
      },
    ],
    examChecklist: [
      String.raw`Đề #02 có mật độ tính toán cao nhất: kiểm tra đơn vị **bit vs Byte**, **ms vs s**, **km vs m**, **Mbps ($10^6$) vs Gbps ($10^9$)** trước mọi phép chia.`,
      String.raw`Gạch chân rõ quy ước **Odd Parity** hay **Even Parity** ở các câu **Mã Hamming** (và kiểm tra lại nhóm "lấy $k$, bỏ $k$" cho $k = 1, 2, 4, 8$).`,
      String.raw`Ở bài **Phân mảnh IPv4**, luôn kiểm tra 3 điều kiện: $P_{\max}$ chia hết cho $8$, tổng payload các mảnh bằng $L_{\text{orig}} - 20$, và ` +
        '`Offset` bằng byte bắt đầu chia 8.',
      String.raw`Với **VLSM ($< 10$ câu)**, luôn sắp xếp phòng ban từ lớn xuống nhỏ, cộng $+2$ (Network + Broadcast) và kiểm tra ranh giới khối địa chỉ không chồng lấn.`,
    ],
  },

  // =========================================================================
  // 3. ĐỀ LUYỆN CHUẨN #03 — TÌNH HUỐNG GIAO THỨC & QUY TRÌNH THỰC TẾ
  // =========================================================================
  {
    examId: 'mock-CSC10008-exam-3',
    subjectCode: 'CSC10008',
    estimatedMinutes: 12,
    summary:
      String.raw`Đề 90 phút gồm **80 câu trắc nghiệm** (30 câu 1 chọn · 50 câu Nhiều lựa chọn) bám sát **phạm vi KTHP chuẩn hóa** (**Subnet $< 10$ câu**, loại bỏ NIC, Modem, cáp quang/media vật lý, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến). Đề #03 tập trung vào **tình huống giao thức & luồng vận hành thực tế**: Bridge/Switch 4 khung liên tiếp, Conditional GET, Socket API TCP Server, DNS Forwarder/Delegation, DHCP Relay Agent, ` +
      '`traceroute` (TTL + ICMP), NAT/PAT hai chiều và chuỗi "A Day in the Life".',
    items: [
      {
        id: 'prep-csc10008-exam3-i1',
        questionRefs: 'Câu 1–4, 31–33, 35–38',
        topicTitle: 'Khái niệm cơ bản (Extranet), 4 Độ trễ & Store-and-Forward, OSI / TCP-IP / Encapsulation & Wireshark',
        relatedTopicId: 'CSC10008-c1-t3',
        coreFormulas: [
          {
            label: String.raw`Độ trễ nút mạng, Cường độ lưu lượng & Store-and-Forward qua $N$ liên kết`,
            formula: String.raw`d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + \frac{L}{R} + \frac{d}{s}, \qquad I = \frac{L \cdot a}{R}, \qquad T_{\text{e2e, } P\text{ pkts}} = (N + P - 1)\frac{L}{R}`,
            condition: String.raw`Đảm bảo $L$ ở đơn vị bit ($1\ \text{Byte} = 8\ \text{bit}$). **Routing** = tính toán tuyến đường toàn cục; **Forwarding** = chuyển gói từ cổng vào ra cổng ra cục bộ tại Router.`,
          },
          {
            label: 'Thứ tự đóng gói Header từ ngoài vào trong (Wireshark Frame View)',
            formula: String.raw`\text{Frame} = \big[\, H_{\text{L2 (Ethernet)}} \;\big|\; H_{\text{L3 (IP)}} \;\big|\; H_{\text{L4 (TCP/UDP)}} \;\big|\; \text{App Data} \;\big|\; \text{FCS} \,\big]`,
            condition: String.raw`Bên gửi đóng gói từ trên xuống (L7 $\to$ L1); bên nhận tháo gỡ từ dưới lên (L1 $\to$ L7). Thiết bị L2 (Switch/Bridge) chỉ xử lý tới $H_{\text{L2}}$; Router xử lý tới $H_{\text{L3}}$.`,
          },
        ],
        quickMethod:
          '1) Nhận diện tình huống phân loại mạng: nội bộ nhân viên → **Intranet**; mở rộng có xác thực cho đối tác/nhà cung cấp bên ngoài → **Extranet**; mạng công cộng toàn cầu → **Internet**. 2) Khi theo dõi thông điệp $M$ đi qua Host → Switch → Router → Host: đánh dấu tầng cao nhất từng nút chạm tới (**Switch = L2**, **Router = L3**, **Host = L7**). 3) Đọc ảnh chụp gói tin kiểu **Wireshark**: lớp ngoài cùng là **Ethernet (L2)**, lồng trong là **IP (L3)**, tiếp theo là **TCP/UDP (L4)** và trong cùng là **HTTP/DNS/DHCP (L7)**.',
        pitfall:
          'Nhầm **Extranet** (mở có xác thực cho đối tác) với **Intranet** (thuần nội bộ) hoặc **WAN** (phạm vi địa lý); nhầm **Routing** (lập đường toàn cục) với **Forwarding** (chuyển mạch cục bộ qua bảng chuyển tiếp); tưởng Switch L2 tháo tới Header IP.',
      },
      {
        id: 'prep-csc10008-exam3-i2',
        questionRefs: 'Câu 5, 29, 39, 77–79',
        topicTitle: 'Truy vết Bridge & Switch (Bảng CAM), 3 Chế độ chuyển mạch, VLAN (802.1Q) & Biến đổi Header qua Thiết bị',
        relatedTopicId: 'CSC10008-c1-t4',
        coreFormulas: [
          {
            label: 'Quy tắc hành động của Bridge 2 nhánh & Switch nhiều cổng theo Bảng CAM',
            formula: String.raw`\text{Same segment/port: Filter (Drop)}; \qquad \text{Known other port: Forward}; \qquad \text{Unknown / FF:FF:FF:FF:FF:FF: Flood}`,
            condition:
              'Bridge chỉ nối 2 nhánh vật lý, hủy khung nếu nguồn và đích cùng nhánh và **không tìm đường tối ưu** khi có nhiều tuyến. Switch tự học `Src MAC → Ingress Port` trên mọi khung đến.',
          },
          {
            label: 'Ma trận biến đổi Header L2 / L3 / L4 qua 3 thiết bị trung gian',
            formula: String.raw`\begin{aligned}
\text{Switch L2:} &\quad \text{MAC: same},\quad \text{IP: same},\quad \text{Port: same} \\
\text{Router (no NAT):} &\quad \text{MAC: rewritten per hop},\quad \text{IP: same (TTL}-1\text{)},\quad \text{Port: same} \\
\text{NAT/PAT Router:} &\quad \text{MAC: rewritten},\quad \text{Src/Dst IP \& Port: rewritten via NAT table}
\end{aligned}`,
            condition:
              'Nhớ 4 mã `EtherType` chuẩn trong khung Ethernet 802.3: `0x0800` (IPv4), `0x0806` (ARP), `0x86DD` (IPv6), `0x8100` (VLAN 802.1Q).',
          },
        ],
        quickMethod:
          '1) Với bài **truy vết 4 khung nối tiếp trên Switch bảng rỗng**: kẻ bảng nhỏ `MAC | Port` ngay ngoài nháp; ở mỗi khung cập nhật `Src MAC` trước rồi mới quyết định `Flood` hay `Forward` theo `Dest MAC` — đặc biệt để ý các khung sau tận dụng ngay địa chỉ vừa học từ khung trước! 2) Với bài **Bridge có sẵn bảng MAC–Port**: kiểm tra ngay `Src` và `Dest` có cùng `Port` không — nếu cùng nhánh vật lý thì Bridge **lọc/hủy (Drop/Filter)** chứ không chuyển sang nhánh kia. 3) Phân biệt **Switch L2** (chuyển theo MAC, cần VLAN 802.1Q để tách Broadcast Domain) với **Switch L3** (có khả năng định tuyến IP nội bộ giữa các VLAN).',
        pitfall:
          'Quên cập nhật `Src MAC` của khung hiện tại trước khi chuyển sang khung kế tiếp; quên rằng trên **Switch L2**, cả MAC lẫn IP đều không bị đổi (Router mới viết lại Src/Dst MAC); nhầm **Cut-through (`14B`)** có kiểm CRC.',
      },
      {
        id: 'prep-csc10008-exam3-i3',
        questionRefs: 'Câu 6, 11, 14, 27, 34, 40–45, 47, 48, 71',
        topicTitle: 'Tầng Application Thực tế: 6 Dịch vụ, Socket API TCP/UDP, Conditional GET (304), Web Cache & Email/FTP',
        relatedTopicId: 'CSC10008-c2-t3',
        coreFormulas: [
          {
            label: 'Trình tự hàm chuẩn Socket API (TCP Server vs TCP Client vs UDP) & Định danh tiến trình',
            formula: String.raw`\text{Process ID} = (\text{IP},\ \text{Port}); \qquad \text{TCP Server: } \texttt{socket} \to \texttt{bind} \to \texttt{listen} \to \texttt{accept} \to \texttt{recv/send} \to \texttt{close}`,
            condition:
              'TCP Client: `socket → connect → send/recv → close`. UDP không thiết lập kết nối nên không có `listen`/`accept`: dùng `socket → bind → recvfrom/sendto`.',
          },
          {
            label: 'Cơ chế Conditional GET trên Web Cache & Công thức giảm tải truy nhập',
            formula: String.raw`\text{Cache} \xrightarrow{\texttt{If-Modified-Since}} \text{Origin} \xrightarrow{\texttt{304 Not Modified}\ (\text{empty body})} \text{Cache}; \qquad I_{\text{new}} = (1 - p)\frac{a L}{R}`,
            condition:
              'Nếu tài nguyên trên Origin Server **đã đổi** sau mốc thời gian gửi lên, server trả **`200 OK`** kèm đầy đủ nội dung mới để Cache cập nhật.',
          },
        ],
        quickMethod:
          '1) Gặp tình huống **Conditional GET**: đối chiếu mốc `If-Modified-Since` Cache gửi đi với mốc `Last-Modified` trên Origin Server — nếu **chưa thay đổi** → **`304 Not Modified`** (không gửi lại thân đối tượng, tiết kiệm băng thông); nếu **mới hơn** → **`200 OK`** kèm bản mới. 2) Gặp tình huống **Email kết hợp Mail Reader + Webmail**: chiều gửi từ Mail Reader lên Mail Server và giữa hai Mail Server dùng **SMTP (`25/587`)**; phía người nhận mở **Webmail trên trình duyệt** thì chặng cuối giữa trình duyệt và Mail Server dùng **HTTP/HTTPS** (không dùng POP3/IMAP). 3) Nhớ nhanh 6 dịch vụ tầng Application (`Web, Email, FTP` dùng TCP; `Voice/Video, Game, DNS` dùng UDP) và so sánh **SMTP (Push, 7-bit ASCII, nhiều đối tượng trong multipart)** vs **HTTP (Pull, mỗi đối tượng 1 response)**.',
        pitfall:
          'Đảo thứ tự `listen()` và `accept()` ở TCP Server hoặc gán nhầm `listen/accept` cho UDP; tưởng rằng người nhận dùng **Webmail** thì trình duyệt nói chuyện trực tiếp bằng POP3/IMAP (thực tế trình duyệt dùng **HTTP/HTTPS**); nhầm mã **`304 Not Modified`** vẫn chứa toàn bộ thân file.',
      },
      {
        id: 'prep-csc10008-exam3-i4',
        questionRefs: 'Câu 7–10, 12, 46, 49, 50, 75',
        topicTitle: 'Quy trình DNS (Forwarder vs Delegation, ICANN), DHCP DORA & Relay Agent (giaddr) & Proxy–Firewall',
        relatedTopicId: 'CSC10008-c2-t4',
        coreFormulas: [
          {
            label: 'Địa chỉ (Src/Dst IP : Port) trong 4 bước DHCP DORA & Vai trò DHCP Relay Agent',
            formula: String.raw`\text{Discover: } (\texttt{0.0.0.0:68} \to \texttt{255.255.255.255:67}); \qquad \text{Cross-subnet: Router Relay sets } \texttt{giaddr}`,
            condition:
              'Vì Router mặc định **chặn Broadcast L3** (`255.255.255.255`), khi DHCP Server nằm ở subnet khác phải bật **DHCP Relay Agent** (trường `giaddr` mang IP cổng Router ở subnet client, `yiaddr` là IP cấp cho client, `chaddr` là MAC client).',
          },
          {
            label: 'Triển khai DNS doanh nghiệp: Conditional Forwarder vs Zone Delegation',
            formula: String.raw`\text{Forwarder: delegate external lookup by domain suffix}; \qquad \text{Delegation: publish } \texttt{NS} + \texttt{A}\ \text{for child subdomain}`,
            condition:
              'Truy vấn thường dùng **UDP 53**, Zone Transfer dùng **TCP 53**; phân cấp chuẩn: `Local → Root (13 logical) → TLD → Authoritative`.',
          },
        ],
        quickMethod:
          '1) Phân biệt 2 yêu cầu DNS doanh nghiệp cực hay hỏi: chuyển tiếp truy vấn cho một miền **bên ngoài cụ thể** sang máy chủ chỉ định → **Conditional Forwarder**; chia quyền quản trị một **miền con nội bộ** cho máy chủ DNS khác quản lý độc lập → **DNS Delegation** (tạo bản ghi `NS` + `A`). 2) Gặp câu **DHCP qua Router**: nhớ ngay **Broadcast không qua Router** nên cần **DHCP Relay Agent** chuyển tiếp bản tin Discover thành **Unicast** tới DHCP Server tập trung và điền `giaddr` để Server biết cấp IP đúng dải subnet nào. 3) Chốt cặp **Transparent Proxy** (tự chuyển hướng lưu lượng Web cache/ẩn IP, **không cần cấu hình trình duyệt**) vs **Firewall** (lọc chặn theo chính sách bảo mật L3/L4 hoặc L7).',
        pitfall:
          'Ghi nhầm địa chỉ nguồn của `DHCP Discover` là IP subnet (chưa có IP nên bắt buộc là **`0.0.0.0:68`** gửi tới **`255.255.255.255:67`**); nhầm `giaddr` (Gateway/Relay IP) với `yiaddr` (Your IP cấp cho client); nhầm **Conditional Forwarder** với **Zone Delegation**.',
      },
      {
        id: 'prep-csc10008-exam3-i5',
        questionRefs: 'Câu 13, 15–18, 51–60, 74',
        topicTitle: 'Tầng Giao vận: Phân kênh Multi-Tab, GBN/SR, TCP Seq/Ack, Flow Control (rwnd), 3-Way & 4-Way Teardown',
        relatedTopicId: 'CSC10008-c3-t3',
        coreFormulas: [
          {
            label: 'Phân kênh Socket (UDP 2-tuple vs TCP 4-tuple) & 3 Dải số hiệu Port (16-bit)',
            formula: String.raw`\text{Well-known: } 0\text{--}1023, \qquad \text{Registered: } 1024\text{--}49151, \qquad \text{Dynamic/Ephemeral: } 49152\text{--}65535`,
            condition:
              'Hai tab trình duyệt trên cùng 1 máy kết nối tới cùng Web Server (`TCP 443`) có **Src Port khác nhau** → 2 bộ 4-tuple khác nhau → 2 TCP socket độc lập trên Server.',
          },
          {
            label: 'Kiểm soát luồng (rwnd), Cửa sổ hiệu dụng & Đóng kết nối Full-Duplex 4 bước',
            formula: String.raw`\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead}); \qquad \text{FIN} \to \text{ACK} \text{ (half-close)} \to \text{FIN} \to \text{ACK}`,
            condition:
              'Sau 2 bước đầu (`FIN → ACK`), kênh ở trạng thái **half-close**: bên nhận `FIN` vẫn có thể gửi nốt dữ liệu còn lại trước khi phát `FIN` chiều ngược lại.',
          },
          {
            label: 'Hiệu suất kênh Pipelining & Nghịch lý Selective Repeat (SR Dilemma)',
            formula: String.raw`U_{\text{sender}} = \frac{N \cdot L/R}{\text{RTT} + L/R}; \qquad W_{\text{GBN}} \le 2^k - 1, \qquad W_{\text{SR}} \le 2^{k-1}`,
            condition: String.raw`Nếu $W_{\text{SR}} > 2^{k-1}$, bên nhận không phân biệt được gói tin **mới** với gói tin **truyền lại** có trùng số thứ tự sau khi quay vòng modulo $2^k$.`,
          },
        ],
        quickMethod:
          '1) Gặp câu **multi-tab trên cùng Host**: nhớ mỗi kết nối TCP mở 1 **ephemeral port** riêng → Server tạo 1 socket riêng cho mỗi 4-tuple; ngược lại mọi gói UDP cùng tới `(Dst IP, Dst Port)` đều đổ vào **1 UDP socket chung**. 2) Gặp câu **TCP 4-Way Teardown**: sau khi nhận `FIN` và gửi `ACK` xác nhận (`Ack = Seq + 1`), bên chủ động đóng vào `FIN_WAIT_2` và sau khi nhận `FIN` chiều về + gửi `ACK` cuối phải đợi **`TIME_WAIT`** (' +
          String.raw`$2\,\text{MSL}$` +
          ') để bảo đảm ACK cuối đến đích (tránh treo/nhiễu gói trễ). 3) Gặp câu **TCP Header 20B**: kiểm tra đủ 6 cờ (`URG, ACK, PSH, RST, SYN, FIN`), `Header Length` (đơn vị 4 bytes), `rwnd` và `Urgent Pointer`.',
        pitfall:
          'Tưởng rằng khi bên A gửi `FIN` ở bước 1 thì bên B không được gửi dữ liệu nữa (sai — TCP là **full-duplex**, đóng độc lập từng chiều); quên rằng bên nhận UDP phân kênh chỉ theo **2-tuple** `(Dst IP, Dst Port)`; nhầm biên trên ' +
          String.raw`$W_{\text{GBN}} = 2^k - 1$ với $W_{\text{SR}} = 2^{k-1}$.`,
      },
      {
        id: 'prep-csc10008-exam3-i6',
        questionRefs: 'Câu 19–23, 61–64, 66, 67',
        topicTitle: 'Tầng Mạng IPv4: Phân mảnh, CIDR/VLSM (< 10 câu), NAT/PAT Hai chiều & Cơ chế traceroute (ICMP)',
        relatedTopicId: 'CSC10008-c4-t3',
        coreFormulas: [
          {
            label: String.raw`Cơ chế lệnh ` + '`traceroute`' + String.raw` qua $m$ Router trung gian (TTL + ICMP)`,
            formula: String.raw`\text{Probe } j\ (\text{TTL}=j) \xrightarrow{\text{Router } j:\ \text{TTL}\to 0} \text{ICMP Time Exceeded (Type 11, Code 0)}`,
            condition:
              'Khi gói dò tới đúng **host đích** (gửi tới cổng UDP không dùng), đích trả về **ICMP Destination Port Unreachable (Type 3, Code 3)** để dừng `traceroute`.',
          },
          {
            label: 'Kiểm tra 2 IP cùng Subnet & Phân mảnh IPv4 / Dịch NAT–PAT',
            formula: String.raw`\text{Same Subnet} \iff (\text{IP}_1 \mathbin{\&} \text{Mask}) = (\text{IP}_2 \mathbin{\&} \text{Mask}); \qquad P_{\max} = \left\lfloor \frac{\text{MTU} - 20}{8} \right\rfloor \times 8`,
            condition:
              'Gói tin IPv4 đi qua mỗi Router sẽ giảm `TTL` đi 1 và phải **tính lại `Header Checksum`** tại từng Router.',
          },
        ],
        quickMethod:
          String.raw`1) **Kiểm tra CIDR nhanh**: xác định bậc nhảy $B = 2^{32-p}$ (nếu $p \ge 24$) hoặc $B = 2^{24-p}$ (nếu $16 \le p < 24$), chia phần nguyên để ra đúng **Network ID**, cộng $B - 1$ ra **Broadcast**, rồi đối chiếu xem IP thứ hai có rơi trong khoảng ` +
          '`[NetID, Broadcast]` không. 2) **NAT/PAT hai chiều**: chiều đi từ LAN ra Internet thay `Src IP:Port` bằng `WAN IP:MappedPort` (giữ nguyên `Dst IP:Port`); chiều phản hồi từ Server về Router có `Dst = WAN IP:MappedPort` và Router tra bảng đổi lại thành `LAN IP:OrigPort`. 3) **3 ngoại lệ KHÔNG sinh ICMP lỗi**: không báo lỗi cho gói tin lỗi ICMP, không báo lỗi cho mảnh IP không phải mảnh đầu (`Offset > 0`), và không báo lỗi cho địa chỉ Broadcast/Multicast.',
        pitfall:
          'Tưởng `traceroute` kết thúc bằng ICMP Time Exceeded tại đích (sai — tại đích là **Port Unreachable** hoặc **Echo Reply** tùy hệ điều hành); nhầm chiều đổi địa chỉ ở NAT (chiều đi đổi **Src**, chiều về đổi **Dst**); quên rằng Router phải tính lại **IPv4 Header Checksum** sau mỗi lần giảm `TTL`.',
      },
      {
        id: 'prep-csc10008-exam3-i7',
        questionRefs: 'Câu 24, 65, 68–70',
        topicTitle: 'Trọng tâm IPv6: Rút gọn & Mở rộng RFC 5952, Xử lý tại Router (Hop Limit) & Tunneling',
        relatedTopicId: 'CSC10008-c4-t4',
        coreFormulas: [
          {
            label: 'Xử lý gói IPv6 tại Router trung gian & Base Header cố định 40 bytes',
            formula: String.raw`\text{Router action on IPv6: } \text{Hop Limit} \leftarrow \text{Hop Limit} - 1, \quad \text{NO Checksum recompute}, \quad \text{NO Fragmentation}`,
            condition:
              'Nếu gói IPv6 vượt MTU liên kết kế tiếp, Router **hủy gói** và gửi ngược `ICMPv6 Packet Too Big` về nguồn để nguồn tự điều chỉnh kích thước.',
          },
          {
            label: 'Quy tắc rút gọn / mở rộng RFC 5952 & Hệ thống địa chỉ IPv6',
            formula: String.raw`\text{Expand } \texttt{::}: \text{insert } (8 - k)\ \text{groups of } \texttt{0000}; \qquad \text{Zero pad each group to 4 hex digits}`,
            condition:
              String.raw`Trong đó $k$ là tổng số nhóm thập lục phân hiện diện ở hai bên dấu ` +
              '`::`. IPv6 dài 128 bit (16 bytes), gồm 3 loại chính: **Unicast**, **Multicast** (`ff00::/8`) và **Anycast** (không có Broadcast).',
          },
        ],
        quickMethod:
          '1) Gặp câu kết hợp **rút gọn IPv6 + hành vi Router**: rút gọn theo RFC 5952 trước (bỏ `0` đầu mỗi nhóm, thay đúng 1 chuỗi `0000` dài nhất ' +
          String.raw`$\ge 2$ nhóm` +
          ' bằng `::`), rồi chốt hành vi Router — chỉ giảm `Hop Limit` đi 1, **không kiểm/tính lại Header Checksum** và **không phân mảnh**. 2) Khi so sánh IPv4 vs IPv6: đối chiếu nhanh cặp trường đổi tên: `TTL` → `Hop Limit`, `Protocol` → `Next Header`, `Total Length` → `Payload Length` (chỉ tính phần sau 40B Base Header).',
        pitfall:
          'Nhầm rằng Router IPv6 vẫn phải tính lại Header Checksum khi giảm `Hop Limit` (IPv6 đã **loại bỏ hoàn toàn** Header Checksum để tăng tốc chuyển tiếp!); mở rộng `::` thừa hoặc thiếu 1 nhóm `0000` (luôn đếm lại đúng **8 nhóm** sau khi mở rộng).',
      },
      {
        id: 'prep-csc10008-exam3-i8',
        questionRefs: 'Câu 25, 26, 28, 30, 72, 73, 76, 80',
        topicTitle: 'Tầng Liên kết dữ liệu: CRC, Hamming(7,4), ARP Request khác Subnet & "A Day in the Life"',
        relatedTopicId: 'CSC10008-c5-t4',
        coreFormulas: [
          {
            label: 'Quy tắc gửi ARP khi đích cùng Subnet vs khác Subnet',
            formula: String.raw`\text{Same Subnet} \implies \text{ARP for Dest Host IP}; \qquad \text{Different Subnet} \implies \text{ARP for Default Gateway IP}`,
            condition:
              'Ở chặng LAN đầu tiên khi gửi gói ra ngoài subnet: `Dst IP = Dest Host IP` (giữ nguyên toàn tuyến), nhưng `Dst MAC = Default Gateway MAC` (chỉ đi 1 chặng LAN).',
          },
          {
            label: String.raw`CRC Modulo-2 & Mã Hamming ($d_{\min}$, bất đẳng thức $2^p \ge d + p + 1$)`,
            formula: String.raw`R = (D \cdot 2^r) \bmod_2 G, \qquad 2^p \ge d + p + 1, \qquad t_{\text{detect}} = d_{\min} - 1, \qquad t_{\text{correct}} = \left\lfloor\frac{d_{\min} - 1}{2}\right\rfloor`,
            condition:
              String.raw`Even Parity Hamming(7,4) tại vị trí $1, 2, 4$: tổng số bit ` +
              '`1` của từng nhóm ' +
              String.raw`$\{1,3,5,7\}$, $\{2,3,6,7\}$, $\{4,5,6,7\}$ phải là số **chẵn**.`,
          },
        ],
        quickMethod:
          '1) **Bài toán gửi khác Subnet (Host A → Switch → Router → Host B)**: khi bảng ARP của Host A đang rỗng, Host A so sánh `IP_A & Mask` với `IP_B & Mask` thấy khác subnet → phát **ARP Request Broadcast** hỏi MAC của **Default Gateway (cổng Router nối với LAN của A)** — KHÔNG bao giờ hỏi trực tiếp MAC của Host B! 2) **Kịch bản "A Day in the Life"** (máy mới cắm dây, mọi cache rỗng): bám đúng 5 chặng kèm đóng gói tầng dưới: **(1) DHCP DORA** (trong UDP → IP `0.0.0.0→255.255.255.255` → Ethernet `FF:FF:FF:FF:FF:FF`); **(2) ARP** cho Gateway; **(3) DNS** (UDP 53 tới DNS Server qua MAC của Gateway); **(4) TCP 3-Way Handshake** tới IP web server; **(5) HTTP GET / Response**.',
        pitfall:
          'Chọn Host A phát ARP Request hỏi trực tiếp địa chỉ MAC của Host B ở khác mạng (sai — ARP Broadcast bị Router chặn lại và chỉ hoạt động nội bộ 1 LAN); đảo thứ tự pha **ARP cho Gateway** và **DNS** trong "A Day in the Life" (phải có MAC Gateway trước mới đóng khung Ethernet gửi gói DNS ra ngoài LAN được!).',
      },
    ],
    examChecklist: [
      'Đọc kỹ sơ đồ tình huống ở Phần I: xác định đúng **cùng subnet hay khác subnet**, bảng **CAM/ARP đang rỗng hay đã có mục**, và quy trình diễn ra ở chặng nào.',
      'Với **DHCP & DNS doanh nghiệp**, kiểm tra kỹ cặp cổng (`Server 67 / Client 68`, `UDP/TCP 53`), vai trò `giaddr` (Relay Agent) và phân biệt **Forwarder vs Delegation**.',
      String.raw`Thuộc lòng thứ tự 5 pha **"A Day in the Life"**: **DHCP $\to$ ARP (Gateway) $\to$ DNS $\to$ TCP 3-Way $\to$ HTTP**, và quy tắc biến đổi ` +
        '`(MAC, IP, Port)` qua Switch L2, Router và NAT Router.',
      String.raw`Kiểm soát thời gian **80 câu / 90 phút** (Subnet chỉ $< 10$ câu), ưu tiên kiểm tra thật kỹ các phát biểu Đúng/Sai độc lập ở Câu 31–80.`,
    ],
  },

  // =========================================================================
  // 4. ĐỀ LUYỆN CHUẨN #04 — QUÉT BẪY TRẮC NGHIỆM & PHÂN BIỆT KHÁI NIỆM
  // =========================================================================
  {
    examId: 'mock-CSC10008-exam-4',
    subjectCode: 'CSC10008',
    estimatedMinutes: 12,
    summary:
      String.raw`Đề 90 phút gồm **80 câu trắc nghiệm** (30 câu 1 chọn · 50 câu Nhiều lựa chọn) bám sát **phạm vi KTHP chuẩn hóa** (**Subnet $< 10$ câu**, loại bỏ NIC, Modem, cáp quang/media vật lý, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến). Đề #04 chuyên biệt **quét bẫy phủ định ("SAI", "KHÔNG ĐÚNG") & phân biệt khái niệm dễ nhầm**: đơn vị Byte/bit, HTTP stateless & Cookie, DNS UDP/TCP 53, Firewall–Proxy–NAT, 2 host trùng cổng nguồn, ` +
      '`min(cwnd, rwnd)`, subnet không phải lũy thừa 2 và các prefix đặc biệt `/30, /31, /32`.',
    items: [
      {
        id: 'prep-csc10008-exam4-i1',
        questionRefs: 'Câu 1–3, 5, 31–37',
        topicTitle: 'Quét Bẫy Chương 1: Đổi Đơn vị KB/bit, 4 Độ trễ, Bandwidth vs Throughput, Circuit vs Packet & OSI/TCP-IP',
        relatedTopicId: 'CSC10008-c1-t2',
        coreFormulas: [
          {
            label: 'Quy ước đơn vị truyền thông (SI hệ 10) & 4 nguồn độ trễ nút mạng',
            formula: String.raw`1\ \text{KB} = 1000\ \text{B} = 8000\ \text{bits}, \qquad 1\ \text{Mbps} = 10^6\ \text{bit/s}, \qquad d_{\text{trans}} = \frac{L}{R} \;\neq\; d_{\text{prop}} = \frac{d}{s}`,
            condition: String.raw`Trong truyền thông mạng, tiền tố $K, M, G$ dùng lũy thừa của $10$ ($10^3, 10^6, 10^9$); luôn đổi $L$ sang **bit** trước khi chia $R$.`,
          },
          {
            label: 'Cặp khái niệm dễ bị đánh tráo nhất ở Chương 1',
            formula: String.raw`\text{Throughput} \le \text{Bandwidth}; \qquad d_{\text{queue}} \text{ grows sharply as } \frac{La}{R} \to 1; \qquad \text{OSI (7 layers)} \leftrightarrow \text{TCP/IP (4/5 layers)}`,
            condition: String.raw`Mất gói xảy ra khi hàng đợi hữu hạn bị đầy ($La/R$ vượt ngưỡng) — **Packet Switching** chia sẻ băng thông linh hoạt nhưng có thể nghẽn; **Circuit Switching** dành tài nguyên cố định, cần pha thiết lập mạch và lãng phí khi nhàn rỗi.`,
          },
        ],
        quickMethod:
          String.raw`1) Gặp câu phủ định (**"SAI"** / **"KHÔNG ĐÚNG"**), quét ngay 4 kiểu đánh tráo quen thuộc: **(a)** tráo $d_{\text{trans}}$ (do tốc độ link $L/R$) với $d_{\text{prop}}$ (do khoảng cách $d/s$); **(b)** nói ` +
          '`Throughput > Bandwidth`; **(c)** gắn nhầm mã hóa/nén cho tầng Session hoặc Application thay vì **Presentation (L6)**; **(d)** tráo vai trò **IETF (RFC)**, **IEEE (802.x)**, **ICANN (tên miền/IP)** và **ITU**. 2) Phân biệt rõ 4 kiểu truyền: **Unicast** (1–1), **Broadcast** (1–tất cả trong miền), **Multicast** (1–nhóm đăng ký), **Anycast** (1–nút gần nhất trong nhóm).',
        pitfall:
          'Đọc lướt bỏ sót từ phủ định **"SAI"** hoặc **"KHÔNG ĐÚNG"** nên chọn nhầm mệnh đề đúng; dùng `1024` thay vì `1000` khi đề ghi rõ quy ước truyền thông; nhầm **Jitter** (độ biến thiên độ trễ giữa các gói) với tổng độ trễ trung bình.',
      },
      {
        id: 'prep-csc10008-exam4-i2',
        questionRefs: 'Câu 29, 38, 39, 77, 78',
        topicTitle: 'Phân biệt Bridge, Switch L2, VLAN (802.1Q cô lập Broadcast), Switch L3, Router & Bảng CAM',
        relatedTopicId: 'CSC10008-c5-t4',
        coreFormulas: [
          {
            label: 'Phạm vi lan truyền Broadcast (ARP Request) trên Switch chia VLAN 802.1Q',
            formula: String.raw`\text{ARP Broadcast } (\texttt{FF:FF:FF:FF:FF:FF}) \text{ inside } \text{VLAN } A \implies \text{only ports in VLAN } A \text{ receive it}`,
            condition:
              'Khi **chưa có thiết bị Layer 3** (Router / Switch L3) kết nối giữa hai VLAN, mọi khung (kể cả Broadcast và Unicast) từ `VLAN A` tuyệt đối không thể sang `VLAN B`.',
          },
          {
            label: 'Thang phân cấp 5 thành phần L2–L3 & 3 chế độ chuyển mạch Switch',
            formula: String.raw`\text{Bridge (2 segs, L2)} \to \text{Switch L2 (multi-port, CAM)} \to \text{VLAN 802.1Q (splits BD)} \to \text{Switch L3 / Router (IP routing)}`,
            condition:
              'Khung Ethernet 802.3 gắn thẻ 802.1Q thêm **4 bytes** (`TPID = 0x8100` + `TCI`). 3 chế độ: `Cut-through (14B)`, `Fragment-free (64B)`, `Store-and-Forward (full + CRC)`.',
          },
        ],
        quickMethod:
          '1) Gặp bài **ARP Broadcast trên Switch 2 VLAN (chưa có Router)**: gói ARP chỉ đi tới các cổng thuộc **cùng VLAN nguồn** (trừ cổng vào) và bị chặn hoàn toàn với VLAN còn lại. 2) Quét nhanh các phát biểu bẫy về Switch/Bridge/Ethernet: **Bridge** không biết tìm đường đi tối ưu khi có vòng lặp/đa đường; **Switch L2** không sửa địa chỉ MAC trong khung khi chuyển tiếp; **Dest MAC** đứng trước **Src MAC** trong khung Ethernet là để hỗ trợ **Cut-through (`14B`)** chuyển tiếp sớm.',
        pitfall:
          'Tưởng rằng trên cùng một Switch vật lý, gói Broadcast `FF:FF:FF:FF:FF:FF` vẫn tràn sang các VLAN khác (sai — VLAN sinh ra chính để **cô lập Broadcast Domain**!); nhầm `EtherType` của IPv4 (`0x0800`), ARP (`0x0806`), IPv6 (`0x86DD`) và 802.1Q (`0x8100`).',
      },
      {
        id: 'prep-csc10008-exam4-i3',
        questionRefs: 'Câu 4, 6–8, 12, 40–44, 46, 47, 75, 76',
        topicTitle: 'Quét Bẫy Application: 6 Dịch vụ, HTTP Stateless vs Cookie (An toàn mạng), FTP Active & SMTP/POP3/IMAP',
        relatedTopicId: 'CSC10008-c2-t2',
        coreFormulas: [
          {
            label: 'Bộ đôi đối lập kinh điển ở Tầng Application',
            formula: String.raw`\text{HTTP: Pull, Stateless, In-band} \quad \text{vs.} \quad \text{SMTP: Push (25)} \quad \text{vs.} \quad \text{FTP: Out-of-band (21/20), Stateful}`,
            condition:
              'Truy cập hộp thư phía nhận: **POP3 (`110`)** tải về & mặc định xóa khỏi server (không đồng bộ thư mục đa thiết bị); **IMAP (`143`)** giữ & đồng bộ trạng thái/thư mục trực tiếp trên server.',
          },
          {
            label: 'Chuỗi tiến hóa HTTP/1.1 → HTTP/2 → HTTP/3 & An toàn Cookie / HTTPS',
            formula: String.raw`\text{HTTP/1.1 (TCP, text)} \to \text{HTTP/2 (TCP, binary frames)} \to \text{HTTP/3 (QUIC over UDP 443)}`,
            condition:
              '**Cookie** tự nó là tập tin/chuỗi nhận dạng trạng thái do server cấp qua `Set-Cookie`, **KHÔNG phải** là mã độc/virus và **KHÔNG tự mã hóa** đường truyền (cần **HTTPS/TLS** + thuộc tính `HttpOnly/Secure` để giảm nguy cơ đánh cắp phiên).',
          },
        ],
        quickMethod:
          '1) Quét ngay **4 bẫy HTTP & Cookie**: (i) khẳng định HTTP có trạng thái (SAI — HTTP stateless); (ii) khẳng định Cookie tự thực thi mã như virus hoặc tự mã hóa kết nối (SAI — Cookie chỉ là dữ liệu văn bản, rủi ro chính là theo dõi quyền riêng tư và bị lộ/đánh cắp phiên nếu truyền không mã hóa); (iii) nói HTTP/2 đã loại bỏ hoàn toàn TCP (SAI — HTTP/2 vẫn chạy trên TCP, chỉ **HTTP/3** mới dùng QUIC/UDP); (iv) nhầm **Active FTP** (Server dùng cổng `20` mở ngược kênh Data tới Client). 2) Với **DASH / CDN / BitTorrent**: **DASH** cho **Client** tự chọn mức bitrate từng chunk theo băng thông đo được; **CDN** có 2 chiến lược **Enter Deep** (đặt sâu ở nhiều mạng truy nhập) vs **Bring Home** (ít cụm lớn gần POP); **BitTorrent** dùng `rarest first` và `tit-for-tat` (top-4 đổi mỗi `10 s`, optimistic unchoke `30 s`).',
        pitfall:
          'Bị đánh lừa rằng **HTTP/2** chạy trên UDP (phải là **HTTP/3** chạy QUIC/UDP); nhầm **POP3** với **IMAP** khi đề nhấn mạnh đồng bộ cây thư mục đa thiết bị; tin rằng Cookie có thể tự chạy mã độc hoặc tự thay thế HTTPS để chống nghe lén.',
      },
      {
        id: 'prep-csc10008-exam4-i4',
        questionRefs: 'Câu 9–11, 45, 48–50, 71',
        topicTitle: 'Quét Bẫy DNS (UDP/TCP 53, ICANN, Authoritative vs Non-Auth), DHCP DORA & Phân biệt Firewall–Proxy–NAT',
        relatedTopicId: 'CSC10008-c2-t4',
        coreFormulas: [
          {
            label: 'Ma trận phân biệt 3 cơ chế biên mạng: Firewall vs Proxy vs NAT',
            formula: String.raw`\text{Firewall: filter/block by security policy} \;\neq\; \text{Proxy: relay/cache/hide IP} \;\neq\; \text{NAT: translate IP/Port}`,
            condition:
              'Firewall L3/L4 lọc theo **IP, Port, cờ TCP**; Firewall L7 (Application) phân tích nội dung ứng dụng; **Transparent Proxy** chặn/chuyển hướng lưu lượng tự động mà client **không phải cấu hình tay**.',
          },
          {
            label: 'Bản ghi DNS trọng yếu & Phân biệt Authoritative vs Non-Authoritative Answer',
            formula: String.raw`\texttt{A}\ (\text{IPv4}),\ \texttt{AAAA}\ (\text{IPv6}),\ \texttt{NS}\ (\text{Name Server}),\ \texttt{CNAME}\ (\text{Alias}),\ \texttt{MX}\ (\text{Mail}),\ \texttt{PTR}\ (\text{Reverse}),\ \texttt{SOA}\ (\text{Zone Admin})`,
            condition:
              'Câu trả lời lấy từ **bộ nhớ đệm (Cache)** của Local DNS là **Non-authoritative**; chỉ câu trả lời xuất phát trực tiếp từ máy chủ quản lý chính thức vùng tên miền đó mới là **Authoritative**.',
          },
        ],
        quickMethod:
          '1) Quét **3 bẫy kinh điển ở DNS**: (a) "DNS chỉ chạy trên UDP 53" → **SAI** (Zone Transfer và gói lớn dùng **TCP 53**); (b) "Mọi chặng DNS trên Internet đều là Recursive" → **SAI** (Host → Local là Recursive, còn Local → Root/TLD mặc định là **Iterative** để tránh quá tải Root); (c) "Bản ghi trong DNS Cache tồn tại vĩnh viễn" → **SAI** (hết hạn theo `TTL`). 2) Quét **3 bẫy ở DHCP**: thứ tự bắt buộc **D-O-R-A** (`Discover → Offer → Request → ACK`), **Server UDP 67 / Client UDP 68**, và DHCP ngoài IP còn cấp **Subnet Mask, Default Gateway và DNS Server**.',
        pitfall:
          'Nhầm câu trả lời từ Cache là `Authoritative`; đảo cổng DHCP `67/68` hoặc tưởng `DHCP Request` ban đầu gửi Unicast thay vì Broadcast; nhầm **NAT** là tường lửa toàn năng thay thế **Firewall** hay **Proxy**.',
      },
      {
        id: 'prep-csc10008-exam4-i5',
        questionRefs: 'Câu 13–18, 28, 51–60, 74',
        topicTitle: 'Quét Bẫy Giao vận: 2 Host trùng Port nguồn, min(cwnd, rwnd), MSS vs MTU, RDT/GBN/SR & TCP Header 20B',
        relatedTopicId: 'CSC10008-c3-t1',
        coreFormulas: [
          {
            label: 'Khác biệt cốt lõi khi phân kênh UDP (2-tuple) vs TCP (4-tuple) khi 2 Host trùng Src Port',
            formula: String.raw`\text{UDP Socket} \equiv (\text{Dst IP},\ \text{Dst Port}); \qquad \text{TCP Socket} \equiv (\text{Src IP},\ \text{Src Port},\ \text{Dst IP},\ \text{Dst Port})`,
            condition:
              'Dù 2 Host dùng **cùng Src Port**, trên Server: mọi gói **UDP** vào cùng cổng đích vẫn đi chung **1 UDP socket**, còn **TCP** vẫn mở **2 socket riêng biệt** vì khác `Src IP`.',
          },
          {
            label: 'Cửa sổ gửi hiệu dụng (Flow vs Congestion Control) & Quan hệ MSS với MTU',
            formula: String.raw`\text{Effective Send Window} = \min(\text{cwnd},\, \text{rwnd}), \qquad \text{MSS} = \text{MTU} - H_{\text{IP}} - H_{\text{TCP}}`,
            condition: String.raw`**MSS** là kích thước tối đa phần **dữ liệu tầng ứng dụng** trong 1 TCP segment (KHÔNG bao gồm TCP/IP Header; ví dụ với $\text{MTU} = 1500\ \text{B}$ và header chuẩn $20 + 20\ \text{B}$ thì $\text{MSS} = 1460\ \text{B}$).`,
          },
          {
            label: 'Chuỗi tiến hóa RDT (1.0 → 3.0) & Phân biệt TCP Tahoe vs Reno / QUIC',
            formula: String.raw`\text{rdt2.0 (ACK/NAK)} \to \text{rdt2.1 (0/1 seq)} \to \text{rdt2.2 (NAK-free)} \to \text{rdt3.0 (+ timer for packet loss)}`,
            condition:
              '**TCP** đảm bảo tin cậy, đúng thứ tự, flow & congestion control nhưng **KHÔNG đảm bảo timing (trễ tối đa) và băng thông tối thiểu**; **QUIC** triển khai tin cậy & đa luồng ngay trên **UDP** (khắc phục HOL blocking của HTTP/2).',
          },
        ],
        quickMethod:
          '1) Gặp câu **hai máy khách cùng dùng 1 cổng nguồn** gọi tới dịch vụ UDP và TCP trên cùng Server: áp ngay quy tắc `2-tuple` (UDP gom về 1 socket) vs `4-tuple` (TCP tách 2 socket theo `Src IP`). 2) Gặp câu **tính lượng dữ liệu tối đa chưa được ACK đang bay trên mạng**: lấy ngay **giá trị nhỏ hơn** giữa `cwnd` và `rwnd` — tuyệt đối không lấy tổng hay giá trị lớn hơn! 3) Gặp câu **bắt tay 3 bước + gửi đoạn dữ liệu đầu tiên**: bước 1 (`SYN=1, Seq=x`), bước 2 (`SYN=1, ACK=1, Seq=y, Ack=x+1`), bước 3 (`ACK=1, Seq=x+1, Ack=y+1`, tốn `0` Seq), nên đoạn dữ liệu đầu tiên sau đó vẫn bắt đầu ở **`Seq = x + 1`** và Server trả về **`Ack = (x + 1) + PayloadBytes`**.',
        pitfall:
          'Cộng nhầm `Seq` lên thêm 1 sau gói `ACK` thuần của bước 3 bắt tay; nhầm **MSS** đã bao gồm TCP Header (sai — MSS chỉ là kích thước **payload**!); tưởng rằng **TCP bảo đảm độ trễ nhỏ hơn ngưỡng** hoặc **TLS là một phần của tầng Giao vận chuẩn RFC 793** (TLS nằm ở tầng Ứng dụng trên nền TCP).',
      },
      {
        id: 'prep-csc10008-exam4-i6',
        questionRefs: 'Câu 19–22, 61–66, 68',
        topicTitle: 'Quét Bẫy IPv4: Classful & Địa chỉ Đặc biệt, Subnet không phải lũy thừa 2, Prefix /30–/32 (< 10 câu) & NAT',
        relatedTopicId: 'CSC10008-c4-t3',
        coreFormulas: [
          {
            label: String.raw`Chọn số bit mượn khi số Subnet yêu cầu $S$ KHÔNG phải lũy thừa của 2`,
            formula: String.raw`n = \lceil \log_2 S \rceil \iff 2^{n-1} < S \le 2^n, \qquad N_{\text{created}} = 2^n, \qquad N_{\text{usable/subnet}} = 2^{32 - (p_0 + n)} - 2`,
            condition:
              'Subnet Mask hợp lệ ở dạng nhị phân bắt buộc gồm **chuỗi bit `1` liên tiếp bên trái** theo sau bởi **chuỗi bit `0` liên tiếp bên phải** (không xen kẽ `0` và `1`).',
          },
          {
            label: 'Ranh giới Classful & Các tiền tố CIDR đặc biệt hay bị bẫy (`/30`, `/31`, `/32`)',
            formula: String.raw`\text{A: } 1\text{--}126,\ \text{Loopback: } 127,\ \text{B: } 128\text{--}191,\ \text{C: } 192\text{--}223,\ \text{D (Multicast): } 224\text{--}239,\ \text{E: } 240\text{--}255`,
            condition:
              '`/30` có $2^2 - 2 = 2$ host khả dụng (liên kết point-to-point truyền thống); `/31` (RFC 3021) dùng cho liên kết point-to-point không cần Network/Broadcast; `/32` định danh đúng **1 host duy nhất** (host route).',
          },
        ],
        quickMethod:
          '1) Quét **4 bẫy địa chỉ IPv4**: (a) xếp `127.x.x.x` vào địa chỉ host Class A hợp lệ → **SAI** (dải `127.0.0.0/8` dành riêng cho **Loopback**); (b) nhầm dải Private Class B là `172.16.0.0/16` → **SAI**, đúng là **`172.16.0.0/12`** (`172.16.0.0` đến `172.31.255.255`); (c) nhầm Class D (`224–239`) dùng gán Unicast → **SAI** (**Multicast**); (d) dùng `n` sao cho $2^n < S$ khi chia số subnet không phải lũy thừa của 2. 2) Kiểm tra **Subnet Mask hợp lệ**: các octet hợp lệ duy nhất chỉ thuộc tập `{0, 128, 192, 224, 240, 248, 252, 254, 255}` và sau một octet `< 255` mọi octet bên phải phải bằng `0`.',
        pitfall:
          String.raw`Quên làm tròn lên $n = \lceil \log_2 S \rceil$ khi số subnet yêu cầu không phải lũy thừa của 2; quên trừ $2$ khi tính số host khả dụng trên ` +
          '`/25` hay `/30`; nhầm mảnh IPv4 lắp ghép tại Router trung gian thay vì chỉ lắp tại **host đích**.',
      },
      {
        id: 'prep-csc10008-exam4-i7',
        questionRefs: 'Câu 23, 24, 67, 69, 70',
        topicTitle: 'Quét Bẫy IPv6 & ICMP: 3 Phiên bản IP, Base Header 40B, SLAAC/IPsec, RFC 5952 & Tunneling',
        relatedTopicId: 'CSC10008-c4-t4',
        coreFormulas: [
          {
            label: 'Đối chiếu 5 bẫy kinh điển giữa IPv6 và IPv4 / ICMP',
            formula: String.raw`\text{IPv6 Header} = 40\ \text{B (fixed, no Checksum, no Router frag)}; \qquad \text{No Broadcast (Multicast/Anycast only)}`,
            condition:
              'Tích hợp sẵn **IPsec** và tự cấu hình không trạng thái **SLAAC**. Lưu ý **ICMP** là giao thức báo lỗi & chẩn đoán nằm ở **Tầng Mạng (Layer 3)** (đóng gói ngay bên trong IP, KHÔNG chạy trên TCP/UDP).',
          },
          {
            label: 'Kiểm định nhanh dạng rút gọn IPv6 hợp lệ chuẩn RFC 5952',
            formula: String.raw`\text{Valid RFC 5952} \iff (\text{at most one } \texttt{::}) \land (\text{no leading 0s}) \land (\text{longest/leftmost run } \ge 2) \land (\text{lowercase})`,
            condition:
              'Kiểm tra chéo ngay số lượng nhóm còn lại: nếu dùng `::` thay cho $m$ nhóm `0000`, địa chỉ rút gọn phải còn đúng $8 - m$ nhóm hiển thị.',
          },
        ],
        quickMethod:
          '1) Gặp câu phủ định về **IPv6 & ICMP**: tìm ngay các mệnh đề gán sai đặc tính của IPv4 sang IPv6 (như *"IPv6 dùng Broadcast"*, *"IPv6 giữ Header Checksum 16-bit"*, *"Router IPv6 tự phân mảnh gói vượt MTU"*, *"IPv6 Base Header thay đổi từ 40–60 bytes"*) hoặc nói *"ICMP hoạt động ở tầng Giao vận dùng cổng TCP/UDP"*. 2) Khi chọn dạng rút gọn IPv6: loại ngay các đáp án xuất hiện `::` hai lần, xóa nhầm chữ số `0` đứng **cuối** một nhóm 4 ký tự hexa, hoặc rút 1 nhóm `0000` đơn lẻ thành `::`.',
        pitfall:
          'Xóa nhầm chữ số `0` đứng **cuối** một nhóm hexa (chỉ được xóa `0` đứng **đầu**); xếp nhầm **ICMP** vào tầng Giao vận; tưởng rằng **IPv5** chưa từng tồn tại (thực tế **IPv5 / ST** được định nghĩa trong **RFC 1819** cho streaming thử nghiệm).',
      },
      {
        id: 'prep-csc10008-exam4-i8',
        questionRefs: 'Câu 25–27, 30, 72, 73, 79, 80',
        topicTitle: String.raw`Quét Bẫy Data Link: Khoảng cách $d_{\min}$, CRC từ Đa thức $G(x)$, 1D/2D Parity, Ethernet/ARP & "A Day in the Life"`,
        relatedTopicId: 'CSC10008-c5-t1',
        coreFormulas: [
          {
            label: String.raw`Công thức phát hiện vs sửa lỗi tối đa theo Khoảng cách Hamming tối thiểu $d_{\min}$`,
            formula: String.raw`t_{\text{detect, max}} = d_{\min} - 1, \qquad t_{\text{correct, max}} = \left\lfloor \frac{d_{\min} - 1}{2} \right\rfloor`,
            condition: String.raw`Hai công thức này độc lập theo yêu cầu đề: đừng nhầm lẫn giữa khả năng **phát hiện** ($d_{\min} - 1$) với khả năng **sửa** ($\lfloor (d_{\min} - 1)/2 \rfloor$).`,
          },
          {
            label: String.raw`Chuyển đổi đa thức sinh CRC $G(x)$ sang chuỗi bit nhị phân $G$`,
            formula: String.raw`G(x) = \sum_{i=0}^{r} g_i x^i \implies G = (g_r g_{r-1} \dots g_1 g_0)_2 \quad (\text{length } r + 1\ \text{bits})`,
            condition:
              String.raw`Mọi số hạng $x^i$ **khuyết** trong $G(x)$ tương ứng với bit ` +
              '`0` tại vị trí đó; số bit CRC gắn thêm sau dữ liệu bằng đúng bậc cao nhất $r$.',
          },
        ],
        quickMethod:
          '1) Gặp câu **CRC cho bằng đa thức $G(x)$**: viết đủ mọi lũy thừa từ $x^r$ xuống $x^0$ để không sót bit `0` của các bậc khuyết, rồi chèn đúng $r$ số `0` sau $D$ và chia XOR! 2) Quét **4 bẫy kỹ thuật phát hiện/sửa lỗi**: (i) `1D Parity` **không phát hiện được** lỗi 2 bit (hoặc số chẵn bit lỗi) và **không tự sửa lỗi**; (ii) `2D Parity` **sửa được 1 bit lỗi** (nhưng không sửa được 2 bit lỗi cùng hàng/cột); (iii) `Internet Checksum` đơn giản/nhẹ cho phần mềm tầng trên nhưng kém phát hiện lỗi hơn `CRC` phần cứng ở tầng 2; (iv) **Mã Hamming** yêu cầu ' +
          String.raw`$2^p \ge d + p + 1$.` +
          ' 3) Quét bẫy **Ethernet & ARP**: địa chỉ MAC dài **48 bit (6 bytes)**, cấu trúc **3B OUI + 3B NIC**, khung Ethernet có `Dest MAC` trước `Src MAC`, và **ARP Reply là Unicast** (chỉ Request là Broadcast).',
        pitfall:
          'Quên điền bit `0` cho các lũy thừa $x^i$ bị khuyết khi đổi đa thức sinh $G(x)$ sang chuỗi bit nhị phân (làm thiếu độ dài $r + 1$ bit!); nhầm công thức **sửa lỗi** ' +
          String.raw`$\lfloor(d_{\min}-1)/2\rfloor$ với **phát hiện lỗi** $d_{\min} - 1$; nói nhầm ` +
          '`ARP Reply` là Broadcast.',
      },
    ],
    examChecklist: [
      'Đề #04 dày đặc câu phủ định: **gạch chân/khoanh tròn ngay** từ **"SAI"**, **"KHÔNG ĐÚNG"**, **"ngoại trừ"** trước khi đọc các lựa chọn.',
      'Rà soát 6 bẫy phản xạ tức thì: `HTTP stateless`, `DNS có cả TCP 53`, `DHCP 67/68`, `TCP không đảm bảo timing/bandwidth`, `127/8 là Loopback`, `IPv6 bỏ Checksum & Broadcast`.',
      String.raw`Kiểm tra kỹ công thức cặp đôi dễ lẫn: $d_{\text{trans}}$ vs $d_{\text{prop}}$, **UDP 2-tuple** vs **TCP 4-tuple**, $\min(\text{cwnd}, \text{rwnd})$, và $d_{\min} - 1$ (phát hiện) vs $\lfloor(d_{\min}-1)/2\rfloor$ (sửa).`,
      'Với **50 câu Nhiều lựa chọn (Câu 31–80)**, chỉ chọn những mệnh đề đúng 100% — chỉ cần sai 1 chi tiết nhỏ (như `HTTP/2 chạy UDP` hay `VLAN không tách Broadcast`) là loại ngay mệnh đề đó.',
    ],
  },

  // =========================================================================
  // 5. ĐỀ LUYỆN CHUẨN #05 — TỔNG LỰC PHÒNG THI THẬT (ĐỘ PHÂN HÓA CAO)
  // =========================================================================
  {
    examId: 'mock-CSC10008-exam-5',
    subjectCode: 'CSC10008',
    estimatedMinutes: 12,
    summary:
      String.raw`Đề 90 phút gồm **80 câu trắc nghiệm** (30 câu 1 chọn · 50 câu Nhiều lựa chọn) bám sát **phạm vi KTHP chuẩn hóa** (**Subnet $< 10$ câu**, loại bỏ NIC, Modem, cáp quang/media vật lý, wireless, đồ hình, Collision/CSMA chi tiết và lập bảng định tuyến). Đề #05 mô phỏng **phòng thi thật độ phân hóa cao**: tổng hợp đa chương từ mạng nhiều Router + VLAN 802.1Q, tổ hợp Reverse Proxy–WAF–Web Cache, DHCP Relay, TCP ` +
      '`Header Length` & AIMD/Mathis, **mở rộng ngược IPv6**, 2D Even Parity, Hamming(12,8), đến **khung Ethernet 802.3 / bảng CAM** và truy vết 2 chặng Router.',
    items: [
      {
        id: 'prep-csc10008-exam5-i1',
        questionRefs: 'Câu 1, 3–5, 31–37',
        topicTitle: 'Tổng hợp Nền tảng: Store-and-Forward Đa Router, FDMA/TDMA & Ghép kênh Thống kê, Tổ chức Chuẩn hóa & OSI',
        relatedTopicId: 'CSC10008-c1-t1',
        coreFormulas: [
          {
            label: String.raw`Độ trễ Store-and-Forward qua $K$ Router ($N = K + 1$ liên kết) & Cường độ lưu lượng`,
            formula: String.raw`T_{\text{1 pkt}} = \sum_{i=1}^{N}\left(\frac{L}{R_i} + \frac{d_i}{s_i}\right), \qquad T_{P\text{ pkts, equal } R} = (N + P - 1)\frac{L}{R}, \qquad I = \frac{L \cdot a}{R}`,
            condition:
              'Phân biệt **FDMA** (chia dải tần số liên tục) và **TDMA** (chia khe thời gian chu kỳ) trong Circuit Switching; cả hai đều cấp phát cứng nên kém hiệu quả khi lưu lượng có tính đột biến (*bursty*).',
          },
          {
            label: '4 Tổ chức chuẩn hóa / điều phối cốt lõi & Công cụ chẩn đoán hiệu năng mạng',
            formula: String.raw`\text{ICANN (Domains/IP)} \;\big|\; \text{IETF (RFCs)} \;\big|\; \text{IEEE (802.x)} \;\big|\; \text{W3C/ITU}`,
            condition:
              'Công cụ chẩn đoán: `ping` đo RTT & mất gói (ICMP Echo); `tracert`/`traceroute` vạch từng chặng Router (TTL + ICMP Time Exceeded); `pathping` kết hợp thống kê độ trễ và tỉ lệ mất gói trên từng chặng.',
          },
        ],
        quickMethod:
          '1) Gặp câu tổng hợp **Store-and-Forward qua $K$ Router**: tính riêng từng liên kết nếu $R_i, d_i$ khác nhau, hoặc dùng ngay $N = K + 1$ liên kết nếu đồng nhất; nhớ đổi $L$ sang **bit** trước khi chia $R$. 2) Gặp câu ghép cặp **tổ chức chuẩn hóa**: cấp phát không gian tên miền & khối IP toàn cầu → **ICANN**; ban hành chuẩn giao thức Internet qua tài liệu **RFC** → **IETF**; chuẩn hóa tầng 1–2 LAN như Ethernet 802.3 & VLAN 802.1Q → **IEEE**. 3) Xác định nhanh tầng xử lý khi gói tin đi qua `Host A → Switch L2 → Router → Host B`: Switch L2 dừng ở tầng 2 (Frame/MAC), Router dừng ở tầng 3 (Packet/IP), chỉ hai Host xử lý trọn vẹn 7 tầng.',
        pitfall:
          'Nhầm số Router $K$ với số liên kết $N = K + 1$; nhầm vai trò **ICANN** (quản trị tên miền/IP) với **IETF** (soạn thảo chuẩn kỹ thuật RFC); quên sự khác nhau giữa **Bandwidth** (băng thông tối đa), **Throughput** (tốc độ thực đạt) và **Jitter** (độ dao động độ trễ).',
      },
      {
        id: 'prep-csc10008-exam5-i2',
        questionRefs: 'Câu 2, 38, 39, 79, 80',
        topicTitle: 'Kiến trúc Đa Router – Đa VLAN (802.1Q Trunk), Bảng CAM, Bridge, Switch L2/L3 & 3 Chế độ chuyển mạch',
        relatedTopicId: 'CSC10008-c1-t4',
        coreFormulas: [
          {
            label: 'Nguyên tắc đếm chính xác số Broadcast Domain trong mạng doanh nghiệp đa Router – đa VLAN',
            formula: String.raw`N_{\text{BD}} = \sum_{\text{Switch with VLAN}} N_{\text{VLAN}} + N_{\text{Router-to-Router WAN links}} + N_{\text{non-VLAN LANs}}`,
            condition:
              'Mỗi **VLAN độc lập** là 1 Broadcast Domain; mỗi **liên kết điểm–điểm giữa 2 Router** cũng là 1 Broadcast Domain riêng vì cả hai đầu đều là cổng Layer 3!',
          },
          {
            label: 'Đối chiếu Bridge, Switch L2 (3 chế độ), Switch L3 & Khung VLAN IEEE 802.1Q',
            formula: String.raw`\text{Cut-through (14 B, no CRC)} \;<\; \text{Fragment-free (64 B)} \;<\; \text{Store-and-Forward (full + CRC)}; \qquad \text{802.1Q Tag} = 4\ \text{B}\ (\texttt{0x8100})`,
            condition:
              'Trên đường **Trunk 802.1Q** giữa Switch và Router (*Router-on-a-Stick*), Router tách thành nhiều sub-interface ứng với từng `VLAN ID` để định tuyến liên VLAN.',
          },
        ],
        quickMethod:
          '1) Gặp sơ đồ phức tạp gồm **2 Router + 2 Switch + VLAN Trunk**: đếm cẩn thận từng miền quảng bá theo quy tắc cắt đứt tại mọi cổng L3 và ranh giới VLAN — **ĐỪNG QUÊN** đoạn dây nối trực tiếp giữa 2 Router cũng tính là **1 Broadcast Domain** độc lập! 2) So sánh rạch ròi: **Switch L2** dùng bảng CAM (`MAC – Port`), cần **VLAN 802.1Q** mới tách được Broadcast Domain; **Switch L3** tích hợp chuyển mạch nhanh phần cứng ở tầng 3 để định tuyến giữa các VLAN trong mạng doanh nghiệp lớn; **Bridge** chỉ nối 2 nhánh và không tìm đường tối ưu.',
        pitfall:
          'Đếm thiếu **Broadcast Domain của liên kết giữa 2 Router** (bẫy cực hiểm ở đề độ phân hóa cao!); đếm sai số Broadcast Domain của đường Trunk 802.1Q thành 1 thay vì đúng bằng **số VLAN** chạy qua nó; nhầm `Cut-through` đọc 64B (64B là **Fragment-free**, Cut-through chỉ đọc **14B**).',
      },
      {
        id: 'prep-csc10008-exam5-i3',
        questionRefs: 'Câu 6, 7, 9, 10, 40–45, 47, 48, 71, 75',
        topicTitle: 'Tầng Application Tổng hợp: 6 Dịch vụ, HTTP/1.1–2–3 Stack, Web Cache Hit-Rate, Cookie & Email/MIME/Webmail',
        relatedTopicId: 'CSC10008-c2-t2',
        coreFormulas: [
          {
            label: 'Đối chiếu chồng giao thức HTTP/1.1, HTTP/2 và HTTP/3 & Thời gian tải trang Web',
            formula: String.raw`\text{HTTP/1.1, 2: } \text{HTTP} / \text{TLS} / \text{TCP} / \text{IP}; \qquad \text{HTTP/3: } \text{HTTP/3} / \text{QUIC (TLS 1.3 built-in)} / \text{UDP 443} / \text{IP}`,
            condition:
              'HTTP/2 đa hợp khung nhị phân trên 1 kết nối TCP (còn bị TCP-level HOL blocking khi mất gói); **HTTP/3** chuyển sang **QUIC/UDP** tách luồng độc lập để loại bỏ cả HOL tầng vận chuyển.',
          },
          {
            label: String.raw`Hiệu năng Web Cache (Hit Rate $p$) & Chuỗi giao thức Email có tệp đính kèm (MIME)`,
            formula: String.raw`I_{\text{with cache}} = (1 - p)\frac{a L}{R_{\text{access}}}, \qquad d_{\text{avg}} = p\,d_{\text{LAN}} + (1 - p)(d_{\text{access}} + d_{\text{Internet}})`,
            condition:
              'Vì **SMTP** nguyên thủy chỉ truyền văn bản **7-bit ASCII**, mọi ảnh/tệp nhị phân đính kèm phải được mã hóa sang chuỗi ASCII qua chuẩn **MIME** (Base64) trước khi truyền.',
          },
        ],
        quickMethod:
          '1) Gặp câu **gửi email có ảnh đính kèm từ Mail Reader tới người dùng Webmail**: chặng gửi từ ứng dụng thư → Mail Server nguồn → Mail Server đích đều là **SMTP** (kèm mã hóa **MIME** cho tệp nhị phân), còn chặng người nhận đọc trên trình duyệt **Webmail** là **HTTP/HTTPS**. 2) Gặp câu **Web Cache hit-rate $p$**: nhân $(1 - p)$ vào lưu lượng đi ra đường truy nhập Internet; nhớ **Conditional GET** gửi `If-Modified-Since` và nhận **`304 Not Modified`** khi bản sao còn hiệu lực. 3) Thuộc chắc bảng **6 dịch vụ Application (`MMT.pdf` tr. 12)** + Port chuẩn (`20/21, 22, 23, 25, 53, 67/68, 80, 110, 143, 443`).',
        pitfall:
          'Quên vai trò **MIME** khi gửi ảnh/tệp nhị phân qua SMTP 7-bit ASCII; nhầm trình duyệt Webmail dùng IMAP/POP3; nhầm HTTP/2 đã loại bỏ hoàn toàn HOL blocking ở tầng Giao vận (chỉ **HTTP/3 / QUIC trên UDP** mới giải quyết triệt để HOL tầng Transport).',
      },
      {
        id: 'prep-csc10008-exam5-i4',
        questionRefs: 'Câu 8, 11, 12, 22, 46, 49, 50, 76',
        topicTitle: 'Kiến trúc Biên mạng (Reverse Proxy + L7 WAF + Cache), DNS (MX/A/ICANN/UDP–TCP 53) & DHCP Relay',
        relatedTopicId: 'CSC10008-c2-t4',
        coreFormulas: [
          {
            label: 'Tổ hợp 3 lớp bảo vệ & tăng tốc phía trước cụm Web Server nội bộ',
            formula: String.raw`\text{Client} \to \text{L3/L4 Firewall} \to \text{L7 App Firewall (WAF)} \to \text{Reverse Proxy + Web Cache} \to \text{Origin Web Servers}`,
            condition:
              '**L3/L4 Firewall** lọc theo IP/Port; **L7 Firewall** phân tích cú pháp ứng dụng (HTTP/SQLi/XSS); **Reverse Proxy** đại diện phía Server (ẩn IP thật, cân bằng tải, kết cuối TLS); **Web Cache** trả nhanh nội dung tĩnh / xác thực qua `Conditional GET`.',
          },
          {
            label: 'Phối hợp bản ghi DNS (`MX` + `A`/`AAAA`) & Cấp phát IP liên Subnet (DHCP Relay)',
            formula: String.raw`\text{Mail lookup: } \texttt{MX}\ (\text{domain} \to \text{mail host}) \xrightarrow{\text{then}} \texttt{A/AAAA}\ (\text{mail host} \to \text{IP}); \qquad \text{DHCP: } \texttt{UDP 67/68} + \texttt{giaddr}`,
            condition:
              'Bản ghi `MX` chỉ trả về **tên miền** của Mail Server (kèm độ ưu tiên), cần thêm bản ghi `A`/`AAAA` để lấy địa chỉ IP. DHCP Relay đặt tại Router giúp chuyển gói `Discover` Broadcast thành Unicast sang subnet chứa DHCP Server.',
          },
        ],
        quickMethod:
          '1) Gặp câu kết hợp **Reverse Proxy + Application Firewall L7 + Web Cache**: đọc kỹ chức năng từng lớp — lớp nào đứng đại diện/che giấu cụm server & phân tải (**Reverse Proxy**), lớp nào soi sâu nội dung HTTP chặn tấn công ứng dụng (**L7 Firewall**), lớp nào lưu bản sao và gửi `If-Modified-Since` (**Web Cache**). 2) Gặp câu nghiệp vụ DNS thực tế: tìm Mail Server của miền → truy vấn **`MX`** (kèm **`A`** cho IP mail server); tìm tên miền từ IP → **`PTR`**; bí danh sang tên thật → **`CNAME`**; nhớ **ICANN** điều phối toàn cầu và **UDP 53** (truy vấn) vs **TCP 53** (Zone Transfer).',
        pitfall:
          'Nhầm **Forward Proxy** (đứng phía Client) với **Reverse Proxy** (đứng phía Server); tưởng bản ghi **`MX`** trả trực tiếp ra địa chỉ IPv4 (nó trả tên host của Mail Server, phải đi kèm bản ghi **`A`**); quên vai trò `giaddr` của **DHCP Relay Agent** khi Server nằm khác subnet.',
      },
      {
        id: 'prep-csc10008-exam5-i5',
        questionRefs: 'Câu 13–18, 28, 51–60, 77',
        topicTitle: 'Tầng Giao vận Tổng lực: UDP Checksum 3 từ, Pipelining 1 Gbps, TCP Header Length, AIMD/Mathis & 6 Cờ TCP',
        relatedTopicId: 'CSC10008-c3-t3',
        coreFormulas: [
          {
            label: 'TCP Header Length (Data Offset 4-bit) & 6 Cờ điều khiển RFC 793',
            formula: String.raw`H_{\text{TCP}} = 4 \times \text{DataOffset}\ \text{bytes} \quad (\text{DataOffset} \in [5, 15] \iff H_{\text{TCP}} \in [20, 60]\ \text{B})`,
            condition:
              String.raw`Số byte phần **Options** $= H_{\text{TCP}} - 20$. 6 cờ 1-bit: ` +
              '`URG` (kích hoạt `Urgent Pointer`), `ACK`, `PSH`, `RST`, `SYN`, `FIN`.',
          },
          {
            label: 'Hiệu suất đường truyền tốc độ cao & Thông lượng TCP AIMD ổn định',
            formula: String.raw`U_{\text{sender}} = \frac{N \cdot L/R}{\text{RTT} + L/R}, \qquad \text{Avg Throughput} = \frac{0.75\,W}{\text{RTT}} \approx \frac{1.22\,\text{MSS}}{\text{RTT}\sqrt{p_{\text{loss}}}}`,
            condition: String.raw`Với kênh $R = 1\ \text{Gbps}$, $L/R$ rất nhỏ (cỡ vài $\mu\text{s}$) so với $\text{RTT}$ (vài chục $\text{ms}$), nên Stop-and-Wait ($N=1$) có hiệu suất cực thấp và bắt buộc dùng Pipelining cửa sổ lớn.`,
          },
          {
            label: 'Cập nhật RTT (EWMA), Flow Control & Tắc nghẽn Tahoe vs Reno',
            formula: String.raw`\text{Timeout} = \text{EstRTT} + 4\,\text{DevRTT}; \qquad \text{3-Dup-ACK: } \begin{cases} \text{Tahoe:} & \text{cwnd} \leftarrow 1\ \text{MSS} \\ \text{Reno:} & \text{cwnd} \leftarrow \text{ssthresh} = \lfloor \text{cwnd}/2 \rfloor \end{cases}`,
            condition: String.raw`Trong pha Slow Start, khi $\text{cwnd}$ chuẩn bị vượt $\text{ssthresh}$ sẽ chuyển ngay sang pha **Congestion Avoidance** ($+1\ \text{MSS/RTT}$).`,
          },
        ],
        quickMethod:
          '1) Gặp câu **TCP Header Length (`Data Offset`)**: nhân giá trị thập phân của trường 4-bit với **`4 bytes`** để ra tổng chiều dài Header, rồi trừ `20 bytes` cơ bản để ra đúng chiều dài phần **Options**. 2) Gặp câu **AIMD răng cưa ổn định**: nếu đề cho cửa sổ cực đại $W$ (theo bytes hoặc theo số ' +
          String.raw`$\text{MSS}$), tính thẳng thông lượng trung bình $\frac{0.75\,W}{\text{RTT}}$ (nhớ đổi $W$ sang **bit** và $\text{RTT}$ sang **giây**).` +
          ' 3) Gặp câu **3-word UDP Checksum**: cộng lần lượt từng cặp 16-bit, mỗi khi phát sinh bit tràn thứ 17 thì **cộng vòng $+1$ ngay** rồi cuối cùng đảo bit (phép bù 1).',
        pitfall:
          'Quên nhân `4 bytes` cho trường `Header Length` của TCP (đọc trực tiếp giá trị 4-bit thành số byte thay vì nhân 4!); quên đổi `ms` sang `s` hoặc `Bytes` sang `bits` trong công thức ' +
          String.raw`$\frac{0.75W}{\text{RTT}}$;` +
          ' nhầm hành động khi gặp **Timeout** (cả Tahoe & Reno đều đặt `cwnd = 1 MSS`) với **3 Duplicate ACKs** (Reno giảm một nửa).',
      },
      {
        id: 'prep-csc10008-exam5-i6',
        questionRefs: 'Câu 19, 20, 23, 61–65, 67, 68',
        topicTitle: 'Tầng Mạng IPv4 Tổng lực: VLSM Quy mô lớn (< 10 câu), Phân mảnh, NAT/NAPT HTTPS & ICMP',
        relatedTopicId: 'CSC10008-c4-t3',
        coreFormulas: [
          {
            label: 'Thiết kế VLSM trên khối mạng lớn (/16) & Phân mảnh IPv4',
            formula: String.raw`2^h - 2 \ge H_{\text{req}} \implies \text{Prefix} = 32 - h, \qquad P_{\max} = \left\lfloor \frac{\text{MTU} - 20}{8} \right\rfloor \times 8, \qquad \text{Offset}_k = \frac{\text{StartByte}_k}{8}`,
            condition: String.raw`Khi tổng số host của 1 phòng ban vượt $254$ ($h > 8$), bước nhảy chuyển lên **octet thứ 3** bằng $2^{h - 8}$ (ví dụ khi $h = 10$ thì bước nhảy trên octet $3$ là $2^2 = 4$).`,
          },
          {
            label: 'Biến đổi NAT / NAPT (PAT) trên luồng HTTPS & Nguyên tắc ICMP',
            formula: String.raw`\text{Out: } (\text{Src}_{\text{LAN}}, p_{\text{in}}) \mapsto (\text{WAN IP}, p_{\text{nat}}); \qquad \text{In: } (\text{WAN IP}, p_{\text{nat}}) \mapsto (\text{Src}_{\text{LAN}}, p_{\text{in}})`,
            condition:
              'Dù lưu lượng ứng dụng là **HTTPS (TLS mã hóa)**, NAT/NAPT vẫn hoạt động bình thường vì nó chỉ đọc/ghi lại phần **IP Header (L3) và TCP Port (L4)** không bị TLS mã hóa.',
          },
        ],
        quickMethod:
          '1) **VLSM trên khối `/16`**: sắp xếp các khoa/phòng ban giảm dần theo số host, xác định $h$ thỏa ' +
          String.raw`$2^h - 2 \ge H$, rồi tính dải địa chỉ nối tiếp nhau (nếu $h > 8$ cộng bước nhảy $2^{h-8}$ vào octet $3$, nếu $h \le 8$ cộng $2^h$ vào octet $4$).` +
          ' 2) **Kiểm tra cùng subnet & prefix đặc biệt**: áp phép toán bit `IP & Mask`; nhớ `/30` = 2 host, `/31` = point-to-point RFC 3021, `/32` = 1 host. 3) **ICMP**: phân biệt `Type 8/0` (Echo), `Type 3` (Destination Unreachable), `Type 11` (Time Exceeded) và 3 quy tắc không phát ICMP lỗi.',
        pitfall:
          'Nhầm bước nhảy khi cấp phát VLSM băng qua ranh giới octet $3$ và octet $4$ trên khối `/16`; tưởng NAT không làm việc được với lưu lượng HTTPS do bị mã hóa TLS; quên điều kiện payload mảnh IPv4 phải chia hết cho `8 bytes`.',
      },
      {
        id: 'prep-csc10008-exam5-i7',
        questionRefs: 'Câu 21, 24, 66, 69, 70',
        topicTitle: 'Trọng tâm IPv6 Hai chiều: Mở rộng ngược 128-bit & Rút gọn RFC 5952, Base Header 40B & Tunneling',
        relatedTopicId: 'CSC10008-c4-t4',
        coreFormulas: [
          {
            label: 'Thuật toán hai chiều Rút gọn ↔ Mở rộng IPv6 (128 bit = 8 nhóm × 4 ký tự hexa)',
            formula: String.raw`\text{Expand: replace } \texttt{::} \text{ by } (8 - k)\ \text{groups of } \texttt{0000},\text{ then left-pad every group with } \texttt{0}\text{ to 4 hex digits}`,
            condition:
              String.raw`Kiểm tra sau khi mở rộng: địa chỉ đầy đủ phải có đúng **$8$ nhóm** phân cách bởi **$7$ dấu ` +
              '`:`** và mỗi nhóm đủ **4 ký tự thập lục phân** (tổng 32 ký tự hexa = 128 bit).',
          },
          {
            label: 'Đối chiếu 3 phiên bản IP, Base Header 40B & 6 dải địa chỉ IPv6 chuẩn',
            formula: String.raw`\texttt{::1}\ (\text{Loopback}),\ \texttt{::}\ (\text{Unspecified}),\ \texttt{fe80::/10}\ (\text{Link-Local}),\ \texttt{fc00::/7}\ (\text{ULA}),\ \texttt{2000::/3}\ (\text{Global}),\ \texttt{ff00::/8}\ (\text{Multicast})`,
            condition:
              'IPv6 bỏ `Header Checksum`, bỏ phân mảnh tại Router, bỏ Broadcast, cố định Base Header **40 B** và dùng **Tunneling** để vượt qua vùng mạng lõi IPv4.',
          },
        ],
        quickMethod:
          '1) **Bài mở rộng ngược IPv6**: đếm chính xác số nhóm hiện có $k$ ở cả hai vế của `::` (chú ý các nhóm chỉ có 1 ký tự vẫn tính là **1 nhóm**!), chèn đúng $8 - k$ nhóm `0000` vào vị trí `::`, rồi đệm chữ số `0` vào **bên trái** từng nhóm ngắn cho đủ 4 ký tự hexa (tuyệt đối không đệm bên phải!). 2) **Bài rút gọn + phân loại**: rút gọn chuỗi `0000` dài nhất ' +
          String.raw`$\ge 2$ nhóm` +
          ' bằng `::` (nếu dài bằng nhau chọn bên trái), rồi nhìn $10$ bit đầu để chốt loại địa chỉ (như `fe80::/10` là **Link-Local Unicast**).',
        pitfall:
          'Đệm số `0` vào **bên phải** thay vì **bên trái** khi mở rộng nhóm ngắn (làm sai hoàn toàn giá trị thập lục phân!); đếm nhầm số nhóm `0000` cần chèn khi gặp `::`; chọn chuỗi `0000` ngắn hơn để thay bằng `::` khi có hai chuỗi độ dài khác nhau.',
      },
      {
        id: 'prep-csc10008-exam5-i8',
        questionRefs: 'Câu 25–27, 29, 30, 72–74, 78',
        topicTitle: 'Data Link Tổng lực: 2D Parity, CRC, Hamming(7,4)/(12,8), Khung Ethernet 802.3 / Bảng CAM & Truy vết 2 Router',
        relatedTopicId: 'CSC10008-c5-t2',
        coreFormulas: [
          {
            label: 'Cấu trúc Khung Ethernet IEEE 802.3 & Quy tắc tự học / chuyển tiếp Bảng CAM',
            formula: String.raw`\text{802.3 Frame: } [8\text{B Preamble/SFD} \mid 6\text{B Dst MAC} \mid 6\text{B Src MAC} \mid 2\text{B EtherType} \mid 46\text{--}1500\text{B Data} \mid 4\text{B FCS}]`,
            condition:
              'Switch L2 chỉ học từ `Src MAC → Ingress Port`; tra `Dst MAC`: chưa biết hoặc Broadcast → **Flood** (mọi cổng trừ cổng vào), biết khác cổng → **Forward**, biết cùng cổng → **Filter/Drop**. **Cut-through** đọc đúng **14 B đầu** (`8B Preamble/SFD + 6B Dst MAC`, giải thích vì sao `Dst MAC` đặt trước `Src MAC`).',
          },
          {
            label: '2D Even Parity (định vị lỗi 1 bit), CRC & Mã Hamming(7,4) / Hamming(12,8)',
            formula: String.raw`2^p \ge d + p + 1 \quad \big(d=4 \Rightarrow p=3;\; d=8 \Rightarrow p=4\big), \qquad R = (D \cdot 2^r) \bmod_2 G`,
            condition:
              'Trong **2D Even Parity**, bit lỗi duy nhất nằm tại **giao điểm của đúng hàng có số bit `1` lẻ và cột có số bit `1` lẻ**. Trong **Hamming(12,8)**, 4 bit kiểm tra đặt ở vị trí `1, 2, 4, 8` theo quy tắc ' +
              String.raw`"lấy $k$, bỏ $k$".`,
          },
          {
            label: 'Truy vết bộ 4 địa chỉ `(Src MAC, Dst MAC, Src IP, Dst IP)` qua 2 Router (không NAT)',
            formula: String.raw`\text{Every Hop: } (\text{Src IP},\ \text{Dst IP}) = \text{constant}; \qquad (\text{Src MAC},\ \text{Dst MAC}) = (\text{hop egress NIC},\ \text{next-hop ingress NIC})`,
            condition:
              'Trên tuyến đi qua **2 Router nối tiếp** (`Host nguồn — Switch — Router 1 — Router 2 — Switch — Host đích`), có **3 chặng L2**: Switch trong suốt ở L2 không đổi MAC, mỗi Router thay cả `Src MAC` lẫn `Dst MAC` sang đúng cổng ra/vào của chặng tiếp theo.',
          },
        ],
        quickMethod:
          '1) **Khung Ethernet 802.3 & Truy vết bảng CAM**: nhớ thứ tự trường đầu khung (`8B Preamble/SFD → 6B Dst MAC → 6B Src MAC → 2B EtherType`), kích thước khung tối thiểu `64B` (`46B` payload + `18B` header/FCS, không tính Preamble); khi truy vết bảng CAM rỗng luôn ghi `(Src MAC → cổng vào)` trước rồi mới quyết định `Flood / Forward / Filter` theo `Dst MAC`. 2) **2D Even Parity**: đếm nhanh tổng số bit `1` theo từng hàng và từng cột — hàng lẻ giao cột lẻ chính là tọa độ bit dữ liệu bị đảo (nếu chỉ hàng lẻ hoặc chỉ cột lẻ thì lỗi nằm ngay ở bit parity biên). 3) **Hamming(12,8)**: đặt parity ở `1, 2, 4, 8` và dữ liệu ở `3, 5, 6, 7, 9, 10, 11, 12`, soi kỹ quy ước **Even** hay **Odd Parity**. 4) **2 Router hop trace**: khóa chặt `(Src IP = nguồn, Dst IP = đích)` ở mọi chặng, rồi chỉ thay cặp MAC tương ứng với 2 đầu dây của đúng chặng đề hỏi.',
        pitfall:
          'Đảo thứ tự `Src MAC` đứng trước `Dst MAC` trong khung Ethernet 802.3 hoặc ghi nhầm `Dst MAC` vào bảng CAM lúc tự học; đổi nhầm `Src IP / Dst IP` qua Router khi không có NAT; nhầm cổng vào với cổng ra của cùng 1 Router khi ghi `Src MAC / Dst MAC` cho từng chặng; nhầm vị trí bit dữ liệu trong Hamming(12,8) do quên nhảy qua vị trí `8`.',
      },
    ],
    examChecklist: [
      'Giữ kỷ luật thời gian phòng thi thật (**80 câu / 90 phút**): hoàn thành nhanh các câu lý thuyết cốt lõi trước, dành trọn quỹ thời gian còn lại kiểm tra chéo các bài toán đa bước (VLSM `/16`, Phân mảnh, Ethernet/CAM, Hamming, 2-Router trace).',
      'Ở sơ đồ **đa Router + đa VLAN 802.1Q**, đừng quên đếm cả Broadcast Domain của **đoạn nối giữa 2 Router** và tách riêng từng **VLAN** trên đường Trunk.',
      'Kiểm tra kỹ chiều **mở rộng ngược IPv6** (đệm `0` bên **trái**, đủ **8 nhóm × 4 ký tự hexa**) và trường **TCP `Header Length` (' +
        String.raw`$\times 4\ \text{B}$)**.`,
      'Với **50 câu Nhiều lựa chọn (Câu 31–80)**, đối chiếu dứt khoát từng mệnh đề với định nghĩa chuẩn (`MMT.pdf`, `IPaddress.pdf`, `Ques.pdf`) để không mất điểm oan ở câu phân hóa.',
    ],
  },
];
