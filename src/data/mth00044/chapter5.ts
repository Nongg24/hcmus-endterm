import type { Chapter } from '../../types/exam';

export const mth00044Part5Chapters: Chapter[] = [
  {
    id: 'MTH00044-c5',
    number: 5,
    title: 'Ước lượng tham số thống kê',
    topics: [
      {
        id: 'MTH00044-c5-t1',
        title: 'Ước lượng điểm & Các tiêu chuẩn đánh giá ước lượng (Không chệch, Hiệu quả, Bền vững)',
        summary:
          'Khái niệm ước lượng điểm (Point estimator Θ̂) và giá trị ước lượng điểm (point estimate θ̂), cùng 3 tiêu chuẩn chất lượng của ước lượng điểm theo slide Chương 5 (Slides 3–8): ước lượng không chệch (và độ chệch Bias), ước lượng hiệu quả / hiệu quả nhất, và ước lượng bền vững (vững).',
        keywords: [
          'ước lượng điểm',
          'point estimator',
          'point estimate',
          'ước lượng không chệch',
          'độ chệch',
          'bias',
          'ước lượng hiệu quả',
          'ước lượng hiệu quả nhất',
          'ước lượng bền vững',
          'ước lượng vững',
          'phương sai mẫu không chệch',
          'phương sai mẫu chệch',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Bài toán Ước lượng điểm (Slides 3–4)',
            items: [
              String.raw`Giả sử cần khảo sát đặc tính $X$ của một tổng thể, trong đó $X$ có phân phối $F(x; \theta)$ với tham số $\theta \in \Theta$ chưa biết. Chọn mẫu ngẫu nhiên cỡ $n$: $X_1, X_2, \dots, X_n$.`,
              String.raw`**Ước lượng điểm (Point estimator):** Thống kê $\hat{\Theta} = h(X_1, \dots, X_n)$ (là một biến ngẫu nhiên) dùng để ước lượng cho $\theta$.`,
              String.raw`**Giá trị ước lượng điểm (Point estimate):** Với một mẫu thực nghiệm cụ thể $x_1, \dots, x_n$, con số $\hat{\theta} = h(x_1, \dots, x_n)$ gọi là một giá trị ước lượng điểm cho $\theta$.`,
              String.raw`**Ví dụ nền tảng (Slide 4):** Với $X \sim \mathcal{N}(\mu, \sigma^2)$, trung bình mẫu $\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$ và phương sai mẫu $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$ là các ước lượng điểm cho $\mu$ và $\sigma^2$.`,
            ],
          },
          {
            type: 'formula',
            title: '2. Tiêu chuẩn 1: Ước lượng không chệch (Unbiased Estimator) & Độ chệch (1) (Slides 5–6)',
            formula: String.raw`\mathbb{E}(\hat{\Theta}) = \theta, \qquad \mathrm{Bias}(\hat{\Theta}) = \mathbb{E}(\hat{\Theta}) - \theta`,
            condition: String.raw`$\hat{\Theta}$ là ước lượng không chệch của $\theta$ khi $\mathrm{Bias}(\hat{\Theta}) = 0$. Ví dụ (Slide 6): $\bar{X}$ không chệch cho $\mu$; $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$ không chệch cho $\sigma^2$; ngược lại $\hat{S}^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$ là **ước lượng chệch** cho $\sigma^2$ vì $\mathbb{E}(\hat{S}^2) \neq \sigma^2$.`,
          },
          {
            type: 'formula',
            title: '3. Tiêu chuẩn 2: Ước lượng hiệu quả & Hiệu quả nhất (Slide 7)',
            formula: String.raw`\mathrm{Var}(\hat{\Theta}) < \mathrm{Var}(\bar{\Theta}), \qquad \mathrm{Var}(\hat{\Theta}^{(*)}) < \mathrm{Var}(\hat{\Theta}^{(i)}) \quad \forall i`,
            condition: String.raw`Xét $\hat{\Theta}$ và $\bar{\Theta}$ đều là **ước lượng không chệch** của $\theta$: với cùng cỡ mẫu $n$, ước lượng nào có phương sai nhỏ hơn thì **hiệu quả hơn**. Trong tập tất cả các ước lượng không chệch $\{\hat{\Theta}^{(1)}, \hat{\Theta}^{(2)}, \dots\}$, ước lượng $\hat{\Theta}^{(*)}$ có phương sai nhỏ nhất gọi là **ước lượng hiệu quả nhất** (ước lượng không chệch có phương sai bé nhất).`,
          },
          {
            type: 'formula',
            title: '4. Tiêu chuẩn 3: Ước lượng bền vững / vững (Consistent Estimator) (Slide 8)',
            formula: String.raw`\lim_{n \to \infty} P\!\left(\left|\hat{\Theta}_n - \theta\right| \le \varepsilon\right) = 1 \qquad (\forall \varepsilon > 0)`,
            condition: String.raw`Ví dụ (Slide 8): $S^2$ là ước lượng vững của $\sigma^2$; với $X \sim B(n, p)$, tỷ lệ mẫu $\hat{p} = \frac{X}{n}$ là ước lượng vững cho $p$.`,
          },
          {
            type: 'table',
            title: 'Bảng tóm tắt 3 tiêu chuẩn của ước lượng điểm & Quy ước ký hiệu HCMUS',
            headers: ['Tiêu chuẩn', 'Điều kiện toán học', 'Ý nghĩa trực giác', 'Ví dụ tiêu biểu (Slide 6–8)'],
            rows: [
              [
                '**Không chệch** (Unbiased)',
                String.raw`$\mathbb{E}(\hat{\Theta}) = \theta$`,
                'Bắn trúng tâm mục tiêu về mặt trung bình, không lệch hệ thống',
                String.raw`$\bar{X}$ cho $\mu$; $S^2$ (chia $n-1$) cho $\sigma^2$ (còn $\hat{S}^2$ chia $n$ bị **chệch**!)`,
              ],
              [
                '**Hiệu quả** (Efficient)',
                String.raw`Không chệch và $\mathrm{Var}(\hat{\Theta})$ nhỏ hơn`,
                'Độ phân tán quanh tham số thật càng hẹp càng tốt với cùng cỡ mẫu $n$',
                String.raw`So sánh hai ước lượng không chệch bằng $\mathrm{Var}(\hat{\Theta}) < \mathrm{Var}(\bar{\Theta})$`,
              ],
              [
                '**Bền vững** (Consistent)',
                String.raw`$\lim_{n\to\infty} P(|\hat{\Theta}_n - \theta| \le \varepsilon) = 1$`,
                'Cỡ mẫu $n$ càng lớn thì ước lượng hội tụ theo xác suất càng sát $\\theta$',
                String.raw`$S^2$ cho $\sigma^2$; $\hat{p} = X/n$ cho $p$ (và $\bar{X}$ cho $\mu$)`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hình ảnh bia bắn súng cho Không chệch và Hiệu quả',
              content: String.raw`[Gợi ý tư duy] Hãy coi tham số thật $\theta$ là **hồng tâm** và mỗi mẫu thực nghiệm cho ra một vết đạn $\hat{\theta}$:
- **Không chệch:** Tâm cụm vết đạn rơi đúng vào hồng tâm ($\mathbb{E}(\hat{\Theta}) = \theta$).
- **Hiệu quả:** Cụm vết đạn **chụm sát vào nhau** ($\mathrm{Var}(\hat{\Theta})$ nhỏ), không bắn tản mát.
- **Bền vững:** Càng bắn nhiều (cỡ mẫu $n \to \infty$), độ tản mát càng co lại thành một điểm ngay tại hồng tâm.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Cẩn thận quy ước ký hiệu $S^2$ vs $\\hat{S}^2$ trong slide HCMUS!',
              content: String.raw`[Gợi ý tư duy] Trong giáo trình của cô Nguyễn Thị Hiên (Chương 4 Slide 43, 59 và Chương 5 Slide 6): **$S^2$ chia cho $n - 1$** (ước lượng **không chệch** của $\sigma^2$), còn **$\hat{S}^2$ chia cho $n$** (ước lượng **chệch** của $\sigma^2$). Nhiều sách khác đảo ngược ký hiệu này — khi làm bài thi môn MTH00044 luôn bám sát định nghĩa trong đề và slide HCMUS!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh $\\bar{X}$ không chệch (Slide 6) & Tính độ chệch của $\\hat{S}^2$',
              formula: String.raw`\begin{aligned}
\mathbb{E}(\bar{X}) &= \mathbb{E}\!\left(\frac{1}{n}\sum_{i=1}^{n} X_i\right) = \frac{\sum_{i=1}^{n} \mathbb{E}X_i}{n} = \frac{n\mu}{n} = \mu \\
\mathbb{E}\!\left(\sum_{i=1}^{n} (X_i - \bar{X})^2\right) &= (n - 1)\sigma^2 \implies \mathbb{E}(S^2) = \sigma^2 \\
\mathbb{E}(\hat{S}^2) &= \frac{n - 1}{n}\,\sigma^2 \neq \sigma^2 \implies \mathrm{Bias}(\hat{S}^2) = -\frac{\sigma^2}{n}
\end{aligned}`,
              condition: String.raw`Khi $n \to \infty$, $\mathrm{Bias}(\hat{S}^2) = -\frac{\sigma^2}{n} \to 0$ (không chệch tiệm cận), nhưng với $n$ hữu hạn $\hat{S}^2$ luôn đánh giá thấp $\sigma^2$ một lượng $\sigma^2/n$.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho một công thức ước lượng $\\hat{\\Theta} = a_1 X_1 + a_2 X_2 + \\cdots + a_n X_n$ của kỳ vọng $\\mu$ và hỏi điều kiện không chệch hoặc so sánh tính hiệu quả.',
              method: 'Bước 1: Tính $\\mathbb{E}(\\hat{\\Theta}) = (a_1 + \\cdots + a_n)\\mu$ rồi đặt bằng $\\mu \\iff \\sum a_i = 1$. Bước 2: So sánh phương sai $\\mathrm{Var}(\\hat{\\Theta}) = (\\sum a_i^2)\\sigma^2$ — tổ hợp có $\\sum a_i^2$ nhỏ hơn thì hiệu quả hơn (đạt cực tiểu khi $a_i = 1/n$, tức $\\bar{X}$!).',
            },
            {
              signal: 'Đề yêu cầu kiểm tra một ước lượng có vững không.',
              method: 'Kiểm tra trực tiếp định nghĩa hoặc dùng bất đẳng thức Chebyshev: nếu $\\hat{\\Theta}_n$ không chệch (hoặc $\\mathrm{Bias} \\to 0$) và $\\lim_{n\\to\\infty} \\mathrm{Var}(\\hat{\\Theta}_n) = 0$ thì $\\hat{\\Theta}_n$ là ước lượng vững.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c5-ex1',
            title: 'Ví dụ Ước lượng điểm cho chiều cao (Slide 4) & Kiểm tra tính không chệch (Slide 6)',
            difficulty: 'basic',
            problem: String.raw`a) (**Slide 4**) Gọi $X$ là chiều cao dân số trong một khu vực, $X \sim \mathcal{N}(\mu, \sigma^2)$. Với mẫu thực nghiệm cỡ $n = 3$: $x_1 = 150,\; x_2 = 155,\; x_3 = 167$, hãy tính các giá trị ước lượng điểm $\bar{x}$ cho $\mu$ và $s^2$ cho $\sigma^2$.
b) (**Slide 6**) Chứng tỏ $\bar{X}$ không chệch cho $\mu$, đồng thời kiểm tra tính không chệch của hai ước lượng $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$ và $\hat{S}^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$ đối với $\sigma^2$.`,
            thinkingSteps: [
              'Câu (a): Tính trung bình mẫu $\\bar{x} = (x_1 + x_2 + x_3)/3$, sau đó tính phương sai mẫu không chệch $s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$ với mẫu số $n - 1 = 2$.',
              'Câu (b): Dùng tính tuyến tính của kỳ vọng cho $\\bar{X}$; tách $(X_i - \\bar{X}) = (X_i - \\mu) - (\\bar{X} - \\mu)$ để tính $\\mathbb{E}[\\sum (X_i - \\bar{X})^2] = (n-1)\\sigma^2$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Tính giá trị ước lượng điểm $\\bar{x}$ và $s^2$',
                formula: String.raw`\begin{aligned}
\bar{x} &= \frac{150 + 155 + 167}{3} = \frac{472}{3} \approx 157.333 \\
s^2 &= \frac{(150 - 157.3333)^2 + (155 - 157.3333)^2 + (167 - 157.3333)^2}{3 - 1} \\
&= \frac{53.7778 + 5.4444 + 93.4444}{2} = \frac{458/3}{2} = \frac{229}{3} \approx 76.333
\end{aligned}`,
                condition: String.raw`Khớp chính xác giá trị trên Slide 4: $\bar{x} = 157.333,\; s^2 = 76.333$.`,
              },
              {
                type: 'formula',
                title: 'b) Kiểm tra tính không chệch của $\\bar{X}$, $S^2$ và $\\hat{S}^2$',
                formula: String.raw`\begin{aligned}
\mathbb{E}(\bar{X}) &= \mathbb{E}\!\left(\frac{1}{n}\sum_{i=1}^{n} X_i\right) = \frac{1}{n}\sum_{i=1}^{n} \mathbb{E}(X_i) = \frac{n\mu}{n} = \mu \\
\sum_{i=1}^{n} (X_i - \bar{X})^2 &= \sum_{i=1}^{n} (X_i - \mu)^2 - n(\bar{X} - \mu)^2 \\
\implies \mathbb{E}\!\left[\sum_{i=1}^{n} (X_i - \bar{X})^2\right] &= n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n - 1)\sigma^2 \\
\implies \mathbb{E}(S^2) &= \frac{(n - 1)\sigma^2}{n - 1} = \sigma^2, \qquad \mathbb{E}(\hat{S}^2) = \frac{n - 1}{n}\,\sigma^2 \neq \sigma^2
\end{aligned}`,
                condition: String.raw`Kết luận: $\bar{X}$ không chệch cho $\mu$; $S^2$ không chệch cho $\sigma^2$; $\hat{S}^2$ là ước lượng chệch cho $\sigma^2$ với $\mathrm{Bias}(\hat{S}^2) = -\frac{\sigma^2}{n}$.`,
              },
            ],
            pitfalls: [
              'Nhầm lẫn giữa **ước lượng điểm** $\\hat{\\Theta}$ (biến ngẫu nhiên) và **giá trị ước lượng điểm** $\\hat{\\theta}$ (con số cụ thể tính từ mẫu quan sát).',
              'Quên trừ $1$ ở mẫu khi tính $s^2$ cho mẫu $n = 3$ (nếu chia $3$ sẽ ra $50.889$, sai với $76.333$).',
            ],
          },
          {
            id: 'mth00044-c5-ex2',
            title: '[Gợi ý tư duy] Ví dụ minh họa So sánh hiệu quả và Kiểm tra tính bền vững (Slides 7–8)',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] *Ví dụ minh họa vận dụng trực tiếp Định nghĩa Ước lượng hiệu quả (Slide 7) và Ước lượng bền vững (Slide 8).*

Cho mẫu ngẫu nhiên cỡ $n \ge 3$ ($X_1, \dots, X_n$ độc lập cùng phân phối có kỳ vọng $\mu$ và phương sai $\sigma^2 > 0$). Xét hai ước lượng điểm của $\mu$:
$$\hat{\Theta}_1 = \frac{1}{n}\sum_{i=1}^{n} X_i = \bar{X}, \qquad \hat{\Theta}_2 = \frac{1}{2}X_1 + \frac{1}{4}X_2 + \frac{1}{4}X_3$$
a) Chứng minh cả $\hat{\Theta}_1$ và $\hat{\Theta}_2$ đều là ước lượng không chệch của $\mu$.
b) Với cỡ mẫu $n = 4$, ước lượng nào hiệu quả hơn?
c) Trong hai ước lượng trên, ước lượng nào là ước lượng vững của $\mu$ khi $n \to \infty$?`,
            thinkingSteps: [
              'Câu (a): Tính kỳ vọng $\\mathbb{E}(\\hat{\\Theta}_1)$ và $\\mathbb{E}(\\hat{\\Theta}_2)$, kiểm tra tổng các hệ số bằng $1$.',
              'Câu (b): Vì hai ước lượng đều không chệch, so sánh $\\mathrm{Var}(\\hat{\\Theta}_1)$ và $\\mathrm{Var}(\\hat{\\Theta}_2)$ tại $n = 4$.',
              'Câu (c): Xét giới hạn phương sai khi $n \\to \\infty$ và áp dụng bất đẳng thức Chebyshev cho $\\hat{\\Theta}_1$; chú ý $\\hat{\\Theta}_2$ chỉ dùng $3$ quan trắc đầu nên phương sai không giảm về $0$ khi $n \\to \\infty$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Kiểm tra tính không chệch',
                formula: String.raw`\begin{aligned}
\mathbb{E}(\hat{\Theta}_1) &= \frac{1}{n}(n\mu) = \mu \\
\mathbb{E}(\hat{\Theta}_2) &= \frac{1}{2}\mu + \frac{1}{4}\mu + \frac{1}{4}\mu = \mu
\end{aligned}`,
                condition: String.raw`Cả hai đều là ước lượng không chệch của $\mu$.`,
              },
              {
                type: 'formula',
                title: 'b) So sánh tính hiệu quả tại $n = 4$',
                formula: String.raw`\begin{aligned}
\mathrm{Var}(\hat{\Theta}_1) &= \frac{\sigma^2}{n} = \frac{\sigma^2}{4} = 0.25\,\sigma^2 \\
\mathrm{Var}(\hat{\Theta}_2) &= \left(\frac{1}{2}\right)^2\sigma^2 + \left(\frac{1}{4}\right)^2\sigma^2 + \left(\frac{1}{4}\right)^2\sigma^2 = \frac{6}{16}\sigma^2 = 0.375\,\sigma^2
\end{aligned}`,
                condition: String.raw`Do $\mathrm{Var}(\hat{\Theta}_1) = 0.25\sigma^2 < 0.375\sigma^2 = \mathrm{Var}(\hat{\Theta}_2)$ nên $\hat{\Theta}_1 = \bar{X}$ **hiệu quả hơn** $\hat{\Theta}_2$.`,
              },
              {
                type: 'formula',
                title: 'c) Kiểm tra tính bền vững khi $n \\to \\infty$',
                formula: String.raw`P(|\bar{X} - \mu| \le \varepsilon) \ge 1 - \frac{\mathrm{Var}(\bar{X})}{\varepsilon^2} = 1 - \frac{\sigma^2}{n\varepsilon^2} \xrightarrow{n \to \infty} 1`,
                condition: String.raw`$\hat{\Theta}_1 = \bar{X}$ là **ước lượng vững** của $\mu$. Ngược lại, $\mathrm{Var}(\hat{\Theta}_2) = 0.375\sigma^2$ không phụ thuộc vào $n$ nên $\hat{\Theta}_2$ không hội tụ theo xác suất về $\mu$ (không vững).`,
              },
            ],
            pitfalls: [
              'So sánh phương sai của hai ước lượng mà quên kiểm tra trước xem cả hai có cùng **không chệch** hay không (định nghĩa ước lượng hiệu quả chỉ áp dụng cho lớp ước lượng không chệch!).',
              'Quên bình phương hệ số $a_i^2$ khi tính $\\mathrm{Var}(\\sum a_i X_i) = \\sum a_i^2 \\mathrm{Var}(X_i)$.',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt rõ ước lượng điểm $\\hat{\\Theta}$ (thống kê ngẫu nhiên) và giá trị ước lượng điểm $\\hat{\\theta}$ (số cụ thể).',
          'Nhớ điều kiện không chệch $\\mathbb{E}(\\hat{\\Theta}) = \\theta$ và công thức độ chệch $\\mathrm{Bias}(\\hat{\\Theta}) = \\mathbb{E}(\\hat{\\Theta}) - \\theta$.',
          'Nhớ chắc: $S^2$ (chia $n-1$) không chệch cho $\\sigma^2$, còn $\\hat{S}^2$ (chia $n$) là ước lượng chệch.',
          'Nắm vững điều kiện ước lượng hiệu quả (cùng không chệch + phương sai bé hơn) và định nghĩa ước lượng vững $\\lim_{n\\to\\infty} P(|\\hat{\\Theta}_n - \\theta| \\le \\varepsilon) = 1$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c5-fc1',
            question: 'Định nghĩa ước lượng không chệch và độ chệch $\\mathrm{Bias}(\\hat{\\Theta})$?',
            answer:
              '$\\hat{\\Theta}$ là ước lượng không chệch của $\\theta$ nếu $\\mathbb{E}(\\hat{\\Theta}) = \\theta$. Nếu chệch thì độ chệch là $\\mathrm{Bias}(\\hat{\\Theta}) = \\mathbb{E}(\\hat{\\Theta}) - \\theta$.',
            tag: 'Không chệch',
          },
          {
            id: 'mth00044-c5-fc2',
            question: 'Vì sao $\\hat{S}^2 = \\frac{1}{n}\\sum_{i=1}^n (X_i - \\bar{X})^2$ là ước lượng chệch của $\\sigma^2$ trong khi $S^2$ không chệch?',
            answer:
              'Vì $\\mathbb{E}(\\hat{S}^2) = \\frac{n-1}{n}\\sigma^2 \\neq \\sigma^2$ (chệch âm $-\\frac{\\sigma^2}{n}$), còn $S^2 = \\frac{1}{n-1}\\sum_{i=1}^n (X_i - \\bar{X})^2$ có $\\mathbb{E}(S^2) = \\sigma^2$.',
            tag: 'Phương sai mẫu',
          },
          {
            id: 'mth00044-c5-fc3',
            question: 'Khi nào ước lượng $\\hat{\\Theta}$ gọi là hiệu quả hơn $\\bar{\\Theta}$?',
            answer:
              'Khi cả $\\hat{\\Theta}$ và $\\bar{\\Theta}$ đều là ước lượng **không chệch** của $\\theta$ và với cùng cỡ mẫu $n$ cho trước, $\\mathrm{Var}(\\hat{\\Theta}) < \\mathrm{Var}(\\bar{\\Theta})$.',
            tag: 'Hiệu quả',
          },
          {
            id: 'mth00044-c5-fc4',
            question: 'Viết định nghĩa ước lượng bền vững (vững) và nêu 2 ví dụ trong Slide 8.',
            answer:
              '$\\hat{\\Theta}_n$ là ước lượng vững của $\\theta$ nếu $\\forall \\varepsilon > 0,\\; \\lim_{n\\to\\infty} P(|\\hat{\\Theta}_n - \\theta| \\le \\varepsilon) = 1$. Ví dụ: $S^2$ vững cho $\\sigma^2$; $\\hat{p} = X/n$ vững cho $p$.',
            tag: 'Bền vững',
          },
        ],
      },
      {
        id: 'MTH00044-c5-t2',
        title: 'Khái niệm Ước lượng khoảng & Khoảng tin cậy cho kỳ vọng μ (Trường hợp biết phương sai σ²)',
        summary:
          'Định nghĩa ước lượng khoảng và khoảng tin cậy độ tin cậy 100(1−α)% kèm ý nghĩa tần suất (Slides 9–11); xây dựng và áp dụng công thức KTC cho kỳ vọng μ khi tổng thể chuẩn và đã biết phương sai σ² bằng phân vị chuẩn tắc z_{1−α/2}, độ chính xác e, chiều dài 2e và công thức tính cỡ mẫu n (Slides 12–16).',
        keywords: [
          'ước lượng khoảng',
          'khoảng tin cậy',
          'độ tin cậy',
          'khoảng tin cậy cho kỳ vọng',
          'biết phương sai',
          'phân vị chuẩn',
          'độ chính xác',
          'sai số ước lượng',
          'chiều dài khoảng tin cậy',
          'cỡ mẫu',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Định nghĩa Ước lượng khoảng & Khoảng tin cậy (Slides 10–11)',
            formula: String.raw`P\{L(X) \le \theta \le U(X)\} = 1 - \alpha`,
            condition: String.raw`Với hai thống kê $L(X) \le U(X)$, khoảng ngẫu nhiên $[L(X), U(X)]$ gọi là **khoảng tin cậy (KTC)** cho tham số $\theta$ với **độ tin cậy $100(1-\alpha)\%$**. Với mẫu thực nghiệm $x = (x_1, \dots, x_n)$, ta có KTC cụ thể $l(x) \le \theta \le u(x)$.`,
          },
          {
            type: 'bullets',
            title: String.raw`Ý nghĩa của Khoảng tin cậy $100(1-\alpha)\%$ (Slide 11)`,
            items: [
              String.raw`Với $100\%$ lần lấy mẫu cỡ $n$ độc lập từ tổng thể thì:`,
              String.raw`Có $100(1-\alpha)\%$ lần khoảng ước lượng $[l, u]$ thu được chứa giá trị tham số $\theta$ ($\theta \in [l, u]$).`,
              String.raw`Có $100\alpha\%$ lần giá trị tham số $\theta \notin [l, u]$.`,
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ quyết định chọn công thức Khoảng tin cậy (Tổng hợp Chương 5)',
            mermaid: `flowchart TD
    Q0["Tham số cần ước lượng?"] --> Mu["Kỳ vọng μ"]
    Q0 --> P["Tỷ lệ p"]
    Mu --> Sig{"Đã biết σ² tổng thể?"}
    Sig -- "Có (Biết σ²)" --> ZMu["Dùng Z: x̄ ± z_{1-α/2} · σ/√n"]
    Sig -- "Không (Chưa biết σ², thay bằng S²)" --> TMu["Dùng Student t: x̄ ± t^{n-1}_{1-α/2} · s/√n"]
    P --> ZP["Dùng Z (n lớn): p̂ ± z_{1-α/2} · √(p̂(1-p̂)/n)"]`,
          },
          {
            type: 'formula',
            title: '2. Khoảng tin cậy cho kỳ vọng $\\mu$ khi BIẾT phương sai $\\sigma^2$ (Công thức 2–4, Slides 12–14)',
            formula: String.raw`\begin{aligned}
Z &= \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim \mathcal{N}(0, 1) \\
\bar{x} - z_{1-\alpha/2}\,\frac{\sigma}{\sqrt{n}} &\le \mu \le \bar{x} + z_{1-\alpha/2}\,\frac{\sigma}{\sqrt{n}}
\end{aligned}`,
            condition: String.raw`**Giả định:** $X_1, \dots, X_n \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(\mu, \sigma^2)$ và đã biết $\sigma^2$. Trong đó $z_{1-\alpha/2}$ là phân vị mức $1 - \frac{\alpha}{2}$ của $Z \sim \mathcal{N}(0, 1)$, tức $P(Z < z_{1-\alpha/2}) = 1 - \frac{\alpha}{2}$.`,
          },
          {
            type: 'formula',
            title: '3. Độ chính xác (sai số), Chiều dài KTC & Công thức cỡ mẫu (Công thức 5, Slide 15)',
            formula: String.raw`e = z_{1-\alpha/2}\,\frac{\sigma}{\sqrt{n}}, \qquad \text{Length} = 2e, \qquad n = \left(\frac{z_{1-\alpha/2}\,\sigma}{e}\right)^2`,
            condition: String.raw`Khi tính cỡ mẫu tối thiểu cho trước sai số $e$ và độ tin cậy $100(1-\alpha)\%$, nếu kết quả không nguyên thì **luôn làm tròn lên** số nguyên gần nhất lớn hơn để đảm bảo sai số thực tế không vượt quá $e$.`,
          },
          {
            type: 'table',
            title: String.raw`Bảng tra nhanh các phân vị chuẩn tắc $z_{1-\alpha/2}$ thông dụng (Theo quy ước Slide 14)`,
            headers: ['Độ tin cậy $100(1-\\alpha)\\%$', 'Mức $\\alpha$', 'Mức phân vị $1 - \\alpha/2$', 'Giá trị $z_{1-\\alpha/2}$'],
            rows: [
              ['$90\\%$', '$0.10$', '$0.95$', '$1.645$ (chính xác $1.6449$)'],
              ['$95\\%$', '$0.05$', '$0.975$', '$1.960$ (chính xác $1.9600$)'],
              ['$98\\%$', '$0.02$', '$0.99$', '$2.326$ (chính xác $2.3263$)'],
              ['$99\\%$', '$0.01$', '$0.995$', '$2.576$ (chính xác $2.5758$)'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy ước phân vị trái $z_{1-\\alpha/2}$ của HCMUS vs phân vị phải $z_{\\alpha/2}$',
              content: String.raw`[Gợi ý tư duy] Slide Chương 5 dùng **phân vị tích lũy bên trái**: $z_{1-\alpha/2}$ thỏa $P(Z < z_{1-\alpha/2}) = 1 - \frac{\alpha}{2}$. Ví dụ với độ tin cậy $95\%$ ($\alpha = 0.05$), tra mức $1 - \alpha/2 = 0.975$ được $z_{0.975} = 1.96$. Ở một số bảng tra quốc tế ký hiệu đuôi phải $z_{\alpha/2} = z_{0.025} = 1.96$ — **cả hai đều cùng là một con số $1.96$**, chỉ khác cách đặt chỉ số dưới!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đánh đổi giữa Độ tin cậy và Độ chính xác (Chiều dài KTC)',
              content: String.raw`[Gợi ý tư duy] Với cùng cỡ mẫu $n$ và $\sigma$ cố định, khi bạn tăng độ tin cậy từ $90\%$ lên $99\%$, phân vị $z_{1-\alpha/2}$ tăng từ $1.645$ lên $2.576 \implies$ khoảng tin cậy **rộng hơn** (sai số $e$ lớn hơn). Muốn **vừa tin cậy cao vừa hẹp (chính xác cao)** thì chỉ có một cách duy nhất: **tăng cỡ mẫu $n$**!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Biến đổi đại số từ biến cố xác suất sang Khoảng tin cậy (Slides 13–14)',
              formula: String.raw`\begin{aligned}
P\!\left\{-z_{1-\alpha/2} \le \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \le z_{1-\alpha/2}\right\} &= 1 - \alpha \\
\iff P\!\left\{-z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}} \le \bar{X} - \mu \le z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}\right\} &= 1 - \alpha \\
\iff P\!\left\{\bar{X} - z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}} \le \mu \le \bar{X} + z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}\right\} &= 1 - \alpha
\end{aligned}`,
              condition: String.raw`Nhờ tính đối xứng của $N(0,1)$ quanh $0$, diện tích ở giữa $[-z_{1-\alpha/2}, z_{1-\alpha/2}]$ đúng bằng $(1 - \alpha/2) - \alpha/2 = 1 - \alpha$.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho tổng thể chuẩn, ĐÃ BIẾT phương sai $\\sigma^2$ (hoặc độ lệch chuẩn $\\sigma$), cho mẫu cỡ $n$ (dù $n < 30$ hay $n \\ge 30$) và yêu cầu lập KTC $100(1-\\alpha)\\%$ cho kỳ vọng $\\mu$.',
              method: 'Dùng phân phối chuẩn tắc $Z$: tra $z_{1-\\alpha/2}$, tính sai số $e = z_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ và kết luận $\\bar{x} - e \\le \\mu \\le \\bar{x} + e$.',
              note: 'Ngay cả khi $n = 15 < 30$ (như Ví dụ 1 Slide 16), miễn là tổng thể chuẩn và **đã biết $\\sigma$** thì vẫn dùng $Z$, KHÔNG dùng Student $t$!',
            },
            {
              signal: 'Đề cho độ lệch chuẩn tổng thể $\\sigma$, độ tin cậy và sai số tối đa $e$ (hoặc độ dài KTC $L = 2e$), hỏi cỡ mẫu tối thiểu $n$.',
              method: 'Áp dụng $n \\ge \\left(\\frac{z_{1-\\alpha/2}\\sigma}{e}\\right)^2$ và **làm tròn lên** số nguyên nhỏ nhất thỏa mãn.',
              note: 'Nếu đề cho **chiều dài** KTC không vượt quá $L$ thì nhớ lấy $e = L/2$ trước khi thay công thức!',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c5-ex3',
            title: 'Ví dụ 1 (Slide 16): Khoảng tin cậy đường kính ống piston (Biết σ = 0.001 mm)',
            difficulty: 'basic',
            problem: String.raw`Đường kính của một ống piston trong động cơ xe máy có phân phối chuẩn với độ lệch chuẩn $\sigma = 0.001\,\text{mm}$. Một mẫu ngẫu nhiên gồm $15$ ống piston có đường kính trung bình $\bar{x} = 74.036\,\text{mm}$.
a) Lập khoảng tin cậy $90\%$ cho đường kính trung bình của piston.
b) Lập khoảng tin cậy $99\%$ cho đường kính trung bình của piston.`,
            thinkingSteps: [
              'Kiểm tra điều kiện: tổng thể có phân phối chuẩn và **đã biết $\\sigma = 0.001\\,\\text{mm}$** $\\implies$ dùng công thức KTC chuẩn $Z$ (dù $n = 15 < 30$).',
              'Câu (a): $1 - \\alpha = 0.90 \\implies \\alpha = 0.10 \\implies 1 - \\alpha/2 = 0.95 \\implies z_{0.95} = 1.645$.',
              'Câu (b): $1 - \\alpha = 0.99 \\implies \\alpha = 0.01 \\implies 1 - \\alpha/2 = 0.995 \\implies z_{0.995} = 2.576$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Tóm tắt giả thiết',
                content: String.raw`Ta có $X \sim \mathcal{N}(\mu, \sigma^2)$ với $\sigma = 0.001\,\text{mm}$ đã biết, $n = 15$, $\bar{x} = 74.036\,\text{mm}$. Sai số chuẩn là $\frac{\sigma}{\sqrt{n}} = \frac{0.001}{\sqrt{15}} \approx 0.0002582\,\text{mm}$.`,
              },
              {
                type: 'formula',
                title: 'a) Khoảng tin cậy $90\\%$ ($z_{0.95} = 1.645$)',
                formula: String.raw`\begin{aligned}
e_{90\%} &= z_{0.95}\,\frac{\sigma}{\sqrt{n}} = 1.645 \times \frac{0.001}{\sqrt{15}} \approx 0.000425\,\text{mm} \\
\text{CI}_{90\%} &: \; 74.036 - 0.000425 \le \mu \le 74.036 + 0.000425 \\
&\iff 74.035575 \le \mu \le 74.036425 \ (\text{mm})
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Khoảng tin cậy $99\\%$ ($z_{0.995} = 2.576$)',
                formula: String.raw`\begin{aligned}
e_{99\%} &= z_{0.995}\,\frac{\sigma}{\sqrt{n}} = 2.576 \times \frac{0.001}{\sqrt{15}} \approx 0.000665\,\text{mm} \\
\text{CI}_{99\%} &: \; 74.036 - 0.000665 \le \mu \le 74.036 + 0.000665 \\
&\iff 74.035335 \le \mu \le 74.036665 \ (\text{mm})
\end{aligned}`,
                condition: String.raw`Nhận xét: Độ tin cậy tăng từ $90\%$ lên $99\%$ làm độ rộng KTC tăng từ $0.000850\,\text{mm}$ lên $0.001330\,\text{mm}$.`,
              },
            ],
            pitfalls: [
              'Thấy $n = 15 < 30$ rồi vội dùng phân phối Student $t$ là **sai**, vì đề đã cho biết trước $\\sigma$ tổng thể và tổng thể có phân phối chuẩn.',
              'Làm tròn quá sớm ở chữ số thập phân thứ 3 (như làm tròn $0.000425 \\to 0.000$) sẽ phá hỏng hoàn toàn kết quả vì $\\sigma = 0.001$ rất nhỏ; phải giữ ít nhất $6$ chữ số thập phân.',
            ],
          },
          {
            id: 'mth00044-c5-ex4',
            title: 'Ví dụ 2 (Slide 16): Chỉ số IQ của 18 sinh viên — Stem & Leaf và KTC 95%, 99% (Biết σ = 10.50)',
            difficulty: 'medium',
            problem: String.raw`Đo chỉ số IQ của các sinh viên trong $1$ trường đại học, khảo sát $18$ sinh viên thu được kết quả sau:
$$130,\; 122,\; 119,\; 142,\; 136,\; 127,\; 120,\; 152,\; 141$$
$$132,\; 127,\; 118,\; 150,\; 141,\; 133,\; 137,\; 129,\; 142$$
Biết rằng chỉ số IQ của sinh viên theo phân phối chuẩn với $\sigma = 10.50$.
a) Vẽ đồ thị *stem & leaf* cho dữ liệu trên.
b) Lập khoảng tin cậy $95\%$ cho chỉ số IQ trung bình.
c) Lập khoảng tin cậy $99\%$ cho chỉ số IQ trung bình.`,
            thinkingSteps: [
              'Câu (a): Sắp xếp $n = 18$ giá trị tăng dần; dùng hai chữ số đầu ($11, 12, 13, 14, 15$) làm Stem và chữ số hàng đơn vị làm Leaf.',
              'Tính $\\bar{x} = \\frac{1}{18}\\sum x_i$. Vì tổng thể chuẩn và đã biết $\\sigma = 10.50$, ta không cần tính $s$ mà dùng trực tiếp $\\sigma$ cùng phân vị chuẩn $z_{1-\\alpha/2}$.',
              'Câu (b): Tra $z_{0.975} = 1.96$; Câu (c): Tra $z_{0.995} = 2.576$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1: Sắp xếp tăng dần ($n = 18$)',
                content: String.raw`Dãy sắp tăng: $118, 119, 120, 122, 127, 127, 129, 130, 132, 133, 136, 137, 141, 141, 142, 142, 150, 152$.`,
              },
              {
                type: 'table',
                title: 'a) Đồ thị Stem-and-Leaf (Stem: hàng chục, Leaf: hàng đơn vị)',
                headers: ['Stem', 'Leaves'],
                rows: [
                  ['$11$', '$8\\; 9$'],
                  ['$12$', '$0\\; 2\\; 7\\; 7\\; 9$'],
                  ['$13$', '$0\\; 2\\; 3\\; 6\\; 7$'],
                  ['$14$', '$1\\; 1\\; 2\\; 2$'],
                  ['$15$', '$0\\; 2$'],
                ],
                content: 'Kiểm tra tổng số lá: $2 + 5 + 5 + 4 + 2 = 18 = n$.',
              },
              {
                type: 'formula',
                title: 'b) Tính $\\bar{x}$ và Khoảng tin cậy $95\\%$ ($z_{0.975} = 1.96$)',
                formula: String.raw`\begin{aligned}
\bar{x} &= \frac{2398}{18} = \frac{1199}{9} \approx 133.2222 \\
e_{95\%} &= 1.96 \times \frac{10.50}{\sqrt{18}} \approx 4.8508 \\
\text{CI}_{95\%} &: \; 133.2222 - 4.8508 \le \mu \le 133.2222 + 4.8508 \\
&\iff 128.3715 \le \mu \le 138.0730
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'c) Khoảng tin cậy $99\\%$ ($z_{0.995} = 2.576$)',
                formula: String.raw`\begin{aligned}
e_{99\%} &= 2.576 \times \frac{10.50}{\sqrt{18}} \approx 6.3753 \\
\text{CI}_{99\%} &: \; 133.2222 - 6.3753 \le \mu \le 133.2222 + 6.3753 \\
&\iff 126.8469 \le \mu \le 139.5975
\end{aligned}`,
              },
            ],
            pitfalls: [
              'Mất thời gian tính $s$ từ $18$ số liệu rồi thay vào công thức Student $t$ trong khi đề đã cho sẵn $\\sigma = 10.50$!',
              'Đọc nhầm dấu phẩy thập phân kiểu Việt trên slide (`10,50`) thành hai số riêng biệt thay vì $10.50$.',
            ],
          },
        ],
        quickChecklist: [
          'Hiểu đúng ý nghĩa tần suất của KTC $100(1-\\alpha)\\%$: xác suất nằm ở khoảng ngẫu nhiên $[L(X), U(X)]$, không phải $\\theta$ ngẫu nhiên.',
          'Nhận diện đúng khi nào dùng công thức $Z$: tổng thể chuẩn và **đã biết $\\sigma^2$** (bất kể $n$ nhỏ hay lớn).',
          'Thuộc lòng 3 giá trị $z_{1-\\alpha/2}$ kinh điển: $90\\% \\to 1.645$; $95\\% \\to 1.96$; $99\\% \\to 2.576$.',
          'Nhớ chiều dài KTC là $2e$ và công thức cỡ mẫu $n = (z_{1-\\alpha/2}\\sigma / e)^2$ luôn làm tròn lên.',
        ],
        flashcards: [
          {
            id: 'mth00044-c5-fc5',
            question: 'Ý nghĩa của khoảng tin cậy $100(1-\\alpha)\\%$ cho tham số $\\theta$ theo Slide 11 là gì?',
            answer:
              'Với $100\\%$ lần lấy mẫu cỡ $n$ thì có $100(1-\\alpha)\\%$ lần giá trị tham số $\\theta \\in [l, u]$ và $100\\alpha\\%$ lần $\\theta \\notin [l, u]$.',
            tag: 'Khoảng tin cậy',
          },
          {
            id: 'mth00044-c5-fc6',
            question: 'Viết công thức KTC $100(1-\\alpha)\\%$ cho kỳ vọng $\\mu$ khi tổng thể chuẩn và biết phương sai $\\sigma^2$.',
            answer:
              '$\\bar{x} - z_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}} \\le \\mu \\le \\bar{x} + z_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}}$, trong đó $z_{1-\\alpha/2}$ là phân vị mức $1 - \\alpha/2$ của $Z \\sim \\mathcal{N}(0,1)$.',
            tag: 'KTC kỳ vọng (biết σ)',
          },
          {
            id: 'mth00044-c5-fc7',
            question: 'Cho trước sai số $e$, độ lệch chuẩn $\\sigma$ và độ tin cậy $100(1-\\alpha)\\%$, công thức cỡ mẫu $n$ là gì?',
            answer:
              '$n = \\left(\\dfrac{z_{1-\\alpha/2}\\,\\sigma}{e}\\right)^2$ (nếu không nguyên thì làm tròn lên số nguyên nhỏ nhất lớn hơn).',
            tag: 'Cỡ mẫu',
          },
          {
            id: 'mth00044-c5-fc8',
            question: 'Liệt kê các phân vị chuẩn tắc $z_{1-\\alpha/2}$ cho độ tin cậy $90\\%, 95\\%, 99\\%$.',
            answer:
              '$90\\%$: $z_{0.95} = 1.645$; $95\\%$: $z_{0.975} = 1.96$; $99\\%$: $z_{0.995} = 2.576$.',
            tag: 'Phân vị chuẩn',
          },
        ],
      },
      {
        id: 'MTH00044-c5-t3',
        title: 'Khoảng tin cậy cho kỳ vọng μ (Trường hợp chưa biết phương sai σ² — Phân phối Student-t)',
        summary:
          'Xây dựng khoảng tin cậy cho kỳ vọng μ khi tổng thể chuẩn nhưng chưa biết phương sai σ² (Slides 17–23): thay σ bằng S để tạo thống kê T ~ t(n−1), ôn lại mật độ Student-t bậc k và quy ước phân vị t_α^n (P(T < t_α^n) = α), công thức KTC (8) với t_{1−α/2}^{n−1}, cùng hai bài toán ngược (tìm cỡ mẫu tối thiểu và tìm độ tin cậy khi biết sai số ε).',
        keywords: [
          'chưa biết phương sai',
          'phân phối student-t',
          'bậc tự do n-1',
          'phân vị student',
          'khoảng tin cậy kỳ vọng',
          'hàm lượng cadmium',
          'bảng tần số lương tháng',
          'tìm độ tin cậy',
          'tìm cỡ mẫu',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Giả định & Thống kê trục (Pivot) khi chưa biết phương sai $\\sigma^2$ (Slides 17–19)',
            items: [
              String.raw`**Giả định:** Mẫu ngẫu nhiên chọn từ tổng thể có phân phối chuẩn $X_1, \dots, X_n \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(\mu, \sigma^2)$, với cả $\mu$ và $\sigma^2$ đều chưa biết.`,
              String.raw`Thay $\sigma$ chưa biết bằng độ lệch chuẩn mẫu $S = \sqrt{\frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2}$.`,
              String.raw`Khi đó biến ngẫu nhiên $T = \frac{\bar{X} - \mu}{S / \sqrt{n}}$ (công thức 6) tuân theo **phân phối Student-$t$ với $n - 1$ bậc tự do**.`,
            ],
          },
          {
            type: 'formula',
            title: '2. Hàm mật độ Student-$t$ ($k$ bậc tự do) & Quy ước phân vị $t_{\\alpha}^{n}$ (Công thức 7, Slides 19–20)',
            formula: String.raw`f(t) = \frac{\Gamma\!\left(\frac{k+1}{2}\right)}{\Gamma\!\left(\frac{k}{2}\right)\sqrt{k\pi}\left(\frac{t^2}{k} + 1\right)^{\frac{k+1}{2}}} \quad (-\infty < t < +\infty), \qquad P\!\left(T < t_{\alpha}^{n}\right) = \alpha`,
            condition: String.raw`Ký hiệu $t_{\alpha}^{n}$ là phân vị mức $\alpha$ của biến ngẫu nhiên $T \sim t(n)$ ($n$ bậc tự do), tìm bằng cách tra bảng phân phối Student. Khi bậc tự do tăng (VD từ $10$ lên $20$), đồ thị $t$ tiến sát dần phân phối chuẩn hóa $\mathcal{N}(0,1)$ (Slide 20).`,
          },
          {
            type: 'formula',
            title: '3. Công thức Khoảng tin cậy $100(1-\\alpha)\\%$ cho kỳ vọng $\\mu$ khi chưa biết $\\sigma^2$ (Công thức 8, Slide 21)',
            formula: String.raw`\bar{x} - t_{1-\alpha/2}^{n-1}\,\frac{s}{\sqrt{n}} \le \mu \le \bar{x} + t_{1-\alpha/2}^{n-1}\,\frac{s}{\sqrt{n}}`,
            condition: String.raw`Với $\bar{x}, s$ là trung bình mẫu và độ lệch tiêu chuẩn mẫu (chia $n - 1$), và $t_{1-\alpha/2}^{n-1}$ là phân vị mức $1 - \alpha/2$ của $T \sim t(n - 1)$. Sai số ước lượng là $\varepsilon = t_{1-\alpha/2}^{n-1}\,\frac{s}{\sqrt{n}}$.`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Liên hệ với trường hợp cỡ mẫu lớn ($n \\ge 30$)',
            content: String.raw`Theo Chương 4 Slide 61 (Định lý Giới hạn Trung tâm), khi cỡ mẫu $n$ đủ lớn (thường $n \ge 30$), phân phối $t(n-1)$ rất gần $\mathcal{N}(0, 1)$, nên ngoài công thức chính xác với $t_{1-\alpha/2}^{n-1}$ (Slide 21), trong thực hành khi bảng Student không liệt kê đúng bậc tự do $n-1$ (hoặc ở bài toán ngược tìm độ tin cậy như Ví dụ 2b Slide 23) ta có thể xấp xỉ $t_{1-\alpha/2}^{n-1} \approx z_{1-\alpha/2}$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao KTC dùng Student-$t$ luôn rộng hơn KTC dùng $Z$?',
              content: String.raw`[Gợi ý tư duy] Vì ta **không biết $\sigma$** nên phải trả giá cho sự bất định tăng thêm bằng hệ số phân vị lớn hơn: $t_{1-\alpha/2}^{n-1} > z_{1-\alpha/2}$ với mọi $n$ hữu hạn. Ví dụ tại độ tin cậy $99\%$ với $n = 12$ ($df = 11$), $t_{0.995}^{11} = 3.1058$ lớn hơn hẳn $z_{0.995} = 2.576$! Chỉ khi $n \to \infty$ thì $t_{1-\alpha/2}^{n-1} \to z_{1-\alpha/2}$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Ba bài toán xoay quanh đúng 1 phương trình sai số $\\varepsilon$',
              content: String.raw`[Gợi ý tư duy] Mọi bài thi KTC kỳ vọng đều xoay quanh phương trình $\varepsilon = t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}}$ (gồm 4 đại lượng: $\varepsilon, \alpha, n, s$):
- **Bài toán thuận:** Biết $\alpha, n, s \implies$ tính $\varepsilon$ và lập KTC $[\bar{x}-\varepsilon, \bar{x}+\varepsilon]$.
- **Bài toán ngược 1 (tìm cỡ mẫu $n$):** Biết $\alpha, \varepsilon, s \implies$ giải tìm $n_{\min}$.
- **Bài toán ngược 2 (tìm độ tin cậy $1-\alpha$):** Biết $n, \varepsilon, s \implies$ tính $t_{1-\alpha/2}^{n-1} = \frac{\varepsilon\sqrt{n}}{s}$, tra ngược bảng để tìm $1 - \alpha/2$ rồi suy ra $1 - \alpha = 2(1 - \alpha/2) - 1$.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Xây dựng KTC Student-$t$ từ biểu thức xác suất (Slide 21)',
              formula: String.raw`\begin{aligned}
\mathbb{P}\!\left\{-t_{1-\alpha/2}^{n-1} \le \frac{\bar{X} - \mu}{S / \sqrt{n}} \le t_{1-\alpha/2}^{n-1}\right\} &= 1 - \alpha \\
\iff \mathbb{P}\!\left\{\bar{X} - t_{1-\alpha/2}^{n-1}\frac{S}{\sqrt{n}} \le \mu \le \bar{X} + t_{1-\alpha/2}^{n-1}\frac{S}{\sqrt{n}}\right\} &= 1 - \alpha
\end{aligned}`,
              condition: String.raw`Do hàm mật độ Student-$t$ là hàm chẵn ($f(-t) = f(t)$), ta có $t_{\alpha/2}^{n-1} = -t_{1-\alpha/2}^{n-1}$.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho dữ liệu thô hoặc bảng tần số từ tổng thể chuẩn, KHÔNG cho $\\sigma$ (chỉ tự tính được $s$ từ mẫu), yêu cầu lập KTC cho $\\mu$.',
              method: 'Tính $\\bar{x}$ và $s$ (chia $n-1$), tra phân vị Student $t_{1-\\alpha/2}^{n-1}$ tại bậc tự do $df = n - 1$, rồi tính $\\bar{x} \\pm t_{1-\\alpha/2}^{n-1}\\frac{s}{\\sqrt{n}}$.',
            },
            {
              signal: 'Đề hỏi: "Muốn sai số ước lượng $\\varepsilon$ (giữ nguyên độ tin cậy) thì cần khảo sát tối thiểu bao nhiêu phần tử?" khi chưa biết $\\sigma$.',
              method: 'Dùng $s$ từ mẫu sơ bộ để ước lượng $\\sigma$: tính bảo thủ theo phân vị sơ bộ $n \\ge \\left(\\frac{t_{1-\\alpha/2}^{n_0-1}\\,s}{\\varepsilon}\\right)^2$, hoặc xấp xỉ cỡ mẫu lớn $n \\ge \\left(\\frac{z_{1-\\alpha/2}\\,s}{\\varepsilon}\\right)^2$, rồi làm tròn lên.',
              note: 'Nếu đề hỏi "khảo sát THÊM bao nhiêu", nhớ lấy $n_{\\min} - n_0$!',
            },
            {
              signal: 'Đề hỏi: "Muốn sai số $\\varepsilon$ mà vẫn giữ nguyên cỡ mẫu $n$ thì độ tin cậy còn bao nhiêu?"',
              method: 'Tính giá trị tới hạn $c = \\frac{\\varepsilon\\sqrt{n}}{s}$, tra xác suất tích lũy $p = P(T < c)$ (hoặc $\\Phi(c)$ khi $n$ lớn), rồi tính độ tin cậy $1 - \\alpha = 2p - 1$.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c5-ex5',
            title: 'Ví dụ 1 (Slide 22): Hàm lượng Cadmium (Cd) trong 12 cây nấm Boletus pinicola',
            difficulty: 'medium',
            problem: String.raw`Cadmium ($\text{Cd}$), một kim loại nặng, là chất độc đối với các loài động vật. Tuy nhiên, các loài nấm lại có khả năng hấp thụ $\text{Cd}$ với hàm lượng cao. Chính phủ một số nước ra quy định giới hạn hàm lượng $\text{Cd}$ tối đa trong rau quả khô là $0.5\,(\text{ppm})$. Trong một nghiên cứu về hàm lượng $\text{Cd}$ trong loài nấm *Boletus pinicola* do M. Melgar và các cộng sự thực hiện đăng trên tạp chí *Journal of Environment Science and Health*, cho số liệu về hàm lượng $\text{Cd}$ trong một mẫu gồm $12$ cây nấm như sau:
$$0.24,\; 0.59,\; 0.62,\; 0.16,\; 0.77,\; 1.33$$
$$0.92,\; 0.19,\; 0.33,\; 0.25,\; 0.59,\; 0.32$$
a) Lập khoảng tin cậy $99\%$ cho hàm lượng $\text{Cd}$ trung bình trong nấm *Boletus pinicola*.
b) Nếu muốn sai số ước lượng $\varepsilon = 0.1$ thì khảo sát tối thiểu bao nhiêu cây nấm?`,
            thinkingSteps: [
              'Đếm đủ $n = 12$ giá trị, không có $\\sigma$ tổng thể $\\implies$ tính $\\bar{x}, s$ (chia $n - 1 = 11$) và dùng phân phối Student $t(11)$.',
              'Câu (a): Độ tin cậy $99\\% \\implies \\alpha = 0.01 \\implies 1 - \\alpha/2 = 0.995$, tra bảng Student bậc $df = 11$: $t_{0.995}^{11} = 3.1058$.',
              'Câu (b): Giữ độ tin cậy $99\\%$ và dùng $s = 0.3521$ từ mẫu sơ bộ để xác định cỡ mẫu tối thiểu cho $\\varepsilon = 0.1$ (trình bày rõ cả cách dùng phân vị $t_{0.995}^{11}$ bảo thủ lẫn xấp xỉ mẫu lớn $z_{0.995}$).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Bước 1: Tính các thống kê mẫu $\\bar{x}, s^2, s$ ($n = 12$)',
                formula: String.raw`\begin{aligned}
\sum_{i=1}^{12} x_i &= 6.31 \implies \bar{x} = \frac{6.31}{12} \approx 0.5258\,(\text{ppm}) \\
\sum_{i=1}^{12} x_i^2 &= 4.6819 \\
s^2 &= \frac{4.6819 - \frac{6.31^2}{12}}{12 - 1} = \frac{1.363892}{11} \approx 0.123990 \\
s &= \sqrt{0.123990} \approx 0.3521\,(\text{ppm})
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'a) Khoảng tin cậy $99\\%$ cho hàm lượng $\\text{Cd}$ trung bình',
                formula: String.raw`\begin{aligned}
1 - \alpha &= 0.99 \implies t_{0.995}^{11} = 3.1058 \\
\varepsilon &= t_{0.995}^{11}\,\frac{s}{\sqrt{12}} = 3.1058 \times \frac{0.352122}{\sqrt{12}} \approx 0.3157 \\
\text{CI}_{99\%} &: \; 0.5258 - 0.3157 \le \mu \le 0.5258 + 0.3157 \\
&\iff 0.2101 \le \mu \le 0.8415 \ (\text{ppm})
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Tìm cỡ mẫu tối thiểu để sai số $\\varepsilon = 0.1$ (độ tin cậy $99\\%$)',
                formula: String.raw`\begin{aligned}
\text{With } t_{0.995}^{11} = 3.1058 &: \quad n \ge \left(\frac{3.1058 \times 0.352122}{0.1}\right)^2 \approx 119.60 \implies n_{\min} = 120 \\
\text{With } z_{0.995} = 2.576 &: \quad n \ge \left(\frac{2.576 \times 0.352122}{0.1}\right)^2 \approx 82.28 \implies n_{\min} = 83
\end{aligned}`,
                condition: String.raw`[Gợi ý tư duy] Theo cách tính trực tiếp giữ phân vị $t_{0.995}^{11}$ của mẫu sơ bộ $n_0 = 12$, cần khảo sát tối thiểu **$120$ cây nấm** (đảm bảo an toàn). Nếu áp dụng xấp xỉ chuẩn khi cỡ mẫu lớn $n \ge 30$ (với $\sigma \approx s$), ra tối thiểu **$83$ cây nấm** (giải lặp chính xác $t_{0.995}^{n-1}s/\sqrt{n} \le 0.1$ cho $n_{\min} = 87$).`,
              },
            ],
            pitfalls: [
              String.raw`Tra nhầm bậc tự do $df = 12$ thay vì $df = n - 1 = 11$ ($t_{0.995}^{12} = 3.0545 \neq 3.1058$).`,
              String.raw`Tra nhầm cột $0.99$ thay vì $1 - \alpha/2 = 0.995$ (cột $0.99$ chỉ ứng với KTC một phía hoặc hai phía $98\%$).`,
            ],
          },
          {
            id: 'mth00044-c5-ex6',
            title: 'Ví dụ 2 (Slide 23): Lương tháng của 50 thanh niên — KTC 95% & Bài toán ngược tìm độ tin cậy',
            difficulty: 'hard',
            problem: String.raw`Biết tháng lương (đơn vị: Triệu đồng) của thanh niên trong độ tuổi $25$–$35$ ở một khu vực có phân phối chuẩn. Khảo sát $50$ thanh niên thu được bảng:
- Lương tháng ($x_j$): $1.8,\; 2.5,\; 3.2,\; 3.9,\; 4.6,\; 5.3,\; 6.0,\; 6.7,\; 7.4$
- Số thanh niên ($n_j$): $2,\; 3,\; 8,\; 9,\; 11,\; 7,\; 6,\; 2,\; 2$

a) Lập khoảng tin cậy $95\%$ cho lương tháng trung bình của thanh niên trong khu vực này.
b) Nếu muốn sai số ước lượng $\varepsilon = 0.10$ mà vẫn giữ cỡ mẫu $n = 50$ thì độ tin cậy còn bao nhiêu?`,
            thinkingSteps: [
              'Tính $\\sum n_j = 50$, $\\sum n_j x_j = 223.7$, $\\sum n_j x_j^2 = 1088.73$ để suy ra chính xác $\\bar{x} = 4.474$ và $s^2 = 1.7938$ ($s \\approx 1.3393$).',
              'Câu (a): Vì tổng thể chuẩn và chưa biết $\\sigma^2$, áp dụng công thức (8) với $t_{0.975}^{49} \\approx 2.0096$ (đồng thời đối chiếu với xấp xỉ chuẩn khi $n = 50 \\ge 30$ dùng $z_{0.975} = 1.96$).',
              'Câu (b): Từ $\\varepsilon = c \\cdot \\frac{s}{\\sqrt{50}} = 0.10$, giải tìm giá trị phân vị $c = \\frac{0.10\\sqrt{50}}{1.339328} \\approx 0.5280$, sau đó tra xác suất tích lũy để tính độ tin cậy $1 - \\alpha = 2P(T < c) - 1$.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bước 1: Bảng tính thống kê mẫu ($n = 50$)',
                headers: ['$x_j$', '$1.8$', '$2.5$', '$3.2$', '$3.9$', '$4.6$', '$5.3$', '$6.0$', '$6.7$', '$7.4$', 'Tổng'],
                rows: [
                  ['$n_j$', '$2$', '$3$', '$8$', '$9$', '$11$', '$7$', '$6$', '$2$', '$2$', '**50**'],
                  ['$n_j x_j$', '$3.6$', '$7.5$', '$25.6$', '$35.1$', '$50.6$', '$37.1$', '$36.0$', '$13.4$', '$14.8$', '**223.7**'],
                  ['$n_j x_j^2$', '$6.48$', '$18.75$', '$81.92$', '$136.89$', '$232.76$', '$196.63$', '$216.00$', '$89.78$', '$109.52$', '**1088.73**'],
                ],
              },
              {
                type: 'formula',
                title: 'Tính chính xác $\\bar{x}$, $s^2$ và $s$',
                formula: String.raw`\begin{aligned}
\bar{x} &= \frac{223.7}{50} = 4.474 \ (\text{million VND}) \\
s^2 &= \frac{1088.73 - 50 \times 4.474^2}{50 - 1} = \frac{1088.73 - 1000.8338}{49} = \frac{87.8962}{49} = 1.7938 \\
s &= \sqrt{1.7938} \approx 1.3393 \ (\text{million VND})
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'a) Khoảng tin cậy $95\\%$ cho lương tháng trung bình',
                formula: String.raw`\begin{aligned}
\text{Student } t_{0.975}^{49} = 2.0096 &: \quad \varepsilon = 2.0096 \times \frac{1.339328}{\sqrt{50}} \approx 0.3806 \\
&\implies \text{CI}_{95\%}: \; [4.0934,\; 4.8546] \ (\text{million VND}) \\
\text{Normal approx. } (n=50 \ge 30,\; z_{0.975}=1.96) &: \quad \varepsilon = 1.96 \times \frac{1.339328}{\sqrt{50}} \approx 0.3712 \\
&\implies \text{CI}_{95\%}: \; [4.1028,\; 4.8452] \ (\text{million VND})
\end{aligned}`,
                condition: String.raw`Theo đúng công thức (8) Slide 21 dùng phân vị Student $t_{0.975}^{49} = 2.0096$ cho kết quả $[4.0934,\; 4.8546]$ triệu đồng; khi tra bảng chuẩn xấp xỉ cho mẫu lớn ($n = 50$) thu được $[4.1028,\; 4.8452]$ triệu đồng.`,
              },
              {
                type: 'formula',
                title: 'b) Tìm độ tin cậy khi giảm sai số xuống $\\varepsilon = 0.10$ ($n = 50$)',
                formula: String.raw`\begin{aligned}
t_{1-\alpha/2}^{49}\,\frac{s}{\sqrt{50}} = 0.10 &\implies t_{1-\alpha/2}^{49} = \frac{0.10\sqrt{50}}{1.339328} \approx 0.5280 \\
\text{With } T \sim t(49) &: \quad 1 - \frac{\alpha}{2} = P(T < 0.5280) \approx 0.7000 \\
&\implies 1 - \alpha = 2(0.7000) - 1 \approx 0.4001 = 40.01\% \\
\text{With } Z \sim \mathcal{N}(0,1) &: \quad 1 - \frac{\alpha}{2} = \Phi(0.5280) \approx 0.7012 \\
&\implies 1 - \alpha = 2(0.7012) - 1 \approx 0.4025 = 40.25\%
\end{aligned}`,
                condition: String.raw`Nhận xét: Ép sai số giảm gần $4$ lần (từ $0.38$ xuống $0.10$) mà không tăng cỡ mẫu khiến độ tin cậy tụt mạnh từ $95\%$ xuống chỉ còn khoảng **$40.0\%$–$40.25\%$**.`,
              },
            ],
            pitfalls: [
              'Nhầm giá trị $P(T < 0.5280) \\approx 0.70$ là độ tin cậy $1 - \\alpha$: đó mới là $1 - \\frac{\\alpha}{2}$! Phải tính $1 - \\alpha = 2(1 - \\frac{\\alpha}{2}) - 1 \\approx 40\\%$.',
              'Bấm máy tính bỏ túi chọn nhầm phím $\\sigma_x$ (chia $50$) thay vì $s_x$ (chia $49$) khi nhập bảng tần số.',
            ],
          },
        ],
        quickChecklist: [
          'Nhận diện đúng trường hợp dùng Student-$t$: tổng thể chuẩn và **chưa biết $\\sigma^2$**, thay bằng $S^2$ chia $n - 1$.',
          'Nhớ đúng bậc tự do là $n - 1$ và quy ước phân vị trái $P(T < t_{\\alpha}^{n}) = \\alpha$ trên Slide 20.',
          'Phân biệt hai bài toán ngược: tìm $n_{\\min}$ khi cố định $(\\alpha, \\varepsilon)$ và tìm độ tin cậy $1 - \\alpha = 2P(T < c) - 1$ khi cố định $(n, \\varepsilon)$.',
          'Khi nhập bảng tần số vào máy tính cầm tay, luôn chọn độ lệch chuẩn mẫu hiệu chỉnh $s_x$ (chia $n - 1$).',
        ],
        flashcards: [
          {
            id: 'mth00044-c5-fc9',
            question: 'Khi tổng thể chuẩn nhưng chưa biết $\\sigma^2$, thống kê $T = \\frac{\\bar{X} - \\mu}{S/\\sqrt{n}}$ tuân theo phân phối gì?',
            answer:
              'Phân phối **Student-$t$ với $n - 1$ bậc tự do**, ký hiệu $T \\sim t(n - 1)$.',
            tag: 'Student-t',
          },
          {
            id: 'mth00044-c5-fc10',
            question: 'Quy ước định nghĩa phân vị $t_{\\alpha}^{n}$ trên Slide 20 là gì?',
            answer:
              '$t_{\\alpha}^{n}$ là phân vị mức $\\alpha$ (tích lũy bên trái) của biến ngẫu nhiên $T \\sim t(n)$, xác định bởi $P(T < t_{\\alpha}^{n}) = \\alpha$.',
            tag: 'Phân vị Student',
          },
          {
            id: 'mth00044-c5-fc11',
            question: 'Viết công thức KTC $100(1-\\alpha)\\%$ cho kỳ vọng $\\mu$ khi chưa biết phương sai $\\sigma^2$.',
            answer:
              '$\\bar{x} - t_{1-\\alpha/2}^{n-1}\\dfrac{s}{\\sqrt{n}} \\le \\mu \\le \\bar{x} + t_{1-\\alpha/2}^{n-1}\\dfrac{s}{\\sqrt{n}}$, với $t_{1-\\alpha/2}^{n-1}$ là phân vị mức $1 - \\alpha/2$ của $t(n-1)$.',
            tag: 'KTC kỳ vọng (chưa biết σ)',
          },
          {
            id: 'mth00044-c5-fc12',
            question: 'Trong bài toán ngược tìm độ tin cậy khi biết sai số $\\varepsilon$, cỡ mẫu $n$ và $s$, ta tính $1 - \\alpha$ bằng công thức nào?',
            answer:
              'Tính $c = \\dfrac{\\varepsilon\\sqrt{n}}{s}$, tra xác suất tích lũy $p = P(T < c)$ (hoặc $\\Phi(c)$ khi $n$ lớn), rồi tính độ tin cậy $1 - \\alpha = 2p - 1$.',
            tag: 'Bài toán ngược',
          },
        ],
      },
      {
        id: 'MTH00044-c5-t4',
        title: 'Khoảng tin cậy cho tỷ lệ p & Bài toán xác định cỡ mẫu (Có và Không dùng p̂)',
        summary:
          'Xây dựng khoảng tin cậy cho tỷ lệ tổng thể p của các phần tử thỏa tính chất A dựa trên tỷ lệ mẫu P̂ = Y/n và xấp xỉ chuẩn CLT khi cỡ mẫu lớn (Slides 24–28), kèm công thức sai số ε và hai công thức xác định cỡ mẫu tối thiểu (có sử dụng p̂ và trường hợp bảo thủ không dùng p̂).',
        keywords: [
          'khoảng tin cậy cho tỷ lệ',
          'tỷ lệ mẫu',
          'phân phối nhị thức',
          'định lý giới hạn trung tâm',
          'sai số ước lượng tỷ lệ',
          'cỡ mẫu tỷ lệ',
          'khảo sát thêm',
          'không dùng ước lượng điểm',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Thiết lập bài toán & Xấp xỉ chuẩn cho tỷ lệ mẫu $\\hat{P}$ (Công thức 9–12, Slides 24–25)',
            formula: String.raw`\begin{aligned}
Y &\sim B(n, p), \qquad \hat{P} = \frac{Y}{n} \\
\mathbb{E}(\hat{P}) &= \mu_{\hat{P}} = p, \qquad \mathrm{Var}(\hat{P}) = \sigma_{\hat{P}}^2 = \frac{p(1 - p)}{n} \approx \frac{\hat{p}(1 - \hat{p})}{n} \\
Z &= \frac{\hat{P} - \mu_{\hat{P}}}{\sigma_{\hat{P}}} = \frac{\hat{P} - p}{\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}} \rightsquigarrow \mathcal{N}(0, 1)
\end{aligned}`,
            condition: String.raw`Với $Y$ là số phần tử thỏa tính chất $\mathcal{A}$ trong $n$ phần tử khảo sát; khi cỡ mẫu $n$ lớn (thực hành $n\hat{p} \ge 5$ và $n(1-\hat{p}) \ge 5$), theo Định lý Giới hạn Trung tâm phân phối của $\hat{P}$ hội tụ về chuẩn hóa.`,
          },
          {
            type: 'formula',
            title: '2. Công thức Khoảng tin cậy $100(1-\\alpha)\\%$ cho tỷ lệ $p$ & Sai số $\\varepsilon$ (Công thức 13–14, Slides 25–26)',
            formula: String.raw`\hat{p} - z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \le p \le \hat{p} + z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}, \qquad \varepsilon = z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}`,
            condition: String.raw`Với $\hat{p} = y/n$ là tỷ lệ mẫu quan sát được và $z_{1-\alpha/2}$ là phân vị mức $1 - \alpha/2$ của $Z \sim \mathcal{N}(0, 1)$.`,
          },
          {
            type: 'formula',
            title: '3. Hai công thức xác định cỡ mẫu tối thiểu $n$ cho tỷ lệ (Công thức 15–16, Slide 26)',
            formula: String.raw`\begin{aligned}
\text{(15) Known } \hat{p} &: \qquad n \ge \left(\frac{z_{1-\alpha/2}}{\varepsilon}\right)^2 \hat{p}(1 - \hat{p}) \\
\text{(16) Unknown } \hat{p} \ (\forall p) &: \qquad n \ge \left(\frac{z_{1-\alpha/2}}{2\varepsilon}\right)^2 = \frac{1}{4}\left(\frac{z_{1-\alpha/2}}{\varepsilon}\right)^2
\end{aligned}`,
            condition: String.raw`Công thức (15) dùng khi đã có ước lượng sơ bộ $\hat{p}$; công thức (16) dùng khi **không sử dụng** ước lượng điểm của $p$ (đảm bảo sai số $< \varepsilon$ với mọi giá trị bất kỳ của $p$). Kết quả luôn **làm tròn lên** số nguyên gần nhất lớn hơn.`,
          },
          {
            type: 'table',
            title: 'Bảng tổng hợp toàn bộ công thức Khoảng tin cậy Chương 5 (Cheat Sheet đi thi)',
            headers: ['Tham số', 'Điều kiện', 'Phân vị', 'Khoảng tin cậy $100(1-\\alpha)\\%$', 'Cỡ mẫu tối thiểu cho sai số $\\varepsilon$'],
            rows: [
              [
                'Kỳ vọng $\\mu$',
                'Chuẩn, **biết** $\\sigma^2$',
                '$z_{1-\\alpha/2}$',
                '$\\bar{x} \\pm z_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}}$',
                '$n \\ge \\left(\\dfrac{z_{1-\\alpha/2}\\sigma}{\\varepsilon}\\right)^2$',
              ],
              [
                'Kỳ vọng $\\mu$',
                'Chuẩn, **chưa biết** $\\sigma^2$',
                '$t_{1-\\alpha/2}^{n-1}$',
                '$\\bar{x} \\pm t_{1-\\alpha/2}^{n-1}\\dfrac{s}{\\sqrt{n}}$',
                'Thay $\\sigma \\approx s$ (dùng $t$ sơ bộ hoặc $z$)',
              ],
              [
                'Tỷ lệ $p$',
                'Cỡ mẫu $n$ lớn',
                '$z_{1-\\alpha/2}$',
                '$\\hat{p} \\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}$',
                'Có $\\hat{p}$: $\\left(\\dfrac{z_{1-\\alpha/2}}{\\varepsilon}\\right)^2\\hat{p}(1-\\hat{p})$\nKhông $\\hat{p}$: $\\left(\\dfrac{z_{1-\\alpha/2}}{2\\varepsilon}\\right)^2$',
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao không biết $\\hat{p}$ lại thay bằng $\\frac{1}{4}$ trong công thức (16)?',
              content: String.raw`[Gợi ý tư duy] Xét hàm bậc hai $g(p) = p(1 - p) = \frac{1}{4} - \left(p - \frac{1}{2}\right)^2 \le \frac{1}{4}$ với mọi $p \in [0, 1]$, dấu bằng xảy ra tại $p = 0.5$. Do đó, trường hợp "tệ nhất" (phương sai lớn nhất, cần cỡ mẫu lớn nhất) là khi $p = 0.5$: thay $\hat{p}(1-\hat{p}) = \frac{1}{4}$ vào công thức (15) lập tức ra $\left(\frac{z_{1-\alpha/2}}{2\varepsilon}\right)^2$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đọc kỹ hai chữ vàng "tối thiểu" vs "thêm" trong bài toán cỡ mẫu!',
              content: String.raw`[Gợi ý tư duy] Đây là bẫy mất điểm kinh điển ở các bài thi XSTK HCMUS:
- Đề hỏi *"cần khảo sát **tối thiểu bao nhiêu** phần tử"* (như Ví dụ 2b Slide 28) $\implies$ trả lời trực tiếp $n_{\min}$.
- Đề hỏi *"cần khảo sát **thêm bao nhiêu** phần tử nữa"* (như Ví dụ 1b Slide 27) $\implies$ bắt buộc lấy $n_{\text{extra}} = n_{\min} - n_0$ (trừ đi cỡ mẫu ban đầu $n_0$)!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Suy ra công thức cỡ mẫu (15) và (16) từ bất đẳng thức sai số (14)',
              formula: String.raw`\begin{aligned}
z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \le \varepsilon &\iff \frac{\hat{p}(1 - \hat{p})}{n} \le \left(\frac{\varepsilon}{z_{1-\alpha/2}}\right)^2 \\
&\iff n \ge \left(\frac{z_{1-\alpha/2}}{\varepsilon}\right)^2 \hat{p}(1 - \hat{p}) \\
\text{Since } \hat{p}(1 - \hat{p}) \le \frac{1}{4} &\implies n \ge \frac{1}{4}\left(\frac{z_{1-\alpha/2}}{\varepsilon}\right)^2 = \left(\frac{z_{1-\alpha/2}}{2\varepsilon}\right)^2
\end{aligned}`,
              condition: String.raw`Công thức (16) luôn cho cỡ mẫu lớn hơn hoặc bằng công thức (15) (bằng nhau khi $\hat{p} = 0.5$).`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho bảng tần số định lượng (như lương tháng, điểm số) nhưng đặt ngưỡng phân loại ("thu nhập cao nếu lương từ 6.0 trở lên", "đạt chuẩn nếu $\\ge a$") và hỏi KTC cho **tỷ lệ**.',
              method: 'Cộng tổng tần số các cột thỏa điều kiện để lấy $y$, tính $\\hat{p} = y/n$, rồi áp dụng công thức KTC tỷ lệ (13) bằng phân vị chuẩn $z_{1-\\alpha/2}$ (KHÔNG tính $\\bar{x}, s$!).',
            },
            {
              signal: 'Đề yêu cầu tính cỡ mẫu cho tỷ lệ với cụm từ "không sử dụng ước lượng điểm của $p$" hoặc "chưa có khảo sát sơ bộ".',
              method: 'Dùng ngay công thức (16): $n \\ge \\left(\\frac{z_{1-\\alpha/2}}{2\\varepsilon}\\right)^2$, sau đó làm tròn lên.',
            },
            {
              signal: 'Đề cho tỷ lệ mẫu ban đầu từ $n_0$ đối tượng và hỏi cần khảo sát **thêm** bao nhiêu đối tượng để sai số $\\le \\varepsilon$.',
              method: 'Dùng công thức (15) tìm $n_{\\min} = \\lceil (z_{1-\\alpha/2}/\\varepsilon)^2 \\hat{p}(1-\\hat{p}) \\rceil$, sau đó trừ đi mẫu ban đầu: $n_{\\text{extra}} = n_{\\min} - n_0$.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c5-ex7',
            title: 'Ví dụ 1 (Slide 27): Tỷ lệ thanh niên có thu nhập cao (≥ 6.0 triệu) & Số người cần khảo sát thêm',
            difficulty: 'medium',
            problem: String.raw`Biết tháng lương (đơn vị: Triệu đồng) của thanh niên trong độ tuổi $25$–$35$ ở một khu vực có phân phối chuẩn. Khảo sát $50$ thanh niên thu được bảng:
- Lương tháng: $1.8,\; 2.5,\; 3.2,\; 3.9,\; 4.6,\; 5.3,\; 6.0,\; 6.7,\; 7.4$
- Số thanh niên: $2,\; 3,\; 8,\; 9,\; 11,\; 7,\; 6,\; 2,\; 2$

a) Thanh niên có thu nhập cao nếu lương tháng từ $6.0$ triệu đồng trở lên. Hãy lập khoảng tin cậy $95\%$ cho tỷ lệ thanh niên có thu nhập cao.
b) Nếu muốn sai số ước lượng $\varepsilon \le 0.08$ thì cần khảo sát **thêm** bao nhiêu thanh niên nữa?`,
            thinkingSteps: [
              'Câu (a): Đếm số thanh niên có lương $\\ge 6.0$ triệu đồng: ứng với ba cột $6.0, 6.7, 7.4$ có số người lần lượt là $6, 2, 2 \\implies y = 6 + 2 + 2 = 10$.',
              'Tính $\\hat{p} = 10/50 = 0.2$, kiểm tra $n\\hat{p} = 10 \\ge 5$ và $n(1-\\hat{p}) = 40 \\ge 5$, tra $z_{0.975} = 1.96$ rồi lập KTC $95\\%$.',
              'Câu (b): Áp dụng công thức (15) với $\\hat{p} = 0.2, \\varepsilon = 0.08, z_{0.975} = 1.96$ để tìm $n_{\\min}$, rồi **trừ đi $50$** người đã khảo sát!',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Tính $\\hat{p}$ và Khoảng tin cậy $95\\%$ cho tỷ lệ thu nhập cao',
                formula: String.raw`\begin{aligned}
y &= 6 + 2 + 2 = 10, \qquad n = 50 \implies \hat{p} = \frac{10}{50} = 0.20 \\
z_{0.975} &= 1.96 \\
\varepsilon &= 1.96\sqrt{\frac{0.20(1 - 0.20)}{50}} = 1.96\sqrt{0.0032} \approx 0.1109 \\
\text{CI}_{95\%} &: \; 0.20 - 0.1109 \le p \le 0.20 + 0.1109 \\
&\iff 0.0891 \le p \le 0.3109 \quad (8.91\% \text{ to } 31.09\%)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Số thanh niên cần khảo sát THÊM để $\\varepsilon \\le 0.08$ (độ tin cậy $95\\%$)',
                formula: String.raw`\begin{aligned}
n &\ge \left(\frac{z_{0.975}}{\varepsilon}\right)^2 \hat{p}(1 - \hat{p}) = \left(\frac{1.96}{0.08}\right)^2 \times 0.20 \times 0.80 \\
&= 24.5^2 \times 0.16 = 600.25 \times 0.16 = 96.04 \\
&\implies n_{\min} = 97 \\
n_{\text{extra}} &= 97 - 50 = 47
\end{aligned}`,
                condition: String.raw`Kết luận: Cần khảo sát **thêm tối thiểu $47$ thanh niên nữa** (để tổng cỡ mẫu đạt $97$).`,
              },
            ],
            pitfalls: [
              'Đếm sót cột $6.0$ triệu đồng vì nhầm "từ $6.0$ trở lên" là $> 6.0$ (đúng phải là $\\ge 6.0$, gồm cả $6$ người ở mức $6.0$).',
              'Làm tròn $96.04$ xuống $96$ (phải làm tròn lên $97$ vì $n = 96$ cho sai số $0.08002 > 0.08$).',
              'Quên trừ $50$ ở câu (b) khi đề hỏi cần khảo sát **thêm** bao nhiêu thanh niên nữa!',
            ],
          },
          {
            id: 'mth00044-c5-ex8',
            title: 'Ví dụ 2 (Slide 28): Tỷ lệ bệnh nhân ung thư phổi tử vong trong 10 năm — KTC & Hai bài toán cỡ mẫu',
            difficulty: 'medium',
            problem: String.raw`Theo dõi $1000$ bệnh nhân ung thư phổi thấy có $823$ bệnh nhân chết trong vòng $10$ năm.
a) Lập khoảng tin cậy $95\%$ cho tỷ lệ bệnh nhân chết vì ung thư phổi.
b) Nếu muốn sai số bé hơn $0.03$ thì phải theo dõi tối thiểu bao nhiêu bệnh nhân trong $10$ năm?
c) Không sử dụng ước lượng điểm của $p$ thu được từ mẫu trên, hỏi mẫu phải lớn đến mức nào nếu ta muốn, với độ tin cậy $95\%$, sai số khi ước lượng giá trị thực của $p$ nhỏ hơn $0.03$?`,
            thinkingSteps: [
              'Câu (a): Tính $\\hat{p} = 823/1000 = 0.823$, tra $z_{0.975} = 1.96$, áp dụng công thức (13).',
              'Câu (b): Dùng ước lượng sơ bộ $\\hat{p} = 0.823$ thay vào công thức (15) với $\\varepsilon = 0.03$, làm tròn lên.',
              'Câu (c): Không dùng $\\hat{p} = 0.823$ $\\implies$ dùng công thức bảo thủ (16): $n \\ge (z_{0.975}/(2\\varepsilon))^2$, làm tròn lên và so sánh hai cỡ mẫu!',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Khoảng tin cậy $95\\%$ cho tỷ lệ tử vong ($n = 1000,\\; \\hat{p} = 0.823$)',
                formula: String.raw`\begin{aligned}
\hat{p} &= \frac{823}{1000} = 0.823, \qquad z_{0.975} = 1.96 \\
\varepsilon &= 1.96\sqrt{\frac{0.823(1 - 0.823)}{1000}} = 1.96\sqrt{\frac{0.145671}{1000}} \approx 0.02366 \\
\text{CI}_{95\%} &: \; 0.823 - 0.02366 \le p \le 0.823 + 0.02366 \\
&\iff 0.7993 \le p \le 0.8467 \quad (79.93\% \text{ to } 84.67\%)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Cỡ mẫu tối thiểu khi sử dụng $\\hat{p} = 0.823$ (Công thức 15)',
                formula: String.raw`\begin{aligned}
n &\ge \left(\frac{1.96}{0.03}\right)^2 \times 0.823 \times (1 - 0.823) \\
&= 4268.4444 \times 0.145671 \approx 621.79 \implies n_{\min} = 622
\end{aligned}`,
                condition: String.raw`Phải theo dõi tối thiểu **$622$ bệnh nhân**.`,
              },
              {
                type: 'formula',
                title: 'c) Cỡ mẫu tối thiểu khi KHÔNG sử dụng $\\hat{p}$ (Công thức 16)',
                formula: String.raw`n \ge \left(\frac{1.96}{2 \times 0.03}\right)^2 = \left(\frac{1.96}{0.06}\right)^2 \approx 1067.11 \implies n_{\min} = 1068`,
                condition: String.raw`Mẫu phải có kích thước tối thiểu **$1068$ bệnh nhân** (lớn hơn hẳn $622$ vì $0.823 \times 0.177 \approx 0.1457$ nhỏ hơn đáng kể so với giá trị biên $0.25$).`,
              },
            ],
            pitfalls: [
              'Quên số $2$ ở mẫu trong công thức (16): tính nhầm $(1.96/0.03)^2 = 4268.4$ (lớn gấp 4 lần kết quả đúng $1068$!).',
              'Làm tròn xuống $621$ hoặc $1067$ thay vì làm tròn lên $622$ và $1068$.',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ công thức KTC $100(1-\\alpha)\\%$ cho tỷ lệ $p$: $\\hat{p} \\pm z_{1-\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ (luôn dùng phân vị chuẩn $Z$, không dùng $t$).',
          'Phân biệt chính xác hai công thức cỡ mẫu cho tỷ lệ: công thức (15) khi có $\\hat{p}$ và công thức (16) khi không dùng $\\hat{p}$.',
          'Luôn kiểm tra câu hỏi là "tối thiểu bao nhiêu" ($n_{\\min}$) hay "khảo sát thêm bao nhiêu" ($n_{\\min} - n_0$).',
          'Luôn làm tròn LÊN khi tính cỡ mẫu tối thiểu $n_{\\min}$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c5-fc13',
            question: 'Viết công thức KTC $100(1-\\alpha)\\%$ cho tỷ lệ tổng thể $p$ khi cỡ mẫu $n$ lớn.',
            answer:
              '$\\hat{p} - z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}} \\le p \\le \\hat{p} + z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}$ với $\\hat{p} = Y/n$.',
            tag: 'KTC tỷ lệ',
          },
          {
            id: 'mth00044-c5-fc14',
            question: 'Công thức xác định cỡ mẫu cho tỷ lệ khi ĐÃ CÓ ước lượng sơ bộ $\\hat{p}$ là gì?',
            answer:
              '$n \\ge \\left(\\dfrac{z_{1-\\alpha/2}}{\\varepsilon}\\right)^2 \\hat{p}(1 - \\hat{p})$ (làm tròn lên số nguyên nhỏ nhất lớn hơn).',
            tag: 'Cỡ mẫu tỷ lệ',
          },
          {
            id: 'mth00044-c5-fc15',
            question: 'Công thức xác định cỡ mẫu cho tỷ lệ khi KHÔNG dùng ước lượng điểm $\\hat{p}$ là gì và xuất phát từ bất đẳng thức nào?',
            answer:
              '$n \\ge \\left(\\dfrac{z_{1-\\alpha/2}}{2\\varepsilon}\\right)^2$, xuất phát từ bất đẳng thức $\\hat{p}(1 - \\hat{p}) \\le \\dfrac{1}{4}$ (đạt cực đại tại $\\hat{p} = 0.5$).',
            tag: 'Cỡ mẫu bảo thủ',
          },
          {
            id: 'mth00044-c5-fc16',
            question: 'KTC cho tỷ lệ dùng phân vị chuẩn $z_{1-\\alpha/2}$ hay phân vị Student $t_{1-\\alpha/2}^{n-1}$?',
            answer:
              'Luôn dùng phân vị chuẩn tắc $z_{1-\\alpha/2}$ (dựa trên Định lý Giới hạn Trung tâm cho tỷ lệ mẫu $\\hat{P}$ khi $n$ lớn).',
            tag: 'Phân biệt công thức',
          },
          {
            id: 'mth00044-c5-fc17',
            question: 'Nếu đã khảo sát $n_0 = 50$ người và công thức cỡ mẫu cho $n \\ge 96.04$, cần khảo sát THÊM bao nhiêu người?',
            answer:
              'Làm tròn lên được $n_{\\min} = 97$, do đó cần khảo sát thêm $97 - 50 = 47$ người.',
            tag: 'Bẫy đề thi',
          },
          {
            id: 'mth00044-c5-fc18',
            question: 'So sánh cỡ mẫu tính bằng công thức (15) và (16) cùng mức $(\\alpha, \\varepsilon)$: công thức nào luôn lớn hơn hoặc bằng?',
            answer:
              'Công thức (16) (không dùng $\\hat{p}$) luôn cho cỡ mẫu lớn hơn hoặc bằng công thức (15), vì thay $\\hat{p}(1-\\hat{p})$ bởi giá trị lớn nhất có thể là $0.25$.',
            tag: 'So sánh cỡ mẫu',
          },
        ],
      },
    ],
  },
];
