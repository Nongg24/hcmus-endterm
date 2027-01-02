import type { Chapter } from '../../types/exam';

export const csc10008Part5Chapters: Chapter[] = [
  {
    id: 'CSC10008-c5',
    number: 5,
    title:
      'Tầng Liên kết dữ liệu (Data Link Layer): Mã sửa lỗi Hamming/CRC, Đa truy cập MAC, Ethernet & ARP',
    topics: [
      // =========================================================================
      // TOPIC 1: Tổng quan Tầng Liên kết dữ liệu & Kỹ thuật Phát hiện lỗi (CRC)
      // =========================================================================
      {
        id: 'CSC10008-c5-t1',
        title: 'Tổng quan Tầng Liên kết dữ liệu & Kỹ thuật Phát hiện lỗi (Parity, Checksum, CRC)',
        summary:
          'Mục tiêu và dịch vụ tầng Data Link (Framing, MAC, NIC hardware), cơ chế phát hiện và sửa lỗi bằng Single-bit Parity, 2D Parity, Internet Checksum và phép chia modulo-2 XOR trong CRC.',
        keywords: [
          'data link layer',
          'tầng liên kết dữ liệu',
          'frame',
          'framing',
          'nic',
          'network interface card',
          'error detection',
          'error correction',
          'parity',
          'even parity',
          'odd parity',
          '2d parity',
          'checksum',
          'crc',
          'cyclic redundancy check',
          'modulo-2',
          'xor',
          'generator polynomial',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Phạm vi KTHP 80 câu Chủ đề 1: Khái niệm Frame/MAC/Kiểm lỗi · [Ngoài trọng tâm KTHP] Phần cứng NIC & Cáp vật lý/Wi-Fi 802.11',
            content:
              '- **✓ Trong khung kiến thức Chương 5:** Vai trò tầng Liên kết dữ liệu (đóng khung Frame, địa chỉ **MAC** hop-by-hop) và các kỹ thuật phát hiện/sửa lỗi (**Parity 1D/2D, Internet Checksum, CRC**).\n' +
              '- **× `[Ngoài trọng tâm KTHP]` (vẫn giữ đủ theo `Datalinklayer.pdf`, KHÔNG ra trong đề thi thử 80 câu):** Chi tiết phần cứng **NIC (Network Interface Card / Adapter)** và chi tiết vật lý **cáp quang / cáp đồng / chuẩn không dây Wi-Fi 802.11**.',
          },
          {
            type: 'bullets',
            title: '1. Mục tiêu, thuật ngữ và nơi cài đặt Tầng Liên kết dữ liệu',
            items: [
              '**Mục tiêu cốt lõi (`Datalinklayer.pdf` Slide 2):** Thực hiện **Điều khiển truy cập đường truyền** (*Medium Access Control — MAC*) và **Điều khiển liên kết** (*Link Control — LLC*) để truyền dữ liệu giữa hai nút kề nhau (hop-by-hop) dùng địa chỉ **MAC** (khác với tầng Network dùng địa chỉ **IP** end-to-end).',
              '**Thuật ngữ chuẩn Kurose–Ross:** **Node** là các host và router; **Link** là kênh truyền thông nối các nút lân cận trên đường đi (`[Ngoài trọng tâm KTHP]` chi tiết vật lý cáp đồng, cáp quang, sóng vô tuyến); **Frame** là đơn vị dữ liệu (PDU) tầng 2, đóng gói IP datagram của tầng 3.',
              '**`[Ngoài trọng tâm KTHP]` Nơi cài đặt phần cứng (NIC / Adapter):** Cài đặt chủ yếu bằng **phần cứng** trên **Network Interface Card (NIC / Adapter)** — chip controller đảm nhiệm framing, điều khiển truy cập kênh, phát hiện lỗi CRC — kết hợp phần mềm driver trên CPU host để giao tiếp với bus hệ thống và tầng Network.',
            ],
          },
          {
            type: 'table',
            title: '2. Các dịch vụ chính của Tầng Liên kết dữ liệu (Kurose–Ross §6.1)',
            headers: ['Dịch vụ', 'Chức năng cốt lõi', 'Ghi chú thực tế / Bẫy trắc nghiệm'],
            rows: [
              [
                '**Đóng khung (Framing)**',
                'Bọc IP datagram thành **Frame** bằng cách thêm header (chứa địa chỉ MAC nguồn/đích) và trailer (CRC).',
                'Xác định ranh giới đầu/cuối khung trên luồng bit vật lý.',
              ],
              [
                '**Truy cập kênh (Link Access / MAC)**',
                'Điều phối nút nào được quyền phát frame lên môi trường truyền dùng chung (broadcast link).',
                'Ethernet cũ dùng CSMA/CD; Wi-Fi dùng CSMA/CA.',
              ],
              [
                '**Truyền tin cậy (Reliable Delivery)**',
                'Đảm bảo truyền không lỗi giữa hai nút kề nhau (dùng ACK và truyền lại ở tầng 2).',
                'Ít dùng trên Ethernet có dây (lỗi thấp, để TCP lo); hay dùng trên kênh không dây (`[Ngoài trọng tâm KTHP]` chi tiết cáp quang / Wi-Fi 802.11).',
              ],
              [
                '**Kiểm soát luồng (Flow Control)**',
                'Điều tiết tốc độ gửi giữa hai nút kề nhau để không tràn bộ đệm NIC nhận.',
                'Khác với Flow Control đầu–cuối của TCP ở tầng 4.',
              ],
              [
                '**Phát hiện & Sửa lỗi (Error Detection / Correction)**',
                'Thêm bit dư thừa ($EDC$) để phát hiện bit đảo do nhiễu/suy hao; FEC cho phép tự sửa lỗi mà không cần gửi lại.',
                'Phát hiện lỗi thực hiện trực tiếp bằng phần cứng trên NIC; không bao giờ đạt $100\\%$ tuyệt đối.',
              ],
              [
                '**Half-duplex vs Full-duplex**',
                'Bán song công: hai đầu cùng truyền được nhưng **không đồng thời**; Toàn song công: truyền và nhận **đồng thời**.',
                'Ethernet qua Switch hiện đại chạy **Full-duplex** nên không có đụng độ.',
              ],
            ],
          },
          {
            type: 'bullets',
            title: '3. Các kỹ thuật Kiểm tra lỗi: Parity 1D, Parity 2D & Internet Checksum',
            items: [
              '**Single-bit Parity (Chẵn lẻ 1 bit):** Thêm $1$ bit kiểm tra vào chuỗi $d$ bit dữ liệu. Theo **Even Parity (chẵn)**, tổng số bit `1` (kể cả bit parity) phải là **số chẵn**; theo **Odd Parity (lẻ)**, tổng số bit `1` phải là **số lẻ**. Chỉ **phát hiện được lỗi số lẻ bit** ($1, 3, 5, \\dots$), **không phát hiện** lỗi số chẵn bit ($2, 4, \\dots$) và **không sửa được lỗi**.',
              String.raw`**Two-Dimensional (2D) Parity (Chẵn lẻ 2 chiều):** Xếp dữ liệu thành bảng $i$ hàng $\times$ $j$ cột, thêm bit parity cho từng hàng, từng cột và $1$ bit góc. **Phát hiện VÀ sửa được mọi lỗi $1$ bit** (tại giao điểm hàng lỗi và cột lỗi); phát hiện được mọi lỗi $2$ bit và $3$ bit nhưng không sửa được.`,
              '**Internet Checksum:** Cộng bù 1 theo từng từ $16$-bit (dùng ở UDP, TCP và IPv4 Header). Ưu điểm là tính nhanh bằng phần mềm trên CPU, nhưng khả năng phát hiện lỗi cụm kém hơn nhiều so với CRC ở tầng 2.',
            ],
          },
          {
            type: 'formula',
            title: '4. Nguyên lý toán học của CRC (Cyclic Redundancy Check)',
            formula: String.raw`\begin{aligned}
D \cdot 2^r &= Q \cdot G \oplus R \qquad (\text{modulo-2, no borrow/carry}) \\
T &= D \cdot 2^r \oplus R \implies T \bmod_2 G = 0
\end{aligned}`,
            condition: String.raw`$D$ là chuỗi dữ liệu $d$ bit; $G$ là chuỗi sinh (generator) gồm $r + 1$ bit (bậc $r$, bit đầu và cuối bằng $1$); $R$ là phần dư CRC đúng $r$ bit; khung truyền đi $T$ dài $d + r$ bit.`,
          },
          {
            type: 'diagram',
            title: 'Luồng mã hóa CRC bên gửi và kiểm tra dư modulo-2 bên nhận',
            mermaid: `flowchart LR
    A["Du lieu D (d bit)"] --> B["Dich trai r bit: D * 2^r"]
    B --> C["Chia modulo-2 XOR cho G (r+1 bit)"]
    C --> D["Lay so du R (r bit)"]
    D --> E["Ghep khung T = D || R (d+r bit)"]
    E --> F["Truyen qua kenh vat ly"]
    F --> G["Ben nhan chia T' cho G (XOR)"]
    G --> H{"So du = 0?"}
    H -->|Co| I["Khong phat hien loi: Chap nhan"]
    H -->|Khong| J["Co loi bit: Huy frame"]`,
          },
          {
            type: 'table',
            title: '5. Bảng so sánh nhanh các kỹ thuật Phát hiện & Sửa lỗi (Cheat Sheet Trắc nghiệm)',
            headers: ['Kỹ thuật', 'Tầng áp dụng chính', 'Phát hiện lỗi', 'Tự sửa lỗi?', 'Đặc điểm nổi bật'],
            rows: [
              [
                '**1D Parity**',
                'Tầng 2 / Truyền nối tiếp',
                'Mọi lỗi số **lẻ** bit ($1, 3, 5, \\dots$)',
                'Không',
                'Chỉ tốn $1$ bit; bỏ sót lỗi $2$ bit.',
              ],
              [
                '**2D Parity**',
                'Tầng 2 (minh họa FEC)',
                'Mọi lỗi $1, 2, 3$ bit',
                '**Có (sửa $1$ bit)**',
                'Giao điểm hàng sai $\\cap$ cột sai chỉ ra đúng vị trí bit lỗi.',
              ],
              [
                '**Internet Checksum**',
                'Tầng 3 (IPv4) & Tầng 4 (TCP/UDP)',
                'Yếu hơn CRC (cộng bù $1$ $16$-bit)',
                'Không',
                'Dễ cài đặt bằng phần mềm; tốn ít CPU.',
              ],
              [
                '**CRC (CRC-32)**',
                'Tầng 2 (Ethernet, Wi-Fi, ATM)',
                'Mọi lỗi cụm (burst) dài **$< r+1$ bit** ($\\le r$ bit)',
                'Không (chỉ phát hiện)',
                'Cài đặt cực nhanh bằng phần cứng thanh ghi dịch + XOR trên NIC.',
              ],
              [
                '**Hamming Code**',
                'Tầng 2 / Bộ nhớ ECC',
                'Tối đa $2$ bit ($d_{\\min} = 3$)',
                '**Có (sửa $1$ bit)**',
                'Đặt bit parity tại vị trí lũy thừa $2^k$; tính syndrome định vị lỗi.',
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao tầng 2 và tầng 4 ĐỀU có kiểm tra lỗi?',
              content:
                '[Gợi ý tư duy] Kiểm tra lỗi ở tầng 2 (CRC) chỉ bảo vệ **từng chặng liên kết (link-by-link)**, còn giữa các router gói tin vẫn có thể bị hỏng trong bộ nhớ RAM/bus của router! Do đó tầng 4 (TCP/UDP) vẫn giữ Checksum đầu–cuối theo nguyên lý **end-to-end principle**. Ngược lại, tầng 2 dùng CRC cực mạnh vì cài được bằng mạch phần cứng XOR chạy ở tốc độ hàng chục Gbps.',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phép chia Modulo-2 trong CRC thực chất siêu dễ!',
              content: String.raw`[Gợi ý tư duy] Đừng nghĩ tới chia nhị phân có mượn! Trong modulo-2, phép cộng và phép trừ **đều là phép XOR** ($0 \oplus 0 = 0$, $1 \oplus 1 = 0$, $1 \oplus 0 = 1$, $0 \oplus 1 = 1$). Quy tắc duy nhất cần nhớ: chỉ cần **bit đầu tiên bên trái của đoạn hiện tại bằng ` + '`1`' + String.raw`** thì lấy XOR với $G$; nếu bit đầu là ` + '`0`' + String.raw` thì trượt sang phải $1$ bit mà không cần so sánh "lớn hơn hay nhỏ hơn"!`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: String.raw`Chứng minh ngắn vì sao $T = D \cdot 2^r \oplus R$ luôn chia hết cho $G$`,
              items: [
                String.raw`Khi chia $D \cdot 2^r$ cho $G$ trong trường nhị phân $\text{GF}(2)$, ta viết được $D \cdot 2^r = Q \cdot G \oplus R$ với $\deg(R) < r$.`,
                String.raw`Vì trong phép XOR mọi số cộng với chính nó đều bằng $0$ ($R \oplus R = 0$), cộng $R$ vào hai vế ta thu ngay: $D \cdot 2^r \oplus R = Q \cdot G$.`,
                String.raw`Do $D \cdot 2^r$ có đúng $r$ bit cuối bằng $0$, phép $D \cdot 2^r \oplus R$ chính là **nối trực tiếp $r$ bit của $R$ vào đuôi $D$**. Khi không có nhiễu ($T' = T$), bên nhận chia $T'$ cho $G$ chắc chắn thu số dư bằng $0$.`,
              ],
            },
            {
              type: 'bullets',
              title: 'Quy đổi nhanh Đa thức sinh $G(x)$ sang chuỗi bit $G$',
              items: [
                String.raw`Bậc cao nhất $r$ của đa thức cho biết **độ dài số dư $R$ là $r$ bit** và **độ dài chuỗi sinh $G$ là $r + 1$ bit**.`,
                String.raw`Mỗi số hạng $x^k$ xuất hiện trong $G(x)$ tương ứng bit ` + '`1`' + String.raw`, số hạng khuyết tương ứng bit ` + '`0`' + String.raw`. Ví dụ: $G(x) = x^3 + x + 1 = 1\cdot x^3 + 0\cdot x^2 + 1\cdot x^1 + 1\cdot x^0 \Rightarrow G = 1011$ ($r = 3$, thêm $3$ số ` + '`0`' + String.raw` vào sau $D$).`,
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho đa thức sinh $G(x)$ bậc $r$ (hoặc chuỗi $G$ dài $k$ bit) và hỏi số bit CRC cần thêm vào sau dữ liệu.',
              method: 'Số bit CRC luôn là $r = k - 1$ (bằng bậc cao nhất của $G(x)$, ít hơn độ dài $G$ đúng $1$ bit).',
              note: 'Bẫy phổ biến: thấy $G$ dài $4$ bit lại thêm $4$ số 0 thay vì $3$ số 0!',
            },
            {
              signal: 'Đề hỏi kỹ thuật nào **chỉ phát hiện** vs **vừa phát hiện vừa sửa lỗi 1 bit**.',
              method: 'Chỉ phát hiện: 1D Parity, Checksum, CRC. Vừa phát hiện vừa sửa được $1$ bit: **2D Parity** và **Hamming Code**.',
              note: 'CRC cực mạnh để phát hiện lỗi cụm ($< r+1$ bit), nhưng trong Ethernet chuẩn CRC không dùng để sửa lỗi mà hủy frame.',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi tầng Liên kết dữ liệu được cài đặt chủ yếu ở phần cứng nào (NIC).',
              method: 'Chọn **Card mạng (NIC / Adapter)** — phần lớn bằng phần cứng trên chip controller, phần nhỏ bằng driver phần mềm.',
              note: 'Chi tiết phần cứng NIC mang nhãn `[Ngoài trọng tâm KTHP]` trong đề 80 câu (giữ nguyên để đủ học liệu).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c5-ex1',
            title: 'Tính phần dư CRC và khung truyền đi (Ví dụ kinh điển Kurose–Ross)',
            difficulty: 'medium',
            problem: String.raw`Cho chuỗi dữ liệu $D = 101110$ ($d = 6$ bit) và chuỗi bit sinh (generator) $G = 1001$ ($r = 3$, tương ứng $G(x) = x^3 + 1$). Theo thuật toán CRC, phần dư $R$ ($3$ bit) và khung truyền đi $T$ lần lượt là gì?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$R = 011$, $T = 101110011$`, isCorrect: true },
              { label: 'B', text: String.raw`$R = 101$, $T = 101110101$`, isCorrect: false },
              { label: 'C', text: String.raw`$R = 010$, $T = 101110010$`, isCorrect: false },
              { label: 'D', text: String.raw`$R = 0011$, $T = 1011100011$`, isCorrect: false },
            ],
            thinkingSteps: [
              'Đếm độ dài $G = 1001$ là $4$ bit $\\Rightarrow$ bậc $r = 4 - 1 = 3$ bit (loại ngay đáp án D vì $R$ có $4$ bit!).',
              'Thêm đúng $r = 3$ bit `0` vào cuối $D$ để tạo số bị chia $D \\cdot 2^3 = 101110000$.',
              'Chia nhị phân modulo-2 (dùng XOR, không mượn) cho $G = 1001$ đến khi hết bit hạ xuống để thu $3$ bit dư $R$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1: Tạo số bị chia $D \\cdot 2^r$',
                content: String.raw`Với $G = 1001$ ($r = 3$), ta thêm $3$ bit ` + '`0`' + String.raw` vào cuối $D = 101110$: $$D \cdot 2^3 = 101110000$$`,
              },
              {
                type: 'table',
                title: 'Bước 2: Bảng truy vết phép chia modulo-2 (XOR) cho $G = 1001$',
                headers: ['Bước', 'Đoạn 4 bit hiện tại', 'XOR với $G$', 'Kết quả XOR', 'Hạ bit tiếp theo'],
                rows: [
                  ['1', '`1011`', '`1001`', '`0010`', 'Bỏ 2 số 0 đầu, hạ `1` và `0` $\\to$ `1010`'],
                  ['2', '`1010`', '`1001`', '`0011`', 'Bỏ 2 số 0 đầu, hạ `0` và `0` $\\to$ `1100`'],
                  ['3', '`1100`', '`1001`', '`0101`', 'Bỏ 1 số 0 đầu, hạ `0` cuối $\\to$ `1010`'],
                  ['4', '`1010`', '`1001`', '`0011`', 'Hết bit $\\Rightarrow$ lấy $3$ bit cuối: **$R = 011$**'],
                ],
              },
              {
                type: 'text',
                title: 'Bước 3: Ghép khung truyền và kiểm chứng',
                content: String.raw`Khung truyền đi là $T = D \parallel R = 101110011$. Khi bên nhận chia $101110011$ cho $1001$ theo modulo-2, số dư thu được đúng bằng ` + '`000`' + String.raw`. Chọn đáp án **A**.`,
              },
            ],
            pitfalls: [
              'Quên trừ $1$ khi tính $r$: chuỗi sinh $G$ dài $4$ bit thì chỉ thêm $r = 3$ số `0`, KHÔNG thêm $4$ số `0`!',
              'Nhầm lẫn giữa trừ nhị phân thông thường (có mượn) với phép XOR (không mượn): ví dụ `1010 XOR 1001 = 0011`, KHÔNG phải `0001`!',
              'Nếu phần dư chỉ còn $2$ bit khác 0 (như `11`), bắt buộc phải đệm thêm số `0` ở đầu để đủ đúng $r = 3$ bit (`011`).',
            ],
          },
          {
            id: 'csc10008-c5-ex2',
            title: 'Kiểm tra khung CRC phía nhận với đa thức sinh $G(x) = x^3 + x + 1$',
            difficulty: 'medium',
            problem: String.raw`Hệ thống sử dụng đa thức sinh CRC $G(x) = x^3 + x + 1$. Bên gửi truyền dữ liệu gốc $D = 110101$ kèm mã CRC đúng là $T = 110101111$. Do nhiễu đường truyền, bên nhận thu được khung $T' = 110111111$ (lỗi tại bit thứ $5$ từ trái sang). Khi bên nhận chia $T'$ cho $G$, kết quả số dư là bao nhiêu và bên nhận xử lý thế nào?`,
            mcqOptions: [
              { label: 'A', text: String.raw`Số dư ` + '`000`' + String.raw` $\to$ Chấp nhận khung vì không phát hiện lỗi.`, isCorrect: false },
              { label: 'B', text: String.raw`Số dư ` + '`110`' + String.raw` $\neq 0 \to$ Phát hiện có lỗi và hủy khung.`, isCorrect: true },
              { label: 'C', text: String.raw`Số dư ` + '`101`' + String.raw` $\neq 0 \to$ Tự sửa bit thứ $5$ thành ` + '`0`' + String.raw`.`, isCorrect: false },
              { label: 'D', text: String.raw`Số dư ` + '`011`' + String.raw` $\neq 0 \to$ Phát hiện có lỗi và hủy khung.`, isCorrect: false },
            ],
            thinkingSteps: [
              'Đổi đa thức sinh $G(x) = x^3 + x + 1 = 1\\cdot x^3 + 0\\cdot x^2 + 1\\cdot x + 1$ thành chuỗi $4$ bit $G = 1011$ ($r = 3$).',
              'Loại ngay đáp án C vì **CRC là mã phát hiện lỗi**, không tự sửa bit lỗi như Hamming Code!',
              'Thực hiện phép chia modulo-2 lấy $T\' = 110111111$ chia cho $G = 1011$ (chú ý: phía nhận KHÔNG thêm $r$ số `0` vào $T\'$ nữa!).',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Chia modulo-2 khung nhận $T\' = 110111111$ cho $G = 1011$',
                headers: ['Bước', '4 bit đang xét', 'XOR với $G = 1011$', 'Kết quả', 'Hạ bit kế tiếp'],
                rows: [
                  ['1', '`1101`', '`1011`', '`0110`', 'Hạ `1` (bit 5) $\\to$ `1101`'],
                  ['2', '`1101`', '`1011`', '`0110`', 'Hạ `1` (bit 6) $\\to$ `1101`'],
                  ['3', '`1101`', '`1011`', '`0110`', 'Hạ `1` (bit 7) $\\to$ `1101`'],
                  ['4', '`1101`', '`1011`', '`0110`', 'Hạ `1` (bit 8) $\\to$ `1101`'],
                  ['5', '`1101`', '`1011`', '`0110`', 'Hạ `1` (bit 9) $\\to$ `1101`'],
                  ['6', '`1101`', '`1011`', '`0110`', 'Hết bit $\\Rightarrow$ 3 bit dư cuối: **`110`**'],
                ],
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: String.raw`Số dư thu được là ` + '`110`' + String.raw` $\neq 000 \Rightarrow$ bên nhận **phát hiện khung bị lỗi và hủy bỏ (discard)**. Chọn đáp án **B**.`,
              },
            ],
            pitfalls: [
              'Bẫy cực hay gặp: ở phía nhận lại đem thêm $r$ số `0` vào đuôi $T\'$ trước khi chia! Phía nhận phải chia **trực tiếp** toàn bộ khung $T\'$ ($d + r$ bit) cho $G$.',
              'Nhầm hệ số khuyết của $G(x) = x^3 + x + 1$: thiếu $x^2$ nên bit tương ứng là `0` $\\Rightarrow G = 1011$ (không phải `111`).',
            ],
          },
          {
            id: 'csc10008-c5-ex3',
            title: 'Định vị và sửa lỗi 1 bit bằng kiểm tra chẵn lẻ 2 chiều (2D Even Parity)',
            difficulty: 'basic',
            problem: String.raw`Bên nhận thu được khối dữ liệu $3 \times 4$ bit kèm các bit **Even Parity** hàng (cột ngoài cùng bên phải) và cột (hàng dưới cùng) như sau:
- Hàng 1: ` + '`1 0 1 0 | 0`' + String.raw`
- Hàng 2: ` + '`0 1 0 1 | 1`' + String.raw`
- Hàng 3: ` + '`1 1 0 1 | 1`' + String.raw`
- Parity cột: ` + '`0 0 0 0 | 0`' + String.raw`

Biết chỉ có đúng $1$ bit dữ liệu bị đảo trên đường truyền. Bit bị lỗi nằm ở vị trí nào và giá trị đúng ban đầu của nó là gì?`,
            mcqOptions: [
              { label: 'A', text: 'Hàng 2, Cột 2 — giá trị đúng là `0`.', isCorrect: false },
              { label: 'B', text: 'Hàng 2, Cột 3 — giá trị đúng là `1`.', isCorrect: true },
              { label: 'C', text: 'Hàng 3, Cột 3 — giá trị đúng là `1`.', isCorrect: false },
              { label: 'D', text: 'Hàng 2, Cột 4 — giá trị đúng là `0`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Quy ước là **Even Parity**: mỗi hàng (gồm 4 bit dữ liệu + 1 bit parity hàng) và mỗi cột (gồm 3 bit dữ liệu + 1 bit parity cột) phải có **tổng số bit `1` là số chẵn**.',
              'Đếm số bit `1` trên từng hàng để tìm hàng vi phạm; sau đó đếm trên từng cột để tìm cột vi phạm.',
              'Giao điểm của hàng lỗi và cột lỗi chính là tọa độ bit cần đảo ngược.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Kiểm tra từng hàng và từng cột theo Even Parity',
                items: [
                  '**Kiểm tra hàng:** Hàng 1 (`1 0 1 0 | 0`) có $2$ số `1` (chẵn, Đúng); **Hàng 2 (`0 1 0 1 | 1`) có $3$ số `1` (lẻ $\\Rightarrow$ LỖI!)**; Hàng 3 (`1 1 0 1 | 1`) có $4$ số `1` (chẵn, Đúng).',
                  '**Kiểm tra cột (3 bit dữ liệu + 1 bit parity cột):** Cột 1 (`1,0,1,0` $\\to 2$, Đúng); Cột 2 (`0,1,1,0` $\\to 2$, Đúng); **Cột 3 (`1,0,0,0` $\\to 1$ số `1`, lẻ $\\Rightarrow$ LỖI!)**; Cột 4 (`0,1,1,0` $\\to 2$, Đúng).',
                  '**Định vị & sửa:** Giao điểm **(Hàng 2, Cột 3)** đang mang giá trị `0` $\\Rightarrow$ đảo thành **`1`** (Hàng 2 đúng là `0 1 1 1`). Chọn đáp án **B**.',
                ],
              },
            ],
            pitfalls: [
              'Quên tính cả bit parity của hàng/cột vào tổng số bit `1` khi kiểm tra Even Parity!',
              'Đừng quên rằng nếu có $2$ bit lỗi trên cùng $1$ hàng, parity hàng đó vẫn chẵn (chỉ phát hiện được ở 2 cột sai) nên 2D Parity **chỉ sửa được lỗi $1$ bit**, không sửa được lỗi $2$ bit.',
            ],
          },
        ],
        quickChecklist: [
          '[Ngoài trọng tâm KTHP] Phân biệt mục tiêu tầng Data Link (MAC, hop-by-hop — trọng tâm KTHP; chi tiết phần cứng trên NIC là ngoài trọng tâm KTHP) với tầng Network (IP, end-to-end).',
          'Thuộc bảng so sánh 1D Parity, 2D Parity, Checksum, CRC và Hamming về khả năng phát hiện và sửa lỗi.',
          'Thành thạo quy đổi đa thức sinh $G(x)$ sang chuỗi $G$ ($r+1$ bit) và thực hiện chia modulo-2 XOR không mượn để tìm $R$ ($r$ bit).',
          'Nhớ khả năng phát hiện của CRC bậc $r$: phát hiện mọi lỗi cụm (burst error) có chiều dài $< r + 1$ bit (tức $\\le r$ bit).',
        ],
        flashcards: [
          {
            id: 'csc10008-c5-fc1',
            question: '[Ngoài trọng tâm KTHP] Tầng Liên kết dữ liệu (Data Link Layer) được cài đặt chủ yếu ở phần cứng nào trong máy tính?',
            answer:
              'Chủ yếu bằng **phần cứng trên Card mạng (NIC / Adapter)** (chip controller xử lý framing, MAC, CRC), kết hợp một phần mềm driver nhỏ chạy trên CPU host.',
            tag: 'Data Link / NIC [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c5-fc2',
            question: '[Ngoài trọng tâm KTHP] Vì sao tầng Data Link trên Wi-Fi (802.11) cung cấp truyền tin cậy (Reliable Delivery), còn Ethernet có dây thường không cần?',
            answer:
              'Vì kênh vô tuyến có tỉ lệ lỗi bit rất cao nên sửa lỗi cục bộ bằng truyền lại ở tầng 2 giúp giảm mạnh trễ đầu–cuối; còn cáp đồng/quang Ethernet có tỉ lệ lỗi rất thấp nên giao việc đảm bảo tin cậy cho TCP ở tầng 4.',
            tag: 'Link Services [Ngoài KTHP]',
          },
          {
            id: 'csc10008-c5-fc3',
            question: 'Single-bit Parity phát hiện được những loại lỗi nào? Có sửa được lỗi không?',
            answer:
              'Chỉ **phát hiện được mọi lỗi có số bit lỗi là LẺ** ($1, 3, 5, \\dots$ bit). **Không phát hiện** lỗi số chẵn bit ($2, 4, \\dots$) và **không sửa được lỗi**.',
            tag: 'Error Detection',
          },
          {
            id: 'csc10008-c5-fc4',
            question: 'Ưu điểm vượt trội của 2D Parity so với 1D Parity là gì?',
            answer:
              '2D Parity **vừa phát hiện vừa sửa được mọi lỗi $1$ bit** nhờ xác định giao điểm giữa hàng vi phạm parity và cột vi phạm parity (ngoài ra còn phát hiện được lỗi $2$ và $3$ bit).',
            tag: 'Error Detection',
          },
          {
            id: 'csc10008-c5-fc5',
            question: 'Trong CRC, nếu chuỗi sinh $G$ có $r + 1$ bit (bậc $r$) thì bên gửi phải thêm bao nhiêu bit `0` vào sau dữ liệu $D$ trước khi chia?',
            answer:
              'Thêm đúng **$r$ bit `0`** (tương đương nhân $D \\cdot 2^r$). Phần dư $R$ cũng có độ dài đúng **$r$ bit**.',
            tag: 'CRC',
          },
          {
            id: 'csc10008-c5-fc6',
            question: 'Phép cộng và phép trừ trong chia nhị phân modulo-2 của thuật toán CRC được thực hiện bằng phép toán logic nào?',
            answer:
              'Cả cộng và trừ đều là phép **XOR** (không nhớ, không mượn): hai bit giống nhau cho `0`, hai bit khác nhau cho `1`.',
            tag: 'CRC',
          },
          {
            id: 'csc10008-c5-fc7',
            question: 'CRC với đa thức sinh bậc $r$ phát hiện được lỗi cụm (burst error) dài tối đa bao nhiêu bit? Ethernet dùng loại CRC nào?',
            answer:
              'Phát hiện được **mọi lỗi cụm dài nhỏ hơn $r + 1$ bit** (tức $\\le r$ bit liên tiếp). Ethernet chuẩn dùng **CRC-32** ($r = 32$ bit $= 4$ bytes).',
            tag: 'CRC',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Mã sửa lỗi Hamming Code & Khoảng cách Hamming (HammingCode.pdf)
      // =========================================================================
      {
        id: 'CSC10008-c5-t2',
        title: 'Mã sửa lỗi Hamming Code & Khoảng cách Hamming',
        summary:
          'Toàn bộ thuật toán mã hóa và giải mã Hamming Code trong HammingCode.pdf: công thức 2^p >= d + p + 1, quy ước đánh số vị trí 1..M, Cách 1 (phân tích nhị phân vị trí & Odd Parity), Cách 2 (lấy k bỏ k & Even Parity), tính Syndrome định vị bit lỗi và khoảng cách Hamming d_min.',
        keywords: [
          'hamming code',
          'mã hamming',
          'sửa lỗi 1 bit',
          'bit parity',
          'syndrome',
          'khoảng cách hamming',
          'hamming distance',
          'even parity',
          'odd parity',
          '2^p >= d + p + 1',
          'lấy k bỏ k',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Khoảng cách Hamming ($d_{\\min}$) và Công thức ràng buộc số bit Parity',
            formula: String.raw`\begin{aligned}
\text{Detect up to: } & t_d = d_{\min} - 1 \text{ bit errors} \\
\text{Correct up to: } & t_c = \left\lfloor \frac{d_{\min} - 1}{2} \right\rfloor \text{ bit errors} \\
\text{Hamming Parity Constraint: } & 2^p \ge d + p + 1, \qquad M = d + p
\end{aligned}`,
            condition: String.raw`$d_{\min}$ là khoảng cách Hamming nhỏ nhất giữa hai từ mã hợp lệ bất kỳ (mã Hamming chuẩn có $d_{\min} = 3 \Rightarrow$ phát hiện $2$ lỗi, sửa $1$ lỗi). Theo ` + '`HammingCode.pdf`' + String.raw` Slide 15: $p$ là số bit Parity (còn ký hiệu $r$), $d$ (hoặc $m$) là số bit dữ liệu, $M = d + p$ là tổng số bit từ mã.`,
          },
          {
            type: 'table',
            title: '2. Bảng tra số bit Parity $p$ theo $d$ (và lưu ý quan trọng từ `HammingCode.pdf` Slide 15)',
            headers: ['Số bit dữ liệu $d$', 'Điều kiện $2^p \\ge d + p + 1$', 'Số bit Parity $p$', 'Độ dài từ mã $M = d + p$', 'Ghi chú đối chiếu `HammingCode.pdf`'],
            rows: [
              ['$d = 4$', '$2^3 = 8 \\ge 4 + 3 + 1 = 8$', '**$p = 3$**', '$M = 7$', 'Mã Hamming(7,4) dùng trong Ví dụ Slides 9–14.'],
              ['$M = 8$ cố định', 'Thử $p=3, d=5 \\Rightarrow 8 < 9$ (loại) $\\to p=4, d=4$', '**$p = 4$**', '$M = 8$', 'Slide 15: khi cố định tổng $M=8$ thì $p=3, d=5$ không thỏa nên phải lấy $p=4, d=4$.'],
              ['$d = 7$', '$2^4 = 16 \\ge 7 + 4 + 1 = 12$', '**$p = 4$**', '$M = 11$', 'Ví dụ Slide 15: $d = 7 \\Rightarrow p = 4 \\Rightarrow M = 11$.'],
              ['$d = 8$', '$2^4 = 16 \\ge 8 + 4 + 1 = 13$', '**$p = 4$**', '$M = 12$', 'Ví dụ mã hóa/giải mã Slides 18–24 (`1001 1010`).'],
              ['$d = 11$', '$2^4 = 16 \\ge 11 + 4 + 1 = 16$', '**$p = 4$**', '$M = 15$', 'Giá trị $d$ tối đa cho $p = 4$ (Hamming(15,11)).'],
            ],
          },
          {
            type: 'bullets',
            title: '3. Quy ước đánh số vị trí bit trong `HammingCode.pdf` (1-indexed từ trái sang phải)',
            items: [
              '**Đánh số vị trí từ $1$ đến $M$ từ trái sang phải:** Không bắt đầu từ $0$! Vị trí `0` được dành riêng cho trạng thái **"Không có lỗi"** khi tính syndrome.',
              '**Vị trí bit Parity:** Tất cả các vị trí là **lũy thừa của $2$**: $1, 2, 4, 8, 16, 32, \\dots$ (tức $2^0, 2^1, 2^2, 2^3, \\dots$), ký hiệu $p_1, p_2, p_4, p_8, \\dots$',
              '**Vị trí bit Dữ liệu:** Tất cả các vị trí còn lại: $3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, \\dots$, ký hiệu $d_3, d_5, d_6, d_7, d_9, d_{10}, d_{11}, d_{12}, \\dots$',
            ],
          },
          {
            type: 'table',
            title: '4. Quy tắc nhóm bit kiểm tra "Lấy $k$, bỏ $k$" (`HammingCode.pdf` Cách 2 — Slides 16–17)',
            headers: ['Bit Parity', 'Quy tắc luân phiên (bắt đầu tại chính vị trí nó)', 'Các vị trí thuộc nhóm kiểm tra', 'Bản chất nhị phân (Cách 1)'],
            rows: [
              ['$p_1$ (vị trí $1 = 2^0$)', '**Lấy 1 bit, bỏ qua 1 bit**', '`1, 3, 5, 7, 9, 11, 13, 15, ...`', 'Mọi vị trí có bit $2^0$ bằng `1`'],
              ['$p_2$ (vị trí $2 = 2^1$)', '**Lấy 2 bit, bỏ qua 2 bit**', '`2, 3, 6, 7, 10, 11, 14, 15, ...`', 'Mọi vị trí có bit $2^1$ bằng `1`'],
              ['$p_4$ (vị trí $4 = 2^2$)', '**Lấy 4 bit, bỏ qua 4 bit**', '`4, 5, 6, 7, 12, 13, 14, 15, ...`', 'Mọi vị trí có bit $2^2$ bằng `1`'],
              ['$p_8$ (vị trí $8 = 2^3$)', '**Lấy 8 bit, bỏ qua 8 bit**', '`8–15, 24–31, 40–47, ...`', 'Mọi vị trí có bit $2^3$ bằng `1`'],
              ['$p_{16}$ (vị trí $16 = 2^4$)', '**Lấy 16 bit, bỏ qua 16 bit**', '`16–31, 48–63, 80–95, ...`', 'Mọi vị trí có bit $2^4$ bằng `1`'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Cảnh báo cực quan trọng: Sự khác biệt Even Parity vs Odd Parity ngay trong `HammingCode.pdf`!',
            content: String.raw`Trong ` + '`HammingCode.pdf`' + String.raw`, **cả hai cách đều dùng chung cách phân nhóm bit theo lũy thừa của $2$ và công thức syndrome $\text{pos} = \sum 2^i \cdot k_i$**, nhưng:
- **Cách 2 (Slides 15–24, chuẩn phổ biến nhất trong bài thi):** Dùng **Even Parity** — *"Bit Parity có giá trị ` + '`1`' + String.raw` khi tổng số bit ` + '`1`' + String.raw` ở những vị trí dữ liệu nó kiểm tra là số lẻ (odd) và bằng ` + '`0`' + String.raw` khi là số chẵn"* $\Rightarrow$ tổng số bit ` + '`1`' + String.raw` cả nhóm (kể cả bit parity) luôn là **CHẴN**; phía nhận gặp nhóm có tổng số bit ` + '`1`' + String.raw` **LẺ** là sai (` + '`X`' + String.raw`).
- **Cách 1 (Slides 9–14):** Ví dụ giải mã ` + '`1011001`' + String.raw` $\to$ sửa bit $6$ thành ` + '`1011011`' + String.raw` dùng **Odd Parity** (tổng số bit ` + '`1`' + String.raw` cả nhóm hợp lệ phải là **LẺ**; nhãn *"Odd parity: LỖI"* nghĩa là nhóm kiểm tra có tổng số bit ` + '`1`' + String.raw` chẵn nên vi phạm chuẩn Odd parity!). Khi làm trắc nghiệm, **luôn đọc kỹ đề bài quy định Even Parity hay Odd Parity** (nếu không nói gì thêm thì mặc định theo Cách 2 là Even Parity).`,
          },
          {
            type: 'formula',
            title: '5. Công thức tính Syndrome (Định vị bit lỗi phía nhận — `HammingCode.pdf` Slide 9)',
            formula: String.raw`\text{pos} = \sum_{i = 0}^{p - 1} 2^i \cdot k_i, \qquad k_i = \begin{cases} 1 & \text{if parity } 2^i \text{ fails (Error)} \\ 0 & \text{if parity } 2^i \text{ passes (No Error)} \end{cases}`,
            condition: String.raw`Nếu $\text{pos} = 0$: không phát hiện lỗi. Nếu $\text{pos} > 0$: đảo bit tại đúng vị trí thứ $\text{pos}$ (tính từ $1$, từ trái sang phải), sau đó bỏ các vị trí $1, 2, 4, 8, \dots$ để thu lại dữ liệu gốc.`,
          },
          {
            type: 'diagram',
            title: 'Quy trình Mã hóa và Giải mã sửa lỗi 1 bit bằng Hamming Code',
            mermaid: `flowchart TD
    A["Du lieu goc d bit"] --> B["Tim p nho nhat: 2^p >= d + p + 1"]
    B --> C["Dat bit Parity tai vi tri 1, 2, 4, 8... va Data vao vi tri con lai"]
    C --> D["Tinh gia tri p1, p2, p4, p8... theo quy uoc Even hoac Odd"]
    D --> E["Truyen tu ma M = d + p bit"]
    E --> F["Ben nhan kiem tra tung nhom parity 2^i"]
    F --> G["Tinh vi tri loi: pos = sum(2^i * k_i)"]
    G --> H{"pos == 0?"}
    H -->|Co| I["Khong co loi -> Rut bit du lieu"]
    H -->|Khong| J["Dao bit tai vi tri pos -> Rut bit du lieu"]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao bất đẳng thức lại là $2^p \\ge d + p + 1$ (có cộng thêm $1$)?',
              content: String.raw`[Gợi ý tư duy] Với $p$ bit parity, phía nhận tạo được tối đa $2^p$ tổ hợp kết quả kiểm tra (syndrome) khác nhau từ $0$ đến $2^p - 1$. Ta cần đủ mã để biểu diễn: **$d + p$ trạng thái** ứng với từng vị trí bit bị lỗi ($1, 2, \dots, d+p$) **CỘNG THÊM $1$ trạng thái** (syndrome $= 0$) biểu thị *"không có lỗi nào xảy ra"*. Do đó bắt buộc $2^p \ge (d + p) + 1$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao cộng chỉ số các parity sai lại ra ĐÚNG vị trí bit lỗi?',
              content: String.raw`[Gợi ý tư duy] Mỗi số nguyên dương từ $1$ đến $M$ có **duy nhất một biểu diễn nhị phân**! Ví dụ vị trí $10 = 8 + 2 = (1010)_2$, nghĩa là bit ` + '`d10`' + String.raw` chỉ tham gia vào đúng hai nhóm kiểm tra là $p_8$ và $p_2$ (không dính dáng đến $p_4$ hay $p_1$). Do đó khi riêng bit ` + '`d10`' + String.raw` bị đảo, chỉ duy nhất $p_8$ và $p_2$ báo lỗi $\Rightarrow 8 + 2 = 10$ chỉ thẳng vào ` + '`d10`' + String.raw`! Ngay cả khi chính bit parity (như $p_4$) bị lỗi, chỉ một mình $p_4$ báo lỗi $\Rightarrow \text{pos} = 4$ cũng định vị chính xác!`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Kiểm chứng từng bước quy tắc "Lấy $k$, bỏ $k$" cho từ mã $12$ bit (`HammingCode.pdf` Slides 18–23)',
              items: [
                'Đặt dữ liệu `1001 1010` ($8$ bit) vào $8$ ô dữ liệu: `d3=1, d5=0, d6=0, d7=1, d9=1, d10=0, d11=1, d12=0`.',
                '**$p_1$ (vị trí `1, 3, 5, 7, 9, 11`):** Các bit dữ liệu là `1, 0, 1, 1, 1` $\\to$ có **$4$ số `1` (chẵn)** $\\Rightarrow p_1 = 0$.',
                '**$p_2$ (vị trí `2, 3, 6, 7, 10, 11`):** Các bit dữ liệu là `1, 0, 1, 0, 1` $\\to$ có **$3$ số `1` (lẻ)** $\\Rightarrow p_2 = 1$.',
                '**$p_4$ (vị trí `4, 5, 6, 7, 12`):** Các bit dữ liệu là `0, 0, 1, 0` $\\to$ có **$1$ số `1` (lẻ)** $\\Rightarrow p_4 = 1$.',
                '**$p_8$ (vị trí `8, 9, 10, 11, 12`):** Các bit dữ liệu là `1, 0, 1, 0` $\\to$ có **$2$ số `1` (chẵn)** $\\Rightarrow p_8 = 0$.',
                'Ghép đầy đủ từ vị trí $1$ đến $12$: **`0111 0010 1010`** (chú ý vị trí 12 có nhị phân `1100` $= 8 + 4$ nên thuộc cả $p_4$ và $p_8$!).',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho chuỗi nhận $M$ bit Hamming và hỏi vị trí bit bị lỗi.',
              method: String.raw`Tính nhanh parity của từng nhóm $p_1, p_2, p_4, p_8, \dots$; nhóm nào sai thì cộng chỉ số của nhóm đó lại: $\text{pos} = \sum_{\text{err}} 2^i$.`,
              note: 'Nếu **chỉ có đúng 1 bit parity sai** (ví dụ chỉ $p_4$ sai), lỗi nằm ở **chính bit parity đó** ($\\text{pos} = 4$), các bit dữ liệu vẫn còn nguyên vẹn!',
            },
            {
              signal: 'Đề hỏi số bit parity tối thiểu $p$ cho $d$ bit dữ liệu.',
              method: 'Thử nhanh các giá trị $p = 2, 3, 4, 5$: nhớ mốc vàng **$p=3 \\to d \\le 4$**; **$p=4 \\to d \\le 11$**; **$p=5 \\to d \\le 26$** (công thức $d_{\\max} = 2^p - p - 1$).',
              note: 'Cực kỳ nhanh trong phòng thi trắc nghiệm: $d \\in [5, 11] \\Rightarrow p = 4$; $d \\in [12, 26] \\Rightarrow p = 5$!',
            },
            {
              signal: 'Đề cho khoảng cách Hamming tối thiểu $d_{\\min}$ (hoặc cho danh sách các từ mã hợp lệ) và hỏi số lỗi phát hiện/sửa tối đa.',
              method: 'Tính số bit khác nhau nhỏ nhất giữa mọi cặp từ mã để tìm $d_{\\min}$, rồi thay vào: phát hiện $d_{\\min} - 1$, sửa $\\lfloor (d_{\\min} - 1)/2 \\rfloor$.',
              note: 'Nhớ lấy phần nguyên dưới $\\lfloor \\cdot \\rfloor$: ví dụ $d_{\\min} = 4$ phát hiện được $3$ lỗi nhưng vẫn chỉ sửa được $\\lfloor 3/2 \\rfloor = 1$ lỗi!',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c5-ex4',
            title: 'Mã hóa Hamming(12,8) bằng Cách 2 — Even Parity (`HammingCode.pdf` Slides 18–23)',
            difficulty: 'medium',
            problem: String.raw`Dùng phương pháp Hamming Code Cách 2 (**Even Parity**, đánh số vị trí $1 \dots M$ từ trái sang phải theo ` + '`HammingCode.pdf`' + String.raw`), hãy mã hóa chuỗi dữ liệu $8$ bit ` + '`1001 1010`' + String.raw`. Bộ $4$ bit parity $(p_1, p_2, p_4, p_8)$ và từ mã $12$ bit gửi đi là gì?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$(p_1, p_2, p_4, p_8) = (0, 1, 1, 0)$ — Từ mã: ` + '`0111 0010 1010`', isCorrect: true },
              { label: 'B', text: String.raw`$(p_1, p_2, p_4, p_8) = (1, 0, 0, 1)$ — Từ mã: ` + '`1010 0011 1010`', isCorrect: false },
              { label: 'C', text: String.raw`$(p_1, p_2, p_4, p_8) = (0, 1, 0, 0)$ — Từ mã: ` + '`0110 0010 1010`', isCorrect: false },
              { label: 'D', text: String.raw`$(p_1, p_2, p_4, p_8) = (0, 0, 1, 1)$ — Từ mã: ` + '`0011 0011 1010`', isCorrect: false },
            ],
            thinkingSteps: [
              'Với $d = 8$, tìm $p$ nhỏ nhất thỏa $2^p \\ge 8 + p + 1$: $p = 3 \\Rightarrow 8 < 12$ (sai); $p = 4 \\Rightarrow 16 \\ge 13$ (đúng) $\\Rightarrow M = 12$.',
              'Xếp $8$ bit `1001 1010` vào đúng các vị trí dữ liệu `3, 5, 6, 7, 9, 10, 11, 12`.',
              'Áp dụng quy tắc "lấy $k$, bỏ $k$" cho từng $p_1, p_2, p_4, p_8$: đếm số bit `1` là lẻ $\\Rightarrow p_k = 1$, chẵn $\\Rightarrow p_k = 0$.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng bố trí 12 vị trí từ mã Hamming(12,8)',
                headers: ['Vị trí', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
                rows: [
                  ['Loại bit', '$p_1$', '$p_2$', '$d_3$', '$p_4$', '$d_5$', '$d_6$', '$d_7$', '$p_8$', '$d_9$', '$d_{10}$', '$d_{11}$', '$d_{12}$'],
                  ['Giá trị', '**`0`**', '**`1`**', '`1`', '**`1`**', '`0`', '`0`', '`1`', '**`0`**', '`1`', '`0`', '`1`', '`0`'],
                ],
              },
              {
                type: 'bullets',
                title: 'Tính chi tiết 4 bit parity (Even Parity)',
                items: [
                  '$p_1$ (vị trí `1, 3, 5, 7, 9, 11`): các bit dữ liệu `1, 0, 1, 1, 1` có $4$ số `1` (chẵn) $\\Rightarrow p_1 = 0$.',
                  '$p_2$ (vị trí `2, 3, 6, 7, 10, 11`): các bit dữ liệu `1, 0, 1, 0, 1` có $3$ số `1` (lẻ) $\\Rightarrow p_2 = 1$.',
                  '$p_4$ (vị trí `4, 5, 6, 7, 12`): các bit dữ liệu `0, 0, 1, 0` có $1$ số `1` (lẻ) $\\Rightarrow p_4 = 1$.',
                  '$p_8$ (vị trí `8, 9, 10, 11, 12`): các bit dữ liệu `1, 0, 1, 0` có $2$ số `1` (chẵn) $\\Rightarrow p_8 = 0$.',
                  'Từ mã gửi đi (12 bit): **`0111 0010 1010`**. Chọn đáp án **A**.',
                ],
              },
            ],
            pitfalls: [
              'Rất dễ sót bit `d12` khi tính $p_4$ (lấy `4, 5, 6, 7`, bỏ `8, 9, 10, 11`, rồi **lấy tiếp `12`**!). May mắn ở đây `d12 = 0`, nhưng nếu `d12 = 1` thì bỏ sót sẽ làm sai ngay $p_4$!',
              'Bẫy đáp án B: đó là kết quả nếu tính nhầm theo Odd Parity thay vì Even Parity.',
            ],
          },
          {
            id: 'csc10008-c5-ex5',
            title: 'Giải mã & sửa lỗi 1 bit trên Hamming(12,8) (`HammingCode.pdf` Slide 24)',
            difficulty: 'medium',
            problem: String.raw`Bên nhận thu được từ mã Hamming $12$ bit (theo quy ước **Even Parity** Cách 2): ` + '`0111 0010 1110`' + String.raw`. Hãy xác định vị trí bit bị lỗi và khôi phục dữ liệu $8$ bit ban đầu.`,
            mcqOptions: [
              { label: 'A', text: 'Lỗi tại vị trí $8$ ($p_8$); dữ liệu gốc `1001 1110`.', isCorrect: false },
              { label: 'B', text: 'Lỗi tại vị trí $10$ ($d_{10}$); dữ liệu gốc `1001 1010`.', isCorrect: true },
              { label: 'C', text: 'Lỗi tại vị trí $11$ ($d_{11}$); dữ liệu gốc `1001 1100`.', isCorrect: false },
              { label: 'D', text: 'Không có lỗi; dữ liệu gốc `1001 1110`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Đánh số từ $1$ đến $12$ cho `0 1 1 1  0 0 1 0  1 1 1 0`.',
              'Kiểm tra tính chẵn (Even Parity) của từng nhóm $p_1, p_2, p_4, p_8$ (nhớ tính CẢ bit parity trong nhóm!).',
              'Cộng chỉ số các parity bị sai (tổng số bit `1` là lẻ) để tìm vị trí lỗi $\\text{pos}$, đảo bit đó rồi bỏ các vị trí `1, 2, 4, 8`.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Kiểm tra 4 nhóm parity trên từ mã nhận `0111 0010 1110`',
                headers: ['Nhóm Parity', 'Các vị trí kiểm tra', 'Giá trị bit nhận được', 'Số bit `1`', 'Kết luận (Even)', 'Hệ số $k_i$'],
                rows: [
                  ['$p_1$ ($2^0 = 1$)', '`1, 3, 5, 7, 9, 11`', '`0, 1, 0, 1, 1, 1`', '$4$ (chẵn)', 'Đúng (`V`)', '$k_0 = 0$'],
                  ['$p_2$ ($2^1 = 2$)', '`2, 3, 6, 7, 10, 11`', '`1, 1, 0, 1, 1, 1`', '$5$ (lẻ)', '**Sai (`X`)**', '**$k_1 = 1$**'],
                  ['$p_4$ ($2^2 = 4$)', '`4, 5, 6, 7, 12`', '`1, 0, 0, 1, 0`', '$2$ (chẵn)', 'Đúng (`V`)', '$k_2 = 0$'],
                  ['$p_8$ ($2^3 = 8$)', '`8, 9, 10, 11, 12`', '`0, 1, 1, 1, 0`', '$3$ (lẻ)', '**Sai (`X`)**', '**$k_3 = 1$**'],
                ],
              },
              {
                type: 'text',
                title: 'Định vị, sửa lỗi và rút trích dữ liệu gốc',
                content:
                  'Các bit parity sai là $p_2$ và $p_8 \\Rightarrow \\text{pos} = 2 + 8 = 10$ (hay $(1010)_2 = 10$). Đảo bit `d10` (vị trí 10) từ `1` thành `0` $\\Rightarrow$ từ mã đúng `0111 0010 1010`. Loại bỏ các vị trí parity `1, 2, 4, 8`, ta thu dữ liệu gốc $8$ bit: **`1001 1010`**. Chọn đáp án **B**.',
              },
            ],
            pitfalls: [
              'Đếm ngược thứ tự bit từ phải sang trái thay vì từ trái sang phải theo chuẩn `HammingCode.pdf` (1-indexed left-to-right)!',
              'Xếp sai thứ tự nhị phân syndrome: phải xếp từ trọng số cao đến thấp $(k_3 k_2 k_1 k_0)_2 = (1010)_2 = 10$, đừng đảo thành $(0101)_2 = 5$!',
            ],
          },
          {
            id: 'csc10008-c5-ex6',
            title: 'Giải mã Hamming(7,4) bằng Cách 1 — Odd Parity (`HammingCode.pdf` Slides 9–14)',
            difficulty: 'hard',
            problem: String.raw`Theo đúng ví dụ Cách 1 trong ` + '`HammingCode.pdf`' + String.raw` (Slides 9–14, sử dụng quy ước **Odd Parity** — tổng số bit ` + '`1`' + String.raw` hợp lệ trong mỗi nhóm phải là **số lẻ**), bên nhận thu được chuỗi $7$ bit: ` + '`1 0 1 1 0 0 1`' + String.raw` tại các vị trí $1 \dots 7$. Bit nào bị lỗi và dữ liệu $4$ bit thật sự là gì?`,
            mcqOptions: [
              { label: 'A', text: 'Lỗi tại vị trí $1$ ($p_1$); dữ liệu thật `1001`.', isCorrect: false },
              { label: 'B', text: 'Lỗi tại vị trí $3$ ($d_3$); dữ liệu thật `0001`.', isCorrect: false },
              { label: 'C', text: 'Lỗi tại vị trí $6$ ($d_6$); dữ liệu thật `1011`.', isCorrect: true },
              { label: 'D', text: 'Lỗi tại vị trí $7$ ($d_7$); dữ liệu thật `1000`.', isCorrect: false },
            ],
            thinkingSteps: [
              'Phân tích nhị phân các vị trí dữ liệu: $3 = 2^1 + 2^0 = (011)_2$; $5 = 2^2 + 2^0 = (101)_2$; $6 = 2^2 + 2^1 = (110)_2$; $7 = 2^2 + 2^1 + 2^0 = (111)_2$.',
              'Nhớ rõ bài này dùng **Odd Parity** (Slide 12–13): nhóm hợp lệ phải có tổng số bit `1` là **LẺ**; nhóm có số bit `1` **CHẴN** bị đánh dấu `E` ($k_i = 1$).',
              'Tính $\\text{pos} = 2^2 k_2 + 2^1 k_1 + 2^0 k_0$, đảo bit đó rồi lấy các vị trí `3, 5, 6, 7`.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Kiểm tra 3 cột parity theo Odd Parity cho `1 0 1 1 0 0 1`',
                headers: ['Cột Parity', 'Vị trí thuộc nhóm', 'Các bit nhận được', 'Số bit `1`', 'Trạng thái (Odd Parity)', 'Hệ số $k_i$'],
                rows: [
                  ['$2^0 = 1$', '`1, 3, 5, 7`', '`1, 1, 0, 1`', '$3$ (lẻ)', 'Đúng (`NE`)', '$k_0 = 0$'],
                  ['$2^1 = 2$', '`2, 3, 6, 7`', '`0, 1, 0, 1`', '$2$ (chẵn)', '**LỖI (`E`)**', '**$k_1 = 1$**'],
                  ['$2^2 = 4$', '`4, 5, 6, 7`', '`1, 0, 0, 1`', '$2$ (chẵn)', '**LỖI (`E`)**', '**$k_2 = 1$**'],
                ],
              },
              {
                type: 'text',
                title: 'Kết quả định vị và sửa lỗi (khớp Slide 14)',
                content:
                  'Syndrome là $(k_2 k_1 k_0)_2 = (110)_2 = 4 + 2 = 6 \\Rightarrow$ **lỗi tại bit thứ $6$**! Đảo vị trí $6$ từ `0` thành `1`, ta thu từ mã nhận đúng **`1011011`**. Rút các vị trí dữ liệu `3, 5, 6, 7` $\\Rightarrow$ dữ liệu thật là **`1011`**. Chọn đáp án **C**.',
              },
            ],
            pitfalls: [
              'Bẫy kinh điển nếu áp dụng nhầm Even Parity vào ví dụ này: sẽ tưởng cột $2^0$ sai ($3$ số `1`) còn $2^1, 2^2$ đúng và kết luận nhầm là lỗi vị trí $1$ (đáp án A)! Hãy luôn kiểm tra xem đề quy định Even hay Odd Parity.',
            ],
          },
          {
            id: 'csc10008-c5-ex7',
            title: 'Xác định số bit Parity tối thiểu $p$ & Khả năng sửa lỗi từ khoảng cách Hamming $d_{\\min}$',
            difficulty: 'basic',
            problem: String.raw`Phát biểu nào sau đây là **ĐÚNG** về mã Hamming và khoảng cách Hamming?
1. Để truyền $d = 11$ bit dữ liệu bằng mã Hamming sửa lỗi $1$ bit, số bit parity tối thiểu $p$ cần dùng là bao nhiêu?
2. Một bộ mã sửa lỗi có khoảng cách Hamming tối thiểu $d_{\min} = 5$ có thể phát hiện tối đa bao nhiêu lỗi và sửa tối đa bao nhiêu lỗi?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$p = 4$ (từ mã $15$ bit); phát hiện tối đa $4$ lỗi, sửa tối đa $2$ lỗi.`, isCorrect: true },
              { label: 'B', text: String.raw`$p = 5$ (từ mã $16$ bit); phát hiện tối đa $4$ lỗi, sửa tối đa $2$ lỗi.`, isCorrect: false },
              { label: 'C', text: String.raw`$p = 4$ (từ mã $15$ bit); phát hiện tối đa $5$ lỗi, sửa tối đa $2$ lỗi.`, isCorrect: false },
              { label: 'D', text: String.raw`$p = 4$ (từ mã $15$ bit); phát hiện tối đa $4$ lỗi, sửa tối đa $3$ lỗi.`, isCorrect: false },
            ],
            thinkingSteps: [
              'Kiểm tra bất đẳng thức $2^p \\ge d + p + 1$ với $d = 11$: thử từ $p = 3$ rồi $p = 4$.',
              'Áp dụng hai công thức khoảng cách Hamming: phát hiện tối đa $d_{\\min} - 1$ lỗi; sửa tối đa $\\lfloor (d_{\\min} - 1) / 2 \\rfloor$ lỗi.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Tính toán kiểm chứng từng ý',
                items: [
                  String.raw`**Ý 1:** Với $d = 11$: thử $p = 3 \Rightarrow 2^3 = 8 < 11 + 3 + 1 = 15$ (loại). Thử $p = 4 \Rightarrow 2^4 = 16 \ge 11 + 4 + 1 = 16$ (**thỏa dấu bằng!**) $\Rightarrow p_{\min} = 4$, tổng độ dài $M = 11 + 4 = 15$ bit.`,
                  String.raw`**Ý 2:** Với $d_{\min} = 5$: số bit lỗi phát hiện tối đa $= d_{\min} - 1 = 5 - 1 = 4$ bit; số bit lỗi sửa được tối đa $= \left\lfloor \frac{5 - 1}{2} \right\rfloor = 2$ bit.`,
                  'Kết hợp cả hai ý $\\Rightarrow$ chọn đáp án **A**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm điều kiện $2^p > d + p + 1$ (bỏ mất dấu bằng `=`) nên với $d = 11$ lại tăng nhầm lên $p = 5$ (đáp án B)! Điều kiện đúng có dấu bằng: $2^p \\ge d + p + 1$.',
              'Quên trừ $1$ trong công thức $d_{\\min} - 1$ nên chọn nhầm phát hiện $5$ lỗi (đáp án C).',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc công thức ràng buộc $2^p \\ge d + p + 1$ và các mốc nhanh: $p = 3 \\ (d \\le 4)$, $p = 4 \\ (d \\le 11)$, $p = 5 \\ (d \\le 26)$.',
          'Nhớ vị trí bit Parity là lũy thừa của $2$ ($1, 2, 4, 8, 16, \\dots$) đánh số từ $1$, từ trái sang phải.',
          'Thành thạo quy tắc "lấy $k$, bỏ $k$" (Cách 2 — Even Parity) và phân tích nhị phân vị trí (Cách 1 — lưu ý Slide 9–14 dùng Odd Parity).',
          'Tính nhanh Syndrome $\\text{pos} = \\sum 2^i k_i$ để định vị và sửa bit lỗi, đồng thời nhớ công thức khoảng cách Hamming $d_{\\min} - 1$ và $\\lfloor (d_{\\min}-1)/2 \\rfloor$.',
        ],
        flashcards: [
          {
            id: 'csc10008-c5-fc8',
            question: 'Công thức ràng buộc giữa số bit dữ liệu $d$ và số bit parity $p$ trong mã Hamming là gì?',
            answer:
              '$2^p \\ge d + p + 1$, với tổng độ dài từ mã $M = d + p$. Số $+1$ đại diện cho trạng thái syndrome $= 0$ (không có lỗi).',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-c5-fc9',
            question: 'Trong từ mã Hamming, các bit Parity được đặt ở những vị trí nào (tính từ 1)?',
            answer:
              'Tại tất cả các vị trí **lũy thừa của $2$**: $1, 2, 4, 8, 16, 32, \\dots$ ($2^0, 2^1, 2^2, \\dots$). Các vị trí còn lại ($3, 5, 6, 7, 9, 10, \\dots$) chứa bit dữ liệu.',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-c5-fc10',
            question: 'Quy tắc "lấy $k$, bỏ $k$" trong `HammingCode.pdf` Cách 2 xác định các vị trí mà bit $p_4$ kiểm tra như thế nào?',
            answer:
              'Bắt đầu từ vị trí $4$, **lấy $4$ bit rồi bỏ qua $4$ bit**: `4, 5, 6, 7`, bỏ `8, 9, 10, 11`, lấy `12, 13, 14, 15`, bỏ `16..19`, lấy `20, 21, 22, 23`, ...',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-c5-fc11',
            question: 'Với dữ liệu $8$ bit ($d = 8$), cần tối thiểu bao nhiêu bit Parity $p$ và tổng từ mã dài bao nhiêu bit?',
            answer:
              'Cần tối thiểu **$p = 4$ bit parity** (vì $2^3 = 8 < 8 + 3 + 1 = 12$ không thỏa, còn $2^4 = 16 \\ge 8 + 4 + 1 = 13$ thỏa). Tổng độ dài từ mã $M = 8 + 4 = 12$ bit.',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-c5-fc12',
            question: 'Khi giải mã Hamming(12,8), nếu chỉ phát hiện $p_2$ và $p_8$ sai còn $p_1$ và $p_4$ đúng thì lỗi nằm ở vị trí nào?',
            answer:
              'Vị trí bit lỗi $= 2 + 8 = \\mathbf{10}$ (bit dữ liệu $d_{10}$). Chỉ cần đảo ngược giá trị bit tại vị trí thứ $10$ từ trái sang phải.',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-c5-fc13',
            question: 'Khi giải mã Hamming, nếu chỉ có DUY NHẤT một bit parity (ví dụ chỉ $p_4$) báo lỗi thì điều đó có nghĩa là gì?',
            answer:
              'Nghĩa là $\\text{pos} = 4$: lỗi xảy ra tại **chính bản thân bit parity $p_4$** trong quá trình truyền, còn toàn bộ các bit dữ liệu đều không bị hỏng.',
            tag: 'Hamming Code',
          },
          {
            id: 'csc10008-c5-fc14',
            question: 'Bộ mã có khoảng cách Hamming tối thiểu $d_{\\min}$ phát hiện và sửa được tối đa bao nhiêu bit lỗi?',
            answer:
              'Phát hiện tối đa **$d_{\\min} - 1$** bit lỗi và sửa tối đa **$\\lfloor (d_{\\min} - 1)/2 \\rfloor$** bit lỗi. Mã Hamming chuẩn có $d_{\\min} = 3$ (phát hiện $2$, sửa $1$).',
            tag: 'Hamming Distance',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: Giao thức Đa truy cập (Multiple Access — MAC)
      // =========================================================================
      {
        id: 'CSC10008-c5-t3',
        title: '[Ngoài trọng tâm KTHP] Giao thức Đa truy cập (MAC): TDMA/FDMA/CDMA, ALOHA, CSMA/CD & CSMA/CA',
        summary:
          '[Ngoài trọng tâm KTHP — giữ đầy đủ theo MMT.pdf & Datalinklayer.pdf] Phân loại 3 nhóm giao thức đa truy cập trên kênh quảng bá: Phân chia kênh (TDMA, FDMA, CDMA Slide 75), Truy cập ngẫu nhiên (Pure/Slotted ALOHA, CSMA, CSMA/CD 14 bước Slide 66, Binary Exponential Backoff, điều kiện L/R >= 2d/s, CSMA/CA Wi-Fi 802.11 / RTS-CTS / Hidden Terminal) và Luân phiên (Polling, Token Passing).',
        keywords: [
          'multiple access',
          'mac',
          'đa truy cập',
          'tdma',
          'fdma',
          'cdma',
          'aloha',
          'slotted aloha',
          'pure aloha',
          'csma',
          'csma/cd',
          'csma/ca',
          'jam signal',
          'binary exponential backoff',
          'minimum frame size',
          'collision',
          'polling',
          'token passing',
          'hidden terminal',
          'rts/cts',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: '[Ngoài trọng tâm KTHP] Giao thức Đa truy cập (Phân chia kênh TDMA/FDMA/CDMA, Luân phiên Polling/Token Passing), Collision, CSMA/CD (L_min, Exponential Backoff), CSMA/CA (RTS/CTS, Hidden Terminal, Wi-Fi 802.11) & Pure/Slotted ALOHA chi tiết',
            content:
              String.raw`Theo phạm vi đề thi thử 80 câu KTHP (loại bỏ chi tiết 3 họ giao thức đa truy cập gồm **Phân chia kênh (TDMA/FDMA/CDMA)**, **Luân phiên (Polling/Token Passing)** và **Truy cập ngẫu nhiên**: **Collision / Collision Domain chi tiết**, **CSMA/CD ($L_{\min}$, Binary Exponential Backoff)**, **CSMA/CA (RTS/CTS, Hidden Terminal, chuẩn Wireless Wi-Fi 802.11)** và **Pure/Slotted ALOHA chi tiết**), toàn bộ nội dung Chủ đề 3 vẫn được **giữ nguyên 100%** theo ` +
              '`MMT.pdf` (tr. 29–32) và `Datalinklayer.pdf` để học đủ giáo trình. Khi ôn tập cho đề 80 câu KTHP, hãy tập trung trọng điểm sang **Chủ đề 4 (Switch, Bridge, VLAN, địa chỉ MAC, Bảng CAM, ARP & Ethernet Frame)**.',
          },
          {
            type: 'bullets',
            title: '1. [Ngoài trọng tâm KTHP] Bài toán Đa truy cập (Multiple Access) & 3 nhóm giao thức chính',
            items: [
              '**Liên kết điểm–điểm (Point-to-point) vs Quảng bá (Broadcast):** Trên kênh quảng bá dùng chung (Ethernet bus/hub, Wi-Fi), nếu $\\ge 2$ nút cùng phát đồng thời sẽ xảy ra **đụng độ (Collision)** làm hỏng dữ liệu. Giao thức đa truy cập (MAC) điều phối cách các nút chia sẻ kênh truyền tốc độ $R$ bps.',
              '**Nhóm 1 — Phân chia kênh (Channel Partitioning):** Chia kênh thành các phần nhỏ (khe thời gian **TDMA**, băng tần **FDMA**, hoặc chuỗi mã trực giao **CDMA**). **Ưu điểm:** không bao giờ đụng độ, công bằng khi tải nặng. **Nhược điểm:** kém hiệu quả khi tải nhẹ (1 nút chỉ được tối đa $R/N$ dù các nút khác rỗi).',
              '**Nhóm 2 — Truy cập ngẫu nhiên (Random Access):** Không chia trước; nút có dữ liệu truyền ngay toàn tốc độ $R$; khi đụng độ thì chờ ngẫu nhiên rồi phát lại (**ALOHA, CSMA, CSMA/CD, CSMA/CA**). Hiệu quả cao khi tải nhẹ, nhưng suy giảm do đụng độ khi tải quá nặng.',
              '**Nhóm 3 — Luân phiên (Taking Turns):** Kết hợp ưu điểm hai nhóm trên: **Polling** (nút chủ Master lần lượt mời nút tớ — có polling overhead và single point of failure tại Master) và **Token Passing** (truyền thẻ bài vòng tròn giữa các nút — có token overhead và mất thẻ bài/hỏng nút làm ngưng mạng).',
            ],
          },
          {
            type: 'formula',
            title: '2. [Ngoài trọng tâm KTHP] Công thức CDMA (`Datalinklayer.pdf` Slide 75) & Hiệu suất ALOHA / CSMA/CD',
            formula: String.raw`\begin{aligned}
\text{CDMA Encode / Decode: } & Z_{i,m} = d_i \cdot c_m, \qquad d_i = \frac{1}{M} \sum_{m=1}^{M} Z_{i,m} \cdot c_m \\
\text{Slotted ALOHA: } & E_{\max} = \frac{1}{e} \approx 0.37\ (37\%) \\
\text{Pure ALOHA: } & E_{\max} = \frac{1}{2e} \approx 0.18\ (18\%) \\
\text{CSMA/CD Min Frame: } & \frac{L}{R} \ge 2 \cdot \frac{d}{s} \iff L_{\min} = \frac{2 \cdot d \cdot R}{s} \\
\text{CSMA/CD Efficiency: } & E_{\text{CSMA/CD}} = \frac{1}{1 + 5 \cdot \frac{d_{\text{prop}}}{d_{\text{trans}}}}
\end{aligned}`,
            condition: String.raw`Trong CDMA: $d_i \in \{-1, +1\}$ (bit $0 \mapsto -1$, bit $1 \mapsto +1$), $c_m \in \{-1, +1\}$ là chuỗi chip trực giao dài $M$ ($M = 8$ trên Slide 75). Trong CSMA/CD: $L$ là kích thước frame (bit), $R$ là tốc độ truyền (bps), $d$ là khoảng cách lớn nhất (m), $s$ là tốc độ lan truyền tín hiệu (m/s).`,
          },
          {
            type: 'table',
            title: '3. [Ngoài trọng tâm KTHP] Bảng so sánh các giao thức Truy cập ngẫu nhiên (ALOHA, CSMA, CSMA/CD, CSMA/CA)',
            headers: ['Giao thức', 'Nghe kênh trước?', 'Phát hiện đụng độ?', 'Hiệu suất tối đa / Đặc điểm', 'Ứng dụng tiêu biểu'],
            rows: [
              [
                '**Pure ALOHA**',
                'Không',
                'Không (chờ timeout)',
                '$1/(2e) \\approx \\mathbf{18\\%}$ (khoảng dễ đụng độ $= 2 \\times$ frame time)',
                'Mạng vô tuyến cổ điển',
              ],
              [
                '**Slotted ALOHA**',
                'Không (phát đầu slot)',
                'Không',
                '$1/e \\approx \\mathbf{37\\%}$ (gấp đôi Pure ALOHA nhờ đồng bộ slot)',
                'Kênh điều khiển vệ tinh / di động',
              ],
              [
                '**CSMA**',
                'Có (*Listen before talk*)',
                'Không (vẫn truyền hết khung hỏng)',
                'Vẫn bị đụng độ do **độ trễ lan truyền $d_{\\text{prop}} > 0$**',
                'Nền tảng cho CSMA/CD và CSMA/CA',
              ],
              [
                '**CSMA/CD**',
                'Có',
                '**Có** (dừng sớm + phát **Jam signal** 48 bit)',
                'Backoff nhị phân $K \\in \\{0, \\dots, 2^{\\min(n,10)}-1\\}$; hủy sau 16 lần; cần $L/R \\ge 2d/s$',
                '**Ethernet có dây (IEEE 802.3)** (half-duplex)',
              ],
              [
                '**CSMA/CA**',
                'Có (kèm DIFS/backoff)',
                'Không (khó CD trên sóng vô tuyến)',
                'Tránh đụng độ bằng **ACK tầng 2** & bắt tay **RTS/CTS** chống **Hidden Terminal**',
                '**Wi-Fi (IEEE 802.11)**',
              ],
            ],
          },
          {
            type: 'diagram',
            title: '[Ngoài trọng tâm KTHP] Sơ đồ luồng 14 bước chuẩn của CSMA/CD (theo `Datalinklayer.pdf` Slide 66)',
            mermaid: `flowchart TD
    S1["1. Host muon truyen du lieu"] --> S2{"2. Kenh dang ban? (Carrier sensed)"}
    S2 -->|Yes| S2
    S2 -->|No| S3["3-4. Dong goi frame va bat dau truyen"]
    S3 --> S5{"5. Phat hien dung do? (Collision)"}
    S5 -->|No| S6{"6-7. Tiep tuc truyen: Da xong chua?"}
    S6 -->|No| S5
    S6 -->|Yes| S8["8. Truyen hoan tat thanh cong"]
    S5 -->|Yes| S9["9-10. Phat Jam signal va Attempts = Attempts + 1"]
    S9 --> S11{"11. Attempts > Gioi han (16)?"}
    S11 -->|Yes| S12["12. Qua nhieu dung do -> Huy truyen (Abort)"]
    S11 -->|No| S13["13-14. Tinh Binary Exponential Backoff va cho t us"]
    S13 --> S2`,
          },
          {
            type: 'bullets',
            title: '4. [Ngoài trọng tâm KTHP] Chi tiết Binary Exponential Backoff trong CSMA/CD & Lý do Wi-Fi 802.11 dùng CSMA/CA',
            items: [
              '**Thuật toán Binary Exponential Backoff (Ethernet 802.3):** Sau lần đụng độ thứ $n$ liên tiếp của cùng một frame, NIC chọn ngẫu nhiên một số nguyên $K$ đều trong tập $\\{0, 1, 2, \\dots, 2^m - 1\\}$ với **$m = \\min(n, 10)$**. Sau đó NIC chờ đúng $K \\times 512$ **bit-times** (với Ethernet $10\\text{ Mbps}$, $512\\text{ bit-times} = 51.2\\ \\mu\\text{s}$) rồi mới quay lại cảm nhận kênh. Nếu đụng độ vượt quá **$16$ lần**, NIC hủy truyền (abort) và báo lỗi lên tầng trên.',
              '**Vì sao Wi-Fi (802.11) dùng CSMA/CA thay vì CSMA/CD?** (1) Công suất tín hiệu phát mạnh gấp hàng nghìn lần tín hiệu thu tại ăng-ten nên nút phát không thể đồng thời nghe được tín hiệu đụng độ từ nút khác; (2) Tồn tại **bài toán nút ẩn (Hidden Terminal Problem)**: trạm A và C cùng nằm trong tầm phủ sóng của Access Point B nhưng A và C không nghe thấy nhau $\\Rightarrow$ dùng **RTS/CTS** (*Request to Send / Clear to Send*) và **ACK** tầng 2 để tránh đụng độ.',
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao trong CSMA đã "nghe trước khi nói" mà vẫn đụng độ?',
              content: String.raw`[Gợi ý tư duy] Hãy tưởng tượng hai người đứng cách nhau $500$ mét trong bóng tối. Người A lắng nghe thấy im lặng nên cất tiếng nói lúc $t = 0$. Trước khi âm thanh của A kịp truyền tới B (mất thời gian lan truyền $d_{\text{prop}}$), người B lắng nghe ở thời điểm $t < d_{\text{prop}}$ vẫn thấy im lặng nên cũng cất tiếng nói! Chính **độ trễ lan truyền $d_{\text{prop}} > 0$** tạo ra cửa sổ mù gây đụng độ.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hiểu ngay bản chất điều kiện $L/R \\ge 2 d / s$ của CSMA/CD!',
              content: String.raw`[Gợi ý tư duy] Giả sử A và B ở hai đầu xa nhất của cáp (cách nhau $d$). A phát lúc $t = 0$; ngay sát lúc bit đầu của A sắp chạm tới B ($t = d/s - \varepsilon$), B vẫn thấy kênh rỗi và bắt đầu phát $\Rightarrow$ đụng độ xảy ra tại B, rồi sóng đụng độ chạy ngược từ B về A mất thêm $d/s$ nữa (tổng cộng **$2d/s = \text{RTT}$**). Nếu khung của A quá ngắn ($L/R < 2d/s$), A đã **phát xong và quên mất khung đó** trước khi sóng đụng độ kịp quay về $\Rightarrow$ A tưởng gửi thành công! Vì vậy Ethernet $10\text{ Mbps}$ bắt buộc khung tối thiểu dài **$64\text{ bytes} = 512\text{ bits}$**!`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Kiểm chứng phép giải mã CDMA khi 2 trạm truyền đồng thời (`Datalinklayer.pdf` Slide 75)',
              items: [
                String.raw`Giả sử Trạm 1 dùng mã $c_1 = (1, 1, 1, -1, 1, -1, -1, -1)$ ($M = 8$, đúng ví dụ Slide 75) gửi bit $0 \mapsto d_1 = -1$; Trạm 2 dùng mã trực giao $c_2 = (1, -1, 1, 1, 1, -1, 1, 1)$ (tích vô hướng $c_1 \cdot c_2 = 1 - 1 + 1 - 1 + 1 + 1 - 1 - 1 = 0$) gửi bit $1 \mapsto d_2 = +1$.`,
                String.raw`Tín hiệu riêng của từng trạm: $Z^{(1)} = d_1 c_1 = (-1, -1, -1, 1, -1, 1, 1, 1)$ và $Z^{(2)} = d_2 c_2 = (1, -1, 1, 1, 1, -1, 1, 1)$.`,
                String.raw`Tín hiệu cộng gộp trên môi trường truyền: $S = Z^{(1)} + Z^{(2)} = (0, -2, 0, 2, 0, 0, 2, 2)$.`,
                String.raw`Bên nhận muốn tách dữ liệu của Trạm 1 chỉ cần nhân tích vô hướng $S$ với $c_1$ rồi chia $M = 8$: $$d_1 = \frac{1}{8}\bigl(0\cdot 1 + (-2)\cdot 1 + 0\cdot 1 + 2\cdot(-1) + 0\cdot 1 + 0\cdot(-1) + 2\cdot(-1) + 2\cdot(-1)\bigr) = \frac{-8}{8} = -1$$ Tín hiệu Trạm 2 tự triệt tiêu hoàn toàn do tính trực giao!`,
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho tốc độ $R$, khoảng cách tối đa $d$, vận tốc lan truyền $s$ và hỏi kích thước frame tối thiểu $L_{\\min}$ trong CSMA/CD.',
              method: 'Tính ngay $L_{\\min} = \\frac{2 \\cdot d \\cdot R}{s}$ (đơn vị bit), rồi chia $8$ nếu đề hỏi theo byte!',
              note: 'Nhớ hệ số **$2$** (đi và về = RTT) và đổi thống nhất đơn vị: $1\\text{ Mbps} = 10^6\\text{ bps}$, $1\\text{ byte} = 8\\text{ bits}$.',
            },
            {
              signal: 'Đề hỏi tập giá trị $K$ sau lần đụng độ thứ $n$ trong Ethernet Binary Exponential Backoff.',
              method: 'Chọn $K \\in \\{0, 1, \\dots, 2^{\\min(n, 10)} - 1\\}$ (tổng cộng $2^{\\min(n, 10)}$ khả năng); tối đa $16$ lần đụng độ thì hủy.',
              note: 'Bẫy cực phổ biến: khi $n = 11$ hoặc $n = 12$, số mũ vẫn bị chặn ở $10$ ($\\max K = 1023$), KHÔNG lấy $2^{12} - 1$!',
            },
            {
              signal: 'Đề hỏi so sánh nhanh hiệu suất cực đại giữa Pure ALOHA và Slotted ALOHA.',
              method: 'Pure ALOHA $= 1/(2e) \\approx 18\\%$; Slotted ALOHA $= 1/e \\approx 37\\%$ (gấp đúng $2$ lần Pure ALOHA).',
              note: 'Mẹo nhớ: "Slotted" gọn gàng hơn nên hiệu suất gấp đôi "Pure" ($37\\%$ vs $18\\%$).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c5-ex8',
            title: String.raw`[Ngoài trọng tâm KTHP] Tính kích thước khung tối thiểu $L_{\min}$ trong mạng CSMA/CD`,
            difficulty: 'medium',
            problem: String.raw`Một mạng LAN dùng giao thức CSMA/CD có tốc độ truyền $R = 100\text{ Mbps}$, khoảng cách tối đa giữa hai trạm là $d = 1000\text{ m}$ và tốc độ lan truyền tín hiệu trên cáp là $s = 2 \times 10^8\text{ m/s}$. Kích thước khung tối thiểu $L_{\min}$ để đảm bảo phát hiện đụng độ thành công là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$500\text{ bits}$ ($62.5\text{ bytes}$)`, isCorrect: false },
              { label: 'B', text: String.raw`$1000\text{ bits}$ ($125\text{ bytes}$)`, isCorrect: true },
              { label: 'C', text: String.raw`$512\text{ bits}$ ($64\text{ bytes}$)`, isCorrect: false },
              { label: 'D', text: String.raw`$2000\text{ bits}$ ($250\text{ bytes}$)`, isCorrect: false },
            ],
            thinkingSteps: [
              'Tính thời gian lan truyền một chiều $d_{\\text{prop}} = d / s$.',
              'Điều kiện phát hiện đụng độ CSMA/CD đòi hỏi thời gian truyền khung $d_{\\text{trans}} = L/R \\ge 2 \\cdot d_{\\text{prop}}$.',
              'Suy ra $L_{\\min} = 2 \\cdot d_{\\text{prop}} \\cdot R$ (bit) rồi chia $8$ để đổi sang byte.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng điều kiện khung tối thiểu CSMA/CD',
                formula: String.raw`\begin{aligned}
d_{\text{prop}} &= \frac{d}{s} = \frac{1000}{2 \times 10^8} = 5 \times 10^{-6}\text{ s} = 5\ \mu\text{s} \\
\frac{L_{\min}}{R} &= 2 \cdot d_{\text{prop}} = 10\ \mu\text{s} = 10^{-5}\text{ s} \\
L_{\min} &= 10^{-5} \times (100 \times 10^6) = 1000\text{ bits} = \frac{1000}{8} = 125\text{ bytes}
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: 'Kích thước khung tối thiểu là **$1000\\text{ bits}$ ($125\\text{ bytes}$)**. Chọn đáp án **B**.',
              },
            ],
            pitfalls: [
              'Quên nhân $2$ trong $2 \\cdot d/s$ sẽ ra nhầm $500\\text{ bits}$ (đáp án A)!',
              'Học vẹt con số "$64\\text{ bytes}$" của Ethernet $10\\text{ Mbps}$ mà không tính lại theo thông số $R, d, s$ đề cho (bẫy đáp án C)!',
            ],
          },
          {
            id: 'csc10008-c5-ex9',
            title: '[Ngoài trọng tâm KTHP] Tính thời gian chờ Binary Exponential Backoff trong Ethernet CSMA/CD',
            difficulty: 'medium',
            problem: String.raw`Trên mạng Ethernet $10\text{ Mbps}$ (mỗi slot time $= 512\text{ bit-times} = 51.2\ \mu\text{s}$), một card mạng liên tiếp gặp đụng độ khi truyền cùng một frame. Hỏi:
- Sau lần đụng độ thứ **$n = 3$**, tập các giá trị $K$ có thể chọn và thời gian chờ tối đa là bao nhiêu?
- Sau lần đụng độ thứ **$n = 12$**, giá trị $K$ tối đa có thể chọn là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$n = 3$: $K \in \{0, \dots, 7\}$, chờ tối đa $358.4\ \mu\text{s}$; $n = 12$: $K_{\max} = 1023$.`, isCorrect: true },
              { label: 'B', text: String.raw`$n = 3$: $K \in \{0, \dots, 8\}$, chờ tối đa $409.6\ \mu\text{s}$; $n = 12$: $K_{\max} = 4095$.`, isCorrect: false },
              { label: 'C', text: String.raw`$n = 3$: $K \in \{0, \dots, 7\}$, chờ tối đa $358.4\ \mu\text{s}$; $n = 12$: $K_{\max} = 4095$.`, isCorrect: false },
              { label: 'D', text: String.raw`$n = 3$: $K \in \{1, \dots, 8\}$, chờ tối đa $409.6\ \mu\text{s}$; $n = 12$: hủy truyền (abort).`, isCorrect: false },
            ],
            thinkingSteps: [
              'Nhớ công thức Binary Exponential Backoff: $K \\in \\{0, 1, \\dots, 2^m - 1\\}$ với $m = \\min(n, 10)$ và chỉ hủy truyền (abort) khi $n > 16$ (sau lần thứ 16).',
              'Với $n = 3$: $m = 3 \\Rightarrow K \\in \\{0, \\dots, 7\\}$, chờ tối đa $7 \\times 51.2\\ \\mu\\text{s}$.',
              'Với $n = 12$: $m = \\min(12, 10) = 10 \\Rightarrow K_{\\max} = 2^{10} - 1 = 1023$.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Tính chi tiết cho $n = 3$ và $n = 12$',
                items: [
                  String.raw`**Tại $n = 3$:** $m = \min(3, 10) = 3 \Rightarrow K \in \{0, 1, 2, 3, 4, 5, 6, 7\}$. Thời gian chờ tối đa $= 7 \times 51.2\ \mu\text{s} = \mathbf{358.4\ \mu\text{s}}$.`,
                  String.raw`**Tại $n = 12$:** Do $12 \le 16$ nên chưa hủy truyền; số mũ bị chặn trần tại $10$: $m = \min(12, 10) = 10 \Rightarrow K_{\max} = 2^{10} - 1 = \mathbf{1023}$.`,
                  'Chọn đáp án **A**.',
                ],
              },
            ],
            pitfalls: [
              'Quên trừ $1$ nên tưởng $K$ chạy tới $2^3 = 8$ (thực tế có $8$ giá trị bắt đầu từ $0$ là $0 \\dots 7$, nên $K_{\\max} = 7$!).',
              'Quên giới hạn chặn trần $m = \\min(n, 10)$ nên tại $n = 12$ tính nhầm $2^{12} - 1 = 4095$ (bẫy đáp án C).',
            ],
          },
          {
            id: 'csc10008-c5-ex10',
            title: '[Ngoài trọng tâm KTHP] Mã hóa & Giải mã tín hiệu CDMA (`Datalinklayer.pdf` Slide 75)',
            difficulty: 'medium',
            problem: String.raw`Theo mô hình CDMA trên ` + '`Datalinklayer.pdf`' + String.raw` Slide 75, một trạm được gán chuỗi mã chip độ dài $M = 8$ là $c = (1, 1, 1, -1, 1, -1, -1, -1)$. Khi trạm này truyền bit ` + '`0`' + String.raw` (biểu diễn bởi $d_i = -1$), chuỗi tín hiệu phát ra $Z_{i,m} = d_i \cdot c_m$ là gì và công thức giải mã $d_i$ ở bên nhận là công thức nào?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$Z = (1, 1, 1, -1, 1, -1, -1, -1)$ và $d_i = \sum Z_{i,m} \cdot c_m$`, isCorrect: false },
              { label: 'B', text: String.raw`$Z = (-1, -1, -1, 1, -1, 1, 1, 1)$ và $d_i = \frac{1}{M}\sum Z_{i,m} \cdot c_m$`, isCorrect: true },
              { label: 'C', text: String.raw`$Z = (-1, -1, -1, 1, -1, 1, 1, 1)$ và $d_i = \sum (Z_{i,m} + c_m) / M$`, isCorrect: false },
              { label: 'D', text: String.raw`$Z = (0, 0, 0, 0, 0, 0, 0, 0)$ và $d_i = \frac{1}{M}\sum Z_{i,m} \cdot c_m$`, isCorrect: false },
            ],
            thinkingSteps: [
              'Trong CDMA, bit `0` được ánh xạ sang mức $-1$ (KHÔNG phải $0$!), bit `1` ánh xạ sang $+1$.',
              'Nhân từng thành phần của $c$ với $d_i = -1$ để đổi toàn bộ dấu của chuỗi chip.',
              'Kiểm tra công thức giải mã theo Slide 75: $d_i = (\\sum Z_{i,m} \\cdot c_m) / M$.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Tính mã hóa và kiểm chứng giải mã',
                items: [
                  String.raw`**Mã hóa:** Với $d_i = -1$, ta tính $Z_{i,m} = (-1) \cdot c_m \Rightarrow Z = (-1, -1, -1, 1, -1, 1, 1, 1)$ (khớp hoàn toàn nửa trái đồ thị Slide 75!).`,
                  String.raw`**Kiểm chứng giải mã:** $$d_i = \frac{1}{8}\sum_{m=1}^{8} Z_{i,m} \cdot c_m = \frac{(-1)(1) + (-1)(1) + (-1)(1) + (1)(-1) + (-1)(1) + (1)(-1) + (1)(-1) + (1)(-1)}{8} = \frac{-8}{8} = -1$$`,
                  'Thu lại đúng $d_i = -1$ (bit `0`). Chọn đáp án **B**.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm bit `0` thành số $0$ khiến tín hiệu phát ra toàn $0$ (đáp án D) — nếu phát toàn $0$ bên nhận sẽ không phân biệt được giữa "gửi bit 0" và "trạm im lặng không phát"!',
              'Quên chia cho $M$ ở công thức giải mã (đáp án A).',
            ],
          },
          {
            id: 'csc10008-c5-ex11',
            title: '[Ngoài trọng tâm KTHP] So sánh hiệu suất cực đại ALOHA & Tính hiệu suất CSMA/CD',
            difficulty: 'basic',
            problem: String.raw`Cho một mạng LAN chạy CSMA/CD có thời gian lan truyền tối đa $d_{\text{prop}} = 10\ \mu\text{s}$ và thời gian truyền một frame là $d_{\text{trans}} = 50\ \mu\text{s}$. Hiệu suất xấp xỉ của CSMA/CD và tỉ số hiệu suất cực đại giữa Slotted ALOHA so với Pure ALOHA lần lượt là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$E_{\text{CSMA/CD}} = 50\%$; Slotted ALOHA gấp $2$ lần Pure ALOHA ($37\%$ vs $18\%$).`, isCorrect: true },
              { label: 'B', text: String.raw`$E_{\text{CSMA/CD}} = 83.3\%$; Slotted ALOHA gấp $2$ lần Pure ALOHA ($37\%$ vs $18\%$).`, isCorrect: false },
              { label: 'C', text: String.raw`$E_{\text{CSMA/CD}} = 50\%$; Pure ALOHA gấp $2$ lần Slotted ALOHA ($37\%$ vs $18\%$).`, isCorrect: false },
              { label: 'D', text: String.raw`$E_{\text{CSMA/CD}} = 20\%$; Slotted ALOHA bằng Pure ALOHA ($37\%$).`, isCorrect: false },
            ],
            thinkingSteps: [
              'Thay $d_{\\text{prop}} = 10\\ \\mu\\text{s}$ và $d_{\\text{trans}} = 50\\ \\mu\\text{s}$ vào công thức $E = \\frac{1}{1 + 5 \\cdot (d_{\\text{prop}} / d_{\\text{trans}})}$.',
              'Nhớ: Slotted ALOHA ($1/e \\approx 37\\%$) luôn cao gấp đôi Pure ALOHA ($1/(2e) \\approx 18\\%$).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Thay số vào công thức hiệu suất CSMA/CD',
                formula: String.raw`E_{\text{CSMA/CD}} = \frac{1}{1 + 5 \cdot \frac{d_{\text{prop}}}{d_{\text{trans}}}} = \frac{1}{1 + 5 \cdot \frac{10}{50}} = \frac{1}{1 + 1} = 0.5 = 50\%`,
              },
              {
                type: 'text',
                title: 'Đối chiếu với ALOHA',
                content: String.raw`Hiệu suất cực đại của Slotted ALOHA là $1/e \approx 37\%$, gấp đôi Pure ALOHA ($1/(2e) \approx 18\%$). Chọn đáp án **A**.`,
              },
            ],
            pitfalls: [
              'Quên hệ số $5$ ở mẫu số của $E_{\\text{CSMA/CD}}$ sẽ tính nhầm thành $1/(1 + 0.2) = 83.3\\%$ (đáp án B)!',
              'Đảo ngược tỉ số giữa Pure ALOHA và Slotted ALOHA (đáp án C).',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt 3 nhóm MAC: Channel Partitioning (TDMA/FDMA/CDMA), Random Access (ALOHA/CSMA/CD/CA), Taking Turns (Polling/Token Passing).',
          'Thuộc hiệu suất cực đại Slotted ALOHA ($1/e \\approx 37\\%$) và Pure ALOHA ($1/(2e) \\approx 18\\%$).',
          'Thuộc quy trình CSMA/CD (Jam signal, Binary Exponential Backoff $K \\in \\{0, \\dots, 2^{\\min(n,10)}-1\\}$, abort sau 16 lần) và điều kiện $L/R \\ge 2d/s$.',
          'Giải thích được vì sao Wi-Fi 802.11 dùng CSMA/CA (RTS/CTS, ACK, bài toán Hidden Terminal) và áp dụng được công thức mã hóa/giải mã CDMA.',
        ],
        flashcards: [
          {
            id: 'csc10008-c5-fc15',
            question: 'Hiệu suất cực đại của Slotted ALOHA và Pure ALOHA lần lượt bằng bao nhiêu?',
            answer:
              'Slotted ALOHA: **$1/e \\approx 37\\%$** ($0.37$). Pure ALOHA: **$1/(2e) \\approx 18\\%$** ($0.18$), bằng đúng một nửa vì khoảng dễ đụng độ gấp đôi.',
            tag: 'ALOHA',
          },
          {
            id: 'csc10008-c5-fc16',
            question: 'Tại sao CSMA đã lắng nghe kênh rỗi trước khi truyền nhưng vẫn có thể xảy ra đụng độ?',
            answer:
              'Do **độ trễ lan truyền (propagation delay $d_{\\text{prop}} > 0$)**: hai nút cách xa nhau cùng lắng nghe thấy kênh rỗi và bắt đầu phát trước khi tín hiệu của nút kia kịp lan tới.',
            tag: 'CSMA',
          },
          {
            id: 'csc10008-c5-fc17',
            question: 'Trong CSMA/CD, khi phát hiện đụng độ, nút mạng làm gì ngay lập tức?',
            answer:
              'Dừng truyền dữ liệu sớm, phát **tín hiệu Jam (Jam signal, 48 bit)** để mọi nút trên đường truyền đều nhận biết có đụng độ, tăng biến đếm `Attempts` và tính thời gian chờ **Binary Exponential Backoff**.',
            tag: 'CSMA/CD',
          },
          {
            id: 'csc10008-c5-fc18',
            question: 'Điều kiện để CSMA/CD chắc chắn phát hiện được đụng độ trước khi phát xong frame là gì?',
            answer:
              'Thời gian truyền khung phải lớn hơn hoặc bằng thời gian lan truyền đi–về (RTT): **$L/R \\ge 2 \\cdot d/s$**, hay $L_{\\min} = 2 d R / s$.',
            tag: 'CSMA/CD',
          },
          {
            id: 'csc10008-c5-fc19',
            question: 'Trong Binary Exponential Backoff của Ethernet, sau lần đụng độ thứ $n$, tập chọn $K$ là gì và sau bao nhiêu lần thì hủy truyền?',
            answer:
              '$K \\in \\{0, 1, \\dots, 2^{\\min(n, 10)} - 1\\}$ (chờ $K \\times 512$ bit-times). Sau **$16$ lần** đụng độ liên tiếp, NIC hủy truyền (abort) và báo lỗi.',
            tag: 'CSMA/CD',
          },
          {
            id: 'csc10008-c5-fc20',
            question: 'Vì sao Wi-Fi (IEEE 802.11) sử dụng CSMA/CA thay vì CSMA/CD?',
            answer:
              'Vì trên kênh không dây: (1) tín hiệu phát mạnh hơn rất nhiều so với tín hiệu thu nên không thể vừa phát vừa nghe đụng độ; (2) tồn tại **bài toán nút ẩn (Hidden Terminal Problem)**. Do đó Wi-Fi tránh đụng độ bằng DIFS/backoff, ACK tầng 2 và tùy chọn **RTS/CTS**.',
            tag: 'CSMA/CA',
          },
          {
            id: 'csc10008-c5-fc21',
            question: 'Nhược điểm chung của hai giao thức Taking Turns (Polling và Token Passing) là gì?',
            answer:
              'Cả hai đều có chi phí phụ (polling overhead / token overhead), độ trễ chờ lượt, và đều có **điểm lỗi đơn (single point of failure)**: Master hỏng trong Polling hoặc mất token/hỏng một nút trong Token Passing có thể làm tê liệt toàn mạng.',
            tag: 'Taking Turns',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: MAC, ARP, Ethernet (802.3), Switch, VLAN & Day in the Life
      // =========================================================================
      {
        id: 'CSC10008-c5-t4',
        title: 'Trọng tâm MAC, ARP, Ethernet Frame, Switch (Bảng CAM & 3 chế độ), Bridge, VLAN (802.1Q) & "A Day in the Life"',
        summary:
          'Trọng tâm KTHP về Địa chỉ MAC (48-bit) vs IP, giao thức ARP & ARP Caching (`Datalinklayer.pdf` Slide 63), cấu trúc Ethernet Frame (thứ tự `Dest MAC` trước `Src MAC`, EtherType), Bảng CAM (`Content Addressable Memory`: `MAC–Port`, tự học/lọc/chuyển tiếp/phát tràn/chống lặp), 3 chế độ chuyển mạch của Switch (`Store-and-forward`, `Cut-through 14B`, `Fragment-free 64B`), Bridge (`MMT.pdf` tr. 38–39), Switch L2 vs Switch L3 / VLAN 802.1Q tách Broadcast Domain, chuỗi "A Day in the Life" và bảng chuẩn cáp vật lý [Ngoài trọng tâm KTHP].',
        keywords: [
          'mac address',
          'địa chỉ mac',
          'arp',
          'arp request',
          'arp reply',
          'arp caching',
          'default gateway',
          'ethernet',
          '802.3',
          'preamble',
          'ethertype',
          '0x0800',
          '0x0806',
          '0x8100',
          '0x86dd',
          '10base-t',
          '100base-tx',
          '1000base-t',
          'switch',
          'bridge',
          'bảng cam',
          'content addressable memory',
          'store-and-forward',
          'cut-through',
          'fragment-free',
          'self-learning',
          'flooding',
          'filtering',
          'forwarding',
          'loop avoidance',
          'switch layer 3',
          'vlan',
          '802.1q',
          'broadcast domain',
          'a day in the life',
          'dhcp',
          'dns',
          'http',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Trọng tâm đặc biệt KTHP 80 câu: Switch, Bridge, VLAN, MAC, Bảng CAM & ARP · [Ngoài trọng tâm KTHP] Chuẩn cáp vật lý & NIC',
            content:
              '- **✓ Trọng tâm KTHP 80 câu:** Địa chỉ **MAC (48-bit)**, **ARP**, cấu trúc **Ethernet Frame** (EtherType `0x0800 / 0x0806 / 0x8100 / 0x86DD`, lý do `Dest MAC` đứng trước `Src MAC`), **Bảng CAM (`Content Addressable Memory`)** (`MAC–Port`, tự học/lọc/chuyển tiếp/phát tràn/chống lặp), **3 chế độ chuyển mạch của Switch** (`Store-and-forward`, `Cut-through 14B`, `Fragment-free 64B`), **Bridge** (`MMT.pdf` tr. 38–39), **Switch L2 vs Switch L3 / VLAN (IEEE 802.1Q) tách Broadcast Domain** và chuỗi `DHCP → ARP → DNS → TCP → HTTP`.\n' +
              '- **× `[Ngoài trọng tâm KTHP]` (vẫn giữ đủ theo `Datalinklayer.pdf`, KHÔNG ra trong đề 80 câu):** Phần cứng **NIC**, bảng **chuẩn cáp vật lý Ethernet** (`10/100/1000BASE`, cáp quang/cáp đồng trục/UTP/STP — Mục 4) và chi tiết **Collision Domain**.',
          },
          {
            type: 'table',
            title: '1. So sánh Địa chỉ MAC (Tầng 2) và Địa chỉ IP (Tầng 3)',
            headers: ['Tiêu chí', 'Địa chỉ MAC (Physical / LAN Address)', 'Địa chỉ IP (Logical / IPv4 Address)'],
            rows: [
              ['**Độ dài & Biểu diễn**', '**48 bit (6 bytes)**, dạng thập lục phân (VD: `1A-2F-BB-76-09-AD`)', '**32 bit (4 bytes)**, dạng thập phân chấm (VD: `197.15.22.33`)'],
              ['**Cấu trúc**', '**Phẳng (Flat)**: 24 bit đầu OUI (IEEE cấp) + 24 bit sau do hãng NIC cấp', '**Phân cấp (Hierarchical)**: phần mạng (NetID) + phần máy (HostID)'],
              ['**Tính di động**', '**Di động (Portable)**: ghi cứng trong ROM của NIC, sang mạng khác không đổi', '**Không di động**: đổi sang subnet khác phải đổi IP mới'],
              ['**Phạm vi hoạt động**', 'Cục bộ trong cùng LAN — **thay đổi ở mỗi chặng (hop-by-hop)** qua Router', 'Đầu–cuối (**end-to-end**) từ nguồn tới đích (trừ khi qua NAT)'],
              ['**Địa chỉ Broadcast**', '`FF-FF-FF-FF-FF-FF` (48 bit `1`)', '`255.255.255.255` hoặc địa chỉ broadcast của subnet'],
            ],
          },
          {
            type: 'bullets',
            title: '2. Giao thức ARP (Address Resolution Protocol) & ARP Caching (`Datalinklayer.pdf` Slide 63)',
            items: [
              '**Vai trò:** Phân giải từ **địa chỉ IP đã biết $\\to$ địa chỉ MAC chưa biết** trong **cùng một mạng con (subnet)**. Hoạt động tự động (plug-and-play) nhờ bảng **ARP Table** lưu các bộ `<IP; MAC; TTL>` (TTL mặc định thường $\\approx 20$ phút).',
              '**ARP Caching (`Slide 63`):** Trước khi gửi, Host A (`197.15.22.33`, MAC `A.B.C.1.3.3`) tra ARP Table. Nếu đã có sẵn bản ghi của Host C (`A.B.C.7.3.5 - 197.15.22.126`), A đóng gói trực tiếp frame với `MAC Src = A.B.C.1.3.3`, `MAC Dst = A.B.C.7.3.5`, `IP Src = 197.15.22.33`, `IP Dst = 197.15.22.126` và gửi thẳng mà không cần hỏi lại.',
              '**Cơ chế hỏi–đáp ARP (khi chưa có trong cache):** (1) A gửi **ARP Request** dạng **Broadcast** (`MAC Dst = FF-FF-FF-FF-FF-FF`) cho mọi máy trong LAN; (2) Chỉ máy có IP đích trùng khớp gửi lại **ARP Reply** dạng **Unicast** chứa MAC của mình về cho A (không đi qua Router vì Router chặn broadcast tầng 2!).',
              '**Gửi gói tin sang Subnet khác (qua Default Gateway):** A nhận thấy IP đích B không thuộc cùng subnet $\\Rightarrow$ A dùng ARP để hỏi **MAC của Default Gateway (Router R)**, KHÔNG hỏi MAC của B! Khi qua Router R, Router gỡ frame cũ, tra bảng định tuyến, rồi đóng frame mới với `MAC Src = MAC cổng ra của R` và `MAC Dst = MAC của B (hoặc router kế tiếp)`, trong khi **`IP Src = IP(A)` và `IP Dst = IP(B)` GIỮ NGUYÊN!**',
            ],
          },
          {
            type: 'table',
            title: '3. Cấu trúc Ethernet Frame (`Datalinklayer.pdf` Slides 67–68)',
            headers: ['Trường (Field)', 'Kích thước', 'Chức năng & Chi tiết hay ra thi'],
            rows: [
              ['**Preamble (+ SFD/SOF)**', '**8 bytes** (7B + 1B)', '7 bytes `10101010` đồng bộ đồng hồ bên gửi/nhận + 1 byte **SOF/SFD** `10101011` báo hiệu bắt đầu frame.'],
              ['**Dest. Address**', '**6 bytes**', 'Địa chỉ MAC 48-bit của NIC nhận chặng kế tiếp (hoặc `FF-FF-FF-FF-FF-FF`).'],
              ['**Src. Address**', '**6 bytes**', 'Địa chỉ MAC 48-bit của NIC gửi frame.'],
              ['**Type (Ethernet II) / Length (802.3)**', '**2 bytes**', 'Chỉ định giao thức tầng trên (**EtherType Slide 68**): `0x0800` = **IPv4**, `0x0806` = **ARP**, `0x8035` = RARP, `0x8100` = **IEEE 802.1Q VLAN**, `0x86DD` = **IPv6**, `0x8847/8848` = MPLS.'],
              ['**Data + Pad**', '**46 – 1500 bytes**', 'Dữ liệu tầng trên (MTU $= 1500\\text{ B}$). Nếu Data $< 46\\text{ B}$ phải đệm **Pad** đủ $46\\text{ B}$ để tổng khung (không tính Preamble) đạt tối thiểu **$64\\text{ bytes}$** (tối đa **$1518\\text{ bytes}$**).'],
              ['**CRC / Checksum (FCS)**', '**4 bytes**', 'Mã kiểm tra lỗi **CRC-32**; sai CRC thì NIC hủy frame lặng lẽ (Ethernet không kết nối, không tin cậy, không ACK).'],
            ],
          },
          {
            type: 'table',
            title: '4. [Ngoài trọng tâm KTHP] Tổng hợp các chuẩn cáp vật lý Ethernet (Đồng trục, UTP/STP, Cáp quang — `Datalinklayer.pdf` Slides 70–73)',
            headers: ['Chuẩn Ethernet', 'Tốc độ', 'Đồ hình / Phương tiện truyền (Medium)', 'Chiều dài cáp tối đa', 'Chế độ / Ghi chú'],
            rows: [
              ['**10BASE5**', '10 Mbps', 'Bus — Cáp đồng trục dày (*Thick coaxial*)', '**500 m**', 'Half-duplex'],
              ['**10BASE2**', '10 Mbps', 'Bus — Cáp đồng trục mỏng (*Thin coaxial*)', '**185 m**', 'Half-duplex'],
              ['**10BASE-T**', '10 Mbps', 'Star — Cáp xoắn đôi **CAT3 UTP**', '**100 m**', 'Half hoặc Full-duplex'],
              ['**100BASE-TX**', '100 Mbps', 'Star — Cáp xoắn đôi **CAT5 UTP**', '**100 m**', 'Fast Ethernet'],
              ['**100BASE-FX**', '100 Mbps', 'Cáp quang đa mode (*MMF 62.5/125*)', '**412 m**', 'Fast Ethernet quang'],
              ['**1000BASE-SX**', '1 Gbps', 'Cáp quang (*Fiber optics*)', '**550 m**', 'Gigabit Ethernet'],
              ['**1000BASE-LX**', '1 Gbps', 'Cáp quang (*Fiber optics*)', '**5000 m**', 'Gigabit đường dài'],
              ['**1000BASE-CX**', '1 Gbps', 'Cáp xoắn đôi có bọc chống nhiễu (**STP**)', '**25 m**', 'Kết nối ngắn trong tủ rack'],
              ['**1000BASE-T**', '1 Gbps', 'Cáp xoắn đôi **Cat 5 UTP**', '**100 m**', 'Gigabit phổ biến trên cáp đồng'],
            ],
            content:
              '*Ghi chú phạm vi:* Toàn bộ chi tiết cáp vật lý (đồng trục, UTP/STP, cáp quang) & phần cứng NIC thuộc **`[Ngoài trọng tâm KTHP]`** (giữ nguyên để đủ học liệu `Datalinklayer.pdf`).',
          },
          {
            type: 'table',
            title: '5. So sánh Thiết bị Mạng Trọng tâm KTHP: Hub vs Bridge vs Switch L2 vs Switch L3 / VLAN vs Router (`MMT.pdf` tr. 38–40 & `Thietbimang.pdf`)',
            headers: ['Tiêu chí', 'Hub (L1)', 'Bridge (L2 — `MMT.pdf` tr. 38–39)', 'Switch L2 (L2 — `MMT.pdf` tr. 39)', 'Router / Switch L3 / VLAN'],
            rows: [
              ['**Tầng OSI**', 'Tầng 1 (Physical)', '**Tầng 2 (Data Link)**', '**Tầng 2 (Data Link)**', '**Tầng 3 (Network)** *(riêng VLAN là L2 tách BD)*'],
              ['**Cơ chế bảng & chuyển tiếp**', 'Không có bảng; phát lại bit ra **mọi cổng** (half-duplex)', 'Nối **2 nhánh vật lý**; bảng **`MAC – Port`** (tự động hoặc thủ công); hủy frame cùng nhánh, chuyển frame khác nhánh', 'Bridge nhiều cổng, **full-duplex**; duy trì **Bảng CAM (`MAC – Port`)**, tự học & chuyển đúng cổng đích', 'Router/Switch L3 định tuyến theo **IP**; VLAN 802.1Q gắn tag `0x8100` cô lập từng LAN ảo'],
              ['**Giới hạn / Năng lực đặc trưng**', 'Chia sẻ băng thông, kém bảo mật', 'Chậm & đắt hơn Repeater; **KHÔNG có khả năng tìm đường đi tối ưu** khi có nhiều đường đi', 'Tự học (`self-learning`), lọc/chuyển tiếp (`filtering/forwarding`), phát tràn (`flooding`), chống lặp (`loop avoidance`)', 'Tìm đường đi tối ưu (Router); Switch L3 vừa chuyển mạch nhanh vừa định tuyến giữa các VLAN'],
              ['**Broadcast Domain (Trọng tâm KTHP)**', 'Chung **1** Broadcast Domain', 'Chung **1** Broadcast Domain', 'Mặc định chung **1** Broadcast Domain (**chỉ tách khi chia VLAN 802.1Q**!)', '**PHÂN TÁCH Broadcast Domain** (chặn gói ARP Broadcast giữa các mạng/VLAN)'],
              ['**Collision Domain `[Ngoài KTHP]`**', 'Chung **1** CD (mở rộng CD)', 'Phân tách CD (mỗi nhánh 1 CD)', 'Phân tách CD (mỗi cổng 1 CD; full-duplex không đụng độ)', 'Phân tách CD (mỗi cổng 1 CD)'],
            ],
          },
          {
            type: 'bullets',
            title: '6. Trọng tâm KTHP: Bảng CAM, Bridge (`MMT.pdf` tr. 38–39), Switch L2 vs L3 & VLAN (IEEE 802.1Q)',
            items: [
              '**Bảng CAM (`Content Addressable Memory` — `MMT.pdf` tr. 39):** Bộ nhớ tra cứu theo nội dung cực nhanh trong Switch, lưu ánh xạ **`MAC – Port`** (kèm bộ đếm thời gian sống `TTL`) để gửi frame chính xác tới đúng cổng của máy nhận. Vận hành theo 4 cơ chế cốt lõi: **(1) Tự học (`self-learning`)** — ghi nhận `(Src MAC, Ingress Port)` từ mọi frame đến (*plug-and-play*); **(2) Lọc & Chuyển tiếp (`filtering / forwarding`)** — tra `Dest MAC` trong bảng CAM: nếu đích nằm ở **cùng cổng vào $p$** thì **lọc/hủy (`filtering`)**, nếu đích nằm ở **cổng khác $q$** thì **chuyển tiếp (`forwarding`)** ra duy nhất cổng $q$; **(3) Phát tràn (`flooding`)** — khi `Dest MAC` **chưa có trong bảng CAM** hoặc là **Broadcast (`FF:FF:FF:FF:FF:FF`)**, đẩy frame ra **tất cả các cổng trừ cổng vào**; **(4) Chống lặp (`loop avoidance` / tránh loop)** — ngăn bão khung khi mạng Switch có đường vòng vật lý (như STP).',
              '**Bridge (`MMT.pdf` tr. 38–39):** Thiết bị tầng 2 dùng để **nối kết 2 nhánh mạng vật lý** (cho phép mở rộng cùng một mạng logic với nhiều kiểu chạy cáp khác nhau và tách mạng để giảm lưu lượng). Bridge duy trì bảng **`MAC – Port`** (khởi tạo và cập nhật **tự động hoặc thủ công**): nếu trạm nhận **cùng nhánh (segment)** với trạm gửi thì **hủy frame**, ngược lại chuyển sang nhánh đích. *Nhược điểm:* chậm hơn và đắt hơn Repeater do phải xử lý frame, và **không có khả năng tìm đường đi tối ưu** khi có nhiều đường đi (chỉ Router tầng 3 mới làm được).',
              '**Switch Layer 2 vs Switch Layer 3 & VLAN (IEEE 802.1Q — `MMT.pdf` tr. 39–40 & `Thietbimang.pdf` tr. 15):** Switch L2 bản chất là *Bridge nhiều cổng hỗ trợ full-duplex*, nhưng mặc định mọi cổng vẫn chung **1 Broadcast Domain**. Để **tách Broadcast Domain**, có 2 cách chuẩn: **(a) Chia VLAN (IEEE 802.1Q)** trên Switch L2 — gom các cổng thành nhiều mạng LAN ảo độc lập; các cổng **Trunk** nối giữa các Switch chèn thêm **4-byte 802.1Q tag** vào Ethernet header (gồm 2-byte `TPID = 0x8100` như trên `Slide 68` và 12-bit `VLAN ID`), nhờ đó gói Broadcast (như ARP Request) của VLAN 10 tuyệt đối không lọt sang VLAN 20; **(b) Dùng Switch Layer 3 (hoặc Router)** — Switch được bổ sung khả năng định tuyến tầng 3 (dùng trong mạng doanh nghiệp lớn), vừa chuyển mạch tốc độ phần cứng vừa **định tuyến giữa các VLAN / tách Broadcast Domain**.',
            ],
          },
          {
            type: 'table',
            title: 'Bảng so sánh 3 chế độ chuyển mạch của Switch (`MMT.pdf` tr. 33 & tr. 39)',
            headers: ['Chế độ chuyển mạch', 'Số byte đọc trước khi đẩy đi', 'Kiểm tra lỗi (CRC)?', 'Ưu / Nhược điểm & Bẫy trắc nghiệm'],
            rows: [
              ['**1. `Store-and-forward`** *(Chuyển mạch đầy đủ)*', '**Toàn bộ frame** (đọc hết rồi mới chuyển)', '**Có** (kiểm tra đủ CRC-32 & Type; sai là hủy)', 'Đảm bảo **chính xác cao nhất**, loại bỏ hoàn toàn frame lỗi; độ trễ cao nhất trong 3 chế độ.'],
              ['**2. `Cut-through`** *(Chuyển mạch nhanh)*', '**14 bytes đầu tiên** (`8B Preamble/SOF` + `6B Dest MAC`)', '**KHÔNG** (đẩy đi ngay khi đọc xong `Dest MAC`)', '**Độ trễ thấp nhất**, nhưng có thể chuyển tiếp cả frame hỏng CRC! **Giải thích bẫy kinh điển (`MMT.pdf` tr. 33 & 39):** chính vì `Cut-through` nên trong Ethernet Frame, **`Dest MAC` bắt buộc đứng TRƯỚC `Src MAC`** (ngược với TCP `Src Port → Dst Port` và IP `Src IP → Dst IP`)!'],
              ['**3. `Fragment-free`** *(Đọc một phần khung)*', '**64 bytes đầu tiên** (kích thước tối thiểu của Ethernet frame)', 'Kiểm tra một phần (lọc mảnh lỗi `< 64B`)', 'Cân bằng giữa tốc độ của `Cut-through` và độ tin cậy: loại bỏ hầu hết các khung cụt/mảnh lỗi (runt frames) xuất hiện trong 64 byte đầu.'],
            ],
          },
          {
            type: 'diagram',
            title: '7. Tổng hợp "A Day in the Life of a Web Page Request" (`Linkandlayers.pdf` Slides 6-96 đến 6-101)',
            mermaid: `sequenceDiagram
    autonumber
    participant Laptop
    participant Switch
    participant Router as Default Gateway / DHCP
    participant DNS as Local DNS Server
    participant Web as Google Web (64.233.169.105)
    Note over Laptop: Cam day mang LAN lan dau (chua co IP, ARP/DNS cache rong)
    Laptop->>Router: 1. DHCP DORA (UDP 67/68, Broadcast) -> Nhan IP, Mask, Gateway IP, DNS IP
    Note over Switch: Switch tu hoc MAC cua Laptop tu frame DHCP!
    Laptop->>Router: 2. ARP Request (Broadcast) -> ARP Reply (Unicast): Lay MAC Default Gateway
    Laptop->>DNS: 3. DNS Query (UDP 53, MAC Dst = Gateway): www.google.com -> 64.233.169.105
    Laptop->>Web: 4. TCP 3-Way Handshake (SYN / SYN-ACK / ACK qua Comcast 68.80.0.0/13)
    Laptop->>Web: 5. HTTP GET Request -> HTTP Reply (Hien thi trang web Google!)`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc bất biến: IP như địa chỉ nhà, MAC như người giao hàng từng chặng!',
              content:
                '[Gợi ý tư duy] Khi bạn gửi bưu kiện từ TP.HCM ra Hà Nội, **địa chỉ IP nguồn & đích** giống như tên và địa chỉ người gửi/nhận in cố định trên thùng hàng (đi hết tuyến vẫn giữ nguyên). Còn **địa chỉ MAC nguồn & đích** giống như biển số xe tải ở từng trạm trung chuyển (Router): tới mỗi trạm, hàng được bốc sang xe tải mới nên MAC nguồn & MAC đích **đổi mới hoàn toàn qua mỗi Router**, còn qua **Switch** thì KHÔNG đổi cả MAC lẫn IP!',
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Ngoài trọng tâm KTHP] [Gợi ý tư duy] Giải mã nhanh tên chuẩn Ethernet `10 Base T` (`Datalinklayer.pdf` Slide 70)',
              content:
                '[Gợi ý tư duy] Nhìn tên chuẩn là đọc ngay thông số: phần số đầu là **Tốc độ mạng** (`10`, `100`, `1000` Mbps); chữ `BASE` là **Kiểu truyền băng gốc (Baseband)**; ký tự cuối là **Loại cáp / cự ly** (`5` = cáp đồng trục dày 500m, `2` = cáp đồng trục mỏng ~185m, `T` = cáp xoắn đôi UTP 100m, `FX/SX/LX` = cáp quang Fiber, `CX` = cáp STP ngắn 25m).',
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Giải mã từng lớp đóng gói trong "A Day in the Life" (`Linkandlayers.pdf` Slides 6-100 & 6-101)',
              items: [
                '**Pha 1 — DHCP:** Máy mới khởi động chưa có IP nên phải gửi `DHCP Discover` với `Src IP = 0.0.0.0`, `Dst IP = 255.255.255.255`, `Dst MAC = FF-FF-FF-FF-FF-FF` (UDP 68 $\\to$ 67). Nhờ khung này, Switch tầng 2 tự học luôn `(MAC Laptop, port)`!',
                '**Pha 2 — ARP:** Có được IP Gateway và IP DNS từ DHCP ACK rồi, nhưng muốn gửi gói DNS ra ngoài subnet thì Laptop phải tạo frame tầng 2 gửi tới Router $\\Rightarrow$ buộc phải chạy **ARP Request** (broadcast) để biết MAC của Default Gateway.',
                '**Pha 3 — DNS:** Laptop đóng gói truy vấn `www.google.com` trong `UDP(53) -> IP(Dst = DNS) -> Eth(Dst MAC = Gateway)`. Router định tuyến qua mạng Comcast (`68.80.0.0/13`) và trả về IP của Google Web Server là `64.233.169.105`.',
                '**Pha 4 — TCP (`Slide 6-100`):** Laptop mở TCP socket tới `64.233.169.105:80`, gửi `TCP SYN` $\\to$ nhận `TCP SYN-ACK` $\\to$ trả `ACK` (hoàn tất bắt tay 3 bước).',
                '**Pha 5 — HTTP (`Slide 6-101`):** Gửi `HTTP GET` vào kết nối TCP đã thiết lập $\\to$ Google Web Server phản hồi `HTTP Reply` chứa nội dung HTML $\\to$ trình duyệt hiển thị trang web!',
              ],
            },
          ],
          patterns: [
            {
              signal: 'Đề cho sơ đồ `Host A — Switch — Router R — Host B` và hỏi MAC/IP ở từng đoạn dây.',
              method: '**Qua Switch:** cả IP và MAC đều KHÔNG đổi. **Qua Router:** `Src IP` & `Dst IP` giữ nguyên; `Src MAC` = MAC cổng ra của nút đang phát chặng đó, `Dst MAC` = MAC cổng vào của nút nhận kế tiếp!',
              note: 'Bẫy phổ biến nhất: đặt `Dst MAC = MAC của Host B` ngay trên chặng `A -> Router R`! Sai vì A và B khác subnet!',
            },
            {
              signal: 'Đề hỏi Switch tự học địa chỉ MAC từ trường nào của frame đến?',
              method: 'Switch **LUÔN học từ `Source MAC`** (địa chỉ nguồn) và **tra cứu chuyển tiếp bằng `Destination MAC`** (địa chỉ đích)!',
              note: 'Đừng bao giờ nhầm học từ `Dest MAC`!',
            },
            {
              signal: '[Ngoài trọng tâm KTHP] Đề hỏi thiết bị nào chia Collision Domain (ngoài trọng tâm KTHP), thiết bị nào chia Broadcast Domain (trọng tâm KTHP).',
              method: '**Hub:** không chia cái nào; **Switch:** chia Collision Domain, KHÔNG chia Broadcast Domain (trừ khi bật VLAN); **Router:** chia CẢ HAI.',
              note: 'Cực kỳ hay xuất hiện trong đề trắc nghiệm lý thuyết HCMUS.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'csc10008-c5-ex12',
            title: 'Truy vết địa chỉ MAC & IP khi gửi gói tin qua Router (Khác Subnet)',
            difficulty: 'medium',
            problem:
              'Host A (`IP: 10.0.1.2, MAC: AA-AA`) gửi một gói tin IP sang Host B (`IP: 10.0.2.5, MAC: BB-BB`) ở subnet khác thông qua Router R có hai cổng: cổng trái nối với LAN của A (`IP: 10.0.1.1, MAC: R1-R1`) và cổng phải nối với LAN của B (`IP: 10.0.2.1, MAC: R2-R2`). Bộ địa chỉ `(Src MAC, Dst MAC, Src IP, Dst IP)` trên chặng 1 (A $\\to$ R) và chặng 2 (R $\\to$ B) lần lượt là gì?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Chặng 1: `(AA-AA, BB-BB, 10.0.1.2, 10.0.2.5)`; Chặng 2: `(R2-R2, BB-BB, 10.0.2.1, 10.0.2.5)`.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Chặng 1: `(AA-AA, R1-R1, 10.0.1.2, 10.0.2.5)`; Chặng 2: `(R2-R2, BB-BB, 10.0.1.2, 10.0.2.5)`.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Chặng 1: `(AA-AA, R1-R1, 10.0.1.2, 10.0.1.1)`; Chặng 2: `(R2-R2, BB-BB, 10.0.2.1, 10.0.2.5)`.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Chặng 1: `(AA-AA, R2-R2, 10.0.1.2, 10.0.2.5)`; Chặng 2: `(R1-R1, BB-BB, 10.0.1.2, 10.0.2.5)`.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra IP nguồn & IP đích: vì không có NAT, `Src IP = 10.0.1.2` và `Dst IP = 10.0.2.5` **GIỮ NGUYÊN** trên cả hai chặng (loại ngay đáp án A và C!).',
              'Xét chặng 1 (A $\\to$ R): A phát frame lên LAN trái để tới Default Gateway R $\\Rightarrow$ `Src MAC = AA-AA`, `Dst MAC = R1-R1` (MAC cổng trái của R).',
              'Xét chặng 2 (R $\\to$ B): R đẩy frame ra cổng phải tới B $\\Rightarrow$ `Src MAC = R2-R2`, `Dst MAC = BB-BB`.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng địa chỉ Header tầng 2 (MAC) và tầng 3 (IP) trên từng chặng',
                headers: ['Chặng truyền', 'Src MAC', 'Dst MAC', 'Src IP', 'Dst IP'],
                rows: [
                  ['Chặng 1: Host A $\\to$ Router R', '`AA-AA`', '`R1-R1` (cổng trái R)', '`10.0.1.2`', '`10.0.2.5`'],
                  ['Chặng 2: Router R $\\to$ Host B', '`R2-R2` (cổng phải R)', '`BB-BB`', '`10.0.1.2`', '`10.0.2.5`'],
                ],
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: 'MAC đổi mới ở từng chặng còn IP giữ nguyên đầu–cuối. Chọn đáp án **B**.',
              },
            ],
            pitfalls: [
              'Nhầm lẫn đặt `Dst IP` ở chặng 1 thành IP của Default Gateway `10.0.1.1` (đáp án C) — nếu làm vậy Router tưởng gói tin gửi cho chính mình chứ không chuyển tiếp tới B!',
              'Đặt nhầm `Dst MAC = BB-BB` ở chặng 1 (đáp án A) — Host A không bao giờ biết được MAC của B ở subnet khác vì ARP không đi qua Router.',
            ],
          },
          {
            id: 'csc10008-c5-ex13',
            title: 'Truy vết bảng Switch Self-Learning (Flooding vs Forwarding)',
            difficulty: 'medium',
            problem: String.raw`Một Ethernet Switch $4$ cổng nối với các máy: A (cổng $1$), B (cổng $2$), C (cổng $3$), D (cổng $4$). Ban đầu **Switch Table rỗng**. Xét chuỗi $4$ frame được gửi theo thứ tự thời gian:
1. A gửi B
2. B gửi A
3. C gửi A
4. A gửi D

Khẳng định nào sau đây mô tả **ĐÚNG** hoạt động chuyển tiếp của Switch cho $4$ frame trên?`,
            mcqOptions: [
              {
                label: 'A',
                text: '(1) Flood ra cổng 2,3,4; (2) Forward ra cổng 1; (3) Forward ra cổng 1; (4) Flood ra cổng 2,3,4.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: '(1) Flood ra cổng 2,3,4; (2) Flood ra cổng 1,3,4; (3) Forward ra cổng 1; (4) Forward ra cổng 4.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: '(1) Forward ra cổng 2; (2) Forward ra cổng 1; (3) Forward ra cổng 1; (4) Flood ra cổng 2,3,4.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: '(1) Flood ra cổng 2,3,4; (2) Forward ra cổng 1; (3) Flood ra cổng 1,2,4; (4) Flood ra cổng 2,3,4.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Quy tắc cốt lõi ở mỗi frame đến: **Bước 1: Học `(Src MAC, cổng vào)`**; **Bước 2: Tra `Dst MAC`** — có rồi thì Forward đúng 1 cổng, chưa có thì Flood ra mọi cổng trừ cổng vào.',
              'Chú ý máy D chưa từng gửi frame nào nên đến bước (4), Switch vẫn CHƯA biết cổng của D!',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng truy vết Switch Table sau từng frame',
                headers: ['Frame', 'Cổng vào', 'Switch học được', 'Tra `Dst MAC`', 'Hành động chuyển tiếp', 'Switch Table hiện tại'],
                rows: [
                  ['1. A $\\to$ B', '1', '`(A, 1)`', 'Chưa có B', '**Flood** ra cổng `2, 3, 4`', '`{A:1}`'],
                  ['2. B $\\to$ A', '2', '`(B, 2)`', 'Đã có `(A, 1)`', '**Forward** ra riêng cổng `1`', '`{A:1, B:2}`'],
                  ['3. C $\\to$ A', '3', '`(C, 3)`', 'Đã có `(A, 1)`', '**Forward** ra riêng cổng `1`', '`{A:1, B:2, C:3}`'],
                  ['4. A $\\to$ D', '1', 'Làm mới `(A, 1)`', 'Chưa có D', '**Flood** ra cổng `2, 3, 4`', '`{A:1, B:2, C:3}`'],
                ],
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: 'Chọn đáp án **A**.',
              },
            ],
            pitfalls: [
              'Tưởng rằng sau khi A gửi B ở bước 1 và B nhận được thì Switch đã biết cổng của B — SAI! Switch chỉ học được `(B, 2)` ở bước 2 khi **B đóng vai trò người gửi (`Src MAC = B`)**.',
              'Quên trừ cổng vào khi Flooding (nói nhầm Flood ra cả 4 cổng `1, 2, 3, 4`).',
            ],
          },
          {
            id: 'csc10008-c5-ex13b',
            title: 'Trọng tâm KTHP: Bảng CAM, 3 chế độ Switch (`Cut-through 14B`), Bridge (`MMT.pdf` tr. 38–39) & VLAN 802.1Q',
            difficulty: 'medium',
            problem:
              'Theo `MMT.pdf` (tr. 33, 38–40) và `Thietbimang.pdf`, phát biểu nào sau đây là **CHÍNH XÁC** khi so sánh Switch, Bảng CAM, Bridge và VLAN?',
            mcqOptions: [
              {
                label: 'A',
                text: 'Switch ở chế độ **Cut-through** đọc đủ toàn bộ frame và kiểm tra CRC-32 trước khi chuyển tiếp nên loại bỏ được 100% frame lỗi.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: '**Bridge** nối 2 nhánh mạng vật lý, duy trì bảng `MAC – Port` (tự động/thủ công), hủy frame nếu đích ở cùng nhánh, nhưng **không có khả năng tìm đường đi tối ưu** khi có nhiều đường đi; **Switch** duy trì **Bảng CAM (`MAC – Port`)**, hỗ trợ `Cut-through` đọc **14 bytes đầu** (nên `Dest MAC` đứng trước `Src MAC`) và chỉ tách Broadcast Domain khi chia **VLAN (802.1Q)** hoặc dùng **Switch L3**.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Bảng **CAM (`Content Addressable Memory`)** của Switch L2 lưu ánh xạ `IP – Next Hop` và tự động chặn toàn bộ gói ARP Broadcast giữa các cổng cùng VLAN.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Chế độ **Fragment-free** chỉ đọc 6 bytes đầu tiên, còn trong khung Ethernet trường `Src MAC` đứng trước `Dest MAC` giống IPv4 và TCP.',
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              'Kiểm tra từng mệnh đề bám sát `MMT.pdf` tr. 33 & 38–40:',
              '- A sai: kiểm tra toàn bộ frame & CRC là **Store-and-forward**; **Cut-through** chỉ đọc 14 byte đầu nên KHÔNG phát hiện frame lỗi.',
              '- C sai kép: Bảng CAM lưu ánh xạ **`MAC – Port`** (không phải IP–Next Hop), và Switch L2 mặc định **flood** gói ARP Broadcast trong cùng VLAN!',
              '- D sai kép: **Fragment-free** đọc **64 bytes đầu** (không phải 6 bytes), và trong Ethernet Frame **`Dest MAC` đứng TRƯỚC `Src MAC`**!',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Kiểm chứng chi tiết từng phương án',
                items: [
                  '**Chọn B (Đúng 100%):** Hội tụ đủ 4 điểm vàng trong `MMT.pdf` tr. 33 & 38–40: (1) Bridge nối 2 nhánh vật lý, bảng `MAC–Port` tự động/thủ công, hủy frame cùng nhánh, không tìm đường tối ưu; (2) Switch dùng **Bảng CAM (`MAC–Port`)**; (3) `Cut-through` đọc **14 bytes đầu** (`8B Preamble/SOF + 6B Dest MAC`) giải thích vì sao `Dest MAC` đứng trước `Src MAC`; (4) Switch L2 tách Broadcast Domain nhờ **VLAN 802.1Q** (hoặc lên **Switch L3**).',
                  '**Loại A:** Đảo định nghĩa giữa `Store-and-forward` và `Cut-through`.',
                  '**Loại C:** Nhầm bảng CAM (`MAC – Port`) của Switch L2 với bảng định tuyến của Router L3.',
                  '**Loại D:** `Fragment-free` đọc **64 bytes đầu**; Ethernet đặt `Dest MAC` trước `Src MAC`.',
                ],
              },
            ],
            pitfalls: [
              'Nhầm con số 3 chế độ chuyển mạch: `Store-and-forward` = **toàn bộ frame**, `Cut-through` = **14 bytes đầu**, `Fragment-free` = **64 bytes đầu**!',
              'Quên rằng Switch L2 thông thường KHÔNG tách Broadcast Domain — chỉ **Router, Switch L3 hoặc Switch chia VLAN (802.1Q)** mới tách Broadcast Domain!',
            ],
          },
          {
            id: 'csc10008-c5-ex14',
            title: 'Cấu trúc Ethernet Frame, Trường Pad & EtherType (Kèm chuẩn cáp `100BASE-TX` [Ngoài trọng tâm KTHP])',
            difficulty: 'basic',
            problem: String.raw`Một host đóng gói bản tin **ARP** dài $28\text{ bytes}$ vào một khung Ethernet II chuẩn (không gắn thẻ VLAN). Hỏi trường **EtherType**, kích thước trường đệm **Pad** cần chèn thêm và chiều dài cáp tối đa của chuẩn **100BASE-TX** lần lượt là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`EtherType ` + '`0x0800`' + String.raw`, Pad $= 18\text{ bytes}$, cáp tối đa $185\text{ m}$.`, isCorrect: false },
              { label: 'B', text: String.raw`EtherType ` + '`0x0806`' + String.raw`, Pad $= 18\text{ bytes}$, cáp tối đa $100\text{ m}$.`, isCorrect: true },
              { label: 'C', text: String.raw`EtherType ` + '`0x0806`' + String.raw`, Pad $= 36\text{ bytes}$, cáp tối đa $100\text{ m}$.`, isCorrect: false },
              { label: 'D', text: String.raw`EtherType ` + '`0x8100`' + String.raw`, Pad $= 0\text{ bytes}$, cáp tối đa $500\text{ m}$.`, isCorrect: false },
            ],
            thinkingSteps: [
              'Tra bảng EtherType (`Datalinklayer.pdf` Slide 68): `0x0800` là IPv4, **`0x0806` là ARP**, `0x8100` là IEEE 802.1Q VLAN.',
              'Tính trường Pad: phần `Data + Pad` trong Ethernet frame phải đạt tối thiểu **$46\\text{ bytes}$** (để tổng khung $6+6+2+46+4 = 64\\text{ bytes}$, không tính Preamble 8B) $\\Rightarrow \\text{Pad} = 46 - 28 = 18\\text{ bytes}$.',
              'Tra bảng chuẩn Ethernet (`Slide 72`): `100BASE-TX` dùng cáp CAT5 UTP có chiều dài tối đa **$100\\text{ m}$**.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Kiểm chứng từng thông số theo `Datalinklayer.pdf` Slides 67, 68, 72',
                items: [
                  '**EtherType của ARP:** `0x0806` (Slide 68).',
                  '**Số byte đệm Pad:** Payload tối thiểu là $46\\text{ bytes}$, bản tin ARP dài $28\\text{ bytes} \\Rightarrow \\text{Pad} = 46 - 28 = \\mathbf{18\\text{ bytes}}$ (tổng khung không tính Preamble $= 14 + 28 + 18 + 4 = 64\\text{ bytes}$).',
                  '**Chuẩn `100BASE-TX` `[Ngoài trọng tâm KTHP]`:** CAT5 UTP, tối đa ' + String.raw`**$100\text{ m}$** (Slide 72). Chọn đáp án **B**.`,
                ],
              },
            ],
            pitfalls: [
              'Lấy nhầm $64 - 28 = 36\\text{ bytes}$ (đáp án C) vì quên trừ $18\\text{ bytes}$ header+trailer Ethernet (`6B Dest + 6B Src + 2B Type + 4B CRC = 18B`)!',
              'Nhầm lẫn EtherType của IPv4 (`0x0800`) với ARP (`0x0806`).',
            ],
          },
          {
            id: 'csc10008-c5-ex15',
            title: 'Thứ tự các giao thức trong "A Day in the Life of a Web Page Request" (`Linkandlayers.pdf`)',
            difficulty: 'basic',
            problem: String.raw`Một sinh viên mới bật laptop và cắm dây mạng LAN trường học lần đầu (chưa có IP, bảng ARP và bộ nhớ đệm DNS đều trống), sau đó mở trình duyệt gõ ` + '`http://www.google.com`' + String.raw`. Thứ tự xuất hiện **ĐÚNG** của các giao thức mạng để tải thành công trang web là gì?`,
            mcqOptions: [
              { label: 'A', text: '`ARP → DHCP → DNS → TCP → HTTP`', isCorrect: false },
              { label: 'B', text: '`DHCP → DNS → ARP → TCP → HTTP`', isCorrect: false },
              { label: 'C', text: '`DHCP → ARP → DNS → TCP → HTTP`', isCorrect: true },
              { label: 'D', text: '`DHCP → ARP → TCP → DNS → HTTP`', isCorrect: false },
            ],
            thinkingSteps: [
              'Chưa có IP thì không thể chạy ARP hay DNS trước $\\Rightarrow$ **DHCP** luôn phải chạy đầu tiên để xin IP của mình, IP Default Gateway và IP Local DNS Server.',
              'Có IP Local DNS Server rồi, nhưng trước khi gửi gói truy vấn DNS ra ngoài mạng con qua Gateway, laptop bắt buộc phải chạy **ARP** để tìm địa chỉ MAC của Default Gateway!',
              'Sau khi gửi được **DNS** lấy IP `64.233.169.105` của `www.google.com`, laptop mở kết nối **TCP** (3-way handshake, Slide 6-100) rồi mới gửi **HTTP** GET (Slide 6-101).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Chuỗi 5 pha chuẩn theo Kurose–Ross (`Linkandlayers.pdf` Slides 6-96 đến 6-101)',
                items: [
                  '**1. DHCP:** Xin IP cho laptop, Subnet mask, IP Default Gateway và IP Local DNS Server.',
                  '**2. ARP:** Phân giải IP Default Gateway $\\to$ MAC Default Gateway để đóng gói Ethernet frame đi ra ngoài LAN.',
                  '**3. DNS:** Phân giải tên miền `www.google.com` $\\to$ địa chỉ IP `64.233.169.105`.',
                  '**4. TCP:** Thiết lập kết nối bằng 3-way handshake (`SYN`, `SYN-ACK`, `ACK`) tới cổng `80` của web server.',
                  '**5. HTTP:** Gửi `HTTP GET` và nhận `HTTP Reply` chứa trang web. Chọn đáp án **C**.',
                ],
              },
            ],
            pitfalls: [
              'Bẫy cực tinh vi ở đáp án B (`DHCP → DNS → ARP`): nhiều bạn nghĩ phải phân giải tên miền trước rồi mới ARP, nhưng **không có MAC của Default Gateway (do ARP cung cấp) thì ngay cả gói tin DNS query cũng không thể đóng gói Ethernet frame rời khỏi laptop được!**',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt sắc bén địa chỉ MAC (48-bit, phẳng, di động, đổi qua từng Router) với địa chỉ IP (32-bit, phân cấp, giữ nguyên đầu–cuối).',
          'Hiểu rõ ARP Request (Broadcast) $\\to$ ARP Reply (Unicast), ARP Caching và vai trò Default Gateway khi gửi sang subnet khác.',
          String.raw`Thuộc kích thước các trường Ethernet Frame (Preamble 8B, **Dest MAC 6B → Src MAC 6B**, Type 2B, Data+Pad 46–1500B, CRC 4B $\to$ 64–1518B) và EtherType (` +
            '`0x0800`, `0x0806`, `0x8100`, `0x86DD`); lưu ý bảng chuẩn cáp 10/100/1000BASE là `[Ngoài trọng tâm KTHP]`.',
          'Thành thạo **Bảng CAM (`MAC–Port`)**, 4 chức năng Switch (`self-learning`, `filtering/forwarding`, `flooding`, `loop avoidance`), **3 chế độ chuyển mạch** (`Store-and-forward`, `Cut-through 14B`, `Fragment-free 64B`), **Bridge** (`MMT.pdf` tr. 38–39), **Switch L2 vs L3 / VLAN 802.1Q** và thứ tự 5 pha `DHCP → ARP → DNS → TCP → HTTP`.',
        ],
        flashcards: [
          {
            id: 'csc10008-c5-fc22',
            question: 'Địa chỉ MAC có độ dài bao nhiêu bit, cấu trúc thế nào và địa chỉ Broadcast tầng 2 là gì?',
            answer:
              'Dài **48 bit (6 bytes)**, cấu trúc **phẳng (flat)** gồm 24 bit OUI (IEEE cấp) + 24 bit NIC; ghi cứng trong ROM nên di động. Địa chỉ Broadcast là **`FF-FF-FF-FF-FF-FF`**.',
            tag: 'MAC Address',
          },
          {
            id: 'csc10008-c5-fc23',
            question: 'Bản tin ARP Request và ARP Reply được gửi theo phương thức nào (Broadcast hay Unicast)?',
            answer:
              '**ARP Request** gửi **Broadcast** (`MAC Dst = FF-FF-FF-FF-FF-FF`) tới toàn bộ LAN; **ARP Reply** gửi **Unicast** trả riêng về cho máy hỏi.',
            tag: 'ARP',
          },
          {
            id: 'csc10008-c5-fc24',
            question: 'Khi Host A gửi gói tin tới Host B ở subnet khác qua Router R, các trường `Src IP`, `Dst IP`, `Src MAC`, `Dst MAC` thay đổi ra sao?',
            answer:
              '**`Src IP` và `Dst IP` giữ nguyên** suốt hành trình (nếu không NAT). **`Src MAC` và `Dst MAC` thay đổi ở mỗi chặng** qua Router (trên chặng đầu `Dst MAC` là MAC cổng vào của Default Gateway R).',
            tag: 'ARP & Routing',
          },
          {
            id: 'csc10008-c5-fc25',
            question: 'Cho biết ý nghĩa các giá trị EtherType hay ra thi: `0x0800`, `0x0806`, `0x8100`, `0x86DD`?',
            answer:
              '`0x0800`: **IPv4**; `0x0806`: **ARP**; `0x8100`: **IEEE 802.1Q VLAN-tagged frame**; `0x86DD`: **IPv6**.',
            tag: 'Ethernet',
          },
          {
            id: 'csc10008-c5-fc26',
            question: 'Kích thước tối thiểu và tối đa của một Ethernet Frame chuẩn (không tính 8 bytes Preamble và không có VLAN tag) là bao nhiêu?',
            answer:
              'Tối thiểu **$64\\text{ bytes}$** (payload + pad $\\ge 46\\text{ B}$) và tối đa **$1518\\text{ bytes}$** (payload MTU $= 1500\\text{ B}$, cộng 18 bytes header+CRC). Có thêm VLAN 802.1Q tag (4B) thì tối đa $1522\\text{ B}$.',
            tag: 'Ethernet Frame',
          },
          {
            id: 'csc10008-c5-fc27',
            question: 'Ethernet Switch cập nhật bảng MAC (Self-learning) từ trường nào của frame đến, và khi nào thực hiện Flooding?',
            answer:
              'Switch luôn học từ **`Src MAC`** kèm cổng vào. Thực hiện **Flooding** (đẩy ra mọi cổng trừ cổng vào) khi **`Dst MAC` chưa có trong bảng** hoặc là địa chỉ Broadcast `FF-FF-FF-FF-FF-FF`.',
            tag: 'Switch',
          },
          {
            id: 'csc10008-c5-fc28',
            question: '[Ngoài trọng tâm KTHP] So sánh nhanh phạm vi chia Collision Domain (ngoài KTHP) và Broadcast Domain (trọng tâm KTHP) của Hub, Switch và Router?',
            answer:
              '**Hub:** không chia miền nào. **Switch:** chia nhỏ **Collision Domain** (mỗi cổng 1 miền, full-duplex không đụng độ), nhưng mặc định vẫn chung **1 Broadcast Domain** (chỉ tách khi chia **VLAN 802.1Q**). **Router:** chia nhỏ **cả hai**.',
            tag: 'Switch vs Router [CD: Ngoài KTHP]',
          },
          {
            id: 'csc10008-c5-fc29',
            question: 'Trong kịch bản "A Day in the Life of a Web Page Request", thứ tự chuẩn xác 5 giao thức diễn ra khi máy mới cắm vào LAN truy cập web là gì?',
            answer:
              '**`DHCP → ARP → DNS → TCP → HTTP`** (DHCP cấp IP/Gateway/DNS $\\to$ ARP tìm MAC Gateway $\\to$ DNS tìm IP web server $\\to$ TCP 3-way handshake $\\to$ HTTP GET/Reply).',
            tag: 'End-to-End',
          },
          {
            id: 'csc10008-c5-fc30',
            question: 'Bảng CAM (`Content Addressable Memory`) trong Switch lưu gì và Switch thực hiện 4 chức năng cốt lõi nào?',
            answer:
              'Bảng **CAM** lưu ánh xạ **`MAC – Port`** (kèm TTL). 4 chức năng: **(1) Tự học (`self-learning`)** từ `Src MAC`; **(2) Lọc/Chuyển tiếp (`filtering/forwarding`)** theo `Dest MAC`; **(3) Phát tràn (`flooding`)** khi chưa có đích hoặc Broadcast; **(4) Chống lặp (`loop avoidance`)**.',
            tag: 'Bảng CAM / Switch',
          },
          {
            id: 'csc10008-c5-fc31',
            question: 'Phân biệt 3 chế độ chuyển mạch của Switch (`Store-and-forward`, `Cut-through`, `Fragment-free`) và giải thích vì sao `Dest MAC` đứng trước `Src MAC`?',
            answer:
              '**`Store-and-forward`:** đọc hết frame + kiểm CRC (chính xác nhất). **`Cut-through`:** đọc **14 bytes đầu** (`8B Preamble + 6B Dest MAC`) đẩy đi ngay (nhanh nhất, không kiểm lỗi) — đây chính là lý do `Dest MAC` đứng **trước** `Src MAC`! **`Fragment-free`:** đọc **64 bytes đầu** để lọc khung cụt/lỗi.',
            tag: 'Switch Modes',
          },
          {
            id: 'csc10008-c5-fc32',
            question: 'Nêu đặc điểm của Bridge (`MMT.pdf` tr. 38–39) và cách phân biệt Switch L2 vs Switch L3 / VLAN (IEEE 802.1Q) về Broadcast Domain?',
            answer:
              '**Bridge (L2):** nối 2 nhánh vật lý, bảng `MAC–Port` tự động/thủ công, hủy frame nếu cùng nhánh, **không tìm được đường đi tối ưu**. **Switch L2** mặc định chung 1 Broadcast Domain; muốn tách Broadcast Domain phải chia **VLAN (IEEE 802.1Q, tag `0x8100`)** hoặc dùng **Switch L3** (bổ sung chức năng định tuyến IP) / **Router**.',
            tag: 'Bridge / VLAN / L3',
          },
        ],
      },
    ],
  },
];
