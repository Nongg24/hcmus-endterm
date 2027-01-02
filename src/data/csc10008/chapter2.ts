import type { Chapter } from '../../types/exam';

export const csc10008Part2Chapters: Chapter[] = [
  {
    id: 'CSC10008-c2',
    number: 2,
    title: 'Tầng Ứng dụng (Application Layer): HTTP, Mail, FTP, DNS & DHCP',
    topics: [
      // =========================================================================
      // TOPIC 1: Kiến trúc Ứng dụng Mạng (Client–Server, P2P), Socket & Giao vận
      // =========================================================================
      {
        id: 'CSC10008-c2-t1',
        title: 'Kiến trúc Ứng dụng Mạng (Client–Server, P2P), Socket & Dịch vụ Giao vận',
        summary:
          'Trọng tâm KTHP tầng Ứng dụng: định danh tiến trình (IP + Port 16-bit 0–65535 và 3 dải Well-known/Registered/Ephemeral), 6 dịch vụ tiêu biểu theo MMT.pdf tr. 12 ánh xạ TCP vs UDP, bảng Master Ports chuẩn, so sánh Client–Server vs P2P cùng công thức thời gian phân phối tệp, BitTorrent/DASH/CDN và vòng đời lập trình Socket.',
        keywords: [
          'application layer',
          'client-server',
          'peer-to-peer',
          'p2p',
          'process',
          'port',
          'well-known port',
          'registered port',
          'ephemeral port',
          'socket',
          'stream socket',
          'datagram socket',
          'tcp vs udp',
          '6 dịch vụ application',
          'file distribution time',
          'bittorrent',
          'dash',
          'cdn',
          'enter deep',
          'bring home',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. [Trọng tâm KTHP] Mục tiêu Tầng Ứng dụng, Định danh Tiến trình & 3 Dải Port 16-bit',
            items: [
              '**Mục tiêu (Slide `05 - Application Layer`):** Cung cấp trực tiếp các dịch vụ mạng cho người dùng cuối chạy trên các thiết bị đầu cuối (*End Systems*), bao gồm: **E-mail, Web, Instant Message, Telnet, SSH, FTP, P2P file sharing, Networked Games, Video conference**. Trong mô hình TCP/IP, tầng Ứng dụng đảm nhận gộp vai trò của 3 tầng trên cùng trong OSI (*Application, Presentation, Session*).',
              '**Tiến trình (Process) và Tiểu trình (Thread):** *Process* là chương trình đang chạy trên một host; *Thread* là luồng thực thi bên trong tiến trình. Hai tiến trình trên cùng một máy trao đổi qua cơ chế liên tiến trình của hệ điều hành (*shared memory / message passing*), còn trên hai máy khác nhau phải giao tiếp qua mạng bằng **Socket**.',
              '**Địa chỉ định danh tiến trình (Process Identifier — Trọng tâm `Ques.pdf`):** Để một tiến trình nhận được thông điệp chính xác qua mạng, cần đủ **2 thành phần**: **Địa chỉ IP** (định danh máy chủ — 32-bit với IPv4) và **Số hiệu cổng (Port number — 16-bit, giá trị `0` đến `65535`)** định danh tiến trình đích trên máy đó.',
              '**Phân loại 3 dải Port 16-bit (`0–65535`, `MMT.pdf` tr. 11):**\n  • **`0–1023` — Well-known Ports (Port chuẩn):** Dành cho dịch vụ hệ thống chuẩn hóa (`FTP 20/21`, `SSH 22`, `Telnet 23`, `SMTP 25`, `DNS 53`, `DHCP 67/68`, `HTTP 80`, `POP3 110`, `IMAP 143`, `HTTPS 443`).\n  • **`1024–49151` — Registered Ports (Port cố định đăng ký trước):** Dành cho các ứng dụng/dịch vụ người dùng đã đăng ký.\n  • **`49152–65535` — Ephemeral / Dynamic Ports (Port linh động):** Hệ điều hành cấp tạm thời cho tiến trình Client khi khởi tạo kết nối.',
            ],
          },
          {
            type: 'table',
            title: '2. So sánh Kiến trúc Client–Server và Peer-to-Peer (P2P)',
            headers: ['Tiêu chí', 'Mô hình Client–Server', 'Mô hình Peer-to-Peer (P2P)'],
            rows: [
              [
                'Vai trò thiết bị',
                '**Server** cung cấp dịch vụ; **Client** gửi yêu cầu. **Client luôn là bên khởi tạo kết nối**.',
                'Mỗi nút (**Peer**) vừa là Client (yêu cầu dịch vụ) vừa là Server (cung cấp dịch vụ cho peer khác).',
              ],
              [
                'Tính sẵn sàng & IP',
                'Server **luôn hoạt động (always-on)** và có **IP tĩnh (cố định)**; Client có thể dùng IP động và không cần bật liên tục.',
                'Không bắt buộc có Server luôn hoạt động; các Peer kết nối không liên tục và thường đổi địa chỉ IP động.',
              ],
              [
                'Giao tiếp trực tiếp',
                'Các Client **không** liên lạc trực tiếp với nhau mà phải đi qua Server.',
                'Các Peer có thể giao tiếp và chia sẻ tài nguyên **trực tiếp** với nhau.',
              ],
              [
                'Khả năng mở rộng',
                'Mở rộng tập trung nhờ **Data Center**; nhưng khi số Client $N$ tăng mạnh, tải lên Server tăng tuyến tính.',
                '**Tự mở rộng (Self-scalability):** mỗi Peer mới vừa tạo thêm nhu cầu tải, vừa đóng góp thêm năng lực upload.',
              ],
              [
                'Quản lý & Bảo mật',
                'Quản lý tập trung, áp dụng chính sách bảo mật dễ và chặt chẽ hơn.',
                'Phân tán, khó quản lý và kiểm soát bảo mật hơn.',
              ],
              [
                'Ví dụ điển hình',
                'Web (Apache/IIS & trình duyệt), FTP, E-mail (SMTP/POP3/IMAP).',
                'BitTorrent (chia sẻ tệp P2P), Skype (gọi thoại/video).',
              ],
            ],
          },
          {
            type: 'formula',
            title: '3. Thời gian phân phối tệp tối thiểu: Client–Server vs P2P',
            formula: String.raw`\begin{aligned}
D_{\text{cs}} &\ge \max\left\{\frac{NF}{u_s},\ \frac{F}{d_{\min}}\right\} \\
D_{\text{P2P}} &\ge \max\left\{\frac{F}{u_s},\ \frac{F}{d_{\min}},\ \frac{NF}{u_s + \sum_{i=1}^{N} u_i}\right\}
\end{aligned}`,
            condition: String.raw`Với $F$ là kích thước tệp (bit), $N$ là số client/peer cần nhận tệp, $u_s$ là tốc độ upload của server (bps), $d_{\min} = \min_{1 \le i \le N} d_i$ là tốc độ download chậm nhất của các peer (bps), và $u_i$ là tốc độ upload của peer thứ $i$ (bps). Lưu ý đổi đơn vị: $1\ \text{Byte} = 8\ \text{bit}$.`,
          },
          {
            type: 'bullets',
            title: '4. Ứng dụng P2P & Phân phối Nội dung Quy mô lớn: BitTorrent, DASH & CDN',
            items: [
              '**BitTorrent (P2P file distribution):** Tệp được chia thành các khối (**chunk**) kích thước chuẩn **`256 KB`**. Nhóm các peer cùng chia sẻ tệp gọi là *torrent*; máy chủ **`tracker`** lưu danh sách các peer đang tham gia. Khi tải chunk, peer ưu tiên chiến lược **`rarest first`** (tải mảnh hiếm nhất trước). Khi gửi chunk, peer áp dụng cơ chế **`tit-for-tat`** (có đi có lại): ưu tiên gửi cho **`top-4`** peer đang upload nhanh nhất cho mình (đánh giá lại mỗi **`10 s`**), đồng thời mỗi **`30 s`** chọn ngẫu nhiên 1 peer khác để gửi thử (**`optimistic unchoke`**) nhằm khám phá đối tác tốt hơn.',
              '**Video Streaming & DASH (Dynamic, Adaptive Streaming over HTTP):** Video được mã hóa thành nhiều phiên bản chất lượng (bitrate) khác nhau và cắt thành các *chunk*. Client tải tệp *manifest* chứa URL các mức chất lượng rồi **chủ động** đo băng thông hiện tại để quyết định chọn bitrate và máy chủ lấy chunk kế tiếp.',
              '**CDN (Content Distribution Network):** Đặt nhiều bản sao nội dung tại các cụm máy chủ phân tán địa lý gần người dùng theo 2 triết lý thiết kế: **Enter Deep** (đặt cụm server nhỏ sâu vào trong rất nhiều mạng truy cập ISP để giảm tối đa độ trễ — VD: Akamai) và **Bring Home** (đặt ít cụm server lớn tại các điểm trao đổi mạng IXP/POP gần mạng truy cập để giảm chi phí vận hành — VD: Limelight).',
            ],
          },
          {
            type: 'table',
            title: '5. Yêu cầu dịch vụ ứng dụng & Đối chiếu Giao thức Tầng Giao vận (TCP vs UDP)',
            headers: ['Loại ứng dụng', 'Mất dữ liệu', 'Thông lượng', 'Nhạy thời gian', 'Transport chuẩn'],
            rows: [
              ['Truyền/Tải tệp (FTP)', 'Không chấp nhận mất', 'Co giãn (Elastic)', 'Không yêu cầu', '**TCP**'],
              ['Thư điện tử (E-mail)', 'Không chấp nhận mất', 'Co giãn (Elastic)', 'Không yêu cầu', '**TCP**'],
              ['Tài liệu Web (HTTP/HTTPS)', 'Không chấp nhận mất', 'Co giãn (Elastic)', 'Không yêu cầu', '**TCP** (HTTP/3 dùng QUIC/UDP)'],
              ['Audio/Video thời gian thực (VoIP)', 'Chấp nhận mất ít', 'Cố định/Cao (từ vài kbps–Mbps)', 'Có (dưới 100 ms)', '**UDP** (ưu tiên độ trễ thấp)'],
              ['Audio/Video lưu trữ / Livestream', 'Chấp nhận mất ít', 'Cao (từ vài chục kbps–Mbps)', 'Có (vài giây)', '**UDP** hoặc **TCP/HTTP** (DASH)'],
              ['Game tương tác (Interactive Games)', 'Chấp nhận mất ít', 'Thấp–trung bình (kbps+)', 'Có (dưới 100 ms)', '**UDP**'],
              ['Tin nhắn (Text Messaging)', 'Không chấp nhận mất', 'Co giãn', 'Có (2 chiều) / Không (1 chiều)', '**TCP**'],
            ],
          },
          {
            type: 'table',
            title: '5b. [Trọng tâm KTHP] 6 Dịch vụ Tầng Application Tiêu biểu ↔ Yêu cầu Dịch vụ ↔ TCP vs UDP (MMT.pdf tr. 12)',
            headers: ['STT & Dịch vụ (MMT.pdf tr. 12)', 'Yêu cầu dịch vụ (Mất dữ liệu · Thời gian)', 'TCP', 'UDP', 'Port & Lưu ý KTHP'],
            rows: [
              [
                '**1. Web (`HTTP`, `HTTPS`)**',
                'Không chấp nhận mất · Thông lượng tùy biến · Không yêu cầu thời gian cứng',
                '**Dùng TCP**',
                '*Không (mặc định)*',
                'Port `80` / `443` *(riêng **HTTP/3** dùng **QUIC trên UDP `443`**!)*',
              ],
              [
                '**2. Email (`SMTP`, `IMAP`, `POP3`)**',
                'Không chấp nhận mất · Thông lượng tùy biến · Không yêu cầu thời gian',
                '**Dùng TCP**',
                'Không',
                'SMTP `25` (`587/465`), POP3 `110`, IMAP `143`',
              ],
              [
                '**3. Truyền file (`FTP`)**',
                'Không chấp nhận mất · Thông lượng tùy biến · Không yêu cầu thời gian',
                '**Dùng TCP**',
                'Không',
                'Port `21` (Control) & `20` (Data — Active), out-of-band, stateful',
              ],
              [
                '**4. Voice/Video (`VoIP`, `Streaming`)**',
                'Chấp nhận mất ít · Thông lượng cao · Nhạy thời gian (`< 100 ms` real-time / vài giây livestream)',
                'Không *(ưu tiên UDP)*',
                '**Dùng UDP**',
                'Ưu tiên độ trễ thấp, không bắt tay 3 bước *(streaming lưu trữ DASH có thể dùng HTTP/TCP)*',
              ],
              [
                '**5. Game online**',
                'Chấp nhận mất ít · Thông lượng `kbps+` · Nhạy thời gian (`< 100 ms`)',
                'Không',
                '**Dùng UDP**',
                'Cập nhật trạng thái nhanh, không bị nghẽn do truyền lại TCP',
              ],
              [
                '**6. DNS (`Domain Name System`)**',
                'Truy vấn ngắn gọn, cần phản hồi nhanh độ trễ thấp',
                '*Chỉ Zone Transfer / gói lớn*',
                '**Dùng UDP** *(mặc định)*',
                '**UDP `53`** cho truy vấn thường; **TCP `53`** cho Zone Transfer / gói phản hồi lớn',
              ],
            ],
          },
          {
            type: 'table',
            title: '6. [Trọng tâm KTHP] Bảng Tra nhanh Master Ports các Giao thức Tầng Ứng dụng (Phải thuộc 100%)',
            headers: ['Giao thức', 'Port mặc định', 'Tầng Giao vận', 'Chức năng cốt lõi'],
            rows: [
              ['**FTP**', '`21` (Control), `20` (Data — Active)', 'TCP', 'Truyền tệp giữa Client và Server (out-of-band, stateful)'],
              ['**SSH**', '`22`', 'TCP', 'Truy cập điều khiển từ xa có mã hóa bảo mật'],
              ['**Telnet**', '`23`', 'TCP', 'Truy cập điều khiển từ xa (văn bản rõ — không mã hóa)'],
              ['**SMTP**', '`25` (submission: `587`/`465`)', 'TCP', 'Gửi và chuyển tiếp e-mail (Push protocol)'],
              ['**DNS**', '`53`', 'UDP (query) / TCP (zone transfer)', 'Phân giải tên miền ↔ địa chỉ IP'],
              ['**DHCP**', '`67` (Server), `68` (Client)', 'UDP', 'Cấp phát tự động địa chỉ IP và thông số TCP/IP'],
              ['**HTTP**', '`80`', 'TCP', 'Truyền tải siêu văn bản Web (Pull, stateless)'],
              ['**POP3**', '`110`', 'TCP', 'Tải e-mail từ Mail Server về máy Client'],
              ['**IMAP**', '`143`', 'TCP', 'Quản lý và đồng bộ e-mail trực tiếp trên Mail Server'],
              ['**HTTPS**', '`443`', 'TCP (HTTP/1.1, 2) / UDP (HTTP/3)', 'HTTP có mã hóa bảo mật (TLS/SSL)'],
            ],
          },
          {
            type: 'table',
            title: '7. So sánh Stream Socket (TCP) và Datagram Socket (UDP)',
            headers: ['Đặc điểm', 'Stream Socket (TCP)', 'Datagram Socket (UDP)'],
            rows: [
              ['Bản chất kết nối', 'Hướng kết nối (*Connection-oriented*), cần bắt tay 3 bước trước khi gửi.', 'Không kết nối (*Connectionless*), gửi từng gói độc lập không cần bắt tay.'],
              ['Độ tin cậy & Thứ tự', 'Truyền dòng byte (*byte stream*) tin cậy, đúng thứ tự; có Flow & Congestion Control.', 'Truyền từng gói (*datagram*); không đảm bảo đến đích, có thể mất hoặc đảo thứ tự.'],
              ['Trình tự hàm phía Server', '`socket()` → `bind()` → `listen()` → `accept()` → `recv()/send()` → `close()`', '`socket()` → `bind()` → `recvfrom()/sendto()` → `close()`'],
              ['Trình tự hàm phía Client', '`socket()` → `connect()` → `send()/recv()` → `close()`', '`socket()` → `sendto()/recvfrom()` → `close()`'],
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự: Vòng đời lập trình Socket với TCP (Hướng kết nối)',
            mermaid: `sequenceDiagram
    autonumber
    participant Client as TCP Client
    participant Server as TCP Server
    Note over Server: 1. socket() -> bind(port) -> listen()
    Note over Server: 2. accept() (chờ kết nối đến)
    Note over Client: 3. socket()
    Client->>Server: connect() [TCP 3-Way Handshake]
    Note over Server: Tạo connectionSocket riêng cho Client
    Client->>Server: send() [Request bytes]
    Server->>Client: recv() -> xử lý -> send() [Response bytes]
    Client->>Server: close()
    Server->>Client: close()`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] 3 dịch vụ mà TCP KHÔNG cung cấp (Bẫy trắc nghiệm kinh điển!)',
              content:
                '[Gợi ý tư duy] Sinh viên rất dễ nhầm rằng "TCP tin cậy nên đảm bảo mọi thứ". Thực tế TCP **chỉ** đảm bảo **truyền tin cậy không mất gói, đúng thứ tự, kiểm soát luồng và kiểm soát tắc nghẽn**. TCP **KHÔNG** cung cấp: **(1) Timing** (đảm bảo độ trễ tối đa), **(2) Minimum Throughput** (đảm bảo băng thông tối thiểu), và **(3) Security** (mã hóa dữ liệu — muốn bảo mật phải chạy thêm lớp TLS/SSL ở tầng Ứng dụng, như HTTPS!).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao P2P nhanh vượt trội so với Client–Server khi N lớn?',
              content: String.raw`[Gợi ý tư duy] Hãy hình dung phát $N$ bản sách: trong **Client–Server**, chỉ có 1 thầy giáo tự photo phát cho $N$ sinh viên nên tổng thời gian tỉ lệ tuyến tính $\frac{NF}{u_s}$ (tăng vọt khi $N$ lớn). Trong **P2P**, sinh viên nào nhận được chương nào lập tức chia sẻ cho bạn khác, nên tổng công suất phát tăng thành $u_s + \sum_{i=1}^N u_i$ cùng tăng theo $N$, giúp thời gian phân phối tiệm cận hằng số khi $N \to \infty$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hình dung Socket như "cánh cửa" giữa Ứng dụng và Tầng Giao vận',
              content:
                '[Gợi ý tư duy] Nếu xem máy tính là một ngôi nhà (địa chỉ **IP**) và tiến trình là người bên trong (số **Port**), thì **Socket** chính là **cánh cửa** để người đó đẩy dữ liệu ra/vào mạng. Với **TCP Server**, cửa chính (`welcoming socket` ở bước `listen`) chỉ dùng đón khách, còn mỗi vị khách vào sẽ được mở một cửa riêng (`connection socket` từ `accept`) để trò chuyện; còn **UDP** chỉ cần 1 cửa duy nhất gắn địa chỉ (`bind`) để gửi/nhận mọi bưu kiện kèm ghi rõ IP/Port đích trên từng gói (`sendto`/`recvfrom`).',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Suy dẫn trực quan các chặn dưới trong công thức phân phối tệp',
              items: [
                String.raw`**Chặn dưới Client–Server:** Server phải đẩy đủ $N$ bản sao lên mạng nên cần ít nhất $\frac{NF}{u_s}$ giây. Đồng thời, máy tải chậm nhất cần ít nhất $\frac{F}{d_{\min}}$ giây để nhận đủ $1$ bản sao. Vì cả hai điều kiện phải thỏa mãn đồng thời, thời gian tối thiểu là $\max\left\{\frac{NF}{u_s},\ \frac{F}{d_{\min}}\right\}$.`,
                String.raw`**Chặn dưới P2P:** Server chỉ cần đẩy ít nhất $1$ bản sao đầu tiên lên mạng ($\ge \frac{F}{u_s}$); peer chậm nhất cần ít nhất $\frac{F}{d_{\min}}$ giây để tải đủ tệp; và tổng $N$ bản sao ($NF$ bit) phải được tải lên bởi tổng năng lực upload của cả hệ thống $u_s + \sum_{i=1}^{N} u_i$, nên cần ít nhất $\frac{NF}{u_s + \sum_{i=1}^{N} u_i}$ giây. Lấy $\max$ của cả $3$ đại lượng ta thu được $D_{\text{P2P}}$.`,
              ],
            },
          ],
          patterns: [
            {
              signal: '[Trọng tâm KTHP] Đề hỏi phân loại 6 dịch vụ tầng Application theo `MMT.pdf` tr. 12 dùng **TCP** hay **UDP**.',
              method: 'Nhớ nhanh nhóm **3–3**: **TCP** = `Web (HTTP/HTTPS)`, `Email (SMTP/IMAP/POP3)`, `Truyền file (FTP)` (không chấp nhận mất dữ liệu); **UDP** = `Voice/Video (VoIP, Streaming)`, `Game online`, `DNS` (ưu tiên tốc độ/độ trễ thấp; ngoại lệ nhớ thêm: HTTP/3 dùng QUIC/UDP 443, DNS Zone Transfer dùng TCP 53).',
            },
            {
              signal: 'Đề hỏi dịch vụ nào TCP KHÔNG đảm bảo / khác biệt dịch vụ TCP vs UDP.',
              method: 'Loại ngay các phương án nói về tin cậy/thứ tự/flow/congestion control; chọn phương án nhắc đến **băng thông tối thiểu (throughput), giới hạn thời gian trễ (timing), hoặc mã hóa bảo mật (security)**.',
              note: 'TLS/SSL chạy trên TCP ở tầng Application để bổ sung bảo mật, không có sẵn trong TCP gốc.',
            },
            {
              signal: String.raw`Đề cho kích thước tệp $F$, số peer $N$, tốc độ upload $u_s, u_i$ và download $d_{\min}$, yêu cầu tính thời gian phân phối.`,
              method: 'Đổi toàn bộ $F$ sang **bit** (nhân $8$ nếu cho Byte) và cùng đơn vị tiền tố (Mbit vs Mbps), rồi tính lần lượt 2 đại lượng cho Client–Server hoặc 3 đại lượng cho P2P và lấy giá trị **lớn nhất (`max`)**.',
              note: String.raw`Bẫy đơn vị rất hay gặp: $1\ \text{MB} = 8\ \text{Mbit}$, đừng quên nhân $8$!`,
            },
            {
              signal: 'Đề hỏi trình tự gọi hàm Socket API của TCP Server so với UDP Server.',
              method: 'Nhớ cụm đặc trưng chỉ TCP Server mới có: **`listen()` và `accept()`**. UDP không kết nối nên không bao giờ gọi `listen()`, `accept()` hay `connect()` bắt buộc, mà dùng `sendto()` / `recvfrom()`.',
            },
            {
              signal: 'Đề hỏi thông số BitTorrent hoặc chiến lược CDN.',
              method: 'BitTorrent = chunk `256 KB`, `tracker`, `rarest first`, `tit-for-tat` top-4 mỗi `10 s`, `optimistic unchoke` mỗi `30 s`. CDN = **Enter Deep** (nhiều cụm nhỏ sâu trong access network) vs **Bring Home** (ít cụm lớn tại POP/IXP).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c2-ex1',
            title: 'Tính và so sánh thời gian phân phối tệp tối thiểu: Client–Server vs P2P',
            difficulty: 'medium',
            problem: String.raw`Một máy chủ cần phân phối một tệp có kích thước $F = 12{,}000\ \text{Mbit}$ đến $N = 100$ máy khách (peer). Biết tốc độ upload của máy chủ là $u_s = 20\ \text{Mbps}$, tốc độ download của mọi máy khách là $d_i = d_{\min} = 2\ \text{Mbps}$, và trong mô hình P2P mỗi máy khách có tốc độ upload $u_i = 1\ \text{Mbps}$. Thời gian phân phối tối thiểu $(D_{\text{cs}},\ D_{\text{P2P}})$ lần lượt là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$D_{\text{cs}} = 6{,}000\ \text{s};\quad D_{\text{P2P}} = 600\ \text{s}$`, isCorrect: false },
              { label: 'B', text: String.raw`$D_{\text{cs}} = 60{,}000\ \text{s};\quad D_{\text{P2P}} = 10{,}000\ \text{s}$`, isCorrect: true },
              { label: 'C', text: String.raw`$D_{\text{cs}} = 60{,}000\ \text{s};\quad D_{\text{P2P}} = 6{,}000\ \text{s}$`, isCorrect: false },
              { label: 'D', text: String.raw`$D_{\text{cs}} = 12{,}000\ \text{s};\quad D_{\text{P2P}} = 10{,}000\ \text{s}$`, isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra đồng nhất đơn vị: $F$ đã cho sẵn theo $\\text{Mbit}$ và các tốc độ đều theo $\\text{Mbps} = \\text{Mbit/s}$ nên có thể chia trực tiếp ra giây ($\\text{s}$).',
              'Với Client–Server: tính 2 chặn dưới $\\frac{NF}{u_s}$ và $\\frac{F}{d_{\\min}}$, sau đó lấy $\\max$.',
              'Với P2P: tính 3 chặn dưới $\\frac{F}{u_s}$, $\\frac{F}{d_{\\min}}$ và $\\frac{NF}{u_s + N u_i}$, sau đó lấy $\\max$ (cẩn thận không bỏ sót số hạng thứ 3!).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Bước 1: Tính thời gian phân phối Client–Server',
                formula: String.raw`D_{\text{cs}} = \max\left\{\frac{NF}{u_s},\ \frac{F}{d_{\min}}\right\} = \max\left\{\frac{100 \times 12000}{20},\ \frac{12000}{2}\right\} = \max\{60000,\ 6000\} = 60000\ \text{s}`,
              },
              {
                type: 'formula',
                title: 'Bước 2: Tính thời gian phân phối P2P',
                formula: String.raw`\begin{aligned}
D_{\text{P2P}} &= \max\left\{\frac{F}{u_s},\ \frac{F}{d_{\min}},\ \frac{NF}{u_s + \sum_{i=1}^{N} u_i}\right\} \\
&= \max\left\{\frac{12000}{20},\ \frac{12000}{2},\ \frac{100 \times 12000}{20 + 100 \times 1}\right\} \\
&= \max\{600,\ 6000,\ 10000\} = 10000\ \text{s}
\end{aligned}`,
              },
              {
                type: 'text',
                content:
                  '**Kết luận:** Chọn **B** ($D_{\\text{cs}} = 60{,}000\\ \\text{s}$ và $D_{\\text{P2P}} = 10{,}000\\ \\text{s}$). Nhờ tận dụng băng thông upload của 100 peer, mô hình P2P nhanh gấp **6 lần** Client–Server.',
              },
            ],
            pitfalls: [
              'Lấy nhầm `min` thay vì `max` (ra phương án A) — phải luôn lấy `max` vì toàn bộ hệ thống chỉ hoàn thành khi nút cổ chai chậm nhất xong việc.',
              'Quên tính số hạng thứ 3 $\\frac{NF}{u_s + \\sum u_i} = 10{,}000\\ \\text{s}$ của P2P nên chọn nhầm $6{,}000\\ \\text{s}$ (phương án C).',
              'Nếu đề cho $F$ theo đơn vị **Byte** (MB/GB) mà quên nhân $8$ để đổi sang **bit** (Mb/Gb) sẽ sai lệch đúng $8$ lần.',
            ],
          },
          {
            id: 'csc10008-c2-ex2',
            title: 'Trắc nghiệm: Dịch vụ mà giao thức giao vận TCP cung cấp và KHÔNG cung cấp',
            difficulty: 'basic',
            problem:
              'Phát biểu nào sau đây **SAI** về dịch vụ mà giao thức TCP ở tầng Transport cung cấp cho các tiến trình tầng Ứng dụng?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Truyền dữ liệu đáng tin cậy (không mất mát, đúng thứ tự byte giữa hai đầu cuối).',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Hỗ trợ kiểm soát luồng (Flow Control) và kiểm soát tắc nghẽn (Congestion Control).',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Đảm bảo băng thông tối thiểu (minimum throughput) và giới hạn độ trễ thời gian thực (timing guarantee).',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Thiết lập kết nối hướng kết nối (handshaking) trước khi trao đổi dữ liệu.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Đọc kỹ từ khóa phủ định **SAI** trong câu hỏi.',
              'Đối chiếu 4 tính chất của TCP trong slide `MMT.pdf` p.12 và Kurose–Ross Ch.2: TCP có Reliable Data Transfer, Connection-oriented, Flow Control, Congestion Control.',
              'Nhớ rõ 3 thứ TCP **KHÔNG** đảm bảo: Timing (độ trễ), Throughput (băng thông tối thiểu), Security (mã hóa).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Phân tích loại trừ từng phương án',
                items: [
                  '**A, B, D đều ĐÚNG:** Đây là các dịch vụ cốt lõi của TCP (truyền tin cậy, kiểm soát luồng & tắc nghẽn, bắt tay 3 bước hướng kết nối).',
                  '**C SAI → Đáp án đúng:** Cả TCP lẫn UDP trên Internet tiêu chuẩn đều **không** đảm bảo băng thông tối thiểu và **không** đảm bảo giới hạn thời gian thực (timing).',
                ],
              },
            ],
            pitfalls: [
              'Đọc lướt bỏ qua chữ **SAI** hoặc nhầm lẫn giữa "kiểm soát tắc nghẽn" (giảm tốc khi nghẽn) với "đảm bảo băng thông tối thiểu".',
            ],
          },
          {
            id: 'csc10008-c2-ex3',
            title: 'Trắc nghiệm: Trình tự hàm lập trình Socket phía TCP Server vs UDP Server',
            difficulty: 'basic',
            problem:
              'Khi xây dựng một ứng dụng **TCP Server** theo mô hình Client–Server bằng giao diện Socket (Winsock / BSD Socket), trình tự lời gọi hàm chuẩn ở phía Server trước khi truyền/nhận dữ liệu là gì?',
            mcqOptions: [
              { label: 'A', text: '`socket()` → `bind()` → `listen()` → `accept()`', isCorrect: true },
              { label: 'B', text: '`socket()` → `connect()` → `send()` → `recv()`', isCorrect: false },
              { label: 'C', text: '`socket()` → `bind()` → `recvfrom()` → `sendto()`', isCorrect: false },
              { label: 'D', text: '`socket()` → `listen()` → `bind()` → `connect()`', isCorrect: false },
            ],
            thinkingSteps: [
              'Phân biệt ngay Server vs Client: Client gọi `connect()`, còn Server phải gán port (`bind`) và đợi khách.',
              'Phân biệt TCP Server vs UDP Server: TCP hướng kết nối nên sau `bind()` phải chuyển sang trạng thái chờ (`listen()`) và chấp nhận từng kết nối (`accept()`).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích từng phương án',
                items: [
                  '**A ĐÚNG:** TCP Server tạo socket (`socket()`), gán IP/Port cố định (`bind()`), lắng nghe yêu cầu (`listen()`), và chấp nhận kết nối TCP (`accept()`).',
                  '**B sai:** Đây là trình tự của **TCP Client**.',
                  '**C sai:** Đây là trình tự của **UDP Server** (không có `listen()` và `accept()`).',
                  '**D sai:** Sai thứ tự (`bind()` phải trước `listen()`) và Server không gọi `connect()`.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm lẫn trình tự `bind()` và `listen()`, hoặc quên rằng chỉ có TCP Server mới dùng `listen()` và `accept()`.',
            ],
          },
          {
            id: 'csc10008-c2-ex4',
            title: 'Trắc nghiệm: Định danh tiến trình mạng & Dải số hiệu cổng (Port)',
            difficulty: 'medium',
            problem:
              'Một máy chủ có địa chỉ IP `172.29.100.4` chạy đồng thời dịch vụ Web (HTTP) và gửi thư (SMTP). Để định danh chính xác một tiến trình đích trên máy chủ này, tầng Giao vận cần thông tin nào và dải cổng chuẩn (*Well-known ports*) nằm trong khoảng nào?',
            mcqOptions: [
              { label: 'A', text: 'Chỉ cần địa chỉ MAC của máy chủ; dải cổng chuẩn là `0–255`.', isCorrect: false },
              { label: 'B', text: 'Địa chỉ IP kết hợp số hiệu Port; dải cổng chuẩn là `49152–65535`.', isCorrect: false },
              { label: 'C', text: 'Chỉ cần địa chỉ IP; dải cổng chuẩn là `1024–49151`.', isCorrect: false },
              { label: 'D', text: 'Địa chỉ IP kết hợp số hiệu Port; dải cổng chuẩn là `0–1023`.', isCorrect: true },
            ],
            thinkingSteps: [
              'Một host có thể chạy đồng thời nhiều ứng dụng (HTTP port 80, SMTP port 25...) nên chỉ có IP là chưa đủ để phân biệt tiến trình.',
              'Đối chiếu 3 dải Port trong `MMT.pdf` p.11: `0–1023` (port chuẩn), `1024–49151` (cố định đăng ký trước), `49152–65535` (port linh động).',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án D:** Định danh tiến trình mạng gồm cặp **(Địa chỉ IP, Số hiệu Port)** (VD: `172.29.100.4:80` cho HTTP và `172.29.100.4:25` cho SMTP). Dải cổng chuẩn (*Well-known ports*) là **`0–1023`**.',
              },
            ],
            pitfalls: [
              'Nhầm dải `1024–49151` (Registered ports) hoặc `49152–65535` (Dynamic/Ephemeral ports) với Well-known ports (`0–1023`).',
            ],
          },
        ],
        quickChecklist: [
          '[Trọng tâm KTHP] Thuộc bảng 6 dịch vụ tầng Application theo `MMT.pdf` tr. 12 ↔ TCP vs UDP: **TCP** (`Web HTTP/HTTPS`, `Email SMTP/IMAP/POP3`, `FTP`) vs **UDP** (`Voice/Video VoIP/Streaming`, `Game online`, `DNS query` — ngoại lệ HTTP/3 QUIC/UDP 443, DNS Zone Transfer TCP 53).',
          '[Trọng tâm KTHP] Thuộc 3 dải Port 16-bit (`0–1023` Well-known, `1024–49151` Registered, `49152–65535` Ephemeral) và bảng Master Ports: FTP `20/21`, SSH `22`, Telnet `23`, SMTP `25`, DNS `53`, DHCP `67/68`, HTTP `80`, POP3 `110`, IMAP `143`, HTTPS `443`.',
          'Phân biệt chính xác 2 kiến trúc Client–Server và P2P (đặc biệt: Client luôn khởi tạo kết nối; P2P có tính tự mở rộng).',
          String.raw`Thuộc và tính nhanh công thức thời gian phân phối tệp $D_{\text{cs}}$ và $D_{\text{P2P}}$ (nhớ đổi Byte $\to$ bit bằng cách nhân 8).`,
          'Nhớ 3 dịch vụ TCP KHÔNG cung cấp: Timing, Minimum Throughput, Security.',
          'Phân biệt trình tự hàm Socket TCP Server (`socket–bind–listen–accept`) với TCP Client và UDP (`sendto/recvfrom`).',
        ],
        flashcards: [
          {
            id: 'csc10008-c2-fc1',
            question: 'Địa chỉ định danh một tiến trình mạng gồm những thành phần nào? Nêu 3 dải số hiệu Port.',
            answer:
              'Gồm **Địa chỉ IP** (định danh host) + **Số hiệu Port 16-bit** (định danh tiến trình). 3 dải Port: **`0–1023`** (Well-known / chuẩn), **`1024–49151`** (Registered / cố định đăng ký trước), **`49152–65535`** (Dynamic / linh động).',
            tag: 'Addressing',
          },
          {
            id: 'csc10008-c2-fc2',
            question: 'Viết công thức thời gian phân phối tệp tối thiểu $D_{\\text{cs}}$ (Client–Server) và $D_{\\text{P2P}}$ (Peer-to-Peer).',
            answer: String.raw`$D_{\text{cs}} \ge \max\left\{\frac{NF}{u_s},\ \frac{F}{d_{\min}}\right\}$ và $D_{\text{P2P}} \ge \max\left\{\frac{F}{u_s},\ \frac{F}{d_{\min}},\ \frac{NF}{u_s + \sum_{i=1}^N u_i}\right\}$.`,
            tag: 'Formula',
          },
          {
            id: 'csc10008-c2-fc3',
            question: 'Kể tên 3 dịch vụ mà giao thức giao vận TCP KHÔNG đảm bảo cho tầng Ứng dụng.',
            answer:
              '1. **Timing** (giới hạn độ trễ thời gian thực)\n2. **Minimum Throughput** (băng thông tối thiểu)\n3. **Security** (mã hóa dữ liệu — cần bổ sung TLS/SSL ở tầng ứng dụng).',
            tag: 'TCP vs UDP',
          },
          {
            id: 'csc10008-c2-fc4',
            question: 'Những con số đặc trưng cần thuộc của giao thức BitTorrent là gì?',
            answer:
              'Kích thước mỗi **chunk = `256 KB`**; **tracker** giữ danh sách peer; chọn chunk theo **`rarest first`**; cơ chế **`tit-for-tat`** gửi cho **`top-4`** peer upload nhanh nhất (đổi mỗi **`10 s`**) và **`optimistic unchoke`** ngẫu nhiên mỗi **`30 s`**.',
            tag: 'P2P',
          },
          {
            id: 'csc10008-c2-fc5',
            question: 'Phân biệt 2 chiến lược triển khai máy chủ CDN: Enter Deep và Bring Home.',
            answer:
              '**Enter Deep:** đặt nhiều cụm server sâu vào bên trong các mạng truy cập ISP để càng gần người dùng cuối càng tốt. **Bring Home:** đặt ít cụm server quy mô lớn tại các điểm POP/IXP gần mạng truy cập để giảm chi phí bảo trì.',
            tag: 'CDN',
          },
          {
            id: 'csc10008-c2-fc6',
            question: 'So sánh trình tự lời gọi hàm Socket phía TCP Server và UDP Server.',
            answer:
              '**TCP Server:** `socket()` → `bind()` → `listen()` → `accept()` → `recv()/send()` → `close()`.\n**UDP Server:** `socket()` → `bind()` → `recvfrom()/sendto()` → `close()` (không có `listen` và `accept`).',
            tag: 'Socket',
          },
          {
            id: 'csc10008-c2-fc7',
            question: 'DASH là viết tắt của gì và bên nào quyết định chất lượng video chunk sẽ tải?',
            answer:
              '**Dynamic, Adaptive Streaming over HTTP**. Chính **Client** (trình phát phía người dùng) đo băng thông khả dụng và chủ động chọn mức bitrate + URL máy chủ để tải từng chunk video.',
            tag: 'Streaming',
          },
          {
            id: 'csc10008-c2-fc7b',
            question: 'Liệt kê 6 dịch vụ tầng Application tiêu biểu theo `MMT.pdf` tr. 12 và cho biết dịch vụ nào chạy TCP, dịch vụ nào chạy UDP.',
            answer:
              '**3 dịch vụ chạy TCP:** (1) **Web** (`HTTP/HTTPS` — riêng HTTP/3 dùng QUIC/UDP 443), (2) **Email** (`SMTP/IMAP/POP3`), (3) **Truyền file** (`FTP`).\n**3 dịch vụ chạy UDP:** (4) **Voice/Video** (`VoIP, Streaming`), (5) **Game online**, (6) **DNS** (`UDP 53` cho truy vấn thường; `TCP 53` cho Zone Transfer).',
            tag: '6 Dịch vụ [KTHP]',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Web, HTTP (1.0/1.1/2/3), Cookies, Web Cache (Proxy) & Firewall
      // =========================================================================
      {
        id: 'CSC10008-c2-t2',
        title: 'Web, HTTP (1.0/1.1/2/3), Cookies, Web Cache (Proxy) & Firewall',
        summary:
          'Trọng tâm KTHP Web & HTTP: HTTP/1.0 vs HTTP/1.1 vs HTTP/2 vs HTTP/3 & HTTPS (TLS/SSL, port 443), Non-persistent vs Persistent HTTP (công thức RTT), Stateful vs Stateless (Cookie / Session / Token & An toàn mạng), Methods (GET/POST/HEAD/PUT/PATCH/DELETE) & Status Codes, Web Cache (Conditional GET: If-Modified-Since & 304 Not Modified), và so sánh sắc nét Firewall (L3/L4 vs L7) – Proxy (Forward/Reverse/Transparent) – Web Cache – NAT.',
        keywords: [
          'http',
          'https',
          'tls/ssl',
          'stateless',
          'stateful vs stateless',
          'non-persistent http',
          'persistent http',
          'rtt',
          'http get',
          'http post',
          'status code',
          'cookies',
          'session',
          'token',
          'an toàn mạng',
          'web cache',
          'proxy server',
          'forward proxy',
          'reverse proxy',
          'transparent proxy',
          'conditional get',
          'if-modified-since',
          '304 not modified',
          'firewall',
          'packet-filtering firewall',
          'application firewall',
          'http/2',
          'http/3',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. [Trọng tâm KTHP] Trang Web, HTTP/HTTPS (443) & Bản chất Stateless vs Stateful (MMT.pdf tr. 12–13)',
            items: [
              '**Trang Web & Object:** Một trang web bao gồm nhiều **object** (tệp HTML cơ sở, ảnh JPEG/PNG, CSS, JavaScript, âm thanh...) lưu trên Web Server. Mỗi object được định danh bằng một **URL** gồm `host name` + `path name` (VD: `www.someschool.edu/someDept/pic.gif`).',
              '**HTTP & HTTPS (`MMT.pdf` tr. 13–14):** **HTTP** (*HyperText Transfer Protocol*) thuộc tầng Application theo mô hình **Client–Server** và kiểu **Pull protocol**, dùng **TCP port `80`**. **HTTPS** = **HTTP + TLS/SSL** (mặc định **port `443`**; TCP cho HTTP/1.1 & HTTP/2, UDP/QUIC cho HTTP/3) nhằm **mã hóa dữ liệu đầu-cuối**, xác thực máy chủ qua chứng chỉ số và chống nghe lén/giả mạo.',
              '**Stateful vs Stateless — Vì sao HTTP chọn Stateless? (`MMT.pdf` tr. 13):**\n  • **HTTP là phi trạng thái (*Stateless*):** Mỗi request độc lập, Server **không** tự lưu lịch sử các request trước đó của Client → giúp giao thức **đơn giản, dễ quản lý, tăng tính mở rộng**.\n  • **Nhược điểm của mô hình *Stateful*:** Nếu Server giữ trạng thái kết nối ứng dụng, việc **khôi phục trạng thái rất khó** và **dễ mất đồng bộ** khi Client hoặc Server gặp sự cố/sập nguồn.\n  • **Duy trì trạng thái ở tầng ứng dụng:** Vì HTTP gốc stateless, ứng dụng Web bổ sung trạng thái đăng nhập/giỏ hàng bằng **Cookies** (lưu mã định danh ở trình duyệt), **Sessions** (lưu phiên trên Server, gắn qua Session ID trong Cookie) hoặc **Tokens** (như JWT gửi trong header `Authorization`).',
            ],
          },
          {
            type: 'table',
            title: '2. So sánh Non-Persistent HTTP (HTTP/1.0) và Persistent HTTP (HTTP/1.1+)',
            headers: ['Tiêu chí', 'Non-Persistent HTTP (Không duy trì)', 'Persistent HTTP (Duy trì kết nối)'],
            rows: [
              ['Phiên bản mặc định', '**HTTP/1.0**', '**HTTP/1.1** (và HTTP/2, HTTP/3)'],
              ['Kết nối TCP', 'Mỗi object mở **1 kết nối TCP riêng** rồi đóng ngay sau khi truyền xong.', '**Dùng chung 1 kết nối TCP** mở sẵn để truyền nối tiếp nhiều object.'],
              ['Thời gian cho 1 object', String.raw`$2\,\text{RTT} + \dfrac{L}{R}$ (1 RTT mở TCP + 1 RTT gửi request & nhận byte đầu + thời gian truyền tệp).`, String.raw`Chỉ tốn **1 RTT** thiết lập TCP ban đầu; mỗi object sau tốn khoảng **$1\,\text{RTT} + \dfrac{L}{R}$** (hoặc dùng chung 1 RTT nếu có pipelining).`],
              ['Tài nguyên & Hiệu suất', 'Tốn nhiều chi phí hệ điều hành cấp phát buffer/biến TCP; trình duyệt thường phải mở nhiều kết nối song song.', 'Giảm mạnh RTT và chi phí hệ điều hành, tải trang nhanh hơn và giảm tải cho Server.'],
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự: So sánh Non-Persistent HTTP (2 RTT/object) vs Persistent HTTP',
            mermaid: `sequenceDiagram
    autonumber
    participant C as Web Client (Browser)
    participant S as Web Server (TCP 80)
    Note over C,S: Non-Persistent HTTP (mỗi object = 2 RTT + transmit)
    C->>S: TCP SYN (bắt đầu RTT 1)
    S-->>C: TCP SYN-ACK
    C->>S: TCP ACK + HTTP GET /index.html (bắt đầu RTT 2)
    S-->>C: HTTP Response (index.html) -> Đóng TCP
    Note over C,S: Persistent HTTP/1.1 (giữ 1 kết nối TCP chung)
    C->>S: TCP Handshake (1 RTT duy nhất)
    C->>S: GET /index.html (RTT kế tiếp)
    S-->>C: Response (index.html) [giữ kết nối]
    C->>S: GET /logo.png (trên cùng TCP, không tốn TCP SYN)
    S-->>C: Response (logo.png)`,
          },
          {
            type: 'formula',
            title: 'Công thức tổng số RTT tải 1 trang Web gồm 1 tệp HTML gốc và M đối tượng tham chiếu (bỏ qua thời gian truyền tệp nhỏ)',
            formula: String.raw`\begin{aligned}
T_{\text{non-pers, seq}} &= 2(M + 1)\,\text{RTT} \\
T_{\text{non-pers, par}(P)} &= \left(2 + 2\left\lceil \frac{M}{P} \right\rceil\right)\text{RTT} \\
T_{\text{pers, no-pipe}} &= (2 + M)\,\text{RTT} \\
T_{\text{pers, pipe}} &= 3\,\text{RTT}
\end{aligned}`,
            condition: String.raw`Với $M \ge 1$ là số đối tượng nhúng trên cùng một server, $P$ là số kết nối TCP song song tối đa của trình duyệt. Nếu kích thước tệp đáng kể, cộng thêm tổng thời gian truyền tệp $\sum \frac{L_k}{R}$.`,
          },
          {
            type: 'code',
            language: 'HTTP',
            title: '3. Định dạng văn bản ASCII của Bản tin HTTP Request & HTTP Response',
            code: `# === HTTP REQUEST MESSAGE ===
GET /somedir/page.html?user=hcmus HTTP/1.1 <CR><LF>   # Request line: method SP URL SP version
Host: www.someschool.edu <CR><LF>                     # Header lines: field-name: value
Connection: keep-alive <CR><LF>
User-Agent: Mozilla/5.0 <CR><LF>
Accept-language: vi <CR><LF>
<CR><LF>                                              # Dòng trống kết thúc phần header
[Entity Body — rỗng với GET, chứa dữ liệu form với POST]

# === HTTP RESPONSE MESSAGE ===
HTTP/1.1 200 OK <CR><LF>                              # Status line: version SP status-code SP phrase
Date: Tue, 12 Jan 2027 08:00:00 GMT <CR><LF>          # Header lines
Server: Apache/2.4.58 <CR><LF>
Last-Modified: Mon, 11 Jan 2027 10:30:00 GMT <CR><LF>
Content-Length: 6821 <CR><LF>
Content-Type: text/html <CR><LF>
<CR><LF>                                              # Dòng trống kết thúc phần header
[Data / Entity Body — nội dung tệp HTML được yêu cầu]`,
          },
          {
            type: 'table',
            title: '4. Tổng hợp HTTP Methods (Trọng tâm thi: GET vs POST) & Status Codes',
            headers: ['Phương thức (Method)', 'Chức năng & Cách truyền dữ liệu', 'Mã trạng thái (Status Code)', 'Ý nghĩa (5 nhóm: 1xx–5xx)'],
            rows: [
              ['**`GET`**', 'Lấy tài nguyên từ Server; tham số đầu vào gắn trực tiếp vào **URL query string** (VD: `/search?q=dns`), Entity Body rỗng.', '**`200 OK`** (`2xx` Thành công)', 'Yêu cầu thành công, đối tượng nằm trong phần body phản hồi.'],
              ['**`POST`**', 'Gửi dữ liệu lên Server để tạo mới/xử lý; dữ liệu đầu vào đặt trong **Entity Body** (an toàn và không bị giới hạn chiều dài URL như `GET`).', '**`301 Moved Permanently`** (`3xx` Chuyển hướng)', 'Tài nguyên đã chuyển vĩnh viễn sang URL mới (trong header `Location:`).'],
              ['**`HEAD`**', 'Yêu cầu Server trả về **chỉ phần Header** (không trả Entity Body) — thường dùng để kiểm tra tồn tại / debug.', '**`304 Not Modified`** (`3xx`)', 'Tài nguyên trong Web Cache chưa đổi kể từ mốc `If-Modified-Since` (body rỗng).'],
              ['**`PUT`**', 'Tải lên (**upload**) tệp hoặc thay thế toàn bộ tài nguyên tại URI chỉ định.', '**`400 Bad Request`** (`4xx` Lỗi Client)', 'Cú pháp bản tin yêu cầu không hợp lệ, Server không hiểu.'],
              ['**`PATCH`**', 'Cập nhật **một phần** tài nguyên hiện có.', '**`401 Unauthorized` / `403 Forbidden`**', '`401`: Chưa xác thực đăng nhập; `403`: Đã biết nhưng bị từ chối quyền truy cập.'],
              ['**`DELETE`**', 'Xóa tài nguyên tại URI chỉ định trên Server.', '**`404 Not Found`** (`4xx`)', 'Không tìm thấy tài nguyên yêu cầu trên Server.'],
              ['**`OPTIONS`**', 'Kiểm tra các phương thức HTTP mà Server hỗ trợ.', '**`500 Internal Server Error` / `505 Version Not Supported`** (`5xx` Lỗi Server)', '`500`: Lỗi nội bộ Server; `505`: Server không hỗ trợ phiên bản HTTP yêu cầu.'],
            ],
          },
          {
            type: 'bullets',
            title: '5. [Trọng tâm KTHP] Cookies (4 thành phần), Session/Token & Vấn đề An toàn mạng',
            items: [
              '**4 thành phần của cơ chế Cookie:** (1) Dòng header **`Set-Cookie:`** trong bản tin HTTP Response từ Server; (2) Dòng header **`Cookie:`** tự động đính kèm trong các HTTP Request kế tiếp từ trình duyệt; (3) **Tệp cookie** lưu trên máy người dùng do trình duyệt quản lý; (4) **Cơ sở dữ liệu (Back-end database)** tại Website ánh xạ mã định danh cookie tới hồ sơ người dùng.',
              '**Công dụng:** Xác thực phiên đăng nhập (*authorization*), giỏ hàng trực tuyến (*shopping carts*), gợi ý cá nhân hóa, giữ trạng thái phiên trên nền HTTP stateless.',
              '**Cookies và An toàn mạng / Quyền riêng tư:** Cookie cho phép website (và **third-party cookies** của mạng quảng cáo) theo dõi lịch sử duyệt web của người dùng. Về mặt bảo mật, nếu Cookie chứa Session ID bị đánh cắp qua mạng không mã hóa (HTTP thường) hoặc tấn công chèn mã (**XSS**), kẻ tấn công có thể chiếm quyền phiên đăng nhập (**Session Hijacking**). Các cờ bảo vệ chuẩn: **`Secure`** (chỉ gửi qua HTTPS), **`HttpOnly`** (chặn JavaScript đọc cookie, chống XSS), và **`SameSite`** (hạn chế tấn công CSRF).',
            ],
          },
          {
            type: 'bullets',
            title: '6. [Trọng tâm KTHP] Web Cache (Proxy Server) & Conditional GET (`If-Modified-Since` → `304 Not Modified`)',
            items: [
              '**Web Cache (Proxy Server):** Máy chủ trung gian lưu bản sao các đối tượng HTTP được truy cập gần đây. Proxy đồng thời là **Server** đối với trình duyệt Client và là **Client** đối với Origin Server (khi xảy ra *cache miss*). **2 lợi ích lớn (`MMT.pdf` tr. 14):** (1) giảm thời gian phản hồi cho Client, (2) giảm mạnh lưu lượng (*traffic*) trên đường truyền truy cập (access link) ra Internet.',
              '**Conditional GET (Kiểm tra tính mới của Cache):** Proxy gửi gói `GET` kèm dòng header **`If-Modified-Since: <date>`** tới Origin Server. Nếu đối tượng chưa thay đổi sau mốc thời gian đó, Origin Server trả về **`HTTP/1.1 304 Not Modified`** (không gửi lại phần dữ liệu object — Entity Body rỗng); ngược lại trả **`200 OK`** kèm phiên bản mới.',
            ],
          },
          {
            type: 'table',
            title: '6b. [Trọng tâm KTHP] So sánh HTTP/1.0 vs HTTP/1.1 vs HTTP/2 vs HTTP/3 & HTTPS (MMT.pdf tr. 13–14)',
            headers: ['Phiên bản / Giao thức', 'Tầng Giao vận & Port', 'Cơ chế truyền tải & Xử lý HOL Blocking', 'Bảo mật & Đặc điểm KTHP'],
            rows: [
              [
                '**HTTP/1.0**',
                '**TCP** port `80`',
                '**Non-persistent** mặc định: mỗi object mở 1 kết nối TCP riêng (`2 RTT + L/R`).',
                'Không mã hóa (văn bản rõ); tốn nhiều RTT và chi phí hệ điều hành.',
              ],
              [
                '**HTTP/1.1**',
                '**TCP** port `80`',
                '**Persistent** mặc định: giữ chung 1 kết nối TCP cho nhiều object (`~1 RTT/object`), nhưng các phản hồi đi tuần tự nên vẫn bị **HOL blocking** ở tầng ứng dụng.',
                'Không mã hóa (cần bọc TLS thành HTTPS); chuẩn phổ biến rộng rãi.',
              ],
              [
                '**HTTP/2**',
                '**TCP** port `80` / `443`',
                'Chia object thành nhiều **frame** nhỏ truyền xen kẽ (*multiplexing*) và hỗ trợ gán độ ưu tiên → **giảm delay tải trang & giảm HOL blocking ở tầng ứng dụng** (nhưng mất 1 gói TCP vẫn gây HOL ở tầng Transport).',
                'Trong thực tế hầu hết trình duyệt chạy HTTP/2 trên nền TLS (`HTTPS 443`).',
              ],
              [
                '**HTTP/3**',
                '**QUIC** trên **UDP** port `443`',
                'Đa luồng (*multi-stream*) độc lập trên nền **QUIC/UDP**: **khắc phục hoàn toàn HOL blocking** ở cả tầng vận chuyển lẫn ứng dụng; thiết lập kết nối nhanh (**1 RTT**).',
                '**Tích hợp sẵn bảo mật TLS** trong QUIC (`MMT.pdf` tr. 14: *"Bổ sung bảo mật, nhanh hơn"*).',
              ],
              [
                '**HTTPS**',
                '**HTTP + TLS/SSL** (mặc định **port `443`**)',
                'TCP (`443`) cho HTTP/1.1 & HTTP/2; UDP (`443`) cho HTTP/3.',
                '**Mã hóa dữ liệu** đầu-cuối, xác thực danh tính Server, bảo vệ thông tin đăng nhập & Cookie cờ **`Secure`**.',
              ],
            ],
          },
          {
            type: 'formula',
            title: 'Công thức Cường độ lưu lượng (Access Link Utilization) & Độ trễ trung bình khi dùng Web Cache',
            formula: String.raw`\begin{aligned}
\rho_{\text{no-cache}} &= \frac{a \cdot L}{R}, \qquad \rho_{\text{cache}} = (1 - h)\,\frac{a \cdot L}{R} \\
T_{\text{avg}} &= h \cdot T_{\text{LAN}} + (1 - h)\cdot\left(T_{\text{LAN}} + T_{\text{access}} + T_{\text{Internet}}\right)
\end{aligned}`,
            condition: String.raw`Với $a$ là tốc độ yêu cầu trung bình (req/s), $L$ là kích thước trung bình mỗi đối tượng (bit), $R$ là băng thông đường truyền truy cập (bps), và $h \in [0, 1]$ là tỷ lệ trúng cache (hit rate). Khi $\rho \to 1$, độ trễ hàng đợi $T_{\text{access}}$ tăng vọt về $\infty$.`,
          },
          {
            type: 'table',
            title: '7. [Trọng tâm KTHP] So sánh Sắc nét Firewall (L3/L4 vs L7), Proxy (Forward / Reverse / Transparent), Web Cache & NAT',
            headers: ['Thành phần', 'Tầng OSI & Vị trí', 'Chức năng cốt lõi & Đặc điểm nhận diện trong đề KTHP'],
            rows: [
              [
                '**Packet-Filtering Firewall**\n*(Tường lửa lọc gói)*',
                '**Layer 3 / 4**\n(Router biên / cổng mạng)',
                '**Lọc và kiểm soát lưu lượng** (cho phép hoặc chặn) theo tập quy tắc bảo mật dựa trên **IP nguồn/đích, Port nguồn/đích, giao thức TCP/UDP và cờ TCP**; xử lý nhanh nhưng không đọc sâu nội dung tầng ứng dụng.',
              ],
              [
                '**Application Firewall / WAF**\n*(Tường lửa tầng ứng dụng)*',
                '**Layer 7 (Application)**',
                'Phân tích sâu tới **nội dung giao thức ứng dụng** (HTTP header, URL, Cookie, payload) để chặn truy cập trái phép và tấn công mức ứng dụng (như XSS, SQL Injection).',
              ],
              [
                '**Forward Proxy**\n*(Proxy phía Client)*',
                '**Layer 7**\n(Đặt phía mạng **Client**)',
                'Máy chủ trung gian đứng thay mặt **Client** gửi yêu cầu ra Internet; giúp **kiểm soát truy cập** người dùng nội bộ, lọc nội dung và **che giấu địa chỉ IP Client** trước Server đích.',
              ],
              [
                '**Reverse Proxy**\n*(Proxy phía Server)*',
                '**Layer 7**\n(Đặt ngay trước cụm **Server**)',
                'Máy chủ trung gian đứng trước cụm Web Server nội bộ để đón request từ Internet thay cho Server; giúp **che giấu IP/cấu trúc Server thật**, **cân bằng tải (load balancing)**, chấm dứt mã hóa **TLS/HTTPS** và bảo vệ Server.',
              ],
              [
                '**Transparent Proxy**\n*(Proxy trong suốt)*',
                '**Layer 7** + chuyển hướng mạng',
                'Proxy mà **người dùng KHÔNG cần cấu hình** địa chỉ Proxy trên trình duyệt/thiết bị — thiết bị mạng tự động chặn và chuyển hướng lưu lượng Web đi qua Proxy.',
              ],
              [
                '**Web Cache (Proxy Cache)**',
                '**Layer 7**\n(Thường tích hợp trên Proxy)',
                '**Lưu bản sao tạm** các đối tượng HTTP hay truy cập và xác thực bằng **Conditional GET (`If-Modified-Since` → `304 Not Modified`)**, giúp **giảm thời gian phản hồi** và **giảm lưu lượng access link**.',
              ],
              [
                '**NAT**\n*(Network Address Translation)*',
                '**Layer 3 / 4**\n(Router biên)',
                '**Chuyển đổi địa chỉ IP** (và Port với NAPT/PAT) giữa **Private IP** nội bộ và **Public IP** ra Internet; **không** có chức năng lưu Web Cache như Proxy và **không** phân tích nội dung L7 như Application Firewall.',
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt nhanh GET và POST bằng hình ảnh "lá thư"',
              content:
                '[Gợi ý tư duy] Hãy coi `GET` giống như **bưu thiếp**: mọi tham số đầu vào được viết công khai ngay trên dòng URL (`?user=a&id=1`), dễ lưu bookmark/cache nhưng dễ lộ trong lịch sử trình duyệt và bị giới hạn độ dài. Còn `POST` giống như **thư bỏ trong phong bì**: dữ liệu nằm gọn trong **Entity Body**, phù hợp khi gửi mật khẩu, biểu mẫu lớn hoặc tải dữ liệu lên Server.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao lắp Web Cache hiệu quả hơn hẳn nâng cấp băng thông đắt tiền?',
              content: String.raw`[Gợi ý tư duy] Độ trễ hàng đợi trên đường truyền phụ thuộc phi tuyến vào hệ số tải $\rho = \frac{aL}{R}$: khi $\rho = 0.97$ (gần $1$), hàng đợi phình to khiến độ trễ tăng lên hàng chục giây. Chỉ cần lắp Web Cache với tỷ lệ trúng khiêm tốn $h = 0.4$, lượng yêu cầu đi ra access link giảm ngay $40\%$ (kéo $\rho$ từ $0.97$ xuống $0.58$), làm độ trễ hàng đợi sụp xuống gần $0$ và $40\%$ yêu cầu được phục vụ tức thì từ LAN.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt 3 từ khóa vàng: Firewall – Proxy – NAT',
              content:
                '[Gợi ý tư duy] Khi đọc đề trắc nghiệm, chỉ cần bắt 3 động từ cốt lõi: **Firewall** = **"Lọc / chặn / cho phép theo quy tắc bảo mật"**; **Proxy** = **"Trung gian chuyển tiếp / lưu cache / che giấu IP client"** (còn *Transparent Proxy* = không cần cấu hình trên máy người dùng); **NAT** = **"Chuyển đổi địa chỉ IP (Private ↔ Public)"**.',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Cách đếm RTT chuẩn xác không bao giờ sai trong các bài toán HTTP',
              items: [
                '**Bước 1 (Nhận diện chế độ):** Kiểm tra đề hỏi *Non-persistent* (mỗi object mở TCP mới) hay *Persistent* (mở TCP 1 lần duy nhất); hỏi *tuần tự* hay *song song $P$ kết nối*; hỏi *có pipelining* hay *không pipelining*.',
                '**Bước 2 (Đếm 1 object chuẩn):** Thiết lập TCP = `1 RTT`; gửi Request + nhận Response (bỏ qua thời gian truyền file) = `1 RTT`. Vậy tải tệp HTML gốc **luôn tốn đúng `2 RTT`** ở mọi chế độ.',
                '**Bước 3 (Đếm $M$ đối tượng tham chiếu sau khi đã có tệp HTML):** Với Non-persistent tuần tự, mỗi đối tượng tốn `2 RTT` → cộng $2M\\,\\text{RTT}$. Với Non-persistent song song $P$ kết nối, chia thành $\\lceil M/P \\rceil$ đợt, mỗi đợt tốn `2 RTT`. Với Persistent không pipelining, TCP đã mở sẵn nên mỗi đối tượng chỉ tốn `1 RTT` → cộng $M\\,\\text{RTT}$. Với Persistent có pipelining, gửi dồn cả $M$ request cùng lúc nên chỉ tốn thêm đúng `1 RTT`!',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề hỏi thời gian tải trang web gồm 1 tệp HTML và $M$ ảnh nhỏ theo Non-persistent / Persistent HTTP.',
              method: 'Áp dụng nhanh: Non-persistent tuần tự $= 2(M+1)\\,\\text{RTT}$; Persistent không pipelining $= (M+2)\\,\\text{RTT}$; Persistent có pipelining $= 3\\,\\text{RTT}$.',
              note: 'Nếu đề có kích thước tệp $L$ và băng thông $R$, nhớ cộng thêm thời gian truyền $\\frac{L}{R}$ (đổi Byte $\\times 8$ sang bit!).',
            },
            {
              signal: 'Đề nhắc đến `If-Modified-Since` hoặc mã `304 Not Modified`.',
              method: 'Chọn ngay cơ chế **Conditional GET** của **Web Cache / Proxy Server** (kiểm tra object còn mới trên Origin Server mà không phải truyền lại phần body).',
            },
            {
              signal: 'Đề hỏi làm sao duy trì trạng thái đăng nhập / giỏ hàng trên HTTP hoặc hỏi về bảo mật Cookie.',
              method: 'HTTP gốc là **stateless**; **Cookie** gồm 4 thành phần (`Set-Cookie`, `Cookie`, file trên browser, back-end DB). Nguy cơ bảo mật: theo dõi quyền riêng tư, đánh cắp phiên (**Session Hijacking / XSS**) nếu thiếu HTTPS (`Secure`) / `HttpOnly`.',
            },
            {
              signal: 'Đề hỏi sự khác biệt giữa HTTP/1.1, HTTP/2 và HTTP/3.',
              method: 'HTTP/1.1 = Persistent TCP; HTTP/2 = chia **frame** truyền xen kẽ trên TCP giảm HOL blocking; HTTP/3 = chạy trên **QUIC/UDP** nhanh và bảo mật hơn.',
            },
            {
              signal: 'Đề hỏi máy chủ trung gian lưu cache hoặc không cần cấu hình trên trình duyệt client.',
              method: 'Máy chủ trung gian/cache = **Proxy Server**; không cần cấu hình thủ công trên client = **Transparent Proxy**; lọc gói theo rule bảo mật = **Firewall**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c2-ex5',
            title: 'Tính tổng số RTT tải trang Web: Non-Persistent vs Persistent HTTP',
            difficulty: 'medium',
            problem:
              'Một trang web gồm $1$ tệp HTML cơ sở và $8$ hình ảnh nhỏ tham chiếu cùng nằm trên một Web Server. Giả sử thời gian truyền tải tệp rất nhỏ (bỏ qua $\\frac{L}{R}$) và bỏ qua thời gian phân giải DNS. Tổng thời gian (tính theo $\\text{RTT}$) để tải toàn bộ trang web lần lượt theo chế độ **(1) Non-persistent HTTP tuần tự (không mở kết nối song song)** và **(2) Persistent HTTP không pipelining** là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: String.raw`$16\,\text{RTT}$ và $9\,\text{RTT}$`, isCorrect: false },
              { label: 'B', text: String.raw`$18\,\text{RTT}$ và $10\,\text{RTT}$`, isCorrect: true },
              { label: 'C', text: String.raw`$18\,\text{RTT}$ và $3\,\text{RTT}$`, isCorrect: false },
              { label: 'D', text: String.raw`$9\,\text{RTT}$ và $10\,\text{RTT}$`, isCorrect: false },
            ],
            thinkingSteps: [
              'Xác định tổng số đối tượng cần tải: $1$ tệp HTML gốc $+\\ 8$ ảnh $= 9$ đối tượng ($M = 8$).',
              'Với Non-persistent tuần tự: mỗi đối tượng đều tốn $2\\,\\text{RTT}$ ($1\\,\\text{RTT}$ mở TCP + $1\\,\\text{RTT}$ GET/Response).',
              'Với Persistent không pipelining: chỉ tốn $1\\,\\text{RTT}$ mở TCP ban đầu, sau đó mỗi trong $9$ đối tượng tốn $1\\,\\text{RTT}$ lần lượt.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng công thức đếm RTT',
                formula: String.raw`\begin{aligned}
T_{\text{non-pers, seq}} &= 2 \times (1 + 8) = 18\,\text{RTT} \\
T_{\text{pers, no-pipe}} &= 1\text{ (TCP)} + 1\text{ (HTML)} + 8\text{ (images)} = 10\,\text{RTT}
\end{aligned}`,
              },
              {
                type: 'text',
                content:
                  '**Kết luận:** Chọn **B** ($18\\,\\text{RTT}$ và $10\\,\\text{RTT}$). *(Lưu ý: $3\\,\\text{RTT}$ ở phương án C chỉ đúng nếu đề yêu cầu Persistent HTTP **có pipelining**.)*',
              },
            ],
            pitfalls: [
              'Quên cộng tệp HTML cơ sở nên chỉ tính cho $8$ ảnh ra $16\\,\\text{RTT}$ và $9\\,\\text{RTT}$ (bẫy phương án A!).',
              'Nhầm giữa Persistent không pipelining ($M + 2 = 10\\,\\text{RTT}$) với Persistent có pipelining ($3\\,\\text{RTT}$).',
            ],
          },
          {
            id: 'csc10008-c2-ex6',
            title: 'Tính cường độ lưu lượng và độ trễ trung bình khi triển khai Web Cache (Proxy)',
            difficulty: 'hard',
            problem: String.raw`Mạng nội bộ của một trường đại học gửi trung bình $a = 15\ \text{req/s}$ ra Internet, kích thước trung bình mỗi đối tượng là $L = 100{,}000\ \text{bit}$. Đường truyền truy cập (access link) có băng thông $R = 1.54\ \text{Mbps}$ ($1{,}540{,}000\ \text{bps}$) và độ trễ đi qua Internet tới Origin Server là $T_{\text{Internet}} = 2\ \text{s}$. Nếu lắp đặt một Web Cache cục bộ có tỷ lệ trúng cache $h = 0.4$ (giả sử trễ LAN và trễ access link sau khi lắp cache rất nhỏ, xấp xỉ $0$), thì cường độ sử dụng access link mới $\rho_{\text{cache}}$ và độ trễ trung bình $T_{\text{avg}}$ xấp xỉ bằng bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$\rho_{\text{cache}} \approx 0.974$ và $T_{\text{avg}} \approx 2.0\ \text{s}$`, isCorrect: false },
              { label: 'B', text: String.raw`$\rho_{\text{cache}} \approx 0.390$ và $T_{\text{avg}} \approx 0.8\ \text{s}$`, isCorrect: false },
              { label: 'C', text: String.raw`$\rho_{\text{cache}} \approx 0.584$ và $T_{\text{avg}} \approx 1.2\ \text{s}$`, isCorrect: true },
              { label: 'D', text: String.raw`$\rho_{\text{cache}} \approx 0.584$ và $T_{\text{avg}} \approx 2.0\ \text{s}$`, isCorrect: false },
            ],
            thinkingSteps: [
              'Tính cường độ tải gốc khi chưa có cache: $\\rho_{\\text{no-cache}} = \\frac{aL}{R}$.',
              'Khi tỷ lệ trúng cache là $h = 0.4$, tỷ lệ yêu cầu bị trượt cache (phải đi qua access link ra Internet) là $1 - h = 0.6$.',
              'Tính $\\rho_{\\text{cache}} = (1 - h)\\rho_{\\text{no-cache}}$ và $T_{\\text{avg}} = h \\cdot 0 + (1 - h) \\cdot T_{\\text{Internet}}$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính hệ số sử dụng access link và độ trễ trung bình',
                formula: String.raw`\begin{aligned}
\rho_{\text{no-cache}} &= \frac{15 \times 100000}{1540000} = \frac{1.5}{1.54} \approx 0.974 \\
\rho_{\text{cache}} &= (1 - 0.4) \times \frac{1.5}{1.54} = \frac{0.9}{1.54} \approx 0.584 \\
T_{\text{avg}} &\approx 0.4 \times 0 + 0.6 \times 2 = 1.2\ \text{s}
\end{aligned}`,
              },
              {
                type: 'text',
                content:
                  '**Kết luận:** Chọn **C** ($\\rho_{\\text{cache}} \\approx 0.584$, $T_{\\text{avg}} \\approx 1.2\\ \\text{s}$). Trước khi có cache, $\\rho \\approx 0.974$ khiến hàng đợi trên access link nghẽn nặng; sau khi lắp cache, tải giảm mạnh xuống $58.4\\%$ và độ trễ trung bình giảm còn $1.2\\ \\text{s}$.',
              },
            ],
            pitfalls: [
              'Lấy nhầm $h = 0.4$ thay vì $(1 - h) = 0.6$ làm tỷ lệ đi ra Internet (dẫn đến đáp án sai B: $0.390$ và $0.8\\ \\text{s}$!).',
              'Quên tính trung bình có trọng số theo $h$ và $(1 - h)$ nên vẫn giữ nguyên $T_{\\text{avg}} = 2.0\\ \\text{s}$ (bẫy phương án D).',
            ],
          },
          {
            id: 'csc10008-c2-ex7',
            title: 'Trắc nghiệm: Phương thức HTTP GET và cơ chế Conditional GET',
            difficulty: 'basic',
            problem:
              'Phát biểu nào sau đây **ĐÚNG** khi nói về phương thức `HTTP GET` và cơ chế `Conditional GET`?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Trong `Conditional GET`, Proxy gửi kèm header `If-Modified-Since:`; nếu tài nguyên chưa thay đổi, Origin Server trả về `304 Not Modified` kèm phần body rỗng.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Phương thức `GET` luôn đặt dữ liệu biểu mẫu (form input) trong phần Entity Body thay vì trên URL.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Nếu đối tượng không thay đổi trong `Conditional GET`, Origin Server trả về `404 Not Found` để báo Cache dùng bản cũ.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Phương thức `HEAD` giống `GET` nhưng chỉ trả về phần Entity Body mà lược bỏ toàn bộ Header.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra từng mệnh đề: `GET` gửi tham số trên URL (còn `POST` gửi trong Entity Body); `HEAD` chỉ trả Header (không trả Body).',
              'Kiểm tra cơ chế `Conditional GET`: header `If-Modified-Since:` → phản hồi `304 Not Modified` với body rỗng khi object còn mới.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án A:** Chính xác theo cơ chế Conditional GET của HTTP Cache. Phương án B đảo ngược `GET` và `POST`; phương án C nhầm `304` với `404`; phương án D đảo ngược định nghĩa `HEAD`.',
              },
            ],
            pitfalls: [
              'Nhầm lẫn `304 Not Modified` (dữ liệu cache còn mới) với `301 Moved Permanently` (chuyển hướng URL) hoặc `404 Not Found`.',
            ],
          },
          {
            id: 'csc10008-c2-ex8',
            title: 'Trắc nghiệm: Cookies và Vấn đề An toàn mạng trên HTTP',
            difficulty: 'medium',
            problem:
              'Vì HTTP là giao thức stateless, các ứng dụng Web thường dùng **Cookies** để duy trì trạng thái người dùng. Phát biểu nào sau đây **ĐÚNG** về cấu tạo và khía cạnh an toàn mạng của Cookie?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Cookie chỉ gồm 1 dòng header duy nhất do Client tự tạo mà không cần tương tác với Server hay lưu tệp trên máy người dùng.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Cookie tự động mã hóa toàn bộ lưu lượng HTTP tương đương giao thức TLS/SSL nên hoàn toàn miễn nhiễm với nghe lén.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Cookie hoạt động dựa trên 4 thành phần (`Set-Cookie`, `Cookie`, tệp cookie trên trình duyệt, CSDL back-end); nếu cookie phiên bị lộ qua HTTP không mã hóa hoặc lỗ hổng XSS, kẻ tấn công có thể chiếm đoạt phiên (Session Hijacking) và theo dõi quyền riêng tư.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Cookie biến bản thân giao thức HTTP ở tầng vận chuyển thành giao thức stateful hoàn toàn thay thế TCP.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Nhớ đúng 4 thành phần của Cookie: `Set-Cookie` (response), `Cookie` (request), cookie file (browser), back-end DB (server).',
              'Đánh giá khía cạnh an toàn mạng: Cookie KHÔNG mã hóa đường truyền; nó là mục tiêu của Session Hijacking / XSS / Privacy tracking nếu không bảo vệ bằng HTTPS (`Secure`) và `HttpOnly`.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án C:** Trình bày đúng đủ 4 thành phần của Cookie và rủi ro an toàn mạng đặc trưng (theo dõi quyền riêng tư và chiếm quyền phiên nếu lộ Session Cookie).',
              },
            ],
            pitfalls: [
              'Lầm tưởng Cookie là cơ chế mã hóa bảo mật (thực tế Cookie chỉ mang mã định danh trạng thái, dễ bị đánh cắp nếu gửi qua HTTP thường).',
            ],
          },
          {
            id: 'csc10008-c2-ex9',
            title: 'Trắc nghiệm: Phân biệt Firewall, Proxy Server và Transparent Proxy',
            difficulty: 'basic',
            problem:
              'Một tổ chức muốn triển khai thiết bị/máy chủ trung gian để **lưu cache nội dung Web nhằm giảm băng thông ra Internet**, che giấu địa chỉ IP thực của máy trạm, đồng thời **người dùng không cần tự cấu hình địa chỉ Proxy trên trình duyệt**. Giải pháp phù hợp nhất là gì?',
            mcqOptions: [
              { label: 'A', text: 'Packet-Filtering Firewall thuần túy ở tầng 3/4.', isCorrect: false },
              { label: 'B', text: 'Switch tầng 2 cấu hình VLAN.', isCorrect: false },
              { label: 'C', text: 'NAT tĩnh (Static NAT) trên Router.', isCorrect: false },
              { label: 'D', text: 'Transparent Proxy Server.', isCorrect: true },
            ],
            thinkingSteps: [
              'Bắt 2 từ khóa quyết định trong đề: **(1) trung gian + lưu cache Web + che giấu IP** → Proxy Server; **(2) người dùng không cần cấu hình trên trình duyệt** → Transparent Proxy.',
              'Loại Firewall (chức năng chính là lọc/chặn lưu lượng theo quy tắc bảo mật, không làm Web Cache) và NAT (chỉ dịch địa chỉ IP).',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án D (`Transparent Proxy Server`):** Đáp ứng đủ cả 3 yêu cầu: làm trung gian chuyển tiếp & lưu Web Cache, ẩn IP Client với Server đích, và tự động chặn/chuyển hướng lưu lượng ở tầng mạng mà không cần cấu hình thủ công trên trình duyệt client.',
              },
            ],
            pitfalls: [
              'Nhầm lẫn vai trò lọc bảo mật của **Firewall** với vai trò trung gian/cache của **Proxy**, hoặc nhầm **NAT** có khả năng lưu Web Cache.',
            ],
          },
        ],
        quickChecklist: [
          '[Trọng tâm KTHP] So sánh sắc nét **HTTP/1.1** (Persistent TCP), **HTTP/2** (chia frame truyền xen kẽ trên TCP, giảm HOL tầng ứng dụng), **HTTP/3** (**QUIC/UDP `443`**, tích hợp TLS, hết HOL tầng giao vận) và **HTTPS** (**HTTP + TLS/SSL**, port **`443`**).',
          '[Trọng tâm KTHP] Phân biệt **Stateful vs Stateless**: vì sao HTTP chọn stateless (`MMT.pdf` tr. 13), 4 thành phần của **Cookie**, vai trò **Cookie / Session / Token**, và rủi ro **An toàn mạng** (tracking, Session Hijacking, XSS; cờ bảo vệ `Secure`, `HttpOnly`, `SameSite`).',
          '[Trọng tâm KTHP] Nắm vững **Web Cache** & **Conditional GET (`If-Modified-Since` → `304 Not Modified`)**, cùng công thức tính $\\rho_{\\text{cache}}$ và $T_{\\text{avg}}$.',
          '[Trọng tâm KTHP] Phân biệt dứt khoát **Firewall L3/L4 (Packet-filter)** vs **Application Firewall (L7)** vs **Forward Proxy** vs **Reverse Proxy** vs **Transparent Proxy** vs **Web Cache** vs **NAT**.',
          'Tính thành thạo tổng số RTT cho 1 tệp HTML + $M$ object (Non-persistent vs Persistent HTTP) và thuộc ý nghĩa HTTP Methods (`GET, POST, HEAD, PUT, PATCH, DELETE, OPTIONS`) & Status Codes (`200, 301, 304, 400, 401, 403, 404, 500, 505`).',
        ],
        flashcards: [
          {
            id: 'csc10008-c2-fc8',
            question: 'HTTP mặc định dùng giao thức giao vận nào, port mấy, và vì sao gọi HTTP là "stateless"?',
            answer:
              'HTTP truyền thống dùng **TCP port `80`** (HTTPS port **`443`**). Gọi là **stateless** vì Server **không** lưu thông tin về các request trước đó của Client; mỗi request được xử lý độc lập.',
            tag: 'HTTP',
          },
          {
            id: 'csc10008-c2-fc9',
            question: 'Non-persistent HTTP tốn bao nhiêu RTT cho mỗi đối tượng? Persistent HTTP (HTTP/1.1) cải thiện thế nào?',
            answer:
              'Non-persistent HTTP tốn **`2 RTT + thời gian truyền tệp`** cho mỗi đối tượng (1 RTT mở TCP + 1 RTT gửi request/nhận response). Persistent HTTP giữ nguyên 1 kết nối TCP mở nên các đối tượng tiếp theo chỉ tốn khoảng **`1 RTT`** (hoặc gộp 1 RTT nếu pipelining).',
            tag: 'HTTP RTT',
          },
          {
            id: 'csc10008-c2-fc10',
            question: 'Sự khác biệt cốt lõi giữa phương thức `GET`, `POST`, `HEAD` và `PUT` trong HTTP là gì?',
            answer:
              '**`GET`**: lấy tài nguyên, truyền tham số trên URL; **`POST`**: gửi dữ liệu trong Entity Body; **`HEAD`**: chỉ lấy Header (không có Body); **`PUT`**: tải lên/tạo mới hoặc thay thế toàn bộ tài nguyên tại URI.',
            tag: 'HTTP Methods',
          },
          {
            id: 'csc10008-c2-fc11',
            question: 'Ý nghĩa của 6 mã trạng thái HTTP kinh điển: `200`, `301`, `304`, `400`, `404`, `505`?',
            answer:
              '`200`: OK · `301`: Moved Permanently · `304`: Not Modified · `400`: Bad Request · `404`: Not Found · `505`: HTTP Version Not Supported.',
            tag: 'Status Codes',
          },
          {
            id: 'csc10008-c2-fc12',
            question: 'Nêu 4 thành phần của Cookie và 1 nguy cơ an toàn mạng lớn nhất liên quan đến Cookie.',
            answer:
              '4 thành phần: (1) Header `Set-Cookie` trong Response, (2) Header `Cookie` trong Request, (3) Tệp cookie trên máy client do trình duyệt quản lý, (4) CSDL back-end tại website. Nguy cơ: theo dõi người dùng (**tracking**) và đánh cắp phiên đăng nhập (**Session Hijacking**) nếu không bảo vệ bằng HTTPS/`Secure`/`HttpOnly`.',
            tag: 'Cookies',
          },
          {
            id: 'csc10008-c2-fc13',
            question: 'Conditional GET dùng header nào và nhận mã trạng thái gì nếu đối tượng chưa thay đổi?',
            answer:
              'Proxy/Cache gửi `GET` kèm header **`If-Modified-Since:`**. Nếu đối tượng chưa thay đổi, Origin Server trả **`304 Not Modified`** với phần Entity Body rỗng.',
            tag: 'Web Cache',
          },
          {
            id: 'csc10008-c2-fc14',
            question: 'Điểm cải tiến chính của HTTP/2 và HTTP/3 so với HTTP/1.1 là gì?',
            answer:
              '**HTTP/2** chia đối tượng thành các **frame** truyền xen kẽ trên TCP giúp giảm tắc nghẽn đầu hàng (**HOL blocking**). **HTTP/3** chạy trên **QUIC/UDP**, tích hợp bảo mật TLS và khắc phục HOL blocking ở tầng giao vận.',
            tag: 'HTTP Versions',
          },
          {
            id: 'csc10008-c2-fc15',
            question: 'Phân biệt ngắn gọn: Firewall (L3/L4 vs L7) vs Forward Proxy vs Reverse Proxy vs Transparent Proxy vs NAT.',
            answer:
              '**Packet-filter Firewall (L3/L4):** lọc gói theo IP/Port/TCP flags; **Application Firewall (L7):** lọc sâu nội dung ứng dụng (HTTP/WAF). **Forward Proxy:** đứng phía Client, ẩn IP Client & kiểm soát truy cập ra ngoài; **Reverse Proxy:** đứng trước cụm Server, ẩn IP Server thật & cân bằng tải; **Transparent Proxy:** tự chuyển hướng không cần cấu hình trên trình duyệt; **NAT (L3/L4):** dịch Private IP ↔ Public IP, không lưu cache.',
            tag: 'Firewall & Proxy [KTHP]',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: Truyền tệp (FTP) & Hệ thống Thư điện tử (SMTP, POP3, IMAP)
      // =========================================================================
      {
        id: 'CSC10008-c2-t3',
        title: 'Truyền tệp (FTP) & Hệ thống Thư điện tử (SMTP, POP3, IMAP, Webmail)',
        summary:
          'Cơ chế 2 kết nối ngoài băng (out-of-band) của FTP, kiến trúc 3 thành phần của hệ thống E-mail, quy trình đẩy thư 3 pha của SMTP (7-bit ASCII), so sánh SMTP vs HTTP và đối chiếu chi tiết POP3 vs IMAP vs HTTP Webmail.',
        keywords: [
          'ftp',
          'out-of-band',
          'port 20',
          'port 21',
          'email',
          'user agent',
          'mail server',
          'mailbox',
          'message queue',
          'smtp',
          'port 25',
          'push protocol',
          '7-bit ascii',
          'pop3',
          'port 110',
          'imap',
          'port 143',
          'webmail',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. [Trọng tâm KTHP] Giao thức Truyền tệp FTP (Control 21 / Data 20 · Out-of-band · Stateful)',
            items: [
              '**Chức năng & Tầng giao vận:** FTP (*File Transfer Protocol*) thuộc tầng Ứng dụng, dùng mô hình **Client–Server** trên nền **TCP** (vì truyền tệp không chấp nhận mất dữ liệu) để tải lên/tải xuống tệp giữa máy khách và máy chủ từ xa.',
              '**Cơ chế Out-of-band (2 kết nối TCP tách biệt):** Khác với HTTP (*in-band* — gửi lệnh điều khiển và dữ liệu chung trên 1 kết nối TCP), FTP tách riêng 2 kết nối TCP độc lập:\n  • **Control Connection (`TCP port 21`):** luôn giữ mở suốt phiên để truyền thông tin xác thực và lệnh điều khiển (`USER`, `PASS`, `LIST`, `RETR`, `STOR`).\n  • **Data Connection (`TCP port 20` trong Active FTP truyền thống; Passive FTP mở cổng > 1023 trên Server):** được mở mới riêng cho từng tệp/danh sách cần truyền rồi đóng ngay sau khi truyền xong.',
              '**Trạng thái (Stateful):** Khác với HTTP (*stateless*), FTP Server **duy trì trạng thái (stateful)** của từng phiên người dùng (thư mục làm việc hiện tại, thông tin xác thực đã đăng nhập) — điều này làm giới hạn số phiên đồng thời mà server quản lý được.',
            ],
          },
          {
            type: 'bullets',
            title: '2. Ba Thành phần Chính của Hệ thống Thư điện tử (Electronic Mail)',
            items: [
              '**User Agent (Mail Reader):** Ứng dụng phía người dùng để soạn thảo, chỉnh sửa, gửi và đọc thư (VD: Outlook, Thunderbird, Apple Mail, giao diện Gmail).',
              '**Mail Server:** Trung tâm vận hành hệ thống thư (luôn bật 24/7), mỗi Mail Server chứa **Mailbox** (hộp thư lưu trữ các thư đến của từng người dùng) và **Message Queue** (hàng đợi lưu các thư đang chờ gửi đi; nếu server đích không liên lạc được sẽ thử lại định kỳ).',
              '**SMTP (Simple Mail Transfer Protocol — RFC 5321):** Giao thức cốt lõi dùng để **gửi/chuyển tiếp** email trên nền **TCP port `25`** (cổng submission hiện đại từ client thường dùng `587` hoặc `465`). Mail Server gửi đóng vai trò **SMTP Client**, còn Mail Server nhận đóng vai trò **SMTP Server**.',
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự: Hành trình E-mail đầy đủ — Gửi bằng SMTP, Nhận bằng POP3 / IMAP / HTTP',
            mermaid: `sequenceDiagram
    autonumber
    participant Alice as User Agent (Alice)
    participant MS_A as Mail Server Alice
    participant MS_B as Mail Server Bob
    participant Bob as User Agent (Bob)
    Alice->>MS_A: Gửi thư qua SMTP (TCP 25/587) hoặc HTTP Webmail
    Note over MS_A: Đưa thư vào Message Queue
    MS_A->>MS_B: Mở TCP port 25 -> Đẩy thư bằng SMTP (Push)
    Note over MS_B: Lưu thư vào Mailbox của Bob
    Bob->>MS_B: Kéo/đồng bộ thư bằng POP3 (110), IMAP (143) hoặc HTTP Webmail
    MS_B-->>Bob: Trả nội dung / danh sách thư về cho Bob`,
          },
          {
            type: 'bullets',
            title: '3. Cơ chế Hoạt động của Giao thức SMTP (TCP port 25)',
            items: [
              '**3 giai đoạn (phases) gửi thư:** (1) **Handshaking** (chào hỏi `HELO`), (2) **Transfer of messages** (`MAIL FROM:`, `RCPT TO:`, `DATA`, nội dung thư, kết thúc bằng dòng dấu chấm), (3) **Closure** (`QUIT` để đóng kết nối TCP).',
              '**Quy định định dạng 7-bit ASCII:** Lệnh (Command) ở dạng văn bản ASCII, phản hồi (Response) gồm mã trạng thái 3 chữ số và cụm từ mô tả (`220`, `250`, `354`, `221`...). Toàn bộ thông điệp truyền qua SMTP gốc bắt buộc mã hóa ở dạng **7-bit ASCII** (tệp đính kèm nhị phân/tiếng Việt phải chuyển sang ASCII qua chuẩn MIME/Base64).',
              '**Dấu hiệu kết thúc bản tin:** SMTP sử dụng kết nối TCP persistent nên dùng chuỗi **`CRLF.CRLF`** (một dòng chỉ chứa duy nhất dấu chấm `.`) để báo kết thúc phần thân của một bức thư.',
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: 'Ví dụ phiên trao đổi lệnh SMTP chuẩn (Handshaking → Transfer → Closure)',
            code: `S: 220 hamburger.edu                      <-- Server sẵn sàng (TCP port 25 đã mở)
C: HELO crepes.fr                         <-- Pha 1: Handshaking
S: 250 Hello crepes.fr, pleased to meet you
C: MAIL FROM: <alice@crepes.fr>           <-- Pha 2: Transfer
S: 250 alice@crepes.fr... Sender ok
C: RCPT TO: <bob@hamburger.edu>
S: 250 bob@hamburger.edu... Recipient ok
C: DATA
S: 354 Enter mail, end with "." on a line by itself
C: Do you like ketchup?
C: How about pickles?
C: .                                      <-- Kết thúc thư bằng CRLF.CRLF
S: 250 Message accepted for delivery
C: QUIT                                   <-- Pha 3: Closure
S: 221 hamburger.edu closing connection`,
          },
          {
            type: 'table',
            title: '4. Đối chiếu trực diện HTTP vs SMTP (Cặp so sánh rất hay ra trắc nghiệm)',
            headers: ['Tiêu chí', 'HTTP (Web)', 'SMTP (E-mail)'],
            rows: [
              ['Bản chất truyền tải', '**Pull protocol** (Client chủ động kéo tài nguyên từ Server).', '**Push protocol** (Bên gửi chủ động đẩy thư sang Server nhận).'],
              ['Cổng mặc định & Giao vận', 'TCP port `80` (HTTPS `443`).', 'TCP port `25` (submission `587`/`465`).'],
              ['Mã hóa nội dung', 'Header là ASCII, nhưng Entity Body có thể truyền trực tiếp dữ liệu nhị phân.', 'Cả Header và Body đều yêu cầu mã hóa **7-bit ASCII**.'],
              ['Đóng gói nhiều đối tượng', 'Mỗi đối tượng (ảnh, HTML...) được gửi trong **1 bản tin HTTP Response riêng**.', 'Nhiều đối tượng (văn bản, ảnh đính kèm) được đóng gói chung trong **1 thông điệp nhiều phần (multipart message)**.'],
              ['Kết nối TCP', 'Non-persistent (HTTP/1.0) hoặc Persistent (HTTP/1.1+).', 'Sử dụng kết nối **Persistent** (có thể đẩy nhiều thư liên tiếp rồi mới `QUIT`).'],
            ],
          },
          {
            type: 'table',
            title: '5. [Trọng tâm KTHP] Bảng So sánh Toàn diện: SMTP (Push, 25/587) vs POP3 (Pull tải về, 110) vs IMAP (Đồng bộ Server, 143) & Webmail',
            headers: ['Tiêu chí', 'SMTP (Gửi / Chuyển tiếp)', 'POP3 (Tải thư về máy)', 'IMAP (Đồng bộ trên Server)', 'Webmail (HTTP/HTTPS)'],
            rows: [
              ['**Vai trò & Chiều truyền**', '**Gửi & chuyển tiếp thư** — **Push protocol** (đẩy từ Client → Mail Server gửi và giữa các Mail Server).', '**Nhận / tải thư** — **Pull protocol** (tải thư từ Mailbox trên Mail Server về máy Client).', '**Nhận / quản lý thư** — **Pull & đồng bộ 2 chiều** trực tiếp trên Mail Server.', 'Gửi & đọc thư qua trình duyệt *(giữa 2 Mail Server vẫn dùng **SMTP**!)*'],
              ['**Giao vận & Port mặc định**', '**TCP `25`** (client submission: **`587`/`465`**)', '**TCP `110`**', '**TCP `143`**', '**TCP `80` / `443`**'],
              ['**Cách tải & Lưu trữ thư (`MMT.pdf` tr. 15)**', 'Đẩy thông điệp dạng **7-bit ASCII** (kết thúc bằng `CRLF.CRLF`) vào **Mailbox** của Server đích.', 'Tải **toàn bộ thư về máy cục bộ**. 2 chế độ: **Download-and-delete** (xóa khỏi Server sau khi tải — mặc định truyền thống) và **Download-and-keep**.', 'Chỉ tải **danh sách/tiêu đề trước**, chọn thư nào mới tải nội dung; **giữ lại toàn bộ thư và cây thư mục trên Mail Server**.', 'Người dùng xem/soạn thư trên trình duyệt; thư lưu trên Mail Server.'],
              ['**Trạng thái giữa các phiên**', 'Kết nối TCP persistent qua 3 pha: `HELO` → `MAIL FROM/RCPT TO/DATA` → `QUIT`.', '**Stateless across sessions** (không duy trì cấu trúc thư mục trên Server).', '**Stateful across sessions** (duy trì trạng thái đã đọc, gắn cờ, thư mục trên Server).', 'Quản lý qua phiên Web (Cookie/Session).'],
              ['**Đồng bộ nhiều thiết bị**', 'Không áp dụng (giao thức chuyển thư).', '**Không đồng bộ** (thư đã tải về máy A sẽ không đồng bộ trạng thái sang máy B).', '**Đồng bộ tốt trên nhiều thiết bị** (laptop, điện thoại, máy tính bảng).', '**Đồng bộ tốt** trên mọi thiết bị có trình duyệt.'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao Bob KHÔNG dùng SMTP để đọc thư từ Mail Server của mình?',
              content:
                '[Gợi ý tư duy] Vì **SMTP là giao thức đẩy (Push)** — bên gửi chỉ đẩy thư tới một máy chủ luôn bật sẵn sàng lắng nghe cổng 25. Máy tính cá nhân hay điện thoại của Bob thường xuyên tắt nguồn hoặc đổi mạng Wi-Fi, nên thư phải đỗ tạm ở **Mailbox trên Mail Server** luôn hoạt động 24/7. Khi Bob mở máy, Bob cần một giao thức **kéo (Pull)** — cụ thể là **POP3, IMAP hoặc HTTP Webmail** — để lấy thư ra đọc.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Bẫy kinh điển "Mail vs SMTP": Kiểm tra đủ 3 chặng!',
              content:
                '[Gợi ý tư duy] Khi gặp câu hỏi về giao thức trên đường đi của email, luôn tách làm **3 chặng**:\n- **Chặng 1 (User Agent người gửi → Mail Server người gửi):** Dùng **SMTP** (nếu dùng Outlook/Thunderbird) hoặc **HTTP** (nếu dùng Webmail).\n- **Chặng 2 (Mail Server người gửi → Mail Server người nhận):** **LUÔN LUÔN là SMTP** (kể cả khi cả hai người đều dùng Webmail!).\n- **Chặng 3 (Mail Server người nhận → User Agent người nhận):** Dùng **POP3 / IMAP / HTTP** — **tuyệt đối KHÔNG phải SMTP**.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt FTP Out-of-band (21/20) với HTTP In-band (80)',
              content:
                '[Gợi ý tư duy] FTP dùng **2 đường ống riêng** (*out-of-band*): ống **21** giống như điện thoại bộ đàm để ra lệnh ("đăng nhập", "chuyển thư mục", "gửi file X"), còn ống **20** giống như băng chuyền vận chuyển hàng (dữ liệu file). Mẹo nhớ số port: **21 là Control** (lớn hơn, mở trước và giữ suốt phiên), **20 là Data** (nhỏ hơn, mở khi truyền file rồi đóng).',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Lý do SMTP phải dùng chuỗi `CRLF.CRLF` và mã hóa 7-bit ASCII',
              items: [
                'Vì SMTP giữ kết nối TCP persistent để đẩy nhiều thư liên tiếp, Server cần một ký hiệu phân tách rõ ràng giữa phần nội dung thư và lệnh kế tiếp — đó là dòng chỉ gồm một dấu chấm đơn độc **`CRLF.CRLF`**.',
                'SMTP ra đời từ đầu thập niên 1980 khi nhiều hệ thống đầu cuối chỉ xử lý được văn bản 7-bit ASCII; do đó mọi dữ liệu nhị phân (hình ảnh, PDF) phải được mã hóa sang ký tự ASCII (như Base64 trong MIME) trước khi gửi và giải mã lại ở đầu nhận.',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề hỏi giao thức dùng để **gửi/chuyển tiếp** email vs **nhận/tải/đồng bộ** email.',
              method: 'Gửi & chuyển tiếp giữa Mail Server = **SMTP (TCP 25)**; Tải về máy (thường xóa trên server, không đồng bộ) = **POP3 (TCP 110)**; Quản lý & đồng bộ nhiều thiết bị trên server = **IMAP (TCP 143)**.',
            },
            {
              signal: 'Đề hỏi điểm khác biệt cơ bản giữa **HTTP** và **SMTP**.',
              method: 'Bắt ngay cặp đối lập: **HTTP = Pull** (1 object/response, body nhị phân tự do) vs **SMTP = Push** (nhiều object trong 1 multipart message, bắt buộc 7-bit ASCII).',
            },
            {
              signal: 'Đề hỏi giao thức nào dùng **out-of-band** / **2 kết nối TCP** / **port 20 và 21**.',
              method: 'Chọn ngay **FTP** (`21` = Control Connection giữ suốt phiên, `20` = Data Connection trong Active FTP; FTP là **stateful**).',
            },
            {
              signal: 'Đề hỏi hai người dùng đều xài **Webmail** (VD: Gmail gửi Yahoo Mail) thì dùng giao thức gì trên từng chặng.',
              method: 'Chặng 1 = **HTTP/HTTPS**; Chặng 2 (giữa 2 Mail Server) = **SMTP**; Chặng 3 = **HTTP/HTTPS**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c2-ex10',
            title: 'Trắc nghiệm (Trọng tâm Mail vs SMTP): Chuỗi giao thức trên 3 chặng gửi – nhận Email',
            difficulty: 'basic',
            problem:
              'Alice soạn email trên trình duyệt **Webmail** gửi cho Bob. Bob sử dụng ứng dụng **Mail Reader** trên cả laptop và điện thoại để **đồng bộ thư trực tiếp trên Mail Server**. Chuỗi giao thức tầng Ứng dụng được sử dụng lần lượt trên 3 chặng: *(1) Alice → Mail Server của Alice*, *(2) Mail Server của Alice → Mail Server của Bob*, và *(3) Mail Server của Bob → thiết bị của Bob* là gì?',
            mcqOptions: [
              { label: 'A', text: 'HTTP → SMTP → SMTP', isCorrect: false },
              { label: 'B', text: 'HTTP → SMTP → IMAP', isCorrect: true },
              { label: 'C', text: 'SMTP → HTTP → POP3', isCorrect: false },
              { label: 'D', text: 'HTTP → POP3 → IMAP', isCorrect: false },
            ],
            thinkingSteps: [
              'Chặng 1: Alice dùng trình duyệt Webmail nên giao tiếp với Mail Server của mình bằng **HTTP/HTTPS**.',
              'Chặng 2: Truyền thư giữa 2 Mail Server **luôn dùng SMTP** (TCP port 25).',
              'Chặng 3: Bob dùng Mail Reader và cần **đồng bộ trên nhiều thiết bị** (giữ thư trên server) → **IMAP** (TCP port 143), không dùng SMTP và không dùng POP3 download-and-delete.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án B (`HTTP → SMTP → IMAP`):** Chặng 1 dùng HTTP (Webmail), chặng 2 giữa hai Mail Server luôn dùng SMTP, chặng 3 đồng bộ nhiều thiết bị dùng IMAP. Loại A vì SMTP không dùng để nhận thư về User Agent; loại C và D vì sai giao thức ở chặng 2.',
              },
            ],
            pitfalls: [
              'Bẫy cực phổ biến: tưởng chặng 3 cũng dùng SMTP (phương án A) hoặc tưởng dùng Webmail thì chặng 2 cũng dùng HTTP!',
            ],
          },
          {
            id: 'csc10008-c2-ex11',
            title: 'Trắc nghiệm: So sánh đặc điểm kỹ thuật giữa SMTP và HTTP',
            difficulty: 'medium',
            problem:
              'Phát biểu nào sau đây mô tả **ĐÚNG** sự khác biệt giữa giao thức **SMTP** và giao thức **HTTP**?',
            mcqOptions: [
              {
                label: 'A',
                text: 'HTTP là giao thức Push (đẩy), còn SMTP là giao thức Pull (kéo).',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'SMTP chạy trên giao thức UDP port 25 để tăng tốc gửi thư, còn HTTP chạy trên TCP port 80.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'HTTP đóng gói toàn bộ HTML và ảnh của một trang web vào chung một bản tin multipart duy nhất, còn SMTP gửi mỗi tệp đính kèm trong một kết nối riêng.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'SMTP yêu cầu phần thân thông điệp phải ở dạng 7-bit ASCII và dùng `CRLF.CRLF` để kết thúc bức thư; còn HTTP không áp đặt giới hạn 7-bit ASCII cho Entity Body.',
                isCorrect: true,
              },
            ],
            thinkingSteps: [
              'Kiểm tra từng cặp đối lập: SMTP = Push, TCP port 25, 7-bit ASCII, `CRLF.CRLF`, đóng gói multipart; HTTP = Pull, TCP port 80, body nhị phân tự do, mỗi object 1 response.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án D:** Mô tả chính xác quy tắc 7-bit ASCII và dấu hiệu kết thúc `CRLF.CRLF` của SMTP so với HTTP. Phương án A đảo ngược Push/Pull; B sai vì SMTP dùng **TCP** port 25 (email không chấp nhận mất dữ liệu); C đảo ngược cơ chế đóng gói đối tượng.',
              },
            ],
            pitfalls: [
              'Nhầm lẫn chiều **Push/Pull** giữa SMTP và HTTP — nhớ câu thần chú: **"SMTP = Send/Push, HTTP = Pull"**.',
            ],
          },
          {
            id: 'csc10008-c2-ex12',
            title: 'Trắc nghiệm: Phân biệt POP3 và IMAP trong quản lý hộp thư',
            difficulty: 'basic',
            problem:
              'So với giao thức **POP3 (`port 110`)**, ưu điểm nổi bật của giao thức **IMAP (`port 143`)** là gì?',
            mcqOptions: [
              {
                label: 'A',
                text: 'IMAP chạy trên UDP nên không cần bắt tay 3 bước và tải thư nhanh hơn POP3.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'IMAP lưu trữ thư và cây thư mục trên Mail Server, cho phép tải danh sách/tiêu đề trước và đồng bộ trạng thái trên nhiều thiết bị.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'IMAP tự động xóa thư trên Mail Server ngay khi tải về để giải phóng bộ nhớ cho người dùng.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'IMAP được dùng thay thế SMTP để truyền thư trực tiếp giữa các Mail Server của hai miền khác nhau.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Đối chiếu bảng so sánh POP vs IMAP trong `MMT.pdf` p.15: POP tải toàn bộ thư về máy (mặc định xóa trên server, không đồng bộ nhiều thiết bị); IMAP chỉ tải danh sách trước, giữ thư trên server, đồng bộ nhiều thiết bị.',
              'Cả POP3 lẫn IMAP đều chạy trên **TCP** và đều là giao thức **nhận/truy cập thư**, không thay thế SMTP.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án B:** IMAP là giao thức truy cập thư có trạng thái (*stateful across sessions*), giữ thư và thư mục trên Mail Server nên đồng bộ dễ dàng giữa nhiều thiết bị.',
              },
            ],
            pitfalls: [
              'Đảo lộn cổng `110` (POP3) và `143` (IMAP) hoặc nhầm chế độ xóa thư trên server (đặc trưng của POP3 download-and-delete) sang IMAP.',
            ],
          },
          {
            id: 'csc10008-c2-ex13',
            title: 'Trắc nghiệm: Cơ chế hoạt động của giao thức FTP (Port 21 & Port 20)',
            difficulty: 'medium',
            problem:
              'Điều nào sau đây mô tả **CHÍNH XÁC** cách hoạt động của giao thức **FTP** truyền thống (Active FTP)?',
            mcqOptions: [
              {
                label: 'A',
                text: 'FTP chỉ sử dụng duy nhất một kết nối TCP ở port 21 để truyền cả lệnh điều khiển lẫn dữ liệu tệp (in-band).',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'FTP là giao thức phi trạng thái (stateless) giống HTTP nên Server không ghi nhớ thư mục hiện tại của Client.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'FTP sử dụng 2 kết nối TCP tách biệt (out-of-band): Control Connection (port 21) giữ suốt phiên và Data Connection (port 20) mở riêng để truyền dữ liệu; FTP Server có lưu trạng thái (stateful).',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'FTP sử dụng TCP port 21 cho kết nối điều khiển và UDP port 20 cho kết nối truyền dữ liệu tệp.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra 4 thuộc tính của FTP: (1) tầng giao vận = cả hai kết nối đều là **TCP**; (2) **out-of-band** (2 kết nối riêng: `21` Control, `20` Data); (3) **stateful** (nhớ thư mục hiện hành và xác thực).',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án C:** FTP hoạt động theo cơ chế **out-of-band** với 2 kết nối **TCP** riêng biệt (`21` Control và `20` Data trong Active mode) và là giao thức **stateful**.',
              },
            ],
            pitfalls: [
              'Nhầm port `20` là Control còn `21` là Data, hoặc tưởng Data Connection dùng UDP (thực tế truyền file không được phép mất dữ liệu nên bắt buộc dùng **TCP**!).',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ rõ FTP dùng 2 kết nối TCP tách biệt (out-of-band): Control (`port 21`) và Data (`port 20`), và FTP là giao thức stateful.',
          'Thuộc 3 thành phần của hệ thống E-mail: User Agent, Mail Server (Mailbox + Message Queue), và SMTP.',
          'Phân biệt SMTP (`TCP 25`, Push, 7-bit ASCII, `CRLF.CRLF`, 3 pha `HELO → MAIL FROM/RCPT TO/DATA → QUIT`) với HTTP (`TCP 80`, Pull).',
          'Không bao giờ nhầm chặng nhận thư: gửi giữa Mail Server dùng SMTP, còn kéo thư về User Agent dùng POP3 (`110`), IMAP (`143`) hoặc HTTP Webmail.',
          'Phân biệt POP3 (tải về cục bộ, download-and-delete/keep, stateless across sessions) với IMAP (giữ thư & thư mục trên server, đồng bộ nhiều thiết bị, stateful).',
        ],
        flashcards: [
          {
            id: 'csc10008-c2-fc16',
            question: 'Tại sao nói FTP gửi thông tin điều khiển theo kiểu "out-of-band"? Port nào cho Control và port nào cho Data?',
            answer:
              'Vì FTP tách riêng **2 kết nối TCP độc lập**: **Control Connection** trên **TCP port `21`** (giữ mở suốt phiên để gửi lệnh/trạng thái) và **Data Connection** trên **TCP port `20`** (Active mode, mở riêng cho mỗi tệp cần truyền).',
            tag: 'FTP',
          },
          {
            id: 'csc10008-c2-fc17',
            question: 'FTP là giao thức stateful hay stateless? Giải thích ngắn gọn.',
            answer:
              'FTP là **stateful**: FTP Server duy trì thông tin trạng thái của người dùng suốt phiên làm việc (trạng thái đăng nhập và thư mục hiện tại đang truy cập).',
            tag: 'FTP',
          },
          {
            id: 'csc10008-c2-fc18',
            question: 'Kể tên 3 thành phần chính của hệ thống E-mail và 2 thành phần bên trong Mail Server.',
            answer:
              '3 thành phần chính: **User Agent**, **Mail Server**, **SMTP**. Bên trong Mail Server có **Mailbox** (lưu thư đến của user) và **Message Queue** (hàng đợi thư chờ gửi đi).',
            tag: 'E-mail',
          },
          {
            id: 'csc10008-c2-fc19',
            question: 'Nêu chuỗi lệnh và dấu hiệu kết thúc phần thân của một phiên gửi thư SMTP.',
            answer:
              'Chuỗi lệnh: **`HELO`** → **`MAIL FROM:`** → **`RCPT TO:`** → **`DATA`** → nội dung 7-bit ASCII → **`CRLF.CRLF`** (dòng chỉ chứa dấu `.`) → **`QUIT`**. Dùng **TCP port `25`**.',
            tag: 'SMTP',
          },
          {
            id: 'csc10008-c2-fc20',
            question: 'So sánh nhanh 3 điểm khác biệt lớn nhất giữa SMTP và HTTP.',
            answer:
              '1. **Chiều truyền:** SMTP = **Push**, HTTP = **Pull**.\n2. **Mã hóa:** SMTP yêu cầu **7-bit ASCII**, HTTP cho phép body nhị phân tự do.\n3. **Đóng gói:** SMTP gom nhiều đối tượng vào 1 thông điệp **multipart**, HTTP trả **mỗi đối tượng 1 response**.',
            tag: 'SMTP vs HTTP',
          },
          {
            id: 'csc10008-c2-fc21',
            question: 'So sánh POP3 (`port 110`) và IMAP (`port 143`) về cách lưu thư và đồng bộ nhiều thiết bị.',
            answer:
              '**POP3** tải toàn bộ thư về máy cục bộ (mặc định xóa trên server), stateless across sessions, **không đồng bộ** nhiều thiết bị. **IMAP** giữ thư và cây thư mục trên Mail Server, chỉ tải danh sách trước, stateful across sessions, **đồng bộ tốt** trên nhiều thiết bị.',
            tag: 'POP3 vs IMAP',
          },
          {
            id: 'csc10008-c2-fc22',
            question: 'Khi cả Alice (Gmail) và Bob (Outlook Web) đều dùng Webmail trên trình duyệt, giao thức truyền thư giữa Mail Server Gmail và Mail Server Outlook là gì?',
            answer:
              'Vẫn luôn là **SMTP (TCP port `25`)**! HTTP/HTTPS chỉ dùng giữa trình duyệt người dùng với Mail Server của chính họ.',
            tag: 'Mail vs SMTP',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: Hệ thống Phân giải Tên miền (DNS) & Cấp phát IP Động (DHCP)
      // =========================================================================
      {
        id: 'CSC10008-c2-t4',
        title: 'Hệ thống Phân giải Tên miền (DNS) & Cấp phát IP Động (DHCP)',
        summary:
          'Trọng tâm KTHP DNS & DHCP: DNS UDP/TCP 53, vai trò tổ chức ICANN (điều phối hệ thống tên miền toàn cầu, Root DNS/TLD và không gian IP), kiến trúc phân cấp DNS (Root 13 logical → TLD → Authoritative → Local DNS cache TTL), truy vấn Recursive vs Iterative, Authoritative vs Non-authoritative, bảng Resource Records (A, AAAA, NS, CNAME, MX, PTR, SOA), phân giải ngược in-addr.arpa, DNS Forwarder & Delegation (company.com.vn), và quy trình DHCP DORA (UDP 67/68) cùng Relay Agent.',
        keywords: [
          'dns',
          'icann',
          'ietf',
          'port 53',
          'zone transfer',
          'root dns',
          'tld',
          'authoritative dns',
          'non-authoritative dns',
          'recursive query',
          'iterative query',
          'dns caching',
          'ttl',
          'resource record',
          'cname',
          'mx record',
          'ptr record',
          'in-addr.arpa',
          'dns forwarder',
          'conditional forwarder',
          'dns delegation',
          'dhcp',
          'dora',
          'port 67',
          'port 68',
          'yiaddr',
          'giaddr',
          'relay agent',
          'lease time',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. [Trọng tâm KTHP] DNS (UDP/TCP 53), Vai trò ICANN & Phân cấp DNS (`DNS.pdf` Slides 1–15, `MMT.pdf` tr. 16)',
            items: [
              '**DNS (Domain Name System):** Cơ sở dữ liệu **phân tán và phân cấp** ở tầng Ứng dụng dùng để phân giải tên miền thành địa chỉ IP (và phân giải ngược IP → tên miền), hỗ trợ đặt bí danh (*host/mail server aliasing*) và phân tải (*load distribution*).',
              '**Tầng Giao vận & Port `53` (`MMT.pdf` tr. 16):** **UDP port `53`** cho các **truy vấn DNS thông thường** (nhanh, gọn, không tốn bắt tay TCP); **TCP port `53`** cho **Zone Transfer** (đồng bộ toàn bộ cơ sở dữ liệu vùng giữa **Primary NS** và **Secondary NS**) và các gói phản hồi có kích thước lớn vượt giới hạn gói UDP.',
              '**Vai trò tổ chức ICANN (`NetworkLayer.pdf` p.32 — Trọng tâm KTHP):** **ICANN** (*Internet Corporation for Assigned Names and Numbers*) là tổ chức phi lợi nhuận toàn cầu chịu trách nhiệm **điều phối hệ thống tên miền toàn cầu** (quản lý vùng gốc **Root DNS**, phê duyệt/quản trị các tên miền cấp cao **TLD** như `.com, .org, .edu` và các nhà đăng ký tên miền *registrar*) đồng thời **phân bổ không gian địa chỉ IP** thông qua 5 tổ chức đăng ký khu vực (RIRs). *(Phân biệt rõ: **IETF/RFC** xây dựng tiêu chuẩn giao thức Internet như TCP/IP/HTTP/DNS; **IEEE** chuẩn hóa tầng vật lý/liên kết như Ethernet 802.3, VLAN 802.1Q.)*',
              '**Hệ thống phân cấp DNS (`Root 13 logical → TLD → Authoritative → Local DNS cache TTL`):**\n  1. **Root DNS Server:** gồm **`13` máy chủ gốc logic (`A`–`M`)** (triển khai nhân bản toàn cầu qua Anycast), chỉ dẫn tới TLD Server phù hợp.\n  2. **TLD DNS Server:** quản lý tên miền cấp cao chung (*gTLD*: `.com, .org, .edu, .net`) và mã quốc gia (*ccTLD*: `.vn, .us, .ca`).\n  3. **Authoritative DNS Server:** máy chủ trực tiếp quản lý chính thức một zone/tên miền cụ thể (gồm **Primary NS** quản lý bản gốc và **Secondary NS** sao lưu qua TCP `53`).\n  4. **Local DNS Server:** máy chủ DNS mặc định của ISP/tổ chức, đóng vai trò trung gian (proxy) nhận truy vấn từ Host và lưu bộ nhớ đệm (**Cache**) theo thời gian sống **TTL**.',
              '**Phân biệt Authoritative vs Non-authoritative DNS Server (`DNS.pdf` Slide 15):** **Authoritative DNS Server** là máy chủ trực tiếp quản lý tên miền đang phân giải và đưa ra **câu trả lời cuối cùng có thẩm quyền**. **Non-authoritative DNS Server** không trực tiếp quản lý tên miền đó mà có được câu trả lời nhờ **caching** hoặc **forwarder**.',
            ],
          },
          {
            type: 'table',
            title: '1b. [Trọng tâm KTHP] So sánh Truy vấn Đệ quy (Recursive) vs Truy vấn Tuần tự (Iterative)',
            headers: ['Tiêu chí', 'Truy vấn Đệ quy (Recursive Query)', 'Truy vấn Tuần tự (Iterative Query)'],
            rows: [
              ['**Ai đi tìm tiếp?**', 'Máy chủ DNS được hỏi phải **tự đi truy vấn tiếp** các máy chủ khác cho đến khi có **kết quả IP cuối cùng** rồi mới trả về.', 'Máy chủ DNS được hỏi nếu không biết sẽ **chỉ trả về địa chỉ Name Server kế tiếp gần nhất** để bên hỏi tự đi truy vấn tiếp.'],
              ['**Luồng chuẩn (`MMT.pdf` tr. 17)**', '`Client → Server 1 → Server 2 → ... → Kết quả trả về` (dạng dây chuyền).', '`Client/Local → Root → Local → TLD → Local → Auth → Local → Client` (Local DNS chủ động hỏi từng cấp).'],
              ['**Tải trên Root / TLD**', '**Rất nặng** cho các máy chủ cấp trên (Root/TLD) nên không dùng giữa Local DNS với Root.', '**Giảm tải tối đa** cho Root và TLD DNS Server.'],
              ['**Ứng dụng thực tế trên Internet**', 'Dùng ở chặng đầu: **Host → Local DNS Server** (để Host nhẹ nhất).', 'Dùng ở các chặng sau: **Local DNS Server ↔ Root / TLD / Authoritative**.'],
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự 1 (DNS.pdf — Slide 13): Truy vấn Đệ quy (Recursive Query — 8 bước)',
            mermaid: `sequenceDiagram
    autonumber
    participant Host as Host (cis.poly.edu)
    participant Local as Local DNS (dns.poly.edu)
    participant Root as Root DNS Server
    participant TLD as TLD DNS (.edu)
    participant Auth as Authoritative (dns.cs.umass.edu)
    Host->>Local: Hỏi IP của gaia.cs.umass.edu?
    Local->>Root: Hỏi đệ quy gaia.cs.umass.edu
    Root->>TLD: Chuyển tiếp truy vấn sang TLD
    TLD->>Auth: Chuyển tiếp truy vấn sang Authoritative
    Auth-->>TLD: Trả IP của gaia.cs.umass.edu
    TLD-->>Root: Trả IP về Root
    Root-->>Local: Trả IP về Local DNS
    Local-->>Host: Trả IP cuối cùng cho Host`,
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự 2 (DNS.pdf — Slide 14): Truy vấn Tuần tự (Iterative Query — chuẩn thực tế)',
            mermaid: `sequenceDiagram
    autonumber
    participant Host as Host (cis.poly.edu)
    participant Local as Local DNS (dns.poly.edu)
    participant Root as Root DNS Server
    participant TLD as TLD DNS (.edu)
    participant Auth as Authoritative (dns.cs.umass.edu)
    Host->>Local: Hỏi IP của gaia.cs.umass.edu? (Recursive)
    Local->>Root: Hỏi gaia.cs.umass.edu
    Root-->>Local: Không biết, hãy hỏi TLD (.edu)
    Local->>TLD: Hỏi gaia.cs.umass.edu
    TLD-->>Local: Không biết, hãy hỏi dns.cs.umass.edu
    Local->>Auth: Hỏi gaia.cs.umass.edu
    Auth-->>Local: Trả IP của gaia.cs.umass.edu
    Local-->>Host: Trả IP cuối cùng (và lưu vào Cache)`,
          },
          {
            type: 'table',
            title: '2. [Trọng tâm KTHP] Bảng DNS Resource Records (RR) dạng (Name, Value, Type, TTL)',
            headers: ['Loại Record', 'Name', 'Value', 'Chức năng cốt lõi (Phải thuộc 100%)'],
            rows: [
              ['**`A`**', 'Hostname (tên miền)', 'Địa chỉ **IPv4**', 'Ánh xạ tên miền sang địa chỉ IPv4 (VD: `www.hcm.company.com.vn` → `172.29.100.4`).'],
              ['**`AAAA`**', 'Hostname', 'Địa chỉ **IPv6**', 'Ánh xạ tên miền sang địa chỉ IPv6 (128-bit).'],
              ['**`NS`**', 'Domain (VD: `company.com.vn`)', 'Hostname của Authoritative Name Server', 'Chỉ định máy chủ tên miền (Name Server) quản lý zone/domain đó.'],
              ['**`CNAME`**', 'Tên bí danh (Alias)', 'Tên miền chính thức (Canonical name)', 'Tạo bí danh cho tên miền khác (VD slide: `mail` → `www.hcm.company.com.vn`).'],
              ['**`MX`**', 'Domain (VD: `foo.com`)', 'Tên chính thức của **Mail Server**', 'Xác định máy chủ nhận e-mail cho tên miền (sau đó cần thêm bản ghi `A` để lấy IP của Mail Server).'],
              ['**`PTR`**', 'IPv4 đảo ngược + `.in-addr.arpa`', 'Tên miền (Domain Name)', '**Phân giải ngược (Reverse DNS Lookup):** ánh xạ từ địa chỉ IP sang tên miền.'],
              ['**`SOA`**', 'Domain / Zone', 'Thông tin quản trị Zone', '**Start of Authority:** lưu thông tin Primary NS, serial, chu kỳ đồng bộ Zone Transfer.'],
            ],
          },
          {
            type: 'bullets',
            title: '3. DNS Caching, Phân giải Ngược (`in-addr.arpa`) & Cấu trúc Bản tin (`DNS.pdf` Slides 16–17)',
            items: [
              '**DNS Caching & TTL (`DNS.pdf` Slide 16):** Khi một DNS Server học được ánh xạ, nó lưu tạm vào bộ nhớ đệm kèm bộ đếm **TTL (Time-To-Live)** (VD trong slide: `clientA.contoso.msft | 192.168.8.44 | 28 seconds`). Lợi ích: **giảm thời gian truy vấn** và **giảm lưu lượng mạng**. Nhược điểm: dữ liệu cache có thể tạm thời lỗi thời (*out-of-date*) cho tới khi hết TTL.',
              '**Phân giải ngược `IP → Domain Name` (`DNS.pdf` Slide 17):** Sử dụng nhánh phân cấp đặc biệt **`in-addr.arpa`** (label mỗi nút là 1 con số của octet IP) kết hợp bản ghi **`PTR`**. Quy tắc bắt buộc: **đảo ngược thứ tự 4 octet** của địa chỉ IPv4! Ví dụ trực tiếp từ slide: muốn tìm tên miền của `130.233.154.148` → gửi truy vấn **`148.154.233.130.in-addr.arpa`**.',
              '**Cấu trúc Bản tin DNS & Công cụ kiểm tra:** Cả bản tin Query và Reply dùng chung 1 khuôn dạng: **Header 12 byte** (`Identification` 16-bit khớp cặp hỏi–đáp, `Flags` 16-bit phân biệt query/reply và recursion, cùng 4 bộ đếm số lượng `Questions / Answer RRs / Authority RRs / Additional RRs`) theo sau là 4 phần thân tương ứng. Công cụ dòng lệnh tra cứu DNS phổ biến: **`nslookup`** và **`dig`**.',
            ],
          },
          {
            type: 'table',
            title: '4. Triển khai DNS Doanh nghiệp: Zone, Forwarder & Delegation (`DNS.pdf` Slides 19–34 — Mô hình `company.com.vn`)',
            headers: ['Cơ chế triển khai', 'Vấn đề cần giải quyết', 'Cơ chế hoạt động (Ví dụ chuẩn từ `DNS.pdf`)'],
            rows: [
              [
                '**Quản lý tập trung 1 Zone** (Slides 19–23)',
                '1 DNS Server tại HCM (`172.29.100.2`) quản lý toàn bộ `company.com.vn` (gồm 2 subdomain `hcm` và `hanoi`).',
                '• **Trong zone** (`www.hanoi.company.com.vn`): Local DNS trả lời trực tiếp (**2 bước**).\n• **Ngoài zone** (`www.yahoo.com`): Local DNS tự hỏi Root → `.com` → Authoritative `yahoo.com` (**8 bước**).',
              ],
              [
                '**Standard Forwarder** (Slides 24–26)',
                'Phân giải tên miền ngoài zone làm Local DNS phải tự liên hệ nhiều DNS server → xử lý nhiều & tốn băng thông.',
                'Chuyển tiếp **mọi** truy vấn ngoài zone sang một máy chủ chuyển tiếp (VD: **ISP DNS Server**). Luồng hỏi `www.yahoo.com`: Client → Local DNS (1) → ISP DNS (2) → Root/`.com`/Auth (3–8) → Local (9) → Client (10) (**10 bước**).',
              ],
              [
                '**Conditional Forwarder** (Slides 27–29)',
                'Muốn chỉ chuyển tiếp một số đuôi tên miền nhất định (VD `.vn`) qua ISP, còn các miền khác tự phân giải từ Root.',
                'VD slide: cấu hình `domain .vn` → chuyển sang ISP DNS (`tuoitre.vn` đi qua ISP tốn **10 bước**); còn `All other domains` (`www.yahoo.com`) → Local DNS tự truy vấn từ Root DNS (**8 bước**).',
              ],
              [
                '**DNS Delegation (Ủy thác)** (Slides 30–34)',
                'Client ở chi nhánh Hà Nội truy vấn tên miền thuộc Hà Nội nhưng phải gửi về DNS HCM → **độ trễ (delay) cao**.',
                'Cài riêng DNS Server tại Hà Nội (`172.29.100.6`) quản lý zone `hanoi.company.com.vn`; DNS HCM tạo **Delegation** cho subdomain `hanoi` trỏ về DNS Hà Nội. Khi Client tại HCM hỏi `www.hanoi.company.com.vn`: Client → HCM DNS (1) → HaNoi DNS (2, 3) → Client (4) (**4 bước**).',
              ],
            ],
          },
          {
            type: 'bullets',
            title: '5. [Trọng tâm KTHP] Giao thức Cấp phát IP Động DHCP (UDP 67/68 — `DHCP.pdf` & `MMT.pdf` tr. 16)',
            items: [
              '**Khái niệm & Tiền thân:** **DHCP (Dynamic Host Configuration Protocol — RFC 2131 / 1533 / 1534 / 1541 / 1542)** kế thừa từ **BOOTP**, cho phép thiết bị kết nối mạng theo cơ chế *Plug-and-Play*: tự động xin cấp địa chỉ IP động (thay vì gán IP tĩnh thủ công từng PC).',
              '**5 thông số TCP/IP chính do DHCP cấp phát:** (1) **IP Address** (`yiaddr`), (2) **Subnet Mask**, (3) **Default Gateway** (địa chỉ first-hop router), (4) **DNS Server IP**, và (5) **Lease Time** (thời hạn thuê IP).',
              '**Giao thức Giao vận & Cổng:** Chạy trên **UDP** — **DHCP Server lắng nghe cổng `UDP 67`**, **DHCP Client lắng nghe cổng `UDP 68`**. *(Chú ý không đảo ngược 67 và 68!)*',
              String.raw`**Các trường quan trọng trong gói tin DHCP & Vòng đời thuê IP:** ` + '`yiaddr`' + String.raw` (Your IP Address — IP đề nghị/cấp cho Client), ` + '`chaddr`' + String.raw` (địa chỉ MAC của Client), ` + '`xid`' + String.raw` (Transaction ID để ghép cặp phiên DORA), và ` + '`giaddr`' + String.raw` (địa chỉ IP của **DHCP Relay Agent** — cho phép Router chuyển tiếp yêu cầu Broadcast DHCP sang DHCP Server đặt ở subnet khác). Khi gần hết hạn thuê: tại mốc **$T_1 = 50\%$ Lease Time**, Client gửi Unicast ` + '`DHCP Request`' + String.raw` để **gia hạn (Renew)**; nếu Server không phản hồi, tại mốc **$T_2 = 87.5\%$ Lease Time**, Client gửi Broadcast ` + '`DHCP Request`' + String.raw` để **tái liên kết (Rebind)**; khi ngắt mạng chủ động, Client gửi **` + '`DHCP Release`' + String.raw`** để trả IP về pool.`,
            ],
          },
          {
            type: 'table',
            title: '6. [Trọng tâm KTHP] Quy trình DHCP DORA — 4 Gói tin Cốt lõi (1. Tên · 2. Thứ tự · 3. Chức năng)',
            headers: ['Thứ tự', 'Tên gói tin', 'Chiều & Địa chỉ (Src IP:Port → Dst IP:Port)', 'Kiểu truyền & Chức năng chính'],
            rows: [
              [
                '**1 (D)**',
                '**`DHCP Discover`**',
                'Client → Server\n`0.0.0.0:68` → `255.255.255.255:67`',
                '**Broadcast:** Client mới vào mạng chưa có IP nên phát quảng bá tìm các DHCP Server khả dụng trong mạng.',
              ],
              [
                '**2 (O)**',
                '**`DHCP Offer`**',
                'Server → Client\n`ServerIP:67` → `255.255.255.255:68`',
                '**Broadcast** *(theo slide `03A - DHCP` / Kurose–Ross; có thể Unicast tùy cờ Broadcast)*: DHCP Server đề xuất địa chỉ IP (`yiaddr`), Subnet Mask, Lease Time, Server ID và `xid`.',
              ],
              [
                '**3 (R)**',
                '**`DHCP Request`**',
                'Client → Server\n`0.0.0.0:68` → `255.255.255.255:67`',
                '**Broadcast ("ALL máy trong mạng thấy"):** Client xác nhận chọn đề nghị của một Server cụ thể, đồng thời giúp các DHCP Server **không** được chọn biết để thu hồi IP đã giữ chỗ!',
              ],
              [
                '**4 (A)**',
                '**`DHCP ACK`** *(hoặc `NAK`)*',
                'Server → Client\n`ServerIP:67` → `255.255.255.255:68`',
                '**Broadcast** *(theo slide `03A - DHCP`: "Tất cả đều là Broadcast"; biến thể RFC 2131/`MMT.pdf` cho phép **Unicast**)*: Server xác nhận chính thức cấp phát bộ thông số TCP/IP cho Client (hoặc gửi **`DHCP NAK`** nếu từ chối).',
              ],
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự: Quy trình cấp phát IP tự động DHCP DORA (UDP 68 ↔ UDP 67)',
            mermaid: `sequenceDiagram
    autonumber
    participant C as DHCP Client (UDP 68)
    participant S as DHCP Server (UDP 67)
    C->>S: DHCP Discover [src 0.0.0.0:68 -> dst 255.255.255.255:67] (Broadcast)
    S-->>C: DHCP Offer [yiaddr, mask, lease, xid -> 255.255.255.255:68] (Broadcast)
    C->>S: DHCP Request [src 0.0.0.0:68 -> 255.255.255.255:67, chọn Server] (Broadcast)
    S-->>C: DHCP ACK [xác nhận cấp IP, mask, gateway, DNS, lease] (Broadcast/Unicast)
    Note over C,S: Hết 50% Lease (T1) — Client gửi Unicast DHCP Request để gia hạn (Renew)`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao gói `DHCP Request` PHẢI gửi Broadcast dù Client đã nhận được `DHCP Offer`?',
              content:
                '[Gợi ý tư duy] Trong cùng một mạng LAN có thể có **từ 2 DHCP Server trở lên** cùng trả lời `DHCP Offer` với các địa chỉ IP đề nghị khác nhau. Khi Client gửi **`DHCP Request` dạng Broadcast** (*"ALL máy trong mạng thấy"* — ghi chú trực tiếp trong `DHCP.pdf` p.4), **mọi DHCP Server** đều nhận được gói tin này: Server có `Server ID` trùng khớp sẽ tiến hành cấp phát (`ACK`), còn các Server không được chọn sẽ lập tức hủy giữ chỗ IP để tránh lãng phí dải IP.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ma trận chọn nhanh ngữ cảnh DNS (Trọng tâm `Ques.pdf`: "DNS + Ngữ cảnh, truy vấn kiểu gì")',
              content:
                '[Gợi ý tư duy] Đọc đề DNS chỉ cần nhìn đúng **mục tiêu/ngữ cảnh**:\n- Hỏi tải nặng cho Root/TLD → **Recursive** gây tải nặng cho máy chủ cấp trên; **Iterative** (chỉ trả về địa chỉ NS kế tiếp) giúp giảm tải cho Root/TLD.\n- Muốn giảm tải cho Local DNS khi hỏi **mọi tên miền ngoài zone** → **Standard Forwarder**.\n- Muốn chỉ chuyển riêng **1 đuôi tên miền** (VD `.vn`) sang ISP, còn lại tự hỏi Root → **Conditional Forwarder**.\n- Chi nhánh ở xa có subdomain riêng bị **delay cao** khi hỏi về trụ sở chính → **DNS Delegation** (ủy thác quyền quản lý zone con).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo nhớ nhanh 2 cặp số hay nhầm: DNS 53 (UDP/TCP) & DHCP 67/68',
              content:
                '[Gợi ý tư duy] Nhớ thứ tự bảng chữ cái: **S**erver (`67`) đứng **trước** **C**lient (`68`) — hãy ghi nhớ cặp **`Server = 67, Client = 68`** (hoặc *"Sáu Bảy = Server Bật, Sáu Tám = Client Tạm"*). Với **DNS (`53`)**: truy vấn nhanh hàng ngày dùng **UDP 53**, còn chép cả cơ sở dữ liệu Zone lớn giữa Primary ↔ Secondary (Zone Transfer) cần độ tin cậy nên dùng **TCP 53**.',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Đếm nhanh số thông điệp DNS trong 4 kịch bản của slide `company.com.vn` (`DNS.pdf`)',
              items: [
                '**Tên miền trong Zone do Local DNS quản lý (`www.hanoi.company.com.vn` khi chưa Delegate):** Client ↔ Local DNS = **`2` thông điệp**.',
                '**Tên miền ngoài Zone — Truy vấn Iterative từ Root (`www.yahoo.com`):** Client↔Local (`2`) + Local↔Root (`2`) + Local↔TLD (`2`) + Local↔Auth (`2`) = **`8` thông điệp**.',
                '**Tên miền ngoài Zone — Qua Forwarder (`Standard` hoặc khớp điều kiện `Conditional`):** Client↔Local (`2`) + Local↔ISP (`2`) + ISP↔Root/TLD/Auth (`6`) = **`10` thông điệp**.',
                '**Tên miền thuộc Subdomain đã ủy thác (`DNS Delegation`):** Client↔HCM DNS (`2`) + HCM DNS↔HaNoi DNS (`2`) = **`4` thông điệp**.',
              ],
            },
          ],
          patterns: [
            {
              signal: '[Trọng tâm KTHP] Đề hỏi tổ chức nào điều phối hệ thống tên miền toàn cầu (Root DNS, TLD) và phân bổ không gian địa chỉ IP.',
              method: 'Chọn ngay **ICANN** (*Internet Corporation for Assigned Names and Numbers*). Đừng nhầm với **IETF/RFC** (chuẩn hóa giao thức Internet) hay **IEEE** (chuẩn hóa Ethernet 802.3 / VLAN 802.1Q).',
            },
            {
              signal: 'Đề mô tả máy chủ DNS chỉ trả về "tên/IP của DNS Server kế tiếp gần nhất" thay vì tự đi tìm kết quả cuối.',
              method: 'Chọn ngay **Iterative Query (Truy vấn tuần tự)**. Ngược lại, nếu Server tự đi hỏi giùm tới khi có kết quả cuối rồi mới trả về là **Recursive Query (Truy vấn đệ quy)**.',
            },
            {
              signal: 'Đề cho một địa chỉ IPv4 dạng $a.b.c.d$ và hỏi tên miền truy vấn ngược hoặc loại bản ghi DNS.',
              method: 'Đảo ngược 4 octet thành **`d.c.b.a.in-addr.arpa`** và chọn loại bản ghi **`PTR`**!',
              note: 'Bẫy phổ biến: giữ nguyên thứ tự $a.b.c.d$ hoặc chọn nhầm bản ghi `A` (bản ghi `A` là chiều thuận Tên miền → IPv4).',
            },
            {
              signal: 'Đề hỏi phân biệt 6 bản ghi DNS: `A`, `AAAA`, `NS`, `CNAME`, `MX`, `PTR`.',
              method: '`A` = IPv4 · `AAAA` = IPv6 · `NS` = Name Server · `CNAME` = bí danh (Alias) · `MX` = Mail Server · `PTR` = IP → tên miền (`in-addr.arpa`).',
            },
            {
              signal: 'Đề hỏi thứ tự 4 gói tin DHCP hoặc địa chỉ IP nguồn/đích trong quá trình xin IP mới.',
              method: 'Nhớ từ khóa **DORA** (**Discover → Offer → Request → ACK**). Gói từ Client chưa có IP luôn mang `src = 0.0.0.0:68`, `dst = 255.255.255.255:67`.',
            },
            {
              signal: 'Đề hỏi làm sao cấp IP qua DHCP khi DHCP Server nằm ở **subnet khác** (ngăn cách bởi Router).',
              method: 'Router mặc định chặn Broadcast nên phải cấu hình **DHCP Relay Agent** (trường **`giaddr`** trong gói tin DHCP lưu địa chỉ IP giao diện của Relay Agent).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c2-ex14',
            title: 'Trắc nghiệm (Ngữ cảnh DNS): Phân biệt Iterative Query và Recursive Query (`DNS.pdf` Slides 13–14)',
            difficulty: 'medium',
            problem:
              'Trong mô hình phân giải tên miền `gaia.cs.umass.edu` tiêu chuẩn trên Internet (như Ví dụ 2 trong slide `DNS.pdf`): máy khách `cis.poly.edu` gửi truy vấn tới `dns.poly.edu` (Local DNS Server). Sau đó, `dns.poly.edu` lần lượt hỏi Root DNS Server, nhận về địa chỉ TLD DNS Server (`.edu`), tiếp tục tự hỏi TLD DNS Server để lấy địa chỉ Authoritative DNS Server (`dns.cs.umass.edu`), rồi hỏi trực tiếp máy chủ này để lấy IP trả về cho `cis.poly.edu`. Kiểu truy vấn giữa **(1) Host ↔ Local DNS** và **(2) Local DNS ↔ Root/TLD/Authoritative** lần lượt là gì?',
            mcqOptions: [
              { label: 'A', text: '(1) Recursive — (2) Iterative', isCorrect: true },
              { label: 'B', text: '(1) Iterative — (2) Recursive', isCorrect: false },
              { label: 'C', text: 'Cả hai chặng đều là Iterative.', isCorrect: false },
              { label: 'D', text: 'Cả hai chặng đều là Recursive.', isCorrect: false },
            ],
            thinkingSteps: [
              'Chặng 1 (`cis.poly.edu` → `dns.poly.edu`): Host gửi 1 yêu cầu duy nhất và chờ `dns.poly.edu` trả về **kết quả IP cuối cùng** → đây là truy vấn **Recursive (Đệ quy)**.',
              'Chặng 2 (`dns.poly.edu` → Root / TLD / Auth): Root và TLD **không** tự đi hỏi giùm mà chỉ trả về địa chỉ của máy chủ cấp kế tiếp gần nhất để Local DNS tự đi hỏi tiếp → đây là truy vấn **Iterative (Tuần tự)**.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án A (`(1) Recursive — (2) Iterative`):** Đây là mô hình kết hợp tiêu chuẩn trên Internet giúp Host đơn giản nhất có thể đồng thời tránh làm quá tải cho 13 Root DNS Server và các TLD Server.',
              },
            ],
            pitfalls: [
              'Đảo ngược hai khái niệm Recursive và Iterative (phương án B), hoặc tưởng toàn bộ 8 bước đều là Iterative (phương án C) mà quên chặng đầu từ Host tới Local DNS là Recursive.',
            ],
          },
          {
            id: 'csc10008-c2-ex15',
            title: 'Trắc nghiệm (Slide `DNS.pdf` trang 7): Phân giải ngược Reverse DNS Lookup (`in-addr.arpa`)',
            difficulty: 'medium',
            problem:
              'Cho địa chỉ IPv4 là `130.233.154.148`. Để thực hiện **phân giải ngược (Reverse DNS Lookup)** tìm tên miền tương ứng với địa chỉ IP này trong hệ thống DNS, chuỗi tên miền truy vấn và loại bản ghi tài nguyên (Resource Record) đúng là gì?',
            mcqOptions: [
              { label: 'A', text: '`130.233.154.148.in-addr.arpa` — bản ghi loại `A`', isCorrect: false },
              { label: 'B', text: '`130.233.154.148.in-addr.arpa` — bản ghi loại `PTR`', isCorrect: false },
              { label: 'C', text: '`148.154.233.130.in-addr.arpa` — bản ghi loại `PTR`', isCorrect: true },
              { label: 'D', text: '`148.154.233.130.in-addr.arpa` — bản ghi loại `CNAME`', isCorrect: false },
            ],
            thinkingSteps: [
              'Nhớ quy tắc phân giải ngược IPv4 trong `DNS.pdf` Slide 17: phải **đảo ngược thứ tự 4 octet** vì cây phân cấp DNS đọc từ gốc (phải sang trái) — phần mạng `130` phải nằm gần `in-addr.arpa` nhất!',
              'Đảo ngược `130.233.154.148` → `148.154.233.130` rồi ghép `.in-addr.arpa`.',
              'Bản ghi ánh xạ IP → Tên miền là **`PTR` (Pointer Record)**.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án C (`148.154.233.130.in-addr.arpa` — bản ghi `PTR`):** Khớp chính xác 100% ví dụ trên Slide 17 của tài liệu `DNS.pdf`.',
              },
            ],
            pitfalls: [
              'Quên đảo ngược 4 octet (chọn nhầm B) hoặc nhầm loại bản ghi `A` (chiều thuận) / `CNAME` (bí danh) thay vì `PTR`.',
            ],
          },
          {
            id: 'csc10008-c2-ex16',
            title: 'Trắc nghiệm (Slide `DNS.pdf` Slides 24–34): DNS Conditional Forwarder vs DNS Delegation',
            difficulty: 'hard',
            problem:
              'Công ty quản lý miền `company.com.vn` có trụ sở tại TP.HCM (`172.29.100.2`) và chi nhánh tại Hà Nội (`hanoi.company.com.vn`). Hiện tại xảy ra hai vấn đề: **(I)** Client tại Hà Nội truy vấn tên miền thuộc chi nhánh Hà Nội nhưng vẫn phải gửi yêu cầu vào DNS Server ở TP.HCM gây **độ trễ cao**; **(II)** Quản trị viên muốn các truy vấn tới tên miền đuôi **`.vn`** bên ngoài được chuyển qua **ISP DNS Server**, còn mọi tên miền ngoài khác (như `.com`) thì Local DNS tự hỏi từ Root DNS. Cặp giải pháp tương ứng cho **(I)** và **(II)** là gì?',
            mcqOptions: [
              { label: 'A', text: '(I) Standard Forwarder — (II) DNS Delegation', isCorrect: false },
              { label: 'B', text: '(I) DNS Delegation — (II) Conditional Forwarder', isCorrect: true },
              { label: 'C', text: '(I) Conditional Forwarder — (II) Standard Forwarder', isCorrect: false },
              { label: 'D', text: '(I) DNS Delegation — (II) Standard Forwarder', isCorrect: false },
            ],
            thinkingSteps: [
              'Phân tích (I): Muốn giảm delay cho chi nhánh Hà Nội quản lý subdomain riêng `hanoi.company.com.vn` → cài DNS Server tại Hà Nội và thực hiện **DNS Delegation (ủy thác quyền quản lý)** từ DNS TP.HCM (Slides 30–34).',
              'Phân tích (II): Chỉ chuyển tiếp riêng tên miền `.vn` qua ISP còn các miền khác tự hỏi Root → đây đúng là **Conditional Forwarder** (chuyển tiếp có điều kiện, Slides 27–29), không phải Standard Forwarder (chuyển tiếp tất cả).',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án B (`(I) DNS Delegation — (II) Conditional Forwarder`):** Trùng khớp trực tiếp với 2 kịch bản triển khai doanh nghiệp `company.com.vn` trong `DNS.pdf` Slides 27–34.',
              },
            ],
            pitfalls: [
              'Nhầm lẫn giữa **Standard Forwarder** (chuyển tiếp toàn bộ truy vấn ngoài zone) với **Conditional Forwarder** (chỉ chuyển tiếp theo điều kiện tên miền cụ thể như `.vn`).',
            ],
          },
          {
            id: 'csc10008-c2-ex17',
            title: 'Trắc nghiệm (Trọng tâm `DHCP.pdf`): Thứ tự 4 gói tin DORA, Port & Lý do Broadcast',
            difficulty: 'basic',
            problem:
              'Thứ tự đúng của 4 thông điệp trong quy trình cấp phát địa chỉ IP động **DHCP**, cặp cổng UDP tương ứng **(Server / Client)** và lý do gói **`DHCP Request`** được gửi dạng **Broadcast** là gì?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Discover → Request → Offer → ACK; UDP 68 (Server) / 67 (Client); để giảm kích thước gói tin.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Offer → Discover → Request → ACK; UDP 67 (Server) / 68 (Client); vì DHCP chạy trên TCP.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Discover → Offer → ACK → Request; UDP 53 (Server) / 68 (Client); để hỏi địa chỉ MAC của Router.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Discover → Offer → Request → ACK; UDP 67 (Server) / 68 (Client); để mọi DHCP Server trong mạng đều thấy server nào được chọn và các server khác thu hồi IP đã đề nghị.',
                isCorrect: true,
              },
            ],
            thinkingSteps: [
              'Kiểm tra thứ tự chữ cái **D-O-R-A**: **D**iscover → **O**ffer → **R**equest → **A**CK.',
              'Kiểm tra cổng UDP: **Server = `67`**, **Client = `68`**.',
              'Kiểm tra ý nghĩa Broadcast của `DHCP Request` (`DHCP.pdf` p.4: *"ALL máy trong mạng thấy"*): thông báo cho server được chọn và để các server không được chọn giải phóng IP đã chào mời.',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án D:** Đúng hoàn toàn cả 3 yếu tố (thứ tự DORA, cổng UDP `67`/`68`, và bản chất Broadcast của `DHCP Request`).',
              },
            ],
            pitfalls: [
              'Đảo thứ tự `Offer` và `Request` (phương án A), hoặc đảo nhầm cổng `67` (Server) và `68` (Client).',
            ],
          },
          {
            id: 'csc10008-c2-ex18',
            title: 'Trắc nghiệm: Địa chỉ IP trong gói DHCP Discover, trường `yiaddr`/`giaddr` & Gia hạn Lease Time',
            difficulty: 'medium',
            problem:
              'Khi một máy trạm mới khởi động gửi gói **`DHCP Discover`** trong mạng LAN, địa chỉ `(Source IP, Destination IP)` của gói tin là gì? Và khi đạt mốc **$50\\%$ thời gian thuê ($T_1$)**, máy trạm làm gì để gia hạn địa chỉ IP?',
            mcqOptions: [
              {
                label: 'A',
                text: '`(0.0.0.0, 255.255.255.255)`; ở mốc $T_1 = 50\\%$, Client gửi **Unicast `DHCP Request`** trực tiếp tới DHCP Server đã cấp IP.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: '`(127.0.0.1, 255.255.255.255)`; ở mốc $T_1 = 50\\%$, Client gửi `DHCP Release` rồi xin lại từ đầu.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: '`(0.0.0.0, 192.168.1.1)`; ở mốc $T_1 = 50\\%$, Client gửi `DHCP Discover` dạng Unicast.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '`(255.255.255.255, 0.0.0.0)`; ở mốc $T_1 = 50\\%$, Client không làm gì cho tới khi hết $100\\%$ Lease Time.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Khi gửi `DHCP Discover`, Client chưa có IP nên `Source IP = 0.0.0.0`, và chưa biết IP của DHCP Server nên `Destination IP = 255.255.255.255` (Limited Broadcast).',
              'Chu trình gia hạn thuê IP: tại mốc $T_1 = 50\\%$ Lease Time, Client đã có IP và biết IP của DHCP Server nên gửi **Unicast `DHCP Request`** để gia hạn (Renew); nếu thất bại, đến $T_2 = 87.5\\%$ mới gửi Broadcast `DHCP Request` (Rebind).',
            ],
            solutionSteps: [
              {
                type: 'text',
                content:
                  '**Đáp án A:** Gói `DHCP Discover` luôn dùng cặp `(0.0.0.0, 255.255.255.255)` (và cổng `UDP 68 → 67`). Ở mốc $T_1 = 50\\%$ thời hạn thuê, Client chủ động gửi Unicast `DHCP Request` tới DHCP Server để gia hạn (Renew).',
              },
            ],
            pitfalls: [
              'Nhầm địa chỉ `0.0.0.0` (chưa xác định IP) với `127.0.0.1` (Loopback), hoặc tưởng Client đợi hết hẳn $100\\%$ Lease Time mới đi gia hạn.',
            ],
          },
        ],
        quickChecklist: [
          '[Trọng tâm KTHP] Nêu đúng vai trò tổ chức **ICANN** (điều phối hệ thống tên miền toàn cầu, Root DNS/TLD và phân bổ không gian IP qua 5 RIRs; phân biệt với IETF và IEEE).',
          '[Trọng tâm KTHP] Nhớ **DNS UDP `53`** (truy vấn thường) vs **TCP `53`** (Zone Transfer / gói lớn), 4 cấp máy chủ DNS (`Root 13 logical → TLD → Authoritative → Local DNS cache TTL`) và Authoritative vs Non-authoritative.',
          '[Trọng tâm KTHP] Vẽ và phân biệt được luồng truy vấn **Recursive (Đệ quy)** vs **Iterative (Tuần tự)** (`DNS.pdf` Slides 13–14).',
          '[Trọng tâm KTHP] Thuộc 7 bản ghi DNS (`A, AAAA, NS, CNAME, MX, PTR, SOA`) và biết đảo ngược 4 octet cho phân giải ngược `.in-addr.arpa`.',
          'Phân biệt đúng 3 cơ chế triển khai DNS: **Standard Forwarder**, **Conditional Forwarder** và **DNS Delegation**.',
          '[Trọng tâm KTHP] Thuộc lòng 4 gói tin **DHCP DORA** (`Discover → Offer → Request → ACK`), cổng **UDP `67` (Server) / `68` (Client)**, cặp IP `0.0.0.0` → `255.255.255.255`, 5 tham số cấp phát, trường `yiaddr`/`chaddr`/`giaddr` (Relay Agent) và mốc gia hạn $T_1 = 50\\%$, $T_2 = 87.5\\%$.',
        ],
        flashcards: [
          {
            id: 'csc10008-c2-fc23',
            question: 'Khi nào DNS sử dụng UDP port `53` và khi nào sử dụng TCP port `53`?',
            answer:
              '**UDP port `53`** dùng cho các **truy vấn DNS thông thường** (nhanh, độ trễ thấp). **TCP port `53`** dùng cho **Zone Transfer** (đồng bộ dữ liệu giữa Primary NS và Secondary NS) hoặc các gói phản hồi kích thước lớn.',
            tag: 'DNS Port',
          },
          {
            id: 'csc10008-c2-fc24',
            question: 'Phân biệt nhanh Truy vấn Đệ quy (Recursive) và Truy vấn Tuần tự (Iterative) trong DNS.',
            answer:
              '**Recursive:** Máy chủ được hỏi tự đi truy vấn các máy chủ khác cho đến khi có **kết quả cuối cùng** rồi trả về. **Iterative:** Máy chủ được hỏi nếu không biết chỉ trả về **địa chỉ Name Server kế tiếp gần nhất** để bên hỏi tự đi truy vấn tiếp.',
            tag: 'DNS Query',
          },
          {
            id: 'csc10008-c2-fc25',
            question: 'Phân biệt Authoritative DNS Server và Non-authoritative DNS Server.',
            answer:
              '**Authoritative:** Máy chủ trực tiếp quản lý tên miền đang phân giải và đưa ra câu trả lời chính thức cuối cùng. **Non-authoritative:** Không trực tiếp quản lý tên miền đó mà trả lời dựa trên **caching** hoặc **forwarder**.',
            tag: 'DNS Server',
          },
          {
            id: 'csc10008-c2-fc26',
            question: 'Chức năng của 6 bản ghi DNS phổ biến nhất: `A`, `AAAA`, `NS`, `CNAME`, `MX`, `PTR`?',
            answer:
              '`A`: Tên miền → IPv4 · `AAAA`: Tên miền → IPv6 · `NS`: Domain → Name Server · `CNAME`: Bí danh → Tên thật · `MX`: Domain → Mail Server · `PTR`: IP → Tên miền (Reverse Lookup).',
            tag: 'DNS Records',
          },
          {
            id: 'csc10008-c2-fc27',
            question: 'Muốn phân giải ngược địa chỉ IP `130.233.154.148` sang tên miền, DNS truy vấn tên miền nào và dùng bản ghi gì?',
            answer:
              'Đảo ngược 4 octet và thêm hậu tố `.in-addr.arpa`: **`148.154.233.130.in-addr.arpa`**, sử dụng bản ghi loại **`PTR`**.',
            tag: 'Reverse DNS',
          },
          {
            id: 'csc10008-c2-fc28',
            question: 'Phân biệt DNS Standard Forwarder, Conditional Forwarder và DNS Delegation.',
            answer:
              '**Standard Forwarder:** chuyển mọi truy vấn ngoài zone sang ISP DNS. **Conditional Forwarder:** chỉ chuyển các truy vấn khớp đuôi tên miền chỉ định (VD `.vn`) sang ISP, còn lại tự hỏi Root. **DNS Delegation:** ủy thác quyền quản lý một subdomain (VD `hanoi.company.com.vn`) cho DNS Server đặt tại chi nhánh đó.',
            tag: 'DNS Deployment',
          },
          {
            id: 'csc10008-c2-fc29',
            question: 'Nêu tên, thứ tự 4 gói tin DHCP DORA, số hiệu cổng UDP và 5 tham số DHCP cấp phát.',
            answer:
              'Thứ tự: **`Discover` → `Offer` → `Request` → `ACK`**. Cổng: **UDP `67` (Server)** và **UDP `68` (Client)**. 5 tham số cấp phát: **IP Address, Subnet Mask, Default Gateway, DNS Server IP, Lease Time**.',
            tag: 'DHCP DORA',
          },
          {
            id: 'csc10008-c2-fc30',
            question: 'Ý nghĩa 3 trường `yiaddr`, `chaddr`, `giaddr` trong gói DHCP và hai mốc gia hạn $T_1, T_2$?',
            answer:
              '`yiaddr`: IP cấp cho Client · `chaddr`: địa chỉ MAC của Client · `giaddr`: IP của **DHCP Relay Agent** (chuyển gói Broadcast DHCP qua Router sang subnet khác). Gia hạn: **$T_1 = 50\\%$ Lease Time** (Unicast Renew) và **$T_2 = 87.5\\%$ Lease Time** (Broadcast Rebind).',
            tag: 'DHCP Fields',
          },
          {
            id: 'csc10008-c2-fc31',
            question: 'Tổ chức **ICANN** có vai trò gì đối với DNS và Internet? Phân biệt ngắn với IETF và IEEE.',
            answer:
              '**ICANN** (*Internet Corporation for Assigned Names and Numbers*) điều phối **hệ thống tên miền toàn cầu** (Root DNS, cấp phép TLD `.com/.org/.edu...`, hệ thống registrar) và **phân bổ không gian địa chỉ IP** thông qua 5 RIRs. *(Khác với **IETF/RFC** chuẩn hóa giao thức Internet và **IEEE** chuẩn hóa Ethernet 802.3 / VLAN 802.1Q.)*',
            tag: 'ICANN [Trọng tâm KTHP]',
          },
        ],
      },
    ],
  },
];
