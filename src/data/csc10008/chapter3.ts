import type { Chapter } from '../../types/exam';

export const csc10008Part3Chapters: Chapter[] = [
  {
    id: 'CSC10008-c3',
    number: 3,
    title: 'Tầng Giao vận (Transport Layer): UDP, RDT, TCP & Kiểm soát tắc nghẽn',
    topics: [
      // =========================================================================
      // TOPIC 1: Services, Mux/Demux & UDP (1's Complement Checksum)
      // =========================================================================
      {
        id: 'CSC10008-c3-t1',
        title: 'Dịch vụ Tầng Giao vận, Dồn/Phân kênh (Mux/Demux) & Giao thức UDP (Checksum 1-bù)',
        summary:
          'Vai trò truyền thông logic giữa các tiến trình (process-to-process) của tầng Giao vận, phân biệt với tầng Mạng, cơ chế dồn/phân kênh UDP 2-tuple vs TCP 4-tuple, cấu trúc UDP header 8 byte (RFC 768), lý do ứng dụng chọn UDP và thuật toán tính Internet Checksum 16-bit bù 1 theo slide bài giảng HCMUS (06 - Transport Layer) và Kurose–Ross (Chapter 3, 8th ed.).',
        keywords: [
          'transport layer',
          'tầng giao vận',
          'tầng vận chuyển',
          'multiplexing',
          'demultiplexing',
          'dồn kênh',
          'phân kênh',
          'udp',
          'rfc 768',
          '2-tuple',
          '4-tuple',
          'udp header',
          '8 byte',
          'checksum',
          '1s complement',
          'bù 1',
          'wraparound carry',
          'port',
          'socket',
          'best-effort',
          'dns',
          'snmp',
          'tftp',
          'http/3',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Dịch vụ Tầng Giao vận (Transport Layer) & Phân biệt với Tầng Mạng (Slides VN 2–3, Kurose–Ross 3.1)',
            items: [
              '**Kênh truyền logic đầu cuối (Logical end-to-end communication):** Tầng Giao vận cung cấp giao tiếp logic giữa các **tiến trình (processes)** chạy trên các máy chủ khác nhau; ngược lại, tầng Mạng (Network Layer) chỉ cung cấp giao tiếp logic giữa các **máy chủ (hosts)**.',
              '**Vị trí triển khai:** Giao thức tầng Giao vận chỉ chạy trên các **hệ thống đầu cuối (end systems)**, **KHÔNG** chạy trên các router lõi mạng.',
              '**Phía gửi (Sender):** Nhận thông điệp (message) từ tầng Ứng dụng, chia thành các **segment** (phân đoạn), gắn header tầng Giao vận rồi chuyển xuống tầng Mạng.',
              '**Phía nhận (Receiver):** Nhận các segment từ tầng Mạng, tách bỏ header, lắp ghép lại thành thông điệp ứng dụng và giao lên tầng Ứng dụng qua **socket**.',
              '**Hai giao thức chuẩn trên Internet:** **TCP** (tin cậy, đúng thứ tự, hướng kết nối, kiểm soát luồng & tắc nghẽn) và **UDP** (không tin cậy, không đảm bảo thứ tự, không kết nối — mở rộng tối thiểu của IP best-effort).',
              '**Dịch vụ KHÔNG được cả TCP lẫn UDP đảm bảo (Bẫy trắc nghiệm rất hay ra!):** Cả TCP và UDP đều **KHÔNG đảm bảo độ trễ (delay guarantees)** và **KHÔNG đảm bảo băng thông tối thiểu (bandwidth guarantees)**.',
            ],
          },
          {
            type: 'bullets',
            title: '2. Dồn kênh (Multiplexing) & Phân kênh (Demultiplexing) (Kurose–Ross 3.2)',
            items: [
              '**Dồn kênh (Multiplexing — tại bên gửi):** Thu thập dữ liệu từ nhiều socket của các tiến trình ứng dụng, đóng gói thêm header tầng Giao vận (chứa `Source Port` 16-bit và `Destination Port` 16-bit, giá trị $0$ đến $65535$) để tạo segment gửi xuống tầng Mạng.',
              '**Phân kênh (Demultiplexing — tại bên nhận):** Đọc thông tin header (số hiệu cổng và địa chỉ IP) để giao segment nhận được vào **đúng socket** của tiến trình đích.',
              '**Phân kênh không kết nối — UDP (2-tuple):** Một UDP socket được định danh duy nhất bởi bộ **2 thành phần**: `(dest IP, dest port)`. Nếu hai UDP datagram có **IP nguồn hoặc Port nguồn khác nhau**, nhưng **cùng `(dest IP, dest port)`**, chúng sẽ được giao vào **CÙNG MỘT socket** tại máy nhận! (Địa chỉ `src IP` và `src port` được giữ lại làm "địa chỉ hồi âm" khi server gửi trả).',
              '**Phân kênh hướng kết nối — TCP (4-tuple):** Một TCP connection socket được định danh duy nhất bởi bộ **4 thành phần**: `(src IP, src port, dest IP, dest port)`. Web Server lắng nghe tại cổng 80 có thể phục vụ đồng thời nhiều client (hoặc nhiều tab trình duyệt từ cùng một máy client nhờ khác `src port` tạm thời) bằng các **connection socket riêng biệt** nhờ bộ 4 này.',
            ],
          },
          {
            type: 'diagram',
            title: 'So sánh Phân kênh UDP (2-tuple) và TCP (4-tuple) tại Server',
            mermaid: `flowchart TD
    subgraph UDP["UDP Demux: 2-tuple (destIP, destPort)"]
      direction LR
      U1["Client A (srcPort 5001 -> dstPort 53)"] --> US["1 UDP Socket duy nhat (Port 53)"]
      U2["Client B (srcPort 6002 -> dstPort 53)"] --> US
    end
    subgraph TCP["TCP Demux: 4-tuple (srcIP, srcPort, dstIP, dstPort)"]
      direction LR
      T1["Client A (IP_A, 5001 -> IP_S, 80)"] --> TS1["TCP Socket 1 (Client A)"]
      T2["Client B (IP_B, 5001 -> IP_S, 80)"] --> TS2["TCP Socket 2 (Client B)"]
    end`,
          },
          {
            type: 'table',
            title: 'Bảng so sánh tổng quát Giao thức UDP và TCP (Slide VN 66–70 & Kurose–Ross)',
            headers: ['Tiêu chí', 'UDP (User Datagram Protocol — RFC 768)', 'TCP (Transmission Control Protocol — RFC 793)'],
            rows: [
              ['**Mô hình kết nối**', 'Không kết nối (*Connectionless*), không handshaking', 'Hướng kết nối (*Connection-oriented*), bắt tay 3 bước'],
              ['**Định danh Socket (Demux)**', 'Bộ **2-tuple**: `(dest IP, dest port)`', 'Bộ **4-tuple**: `(src IP, src port, dest IP, dest port)`'],
              ['**Kích thước Header**', 'Cố định **8 byte** (4 trường $\\times$ 16 bit)', 'Tối thiểu **20 byte** (tối đa 60 byte nếu có Options)'],
              ['**Độ tin cậy & Thứ tự**', 'Không đảm bảo (*best-effort*): gói có thể mất, sai thứ tự', 'Tin cậy, đúng thứ tự (*reliable, in-order byte stream*)'],
              ['**Kiểm soát luồng / tắc nghẽn**', 'Không có (ứng dụng tự kiểm soát tốc độ gửi)', 'Có đầy đủ **Flow Control** (`rwnd`) & **Congestion Control** (`cwnd`)'],
              ['**Phát hiện lỗi**', 'Checksum 16-bit bù 1 (tùy chọn ở IPv4, bắt buộc ở IPv6)', 'Checksum 16-bit bù 1 (bắt buộc) + ACK + Retransmission'],
              ['**Ứng dụng tiêu biểu**', 'DNS (53), DHCP (67/68), SNMP (161), TFTP (69), VoIP, Streaming, Game, **HTTP/3 (QUIC)**', 'HTTP/1.1–2 (80), HTTPS (443), FTP (20/21), SMTP (25), POP3 (110), IMAP (143), SSH (22)'],
            ],
          },
          {
            type: 'bullets',
            title: '3. Giao thức UDP (RFC 768): Cấu trúc Header 8 Byte & Lý do sử dụng (Slides VN 66–70)',
            items: [
              '**Đặc điểm cốt lõi (Slide VN 66):** Dịch vụ "nỗ lực" (*best-effort*) để truyền nhanh; gói tin UDP có thể bị **mất** hoặc **đến không đúng thứ tự**; mỗi gói tin UDP được xử lý độc lập, **không lưu trạng thái kết nối** ở bên gửi/nhận.',
              '**Cấu trúc UDP Segment Header = 8 byte cố định (Slide VN 67):** gồm đúng 4 trường, mỗi trường **16 bit (2 byte)**: `Source Port #`, `Dest Port #`, `Length`, `Checksum`, theo sau là `Application data (message)`.',
              '**Ý nghĩa trường `Length` (16 bit):** Chiều dài toàn bộ gói tin UDP tính bằng byte, **BAO GỒM CẢ 8 BYTE HEADER**! Do đó $\\text{Length} = 8 + \\text{PayloadBytes}$ (tối thiểu 8 byte, tối đa $2^{16}-1 = 65535$ byte).',
              '**4 lý do ứng dụng chọn UDP (Slide VN 69):** (1) **Không thiết lập kết nối** (không tốn trễ RTT bắt tay); (2) **Đơn giản** (không duy trì trạng thái kết nối, không kiểm soát luồng/tắc nghẽn nên ứng dụng kiểm soát chặt thời điểm gửi); (3) **Header nhỏ (8 byte)**; (4) **Nhanh**.',
              '**Ứng dụng & Truyền tin cậy trên nền UDP (Slides VN 69–70):** Phù hợp ứng dụng đa phương tiện (*multimedia*: chịu lỗi, đòi hỏi tốc độ) và các giao thức hỏi-đáp ngắn (**DNS, SNMP, TFTP**). Nếu cần độ tin cậy trên UDP, **tầng Application tự cài đặt phát hiện và phục hồi lỗi** — ví dụ điển hình là **HTTP/3 (chạy trên QUIC/UDP)**!',
            ],
          },
          {
            type: 'formula',
            title: '4. Quy tắc tính UDP Internet Checksum (Phép cộng bù 1 — 16-bit 1s Complement)',
            formula: String.raw`\begin{aligned}
S &= \left(W_1 + W_2 + \dots + W_m\right)_{\text{1's complement (wraparound carry)}} \\
\text{Checksum} &= \overline{S} = \operatorname{NOT}_{16}(S) \\
\text{Verify at Receiver:}\quad &\left(W_1 + W_2 + \dots + W_m + \text{Checksum}\right)_{\text{1's comp}} \stackrel{?}{=} \texttt{1111 1111 1111 1111}_2
\end{aligned}`,
            condition: String.raw`Mỗi $W_i$ là từ 16 bit. Khi cộng hai từ 16 bit mà có bit nhớ tràn ra ở bit thứ 17 (MSB carry = $1$), phải **cộng vòng (wraparound)** bit $1$ đó vào bit thấp nhất (LSB). Tại bên nhận: kết quả toàn bit $1$ ($\texttt{0xFFFF}$) $\implies$ không phát hiện lỗi; có ít nhất một bit $0$ $\implies$ chắc chắn có lỗi bit!`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ví von "Nhà có 12 đứa trẻ" phân biệt Tầng Mạng và Tầng Giao vận (Kurose–Ross)',
              content:
                '[Gợi ý tư duy] Hãy tưởng tượng hai gia đình ở hai thành phố gửi thư cho nhau: **Dịch vụ bưu điện** chuyển thư từ *ngôi nhà này sang ngôi nhà khác* chính là **Tầng Mạng (Host-to-Host / IP)**. Trong mỗi nhà có một người anh cả (Ann/Bill) đi gom thư của các em bỏ vào hòm thư (**Multiplexing**) và nhận thư bưu điện rồi phát tận tay đúng từng em dựa vào tên người nhận (**Demultiplexing**) — đó chính là **Tầng Giao vận (Process-to-Process / Port)**!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao bên nhận cộng luôn Checksum lại ra toàn bit 1 (`1111...1111`)?',
              content:
                '[Gợi ý tư duy] Bởi vì $\\text{Checksum}$ chính là phép đảo bit của tổng $S$ ($0 \\leftrightarrow 1$). Ở từng cột bit, một bên là $0$ thì bên kia là $1$ (và ngược lại), nên khi cộng $S + \\overline{S}$ từng cột đều ra đúng $0+1=1$ mà không phát sinh bit nhớ — kết quả luôn là `1111 1111 1111 1111`. Tuy nhiên, **Checksum chỉ là lưới lọc yếu**: nếu ở cùng một vị trí cột bit, một từ bị lật $0 \\to 1$ và một từ khác bị lật $1 \\to 0$ thì tổng không đổi và lỗi **không bị phát hiện**!',
            },
          ],
          derivations: [
            {
              type: 'code',
              title: 'Minh họa từng bước tính UDP Checksum 16-bit có tràn bit nhớ (Wraparound Carry)',
              language: 'text',
              code: `Giả sử có 2 từ 16-bit cần tính UDP Checksum:
  W1 = 1110 0110 0110 0110   (0xE666)
+ W2 = 1101 0101 0101 0101   (0xD555)
--------------------------------------
Tổng thô (17 bit):
   1   1011 1011 1011 1011   <-- bit tràn MSB = 1!

Bước Wraparound (cộng vòng bit tràn vào LSB):
       1011 1011 1011 1011
+                        1
--------------------------------------
  S  = 1011 1011 1011 1100   (0xBBBC)

Bước Bù 1 (đảo toàn bộ bit 0 <-> 1) để ra Checksum:
  Checksum = 0100 0100 0100 0011   (0x4443)

Kiểm tra tại Bên nhận (cộng S + Checksum):
       1011 1011 1011 1100
+      0100 0100 0100 0011
--------------------------------------
  Kq = 1111 1111 1111 1111   --> Toàn bit 1: KHÔNG phát hiện lỗi!`,
            },
          ],
          patterns: [
            {
              signal: 'Đề hỏi số lượng socket được tạo trên server khi có $k$ client cùng gửi gói tới 1 cổng (VD: cổng 53 UDP hoặc cổng 80 TCP).',
              method: 'Nếu **UDP**: chỉ cần **1 socket duy nhất** (định danh 2-tuple `(dest IP, dest port)`). Nếu **TCP**: cần **1 welcoming socket + $k$ connection socket** (mỗi kết nối định danh bởi 4-tuple `(src IP, src port, dest IP, dest port)`).',
              note: 'Nếu đề hỏi 2 tab trình duyệt từ CÙNG 1 máy client mở tới cùng 1 Web Server: vẫn là 2 TCP socket riêng vì `src port` khác nhau!',
            },
            {
              signal: 'Đề cho 2 hoặc 3 chuỗi 16-bit nhị phân, yêu cầu tìm UDP Checksum.',
              method: 'Cộng lần lượt từng cặp 16-bit từ phải sang trái → nếu tràn ra bit thứ 17 thì **cộng thêm 1 vào bit cuối cùng (LSB)** → sau khi cộng hết các từ, **đảo tất cả 16 bit (`0 ↔ 1`)**.',
              note: 'Mẹo loại trừ trắc nghiệm cực nhanh: kiểm tra 4 bit cuối (LSB) trước để loại ngay 2–3 đáp án sai, rồi mới cộng toàn bộ 16 bit!',
            },
            {
              signal: 'Đề hỏi kích thước phần dữ liệu (payload) từ trường `Length` của UDP header, hoặc hỏi dịch vụ mà TCP/UDP đảm bảo.',
              method: String.raw`Dùng $\text{Payload} = \text{UDP Length} - 8\text{ byte}$. Loại ngay mọi phương án nói TCP hoặc UDP "đảm bảo băng thông tối thiểu" hay "đảm bảo độ trễ tối đa".`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c3-ex1',
            title: 'Phân kênh (Demultiplexing): UDP 2-tuple vs TCP 4-tuple trên cùng Server',
            difficulty: 'basic',
            problem:
              'Một máy chủ Web (IP `192.168.10.5`) đang chạy đồng thời dịch vụ HTTP (TCP cổng `80`) và dịch vụ DNS (UDP cổng `53`). Hai máy khách độc lập `Host A` (`10.0.0.1`) và `Host B` (`10.0.0.2`) cùng gửi truy vấn DNS từ cổng nguồn `5000` tới cổng `53`, đồng thời cùng mở kết nối HTTP từ cổng nguồn `5000` tới cổng `80`. Phát biểu nào sau đây **ĐÚNG** về cách máy chủ phân kênh (demultiplexing)?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Cả gói DNS từ `Host A` và `Host B` đi vào **cùng 1 UDP socket**; còn lưu lượng HTTP từ `Host A` và `Host B` đi vào **2 TCP connection socket khác nhau**.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Cả DNS và HTTP đều tạo **2 socket riêng biệt** tại máy chủ vì `Host A` và `Host B` có địa chỉ IP nguồn khác nhau.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Vì cả hai máy khách đều dùng chung cổng nguồn `5000` và cùng gửi tới cổng `80`, máy chủ sẽ gộp lưu lượng HTTP vào **cùng 1 TCP socket**.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Tầng Giao vận trên các router trung gian sẽ đọc số hiệu cổng `53` và `80` để chuyển gói tin vào đúng socket trên máy chủ.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              '[Gợi ý tư duy] Nhớ quy tắc vàng: **UDP = 2-tuple `(dst IP, dst port)`**, **TCP = 4-tuple `(src IP, src port, dst IP, dst port)`**.',
              'Loại ngay D: Router lõi chỉ xử lý đến tầng 3 (Network/IP), không thực hiện demultiplexing tầng Giao vận.',
              'Loại C: Dù `src port = 5000` trùng nhau, `src IP` của `Host A` (`10.0.0.1`) và `Host B` (`10.0.0.2`) khác nhau nên 4-tuple của TCP hoàn toàn khác nhau.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: A',
                items: [
                  '**Với dịch vụ DNS (UDP cổng 53):** UDP socket chỉ định danh bằng cặp 2-tuple `(dest IP, dest port) = (192.168.10.5, 53)`. Cả hai datagram từ `Host A` và `Host B` có cùng đích `(192.168.10.5, 53)` nên cùng được chuyển vào **1 UDP socket duy nhất**.',
                  '**Với dịch vụ HTTP (TCP cổng 80):** TCP socket định danh bằng bộ 4-tuple `(src IP, src port, dest IP, dest port)`.',
                  'Kết nối của `Host A`: `(10.0.0.1, 5000, 192.168.10.5, 80)`. Kết nối của `Host B`: `(10.0.0.2, 5000, 192.168.10.5, 80)`. Vì khác `src IP`, hệ điều hành máy chủ định tuyến chúng tới **2 TCP connection socket hoàn toàn tách biệt**.',
                  '**Kết luận:** Chọn **A**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm tưởng hai client dùng cùng số hiệu cổng nguồn (ví dụ đều là `5000`) sẽ bị xung đột TCP — thực tế 4-tuple vẫn khác nhau ở trường `src IP`!',
              'Quên rằng tầng Giao vận chỉ tồn tại ở end-systems, không có ở router.',
            ],
          },
          {
            id: 'csc10008-c3-ex2',
            title: 'Tính toán UDP Internet Checksum 16-bit (3 từ nhị phân có wraparound carry)',
            difficulty: 'medium',
            problem:
              'Cho 3 từ 16-bit của một gói tin UDP (bài toán chuẩn Kurose–Ross mục 3.3.2): $W_1 = \\texttt{0110 0110 0110 0000}$, $W_2 = \\texttt{0101 0101 0101 0101}$, $W_3 = \\texttt{1000 1111 0000 1100}$. Giá trị **UDP Checksum** 16-bit gửi kèm trong header là bao nhiêu?',
            mcqOptions: [
              {
                label: 'A',
                text: '`0100 1010 1100 0010`',
                isCorrect: false,
              },
              {
                label: 'B',
                text: '`1011 0101 0011 1101`',
                isCorrect: true,
              },
              {
                label: 'C',
                text: '`1011 0101 0011 1110`',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '`0100 1010 1100 0001`',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Bước 1: Cộng $W_1 + W_2$ theo nhị phân 16-bit (kiểm tra xem có tràn bit thứ 17 không).',
              'Bước 2: Lấy kết quả cộng tiếp với $W_3$; nếu sinh bit nhớ tràn ra ngoài 16 bit thì **cộng vòng (+1 vào LSB)**.',
              'Bước 3: **Đảo toàn bộ 16 bit (`0 ↔ 1`)** để thu được Checksum (chú ý đừng quên bước đảo bit — bẫy đáp án A!).',
            ],
            solutionSteps: [
              {
                type: 'code',
                title: 'Chi tiết phép cộng bù 1 (1s Complement) — Đáp án đúng: B',
                language: 'text',
                code: `Bước 1: Cộng W1 + W2
    W1    = 0110 0110 0110 0000
  + W2    = 0101 0101 0101 0101
  ------------------------------
  W1 + W2 = 1011 1011 1011 0101   (Không tràn bit 17)

Bước 2: Cộng (W1 + W2) + W3
            1011 1011 1011 0101
  + W3    = 1000 1111 0000 1100
  ------------------------------
  Tổng    = 1 0100 1010 1100 0001  <-- Tràn MSB carry = 1!

Bước 3: Cộng vòng bit tràn (Wraparound Carry) vào LSB:
            0100 1010 1100 0001
  +                           1
  ------------------------------
  S       = 0100 1010 1100 0010

Bước 4: Lấy bù 1 (đảo toàn bộ 16 bit 0 <-> 1):
  Checksum = 1011 0101 0011 1101   --> Chọn đáp án B!

Kiểm chứng tại bên nhận:
  S + Checksum = 0100 1010 1100 0010 + 1011 0101 0011 1101 = 1111 1111 1111 1111 (Hợp lệ!)`,
              },
            ],
            pitfalls: [
              '**Bẫy đáp án A:** Quên lấy bù 1 (đảo bit) ở bước cuối cùng.',
              '**Bẫy đáp án C:** Quên cộng vòng bit tràn (wraparound carry `+1` vào LSB) rồi mới đảo bit (`0100 1010 1100 0001` đảo thành `1011 0101 0011 1110` — sai ở 2 bit cuối!).',
            ],
          },
          {
            id: 'csc10008-c3-ex3',
            title: 'Trường Length trong UDP Header & Các dịch vụ không được đảm bảo',
            difficulty: 'basic',
            problem:
              'Một truy vấn DNS tạo ra thông điệp ứng dụng dài $512\\text{ byte}$ và được đóng gói vào một UDP datagram (RFC 768). Giá trị ghi trong trường `Length` của UDP header là bao nhiêu và khẳng định nào sau đây là **ĐÚNG** về UDP?',
            mcqOptions: [
              {
                label: 'A',
                text: '`Length = 512` byte; UDP đảm bảo thứ tự gói tin nhưng không kiểm soát tắc nghẽn.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: '`Length = 520` byte; UDP không thiết lập kết nối, có header cố định 8 byte và không đảm bảo gói tin đến đích.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: '`Length = 532` byte; UDP sử dụng header 20 byte giống TCP nhưng bỏ qua bắt tay 3 bước.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '`Length = 520` byte; UDP đảm bảo độ trễ tối đa cho các ứng dụng đa phương tiện (VoIP, streaming).',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Nhớ Slide VN 67: trường `Length` trong UDP header tính chiều dài toàn bộ segment **BAO GỒM CẢ HEADER 8 BYTE**.',
              String.raw`Tính nhanh: $\text{Length} = 512 + 8 = 520\text{ byte}$ → loại ngay A ($512$) và C ($532$ là nhầm header 20 byte của TCP).`,
              'So sánh B và D: loại ngay D vì **cả UDP lẫn TCP đều không đảm bảo độ trễ (delay guarantee)**!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                items: [
                  String.raw`Header UDP có kích thước cố định $4 \times 16\text{ bit} = 64\text{ bit} = 8\text{ byte}$.`,
                  String.raw`Theo Slide VN 67 (*"Chiều dài gói tin (tính cả header)"*): $\text{Length} = 8 + 512 = 520\text{ byte}$.`,
                  'UDP là giao thức hướng không kết nối (*connectionless*), dịch vụ *best-effort*: không bắt tay, không kiểm soát luồng/tắc nghẽn, không đảm bảo độ tin cậy, thứ tự, độ trễ hay băng thông.',
                  '**Kết luận:** Chọn **B**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm `Length` chỉ tính phần payload ($512$) mà quên cộng $8$ byte header UDP.',
              'Thấy UDP hay dùng cho VoIP/streaming nên hiểu nhầm UDP "đảm bảo độ trễ thấp" — thực tế UDP chỉ **giảm overhead** (không bắt tay, không chờ retransmit), hoàn toàn không có cơ chế cam kết độ trễ tối đa.',
            ],
          },
          {
            id: 'csc10008-c3-ex4',
            title: '[Gợi ý tư duy] Hạn chế của UDP Checksum & Truyền tin cậy trên nền UDP',
            difficulty: 'medium',
            problem:
              '[Gợi ý tư duy] Trong quá trình truyền một gói tin UDP, tại bên nhận kết quả phép cộng bù 1 của tất cả các từ 16-bit (bao gồm cả trường Checksum) thu được đúng `1111 1111 1111 1111`. Kết luận nào sau đây là **CHÍNH XÁC NHẤT**?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Gói tin chắc chắn 100% không bị lỗi bất kỳ bit nào trong quá trình truyền.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Không phát hiện thấy lỗi bit, nhưng vẫn có thể đã xảy ra nhiều lỗi bit triệt tiêu nhau (ví dụ hai từ bị lật ngược chiều $0 \\to 1$ và $1 \\to 0$ ở cùng một vị trí cột bit).',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'UDP sẽ tự động yêu cầu bên gửi truyền lại gói tin nếu phát hiện lỗi bit ở tầng Giao vận.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Mọi ứng dụng muốn truyền dữ liệu tin cậy đều bắt buộc dùng TCP, không thể chạy trên UDP.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              '[Gợi ý tư duy] Phản xạ bẫy chữ tuyệt đối ("chắc chắn 100%", "bắt buộc"): Checksum cộng bù 1 có khả năng bỏ sót lỗi khi hai bit sai ở cùng cột triệt tiêu tổng.',
              'Kiểm tra C: UDP **không** có cơ chế tự truyền lại (retransmission) khi phát hiện lỗi — nó chỉ loại bỏ gói lỗi hoặc báo lên tầng ứng dụng.',
              'Kiểm tra D: Sai theo Slide VN 69 (*"Truyền thông tin cậy qua UDP: Tầng application phát hiện và phục hồi lỗi — ví dụ HTTP/3 / QUIC"*).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                items: [
                  'Xét ví dụ 2 từ 4-bit đơn giản: `0101 + 1010 = 1111`. Nếu bit cuối của từ 1 lật $1 \\to 0$ (`0100`) và bit cuối của từ 2 lật $0 \\to 1$ (`1011`), tổng mới vẫn là `0100 + 1011 = 1111` — Checksum **không phát hiện được**!',
                  'Do đó kết quả toàn bit `1` chỉ có nghĩa là **không phát hiện ra lỗi**, chứ không đảm bảo tuyệt đối 100% không có lỗi bit.',
                  'Ngoài ra, ứng dụng hoàn toàn có thể tự xây dựng độ tin cậy ở tầng Application trên nền UDP (như QUIC / HTTP/3).',
                  '**Kết luận:** Chọn **B**.',
                ],
              },
            ],
            pitfalls: [
              'Đánh đồng "không phát hiện lỗi" với "chắc chắn 100% không có lỗi bit".',
              'Nhầm rằng UDP có thể sửa lỗi hoặc tự truyền lại gói tin khi Checksum sai.',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt rõ: Tầng Mạng = Host-to-Host (IP); Tầng Giao vận = Process-to-Process (Port), chỉ chạy ở End Systems.',
          'Thuộc lòng bộ định danh phân kênh: UDP = 2-tuple `(dest IP, dest port)`, TCP = 4-tuple `(src IP, src port, dest IP, dest port)`.',
          'Nhớ chính xác 4 trường × 16 bit = 8 byte của UDP Header và `Length` luôn bao gồm cả 8 byte header.',
          'Tính thành thạo UDP Checksum 16-bit: cộng nhị phân → cộng vòng bit tràn (wraparound carry) → đảo toàn bộ 16 bit (bù 1).',
          'Biết 4 lý do dùng UDP (không bắt tay, đơn giản/không trạng thái, header 8 B, nhanh) và các ứng dụng tiêu biểu: DNS, SNMP, TFTP, DHCP, VoIP, HTTP/3 (QUIC).',
          'Tránh bẫy: Cả TCP và UDP đều KHÔNG đảm bảo độ trễ tối đa và băng thông tối thiểu.',
        ],
        flashcards: [
          {
            id: 'csc10008-c3-fc1',
            question: 'Sự khác biệt cốt lõi giữa dịch vụ của Tầng Mạng (Network) và Tầng Giao vận (Transport) là gì?',
            answer:
              'Tầng Mạng cung cấp giao tiếp logic giữa các **máy chủ (hosts)**; Tầng Giao vận cung cấp giao tiếp logic giữa các **tiến trình (processes)** và chỉ chạy trên các hệ thống đầu cuối (end systems), không chạy trên router.',
            tag: 'Dịch vụ Giao vận',
          },
          {
            id: 'csc10008-c3-fc2',
            question: 'Phân kênh (Demultiplexing) của UDP và TCP sử dụng bộ định danh (tuple) nào?',
            answer:
              '**UDP:** 2-tuple `(dest IP, dest port)` — mọi gói cùng đích đi vào 1 socket. **TCP:** 4-tuple `(src IP, src port, dest IP, dest port)` — mỗi kết nối ứng với 1 socket riêng biệt.',
            tag: 'Mux/Demux',
          },
          {
            id: 'csc10008-c3-fc3',
            question: 'UDP Header dài bao nhiêu byte và gồm những trường nào?',
            answer:
              'Cố định **8 byte** (64 bit), gồm 4 trường × 16 bit: `Source Port`, `Dest Port`, `Length` (chiều dài toàn gói tính cả 8 byte header) và `Checksum`.',
            tag: 'UDP Header',
          },
          {
            id: 'csc10008-c3-fc4',
            question: 'Hai bước dễ quên nhất khi tính UDP Checksum 16-bit tại bên gửi là gì?',
            answer:
              '1. **Wraparound carry:** Nếu phép cộng tràn ra bit thứ 17 (bit nhớ MSB = 1), phải cộng `1` vào bit thấp nhất (LSB). 2. **Bù 1 (1s complement):** Đảo tất cả 16 bit (`0 ↔ 1`) sau khi cộng xong.',
            tag: 'UDP Checksum',
          },
          {
            id: 'csc10008-c3-fc5',
            question: 'Tại bên nhận UDP, kết quả cộng bù 1 (kể cả Checksum) như thế nào thì báo có lỗi bit?',
            answer:
              'Nếu kết quả có **ít nhất một bit `0`** thì chắc chắn có lỗi bit. Nếu toàn bộ là bit `1` (`1111 1111 1111 1111`) thì không phát hiện lỗi (nhưng vẫn có thể sót lỗi nếu 2 bit sai ở cùng cột triệt tiêu nhau).',
            tag: 'UDP Checksum',
          },
          {
            id: 'csc10008-c3-fc6',
            question: 'Hai dịch vụ nào mà CẢ TCP và UDP đều KHÔNG đảm bảo?',
            answer:
              '**Đảm bảo độ trễ (Delay / Timing guarantees)** và **Đảm bảo băng thông tối thiểu (Throughput / Bandwidth guarantees)**.',
            tag: 'Bẫy thi',
          },
          {
            id: 'csc10008-c3-fc7',
            question: 'Làm thế nào để truyền dữ liệu tin cậy qua UDP? Cho ví dụ hiện đại.',
            answer:
              'Tầng **Application** tự cài đặt cơ chế phát hiện, phục hồi lỗi và kiểm soát tắc nghẽn trên nền UDP — ví dụ tiêu biểu là **HTTP/3** sử dụng giao thức **QUIC** trên UDP.',
            tag: 'UDP & HTTP/3',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Reliable Data Transfer (rdt 1.0 -> 3.0) & Pipelining (GBN vs SR)
      // =========================================================================
      {
        id: 'CSC10008-c3-t2',
        title: 'Nguyên lý Truyền dữ liệu Tin cậy (RDT 1.0 → 3.0) & Pipelining (Go-Back-N vs Selective Repeat)',
        summary:
          'Tiến hóa từng bước của giao thức truyền dữ liệu tin cậy Stop-and-Wait (rdt1.0, rdt2.0, rdt2.1, rdt2.2 không NAK, rdt3.0 Alternating-Bit + Timer), công thức hiệu suất kênh truyền U_sender, và cơ chế ống dẫn (Pipelining) so sánh chi tiết Go-Back-N (Slide 3-144) với Selective Repeat cùng giới hạn cửa sổ tránh SR Dilemma.',
        keywords: [
          'rdt',
          'reliable data transfer',
          'rdt1.0',
          'rdt2.0',
          'rdt2.1',
          'rdt2.2',
          'rdt3.0',
          'stop-and-wait',
          'alternating-bit',
          'nak-free',
          'utilization',
          'pipelining',
          'go-back-n',
          'gbn',
          'selective repeat',
          'sr',
          'cumulative ack',
          'individual ack',
          'window size',
          'sr dilemma',
          'expectedseqnum',
        ],
        coreTheory: [
          {
            type: 'table',
            title: '1. Bảng tiến hóa các phiên bản RDT (Stop-and-Wait: rdt1.0 → rdt3.0) (Kurose–Ross 3.4 & MMT.pdf)',
            headers: ['Phiên bản', 'Giả định kênh truyền dưới', 'Cơ chế mới bổ sung', 'Hạn chế / Điểm mấu chốt'],
            rows: [
              [
                '**`rdt1.0`**',
                'Lý tưởng: không lỗi bit, không mất gói',
                'Gửi & nhận trực tiếp (FSM 1 trạng thái mỗi bên)',
                'Không thực tế; không cần phản hồi hay kiểm tra lỗi',
              ],
              [
                '**`rdt2.0`**',
                'Có **lỗi bit** (không mất gói)',
                '**Checksum** (phát hiện lỗi) + **ACK/NAK** (phản hồi) + **Retransmission** (gửi lại)',
                '**Lỗ hổng chí mạng:** Nếu gói `ACK`/`NAK` bị lỗi bit, bên gửi không biết gói trước đã tới chưa → gửi lại gây **trùng lặp gói (duplicate)**!',
              ],
              [
                '**`rdt2.1`**',
                'Có lỗi bit (kể cả gói `ACK`/`NAK`)',
                'Thêm **Sequence Number 1-bit (`0` hoặc `1`)** vào gói dữ liệu; FSM nhân đôi trạng thái (4 trạng thái)',
                'Bên nhận dùng seq# để phát hiện và loại bỏ gói trùng lặp (nhưng vẫn gửi lại ACK cho gói trùng)',
              ],
              [
                '**`rdt2.2`**',
                'Có lỗi bit, **KHÔNG dùng `NAK`** (*NAK-free*)',
                'Chỉ dùng **ACK kèm số thứ tự** gói gần nhất nhận đúng (`ACK 0` / `ACK 1`). Nhận **Duplicate ACK** tại bên gửi tương đương `NAK`!',
                'Đơn giản hóa gói điều khiển; đây là nguyên lý *"chỉ dùng ACK"* được kế thừa trực tiếp trong **TCP**!',
              ],
              [
                '**`rdt3.0`**',
                'Có **CẢ lỗi bit VÀ mất gói** (mất data hoặc mất ACK)',
                'Thêm **Countdown Timer (bộ định thời timeout)** ở bên gửi + seq# `0/1` (*Alternating-Bit Protocol*)',
                'Đúng đắn về mặt chức năng (xử lý được cả *premature timeout*), nhưng **hiệu suất kênh truyền cực thấp** do *Stop-and-Wait*!',
              ],
            ],
          },
          {
            type: 'formula',
            title: '2. Hiệu suất sử dụng kênh của Stop-and-Wait (`rdt3.0`) và Pipelining (Cửa sổ $N$)',
            formula: String.raw`\begin{aligned}
U_{\text{sender}}^{\text{(Stop-and-Wait)}} &= \frac{L/R}{\text{RTT} + L/R} \\
U_{\text{sender}}^{\text{(Pipelined, } N\text{)}} &= \min\!\left(1,\; \frac{N \cdot (L/R)}{\text{RTT} + L/R}\right)
\end{aligned}`,
            condition: String.raw`$L$ là kích thước gói (bit, chú ý $1\text{ byte} = 8\text{ bit}$), $R$ là tốc độ đường truyền (bps), $L/R$ là thời gian truyền $d_{\text{trans}}$, $\text{RTT}$ là thời gian khứ hồi. Để đạt hiệu suất $100\%$, cần $N \ge 1 + \frac{\text{RTT}}{L/R}$.`,
          },
          {
            type: 'bullets',
            title: '3. Nguyên lý Pipelining: Go-Back-N (GBN) & Receiver Extended FSM (Slide Eng 3-144)',
            items: [
              '**Pipelining (Ống dẫn):** Cho phép bên gửi gửi liên tiếp nhiều gói tin đang trên đường truyền (*in-flight*, tối đa $N$ gói chưa được xác nhận) trước khi nhận ACK, nâng hiệu suất lên gấp $N$ lần.',
              '**GBN — Bên gửi (Sender):** Dùng cửa sổ trượt kích thước $N$ (các biến `base`, `nextseqnum`); chỉ duy trì **1 timer duy nhất** cho gói cũ nhất chưa được ACK (`base`). Nhận **Cumulative ACK `ACK(n)`** xác nhận mọi gói có số thứ tự $\\le n$ và trượt `base = n + 1`. Khi **timeout**: gửi lại **TẤT CẢ** các gói từ `base` đến `nextseqnum - 1`!',
              '**GBN — Bên nhận (Slide Eng 3-144: Receiver Extended FSM):** Chỉ cần nhớ duy nhất 1 biến `expectedseqnum`; **KHÔNG có bộ đệm bên nhận (*no receiver buffering!*)**. Nếu gói đến **không đúng thứ tự (out-of-order)** → **HỦY BỎ (discard)** và gửi lại ACK cho gói đúng thứ tự có seq# lớn nhất đã nhận (`expectedseqnum - 1`), tạo ra **Duplicate ACKs**.',
            ],
          },
          {
            type: 'bullets',
            title: '4. Selective Repeat (SR) & Bài toán tiến thoái lưỡng nan (SR Dilemma)',
            items: [
              '**SR — Bên gửi (Sender):** Duy trì **1 timer logic riêng cho TỪNG gói** chưa được ACK trong cửa sổ gửi; nhận **Individual ACK** cho từng gói; khi timer của gói `n` hết hạn, **CHỈ gửi lại duy nhất gói `n`**! Chỉ trượt `send_base` khi gói tại `send_base` được ACK.',
              '**SR — Bên nhận (Receiver):** Có **bộ đệm bên nhận (receiver buffer)** để lưu tạm các gói đến **không đúng thứ tự** nằm trong cửa sổ `[rcv_base, rcv_base + N - 1]` và gửi Individual ACK cho chúng. Khi gói tại `rcv_base` đến, giao cả khối gói liên tiếp lên tầng trên và trượt `rcv_base`.',
              '**Bẫy quan trọng ở SR Receiver:** Nếu nhận gói nằm trong cửa sổ cũ `[rcv_base - N, rcv_base - 1]`, bên nhận **VẪN PHẢI gửi lại ACK** (dù đã giao dữ liệu rồi) — nếu không, `send_base` của bên gửi sẽ kẹt vĩnh viễn!',
              '**SR Dilemma (Nghịch lý kích thước cửa sổ SR):** Với số thứ tự dùng $k$ bit (không gian $2^k$ số hiệu), nếu cửa sổ quá lớn (ví dụ $k=2 \\implies$ seq# `0,1,2,3`, chọn $N=3 > 2^{2-1}=2$), khi toàn bộ ACK của cửa sổ đầu bị mất, bên nhận đã trượt cửa sổ sang `[3, 0, 1]` và không thể phân biệt `pkt 0` sắp tới là **gói MỚI** hay **bản gửi lại của gói `0` CŨ**!',
            ],
          },
          {
            type: 'formula',
            title: '5. Giới hạn kích thước cửa sổ $N$ theo số bit Sequence Number ($k$ bit)',
            formula: String.raw`\begin{aligned}
\text{Go-Back-N (GBN):}\quad & N \le 2^k - 1 \\
\text{Selective Repeat (SR):}\quad & N_{\text{send}} + N_{\text{recv}} \le 2^k \implies N \le 2^{k-1} \;\; (N_{\text{send}} = N_{\text{recv}} = N)
\end{aligned}`,
            condition: String.raw`$k$ là số bit của trường Sequence Number (không gian đánh số gồm $2^k$ giá trị từ $0$ đến $2^k - 1$). Đây là công thức xuất hiện dày đặc nhất trong đề trắc nghiệm Chương 3!`,
          },
          {
            type: 'table',
            title: 'Bảng so sánh chi tiết Go-Back-N (GBN) và Selective Repeat (SR)',
            headers: ['Tiêu chí', 'Go-Back-N (GBN)', 'Selective Repeat (SR)'],
            rows: [
              ['**Loại ACK**', '**Cumulative ACK** (`ACK(n)` xác nhận mọi gói $\\le n$)', '**Individual ACK** (`ACK(n)` chỉ xác nhận riêng gói `n`)'],
              ['**Số lượng Timer (Sender)**', '**1 timer duy nhất** (cho gói cũ nhất chưa ACK `base`)', '**$N$ timer logic** (mỗi gói chưa ACK một timer riêng)'],
              ['**Bộ đệm bên nhận**', '**Không có** (*no receiver buffering* — Slide 3-144)', '**Có bộ đệm** kích thước $N$ (lưu gói đến sai thứ tự)'],
              ['**Xử lý gói đến sai thứ tự**', '**Hủy bỏ (discard)** và gửi lại ACK của gói đúng thứ tự lớn nhất', '**Đệm lại (buffer)** và gửi Individual ACK cho chính gói đó'],
              ['**Hành động khi Timeout**', 'Gửi lại **TẤT CẢ** gói từ `base` đến `nextseqnum - 1`', '**Chỉ gửi lại duy nhất** gói bị timeout'],
              ['**Cửa sổ tối đa ($k$-bit seq#)**', String.raw`$N \le 2^k - 1$`, String.raw`$N \le 2^{k-1}$` + ' (tổng quát ' + String.raw`$N_S + N_R \le 2^k$` + ')'],
            ],
          },
          {
            type: 'diagram',
            title: 'So sánh hành vi khi mất pkt 2 (N = 4): Go-Back-N vs Selective Repeat',
            mermaid: `sequenceDiagram
    participant S as Sender (N=4)
    participant R as Receiver
    Note over S,R: Truong hop 1: Go-Back-N (GBN) - Mat pkt 2
    S->>R: pkt 0, pkt 1 (Den dung thu tu)
    R-->>S: ACK 0, ACK 1
    S-xR: pkt 2 (BI MAT)
    S->>R: pkt 3 (Out-of-order -> HUY BO!)
    R-->>S: ACK 1 (Duplicate ACK)
    S->>R: pkt 4 (Out-of-order -> HUY BO!)
    R-->>S: ACK 1 (Duplicate ACK)
    Note over S: Timeout pkt 2 -> Gui lai TOAN BO 2, 3, 4!
    S->>R: pkt 2, pkt 3, pkt 4
    Note over S,R: Truong hop 2: Selective Repeat (SR) - Mat pkt 2
    S-xR: pkt 2 (BI MAT)
    S->>R: pkt 3 (DEM LAI / buffer)
    R-->>S: ACK 3 (Individual ACK)
    S->>R: pkt 4 (DEM LAI / buffer)
    R-->>S: ACK 4 (Individual ACK)
    Note over S: Timeout pkt 2 -> CHI gui lai pkt 2!
    S->>R: pkt 2 (Giao 2, 3, 4 len tang tren)`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao Stop-and-Wait (`rdt3.0`) lại "lãng phí kinh hoàng" trên đường truyền tốc độ cao?',
              content: String.raw`[Gợi ý tư duy] Hãy xem ví dụ kinh điển trong sách Kurose–Ross: đường truyền $R = 1\text{ Gbps}$, gói $L = 1000\text{ byte} = 8000\text{ bit}$, $\text{RTT} = 30\text{ ms}$. Thời gian đẩy gói lên dây chỉ là $L/R = 8\,\mu\text{s} = 0.008\text{ ms}$, nhưng bên gửi phải "ngồi chơi" chờ trọn $30\text{ ms}$ để ACK quay về! Hiệu suất $U_{\text{sender}} = \frac{0.008}{30.008} \approx 0.027\%$ — mạng $1\text{ Gbps}$ chạy chậm như $267\text{ kbps}$! Pipelining khắc phục bằng cách lấp đầy "đường ống" trong lúc chờ ACK.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo nhớ nhanh công thức cửa sổ GBN vs SR để không bao giờ đảo lộn',
              content: String.raw`[Gợi ý tư duy] Tổng quát của cả hai giao thức đều là $N_{\text{send}} + N_{\text{recv}} \le 2^k$:
- **GBN** không đệm ở bên nhận nên $N_{\text{recv}} = 1 \implies N_{\text{send}} \le 2^k - 1$.
- **SR** đệm đối xứng ở hai bên ($N_{\text{send}} = N_{\text{recv}} = N$) nên $2N \le 2^k \implies N \le 2^{k-1}$ (đúng bằng **một nửa** không gian số thứ tự!).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Kiểm chứng con số kinh điển Kurose–Ross cho `rdt3.0` ($1\\text{ Gbps}$, $\\text{RTT} = 30\\text{ ms}$, $L = 1000\\text{ B}$)',
              formula: String.raw`\begin{aligned}
d_{\text{trans}} &= \frac{L}{R} = \frac{1000 \times 8\text{ bit}}{10^9\text{ bit/s}} = 8 \times 10^{-6}\text{ s} = 0.008\text{ ms} \\
U_{\text{sender}} &= \frac{0.008}{30 + 0.008} \approx 0.0002666 \approx 0.027\% \\
\text{Throughput} &= \frac{8000\text{ bit}}{30.008 \times 10^{-3}\text{ s}} \approx 266.6\text{ kbps}
\end{aligned}`,
              condition: String.raw`Chú ý đổi đơn vị: $L$ từ byte sang bit phải nhân $8$; $R$ tính theo bit/s; $d_{\text{trans}}$ và $\text{RTT}$ phải cùng đơn vị giây (s) hoặc mili-giây (ms).`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho số bit $k$ của trường Sequence Number, hỏi kích thước cửa sổ $N$ tối đa của GBN hoặc SR.',
              method: String.raw`GBN: $N_{\max} = 2^k - 1$. SR: $N_{\max} = 2^{k-1}$ (nếu đề cho $N_{\text{send}}$ và $N_{\text{recv}}$ khác nhau thì kiểm tra $N_{\text{send}} + N_{\text{recv}} \le 2^k$).`,
              note: String.raw`Nếu đề hỏi "giá trị $k$ tối thiểu để dùng cửa sổ $N$": GBN cần $2^k \ge N + 1$; SR cần $2^k \ge 2N$.`,
            },
            {
              signal: 'Đề hỏi cơ chế phân biệt giữa `rdt2.0`, `rdt2.1`, `rdt2.2` và `rdt3.0`.',
              method: 'Ánh xạ từ khóa 1-1: `2.0` = Checksum + ACK/NAK; `2.1` = + Seq# `0/1` (sửa lỗi ACK/NAK hỏng); `2.2` = bỏ NAK (dùng Duplicate ACK); `3.0` = + Countdown Timer (xử lý mất gói).',
            },
            {
              signal: 'Đề cho $L$, $R$, $\\text{RTT}$ và hỏi hiệu suất `rdt3.0` hoặc số gói $N$ tối thiểu để đạt hiệu suất $U_0$.',
              method: String.raw`Bước 1 tính $d_{\text{trans}} = L/R$ (cùng đơn vị ms với RTT). Bước 2 tính $U_1 = \frac{d_{\text{trans}}}{\text{RTT} + d_{\text{trans}}}$. Bước 3 với mục tiêu $U_0$: $N \ge U_0 \cdot \left(1 + \frac{\text{RTT}}{d_{\text{trans}}}\right)$ rồi làm tròn lên ($\lceil \cdot \rceil$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c3-ex5',
            title: 'Tính hiệu suất Stop-and-Wait (`rdt3.0`) và kích thước cửa sổ Pipelining $N$',
            difficulty: 'medium',
            problem:
              'Hai máy chủ truyền dữ liệu qua liên kết có tốc độ $R = 10\\text{ Mbps}$ ($10^7\\text{ bps}$), thời gian khứ hồi $\\text{RTT} = 20\\text{ ms}$, kích thước mỗi gói $L = 1250\\text{ byte}$. Hiệu suất sử dụng kênh $U_{\\text{sender}}$ của `rdt3.0` (Stop-and-Wait) và kích thước cửa sổ nhỏ nhất $N$ để Pipelining đạt hiệu suất $U \\ge 90\\%$ lần lượt là bao nhiêu?',
            mcqOptions: [
              {
                label: 'A',
                text: '$U_{\\text{sender}} \\approx 4.76\\%$ và $N = 19$',
                isCorrect: true,
              },
              {
                label: 'B',
                text: '$U_{\\text{sender}} \\approx 5.00\\%$ và $N = 18$',
                isCorrect: false,
              },
              {
                label: 'C',
                text: '$U_{\\text{sender}} \\approx 4.76\\%$ và $N = 21$',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '$U_{\\text{sender}} \\approx 0.62\\%$ và $N = 145$',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Đổi $L$ sang bit trước: $L = 1250 \\times 8 = 10{,}000\\text{ bit}$.',
              'Tính $d_{\\text{trans}} = L/R = 10^4 / 10^7 = 10^{-3}\\text{ s} = 1\\text{ ms}$.',
              'Nhớ mẫu số là $\\text{RTT} + L/R = 20 + 1 = 21\\text{ ms}$ (đừng quên cộng $L/R$ vào mẫu số — bẫy đáp án B!).',
              'Giải $N / 21 \\ge 0.9 \\implies N \\ge 18.9 \\implies N = 19$ ($N = 21$ là cho $100\\%$, không phải $\\ge 90\\%$!).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lời giải chi tiết — Đáp án đúng: A',
                formula: String.raw`\begin{aligned}
L &= 1250 \times 8 = 10\,000\text{ bit} \\
d_{\text{trans}} &= \frac{L}{R} = \frac{10\,000}{10^7} = 0.001\text{ s} = 1\text{ ms} \\
U_{\text{sender}} &= \frac{L/R}{\text{RTT} + L/R} = \frac{1}{20 + 1} = \frac{1}{21} \approx 4.76\% \\
\frac{N \cdot 1}{21} \ge 0.9 &\iff N \ge 18.9 \implies N_{\min} = 19
\end{aligned}`,
                condition: String.raw`Kiểm tra lại với $N = 19$: $U = 19/21 \approx 90.48\% \ge 90\%$ (còn $N=18$ chỉ đạt $18/21 \approx 85.71\% < 90\%$). Vậy chọn **A**.`,
              },
            ],
            pitfalls: [
              '**Bẫy đáp án D:** Quên nhân $8$ khi đổi $1250\\text{ byte}$ sang bit ($1250 / 10^7 = 0.125\\text{ ms}$ → ra sai $0.62\\%$!).',
              '**Bẫy đáp án B:** Bỏ sót $+ L/R$ ở mẫu số ($1/20 = 5\\%$).',
              '**Bẫy đáp án C:** Tính nhầm $N$ cho hiệu suất $100\\%$ ($N = 21$) thay vì $\\ge 90\\%$ ($N = 19$).',
            ],
          },
          {
            id: 'csc10008-c3-ex6',
            title: 'Giới hạn cửa sổ $N$ với Sequence Number $k$-bit (GBN vs Selective Repeat Dilemma)',
            difficulty: 'basic',
            problem:
              'Một giao thức truyền tin cậy sử dụng trường Sequence Number dài $k = 4\\text{ bit}$ (đánh số từ $0$ đến $15$). Để tránh hoàn toàn lỗi nhầm lẫn giữa gói cũ và gói mới (SR Dilemma / wrap-around ambiguity), kích thước cửa sổ gửi tối đa $N_{\\max}$ của **Go-Back-N (GBN)** và **Selective Repeat (SR)** (với $N_{\\text{send}} = N_{\\text{recv}} = N$) lần lượt là:',
            mcqOptions: [
              {
                label: 'A',
                text: 'GBN: $N_{\\max} = 16$; SR: $N_{\\max} = 8$',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'GBN: $N_{\\max} = 15$; SR: $N_{\\max} = 8$',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'GBN: $N_{\\max} = 15$; SR: $N_{\\max} = 7$',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'GBN: $N_{\\max} = 8$; SR: $N_{\\max} = 15$',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Tính không gian số thứ tự: $2^k = 2^4 = 16$ giá trị (`0` đến `15`).',
              'Áp dụng công thức: GBN là $2^k - 1 = 15$; SR là $2^{k-1} = 2^3 = 8$.',
              'Loại ngay A (GBN không được bằng $2^k = 16$), C (SR là $2^{k-1} = 8$, không trừ 1!), D (đảo ngược GBN và SR).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                formula: String.raw`\begin{aligned}
\text{Space} &= 2^k = 2^4 = 16 \\
N_{\max}^{\text{GBN}} &= 2^k - 1 = 16 - 1 = 15 \\
N_{\max}^{\text{SR}} &= 2^{k-1} = 2^{4-1} = 8 \quad (N_{\text{send}} + N_{\text{recv}} = 8 + 8 = 16 \le 2^4)
\end{aligned}`,
                condition: String.raw`Với $k = 4$, GBN tối đa $15$ gói và SR tối đa $8$ gói. Vậy chọn **B**.`,
              },
            ],
            pitfalls: [
              '**Bẫy đáp án C:** Nhầm công thức SR thành $2^{k-1} - 1 = 7$ — thực tế $N_{\\text{send}} + N_{\\text{recv}} \\le 2^k$ cho phép dấu bằng $8 + 8 = 16$ nên $N_{\\max}^{\\text{SR}} = 8$ là hoàn toàn an toàn!',
              '**Bẫy đáp án A:** Quên trừ $1$ cho GBN ($N = 16$ khiến bên nhận không phân biệt được nếu toàn bộ 16 ACK bị mất).',
            ],
          },
          {
            id: 'csc10008-c3-ex7',
            title: 'Truy vết hành vi mất gói trong Go-Back-N (Slide 3-144) vs Selective Repeat',
            difficulty: 'medium',
            problem:
              'Bên gửi sử dụng kích thước cửa sổ $N = 4$ và gửi liên tiếp 4 gói `pkt 0, pkt 1, pkt 2, pkt 3`. Giả sử `pkt 0` đến nơi nguyên vẹn, **`pkt 1` bị mất trên mạng**, còn `pkt 2` và `pkt 3` đến nơi nguyên vẹn (chưa hết thời gian timeout). Mô tả nào sau đây **ĐÚNG** về phản ứng của bên nhận và bên gửi khi timeout của `pkt 1` xảy ra?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Trong **GBN**, bên nhận hủy bỏ `pkt 2, pkt 3`, gửi hai bản `ACK 0` trùng lặp, và khi timeout bên gửi phát lại **3 gói (`pkt 1, 2, 3`)**; còn trong **SR**, bên nhận đệm `pkt 2, pkt 3`, gửi `ACK 2, ACK 3`, và khi timeout bên gửi **chỉ phát lại `pkt 1`**.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Trong **GBN**, bên nhận đệm tạm `pkt 2, pkt 3` nhưng khi timeout bên gửi vẫn phát lại cả `pkt 1, 2, 3`; còn trong **SR**, bên nhận hủy bỏ `pkt 2, pkt 3`.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Trong **GBN**, bên nhận gửi `ACK 2` và `ACK 3` nhưng không giao lên tầng trên; còn trong **SR**, bên gửi phát lại `pkt 1, 2, 3`.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Cả **GBN** và **SR** đều hủy bỏ `pkt 2, pkt 3` vì không đúng thứ tự, chỉ khác ở việc SR gửi NAK thay cho ACK.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Nhớ Slide Eng 3-144 (*Go-Back-N: receiver extended FSM*): GBN có khẩu hiệu đỏ **"no receiver buffering!"** → `pkt 2, 3` đến sai thứ tự bị **hủy bỏ** và bên nhận phát lại ACK của gói đúng thứ tự lớn nhất (`ACK 0`).',
              'Với SR: bên nhận **có bộ đệm**, lưu tạm `pkt 2, 3` và trả **Individual ACK** (`ACK 2`, `ACK 3`). Khi timer riêng của `pkt 1` hết hạn, bên gửi chỉ gửi lại duy nhất `pkt 1`.',
              'Loại ngay B, C, D vì mô tả ngược cơ chế đệm và loại ACK của GBN/SR.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: A',
                items: [
                  '**Kịch bản Go-Back-N (GBN):** Sau khi nhận `pkt 0`, `expectedseqnum = 1` và bên nhận gửi `ACK 0`. Khi `pkt 1` mất, `pkt 2` và `pkt 3` đến đều khác `expectedseqnum = 1` nên bị **hủy bỏ (discard)**; với mỗi gói sai thứ tự, bên nhận phát lại `ACK 0` (Cumulative ACK cho gói đúng thứ tự cao nhất). Khi timer duy nhất (đặt cho `base = 1`) hết hạn, bên gửi phát lại toàn bộ các gói chưa được ACK trong cửa sổ: **`pkt 1, pkt 2, pkt 3`**.',
                  '**Kịch bản Selective Repeat (SR):** Sau `pkt 0`, `rcv_base = 1`, cửa sổ nhận là `[1, 2, 3, 4]`. Khi `pkt 2` và `pkt 3` đến, cả hai nằm trong cửa sổ nhận nên được **đệm lại (buffer)** và bên nhận gửi **`ACK 2`, `ACK 3`**. Khi timer riêng của `pkt 1` hết hạn, bên gửi **chỉ truyền lại `pkt 1`**; khi `pkt 1` tới, bên nhận giao một lượt `pkt 1, 2, 3` lên tầng ứng dụng.',
                  '**Kết luận:** Chọn **A**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm GBN có bộ đệm bên nhận (thực tế TCP thực thi lai giữa GBN và SR nên thường đệm out-of-order, nhưng **GBN chuẩn Slide 3-144 tuyệt đối KHÔNG đệm**!).',
              'Nhầm SR dùng gói `NAK` — cả GBN và SR trong giáo trình Kurose–Ross đều là giao thức dùng ACK (Cumulative ACK vs Individual ACK).',
            ],
          },
          {
            id: 'csc10008-c3-ex8',
            title: 'Tiến hóa giao thức RDT: Nhận diện chính xác chức năng của `rdt2.1`, `rdt2.2` và `rdt3.0`',
            difficulty: 'basic',
            problem:
              'Trong chuỗi thiết kế giao thức truyền dữ liệu tin cậy `rdt1.0` → `rdt3.0`, phát biểu nào sau đây **ĐÚNG** về sự cải tiến giữa các phiên bản?',
            mcqOptions: [
              {
                label: 'A',
                text: '`rdt2.0` đã sử dụng số thứ tự 1-bit (`0`/`1`) nên xử lý được trường hợp gói `ACK`/`NAK` bị lỗi bit.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: '`rdt2.2` loại bỏ hoàn toàn gói `NAK` bằng cách gắn số thứ tự của gói gần nhất nhận đúng vào gói `ACK`; bên gửi coi **Duplicate ACK** tương đương với `NAK`.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: '`rdt3.0` sử dụng cơ chế Pipelining nên đạt hiệu suất kênh truyền gần $100\\%$ trên liên kết tốc độ cao.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '`rdt2.1` thêm bộ định thời (countdown timer) để phát hiện và khôi phục các gói tin bị mất trên đường truyền.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra nhanh từng mốc: `2.0` chưa có seq# → loại A.',
              '`2.1` thêm seq# 0/1 (chưa có timer!) → loại D.',
              '`3.0` vẫn là Stop-and-Wait (hiệu suất rất thấp, chưa pipelining!) → loại C.',
              '`2.2` là phiên bản NAK-free, chỉ dùng ACK có đánh số và coi Duplicate ACK = NAK → chọn B!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                items: [
                  '**`rdt2.0`** chưa có Sequence Number nên bị lỗi trùng lặp gói khi `ACK`/`NAK` bị hỏng.',
                  '**`rdt2.1`** thêm Sequence Number 1-bit (`0`/`1`) để xử lý lỗi `ACK`/`NAK`, vẫn dùng cả `ACK` và `NAK`, chưa xử lý mất gói.',
                  '**`rdt2.2`** bỏ hẳn `NAK`: bên nhận luôn gửi `ACK` kèm số thứ tự của gói cuối cùng nhận đúng. Nếu bên gửi đang đợi `ACK 1` mà lại nhận `ACK 0` (trùng lặp), nó hiểu `pkt 1` bị lỗi và gửi lại ngay — đúng như ý B.',
                  '**`rdt3.0`** thêm Countdown Timer để xử lý mất gói, nhưng vẫn hoạt động theo kiểu **Stop-and-Wait** nên hiệu suất rất thấp.',
                  '**Kết luận:** Chọn **B**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm `rdt3.0` đã có Pipelining — thực tế `rdt3.0` là phiên bản **Stop-and-Wait** hoàn chỉnh cuối cùng trước khi chuyển sang GBN và SR!',
              'Nhầm vai trò của `rdt2.1` (thêm seq#) với `rdt3.0` (thêm timer).',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc mạch tiến hóa: `rdt1.0` (lý tưởng) → `rdt2.0` (checksum + ACK/NAK) → `rdt2.1` (+ seq# 0/1) → `rdt2.2` (bỏ NAK, dùng dup ACK) → `rdt3.0` (+ timer xử lý mất gói).',
          'Nhớ công thức hiệu suất Stop-and-Wait $U_{\\text{sender}} = \\frac{L/R}{\\text{RTT} + L/R}$ và luôn đổi byte → bit ($\\times 8$).',
          'Phân biệt GBN (Cumulative ACK, 1 timer, KHÔNG đệm bên nhận — Slide 3-144, timeout gửi lại tất cả) vs SR (Individual ACK, $N$ timer, CÓ đệm bên nhận, timeout chỉ gửi lại 1 gói).',
          'Thuộc giới hạn cửa sổ với $k$-bit seq#: GBN $N \\le 2^k - 1$; SR $N \\le 2^{k-1}$ (tránh SR Dilemma).',
          'Biết vì sao SR Receiver vẫn phải gửi lại ACK cho các gói trong cửa sổ cũ `[rcv_base - N, rcv_base - 1]`.',
          'Hiểu `rdt3.0` hoạt động đúng khi có premature timeout (gói trùng bị loại bỏ nhờ seq# 0/1).',
        ],
        flashcards: [
          {
            id: 'csc10008-c3-fc8',
            question: 'Lỗ hổng chí mạng của `rdt2.0` là gì và `rdt2.1` khắc phục bằng cách nào?',
            answer:
              'Trong `rdt2.0`, nếu gói `ACK`/`NAK` bị lỗi bit, bên gửi không biết bên nhận đã nhận đúng dữ liệu chưa; nếu gửi lại sẽ tạo gói trùng lặp. `rdt2.1` khắc phục bằng cách thêm **Sequence Number 1-bit (`0` hoặc `1`)**.',
            tag: 'RDT 2.0 / 2.1',
          },
          {
            id: 'csc10008-c3-fc9',
            question: '`rdt2.2` làm thế nào để hoạt động mà KHÔNG cần gói `NAK`?',
            answer:
              'Bên nhận gửi `ACK` có kèm **số thứ tự của gói gần nhất nhận đúng** (`ACK 0` / `ACK 1`). Khi bên gửi nhận **Duplicate ACK** (ACK trùng số thứ tự cũ), nó hiểu gói hiện tại bị lỗi và truyền lại giống như khi nhận `NAK`.',
            tag: 'RDT 2.2',
          },
          {
            id: 'csc10008-c3-fc10',
            question: '`rdt3.0` bổ sung cơ chế gì so với `rdt2.2` và điểm yếu lớn nhất của nó là gì?',
            answer:
              '`rdt3.0` bổ sung **Countdown Timer (bộ định thời timeout)** để xử lý mất gói tin (data hoặc ACK). Điểm yếu lớn nhất là hiệu suất kênh truyền cực thấp ($U = \\frac{L/R}{\\text{RTT}+L/R}$) vì chạy theo kiểu Stop-and-Wait.',
            tag: 'RDT 3.0',
          },
          {
            id: 'csc10008-c3-fc11',
            question: 'Theo Slide Eng 3-144, bên nhận Go-Back-N (GBN) làm gì khi nhận gói đến KHÔNG đúng thứ tự?',
            answer:
              'GBN **KHÔNG có bộ đệm bên nhận (no receiver buffering)**! Nó **hủy bỏ (discard)** gói sai thứ tự và gửi lại **Cumulative ACK** cho gói đúng thứ tự có số hiệu lớn nhất đã nhận (`expectedseqnum - 1`).',
            tag: 'Go-Back-N',
          },
          {
            id: 'csc10008-c3-fc12',
            question: 'So sánh số lượng Timer và loại ACK của Go-Back-N (GBN) và Selective Repeat (SR).',
            answer:
              '**GBN:** 1 timer duy nhất (cho gói `base`), dùng **Cumulative ACK**. **SR:** Mỗi gói chưa được ACK có 1 timer logic riêng ($N$ timer), dùng **Individual ACK**.',
            tag: 'GBN vs SR',
          },
          {
            id: 'csc10008-c3-fc13',
            question: 'Với trường Sequence Number dài $k$ bit, kích thước cửa sổ tối đa của GBN và SR là bao nhiêu?',
            answer:
              '**GBN:** $N \\le 2^k - 1$. **SR:** $N \\le 2^{k-1}$ (với $N_{\\text{send}} = N_{\\text{recv}} = N$; tổng quát $N_{\\text{send}} + N_{\\text{recv}} \\le 2^k$).',
            tag: 'Window Bound',
          },
          {
            id: 'csc10008-c3-fc14',
            question: 'Hiện tượng "Selective Repeat Dilemma" xảy ra khi nào?',
            answer:
              'Xảy ra khi $N_{\\text{send}} + N_{\\text{recv}} > 2^k$ (ví dụ $k = 2$, $N = 3$). Nếu toàn bộ ACK cửa sổ đầu bị mất, bên nhận đã trượt cửa sổ sang vòng mới và không thể phân biệt gói `pkt 0` sắp tới là **gói mới** hay **bản gửi lại của gói cũ**.',
            tag: 'SR Dilemma',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: TCP Structure, Seq/Ack, RTT Estimation, Flow Control & Connection Mgmt
      // =========================================================================
      {
        id: 'CSC10008-c3-t3',
        title: 'Giao thức TCP: Cấu trúc Segment, Số học Seq/Ack, Ước lượng RTT, Kiểm soát Luồng & Quản lý Kết nối',
        summary:
          'Trọng tâm KTHP giao thức TCP (RFC 793 & MMT.pdf tr. 21–22): cấu trúc đầy đủ TCP Header 20 byte (Source/Dest Port, Seq, Ack, Header Length/Data Offset, Reserved, 6 cờ URG/ACK/PSH/RST/SYN/FIN, Receive Window rwnd, Checksum, Urgent Data Pointer, Options), số học byte-stream Seq/Ack, FSM bên gửi đơn giản (Slide 3-145), ước lượng RTT/DevRTT/TimeoutInterval (EWMA), Fast Retransmit (3 Duplicate ACKs), kiểm soát luồng (rwnd), bắt tay 3 bước (SYN → SYN-ACK → ACK) và đóng kết nối 4 bước (FIN/ACK) kèm vòng đời Client TIME_WAIT (Slide VN 60 & Slide Eng 3-147).',
        keywords: [
          'tcp',
          'tcp header',
          '20 byte',
          'data offset',
          'header length',
          'reserved',
          'urgent pointer',
          'options',
          'mss',
          'sequence number',
          'acknowledgment number',
          'byte stream',
          'cumulative ack',
          'syn',
          'ack',
          'fin',
          'rst',
          'psh',
          'urg',
          'estimatedrtt',
          'devrtt',
          'timeoutinterval',
          'ewma',
          'fast retransmit',
          '3 duplicate acks',
          'flow control',
          'rwnd',
          '3-way handshake',
          '4-way teardown',
          'time_wait',
          'syn flood',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. [Trọng tâm KTHP] Đặc trưng của TCP & Cấu trúc TCP Segment Header 20 Byte (MMT.pdf tr. 21–22 & Slide VN p.24–25)',
            items: [
              String.raw`**Đặc trưng tổng quan:** Điểm-tới-điểm (*point-to-point*: 1 bên gửi – 1 bên nhận); **dòng byte tin cậy, đúng thứ tự (*reliable, in-order byte stream*)** không có ranh giới thông điệp; **pipelined**; **song công toàn phần (*full-duplex*)**; kích thước dữ liệu ứng dụng tối đa trong một segment là **MSS** (*Maximum Segment Size* — không bao gồm TCP/IP header; ví dụ Ethernet MTU $1500\text{ B} - 20\text{ B IP} - 20\text{ B TCP} = 1460\text{ B}$).`,
              String.raw`**Kích thước TCP Header:** **Tối thiểu 20 byte** (` + '`160 bit = 5 hàng × 32 bit`' + String.raw`, khi không có ` + '`Options`' + String.raw` — ghi chú nhấn mạnh *"phải nhớ — Tối thiểu: 20 byte"* trên slide HCMUS!) và **tối đa 60 byte**. Do trường ` + '`Header Length (Data Offset)`' + String.raw` dài **4 bit** đếm theo đơn vị **từ 32-bit (4 byte)**: giá trị ` + '`5`' + String.raw` $\Rightarrow 5 \times 4 = 20\text{ B}$; nếu có $12\text{ B}$ ` + '`Options`' + String.raw` thì tổng $32\text{ B} \Rightarrow$ ` + '`Header Length = 8`' + String.raw`; tối đa ` + '`15`' + String.raw` $\Rightarrow 15 \times 4 = 60\text{ B}$ (` + '`Options`' + String.raw` dài $0\text{--}40\text{ byte}$).`,
            ],
          },
          {
            type: 'table',
            title: '1a. [Trọng tâm KTHP] Bảng đầy đủ các trường của TCP Segment Header 20 Byte + Options (MMT.pdf tr. 21–22)',
            headers: ['Vị trí (Hàng 32-bit)', 'Tên trường (Field)', 'Độ dài', 'Chức năng cốt lõi (Phải thuộc 100%)'],
            rows: [
              ['Hàng 1 (Byte `0–1`)', '**`Source Port`**', '**16 bits** (2 B)', 'Số hiệu cổng của tiến trình gửi — phục vụ Dồn kênh & Phân kênh (4-tuple).'],
              ['Hàng 1 (Byte `2–3`)', '**`Destination Port`**', '**16 bits** (2 B)', 'Số hiệu cổng của tiến trình đích (`80` HTTP, `443` HTTPS, `25` SMTP...).'],
              ['Hàng 2 (Byte `4–7`)', '**`Sequence Number (Seq)`**', '**32 bits** (4 B)', 'Số thứ tự (theo dòng byte) của **byte đầu tiên** trong phần dữ liệu (payload) của segment.'],
              ['Hàng 3 (Byte `8–11`)', '**`Acknowledgment Number (Ack)`**', '**32 bits** (4 B)', 'Số thứ tự của **byte tiếp theo** mà bên nhận đang mong chờ (**Cumulative ACK**; hợp lệ khi cờ `ACK = 1`).'],
              ['Hàng 4 (4 bit đầu)', '**`Header Length` (`Data Offset`)**', '**4 bits**', 'Độ dài TCP header tính theo đơn vị **từ 32-bit (4 byte)** — chỉ ra vị trí bắt đầu của phần Data (`5` = 20 B chuẩn, `15` = 60 B tối đa).'],
              ['Hàng 4 (6 bit kế)', '**`Reserved`** *(cùng bit ECN mở rộng)*', '**6 bits** *(RFC 793; sơ đồ `MMT.pdf` tr. 21 tách 3b `resv` + 3b `NS, CWR, ECE`)*', 'Các bit dự phòng cho tương lai (mặc định bằng `0`); trong TCP hiện đại 3 bit cuối được dùng cho kiểm soát tắc nghẽn tường minh (`NS`, `CWR`, `ECE`).'],
              ['Hàng 4 (6 bit cờ)', '**6 Cờ điều khiển (`Flags`)**', '**6 bits** (mỗi cờ 1 bit)', 'Gồm 6 cờ chuẩn: **`URG`, `ACK`, `PSH`, `RST`, `SYN`, `FIN`** (chi tiết từng cờ ở bảng `1b` ngay bên dưới!).'],
              ['Hàng 4 (Byte `14–15`)', '**`Receive Window` (`rwnd` / Window Size)**', '**16 bits** (2 B)', 'Số byte còn trống trong bộ đệm nhận có thể tiếp nhận thêm — phục vụ **Kiểm soát luồng (Flow Control)**.'],
              ['Hàng 5 (Byte `16–17`)', '**`Checksum`**', '**16 bits** (2 B)', 'Tổng kiểm tra 16-bit bù 1 kiểm tra tính toàn vẹn của segment (bắt buộc trong TCP).'],
              ['Hàng 5 (Byte `18–19`)', '**`Urgent Data Pointer`**', '**16 bits** (2 B)', 'Chỉ vị trí kết thúc của dữ liệu khẩn cấp trong phần payload (chỉ có hiệu lực khi cờ **`URG = 1`**).'],
              ['**Tổng phần cố định**', '**TCP Base Header**', '**160 bits = 20 bytes**', '5 hàng × 32 bit = **20 byte tối thiểu** (khi không có `Options`).'],
              ['Hàng 6+ *(tùy chọn)*', '**`Options`** (+ Padding)', '**0–40 bytes** (thay đổi, bội của 4 B)', 'Tùy chọn mở rộng: thương lượng **MSS**, *Window Scaling*, *SACK*, *Timestamps*...'],
            ],
          },
          {
            type: 'table',
            title: '1b. [Trọng tâm KTHP] Ý nghĩa 6 Cờ Điều khiển TCP (Flags — MMT.pdf tr. 21–22)',
            headers: ['Cờ (1 bit)', 'Tên đầy đủ', 'Chức năng chính khi bật bằng `1`'],
            rows: [
              ['**`URG`**', 'Urgent', 'Chỉ thị rằng trường **`Urgent Data Pointer`** đang hợp lệ (có dữ liệu khẩn cấp trong segment).'],
              ['**`ACK`**', 'Acknowledgment', 'Chỉ thị rằng trường **`Acknowledgment Number`** hợp lệ (bật ở hầu hết mọi gói sau bước `SYN` đầu tiên).'],
              ['**`PSH`**', 'Push', 'Yêu cầu bên nhận **đẩy dữ liệu ngay lập tức** lên tầng ứng dụng thay vì chờ đầy bộ đệm.'],
              ['**`RST`**', 'Reset', '**Thiết lập lại / ngắt đột ngột** một kết nối bị lỗi hoặc không hợp lệ.'],
              ['**`SYN`**', 'Synchronize', 'Dùng để **thiết lập kết nối** và đồng bộ số thứ tự ban đầu (`ISN`) trong bắt tay 3 bước (**tiêu tốn 1 số thứ tự**).'],
              ['**`FIN`**', 'Finish', 'Dùng để **đóng kết nối** theo chiều gửi (báo đã gửi hết dữ liệu; **tiêu tốn 1 số thứ tự**).'],
            ],
          },
          {
            type: 'bullets',
            title: '2. Số học Byte-Stream Seq/Ack, FSM Bên gửi (Slide Eng 3-145) & Fast Retransmit',
            items: [
              '**Quy tắc tính `Seq` & `Ack`:** `Seq` là vị trí byte đầu tiên của payload. Nếu gửi segment có `Seq = s` và độ dài payload $L\\text{ byte}$ (gồm các byte $s, s+1, \\dots, s+L-1$), thì gói tiếp theo có `Seq = s + L` và bên nhận phản hồi `Ack = s + L`.',
              '**Quy tắc tiêu tốn số thứ tự của Cờ:** Cờ `SYN` và `FIN` (dù không mang payload) mỗi cờ tiêu tốn **1 số thứ tự ảo** (nên `Ack` phản hồi phải $+1$). Gói `ACK` thuần ($L = 0$, không `SYN`/`FIN`) tiêu tốn **0 số thứ tự**!',
              '**TCP Sender Simplified FSM (Slide Eng 3-145):** Khởi tạo `NextSeqNum = InitialSeqNum`, `SendBase = InitialSeqNum`. Chỉ dùng **1 timer duy nhất** (cho gói chưa ACK có seq# nhỏ nhất `SendBase`). Khi **Timeout**: **chỉ truyền lại duy nhất 1 segment chưa được ACK có `Seq` nhỏ nhất** (khác GBN truyền lại toàn bộ!), khởi động lại timer (và **nhân đôi `TimeoutInterval`**). Khi nhận `ACK` giá trị `y > SendBase`: cập nhật `SendBase = y`; nếu còn segment chưa ACK thì khởi động lại timer, ngược lại dừng timer.',
              '**Fast Retransmit (Truyền lại nhanh):** Thời gian chờ timeout thường khá lâu. Khi bên nhận liên tục nhận được các gói đến sau một gói bị mất, nó phát lại Cumulative ACK mang số thứ tự của gói bị thiếu. Khi bên gửi nhận được **3 Duplicate ACKs** (tức **tổng cộng 4 ACK giống hệt nhau**: 1 ACK gốc + 3 ACK trùng lặp) cho cùng một byte `y`, nó **truyền lại ngay lập tức** segment bắt đầu tại `y` **trước khi timer hết hạn**!',
            ],
          },
          {
            type: 'formula',
            title: '3. Ước lượng RTT và Tính `TimeoutInterval` trong TCP (EWMA — RFC 6298)',
            formula: String.raw`\begin{aligned}
\text{EstimatedRTT} &= (1 - \alpha)\,\text{EstimatedRTT} + \alpha\,\text{SampleRTT} \\
\text{DevRTT} &= (1 - \beta)\,\text{DevRTT} + \beta\,\left|\text{SampleRTT} - \text{EstimatedRTT}\right| \\
\text{TimeoutInterval} &= \text{EstimatedRTT} + 4 \cdot \text{DevRTT}
\end{aligned}`,
            condition: String.raw`Giá trị chuẩn khuyến nghị: $\alpha = 0.125 = \frac{1}{8}$, $\beta = 0.25 = \frac{1}{4}$. Không đo $\text{SampleRTT}$ cho các segment phải truyền lại (thuật toán Karn). Trong giáo trình Kurose–Ross, cập nhật $\text{EstimatedRTT}$ mới trước rồi thay vào công thức tính $\text{DevRTT}$. Khi xảy ra timeout, TCP **nhân đôi** $\text{TimeoutInterval}$ (exponential backoff) thay vì tính lại từ $\text{SampleRTT}$.`,
          },
          {
            type: 'formula',
            title: '4. Kiểm soát luồng TCP (Flow Control — Bảo vệ bộ đệm bên nhận)',
            formula: String.raw`\begin{aligned}
\text{rwnd} &= \text{RcvBuffer} - \left(\text{LastByteRcvd} - \text{LastByteRead}\right) \\
\text{LastByteSent} - \text{LastByteAcked} &\le \text{rwnd}
\end{aligned}`,
            condition: String.raw`Bên nhận quảng bá không gian trống $\text{rwnd}$ trong mọi TCP header gửi về. Nếu $\text{rwnd} = 0$, bên gửi dừng gửi dữ liệu lớn nhưng vẫn định kỳ gửi các **segment thăm dò 1 byte** (Zero-Window Probe) để tránh bế tắc (deadlock) khi ứng dụng bên nhận đọc bớt buffer mà không có dữ liệu gửi ngược lại.`,
          },
          {
            type: 'bullets',
            title: '5. [Trọng tâm KTHP] Quản lý Kết nối TCP: Bắt tay 3 bước (`SYN → SYN-ACK → ACK`), Đóng 4 bước (`FIN/ACK`) & SYN Flood',
            items: [
              '**Thiết lập kết nối — Bắt tay 3 bước (`3-Way Handshake`, `MMT.pdf` tr. 22 & Slide Eng 3-146):** (1) Client gửi `SYN=1, Seq=x` (chuyển sang `SYN_SENT`); (2) Server nhận ở `LISTEN`, cấp phát buffer/biến kết nối, trả `SYN=1, ACK=1, Seq=y, Ack=x+1` (chuyển `SYN_RCVD`); (3) Client cấp phát buffer, gửi `ACK=1, Seq=x+1, Ack=y+1` (có thể mang kèm dữ liệu ngay, chuyển `ESTABLISHED`) → Server nhận `ACK` và chuyển sang `ESTABLISHED`.',
              '**Tấn công SYN Flood:** Kẻ tấn công gửi hàng loạt gói `SYN` giả mạo mà không bao giờ gửi bước 3 `ACK`, làm cạn kiệt tài nguyên hàng đợi bán mở (`SYN_RCVD`) của Server. Biện pháp phòng chống kinh điển là **SYN Cookies** (Server không cấp phát trạng thái ở bước 2 mà mã hóa hàm băm vào số `Seq=y`).',
              '**Đóng kết nối — Đóng 4 bước (`4-Way Teardown`, Slide VN 60 & Slide Eng 3-147):** Do TCP là **song công toàn phần (*full-duplex*)**, mỗi chiều đóng độc lập bằng một cặp `FIN/ACK` *(một số tóm tắt ngắn như `MMT.pdf` tr. 22 gọi gọn là hai bên đồng ý đóng 2 chiều, còn chi tiết đầy đủ RFC 793 gồm 4 bước `FIN → ACK → FIN → ACK`)*: (1) Client gọi `close()`, gửi `FIN=1, Seq=u` → `FIN_WAIT_1`; (2) Server trả `ACK=1, Ack=u+1` → `CLOSE_WAIT` (vẫn có thể gửi nốt dữ liệu!), Client sang `FIN_WAIT_2`; (3) Server gọi `close()`, gửi `FIN=1, Seq=v` → `LAST_ACK`; (4) Client trả `ACK=1, Ack=v+1` → **`TIME_WAIT`** (chờ **`2 × MSL`** — ví dụ **30 giây** trên Slide VN 60 — để kịp gửi lại gói `ACK` cuối nếu bị mất và để các gói tin cũ trễ trên mạng hết hạn) rồi mới về `CLOSED`!',
            ],
          },
          {
            type: 'table',
            title: '5b. [Trọng tâm KTHP] Cơ chế `Seq`/`Ack` từng bước: Bắt tay 3 bước & Đóng kết nối 4 bước',
            headers: ['Giai đoạn & Bước', 'Chiều gửi', 'Cờ bật', 'Seq · Ack', 'Tiêu tốn Seq?', 'Trạng thái sau bước'],
            rows: [
              ['**Thiết lập — Bước 1**', 'Client → Server', '**`SYN = 1`**', '`Seq = x`', '**`+1`** (dù 0 B data)', 'Client: `SYN_SENT`'],
              ['**Thiết lập — Bước 2**', 'Server → Client', '**`SYN = 1, ACK = 1`**', '`Seq = y`, `Ack = x + 1`', '**`+1`** (dù 0 B data)', 'Server: `SYN_RCVD`'],
              ['**Thiết lập — Bước 3**', 'Client → Server', '**`ACK = 1`**', '`Seq = x + 1`, `Ack = y + 1`', '**`+0`** *(nếu 0 B data)*', 'Client & Server: **`ESTABLISHED`**'],
              ['**Đóng — Bước 1**', 'Client → Server', '**`FIN = 1`** *(+`ACK`)*', '`Seq = u`', '**`+1`** (dù 0 B data)', 'Client: `FIN_WAIT_1`'],
              ['**Đóng — Bước 2**', 'Server → Client', '**`ACK = 1`**', '`Seq = v`, `Ack = u + 1`', '**`+0`**', 'Client: `FIN_WAIT_2` · Server: **`CLOSE_WAIT`** *(còn gửi được data)*'],
              ['**Đóng — Bước 3**', 'Server → Client', '**`FIN = 1`** *(+`ACK`)*', '`Seq = v`, `Ack = u + 1`', '**`+1`** (dù 0 B data)', 'Server: `LAST_ACK`'],
              ['**Đóng — Bước 4**', 'Client → Server', '**`ACK = 1`**', '`Seq = u + 1`, `Ack = v + 1`', '**`+0`**', 'Client: **`TIME_WAIT`** (' + String.raw`$2\times\text{MSL}$` + ' / 30s) → `CLOSED`; Server: `CLOSED`'],
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự: TCP 3-Way Handshake và 4-Way Teardown (Slides Eng 3-146 & 3-147)',
            mermaid: `sequenceDiagram
    autonumber
    participant C as Client
    participant S as Server
    Note over S: LISTEN
    C->>S: SYN=1, Seq=x
    Note over C: SYN_SENT
    Note over S: SYN_RCVD
    S->>C: SYN=1, ACK=1, Seq=y, Ack=x+1
    C->>S: ACK=1, Seq=x+1, Ack=y+1
    Note over C,S: ESTABLISHED (Truyen du lieu Full-Duplex)
    C->>S: FIN=1, Seq=u (clientSocket.close)
    Note over C: FIN_WAIT_1
    Note over S: CLOSE_WAIT (van co the gui data)
    S->>C: ACK=1, Ack=u+1
    Note over C: FIN_WAIT_2
    S->>C: FIN=1, Seq=v (serverSocket.close)
    Note over S: LAST_ACK
    C->>S: ACK=1, Ack=v+1
    Note over C: TIME_WAIT (2*MSL / 30s) -> CLOSED
    Note over S: CLOSED`,
          },
          {
            type: 'diagram',
            title: 'Vòng đời trạng thái TCP Client (Slide VN 60 — TCP Client Lifecycle)',
            mermaid: `stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> SYN_SENT: send SYN
    SYN_SENT --> ESTABLISHED: recv SYN+ACK / send ACK
    ESTABLISHED --> FIN_WAIT_1: send FIN
    FIN_WAIT_1 --> FIN_WAIT_2: recv ACK / send nothing
    FIN_WAIT_2 --> TIME_WAIT: recv FIN / send ACK
    TIME_WAIT --> CLOSED: wait 2*MSL (30s)
    CLOSED --> [*]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao đóng kết nối TCP cần 4 bước và phải chờ `TIME_WAIT`?',
              content:
                '[Gợi ý tư duy] Vì TCP là đường ống **2 chiều độc lập (full-duplex)**: khi Client nói *"Tôi không gửi thêm nữa"* (`FIN` bước 1), Server xác nhận đã nghe (`ACK` bước 2) nhưng vẫn có thể đang gửi dở file cho Client (`CLOSE_WAIT`). Chỉ khi Server gửi xong mới nói *"Tôi cũng xong rồi"* (`FIN` bước 3) và Client xác nhận lại (`ACK` bước 4). Client phải nán lại ở **`TIME_WAIT`** ($2\\times\\text{MSL}$) phòng trường hợp gói `ACK` bước 4 bị rơi dọc đường — nếu Server gửi lại `FIN`, Client vẫn còn thức để trả lời `ACK`!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt "3 Duplicate ACKs" với "3 ACKs giống nhau" — Bẫy đếm sai số 1!',
              content:
                '[Gợi ý tư duy] Giả sử gói 1 (`Seq=100, 20 B`) bị mất, trước đó bên nhận đã gửi `ACK 100` (đây là ACK gốc lần thứ 1). Sau đó 3 gói tiếp theo đến nơi làm bên nhận gửi thêm 3 gói `ACK 100` trùng lặp (Duplicate ACK #1, #2, #3). Vậy tổng số gói mang giá trị `ACK 100` mà bên gửi nhận được là **4 gói** (1 gốc + 3 trùng lặp) thì Fast Retransmit mới kích hoạt!',
            },
          ],
          derivations: [
            {
              type: 'table',
              title: 'Bảng mẫu truy vết `Seq` và `Ack` trong TCP (Bắt tay 3 bước + Truyền dữ liệu 2 chiều)',
              headers: ['Bước', 'Chiều gửi', 'Cờ & Payload', 'Seq', 'Ack', 'Giải thích byte-stream'],
              rows: [
                ['1', 'Client → Server', '`SYN` (0 B)', '$100$', '—', 'Client chọn $\\text{ISN}_C = 100$; `SYN` tiêu tốn 1 số thứ tự'],
                ['2', 'Server → Client', '`SYN-ACK` (0 B)', '$500$', '$101$', 'Server chọn $\\text{ISN}_S = 500$; xác nhận $100+1=101$'],
                ['3', 'Client → Server', '`ACK` (0 B)', '$101$', '$501$', '`ACK` thuần (0 B) KHÔNG tiêu tốn số thứ tự!'],
                ['4', 'Client → Server', 'Data **40 B**', '$101$', '$501$', 'Vẫn bắt đầu từ $101$ (chiếm các byte $101 \\dots 140$)'],
                ['5', 'Server → Client', '`ACK` + Data **25 B**', '$501$', '$141$', 'Xác nhận $101+40=141$; gửi byte $501 \\dots 525$'],
                ['6', 'Client → Server', '`ACK` (0 B)', '$141$', '$526$', 'Xác nhận $501+25=526$'],
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho chuỗi segment gửi liên tiếp (có 1 segment bị mất), hỏi giá trị `Ack` mà bên nhận gửi lại sau mỗi segment đến.',
              method: 'Nhớ TCP dùng **Cumulative ACK**: `Ack` luôn là số thứ tự của **byte đầu tiên bị thiếu** (byte nhỏ nhất chưa nhận được)! Dù các gói sau đến thành công, `Ack` vẫn giữ nguyên giá trị cũ (tạo Duplicate ACK) cho đến khi lỗ hổng được lấp đầy.',
              note: 'Nếu gói bị mất đến bù sau cùng và lấp kín khoảng trống với các gói đã đệm phía sau, `Ack` nhảy vọt qua toàn bộ khối liên tiếp!',
            },
            {
              signal: 'Đề cho `EstimatedRTT`, `DevRTT` hiện tại và `SampleRTT` mới đo được, yêu cầu tính `TimeoutInterval` mới.',
              method: String.raw`Tính đúng thứ tự 3 bước: (1) $\text{EstimatedRTT}_{\text{new}} = 0.875\,\text{Est}_{\text{old}} + 0.125\,\text{Sample}$; (2) $\text{DevRTT}_{\text{new}} = 0.75\,\text{Dev}_{\text{old}} + 0.25\,|\text{Sample} - \text{Est}_{\text{new}}|$; (3) $\text{Timeout} = \text{Est}_{\text{new}} + 4\,\text{Dev}_{\text{new}}$.`,
            },
            {
              signal: 'Đề cho `RcvBuffer`, `LastByteRcvd`, `LastByteRead` (và `LastByteSent`, `LastByteAcked`), hỏi `rwnd` hoặc số byte gửi thêm tối đa.',
              method: String.raw`Tính $\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead})$. Số byte đang bay (in-flight) $= \text{LastByteSent} - \text{LastByteAcked}$. Số byte được phép gửi thêm ngay lập tức $= \max(0,\; \text{rwnd} - \text{in-flight})$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c3-ex9',
            title: 'Số học TCP `Seq`/`Ack` (Byte-Stream) khi có segment bị mất trên đường truyền',
            difficulty: 'medium',
            problem:
              'Host A gửi liên tiếp 3 TCP segment tới Host B: Segment 1 có `Seq = 92`, dài $8\\text{ byte}$; Segment 2 có `Seq = 100`, dài $20\\text{ byte}$; Segment 3 có `Seq = 120`, dài $15\\text{ byte}$. Giả sử Segment 1 và Segment 3 đến Host B nguyên vẹn, còn **Segment 2 bị mất**. Giá trị trường `Ack` mà Host B gửi trả ngay sau khi nhận Segment 1 và ngay sau khi nhận Segment 3 lần lượt là:',
            mcqOptions: [
              {
                label: 'A',
                text: 'Sau Segment 1: `Ack = 100`; sau Segment 3: `Ack = 135`.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Sau Segment 1: `Ack = 100`; sau Segment 3: `Ack = 100`.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Sau Segment 1: `Ack = 99`; sau Segment 3: `Ack = 119`.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Sau Segment 1: `Ack = 100`; sau Segment 3: `Ack = 120`.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra Segment 1: chứa $8$ byte từ byte $92$ đến byte $99$ ($92 + 8 - 1 = 99$) → byte tiếp theo mong đợi là $92 + 8 = 100$ → trả `Ack = 100`.',
              'Segment 2 (`100..119`) bị mất! Khi Segment 3 (`120..134`) đến, Host B đệm tạm Segment 3 nhưng byte $100$ vẫn đang thiếu.',
              'Vì TCP dùng **Cumulative ACK**, Host B **BẮT BUỘC** trả về số thứ tự của byte đầu tiên còn thiếu là `Ack = 100` (Duplicate ACK), KHÔNG được trả `135`!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                items: [
                  '**Sau khi nhận Segment 1 (`Seq = 92, Len = 8`):** Host B nhận đủ các byte $92 \\dots 99$, nên byte tiếp theo mong đợi là $92 + 8 = 100 \\implies$ gửi **`Ack = 100`**.',
                  '**Segment 2 (`Seq = 100, Len = 20`) bị mất** trên mạng.',
                  '**Sau khi nhận Segment 3 (`Seq = 120, Len = 15`):** Segment 3 mang các byte $120 \\dots 134$ (đến không đúng thứ tự). Host B lưu tạm vào bộ đệm nhận, nhưng theo nguyên lý **Cumulative ACK** của TCP, Host B chỉ xác nhận đến byte liên tiếp đã nhận đủ $\\implies$ gửi lại **`Ack = 100`** (Duplicate ACK báo cho Host A biết byte $100$ đang thiếu).',
                  'Chỉ khi nào Host A gửi lại Segment 2 (`100..119`) và đến đích thành công, lúc đó Host B ghép với Segment 3 trong buffer và mới gửi **`Ack = 135`**!',
                  '**Kết luận:** Chọn **B**.',
                ],
              },
            ],
            pitfalls: [
              '**Bẫy đáp án A:** Nhầm TCP dùng Individual ACK (tưởng nhận Segment 3 là gửi `Ack = 135`).',
              '**Bẫy đáp án C:** Nhầm `Ack` là số thứ tự của byte **cuối cùng đã nhận** ($99$) thay vì byte **tiếp theo mong đợi** ($100$).',
            ],
          },
          {
            id: 'csc10008-c3-ex10',
            title: 'Tính `EstimatedRTT`, `DevRTT` và `TimeoutInterval` theo công thức EWMA',
            difficulty: 'medium',
            problem:
              'Một kết nối TCP hiện đang có $\\text{EstimatedRTT} = 100\\text{ ms}$ và $\\text{DevRTT} = 10\\text{ ms}$ (với các hệ số chuẩn $\\alpha = 0.125$, $\\beta = 0.25$). Ngay sau đó, kết nối đo được một mẫu mới $\\text{SampleRTT} = 140\\text{ ms}$. Giá trị `EstimatedRTT`, `DevRTT` và `TimeoutInterval` mới lần lượt là:',
            mcqOptions: [
              {
                label: 'A',
                text: '$105\\text{ ms}$; $16.25\\text{ ms}$; $170\\text{ ms}$',
                isCorrect: true,
              },
              {
                label: 'B',
                text: '$105\\text{ ms}$; $17.5\\text{ ms}$; $175\\text{ ms}$',
                isCorrect: false,
              },
              {
                label: 'C',
                text: '$110\\text{ ms}$; $15\\text{ ms}$; $170\\text{ ms}$',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '$105\\text{ ms}$; $16.25\\text{ ms}$; $121.25\\text{ ms}$',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Tính nhẩm cực nhanh với $\\alpha = 1/8$: $\\text{Est}_{\\text{new}} = 100 + \\frac{1}{8}(140 - 100) = 100 + 5 = 105\\text{ ms}$ (loại ngay C!).',
              'Dùng $\\text{Est}_{\\text{new}} = 105$ theo đúng chuẩn Kurose–Ross/RFC 6298: $|140 - 105| = 35\\text{ ms}$.',
              'Tính $\\text{Dev}_{\\text{new}} = 0.75 \\times 10 + 0.25 \\times 35 = 7.5 + 8.75 = 16.25\\text{ ms}$ (loại B!).',
              'Tính $\\text{TimeoutInterval} = 105 + 4 \\times 16.25 = 105 + 65 = 170\\text{ ms}$ (loại D quên nhân $4$!).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lời giải chi tiết — Đáp án đúng: A',
                formula: String.raw`\begin{aligned}
\text{EstimatedRTT}_{\text{new}} &= (1 - 0.125)\times 100 + 0.125 \times 140 = 87.5 + 17.5 = 105\text{ ms} \\
\text{DevRTT}_{\text{new}} &= (1 - 0.25)\times 10 + 0.25 \times |140 - 105| = 7.5 + 8.75 = 16.25\text{ ms} \\
\text{TimeoutInterval} &= 105 + 4 \times 16.25 = 105 + 65 = 170\text{ ms}
\end{aligned}`,
                condition: String.raw`Mọi giá trị khớp chính xác với đáp án **A** ($105\text{ ms}$, $16.25\text{ ms}$, $170\text{ ms}$).`,
              },
            ],
            pitfalls: [
              '**Bẫy đáp án B:** Thay `EstimatedRTT` **cũ** ($100$) vào $|\\text{SampleRTT} - \\text{EstimatedRTT}|$ ra $40$ dẫn tới `DevRTT = 17.5` và `Timeout = 175` — chuẩn Kurose–Ross và RFC 6298 dùng `EstimatedRTT` **mới** ($105$).',
              '**Bẫy đáp án D:** Quên nhân hệ số an toàn **`4`** trước `DevRTT` trong công thức `TimeoutInterval`.',
            ],
          },
          {
            id: 'csc10008-c3-ex11',
            title: 'Tính cửa sổ nhận `rwnd` và lượng dữ liệu tối đa được phép gửi thêm (Flow Control)',
            difficulty: 'medium',
            problem:
              'Trong một phiên TCP có bộ đệm nhận $\\text{RcvBuffer} = 4096\\text{ byte}$. Tại thời điểm hiện tại, bên nhận đã nhận tới $\\text{LastByteRcvd} = 3500$ và tiến trình ứng dụng đã đọc tới $\\text{LastByteRead} = 1200$. Ở phía bên gửi, $\\text{LastByteSent} = 4200$ và $\\text{LastByteAcked} = 3500$ (bỏ qua tắc nghẽn mạng). Giá trị `rwnd` bên nhận quảng bá và số byte tối đa bên gửi có thể phát thêm ngay lập tức lần lượt là:',
            mcqOptions: [
              {
                label: 'A',
                text: '$\\text{rwnd} = 2300\\text{ byte}$; gửi thêm tối đa $1600\\text{ byte}$.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: '$\\text{rwnd} = 1796\\text{ byte}$; gửi thêm tối đa $1096\\text{ byte}$.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: '$\\text{rwnd} = 1796\\text{ byte}$; gửi thêm tối đa $1796\\text{ byte}$.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '$\\text{rwnd} = 2896\\text{ byte}$; gửi thêm tối đa $2196\\text{ byte}$.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Số byte đang chiếm chỗ trong bộ đệm nhận (đã nhận nhưng app chưa đọc): $3500 - 1200 = 2300\\text{ byte}$.',
              'Không gian còn trống `rwnd` = $4096 - 2300 = 1796\\text{ byte}$ (loại ngay A và D!).',
              'Đừng dừng ở `1796` (bẫy C!): bên gửi đang có $4200 - 3500 = 700\\text{ byte}$ đang bay chưa được ACK, nên chỉ được gửi thêm tối đa $1796 - 700 = 1096\\text{ byte}$!',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                formula: String.raw`\begin{aligned}
\text{BufferedBytes} &= \text{LastByteRcvd} - \text{LastByteRead} = 3500 - 1200 = 2300\text{ byte} \\
\text{rwnd} &= \text{RcvBuffer} - \text{BufferedBytes} = 4096 - 2300 = 1796\text{ byte} \\
\text{InFlight} &= \text{LastByteSent} - \text{LastByteAcked} = 4200 - 3500 = 700\text{ byte} \\
\text{CanSendMore} &= \text{rwnd} - \text{InFlight} = 1796 - 700 = 1096\text{ byte}
\end{aligned}`,
                condition: String.raw`Đảm bảo bất đẳng thức $\text{LastByteSent} - \text{LastByteAcked} \le \text{rwnd}$. Vậy chọn **B**.`,
              },
            ],
            pitfalls: [
              '**Bẫy đáp án A:** Nhầm `rwnd` bằng phần dữ liệu **đang chứa** trong buffer ($2300$) thay vì phần **còn trống** ($4096 - 2300 = 1796$).',
              '**Bẫy đáp án C:** Quên trừ đi $700\\text{ byte}$ dữ liệu đã gửi nhưng chưa được ACK (`in-flight`).',
            ],
          },
          {
            id: 'csc10008-c3-ex12',
            title: 'Quản lý kết nối TCP: Bắt tay 3 bước, Đóng 4 bước & Vòng đời `TIME_WAIT` (Slide VN 60 & Eng 3-147)',
            difficulty: 'basic',
            problem:
              'Trong cơ chế quản lý kết nối TCP (3-Way Handshake & 4-Way Teardown), phát biểu nào sau đây là **SAI**?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Trong bước 1 và bước 2 của 3-Way Handshake, cờ `SYN` dù không mang dữ liệu ứng dụng vẫn tiêu tốn 1 số thứ tự (nên giá trị `Ack` phản hồi phải cộng thêm 1).',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Sau khi gửi `FIN` và nhận `ACK` từ Server, Client chuyển sang trạng thái `FIN_WAIT_2`, còn Server ở trạng thái `CLOSE_WAIT` vẫn có thể tiếp tục gửi dữ liệu còn lại cho Client.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Sau khi nhận `FIN` của Server và gửi `ACK` cuối cùng, Client chuyển vào trạng thái `TIME_WAIT` chờ khoảng $2 \\times \\text{MSL}$ (ví dụ 30 giây trên slide) trước khi về `CLOSED`.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Trường `Header Length` của TCP bằng `5` tương ứng kích thước header là $5\\text{ byte}$, và gói `ACK` thuần (không có `SYN`/`FIN`, không có payload) cũng tiêu tốn 1 số thứ tự.',
                isCorrect: true,
              },
            ],
            thinkingSteps: [
              'Đọc kỹ yêu cầu tìm câu **SAI**!',
              'A đúng (`SYN` và `FIN` đều tiêu tốn 1 số thứ tự ảo). B đúng theo Slide Eng 3-147 (`CLOSE_WAIT: can still send data`). C đúng theo Slide VN 60 (`TIME_WAIT` chờ 30s) & Slide Eng 3-147 (`2*MSL`).',
              'D sai tới 2 lỗi chí mạng: `Header Length = 5` tương ứng $5 \\times 4 = 20\\text{ byte}$ (đơn vị 32-bit word!), và gói `ACK` thuần tiêu tốn **0** số thứ tự!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng (phát biểu SAI): D',
                items: [
                  '**Phát biểu A, B, C đều ĐÚNG** và khớp hoàn toàn với Slide VN 60 và Slide Eng 3-146, 3-147.',
                  '**Phát biểu D SAI vì hai lý do:** (1) Trường `Header Length` (4 bit) đo bằng đơn vị **từ 32-bit (4 byte)**, nên giá trị `5` nghĩa là $5 \\times 4 = 20\\text{ byte}$ (kích thước tối thiểu của TCP header), không phải $5\\text{ byte}$; (2) Gói `ACK` thuần không có payload và không bật `SYN`/`FIN` **không tiêu tốn** số thứ tự (`+0`).',
                  '**Kết luận:** Chọn **D**.',
                ],
              },
            ],
            pitfalls: [
              'Đọc vội đề bài bỏ sót chữ **"SAI"** / **"KHÔNG ĐÚNG"**.',
              'Nhầm đơn vị của trường `Header Length` trong TCP (và IPv4) là byte thay vì **4 byte (32-bit word)**.',
            ],
          },
          {
            id: 'csc10008-c3-ex12b',
            title: '[Trọng tâm KTHP] Truy vết `Seq`/`Ack` trọn vòng đời: Bắt tay 3 bước, Truyền dữ liệu & Đóng kết nối 4 bước (`FIN/ACK`)',
            difficulty: 'medium',
            problem: String.raw`Client mở kết nối TCP tới Server bằng bắt tay 3 bước với số thứ tự ban đầu $\text{ISN}_C = 1000$, Server chọn $\text{ISN}_S = 4000$. Gói ` + '`ACK`' + String.raw` ở bước 3 của bắt tay 3 bước **không mang dữ liệu**. Ngay sau khi vào ` + '`ESTABLISHED`' + String.raw`, Client gửi đúng $1$ segment dữ liệu dài $120\text{ byte}$, Server gửi ` + '`ACK`' + String.raw` xác nhận (0 byte dữ liệu). Sau đó Client chủ động đóng kết nối bằng gói ` + '`FIN`' + String.raw` (0 byte dữ liệu) và Server phản hồi ` + '`ACK`' + String.raw` xác nhận ` + '`FIN`' + String.raw` đó. Cặp giá trị **` + '`(Seq, Ack)`' + String.raw`** của **(I) gói ` + '`ACK`' + String.raw` bước 3 (kết thúc bắt tay 3 bước)** và **(II) gói ` + '`ACK`' + String.raw` của Server xác nhận ` + '`FIN`' + String.raw` của Client** lần lượt là:`,
            mcqOptions: [
              {
                label: 'A',
                text: '(I) `(Seq = 1001, Ack = 4001)`; (II) `(Seq = 4001, Ack = 1122)`.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: '(I) `(Seq = 1000, Ack = 4000)`; (II) `(Seq = 4001, Ack = 1121)`.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: '(I) `(Seq = 1001, Ack = 4001)`; (II) `(Seq = 4001, Ack = 1121)`.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '(I) `(Seq = 1001, Ack = 4001)`; (II) `(Seq = 4002, Ack = 1123)`.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Nhớ quy tắc tiêu tốn số thứ tự: `SYN` = **`+1`**, `FIN` = **`+1`**, `ACK` thuần (0 B) = **`+0`**, dữ liệu $L$ byte = **`+L`**.',
              'Bắt tay 3 bước: (1) Client `SYN, Seq=1000` → (2) Server `SYN-ACK, Seq=4000, Ack=1001` → (3) Client `ACK, Seq=1001, Ack=4001` (vế I xong, loại B!).',
              String.raw`Truyền $120\text{ B}$ dữ liệu: vì gói ` + '`ACK`' + String.raw` bước 3 tốn ` + '`+0`' + String.raw`, segment dữ liệu vẫn bắt đầu ở ` + '`Seq = 1001`' + String.raw` (byte $1001 \dots 1120$) → Server ` + '`ACK`' + String.raw`: ` + '`Seq = 4001, Ack = 1121`' + String.raw`.`,
              'Đóng kết nối: Client gửi `FIN, Seq = 1121` (tốn `+1`!) → Server trả `ACK`: `Seq = 4001` (Server chưa gửi data hay `FIN`!), `Ack = 1121 + 1 = 1122` → chọn ngay A!',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng truy vết từng gói tin — Đáp án đúng: A',
                headers: ['Bước', 'Chiều', 'Cờ & Payload', 'Seq', 'Ack', 'Ghi chú số học'],
                rows: [
                  ['1', 'Client → Server', '`SYN` (0 B)', '$1000$', '—', '`SYN` tiêu tốn `+1`'],
                  ['2', 'Server → Client', '`SYN, ACK` (0 B)', '$4000$', '$1001$', '`SYN` tiêu tốn `+1`; xác nhận $1000+1$'],
                  ['3 (I)', 'Client → Server', '`ACK` (0 B)', '**$1001$**', '**$4001$**', '`ACK` thuần tiêu tốn **`+0`**!'],
                  ['4', 'Client → Server', String.raw`Data **$120\text{ B}$**`, '$1001$', '$4001$', String.raw`Mang các byte $1001 \dots 1120$`],
                  ['5', 'Server → Client', '`ACK` (0 B)', '$4001$', '$1121$', 'Xác nhận $1001 + 120 = 1121$ (`+0`)'],
                  ['6', 'Client → Server', '`FIN, ACK` (0 B)', '$1121$', '$4001$', '`FIN` tiêu tốn **`+1`**!'],
                  ['7 (II)', 'Server → Client', '`ACK` (0 B)', '**$4001$**', '**$1122$**', 'Xác nhận $1121 + 1 = 1122$; Server chưa gửi `FIN` nên `Seq` vẫn là $4001$'],
                ],
              },
              {
                type: 'text',
                content:
                  '**Kết luận:** Chọn **A** (`(1001, 4001)` và `(4001, 1122)`). Nếu tiếp tục bước 8–9 đóng chiều Server→Client: Server gửi `FIN, Seq = 4001, Ack = 1122` → Client trả `ACK, Seq = 1122, Ack = 4002` rồi vào `TIME_WAIT`.',
              },
            ],
            pitfalls: [
              '**Bẫy đáp án C (`Ack = 1121`):** Quên rằng cờ **`FIN`** cũng tiêu tốn **1 số thứ tự ảo** giống cờ `SYN`!',
              '**Bẫy đáp án D (`Seq = 4002, Ack = 1123`):** Nhầm rằng gói `ACK` thuần (0 byte) cũng làm tăng `Seq` thêm `+1`!',
            ],
          },
        ],
        quickChecklist: [
          '[Trọng tâm KTHP] Thuộc trọn vẹn bảng **TCP Header 20 byte (`MMT.pdf` tr. 21–22)**: `Source Port (16b)`, `Dest Port (16b)`, `Seq (32b)`, `Ack (32b)`, `Header Length/Data Offset (4b)` (`5` = 20B, `8` = 32B, `15` = 60B), `Reserved`, 6 cờ **`URG, ACK, PSH, RST, SYN, FIN`**, `Receive Window (16b - rwnd)`, `Checksum (16b)`, `Urgent Data Pointer (16b)`, `Options (0–40B)`.',
          '[Trọng tâm KTHP] Truy vết thành thạo **Bắt tay 3 bước (`SYN → SYN-ACK → ACK`)** và **Đóng kết nối 4 bước (`FIN/ACK`)**: `SYN`/`FIN` tốn `+1`, `ACK` thuần tốn `+0`, vòng đời `LISTEN → SYN_SENT → SYN_RCVD → ESTABLISHED → FIN_WAIT_1 → CLOSE_WAIT → FIN_WAIT_2 → LAST_ACK → TIME_WAIT → CLOSED`.',
          'Nắm vững quy tắc số học byte-stream: `Seq` = byte đầu payload, `Ack` = byte tiếp theo mong đợi (Cumulative ACK).',
          String.raw`Thuộc công thức EWMA: ` + '`EstimatedRTT`' + String.raw` ($\alpha=0.125$), ` + '`DevRTT`' + String.raw` ($\beta=0.25$, dùng ` + '`Est`' + String.raw` mới), ` + '`TimeoutInterval = Est + 4*DevRTT`' + String.raw`.`,
          'Nhớ **Fast Retransmit**: kích hoạt khi nhận **3 Duplicate ACKs** (tổng 4 ACK giống nhau) và khi Timeout, TCP chỉ truyền lại **1 segment** cũ nhất chưa ACK (Slide 3-145).',
          String.raw`Thuộc công thức Kiểm soát luồng: $\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead})$ và xử lý ` + '`rwnd = 0`' + String.raw` bằng 1-byte probe.`,
        ],
        flashcards: [
          {
            id: 'csc10008-c3-fc15',
            question: 'Kích thước tối thiểu và tối đa của TCP Header là bao nhiêu byte? Vì sao?',
            answer:
              'Tối thiểu **20 byte** (không có Options, `Header Length = 5`), tối đa **60 byte** (`Options` tối đa 40 byte, `Header Length = 15`), vì trường `Header Length` 4-bit đếm theo đơn vị từ **4 byte (32-bit)**.',
            tag: 'TCP Header',
          },
          {
            id: 'csc10008-c3-fc16',
            question: 'MSS (Maximum Segment Size) trong TCP tính cho phần nào của gói tin?',
            answer:
              'MSS là kích thước tối đa của **phần dữ liệu tầng Ứng dụng (payload)** trong một TCP segment — **KHÔNG** bao gồm TCP header (20 B) và IP header (20 B). Với Ethernet MTU = 1500 B, MSS chuẩn = 1460 B.',
            tag: 'TCP MSS',
          },
          {
            id: 'csc10008-c3-fc17',
            question: 'Phân biệt quy tắc tiêu tốn Sequence Number của cờ `SYN`, `FIN` và gói `ACK` thuần.',
            answer:
              'Cờ `SYN` và `FIN` mỗi cờ tiêu tốn **1 số thứ tự ảo** (dù payload = 0 byte). Gói `ACK` thuần (payload = 0 byte, không bật `SYN`/`FIN`) tiêu tốn **0 số thứ tự**.',
            tag: 'Seq/Ack',
          },
          {
            id: 'csc10008-c3-fc18',
            question: 'Khi xảy ra Timeout trong TCP (Slide Eng 3-145), bên gửi truyền lại bao nhiêu segment?',
            answer:
              'Chỉ truyền lại **1 segment duy nhất** — segment chưa được ACK có **Sequence Number nhỏ nhất** (`SendBase`), đồng thời khởi động lại timer và nhân đôi `TimeoutInterval` (khác GBN gửi lại cả cửa sổ!).',
            tag: 'TCP Timeout',
          },
          {
            id: 'csc10008-c3-fc19',
            question: 'Fast Retransmit trong TCP được kích hoạt bởi sự kiện gì?',
            answer:
              'Khi bên gửi nhận được **3 Duplicate ACKs** (tổng cộng **4 ACK giống hệt nhau**: 1 ACK gốc + 3 ACK trùng lặp) cho cùng một số thứ tự → truyền lại ngay segment bị mất mà không chờ timeout.',
            tag: 'Fast Retransmit',
          },
          {
            id: 'csc10008-c3-fc20',
            question: 'Viết công thức tính `EstimatedRTT`, `DevRTT`, `TimeoutInterval` và giá trị chuẩn của $\\alpha, \\beta$.',
            answer: String.raw`$\text{Est} = (1-\alpha)\text{Est} + \alpha\,\text{Sample}$ ($\alpha = 0.125$); $\text{Dev} = (1-\beta)\text{Dev} + \beta|\text{Sample} - \text{Est}|$ ($\beta = 0.25$); $\text{TimeoutInterval} = \text{Est} + 4\,\text{Dev}$.`,
            tag: 'TCP RTT',
          },
          {
            id: 'csc10008-c3-fc21',
            question: 'Nếu bên nhận quảng bá `rwnd = 0`, TCP làm gì để tránh bị treo kết nối (deadlock)?',
            answer:
              'Bên gửi tiếp tục gửi định kỳ các **segment thăm dò 1 byte dữ liệu** (*Zero-Window Probe*). Bên nhận phải phản hồi `ACK` kèm giá trị `rwnd` mới nhất ngay khi bộ đệm có chỗ trống trở lại.',
            tag: 'Flow Control',
          },
          {
            id: 'csc10008-c3-fc22',
            question: 'Vì sao Client phải chờ ở trạng thái `TIME_WAIT` ($2 \\times \\text{MSL}$ / 30s) khi đóng kết nối TCP?',
            answer:
              '(1) Để kịp **gửi lại gói `ACK` cuối cùng** nếu gói này bị mất và Server gửi lại `FIN`; (2) Đảm bảo mọi segment cũ bị trễ trên mạng đều hết hạn trước khi tái sử dụng cùng cặp port.',
            tag: 'Connection Mgmt',
          },
          {
            id: 'csc10008-c3-fc22b',
            question: 'Kể tên đầy đủ các trường trong TCP Header 20 byte và ý nghĩa 6 cờ (`URG, ACK, PSH, RST, SYN, FIN`) theo `MMT.pdf` tr. 21–22.',
            answer:
              '**20 byte (5 × 32 bit):** `Source Port` (16b), `Dest Port` (16b), `Seq` (32b), `Ack` (32b), `Header Length` (4b), `Reserved` (6b, có mở rộng ECN), **6 Flags** (6b), `Receive Window` (16b), `Checksum` (16b), `Urgent Pointer` (16b) [+ `Options` 0–40B]. **6 cờ:** `URG` (Urgent pointer hợp lệ), `ACK` (Ack hợp lệ), `PSH` (đẩy dữ liệu ngay), `RST` (reset kết nối), `SYN` (thiết lập), `FIN` (đóng kết nối).',
            tag: 'TCP Header [KTHP]',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: TCP Congestion Control (Tahoe vs Reno), Throughput, Fairness & QUIC
      // =========================================================================
      {
        id: 'CSC10008-c3-t4',
        title: 'Kiểm soát Tắc nghẽn TCP (Slow Start, AIMD, Tahoe vs Reno), Thông lượng TCP & Giao thức QUIC',
        summary:
          'Nguyên nhân và 3 chi phí của tắc nghẽn mạng, phân biệt End-to-End vs Network-Assisted (ECN), cơ chế điều khiển cửa sổ tắc nghẽn cwnd/ssthresh của TCP (Slow Start tăng mũ, Congestion Avoidance AIMD tuyến tính, Fast Recovery), so sánh TCP Tahoe vs TCP Reno khi gặp Timeout vs 3 Duplicate ACKs, công thức thông lượng trung bình 0.75 W/RTT & Mathis (Slides Eng 3-148, 3-149), tính công bằng TCP và giao thức QUIC/HTTP-3 (Slides Eng 3-137..3-140).',
        keywords: [
          'congestion control',
          'kiểm soát tắc nghẽn',
          'cwnd',
          'ssthresh',
          'slow start',
          'congestion avoidance',
          'aimd',
          'fast recovery',
          'tcp tahoe',
          'tcp reno',
          'timeout',
          '3 duplicate acks',
          'ecn',
          'tcp throughput',
          'long fat pipes',
          'mathis',
          'fairness',
          'quic',
          'http/3',
          'hol blocking',
        ],
        coreTheory: [
          {
            type: 'table',
            title: '1. Phân biệt Kiểm soát luồng (Flow Control) và Kiểm soát tắc nghẽn (Congestion Control)',
            headers: ['Tiêu chí', 'Kiểm soát luồng (Flow Control)', 'Kiểm soát tắc nghẽn (Congestion Control)'],
            rows: [
              ['**Mục tiêu bảo vệ**', 'Bảo vệ **bộ đệm bên nhận** (`RcvBuffer`) không bị tràn', 'Bảo vệ **lõi mạng / router** không bị quá tải bởi quá nhiều nguồn gửi quá nhanh'],
              ['**Biến cửa sổ điều khiển**', '`rwnd` (do **bên nhận** báo về trong TCP header)', '`cwnd` (do **bên gửi** tự tính toán & điều chỉnh)'],
              ['**Phạm vi**', 'Cục bộ 1-1 giữa một bên gửi và một bên nhận', 'Toàn cục giữa nhiều kết nối cùng chia sẻ đường truyền/router'],
              ['**Ràng buộc thực tế ở TCP**', String.raw`$\text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd},\; \text{rwnd})$`, String.raw`Tốc độ gửi xấp xỉ $\text{rate} \approx \frac{\text{cwnd}}{\text{RTT}}\text{ bytes/sec}$`],
            ],
          },
          {
            type: 'bullets',
            title: '2. Chi phí của tắc nghẽn & Hai hướng tiếp cận kiểm soát tắc nghẽn (Kurose–Ross 3.6 & Slide VN 64)',
            items: [
              '**3 chi phí (hệ quả) kinh điển của tắc nghẽn mạng:** (1) Độ trễ hàng đợi (*queuing delay*) tăng vọt tiến ra vô cùng khi tốc độ đến $\\lambda_{\\text{in}}$ tiến sát dung lượng $R$; (2) Router tràn buffer gây mất gói và timeout sớm sinh truyền lại dư thừa ($\\lambda\'_{\\text{in}} > \\lambda_{\\text{in}}$), làm lãng phí băng thông cho bản sao; (3) **Lãng phí thượng nguồn (downstream drop):** khi một gói tin bị hủy ở router phía sau, toàn bộ băng thông các router phía trước đã bỏ ra để chuyển tiếp nó trở nên vô ích!',
              '**Hướng 1 — End-to-End Congestion Control (TCP truyền thống):** Router không báo trực tiếp về tắc nghẽn; hệ thống đầu cuối tự **suy diễn** tắc nghẽn qua dấu hiệu **mất gói** (Timeout hoặc 3 Duplicate ACKs) và **độ trễ** (Slide VN 64: *"Nhận ACK, Mất gói, Độ trễ gói tin"*).',
              '**Hướng 2 — Network-Assisted Congestion Control (ECN — Explicit Congestion Notification):** Router khi sắp tắc nghẽn đánh dấu 2 bit **ECN** trong IP header → bên nhận phát hiện và bật cờ **ECE** (*ECN-Echo*) trong TCP ACK gửi về → bên gửi giảm tốc độ như gặp tắc nghẽn nhẹ và bật cờ **CWR** (*Congestion Window Reduced*) xác nhận.',
            ],
          },
          {
            type: 'bullets',
            title: '3. Cơ chế 3 pha của TCP Congestion Control (`cwnd` & `ssthresh`) (Slide VN 64 & Kurose–Ross 3.7)',
            items: [
              '**Pha 1 — Slow Start (Khởi động chậm, khi `cwnd < ssthresh`):** Khởi tạo `cwnd = 1 MSS`. Mỗi khi nhận được **1 ACK mới**, tăng `cwnd` thêm **+1 MSS** → sau mỗi vòng **1 RTT**, `cwnd` **tăng gấp đôi (tăng theo hàm mũ: $1 \\to 2 \\to 4 \\to 8 \\dots$ MSS)** (khớp sơ đồ Slide VN 64: *one segment → two segments → four segments*!). Khi `cwnd` chạm ngưỡng `ssthresh`, chuyển sang pha Congestion Avoidance.',
              '**Pha 2 — Congestion Avoidance (Tránh tắc nghẽn, khi `cwnd >= ssthresh`) — AIMD:** Tăng tuyến tính thận trọng: **+1 MSS sau mỗi 1 RTT** (*Additive Increase*: mỗi ACK mới cộng xấp xỉ $\\text{MSS} \\cdot \\frac{\\text{MSS}}{\\text{cwnd}}$). Khi có mất gói sẽ cắt giảm nhân (*Multiplicative Decrease*), tạo dạng đồ thị **răng cưa (sawtooth)**.',
              '**Pha 3 — Fast Recovery (Phục hồi nhanh — đặc trưng của TCP Reno):** Khi xảy ra **3 Duplicate ACKs**, TCP Reno không rơi về `1 MSS` như TCP Tahoe mà đặt `ssthresh = cwnd / 2` và giảm cửa sổ về khoảng một nửa rồi tăng tuyến tính trở lại trong Congestion Avoidance (theo RFC 5681: trong lúc chờ ACK phục hồi, `cwnd = ssthresh + 3 MSS`, cộng +1 MSS cho mỗi dup ACK tiếp theo, rồi hạ về `cwnd = ssthresh` khi nhận ACK mới; trên đồ thị đơn giản hóa của slide Kurose–Ross, Reno cắt thẳng `cwnd = cwnd / 2` và vào Congestion Avoidance!).',
            ],
          },
          {
            type: 'table',
            title: 'Bảng so sánh cốt lõi: TCP Tahoe vs TCP Reno khi xảy ra Mất gói (Siêu trọng tâm thi!)',
            headers: ['Sự kiện mất gói', 'TCP Tahoe', 'TCP Reno (Chuẩn Kurose–Ross)'],
            rows: [
              [
                '**Timeout** (Tắc nghẽn nghiêm trọng — không còn gói nào qua được)',
                String.raw`$\text{ssthresh} = \frac{\text{cwnd}}{2}$, $\text{cwnd} = 1\text{ MSS}$ → quay về **Slow Start**`,
                String.raw`$\text{ssthresh} = \frac{\text{cwnd}}{2}$, $\text{cwnd} = 1\text{ MSS}$ → quay về **Slow Start** (giống Tahoe!)`,
              ],
              [
                '**3 Duplicate ACKs** (Tắc nghẽn nhẹ — mạng vẫn đang chuyển được các gói sau!)',
                String.raw`$\text{ssthresh} = \frac{\text{cwnd}}{2}$, $\text{cwnd} = 1\text{ MSS}$ → vẫn quay về **Slow Start** (không phân biệt với Timeout!)`,
                String.raw`$\text{ssthresh} = \frac{\text{cwnd}}{2}$, $\text{cwnd} = \text{ssthresh}$ (RFC: $\text{ssthresh}+3\text{ MSS}$ trong Fast Recovery) → vào thẳng **Congestion Avoidance** (+1 MSS/RTT)`,
              ],
            ],
          },
          {
            type: 'diagram',
            title: 'Máy trạng thái Kiểm soát tắc nghẽn TCP Reno (Slow Start / Congestion Avoidance / Fast Recovery)',
            mermaid: `stateDiagram-v2
    [*] --> SlowStart: cwnd = 1 MSS
    SlowStart --> SlowStart: new ACK (x2 moi RTT)
    SlowStart --> CongestionAvoidance: cwnd >= ssthresh
    SlowStart --> FastRecovery: 3 dup ACKs (ssthresh = cwnd/2)
    SlowStart --> SlowStart: timeout (cwnd = 1 MSS)
    CongestionAvoidance --> CongestionAvoidance: new ACK (+1 MSS/RTT)
    CongestionAvoidance --> FastRecovery: 3 dup ACKs (ssthresh = cwnd/2)
    CongestionAvoidance --> SlowStart: timeout (cwnd = 1 MSS)
    FastRecovery --> FastRecovery: dup ACK (+1 MSS)
    FastRecovery --> CongestionAvoidance: new ACK (cwnd = ssthresh)
    FastRecovery --> SlowStart: timeout (cwnd = 1 MSS)`,
          },
          {
            type: 'formula',
            title: '4. Thông lượng trung bình TCP & Đường ống "Long, Fat Pipes" (Slides Eng 3-148 & 3-149)',
            formula: String.raw`\begin{aligned}
\text{Avg TCP Throughput} &= \frac{3}{4}\,\frac{W}{\text{RTT}} = 0.75\,\frac{W}{\text{RTT}} \quad (\text{bytes/sec}) \\
\text{TCP Throughput (Mathis 1997)} &= \frac{1.22 \cdot \text{MSS}}{\text{RTT}\sqrt{L}}
\end{aligned}`,
            condition: String.raw`Trong đó $W$ là kích thước cửa sổ tối đa (tính bằng byte) ngay trước khi xảy ra mất gói (cửa sổ dao động răng cưa giữa $W/2$ và $W$ nên trung bình là $\frac{3}{4}W$); $L$ là xác suất mất segment. Ví dụ Slide Eng 3-149: với $\text{MSS}=1500\text{ B}$, $\text{RTT}=100\text{ ms}$, để đạt thông lượng $10\text{ Gbps}$ cần trung bình $W = 83\,333$ segment đang bay và tỷ lệ mất gói cực nhỏ $L \approx 2 \times 10^{-10}$!`,
          },
          {
            type: 'bullets',
            title: '5. Tính công bằng của TCP (Fairness) & Giao thức QUIC / HTTP/3 (Slides Eng 3-137..3-140)',
            items: [
              '**Tính công bằng TCP (TCP Fairness):** Nếu $K$ phiên TCP (có cùng $\\text{RTT}$) cùng chia sẻ một liên kết thắt cổ chai băng thông $R$, cơ chế AIMD giúp mỗi phiên hội tụ về băng thông công bằng xấp xỉ $R/K$.',
              '**3 nguyên nhân gây MẤT công bằng trong thực tế:** (1) **UDP** không có kiểm soát tắc nghẽn nên có thể chèn ép băng thông của TCP; (2) Ứng dụng mở **nhiều kết nối TCP song song** (VD: một ứng dụng mở $n$ kết nối sẽ chiếm phần $\\frac{n}{n+k}$ thay vì $\\frac{1}{1+k}$); (3) Kết nối có **RTT nhỏ hơn** tăng `cwnd` nhanh hơn nên chiếm băng thông lớn hơn.',
              '**QUIC — Quick UDP Internet Connections (Slides Eng 3-137..3-140 & Slide VN 69):** Giao thức tầng **Application** chạy trên nền **UDP** (nền tảng của **HTTP/3**, triển khai rộng rãi trên Chrome, YouTube). QUIC tích hợp phát hiện lỗi và kiểm soát tắc nghẽn tương tự TCP nhưng vượt trội ở 2 điểm: (1) **Thiết lập kết nối trong 1 RTT** — gộp luôn trạng thái tin cậy, tắc nghẽn, xác thực và mã hóa TLS vào **1 bắt tay duy nhất** (thay vì 2 bắt tay nối tiếp TCP + TLS); (2) **Đa luồng song song không bị nghẽn đầu dòng (No HOL blocking)** — nhiều luồng (*streams*) độc lập dùng chung 1 kết nối QUIC (chung kiểm soát tắc nghẽn nhưng truyền tin cậy riêng từng luồng, mất gói ở luồng 1 không làm tắc luồng 2!).',
            ],
          },
          {
            type: 'diagram',
            title: 'So sánh thiết lập kết nối: TCP + TLS (2 bắt tay nối tiếp) vs QUIC (1 bắt tay — Slide Eng 3-139)',
            mermaid: `sequenceDiagram
    participant C as Client
    participant S as Server
    Note over C,S: HTTP/2 tren TCP + TLS (2 bat tay noi tiep)
    C->>S: TCP SYN
    S->>C: TCP SYN-ACK
    C->>S: TCP ACK + TLS ClientHello
    S->>C: TLS ServerHello + Cert + Finished
    C->>S: Data (Bat dau sau >= 2 RTT)
    Note over C,S: HTTP/3 tren QUIC/UDP (1 bat tay duy nhat)
    C->>S: QUIC Initial (Transport + TLS Crypto)
    S->>C: QUIC Handshake + Crypto Response
    C->>S: Data (Bat dau ngay sau 1 RTT!)`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao gọi là "Slow Start" (Khởi động chậm) trong khi nó tăng nhanh theo hàm mũ?',
              content:
                '[Gợi ý tư duy] Tên gọi "Slow Start" là do nó **khởi đầu rất chậm ở mức `1 MSS`** (chỉ 1 gói tin thay vì bung hết tốc độ đường truyền ngay từ đầu!), nhưng sau đó tốc độ dò băng thông lại **tăng rất nhanh theo cấp số nhân** ($1 \\to 2 \\to 4 \\to 8 \\dots$ mỗi RTT) để sớm chạm ngưỡng `ssthresh` mà không mất quá nhiều vòng RTT!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao TCP Reno phân biệt Timeout với 3 Duplicate ACKs?',
              content:
                '[Gợi ý tư duy] Hãy nghĩ theo trực giác giao thông: nhận được **3 Duplicate ACKs** nghĩa là 3 chiếc xe đi sau vẫn chạy thoát qua ngã tư tới đích — đường chỉ mới hơi đông, nên Reno chỉ cần giảm tốc một nửa (`cwnd = cwnd/2`). Ngược lại, **Timeout** nghĩa là im bặt không một chiếc xe nào tới đích — đường đã kẹt cứng hoàn toàn, nên cả Tahoe lẫn Reno đều phải phanh gấp về **`cwnd = 1 MSS`**!',
            },
          ],
          derivations: [
            {
              type: 'table',
              title: 'Bảng truy vết mẫu `cwnd` và `ssthresh` theo vòng truyền (RTT) — TCP Reno vs TCP Tahoe',
              headers: ['Vòng (RTT)', 'Sự kiện / Pha', 'TCP Reno (`cwnd`, `ssthresh`)', 'TCP Tahoe (`cwnd`, `ssthresh`)'],
              rows: [
                ['RTT 1', 'Khởi đầu — **Slow Start**', '`cwnd = 1`, `ssthresh = 4`', '`cwnd = 1`, `ssthresh = 4`'],
                ['RTT 2', 'Slow Start (x2 mỗi RTT)', '`cwnd = 2`, `ssthresh = 4`', '`cwnd = 2`, `ssthresh = 4`'],
                ['RTT 3', 'Chạm `ssthresh = 4` → **Congestion Avoidance**', '`cwnd = 4`, `ssthresh = 4`', '`cwnd = 4`, `ssthresh = 4`'],
                ['RTT 4 → 7', 'Congestion Avoidance (+1 MSS/RTT)', '`cwnd`: $5 \\to 6 \\to 7 \\to 8$', '`cwnd`: $5 \\to 6 \\to 7 \\to 8$'],
                ['Cuối RTT 7', '**Xảy ra 3 Duplicate ACKs (tại `cwnd = 8`)**', '`ssthresh = 4`, **`cwnd = 4`** (CA)', '`ssthresh = 4`, **`cwnd = 1`** (SS)'],
                ['RTT 8', 'Reno: CA (+1); Tahoe: SS (x2)', '`cwnd = 4`, `ssthresh = 4`', '`cwnd = 1`, `ssthresh = 4`'],
                ['RTT 9', 'Reno: CA (+1); Tahoe: SS (x2)', '`cwnd = 5`, `ssthresh = 4`', '`cwnd = 2`, `ssthresh = 4`'],
                ['RTT 10', 'Reno: CA (+1); Tahoe: chạm `ssthresh = 4` → CA', '`cwnd = 6`, `ssthresh = 4`', '`cwnd = 4`, `ssthresh = 4`'],
                ['Cuối RTT 10', '**Xảy ra Timeout (tại Reno `cwnd = 6`)**', '`ssthresh = 3`, **`cwnd = 1`** (SS)', '—'],
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho đồ thị hoặc kịch bản `cwnd` qua từng vòng RTT, hỏi pha hoạt động, `ssthresh` hoặc phân biệt Tahoe vs Reno.',
              method: 'Nhìn độ dốc tăng: **nhân đôi mỗi RTT** = Slow Start; **cộng 1 mỗi RTT** = Congestion Avoidance. Nhìn chỗ tụt xuống: tụt về **`1 MSS`** = Timeout (hoặc 3 dup ACKs của **Tahoe**); tụt xuống **một nửa (`cwnd/2`)** rồi tăng tuyến tính = **3 Duplicate ACKs của Reno**!',
              note: 'Luôn kiểm tra `ssthresh` mới = $\\lfloor \\text{cwnd}_{\\text{loss}} / 2 \\rfloor$ (một nửa `cwnd` ngay trước thời điểm mất gói)!',
            },
            {
              signal: 'Đề cho kích thước cửa sổ tối đa $W$ (hoặc số MSS) và $\\text{RTT}$, yêu cầu tính thông lượng trung bình TCP.',
              method: String.raw`Dùng $\text{Avg Throughput} = 0.75 \cdot \frac{W}{\text{RTT}}$ (nhớ nhân $8$ nếu đề hỏi đơn vị bps/Mbps thay vì bytes/sec!). Nếu đề cho tỷ lệ mất gói $L$ và $\text{MSS}$, dùng công thức Mathis: $\frac{1.22 \cdot \text{MSS}}{\text{RTT}\sqrt{L}}$.`,
            },
            {
              signal: 'Đề hỏi về QUIC / HTTP/3 trong Slide Eng 3-137..3-140.',
              method: 'Khớp 3 từ khóa vàng: chạy ở **tầng Application trên nền UDP**, thiết lập kết nối **1 RTT** (gộp Transport + TLS), và **đa luồng không HOL blocking**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c3-ex13',
            title: 'Truy vết `cwnd` và `ssthresh` theo vòng RTT: TCP Reno vs TCP Tahoe',
            difficulty: 'hard',
            problem:
              'Một kết nối TCP khởi đầu ở vòng RTT 1 với $\\text{cwnd} = 1\\text{ MSS}$ và $\\text{ssthresh} = 4\\text{ MSS}$ (dùng mô hình đơn giản hóa Kurose–Ross: Reno cắt thẳng $\\text{cwnd} = \\text{ssthresh}$ sau 3 Duplicate ACKs). Tại vòng RTT 7 (khi $\\text{cwnd} = 8\\text{ MSS}$), xảy ra **3 Duplicate ACKs**; sau đó không mất thêm gói nào cho tới vòng RTT 10. Giá trị cặp $(\\text{cwnd},\\; \\text{ssthresh})$ tại **vòng RTT 10** của **TCP Reno** và **TCP Tahoe** lần lượt là:',
            mcqOptions: [
              {
                label: 'A',
                text: 'TCP Reno: $(6,\\; 4)$; TCP Tahoe: $(4,\\; 4)$',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'TCP Reno: $(7,\\; 4)$; TCP Tahoe: $(8,\\; 4)$',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'TCP Reno: $(4,\\; 4)$; TCP Tahoe: $(4,\\; 4)$',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'TCP Reno: $(6,\\; 4)$; TCP Tahoe: $(3,\\; 4)$',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra trước mất gói (RTT 1→7): RTT 1: `1` (SS) → RTT 2: `2` (SS) → RTT 3: `4` (chạm `ssthresh=4` → CA) → RTT 4: `5` → RTT 5: `6` → RTT 6: `7` → RTT 7: `8`. Khớp đề bài!',
              'Sau **3 Duplicate ACKs** tại `cwnd = 8`: cả hai đều cập nhật `ssthresh = 8 / 2 = 4 MSS`.',
              'Với **TCP Reno**: vào vòng RTT 8 ở `cwnd = 4` (Congestion Avoidance, cộng +1/RTT): RTT 8 = `4`, RTT 9 = `5`, **RTT 10 = `6`**!',
              'Với **TCP Tahoe**: vào vòng RTT 8 ở `cwnd = 1` (Slow Start, nhân đôi/RTT): RTT 8 = `1`, RTT 9 = `2`, **RTT 10 = `4`** (chạm vừa khít `ssthresh = 4`)!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: A',
                items: [
                  '**Giai đoạn RTT 1 → RTT 7 (chung cho cả hai):** RTT 1 (`1`, SS) → RTT 2 (`2`, SS) → RTT 3 (`4`, chuyển sang CA vì `cwnd == ssthresh`) → RTT 4 (`5`) → RTT 5 (`6`) → RTT 6 (`7`) → RTT 7 (`8`).',
                  '**Phản ứng với 3 Duplicate ACKs ở cuối RTT 7 (`cwnd = 8`):** Cả Reno và Tahoe đặt $\\text{ssthresh} = 8 / 2 = 4\\text{ MSS}$.',
                  '**Truy vết TCP Reno (RTT 8 → 10):** Đặt `cwnd = ssthresh = 4` và chạy **Congestion Avoidance** (`+1 MSS/RTT`): RTT 8 → `4`, RTT 9 → `5`, **RTT 10 → `cwnd = 6 MSS`, `ssthresh = 4 MSS`**.',
                  '**Truy vết TCP Tahoe (RTT 8 → 10):** Đặt `cwnd = 1` và chạy **Slow Start** (`x2/RTT` cho tới `ssthresh = 4`): RTT 8 → `1`, RTT 9 → `2`, **RTT 10 → `cwnd = 4 MSS`, `ssthresh = 4 MSS`**.',
                  '**Kết luận:** Chọn **A**.',
                ],
              },
            ],
            pitfalls: [
              '**Bẫy đáp án D:** Nhầm Tahoe sau 3 dup ACKs tăng tuyến tính `+1` (`1 → 2 → 3`) thay vì tăng mũ Slow Start (`1 → 2 → 4`)!',
              '**Bẫy đáp án B:** Đếm lệch 1 vòng RTT (đặt `cwnd = 4` ngay trong RTT 7 thay vì bước sang RTT 8) hoặc quên dừng tăng mũ của Tahoe khi chạm `ssthresh`.',
            ],
          },
          {
            id: 'csc10008-c3-ex14',
            title: 'Tính Thông lượng trung bình TCP ($0.75\\,W/\\text{RTT}$) & Công thức Mathis (Slides Eng 3-148, 3-149)',
            difficulty: 'medium',
            problem:
              'Một kết nối TCP có kích thước phân đoạn tối đa $\\text{MSS} = 1500\\text{ byte}$ và thời gian khứ hồi $\\text{RTT} = 30\\text{ ms}$. Trong trạng thái ổn định (bỏ qua Slow Start), mất gói xảy ra đều đặn khi cửa sổ tắc nghẽn đạt $W = 40\\text{ MSS}$ ($60{,}000\\text{ byte}$). Thông lượng trung bình của kết nối TCP này bằng bao nhiêu (tính theo **Mbps**, với $1\\text{ Mbps} = 10^6\\text{ bps}$)?',
            mcqOptions: [
              {
                label: 'A',
                text: '$1.5\\text{ Mbps}$',
                isCorrect: false,
              },
              {
                label: 'B',
                text: '$12\\text{ Mbps}$',
                isCorrect: true,
              },
              {
                label: 'C',
                text: '$16\\text{ Mbps}$',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '$8\\text{ Mbps}$',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Áp dụng công thức Slide Eng 3-148: $\\text{Avg TCP Throughput} = \\frac{3}{4} \\cdot \\frac{W}{\\text{RTT}}$ (byte/giây).',
              'Thay $W = 60{,}000\\text{ byte}$, $\\text{RTT} = 0.03\\text{ s}$ → $\\frac{0.75 \\times 60{,}000}{0.03} = \\frac{45{,}000}{0.03} = 1{,}500{,}000\\text{ byte/s} = 1.5\\text{ MB/s}$.',
              '**Bẫy đơn vị cực kinh điển:** Đề hỏi **Mbps** (Megabit/s), phải **nhân 8**: $1.5 \\times 8 = 12\\text{ Mbps}$ (loại ngay bẫy A là $1.5\\text{ MB/s}$!).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                formula: String.raw`\begin{aligned}
W &= 40 \times 1500 = 60\,000\text{ byte} \\
\text{Avg Throughput}_{\text{B/s}} &= \frac{3}{4}\,\frac{W}{\text{RTT}} = \frac{0.75 \times 60\,000}{0.03} = 1\,500\,000\text{ byte/s} \\
\text{Avg Throughput}_{\text{bps}} &= 1\,500\,000 \times 8 = 12 \times 10^6\text{ bps} = 12\text{ Mbps}
\end{aligned}`,
                condition: String.raw`Kiểm tra nhanh: nếu dùng $W$ cực đại thay vì $\frac{3}{4}W$ sẽ ra $16\text{ Mbps}$ (bẫy C); nếu dùng $W/2$ sẽ ra $8\text{ Mbps}$ (bẫy D). Vậy chọn **B**.`,
              },
            ],
            pitfalls: [
              '**Bẫy đáp án A:** Quên nhân $8$ để đổi từ **byte/s (MB/s)** sang **bit/s (Mbps)**!',
              '**Bẫy đáp án C & D:** Quên hệ số trung bình $\\frac{3}{4}$ của đồ thị răng cưa dao động giữa $W/2$ và $W$ ($\\frac{W/2 + W}{2} = \\frac{3}{4}W$).',
            ],
          },
          {
            id: 'csc10008-c3-ex15',
            title: 'Phân biệt `min(cwnd, rwnd)`, ECN & Phản ứng mất gói giữa Tahoe và Reno',
            difficulty: 'basic',
            problem:
              'Tại một thời điểm, kết nối TCP Reno đang có $\\text{cwnd} = 20\\text{ KB}$ và bên nhận quảng bá $\\text{rwnd} = 12\\text{ KB}$. Phát biểu nào sau đây **ĐÚNG**?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Lượng dữ liệu chưa được xác nhận tối đa mà bên gửi được phép đưa lên mạng là $20\\text{ KB}$ vì kiểm soát tắc nghẽn ưu tiên hơn kiểm soát luồng.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Lượng dữ liệu chưa được xác nhận tối đa là $\\min(\\text{cwnd}, \\text{rwnd}) = 12\\text{ KB}$; nếu sau đó xảy ra **Timeout**, TCP Reno sẽ hạ `cwnd` về **$1\\text{ MSS}$** (giống TCP Tahoe).',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Nếu xảy ra **Timeout**, TCP Reno chỉ giảm `cwnd` đi một nửa nhờ có pha Fast Recovery.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Trong cơ chế ECN (Network-Assisted), router gửi trực tiếp một TCP ACK giả về cho bên gửi mà không cần đi qua bên nhận.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra cửa sổ gửi hiệu dụng: luôn là $\\min(\\text{cwnd}, \\text{rwnd}) = \\min(20, 12) = 12\\text{ KB}$ → loại A.',
              'Kiểm tra phản ứng với **Timeout**: CẢ Tahoe và Reno đều hạ `cwnd = 1 MSS` (Fast Recovery của Reno chỉ áp dụng cho **3 Duplicate ACKs**, KHÔNG áp dụng cho Timeout!) → loại C.',
              'Kiểm tra ECN: Router đánh dấu bit ECN trong **IP header** gửi tiếp tới bên nhận, rồi bên nhận mới bật cờ **ECE** trong TCP ACK báo về bên gửi → loại D.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                items: [
                  String.raw`Bất đẳng thức đồng thời của Flow Control và Congestion Control trong TCP là: $\text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd}, \text{rwnd}) = \min(20, 12) = 12\text{ KB}$.`,
                  'Khi xảy ra **Timeout**, dấu hiệu tắc nghẽn rất nghiêm trọng nên cả **TCP Tahoe** lẫn **TCP Reno** đều đặt $\\text{ssthresh} = \\text{cwnd}/2$ và $\\text{cwnd} = 1\\text{ MSS}$ (quay về Slow Start).',
                  'Trong ECN, router chỉ đánh dấu 2 bit ECN trong IP header; bên nhận phản hồi bằng cờ `ECE` trong TCP ACK và bên gửi xác nhận bằng cờ `CWR`.',
                  '**Kết luận:** Chọn **B**.',
                ],
              },
            ],
            pitfalls: [
              '**Bẫy đáp án C (cực kỳ phổ biến!):** Nghĩ rằng TCP Reno lúc nào cũng chỉ cắt nửa `cwnd` — thực tế gặp **Timeout** thì Reno vẫn cắt về **`1 MSS`** giống hệt Tahoe!',
              'Lấy $\\max(\\text{cwnd}, \\text{rwnd})$ thay vì $\\min(\\text{cwnd}, \\text{rwnd})$.',
            ],
          },
          {
            id: 'csc10008-c3-ex16',
            title: 'Giao thức QUIC (HTTP/3 trên UDP) & Tính công bằng TCP (Slides Eng 3-137..3-140)',
            difficulty: 'basic',
            problem:
              'Căn cứ các slide bài giảng về **QUIC (Quick UDP Internet Connections)** và **TCP Fairness**, phát biểu nào sau đây là **ĐÚNG**?',
            mcqOptions: [
              {
                label: 'A',
                text: 'QUIC là giao thức ở tầng Mạng (thay thế IP) giúp giảm thời gian thiết lập kết nối HTTP/3 xuống còn 1 RTT.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'QUIC chạy ở tầng Ứng dụng trên nền UDP, gộp trạng thái tin cậy, kiểm soát tắc nghẽn và mã hóa TLS vào **1 bắt tay duy nhất (1 RTT)**, đồng thời hỗ trợ nhiều luồng song song **không bị nghẽn đầu dòng (no HOL blocking)**.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Trong QUIC, nếu một gói tin thuộc Stream 1 bị mất, toàn bộ các Stream khác trên cùng kết nối QUIC đều phải dừng chờ giống như HTTP/2 trên TCP.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Nếu một ứng dụng mở 9 kết nối TCP song song chia sẻ cùng một liên kết thắt cổ chai với 1 kết nối TCP khác (cùng RTT), hai ứng dụng vẫn nhận băng thông bằng nhau ($50\\%$ mỗi ứng dụng).',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra Slide Eng 3-137: QUIC là **"application-layer protocol, on top of UDP"** → loại ngay A.',
              'Kiểm tra Slide Eng 3-140: QUIC cung cấp *"separate reliable data transfer, security"* cho từng stream nên **KHÔNG bị HOL blocking** giữa các stream → loại C.',
              'Kiểm tra TCP Fairness: AIMD chia đều theo **từng kết nối TCP**, không phải theo ứng dụng! Mở 9 kết nối song song vs 1 kết nối sẽ chiếm $9/(9+1) = 90\\%$ băng thông → loại D.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: B',
                items: [
                  '**Vị trí & Cơ chế QUIC (Slides Eng 3-137..3-140):** QUIC nằm ở tầng **Application** chạy trên **UDP**, dùng cho **HTTP/3**. Nó gộp bắt tay vận chuyển và bảo mật TLS thành **1 handshake (1 RTT)** thay vì 2 handshake nối tiếp như TCP + TLS.',
                  '**Khử HOL Blocking:** Nhiều stream ứng dụng được ghép kênh trên 1 kết nối QUIC với kiểm soát tắc nghẽn dùng chung (*common congestion control*) nhưng truyền tin cậy độc lập từng stream (*separate RDT*), nên mất gói ở Stream 1 không chặn Stream 2.',
                  '**TCP Fairness:** Vì mỗi kết nối TCP nhận xấp xỉ $R/K$, ứng dụng mở $9$ kết nối TCP song song cạnh tranh với $1$ kết nối khác sẽ chiếm tới $9/10 = 90\\%$ dung lượng đường truyền.',
                  '**Kết luận:** Chọn **B**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm QUIC là giao thức thay thế trực tiếp TCP/UDP ở nhân hệ điều hành (thực tế QUIC nằm ở tầng Application trên nền UDP để đi qua NAT/Firewall mà không cần đổi nhân OS của mọi thiết bị mạng).',
              'Nhầm TCP Fairness chia đều theo **ứng dụng/người dùng** thay vì chia đều theo **số lượng kết nối TCP**.',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt dứt khoát Flow Control (`rwnd`, bảo vệ bên nhận) vs Congestion Control (`cwnd`, bảo vệ lõi mạng), và nhớ cửa sổ gửi $= \\min(\\text{cwnd}, \\text{rwnd})$.',
          'Nắm rõ 2 pha tăng trưởng: **Slow Start** (tăng mũ: `x2/RTT` khi `cwnd < ssthresh`) và **Congestion Avoidance** (AIMD tuyến tính: `+1 MSS/RTT` khi `cwnd >= ssthresh`).',
          'Thuộc lòng khác biệt **Tahoe vs Reno**: Timeout → cả hai hạ `cwnd = 1 MSS`; 3 Duplicate ACKs → Tahoe hạ `1 MSS`, **Reno hạ một nửa (`ssthresh = cwnd/2`, vào Congestion Avoidance)**.',
          'Thuộc 2 công thức thông lượng (Slides Eng 3-148, 3-149): $\\text{Avg} = 0.75\\frac{W}{\\text{RTT}}$ và Mathis $\\frac{1.22\\cdot\\text{MSS}}{\\text{RTT}\\sqrt{L}}$ (đổi byte sang bit nhân 8!).',
          'Biết 3 nguyên nhân phá vỡ TCP Fairness: lưu lượng UDP, mở nhiều kết nối TCP song song, và kết nối có RTT ngắn hơn.',
          'Thuộc 3 ưu điểm của QUIC (HTTP/3 trên UDP): tầng Application trên UDP, bắt tay **1 RTT** (gộp Transport + TLS), và đa luồng **không HOL blocking**.',
        ],
        flashcards: [
          {
            id: 'csc10008-c3-fc23',
            question: 'Khác biệt cốt lõi giữa Kiểm soát luồng (Flow Control) và Kiểm soát tắc nghẽn (Congestion Control) là gì?',
            answer:
              'Flow Control dùng `rwnd` để tránh làm **tràn bộ đệm bên nhận**; Congestion Control dùng `cwnd` để tránh làm **quá tải lõi mạng (router)**. Cửa sổ gửi thực tế là $\\min(\\text{cwnd}, \\text{rwnd})$.',
            tag: 'Flow vs Congestion',
          },
          {
            id: 'csc10008-c3-fc24',
            question: 'Trong pha Slow Start và pha Congestion Avoidance, `cwnd` tăng như thế nào sau mỗi 1 RTT?',
            answer:
              '**Slow Start (`cwnd < ssthresh`):** tăng theo **hàm mũ (gấp đôi mỗi RTT)** — mỗi ACK tăng $+1\\text{ MSS}$. **Congestion Avoidance (`cwnd >= ssthresh`):** tăng **tuyến tính ($+1\\text{ MSS}$ mỗi RTT)**.',
            tag: 'Slow Start / AIMD',
          },
          {
            id: 'csc10008-c3-fc25',
            question: 'TCP Tahoe và TCP Reno xử lý sự kiện **3 Duplicate ACKs** khác nhau ra sao?',
            answer:
              'Cả hai đều đặt $\\text{ssthresh} = \\text{cwnd}/2$. **TCP Tahoe** đặt `cwnd = 1 MSS` (quay về Slow Start), còn **TCP Reno** giảm cửa sổ về một nửa (`cwnd = ssthresh`, qua Fast Recovery) rồi tăng tuyến tính trong Congestion Avoidance.',
            tag: 'Tahoe vs Reno',
          },
          {
            id: 'csc10008-c3-fc26',
            question: 'TCP Tahoe và TCP Reno xử lý sự kiện **Timeout** khác nhau hay giống nhau?',
            answer:
              '**GIỐNG NHAU:** Cả Tahoe và Reno đều đặt $\\text{ssthresh} = \\text{cwnd}/2$ và hạ **`cwnd = 1 MSS`**, quay lại pha Slow Start.',
            tag: 'Tahoe vs Reno',
          },
          {
            id: 'csc10008-c3-fc27',
            question: 'Cơ chế ECN (Explicit Congestion Notification) hoạt động qua các cờ nào ở IP và TCP?',
            answer:
              'Router tắc nghẽn đánh dấu 2 bit **ECN** trong IP header → Bên nhận bật cờ **ECE** (ECN-Echo) trong TCP ACK gửi về → Bên gửi giảm `cwnd` và bật cờ **CWR** (Congestion Window Reduced).',
            tag: 'ECN',
          },
          {
            id: 'csc10008-c3-fc28',
            question: 'Viết công thức thông lượng trung bình của TCP theo $W, \\text{RTT}$ và theo tỷ lệ mất gói $L$ (Mathis).',
            answer: String.raw`$\text{Avg TCP Throughput} = \frac{3}{4}\frac{W}{\text{RTT}} = 0.75\frac{W}{\text{RTT}}$ (bytes/sec) và công thức Mathis: $\frac{1.22 \cdot \text{MSS}}{\text{RTT}\sqrt{L}}$.`,
            tag: 'TCP Throughput',
          },
          {
            id: 'csc10008-c3-fc29',
            question: 'Vì sao UDP và việc mở nhiều kết nối TCP song song làm ảnh hưởng đến TCP Fairness?',
            answer:
              'UDP không giảm tốc khi mạng nghẽn nên có thể lấn át TCP. Còn AIMD chia đều băng thông cho **mỗi kết nối TCP**, nên ứng dụng mở $n$ kết nối song song sẽ chiếm gấp $n$ lần băng thông so với ứng dụng mở 1 kết nối.',
            tag: 'TCP Fairness',
          },
          {
            id: 'csc10008-c3-fc30',
            question: 'QUIC (HTTP/3) cải thiện 2 điểm yếu lớn nhất nào của HTTP/2 trên TCP + TLS?',
            answer:
              '(1) Gộp thiết lập vận chuyển + mã hóa TLS vào **1 bắt tay duy nhất (1 RTT)** thay vì 2 bắt tay nối tiếp; (2) Đa luồng song song có RDT độc lập từng stream nên **loại bỏ nghẽn đầu dòng (no HOL blocking)**.',
            tag: 'QUIC / HTTP/3',
          },
        ],
      },
    ],
  },
];
