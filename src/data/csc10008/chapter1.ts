import type { Chapter } from '../../types/exam';

export const csc10008Part1Chapters: Chapter[] = [
  {
    id: 'CSC10008-c1',
    number: 1,
    title: 'Tổng quan Mạng máy tính, Mô hình OSI/TCP-IP, Môi trường truyền & Thiết bị mạng',
    topics: [
      // =========================================================================
      // TOPIC 1: Tổng quan Mạng máy tính, Chuyển mạch & Đồ hình mạng
      // =========================================================================
      {
        id: 'CSC10008-c1-t1',
        title: 'Tổng quan Mạng máy tính, Chuyển mạch (Circuit vs Packet) & Đồ hình mạng',
        summary:
          'Hệ thống khái niệm cốt lõi từ 01 - Overview.pdf, Introduction.pdf và MMT.pdf: Trọng tâm KTHP gồm cấu trúc Internet (Network Edge, Access Network, Network Core, ISP phân cấp), phân loại mạng (LAN/MAN/WAN, Intranet/Extranet/Internet), kiểu truyền (Unicast/Broadcast/Multicast/Anycast), giao thức (Syntax/Semantics/Timing), Firewall/Proxy và so sánh Chuyển mạch mạch (FDMA/TDMA) vs Chuyển mạch gói; giữ đủ mục Đồ hình mạng (Bus/Star/Ring/Mesh) [Ngoài trọng tâm KTHP].',
        keywords: [
          'mạng máy tính',
          'internet',
          'network edge',
          'access network',
          'network core',
          'tier-1 isp',
          'lan',
          'man',
          'wan',
          'intranet',
          'extranet',
          'unicast',
          'broadcast',
          'multicast',
          'anycast',
          'protocol',
          'syntax',
          'semantics',
          'timing',
          'circuit switching',
          'packet switching',
          'fdma',
          'tdma',
          'statistical multiplexing',
          'store-and-forward',
          'firewall',
          'proxy',
          'topology',
          'bus',
          'star',
          'ring',
          'mesh',
          'arpanet',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'tip',
            title: 'Phạm vi KTHP 80 câu (Ch.1 — Topic 1): Trọng tâm KTHP vs [Ngoài trọng tâm KTHP]',
            content:
              '• **[Trọng tâm KTHP — Học kỹ 100%]:** Cấu trúc Internet (Edge/Access/Core, Routing vs Forwarding), phân loại **LAN / MAN / WAN**, **Intranet / Extranet / Internet**, 4 kiểu truyền **Unicast / Broadcast / Multicast / Anycast**, Giao thức (**Syntax / Semantics / Timing**), **Firewall / Proxy**, và **Circuit Switching (FDMA/TDMA) vs Packet Switching (Statistical Multiplexing, Store-and-Forward)**.\n• **[Ngoài trọng tâm KTHP]:** Mục **Đồ hình mạng (Bus / Ring / Star / Mesh, đồ hình vật lý/logic)** *vẫn giữ đầy đủ để đủ `MMT.pdf` (Mục 01.V, trang 6–7), không ra trong đề thi thử 80 câu KTHP*.',
          },
          {
            type: 'bullets',
            title: '1. Mạng máy tính, Internet & Các thành phần cốt lõi (01 - Overview.pdf & Introduction.pdf)',
            items: [
              '**Mạng máy tính (Computer Network):** Nhiều máy tính/thiết bị kết nối với nhau bằng phương tiện truyền dẫn nhằm liên lạc, trao đổi thông tin (đáng tin cậy *reliable*, công bằng *fair*, hiệu quả *efficient*), tự phát hiện/sửa lỗi (hư, mất, trùng, sai thứ tự), tự tìm đường đi tối ưu và chia sẻ tài nguyên (tập tin, máy in...).',
              '**Internet (Network of Networks):** "Mạng của các mạng" có khả năng truy cập toàn cầu, tổ chức **phân cấp** gồm **Tier-1 ISP** (cấp quốc gia/quốc tế như AT&T, Sprint...), **Tier-2 ISP** (cấp vùng, nhỏ hơn Tier-1) và **Tier-3 / Local ISP** (cung cấp kết nối trực tiếp tới người dùng cuối như Viettel, FPT...; tại Việt Nam các ISP kết nối qua trạm trung chuyển **VNIX** ở Hà Nội và TP.HCM).',
              '**Thành phần bên ngoài (Cấu trúc vật lý):** (1) **Host / End System** nằm ở **Network Edge** (PC, server, laptop, điện thoại chạy ứng dụng mạng); (2) **Phương tiện kết nối (Communication Links)** qua **Access Network** (DSL, Cable/HFC, FTTH, Ethernet, Wi-Fi *Infrastructure* / *Ad-hoc*); (3) **Thiết bị liên mạng (Packet Switches)** nằm ở **Network Core** (Router, Switch) chuyển tiếp dữ liệu.',
              '**Thành phần bên trong (Logic & Dịch vụ):** (1) **Dịch vụ mạng** (Web, Mail, FTP...); (2) **Giao thức (Protocol)**; (3) **Phương thức truyền dữ liệu** (Chuyển mạch mạch *Circuit Switching* và Chuyển mạch gói *Packet Switching*).',
              '**Phân biệt Routing vs Forwarding trong Network Core:** **Routing (Định tuyến)** là xác định đường đi toàn cục từ nguồn tới đích bằng thuật toán định tuyến; **Forwarding (Chuyển tiếp)** là hành động cục bộ tại router đẩy gói tin từ cổng vào sang cổng ra phù hợp dựa trên bảng định tuyến.',
              '**Mốc lịch sử tiêu biểu (`01 - Overview.pdf` Slides 13–16 & `Introduction.pdf` Slides 1-81–1-82):** Ý tưởng đầu tiên của **J.C.R. Licklider (MIT)**; **1969** ra đời **ARPANET** từ phát minh chuyển mạch gói của **Leonard Kleinrock** (kết nối UCLA và Viện nghiên cứu Stanford ngày 21/11/1969); **1970s–1980s** có ALOHAnet, CSNET, NSFNET; **1990s** ARPANET (1990) & NSFNET (1995) đóng cửa, bùng nổ Web (HTML/HTTP — Tim Berners-Lee, Mosaic 1994), Email, P2P; **2005–nay** phát triển băng thông rộng, **SDN (2008)**, Cloud, 4G/5G/Wi-Fi và di động.',
            ],
          },
          {
            type: 'table',
            title: '2. [Trọng tâm KTHP] Phân loại Mạng máy tính theo Địa hình & Phạm vi hoạt động (01 - Overview.pdf Slides 9–11)',
            headers: ['Tiêu chí', 'Loại mạng', 'Phạm vi / Đặc trưng', 'Tốc độ · Chi phí · Tỷ lệ lỗi'],
            rows: [
              [
                'Theo địa hình',
                '**LAN** (Local Area Network)',
                'Cục bộ: phòng máy, tòa nhà, công ty; thuộc 1 đơn vị/tổ chức.',
                'Tốc độ **cao**, chi phí **thấp**, **ít** lỗi.',
              ],
              [
                'Theo địa hình',
                '**MAN** (Metropolitan Area Network)',
                'Đô thị: nhiều LAN ghép lại trong 1 quận, huyện, thành phố; thường thuộc 1 đơn vị/tổ chức.',
                'Tốc độ **trung bình**, chi phí & lỗi **cao hơn LAN**.',
              ],
              [
                'Theo địa hình',
                '**WAN** (Wide Area Network)',
                'Diện rộng: nhiều LAN/MAN kết nối phạm vi quốc gia, châu lục, quốc tế; thuộc nhiều tổ chức.',
                'Tốc độ **thấp hơn**, chi phí **cao**, **nhiều** lỗi hơn LAN/MAN.',
              ],
              [
                'Theo phạm vi',
                '**Intranet**',
                'Mạng nội bộ chỉ dùng trong 1 đơn vị/tổ chức.',
                'Không mở truy cập tự do từ bên ngoài.',
              ],
              [
                'Theo phạm vi',
                '**Extranet**',
                'Là Intranet nhưng cho phép đối tác bên ngoài truy cập **thông qua chứng thực (authentication)**.',
                'Kiểm soát truy cập chặt bằng xác thực.',
              ],
              [
                'Theo phạm vi',
                '**Internet**',
                'Mạng toàn cầu, cho phép bên ngoài truy cập công cộng.',
                'Kết nối liên mạng toàn cầu.',
              ],
              [
                'Theo môi trường',
                '**Có dây vs Không dây**',
                'Có dây dùng cáp (Ethernet, DSL, cáp quang); Không dây dùng sóng vô tuyến gồm **Infrastructure** (qua AP/trạm gốc) và **Ad-hoc** (trực tiếp giữa các nút). *(Chi tiết cáp vật lý & chuẩn Wi-Fi/Bluetooth xem `c1-t4` — [Ngoài trọng tâm KTHP])*.',
                'Có dây ổn định; Không dây linh hoạt cho thiết bị di động.',
              ],
            ],
          },
          {
            type: 'table',
            title: '3. [Trọng tâm KTHP] Các Kiểu truyền (Transmission Modes) — 01 - Overview.pdf Slide 18',
            headers: ['Kiểu truyền', 'Mô tả ngắn gọn', 'Đặc điểm nhận diện trong câu trắc nghiệm'],
            rows: [
              ['**Unicast**', 'Từ **1 node** đến **1 node** duy nhất.', 'Header chứa địa chỉ nguồn và đích cụ thể (1–1).'],
              ['**Broadcast**', 'Từ **1 node** đến **tất cả các node** trong cùng một vùng mạng.', 'Mọi máy trong miền broadcast đều nhận gói tin (1–all).'],
              ['**Multicast**', 'Từ **1 node** đến **1 nhóm node** đã đăng ký.', 'Chỉ các thành viên trong nhóm nhận dữ liệu (1–many).'],
              ['**Anycast**', 'Từ **1 node** đến **1 node bất kỳ** (thường gần nhất) trong một nhóm.', 'Một nhóm chia sẻ địa chỉ, gói chỉ giao tới 1 đại diện (1–one-of-many).'],
            ],
          },
          {
            type: 'bullets',
            title: '4. Giao thức (Protocol), Bức tường lửa (Firewall) & Máy chủ trung gian (Proxy)',
            items: [
              '**Giao thức (Protocol — Slide 19):** Tập hợp quy định, quy tắc để trao đổi dữ liệu giữa các thực thể mạng (VD: HTTP, TCP, IP, PPP), do các tổ chức chuẩn hóa như **IEEE, ANSI, TIA, EIA, ITU-T** xây dựng. Gồm **3 yếu tố cốt lõi**: (1) **Syntax (Cú pháp)** — cấu trúc/định dạng thông điệp; (2) **Semantics (Ngữ nghĩa)** — ý nghĩa từng trường và hành động tương ứng; (3) **Timing (Thời điểm/Thứ tự)** — khi nào gửi, thứ tự gửi/nhận và tốc độ trao đổi.',
              '**Firewall (Bức tường lửa — Slide 30):** Giải pháp phần cứng hoặc phần mềm dùng để bảo vệ hệ thống bằng cách **kiểm soát/lọc luồng dữ liệu** (từ mạng trong ra ngoài và từ ngoài vào trong) dựa trên bộ quy tắc bảo mật (*Access Policy*).',
              '**Proxy Server (Slide 31):** Ứng dụng trung gian đặc biệt **"thay thế" các kết nối** giữa Internal Host (Proxy Client) và Real Server bên ngoài; giúp kiểm soát truy cập, che giấu IP nội bộ và lưu bộ nhớ đệm (*caching*).',
              '**Vấn đề bảo mật phát sinh (Slide 48):** Phần mềm độc hại (virus, trojan, spyware), tấn công mạng, nghe lén thông tin và tội phạm mạng.',
            ],
          },
          {
            type: 'table',
            title: '5. [Trọng tâm KTHP] So sánh Chuyển mạch mạch (Circuit Switching) vs Chuyển mạch gói (Packet Switching)',
            headers: ['Tiêu chí', 'Chuyển mạch mạch (Circuit Switching)', 'Chuyển mạch gói (Packet Switching)'],
            rows: [
              [
                'Nguyên lý & Tài nguyên',
                'Thiết lập mạch riêng trước khi truyền; **dành riêng toàn bộ băng thông/tài nguyên** cho mỗi cuộc gọi suốt phiên (không chia sẻ).',
                'Chia dữ liệu thành các **gói (packet)** có Header (+ Trailer); các gói **chia sẻ chung tài nguyên mạng** theo nhu cầu (*on-demand*).',
              ],
              [
                'Kỹ thuật ghép kênh',
                '**FDMA / FDM** (chia theo dải tần số cố định) hoặc **TDMA / TDM** (chia theo khe thời gian tuần hoàn).',
                '**Statistical Multiplexing** (ghép kênh thống kê) + cơ chế **Store-and-Forward** (nhận đủ trọn gói tại router rồi mới đẩy lên link kế tiếp).',
              ],
              [
                'Ưu điểm chính',
                'Chất lượng ổn định, **không bị tắc nghẽn** khi mạch đã thiết lập, trễ cố định.',
                'Tận dụng băng thông hiệu quả cho dữ liệu rời rạc (*bursty*); **phục vụ nhiều người dùng đồng thời hơn**; không tốn pha thiết lập mạch.',
              ],
              [
                'Nhược điểm chính',
                'Lãng phí băng thông khi im lặng/dữ liệu không liên tục; cần pha thiết lập kết nối; giới hạn cứng số người dùng.',
                'Có thể xảy ra **tắc nghẽn, trễ hàng đợi, mất gói**; tốn overhead cho phần **Header** của mỗi gói; gói có thể đến sai thứ tự.',
              ],
              [
                'Ví dụ ứng dụng',
                'Mạng điện thoại truyền thống (**PSTN**).',
                'Mạng **Internet**, Web, Email, Tin nhắn.',
              ],
            ],
          },
          {
            type: 'table',
            title: '5b. Phân biệt nhanh FDMA vs TDMA trong Chuyển mạch mạch (01 - Overview.pdf Slide 36 & MMT.pdf tr. 6)',
            headers: ['Tiêu chí', 'FDMA / FDM (Frequency Division)', 'TDMA / TDM (Time Division)'],
            rows: [
              ['Cách chia tài nguyên', 'Chia phổ **tần số** thành các băng tần con riêng biệt; mỗi cuộc gọi dùng 1 dải tần xuyên suốt thời gian.', 'Chia **thời gian** thành các khung/khe (*time slot*) tuần hoàn; mỗi cuộc gọi dùng toàn bộ băng thông trong khe của mình.'],
              ['Độ phức tạp & Đồng bộ', 'Thiết kế đơn giản hơn; không cần đồng bộ khe thời gian chặt.', 'Phức tạp hơn vì đòi hỏi **đồng bộ hóa thời gian** chính xác giữa các bên.'],
              ['Độ trễ & Mở rộng', 'Không phải chờ đến lượt khe; giới hạn người dùng theo số dải tần.', 'Phải chờ tới khe thời gian của mình; tận dụng phổ hiệu quả hơn (VD: hệ thống số GSM).'],
            ],
          },
          {
            type: 'diagram',
            title: 'Kiến trúc tổng quát Internet: Network Edge – Access Network – Network Core',
            mermaid: `flowchart LR
  subgraph EDGE["Network Edge (Thiet bi dau cuoi)"]
    H1["PC / Laptop / Smartphone"]
    H2["Web / Mail Server"]
  end
  subgraph ACCESS["Access Network"]
    A1["DSL / Cable / FTTH"]
    A2["Ethernet / Wi-Fi"]
  end
  subgraph CORE["Network Core (Mang loi)"]
    R1["Router ISP (Packet Switching)"]
    R2["Tier-1 / Tier-2 Backbone"]
  end
  H1 --> A1
  H1 --> A2
  A1 --> R1
  A2 --> R1
  R1 --> R2
  R2 --> H2`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: '[Ngoài trọng tâm KTHP] Mục 6 — Đồ hình mạng (Bus / Ring / Star / Mesh & Đồ hình vật lý/logic)',
            content:
              'Nội dung **Đồ hình mạng (Bus / Ring / Star / Mesh, đồ hình vật lý/logic)** bên dưới *vẫn giữ nguyên 100% để đủ `MMT.pdf` (Mục 01.V, trang 6–7), không ra trong đề thi thử 80 câu KTHP*. Khi ôn gấp KTHP, hãy ưu tiên tuyệt đối **LAN/MAN/WAN, Intranet/Extranet/Internet, Unicast/Broadcast/Multicast/Anycast, Protocol (Syntax/Semantics/Timing), Firewall/Proxy và Circuit vs Packet Switching**.',
          },
          {
            type: 'table',
            title: '6. [Ngoài trọng tâm KTHP] So sánh 4 Đồ hình mạng (Network Topology) — 01 - Overview.pdf Slides 39–44',
            headers: ['Đồ hình', 'Cấu trúc kết nối', 'Ưu điểm (Slide 44)', 'Nhược điểm (Slide 44)'],
            rows: [
              [
                '**Bus** (Đường trục)',
                'Mọi node nối chung vào **1 đường cáp trục**, hai đầu có **Terminator** (Thinnet tối đa ~30 máy).',
                'Tiết kiệm cáp, rẻ tiền, dễ lắp đặt, hệ thống đơn giản và dễ mở rộng.',
                'Chậm đi khi lưu lượng cao; **khó khoanh vùng sự cố**; đứt cáp trục ảnh hưởng nhiều người dùng.',
              ],
              [
                '**Star** (Hình sao)',
                'Mọi node nối trực tiếp vào **1 thiết bị trung tâm** (Hub / Switch).',
                'Dễ sửa đổi và thêm máy mới; giám sát/quản lý tập trung; **1 máy hỏng không ảnh hưởng mạng**.',
                'Phụ thuộc điểm trung tâm (**Single Point of Failure**): thiết bị trung tâm hỏng thì toàn mạng ngừng hoạt động.',
              ],
              [
                '**Ring** (Hình vòng)',
                'Các node nối tiếp nhau thành **1 vòng tròn khép kín**.',
                'Quyền truy cập đồng đều cho mọi máy; hiệu suất ổn định ngay cả khi nhiều người dùng.',
                '**1 máy/đoạn hỏng có thể làm sập cả vòng**; khó xác định sự cố; cấu hình lại gây gián đoạn mạng.',
              ],
              [
                '**Mesh** (Hình lưới)',
                'Một node nối với nhiều node (gồm **Mesh toàn phần** — mọi cặp nối trực tiếp — và **Mesh bán phần**).',
                'Độ **dự phòng và tin cậy cao nhất**; khắc phục/khoanh vùng sự cố dễ dàng.',
                '**Chi phí rất đắt** do cần rất nhiều dây cáp và cổng kết nối.',
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: '[Ngoài trọng tâm KTHP] Phân biệt Đồ hình Vật lý (Physical Topology) vs Đồ hình Logic (Logical Topology) — Slide 39',
            content:
              '**Đồ hình vật lý** mô tả cách đi dây/bố trí đường truyền thật sự ngoài thực tế; **Đồ hình logic** mô tả con đường mà dữ liệu thật sự di chuyển bên trong mạng (VD: mạng dùng Hub đấu dây vật lý dạng *Star*, nhưng dữ liệu phát quảng bá chung 1 đường truyền nên hoạt động logic tương tự *Bus*).',
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ẩn dụ nhà hàng cho Circuit Switching vs Packet Switching',
              content:
                '[Gợi ý tư duy] **Circuit Switching** giống như **đặt bao trọn một bàn tiệc riêng**: dù bạn ngồi nói chuyện mà không ăn (im lặng), bàn vẫn bị giữ kín và không ai khác được ngồi — chắc chắn không bao giờ thiếu chỗ khi đã đặt, nhưng lãng phí nếu ít dùng. **Packet Switching** giống **quán ăn nhanh không đặt chỗ**: ai cần ăn thì vào, ăn xong nhường chỗ cho người khác — phục vụ được đông khách gấp nhiều lần trên cùng mặt bằng, chỉ khi quá đông cùng giờ cao điểm mới phải xếp hàng chờ (queuing delay).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Nhớ nhanh 3 từ khóa phân biệt Firewall – Proxy – Routing/Forwarding',
              content:
                '[Gợi ý tư duy] **Firewall** = "Bảo vệ cổng" (chặn/cho phép lưu lượng theo luật bảo mật); **Proxy** = "Người đại diện trung gian" (đứng ra gửi yêu cầu thay client và có thể lưu cache); **Routing** = "Tra bản đồ chọn lộ trình" (toàn mạng), còn **Forwarding** = "Rẽ đúng làn tại ngã tư" (cục bộ tại 1 router).',
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Bài toán định lượng kinh điển: Vì sao Packet Switching phục vụ nhiều user hơn Circuit Switching? (Introduction.pdf & MMT_OnThi_15Phut.pdf)',
              content: String.raw`Xét đường truyền băng thông tổng $R = 1\text{ Gbps} = 1000\text{ Mbps}$. Mỗi người dùng cần tốc độ $100\text{ Mbps}$ khi hoạt động (*active*), nhưng chỉ hoạt động $10\%$ thời gian ($p = 0.1$) và nhàn rỗi $90\%$ thời gian ($1 - p = 0.9$).`,
            },
            {
              type: 'formula',
              title: 'So sánh số người dùng đồng thời: Circuit Switching vs Packet Switching',
              formula: String.raw`\begin{aligned}
N_{\text{circuit}} &= \frac{1000\text{ Mbps}}{100\text{ Mbps/user}} = 10\text{ users} \\
P_{\text{congestion}}(N = 35) &= P(X > 10) = \sum_{k=11}^{35} \binom{35}{k} (0.1)^k (0.9)^{35-k} \approx 0.000424 < 0.0005
\end{aligned}`,
              condition: String.raw`Với $X \sim B(35, 0.1)$ là số user cùng hoạt động tại một thời điểm: xác suất bị nghẽn (có từ $11$ user trở lên cùng truyền) chỉ khoảng $0.042\%$, nên Packet Switching phục vụ tới $35$ user (gấp $3.5$ lần Circuit Switching)!`,
            },
          ],
          patterns: [
            {
              signal: 'Câu trắc nghiệm hỏi về "cấp phát tài nguyên cố định / thiết lập mạch trước / không nghẽn / PSTN".',
              method: 'Chọn ngay **Circuit Switching (Chuyển mạch mạch)**; loại ngay Packet Switching và Store-and-Forward.',
              note: 'Nếu đề nói "chia theo tần số" chọn **FDM/FDMA**; "chia theo khe thời gian" chọn **TDM/TDMA**.',
            },
            {
              signal: 'Câu trắc nghiệm nhắc tới "Statistical Multiplexing / chia sẻ tài nguyên theo nhu cầu / Store-and-Forward / dữ liệu rời rạc".',
              method: 'Chọn ngay **Packet Switching (Chuyển mạch gói)**.',
              note: 'Nhớ con số chuẩn đề thi HCMUS: 1 Gbps, 100 Mbps/user, active 10% -> Circuit = 10 user, Packet = 35 user.',
            },
            {
              signal: 'Câu trắc nghiệm hỏi 3 thành phần của Protocol (giao thức): định dạng, ý nghĩa, thứ tự/thời điểm.',
              method: 'Ánh xạ 1–1: Định dạng/cấu trúc = **Syntax**; Ý nghĩa/hành động = **Semantics**; Thời điểm/thứ tự/tốc độ = **Timing**.',
            },
            {
              signal: 'Câu trắc nghiệm hỏi về kiểu truyền "1 đến 1 / 1 đến tất cả / 1 đến 1 nhóm / 1 đến 1 máy bất kỳ trong nhóm".',
              method: 'Tương ứng chính xác: **Unicast** (1–1), **Broadcast** (1–all), **Multicast** (1–group), **Anycast** (1–any in group).',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Câu trắc nghiệm hỏi "đồ hình nào có điểm hỏng đơn ở trung tâm" vs "độ dự phòng cao nhất nhưng tốn cáp nhất".',
              method: 'Điểm hỏng đơn ở nút trung tâm = **Star**; Dự phòng cao nhất & đắt cáp nhất = **Mesh**; Dùng terminator ở 2 đầu cáp trục = **Bus**.',
              note: 'Giữ lại để đủ nội dung `MMT.pdf` (không ra trong đề thi thử 80 câu KTHP).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c1-ex1',
            title: 'Bài toán định lượng Circuit Switching vs Packet Switching (Introduction.pdf & MMT_OnThi_15Phut.pdf)',
            difficulty: 'basic',
            problem: String.raw`Một đường truyền có băng thông $1\text{ Gbps}$ được chia sẻ cho các người dùng, mỗi người dùng cần $100\text{ Mbps}$ khi truyền dữ liệu nhưng chỉ hoạt động $10\%$ thời gian. Với **Chuyển mạch mạch (Circuit Switching)** và **Chuyển mạch gói (Packet Switching)** (cho phép xác suất tắc nghẽn rất nhỏ $< 0.0005$), số lượng người dùng có thể hỗ trợ tương ứng là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: 'Circuit Switching: $10$ user; Packet Switching: $35$ user.', isCorrect: true },
              { label: 'B', text: 'Circuit Switching: $35$ user; Packet Switching: $10$ user.', isCorrect: false },
              { label: 'C', text: 'Circuit Switching: $100$ user; Packet Switching: $10$ user.', isCorrect: false },
              { label: 'D', text: 'Cả hai đều chỉ hỗ trợ tối đa đúng $10$ user.', isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Nhận diện nhanh): Chuyển mạch mạch phải cấp cố định $100\text{ Mbps}$ cho mỗi user nên chỉ chia đều $1000 / 100 = 10$ user -> loại ngay B, C.`,
              String.raw`Bước 2 (Phân biệt A vs D): Vì mỗi user chỉ active $10\%$ thời gian nên Packet Switching tận dụng ghép kênh thống kê (*statistical multiplexing*), phục vụ nhiều hơn $10$ user rất nhiều (chuẩn Kurose-Ross & tài liệu ôn 15 phút: $35$ user).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Kiểm chứng toán học',
                formula: String.raw`\begin{aligned}
N_{\text{circuit}} &= \frac{1000\text{ Mbps}}{100\text{ Mbps}} = 10 \\
P(X > 10 \mid N = 35,\ p = 0.1) &= \sum_{k=11}^{35} \binom{35}{k}(0.1)^k(0.9)^{35-k} \approx 0.000424 < 0.0005
\end{aligned}`,
                condition: 'Chọn đáp án A.',
              },
              {
                type: 'bullets',
                title: 'Loại trừ các phương án sai',
                items: [
                  '**Loại B:** Đảo ngược hoàn toàn bản chất Circuit và Packet Switching.',
                  String.raw`**Loại C:** Nhầm $1000 / 10 = 100$ (chia cho phần trăm hoạt động thay vì tốc độ $100\text{ Mbps}$).`,
                  '**Loại D:** Bỏ qua ưu thế chia sẻ tài nguyên theo thống kê của chuyển mạch gói.',
                ],
              },
            ],
            pitfalls: [
              String.raw`Đừng nhầm lẫn rằng Packet Switching luôn không bao giờ tắc nghẽn: với $35$ user vẫn có xác suất nghẽn nhỏ $0.0424\%$ khi $> 10$ người cùng truyền đồng thời.`,
            ],
          },
          {
            id: 'csc10008-c1-ex2',
            title: '[Gợi ý tư duy] Nhận diện Kiểu truyền (Anycast vs Multicast) & Yếu tố Giao thức',
            difficulty: 'basic',
            problem:
              '[Gợi ý tư duy] Trong các kiểu truyền dữ liệu trên mạng máy tính (`01 - Overview.pdf` Slide 18), kiểu truyền nào gửi gói tin từ **1 node nguồn đến 1 node bất kỳ (thường gần nhất) thuộc một nhóm các node đích**?',
            mcqOptions: [
              { label: 'A', text: 'Unicast', isCorrect: false },
              { label: 'B', text: 'Broadcast', isCorrect: false },
              { label: 'C', text: 'Multicast', isCorrect: false },
              { label: 'D', text: 'Anycast', isCorrect: true },
            ],
            thinkingSteps: [
              'Bước 1 (Bắt từ khóa): "1 node bất kỳ trong một nhóm" -> dịch sát nghĩa tiếng Anh là **Any** (bất kỳ) + **cast** (truyền) = **Anycast**.',
              'Bước 2 (Loại nhanh): Unicast là 1–1 cố định; Broadcast là 1–tất cả; Multicast là 1–tất cả thành viên trong nhóm.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích đáp án đúng (D) và loại đáp án sai',
                items: [
                  '**Đúng (D — Anycast):** Đúng định nghĩa Slide 18: truyền từ 1 node đến 1 node bất kỳ trong một nhóm.',
                  '**Sai (A — Unicast):** Truyền từ 1 node đến đúng 1 node đích xác định.',
                  '**Sai (B — Broadcast):** Truyền từ 1 node đến tất cả các node trong vùng mạng.',
                  '**Sai (C — Multicast):** Truyền từ 1 node đến cả nhóm node (mọi thành viên nhóm đều nhận, không phải chỉ 1 node bất kỳ).',
                ],
              },
            ],
            pitfalls: [
              'Bẫy rất hay gặp: nhầm **Multicast** (gửi cho cả nhóm) với **Anycast** (gửi cho 1 đại diện bất kỳ trong nhóm).',
            ],
          },
          {
            id: 'csc10008-c1-ex3',
            title: '[Ngoài trọng tâm KTHP] [Gợi ý tư duy] Phân tích Ưu/Nhược điểm Đồ hình mạng (Topology)',
            difficulty: 'medium',
            problem:
              '[Gợi ý tư duy] Một công ty muốn thiết kế mạng LAN cho văn phòng sao cho **khi 1 máy tính trạm gặp sự cố hỏng card mạng hoặc đứt cáp riêng thì các máy còn lại vẫn hoạt động bình thường**, dễ quản lý tập trung và tiết kiệm cáp hơn Mesh. Đồ hình nào phù hợp nhất và rủi ro lớn nhất của nó là gì?',
            mcqOptions: [
              { label: 'A', text: 'Đồ hình Bus — rủi ro lớn nhất là phải dùng quá nhiều cáp.', isCorrect: false },
              { label: 'B', text: 'Đồ hình Ring — rủi ro lớn nhất là các máy không có quyền truy cập đều.', isCorrect: false },
              { label: 'C', text: 'Đồ hình Star — rủi ro lớn nhất là nếu thiết bị trung tâm hỏng thì toàn mạng ngừng hoạt động.', isCorrect: true },
              { label: 'D', text: 'Đồ hình Mesh toàn phần — rủi ro lớn nhất là đứt 1 dây làm sập toàn mạng.', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Bắt từ khóa): "1 máy hỏng không ảnh hưởng mạng" + "quản lý tập trung" + "tiết kiệm hơn Mesh" -> chỉ có **Star** thỏa mãn.',
              'Bước 2 (Kiểm tra vế sau): Nhược điểm kinh điển của Star trên Slide 44 là điểm hỏng đơn (*centralized point fails -> network fails*).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Phân tích từng lựa chọn theo Slide 44 (01 - Overview.pdf)',
                items: [
                  '**Đúng (C):** Đồ hình Star dễ thêm/bớt máy, quản lý tập trung, 1 máy trạm lỗi không ảnh hưởng phần còn lại, nhưng phụ thuộc hoàn toàn vào thiết bị trung tâm.',
                  '**Sai (A):** Bus tiết kiệm cáp nhất (không phải dùng quá nhiều cáp), nhưng đứt cáp trục ảnh hưởng nhiều người dùng.',
                  '**Sai (B):** Ring cung cấp quyền truy cập đồng đều, nhưng 1 máy hỏng có thể ảnh hưởng toàn vòng.',
                  '**Sai (D):** Mesh tốn cáp nhất và có tính dự phòng cao (đứt 1 dây không làm sập mạng).',
                ],
              },
            ],
            pitfalls: [
              'Nhớ cặp đối lập: trong **Star**, hỏng 1 máy trạm không sao nhưng hỏng nút trung tâm thì sập cả mạng; trong **Ring**, hỏng 1 máy trạm cũng có thể làm gián đoạn cả vòng.',
            ],
          },
          {
            id: 'csc10008-c1-ex4',
            title: '[Gợi ý tư duy] Phân biệt Intranet / Extranet, Firewall & Proxy',
            difficulty: 'basic',
            problem:
              '[Gợi ý tư duy] Phát biểu nào sau đây **SAI** khi nói về phạm vi mạng, Firewall và Proxy theo bài giảng `01 - Overview.pdf`?',
            mcqOptions: [
              { label: 'A', text: 'Extranet là mạng Intranet có cho phép đối tượng bên ngoài truy cập vào thông qua cơ chế chứng thực.', isCorrect: false },
              { label: 'B', text: 'Firewall dùng để kiểm soát luồng dữ liệu đi ra và đi vào mạng theo các quy tắc bảo mật.', isCorrect: false },
              { label: 'C', text: 'Proxy hoạt động như ứng dụng trung gian "thay thế" các kết nối giữa client nội bộ và server bên ngoài.', isCorrect: false },
              { label: 'D', text: 'Mạng WAN luôn có tốc độ cao hơn, chi phí thấp hơn và ít lỗi hơn mạng LAN.', isCorrect: true },
            ],
            thinkingSteps: [
              'Bước 1 (Chú ý từ khóa phủ định): Đề hỏi câu **SAI**!',
              'Bước 2 (Quét nhanh): A, B, C đều đúng từng chữ với Slides 10, 30, 31; riêng D đảo ngược hoàn toàn đặc tính của LAN và WAN trên Slide 9.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đối chiếu trực tiếp 01 - Overview.pdf',
                items: [
                  '**Chọn D (Phát biểu SAI):** Theo Slide 9, **LAN** mới có tốc độ cao, ít lỗi, rẻ tiền; còn **WAN** có phạm vi quốc gia/quốc tế nên chậm hơn, nhiều lỗi hơn và chi phí cao hơn LAN và MAN.',
                  '**A, B, C đều ĐÚNG:** Khớp chính xác Slide 10 (Intranet/Extranet), Slide 30 (Firewall) và Slide 31 (Proxy).',
                ],
              },
            ],
            pitfalls: [
              'Luôn gạch chân từ **"KHÔNG / SAI / NGOẠI TRỪ"** trong đề trắc nghiệm CSC10008 để tránh chọn nhầm câu đúng đầu tiên đọc thấy.',
            ],
          },
        ],
        quickChecklist: [
          '[Trọng tâm KTHP] Phân biệt được Network Edge (hosts), Access Network và Network Core (routers, Routing vs Forwarding).',
          '[Trọng tâm KTHP] Thuộc bảng so sánh LAN / MAN / WAN và Intranet / Extranet / Internet.',
          '[Trọng tâm KTHP] Phân biệt chính xác 4 kiểu truyền (Unicast, Broadcast, Multicast, Anycast) và 3 yếu tố của Protocol (Syntax, Semantics, Timing).',
          '[Trọng tâm KTHP] So sánh rành mạch Circuit Switching (FDMA/TDMA, 10 user) vs Packet Switching (Statistical Multiplexing, Store-and-Forward, 35 user).',
          '[Ngoài trọng tâm KTHP — giữ đủ MMT.pdf] Nắm ưu/nhược điểm 4 đồ hình mạng (Bus, Star, Ring, Mesh) và phân biệt Đồ hình vật lý/logic.',
        ],
        flashcards: [
          {
            id: 'csc10008-c1-fc1',
            question: 'Routing và Forwarding khác nhau thế nào trong Network Core?',
            answer:
              '**Routing (Định tuyến)** là hành động toàn cục xác định đường đi từ nguồn đến đích; **Forwarding (Chuyển tiếp)** là hành động cục bộ tại router đẩy gói tin từ cổng vào sang cổng ra dựa vào bảng định tuyến.',
            tag: 'Network Core',
          },
          {
            id: 'csc10008-c1-fc2',
            question: 'Nêu 3 yếu tố cơ bản cấu thành một Giao thức mạng (Protocol).',
            answer:
              '1) **Syntax (Cú pháp):** định dạng/cấu trúc thông điệp; 2) **Semantics (Ngữ nghĩa):** ý nghĩa thông điệp & hành động kèm theo; 3) **Timing (Thời điểm):** thời gian và thứ tự trao đổi.',
            tag: 'Protocol',
          },
          {
            id: 'csc10008-c1-fc3',
            question: 'So sánh Intranet, Extranet và Internet theo phạm vi hoạt động.',
            answer:
              '**Intranet:** mạng nội bộ trong 1 đơn vị. **Extranet:** Intranet nhưng cho phép bên ngoài truy cập có **chứng thực**. **Internet:** mạng toàn cầu cho phép truy cập công cộng.',
            tag: 'Phân loại mạng',
          },
          {
            id: 'csc10008-c1-fc4',
            question: 'Phân biệt nhanh Unicast, Broadcast, Multicast và Anycast.',
            answer:
              '**Unicast:** 1 -> 1 node; **Broadcast:** 1 -> tất cả node trong vùng mạng; **Multicast:** 1 -> cả 1 nhóm node; **Anycast:** 1 -> 1 node bất kỳ trong 1 nhóm.',
            tag: 'Kiểu truyền',
          },
          {
            id: 'csc10008-c1-fc5',
            question: 'Link 1 Gbps, mỗi user cần 100 Mbps và chỉ active 10% thời gian: Circuit Switching vs Packet Switching hỗ trợ bao nhiêu user?',
            answer:
              '**Circuit Switching:** tối đa **$10$ user** ($1000/100$). **Packet Switching:** tới **$35$ user** với xác suất tắc nghẽn $P(X > 10) \\approx 0.000424 < 0.0005$.',
            tag: 'Switching',
          },
          {
            id: 'csc10008-c1-fc6',
            question: 'FDMA và TDMA khác nhau ở điểm cốt lõi nào?',
            answer:
              '**FDMA** chia phổ **tần số** thành các kênh cố định cho từng cuộc gọi; **TDMA** chia **thời gian** thành các khe (*time slot*) tuần hoàn nên đòi hỏi đồng bộ hóa thời gian chặt.',
            tag: 'Circuit Switching',
          },
          {
            id: 'csc10008-c1-fc7',
            question: 'Phân biệt nhanh vai trò của Firewall và Proxy Server.',
            answer:
              '**Firewall:** lọc và kiểm soát luồng dữ liệu vào/ra mạng theo quy tắc bảo mật. **Proxy:** máy chủ trung gian "thay thế" kết nối giữa client và server đích, có thể lưu cache và ẩn IP client.',
            tag: 'Security',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Hiệu năng mạng — Độ trễ (Delay), Mất gói & Thông lượng
      // =========================================================================
      {
        id: 'CSC10008-c1-t2',
        title: 'Hiệu năng mạng: 4 Nguồn Độ trễ (Delay), Mất gói & Thông lượng (Throughput)',
        summary:
          'Làm chủ toàn bộ công thức tính hiệu năng trong 01 - Overview.pdf (Slides 21–29) và Introduction.pdf: Bandwidth vs Throughput, 4 thành phần độ trễ nút mạng, cường độ lưu lượng La/R & mất gói, Store-and-Forward qua N liên kết vs Pipelining, Bottleneck Link và các lệnh đo trễ (ping, tracert, pathping).',
        keywords: [
          'bandwidth',
          'throughput',
          'bottleneck link',
          'nodal delay',
          'processing delay',
          'queuing delay',
          'transmission delay',
          'propagation delay',
          'traffic intensity',
          'packet loss',
          'store-and-forward',
          'pipelining',
          'jitter',
          'ping',
          'tracert',
          'pathping',
        ],
        coreTheory: [
          {
            type: 'table',
            title: '1. Các đại lượng Hiệu năng mạng (01 - Overview.pdf Slide 21 & Tong_hop_ly_thuyet tr. 3)',
            headers: ['Thuật ngữ', 'Ý nghĩa', 'Đơn vị & Lưu ý trắc nghiệm'],
            rows: [
              [
                '**Bandwidth** (Băng thông lý thuyết)',
                'Lượng thông tin tối đa có thể truyền trên một kết nối trong một đơn vị thời gian (lý tưởng).',
                String.raw`bps ($\text{bit/s}$), Kbps ($10^3$), Mbps ($10^6$), Gbps ($10^9$).`,
              ],
              [
                '**Throughput** (Thông lượng thực tế)',
                'Tốc độ dữ liệu **thực tế** truyền được giữa người gửi và người nhận; luôn **nhỏ hơn** băng thông lý thuyết.',
                'Phụ thuộc thiết bị liên mạng, topology, số lượng user, tốc độ máy user/server và nút cổ chai (*bottleneck link*).',
              ],
              [
                '**Latency / Delay** (Độ trễ)',
                'Tổng thời gian cần để truyền gói tin đi qua nút mạng hoặc từ đầu tới cuối.',
                'Giây (s), mili-giây (ms), micro-giây (us).',
              ],
              [
                '**Packet Loss** (Mất gói)',
                'Tỷ lệ gói tin bị loại bỏ (*drop*) khi hàng đợi (buffer) của router bị tràn đầy.',
                'Xảy ra khi lưu lượng đến vượt khả năng truyền ra ($La/R > 1$).',
              ],
              [
                '**Jitter** (Biến thiên độ trễ)',
                'Sự thay đổi/chênh lệch độ trễ giữa các gói tin liên tiếp trong cùng một luồng.',
                'Rất quan trọng với VoIP và video thời gian thực (ms).',
              ],
            ],
          },
          {
            type: 'formula',
            title: '2. Công thức Tổng Độ trễ tại một nút mạng (Nodal Delay — 01 - Overview.pdf Slides 22–25)',
            formula: String.raw`\begin{aligned}
d_{\text{nodal}} &= d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}} \\
d_{\text{trans}} &= \frac{L}{R} \quad (\text{s}), \qquad d_{\text{prop}} = \frac{d}{s} \quad (\text{or } \frac{d}{c}) \quad (\text{s})
\end{aligned}`,
            condition: String.raw`Quy đổi đơn vị bắt buộc: $L$ tính bằng **bit** ($1\text{ byte} = 8\text{ bits}$); $R$ tính bằng **bps** ($1\text{ Mbps} = 1000^2\text{ bps} = 10^6\text{ bps}$ theo đúng Slide 23); $d$ tính bằng mét ($\text{m}$); tốc độ lan truyền $s$ (hoặc $c$) trong cáp $\approx 2 \times 10^8\text{ m/s}$ đến $3 \times 10^8\text{ m/s}$.`,
          },
          {
            type: 'table',
            title: '3. Phân biệt 4 thành phần của Độ trễ nút mạng (Cực hay ra trắc nghiệm!)',
            headers: ['Thành phần', 'Bản chất vật lý', 'Phụ thuộc đại lượng nào?', 'Độ lớn điển hình'],
            rows: [
              [
                String.raw`**$d_{\text{proc}}$** (Nodal Processing)`,
                'Thời gian router kiểm tra lỗi bit, đọc header và tra bảng để chọn cổng ra.',
                'Tốc độ CPU / phần cứng router.',
                'Rất nhỏ (thường vài micro-giây hoặc nhỏ hơn).',
              ],
              [
                String.raw`**$d_{\text{queue}}$** (Queuing Delay)`,
                'Thời gian gói tin nằm chờ trong bộ đệm (*buffer*) đến lượt được đẩy lên đường truyền.',
                'Mức độ tắc nghẽn và số lượng gói tin đến trước nó ($La/R$).',
                'Biến động mạnh: từ $0$ đến hàng chục ms (hoặc $\\to \\infty$ khi $La/R \\to 1$).',
              ],
              [
                String.raw`**$d_{\text{trans}}$** (Transmission Delay)`,
                'Thời gian **đẩy toàn bộ các bit của gói tin** từ giao diện mạng lên đường truyền.',
                String.raw`Kích thước gói $L$ và băng thông link $R$ ($L/R$). **Không** phụ thuộc khoảng cách $d$!`,
                'Từ vài micro-giây đến mili-giây.',
              ],
              [
                String.raw`**$d_{\text{prop}}$** (Propagation Delay)`,
                'Thời gian **1 bit/tín hiệu vật lý lan truyền** dọc theo dây dẫn từ đầu bên này sang đầu bên kia.',
                String.raw`Chiều dài đường truyền $d$ và tốc độ truyền sóng $s$ ($d/s$). **Không** phụ thuộc $L$ hay $R$!`,
                'Từ vài micro-giây (LAN) đến vài trăm mili-giây (liên lục địa/vệ tinh).',
              ],
            ],
          },
          {
            type: 'formula',
            title: '4. Cường độ lưu lượng, Store-and-Forward (N liên kết) & Thông lượng nút cổ chai',
            formula: String.raw`\begin{aligned}
I &= \frac{L \cdot a}{R} \qquad (\text{Traffic intensity: } I > 1 \implies d_{\text{queue}} \to \infty,\ \text{packet loss}) \\
d_{\text{end-to-end}}^{(1\text{ pkt})} &= N \cdot \frac{L}{R}, \qquad d_{\text{end-to-end}}^{(P\text{ pkts})} = (N + P - 1) \cdot \frac{L}{R} \\
\text{Throughput}_{\text{1 flow}} &= \min(R_s, R_c), \qquad \text{Throughput}_{\text{shared}} = \min\!\left(R_s, R_c, \frac{R}{N}\right)
\end{aligned}`,
            condition: String.raw`Trong đó: $a$ là tốc độ gói đến trung bình ($\text{packets/s}$); công thức $N \cdot L/R$ và $(N+P-1)L/R$ áp dụng cho $N$ liên kết nối tiếp cùng tốc độ $R$ (bỏ qua $d_{\text{prop}}, d_{\text{proc}}, d_{\text{queue}}$); $R_s, R_c$ là tốc độ link truy cập server/client và $R$ là link lõi dùng chung cho $N$ kết nối (mỗi kết nối chia đều $R/N$).`,
          },
          {
            type: 'bullets',
            title: '5. Các lệnh kiểm tra độ trễ & chẩn đoán đường truyền (01 - Overview.pdf Slides 27–29)',
            items: [
              '**`ping <IP/domain>`:** Gửi gói tin thăm dò (ICMP Echo) để kiểm tra kết nối tới đích, đo thời gian khứ hồi **RTT** (*Minimum, Maximum, Average*) và tỷ lệ mất gói (`Lost = 0%`).',
              '**`tracert` (Windows) / `traceroute` (Linux/macOS):** Liệt kê danh sách từng router trung gian (*hop*) dọc đường đi từ nguồn tới đích kèm 3 lần đo RTT tại mỗi hop.',
              '**`pathping` (Windows — Slide 28–29):** Kết hợp giữa `tracert` và `ping` — vừa dò lộ trình các hop, vừa gửi hàng loạt gói (VD: 100 gói) để thống kê chi tiết **tỷ lệ mất gói tại từng nút và từng liên kết** (`Source to Here` và `This Node/Link`).',
            ],
          },
          {
            type: 'diagram',
            title: 'Hành trình gói tin qua một nút mạng và 4 thành phần độ trễ',
            mermaid: `flowchart TB
  IN["Goi tin den cong vao"] --> PROC["d_proc (Xu ly header, kiem loi)"]
  PROC --> QUEUE["d_queue (Cho trong hang doi buffer)"]
  QUEUE --> TRANS["d_trans = L / R (Day bit len link)"]
  TRANS --> PROP["d_prop = d / s (Lan truyen tren day)"]
  PROP --> OUT["Den nut ke tiep"]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ẩn dụ đoàn xe qua trạm thu phí (Caravan Analogy) — Phân biệt d_trans vs d_prop',
              content:
                '[Gợi ý tư duy] Hãy coi 1 gói tin là một **đoàn 10 chiếc ô tô** đi qua trạm thu phí ra đường cao tốc dài $100\\text{ km}$: thời gian nhân viên thu phí cho cả 10 xe đi qua barie chính là **$d_{\\text{trans}} = L/R$** (xe đông $L$ lớn hoặc thu phí chậm $R$ nhỏ thì lâu hơn); còn thời gian 1 chiếc xe chạy từ trạm A đến trạm B là **$d_{\\text{prop}} = d/s$** (chỉ phụ thuộc độ dài đường $d$ và vận tốc chạy xe $s$, hoàn toàn độc lập với tốc độ thu phí $R$!).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ẩn dụ ống nước nối tiếp cho Thông lượng & Nút cổ chai (Bottleneck Link)',
              content:
                '[Gợi ý tư duy] Khi nước chảy qua nhiều đoạn ống có đường kính khác nhau nối tiếp ($R_s$, $R/N$, $R_c$), lưu lượng tối đa chảy ra cuối ống **luôn bị chặn bởi đoạn ống hẹp nhất** — tức $\\min(R_s, R_c, R/N)$. Nâng cấp đoạn ống đã rộng sẵn sẽ không làm tăng thông lượng tổng thể!',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Quy trình 4 bước bấm máy không bao giờ sai đơn vị cho bài toán Độ trễ',
              items: [
                String.raw`**Bước 1 — Đổi toàn bộ kích thước gói $L$ sang bit:** Gặp **Bytes** lập tức nhân $8$ ($100\text{ bytes} = 800\text{ bits}$; $1000\text{ bytes} = 8000\text{ bits}$).`,
                String.raw`**Bước 2 — Đổi tốc độ đường truyền $R$ theo lũy thừa của $10$:** Trong mạng máy tính (và đúng Slide 23), $1\text{ Kbps} = 10^3\text{ bps}$, $1\text{ Mbps} = 10^6\text{ bps}$, $1\text{ Gbps} = 10^9\text{ bps}$ (KHÔNG dùng $1024^2$ cho tốc độ bit!).`,
                String.raw`**Bước 3 — Đồng bộ đơn vị $d$ và $s$:** Nếu $d$ là $\text{km}$ thì đổi về $\text{m}$ ($\times 1000$); nếu $s$ cho $\text{km/h}$ thì chia $3.6$ để ra $\text{m/s}$ (VD: $360\,000\text{ km/h} = 100\,000\text{ m/s} = 100\text{ km/s}$).`,
                String.raw`**Bước 4 — Đọc kỹ số liên kết $N$ và số gói $P$:** $1$ gói qua $N$ link cùng tốc độ $R$ mất $N(L/R)$ (do Store-and-Forward tại $N-1$ router); $P$ gói gửi liên tiếp dạng pipelining mất $(N + P - 1)(L/R)$ (cộng thêm tổng $d_{\text{prop}}$ nếu đề không bỏ qua trễ lan truyền).`,
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề ghi "trễ do tốc độ truyền / thời gian đưa hết gói tin lên đường truyền".',
              method: String.raw`Dùng **$d_{\text{trans}} = L/R$** (nhớ đổi $L$ từ byte sang bit bằng cách $\times 8$).`,
              note: 'Bẫy phổ biến nhất: quên nhân 8 khi đề cho $L$ theo byte/KB!',
            },
            {
              signal: 'Đề ghi "trễ trên đường truyền / thời gian 1 bit di chuyển từ nguồn đến đích" hoặc cho khoảng cách $d$ và vận tốc $c, s$.',
              method: String.raw`Dùng **$d_{\text{prop}} = d/s$**; loại ngay các đáp án phụ thuộc kích thước gói $L$ hoặc băng thông $R$.`,
            },
            {
              signal: String.raw`Đề hỏi hành vi hàng đợi khi cường độ lưu lượng $La/R \approx 0$, $La/R \to 1$, hoặc $La/R > 1$.`,
              method: String.raw`$La/R \approx 0 \implies d_{\text{queue}}$ nhỏ; $La/R \to 1 \implies d_{\text{queue}}$ tăng vọt rất lớn; $La/R > 1 \implies d_{\text{queue}} \to \infty$ và xảy ra **mất gói (packet loss)**.`,
            },
            {
              signal: String.raw`Đề cho $N$ kết nối cùng tải file qua đường trục chung tốc độ $R$, đường truy cập server $R_s$, client $R_c$.`,
              method: String.raw`Lấy giá trị nhỏ nhất $\min(R_s, R_c, R/N)$ để tìm thông lượng trung bình mỗi kết nối.`,
            },
            {
              signal: 'Đề hỏi lệnh nào kết hợp hiển thị đường đi từng hop VÀ thống kê phần trăm mất gói ở từng chặng.',
              method: 'Chọn **`pathping`** (còn chỉ đo RTT 1 đích chọn `ping`; chỉ dò lộ trình hop chọn `tracert`/`traceroute`).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c1-ex5',
            title: 'Ví dụ Slide 23 (01 - Overview.pdf) — Tính Transmission Delay & Bẫy đổi đơn vị Byte/Bit',
            difficulty: 'basic',
            problem: String.raw`**Ví dụ nguyên bản Slide 23 (01 - Overview.pdf):** Một gói tin có chiều dài $L = 100\text{ bytes}$ được truyền trên đường truyền có băng thông $R = 10\text{ Mbps}$. Thời gian trễ do tốc độ truyền $D_{\text{trans}}$ bằng bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$10^{-5}\text{ s} = 0.01\text{ ms}$`, isCorrect: false },
              { label: 'B', text: String.raw`$8 \times 10^{-5}\text{ s} = 0.08\text{ ms}$`, isCorrect: true },
              { label: 'C', text: String.raw`$8 \times 10^{-4}\text{ s} = 0.8\text{ ms}$`, isCorrect: false },
              { label: 'D', text: String.raw`$1.25 \times 10^{-5}\text{ s} = 0.0125\text{ ms}$`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Đổi đơn vị chuẩn Slide 23): $L = 100\text{ bytes} = 100 \times 8 = 800\text{ bits}$; $R = 10\text{ Mbps} = 10 \times 1000^2 = 10^7\text{ bps}$.`,
              String.raw`Bước 2 (Tính nhanh): $D_{\text{trans}} = 800 / 10^7 = 8 \times 10^{-5}\text{ s} = 0.08\text{ ms}$ -> chọn ngay B!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lời giải chi tiết theo Slide 23',
                formula: String.raw`D_{\text{trans}} = \frac{L}{R} = \frac{100 \times 8}{10 \times 1000^2} = \frac{800}{10^7} = 8 \times 10^{-5}\text{ s} = 0.08\text{ ms} = 80\ \mu\text{s}`,
                condition: 'Chọn đáp án B.',
              },
              {
                type: 'bullets',
                title: 'Phân tích bẫy của các đáp án sai',
                items: [
                  '**Loại A ($0.01\\text{ ms}$):** Quên nhân $8$ để đổi byte sang bit ($100 / 10^7$).',
                  '**Loại C ($0.8\\text{ ms}$):** Nhầm $10\\text{ Mbps}$ thành $1\\text{ Mbps}$ ($10^6$).',
                  '**Loại D ($0.0125\\text{ ms}$):** Chia cho $8$ thay vì nhân $8$.',
                ],
              },
            ],
            pitfalls: [
              'Slide 23 tô đỏ rõ phép nhân `100*8` và `10*1000^2` — đây chính là hai chỗ sinh viên hay mất điểm nhất!',
            ],
          },
          {
            id: 'csc10008-c1-ex6',
            title: 'Ví dụ 1 Slide 26 (01 - Overview.pdf) — Bài toán tổng hợp 4 nguồn trễ, vị trí bit đầu tiên & gửi 5 gói tin',
            difficulty: 'hard',
            problem: String.raw`**Ví dụ 1 nguyên bản Slide 26 (01 - Overview.pdf):** Cho liên kết từ nút A đến nút B với các thông số:
- Khoảng cách từ A đến B: $d = 100\text{ km}$.
- Tốc độ lan truyền trên đường truyền: $c = 360\,000\text{ km/h}$.
- Trung bình mỗi gói tin có kích thước $L = 1000\text{ bytes}$.
- Băng thông của đường truyền: $R = 100\text{ Mbps}$.
- Mỗi gói tin cần $D_{\text{proc}} = 0.01\text{ s}$ để xử lý.

Hãy tính:
1. Thời gian để gởi $1$ gói tin (giả sử tại thời điểm đang xét, hàng đợi của A là rỗng).
2. Tại thời điểm $t = 0.1\text{ s}$, bit đầu tiên của gói tin đang ở vị trí nào?
3. Thời gian cần thiết để gởi $5$ gói tin, giả sử $5$ gói tin đã nằm trong hàng đợi.`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`(1) $1.01001\text{ s}$ · (2) Cách A $9\text{ km}$ · (3) $1.00005\text{ s}$`,
                isCorrect: false,
              },
              {
                label: 'B',
                text: String.raw`(1) $1.01008\text{ s}$ · (2) Cách A $9\text{ km}$ (tính cả $D_{\text{proc}}$) · (3) $1.0004\text{ s}$ (khi $5$ gói đã xong xử lý, nằm sẵn trong hàng đợi)`,
                isCorrect: true,
              },
              {
                label: 'C',
                text: String.raw`(1) $1.01008\text{ s}$ · (2) Cách A $9\text{ km}$ · (3) $5.0004\text{ s}$`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`(1) $0.01036\text{ s}$ · (2) Cách A $32\,400\text{ km}$ · (3) $0.00068\text{ s}$`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Quy đổi toàn bộ về hệ SI chuẩn): $d = 100\text{ km} = 10^5\text{ m}$; $c = 360\,000\text{ km/h} = \frac{360\,000}{3600}\text{ km/s} = 100\text{ km/s} = 10^5\text{ m/s}$ (loại ngay D vì quên chia $3600$); $L = 1000 \times 8 = 8000\text{ bits}$; $R = 100 \times 10^6 = 10^8\text{ bps}$.`,
              String.raw`Bước 2 (Tính từng thành phần trễ): $D_{\text{proc}} = 0.01\text{ s}$, $D_{\text{trans}} = L/R = 8 \times 10^{-5}\text{ s}$ (loại A vì quên nhân $8$ đổi byte sang bit), $D_{\text{prop}} = d/c = 1\text{ s} \implies D_1 = 1.01008\text{ s}$.`,
              String.raw`Bước 3 (Phân biệt B vs C ở câu 3): $5$ gói đi nối tiếp nhau trên cùng dây truyền nên chỉ cộng **1 lần** $D_{\text{prop}}$ ($5 D_{\text{trans}} + D_{\text{prop}} = 1.0004\text{ s}$, loại C nhân nhầm $5 \times D_{\text{prop}}$) -> chọn B!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính các thành phần độ trễ và thời gian gửi 1 gói tin (Câu 1)',
                formula: String.raw`\begin{aligned}
c &= \frac{360\,000\text{ km}}{3600\text{ s}} = 100\text{ km/s} = 10^5\text{ m/s} \\
D_{\text{proc}} &= 0.01\text{ s}, \qquad D_{\text{queue}} = 0\text{ s} \\
D_{\text{trans}} &= \frac{L}{R} = \frac{1000 \times 8}{100 \times 10^6} = 8 \times 10^{-5}\text{ s} = 0.00008\text{ s} \\
D_{\text{prop}} &= \frac{d}{c} = \frac{100\text{ km}}{100\text{ km/s}} = 1\text{ s} \\
D_1 &= D_{\text{proc}} + D_{\text{queue}} + D_{\text{trans}} + D_{\text{prop}} = 0.01 + 0 + 0.00008 + 1 = 1.01008\text{ s}
\end{aligned}`,
                condition: String.raw`Tổng thời gian để truyền trọn vẹn $1$ gói tin từ lúc bắt đầu xử lý tại A đến khi bit cuối cùng tới B là $1.01008\text{ s}$.`,
              },
              {
                type: 'formula',
                title: '2. Vị trí bit đầu tiên tại t = 0.1 s (Câu 2)',
                formula: String.raw`\begin{aligned}
t_{\text{move}} &= t - D_{\text{proc}} = 0.1 - 0.01 = 0.09\text{ s} \\
x(0.1) &= c \cdot t_{\text{move}} = 100\text{ km/s} \times 0.09\text{ s} = 9\text{ km}
\end{aligned}`,
                condition: String.raw`Tính từ lúc gói bắt đầu được xử lý tại A ($t=0$), bit đầu tiên rời A ở $t = 0.01\text{ s}$ nên tại $t = 0.1\text{ s}$ nó đã đi được $9\text{ km}$ (cách A $9\text{ km}$, cách B $91\text{ km}$). Lưu ý: nếu mốc $t=0$ được tính từ lúc bit đầu tiên vừa rời giao diện mạng của A thì quãng đường là $100 \times 0.1 = 10\text{ km}$.`,
              },
              {
                type: 'formula',
                title: '3. Thời gian gửi hết 5 gói tin đã nằm trong hàng đợi (Câu 3)',
                formula: String.raw`\begin{aligned}
T_{5\text{ (ready in queue)}} &= 5 \cdot D_{\text{trans}} + D_{\text{prop}} = 5 \times 0.00008 + 1 = 1.0004\text{ s} \\
T_{5\text{ (if sequential proc)}} &= 5 \cdot (D_{\text{proc}} + D_{\text{trans}}) + D_{\text{prop}} = 5 \times 0.01008 + 1 = 1.0504\text{ s}
\end{aligned}`,
                condition: String.raw`Theo mô hình nút mạng Slide 22 (` + '`processing -> queue -> transmission -> propagation`' + String.raw`), khi $5$ gói đã nằm sẵn trong hàng đợi đầu ra (đã xong xử lý) thì gói thứ $5$ chờ $4$ gói đầu đẩy lên link ($D_{\text{queue}} = 4 D_{\text{trans}}$), sau đó truyền chính nó ($D_{\text{trans}}$) và lan truyền đến B ($D_{\text{prop}}$), tổng bằng $1.0004\text{ s}$. Nếu đề yêu cầu tính cả thời gian xử lý tuần tự cho cả $5$ gói thì tổng là $1.0504\text{ s}$. **Chọn đáp án B.**`,
              },
              {
                type: 'bullets',
                title: 'Loại trừ các phương án nhiễu (A, C, D)',
                items: [
                  String.raw`**Loại A:** Quên nhân $8$ đổi $1000\text{ bytes} \to 8000\text{ bits}$, dẫn tới tính nhầm $D_{\text{trans}} = 10^{-5}\text{ s}$ ($D_1 = 1.01001\text{ s}$, $T_5 = 1.00005\text{ s}$).`,
                  String.raw`**Loại C:** Nhân nhầm $5 \times D_{\text{prop}} = 5\text{ s}$ nên ra $5.0004\text{ s}$ (bỏ qua cơ chế truyền nối tiếp các gói trên cùng liên kết).`,
                  String.raw`**Loại D:** Quên chia $3600$ khi đổi $360\,000\text{ km/h}$ sang $\text{km/s}$, dẫn tới $D_{\text{prop}} \approx 0.00028\text{ s}$ và vị trí bit vượt quá cả chiều dài dây $100\text{ km}$.`,
                ],
              },
            ],
            pitfalls: [
              String.raw`Rất nhiều bạn lấy $D_{\text{prop}} = 100 / 360\,000$ mà quên đổi $\text{km/h}$ sang $\text{km/s}$ (phải chia cho $3600$)!`,
              String.raw`Nhầm lẫn cho rằng gửi $5$ gói cần nhân $5$ cả $D_{\text{prop}}$ ($5 \times 1\text{ s}$): sai! Các gói đi liên tiếp trên đường truyền giống các toa tàu, nên chỉ cộng **một lần** $D_{\text{prop}}$ cho gói cuối cùng đến đích!`,
            ],
          },
          {
            id: 'csc10008-c1-ex7',
            title: '[Gợi ý tư duy] Chuyển mạch gói Store-and-Forward qua N liên kết vs Pipelining',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Một mạng chuyển mạch gói có $N = 3$ liên kết nối tiếp (qua $2$ router trung gian), mỗi liên kết có băng thông $R = 1.5\text{ Mbps}$. Kích thước mỗi gói tin là $L = 7.5\text{ Mbits}$ (bỏ qua trễ lan truyền, xử lý và hàng đợi). Thời gian truyền hết **$1$ gói tin** và thời gian truyền hết **$2$ gói tin liên tiếp** từ nguồn đến đích lần lượt là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$1$ gói: $5\text{ s}$; $2$ gói: $10\text{ s}$.`, isCorrect: false },
              { label: 'B', text: String.raw`$1$ gói: $15\text{ s}$; $2$ gói: $20\text{ s}$.`, isCorrect: true },
              { label: 'C', text: String.raw`$1$ gói: $15\text{ s}$; $2$ gói: $30\text{ s}$.`, isCorrect: false },
              { label: 'D', text: String.raw`$1$ gói: $10\text{ s}$; $2$ gói: $15\text{ s}$.`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Tính thời gian qua 1 link): $L/R = 7.5\text{ Mbits} / 1.5\text{ Mbps} = 5\text{ s}$.`,
              String.raw`Bước 2 (Áp dụng công thức Store-and-Forward): 1 gói qua $N = 3$ link tốn $N \cdot L/R = 3 \times 5 = 15\text{ s}$ (loại A, D).`,
              String.raw`Bước 3 (Pipelining cho $P = 2$ gói): Trong lúc gói 1 đi trên link 2, gói 2 đã được đẩy lên link 1 -> tổng thời gian chỉ là $(N + P - 1)L/R = (3 + 2 - 1) \times 5 = 20\text{ s}$ (loại C)!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng công thức Store-and-Forward & Pipelining',
                formula: String.raw`\begin{aligned}
\frac{L}{R} &= \frac{7.5\text{ Mbits}}{1.5\text{ Mbps}} = 5\text{ s} \\
d_{\text{end-to-end}}^{(1)} &= N \cdot \frac{L}{R} = 3 \times 5 = 15\text{ s} \\
d_{\text{end-to-end}}^{(2)} &= (N + P - 1) \cdot \frac{L}{R} = (3 + 2 - 1) \times 5 = 20\text{ s}
\end{aligned}`,
                condition: 'Chọn đáp án B.',
              },
              {
                type: 'bullets',
                title: 'Loại trừ đáp án sai',
                items: [
                  '**Loại A ($5\\text{ s}; 10\\text{ s}$):** Tính như thể chỉ có $1$ liên kết.',
                  '**Loại C ($15\\text{ s}; 30\\text{ s}$):** Quên hiệu ứng pipelining — tưởng gói 2 phải chờ gói 1 tới hẳn đích mới bắt đầu gửi.',
                  '**Loại D ($10\\text{ s}; 15\\text{ s}$):** Đếm nhầm số liên kết $N = 2$ (số router) thay vì $N = 3$ (số link).',
                ],
              },
            ],
            pitfalls: [
              'Bẫy kinh điển: Đề cho "$2$ router ở giữa" thì số liên kết là $N = 2 + 1 = 3$ liên kết, KHÔNG phải $2$!',
            ],
          },
          {
            id: 'csc10008-c1-ex8',
            title: '[Gợi ý tư duy] Tính Thông lượng (Throughput) và Nút cổ chai (Bottleneck Link)',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Có $10$ cặp Server–Client đang đồng thời truyền dữ liệu qua một đường trục lõi dùng chung có băng thông $R = 100\text{ Mbps}$ (chia đều băng thông cho các kết nối). Biết tốc độ đường truy cập của mỗi Server là $R_s = 20\text{ Mbps}$ và mỗi Client là $R_c = 15\text{ Mbps}$. Thông lượng trung bình đầu-cuối (end-to-end throughput) của mỗi kết nối là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$10\text{ Mbps}$`, isCorrect: true },
              { label: 'B', text: String.raw`$15\text{ Mbps}$`, isCorrect: false },
              { label: 'C', text: String.raw`$20\text{ Mbps}$`, isCorrect: false },
              { label: 'D', text: String.raw`$100\text{ Mbps}$`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Chia băng thông đường trục chung): $R/N = 100 / 10 = 10\text{ Mbps}$ mỗi kết nối.`,
              String.raw`Bước 2 (Tìm nút cổ chai): $\min(R_s, R_c, R/N) = \min(20, 15, 10) = 10\text{ Mbps}$ -> chọn ngay A!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng công thức Throughput với đường trục dùng chung',
                formula: String.raw`\text{Throughput} = \min\!\left(R_s,\ R_c,\ \frac{R}{N}\right) = \min\!\left(20,\ 15,\ \frac{100}{10}\right) = \min(20, 15, 10) = 10\text{ Mbps}`,
                condition: 'Đường trục lõi (chia 10 còn 10 Mbps) trở thành nút cổ chai (bottleneck link). Chọn A.',
              },
              {
                type: 'bullets',
                title: 'Loại trừ đáp án sai',
                items: [
                  '**Loại B ($15\\text{ Mbps}$):** Quên chia $R = 100\\text{ Mbps}$ cho $10$ kết nối nên nhầm $R_c$ là nhỏ nhất.',
                  '**Loại C & D:** Lấy nhầm tốc độ đường truyền rộng hơn thay vì giá trị nhỏ nhất.',
                ],
              },
            ],
            pitfalls: [
              'Đừng quên chia $R$ cho số kết nối dùng chung $N$ trước khi lấy $\\min$!',
            ],
          },
          {
            id: 'csc10008-c1-ex9',
            title: '[Gợi ý tư duy] Cường độ lưu lượng (Traffic Intensity) La/R & Hiện tượng Mất gói',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] Một router có tốc độ đường truyền đầu ra $R = 10\text{ Mbps}$. Các gói tin kích thước đều nhau $L = 1500\text{ bytes}$ đến hàng đợi với tốc độ trung bình $a = 1000\text{ packets/s}$. Cường độ lưu lượng $I = La/R$ bằng bao nhiêu và điều gì sẽ xảy ra với hàng đợi?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$I = 0.15$; hàng đợi luôn gần như rỗng, không mất gói.`, isCorrect: false },
              { label: 'B', text: String.raw`$I = 0.60$; hàng đợi ổn định với trễ hữu hạn.`, isCorrect: false },
              { label: 'C', text: String.raw`$I = 1.20 > 1$; trễ hàng đợi tăng ra vô hạn và xảy ra mất gói khi bộ đệm đầy.`, isCorrect: true },
              { label: 'D', text: String.raw`$I = 1.50 > 1$; tốc độ lan truyền $d_{\text{prop}}$ tăng gấp rưỡi.`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Đổi byte sang bit!): $L = 1500\text{ bytes} = 1500 \times 8 = 12\,000\text{ bits}$.`,
              String.raw`Bước 2 (Tính $La/R$): $I = (12\,000 \times 1000) / (10 \times 10^6) = 12 / 10 = 1.2 > 1$.`,
              'Bước 3 (Kết luận vật lý): $I > 1$ nghĩa là tốc độ bit đến ($12\\text{ Mbps}$) vượt tốc độ truyền ra ($10\\text{ Mbps}$) -> hàng đợi tràn gây **packet loss** -> chọn C!',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính cường độ lưu lượng I = La/R',
                formula: String.raw`I = \frac{L \cdot a}{R} = \frac{(1500 \times 8\text{ bits}) \times 1000\text{ packets/s}}{10 \times 10^6\text{ bps}} = \frac{12 \times 10^6}{10 \times 10^6} = 1.2 > 1`,
                condition: 'Vì $I > 1$, hàng đợi sẽ tăng không giới hạn và khi buffer đầy sẽ xảy ra mất gói (packet loss). Chọn C.',
              },
              {
                type: 'bullets',
                title: 'Loại trừ đáp án sai',
                items: [
                  '**Loại A ($0.15$):** Quên nhân $8$ để đổi byte sang bit ($1500 \\times 1000 / 10^7 = 0.15$).',
                  '**Loại B ($0.60$):** Đây là giá trị khi $a = 500\\text{ packets/s}$, không phải $1000\\text{ packets/s}$.',
                  '**Loại D:** Sai cả giá trị ($1.50$) lẫn kết luận ($d_{\\text{prop}}$ không phụ thuộc lưu lượng hàng đợi).',
                ],
              },
            ],
            pitfalls: [
              'Bẫy quen thuộc nhất ở mọi câu tính $La/R$: quên nhân $8$ cho kích thước gói $L$ tính bằng bytes!',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt dứt khoát Bandwidth (lý thuyết tối đa) và Throughput (thực tế bị chặn bởi bottleneck link).',
          'Nhớ đủ 4 nguồn độ trễ: $d_{\\text{proc}}$, $d_{\\text{queue}}$, $d_{\\text{trans}} = L/R$ và $d_{\\text{prop}} = d/s$.',
          'Luôn đổi byte $\\to$ bit ($\\times 8$) và dùng $1\\text{ Mbps} = 10^6\\text{ bps}$ khi tính $L/R$ và $La/R$.',
          'Thuộc công thức Store-and-Forward 1 gói ($N \\cdot L/R$), $P$ gói pipelining ($(N+P-1)L/R$) và Throughput ($\\min(R_s, R_c, R/N)$).',
          'Phân biệt chức năng của 3 lệnh chẩn đoán: `ping`, `tracert`/`traceroute`, và `pathping`.',
        ],
        flashcards: [
          {
            id: 'csc10008-c1-fc8',
            question: 'Viết công thức tổng độ trễ nút mạng (Nodal Delay) và nêu rõ 4 thành phần.',
            answer: String.raw`$d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$ gồm: xử lý tại nút, chờ hàng đợi, trễ tốc độ truyền ($L/R$) và trễ lan truyền ($d/s$).`,
            tag: 'Delay',
          },
          {
            id: 'csc10008-c1-fc9',
            question: 'Tăng băng thông đường truyền $R$ lên gấp đôi có làm giảm Propagation Delay ($d_{\\text{prop}}$) không?',
            answer: String.raw`**KHÔNG!** Tăng $R$ chỉ giảm $d_{\text{trans}} = L/R$ đi một nửa. Còn $d_{\text{prop}} = d/s$ chỉ phụ thuộc chiều dài dây $d$ và vận tốc sóng $s$.`,
            tag: 'Bẫy trắc nghiệm',
          },
          {
            id: 'csc10008-c1-fc10',
            question: 'Điều gì xảy ra khi cường độ lưu lượng $La/R > 1$?',
            answer: String.raw`Tốc độ bit đến trung bình vượt tốc độ xả ra khỏi link $\implies$ độ trễ hàng đợi tiến tới vô hạn ($d_{\text{queue}} \to \infty$) và bộ đệm tràn gây **mất gói (packet loss)**.`,
            tag: 'Traffic Intensity',
          },
          {
            id: 'csc10008-c1-fc11',
            question: 'Gửi $P$ gói tin kích thước $L$ qua $N$ liên kết nối tiếp tốc độ $R$ (Store-and-Forward, bỏ qua $d_{\\text{prop}}$) mất bao lâu?',
            answer: String.raw`Với $1$ gói: $N \cdot \frac{L}{R}$. Với $P$ gói truyền liên tiếp (pipelining): $(N + P - 1) \cdot \frac{L}{R}$.`,
            tag: 'Store-and-Forward',
          },
          {
            id: 'csc10008-c1-fc12',
            question: 'Công thức tính thông lượng trung bình khi $N$ kết nối chia sẻ đường trục lõi $R$, với link truy cập $R_s$ và $R_c$?',
            answer: String.raw`$\text{Throughput} = \min\!\left(R_s, R_c, \frac{R}{N}\right)$ (bị chặn bởi liên kết cổ chai — *bottleneck link*).`,
            tag: 'Throughput',
          },
          {
            id: 'csc10008-c1-fc13',
            question: 'Bandwidth và Throughput khác nhau ở điểm nào?',
            answer:
              '**Bandwidth** là tốc độ truyền tối đa trên lý thuyết của kênh; **Throughput** là lượng dữ liệu thực tế truyền đạt được (luôn nhỏ hơn Bandwidth).',
            tag: 'Performance',
          },
          {
            id: 'csc10008-c1-fc14',
            question: 'Khác biệt giữa `ping`, `tracert` và `pathping` trong slide `01 - Overview.pdf`?',
            answer:
              '**`ping`:** đo RTT & mất gói tới 1 đích. **`tracert`:** liệt kê từng router (hop) dọc đường đi. **`pathping`:** kết hợp cả hai — dò từng hop và thống kê tỷ lệ mất gói ở mỗi nút/liên kết.',
            tag: 'Tools',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: Mô hình OSI 7 tầng, TCP/IP & Đóng gói – Phân rã dữ liệu
      // =========================================================================
      {
        id: 'CSC10008-c1-t3',
        title: 'Mô hình OSI 7 tầng, Mô hình TCP/IP & Đóng gói – Phân rã (Encapsulation)',
        summary:
          'Tổng hợp đầy đủ từ 04 - OSI TCP.pdf, Introduction.pdf (Slides 1-85–1-86) và MMT.pdf (Mục 03): lợi ích kiến trúc phân tầng, 7 tầng OSI, ánh xạ sang TCP/IP 4 tầng (Cerf & Kahn 1974) và 5 tầng (Kurose-Ross), đơn vị dữ liệu PDU, quá trình Đóng gói – Phân rã, phạm vi tầng của Switch/Router và Wireshark.',
        keywords: [
          'osi',
          'tcp/ip',
          'application',
          'presentation',
          'session',
          'transport',
          'network',
          'data link',
          'physical',
          'pdu',
          'message',
          'segment',
          'datagram',
          'packet',
          'frame',
          'bits',
          'encapsulation',
          'decapsulation',
          'llc',
          'mac',
          'fcs',
          'cerf',
          'kahn',
          'wireshark',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Nguyên lý Kiến trúc Phân tầng (Layered vs No-layered — 04 - OSI TCP.pdf Slide 28)',
            items: [
              '**Tư tưởng phân tầng:** Hệ thống mạng được chia thành các tầng chồng lên nhau; **tầng thứ $n$ cung cấp dịch vụ cho tầng $n+1$** phía trên thông qua giao diện chuẩn, còn các tầng đồng cấp ở hai máy giao tiếp với nhau theo cùng một giao thức.',
              '**So sánh No-layered vs Layered (Slide 28):** Nếu *không phân tầng*, mỗi ứng dụng (`Telnet, FTP, HTTP`) phải tự thích ứng trực tiếp với mọi môi trường truyền (`coaxial, fiber optic, packet radio`), làm tăng tổ hợp phức tạp. Khi *phân tầng* (đặt Transport & Network ở giữa), ứng dụng và phần cứng độc lập với nhau — giảm độ phức tạp, dễ thiết kế, dễ bảo trì và thay đổi một tầng không ảnh hưởng tầng khác.',
            ],
          },
          {
            type: 'table',
            title: '2. Bảng vàng Mô hình Tham chiếu OSI 7 tầng (Từ Tầng 7 xuống Tầng 1)',
            headers: ['Tầng', 'Tên tầng (EN / VN)', 'Chức năng cốt lõi (từ khóa trắc nghiệm)', 'PDU', 'Giao thức / Thiết bị tiêu biểu'],
            rows: [
              [
                '**7** *(Upper)*',
                '**Application** (Ứng dụng)',
                'Cung cấp dịch vụ mạng và giao diện tương tác trực tiếp với ứng dụng người dùng.',
                'Data / Message',
                'HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, Telnet, SNMP',
              ],
              [
                '**6** *(Upper)*',
                '**Presentation** (Trình bày)',
                '**Định dạng dữ liệu**, **mã hóa / giải mã** (*encryption*), **nén dữ liệu** (*compression*), quy ước biểu diễn dữ liệu.',
                'Data',
                'SSL/TLS, JPEG, PNG, MP3, MP4, ASCII, MIME',
              ],
              [
                '**5** *(Upper)*',
                '**Session** (Phiên)',
                'Thiết lập, duy trì, **đồng bộ hóa**, đánh dấu kiểm tra (*checkpointing*) và phục hồi phiên giao tiếp.',
                'Data',
                'NetBIOS, RPC, quản lý phiên hội thoại',
              ],
              [
                '**4** *(Lower)*',
                '**Transport** (Giao vận / Vận chuyển)',
                'Truyền dữ liệu **đầu-cuối (end-to-end / process-to-process)**, phân mảnh, kiểm soát luồng, kiểm soát lỗi & tắc nghẽn.',
                '**Segment** *(TCP)* / **Datagram** *(UDP)*',
                'TCP, UDP',
              ],
              [
                '**3** *(Lower)*',
                '**Network** (Mạng)',
                'Định địa chỉ logic (**IP**), **định tuyến (routing)** tìm đường đi ngắn nhất và chuyển tiếp gói tin giữa các mạng (*host-to-host*).',
                '**Packet** / **Datagram**',
                'IP (IPv4/IPv6), ICMP, NAT, IPSec, RIP, OSPF, BGP; **Router**',
              ],
              [
                '**2** *(Lower)*',
                '**Data Link** (Liên kết dữ liệu)',
                'Đóng khung (**Frame**), địa chỉ vật lý (**MAC**), truyền giữa hai nút lân cận (*link-to-link*), kiểm lỗi (**FCS/CRC**), gồm 2 lớp con **LLC** & **MAC**.',
                '**Frame**',
                'Ethernet, Wi-Fi (802.11), PPP, SLIP, ARP; **Switch, Bridge**',
              ],
              [
                '**1** *(Lower)*',
                '**Physical** (Vật lý)',
                'Biểu diễn dữ liệu nhị phân (**0, 1**), quy định điện áp, xung ánh sáng, sóng vô tuyến, cáp và đầu nối vật lý.',
                '**Bits**',
                'Cáp UTP/STP/Coax/Quang; **Hub, Repeater, Modem**',
              ],
            ],
          },
          {
            type: 'table',
            title: '3. Đối chiếu OSI (7 tầng) vs TCP/IP 5 tầng (Kurose-Ross) vs TCP/IP 4 tầng (Cerf & Kahn 1974)',
            headers: ['OSI (7 tầng)', 'TCP/IP 5 tầng (Internet Stack)', 'TCP/IP 4 tầng (04 - OSI TCP.pdf Slide 18)', 'Chồng giao thức chuẩn HCMUS (MMT.pdf tr. 10)'],
            rows: [
              [
                '7. Application\n6. Presentation\n5. Session',
                '**5. Application**',
                '**4. Application**',
                'DNS, NFS, BOOTP, DHCP, SNMP, RMON, FTP, TFTP, SMTP, POP/IMAP, HTTP, Telnet, IRC',
              ],
              ['4. Transport', '**4. Transport**', '**3. Transport**', 'TCP (Transmission Control Protocol), UDP (User Datagram Protocol)'],
              ['3. Network', '**3. Network**', '**2. Internet**', 'IPv4/IPv6, IP NAT, IPSec, Mobile IP, ICMP, RIP, OSPF, EIGRP, BGP *(giao tiếp dưới với ARP/RARP)*'],
              ['2. Data Link\n1. Physical', '**2. Link (Data Link)**\n**1. Physical**', '**1. Network Interface** *(Host-to-Network)*', 'SLIP, PPP, LAN / WLAN / WAN Hardware Drivers'],
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Điểm khác biệt trọng tâm OSI vs Internet Stack (Introduction.pdf Slide 1-85)',
            content:
              'Mô hình TCP/IP (do **Vint Cerf và Bob Kahn** định nghĩa năm **1974**, `04 - OSI TCP.pdf` Slide 18) **không có hai tầng riêng Presentation và Session**: nếu một ứng dụng cần mã hóa, nén hay đồng bộ phiên thì chính tầng **Application** phải tự cài đặt các dịch vụ đó!',
          },
          {
            type: 'bullets',
            title: '4. Quá trình Đóng gói (Encapsulation), Phân rã (Decapsulation) & Wireshark (04 - OSI TCP.pdf Slides 22–26)',
            items: [
              '**Đóng gói dữ liệu (Encapsulation — từ tầng trên xuống tầng dưới):** Dữ liệu tầng ứng dụng $M$ (*Upper Layer Data / Message*) $\\to$ Tầng Transport thêm **TCP/UDP Header ($H_t$)** tạo **Segment** $\\to$ Tầng Network thêm **IP Header ($H_n$)** tạo **Packet/Datagram** $\\to$ Tầng Data Link thêm **LLC Header, MAC Header ($H_l$)** và **Frame Trailer (FCS)** tạo **Frame** $\\to$ Tầng Physical đổi thành chuỗi **Bits** truyền lên môi trường vật lý.',
              '**Phân rã dữ liệu (Decapsulation — từ tầng dưới lên tầng trên):** Máy nhận thu dòng **Bits** $\\to$ tầng Data Link kiểm tra **FCS** và gỡ **MAC/LLC Header** $\\to$ tầng Network gỡ **IP Header** $\\to$ tầng Transport gỡ **TCP/UDP Header** $\\to$ giao **Upper Layer Data** nguyên vẹn lên tầng Application.',
              '**Số tầng hoạt động trên thiết bị trung gian (Slide 26):** Host nguồn và Host đích cài đặt đủ cả 5 (hoặc 7) tầng; **Switch** chỉ xử lý **2 tầng** (*Physical & Data Link* — chỉ mở đến header $H_l$); **Router** xử lý **3 tầng** (*Physical, Data Link & Network* — mở đến $H_n$ để đọc IP đích và định tuyến, sau đó đóng lại header tầng Link mới).',
              '**Wireshark (`Introduction.pdf` Slide 1-86):** Gồm 2 khối chính — **Packet Capture (`pcap`)** đặt ngay giữa tầng Link và hệ điều hành để sao chép mọi Ethernet frame gửi/nhận, và **Packet Analyzer** giải mã từng trường header của các tầng (Link, Network, Transport, Application).',
            ],
          },
          {
            type: 'diagram',
            title: 'Minh họa Encapsulation / Decapsulation qua Source – Switch – Router – Destination (Slide 26)',
            mermaid: `flowchart TB
  subgraph SRC["Source Host (Du 5 tang)"]
    S5["Application: M (Message)"] --> S4["Transport: Ht + M (Segment)"]
    S4 --> S3["Network: Hn + Ht + M (Packet)"]
    S3 --> S2["Data Link: Hl + Hn + Ht + M + FCS (Frame)"]
    S2 --> S1["Physical: 010110... (Bits)"]
  end
  subgraph SW["Switch (2 tang: L1 - L2)"]
    SW2["Link & Physical (Doc MAC, khong sua IP)"]
  end
  subgraph RT["Router (3 tang: L1 - L3)"]
    RT3["Network, Link & Physical (Doc IP dinh tuyen, dong lai Frame moi)"]
  end
  subgraph DST["Destination Host (Phan ra L1 -> L5)"]
    D1["Bits -> Frame -> Packet -> Segment -> Message M"]
  end
  S1 --> SW2
  SW2 --> RT3
  RT3 --> D1`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Câu thần chú 5 giây thuộc vĩnh viễn 7 tầng OSI',
              content:
                '[Gợi ý tư duy] Đọc từ **Tầng 7 xuống Tầng 1**: **"All People Seem To Need Data Processing"** (**A**pplication – **P**resentation – **S**ession – **T**ransport – **N**etwork – **D**ata Link – **P**hysical). Hoặc đọc từ **Tầng 1 lên Tầng 7**: **"Please Do Not Throw Sausage Pizza Away"**. Nhớ thêm phân nhóm: **Upper Layers = 5, 6, 7** (gộp thành 1 tầng Application của TCP/IP) và **Lower Layers = 1, 2, 3, 4**.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ẩn dụ phong bì lồng nhau cho Encapsulation & Vai trò của Trailer (FCS)',
              content:
                '[Gợi ý tư duy] Đóng gói giống như gửi thư nhiều lớp phong bì: ruột thư (*Data*) bỏ vào phong bì ghi tên phòng ban (*TCP Header = Port*) $\\to$ bỏ vào hộp ghi địa chỉ nhà (*IP Header*) $\\to$ dán phiếu giao nhận từng trạm (*MAC Header*) và **dán niêm phong chống rách ở mặt sau** (*Frame Trailer = FCS*). Điểm cực dễ ra trắc nghiệm: trong 5 tầng, **chỉ có tầng Data Link** thêm cả **Header lẫn Trailer (FCS)**!',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Truy vết gói tin đi qua Switch và Router (theo Slide 26 — 04 - OSI TCP.pdf)',
              items: [
                '**Tại Source:** Đóng gói tuần tự $M \\to [H_t|M] \\to [H_n|H_t|M] \\to [H_l|H_n|H_t|M|\\text{FCS}]$.',
                '**Khi đi qua Switch (L2):** Switch chỉ hoạt động tới tầng Data Link nên chỉ đọc địa chỉ MAC trong $H_l$ để chuyển frame ra đúng cổng; không động chạm vào $H_n$ (IP) hay $H_t$ (TCP/UDP).',
                '**Khi đi qua Router (L3):** Router gỡ bỏ $H_l$ cũ (tầng 2), đọc $H_n$ (IP đích ở tầng 3) để tra bảng định tuyến, rồi **đóng gói một $H_l$ mới** (MAC chặng mới + FCS mới) trước khi đẩy ra cổng kế tiếp. Phần $H_t$ và $M$ được giữ nguyên từ đầu đến cuối!',
                '**Tại Destination:** Gỡ dần từ ngoài vào trong ($H_l \\to H_n \\to H_t$) để trả lại thông điệp $M$ cho đúng tiến trình ứng dụng.',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Câu trắc nghiệm nhắc tới "mã hóa, giải mã, nén dữ liệu, chuyển đổi định dạng (ASCII, JPEG, TLS)".',
              method: 'Chọn ngay **Tầng 6 — Presentation** (loại Application và Session).',
            },
            {
              signal: 'Câu trắc nghiệm nhắc tới "thiết lập, quản lý, đồng bộ hóa, phục hồi phiên / checkpointing".',
              method: 'Chọn ngay **Tầng 5 — Session**.',
            },
            {
              signal: 'Câu trắc nghiệm nhắc tới "Segment / TCP / UDP / Port / truyền giữa hai tiến trình đầu-cuối (end-to-end)".',
              method: 'Chọn ngay **Tầng 4 — Transport**.',
            },
            {
              signal: 'Câu trắc nghiệm nhắc tới "Packet / Datagram / địa chỉ IP / định tuyến (Routing) / Router".',
              method: 'Chọn ngay **Tầng 3 — Network** (hoặc tầng **Internet** trong TCP/IP 4 tầng).',
            },
            {
              signal: 'Câu trắc nghiệm nhắc tới "Frame / địa chỉ MAC / LLC / FCS (Trailer) / Switch / Bridge".',
              method: 'Chọn ngay **Tầng 2 — Data Link**.',
            },
            {
              signal: 'Câu trắc nghiệm hỏi thứ tự PDU khi **Encapsulation** (gửi) vs **Decapsulation** (nhận).',
              method: '**Encapsulation (7 -> 1):** Data/Message -> Segment -> Packet -> Frame -> Bits. **Decapsulation (1 -> 7):** đảo ngược lại hoàn toàn!',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c1-ex10',
            title: 'Thứ tự PDU trong quá trình Đóng gói (Encapsulation) — 04 - OSI TCP.pdf Slides 23–24',
            difficulty: 'basic',
            problem:
              'Theo quá trình **đóng gói dữ liệu (Encapsulation)** từ tầng Application xuống tầng Physical trong bài giảng `04 - OSI TCP.pdf`, thứ tự đúng của các đơn vị dữ liệu giao thức (**PDU**) là gì?',
            mcqOptions: [
              { label: 'A', text: 'Bits -> Frame -> Packet -> Segment -> Data', isCorrect: false },
              { label: 'B', text: 'Data -> Packet -> Segment -> Frame -> Bits', isCorrect: false },
              { label: 'C', text: 'Data -> Segment -> Packet -> Frame -> Bits', isCorrect: true },
              { label: 'D', text: 'Data -> Segment -> Frame -> Packet -> Bits', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Xác định chiều): **Encapsulation** là đóng gói ở phía gửi đi từ **trên xuống dưới** (Tầng 7 -> 1), nên phải bắt đầu bằng Data/Message và kết thúc bằng Bits -> loại ngay A (chiều Decapsulation).',
              'Bước 2 (Kiểm tra 3 tầng giữa): Transport = **Segment** (Tầng 4) -> Network = **Packet** (Tầng 3) -> Data Link = **Frame** (Tầng 2) -> chỉ có C đúng thứ tự!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích đáp án đúng (C) và loại các phương án sai',
                items: [
                  '**Đúng (C):** Khớp 100% Slides 23–24 (`04 - OSI TCP.pdf`): Application/Presentation/Session (`Data`) -> Transport (`Segment`) -> Network (`Packet / Datagram`) -> Data Link (`Frame`) -> Physical (`Bits`).',
                  '**Sai (A):** Đây là thứ tự của quá trình **Phân rã (Decapsulation)** ở phía nhận (Tầng 1 -> 7).',
                  '**Sai (B):** Đảo vị trí `Packet` (Tầng 3) lên trước `Segment` (Tầng 4).',
                  '**Sai (D):** Đảo vị trí `Frame` (Tầng 2) lên trước `Packet` (Tầng 3).',
                ],
              },
            ],
            pitfalls: [
              'Đọc cực kỹ đề hỏi **Encapsulation (Đóng gói: 7 -> 1)** hay **Decapsulation (Phân rã: 1 -> 7)** để tránh chọn ngược chiều!',
            ],
          },
          {
            id: 'csc10008-c1-ex11',
            title: 'So sánh Mô hình OSI (7 tầng) và Mô hình TCP/IP (4/5 tầng) — Introduction.pdf Slide 1-85 & 04 - OSI TCP.pdf',
            difficulty: 'basic',
            problem:
              'Trong mô hình **TCP/IP 4 tầng** (Cerf & Kahn, 1974), tầng **Application** gộp chức năng của những tầng nào trong mô hình OSI 7 tầng, và hai tầng nào **không tồn tại riêng biệt** trong chồng giao thức Internet 5 tầng (`Introduction.pdf` Slide 1-85)?',
            mcqOptions: [
              { label: 'A', text: 'Gộp Transport, Session, Presentation; hai tầng vắng mặt là Network và Data Link.', isCorrect: false },
              { label: 'B', text: 'Gộp Application, Presentation, Session; hai tầng vắng mặt là Presentation và Session.', isCorrect: true },
              { label: 'C', text: 'Gộp Application, Presentation; hai tầng vắng mặt là Session và Transport.', isCorrect: false },
              { label: 'D', text: 'Gộp Data Link, Physical; hai tầng vắng mặt là Presentation và Physical.', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Nhớ phân nhóm Upper Layers): 3 tầng trên cùng của OSI là **5 (Session), 6 (Presentation), 7 (Application)** được gộp thành 1 tầng Application duy nhất trong TCP/IP.',
              'Bước 2 (Đối chiếu Slide 1-85): Chồng giao thức Internet 5 tầng gồm Application, Transport, Network, Link, Physical -> thiếu đúng **Presentation** và **Session** -> chọn B!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích chi tiết',
                items: [
                  '**Đúng (B):** TCP/IP gộp OSI tầng 5, 6, 7 vào tầng Application (và trong bản 4 tầng thì gộp thêm tầng 1, 2 thành Network Interface). Slide 1-85 nhấn mạnh hai tầng *Presentation* và *Session* không tách riêng trong Internet stack.',
                  '**Sai (A, C, D):** Tầng Transport (TCP/UDP) và Network/Internet (IP) luôn là các tầng độc lập trong cả OSI lẫn TCP/IP.',
                ],
              },
            ],
            pitfalls: [
              'Chú ý đề có thể nhắc **TCP/IP 4 tầng** (Application, Transport, Internet, Network Interface) hoặc **TCP/IP 5 tầng** (tách Network Interface thành Link và Physical) — cả hai đều đúng theo tài liệu HCMUS!',
            ],
          },
          {
            id: 'csc10008-c1-ex12',
            title: '[Gợi ý tư duy] Phạm vi xử lý tầng của Switch & Router trong Encapsulation (04 - OSI TCP.pdf Slide 26)',
            difficulty: 'medium',
            problem:
              '[Gợi ý tư duy] Xét sơ đồ truyền một thông điệp $M$ theo thứ tự `Source -> Switch -> Router -> Destination` (`04 - OSI TCP.pdf` Slide 26). Phát biểu nào sau đây **ĐÚNG** về cách xử lý gói tin tại **Switch** và **Router**?',
            mcqOptions: [
              { label: 'A', text: 'Switch xử lý tới tầng Network (3 tầng), còn Router xử lý tới tầng Transport (4 tầng).', isCorrect: false },
              { label: 'B', text: 'Cả Switch và Router đều chỉ xử lý ở tầng Physical và Data Link (2 tầng).', isCorrect: false },
              { label: 'C', text: 'Switch xử lý 2 tầng (Physical, Data Link); Router xử lý 3 tầng (Physical, Data Link, Network) và đóng gói lại Frame mới cho chặng kế tiếp.', isCorrect: true },
              { label: 'D', text: 'Router mở gói tin tới tận tầng Application để kiểm tra nội dung thông điệp $M$ trước khi định tuyến.', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Ánh xạ thiết bị -> số tầng): Switch (L2) = **2 tầng** (Physical + Data Link); Router (L3) = **3 tầng** (Physical + Data Link + Network).',
              'Bước 2 (Loại nhanh): A sai tầng, B gộp sai Router về 2 tầng, D nhầm Router với Application Proxy/Firewall -> chỉ còn C đúng!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đối chiếu trực tiếp hình minh họa Slide 26',
                items: [
                  '**Đúng (C):** Hình Slide 26 vẽ rõ cột tầng của **Switch** chỉ có 2 hộp (`link`, `physical`) và cột tầng của **Router** có 3 hộp (`network`, `link`, `physical`); khi ra khỏi Router, datagram `[H_n|H_t|M]` được đóng gói lại bằng header tầng Link mới.',
                  '**Sai (A, B, D):** Thiết bị lõi mạng bình thường không xử lý tầng Transport hay Application (hai tầng này là đầu-cuối *end-to-end* giữa Source và Destination).',
                ],
              },
            ],
            pitfalls: [
              'Phân biệt Switch L2 thông thường (chỉ 2 tầng) với Switch L3 tích hợp định tuyến (trường hợp đặc biệt sẽ được đề nêu rõ).',
            ],
          },
          {
            id: 'csc10008-c1-ex13',
            title: '[Gợi ý tư duy] Nhận diện tầng OSI theo chức năng & thêm Trailer (FCS)',
            difficulty: 'basic',
            problem:
              '[Gợi ý tư duy] Trong mô hình OSI 7 tầng, tầng nào thực hiện **mã hóa, giải mã và nén dữ liệu**, và tầng nào là tầng duy nhất gắn thêm cả **Header lẫn Trailer (FCS)** trong quá trình đóng gói thông thường?',
            mcqOptions: [
              { label: 'A', text: 'Session; Transport', isCorrect: false },
              { label: 'B', text: 'Presentation; Data Link', isCorrect: true },
              { label: 'C', text: 'Application; Network', isCorrect: false },
              { label: 'D', text: 'Presentation; Network', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Vế 1): Mã hóa/giải mã/nén/định dạng dữ liệu -> đặc trưng 100% của **Tầng 6 — Presentation** (loại A, C).',
              'Bước 2 (Vế 2): Kiểm tra Slide 23–24 (`04 - OSI TCP.pdf`) -> chỉ tầng **Data Link** thêm cả `LLC/MAC Header` ở đầu và `FCS (Frame Trailer)` ở cuối -> chọn B!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích đáp án đúng (B) và loại đáp án sai',
                items: [
                  '**Đúng (B):** Presentation (Tầng 6) phụ trách định dạng, mã hóa, nén dữ liệu; Data Link (Tầng 2) đóng gói Frame bằng cách gắn Header (LLC/MAC) và Trailer (FCS để kiểm lỗi khung).',
                  '**Sai (A):** Session chỉ quản lý/đồng bộ phiên; Transport chỉ thêm TCP/UDP Header.',
                  '**Sai (C, D):** Network chỉ thêm IP Header, không thêm FCS trailer.',
                ],
              },
            ],
            pitfalls: [
              'Nhớ cặp hay bị tráo trong đề: **Presentation** = mã hóa/nén/định dạng; **Session** = mở/đồng bộ/phục hồi phiên.',
            ],
          },
        ],
        quickChecklist: [
          'Đọc thuộc 7 tầng OSI đúng thứ tự từ 7 xuống 1 và từ 1 lên 7 kèm tên tiếng Anh – tiếng Việt.',
          'Phân biệt rõ chức năng 3 tầng trên (Application, Presentation, Session) và 4 tầng dưới (Transport, Network, Data Link, Physical).',
          'Ánh xạ chính xác OSI (7 tầng) sang TCP/IP 4 tầng (Cerf & Kahn 1974) và TCP/IP 5 tầng (Kurose-Ross).',
          'Thuộc tên PDU từng tầng (Data/Message, Segment/Datagram, Packet, Frame, Bits) và chiều Encapsulation vs Decapsulation.',
          'Nắm rõ Switch xử lý 2 tầng (L1–L2), Router xử lý 3 tầng (L1–L3), Host xử lý đủ tầng, và vai trò của Wireshark.',
        ],
        flashcards: [
          {
            id: 'csc10008-c1-fc15',
            question: 'Liệt kê 7 tầng OSI từ Tầng 7 xuống Tầng 1 cùng câu thần chú gợi nhớ.',
            answer:
              '7. Application -> 6. Presentation -> 5. Session -> 4. Transport -> 3. Network -> 2. Data Link -> 1. Physical. Mẹo: **"All People Seem To Need Data Processing"**.',
            tag: 'OSI',
          },
          {
            id: 'csc10008-c1-fc16',
            question: 'Mô hình TCP/IP do ai định nghĩa, năm nào, và gồm 4 tầng tên là gì?',
            answer:
              'Do **Cerf và Kahn** định nghĩa năm **1974** (`04 - OSI TCP.pdf` Slide 18). 4 tầng từ trên xuống: **Application, Transport, Internet, Network Interface** (Host-to-Network).',
            tag: 'TCP/IP',
          },
          {
            id: 'csc10008-c1-fc17',
            question: 'Nêu tên PDU tương ứng với các tầng: Application, Transport, Network, Data Link, Physical.',
            answer:
              'Application: **Data / Message**; Transport: **Segment** (TCP) / **Datagram** (UDP); Network: **Packet** (Datagram); Data Link: **Frame**; Physical: **Bits**.',
            tag: 'PDU',
          },
          {
            id: 'csc10008-c1-fc18',
            question: 'Hai tầng OSI nào KHÔNG có riêng trong chồng giao thức Internet (TCP/IP)?',
            answer:
              '**Presentation (Tầng 6)** và **Session (Tầng 5)** — nếu ứng dụng cần các chức năng này thì tầng Application phải tự cài đặt (`Introduction.pdf` Slide 1-85).',
            tag: 'OSI vs TCP/IP',
          },
          {
            id: 'csc10008-c1-fc19',
            question: 'Tầng nào trong OSI thực hiện mã hóa, nén dữ liệu? Tầng nào thiết lập và đồng bộ phiên?',
            answer:
              'Mã hóa, nén, định dạng dữ liệu: **Tầng 6 — Presentation**. Thiết lập, đồng bộ, phục hồi phiên (*checkpointing*): **Tầng 5 — Session**.',
            tag: 'OSI Layers',
          },
          {
            id: 'csc10008-c1-fc20',
            question: 'Tầng Data Link thêm những thành phần nào vào gói tin trong Slide 23 (`04 - OSI TCP.pdf`)?',
            answer:
              'Thêm **LLC Header**, **MAC Header** ở đầu và **Trailer (FCS — Frame Check Sequence)** ở cuối để tạo thành **Frame**.',
            tag: 'Encapsulation',
          },
          {
            id: 'csc10008-c1-fc21',
            question: 'Switch, Router và End Host lần lượt xử lý bao nhiêu tầng trong chồng giao thức 5 tầng?',
            answer:
              '**Switch:** 2 tầng (Physical, Data Link); **Router:** 3 tầng (Physical, Data Link, Network); **End Host (Source/Destination):** đủ cả 5 tầng.',
            tag: 'Devices & Layers',
          },
          {
            id: 'csc10008-c1-fc22',
            question: 'Hai thành phần kiến trúc chính của Wireshark trên Slide 1-86 (`Introduction.pdf`) là gì?',
            answer:
              '1) **Packet Capture (`pcap`)** sao chép toàn bộ Ethernet frames gửi/nhận ở ranh giới Link–OS; 2) **Packet Analyzer** hiển thị và giải mã nội dung header từng tầng.',
            tag: 'Wireshark',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: Phương tiện truyền dẫn & Thiết bị mạng (Collision / Broadcast Domain)
      // =========================================================================
      {
        id: 'CSC10008-c1-t4',
        title: 'Phương tiện truyền dẫn (Network Media) & Thiết bị mạng (Collision vs Broadcast Domain)',
        summary:
          'Trọng tâm KTHP về Thiết bị mạng: Switch (L2 vs L3, bảng CAM MAC–Port, Self-learning, Filtering/Forwarding/Flooding, Loop avoidance, 3 chế độ chuyển mạch Store-and-forward / Cut-through 14B / Fragment-free 64B), Bridge (MMT.pdf tr. 38–39), Router, VLAN (IEEE 802.1Q), địa chỉ MAC 48-bit và Broadcast Domain. Đồng thời giữ đủ 100% nội dung MMT.pdf [Ngoài trọng tâm KTHP]: Phương tiện truyền dẫn vật lý (cáp đồng trục, UTP/STP, cáp quang, wireless Wi-Fi/Bluetooth), NIC, Modem và Collision Domain chi tiết.',
        keywords: [
          'network media',
          'coaxial',
          'thinnet',
          'thicknet',
          '10base2',
          '10base5',
          'twisted pair',
          'utp',
          'stp',
          'rj-45',
          't568a',
          't568b',
          'fiber optic',
          'single-mode',
          'multi-mode',
          'led',
          'laser',
          'modem',
          'repeater',
          'hub',
          'bridge',
          'switch',
          'switch l3',
          'cam',
          'mac address',
          'oui',
          'self-learning',
          'filtering',
          'forwarding',
          'flooding',
          'loop avoidance',
          'store-and-forward',
          'cut-through',
          'fragment-free',
          'router',
          'nic',
          'access point',
          'collision domain',
          'broadcast domain',
          'vlan',
          '802.1q',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú minh bạch về nguồn PDF gốc (Network media.pdf & Thietbimang.pdf)',
            content:
              'Hai tệp `Network media.pdf` (có ghi chú viết tay *"Ko học cấu trúc"* ở trang 3 và *"Nhà smart"* ở trang 17) và các trang giữa của `Thietbimang.pdf` bị trống hình slide khi xuất từ OneNote Web. Toàn bộ thông số, bảng so sánh phương tiện truyền dẫn và chi tiết từng thiết bị mạng dưới đây được đối chiếu trọn vẹn từ các slide đã hiển thị trong `Thietbimang.pdf` (Slides 1, 27–32) kết hợp trực tiếp với bộ ghi chép bài giảng gốc cùng bộ môn `MMT.pdf` (Mục 08 & 09, Khoa CNTT ĐH KHTN TP.HCM) trong thư mục tài liệu môn học.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Phạm vi KTHP 80 câu (Ch.1 — Topic 4): Trọng tâm Thiết bị mạng vs [Ngoài trọng tâm KTHP]',
            content:
              '• **[Trọng tâm KTHP — Học kỹ 100%]:** **Switch**, **Router**, **VLAN (`IEEE 802.1Q`)**, **Bridge (`MMT.pdf` tr. 38–39)**, **địa chỉ MAC (`48-bit`)**, **Bảng CAM (`Content Addressable Memory`: ánh xạ `MAC–Port`, tự học self-learning, lọc/chuyển tiếp filtering/forwarding, chống lặp loop avoidance)**, **3 chế độ chuyển mạch của Switch (`Store-and-forward`, `Cut-through` 14 byte, `Fragment-free` 64 byte)**, và **Switch L2 vs Switch L3 / VLAN tách Broadcast Domain**.\n• **[Ngoài trọng tâm KTHP — Giữ đủ `MMT.pdf`, không ra trong đề thi thử 80 câu KTHP]:** **Phương tiện truyền dẫn vật lý** (cáp quang, cáp đồng trục, cáp xoắn UTP/STP, chuẩn wireless Wi-Fi/Bluetooth), phần cứng **NIC**, **Modem**, và bài toán đếm **Collision Domain chi tiết**.',
          },
          {
            type: 'bullets',
            title: '1. [Ngoài trọng tâm KTHP] Phương tiện truyền dẫn Hữu tuyến & Vô tuyến — Network media.pdf & MMT.pdf Mục 08',
            items: [
              '**Lưu ý phạm vi `[Ngoài trọng tâm KTHP]`:** Toàn bộ mục Phương tiện truyền dẫn vật lý (cáp đồng trục, cáp xoắn UTP/STP, cáp quang, đường truyền vô tuyến / chuẩn Wi-Fi, Bluetooth) *vẫn giữ nguyên 100% để đủ `MMT.pdf` (Mục 08, trang 34–36), không ra trong đề thi thử 80 câu KTHP*.',
              '**5 yếu tố đánh giá phương tiện truyền dẫn:** Chi phí (Cost), Tốc độ (Speed), Suy giảm tín hiệu (Attenuation), Nhiễu điện từ/môi trường (Interference) và An toàn/bảo mật (Security).',
              '**Cáp đồng trục (Coaxial Cable):** Gồm 4 phần (lõi đồng trung tâm, lớp cách điện, lưới/lá kim loại ngoài nối đất chắn nhiễu EMI, vỏ nhựa). Gồm 2 loại chuẩn Ethernet cổ điển: **Thinnet (`10BASE2`)** đường kính $6\\text{ mm}$, dài tối đa **$185\\text{ m}$** (tối đa $30$ điểm nối); **Thicknet (`10BASE5`)** đường kính $13\\text{ mm}$, dài tối đa **$500\\text{ m}$**.',
              '**Cáp xoắn đôi (Twisted Pair):** Hai dây dẫn xoắn lại với nhau để triệt nhiễu từ ngoài và giảm **nhiễu xuyên âm (crosstalk)**; càng xoắn chặt (nhiều vòng/m) càng chống nhiễu tốt. Gồm **UTP** (*Unshielded Twisted Pair*: rẻ nhất, suy giảm cao, dễ nhiễu EMI, dài tối đa **$100\\text{ m}$**, đầu nối **RJ-45**) và **STP** (*Shielded Twisted Pair*: có lớp bọc chống nhiễu tốt hơn UTP, đắt hơn UTP/Thinnet nhưng rẻ hơn quang/Thicknet, dài tối đa **$100\\text{ m}$**, đầu nối **RJ-45** hoặc **DIN/DB-9**).',
              '**Chuẩn bấm cáp RJ-45 (`T568A` & `T568B`):** `[Gợi ý tư duy]` Hai chuẩn thứ tự 8 sợi dây đồng trong cáp xoắn đôi; bấm **thẳng (Straight-through)** dùng cùng chuẩn ở 2 đầu (`T568A–T568A` hoặc `T568B–T568B`) để nối thiết bị *khác loại* (PC–Switch, Switch–Router), bấm **chéo (Crossover)** dùng khác chuẩn (`T568A–T568B`) để nối thiết bị *cùng loại* (PC–PC, Switch–Switch, Router–Router). Ký hiệu Ethernet `10BaseT` có `T` = cáp xoắn, `F` = cáp quang, `2/5` = cáp đồng trục.',
              '**Cáp quang (Fiber Optic):** Truyền tín hiệu bằng **xung ánh sáng** dựa trên hiện tượng khúc xạ & phản xạ toàn phần. **Ưu:** không bị nhiễu điện từ (EMI), suy giảm rất thấp, khoảng cách lên tới vài km, tốc độ hàng Gbps, bảo mật cao. **Nhược:** rất đắt, khó lắp đặt. Bộ phát **Tx** đổi điện $\\to$ ánh sáng dùng **LED** cho **Đa mode (Multi-mode)** và **LASER** cho **Đơn mode (Single-mode)**; bộ thu **Rx** dùng **PIN photodiode** đổi ánh sáng $\\to$ điện.',
              '**Phương tiện truyền dẫn Vô tuyến (Unguided Media):** Truyền sóng điện từ qua không khí gồm **Sóng vô tuyến (Radio)**, **Viba (Microwave)**, **Tia hồng ngoại (Infrared)**, **Laser** và **Vệ tinh (Satellites)**. **Ưu:** không cần kéo cáp, linh hoạt di động, triển khai tạm thời nhanh; **Nhược:** dễ bị nghe lén (bảo mật kém), dễ bị ảnh hưởng bởi thời tiết và môi trường.',
            ],
          },
          {
            type: 'table',
            title: '2. [Ngoài trọng tâm KTHP] Bảng So sánh các Phương tiện truyền dẫn (Nguyên bản slide HCMUS — MMT.pdf tr. 36)',
            headers: ['Phương tiện', 'Chi phí (Cost)', 'Tốc độ (Speed)', 'Suy hao (Atten)', 'Nhiễu (Interfere)', 'Bảo mật (Security)'],
            rows: [
              ['**UTP**', 'Low', '1–100 Mbps', 'High', 'High', 'Low'],
              ['**STP**', 'Medium', '1–150 Mbps', 'High', 'Medium', 'Low'],
              ['**Coax (Đồng trục)**', 'Medium', '1 Mbps–1 Gbps', 'Medium', 'Medium', 'Low'],
              ['**Fibre (Cáp quang)**', 'High', '10 Mbps–2 Gbps+', '**Low**', '**Low**', '**High**'],
              ['**Radio**', 'Medium', '1–10 Mbps', 'Varies', 'High', 'Low'],
              ['**Microwave (Viba)**', 'High', '1 Mbps–10 Gbps', 'Varies', 'High', 'Medium'],
              ['**Satellite (Vệ tinh)**', 'High', '1 Mbps–10 Gbps', 'Varies', 'High', 'Medium'],
              ['**Cellular**', 'High', '9.6–19.2 Kbps *(thế hệ cũ)*', 'Low', 'Medium', 'Low'],
            ],
          },
          {
            type: 'table',
            title: '3. Phân loại Thiết bị mạng theo Tầng OSI & Đặc điểm cốt lõi (Thietbimang.pdf & MMT.pdf Mục 09)',
            headers: ['Thiết bị', 'Tầng OSI', 'Chức năng & Cơ chế hoạt động chính', 'Phạm vi KTHP & Lưu ý trắc nghiệm'],
            rows: [
              [
                '**Modem** *(MOdulate–DEModulate)* `[Ngoài trọng tâm KTHP]`',
                '**Tầng 1** (Physical)',
                String.raw`Điều chế tín hiệu số (Digital) $\to$ tương tự (Analog) và giải điều chế ngược lại để truyền qua **mạng điện thoại**.`,
                '`[Ngoài trọng tâm KTHP]` Dùng để truy cập từ xa (Dial-up, ADSL modem); giữ đủ `MMT.pdf`.',
              ],
              [
                '**Repeater** (Bộ lặp)',
                '**Tầng 1** (Physical)',
                'Nối 2 nhánh mạng, **khuếch đại/tái sinh tín hiệu** bị suy hao mà không xử lý nội dung gói tin.',
                'Khuếch đại cả nhiễu nên số lượng có hạn; kéo dài dây cáp; mở rộng CD (`[Ngoài trọng tâm KTHP]`).',
              ],
              [
                '**Hub**',
                '**Tầng 1** (Physical)',
                'Tập kết dây mạng; tín hiệu vào 1 cổng bị **broadcast ra tất cả các cổng khác** (*shared link*, **half-duplex**).',
                '3 loại: *Passive* (ko khuếch đại), *Active* (repeater nhiều cổng), *Intelligent* (có switching). Không nhận dạng packet, không giảm tải, không tách Broadcast Domain.',
              ],
              [
                '**Bridge** (Cầu nối) **`[Trọng tâm KTHP]`**',
                '**Tầng 2** (Data Link)',
                'Nối **2 nhánh mạng vật lý**, duy trì bảng **`MAC–Port`** (khởi tạo/duy trì **tự động hoặc thủ công**); đích cùng nhánh thì **hủy frame**, khác nhánh thì chuyển tiếp.',
                '**`[Trọng tâm KTHP]`** Chậm và đắt hơn Repeater; **không có khả năng tìm đường tối ưu** khi có nhiều đường đi (`MMT.pdf` tr. 38–39); không tách Broadcast Domain.',
              ],
              [
                '**Switch** **`[Trọng tâm KTHP]`**',
                '**Tầng 2** *(Switch L3 có định tuyến ở Tầng 3)*',
                'Là Bridge nhiều cổng, hỗ trợ **full-duplex**, duy trì bảng **CAM (`Content Addressable Memory`: `MAC–Port`)** với 3 chức năng: **Self-learning**, **Filtering/Forwarding**, **Tránh loop**.',
                '**`[Trọng tâm KTHP]`** 3 chế độ chuyển mạch: **Store-and-forward** (đọc hết & kiểm lỗi), **Cut-through** (đọc 14 byte đầu chứa Dest MAC, không kiểm lỗi), **Fragment-free** (đọc 64 byte đầu). Dùng **VLAN (`802.1Q`)** hoặc **Switch L3** tách được **Broadcast Domain**.',
              ],
              [
                '**Router** **`[Trọng tâm KTHP]`**',
                '**Tầng 3** (Network)',
                'Nối kết các **mạng logic khác nhau**, xử lý theo địa chỉ **IP**, chạy thuật toán **Routing** (OSPF, RIP, BGP...) và **Forwarding**.',
                '**`[Trọng tâm KTHP]`** **Phân tách Broadcast Domain** (mỗi cổng Router là 1 Broadcast Domain riêng)! (Brouter kết hợp Bridge + Router; Gateway nối mạng khác giao thức).',
              ],
              [
                '**NIC & Access Point (AP)** `[Ngoài trọng tâm KTHP]`',
                'L1–L2 *(AP hiện đại có thể tích hợp Router)*',
                String.raw`**NIC:** chuyển tín hiệu máy tính $\leftrightarrow$ môi trường truyền. **AP:** thu/phát sóng radio thiết lập mạng không dây (vai trò như Hub/Switch không dây).`,
                String.raw`[Ngoài trọng tâm KTHP] (phần cứng NIC & chuẩn không dây Wi-Fi/Bluetooth). Bảng Slide 32: Nhiều máy trong 1 Net $\to$ **SW/Hub/Bridge**; Nhiều Net $\to$ **Router**; Điện thoại $\to$ **Modem**; Kéo dài cáp $\to$ **Repeater**; Không dây $\to$ **AP**.`,
              ],
            ],
          },
          {
            type: 'bullets',
            title: '3a. [Trọng tâm KTHP] Địa chỉ MAC (48-bit), Bridge & Switch — Bảng CAM (MMT.pdf tr. 8, 38–39)',
            items: [
              '**Địa chỉ MAC (48-bit = 6 bytes — `MMT.pdf` tr. 8):** Địa chỉ vật lý ở **Tầng 2 (Data Link)**, biểu diễn dạng 6 cặp hexa (VD: `1A:2F:BB:76:09:AD`). **3 bytes đầu (24-bit OUI — *Organizationally Unique Identifier*)** do tổ chức **IEEE** ấn định cho từng nhà sản xuất; **3 bytes sau** do nhà sản xuất gán duy nhất cho mỗi giao diện mạng. Địa chỉ **Broadcast MAC** là **`FF:FF:FF:FF:FF:FF`** (48 bit `1`).',
              '**Bridge — Cầu nối Tầng 2 (`MMT.pdf` tr. 38–39):** Thiết bị nối kết **2 nhánh mạng vật lý** (cho phép mở rộng cùng 1 mạng logic với nhiều kiểu chạy cáp khác nhau và tách mạng thành nhiều phần để giảm lưu lượng). Duy trì bảng địa chỉ **`MAC–Port`** được khởi tạo & duy trì **tự động hoặc thủ công**. Quy tắc: nếu trạm nhận **cùng nhánh (segment)** với trạm gửi thì **hủy (lọc) frame**; ngược lại chuyển tiếp sang nhánh đích. Nhược điểm kinh điển hay ra thi: chậm & đắt hơn Repeater và **không có khả năng tìm đường đi tối ưu** khi có nhiều đường đi.',
              '**Switch & Bảng CAM (`Content Addressable Memory` — `MMT.pdf` tr. 39):** Switch là "Bridge nhiều cổng", chạy **full-duplex**, sử dụng bộ nhớ tốc độ cao **bảng CAM** lưu ánh xạ **`MAC–Port`** để đẩy frame chính xác tới cổng máy đích thay vì phát tán mù như Hub. Switch thực hiện **3 chức năng cốt lõi**:\n  1. **Tự học địa chỉ MAC (*Self-learning*):** Khi nhận frame đi vào cổng $p$, Switch đọc trường **`Source MAC`** để tự ghi/cập nhật `(Src MAC → port p)` vào bảng CAM (cắm là chạy — *plug-and-play*).\n  2. **Lọc / Chuyển tiếp (*Filtering / Forwarding*) & *Flooding*:** Tra trường **`Destination MAC`** trong bảng CAM — nếu trùng cổng vào $p$ $\\Rightarrow$ **Filtering** (lọc/hủy frame); nếu thuộc cổng khác $q$ $\\Rightarrow$ **Forwarding** (chỉ đẩy ra duy nhất cổng $q$); nếu chưa có trong bảng CAM hoặc là Broadcast `FF:FF:FF:FF:FF:FF` $\\Rightarrow$ **Flooding** (đẩy ra mọi cổng khác trừ cổng $p$).\n  3. **Chống lặp (*Loop avoidance* / Tránh loop):** Ngăn vòng lặp vô tận (Broadcast storm) khi mạng có nhiều Switch nối vòng (nhờ giao thức Spanning Tree — STP).',
            ],
          },
          {
            type: 'table',
            title: '3b. [Trọng tâm KTHP] 3 Chế độ Chuyển mạch của Switch & Vì sao Dest MAC đứng trước Src MAC (MMT.pdf tr. 33 & 39)',
            headers: ['Chế độ chuyển mạch', 'Dữ liệu đọc trước khi đẩy đi', 'Kiểm tra lỗi (FCS/CRC)', 'Độ trễ & Trọng tâm trắc nghiệm KTHP'],
            rows: [
              [
                '**`Store-and-forward`**\n*(Chuyển mạch đầy đủ)*',
                'Đọc **hết toàn bộ frame** vào bộ đệm của Switch rồi mới chuyển tiếp.',
                String.raw`**Có kiểm lỗi đầy đủ** (kiểm CRC/FCS $\to$ kiểm Type; sai thì hủy bỏ).`,
                'Độ trễ cao nhất trong 3 chế độ, nhưng **đảm bảo chính xác cao nhất**, không lan truyền frame hỏng.',
              ],
              [
                '**`Cut-through`**\n*(Chuyển mạch nhanh)*',
                'Chỉ đọc **`14` bytes đầu tiên** (**8B Preamble/SOF + 6B `Dest MAC`**) là đẩy đi ngay.',
                '**Không phát hiện được gói tin lỗi** (chưa đọc tới FCS ở cuối frame).',
                'Độ trễ thấp nhất. **Giải thích bẫy kinh điển (`MMT.pdf` tr. 33 & 39):** Ở tầng Transport (`Src Port → Dest Port`) và Network (`Src IP → Dest IP`) địa chỉ nguồn đứng trước, nhưng riêng tầng Data Link **`Dest MAC` đứng trước `Src MAC`** để Switch đọc ngay địa chỉ đích trong 14 byte đầu và tra bảng CAM tức thì!',
              ],
              [
                '**`Fragment-free`**',
                'Đọc **1 phần đầu frame — `64` bytes đầu tiên** (kích thước tối thiểu của khung Ethernet hợp lệ).',
                String.raw`Lọc được các khung lỗi ngắn (*runt frames* $< 64\text{ B}$), không kiểm CRC phần sau.`,
                'Cân bằng giữa tốc độ (`Cut-through`) và độ tin cậy (`Store-and-forward`).',
              ],
            ],
          },
          {
            type: 'table',
            title: '3c. [Trọng tâm KTHP] So sánh Switch Layer 2, VLAN (IEEE 802.1Q), Switch Layer 3 & Router',
            headers: ['Thiết bị / Cơ chế', 'Tầng OSI & Địa chỉ xử lý', 'Tách Broadcast Domain?', 'Cách giao tiếp giữa các miền / VLAN'],
            rows: [
              [
                '**Switch Layer 2**\n*(Mặc định, không VLAN)*',
                'Tầng 2 (`Data Link`) — xử lý **MAC** qua bảng CAM.',
                '**KHÔNG** (toàn bộ cổng chung `1` Broadcast Domain).',
                'Gói Broadcast (`FF:FF:FF:FF:FF:FF`, ARP Request) lan tới tất cả các cổng của Switch.',
              ],
              [
                '**Switch L2 + VLAN**\n**(`IEEE 802.1Q`)**',
                'Tầng 2 — chia 1 Switch vật lý thành nhiều mạng LAN ảo độc lập; liên kết **Trunk** giữa các Switch chèn **4-byte 802.1Q tag** (TPID `0x8100` + 12-bit VLAN ID).',
                '**CÓ** (mỗi VLAN là **`1` Broadcast Domain độc lập**).',
                'Gói ARP Broadcast bị cô lập trong từng VLAN; muốn truyền **giữa 2 VLAN khác nhau** bắt buộc qua **Router** hoặc **Switch L3**.',
              ],
              [
                '**Switch Layer 3**',
                'Tầng 2 + **Tầng 3** (Switch tích hợp thêm tính năng định tuyến IP, dùng trong mạng lớn — `MMT.pdf` tr. 39–40).',
                '**CÓ** (nhờ tính năng định tuyến & phân tách VLAN).',
                'Tự định tuyến gói tin giữa các VLAN / subnet ở tốc độ phần cứng cao.',
              ],
              [
                '**Router**',
                'Tầng 3 (`Network`) — xử lý **IP** (Routing & Forwarding).',
                '**CÓ** (mỗi cổng/interface đang nối mạng của Router là **`1` Broadcast Domain riêng**, kể cả liên kết giữa 2 Router!).',
                'Định tuyến liên mạng giữa các subnet/LAN khác nhau và chặn mọi gói Broadcast tầng 2 đi xuyên qua.',
              ],
            ],
          },
          {
            type: 'table',
            title: '4. Ma trận Broadcast Domain [Trọng tâm KTHP] & Collision Domain [Ngoài trọng tâm KTHP] (Thietbimang.pdf Slides 27–29)',
            headers: ['Khái niệm / Thiết bị', 'Collision Domain [Ngoài trọng tâm KTHP]', 'Broadcast Domain [Trọng tâm KTHP]', 'Kết quả Ví dụ 1 Slide 29 (4 nhánh/cổng)'],
            rows: [
              [
                '**Định nghĩa (Slide 27)**',
                'Miền dùng chung có khả năng xảy ra đụng độ khi 2 segment gửi dữ liệu đồng thời.',
                String.raw`Miền các node nhận được gói tin broadcast từ 1 node khác (1 BD gồm $1\text{--}n$ CD).`,
                'Mọi máy trong 1 CD luôn cùng 1 BD; ngược lại không chắc!',
              ],
              ['**Repeater / Hub (L1)**', '**Mở rộng** (Gộp chung vào $1$ CD)', '**Không tách** ($1$ BD)', '**1 CD · 1 BD**'],
              ['**Bridge / Switch L2 (L2)**', '**Phân tách** (Mỗi cổng/nhánh là $1$ CD)', '**Không tách** ($1$ BD chung)', '**4 CD · 1 BD**'],
              ['**Router / Switch VLAN (802.1Q) / Switch L3**', '**Phân tách** (Mỗi cổng là $1$ CD)', '**Phân tách** (Mỗi cổng Router / mỗi VLAN là $1$ BD)', '**4 CD · 4 BD**'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: '[Trọng tâm KTHP] Quy tắc đếm Broadcast Domain chuẩn 100% khi có Router & Switch chia VLAN 802.1Q',
            content:
              'Trong đề thi thử 80 câu KTHP, phần **đếm Broadcast Domain** là trọng tâm (phần đếm Collision Domain chi tiết thuộc `[Ngoài trọng tâm KTHP]`, vẫn giữ đủ theo `Thietbimang.pdf` Slides 27–30). Quy tắc đếm BD không bao giờ sót:\n1. Mỗi **cổng (interface) đang kết nối** của **Router** tạo ra 1 Broadcast Domain (đừng quên **liên kết nối trực tiếp giữa 2 Router** cũng là **1 Broadcast Domain riêng**!).\n2. Nếu một Switch L2 được cấu hình chia thành **$k$ VLAN (`IEEE 802.1Q`)** độc lập, Switch đó tách thành **$k$ Broadcast Domain** (gói ARP Broadcast chỉ lan trong cùng 1 VLAN).\n3. Switch L2 không chia VLAN, Bridge và Hub **KHÔNG** tạo thêm Broadcast Domain mới.',
          },
          {
            type: 'diagram',
            title: 'Sơ đồ Ví dụ 2 (Thietbimang.pdf Slide 30): 3 BD [Trọng tâm KTHP] & 8 CD [Ngoài trọng tâm KTHP]',
            mermaid: `flowchart TB
  RT["Router trung tam (3 cong -> 3 Broadcast Domains)"]
  subgraph BD1["BD 1: Nhanh Hub trai (1 CD)"]
    H1["Hub trai"] --- P1["5 PC (dung chung 1 CD)"]
  end
  subgraph BD2["BD 2: Nhanh Hub duoi (1 CD)"]
    H2["Hub duoi"] --- P2["5 PC (dung chung 1 CD)"]
  end
  subgraph BD3["BD 3: Nhanh Switch phai (6 CD)"]
    SW["Switch phai (5 link PC + 1 link Router)"] --- P3["5 PC (moi PC 1 CD rieng)"]
  end
  RT --- H1
  RT --- H2
  RT --- SW`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc "Đụng tới bản chất gì -> Tầng đó" cho Thiết bị mạng',
              content:
                '[Gợi ý tư duy] Chỉ biến đổi hoặc khuếch đại dạng tín hiệu điện/sóng/ánh sáng mà không đọc địa chỉ -> **Tầng 1** (Modem, Repeater, Hub). Đọc **địa chỉ MAC** để lọc/chuyển frame -> **Tầng 2** (Bridge, Switch). Đọc **địa chỉ IP** để tìm đường nối các mạng khác nhau -> **Tầng 3** (Router).',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Ngoài trọng tâm KTHP] [Gợi ý tư duy] Ẩn dụ Bộ đàm & Loa phát thanh cho Collision Domain vs Broadcast Domain',
              content:
                '[Gợi ý tư duy] **Collision Domain** *(chi tiết đếm CD thuộc `[Ngoài trọng tâm KTHP]`)* giống nhóm người nói chung **1 kênh bộ đàm** (2 người bấm nói cùng lúc sẽ nhiễu sóng = đụng độ): **Hub** bắt cả phòng dùng chung 1 bộ đàm, còn **Switch** phát cho mỗi người 1 đường dây điện thoại riêng (tách CD)! **Broadcast Domain** *(`[Trọng tâm KTHP]`)* giống phạm vi nghe tiếng **loa thông báo toàn phòng**: **Switch L2** vẫn để tiếng loa vang qua mọi cổng, chỉ có **Router** (bức tường cách âm) hoặc **Switch cấu hình VLAN** mới chặn được gói Broadcast!',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: '[Ngoài trọng tâm KTHP] Thuật toán 3 bước đếm chuẩn 100% Collision Domain & Broadcast Domain trên mọi sơ đồ thi (BD: Trọng tâm KTHP · CD: Ngoài trọng tâm KTHP)',
              items: [
                '**Bước 1 — Đếm Broadcast Domain (BD) `[Trọng tâm KTHP]`:** Chỉ nhìn vào **Router** (và VLAN nếu đề nhắc). Mỗi cổng đang kết nối mạng của Router cắt sơ đồ thành **1 Broadcast Domain** riêng biệt. Nếu mạng không có Router (và không chia VLAN) thì tổng số BD luôn bằng **$1$**!',
                '**Bước 2 — Đếm Collision Domain (CD) `[Ngoài trọng tâm KTHP]`:** Nhìn vào từng cổng đang nối dây của **Router, Switch và Bridge**: (a) mỗi liên kết nối trực tiếp tới 1 PC hoặc nối giữa 2 thiết bị L2/L3 (như Switch–Router, Switch–Switch) tính là **$1$ CD**; (b) cả một cụm **Hub/Repeater** cùng toàn bộ các máy và dây uplink nối vào nó chỉ gộp thành **duy nhất $1$ CD**!',
                '**Bước 3 — Kiểm chứng Ví dụ 2 (`Thietbimang.pdf` Slide 30):** 1 Router có 3 cổng nối ra 1 Hub trái (5 PC), 1 Hub dưới (5 PC) và 1 Switch phải (5 PC): tổng **BD = $3$** (3 cổng Router); tổng **CD = $1$ (cụm Hub trái + dây lên Router) $+ 1$ (cụm Hub dưới + dây lên Router) $+ 6$ (Switch phải gồm 5 dây tới 5 PC + 1 dây nối lên Router) $= 8$ CD**!',
              ],
            },
          ],
          patterns: [
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi loại cáp "không bị nhiễu điện từ (EMI), suy hao thấp nhất, bảo mật cao nhất, dùng LED (đa mode) / LASER (đơn mode)".',
              method: 'Chọn ngay **Cáp quang (Fiber Optic)**.',
              note: 'Giữ đủ `MMT.pdf` Mục 08; không ra trong đề thi thử 80 câu KTHP.',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi khoảng cách tối đa chuẩn: `100 m`, `185 m`, `500 m`.',
              method: String.raw`Khớp 1–1: **UTP / STP** = **$100\text{ m}$**; **Thinnet (` + '`10BASE2`' + String.raw`)** = **$185\text{ m}$** (30 điểm nối); **Thicknet (` + '`10BASE5`' + String.raw`)** = **$500\text{ m}$**.`,
            },
            {
              signal: '[Trọng tâm KTHP] Đề hỏi thiết bị tách **Broadcast Domain** hoặc hỏi giao tiếp giữa 2 **VLAN (IEEE 802.1Q)**.',
              method: 'Tách Broadcast Domain = **Router**, **Switch L2 có chia VLAN (`802.1Q`)** hoặc **Switch L3**. Switch L2 mặc định & Bridge **KHÔNG** tách Broadcast Domain! Giao tiếp giữa 2 VLAN khác nhau bắt buộc qua **Router / Switch L3**.',
            },
            {
              signal: '[Trọng tâm KTHP] Đề hỏi Switch học bảng **CAM (`MAC–Port`)** bằng trường nào, hoặc phân biệt 3 hành động Filtering / Forwarding / Flooding và đặc điểm **Bridge**.',
              method: 'Switch tự học (**Self-learning**) bằng **`Source MAC`**; tra cứu lọc/chuyển tiếp bằng **`Destination MAC`** (cùng cổng = Filtering, khác cổng = Forwarding, chưa có / Broadcast = Flooding). **Bridge** nối 2 nhánh vật lý, bảng `MAC–Port` tự động/thủ công, hủy frame cùng nhánh và **không tìm đường tối ưu**.',
            },
            {
              signal: '[Trọng tâm KTHP] Đề hỏi chế độ chuyển mạch Switch "đọc 14 byte đầu rồi đẩy ngay, không kiểm lỗi" vs "đọc 64 byte đầu" vs "đọc trọn frame & kiểm lỗi".',
              method: '14 byte đầu (8B Preamble + 6B Dest MAC), không kiểm lỗi = **Cut-through**; 64 byte đầu = **Fragment-free**; đọc trọn frame & kiểm FCS/CRC = **Store-and-forward**.',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi thiết bị nào "phân tách Collision Domain NHƯNG KHÔNG phân tách Broadcast Domain" hoặc chọn Modem/Repeater/AP theo Slide 32.',
              method: 'Tách CD nhưng không tách BD = **Switch (L2) / Bridge**. Slide 32: kéo dài cáp = **Repeater**; qua điện thoại = **Modem**; nối nhiều Net = **Router**; không dây = **AP**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c1-ex14',
            title: 'Ví dụ 1 Slide 29 (Thietbimang.pdf) — Broadcast Domain [Trọng tâm KTHP] & Collision Domain [Ngoài trọng tâm KTHP]',
            difficulty: 'medium',
            problem:
              '**Ví dụ 1 nguyên bản Slide 29 (`Thietbimang.pdf`):** Xét 4 thiết bị mạng trung tâm đều có $4$ nhánh/cổng kết nối lần lượt là **Hub**, **Bridge**, **Switch (L2)** và **Router** (ở Bridge, Switch và Router có 1 nhánh nối xuống 1 Hub gắn 3 PC). Cặp giá trị **(Số Collision Domain, Số Broadcast Domain)** tương ứng của 4 sơ đồ là gì?',
            mcqOptions: [
              { label: 'A', text: 'Hub: $(1, 1)$ · Bridge: $(4, 1)$ · Switch: $(4, 1)$ · Router: $(4, 4)$', isCorrect: true },
              { label: 'B', text: 'Hub: $(4, 1)$ · Bridge: $(4, 4)$ · Switch: $(4, 1)$ · Router: $(4, 4)$', isCorrect: false },
              { label: 'C', text: 'Hub: $(1, 1)$ · Bridge: $(1, 1)$ · Switch: $(4, 4)$ · Router: $(4, 4)$', isCorrect: false },
              { label: 'D', text: 'Hub: $(1, 4)$ · Bridge: $(4, 1)$ · Switch: $(4, 4)$ · Router: $(1, 4)$', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Kiểm tra Hub): Hub mở rộng CD và không tách BD -> luôn là $(1, 1)$ -> loại ngay B và D.',
              'Bước 2 (Kiểm tra Bridge & Switch L2): Cả Bridge lẫn Switch L2 đều tách CD theo từng cổng ($4$ nhánh = $4$ CD) nhưng KHÔNG tách BD (vẫn = $1$ BD) -> loại C, chọn ngay A!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đối chiếu trực tiếp đáp án in trên Slide 29 (Thietbimang.pdf)',
                items: [
                  '**Hub (4 cổng):** Tất cả 4 máy dùng chung 1 miền đụng độ và 1 miền broadcast $\\implies$ **1 CD, 1 BD**.',
                  '**Bridge (3 PC + 1 nhánh Hub):** 3 cổng PC = 3 CD, nhánh Hub bên dưới gộp thành 1 CD $\\implies$ **4 CD, 1 BD**.',
                  '**Switch L2 (3 PC + 1 nhánh Hub):** Tương tự Bridge nhiều cổng $\\implies$ **4 CD, 1 BD**.',
                  '**Router (4 cổng):** Mỗi cổng Router phân tách cả CD lẫn BD (nhánh Hub bên dưới vẫn là 1 CD, 3 cổng kia nối 3 liên kết riêng) $\\implies$ **4 CD, 4 BD**. Chọn **A**!',
                ],
              },
            ],
            pitfalls: [
              'Đừng đếm từng PC gắn vào Hub là 1 CD riêng: cả 3 PC gắn vào Hub cùng dây nối lên Bridge/Switch/Router chỉ tính là **1 CD duy nhất**!',
            ],
          },
          {
            id: 'csc10008-c1-ex15',
            title: 'Ví dụ 2 Slide 30 (Thietbimang.pdf) — Đếm Broadcast Domain [Trọng tâm KTHP] & Collision Domain [Ngoài trọng tâm KTHP]',
            difficulty: 'hard',
            problem:
              '**Ví dụ 2 nguyên bản Slide 30 (`Thietbimang.pdf`):** Một sơ đồ mạng gồm **$1$ Router** ở trung tâm có $3$ cổng kết nối với 3 nhánh: nhánh trái nối vào **$1$ Hub** (gắn $5$ PC), nhánh dưới nối vào **$1$ Hub** (gắn $5$ PC), và nhánh phải nối vào **$1$ Switch L2** (gắn $5$ PC). Toàn mạng có bao nhiêu **Collision Domain** và bao nhiêu **Broadcast Domain**?',
            mcqOptions: [
              { label: 'A', text: '$3$ Collision Domains và $3$ Broadcast Domains.', isCorrect: false },
              { label: 'B', text: '$8$ Collision Domains và $3$ Broadcast Domains.', isCorrect: true },
              { label: 'C', text: '$13$ Collision Domains và $3$ Broadcast Domains.', isCorrect: false },
              { label: 'D', text: '$8$ Collision Domains và $1$ Broadcast Domain.', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Đếm Broadcast Domain trước): Router có đúng $3$ cổng đang nối mạng -> **$3$ Broadcast Domains** -> loại ngay D.',
              'Bước 2 (Đếm Collision Domain từng nhánh): Nhánh Hub trái = $1$ CD; nhánh Hub dưới = $1$ CD; nhánh Switch phải có $5$ link tới $5$ PC + $1$ link nối Switch–Router = $6$ CD.',
              'Bước 3 (Cộng tổng): $1 + 1 + 6 = 8$ Collision Domains -> chọn ngay B!',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Phép đếm từng nhánh theo nguyên tắc Slide 27–30',
                formula: String.raw`\begin{aligned}
\text{BD} &= 3 \quad (\text{3 Router ports}) \\
\text{CD} &= \underbrace{1}_{\text{Left Hub (5 PCs + uplink)}} + \underbrace{1}_{\text{Bottom Hub (5 PCs + uplink)}} + \underbrace{(5 + 1)}_{\text{Right Switch (5 PCs + 1 Router link)}} = 8
\end{aligned}`,
                condition: 'Chọn đáp án B (8 Collision Domains, 3 Broadcast Domains).',
              },
              {
                type: 'bullets',
                title: 'Phân tích bẫy của các đáp án sai',
                items: [
                  '**Loại A ($3$ CD):** Quên rằng Switch phải tách mỗi cổng thành 1 CD riêng.',
                  '**Loại C ($13$ CD):** Nhầm Hub trái là Switch (tính thành $6 + 6 + 1 = 13$).',
                  '**Loại D ($1$ BD):** Quên rằng Router tách mỗi cổng thành 1 Broadcast Domain riêng.',
                ],
              },
            ],
            pitfalls: [
              'Rất hay quên **đoạn dây nối giữa Switch và Router** cũng là **1 Collision Domain** riêng biệt (5 PC + 1 link Switch–Router = 6 CD, không phải 5 CD)!',
            ],
          },
          {
            id: 'csc10008-c1-ex16',
            title: '[Ngoài trọng tâm KTHP] Chọn Thiết bị mạng theo Nhu cầu & Tầng OSI (Thietbimang.pdf Slide 32 & MMT.pdf)',
            difficulty: 'basic',
            problem:
              'Theo bảng tổng kết thiết bị mạng Slide 32 (`Thietbimang.pdf`), khi có nhu cầu: **(1) Kéo dài dây cáp mạng bị suy hao**, **(2) Truyền dữ liệu máy tính qua mạng điện thoại**, và **(3) Kết nối nhiều mạng logic khác nhau**, ta cần chọn lần lượt các thiết bị nào?',
            mcqOptions: [
              { label: 'A', text: '(1) Repeater · (2) Modem · (3) Router', isCorrect: true },
              { label: 'B', text: '(1) Switch · (2) Hub · (3) Bridge', isCorrect: false },
              { label: 'C', text: '(1) Repeater · (2) Access Point · (3) Switch L2', isCorrect: false },
              { label: 'D', text: '(1) Bridge · (2) Modem · (3) Hub', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Khớp từ khóa trực tiếp Slide 32): Kéo dài dây cáp = **Repeater** (loại B, D); Truyền qua điện thoại = **Modem** (loại C); Kết nối nhiều Net = **Router**.',
              'Bước 2 (Xác nhận): Chỉ duy nhất đáp án A khớp trọn vẹn cả 3 nhu cầu.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đối chiếu bảng Slide 32 (Thietbimang.pdf)',
                items: [
                  '**Đúng (A):** Repeater (Tầng 1) khuếch đại tín hiệu để kéo dài cáp; Modem (Tầng 1) điều chế/giải điều chế Digital $\\leftrightarrow$ Analog qua mạng điện thoại; Router (Tầng 3) định tuyến nối nhiều mạng logic.',
                  '**Sai (B, C, D):** Switch, Hub, Bridge chỉ kết nối nhiều máy tính trong cùng 1 mạng logic; Access Point dùng để thiết lập mạng không dây.',
                ],
              },
            ],
            pitfalls: [
              'Chú ý phân biệt: "Kết nối nhiều máy trong **1 Net**" dùng Switch/Hub/Bridge; "Kết nối **nhiều Net**" mới dùng **Router**!',
            ],
          },
          {
            id: 'csc10008-c1-ex17',
            title: '[Ngoài trọng tâm KTHP] [Gợi ý tư duy] Phương tiện truyền dẫn: Cáp quang (LED/LASER) vs Cáp xoắn đôi vs Đồng trục',
            difficulty: 'basic',
            problem:
              '[Gợi ý tư duy] Trong các phương tiện truyền dẫn hữu tuyến (`Network media.pdf` & `MMT.pdf` Mục 08), phát biểu nào sau đây **ĐÚNG**?',
            mcqOptions: [
              { label: 'A', text: 'Cáp UTP có khả năng chống nhiễu điện từ (EMI) tốt nhất và chiều dài tối đa lên đến $500\\text{ m}$.', isCorrect: false },
              { label: 'B', text: 'Cáp đồng trục Thinnet (`10BASE2`) có chiều dài tối đa $500\\text{ m}$, lớn hơn Thicknet (`10BASE5`) dài $185\\text{ m}$.', isCorrect: false },
              { label: 'C', text: 'Cáp quang không bị ảnh hưởng bởi nhiễu điện từ (EMI), suy hao rất thấp, dùng **LED** cho đa mode và **LASER** cho đơn mode.', isCorrect: true },
              { label: 'D', text: 'Cáp xoắn đôi xoắn hai dây lại với nhau chủ yếu để tăng độ suy giảm tín hiệu.', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Loại nhanh các sai số quen thuộc): UTP dễ nhiễu EMI nhất và chỉ dài tối đa $100\\text{ m}$ (loại A); Thinnet = $185\\text{ m}$ nhỏ hơn Thicknet = $500\\text{ m}$ (loại B); xoắn dây để **giảm nhiễu xuyên âm (crosstalk)** chứ không phải tăng suy hao (loại D).',
              'Bước 2 (Kiểm tra C): Khớp tuyệt đối đặc tính cáp quang trong `MMT.pdf` tr. 35–36 -> chọn C!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích đáp án đúng (C) và sửa các lỗi sai',
                items: [
                  '**Đúng (C):** Cáp quang truyền ánh sáng nên miễn nhiễm EMI, suy hao rất thấp, bảo mật cao; bộ phát Tx dùng **LED** cho cáp đa mode và **LASER** cho cáp đơn mode, bộ thu Rx dùng **PIN photodiode**.',
                  '**Sai (A):** UTP rẻ nhất nhưng dễ nhiễu EMI, suy giảm cao và giới hạn $100\\text{ m}$.',
                  '**Sai (B):** Bị đảo ngược con số — **Thinnet (`10BASE2`)** tối đa $185\\text{ m}$ (đường kính $6\\text{ mm}$, $30$ điểm nối), còn **Thicknet (`10BASE5`)** tối đa $500\\text{ m}$ (đường kính $13\\text{ mm}$).',
                  '**Sai (D):** Xoắn cặp dây nhằm triệt nhiễu từ ngoài và nhiễu xuyên âm (*crosstalk*).',
                ],
              },
            ],
            pitfalls: [
              'Mẹo nhớ tên chuẩn Ethernet đồng trục: số **`2`** trong `10BASE2` xấp xỉ **`200 m`** ($185\\text{ m}$), số **`5`** trong `10BASE5` đúng bằng **`500 m`**!',
            ],
          },
          {
            id: 'csc10008-c1-ex18',
            title: '[Gợi ý tư duy] Chế độ chuyển mạch của Switch (Cut-through vs Store-and-forward) & Thứ tự MAC',
            difficulty: 'medium',
            problem:
              '[Gợi ý tư duy] Chế độ chuyển mạch **Cut-through** của Switch khác với **Store-and-forward** ở điểm nào, và tại sao trong Frame tầng Data Link trường **Destination MAC** lại được đặt trước **Source MAC** (`MMT.pdf` tr. 33 & 39)?',
            mcqOptions: [
              { label: 'A', text: 'Cut-through đọc hết toàn bộ frame rồi kiểm lỗi FCS mới chuyển, nên chậm hơn Store-and-forward.', isCorrect: false },
              { label: 'B', text: 'Cut-through chỉ đọc $14$ byte đầu tiên (chứa Destination MAC) rồi đẩy đi ngay nên nhanh nhưng **không phát hiện được gói tin lỗi**; đặt Dest MAC trước giúp Switch xác định cổng ra ngay lập tức.', isCorrect: true },
              { label: 'C', text: 'Cut-through sử dụng địa chỉ IP đích để định tuyến thay vì địa chỉ MAC.', isCorrect: false },
              { label: 'D', text: 'Store-and-forward không dùng bảng CAM (MAC–Port) mà broadcast mọi gói như Hub.', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (Bắt nghĩa tiếng Anh): **Cut-through** = cắt ngang đẩy đi ngay (nhanh, chỉ đọc phần đầu 14 byte, chưa đọc tới FCS ở cuối nên không phát hiện lỗi); **Store-and-forward** = lưu trọn gói, kiểm lỗi xong mới gửi.',
              'Bước 2 (Loại A, C, D): A đảo ngược định nghĩa; C nhầm Switch L2 với Router; D nhầm Switch với Hub -> chọn B!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích theo MMT.pdf tr. 33 & 39',
                items: [
                  '**Đúng (B):** Trong chế độ **Cut-through**, Switch chỉ đọc 14 byte đầu (gồm 8 byte Preamble/SOF và 6 byte Destination MAC ở đầu khung vật lý theo `MMT.pdf` tr. 33, giúp tra bảng CAM và chuyển tiếp ngay trước cả khi đọc Source MAC) nên trễ thấp nhưng không kiểm tra được FCS ở cuối frame. Đặt **Destination MAC** đứng trước **Source MAC** chính là để tối ưu việc kiểm tra đích sớm nhất!',
                  '**Sai (A):** Mô tả này thuộc về **Store-and-forward** (đọc hết gói, đảm bảo chính xác).',
                  '**Sai (C, D):** Switch L2 dùng bảng CAM (MAC–Port), không định tuyến bằng IP và không hoạt động như Hub.',
                ],
              },
            ],
            pitfalls: [
              'Nhớ thêm chế độ thứ 3 của Switch: **Fragment-free** (đọc 1 phần đầu frame — thường 64 byte đầu — để lọc khung lỗi ngắn do đụng độ rồi mới chuyển).',
            ],
          },
          {
            id: 'csc10008-c1-ex19',
            title: '[Trọng tâm KTHP] Đếm Broadcast Domain với 2 Router + Switch chia VLAN (802.1Q) & Bảng CAM / Bridge',
            difficulty: 'medium',
            problem:
              'Một mạng doanh nghiệp gồm **2 Router (`R1`, `R2`)** nối trực tiếp với nhau qua 1 liên kết WAN. Cổng LAN của `R1` nối xuống **`SW1` (Switch L2 được cấu hình chia thành 2 VLAN độc lập: `VLAN 10` và `VLAN 20`)**; cổng LAN của `R2` nối xuống **`SW2` (Switch L2 mặc định không chia VLAN)** có gắn 1 Bridge nối thêm nhánh phụ. Toàn mạng có tổng cộng bao nhiêu **Broadcast Domain**, và phát biểu nào sau đây **ĐÚNG** về bảng CAM và Bridge?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Tổng cộng **$4$ Broadcast Domain** (`VLAN 10`, `VLAN 20`, liên kết `R1–R2`, và nhánh `SW2 + Bridge`); Switch tự học bảng CAM từ **`Source MAC`**, còn Bridge **không** có khả năng tìm đường tối ưu.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Tổng cộng **$3$ Broadcast Domain** (bỏ qua liên kết giữa `R1` và `R2`); Switch tự học bảng CAM từ **`Destination MAC`**.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Tổng cộng **$5$ Broadcast Domain** vì Bridge dưới `SW2` tách thêm 1 Broadcast Domain riêng.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Tổng cộng **$2$ Broadcast Domain** vì Switch Layer 2 chia VLAN không thể tách Broadcast Domain.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Bước 1 (Đếm Broadcast Domain): `SW1` chia 2 VLAN (`VLAN 10`, `VLAN 20`) = **2 BD**; liên kết trực tiếp giữa `R1–R2` = **1 BD**; nhánh `SW2` (không VLAN) + Bridge = **1 BD** (Bridge không tách BD!). Tổng = $2 + 1 + 1 = 4$ BD.',
              'Bước 2 (Kiểm tra Bảng CAM & Bridge): Switch tự học (*Self-learning*) dựa vào **`Source MAC`** của frame đi vào (không phải `Destination MAC`), và theo `MMT.pdf` tr. 38–39 Bridge **không** có khả năng tìm đường tối ưu khi có nhiều đường đi.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải chi tiết — Đáp án đúng: A',
                items: [
                  '**4 Broadcast Domain:** (1) `VLAN 10` trên `SW1`; (2) `VLAN 20` trên `SW1`; (3) Liên kết giữa `R1` và `R2`; (4) Toàn bộ nhánh LAN sau `R2` gồm `SW2` và Bridge (vì cả Switch L2 mặc định lẫn Bridge đều không chặn gói Broadcast tầng 2).',
                  '**Bảng CAM (`Content Addressable Memory`):** Switch đọc `Source MAC` của frame đến tại cổng $p$ để học `(Src MAC → port p)`, và tra `Destination MAC` để quyết định Filtering / Forwarding / Flooding.',
                  '**Bridge (`MMT.pdf` tr. 38–39):** Nối 2 nhánh vật lý, dùng bảng `MAC–Port` tự động hoặc thủ công, hủy frame cùng nhánh, và **không** tìm đường đi tối ưu.',
                  '**Loại B, C, D:** B quên liên kết `R1–R2` và nhầm Switch học bằng `Destination MAC`; C nhầm Bridge tách BD; D sai bản chất VLAN 802.1Q.',
                ],
              },
            ],
            pitfalls: [
              'Bẫy siêu hay gặp trong đề KTHP: **quên đếm liên kết giữa 2 Router (`R1–R2`) là 1 Broadcast Domain riêng**, hoặc nhầm **Switch tự học bằng `Destination MAC`** thay vì **`Source MAC`**!',
            ],
          },
        ],
        quickChecklist: [
          '[Trọng tâm KTHP] Nắm vững địa chỉ MAC 48-bit (3B OUI IEEE + 3B nhà sản xuất, Broadcast `FF:FF:FF:FF:FF:FF`) và cơ chế bảng CAM của Switch (`Self-learning` từ `Src MAC`, `Filtering/Forwarding/Flooding` theo `Dst MAC`, `Loop avoidance`).',
          '[Trọng tâm KTHP] Thuộc 3 chế độ chuyển mạch của Switch: **Store-and-forward** (đọc hết, kiểm CRC), **Cut-through** (14 byte đầu, không kiểm lỗi, giải thích vì sao `Dest MAC` đứng trước `Src MAC`), **Fragment-free** (64 byte đầu).',
          '[Trọng tâm KTHP] Nắm đặc điểm **Bridge** (`MMT.pdf` tr. 38–39: nối 2 nhánh vật lý, bảng `MAC–Port` tự động/thủ công, hủy frame cùng nhánh, không tìm đường tối ưu).',
          '[Trọng tâm KTHP] Phân biệt **Switch L2** (không tách BD) vs **Switch L2 + VLAN 802.1Q** / **Switch L3** / **Router** (tách BD) và đếm chuẩn tổng số **Broadcast Domain** (nhớ tính cả liên kết Router–Router!).',
          '[Ngoài trọng tâm KTHP — giữ đủ MMT.pdf] Thông số cáp vật lý (UTP/STP `100 m`, Thinnet `185 m`, Thicknet `500 m`, Cáp quang LED/LASER), NIC, Modem, chuẩn không dây và đếm Collision Domain chi tiết.',
        ],
        flashcards: [
          {
            id: 'csc10008-c1-fc23',
            question: '[Ngoài trọng tâm KTHP] Chiều dài tối đa của cáp UTP/STP, Thinnet (`10BASE2`) và Thicknet (`10BASE5`) là bao nhiêu?',
            answer: String.raw`**UTP / STP:** $100\text{ m}$ (đầu RJ-45). **Thinnet (` + '`10BASE2`' + String.raw`):** $185\text{ m}$ (đường kính $6\text{ mm}$, tối đa $30$ điểm nối). **Thicknet (` + '`10BASE5`' + String.raw`):** $500\text{ m}$ (đường kính $13\text{ mm}$).`,
            tag: 'Media [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c1-fc24',
            question: '[Ngoài trọng tâm KTHP] Trong cáp quang, bộ phát Tx dùng nguồn sáng gì cho Đa mode và Đơn mode? Bộ thu Rx là gì?',
            answer:
              'Bộ phát **Tx**: **LED** cho **Đa mode (Multi-mode)**, **LASER** cho **Đơn mode (Single-mode)**. Bộ thu **Rx**: **PIN photodiode** đổi xung ánh sáng thành tín hiệu điện.',
            tag: 'Fiber [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c1-fc25',
            question: '[Ngoài trọng tâm KTHP] Tại sao hai dây đồng trong cáp xoắn đôi (Twisted Pair) được xoắn lại với nhau?',
            answer:
              'Để giảm nhiễu điện từ bên ngoài và triệt **nhiễu xuyên âm (crosstalk)** giữa các cặp dây; mật độ xoắn càng chặt thì khả năng chống nhiễu càng cao.',
            tag: 'Media [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c1-fc26',
            question: 'Phân loại các thiết bị Modem, Repeater, Hub, Bridge, Switch, Router theo tầng OSI.',
            answer:
              '**Tầng 1 (Physical):** Modem `[Ngoài KTHP]`, Repeater, Hub. **Tầng 2 (Data Link):** Bridge, Switch. **Tầng 3 (Network):** Router, Brouter *(Switch L3 / VLAN 802.1Q tách Broadcast Domain)*.',
            tag: 'Network Devices',
          },
          {
            id: 'csc10008-c1-fc27',
            question: 'Kể tên 3 chế độ chuyển mạch của Switch và giải thích vì sao `Dest MAC` đứng trước `Src MAC`.',
            answer:
              '**3 chế độ Switch:** (1) **Store-and-forward** (đọc hết, kiểm CRC), (2) **Cut-through** (đọc 14 byte đầu gồm 8B Preamble + 6B Dest MAC rồi đẩy đi ngay, không kiểm lỗi), (3) **Fragment-free** (đọc 64 byte đầu). Đặt `Dest MAC` trước `Src MAC` để Switch đọc ngay địa chỉ đích sớm nhất và tra bảng CAM trong chế độ Cut-through.',
            tag: 'Switch [Trọng tâm KTHP]',
          },
          {
            id: 'csc10008-c1-fc28',
            question: 'Thiết bị nào tách Broadcast Domain? Thiết bị nào KHÔNG tách Broadcast Domain?',
            answer:
              '**Tách Broadcast Domain:** **Router**, **Switch L2 có chia VLAN (`IEEE 802.1Q`)** và **Switch L3**. **KHÔNG tách Broadcast Domain:** Hub, Repeater, Bridge và Switch L2 mặc định (không chia VLAN).',
            tag: 'Broadcast Domain',
          },
          {
            id: 'csc10008-c1-fc29',
            question: 'Một Switch 8 cổng gắn 8 PC (không chia VLAN) vs chia thành 2 VLAN có bao nhiêu Broadcast Domain?',
            answer:
              'Không chia VLAN: **1 Broadcast Domain** (tất cả 8 PC nhận gói Broadcast của nhau). Khi chia thành **2 VLAN (`802.1Q`)**: **2 Broadcast Domain** độc lập (gói ARP Broadcast bị cô lập trong từng VLAN). *(Về CD `[Ngoài KTHP]`: mỗi cổng Switch là 1 CD = 8 CD.)*',
            tag: 'VLAN 802.1Q',
          },
          {
            id: 'csc10008-c1-fc30',
            question: 'Nêu 3 chức năng cốt lõi của bảng CAM (`Content Addressable Memory`) trên Switch và đặc điểm chính của Bridge (`MMT.pdf` tr. 38–39).',
            answer:
              '**Switch (bảng CAM `MAC–Port`):** (1) **Self-learning** từ `Source MAC`, (2) **Filtering / Forwarding / Flooding** theo `Destination MAC`, (3) **Loop avoidance** (tránh loop). **Bridge:** nối 2 nhánh vật lý, bảng `MAC–Port` tự động/thủ công, hủy frame nếu đích cùng nhánh, và **không** tìm đường tối ưu.',
            tag: 'CAM & Bridge',
          },
          {
            id: 'csc10008-c1-fc31',
            question: 'Cấu tạo của địa chỉ MAC 48-bit và địa chỉ Broadcast MAC là gì?',
            answer:
              'MAC dài **48 bit (6 bytes)**: **3 bytes đầu (OUI)** do **IEEE** ấn định cho nhà sản xuất + **3 bytes sau** do nhà sản xuất gán cho từng giao diện mạng. Địa chỉ Broadcast MAC là **`FF:FF:FF:FF:FF:FF`**.',
            tag: 'MAC Address',
          },
        ],
      },
    ],
  },
];
