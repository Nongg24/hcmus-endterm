import type { Chapter } from '../../types/exam';

export const mth00044ReviewChapters: Chapter[] = [
  {
    id: 'MTH00044-review',
    number: 0,
    title: 'Ôn tập tổng hợp & Bảng tra cứu',
    topics: [
      {
        id: 'MTH00044-review-t1',
        title:
          'Phần A — Tổng hợp Lý thuyết Xác suất, Biến ngẫu nhiên, Phân phối & Định lý Giới hạn Trung tâm',
        summary:
          'Hệ thống công thức đầy đủ Phần A (Trang 3–10, Ôn tập XSTK HCMUS): biến cố, De Morgan, xác suất có điều kiện, Bayes, biến ngẫu nhiên rời rạc/liên tục, tính chất kỳ vọng–phương sai, 7 phân phối chuẩn mực và Định lý Giới hạn Trung tâm kèm hiệu chỉnh liên tục.',
        keywords: [
          'ôn tập xác suất',
          'de morgan',
          'xác suất có điều kiện',
          'hệ đầy đủ',
          'công thức bayes',
          'biến ngẫu nhiên rời rạc',
          'biến ngẫu nhiên liên tục',
          'phân phối bernoulli',
          'phân phối nhị thức',
          'phân phối poisson',
          'phân phối đều',
          'phân phối mũ',
          'phân phối chuẩn',
          'định lý giới hạn trung tâm',
          'hiệu chỉnh liên tục',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1–2. Khái niệm cơ bản & Phép toán trên biến cố (Trang 3)',
            items: [
              String.raw`**Phép thử ngẫu nhiên**: thực hiện điều kiện xác định, lặp lại nhiều lần nhưng kết quả không xác định trước. **Không gian mẫu** $\Omega$: tập tất cả kết quả có thể xảy ra. **Biến cố sơ cấp** $\omega \in \Omega$. **Biến cố** $A, B, C, \dots \subset \Omega$.`,
              String.raw`**Các phép toán**: biến cố tích $A \cap B$ (hay $AB$); biến cố tổng $A \cup B$ (hay $A + B$); biến cố hiệu $A \setminus B$; biến cố đối $\bar{A}$ (hay $A^c$); $A$ xung khắc với $B$ khi $AB = \emptyset$.`,
              String.raw`**Công thức De Morgan**: $\overline{A + B} = \bar{A} \cdot \bar{B}$ và $\overline{AB} = \bar{A} + \bar{B}$.`,
            ],
          },
          {
            type: 'formula',
            title: '3. Xác suất, Xác suất có điều kiện, Độc lập & Bayes (Trang 3–5)',
            formula: String.raw`\begin{aligned}
0 \le P(A) \le 1, \quad P(\emptyset) = 0, \quad P(\Omega) = 1, \quad P(\bar{A}) &= 1 - P(A) \\
P(A + B) &= P(A) + P(B) - P(AB) \\
P(A \mid B) = \frac{P(AB)}{P(B)} \ (P(B) > 0), \qquad P(AB) &= P(A \mid B)P(B) = P(B \mid A)P(A) \\
A \perp B \iff P(AB) = P(A)P(B) \iff P(A \mid B) &= P(A) \\
P(B) = \sum_{i=1}^{n} P(B \mid A_i)P(A_i), \qquad P(A_k \mid B) &= \frac{P(B \mid A_k)P(A_k)}{\sum_{i=1}^{n} P(B \mid A_i)P(A_i)}
\end{aligned}`,
            condition: String.raw`Tính chất có điều kiện: $0 \le P(A\mid B) \le 1$, $P(A\mid A) = 1$, $AC = \emptyset \Rightarrow P((A+C)\mid B) = P(A\mid B) + P(C\mid B)$, $P(\bar{A}\mid B) = 1 - P(A\mid B)$. Nếu $A$ độc lập $B$ thì $A$ độc lập $\bar{B}$. Hệ đầy đủ $\{A_1, \dots, A_n\}$ thỏa $A_i \cap A_j = \emptyset\ (\forall i \neq j)$ và $\bigcup_{i=1}^n A_i = \Omega$ (khai triển cụ thể $n=2$ và $n=3$ ở Trang 5).`,
          },
          {
            type: 'table',
            title: '4–6. Đối chiếu Biến ngẫu nhiên Rời rạc và Biến ngẫu nhiên Liên tục (Trang 5–7)',
            headers: ['Đặc trưng', String.raw`BNN rời rạc ($x_1, \dots, x_n$)`, String.raw`BNN liên tục ($x \in \mathbb{R}$)`],
            rows: [
              [
                'Hàm xác suất / mật độ',
                String.raw`$p_X(x_i) = P(X=x_i) \ge 0$, $\sum_{i=1}^n p_X(x_i) = 1$`,
                String.raw`$f(x) \ge 0$, $\int_{-\infty}^{+\infty} f(x)\,dx = 1$, $P(a \le X \le b) = \int_a^b f(x)\,dx$`,
              ],
              [
                'Hàm phân phối tích lũy $F(x)$',
                String.raw`$F(x) = P(X \le x) = \sum_{x_i \le x} p_X(x_i)$`,
                String.raw`$F(x) = \int_{-\infty}^{x} f(u)\,du$, $f(x) = \dfrac{dF(x)}{dx}$, $P(X = c) = 0$`,
              ],
              [
                'Kỳ vọng $\\mathbb{E}(X), \\mathbb{E}[h(X)]$',
                String.raw`$\mu = \sum_x x p_X(x)$; $\mathbb{E}[h(X)] = \sum_x h(x) p_X(x)$`,
                String.raw`$\mu = \int_{-\infty}^{+\infty} x f(x)\,dx$; $\mathbb{E}[h(X)] = \int_{-\infty}^{+\infty} h(x) f(x)\,dx$`,
              ],
              [
                'Phương sai $\\mathrm{Var}(X)$',
                String.raw`$\sigma^2 = \sum_x (x - \mu)^2 p_X(x)$`,
                String.raw`$\sigma^2 = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2 = \int_{-\infty}^{+\infty}(x - \mu)^2 f(x)\,dx$`,
              ],
              [
                'Phương sai hàm $\\mathrm{Var}[h(X)]$',
                String.raw`$\sum_x [h(x) - \mathbb{E}(h(X))]^2 p_X(x)$`,
                String.raw`$\mathbb{E}[h(X)^2] - [\mathbb{E}(h(X))]^2$`,
              ],
            ],
            content: String.raw`Với BNN liên tục, $P(a \le X \le b) = P(a \le X < b) = P(a < X \le b) = P(a < X < b)$ vì $P(X = c) = 0$.`,
          },
          {
            type: 'formula',
            title: '7. Tính chất của Kỳ vọng và Phương sai (Trang 7)',
            formula: String.raw`\begin{aligned}
\mathbb{E}(c) &= c, & \mathbb{E}(cX) &= c\mathbb{E}(X), & \mathbb{E}(X + Y) &= \mathbb{E}(X) + \mathbb{E}(Y) \\
\mathrm{Var}(c) &= 0, & \mathrm{Var}(cX) &= c^2\mathrm{Var}(X), & \mathrm{Var}(X + c) &= \mathrm{Var}(X) \\
X \perp Y &\implies \mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y), & X \perp Y &\implies \mathrm{Var}(X + Y) = \mathrm{Var}(X) + \mathrm{Var}(Y)
\end{aligned}`,
            condition: String.raw`Với mọi hằng số $c \in \mathbb{R}$ và hai biến ngẫu nhiên $X, Y$.`,
          },
          {
            type: 'table',
            title: '8. Bảng tổng hợp 7 Phân phối xác suất thường gặp (Trang 7–9)',
            headers: ['Phân phối & Ký hiệu', 'Hàm khối / mật độ / CDF', 'Kỳ vọng $\\mathbb{E}$', 'Phương sai $\\mathrm{Var}$'],
            rows: [
              [
                String.raw`**Bernoulli**: $X \sim B(1; p)$`,
                String.raw`$P(X=1)=p,\ P(X=0)=1-p$`,
                String.raw`$p$`,
                String.raw`$p(1-p)$`,
              ],
              [
                String.raw`**Nhị thức**: $X \sim B(n; p)$`,
                String.raw`$P(X=k) = C_n^k p^k (1-p)^{n-k}$`,
                String.raw`$np$`,
                String.raw`$np(1-p)$`,
              ],
              [
                String.raw`**Poisson**: $X \sim \mathcal{P}(\lambda)$`,
                String.raw`$P(X=k) = \dfrac{\lambda^k e^{-\lambda}}{k!},\ k=0,1,2,\dots$`,
                String.raw`$\lambda$`,
                String.raw`$\lambda$`,
              ],
              [
                String.raw`**Đều**: $X \sim \mathcal{U}([a, b])$`,
                String.raw`$f(x) = \dfrac{1}{b-a}$ ($x\in[a,b]$); $F(x) = \dfrac{x-a}{b-a}$`,
                String.raw`$\dfrac{1}{2}(a + b)$`,
                String.raw`$\dfrac{1}{12}(b - a)^2$`,
              ],
              [
                String.raw`**Mũ**: $T \sim \mathrm{Exp}(\lambda)$`,
                String.raw`$f(t) = \lambda e^{-\lambda t}$; $F(t) = 1 - e^{-\lambda t}$ ($t \ge 0$)`,
                String.raw`$\dfrac{1}{\lambda}$`,
                String.raw`$\dfrac{1}{\lambda^2}$`,
              ],
              [
                String.raw`**Chuẩn**: $X \sim \mathcal{N}(\mu; \sigma^2)$`,
                String.raw`Chuẩn hóa $Z = \dfrac{X - \mu}{\sigma} \sim \mathcal{N}(0; 1)$; $P(X \le x_\alpha) = \alpha$`,
                String.raw`$\mu$`,
                String.raw`$\sigma^2$`,
              ],
              [
                String.raw`**Chuẩn tắc**: $Z \sim \mathcal{N}(0; 1)$`,
                String.raw`$\Phi(z) = P(Z \le z)$; $\Phi(-z) = 1 - \Phi(z)$; $P(a < Z \le b) = \Phi(b) - \Phi(a)$`,
                String.raw`$0$`,
                String.raw`$1$`,
              ],
            ],
            content: String.raw`**Hai định lý của Phân phối Chuẩn (Trang 9)**: (1) Nếu $X \sim \mathcal{N}(\mu; \sigma^2)$ thì $Y = aX + b \sim \mathcal{N}(a\mu + b; a^2\sigma^2)$. (2) Nếu $X_1, \dots, X_n$ độc lập và $X_i \sim \mathcal{N}(\mu_i; \sigma_i^2)$ thì $S = \sum_{i=1}^n X_i \sim \mathcal{N}\!\left(\sum_{i=1}^n \mu_i;\ \sum_{i=1}^n \sigma_i^2\right)$.`,
          },
          {
            type: 'formula',
            title: '9. Định lý Giới hạn Trung tâm & Hiệu chỉnh liên tục (Trang 10)',
            formula: String.raw`\begin{aligned}
Z_n &= \frac{S_n - \mathbb{E}(S_n)}{\sqrt{\mathrm{Var}(S_n)}} = \frac{S_n - n\mu}{\sqrt{n\sigma^2}} \sim \mathcal{N}(0; 1), \qquad Z_n = \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim \mathcal{N}(0; 1) \\
P(X \le a) &\approx \Phi\!\left(\frac{a - \mu_X + 0.5}{\sigma_X}\right), \qquad P(X < a) \approx \Phi\!\left(\frac{a - \mu_X - 0.5}{\sigma_X}\right) \\
P(a < X \le b) &= P(X \le b) - P(X \le a) \approx \Phi\!\left(\frac{b - \mu_X + 0.5}{\sigma_X}\right) - \Phi\!\left(\frac{a - \mu_X + 0.5}{\sigma_X}\right)
\end{aligned}`,
            condition: String.raw`Với $X_1, \dots, X_n$ độc lập cùng phân phối ($\mathbb{E}(X)=\mu, \mathrm{Var}(X)=\sigma^2$) và $n$ đủ lớn; $S_n = \sum X_i$, $\bar{X} = S_n / n$. Khi xấp xỉ phân phối **rời rạc** (như Nhị thức, Poisson) bởi chuẩn, luôn dùng **hiệu chỉnh liên tục** $\pm 0.5$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc nhớ nhanh dấu $+0.5$ hay $-0.5$ trong Hiệu chỉnh liên tục',
              content: String.raw`[Gợi ý tư duy] Biến rời rạc nhận giá trị nguyên $k$ tương ứng với cả ô hình chữ nhật $[k - 0.5,\ k + 0.5]$ trên trục số liên tục! Do đó:
- Muốn **LẤY CẢ** ô nguyên $a$ ($X \le a$) $\implies$ mở rộng biên phải tới $a + 0.5$.
- Muốn **BỎ** ô nguyên $a$ ($X < a \iff X \le a - 1$) $\implies$ lùi biên phải về $a - 0.5$.
- Tương tự, $P(X \ge a) = 1 - P(X < a)$ nên cận dưới mở rộng xuống $a - 0.5$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ba cặp công thức dễ bị đánh tráo nhất trong Phần A',
              content: String.raw`[Gợi ý tư duy] (1) **Xung khắc** ($AB = \emptyset \Rightarrow P(A+B) = P(A)+P(B)$) hoàn toàn khác **Độc lập** ($P(AB) = P(A)P(B)$); hai biến cố có xác suất dương không thể vừa xung khắc vừa độc lập! (2) $\mathrm{Var}(cX) = c^2\mathrm{Var}(X)$ (có bình phương, nên $\mathrm{Var}(-X) = \mathrm{Var}(X)$). (3) Trong phân phối Mũ $T \sim \mathrm{Exp}(\lambda)$, $\mathbb{E}(T) = 1/\lambda$ chứ KHÔNG phải $\lambda$ như Poisson!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Liên hệ giữa Poisson và phân phối Mũ (cùng tham số tốc độ $\\lambda$)',
              formula: String.raw`P(T > t) = P(N_t = 0) = \frac{(\lambda t)^0 e^{-\lambda t}}{0!} = e^{-\lambda t} \implies F_T(t) = 1 - e^{-\lambda t}`,
              condition: String.raw`[Gợi ý tư duy] Thời gian chờ $T$ đến sự kiện đầu tiên lớn hơn $t$ tương đương không có sự kiện nào xảy ra trong khoảng $[0, t]$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề cho biến rời rạc $X \\sim B(n; p)$ hoặc $\\mathcal{P}(\\lambda)$ với $n$ lớn và hỏi $P(X \\le a)$, $P(a < X \\le b)$.',
              method: String.raw`Tính $\mu_X, \sigma_X$ rồi xấp xỉ chuẩn tắc **có hiệu chỉnh liên tục** $\pm 0.5$ theo Mục 9.2 (Trang 10).`,
            },
            {
              signal:
                'Đề cho tổng $S_n = \\sum_{i=1}^n X_i$ hoặc trung bình $\\bar{X}$ của $n$ biến độc lập cùng phân phối (chưa biết phân phối gốc là chuẩn), $n$ lớn.',
              method: String.raw`Áp dụng Định lý Giới hạn Trung tâm (Mục 9.1): chuẩn hóa $S_n$ bằng $(n\mu, \sqrt{n}\sigma)$ hoặc $\bar{X}$ bằng $(\mu, \sigma/\sqrt{n})$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-review-ex1',
            title: '[Gợi ý tư duy] Ví dụ tự luyện áp dụng công thức Phần A: Xác suất toàn phần & Bayes (Mục 3.5)',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] *(File ` + '`Ôn tập XSTK.pdf`' + String.raw` là bảng tổng hợp công thức & bảng tra không kèm đề bài; ví dụ sau minh họa cách áp dụng trực tiếp Mục 3.4–3.5 Trang 4–5.)*
Một xưởng có 2 máy $A_1, A_2$ sản xuất tương ứng $60\%$ và $40\%$ tổng sản phẩm. Tỷ lệ phế phẩm của máy $A_1$ là $2\%$ và máy $A_2$ là $5\%$. Lấy ngẫu nhiên $1$ sản phẩm.
a) Tính xác suất lấy được phế phẩm ($B$).
b) Biết sản phẩm lấy ra là phế phẩm, tính xác suất nó do máy $A_2$ sản xuất.`,
            thinkingSteps: [
              String.raw`Kiểm tra $\{A_1, A_2\}$ là hệ đầy đủ: $A_1 \cap A_2 = \emptyset$ và $P(A_1) + P(A_2) = 0.6 + 0.4 = 1$.`,
              'Câu (a): áp dụng công thức xác suất đầy đủ cho $n = 2$ (Trang 5).',
              String.raw`Câu (b): áp dụng công thức Bayes $P(A_2 \mid B)$ (Trang 5).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Công thức xác suất đầy đủ ($n = 2$)',
                formula: String.raw`P(B) = P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) = (0.02)(0.60) + (0.05)(0.40) = 0.012 + 0.020 = 0.032`,
              },
              {
                type: 'formula',
                title: 'b) Công thức Bayes cho $P(A_2 \\mid B)$',
                formula: String.raw`P(A_2 \mid B) = \frac{P(B \mid A_2)P(A_2)}{P(B)} = \frac{0.05 \times 0.40}{0.032} = \frac{0.020}{0.032} = 0.625 \ (62.5\%)`,
              },
            ],
            pitfalls: [
              'Nhầm $P(B \\mid A_2) = 0.05$ với xác suất hậu nghiệm $P(A_2 \\mid B) = 0.625$.',
            ],
          },
          {
            id: 'mth00044-review-ex2',
            title: '[Gợi ý tư duy] Ví dụ tự luyện áp dụng Phần A: Xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh liên tục (Mục 8.2 & 9.2)',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] *(Ví dụ tự luyện minh họa Mục 8.2, 8.7 & 9.2 Trang 8–10 và Bảng tra $\Phi(z)$ Trang 90.)*
Cho biến ngẫu nhiên rời rạc $X \sim B(100;\ 0.4)$. Sử dụng xấp xỉ phân phối chuẩn có **hiệu chỉnh liên tục** và bảng tra $\Phi(z)$ Trang 90, tính gần đúng:
a) $P(X \le 45)$
b) $P(35 < X \le 45)$`,
            thinkingSteps: [
              'Tính kỳ vọng và độ lệch chuẩn của Nhị thức $B(100; 0.4)$: $\\mu_X = np = 40$, $\\sigma_X = \\sqrt{np(1-p)} = \\sqrt{24} \\approx 4.8990$.',
              'Áp dụng đúng 2 công thức Hiệu chỉnh liên tục ở Trang 10: $P(X \\le a) \\approx \\Phi\\!\\left(\\frac{a - \\mu_X + 0.5}{\\sigma_X}\\right)$ và $P(a < X \\le b) = P(X \\le b) - P(X \\le a)$.',
              'Tra bảng Chuẩn tắc Trang 90 (làm tròn $z$ đến 2 chữ số thập phân) và dùng tính chất $\\Phi(-z) = 1 - \\Phi(z)$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính $\\mu_X$ và $\\sigma_X$',
                formula: String.raw`\mu_X = np = 100 \times 0.4 = 40, \qquad \sigma_X = \sqrt{np(1-p)} = \sqrt{100 \times 0.4 \times 0.6} = \sqrt{24} \approx 4.8990`,
              },
              {
                type: 'formula',
                title: '2. Tính $P(X \\le 45)$ và $P(35 < X \\le 45)$ với hiệu chỉnh liên tục',
                formula: String.raw`\begin{aligned}
P(X \le 45) &\approx \Phi\!\left(\frac{45 - 40 + 0.5}{4.8990}\right) = \Phi(1.1227) \approx \Phi(1.12) = 0.8686 \\
P(X \le 35) &\approx \Phi\!\left(\frac{35 - 40 + 0.5}{4.8990}\right) = \Phi(-0.9186) \approx 1 - \Phi(0.92) = 1 - 0.8212 = 0.1788 \\
P(35 < X \le 45) &= P(X \le 45) - P(X \le 35) \approx 0.8686 - 0.1788 = 0.6898
\end{aligned}`,
                condition: String.raw`Tra bảng Trang 90: $\Phi(1.12) = 0.8686$, $\Phi(0.92) = 0.8212$. (Giá trị không làm tròn $z$: $0.8692 - 0.1792 = 0.6901$.)`,
              },
            ],
            pitfalls: [
              'Quên cộng $+0.5$ cho cả cận $35$ trong $P(35 < X \\le 45) = P(X \\le 45) - P(X \\le 35)$ (nếu trừ $-0.5$ ở $35$ thì thành $P(35 \\le X \\le 45)$!).',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc công thức cộng, nhân, De Morgan, xác suất toàn phần và Bayes.',
          'Phân biệt công thức PMF/CDF (rời rạc) với PDF/CDF (liên tục) và tính chất $P(X = c) = 0$.',
          'Nhớ chính xác $\\mathbb{E}$ và $\\mathrm{Var}$ của cả 7 phân phối: Bernoulli, Nhị thức, Poisson, Đều, Mũ, Chuẩn, Chuẩn tắc.',
          'Nắm 2 định lý biến đổi tuyến tính và tổng các BNN chuẩn độc lập.',
          'Chuẩn hóa đúng $S_n$ ($\\sqrt{n}\\sigma$) và $\\bar{X}$ ($\\sigma/\\sqrt{n}$) theo ĐL Giới hạn Trung tâm.',
          'Áp dụng đúng dấu $\\pm 0.5$ trong hiệu chỉnh liên tục cho các bất đẳng thức $\\le, <, (a, b]$.',
        ],
        flashcards: [
          {
            id: 'mth00044-review-fc1',
            question: 'Kỳ vọng và phương sai của Phân phối Đều $\\mathcal{U}([a, b])$ và Phân phối Mũ $\\mathrm{Exp}(\\lambda)$?',
            answer:
              'Đều: $\\mathbb{E}(X) = \\frac{a+b}{2}$, $\\mathrm{Var}(X) = \\frac{(b-a)^2}{12}$. Mũ: $\\mathbb{E}(T) = \\frac{1}{\\lambda}$, $\\mathrm{Var}(T) = \\frac{1}{\\lambda^2}$.',
            tag: 'Phân phối',
          },
          {
            id: 'mth00044-review-fc2',
            question: 'Nếu $X \\sim \\mathcal{N}(\\mu; \\sigma^2)$ thì $Y = aX + b$ có phân phối gì?',
            answer: String.raw`$Y = aX + b \sim \mathcal{N}(a\mu + b;\ a^2\sigma^2)$ (Định lý 1, Trang 9).`,
            tag: 'Phân phối chuẩn',
          },
          {
            id: 'mth00044-review-fc3',
            question: 'Công thức hiệu chỉnh liên tục cho $P(X \\le a)$ và $P(X < a)$ khi xấp xỉ rời rạc bởi chuẩn?',
            answer:
              '$P(X \\le a) \\approx \\Phi\\!\\left(\\frac{a - \\mu_X + 0.5}{\\sigma_X}\\right)$ và $P(X < a) \\approx \\Phi\\!\\left(\\frac{a - \\mu_X - 0.5}{\\sigma_X}\\right)$.',
            tag: 'CLT',
          },
          {
            id: 'mth00044-review-fc4',
            question: 'Công thức De Morgan trên hai biến cố $A, B$?',
            answer:
              '$\\overline{A + B} = \\bar{A} \\cdot \\bar{B}$ và $\\overline{AB} = \\bar{A} + \\bar{B}$.',
            tag: 'Biến cố',
          },
          {
            id: 'mth00044-review-fc5',
            question: 'Nếu $X_1, \\dots, X_n$ độc lập cùng phân phối $(\\mu, \\sigma^2)$ và $n$ đủ lớn, $S_n$ và $\\bar{X}$ được chuẩn hóa thế nào?',
            answer:
              '$Z_n = \\dfrac{S_n - n\\mu}{\\sqrt{n\\sigma^2}} \\sim \\mathcal{N}(0;1)$ và $Z_n = \\dfrac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}} \\sim \\mathcal{N}(0;1)$.',
            tag: 'CLT',
          },
        ],
      },

      {
        id: 'MTH00044-review-t2',
        title:
          'Phần B (Mục 1–4) — Tổng hợp Thống kê mô tả, Khoảng tin cậy & Kiểm định giả thuyết 1–2 mẫu',
        summary:
          'Toàn bộ bảng tra công thức Thống kê cốt lõi từ Phần B (Trang 43–46, Ôn tập XSTK HCMUS): thống kê mô tả tổng thể vs. mẫu, khoảng tin cậy & chọn cỡ mẫu cho trung bình và tỷ lệ, kiểm định giả thuyết 1 mẫu và 2 mẫu độc lập.',
        keywords: [
          'thống kê mô tả',
          'khoảng tin cậy trung bình',
          'khoảng tin cậy tỷ lệ',
          'sai số ước lượng',
          'chọn cỡ mẫu',
          'kiểm định một mẫu',
          'kiểm định hai mẫu độc lập',
          'miền bác bỏ',
          'p-giá trị',
        ],
        coreTheory: [
          {
            type: 'table',
            title: '1. Thống kê mô tả: Tổng thể ($N$) vs. Mẫu ($n$) (Trang 43)',
            headers: ['Độ đo', 'Tổng thể (kích thước $N$)', 'Mẫu (kích thước $n$)'],
            rows: [
              [
                'Trung bình',
                String.raw`$\mu = \dfrac{1}{N}\sum_{i=1}^{N} x_i$`,
                String.raw`$\bar{x} = \dfrac{1}{n}\sum_{i=1}^{n} x_i$`,
              ],
              [
                'Phương sai',
                String.raw`$\sigma^2 = \dfrac{1}{N}\sum_{i=1}^{N}(x_i - \mu)^2$`,
                String.raw`$s^2 = \dfrac{1}{n - 1}\sum_{i=1}^{n}(x_i - \bar{x})^2$`,
              ],
              [
                'Độ lệch chuẩn',
                String.raw`$\sigma = \sqrt{\sigma^2}$`,
                String.raw`$s = \sqrt{s^2}$`,
              ],
            ],
          },
          {
            type: 'table',
            title: String.raw`2.1 Khoảng tin cậy cho trung bình $\mu \in [\bar{x} - \varepsilon;\ \bar{x} + \varepsilon]$ (Trang 43)`,
            headers: ['Trường hợp phương sai', '$n > 30$', '$n \\le 30$ (mẫu có phân phối chuẩn)'],
            rows: [
              [
                String.raw`$\sigma^2$ đã biết`,
                String.raw`$\varepsilon = z_{1 - \alpha/2}\dfrac{\sigma}{\sqrt{n}}$`,
                String.raw`$\varepsilon = z_{1 - \alpha/2}\dfrac{\sigma}{\sqrt{n}}$`,
              ],
              [
                String.raw`$\sigma^2$ chưa biết`,
                String.raw`$\varepsilon = z_{1 - \alpha/2}\dfrac{s}{\sqrt{n}}$`,
                String.raw`$\varepsilon = t_{1 - \alpha/2}^{n - 1}\dfrac{s}{\sqrt{n}}$`,
              ],
            ],
            content: String.raw`**Chọn cỡ mẫu để $\varepsilon \le \varepsilon^*$**: $n \ge \left(z_{1-\alpha/2}\dfrac{\sigma}{\varepsilon^*}\right)^2$ (nếu $\sigma$ chưa biết thì thay bởi $s$).`,
          },
          {
            type: 'formula',
            title: '2.2 Khoảng tin cậy & Chọn cỡ mẫu cho tỷ lệ $p$ (Trang 43–44)',
            formula: String.raw`\begin{aligned}
p &\in [\hat{p} - \varepsilon;\ \hat{p} + \varepsilon], \qquad \varepsilon = z_{1 - \alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \\
\varepsilon \le \varepsilon^* &\implies \begin{cases} n \ge \left(\dfrac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \hat{p}(1 - \hat{p}), & \text{known } \hat{p} \\ n \ge \left(\dfrac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \cdot 0.25, & \text{unknown } \hat{p} \end{cases}
\end{aligned}`,
            condition: String.raw`Khi chưa biết $\hat{p}$, dùng chặn trên cực đại $\hat{p}(1 - \hat{p}) \le 0.25$ (đạt được tại $\hat{p} = 0.5$) và luôn làm tròn LÊN số nguyên $n$.`,
          },
          {
            type: 'table',
            title: '3. Kiểm định giả thuyết một mẫu — Thống kê kiểm định (Trang 44–45)',
            headers: ['Bài toán', '$n > 30$', '$n \\le 30$ (mẫu có pp chuẩn)'],
            rows: [
              [
                String.raw`Kỳ vọng ($\sigma^2$ đã biết)`,
                String.raw`$Z_0 = \dfrac{\bar{X} - \mu_0}{\sigma / \sqrt{n}} \sim \mathcal{N}(0; 1)$`,
                String.raw`$Z_0 = \dfrac{\bar{X} - \mu_0}{\sigma / \sqrt{n}} \sim \mathcal{N}(0; 1)$`,
              ],
              [
                String.raw`Kỳ vọng ($\sigma^2$ chưa biết)`,
                String.raw`$Z_0 = \dfrac{\bar{X} - \mu_0}{S / \sqrt{n}} \sim \mathcal{N}(0; 1)$`,
                String.raw`$T_0 = \dfrac{\bar{X} - \mu_0}{S / \sqrt{n}} \sim T(n - 1)$`,
              ],
              [
                String.raw`Tỷ lệ ($p$ với $p_0$)`,
                String.raw`$Z_0 = \dfrac{\hat{P} - p_0}{\sqrt{p_0(1 - p_0)/n}} \sim \mathcal{N}(0; 1)$`,
                String.raw`Dùng xấp xỉ $Z_0$ khi $np_0 \ge 5, n(1-p_0) \ge 5$`,
              ],
            ],
            content:
              String.raw`3 cặp giả thuyết: $(H_0: \theta = \theta_0,\ H_1: \theta \neq \theta_0)$; $(H_0: \theta \le \theta_0,\ H_1: \theta > \theta_0)$; $(H_0: \theta \ge \theta_0,\ H_1: \theta < \theta_0)$. (Lưu ý: bảng trang 44 PDF bị lỗi font in ký hiệu $\neq$ thành ` +
              '`=`' +
              String.raw`, cần đọc đúng là đối thuyết hai phía $\neq$.)`,
          },
          {
            type: 'table',
            title: 'Bảng Miền bác bỏ & $p$-giá trị dùng chung cho Mục 3 & Mục 4 (Trang 44)',
            headers: ['Đối thuyết $H_1$', 'Thống kê $Z$ (Miền bác bỏ / $p$-giá trị)', 'Thống kê $T$ (Miền bác bỏ / $p$-giá trị)'],
            rows: [
              [
                String.raw`$\neq$ (hai phía)`,
                String.raw`$|z_0| > z_{1-\alpha/2}$; $\ p = 2[1 - \Phi(|z_0|)]$`,
                String.raw`$|t_0| > t_{1-\alpha/2}^{df}$; $\ p = 2P(t^{df} \ge |t_0|)$`,
              ],
              [
                String.raw`$>$ (một phía phải)`,
                String.raw`$z_0 > z_{1-\alpha}$; $\ p = 1 - \Phi(z_0)$`,
                String.raw`$t_0 > t_{1-\alpha}^{df}$; $\ p = P(t^{df} \ge t_0)$`,
              ],
              [
                String.raw`$<$ (một phía trái)`,
                String.raw`$z_0 < -z_{1-\alpha}$; $\ p = \Phi(z_0)$`,
                String.raw`$t_0 < -t_{1-\alpha}^{df}$; $\ p = P(t^{df} \le t_0)$`,
              ],
            ],
            content: String.raw`Với 1 mẫu: $df = n - 1$; với 2 mẫu độc lập: $df = n_1 + n_2 - 2$ (TH 3) hoặc $df$ Welch (TH 4).`,
          },
          {
            type: 'formula',
            title: '4. Kiểm định giả thuyết hai mẫu độc lập — 4 TH kỳ vọng & So sánh hai tỷ lệ (Trang 45–46)',
            formula: String.raw`\begin{aligned}
\text{(1) Known } \sigma^2: \quad Z_0 &= \frac{\bar{X}_1 - \bar{X}_2 - D_0}{\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}} \sim \mathcal{N}(0; 1) \\
\text{(2) Unknown } \sigma^2,\ \text{large}: \quad Z_0 &= \frac{\bar{X}_1 - \bar{X}_2 - D_0}{\sqrt{\dfrac{S_1^2}{n_1} + \dfrac{S_2^2}{n_2}}} \sim \mathcal{N}(0; 1) \\
\text{(3) Small, } \sigma_1^2 = \sigma_2^2: \quad T_0 &= \frac{\bar{X}_1 - \bar{X}_2 - D_0}{\sqrt{S_P^2\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}} \sim T(n_1 + n_2 - 2), \quad S_P^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2} \\
\text{(4) Small, } \sigma_1^2 \neq \sigma_2^2: \quad T_0 &= \frac{\bar{X}_1 - \bar{X}_2 - D_0}{\sqrt{\dfrac{S_1^2}{n_1} + \dfrac{S_2^2}{n_2}}} \sim T(df), \quad df = \frac{(S_1^2/n_1 + S_2^2/n_2)^2}{\dfrac{(S_1^2/n_1)^2}{n_1 - 1} + \dfrac{(S_2^2/n_2)^2}{n_2 - 1}} \\
\text{(4.2) Two proportions}: \quad Z_0 &= \frac{\hat{P}_1 - \hat{P}_2 - D_0}{\sqrt{\hat{P}(1 - \hat{P})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}} \sim \mathcal{N}(0; 1)
\end{aligned}`,
            condition: String.raw`Miền bác bỏ và $p$-giá trị sử dụng đúng bảng ở Mục 3.1 (Trang 44). Trong (4.2), tỷ lệ gộp $\hat{P} = \dfrac{X_1 + X_2}{n_1 + n_2}$.`,
          },
          {
            type: 'diagram',
            title: 'Sơ đồ định tuyến nhanh các bài toán Thống kê suy diễn (Phần B)',
            mermaid: String.raw`flowchart LR
  IN{"Yêu cầu đề bài?"}
  IN -- "Tìm khoảng tin cậy / cỡ mẫu n" --> CI{"Tham số?"}
  CI -- "Trung bình mu" --> CI1["xbar +/- eps (Z nếu biết sigma hoặc n>30; T nếu chưa biết và n<=30)"]
  CI -- "Tỷ lệ p" --> CI2["p_hat +/- z * sqrt(p_hat(1-p_hat)/n); cỡ mẫu dùng 0.25 nếu chưa biết p_hat"]
  IN -- "Kiểm định giả thuyết" --> HT{"Số mẫu?"}
  HT -- "1 mẫu" --> HT1["Kỳ vọng (Z0 / T0) hoặc Tỷ lệ (Z0 dùng p0)"]
  HT -- "2 mẫu độc lập" --> HT2["Kỳ vọng (4 TH: Z0 / Pooled T / Welch T) hoặc 2 Tỷ lệ (Z0 dùng P_hat gộp)"]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc thống nhất giữa Khoảng tin cậy 2 phía và Kiểm định 2 phía',
              content: String.raw`[Gợi ý tư duy] Với cùng mức $\alpha$ (độ tin cậy $1 - \alpha$), giả thuyết $H_0: \mu = \mu_0$ bị bác bỏ ở kiểm định 2 phía **khi và chỉ khi** $\mu_0$ nằm NGOÀI khoảng tin cậy $(1-\alpha)$ của $\mu$! Lưu ý cả Khoảng tin cậy 2 phía lẫn Kiểm định 2 phía đều dùng $1 - \alpha/2$, trong khi chọn cỡ mẫu luôn làm tròn **LÊN** (kể cả ra $600.01$ vẫn phải chọn $n = 601$).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Suy ra công thức chọn cỡ mẫu tỷ lệ $n \\ge (z_{1-\\alpha/2}/\\varepsilon^*)^2 \\cdot 0.25$',
              formula: String.raw`\varepsilon = z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}} \le \varepsilon^* \iff n \ge \left(\frac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \hat{p}(1-\hat{p}) \le \left(\frac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \cdot \frac{1}{4}`,
              condition: String.raw`Do bất đẳng thức AM–GM: $\hat{p}(1 - \hat{p}) \le \left(\dfrac{\hat{p} + 1 - \hat{p}}{2}\right)^2 = 0.25$, dấu bằng khi $\hat{p} = 0.5$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề yêu cầu "để sai số ước lượng không vượt quá $\\varepsilon^*$ (hoặc độ rộng khoảng tin cậy không quá $L$), cần khảo sát tối thiểu bao nhiêu..."',
              method: String.raw`Áp dụng công thức chọn cỡ mẫu Mục 2.1 hoặc 2.2 (chú ý nếu đề cho độ rộng $L = 2\varepsilon^*$ thì phải chia đôi $\varepsilon^* = L/2$ trước!), rồi lấy trần $\lceil n \rceil$.`,
            },
            {
              signal:
                'Đề yêu cầu kiểm định giả thuyết với hai mẫu độc lập nhưng không ghi $\\sigma_1, \\sigma_2$, hãy kiểm tra ngay cỡ mẫu $n_1, n_2$.',
              method: String.raw`Nếu $n_1 > 30, n_2 > 30$ dùng ngay TH 2 ($Z_0$); nếu mẫu nhỏ thì kiểm tra xem $\sigma_1^2 = \sigma_2^2$ (TH 3) hay $\sigma_1^2 \neq \sigma_2^2$ (TH 4).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-review-ex3',
            title: '[Gợi ý tư duy] Ví dụ tự luyện áp dụng Phần B (Mục 2): Khoảng tin cậy trung bình & Chọn cỡ mẫu tỷ lệ',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] *(Ví dụ tự luyện minh họa Mục 2.1–2.2 Trang 43–44 và Bảng tra Trang 90–91.)*
a) Đo trọng lượng một mẫu $n = 25$ sản phẩm (tổng thể có phân phối chuẩn) thu được $\bar{x} = 52\text{g}$ và độ lệch chuẩn mẫu $s = 6\text{g}$. Tìm khoảng tin cậy $95\%$ cho trọng lượng trung bình $\mu$.
b) Muốn ước lượng tỷ lệ sản phẩm đạt chuẩn với độ tin cậy $95\%$ và sai số ước lượng không quá $4\%$ (khi chưa có thông tin trước về $\hat{p}$), cần khảo sát tối thiểu bao nhiêu sản phẩm?`,
            thinkingSteps: [
              'Câu (a): $n = 25 \\le 30$, chưa biết $\\sigma^2$, mẫu chuẩn $\\implies$ dùng phân phối Student $t^{24}_{1-\\alpha/2} = t^{24}_{0.975} = 2.0639$ (Bảng Trang 91).',
              'Câu (b): độ tin cậy $95\\% \\implies z_{0.975} = 1.96$; chưa biết $\\hat{p}$ $\\implies$ dùng công thức nhân $0.25$ (Trang 44) và làm tròn lên.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Khoảng tin cậy $95\%$ cho trung bình $\mu$`,
                formula: String.raw`\begin{aligned}
\varepsilon &= t_{0.975}^{24} \cdot \frac{s}{\sqrt{n}} = 2.0639 \times \frac{6}{\sqrt{25}} = 2.0639 \times 1.2 \approx 2.4767 \\
\mu &\in [52 - 2.4767;\ 52 + 2.4767] = [49.5233;\ 54.4767]\text{ (g)}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Cỡ mẫu tối thiểu cho ước lượng tỷ lệ (chưa biết $\\hat{p}$)',
                formula: String.raw`n \ge \left(\frac{z_{0.975}}{\varepsilon^*}\right)^2 \cdot 0.25 = \left(\frac{1.96}{0.04}\right)^2 \times 0.25 = 49^2 \times 0.25 = 600.25 \implies n_{\min} = 601`,
              },
            ],
            pitfalls: [
              'Làm tròn $600.25$ xuống $600$ thay vì làm tròn lên $601$ (với $n=600$, sai số sẽ lớn hơn $0.04$!).',
              'Dùng nhầm $z_{0.975} = 1.96$ ở câu (a) khi $n = 25 \\le 30$ và chưa biết $\\sigma^2$.',
            ],
          },
          {
            id: 'mth00044-review-ex4',
            title: '[Gợi ý tư duy] Ví dụ tự luyện áp dụng Phần B (Mục 4.1): Kiểm định 2 mẫu độc lập cỡ lớn & đối chiếu p-value',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] *(Ví dụ tự luyện minh họa Mục 4.1 TH 2 Trang 45 và Bảng p-giá trị Trang 44.)*
So sánh điểm trung bình của 2 lớp độc lập: Lớp 1 có $n_1 = 40$, $\bar{x}_1 = 78$, $s_1 = 8$; Lớp 2 có $n_2 = 50$, $\bar{x}_2 = 74$, $s_2 = 10$. Với $\alpha = 0.05$, kiểm định xem điểm trung bình Lớp 1 có cao hơn Lớp 2 hay không (bằng cả miền bác bỏ và $p$-giá trị).`,
            thinkingSteps: [
              'Hai mẫu độc lập, chưa biết $\\sigma^2$, cả hai mẫu đều lớn ($n_1=40 > 30, n_2=50 > 30$) $\\implies$ dùng TH 2 (Trang 45): thống kê $Z_0$.',
              'Kiểm định Lớp 1 cao hơn Lớp 2 $\\implies H_0: \\mu_1 - \\mu_2 \\le 0$, $H_1: \\mu_1 - \\mu_2 > 0$ (một phía phải).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính thống kê $z_0$, miền bác bỏ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
z_0 &= \frac{78 - 74 - 0}{\sqrt{\dfrac{8^2}{40} + \dfrac{10^2}{50}}} = \frac{4}{\sqrt{1.6 + 2.0}} = \frac{4}{\sqrt{3.6}} \approx 2.1082 \\
W_{0.05} &= \{z_0 : z_0 > z_{0.95} = 1.6449\} \\
p\text{-value} &= 1 - \Phi(2.1082) \approx 1 - \Phi(2.11) = 1 - 0.9826 = 0.0174 \quad (\text{exact: } 0.0175)
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Kết luận',
                content: String.raw`Vì $z_0 \approx 2.1082 > 1.6449$ (và $p \approx 0.0175 \le 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ cơ sở kết luận điểm trung bình Lớp 1 cao hơn Lớp 2.`,
              },
            ],
            pitfalls: [
              'Tra nhầm $\\Phi(2.11)$ thành $p$-value trực tiếp mà quên lấy $1 - \\Phi(z_0)$ cho kiểm định một phía phải.',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ mẫu số $n - 1$ của phương sai mẫu $s^2$ (khác $N$ của phương sai tổng thể $\\sigma^2$).',
          'Thuộc bảng 3 công thức sai số ước lượng $\\varepsilon$ của khoảng tin cậy trung bình và công thức chọn cỡ mẫu.',
          'Luôn làm tròn LÊN số nguyên khi giải bài toán tìm cỡ mẫu tối thiểu $n$.',
          'Phân biệt đúng 4 trường hợp so sánh 2 kỳ vọng độc lập và công thức so sánh 2 tỷ lệ.',
          'Lưu ý lỗi font `=` thực ra là `$\\neq$` ở cột Đối thuyết trên trang 44 của PDF.',
        ],
        flashcards: [
          {
            id: 'mth00044-review-fc6',
            question: 'Khác biệt giữa công thức phương sai tổng thể $\\sigma^2$ và phương sai mẫu $s^2$?',
            answer:
              'Phương sai tổng thể chia cho $N$: $\\sigma^2 = \\frac{1}{N}\\sum(x_i - \\mu)^2$; phương sai mẫu hiệu chỉnh chia cho $n-1$: $s^2 = \\frac{1}{n-1}\\sum(x_i - \\bar{x})^2$.',
            tag: 'Thống kê mô tả',
          },
          {
            id: 'mth00044-review-fc7',
            question: 'Công thức sai số ước lượng $\\varepsilon$ của khoảng tin cậy cho trung bình khi $\\sigma^2$ chưa biết và $n \\le 30$ (mẫu chuẩn)?',
            answer:
              '$\\varepsilon = t_{1 - \\alpha/2}^{n-1}\\dfrac{s}{\\sqrt{n}}$.',
            tag: 'Khoảng tin cậy',
          },
          {
            id: 'mth00044-review-fc8',
            question: 'Công thức tìm cỡ mẫu $n$ để sai số ước lượng tỷ lệ $\\varepsilon \\le \\varepsilon^*$ khi chưa biết $\\hat{p}$?',
            answer:
              '$n \\ge \\left(\\dfrac{z_{1-\\alpha/2}}{\\varepsilon^*}\\right)^2 \\cdot 0.25$ (và luôn làm tròn lên số nguyên).',
            tag: 'Chọn cỡ mẫu',
          },
          {
            id: 'mth00044-review-fc9',
            question: 'Khi so sánh 2 kỳ vọng độc lập chưa biết $\\sigma^2$ với hai mẫu lớn ($n_1 > 30, n_2 > 30$), dùng thống kê nào?',
            answer:
              '$Z_0 = \\dfrac{\\bar{X}_1 - \\bar{X}_2 - D_0}{\\sqrt{S_1^2/n_1 + S_2^2/n_2}} \\sim \\mathcal{N}(0; 1)$.',
            tag: 'Kiểm định 2 mẫu',
          },
          {
            id: 'mth00044-review-fc10',
            question: 'Trong khoảng tin cậy tỷ lệ vs. kiểm định tỷ lệ 1 mẫu, biểu thức dưới căn bậc hai khác nhau ra sao?',
            answer:
              'Khoảng tin cậy dùng $\\sqrt{\\hat{p}(1-\\hat{p})/n}$, còn kiểm định giả thuyết dùng $\\sqrt{p_0(1-p_0)/n}$ (vì tính dưới giả định $H_0: p = p_0$).',
            tag: 'Tỷ lệ',
          },
        ],
      },

      {
        id: 'MTH00044-review-t3',
        title: 'Phần B (Mục 5) — Hồi quy tuyến tính đơn & Hệ số tương quan',
        summary:
          'Toàn bộ hệ thống công thức Hồi quy tuyến tính đơn từ Trang 46 (Ôn tập XSTK HCMUS): 6 tổng cơ bản, S_xy, S_xx, S_yy, ước lượng hệ số β̂₁, β̂₀, phân rã biến thiên SSR–SST–SSE, hệ số xác định R² và hệ số tương quan r_XY.',
        keywords: [
          'hồi quy tuyến tính',
          'đường thẳng hồi quy',
          'Sxy',
          'Sxx',
          'Syy',
          'beta0',
          'beta1',
          'SSR',
          'SST',
          'SSE',
          'hệ số xác định R^2',
          'hệ số tương quan r',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '6 đại lượng thống kê ban đầu từ bảng dữ liệu $(x_i, y_i)$ (Trang 46)',
            items: [
              String.raw`Từ bảng dữ liệu gồm $n$ cặp quan sát $(x_1, y_1), \dots, (x_n, y_n)$, tính trước $6$ đại lượng cơ bản:`,
              String.raw`$n$; $\quad \sum_{i=1}^{n} x_i$; $\quad \sum_{i=1}^{n} x_i^2$; $\quad \sum_{i=1}^{n} y_i$; $\quad \sum_{i=1}^{n} y_i^2$; $\quad \sum_{i=1}^{n} x_i y_i$.`,
              String.raw`Phương trình **đường thẳng hồi quy tuyến tính**: $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Các tổng bình phương và tích chéo $S_{xy}, S_{xx}, S_{yy}$ (Trang 46)',
            formula: String.raw`\begin{aligned}
S_{xy} &= \sum_{i=1}^{n} x_i y_i - \frac{1}{n}\left(\sum_{i=1}^{n} x_i\right)\left(\sum_{i=1}^{n} y_i\right) = \sum_{i=1}^{n} x_i y_i - n\bar{x}\bar{y} \\
S_{xx} &= \sum_{i=1}^{n} x_i^2 - \frac{1}{n}\left(\sum_{i=1}^{n} x_i\right)^2 = \sum_{i=1}^{n} x_i^2 - n\bar{x}^2 \\
S_{yy} &= \sum_{i=1}^{n} y_i^2 - \frac{1}{n}\left(\sum_{i=1}^{n} y_i\right)^2 = \sum_{i=1}^{n} y_i^2 - n\bar{y}^2
\end{aligned}`,
            condition: String.raw`Kiểm tra nhanh: luôn có $S_{xx} > 0$ và $S_{yy} \ge 0$; còn $S_{xy}$ có thể dương, âm hoặc bằng $0$.`,
          },
          {
            type: 'formula',
            title: 'Hệ số hồi quy $\\hat{\\beta}_1, \\hat{\\beta}_0$ (Trang 46)',
            formula: String.raw`\begin{aligned}
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} \\
\hat{\beta}_0 &= \frac{1}{n}\sum_{i=1}^{n} y_i - \hat{\beta}_1 \frac{1}{n}\sum_{i=1}^{n} x_i = \bar{y} - \hat{\beta}_1 \bar{x}
\end{aligned}`,
            condition: String.raw`Đường thẳng hồi quy $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ luôn đi qua điểm trọng tâm $(\bar{x}, \bar{y})$.`,
          },
          {
            type: 'formula',
            title: 'Độ đo sự biến thiên ($SSR, SST, SSE$), Hệ số xác định $R^2$ & Hệ số tương quan $r_{XY}$ (Trang 46)',
            formula: String.raw`\begin{aligned}
SSR &= \hat{\beta}_1 S_{xy}, \qquad SST = S_{yy}, \qquad SSE = SST - SSR \\
R^2 &= \frac{SSR}{SST} = r_{XY}^2 \in [0; 1] \\
r_{XY} &= \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} \in [-1; 1]
\end{aligned}`,
            condition: String.raw`Hệ số tương quan $r_{XY}$ luôn **cùng dấu với $\hat{\beta}_1$** (và cùng dấu với $S_{xy}$). Luôn thỏa $0 \le SSR \le SST$ và $SSE \ge 0$.`,
          },
          {
            type: 'table',
            title: 'Tóm tắt ý nghĩa các đại lượng Hồi quy tuyến tính',
            headers: ['Ký hiệu', 'Tên gọi', 'Ý nghĩa nhanh khi làm bài'],
            rows: [
              [String.raw`$\hat{\beta}_1$`, 'Hệ số góc (slope)', 'Khi $x$ tăng $1$ đơn vị, $\\hat{y}$ thay đổi trung bình $\\hat{\\beta}_1$ đơn vị.'],
              [String.raw`$\hat{\beta}_0$`, 'Hệ số chặn (intercept)', 'Giá trị dự báo $\\hat{y}$ tại $x = 0$, thỏa $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$.'],
              [String.raw`$SST = S_{yy}$`, 'Tổng bình phương toàn phần', 'Tổng độ biến thiên của $y$ quanh $\\bar{y}$: $\\sum (y_i - \\bar{y})^2$.'],
              [String.raw`$SSR = \hat{\beta}_1 S_{xy}$`, 'Tổng bình phương hồi quy', 'Phần biến thiên của $y$ được mô hình hồi quy giải thích: $\\sum(\\hat{y}_i - \\bar{y})^2$.'],
              [String.raw`$SSE = SST - SSR$`, 'Tổng bình phương sai số', 'Phần biến thiên chưa giải thích được (phần dư): $\\sum(y_i - \\hat{y}_i)^2$.'],
              [String.raw`$R^2 = SSR/SST$`, 'Hệ số xác định', 'Tỷ lệ phần trăm biến thiên của $y$ được giải thích bởi $x$ ($R^2 \\in [0; 1]$).'],
              [String.raw`$r_{XY}$`, 'Hệ số tương quan mẫu', 'Đo mức độ & chiều tương quan tuyến tính giữa $X$ và $Y$ ($r_{XY} \\in [-1; 1]$).'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tự kiểm tra kết quả bấm máy Hồi quy trong 5 giây',
              content: String.raw`[Gợi ý tư duy] Sau khi tính xong $S_{xx}, S_{yy}, S_{xy}, \hat{\beta}_1, \hat{\beta}_0, SSR, SSE, R^2, r_{XY}$, hãy quét 4 chốt kiểm tra: (1) $S_{xx} > 0, S_{yy} > 0$; (2) $r_{XY}$ và $\hat{\beta}_1$ phải **cùng dấu**; (3) $|r_{XY}| \le 1$ và $0 \le R^2 \le 1$; (4) $r_{XY}^2$ phải khớp chính xác với $\dfrac{SSR}{SST}$! Nếu một trong 4 chốt bị lệch (ví dụ $R^2 > 1$ hay $SSE < 0$), chắc chắn đã bấm nhầm một trong 6 tổng ban đầu.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh nhanh $R^2 = r_{XY}^2$ từ công thức Trang 46',
              formula: String.raw`R^2 = \frac{SSR}{SST} = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}} = \frac{\left(\dfrac{S_{xy}}{S_{xx}}\right) S_{xy}}{S_{yy}} = \frac{S_{xy}^2}{S_{xx} S_{yy}} = \left(\frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}}\right)^2 = r_{XY}^2`,
              condition: String.raw`Đẳng thức $R^2 = r_{XY}^2$ đúng cho mô hình hồi quy tuyến tính đơn (1 biến độc lập $x$).`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề cho bảng $n$ cặp số liệu $(x_i, y_i)$ hoặc cho sẵn $6$ tổng ($n, \\sum x_i, \\sum x_i^2, \\sum y_i, \\sum y_i^2, \\sum x_i y_i$), hỏi phương trình hồi quy, dự báo $\\hat{y}$, $R^2$ hoặc $r_{XY}$.',
              method: String.raw`Tính tuần tự 4 tầng: (1) $S_{xx}, S_{yy}, S_{xy}$; (2) $\hat{\beta}_1 = S_{xy}/S_{xx}$ rồi $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$; (3) $SSR, SST, SSE$; (4) $R^2$ và $r_{XY}$.`,
              note: 'Nếu đề yêu cầu dự báo $\\hat{y}$ tại $x = x_0$, chỉ cần thế $x_0$ vào $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_0$.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-review-ex5',
            title: '[Gợi ý tư duy] Ví dụ tự luyện áp dụng Phần B (Mục 5): Hồi quy tuyến tính hoàn chỉnh từ bảng dữ liệu',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] *(Ví dụ tự luyện minh họa trọn vẹn mọi công thức Mục 5 Trang 46.)*
Khảo sát mối liên hệ giữa số giờ tự học $x$ và điểm kiểm tra $y$ của $n = 5$ sinh viên:
$$(x_i, y_i) \in \{(2, 5),\ (4, 6),\ (6, 7),\ (8, 9),\ (10, 10)\}$$
a) Viết phương trình đường thẳng hồi quy tuyến tính $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ và dự báo điểm khi sinh viên học $x = 7$ giờ.
b) Tính $SSR$, $SST$, $SSE$, hệ số xác định $R^2$ và hệ số tương quan $r_{XY}$.`,
            thinkingSteps: [
              'Lập bảng tính $6$ đại lượng cơ bản: $n, \\sum x_i, \\sum x_i^2, \\sum y_i, \\sum y_i^2, \\sum x_i y_i$.',
              'Áp dụng công thức Trang 46 tính $S_{xx}, S_{yy}, S_{xy}$, sau đó tìm $\\hat{\\beta}_1, \\hat{\\beta}_0$ và thế $x = 7$.',
              'Tính $SSR = \\hat{\\beta}_1 S_{xy}$, $SST = S_{yy}$, $SSE = SST - SSR$, rồi kiểm tra chéo $R^2 = SSR/SST$ với $r_{XY}^2$.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: '1. Bảng tính $6$ tổng cơ bản ($n = 5$)',
                headers: ['$i$', '$x_i$', '$y_i$', '$x_i^2$', '$y_i^2$', '$x_i y_i$'],
                rows: [
                  ['1', '2', '5', '4', '25', '10'],
                  ['2', '4', '6', '16', '36', '24'],
                  ['3', '6', '7', '36', '49', '42'],
                  ['4', '8', '9', '64', '81', '72'],
                  ['5', '10', '10', '100', '100', '100'],
                  ['**Tổng**', '**$30$**', '**$37$**', '**$220$**', '**$291$**', '**$248$**'],
                ],
                content: String.raw`Trung bình mẫu: $\bar{x} = \dfrac{30}{5} = 6$, $\bar{y} = \dfrac{37}{5} = 7.4$.`,
              },
              {
                type: 'formula',
                title: '2. Tính $S_{xx}, S_{yy}, S_{xy}$ và các hệ số hồi quy',
                formula: String.raw`\begin{aligned}
S_{xx} &= 220 - 5 \times 6^2 = 220 - 180 = 40 \\
S_{yy} &= 291 - 5 \times 7.4^2 = 291 - 273.8 = 17.2 \\
S_{xy} &= 248 - 5 \times 6 \times 7.4 = 248 - 222 = 26 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{26}{40} = 0.65, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x} = 7.4 - 0.65 \times 6 = 3.5
\end{aligned}`,
                condition: String.raw`Đường thẳng hồi quy: $\hat{y} = 3.5 + 0.65x$. Dự báo tại $x = 7$: $\hat{y}(7) = 3.5 + 0.65(7) = 8.05$ điểm.`,
              },
              {
                type: 'formula',
                title: '3. Tính $SSR, SST, SSE, R^2$ và $r_{XY}$',
                formula: String.raw`\begin{aligned}
SSR &= \hat{\beta}_1 S_{xy} = 0.65 \times 26 = 16.9, \qquad SST = S_{yy} = 17.2 \\
SSE &= SST - SSR = 17.2 - 16.9 = 0.3 \\
R^2 &= \frac{SSR}{SST} = \frac{16.9}{17.2} \approx 0.9826 \ (98.26\%) \\
r_{XY} &= \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{26}{\sqrt{40 \times 17.2}} = \frac{26}{\sqrt{688}} \approx +0.9912
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo: $r_{XY} > 0$ cùng dấu $\hat{\beta}_1 = 0.65 > 0$, và $r_{XY}^2 = 0.9912^2 \approx 0.9825 \approx R^2$.`,
              },
            ],
            pitfalls: [
              'Nhầm thứ tự $\\hat{\\beta}_0$ và $\\hat{\\beta}_1$ trong phương trình $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$ (nhớ $\\hat{\\beta}_1$ luôn nhân với $x$).',
              'Dùng $S_{xy}/S_{yy}$ thay vì $S_{xy}/S_{xx}$ khi tính $\\hat{\\beta}_1$.',
              'Tính $r_{XY} = \\sqrt{R^2}$ nhưng quên lấy dấu âm khi $\\hat{\\beta}_1 < 0$!',
            ],
          },
        ],
        quickChecklist: [
          'Tính đúng $6$ đại lượng cơ bản ($n, \\sum x_i, \\sum x_i^2, \\sum y_i, \\sum y_i^2, \\sum x_i y_i$) — có thể đối chiếu bằng chế độ thống kê 2 biến trên máy tính Casio.',
          'Phân biệt $\\sum x_i^2$ (tổng bình phương) và $(\\sum x_i)^2$ (bình phương của tổng) khi tính $S_{xx}, S_{yy}$.',
          'Nhớ $\\hat{\\beta}_1 = S_{xy}/S_{xx}$ và $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$.',
          'Nhớ $SSR = \\hat{\\beta}_1 S_{xy}$, $SST = S_{yy}$, $SSE = SST - SSR$.',
          'Luôn kiểm tra $r_{XY}$ cùng dấu $\\hat{\\beta}_1$, $r_{XY} \\in [-1; 1]$ và $R^2 = r_{XY}^2 \\in [0; 1]$.',
        ],
        flashcards: [
          {
            id: 'mth00044-review-fc11',
            question: 'Công thức tính $S_{xy}, S_{xx}, S_{yy}$ trong Hồi quy tuyến tính (Trang 46)?',
            answer:
              '$S_{xy} = \\sum x_i y_i - n\\bar{x}\\bar{y}$; $S_{xx} = \\sum x_i^2 - n\\bar{x}^2$; $S_{yy} = \\sum y_i^2 - n\\bar{y}^2$.',
            tag: 'Hồi quy',
          },
          {
            id: 'mth00044-review-fc12',
            question: 'Công thức ước lượng hệ số góc $\\hat{\\beta}_1$ và hệ số chặn $\\hat{\\beta}_0$?',
            answer:
              '$\\hat{\\beta}_1 = \\dfrac{S_{xy}}{S_{xx}}$ và $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$.',
            tag: 'Hồi quy',
          },
          {
            id: 'mth00044-review-fc13',
            question: 'Công thức tính $SSR, SST, SSE$ và Hệ số xác định $R^2$?',
            answer:
              '$SSR = \\hat{\\beta}_1 S_{xy}$, $SST = S_{yy}$, $SSE = SST - SSR$, và $R^2 = \\dfrac{SSR}{SST} = r_{XY}^2 \\in [0; 1]$.',
            tag: 'Hồi quy',
          },
          {
            id: 'mth00044-review-fc14',
            question: 'Công thức hệ số tương quan $r_{XY}$ và quan hệ dấu với $\\hat{\\beta}_1$?',
            answer:
              '$r_{XY} = \\dfrac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}} \\in [-1; 1]$, luôn cùng dấu với $\\hat{\\beta}_1$.',
            tag: 'Tương quan',
          },
        ],
      },

      {
        id: 'MTH00044-review-t4',
        title:
          'Bảng tra Phân phối Chuẩn tắc & Phân phối Student — Kỹ năng tra bảng phòng thi HCMUS',
        summary:
          'Nguyên bản Bảng tra Phân phối Chuẩn tắc Φ(z) (Trang 90) và Bảng tra Phân phối Student t_α^n (Trang 91) từ file Ôn tập XSTK HCMUS, kèm bảng phân vị vàng đi thi và hướng dẫn tra xuôi/tra ngược tránh bẫy đuôi trái–đuôi phải.',
        keywords: [
          'bảng tra chuẩn tắc',
          'bảng tra student',
          'Phi(z)',
          'phân vị chuẩn tắc',
          'phân vị student',
          'tra bảng phòng thi',
          'z_0.975',
          'z_0.95',
          't_alpha^n',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Quy ước Bảng tra Chuẩn tắc HCMUS (Trang 90)',
            formula: String.raw`\Phi(z) = P(Z \le z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}} e^{-\frac{1}{2}u^2}\,du, \qquad \Phi(-z) = 1 - \Phi(z)`,
            condition: String.raw`Hàng đầu là phần nguyên + chữ số thập phân thứ nhất ($0.0 \dots 3.4$); cột là chữ số thập phân thứ hai ($0.00 \dots 0.09$). Giá trị trong bảng là diện tích tích lũy **bên trái** $z$ (nên luôn $\ge 0.5000$).`,
          },
          {
            type: 'table',
            title: 'Các phân vị Chuẩn tắc "vàng" thường gặp nhất trong đề thi',
            headers: ['Mức ý nghĩa $\\alpha$', 'Độ tin cậy $1 - \\alpha$', 'Một phía: $z_{1-\\alpha}$', 'Hai phía / KTC: $z_{1-\\alpha/2}$'],
            rows: [
              ['$10\\%$ ($0.10$)', '$90\\%$', '$z_{0.90} \\approx 1.2816$ ($1.28$)', '$z_{0.95} \\approx 1.6449$ ($1.645$)'],
              ['$5\\%$ ($0.05$)', '$95\\%$', '$z_{0.95} \\approx 1.6449$ ($1.645$)', '$z_{0.975} = 1.9600$ ($1.96$)'],
              ['$3\\%$ ($0.03$)', '$97\\%$', '$z_{0.97} \\approx 1.8808$ ($1.88$)', '$z_{0.985} \\approx 2.1701$ ($2.17$)'],
              ['$2\\%$ ($0.02$)', '$98\\%$', '$z_{0.98} \\approx 2.0537$ ($2.05$)', '$z_{0.99} \\approx 2.3263$ ($2.33$)'],
              ['$1\\%$ ($0.01$)', '$99\\%$', '$z_{0.99} \\approx 2.3263$ ($2.33$)', '$z_{0.995} \\approx 2.5758$ ($2.576$)'],
            ],
          },
          {
            type: 'table',
            title: 'Bảng tra Phân phối Chuẩn tắc $\\Phi(z) = P(Z \\le z)$ (Nguyên bản Trang 90)',
            headers: ['$z$', '0.00', '0.01', '0.02', '0.03', '0.04', '0.05', '0.06', '0.07', '0.08', '0.09'],
            rows: [
              ['0.0', '0.5000', '0.5040', '0.5080', '0.5120', '0.5160', '0.5199', '0.5239', '0.5279', '0.5319', '0.5359'],
              ['0.1', '0.5398', '0.5438', '0.5478', '0.5517', '0.5557', '0.5596', '0.5636', '0.5675', '0.5714', '0.5753'],
              ['0.2', '0.5793', '0.5832', '0.5871', '0.5910', '0.5948', '0.5987', '0.6026', '0.6064', '0.6103', '0.6141'],
              ['0.3', '0.6179', '0.6217', '0.6255', '0.6293', '0.6331', '0.6368', '0.6406', '0.6443', '0.6480', '0.6517'],
              ['0.4', '0.6554', '0.6591', '0.6628', '0.6664', '0.6699', '0.6736', '0.6772', '0.6808', '0.6844', '0.6879'],
              ['0.5', '0.6915', '0.6950', '0.6985', '0.7019', '0.7054', '0.7088', '0.7123', '0.7157', '0.7190', '0.7224'],
              ['0.6', '0.7257', '0.7291', '0.7324', '0.7357', '0.7389', '0.7422', '0.7454', '0.7486', '0.7517', '0.7549'],
              ['0.7', '0.7580', '0.7611', '0.7642', '0.7673', '0.7704', '0.7734', '0.7764', '0.7794', '0.7823', '0.7852'],
              ['0.8', '0.7881', '0.7910', '0.7939', '0.7967', '0.7995', '0.8023', '0.8051', '0.8078', '0.8106', '0.8133'],
              ['0.9', '0.8159', '0.8186', '0.8212', '0.8238', '0.8264', '0.8289', '0.8315', '0.8340', '0.8365', '0.8389'],
              ['1.0', '0.8413', '0.8438', '0.8461', '0.8485', '0.8508', '0.8531', '0.8554', '0.8577', '0.8599', '0.8621'],
              ['1.1', '0.8643', '0.8665', '0.8686', '0.8708', '0.8729', '0.8749', '0.8770', '0.8790', '0.8810', '0.8830'],
              ['1.2', '0.8849', '0.8869', '0.8888', '0.8907', '0.8925', '0.8944', '0.8962', '0.8980', '0.8997', '0.9015'],
              ['1.3', '0.9032', '0.9049', '0.9066', '0.9082', '0.9099', '0.9115', '0.9131', '0.9147', '0.9162', '0.9177'],
              ['1.4', '0.9192', '0.9207', '0.9222', '0.9236', '0.9251', '0.9265', '0.9279', '0.9292', '0.9306', '0.9319'],
              ['1.5', '0.9332', '0.9345', '0.9357', '0.9370', '0.9382', '0.9394', '0.9406', '0.9418', '0.9429', '0.9441'],
              ['1.6', '0.9452', '0.9463', '0.9474', '0.9484', '0.9495', '0.9505', '0.9515', '0.9525', '0.9535', '0.9545'],
              ['1.7', '0.9554', '0.9564', '0.9573', '0.9582', '0.9591', '0.9599', '0.9608', '0.9616', '0.9625', '0.9633'],
              ['1.8', '0.9641', '0.9649', '0.9656', '0.9664', '0.9671', '0.9678', '0.9686', '0.9693', '0.9699', '0.9706'],
              ['1.9', '0.9713', '0.9719', '0.9726', '0.9732', '0.9738', '0.9744', '0.9750', '0.9756', '0.9762', '0.9767'],
              ['2.0', '0.9772', '0.9778', '0.9783', '0.9788', '0.9793', '0.9798', '0.9803', '0.9808', '0.9812', '0.9817'],
              ['2.1', '0.9821', '0.9826', '0.9830', '0.9834', '0.9838', '0.9842', '0.9846', '0.9850', '0.9854', '0.9857'],
              ['2.2', '0.9861', '0.9864', '0.9868', '0.9871', '0.9875', '0.9878', '0.9881', '0.9884', '0.9887', '0.9890'],
              ['2.3', '0.9893', '0.9896', '0.9898', '0.9901', '0.9904', '0.9906', '0.9909', '0.9911', '0.9913', '0.9916'],
              ['2.4', '0.9918', '0.9920', '0.9922', '0.9925', '0.9927', '0.9929', '0.9931', '0.9932', '0.9934', '0.9936'],
              ['2.5', '0.9938', '0.9940', '0.9941', '0.9943', '0.9945', '0.9946', '0.9948', '0.9949', '0.9951', '0.9952'],
              ['2.6', '0.9953', '0.9955', '0.9956', '0.9957', '0.9959', '0.9960', '0.9961', '0.9962', '0.9963', '0.9964'],
              ['2.7', '0.9965', '0.9966', '0.9967', '0.9968', '0.9969', '0.9970', '0.9971', '0.9972', '0.9973', '0.9974'],
              ['2.8', '0.9974', '0.9975', '0.9976', '0.9977', '0.9977', '0.9978', '0.9979', '0.9979', '0.9980', '0.9981'],
              ['2.9', '0.9981', '0.9982', '0.9982', '0.9983', '0.9984', '0.9984', '0.9985', '0.9985', '0.9986', '0.9986'],
              ['3.0', '0.9987', '0.9987', '0.9987', '0.9988', '0.9988', '0.9989', '0.9989', '0.9989', '0.9990', '0.9990'],
              ['3.1', '0.9990', '0.9991', '0.9991', '0.9991', '0.9992', '0.9992', '0.9992', '0.9992', '0.9993', '0.9993'],
              ['3.2', '0.9993', '0.9993', '0.9994', '0.9994', '0.9994', '0.9994', '0.9994', '0.9995', '0.9995', '0.9995'],
              ['3.3', '0.9995', '0.9995', '0.9995', '0.9996', '0.9996', '0.9996', '0.9996', '0.9996', '0.9996', '0.9997'],
              ['3.4', '0.9997', '0.9997', '0.9997', '0.9997', '0.9997', '0.9997', '0.9997', '0.9997', '0.9997', '0.9998'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Quy ước Bảng tra Student HCMUS (Trang 91): Xác suất tích lũy BÊN TRÁI!',
            content: String.raw`Bảng Student Trang 91 định nghĩa $\alpha = P(T \le t_\alpha^n)$ (diện tích **bên trái** $t_\alpha^n$). Do đó:
- Khi làm **Khoảng tin cậy** hoặc **Kiểm định 2 phía** ở mức ý nghĩa $\alpha_0 = 0.05$: phải tra cột $1 - \alpha_0/2 = \mathbf{0.975}$!
- Khi làm **Kiểm định 1 phía** ở mức ý nghĩa $\alpha_0 = 0.05$: phải tra cột $1 - \alpha_0 = \mathbf{0.95}$!`,
          },
          {
            type: 'table',
            title: 'Bảng tra Phân phối Student $t_\\alpha^n$ với $\\alpha = P(T \\le t_\\alpha^n)$ (Nguyên bản Trang 91)',
            headers: ['$n$ \\ $\\alpha$', '0.60', '0.75', '0.90', '0.95', '0.975', '0.99', '0.995', '0.9995'],
            rows: [
              ['1', '0.3249', '1.0000', '3.0777', '6.3138', '12.7062', '31.8205', '63.6567', '636.6192'],
              ['2', '0.2887', '0.8165', '1.8856', '2.9200', '4.3027', '6.9646', '9.9248', '31.5991'],
              ['3', '0.2767', '0.7649', '1.6377', '2.3534', '3.1824', '4.5407', '5.8409', '12.9240'],
              ['4', '0.2707', '0.7407', '1.5332', '2.1318', '2.7764', '3.7469', '4.6041', '8.6103'],
              ['5', '0.2672', '0.7267', '1.4759', '2.0150', '2.5706', '3.3649', '4.0321', '6.8688'],
              ['6', '0.2648', '0.7176', '1.4398', '1.9432', '2.4469', '3.1427', '3.7074', '5.9588'],
              ['7', '0.2632', '0.7111', '1.4149', '1.8946', '2.3646', '2.9980', '3.4995', '5.4079'],
              ['8', '0.2619', '0.7064', '1.3968', '1.8595', '2.3060', '2.8965', '3.3554', '5.0413'],
              ['9', '0.2610', '0.7027', '1.3830', '1.8331', '2.2622', '2.8214', '3.2498', '4.7809'],
              ['10', '0.2602', '0.6998', '1.3722', '1.8125', '2.2281', '2.7638', '3.1693', '4.5869'],
              ['11', '0.2596', '0.6974', '1.3634', '1.7959', '2.2010', '2.7181', '3.1058', '4.4370'],
              ['12', '0.2590', '0.6955', '1.3562', '1.7823', '2.1788', '2.6810', '3.0545', '4.3178'],
              ['13', '0.2586', '0.6938', '1.3502', '1.7709', '2.1604', '2.6503', '3.0123', '4.2208'],
              ['14', '0.2582', '0.6924', '1.3450', '1.7613', '2.1448', '2.6245', '2.9768', '4.1405'],
              ['15', '0.2579', '0.6912', '1.3406', '1.7531', '2.1314', '2.6025', '2.9467', '4.0728'],
              ['16', '0.2576', '0.6901', '1.3368', '1.7459', '2.1199', '2.5835', '2.9208', '4.0150'],
              ['17', '0.2573', '0.6892', '1.3334', '1.7396', '2.1098', '2.5669', '2.8982', '3.9651'],
              ['18', '0.2571', '0.6884', '1.3304', '1.7341', '2.1009', '2.5524', '2.8784', '3.9216'],
              ['19', '0.2569', '0.6876', '1.3277', '1.7291', '2.0930', '2.5395', '2.8609', '3.8834'],
              ['20', '0.2567', '0.6870', '1.3253', '1.7247', '2.0860', '2.5280', '2.8453', '3.8495'],
              ['21', '0.2566', '0.6864', '1.3232', '1.7207', '2.0796', '2.5176', '2.8314', '3.8193'],
              ['22', '0.2564', '0.6858', '1.3212', '1.7171', '2.0739', '2.5083', '2.8188', '3.7922'],
              ['23', '0.2563', '0.6853', '1.3195', '1.7139', '2.0687', '2.4999', '2.8073', '3.7676'],
              ['24', '0.2562', '0.6848', '1.3178', '1.7109', '2.0639', '2.4922', '2.7969', '3.7452'],
              ['25', '0.2561', '0.6844', '1.3163', '1.7081', '2.0595', '2.4851', '2.7874', '3.7245'],
              ['26', '0.2560', '0.6840', '1.3150', '1.7056', '2.0555', '2.4786', '2.7787', '3.7066'],
              ['27', '0.2559', '0.6837', '1.3137', '1.7033', '2.0518', '2.4727', '2.7707', '3.6896'],
              ['28', '0.2558', '0.6834', '1.3125', '1.7011', '2.0484', '2.4671', '2.7633', '3.6739'],
              ['29', '0.2557', '0.6830', '1.3114', '1.6991', '2.0452', '2.4620', '2.7564', '3.6594'],
              ['30', '0.2556', '0.6828', '1.3104', '1.6973', '2.0423', '2.4573', '2.7500', '3.6460'],
              ['40', '0.2550', '0.6807', '1.3031', '1.6839', '2.0211', '2.4233', '2.7045', '3.5510'],
              ['60', '0.2545', '0.6786', '1.2958', '1.6706', '2.0003', '2.3901', '2.6603', '3.4602'],
              ['120', '0.2539', '0.6765', '1.2886', '1.6577', '1.9799', '2.3578', '2.6174', '3.3735'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hai lỗi tra bảng khiến sinh viên mất điểm oan nhiều nhất',
              content: String.raw`[Gợi ý tư duy] (1) **Nhầm bậc tự do $n$ với cỡ mẫu**: trong Bảng Student Trang 91, cột ngoài cùng ghi ký hiệu $n$ là **bậc tự do** ($df$). Khi làm bài 1 mẫu có cỡ mẫu $15$, ta phải tra hàng $df = 15 - 1 = \mathbf{14}$, KHÔNG phải hàng $15$! (2) **Nhầm tra xuôi và tra ngược bảng $\Phi(z)$**: muốn tính xác suất $\Phi(z)$ thì đi từ *biên hàng/cột vào giữa bảng*; muốn tìm phân vị $z_\gamma$ thì tìm giá trị $\gamma$ *ở giữa bảng rồi chiếu ngược ra biên hàng/cột*!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Tính đối xứng của đường cong chuẩn tắc và Student quanh $0$',
              formula: String.raw`\Phi(-z) = 1 - \Phi(z), \qquad t_{\alpha}^{df} = -t_{1 - \alpha}^{df} \quad (\alpha < 0.5)`,
              condition: String.raw`Nhờ tính đối xứng chẵn của hàm mật độ $f(-x) = f(x)$, cả hai bảng chỉ cần in phần dương ($z \ge 0$ và $\gamma > 0.5$).`,
            },
          ],
          patterns: [
            {
              signal:
                'Cần tính $P(a < Z \\le b)$ khi $a < 0$ (cận dưới âm) trên bảng Chuẩn tắc chỉ có $z \\ge 0$.',
              method: String.raw`Áp dụng $\Phi(b) - \Phi(a) = \Phi(b) - [1 - \Phi(|a|)] = \Phi(b) + \Phi(|a|) - 1$.`,
            },
            {
              signal:
                'Cần tìm phân vị $z_{1-\\alpha/2}$ khi giá trị $1-\\alpha/2$ nằm chính giữa hai ô liên tiếp trong bảng $\\Phi(z)$ (như $0.9500$ nằm giữa $0.9495$ và $0.9505$).',
              method: String.raw`Nội suy trung điểm giữa hai mốc $z$: ví dụ $\Phi(1.64) = 0.9495$, $\Phi(1.65) = 0.9505 \implies z_{0.95} = 1.645$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-review-ex6',
            title: '[Gợi ý tư duy] Thực hành tra xuôi & tra ngược Bảng Phân phối Chuẩn tắc (Trang 90)',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] *(Thực hành trực tiếp trên các ô của Bảng Trang 90 trong ` + '`Ôn tập XSTK.pdf`' + String.raw`.)*
a) Tính $P(-1.25 < Z \le 2.13)$ với $Z \sim \mathcal{N}(0; 1)$.
b) Tìm phân vị $z_{0.985}$ (dùng cho kiểm định 2 phía $\alpha = 3\%$) và $z_{0.95}$ (dùng cho kiểm định 1 phía $\alpha = 5\%$).`,
            thinkingSteps: [
              'Câu (a): tra xuôi $\\Phi(2.13)$ tại hàng `2.1`, cột `0.03` và $\\Phi(1.25)$ tại hàng `1.2`, cột `0.05`, sau đó đổi $\\Phi(-1.25) = 1 - \\Phi(1.25)$.',
              'Câu (b): tra ngược trong phần thân bảng tìm giá trị $0.9850$ và $0.9500$, chiếu ra hàng và cột tương ứng.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Tra xuôi tính $P(-1.25 < Z \\le 2.13)$',
                formula: String.raw`\begin{aligned}
\Phi(2.13) &= 0.9834, \qquad \Phi(1.25) = 0.8944 \\
\Phi(-1.25) &= 1 - \Phi(1.25) = 1 - 0.8944 = 0.1056 \\
P(-1.25 < Z \le 2.13) &= \Phi(2.13) - \Phi(-1.25) = 0.9834 - 0.1056 = 0.8778
\end{aligned}`,
              },
              {
                type: 'bullets',
                title: 'b) Tra ngược tìm phân vị chuẩn tắc',
                items: [
                  String.raw`Tìm ` + '`0.9850`' + String.raw` trong thân bảng $\to$ nằm chính xác tại hàng ` + '`2.1`' + String.raw`, cột ` + '`0.07`' + String.raw` $\implies z_{0.985} = 2.17$.`,
                  String.raw`Tìm ` + '`0.9500`' + String.raw` trong thân bảng $\to$ nằm chính giữa hàng ` + '`1.6`' + String.raw`, cột ` + '`0.04`' + String.raw` ($0.9495$) và cột ` + '`0.05`' + String.raw` ($0.9505$) $\implies z_{0.95} = \dfrac{1.64 + 1.65}{2} = 1.645$.`,
                ],
              },
            ],
            pitfalls: [
              'Nhìn nhầm cột `0.00` là chữ số thập phân thứ nhất thay vì `0.01`, dẫn đến đọc lệch $1$ cột.',
            ],
          },
          {
            id: 'mth00044-review-ex7',
            title: '[Gợi ý tư duy] Thực hành tra đúng Bảng Phân phối Student HCMUS (Trang 91)',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] *(Thực hành tránh nhầm cột đuôi trái và bậc tự do trên Bảng Trang 91.)*
Tra giá trị tới hạn phân phối Student từ Bảng Trang 91 cho các tình huống sau:
a) Khoảng tin cậy $95\%$ cho trung bình với cỡ mẫu $n = 15$ (chưa biết $\sigma^2$, tổng thể chuẩn).
b) Kiểm định một phía phải ($H_1: \mu > \mu_0$) mức ý nghĩa $\alpha = 0.05$ với cỡ mẫu $n = 25$.
c) Kiểm định hai phía mức ý nghĩa $\alpha = 0.02$ so sánh hai kỳ vọng ($\sigma_1^2 = \sigma_2^2$) với $n_1 = 17, n_2 = 14$.`,
            thinkingSteps: [
              'Luôn tính bậc tự do $df$ trước khi nhìn vào cột đầu tiên của bảng Student!',
              'Với KTC hoặc kiểm định 2 phía: chọn cột $1 - \\alpha/2$. Với kiểm định 1 phía: chọn cột $1 - \\alpha$.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Kết quả tra từng tình huống từ Bảng Trang 91',
                items: [
                  String.raw`**a)** $df = n - 1 = 15 - 1 = 14$; KTC $95\% \implies 1 - \alpha/2 = 0.975$. Tra hàng ` + '`14`' + String.raw`, cột ` + '`0.975`' + String.raw` $\implies t_{0.975}^{14} = \mathbf{2.1448}$.`,
                  String.raw`**b)** $df = n - 1 = 25 - 1 = 24$; kiểm định 1 phía $\alpha = 0.05 \implies 1 - \alpha = 0.95$. Tra hàng ` + '`24`' + String.raw`, cột ` + '`0.95`' + String.raw` $\implies t_{0.95}^{24} = \mathbf{1.7109}$.`,
                  String.raw`**c)** $df = n_1 + n_2 - 2 = 17 + 14 - 2 = 29$; kiểm định 2 phía $\alpha = 0.02 \implies 1 - \alpha/2 = 0.99$. Tra hàng ` + '`29`' + String.raw`, cột ` + '`0.99`' + String.raw` $\implies t_{0.99}^{29} = \mathbf{2.4620}$.`,
                ],
              },
            ],
            pitfalls: [
              'Tra nhầm hàng $15$ ($2.1314$) thay vì $df = 14$ ($2.1448$) ở câu (a).',
              'Tra nhầm cột $0.975$ thay vì $0.95$ ở câu (b) khi kiểm định 1 phía.',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ bảng Chuẩn tắc $\\Phi(z)$ và bảng Student $t_\\alpha^n$ của HCMUS đều là diện tích tích lũy **bên trái**.',
          'Thuộc lòng 4 phân vị chuẩn tắc hay dùng nhất: $z_{0.95} = 1.645$, $z_{0.975} = 1.96$, $z_{0.99} = 2.326$, $z_{0.995} = 2.576$.',
          'Khi tra bảng Student, luôn tính đúng bậc tự do $df$ ($n-1$, $n_1+n_2-2$, hoặc $\\lfloor df_{\\text{Welch}} \\rfloor$) trước khi dò hàng.',
          'Phân biệt cột $1 - \\alpha$ (kiểm định 1 phía) với cột $1 - \\alpha/2$ (kiểm định 2 phía và khoảng tin cậy).',
        ],
        flashcards: [
          {
            id: 'mth00044-review-fc15',
            question: 'Giá trị 4 phân vị chuẩn tắc quan trọng nhất cần nhớ thuộc lòng ($z_{0.95}, z_{0.975}, z_{0.99}, z_{0.995}$)?',
            answer:
              '$z_{0.95} \\approx 1.645$; $z_{0.975} = 1.96$; $z_{0.99} \\approx 2.326$; $z_{0.995} \\approx 2.576$.',
            tag: 'Bảng tra Z',
          },
          {
            id: 'mth00044-review-fc16',
            question: 'Trong Bảng Student Trang 91 (HCMUS), $\\alpha$ trên đầu cột biểu diễn diện tích đuôi trái hay đuôi phải?',
            answer:
              'Diện tích **đuôi trái**: $\\alpha = P(T \\le t_\\alpha^n)$. Vì vậy với kiểm định 2 phía mức $5\\%$ phải tra cột $1 - 0.05/2 = 0.975$.',
            tag: 'Bảng tra T',
          },
          {
            id: 'mth00044-review-fc17',
            question: 'Cách tính $\\Phi(-z)$ khi tra bảng Chuẩn tắc chỉ in cho $z \\ge 0$?',
            answer:
              '$\\Phi(-z) = 1 - \\Phi(z)$ (ví dụ $\\Phi(-1.96) = 1 - 0.9750 = 0.0250$).',
            tag: 'Bảng tra Z',
          },
          {
            id: 'mth00044-review-fc18',
            question: 'Khi bậc tự do $df$ tăng dần lên $120$ (và $\\to \\infty$), phân phối Student hội tụ về phân phối nào?',
            answer:
              'Hội tụ về phân phối Chuẩn tắc $\\mathcal{N}(0; 1)$ (ví dụ $t_{0.975}^{120} = 1.9799 \\to z_{0.975} = 1.9600$).',
            tag: 'Bảng tra T',
          },
        ],
      },
    ],
  },
];
