import type { Chapter } from '../../types/exam';

export const csc10008Part4Chapters: Chapter[] = [
  {
    id: 'CSC10008-c4',
    number: 4,
    title: 'Tầng Mạng (Network Layer): IPv4/IPv6, Chia mạng con (Subnet/CIDR), NAT & Định tuyến',
    topics: [
      // =========================================================================
      // TOPIC 1: Kiến trúc Tầng Mạng, Data Plane vs Control Plane & Cấu tạo Router
      // =========================================================================
      {
        id: 'CSC10008-c4-t1',
        title: 'Kiến trúc Tầng Mạng: Forwarding vs Routing · [Ngoài trọng tâm KTHP] Cấu tạo Router & SDN OpenFlow',
        summary:
          'Phân biệt Chuyển tiếp (Forwarding — Data Plane) và Định tuyến (Routing — Control Plane), hai mô hình dịch vụ VC vs Datagram (trọng tâm nền tảng), kèm kiến trúc bên trong Router (Input/Output Ports, Switching Fabric, Longest Prefix Matching, HOL Blocking), Generalized Forwarding (OpenFlow) và Middleboxes / IP Hourglass [Ngoài trọng tâm KTHP].',
        keywords: [
          'network layer',
          'data plane',
          'control plane',
          'forwarding',
          'routing',
          'virtual circuit',
          'datagram network',
          'router architecture',
          'input port',
          'switching fabric',
          'crossbar',
          'hol blocking',
          'longest prefix matching',
          'sdn',
          'openflow',
          'match plus action',
          'middleboxes',
          'ip hourglass',
          'end-to-end argument',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: '[Ngoài trọng tâm KTHP] Phạm vi ôn thi Chủ đề 1 (Theo Ques.pdf & cấu trúc đề 80 câu)',
            content:
              '- **✓ Trong trọng tâm KTHP:** Khái niệm nền tảng về **Chuyển tiếp (Forwarding) vs Định tuyến (Routing)**, hai mô hình **Virtual Circuit vs Datagram Network** (`MMT.pdf` tr. 23–24) và vai trò thiết bị **Router** (nối các mạng logic khác nhau theo IP, phân tách Broadcast Domain).\n' +
              '- **× `[Ngoài trọng tâm KTHP]` (vẫn giữ nguyên 100% theo `NetworkLayer.pdf` để tham khảo, KHÔNG ra trong đề thi thử 80 câu):** **Cấu trúc bên trong Router** (Input/Output Ports, 3 cơ chế **Switching Fabric**, HOL Blocking), **Longest Prefix Matching (LPM)** trên bảng chuyển tiếp và **Generalized Forwarding / SDN OpenFlow** (theo ghi chú `Ques.pdf`: *"Bỏ SDN, cấu trúc Router"*).',
          },
          {
            type: 'table',
            title: '1. Hai chức năng cốt lõi của Tầng Mạng: Data Plane vs Control Plane',
            headers: ['Tiêu chí', 'Forwarding (Chuyển tiếp — Data Plane)', 'Routing (Định tuyến — Control Plane)'],
            rows: [
              ['Bản chất', 'Hành động **cục bộ** tại mỗi Router: đưa gói tin từ cổng vào (input link) đúng sang cổng ra (output link).', 'Hành động **toàn mạng**: xác định tuyến đường tối ưu từ nguồn tới đích và tính ra bảng chuyển tiếp.'],
              ['Thang thời gian', 'Rất nhanh: **nano giây (nanoseconds)** — cài đặt trực tiếp bằng **phần cứng (hardware)**.', 'Chậm hơn: **mili giây đến giây** — cài đặt bằng **phần mềm (software)** (thuật toán định tuyến / SDN controller).'],
              ['Cấu trúc dữ liệu', 'Tra cứu **Forwarding Table** (hoặc Flow Table trong SDN).', 'Chạy thuật toán **Link-State (OSPF)**, **Distance-Vector (RIP)**, **Path-Vector (BGP)** hoặc **SDN Controller** tập trung.'],
              ['Ví dụ ẩn dụ (Kurose–Ross)', 'Rẽ đúng lối ra tại một nút giao thông cụ thể trên đường đi.', 'Lập kế hoạch toàn bộ hành trình từ TP.HCM ra Hà Nội trước khi đi.'],
            ],
          },
          {
            type: 'table',
            title: '2. Hai mô hình dịch vụ Tầng Mạng (Ghi chú bài giảng HCMUS)',
            headers: ['Đặc điểm', 'Mạng Mạch ảo (Virtual Circuit — VC)', 'Mạng Datagram (Datagram Network — Internet IP)'],
            rows: [
              ['Loại dịch vụ', '**Hướng kết nối (Connection-oriented)** ở tầng Mạng (như ATM, Frame Relay, X.25).', '**Phi hướng kết nối (Connectionless)** — dịch vụ *Best-Effort* (cố gắng tối đa, không đảm bảo).'],
              ['Thiết lập đường đi', 'Bắt buộc thiết lập mạch ảo (call setup) trước khi truyền và giải phóng sau khi xong.', 'Không cần thiết lập kết nối trước; mỗi gói tin được định tuyến độc lập.'],
              ['Trạng thái tại Router', 'Router phải lưu trạng thái kết nối (bảng ánh xạ số hiệu VC: `VC number`).', 'Router **không lưu trạng thái kết nối** (stateless); chỉ tra bảng theo địa chỉ IP đích.'],
              ['Đường đi các gói tin', 'Tất cả gói cùng phiên đi theo **cùng một đường** cố định → đến nơi đúng thứ tự.', 'Các gói cùng phiên có thể đi **nhiều đường khác nhau** → có thể đến sai thứ tự hoặc mất gói.'],
            ],
          },
          {
            type: 'diagram',
            title: '[Ngoài trọng tâm KTHP] Sơ đồ kiến trúc bên trong một Router điển hình',
            mermaid: `flowchart LR
    subgraph DP["Data Plane (Phần cứng - ns)"]
      IP1["Input Port 1: Line + Link + Lookup"]
      IP2["Input Port 2: Line + Link + Lookup"]
      SF["Switching Fabric: Memory / Bus / Crossbar"]
      OP1["Output Port 1: Buffer + Scheduler"]
      OP2["Output Port 2: Buffer + Scheduler"]
      IP1 --> SF
      IP2 --> SF
      SF --> OP1
      SF --> OP2
    end
    CP["Control Plane: Routing Processor / SDN"]
    CP -. "Nạp Forwarding / Flow Table" .-> IP1
    CP -. "Nạp Forwarding / Flow Table" .-> IP2`,
          },
          {
            type: 'bullets',
            title: '3. [Ngoài trọng tâm KTHP] Bốn thành phần bên trong Router (Switch Fabric) & Quy tắc Longest Prefix Matching',
            items: [
              '**Input Ports (Cổng vào):** Gồm 3 khối nối tiếp: (1) *Line termination* (tầng Vật lý), (2) *Link-layer protocol* (tách khung tầng Liên kết), (3) *Lookup, forwarding, queueing* — tra cứu bảng chuyển tiếp phân tán (*decentralized switching*) dựa trên địa chỉ IP đích bằng bộ nhớ chuyên dụng **TCAM** trong thời gian hằng $O(1)$.',
              '**Longest Prefix Matching (Khớp tiền tố dài nhất):** Khi địa chỉ IP đích khớp với **nhiều** mục trong bảng chuyển tiếp, Router **luôn chọn mục có độ dài tiền tố (prefix length) dài nhất** (cụ thể nhất).',
              '**Switching Fabric (Kết cấu chuyển mạch — trái tim Router):** Kết nối các cổng vào tới cổng ra qua 3 kiến trúc cơ bản (xem bảng so sánh bên dưới).',
              '**Output Ports (Cổng ra):** Lưu đệm (*Buffering*) khi tốc độ gói đổ ra từ fabric vượt tốc độ đường truyền $R_{\\text{line}}$, lập lịch gói (*Packet Scheduling*: **FIFO**, **Priority**, **Round Robin**, **WFQ — Weighted Fair Queueing**) và quản lý hàng đợi (**Drop-tail**, **RED**, **ECN**).',
              String.raw`**HOL Blocking (Head-of-the-Line Blocking):** Xảy ra tại **hàng đợi cổng vào (Input Queueing)** khi gói đứng đầu hàng đợi bị nghẽn do cổng ra đích đang bận, vô tình chặn luôn các gói phía sau dù cổng ra của các gói phía sau đang rảnh! Quy tắc kích thước bộ đệm: chuẩn truyền thống $B = \text{RTT} \cdot C$, hiện đại với $N$ luồng TCP độc lập là $B = \dfrac{\text{RTT} \cdot C}{\sqrt{N}}$.`,
            ],
          },
          {
            type: 'table',
            title: '[Ngoài trọng tâm KTHP] So sánh 3 cơ chế Switching Fabric trong Router',
            headers: ['Cơ chế', 'Nguyên lý hoạt động', 'Giới hạn thông lượng & Đặc điểm'],
            rows: [
              ['1. Qua bộ nhớ (Via Memory)', 'CPU định tuyến chép gói từ cổng vào → RAM hệ thống → cổng ra (2 lần qua bus bộ nhớ).', 'Chậm nhất: bị giới hạn bởi băng thông bộ nhớ ($B/2$); chỉ xử lý 1 gói tại 1 thời điểm.'],
              ['2. Qua Bus chung (Via Bus)', 'Cổng vào gắn nhãn nội bộ và đẩy gói trực tiếp qua bus chia sẻ tới cổng ra (không qua CPU).', 'Nhanh hơn Memory nhưng bị tranh chấp bus: tại mỗi thời điểm chỉ 1 gói đi qua bus (tốc độ bị chặn bởi băng thông bus).'],
              ['3. Mạng kết nối (Crossbar / Interconnection)', 'Ma trận chuyển mạch gồm $2N$ bus nối $N$ cổng vào với $N$ cổng ra (có thể chia nhiều tầng — multistage).', '**Nhanh nhất:** cho phép truyền **nhiều gói song song** cùng lúc miễn là tới các cổng ra khác nhau (non-blocking khi các đích khác nhau).'],
            ],
          },
          {
            type: 'bullets',
            title: '4. [Ngoài trọng tâm KTHP] Generalized Forwarding (SDN / OpenFlow), Middleboxes & Nguyên lý Kiến trúc Internet',
            items: [
              '**Generalized Forwarding & OpenFlow (`NetworkLayer.pdf` p.40–44):** Khái quát hóa bảng chuyển tiếp thành **Flow Table** theo mô hình **`Match + Action + Stats (counters) + Priority`**. Router/Switch SDN có thể so khớp (*match*) nhiều trường ở cả **3 tầng** (Link: *Ingress Port, MAC src/dst, Eth type, VLAN*; Network: *IP Src/Dst, IP Proto, ToS*; Transport: *TCP/UDP Src/Dst Port*) và thực thi 4 hành động (*action*): **(1) Forward** ra cổng, **(2) Drop** gói tin, **(3) Modify** trường trong header, **(4) Encapsulate & send to Controller**.',
              '**Hợp nhất thiết bị mạng bằng OpenFlow:** Một bộ chuyển mạch OpenFlow có thể đóng vai trò **Router** (match longest IP dst prefix → forward), **Switch L2** (match MAC dst → forward/flood), **Firewall** (match IP/TCP port → permit/drop), hoặc **NAT** (match IP+port → rewrite IP+port).',
              '**Middleboxes (RFC 3234 — `NetworkLayer.pdf` p.45–47):** Các thiết bị trung gian thực hiện chức năng nằm ngoài định tuyến IP chuẩn trên đường dữ liệu: **NAT**, **Firewall / IDS**, **Load Balancer**, **Cache**, và xu hướng ảo hóa chức năng mạng **NFV (Network Functions Virtualization)** trên phần cứng *whitebox*.',
              '**Mô hình Đồng hồ cát IP (IP Hourglass) & Nguyên lý End-to-End (RFC 1958, Saltzer–Reed–Clark 1981):** IP là **"eo hẹp" (thin waist)** duy nhất của Internet giúp hàng tỷ thiết bị giao tiếp qua mọi công nghệ vật lý/liên kết bên dưới và mọi ứng dụng bên trên. Trí tuệ và độ tin cậy (như kiểm soát tắc nghẽn, truyền tin cậy TCP) được đặt ở **rìa mạng (network edge)** thay vì lõi mạng (tầng Mạng giữ đơn giản *Best-Effort*).',
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Nhớ nhanh Data Plane vs Control Plane trong 3 giây',
              content:
                '[Gợi ý tư duy] Cứ thấy từ khóa **"một Router / cục bộ / bảng chuyển tiếp có sẵn / phần cứng / nano giây"** → chọn ngay **Data Plane (Forwarding)**. Thấy từ khóa **"toàn mạng / tìm đường đi tối ưu / thuật toán Dijkstra, Bellman-Ford, OSPF, BGP / SDN Controller / phần mềm"** → chọn **Control Plane (Routing)**.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Ngoài trọng tâm KTHP] [Gợi ý tư duy] Hình dung trực quan HOL Blocking như kẹt xe ở làn thu phí',
              content:
                '[Gợi ý tư duy] Tưởng tượng hai xe xếp hàng ở cùng một cửa vào (Input Port): xe trước muốn rẽ vào lối ra số 1 (đang kẹt vì một xe từ cửa khác cũng rẽ vào lối 1), còn xe sau chỉ muốn đi thẳng ra lối số 2 (đang hoàn toàn trống!). Dù lối 2 trống, xe sau vẫn phải đứng chờ xe trước — đó chính là **Head-of-the-Line (HOL) Blocking** tại cổng vào!',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: '[Ngoài trọng tâm KTHP] Vì sao Internet chọn Datagram Network (Best-Effort) và Longest Prefix Matching?',
              items: [
                '**Đơn giản hóa lõi mạng:** Vì Router không phải lưu trạng thái cho hàng triệu kết nối như mạng VC, lõi Internet mở rộng (*scale*) tới hàng tỷ thiết bị và tự phục hồi nhanh khi một liên kết đứt (Control Plane chỉ cần cập nhật bảng chuyển tiếp).',
                '**Tại sao cần Longest Prefix Matching (LPM)?** Nhờ phân cấp địa chỉ CIDR (xem Chủ đề 3), một ISP có thể quảng bá 1 tiền tố lớn (ví dụ `/20`), còn tổ chức tách sang ISP khác quảng bá tiền tố con cụ thể hơn (`/23`). Quy tắc LPM đảm bảo lưu lượng luôn đi tới đúng đích cụ thể nhất mà không phá vỡ khả năng gộp tuyến toàn cầu.',
              ],
            },
          ],
          patterns: [
            {
              signal: '[Ngoài trọng tâm KTHP] Đề cho bảng chuyển tiếp với các tiền tố nhị phân/CIDR chồng lấn và 1 địa chỉ IP đích, hỏi cổng ra (Interface).',
              method: 'Đổi IP đích sang nhị phân (ít nhất ở octet có sự khác biệt), liệt kê TẤT CẢ các dòng khớp, rồi chọn dòng có **số bit tiền tố khớp lớn nhất** (mạng cụ thể nhất).',
              note: 'Không dừng ở dòng khớp đầu tiên! Phải kiểm tra hết bảng để tìm prefix dài nhất; nếu không khớp dòng nào mới chọn Default Route (`0.0.0.0/0` / `otherwise`).',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi bảng luật OpenFlow (`Match -> Action`) tương ứng với chức năng thiết bị nào (Router, Switch, Firewall, NAT).',
              method: 'Nhìn cột Match & Action: `IP Dst -> port` = Router; `MAC Dst -> port` = Switch L2; `TCP d-port 22` hoặc `IP Src -> drop` = Firewall; `rewrite IP/Port` = NAT.',
              note: 'Trong OpenFlow, dấu `*` là wildcard (khớp mọi giá trị); khi nhiều luật khớp cùng lúc thì luật có `Priority` cao hơn thắng.',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi tại sao gói tin vẫn bị mất/trễ khi Switching Fabric chạy chậm hơn tổng tốc độ các cổng vào.',
              method: 'So sánh $R_{\\text{fabric}}$ với $N \\cdot R_{\\text{line}}$: nếu $R_{\\text{fabric}} < N \\cdot R_{\\text{line}}$ xảy ra **Input Queueing** và **HOL Blocking**; nếu nhiều cổng vào cùng gửi tới 1 cổng ra duy nhất dù fabric nhanh gấp $N$ lần vẫn xảy ra **Output Queueing** (tràn bộ đệm → Drop-tail).',
              note: 'Mất gói có thể xảy ra ở CẢ input buffer lẫn output buffer, nhưng trên thực tế chủ yếu xảy ra do tràn **output buffer**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c4-ex1',
            title: '[Ngoài trọng tâm KTHP] Trắc nghiệm Longest Prefix Matching (LPM) trên bảng chuyển tiếp Router',
            difficulty: 'medium',
            problem:
              'Một Router có bảng chuyển tiếp gồm 4 mục tiền tố CIDR sau:\n' +
              '- Mục 1: `200.23.16.0/21` → **Interface 0**\n' +
              '- Mục 2: `200.23.24.0/24` → **Interface 1**\n' +
              '- Mục 3: `200.23.24.0/21` → **Interface 2**\n' +
              '- Mục 4: `0.0.0.0/0` (Default) → **Interface 3**\n\n' +
              'Gói tin có địa chỉ IP đích là `200.23.24.5` và gói tin thứ hai có địa chỉ IP đích `200.23.25.10` sẽ lần lượt được chuyển tiếp ra cặp cổng nào?',
            mcqOptions: [
              { label: 'A', text: '`Interface 2` và `Interface 2`', isCorrect: false },
              { label: 'B', text: '`Interface 1` và `Interface 2`', isCorrect: true },
              { label: 'C', text: '`Interface 1` và `Interface 3`', isCorrect: false },
              { label: 'D', text: '`Interface 0` và `Interface 1`', isCorrect: false },
            ],
            thinkingSteps: [
              'Nhận diện hai octet đầu `200.23` giống nhau hoàn toàn (16 bit đầu khớp). Chỉ cần đổi octet thứ 3 sang nhị phân 8 bit để so khớp 5 bit (`/21`) hoặc 8 bit (`/24`).',
              'Nhớ nguyên tắc vàng **Longest Prefix Matching**: nếu khớp nhiều mục thì chọn mục có `/prefix` lớn nhất.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'So khớp nhị phân octet thứ 3 cho từng tiền tố',
                headers: ['Mục bảng chuyển tiếp', 'Nhị phân octet 3 (phần khớp)', 'Độ dài Prefix', 'Cổng ra'],
                rows: [
                  ['`200.23.16.0/21` (16–23)', '`00010`xxx', '21 bit', 'Interface 0'],
                  ['`200.23.24.0/24` (24)', '`00011000`', '24 bit', 'Interface 1'],
                  ['`200.23.24.0/21` (24–31)', '`00011`xxx', '21 bit', 'Interface 2'],
                  ['`0.0.0.0/0` (Mặc định)', 'Khớp mọi địa chỉ', '0 bit', 'Interface 3'],
                ],
              },
              {
                type: 'bullets',
                title: 'Kết quả so khớp cho 2 gói tin',
                items: [
                  '**Gói 1 (`200.23.24.5`):** Octet 3 là $24 = (00011000)_2$. Khớp với Mục 2 (`/24`), Mục 3 (`/21`) và Mục 4 (`/0`). Vì $24 > 21 > 0$, theo **Longest Prefix Matching** chọn Mục 2 → **`Interface 1`**.',
                  '**Gói 2 (`200.23.25.10`):** Octet 3 là $25 = (00011001)_2$. Không khớp Mục 1 (`00010...`) và không khớp Mục 2 (`00011000`). Khớp Mục 3 (`/21`) và Mục 4 (`/0`). Vì $21 > 0$, chọn Mục 3 → **`Interface 2`**.',
                  '**Đáp án đúng: B** (`Interface 1` và `Interface 2`).',
                ],
              },
            ],
            pitfalls: [
              'Dừng sớm ở Mục 3 (`/21`) cho địa chỉ `200.23.24.5` hoặc nhầm thứ tự dòng trong bảng quyết định độ ưu tiên — thực tế Router luôn chọn tiền tố dài nhất (`/24` thắng `/21`), bất kể vị trí dòng!',
              'Quên bước nhảy của `/21` ở octet 3 là $2^{24-21} = 8$ (nên `16.0/21` phủ `16..23`, còn `24.0/21` phủ `24..31`).',
            ],
          },
          {
            id: 'csc10008-c4-ex2',
            title: '[Ngoài trọng tâm KTHP] Trắc nghiệm Luật OpenFlow (Match + Action) trong SDN (`NetworkLayer.pdf`)',
            difficulty: 'basic',
            problem:
              'Trong slide `NetworkLayer.pdf` (trang 42), một thiết bị chuyển mạch OpenFlow được cấu hình dòng luật Flow Table:\n' +
              '`Switch Port=* | MAC src=* | MAC dst=* | IP Src=* | IP Dst=* | IP Prot=* | TCP s-port=* | TCP d-port=22 | Action: drop`\n\n' +
              'Luật OpenFlow trên đang thực hiện chức năng của loại thiết bị mạng nào và tác động lên lưu lượng nào?',
            mcqOptions: [
              { label: 'A', text: 'Chức năng **Router**: chuyển tiếp mọi gói tin tới máy đích có IP kết thúc bằng 22.', isCorrect: false },
              { label: 'B', text: 'Chức năng **Firewall**: chặn (loại bỏ) tất cả các gói tin TCP gửi đến cổng đích `22` (dịch vụ SSH).', isCorrect: true },
              { label: 'C', text: 'Chức năng **L2 Switch**: chuyển khung Ethernet có địa chỉ MAC nguồn bằng 22.', isCorrect: false },
              { label: 'D', text: 'Chức năng **NAT**: dịch lại số hiệu cổng đích `22` sang cổng khác trước khi chuyển tiếp.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đọc cột khớp (`Match`): duy nhất trường `TCP d-port = 22` có giá trị cụ thể, tất cả các trường còn lại là wildcard `*`.',
              'Đọc cột hành động (`Action`): `drop` (loại bỏ, không chuyển tiếp).',
              'Nhớ cổng chuẩn: TCP port `22` là dịch vụ **SSH**.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Phân tích từng trường trong Flow Table OpenFlow',
                items: [
                  'Trường `Match` chỉ ràng buộc `TCP d-port = 22` (cổng đích 22 — giao thức SSH ở tầng Transport) và bỏ qua (`*`) các trường MAC, IP, cổng vào.',
                  'Trường `Action = drop` yêu cầu bộ chuyển mạch hủy bỏ hoàn toàn mọi gói tin khớp mẫu này thay vì chuyển tiếp.',
                  'Theo slide *OpenFlow abstraction* (`NetworkLayer.pdf` p.43), việc match theo địa chỉ IP hoặc cổng TCP/UDP kèm hành động `permit/drop` chính là chức năng của **Firewall**.',
                  '**Đáp án đúng: B.**',
                ],
              },
            ],
            pitfalls: [
              'Nhầm lẫn giữa luật `Firewall` (`TCP d-port = 22 -> drop`) với luật `Router` (`IP Dst = 51.6.0.8 -> forward(port6)`) hoặc `Switch L2` (`MAC dst = 22:A7:23:11:E1:02 -> forward(port3)`).',
            ],
          },
          {
            id: 'csc10008-c4-ex3',
            title: '[Ngoài trọng tâm KTHP] Trắc nghiệm Kiến trúc Router, Switching Fabric & HOL Blocking',
            difficulty: 'medium',
            problem:
              'Phát biểu nào sau đây là **ĐÚNG** về kiến trúc bên trong Router và hiện tượng nghẽn hàng đợi?',
            mcqOptions: [
              { label: 'A', text: 'Trong cơ chế chuyển mạch qua **Bus chung**, nhiều gói tin có thể đi qua bus đồng thời cùng lúc nếu hướng tới các cổng ra khác nhau.', isCorrect: false },
              { label: 'B', text: '**HOL Blocking** xảy ra tại hàng đợi đầu vào (input buffer) khi gói tin đứng đầu bị chặn do cổng ra bận, làm nghẽn luôn các gói đứng sau dù cổng ra của chúng đang rảnh.', isCorrect: true },
              { label: 'C', text: 'Chức năng **Routing (Control Plane)** hoạt động ở thang nano giây bằng phần cứng tại từng cổng vào của Router.', isCorrect: false },
              { label: 'D', text: 'Nếu tốc độ Switching Fabric nhanh gấp $N$ lần tốc độ mỗi đường truyền vào ($R_{\\text{fabric}} \\ge N \\cdot R_{\\text{line}}$) thì chắc chắn không bao giờ xảy ra mất gói tại cổng ra.', isCorrect: false },
            ],
            thinkingSteps: [
              'Loại trừ từng phương án bằng kiến thức lõi về Router:',
              '- A sai: Bus dùng chung chỉ truyền được 1 gói tại 1 thời điểm (Crossbar mới song song nhiều gói).',
              '- C sai: nano giây + phần cứng tại input port là **Forwarding (Data Plane)**, không phải Routing!',
              '- D sai: dù fabric nhanh gấp $N$ lần, nếu nhiều cổng vào cùng đẩy gói ra **1 cổng ra duy nhất** thì tốc độ đến cổng ra vẫn vượt $R_{\\text{line}}$ → tràn output buffer và mất gói!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Giải thích chi tiết và loại trừ',
                items: [
                  '**Loại A:** Chỉ có **Crossbar / Interconnection Network** mới cho phép truyền song song nhiều gói đồng thời khi các cổng ra khác nhau; Bus chung bị nghẽn bởi một bus chia sẻ duy nhất.',
                  '**Chọn B (Đúng):** Đây là định nghĩa chính xác của **Head-of-the-Line (HOL) Blocking** trong kiến trúc Input Queueing.',
                  '**Loại C:** Đảo ngược khái niệm! **Forwarding (Data Plane)** mới chạy ở thang nano giây bằng phần cứng; **Routing (Control Plane)** chạy phần mềm ở thang mili giây.',
                  '**Loại D:** Ngay cả khi fabric đủ nhanh để không có input queueing, nếu 2 hay nhiều cổng vào cùng gửi tới cùng 1 cổng ra với tổng tốc độ $> R_{\\text{line}}$, gói vẫn phải xếp hàng ở **output buffer** và bị hủy (Drop-tail) khi bộ đệm đầy.',
                  '**Đáp án đúng: B.**',
                ],
              },
            ],
            pitfalls: [
              'Tưởng rằng tăng tốc Switching Fabric sẽ triệt tiêu mọi mất gói trong Router — thực tế Output Queueing vẫn xảy ra khi nhiều luồng hội tụ vào cùng một cổng ra.',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt rõ **Forwarding (Data Plane — cục bộ, phần cứng, ns)** vs **Routing (Control Plane — toàn mạng, phần mềm, ms)**.',
          'Nắm rõ khác biệt giữa mạng **Virtual Circuit (hướng kết nối, có trạng thái)** và **Datagram (phi hướng kết nối, IP Best-Effort)**.',
          'Thuộc 3 cơ chế Switching Fabric (**Memory < Bus < Crossbar**), hiểu **HOL Blocking** và quy tắc **Longest Prefix Matching** `[Ngoài trọng tâm KTHP]`.',
          'Đọc hiểu luật **OpenFlow (`Match + Action + Priority + Stats`)**, khái niệm **Middleboxes (RFC 3234)**, **IP Hourglass** và **End-to-End Argument** `[Ngoài trọng tâm KTHP]`.',
        ],
        flashcards: [
          {
            id: 'csc10008-c4-fc1',
            question: 'Sự khác biệt cốt lõi giữa Forwarding (Data Plane) và Routing (Control Plane) là gì?',
            answer:
              '**Forwarding (Data Plane):** chuyển gói tin từ cổng vào sang cổng ra trên **một Router cục bộ**, chạy bằng **phần cứng** ở thang **nano giây**. **Routing (Control Plane):** tính toán đường đi tối ưu **toàn mạng** (tạo bảng chuyển tiếp), chạy bằng **phần mềm** ở thang **mili giây**.',
            tag: 'Data vs Control Plane',
          },
          {
            id: 'csc10008-c4-fc2',
            question: 'Mạng Internet IP thuộc loại dịch vụ tầng Mạng nào: Virtual Circuit hay Datagram Network?',
            answer:
              'Internet IP là **Datagram Network (phi hướng kết nối — connectionless)**, cung cấp dịch vụ **Best-Effort**: không thiết lập mạch trước, Router không lưu trạng thái kết nối, mỗi gói được chuyển tiếp độc lập theo IP đích.',
            tag: 'Network Service',
          },
          {
            id: 'csc10008-c4-fc3',
            question: '[Ngoài trọng tâm KTHP] Trong 3 cơ chế Switching Fabric (Memory, Bus, Crossbar), cơ chế nào cho phép truyền nhiều gói tin song song cùng lúc?',
            answer:
              '**Crossbar (Interconnection Network):** gồm $2N$ bus nối $N$ cổng vào với $N$ cổng ra, cho phép nhiều gói tin đồng thời đi qua kết cấu chuyển mạch miễn là chúng hướng tới các **cổng ra khác nhau**.',
            tag: 'Router Architecture [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c4-fc4',
            question: '[Ngoài trọng tâm KTHP] Hiện tượng HOL Blocking (Head-of-the-Line Blocking) trong Router xảy ra ở đâu và do nguyên nhân gì?',
            answer:
              'Xảy ra tại **hàng đợi cổng vào (Input Queue)**: gói tin đứng đầu hàng đợi bị chặn vì cổng ra đích của nó đang bận, kéo theo các gói đứng sau trong cùng hàng đợi vào phải chờ dù cổng ra của chúng đang rảnh.',
            tag: 'Router Queueing [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c4-fc5',
            question: '[Ngoài trọng tâm KTHP] Quy tắc Longest Prefix Matching (LPM) xử lý thế nào khi 1 địa chỉ IP đích khớp nhiều mục trong bảng chuyển tiếp?',
            answer:
              'Router luôn chọn mục có **tiền tố khớp dài nhất (prefix length lớn nhất — mạng cụ thể nhất)**, bất kể thứ tự sắp xếp các dòng trong bảng.',
            tag: 'Forwarding / LPM [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c4-fc6',
            question: '[Ngoài trọng tâm KTHP] 4 hành động (Actions) chuẩn của một mục Flow Table trong OpenFlow (SDN) là gì?',
            answer:
              '1. **Forward** gói tin ra cổng chỉ định; 2. **Drop** (hủy gói tin); 3. **Modify** (sửa trường trong header như NAT); 4. **Encapsulate & forward to Controller** (gửi lên bộ điều khiển SDN xử lý).',
            tag: 'SDN / OpenFlow [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c4-fc7',
            question: 'Trong kiến trúc "Đồng hồ cát IP" (IP Hourglass) và nguyên lý End-to-End (RFC 1958), "eo hẹp" là gì và trí tuệ phức tạp đặt ở đâu?',
            answer:
              '"Eo hẹp" (thin waist) duy nhất là giao thức **IP** (phải cài trên mọi thiết bị Internet). Theo **End-to-End argument**, trí tuệ phức tạp (như truyền tin cậy, kiểm soát tắc nghẽn) được đặt ở **rìa mạng (end hosts)** thay vì lõi mạng.',
            tag: 'Internet Architecture',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Định dạng Gói tin IPv4 (Datagram Header) & Phân mảnh (IP Fragmentation)
      // =========================================================================
      {
        id: 'CSC10008-c4-t2',
        title: 'Định dạng Gói tin IPv4 (Datagram Header) & Bài toán Phân mảnh (IP Fragmentation)',
        summary:
          'Chi tiết toàn bộ các trường của Header IPv4 (20–60 bytes), trọng tâm 100% thi về TTL, Flags (DF/MF), Fragment Offset (đơn vị 8 bytes), IHL, Header Checksum, Padding 32-bit và phương pháp giải chính xác bài toán phân mảnh IP qua MTU.',
        keywords: [
          'ipv4 datagram',
          'ipv4 header',
          'ihl',
          'tos',
          'total length',
          'identification',
          'flags',
          'df',
          'mf',
          'more fragments',
          'fragment offset',
          'ttl',
          'time to live',
          'protocol',
          'header checksum',
          'padding',
          'mtu',
          'ip fragmentation',
          'reassembly',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Trọng tâm 100% xuất hiện trong đề thi HCMUS (`NetworkLayerEng.pdf` p.17–19)',
            content:
              'Ghi chú giảng viên nhấn mạnh: **TTL** (*"100% thi → giúp gói tin không dính vòng lặp vô tận; = 0 trước khi tới nơi ⇒ báo lỗi ICMP"*), **Flags `MF`** (*`1`: còn mảnh sau, `0`: không còn*), **Padding** (*thêm bit 0 khi Options chưa đủ bội số của 32 bit*), **ToS** (*quản lý chất lượng dịch vụ*), và bài toán **Phân mảnh IP** (`NetworkLayerEx.pdf` & `NetworkLayer.pdf`).',
          },
          {
            type: 'table',
            title: '1. Bảng tra nhanh toàn bộ các trường trong Header IPv4 (Tối thiểu 20 bytes, tối đa 60 bytes)',
            headers: ['Trường (Field)', 'Độ dài', 'Chức năng & Lưu ý bẫy trắc nghiệm'],
            rows: [
              ['`Version`', '4 bit', 'Phiên bản giao thức IP (với IPv4 mang giá trị `4` = `0100`).'],
              ['`IHL` (Header Length)', '4 bit', 'Độ dài IP Header tính theo đơn vị **4 bytes (word 32-bit)**. Không có Options: `IHL = 5` ($5 \\times 4 = 20$ bytes). Tối đa: `IHL = 15` ($15 \\times 4 = 60$ bytes).'],
              ['`ToS` (DSCP / ECN)', '8 bit', 'Phân loại dịch vụ — **quản lý chất lượng dịch vụ (QoS)** và báo hiệu tắc nghẽn sớm (ECN).'],
              ['`Total Length`', '16 bit', 'Tổng chiều dài gói IP (**Header + Data**) tính bằng **byte**. Tối đa $2^{16}-1 = 65{,}535$ bytes (thực tế thường $\\le 1500$ bytes trên Ethernet).'],
              ['`Identification (ID)`', '16 bit', 'Số định danh gói tin gốc; **tất cả các mảnh phân mảnh từ cùng 1 datagram đều có chung `ID`** để máy đích lắp ghép lại.'],
              ['`Flags` (`0 | DF | MF`)', '3 bit', 'Bit 0: dự phòng (=0). **`DF` (Don\'t Fragment):** `1` = cấm phân mảnh. **`MF` (More Fragments):** `1` = còn mảnh phía sau; `0` = mảnh cuối cùng (hoặc không phân mảnh).'],
              ['`Fragment Offset`', '13 bit', 'Vị trí bắt đầu của dữ liệu mảnh hiện tại so với dữ liệu gói gốc, tính bằng **đơn vị 8 bytes**! Do đó payload của mọi mảnh **trừ mảnh cuối** bắt buộc phải là **bội số của 8 bytes**.'],
              ['`TTL` (Time-to-Live)', '8 bit', 'Số chặng (hop) tối đa còn lại. Mỗi Router đi qua sẽ **giảm TTL đi 1**; nếu `TTL = 0` trước khi tới đích → Router **hủy gói** và gửi thông điệp báo lỗi **ICMP Time Exceeded** về nguồn (chống vòng lặp vô tận!).'],
              ['`Protocol` (Upper-layer)', '8 bit', 'Chỉ định giao thức tầng trên nhận payload tại máy đích: **`1` = ICMP**, **`6` = TCP**, **`17` = UDP**, **`89` = OSPF**.'],
              ['`Header Checksum`', '16 bit', 'Kiểm tra lỗi **CHỈ cho phần IPv4 Header** (không kiểm tra payload). Phải **tính lại tại mỗi Router** vì `TTL` bị giảm đi 1 ở mỗi chặng!'],
              ['`Source / Dest IP`', '32 bit × 2', 'Địa chỉ IPv4 nguồn (32 bit) và địa chỉ IPv4 đích (32 bit).'],
              ['`Options + Padding`', '0–40 bytes', 'Trường tùy chọn (ít dùng). Nếu có Options chưa đủ **bội số của 32 bit (4 bytes)** thì phải chèn thêm bit `0` (**Padding**) cho tròn hàng 32 bit!'],
            ],
          },
          {
            type: 'diagram',
            title: 'Quy trình Phân mảnh (Fragmentation) tại Router và Lắp ghép (Reassembly) tại Đích',
            mermaid: `flowchart LR
    Src["Máy nguồn: Datagram 4000B"] --> R1["Router: Link ra MTU 1500B"]
    R1 --> F1["Mảnh 1: Len 1500, MF=1, Off=0"]
    R1 --> F2["Mảnh 2: Len 1500, MF=1, Off=185"]
    R1 --> F3["Mảnh 3: Len 1040, MF=0, Off=370"]
    F1 --> Dst["Máy đích: Lắp ghép chỉ tại đích"]
    F2 --> Dst
    F3 --> Dst`,
          },
          {
            type: 'formula',
            title: '2. Bộ công thức chuẩn tính Phân mảnh IPv4 qua liên kết có MTU',
            formula: String.raw`\begin{aligned}
D &= L_{\text{total}} - H \qquad (\text{default } H = 20\text{ bytes}) \\
P_{\max} &= \left\lfloor \frac{\text{MTU} - H}{8} \right\rfloor \times 8 \\
k &= \left\lceil \frac{D}{P_{\max}} \right\rceil \\
\text{Offset}_i &= \frac{(i - 1) \cdot P_{\max}}{8}, \qquad i = 1, 2, \dots, k \\
D_i &= \begin{cases} P_{\max}, & 1 \le i < k \quad (\text{MF} = 1) \\ D - (k - 1)\,P_{\max}, & i = k \quad (\text{MF} = 0) \end{cases} \\
L_i &= D_i + H
\end{aligned}`,
            condition: String.raw`Mọi mảnh tạo ra đều có cùng $\text{ID}$ của gói gốc, mang riêng một IP Header $H$ bytes (mặc định $20$ bytes), và chỉ được **lắp ghép (reassembly) duy nhất tại máy đích cuối cùng**, KHÔNG lắp ghép ở các Router trung gian!`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao Fragment Offset lại dùng đơn vị 8 bytes mà không phải 1 byte?',
              content: String.raw`[Gợi ý tư duy] Trường ` + '`Total Length`' + String.raw` dài $16$ bit (tối đa $2^{16}-1 = 65{,}535$ bytes), nhưng trường ` + '`Fragment Offset`' + String.raw` trong header chỉ có $13$ bit (chỉ biểu diễn được tối đa $2^{13}-1 = 8191$). Thiếu đúng $16 - 13 = 3$ bit $\implies 2^3 = 8$! Do đó mỗi đơn vị Offset nhân với $8$ bytes giúp $13$ bit vừa đủ định vị toàn bộ gói tin $65{,}535$ bytes — và hệ quả bắt buộc là dữ liệu mỗi mảnh không cuối phải chia hết cho $8$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao chỉ máy đích mới được lắp ghép (Reassembly), còn Router thì không?',
              content:
                '[Gợi ý tư duy] Trên mạng Datagram, các mảnh của cùng một gói IP có thể đi theo **nhiều tuyến đường khác nhau** qua các Router khác nhau! Một Router trung gian không chắc nhận đủ tất cả các mảnh, hơn nữa việc giữ bộ đệm chờ lắp ghép sẽ làm lõi mạng chậm và tốn bộ nhớ khổng lồ (vi phạm nguyên lý End-to-End). Nếu mất dù chỉ 1 mảnh, toàn bộ gói IP gốc bị hủy ở đích.',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Kiểm tra bẫy kinh điển: "Gói IP dài 4000 bytes" vs "Dữ liệu 4000 bytes"',
              items: [
                String.raw`**Trường hợp 1 (Đề gốc Slide 37 ` + '`NetworkLayerEx.pdf`' + String.raw` & ` + '`NetworkLayer.pdf`' + String.raw` p.51–52):** Đề cho **IP Datagram dài $4000$ bytes**, IP Option $= 0$ (Header $H = 20$ bytes) $\implies$ Dữ liệu gốc $D = 4000 - 20 = 3980$ bytes. Với $\text{MTU} = 1500 \implies P_{\max} = 1480$. Mảnh 3 có dữ liệu $3980 - 2960 = 1020$ bytes và **Total Length $= 1020 + 20 = 1040$ bytes**.`,
                String.raw`**Trường hợp 2 (Biến thể đề cho *dữ liệu* $4000$ bytes / Datagram $4020$ bytes — & lỗi nháp tay ` + '`NetworkLayerEx.pdf`' + String.raw`):** Nếu đề cho phần dữ liệu (payload) $D = 4000$ bytes (tức Datagram dài $4020$ bytes), thì mảnh 3 có dữ liệu $4000 - 2960 = 1040$ bytes và **Total Length $= 1040 + 20 = 1060$ bytes**. *Cảnh báo:* chữ viết tay màu đỏ trong ` + '`NetworkLayerEx.pdf`' + String.raw` (` + '`4000 - 2960 = 1040`' + String.raw`) đã **quên trừ $20$ bytes IP Header** khỏi Datagram $4000$ bytes trên màn chiếu!`,
                String.raw`**Cộng tổng kích thước toàn bộ các mảnh:** Tổng ` + '`Total Length`' + String.raw` của $k$ mảnh luôn lớn hơn gói gốc đúng $(k - 1) \times H$ bytes (do sinh thêm $k - 1$ phần Header mới)! Kiểm tra nhanh cho gói gốc $4000$ bytes: $1500 + 1500 + 1040 = 4040 = 4000 + 2 \times 20$ (khớp 100%!).`,
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho chiều dài gói IP (hoặc chiều dài payload), Header $H$ (mặc định 20B) và MTU; hỏi số mảnh, Offset, MF, Total Length mảnh cuối.',
              method: 'Làm đúng 4 bước: (1) Trừ $H$ ra $D$; (2) Tính $P_{\\max} = \\lfloor(\\text{MTU}-H)/8\\rfloor \\times 8$; (3) Chia lấy phần dư tìm $k$ và $D_k$; (4) **Nhớ cộng lại $H = 20$** nếu đề hỏi *Total Length* của mảnh cuối!',
              note: 'Nếu $\\text{MTU} - H$ không chia hết cho 8 (ví dụ $\\text{MTU}=600 \\implies 600-20=580$), PHẢI làm tròn xuống bội của 8 là $576$ bytes (không dùng 580!).',
            },
            {
              signal: 'Đề cho một gói IP có trường `MF = 0` và `Fragment Offset > 0`, hỏi mảnh này là mảnh nào.',
              method: '`MF = 0` nghĩa là không còn mảnh nào sau nó; kết hợp `Offset > 0` suy ra đây là **mảnh cuối cùng** của một gói tin đã bị phân mảnh.',
              note: 'Nếu `MF = 0` và `Offset = 0`: gói tin chưa hề bị phân mảnh (hoặc là mảnh duy nhất). Nếu `MF = 1` và `Offset = 0`: mảnh đầu tiên.',
            },
            {
              signal: 'Đề hỏi trường nào trong IPv4 Header **thay đổi** khi gói tin đi qua một Router (không phân mảnh, không NAT).',
              method: 'Chắc chắn thay đổi 2 trường: **`TTL`** (giảm đi 1) và **`Header Checksum`** (phải tính lại vì TTL đổi).',
              note: 'Source IP và Destination IP **giữ nguyên** qua mọi Router thông thường (chỉ đổi địa chỉ MAC tầng 2 ở mỗi chặng, trừ khi có NAT!).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c4-ex4',
            title: 'Bài tập phân mảnh IPv4 trên lớp (Slide 37 `NetworkLayerEx.pdf` & `NetworkLayer.pdf`: Datagram 4000 bytes, MTU = 1500)',
            difficulty: 'medium',
            problem:
              'Theo ảnh màn chiếu Slide 37 trong `NetworkLayerEx.pdf` (trùng ví dụ `NetworkLayer.pdf` p.51–52): Một gói tin IPv4 Datagram có chiều dài $4000\\text{ bytes}$, với `IP Option = 0 byte` (Header dài $20\\text{ bytes}$), mang `ID = x`, `Flag = 0`, `Offset = 0`. Gói tin đi qua một liên kết có $\\text{MTU} = 1500\\text{ bytes}$.\n\n' +
              'Hỏi gói tin được chia thành bao nhiêu mảnh và bộ thông số `(Total Length, Data, MF, Fragment Offset)` của **mảnh cuối cùng** là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: '3 mảnh; mảnh cuối có `Total Length = 1040`, `Data = 1020`, `MF = 0`, `Offset = 370`.', isCorrect: true },
              { label: 'B', text: '3 mảnh; mảnh cuối có `Total Length = 1060`, `Data = 1040`, `MF = 0`, `Offset = 370`.', isCorrect: false },
              { label: 'C', text: '3 mảnh; mảnh cuối có `Total Length = 1040`, `Data = 1020`, `MF = 1`, `Offset = 2960`.', isCorrect: false },
              { label: 'D', text: '4 mảnh; mảnh cuối có `Total Length = 1020`, `Data = 1000`, `MF = 0`, `Offset = 375`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Xác định dữ liệu gốc (payload) bằng cách **trừ $20\\text{ bytes}$ IP Header**: $D = 4000 - 20 = 3980\\text{ bytes}$ (không được quên trừ Header!).',
              'Tính payload cực đại mỗi mảnh không cuối: $\\text{MTU} - H = 1500 - 20 = 1480\\text{ bytes}$. Kiểm tra $1480 \\div 8 = 185$ (chia hết cho 8!) $\\implies P_{\\max} = 1480\\text{ bytes}$.',
              'Tính số mảnh: $k = \\lceil 3980 / 1480 \\rceil = 3$ mảnh; 2 mảnh đầu chứa $2 \\times 1480 = 2960\\text{ bytes}$, mảnh cuối chứa $3980 - 2960 = 1020\\text{ bytes}$ data và `Total Length` $= 1020 + 20 = 1040\\text{ bytes}$.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng thông số chuẩn 3 mảnh IPv4 cho Datagram 4000 bytes (Slide 37 `NetworkLayerEx.pdf` & `NetworkLayer.pdf` p.51–52)',
                headers: ['Mảnh', 'ID', 'Dữ liệu (Data)', 'Total Length (Data + 20)', 'Flag MF', 'Fragment Offset (chia 8)'],
                rows: [
                  ['Mảnh 1', '`x`', '1480 bytes (byte 0–1479)', '1500 bytes', '`1` (còn mảnh)', '`0 / 8 = 0`'],
                  ['Mảnh 2', '`x`', '1480 bytes (byte 1480–2959)', '1500 bytes', '`1` (còn mảnh)', '`1480 / 8 = 185`'],
                  ['Mảnh 3 (cuối)', '`x`', '1020 bytes (byte 2960–3979)', '1040 bytes', '`0` (hết mảnh)', '`2960 / 8 = 370`'],
                ],
              },
              {
                type: 'bullets',
                title: 'Kiểm tra chéo và kết luận',
                items: [
                  String.raw`Tổng payload: $1480 + 1480 + 1020 = 3980\text{ bytes}$ (khớp đúng $4000 - 20$). Tổng Total Length: $1500 + 1500 + 1040 = 4040 = 4000 + 2 \times 20$.`,
                  String.raw`Mảnh 3 là mảnh cuối nên ` + '`MF = 0`' + String.raw`, ` + '`Offset = 2960 / 8 = 370`' + String.raw`, ` + '`Data = 1020`' + String.raw` và ` + '`Total Length = 1020 + 20 = 1040`' + String.raw` bytes.`,
                  '**Đáp án đúng: A.** (Phương án B là bẫy quên trừ 20B IP Header khỏi 4000B Datagram; C quên chia 8 cho Offset và đặt sai MF!).',
                ],
              },
              {
                type: 'callout',
                variant: 'warning',
                title: 'Cảnh báo lỗi ghi chép tay màu đỏ trong `NetworkLayerEx.pdf` (trang 1)',
                content:
                  'Trên màn chiếu Slide 37 trong `NetworkLayerEx.pdf`, đề ghi rõ **"1 gói tin IP datagram có chiều dài là 4.000 byte; MTU = 1500 byte; Với IP Option = 0 byte"**. Phần chữ viết tay mực đỏ bên dưới (`Kích thước dữ liệu gói thứ 3: 4000 - 2960 = 1040`) đã **quên trừ 20 bytes Header** ở gói gốc! Khi đi thi, hãy đọc thật kỹ đề cho **Datagram dài 4000 bytes** ($D = 3980 \\implies \\text{Data}_3 = 1020, \\text{TotalLen}_3 = 1040$) hay **dữ liệu (payload) 4000 bytes** ($D = 4000 \\implies \\text{Data}_3 = 1040, \\text{TotalLen}_3 = 1060$).',
              },
            ],
            pitfalls: [
              'Quên trừ $20$ bytes IP Header khỏi tổng chiều dài Datagram $4000$ bytes ở bước đầu (giống lỗi ghi chép tay trong `NetworkLayerEx.pdf`, dẫn tới chọn nhầm phương án B!).',
              'Quên chia 8 khi ghi trường `Fragment Offset` (ghi nhầm `2960` thay vì `370`) hoặc quên cộng lại $20$ bytes Header vào `Data = 1020` để ra `Total Length = 1040`.',
            ],
          },
          {
            id: 'csc10008-c4-ex5',
            title: 'Phân mảnh khi `MTU - Header` KHÔNG chia hết cho 8 (và đối chiếu slide Kurose–Ross)',
            difficulty: 'hard',
            problem:
              'Một gói tin IPv4 Datagram dài $2020\\text{ bytes}$ (gồm $20\\text{ bytes}$ Header IP chuẩn, không có Options) phải đi qua một liên kết có $\\text{MTU} = 600\\text{ bytes}$.\n\n' +
              'Hỏi gói tin này bị phân thành bao nhiêu mảnh, và thông số `(Total Length, MF, Fragment Offset)` của mảnh thứ 2 và mảnh cuối cùng lần lượt là gì?',
            mcqOptions: [
              { label: 'A', text: '4 mảnh; mảnh 2: `(600, MF=1, Offset=72.5)`; mảnh 4: `(280, MF=0, Offset=217.5)`.', isCorrect: false },
              { label: 'B', text: '4 mảnh; mảnh 2: `(596, MF=1, Offset=72)`; mảnh 4: `(292, MF=0, Offset=216)`.', isCorrect: true },
              { label: 'C', text: '4 mảnh; mảnh 2: `(596, MF=1, Offset=72)`; mảnh 4: `(272, MF=0, Offset=216)`.', isCorrect: false },
              { label: 'D', text: '3 mảnh; mảnh 2: `(600, MF=1, Offset=75)`; mảnh 3: `(840, MF=0, Offset=150)`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Tính dữ liệu gốc: $D = 2020 - 20 = 2000\\text{ bytes}$.',
              'Cảnh giác bẫy chia 8! $\\text{MTU} - H = 600 - 20 = 580$. Vì $580 \\div 8 = 72.5$ (không nguyên!), BẮT BUỘC làm tròn xuống bội số lớn nhất của 8: $P_{\\max} = 72 \\times 8 = 576\\text{ bytes}$!',
              'Tính số mảnh: $k = \\lceil 2000 / 576 \\rceil = \\lceil 3.472 \\rceil = 4$ mảnh.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính kích thước payload tối đa chia hết cho 8',
                formula: String.raw`P_{\max} = \left\lfloor \frac{600 - 20}{8} \right\rfloor \times 8 = \lfloor 72.5 \rfloor \times 8 = 72 \times 8 = 576\text{ bytes}`,
                condition: String.raw`Mỗi mảnh không cuối chỉ mang tối đa $576$ bytes dữ liệu (tức Total Length $= 576 + 20 = 596$ bytes $< 600$ bytes MTU!).`,
              },
              {
                type: 'table',
                title: 'Bảng phân mảnh 4 gói nhỏ cho Datagram 2020 bytes qua MTU 600 bytes',
                headers: ['Mảnh', 'Data (bytes)', 'Total Length (Data + 20)', 'MF', 'Fragment Offset'],
                rows: [
                  ['Mảnh 1', '576', '596', '`1`', '`0 / 8 = 0`'],
                  ['Mảnh 2', '576', '596', '`1`', '`576 / 8 = 72`'],
                  ['Mảnh 3', '576', '596', '`1`', '`1152 / 8 = 144`'],
                  ['Mảnh 4 (cuối)', '`2000 - 3*576 = 272`', '`272 + 20 = 292`', '`0`', '`1728 / 8 = 216`'],
                ],
              },
              {
                type: 'text',
                title: 'Đối chiếu với ví dụ Kurose–Ross (`NetworkLayer.pdf` p.51–52)',
                content:
                  'Nhắc lại ví dụ trong slide `NetworkLayer.pdf` (4000-byte datagram, $H=20$, $\\text{MTU}=1500$): $D = 3980$, $P_{\\max} = 1480$, $3$ mảnh có `(Len, MF, Offset)` là `(1500, 1, 0)`, `(1500, 1, 185)`, `(1040, 0, 370)`. Trong bài tập trên, **đáp án đúng là B** (`596, MF=1, Offset=72` và `292, MF=0, Offset=216`).',
              },
            ],
            pitfalls: [
              'Dùng thẳng $580$ bytes làm payload mảnh đầu dẫn tới Offset thập phân (`72.5`) — hoàn toàn sai vì `Fragment Offset` là số nguyên 13-bit!',
              'Chọn nhầm phương án C vì ghi kích thước dữ liệu `272` thay vì `Total Length = 292` cho mảnh 4.',
            ],
          },
          {
            id: 'csc10008-c4-ex6',
            title: 'Trắc nghiệm bẫy các trường IPv4 Header (`TTL`, `IHL`, `Checksum`, `Padding`)',
            difficulty: 'basic',
            problem:
              'Theo ghi chú giảng bài (`NetworkLayerEng.pdf` p.17–19), phát biểu nào sau đây là **SAI** về cấu trúc Header của gói tin IPv4?',
            mcqOptions: [
              { label: 'A', text: 'Trường `TTL` giảm 1 sau mỗi Router; khi `TTL` giảm về `0` trước khi tới đích, Router hủy gói và gửi thông điệp báo lỗi ICMP về nguồn để tránh vòng lặp vô tận.', isCorrect: false },
              { label: 'B', text: 'Trường `Header Checksum` trong IPv4 kiểm tra lỗi cho cả phần Header lẫn phần dữ liệu (Payload) bên trong gói tin IP.', isCorrect: true },
              { label: 'C', text: 'Nếu có trường `Options` làm chiều dài Header chưa phải bội số của 32 bit (4 bytes), phải chèn thêm các bit `0` vào trường `Padding`.', isCorrect: false },
              { label: 'D', text: 'Khi một gói IPv4 không có trường Options, trường `IHL` (Header Length) mang giá trị `5` (tương ứng $5 \\times 4 = 20$ bytes).', isCorrect: false },
            ],
            thinkingSteps: [
              'Đọc kỹ yêu cầu tìm câu **SAI**.',
              'Kiểm tra phạm vi của `Header Checksum` trong IPv4: đúng như tên gọi, nó CHỈ kiểm tra phần **IPv4 Header** (không kiểm tra Payload; việc kiểm tra Payload giao cho TCP/UDP checksum ở tầng trên!).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Kiểm chứng từng phát biểu',
                items: [
                  '**A đúng:** Chức năng cốt lõi của `TTL` (được đánh dấu *"100% thi"* trong `NetworkLayerEng.pdf` p.18).',
                  '**B SAI (Đáp án cần chọn):** `Header Checksum` của IPv4 **chỉ bao phủ phần IP Header** (20–60 bytes), KHÔNG tính trên Payload để giảm tải cho Router vì Router phải tính lại checksum này tại mỗi chặng sau khi giảm `TTL`.',
                  '**C đúng:** Ghi chú `NetworkLayerEng.pdf` p.19 nhấn mạnh Padding bổ sung để Header là bội số của 32 bit.',
                  '**D đúng:** Đơn vị của `IHL` (4 bit) là 4 bytes nên `IHL = 5` tương ứng $20$ bytes chuẩn.',
                  '**Đáp án đúng: B.**',
                ],
              },
            ],
            pitfalls: [
              'Nhầm lẫn `Header Checksum` của IPv4 (chỉ kiểm tra Header) với `TCP/UDP Checksum` (kiểm tra cả Pseudo-Header, Transport Header và Payload).',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc kích thước Header IPv4 chuẩn ($20$ bytes, `IHL = 5`) và tối đa ($60$ bytes, `IHL = 15`), cùng quy tắc `Padding` tròn bội 32 bit.',
          'Hiểu chắc vai trò `TTL` (chống vòng lặp, =0 hủy + gửi ICMP Time Exceeded) và `Header Checksum` (chỉ kiểm tra Header, tính lại tại mỗi Router).',
          'Thuộc mã `Protocol`: `1` (ICMP), `6` (TCP), `17` (UDP), `89` (OSPF) và ý nghĩa `DF`, `MF` (`1` = còn, `0` = hết).',
          'Tính thành thạo bài toán phân mảnh IP: luôn làm tròn $P_{\\max} = \\lfloor(\\text{MTU}-H)/8\\rfloor \\times 8$, chia 8 cho `Fragment Offset`, cộng lại $H$ cho `Total Length` mảnh cuối.',
        ],
        flashcards: [
          {
            id: 'csc10008-c4-fc8',
            question: 'Tại sao trường TTL (Time-to-Live) trong IPv4 Header được nhấn mạnh "100% thi" và chuyện gì xảy ra khi TTL = 0?',
            answer:
              'Mỗi Router đi qua giảm `TTL` đi `1`. Nếu `TTL = 0` trước khi tới đích, Router **hủy gói tin** và gửi bản tin báo lỗi **ICMP Time Exceeded (Type 11)** về máy nguồn — giúp ngăn gói tin quay vòng vô tận trên mạng.',
            tag: 'IPv4 Header',
          },
          {
            id: 'csc10008-c4-fc9',
            question: 'Trường `IHL` (Header Length) dài 4 bit mang giá trị từ 5 đến 15 tương ứng bao nhiêu bytes? Khi nào cần trường Padding?',
            answer:
              'Đơn vị của `IHL` là **4 bytes (32 bit)**: `IHL = 5` là **$20$ bytes** (không có Options), tối đa `IHL = 15` là **$60$ bytes**. Trường `Padding` chèn thêm bit `0` khi `Options` khiến Header chưa đủ bội số của **32 bit**.',
            tag: 'IPv4 Header',
          },
          {
            id: 'csc10008-c4-fc10',
            question: 'Tại sao IPv4 Header Checksum phải được tính toán lại tại mỗi Router trên đường đi?',
            answer:
              'Vì mỗi Router đều **giảm trường `TTL` đi 1** (làm nội dung IP Header thay đổi), nên bắt buộc phải tính lại `Header Checksum`. Lưu ý: Checksum này **chỉ kiểm tra IP Header**, không kiểm tra Payload.',
            tag: 'IPv4 Header',
          },
          {
            id: 'csc10008-c4-fc11',
            question: 'Đơn vị của trường `Fragment Offset` (13 bit) là gì? Hệ quả bắt buộc đối với dữ liệu các mảnh là gì?',
            answer:
              'Đơn vị là **8 bytes**. Do đó chiều dài phần dữ liệu (payload) của **tất cả các mảnh trừ mảnh cuối cùng** bắt buộc phải là **bội số của 8 bytes**: $P_{\\max} = \\lfloor(\\text{MTU}-H)/8\\rfloor \\times 8$.',
            tag: 'Fragmentation',
          },
          {
            id: 'csc10008-c4-fc12',
            question: 'Ý nghĩa của 2 cờ `DF` và `MF` trong IPv4 Header là gì?',
            answer:
              '**`DF` (Don\'t Fragment):** `1` = cấm Router phân mảnh (nếu gói > MTU thì hủy và gửi ICMP Fragmentation Needed). **`MF` (More Fragments):** `1` = còn mảnh phía sau; `0` = mảnh cuối cùng (hoặc gói không bị phân mảnh).',
            tag: 'Fragmentation',
          },
          {
            id: 'csc10008-c4-fc13',
            question: 'Quá trình phân mảnh (Fragmentation) và lắp ghép (Reassembly) trong IPv4 diễn ra ở đâu?',
            answer:
              '**Phân mảnh** diễn ra tại các **Router trung gian** (hoặc máy nguồn) khi gói tin lớn hơn MTU của đường ra. **Lắp ghép (Reassembly)** **CHỈ diễn ra tại máy đích cuối cùng (Destination Host)**.',
            tag: 'Fragmentation',
          },
          {
            id: 'csc10008-c4-fc14',
            question: 'Giá trị trường `Upper-layer Protocol` trong IPv4 Header của ICMP, TCP, UDP và OSPF lần lượt là bao nhiêu?',
            answer:
              '**ICMP = `1`**, **TCP = `6`**, **UDP = `17`**, **OSPF = `89`**.',
            tag: 'IPv4 Header',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: Địa chỉ IPv4, Phân lớp (Classful), CIDR, Chia Subnet & VLSM
      // =========================================================================
      {
        id: 'CSC10008-c4-t3',
        title: 'Địa chỉ IPv4, Phân lớp (Classful), CIDR, Chia Subnet & VLSM · [Ngoài trọng tâm KTHP] Gộp tuyến & LPM',
        summary:
          'Hệ thống địa chỉ IPv4 32-bit, phân lớp A/B/C/D/E, dải Private IP & đặc biệt, ký hiệu CIDR, bảng tra nhanh Subnet Mask / bước nhảy, quy trình chia Subnet đều & VLSM (Trong phạm vi KTHP, mật độ < 10 câu/đề 80 câu) giải trọn bộ bài tập `IPSubnet.pdf`, kèm Gộp tuyến bảng định tuyến (Route Aggregation / LPM) [Ngoài trọng tâm KTHP] từ `NetworkLayer.pdf`.',
        keywords: [
          'ipv4 addressing',
          'mac address',
          'classful',
          'private ip',
          'loopback',
          'cidr',
          'subnet mask',
          'subnetting',
          'vlsm',
          'network id',
          'broadcast',
          'usable host',
          'route aggregation',
          'supernetting',
          'icann',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Phạm vi KTHP 80 câu: Subnetting / CIDR / VLSM (< 10 câu) · [Ngoài trọng tâm KTHP] Lập bảng định tuyến, LPM & Gộp tuyến',
            content:
              '- **✓ Trong phạm vi KTHP (mật độ `< 10` câu / đề 80 câu):** Cấu trúc địa chỉ IPv4 32-bit, phân lớp A/B/C/D/E, dải Private IP / Loopback, tổ chức **ICANN**, ký hiệu CIDR, tính Network ID / Broadcast / số host hợp lệ ($2^h - 2$), chia **Subnet đều** và **VLSM**.\n' +
              '- **× `[Ngoài trọng tâm KTHP]` (vẫn giữ nguyên 100% theo `NetworkLayer.pdf`, KHÔNG ra trong đề thi thử 80 câu):** Phần **Lập bảng định tuyến**, **Longest Prefix Matching (LPM)** và **Gộp tuyến bảng định tuyến (Route Aggregation / Supernetting)** ở Mục 5 bên dưới.',
          },
          {
            type: 'bullets',
            title: '1. Bản chất Địa chỉ IPv4 (32 bit) vs Địa chỉ MAC (48 bit — `IPaddress.pdf`)',
            items: [
              '**Địa chỉ IPv4:** Dài **32 bit** = 4 octet (mỗi octet 8 bit, viết dạng thập phân chấm `a.b.c.d`, $0 \\dots 255$), gắn với mỗi **giao diện mạng (interface)** của host hoặc router (1 router có nhiều interface nên có nhiều IP!). Gồm 2 phần: **Network/Subnet ID** (phần mạng) và **Host ID** (phần máy trạm).',
              '**Địa chỉ MAC (`IPaddress.pdf` p.1):** Dài **6 bytes (48 bit)**, gồm **3 bytes đầu (OUI)** do tổ chức **IEEE** quy định định danh nhà sản xuất và **3 bytes cuối** do nhà sản xuất gán duy nhất cho từng card mạng (NIC).',
              '**Tổ chức cấp phát IP (`NetworkLayer.pdf` p.32):** **ICANN** (*Internet Corporation for Assigned Names and Numbers*) phân bổ khối địa chỉ IP thông qua **5 tổ chức đăng ký khu vực (RIRs)** và quản lý hệ thống DNS gốc (root zone, TLD `.com`, `.edu`, ...).',
            ],
          },
          {
            type: 'table',
            title: '2. Bảng tra nhanh Địa chỉ IPv4 Phân lớp (Classful) & Dải Địa chỉ Đặc biệt / Private (RFC 1918)',
            headers: ['Lớp / Loại', 'Bit đầu', 'Dải Octet 1 / Tiền tố', 'Subnet Mask mặc định', 'Mục đích & Ghi chú thi'],
            rows: [
              ['**Lớp A**', '`0`', '`1` – `126` (trừ `0`, `127`)', '`255.0.0.0` (`/8`)', 'Mạng cực lớn: $2^{24}-2 = 16{,}777{,}214$ host/mạng.'],
              ['**Lớp B**', '`10`', '`128` – `191`', '`255.255.0.0` (`/16`)', 'Mạng vừa & lớn: $2^{16}-2 = 65{,}534$ host/mạng.'],
              ['**Lớp C**', '`110`', '`192` – `223`', '`255.255.255.0` (`/24`)', 'Mạng nhỏ: $2^8-2 = 254$ host/mạng.'],
              ['**Lớp D**', '`1110`', '`224` – `239`', 'Không áp dụng', '**Multicast** (gửi tới nhóm thiết bị).'],
              ['**Lớp E**', '`1111`', '`240` – `255`', 'Không áp dụng', 'Dự phòng nghiên cứu (Experimental).'],
              ['**Private Lớp A**', '—', '`10.0.0.0/8` (`10.0.0.0`–`10.255.255.255`)', '`/8`', 'Chỉ dùng trong mạng nội bộ (không định tuyến trên Internet).'],
              ['**Private Lớp B**', '—', '`172.16.0.0/12` (`172.16.0.0`–`172.31.255.255`)', '`/12`', 'Cẩn thận bẫy: `172.32.x.x` và `172.15.x.x` là **Public**!'],
              ['**Private Lớp C**', '—', '`192.168.0.0/16` (`192.168.0.0`–`192.168.255.255`)', '`/16`', 'Rất phổ biến trong LAN gia đình/văn phòng.'],
              ['**Loopback**', '—', '`127.0.0.0/8` (hay dùng `127.0.0.1`)', '`/8`', 'Kiểm tra ngăn xếp TCP/IP trên chính máy cục bộ (`localhost`).'],
              ['**Đặc biệt khác**', '—', '`0.0.0.0` / `255.255.255.255` / `169.254.0.0/16`', '—', 'Default/chưa có IP; Limited Broadcast; APIPA (tự cấp khi lỗi DHCP).'],
            ],
          },
          {
            type: 'formula',
            title: '3. Các công thức vàng CIDR & Chia mạng con (Subnetting)',
            formula: String.raw`\begin{aligned}
\text{NetID} &= \text{IP} \mathbin{\&} \text{SubnetMask} \\
\text{TotalIP} &= 2^{32 - n}, \qquad \text{UsableHosts} = 2^{32 - n} - 2 \\
\text{Subnets} &= 2^{s} \quad (s = n_{\text{new}} - n_{\text{old}}\text{ borrowed bits}) \\
\text{BlockSize} &= 256 - \text{MaskOctet}_{\text{interesting}} \\
\text{HostBits needed for } H\text{ hosts:} &\quad 2^{h} - 2 \ge H \implies n = 32 - h
\end{aligned}`,
            condition: String.raw`Trừ $2$ địa chỉ không gán cho Host: (1) tất cả bit host bằng $0$ (**Network Address**) và (2) tất cả bit host bằng $1$ (**Broadcast Address**). Host đầu $= \text{NetID} + 1$; Host cuối $= \text{Broadcast} - 1$.`,
          },
          {
            type: 'table',
            title: '4. Bảng tra siêu tốc CIDR `/19` – `/30` cho phòng thi Trắc nghiệm',
            headers: ['Prefix', 'Subnet Mask', 'Octet chia & Bước nhảy', 'Tổng IP ($2^h$)', 'Số Host dùng được ($2^h-2$)'],
            rows: [
              ['`/19`', '`255.255.224.0`', 'Octet 3: bước **32**', '8,192', '8,190'],
              ['`/20`', '`255.255.240.0`', 'Octet 3: bước **16**', '4,096', '4,094'],
              ['`/21`', '`255.255.248.0`', 'Octet 3: bước **8**', '2,048', '2,046'],
              ['`/22`', '`255.255.252.0`', 'Octet 3: bước **4**', '1,024', '1,022'],
              ['`/23`', '`255.255.254.0`', 'Octet 3: bước **2**', '512', '510'],
              ['`/24`', '`255.255.255.0`', 'Octet 4: bước **256** (1 ở O3)', '256', '254'],
              ['`/25`', '`255.255.255.128`', 'Octet 4: bước **128**', '128', '126'],
              ['`/26`', '`255.255.255.192`', 'Octet 4: bước **64**', '64', '62'],
              ['`/27`', '`255.255.255.224`', 'Octet 4: bước **32**', '32', '30'],
              ['`/28`', '`255.255.255.240`', 'Octet 4: bước **16**', '16', '14'],
              ['`/29`', '`255.255.255.248`', 'Octet 4: bước **8**', '8', '6'],
              ['`/30`', '`255.255.255.252`', 'Octet 4: bước **4**', '4', '2 (kết nối Point-to-Point)'],
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ cây nhị phân chia VLSM `192.168.1.0/24` (`IPSubnet.pdf` Slide 28)',
            mermaid: `flowchart TD
    Root["192.168.1.0/24 (256 IP)"] --> S1["192.168.1.0/26 (60 PCs)"]
    Root --> S2["192.168.1.64/26 (60 PCs)"]
    Root --> B3["192.168.1.128/26 (Chia tiếp 1 bit)"]
    Root --> B4["192.168.1.192/26 (Chia tiếp 1 bit)"]
    B3 --> S3["192.168.1.128/27 (30 PCs)"]
    B3 --> S4["192.168.1.160/27 (30 PCs)"]
    B4 --> S5["192.168.1.192/27 (30 PCs)"]
    B4 --> Free["192.168.1.224/27 (Dư 32 IP)"]`,
          },
          {
            type: 'bullets',
            title: '5. [Ngoài trọng tâm KTHP] Gộp tuyến bảng định tuyến (Route Aggregation / Supernetting) & Longest Prefix Matching (`NetworkLayer.pdf` p.30–31)',
            items: [
              '**Phân cấp địa chỉ & Gộp tuyến:** ISP `Fly-By-Night-ISP` sở hữu khối `200.23.16.0/20` và cấp ra 8 khối `/23` cho `Organization 0..7` (`200.23.16.0/23`, `200.23.18.0/23`, ..., `200.23.30.0/23`). Thay vì quảng bá 8 tuyến lẻ ra Internet, ISP chỉ cần quảng bá **1 tuyến gộp duy nhất** `200.23.16.0/20` (giảm kích thước bảng định tuyến toàn cầu!).',
              '**Xử lý di chuyển tổ chức (More Specific Route):** Khi `Organization 1` (`200.23.18.0/23`) đổi sang dùng nhà mạng `ISPs-R-Us` mà vẫn giữ nguyên dải IP, `Fly-By-Night-ISP` vẫn quảng bá `200.23.16.0/20`, còn `ISPs-R-Us` quảng bá thêm tuyến cụ thể **`200.23.18.0/23`**. Nhờ quy tắc **Longest Prefix Matching** (`/23 > /20`), các Router Internet tự động định tuyến gói gửi tới `Organization 1` qua `ISPs-R-Us`!',
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc "Lớn chia trước" trong VLSM & Phép tính Magic Number trong 5 giây',
              content:
                '[Gợi ý tư duy] **1) Magic Number:** Với mọi Subnet Mask, tìm octet khác `255` và khác `0`, lấy $M = 256 - \\text{MaskOctet}$. Các địa chỉ mạng con liên tiếp luôn là **bội số của $M$**: $0, M, 2M, 3M, \\dots$! Để tìm Network ID của 1 IP bất kỳ, chỉ cần chọn bội lớn nhất của $M$ không vượt quá octet tương ứng của IP, và **đặt toàn bộ các octet đứng sau về `0`**! **2) VLSM:** Luôn sắp xếp yêu cầu số host **giảm dần** (lớn nhất cấp phát trước) để mọi block con tự động căn lề (aligned) chia hết cho kích thước block mà không bị chồng lấn!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Nhớ nhanh 9 giá trị octet hợp lệ của Subnet Mask',
              content:
                '[Gợi ý tư duy] Vì các bit `1` trong Subnet Mask phải đứng **liên tiếp từ trái sang phải**, một octet của Subnet Mask chỉ có thể nhận đúng **9 giá trị**: `0, 128, 192, 224, 240, 248, 252, 254, 255` (tương ứng cộng dồn $128, +64, +32, +16, +8, +4, +2, +1$). Thấy bất kỳ số nào khác (như `255.255.200.0`) → lập tức loại vì Subnet Mask không hợp lệ!',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Các bước tìm nhanh Network ID, Broadcast và kiểm tra 2 IP có cùng Subnet không',
              items: [
                '**Bước 1:** Xác định octet đang bị chia (interesting octet) và bước nhảy $M = 256 - \\text{mask octet}$.',
                '**Bước 2:** Tìm bội $k \\cdot M \\le \\text{IP octet} < (k+1)\\cdot M$. Khi đó Network ID mang octet đó bằng $k \\cdot M$ (các octet sau bằng `0`), và mạng kế tiếp bắt đầu ở $(k+1)\\cdot M$ (các octet sau bằng `0`).',
                '**Bước 3:** Địa chỉ **Broadcast** luôn bằng **(Network ID kế tiếp) trừ đi 1** (ví dụ mạng kế tiếp là `172.100.128.0` $\\implies$ Broadcast là `172.100.127.255`!).',
                '**Kiểm tra 2 IP có cùng mạng không:** Hai máy cùng Subnet $\\iff$ cả hai có **cùng Network ID** (tức rơi vào cùng khoảng $[kM, (k+1)M - 1]$ ở octet chia và trùng hết các octet trước đó).',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho IP dạng `a.b.c.d/n`, hỏi Network ID, Broadcast, số host hợp lệ hoặc dải host đầu–cuối.',
              method: 'Dùng **Magic Number** $M = 256 - \\text{mask octet}$ để khoanh ngay khoảng $[kM, (k+1)M - 1]$; số host hợp lệ $= 2^{32-n} - 2$.',
              note: 'Cẩn thận octet đứng sau octet bị chia: Network ID có tất cả octet sau bằng `0`, Broadcast có tất cả octet sau bằng `255`!',
            },
            {
              signal: 'Đề yêu cầu chia VLSM thành nhiều subnet có số host khác nhau (như 1000, 500, 100 host hoặc 60, 30 PCs).',
              method: 'Sắp xếp số host **từ lớn đến nhỏ** → chọn $h$ nhỏ nhất sao cho $2^h - 2 \\ge H$ → cấp địa chỉ nối tiếp nhau không chồng lấn; kiểm tra tổng $\\sum 2^{h_i} \\le 2^{32 - n_{\\text{parent}}}$.',
              note: 'Nếu tổng số IP yêu cầu $\\sum 2^{h_i}$ vượt quá kích thước mạng gốc $\\implies$ **không thể chia được**!',
            },
            {
              signal: 'Đề cho danh sách địa chỉ IP và hỏi địa chỉ nào là **Private IP** (hoặc không thể định tuyến trên Internet công cộng).',
              method: 'So nhanh với đúng 3 dải RFC 1918: `10.x.x.x`, `172.16.x.x`–`172.31.x.x`, `192.168.x.x` (và kiểm tra thêm Loopback `127.x.x.x`, APIPA `169.254.x.x`).',
              note: 'Bẫy siêu hay ra: `172.32.0.1` và `192.169.1.1` đều là **Public IP**, KHÔNG phải Private!',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c4-ex7',
            title: 'Bài tập Subnetting `IPSubnet.pdf` Slide 30–32: Phân tích địa chỉ `172.100.112.4/19`',
            difficulty: 'medium',
            problem:
              'Theo bài tập `IPSubnet.pdf` (Slide 30): Cho địa chỉ IPv4 `172.100.112.4/19`. Hãy xác định: (1) Địa chỉ đường mạng (Network Address), (2) Số địa chỉ IP hợp lệ gán được cho host, (3) Dải IP host hợp lệ, và (4) Địa chỉ Broadcast của mạng đó.',
            mcqOptions: [
              { label: 'A', text: 'NetID: `172.100.96.4/19`; 8,190 hosts (`172.100.96.5`–`172.100.127.254`); Broadcast: `172.100.127.255`.', isCorrect: false },
              { label: 'B', text: 'NetID: `172.100.96.0/19`; 8,190 hosts (`172.100.96.1`–`172.100.127.254`); Broadcast: `172.100.127.255`.', isCorrect: true },
              { label: 'C', text: 'NetID: `172.100.112.0/19`; 8,192 hosts (`172.100.112.1`–`172.100.143.254`); Broadcast: `172.100.143.255`.', isCorrect: false },
              { label: 'D', text: 'NetID: `172.100.96.0/19`; 4,094 hosts (`172.100.96.1`–`172.100.111.254`); Broadcast: `172.100.111.255`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Xác định Subnet Mask của `/19`: 16 bit đầu là `255.255`, thêm 3 bit ở octet 3 (`11100000` = `224`), octet 4 là `0` $\\implies$ `255.255.224.0`.',
              'Tính Magic Number ở octet 3: $M = 256 - 224 = 32$. Các bội của $32$: `0, 32, 64, 96, 128, ...`.',
              'Vì $96 \\le 112 < 128$, octet 3 của Network ID là `96`, octet 4 (AND với `0`) bắt buộc là **`0`**!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Lời giải từng ý theo phép AND nhị phân',
                items: [
                  '**1. Tìm Network Address (`IP & Subnet Mask`):** Octet 3 của IP là $112 = (0111\\,0000)_2$, Mask octet 3 là $224 = (1110\\,0000)_2$. Phép AND cho $(0110\\,0000)_2 = 96$. Octet 4: $4 \\mathbin{\\&} 0 = 0$. Do đó **Network Address = `172.100.96.0/19`**.',
                  String.raw`**2. Số IP host hợp lệ:** Số bit phần Host là $h = 32 - 19 = 13$ bit $\implies 2^{13} - 2 = 8192 - 2 = \mathbf{8{,}190}$ địa chỉ hợp lệ.`,
                  '**3. Địa chỉ Broadcast:** Mạng `/19` kế tiếp bắt đầu tại `172.100.128.0` (do $96 + 32 = 128$) $\\implies$ **Broadcast = `172.100.127.255`** (đặt toàn bộ 13 bit host bằng `1`).',
                  '**4. Dải IP host hợp lệ:** Từ **`172.100.96.1`** đến **`172.100.127.254`**.',
                  '**Đáp án đúng: B.**',
                ],
              },
              {
                type: 'callout',
                variant: 'warning',
                title: 'Cảnh báo lỗi đánh máy trên Slide 31 (`IPSubnet.pdf` trang 13)',
                content:
                  'Slide 31 của `IPSubnet.pdf` in nhầm kết quả phép AND là `172.100.96.4` do quên thực hiện `4 AND 0 = 0` ở octet thứ 4! Địa chỉ đường mạng đúng về mặt toán học bắt buộc mọi bit phần Host phải bằng `0`, tức **`172.100.96.0/19`** (nên phương án A là bẫy cực nguy hiểm!).',
              },
            ],
            pitfalls: [
              'Quên đưa các octet sau octet bị chia về `0` khi tính Network ID (rơi vào bẫy `172.100.96.4` giống lỗi in trên slide!).',
              'Nhầm bước nhảy của `/19` thành $16$ (đó là của `/20`) thay vì $32$ ($256 - 224 = 32$).',
            ],
          },
          {
            id: 'csc10008-c4-ex8',
            title: 'Bài tập VLSM `IPSubnet.pdf` Slide 27–29: Chia `192.168.1.0/24` thành 2 subnet 60 PCs & 3 subnet 30 PCs',
            difficulty: 'medium',
            problem:
              'Theo Ví dụ 2 trong `IPSubnet.pdf` (Slide 27): Công ty B được cấp địa chỉ đường mạng `192.168.1.0/24`. Công ty muốn chia thành **5 subnet** gồm **2 subnet có 60 PCs** và **3 subnet có 30 PCs** theo kỹ thuật VLSM (cấp phát tối ưu từ lớn đến nhỏ, tiết kiệm tối đa IP dư).\n\n' +
              'Địa chỉ mạng con và Subnet Mask tối ưu của **subnet 30 PCs thứ ba (subnet thứ 5)** và khối IP còn dư là gì?',
            mcqOptions: [
              { label: 'A', text: 'Subnet thứ 5: `192.168.1.172/26` (`255.255.255.192`); không còn dư IP.', isCorrect: false },
              { label: 'B', text: 'Subnet thứ 5: `192.168.1.192/27` (`255.255.255.224`); còn dư khối `192.168.1.224/27` (32 IP).', isCorrect: true },
              { label: 'C', text: 'Subnet thứ 5: `192.168.1.160/27` (`255.255.255.224`); còn dư khối `192.168.1.192/26` (64 IP).', isCorrect: false },
              { label: 'D', text: 'Không thể chia được vì $2 \\times 60 + 3 \\times 30 = 210$ vượt quá kích thước mạng `/24`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Sắp xếp yêu cầu giảm dần: `60, 60, 30, 30, 30`.',
              'Với 60 PCs: cần $2^h - 2 \\ge 60 \\implies h = 6$ ($2^6 - 2 = 62 \\ge 60$) $\\implies$ prefix `/26`, block size = $64$, Mask `255.255.255.192`.',
              'Với 30 PCs: cần $2^h - 2 \\ge 30 \\implies h = 5$ ($2^5 - 2 = 30 \\ge 30$) $\\implies$ prefix `/27`, block size = $32$, Mask `255.255.255.224`.',
              'Kiểm tra tổng IP sử dụng: $2 \\times 64 + 3 \\times 32 = 128 + 96 = 224 \\le 256$ $\\implies$ chia tốt, dư đúng $256 - 224 = 32$ IP (một block `/27`)!',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng phân bổ VLSM tối ưu cho `192.168.1.0/24` (5 subnet + phần dư)',
                headers: ['Subnet', 'Yêu cầu', 'Network ID / Prefix', 'Subnet Mask', 'Dải Host hợp lệ', 'Broadcast'],
                rows: [
                  ['Subnet 1', '60 PCs', '`192.168.1.0/26`', '`255.255.255.192`', '`192.168.1.1` – `192.168.1.62`', '`192.168.1.63`'],
                  ['Subnet 2', '60 PCs', '`192.168.1.64/26`', '`255.255.255.192`', '`192.168.1.65` – `192.168.1.126`', '`192.168.1.127`'],
                  ['Subnet 3', '30 PCs', '`192.168.1.128/27`', '`255.255.255.224`', '`192.168.1.129` – `192.168.1.158`', '`192.168.1.159`'],
                  ['Subnet 4', '30 PCs', '`192.168.1.160/27`', '`255.255.255.224`', '`192.168.1.161` – `192.168.1.190`', '`192.168.1.191`'],
                  ['Subnet 5', '30 PCs', '`192.168.1.192/27`', '`255.255.255.224`', '`192.168.1.193` – `192.168.1.222`', '`192.168.1.223`'],
                  ['Còn dư', 'Dự phòng', '`192.168.1.224/27`', '`255.255.255.224`', '32 địa chỉ (30 host)', '`192.168.1.255`'],
                ],
              },
              {
                type: 'callout',
                variant: 'info',
                title: 'Lưu ý đối chiếu Slide 28–29 (`IPSubnet.pdf` trang 11–12)',
                content:
                  'Trên sơ đồ cây Slide 28, nhánh thứ tư là `192.168.1.192/26` (nếu giữ nguyên `/26` vẫn chứa đủ 30 PCs nhưng lãng phí 32 IP; nếu chia khít `/27` như bảng trên thì dư hẳn `192.168.1.224/27`). Đặc biệt, bảng trên Slide 29 có **lỗi đánh máy `192.168.1.172`** (đúng phải là `192.168.1.192` — vì `172` thậm chí không chia hết cho 64 lẫn 32!). **Đáp án đúng: B.**',
              },
            ],
            pitfalls: [
              'Mượn bit tạo mạng con nhưng chọn Network ID không chia hết cho Block Size (ví dụ `172` không phải bội của `64` hay `32`!).',
              'Nếu tính thêm 1 địa chỉ cho cổng Default Gateway của Router trong mỗi mạng có 30 PCs thì cần $30 + 1 = 31$ IP ($2^5 - 2 = 30 < 31$, khi đó phải dùng `/26`); còn theo đúng quy ước đề `IPSubnet.pdf` chỉ tính đúng số PC = 30 thì `/27` vừa khít $2^5 - 2 = 30$.',
            ],
          },
          {
            id: 'csc10008-c4-ex9',
            title: 'Bài tập VLSM nâng cao `IPSubnet.pdf` Slide 30 (Ý 4 & Ý 5 trên mạng `172.100.96.0/19`)',
            difficulty: 'hard',
            problem:
              'Tiếp theo bài tập `IPSubnet.pdf` (Slide 30, ý 4 và ý 5): Với địa chỉ đường mạng `172.100.96.0/19`:\n' +
              '- **Ý 4:** Chia thành 5 subnet: 2 subnet 1000 host, 2 subnet 500 host, 1 subnet 100 host.\n' +
              '- **Ý 5:** Chia thành 17 subnet: 4 subnet 1000 host, 6 subnet 500 host, 7 subnet 100 host.\n\n' +
              'Nếu thực hiện chia VLSM nối tiếp từ lớn đến nhỏ cho **Ý 5** (17 subnet), địa chỉ của **subnet thứ 17** (subnet 100 host cuối cùng) và số IP còn dư là bao nhiêu?',
            mcqOptions: [
              { label: 'A', text: 'Subnet 17: `172.100.127.0/25` (`255.255.255.128`); còn dư đúng `128` IP (`172.100.127.128/25`).', isCorrect: true },
              { label: 'B', text: 'Subnet 17: `172.100.127.128/25` (`255.255.255.128`); vừa hết sạch không dư IP nào.', isCorrect: false },
              { label: 'C', text: 'Subnet 17: `172.100.126.128/25` (`255.255.255.128`); còn dư `256` IP (`172.100.127.0/24`).', isCorrect: false },
              { label: 'D', text: 'Không thể chia được 17 subnet vì tổng nhu cầu vượt quá không gian của `/19`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Xác định prefix cho từng cỡ subnet:',
              '- 1000 host: $2^{10}-2 = 1022 \\ge 1000 \\implies$ `/22` (block = $1024$ IP = bước nhảy **4** ở octet 3).',
              '- 500 host: $2^9-2 = 510 \\ge 500 \\implies$ `/23` (block = $512$ IP = bước nhảy **2** ở octet 3).',
              '- 100 host: $2^7-2 = 126 \\ge 100 \\implies$ `/25` (block = $128$ IP = bước nhảy **128** ở octet 4).',
              'Kiểm tra tổng IP cho Ý 5: $4 \\times 1024 + 6 \\times 512 + 7 \\times 128 = 4096 + 3072 + 896 = 8064 \\le 8192$ (dư đúng $8192 - 8064 = 128$ IP = một `/25`!).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Lời giải Ý 4 (5 subnet từ `172.100.96.0/19`)',
                headers: ['Subnet', 'Yêu cầu', 'Network ID / Prefix', 'Subnet Mask', 'Dải Host hợp lệ', 'Broadcast'],
                rows: [
                  ['S1', '1000 host', '`172.100.96.0/22`', '`255.255.252.0`', '`172.100.96.1`–`172.100.99.254`', '`172.100.99.255`'],
                  ['S2', '1000 host', '`172.100.100.0/22`', '`255.255.252.0`', '`172.100.100.1`–`172.100.103.254`', '`172.100.103.255`'],
                  ['S3', '500 host', '`172.100.104.0/23`', '`255.255.254.0`', '`172.100.104.1`–`172.100.105.254`', '`172.100.105.255`'],
                  ['S4', '500 host', '`172.100.106.0/23`', '`255.255.254.0`', '`172.100.106.1`–`172.100.107.254`', '`172.100.107.255`'],
                  ['S5', '100 host', '`172.100.108.0/25`', '`255.255.255.128`', '`172.100.108.1`–`172.100.108.126`', '`172.100.108.127`'],
                ],
              },
              {
                type: 'table',
                title: 'Lời giải Ý 5 (17 subnet từ `172.100.96.0/19` — Tổng dùng 8,064 / 8,192 IP)',
                headers: ['Nhóm Subnet', 'Prefix / Mask', 'Các Network ID liên tiếp', 'Phạm vi tổng'],
                rows: [
                  ['S01–S04 (4 × 1000 host)', '`/22` (`255.255.252.0`, bước 4 O3)', '`96.0`, `100.0`, `104.0`, `108.0`', '`172.100.96.0` – `172.100.111.255`'],
                  ['S05–S10 (6 × 500 host)', '`/23` (`255.255.254.0`, bước 2 O3)', '`112.0`, `114.0`, `116.0`, `118.0`, `120.0`, `122.0`', '`172.100.112.0` – `172.100.123.255`'],
                  ['S11–S16 (6 × 100 host)', '`/25` (`255.255.255.128`, bước 128 O4)', '`124.0`, `124.128`, `125.0`, `125.128`, `126.0`, `126.128`', '`172.100.124.0` – `172.100.126.255`'],
                  ['**S17 (thứ 7 × 100 host)**', '`/25` (`255.255.255.128`)', '**`172.100.127.0/25`** (Host `.1`–`.126`, Bcast `.127`)', '`172.100.127.0` – `172.100.127.127`'],
                  ['Còn dư (128 IP)', '`/25` (`255.255.255.128`)', '`172.100.127.128/25`', '`172.100.127.128` – `172.100.127.255`'],
                ],
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: '**Đáp án đúng: A.**',
              },
            ],
            pitfalls: [
              'Đếm sai số bước octet 3 cho 6 subnet `/23`: $6 \\times 2 = 12$, nên $112 + 12 = 124$ (dải `/25` bắt đầu từ `172.100.124.0`, KHÔNG phải `122.0`!).',
              'Cứ 2 subnet `/25` chiếm trọn 1 đơn vị ở octet 3 (`256` IP), nên 7 subnet `/25` chiếm `3.5` đơn vị ở octet 3 (`124, 125, 126` và nửa đầu `127.0–127.127`), dư đúng nửa cuối `127.128–127.255`.',
            ],
          },
          {
            id: 'csc10008-c4-ex10',
            title: 'Chia subnet đều `172.29.0.0/16` (`IPSubnet.pdf` Slide 26) · [Ngoài trọng tâm KTHP] Liên hệ Gộp tuyến CIDR',
            difficulty: 'basic',
            problem:
              'Cho khối mạng `172.29.0.0/16` được chia thành các mạng con đều nhau bằng cách **mượn 4 bit** từ phần Host (theo Ví dụ 1 trong `IPSubnet.pdf` Slide 26). Subnet Mask mới và địa chỉ Broadcast của mạng con **thứ 4** (tính từ mạng con đầu tiên `0000` là thứ 1) là gì?',
            mcqOptions: [
              { label: 'A', text: 'Mask `255.255.240.0` (`/20`); Broadcast mạng con thứ 4 là `172.29.63.255`.', isCorrect: true },
              { label: 'B', text: 'Mask `255.255.240.0` (`/20`); Broadcast mạng con thứ 4 là `172.29.47.255`.', isCorrect: false },
              { label: 'C', text: 'Mask `255.255.248.0` (`/21`); Broadcast mạng con thứ 4 là `172.29.31.255`.', isCorrect: false },
              { label: 'D', text: 'Mask `255.255.224.0` (`/19`); Broadcast mạng con thứ 4 là `172.29.127.255`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Mượn 4 bit từ `/16` $\\implies$ prefix mới `/20`, Subnet Mask `255.255.240.0` (do `1111 0000` = `240`).',
              'Bước nhảy ở octet 3: $256 - 240 = 16$. Đánh số từ subnet thứ 1 (`0000` → `0`), thứ 2 (`0001` → `16`), thứ 3 (`0010` → `32`), **thứ 4 (`0011` → `48`)**.',
              'Mạng con thứ 5 bắt đầu ở `64` $\\implies$ Broadcast của mạng con thứ 4 là `172.29.63.255`.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng liệt kê 5 mạng con đầu tiên của `172.29.0.0/20` (đúng Slide 26 `IPSubnet.pdf`)',
                headers: ['Thứ tự', '4 bit Subnet', 'Network Address', 'Dải Host IP (4,094 hosts)', 'Broadcast', 'Subnet Mask'],
                rows: [
                  ['Thứ 1', '`0000`', '`172.29.0.0`', '`172.29.0.1` – `172.29.15.254`', '`172.29.15.255`', '`255.255.240.0`'],
                  ['Thứ 2', '`0001`', '`172.29.16.0`', '`172.29.16.1` – `172.29.31.254`', '`172.29.31.255`', '`255.255.240.0`'],
                  ['Thứ 3', '`0010`', '`172.29.32.0`', '`172.29.32.1` – `172.29.47.254`', '`172.29.47.255`', '`255.255.240.0`'],
                  ['**Thứ 4**', '`0011`', '**`172.29.48.0`**', '`172.29.48.1` – `172.29.63.254`', '**`172.29.63.255`**', '`255.255.240.0`'],
                  ['Thứ 5', '`0100`', '`172.29.64.0`', '`172.29.64.1` – `172.29.79.254`', '`172.29.79.255`', '`255.255.240.0`'],
                ],
              },
              {
                type: 'text',
                title: '[Ngoài trọng tâm KTHP] Liên hệ Route Aggregation (`NetworkLayer.pdf` p.30)',
                content: 'Ngược lại với chia subnet: gộp 8 khối `/23` liên tiếp `200.23.16.0/23` .. `200.23.30.0/23` lại giảm prefix đi $\\log_2 8 = 3$ bit thành 1 tuyến gộp duy nhất `200.23.16.0/20`. **Đáp án đúng: A.**',
              },
            ],
            pitfalls: [
              'Đếm nhầm chỉ số: mạng con thứ 4 ứng với tổ hợp nhị phân `0011` ($= 3 \\times 16 = 48$, dải `48.0`–`63.255`), dễ nhầm sang mạng thứ 3 (`32.0`–`47.255`) nếu đếm từ 1 nhưng quên `0000` là mạng đầu tiên!',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc nằm lòng 3 dải Private IP (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), Loopback (`127.0.0.0/8`) và ranh giới lớp A/B/C/D/E.',
          'Thuộc bảng CIDR `/19`–`/30` (Mask, bước nhảy Magic Number, số host $2^{32-n}-2$).',
          'Tính nhanh Network ID, Broadcast, First/Last Host và phân chia VLSM không chồng lấn theo thứ tự giảm dần.',
          'Hiểu rõ Route Aggregation (gộp tuyến) và cách Longest Prefix Matching xử lý trường hợp More Specific Route `[Ngoài trọng tâm KTHP]`.',
        ],
        flashcards: [
          {
            id: 'csc10008-c4-fc15',
            question: 'Địa chỉ MAC dài bao nhiêu bytes và được chia thành hai phần như thế nào (`IPaddress.pdf`)?',
            answer:
              'Địa chỉ MAC dài **6 bytes (48 bit)**: **3 bytes đầu** do **IEEE** quy định (mã nhà sản xuất — OUI) và **3 bytes sau** do nhà sản xuất gán cho thiết bị.',
            tag: 'Addressing',
          },
          {
            id: 'csc10008-c4-fc16',
            question: 'Kể tên chính xác 3 dải địa chỉ IPv4 Private theo RFC 1918?',
            answer:
              '1. **`10.0.0.0/8`** (`10.0.0.0` – `10.255.255.255`); 2. **`172.16.0.0/12`** (`172.16.0.0` – `172.31.255.255`); 3. **`192.168.0.0/16`** (`192.168.0.0` – `192.168.255.255`).',
            tag: 'Private IP',
          },
          {
            id: 'csc10008-c4-fc17',
            question: 'Mạng `/27` có Subnet Mask, bước nhảy và số địa chỉ host hợp lệ bằng bao nhiêu?',
            answer:
              'Mask: **`255.255.255.224`**; bước nhảy: **$32$**; tổng IP: $2^5 = 32$; số host hợp lệ: $2^5 - 2 = \\mathbf{30}$ host.',
            tag: 'CIDR Quick Table',
          },
          {
            id: 'csc10008-c4-fc18',
            question: 'Mạng `/30` thường dùng cho mục đích gì và có bao nhiêu địa chỉ host hợp lệ?',
            answer:
              'Dùng cho đường liên kết điểm–điểm (**Point-to-Point** giữa 2 Router) vì có đúng $2^{32-30} - 2 = \\mathbf{2}$ địa chỉ host hợp lệ (Mask `255.255.255.252`).',
            tag: 'CIDR Quick Table',
          },
          {
            id: 'csc10008-c4-fc19',
            question: 'Tại sao khi tính số host sử dụng được trong một subnet phải trừ đi 2 ($2^h - 2$)?',
            answer:
              'Vì 2 địa chỉ bị dành riêng không thể gán cho máy trạm: địa chỉ có **tất cả bit host = 0** (Network Address) và địa chỉ có **tất cả bit host = 1** (Broadcast Address).',
            tag: 'Subnetting',
          },
          {
            id: 'csc10008-c4-fc20',
            question: 'Nguyên tắc bắt buộc về thứ tự khi chia mạng con theo kỹ thuật VLSM là gì?',
            answer:
              'Luôn sắp xếp các subnet cần chia theo thứ tự **số lượng host giảm dần (mạng lớn nhất chia trước)** để các khối địa chỉ liên tiếp luôn căn lề hợp lệ và không chồng lấn.',
            tag: 'VLSM',
          },
          {
            id: 'csc10008-c4-fc21',
            question: '[Ngoài trọng tâm KTHP] Để gộp 8 mạng `/23` liên tiếp bắt đầu từ `200.23.16.0/23` thành 1 tuyến duy nhất (Route Aggregation), tiền tố gộp là gì?',
            answer:
              'Gộp $8 = 2^3$ mạng con làm giảm độ dài prefix đi $3$ bit ($23 - 3 = 20$) $\\implies$ **`200.23.16.0/20`**.',
            tag: 'Route Aggregation [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c4-fc22',
            question: '[Ngoài trọng tâm KTHP] Nếu một tổ chức (`200.23.18.0/23`) chuyển từ ISP A (`200.23.16.0/20`) sang ISP B nhưng vẫn giữ nguyên dải IP, Internet định tuyến đúng bằng cơ chế nào?',
            answer:
              'ISP B quảng bá tuyến cụ thể hơn **`200.23.18.0/23`**, còn ISP A vẫn quảng bá `/20`. Nhờ quy tắc **Longest Prefix Matching** (`/23 > /20`), các Router Internet luôn chọn đường qua ISP B.',
            tag: 'Route Aggregation [Ngoài KTHP]',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: DHCP, NAT, ICMP & Giao thức IPv6 (Cấu trúc, Rút gọn & Tunneling)
      // =========================================================================
      {
        id: 'CSC10008-c4-t4',
        title: 'DHCP, NAT, ICMP & Trọng tâm IPv6 (Base Header 40B, Đặc điểm, Rút gọn chuẩn RFC 5952 & Tunneling)',
        summary:
          'Cấp phát IP động DHCP (DORA, Wireshark Options), cơ chế NAT/PAT & Port Forwarding (`NetworkLayer.pdf` & `NetworkLayerEng.pdf`), bản tin báo lỗi ICMP (`ping`/`traceroute`) và trọn bộ trọng tâm IPv6 128-bit: Base Header cố định 40 bytes, so sánh IPv6 vs IPv4 (IPsec, SLAAC, bỏ Checksum/Router fragmentation/Broadcast, 3 phiên bản IPv4/IPv5/IPv6), quy tắc rút gọn & mở rộng chuẩn RFC 5952, bảng địa chỉ IPv6 đặc biệt và Tunneling.',
        keywords: [
          'dhcp',
          'dora',
          'nat',
          'pat',
          'nat translation table',
          'port forwarding',
          'icmp',
          'ping',
          'traceroute',
          'ipv6',
          'ipv6 base header',
          'ipv6 compression',
          'rfc 5952',
          'slaac',
          'ipsec',
          'ipv5',
          'rfc 1819',
          'link-local',
          'global unicast',
          'unique local',
          'multicast',
          'anycast',
          'tunneling',
          'hop limit',
          'flow label',
          'next header',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Trọng tâm cao KTHP 80 câu: IPv6 (Đặc điểm, Base Header 40B & Rút gọn chuẩn RFC 5952), DHCP DORA, NAT & ICMP',
            content:
              'Chủ đề này là **điểm ăn chắc trong đề thi 80 câu**: đặc biệt là **IPv6** (ghi chú đỏ *"Hỏi cách rút gọn địa chỉ"* trong `IPaddress.pdf`, bảng 8 trường **IPv6 Base Header cố định 40 bytes**, so sánh IPv6 vs IPv4 gồm **IPsec**, **SLAAC**, bỏ Checksum/phân mảnh tại Router/Broadcast, 3 phiên bản **IPv4 – IPv5 RFC 1819 – IPv6** theo `MMT.pdf` tr. 7, quy tắc rút gọn & mở rộng **RFC 5952** và bảng địa chỉ IPv6 đặc biệt), cùng **DHCP DORA (UDP 67/68)**, **NAT** và **ICMP**.',
          },
          {
            type: 'bullets',
            title: '1. DHCP — Dynamic Host Configuration Protocol (`NetworkLayer.pdf` p.29, p.52)',
            items: [
              '**Mục tiêu (Plug-and-Play):** Cấp phát động địa chỉ IP cho máy trạm khi gia nhập mạng mà không cần cấu hình thủ công, hỗ trợ tái sử dụng địa chỉ (*IP lease time*).',
              '**Quy trình 4 bước DORA (trên UDP port `67` Server / `68` Client):** (1) **Discover** (Client broadcast `0.0.0.0 -> 255.255.255.255` tìm server), (2) **Offer** (Server đề nghị IP), (3) **Request** (Client chọn IP đề nghị), (4) **ACK** (Server xác nhận cấp phát).',
              '**Thông tin DHCP trả về ngoài IP (`NetworkLayer.pdf` p.52 Wireshark Options):** Ngoài địa chỉ IP của client, DHCP Reply còn cấp: **Subnet Mask (Option 1)**, địa chỉ **First-hop Router / Default Gateway (Option 3)**, tên và địa chỉ **DNS Server (Option 6)**, và **Domain Name (Option 15)**.',
            ],
          },
          {
            type: 'bullets',
            title: '2. NAT — Network Address Translation (`NetworkLayer.pdf` p.33–35 & `NetworkLayerEng.pdf` p.24, 28)',
            items: [
              '**Ý tưởng cốt lõi (*70% thi — Private ↔ Public*):** Toàn bộ các thiết bị trong mạng nội bộ dùng địa chỉ **Private IP** (`10/8`, `172.16/12`, `192.168/16`), nhưng khi ra Internet đều chia sẻ **chỉ 1 (hoặc ít) địa chỉ Public IPv4** nhờ phân biệt qua **số hiệu cổng (Port 16-bit)** — còn gọi là PAT/NAPT ($n > m$: nhiều máy nội bộ dùng chung ít IP công cộng, 1 IP Public hỗ trợ hơn $60{,}000$ kết nối đồng thời!).',
              '**3 thao tác của NAT Router:** (1) **Gói đi ra (Outgoing):** thay `(Source IP nội bộ, Source Port)` thành `(NAT WAN IP, New WAN Port)`; (2) **Ghi nhớ cặp ánh xạ** vào **NAT Translation Table**; (3) **Gói đi về (Incoming):** tra bảng NAT và thay ngược `(NAT WAN IP, WAN Port)` ở trường đích thành `(LAN IP, LAN Port)`.',
              '**Port Forwarding NAT (`NetworkLayerEng.pdf` p.28):** Cấu hình ánh xạ tĩnh một cổng cố định trên WAN IP vào đúng `(LAN IP, Port)` của máy chủ bên trong mạng nội bộ (giải quyết vấn đề *NAT Traversal* khi máy ngoài Internet muốn chủ động kết nối vào server đứng sau NAT).',
              '**Ưu điểm & Tranh cãi:** Tiết kiệm IPv4, đổi ISP không cần đổi IP nội bộ, ẩn máy nội bộ tăng bảo mật; **nhưng gây tranh cãi** vì Router vốn chỉ nên xử lý tới tầng 3 lại can thiệp sửa trường **Port ở tầng 4**, vi phạm nguyên lý **End-to-End** và cản trở ứng dụng P2P/Server sau NAT.',
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ tuần tự 4 bước dịch địa chỉ qua NAT (`NetworkLayer.pdf` p.34)',
            mermaid: `sequenceDiagram
    autonumber
    participant Host as Host LAN 10.0.0.1
    participant NAT as NAT Router 138.76.29.7
    participant Web as Web Server 128.119.40.186
    Host->>NAT: Src 10.0.0.1:3345, Dst 128.119.40.186:80
    Note over NAT: Lưu bảng NAT 138.76.29.7:5001 = 10.0.0.1:3345
    NAT->>Web: Src 138.76.29.7:5001, Dst 128.119.40.186:80
    Web->>NAT: Src 128.119.40.186:80, Dst 138.76.29.7:5001
    Note over NAT: Tra bảng NAT đổi đích về 10.0.0.1:3345
    NAT->>Host: Src 128.119.40.186:80, Dst 10.0.0.1:3345`,
          },
          {
            type: 'table',
            title: '3. Giao thức ICMP — Báo lỗi & Chẩn đoán mạng (`NetworkLayerEng.pdf` p.20 & `NetworkLayer2.pdf` p.53)',
            headers: ['Type', 'Code', 'Ý nghĩa bản tin ICMP', 'Ứng dụng thực tế'],
            rows: [
              ['`0`', '`0`', 'Echo Reply (Phản hồi tiếng vang)', 'Lệnh **`ping`** (máy đích trả lời).'],
              ['`8`', '`0`', 'Echo Request (Yêu cầu tiếng vang)', 'Lệnh **`ping`** (máy nguồn gửi đi).'],
              ['`3`', '`0, 1, 2, 3`', 'Destination Unreachable (0: network, 1: host, 2: protocol, **3: port**)', 'Báo không tới được đích; **Type 3 Code 3** kết thúc lệnh **`traceroute`**!'],
              ['`11`', '`0`', '**TTL Expired** (Hết thời gian sống)', 'Router gửi về khi giảm `TTL` về `0` — cơ chế cốt lõi của **`traceroute`**!'],
              ['`12`', '`0`', 'Bad IP header', 'Báo lỗi tham số trong header gói tin IP.'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: '3 trường hợp KHÔNG gửi thông điệp báo lỗi ICMP (Bài giảng `07 - Network Layer` / `MMT.pdf` tr. 28)',
            content:
              'Để tránh bão thông điệp lỗi làm nghẽn mạng, Router và máy trạm **KHÔNG** tạo bản tin báo lỗi ICMP trong 3 trường hợp: **(1)** Lỗi xảy ra trên chính một **bản tin báo lỗi ICMP** khác; **(2)** Gói tin có địa chỉ đích là **Broadcast** hoặc **Multicast**; **(3)** Các **mảnh phân mảnh không phải mảnh đầu tiên** (`Fragment Offset > 0` — chỉ gửi báo lỗi ICMP cho mảnh đầu tiên `Offset = 0`).',
          },
          {
            type: 'bullets',
            title: '4. Giao thức IPv6 — Đặc điểm, Quy tắc Rút gọn & Mở rộng chuẩn RFC 5952 (`IPaddress.pdf`, `MMT.pdf` tr. 7 & `NetworkLayer.pdf` p.35–39)',
            items: [
              '**3 phiên bản IP (`MMT.pdf` tr. 7):** Giao thức IP gồm 3 phiên bản: **`IPv4`** (32-bit, phổ biến), **`IPv5` (`RFC 1819` — Internet Stream Protocol, giao thức thử nghiệm truyền dòng đa phương tiện không triển khai đại trà)**, và **`IPv6`** (128-bit, thế hệ kế nhiệm giải quyết cạn kiệt địa chỉ IPv4).',
              String.raw`**Cấu trúc & Độ dài (` + '`IPaddress.pdf`' + String.raw`):** Địa chỉ IPv6 dài **128 bit (16 bytes)** $= \mathbf{8}$ **nhóm** $\times\ 16\text{ bit}$ (mỗi nhóm gồm 4 chữ số hệ thập lục phân — *hexadecimal* ` + '`0–9, a–f`' + String.raw`, phân tách bằng dấu hai chấm ` + '`:`' + String.raw`), cung cấp tới $2^{128} \approx 3.4 \times 10^{38}$ địa chỉ. Chia làm 2 nửa chuẩn: **Network Prefix (64 bit đầu)** và **Interface ID (64 bit cuối)**.`,
              '**Đặc điểm cốt lõi của IPv6 so với IPv4:** (1) **Base Header cố định 40 bytes** giúp Router chuyển tiếp cực nhanh; (2) **Bỏ hoàn toàn Header Checksum** (Router không phải tính lại checksum khi giảm `Hop Limit`; việc kiểm lỗi do tầng Data Link CRC và tầng Transport đảm nhiệm); (3) **Không phân mảnh tại Router** — chỉ phân mảnh ở **máy nguồn** thông qua **Path MTU Discovery** (Router gặp gói vượt MTU sẽ hủy và gửi `ICMPv6 Packet Too Big`); (4) **Bỏ hoàn toàn địa chỉ Broadcast** — thay thế bằng **Multicast** và **Anycast**; (5) **Hỗ trợ tích hợp IPsec** (xác thực & mã hóa ở tầng Mạng) và cơ chế tự cấu hình địa chỉ không trạng thái **SLAAC** (*Stateless Address Autoconfiguration*, thiết bị tự sinh IPv6 từ tiền tố 64-bit do Router quảng bá mà không bắt buộc DHCP server).',
              String.raw`**Quy tắc Rút gọn & Mở rộng IPv6 chuẩn RFC 5952 (*trọng tâm thi từ ` + '`IPaddress.pdf`' + String.raw`*):**
- **(1) Bỏ chữ số ` + '`0`' + String.raw` đứng đầu (leading zeros)** của mỗi nhóm 4 ký tự hex, **giữ ít nhất ` + '`1`' + String.raw` chữ số ` + '`0`' + String.raw`** nếu cả nhóm là ` + '`0000`' + String.raw` $\to$ ` + '`0`' + String.raw` (**TUYỆT ĐỐI không bỏ số ` + '`0`' + String.raw` ở giữa hoặc cuối nhóm**, ví dụ ` + '`0040`' + String.raw` $\to$ ` + '`40`' + String.raw`, KHÔNG phải ` + '`4`' + String.raw`; chữ cái hex viết thường ` + '`a–f`' + String.raw`).
- **(2) Dùng ` + '`::`' + String.raw` thay cho chuỗi nhóm ` + '`0000`' + String.raw` liên tiếp dài nhất TỐI ĐA ` + '`1`' + String.raw` lần** trong toàn bộ địa chỉ: nếu có **2 chuỗi dài bằng nhau thì rút chuỗi bên trái trước** (RFC 5952 §4.2.3); theo chuẩn RFC 5952 §4.2.2, **KHÔNG thay chỉ ` + '`1`' + String.raw` nhóm ` + '`0000`' + String.raw` đơn lẻ bằng ` + '`::`' + String.raw`** (chỉ dùng ` + '`::`' + String.raw` cho chuỗi từ ` + '`2`' + String.raw` nhóm ` + '`0000`' + String.raw` liên tiếp trở lên!).
- **(3) Mở rộng ngược (Expansion):** Đếm số nhóm tường minh $k$ hai bên ` + '`::`' + String.raw`, chèn đúng $8 - k$ nhóm ` + '`0000`' + String.raw` vào vị trí ` + '`::`' + String.raw`, sau đó thêm số ` + '`0`' + String.raw` vào đầu mỗi nhóm còn lại cho đủ 4 ký tự hex.`,
              '**Chuyển đổi IPv4 → IPv6 bằng Tunneling (`NetworkLayer.pdf` p.36–38):** Khi không thể nâng cấp đồng loạt mọi Router (*no flag days*), gói **IPv6 được đóng gói làm Payload bên trong gói IPv4** (*"packet within a packet"*) đi qua đường hầm IPv4 giữa hai Router hỗ trợ song ngăn xếp (`IPv6/v4`): bên ngoài mang header IPv4 (`src: B, dest: E`), bên trong giữ nguyên toàn bộ datagram IPv6 (`src: A, dest: F`).',
            ],
          },
          {
            type: 'table',
            title: 'Bảng đầy đủ 8 trường của IPv6 Base Header cố định 40 bytes (320 bits — `NetworkLayer.pdf` p.36)',
            headers: ['Trường (Field)', 'Độ dài', 'Chức năng & Đối chiếu IPv4'],
            rows: [
              ['`Version`', '4 bit', 'Phiên bản giao thức IP: với IPv6 luôn bằng **`6`** (`0110`).'],
              ['`Traffic Class` *(Priority)*', '8 bit', 'Phân loại độ ưu tiên QoS / DSCP và ECN (tương ứng trường `ToS` trong IPv4).'],
              ['`Flow Label`', '20 bit', 'Định danh các gói tin thuộc cùng một luồng (*flow*) để Router xử lý đồng nhất.'],
              ['`Payload Length`', '16 bit', String.raw`Chiều dài phần dữ liệu phía sau Base Header (gồm Extension Headers + Payload), tính theo byte (**KHÔNG tính 40B Base Header**; tối đa $65{,}535$ bytes).`],
              ['`Next Header`', '8 bit', 'Chỉ định loại Extension Header kế tiếp hoặc giao thức tầng trên (`6` = TCP, `17` = UDP, `58` = ICMPv6), thay cho `Protocol` của IPv4.'],
              ['`Hop Limit`', '8 bit', 'Số chặng tối đa còn lại; giảm `1` tại mỗi Router, về `0` thì hủy gói (thay cho `TTL` của IPv4).'],
              ['`Source Address`', '128 bit (16 B)', 'Địa chỉ IPv6 nguồn (8 nhóm × 16 bit).'],
              ['`Destination Address`', '128 bit (16 B)', 'Địa chỉ IPv6 đích (8 nhóm × 16 bit).'],
            ],
            content: String.raw`**Tổng kích thước IPv6 Base Header:** $4 + 8 + 20 + 16 + 8 + 8 + 128 + 128 = 320\text{ bits} = \mathbf{40\text{ bytes}}$ cố định (không còn ` + '`IHL`' + String.raw`, ` + '`Header Checksum`' + String.raw`, ` + '`Identification / Flags / Fragment Offset`' + String.raw` và ` + '`Options`' + String.raw` trong Base Header!).`,
          },
          {
            type: 'table',
            title: 'Bảng địa chỉ IPv6 đặc biệt & Phân loại địa chỉ bắt buộc thuộc (`IPaddress.pdf` & RFC 4291)',
            headers: ['Tiền tố / Địa chỉ rút gọn', 'Dạng đầy đủ / Phạm vi', 'Loại địa chỉ & Vai trò (Đối chiếu IPv4)'],
            rows: [
              ['**`::1`** (`::1/128`)', '`0000:0000:0000:0000:0000:0000:0000:0001`', '**Loopback:** kiểm tra ngăn xếp mạng cục bộ (tương đương `127.0.0.1`).'],
              ['**`::`** (`::/128`)', '`0000:0000:0000:0000:0000:0000:0000:0000`', '**Unspecified:** chưa có địa chỉ IP (tương đương `0.0.0.0`; `::/0` là Default Route).'],
              ['**`fe80::/10`**', '`fe80::` – `febf:ffff:...`', '**Link-Local:** chỉ dùng trong nội bộ 1 liên kết/LAN (không đi qua Router; dùng cho NDP/SLAAC, tương tự APIPA `169.254.0.0/16`).'],
              ['**`ff00::/8`**', '`ff00::` – `ffff:ffff:...`', '**Multicast:** gửi tới nhóm thiết bị — **thay thế hoàn toàn Broadcast** của IPv4 (VD `ff02::1` là all-nodes trên link).'],
              ['**`2000::/3`**', '`2000::` – `3fff:ffff:...`', '**Global Unicast:** định tuyến công cộng toàn cầu trên Internet (tương đương Public IPv4; `2001:db8::/32` dùng cho tài liệu/ví dụ).'],
              ['**`fc00::/7`** *(hay gặp `fd00::/8`)*', '`fc00::` – `fdff:ffff:...`', '**Unique Local (ULA):** chỉ dùng trong mạng nội bộ tổ chức (tương đương Private IPv4 RFC 1918).'],
            ],
          },
          {
            type: 'table',
            title: 'So sánh toàn diện IPv4 vs IPv6 (Bảng tủ Trắc nghiệm KTHP)',
            headers: ['Tiêu chí', 'IPv4', 'IPv6'],
            rows: [
              ['Độ dài địa chỉ', '32 bit (4 bytes, thập phân chấm `.`)', '**128 bit (16 bytes)**, 8 nhóm hex phân tách `:`'],
              ['Kích thước Header', 'Thay đổi: **20–60 bytes** (có `IHL`, `Options`, `Padding`)', '**Base Header cố định 40 bytes** (Options chuyển thành Extension Headers qua `Next Header`)'],
              ['Header Checksum', 'Có (16-bit, tính lại tại mỗi Router)', '**Bỏ Header Checksum** (nhờ CRC tầng Link & Checksum tầng Transport)'],
              ['Phân mảnh (Fragmentation)', 'Phân mảnh tại **Router** và nguồn (`ID`, `Flags`, `Offset`)', '**Không phân mảnh tại Router** — chỉ phân mảnh ở **nguồn** qua **Path MTU Discovery** (`ICMPv6 Packet Too Big`)'],
              ['Broadcast', 'Có (`255.255.255.255` & subnet broadcast)', '**Bỏ địa chỉ Broadcast** (thay bằng **Multicast** & **Anycast**)'],
              ['Giới hạn vòng lặp', '`TTL` (Time-to-Live, 8 bit)', '`Hop Limit` (8 bit)'],
              ['Bảo mật & Tự cấu hình', 'IPsec là phần mở rộng thêm; cấu hình thủ công / DHCPv4', '**Hỗ trợ tích hợp IPsec**; tự cấu hình không trạng thái **SLAAC** (hoặc DHCPv6)'],
              ['Phiên bản IP (`MMT.pdf` tr. 7)', 'IPv4 (lưu ý `IPv5` là **RFC 1819 — Internet Stream Protocol** thử nghiệm)', 'IPv6 (`Version = 6`)'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Cơ chế hoạt động của `traceroute` thực chất là một "mẹo" kết hợp TTL và ICMP',
              content:
                '[Gợi ý tư duy] Máy nguồn muốn biết tên/IP của từng Router dọc đường tới đích nhưng Router không tự giới thiệu. Do đó `traceroute` cố tình gửi gói dò với **`TTL = 1`** → Router thứ 1 giảm `TTL` về `0`, buộc phải gửi **ICMP Type 11 (TTL Expired)** kèm IP của chính nó về nguồn! Tiếp theo nguồn gửi `TTL = 2` → lộ Router thứ 2... Cứ thế tăng dần cho đến khi gói chạm máy đích (với cổng UDP không tồn tại) → máy đích trả về **ICMP Type 3 Code 3 (Port Unreachable)** báo hiệu đã tới nơi!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo kiểm tra rút gọn IPv6 đúng trong 3 giây (Tránh bẫy `::` kép)',
              content:
                '[Gợi ý tư duy] Đếm nhanh 3 lỗi sai kinh điển trong đề trắc nghiệm IPv6: (1) Thấy xuất hiện **2 dấu `::`** → LOẠI NGAY! (2) Thấy bỏ mất chữ số `0` ở **cuối hoặc giữa** một nhóm (ví dụ `0040` rút thành `4` thay vì `40`) → LOẠI NGAY! (3) Bung ngược `::` thành số nhóm `0000` sao cho tổng đúng **8 nhóm** rồi so lại với địa chỉ gốc.',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Tại sao IPv6 xóa bỏ cả Header Checksum lẫn Fragmentation ở Router?',
              items: [
                '**Bỏ Checksum:** Tầng Liên kết (Ethernet CRC) và tầng Giao vận (TCP/UDP checksum) vốn đã kiểm tra lỗi; việc bỏ IP Header Checksum giúp Router không phải tính lại checksum mỗi khi giảm `Hop Limit`, tăng mạnh tốc độ chuyển tiếp.',
                '**Bỏ Fragmentation tại Router:** Phân mảnh ở lõi mạng rất tốn CPU Router. Trong IPv6, nếu gói vượt quá MTU đường ra, Router lập tức hủy gói và trả về thông điệp `ICMPv6 Packet Too Big` để **máy nguồn** tự điều chỉnh kích thước (*Path MTU Discovery*).',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho một địa chỉ IPv6 đầy đủ 8 nhóm và hỏi dạng rút gọn hợp lệ (hoặc ngược lại cho dạng rút gọn hỏi dạng đầy đủ).',
              method: 'Bước 1: bỏ mọi số `0` ở **đầu** từng nhóm (giữ ít nhất một số `0` nếu cả nhóm là `0000`). Bước 2: chọn **duy nhất 1 chuỗi nhóm `0` liên tiếp dài nhất** (theo RFC 5952, chuỗi dài $\\ge 2$ nhóm; nếu bằng nhau chọn chuỗi bên trái) thay bằng `::`.',
              note: 'Nếu đề hỏi "biểu diễn nào **KHÔNG hợp lệ**", tìm ngay đáp án có **hai dấu `::`**, có **quá 8 nhóm**, hoặc có ký tự ngoài hệ hex (`0-9, a-f`).',
            },
            {
              signal: 'Đề cho sơ đồ mạng NAT kèm bảng dịch NAT, hỏi `(Src IP, Src Port)` và `(Dst IP, Dst Port)` của gói tin trước/sau khi đi qua NAT Router.',
              method: 'Chiều đi ra (LAN → WAN): **chỉ đổi cặp Source** `(LAN IP, LAN Port) -> (WAN IP, WAN Port)`, giữ nguyên cặp Destination! Chiều đi về (WAN → LAN): **chỉ đổi cặp Destination** `(WAN IP, WAN Port) -> (LAN IP, LAN Port)`, giữ nguyên cặp Source!',
              note: 'Địa chỉ của Web Server ở ngoài Internet không bao giờ bị NAT Router sửa đổi.',
            },
            {
              signal: 'Đề hỏi giao thức ICMP hoạt động ở tầng nào và bản tin nào dùng trong `ping` / `traceroute`.',
              method: 'ICMP thuộc **Tầng Mạng (Layer 3)** (dù gói ICMP nằm bên trong payload của IP với `Protocol = 1`). `ping` = Type `8` (Request) / Type `0` (Reply); `traceroute` = Type `11` (TTL Expired) + Type `3` Code `3` (Port Unreachable).',
              note: 'Không nhầm ICMP sang tầng Transport!',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c4-ex11',
            title: 'Trắc nghiệm Quy tắc rút gọn địa chỉ IPv6 (Trọng tâm `IPaddress.pdf`)',
            difficulty: 'basic',
            problem:
              'Theo ghi chú `IPaddress.pdf` (*"Hỏi cách rút gọn địa chỉ"*): Cho địa chỉ IPv6 đầy đủ:\n' +
              '`2001:0db8:0000:0042:0000:0000:0000:0001`\n\n' +
              'Cách rút gọn **chuẩn và hợp lệ** nhất của địa chỉ IPv6 trên là phương án nào?',
            mcqOptions: [
              { label: 'A', text: '`2001:db8::42::1`', isCorrect: false },
              { label: 'B', text: '`2001:db8:0:42::1`', isCorrect: true },
              { label: 'C', text: '`2001:db8:0:42:0:0:0:1` (không dùng `::`) và `2001:db8::42:0:0:0:1` đều ngắn hơn B.', isCorrect: false },
              { label: 'D', text: '`201:db8:0:42::1`', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 — Bỏ số `0` đứng đầu ở mỗi nhóm (nhóm toàn `0` giữ lại một số `0`): `2001:db8:0:42:0:0:0:1`.',
              'Bước 2 — Có 2 cụm nhóm `0`: cụm thứ nhất chỉ gồm 1 nhóm (`0`), cụm thứ hai gồm **3 nhóm liên tiếp** (`0:0:0`).',
              'Nhớ quy tắc vàng: **chỉ được dùng `::` tối đa 1 lần** → thay cụm dài nhất (`0:0:0`) bằng `::`!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Kiểm chứng từng phương án',
                items: [
                  '**Loại A (`2001:db8::42::1`):** Vi phạm nghiêm trọng quy tắc **chỉ dùng `::` 1 lần** trong một địa chỉ IPv6! Máy nhận không thể suy ngược mỗi dấu `::` đại diện cho bao nhiêu nhóm `0`.',
                  '**Chọn B (`2001:db8:0:42::1`):** Đã bỏ tất cả số `0` đứng đầu từng nhóm (`0db8 -> db8`, `0042 -> 42`, `0001 -> 1`) và dùng duy nhất 1 dấu `::` thay cho chuỗi 3 nhóm `0000` liên tiếp dài nhất. Bung ngược: hiện có 5 nhóm tường minh (`2001`, `db8`, `0`, `42`, `1`), nên `::` bù đúng $8 - 5 = 3$ nhóm `0000` → khớp 100% địa chỉ gốc!',
                  '**Loại C:** `2001:db8:0:42:0:0:0:1` dài hơn B (chưa áp dụng `::`), còn `2001:db8::42:0:0:0:1` chỉ rút 1 nhóm thay vì chuỗi dài nhất 3 nhóm (và theo RFC 5952 cũng không dùng `::` cho 1 nhóm `0` đơn lẻ).',
                  '**Loại D (`201:...`):** Sai vì xóa nhầm chữ số `0` nằm **ở giữa** nhóm `2001`!',
                  '**Đáp án đúng: B.**',
                ],
              },
            ],
            pitfalls: [
              'Dùng hai dấu `::` cùng lúc — đây là bẫy số 1 trong đề trắc nghiệm rút gọn IPv6!',
              'Xóa nhầm số `0` ở giữa hoặc cuối nhóm (ví dụ `2001` thành `201` hay `ff00` thành `ff`).',
            ],
          },
          {
            id: 'csc10008-c4-ex11b',
            title: 'Rút gọn chuẩn RFC 5952 (2 chuỗi `0000` bằng nhau & bẫy số `0` cuối) và Mở rộng ngược IPv6',
            difficulty: 'medium',
            problem:
              'Thực hiện hai yêu cầu chuẩn **RFC 5952** sau:\n' +
              '1. Rút gọn tối chuẩn địa chỉ IPv6 đầy đủ: `2001:0db8:0000:0000:0001:0000:0000:0040`.\n' +
              '2. Mở rộng đầy đủ 8 nhóm (32 chữ số hex) cho địa chỉ Link-Local rút gọn: `fe80::202:b3ff:fe1e:8329`.\n\n' +
              'Cặp kết quả chính xác cho (1) và (2) là phương án nào?',
            mcqOptions: [
              { label: 'A', text: '(1) `2001:db8::1::40`; (2) `fe80:0000:0000:0202:b3ff:fe1e:8329` (7 nhóm).', isCorrect: false },
              { label: 'B', text: '(1) `2001:db8:0:0:1::40`; (2) `fe80:0000:0000:0000:0202:b3ff:fe1e:8329`.', isCorrect: false },
              { label: 'C', text: '(1) `2001:db8::1:0:0:40`; (2) `fe80:0000:0000:0000:0202:b3ff:fe1e:8329`.', isCorrect: true },
              { label: 'D', text: '(1) `2001:db8::1:0:0:4`; (2) `fe80:0000:0000:0000:2020:b3ff:fe1e:8329`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Ý (1): Bỏ số `0` đầu mỗi nhóm → `2001:db8:0:0:1:0:0:40` (CHÚ Ý giữ nguyên số `0` cuối của `0040` → `40`!).',
              'Ý (1): Có hai chuỗi `0:0` liên tiếp dài bằng nhau (cùng 2 nhóm). Theo **RFC 5952 §4.2.3**, phải rút **chuỗi bên trái trước** → `2001:db8::1:0:0:40`!',
              'Ý (2): Địa chỉ `fe80::202:b3ff:fe1e:8329` có `5` nhóm tường minh (`fe80`, `202`, `b3ff`, `fe1e`, `8329`) → chèn đúng $8 - 5 = 3$ nhóm `0000` vào vị trí `::`, và đệm số `0` vào **bên trái** của `202` thành `0202` (KHÔNG phải `2020`!).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Kiểm chứng từng bước theo RFC 5952',
                headers: ['Yêu cầu', 'Đầu vào', 'Bước xử lý chuẩn RFC 5952', 'Kết quả đúng'],
                rows: [
                  ['(1) Rút gọn', '`2001:0db8:0000:0000:0001:0000:0000:0040`', 'Bỏ `0` đầu → `2001:db8:0:0:1:0:0:40`; 2 chuỗi 2 nhóm `0` bằng nhau → rút chuỗi **bên trái** thành `::`', '**`2001:db8::1:0:0:40`**'],
                  ['(2) Mở rộng', '`fe80::202:b3ff:fe1e:8329`', 'Có 5 nhóm tường minh → `::` thay cho $8 - 5 = 3$ nhóm `0000`; đệm `0` bên trái `202` → `0202`', '**`fe80:0000:0000:0000:0202:b3ff:fe1e:8329`**'],
                ],
              },
              {
                type: 'bullets',
                title: 'Loại trừ các bẫy nhiễu & ghi nhớ thêm quy tắc 1 nhóm `0000`',
                items: [
                  '**Loại A:** Dùng 2 dấu `::` (bất hợp lệ) và bung thiếu chỉ còn 7 nhóm ở ý (2).',
                  '**Loại B:** Rút chuỗi `0:0` bên phải thay vì bên trái — trái quy tắc chuẩn hóa RFC 5952 §4.2.3.',
                  '**Loại D:** Lỗi chí mạng — cắt mất số `0` cuối của `0040` thành `4` và đệm `0` vào bên phải `202` thành `2020`!',
                  '**Mở rộng RFC 5952 §4.2.2:** Với địa chỉ chỉ có 1 nhóm `0000` đơn lẻ như `2001:0db8:0001:0000:0002:0003:0004:0005`, chuẩn RFC 5952 viết **`2001:db8:1:0:2:3:4:5`** (KHÔNG rút 1 nhóm đơn lẻ thành `::`).',
                  '**Đáp án đúng: C.**',
                ],
              },
            ],
            pitfalls: [
              'Nhầm lẫn đệm số `0` vào bên phải khi mở rộng (`202` thành `2020` thay vì `0202`) — số `0` bị rút gọn luôn là **leading zeros (bên trái)**!',
              'Quên quy tắc RFC 5952 khi 2 chuỗi `0000` dài bằng nhau: **chuỗi bên trái được ưu tiên rút thành `::`**.',
            ],
          },
          {
            id: 'csc10008-c4-ex12',
            title: 'Truy vết gói tin qua bảng dịch NAT (`NetworkLayer.pdf` p.34)',
            difficulty: 'medium',
            problem:
              'Xét mạng gia đình `10.0.0.0/24` kết nối Internet qua NAT Router có địa chỉ WAN là `138.76.29.7` (theo đúng sơ đồ `NetworkLayer.pdf` trang 34). Máy trạm `10.0.0.1` mở kết nối từ cổng nguồn `3345` gửi HTTP request tới Web Server `128.119.40.186` cổng `80`. NAT Router cấp cổng WAN `5001` cho phiên này.\n\n' +
              'Khi gói **phản hồi (reply)** từ Web Server đi ra khỏi NAT Router để vào mạng LAN tới máy `10.0.0.1` (bước 4), bộ địa chỉ `(Src IP:Port -> Dst IP:Port)` của gói tin là gì?',
            mcqOptions: [
              { label: 'A', text: '`Src: 128.119.40.186:80 -> Dst: 138.76.29.7:5001`', isCorrect: false },
              { label: 'B', text: '`Src: 128.119.40.186:80 -> Dst: 10.0.0.1:3345`', isCorrect: true },
              { label: 'C', text: '`Src: 138.76.29.7:5001 -> Dst: 10.0.0.1:3345`', isCorrect: false },
              { label: 'D', text: '`Src: 10.0.0.4:80 -> Dst: 10.0.0.1:3345`', isCorrect: false },
            ],
            thinkingSteps: [
              'Bước 1 (LAN → NAT): `S: 10.0.0.1:3345`, `D: 128.119.40.186:80`.',
              'Bước 2 (NAT → WAN): đổi Source thành `138.76.29.7:5001`, giữ nguyên Dest `128.119.40.186:80`, lưu bảng NAT `(138.76.29.7, 5001) <-> (10.0.0.1, 3345)`.',
              'Bước 3 (WAN → NAT): Web Server trả lời đảo ngược Src/Dst: `S: 128.119.40.186:80`, `D: 138.76.29.7:5001`.',
              'Bước 4 (NAT → LAN): NAT tra bảng đổi Dest từ `138.76.29.7:5001` về `10.0.0.1:3345`, **giữ nguyên Source `128.119.40.186:80`**!',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng truy vết đầy đủ 4 chặng của gói tin qua NAT (`NetworkLayer.pdf` p.34)',
                headers: ['Bước', 'Vị trí gói tin', 'Source (IP:Port)', 'Destination (IP:Port)'],
                rows: [
                  ['1', 'Host gửi ra NAT (LAN)', '`10.0.0.1:3345`', '`128.119.40.186:80`'],
                  ['2', 'NAT đẩy ra Internet (WAN)', '`138.76.29.7:5001`', '`128.119.40.186:80`'],
                  ['3', 'Server phản hồi về NAT (WAN)', '`128.119.40.186:80`', '`138.76.29.7:5001`'],
                  ['**4**', '**NAT chuyển vào Host (LAN)**', '**`128.119.40.186:80`**', '**`10.0.0.1:3345`**'],
                ],
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: '**Đáp án đúng: B.** (Phương án A là gói ở Bước 3 trước khi qua NAT; C và D sai vì NAT không bao giờ thay đổi địa chỉ Source của Web Server ở chiều về!).',
              },
            ],
            pitfalls: [
              'Nhầm giữa Bước 3 (phía ngoài WAN của NAT Router) và Bước 4 (phía trong LAN của NAT Router).',
              'Lầm tưởng NAT thay địa chỉ Source thành IP của chính Router ở chiều về — thực tế Host cần thấy Source là Web Server `128.119.40.186:80` để ứng dụng khớp đúng socket TCP!',
            ],
          },
          {
            id: 'csc10008-c4-ex13',
            title: 'Trắc nghiệm IPv6 Tunneling (`NetworkLayer.pdf` p.36–38) & Cơ chế ICMP trong `traceroute`',
            difficulty: 'medium',
            problem:
              'Xét hai câu nhận định sau:\n' +
              '1. Trong kỹ thuật **IPv6 Tunneling** đi qua mạng lõi IPv4 (`A[IPv6] — B[IPv6/v4] — C[IPv4] — D[IPv4] — E[IPv6/v4] — F[IPv6]`), khi gói tin đi từ router `C` sang router `D`, địa chỉ nguồn/đích ở **Header ngoài cùng (IPv4)** là `(Src: B, Dst: E)` và gói IPv6 gốc `(Src: A, Dst: F)` nằm trong phần Payload.\n' +
              '2. Trong lệnh **`traceroute`**, các Router trung gian phản hồi bản tin **ICMP Type 11 (TTL Expired)**, còn máy đích cuối cùng phản hồi **ICMP Type 3 Code 3 (Port Unreachable)**.\n\n' +
              'Đánh giá tính đúng/sai của 2 nhận định trên?',
            mcqOptions: [
              { label: 'A', text: 'Cả nhận định (1) và (2) đều **ĐÚNG**.', isCorrect: true },
              { label: 'B', text: 'Nhận định (1) **ĐÚNG**, nhận định (2) **SAI** (máy đích trả về ICMP Type 11).', isCorrect: false },
              { label: 'C', text: 'Nhận định (1) **SAI** (header IPv4 ngoài mang `Src: C, Dst: D`), nhận định (2) **ĐÚNG**.', isCorrect: false },
              { label: 'D', text: 'Cả hai nhận định đều **SAI**.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra nhận định (1) theo hình *Tunneling* (`NetworkLayer.pdf` p.38): Hai đầu đường hầm là hai Router song ngăn xếp `B` (đóng gói) và `E` (mở gói). Các Router thuần IPv4 `C` và `D` chỉ chuyển tiếp gói IPv4 có `src: B, dest: E` mà không hề biết bên trong có IPv6!',
              'Kiểm tra nhận định (2): `traceroute` tăng dần `TTL = 1, 2, 3, ...`; Router trung gian hết TTL trả về `ICMP Type 11`, khi tới đích gửi vào cổng UDP lạ không có tiến trình lắng nghe nên đích trả `ICMP Type 3 Code 3`.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Xác nhận chi tiết cả hai nhận định',
                items: [
                  '**Nhận định (1) ĐÚNG:** Đúng theo sơ đồ *Tunneling* (`NetworkLayer.pdf` p.38): Router `B` đóng gói toàn bộ IPv6 datagram (`Flow: X, Src: A, Dst: F, Data`) làm payload của gói IPv4 mới mang `Src: B, Dst: E`. Qua các chặng `B->C`, `C->D`, `D->E`, header IPv4 giữ nguyên `Src: B, Dst: E` cho tới khi `E` tách vỏ IPv4 và chuyển tiếp IPv6 gốc tới `F`.',
                  '**Nhận định (2) ĐÚNG:** Đây là cơ chế chuẩn của `traceroute` (Kurose–Ross Chapter 5): Router trung gian trả **ICMP Type 11 Code 0 (TTL Expired)**, máy đích trả **ICMP Type 3 Code 3 (Destination Port Unreachable)** (trên Windows `tracert` dùng ICMP Echo nên đích trả Type 0 Echo Reply).',
                  '**Đáp án đúng: A.**',
                ],
              },
            ],
            pitfalls: [
              'Nhầm địa chỉ IP ở mỗi chặng `C -> D` thay đổi như địa chỉ MAC — thực tế IP ngoài của đường hầm luôn cố định là hai đầu mút tunnel `(B -> E)`!',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc quy trình DHCP **DORA**, cổng **UDP 67/68** và 4 thông tin DHCP cấp (IP, Subnet Mask, Gateway, DNS).',
          'Truy vết chính xác 4 bước **NAT Translation Table** (chiều đi đổi Source, chiều về đổi Destination) và hiểu **Port Forwarding NAT**.',
          'Thuộc các mã **ICMP** trọng tâm: `0`/`8` (`ping`), `11` (TTL Expired — `traceroute`), `3/3` (Port Unreachable).',
          'Rút gọn/bung rộng địa chỉ **IPv6 128-bit** không sai lỗi `::` kép, thuộc 4 loại địa chỉ (không có Broadcast!), **Header 40 bytes** (bỏ Checksum, bỏ Router Fragmentation) và **Tunneling**.',
        ],
        flashcards: [
          {
            id: 'csc10008-c4-fc23',
            question: '4 bản tin của quy trình cấp phát IP động DHCP theo thứ tự là gì và DHCP chạy trên giao thức/cổng nào?',
            answer:
              'Theo thứ tự **DORA**: **Discover → Offer → Request → ACK**. Chạy trên **UDP**, Server dùng cổng **`67`**, Client dùng cổng **`68`**.',
            tag: 'DHCP',
          },
          {
            id: 'csc10008-c4-fc24',
            question: 'Ngoài địa chỉ IP cho máy trạm, DHCP Reply còn cung cấp những thông tin cấu hình mạng quan trọng nào?',
            answer:
              '1. **Subnet Mask** (Option 1); 2. Địa chỉ **First-hop Router / Default Gateway** (Option 3); 3. Tên và địa chỉ **DNS Server** (Option 6); 4. Thời gian thuê IP (Lease Time).',
            tag: 'DHCP',
          },
          {
            id: 'csc10008-c4-fc25',
            question: 'Tại sao 1 địa chỉ Public IPv4 duy nhất tại NAT Router có thể phục vụ hàng chục nghìn kết nối đồng thời từ mạng LAN?',
            answer:
              'Vì NAT kết hợp dịch cả trường **Port 16-bit** của tầng Giao vận (NAPT/PAT), ánh xạ `(WAN IP, WAN Port) <-> (LAN IP, LAN Port)` trong bảng NAT — cho phép hơn $60{,}000$ kết nối song song trên 1 IP công cộng.',
            tag: 'NAT',
          },
          {
            id: 'csc10008-c4-fc26',
            question: 'Vì sao NAT bị giới kiến trúc mạng chỉ trích dù được triển khai cực rộng rãi?',
            answer:
              '1. Router đáng lẽ chỉ xử lý tới tầng 3 lại sửa trường Port tầng 4; 2. Vi phạm nguyên lý **End-to-End**; 3. Gây khó khăn cho **NAT Traversal** (khi máy ngoài muốn chủ động kết nối vào server đứng sau NAT → phải dùng Port Forwarding/UPnP/Relay).',
            tag: 'NAT',
          },
          {
            id: 'csc10008-c4-fc27',
            question: 'Nêu 2 quy tắc rút gọn địa chỉ IPv6 và ràng buộc quan trọng nhất cần nhớ khi thi (`IPaddress.pdf`)?',
            answer:
              '1. Bỏ các số `0` đứng đầu mỗi nhóm 16-bit (không bỏ số `0` ở cuối/giữa). 2. Dùng `::` thay cho một chuỗi nhóm `0` liên tiếp. **Ràng buộc bắt buộc: chỉ được dùng `::` tối đa 1 lần trong 1 địa chỉ!**',
            tag: 'IPv6',
          },
          {
            id: 'csc10008-c4-fc28',
            question: '3 tính năng nào có trong Header IPv4 đã bị lược bỏ khỏi Header cố định 40 bytes của IPv6?',
            answer:
              '1. **Không có Header Checksum**; 2. **Không có Fragmentation/Reassembly tại Router**; 3. **Không có trường Options** trong header cơ bản (chuyển sang Extension Headers qua `Next Header`). Ngoài ra IPv6 **không còn địa chỉ Broadcast**.',
            tag: 'IPv6',
          },
          {
            id: 'csc10008-c4-fc29',
            question: 'Kỹ thuật IPv6 Tunneling hoạt động như thế nào để gói IPv6 đi xuyên qua mạng lõi chỉ hỗ trợ IPv4?',
            answer:
              'Router đầu hầm (hỗ trợ song ngăn xếp IPv6/v4) **đóng gói toàn bộ IPv6 datagram làm Payload của một gói IPv4** ("packet within a packet") gửi tới Router cuối hầm; các Router IPv4 trung gian chuyển tiếp như gói IPv4 bình thường rồi Router cuối hầm mở vỏ lấy lại gói IPv6 gốc.',
            tag: 'IPv6 Transition',
          },
          {
            id: 'csc10008-c4-fc29b',
            question: 'Liệt kê đủ 8 trường của IPv6 Base Header (40 bytes) và 3 phiên bản IP được nêu trong `MMT.pdf` tr. 7?',
            answer:
              '**8 trường IPv6 Base Header (40B cố định):** `Version (4b)`, `Traffic Class (8b)`, `Flow Label (20b)`, `Payload Length (16b)`, `Next Header (8b)`, `Hop Limit (8b)`, `Source Address (128b)`, `Destination Address (128b)`. **3 phiên bản IP (`MMT.pdf` tr. 7):** `IPv4`, `IPv5 (RFC 1819 — Internet Stream Protocol)` và `IPv6`.',
            tag: 'IPv6 Header',
          },
          {
            id: 'csc10008-c4-fc29c',
            question: 'Nêu quy tắc RFC 5952 khi có 2 chuỗi `0000` dài bằng nhau hoặc chỉ 1 nhóm `0000` đơn lẻ, cùng 6 tiền tố IPv6 đặc biệt?',
            answer:
              '**RFC 5952:** 2 chuỗi `0000` dài bằng nhau → rút **chuỗi bên trái** thành `::`; **KHÔNG dùng `::`** cho 1 nhóm `0000` đơn lẻ. **6 địa chỉ đặc biệt:** `::1` (Loopback), `::` (Unspecified), `fe80::/10` (Link-Local), `ff00::/8` (Multicast), `2000::/3` (Global Unicast), `fc00::/7` (Unique Local — ULA). Ngoài ra IPv6 tích hợp **IPsec** và tự cấu hình **SLAAC**.',
            tag: 'IPv6 RFC 5952',
          },
        ],
      },

      // =========================================================================
      // TOPIC 5: Thuật toán Định tuyến (LS/Dijkstra, DV/Bellman-Ford) & Giao thức RIP, OSPF, BGP
      // =========================================================================
      {
        id: 'CSC10008-c4-t5',
        title: '[Ngoài trọng tâm KTHP] Thuật toán Định tuyến (Dijkstra, Bellman-Ford), Lập bảng định tuyến & Giao thức RIP, OSPF, BGP',
        summary:
          '[Ngoài trọng tâm KTHP — giữ đầy đủ theo học liệu] Thuật toán Link-State (Dijkstra), Distance-Vector (Bellman-Ford, Count-to-Infinity & Poisoned Reverse), lập bảng định tuyến, định tuyến phân cấp AS: Intra-AS (RIP, OSPF) vs Inter-AS (BGP, eBGP/iBGP, Hot-Potato Routing) và tổng quan quản trị mạng SNMP, NETCONF/YANG (`NetworkLayer2.pdf`).',
        keywords: [
          'routing algorithm',
          'link state',
          'dijkstra',
          'distance vector',
          'bellman-ford',
          'count to infinity',
          'poisoned reverse',
          'autonomous system',
          'intra-as',
          'inter-as',
          'rip',
          'ospf',
          'bgp',
          'ebgp',
          'ibgp',
          'as-path',
          'next-hop',
          'hot potato routing',
          'snmp',
          'netconf',
          'yang',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: '[Ngoài trọng tâm KTHP] Toàn bộ Chủ đề 5 không nằm trong đề thi thử 80 câu KTHP',
            content:
              'Theo ghi chú `Ques.pdf` (*"Chương 4: Bỏ Dijkstra, Bellman-Ford"*) và phạm vi đề thi KTHP 80 câu (loại bỏ **lập bảng định tuyến, Dijkstra, Bellman-Ford, RIP/OSPF/BGP**), toàn bộ nội dung Chủ đề 5 vẫn được **giữ nguyên 100%** bám sát `NetworkLayer2.pdf` và `MMT.pdf` để phục vụ tra cứu học liệu đầy đủ. Khi ôn tập nước rút cho đề 80 câu, hãy ưu tiên **IPv4 Header, Phân mảnh, Subnet/VLSM (`< 10` câu), DHCP, NAT, ICMP và IPv6 (Chủ đề 2–4)**.',
          },
          {
            type: 'formula',
            title: '1. [Ngoài trọng tâm KTHP] Công thức cốt lõi của Link-State (Dijkstra) & Distance-Vector (Bellman-Ford)',
            formula: String.raw`\begin{aligned}
\text{Dijkstra (Link-State):} &\quad D(v) = \min\!\big(D(v),\; D(w) + c(w, v)\big), \quad \forall v \notin N' \\
\text{Bellman-Ford (Distance-Vector):} &\quad d_x(y) = \min_{v \in N(x)} \left\{\, c(x, v) + d_v(y) \,\right\}
\end{aligned}`,
            condition: String.raw`Trong Dijkstra, $N'$ là tập các nút đã xác định được đường đi ngắn nhất từ nguồn; ở mỗi bước chọn nút $w \notin N'$ có $D(w)$ nhỏ nhất thêm vào $N'$. Trong Bellman-Ford, mỗi nút $x$ chỉ cần biết chi phí tới hàng xóm trực tiếp $c(x,v)$ và vector khoảng cách $d_v(\cdot)$ mà hàng xóm gửi sang.`,
          },
          {
            type: 'table',
            title: '2. [Ngoài trọng tâm KTHP] Bảng so sánh kinh điển: Link-State (LS) vs Distance-Vector (DV)',
            headers: ['Tiêu chí', 'Link-State (LS — Dijkstra)', 'Distance-Vector (DV — Bellman-Ford)'],
            rows: [
              ['Phạm vi tri thức', '**Toàn cục (Global):** mọi nút biết toàn bộ đồ thị & trọng số nhờ *Link-State Broadcast (Flooding)*.', '**Cục bộ / Phân tán (Decentralized):** chỉ biết hàng xóm kề trực tiếp và bảng vector của hàng xóm.'],
              ['Độ phức tạp tính toán', '$O(n^2)$ cơ bản ($\\frac{n(n+1)}{2}$ phép so sánh); $O((|E|+|N|)\\log|N|)$ với heap.', 'Lặp phân tán, bất đồng bộ cho tới khi không còn thay đổi.'],
              ['Độ phức tạp bản tin', '$O(|N|\\cdot|E|)$ bản tin quảng bá toàn mạng khi có thay đổi liên kết.', 'Chỉ trao đổi với hàng xóm trực tiếp; thời gian hội tụ không cố định.'],
              ['Nhược điểm đặc trưng', 'Có thể xảy ra **Dao động tuyến (Route Oscillation)** nếu trọng số cạnh phụ thuộc lưu lượng.', '**Tin tốt truyền nhanh, tin xấu truyền chậm** → vòng lặp định tuyến & **Count-to-Infinity (Đếm tới vô cực)**!'],
              ['Khắc phục vòng lặp', 'Không bị Count-to-Infinity vì mỗi nút tự tính cây đường đi ngắn nhất từ bản đồ toàn cục.', '**Poisoned Reverse:** nếu $z$ đi tới $x$ qua $y$, $z$ báo cho $y$ rằng $D_z(x) = \\infty$ (chỉ phá vòng lặp **2 nút**, không phá triệt để vòng lặp $\\ge 3$ nút!).'],
              ['Độ bền khi 1 Router lỗi', 'Cao hơn: Router lỗi chỉ quảng bá sai chi phí các cạnh nối với chính nó; các nút tự tính bảng riêng.', 'Thấp hơn: Router lỗi có thể quảng bá sai chi phí tới **mọi nút** (ví dụ $0$ tới khắp nơi), sai lệch lan truyền toàn mạng!'],
            ],
          },
          {
            type: 'diagram',
            title: 'Định tuyến phân cấp: Intra-AS (OSPF/RIP) kết hợp Inter-AS (eBGP & iBGP)',
            mermaid: `flowchart LR
    subgraph AS1["AS1 (Intra-AS: OSPF)"]
      R1a["Router 1a"] --- R1c["Gateway 1c"]
      R1b["Router 1b"] --- R1c
    end
    subgraph AS2["AS2 (Intra-AS: OSPF)"]
      R2a["Gateway 2a"] --- R2c["Gateway 2c"]
      R2a -. "iBGP" .-> R2c
    end
    subgraph AS3["AS3 (Intra-AS: OSPF)"]
      R3a["Gateway 3a"] --- R3b["Router 3b"]
    end
    R1c == "eBGP (TCP 179)" ==> R2a
    R2c == "eBGP (TCP 179)" ==> R3a`,
          },
          {
            type: 'table',
            title: '3. [Ngoài trọng tâm KTHP] Bảng tủ 3 Giao thức Định tuyến Internet: RIP vs OSPF vs BGP',
            headers: ['Đặc điểm', 'RIP (Intra-AS)', 'OSPF (Intra-AS)', 'BGP (Inter-AS)'],
            rows: [
              ['Phạm vi', 'Nội vùng (**Intra-AS** / IGP)', 'Nội vùng (**Intra-AS** / IGP)', 'Liên vùng (**Inter-AS** / EGP — "keo dán Internet")'],
              ['Thuật toán', '**Distance-Vector** (Bellman-Ford)', '**Link-State** (Dijkstra)', '**Path-Vector** (tương tự DV nhưng kèm toàn bộ đường đi AS)'],
              ['Đóng gói tầng dưới', 'Chạy trên **UDP port `520`**', 'Chạy **trực tiếp trên IP (`Protocol = 89`)** (không dùng TCP/UDP!)', 'Chạy trên **TCP port `179`** (kết nối bán vĩnh cửu)'],
              ['Độ đo (Metric) / Tiêu chí', '**Hop count** (tối đa **15 hops**, **`16` = vô cực / unreachable**).', 'Trọng số quản trị cấu hình (băng thông/trễ), hỗ trợ nhiều đường chi phí bằng nhau.', '**Chính sách (Policy)** ưu tiên hơn hiệu năng! Thuộc tính: **`AS-PATH`**, **`NEXT-HOP`**, `Local Pref`.'],
              ['Đặc trưng nổi bật', 'Gửi bảng định tuyến mỗi **30 giây**; coi liên kết đứt sau **180 giây** không nghe tin.', 'Flooding LSA toàn AS; có xác thực bảo mật; **Hierarchical OSPF** gồm *Local Areas* + *Backbone Area 0*.', '**eBGP** (học tuyến từ AS ngoài) + **iBGP** (lan tuyến trong nội bộ AS); **Hot-Potato Routing** (đẩy gói ra cổng gateway có chi phí intra-AS nhỏ nhất).'],
            ],
          },
          {
            type: 'bullets',
            title: '4. [Ngoài trọng tâm KTHP] Quy tắc chọn tuyến BGP & Quản trị Mạng Control Plane (`NetworkLayer2.pdf` p.48–53)',
            items: [
              '**4 bước ưu tiên chọn tuyến trong BGP (khi có nhiều đường tới cùng 1 prefix):** (1) **Local Preference** cao nhất (quyết định bởi chính sách quản trị); (2) **`AS-PATH` ngắn nhất** (ít chặng AS nhất — đồng thời kiểm tra `AS-PATH` giúp **phát hiện và chặn vòng lặp** nếu thấy số hiệu AS của chính mình trong danh sách!); (3) **Closest `NEXT-HOP` router** (**Hot-Potato Routing** — đẩy gói ra khỏi AS của mình nhanh nhất qua cổng gateway có chi phí Intra-AS/OSPF nhỏ nhất, bất chấp chặng đường ngoài AS sau đó!); (4) Định danh BGP Router ID nhỏ nhất.',
              '**SNMP (`NetworkLayer2.pdf` p.48–49):** Giao thức quản trị mạng gồm 2 chế độ: **Request/Response** (`GetRequest`, `GetNextRequest`, `GetBulkRequest`, `SetRequest`, `Response`) và **Trap** (Agent chủ động báo sự kiện bất thường lên Manager). Dữ liệu thiết bị lưu trong **MIB (Management Information Base)** mô tả bởi **SMI**.',
              '**NETCONF / YANG (`NetworkLayer2.pdf` p.50–52):** Cấu hình mạng hiện đại theo mô hình **RPC mã hóa XML** truyền qua giao thức tin cậy bảo mật (**TLS**), hỗ trợ **atomic-commit** trên nhiều thiết bị (`<hello>`, `<get-config>`, `<edit-config>`, `<lock>`, `<close-session>`), dùng ngôn ngữ mô hình hóa dữ liệu **YANG**.',
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao Distance-Vector lại "Tin tốt truyền nhanh, tin xấu truyền chậm"?',
              content:
                '[Gợi ý tư duy] Khi 1 liên kết giảm chi phí (tin tốt), nút kề lập tức thấy đường mới rẻ hơn mọi đường cũ nên cập nhật và lan truyền ngay chỉ sau vài bước. Ngược lại, khi liên kết $x$–$y$ đứt hoặc tăng vọt từ $4 \\to 60$ (tin xấu), nút $y$ lại ngây thơ tưởng hàng xóm $z$ có đường tới $x$ giá $5$ — mà không biết đường giá $5$ của $z$ thực chất lại đi vòng qua chính $y$! Thế là $y$ và $z$ tung hứng cộng dồn từng bước $+1$ lên mãi tới $50$ (hoặc $\\infty$) — gọi là **Count-to-Infinity**!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hình dung Hot-Potato Routing như trò "Chuyền củ khoai nóng"',
              content:
                '[Gợi ý tư duy] Khi AS của bạn có 2 cổng gateway ra ngoài đều đi tới được đích $X$, **Hot-Potato Routing** nói rằng: *"Mặc kệ đường đi bên ngoài AS của đối tác dài hay ngắn, cứ ném gói tin (củ khoai nóng) ra khỏi AS của mình qua cổng gateway có chi phí nội bộ (OSPF) gần nhất để đỡ tốn băng thông mạng nhà mình!"* Vì thế hai mạng đôi khi chọn đường **bất đối xứng**.',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Minh họa nhanh Count-to-Infinity & tác dụng của Poisoned Reverse (Đồ thị $x, y, z$)',
              items: [
                String.raw`Cho tam giác $x, y, z$ với $c(x,y) = 4$, $c(y,z) = 1$, $c(x,z) = 50$. Trước sự cố: $D_y(x) = 4$ (qua $x$), $D_z(x) = 5$ (qua $y$).`,
                String.raw`**Khi $c(x,y)$ đột ngột tăng từ $4 \to 60$ (KHÔNG có Poisoned Reverse):** $y$ tính $D_y(x) = \min\{60, 1 + D_z(x)\} = \min\{60, 1+5\} = 6$ (qua $z$!) → báo $z$; $z$ tính lại $D_z(x) = \min\{50, 1 + 6\} = 7$ → báo $y$; $y$ tính ra $8$... Cứ thế lặp **44 vòng** tới khi $D_z(x)$ chạm $50$ (đi trực tiếp $z \to x$)!`,
                String.raw`**Khi BẬT Poisoned Reverse:** Vì $z$ đi tới $x$ qua $y$, trước sự cố $z$ đã nói dối $y$ rằng $D_z(x) = \infty$. Khi $c(x,y)$ tăng lên $60$, $y$ tính $D_y(x) = \min\{60, 1+\infty\} = 60$ → báo $z$; lập tức $z$ chọn đường trực tiếp $D_z(x) = 50$ → báo $y$ (không còn đi qua $y$ nữa nên hết nói dối!) → $y$ cập nhật $D_y(x) = 51$ (qua $z$). Hội tụ ngay sau 2–3 bước!`,
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho đồ thị có trọng số (5–6 đỉnh) và yêu cầu chạy **Dijkstra** từ đỉnh $u$, hỏi bảng $D(v), p(v)$ ở bước $k$ hoặc chi phí/next-hop tới đỉnh $z$.',
              method: 'Lập bảng có cột `Bước`, `N\'`, và mỗi đỉnh `(D, p)`. Ở mỗi bước: (1) Khoanh tròn ô có $D$ nhỏ nhất ngoài $N\'$ để kết nạp $w$; (2) Chỉ cập nhật các **hàng xóm trực tiếp của $w$** chưa thuộc $N\'$ nếu $D(w) + c(w,v) < D(v)$.',
              note: 'Để suy ra **Next-Hop** (cổng ra) trong bảng chuyển tiếp tại $u$: lần ngược `predecessor` từ đích về đến nút đứng ngay sát sau $u$!',
            },
            {
              signal: 'Đề cho đồ thị nhỏ (3–4 đỉnh) yêu cầu cập nhật bảng **Distance-Vector (Bellman-Ford)** sau $t=1, 2$ vòng trao đổi.',
              method: 'Ở mỗi vòng đồng bộ, mỗi nút $u$ tính lại $D_u(d) = \\min_{v \\in N(u)} \\{c(u,v) + D_v^{\\text{old}}(d)\\}$ dựa trên vector hàng xóm gửi từ vòng ngay trước đó.',
              note: 'Nếu bảng mới giống hệt bảng cũ của mọi nút $\\implies$ thuật toán đã **hội tụ (converged)** và ngừng gửi thông điệp.',
            },
            {
              signal: 'Câu trắc nghiệm hỏi về tầng đóng gói / cổng / thuật toán của **RIP, OSPF, BGP**.',
              method: 'Khắc cốt 3 bộ ba: **RIP** = Intra-AS + DV + **UDP 520** (max 15 hop); **OSPF** = Intra-AS + LS/Dijkstra + **IP Protocol 89**; **BGP** = Inter-AS + Path-Vector + **TCP 179** (`AS-PATH`, `NEXT-HOP`).',
              note: 'Bẫy cực phổ biến: tưởng OSPF chạy trên TCP hoặc UDP! Thực tế OSPF chạy **trực tiếp trên IP (`Protocol = 89`)**!',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c4-ex14',
            title: '[Ngoài trọng tâm KTHP] Truy vết thuật toán Dijkstra (Link-State) từng bước trên đồ thị 6 đỉnh chuẩn Kurose–Ross',
            difficulty: 'hard',
            problem:
              'Cho đồ thị mạng vô hướng gồm 6 Router `{u, v, w, x, y, z}` với trọng số các liên kết:\n' +
              '`c(u,v)=2, c(u,w)=5, c(u,x)=1, c(v,w)=3, c(v,x)=2, c(w,x)=3, c(w,y)=1, c(w,z)=5, c(x,y)=1, c(y,z)=2`.\n\n' +
              'Chạy thuật toán Link-State **Dijkstra** bắt đầu từ nguồn `u`. Chi phí đường đi ngắn nhất tới `w` và `z` cùng giao diện bước kế tiếp (*Next-Hop*) từ `u` tới `w` là gì?',
            mcqOptions: [
              { label: 'A', text: '$D(w) = 4$, $D(z) = 6$; Next-Hop từ `u` tới `w` là `(u, v)`.', isCorrect: false },
              { label: 'B', text: '$D(w) = 3$, $D(z) = 4$; Next-Hop từ `u` tới `w` là `(u, x)`.', isCorrect: true },
              { label: 'C', text: '$D(w) = 3$, $D(z) = 5$; Next-Hop từ `u` tới `w` là `(u, y)`.', isCorrect: false },
              { label: 'D', text: '$D(w) = 5$, $D(z) = 4$; Next-Hop từ `u` tới `w` là `(u, w)`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Khởi tạo $N\' = \\{u\\}$: chỉ gán khoảng cách cho hàng xóm trực tiếp của `u` (`v:2`, `w:5`, `x:1`), còn `y` và `z` bằng $\\infty$.',
              'Ở mỗi bước chọn đỉnh chưa kết nạp có $D$ nhỏ nhất, cập nhật hàng xóm bằng công thức $D(v) = \\min(D(v), D(w) + c(w,v))$.',
              'Sau khi hoàn tất, lần ngược đỉnh cha `p()` từ `w` về `u` để lấy liên kết ra đầu tiên (Next-Hop).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng truy vết đầy đủ 6 bước của thuật toán Dijkstra từ nguồn `u`',
                headers: ['Bước', String.raw`$N'$`, '`D(v), p(v)`', '`D(w), p(w)`', '`D(x), p(x)`', '`D(y), p(y)`', '`D(z), p(z)`'],
                rows: [
                  ['0 (Init)', '`u`', '`2, u`', '`5, u`', '**`1, u`** (min)', String.raw`$\infty$`, String.raw`$\infty$`],
                  ['1 (+`x`)', '`ux`', '`2, u`', '`4, x`', '—', '**`2, x`** (min)', String.raw`$\infty$`],
                  ['2 (+`y`)', '`uxy`', '**`2, u`** (min)', '`3, y`', '—', '—', '`4, y`'],
                  ['3 (+`v`)', '`uxyv`', '—', '**`3, y`** (min)', '—', '—', '`4, y`'],
                  ['4 (+`w`)', '`uxyvw`', '—', '—', '—', '—', '**`4, y`** (min)'],
                  ['5 (+`z`)', '`uxyvwz`', '—', '—', '—', '—', '—'],
                ],
              },
              {
                type: 'bullets',
                title: 'Rút ra Bảng chuyển tiếp (Forwarding Table) tại Router `u`',
                items: [
                  'Chi phí ngắn nhất từ `u`: $D(x)=1$ (`u->x`), $D(v)=2$ (`u->v`), $D(y)=2$ (`u->x->y`), **$D(w)=3$** (`u->x->y->w`), **$D(z)=4$** (`u->x->y->z`).',
                  'Lần ngược đỉnh cha của `w`: `w <- y <- x <- u` $\\implies$ liên kết đầu tiên rời `u` (Next-Hop) để tới `w` là **`(u, x)`** (lưu ý `u` thậm chí không nối trực tiếp với `y`!).',
                  '**Đáp án đúng: B.**',
                ],
              },
            ],
            pitfalls: [
              'Ở Bước 1 khi kết nạp `x` ($D(x)=1$), dễ quên kiểm tra lại $D(v) = \\min(2, 1+2) = 2$ (giữ nguyên `(2,u)`) và cập nhật $D(w)$ từ `5,u` xuống `4,x`.',
              'Nhầm đỉnh cha trực tiếp `p(w) = y` thành Next-Hop từ `u` (phương án C)! Next-Hop của `u` phải là hàng xóm trực tiếp của `u`, tức `(u, x)`.',
            ],
          },
          {
            id: 'csc10008-c4-ex15',
            title: '[Ngoài trọng tâm KTHP] Truy vết Distance-Vector (Bellman-Ford) đúng theo Slide `NetworkLayer2.pdf` p.54–55',
            difficulty: 'medium',
            problem:
              'Theo ví dụ Distance-Vector trên slide `NetworkLayer2.pdf` (trang 54–55): Cho đồ thị tam giác 3 nút `{x, y, z}` với chi phí liên kết trực tiếp $c(x,y) = 2$, $c(y,z) = 1$, $c(x,z) = 7$. Ban đầu mỗi nút chỉ biết chi phí tới chính mình và hàng xóm trực tiếp ($D_x = (0, 2, 7)$, $D_y = (2, 0, 1)$, $D_z = (7, 1, 0)$).\n\n' +
              'Sau **1 vòng trao đổi** vector khoảng cách với các hàng xóm, giá trị $D_x(z)$ và $D_z(x)$ được cập nhật thành bao nhiêu, và cần thêm bao nhiêu vòng nữa để toàn mạng hội tụ hoàn toàn?',
            mcqOptions: [
              { label: 'A', text: '$D_x(z) = 3$, $D_z(x) = 3$; cần thêm 1 vòng nữa để phát hiện không đổi (hội tụ ở vòng 2).', isCorrect: true },
              { label: 'B', text: '$D_x(z) = 7$, $D_z(x) = 3$; phải mất 4 vòng mới hội tụ.', isCorrect: false },
              { label: 'C', text: '$D_x(z) = 2$, $D_z(x) = 2$; hội tụ ngay tại vòng 0.', isCorrect: false },
              { label: 'D', text: 'Xảy ra hiện tượng Count-to-Infinity nên không bao giờ hội tụ.', isCorrect: false },
            ],
            thinkingSteps: [
              'Áp dụng phương trình Bellman-Ford tại nút `x` sau khi nhận $D_y = (2,0,1)$ và $D_z = (7,1,0)$:',
              '- $D_x(y) = \\min\\{c(x,y) + D_y(y),\\; c(x,z) + D_z(y)\\} = \\min\\{2+0,\\; 7+1\\} = 2$.',
              '- $D_x(z) = \\min\\{c(x,y) + D_y(z),\\; c(x,z) + D_z(z)\\} = \\min\\{2+1,\\; 7+0\\} = 3$.',
              'Tương tự tại `z`: $D_z(x) = \\min\\{1+2,\\; 7+0\\} = 3$. Riêng `y` không đổi (`(2,0,1)`).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng tiến hóa Distance-Vector tại 3 nút `x, y, z` (`NetworkLayer2.pdf` p.54–55)',
                headers: ['Thời điểm', 'Vector `D_x(x, y, z)`', 'Vector `D_y(x, y, z)`', 'Vector `D_z(x, y, z)`', 'Trạng thái'],
                rows: [
                  ['$t = 0$ (Khởi tạo)', '`(0, 2, 7)`', '`(2, 0, 1)`', '`(7, 1, 0)`', 'Cả 3 gửi DV cho hàng xóm'],
                  ['$t = 1$ (Vòng 1)', '**`(0, 2, 3)`**', '`(2, 0, 1)`', '**`(3, 1, 0)`**', '`x` và `z` có thay đổi → gửi tiếp DV mới'],
                  ['$t = 2$ (Vòng 2)', '`(0, 2, 3)`', '`(2, 0, 1)`', '`(3, 1, 0)`', 'Không nút nào thay đổi → **Hội tụ hoàn toàn!**'],
                ],
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: '**Đáp án đúng: A.** (Vì không có sự cố tăng trọng số cạnh nên không có Count-to-Infinity; sau vòng 1 các giá trị đã đạt tối ưu `(0,2,3)`, `(2,0,1)`, `(3,1,0)`, và sau vòng trao đổi thứ 2 mọi nút xác nhận không đổi nên dừng gửi).',
              },
            ],
            pitfalls: [
              'Quên rằng sau vòng 1 dù giá trị đã đạt đúng `3`, nút `x` và `z` vừa thay đổi bảng nên theo thuật toán DV chúng vẫn phải gửi bản cập nhật sang hàng xóm ở bước tiếp theo trước khi mạng thực sự yên lặng.',
            ],
          },
          {
            id: 'csc10008-c4-ex16',
            title: '[Ngoài trọng tâm KTHP] Trắc nghiệm phân biệt RIP, OSPF, BGP (`eBGP`/`iBGP`, `AS-PATH`, `Hot-Potato`)',
            difficulty: 'medium',
            problem:
              'Phát biểu nào sau đây là **CHÍNH XÁC** về các giao thức định tuyến Internet RIP, OSPF và BGP?',
            mcqOptions: [
              { label: 'A', text: '**OSPF** sử dụng thuật toán Distance-Vector và gửi thông điệp định tuyến qua giao thức **TCP cổng 89**.', isCorrect: false },
              { label: 'B', text: '**RIP** sử dụng thuật toán Link-State với độ đo là băng thông và chạy trên **UDP cổng 520**.', isCorrect: false },
              { label: 'C', text: '**BGP** chạy trên **TCP cổng 179**, dùng **eBGP** để học tuyến từ AS lân cận, **iBGP** để lan truyền tuyến trong nội bộ AS và dùng thuộc tính **`AS-PATH`** để phát hiện vòng lặp.', isCorrect: true },
              { label: 'D', text: 'Trong **Hot-Potato Routing**, Router chọn cổng gateway ra ngoài sao cho tổng số chặng AS bên ngoài (`AS-PATH`) lớn nhất.', isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra từng câu với bảng tủ RIP / OSPF / BGP:',
              '- A sai kép: OSPF là **Link-State** và chạy **trực tiếp trên IP (`Protocol = 89`)**, không dùng TCP!',
              '- B sai: RIP là **Distance-Vector** với độ đo **Hop count** (max 15, 16 = infinity).',
              '- D sai: Hot-Potato chọn cổng gateway có **chi phí Intra-AS (nội vùng) nhỏ nhất** để tống gói tin ra khỏi AS nhanh nhất.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Xác minh chi tiết từng phương án',
                items: [
                  '**Loại A:** OSPF chạy thuật toán **Link-State (Dijkstra)** và đóng gói **trực tiếp trong IP Datagram (`Protocol = 89`)**, không qua TCP hay UDP.',
                  '**Loại B:** RIP chạy thuật toán **Distance-Vector**, metric là **số bước nhảy (hop count)** tối đa $15$ ($16 = \\infty$).',
                  '**Chọn C (Đúng):** Mô tả chính xác hoàn toàn giao thức Inter-AS **BGP**: sử dụng **TCP port 179**, phân vai rõ giữa **eBGP** (biên giữa 2 AS khác nhau) và **iBGP** (trong nội bộ 1 AS), cùng thuộc tính **`AS-PATH`** ngăn vòng lặp liên AS.',
                  '**Loại D:** Hot-Potato Routing luôn ưu tiên chọn cổng gateway có **chi phí đường đi nội bộ (Intra-AS)** nhỏ nhất.',
                  '**Đáp án đúng: C.**',
                ],
              },
            ],
            pitfalls: [
              'Rất dễ nhầm số `89` của OSPF là cổng TCP/UDP — nhớ thật kỹ `89` là **IP Protocol number** (nằm trong trường `Protocol` của IPv4 Header, ngang hàng với `6` của TCP và `17` của UDP)!',
            ],
          },
        ],
        quickChecklist: [
          'Chạy thành thạo từng bước **Dijkstra (Link-State)** và rút ra bảng Next-Hop từ đỉnh cha `p(v)`.',
          'Chạy thành thạo phương trình **Bellman-Ford (Distance-Vector)**, giải thích **Count-to-Infinity** và giới hạn của **Poisoned Reverse** (chỉ phá vòng lặp 2 nút).',
          'Thuộc bảng tủ **RIP** (DV, UDP 520, max 15 hops) vs **OSPF** (LS, IP Protocol 89, Hierarchical Areas) vs **BGP** (Path-Vector, TCP 179, eBGP/iBGP, `AS-PATH`, `NEXT-HOP`, Hot-Potato).',
          'Biết khái niệm cơ bản về **SNMP** (Request/Response, Trap, MIB) và **NETCONF/YANG** (XML RPC qua TLS).',
        ],
        flashcards: [
          {
            id: 'csc10008-c4-fc30',
            question: 'Độ phức tạp thời gian của thuật toán Link-State (Dijkstra) trên đồ thị $n$ nút là bao nhiêu?',
            answer:
              'Cài đặt cơ bản: **$O(n^2)$** (cần $\\frac{n(n+1)}{2}$ phép so sánh). Cài đặt tối ưu bằng hàng đợi ưu tiên (min-heap): **$O((|E| + |N|)\\log|N|)$**.',
            tag: 'Link-State',
          },
          {
            id: 'csc10008-c4-fc31',
            question: 'Viết phương trình Bellman-Ford trong thuật toán Distance-Vector?',
            answer:
              String.raw`$d_x(y) = \min_{v \in N(x)} \{ c(x, v) + d_v(y) \}$, với $c(x,v)$ là chi phí từ $x$ tới hàng xóm trực tiếp $v$ và $d_v(y)$ là chi phí ngắn nhất ước lượng từ $v$ tới đích $y$.`,
            tag: 'Distance-Vector',
          },
          {
            id: 'csc10008-c4-fc32',
            question: 'Kỹ thuật Poisoned Reverse hoạt động ra sao và có giải quyết triệt để mọi vòng lặp định tuyến không?',
            answer:
              'Nếu nút $z$ đi tới $x$ thông qua hàng xóm $y$, thì $z$ sẽ quảng bá cho $y$ rằng $D_z(x) = \\infty$ để $y$ không định tuyến ngược qua $z$. **Giới hạn:** Chỉ phá được vòng lặp **2 nút**, KHÔNG giải quyết hoàn toàn vòng lặp $\\ge 3$ nút!',
            tag: 'Distance-Vector',
          },
          {
            id: 'csc10008-c4-fc33',
            question: 'Giao thức RIP dùng thuật toán nào, giao thức/cổng nào, và giá trị vô cực (infinity) là bao nhiêu?',
            answer:
              'RIP dùng **Distance-Vector**, chạy trên **UDP cổng `520`**, độ đo là **hop count**: số bước nhảy tối đa hợp lệ là **`15`**, giá trị **`16` biểu thị vô cực (không tới được)**.',
            tag: 'RIP',
          },
          {
            id: 'csc10008-c4-fc34',
            question: 'Giao thức OSPF đóng gói trực tiếp trên tầng nào (số hiệu giao thức bao nhiêu) và hỗ trợ phân cấp như thế nào?',
            answer:
              'OSPF (Link-State / Dijkstra) chạy **trực tiếp trên IP với `Protocol = 89`** (không dùng TCP/UDP). **Hierarchical OSPF** chia AS thành 2 cấp: các vùng cục bộ (**Local Areas**) nối vào vùng xương sống (**Backbone Area 0**) qua Area Border Routers.',
            tag: 'OSPF',
          },
          {
            id: 'csc10008-c4-fc35',
            question: 'Phân biệt vai trò của eBGP và iBGP trong giao thức BGP (TCP cổng 179)?',
            answer:
              '**eBGP (External BGP):** chạy giữa các Gateway Router thuộc **2 AS khác nhau** để học thông tin khả năng tiếp cận prefix từ AS lân cận. **iBGP (Internal BGP):** lan truyền các tuyến học được từ bên ngoài tới **tất cả Router bên trong cùng 1 AS**.',
            tag: 'BGP',
          },
          {
            id: 'csc10008-c4-fc36',
            question: 'Trong BGP, thuộc tính `AS-PATH` và `NEXT-HOP` dùng để làm gì, và Hot-Potato Routing là gì?',
            answer:
              '**`AS-PATH`:** liệt kê chuỗi AS mà quảng bá đã đi qua (dùng để **phát hiện vòng lặp** và ưu tiên đường ít AS). **`NEXT-HOP`:** địa chỉ IP của Router biên ở chặng tiếp theo. **Hot-Potato Routing:** chọn cổng gateway có **chi phí Intra-AS nhỏ nhất** để đẩy gói ra khỏi AS nhanh nhất.',
            tag: 'BGP',
          },
          {
            id: 'csc10008-c4-fc37',
            question: 'Phân biệt hai chế độ hoạt động của SNMP và cơ chế truyền tải của NETCONF/YANG (`NetworkLayer2.pdf`)?',
            answer:
              '**SNMP** có 2 chế độ: **Request/Response** (Manager hỏi/đặt biến **MIB** của Agent) và **Trap** (Agent tự báo sự kiện bất thường). **NETCONF** dùng mô hình **RPC mã hóa XML qua TLS** (hỗ trợ atomic-commit cấu hình) kết hợp ngôn ngữ mô hình dữ liệu **YANG**.',
            tag: 'Network Management',
          },
        ],
      },
    ],
  },
];
