import type { Chapter } from '../../types/exam';

export const phy00002PracticeChapters: Chapter[] = [
  {
    id: 'PHY00002-review',
    number: 0,
    title: 'Ôn tập & Chắt lọc Bài tập Luyện thi Cuối kỳ (Ch.3–6 · CK 50%)',
    topics: [
      // =====================================================================
      // TOPIC 1 — Chắt lọc Bài tập trọng tâm Chương 3: Từ trường tĩnh
      // =====================================================================
      {
        id: 'PHY00002-review-t1',
        title:
          'Chắt lọc Bài tập trọng tâm Chương 3 — Từ trường tĩnh trong chân không',
        summary:
          'Lọc sạch 7 bài tập gốc độ phủ cao nhất từ Chương 3 (BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2, tr. 18–19) khớp sát cấu trúc Câu 1 Đề thi Cuối kỳ HCMUS (2.5–4.0 điểm): dây uốn tổ hợp thẳng–cung tròn, hai dây thẳng song song vuông góc tại M, lực Ampère, tích phân từ thông khung đồng phẳng, và hạt mang điện trong từ trường đều.',
        keywords: [
          'chắt lọc bài tập chương 3',
          'từ trường tĩnh',
          'Biot-Savart',
          'dây uốn cung tròn',
          'hai dây song song',
          'lực Ampère',
          'từ thông',
          'lực Lorentz',
          'bán kính quỹ đạo',
          'hạt alpha',
          'ôn thi cuối kỳ PHY00002',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Bộ lọc Phạm vi Cuối kỳ (CK 50%) & Danh mục bài chắt lọc Chương 3',
            content: String.raw`Theo phạm vi thi **Cuối kỳ (` + '`CK - 50%`' + String.raw`)**, đề thi **chỉ kiểm tra 4 chương: Chương 3, 4, 5 và 6**. Toàn bộ **Chương 1** (*Tĩnh điện trường*, Bài 1–31, tr. 2–5), **Chương 2** (*Vật dẫn cân bằng điện & Tụ điện*, Bài 1–24, tr. 6–8) và loạt **Đề thi Giữa kỳ** (tr. 9–17) trong sách *BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2 (2025)* thuộc phần Giữa kỳ nên đã được **loại bỏ hoàn toàn** khỏi bộ luyện tập cuối kỳ này.

Từ 24 bài tập Chương 3 (tr. 18–19), đối chiếu trực tiếp với đề thi CK HCMUS (2017–2026) và phần *Bài tập ôn* của Slide Chương 3, 7 bài xương sống phủ trọn mọi mô-típ ra đề đã được chắt lọc gồm: **Bài 3.2, Bài 3.6, Bài 3.23, Bài 3.9, Bài 3.13, Bài 3.21 và Bài 3.20**.`,
          },
          {
            type: 'table',
            title: 'Hệ thống công thức cốt lõi giải nhanh Chương 3 (chuẩn ký hiệu bài giảng HCMUS)',
            headers: ['Dạng bài trọng tâm CK', 'Công thức tính độ lớn', 'Quy tắc chiều & Điều kiện dùng'],
            rows: [
              [
                'Đoạn dây thẳng hữu hạn & dài vô hạn',
                String.raw`$B = \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$; vô hạn: $B = \frac{\mu_0 I}{2\pi d}$`,
                String.raw`Bàn tay phải (ngón cái theo $I$, 4 ngón khum chỉ $\vec{B}$); tia thẳng đi qua điểm xét cho $B = 0$; nửa đường thẳng vuông góc tại đầu mút cho $B = \frac{\mu_0 I}{4\pi d}$`,
              ],
              [
                'Vòng tròn tâm O & cung tròn góc ở tâm',
                String.raw`$B_O = \frac{\mu_0 I}{2R}$; cung góc $\alpha^\circ$: $B = \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}$`,
                String.raw`Nửa vòng tròn: $\frac{\mu_0 I}{4R}$; cung $90^\circ$: $\frac{\mu_0 I}{8R}$; trên trục cách tâm $x$: $B = \frac{\mu_0 I}{2R}\left(1 + \frac{x^2}{R^2}\right)^{-3/2}$`,
              ],
              [
                'Ống dây Solenoid dài & Định lý Ampère',
                String.raw`$B = \mu_0 \frac{N}{l}I = \mu_0 n I$; $\oint_{(C)} \vec{B}\cdot d\vec{s} = \mu_0 \sum I_i$`,
                String.raw`Dùng cho ống dây rất dài ($l \gg R$) hoặc tính lưu số $\vec{B}$ qua đường cong kín $(C)$`,
              ],
              [
                'Lực Ampère & tương tác 2 dây song song',
                String.raw`$F = I l B \sin\theta$; hai dây song song: $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}$`,
                String.raw`Quy tắc bàn tay trái; hai dòng điện **cùng chiều thì hút nhau**, **ngược chiều thì đẩy nhau**`,
              ],
              [
                'Từ thông đều & không đều qua khung phẳng',
                String.raw`Đều: $\Phi_m = N B S \cos\alpha$; dây thẳng dài: $\Phi_m = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d + a}{d}\right)$`,
                String.raw`$\alpha = (\vec{n}, \vec{B})$ (chú ý nếu đề cho góc hợp với mặt phẳng khung $\beta$ thì $\alpha = 90^\circ - \beta$)`,
              ],
              [
                'Lực Lorentz & quỹ đạo tròn hạt mang điện',
                String.raw`$F_L = |q| v B \sin\theta$; $R = \frac{m v}{|q| B} = \frac{\sqrt{2 m K}}{|q| B}$; $T = \frac{2\pi m}{|q| B}$`,
                String.raw`$\vec{v} \perp \vec{B} \implies$ quỹ đạo tròn; đổi động năng $1\ \text{eV} = 1.6\times 10^{-19}\ \text{J}$, $1\ \text{MeV} = 1.6\times 10^{-13}\ \text{J}$`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-bent-wire-arc.svg',
            alt: 'Dây dẫn uốn kết hợp tia thẳng và cung tròn tâm O minh họa dạng bài tập chồng chất từ trường trọng tâm Chương 3',
            title: String.raw`Sơ đồ trọng tâm 1 (Ch.3) — Chồng chất từ trường dây uốn tia thẳng & cung tròn`,
            caption: String.raw`Mô-típ mở màn phổ biến nhất trong Câu 1 đề thi cuối kỳ: tách mạch thành từng tia thẳng và cung tròn, gạch bỏ các tia đi qua tâm $O$, rồi tổng hợp vectơ theo chiều $\odot / \otimes$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-lorentz-motion.svg',
            alt: 'Quỹ đạo tròn và xoắn ốc của hạt mang điện trong từ trường đều dưới tác dụng lực Lorentz',
            title: String.raw`Sơ đồ trọng tâm 2 (Ch.3) — Lực Lorentz & Quỹ đạo hạt mang điện trong từ trường đều`,
            caption: String.raw`Chuyển động tròn đều với bán kính $R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B}$ khi $\vec{v} \perp \vec{B}$ và quỹ đạo xoắn ốc khi $\vec{v}$ hợp góc nhọn với $\vec{B}$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy trình 3 bước bất bại cho mọi bài dây uốn tổ hợp',
              content: String.raw`Hầu như mọi đề CK HCMUS đều mở màn bằng một sợi dây dài bị uốn ghép từ các đoạn thẳng và cung tròn. Đừng hoảng: (1) **Tách hình** thành từng mảnh sơ cấp (tia thẳng, đoạn thẳng hữu hạn, cung tròn); (2) **Gạch bỏ ngay các đoạn thẳng có đường kéo dài đi qua điểm cần tính** vì $\sin\theta = 0 \implies \vec{B} = \vec{0}$; (3) **Chấm ký hiệu $\odot$ (hướng ra) hoặc $\otimes$ (hướng vào)** cho từng mảnh còn lại bằng bàn tay phải rồi cộng/trừ đại số (nếu cùng phương) hoặc dùng Pytago (nếu vuông góc).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Kiểm chứng nhanh hệ số góc và tích phân từ thông khung chữ nhật',
              formula: String.raw`\begin{aligned}
B_{\text{wire}} &= \frac{\mu_0 I}{4\pi d}\int_{-\alpha_1}^{\alpha_2} \cos\alpha\, d\alpha = \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2) \\
\Phi_m &= \int_{r_{\min}}^{r_{\max}} \frac{\mu_0 I}{2\pi x}\, b\, dx = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{r_{\max}}{r_{\min}}\right)
\end{aligned}`,
              condition: String.raw`Với $\mu_0 = 4\pi\times 10^{-7}\ \text{T}\cdot\text{m/A}$ (hay $\text{H/m}$), luôn rút gọn $\frac{\mu_0}{4\pi} = 10^{-7}$ và $\frac{\mu_0}{2\pi} = 2\times 10^{-7}$ trước khi bấm máy để tránh sai sót nhân/chia $\pi$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho dây uốn nhiều mảnh (tia thẳng + cung tròn $90^\circ, 120^\circ, 180^\circ$ hoặc khung đa giác đều) và hỏi $\vec{B}$ tại tâm $O$`,
              method: String.raw`Áp dụng nguyên lý chồng chất $\vec{B}_O = \sum \vec{B}_i$; triệt tiêu mọi tia có giá đi qua $O$, gắn dấu $\odot / \otimes$ rồi cộng đại số.`,
              note: String.raw`Nếu vòng tròn khép kín đối xứng có dòng rẽ đều làm 2 nhánh (như H.7.13, Bài 3.24), từ trường hai nhánh triệt tiêu nhau hoàn toàn tại tâm!`,
            },
            {
              signal: String.raw`Đề cho 2 dây song song cách $d$ và điểm $M$ cách 2 dây $r_1, r_2$ thỏa $r_1^2 + r_2^2 = d^2$ (bộ số Pytago 6–8–10)`,
              method: String.raw`Nhận ra $\triangle I_1 M I_2$ vuông tại $M \implies \vec{B}_1 \perp \vec{B}_2 \implies B_M = \sqrt{B_1^2 + B_2^2}$ (nhanh hơn nhiều so với định lý hàm cos!).`,
            },
            {
              signal: String.raw`Đề cho hạt $e^-$, proton hoặc hạt $\alpha$ có động năng $K$ (đơn vị $\text{eV}$ hoặc $\text{MeV}$) hay gia tốc qua hiệu điện thế $U$ rồi bay vuông góc $\vec{B}$`,
              method: String.raw`Dùng thẳng $R = \frac{\sqrt{2 m K}}{|q| B}$ (với $K = |q|U$ nếu gia tốc qua $U$) và $F_L = |q|vB = |q|B\sqrt{\frac{2K}{m}}$; nhớ với hạt $\alpha$ thì $q_\alpha = +2e = 3.2\times 10^{-19}\ \text{C}$.`,
              note: String.raw`Bẫy siêu kinh điển: quên hệ số $2$ ở điện tích hạt $\alpha$ ($q = 2e$) hoặc quên đổi $\text{eV} \to \text{J}$.`,
            },
            {
              signal: String.raw`Đề cho khung dây phẳng nằm đồng phẳng gần 1 hoặc 2 dòng thẳng vô hạn và yêu cầu tính từ thông $\Phi_m$`,
              method: String.raw`Chia dải vi phân $dS = b\,dx$ song song dây, tích phân $\Phi_i = \frac{\mu_0 I_i b}{2\pi}\ln\frac{r_{\max}}{r_{\min}}$; nếu có 2 dây thì xét $\vec{B}_1, \vec{B}_2$ cùng chiều (cộng $\Phi$) hay ngược chiều (trừ $\Phi$) trong vùng đặt khung.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-review-ex1',
            title: 'Bài 3.2 (tr. 18) — Cảm ứng từ tại tâm khung dây hình vuông cạnh a',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 2 — trùng Bài tập ôn 1 Slide Ch.3]**
Một dây dẫn mảnh, được uốn thành hình vuông cạnh $a$, đặt trong chân không. Cho dòng điện có cường độ $I$ chạy qua dây dẫn đó. Tính độ lớn của cảm ứng từ tại tâm hình vuông.`,
            problemFigure: {
              src: '/figures/phy00002/c3-square-loop-center.svg',
              alt: 'Sơ đồ khung dây hình vuông cạnh a với tâm O cách mỗi cạnh đoạn a/2 và góc nhìn mỗi cạnh',
              title: String.raw`Sơ đồ khung dây hình vuông cạnh $a$ (Bài 3.2)`,
              caption: String.raw`Xem bảng trái: khung dây vuông gồm $4$ đoạn thẳng đối xứng cách tâm $O$ một khoảng $d = a/2$ và nhìn hai đầu mỗi cạnh dưới góc $45^\circ$.`,
            },
            thinkingSteps: [
              String.raw`Khung vuông gồm $4$ đoạn dây thẳng giống hệt nhau có chiều dài $a$. Theo quy tắc bàn tay phải, khi dòng $I$ chạy một vòng kín quanh hình vuông, vectơ cảm ứng từ do cả $4$ cạnh gây ra tại tâm $O$ đều có cùng phương (vuông góc mặt phẳng khung) và **cùng chiều**.`,
              String.raw`Khoảng cách từ tâm $O$ đến mỗi cạnh là $d = \frac{a}{2}$. Nối $O$ tới hai đầu mút của một cạnh tạo tam giác vuông cân nên hai góc nhìn từ đường vuông góc đều là $\alpha_1 = \alpha_2 = 45^\circ$. Áp dụng công thức đoạn dây thẳng hữu hạn rồi nhân $4$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Cảm ứng từ do một cạnh gây ra tại tâm O',
                formula: String.raw`\begin{aligned}
d &= \frac{a}{2}, \qquad \alpha_1 = \alpha_2 = 45^\circ \\
B_1 &= \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2) = \frac{\mu_0 I}{4\pi (a/2)}\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\right) = \frac{\sqrt{2}\,\mu_0 I}{2\pi a}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Cảm ứng từ tổng hợp tại tâm O của cả 4 cạnh',
                formula: String.raw`\begin{aligned}
\vec{B}_O &= \vec{B}_1 + \vec{B}_2 + \vec{B}_3 + \vec{B}_4 \qquad (\vec{B}_1 \uparrow\uparrow \vec{B}_2 \uparrow\uparrow \vec{B}_3 \uparrow\uparrow \vec{B}_4) \\
B_O &= 4 B_1 = 4 \cdot \frac{\sqrt{2}\,\mu_0 I}{2\pi a} = \frac{2\sqrt{2}\,\mu_0 I}{\pi a}
\end{aligned}`,
                condition: String.raw`Kiểm tra hệ số số học: $\frac{2\sqrt{2}}{\pi} \approx 0.9003$ (nhỏ hơn một chút so với vòng tròn nội tiếp bán kính $R = a/2$ có $B = \frac{\mu_0 I}{a}$ vì 4 góc hình vuông nằm xa tâm hơn đường tròn nội tiếp). Nếu thế số như Bài tập ôn 1 Slide Ch.3 ($a = 10\ \text{cm}, I = 10\ \text{A}$): $B_O = \frac{2\sqrt{2}\times 4\pi\times 10^{-7}\times 10}{\pi\times 0.1} = 8\sqrt{2}\times 10^{-5} \approx 1.13\times 10^{-4}\ \text{T}$.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm khoảng cách từ tâm đến cạnh là $d = a$ thay vì $d = a/2$ (làm kết quả giảm đi một nửa!).`,
              String.raw`Nhầm góc $\alpha_1, \alpha_2$ là $90^\circ$ (góc nhìn cả cạnh) thay vì góc hợp với đường vuông góc hạ từ $O$ là $45^\circ$.`,
            ],
          },
          {
            id: 'phy00002-review-ex2',
            title: 'Bài 3.6 (tr. 18, Hình 6.6) — Dây thẳng dài tiếp tuyến vòng tròn bán kính 2 cm',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 6 · Hình 6.6]**
Cho dòng điện $I = 10\ \text{A}$ chạy qua dây dẫn thẳng dài và qua vòng dây tròn tiếp tuyến phía trên dây thẳng như Hình 6.6 (dòng $I$ đi từ trái sang phải theo dây thẳng, vòng theo chiều kim đồng hồ qua vòng tròn tâm $O$ bán kính $R = 2\ \text{cm}$ rồi tiếp tục đi sang phải; khe hở tại tiếp điểm rất nhỏ). Biết hệ thống đặt trong không khí. Tính cảm ứng từ tại tâm $O$ của vòng tròn.`,
            problemFigure: {
              src: '/figures/phy00002/c3-wire-tangent-circle.svg',
              alt: 'Dây dẫn thẳng dài tiếp tuyến với vòng dây tròn tâm O bán kính R mang dòng điện I',
              title: String.raw`Cấu hình dây thẳng dài tiếp tuyến vòng tròn bán kính $R$ (Bài 3.6)`,
              caption: String.raw`Dây thẳng dài đặt tiếp tuyến với vòng tròn tâm $O$ nên khoảng cách từ tâm $O$ đến dây thẳng đúng bằng bán kính $R$; đối chiếu chiều dòng từng phần để cộng hoặc trừ $\vec{B}_1, \vec{B}_2$.`,
            },
            thinkingSteps: [
              String.raw`Tách mạch thành hai thành phần chồng chất: (1) một dây thẳng dài vô hạn mang dòng $I = 10\ \text{A}$ chạy từ trái sang phải cách tâm $O$ một đoạn $d = R = 0.02\ \text{m}$; (2) một vòng dây tròn kín bán kính $R = 0.02\ \text{m}$ mang dòng $I = 10\ \text{A}$ chạy **cùng chiều kim đồng hồ**.`,
              String.raw`Xác định chiều bằng quy tắc bàn tay phải: với dây thẳng nằm dưới tâm $O$ có dòng sang phải, tại điểm $O$ phía trên dây thì $\vec{B}_1$ hướng **từ trong ra ngoài** ($\odot$). Với vòng tròn có dòng chạy cùng chiều kim đồng hồ, tại tâm $O$ thì $\vec{B}_2$ hướng **từ ngoài vào trong** ($\otimes$). Do đó $\vec{B}_1 \uparrow\downarrow \vec{B}_2 \implies B_O = |B_2 - B_1|$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Độ lớn cảm ứng từ từng thành phần tại tâm O',
                formula: String.raw`\begin{aligned}
R &= 2\ \text{cm} = 0.02\ \text{m}, \qquad I = 10\ \text{A} \\
B_1 &= \frac{\mu_0 I}{2\pi R} = \frac{4\pi\times 10^{-7}\times 10}{2\pi\times 0.02} = 1.00\times 10^{-4}\ \text{T} \qquad (\odot) \\
B_2 &= \frac{\mu_0 I}{2 R} = \frac{4\pi\times 10^{-7}\times 10}{2\times 0.02} = \pi\times 10^{-4} \approx 3.1416\times 10^{-4}\ \text{T} \qquad (\otimes)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Cảm ứng từ tổng hợp tại tâm O',
                formula: String.raw`\begin{aligned}
\vec{B}_O &= \vec{B}_1 + \vec{B}_2, \qquad \vec{B}_1 \uparrow\downarrow \vec{B}_2, \qquad B_2 > B_1 \\
B_O &= B_2 - B_1 = \frac{\mu_0 I}{2R}\left(1 - \frac{1}{\pi}\right) = (\pi - 1)\times 10^{-4} \approx 2.14\times 10^{-4}\ \text{T}
\end{aligned}`,
                condition: String.raw`Vectơ $\vec{B}_O$ vuông góc mặt phẳng hình vẽ, hướng **từ ngoài vào trong** ($\otimes$, theo chiều của $\vec{B}_2$ lớn hơn) và có độ lớn $B_O \approx 2.14\times 10^{-4}\ \text{T}$ (tức $0.214\ \text{mT}$).`,
              },
            ],
            pitfalls: [
              String.raw`Cộng nhầm $B_1 + B_2 = 4.14\times 10^{-4}\ \text{T}$ do không kiểm tra chiều mũi tên trên Hình 6.6 (dây thẳng hướng sang phải cho $\odot$ ở phía trên, còn vòng tròn mũi tên trên đỉnh chỉ sang phải là cùng chiều kim đồng hồ cho $\otimes$!).`,
              String.raw`Quên đổi $R = 2\ \text{cm} = 0.02\ \text{m}$ sang mét.`,
            ],
          },
          {
            id: 'phy00002-review-ex3',
            title: 'Bài 3.23 (tr. 19, H.7.12) — Dây dài vô hạn uốn nửa đường tròn và hai tia thẳng',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 23 · Hình H.7.12]**
Một dòng điện thẳng, dài vô hạn có cường độ $I$ được uốn cong như trên hình H.7.12, với $AB$ là nửa đường tròn tâm $O$, bán kính $R$ (tia thứ nhất đi ngang từ phải sang trái tiếp tuyến với nửa đường tròn tại đỉnh trên $A$; nửa đường tròn $AB$ vòng sang bên trái ngược chiều kim đồng hồ từ $A$ xuống đáy $B$; tia thứ ba rời $B$ đi thẳng xuống dưới dọc theo bán kính $OB$ kéo dài). Tính cảm ứng từ $\vec{B}$ do dây tạo ra ở tâm $O$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-bent-wire-arc.svg',
              alt: 'Sơ đồ nguyên lý dây dẫn dài uốn kết hợp tia thẳng tiếp tuyến, nửa đường tròn tâm O bán kính R và tia thẳng xuyên tâm',
              title: String.raw`Mô hình dây dài uốn nửa đường tròn và hai tia thẳng (Bài 3.23)`,
              caption: String.raw`Phân tách mạch uốn thành tia thẳng tiếp tuyến tại đầu mút, nửa vòng tròn bán kính $R$ và tia thẳng xuyên tâm đi qua $O$ để chồng chất từ trường tại tâm $O$.`,
            },
            thinkingSteps: [
              String.raw`Tách dòng điện thành 3 phần nối tiếp: (1) nửa đường thẳng đi ngang sang trái kết thúc tại $A$ (tiếp tuyến đỉnh trên, khoảng cách $OA = R$ vuông góc tia); (2) nửa vòng tròn $AB$ bán kính $R$ chạy **ngược chiều kim đồng hồ**; (3) nửa đường thẳng xuất phát từ $B$ hướng thẳng xuống dọc theo đường kéo dài của $OB$.`,
              String.raw`Tia (3) có phương đi thẳng qua tâm $O$ nên $\vec{B}_3 = \vec{0}$. Áp dụng quy tắc bàn tay phải cho tia (1) (dòng sang trái, điểm $O$ ở bên dưới) và nửa vòng tròn (2) (ngược chiều kim đồng hồ): cả $\vec{B}_1$ và $\vec{B}_2$ đều hướng **từ trong ra ngoài** ($\odot$), do đó cộng độ lớn.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Xác định cảm ứng từ từng đoạn tại tâm O',
                formula: String.raw`\begin{aligned}
B_1 &= \frac{1}{2}\cdot\frac{\mu_0 I}{2\pi R} = \frac{\mu_0 I}{4\pi R} \qquad (\odot) \\
B_2 &= \frac{1}{2}\cdot\frac{\mu_0 I}{2 R} = \frac{\mu_0 I}{4 R} \qquad (\odot) \\
B_3 &= 0
\end{aligned}`,
                condition: String.raw`Thành phần (1) là nửa dây thẳng tiếp tuyến tại $A$, thành phần (2) là nửa vòng tròn $AB$, còn thành phần (3) là tia thẳng rời $B$ có giá đi qua tâm $O$ nên $B_3 = 0$.`,
              },
              {
                type: 'formula',
                title: '2. Tổng hợp vectơ cảm ứng từ tại tâm O',
                formula: String.raw`\begin{aligned}
\vec{B}_O &= \vec{B}_1 + \vec{B}_2 + \vec{B}_3 \qquad (\vec{B}_1 \uparrow\uparrow \vec{B}_2) \\
B_O &= B_1 + B_2 = \frac{\mu_0 I}{4\pi R} + \frac{\mu_0 I}{4R} = \frac{\mu_0 I}{4R}\left(1 + \frac{1}{\pi}\right)
\end{aligned}`,
                condition: String.raw`Vectơ $\vec{B}_O$ vuông góc mặt phẳng hình vẽ, hướng **từ trong ra ngoài** ($\odot$), có độ lớn $B_O = \frac{\mu_0 I}{4R}\left(1 + \frac{1}{\pi}\right) \approx 1.318\cdot\frac{\mu_0 I}{4R}$.`,
              },
            ],
            pitfalls: [
              String.raw`Dùng nhầm công thức cả dây dài vô hạn $\frac{\mu_0 I}{2\pi R}$ thay vì **nửa dây thẳng** $\frac{\mu_0 I}{4\pi R}$ cho tia phía trên kết thúc tại $A$!`,
              String.raw`Không nhận ra tia phía dưới đi dọc theo bán kính $OB$ có đường kéo dài đi qua $O$ nên tính thừa thêm một số hạng $\frac{\mu_0 I}{4\pi R}$.`,
            ],
          },
          {
            id: 'phy00002-review-ex4',
            title: 'Bài 3.9 (tr. 18) — Hai dây thẳng dài song song tại điểm tạo tam giác vuông',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 9]**
Hai dây dẫn thẳng dài vô hạn đặt cách nhau một khoảng $d = 10\ \text{cm}$ trong không khí, có dòng điện $I_1 = I_2 = 10\ \text{A}$ cùng chiều chạy qua. Tính cảm ứng từ tại điểm $M$ cách hai dây $8\ \text{cm}$ và $6\ \text{cm}$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-square-loop-center.svg',
              alt: 'Sơ đồ mặt cắt ngang hai dây dẫn thẳng dài song song và tổng hợp hai vectơ cảm ứng từ B1 và B2 tại điểm M',
              title: String.raw`Tổng hợp vectơ cảm ứng từ từ hai dây thẳng dài song song (Bài 3.9)`,
              caption: String.raw`Xem bảng phải minh họa mặt cắt ngang tổng hợp $\vec{B}_1 + \vec{B}_2$: hình tham khảo vẽ hai dòng ngược chiều, còn Bài 3.9 là hai dòng **cùng chiều** ($I_1 = I_2 = 10\ \text{A}$); vì $\triangle O_1 M O_2$ vuông tại $M$ nên $\vec{B}_1 \perp \vec{B}_2$ vẫn giữ nguyên.`,
            },
            thinkingSteps: [
              String.raw`Kiểm tra ngay hình học tam giác $O_1 M O_2$ trong mặt phẳng cắt ngang vuông góc hai dây: $r_1 = 8\ \text{cm}$, $r_2 = 6\ \text{cm}$, $d = 10\ \text{cm}$. Ta thấy $r_1^2 + r_2^2 = 8^2 + 6^2 = 100 = 10^2 = d^2 \implies \triangle O_1 M O_2$ vuông tại $M$!`,
              String.raw`Vì $\vec{B}_1 \perp O_1 M$ và $\vec{B}_2 \perp O_2 M$ trong cùng mặt phẳng cắt ngang, mà $O_1 M \perp O_2 M$, nên chắc chắn $\vec{B}_1 \perp \vec{B}_2$. Ta chỉ cần tính $B_1, B_2$ rồi dùng Pytago $B_M = \sqrt{B_1^2 + B_2^2}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính độ lớn cảm ứng từ do từng dòng điện gây ra tại M',
                formula: String.raw`\begin{aligned}
r_1 &= 8\ \text{cm} = 0.08\ \text{m}, \qquad r_2 = 6\ \text{cm} = 0.06\ \text{m} \\
B_1 &= \frac{\mu_0 I_1}{2\pi r_1} = \frac{4\pi\times 10^{-7}\times 10}{2\pi\times 0.08} = 2.50\times 10^{-5}\ \text{T} \\
B_2 &= \frac{\mu_0 I_2}{2\pi r_2} = \frac{4\pi\times 10^{-7}\times 10}{2\pi\times 0.06} = \frac{10}{3}\times 10^{-5} \approx 3.333\times 10^{-5}\ \text{T}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tổng hợp vectơ cảm ứng từ tại M (tam giác vuông 6–8–10)',
                formula: String.raw`\begin{aligned}
r_1^2 + r_2^2 &= 8^2 + 6^2 = 10^2 = d^2 \implies O_1 M \perp O_2 M \implies \vec{B}_1 \perp \vec{B}_2 \\
B_M &= \sqrt{B_1^2 + B_2^2} = \sqrt{\left(\frac{5}{2}\right)^2 + \left(\frac{10}{3}\right)^2}\times 10^{-5} = \frac{25}{6}\times 10^{-5} \approx 4.17\times 10^{-5}\ \text{T}
\end{aligned}`,
                condition: String.raw`Kết quả chính xác là $B_M = \frac{25}{6}\times 10^{-5}\ \text{T} \approx 4.17\times 10^{-5}\ \text{T}$ (hay $41.7\,\mu\text{T}$). Chú ý rằng khi $\vec{B}_1 \perp \vec{B}_2$, độ lớn $B_M = \sqrt{B_1^2 + B_2^2}$ đúng cho cả trường hợp hai dòng cùng chiều lẫn ngược chiều (chỉ khác hướng nghiêng của $\vec{B}_M$).`,
              },
            ],
            pitfalls: [
              String.raw`Cộng đại số $B_1 + B_2$ hoặc trừ $|B_1 - B_2|$ mà quên vẽ mặt cắt ngang để kiểm tra $M$ có thẳng hàng với $O_1, O_2$ hay không ($6 + 8 = 14 > 10$, nên $M$ không nằm trên đoạn nối hai dây!).`,
              String.raw`Làm tròn sớm $B_2 \approx 3.3\times 10^{-5}\ \text{T}$ làm kết quả lệch thành $4.14\times 10^{-5}\ \text{T}$ thay vì $4.17\times 10^{-5}\ \text{T}$.`,
            ],
          },
          {
            id: 'phy00002-review-ex5',
            title: 'Bài 3.13 (tr. 18) — Lực tương tác từ giữa hai dây dẫn song song',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 13 — trùng Bài tập ôn 4 Slide Ch.3]**
Hai dây dẫn thẳng song song, cách nhau $20\ \text{cm}$ trong không khí, có dòng điện $I_1 = 2\ \text{A}$ và $I_2 = 5\ \text{A}$ cùng chiều chạy qua. Tính độ lớn của lực tương tác lên mỗi mét chiều dài của chúng.`,
            problemFigure: {
              src: '/figures/phy00002/c3-ampere-force-parallel.svg',
              alt: 'Sơ đồ hai dây dẫn thẳng song song mang dòng điện I1 và I2 cách nhau đoạn d tương tác bằng lực Ampère',
              title: String.raw`Lực tương tác Ampère giữa hai dây dẫn song song (Bài 3.13)`,
              caption: String.raw`Xem bảng (a): hai dây dẫn thẳng dài đặt song song cách nhau khoảng $d$ trong không khí chịu lực tương tác đều trên mỗi đơn vị chiều dài.`,
            },
            thinkingSteps: [
              String.raw`Hai dây thẳng dài song song đặt trong không khí cách nhau $d = 20\ \text{cm} = 0.20\ \text{m}$ tương tác nhau với lực trên một đơn vị chiều dài cho bởi công thức Ampère: $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}$.`,
              String.raw`Vì hai dòng điện $I_1, I_2$ chạy **cùng chiều**, lực tương tác giữa hai dây là **lực hút**.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng công thức lực tương tác trên mỗi mét chiều dài',
                formula: String.raw`\begin{aligned}
d &= 20\ \text{cm} = 0.20\ \text{m}, \qquad l = 1\ \text{m} \\
\frac{F}{l} &= \frac{\mu_0 I_1 I_2}{2\pi d} = \frac{4\pi\times 10^{-7}\times 2\times 5}{2\pi\times 0.20} = \frac{2\times 10^{-7}\times 10}{0.20} = 1.0\times 10^{-5}\ \text{N/m}
\end{aligned}`,
                condition: String.raw`Mỗi mét chiều dài của dây này chịu một **lực hút** từ dây kia có độ lớn đúng bằng $1.0\times 10^{-5}\ \text{N/m}$ (hay $10\,\mu\text{N/m}$).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm chiều tương tác của hai dòng song song với điện tích điểm: hai điện tích cùng dấu thì đẩy nhau, nhưng hai **dòng điện cùng chiều thì hút nhau**!`,
              String.raw`Quên chia mẫu cho $2\pi$ (hoặc nhầm $\frac{\mu_0}{2\pi} = 2\times 10^{-7}$ thành $4\pi\times 10^{-7}$).`,
            ],
          },
          {
            id: 'phy00002-review-ex6',
            title: 'Bài 3.21 (tr. 19) — Từ thông của hai dòng điện song song qua khung vuông đồng phẳng',
            difficulty: 'hard',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 21]**
Hai dòng điện thẳng vô hạn, có cường độ $I_1 = 0.5 I_2 = 10\ \text{A}$, đặt song song cách nhau $30\ \text{cm}$. Một khung dây hình vuông có diện tích $S = 100\ \text{cm}^2$ được đặt vào giữa khoảng không gian của hai dòng điện sao cho tâm của hình vuông trùng với trung điểm của khoảng cách nối 2 dòng điện (hệ 2 dòng điện và khung dây cùng nằm trong mặt phẳng, hai cạnh khung song song hai dòng điện). Hãy tính từ thông của hai dòng điện gửi qua khung dây khi:
(a) $I_1$ và $I_2$ cùng chiều.
(b) $I_1$ và $I_2$ ngược chiều.`,
            problemFigure: {
              src: '/figures/phy00002/c3-flux-uniform-nonuniform.svg',
              alt: 'Sơ đồ tính từ thông không đều bằng phương pháp chia dải vi phân song song dây thẳng dài qua khung chữ nhật đồng phẳng',
              title: String.raw`Phương pháp tích phân từ thông qua khung phẳng gần dòng thẳng dài (Bài 3.21)`,
              caption: String.raw`Xem bảng (b): chia khung vuông thành các dải vi phân song song hai dây dẫn để tích phân từ thông riêng do từng dòng điện gây ra, rồi tổng hợp theo chiều $\vec{B}_1, \vec{B}_2$.`,
            },
            thinkingSteps: [
              String.raw`Đọc kỹ dữ kiện cường độ: $I_1 = 0.5 I_2 = 10\ \text{A} \implies I_1 = 10\ \text{A}$ và $I_2 = 20\ \text{A}$. Khung hình vuông có $S = 100\ \text{cm}^2 \implies$ cạnh $a = 10\ \text{cm} = 0.10\ \text{m}$.`,
              String.raw`Tâm khung trùng trung điểm khoảng cách $d = 30\ \text{cm}$ (tức cách mỗi dây $15\ \text{cm}$). Vì bề rộng khung là $a = 10\ \text{cm}$, mép gần của khung cách mỗi dây $r_1 = 15 - 5 = 10\ \text{cm} = 0.10\ \text{m}$ và mép xa cách mỗi dây $r_2 = 15 + 5 = 20\ \text{cm} = 0.20\ \text{m}$.`,
              String.raw`Từ trường do mỗi dây gây ra trên mặt phẳng khung là **không đều** ($B \propto 1/x$), nên phải tích phân $\Phi_i = \frac{\mu_0 I_i a}{2\pi}\ln\frac{r_2}{r_1}$. Sau đó dùng quy tắc bàn tay phải xét hướng $\vec{B}_1, \vec{B}_2$ trong vùng giữa hai dây: khi $I_1, I_2$ **cùng chiều** thì $\vec{B}_1 \uparrow\downarrow \vec{B}_2$ (trừ từ thông); khi **ngược chiều** thì $\vec{B}_1 \uparrow\uparrow \vec{B}_2$ (cộng từ thông).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính độ lớn từ thông riêng của từng dòng điện gửi qua khung vuông',
                formula: String.raw`\begin{aligned}
I_1 &= 10\ \text{A}, \quad I_2 = 20\ \text{A}, \quad a = \sqrt{S} = 10\ \text{cm} = 0.10\ \text{m} \\
r_1 &= \frac{d}{2} - \frac{a}{2} = 15 - 5 = 10\ \text{cm} = 0.10\ \text{m}, \qquad r_2 = \frac{d}{2} + \frac{a}{2} = 20\ \text{cm} = 0.20\ \text{m} \\
\Phi_1 &= \int_{r_1}^{r_2} \frac{\mu_0 I_1}{2\pi x}\, a\, dx = \frac{\mu_0 I_1 a}{2\pi}\ln\left(\frac{r_2}{r_1}\right) = \frac{4\pi\times 10^{-7}\times 10\times 0.10}{2\pi}\ln\left(\frac{0.20}{0.10}\right) \\
&= 2\times 10^{-7}\ln 2 \approx 1.386\times 10^{-7}\ \text{Wb} \\
\Phi_2 &= \frac{\mu_0 I_2 a}{2\pi}\ln\left(\frac{r_2}{r_1}\right) = 2\Phi_1 = 4\times 10^{-7}\ln 2 \approx 2.773\times 10^{-7}\ \text{Wb}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tổng hợp từ thông trong hai trường hợp (a) và (b)',
                formula: String.raw`\begin{aligned}
\text{(a)}\quad I_1 \uparrow\uparrow I_2 &\implies \vec{B}_1 \uparrow\downarrow \vec{B}_2 \\
|\Phi_a| &= |\Phi_2 - \Phi_1| = 2\times 10^{-7}\ln 2 \approx 1.39\times 10^{-7}\ \text{Wb} \\[4pt]
\text{(b)}\quad I_1 \uparrow\downarrow I_2 &\implies \vec{B}_1 \uparrow\uparrow \vec{B}_2 \\
|\Phi_b| &= \Phi_1 + \Phi_2 = 6\times 10^{-7}\ln 2 \approx 4.16\times 10^{-7}\ \text{Wb}
\end{aligned}`,
                condition: String.raw`Kiểm tra tỷ số: vì $I_2 = 2 I_1$ và hình học đối xứng hoàn toàn, $|\Phi_b| = 3|\Phi_a|$ ($4.159\times 10^{-7} \approx 3\times 1.386\times 10^{-7}\ \text{Wb}$).`,
              },
            ],
            pitfalls: [
              String.raw`Đọc lướt $I_1 = 0.5 I_2 = 10\ \text{A}$ rồi lấy nhầm $I_2 = 5\ \text{A}$ thay vì $I_2 = 20\ \text{A}$!`,
              String.raw`Thay cảm ứng từ tại tâm khung $B_{\text{center}}$ nhân trực tiếp diện tích $S$ thay vì tích phân $\int \frac{dx}{x}$ (từ trường của dây thẳng dài không đều nên không được dùng $\Phi = B S$!).`,
              String.raw`Nhầm dấu cộng/trừ giữa câu (a) và (b): ở **giữa** hai dây song song, hai dòng **cùng chiều** lại tạo ra hai từ trường **ngược chiều nhau**!`,
            ],
          },
          {
            id: 'phy00002-review-ex7',
            title: 'Bài 3.20 (tr. 19) — Bán kính quỹ đạo hạt alpha có động năng 500 eV trong từ trường đều',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 3, Bài 20 — trùng Bài tập ôn 6 Slide Ch.3]**
Hạt $\alpha$ có động năng $500\ \text{eV}$ bay theo hướng vuông góc với đường sức của một từ trường đều có cảm ứng từ $0.01\ \text{T}$. Tính bán kính quỹ đạo của hạt $\alpha$. Biết khối lượng hạt $\alpha$ là $m = 6.6\times 10^{-27}\ \text{kg}$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-lorentz-motion.svg',
              alt: 'Sơ đồ hạt mang điện tích dương chuyển động tròn đều dưới tác dụng lực hướng tâm Lorentz trong từ trường đều',
              title: String.raw`Quỹ đạo tròn của hạt $\alpha$ bay vuông góc vào từ trường đều (Bài 3.20)`,
              caption: String.raw`Xem bảng (a): hạt mang điện tích dương bay vuông góc đường sức từ chuyển động tròn đều dưới tác dụng lực hướng tâm Lorentz với bán kính quỹ đạo $R$.`,
            },
            thinkingSteps: [
              String.raw`Nhận diện hạt $\alpha$ là hạt nhân $\text{He}^{2+}$ mang điện tích dương $q_\alpha = +2e = 2\times 1.6\times 10^{-19} = 3.2\times 10^{-19}\ \text{C}$. Đổi động năng sang đơn vị SI (Joule): $K = 500\ \text{eV} = 500\times 1.6\times 10^{-19} = 8.0\times 10^{-17}\ \text{J}$.`,
              String.raw`Vì $\vec{v} \perp \vec{B}$, lực Lorentz đóng vai trò lực hướng tâm ($|q_\alpha| v B = \frac{m v^2}{R}$) và không sinh công nên hạt chuyển động tròn đều với bán kính $R = \frac{m v}{|q_\alpha| B} = \frac{\sqrt{2 m K}}{|q_\alpha| B}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Quy đổi SI và biểu thức bán kính quỹ đạo',
                formula: String.raw`\begin{aligned}
q_\alpha &= +2e = 3.2\times 10^{-19}\ \text{C}, \qquad m = 6.6\times 10^{-27}\ \text{kg}, \qquad B = 0.01\ \text{T} \\
K &= 500\ \text{eV} = 500\times 1.6\times 10^{-19}\ \text{J} = 8.0\times 10^{-17}\ \text{J} \\
v &= \sqrt{\frac{2K}{m}} = \sqrt{\frac{2\times 8.0\times 10^{-17}}{6.6\times 10^{-27}}} \approx 1.557\times 10^{5}\ \text{m/s}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tính bán kính quỹ đạo tròn của hạt alpha',
                formula: String.raw`\begin{aligned}
R &= \frac{m v}{q_\alpha B} = \frac{\sqrt{2 m K}}{q_\alpha B} = \frac{\sqrt{2\times 6.6\times 10^{-27}\times 8.0\times 10^{-17}}}{3.2\times 10^{-19}\times 0.01} \\
&= \frac{\sqrt{1.056\times 10^{-42}}}{3.2\times 10^{-21}} \approx 0.321\ \text{m} = 32.1\ \text{cm}
\end{aligned}`,
                condition: String.raw`Kiểm tra bổ sung (thường hỏi kèm trong đề CK): lực Lorentz tác dụng lên hạt là $F_L = q_\alpha v B \approx 3.2\times 10^{-19}\times 1.557\times 10^5\times 0.01 \approx 4.98\times 10^{-16}\ \text{N}$, chu kỳ quay $T = \frac{2\pi m}{q_\alpha B} \approx 1.30\times 10^{-5}\ \text{s}$.`,
              },
            ],
            pitfalls: [
              String.raw`Lấy nhầm điện tích hạt $\alpha$ là $e = 1.6\times 10^{-19}\ \text{C}$ thay vì $2e = 3.2\times 10^{-19}\ \text{C}$ (làm $R$ lớn gấp đôi thành $64.2\ \text{cm}$!).`,
              String.raw`Quên đổi đơn vị $500\ \text{eV}$ sang Joule ($1\ \text{eV} = 1.6\times 10^{-19}\ \text{J}$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Luôn tách dây uốn tổ hợp thành từng mảnh sơ cấp và loại bỏ ngay các tia thẳng có đường kéo dài đi qua điểm tính $\vec{B}$.`,
          String.raw`Phân biệt rạch ròi nửa dây thẳng ($\frac{\mu_0 I}{4\pi d}$) với cả dây thẳng vô hạn ($\frac{\mu_0 I}{2\pi d}$), và cung tròn góc $\alpha^\circ$ ($\frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}$).`,
          String.raw`Ghi nhớ bản chất lực Ampère: hai dòng song song **cùng chiều hút nhau**, **ngược chiều đẩy nhau**; nhưng từ trường của chúng ở khoảng giữa lại **ngược chiều nhau** khi hai dòng cùng chiều!`,
          String.raw`Luôn tích phân $\Phi_m = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{r_2}{r_1}\right)$ khi khung đặt gần dây thẳng dài (từ trường không đều).`,
          String.raw`Với hạt mang điện trong từ trường đều: thuộc nằm lòng $q_\alpha = +2e$, $q_p = +e$, $q_e = -e$ và công thức $R = \frac{\sqrt{2mK}}{|q|B}$, $T = \frac{2\pi m}{|q|B}$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-review-fc1',
            question: String.raw`Viết công thức cảm ứng từ tại điểm $M$ do: (1) đoạn dây thẳng hữu hạn, (2) nửa đường thẳng vuông góc tại đầu mút, (3) dây thẳng dài vô hạn, và (4) cung tròn góc $\alpha^\circ$ bán kính $R$.`,
            answer: String.raw`(1) $B = \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$; (2) $B = \frac{\mu_0 I}{4\pi d}$; (3) $B = \frac{\mu_0 I}{2\pi d}$; (4) $B = \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}$. Mọi tia thẳng có giá đi qua $M$ đều cho $B = 0$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-review-fc2',
            question: String.raw`Hai dây dẫn thẳng dài song song mang dòng điện cùng chiều: (a) chúng hút hay đẩy nhau? (b) vectơ $\vec{B}_1, \vec{B}_2$ tại một điểm nằm GIỮA hai dây cùng chiều hay ngược chiều?`,
            answer: String.raw`(a) Hai dòng cùng chiều **hút nhau** với lực trên mỗi mét $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}$. (b) Theo quy tắc bàn tay phải, tại vùng **giữa** hai dây thì $\vec{B}_1$ và $\vec{B}_2$ **ngược chiều nhau** (còn ở vùng ngoài hai dây thì cùng chiều).`,
            tag: 'Bẫy thi',
          },
          {
            id: 'phy00002-review-fc3',
            question: String.raw`Viết công thức cảm ứng từ trên trục vòng dây tròn bán kính $R$ cách tâm $O$ một đoạn $x$, và cảm ứng từ trong lòng ống solenoid dài vô hạn.`,
            answer: String.raw`Trên trục vòng tròn: $B(x) = \frac{\mu_0 I}{2R}\left(1 + \frac{x^2}{R^2}\right)^{-3/2} = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$ (tại tâm $x=0$ là $B_0 = \frac{\mu_0 I}{2R}$). Trong ống solenoid dài: $B = \mu_0 \frac{N}{l} I = \mu_0 n I$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-review-fc4',
            question: String.raw`Viết công thức từ thông do một dây thẳng dài vô hạn mang dòng $I$ gửi qua khung chữ nhật đồng phẳng (cạnh song song dây dài $b$, bề rộng $a$, cạnh gần cách dây $d$).`,
            answer: String.raw`$\Phi_m = \int_d^{d+a} \frac{\mu_0 I}{2\pi x}\, b\, dx = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d+a}{d}\right)$. Không được dùng $\Phi = B S$ vì $B(x)$ giảm theo $1/x$.`,
            tag: 'Tích phân',
          },
          {
            id: 'phy00002-review-fc5',
            question: String.raw`Một hạt có điện tích $q$, khối lượng $m$, động năng $K$ bay vuông góc vào từ trường đều $B$. Viết công thức bán kính quỹ đạo $R$, chu kỳ $T$ và nhận xét về sự phụ thuộc của $T$ vào vận tốc $v$.`,
            answer: String.raw`$R = \frac{m v}{|q| B} = \frac{\sqrt{2 m K}}{|q| B}$ và $T = \frac{2\pi R}{v} = \frac{2\pi m}{|q| B}$. Chu kỳ $T$ (và tần số cyclotron $f = 1/T$) **không phụ thuộc vào vận tốc $v$ hay bán kính $R$**!`,
            tag: 'Khái niệm',
          },
          {
            id: 'phy00002-review-fc6',
            question: String.raw`So sánh điện tích và khối lượng xấp xỉ của electron ($e^-$), proton ($p^+$) và hạt alpha ($\alpha$) thường dùng trong đề thi PHY00002.`,
            answer: String.raw`Electron: $q_e = -1.6\times 10^{-19}\ \text{C}$, $m_e = 9.1\times 10^{-31}\ \text{kg}$; Proton: $q_p = +1.6\times 10^{-19}\ \text{C}$, $m_p = 1.67\times 10^{-27}\ \text{kg}$; Hạt $\alpha$: $q_\alpha = +2e = +3.2\times 10^{-19}\ \text{C}$, $m_\alpha \approx 6.6\times 10^{-27}$–$6.65\times 10^{-27}\ \text{kg}$.`,
            tag: 'Hằng số',
          },
        ],
      },

      // =====================================================================
      // TOPIC 2 — Chắt lọc Bài tập trọng tâm Chương 4: Cảm ứng điện từ
      // =====================================================================
      {
        id: 'PHY00002-review-t2',
        title:
          'Chắt lọc Bài tập trọng tâm Chương 4 — Cảm ứng điện từ',
        summary:
          'Chắt lọc 7 bài tập trọng tâm nhất từ Chương 4 (BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2, tr. 20–22) khớp 100% mô-típ Câu 2 Đề thi Cuối kỳ HCMUS (2.0–3.0 điểm): định luật Faraday cho B(t) đa thức và điều hòa, thanh trượt trong từ trường đều và không đều kèm định luật Lenz, độ tự cảm solenoid, mạch quá độ RL (đóng/ngắt khóa K) và năng lượng từ trường.',
        keywords: [
          'chắt lọc bài tập chương 4',
          'cảm ứng điện từ',
          'định luật Faraday',
          'định luật Lenz',
          'thanh dẫn chuyển động',
          'độ tự cảm solenoid',
          'mạch RL',
          'hằng số thời gian',
          'suất điện động tự cảm',
          'năng lượng từ trường',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Danh mục 7 bài tập chắt lọc Chương 4 & đối chiếu đề thi CK (2017–2026)',
            content: String.raw`Từ 24 bài tập Chương 4 (*Hiện tượng cảm ứng từ*, tr. 20–22), đối chiếu với 10 năm đề thi CK (trong đó **mạch quá độ $RL$** và **khung dây trong từ trường biến thiên $B(t)$** xuất hiện gần như liên tục ở mọi kỳ thi 2019–2026!), 7 bài tập cốt lõi được chọn lọc gồm: **Bài 4.7, Bài 4.12, Bài 4.15, Bài 4.3, Bài 4.6, Bài 4.20 và Bài 4.23**.

*Lưu ý đối chiếu Bài tập sách & Slide:* Hiện tượng **Hỗ cảm** (mục 4.3 Slide Ch.4) được giảng viên ghi chú *"ĐỌC THÊM"*. Ngoài 7 bài giải chi tiết dưới đây, bạn nên xem thêm công thức thanh quay quanh một đầu $U = \frac{1}{2}B\omega l^2$ (Bài 4.4) và mật độ năng lượng từ trường $w_m = \frac{B^2}{2\mu_0}$ (Bài 4.24) trong bảng công thức bên dưới để đạt độ phủ 100%.`,
          },
          {
            type: 'table',
            title: 'Bảng công thức giải nhanh Chương 4 — Cảm ứng điện từ & Mạch RL',
            headers: ['Nhóm hiện tượng', 'Công thức định lượng', 'Điểm chốt dấu & điều kiện áp dụng'],
            rows: [
              [
                'Định luật Faraday–Lenz',
                String.raw`$\varepsilon_c = -\frac{d\Phi_m}{dt}$, $I_c = \frac{|\varepsilon_c|}{R}$, $\Phi_m = N B S \cos\alpha$`,
                String.raw`Chiều $I_c$ sinh ra $\vec{B}_c$ chống lại sự biến thiên $\Phi_m$ ($\Phi_m$ tăng $\implies \vec{B}_c \uparrow\downarrow \vec{B}$; $\Phi_m$ giảm $\implies \vec{B}_c \uparrow\uparrow \vec{B}$)`,
              ],
              [
                'Thanh dẫn trượt & quay trong từ trường đều',
                String.raw`Trượt thẳng: $|\varepsilon_c| = B l v$; quay quanh 1 đầu: $U = \frac{1}{2} B \omega l^2$`,
                String.raw`Lực kéo giữ vận tốc không đổi trên ray điện trở $R$: $F_{\text{app}} = \frac{B^2 l^2 v}{R}$, công suất tỏa nhiệt $P_R = I^2 R = F_{\text{app}} v$`,
              ],
              [
                'Độ tự cảm ống Solenoid & sđđ tự cảm',
                String.raw`$L = \mu_0 \frac{N^2}{l} S = \mu_0 n^2 V$; $\varepsilon_{tc} = -L\frac{di}{dt}$`,
                String.raw`Lõi không khí ($\mu = 1$); khi dòng ổn định ($\frac{di}{dt} = 0$) thì $\varepsilon_{tc} = 0$`,
              ],
              [
                'Mạch RL khi ĐÓNG khóa K (tích lũy)',
                String.raw`$i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau_L}\right)$, $|\varepsilon_{tc}(t)| = \mathcal{E} e^{-t/\tau_L}$`,
                String.raw`Hằng số thời gian $\tau_L = \frac{L}{R}$, dòng cực đại $I_0 = \frac{\mathcal{E}}{R}$`,
              ],
              [
                'Mạch RL khi NGẮT khóa K (giải phóng)',
                String.raw`$i(t) = \frac{\mathcal{E}}{R} e^{-t/\tau_L}$, $\varepsilon_{tc}(t) = \mathcal{E} e^{-t/\tau_L}$`,
                String.raw`Cẩn thận đề hỏi **năng lượng còn lại / giải phóng** tại $t$ theo đúng biểu thức $i(t)$ cho trong đề!`,
              ],
              [
                'Năng lượng & mật độ năng lượng từ trường',
                String.raw`$W_m(t) = \frac{1}{2} L i(t)^2$, $W_{m,\max} = \frac{1}{2} L I_0^2$, $w_m = \frac{B^2}{2\mu_0}$`,
                String.raw`Năng lượng cực đại đạt khi $i = I_0 = \mathcal{E}/R$; tại $t = \tau_L$ (K đóng): $W_m = (1 - e^{-1})^2 W_{m,\max} \approx 0.3996\, W_{m,\max}$`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-sliding-rod-rails.svg',
            alt: 'Thanh dẫn trượt trên hai thanh ray song song chữ U trong từ trường đều minh họa định luật Faraday-Lenz và bảo toàn công suất',
            title: String.raw`Sơ đồ trọng tâm 1 (Ch.4) — Thanh dẫn trượt trên ray & Cân bằng lực kéo – lực từ`,
            caption: String.raw`Bộ liên hoàn kinh điển Chương 4: $|\varepsilon_c| = B\ell v \to I_c = \frac{B\ell v}{R} \to F_{\text{app}} = I_c\ell B \to P_R = I_c^2 R = F_{\text{app}} v$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-rl-circuit-transient.svg',
            alt: 'Sơ đồ mạch RL nối tiếp cùng đồ thị quá trình đóng khóa K tăng dòng và ngắt khóa K giảm dòng theo hằng số thời gian tau L',
            title: String.raw`Sơ đồ trọng tâm 2 (Ch.4) — Quá trình quá độ mạch $RL$ khi đóng và ngắt khóa $K$`,
            caption: String.raw`Mô-típ xuất hiện gần như liên tục trong Câu 2 đề CK: phân biệt rạch ròi đường tăng $I_0(1 - e^{-t/\tau_L})$ khi đóng khóa và đường giảm $I_0 e^{-t/\tau_L}$ khi ngắt khóa.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc "2 giây" cho chiều dòng cảm ứng (Lenz) & bản chất mạch RL',
              content: String.raw`**(1) Định luật Lenz không bao giờ sai:** Đừng cố nhớ máy móc quy tắc bàn tay phải biến thể! Chỉ cần 3 bước: xác định chiều $\vec{B}$ ban đầu ($\odot$ hay $\otimes$) $\to$ xem $\Phi_m$ đang **tăng** hay **giảm** $\to$ suy ra $\vec{B}_c$ (tăng thì ngược chiều $\vec{B}$, giảm thì cùng chiều $\vec{B}$) rồi dùng bàn tay phải suy ra chiều vòng của $I_c$.

**(2) Mạch RL như "quán tính cơ học" của dòng điện:** Cuộn cảm $L$ đóng vai trò như khối lượng $m$ chống lại sự thay đổi đột ngột của dòng điện $i$. Ngay khoảnh khắc đóng khóa $K$ ($t = 0^+$), dòng chưa kịp tăng ($i = 0$) nên toàn bộ sđđ nguồn bị $\varepsilon_{tc}$ triệt tiêu ($|\varepsilon_{tc}(0)| = \mathcal{E}$); sau thời gian dài ($t \gg \tau_L$), dòng ổn định ở $I_0 = \mathcal{E}/R$ và cuộn dây thuần cảm chỉ còn như một đoạn dây dẫn thường ($\varepsilon_{tc} = 0$).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất nhanh suất điện động tự cảm trong mạch RL đóng khóa K',
              formula: String.raw`\begin{aligned}
i(t) &= \frac{\mathcal{E}}{R}\left(1 - e^{-R t / L}\right) \implies \frac{di}{dt} = \frac{\mathcal{E}}{R}\cdot\frac{R}{L} e^{-R t / L} = \frac{\mathcal{E}}{L} e^{-t/\tau_L} \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = -\mathcal{E} e^{-t/\tau_L} \implies |\varepsilon_{tc}(t)| = \mathcal{E} e^{-t/\tau_L}
\end{aligned}`,
              condition: String.raw`Dấu trừ thể hiện $\varepsilon_{tc}$ ngược chiều suất điện động nguồn $\mathcal{E}$ khi dòng đang tăng (K đóng). Khi ngắt khóa K ($i = \frac{\mathcal{E}}{R}e^{-t/\tau_L}$), $\frac{di}{dt} < 0$ nên $\varepsilon_{tc} = +\mathcal{E} e^{-t/\tau_L} > 0$ (cùng chiều dòng đang giảm để duy trì dòng).`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho khung dây (tròn, vuông, tam giác, chữ nhật) đặt trong $B(t)$ biến thiên dạng đa thức ($at + bt^2$), hàm mũ ($B_0 e^{-\omega t}$) hoặc hàm điều hòa ($B_0\sin(\omega t)$, $B_0\cos(\omega t)$)`,
              method: String.raw`Viết $\Phi_m(t) = N S \cos\alpha \cdot B(t)$, lấy đạo hàm $|\varepsilon_c(t)| = N S |\cos\alpha|\cdot\left|\frac{dB}{dt}\right|$; với hàm điều hòa thì $\varepsilon_{c,\max} = N S B_0 \omega |\cos\alpha|$ và $I_{c,\max} = \frac{\varepsilon_{c,\max}}{R}$.`,
              note: String.raw`Cẩn thận câu chữ: nếu đề nói $\vec{B}$ hợp với **mặt phẳng khung** một góc $\beta$ (như Bài 4.2) thì $\cos\alpha = \sin\beta$! Còn $\vec{B}$ vuông góc mặt phẳng khung thì $\cos\alpha = 1$.`,
            },
            {
              signal: String.raw`Đề cho thanh dẫn trượt trên 2 ray có điện trở $R$ trong từ trường đều $\vec{B}$, hỏi vận tốc $v$, lực kéo $F_{\text{app}}$ hoặc công suất tỏa nhiệt $P_R$`,
              method: String.raw`Bộ 4 công thức liên hoàn: $|\varepsilon_c| = B l v \to I = \frac{B l v}{R} \to F_{\text{app}} = I l B = \frac{B^2 l^2 v}{R} \to P_R = I^2 R = F_{\text{app}} v$.`,
            },
            {
              signal: String.raw`Đề cho thanh trượt trên ray đặt gần một **dòng điện thẳng dài vô hạn $I$** (từ trường không đều)`,
              method: String.raw`Viết từ thông $\Phi_m(t) = \left[\frac{\mu_0 I}{2\pi}\ln\left(\frac{b}{a}\right)\right] x(t)$, lấy đạo hàm theo $t$ (với $\frac{dx}{dt} = v$) được ngay $|\varepsilon_c| = \frac{\mu_0 I v}{2\pi}\ln\left(\frac{b}{a}\right)$.`,
            },
            {
              signal: String.raw`Đề cho mạch $RL$ nối tiếp ($\mathcal{E}, L, R$) và hỏi $\tau_L$, $i(t)$, $\varepsilon_{tc}(t)$, $W_m(t)$ hoặc thời gian dòng đạt $p\%$ cực đại (hoặc năng lượng đạt $q\%$ cực đại)`,
              method: String.raw`Tính $\tau_L = \frac{L}{R}$, $I_0 = \frac{\mathcal{E}}{R}$. Với dòng đạt $p$ lần cực đại: $1 - e^{-t/\tau_L} = p \implies t = -\tau_L\ln(1 - p)$. Nếu **năng lượng** đạt $q$ lần cực đại: $(1 - e^{-t/\tau_L})^2 = q \implies 1 - e^{-t/\tau_L} = \sqrt{q} \implies t = -\tau_L\ln(1 - \sqrt{q})$!`,
              note: String.raw`Bẫy đề CK 04/07/2025 Ca 2: $W_m = 64\% W_{m,\max} \implies i = \sqrt{0.64}\,I_0 = 0.8 I_0$ (nhiều bạn quên lấy căn bậc hai của $0.64$!).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-review-ex8',
            title: 'Bài 4.7 (tr. 20) — Suất điện động cảm ứng trong khung tròn với B(t) bậc hai',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 7]**
Một khung dây tròn đường kính $20\ \text{cm}$, được quấn bởi $200$ vòng dây đồng rất mảnh. Khung dây được đặt trong một từ trường đều có đường sức từ vuông góc với mặt phẳng vòng dây, nhưng độ lớn của cảm ứng từ biến thiên theo thời gian: $B = 0.02t + 0.005t^2$ (các đơn vị đo trong hệ SI). Suất điện động cảm ứng trên cuộn dây vào lúc $t = 8\ \text{s}$ có độ lớn bao nhiêu?`,
            problemFigure: {
              src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
              alt: 'Khung dây tròn đặt vuông góc với từ trường đều B(t) biến thiên theo thời gian minh họa hiện tượng cảm ứng điện từ',
              title: String.raw`Khung dây tròn đặt trong từ trường biến thiên $B(t)$ (Bài 4.7)`,
              caption: String.raw`Đường sức từ xuyên vuông góc mặt phẳng khung $N$ vòng có độ lớn biến thiên theo $t$, sinh suất điện động cảm ứng theo định luật Faraday.`,
            },
            thinkingSteps: [
              String.raw`Chú ý đề cho **đường kính** $d = 20\ \text{cm}$ nên bán kính $r = 10\ \text{cm} = 0.10\ \text{m}$, diện tích mỗi vòng $S = \pi r^2$. Đường sức từ vuông góc mặt phẳng vòng dây $\implies \alpha = 0^\circ \implies \cos\alpha = 1$.`,
              String.raw`Lấy đạo hàm $\frac{dB}{dt} = 0.02 + 0.01t$, thế $t = 8\ \text{s}$ rồi nhân với $N S$ để ra độ lớn suất điện động cảm ứng $|\varepsilon_c|$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Diện tích khung và đạo hàm cảm ứng từ theo thời gian',
                formula: String.raw`\begin{aligned}
r &= \frac{20}{2}\ \text{cm} = 0.10\ \text{m} \implies S = \pi r^2 = \pi(0.10)^2 = 0.01\pi\ \text{m}^2 \\
\Phi_m(t) &= N B(t) S \cos 0^\circ = N S (0.02t + 0.005t^2) \\
\frac{dB}{dt} &= 0.02 + 0.01t \implies \left.\frac{dB}{dt}\right|_{t=8\ \text{s}} = 0.02 + 0.01\times 8 = 0.10\ \text{T/s}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Độ lớn suất điện động cảm ứng tại t = 8 s',
                formula: String.raw`\begin{aligned}
|\varepsilon_c| &= \left|-\frac{d\Phi_m}{dt}\right| = N S \left|\frac{dB}{dt}\right| = 200 \times (0.01\pi) \times 0.10 = 0.2\pi \approx 0.628\ \text{V}
\end{aligned}`,
                condition: String.raw`Kết quả chính xác là $0.2\pi\ \text{V} \approx 0.628\ \text{V}$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên chia đôi đường kính $20\ \text{cm}$ sang bán kính $r = 10\ \text{cm}$ (làm $S$ và $|\varepsilon_c|$ sai gấp $4$ lần!).`,
              String.raw`Quên nhân số vòng dây $N = 200$ trong công thức từ thông toàn phần $\Phi_m = N B S$.`,
            ],
          },
          {
            id: 'phy00002-review-ex9',
            title: 'Bài 4.12 (tr. 20) — Khung đồng hình vuông trong từ trường biến thiên điều hòa',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 12]**
Một dây dẫn bằng đồng có tiết diện $S_0 = 1\ \text{mm}^2$, được gấp thành hình vuông, đặt trong từ trường đều sao cho mặt phẳng hình vuông vuông góc với các đường cảm ứng từ. Biết cảm ứng từ biến thiên theo định luật $B = 0.01\sin(100\pi t)\ (\text{T})$. Tính giá trị cực đại của cường độ dòng điện trong dây dẫn. Biết diện tích hình vuông là $S = 25\ \text{cm}^2$, điện trở suất của đồng là $\rho = 1.6\times 10^{-8}\,\Omega\cdot\text{m}$.`,
            problemFigure: {
              src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
              alt: 'Khung dây kín đứng yên đặt vuông góc với từ trường biến thiên theo thời gian sinh dòng điện cảm ứng',
              title: String.raw`Khung dây kín trong từ trường biến thiên điều hòa (Bài 4.12)`,
              caption: String.raw`Từ trường xuyên vuông góc mặt phẳng khung biến thiên điều hòa theo thời gian tạo suất điện động cảm ứng biến thiên và dòng điện trong khung có điện trở $R$.`,
            },
            thinkingSteps: [
              String.raw`Bài toán kết hợp hai phần rất hay ra trong đề CK: tính điện trở khung dây $R = \rho \frac{L}{S_0}$ và tính suất điện động cảm ứng cực đại $\varepsilon_{c,\max} = S B_0 \omega$.`,
              String.raw`Từ diện tích khung vuông $S = 25\ \text{cm}^2 = 25\times 10^{-4}\ \text{m}^2$, suy ra cạnh hình vuông $a = 5\ \text{cm} = 0.05\ \text{m}$ và tổng chiều dài dây (chu vi) $L = 4a = 0.20\ \text{m}$. Đổi tiết diện dây $S_0 = 1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính chu vi dây và điện trở R của khung đồng',
                formula: String.raw`\begin{aligned}
S &= 25\ \text{cm}^2 = 2.5\times 10^{-3}\ \text{m}^2 \implies a = \sqrt{S} = 0.05\ \text{m} \implies L = 4a = 0.20\ \text{m} \\
S_0 &= 1\ \text{mm}^2 = 1.0\times 10^{-6}\ \text{m}^2 \\
R &= \rho \frac{L}{S_0} = \frac{1.6\times 10^{-8}\times 0.20}{1.0\times 10^{-6}} = 3.2\times 10^{-3}\,\Omega
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tính suất điện động cực đại và cường độ dòng cảm ứng cực đại',
                formula: String.raw`\begin{aligned}
\Phi_m(t) &= B(t) S = 0.01 S \sin(100\pi t) \\
\varepsilon_c(t) &= -\frac{d\Phi_m}{dt} = -0.01 \cdot (100\pi) S \cos(100\pi t) = -\pi S \cos(100\pi t) \\
\varepsilon_{c,\max} &= \pi S = \pi \times 2.5\times 10^{-3} \approx 7.854\times 10^{-3}\ \text{V} \\
I_{c,\max} &= \frac{\varepsilon_{c,\max}}{R} = \frac{2.5\pi\times 10^{-3}}{3.2\times 10^{-3}} = \frac{25\pi}{32} \approx 2.45\ \text{A}
\end{aligned}`,
                condition: String.raw`Cường độ dòng điện cảm ứng cực đại trong khung đồng là $I_{c,\max} = \frac{25\pi}{32}\ \text{A} \approx 2.45\ \text{A}$.`,
              },
            ],
            pitfalls: [
              String.raw`Đổi sai đơn vị diện tích: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$ (không phải $10^{-3}\ \text{m}^2$!) và $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.`,
              String.raw`Lấy nhầm chiều dài dây $L$ bằng một cạnh $a = 0.05\ \text{m}$ thay vì cả chu vi $4a = 0.20\ \text{m}$.`,
            ],
          },
          {
            id: 'phy00002-review-ex10',
            title: 'Bài 4.15 (tr. 21, Hình 6.5) — Thanh trượt trên ray: vận tốc, lực kéo và công suất tỏa nhiệt',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 15 · Hình 6.5]**
Cho sơ đồ thanh dẫn điện dài $l = 1.2\ \text{m}$ trượt không ma sát về bên phải trên hai đường ray song song nối với điện trở $R = 6.0\,\Omega$ ở đầu bên trái, đặt trong từ trường đều $B = 2.5\ \text{T}$ hướng vuông góc vào trong trang giấy ($\otimes$, Hình 6.5).
(a) Tính tốc độ di chuyển của thanh để tạo ra dòng điện trên điện trở bằng $0.5\ \text{A}$.
(b) Tính lực cần thiết để di chuyển thanh về bên phải với tốc độ không đổi $v = 2.0\ \text{m/s}$.
(c) Tính tốc độ giải phóng năng lượng (công suất tỏa nhiệt) trên điện trở $R$ ứng với chuyển động ở câu (b).`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-rails.svg',
              alt: 'Sơ đồ thanh dẫn trượt không ma sát về bên phải trên hai đường ray song song nối điện trở R trong từ trường đều B hướng vào trong',
              title: String.raw`Sơ đồ thanh trượt trên hai ray song song nối điện trở $R$ (Bài 4.15)`,
              caption: String.raw`Thanh dẫn dài $\ell$ trượt sang phải trên hai ray chữ U trong từ trường đều $\vec{B}$ ($\otimes$), liên hệ giữa tốc độ $v$, dòng $I$, ngoại lực kéo và công suất tỏa nhiệt trên $R$.`,
            },
            thinkingSteps: [
              String.raw`Khi thanh trượt đều với tốc độ $v$, suất điện động cảm ứng có độ lớn $|\varepsilon_c| = B l v$ và dòng điện trong mạch là $I = \frac{B l v}{R}$. Từ đây giải ngược ngay câu (a): $v = \frac{I R}{B l}$.`,
              String.raw`Ở câu (b), vì thanh chuyển động **đều** với $v = 2.0\ \text{m/s}$, ngoại lực kéo $\vec{F}_{\text{app}}$ phải cân bằng đúng với lực từ cản $\vec{F}_m$ tác dụng lên dòng cảm ứng trên thanh: $F_{\text{app}} = I l B = \frac{B^2 l^2 v}{R}$.`,
              String.raw`Ở câu (c), tốc độ giải phóng nhiệt năng trên $R$ là $P_R = I^2 R$, và theo bảo toàn năng lượng phải bằng đúng công suất cơ học $P_{\text{app}} = F_{\text{app}} v$ (dùng để kiểm tra chéo kết quả!).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Tốc độ để tạo dòng điện I = 0.5 A',
                formula: String.raw`\begin{aligned}
|\varepsilon_c| &= B l v = I R \implies v = \frac{I R}{B l} = \frac{0.5 \times 6.0}{2.5 \times 1.2} = \frac{3.0}{3.0} = 1.0\ \text{m/s}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) & (c) — Lực kéo và công suất tỏa nhiệt khi v = 2.0 m/s',
                formula: String.raw`\begin{aligned}
\text{(b) } I &= \frac{B l v}{R} = \frac{2.5 \times 1.2 \times 2.0}{6.0} = 1.0\ \text{A} \\
F_{\text{app}} &= F_m = I l B = \frac{B^2 l^2 v}{R} = 1.0 \times 1.2 \times 2.5 = 3.0\ \text{N} \\
\text{(c) } P_R &= I^2 R = (1.0)^2 \times 6.0 = 6.0\ \text{W} = F_{\text{app}} v = 3.0 \times 2.0\ \text{W}
\end{aligned}`,
                condition: String.raw`Tất cả giá trị đều gọn đẹp: (a) $v = 1.0\ \text{m/s}$; (b) $F_{\text{app}} = 3.0\ \text{N}$ (hướng sang phải); (c) $P_R = 6.0\ \text{W}$. *(Ghi chú: nếu tính $P_R$ ứng với dòng $I = 0.5\ \text{A}$ của câu (a) thì $P_R = (0.5)^2 \times 6.0 = 1.5\ \text{W}$.)*`,
              },
            ],
            pitfalls: [
              String.raw`Thế nhầm $I = 0.5\ \text{A}$ của câu (a) vào câu (b) khi câu (b) đã đổi tốc độ thành $v = 2.0\ \text{m/s}$!`,
              String.raw`Quên kiểm tra chéo bảo toàn năng lượng $P_R = I^2 R \equiv F_{\text{app}} v$ — đây là cách phát hiện lỗi bấm máy nhanh nhất trong phòng thi.`,
            ],
          },
          {
            id: 'phy00002-review-ex11',
            title: 'Bài 4.3 (tr. 20, Hình 6.1) — Thanh trượt gần dòng điện thẳng dài vô hạn (Faraday + Lenz)',
            difficulty: 'hard',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 3 · Hình 6.1 — trùng Bài tập ôn 2 Slide Ch.4]**
Một khung dây dẫn gồm hai dây dài song song nối với nhau bằng một điện trở $R$ ở đầu bên trái và một thanh trượt vuông góc hai ray. Đặt khung nằm phía trên và đồng phẳng với một dòng điện thẳng dài vô hạn cường độ $I$ chạy từ phải sang trái, song song với hai dây dẫn sao cho hai ray cách dây dẫn các khoảng lần lượt là $a$ (ray gần) và $b$ (ray xa, $b > a$) như Hình 6.1. Cho thanh trượt sang phải với vận tốc không đổi $v$, xác định chiều và độ lớn dòng điện cảm ứng trong khung.`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-near-wire.svg',
              alt: 'Sơ đồ khung ray song song có thanh trượt đặt đồng phẳng gần dây dẫn thẳng dài vô hạn mang dòng điện I',
              title: String.raw`Cấu hình thanh trượt gần dây dẫn thẳng dài vô hạn (Bài 4.3)`,
              caption: String.raw`Sơ đồ tham khảo khung thanh trượt trong từ trường không đều $B(y) \propto 1/y$ (hình vẽ xoay $90^\circ$ so với Hình 6.1 có dây $I$ nằm ngang hướng sang trái và thanh trượt sang phải; luôn kiểm tra đúng hướng $\vec{B}$ và chiều trượt theo đề).`,
            },
            thinkingSteps: [
              String.raw`**Bước 1 (Tích phân từ thông):** Giả sử tại thời điểm $t$, thanh trượt cách điện trở $R$ một đoạn $x$. Trong vùng mặt phẳng khung (cách dây thẳng một khoảng $y \in [a, b]$), từ trường có độ lớn $B(y) = \frac{\mu_0 I}{2\pi y}$. Lấy dải vi phân song song dây có diện tích $dS = x\,dy$ rồi tích phân từ $a$ đến $b$.`,
              String.raw`**Bước 2 (Faraday):** Lấy đạo hàm $\Phi_m(t)$ theo $t$, với $\frac{dx}{dt} = v$, rồi chia cho $R$ để tìm độ lớn $I_c$.`,
              String.raw`**Bước 3 (Lenz):** Theo Hình 6.1, dòng $I$ hướng **sang trái** $\implies$ dùng quy tắc bàn tay phải, ở vùng phía trên dây dẫn (chứa khung) vectơ $\vec{B}$ hướng **vào trong trang giấy ($\otimes$)**. Khi thanh trượt sang phải, diện tích khung tăng $\implies$ từ thông hướng vào ($\otimes$) **tăng** $\implies$ $\vec{B}_c$ phải hướng **ra ngoài trang giấy ($\odot$)** $\implies$ dòng cảm ứng $I_c$ chạy **ngược chiều kim đồng hồ**!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính từ thông gửi qua khung kín tại vị trí x',
                formula: String.raw`\begin{aligned}
d\Phi_m &= B(y)\, dS = \frac{\mu_0 I}{2\pi y}\, x\, dy \\
\Phi_m(t) &= \int_a^b \frac{\mu_0 I}{2\pi y}\, x\, dy = \frac{\mu_0 I}{2\pi}\, x(t)\ln\left(\frac{b}{a}\right)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Độ lớn suất điện động cảm ứng và cường độ dòng điện cảm ứng',
                formula: String.raw`\begin{aligned}
|\varepsilon_c| &= \left|-\frac{d\Phi_m}{dt}\right| = \frac{\mu_0 I}{2\pi}\ln\left(\frac{b}{a}\right)\cdot\frac{dx}{dt} = \frac{\mu_0 I v}{2\pi}\ln\left(\frac{b}{a}\right) \\
I_c &= \frac{|\varepsilon_c|}{R} = \frac{\mu_0 I v}{2\pi R}\ln\left(\frac{b}{a}\right)
\end{aligned}`,
              },
              {
                type: 'text',
                title: '3. Xác định chiều dòng điện cảm ứng theo Định luật Lenz',
                content: String.raw`Trên Hình 6.1, dòng thẳng dài $I$ hướng **sang trái**, nên trong mặt phẳng khung phía trên dây dẫn, cảm ứng từ $\vec{B}$ hướng vuông góc **vào trong mặt phẳng trang giấy ($\otimes$)**. Khi thanh trượt sang phải với vận tốc $v$, diện tích khung tăng dần làm từ thông hướng vào ($\otimes$) **tăng**. Theo định luật Lenz, dòng cảm ứng $I_c$ phải sinh ra từ trường cảm ứng $\vec{B}_c$ hướng **từ trong ra ngoài ($\odot$)** để chống lại sự tăng đó. Áp dụng quy tắc bàn tay phải, $I_c$ chạy **ngược chiều kim đồng hồ** (đi lên trên thanh trượt, sang trái ở ray trên và đi xuống qua điện trở $R$).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm thứ tự cận tích phân thành $\ln(a/b) < 0$ khi lấy độ lớn (luôn kiểm tra $b > a \implies \ln(b/a) > 0$).`,
              String.raw`Nhìn nhầm mũi tên dòng $I$ trên Hình 6.1 là hướng sang phải (thực tế mũi tên hướng **sang trái**, nên $\vec{B}$ phía trên dây hướng **vào trong $\otimes$**, khớp hoàn toàn với bài giải trên Slide Ch.4!).`,
            ],
          },
          {
            id: 'phy00002-review-ex12',
            title: 'Bài 4.6 (tr. 20) — Hệ số tự cảm của ống dây Solenoid lõi không khí',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 6]**
Một ống dây có chiều dài $50\ \text{cm}$, tiết diện ngang $S = 5\ \text{cm}^2$, được quấn bởi $5000$ vòng dây dẫn mảnh. Tính hệ số tự cảm của ống dây. Biết rằng trong lòng ống dây là không khí.`,
            problemFigure: {
              src: '/figures/phy00002/c3-solenoid-toroid.svg',
              alt: 'Mặt cắt ống dây solenoid dài lõi không khí gồm N vòng dây, chiều dài l và tiết diện ngang S',
              title: String.raw`Mô hình ống dây Solenoid dài lõi không khí (Bài 4.6)`,
              caption: String.raw`Xem bảng (a): ống solenoid dài $\ell$, tiết diện ngang $S$, quấn $N$ vòng trong không khí tạo từ trường đều dọc trục dùng để xác định hệ số tự cảm $L$.`,
            },
            thinkingSteps: [
              String.raw`Ống dây solenoid dài lõi không khí ($\mu = 1$) có hệ số tự cảm $L = \mu_0 \frac{N^2}{l} S$.`,
              String.raw`Đổi tất cả kích thước về mét và mét vuông trước khi thế số: $l = 50\ \text{cm} = 0.50\ \text{m}$, $S = 5\ \text{cm}^2 = 5\times 10^{-4}\ \text{m}^2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Thiết lập và tính hệ số tự cảm L của solenoid',
                formula: String.raw`\begin{aligned}
\Phi_m &= N B S = N \left(\mu_0 \frac{N}{l} I\right) S = \left(\mu_0 \frac{N^2}{l} S\right) I \implies L = \mu_0 \frac{N^2}{l} S \\
L &= 4\pi\times 10^{-7} \times \frac{5000^2}{0.50} \times (5\times 10^{-4}) \\
&= 4\pi\times 10^{-7} \times 5\times 10^{7} \times 5\times 10^{-4} = 0.01\pi \approx 0.0314\ \text{H} = 31.4\ \text{mH}
\end{aligned}`,
                condition: String.raw`Hệ số tự cảm của ống dây là $L = 0.01\pi\ \text{H} \approx 31.4\ \text{mH}$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên bình phương $N$ trong công thức $L = \mu_0 \frac{N^2}{l} S$ (nhầm với công thức từ trường $B = \mu_0 \frac{N}{l} I$!).`,
              String.raw`Đổi nhầm $5\ \text{cm}^2$ thành $5\times 10^{-2}\ \text{m}^2$ thay vì $5\times 10^{-4}\ \text{m}^2$.`,
            ],
          },
          {
            id: 'phy00002-review-ex13',
            title: 'Bài 4.20 (tr. 21, Hình 6.8) — Phân tích trọn vẹn mạch quá độ RL khi đóng khóa S',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 20 · Hình 6.8 — trùng Ví dụ 4.6 Slide Ch.4]**
Xét mạch $RL$ nối tiếp (Hình 6.8), biết $L = 8.0\ \text{mH}$, $R = 4.0\,\Omega$ và $\mathcal{E} = 6.0\ \text{V}$.
(a) Tính hằng số thời gian tự cảm.
(b) Tính dòng điện trong mạch tại thời điểm $250\,\mu\text{s}$ kể từ khi khóa $S$ đóng.
(c) Tính cường độ dòng điện cực đại trong mạch.
(d) Sau khoảng thời gian bao lâu thì dòng điện bằng $80\%$ giá trị cực đại của nó?`,
            problemFigure: {
              src: '/figures/phy00002/c4-rl-circuit-transient.svg',
              alt: 'Sơ đồ mạch điện RL nối tiếp với khóa S và đồ thị quá độ tăng trưởng dòng điện theo thời gian',
              title: String.raw`Sơ đồ mạch $RL$ nối tiếp và đặc tuyến tăng dòng khi đóng khóa $S$ (Bài 4.20)`,
              caption: String.raw`Mạch $RL$ nối tiếp với nguồn $\mathcal{E}$ cùng đường cong quá độ biểu diễn sự tăng trưởng hàm mũ của dòng điện theo hằng số thời gian $\tau_L$.`,
            },
            thinkingSteps: [
              String.raw`Đổi chuẩn SI: $L = 8.0\times 10^{-3}\ \text{H}$, $t = 250\,\mu\text{s} = 2.5\times 10^{-4}\ \text{s}$. Tính ngay $\tau_L = \frac{L}{R}$ và $I_{\max} = \frac{\mathcal{E}}{R}$.`,
              String.raw`Khi khóa $S$ đóng, dòng điện tăng theo hàm mũ $i(t) = I_{\max}\left(1 - e^{-t/\tau_L}\right)$. Ở câu (d), đặt $i(t) = 0.8 I_{\max} \implies e^{-t/\tau_L} = 0.2 \implies t = -\tau_L\ln(0.2) = \tau_L\ln 5$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a), (b), (c) — Hằng số thời gian, dòng tức thời và dòng cực đại',
                formula: String.raw`\begin{aligned}
\text{(a) } \tau_L &= \frac{L}{R} = \frac{8.0\times 10^{-3}}{4.0} = 2.0\times 10^{-3}\ \text{s} = 2.0\ \text{ms} \\
\text{(c) } I_{\max} &= \frac{\mathcal{E}}{R} = \frac{6.0}{4.0} = 1.5\ \text{A} \\
\text{(b) } i(250\,\mu\text{s}) &= I_{\max}\left(1 - e^{-t/\tau_L}\right) = 1.5\left(1 - e^{-250\times 10^{-6}/(2.0\times 10^{-3})}\right) \\
&= 1.5\left(1 - e^{-0.125}\right) \approx 1.5 \times 0.11750 \approx 0.176\ \text{A}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (d) — Thời điểm dòng điện đạt 80% giá trị cực đại',
                formula: String.raw`\begin{aligned}
i(t) &= 0.8 I_{\max} \iff 1 - e^{-t/\tau_L} = 0.8 \iff e^{-t/\tau_L} = 0.2 \\
t &= -\tau_L \ln(0.2) = \tau_L \ln 5 = 2.0\times 10^{-3} \times \ln 5 \approx 3.22\times 10^{-3}\ \text{s} = 3.22\ \text{ms}
\end{aligned}`,
                condition: String.raw`Khớp 100% với đáp số Slide Ch.4: (a) $\tau_L = 2\ \text{ms}$; (b) $i \approx 0.176\ \text{A}$; (c) $I_{\max} = 1.5\ \text{A}$; (d) $t \approx 3.22\ \text{ms}$.`,
              },
            ],
            pitfalls: [
              String.raw`Đổi nhầm $250\,\mu\text{s}$ thành $250\times 10^{-3}\ \text{s}$ ($\text{ms}$) thay vì $250\times 10^{-6}\ \text{s}$!`,
              String.raw`Bấm nhầm $\log_{10}(0.2)$ thay vì logarit tự nhiên $\ln(0.2)$ trên máy tính cầm tay ở câu (d).`,
            ],
          },
          {
            id: 'phy00002-review-ex14',
            title: 'Bài 4.23 (tr. 22) — Năng lượng từ trường trong cuộn cảm mạch RL (cực đại & tại t = τ_L)',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 4, Bài 23 — trùng Ví dụ 4.8 Slide Ch.4]**
Một pin $24\ \text{V}$ nối tiếp với điện trở $R = 8\,\Omega$ và cuộn cảm $L = 4\ \text{H}$. Tìm năng lượng từ trường chứa trong cuộn cảm:
(a) Khi dòng điện đạt giá trị cực đại.
(b) Tại thời điểm bằng hằng số thời gian tự cảm ($t = \tau_L$) kể từ khi khóa $K$ đóng.`,
            problemFigure: {
              src: '/figures/phy00002/c4-magnetic-energy.svg',
              alt: 'Đồ thị tích lũy năng lượng từ trường trong cuộn cảm của mạch RL nối tiếp theo tỉ số thời gian trên tau L',
              title: String.raw`Đặc tuyến tích lũy năng lượng từ trường trong mạch $RL$ (Bài 4.23)`,
              caption: String.raw`Đồ thị biểu diễn tỉ số năng lượng từ trường tích trữ trong cuộn cảm $L$ theo thời gian kể từ lúc đóng khóa $K$ cho tới trạng thái dòng cực đại.`,
            },
            thinkingSteps: [
              String.raw`Tính dòng cực đại ổn định $I_0 = \frac{\mathcal{E}}{R} = \frac{24}{8} = 3.0\ \text{A}$, sau đó tính $W_{m,\max} = \frac{1}{2} L I_0^2$.`,
              String.raw`Tại $t = \tau_L = \frac{L}{R}$ kể từ khi đóng khóa $K$, cường độ dòng điện là $i(\tau_L) = I_0 (1 - e^{-1})$. Thế vào $W_m(\tau_L) = \frac{1}{2} L i(\tau_L)^2 = W_{m,\max}(1 - e^{-1})^2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Năng lượng từ trường cực đại',
                formula: String.raw`\begin{aligned}
I_0 &= \frac{\mathcal{E}}{R} = \frac{24}{8} = 3.0\ \text{A} \\
W_{m,\max} &= \frac{1}{2} L I_0^2 = \frac{1}{2}\times 4 \times 3.0^2 = 18.0\ \text{J}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Năng lượng từ trường tại t = τ_L khi khóa K đóng',
                formula: String.raw`\begin{aligned}
i(\tau_L) &= I_0\left(1 - e^{-\tau_L/\tau_L}\right) = 3.0\left(1 - e^{-1}\right) \approx 1.8964\ \text{A} \\
W_m(\tau_L) &= \frac{1}{2} L \big[i(\tau_L)\big]^2 = 18.0 \times \left(1 - e^{-1}\right)^2 \approx 18.0 \times 0.39958 \approx 7.19\ \text{J}
\end{aligned}`,
                condition: String.raw`Khớp chính xác với Ví dụ 4.8 Slide Ch.4: (a) $W_{m,\max} = 18\ \text{J}$; (b) $W_m(\tau_L) \approx 7.19\ \text{J}$ (tức xấp xỉ $40.0\%$ năng lượng cực đại).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm $W_m(\tau_L) = W_{m,\max}(1 - e^{-1}) \approx 11.38\ \text{J}$ do quên bình phương hệ số $(1 - e^{-1})$ vì $W_m \propto i^2$!`,
              String.raw`Nhầm công thức đóng khóa $K$ ($1 - e^{-t/\tau_L}$) với công thức ngắt khóa $K$ ($e^{-t/\tau_L}$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Kiểm tra kỹ góc trong $\Phi_m = N B S \cos\alpha$: $\alpha$ là góc giữa $\vec{B}$ và **pháp tuyến $\vec{n}$** (không phải mặt phẳng khung!).`,
          String.raw`Thuộc nhuần nhuyễn quy trình 3 bước Định luật Lenz: chiều $\vec{B}$ $\to$ $\Phi_m$ tăng/giảm $\to$ chiều $\vec{B}_c$ $\to$ chiều $I_c$.`,
          String.raw`Phân biệt rõ độ tự cảm solenoid $L = \mu_0 \frac{N^2}{l} S$ (có $N^2$) với từ trường solenoid $B = \mu_0 \frac{N}{l} I$ (chỉ có $N$).`,
          String.raw`Không bao giờ nhầm phương trình dòng $RL$ khi **đóng khóa K** ($i = I_0(1 - e^{-t/\tau_L})$) với khi **ngắt khóa K** ($i = I_0 e^{-t/\tau_L}$).`,
          String.raw`Nhớ $W_m = \frac{1}{2}L i^2$ tỉ lệ với **bình phương** cường độ dòng điện nên khi $W_m = q W_{m,\max}$ thì $i = \sqrt{q}\, I_0$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-review-fc7',
            question: String.raw`Phát biểu Định luật Faraday và quy tắc xác định chiều dòng điện cảm ứng theo Định luật Lenz.`,
            answer: String.raw`Suất điện động cảm ứng $\varepsilon_c = -\frac{d\Phi_m}{dt}$. Theo Lenz, $I_c$ có chiều sao cho từ trường cảm ứng $\vec{B}_c$ do nó sinh ra chống lại sự biến thiên từ thông ban đầu: $\Phi_m$ tăng $\implies \vec{B}_c \uparrow\downarrow \vec{B}$; $\Phi_m$ giảm $\implies \vec{B}_c \uparrow\uparrow \vec{B}$.`,
            tag: 'Định luật',
          },
          {
            id: 'phy00002-review-fc8',
            question: String.raw`Một thanh dẫn dài $l$ chuyển động trong từ trường đều $\vec{B}$ vuông góc mặt phẳng quét: viết công thức sđđ cảm ứng khi (1) thanh tịnh tiến vuông góc với tốc độ $v$, và (2) thanh quay đều quanh một đầu với tốc độ góc $\omega$.`,
            answer: String.raw`(1) Tịnh tiến: $|\varepsilon_c| = B l v$. (2) Quay đều quanh một đầu (Bài 4.4): $U = \frac{1}{2} B \omega l^2 = \pi f B l^2$ (vì vận tốc trung bình của thanh là $v_{\text{avg}} = \frac{1}{2}\omega l$).`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-review-fc9',
            question: String.raw`Viết bộ 4 công thức cho thanh dẫn dài $l$ trượt đều với tốc độ $v$ trên ray điện trở $R$ trong từ trường đều $B$: sđđ $\varepsilon_c$, dòng $I$, lực kéo $F_{\text{app}}$ và công suất tỏa nhiệt $P_R$.`,
            answer: String.raw`$|\varepsilon_c| = B l v$, $I = \frac{B l v}{R}$, $F_{\text{app}} = I l B = \frac{B^2 l^2 v}{R}$, và $P_R = I^2 R = \frac{B^2 l^2 v^2}{R} = F_{\text{app}} v$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-review-fc10',
            question: String.raw`Viết công thức độ tự cảm $L$ của ống solenoid dài $l$, tiết diện $S$, $N$ vòng (lõi không khí) và suất điện động tự cảm $\varepsilon_{tc}$.`,
            answer: String.raw`$L = \mu_0 \frac{N^2}{l} S = \mu_0 n^2 V$ (đơn vị $\text{H}$); $\varepsilon_{tc} = -L\frac{di}{dt}$. Khi dòng đạt cực đại ổn định ($\frac{di}{dt} = 0$) thì $\varepsilon_{tc} = 0$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-review-fc11',
            question: String.raw`Trong mạch $RL$ nối tiếp nguồn $\mathcal{E}$, viết $i(t)$ và $|\varepsilon_{tc}(t)|$ khi (a) đóng khóa $K$ và (b) ngắt khóa $K$ (với $\tau_L = L/R$).`,
            answer: String.raw`(a) Đóng K: $i(t) = \frac{\mathcal{E}}{R}(1 - e^{-t/\tau_L})$, $|\varepsilon_{tc}(t)| = \mathcal{E} e^{-t/\tau_L}$. (b) Ngắt K: $i(t) = \frac{\mathcal{E}}{R} e^{-t/\tau_L}$, $|\varepsilon_{tc}(t)| = \mathcal{E} e^{-t/\tau_L}$.`,
            tag: 'Mạch RL',
          },
          {
            id: 'phy00002-review-fc12',
            question: String.raw`Viết công thức năng lượng từ trường $W_m$ trong cuộn cảm và mật độ năng lượng từ trường $w_m$ trong không gian có từ trường $B$.`,
            answer: String.raw`$W_m = \frac{1}{2} L i^2$ ($\text{J}$) và $w_m = \frac{B^2}{2\mu_0}$ ($\text{J/m}^3$). Với ống solenoid đều thể tích $V$: $W_m = w_m V = \frac{B^2}{2\mu_0} S l$.`,
            tag: 'Năng lượng',
          },
        ],
      },

      // =====================================================================
      // TOPIC 3 — Chắt lọc Bài tập trọng tâm Chương 5: Giao thoa ánh sáng
      // =====================================================================
      {
        id: 'PHY00002-review-t3',
        title:
          'Chắt lọc Bài tập trọng tâm Chương 5 — Giao thoa ánh sáng',
        summary:
          'Chắt lọc 7 bài tập trọng tâm nhất từ Chương 5 (BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2, tr. 23–24, loại bỏ Bài 13 "Không làm") phủ trọn Câu 3 Đề thi Cuối kỳ HCMUS (2.0–3.0 điểm): hai khe Young (khoảng vân, phân loại bậc vân, đếm vân trong góc θ), bản mỏng chống phản xạ (2 lần đảo pha), bản mỏng 2 bước sóng (đối chiếu 1 vs 2 lần đảo pha), nêm không khí và vân tròn Newton đổ chất lỏng.',
        keywords: [
          'chắt lọc bài tập chương 5',
          'giao thoa ánh sáng',
          'hai khe Young',
          'khoảng vân',
          'đảo pha phản xạ',
          'bản mỏng song song',
          'chống phản xạ',
          'nêm không khí',
          'vân tròn Newton',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Danh mục 7 bài chắt lọc Chương 5 & Cảnh báo lỗi in đáp số trong sách bài tập',
            content: String.raw`Từ 14 bài tập Chương 5 (tr. 23–24; trong đó **Bài 5.13** được sách ghi rõ *"(Không làm)"* nên loại bỏ), 7 bài tiêu biểu nhất cho mọi dạng Câu 3 Đề thi CK được chọn gồm: **Bài 5.2, Bài 5.3, Bài 5.6, Bài 5.8, Bài 5.14, Bài 5.10 và Bài 5.9**.

**Lưu ý đính chính quan trọng khi tự làm thêm các bài còn lại trong sách:**
- **Bài 5.7 (tr. 23 — lớp polymer chống phản xạ radar):** Với $\lambda = 3\ \text{cm}$, $n = 1.5$, $n' > 1.5$ (2 lần đảo pha $\pi$), bề dày tối thiểu đúng phải là $t_{\min} = \frac{\lambda}{4n} = \frac{30\ \text{mm}}{4\times 1.5} = 5.0\ \text{mm}$ (sách in nhầm đáp số là **"5,4 mm"**, vốn tương ứng với $n = 1.4$ ở đề gốc!).
- **Bài 5.4 (tr. 23 — 28 vân sáng trên $1\ \text{cm}$):** Sách có gợi ý riêng xem mỗi vân sáng chiếm đúng $1$ khoảng vân nên tính $i = 1\ \text{cm}/28 \implies l \approx 4.95\ \text{mm}$; còn trong **Đề thi CK HCMUS** khi nói *"khoảng cách giữa $N$ vân sáng liên tiếp là $L$"* (tính từ tâm vân thứ nhất đến tâm vân thứ $N$), luôn dùng $(N - 1) i = L$!`,
          },
          {
            type: 'table',
            title: 'Hệ thống công thức cốt lõi Chương 5 (chuẩn ký hiệu l, D, t, k của Slide HCMUS)',
            headers: ['Hệ giao thoa', 'Hiệu quang lộ & Điều kiện vân', 'Công thức tính nhanh & Lưu ý bẫy'],
            rows: [
              [
                String.raw`Hai khe Young (khoảng cách 2 khe $l$, màn $D$)`,
                String.raw`$\Delta L = l\sin\theta \approx l\frac{y}{D}$; sáng: $y_s = k i$; tối: $y_t = \left(k + \frac{1}{2}\right)i$`,
                String.raw`$i = \frac{\lambda D}{l}$; $k = 0$ là vân tối bậc 1 ($0.5i$), $k = 1$ là vân tối bậc 2 ($1.5i$)! Đếm vân trong $-\theta_0 < \theta < \theta_0$: $|k| < \frac{l\sin\theta_0}{\lambda} \implies N_s = 2k_{\max} + 1$`,
              ],
              [
                String.raw`Bản mỏng chiếu thẳng góc: **1 lần đảo pha** ($n_1 < n_2 > n_3$)`,
                String.raw`$\Delta L = 2 n t - \frac{\lambda}{2}$ (vd: không khí–dầu–nước, bong bóng xà phòng)`,
                String.raw`Cực đại (phản xạ mạnh): $2 n t = \left(k + \frac{1}{2}\right)\lambda$; cực tiểu (triệt tiêu): $2 n t = k\lambda$ ($k = 0, 1, 2,\dots$)`,
              ],
              [
                String.raw`Bản mỏng chiếu thẳng góc: **2 lần đảo pha** ($n_1 < n_2 < n_3$)`,
                String.raw`$\Delta L = 2 n t$ (vd: không khí–$\text{MgF}$–thủy tinh, lớp chống phản xạ)`,
                String.raw`Cực đại (phản xạ mạnh): $2 n t = k\lambda$; cực tiểu (chống phản xạ): $2 n t = \left(k + \frac{1}{2}\right)\lambda \implies t_{\min} = \frac{\lambda}{4n}$`,
              ],
              [
                'Nêm không khí (tia phản xạ thẳng góc)',
                String.raw`$\Delta L = 2 t + \frac{\lambda}{2}$ (đảo pha ở mặt dưới thủy tinh)`,
                String.raw`Vân tối: $t_t = k\frac{\lambda}{2}$ ($k = 0$ tại mép tiếp xúc!); vân sáng: $t_s = \left(k + \frac{1}{2}\right)\frac{\lambda}{2}$. Có $N$ vân tối kể cả mép $\implies k_{\max} = N - 1$`,
              ],
              [
                String.raw`Vân tròn Newton (tâm là vân tối $k = 0$)`,
                String.raw`Không khí: $r_t = \sqrt{k R \lambda}$, $r_s = \sqrt{\left(k + \frac{1}{2}\right) R \lambda}$`,
                String.raw`Khi đổ chất lỏng chiết suất $n$ vào khe: $r_k' = \frac{r_k}{\sqrt{n}} \implies n = \left(\frac{r_k}{r_k'}\right)^2 = \left(\frac{D_k}{D_k'}\right)^2$`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ giao thoa bản mỏng chế độ 2 lần đảo pha cho lớp phủ chống phản xạ với chiết suất tăng dần n1 nhỏ hơn n2 nhỏ hơn n3',
            title: String.raw`Sơ đồ trọng tâm 1 (Ch.5) — Giao thoa bản mỏng chống phản xạ ($2$ lần đảo pha)`,
            caption: String.raw`Luôn kiểm tra bậc thang chiết suất $n_1 \mid n_2 \mid n_3$ trước khi viết công thức: với $n_1 < n_2 < n_3$, cả hai mặt đều đảo pha $\pi$ nên $\Delta L = 2n_2 t$ và $t_{\min} = \frac{\lambda}{4n_2}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-newton-rings.svg',
            alt: 'Sơ đồ mặt cắt và hình chiếu hệ vân tròn đồng tâm Newton với tâm tối và bán kính tăng theo căn bậc hai của k',
            title: String.raw`Sơ đồ trọng tâm 2 (Ch.5) — Hệ vân tròn Newton & Quy luật bán kính $r_k \propto \sqrt{k}$`,
            caption: String.raw`Tâm tiếp xúc là vân tối $k = 0$; khi đổ chất lỏng chiết suất $n < n_g$ vào khe không khí, đường kính các vòng giảm đi $\sqrt{n}$ lần.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc "Bậc thang chiết suất" không bao giờ nhầm công thức bản mỏng',
              content: String.raw`Đừng bao giờ học vẹt công thức bản mỏng vì chỉ cần đổi đế thủy tinh sang không khí là cực đại và cực tiểu lập tức **hoán đổi vị trí cho nhau**! Hãy luôn vẽ nhanh 3 tầng chiết suất $n_1 \mid n_2 \mid n_3$ và áp dụng đúng một nguyên tắc duy nhất: **Ánh sáng đi từ môi trường chiết suất nhỏ ($n_{\text{in}}$) phản xạ trên bề mặt môi trường chiết suất lớn hơn ($n_{\text{ref}} > n_{\text{in}}$) thì bị đảo pha $\pi$ (cộng thêm $\lambda/2$ vào quang lộ); ngược lại thì không đảo pha.**
- Nếu chiết suất tăng đều $n_1 < n_2 < n_3$ (bậc thang đi lên): cả 2 tia cùng cộng $\lambda/2$ $\implies$ **triệt tiêu** $\implies \Delta L = 2n_2 t$.
- Nếu màng ở giữa có chiết suất lớn nhất $n_1 < n_2 > n_3$ (đỉnh nhọn): chỉ tia 1 cộng $\lambda/2$ $\implies \Delta L = 2n_2 t - \frac{\lambda}{2}$.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất tỉ số chiết suất chất lỏng trong thí nghiệm vân tròn Newton',
              formula: String.raw`\begin{aligned}
(n_0 = 1):\quad 2 t_k &= k\lambda, \quad r_k^2 \approx 2 R t_k \implies r_k^2 = k R \lambda \\
(n > 1):\quad 2 n t_k' &= k\lambda \implies r_k'^2 = \frac{k R \lambda}{n} \implies n = \left(\frac{r_k}{r_k'}\right)^2 = \left(\frac{D_k}{D_k'}\right)^2
\end{aligned}`,
              condition: String.raw`Dòng trên là môi trường không khí ($n_0 = 1$), dòng dưới là khi đổ chất lỏng chiết suất $n$. Hệ thức đúng cho cả vân tối lẫn vân sáng thứ $k$ miễn là $n < n_g$ (chiết suất thủy tinh $n_g$, để tâm tiếp xúc vẫn giữ nguyên tính chất đảo pha ở mặt dưới).`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề hỏi vị trí $y$ trên màn Young là vân sáng hay tối bậc mấy`,
              method: String.raw`Tính tỉ số $m = \frac{y}{i}$: nếu $m$ là số nguyên $k \implies$ vân sáng bậc $k$; nếu $m$ là số bán nguyên $k + 0.5$ ($k \in \mathbb{N}$) $\implies$ **vân tối bậc $(k+1)$** (vd: $1.5 \to$ vân tối bậc $2$!).`,
            },
            {
              signal: String.raw`Đề hỏi số vân sáng trong khoảng góc $-\theta_0 < \theta < +\theta_0$ (góc lớn không dùng $\tan\theta$)`,
              method: String.raw`Dùng điều kiện chính xác $l\sin\theta = k\lambda \implies |k| < \frac{l\sin\theta_0}{\lambda}$, lấy phần nguyên $k_{\max}$ rồi tính $N_s = 2 k_{\max} + 1$ (đừng quên $+1$ cho vân sáng trung tâm $k = 0$!).`,
            },
            {
              signal: String.raw`Đề cho bản mỏng dày $t$ (chưa biết) phản xạ mạnh/yếu ở 2 bước sóng $\lambda_1, \lambda_2$`,
              method: String.raw`Xác định số lần đảo pha trước $\to$ viết 2 phương trình cho $2nt$ $\to$ lập tỉ số $\frac{\lambda_1}{\lambda_2}$ để tìm cặp số nguyên nhỏ nhất $(k_1, k_2)$ $\to$ thế ngược tìm $t$.`,
            },
            {
              signal: String.raw`Đề cho nêm không khí có $N$ vân tối (kể cả mép) và hỏi đường kính sợi dây chêm $d$`,
              method: String.raw`Mép tiếp xúc ($t = 0$) luôn là vân tối thứ nhất ứng với $k = 0$, nên vân tối thứ $N$ tại vị trí chêm ứng với $k = N - 1 \implies d = (N - 1)\frac{\lambda}{2}$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-review-ex15',
            title: 'Bài 5.2 (tr. 23) — Hai khe Young: tìm khoảng cách D và đếm vân sáng theo góc θ',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 2]**
Chiếu một chùm sáng có bước sóng $460\ \text{nm}$ vào hai khe cách nhau $0.3\ \text{mm}$.
(a) Tính khoảng cách cần thiết từ hai khe đến màn quan sát để vân tối bậc 1 và bậc 2 cách nhau $4\ \text{mm}$.
(b) Có bao nhiêu vân sáng quan sát được trong khoảng góc $-10^\circ < \theta < +10^\circ$?`,
            problemFigure: {
              src: '/figures/phy00002/c5-young-double-slit.svg',
              alt: 'Sơ đồ thí nghiệm giao thoa qua hai khe Young với khoảng cách hai khe, màn quan sát và góc nhìn theta',
              title: String.raw`Sơ đồ giao thoa qua hai khe Young (Bài 5.2)`,
              caption: String.raw`Minh họa khoảng cách hai khe, khoảng cách từ hai khe đến màn $D$, góc quan sát $\theta$ và sự phân bố đều của các vân sáng–tối trên màn.`,
            },
            thinkingSteps: [
              String.raw`Vân tối bậc 1 và vân tối bậc 2 nằm liên tiếp nhau ở cùng một phía nên khoảng cách giữa chúng chính bằng một khoảng vân: $i = y_{t2} - y_{t1} = 4\ \text{mm}$. Từ $i = \frac{\lambda D}{l}$ rút ra ngay $D = \frac{i l}{\lambda}$.`,
              String.raw`Ở câu (b), góc $\theta = 10^\circ$ không quá bé nên dùng điều kiện giao thoa cực đại chính xác $l\sin\theta = k\lambda$ để chặn giá trị nguyên của $k$, sau đó tính tổng số vân $N_s = 2k_{\max} + 1$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Tính khoảng cách D từ hai khe đến màn',
                formula: String.raw`\begin{aligned}
\lambda &= 460\ \text{nm} = 4.60\times 10^{-7}\ \text{m}, \quad l = 0.3\ \text{mm} = 3.0\times 10^{-4}\ \text{m}, \quad i = 4\ \text{mm} = 4.0\times 10^{-3}\ \text{m} \\
i &= \frac{\lambda D}{l} \implies D = \frac{i l}{\lambda} = \frac{4.0\times 10^{-3} \times 3.0\times 10^{-4}}{4.60\times 10^{-7}} \approx 2.61\ \text{m}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Đếm số vân sáng trong khoảng góc (-10°, +10°)',
                formula: String.raw`\begin{aligned}
l\sin\theta &= k\lambda \implies \sin\theta = \frac{k\lambda}{l} \\
-10^\circ < \theta < +10^\circ &\implies -\sin 10^\circ < \frac{k\lambda}{l} < +\sin 10^\circ \\
|k| &< \frac{l\sin 10^\circ}{\lambda} = \frac{3.0\times 10^{-4} \times \sin 10^\circ}{4.60\times 10^{-7}} \approx 113.25 \\
\implies k &\in \{-113, \dots, 0, \dots, +113\} \implies N_s = 2(113) + 1 = 227
\end{aligned}`,
                condition: String.raw`Khớp 100% đáp số in trong sách: (a) $D \approx 2.61\ \text{m}$; (b) $N_s = 227$ vân sáng (kể cả vân sáng trung tâm $k = 0$).`,
              },
            ],
            pitfalls: [
              String.raw`Quên cộng $1$ cho vân sáng trung tâm $k = 0$ (ghi nhầm $2 \times 113 = 226$!).`,
              String.raw`Để máy tính ở chế độ ` + '`RAD`' + String.raw` thay vì ` + '`DEG`' + String.raw` khi bấm $\sin 10^\circ$.`,
            ],
          },
          {
            id: 'phy00002-review-ex16',
            title: 'Bài 5.3 (tr. 23) — Tính bước sóng, tần số và định danh bậc vân sáng/tối',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 3]**
Một chùm sáng đơn sắc chiếu vào hai khe hẹp cách nhau $0.048\ \text{mm}$. Hai vân sáng liên tiếp trên màn quan sát đặt cách hai khe $5\ \text{m}$ là $6.5\ \text{cm}$ gần tâm của nền giao thoa.
(a) Tính bước sóng và tần số của ánh sáng.
(b) Tại vị trí cách vân sáng trung tâm $9.8\ \text{cm}$ là vân sáng hay tối? Bậc mấy?`,
            problemFigure: {
              src: '/figures/phy00002/c5-young-double-slit.svg',
              alt: 'Sơ đồ hai khe Young và vị trí các vân sáng, vân tối đối xứng quanh vân sáng trung tâm trên màn quan sát',
              title: String.raw`Hệ vân giao thoa hai khe Young (Bài 5.3)`,
              caption: String.raw`Mối liên hệ giữa khoảng vân $i = \frac{\lambda D}{l}$ và vị trí tọa độ $y$ của các vân sáng, vân tối tính từ vân sáng trung tâm.`,
            },
            thinkingSteps: [
              String.raw`Khoảng cách giữa hai vân sáng liên tiếp là khoảng vân $i = 6.5\ \text{cm} = 0.065\ \text{m}$. Từ $i = \frac{\lambda D}{l}$ tính ngay $\lambda = \frac{i l}{D}$, rồi tính tần số $f = \frac{c}{\lambda}$ với $c = 3\times 10^8\ \text{m/s}$.`,
              String.raw`Ở câu (b), lập tỉ số $\frac{y}{i} = \frac{9.8}{6.5} \approx 1.508 \approx 1.5 = 1 + \frac{1}{2}$. Vì kết quả là số bán nguyên ứng với $k = 1$, theo quy ước bài giảng HCMUS ($y_t = (k + 0.5)i$, $k = 0, 1, 2,\dots$), đây là **vân tối bậc 2**!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Bước sóng λ và tần số f của ánh sáng',
                formula: String.raw`\begin{aligned}
l &= 0.048\ \text{mm} = 4.8\times 10^{-5}\ \text{m}, \quad D = 5\ \text{m}, \quad i = 6.5\ \text{cm} = 6.5\times 10^{-2}\ \text{m} \\
\lambda &= \frac{i l}{D} = \frac{6.5\times 10^{-2} \times 4.8\times 10^{-5}}{5} = 6.24\times 10^{-7}\ \text{m} = 624\ \text{nm} \\
f &= \frac{c}{\lambda} = \frac{3.0\times 10^8}{6.24\times 10^{-7}} \approx 4.81\times 10^{14}\ \text{Hz}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Định danh vân tại y = 9.8 cm',
                formula: String.raw`\begin{aligned}
\frac{y}{i} &= \frac{9.8\ \text{cm}}{6.5\ \text{cm}} \approx 1.508 \approx 1.5 = 1 + \frac{1}{2}
\end{aligned}`,
                condition: String.raw`Vì $y \approx \left(1 + \frac{1}{2}\right)i$, vị trí này là **vân tối bậc 2** (tức vân tối thứ hai kể từ vân sáng trung tâm: $0.5i$ là bậc 1, $1.5i$ là bậc 2). Khớp 100% đáp số sách: (a) $\lambda = 624\ \text{nm}$, $f \approx 4.8\times 10^{14}\ \text{Hz}$; (b) Vân tối, bậc 2.`,
              },
            ],
            pitfalls: [
              String.raw`Thấy $1 + \frac{1}{2}$ với $k = 1$ rồi kết luận nhầm là "vân tối bậc 1" (sai! $k = 0 \leftrightarrow 0.5i$ mới là vân tối bậc 1, $k = 1 \leftrightarrow 1.5i$ là vân tối bậc 2!).`,
              String.raw`Đổi sai $0.048\ \text{mm}$ thành $4.8\times 10^{-4}\ \text{m}$ (đúng là $4.8\times 10^{-5}\ \text{m}$).`,
            ],
          },
          {
            id: 'phy00002-review-ex17',
            title: 'Bài 5.6 (tr. 23) — Lớp phủ chống phản xạ MgF trên thủy tinh (2 lần đảo pha)',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 6]**
Một lớp $\text{MgF}$ mỏng (chiết suất $n = 1.38$) phủ lên bản thủy tinh (chiết suất $n' = 1.61$).
(a) Tính bề dày nhỏ nhất của lớp $\text{MgF}$ để các tia phản xạ của ánh sáng có bước sóng $595\ \text{nm}$ triệt tiêu nhau. Biết rằng ánh sáng được chiếu thẳng góc với lớp $\text{MgF}$.
(b) Nếu muốn triệt tiêu ánh sáng phản xạ có tần số cao hơn thì bề dày của lớp $\text{MgF}$ phải mỏng hơn hay dày hơn?`,
            problemFigure: {
              src: '/figures/phy00002/c5-thin-film-2shifts.svg',
              alt: 'Sơ đồ giao thoa phản xạ của lớp phủ mỏng MgF trên bản thủy tinh trong không khí',
              title: String.raw`Cấu hình $3$ môi trường của lớp phủ mỏng $\text{MgF}$ (Bài 5.6)`,
              caption: String.raw`Sơ đồ lớp mỏng $\text{MgF}$ ($n = 1.38$) phủ lên bản thủy tinh ($n' = 1.61$) trong không khí khi chiếu ánh sáng đơn sắc thẳng góc.`,
            },
            thinkingSteps: [
              String.raw`Kiểm tra bậc thang chiết suất: không khí ($n_0 = 1$) $< \text{MgF}$ ($n = 1.38$) $<$ thủy tinh ($n' = 1.61$). Cả hai tia phản xạ ở mặt trên và mặt dưới đều phản xạ lên môi trường chiết suất lớn hơn nên **cả hai đều đảo pha $\pi$** ($\lambda/2$).`,
              String.raw`Hiệu quang lộ của hai tia phản xạ là $\Delta L = L_2 - L_1 = (L_0 + 2nt + \lambda/2) - (L_0 + \lambda/2) = 2nt$. Để triệt tiêu phản xạ (giao thoa cực tiểu): $2nt = (k + \frac{1}{2})\lambda$, bề dày nhỏ nhất ứng với $k = 0 \implies t_{\min} = \frac{\lambda}{4n}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Hiệu quang lộ và bề dày tối thiểu chống phản xạ',
                formula: String.raw`\begin{aligned}
n_0 = 1 &< n = 1.38 < n' = 1.61 \implies \Delta\varphi_1 = \Delta\varphi_2 = \pi \\
\Delta L &= L_2 - L_1 = \left(L_0 + 2nt + \frac{\lambda}{2}\right) - \left(L_0 + \frac{\lambda}{2}\right) = 2nt \\
2nt &= \left(k + \frac{1}{2}\right)\lambda \qquad (k = 0, 1, 2, \dots) \\
k = 0 &\implies t_{\min} = \frac{\lambda}{4n} = \frac{595}{4\times 1.38} \approx 107.8\ \text{nm} \approx 108\ \text{nm}
\end{aligned}`,
                condition: String.raw`Vì cả hai tia phản xạ đều bị đảo pha $\pi$, điều kiện triệt tiêu phản xạ (cực tiểu) là $2nt = \left(k + \frac{1}{2}\right)\lambda$, cho bề dày tối thiểu $t_{\min} \approx 108\ \text{nm}$ (khớp đáp số sách).`,
              },
              {
                type: 'text',
                title: '2. Câu (b) — Ảnh hưởng khi tăng tần số ánh sáng',
                content: String.raw`Vì bước sóng liên hệ với tần số qua $\lambda = \frac{c}{f}$, khi ánh sáng có **tần số $f$ cao hơn** thì **bước sóng $\lambda$ ngắn hơn**. Từ công thức $t_{\min} = \frac{\lambda}{4n} = \frac{c}{4 n f}$, để triệt tiêu phản xạ cho ánh sáng có tần số cao hơn thì lớp $\text{MgF}$ phải **mỏng hơn**.`,
              },
            ],
            pitfalls: [
              String.raw`Quên xét đảo pha tại mặt dưới $\text{MgF}$–thủy tinh nên viết nhầm $\Delta L = 2nt - \lambda/2$ rồi suy ra $t_{\min} = \frac{\lambda}{2n} \approx 216\ \text{nm}$ (sai gấp đôi!).`,
            ],
          },
          {
            id: 'phy00002-review-ex18',
            title: 'Bài 5.8 (tr. 23–24) — Lớp dầu trên tảng đá ẩm ướt (2 lần đảo pha, 2 bước sóng)',
            difficulty: 'hard',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 8]**
Một lớp dầu mỏng ($n = 1.25$) nằm trên một tảng đá ẩm ướt (lớp nước có chiết suất $n_w = 1.33$). Khi nhìn thẳng góc xuống tảng đá, lớp dầu phản xạ mạnh nhất đối với ánh sáng màu đỏ tại bước sóng $640\ \text{nm}$ và không phản xạ ánh sáng màu xanh tại bước sóng $512\ \text{nm}$. Hỏi lớp dầu dày bao nhiêu?`,
            problemFigure: {
              src: '/figures/phy00002/c5-thin-film-2shifts.svg',
              alt: 'Sơ đồ giao thoa phản xạ của lớp dầu mỏng nằm trên lớp nước trong không khí',
              title: String.raw`Cấu hình $3$ môi trường lớp dầu trên mặt nước (Bài 5.8)`,
              caption: String.raw`Sơ đồ hệ không khí ($n_0 = 1.00$) — lớp dầu mỏng ($n = 1.25$) — lớp nước trên mặt đá ($n_w = 1.33$) dưới ánh sáng chiếu thẳng góc.`,
            },
            thinkingSteps: [
              String.raw`Kiểm tra thứ tự chiết suất: không khí ($1.00$) $<$ dầu ($n = 1.25$) $<$ nước trên tảng đá ẩm ($n_w = 1.33$). Cả hai tia phản xạ đều bị đảo pha $\pi$ nên hiệu quang lộ là $\Delta L = 2 n t$.`,
              String.raw`Viết đồng thời hai điều kiện: phản xạ mạnh (cực đại) ở $\lambda_1 = 640\ \text{nm} \implies 2nt = k_1\lambda_1$ ($k_1 \in \mathbb{Z}^+$); không phản xạ (cực tiểu) ở $\lambda_2 = 512\ \text{nm} \implies 2nt = (k_2 + \frac{1}{2})\lambda_2$ ($k_2 \in \mathbb{N}$).`,
              String.raw`Lập tỉ số khử $2nt$ để tìm cặp số nguyên nhỏ nhất $(k_1, k_2)$ rồi thế ngược tính $t$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Thiết lập hệ phương trình cực đại – cực tiểu',
                formula: String.raw`\begin{aligned}
1 < n = 1.25 &< n_w = 1.33 \implies \Delta L = 2nt \\
\lambda_1 = 640\ \text{nm}:\quad 2nt &= k_1 \lambda_1 \qquad (k_1 = 1, 2, \dots) \\
\lambda_2 = 512\ \text{nm}:\quad 2nt &= \left(k_2 + \frac{1}{2}\right)\lambda_2 \qquad (k_2 = 0, 1, 2, \dots)
\end{aligned}`,
                condition: String.raw`Ứng với điều kiện phản xạ cực đại tại $\lambda_1 = 640\ \text{nm}$ và cực tiểu (triệt tiêu) tại $\lambda_2 = 512\ \text{nm}$.`,
              },
              {
                type: 'formula',
                title: '2. Giải tỉ số nguyên nhỏ nhất và tìm bề dày t',
                formula: String.raw`\begin{aligned}
\frac{k_2 + 1/2}{k_1} &= \frac{\lambda_1}{\lambda_2} = \frac{640}{512} = \frac{5}{4} \iff \frac{2k_2 + 1}{2k_1} = \frac{5}{4} \\
\implies 2k_2 + 1 &= 5, \qquad 2k_1 = 4 \implies k_2 = 2, \quad k_1 = 2 \\
t &= \frac{k_1 \lambda_1}{2n} = \frac{2\times 640}{2\times 1.25} = 512\ \text{nm}
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo bằng $\lambda_2$: $t = \frac{(2 + 0.5)\times 512}{2\times 1.25} = 512\ \text{nm}$. Khớp 100% đáp số sách ($t = 512\ \text{nm}$)!`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm lớp dầu này có chiết suất lớn hơn nước nên dùng sai điều kiện 1 lần đảo pha (đề ghi rõ $n = 1.25 < 1.33$, khác hoàn toàn với Bài 5.14 có $n = 1.45 > 1.33$!).`,
              String.raw`Chọn nhầm $k_1 = 4, 2k_2 + 1 = 5$ do quên nhân cả tử và mẫu vế trái với $2$ khi rút gọn $\frac{k_2 + 0.5}{k_1} = \frac{2k_2 + 1}{2k_1}$.`,
            ],
          },
          {
            id: 'phy00002-review-ex19',
            title: 'Bài 5.14 (tr. 24) — Lớp dầu nổi trên mặt nước (1 lần đảo pha, 2 bước sóng nổi bật)',
            difficulty: 'hard',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 14]**
Một lớp dầu mỏng có chiết suất $1.45$ nổi trên mặt nước (chiết suất nước $n_w = 1.33$). Khi chiếu chùm sáng trắng thẳng góc với lớp dầu thì thấy ánh sáng có bước sóng $700\ \text{nm}$ và $500\ \text{nm}$ nổi bật trong các tia sáng phản xạ. Xác định bề dày của lớp dầu.`,
            problemFigure: {
              src: '/figures/phy00002/c5-thin-film-1shift.svg',
              alt: 'Sơ đồ giao thoa phản xạ của lớp dầu mỏng nổi trên mặt nước trong không khí',
              title: String.raw`Cấu hình $3$ môi trường lớp dầu nổi trên mặt nước (Bài 5.14)`,
              caption: String.raw`Sơ đồ hệ không khí ($n_0 = 1.00$) — lớp dầu mỏng ($n = 1.45$) — nước ($n_w = 1.33$) khi chiếu chùm ánh sáng trắng thẳng góc.`,
            },
            thinkingSteps: [
              String.raw`So sánh ngay với Bài 5.8! Ở đây không khí ($1.00$) $<$ dầu ($n = 1.45$) $>$ nước ($n_w = 1.33$): tia 1 (không khí $\to$ dầu) bị đảo pha $\pi$ ($+\lambda/2$), còn tia 2 (dầu $\to$ nước) **không** đảo pha! Do đó hiệu quang lộ là $\Delta L = 2nt - \frac{\lambda}{2}$.`,
              String.raw`Điều kiện nổi bật (giao thoa cực đại): $\Delta L = k\lambda \iff 2nt = \left(k + \frac{1}{2}\right)\lambda$. Hai bước sóng $\lambda_1 = 700\ \text{nm}$ và $\lambda_2 = 500\ \text{nm}$ cùng thỏa mãn nên lập tỉ số $\frac{k_2 + 1/2}{k_1 + 1/2} = \frac{700}{500} = \frac{7}{5}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Hiệu quang lộ (1 lần đảo pha) và điều kiện cực đại',
                formula: String.raw`\begin{aligned}
1 < n = 1.45 &> n_w = 1.33 \implies \Delta L = 2nt - \frac{\lambda}{2} \\
2nt - \frac{\lambda}{2} &= k\lambda \iff 2nt = \left(k + \frac{1}{2}\right)\lambda \qquad (k = 0, 1, 2, \dots)
\end{aligned}`,
                condition: String.raw`Điều kiện giao thoa cực đại phản xạ khi chỉ có một mặt (không khí–dầu) đảo pha $\pi$.`,
              },
              {
                type: 'formula',
                title: '2. Giải cặp bậc (k₁, k₂) và tính bề dày lớp dầu',
                formula: String.raw`\begin{aligned}
\frac{k_2 + 1/2}{k_1 + 1/2} &= \frac{\lambda_1}{\lambda_2} = \frac{700}{500} = \frac{7}{5} = \frac{3.5}{2.5} \\
\implies k_1 &= 2,\quad k_2 = 3 \\
t &= \frac{(k_1 + 1/2)\lambda_1}{2n} = \frac{2.5\times 700}{2\times 1.45} = \frac{1750}{2.9} \approx 603.4\ \text{nm} \approx 603\ \text{nm}
\end{aligned}`,
                condition: String.raw`Kiểm tra phổ khả kiến ($380$–$760\ \text{nm}$) với $2nt = 1750\ \text{nm}$: $k = 2 \to 700\ \text{nm}$ và $k = 3 \to 500\ \text{nm}$ là hai bước sóng cực đại nổi bật khớp dữ kiện ($k=1 \to 1167\ \text{nm}$ hồng ngoại; $k=4 \to 389\ \text{nm}$ sát biên tím). Khớp 100% đáp số sách ($t = 603\ \text{nm}$).`,
              },
            ],
            pitfalls: [
              String.raw`Quên kiểm tra $n = 1.45 > n_w = 1.33$ nên dùng nhầm $2nt = k\lambda$ (sẽ ra $k_1 = 5, k_2 = 7 \implies t = 1207\ \text{nm}$, sai gấp đôi vì khi đó $k = 6$ lại xuất hiện thêm bước sóng nổi bật $583\ \text{nm}$ nằm giữa $500$ và $700\ \text{nm}$!).`,
            ],
          },
          {
            id: 'phy00002-review-ex20',
            title: 'Bài 5.10 (tr. 24) — Nêm không khí chêm sợi dây: đếm 30 vân tối kể cả mép tiếp xúc',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 10]**
Một nêm không khí được hình thành giữa hai bản thủy tinh cách nhau bằng một sợi dây rất nhỏ có tiết diện tròn. Chiếu ánh sáng có bước sóng $600\ \text{nm}$ theo phương thẳng đứng lên một bản và quan sát nền giao thoa từ bên trên, ta thấy có $30$ vân tối (kể cả vân tối tại mép tiếp xúc). Tính đường kính $d$ của sợi dây.`,
            problemFigure: {
              src: '/figures/phy00002/c5-air-wedge.svg',
              alt: 'Sơ đồ nêm không khí tạo bởi hai bản thủy tinh chêm sợi dây tròn đường kính d ở một đầu cùng các vân tối giao thoa',
              title: String.raw`Cấu hình nêm không khí chêm sợi dây tròn đường kính $d$ (Bài 5.10)`,
              caption: String.raw`Khe không khí giữa hai bản thủy tinh mở rộng từ mép tiếp xúc ($t = 0$, vân tối $k = 0$) đến độ dày đúng bằng đường kính $d$ tại vị trí chêm sợi dây.`,
            },
            thinkingSteps: [
              String.raw`Trong nêm không khí giữa hai bản thủy tinh, ánh sáng phản xạ từ mặt trên (thủy tinh $\to$ không khí) không đảo pha, còn ánh sáng phản xạ từ mặt dưới (không khí $\to$ thủy tinh) đảo pha $\pi$ ($+\lambda/2$). Hiệu quang lộ: $\Delta L = 2t + \frac{\lambda}{2}$.`,
              String.raw`Điều kiện vân tối: $2t + \frac{\lambda}{2} = \left(k + \frac{1}{2}\right)\lambda \iff t_k = k\frac{\lambda}{2}$ với $k = 0, 1, 2,\dots$. Mép tiếp xúc ứng với $k = 0$ ($t = 0$) là vân tối thứ nhất. Do đó $30$ vân tối (kể cả mép) tương ứng $k = 0, 1, \dots, 29$, tức vị trí sợi dây ứng với $k_{\max} = 29$!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Điều kiện vân tối trên nêm không khí và xác định bậc tại sợi dây',
                formula: String.raw`\begin{aligned}
\Delta L &= 2t + \frac{\lambda}{2} = \left(k + \frac{1}{2}\right)\lambda \implies t_k = k\frac{\lambda}{2} \qquad (k = 0, 1, 2, \dots) \\
N_t &= 30 \implies k \in \{0, 1, \dots, 29\} \implies k_{\max} = 30 - 1 = 29
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tính đường kính d của sợi dây chêm',
                formula: String.raw`\begin{aligned}
d &= t_{29} = 29\cdot\frac{\lambda}{2} = 29 \times \frac{600\times 10^{-9}}{2} = 8.7\times 10^{-6}\ \text{m} = 8.7\,\mu\text{m}
\end{aligned}`,
                condition: String.raw`Đường kính sợi dây là $d = 8.7\,\mu\text{m}$, khớp chính xác đáp số sách.`,
              },
            ],
            pitfalls: [
              String.raw`Lấy nhầm $k = 30$ (quên trừ vân tối tại mép $k = 0$) khiến đáp án bị lệch thành $9.0\,\mu\text{m}$!`,
              String.raw`Nhầm $d$ là **bán kính** rồi chia đôi kết quả (bề dày khe không khí tại đầu chêm đúng bằng **đường kính** $d = 2r$ của sợi dây!).`,
            ],
          },
          {
            id: 'phy00002-review-ex21',
            title: 'Bài 5.9 (tr. 24) — Vân tròn Newton khi đổ chất lỏng vào khe không khí',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 5, Bài 9]**
Khi đưa một chất lỏng vào nêm không khí giữa thấu kính và bản phẳng trong dụng cụ vòng Newton thì đường kính vòng tròn thứ 10 thay đổi từ $1.50\ \text{cm}$ đến $1.31\ \text{cm}$. Tìm chiết suất của chất lỏng.`,
            problemFigure: {
              src: '/figures/phy00002/c5-newton-rings.svg',
              alt: 'Sơ đồ dụng cụ vân tròn Newton gồm thấu kính phẳng lồi tiếp xúc bản phẳng và các vòng tròn giao thoa đồng tâm',
              title: String.raw`Dụng cụ vân tròn Newton khi thay môi trường trong khe (Bài 5.9)`,
              caption: String.raw`So sánh hệ vòng tròn đồng tâm quan sát từ phía trên khi khe giữa thấu kính và bản phẳng chứa không khí so với khi lấp đầy chất lỏng chiết suất $n$.`,
            },
            thinkingSteps: [
              String.raw`Bán kính (và đường kính) của vân tròn Newton thứ $k$ trong không khí tỉ lệ với $\sqrt{\lambda}$, còn khi thay không khí bằng chất lỏng chiết suất $n$ thì bước sóng trong chất lỏng giảm còn $\lambda' = \frac{\lambda}{n}$, do đó đường kính vòng giảm đi $\sqrt{n}$ lần: $D_k' = \frac{D_k}{\sqrt{n}}$.`,
              String.raw`Suy ngay ra công thức tỷ số độc lập với $R, \lambda$ và bậc $k$: $n = \left(\frac{D_k}{D_k'}\right)^2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Thiết lập tỉ số đường kính và tính chiết suất n của chất lỏng',
                formula: String.raw`\begin{aligned}
(n_0 = 1):\quad D_{k,t} &= 2\sqrt{k R \lambda}, \qquad D_{k,s} = 2\sqrt{\left(k + \frac{1}{2}\right) R \lambda} \\
(n > 1):\quad D_k' &= \frac{D_k}{\sqrt{n}} \\
\implies n &= \left(\frac{D_{10}}{D_{10}'}\right)^2 = \left(\frac{1.50}{1.31}\right)^2 \approx 1.311 \approx 1.31
\end{aligned}`,
                condition: String.raw`Chiết suất chất lỏng là $n \approx 1.31$, khớp chính xác đáp số sách. Công thức $n = (D_k / D_k')^2$ đúng như nhau cho cả vòng tối lẫn vòng sáng thứ 10 (miễn chiết suất chất lỏng $n < n_g$ của thủy tinh).`,
              },
            ],
            pitfalls: [
              String.raw`Quên bình phương tỉ số (tính nhầm $n = \frac{1.50}{1.31} \approx 1.15$ thay vì $\left(\frac{1.50}{1.31}\right)^2 \approx 1.31$!).`,
              String.raw`Lấy ngược tỉ số thành $\left(\frac{1.31}{1.50}\right)^2 < 1$ (vi phạm quy luật vật lý: chiết suất chất lỏng luôn lớn hơn $1$!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Trong giao thoa hai khe Young: $y_t = (k + 0.5)i$ với $k = 0$ là **vân tối bậc 1**, $k = 1$ là **vân tối bậc 2**.`,
          String.raw`Trong mọi bài bản mỏng: LUÔN vẽ 3 tầng chiết suất $n_1 \mid n_2 \mid n_3$ để đếm số lần đảo pha $\pi$ ($1$ lần $\implies \Delta L = 2nt - \lambda/2$; $2$ lần $\implies \Delta L = 2nt$).`,
          String.raw`Nhớ dải bước sóng ánh sáng nhìn thấy chuẩn HCMUS: $380\ \text{nm} \le \lambda \le 760\ \text{nm}$ (tức $0.38\,\mu\text{m} \le \lambda \le 0.76\,\mu\text{m}$).`,
          String.raw`Trong nêm không khí và vân tròn Newton (tia phản xạ): mép tiếp xúc / tâm luôn là **vân tối $k = 0$**; đếm $N$ vân tối kể cả mép thì $k_{\max} = N - 1$.`,
          String.raw`Khi đổ chất lỏng chiết suất $n$ vào hệ vân tròn Newton, bán kính/đường kính co nhỏ theo $D' = D/\sqrt{n} \implies n = (D/D')^2 > 1$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-review-fc13',
            question: String.raw`Viết công thức khoảng vân $i$, vị trí vân sáng, vân tối và điều kiện đếm số vân sáng trong khoảng góc $-\theta_0 < \theta < +\theta_0$ ở thí nghiệm Young.`,
            answer: String.raw`$i = \frac{\lambda D}{l}$, $y_s = k i$, $y_t = (k + \frac{1}{2})i$ ($k = 0, 1, 2,\dots$, với $k=0$ là vân tối bậc 1). Số vân sáng trong $(-\theta_0, +\theta_0)$: tìm số nguyên lớn nhất $k_{\max} < \frac{l\sin\theta_0}{\lambda}$, suy ra $N_s = 2k_{\max} + 1$.`,
            tag: 'Young',
          },
          {
            id: 'phy00002-review-fc14',
            question: String.raw`Khi nào ánh sáng phản xạ trên mặt phân cách giữa hai môi trường bị đảo pha $\pi$ (tăng quang lộ thêm $\lambda/2$)?`,
            answer: String.raw`Chỉ khi ánh sáng đi từ môi trường chiết suất nhỏ ($n_{\text{in}}$) gặp bề mặt môi trường chiết suất **lớn hơn** ($n_{\text{in}} < n_{\text{ref}}$). Phản xạ từ môi trường chiết suất lớn sang nhỏ ($n_{\text{in}} > n_{\text{ref}}$) **không** đảo pha.`,
            tag: 'Nguyên tắc vàng',
          },
          {
            id: 'phy00002-review-fc15',
            question: String.raw`So sánh điều kiện giao thoa cực đại và cực tiểu (chiếu thẳng góc) giữa 2 trường hợp bản mỏng: (1) $n_1 < n_2 < n_3$ và (2) $n_1 < n_2 > n_3$.`,
            answer: String.raw`(1) $n_1 < n_2 < n_3$ (2 lần đảo pha, $\Delta L = 2n_2 t$): cực đại $2n_2 t = k\lambda$, cực tiểu $2n_2 t = (k + \frac{1}{2})\lambda$. (2) $n_1 < n_2 > n_3$ (1 lần đảo pha, $\Delta L = 2n_2 t - \frac{\lambda}{2}$): cực đại $2n_2 t = (k + \frac{1}{2})\lambda$, cực tiểu $2n_2 t = k\lambda$.`,
            tag: 'Bản mỏng',
          },
          {
            id: 'phy00002-review-fc16',
            question: String.raw`Bề dày tối thiểu $t_{\min}$ của một lớp phủ chống phản xạ chiết suất $n$ phủ lên thấu kính chiết suất $n' > n$ là bao nhiêu?`,
            answer: String.raw`Vì $1 < n < n'$ (2 lần đảo pha), điều kiện triệt tiêu phản xạ là $2nt = (k + \frac{1}{2})\lambda$. Ứng với $k = 0$: $t_{\min} = \frac{\lambda}{4n}$.`,
            tag: 'Chống phản xạ',
          },
          {
            id: 'phy00002-review-fc17',
            question: String.raw`Tại mép tiếp xúc của nêm không khí (hoặc tâm tiếp xúc của hệ vân tròn Newton) quan sát bằng tia phản xạ là vân sáng hay vân tối? Vì sao?`,
            answer: String.raw`Là **vân tối** ($k = 0$). Tại điểm tiếp xúc bề dày $t = 0$, nhưng tia phản xạ ở mặt thủy tinh dưới bị đảo pha $\pi$ còn tia ở mặt trên không đảo pha nên hiệu quang lộ $\Delta L = \lambda/2 \implies$ giao thoa cực tiểu.`,
            tag: 'Nêm & Newton',
          },
          {
            id: 'phy00002-review-fc18',
            question: String.raw`Viết công thức bán kính vân tối và vân sáng thứ $k$ trong hệ vân tròn Newton (môi trường không khí và môi trường chất lỏng chiết suất $n$).`,
            answer: String.raw`Không khí: $r_t = \sqrt{k R \lambda}$, $r_s = \sqrt{(k + \frac{1}{2}) R \lambda}$ ($k = 0, 1, 2,\dots$). Khi đổ chất lỏng chiết suất $n$ ($n < n_g$ của thủy tinh): chia $\lambda$ cho $n$, tức $r' = \frac{r}{\sqrt{n}} \implies n = \left(\frac{D}{D'}\right)^2$.`,
            tag: 'Vân Newton',
          },
        ],
      },

      // =====================================================================
      // TOPIC 4 — Chắt lọc Bài tập trọng tâm Chương 6: Nhiễu xạ & Bảng Vàng CK
      // =====================================================================
      {
        id: 'PHY00002-review-t4',
        title:
          'Chắt lọc Bài tập trọng tâm Chương 6 — Nhiễu xạ ánh sáng & Bảng Hằng số / Công thức Vàng CK',
        summary:
          'Chắt lọc 6 bài tập trọng tâm từ toàn bộ 8 bài Chương 6 (BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2, tr. 25) bao phủ cả Nhiễu xạ Fresnel qua lỗ tròn (Bài 6.1, 6.2, 6.4) lẫn Nhiễu xạ Fraunhofer qua một khe hẹp (Bài 6.6, 6.7 — trùng nguyên văn Đề CK 29/06/2023!, Bài 6.8), bổ sung công thức Cách tử nhiễu xạ từ đề thi CK 2018–2025 cùng Bảng Hằng số SI & Quy đổi đơn vị Vàng cho 2 tờ A4 chép tay.',
        keywords: [
          'chắt lọc bài tập chương 6',
          'nhiễu xạ ánh sáng',
          'đới cầu Fresnel',
          'lỗ tròn',
          'nhiễu xạ một khe',
          'bề rộng cực đại trung tâm',
          'cách tử nhiễu xạ',
          'bảng hằng số SI',
          'quy đổi đơn vị',
          'công thức vàng CK',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Danh mục 6 bài chắt lọc Chương 6, đính chính lỗi sách & bổ sung Cách tử từ đề CK',
            content: String.raw`Chương 6 trong *BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2* (tr. 25) gồm tất cả 8 bài (Bài 1–4: Nhiễu xạ Fresnel qua lỗ tròn; Bài 5–8: Nhiễu xạ Fraunhofer qua 1 khe hẹp). 6 bài cốt lõi được chắt lọc gồm: **Bài 6.1, Bài 6.2, Bài 6.4, Bài 6.6, Bài 6.7 và Bài 6.8**.

**Đính chính minh bạch các lỗi in trong sách (tr. 25):**
- **Bài 6.5:** Với số liệu in trong sách ($a = 0.3\ \text{mm}$, $D = 2.06\ \text{m}$, khoảng cách giữa hai cực tiểu bậc 1 là $\Delta y = 4.1\ \text{mm}$), tính trực tiếp cho $\lambda = \frac{\Delta y \cdot a}{2 D} = \frac{4.1\times 10^{-3}\times 0.3\times 10^{-3}}{2\times 2.06} \approx 298.5\ \text{nm}$ (vùng tử ngoại!), trong khi đáp số in là **"547 nm"** (vốn tương ứng với $a = 0.55\ \text{mm}$ trong sách gốc tiếng Anh!).
- **Bài 6.3(b):** Đáp số in nhầm ký hiệu thành $r_a = \sqrt{2\lambda D}$ (đúng ký hiệu phải là $r_b = \sqrt{2\lambda D}$).
- **Cách tử nhiễu xạ (đề thi CK 2018–2025):** Sách bài tập Ch.6 không có bài cách tử nhưng đề CK 2018–2019, 2024 HK2 và 2025 HK1 có ra dạng $d\sin\theta = k\lambda$ và số cực đại chính tối đa trên màn phẳng từ điều kiện nghiêm ngặt $|k| < d/\lambda$ ($k_{\max} = \lceil d/\lambda \rceil - 1$, trùng $\lfloor d/\lambda \rfloor$ khi $d/\lambda \notin \mathbb{Z}$, $N_{\max} = 2k_{\max} + 1$) — đã tích hợp đầy đủ vào bảng công thức & flashcard bên dưới!`,
          },
          {
            type: 'table',
            title: 'Hệ thống công thức cốt lõi Chương 6 — Nhiễu xạ Fresnel, Một khe hẹp & Cách tử',
            headers: ['Dạng nhiễu xạ', 'Công thức định lượng chính', 'Quy tắc cực đại / cực tiểu & Bẫy thi'],
            rows: [
              [
                'Nhiễu xạ Fresnel qua lỗ tròn (nguồn điểm)',
                String.raw`Số đới cầu Fresnel: $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$`,
                String.raw`$k$ **lẻ** ($1, 3, 5,\dots$) $\implies$ tâm **sáng** (cực đại); $k$ **chẵn** ($2, 4, 6,\dots$) $\implies$ tâm **tối** (cực tiểu)!`,
              ],
              [
                String.raw`Nhiễu xạ Fresnel (chùm song song, $a \to \infty$)`,
                String.raw`$k = \frac{r^2}{\lambda D} \implies r_k = \sqrt{k\lambda D}$; $D_{\max} = \frac{r^2}{\lambda}$`,
                String.raw`Với $k = 1$ (1 đới Fresnel): $I_1 = 4 I_\infty$ (sáng gấp 4 lần khi không có màn chắn); thay bằng đĩa tròn bán kính $r_1$: $I' = I_\infty$`,
              ],
              [
                String.raw`Nhiễu xạ Fraunhofer qua 1 khe hẹp bề rộng $a$`,
                String.raw`Cực tiểu: $a\sin\theta = k\lambda$ ($k = \pm 1, \pm 2,\dots$); $y_k \approx k\frac{\lambda D}{a}$`,
                String.raw`**Đảo ngược với 2 khe Young:** $a\sin\theta = k\lambda$ là **CỰC TIỂU**! Bề rộng cực đại trung tâm $\Delta y_0 = \frac{2\lambda D}{a}$ (gấp đôi các cực đại phụ $\Delta y_k = \frac{\lambda D}{a}$!)`,
              ],
              [
                'Đếm số cực tiểu & cực đại qua 1 khe hẹp',
                String.raw`Cực tiểu: $|k| < \frac{a\sin\theta_0}{\lambda}$; cực đại phụ: $|m| + \frac{1}{2} < \frac{a\sin\theta_0}{\lambda}$`,
                String.raw`Với $k_{\max}, m_{\max}$ là số nguyên dương lớn nhất thỏa điều kiện (toàn màn lấy $\sin\theta_0 = 1$): số **cực tiểu** $N_{\min} = 2k_{\max}$ (luôn chẵn); số **cực đại** (gồm 1 trung tâm + cực đại phụ) $N_{\max} = 2m_{\max} + 1$ (luôn lẻ; nếu $\frac{a\sin\theta_0}{\lambda} < 1.5$ chỉ có $1$ cực đại trung tâm).`,
              ],
              [
                String.raw`Cách tử nhiễu xạ (chu kỳ $d = 1/N_0$)`,
                String.raw`Cực đại chính: $d\sin\theta = k\lambda$ ($k = 0, \pm 1, \pm 2,\dots$)`,
                String.raw`Nếu cách tử có $N_0$ khe/cm $\implies d = \frac{10^{-2}}{N_0}\ (\text{m})$; trên màn phẳng ($|\sin\theta| < 1 \iff |k| < d/\lambda$): $k_{\max} = \lceil d/\lambda \rceil - 1$ (trùng $\lfloor d/\lambda \rfloor$ khi $d/\lambda \notin \mathbb{Z}$) $\implies N_{\max} = 2k_{\max} + 1$.`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
            alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a và đồ thị phân bố cường độ với cực đại trung tâm rộng gấp đôi cực đại phụ',
            title: String.raw`Sơ đồ trọng tâm 1 (Ch.6) — Nhiễu xạ Fraunhofer qua một khe hẹp`,
            caption: String.raw`Đừng nhầm với 2 khe Young: $a\sin\theta = k\lambda$ ($k \neq 0$) là **cực tiểu nhiễu xạ**, và cực đại trung tâm có bề rộng $\Delta y_0 = \frac{2\lambda D}{a}$ gấp đôi mọi cực đại phụ.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fresnel-zones.svg',
            alt: 'Sơ đồ phương pháp đới cầu Fresnel qua lỗ tròn với nguồn điểm và giản đồ cộng biên độ xen kẽ',
            title: String.raw`Sơ đồ trọng tâm 2 (Ch.6) — Đới cầu Fresnel qua lỗ tròn & Quy luật chẵn–lẻ`,
            caption: String.raw`Số đới cầu $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$ quyết định trạng thái tâm màn: $k$ lẻ cho tâm sáng, $k$ chẵn cho tâm tối; hai cực đại liên tiếp chênh nhau $\Delta k = 2$.`,
          },
          {
            type: 'table',
            title: 'Bảng Hằng số SI & Quy đổi đơn vị Vàng cho 2 tờ A4 chép tay (CK 50% · Ch.3–6)',
            headers: ['Đại lượng / Tiền tố', 'Giá trị chuẩn SI', 'Ứng dụng & Mẹo bấm nhanh trong phòng thi'],
            rows: [
              [
                String.raw`Hằng số từ thẩm chân không $\mu_0$`,
                String.raw`$\mu_0 = 4\pi\times 10^{-7}\ \text{T}\cdot\text{m/A}$ (hay $\text{H/m}$)`,
                String.raw`Nhớ luôn $\frac{\mu_0}{4\pi} = 10^{-7}$ và $\frac{\mu_0}{2\pi} = 2\times 10^{-7}$ để rút gọn $\pi$ trước khi bấm máy`,
              ],
              [
                String.raw`Tốc độ ánh sáng chân không $c$`,
                String.raw`$c = 3.0\times 10^{8}\ \text{m/s}$`,
                String.raw`Tính tần số $f = \frac{c}{\lambda}$; dải khả kiến chuẩn HCMUS: $380\ \text{nm} \le \lambda \le 760\ \text{nm}$`,
              ],
              [
                'Điện tích nguyên tố & Hạt cơ bản',
                String.raw`$e = 1.6\times 10^{-19}\ \text{C}$; $m_e = 9.1\times 10^{-31}\ \text{kg}$; $m_p = 1.67\times 10^{-27}\ \text{kg}$`,
                String.raw`Hạt $\alpha$: $q_\alpha = +2e = 3.2\times 10^{-19}\ \text{C}$, $m_\alpha \approx 6.6\times 10^{-27}$–$6.65\times 10^{-27}\ \text{kg}$`,
              ],
              [
                'Đổi đơn vị năng lượng (eV, MeV)',
                String.raw`$1\ \text{eV} = 1.6\times 10^{-19}\ \text{J}$; $1\ \text{MeV} = 1.6\times 10^{-13}\ \text{J}$`,
                String.raw`Gia tốc qua hiệu điện thế $U$: $K = |q|U$; luôn đổi $K$ sang Joule trước khi thế vào $R = \frac{\sqrt{2mK}}{|q|B}$`,
              ],
              [
                'Tiền tố độ dài / bước sóng / thời gian',
                String.raw`$1\ \text{mm} = 10^{-3}\ \text{m}$; $1\,\mu\text{m} = 10^{-6}\ \text{m}$; $1\ \text{nm} = 10^{-9}\ \text{m}$`,
                String.raw`Tương tự cho $\text{ms} = 10^{-3}\ \text{s}$, $\mu\text{s} = 10^{-6}\ \text{s}$, $\text{mH} = 10^{-3}\ \text{H}$, $\mu\text{C} = 10^{-6}\ \text{C}$`,
              ],
              [
                'Tiền tố diện tích (bẫy hay sai nhất!)',
                String.raw`$1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$; $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$`,
                String.raw`Luôn bình phương hệ số đổi độ dài ($10^{-2} \to 10^{-4}$; $10^{-3} \to 10^{-6}$)!`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Cách nhớ cực nhanh sự đối lập giữa Hai khe Young và Một khe nhiễu xạ',
              content: String.raw`Sinh viên rất hay lộn công thức giữa Chương 5 và Chương 6 vì cả hai đều có dạng $a\sin\theta = k\lambda$! Hãy nhớ hình ảnh cực đại trung tâm của **một khe hẹp**: ánh sáng truyền thẳng ($\theta = 0$) cùng pha hoàn toàn nên ở giữa là một dải sáng rất rộng, bị kẹp hai bên bởi **cực tiểu bậc 1** tại $a\sin\theta_1 = \pm\lambda$ (vì nửa trên và nửa dưới của khe lệch quang lộ nhau đúng $\lambda/2$ nên triệt tiêu!).
- **Hệ quả vàng:** Cực đại trung tâm một khe rộng **gấp đôi** mọi cực đại phụ ($\Delta y_0 = \frac{2\lambda D}{a}$, còn $\Delta y_1 = \Delta y_2 = \dots = \frac{\lambda D}{a}$), và bề rộng khe $a$ càng **nhỏ** thì vân nhiễu xạ càng **loe rộng** ($\Delta y \propto 1/a$)!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Bề rộng cực đại trung tâm và bề rộng cực đại bậc k (nhiễu xạ 1 khe góc nhỏ)',
              formula: String.raw`\begin{aligned}
y_k &= D\tan\theta_k \approx D\sin\theta_k = k\frac{\lambda D}{a} \qquad (k = \pm 1, \pm 2, \dots) \\
\Delta y_0 &= y_{+1} - y_{-1} = \frac{2\lambda D}{a} \\
\Delta y_k &= y_{k+1} - y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2} \qquad (k \ge 1)
\end{aligned}`,
              condition: String.raw`$y_k$ là vị trí cực tiểu bậc $k$, $\Delta y_0$ là bề rộng cực đại trung tâm, và $\Delta y_k$ là bề rộng cực đại phụ bậc $k$. Xấp xỉ góc nhỏ $\tan\theta \approx \sin\theta$ rất chính xác khi $y_k \ll D$; nếu $y_k / D \gtrsim 0.1$, dùng công thức chính xác $y_k = D\tan\theta_k$ với $\sin\theta_k = \frac{k\lambda}{a}$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho lỗ tròn bán kính $r$, khoảng cách nguồn $a$ và màn $b$ (hoặc chùm song song $D$) — Nhiễu xạ Fresnel`,
              method: String.raw`Tính số đới cầu Fresnel $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$ (chùm song song bỏ $1/a$, thay $b = D$). $k$ lẻ $\to$ tâm sáng; $k$ chẵn $\to$ tâm tối; hai cực đại liên tiếp ứng với $k$ và $k + 2$!`,
            },
            {
              signal: String.raw`Đề cho 1 khe hẹp bề rộng $a$, hỏi bề rộng cực đại trung tâm $\Delta y_0$ và bề rộng cực đại bậc 1 hoặc bậc 2`,
              method: String.raw`Dùng ngay $\Delta y_0 = \frac{2\lambda D}{a}$ và (khi góc nhỏ) $\Delta y_1 = \Delta y_2 = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$. Nhớ: khoảng cách từ tâm đến cực tiểu bậc 1 chỉ là **một nửa** bề rộng cực đại trung tâm ($y_1 = \frac{\Delta y_0}{2}$)!`,
            },
            {
              signal: String.raw`Đề giữ nguyên $\lambda, D$, chỉ thay bề rộng khe $a_1 \to a_2$ và hỏi bề rộng mới`,
              method: String.raw`Vì $\Delta y_0 = \frac{2\lambda D}{a} \propto \frac{1}{a}$, lập ngay tỉ số nghịch đảo $\frac{a_2}{a_1} = \frac{\Delta y_1}{\Delta y_2}$ — không cần biết $\lambda$ và $D$!`,
            },
            {
              signal: String.raw`Đề cho cách tử nhiễu xạ có $N_0$ khe/cm (hoặc $N$ vạch trên độ rộng $L$) và hỏi góc cực đại bậc $k$ hoặc số cực đại chính tối đa`,
              method: String.raw`Tính chu kỳ cách tử $d = \frac{L}{N}$ (đổi sang mét!), áp dụng $d\sin\theta = k\lambda$; trên màn phẳng ($|\sin\theta| < 1 \iff |k| < d/\lambda$), lấy $k_{\max} = \lceil d/\lambda \rceil - 1$ (trùng $\lfloor d/\lambda \rfloor$ khi $d/\lambda \notin \mathbb{Z}$) rồi tính $N_{\max} = 2k_{\max} + 1$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-review-ex22',
            title: 'Bài 6.1 (tr. 25) — Nhiễu xạ Fresnel qua lỗ tròn: tìm khoảng cách b ứng với k = 3 đới',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 6, Bài 1]**
Một nguồn điểm ánh sáng có bước sóng $0.5\,\mu\text{m}$ đặt cách một khoảng $a = 100\ \text{cm}$ trước một màn chắn có lỗ tròn bán kính $r = 1\ \text{mm}$. Tính khoảng cách $b$ từ màn chắn đến điểm quan sát $P$ sao cho số đới cầu Fresnel trong lỗ tròn $k = 3$.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fresnel-zones.svg',
              alt: 'Sơ đồ nguồn điểm đặt cách màn chắn có lỗ tròn bán kính r một đoạn a và điểm quan sát P cách màn chắn đoạn b',
              title: String.raw`Cấu hình nhiễu xạ Fresnel qua lỗ tròn từ nguồn điểm (Bài 6.1)`,
              caption: String.raw`Quan hệ hình học giữa khoảng cách $a$, $b$, bán kính lỗ tròn $r$ và số đới cầu Fresnel $k$ mở qua lỗ tròn.`,
            },
            thinkingSteps: [
              String.raw`Áp dụng trực tiếp công thức bán kính đới cầu Fresnel thứ $k$ cho nguồn điểm cách lỗ $a$ và điểm quan sát $P$ cách lỗ $b$: $r^2 = k\lambda \frac{a b}{a + b} \iff \frac{1}{a} + \frac{1}{b} = \frac{k\lambda}{r^2}$.`,
              String.raw`Đổi tất cả đại lượng về mét: $\lambda = 0.5\times 10^{-6}\ \text{m}$, $a = 1.0\ \text{m}$, $r = 1.0\times 10^{-3}\ \text{m}$, rồi giải $\frac{1}{b}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng công thức đới cầu Fresnel tìm b',
                formula: String.raw`\begin{aligned}
\lambda &= 0.5\times 10^{-6}\ \text{m}, \qquad a = 1.0\ \text{m}, \qquad r = 1.0\times 10^{-3}\ \text{m}, \qquad k = 3 \\
k &= \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right) \implies \frac{1}{a} + \frac{1}{b} = \frac{k\lambda}{r^2} \\
\frac{1}{b} &= \frac{3\times 0.5\times 10^{-6}}{(1.0\times 10^{-3})^2} - \frac{1}{1.0} = 1.5 - 1.0 = 0.5\ \text{m}^{-1} \implies b = 2.0\ \text{m}
\end{aligned}`,
                condition: String.raw`Khoảng cách cần tìm là $b = 2\ \text{m}$ (vì $k = 3$ là số lẻ, tâm hình nhiễu xạ tại $P$ là một điểm sáng). Khớp 100% đáp số sách!`,
              },
            ],
            pitfalls: [
              String.raw`Quên bình phương bán kính $r = 1\ \text{mm}$ (hoặc lấy đường kính thay vì bán kính nếu đề cho đường kính như Đề CK 08/01/2018!).`,
              String.raw`Quên lấy nghịch đảo cuối cùng từ $\frac{1}{b} = 0.5\ \text{m}^{-1} \implies b = 2\ \text{m}$.`,
            ],
          },
          {
            id: 'phy00002-review-ex23',
            title: 'Bài 6.2 (tr. 25) — Hai cực đại tâm liên tiếp khi thay đổi bán kính lỗ tròn Fresnel',
            difficulty: 'hard',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 6, Bài 2]**
Một màn chắn có lỗ tròn nhỏ với bán kính $r$ thay đổi được trong quá trình thí nghiệm. Màn chắn đặt giữa nguồn sáng và màn quan sát sao cho màn chắn cách nguồn $a = 100\ \text{cm}$ và cách màn quan sát $b = 125\ \text{cm}$. Xác định bước sóng của ánh sáng. Biết rằng cường độ cực đại tại tâm của nền nhiễu xạ trên màn quan sát được tại $r_1 = 1\ \text{mm}$ và cường độ cực đại tiếp theo tại $r_2 = 1.29\ \text{mm}$.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fresnel-zones.svg',
              alt: 'Sơ đồ lỗ tròn thay đổi bán kính r giữa nguồn sáng điểm và màn quan sát kèm giản đồ biên độ các đới cầu Fresnel',
              title: String.raw`Sơ đồ đới cầu Fresnel khi mở rộng bán kính lỗ tròn (Bài 6.2)`,
              caption: String.raw`Khi tăng bán kính lỗ tròn $r$, số đới cầu Fresnel mở ra tăng dần làm tâm màn luân phiên đạt cực đại và cực tiểu theo phép cộng biên độ đan dấu.`,
            },
            thinkingSteps: [
              String.raw`Cường độ tại tâm đạt cực đại khi lỗ tròn chứa một số **lẻ** đới cầu Fresnel! Vì $r_1$ và $r_2$ là **hai cực đại liên tiếp**, nếu $r_1$ chứa $k$ đới ($k$ lẻ) thì $r_2$ phải chứa **$k + 2$** đới (bỏ qua số chẵn $k + 1$ là cực tiểu nằm giữa!).`,
              String.raw`Lập tỉ số $\frac{r_2^2}{r_1^2} = \frac{k + 2}{k}$ để xác định số lẻ $k$ (nhận ra $1.29^2 \approx 1.664 \approx \frac{5}{3} \implies k = 3$ và $k + 2 = 5$), hoặc lấy hiệu $r_2^2 - r_1^2 = 2\lambda \frac{a b}{a + b}$ để tìm thẳng $\lambda$ mà không cần đoán $k$!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Xác định số đới lẻ và tính bước sóng bằng hai cách nhất quán',
                formula: String.raw`\begin{aligned}
a &= 1.00\ \text{m}, \qquad b = 1.25\ \text{m} \implies \frac{1}{a} + \frac{1}{b} = 1 + 0.8 = 1.8\ \text{m}^{-1} \\
r_1^2 &= \frac{k\lambda}{\frac{1}{a} + \frac{1}{b}}, \qquad r_2^2 = \frac{(k + 2)\lambda}{\frac{1}{a} + \frac{1}{b}} \qquad (k = 2m + 1) \\
r_2^2 - r_1^2 &= \frac{2\lambda}{\frac{1}{a} + \frac{1}{b}} \implies \lambda = \frac{1}{2}\left(r_2^2 - r_1^2\right)\left(\frac{1}{a} + \frac{1}{b}\right) \\
\lambda &= \frac{1}{2}\left(1.29^2 - 1.00^2\right)\times 10^{-6}\times 1.8 = \frac{0.6641\times 1.8}{2}\times 10^{-6} \approx 0.598\,\mu\text{m} \approx 0.6\,\mu\text{m}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Kiểm tra chéo bằng cách xác định bậc k nguyên lẻ',
                formula: String.raw`\begin{aligned}
\frac{k + 2}{k} &= \left(\frac{r_2}{r_1}\right)^2 = 1.29^2 = 1.6641 \approx \frac{5}{3} \implies k = 3,\quad k + 2 = 5 \\
\lambda &= \frac{r_1^2}{3}\left(\frac{1}{a} + \frac{1}{b}\right) = \frac{10^{-6}\times 1.8}{3} = 0.60\,\mu\text{m}
\end{aligned}`,
                condition: String.raw`Cả hai cách đều cho $\lambda = 0.6\,\mu\text{m}$ ($600\ \text{nm}$), khớp 100% đáp số sách! (Lưu ý $r_2 = \sqrt{5/3}\ \text{mm} \approx 1.291\ \text{mm}$ đã được đề làm tròn còn $1.29\ \text{mm}$.)`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm hai cực đại liên tiếp là $k$ và $k + 1$ thay vì $k$ và **$k + 2$** (sai gấp đôi $\lambda = 1.2\,\mu\text{m}$ vì $k + 1$ là cực tiểu, không phải cực đại!).`,
            ],
          },
          {
            id: 'phy00002-review-ex24',
            title: 'Bài 6.4 (tr. 25) — Chùm song song qua lỗ tròn Fresnel: khoảng cách D_max và cường độ I₁',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 6, Bài 4]**
Một màn chắn có một lỗ nhỏ bán kính $0.5\ \text{mm}$. Một chùm sáng tới song song có bước sóng $500\ \text{nm}$ thẳng góc với màn chắn. Phải đặt màn quan sát cách lỗ tròn một khoảng lớn nhất bao nhiêu để ánh sáng hội tụ tại một điểm sáng? Tính cường độ sáng tại điểm này so với cường độ sáng khi không có màn chắn.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fresnel-parallel-disk.svg',
              alt: 'Sơ đồ chùm sáng song song chiếu vuông góc vào lỗ tròn bán kính r tạo hình nhiễu xạ Fresnel trên màn cách khoảng D',
              title: String.raw`Chùm sáng song song nhiễu xạ Fresnel qua lỗ tròn (Bài 6.4)`,
              caption: String.raw`Xem bảng trái: chùm sáng song song tương ứng nguồn ở vô cực ($a \to \infty$), bán kính đới cầu và cường độ tại tâm phụ thuộc vào số đới mở qua lỗ tròn.`,
            },
            thinkingSteps: [
              String.raw`Chùm sáng tới **song song** ứng với nguồn điểm ở vô cực ($a \to \infty \implies \frac{1}{a} = 0$), nên số đới cầu Fresnel chứa trong lỗ tròn là $k = \frac{r^2}{\lambda D} \implies D = \frac{r^2}{k\lambda}$.`,
              String.raw`Để tâm là điểm sáng, $k$ phải là số lẻ ($1, 3, 5,\dots$). Vì $D$ tỉ lệ nghịch với $k$, khoảng cách $D$ **lớn nhất** ứng với $k = 1$ (lỗ tròn mở đúng 1 đới cầu Fresnel đầu tiên!).`,
              String.raw`Khi không có màn chắn ($r \to \infty$), biên độ sáng tổng hợp là $A_\infty = \frac{A_1}{2}$; khi chỉ mở 1 đới Fresnel ($k = 1$), biên độ là $A_1 = 2 A_\infty$. Do cường độ tỉ lệ bình phương biên độ ($I \propto A^2$), ta có $I_1 = 4 I_\infty$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính khoảng cách lớn nhất D_max (k = 1)',
                formula: String.raw`\begin{aligned}
r &= 0.5\ \text{mm} = 5.0\times 10^{-4}\ \text{m}, \qquad \lambda = 500\ \text{nm} = 5.0\times 10^{-7}\ \text{m} \\
D &= \frac{r^2}{k\lambda} \implies D_{\max} = \frac{r^2}{1\cdot\lambda} = \frac{(5.0\times 10^{-4})^2}{5.0\times 10^{-7}} = 0.50\ \text{m} = 500\ \text{mm}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. So sánh cường độ sáng tại tâm với khi không có màn chắn',
                formula: String.raw`\begin{aligned}
A_\infty &= \frac{A_1}{2} \implies \frac{I_1}{I_\infty} = \left(\frac{A_1}{A_\infty}\right)^2 = 2^2 = 4 \implies I_1 = 4 I_\infty
\end{aligned}`,
                condition: String.raw`Đặt màn cách lỗ tròn $D_{\max} = 500\ \text{mm}$ thì tâm sáng nhất với cường độ gấp $4$ lần cường độ khi không có màn chắn ($I_1 = 4I_\infty$). Khớp 100% đáp số sách!`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm cường độ tỉ lệ bậc nhất với biên độ nên kết luận sai $I_1 = 2 I_\infty$ (đúng là $I \propto A^2 \implies I_1 = 4 I_\infty$!).`,
            ],
          },
          {
            id: 'phy00002-review-ex25',
            title: 'Bài 6.6 (tr. 25) — Nhiễu xạ Fraunhofer qua 1 khe hẹp: khoảng cách màn & bề rộng cực đại giữa',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 6, Bài 6]**
Chiếu chùm sáng có bước sóng $587.5\ \text{nm}$ vào một khe rộng $0.75\ \text{mm}$.
(a) Màn quan sát phải đặt cách khe một khoảng bao nhiêu để cực tiểu nhiễu xạ bậc nhất cách cực đại chính giữa $0.85\ \text{mm}$?
(b) Tính bề rộng của cực đại chính giữa.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
              alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a với vị trí cực tiểu bậc nhất và cực đại chính giữa trên màn',
              title: String.raw`Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp (Bài 6.6)`,
              caption: String.raw`Cực đại chính giữa trải rộng đối xứng giữa hai cực tiểu nhiễu xạ bậc nhất $k = -1$ và $k = +1$ trên màn quan sát.`,
            },
            thinkingSteps: [
              String.raw`Cực tiểu nhiễu xạ bậc nhất qua khe đơn thỏa $a\sin\theta_1 = \lambda$. Vì $y_1 = 0.85\ \text{mm} \ll L$, dùng xấp xỉ góc nhỏ $y_1 \approx \frac{\lambda L}{a} \implies L = \frac{y_1 a}{\lambda}$.`,
              String.raw`Cực đại chính giữa trải dài từ cực tiểu bậc $-1$ đến cực tiểu bậc $+1$ nên có bề rộng đúng bằng $2 y_1$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính khoảng cách L và bề rộng cực đại chính giữa',
                formula: String.raw`\begin{aligned}
\lambda &= 587.5\ \text{nm} = 5.875\times 10^{-7}\ \text{m}, \quad a = 0.75\ \text{mm} = 7.5\times 10^{-4}\ \text{m}, \quad y_1 = 0.85\times 10^{-3}\ \text{m} \\
\text{(a) } y_1 &= \frac{\lambda L}{a} \implies L = \frac{y_1 a}{\lambda} = \frac{0.85\times 10^{-3} \times 7.5\times 10^{-4}}{5.875\times 10^{-7}} \approx 1.085\ \text{m} \approx 1.1\ \text{m} \\
\text{(b) } \Delta y_0 &= 2 y_1 = 2 \times 0.85\ \text{mm} = 1.7\ \text{mm}
\end{aligned}`,
                condition: String.raw`Khớp 100% đáp số sách: (a) $L \approx 1.1\ \text{m}$; (b) $\Delta y_0 = 1.7\ \text{mm}$.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm $y_1 = 0.85\ \text{mm}$ là toàn bộ bề rộng cực đại trung tâm (quên nhân $2$ ở câu b!).`,
            ],
          },
          {
            id: 'phy00002-review-ex26',
            title: 'Bài 6.7 (tr. 25) — So sánh bề rộng hai khe hẹp (trùng nguyên văn Đề thi CK 29/06/2023!)',
            difficulty: 'basic',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 6, Bài 7 — xuất hiện nguyên văn tại Câu 5 Đề thi CK 29/06/2023]**
Trên nền nhiễu xạ qua một khe hẹp, vân sáng trung tâm rộng $1.2\ \text{cm}$ khi khe có bề rộng $3.2\times 10^{-5}\ \text{m}$. Khi thay bằng khe khác, bước sóng ánh sáng và khoảng cách từ khe đến màn không thay đổi, bề rộng vân sáng trung tâm lúc này là $1.9\ \text{cm}$. Tính bề rộng khe thứ hai. Giả sử góc xác định vị trí vân tối trên màn là nhỏ.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
              alt: 'Đồ thị cường độ nhiễu xạ một khe minh họa mối liên hệ giữa bề rộng khe a và bề rộng vân sáng trung tâm trên màn',
              title: String.raw`Quan hệ giữa bề rộng khe $a$ và bề rộng vân sáng trung tâm (Bài 6.7)`,
              caption: String.raw`Khi giữ cố định bước sóng $\lambda$ và khoảng cách màn $D$, bề rộng cực đại trung tâm trên màn biến đổi tỉ lệ nghịch với bề rộng khe $a$.`,
            },
            thinkingSteps: [
              String.raw`Với xấp xỉ góc nhỏ, bề rộng vân sáng trung tâm là $\Delta y = \frac{2\lambda D}{a}$. Vì $\lambda$ và $D$ không đổi, $\Delta y$ **tỉ lệ nghịch** với bề rộng khe $a$: $a_1 \Delta y_1 = a_2 \Delta y_2$.`,
              String.raw`Rút ngay $a_2 = a_1 \frac{\Delta y_1}{\Delta y_2}$. Kiểm tra trực giác: vân sáng trung tâm rộng hơn ($1.9 > 1.2\ \text{cm}$) nên khe thứ hai phải **hẹp hơn** ($a_2 < a_1$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Lập tỉ số nghịch đảo tính bề rộng khe thứ hai',
                formula: String.raw`\begin{aligned}
\Delta y_1 &= \frac{2\lambda D}{a_1}, \qquad \Delta y_2 = \frac{2\lambda D}{a_2} \implies a_1 \Delta y_1 = a_2 \Delta y_2 \\
a_2 &= a_1 \frac{\Delta y_1}{\Delta y_2} = 3.2\times 10^{-5} \times \frac{1.2}{1.9} \approx 2.02\times 10^{-5}\ \text{m} \approx 2.0\times 10^{-5}\ \text{m}
\end{aligned}`,
                condition: String.raw`Bề rộng khe thứ hai là $a_2 \approx 2.02\times 10^{-5}\ \text{m}$ ($20.2\,\mu\text{m}$), khớp chính xác đáp số sách ($2\times 10^{-5}\ \text{m}$).`,
              },
            ],
            pitfalls: [
              String.raw`Lập nhầm tỉ lệ thuận $a_2 = a_1 \frac{1.9}{1.2} \approx 5.07\times 10^{-5}\ \text{m}$ (nhớ: khe càng hẹp thì ánh sáng nhiễu xạ càng mạnh nên vân sáng trung tâm càng rộng!).`,
            ],
          },
          {
            id: 'phy00002-review-ex27',
            title: 'Bài 6.8 (tr. 25) — Tính bề rộng khe a và bề rộng cực đại nhiễu xạ bậc 2',
            difficulty: 'medium',
            problem: String.raw`**[BÀI TẬP VLĐC 2 · Chương 6, Bài 8]**
Màn đặt cách một khe hẹp $0.6\ \text{m}$. Chiếu ánh sáng có bước sóng $510\ \text{nm}$ qua khe này và thấy có nền nhiễu xạ trên màn. Bề rộng vân sáng trung tâm trên màn đo được là $0.05\ \text{m}$.
(a) Tính bề rộng của khe hẹp.
(b) Tính bề rộng cực đại nhiễu xạ bậc 2.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
              alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp minh họa cực đại trung tâm và các cực đại phụ nằm giữa các cực tiểu liên tiếp',
              title: String.raw`Bề rộng cực đại trung tâm và cực đại bậc $2$ qua một khe hẹp (Bài 6.8)`,
              caption: String.raw`So sánh vị trí giới hạn của cực đại trung tâm (giữa $k = \pm 1$) với cực đại bậc $2$ (giữa hai cực tiểu liên tiếp $k = 2$ và $k = 3$) trên đồ thị cường độ.`,
            },
            thinkingSteps: [
              String.raw`Ở câu (a), với xấp xỉ góc nhỏ $\Delta y_0 = \frac{2\lambda D}{a} \implies a = \frac{2\lambda D}{\Delta y_0}$. (Cũng có thể kiểm tra góc chính xác $\tan\theta_1 = \frac{0.025}{0.6} \approx 0.04167 \implies \sin\theta_1 \approx 0.04163$, sai khác chỉ $0.09\%$!)`,
              String.raw`Ở câu (b), cực đại nhiễu xạ bậc 2 nằm giữa cực tiểu bậc $k = 2$ và cực tiểu bậc $k = 3$, nên theo xấp xỉ góc nhỏ bề rộng của nó là $\Delta y_2 = y_3 - y_2 = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$. Lưu ý kiểm tra sai số làm tròn khi so sánh với đáp số in trong sách!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Tính bề rộng khe hẹp a',
                formula: String.raw`\begin{aligned}
D &= 0.6\ \text{m}, \qquad \lambda = 510\ \text{nm} = 5.10\times 10^{-7}\ \text{m}, \qquad \Delta y_0 = 0.05\ \text{m} \\
\Delta y_0 &= \frac{2\lambda D}{a} \implies a = \frac{2\lambda D}{\Delta y_0} = \frac{2\times 5.10\times 10^{-7}\times 0.6}{0.05} = 1.224\times 10^{-5}\ \text{m} \approx 1.2\times 10^{-5}\ \text{m}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Tính bề rộng cực đại nhiễu xạ bậc 2 (so sánh chính xác vs làm tròn)',
                formula: String.raw`\begin{aligned}
\Delta y_2 &= y_3 - y_2 = \frac{\lambda D}{a} = \frac{\Delta y_0}{2} = \frac{0.05}{2} = 0.025\ \text{m} = 2.50\ \text{cm} \\
\theta_2 &= \arcsin\left(\frac{2\lambda}{a_{\text{exact}}}\right), \qquad \theta_3 = \arcsin\left(\frac{3\lambda}{a_{\text{exact}}}\right) \\
\Delta y_2^{\text{exact}} &= D(\tan\theta_3 - \tan\theta_2) \approx 2.54\ \text{cm} \\
\Delta y_2^{\text{round}} &= \frac{5.10\times 10^{-7}\times 0.6}{1.2\times 10^{-5}} = 0.0255\ \text{m} = 2.55\ \text{cm}
\end{aligned}`,
                condition: String.raw`Đáp số sách in **"(a) a = 1,2.10⁻⁵ m; (b) Δy = 2,55 cm"** chính là $\Delta y_2^{\text{round}}$ khi thế giá trị đã làm tròn $a \approx 1.2\times 10^{-5}\ \text{m}$ vào công thức $\frac{\lambda D}{a}$. Nếu giữ $a = 1.224\times 10^{-5}\ \text{m}$ ở góc nhỏ ta được $\Delta y_2 = 2.50\ \text{cm}$, còn tính lượng giác chính xác $D(\tan\theta_3 - \tan\theta_2)$ với $a_{\text{exact}} = \frac{\lambda}{\sin\theta_1} \approx 1.225\times 10^{-5}\ \text{m}$ cho $\Delta y_2^{\text{exact}} \approx 2.54\ \text{cm}$. Trong bài thi tự luận, luôn ghi rõ giá trị chưa làm tròn $a = 1.224\times 10^{-5}\ \text{m}$ để tránh bị trừ điểm sai số!`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm bề rộng cực đại bậc 2 bằng $2 \times \frac{\lambda D}{a}$ (sai! Mọi cực đại phụ bậc $1, 2, 3,\dots$ đều chỉ rộng bằng **một nửa** cực đại trung tâm khi góc nhỏ!).`,
              String.raw`Nhầm cực đại bậc 2 nằm giữa cực tiểu bậc 1 và bậc 2 (thực tế giữa cực tiểu 1 và 2 là cực đại bậc 1; giữa cực tiểu 2 và 3 mới là cực đại bậc 2!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nhiễu xạ Fresnel qua lỗ tròn: $k$ **lẻ** $\to$ tâm sáng, $k$ **chẵn** $\to$ tâm tối; hai cực đại tâm liên tiếp chênh nhau **2 đới** ($k$ và $k+2$).`,
          String.raw`Nhiễu xạ Fraunhofer qua 1 khe hẹp: $a\sin\theta = k\lambda$ là **cực tiểu** (ngược hoàn toàn với giao thoa 2 khe Young!).`,
          String.raw`Bề rộng cực đại trung tâm 1 khe là $\Delta y_0 = \frac{2\lambda D}{a}$, còn bề rộng mỗi cực đại phụ (bậc 1, bậc 2, ...) là $\Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$ (góc nhỏ).`,
          String.raw`Cách tử nhiễu xạ: nhớ đổi $N_0$ khe/cm sang chu kỳ $d = \frac{10^{-2}}{N_0}\ (\text{m})$, điều kiện cực đại chính $d\sin\theta = k\lambda$, trên màn phẳng $|k| < d/\lambda$ ($k_{\max} = \lceil d/\lambda \rceil - 1$, trùng $\lfloor d/\lambda \rfloor$ khi $d/\lambda \notin \mathbb{Z}$) $\implies N_{\max} = 2k_{\max} + 1$.`,
          String.raw`Chuẩn bị sẵn 2 tờ A4 viết tay (được phép mang vào phòng thi CK PHY00002!) gồm đủ Bảng hằng số SI, quy đổi đơn vị và sơ đồ 4 chương 3–4–5–6.`,
        ],
        flashcards: [
          {
            id: 'phy00002-review-fc19',
            question: String.raw`Viết công thức tính số đới cầu Fresnel $k$ qua lỗ tròn bán kính $r$ cho (1) nguồn điểm cách $a$, màn cách $b$, và (2) chùm song song cách màn $D$. Khi nào tâm màn sáng nhất / tối nhất?`,
            answer: String.raw`(1) $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$; (2) $k = \frac{r^2}{\lambda D}$. Tâm sáng khi $k$ **lẻ** (sáng nhất tại $k = 1$ với $I_1 = 4 I_\infty$); tâm tối khi $k$ **chẵn** (tối nhất tại $k = 2$).`,
            tag: 'Fresnel',
          },
          {
            id: 'phy00002-review-fc20',
            question: String.raw`Phân biệt ý nghĩa của phương trình $a\sin\theta = k\lambda$ trong (a) nhiễu xạ 1 khe hẹp bề rộng $a$ và (b) cách tử nhiễu xạ chu kỳ $d$ ($d\sin\theta = k\lambda$).`,
            answer: String.raw`(a) Trong **1 khe hẹp**, $a\sin\theta = k\lambda$ ($k = \pm 1, \pm 2,\dots$) cho vị trí các **CỰC TIỂU** nhiễu xạ. (b) Trong **cách tử nhiễu xạ**, $d\sin\theta = k\lambda$ ($k = 0, \pm 1, \pm 2,\dots$) cho vị trí các **CỰC ĐẠI CHÍNH**.`,
            tag: 'Bẫy thi',
          },
          {
            id: 'phy00002-review-fc21',
            question: String.raw`Trong nhiễu xạ Fraunhofer qua một khe hẹp bề rộng $a$ (góc nhỏ), so sánh bề rộng cực đại trung tâm $\Delta y_0$ với bề rộng cực đại bậc 1 và bậc 2.`,
            answer: String.raw`Cực đại trung tâm có bề rộng $\Delta y_0 = \frac{2\lambda D}{a}$, rộng **gấp đôi** mọi cực đại phụ: $\Delta y_1 = \Delta y_2 = \dots = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$.`,
            tag: 'Một khe hẹp',
          },
          {
            id: 'phy00002-review-fc22',
            question: String.raw`Một cách tử nhiễu xạ có $6000$ khe/cm được chiếu vuông góc bởi laser He-Ne ($\lambda = 632.8\ \text{nm}$). Tính chu kỳ $d$ và số cực đại chính tối đa quan sát được.`,
            answer: String.raw`$d = \frac{10^{-2}}{6000} \approx 1.667\times 10^{-6}\ \text{m} \approx 1666.7\ \text{nm}$. Trên màn phẳng ($|\sin\theta| < 1$): $|k| < \frac{d}{\lambda} \approx \frac{1666.7}{632.8} \approx 2.63 \implies k_{\max} = 2 \implies N_{\max} = 2(2) + 1 = 5$ vạch cực đại chính.`,
            tag: 'Cách tử',
          },
          {
            id: 'phy00002-review-fc23',
            question: String.raw`Trong 2 tờ A4 chép tay thi CK PHY00002, hai giá trị rút gọn của $\mu_0$ và 4 quy đổi đơn vị dễ sai nhất là gì?`,
            answer: String.raw`$\frac{\mu_0}{4\pi} = 10^{-7}$, $\frac{\mu_0}{2\pi} = 2\times 10^{-7}$ ($\text{T}\cdot\text{m/A}$). 4 quy đổi hay nhầm: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$, $1\ \text{eV} = 1.6\times 10^{-19}\ \text{J}$, $1\ \text{MeV} = 1.6\times 10^{-13}\ \text{J}$.`,
            tag: 'Hằng số SI',
          },
          {
            id: 'phy00002-review-fc24',
            question: String.raw`Nếu giữ nguyên $\lambda, D$ trong thí nghiệm nhiễu xạ qua 1 khe hẹp và thu hẹp bề rộng khe đi một nửa ($a' = a/2$), bề rộng vân sáng trung tâm thay đổi như thế nào?`,
            answer: String.raw`Vì $\Delta y_0 = \frac{2\lambda D}{a}$ tỉ lệ nghịch với $a$, khi khe hẹp đi một nửa thì vân sáng trung tâm **rộng gấp đôi** ($\Delta y_0' = 2\Delta y_0$).`,
            tag: 'Trực giác',
          },
        ],
      },
    ],
  },
];
