import type { MockExam } from '../../../types/exam';

export const phy00002Mid20212024Exams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 — HK2 2023–2024 · Ca 2 (02/07/2024, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-19.png, page-20.png (CK 2324 2 / PHY00002)
  // Cấu trúc: 4 câu tự luận × 2.5 điểm = 10.0 điểm
  // =========================================================================
  {
    id: 'mock-PHY00002-2023-2024-hk2-c2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 2 (Ca 2) · 2023–2024 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 02/07/2024 (Ca 2: 9h55)',
    yearLabel: 'Đề thi thật · HK2 2023–2024 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 2 năm học 2023–2024 (Ca 2: 9h55, ngày 02/07/2024, Mã HP PHY00002)** — gồm **4 câu tự luận** ($4 \times 2.5 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** sử dụng tài liệu là **02 tờ A4 chép tay mực xanh** khi làm bài. Hằng số đề cho: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m}/\text{A}$.`,
      String.raw`Lưu ý học thuật: ở **Câu 1b**, lời văn gốc ghi "cung tròn $\pi/4$" nhưng **Hình 1b** vẽ rõ góc vuông $90^\circ$ ($\pi/2\ \text{rad}$); lời giải trình bày minh bạch cả hai trường hợp để đối chiếu.`,
      String.raw`Sau khi làm bài, nhấn **Nộp bài**, đối chiếu lời giải từng bước và tự tích chọn các mốc **Thang điểm chấm (Rubric)** để lưu kết quả luyện đề.`,
    ],
    questions: [
      {
        id: 'phy00002-2324hk2c2-q1',
        number: 1,
        section: 'Câu 1 (2.5 điểm) — Từ trường đoạn dây thẳng, cung tròn & Lực từ giữa hai dòng song song',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một đoạn dây kim loại dẫn điện thẳng có chiều dài $l = \sqrt{2}\ \text{m}$, mang dòng điện $I_1 = 1\ \text{A}$. Biết điểm $A$ cách trung điểm của đoạn dây một đoạn $a = \dfrac{\sqrt{2}}{2}\ \text{m}$.

*(Mô tả Hình 1 gốc: **Hình 1a** vẽ đoạn dây thẳng nằm ngang dài $l = \sqrt{2}\ \text{m}$, dòng $I_1$ chạy từ trái sang phải, điểm $A$ nằm trên trung trực phía trên dây một đoạn $a = \frac{\sqrt{2}}{2}\ \text{m}$. **Hình 1b** nối tiếp đầu bên phải của đoạn dây thẳng số 1 với cung tròn số 2 tâm $A$ hướng ngược chiều kim đồng hồ lên trên, trên hình vẽ đánh dấu góc vuông $90^\circ$ tại tâm $A$. **Hình 1c** vẽ đoạn dây số 3 cùng chiều dài $l$, song song phía trên đoạn số 1 và đi qua $A$, mang dòng $I_2 = 2I_1$ cùng chạy từ trái sang phải.)*

a) Từ **hình 1a**, hãy xác định chiều và độ lớn của vec-tơ cảm ứng từ do dòng điện $I_1$ sinh ra tại điểm $A$?
b) Người ta nối dài đoạn dây số 1 với đoạn dây số 2 (có hình dạng là một cung tròn $\pi/4$, tâm tại $A$), như **hình 1b**. Xác định chiều và độ lớn của vec-tơ cảm ứng từ tổng cộng tại điểm $A$ do cả hai đoạn dây sinh ra?
c) Trong trường hợp một đoạn dây số 3, đi qua điểm $A$, có cùng kích thước với đoạn dây số 1, chạy song song với đoạn số 1, nhưng mang dòng điện $I_2 = 2I_1$, như **hình 1c**. Xác định lực từ tương tác giữa hai dòng điện này (đẩy hay hút)? Tính độ lớn lực tương tác từ này?`,
        promptFigure: {
          src: '/figures/phy00002/c3-biot-savart-straight.svg',
          alt: 'Sơ đồ định luật Biot-Savart tính cảm ứng từ do đoạn dây thẳng hữu hạn gây ra tại điểm A',
          title: String.raw`Câu (a) — Cảm ứng từ của đoạn dây thẳng hữu hạn theo định luật Biot–Savart`,
          caption: String.raw`Sơ đồ tham khảo khoảng cách vuông góc và các góc nhìn hai đầu đoạn dây thẳng khi tính cảm ứng từ tại $A$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định đúng góc $\theta_1 = \theta_2 = 45^\circ$, áp dụng Biot–Savart tính $B_1 = 2.0 \times 10^{-7}\ \text{T}$ và chiều hướng ra ngoài ($\odot$)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính đúng bán kính cung tròn $R = \sqrt{a^2 + (l/2)^2} = 1\ \text{m}$ và xác định $\vec{B}_2 \odot$ cùng chiều $\vec{B}_1$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính đúng $B_2$ và $B_{\Sigma} = B_1 + B_2$: theo Hình 1b ($90^\circ$) ra $3.571 \times 10^{-7}\ \text{T}$ (hoặc theo chữ $\pi/4$ ra $2.785 \times 10^{-7}\ \text{T}$)`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Kết luận hai dòng song song cùng chiều **hút nhau** và tính đúng lực từ chuẩn $F = \frac{\mu_0 I_1 I_2 l}{2\pi a} = 8.0 \times 10^{-7}\ \text{N}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Điểm $A$ nằm trên trung trực nên hai nửa đoạn dây dài $l/2 = \frac{\sqrt{2}}{2}\ \text{m} = a$, lập thành hai tam giác vuông cân $\implies \theta_1 = \theta_2 = 45^\circ$. Dùng quy tắc nắm tay phải cho dòng $I_1$ sang phải thấy $\vec{B}_1$ hướng ra khỏi mặt phẳng hình vẽ ($\odot$).`,
          String.raw`Câu (b): Vì đầu phải của đoạn dây số 1 nối liền với cung tròn tâm $A$, bán kính cung là cạnh huyền $R = \sqrt{a^2 + (l/2)^2} = 1\ \text{m}$. Kiểm tra chiều dòng $I_1$ trên cung (ngược chiều kim đồng hồ quanh $A$) $\implies \vec{B}_2 \odot$ cùng chiều $\vec{B}_1$. Phải chú ý sai lệch gốc giữa chữ ($\pi/4$) và hình vẽ ($90^\circ = \pi/2$).`,
          String.raw`Câu (c): Hai dòng điện song song cùng chiều luôn **hút nhau**. Ở bậc Vật lý đại cương HCMUS, công thức chuẩn cho lực tương tác trên đoạn dài $l$ là $F = \frac{\mu_0 I_1 I_2 l}{2\pi a}$ (từ trường dây dài); nên ghi thêm chú thích so sánh với bài toán đoạn hữu hạn để chặt chẽ.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Cảm ứng từ $\vec{B}_1$ do đoạn dây thẳng số 1 tại $A$`,
            formula: String.raw`\begin{aligned}
\frac{l}{2} &= \frac{\sqrt{2}}{2}\ \text{m} = a \implies \tan\theta_1 = \tan\theta_2 = \frac{l/2}{a} = 1 \implies \theta_1 = \theta_2 = 45^\circ \\
B_1 &= \frac{\mu_0 I_1}{4\pi a}\left(\sin\theta_1 + \sin\theta_2\right) = \frac{4\pi \times 10^{-7} \cdot 1}{4\pi \cdot (\sqrt{2}/2)}\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\right) \\
&= \frac{10^{-7}}{\sqrt{2}/2} \cdot \sqrt{2} = 2.0 \times 10^{-7}\ \text{T}
\end{aligned}`,
            condition: String.raw`Theo quy tắc nắm tay phải (dòng $I_1$ sang phải, $A$ ở phía trên dây): $\vec{B}_1$ vuông góc với mặt phẳng hình vẽ, hướng **từ trong ra ngoài** ($\odot$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cảm ứng từ tổng cộng tại $A$ (xử lý sai lệch Hình 1b vs. lời văn)`,
            formula: String.raw`\begin{aligned}
R &= \sqrt{a^2 + \left(\frac{l}{2}\right)^2} = \sqrt{\left(\frac{\sqrt{2}}{2}\right)^2 + \left(\frac{\sqrt{2}}{2}\right)^2} = 1\ \text{m} \\
B_2(\varphi) &= \frac{\mu_0 I_1 \varphi}{4\pi R} = 10^{-7}\varphi\ (\text{T}) \\
\varphi = \frac{\pi}{2}:\quad B_2 &= \frac{\pi}{2}\times 10^{-7} \approx 1.571 \times 10^{-7}\ \text{T} \implies B_{\Sigma} = B_1 + B_2 = \left(2 + \frac{\pi}{2}\right)\times 10^{-7} \approx 3.571 \times 10^{-7}\ \text{T} \\
\varphi = \frac{\pi}{4}:\quad B_2 &= \frac{\pi}{4}\times 10^{-7} \approx 0.785 \times 10^{-7}\ \text{T} \implies B_{\Sigma} = B_1 + B_2 = \left(2 + \frac{\pi}{4}\right)\times 10^{-7} \approx 2.785 \times 10^{-7}\ \text{T}
\end{aligned}`,
            condition: String.raw`Cả hai trường hợp đều có $\vec{B}_{\Sigma}$ vuông góc mặt phẳng hình vẽ, hướng **từ trong ra ngoài** ($\odot$).`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: String.raw`Cảnh báo sai lệch trong đề thi gốc ở Câu 1b`,
            content: String.raw`Lời văn đề gốc in *"cung tròn $\pi/4$"* ($45^\circ$), nhưng **Hình 1b** vẽ rõ ký hiệu góc vuông **$90^\circ$** ($\pi/2\ \text{rad}$) ở tâm $A$. Khi gặp bất nhất như vậy trong phòng thi, nên tính theo góc vẽ rõ trên hình ($90^\circ \implies 3.571 \times 10^{-7}\ \text{T}$) và ghi chú ngắn gọn kết quả theo chữ ($\pi/4 \implies 2.785 \times 10^{-7}\ \text{T}$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Lực từ tương tác giữa hai dòng điện song song`,
            formula: String.raw`\begin{aligned}
I_1 &= 1\ \text{A}, \qquad I_2 = 2I_1 = 2\ \text{A}, \qquad l = \sqrt{2}\ \text{m}, \qquad a = \frac{\sqrt{2}}{2}\ \text{m} \\
F &= \frac{\mu_0 I_1 I_2 l}{2\pi a} = \frac{4\pi \times 10^{-7} \cdot 1 \cdot 2 \cdot \sqrt{2}}{2\pi \cdot (\sqrt{2}/2)} = 8.0 \times 10^{-7}\ \text{N}
\end{aligned}`,
            condition: String.raw`Hai dòng điện chạy **cùng chiều** nên lực tương tác là **lực hút**. *(Ghi chú vật lý cho hai đoạn hữu hạn: nếu lấy xấp xỉ đều $F \approx I_2 l B_1 = 4\sqrt{2}\times 10^{-7} \approx 5.657 \times 10^{-7}\ \text{N}$; tích phân Biot–Savart chính xác cho hai đoạn dài $l$ đối diện là $F = \frac{\mu_0 I_1 I_2}{2\pi a}\left(\sqrt{a^2 + l^2} - a\right) = 4(\sqrt{5}-1)\times 10^{-7} \approx 4.944 \times 10^{-7}\ \text{N}$.)*`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-ampere-force-parallel.svg',
            alt: 'Sơ đồ lực tương tác từ giữa hai dòng điện thẳng song song',
            title: String.raw`Minh họa Câu (c) — Lực hút giữa hai dòng điện song song cùng chiều`,
            caption: String.raw`Hai dòng điện song song cùng chiều hút nhau với lực Ampère tỉ lệ thuận $I_1 I_2 l / a$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên tính bán kính cung tròn $R = \sqrt{a^2 + (l/2)^2} = 1\ \text{m}$ mà lấy nhầm $R = a = \frac{\sqrt{2}}{2}\ \text{m}$.`,
          String.raw`Dùng công thức dây thẳng dài vô hạn $B = \frac{\mu_0 I}{2\pi a}$ cho Câu 1a thay vì công thức đoạn hữu hạn có thừa số $(\sin 45^\circ + \sin 45^\circ)$.`,
          String.raw`Nhầm chiều lực tương tác: hai dòng điện song song cùng chiều thì **hút nhau**, ngược chiều mới đẩy nhau.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2023–2024 (Ca 2)',
      },
      {
        id: 'phy00002-2324hk2c2-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Giao thoa khe Young & Giao thoa màng mỏng',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`a) Ta bố trí thí nghiệm giao thoa khe Young sao cho khoảng cách giữa hai khe hẹp là $a = 0,1\ \text{mm}$; khoảng cách từ 2 khe tới màn quan sát giao thoa là $D = 100\ \text{cm}$. Chiếu ánh sáng đơn sắc có bước sóng $\lambda = 500\ \text{nm}$ vào 2 khe. Điểm $P$ trên màn có vị trí cách vân sáng trung tâm một đoạn $y = 2\ \text{cm}$. Điểm $P$ là vân sáng hay vân tối?

b) Một màng mỏng trong không khí có bề dày $t = 500\ \text{nm}$. Khi nhìn thẳng góc, màng mỏng phản xạ mạnh với ánh sáng đỏ có bước sóng $640\ \text{nm}$ và không phản xạ với ánh sáng xanh có bước sóng $400\ \text{nm}$.
  a. Xác định chiết suất của màng mỏng?
  b. Màng mỏng trên được phủ lên một lớp thuỷ tinh có chiết suất $1,75$. Hãy xác định các bước sóng trong vùng khả kiến được phản xạ mạnh nhất.`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa ánh sáng hai khe Young và vị trí vân trên màn',
          title: String.raw`Câu (a) — Thí nghiệm giao thoa ánh sáng qua hai khe Young`,
          caption: String.raw`Sơ đồ hai khe cách nhau $a$, màn cách $D$ và hệ vân sáng – tối đối xứng quanh vân trung tâm.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng khoảng vân $i = \frac{\lambda D}{a} = 5\ \text{mm}$, lập tỷ số $\frac{y}{i} = 4 \in \mathbb{Z}$ và kết luận $P$ là **vân sáng bậc 4**`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b.a): Viết đúng điều kiện cực đại $2nt = (k_1 + \frac{1}{2})\lambda_1$ và cực tiểu $2nt = k_2 \lambda_2$ cho màng trong không khí (đổi pha $\pi$ tại 1 mặt)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b.a): Giải tỷ số $\frac{k_1 + 1/2}{k_2} = \frac{5}{8} \implies k_1 = 2,\; k_2 = 4 \implies 2nt = 1600\ \text{nm} \implies n = 1.6$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b.b): Xác định $1 < 1.6 < 1.75$ (đổi pha $\pi$ ở cả 2 mặt $\implies$ cực đại $2nt = m\lambda$), tìm được hai bước sóng khả kiến $533.33\ \text{nm}$ và $400\ \text{nm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Đổi đồng nhất về mét (hoặc mm): $a = 10^{-4}\ \text{m}$, $D = 1\ \text{m}$, $\lambda = 5 \times 10^{-7}\ \text{m}$, $y = 20\ \text{mm}$. Tính khoảng vân $i = \frac{\lambda D}{a}$ rồi xét $y/i$: số nguyên $\implies$ vân sáng, bán nguyên $\implies$ vân tối.`,
          String.raw`Câu (b.a): Màng chiết suất $n > 1$ trong không khí ($n_0 = 1$) chỉ có bước nhảy pha $\pi$ tại mặt trên (không khí $\to$ màng), mặt dưới không đổi pha $\implies$ cực đại phản xạ $2nt = (k_1 + \frac{1}{2})\lambda_1$, cực tiểu phản xạ $2nt = k_2\lambda_2$.`,
          String.raw`Câu (b.b): Khi phủ lên thủy tinh $n_g = 1.75 > n = 1.6 > n_0 = 1$, cả hai mặt phản xạ đều đổi pha $\pi$ (triệt tiêu bước nhảy pha tương đối) $\implies$ điều kiện cực đại đổi thành $2nt = m\lambda$! Chặn $m$ trong vùng khả kiến $[380;\; 760]\ \text{nm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Giao thoa khe Young`,
            formula: String.raw`\begin{aligned}
a &= 0.1\ \text{mm} = 10^{-4}\ \text{m}, \quad D = 100\ \text{cm} = 1\ \text{m}, \quad \lambda = 500\ \text{nm} = 5\times 10^{-7}\ \text{m} \\
i &= \frac{\lambda D}{a} = \frac{5\times 10^{-7} \cdot 1}{10^{-4}} = 5\times 10^{-3}\ \text{m} = 5\ \text{mm} \\
k &= \frac{y}{i} = \frac{20\ \text{mm}}{5\ \text{mm}} = 4 \in \mathbb{Z}
\end{aligned}`,
            condition: String.raw`Do $y = 4i$, điểm $P$ là **vân sáng bậc 4** kể từ vân sáng trung tâm.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b.a) — Tìm chiết suất $n$ của màng mỏng trong không khí`,
            formula: String.raw`\begin{aligned}
2nt &= \left(k_1 + \frac{1}{2}\right)\lambda_1 = k_2\lambda_2 \qquad (\lambda_1 = 640\ \text{nm},\; \lambda_2 = 400\ \text{nm}) \\
\implies \frac{2k_1 + 1}{2k_2} &= \frac{\lambda_2}{\lambda_1} = \frac{400}{640} = \frac{5}{8} \implies \frac{2k_1 + 1}{k_2} = \frac{5}{4}
\end{aligned}`,
            condition: String.raw`Với $k_1, k_2 \in \mathbb{Z}^+$ và chiết suất màng quang học thông thường ($1 < n < 3$), chọn cặp tối giản $2k_1 + 1 = 5,\; k_2 = 4$ (tức $k_1 = 2,\; k_2 = 4$; nếu nhân $3$ thì $k_2 = 12 \implies n = 4.8$ quá lớn).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Sơ đồ giao thoa màng mỏng trong không khí chỉ đảo pha một lần',
            title: String.raw`Minh họa Câu (b.a) — Màng mỏng đặt trong không khí ($1 < n > 1$)`,
            caption: String.raw`Chỉ mặt trên (không khí sang màng) đổi pha $\pi$, nên cực đại phản xạ thỏa $2nt = (k_1 + \frac{1}{2})\lambda_1$ và cực tiểu thỏa $2nt = k_2\lambda_2$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Tính chiết suất $n$ và Câu (b.b) — Màng phủ trên thủy tinh $n_g = 1.75$`,
            formula: String.raw`\begin{aligned}
2nt &= k_2 \lambda_2 = 4 \times 400 = 1600\ \text{nm} \implies n = \frac{1600}{2 \times 500} = 1.6 \\
n_0 = 1 &< n = 1.6 < n_g = 1.75 \implies \Delta L = 2nt = m\lambda \quad (m \in \mathbb{Z}^+) \\
380 &\le \frac{1600}{m} \le 760 \iff 2.11 \le m \le 4.21 \implies m \in \{3,\; 4\} \\
m = 3 &\implies \lambda = \frac{1600}{3} \approx 533.33\ \text{nm} \\
m = 4 &\implies \lambda = \frac{1600}{4} = 400\ \text{nm}
\end{aligned}`,
            condition: String.raw`Trong vùng khả kiến ($380\ \text{nm} \le \lambda \le 760\ \text{nm}$), hai bước sóng phản xạ mạnh nhất là $533.33\ \text{nm}$ (lục) và $400\ \text{nm}$ (tím).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ giao thoa màng mỏng phủ trên đế thủy tinh chiết suất lớn hơn có hai lần đảo pha',
            title: String.raw`Minh họa Câu (b.b) — Màng phủ trên thủy tinh $n_g = 1.75$ ($1 < 1.6 < 1.75$)`,
            caption: String.raw`Cả hai mặt phản xạ đều đổi pha $\pi$ nên triệt tiêu bước nhảy pha tương đối: cực đại phản xạ đổi thành $2nt = m\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi đơn vị đồng nhất ở Câu (a) ($y = 2\ \text{cm} = 20\ \text{mm}$, không phải $2\ \text{mm}$).`,
          String.raw`Không đảo điều kiện cực đại từ $2nt = (m+\frac{1}{2})\lambda$ sang $2nt = m\lambda$ khi chuyển màng từ không khí ($1 < n > 1$) sang phủ trên thủy tinh chiết suất lớn hơn ($1 < 1.6 < 1.75$).`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2023–2024 (Ca 2)',
      },
      {
        id: 'phy00002-2324hk2c2-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Mạch RL đóng mạch & Tự cảm khi ngắt mạch',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`a) Một cuộn cảm có độ tự cảm $L = 3,56\ \text{H}$ mắc nối tiếp với điện trở $R = 12,8\ \Omega$ và được nối với một nguồn điện có suất điện động $\varepsilon = 3,24\ \text{V}$. Tính cường độ dòng điện ở thời điểm $0,278\ \text{s}$. Biết tại thời điểm $t = 0$, dòng điện có cường độ $I = 0$.

b) Theo **hình 2**, biết suất điện động của nguồn là $\varepsilon = 100\ \text{V}$, $r = 10\ \Omega$, độ tự cảm $L = 0,1\ \text{H}$. Lúc đầu khóa $S$ đóng, sau đó khóa $S$ mở (mạch hở). Tính suất điện động tự cảm tại thời điểm $0,01\ \text{s}$ kể từ khi khóa $S$ mở? Xác định chiều dòng điện tự cảm khi đó?

*(Mô tả Hình 2 gốc: mạch một vòng gồm nguồn một chiều $\varepsilon$ bên trái với cực dương $(+)$ hướng lên trên và cực âm hướng xuống dưới; khóa $S$ nằm ở nhánh ngang phía trên; cuộn cảm $L$ mắc nối tiếp với điện trở $r$ ở nhánh thẳng đứng bên phải.)*`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL và hai đường đặc trưng quá độ dòng điện khi đóng và ngắt mạch',
          title: String.raw`Quá trình quá độ trong mạch $RL$ khi đóng mạch và mở khóa $S$`,
          caption: String.raw`Sơ đồ mạch $RL$ và quy luật tăng – giảm cường độ dòng điện trong quá trình đóng và ngắt khóa $S$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính hằng số thời gian $\tau = \frac{L}{R} = 0.278125\ \text{s}$ và viết đúng quy luật tăng dòng $I(t) = \frac{\varepsilon}{R}(1 - e^{-t/\tau})$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Thay $t = 0.278\ \text{s}$ tính chính xác $I(0.278) \approx 0.1600\ \text{A}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Áp dụng mô hình ngắt mạch chuẩn Chương 4 ($i = \frac{\varepsilon}{r}e^{-t/\tau}$ với $\tau = \frac{L}{r} = 0.01\ \text{s}$), tính $\varepsilon_{tc}(0.01) = \varepsilon e^{-1} \approx 36.79\ \text{V}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Vận dụng định luật Lenz xác định dòng điện tự cảm **cùng chiều dòng ban đầu** (cùng chiều kim đồng hồ trên Hình 2)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Dòng điện tăng từ $I(0) = 0$ trong mạch $RL$ nối tiếp nguồn $\varepsilon$ tuân theo $I(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau}\right)$ với $\tau = L/R \approx 0.2781\ \text{s}$ (gần đúng bằng $t = 0.278\ \text{s} \implies 1 - e^{-1} \approx 0.632$).`,
          String.raw`Câu (b): Trong bài giảng Chương 4 PHY00002 HCMUS, khi ngắt khóa $S$, dòng điện suy giảm theo $I(t) = \frac{\varepsilon}{r}e^{-t/\tau}$ ($\tau = L/r = 0.01\ \text{s}$), nên $\varepsilon_{tc}(t) = -L\frac{dI}{dt} = \varepsilon e^{-t/\tau}$.`,
          String.raw`Chiều dòng tự cảm: Do dòng giảm khi mở khóa $S$, theo định luật Lenz dòng tự cảm chống lại sự giảm nên **cùng chiều với dòng ban đầu** (đi từ cực $+$ phía trên của nguồn qua $S$, đi từ trên xuống qua $L$ và $r$, tức **theo chiều kim đồng hồ** trên Hình 2).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Cường độ dòng điện khi đóng mạch $RL$`,
            formula: String.raw`\begin{aligned}
\tau &= \frac{L}{R} = \frac{3.56}{12.8} = 0.278125\ \text{s}, \qquad I_0 = \frac{\varepsilon}{R} = \frac{3.24}{12.8} = 0.253125\ \text{A} \\
I(t) &= I_0\left(1 - e^{-t/\tau}\right) \\
I(0.278) &= 0.253125\left(1 - e^{-0.278 / 0.278125}\right) \approx 0.253125\left(1 - e^{-0.999551}\right) \approx 0.1600\ \text{A}
\end{aligned}`,
            condition: String.raw`Cường độ dòng điện tại $t = 0.278\ \text{s}$ xấp xỉ $0.1600\ \text{A}$ (khoảng $63.2\%$ giá trị ổn định $I_0$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Suất điện động tự cảm và chiều dòng điện khi mở khóa $S$`,
            formula: String.raw`\begin{aligned}
\tau &= \frac{L}{r} = \frac{0.1}{10} = 0.01\ \text{s} \\
I(t) &= \frac{\varepsilon}{r}e^{-t/\tau} \implies \varepsilon_{tc}(t) = -L\frac{dI}{dt} = L\cdot\frac{\varepsilon}{r\tau}e^{-t/\tau} = \varepsilon e^{-t/\tau} \\
\varepsilon_{tc}(0.01) &= 100 \cdot e^{-0.01/0.01} = 100 e^{-1} \approx 36.79\ \text{V}
\end{aligned}`,
            condition: String.raw`Do cường độ dòng điện đang giảm sau khi mở khóa $S$, theo định luật Lenz, dòng điện tự cảm có chiều **cùng chiều với dòng điện ban đầu** — tức **theo chiều kim đồng hồ** trên Hình 2 (từ cực $+$ ở trên qua $S$, đi từ trên xuống dưới qua cuộn $L$ và điện trở $r$).`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: String.raw`Lưu ý mô hình mạch điện thực tế ở Hình 2`,
            content: String.raw`Trên Hình 2 đề chỉ vẽ một mạch vòng đơn có khóa $S$; về mặt vật lý thực tế, để dòng điện suy giảm liên tục theo hàm mũ $I(t) = \frac{\varepsilon}{r}e^{-t/\tau}$ sau khi ngắt nguồn, mạch cần có một nhánh xả song song khép kín qua điện trở $r$ (nếu hở mạch hoàn toàn, điện trở không khí rất lớn sẽ làm $dI/dt$ đột biến và sinh tia lửa điện tại khóa $S$). Tuy nhiên đây là bài mẫu chuẩn trong slide Chương 4 HCMUS nên cần áp dụng đúng công thức $I(t) = \frac{\varepsilon}{r}e^{-t/\tau}$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm công thức đóng mạch $(1 - e^{-t/\tau})$ với công thức ngắt mạch $e^{-t/\tau}$.`,
          String.raw`Tính nhầm hằng số thời gian $\tau = R/L$ thay vì $\tau = L/R$.`,
          String.raw`Nhầm chiều dòng tự cảm là "ngược chiều dòng ban đầu" khi ngắt mạch (chỉ ngược chiều khi **đóng mạch** lúc dòng đang tăng; khi **ngắt mạch** dòng đang giảm nên phải **cùng chiều** để chống lại sự giảm!).`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2023–2024 (Ca 2)',
      },
      {
        id: 'phy00002-2324hk2c2-q4',
        number: 4,
        section: 'Câu 4 (2.5 điểm) — Nhiễu xạ qua 1 khe hẹp & Cách tử nhiễu xạ',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`a) Chiếu chùm ánh sáng đơn sắc có bước sóng $\lambda = 580\ \text{nm}$ tới một khe hẹp có bề rộng $d = 0,3\ \text{mm}$. Màn quan sát đặt cách khe một khoảng $D = 2\ \text{m}$. Xác định vị trí vân tối bậc nhất và bề rộng của vân sáng trung tâm.

b) Một cách tử nhiễu xạ có $1,26 \times 10^4$ vạch cách đều nhau nằm trên một bề mặt có độ rộng $L = 25,4\ \text{mm}$. Cách tử được chiếu vuông góc bằng hai ánh sáng đơn sắc có bước sóng $\lambda_1 = 450\ \text{nm}$ (màu xanh da trời) và $\lambda_2 = 625\ \text{nm}$ (màu đỏ). Hỏi cực đại bậc hai đối với các bước sóng trên nằm dưới những góc $\theta$ nào?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng d',
          title: String.raw`Câu (a) — Nhiễu xạ Fraunhofer qua một khe hẹp`,
          caption: String.raw`Sơ đồ chùm sáng đơn sắc qua một khe hẹp và phân bố cực đại trung tâm, cực tiểu bậc nhất trên màn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập điều kiện cực tiểu 1 khe $d\sin\theta = k\lambda$ và công thức góc nhỏ $y_1 = \frac{\lambda D}{d} \approx 3.867\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng bề rộng vân sáng trung tâm $\Delta y_0 = 2|y_1| \approx 7.733\ \text{mm}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính đúng chu kỳ cách tử $d = \frac{L}{N} = \frac{25.4\ \text{mm}}{12600} \approx 2.016\ \mu\text{m}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Áp dụng $d\sin\theta = 2\lambda$ tính đúng $\theta_1 \approx 26.52^\circ$ (cho $450\ \text{nm}$) và $\theta_2 \approx 38.32^\circ$ (cho $625\ \text{nm}$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Với nhiễu xạ qua 1 khe bề rộng $d$, vân tối bậc $k$ thỏa $d\sin\theta = k\lambda$. Do $\frac{\lambda}{d} \approx 1.93 \times 10^{-3} \ll 1$, góc rất nhỏ nên $y_1 = \frac{\lambda D}{d}$ và bề rộng vân sáng trung tâm $\Delta y_0 = 2 y_1$.`,
          String.raw`Câu (b): Chu kỳ cách tử là khoảng cách giữa hai khe liền kề: $d = L/N$. Cực đại chính bậc $k = 2$ của cách tử thỏa $d\sin\theta = 2\lambda$ (lưu ý góc lớn nên dùng $\arcsin$, tuyệt đối không xấp xỉ góc nhỏ!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Nhiễu xạ qua một khe hẹp`,
            formula: String.raw`\begin{aligned}
\lambda &= 580\ \text{nm} = 5.80 \times 10^{-7}\ \text{m}, \quad d = 0.3\ \text{mm} = 3\times 10^{-4}\ \text{m}, \quad D = 2\ \text{m} \\
\sin\theta_1 &= \frac{\lambda}{d} \approx 1.933 \times 10^{-3} \ll 1 \implies y_1 \approx D\sin\theta_1 = \frac{\lambda D}{d} \\
|y_1| &= \frac{5.80 \times 10^{-7} \cdot 2}{3\times 10^{-4}} \approx 3.867 \times 10^{-3}\ \text{m} \approx 3.867\ \text{mm} \\
\Delta y_0 &= 2|y_1| = \frac{2\lambda D}{d} \approx 7.733\ \text{mm}
\end{aligned}`,
            condition: String.raw`Vân tối bậc nhất nằm hai bên vân sáng trung tâm tại $y = \pm 3.867\ \text{mm}$; bề rộng vân sáng trung tâm là $\Delta y_0 \approx 7.733\ \text{mm}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cách tử nhiễu xạ (cực đại bậc $k = 2$)`,
            formula: String.raw`\begin{aligned}
d &= \frac{L}{N} = \frac{25.4 \times 10^{-3}\ \text{m}}{1.26 \times 10^4} \approx 2.0159 \times 10^{-6}\ \text{m} \approx 2.016\ \mu\text{m} \\
d\sin\theta &= k\lambda \qquad (k = 2) \\
\sin\theta_1 &= \frac{2\lambda_1}{d} = \frac{2 \cdot 450 \times 10^{-9}}{2.0159 \times 10^{-6}} \approx 0.44646 \implies \theta_1 \approx 26.52^\circ \\
\sin\theta_2 &= \frac{2\lambda_2}{d} = \frac{2 \cdot 625 \times 10^{-9}}{2.0159 \times 10^{-6}} \approx 0.62008 \implies \theta_2 \approx 38.32^\circ
\end{aligned}`,
            condition: String.raw`Cực đại bậc 2 của ánh sáng xanh da trời ($450\ \text{nm}$) nằm ở góc $\theta_1 \approx 26.52^\circ$, còn ánh sáng đỏ ($625\ \text{nm}$) nằm ở góc $\theta_2 \approx 38.32^\circ$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-diffraction-grating.svg',
            alt: 'Sơ đồ cách tử nhiễu xạ chu kỳ d và các cực đại chính bậc k',
            title: String.raw`Minh họa Câu (b) — Cách tử nhiễu xạ và các góc cực đại chính bậc $2$`,
            caption: String.raw`Ánh sáng có bước sóng dài hơn ($\lambda_2 = 625\ \text{nm}$) bị lệch góc lớn hơn ($\theta_2 > \theta_1$) theo $d\sin\theta = k\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm lẫn công thức cực tiểu 1 khe ($d\sin\theta = k\lambda$) với công thức cực đại cách tử (cũng có dạng $d\sin\theta = k\lambda$ nhưng ở cách tử $d$ là chu kỳ cách tử và đó là điều kiện **cực đại**!).`,
          String.raw`Quên nhân $2$ khi tính bề rộng vân sáng trung tâm $\Delta y_0 = 2|y_1|$.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2023–2024 (Ca 2)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 — HK1 2023–2024 (27/01/2024, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-18.png
  // Cấu trúc: 5 câu tự luận (3 + 3 + 1 + 2 + 1 = 10.0 điểm)
  // =========================================================================
  {
    id: 'mock-PHY00002-2023-2024-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 1 · 2023–2024 — Vật lý đại cương 2',
    subtitle: '5 câu tự luận thật · Mã HP PHY00002 · Thi ngày 27/01/2024',
    yearLabel: 'Đề thi thật · HK1 2023–2024',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 1 năm học 2023–2024 (ngày 27/01/2024, Mã HP PHY00002)** — gồm **5 câu tự luận** ($3 + 3 + 1 + 2 + 1 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** dùng **02 tờ giấy chép tay A4** khi làm bài.`,
      String.raw`Đề gốc có ghi chú thang điểm từng ý nhỏ và đáp số kiểm chứng của giảng viên (ví dụ Câu 2b áp dụng công thức $W_m(t) = \frac{1}{2}Li(t)^2$ tại $t = 2\tau_L$ theo slide Chương 4 HCMUS; lời giải trình bày đầy đủ cả $W_m(2\tau_L)$ lẫn phần năng lượng tỏa ra $\Delta W$).`,
      String.raw`Sau khi hoàn thành, nhấn **Nộp bài**, đối chiếu lời giải chi tiết và tự tích chọn các mốc **Thang điểm chấm (Rubric)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2324hk1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Cảm ứng từ trên trục vòng dây tròn',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho dòng điện có cường độ $I = 10\ \text{A}$ chạy trên vòng dây kim loại tròn tâm $O$, bán kính $R = 4\pi\ (\text{cm})$.

a. Tính độ lớn vectơ cảm ứng từ $B_1$ tại điểm nằm trên trục của vòng tròn và cách tâm $O$ một đoạn $y_1 = 4\pi\ (\text{cm})$.
b. Xác định vị trí $x_2$ trên trục của vòng tròn có độ lớn vectơ cảm ứng từ $B_2 = 2B_1$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn bán kính R mang dòng điện I và cảm ứng từ trên trục đối xứng',
          title: String.raw`Cảm ứng từ trên trục của vòng dây tròn tâm $O$, bán kính $R = 4\pi\ \text{cm}$`,
          caption: String.raw`Mô hình vòng dây tròn mang dòng điện $I$ và sự thay đổi độ lớn cảm ứng từ dọc theo trục đối xứng.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Viết đúng công thức $B(y) = \frac{\mu_0 I R^2}{2(R^2 + y^2)^{3/2}}$ và đổi đơn vị $R = y_1 = 4\pi \times 10^{-2}\ \text{m}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính chính xác $B_0 = 5.0 \times 10^{-5}\ \text{T}$ và $B_1 = \frac{B_0}{2\sqrt{2}} \approx 1.768 \times 10^{-5}\ \text{T}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Lập phương trình $\frac{B_2}{B_1} = 2 \iff \left(\frac{R^2 + y_1^2}{R^2 + x_2^2}\right)^{3/2} = 2$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Giải chính xác $x_2 = R\sqrt{2^{1/3} - 1} \approx 6.407\ \text{cm}$ (cách tâm $O$ về hai phía trục)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Nhận xét nhanh $y_1 = R = 4\pi\ \text{cm}$ và $\mu_0 = 4\pi \times 10^{-7}$ sẽ rút gọn $\pi$ tuyệt đẹp trong $B_0 = \frac{\mu_0 I}{2R} = 5\times 10^{-5}\ \text{T}$, từ đó $B_1 = \frac{B_0}{(1 + 1^2)^{3/2}} = \frac{B_0}{2\sqrt{2}}$.`,
          String.raw`Câu (b): Không cần thay số sớm — lập tỷ số trực tiếp $\frac{B_2}{B_0} = \frac{2B_1}{B_0} = \frac{1}{\sqrt{2}} = 2^{-1/2} = \left(1 + \frac{x_2^2}{R^2}\right)^{-3/2}$, mũ $2/3$ hai vế tìm ngay $x_2 = R\sqrt{2^{1/3} - 1}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Độ lớn cảm ứng từ $B_1$ tại $y_1 = R = 4\pi\ \text{cm}$`,
            formula: String.raw`\begin{aligned}
B(y) &= \frac{\mu_0 I R^2}{2\left(R^2 + y^2\right)^{3/2}}, \qquad B_0 = \frac{\mu_0 I}{2R} = \frac{4\pi \times 10^{-7} \cdot 10}{2 \cdot 4\pi \times 10^{-2}} = 5.0 \times 10^{-5}\ \text{T} \\
B_1 &= \frac{\mu_0 I R^2}{2\left(R^2 + R^2\right)^{3/2}} = \frac{B_0}{2^{3/2}} = \frac{5.0 \times 10^{-5}}{2\sqrt{2}} \approx 1.768 \times 10^{-5}\ \text{T}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Vị trí $x_2$ trên trục có $B_2 = 2B_1$`,
            formula: String.raw`\begin{aligned}
B_2 &= 2B_1 = \frac{2B_0}{2\sqrt{2}} = \frac{B_0}{\sqrt{2}} \\
\frac{B_0}{\left(1 + x_2^2/R^2\right)^{3/2}} &= \frac{B_0}{2^{1/2}} \implies \left(1 + \frac{x_2^2}{R^2}\right)^{3/2} = 2^{1/2} \\
\implies 1 + \frac{x_2^2}{R^2} &= 2^{1/3} \implies |x_2| = R\sqrt{2^{1/3} - 1} \\
|x_2| &= 4\pi\sqrt{2^{1/3} - 1} \approx 6.407\ \text{cm} \approx 6.407 \times 10^{-2}\ \text{m}
\end{aligned}`,
            condition: String.raw`Có hai điểm đối xứng trên trục vòng dây cách tâm $O$ một đoạn $6.407\ \text{cm}$ về hai phía.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm số mũ ở mẫu số công thức cảm ứng từ trên trục vòng tròn thành $(R^2 + x^2)$ hoặc $(R^2 + x^2)^{1/2}$ thay vì $(R^2 + x^2)^{3/2}$.`,
          String.raw`Lấy nhầm $2^{1/2}$ mũ $3/2$ thay vì mũ $2/3$ khi khử lũy thừa $3/2$ ở câu (b).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2023–2024',
      },
      {
        id: 'phy00002-2324hk1-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Suất điện động tự cảm & Năng lượng từ trường mạch RL',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nguồn điện có suất điện động $\varepsilon = 48\ (\text{V})$ mắc nối tiếp với cuộn dây thuần cảm có độ tự cảm $L = 0,1\ (\text{H})$, điện trở $R = 10\ (\Omega)$ và khoá $S$. Khi khoá $S$ mở, cường độ dòng điện chạy qua cuộn dây có quy luật $i = \dfrac{\varepsilon}{R} e^{-t/\tau_L}$ với $\tau_L = L/R$ là thời gian tự cảm.

a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $10\ (\text{ms})$ kể từ khi $K$ mở.
b) Tính năng lượng từ trường $W_m$ giải phóng sau thời gian $t = 2\tau_L$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL và đồ thị suy giảm dòng điện khi mở khóa S',
          title: String.raw`Mạch $RL$ trong quá trình ngắt khóa $S$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đồ thị suy giảm cường độ dòng điện theo hằng số thời gian tự cảm $\tau_L$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính hằng số thời gian $\tau_L = \frac{L}{R} = 0.01\ \text{s} = 10\ \text{ms}$ và đạo hàm $\varepsilon_{tc} = -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Thay $t = 10\ \text{ms} = \tau_L$ tính chính xác $\varepsilon_{tc} = 48 e^{-1} \approx 17.66\ \text{V}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Viết đúng biểu thức năng lượng từ trường $W_m(t) = \frac{1}{2}Li(t)^2 = \frac{1}{2}L\left(\frac{\varepsilon}{R}\right)^2 e^{-2t/\tau_L}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính đúng $W_m(2\tau_L) = 1.152 e^{-4} \approx 0.0211\ \text{J}$ theo quy ước slide Ch.4 HCMUS (và ghi rõ $\Delta W = W_0 - W_m(2\tau_L) \approx 1.131\ \text{J}$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Tính $\tau_L = L/R = 0.01\ \text{s} = 10\ \text{ms}$ trùng khớp ngay mốc thời gian $t = 10\ \text{ms}$. Lấy đạo hàm $\varepsilon_{tc} = -L\frac{di}{dt} = L\cdot\frac{\varepsilon}{R\tau_L}e^{-t/\tau_L} = \varepsilon e^{-t/\tau_L}$.`,
          String.raw`Câu (b): Theo đáp án chấm tay gốc trên đề HCMUS (và slide Chương 4), cụm từ *"năng lượng từ trường $W_m$ giải phóng sau thời gian $t = 2\tau_L$"* được tính bằng $W_m(2\tau_L) = \frac{1}{2}Li(2\tau_L)^2 \approx 0.0211\ \text{J}$ (năng lượng tức thời còn lại lúc $t = 2\tau_L$). Để tuyệt đối chặt chẽ, ghi thêm phần năng lượng đã tiêu tán trên điện trở $\Delta W = W_0 - W_m(2\tau_L) \approx 1.131\ \text{J}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm tại $t = 10\ \text{ms}$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.1}{10} = 0.01\ \text{s} = 10\ \text{ms}, \qquad I_0 = \frac{\varepsilon}{R} = \frac{48}{10} = 4.8\ \text{A} \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = -L\left(-\frac{1}{\tau_L}\right)\frac{\varepsilon}{R}e^{-t/\tau_L} = \varepsilon e^{-t/\tau_L} \\
\varepsilon_{tc}(10\ \text{ms}) &= 48 \cdot e^{-10/10} = 48 e^{-1} \approx 17.66\ \text{V}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường sau thời gian $t = 2\tau_L$`,
            formula: String.raw`\begin{aligned}
W_0 &= \frac{1}{2}L I_0^2 = \frac{1}{2}(0.1)(4.8)^2 = 1.152\ \text{J} \\
W_m(t) &= \frac{1}{2}L i(t)^2 = W_0 e^{-2t/\tau_L} \\
W_m(2\tau_L) &= 1.152 \cdot e^{-4} \approx 0.0211\ \text{J} \\
\Delta W &= W_0 - W_m(2\tau_L) = 1.152\left(1 - e^{-4}\right) \approx 1.131\ \text{J}
\end{aligned}`,
            condition: String.raw`Theo quy ước bài giảng Chương 4 và đáp án chấm của bộ môn HCMUS: $W_m(2\tau_L) \approx 0.0211\ \text{J}$. Phần năng lượng từ trường thực sự đã giải phóng thành nhiệt trên $R$ trong khoảng $[0;\; 2\tau_L]$ là $\Delta W \approx 1.131\ \text{J}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên hệ số $2$ trong số mũ của $i(t)^2 = I_0^2 e^{-2t/\tau_L}$ (lấy nhầm $e^{-2}$ thay vì $e^{-4}$ tại $t = 2\tau_L$).`,
          String.raw`Quên đổi $10\ \text{ms} = 0.01\ \text{s}$ trước khi chia cho $\tau_L = 0.01\ \text{s}$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2023–2024',
      },
      {
        id: 'phy00002-2324hk1-q3',
        number: 3,
        section: 'Câu 3 (1.0 điểm) — Chuyển động hạt mang điện trong từ trường đều & Lực Lorentz',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Bắn hạt alpha ($q_\alpha = +2e,\; m_\alpha = 6,6 \cdot 10^{-27}\ \text{kg}$) và hạt proton ($q_p = +e,\; m_p = 1,67 \cdot 10^{-27}\ \text{kg}$) cùng động năng $K = 4\ \text{MeV}$ thẳng góc vào trong một từ trường đều có độ lớn cảm ứng từ $B = 0,3\ \text{T}$.

a. Tính bán kính quỹ đạo của hai hạt.
b. Tính lực Lorentz do từ trường tác dụng lên hai hạt.`,
        promptFigure: {
          src: '/figures/phy00002/c3-lorentz-motion.svg',
          alt: 'Sơ đồ quỹ đạo tròn của hạt alpha và proton bay vuông góc vào từ trường đều',
          title: String.raw`Chuyển động tròn của hạt alpha và proton trong từ trường đều $\vec{B}$`,
          caption: String.raw`Hạt mang điện bay thẳng góc vào từ trường đều chịu lực Lorentz hướng tâm chuyển động theo quỹ đạo tròn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Đổi $K = 4\ \text{MeV} = 6.4 \times 10^{-13}\ \text{J}$, lập $R = \frac{\sqrt{2mK}}{|q|B}$ và tính $R_\alpha \approx 0.957\ \text{m}$, $R_p \approx 0.963\ \text{m}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $F_L = |q|vB = |q|B\sqrt{\frac{2K}{m}}$ thu được $F_{L,\alpha} \approx 1.337 \times 10^{-12}\ \text{N}$ và $F_{L,p} \approx 1.329 \times 10^{-12}\ \text{N}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đổi động năng sang Jun: $K = 4 \times 10^6 \times 1.6 \times 10^{-19} = 6.4 \times 10^{-13}\ \text{J}$. Từ $K = \frac{1}{2}mv^2 \implies v = \sqrt{\frac{2K}{m}}$.`,
          String.raw`Khi bay vuông góc với $\vec{B}$, lực Lorentz đóng vai trò lực hướng tâm: $|q|vB = \frac{mv^2}{R} \implies R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B}$ và $F_L = |q|vB = \frac{2K}{R}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Vận tốc và bán kính quỹ đạo của hạt alpha & proton`,
            formula: String.raw`\begin{aligned}
e &= 1.6 \times 10^{-19}\ \text{C}, \qquad K = 4\ \text{MeV} = 4 \times 10^6 \cdot 1.6 \times 10^{-19} = 6.4 \times 10^{-13}\ \text{J} \\
v_\alpha &= \sqrt{\frac{2K}{m_\alpha}} = \sqrt{\frac{2 \cdot 6.4 \times 10^{-13}}{6.6 \times 10^{-27}}} \approx 1.393 \times 10^7\ \text{m}/\text{s} \\
v_p &= \sqrt{\frac{2K}{m_p}} = \sqrt{\frac{2 \cdot 6.4 \times 10^{-13}}{1.67 \times 10^{-27}}} \approx 2.769 \times 10^7\ \text{m}/\text{s} \\
R_\alpha &= \frac{\sqrt{2 m_\alpha K}}{2e B} = \frac{\sqrt{2 \cdot 6.6 \times 10^{-27} \cdot 6.4 \times 10^{-13}}}{2 \cdot 1.6 \times 10^{-19} \cdot 0.3} \approx 0.957\ \text{m} \\
R_p &= \frac{\sqrt{2 m_p K}}{e B} = \frac{\sqrt{2 \cdot 1.67 \times 10^{-27} \cdot 6.4 \times 10^{-13}}}{1.6 \times 10^{-19} \cdot 0.3} \approx 0.963\ \text{m}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Độ lớn lực Lorentz tác dụng lên hai hạt`,
            formula: String.raw`\begin{aligned}
F_{L,\alpha} &= q_\alpha v_\alpha B = \frac{2K}{R_\alpha} = 2(1.6 \times 10^{-19})(1.3926 \times 10^7)(0.3) \approx 1.337 \times 10^{-12}\ \text{N} \\
F_{L,p} &= q_p v_p B = \frac{2K}{R_p} = (1.6 \times 10^{-19})(2.7685 \times 10^7)(0.3) \approx 1.329 \times 10^{-12}\ \text{N}
\end{aligned}`,
            condition: String.raw`Kiểm tra nhanh bằng hệ thức $F_L = \frac{2K}{R}$: vì $R_\alpha \approx R_p \approx 0.96\ \text{m}$ nên hai lực Lorentz rất gần nhau ($\approx 1.34 \times 10^{-12}\ \text{N}$ và $1.33 \times 10^{-12}\ \text{N}$).`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $4\ \text{MeV}$ sang $\text{J}$ (thiếu $10^6$ hoặc thiếu $1.6 \times 10^{-19}$).`,
          String.raw`Quên hệ số $2$ trong điện tích hạt alpha ($q_\alpha = 2e$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2023–2024',
      },
      {
        id: 'phy00002-2324hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Giao thoa màng mỏng trong không khí & trên bản nhôm',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong phòng thí nghiệm, một sinh viên thực hiện phép đo chiết suất $n$ của một vật liệu $X$ bằng cách đặt lớp vật liệu $X$ dày $t = 500\ (\text{nm})$ lên giá đỡ xung quanh là không khí. Chiếu thẳng góc chùm ánh sáng nhìn thấy lên vật liệu $X$. Quan sát các tia phản xạ, sinh viên thấy có 2 tia sáng có bước sóng $\lambda_1 = 500\ (\text{nm})$ và $\lambda_2 = 400\ (\text{nm})$ còn thiếu trong phổ ánh sáng nhìn thấy.

a) Tính chiết suất $n$ của vật liệu $X$.
b) Đặt lớp vật liệu này nằm lên bản nhôm có chiết suất $n_1 = 2,75$. Lặp lại thí nghiệm tương tự. Hỏi, sinh viên quan sát thấy các bước sóng nào trong phổ ánh sáng nhìn thấy? Biết phổ ánh sáng nhìn thấy có bước sóng $380\ (\text{nm}) \le \lambda \le 760\ (\text{nm})$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên bản mỏng vật liệu X đặt trong không khí',
          title: String.raw`Câu (a) — Lớp vật liệu $X$ đặt trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Sơ đồ phản xạ hai tia trên lớp mỏng đặt trong không khí ở câu (a); ở câu (b) cần xét lại sự đảo pha khi đặt lên bản nhôm $n_1 = 2.75$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định điều kiện bước sóng bị thiếu (cực tiểu phản xạ) trong không khí $2nt = k\lambda$ và lập $k_1\lambda_1 = (k_1+1)\lambda_2$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tìm đúng $k_1 = 4,\; k_2 = 5$, suy ra $2nt = 2000\ \text{nm}$ và chiết suất $n = 2.0$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Nhận xét $1 < n = 2.0 < n_1 = 2.75$ nên cả hai mặt đều đổi pha $\pi$, suy ra điều kiện quan sát thấy (cực đại) là $2nt = k\lambda$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Chặn $k \in \{3, 4, 5\}$ trong $[380;\; 760]\ \text{nm}$ và tính đủ 3 bước sóng: $666.67\ \text{nm}$, $500\ \text{nm}$, $400\ \text{nm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Xung quanh là không khí ($n_0 = 1 < n$): tia phản xạ mặt trên đổi pha $\pi$, tia mặt dưới không đổi pha $\implies$ cực tiểu (bước sóng bị thiếu) thỏa $2nt = k\lambda$. Vì $500\ \text{nm}$ và $400\ \text{nm}$ là hai cực tiểu kề nhau nên $k_2 = k_1 + 1$.`,
          String.raw`Câu (b): Khi đặt lên bản nhôm $n_1 = 2.75 > n = 2.0 > n_0 = 1$, cả hai mặt phản xạ đều đi từ môi trường chiết quang kém sang chiết quang hơn nên cùng nhảy pha $\pi$ $\implies$ điều kiện **cực đại** (nhìn thấy) lại có dạng $2nt = k\lambda$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm chiết suất $n$ của vật liệu $X$`,
            formula: String.raw`\begin{aligned}
2nt &= k_1 \lambda_1 = k_2 \lambda_2 = (k_1 + 1)\lambda_2 \\
500 k_1 &= 400(k_1 + 1) \implies 100 k_1 = 400 \implies k_1 = 4,\quad k_2 = 5 \\
2nt &= 4 \times 500 = 2000\ \text{nm} \implies n = \frac{2000}{2 \times 500} = 2.0
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng quan sát thấy khi đặt lên bản nhôm ($n_1 = 2.75$)`,
            formula: String.raw`\begin{aligned}
n_0 = 1 &< n = 2.0 < n_1 = 2.75 \implies \Delta L = 2nt = k\lambda \implies \lambda = \frac{2000}{k}\ (\text{nm}) \\
380 &\le \frac{2000}{k} \le 760 \iff 2.63 \le k \le 5.26 \implies k \in \{3,\; 4,\; 5\} \\
k = 3 &\implies \lambda = \frac{2000}{3} \approx 666.67\ \text{nm} \\
k = 4 &\implies \lambda = \frac{2000}{4} = 500\ \text{nm} \\
k = 5 &\implies \lambda = \frac{2000}{5} = 400\ \text{nm}
\end{aligned}`,
            condition: String.raw`Sinh viên quan sát thấy 3 bước sóng trong vùng khả kiến: $666.67\ \text{nm}$ (đỏ), $500\ \text{nm}$ (lam-lục) và $400\ \text{nm}$ (tím).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ lớp vật liệu X phủ trên bản nhôm với hai lần đảo pha',
            title: String.raw`Minh họa Câu (b) — Lớp vật liệu $X$ trên bản nhôm ($1 < 2.0 < 2.75$)`,
            caption: String.raw`Cả hai mặt phản xạ đều đổi pha $\pi$ nên $\Delta L = 2nt$ và cực đại phản xạ thỏa $2nt = k\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Dùng nhầm điều kiện $2nt = (k + \frac{1}{2})\lambda$ cho tia **bị thiếu** trong không khí (trong không khí, $(k + \frac{1}{2})\lambda$ là cực đại sáng, còn $k\lambda$ mới là cực tiểu bị thiếu!).`,
          String.raw`Bỏ sót bậc $k = 3$ ($\lambda \approx 666.67\ \text{nm}$) ở câu (b) khi không chặn đủ biên $760\ \text{nm}$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2023–2024',
      },
      {
        id: 'phy00002-2324hk1-q5',
        number: 5,
        section: 'Câu 5 (1.0 điểm) — Bề rộng vân sáng bậc 1 trong nhiễu xạ 1 khe',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Trong thực nghiệm nhiễu xạ qua một khe hẹp, bề rộng của khe là $2 \cdot 10^{-5}\ (\text{m})$, màn quan sát đặt cách khe $0,5\ (\text{m})$. Chiếu ánh sáng có bước sóng $480\ (\text{nm})$ xuyên qua khe và thấy có nền nhiễu xạ trên màn quan sát. Tính bề rộng vân sáng liền kề với vân sáng trung tâm.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và vân sáng phụ liền kề vân trung tâm',
          title: String.raw`Nhiễu xạ qua một khe hẹp và bề rộng vân sáng phụ bậc $1$`,
          caption: String.raw`Phân bố cường độ nhiễu xạ một khe với cực đại chính giữa và các vân sáng phụ liền kề.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Nhận diện vân sáng liền kề vân trung tâm (vân sáng phụ bậc 1) giới hạn giữa cực tiểu bậc 1 và bậc 2: $\Delta y_1 = y_2 - y_1 = \frac{\lambda D}{a}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Thay số đúng và thu được $\Delta y_1 = 0.012\ \text{m} = 12.0\ \text{mm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Vân sáng liền kề với vân sáng trung tâm chính là cực đại phụ bậc 1, bị kẹp giữa hai vân tối liên tiếp $k = 1$ và $k = 2$.`,
          String.raw`Kiểm tra điều kiện góc nhỏ: $\sin\theta_1 = \frac{\lambda}{a} = 0.024 \ll 1$, $\sin\theta_2 = 0.048 \ll 1 \implies y_k \approx \frac{k\lambda D}{a}$ và $\Delta y_1 = y_2 - y_1 = \frac{\lambda D}{a}$ (bằng một nửa bề rộng vân sáng trung tâm!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính bề rộng vân sáng liền kề vân sáng trung tâm ($\Delta y_1$)`,
            formula: String.raw`\begin{aligned}
a &= 2 \times 10^{-5}\ \text{m}, \qquad D = 0.5\ \text{m}, \qquad \lambda = 480\ \text{nm} = 4.8 \times 10^{-7}\ \text{m} \\
\sin\theta_1 &= \frac{\lambda}{a} = 0.024 \ll 1 \implies y_k \approx \frac{k\lambda D}{a} \\
\Delta y_1 &= y_2 - y_1 = \frac{2\lambda D}{a} - \frac{\lambda D}{a} = \frac{\lambda D}{a} = \frac{4.8 \times 10^{-7} \cdot 0.5}{2 \times 10^{-5}} = 0.012\ \text{m} = 12.0\ \text{mm}
\end{aligned}`,
            condition: String.raw`Nếu tính không xấp xỉ góc nhỏ: $\Delta y_1 = D(\tan\theta_2 - \tan\theta_1) \approx 12.02\ \text{mm} \approx 12.0\ \text{mm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Tính nhầm bề rộng vân sáng trung tâm $\Delta y_0 = \frac{2\lambda D}{a} = 24\ \text{mm}$ thay vì vân sáng **liền kề** vân sáng trung tâm ($\Delta y_1 = \frac{\lambda D}{a} = 12\ \text{mm}$).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2023–2024',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 — HK3 2022–2023 (31/08/2023, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-17.png (CK 2223-3 / PHY00002)
  // Cấu trúc: 6 câu tự luận (2 + 2 + 1 + 1 + 2 + 2 = 10.0 điểm)
  // =========================================================================
  {
    id: 'mock-PHY00002-2022-2023-hk3',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 3 · 2022–2023 — Vật lý đại cương 2',
    subtitle: '6 câu tự luận thật · Mã HP PHY00002 · Thi ngày 31/08/2023',
    yearLabel: 'Đề thi thật · HK3 2022–2023',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 3 năm học 2022–2023 (ngày 31/08/2023, Mã HP PHY00002)** — gồm **6 câu tự luận** ($2 + 2 + 1 + 1 + 2 + 2 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi **02 tờ A4 viết tay**.`,
      String.raw`Đề này nổi bật với 2 câu tư duy – trực quan chiếm $4.0$ điểm: **Câu 5** (liên hệ thực tiễn chuyên ngành) và **Câu 6** (phác thảo ảnh nhiễu xạ Fraunhofer của 4 khẩu độ hình học, kiểm tra trực giác biến đổi Fourier 2D và định lý Friedel).`,
      String.raw`Sau khi làm bài, nhấn **Nộp bài**, đối chiếu lời giải từng bước và tự tích chọn các mốc **Thang điểm chấm (Rubric)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2223hk3-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Cảm ứng từ của dây dẫn uốn gồm hai tia thẳng & cung tròn',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một dây dẫn thẳng dài vô hạn có dòng điện cường độ $I = 2\ \text{A}$, được uốn cong như hình vẽ (góc ở tâm $\alpha = 120^\circ$). Đoạn $AB$ là một cung tròn tâm $O$, bán kính $R = 20\ \text{cm}$, $A$ nằm trên phương nối dài của $By$. Xác định phương, chiều và độ lớn của vectơ cảm ứng từ do dòng điện gây ra tại tâm $O$.

*(Mô tả hình vẽ gốc: tia thẳng $xA$ kéo dài từ $-\infty$ bên trái nằm ngang sang phải đến điểm $A$ trên đường tròn tâm $O$ bán kính $R$; tiếp theo là cung tròn $AB$ chắn góc ở tâm $\alpha = 120^\circ$ đi theo chiều kim đồng hồ qua phía bên phải tới $B$; từ $B$ là tia thẳng $By$ hướng thẳng đứng xuống dưới tới $\infty$. Vì $A$ nằm trên đường kéo dài của $By$ nên $AB$ là dây cung thẳng đứng vuông góc với tia $xA$ tại $A$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ tham khảo nguyên lý chồng chất từ trường cho dây uốn gồm hai tia thẳng và cung tròn',
          title: String.raw`Dây dẫn uốn gồm hai tia thẳng $xA, By$ và cung tròn $AB$ ($\alpha = 120^\circ$)`,
          caption: String.raw`Sơ đồ tham khảo tách dây dẫn uốn thành các tia thẳng nửa vô hạn và cung tròn tâm $O$; đối chiếu hình học dây cung $AB$ thẳng đứng của đề bài.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tách dòng điện thành 3 phần ($xA$, cung $AB$, $By$) và chỉ rõ cả 3 vectơ cảm ứng từ tại $O$ đều vuông góc mặt phẳng vòng dây, hướng vào trong ($\otimes$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng $B_{xA} = \frac{\sqrt{3}\mu_0 I}{4\pi R}$ (với khoảng cách $d_1 = \frac{R\sqrt{3}}{2}$, góc $90^\circ$ và $30^\circ$) và $B_{By} = \frac{(2 - \sqrt{3})\mu_0 I}{4\pi R}$ (với $d_3 = \frac{R}{2}$, góc $90^\circ$ trừ $60^\circ$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Tính đúng $B_{AB} = \frac{\mu_0 I}{6R}$ và cộng tổng rút gọn $B_O = \frac{\mu_0 I}{2R}\left(\frac{1}{\pi} + \frac{1}{3}\right) \approx 4.094 \times 10^{-6}\ \text{T}$ ($\otimes$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đặt gốc tọa độ tại tâm $O$: vì $AB$ thẳng đứng bên phải $O$ và $\widehat{AOB} = 120^\circ$, tam giác $OAB$ cân tại $O$ nên $\widehat{OAB} = \widehat{OBA} = 30^\circ \implies A = \left(\frac{R}{2},\; \frac{R\sqrt{3}}{2}\right),\; B = \left(\frac{R}{2},\; -\frac{R\sqrt{3}}{2}\right)$.`,
          String.raw`Kiểm tra chân đường vuông góc từ $O$ đến từng tia thẳng: với tia $xA$, chân đường vuông góc $H_1 = (0,\; \frac{R\sqrt{3}}{2})$ **nằm trên** tia $xA$ nên dùng dấu **cộng** ($\sin 90^\circ + \sin 30^\circ$); còn với tia $By$, chân đường vuông góc $H_3 = (\frac{R}{2},\; 0)$ nằm **ngoài** tia $By$ nên dùng dấu **trừ** ($\sin 90^\circ - \sin 60^\circ$)!`,
          String.raw`Áp dụng quy tắc nắm tay phải cho cả ba đoạn ($xA$ sang phải ở trên $O$, cung $AB$ theo chiều kim đồng hồ, $By$ đi xuống bên phải $O$) thấy cả 3 vectơ đều hướng **vào trong** ($\otimes$). Đặc biệt số hạng $\sqrt{3}$ tự triệt tiêu khi cộng $B_{xA} + B_{By}$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Cảm ứng từ thành phần của 3 đoạn dây tại tâm $O$`,
            formula: String.raw`\begin{aligned}
d_1 &= R\cos 30^\circ = \frac{R\sqrt{3}}{2}, \qquad d_3 = R\sin 30^\circ = \frac{R}{2} \\
B_{xA} &= \frac{\mu_0 I}{4\pi d_1}\left(\sin 90^\circ + \sin 30^\circ\right) = \frac{\mu_0 I}{4\pi (R\sqrt{3}/2)}\left(1 + \frac{1}{2}\right) = \frac{\sqrt{3}\mu_0 I}{4\pi R} \\
B_{By} &= \frac{\mu_0 I}{4\pi d_3}\left(\sin 90^\circ - \sin 60^\circ\right) = \frac{\mu_0 I}{4\pi (R/2)}\left(1 - \frac{\sqrt{3}}{2}\right) = \frac{(2 - \sqrt{3})\mu_0 I}{4\pi R} \\
B_{AB} &= \frac{\mu_0 I \alpha}{4\pi R} = \frac{\mu_0 I (2\pi/3)}{4\pi R} = \frac{\mu_0 I}{6R}
\end{aligned}`,
            condition: String.raw`Cả $\vec{B}_{xA}$, $\vec{B}_{By}$ và $\vec{B}_{AB}$ đều vuông góc với mặt phẳng hình vẽ, hướng **từ ngoài vào trong** ($\otimes$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tổng hợp cảm ứng từ tại tâm $O$`,
            formula: String.raw`\begin{aligned}
B_O &= B_{xA} + B_{By} + B_{AB} = \frac{\sqrt{3} + (2 - \sqrt{3})}{4\pi}\frac{\mu_0 I}{R} + \frac{\mu_0 I}{6R} \\
&= \frac{\mu_0 I}{2R}\left(\frac{1}{\pi} + \frac{1}{3}\right) \\
&= \frac{4\pi \times 10^{-7} \cdot 2}{2 \cdot 0.20}\left(\frac{1}{\pi} + \frac{1}{3}\right) = \left(2 + \frac{2\pi}{3}\right)\times 10^{-6} \approx 4.094 \times 10^{-6}\ \text{T}
\end{aligned}`,
            condition: String.raw`Kết luận: $\vec{B}_O$ vuông góc mặt phẳng vòng dây, chiều **từ ngoài vào trong** ($\otimes$), độ lớn $B_O \approx 4.094 \times 10^{-6}\ \text{T}$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm dấu ở đoạn $By$ thành $(\sin 90^\circ + \sin 60^\circ)$ mà quên kiểm tra chân đường vuông góc $H_3$ nằm ngoài tia $By$.`,
          String.raw`Tưởng tia $xA$ tiếp tuyến với đường tròn tại $A$ ($d_1 = R$) trong khi đề cho $A$ nằm trên phương nối dài của $By$ nên $d_1 = R\frac{\sqrt{3}}{2}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK3 2022–2023',
      },
      {
        id: 'phy00002-2223hk3-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Từ thông qua các mặt của hình hộp chữ nhật',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Hình vẽ bên là hình hộp chữ nhật có chiều dài các cạnh $a = 3\ \text{cm}$, $b = 4\ \text{cm}$, $c = 5\ \text{cm}$. Véc tơ cảm ứng từ trong miền không gian đặt hình hộp này có phương vuông góc với mặt phẳng $(y-z)$ tạo bởi trục $y$ và trục $z$, và có độ lớn $0,6\ (\mu\text{T})$. Tính từ thông qua mặt $(ABFE)$ và $(ABCD)$ trên hình hộp chữ nhật.

*(Mô tả hình vẽ gốc: hình hộp chữ nhật $ABCD.EFGH$ đặt trong hệ trục $Oxyz$ có gốc tại đỉnh $F$: trục $Ox$ hướng theo cạnh $FG$ dài $b = 4\ \text{cm}$, trục $Oy$ hướng thẳng đứng theo cạnh $FB$ dài $c = 5\ \text{cm}$, trục $Oz$ hướng ra phía trước theo cạnh $FE$ dài $a = 3\ \text{cm}$. Mặt $(ABFE)$ nằm trong mặt phẳng $(yOz)$ có các cạnh $a$ và $c$; mặt $(ABCD)$ là mặt trên song song với mặt phẳng $(xOz)$ có các cạnh $a$ và $b$.)*`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng phương của $\vec{B} \perp (yOz) \implies \vec{B} \parallel Ox$ và đổi $B = 0.6 \times 10^{-6}\ \text{T}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Mặt $(ABFE)$: xác định $\vec{n}_{ABFE} \parallel \vec{B}$, diện tích $S_{ABFE} = ac = 1.5 \times 10^{-3}\ \text{m}^2$, tính $|\Phi_{ABFE}| = Bac = 9.0 \times 10^{-10}\ \text{Wb}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Mặt $(ABCD)$: chỉ rõ $\vec{n}_{ABCD} \parallel Oy \perp \vec{B}$ ($\cos 90^\circ = 0$) và kết luận $\Phi_{ABCD} = 0$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc kỹ hệ trục trên hình hộp: cạnh dọc $Ox$ là $b = 4\ \text{cm}$, dọc $Oy$ là $c = 5\ \text{cm}$, dọc $Oz$ là $a = 3\ \text{cm}$.`,
          String.raw`Vì $\vec{B} \perp (yOz)$ nên $\vec{B}$ song song trục $Ox$: xuyên vuông góc qua mặt $(ABFE) \subset (yOz)$ và song song với mặt $(ABCD) \parallel (xOz)$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Từ thông qua mặt $(ABFE)$ và mặt $(ABCD)$`,
            formula: String.raw`\begin{aligned}
B &= 0.6\ \mu\text{T} = 0.6 \times 10^{-6}\ \text{T}, \qquad \vec{B} \perp (yOz) \implies \vec{B} \parallel Ox \\
S_{ABFE} &= a \cdot c = (3 \times 10^{-2})(5 \times 10^{-2}) = 1.5 \times 10^{-3}\ \text{m}^2 \\
\left|\Phi_{ABFE}\right| &= B S_{ABFE} \left|\cos 0^\circ\right| = (0.6 \times 10^{-6})(1.5 \times 10^{-3}) = 9.0 \times 10^{-10}\ \text{Wb} \\
\vec{n}_{ABCD} &\parallel Oy \perp \vec{B} \implies \Phi_{ABCD} = B S_{ABCD}\cos 90^\circ = 0
\end{aligned}`,
            condition: String.raw`Lưu ý dấu: đề không chỉ rõ chiều $+Ox$ hay $-Ox$ của $\vec{B}$; nếu xét theo quy ước pháp tuyến hướng ra ngoài hình hộp kín (dọc $-Ox$ ở mặt $ABFE$) và $\vec{B}$ cùng chiều $+Ox$ thì $\Phi_{ABFE} = -9.0 \times 10^{-10}\ \text{Wb}$, còn về độ lớn là $9.0 \times 10^{-10}\ \text{Wb}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-flux-prism-box.svg',
            alt: 'Sơ đồ hình hộp chữ nhật kích thước a x b x c đặt trong từ trường đều B dọc trục Ox',
            title: String.raw`Minh họa từ thông qua các mặt $(ABFE)$ và $(ABCD)$ của hình hộp chữ nhật`,
            caption: String.raw`Đường sức $\vec{B} \parallel Ox$ xuyên vuông góc mặt $(ABFE)$ ($S = a c$) và song song với $4$ mặt bên còn lại (gồm $(ABCD)$ có $\Phi = 0$).`,
          },
        ],
        pitfalls: [
          String.raw`Gán nhầm kích thước mặt $(ABFE)$ thành $a \cdot b$ thay vì $a \cdot c$ do không đọc kỹ nhãn cạnh $a, b, c$ trên hình vẽ.`,
          String.raw`Quên đổi đơn vị từ $\text{cm}^2$ sang $\text{m}^2$ (hệ số $10^{-4}$) và $\mu\text{T}$ sang $\text{T}$ ($10^{-6}$).`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK3 2022–2023',
      },
      {
        id: 'phy00002-2223hk3-q3',
        number: 3,
        section: 'Câu 3 (1.0 điểm) — Định luật Faraday & Lenz cho khung dây hình thang vuông',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Cho vòng dây dẫn có dạng một hình thang vuông $ABCD$ với $AB = 30\ \text{cm}$, $CD = 50\ \text{cm}$ và góc $\alpha = \pi/3$, được đặt trong một từ trường vuông góc với mặt phẳng khung dây có độ lớn thay đổi theo thời gian theo quy luật $B = 7 + 9t\ (\text{T})$ với $t$ là thời gian. Điện trở của khung dây là $R = 5\ \Omega$. Xác định độ lớn và chiều của dòng điện cảm ứng trong khung dây.

*(Mô tả hình vẽ gốc: hình thang vuông $ABCD$ vuông tại $B$ và $C$ với đáy nhỏ $AB$ ở trên, đáy lớn $CD$ ở dưới, cạnh bên $BC$ thẳng đứng bên phải, góc nhọn $\widehat{ADC} = \alpha = \pi/3$ ở góc dưới bên trái. Cảm ứng từ $\vec{B}$ ký hiệu $\odot$ hướng vuông góc ra ngoài mặt phẳng hình vẽ.)*`,
        promptFigure: {
          src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
          alt: 'Sơ đồ tham khảo định luật Faraday-Lenz cho khung dây kín trong từ trường biến thiên',
          title: String.raw`Định luật Faraday–Lenz cho khung dây kín trong từ trường $B(t)$`,
          caption: String.raw`Sơ đồ tham khảo chiều dòng điện cảm ứng chống lại sự biến thiên từ thông; chú ý đối chiếu đúng chiều $\vec{B}$ ($\odot$) đang tăng trong khung hình thang vuông $ABCD$ của đề bài.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng chiều cao $h = (CD - AB)\tan 60^\circ = 20\sqrt{3}\ \text{cm}$ và diện tích $S = 0.08\sqrt{3} \approx 0.1386\ \text{m}^2$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Áp dụng định luật Faraday tính $|\varepsilon_c| = S\frac{dB}{dt} \approx 1.247\ \text{V}$ và $I_c = \frac{|\varepsilon_c|}{R} \approx 0.2494\ \text{A}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Áp dụng định luật Lenz ($\vec{B} \odot$ đang tăng $\implies \vec{B}_c \otimes$) xác định dòng cảm ứng chạy **cùng chiều kim đồng hồ** ($A \to B \to C \to D \to A$)`,
            points: 0.25,
          },
        ],
        thinkingSteps: [
          String.raw`Hạ đường cao $AH \perp CD$: đoạn $DH = CD - AB = 20\ \text{cm} \implies h = AH = DH\tan 60^\circ = 20\sqrt{3}\ \text{cm}$. Tính diện tích hình thang $S = \frac{AB + CD}{2}h$.`,
          String.raw`Do $\vec{B}$ vuông góc mặt khung và biến thiên tuyến tính ($\frac{dB}{dt} = 9\ \text{T}/\text{s} > 0$), suất điện động cảm ứng có độ lớn không đổi $|\varepsilon_c| = 9S$. Chiều dòng xác định từ $\vec{B} \odot$ tăng $\implies \vec{B}_c \otimes \implies$ theo chiều kim đồng hồ.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Diện tích khung dây, suất điện động và cường độ dòng cảm ứng`,
            formula: String.raw`\begin{aligned}
h &= (CD - AB)\tan\frac{\pi}{3} = (0.50 - 0.30)\sqrt{3} = 0.20\sqrt{3}\ \text{m} \approx 34.64\ \text{cm} \\
S &= \frac{AB + CD}{2}h = \frac{0.30 + 0.50}{2}\cdot 0.20\sqrt{3} = 0.08\sqrt{3}\ \text{m}^2 \approx 0.1386\ \text{m}^2 \\
\left|\varepsilon_c\right| &= \left|\frac{d\Phi}{dt}\right| = S\frac{dB}{dt} = 0.08\sqrt{3} \cdot 9 = 0.72\sqrt{3} \approx 1.247\ \text{V} \\
I_c &= \frac{\left|\varepsilon_c\right|}{R} = \frac{0.72\sqrt{3}}{5} \approx 0.2494\ \text{A}
\end{aligned}`,
            condition: String.raw`Do $\vec{B}$ hướng ra ngoài ($\odot$) và có độ lớn **tăng** theo thời gian ($\frac{dB}{dt} = +9 > 0$), theo định luật Lenz từ trường cảm ứng $\vec{B}_c$ hướng **vào trong** ($\otimes$). Theo quy tắc nắm tay phải, dòng cảm ứng chạy **theo chiều kim đồng hồ** ($A \to B \to C \to D \to A$).`,
          },
        ],
        pitfalls: [
          String.raw`Tính nhầm chiều cao $h = \frac{CD - AB}{2}\tan\alpha$ (nhầm hình thang vuông sang hình thang cân!).`,
          String.raw`Nhầm ký hiệu $\odot$ (hướng ra) với $\otimes$ (hướng vào) làm kết luận ngược chiều kim đồng hồ.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK3 2022–2023',
      },
      {
        id: 'phy00002-2223hk3-q4',
        number: 4,
        section: 'Câu 4 (1.0 điểm) — Giao thoa màng mỏng phủ trên thủy tinh',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Phủ lớp vật liệu mỏng chiết suất $1,42$, bề dày $500\ \text{nm}$ lên bản thủy tinh chiết suất $1,50$. Chiếu ánh sáng trắng thẳng góc xuống lớp vật liệu. Hỏi khi quan sát thấy và không thấy được những bước sóng nào. Biết ánh sáng trắng có bước sóng $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-2shifts.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên màng mỏng chiết suất 1.42 phủ trên thủy tinh chiết suất 1.50',
          title: String.raw`Giao thoa màng mỏng phủ trên thủy tinh ($n_0 < 1.42 < 1.50$)`,
          caption: String.raw`Sơ đồ phản xạ hai tia trên lớp phủ có chiết suất tăng dần từ không khí ($1.00$) sang màng ($1.42$) đến đế thủy tinh ($1.50$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng $1 < 1.42 < 1.50$ (cả 2 mặt đổi pha $\pi$), tính $2nd = 1420\ \text{nm}$ và tìm cực đại (nhìn thấy) $2nd = k\lambda$: $710\ \text{nm}$ ($k=2$) và $473.33\ \text{nm}$ ($k=3$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Lập điều kiện cực tiểu (không thấy) $2nd = (k + \frac{1}{2})\lambda$: chặn $k \in \{2, 3\}$ và tính đủ $568\ \text{nm}$ và $405.71\ \text{nm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`So sánh chiết suất ba lớp: $n_0 = 1.00 < n = 1.42 < n_g = 1.50$. Cả hai phản xạ (không khí $\to$ màng và màng $\to$ thủy tinh) đều đổi pha $\pi$, nên hiệu quang lộ đơn giản là $\Delta L = 2nd = 1420\ \text{nm}$.`,
          String.raw`Quan sát thấy (tăng cường phản xạ): $2nd = k\lambda$; không thấy (triệt tiêu phản xạ): $2nd = (k + \frac{1}{2})\lambda$. Chặn $k$ trong $[380;\; 760]\ \text{nm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Bước sóng quan sát thấy (cực đại) và không thấy (cực tiểu)`,
            formula: String.raw`\begin{aligned}
2nd &= 2 \cdot 1.42 \cdot 500 = 1420\ \text{nm} \qquad (n_0 = 1 < n = 1.42 < n_g = 1.50) \\
2nd &= k\lambda \implies 380 \le \frac{1420}{k} \le 760 \iff 1.87 \le k \le 3.74 \implies k \in \{2,\; 3\} \\
&\implies \lambda = 710\ \text{nm}\ (k = 2), \qquad \lambda \approx 473.33\ \text{nm}\ (k = 3) \\
2nd &= \left(k + \frac{1}{2}\right)\lambda \implies 380 \le \frac{1420}{k + 0.5} \le 760 \iff 1.37 \le k \le 3.24 \implies k \in \{2,\; 3\} \\
&\implies \lambda = 568\ \text{nm}\ (k = 2), \qquad \lambda \approx 405.71\ \text{nm}\ (k = 3)
\end{aligned}`,
            condition: String.raw`Quan sát **thấy**: $710\ \text{nm}$ và $473.33\ \text{nm}$. **Không thấy**: $568\ \text{nm}$ và $405.71\ \text{nm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Đảo ngược hai điều kiện cực đại và cực tiểu do quen tay với bài màng mỏng trong không khí.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK3 2022–2023',
      },
      {
        id: 'phy00002-2223hk3-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Câu hỏi mở: Liên hệ kiến thức Điện từ – Quang với chuyên ngành',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong các chương Từ học, Cảm ứng điện từ, Giao thoa ánh sáng, Nhiễu xạ ánh sáng.

a) Hãy cho biết một nội dung liên quan đến kiến thức các chương trên mà em cảm thấy thích thú nhất. Hãy giải thích tại sao?
b) Em hãy cho biết em đã (hoặc sẽ) vận dụng kiến thức ở câu (a) vào ngành học của em như thế nào?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Chọn đúng một nội dung cốt lõi thuộc Ch.3–6 và trình bày chính xác bản chất vật lý (công thức/nguyên lý liên quan)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Giải thích rõ ràng, có chiều sâu lý do nội dung đó thú vị (ý nghĩa khoa học hoặc bất ngờ trực giác)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Nêu được ứng dụng thực tế cụ thể gắn với chuyên ngành (CNTT/KHDL/Kỹ thuật/Khoa học tự nhiên)`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Mô tả rõ cơ chế vận dụng kiến thức vật lý đó vào bài toán, công nghệ hoặc dự án thực tế trong ngành`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đây là câu hỏi mở không có duy nhất một đáp án, nhưng điểm tối đa đòi hỏi phải nêu **đúng bản chất vật lý** (tránh nói chung chung) và kết nối **có cơ chế kỹ thuật rõ ràng** với ngành học.`,
          String.raw`Với sinh viên CNTT / Khoa học dữ liệu / Vật lý kỹ thuật, hai lựa chọn "ăn điểm tuyệt đối" là: (1) **Nhiễu xạ Fraunhofer & Giao thoa màng mỏng** (liên hệ biến đổi Fourier 2D trong xử lý ảnh, giới hạn phân giải quang khắc chip EUV, lớp phủ chống phản xạ camera); hoặc (2) **Cảm ứng điện từ** (sạc không dây chuẩn Qi, thẻ từ NFC/RFID, mạch lọc nhiễu $RL$).`,
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: String.raw`Đáp án gợi ý mẫu #1 (Góc nhìn CNTT / Thị giác máy tính & Vi mạch — Nhiễu xạ & Giao thoa)`,
            items: [
              String.raw`**Câu (a) — Chọn nội dung Nhiễu xạ ánh sáng (Chương 6):** Ảnh nhiễu xạ Fraunhofer của một khẩu độ thực chất là bình phương mô-đun **biến đổi Fourier hai chiều** của hàm truyền khẩu độ đó, đồng thời đặt ra giới hạn vật lý (tiêu chuẩn Rayleigh $\theta_{\min} = 1.22\lambda/D$) cho độ phân giải của mọi hệ quang học.`,
              String.raw`**Lý do thích thú:** Một hiện tượng vật lý thuần túy (sóng ánh sáng đi qua khe hẹp/lỗ tròn) lại trực tiếp "tính toán" phép biến đổi Fourier tức thời với tốc độ ánh sáng, nối liền quang học sóng với giải tích tần số không gian.`,
              String.raw`**Câu (b) — Vận dụng vào ngành CNTT / Khoa học dữ liệu:** (i) Hiểu sâu cơ chế lọc tần số không gian (FFT 2D), khử mờ điểm ảnh (PSF / Airy disk deconvolution) trong xử lý ảnh y khoa và thị giác máy tính; (ii) Nắm giới hạn bước sóng cực tím EUV ($\lambda = 13.5\ \text{nm}$) trong công nghệ quang khắc chế tạo chip bán dẫn hiện đại và kiến trúc phần cứng.`,
            ],
          },
          {
            type: 'bullets',
            title: String.raw`Đáp án gợi ý mẫu #2 (Góc nhìn Phần cứng / IoT / Vật lý ứng dụng — Cảm ứng điện từ & Giao thoa màng mỏng)`,
            items: [
              String.raw`**Câu (a) — Chọn nội dung Cảm ứng điện từ (Chương 4) hoặc Giao thoa màng mỏng (Chương 5):** Định luật Faraday ($\varepsilon_c = -d\Phi/dt$) cho phép truyền năng lượng và tín hiệu không tiếp xúc qua từ thông biến thiên; còn giao thoa màng mỏng ($2nd = (k+\frac{1}{2})\lambda$ hay $k\lambda$) cho phép thiết kế lớp phủ quang học triệt tiêu phản xạ.`,
              String.raw`**Câu (b) — Vận dụng thực tế:** Ứng dụng trong thiết kế/lập trình hệ thống đọc thẻ RFID/NFC, cảm biến tiệm cận cảm ứng trong IoT, sạc không dây, hoặc tối ưu cảm biến quang học/camera (lớp phủ chống chói AR tăng tỷ số tín hiệu trên nhiễu đầu vào cho mô hình AI nhận dạng ảnh).`,
            ],
          },
        ],
        pitfalls: [
          String.raw`Trả lời quá chung chung ("em thích từ học vì ứng dụng nhiều") mà không nêu đúng nguyên lý vật lý và cơ chế áp dụng cụ thể.`,
          String.raw`Chọn nhầm nội dung thuộc Chương 1–2 (tĩnh điện) thay vì 4 chương đề yêu cầu (Từ học, Cảm ứng điện từ, Giao thoa, Nhiễu xạ).`,
        ],
        relatedTopicId: 'PHY00002-review-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK3 2022–2023',
      },
      {
        id: 'phy00002-2223hk3-q6',
        number: 6,
        section: 'Câu 6 (2.0 điểm) — Phác thảo ảnh nhiễu xạ Fraunhofer của 4 khẩu độ hình học',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Hãy vẽ phác thảo ảnh nhiễu xạ của ánh sáng đơn sắc sau khi truyền qua cấu trúc nhỏ, có dạng hình học sau: (a) Hình tròn, (b) Hình vuông, (c) Hình khe hẹp, (d) Hình chữ F.

*(Mô tả hình khẩu độ gốc: 4 ô nền đen chứa lỗ truyền sáng màu trắng ở giữa gồm: **(a)** lỗ tròn nhỏ; **(b)** lỗ vuông nhỏ cạnh ngang–dọc; **(c)** khe hẹp nằm **ngang** kéo dài; **(d)** chữ **F** in hoa đứng thẳng.)*`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Hình (a) Lỗ tròn: vẽ đúng **đĩa Airy** gồm đốm sáng tròn lớn nhất ở tâm bao bởi các vòng sáng–tối đồng tâm mờ dần`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Hình (b) Lỗ vuông: vẽ đúng dạng **dấu cộng ($+$)** gồm cực đại trung tâm vuông và hai dãy vạch sáng phụ vuông góc dọc hai trục ngang–dọc ($\operatorname{sinc}^2\alpha \operatorname{sinc}^2\beta$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Hình (c) Khe hẹp nằm ngang: vẽ đúng dãy vạch nhiễu xạ trải theo phương **thẳng đứng** (vuông góc chiều dài khe!), vân trung tâm rộng gấp đôi các vân phụ`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Hình (d) Chữ F: vẽ đúng dạng dấu cộng bất đối xứng theo hai trục nhưng **phân bố cường độ có tâm đối xứng** (định lý Friedel), dải ngang từ nét dọc chữ F và dải dọc bị điều biến giao thoa bởi hai nét ngang`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Quy tắc vàng của nhiễu xạ Fraunhofer: chiều nào của khẩu độ **hẹp hơn** thì ảnh nhiễu xạ trải **rộng hơn** theo phương đó (tỷ lệ nghịch trong không gian Fourier: $\Delta\theta \sim \lambda/a$).`,
          String.raw`Do đó: khe hẹp **nằm ngang** (c) có kích thước dọc rất nhỏ nên vạch nhiễu xạ phải trải theo phương **thẳng đứng**!`,
          String.raw`Với chữ F (d): hàm truyền khẩu độ $t(x,y)$ là hàm thực ($0$ hoặc $1$), nên theo **định lý Friedel** $I(-\vec{k}) = |\mathcal{F}\{t\}(-\vec{k})|^2 = |\mathcal{F}\{t\}(\vec{k})^*|^2 = I(\vec{k})$ — ảnh cường độ **luôn có tâm đối xứng** dù chữ F không đối xứng!`,
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: String.raw`1. Đặc điểm hình học và vật lý của từng ảnh nhiễu xạ Fraunhofer`,
            items: [
              String.raw`**(a) Lỗ tròn — Đĩa Airy:** Cực đại trung tâm là hình tròn sáng mạnh nhất (chứa $\approx 84\%$ năng lượng), bao quanh bởi các **vòng sáng – tối đồng tâm** có cường độ giảm rất nhanh theo $I(\theta) \propto \left[\frac{2J_1(u)}{u}\right]^2$.`,
              String.raw`**(b) Lỗ vuông — Hình dấu cộng ($+$):** Cực đại trung tâm hình vuông sáng nhất ở giữa; từ tâm tỏa ra hai dãy vạch sáng phụ đối xứng dọc theo **phương ngang và phương thẳng đứng** (vuông góc với hai cặp cạnh của hình vuông), tuân theo $I(x,y) \propto \operatorname{sinc}^2(\alpha)\operatorname{sinc}^2(\beta)$ kèm các đốm cực yếu ở 4 góc phần tư.`,
              String.raw`**(c) Khe hẹp nằm ngang — Dãy vạch thẳng đứng:** Vì bề rộng theo phương đứng rất nhỏ so với chiều dài nằm ngang, ảnh nhiễu xạ là một **dãy vạch sáng trải dọc phương thẳng đứng** (VUÔNG GÓC với khe ngang!). Vân sáng trung tâm nằm ngang ở giữa có độ rộng theo phương đứng gấp đôi mỗi vân sáng phụ phía trên và dưới.`,
              String.raw`**(d) Hình chữ F — Dấu cộng điều biến có tâm đối xứng (Định lý Friedel):** Nét thẳng đứng dài của chữ F tạo ra **dải vạch nhiễu xạ trải theo phương ngang**; hai nét ngang song song của chữ F tạo ra **dải vạch trải theo phương thẳng đứng** bị chia nhỏ (điều biến) bởi các vân giao thoa hai khe song song. Ảnh cường độ **luôn đối xứng qua tâm** ($I(-x,-y) = I(x,y)$), khác hẳn hình dạng chữ F ban đầu!`,
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: String.raw`2. Phác thảo trực quan 4 ảnh nhiễu xạ (tâm O ở giữa mỗi khung)`,
            code: String.raw`  (a) Lỗ tròn          (b) Lỗ vuông        (c) Khe ngang        (d) Chữ F
  (Đĩa Airy)           (Dấu cộng +)        (Vạch THẲNG ĐỨNG)    (Đối xứng tâm)
+---------------+    +---------------+    +---------------+    +---------------+
|    .-----.    |    |       .       |    |      ===      |    |       :       |
|  .' .---. '.  |    |       |       |    |     =====     |    |       |       |
|  | ( (O) ) |  |    |  . --[O]-- .  |    |   =========   |    |  .===|O|===.  |
|  '. '---' .'  |    |       |       |    |     =====     |    |       |       |
|    '-----'    |    |       .       |    |      ===      |    |       :       |
+---------------+    +---------------+    +---------------+    +---------------+
  Vòng đồng tâm        2 trục ngang-dọc     Vuông góc khe!       Dải ngang mịn +
  mờ nhanh ra ngoài    + đốm mờ 4 góc       Vân giữa rộng 2x     dải dọc điều biến`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-aperture-patterns.svg',
            alt: 'Ảnh nhiễu xạ Fraunhofer 2D của lỗ tròn, lỗ vuông và khe hẹp',
            title: String.raw`3. Hình minh họa ảnh nhiễu xạ Fraunhofer qua lỗ tròn, lỗ vuông và khe hẹp`,
            caption: String.raw`Minh họa trực quan đĩa Airy (lỗ tròn), dấu cộng $+$ (lỗ vuông) và dải vân vuông góc phương khe (hình vẽ mẫu dùng khe dọc nên dải vân nằm ngang; với khe ngang của câu c thì xoay $90^\circ$ thành dải vân thẳng đứng).`,
          },
        ],
        pitfalls: [
          String.raw`Lỗi phổ biến nhất ở hình (c): vẽ các vạch nhiễu xạ trải theo phương **nằm ngang** cùng chiều với khe ngang (sai $90^\circ$!).`,
          String.raw`Lỗi phổ biến nhất ở hình (d): vẽ ảnh nhiễu xạ giống bóng hình chữ F mờ hoặc mất tính đối xứng tâm (vi phạm định lý Friedel cho khẩu độ thực).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK3 2022–2023',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 — HK2 2022–2023 · Ca 1 (29/06/2023, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-16.png
  // Cấu trúc: 5 câu tự luận × 2.0 điểm = 10.0 điểm
  // =========================================================================
  {
    id: 'mock-PHY00002-2022-2023-hk2-c1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 2 (Ca 1) · 2022–2023 — Vật lý đại cương 2',
    subtitle: '5 câu tự luận thật · Mã HP PHY00002 · Thi ngày 29/06/2023 (Ca 1: 7h45)',
    yearLabel: 'Đề thi thật · HK2 2022–2023 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 2 năm học 2022–2023 (Ca 1: 7h45, ngày 29/06/2023, Mã HP PHY00002)** — gồm **5 câu tự luận** ($5 \times 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** sử dụng tài liệu là **02 tờ A4 chép tay** khi làm bài.`,
      String.raw`Đề phủ đều toàn bộ 4 chương trọng tâm cuối kỳ: Từ trường dây uốn (Ch.3), Hạt mang điện trong từ trường đều (Ch.3), Cảm ứng điện từ trong solenoid (Ch.4), Giao thoa váng dầu trên nước (Ch.5) và Nhiễu xạ 1 khe (Ch.6).`,
      String.raw`Sau khi làm bài, nhấn **Nộp bài**, đối chiếu lời giải từng bước và tự tích chọn các mốc **Thang điểm chấm (Rubric)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2223hk2c1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Cảm ứng từ của dây dẫn uốn gồm hai tia thẳng & cung tròn',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một dây dẫn thẳng dài vô hạn có dòng điện cường độ $I = 2\ \text{A}$, được uốn cong như hình vẽ (góc ở tâm $\alpha = 120^\circ$). Đoạn $AB$ là một cung tròn tâm $O$, bán kính $R = 20\ \text{cm}$, $A$ nằm trên phương nối dài của $By$. Xác định phương, chiều và độ lớn của vectơ cảm ứng từ do dòng điện gây ra tại tâm $O$.

*(Mô tả hình vẽ gốc: giống hệt đề HK3 2022–2023 Câu 1 — tia thẳng $xA$ từ $-\infty$ bên trái nằm ngang sang phải tới $A$, cung tròn $AB$ chắn góc $\alpha = 120^\circ$ đi theo chiều kim đồng hồ tới $B$, và tia thẳng $By$ hướng thẳng đứng xuống dưới tới $\infty$ sao cho đường thẳng $AB$ đi dọc theo phương $By$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ tham khảo nguyên lý chồng chất từ trường cho dây dẫn uốn gồm hai tia thẳng và cung tròn',
          title: String.raw`Dây dẫn uốn gồm hai tia thẳng $xA, By$ và cung tròn $AB$ ($\alpha = 120^\circ$)`,
          caption: String.raw`Sơ đồ tham khảo tách dây dẫn uốn thành các đoạn tia thẳng nửa vô hạn và cung tròn tâm $O$; đối chiếu đúng dây cung $AB$ thẳng đứng của đề bài.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Phân tích đúng hình học ($\widehat{OAB} = \widehat{OBA} = 30^\circ$, $d_1 = \frac{R\sqrt{3}}{2}$, $d_3 = \frac{R}{2}$) và khẳng định cả 3 vectơ thành phần đều hướng vào trong ($\otimes$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng $B_{xA} = \frac{\sqrt{3}\mu_0 I}{4\pi R}$, $B_{By} = \frac{(2-\sqrt{3})\mu_0 I}{4\pi R}$ và $B_{AB} = \frac{\mu_0 I}{6R}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Cộng tổng thu gọn $B_O = \frac{\mu_0 I}{2R}\left(\frac{1}{\pi} + \frac{1}{3}\right) \approx 4.094 \times 10^{-6}\ \text{T}$, phương vuông góc mặt phẳng vòng dây, chiều $\otimes$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Tách dòng điện thành 3 phần: tia $xA$, cung tròn $AB$ và tia $By$. Do $A$ nằm trên phương nối dài của $By$, dây cung $AB$ thẳng đứng và $\triangle OAB$ cân tại $O$ có góc ở đỉnh $120^\circ \implies \widehat{OAB} = \widehat{OBA} = 30^\circ$.`,
          String.raw`Kiểm tra vị trí chân đường vuông góc từ $O$: nằm **trên** tia $xA$ (dùng dấu $+$ giữa $\sin 90^\circ$ và $\sin 30^\circ$), nhưng nằm **ngoài** tia $By$ (dùng dấu $-$ giữa $\sin 90^\circ$ và $\sin 60^\circ$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính từng thành phần cảm ứng từ tại tâm $O$`,
            formula: String.raw`\begin{aligned}
d_1 &= R\cos 30^\circ = \frac{R\sqrt{3}}{2}, \qquad d_3 = R\sin 30^\circ = \frac{R}{2} \\
B_{xA} &= \frac{\mu_0 I}{4\pi d_1}\left(\sin 90^\circ + \sin 30^\circ\right) = \frac{\sqrt{3}\mu_0 I}{4\pi R} \approx 1.732 \times 10^{-6}\ \text{T} \\
B_{By} &= \frac{\mu_0 I}{4\pi d_3}\left(\sin 90^\circ - \sin 60^\circ\right) = \frac{(2 - \sqrt{3})\mu_0 I}{4\pi R} \approx 2.679 \times 10^{-7}\ \text{T} \\
B_{AB} &= \frac{\mu_0 I (2\pi/3)}{4\pi R} = \frac{\mu_0 I}{6R} \approx 2.094 \times 10^{-6}\ \text{T}
\end{aligned}`,
            condition: String.raw`Áp dụng quy tắc nắm tay phải: cả $\vec{B}_{xA}$, $\vec{B}_{By}$ và $\vec{B}_{AB}$ đều vuông góc mặt phẳng hình vẽ, hướng **từ ngoài vào trong** ($\otimes$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Cảm ứng từ tổng hợp tại tâm $O$`,
            formula: String.raw`\begin{aligned}
B_O &= B_{xA} + B_{By} + B_{AB} = \frac{\mu_0 I}{2R}\left(\frac{1}{\pi} + \frac{1}{3}\right) \\
&= \frac{4\pi \times 10^{-7} \cdot 2}{2 \cdot 0.20}\left(\frac{1}{\pi} + \frac{1}{3}\right) \approx 4.094 \times 10^{-6}\ \text{T}
\end{aligned}`,
            condition: String.raw`Phương: vuông góc mặt phẳng vòng dây; chiều: từ ngoài vào trong ($\otimes$); độ lớn: $B_O \approx 4.094 \times 10^{-6}\ \text{T}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên trừ $\sin 60^\circ$ ở tia $By$ (lấy nhầm $\sin 90^\circ + \sin 60^\circ$) khiến số hạng $\sqrt{3}$ không triệt tiêu và sai kết quả.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2022–2023 (Ca 1)',
      },
      {
        id: 'phy00002-2223hk2c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — So sánh bán kính quỹ đạo & Lực Lorentz của proton và alpha',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một hạt proton ($q_p = +e,\; m_p = 1,67 \cdot 10^{-27}\ \text{kg}$) và hạt alpha ($q_\alpha = +2e,\; m_\alpha = 6,6 \cdot 10^{-27}\ \text{kg}$) có động năng $K = 3\ \text{MeV}$ ($1\ \text{MeV} = 1,6 \cdot 10^{-13}\ \text{J}$) bay thẳng góc vào trong từ trường đều có cảm ứng từ $B = 0,25\ \text{T}$.

a) So sánh bán kính quỹ đạo của hai hạt
b) Tính lực Lorentz tác dụng lên chúng trong từ trường.`,
        promptFigure: {
          src: '/figures/phy00002/c3-lorentz-motion.svg',
          alt: 'Sơ đồ quỹ đạo tròn của proton và hạt alpha bay thẳng góc vào từ trường đều',
          title: String.raw`Chuyển động tròn của proton và hạt alpha trong từ trường đều $\vec{B}$`,
          caption: String.raw`Hai hạt tích điện dương bay vuông góc vào từ trường đều chịu lực Lorentz hướng tâm tạo quỹ đạo tròn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập $R = \frac{\sqrt{2mK}}{|q|B}$, lập tỷ số $\frac{R_\alpha}{R_p} = \frac{1}{2}\sqrt{\frac{6.6}{1.67}} \approx 0.994 \approx 1$ (và tính cụ thể $R_p \approx 1.001\ \text{m}$, $R_\alpha \approx 0.995\ \text{m}$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính vận tốc hoặc dùng $F_L = |q|B\sqrt{\frac{2K}{m}}$ thu được $F_{L,p} \approx 9.590 \times 10^{-13}\ \text{N}$ và $F_{L,\alpha} \approx 9.648 \times 10^{-13}\ \text{N}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Từ $R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B}$, do cùng động năng $K$ và cùng từ trường $B$, ta so sánh ngay bằng tỷ số $\frac{R_\alpha}{R_p} = \frac{q_p}{q_\alpha}\sqrt{\frac{m_\alpha}{m_p}} = \frac{1}{2}\sqrt{\frac{6.6}{1.67}} \approx 0.994$ — gần bằng $1$ vì $m_\alpha \approx 4m_p$ trong khi $q_\alpha = 2q_p$!`,
          String.raw`Câu (b): Tính $K = 3 \times 1.6 \times 10^{-13} = 4.8 \times 10^{-13}\ \text{J}$, suy ra vận tốc từng hạt $v = \sqrt{2K/m}$ rồi tính $F_L = |q|vB$ (hoặc kiểm tra chéo qua $F_L = 2K/R$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — So sánh và tính bán kính quỹ đạo hai hạt`,
            formula: String.raw`\begin{aligned}
K &= 3\ \text{MeV} = 4.8 \times 10^{-13}\ \text{J}, \qquad R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B} \\
\frac{R_\alpha}{R_p} &= \frac{q_p}{q_\alpha}\sqrt{\frac{m_\alpha}{m_p}} = \frac{1}{2}\sqrt{\frac{6.6}{1.67}} \approx 0.9940 \approx 1 \\
R_p &= \frac{\sqrt{2 \cdot 1.67 \times 10^{-27} \cdot 4.8 \times 10^{-13}}}{1.6 \times 10^{-19} \cdot 0.25} \approx 1.001\ \text{m} \\
R_\alpha &= \frac{\sqrt{2 \cdot 6.6 \times 10^{-27} \cdot 4.8 \times 10^{-13}}}{2 \cdot 1.6 \times 10^{-19} \cdot 0.25} \approx 0.995\ \text{m}
\end{aligned}`,
            condition: String.raw`Bán kính quỹ đạo của hai hạt gần như bằng nhau ($R_\alpha \approx 0.994\,R_p$, hạt alpha có bán kính nhỏ hơn proton khoảng $0.6\%$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Độ lớn lực Lorentz tác dụng lên từng hạt`,
            formula: String.raw`\begin{aligned}
v_p &= \sqrt{\frac{2K}{m_p}} \approx 2.398 \times 10^7\ \text{m}/\text{s}, \qquad v_\alpha = \sqrt{\frac{2K}{m_\alpha}} \approx 1.206 \times 10^7\ \text{m}/\text{s} \\
F_{L,p} &= q_p v_p B = (1.6 \times 10^{-19})(2.3976 \times 10^7)(0.25) \approx 9.590 \times 10^{-13}\ \text{N} \\
F_{L,\alpha} &= q_\alpha v_\alpha B = 2(1.6 \times 10^{-19})(1.2060 \times 10^7)(0.25) \approx 9.648 \times 10^{-13}\ \text{N}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm $v$ bằng nhau cho hai hạt (đề cho cùng **động năng** $K$, không phải cùng vận tốc $v$!).`,
          String.raw`Bấm nhầm đơn vị đề cho sẵn: $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$, nên $3\ \text{MeV} = 4.8 \times 10^{-13}\ \text{J}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2022–2023 (Ca 1)',
      },
      {
        id: 'phy00002-2223hk2c1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Từ thông & Suất điện động cảm ứng trong lõi ống dây solenoid',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một khung kim loại hình chữ nhật có cạnh $a = 10,0\ \text{cm}$ và $b = 20,0\ \text{cm}$ đặt đồng trục với lõi của một ống dây dài (solenoid) có $133,0$ vòng dây/$\text{m}$ mang dòng điện $I = 3,0 \cdot (1,0 - e^{-0,5t})$, với $I$ có đơn vị $\text{A}$, $t$ tính bằng $\text{s}$. Hãy xác định:

a. Từ thông đi qua khung kim loại hình chữ nhật.
b. Độ lớn sức điện động cảm ứng trong khung dây hình chữ nhật tại thời điểm $2,0\ \text{s}$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-solenoid-toroid.svg',
          alt: 'Sơ đồ mặt cắt ống dây solenoid dài với đường sức từ đều dọc theo trục lõi',
          title: String.raw`Từ trường đều bên trong lõi ống dây solenoid dài`,
          caption: String.raw`Sơ đồ tham khảo đường sức từ đều song song với trục bên trong lõi solenoid dài (bảng bên trái).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính diện tích $S = ab = 0.02\ \text{m}^2$, viết $B(t) = \mu_0 n I(t)$ và tính $\Phi_m(t) \approx 1.003 \times 10^{-5}(1 - e^{-0.5t})\ \text{Wb}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Lấy đạo hàm $|\varepsilon_c(t)| = \left|\frac{d\Phi_m}{dt}\right| = 0.5\Phi_{\max} e^{-0.5t}$ và tính tại $t = 2.0\ \text{s}$ ra $|\varepsilon_c(2.0)| \approx 1.845 \times 10^{-6}\ \text{V}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Trong lòng ống dây dài lý tưởng (solenoid) có mật độ vòng dây $n = 133.0\ \text{m}^{-1}$, từ trường đều dọc theo trục có độ lớn $B(t) = \mu_0 n I(t)$.`,
          String.raw`Khung chữ nhật đặt đồng trục (mặt khung vuông góc trục ống dây, nằm gọn trong lõi ống dây) nên $\Phi_m(t) = B(t)S = \mu_0 n ab \cdot I(t)$. Sau đó lấy đạo hàm theo thời gian $t$ tìm $|\varepsilon_c(t)| = \left|\frac{d\Phi_m}{dt}\right|$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Biểu thức từ thông qua khung chữ nhật`,
            formula: String.raw`\begin{aligned}
S &= a b = (0.10)(0.20) = 0.02\ \text{m}^2, \qquad n = 133.0\ \text{m}^{-1} \\
B(t) &= \mu_0 n I(t) = (4\pi \times 10^{-7})(133.0)\cdot 3.0\left(1 - e^{-0.5t}\right) \\
\Phi_m(t) &= B(t)S = (4\pi \times 10^{-7})(133.0)(0.02)(3.0)\left(1 - e^{-0.5t}\right) \\
&\approx 1.003 \times 10^{-5}\left(1 - e^{-0.5t}\right)\ (\text{Wb})
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Độ lớn suất điện động cảm ứng tại $t = 2.0\ \text{s}$`,
            formula: String.raw`\begin{aligned}
\left|\varepsilon_c(t)\right| &= \left|\frac{d\Phi_m}{dt}\right| = \left(1.0028 \times 10^{-5}\right)(0.5)e^{-0.5t} \\
\left|\varepsilon_c(2.0)\right| &= \left(1.0028 \times 10^{-5}\right)(0.5)e^{-1} \approx 1.845 \times 10^{-6}\ \text{V}
\end{aligned}`,
            condition: String.raw`Độ lớn suất điện động cảm ứng tại thời điểm $t = 2.0\ \text{s}$ là $1.845 \times 10^{-6}\ \text{V}$ (hay $1.845\ \mu\text{V}$).`,
          },
        ],
        pitfalls: [
          String.raw`Quên nhân thừa số $0.5$ khi lấy đạo hàm $\frac{d}{dt}\left(1 - e^{-0.5t}\right) = +0.5e^{-0.5t}$.`,
          String.raw`Quên đổi diện tích từ $\text{cm}^2$ sang $\text{m}^2$ ($200\ \text{cm}^2 = 0.02\ \text{m}^2$).`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2022–2023 (Ca 1)',
      },
      {
        id: 'phy00002-2223hk2c1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Giao thoa váng dầu mỏng nổi trên mặt nước',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một lớp váng dầu mỏng có chiết suất $n = 1,50$ nổi trên mặt nước (chiết suất của nước là $1,33$). Bề dày lớp dầu là $0,4\ \mu\text{m}$. Chiếu ánh sáng nhìn thấy (bước sóng từ $0,38\ \mu\text{m}$ đến $0,76\ \mu\text{m}$) thẳng góc lên lớp váng dầu. Hỏi khi quan sát thấy và không thấy được những bước sóng nào?`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên váng dầu mỏng nổi trên mặt nước',
          title: String.raw`Giao thoa trên váng dầu nổi trên mặt nước ($n_0 < 1.50 > 1.33$)`,
          caption: String.raw`Sơ đồ hai tia phản xạ khi lớp dầu ($n = 1.50$) có chiết suất lớn hơn cả không khí ($n_0 = 1$) lẫn nước ($n_w = 1.33$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng bậc chiết suất $n_0 = 1 < n = 1.50 > n_w = 1.33$ (chỉ mặt trên đổi pha $\pi$) và tính $2nd = 1200\ \text{nm}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Quan sát thấy (cực đại) $2nd = (k + \frac{1}{2})\lambda$: chặn $k = 2$ và tính đúng $\lambda = 480\ \text{nm}$ ($0.48\ \mu\text{m}$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Không thấy (cực tiểu) $2nd = k\lambda$: chặn $k \in \{2, 3\}$ và tính đủ $\lambda = 600\ \text{nm}$ và $400\ \text{nm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra bậc chiết suất ba lớp: không khí ($1.00$) $<$ dầu ($1.50$) $>$ nước ($1.33$). Chỉ tia phản xạ ở mặt trên (không khí $\to$ dầu) đổi pha $\pi$, tia ở mặt dưới (dầu $\to$ nước) KHÔNG đổi pha $\pi$.`,
          String.raw`Do đó điều kiện giống màng mỏng trong không khí: cực đại (nhìn thấy) là $2nd = (k + \frac{1}{2})\lambda$, còn cực tiểu (không thấy) là $2nd = k\lambda$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tìm bước sóng quan sát thấy (cực đại) và không thấy (cực tiểu)`,
            formula: String.raw`\begin{aligned}
2nd &= 2 \cdot 1.50 \cdot 400 = 1200\ \text{nm} \qquad (n_0 = 1.00 < n = 1.50 > n_w = 1.33) \\
2nd &= \left(k + \frac{1}{2}\right)\lambda \implies 380 \le \frac{1200}{k + 0.5} \le 760 \iff 1.08 \le k \le 2.66 \implies k = 2 \\
&\implies \lambda = \frac{1200}{2.5} = 480\ \text{nm} = 0.48\ \mu\text{m} \\
2nd &= k\lambda \implies 380 \le \frac{1200}{k} \le 760 \iff 1.58 \le k \le 3.16 \implies k \in \{2,\; 3\} \\
&\implies \lambda = 600\ \text{nm}\ (k = 2), \qquad \lambda = 400\ \text{nm}\ (k = 3)
\end{aligned}`,
            condition: String.raw`Quan sát **thấy**: $\lambda = 480\ \text{nm}$ ($0.48\ \mu\text{m}$). **Không thấy**: $\lambda = 600\ \text{nm}$ ($0.60\ \mu\text{m}$) và $\lambda = 400\ \text{nm}$ ($0.40\ \mu\text{m}$).`,
          },
        ],
        pitfalls: [
          String.raw`Tưởng váng dầu trên nước có cả hai mặt đổi pha $\pi$ giống màng phủ trên thủy tinh chiết suất cao — phải luôn so sánh $n$ với chiết suất nền $n_w$ ($1.50 > 1.33$)!`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2022–2023 (Ca 1)',
      },
      {
        id: 'phy00002-2223hk2c1-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Tỷ lệ bề rộng vân sáng trung tâm & bề rộng khe hẹp',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong thí nghiệm nhiễu xạ qua một khe hẹp, khi khe hẹp có bề rộng bằng $3,2 \cdot 10^{-5}\ \text{m}$ thì quan sát được vân sáng trung tâm có bề rộng $1,2\ \text{cm}$. Giữ nguyên các điều kiện thí nghiệm, chỉ thay khe này bằng khe khác thì vân sáng trung tâm có bề rộng $1,9\ \text{cm}$. Tính bề rộng khe thứ hai này, nếu góc xác định vị trí vân tối trên màn là nhỏ?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và bề rộng vân sáng trung tâm',
          title: String.raw`Nhiễu xạ qua một khe hẹp và bề rộng vân sáng trung tâm`,
          caption: String.raw`Sơ đồ phân bố cường độ nhiễu xạ một khe minh họa mối liên hệ giữa bề rộng khe $a$ và bề rộng cực đại trung tâm.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết đúng công thức bề rộng vân sáng trung tâm góc nhỏ $\Delta y_0 = \frac{2\lambda D}{a}$ và rút ra tỷ lệ nghịch $a_1 \Delta y_{01} = a_2 \Delta y_{02}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Thay số chính xác và thu được $a_2 \approx 2.021 \times 10^{-5}\ \text{m}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Với góc nhỏ, bề rộng vân sáng trung tâm là $\Delta y_0 = \frac{2\lambda D}{a}$. Khi giữ nguyên bước sóng $\lambda$ và khoảng cách màn $D$, $\Delta y_0$ tỷ lệ nghịch với bề rộng khe $a$.`,
          String.raw`Kiểm tra trực giác: vân sáng trung tâm mở rộng từ $1.2\ \text{cm}$ lên $1.9\ \text{cm}$ $\implies$ khe thứ hai phải **hẹp hơn** khe thứ nhất ($a_2 < 3.2 \times 10^{-5}\ \text{m}$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính bề rộng khe thứ hai $a_2$`,
            formula: String.raw`\begin{aligned}
\Delta y_0 &= \frac{2\lambda D}{a} \implies a_1 \Delta y_{01} = a_2 \Delta y_{02} = 2\lambda D \\
a_2 &= a_1 \frac{\Delta y_{01}}{\Delta y_{02}} = \left(3.2 \times 10^{-5}\right)\frac{1.2}{1.9} \approx 2.021 \times 10^{-5}\ \text{m}
\end{aligned}`,
            condition: String.raw`Bề rộng khe thứ hai xấp xỉ $2.021 \times 10^{-5}\ \text{m}$ (hay $20.21\ \mu\text{m}$).`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm tỷ lệ thuận $a_2 = a_1 \frac{1.9}{1.2}$ thay vì tỷ lệ nghịch (khe càng hẹp, nhiễu xạ càng mạnh nên vân trung tâm càng rộng!).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2022–2023 (Ca 1)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 5 — HK1 2022–2023 (07/01/2023, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-15.png (CK 22231 / PHY00002)
  // Cấu trúc: 4 câu tự luận (3 + 2 + 3 + 2 = 10.0 điểm)
  // =========================================================================
  {
    id: 'mock-PHY00002-2022-2023-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 1 · 2022–2023 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 07/01/2023',
    yearLabel: 'Đề thi thật · HK1 2022–2023',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 1 năm học 2022–2023 (ngày 07/01/2023, Mã HP PHY00002)** — gồm **4 câu tự luận** ($3 + 2 + 3 + 2 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi: Sách bài học và bài tập Vật lý đại cương 2, 02 tờ chép tay tài liệu, Slide bài giảng Vật lý đại cương 2, máy tính Casio hoặc tương đương.`,
      String.raw`Đề kết hợp đồ thị hàm chuẩn hóa $B_x/B_0$ trên trục vòng dây tròn (Câu 1a), hệ 3 dây dẫn song song (Câu 1b), ngắt mạch $RL$ (Câu 2), màng mỏng trên nhôm (Câu 3) và đếm tổng số vân sáng nhiễu xạ 1 khe (Câu 4).`,
      String.raw`Sau khi làm bài, nhấn **Nộp bài**, đối chiếu lời giải từng bước và tự tích chọn các mốc **Thang điểm chấm (Rubric)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2223hk1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Đồ thị Bx/B0 vòng dây tròn & Lực từ trên hệ 3 dây song song',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`1a. Cho vòng dây dẫn tròn bán kính $R$ có chứa dòng điện $I$, hãy vẽ đồ thị mô tả dáng điệu thay đổi tỷ số $B_x/B_0$ theo tỷ số $x/R$ trong đoạn $x = 0$ và $x = 4R$? Trong đó $B_0$ và $B_x$ là cảm ứng từ tại tâm và tại vị trí $x$.

1b. Cho 3 đoạn dây $1, 2$ và $3$ có các chiều và các thông số như hình. Hãy tính tổng lực tác dụng lên các đoạn dây $1$ và $2$.

*(Mô tả hình vẽ gốc Câu 1b: ba đoạn dây dẫn thẳng song song nằm ngang dài $l = 50\ \text{cm}$, xếp từ trên xuống dưới là dây $1$, dây $2$, dây $3$; khoảng cách giữa dây $1$ và dây $2$ là $d = 2,0\ \text{cm}$, giữa dây $2$ và dây $3$ là $d = 2,0\ \text{cm}$. Chiều và cường độ dòng điện: dây $1$ mang $I_1 = 10\ \text{A}$ hướng sang **phải**; dây $2$ mang $I_2 = 15\ \text{A}$ hướng sang **trái**; dây $3$ mang $I_3 = 20\ \text{A}$ hướng sang **phải**.)*`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (1a): Thiết lập đúng hàm $\frac{B_x}{B_0} = \left(1 + (x/R)^2\right)^{-3/2}$ và lập bảng giá trị tại các mốc $x/R = 0, 0.5, 1, 2, 3, 4$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (1a): Vẽ đúng dáng điệu đồ thị (cực đại $1$ với tiếp tuyến ngang tại $0$, điểm uốn tại $x/R = 0.5$, giảm nhanh về $0.0143$ tại $x/R = 4$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (1b): Tính đúng $F_{21} = 7.5 \times 10^{-4}\ \text{N}$ ($\uparrow$), $F_{31} = 5.0 \times 10^{-4}\ \text{N}$ ($\downarrow$) và hợp lực lên dây 1: $F_1 = 2.5 \times 10^{-4}\ \text{N}$ (hướng lên)`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (1b): Tính đúng $F_{12} = 7.5 \times 10^{-4}\ \text{N}$ ($\downarrow$), $F_{32} = 1.5 \times 10^{-3}\ \text{N}$ ($\uparrow$) và hợp lực lên dây 2: $F_2 = 7.5 \times 10^{-4}\ \text{N}$ (hướng lên)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (1a): Chia $B_x = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$ cho $B_0 = \frac{\mu_0 I}{2R}$ thu được hàm không thứ nguyên $f(u) = (1 + u^2)^{-3/2}$ với $u = x/R$. Kiểm tra đạo hàm $f'(0) = 0$ (đỉnh phẳng tại $u = 0$) và $f''(u) = 0 \iff u = 0.5$ (điểm uốn) để vẽ dáng cong chuẩn xác.`,
          String.raw`Câu (1b): Ghi nhớ quy tắc: hai dòng **cùng chiều hút nhau**, **ngược chiều đẩy nhau**. Khoảng cách giữa dây 1 và dây 3 là $2d = 4.0\ \text{cm}$. Xác định chiều từng lực thành phần lên dây 1 và dây 2 rồi cộng đại số.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (1a) — Biểu thức tỷ số $B_x/B_0$ theo $u = x/R$`,
            formula: String.raw`\begin{aligned}
B_0 &= \frac{\mu_0 I}{2R}, \qquad B_x = \frac{\mu_0 I R^2}{2\left(R^2 + x^2\right)^{3/2}} \\
\frac{B_x}{B_0} &= \left[1 + \left(\frac{x}{R}\right)^2\right]^{-3/2} = \left(1 + u^2\right)^{-3/2}, \qquad u = \frac{x}{R} \in [0;\; 4]
\end{aligned}`,
            condition: String.raw`Hàm $f(u)$ đạt cực đại $1$ tại $u = 0$ (với $f'(0) = 0$), có điểm uốn tại $u = 0.5$ ($f''(0.5) = 0$) rồi giảm nhanh về $0$ theo tỷ lệ $\sim u^{-3}$ khi $u \gg 1$.`,
          },
          {
            type: 'table',
            title: String.raw`Bảng giá trị chuẩn hóa $B_x/B_0$ trên đoạn $x/R \in [0;\; 4]$`,
            headers: [
              String.raw`$u = x/R$`,
              String.raw`$0$`,
              String.raw`$0.5$`,
              String.raw`$1$`,
              String.raw`$2$`,
              String.raw`$3$`,
              String.raw`$4$`,
            ],
            rows: [
              [
                String.raw`$B_x/B_0$`,
                String.raw`$1.0000$`,
                String.raw`$0.7155$`,
                String.raw`$0.3536$`,
                String.raw`$0.0894$`,
                String.raw`$0.0316$`,
                String.raw`$0.0143$`,
              ],
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: 'Phác thảo đồ thị Bx/B0 theo x/R trên đoạn [0; 4]',
            code: String.raw`Bx/B0
1.0 |*..
    |   '*.  (điểm uốn tại u = 0.5, y = 0.716)
0.7 |      *
    |       \
0.4 |        * (u = 1, y = 0.354)
    |         '.
0.1 |           '---* (u = 2, y = 0.089)
0.0 +----------------*--------*----> x/R
    0       1        2        3        4`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-circular-loop-axis.svg',
            alt: 'Đồ thị chuẩn hóa tỷ số cảm ứng từ Bx/B0 theo x/R trên trục vòng dây tròn',
            title: String.raw`Đồ thị chuẩn hóa $B_x/B_0 = \left(1 + (x/R)^2\right)^{-3/2}$ trên trục vòng dây tròn`,
            caption: String.raw`Đồ thị đối xứng quanh $x = 0$ đạt cực đại $1$ với tiếp tuyến ngang, điểm uốn tại $|x/R| = 0.5$ và giảm nhanh về $0$ khi $x/R$ tăng.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (1b) — Hợp lực từ tác dụng lên dây 1 và dây 2`,
            formula: String.raw`\begin{aligned}
F_{ij} &= \frac{\mu_0 I_i I_j l}{2\pi r_{ij}}, \qquad l = 0.50\ \text{m}, \qquad d = 0.02\ \text{m} \\
F_{21} &= \frac{2 \times 10^{-7} \cdot 10 \cdot 15 \cdot 0.50}{0.02} = 7.5 \times 10^{-4}\ \text{N} \quad (\uparrow) \\
F_{31} &= \frac{2 \times 10^{-7} \cdot 10 \cdot 20 \cdot 0.50}{0.04} = 5.0 \times 10^{-4}\ \text{N} \quad (\downarrow) \\
F_1 &= F_{21} - F_{31} = 2.5 \times 10^{-4}\ \text{N} \quad (\uparrow) \\
F_{12} &= F_{21} = 7.5 \times 10^{-4}\ \text{N} \quad (\downarrow) \\
F_{32} &= \frac{2 \times 10^{-7} \cdot 15 \cdot 20 \cdot 0.50}{0.02} = 1.5 \times 10^{-3}\ \text{N} = 15.0 \times 10^{-4}\ \text{N} \quad (\uparrow) \\
F_2 &= F_{32} - F_{12} = 7.5 \times 10^{-4}\ \text{N} \quad (\uparrow)
\end{aligned}`,
            condition: String.raw`Kết luận: lực tổng hợp lên dây 1 có độ lớn $F_1 = 2.5 \times 10^{-4}\ \text{N}$ hướng **lên trên**; lực tổng hợp lên dây 2 có độ lớn $F_2 = 7.5 \times 10^{-4}\ \text{N}$ hướng **lên trên**.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-ampere-force-parallel.svg',
            alt: 'Sơ đồ quy tắc lực hút và lực đẩy giữa các dòng điện thẳng song song',
            title: String.raw`Minh họa Câu (1b) — Quy tắc lực tương tác giữa các dòng song song`,
            caption: String.raw`Hai dòng cùng chiều hút nhau ($F_{31}$), hai dòng ngược chiều đẩy nhau ($F_{21}, F_{12}, F_{32}$).`,
          },
        ],
        pitfalls: [
          String.raw`Vẽ đồ thị $B_x/B_0$ dạng đường thẳng giảm tuyến tính hoặc góc nhọn tại $x = 0$ thay vì đỉnh phẳng có điểm uốn tại $x/R = 0.5$.`,
          String.raw`Quên nhân đôi khoảng cách $r_{13} = 2d = 4.0\ \text{cm}$ khi tính $F_{31}$.`,
          String.raw`Nhầm chiều $F_{31}$ (dây 1 và dây 3 cùng sang phải nên **hút** nhau $\implies \vec{F}_{31}$ kéo dây 1 xuống dưới).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2022–2023',
      },
      {
        id: 'phy00002-2223hk1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Suất điện động tự cảm & Năng lượng từ trường mạch RL',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nguồn điện có suất điện động $\varepsilon = 50\ (\text{V})$ mắc nối tiếp với cuộn dây thuần điện trở *(lưu ý đề gốc in nhầm từ "cuộn dây thuần cảm")* có độ tự cảm $L = 0,5\ (\text{H})$, điện trở $R = 10\ (\Omega)$ và khóa $K$. Khi khóa $K$ mở, cường độ dòng điện chạy qua cuộn dây có dạng: $i = \dfrac{\varepsilon}{R} e^{-t/\tau_L}\ (\text{A})$, với $\tau_L$ là thời gian tự cảm, $\tau_L = L/R$.

a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $15\ (\text{ms})$ kể từ khi $K$ mở.
b) Tính năng lượng từ trường $W_m$ giải phóng sau thời gian $t = 2\tau_L$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL và đồ thị quá độ dòng điện khi mở khóa K',
          title: String.raw`Mạch $RL$ trong quá trình ngắt khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đặc trưng suy giảm dòng điện theo hằng số thời gian tự cảm $\tau_L$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\tau_L = 0.05\ \text{s} = 50\ \text{ms}$, đạo hàm $\varepsilon_{tc} = \varepsilon e^{-t/\tau_L}$ và tính $\varepsilon_{tc}(15\ \text{ms}) = 50e^{-0.3} \approx 37.04\ \text{V}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $W_m(2\tau_L) = \frac{1}{2}LI_0^2 e^{-4} \approx 0.1145\ \text{J}$ theo quy ước slide Ch.4 HCMUS (và ghi chú phần đã tỏa ra $\Delta W = W_0 - W_m(2\tau_L) \approx 6.136\ \text{J}$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Cùng khuôn bài với HK1 2023–2024 Câu 2: tính $\tau_L = L/R = 50\ \text{ms}$, $I_0 = \varepsilon/R = 5\ \text{A}$, suy ra $\varepsilon_{tc}(t) = \varepsilon e^{-t/\tau_L}$.`,
          String.raw`Ở câu (b), tính cả giá trị tức thời $W_m(2\tau_L) = W_0 e^{-4} \approx 0.1145\ \text{J}$ theo đáp án chuẩn slide Chương 4 HCMUS và ghi kèm năng lượng tỏa ra $\Delta W = W_0(1 - e^{-4}) \approx 6.136\ \text{J}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm tại $t = 15\ \text{ms}$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.5}{10} = 0.05\ \text{s} = 50\ \text{ms}, \qquad I_0 = \frac{\varepsilon}{R} = \frac{50}{10} = 5\ \text{A} \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L} \\
\varepsilon_{tc}(15\ \text{ms}) &= 50 e^{-15/50} = 50 e^{-0.3} \approx 37.04\ \text{V}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường sau thời gian $t = 2\tau_L$`,
            formula: String.raw`\begin{aligned}
W_0 &= \frac{1}{2}L I_0^2 = \frac{1}{2}(0.5)(5)^2 = 6.25\ \text{J} \\
W_m(2\tau_L) &= \frac{1}{2}L i(2\tau_L)^2 = W_0 e^{-4} = 6.25 e^{-4} \approx 0.1145\ \text{J} \\
\Delta W &= W_0 - W_m(2\tau_L) = 6.25\left(1 - e^{-4}\right) \approx 6.136\ \text{J}
\end{aligned}`,
            condition: String.raw`Theo quy ước công thức $W_m(t) = \frac{1}{2}Li(t)^2$ trong slide Chương 4 HCMUS: $W_m(2\tau_L) \approx 0.1145\ \text{J}$ (năng lượng còn lại tại $2\tau_L$); phần năng lượng đã chuyển hóa thành nhiệt trên $R$ là $\Delta W \approx 6.136\ \text{J}$.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $t = 15\ \text{ms}$ mà không cùng đơn vị với $\tau_L = 0.05\ \text{s}$.`,
          String.raw`Dùng $e^{-2}$ thay vì $e^{-4}$ khi bình phương $i(2\tau_L) = I_0 e^{-2}$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2022–2023',
      },
      {
        id: 'phy00002-2223hk1-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Giao thoa màng mỏng trong không khí & trên bản nhôm',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong phòng thí nghiệm, một sinh viên thực hiện phép đo chiết suất $n$ của một vật liệu $X$ bằng cách đặt lớp vật liệu $X$ dày $t = 600\ (\text{nm})$ lên giá đỡ xung quanh là không khí. Chiếu thẳng góc chùm ánh sáng nhìn thấy lên vật liệu $X$. Quan sát các tia phản xạ sinh viên thấy có 2 tia sáng có bước sóng $\lambda_1 = 500\ (\text{nm})$ và $\lambda_2 = 400\ (\text{nm})$ còn thiếu trong phổ ánh sáng nhìn thấy.

a) Tính chiết suất $n$ của vật liệu $X$.
b) Đặt lớp vật liệu này nằm lên bản nhôm có chiết suất $n_1 = 2,75$. Lặp lại thí nghiệm tương tự. Hỏi, sinh viên quan sát thấy các bước sóng nào trong phổ ánh sáng nhìn thấy? Biết phổ ánh sáng nhìn thấy có bước sóng $380\ (\text{nm}) \le \lambda \le 760\ (\text{nm})$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên bản mỏng vật liệu X đặt trong không khí',
          title: String.raw`Câu (a) — Lớp vật liệu $X$ đặt trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Sơ đồ phản xạ hai tia trên lớp mỏng trong không khí ở câu (a); ở câu (b) xét tiếp trường hợp đặt trên bản nhôm $n_1 = 2.75$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Lập đúng điều kiện cực tiểu phản xạ trong không khí $2nt = k_1\lambda_1 = (k_1+1)\lambda_2$ và tìm $k_1 = 4,\; k_2 = 5$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính chính xác $2nt = 2000\ \text{nm} \implies n = \frac{5}{3} \approx 1.667$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Xác định $1 < n < n_1 = 2.75$ nên điều kiện quan sát thấy (cực đại) là $2nt = k\lambda$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tìm đủ 3 giá trị $k \in \{3, 4, 5\}$ cho $666.67\ \text{nm}$, $500\ \text{nm}$ và $400\ \text{nm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Trong không khí ($n_0 = 1 < n$), cực tiểu phản xạ thỏa $2nt = k\lambda$. Với hai bước sóng thiếu liên tiếp $500\ \text{nm}$ và $400\ \text{nm}$, ta giải $500 k_1 = 400(k_1 + 1) \implies k_1 = 4 \implies 2nt = 2000\ \text{nm}$, chia cho $2t = 1200\ \text{nm}$ ra $n = 5/3 \approx 1.667$.`,
          String.raw`Câu (b): Vì $1 < 1.667 < 2.75$, cả hai mặt đều có bước nhảy pha $\pi$, nên cực đại phản xạ lại thỏa $2nt = k\lambda \implies \lambda = 2000/k$ với $k \in \{3, 4, 5\}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Chiết suất $n$ của vật liệu $X$`,
            formula: String.raw`\begin{aligned}
2nt &= k_1 \lambda_1 = (k_1 + 1)\lambda_2 \implies 500 k_1 = 400(k_1 + 1) \implies k_1 = 4 \\
2nt &= 4 \times 500 = 2000\ \text{nm} \implies n = \frac{2000}{2 \times 600} = \frac{5}{3} \approx 1.667
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng quan sát thấy khi phủ trên bản nhôm ($n_1 = 2.75$)`,
            formula: String.raw`\begin{aligned}
n_0 = 1 &< n = \frac{5}{3} < n_1 = 2.75 \implies \Delta L = 2nt = k\lambda \\
380 &\le \frac{2000}{k} \le 760 \iff 2.63 \le k \le 5.26 \implies k \in \{3,\; 4,\; 5\} \\
k = 3 &\implies \lambda \approx 666.67\ \text{nm}, \qquad k = 4 \implies \lambda = 500\ \text{nm}, \qquad k = 5 \implies \lambda = 400\ \text{nm}
\end{aligned}`,
            condition: String.raw`Ba bước sóng quan sát thấy trong vùng khả kiến là $666.67\ \text{nm}$, $500\ \text{nm}$ và $400\ \text{nm}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ lớp vật liệu mỏng đặt trên bản nhôm chiết suất cao hơn với hai lần đảo pha',
            title: String.raw`Minh họa Câu (b) — Lớp vật liệu $X$ trên bản nhôm ($1 < 5/3 < 2.75$)`,
            caption: String.raw`Cả hai mặt phân cách đều đảo pha $\pi$ nên $\Delta L = 2nt$ và cực đại phản xạ thỏa $2nt = k\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Làm tròn sớm $n \approx 1.67$ ở câu (a) rồi nhân lại $2nt = 2(1.67)(600) = 2004\ \text{nm}$ gây lệch nhẹ bước sóng ở câu (b) — nên giữ nguyên giá trị chính xác $2nt = 2000\ \text{nm}$!`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2022–2023',
      },
      {
        id: 'phy00002-2223hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Góc vân tối bậc 3 & Tổng số vân sáng nhiễu xạ 1 khe',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nền nhiễu xạ được hình thành khi ánh sáng có bước sóng $675\ \text{nm}$ xuyên qua một khe hẹp có bề rộng $1,1 \cdot 10^{-5}\ \text{m}$.

a) Xác định góc nhiễu xạ ứng với vân tối bậc ba.
b) Tính tổng số vân sáng trên màn?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và phân bố cực đại cực tiểu theo góc lệch',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp ($a = 1.1 \times 10^{-5}\ \text{m}$)`,
          caption: String.raw`Sơ đồ góc lệch nhiễu xạ $\theta$ của các cực tiểu và hệ vân sáng trên toàn màn quan sát.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Áp dụng $a\sin\theta_3 = 3\lambda$, tính $\sin\theta_3 \approx 0.18409 \implies \theta_3 \approx 10.61^\circ$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Chặn bậc cực đại phụ $k + 0.5 < \frac{a}{\lambda} \approx 16.296 \implies k_{\max} = 15$, kết luận tổng cộng $N = 1 + 2(15) = 31$ vân sáng`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Cực tiểu nhiễu xạ qua 1 khe bậc $k = 3$ thỏa $a\sin\theta_3 = 3\lambda \implies \theta_3 = \arcsin(3\lambda/a)$.`,
          String.raw`Câu (b): Với toàn màn ($-90^\circ < \theta < +90^\circ$, tức $|\sin\theta| < 1$), các cực đại phụ nằm tại $a\sin\theta \approx (k + \frac{1}{2})\lambda$ với $k \in \mathbb{Z}^+$. Kiểm tra $\frac{a}{\lambda} \approx 16.296$: số cực tiểu tối đa mỗi bên là $16$, nhưng cực đại phụ thứ $k = 16$ ứng với $16.5 > 16.296$ nằm ngoài màn $\implies$ chỉ có $15$ cực đại phụ mỗi bên + $1$ cực đại trung tâm $= 31$ vân sáng!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Góc nhiễu xạ ứng với vân tối bậc 3`,
            formula: String.raw`\begin{aligned}
a &= 1.1 \times 10^{-5}\ \text{m}, \qquad \lambda = 675\ \text{nm} = 6.75 \times 10^{-7}\ \text{m} \\
a\sin\theta_3 &= 3\lambda \implies \sin\theta_3 = \frac{3 \cdot 6.75 \times 10^{-7}}{1.1 \times 10^{-5}} \approx 0.18409 \implies \theta_3 \approx 10.61^\circ
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Tổng số vân sáng quan sát được trên màn`,
            formula: String.raw`\begin{aligned}
\frac{a}{\lambda} &= \frac{1.1 \times 10^{-5}}{6.75 \times 10^{-7}} \approx 16.296 \\
\left(k + \frac{1}{2}\right)\lambda &< a \iff k < \frac{a}{\lambda} - 0.5 \approx 15.796 \implies k_{\max} = 15 \\
N &= 1 + 2 k_{\max} = 1 + 2(15) = 31
\end{aligned}`,
            condition: String.raw`Tổng số vân sáng trên màn là $31$ vân ($1$ vân sáng trung tâm và $30$ vân sáng phụ đối xứng hai bên).`,
          },
        ],
        pitfalls: [
          String.raw`Quên trừ $0.5$ trong điều kiện cực đại phụ $k + 0.5 < a/\lambda$ nên đếm nhầm $k_{\max} = 16 \implies 33$ vân sáng! (Vì phần thập phân của $16.296$ nhỏ hơn $0.5$, cực tiểu bậc $\pm 16$ là điểm biên cuối cùng trước $90^\circ$ nên kẹp bên trong chỉ có $15$ cực đại phụ mỗi bên.)`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK1 2022–2023',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 6 — HK2 2021–2022 · Ca 2 (23/06/2022, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-14.png (CK 2122-2 / PHY00002, Ca 2: 9g55)
  // Cấu trúc: 4 câu tự luận × 2.5 điểm = 10.0 điểm
  // =========================================================================
  {
    id: 'mock-PHY00002-2021-2022-hk2-c2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 2 (Ca 2) · 2021–2022 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 23/06/2022 (Ca 2: 9g55)',
    yearLabel: 'Đề thi thật · HK2 2021–2022 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 2 năm học 2021–2022 (Ca 2: 9g55, ngày 23/06/2022, Mã HP PHY00002)** — gồm **4 câu tự luận** ($4 \times 2.5 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** sử dụng tài liệu khi làm bài.`,
      String.raw`Điểm nhấn đặc sắc của Ca 2: bài toán tích phân lực từ giữa **hai dòng điện vuông góc đồng phẳng** ($d = \frac{l}{e-1}$, Câu 2) và bài đếm cực đại–cực tiểu trong miền góc $(-8^\circ,\; +8^\circ)$ có phần thập phân nhỏ hơn $0.5$ (Câu 4).`,
      String.raw`Sau khi làm bài, nhấn **Nộp bài**, đối chiếu lời giải từng bước và tự tích chọn các mốc **Thang điểm chấm (Rubric)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2122hk2c2-q1',
        number: 1,
        section: 'Câu 1 (2.5 điểm) — Từ trường tổng hợp của hai dòng điện tròn đồng trục ngược chiều',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Hai dòng điện tròn bán kính $R_1 = 10\ \text{cm}$, $R_2 = 20\ \text{cm}$ có cường độ dòng điện NGƯỢC chiều chạy qua là $I_1 = 10\ \text{A}$ và $I_2 = 5\ \text{A}$. Hai dòng điện này được đặt song song và đồng trục có tâm $O_1$ và $O_2$ cách nhau $d = O_1 O_2 = 20\ \text{cm}$ (Xem hình vẽ). Tính độ lớn vectơ cảm ứng từ $B$ do hai dòng điện tạo ra tại điểm $M$ nằm trên trục và cách tâm $O_2$ đoạn $x = 50\ \text{cm}$.

*(Mô tả hình vẽ gốc: trục $Ox$ nằm ngang hướng từ trái sang phải; vòng tròn $1$ tâm $O_1$ bán kính $R_1$ ở bên trái, vòng tròn $2$ tâm $O_2$ bán kính $R_2$ nằm bên phải $O_1$ một đoạn $d = 20\ \text{cm}$; điểm $M$ nằm trên trục $Ox$ về phía bên phải của $O_2$, cách $O_2$ một đoạn $x = 50\ \text{cm}$. Dòng $I_1$ hướng lên ở mặt trước, dòng $I_2$ hướng xuống ở mặt trước — ngược chiều nhau.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn mang dòng điện và cảm ứng từ tại điểm M trên trục đối xứng',
          title: String.raw`Cảm ứng từ trên trục đối xứng của vòng dây tròn`,
          caption: String.raw`Sơ đồ tham khảo cảm ứng từ trên trục một vòng dây tròn; áp dụng nguyên lý chồng chất cho hai vòng đồng trục ngược chiều cách nhau $d = 20\ \text{cm}$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng khoảng cách $x_1 = O_1 M = d + x = 0.70\ \text{m}$, $x_2 = O_2 M = 0.50\ \text{m}$ và viết công thức $B = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Tính chính xác $B_1 \approx 1.777 \times 10^{-7}\ \text{T}$ và $B_2 \approx 8.047 \times 10^{-7}\ \text{T}$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Nhận xét hai dòng ngược chiều $\implies \vec{B}_1 \uparrow\downarrow \vec{B}_2$ nên $B = |B_2 - B_1| \approx 6.269 \times 10^{-7}\ \text{T}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Nhìn kỹ vị trí điểm $M$ trên hình vẽ: $M$ nằm bên phải vòng 2 nên khoảng cách từ $M$ đến $O_1$ là $x_1 = d + x = 20 + 50 = 70\ \text{cm} = 0.70\ \text{m}$, còn đến $O_2$ là $x_2 = 50\ \text{cm} = 0.50\ \text{m}$.`,
          String.raw`Vì hai vòng tròn đặt song song đồng trục và mang dòng điện **ngược chiều**, hai vectơ $\vec{B}_1$ và $\vec{B}_2$ cùng nằm trên trục $Ox$ nhưng ngược chiều nhau $\implies B = |B_2 - B_1|$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Cảm ứng từ thành phần và tổng hợp tại $M$`,
            formula: String.raw`\begin{aligned}
x_1 &= d + x = 0.20 + 0.50 = 0.70\ \text{m}, \qquad x_2 = x = 0.50\ \text{m} \\
B_1 &= \frac{\mu_0 I_1 R_1^2}{2\left(R_1^2 + x_1^2\right)^{3/2}} = \frac{4\pi \times 10^{-7} \cdot 10 \cdot 0.10^2}{2\left(0.10^2 + 0.70^2\right)^{3/2}} = \frac{2\pi \times 10^{-8}}{0.50^{3/2}} \approx 1.777 \times 10^{-7}\ \text{T} \\
B_2 &= \frac{\mu_0 I_2 R_2^2}{2\left(R_2^2 + x_2^2\right)^{3/2}} = \frac{4\pi \times 10^{-7} \cdot 5 \cdot 0.20^2}{2\left(0.20^2 + 0.50^2\right)^{3/2}} = \frac{4\pi \times 10^{-8}}{0.29^{3/2}} \approx 8.047 \times 10^{-7}\ \text{T} \\
B &= \left|B_2 - B_1\right| \approx \left(8.0466 - 1.7772\right) \times 10^{-7} \approx 6.269 \times 10^{-7}\ \text{T}
\end{aligned}`,
            condition: String.raw`Vì $B_2 > B_1$, vectơ cảm ứng từ tổng hợp $\vec{B}$ cùng chiều với $\vec{B}_2$ (dọc theo chiều $+Ox$ sang phải trên hình vẽ), độ lớn $B \approx 6.269 \times 10^{-7}\ \text{T}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên cộng $d = 20\ \text{cm}$ vào khoảng cách $x_1 = O_1 M = 70\ \text{cm}$ (lấy nhầm $x_1 = 50\ \text{cm}$).`,
          String.raw`Cộng hai cảm ứng từ thay vì trừ khi đề nhấn mạnh **NGƯỢC chiều**.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 2)',
      },
      {
        id: 'phy00002-2122hk2c2-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Lực từ giữa dây thẳng dài và đoạn dây đặt vuông góc đồng phẳng',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một sợi dây dẫn dài có dòng điện $I_1 = 10\ \text{A}$ chạy qua. Đặt một đoạn dây dài $AB = l = 10\ \text{cm}$ có dòng điện $I_2 = 5\ \text{A}$ chạy qua sao cho dòng điện $I_2$ có phương VUÔNG góc với dòng điện $I_1$ (cùng nằm trên một mặt phẳng) và đầu gần của $I_2$ cách $I_1$ một đoạn $d\ (\text{cm})$. Tại khoảng cách này thì lực từ do $I_1$ tác dụng lên $I_2$ là $F = 10^{-5}\ \text{N}$. Tính khoảng cách $d$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ tham khảo tương tác lực từ do dây dẫn thẳng dài I1 tác dụng lên dòng điện I2 đồng phẳng',
          title: String.raw`Lực từ của dây thẳng dài $I_1$ tác dụng lên đoạn dây đồng phẳng $AB$`,
          caption: String.raw`Sơ đồ tham khảo lực từ Ampère; chú ý trong đề bài đoạn $AB$ đặt vuông góc đồng phẳng với $I_1$ nên từ trường $B_1(r)$ biến thiên dọc theo $AB$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Nhận diện từ trường $B_1(r) = \frac{\mu_0 I_1}{2\pi r}$ biến thiên dọc theo đoạn dây $AB$ nên chia phần tử $dr$ và viết $dF = \frac{\mu_0 I_1 I_2}{2\pi}\frac{dr}{r}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Tích phân từ $r = d$ đến $r = d + l$ ra đúng $F = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(1 + \frac{l}{d}\right)$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Thay số thu được $\ln\!\left(1 + \frac{l}{d}\right) = 1 \implies d = \frac{l}{e - 1} \approx 5.820\ \text{cm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Vì đoạn $AB$ đặt **vuông góc** với dây dài $I_1$ (nhưng cùng nằm trong một mặt phẳng), khoảng cách $r$ từ mỗi điểm trên $AB$ tới dây $I_1$ thay đổi liên tục từ $d$ đến $d + l$, khiến $B_1(r) = \frac{\mu_0 I_1}{2\pi r}$ **không đều** $\implies$ bắt buộc phải tích phân!`,
          String.raw`Tại mọi điểm trên $AB$, $\vec{B}_1$ vuông góc với mặt phẳng chứa hai dây nên $\vec{B}_1 \perp \vec{dl}$ và lực $d\vec{F} = I_2 d\vec{l} \times \vec{B}_1$ cùng phương (song song $I_1$) tại mọi phần tử $\implies$ tích phân vô hướng trực tiếp $F = \int_d^{d+l} dF$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tích phân lực từ tổng hợp tác dụng lên đoạn dây $AB$`,
            formula: String.raw`\begin{aligned}
B_1(r) &= \frac{\mu_0 I_1}{2\pi r}, \qquad dF = I_2 B_1(r)\,dr = \frac{\mu_0 I_1 I_2}{2\pi}\frac{dr}{r} \\
F &= \int_{d}^{d+l} \frac{\mu_0 I_1 I_2}{2\pi}\frac{dr}{r} = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\frac{d + l}{d}\right) = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(1 + \frac{l}{d}\right)
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Thay số giải tìm khoảng cách $d$`,
            formula: String.raw`\begin{aligned}
\frac{\mu_0 I_1 I_2}{2\pi} &= \frac{4\pi \times 10^{-7} \cdot 10 \cdot 5}{2\pi} = 10^{-5}\ \text{N} \\
F &= 10^{-5}\ \text{N} \implies \ln\!\left(1 + \frac{l}{d}\right) = 1 \implies 1 + \frac{l}{d} = e \\
\implies d &= \frac{l}{e - 1} = \frac{10}{e - 1} \approx 5.820\ \text{cm} \approx 0.0582\ \text{m}
\end{aligned}`,
            condition: String.raw`Khoảng cách từ đầu gần của đoạn dây $I_2$ đến dây thẳng dài $I_1$ là $d \approx 5.820\ \text{cm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Áp dụng sai công thức lực giữa hai dây **song song** $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$ (cho kết quả sai $d = 10\ \text{cm}$!) vì bỏ qua việc $B_1(r)$ thay đổi theo $r$.`,
          String.raw`Nhầm $\ln(1 + l/d) = 1$ thành $1 + l/d = 10$ (nhầm logarit tự nhiên $\ln$ với $\log_{10}$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 2)',
      },
      {
        id: 'phy00002-2122hk2c2-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Đo bước sóng bằng khe Young & Bề dày tối thiểu bản mỏng',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Trong giờ thực hành về giao thoa ánh sáng qua hai khe Young, thầy giáo yêu cầu sinh viên đo bước sóng của ánh sáng đơn sắc dùng trong thí nghiệm. Khi chiếu ánh sáng vào hai khe Young cách nhau $2,5\ \text{mm}$ thì sinh viên phải dời màn quan sát cách hai khe đến khoảng $D = 2\ \text{m}$ mới đo được vị trí vân sáng bậc $5$ cách vân sáng trung tâm đoạn $2\ \text{mm}$.

a) Tính bước sóng của ánh sáng.
b) Khi dùng ánh sáng này chiếu thẳng góc lên một bản mỏng chiết suất $n = 1,36$ (xung quanh bản là không khí). Tính bề dày bé nhất của bản mỏng để quan sát được các tia phản xạ (Giao thoa cực đại).`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa ánh sáng hai khe Young',
          title: String.raw`Câu (a) — Đo bước sóng bằng thí nghiệm giao thoa khe Young`,
          caption: String.raw`Sơ đồ hai khe Young cách nhau $a$, màn cách $D$ và vị trí vân sáng bậc $5$ trên màn quan sát.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Dùng $y_5 = 5\frac{\lambda D}{a}$ tính đúng $\lambda = 5.0 \times 10^{-7}\ \text{m} = 500\ \text{nm}$`,
            points: 1.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Viết điều kiện cực đại phản xạ trong không khí $2nd = (k + \frac{1}{2})\lambda$, chọn $k = 0$ và tính $d_{\min} = \frac{\lambda}{4n} \approx 91.91\ \text{nm}$`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Vị trí vân sáng bậc $k = 5$ trong thí nghiệm khe Young là $y_5 = 5i = \frac{5\lambda D}{a} \implies \lambda = \frac{a y_5}{5D}$.`,
          String.raw`Câu (b): Bản mỏng chiết suất $n = 1.36$ đặt trong không khí ($n_0 = 1$) chỉ đổi pha $\pi$ tại mặt trên $\implies$ điều kiện giao thoa cực đại các tia phản xạ là $2nd = (k + \frac{1}{2})\lambda$. Bề dày dương bé nhất ứng với $k = 0 \implies d_{\min} = \frac{\lambda}{4n}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Bước sóng ánh sáng và Câu (b) — Bề dày bé nhất $d_{\min}$`,
            formula: String.raw`\begin{aligned}
a &= 2.5 \times 10^{-3}\ \text{m}, \qquad D = 2\ \text{m}, \qquad y_5 = 2 \times 10^{-3}\ \text{m} \\
y_5 &= 5\frac{\lambda D}{a} \implies \lambda = \frac{a y_5}{5D} = \frac{(2.5 \times 10^{-3})(2 \times 10^{-3})}{5 \cdot 2} = 5.0 \times 10^{-7}\ \text{m} = 500\ \text{nm} \\
2nd &= \left(k + \frac{1}{2}\right)\lambda \quad (k = 0, 1, 2, \dots) \\
k = 0 &\implies d_{\min} = \frac{\lambda}{4n} = \frac{500}{4 \cdot 1.36} \approx 91.91\ \text{nm}
\end{aligned}`,
            condition: String.raw`Bước sóng ánh sáng là $\lambda = 500\ \text{nm}$ ($0.5\ \mu\text{m}$); bề dày bé nhất của bản mỏng là $d_{\min} \approx 91.91\ \text{nm}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Sơ đồ giao thoa bản mỏng đặt trong không khí chỉ đảo pha một lần',
            title: String.raw`Minh họa Câu (b) — Bản mỏng trong không khí ($1 < 1.36 > 1$)`,
            caption: String.raw`Chỉ tia phản xạ mặt trên đổi pha $\pi$, nên cực đại phản xạ thỏa $2nd = (k + \frac{1}{2})\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Dùng nhầm $2nd = k\lambda \implies d_{\min} = \frac{\lambda}{2n} \approx 183.8\ \text{nm}$ do quên bước nhảy pha $\pi$ ở mặt phản xạ trên (không khí $\to$ bản mỏng).`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 2)',
      },
      {
        id: 'phy00002-2122hk2c2-q4',
        number: 4,
        section: 'Câu 4 (2.5 điểm) — Nhiễu xạ 1 khe & Đếm số cực đại, cực tiểu trong miền góc (-8°, +8°)',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Chiếu chùm ánh sáng có bước sóng $\lambda$ song song đến một khe hẹp có bề rộng $a = 0,5\ \text{mm}$. Trên màn đặt cách khe một đoạn $D = 1,2\ \text{m}$ ta thấy được nền nhiễu xạ có bề rộng cực đại chính giữa đo được là $2\ \text{mm}$.

a) Tính bước sóng $\lambda$ của ánh sáng. *(Ghi chú: đề gốc in nhầm chính tả "bề bước sóng $\lambda$".)*
b) Trong vùng góc nhiễu xạ $-8^\circ < \theta < +8^\circ$ có bao nhiêu cực đại và cực tiểu nhiễu xạ quan sát được trên màn?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp ($a = 0.5\ \text{mm}$)`,
          caption: String.raw`Phân bố cường độ nhiễu xạ một khe với cực đại chính giữa và các cực tiểu, cực đại phụ trong miền góc lệch $\theta$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Dùng $\Delta y_0 = \frac{2\lambda D}{a}$ tính đúng $\lambda = \frac{a \Delta y_0}{2D} \approx 416.67\ \text{nm}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính tỷ số $\frac{a\sin 8^\circ}{\lambda} \approx 167.008$, suy ra số cực tiểu là $2 \times 167 = 334$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Kiểm tra điều kiện cực đại phụ $k + 0.5 < 167.008 \implies k_{\max} = 166$, suy ra tổng số cực đại là $1 + 2(166) = 333$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Từ $\Delta y_0 = \frac{2\lambda D}{a}$, rút ra $\lambda = \frac{a\Delta y_0}{2D} = \frac{1}{2.4}\ \mu\text{m} \approx 416.67\ \text{nm}$. Giữ phân số chính xác $\lambda = \frac{5}{12}\times 10^{-6}\ \text{m}$ cho câu (b) để tránh sai số làm tròn!`,
          String.raw`Câu (b): Tính $\frac{a\sin 8^\circ}{\lambda} = 1200\sin 8^\circ \approx 167.0077$. Chú ý cực kỳ tinh tế: phần thập phân $0.0077 < 0.5$, nên cực tiểu bậc $\pm 167$ nằm **trong** $(-8^\circ, +8^\circ)$ ($334$ cực tiểu), nhưng cực đại phụ thứ $\pm 167$ (tại $\approx 167.5$) lại nằm **ngoài** $\implies$ chỉ có $166$ cực đại phụ mỗi bên + $1$ cực đại trung tâm $= 333$ cực đại!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Bước sóng $\lambda$ và Câu (b) — Đếm cực tiểu, cực đại trong $(-8^\circ,\; +8^\circ)$`,
            formula: String.raw`\begin{aligned}
\Delta y_0 &= \frac{2\lambda D}{a} \implies \lambda = \frac{a \Delta y_0}{2D} = \frac{(0.5 \times 10^{-3})(2 \times 10^{-3})}{2 \cdot 1.2} = \frac{5}{12}\times 10^{-6}\ \text{m} \approx 416.67\ \text{nm} \\
M &= \frac{a\sin 8^\circ}{\lambda} = \frac{0.5 \times 10^{-3} \cdot \sin 8^\circ}{(5/12)\times 10^{-6}} = 1200\sin 8^\circ \approx 167.0077 \\
\left|k\right| &< M \implies k \in \{\pm 1, \dots, \pm 167\} \implies N_{\min} = 2 \times 167 = 334 \\
k + \frac{1}{2} &< M \implies k \le 166.5077 \implies k_{\max} = 166 \implies N_{\max} = 1 + 2 \times 166 = 333
\end{aligned}`,
            condition: String.raw`Trong miền góc $-8^\circ < \theta < +8^\circ$, quan sát được **$334$ cực tiểu** và **$333$ cực đại** ($1$ cực đại trung tâm + $332$ cực đại phụ).`,
          },
        ],
        pitfalls: [
          String.raw`Làm tròn sớm $\lambda \approx 417\ \text{nm}$ rồi tính $M = \frac{500\sin 8^\circ}{0.417} \approx 166.87 < 167$ làm sai hụt mất $2$ cực tiểu ($332$ thay vì $334$)! Luôn giữ biểu thức chính xác $\lambda = \frac{a\Delta y_0}{2D}$ khi thay vào $\frac{a\sin 8^\circ}{\lambda} = \frac{2D\sin 8^\circ}{\Delta y_0}$.`,
          String.raw`Mặc định sai rằng số cực đại luôn nhiều hơn số cực tiểu $1$ (chỉ đúng khi phần thập phân của $M$ lớn hơn $0.5$ như ở đề Ca 1; ở đây $167.0077$ có phần thập phân $< 0.5$ nên $N_{\max} = N_{\min} - 1$).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 2)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 7 — HK2 2021–2022 · Ca 1 (23/06/2022, PHY00002, 90 phút)
  // Nguồn ảnh gốc: page-13.png (CK 2122-2 / PHY00002, Ca 1: 7g45)
  // Cấu trúc: 4 câu tự luận × 2.5 điểm = 10.0 điểm
  // =========================================================================
  {
    id: 'mock-PHY00002-2021-2022-hk2-c1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 2 (Ca 1) · 2021–2022 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 23/06/2022 (Ca 1: 7g45)',
    yearLabel: 'Đề thi thật · HK2 2021–2022 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 2 năm học 2021–2022 (Ca 1: 7g45, ngày 23/06/2022, Mã HP PHY00002)** — gồm **4 câu tự luận** ($4 \times 2.5 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** sử dụng tài liệu khi làm bài.`,
      String.raw`Đề Ca 1 là cặp đối xứng hoàn hảo với Ca 2 cùng ngày: hai dòng tròn **cùng chiều** (Câu 1), hai dây **song song** thay đổi khoảng cách (Câu 2), dời màn khe Young tìm $D$ và $\lambda$ (Câu 3), và đếm cực đại–cực tiểu trong $(-10^\circ,\; +10^\circ)$ có phần thập phân lớn hơn $0.5$ (Câu 4).`,
      String.raw`Sau khi làm bài, nhấn **Nộp bài**, đối chiếu lời giải từng bước và tự tích chọn các mốc **Thang điểm chấm (Rubric)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2122hk2c1-q1',
        number: 1,
        section: 'Câu 1 (2.5 điểm) — Từ trường tổng hợp của hai dòng điện tròn đồng trục cùng chiều',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Hai dòng điện tròn bán kính $R_1 = 10\ \text{cm}$, $R_2 = 20\ \text{cm}$ có cường độ dòng điện CÙNG chiều chạy qua là $I_1 = 10\ \text{A}$ và $I_2 = 5\ \text{A}$. Hai dòng điện này được đặt song song và đồng trục có tâm $O_1$ và $O_2$ cách nhau $d = O_1 O_2 = 20\ \text{cm}$ (Xem hình vẽ). Tính độ lớn vectơ cảm ứng từ $B$ do hai dòng điện tạo ra tại điểm $M$ nằm trên trục và cách tâm $O_2$ đoạn $x = 50\ \text{cm}$.

*(Mô tả hình vẽ gốc: cấu hình hình học giống Ca 2 — vòng tròn $1$ tâm $O_1$ ở bên trái, vòng tròn $2$ tâm $O_2$ ở bên phải cách $O_1$ đoạn $d = 20\ \text{cm}$, điểm $M$ nằm trên trục $Ox$ phía bên phải $O_2$ cách $O_2$ đoạn $x = 50\ \text{cm}$. Cả hai dòng $I_1$ và $I_2$ đều chạy hướng lên ở mặt trước — cùng chiều nhau.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn mang dòng điện và cảm ứng từ trên trục đối xứng',
          title: String.raw`Cảm ứng từ trên trục đối xứng của hai vòng dây tròn đồng trục cùng chiều`,
          caption: String.raw`Sơ đồ tham khảo cảm ứng từ trên trục một vòng dây tròn; áp dụng chồng chất cho hai vòng đồng trục cùng chiều cách nhau $d = 20\ \text{cm}$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng $x_1 = d + x = 0.70\ \text{m}$, $x_2 = 0.50\ \text{m}$ và viết công thức $B = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Tính chính xác $B_1 \approx 1.777 \times 10^{-7}\ \text{T}$ và $B_2 \approx 8.047 \times 10^{-7}\ \text{T}$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Nhận xét hai dòng cùng chiều $\implies \vec{B}_1 \uparrow\uparrow \vec{B}_2$ nên $B = B_1 + B_2 \approx 9.824 \times 10^{-7}\ \text{T}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Tính cảm ứng từ từng vòng tròn tại $M$ với $x_1 = d + x = 0.70\ \text{m}$ và $x_2 = 0.50\ \text{m}$.`,
          String.raw`Vì hai dòng điện **cùng chiều** trên hai vòng đồng trục, theo quy tắc nắm tay phải cả $\vec{B}_1$ và $\vec{B}_2$ đều cùng phương, cùng chiều dọc trục $Ox$ (hướng sang trái, ngược chiều $+Ox$ trên hình) $\implies B = B_1 + B_2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính $B_1$, $B_2$ và cảm ứng từ tổng hợp tại $M$`,
            formula: String.raw`\begin{aligned}
x_1 &= d + x = 0.70\ \text{m}, \qquad x_2 = 0.50\ \text{m} \\
B_1 &= \frac{\mu_0 I_1 R_1^2}{2\left(R_1^2 + x_1^2\right)^{3/2}} = \frac{4\pi \times 10^{-7} \cdot 10 \cdot 0.10^2}{2\left(0.10^2 + 0.70^2\right)^{3/2}} \approx 1.777 \times 10^{-7}\ \text{T} \\
B_2 &= \frac{\mu_0 I_2 R_2^2}{2\left(R_2^2 + x_2^2\right)^{3/2}} = \frac{4\pi \times 10^{-7} \cdot 5 \cdot 0.20^2}{2\left(0.20^2 + 0.50^2\right)^{3/2}} \approx 8.047 \times 10^{-7}\ \text{T} \\
B &= B_1 + B_2 \approx \left(1.7772 + 8.0466\right) \times 10^{-7} \approx 9.824 \times 10^{-7}\ \text{T}
\end{aligned}`,
            condition: String.raw`Độ lớn cảm ứng từ tổng hợp tại $M$ là $B \approx 9.824 \times 10^{-7}\ \text{T}$ (hướng sang trái dọc theo trục $-Ox$ trên hình vẽ).`,
          },
        ],
        pitfalls: [
          String.raw`Quên cộng $d = 20\ \text{cm}$ khi tính $x_1 = O_1 M = 70\ \text{cm}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 1)',
      },
      {
        id: 'phy00002-2122hk2c1-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Lực tương tác từ giữa hai dòng điện song song',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một sợi dây dẫn dài có dòng điện $I_1 = 10\ \text{A}$ chạy qua. Đặt một đoạn dây dài $AB = l = 10\ \text{cm}$ có dòng điện $I_2$ chạy qua và cùng chiều và song song với dòng điện $I_1$ (cùng nằm trên một mặt phẳng). Khi hai dòng điện cách nhau một khoảng $d\ (\text{cm})$ thì lực từ do $I_1$ tác dụng lên $I_2$ là $F = 10^{-5}\ \text{N}$. Khi hai dòng điện cách nhau một đoạn $d + 10\ (\text{cm})$ thì lực từ do $I_1$ tác dụng lên $I_2$ là $F' = 2 \cdot 10^{-6}\ \text{N}$. Tính cường độ dòng điện $I_2$ và khoảng cách $d$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ lực tương tác từ giữa hai dòng điện thẳng song song cùng chiều',
          title: String.raw`Lực tương tác từ giữa hai dòng điện thẳng song song $I_1, I_2$`,
          caption: String.raw`Sơ đồ tương tác lực từ giữa dây thẳng dài $I_1$ và đoạn dây song song $AB$ đặt cách nhau khoảng $d$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết công thức lực từ $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$ và lập tỷ số $\frac{F}{F'} = \frac{d + 10}{d} = 5$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Giải đúng khoảng cách $d = 2.5\ \text{cm} = 0.025\ \text{m}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Thay ngược tính chính xác cường độ dòng điện $I_2 = 1.25\ \text{A}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Vì lực từ giữa dây dài $I_1$ và đoạn dây song song $I_2$ tỷ lệ nghịch với khoảng cách ($F \propto 1/r$), lập ngay tỷ số $F/F' = 5 = (d + 10)/d$ tìm gọn $d = 2.5\ \text{cm}$ mà không cần biết trước $I_2$.`,
          String.raw`Đổi $d = 0.025\ \text{m}$ và $l = 0.10\ \text{m}$ sang hệ SI trước khi thay ngược tìm $I_2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Lập tỷ số tìm $d$ và thay ngược tìm $I_2$`,
            formula: String.raw`\begin{aligned}
F &= \frac{\mu_0 I_1 I_2 l}{2\pi d}, \qquad F' = \frac{\mu_0 I_1 I_2 l}{2\pi (d + 10)} \\
\frac{F}{F'} &= \frac{d + 10}{d} = \frac{10^{-5}}{2 \times 10^{-6}} = 5 \implies d + 10 = 5d \implies d = 2.5\ \text{cm} = 0.025\ \text{m} \\
I_2 &= \frac{2\pi d F}{\mu_0 I_1 l} = \frac{0.025 \cdot 10^{-5}}{\left(2 \times 10^{-7}\right) \cdot 10 \cdot 0.10} = 1.25\ \text{A}
\end{aligned}`,
            condition: String.raw`Kết quả: khoảng cách ban đầu $d = 2.5\ \text{cm}$ và cường độ dòng điện $I_2 = 1.25\ \text{A}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $d = 2.5\ \text{cm} = 0.025\ \text{m}$ hoặc $l = 10\ \text{cm} = 0.10\ \text{m}$ khi thay vào công thức tính $I_2$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 1)',
      },
      {
        id: 'phy00002-2122hk2c1-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Dịch chuyển màn giao thoa khe Young & Bề dày tối thiểu bản mỏng',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Trong giờ thực hành về giao thoa ánh sáng qua hai khe Young, thầy giáo yêu cầu sinh viên đo bước sóng của ánh sáng đơn sắc dùng trong thí nghiệm. Khi chiếu ánh sáng vào hai khe Young cách nhau $1,5\ \text{mm}$ thì sinh viên phải dời màn quan sát cách hai khe đến khoảng $D$ mới đo được vị trí vân sáng bậc $5$ cách vân sáng trung tâm đoạn $2\ \text{mm}$. Khi dịch chuyển màn ra xa hai khe thêm đoạn $25\ \text{cm}$ thì vân sáng bậc $5$ cách vân sáng trung tâm $2,5\ \text{mm}$.

a) Tính bước sóng của ánh sáng.
b) Khi dùng ánh sáng này chiếu thẳng góc lên một bản mỏng chiết suất $n = 1,4$ (xung quanh bản là không khí). Tính bề dày bé nhất của bản mỏng để quan sát được các tia phản xạ (Giao thoa cực đại).`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa ánh sáng hai khe Young khi dịch chuyển màn quan sát',
          title: String.raw`Câu (a) — Giao thoa ánh sáng qua hai khe Young`,
          caption: String.raw`Sơ đồ hai khe Young cách nhau $a$ và màn quan sát dịch chuyển từ khoảng cách $D$ sang $D + \Delta D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Lập hệ $y_5 = \frac{5\lambda D}{a}$ và $y'_5 = \frac{5\lambda(D + \Delta D)}{a}$, tìm $D = 1.0\ \text{m}$ (hoặc trừ vế $\Delta y_5 = \frac{5\lambda \Delta D}{a}$) và tính $\lambda = 600\ \text{nm}$`,
            points: 1.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Viết điều kiện cực đại phản xạ trong không khí $2nd = (k + \frac{1}{2})\lambda$, chọn $k = 0$ và tính $d_{\min} = \frac{\lambda}{4n} \approx 107.14\ \text{nm}$`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Cách nhanh nhất là lấy hiệu hai phương trình: $\Delta y_5 = y'_5 - y_5 = \frac{5\lambda \Delta D}{a} \implies \lambda = \frac{a \Delta y_5}{5 \Delta D}$, đồng thời dễ dàng kiểm tra $D = 1.0\ \text{m}$ qua tỷ số $\frac{D + 0.25}{D} = \frac{2.5}{2} = 1.25$.`,
          String.raw`Câu (b): Bản mỏng chiết suất $n = 1.4$ đặt trong không khí ($n_0 = 1$) $\implies$ cực đại phản xạ $2nd = (k + \frac{1}{2})\lambda \implies d_{\min} = \frac{\lambda}{4n}$ khi $k = 0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm $D$, bước sóng $\lambda$ và Câu (b) — Bề dày bé nhất $d_{\min}$`,
            formula: String.raw`\begin{aligned}
y_5 &= \frac{5\lambda D}{a} = 2\ \text{mm}, \qquad y'_5 = \frac{5\lambda(D + \Delta D)}{a} = 2.5\ \text{mm}, \qquad \Delta D = 0.25\ \text{m} \\
\frac{D + 0.25}{D} &= \frac{2.5}{2} = 1.25 \implies D = 1.0\ \text{m} \\
\lambda &= \frac{a \Delta y_5}{5 \Delta D} = \frac{(1.5 \times 10^{-3})(0.5 \times 10^{-3})}{5 \cdot 0.25} = 6.0 \times 10^{-7}\ \text{m} = 600\ \text{nm} \\
2nd &= \left(k + \frac{1}{2}\right)\lambda \implies d_{\min} = \frac{\lambda}{4n} = \frac{600}{4 \cdot 1.4} \approx 107.14\ \text{nm}
\end{aligned}`,
            condition: String.raw`Bước sóng ánh sáng là $\lambda = 600\ \text{nm}$ ($D = 1.0\ \text{m}$); bề dày bé nhất của bản mỏng là $d_{\min} \approx 107.14\ \text{nm}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Sơ đồ giao thoa bản mỏng đặt trong không khí chỉ đảo pha một lần',
            title: String.raw`Minh họa Câu (b) — Bản mỏng trong không khí ($1 < 1.4 > 1$)`,
            caption: String.raw`Chỉ tia phản xạ mặt trên đổi pha $\pi$, nên cực đại phản xạ thỏa $2nd = (k + \frac{1}{2})\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên hệ số bậc vân $k = 5$ trong $y_5 = 5\frac{\lambda D}{a}$.`,
          String.raw`Dùng nhầm $d_{\min} = \frac{\lambda}{2n}$ thay vì $\frac{\lambda}{4n}$ cho bản mỏng trong không khí.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 1)',
      },
      {
        id: 'phy00002-2122hk2c1-q4',
        number: 4,
        section: 'Câu 4 (2.5 điểm) — Bề rộng vân nhiễu xạ 1 khe & Đếm cực đại, cực tiểu trong (-10°, +10°)',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Chiếu chùm ánh sáng có bước sóng $680\ \text{nm}$ song song đến một khe hẹp có bề rộng $a = 0,5\ \text{mm}$. Trên màn đặt cách khe một đoạn $D = 1,2\ \text{m}$ ta thấy được nền nhiễu xạ.

a) Tính bề rộng cực đại chính giữa và bề rộng cực đại nhiễu xạ bậc 1.
b) Trong vùng góc nhiễu xạ $-10^\circ < \theta < +10^\circ$ có bao nhiêu cực đại và cực tiểu nhiễu xạ quan sát được trên màn?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp ($a = 0.5\ \text{mm}$)`,
          caption: String.raw`Sơ đồ chùm sáng song song qua khe hẹp và phân bố cực đại chính giữa, cực đại phụ trong miền góc lệch $\theta$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng bề rộng cực đại chính giữa $\Delta y_0 = \frac{2\lambda D}{a} = 3.264\ \text{mm}$ và cực đại bậc 1 $\Delta y_1 = \frac{\lambda D}{a} = 1.632\ \text{mm}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $M = \frac{a\sin 10^\circ}{\lambda} \approx 127.6825$, suy ra số cực tiểu là $2 \times 127 = 254$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Kiểm tra điều kiện cực đại phụ $k + 0.5 < 127.6825 \implies k_{\max} = 127$, suy ra tổng số cực đại là $1 + 2(127) = 255$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Với góc nhỏ ($\lambda/a = 1.36 \times 10^{-3} \ll 1$), bề rộng cực đại chính giữa là $\Delta y_0 = \frac{2\lambda D}{a}$ và bề rộng cực đại phụ bậc 1 bằng đúng một nửa: $\Delta y_1 = y_2 - y_1 = \frac{\lambda D}{a}$.`,
          String.raw`Câu (b): Tính $M = \frac{a\sin 10^\circ}{\lambda} \approx 127.6825$. Vì phần thập phân $0.6825 > 0.5$, khác với Ca 2, ở đây cả cực tiểu bậc $\pm 127$ LẪN cực đại phụ bậc $\pm 127$ (tại $\approx 127.5 < 127.6825$) đều lọt vào trong khoảng $(-10^\circ,\; +10^\circ) \implies$ có $254$ cực tiểu và $1 + 2(127) = 255$ cực đại!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Bề rộng cực đại chính giữa và cực đại bậc 1`,
            formula: String.raw`\begin{aligned}
\lambda &= 680\ \text{nm} = 6.80 \times 10^{-7}\ \text{m}, \qquad a = 0.5 \times 10^{-3}\ \text{m}, \qquad D = 1.2\ \text{m} \\
\Delta y_0 &= \frac{2\lambda D}{a} = \frac{2 \cdot 6.80 \times 10^{-7} \cdot 1.2}{0.5 \times 10^{-3}} = 3.264 \times 10^{-3}\ \text{m} = 3.264\ \text{mm} \\
\Delta y_1 &= y_2 - y_1 = \frac{\lambda D}{a} = \frac{\Delta y_0}{2} = 1.632\ \text{mm}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Đếm cực tiểu và cực đại trong vùng $-10^\circ < \theta < +10^\circ$`,
            formula: String.raw`\begin{aligned}
M &= \frac{a\sin 10^\circ}{\lambda} = \frac{0.5 \times 10^{-3} \cdot \sin 10^\circ}{6.80 \times 10^{-7}} \approx 127.6825 \\
\left|k\right| &< M \implies k \in \{\pm 1, \dots, \pm 127\} \implies N_{\min} = 2 \times 127 = 254 \\
k + \frac{1}{2} &< M \implies k < 127.1825 \implies k_{\max} = 127 \implies N_{\max} = 1 + 2 \times 127 = 255
\end{aligned}`,
            condition: String.raw`Trong vùng góc $-10^\circ < \theta < +10^\circ$, quan sát được **$254$ cực tiểu** và **$255$ cực đại** ($1$ cực đại trung tâm + $254$ cực đại phụ).`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm bề rộng cực đại bậc 1 bằng bề rộng cực đại chính giữa ($\Delta y_1 = \Delta y_0/2$).`,
          String.raw`Quên kiểm tra phần thập phân của $M = \frac{a\sin\theta}{\lambda}$ so với $0.5$: nếu phần thập phân $> 0.5$ (như $127.6825$ ở Ca 1) thì $N_{\max} = N_{\min} + 1$; nếu phần thập phân $< 0.5$ (như $167.0077$ ở Ca 2) thì $N_{\max} = N_{\min} - 1$.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 · HK2 2021–2022 (Ca 1)',
      },
    ],
  },
];
