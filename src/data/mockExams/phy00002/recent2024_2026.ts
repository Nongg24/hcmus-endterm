import type { MockExam } from '../../../types/exam';

export const phy00002Recent20242026Exams: MockExam[] = [
  // =========================================================================
  // 1. ĐỀ THI THẬT HK2 2025–2026 · CA 2 (Trang 30–31)
  // =========================================================================
  {
    id: 'mock-PHY00002-2025-2026-hk2-c2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Kết thúc học phần — HK2 2025–2026 (Ca 2)',
    subtitle:
      '4 câu tự luận chính thức HCMUS · 90 phút · Hai dây song song & Lorentz · Tự cảm ống dây · Young & Chống phản xạ · Khe hẹp vùng [-9; +9] mm',
    yearLabel: 'Đề thật HK2 2025–2026 · Ca 2',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Vật lý đại cương 2 (PHY00002) — Học kỳ 2, Năm học 2025–2026 (Ca 2, ..../07/2026, GV ra đề: Huỳnh Trúc Phương)**, chuyển thể nguyên văn từ ` + '`De cuoi ky VL2.pdf` (Trang 30–31).',
      String.raw`Thời gian làm bài **90 phút**, **4 câu tự luận** ($4.0 + 2.0 + 2.0 + 2.0 = 10.0$ điểm), **được phép sử dụng 02 tờ giấy A4 chép tay**.`,
      String.raw`Toàn bộ $4/4$ câu nằm hoàn toàn trong phạm vi **CK 50% (Chương 3, 4, 5, 6)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2526hk2c2-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Hai dây song song, Lực từ & Lực Lorentz',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`**1.1.** Hai dây dẫn thẳng dài song song đặt cách nhau một khoảng $AB = 30\ \text{cm}$ cùng mang dòng điện $I = 15\ \text{A}$ nhưng ngược chiều và cùng nằm trong một mặt phẳng *(Hình 1: hai dây nằm ngang, dây trên qua $A$ chạy sang trái, dây dưới qua $B$ chạy sang phải)*.
a) Tìm độ lớn và chiều của vectơ cảm ứng từ tổng hợp $\vec{B}$ do hai dòng điện tạo ra tại trung điểm $O$ của đoạn $AB$.
b) Đặt một đoạn dây dẫn thẳng thứ ba có cường độ $I_0 = 10\ \text{A}$ và dài $l = 10\ \text{cm}$ đi qua $O$ và song song với hai dây dẫn thẳng dài *(Hình 2: đoạn dây $I_0$ nằm tại $O$ cách mỗi dây $15\ \text{cm}$, dòng $I_0$ hướng sang phải — cùng chiều dây dưới $B$)*. Tính độ lớn và xác định chiều của lực từ tổng hợp $\vec{F}$ do $2$ dòng điện thẳng dài tác dụng lên đoạn dây điện dài $l$.

**1.2.** Một hạt mang điện tích $q = +19.2 \times 10^{-19}\ \text{C}$ có vận tốc $v = 3.0 \times 10^6\ \text{m/s}$ đi thẳng vào trong một vùng có từ trường đều $B = 2.0\ \text{T}$ và có phương vuông góc với đường sức từ *(Hình 3: $\vec{v}$ nằm ngang hướng sang phải, $\vec{B}$ hướng vuông góc vào mặt phẳng trang giấy $\otimes$)*. Dưới tác dụng của lực Lorentz hạt mang điện này có quỹ đạo là một đường tròn bán kính $R$. Dựa vào điểm vào và điểm ra khỏi vùng từ trường người ta đo được bán kính quỹ đạo của hạt mang điện là $R = 3.5\ \text{cm}$.
a) Tìm độ lớn của lực Lorentz tác dụng lên hạt mang điện. Chiều chuyển động của hạt mang điện trong từ trường như thế nào?
b) Xác định khối lượng của hạt mang điện.`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ từ trường và lực tương tác Ampère giữa các dòng điện thẳng song song',
          title: String.raw`Mục 1.1 — Hai dòng thẳng dài song song và lực tương tác từ`,
          caption: String.raw`Sơ đồ tham khảo tương tác lực từ giữa các dòng điện thẳng song song (cùng chiều hút nhau, ngược chiều đẩy nhau).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`1.1a: Tính $B_A = B_B = 2.0 \times 10^{-5}\ \text{T}$ cùng chiều ($\odot$) $\implies B_O = 4.0 \times 10^{-5}\ \text{T}$ ($\odot$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`1.1b: Tính đúng $F = I_0 l B_O = 4.0 \times 10^{-5}\ \text{N}$ và chiều **hướng xuống dưới** (về phía dây $B$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`1.2a: Tính $F_L = q v B = 1.152 \times 10^{-11}\ \text{N}$, lực hướng lên trên $\implies$ hạt chuyển động tròn **ngược chiều kim đồng hồ**`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`1.2b: Suy đúng $m = \frac{q B R}{v} = 4.48 \times 10^{-26}\ \text{kg}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`1.1: Tại trung điểm $O$ ($r_1 = r_2 = 15\ \text{cm}$), dây trên chạy sang trái và dây dưới chạy sang phải $\implies$ theo quy tắc nắm tay phải, cả $\vec{B}_A$ và $\vec{B}_B$ đều hướng **ra ngoài** ($\odot$). Đoạn $I_0$ chạy sang phải (ngược chiều dây trên $\to$ bị đẩy xuống; cùng chiều dây dưới $\to$ bị hút xuống) nên hợp lực hướng xuống dưới.`,
          String.raw`1.2: Hạt mang điện dương $q > 0$, $\vec{v}$ sang phải, $\vec{B}\otimes \implies \vec{F}_L = q(\vec{v} \times \vec{B})$ hướng thẳng đứng lên trên, bẻ cong quỹ đạo hạt lên phía trên tức quay **ngược chiều kim đồng hồ**.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1.1 — Cảm ứng từ tại $O$ và lực Ampère lên đoạn $I_0$`,
            formula: String.raw`\begin{aligned}
r_1 &= r_2 = \frac{AB}{2} = 15\ \text{cm} = 0.15\ \text{m} \\
B_A &= B_B = \frac{\mu_0 I}{2\pi r_1} = \frac{4\pi \times 10^{-7} \times 15}{2\pi \times 0.15} = 2.0 \times 10^{-5}\ \text{T} \quad (\odot) \\
B_O &= B_A + B_B = 4.0 \times 10^{-5}\ \text{T} \quad (\odot) \\
F &= I_0 l B_O = 10 \times 0.10 \times 4.0 \times 10^{-5} = 4.0 \times 10^{-5}\ \text{N}
\end{aligned}`,
            condition: String.raw`$\vec{B}_O$ vuông góc mặt phẳng hình vẽ, hướng ra ngoài ($\odot$); $\vec{F}$ nằm trong mặt phẳng hai dây, hướng **xuống dưới** (về phía dây $B$).`,
          },
          {
            type: 'formula',
            title: String.raw`1.2 — Lực Lorentz và khối lượng hạt mang điện`,
            formula: String.raw`\begin{aligned}
F_L &= |q| v B = (19.2 \times 10^{-19})(3.0 \times 10^6)(2.0) = 1.152 \times 10^{-11}\ \text{N} \\
R &= \frac{m v}{|q| B} \implies m = \frac{|q| B R}{v} = \frac{(19.2 \times 10^{-19})(2.0)(0.035)}{3.0 \times 10^6} = 4.48 \times 10^{-26}\ \text{kg}
\end{aligned}`,
            condition: String.raw`Lực Lorentz hướng lên trên khi hạt vừa bay sang phải vào vùng $\vec{B}\otimes$, nên hạt chuyển động theo đường tròn **ngược chiều kim đồng hồ**.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-lorentz-motion.svg',
            alt: 'Quỹ đạo tròn của hạt mang điện dương trong từ trường đều hướng vào trong',
            title: String.raw`Minh họa Mục 1.2 — Quỹ đạo tròn ngược chiều kim đồng hồ của hạt $q > 0$`,
            caption: String.raw`Khi $\vec{v}$ hướng sang phải và $\vec{B}$ hướng vào trong ($\otimes$), lực Lorentz $\vec{F}_L = q(\vec{v} \times \vec{B})$ kéo hạt dương quay ngược chiều kim đồng hồ với $R = mv/(|q|B)$.`,
          },
        ],
        pitfalls: [
          String.raw`Thay $AB = 30\ \text{cm}$ thay vì $r = AB/2 = 15\ \text{cm}$ vào công thức cảm ứng từ tại trung điểm $O$.`,
          String.raw`Quên đổi $R = 3.5\ \text{cm} = 0.035\ \text{m}$ khi tính khối lượng $m$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t4',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 2 (Trang 30)',
      },
      {
        id: 'phy00002-2526hk2c2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Hiện tượng tự cảm & Năng lượng từ trường',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một ống dây hình trụ có hệ số tự cảm $L = 5.0\ \text{mH}$. Ống dây được đặt trong không khí, lõi của ống dây không có từ tính ($\mu = 1$). Hai đầu ống dây được nối thành một mạch điện kín có tổng điện trở là $R = 4\ \Omega$. Ban đầu người ta cho một dòng điện chạy qua ống dây. Sau đó, dòng điện này giảm đều từ giá trị $I_0 = 5\ \text{A}$ về $0$ trong khoảng thời gian $\Delta t = 0.1\ \text{s}$.
a) Tính độ lớn của suất điện động tự cảm và cường độ dòng điện cảm ứng chạy qua mạch trong thời gian dòng điện biến thiên.
b) Tính năng lượng từ trường ban đầu tích lũy trong ống dây khi dòng điện đạt cực đại ($I_0 = 5\ \text{A}$).`,
        promptFigure: {
          src: '/figures/phy00002/c4-self-inductance-graph.svg',
          alt: 'Đồ thị liên hệ giữa dòng điện biến thiên tuyến tính i(t) và suất điện động tự cảm',
          title: String.raw`Hiện tượng tự cảm khi dòng điện $i(t)$ biến thiên đều`,
          caption: String.raw`Sơ đồ tham khảo mối liên hệ giữa dòng điện biến thiên tuyến tính $i(t)$ và suất điện động tự cảm.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $|\varepsilon_{tc}| = L\left|\frac{\Delta I}{\Delta t}\right| = 0.25\ \text{V}$ và $I_c = \frac{|\varepsilon_{tc}|}{R} = 0.0625\ \text{A}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $W_m = \frac{1}{2} L I_0^2 = 0.0625\ \text{J} = 62.5\ \text{mJ}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Dòng điện giảm **đều** theo thời gian nên tốc độ biến thiên không đổi: $\frac{\Delta I}{\Delta t} = \frac{0 - 5}{0.1} = -50\ \text{A/s}$, từ đó tính ngay $|\varepsilon_{tc}|$ và $I_c$.`,
          String.raw`Đổi $L = 5.0\ \text{mH} = 5.0 \times 10^{-3}\ \text{H}$ trước khi tính năng lượng $W_m = \frac{1}{2} L I_0^2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính $\varepsilon_{tc}$, $I_c$ và năng lượng từ trường $W_m$`,
            formula: String.raw`\begin{aligned}
|\varepsilon_{tc}| &= L\left|\frac{\Delta I}{\Delta t}\right| = (5.0 \times 10^{-3})\left|\frac{0 - 5}{0.1}\right| = 0.25\ \text{V} \\
I_c &= \frac{|\varepsilon_{tc}|}{R} = \frac{0.25}{4} = 0.0625\ \text{A} = 62.5\ \text{mA} \\
W_m &= \frac{1}{2} L I_0^2 = \frac{1}{2}(5.0 \times 10^{-3})(5)^2 = 0.0625\ \text{J} = 62.5\ \text{mJ}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $L = 5.0\ \text{mH} = 5.0 \times 10^{-3}\ \text{H}$ làm kết quả sai $1000$ lần.`,
        ],
        relatedTopicId: 'PHY00002-c4-t2',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 2 (Trang 30)',
      },
      {
        id: 'phy00002-2526hk2c2-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Giao thoa Young & Màng chống phản xạ',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`a) Một chùm sáng đơn sắc có bước sóng $\lambda$ chiếu vào hai khe hẹp cách nhau $l = 0.5\ \text{mm}$. Màn quan sát đặt cách hai khe một khoảng $D = 4.0\ \text{m}$. Vân sáng bậc $1$ trên màn quan sát cách vân sáng trung tâm một khoảng $y = 4.7\ \text{mm}$. Xác định bước sóng $\lambda$ của ánh sáng đơn sắc này.
b) Một lớp màng mỏng có chiết suất $n = 1.3$ phủ trên mặt ngoài của thấu kính máy ảnh (chiết suất $n' = 1.5$) để chống phản xạ. Xác định bề dày nhỏ nhất của lớp màn mỏng cần thiết để tối thiểu hóa sự phản xạ của ánh sáng đơn sắc tính được ở câu a) khi chiếu thẳng góc vào thấu kính.`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa hai khe Young và phân bố cường độ vân sáng tối trên màn',
          title: String.raw`Câu (a) — Sơ đồ thí nghiệm giao thoa hai khe Young`,
          caption: String.raw`Khoảng cách hai khe $l$, khoảng cách đến màn $D$ và vị trí vân sáng bậc $1$ cách vân trung tâm một khoảng $y$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\lambda = \frac{y l}{D} = 587.5\ \text{nm}$ ($0.5875\ \mu\text{m}$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Xác định $1 < n = 1.3 < n' = 1.5 \implies \Delta L = 2nd$, điều kiện triệt tiêu ($k=0$) cho $d_{\min} = \frac{\lambda}{4n} \approx 112.98\ \text{nm}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Vân sáng bậc $1$ cách vân trung tâm đúng $1$ khoảng vân $y = i = \frac{\lambda D}{l}$.`,
          String.raw`Câu (b): $n_0 = 1 < n = 1.3 < n' = 1.5 \implies$ cả hai tia phản xạ đều bị dịch pha $\pi$ (cộng thêm $\lambda/2$) nên $\Delta L = 2nd$; cực tiểu phản xạ ứng với $2nd = (k + \tfrac{1}{2})\lambda$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Bước sóng $\lambda$ và bề dày tối thiểu lớp chống phản xạ`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad y_1 &= \frac{\lambda D}{l} \implies \lambda = \frac{y_1 l}{D} = \frac{(4.7 \times 10^{-3})(0.5 \times 10^{-3})}{4.0} = 5.875 \times 10^{-7}\ \text{m} = 587.5\ \text{nm} \\
\text{(b)}\quad \Delta L &= 2 n d = \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4n} = \frac{587.5}{4 \times 1.3} \approx 112.98\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ màng mỏng chống phản xạ hai lần đảo pha trên bề mặt thấu kính',
            title: String.raw`Minh họa Câu (b) — Lớp phủ chống phản xạ ($1 < 1.3 < 1.5$)`,
            caption: String.raw`Cả hai mặt phân cách không khí–màng và màng–thấu kính đều đổi pha $\pi$, nên $\Delta L = 2nd$ và cực tiểu phản xạ ứng với $2nd = (k + \frac{1}{2})\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm thứ tự chiết suất $1 < 1.3 < 1.5$ dẫn đến viết sai $\Delta L = 2nd - \lambda/2$ (khi đó cho $d_{\min} = \lambda/(2n)$, sai gấp đôi!).`,
        ],
        relatedTopicId: 'PHY00002-c5-t3',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 2 (Trang 30–31)',
      },
      {
        id: 'phy00002-2526hk2c2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Nhiễu xạ qua một khe hẹp',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một chùm ánh sáng đơn sắc có bước sóng $\lambda = 550\ \text{nm}$ chiếu thẳng góc qua một khe hẹp có bề rộng $a$. Màn quan sát đặt cách khe $D = 2.40\ \text{m}$ thì quan sát thấy nền nhiễu xạ rõ nét nhất. Trên nền nhiễu xạ ta đo được bề rộng cực đại trung tâm là $\Delta y = 4.80\ \text{mm}$. Trong thực nghiệm này vùng nhiễu xạ quan sát được trên màn kéo dài từ $y = -9.0\ \text{mm}$ đến $y = +9.0\ \text{mm}$ đối xứng qua cực đại trung tâm.
a) Tính bề rộng $a$ của khe hẹp.
b) Xác định bề rộng cực đại nhiễu xạ bậc $2$ trên màn.
c) Trong vùng nhiễu xạ quan sát nói trên, tính số cực tiểu và số cực đại nhiễu xạ quan sát được trên màn.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a và phân bố cường độ trên màn',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp bề rộng $a$`,
          caption: String.raw`Phân bố cực đại trung tâm, cực đại phụ và các cực tiểu nhiễu xạ trên màn đặt cách khe khoảng $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Từ $\Delta y = \frac{2\lambda D}{a} = 4.80\ \text{mm}$ suy ra $a = 0.55\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính bề rộng cực đại bậc 2: $\Delta y_2 = \frac{\lambda D}{a} = \frac{\Delta y}{2} = 2.40\ \text{mm}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $9.0/2.40 = 3.75 \implies$ $6$ cực tiểu ($k = \pm 1, \pm 2, \pm 3$) và $7$ cực đại ($1$ trung tâm + $6$ phụ do $3.5 \le 3.75$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Cực đại trung tâm rộng gấp đôi cực đại phụ bậc $k$: $\Delta y = 2\delta = 4.80\ \text{mm} \implies \delta = \frac{\lambda D}{a} = 2.40\ \text{mm}$.`,
          String.raw`Vùng quan sát $|y| \le 9.0\ \text{mm} \iff |y|/\delta \le 3.75$: cực tiểu có $|k| \le 3.75 \implies 3$ mỗi bên ($6$ cực tiểu); cực đại phụ có $k + 0.5 \le 3.75 \implies k \in \{1, 2, 3\}$ mỗi bên ($1 + 2\times 3 = 7$ cực đại).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Bề rộng khe, bề rộng cực đại bậc $2$ và số vân trong $[-9.0;\; +9.0]\ \text{mm}$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad \Delta y &= \frac{2\lambda D}{a} \implies a = \frac{2\lambda D}{\Delta y} = \frac{2 \times 550 \times 10^{-9} \times 2.40}{4.80 \times 10^{-3}} = 5.5 \times 10^{-4}\ \text{m} = 0.55\ \text{mm} \\
\text{(b)}\quad \Delta y_2 &= \frac{\lambda D}{a} = \frac{\Delta y}{2} = 2.40\ \text{mm} \\
\text{(c)}\quad \frac{y_{\max}}{\Delta y_2} &= \frac{9.0}{2.40} = 3.75 \\
|k| &\le 3.75 \implies k \in \{\pm 1, \pm 2, \pm 3\} \implies N_{\min} = 2 \times 3 = 6 \\
k + 0.5 &\le 3.75 \implies k \in \{1, 2, 3\} \implies N_{\max} = 1 + 2 \times 3 = 7
\end{aligned}`,
            condition: String.raw`Chú ý cực đại phụ bậc $3$ ở $y = \pm 3.5 \times 2.40 = \pm 8.40\ \text{mm}$ vẫn nằm gọn bên trong đoạn $[-9.0;\; +9.0]\ \text{mm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên hệ số $2$ trong công thức bề rộng cực đại trung tâm $\Delta y = 2\lambda D / a$.`,
          String.raw`Bỏ sót cực đại phụ bậc $3$ tại $\pm 8.40\ \text{mm}$ hoặc quên cộng cực đại trung tâm.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 2 (Trang 31)',
      },
    ],
  },

  // =========================================================================
  // 2. ĐỀ THI THẬT HK2 2025–2026 · CA 1 (Trang 28–29)
  // =========================================================================
  {
    id: 'mock-PHY00002-2025-2026-hk2-c1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Kết thúc học phần — HK2 2025–2026 (Ca 1)',
    subtitle:
      '4 câu tự luận chính thức HCMUS · 90 phút · 2 dây song song & hạt α · Mạch RL đóng khóa K · Young & Chống phản xạ pin Mặt Trời · Khe hẹp [-10°; +10°]',
    yearLabel: 'Đề thật HK2 2025–2026 · Ca 1',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Vật lý đại cương 2 (PHY00002) — Học kỳ 2, Năm học 2025–2026 (Ca 1, ..../07/2026, GV ra đề: Huỳnh Trúc Phương)**, chuyển thể nguyên văn từ ` + '`De cuoi ky VL2.pdf` (Trang 28–29).',
      String.raw`Thời gian làm bài **90 phút**, **4 câu tự luận** ($4.0 + 2.0 + 2.0 + 2.0 = 10.0$ điểm), **được phép sử dụng 02 tờ giấy A4 chép tay**.`,
    ],
    questions: [
      {
        id: 'phy00002-2526hk2c1-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Dòng thẳng song song, Lực từ & Hạt alpha trong từ trường',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`**1.1.** Người ta đặt hai dây dẫn song song thẳng dài vô hạn trong không khí cách nhau một khoảng $AB = 10.0\ \text{cm}$. Dây thứ nhất mang dòng điện $I_1 = 6.0\ \text{A}$; dây thứ hai mang dòng điện $I_2 = 9.0\ \text{A}$ ngược chiều $I_1$. Gọi $M$ là một điểm nằm trong mặt phẳng chứa hai dây dẫn, nằm ở khoảng giữa hai dây cách dây thứ nhất $4.0\ \text{cm}$ và cách dây thứ hai $6.0\ \text{cm}$ *(Hình 1: dây $I_1$ bên trái qua $A$ hướng lên trên, dây $I_2$ bên phải qua $B$ hướng xuống dưới)*.
a) Xác định chiều và độ lớn vectơ cảm ứng từ tổng hợp $\vec{B}$ tại điểm $M$.
b) Người ta đặt một đoạn dây dẫn thẳng thứ ba có chiều dài $l = 20\ \text{cm}$ đi qua $M$ và song song với hai dây dẫn thẳng dài trên. Cho dòng điện $I_3 = 5.0\ \text{A}$ chạy qua dây thứ ba và cùng chiều với $I_1$ *(Hình 2: $I_3$ hướng lên trên)*. Xác định độ lớn và chiều của hợp lực từ $\vec{F}$ do cả hai dây $I_1$ và $I_2$ tác dụng lên đoạn dây dài $l$.

**1.2.** Người ta bắn một hạt $\alpha$ với vận tốc $v = 2.0 \times 10^5\ \text{m/s}$ thẳng vào trong từ trường đều có vectơ cảm ứng từ $B = 0.5\ \text{T}$ sao cho vectơ vận tốc $\vec{v}$ của hạt $\alpha$ vuông góc với đường sức từ *(Hình 3: $\vec{v}$ hướng sang phải, $\vec{B}$ hướng ra ngoài mặt phẳng trang giấy $\odot$)*.
a) Hãy xác định độ lớn và chiều của lực Lorentz tác dụng lên hạt $\alpha$ trong vùng từ trường này.
b) Xác định bán kính quỹ đạo và tần số của hạt $\alpha$ trong từ trường. Cho biết điện tích và khối lượng của hạt $\alpha$ là $q = 3.2 \times 10^{-19}\ \text{C}$ và $m = 6.64 \times 10^{-27}\ \text{kg}$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ từ trường và lực Ampère giữa hai dây dẫn thẳng dài song song và dây thứ ba',
          title: String.raw`Mục 1.1 — Hai dòng thẳng dài song song $I_1, I_2$ và tương tác lực từ`,
          caption: String.raw`Sơ đồ tham khảo lực tương tác từ giữa các dòng điện song song đặt trong cùng mặt phẳng.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`1.1a: Tính $B_1 = 3.0 \times 10^{-5}\ \text{T}$ ($\otimes$), $B_2 = 3.0 \times 10^{-5}\ \text{T}$ ($\otimes$) $\implies B_M = 6.0 \times 10^{-5}\ \text{T}$ ($\otimes$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`1.1b: Tính $F = I_3 l B_M = 6.0 \times 10^{-5}\ \text{N}$, chiều **hướng sang trái** (về phía dây $I_1$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`1.2a: Tính $F_L = q v B = 3.2 \times 10^{-14}\ \text{N}$ và chiều **hướng xuống dưới**`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`1.2b: Tính $R = \frac{mv}{qB} = 8.30 \times 10^{-3}\ \text{m}$ ($8.30\ \text{mm}$) và $f = \frac{qB}{2\pi m} \approx 3.835 \times 10^6\ \text{Hz}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`1.1: Hai dây ngược chiều nên tại điểm $M$ nằm giữa, hai cảm ứng từ thành phần cùng chiều hướng vào trong ($\otimes$). Dây $I_3$ cùng chiều $I_1$ (hút sang trái) và ngược chiều $I_2$ (đẩy sang trái) nên hợp lực hướng sang trái.`,
          String.raw`1.2: Hạt $\alpha$ có $q > 0$, $\vec{v}$ sang phải, $\vec{B}\odot \implies$ theo tích có hướng $\vec{v}\times\vec{B}$ (hoặc quy tắc bàn tay trái), lực Lorentz hướng thẳng đứng xuống dưới.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1.1 — Cảm ứng từ tổng hợp tại $M$ và lực từ tác dụng lên $I_3$`,
            formula: String.raw`\begin{aligned}
B_1 &= \frac{\mu_0 I_1}{2\pi r_1} = \frac{2 \times 10^{-7} \times 6.0}{0.04} = 3.0 \times 10^{-5}\ \text{T} \quad (\otimes) \\
B_2 &= \frac{\mu_0 I_2}{2\pi r_2} = \frac{2 \times 10^{-7} \times 9.0}{0.06} = 3.0 \times 10^{-5}\ \text{T} \quad (\otimes) \\
B_M &= B_1 + B_2 = 6.0 \times 10^{-5}\ \text{T} \quad (\otimes) \\
F &= I_3 l B_M = 5.0 \times 0.20 \times 6.0 \times 10^{-5} = 6.0 \times 10^{-5}\ \text{N}
\end{aligned}`,
            condition: String.raw`$\vec{B}_M$ vuông góc mặt phẳng hai dây, hướng vào trong ($\otimes$); $\vec{F}$ nằm trong mặt phẳng hai dây, hướng **sang trái** (về phía $A$).`,
          },
          {
            type: 'formula',
            title: String.raw`1.2 — Lực Lorentz, bán kính quỹ đạo và tần số hạt $\alpha$`,
            formula: String.raw`\begin{aligned}
F_L &= q v B = (3.2 \times 10^{-19})(2.0 \times 10^5)(0.5) = 3.2 \times 10^{-14}\ \text{N} \\
R &= \frac{m v}{q B} = \frac{6.64 \times 10^{-27} \times 2.0 \times 10^5}{3.2 \times 10^{-19} \times 0.5} = 8.30 \times 10^{-3}\ \text{m} = 8.30\ \text{mm} \\
f &= \frac{q B}{2\pi m} = \frac{3.2 \times 10^{-19} \times 0.5}{2\pi \times 6.64 \times 10^{-27}} \approx 3.835 \times 10^6\ \text{Hz} \approx 3.84\ \text{MHz}
\end{aligned}`,
            condition: String.raw`$\vec{F}_L$ nằm trong mặt phẳng trang giấy, vuông góc $\vec{v}$ và hướng **xuống dưới**.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-lorentz-motion.svg',
            alt: 'Quỹ đạo tròn của hạt alpha trong từ trường đều dưới tác dụng của lực Lorentz',
            title: String.raw`Minh họa Mục 1.2 — Chuyển động tròn của hạt $\alpha$ trong từ trường đều`,
            caption: String.raw`Sơ đồ quỹ đạo tròn bán kính $R = mv/(qB)$ của hạt tích điện dương bay vuông góc với $\vec{B}$ (trong đề này $\vec{B}$ hướng ra $\odot$ nên $\vec{F}_L$ hướng xuống dưới).`,
          },
        ],
        pitfalls: [
          String.raw`Trừ nhầm $B_1 - B_2 = 0$ vì tưởng hai dòng ngược chiều luôn tạo từ trường ngược chiều ở mọi vùng (tại vùng giữa, hai từ trường **cùng chiều**!).`,
        ],
        relatedTopicId: 'PHY00002-c3-t4',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 1 (Trang 28)',
      },
      {
        id: 'phy00002-2526hk2c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Mạch RL đóng khóa K',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một mạch điện gồm cuộn dây có hệ số tự cảm $L = 8.0\ \text{mH}$, điện trở $R = 4.0\ \Omega$ và khóa $K$ được nối tiếp với nguồn điện có suất điện động $\varepsilon = 12.0\ \text{V}$. Khi khóa $K$ đóng:
(a) Tính hằng số thời gian $\tau$ và cường độ dòng điện cực đại $I_0$ của mạch điện.
(b) Tính cường độ dòng điện và năng lượng từ trường chứa trong cuộn dây tại thời điểm bằng hằng số thời gian ($t = \tau$).`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL nối tiếp nguồn điện một chiều và đồ thị quá độ dòng điện i(t)',
          title: String.raw`Quá độ dòng điện trong mạch $RL$ nối tiếp khi đóng khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đồ thị sự tăng cường độ dòng điện sau khi đóng khóa $K$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\tau = L/R = 2.0\ \text{ms}$ và $I_0 = \varepsilon/R = 3.0\ \text{A}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $I(\tau) = I_0(1 - e^{-1}) \approx 1.896\ \text{A}$ và $W_m(\tau) = \frac{1}{2} L I(\tau)^2 \approx 14.38\ \text{mJ}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Áp dụng trực tiếp mạch $RL$ đóng khóa $K$: $\tau = L/R$, $I_0 = \varepsilon/R$, $I(t) = I_0(1 - e^{-t/\tau})$. Tại $t = \tau$: $1 - e^{-1} \approx 0.63212$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Thông số mạch $RL$ tại $t = \tau$`,
            formula: String.raw`\begin{aligned}
\tau &= \frac{L}{R} = \frac{8.0 \times 10^{-3}}{4.0} = 2.0 \times 10^{-3}\ \text{s} = 2.0\ \text{ms}, \qquad I_0 = \frac{\varepsilon}{R} = \frac{12.0}{4.0} = 3.0\ \text{A} \\
I(\tau) &= I_0\left(1 - e^{-1}\right) = 3.0 \times (1 - e^{-1}) \approx 1.896\ \text{A} \\
W_m(\tau) &= \frac{1}{2} L I(\tau)^2 = \frac{1}{2}(8.0 \times 10^{-3})\left[3.0\left(1 - e^{-1}\right)\right]^2 \approx 1.438 \times 10^{-2}\ \text{J} = 14.38\ \text{mJ}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Đồ thị năng lượng từ trường tích lũy trong cuộn cảm theo thời gian',
            title: String.raw`Minh họa Câu (b) — Năng lượng từ trường $W_m(t)$ tại mốc $t = \tau$`,
            caption: String.raw`Tại $t = \tau$, $I(\tau) = (1 - e^{-1})I_0 \approx 0.632 I_0$ nên năng lượng từ trường đạt $(1 - e^{-1})^2 W_{\max} \approx 0.400 W_{\max}$.`,
          },
        ],
        pitfalls: [
          String.raw`Dùng nhầm công thức ngắt khóa $I = I_0 e^{-t/\tau}$ thay vì đóng khóa $I = I_0(1 - e^{-t/\tau})$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t3',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 1 (Trang 28)',
      },
      {
        id: 'phy00002-2526hk2c1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Giao thoa Young & Màng chống phản xạ pin Mặt Trời',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`a) Xét thí nghiệm giao thoa ánh sáng Young trong không khí. Khi sử dụng ánh sáng có bước sóng $\lambda_1 = 0.5\ \mu\text{m}$ thì $15$ vân sáng liên tiếp cách nhau một khoảng $3.0\ \text{cm}$. Khi sử dụng sóng ánh sáng có bước sóng $\lambda_2$ thì khoảng cách giữa $11$ vân tối liên tiếp cũng là $3.0\ \text{cm}$. Tính bước sóng $\lambda_2$.
b) Chiếu thẳng góc ánh sáng bước sóng $\lambda_2$ qua một lớp màng mỏng chống phản xạ được phủ lên trên một tấm pin năng lượng Mặt Trời. Để tăng hiệu suất của pin thì cần giảm thiểu sự mất mát năng lượng do tia phản xạ. Biết chiết suất của màng mỏng là $n = 1.45$ và chiết suất của đế pin là $n_p = 3.5$. Xác định bề dày tối thiểu của lớp màng để hiệu suất của pin đạt tối ưu (triệt tiêu phản xạ cho bước sóng $\lambda_2$).`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa khe Young và phân bố vân sáng tối liên tiếp',
          title: String.raw`Câu (a) — Giao thoa ánh sáng qua hai khe Young`,
          caption: String.raw`Hệ vân sáng và vân tối cách đều trên màn quan sát đặt cách hai khe Young khoảng $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập đúng $14 i_1 = 10 i_2 = 3.0\ \text{cm} \implies 14\lambda_1 = 10\lambda_2 \implies \lambda_2 = 0.70\ \mu\text{m}$ ($700\ \text{nm}$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Kiểm tra $1 < 1.45 < 3.5 \implies \Delta L = 2nt$, triệt tiêu phản xạ ($k=0$) cho $t_{\min} = \frac{\lambda_2}{4n} \approx 120.69\ \text{nm}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $N$ vân sáng (hoặc $N$ vân tối) liên tiếp chứa $(N - 1)$ khoảng vân! Do đó $15$ vân sáng liên tiếp là $14 i_1$, còn $11$ vân tối liên tiếp là $10 i_2$.`,
          String.raw`Câu (b): Thứ tự chiết suất $1 < 1.45 < 3.5$ nên cả hai mặt đều có bước nhảy pha $\pi \implies \Delta L = 2nt$; triệt tiêu phản xạ nhỏ nhất là $t_{\min} = \lambda_2 / (4n)$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính $\lambda_2$ và bề dày chống phản xạ tối thiểu`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad 14 i_1 &= 10 i_2 = 3.0\ \text{cm} \implies 14 \frac{\lambda_1 D}{a} = 10 \frac{\lambda_2 D}{a} \\
\lambda_2 &= \frac{14}{10}\lambda_1 = 1.4 \times 0.5 = 0.70\ \mu\text{m} = 700\ \text{nm} \\
\text{(b)}\quad \Delta L &= 2 n t = \left(k + \frac{1}{2}\right)\lambda_2 \xrightarrow{k = 0} t_{\min} = \frac{\lambda_2}{4n} = \frac{700}{4 \times 1.45} \approx 120.69\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ lớp màng chống phản xạ hai lần đảo pha trên đế pin Mặt Trời',
            title: String.raw`Minh họa Câu (b) — Lớp phủ chống phản xạ trên pin Mặt Trời ($1 < 1.45 < 3.5$)`,
            caption: String.raw`Cả hai mặt không khí–màng và màng–đế pin đều có bước nhảy pha $\pi$, suy ra $\Delta L = 2nt$ và $t_{\min} = \lambda_2/(4n)$.`,
          },
        ],
        pitfalls: [
          String.raw`Viết nhầm $15 i_1 = 11 i_2$ thay vì $(15 - 1)i_1 = (11 - 1)i_2$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t3',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 1 (Trang 28–29)',
      },
      {
        id: 'phy00002-2526hk2c1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Nhiễu xạ qua một khe hẹp',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu một chùm sáng song song có bước sóng $\lambda = 0.5\ \mu\text{m}$ tới vuông góc với một khe hẹp có bề rộng $a$. Sau khe hẹp đặt một màn cách khe khoảng $D = 2.5\ \text{m}$ thì quan sát được nền nhiễu xạ rõ nét. Kết quả, trên màn bề rộng cực đại chính giữa đo được là $\Delta y = 2.0\ \text{mm}$.
a) Tính bề rộng $a$ của khe hẹp.
b) Tính bề rộng cực đại nhiễu xạ bậc $2$.
c) Tính số cực đại chính và cực tiểu nhiễu xạ quan sát được trong khoảng góc $-10^\circ \le \theta \le 10^\circ$.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và đồ thị phân bố cường độ theo góc lệch',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp bề rộng $a$`,
          caption: String.raw`Sơ đồ chùm sáng song song nhiễu xạ qua một khe hẹp và đồ thị cường độ với cực đại trung tâm rộng gấp đôi cực đại phụ.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $a = \frac{2\lambda D}{\Delta y} = 1.25\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $\Delta y_2 = \frac{\lambda D}{a} = 1.0\ \text{mm}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $\frac{a\sin 10^\circ}{\lambda} \approx 434.12 \implies$ $868$ cực tiểu ($|k| \le 434$) và $867$ cực đại ($1$ trung tâm + $2\times 433$ phụ)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Chú ý phần thập phân của $\frac{a\sin 10^\circ}{\lambda} \approx 434.1204 < 434.5$: cực tiểu bậc $434$ nằm trong $[-10^\circ; +10^\circ]$ nên có $2 \times 434 = 868$ cực tiểu, nhưng cực đại phụ bậc $434$ (ở $434.5$) nằm NGOÀI vùng, nên chỉ có $k \in \{1, \dots, 433\}$ mỗi bên $\implies 1 + 2\times 433 = 867$ cực đại!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính $a$, $\Delta y_2$ và số cực đại/cực tiểu trong $[-10^\circ;\; +10^\circ]$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad a &= \frac{2\lambda D}{\Delta y} = \frac{2 \times 0.5 \times 10^{-6} \times 2.5}{2.0 \times 10^{-3}} = 1.25 \times 10^{-3}\ \text{m} = 1.25\ \text{mm} \\
\text{(b)}\quad \Delta y_2 &= \frac{\lambda D}{a} = \frac{\Delta y}{2} = 1.0\ \text{mm} \\
\text{(c)}\quad \frac{a\sin 10^\circ}{\lambda} &= \frac{1.25 \times 10^{-3} \times \sin 10^\circ}{0.5 \times 10^{-6}} \approx 434.120 \\
|k| &\le 434.120 \implies k \in \{\pm 1, \dots, \pm 434\} \implies N_{\min} = 2 \times 434 = 868 \\
k + 0.5 &\le 434.120 \implies k \in \{1, \dots, 433\} \implies N_{\max} = 1 + 2 \times 433 = 867
\end{aligned}`,
            condition: String.raw`Trong đề gốc ghi "số cực đại chính" theo cách gọi tổng các cực đại sáng (1 cực đại trung tâm + 866 cực đại phụ = 867).`,
          },
        ],
        pitfalls: [
          String.raw`Suy luận vội vàng "cứ $k_{\max} = 434$ thì số cực đại là $2(434)+1 = 869$" mà quên kiểm tra $434.5 > 434.12$!`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thật HK2 2025–2026 · Ca 1 (Trang 29)',
      },
    ],
  },

  // =========================================================================
  // 3. ĐỀ THI THẬT HK1 2025–2026 (Trang 26–27)
  // =========================================================================
  {
    id: 'mock-PHY00002-2025-2026-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Kết thúc học phần — HK1 2025–2026',
    subtitle:
      '4 câu tự luận chính thức HCMUS · 90 phút · Electron & Dây bán nguyệt · Vòng dây trong B giảm · Young vùng [-1.5; +1.5] cm · Khe hẹp xác định màu ánh sáng',
    yearLabel: 'Đề thật HK1 2025–2026',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Vật lý đại cương 2 (PHY00002) — Học kỳ I, Năm học 2025–2026 (28/01/2026)**, chuyển thể nguyên văn từ ` + '`De cuoi ky VL2.pdf` (Trang 26–27).',
      String.raw`Thời gian làm bài **90 phút**, **4 câu tự luận** ($3.0 + 2.5 + 2.5 + 2.0 = 10.0$ điểm), **được phép sử dụng 02 tờ giấy A4 viết tay (không photo, không in)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2526hk1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Quỹ đạo Electron & Cảm ứng từ dây bán nguyệt',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`**1.1.** *(1.5 điểm)* Một electron di chuyển với tốc độ ban đầu không đổi $v_0$ và đi vào vùng từ trường đều $\vec{B}$ theo phương vuông góc với các đường sức từ trường. Tính bán kính quỹ đạo, chu kỳ quay của electron và số vòng quay mà electron thực hiện được trong $5$ giây. Biết: $m_e = 9.1 \times 10^{-31}\ \text{kg}$, $q_e = -1.6 \times 10^{-19}\ \text{C}$, $B = 10^{-4}\ \text{T}$, $v = 1.6 \times 10^6\ \text{m/s}$.

**1.2.** *(1.5 điểm)* Một dây dẫn dài vô hạn được uốn như hình vẽ *(hai nửa đường thẳng nằm ngang đồng tuyến đi qua tâm $P$ nối với một nửa đường tròn tâm $P$ bán kính $R$ nằm phía trên $P$; dòng điện $I$ chạy từ trái sang phải)*. Dòng điện có cường độ $I = 5\ \text{A}$ chạy qua. Xác định vectơ cường độ từ trường $\vec{B}$ (cả hướng và độ lớn) tại tâm $P$, biết $R = 10\ \text{cm}$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-lorentz-motion.svg',
          alt: 'Sơ đồ chuyển động tròn của electron bay vuông góc vào từ trường đều',
          title: String.raw`Mục 1.1 — Quỹ đạo tròn của electron trong từ trường đều $\vec{B}$`,
          caption: String.raw`Electron có vận tốc $\vec{v}_0 \perp \vec{B}$ chuyển động tròn đều dưới tác dụng của lực Lorentz hướng tâm.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`1.1: Tính đúng $R = 0.091\ \text{m}$ ($9.1\ \text{cm}$), $T \approx 3.574 \times 10^{-7}\ \text{s}$ và $N = 5/T \approx 1.399 \times 10^7$ vòng`,
            points: 1.5,
          },
          {
            id: 'r2',
            label: String.raw`1.2: Chỉ rõ 2 đoạn thẳng xuyên tâm $P$ cho $B_1 = B_3 = 0$, cung nửa đường tròn cho $B_P = \frac{\mu_0 I}{4R} \approx 1.571 \times 10^{-5}\ \text{T}$, hướng vuông góc **vào trong** ($\otimes$)`,
            points: 1.5,
          },
        ],
        thinkingSteps: [
          String.raw`1.1: Lưu ý dùng $|q_e| = 1.6 \times 10^{-19}\ \text{C}$ khi tính $R$ và $T$; chu kỳ $T = \frac{2\pi m_e}{|q_e|B}$ không phụ thuộc vào vận tốc $v$.`,
          String.raw`1.2: Cả hai đoạn thẳng nằm trên đường thẳng kéo dài đi qua tâm $P$ nên không sinh từ trường tại $P$. Dòng trên nửa vòng tròn trên chạy từ trái sang phải (cùng chiều kim đồng hồ quanh $P$) $\implies \vec{B}_P$ hướng vào trong ($\otimes$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1.1 — Chuyển động tròn của electron trong từ trường đều`,
            formula: String.raw`\begin{aligned}
R &= \frac{m_e v}{|q_e| B} = \frac{9.1 \times 10^{-31} \times 1.6 \times 10^6}{1.6 \times 10^{-19} \times 10^{-4}} = 0.091\ \text{m} = 9.1\ \text{cm} \\
T &= \frac{2\pi m_e}{|q_e| B} = \frac{2\pi \times 9.1 \times 10^{-31}}{1.6 \times 10^{-19} \times 10^{-4}} \approx 3.574 \times 10^{-7}\ \text{s} \\
N &= \frac{t}{T} = \frac{5}{3.5736 \times 10^{-7}} \approx 1.399 \times 10^7
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`1.2 — Cảm ứng từ tại tâm $P$ của dây dẫn uốn bán nguyệt`,
            formula: String.raw`\begin{aligned}
B_1 &= B_3 = 0 \\
B_P &= B_2 = \frac{1}{2}\frac{\mu_0 I}{2R} = \frac{\mu_0 I}{4R} = \frac{4\pi \times 10^{-7} \times 5}{4 \times 0.10} = \frac{\pi}{2} \times 10^{-5} \approx 1.571 \times 10^{-5}\ \text{T} \quad (\otimes)
\end{aligned}`,
            condition: String.raw`Phương vuông góc mặt phẳng hình vẽ, chiều hướng từ ngoài vào trong ($\otimes$). (Đề gốc ghi "vectơ cường độ từ trường $\vec{B}$" nhưng dùng ký hiệu cảm ứng từ $\vec{B}$ đơn vị $\text{T}$.)`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-bent-wire-arc.svg',
            alt: 'Sơ đồ nguyên lý chồng chất từ trường cho dây dẫn uốn gồm hai đoạn thẳng xuyên tâm và nửa đường tròn',
            title: String.raw`Minh họa Mục 1.2 — Dây dẫn uốn bán nguyệt với hai nhánh xuyên tâm $P$`,
            caption: String.raw`Hai nửa đường thẳng đi qua tâm $P$ không sinh từ trường tại $P$; chỉ cung nửa đường tròn đóng góp $B_P = \mu_0 I/(4R)$ hướng $\otimes$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên chia đôi công thức vòng tròn kín $\frac{\mu_0 I}{2R}$ cho nửa đường tròn $\frac{\mu_0 I}{4R}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thật HK1 2025–2026 (Trang 26)',
      },
      {
        id: 'phy00002-2526hk1-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Định luật Faraday & Lenz cho vòng dây tròn',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một vòng dây dẫn hình tròn bán kính $a = 12\ \text{cm}$ có điện trở tổng $R = 0.1\ \Omega$ được đặt trong một từ trường $\vec{B}$ có hướng như hình vẽ *(vuông góc mặt phẳng vòng dây, hướng vào trong $\otimes$)*. Biết rằng, từ trường $B$ giảm dần theo thời gian với tốc độ không đổi $dB/dt = -20\ \text{mT/s}$.
a) Tính suất điện động cảm ứng xuất hiện trong vòng dây.
b) Xác định độ lớn và chiều của dòng điện cảm ứng trong vòng dây.
c) Thay vòng dây bằng một cuộn dây có $N = 220$ vòng có cùng bán kính $a$, trục của cuộn dây song song với các đường sức từ. Xác định suất điện động cảm ứng giữa hai đầu cuộn dây.`,
        promptFigure: {
          src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
          alt: 'Sơ đồ định luật Faraday-Lenz cho vòng dây kín đặt trong từ trường biến thiên',
          title: String.raw`Định luật Faraday–Lenz cho vòng dây trong từ trường $\vec{B}(t)$`,
          caption: String.raw`Sơ đồ tham khảo phản ứng từ trường cảm ứng $\vec{B}_c$ khi cảm ứng từ $\vec{B}$ ($\otimes$) xuyên qua vòng dây tăng hoặc giảm theo thời gian.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $S = \pi a^2 \approx 0.04524\ \text{m}^2$ và $\varepsilon_c = -S\frac{dB}{dt} \approx 9.048 \times 10^{-4}\ \text{V}$ ($0.905\ \text{mV}$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $I_c = \frac{|\varepsilon_c|}{R} \approx 9.048\ \text{mA}$, chiều **cùng chiều kim đồng hồ** (vì $\Phi_m \otimes$ giảm $\implies \vec{B}_c \otimes$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $\varepsilon_{c,N} = N |\varepsilon_c| \approx 0.199\ \text{V}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Vì $\vec{B}\otimes$ đang **giảm**, theo định luật Lenz từ trường cảm ứng $\vec{B}_c$ phải **cùng chiều** $\vec{B}$ (tức $\otimes$) để chống lại sự giảm $\implies$ dòng cảm ứng chạy **theo chiều kim đồng hồ**.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Định luật Faraday cho $1$ vòng và cuộn dây $220$ vòng`,
            formula: String.raw`\begin{aligned}
S &= \pi a^2 = \pi (0.12)^2 \approx 4.5239 \times 10^{-2}\ \text{m}^2 \\
\text{(a)}\quad \varepsilon_c &= -\frac{d\Phi_m}{dt} = -S\frac{dB}{dt} = -(4.5239 \times 10^{-2})(-20 \times 10^{-3}) \approx 9.048 \times 10^{-4}\ \text{V} \approx 0.905\ \text{mV} \\
\text{(b)}\quad I_c &= \frac{|\varepsilon_c|}{R} = \frac{9.0478 \times 10^{-4}}{0.1} \approx 9.048 \times 10^{-3}\ \text{A} \approx 9.05\ \text{mA} \\
\text{(c)}\quad \varepsilon_{c,N} &= N |\varepsilon_c| = 220 \times 9.0478 \times 10^{-4} \approx 0.199\ \text{V}
\end{aligned}`,
            condition: String.raw`Chiều dòng cảm ứng trong vòng dây: **cùng chiều kim đồng hồ**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $-20\ \text{mT/s} = -20 \times 10^{-3}\ \text{T/s}$ hoặc nhầm chiều Lenz khi từ trường giảm.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thật HK1 2025–2026 (Trang 26)',
      },
      {
        id: 'phy00002-2526hk1-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Đếm vân sáng & tối trong vùng giao thoa Young',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Trong thí nghiệm Young về giao thoa ánh sáng, khoảng cách giữa hai khe sáng $0.6\ \text{mm}$, khoảng cách từ mặt phẳng chứa hai khe đến màn là $3\ \text{m}$, ánh sáng có bước sóng $0.5\ \mu\text{m}$. Vùng quan sát trên màn có bề rộng $L = 3\ \text{cm}$, đối xứng quanh vân trung tâm (từ vị trí $-1.5\ \text{cm}$ đến $+1.5\ \text{cm}$).
a) Tính khoảng vân.
b) Tìm số vân sáng và số vân tối quan sát được (coi các vân nằm đúng tại biên vùng quan sát vẫn được tính là quan sát được).
c) Thay ánh sáng trên bằng ánh sáng có bước sóng $\lambda' = 0.6\ \mu\text{m}$, tính toán và nhận xét: số vân tối, số vân sáng thay đổi như thế nào (tăng hay giảm)?`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa hai khe Young và phân bố vân sáng tối trên màn đối xứng',
          title: String.raw`Thí nghiệm giao thoa Young và hệ vân đối xứng trên màn`,
          caption: String.raw`Sơ đồ hai khe $S_1, S_2$ cách nhau $a$, màn cách $D$ và phân bố cường độ giao thoa đối xứng quanh vân trung tâm.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng khoảng vân $i = \frac{\lambda D}{a} = 2.5\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $15/2.5 = 6.0$ (tính cả biên) $\implies$ $13$ vân sáng ($k \in [-6;\; 6]$) và $12$ vân tối ($k + 0.5 \in [-5.5;\; 5.5]$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Với $\lambda' = 0.6\ \mu\text{m} \implies i' = 3.0\ \text{mm} \implies$ $11$ vân sáng, $10$ vân tối; nhận xét cả số vân sáng và tối đều **giảm** (mỗi loại giảm $2$ vân) do $i$ tăng`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Biên vùng quan sát ở $\pm L/2 = \pm 15\ \text{mm}$. Với $i = 2.5\ \text{mm}$: $\frac{L/2}{i} = 6.0$ (đúng số nguyên!) nên hai vân sáng $k = \pm 6$ nằm đúng hai biên (được tính theo đề) $\implies 2(6)+1 = 13$ vân sáng; vân tối có $|k + 0.5| \le 6 \implies k \in \{-6, \dots, 5\} \implies 12$ vân tối.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Khoảng vân và số vân sáng, vân tối trong $[-15;\; +15]\ \text{mm}$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad i &= \frac{\lambda D}{a} = \frac{0.5 \times 10^{-6} \times 3}{0.6 \times 10^{-3}} = 2.5 \times 10^{-3}\ \text{m} = 2.5\ \text{mm} \\
\text{(b)}\quad \frac{L}{2i} &= \frac{15}{2.5} = 6.0 \implies \begin{cases} |k| \le 6 \implies N_s = 2 \times 6 + 1 = 13 \\ |k + 0.5| \le 6 \implies k \in \{-6, \dots, 5\} \implies N_t = 12 \end{cases} \\
\text{(c)}\quad i' &= \frac{\lambda' D}{a} = \frac{0.6 \times 10^{-6} \times 3}{0.6 \times 10^{-3}} = 3.0\ \text{mm}, \qquad \frac{L}{2i'} = \frac{15}{3.0} = 5.0 \\
N'_s &= 2 \times 5 + 1 = 11, \qquad N'_t = 2 \times 5 = 10
\end{aligned}`,
            condition: String.raw`Nhận xét: khi tăng $\lambda$ từ $0.5\ \mu\text{m}$ lên $0.6\ \mu\text{m}$, khoảng vân tăng từ $2.5\ \text{mm}$ lên $3.0\ \text{mm}$ nên trên cùng bề rộng màn, **số vân sáng giảm từ $13$ xuống $11$** và **số vân tối giảm từ $12$ xuống $10$**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên tính hai vân sáng nằm ngay biên $\pm 15\ \text{mm}$ (đề đã nêu rõ tính cả biên).`,
        ],
        relatedTopicId: 'PHY00002-c5-t2',
        sourceTag: 'Đề thật HK1 2025–2026 (Trang 27)',
      },
      {
        id: 'phy00002-2526hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Nhiễu xạ khe hẹp & Màu ánh sáng',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu một chùm ánh sáng đơn sắc có bước sóng $\lambda$ qua một khe hẹp có bề rộng $0.6\ \text{mm}$. Nền nhiễu xạ hình thành trên màn cách khe $1.3\ \text{m}$. Khoảng cách giữa hai cực tiểu nhiễu xạ bậc một là $3\ \text{mm}$. Hãy xác định bước sóng và màu của ánh sáng đơn sắc này.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và khoảng cách giữa hai cực tiểu bậc nhất',
          title: String.raw`Nhiễu xạ qua một khe hẹp và bề rộng cực đại trung tâm`,
          caption: String.raw`Khoảng cách giữa hai cực tiểu nhiễu xạ bậc nhất ($k = \pm 1$) giới hạn bề rộng của cực đại chính giữa.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Nhận diện khoảng cách giữa hai cực tiểu bậc 1 là bề rộng cực đại trung tâm $\Delta y_0 = \frac{2\lambda D}{a} = 3\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Tính chính xác $\lambda = \frac{\Delta y_0 a}{2 D} \approx 692.3\ \text{nm}$ và kết luận ánh sáng có **màu đỏ** (vùng $640\ \text{nm} \le \lambda \le 760\ \text{nm}$)`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Hai cực tiểu nhiễu xạ bậc $1$ nằm ở $y = \pm \frac{\lambda D}{a}$, nên khoảng cách giữa chúng chính là $\Delta y_0 = \frac{2\lambda D}{a} = 3\ \text{mm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Xác định bước sóng $\lambda$`,
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a} \implies \lambda = \frac{\Delta y_0 a}{2 D} = \frac{(3 \times 10^{-3})(0.6 \times 10^{-3})}{2 \times 1.3} \approx 6.923 \times 10^{-7}\ \text{m} = 692.3\ \text{nm}`,
            condition: String.raw`Bước sóng $\lambda \approx 692.3\ \text{nm}$ nằm trong dải $640\ \text{nm} \le \lambda \le 760\ \text{nm}$, suy ra ánh sáng có **màu đỏ**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên chia $2$ khi rút $\lambda$ từ khoảng cách giữa hai cực tiểu bậc $1$ (sẽ ra $1384.6\ \text{nm}$ — vùng hồng ngoại!).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thật HK1 2025–2026 (Trang 27)',
      },
    ],
  },

  // =========================================================================
  // 4. ĐỀ THI THẬT HK2 2024–2025 · CA 3 (Trang 25)
  // =========================================================================
  {
    id: 'mock-PHY00002-2024-2025-hk2-c3',
    subjectCode: 'PHY00002',
    title: 'Đề thi Kết thúc học phần — HK2 2024–2025 (Ca 3)',
    subtitle:
      '4 câu tự luận chính thức HCMUS · 90 phút · Hai nửa vòng đồng tâm & Lorentz · Cuộn dây trong B cos(25t) · Young & Bản mỏng · Khe hẹp đếm cực đại',
    yearLabel: 'Đề thật HK2 2024–2025 · Ca 3',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Vật lý đại cương 2 (PHY00002) — Học kỳ 2, Năm học 2024–2025 (Ca 3, 13g30 ngày 04/07/2025, GV ra đề: Huỳnh Trúc Phương)**, chuyển thể nguyên văn từ ` + '`De cuoi ky VL2.pdf` (Trang 25).',
      String.raw`Thời gian làm bài **90 phút**, **4 câu tự luận** ($2.5 + 2.0 + 2.5 + 3.0 = 10.0$ điểm), **được phép sử dụng 02 tờ A4 chép tay**.`,
    ],
    questions: [
      {
        id: 'phy00002-2425hk2c3-q1',
        number: 1,
        section: 'Câu 1 (2.5 điểm) — Hai nửa vòng tròn đồng tâm & Lực Lorentz',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Cho dòng điện có cường độ $I = 5\ \text{A}$ chạy trong dây dẫn được uốn thành mạch điện như hình vẽ *(gồm nửa vòng tròn ngoài $BC$ bán kính $b = 15\ \text{cm}$ dòng chạy cùng chiều kim đồng hồ từ trái sang phải, đoạn thẳng hướng tâm $CD$ chạy sang trái, nửa vòng tròn trong $DA$ bán kính $a = 10\ \text{cm}$ dòng chạy ngược chiều kim đồng hồ từ phải sang trái, đoạn thẳng hướng tâm $AB$ chạy sang trái; tâm chung $P$ nằm trên đường thẳng $BAPD C$)*. Bán kính $a = 10\ \text{cm}$ và $b = 15\ \text{cm}$.
a) Xác định chiều và độ lớn vectơ cảm ứng từ $\vec{B}$ tổng hợp tại tâm $P$.
b) Giả sử có một hạt điện tích $q = +1.0\ \mu\text{C}$ chuyển động trong từ trường của các dòng điện. Khi điện tích $q$ đến điểm $P$, điện tích $q$ có vectơ vận tốc hướng từ $P$ về $D$ và có tốc độ $v = 2.0\ \text{m/s}$. Xác định chiều và độ lớn lực Lorentz do cảm ứng từ $\vec{B}$ tác dụng lên điện tích $q$ tại $P$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-double-concentric-arcs.svg',
          alt: 'Sơ đồ mạch dây uốn gồm hai cung tròn đồng tâm bán kính a và b nối bằng hai đoạn thẳng xuyên tâm',
          title: String.raw`Mạch dây uốn gồm hai nửa vòng tròn đồng tâm $P$ ($a < b$)`,
          caption: String.raw`Sơ đồ tham khảo mạch kín gồm hai cung tròn đồng tâm nối bằng hai đoạn dây thẳng xuyên tâm qua $P$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Chỉ rõ 2 đoạn thẳng $AB, CD$ xuyên tâm $P$ cho $B = 0$; cung trong ($\odot$) và cung ngoài ($\otimes$) ngược chiều $\implies B_P = \frac{\mu_0 I}{4}\left(\frac{1}{a} - \frac{1}{b}\right) \approx 5.236 \times 10^{-6}\ \text{T}$ ($\odot$)`,
            points: 1.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $F_L = q v B_P \approx 1.047 \times 10^{-11}\ \text{N}$ và chiều **hướng xuống dưới** (vuông góc $PD$ trong mặt phẳng trang giấy)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Cung trong ($a = 10\ \text{cm}$) chạy ngược kim đồng hồ ($\odot$) gần $P$ hơn cung ngoài ($b = 15\ \text{cm}$) chạy cùng kim đồng hồ ($\otimes$) nên $B_a > B_b \implies \vec{B}_P$ hướng ra ngoài ($\odot$).`,
          String.raw`Tại $P$, $q > 0$, $\vec{v}$ sang phải (từ $P$ về $D$), $\vec{B}_P \odot \implies \vec{F}_L = q(\vec{v} \times \vec{B}_P)$ hướng thẳng đứng xuống dưới.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Cảm ứng từ tổng hợp và lực Lorentz tại $P$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad B_a &= \frac{\mu_0 I}{4a} \quad (\odot), \qquad B_b = \frac{\mu_0 I}{4b} \quad (\otimes), \qquad B_{AB} = B_{CD} = 0 \\
B_P &= B_a - B_b = \frac{4\pi \times 10^{-7} \times 5}{4}\left(\frac{1}{0.10} - \frac{1}{0.15}\right) = \frac{5\pi}{3} \times 10^{-6} \approx 5.236 \times 10^{-6}\ \text{T} \quad (\odot) \\
\text{(b)}\quad F_L &= q v B_P = (1.0 \times 10^{-6})(2.0)(5.2360 \times 10^{-6}) \approx 1.047 \times 10^{-11}\ \text{N}
\end{aligned}`,
            condition: String.raw`$\vec{B}_P$ hướng ra ngoài ($\odot$); $\vec{F}_L$ nằm trong mặt phẳng hình vẽ, vuông góc $PD$ và hướng **xuống dưới**.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng nhầm $B_a + B_b$ thay vì trừ do hai nửa vòng dòng điện chạy ngược chiều quay quanh tâm $P$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 3 (Trang 25)',
      },
      {
        id: 'phy00002-2425hk2c3-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Cảm ứng điện từ trong cuộn dây chữ nhật',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một cuộn dây hình chữ nhật gồm $N = 40$ vòng dây, mỗi vòng có chiều rộng $a = 10\ \text{cm}$ và chiều dài $b = 20\ \text{cm}$. Điện trở tổng cộng của cuộn dây là $10.0\ \Omega$. Cuộn dây đặt trong từ trường đều biến thiên theo quy luật $B = B_0 \cos(25t)$, $B_0 = 1.0\ \text{T}$, $t$ đơn vị là giây *(mặt phẳng cuộn dây vuông góc đường sức từ)*. Hãy xác định:
a) Sức điện động cảm ứng tại thời điểm $t = 0.3\ \text{s}$.
b) Dòng điện cảm ứng cực đại sinh ra trong cuộn dây.`,
        promptFigure: {
          src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
          alt: 'Sơ đồ cảm ứng điện từ theo định luật Faraday trong cuộn dây đặt trong từ trường biến thiên',
          title: String.raw`Cuộn dây phẳng trong từ trường đều biến thiên $B(t) = B_0 \cos(25t)$`,
          caption: String.raw`Sơ đồ tham khảo định luật Faraday–Lenz cho khung dây đặt vuông góc với đường sức của từ trường biến thiên theo thời gian.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\Phi_m(t) = N B_0 a b \cos(25t) = 0.8\cos(25t)$, suy ra $\varepsilon_c(t) = 20\sin(25t)$ và $\varepsilon_c(0.3) = 20\sin(7.5\ \text{rad}) \approx 18.76\ \text{V}$`,
            points: 1.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính đúng $I_{c,\max} = \frac{\varepsilon_{c,\max}}{R} = \frac{20}{10.0} = 2.0\ \text{A}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Bẫy bấm máy kinh điển: $\omega t = 25 \times 0.3 = 7.5$ có đơn vị **radian** (KHÔNG PHẢI $7.5^\circ$!). Chuyển máy tính sang chế độ RAD trước khi bấm $\sin(7.5) \approx 0.9380$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Suất điện động cảm ứng và dòng điện cảm ứng cực đại`,
            formula: String.raw`\begin{aligned}
S &= a b = 0.10 \times 0.20 = 0.020\ \text{m}^2 \\
\Phi_m(t) &= N B_0 S \cos(25t) = 40 \times 1.0 \times 0.020 \cos(25t) = 0.80\cos(25t)\ (\text{Wb}) \\
\text{(a)}\quad \varepsilon_c(t) &= -\frac{d\Phi_m}{dt} = 0.80 \times 25\sin(25t) = 20\sin(25t)\ (\text{V}) \\
\varepsilon_c(0.3) &= 20\sin(7.5\ \text{rad}) \approx 20 \times 0.9380 = 18.76\ \text{V} \\
\text{(b)}\quad I_{c,\max} &= \frac{\varepsilon_{c,\max}}{R} = \frac{20}{10.0} = 2.0\ \text{A}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Để máy tính ở chế độ DEG bấm $\sin(7.5^\circ) \approx 0.1305$ thay vì $\sin(7.5\ \text{rad}) \approx 0.9380$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 3 (Trang 25)',
      },
      {
        id: 'phy00002-2425hk2c3-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Giao thoa Young & Bản mỏng trong không khí',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Trong giờ thực hành về giao thoa ánh sáng qua hai khe Young, thầy giáo yêu cầu sinh viên đo bước sóng của ánh sáng đơn sắc dùng trong thí nghiệm. Khi chiếu ánh sáng đơn sắc vào hai khe Young cách nhau $l = 0.5\ \text{mm}$, sinh viên phải dời màn quan sát cách hai khe một khoảng $D = 2.5\ \text{m}$ thì xác định được vân sáng đầu tiên cách vân sáng trung tâm một khoảng $y = 3.4\ \text{mm}$.
a) Tính bước sóng của ánh sáng.
b) Khi dùng ánh sáng đơn sắc này (kết quả câu a) chiếu thẳng góc lên một bản mỏng chiết suất $n = 1.33$ (xung quanh bản mỏng là môi trường không khí). Xác định bề dày bé nhất của bản mỏng để quan sát được các tia phản xạ.`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa ánh sáng hai khe Young',
          title: String.raw`Câu (a) — Đo bước sóng bằng thí nghiệm hai khe Young`,
          caption: String.raw`Sơ đồ giao thoa khe Young với khoảng cách hai khe $l$, khoảng cách màn $D$ và vân sáng bậc $1$ tại tọa độ $y$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\lambda = \frac{y l}{D} = 680\ \text{nm}$`,
            points: 1.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Bản mỏng trong không khí ($1 < 1.33 > 1$) $\implies \Delta L = 2nd - \frac{\lambda}{2}$, cực đại phản xạ ($k=0$) cho $d_{\min} = \frac{\lambda}{4n} \approx 127.82\ \text{nm}$`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Bản mỏng đặt trong không khí hai phía ($1 < n > 1$) nên chỉ tia phản xạ ở mặt trên bị dịch pha $\pi \implies \Delta L = 2nd - \lambda/2$; để quan sát được tia phản xạ (giao thoa cực đại), $2nd - \lambda/2 = k\lambda \xrightarrow{k=0} d_{\min} = \lambda/(4n)$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính $\lambda$ và bề dày tối thiểu bản mỏng`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad \lambda &= \frac{y l}{D} = \frac{(3.4 \times 10^{-3})(0.5 \times 10^{-3})}{2.5} = 6.8 \times 10^{-7}\ \text{m} = 680\ \text{nm} \\
\text{(b)}\quad \Delta L &= 2 n d - \frac{\lambda}{2} = k\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4n} = \frac{680}{4 \times 1.33} \approx 127.82\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Sơ đồ bản mỏng trong không khí chỉ đảo pha một lần tại mặt trên',
            title: String.raw`Minh họa Câu (b) — Bản mỏng trong không khí ($1 < 1.33 > 1$)`,
            caption: String.raw`Chỉ tia phản xạ tại mặt trên bị đảo pha $\pi$, nên cực đại phản xạ thỏa $2nd = (k + \frac{1}{2})\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm điều kiện cực đại với cực tiểu khi bản mỏng đặt trong không khí hai phía.`,
        ],
        relatedTopicId: 'PHY00002-c5-t3',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 3 (Trang 25)',
      },
      {
        id: 'phy00002-2425hk2c3-q4',
        number: 4,
        section: 'Câu 4 (3.0 điểm) — Nhiễu xạ qua một khe hẹp',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Ánh sáng đơn sắc có bước sóng $\lambda = 580\ \text{nm}$ truyền qua một khe hẹp có bề rộng $a = 0.3\ \text{mm}$. Màn quan sát đặt cách khe $D = 2.0\ \text{m}$.
a) Xác định vị trí cực tiểu nhiễu xạ bậc nhất trên màn.
b) Tính bề rộng của cực đại nhiễu xạ trung tâm.
c) Xác định số cực đại nhiễu xạ quan sát được trên màn.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp ($a = 0.3\ \text{mm}$)`,
          caption: String.raw`Phân bố cường độ nhiễu xạ một khe với cực đại trung tâm và các cực tiểu bậc $k$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $y_1 = \pm\frac{\lambda D}{a} \approx \pm 3.867\ \text{mm}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $\Delta y_0 = 2|y_1| \approx 7.733\ \text{mm}$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $a/\lambda \approx 517.24 \implies k + 0.5 < 517.24 \implies k_{\max} = 516 \implies N_{\max} = 1 + 2(516) = 1033$ cực đại`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (c) hỏi trên toàn màn ($|\sin\theta| < 1$): điều kiện cực đại phụ $(k + \tfrac{1}{2})\lambda < a \implies k < 517.24 - 0.5 = 516.74 \implies k \in \{1, \dots, 516\}$ mỗi bên $\implies 1 + 2 \times 516 = 1033$ cực đại.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Vị trí cực tiểu bậc $1$, bề rộng cực đại trung tâm và tổng số cực đại`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad y_1 &= \pm\frac{\lambda D}{a} = \pm\frac{580 \times 10^{-9} \times 2.0}{0.3 \times 10^{-3}} \approx \pm 3.867 \times 10^{-3}\ \text{m} = \pm 3.867\ \text{mm} \\
\text{(b)}\quad \Delta y_0 &= 2|y_1| = \frac{2\lambda D}{a} \approx 7.733\ \text{mm} \\
\text{(c)}\quad \left(k + \frac{1}{2}\right)\lambda &< a \implies k < \frac{0.3 \times 10^{-3}}{580 \times 10^{-9}} - 0.5 \approx 516.74 \implies k \in \{1, \dots, 516\} \\
N_{\max} &= 1 + 2 \times 516 = 1033
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Lấy $k_{\max} = \lfloor a/\lambda \rfloor = 517$ (là bậc cực tiểu!) rồi nhân đôi cộng $1$ thành $1035$ thay vì kiểm tra $517.5 > 517.24$.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 3 (Trang 25)',
      },
    ],
  },

  // =========================================================================
  // 5. ĐỀ THI THẬT HK2 2024–2025 · CA 2 (Trang 23–24)
  // =========================================================================
  {
    id: 'mock-PHY00002-2024-2025-hk2-c2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Kết thúc học phần — HK2 2024–2025 (Ca 2)',
    subtitle:
      '4 câu tự luận chính thức HCMUS · 90 phút · Dây song song & Electron · Khung tam giác đều & RL đạt 64% năng lượng · Young & Màng TiO2 · Khe hẹp',
    yearLabel: 'Đề thật HK2 2024–2025 · Ca 2',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Vật lý đại cương 2 (PHY00002) — Học kỳ 2, Năm học 2024–2025 (Ca 2, 9g55 ngày 04/07/2025)**, chuyển thể nguyên văn từ ` + '`De cuoi ky VL2.pdf` (Trang 23–24).',
      String.raw`Thời gian làm bài **90 phút**, **4 câu tự luận** ($2.5 + 2.5 + 2.5 + 2.5 = 10.0$ điểm), **được phép sử dụng 02 tờ A4 chép tay**.`,
    ],
    questions: [
      {
        id: 'phy00002-2425hk2c2-q1',
        number: 1,
        section: 'Câu 1 (2.5 điểm) — Từ trường dây thẳng, Lực Ampère & Lực Lorentz electron',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một dây dẫn thẳng dài vô hạn mang dòng điện $I_1 = 6.0\ \text{A}$. Một đoạn dây $AB$ dài $l = 10\ \text{cm}$, mang dòng điện $I_2 = 3.0\ \text{A}$ đặt song song và cách dây dẫn đầu tiên một khoảng $d = 5.0\ \text{cm}$. Toàn bộ hệ được đặt trong không khí và cùng nằm trên mặt phẳng. Giả sử dòng điện $I_1$ và $I_2$ ngược chiều *(Hình vẽ: dây $I_1$ bên trái hướng lên trên, đoạn $AB$ bên phải song song $I_1$ với $A$ ở trên, $B$ ở dưới, dòng $I_2$ hướng xuống từ $A$ đến $B$)*.
a) Tính độ lớn vectơ cảm ứng từ $\vec{B}$ tại vị trí bất kỳ trên đoạn dây $AB$ do dòng điện $I_1$ gây ra.
b) Xác định chiều và độ lớn lực từ $\vec{F}$ do dòng điện $I_1$ tác dụng lên dòng điện $I_2$.
c) Bây giờ ta xét một electron có điện tích $q = e = -1.6 \times 10^{-19}\ \text{C}$ di chuyển từ $B$ đến $A$ trên dòng điện $I_2$. Khi electron đến trung điểm $O$ của $AB$ thì nó có tốc độ $v = 2 \times 10^6\ \text{m/s}$. Xác định chiều và độ lớn lực Lorentz do cảm ứng từ $\vec{B}$ của dòng điện $I_1$ tác dụng lên electron tại trung điểm $O$ của $AB$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ tương tác lực từ giữa dây dẫn thẳng dài I1 và đoạn dây song song I2',
          title: String.raw`Từ trường dây thẳng dài $I_1$ và lực từ tác dụng lên đoạn dây song song $AB$`,
          caption: String.raw`Sơ đồ tham khảo lực tương tác từ giữa hai dòng điện thẳng song song cách nhau khoảng $d$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $B = \frac{\mu_0 I_1}{2\pi d} = 2.40 \times 10^{-5}\ \text{T}$ (hướng vào trong $\otimes$)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $F = B I_2 l = 7.20 \times 10^{-6}\ \text{N}$, chiều đẩy **sang phải** (ra xa dây $I_1$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $F_L = |q| v B = 7.68 \times 10^{-18}\ \text{N}$ và xác định đúng chiều (do $q < 0$): **hướng sang phải** (ra xa dây $I_1$, cùng chiều lực đẩy dây $AB$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Tại đoạn $AB$ (bên phải $I_1$ hướng lên), $\vec{B}_1$ hướng vào trong ($\otimes$). Hai dòng ngược chiều nên $I_1$ đẩy $I_2$ sang phải.`,
          String.raw`CẨN THẬN BẪY DẤU ELECTRON ở câu (c)! Electron đi từ $B$ đến $A$ (hướng LÊN), $\vec{B}_1 \otimes \implies \vec{v} \times \vec{B}_1$ hướng sang TRÁI, nhưng vì **$q < 0$** nên $\vec{F}_L = q(\vec{v} \times \vec{B}_1)$ đổi chiều **hướng sang PHẢI** (hoàn toàn nhất quán với lực đẩy của dây $I_1$ lên dòng electron dẫn $I_2$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính $B$, lực từ $\vec{F}$ và lực Lorentz $\vec{F}_L$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad B &= \frac{\mu_0 I_1}{2\pi d} = \frac{2 \times 10^{-7} \times 6.0}{0.050} = 2.40 \times 10^{-5}\ \text{T} \quad (\otimes) \\
\text{(b)}\quad F &= B I_2 l = (2.40 \times 10^{-5})(3.0)(0.10) = 7.20 \times 10^{-6}\ \text{N} \\
\text{(c)}\quad F_L &= |q| v B = (1.6 \times 10^{-19})(2 \times 10^6)(2.40 \times 10^{-5}) = 7.68 \times 10^{-18}\ \text{N}
\end{aligned}`,
            condition: String.raw`Cả $\vec{F}$ (câu b) và $\vec{F}_L$ (câu c) đều nằm trong mặt phẳng hình vẽ, vuông góc $AB$ và hướng **sang phải** (ra xa dây $I_1$).`,
          },
        ],
        pitfalls: [
          String.raw`Quên đảo chiều lực Lorentz vì $q = -1.6 \times 10^{-19}\ \text{C} < 0$, kết luận sai thành hướng sang trái.`,
        ],
        relatedTopicId: 'PHY00002-c3-t4',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 2 (Trang 23)',
      },
      {
        id: 'phy00002-2425hk2c2-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Khung tam giác đều & Mạch RL',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`**2.1.** Đặt khung dây kim loại hình tam giác đều, cạnh $a = 10\ \text{cm}$, vào trong từ trường đều sao cho đường sức từ trường vuông góc với mặt phẳng khung dây. Biết từ trường có cảm ứng từ biến thiên theo quy luật $B = B_0 \cos(100\pi t)$, $B_0 = 0.2\ \text{T}$. Điện trở của khung dây $R = 10\ \Omega$.
a) Tìm từ thông cực đại ($\Phi_{m,\max}$) gửi qua khung.
b) Tính giá trị cực đại của cường độ dòng điện cảm ứng ($I_{c,\max}$) xuất hiện trên khung.

**2.2.** Một mạch $RL$, với $L = 0.1\ \text{H}$, $R = 10\ \Omega$, được nối với nguồn điện có suất điện động $\varepsilon = 12\ \text{V}$ và khóa $K$.
a) Tìm suất điện động tự cảm $\varepsilon_{tc}$ tại thời điểm $t = 16\ \text{ms}$ kể từ khi đóng khóa $K$.
b) Khi $K$ đóng: Tính thời gian để năng lượng từ trường đạt $64\%$ giá trị năng lượng cực đại lưu trữ trong cuộn cảm.`,
        promptFigure: {
          src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
          alt: 'Sơ đồ định luật Faraday-Lenz cho khung dây đặt trong từ trường biến thiên theo thời gian',
          title: String.raw`Mục 2.1 — Khung dây kín trong từ trường biến thiên $B(t) = B_0 \cos(100\pi t)$`,
          caption: String.raw`Sơ đồ tham khảo định luật Faraday–Lenz khi từ thông xuyên qua khung phẳng biến thiên điều hòa theo thời gian.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`2.1a: Tính đúng $S = \frac{a^2\sqrt{3}}{4} \approx 4.330 \times 10^{-3}\ \text{m}^2$ và $\Phi_{m,\max} = B_0 S \approx 8.660 \times 10^{-4}\ \text{Wb}$`,
            points: 0.65,
          },
          {
            id: 'r2',
            label: String.raw`2.1b: Tính $\varepsilon_{c,\max} = \omega \Phi_{m,\max} \approx 0.2721\ \text{V}$ và $I_{c,\max} \approx 27.21\ \text{mA}$`,
            points: 0.6,
          },
          {
            id: 'r3',
            label: String.raw`2.2a: Tính $\tau_L = 10\ \text{ms}$ và $|\varepsilon_{tc}(16\ \text{ms})| = 12 e^{-1.6} \approx 2.423\ \text{V}$`,
            points: 0.6,
          },
          {
            id: 'r4',
            label: String.raw`2.2b: Suy đúng $(i/I_0)^2 = 0.64 \implies i/I_0 = 0.80 \implies t = \tau_L \ln 5 \approx 16.09\ \text{ms}$`,
            points: 0.65,
          },
        ],
        thinkingSteps: [
          String.raw`2.1: Diện tích tam giác đều cạnh $a$: $S = \frac{a^2\sqrt{3}}{4}$. Đạo hàm $\Phi_m(t) = \Phi_{m,\max}\cos(100\pi t)$ cho $\varepsilon_{c,\max} = 100\pi \Phi_{m,\max}$.`,
          String.raw`2.2b: Năng lượng đạt $64\% W_{m,\max} \implies$ dòng điện đạt $\sqrt{0.64} = 0.80 = 80\% I_0 \implies 1 - e^{-t/\tau_L} = 0.8 \implies e^{-t/\tau_L} = 0.2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`2.1 — Khung tam giác đều trong từ trường biến thiên`,
            formula: String.raw`\begin{aligned}
S &= \frac{a^2\sqrt{3}}{4} = \frac{0.10^2 \sqrt{3}}{4} \approx 4.3301 \times 10^{-3}\ \text{m}^2 \\
\Phi_{m,\max} &= B_0 S = 0.2 \times 4.3301 \times 10^{-3} \approx 8.660 \times 10^{-4}\ \text{Wb} \\
\varepsilon_{c,\max} &= \omega \Phi_{m,\max} = 100\pi \times 8.6603 \times 10^{-4} \approx 0.2721\ \text{V} \\
I_{c,\max} &= \frac{\varepsilon_{c,\max}}{R} = \frac{0.27207}{10} \approx 2.721 \times 10^{-2}\ \text{A} = 27.21\ \text{mA}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2.2 — Mạch $RL$ đóng khóa $K$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.1}{10} = 0.010\ \text{s} = 10\ \text{ms} \\
|\varepsilon_{tc}(16\ \text{ms})| &= \varepsilon e^{-t/\tau_L} = 12\,e^{-16/10} = 12\,e^{-1.6} \approx 2.423\ \text{V} \\
\frac{W_m}{W_{m,\max}} &= \left(1 - e^{-t/\tau_L}\right)^2 = 0.64 \implies 1 - e^{-t/\tau_L} = 0.8 \implies e^{-t/\tau_L} = 0.2 \\
t &= \tau_L \ln 5 = 10 \ln 5 \approx 16.09\ \text{ms}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Đồ thị tỉ số năng lượng từ trường trong cuộn cảm khi đóng mạch RL',
            title: String.raw`Minh họa Mục 2.2 — Sự tăng năng lượng từ trường $W_m(t)/W_{\max}$ trong mạch $RL$`,
            caption: String.raw`Đường cong $W_m(t)/W_{\max} = (1 - e^{-t/\tau_L})^2$ minh họa trực quan quy luật tích lũy năng lượng từ trường khi đóng khóa $K$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên lấy căn $\sqrt{0.64} = 0.8$ khi tìm thời gian đạt $64\%$ năng lượng từ trường cực đại.`,
        ],
        relatedTopicId: 'PHY00002-c4-t4',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 2 (Trang 23)',
      },
      {
        id: 'phy00002-2425hk2c2-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Young & Màng mỏng TiO2 trên thủy tinh',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Trong thí nghiệm Young, hai khe cách nhau $l = 0.2\ \text{mm}$, màn cách hai khe $D = 1.0\ \text{m}$. Khi chiếu ánh sáng đơn sắc vào hai khe, người ta thấy khoảng cách giữa $5$ vân sáng liên tiếp là $12\ \text{mm}$.
a) Tính bước sóng $\lambda$ của ánh sáng.
b) Dùng ánh sáng trên (câu a) chiếu vuông góc vào màng mỏng $\text{TiO}_2$ (chiết suất $n_1 = 2.4$) phủ trên đế thủy tinh ($n_2 = 1.5$). Tính bề dày tối thiểu của màng $\text{TiO}_2$ để quan sát được vân sáng (giao thoa cực đại).`,
        promptFigure: {
          src: '/figures/phy00002/c5-young-double-slit.svg',
          alt: 'Sơ đồ thí nghiệm giao thoa ánh sáng hai khe Young',
          title: String.raw`Câu (a) — Giao thoa ánh sáng qua hai khe Young`,
          caption: String.raw`Phân bố các vân sáng liên tiếp cách đều nhau trên màn quan sát đặt cách hai khe khoảng $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Nhận diện $5$ vân sáng liên tiếp bằng $4i = 12\ \text{mm} \implies i = 3.0\ \text{mm} \implies \lambda = 600\ \text{nm}$`,
            points: 1.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Xác định $1 < n_1 = 2.4 > n_2 = 1.5 \implies \Delta L = 2 n_1 d - \frac{\lambda}{2}$, cực đại ($k=0$) cho $d_{\min} = \frac{\lambda}{4n_1} = 62.5\ \text{nm}$`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (b) rất dễ nhầm: chiết suất màng $\text{TiO}_2$ ($2.4$) **LỚN HƠN** đế thủy tinh ($1.5$), nên tại mặt dưới (đi từ $2.4$ gặp $1.5$) **KHÔNG** có dịch pha $\pi$; chỉ mặt trên (không khí $1 \to 2.4$) dịch pha $\pi \implies \Delta L = 2 n_1 d - \lambda/2$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Tính $\lambda$ và bề dày tối thiểu màng $\text{TiO}_2$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad 4 i &= 12\ \text{mm} \implies i = 3.0\ \text{mm} \implies \lambda = \frac{i l}{D} = \frac{(3.0 \times 10^{-3})(0.2 \times 10^{-3})}{1.0} = 600\ \text{nm} \\
\text{(b)}\quad L_1 &= L_0 + \frac{\lambda}{2}, \qquad L_2 = L_0 + 2 n_1 d \implies \Delta L = 2 n_1 d - \frac{\lambda}{2} \\
2 n_1 d - \frac{\lambda}{2} &= k\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4 n_1} = \frac{600}{4 \times 2.4} = 62.5\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Sơ đồ màng mỏng chiết suất cao TiO2 trên đế thủy tinh chỉ đổi pha một lần',
            title: String.raw`Minh họa Câu (b) — Màng $\text{TiO}_2$ trên thủy tinh ($1 < 2.4 > 1.5$)`,
            caption: String.raw`Vì $n_1 = 2.4 > n_2 = 1.5$, chỉ phản xạ mặt trên bị đảo pha $\pi$ còn mặt dưới không đảo pha, suy ra $\Delta L = 2n_1 d - \lambda/2$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm $5$ vân sáng liên tiếp bằng $5i$ thay vì $4i$.`,
          String.raw`Tưởng màng trên thủy tinh luôn có $\Delta L = 2nd$ mà không kiểm tra $n_1 = 2.4 > n_2 = 1.5$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t3',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 2 (Trang 23–24)',
      },
      {
        id: 'phy00002-2425hk2c2-q4',
        number: 4,
        section: 'Câu 4 (2.5 điểm) — Nhiễu xạ qua một khe hẹp',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một chùm ánh sáng đơn sắc $\lambda = 600\ \text{nm}$ chiếu vuông góc vào khe hẹp có bề rộng $a = 0.1\ \text{mm}$. Màn quan sát đặt cách khe $D = 2.0\ \text{m}$.
a) Tính bề rộng góc của cực đại trung tâm.
b) Xác định bề rộng cực đại nhiễu xạ bậc $1$ trên màn.
c) Tính số cực đại nhiễu xạ quan sát được trên màn.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp ($a = 0.1\ \text{mm}$)`,
          caption: String.raw`Bề rộng góc cực đại trung tâm $2\theta_1$, bề rộng cực đại phụ bậc $1$ và phân bố cường độ trên màn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng bề rộng góc $2\theta_1 = 2\arcsin(\lambda/a) \approx 0.012\ \text{rad} \approx 0.688^\circ$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính bề rộng cực đại bậc 1: $\Delta y_1 = \frac{\lambda D}{a} = 12.0\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $a/\lambda \approx 166.67 \implies k + 0.5 < 166.67 \implies k_{\max} = 166 \implies N_{\max} = 1 + 2(166) = 333$ cực đại`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Bề rộng góc cực đại trung tâm là $\Delta\theta_0 = 2\theta_1 \approx \frac{2\lambda}{a}$ (do $\lambda/a = 0.006 \ll 1$). Tổng cực đại trên toàn màn: $k + 0.5 < 166.67 \implies k_{\max} = 166 \implies 1 + 2(166) = 333$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Bề rộng góc, bề rộng cực đại bậc $1$ và số cực đại trên màn`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad \sin\theta_1 &= \frac{\lambda}{a} = \frac{600 \times 10^{-9}}{0.1 \times 10^{-3}} = 6.0 \times 10^{-3} \implies \Delta\theta_0 = 2\theta_1 \approx 0.012\ \text{rad} \approx 0.688^\circ \\
\text{(b)}\quad \Delta y_1 &= \frac{\lambda D}{a} = \frac{600 \times 10^{-9} \times 2.0}{0.1 \times 10^{-3}} = 1.2 \times 10^{-2}\ \text{m} = 12.0\ \text{mm} \\
\text{(c)}\quad k + 0.5 &< \frac{a}{\lambda} = \frac{0.1 \times 10^{-3}}{600 \times 10^{-9}} \approx 166.67 \implies k \in \{1, \dots, 166\} \implies N_{\max} = 1 + 2 \times 166 = 333
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Tính bề rộng góc cực đại trung tâm chỉ lấy $\theta_1 = 0.006\ \text{rad}$ mà quên nhân đôi hai phía.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thật HK2 2024–2025 · Ca 2 (Trang 24)',
      },
    ],
  },

  // =========================================================================
  // 6. ĐỀ THI THẬT HK1 2024–2025 (Trang 21–22)
  // =========================================================================
  {
    id: 'mock-PHY00002-2024-2025-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Kết thúc học phần — HK1 2024–2025',
    subtitle:
      '4 câu tự luận chính thức HCMUS · 90 phút · Dây bán nguyệt + tiếp tuyến · Solenoid & Khung trượt qua từ trường · Young 2 bức xạ · Khe hẹp & Cách tử He–Ne',
    yearLabel: 'Đề thật HK1 2024–2025',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Vật lý đại cương 2 (PHY00002) — Học kỳ 1, Năm học 2024–2025 (19/02/2025, Mã lưu trữ CK2425.1)**, chuyển thể nguyên văn từ ` + '`De cuoi ky VL2.pdf` (Trang 21–22).',
      String.raw`Thời gian làm bài **90 phút**, **4 câu tự luận** ($3.0 + 3.0 + 2.0 + 2.0 = 10.0$ điểm), **được phép sử dụng 02 tờ A4 viết tay (không photo, không in)**.`,
    ],
    questions: [
      {
        id: 'phy00002-2425hk1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Biot–Savart cho dây uốn nửa đường tròn',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một dây dẫn thẳng dài vô hạn đặt trong không khí mang dòng điện $I$, ở giữa được uốn thành một nửa đường tròn tâm $O$ bán kính $R$ và tạo thành hình dạng như trong Hình 1 *(nhánh dưới chạy thẳng đứng từ $-\infty$ lên tới điểm $A$ dọc đường kéo dài qua tâm $O$; nửa đường tròn $AB$ nằm bên trái đường kính đứng $AB$, dòng chạy cùng chiều kim đồng hồ từ dưới $A$ vòng sang trái lên trên $B$; nhánh trên từ $B$ chạy ngang tiếp tuyến sang phải ra $+\infty$)*.
a) Xác định phương và chiều của vectơ cảm ứng từ do dòng điện $I$ gây ra tại $O$.
b) Tìm biểu thức tính độ lớn của vectơ cảm ứng từ tại $O$ theo $I$ và $R$.
c) Với $R = 7.5\ \text{cm}$ thì cường độ dòng điện trong dây dẫn phải có giá trị bằng bao nhiêu để gây ra cảm ứng từ tại $O$ có độ lớn $4.5 \times 10^{-5}\ \text{T}$?`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ dây dẫn dài vô hạn uốn thành nửa đường tròn nối với nhánh xuyên tâm và nhánh tiếp tuyến',
          title: String.raw`Dây dẫn dài vô hạn uốn nửa đường tròn tâm $O$, bán kính $R$`,
          caption: String.raw`Sơ đồ tham khảo tách dây dẫn uốn thành các đoạn thẳng nửa vô hạn (xuyên tâm / tiếp tuyến) và cung tròn tâm $O$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định $\vec{B}_O$ vuông góc mặt phẳng hình vẽ, hướng **vào trong** ($\otimes$)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tách đúng $B_1 = 0$ (nhánh dưới xuyên tâm), $B_2 = \frac{\mu_0 I}{4R}$ ($\otimes$), $B_3 = \frac{\mu_0 I}{4\pi R}$ ($\otimes$) $\implies B_O = \frac{\mu_0 I}{4R}\left(1 + \frac{1}{\pi}\right)$`,
            points: 1.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Thay $R = 0.075\ \text{m}$, $B_O = 4.5 \times 10^{-5}\ \text{T}$ tính đúng $I \approx 8.149\ \text{A}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Quan sát kỹ Hình 1: nhánh đứng dưới hướng thẳng vào tâm $O$ nên $B_1 = 0$; còn nhánh ngang trên từ $B$ ra $+\infty$ nằm vuông góc với bán kính $OB = R$, là một nửa dây thẳng dài vô hạn nên cho $B_3 = \frac{\mu_0 I}{4\pi R}$ hướng $\otimes$, **cùng chiều** với nửa đường tròn $AB$ ($B_2 = \frac{\mu_0 I}{4R}$ $\otimes$)!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Biểu thức $B_O(I, R)$ và cường độ dòng điện $I$`,
            formula: String.raw`\begin{aligned}
B_1 &= 0, \qquad B_2 = \frac{\mu_0 I}{4R} \quad (\otimes), \qquad B_3 = \frac{\mu_0 I}{4\pi R} \quad (\otimes) \\
B_O &= B_2 + B_3 = \frac{\mu_0 I}{4R}\left(1 + \frac{1}{\pi}\right) \\
I &= \frac{4 R B_O}{\mu_0 \left(1 + \frac{1}{\pi}\right)} = \frac{4 \times 0.075 \times 4.5 \times 10^{-5}}{4\pi \times 10^{-7}\left(1 + \frac{1}{\pi}\right)} = \frac{33.75}{\pi + 1} \approx 8.149\ \text{A}
\end{aligned}`,
            condition: String.raw`Viết gọn: $I = \frac{4 R B_O}{4\times 10^{-7}(\pi + 1)} = \frac{0.30 \times 4.5 \times 10^{-5}}{4\times 10^{-7}(\pi + 1)} = \frac{33.75}{\pi + 1} \approx 8.149\ \text{A}$.`,
          },
        ],
        pitfalls: [
          String.raw`Bỏ sót đóng góp $B_3 = \frac{\mu_0 I}{4\pi R}$ của nhánh ngang tiếp tuyến tại $B$ (sẽ tính sai $I \approx 10.74\ \text{A}$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thật HK1 2024–2025 (Trang 21)',
      },
      {
        id: 'phy00002-2425hk1-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Tự cảm Solenoid & Định luật Lenz khung chuyển động',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`**a)** Một ống dây solenoid có số vòng dây là $N = 300$ vòng, chiều dài $l = 25\ \text{cm}$ và tiết diện ngang của ống dây là $4\ \text{cm}^2$. Giả sử chiều dài $l$ lớn hơn rất nhiều so với bán kính của ống dây và bên trong ống dây là không khí.
- **a1)** Xác định hệ số tự cảm $L$ của ống dây solenoid.
- **a2)** Mắc ống dây trên vào một mạch điện và bắt đầu đóng công tắc điện, khi đó tốc độ thay đổi dòng điện trong mạch theo thời gian là $5\ \text{A/s}$. Tính độ lớn suất điện động tự cảm trong ống dây.
- **a3)** Khi dòng điện trong mạch ở câu a2) đạt cực đại thì suất điện động tự cảm trong ống dây bằng bao nhiêu? Vì sao?

**b)** Một khung dây dẫn hình chữ nhật chuyển động thẳng đều sang phải ($\vec{v}$) qua vùng có từ trường đều $\vec{B}$ hướng vuông góc **vào trong** mặt phẳng trang giấy ($\otimes$) như Hình b1 và Hình b2:
- **b1)** Khi khung dây dẫn đang chuyển động hoàn toàn bên trong vùng từ trường như ở Hình b1, từ thông qua khung có thay đổi không? Trong khung dây có suất điện động cảm ứng hay không? Vì sao (giải thích ngắn gọn).
- **b2)** Khi khung dây dẫn đang đi ra khỏi vùng có từ trường như Hình b2. Dùng định luật Lenz, hãy xác định chiều của dòng điện cảm ứng xuất hiện trong khung dây dẫn.`,
        promptFigure: {
          src: '/figures/phy00002/c3-solenoid-toroid.svg',
          alt: 'Sơ đồ mặt cắt ống dây solenoid dài với đường sức từ đều bên trong lõi',
          title: String.raw`Câu (a) — Ống dây solenoid dài $l$, tiết diện ngang $S$`,
          caption: String.raw`Sơ đồ tham khảo từ trường đều bên trong lõi ống dây solenoid dài lý tưởng (phần bên trái).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`a1–a2: Tính đúng $L = \mu_0 \frac{N^2 S}{l} \approx 0.181\ \text{mH}$ và $|\varepsilon_{tc}| = L\left|\frac{dI}{dt}\right| \approx 0.905\ \text{mV}$`,
            points: 1.25,
          },
          {
            id: 'r2',
            label: String.raw`a3: Khi dòng điện đạt cực đại ổn định thì $\frac{dI}{dt} = 0 \implies \varepsilon_{tc} = 0$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`b1: Trong Hình b1, $B, S, \alpha$ đều không đổi $\implies \Phi_m = \text{const} \implies \varepsilon_c = -\frac{d\Phi_m}{dt} = 0$ (không có suất điện động cảm ứng)`,
            points: 0.6,
          },
          {
            id: 'r4',
            label: String.raw`b2: Trong Hình b2, diện tích khung trong vùng $\vec{B}\otimes$ giảm $\implies \Phi_m \otimes$ giảm $\implies \vec{B}_c \otimes \implies$ dòng cảm ứng chạy **cùng chiều kim đồng hồ**`,
            points: 0.65,
          },
        ],
        thinkingSteps: [
          String.raw`a1: Đổi $S = 4\ \text{cm}^2 = 4 \times 10^{-4}\ \text{m}^2$ và $l = 0.25\ \text{m}$. (Đây chính là bộ thông số Ví dụ 4.4 trong Bài giảng Chương 4 HCMUS!).`,
          String.raw`b2: Khi khung ra khỏi vùng $\vec{B}\otimes$, từ thông xuyên vào trong giảm $\implies$ định luật Lenz sinh $\vec{B}_c$ cùng chiều $\otimes$ để bù đắp $\implies$ nắm tay phải cho chiều dòng điện **cùng chiều kim đồng hồ**.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Câu (a) — Hệ số tự cảm và suất điện động tự cảm solenoid`,
            formula: String.raw`\begin{aligned}
L &= \mu_0 \frac{N^2 S}{l} = (4\pi \times 10^{-7}) \frac{300^2 \times 4 \times 10^{-4}}{0.25} \approx 1.810 \times 10^{-4}\ \text{H} = 0.181\ \text{mH} \\
|\varepsilon_{tc}| &= L\left|\frac{dI}{dt}\right| = (1.8096 \times 10^{-4})(5) \approx 9.048 \times 10^{-4}\ \text{V} = 0.905\ \text{mV} \\
I &= I_{\max} = \text{const} \implies \frac{dI}{dt} = 0 \implies \varepsilon_{tc} = -L\frac{dI}{dt} = 0
\end{aligned}`,
          },
          {
            type: 'bullets',
            title: 'Câu (b) — Giải thích theo định luật Faraday & Lenz',
            items: [
              String.raw`**b1) Hình b1:** Khi toàn bộ khung nằm gọn trong vùng từ trường đều $\vec{B}$, cảm ứng từ $B$, diện tích khung $S$ và góc hợp với pháp tuyến đều không đổi $\implies \Phi_m = B S = \text{const}$. Do $\frac{d\Phi_m}{dt} = 0$ nên trong khung **không xuất hiện suất điện động cảm ứng** ($\varepsilon_c = 0$).`,
              String.raw`**b2) Hình b2:** Khi khung đi ra khỏi vùng từ trường đều $\vec{B}\otimes$, phần diện tích nằm trong từ trường giảm dần $\implies$ từ thông $\Phi_m$ hướng $\otimes$ giảm. Theo định luật Lenz, dòng cảm ứng sinh ra từ trường $\vec{B}_c$ hướng vào trong ($\otimes$) để chống lại sự giảm từ thông $\implies$ theo quy tắc nắm tay phải, dòng cảm ứng chạy **theo chiều kim đồng hồ**.`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
            alt: 'Sơ đồ định luật Lenz khi từ thông hướng vào trong giảm dần',
            title: String.raw`Minh họa Câu (b2) — Định luật Lenz khi từ thông $\otimes$ giảm`,
            caption: String.raw`Đối chiếu bảng (b): khi từ thông hướng vào trong ($\otimes$) giảm, $\vec{B}_c$ cùng chiều $\otimes$ nên dòng cảm ứng chạy cùng chiều kim đồng hồ.`,
          },
        ],
        pitfalls: [
          String.raw`Tưởng khung chuyển động trong từ trường đều là luôn có dòng cảm ứng (quên kiểm tra $\Delta\Phi_m = 0$ ở Hình b1!).`,
        ],
        relatedTopicId: 'PHY00002-c4-t2',
        sourceTag: 'Đề thật HK1 2024–2025 (Trang 21)',
      },
      {
        id: 'phy00002-2425hk1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Giao thoa Young đồng thời hai bức xạ',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong thí nghiệm Young về giao thoa ánh sáng, một nguồn sáng phát ra đồng thời hai ánh sáng đơn sắc có bước sóng $\lambda = 400\ \text{nm}$ và $\lambda' = 560\ \text{nm}$ vào hai khe hẹp cách nhau $0.2\ \text{mm}$. Nền giao thoa được quan sát trên màn, khoảng cách từ màn tới hai khe hẹp là $D = 1.5\ \text{m}$.
a) Tính khoảng cách giữa hai vân sáng bậc ba của hai ánh sáng đơn sắc $\lambda$ và $\lambda'$ nằm cùng phía so với vân trung tâm.
b) Xác định vị trí gần vân trung tâm nhất mà tại đó vân sáng của hai ánh sáng đơn sắc $\lambda$ và $\lambda'$ trùng nhau.`,
        promptFigure: {
          src: '/figures/phy00002/c5-double-wavelength-overlap.svg',
          alt: 'Sơ đồ chồng chập hai hệ vân giao thoa khe Young ứng với hai bước sóng đồng thời',
          title: String.raw`Giao thoa Young đồng thời hai bức xạ $\lambda$ và $\lambda'$`,
          caption: String.raw`Hai hệ vân giao thoa ứng với hai bước sóng $\lambda$ và $\lambda'$ chồng lên nhau trên màn quan sát và trùng nhau tuần hoàn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $i = 3.0\ \text{mm}$, $i' = 4.2\ \text{mm}$ và $\Delta y_3 = 3(i' - i) = 3.6\ \text{mm}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Lập tỷ số $k/k' = \lambda'/\lambda = 560/400 = 7/5 \implies k = 7,\; k' = 5 \implies y_{\min} = 21.0\ \text{mm}$ ($2.1\ \text{cm}$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Rút gọn phân số tối giản $\frac{k}{k'} = \frac{\lambda'}{\lambda} = \frac{560}{400} = \frac{7}{5}$ để tìm vị trí vân sáng trùng nhau đầu tiên ngoài vân trung tâm.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Khoảng cách hai vân sáng bậc $3$ và vị trí trùng đầu tiên`,
            formula: String.raw`\begin{aligned}
i &= \frac{\lambda D}{a} = \frac{400 \times 10^{-9} \times 1.5}{0.2 \times 10^{-3}} = 3.0\ \text{mm}, \qquad i' = \frac{\lambda' D}{a} = \frac{560 \times 10^{-9} \times 1.5}{0.2 \times 10^{-3}} = 4.2\ \text{mm} \\
\text{(a)}\quad \Delta y_3 &= 3(i' - i) = 3(4.2 - 3.0) = 3.6\ \text{mm} \\
\text{(b)}\quad k i &= k' i' \implies \frac{k}{k'} = \frac{560}{400} = \frac{7}{5} \implies k = 7,\; k' = 5 \\
y_{\min} &= 7 i = 5 i' = 21.0\ \text{mm} = 2.1\ \text{cm}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Không rút gọn phân số $560/400$ về tối giản $7/5$ nên tìm ra vị trí trùng bậc cao hơn.`,
        ],
        relatedTopicId: 'PHY00002-c5-t2',
        sourceTag: 'Đề thật HK1 2024–2025 (Trang 22)',
      },
      {
        id: 'phy00002-2425hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Khe hẹp & Cách tử nhiễu xạ',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`a) Chiếu ánh sáng có bước sóng $642\ \text{nm}$ tới một khe hẹp có bề rộng $0.2\ \text{mm}$. Màn quan sát đặt cách khe hẹp $1\ \text{m}$. Hãy xác định bề rộng của vân sáng trung tâm.
b) Chiếu chùm ánh sáng đơn sắc từ đèn laser He–Ne (bước sóng $632.8\ \text{nm}$) thẳng góc với bề mặt một cách tử nhiễu xạ có $6000$ khe/cm. Xác định số vạch cực đại chính tối đa quan sát được trên màn.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp',
          title: String.raw`Câu (a) — Nhiễu xạ Fraunhofer qua một khe hẹp`,
          caption: String.raw`Sơ đồ chùm sáng đơn sắc qua khe hẹp bề rộng $a$ và bề rộng vân sáng trung tâm trên màn cách khe đoạn $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\Delta y_0 = \frac{2\lambda D}{a} = 6.42\ \text{mm}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $d = \frac{1\ \text{cm}}{6000} \approx 1.667\ \mu\text{m}$, $k_{\max} = \lfloor d/\lambda \rfloor = 2 \implies N = 2(2) + 1 = 5$ vạch cực đại chính`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (b): Chu kỳ cách tử $d = \frac{10^{-2}\ \text{m}}{6000} = 1.6667 \times 10^{-6}\ \text{m}$. Điều kiện cực đại chính $d\sin\theta = k\lambda$ với $|\sin\theta| < 1 \implies |k| < d/\lambda \approx 2.634 \implies k \in \{0, \pm 1, \pm 2\}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Bề rộng vân sáng trung tâm khe đơn và số cực đại chính cách tử`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad \Delta y_0 &= \frac{2\lambda D}{a} = \frac{2 \times 642 \times 10^{-9} \times 1}{0.2 \times 10^{-3}} = 6.42 \times 10^{-3}\ \text{m} = 6.42\ \text{mm} \\
\text{(b)}\quad d &= \frac{10^{-2}}{6000} \approx 1.6667 \times 10^{-6}\ \text{m} \\
|k| &< \frac{d}{\lambda} = \frac{1.6667 \times 10^{-6}}{632.8 \times 10^{-9}} \approx 2.634 \implies k \in \{0, \pm 1, \pm 2\} \implies N = 2 \times 2 + 1 = 5
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-diffraction-grating.svg',
            alt: 'Sơ đồ cách tử nhiễu xạ chu kỳ d và hệ cực đại chính đối xứng',
            title: String.raw`Minh họa Câu (b) — Cách tử nhiễu xạ chu kỳ $d$ và các cực đại chính`,
            caption: String.raw`Với $d \sin\theta = k\lambda$ và $|\sin\theta| < 1$, ta thu được các cực đại chính đối xứng $k = 0, \pm 1, \pm 2$ ($5$ vạch).`,
          },
        ],
        pitfalls: [
          String.raw`Đổi sai mật độ $6000$ khe/cm (quên $1\ \text{cm} = 10^{-2}\ \text{m}$).`,
          String.raw`Quên tính cực đại trung tâm $k = 0$ hoặc quên hai phía đối xứng $\pm k$ của cách tử.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thật HK1 2024–2025 (Trang 22)',
      },
    ],
  },
];
