import type { MockExam } from '../../../types/exam';

export const mth00044DeThiCuoiKy20202023Exams: MockExam[] = [
  // =========================================================================
  // ĐỀ 6 (TOC #12) — HK I · 2022–2023 (Ca 1, 11/01/2023, CK2223.1 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 23–24, trang in 22–23)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2223-hk1-ca1',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 1 (Ca 1) · 2022–2023 — Xác suất thống kê',
    subtitle: '5 bài tự luận thật · Mã HP gốc MTH00040 (CK2223.1) · Thi ngày 11/01/2023',
    yearLabel: 'Đề thi thật · CK1 2022–2023 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ I năm học 2022–2023 (Ca 1, ngày 11/01/2023, Mã lưu trữ CK2223.1 / Mã HP gốc MTH00040)** — gồm **5 câu tự luận** ($5 \times 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Đề gốc in mã môn **MTH00040**, phủ trọn 5 trụ cột kinh điển: Nhị thức & Xấp xỉ Chuẩn, KTC & Kiểm định Kỳ vọng (biết $\sigma$), KTC & Kiểm định Tỷ lệ, So sánh 2 Kỳ vọng mẫu lớn, và Hồi quy tuyến tính đơn.`,
      String.raw`Các phép tính làm tròn đến **4 chữ số thập phân**; nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 23–24).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2223c1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Phân phối Nhị thức & Xấp xỉ Chuẩn',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Xác suất để một bu lông được sản xuất đáp ứng yêu cầu kỹ thuật là $0.86$.

(a) Chọn ngẫu nhiên $50$ bu lông được sản xuất. Tính xác suất có ít nhất $48$ bu lông đáp ứng yêu cầu kỹ thuật.
(b) Một lô gồm $500$ bu lông được sản xuất ra. Dùng một xấp xỉ phù hợp để tính xác suất có ít nhất $250$ bu lông đáp ứng yêu cầu kỹ thuật.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định $X \sim B(50;\; 0.86)$ và tính đúng $P(X \ge 48) = P(48) + P(49) + P(50) \approx 0.0221$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Xác định $Y \sim B(500;\; 0.86)$, kiểm tra $np = 430 \ge 5,\; n(1-p) = 70 \ge 5$, tính $\sigma_Y \approx 7.7589$, $z \approx -23.2637$ và kết luận $P(Y \ge 250) \approx 1.0000$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $X \sim B(50;\; 0.86)$, tính trực tiếp $3$ số hạng $k = 48, 49, 50$ để đạt độ chính xác tuyệt đối.`,
          String.raw`Câu (b): $Y \sim B(500;\; 0.86)$ có $np = 430 \ge 5$ và $n(1-p) = 70 \ge 5$, nên xấp xỉ phù hợp nhất là **phân phối Chuẩn** (có hiệu chỉnh liên tục $Y \ge 250 \to Y_c \ge 249.5$). Chú ý kỳ vọng là $430$ trong khi mốc chỉ là $250$ (cách nhau hơn $23$ độ lệch chuẩn!), nên xác suất xấp xỉ bằng $1.0000$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $P(X \ge 48)$ với $X \sim B(50;\; 0.86)$`,
            formula: String.raw`\begin{aligned}
P(X \ge 48) &= P(X = 48) + P(X = 49) + P(X = 50) \\
&= C_{50}^{48}(0.86)^{48}(0.14)^2 + C_{50}^{49}(0.86)^{49}(0.14)^1 + C_{50}^{50}(0.86)^{50} \\
&= 0.017231 + 0.004320 + 0.000531 = 0.022082 \approx 0.0221
\end{aligned}`,
            condition: String.raw`Giữ $6$ chữ số ở các số hạng trung gian rồi làm tròn kết quả cuối đến $4$ chữ số thập phân.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Xấp xỉ Chuẩn cho $P(Y \ge 250)$ với $Y \sim B(500;\; 0.86)$`,
            formula: String.raw`\begin{aligned}
\mu_Y &= np = 500 \times 0.86 = 430 \\
\sigma_Y &= \sqrt{np(1 - p)} = \sqrt{500 \times 0.86 \times 0.14} = \sqrt{60.2} \approx 7.7589 \\
P(Y \ge 250) &\approx P(Y_c \ge 249.5) = 1 - \Phi\!\left(\frac{249.5 - 430}{\sqrt{60.2}}\right) \\
&= 1 - \Phi(-23.2637) = \Phi(23.2637) \approx 1.0000
\end{aligned}`,
            condition: String.raw`Vì $np = 430 \ge 5$ và $n(1-p) = 70 \ge 5$, xấp xỉ chuẩn hoàn toàn hợp lệ; mốc $249.5$ nằm thấp hơn trung bình $430$ tới hơn $23$ độ lệch chuẩn nên tra Phụ lục 1 ($z \ge 3.90$) cho $\Phi(23.2637) \approx 1.0000$.`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $z \approx -23.26$ lớn bất thường ở câu (b) lại hoang mang tưởng bấm sai — thực chất $E[Y] = 430 \gg 250$ nên xác suất gần như chắc chắn bằng $1.0000$.`,
          String.raw`Quên tính $1 - \Phi(-23.26) = \Phi(23.26) \approx 1$ mà ghi nhầm $\Phi(-23.26) \approx 0$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2022–2023 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2223c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Khoảng tin cậy & Kiểm định Kỳ vọng (Biết σ)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một hệ thống tên lửa phản lực sử dụng động cơ đẩy nhiên liệu rắn. Tốc độ cháy của nhiên liệu rắn là một đặc trưng quan trọng của động cơ. Các kỹ sư biết rằng độ lệch chuẩn của tốc độ cháy là $2\ \text{cm/s}$. Các kỹ sư chọn cỡ mẫu là $n = 25$ thu được trung bình mẫu tốc độ cháy là $\bar{x} = 51.3\ \text{cm/s}$. Biết rằng tốc độ cháy tuân theo phân phối chuẩn.

(a) Tìm khoảng tin cậy $95\%$ cho tốc độ cháy trung bình của thanh nhiên liệu.
(b) Thông số kỹ thuật yêu cầu tốc độ cháy trung bình của thanh nhiên liệu là $50\ \text{cm/s}$. Dựa trên dữ liệu đã thu thập được, hãy kiểm định xem thông số kỹ thuật này có được đáp ứng hay không với mức ý nghĩa $1\%$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Nhận diện biết $\sigma = 2$, tra $z_{0.975} = 1.96$, tính $\varepsilon = 0.7840$ và KTC $95\%$ là $[50.5160;\; 52.0840]\ \text{cm/s}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Đặt kiểm định 2 phía $H_0: \mu = 50$, $H_1: \mu \ne 50$; tính $z_0 = 3.2500 > z_{0.995} \approx 2.5758$ (tra bảng $2.58$) và bác bỏ $H_0$ (không đáp ứng thông số kỹ thuật)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Đề đã cho biết độ lệch chuẩn tổng thể $\sigma = 2\ \text{cm/s}$ và phân phối chuẩn, do đó dùng **phân phối Chuẩn tắc $Z$** dù $n = 25 < 30$.`,
          String.raw`Câu (b): Yêu cầu tốc độ cháy trung bình **là $50\ \text{cm/s}$** (không nói "lớn hơn" hay "nhỏ hơn") nên là kiểm định **hai phía** $H_0: \mu = 50$ vs $H_1: \mu \ne 50$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $95\%$ cho $\mu$`,
            formula: String.raw`\begin{aligned}
z_{0.975} &= 1.96, \qquad \varepsilon = z_{0.975}\frac{\sigma}{\sqrt{n}} = 1.96 \times \frac{2}{\sqrt{25}} = 1.96 \times 0.4 = 0.7840 \\
\text{CI}_{95\%}(\mu) &: 51.3 \pm 0.7840 = [50.5160;\; 52.0840]\ \text{cm/s}
\end{aligned}`,
            condition: String.raw`Đơn vị: $\text{cm/s}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định hai phía $H_0: \mu = 50$ ở mức $\alpha = 1\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu = 50 \quad\text{vs}\quad H_1: \mu \ne 50 \\
z_0 &= \frac{\bar{x} - 50}{\sigma / \sqrt{n}} = \frac{51.3 - 50}{2 / \sqrt{25}} = \frac{1.3}{0.4} = 3.2500 \\
z_{1 - \alpha/2} &= z_{0.995} \approx 2.5758 \quad (\text{Table 1: } 2.58)
\end{aligned}`,
            condition: String.raw`Vì $|z_0| = 3.2500 > 2.5758$ ($p\text{-value} = 2[1 - \Phi(3.25)] \approx 0.0012 < 0.01$), ta **bác bỏ $H_0$**. Ở mức ý nghĩa $1\%$, tốc độ cháy trung bình thực tế khác $50\ \text{cm/s}$, tức thông số kỹ thuật **không được đáp ứng**.`,
          },
        ],
        pitfalls: [
          String.raw`Dùng Student $t$ với $df = 24$ dù đề đã cho $\sigma = 2\ \text{cm/s}$ (biết phương sai tổng thể).`,
          String.raw`Đặt nhầm kiểm định một phía ở câu (b) thay vì hai phía $H_1: \mu \ne 50$.`,
        ],
        relatedTopicId: 'MTH00044-c5-t2',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2022–2023 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2223c1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Khoảng tin cậy & Kiểm định Tỷ lệ 1 mẫu',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nhà sản xuất chất bán dẫn sản xuất bộ điều khiển sử dụng trong công nghệ động cơ ô tô. Nhà sản xuất chất bán dẫn lấy mẫu ngẫu nhiên gồm $200$ sản phẩm và thấy rằng có bốn sản phẩm bị lỗi.

(a) Tìm khoảng tin cậy $95\%$ cho tỷ lệ lỗi của sản phẩm.
(b) Khách hàng yêu cầu tỷ lệ lỗi của sản phẩm phải dưới $0.05$. Hỏi nhà sản xuất có thể chứng minh khả năng đáp ứng ở mức chất lượng này cho khách hàng không? Sử dụng mức ý nghĩa $1\%$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\hat{p} = \frac{4}{200} = 0.02$, $\varepsilon \approx 0.0194$ và KTC $95\%$ cho $p$ là $[0.0006;\; 0.0394]$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Đặt $H_0: p \ge 0.05$, $H_1: p < 0.05$; tính $z_0 \approx -1.9467 > -z_{0.99} \approx -2.3263$ (tra bảng $-2.33$) và kết luận **chưa thể chứng minh** ở mức $1\%$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Tỷ lệ lỗi mẫu $\hat{p} = \frac{4}{200} = 0.02$. Chú ý ở câu (b), để **chứng minh** tỷ lệ lỗi dưới $0.05$, ta phải đặt $H_1: p < 0.05$ và dùng $p_0 = 0.05$ ở mẫu số của $z_0$ (kiểm tra $np_0 = 10 \ge 5$, thỏa điều kiện xấp xỉ chuẩn!).`,
          String.raw`Bẫy rất hay: KTC $95\%$ ở câu (a) là $[0.0006;\; 0.0394]$ nằm hoàn toàn dưới $0.05$, nhưng câu (b) lại yêu cầu **$\alpha = 1\%$** nên $z_0 \approx -1.9467 > -2.3263$ ($p\text{-value} \approx 0.0258 > 0.01$) $\implies$ **chưa bác bỏ được $H_0$**!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $95\%$ cho tỷ lệ lỗi $p$`,
            formula: String.raw`\begin{aligned}
\hat{p} &= \frac{4}{200} = 0.02, \qquad z_{0.975} = 1.96 \\
\varepsilon &= 1.96\sqrt{\frac{0.02 \times 0.98}{200}} = 1.96\sqrt{0.000098} = 1.96 \times 0.009899 \approx 0.0194 \\
\text{CI}_{95\%}(p) &: 0.02 \pm 0.0194 = [0.0006;\; 0.0394]
\end{aligned}`,
            condition: String.raw`Tỷ lệ lỗi nằm trong khoảng $[0.06\%;\; 3.94\%]$ với độ tin cậy $95\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định $p < 0.05$ ở mức $\alpha = 1\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: p \ge 0.05 \quad\text{vs}\quad H_1: p < 0.05 \\
z_0 &= \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} = \frac{0.02 - 0.05}{\sqrt{\dfrac{0.05 \times 0.95}{200}}} = \frac{-0.03}{0.015411} \approx -1.9467 \\
-z_{1 - \alpha} &= -z_{0.99} \approx -2.3263 \quad (\text{Table 1: } -2.33)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx -1.9467 > -2.3263$ ($p\text{-value} = \Phi(-1.9467) \approx 0.0258 > 0.01$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, nhà sản xuất **chưa đủ bằng chứng thống kê** để chứng minh với khách hàng rằng tỷ lệ lỗi thấp hơn $0.05$.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $\hat{p} = 0.02$ vào mẫu số của $z_0$ ở câu (b) sẽ ra $z_0 = -3.03 < -2.33$, dẫn tới kết luận bác bỏ $H_0$ hoàn toàn sai!`,
          String.raw`Nhìn KTC $95\%$ ở câu (a) nằm dưới $0.05$ rồi vội kết luận đúng cho mức $\alpha = 1\%$ ở câu (b).`,
        ],
        relatedTopicId: 'MTH00044-c7-t2',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2022–2023 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2223c1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Kiểm định so sánh 2 kỳ vọng (Mẫu lớn)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nhà sản xuất công bố rằng độ bền kéo trung bình của sợi $A$ cao hơn độ bền kéo trung bình của sợi $B$. Để kiểm định công bố này, $50$ mẫu của mỗi loại sợi được kiểm tra dưới các điều kiện tương tự. Loại sợi $A$ có độ bền kéo trung bình là $86.7\ \text{kg}$ với độ lệch chuẩn mẫu $6.28\ \text{kg}$, trong khi loại sợi $B$ có độ bền kéo trung bình là $85.4\ \text{kg}$ với độ lệch chuẩn mẫu là $5.61\ \text{kg}$. Hãy kiểm định công bố của nhà sản xuất bằng cách sử dụng mức ý nghĩa $1\%$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đặt đúng cặp giả thuyết một phía: $H_0: \mu_A \le \mu_B$, $H_1: \mu_A > \mu_B$ và nhận diện mẫu lớn $n_A = n_B = 50 \ge 30$ (dùng $Z$-test)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng sai số chuẩn $SE = \sqrt{\frac{6.28^2}{50} + \frac{5.61^2}{50}} \approx 1.1909$ và thống kê kiểm định $z_0 \approx 1.0916$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`So sánh $z_0 \approx 1.0916 < z_{0.99} \approx 2.3263$ (tra bảng $2.33$) và kết luận không bác bỏ $H_0$ (chưa đủ bằng chứng ủng hộ công bố)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Hai mẫu độc lập đều có cỡ mẫu lớn ($n_A = n_B = 50 \ge 30$), chưa biết phương sai tổng thể $\sigma_A^2, \sigma_B^2$, do đó dùng **kiểm định $Z$ hai mẫu lớn** với $SE = \sqrt{\frac{s_A^2}{n_A} + \frac{s_B^2}{n_B}}$.`,
          String.raw`Công bố cần kiểm chứng là "độ bền kéo trung bình của sợi $A$ cao hơn sợi $B$" $\implies$ đối thuyết một phía bên phải $H_1: \mu_A > \mu_B$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định $Z$ hai mẫu lớn so sánh $\mu_A$ và $\mu_B$ ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \le \mu_B \quad\text{vs}\quad H_1: \mu_A > \mu_B \\
SE &= \sqrt{\frac{s_A^2}{n_A} + \frac{s_B^2}{n_B}} = \sqrt{\frac{6.28^2}{50} + \frac{5.61^2}{50}} = \sqrt{\frac{39.4384 + 31.4721}{50}} = \sqrt{1.41821} \approx 1.1909 \\
z_0 &= \frac{\bar{x}_A - \bar{x}_B}{SE} = \frac{86.7 - 85.4}{1.190886} = \frac{1.3}{1.190886} \approx 1.0916 \\
z_{1 - \alpha} &= z_{0.99} \approx 2.3263 \quad (\text{Table 1: } 2.33)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 1.0916 < 2.3263$ ($p\text{-value} = 1 - \Phi(1.0916) \approx 0.1375 > 0.01$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, chưa có đủ bằng chứng thống kê để ủng hộ công bố của nhà sản xuất rằng độ bền kéo trung bình của sợi $A$ cao hơn sợi $B$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên bình phương $6.28$ và $5.61$ dưới dấu căn của $SE$.`,
          String.raw`Dùng ngưỡng hai phía $z_{0.995} = 2.58$ thay vì một phía $z_{0.99} = 2.33$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2022–2023 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2223c1-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Hồi quy tuyến tính đơn (Độ giãn dây đàn hồi)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một người sử dụng một sợi dây thun (hoặc một lò xo) có độ đàn hồi cao để làm một cái cân đơn giản. Anh ta treo các vật nặng lên dây và ghi lại chiều dài sợi dây cho mỗi lần cân. Dữ liệu của một số lần cân được cho trong bảng bên dưới.

(a) Tìm phương trình hồi quy tuyến tính $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Bạn dự đoán chiều dài sợi dây là bao nhiêu nếu một vật có trọng lượng $375\ \text{g}$ được treo lên?`,
        promptTable: {
          headers: ['Khối lượng g (x)', '50', '100', '150', '200', '250', '300', '350', '400'],
          rows: [
            ['Chiều dài mm (y)', '37', '48', '60', '71', '80', '90', '102', '109'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng các tổng mẫu ($n=8$, $\sum x = 1800,\; \sum y = 597,\; \sum x^2 = 510000,\; \sum xy = 156150$) và $S_{xx} = 105000,\; S_{xy} = 21825$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.2079$, $\hat{\beta}_0 \approx 27.8571$, viết phương trình $\hat{y} = 27.8571 + 0.2079 x$ và giải thích ý nghĩa $\hat{\beta}_1$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dự đoán tại $x = 375\ \text{g}$ được $\hat{y}(375) \approx 105.8036\ \text{mm}$ (dùng hệ số làm tròn $4$ chữ số: $105.8196\ \text{mm}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Các giá trị $x$ cách đều $50\ \text{g}$ nên dễ kiểm tra nhanh $\bar{x} = \frac{50 + 400}{2} = 225\ \text{g}$.`,
          String.raw`Giữ phân số chính xác $\hat{\beta}_1 = \frac{21825}{105000} = \frac{291}{1400} \approx 0.2079$ và $\hat{\beta}_0 = \frac{195}{7} \approx 27.8571$ để tính dự báo tại $x = 375$ chính xác nhất.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phương trình hồi quy tuyến tính $y$ theo $x$`,
            formula: String.raw`\begin{aligned}
n &= 8, \quad \sum x_i = 1800 \implies \bar{x} = 225, \qquad \sum y_i = 597 \implies \bar{y} = 74.625 \\
\sum x_i^2 &= 510000, \qquad \sum x_i y_i = 156150 \\
S_{xx} &= 510000 - 8(225)^2 = 105000, \qquad S_{xy} = 156150 - 8(225)(74.625) = 21825 \\
\hat{\beta}_1 &= \frac{21825}{105000} = \frac{291}{1400} \approx 0.2079 \\
\hat{\beta}_0 &= 74.625 - \frac{291}{1400}\times 225 = \frac{195}{7} \approx 27.8571 \\
\hat{y} &= 27.8571 + 0.2079 x
\end{aligned}`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 0.2079$:** Trong giới hạn đàn hồi khảo sát ($50$–$400\ \text{g}$), khi khối lượng vật treo tăng thêm $1\ \text{g}$ thì chiều dài sợi dây tăng thêm trung bình khoảng $0.2079\ \text{mm}$ (tức tăng $100\ \text{g}$ làm dây dài thêm khoảng $20.79\ \text{mm}$; $R^2 \approx 0.9975$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán chiều dài khi treo vật $375\ \text{g}$`,
            formula: String.raw`\hat{y}(375) = \frac{195}{7} + \frac{291}{1400}\times 375 = \frac{5925}{56} \approx 105.8036\ \text{mm}`,
            condition: String.raw`Nếu thay trực tiếp hệ số đã làm tròn $4$ chữ số ($27.8571 + 0.2079 \times 375$) sẽ thu được $105.8196\ \text{mm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Làm tròn $\hat{\beta}_1 \approx 0.21$ quá thô rồi nhân với $375$ gây lệch tới gần $1\ \text{mm}$ ở câu (b).`,
          String.raw`Nêu sai đơn vị độ dốc (phải là $\text{mm/g}$: chiều dài tính bằng $\text{mm}$ khi khối lượng tăng $1\ \text{g}$).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2022–2023 (Ca 1)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 7 (TOC #13) — HK II · 2022–2023 (19/06/2023, CK2223.2 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 25–26, trang in 24–25)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2223-hk2',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 2 · 2022–2023 — Xác suất thống kê',
    subtitle: '5 bài tự luận thật · Mã HP gốc MTH00040 (CK2223.2) · Thi ngày 19/06/2023',
    yearLabel: 'Đề thi thật · CK2 2022–2023',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ II năm học 2022–2023 (ngày 19/06/2023, Mã lưu trữ CK2223.2 / Mã HP gốc MTH00040)** — gồm **5 câu tự luận** ($2.0 + 3.0 + 1.5 + 2.0 + 1.5 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Đề gốc in mã môn **MTH00040**; các phép tính làm tròn đến **4 chữ số thập phân**, tra bảng tại Phụ lục 1–2 của tuyển tập (Trang 90–91 chuẩn HCMUS).`,
      String.raw`Nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 25–26).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2223hk2-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Phân phối Chuẩn & Kỳ vọng số sản phẩm',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một sản phẩm được đóng gói thành từng bao có khối lượng là một biến ngẫu nhiên có phân phối chuẩn với trung bình $1.42\ \text{kg}$ và độ lệch chuẩn $0.025\ \text{kg}$.

(a) Tìm xác suất để khối lượng của một bao, được chọn ngẫu nhiên, nằm giữa $1.37\ \text{kg}$ và $1.45\ \text{kg}$.
(b) Tìm số bao trung bình, trong số $5000$ bao được đóng gói, có khối lượng dưới $1.35\ \text{kg}$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Chuẩn hóa đúng $z_1 = -2.00$, $z_2 = 1.20$, tra Phụ lục 1 tính $P(1.37 < X < 1.45) = 0.8849 - 0.0228 = 0.8621$ (chính xác $0.8622$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính $p = P(X < 1.35) = \Phi(-2.80) = 0.0026$ (chính xác $0.002555$) và số bao trung bình $E[Y] = 5000p = 13$ bao (chính xác $12.7757 \approx 13$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $X \sim \mathcal{N}(1.42;\; 0.025^2)$, chuẩn hóa $1.37 \to -2.00$ và $1.45 \to +1.20$ ra đúng số đẹp $2$ chữ số thập phân!`,
          String.raw`Câu (b): Gọi $Y \sim B(5000;\; p)$ là số bao có khối lượng dưới $1.35\ \text{kg}$ với $p = P(X < 1.35) = \Phi(-2.80)$. "Số bao trung bình" chính là kỳ vọng $E[Y] = np = 5000p$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $P(1.37 < X < 1.45)$`,
            formula: String.raw`\begin{aligned}
P(1.37 < X < 1.45) &= P\!\left(\frac{1.37 - 1.42}{0.025} < Z < \frac{1.45 - 1.42}{0.025}\right) = P(-2.00 < Z < 1.20) \\
&= \Phi(1.20) - [1 - \Phi(2.00)] = 0.8849 - (1 - 0.9772) \\
&= 0.8849 - 0.0228 = 0.8621
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1: $\Phi(1.20) = 0.8849$, $\Phi(2.00) = 0.9772$. (Giá trị tính máy chính xác: $0.8622$.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Số bao trung bình nặng dưới $1.35\ \text{kg}$ trong $5000$ bao`,
            formula: String.raw`\begin{aligned}
p &= P(X < 1.35) = \Phi\!\left(\frac{1.35 - 1.42}{0.025}\right) = \Phi(-2.80) = 1 - \Phi(2.80) = 1 - 0.9974 = 0.0026 \\
Y &\sim B(5000;\; p) \implies E[Y] = np = 5000 \times 0.0026 = 13
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1: $\Phi(2.80) = 0.9974 \implies E[Y] = 13$ bao. (Nếu dùng $p$ chính xác $0.002555$ thì $E[Y] \approx 12.7757 \approx 13$ bao.)`,
          },
        ],
        pitfalls: [
          String.raw`Đọc lướt câu (b) tưởng tính xác suất thay vì **kỳ vọng (số bao trung bình)** $E[Y] = np$.`,
          String.raw`Lấy nhầm $p = \Phi(2.80) = 0.9974$ thay vì $1 - \Phi(2.80) = 0.0026$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2022–2023',
      },
      {
        id: 'mth00044-dtck-2223hk2-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Bảng tần số: KTC 99%, Chọn cỡ mẫu & Kiểm định Kỳ vọng',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Đo chỉ số chất béo trong sữa bò $X$ (tính theo $\%$) của $130$ con bò lai $F_1$-Hà-Ấn, ta được bảng số liệu bên dưới. Giả thiết rằng $X$ có phân phối chuẩn.

(a) Hãy ước lượng trung bình chỉ số chất béo trong sữa của giống bò lai trên ở độ tin cậy $99\%$.
(b) Nếu muốn ước lượng trung bình chỉ số chất béo trong sữa của bò lai $F_1$-Hà-Ấn với sai số ước lượng không quá $0.15\%$ và độ tin cậy $99\%$ thì phải lấy mẫu tối thiểu là bao nhiêu?
(c) Biết rằng trung bình chỉ số chất béo trong sữa của giống bò Hà thuần chủng là $4.95$. Hỏi việc lai tạo trên có cho trung bình chỉ số chất béo trong sữa bò tăng lên không với mức ý nghĩa là $1\%$?`,
        promptTable: {
          headers: ['X (%)', '3.3', '3.9', '4.5', '5.1', '5.7', '6.3', '6.9'],
          rows: [
            ['Ni', '2', '8', '35', '43', '22', '15', '5'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\bar{x} = \frac{669}{130} \approx 5.1462$, $s \approx 0.7678$ và KTC $99\%$ là $[4.9727;\; 5.3196]\%$ (tra $z=2.58$: $[4.9724;\; 5.3199]\%$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Thiết lập $n \ge \left(\frac{z_{0.995}\,s}{0.15}\right)^2 \approx 173.8288$ (dùng $z=2.58$: $174.3921$) và kết luận $n_{\min} = 174$ (hoặc $175$) con bò`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đặt $H_0: \mu \le 4.95$, $H_1: \mu > 4.95$; tính $z_0 \approx 2.9130 > z_{0.99} \approx 2.3263$ (tra bảng $2.33$) và bác bỏ $H_0$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra tổng tần số $n = 2 + 8 + 35 + 43 + 22 + 15 + 5 = 130 > 30$, dùng xấp xỉ Chuẩn tắc $Z$.`,
          String.raw`Chú ý đơn vị của $X$ đã là $\%$ (ví dụ $5.1$ tương ứng $5.1\%$), do đó sai số ước lượng $0.15\%$ ở câu (b) nhập vào công thức là $\varepsilon_0 = 0.15$ (không chia cho $100$ thành $0.0015$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Đặc trưng mẫu và KTC $99\%$ cho $\mu$`,
            formula: String.raw`\begin{aligned}
n &= 130, \quad \sum N_i x_i = 669.0 \implies \bar{x} = \frac{669}{130} \approx 5.1462 \\
\sum N_i x_i^2 &= 3518.82 \implies s^2 = \frac{3518.82 - 130\bar{x}^2}{129} \approx 0.5895 \implies s \approx 0.7678 \\
\varepsilon &= z_{0.995}\frac{s}{\sqrt{130}} = 2.575829 \times \frac{0.767777}{\sqrt{130}} \approx 0.1735 \\
\text{CI}_{99\%}(\mu) &: 5.1462 \pm 0.1735 \approx [4.9727;\; 5.3196]
\end{aligned}`,
            condition: String.raw`Đơn vị: $\%$. (Nếu lấy $z_{0.995} = 2.58$ theo Phụ lục 1 thì $\varepsilon \approx 0.1737$ và KTC là $[4.9724;\; 5.3199]\%$.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu cho $\varepsilon \le 0.15\%$ ở độ tin cậy $99\%$`,
            formula: String.raw`\begin{aligned}
n \ge \left(\frac{z_{0.995}\,s}{0.15}\right)^2 &= \left(\frac{2.575829 \times 0.767777}{0.15}\right)^2 \approx 173.8288 \\
&\implies n_{\min} = \lceil 173.8288 \rceil = 174
\end{aligned}`,
            condition: String.raw`Cần lấy mẫu tối thiểu **$174$ con bò** (dùng $z_{0.995} = 2.576$ cũng cho $173.85 \to 174$; nếu dùng $z_{0.995} = 2.58$ theo Phụ lục 1 cho $174.39 \to 175$ con bò).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định $\mu > 4.95$ ở mức $\alpha = 1\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu \le 4.95 \quad\text{vs}\quad H_1: \mu > 4.95 \\
z_0 &= \frac{\bar{x} - 4.95}{s / \sqrt{130}} \approx \frac{5.146154 - 4.95}{0.767777 / \sqrt{130}} \approx \frac{0.196154}{0.067338} \approx 2.9130 \\
z_{0.99} &\approx 2.3263 \quad (\text{Table 1: } 2.33)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 2.9130 > 2.3263$ ($p\text{-value} \approx 0.0018 < 0.01$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, đủ bằng chứng thống kê khẳng định việc lai tạo làm tăng chỉ số chất béo trung bình trong sữa bò so với giống Hà thuần chủng.`,
          },
        ],
        pitfalls: [
          String.raw`Đổi nhầm sai số $0.15\%$ thành $0.0015$ ở câu (b) trong khi bảng số liệu $X$ đã tính theo đơn vị $\%$, làm cỡ mẫu vọt lên hàng triệu!`,
          String.raw`Nhầm $z_{0.995} = 2.58$ (hai phía) cho câu (c) thay vì một phía $z_{0.99} = 2.33$.`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2022–2023',
      },
      {
        id: 'mth00044-dtck-2223hk2-q3',
        number: 3,
        section: 'Câu 3 (1.5 điểm) — Kiểm định Student t hai mẫu gộp (Huyết thanh bạch cầu)',
        kind: 'written',
        points: 1.5,
        prompt: String.raw`Để tìm ra liệu một loại huyết thanh mới có kiềm hãm được bệnh bạch cầu hay không, $9$ con chuột, tất cả các con đều trong giai đoạn tiến triển của bệnh, được chọn. Năm con chuột nhận trị liệu và $4$ con không. Thời gian sống, theo năm, từ thời điểm thí nghiệm bắt đầu được ghi trong bảng bên dưới.

Tại mức ý nghĩa $0.05$, huyết thanh có thể được nói là có hiệu quả hay không? Giả sử hai tổng thể có phân phối chuẩn với các phương sai bằng nhau.`,
        promptTable: {
          headers: ['Nhóm chuột', '1', '2', '3', '4', '5'],
          rows: [
            ['Trị liệu', '2.1', '5.3', '1.4', '4.6', '0.9'],
            ['Không trị liệu', '1.9', '0.5', '2.8', '3.1', ''],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng đặc trưng hai mẫu: $n_1 = 5,\; \bar{x}_1 = 2.86,\; s_1^2 = 3.883$ và $n_2 = 4,\; \bar{x}_2 = 2.075,\; s_2^2 = 1.3625$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Đặt $H_0: \mu_1 \le \mu_2$, $H_1: \mu_1 > \mu_2$; tính phương sai gộp $s_p^2 \approx 2.8028$ ($s_p \approx 1.6742$) và $t_0 \approx 0.6990$ ($df = 7$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Tra Phụ lục 2 được $t_{0.95;\; 7} = 1.8946$; so sánh $t_0 < 1.8946$ và kết luận chưa đủ bằng chứng nói huyết thanh có hiệu quả`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Hai mẫu rất nhỏ ($n_1 = 5,\; n_2 = 4$), phân phối chuẩn và giả sử phương sai bằng nhau $\implies$ **Student $t$-test hai mẫu gộp** với $df = 5 + 4 - 2 = 7$.`,
          String.raw`"Huyết thanh có hiệu quả" nghĩa là kéo dài thời gian sống trung bình của nhóm trị liệu cao hơn nhóm không trị liệu $\implies H_1: \mu_1 > \mu_2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính đặc trưng mẫu và kiểm định Student $t$ gộp ($df = 7$, $\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
(1) &: n_1 = 5, \quad \bar{x}_1 = \frac{14.3}{5} = 2.86, \quad s_1^2 = 3.8830 \implies s_1 \approx 1.9705 \\
(2) &: n_2 = 4, \quad \bar{x}_2 = \frac{8.3}{4} = 2.075, \quad s_2^2 = 1.3625 \implies s_2 \approx 1.1673 \\
H_0 &: \mu_1 \le \mu_2 \quad\text{vs.}\quad H_1: \mu_1 > \mu_2 \\
s_p^2 &= \frac{4(3.8830) + 3(1.3625)}{5 + 4 - 2} = \frac{15.532 + 4.0875}{7} = \frac{19.6195}{7} \approx 2.8028 \implies s_p \approx 1.6742 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{5} + \dfrac{1}{4}}} \approx \frac{2.86 - 2.075}{1.674152\sqrt{0.45}} \approx \frac{0.785}{1.123055} \approx 0.6990 \\
t_{0.95;\; 7} &= 1.8946
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 0.6990 < 1.8946$ ($p\text{-value} \approx 0.2536 > 0.05$), ta **không bác bỏ $H_0$**. Ở mức ý nghĩa $0.05$, chưa đủ bằng chứng thống kê để kết luận loại huyết thanh mới có hiệu quả kiềm hãm bệnh bạch cầu.`,
          },
        ],
        pitfalls: [
          String.raw`Chia tổng độ lệch bình phương cho $n_1, n_2$ thay vì $n_1 - 1 = 4$ và $n_2 - 1 = 3$ (gây sai lệch rất lớn vì cỡ mẫu chỉ $5$ và $4$).`,
          String.raw`Nhầm bậc tự do thành $n_1 + n_2 - 1 = 8$ thay vì $n_1 + n_2 - 2 = 7$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2022–2023',
      },
      {
        id: 'mth00044-dtck-2223hk2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — So sánh 2 tỷ lệ & Tính p-giá trị (Thử nghiệm NEJM)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Tạp chí Y học New England đã báo cáo một thử nghiệm để đánh giá hiệu quả của phẫu thuật trên những người đàn ông được chẩn đoán mắc bệnh ung thư tuyến tiền liệt. Một nửa số mẫu ngẫu nhiên của $695$ (là $347$) nam giới trong nghiên cứu đã phẫu thuật và $18$ người trong số họ cuối cùng đã chết vì ung thư tuyến tiền liệt so với $31$ trong số $348$ người không phẫu thuật. Có bằng chứng nào cho thấy rằng phẫu thuật giảm tỷ lệ những người chết vì ung thư tuyến tiền liệt hay không? Sử dụng $\alpha = 0.05$. $p$-giá trị cho kiểm định này là bao nhiêu?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng $\hat{p}_1 = \frac{18}{347} \approx 0.0519$, $\hat{p}_2 = \frac{31}{348} \approx 0.0891$, tỷ lệ gộp $\hat{p} = \frac{49}{695} \approx 0.0705$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Đặt $H_0: p_1 \ge p_2$, $H_1: p_1 < p_2$ và tính đúng thống kê kiểm định $z_0 \approx -1.9158$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Tính $p$-giá trị $= \Phi(-1.9158) \approx 0.0277$ (tra Phụ lục 1: $\Phi(-1.92) = 0.0274$), so sánh $< 0.05$ và bác bỏ $H_0$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đặt nhóm 1 là nhóm phẫu thuật ($n_1 = 347, k_1 = 18$) và nhóm 2 là nhóm không phẫu thuật ($n_2 = 348, k_2 = 31$).`,
          String.raw`Câu hỏi "phẫu thuật giảm tỷ lệ tử vong" là kiểm định một phía bên trái $H_1: p_1 < p_2$, nên $p\text{-value} = P(Z \le z_0) = \Phi(z_0)$ (không nhân $2$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định so sánh hai tỷ lệ tử vong và tính $p$-giá trị ($\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{18}{347} \approx 0.0519, \qquad \hat{p}_2 = \frac{31}{348} \approx 0.0891 \\
\hat{p} &= \frac{18 + 31}{347 + 348} = \frac{49}{695} \approx 0.0705 \\
H_0 &: p_1 \ge p_2 \quad\text{vs}\quad H_1: p_1 < p_2 \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{347} + \dfrac{1}{348}\right)}} = \frac{0.051873 - 0.089080}{0.019421} \approx -1.9158 \\
-z_{0.95} &\approx -1.6449 \quad (\text{Table 1: } -1.645) \\
p\text{-value} &= \Phi(-1.9158) = 1 - \Phi(1.9158) \approx 1 - \Phi(1.92) = 1 - 0.9726 = 0.0274
\end{aligned}`,
            condition: String.raw`Giá trị tính máy chính xác: $p\text{-value} \approx 0.0277$. Vì $z_0 \approx -1.9158 < -1.6449$ (và $p\text{-value} \approx 0.0277 < 0.05$), ta **bác bỏ $H_0$**. Ở mức ý nghĩa $0.05$, có đủ bằng chứng thống kê cho thấy phẫu thuật làm giảm tỷ lệ tử vong do ung thư tuyến tiền liệt.`,
          },
        ],
        pitfalls: [
          String.raw`Nhân đôi $p$-giá trị thành $0.0554 > 0.05$ vì nhầm sang kiểm định hai phía, dẫn tới kết luận ngược hoàn toàn!`,
          String.raw`Quên lấy tỷ lệ gộp $\hat{p} = \frac{49}{695}$ dưới mẫu số của $z_0$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2022–2023',
      },
      {
        id: 'mth00044-dtck-2223hk2-q5',
        number: 5,
        section: 'Câu 5 (1.5 điểm) — Hồi quy tuyến tính đơn (Độ hòa tan hợp chất hóa học)',
        kind: 'written',
        points: 1.5,
        prompt: String.raw`Khối lượng của một hợp chất hóa học ($y$) hòa tan trong $100\ \text{gram}$ nước ở các nhiệt độ khác nhau ($x$) được ghi lại như bảng bên dưới.

(a) Tìm phương trình hồi quy tuyến tính đơn $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Dự đoán khối lượng hòa tan trong $100\ \text{gram}$ nước ở nhiệt độ $50^\circ\text{C}$.`,
        promptTable: {
          headers: ['x (°C)', '0', '15', '30', '45', '60', '75'],
          rows: [
            ['y (gram)', '8', '12', '25', '31', '44', '48'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng các tổng ($n=6$, $\sum x = 225,\; \sum y = 168,\; \sum x^2 = 12375,\; \sum xy = 8565$) và $S_{xx} = 3937.5,\; S_{xy} = 2265$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.5752$, $\hat{\beta}_0 \approx 6.4286$, viết $\hat{y} = 6.4286 + 0.5752 x$ và giải thích ý nghĩa $\hat{\beta}_1$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dự đoán tại $x = 50^\circ\text{C}$ được $\hat{y}(50) \approx 35.1905\ \text{gram}$ (dùng hệ số làm tròn $4$ chữ số: $35.1886\ \text{gram}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bộ $6$ điểm có $x$ cách đều $15^\circ\text{C}$ nên $\bar{x} = 37.5$, $\bar{y} = 28$.`,
          String.raw`Tính phân số rút gọn $\hat{\beta}_1 = \frac{2265}{3937.5} = \frac{302}{525} \approx 0.5752$, $\hat{\beta}_0 = \frac{45}{7} \approx 6.4286$ rồi thay $x = 50$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phương trình hồi quy tuyến tính đơn $y$ theo $x$`,
            formula: String.raw`\begin{aligned}
n &= 6, \quad \sum x_i = 225 \implies \bar{x} = 37.5, \qquad \sum y_i = 168 \implies \bar{y} = 28 \\
\sum x_i^2 &= 12375, \qquad \sum x_i y_i = 8565 \\
S_{xx} &= 12375 - 6(37.5)^2 = 3937.5, \qquad S_{xy} = 8565 - 6(37.5)(28) = 2265 \\
\hat{\beta}_1 &= \frac{2265}{3937.5} = \frac{302}{525} \approx 0.5752 \\
\hat{\beta}_0 &= 28 - \frac{302}{525}\times 37.5 = \frac{45}{7} \approx 6.4286 \\
\hat{y} &= 6.4286 + 0.5752 x
\end{aligned}`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 0.5752$:** Khi nhiệt độ nước tăng thêm $1^\circ\text{C}$ (trong khoảng $0$–$75^\circ\text{C}$), khối lượng hợp chất hòa tan trung bình trong $100\ \text{gram}$ nước tăng thêm khoảng $0.5752\ \text{gram}$ ($R^2 \approx 0.9796$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán khối lượng hòa tan tại $x = 50^\circ\text{C}$`,
            formula: String.raw`\hat{y}(50) = \frac{45}{7} + \frac{302}{525}\times 50 = \frac{739}{21} \approx 35.1905\ \text{gram}`,
            condition: String.raw`Nếu thay trực tiếp hệ số làm tròn $4$ chữ số ($6.4286 + 0.5752 \times 50$) thu được $35.1886\ \text{gram}$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm $n = 6$ thành $n = 18$ nếu nhớ từ phiên bản mở rộng của đề Hóa CLC / ĐTVT.`,
          String.raw`Quên tính $x_1 = 0$ trong tổng số mẫu $n = 6$ (tuy $x_1 = 0$ không góp vào $\sum x_i$ nhưng $y_1 = 8$ góp vào $\sum y_i$ và $n$!).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2022–2023',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 8 (TOC #14) — HK II · 2021–2022 (16/6/2022, CK2122.2 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 27, trang in 26)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2122-hk2',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 2 · 2021–2022 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Mã HP gốc MTH00040 (CK2122.2) · Thi ngày 16/6/2022',
    yearLabel: 'Đề thi thật · CK2 2021–2022',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ II năm học 2021–2022 (ngày 16/6/2022, Mã lưu trữ CK2122.2 / Mã HP gốc MTH00040)** — gồm **4 câu tự luận** ($4.0 + 2.0 + 2.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Lưu ý nguyên bản **Câu 1(b)** ghi *"Tìm khoảng tin cậy 98% cho tỷ lệ trứng loại một. Nếu ta muốn sai số ước lượng không quá 0,1 g thì cần khảo sát thêm bao nhiêu trứng?"* — chữ **"g"** nhiều khả năng là lỗi đánh máy từ câu (a) (ý chính là sai số tỷ lệ $\le 0.1$). Lời giải trình bày đầy đủ cả hai cách hiểu để đối chiếu an toàn.`,
      String.raw`Chú ý **Câu 2** yêu cầu trình bày **cả 2 phương pháp: miền bác bỏ và $p$-giá trị** (đối chiếu Phụ lục 2 để chặn khoảng $p$-giá trị của phân phối Student $t$). Nguồn số hóa: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 27).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2122hk2-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Bảng tần số 100 quả trứng: KTC, Cỡ mẫu & Kiểm định',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Biết trọng lượng $X$ ($\text{g}$/quả) của mỗi quả trứng có phân phối chuẩn. Đem cân $100$ quả trứng ta có kết quả như bảng bên dưới. Cho biết trứng có trọng lượng **lớn hơn** $170\ \text{g}$ là trứng loại một.

(a) Tìm khoảng tin cậy $97\%$ cho trọng lượng trứng trung bình.
(b) Tìm khoảng tin cậy $98\%$ cho tỷ lệ trứng loại một. Nếu ta muốn sai số ước lượng không quá $0.1\ \text{g}$ thì cần khảo sát thêm bao nhiêu trứng?
(c) Có ý kiến cho rằng trọng lượng trứng trung bình lớn hơn $170\ \text{g}$/quả. Hãy kiểm định ý kiến trên với mức ý nghĩa $1\%$.
(d) Có ý kiến cho rằng $50\%$ số trứng thuộc loại một. Hãy kiểm định ý kiến trên với mức ý nghĩa $1\%$.`,
        promptTable: {
          headers: ['xi (g)', '155', '160', '165', '170', '175', '180', '185'],
          rows: [
            ['ni', '5', '12', '14', '25', '24', '14', '6'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\bar{x} = 170.85\ \text{g}$, $s \approx 7.7543\ \text{g}$ ($n=100$) và KTC $97\%$ ($z_{0.985} = 2.17$) là $[169.1673;\; 172.5327]\ \text{g}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Xác định đúng $k = 24 + 14 + 6 = 44$ ($\hat{p} = 0.44$, loại cột $170\ \text{g}$), KTC $98\%$ là $[0.3245;\; 0.5555]$ (tra $2.33$: $[0.3243;\; 0.5557]$) và tính số trứng khảo sát thêm ($34$ quả theo sai số tỷ lệ $\le 0.1$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đặt $H_0: \mu \le 170$, $H_1: \mu > 170$; tính $z_0 \approx 1.0962 < z_{0.99} \approx 2.3263$ và kết luận không bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Đặt $H_0: p = 0.50$, $H_1: p \ne 0.50$; tính $z_0 = -1.2000$, $|z_0| < z_{0.995} \approx 2.5758$ và kết luận không bác bỏ $H_0$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Bẫy đọc kỹ chữ in đậm trong đề: trứng loại một có trọng lượng **lớn hơn** $170\ \text{g}$ (dấu $>$ nghiêm ngặt!), nên KHÔNG tính $25$ quả ở cột $x_i = 170\ \text{g}$; chỉ lấy $24 + 14 + 6 = 44$ quả ($\hat{p} = 0.44$).`,
          String.raw`Ở câu (b), chữ "$\text{g}$" trong "$0.1\ \text{g}$" là lỗi in dễ gặp của đề gốc khi đang hỏi về tỷ lệ trứng loại một: nếu hiểu theo sai số tỷ lệ $\varepsilon_p \le 0.1$ ở độ tin cậy $98\%$, ta cần $n \ge 134 \implies$ khảo sát **thêm $34$ trứng** (hợp lý về mặt thực tế). Nếu bám sát chữ "$\text{g}$" cho trung bình thì cỡ mẫu lên tới hơn $28\,000$ quả; ta nêu rõ cả hai để tuyệt đối chặt chẽ.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Đặc trưng mẫu và KTC $97\%$ cho trọng lượng trung bình`,
            formula: String.raw`\begin{aligned}
n &= 100, \quad \sum n_i x_i = 17085 \implies \bar{x} = 170.85\ \text{g} \\
\sum n_i x_i^2 &= 2924925 \implies s^2 = \frac{2924925 - 100(170.85)^2}{99} = \frac{5952.75}{99} \approx 60.1288 \implies s \approx 7.7543\ \text{g} \\
\varepsilon &= z_{0.985}\frac{s}{\sqrt{100}} = 2.17 \times 0.775428 \approx 1.6827 \\
\text{CI}_{97\%}(\mu) &: 170.85 \pm 1.6827 = [169.1673;\; 172.5327]\ \text{g}
\end{aligned}`,
            condition: String.raw`Mẫu lớn $n = 100 > 30$, tra Phụ lục 1 được $z_{0.985} = 2.17$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — KTC $98\%$ cho tỷ lệ trứng loại một và số trứng khảo sát thêm`,
            formula: String.raw`\begin{aligned}
k &= n(X > 170) = 24 + 14 + 6 = 44 \implies \hat{p} = \frac{44}{100} = 0.44 \\
\varepsilon_p &= z_{0.99}\sqrt{\frac{0.44 \times 0.56}{100}} = 2.326348 \times 0.049639 \approx 0.1155 \\
\text{CI}_{98\%}(p) &: 0.44 \pm 0.1155 = [0.3245;\; 0.5555] \quad (\text{table } z=2.33: [0.3243;\; 0.5557]) \\
\varepsilon_p \le 0.1 &: n \ge \left(\frac{2.326348}{0.1}\right)^2 (0.44)(0.56) \approx 133.3491 \implies n_{\min} = 134
\end{aligned}`,
            condition: String.raw`Với cách hiểu chính (chữ "$\text{g}$" là lỗi đánh máy, ý muốn sai số tỷ lệ $\le 0.1$ ở độ tin cậy $98\%$): cần tổng cộng ít nhất $134$ trứng (cả $z=2.3263$ lẫn $z=2.33$ đều cho $134$), tức phải **khảo sát thêm ít nhất $134 - 100 = 34$ quả trứng**. *(Lưu ý bổ sung: nếu hiểu nguyên văn theo đơn vị $0.1\ \text{g}$ cho trung bình thì tổng cỡ mẫu là $\lceil (2.17 \times 7.7543 / 0.1)^2 \rceil = 28315$ quả — cần khảo sát thêm $28215$ quả ở độ tin cậy $97\%$; hoặc tổng $32644$ quả — khảo sát thêm $32544$ quả ở độ tin cậy $98\%$ với $z=2.33$.)*`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) & (d) — Kiểm định trọng lượng trung bình và tỷ lệ trứng loại một ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
\text{(c)}\quad H_0 &: \mu \le 170 \quad\text{vs.}\quad H_1: \mu > 170 \\
z_0 &= \frac{170.85 - 170}{7.754275 / 10} = \frac{0.85}{0.775428} \approx 1.0962 < z_{0.99} \approx 2.3263 \\
\text{(d)}\quad H_0 &: p = 0.50 \quad\text{vs.}\quad H_1: p \ne 0.50 \\
z_0 &= \frac{0.44 - 0.50}{\sqrt{\dfrac{0.50 \times 0.50}{100}}} = \frac{-0.06}{0.05} = -1.2000, \qquad |z_0| = 1.2000 < z_{0.995} \approx 2.5758
\end{aligned}`,
            condition: String.raw`Cả câu (c) ($p\text{-value} \approx 0.1365 > 0.01$) và câu (d) ($p\text{-value} \approx 0.2301 > 0.01$) đều **không bác bỏ $H_0$**. Ở mức ý nghĩa $1\%$, chưa đủ bằng chứng nói trọng lượng trung bình lớn hơn $170\ \text{g}$, và cũng chưa đủ cơ sở bác bỏ ý kiến cho rằng $50\%$ số trứng thuộc loại một.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng nhầm $25$ quả nặng đúng $170\ \text{g}$ vào trứng loại một (đề in đậm chữ **lớn hơn** $170\ \text{g}$).`,
          String.raw`Quên trừ đi $100$ quả đã cân khi đề hỏi "cần khảo sát **thêm** bao nhiêu trứng" ($134 - 100 = 34$).`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2021–2022',
      },
      {
        id: 'mth00044-dtck-2122hk2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Student t hai mẫu gộp (Cả Miền bác bỏ & p-giá trị)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Hai chất xúc tác có thể được sử dụng trong một phản ứng hóa học. Mười hai phản ứng được cho sử dụng chất xúc tác 1, dẫn đến hiệu suất trung bình là $86$ (đv: $\%$) và độ lệch chuẩn mẫu là $3$. Mười lăm phản ứng được cho sử dụng chất xúc tác 2, và kết quả là hiệu suất trung bình là $89$ với độ lệch chuẩn mẫu là $2$. Giả sử hiệu suất các phản ứng xấp xỉ phân phối chuẩn với cùng độ lệch chuẩn. Có bằng chứng để khẳng định rằng chất xúc tác 2 tạo ra hiệu suất trung bình cao hơn chất xúc tác 1 hay không? Sử dụng $\alpha = 0.01$. *(Yêu cầu dùng cả 2 phương pháp: miền bác bỏ và $p$-giá trị.)*`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đặt $H_0: \mu_2 \le \mu_1$, $H_1: \mu_2 > \mu_1$; tính phương sai gộp $s_p^2 = 6.2000$ ($s_p \approx 2.4900$) và $t_0 \approx 3.1109$ ($df = 25$)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Phương pháp miền bác bỏ: tra Phụ lục 2 được $t_{0.99;\; 25} = 2.4851$, chỉ ra $t_0 \approx 3.1109 > 2.4851$ nên thuộc miền bác bỏ`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Phương pháp $p$-giá trị: chặn từ Phụ lục 2 ($0.0005 < p < 0.005$, chính xác $p \approx 0.0023 < 0.01$) và kết luận bác bỏ $H_0$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Hai mẫu nhỏ ($n_1 = 12,\; n_2 = 15$), chuẩn, cùng độ lệch chuẩn $\sigma_1 = \sigma_2 \implies$ **Student $t$-test gộp** với $df = 12 + 15 - 2 = 25$.`,
          String.raw`Với bảng Student $t$ giấy (Phụ lục 2), không thể đọc chính xác $p$-giá trị đến $4$ chữ số mà phải **kẹp $t_0$ giữa hai cột liên tiếp ở dòng $df = 25$**: $t_{0.995;\; 25} = 2.7874 < 3.1109 < t_{0.9995;\; 25} = 3.7251 \implies 0.0005 < p\text{-value} < 0.005 < 0.01$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính thống kê kiểm định $t_0$ và kết luận bằng cả 2 phương pháp`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_2 \le \mu_1 \quad\text{vs}\quad H_1: \mu_2 > \mu_1 \\
s_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{11(3)^2 + 14(2)^2}{12 + 15 - 2} = \frac{99 + 56}{25} = \frac{155}{25} = 6.2000 \\
s_p &= \sqrt{6.2} \approx 2.4900 \\
t_0 &= \frac{\bar{x}_2 - \bar{x}_1}{s_p\sqrt{\dfrac{1}{12} + \dfrac{1}{15}}} = \frac{89 - 86}{2.489980\sqrt{0.15}} = \frac{3}{0.964365} \approx 3.1109 \quad (df = 25) \\
W_\alpha &= (t_{0.99;\; 25};\; +\infty) = (2.4851;\; +\infty),\quad t_0 \approx 3.1109 \in W_\alpha \\
p\text{-value} &: t_{0.995;\; 25} = 2.7874 < t_0 < t_{0.9995;\; 25} = 3.7251 \implies 0.0005 < p\text{-value} < 0.005
\end{aligned}`,
            condition: String.raw`Giá trị tính máy chính xác: $p\text{-value} \approx 0.0023 < 0.01$. Cả hai phương pháp đều dẫn tới quyết định **bác bỏ $H_0$**: ở mức ý nghĩa $\alpha = 0.01$, có đủ bằng chứng khẳng định chất xúc tác 2 tạo ra hiệu suất trung bình cao hơn chất xúc tác 1.`,
          },
        ],
        pitfalls: [
          String.raw`Chỉ kết luận bằng miền bác bỏ mà quên trình bày phương pháp $p$-giá trị (mất trọn điểm phần yêu cầu bắt buộc!).`,
          String.raw`Kẹp sai $p$-giá trị: từ bảng phân vị trái $q = 0.995$ và $q = 0.9995$, xác suất đuôi phải là $1 - q$, tức $0.0005 < p < 0.005$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2021–2022',
      },
      {
        id: 'mth00044-dtck-2122hk2-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — So sánh 2 tỷ lệ & p-giá trị (Thấu kính nội nhãn)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Hai loại giải pháp khác nhau để đánh bóng thấu kính nội nhãn (được dùng trong mắt người sau phẫu thuật đục thủy tinh thể) đang được đánh giá để sử dụng. Trong $300$ thấu kính đã được đánh bóng bằng giải pháp 1 thì có $253$ thấu kính không có khuyết tật do đánh bóng. Trong $300$ thấu kính khác được đánh bóng bằng giải pháp 2 thì có $196$ thấu kính không có khuyết tật do đánh bóng. Có lý do nào để tin rằng hai giải pháp đánh bóng là khác nhau không? Sử dụng $\alpha = 0.05$. $p$-giá trị cho kiểm định này là bao nhiêu?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng $\hat{p}_1 = \frac{253}{300} \approx 0.8433$, $\hat{p}_2 = \frac{196}{300} \approx 0.6533$, tỷ lệ gộp $\hat{p} = \frac{449}{600} \approx 0.7483$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Đặt $H_0: p_1 = p_2$, $H_1: p_1 \ne p_2$ và tính đúng $z_0 \approx 5.3621$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Tính $p$-giá trị $= 2[1 - \Phi(5.3621)] \approx 0.0000$ ($< 0.0001 \ll 0.05$) và kết luận bác bỏ $H_0$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu hỏi "khác nhau không" là kiểm định hai phía $H_0: p_1 = p_2$ vs $H_1: p_1 \ne p_2$ ở $\alpha = 0.05$ ($z_{0.975} = 1.96$).`,
          String.raw`Vì $|z_0| \approx 5.3621 > 3.90$, tra Phụ lục 1 cho $\Phi(5.3621) \approx 1.0000$, nên $p\text{-value} \approx 0.0000$ (chính xác $8.22 \times 10^{-8}$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định hai tỷ lệ và tính $p$-giá trị ($\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{253}{300} \approx 0.8433, \qquad \hat{p}_2 = \frac{196}{300} \approx 0.6533 \\
\hat{p} &= \frac{253 + 196}{300 + 300} = \frac{449}{600} \approx 0.7483 \\
H_0 &: p_1 = p_2 \quad\text{vs}\quad H_1: p_1 \ne p_2 \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{300} + \dfrac{1}{300}\right)}} = \frac{0.190000}{0.035434} \approx 5.3621 \\
z_{0.975} &= 1.96, \qquad p\text{-value} = 2\big[1 - \Phi(5.3621)\big] \approx 0.0000 \quad (< 0.0001)
\end{aligned}`,
            condition: String.raw`Giá trị chính xác: $p\text{-value} \approx 8.22 \times 10^{-8} \ll 0.05$. Vì $|z_0| \approx 5.3621 > 1.96$ (và $p\text{-value} < 0.05$), ta **bác bỏ $H_0$**. Có đầy đủ bằng chứng thống kê cho thấy hai giải pháp đánh bóng thấu kính nội nhãn cho tỷ lệ không khuyết tật khác nhau rõ rệt.`,
          },
        ],
        pitfalls: [
          String.raw`Quên nhân $2$ trong công thức $p$-giá trị hai phía $2[1 - \Phi(|z_0|)]$.`,
          String.raw`Tính nhầm mẫu số $SE$ bằng cách bỏ sót hệ số $\left(\frac{1}{300} + \frac{1}{300}\right) = \frac{2}{300}$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2021–2022',
      },
      {
        id: 'mth00044-dtck-2122hk2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Hồi quy tuyến tính đơn (Trọng lượng thuốc lá & Nicotin)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Dữ liệu bên dưới mô tả về trọng lượng của các điếu thuốc lá $x$ ($\text{g}$) được sản xuất từ các nhà máy khác nhau và hàm lượng nicotin $y$ ($\text{mg}$) trong mỗi điếu thuốc.

(a) Tìm phương trình hồi quy tuyến tính đơn $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Dự đoán hàm lượng nicotin của một điếu thuốc có trọng lượng $11\ \text{g}$.`,
        promptTable: {
          headers: ['x (g)', '15.8', '14.9', '9.0', '4.5', '15.0', '17.0', '8.6', '12.0', '4.1', '16.0'],
          rows: [
            ['y (mg)', '0.957', '0.886', '0.852', '0.911', '0.889', '0.919', '0.969', '1.118', '0.946', '1.094'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $n=10$, $\sum x = 116.9,\; \sum y = 9.541,\; \sum x^2 = 1577.67,\; \sum xy = 112.1795$ và $S_{xx} = 211.109,\; S_{xy} = 0.64521$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.0031$ (chính xác $0.003056$), $\hat{\beta}_0 \approx 0.9184$, viết $\hat{y} = 0.9184 + 0.0031 x$ và giải thích ý nghĩa $\hat{\beta}_1$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dự đoán tại $x = 11\ \text{g}$ được $\hat{y}(11) \approx 0.9520\ \text{mg}$ (dùng hệ số làm tròn $4$ chữ số: $0.9525\ \text{mg}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bộ số liệu có $y$ tới $3$ chữ số thập phân và hệ số góc rất nhỏ ($\hat{\beta}_1 \approx 0.003056$), do đó tuyệt đối không làm tròn trung gian quá sớm!`,
          String.raw`Kiểm tra thêm $R^2 \approx 0.0285$ ($r \approx 0.1689$): mối liên hệ tuyến tính giữa trọng lượng điếu thuốc và hàm lượng nicotin thực chất rất yếu (chỉ dùng để tham khảo khi bình luận).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phương trình hồi quy tuyến tính đơn $y$ theo $x$`,
            formula: String.raw`\begin{aligned}
n &= 10, \quad \sum x_i = 116.9 \implies \bar{x} = 11.69, \qquad \sum y_i = 9.541 \implies \bar{y} = 0.9541 \\
\sum x_i^2 &= 1577.67, \qquad \sum x_i y_i = 112.1795 \\
S_{xx} &= 1577.67 - 10(11.69)^2 = 1577.67 - 1366.561 = 211.109 \\
S_{xy} &= 112.1795 - 10(11.69)(0.9541) = 112.1795 - 111.53429 = 0.64521 \\
\hat{\beta}_1 &= \frac{0.64521}{211.109} \approx 0.003056 \approx 0.0031 \\
\hat{\beta}_0 &= 0.9541 - 0.003056 \times 11.69 \approx 0.9184 \\
\hat{y} &= 0.9184 + 0.0031 x
\end{aligned}`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 0.0031$:** Khi trọng lượng điếu thuốc tăng thêm $1\ \text{g}$ (trong miền $4.1$–$17.0\ \text{g}$), hàm lượng nicotin trung bình tăng thêm khoảng $0.0031\ \text{mg}$ (mức tăng rất nhỏ; ghi chú $R^2 \approx 0.0285$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán hàm lượng nicotin tại $x = 11\ \text{g}$`,
            formula: String.raw`\hat{y}(11) = 0.918372 + 0.003056 \times 11 \approx 0.9520\ \text{mg}`,
            condition: String.raw`Nếu thay trực tiếp hệ số làm tròn $4$ chữ số ($0.9184 + 0.0031 \times 11$) thu được $0.9525\ \text{mg}$.`,
          },
        ],
        pitfalls: [
          String.raw`Làm tròn $\hat{\beta}_1 \approx 0.003$ khi tính $\hat{\beta}_0$ và $\hat{y}(11)$ gây sai lệch ở chữ số thập phân thứ $3$–$4$.`,
          String.raw`Nhập nhầm $0.957$ thành $957$ hoặc sót số $0$ ở $0.886, 0.852...$ khi bấm máy tính.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2021–2022',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 9 (TOC #15) — HK II · 2020–2021 (Ca 1, 28/10/2021, MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 28–29, trang in 27–28)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2021-hk2-ca1',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 2 (Ca 1) · 2020–2021 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Mã HP gốc MTH00040 · Thi ngày 28/10/2021 (Ca 1)',
    yearLabel: 'Đề thi thật · CK2 2020–2021 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ II năm học 2020–2021 (Ca 1, ngày 28/10/2021, Mã HP gốc MTH00040)** — gồm **4 câu tự luận** ($4.0 + 2.0 + 2.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Chú ý **Câu 2** yêu cầu trình bày **cả 2 phương pháp: miền bác bỏ và $p$-giá trị**, và **Câu 3** là kiểm định $t$ hai mẫu gộp có hiệu giả thuyết khác $0$ ($D_0 = 0.5$).`,
      String.raw`Các phép tính làm tròn đến **4 chữ số thập phân**; nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 28–29).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2021c1-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Bảng tần số trái cây T: KTC, Cỡ mẫu & Kiểm định',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Đem cân một số trái cây T vừa thu hoạch, ta được kết quả như bảng bên dưới. Giả sử rằng trọng lượng của trái cây T có phân phối chuẩn.

(a) Tìm khoảng ước lượng cho trọng lượng trung bình của trái cây với độ tin cậy $95\%$.
(b) Nếu muốn sai số ước lượng không quá $2\ \text{gam}$ ở độ tin cậy $96\%$ thì phải quan sát ít nhất bao nhiêu trái?
(c) Những trái cây có trọng lượng $\ge 230\ \text{gam}$ được xếp vào trái loại I. Hãy ước lượng tỷ lệ trái cây loại I với độ tin cậy $97\%$.
(d) Người ta dự đoán rằng những trái cây T trên có trọng lượng trung bình $230\ \text{gam}$. Hãy cho biết dự đoán trên có chính xác không ở mức ý nghĩa $2\%$.`,
        promptTable: {
          headers: ['Trọng lượng (gam)', '205', '215', '225', '235', '245'],
          rows: [
            ['Số trái', '12', '17', '20', '18', '15'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $n = 82$, $\bar{x} \approx 225.8537\ \text{gam}$, $s \approx 13.2592\ \text{gam}$ và KTC $95\%$ là $[222.9838;\; 228.7235]\ \text{gam}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tra $z_{0.98} \approx 2.0537$ (tra bảng $2.05$), thiết lập $n \ge \left(\frac{z_{0.98}\,s}{2}\right)^2 \approx 185.3818$ và kết luận $n_{\min} = 186$ trái (dùng $z=2.05$: $185$ trái)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đếm $k = 18 + 15 = 33$ ($\hat{p} = \frac{33}{82} \approx 0.4024$), tra $z_{0.985} = 2.17$ và tìm đúng KTC $97\%$ là $[0.2849;\; 0.5200]$`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Đặt $H_0: \mu = 230$, $H_1: \mu \ne 230$; tính $z_0 \approx -2.8318$, $|z_0| > z_{0.99} \approx 2.3263$ và bác bỏ $H_0$ (dự đoán không chính xác)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Cỡ mẫu $n = 12 + 17 + 20 + 18 + 15 = 82 > 30$ (không phải $100$ — luôn cộng tần số trước!), dùng phân phối Chuẩn tắc $Z$.`,
          String.raw`Kiểm tra kỹ độ tin cậy/mức ý nghĩa đổi liên tục giữa 4 ý: (a) $95\% \to z_{0.975} = 1.96$; (b) $96\% \to z_{0.98} \approx 2.0537$; (c) $97\% \to z_{0.985} = 2.17$; (d) hai phía $\alpha = 2\% \to z_{0.99} \approx 2.3263$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Đặc trưng mẫu và KTC $95\%$ cho $\mu$`,
            formula: String.raw`\begin{aligned}
n &= 12 + 17 + 20 + 18 + 15 = 82 \\
\sum n_i x_i &= 18520 \implies \bar{x} = \frac{18520}{82} \approx 225.8537\ \text{gam} \\
\sum n_i x_i^2 &= 4197050 \implies s^2 = \frac{4197050 - 82\bar{x}^2}{81} \approx 175.8055 \implies s \approx 13.2592\ \text{gam} \\
\varepsilon &= 1.96 \times \frac{13.259166}{\sqrt{82}} \approx 2.8699 \\
\text{CI}_{95\%}(\mu) &: 225.8537 \pm 2.8699 \approx [222.9838;\; 228.7235]\ \text{g}
\end{aligned}`,
            condition: String.raw`Mẫu lớn $n = 82 > 30$, dùng $z_{0.975} = 1.96$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu cho $\varepsilon \le 2\ \text{gam}$ ở độ tin cậy $96\%$`,
            formula: String.raw`\begin{aligned}
1 - \alpha = 0.96 &\implies z_{0.98} \approx 2.0537 \quad (\text{Table 1: } 2.05) \\
n \ge \left(\frac{z_{0.98}\,s}{2}\right)^2 &= \left(\frac{2.053749 \times 13.259166}{2}\right)^2 \approx 185.3818 \implies n_{\min} = 186
\end{aligned}`,
            condition: String.raw`Phải quan sát ít nhất **$186$ trái** (lưu ý: nếu lấy $z_{0.98} = 2.05$ từ Phụ lục 1 thì $n \ge 184.7056 \implies 185$ trái).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) & (d) — KTC $97\%$ tỷ lệ loại I và kiểm định $\mu = 230\ \text{gam}$ ($\alpha = 2\%$)`,
            formula: String.raw`\begin{aligned}
\text{(c)}\quad k &= n(X \ge 230) = 18 + 15 = 33 \implies \hat{p} = \frac{33}{82} \approx 0.4024 \\
\varepsilon_p &= z_{0.985}\sqrt{\frac{\hat{p}(1 - \hat{p})}{82}} \approx 2.17 \times 0.054154 \approx 0.1175 \\
\text{CI}_{97\%}(p) &: 0.4024 \pm 0.1175 \approx [0.2849;\; 0.5200] \\
\text{(d)}\quad H_0 &: \mu = 230 \quad\text{vs.}\quad H_1: \mu \ne 230 \quad (\alpha = 0.02) \\
z_0 &= \frac{225.853659 - 230}{13.259166 / \sqrt{82}} \approx \frac{-4.146341}{1.464230} \approx -2.8318 \\
z_{0.99} &\approx 2.3263 \quad (\text{Table 1: } 2.33)
\end{aligned}`,
            condition: String.raw`Ở câu (d), vì $|z_0| \approx 2.8318 > 2.3263$ ($p\text{-value} \approx 0.0046 < 0.02$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $2\%$, dự đoán trọng lượng trung bình $230\ \text{gam}$ là **không chính xác**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi giá trị $z$ sang $z_{0.98}$ ở câu (b) mà dùng lại $z_{0.975} = 1.96$ từ câu (a).`,
          String.raw`Ở câu (d), kiểm định hai phía mức $\alpha = 2\%$ phải tra $z_{1 - \alpha/2} = z_{0.99} \approx 2.33$, không phải $z_{0.98}$.`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2021c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — So sánh 2 tỷ lệ (Cả Miền bác bỏ & p-giá trị)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Vào mùa đông của đại dịch cúm, bố mẹ của $2000$ bé đã được các nhà nghiên cứu khảo sát tại một công ty dược phẩm nổi tiếng để xác định liệu thuốc mới của công ty có hiệu quả sau hai ngày hay không. Trong số $120$ bé bị cúm và được cho dùng thuốc, $29$ bé khỏi bệnh trong hai ngày. Trong $280$ bé bị cúm nhưng không được cho dùng thuốc mới, có $56$ bé phục hồi trong hai ngày. Hỏi có dấu hiệu có ý nghĩa nào ủng hộ lời tuyên bố của công ty về hiệu quả của thuốc hay không với mức ý nghĩa $5\%$? *(Yêu cầu dùng cả 2 phương pháp: miền bác bỏ và $p$-giá trị.)*`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đặt $H_0: p_1 \le p_2$, $H_1: p_1 > p_2$; tính đúng $\hat{p}_1 = \frac{29}{120} \approx 0.2417$, $\hat{p}_2 = \frac{56}{280} = 0.2000$, $\hat{p} = \frac{85}{400} = 0.2125$ và $z_0 \approx 0.9335$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Phương pháp miền bác bỏ: tra $z_{0.95} \approx 1.6449$ (tra bảng $1.645$), chỉ ra $z_0 \approx 0.9335 < 1.6449$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Phương pháp $p$-giá trị: $p = 1 - \Phi(0.9335) \approx 0.1753$ (tra bảng $1 - \Phi(0.93) = 0.1762 > 0.05$) và kết luận không bác bỏ $H_0$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Con số "$2000$ bé" chỉ là tổng khảo sát ban đầu (nhiễu bối cảnh!); hai mẫu so sánh thực tế là $n_1 = 120$ bé bị cúm có dùng thuốc ($k_1 = 29$) và $n_2 = 280$ bé bị cúm không dùng thuốc ($k_2 = 56$).`,
          String.raw`Thuốc có hiệu quả nghĩa là tỷ lệ khỏi bệnh nhóm dùng thuốc cao hơn nhóm đối chứng $\implies H_1: p_1 > p_2$ (kiểm định một phía bên phải).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định hai tỷ lệ bằng cả 2 phương pháp ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{29}{120} \approx 0.2417, \qquad \hat{p}_2 = \frac{56}{280} = 0.2000 \\
\hat{p} &= \frac{29 + 56}{120 + 280} = \frac{85}{400} = 0.2125 \\
H_0 &: p_1 \le p_2 \quad\text{vs}\quad H_1: p_1 > p_2 \\
z_0 &= \frac{\frac{29}{120} - 0.20}{\sqrt{0.2125 \times 0.7875\left(\dfrac{1}{120} + \dfrac{1}{280}\right)}} = \frac{0.041667}{0.044634} \approx 0.9335 \\
W_{0.05} &= (z_{0.95};\; +\infty) = (1.6449;\; +\infty),\quad z_0 \approx 0.9335 \notin W_{0.05} \\
p\text{-value} &= 1 - \Phi(0.9335) \approx 1 - \Phi(0.93) = 1 - 0.8238 = 0.1762 \quad (\text{exact: } 0.1753)
\end{aligned}`,
            condition: String.raw`Cả hai phương pháp đều cho thấy $z_0 < 1.6449$ và $p\text{-value} \approx 0.1753 > 0.05 \implies$ **không bác bỏ $H_0$**. Ở mức ý nghĩa $5\%$, chưa có dấu hiệu có ý nghĩa thống kê ủng hộ tuyên bố của công ty về hiệu quả của thuốc mới sau hai ngày.`,
          },
        ],
        pitfalls: [
          String.raw`Đem con số $2000$ bé vào làm cỡ mẫu thay vì $n_1 = 120$ và $n_2 = 280$.`,
          String.raw`Thiếu một trong hai phương pháp (miền bác bỏ / $p$-giá trị) dù đề yêu cầu rõ dùng cả 2.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2021c1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Student t hai mẫu gộp với hiệu giả thuyết D₀ = 0.5',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nghiên cứu được thực hiện để xem việc tăng nồng độ cơ chất có tác động đáng kể đến tốc độ của một phản ứng hóa học hay không. Với một nồng độ cơ chất $1.5\ \text{mol/l}$, phản ứng được chạy $15$ lần, với tốc độ trung bình $7.5$ micromoles mỗi $30$ phút và độ lệch chuẩn $1.5$. Với nồng độ cơ chất $2.0\ \text{mol/l}$, $12$ lần chạy được thực hiện, thu được tốc độ trung bình $8.8$ micromoles mỗi $30$ phút và độ lệch chuẩn mẫu $1.2$. Có lý do để tin rằng việc tăng nồng độ cơ chất làm tăng tốc độ trung bình của phản ứng $0.5$ micromole mỗi $30$ phút hay không? Sử dụng mức ý nghĩa $0.01$ và giả sử rằng các tổng thể là xấp xỉ chuẩn với các phương sai bằng nhau.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đặt đúng cặp giả thuyết $H_0: \mu_2 - \mu_1 \le 0.5$, $H_1: \mu_2 - \mu_1 > 0.5$ (mức $\alpha = 0.01$, $df = 25$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng phương sai gộp $s_p^2 = 1.8936$ ($s_p \approx 1.3761$) và thống kê kiểm định $t_0 = \frac{(8.8 - 7.5) - 0.5}{s_p\sqrt{1/15 + 1/12}} \approx 1.5011$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Tra Phụ lục 2 được $t_{0.99;\; 25} = 2.4851$, so sánh $t_0 < 2.4851$ và kết luận không bác bỏ $H_0$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Gọi mẫu 1 là nồng độ $1.5\ \text{mol/l}$ ($n_1 = 15, \bar{x}_1 = 7.5, s_1 = 1.5$) và mẫu 2 là nồng độ $2.0\ \text{mol/l}$ ($n_2 = 12, \bar{x}_2 = 8.8, s_2 = 1.2$).`,
          String.raw`Đây là bài toán kinh điển (Walpole) với hiệu giả thuyết $D_0 = 0.5$ (bản gốc tiếng Anh: *"increases the mean reaction rate by more than $0.5$"* $\implies H_1: \mu_2 - \mu_1 > 0.5$). Đáng chú ý, dù đặt một phía hay hai phía ($\mu_2 - \mu_1 \ne 0.5$) thì $t_0 \approx 1.5011$ đều nhỏ hơn ngưỡng bác bỏ ($2.4851$ và $2.7874$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định Student $t$ hai mẫu gộp với $D_0 = 0.5$ ($df = 25$, $\alpha = 0.01$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_2 - \mu_1 \le 0.5 \quad\text{vs}\quad H_1: \mu_2 - \mu_1 > 0.5 \\
s_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{14(1.5)^2 + 11(1.2)^2}{15 + 12 - 2} = \frac{31.50 + 15.84}{25} = \frac{47.34}{25} = 1.8936 \\
s_p &= \sqrt{1.8936} \approx 1.3761 \\
t_0 &= \frac{(\bar{x}_2 - \bar{x}_1) - 0.5}{s_p\sqrt{\dfrac{1}{15} + \dfrac{1}{12}}} = \frac{(8.8 - 7.5) - 0.5}{1.376081\sqrt{0.15}} = \frac{0.8}{0.532954} \approx 1.5011 \\
t_{0.99;\; 25} &= 2.4851
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 1.5011 < 2.4851$ ($p\text{-value} \approx 0.0729 > 0.01$; ngay cả kiểm định hai phía $t_{0.995;\; 25} = 2.7874$ cũng cho kết luận tương tự), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $0.01$, chưa đủ lý do thống kê để khẳng định việc tăng nồng độ cơ chất làm tăng tốc độ trung bình của phản ứng vượt mức $0.5$ micromole mỗi $30$ phút.`,
          },
        ],
        pitfalls: [
          String.raw`Quên trừ đi $D_0 = 0.5$ trên tử số của $t_0$ (lấy $8.8 - 7.5 = 1.3$ rồi chia cho $0.5330$ sẽ ra $2.44$, gần chạm ngưỡng!).`,
          String.raw`Đổi nhầm thứ tự $\bar{x}_1 - \bar{x}_2 = -1.3$ mà vẫn trừ $0.5$ thành $-1.8$ (sai dấu $D_0$).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 1)',
      },
      {
        id: 'mth00044-dtck-2021c1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Hồi quy tuyến tính đơn (Lượng đường biến đổi theo nhiệt độ)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nghiên cứu về khối lượng đường bị biến đổi trong một quá trình nào đó ở các nhiệt độ khác nhau. Dữ liệu được mã hóa và ghi lại như bảng bên dưới.

(a) Tìm phương trình hồi quy tuyến tính đơn $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Ước lượng khối lượng trung bình của đường bị biến đổi được tạo ra khi nhiệt độ được mã hóa là $1.75$.`,
        promptTable: {
          headers: ['Nhiệt độ (x)', '1.0', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '2.0'],
          rows: [
            ['Đường bị biến đổi (y)', '8.1', '7.8', '8.5', '9.8', '9.5', '8.9', '8.6', '10.2', '9.3', '9.2', '10.5'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $n=11$, $\sum x = 16.5,\; \sum y = 100.4,\; \sum x^2 = 25.85,\; \sum xy = 152.59$ và $S_{xx} = 1.1,\; S_{xy} = 1.99$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 = \frac{199}{110} \approx 1.8091$, $\hat{\beta}_0 \approx 6.4136$, viết $\hat{y} = 6.4136 + 1.8091 x$ và giải thích ý nghĩa $\hat{\beta}_1$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thay $x = 1.75$ và ước lượng đúng $\hat{y}(1.75) \approx 9.5795$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bộ $11$ điểm có $x$ cách đều $0.1$ từ $1.0$ đến $2.0$ nên $\bar{x} = 1.5$ và $S_{xx} = 1.1$ cực kỳ gọn!`,
          String.raw`Tính $\hat{\beta}_1 = \frac{1.99}{1.1} = \frac{199}{110} \approx 1.8091$, $\hat{\beta}_0 = \frac{100.4}{11} - \frac{199}{110}\times 1.5 = \frac{1411}{220} \approx 6.4136$ rồi nội suy tại $x = 1.75$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phương trình hồi quy tuyến tính đơn $y$ theo $x$`,
            formula: String.raw`\begin{aligned}
n &= 11, \quad \sum x_i = 16.5 \implies \bar{x} = 1.5, \qquad \sum y_i = 100.4 \implies \bar{y} = \frac{100.4}{11} \approx 9.1273 \\
\sum x_i^2 &= 25.85, \qquad \sum x_i y_i = 152.59 \\
S_{xx} &= 25.85 - 11(1.5)^2 = 1.10, \qquad S_{xy} = 152.59 - 11(1.5)\left(\frac{100.4}{11}\right) = 152.59 - 150.60 = 1.99 \\
\hat{\beta}_1 &= \frac{1.99}{1.10} = \frac{199}{110} \approx 1.8091 \\
\hat{\beta}_0 &= \frac{100.4}{11} - \frac{199}{110}\times 1.5 = \frac{1411}{220} \approx 6.4136 \\
\hat{y} &= 6.4136 + 1.8091 x
\end{aligned}`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 1.8091$:** Khi nhiệt độ mã hóa tăng thêm $1$ đơn vị (trong phạm vi $1.0$–$2.0$), khối lượng trung bình của đường bị biến đổi tăng thêm khoảng $1.8091$ đơn vị khối lượng (ghi chú thêm: $R^2 \approx 0.4999$, $r \approx 0.7070$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Ước lượng tại $x = 1.75$`,
            formula: String.raw`\hat{y}(1.75) = \frac{1411}{220} + \frac{199}{110}\times 1.75 = \frac{4215}{440} \approx 9.5795`,
            condition: String.raw`Cả tính theo phân số chính xác ($9.579545$) và dùng hệ số đã làm tròn $4$ chữ số ($6.4136 + 1.8091 \times 1.75 = 9.579525$) đều làm tròn thành **$9.5795$**.`,
          },
        ],
        pitfalls: [
          String.raw`Đếm nhầm $n = 10$ thay vì $n = 11$ (từ $1.0$ đến $2.0$ bước $0.1$ có $11$ mốc!).`,
          String.raw`Làm tròn $\bar{y} \approx 9.13$ trước khi nhân $n\bar{x}\bar{y}$ gây sai lệch $S_{xy}$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 1)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 10 (TOC #16) — HK II · 2020–2021 (Ca 2, 28/10/2021, CK2021 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 30, trang in 29)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2021-hk2-ca2',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 2 (Ca 2) · 2020–2021 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Mã HP gốc MTH00040 (CK2021) · Thi ngày 28/10/2021 (Ca 2)',
    yearLabel: 'Đề thi thật · CK2 2020–2021 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ II năm học 2020–2021 (Ca 2, ngày 28/10/2021, Mã lưu trữ CK2021 / Mã HP gốc MTH00040)** — gồm **4 câu tự luận** ($4.0 + 2.0 + 2.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Ghi chú đối chiếu tuyển tập: Câu 1 (Vitamin C) và Câu 2 (nhà máy hạt nhân) là độc nhất của Ca 2 này; Câu 3 (9 chuột bạch cầu) và Câu 4 (độ hòa tan 6 cặp) từng được trường tái sử dụng lại trong đề **CK2 2022–2023** (` + '`mock-MTH00044-dethi-cuoiky-2223-hk2`' + String.raw`, Câu 3 & Câu 5) với thang điểm $1.5$đ thay vì $2.0$đ. Đề giữ nguyên văn 100% để luyện thi đúng cấu trúc thực tế.`,
      String.raw`Các phép tính làm tròn đến **4 chữ số thập phân**; nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 30).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2021c2-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Bảng tần số Vitamin C: KTC & Kiểm định 1 mẫu',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Kết quả quan sát về hàm lượng Vitamin C của một loại trái cây cho bởi bảng bên dưới.

(a) Ước lượng hàm lượng Vitamin C trung bình trong một trái với độ tin cậy $90\%$.
(b) Những trái có hàm lượng Vitamin C trên $11\ \text{mg}$ trở lên là trái loại I. Ước lượng tỷ lệ trái loại I với độ tin cậy $92\%$.
(c) Có ý kiến rằng hàm lượng Vitamin C trung bình là $10\ \text{mg}$. Với mức ý nghĩa $6\%$, hãy kiểm tra ý kiến trên.
(d) Lời khẳng định: “Tỷ lệ trái cây loại I là $60\%$” có được chấp nhận hay không với mức ý nghĩa $4\%$.`,
        promptTable: {
          headers: ['Hàm lượng Vitamin C (mg)', '6', '8', '10', '12', '14', '16'],
          rows: [
            ['Số trái', '5', '10', '20', '35', '25', '5'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $n=100$, $\bar{x} = 11.6\ \text{mg}$, $s \approx 2.4288\ \text{mg}$ và KTC $90\%$ ($z_{0.95} \approx 1.6449$) là $[11.2005;\; 11.9995]\ \text{mg}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Đếm $k = 35 + 25 + 5 = 65$ ($\hat{p} = 0.65$), tra $z_{0.96} \approx 1.7507$ (tra bảng $1.75$) và tìm KTC $92\%$ là $[0.5665;\; 0.7335]$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đặt $H_0: \mu = 10$, $H_1: \mu \ne 10$; tính $z_0 \approx 6.5877 > z_{0.97} \approx 1.8808$ và bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Đặt $H_0: p = 0.60$, $H_1: p \ne 0.60$; tính $z_0 \approx 1.0206 < z_{0.98} \approx 2.0537$ và kết luận chưa bác bỏ (chấp nhận $H_0$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Cỡ mẫu $n = 5 + 10 + 20 + 35 + 25 + 5 = 100 > 30 \implies$ dùng phân phối Chuẩn tắc $Z$ cho cả 4 ý.`,
          String.raw`Hàm lượng trên $11\ \text{mg}$ trở lên gồm $3$ giá trị $12, 14, 16\ \text{mg}$, nên $k = 35 + 25 + 5 = 65 \implies \hat{p} = 0.65$.`,
          String.raw`Chú ý cả 4 mức tin cậy/ý nghĩa đều không quen thuộc như $95\%$: (a) $90\% \to z_{0.95} \approx 1.645$; (b) $92\% \to z_{0.96} \approx 1.75$; (c) hai phía $\alpha = 6\% \to z_{0.97} \approx 1.88$; (d) hai phía $\alpha = 4\% \to z_{0.98} \approx 2.05$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) & (b) — Đặc trưng mẫu, KTC $90\%$ cho $\mu$ và KTC $92\%$ cho $p$`,
            formula: String.raw`\begin{aligned}
n &= 100, \quad \sum n_i x_i = 1160 \implies \bar{x} = 11.6\ \text{mg} \\
\sum n_i x_i^2 &= 14040 \implies s^2 = \frac{14040 - 100(11.6)^2}{99} = \frac{584}{99} \approx 5.8990 \implies s \approx 2.4288\ \text{mg} \\
\text{(a)}\; (90\%): &\; \varepsilon_\mu = z_{0.95}\frac{s}{\sqrt{100}} \approx 1.644854 \times 0.242878 \approx 0.3995 \\
\text{CI}_{90\%}(\mu) &: 11.6 \pm 0.3995 = [11.2005;\; 11.9995]\ \text{mg} \\
\text{(b)}\; (92\%): &\; k = 35 + 25 + 5 = 65 \implies \hat{p} = 0.65 \\
\varepsilon_p &= z_{0.96}\sqrt{\frac{0.65 \times 0.35}{100}} \approx 1.750686 \times 0.047697 \approx 0.0835 \\
\text{CI}_{92\%}(p) &: 0.65 \pm 0.0835 = [0.5665;\; 0.7335]
\end{aligned}`,
            condition: String.raw`Rất đẹp: dùng $z_{0.95} = 1.645$ và $z_{0.96} = 1.75$ theo Phụ lục 1 vẫn cho y hệt $[11.2005;\; 11.9995]$ và $[0.5665;\; 0.7335]$ (nếu lấy $z_{0.95} = 1.64$ thì câu (a) ra $[11.2017;\; 11.9983]$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (c) & (d) — Kiểm định hai phía cho $\mu = 10$ ($\alpha = 6\%$) và $p = 0.60$ ($\alpha = 4\%$)`,
            formula: String.raw`\begin{aligned}
\text{(c)}\quad H_0 &: \mu = 10 \quad\text{vs.}\quad H_1: \mu \ne 10 \quad (\alpha = 0.06) \\
z_0 &= \frac{11.6 - 10}{2.428784 / 10} = \frac{1.6}{0.242878} \approx 6.5877 > z_{0.97} \approx 1.8808 \quad (\text{Table 1: } 1.88) \\
\text{(d)}\quad H_0 &: p = 0.60 \quad\text{vs.}\quad H_1: p \ne 0.60 \quad (\alpha = 0.04) \\
z_0 &= \frac{0.65 - 0.60}{\sqrt{\dfrac{0.60 \times 0.40}{100}}} \approx \frac{0.05}{0.048990} \approx 1.0206 < z_{0.98} \approx 2.0537 \quad (\text{Table 1: } 2.05)
\end{aligned}`,
            condition: String.raw`Ở câu (c), $|z_0| \approx 6.5877 > 1.8808 \implies$ **bác bỏ $H_0$** (ý kiến hàm lượng Vitamin C trung bình là $10\ \text{mg}$ không đúng ở mức $6\%$). Ở câu (d), $|z_0| \approx 1.0206 < 2.0537$ ($p\text{-value} \approx 0.3074 > 0.04$) $\implies$ **không bác bỏ $H_0$** (lời khẳng định tỷ lệ trái loại I là $60\%$ có thể chấp nhận ở mức ý nghĩa $4\%$).`,
          },
        ],
        pitfalls: [
          String.raw`Tra nhầm $z_{1 - \alpha}$ thay vì $z_{1 - \alpha/2}$ cho KTC và kiểm định hai phía (ví dụ $92\%$ phải tra $z_{0.96}$, không phải $z_{0.92}$!).`,
          String.raw`Thay $\hat{p} = 0.65$ thay vì $p_0 = 0.60$ vào mẫu số ở câu (d).`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 2)',
      },
      {
        id: 'mth00044-dtck-2021c2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — So sánh 2 tỷ lệ (Cả Miền bác bỏ & p-giá trị)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong một nghiên cứu để ước tính tỷ lệ cư dân trong một thành phố nào đó và các vùng ngoại ô của nó ủng hộ việc xây dựng nhà máy năng lượng hạt nhân, người ta thấy rằng $63$ trong $100$ cư dân thành thị ủng hộ việc xây dựng trong khi chỉ $59$ trong $125$ cư dân ngoại ô là ủng hộ. Có sự khác biệt giữa tỷ lệ cư dân thành thị và ngoại ô ủng hộ việc xây dựng nhà máy hạt nhân hay không với mức ý nghĩa $5\%$? *(Yêu cầu dùng cả 2 phương pháp: miền bác bỏ và $p$-giá trị.)*`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đặt $H_0: p_1 = p_2$, $H_1: p_1 \ne p_2$; tính $\hat{p}_1 = 0.63$, $\hat{p}_2 = 0.4720$, $\hat{p} = \frac{122}{225} \approx 0.5422$ và $z_0 \approx 2.3638$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Phương pháp miền bác bỏ: tra $z_{0.975} = 1.96$, chỉ ra $|z_0| \approx 2.3638 > 1.96$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Phương pháp $p$-giá trị: $p = 2[1 - \Phi(2.3638)] \approx 0.0181$ (tra bảng $2(1 - 0.9909) = 0.0182 < 0.05$) và kết luận bác bỏ $H_0$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu hỏi "có sự khác biệt hay không" là kiểm định **hai phía** $H_0: p_1 = p_2$ vs $H_1: p_1 \ne p_2$ ở mức $\alpha = 5\%$ ($z_{0.975} = 1.96$).`,
          String.raw`Nhớ nhân $2$ khi tính $p$-giá trị hai phía: $p\text{-value} = 2[1 - \Phi(|z_0|)]$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định hai tỷ lệ bằng cả 2 phương pháp ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{63}{100} = 0.6300, \qquad \hat{p}_2 = \frac{59}{125} = 0.4720 \\
\hat{p} &= \frac{63 + 59}{100 + 125} = \frac{122}{225} \approx 0.5422 \\
H_0 &: p_1 = p_2 \quad\text{vs}\quad H_1: p_1 \ne p_2 \\
z_0 &= \frac{0.6300 - 0.4720}{\sqrt{\frac{122}{225}\cdot\frac{103}{225}\left(\dfrac{1}{100} + \dfrac{1}{125}\right)}} = \frac{0.1580}{0.066842} \approx 2.3638 \\
W_{0.05} &: |z_0| \approx 2.3638 > z_{0.975} = 1.96 \\
p\text{-value} &= 2\big[1 - \Phi(2.3638)\big] \approx 2(1 - 0.9909) = 0.0182 \quad (\text{exact: } 0.0181)
\end{aligned}`,
            condition: String.raw`Cả hai phương pháp đều cho quyết định **bác bỏ $H_0$** ($|z_0| > 1.96$ và $p\text{-value} \approx 0.0181 < 0.05$). Ở mức ý nghĩa $5\%$, có sự khác biệt có ý nghĩa thống kê giữa tỷ lệ cư dân thành thị và ngoại ô ủng hộ xây dựng nhà máy năng lượng hạt nhân.`,
          },
        ],
        pitfalls: [
          String.raw`Quên nhân $2$ khi tính $p$-giá trị hai phía (lấy nhầm $0.0091$ thay vì $0.0181$).`,
          String.raw`Trình bày thiếu một trong hai phương pháp (miền bác bỏ / $p$-giá trị).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 2)',
      },
      {
        id: 'mth00044-dtck-2021c2-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Student t hai mẫu gộp (Huyết thanh bệnh bạch cầu)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Để tìm ra liệu một loại huyết thanh mới có kìm hãm được bệnh bạch cầu hay không, $9$ con chuột, tất cả các con đều trong giai đoạn tiến triển của bệnh, được chọn. Năm con chuột nhận trị liệu và $4$ con không. Thời gian sống, theo năm, từ thời điểm thí nghiệm bắt đầu được cho trong bảng bên dưới.

Tại mức ý nghĩa $5\%$, huyết thanh có thể được nói là có hiệu quả hay không? Giả sử hai tổng thể có phân phối chuẩn với các phương sai bằng nhau.`,
        promptTable: {
          headers: ['Nhóm chuột', '1', '2', '3', '4', '5'],
          rows: [
            ['Trị liệu', '2.1', '5.3', '1.4', '4.6', '0.9'],
            ['Không trị liệu', '1.9', '0.5', '2.8', '3.1', ''],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng $\bar{x}_1 = 2.86,\; s_1^2 = 3.883$ ($n_1 = 5$) và $\bar{x}_2 = 2.075,\; s_2^2 = 1.3625$ ($n_2 = 4$)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Đặt $H_0: \mu_1 \le \mu_2$, $H_1: \mu_1 > \mu_2$; tính phương sai gộp $s_p^2 \approx 2.8028$ ($s_p \approx 1.6742$) và $t_0 \approx 0.6990$ ($df = 7$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Tra $t_{0.95;\; 7} = 1.8946$, so sánh $t_0 < 1.8946$ và kết luận chưa đủ bằng chứng nói huyết thanh có hiệu quả`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Hai mẫu nhỏ ($n_1 = 5,\; n_2 = 4$), phân phối chuẩn và giả sử phương sai bằng nhau $\implies$ **Student $t$-test gộp** với $df = 7$.`,
          String.raw`Đặt đối thuyết một phía bên phải $H_1: \mu_1 > \mu_2$ (huyết thanh giúp kéo dài thời gian sống trung bình).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Kiểm định Student $t$ hai mẫu gộp ($df = 7$, $\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
(1) &: n_1 = 5, \quad \bar{x}_1 = 2.86, \quad s_1^2 = 3.8830 \implies s_1 \approx 1.9705 \\
(2) &: n_2 = 4, \quad \bar{x}_2 = 2.075, \quad s_2^2 = 1.3625 \implies s_2 \approx 1.1673 \\
H_0 &: \mu_1 \le \mu_2 \quad\text{vs.}\quad H_1: \mu_1 > \mu_2 \\
s_p^2 &= \frac{4(3.8830) + 3(1.3625)}{7} = \frac{19.6195}{7} \approx 2.8028 \implies s_p \approx 1.6742 \\
t_0 &= \frac{2.86 - 2.075}{1.674152\sqrt{\dfrac{1}{5} + \dfrac{1}{4}}} \approx \frac{0.785}{1.123055} \approx 0.6990 < t_{0.95;\; 7} = 1.8946
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 0.6990 < 1.8946$ ($p\text{-value} \approx 0.2536 > 0.05$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng thống kê để kết luận huyết thanh mới có hiệu quả. *(Ghi chú: bài toán này sau đó được tái sử dụng tại Câu 3 đề CK2 2022–2023.)*`,
          },
        ],
        pitfalls: [
          String.raw`Dùng phương sai chia cho $n$ thay vì $n - 1$ khi cỡ mẫu nhỏ $n_1 = 5,\; n_2 = 4$.`,
          String.raw`Tra nhầm $t_{0.975;\; 7} = 2.3646$ (hai phía) thay vì $t_{0.95;\; 7} = 1.8946$ (một phía).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 2) [trùng bài với CK2 2022–2023 Q3]',
      },
      {
        id: 'mth00044-dtck-2021c2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Hồi quy tuyến tính đơn (Độ hòa tan hợp chất hóa học)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Khối lượng của một hợp chất hóa học ($y$) hòa tan trong $100\ \text{gram}$ nước ở các nhiệt độ khác nhau ($x$) được ghi lại như bảng bên dưới.

(a) Tìm phương trình hồi quy tuyến tính đơn $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Dự đoán khối lượng hòa tan trong $100\ \text{gram}$ nước ở nhiệt độ $50^\circ\text{C}$.`,
        promptTable: {
          headers: ['x (°C)', '0', '15', '30', '45', '60', '75'],
          rows: [
            ['y (gram)', '8', '12', '25', '31', '44', '48'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $n=6$, $\sum x = 225,\; \sum y = 168,\; \sum x^2 = 12375,\; \sum xy = 8565$ và $S_{xx} = 3937.5,\; S_{xy} = 2265$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.5752$, $\hat{\beta}_0 \approx 6.4286$, viết $\hat{y} = 6.4286 + 0.5752 x$ và giải thích ý nghĩa $\hat{\beta}_1$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dự đoán tại $x = 50^\circ\text{C}$ được $\hat{y}(50) \approx 35.1905\ \text{gram}$ (dùng hệ số làm tròn $4$ chữ số: $35.1886\ \text{gram}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bộ $6$ điểm có $\bar{x} = 37.5$, $\bar{y} = 28$; giữ dạng phân số $\hat{\beta}_1 = \frac{302}{525}$, $\hat{\beta}_0 = \frac{45}{7}$ rồi thay $x = 50$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) & (b) — Phương trình hồi quy tuyến tính và dự báo tại $50^\circ\text{C}$`,
            formula: String.raw`\begin{aligned}
n &= 6, \quad \bar{x} = 37.5, \quad \bar{y} = 28, \quad S_{xx} = 3937.5, \quad S_{xy} = 2265 \\
\hat{\beta}_1 &= \frac{2265}{3937.5} = \frac{302}{525} \approx 0.5752, \qquad \hat{\beta}_0 = 28 - \frac{302}{525}\times 37.5 = \frac{45}{7} \approx 6.4286 \\
\hat{y} &= 6.4286 + 0.5752 x \\
\hat{y}(50) &= \frac{45}{7} + \frac{302}{525}\times 50 = \frac{739}{21} \approx 35.1905\ \text{gram}
\end{aligned}`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 0.5752$:** Khi nhiệt độ nước tăng thêm $1^\circ\text{C}$ (trong khoảng $0$–$75^\circ\text{C}$), khối lượng hợp chất hòa tan trung bình trong $100\ \text{gram}$ nước tăng thêm khoảng $0.5752\ \text{gram}$. Nếu dùng hệ số đã làm tròn $4$ chữ số ($6.4286 + 0.5752 \times 50$) được $35.1886\ \text{gram}$. *(Ghi chú: bài toán này sau đó được tái sử dụng tại Câu 5 đề CK2 2022–2023.)*`,
          },
        ],
        pitfalls: [
          String.raw`Bỏ sót điểm đầu $(0;\; 8)$ khi đếm $n = 6$ và cộng $\sum y_i = 168$.`,
          String.raw`Nêu thiếu đơn vị $\text{gram}$ trên mỗi $1^\circ\text{C}$ khi giải thích ý nghĩa hệ số góc $\hat{\beta}_1$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2020–2021 (Ca 2) [trùng bài với CK2 2022–2023 Q5]',
      },
    ],
  },
];
