import type { MockExam } from '../../../types/exam';

export const mth00044DeThiCuoiKy20232026Exams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 (TOC #4) — HK 3 · 2025–2026 (25HOH CLC, 11/8/2026, CK2526-3 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 9–10, trang in 8–9)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2526-hk3-25hoh',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 3 (25HOH CLC) · 2025–2026 — Xác suất thống kê',
    subtitle: '3 bài tự luận thật · Mã HP gốc MTH00040 (CK2526-3) · Thi ngày 11/8/2026',
    yearLabel: 'Đề thi thật · CK3 2025–2026 (25HOH CLC)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 3 năm học 2025–2026 (25HOH CLC, ngày 11/8/2026, Mã lưu trữ CK2526-3 / Mã HP gốc MTH00040)** — gồm **3 câu tự luận** ($4.0 + 3.0 + 3.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Đề gốc in mã môn **MTH00040** (cùng chuẩn kiến thức thống kê suy diễn và hồi quy tuyến tính của học phần **MTH00044**); đối chiếu bảng tra chuẩn tắc $Z \sim \mathcal{N}(0, 1)$ và Student $t$ tại Phụ lục 1–2 của tuyển tập (Trang 90–91 chuẩn HCMUS).`,
      String.raw`Các phép tính làm tròn đến **4 chữ số thập phân** (giữ đầy đủ chữ số ở bước trung gian); nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 9–10).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2526hk3-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Ước lượng & Kiểm định Kỳ vọng (Biết độ lệch chuẩn σ)',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Một phòng thí nghiệm hóa phân tích tiến hành thẩm định hàm lượng hoạt chất Paracetamol ($\text{mg}$/viên) trong một lô thuốc bằng hai quy trình chuẩn bị mẫu khác nhau. Kết quả phân tích từ cả hai quy trình đều tuân theo phân phối chuẩn và có độ lệch chuẩn tổng thể đã biết trước là $\sigma = 0.2\ \text{mg}$/viên.

Tiến hành phân tích thử nghiệm trên các mẫu ngẫu nhiên, phòng thí nghiệm thu được các số liệu tóm tắt sau:
- Quy trình A (chiết bằng cồn): Phân tích $n_1 = 16$ mẫu, thu được trung bình mẫu $\bar{x}_1 = 499.95\ \text{mg}$/viên.
- Quy trình B (chiết siêu âm): Phân tích $n_2 = 16$ mẫu, thu được trung bình mẫu $\bar{x}_2 = 499.21\ \text{mg}$/viên.

(a) Tìm khoảng tin cậy $95\%$ cho hàm lượng Paracetamol trung bình thực tế khi phân tích bằng quy trình A.
(b) Nếu muốn sai số ước lượng trong câu (a) không vượt quá $0.05\ \text{mg}$/viên, phòng thí nghiệm cần tiến hành phân tích ít nhất bao nhiêu mẫu?
(c) Có ý kiến cho rằng hàm lượng hoạt chất trung bình thực tế thu được từ quy trình A lớn hơn $499.85\ \text{mg}$/viên. Hãy kiểm định ý kiến đó ở mức ý nghĩa $4\%$.
(d) Kiểm định xem có sự khác biệt có ý nghĩa thống kê giữa hàm lượng hoạt chất trung bình thu được từ quy trình A và quy trình B hay không ở mức ý nghĩa $4\%$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Nhận diện trường hợp biết $\sigma = 0.2$, tra $z_{0.975} = 1.96$, tính $\varepsilon = 0.0980$ và khoảng tin cậy $95\%$ là $[499.8520;\; 500.0480]$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Thiết lập bất đẳng thức $n \ge \left(\frac{z_{0.975}\sigma}{0.05}\right)^2 = 61.4656$ và làm tròn lên $n_{\min} = 62$ mẫu`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đặt $H_0: \mu_A \le 499.85$, $H_1: \mu_A > 499.85$; tính đúng $z_0 = 2.0000$, so sánh $z_{0.96} \approx 1.7507$ (tra bảng $1.75$) và bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Đặt $H_0: \mu_A = \mu_B$, $H_1: \mu_A \ne \mu_B$; tính $z_0 = \frac{499.95 - 499.21}{0.2\sqrt{1/16 + 1/16}} \approx 10.4652$, so sánh $z_{0.98} \approx 2.0537$ (tra bảng $2.05$) và bác bỏ $H_0$`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Cả hai quy trình đều phân phối chuẩn và **đã biết độ lệch chuẩn tổng thể** $\sigma_1 = \sigma_2 = \sigma = 0.2$, do đó mọi câu (a)–(d) đều dùng phân phối **Chuẩn tắc $Z$** (không dùng Student $t$ dù $n_1 = n_2 = 16 < 30$).`,
          String.raw`Câu (b) giữ nguyên độ tin cậy $95\%$ từ câu (a) ($z_{0.975} = 1.96$) và yêu cầu sai số $\varepsilon \le 0.05$, nhớ luôn làm tròn lên số nguyên ($\lceil \cdot \rceil$).`,
          String.raw`Câu (c) kiểm định một phía bên phải ở $\alpha = 0.04$ (tra $z_{1-\alpha} = z_{0.96}$); câu (d) kiểm định hai phía ở $\alpha = 0.04$ (tra $z_{1-\alpha/2} = z_{0.98}$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $95\%$ cho $\mu_A$`,
            formula: String.raw`\begin{aligned}
1 - \alpha = 0.95 &\implies \alpha = 0.05 \implies z_{1 - \alpha/2} = z_{0.975} = 1.96 \\
\varepsilon &= z_{0.975}\frac{\sigma}{\sqrt{n_1}} = 1.96 \times \frac{0.2}{\sqrt{16}} = 1.96 \times 0.05 = 0.0980 \\
\text{CI}_{95\%}(\mu_A) &: \bar{x}_1 \pm \varepsilon = 499.95 \pm 0.0980 = [499.8520;\; 500.0480]
\end{aligned}`,
            condition: String.raw`Đơn vị: $\text{mg}$/viên. (Dùng $z_{0.975} = 1.9600$ từ Phụ lục 1.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu để $\varepsilon \le 0.05\ \text{mg}$/viên`,
            formula: String.raw`\begin{aligned}
\varepsilon = z_{0.975}\frac{\sigma}{\sqrt{n}} \le 0.05 &\iff n \ge \left(\frac{1.96 \times 0.2}{0.05}\right)^2 = (7.84)^2 = 61.4656 \\
&\implies n_{\min} = \lceil 61.4656 \rceil = 62
\end{aligned}`,
            condition: String.raw`Phòng thí nghiệm cần tiến hành phân tích ít nhất **$62$ mẫu** (tức thêm $46$ mẫu nếu tính cộng dồn từ $16$ mẫu ban đầu; dùng $z_{0.975}$ chính xác $1.959964$ cho $61.4633 \to 62$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định $\mu_A > 499.85$ ở mức $\alpha = 4\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \le 499.85 \quad\text{vs}\quad H_1: \mu_A > 499.85 \\
z_0 &= \frac{\bar{x}_1 - \mu_0}{\sigma / \sqrt{n_1}} = \frac{499.95 - 499.85}{0.2 / \sqrt{16}} = \frac{0.10}{0.05} = 2.0000 \\
z_{1-\alpha} &= z_{0.96} \approx 1.7507 \quad (\text{Table 1: } \Phi(1.75) = 0.9599 \implies z_{0.96} \approx 1.75)
\end{aligned}`,
            condition: String.raw`Vì $z_0 = 2.0000 > 1.7507$ (và $p\text{-value} = 1 - \Phi(2.00) = 0.0228 < 0.04$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $4\%$, đủ bằng chứng khẳng định hàm lượng Paracetamol trung bình thực tế của quy trình A lớn hơn $499.85\ \text{mg}$/viên.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (d) — So sánh hai trung bình $\mu_A$ và $\mu_B$ ở mức $\alpha = 4\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A = \mu_B \quad\text{vs}\quad H_1: \mu_A \ne \mu_B \\
z_0 &= \frac{\bar{x}_1 - \bar{x}_2}{\sigma\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} = \frac{499.95 - 499.21}{0.2\sqrt{\dfrac{1}{16} + \dfrac{1}{16}}} \approx \frac{0.74}{0.070711} \approx 10.4652 \\
z_{1-\alpha/2} &= z_{0.98} \approx 2.0537 \quad (\text{Table 1: } z_{0.98} \approx 2.05)
\end{aligned}`,
            condition: String.raw`Vì $|z_0| \approx 10.4652 > 2.0537$ ($p\text{-value} \approx 0 < 0.04$), ta **bác bỏ $H_0$**. Có sự khác biệt rất có ý nghĩa thống kê giữa hàm lượng Paracetamol trung bình thu được từ quy trình A và quy trình B ở mức ý nghĩa $4\%$.`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $n_1 = n_2 = 16 < 30$ liền dùng phân phối Student $t$ là sai bản chất vì đề đã cho biết trước độ lệch chuẩn tổng thể $\sigma = 0.2$.`,
          String.raw`Ở câu (c) kiểm định một phía tra $z_{1-\alpha} = z_{0.96} \approx 1.75$, còn ở câu (d) kiểm định hai phía phải chia đôi $\alpha$ để tra $z_{1-\alpha/2} = z_{0.98} \approx 2.05$.`,
        ],
        relatedTopicId: 'MTH00044-c5-t2',
        sourceTag: 'dethi_cuoiky.pdf · CK3 2025–2026 (25HOH CLC)',
      },
      {
        id: 'mth00044-dtck-2526hk3-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Khoảng tin cậy & Kiểm định Tỷ lệ (1 mẫu và 2 mẫu)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một kỹ sư công nghệ hóa học đang tiến hành đánh giá và so sánh hiệu quả của hai quy trình xúc tác khác nhau trong việc tổng hợp một loại dung môi công nghiệp: quy trình X (dùng xúc tác nano kim loại thế hệ mới) và quy trình Y (dùng xúc tác acid lỏng truyền thống). Kỹ sư này theo dõi độc lập các lô sản phẩm được tạo ra từ hai quy trình. Kết quả kiểm tra định tính về chất lượng sản phẩm của từng lô (Đạt: Hiệu suất phản ứng tổng hợp vượt $90\%$; Không đạt: Hiệu suất dưới $90\%$) được thống kê như bảng bên dưới.

(a) Tìm khoảng tin cậy $95\%$ cho tỷ lệ lô sản xuất đạt tiêu chuẩn thực tế của quy trình X.
(b) Theo yêu cầu tối ưu kinh tế của nhà máy, quy trình X cần phải có tỷ lệ lô đạt tiêu chuẩn lớn hơn $0.88$. Với mức ý nghĩa $4\%$, hãy kiểm định xem quy trình X có đáp ứng được yêu cầu này hay không.
(c) Với mức ý nghĩa $4\%$, hãy kiểm định xem liệu có sự khác biệt có ý nghĩa thống kê về hiệu quả (tỷ lệ lô đạt tiêu chuẩn) giữa hai quy trình X và Y hay không.`,
        promptTable: {
          headers: ['Quy trình', 'Tổng số lô sản xuất được kiểm tra', 'Kết quả kiểm nghiệm thu được'],
          rows: [
            ['X', '200 lô', '180 lô đạt tiêu chuẩn, 20 lô không đạt tiêu chuẩn'],
            ['Y', '160 lô', '136 lô đạt tiêu chuẩn, 24 lô không đạt tiêu chuẩn'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\hat{p}_X = 180/200 = 0.90$, tra $z_{0.975} = 1.96$, tính $\varepsilon \approx 0.0416$ và KTC $95\%$ là $[0.8584;\; 0.9416]$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Đặt $H_0: p_X \le 0.88$, $H_1: p_X > 0.88$; tính $z_0 \approx 0.8704 < z_{0.96} \approx 1.7507$ (tra bảng $1.75$) và kết luận không bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $\hat{p}_Y = 136/160 = 0.85$, tỷ lệ gộp $\hat{p} = 316/360 \approx 0.8778$, $z_0 \approx 1.4392$, so sánh $z_{0.98} \approx 2.0537$ (tra bảng $2.05$) và kết luận không bác bỏ $H_0$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Tính tỷ lệ mẫu: $\hat{p}_X = \frac{180}{200} = 0.90$ và $\hat{p}_Y = \frac{136}{160} = 0.85$. Cả $n_X \hat{p}_X = 180$, $n_X(1-\hat{p}_X) = 20$, $n_Y \hat{p}_Y = 136$, $n_Y(1-\hat{p}_Y) = 24$ đều lớn hơn $5$, đủ điều kiện xấp xỉ chuẩn.`,
          String.raw`Ở câu (b), mẫu số của thống kê kiểm định $1$ tỷ lệ phải dùng **$p_0 = 0.88$** (không dùng $\hat{p}_X = 0.90$).`,
          String.raw`Ở câu (c), kiểm định hai phía $H_0: p_X = p_Y$ dùng **tỷ lệ gộp** $\hat{p} = \frac{180 + 136}{200 + 160} = \frac{316}{360}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $95\%$ cho $p_X$`,
            formula: String.raw`\begin{aligned}
\hat{p}_X &= \frac{180}{200} = 0.90, \qquad z_{0.975} = 1.96 \\
\varepsilon &= z_{0.975}\sqrt{\frac{\hat{p}_X(1 - \hat{p}_X)}{n_X}} = 1.96\sqrt{\frac{0.90 \times 0.10}{200}} = 1.96 \times 0.021213 \approx 0.0416 \\
\text{CI}_{95\%}(p_X) &: 0.90 \pm 0.0416 = [0.8584;\; 0.9416]
\end{aligned}`,
            condition: String.raw`Tỷ lệ lô đạt chuẩn thực tế của quy trình X nằm trong khoảng $[85.84\%;\; 94.16\%]$ với độ tin cậy $95\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định $p_X > 0.88$ ở mức $\alpha = 4\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: p_X \le 0.88 \quad\text{vs}\quad H_1: p_X > 0.88 \\
z_0 &= \frac{\hat{p}_X - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n_X}}} = \frac{0.90 - 0.88}{\sqrt{\dfrac{0.88 \times 0.12}{200}}} = \frac{0.02}{0.022978} \approx 0.8704 \\
z_{1-\alpha} &= z_{0.96} \approx 1.7507 \quad (\text{Table 1: } 1.75)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 0.8704 < 1.7507$ ($p\text{-value} \approx 0.1920 > 0.04$), ta **không bác bỏ $H_0$**. Ở mức ý nghĩa $4\%$, chưa đủ bằng chứng thống kê khẳng định quy trình X đáp ứng yêu cầu tỷ lệ đạt chuẩn lớn hơn $0.88$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — So sánh hai tỷ lệ $p_X$ và $p_Y$ ở mức $\alpha = 4\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: p_X = p_Y \quad\text{vs}\quad H_1: p_X \ne p_Y \\
\hat{p}_X &= \frac{180}{200} = 0.90, \qquad \hat{p}_Y = \frac{136}{160} = 0.85 \\
\hat{p} &= \frac{180 + 136}{200 + 160} = \frac{316}{360} = \frac{79}{90} \approx 0.8778 \\
z_0 &= \frac{\hat{p}_X - \hat{p}_Y}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_X} + \dfrac{1}{n_Y}\right)}} = \frac{0.90 - 0.85}{\sqrt{\dfrac{79}{90}\cdot\dfrac{11}{90}\left(\dfrac{1}{200} + \dfrac{1}{160}\right)}} = \frac{0.05}{0.034741} \approx 1.4392 \\
z_{1-\alpha/2} &= z_{0.98} \approx 2.0537 \quad (\text{Table 1: } 2.05)
\end{aligned}`,
            condition: String.raw`Vì $|z_0| \approx 1.4392 < 2.0537$ ($p\text{-value} \approx 0.1501 > 0.04$), ta **không bác bỏ $H_0$**. Ở mức ý nghĩa $4\%$, chưa đủ cơ sở để kết luận có sự khác biệt có ý nghĩa thống kê về tỷ lệ đạt tiêu chuẩn giữa hai quy trình X và Y.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $\hat{p}_X = 0.90$ vào mẫu số của $z_0$ ở câu (b) thay vì $p_0 = 0.88$.`,
          String.raw`Quên tính tỷ lệ gộp $\hat{p} = \frac{316}{360}$ ở câu (c) khi kiểm định $H_0: p_X = p_Y$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK3 2025–2026 (25HOH CLC)',
      },
      {
        id: 'mth00044-dtck-2526hk3-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Hồi quy tuyến tính đơn (Đường chuẩn UV-Vis) & R²',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một thí nghiệm phân tích trắc quang xác định hàm lượng sắt trong nước, kỹ thuật viên cần xây dựng đường chuẩn biểu diễn mối quan hệ giữa nồng độ dung dịch sắt chuẩn ($x$, đơn vị: $\text{mg/L}$) và độ hấp thụ quang học ($y$, không có đơn vị) đo được trên máy đo phổ UV-Vis. Tiến hành đo đạc trên $10$ dung dịch chuẩn chuẩn bị độc lập, kỹ thuật viên thu được bảng số liệu thực nghiệm thô như bên dưới.

(a) Tìm phương trình hồi quy tuyến tính thực nghiệm (đường chuẩn) biểu diễn độ hấp thụ quang học $y$ theo nồng độ sắt $x$, dạng: $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.
(b) Giải thích ý nghĩa của hệ số góc $\hat{\beta}_1$. Nếu một mẫu nước chưa biết nồng độ được đưa vào đo và máy báo nồng độ sắt là $4.3\ \text{mg/L}$ thì độ hấp thụ quang học $y$ dự kiến sẽ là bao nhiêu?
(c) Tính hệ số xác định $R^2$ và nêu ý nghĩa của nó.`,
        promptTable: {
          headers: ['Dung dịch chuẩn', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Nồng độ x (mg/L)', '1.0', '1.5', '2.0', '2.5', '3.0', '3.0', '3.5', '4.0', '4.5', '5.0'],
            ['Độ hấp thụ quang học y', '0.16', '0.22', '0.27', '0.38', '0.44', '0.40', '0.47', '0.55', '0.61', '0.70'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $5$ tổng mẫu ($\sum x = 30,\; \sum y = 4.2,\; \sum x^2 = 105,\; \sum y^2 = 2.0304,\; \sum xy = 14.59$) và các tổng bình phương $S_{xx} = 15,\; S_{xy} = 1.99,\; S_{yy} = 0.2664$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.1327$, $\hat{\beta}_0 = 0.0220$ và viết phương trình đường chuẩn $\hat{y} = 0.0220 + 0.1327 x$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải thích đúng ý nghĩa $\hat{\beta}_1$ và dự báo tại $x = 4.3\ \text{mg/L}$ được $\hat{y} \approx 0.5925$ (hoặc $0.5926$ theo hệ số đã làm tròn)`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Tính đúng $R^2 \approx 0.9910$ ($99.10\%$) và giải thích đầy đủ ý nghĩa độ phù hợp của đường chuẩn`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Nhập đúng $10$ cặp $(x_i, y_i)$ (chú ý có hai mẫu cùng nồng độ $x_5 = x_6 = 3.0$ nhưng độ hấp thụ khác nhau $0.44$ và $0.40$).`,
          String.raw`Tính $S_{xx} = \sum x_i^2 - n\bar{x}^2$, $S_{yy} = \sum y_i^2 - n\bar{y}^2$, $S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}$, từ đó suy ra $\hat{\beta}_1 = S_{xy}/S_{xx}$, $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ và $R^2 = \frac{S_{xy}^2}{S_{xx}S_{yy}}$.`,
          String.raw`Kiểm tra nội suy tại $x_0 = 4.3 \in [1.0;\; 5.0]$ (nằm gọn trong miền thực nghiệm nên dự báo rất tin cậy).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính tổng mẫu và phương trình đường chuẩn`,
            formula: String.raw`\begin{aligned}
n &= 10, \quad \sum_{i=1}^{10} x_i = 30.0 \implies \bar{x} = 3.0, \qquad \sum_{i=1}^{10} y_i = 4.20 \implies \bar{y} = 0.42 \\
\sum_{i=1}^{10} x_i^2 &= 105.0, \qquad \sum_{i=1}^{10} y_i^2 = 2.0304, \qquad \sum_{i=1}^{10} x_i y_i = 14.59 \\
S_{xx} &= 105.0 - 10(3.0)^2 = 15.0 \\
S_{yy} &= 2.0304 - 10(0.42)^2 = 2.0304 - 1.7640 = 0.2664 \\
S_{xy} &= 14.59 - 10(3.0)(0.42) = 14.59 - 12.60 = 1.99 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{1.99}{15.0} \approx 0.1327 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 0.42 - \frac{1.99}{15.0}\times 3.0 = 0.42 - 0.398 = 0.0220 \\
\hat{y} &= 0.0220 + 0.1327 x
\end{aligned}`,
            condition: String.raw`Chú ý $\hat{\beta}_0 = 0.022$ là giá trị **chính xác** khi giữ phân số $\hat{\beta}_1 = 1.99/15$!`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Ý nghĩa của $\hat{\beta}_1$ và dự báo tại $x = 4.3\ \text{mg/L}$`,
            formula: String.raw`\hat{y}(4.3) = 0.022 + \frac{1.99}{15}\times 4.3 = 0.022 + 0.570467 \approx 0.5925`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 0.1327$:** Trong phạm vi nồng độ khảo sát ($1.0$–$5.0\ \text{mg/L}$), khi nồng độ dung dịch sắt tăng thêm $1\ \text{mg/L}$ thì độ hấp thụ quang học trung bình tăng khoảng $0.1327$ đơn vị. (Nếu thay trực tiếp hệ số làm tròn $0.0220 + 0.1327 \times 4.3$ sẽ ra $0.5926$.)`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Hệ số xác định $R^2$ và ý nghĩa`,
            formula: String.raw`R^2 = \frac{S_{xy}^2}{S_{xx}\,S_{yy}} = \frac{(1.99)^2}{15.0 \times 0.2664} = \frac{3.9601}{3.9960} \approx 0.9910`,
            condition: String.raw`**Ý nghĩa:** Khoảng **$99.10\%$** sự biến thiên của độ hấp thụ quang học $y$ được giải thích bởi mối quan hệ tuyến tính với nồng độ sắt $x$ (chỉ $0.90\%$ do sai số ngẫu nhiên hoặc yếu tố khác). Đường chuẩn UV-Vis có độ phù hợp tuyến tính rất cao ($r = +\sqrt{R^2} \approx 0.9955$), tuân theo tốt định luật Beer–Lambert.`,
          },
        ],
        pitfalls: [
          String.raw`Bỏ sót một trong hai điểm có cùng $x = 3.0$ (dung dịch 5 và 6) làm sai lệch toàn bộ $\sum x_i$ và $\sum x_i y_i$.`,
          String.raw`Tính $\hat{\beta}_0$ từ $\hat{\beta}_1$ đã làm tròn quá sớm ($0.13$ thay vì $0.1327$) gây sai số dây chuyền.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK3 2025–2026 (25HOH CLC)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 (TOC #5) — HK I · 2024–2025 (Ca 2, 17/02/2025, CK2425-1 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 11–12, trang in 10–11)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2425-hk1-ca2',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 1 (Ca 2) · 2024–2025 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Mã HP gốc MTH00040 (CK2425-1) · Thi ngày 17/02/2025',
    yearLabel: 'Đề thi thật · CK1 2024–2025 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ I năm học 2024–2025 (Ca 2, ngày 17/02/2025, Mã lưu trữ CK2425-1 / Mã HP gốc MTH00040)** — gồm **4 câu tự luận** ($2.0 + 2.0 + 4.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Đề này là **Ca 2**, hoàn toàn độc lập với đề **Ca 1** (` + '`mock-MTH00044-2024-2025-ca1`' + String.raw`); có bài toán hay về quy đổi dung sai KTC $95\% \to 99\%$ không cần biết cỡ mẫu $n$ ở Câu 2.`,
      String.raw`Các phép tính làm tròn đến **4 chữ số thập phân**; nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 11–12).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2425c2-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Phân phối Trung bình mẫu & Xấp xỉ Nhị thức bằng Chuẩn',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Điện áp đầu ra của một bộ nguồn có phân phối chuẩn với trung bình là $12.0\ \text{V}$ và độ lệch chuẩn là $0.3\ \text{V}$. Gọi $\bar{X}_n$ là trung bình điện áp đầu ra của một mẫu ngẫu nhiên gồm $n$ bộ nguồn.

(a) Với $n = 30$, tìm xác suất $P(11.8 < \bar{X}_{30} < 12.2)$.
(b) Kiểm tra ngẫu nhiên $200$ bộ nguồn. Sử dụng xấp xỉ chuẩn có hiệu chỉnh để tìm xác suất có ít nhất $40$ bộ nguồn có điện áp thấp hơn $11.7\ \text{V}$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định $\bar{X}_{30} \sim \mathcal{N}\!\left(12.0;\; \frac{0.3^2}{30}\right)$ với $\sigma_{\bar{X}} \approx 0.0548$, tính $z = \pm 3.6515$ và kết luận $P \approx 0.9997$ (tra Phụ lục 1: $0.9998$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính xác suất đơn $p = P(X < 11.7) = \Phi(-1) = 0.1587$, xác định $Y \sim B(200;\; 0.1587)$ với $\mu_Y = 31.74$, $\sigma_Y \approx 5.1675$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Hiệu chỉnh liên tục $P(Y \ge 40) \approx P(Y_c \ge 39.5) = 1 - \Phi(1.5017) \approx 0.0666$ (tra bảng $1 - \Phi(1.50) = 0.0668$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Không chuẩn hóa bằng $\sigma = 0.3$ mà phải dùng **sai số chuẩn của trung bình mẫu** $\sigma_{\bar{X}} = \frac{\sigma}{\sqrt{n}} = \frac{0.3}{\sqrt{30}}$.`,
          String.raw`Câu (b): Trước hết tính xác suất $1$ bộ nguồn có điện áp thấp hơn $11.7\ \text{V}$: $p = P(X < 11.7)$. Sau đó gọi $Y \sim B(200;\; p)$ là số bộ nguồn thỏa mãn trong $200$ bộ. Do $np \approx 31.74 \ge 5$ và $n(1-p) \approx 168.26 \ge 5$, áp dụng xấp xỉ chuẩn có hiệu chỉnh liên tục cho biến cố $Y \ge 40 \to Y_c \ge 39.5$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $P(11.8 < \bar{X}_{30} < 12.2)$`,
            formula: String.raw`\begin{aligned}
X &\sim \mathcal{N}(12.0;\; 0.3^2) \implies \bar{X}_{30} \sim \mathcal{N}\!\left(12.0;\; \frac{0.3^2}{30}\right) \\
\sigma_{\bar{X}_{30}} &= \frac{0.3}{\sqrt{30}} \approx 0.054772 \\
P(11.8 < \bar{X}_{30} < 12.2) &= P\!\left(\frac{11.8 - 12.0}{0.3/\sqrt{30}} < Z < \frac{12.2 - 12.0}{0.3/\sqrt{30}}\right) \\
&= P(-3.6515 < Z < 3.6515) = 2\Phi(3.6515) - 1 \\
&\approx 2(0.9999) - 1 = 0.9998
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1: $\Phi(3.65) = 0.9999$ cho kết quả $0.9998$ (giá trị tính máy chính xác: $2 \times 0.999869 - 1 \approx 0.9997$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Xấp xỉ chuẩn có hiệu chỉnh cho $P(Y \ge 40)$`,
            formula: String.raw`\begin{aligned}
p &= P(X < 11.7) = \Phi\!\left(\frac{11.7 - 12.0}{0.3}\right) = \Phi(-1.00) = 1 - 0.8413 = 0.1587 \\
Y &\sim B(200;\; 0.1587) \\
\mu_Y &= np = 200 \times 0.1587 = 31.74 \\
\sigma_Y &= \sqrt{np(1 - p)} = \sqrt{200 \times 0.1587 \times 0.8413} = \sqrt{26.702862} \approx 5.1675 \\
P(Y \ge 40) &\approx P(Y_c \ge 39.5) = 1 - \Phi\!\left(\frac{39.5 - 31.74}{5.1675}\right) = 1 - \Phi(1.5017) \\
&\approx 1 - \Phi(1.50) = 1 - 0.9332 = 0.0668
\end{aligned}`,
            condition: String.raw`Kiểm tra điều kiện: $np = 31.74 \ge 5,\; n(1-p) = 168.26 \ge 5$. Dùng $p$ chính xác $0.158655$ cho $z = 1.5036$, xác suất chính xác $\approx 0.0663$ (tra bảng $1 - \Phi(1.50) = 0.0668$).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), quên chia $\sigma$ cho $\sqrt{30}$ (nhầm $\bar{X}_{30}$ với $X$) sẽ ra $z = \pm 0.67$ hoàn toàn sai.`,
          String.raw`Ở câu (b), hiệu chỉnh liên tục cho $Y \ge 40$ phải **trừ** $0.5$ thành $39.5$ (không cộng thành $40.5$!).`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2024–2025 (Ca 2)',
      },
      {
        id: 'mth00044-dtck-2425c2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Quy đổi Khoảng tin cậy Tỷ lệ & Cỡ mẫu tối thiểu',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một công ty sản xuất cảm biến nhiệt độ muốn ước lượng tỷ lệ cảm biến bị lỗi ($p$) trong một lô hàng lớn. Dựa trên một mẫu lớn các cảm biến, tỷ lệ mẫu $\hat{p}$ là $0.28$ và dung sai (sai số) của khoảng tin cậy $95\%$ cho $p$ là $0.055$.

(a) Tìm khoảng tin cậy $99\%$ cho $p$.
(b) Tìm cỡ mẫu tối thiểu để dung sai của khoảng tin cậy trong câu (a) không quá $0.055$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Rút ra sai số chuẩn $\widehat{SE} = \frac{0.055}{z_{0.975}}$ hoặc lập tỷ số $\varepsilon_{99} = 0.055 \times \frac{z_{0.995}}{z_{0.975}} \approx 0.0723$ (dùng $z_{0.995}=2.58$ cho $0.0724$)`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Viết đúng khoảng tin cậy $99\%$ cho $p$ là $[0.2077;\; 0.3523]$ (hoặc $[0.2076;\; 0.3524]$ khi lấy $z_{0.995} = 2.58$)`,
            points: 0.4,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập $n \ge \left(\frac{z_{0.995}}{0.055}\right)^2 \hat{p}(1-\hat{p})$ với $\hat{p} = 0.28$, tính ra $442.1802$ (hoặc $443.6133$ khi lấy $z=2.58$) và làm tròn lên $443$ (hoặc $444$) cảm biến`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Đề cố tình **không cho cỡ mẫu $n$**! Nhưng vì $\varepsilon_{95} = z_{0.975}\cdot \widehat{SE} = 0.055$ và $\varepsilon_{99} = z_{0.995}\cdot \widehat{SE}$ có chung $\widehat{SE} = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$, chỉ cần lấy tỷ số $\varepsilon_{99} = \varepsilon_{95} \cdot \frac{z_{0.995}}{z_{0.975}}$.`,
          String.raw`Lưu ý độ nhạy của $z_{0.995}$: giá trị chính xác là $2.5758$ (hay $2.576$), trong khi tra bảng Phụ lục 1 gần nhất là $2.58$ ($\Phi(2.57)=0.9949$, $\Phi(2.58)=0.9951$). Trình bày chính xác và ghi chú cả hai mức làm tròn để không bao giờ bị mất điểm.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Quy đổi sang khoảng tin cậy $99\%$ cho $p$`,
            formula: String.raw`\begin{aligned}
\varepsilon_{95} &= z_{0.975}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = 0.055 \implies \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = \frac{0.055}{1.9600} \\
\varepsilon_{99} &= z_{0.995}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = 0.055 \times \frac{2.5758}{1.9600} \approx 0.0723 \\
\text{CI}_{99\%}(p) &: \hat{p} \pm \varepsilon_{99} = 0.28 \pm 0.0723 = [0.2077;\; 0.3523]
\end{aligned}`,
            condition: String.raw`Ghi chú tra Phụ lục 1: $\Phi(2.57) = 0.9949$ và $\Phi(2.58) = 0.9951$, nội suy tuyến tính cho $z_{0.995} = 2.575 \to \varepsilon_{99} \approx 0.0723$; nếu lấy $z_{0.995} = 2.58$ thì $\varepsilon_{99} \approx 0.0724$ và KTC là $[0.2076;\; 0.3524]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu cho KTC $99\%$ với dung sai $\le 0.055$`,
            formula: String.raw`\begin{aligned}
z_{0.995}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \le 0.055 &\iff n \ge \left(\frac{z_{0.995}}{0.055}\right)^2 \hat{p}(1 - \hat{p}) \\
&= \left(\frac{2.575829}{0.055}\right)^2 \times 0.28 \times 0.72 \approx 442.1802 \\
&\implies n_{\min} = \lceil 442.1802 \rceil = 443
\end{aligned}`,
            condition: String.raw`Cần tối thiểu **$443$ cảm biến** (dùng $z_{0.995} = 2.576$ cũng cho $442.24 \to 443$; nếu dùng $z_{0.995} = 2.58$ cho $443.61 \to 444$; nếu dùng $2.575$ cho $441.90 \to 442$). Lưu ý nếu bỏ qua $\hat{p} = 0.28$ để ước lượng an toàn tuyệt đối $\hat{p}(1-\hat{p}) \le 0.25$ thì $n \ge 549$, nhưng vì đề đã cung cấp mẫu thử với $\hat{p} = 0.28$ nên dùng $\hat{p}(1-\hat{p}) = 0.2016$ là chuẩn HCMUS.`,
          },
        ],
        pitfalls: [
          String.raw`Tưởng thiếu cỡ mẫu $n$ nên bí ở câu (a) — thực ra chỉ cần lập tỷ số $\frac{\varepsilon_{99}}{\varepsilon_{95}} = \frac{z_{0.995}}{z_{0.975}}$.`,
          String.raw`Quên nhân thêm $\hat{p}(1-\hat{p}) = 0.28 \times 0.72$ khi tính cỡ mẫu ở câu (b).`,
        ],
        relatedTopicId: 'MTH00044-c5-t4',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2024–2025 (Ca 2)',
      },
      {
        id: 'mth00044-dtck-2425c2-q3',
        number: 3,
        section: 'Câu 3 (4.0 điểm) — Kiểm định Student t (1 mẫu & 2 mẫu phương sai bằng nhau)',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Mục tiêu của một nghiên cứu là kiểm tra và so sánh độ bền kéo của hai loại vật liệu composite được sử dụng trong sản xuất các bộ phận máy bay. Các vật liệu này cần có khả năng chịu lực tốt để đảm bảo độ an toàn và hiệu suất của máy bay. Việc kiểm tra độ bền kéo của chúng là rất quan trọng trong việc đánh giá khả năng ứng dụng trong ngành hàng không. Dữ liệu thu thập được từ hai loại vật liệu như sau:
- Vật liệu A: cỡ mẫu $n_A = 15$, trung bình độ bền kéo $\bar{x}_A = 1200\ \text{MPa}$, độ lệch chuẩn mẫu $s_A = 50\ \text{MPa}$.
- Vật liệu B: cỡ mẫu $n_B = 10$, trung bình độ bền kéo $\bar{x}_B = 1185\ \text{MPa}$, độ lệch chuẩn mẫu $s_B = 45\ \text{MPa}$.

Biết rằng độ bền kéo của hai vật liệu có phân phối chuẩn.

(a) Có giả thuyết cho rằng trung bình độ bền kéo của vật liệu A là cao hơn $1180\ \text{MPa}$. Hãy kiểm định giả thuyết này với mức ý nghĩa $5\%$.
(b) Liệu trung bình độ bền kéo của vật liệu B có thấp hơn vật liệu A hay không? Giả sử phương sai của hai loại vật liệu là bằng nhau, và sử dụng mức ý nghĩa $5\%$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Đặt $H_0: \mu_A \le 1180$, $H_1: \mu_A > 1180$; tính đúng thống kê Student $t_0 \approx 1.5492$ ($df = 14$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tra Phụ lục 2 được $t_{0.95;\; 14} = 1.7613$; so sánh $t_0 < 1.7613$ và kết luận chưa đủ cơ sở bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đặt $H_0: \mu_B \ge \mu_A$, $H_1: \mu_B < \mu_A$; tính đúng phương sai gộp $s_p^2 \approx 2314.1304$ ($s_p \approx 48.1054$) và $t_0 \approx -0.7638$ ($df = 23$)`,
            points: 1.25,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tra Phụ lục 2 được $t_{0.95;\; 23} = 1.7139$; so sánh $t_0 > -1.7139$ và kết luận chưa đủ bằng chứng khẳng định $\mu_B < \mu_A$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Cả hai mẫu đều nhỏ ($n_A = 15$, $n_B = 10$), phân phối chuẩn và chỉ cho độ lệch chuẩn mẫu $s_A, s_B$ (chưa biết $\sigma$), nên đều dùng **phân phối Student $t$**.`,
          String.raw`Câu (a): kiểm định một phía bên phải với $df = n_A - 1 = 14$ và $t_{0.95;\; 14} = 1.7613$.`,
          String.raw`Câu (b): giả sử phương sai bằng nhau $\sigma_A^2 = \sigma_B^2$ nên phải tính **phương sai gộp** $s_p^2$ với bậc tự do $df = n_A + n_B - 2 = 23$ và $t_{0.95;\; 23} = 1.7139$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Kiểm định Student $t$ một mẫu cho vật liệu A ($\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \le 1180 \quad\text{vs}\quad H_1: \mu_A > 1180 \\
t_0 &= \frac{\bar{x}_A - \mu_0}{s_A / \sqrt{n_A}} = \frac{1200 - 1180}{50 / \sqrt{15}} = \frac{20}{12.909944} \approx 1.5492 \\
df &= n_A - 1 = 14 \implies t_{1 - \alpha;\; 14} = t_{0.95;\; 14} = 1.7613
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 1.5492 < 1.7613$ ($p\text{-value} \approx 0.0718 > 0.05$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng thống kê khẳng định độ bền kéo trung bình của vật liệu A cao hơn $1180\ \text{MPa}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định Student $t$ hai mẫu gộp ($\sigma_A^2 = \sigma_B^2$, $\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_B \ge \mu_A \quad\text{vs.}\quad H_1: \mu_B < \mu_A \quad (\text{or } \mu_A - \mu_B > 0) \\
s_p^2 &= \frac{(n_A - 1)s_A^2 + (n_B - 1)s_B^2}{n_A + n_B - 2} = \frac{14(50)^2 + 9(45)^2}{15 + 10 - 2} = \frac{35000 + 18225}{23} = \frac{53225}{23} \approx 2314.1304 \\
s_p &= \sqrt{2314.1304} \approx 48.1054 \\
t_0 &= \frac{\bar{x}_B - \bar{x}_A}{s_p\sqrt{\dfrac{1}{n_A} + \dfrac{1}{n_B}}} = \frac{1185 - 1200}{48.1054\sqrt{\dfrac{1}{15} + \dfrac{1}{10}}} = \frac{-15}{19.638950} \approx -0.7638 \\
df &= n_A + n_B - 2 = 23 \implies -t_{0.95;\; 23} = -1.7139
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx -0.7638 > -1.7139$ (tương đương nếu tính theo $\bar{x}_A - \bar{x}_B$ thì $t_0 \approx 0.7638 < 1.7139$; $p\text{-value} \approx 0.2264 > 0.05$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, chưa đủ bằng chứng để kết luận độ bền kéo trung bình của vật liệu B thấp hơn vật liệu A.`,
          },
        ],
        pitfalls: [
          String.raw`Lấy nhầm $t_{0.975}$ (hai phía) thay vì $t_{0.95}$ (một phía) cho cả câu (a) lẫn câu (b).`,
          String.raw`Tính nhầm $s_p = \frac{s_A + s_B}{2}$ hoặc quên bình phương $s_A, s_B$ trong công thức $s_p^2$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2024–2025 (Ca 2)',
      },
      {
        id: 'mth00044-dtck-2425c2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Hồi quy tuyến tính đơn (Hiệu chỉnh thiết bị đo bức xạ)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Bài báo “Đo đạc thực nghiệm sự truyền nhiệt bức xạ trong hệ thống dòng hỗn hợp khí-rắn” (G. Han, K. Tuzla, và J. Chen, Tạp chí AIChe, 2002:1910-1916) thảo luận về việc hiệu chỉnh một thiết bị đo bức xạ. Một số phép đo đã được thực hiện đối với các giá trị sức điện động của thiết bị đo ($x$, đv: $\text{V}$) và dòng bức xạ ($y$, đv: $\text{kW/m}^2$). Dữ liệu như trong bảng bên dưới.

(a) Tìm phương trình hồi quy tuyến tính đơn $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Hãy dự đoán dòng bức xạ nếu thiết bị đo đọc được $3\ \text{V}$.`,
        promptTable: {
          headers: ['Đầu ra tín hiệu (x)', '1.08', '2.42', '4.17', '4.46', '5.17', '6.92', '7.43', '7.89', '8.31', '8.69'],
          rows: [
            ['Dòng bức xạ (y)', '15', '31', '51', '55', '67', '89', '93', '94', '95', '97'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng các tổng mẫu ($\sum x = 56.54,\; \sum y = 687,\; \sum x^2 = 380.9478,\; \sum xy = 4576.49$) và $S_{xx} = 61.27064,\; S_{xy} = 692.192$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 11.2973$, $\hat{\beta}_0 \approx 4.8251$, viết phương trình $\hat{y} = 4.8251 + 11.2973 x$ và giải thích ý nghĩa $\hat{\beta}_1$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thay $x = 3\ \text{V}$ vào mô hình và dự đoán đúng $\hat{y}(3) \approx 38.7170\ \text{kW/m}^2$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Dữ liệu có $n = 10$ cặp với các giá trị $x_i$ thập phân đến $2$ chữ số; bấm chế độ thống kê 2 biến trên máy tính cầm tay để lấy chính xác $\sum x_i, \sum y_i, \sum x_i^2, \sum x_i y_i$.`,
          String.raw`Tính $\hat{\beta}_1 = S_{xy}/S_{xx}$ và $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$, giải thích rõ đơn vị ($\text{kW/m}^2$ trên mỗi $1\ \text{V}$), sau đó nội suy tại $x = 3 \in [1.08;\; 8.69]$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phương trình hồi quy tuyến tính đơn $y$ theo $x$`,
            formula: String.raw`\begin{aligned}
n &= 10, \quad \sum_{i=1}^{10} x_i = 56.54 \implies \bar{x} = 5.654, \qquad \sum_{i=1}^{10} y_i = 687 \implies \bar{y} = 68.7 \\
\sum_{i=1}^{10} x_i^2 &= 380.9478, \qquad \sum_{i=1}^{10} x_i y_i = 4576.49 \\
S_{xx} &= 380.9478 - 10(5.654)^2 = 380.9478 - 319.67716 = 61.27064 \\
S_{xy} &= 4576.49 - 10(5.654)(68.7) = 4576.49 - 3884.298 = 692.192 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{692.192}{61.27064} \approx 11.2973 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1\bar{x} = 68.7 - 11.297287 \times 5.654 \approx 4.8251 \\
\hat{y} &= 4.8251 + 11.2973 x
\end{aligned}`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 11.2973$:** Khi sức điện động đầu ra của thiết bị đo tăng thêm $1\ \text{V}$ (trong miền khảo sát $1.08$–$8.69\ \text{V}$), dòng bức xạ trung bình tăng thêm khoảng $11.2973\ \text{kW/m}^2$. (Ghi chú thêm: $R^2 \approx 0.9844$, $r \approx 0.9922$, quan hệ tuyến tính rất mạnh.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán dòng bức xạ tại $x = 3\ \text{V}$`,
            formula: String.raw`\hat{y}(3) = 4.8251 + 11.2973 \times 3 = 38.7170\ \text{kW/m}^2`,
            condition: String.raw`Cả cách giữ nguyên hệ số chính xác ($4.825140 + 11.297287 \times 3 = 38.717001$) và dùng hệ số đã làm tròn $4$ chữ số đều cho đúng $38.7170\ \text{kW/m}^2$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhập nhầm $x$ và $y$ ngược nhau khi bấm máy tính thống kê 2 biến (phải hồi quy $y$ theo $x$).`,
          String.raw`Quên kèm đơn vị $\text{V}$ và $\text{kW/m}^2$ khi giải thích ý nghĩa hệ số góc $\hat{\beta}_1$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2024–2025 (Ca 2)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 (TOC #7) — HK 3 · 2024–2025 (CLC, 04/8/2025, CK2425-3 / MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 15–16, trang in 14–15)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2425-hk3-clc',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 3 (CLC) · 2024–2025 — Xác suất thống kê',
    subtitle: '3 bài tự luận thật · Mã HP gốc MTH00040 (CK2425-3) · Thi ngày 04/8/2025',
    yearLabel: 'Đề thi thật · CK3 2024–2025 (CLC)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 3 năm học 2024–2025 (CLC, ngày 04/8/2025, Mã lưu trữ CK2425-3 / Mã HP gốc MTH00040)** — gồm **3 câu tự luận** ($4.0 + 3.0 + 3.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Đề gốc in mã môn **MTH00040**; các phép tính làm tròn đến **4 chữ số thập phân**, đối chiếu Phụ lục 1–2 của tuyển tập (Trang 90–91 chuẩn HCMUS).`,
      String.raw`Nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 15–16).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2425hk3-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Dữ liệu thô, Khoảng tin cậy & Kiểm định Kỳ vọng (Biết σ)',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Một viện nghiên cứu đang phân tích nồng độ oxy hòa tan (đơn vị: $\text{mg/l}$) trong nước ở hai khu vực sông khác nhau: Khu A (gần rừng đầu nguồn) và Khu B (gần khu dân cư). Ở mỗi khu vực họ thu thập $16$ mẫu và đo được nồng độ oxy như bảng bên dưới.

Biết rằng nồng độ oxy ở cả hai khu vực đều có phân phối chuẩn và đều có độ lệch chuẩn bằng $0.2\ \text{mg/l}$.

(a) Tìm khoảng tin cậy $97\%$ cho nồng độ oxy trung bình ở khu A.
(b) Nếu muốn sai số ước lượng trong (a) không vượt quá $0.05\ \text{mg/l}$, cần lấy ít nhất bao nhiêu mẫu?
(c) Có ý kiến cho rằng nồng độ oxy trung bình ở khu A lớn hơn $6.9\ \text{mg/l}$. Hãy kiểm định ý kiến đó ở mức ý nghĩa $3\%$.
(d) Kiểm định xem có sự khác biệt có ý nghĩa thống kê giữa nồng độ oxy trung bình ở khu A và khu B hay không (mức ý nghĩa $3\%$).`,
        promptTable: {
          headers: ['Khu vực', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16'],
          rows: [
            ['Khu A', '6.8', '7.1', '6.9', '7.0', '6.7', '7.2', '7.0', '6.8', '6.9', '7.1', '6.9', '7.0', '6.8', '7.2', '7.1', '6.9'],
            ['Khu B', '6.3', '6.1', '6.2', '6.4', '6.5', '6.3', '6.2', '6.1', '6.3', '6.2', '6.4', '6.3', '6.2', '6.4', '6.1', '6.2'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng trung bình mẫu từ dữ liệu thô: $\bar{x}_A = \frac{111.4}{16} = 6.9625$, $\bar{x}_B = \frac{100.2}{16} = 6.2625$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tra $z_{0.985} = 2.17$, tính $\varepsilon = 0.1085$ và KTC $97\%$ cho $\mu_A$ là $[6.8540;\; 7.0710]$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập $n \ge \left(\frac{2.17 \times 0.2}{0.05}\right)^2 = 75.3424$ và làm tròn lên $n_{\min} = 76$ mẫu`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Đặt $H_0: \mu_A \le 6.9$, $H_1: \mu_A > 6.9$; tính $z_0 = 1.2500 < z_{0.97} \approx 1.8808$ (tra bảng $1.88$) và không bác bỏ $H_0$`,
            points: 0.75,
          },
          {
            id: 'r5',
            label: String.raw`Câu (d): Đặt $H_0: \mu_A = \mu_B$, $H_1: \mu_A \ne \mu_B$; tính $z_0 \approx 9.8995 > z_{0.985} = 2.17$ và bác bỏ $H_0$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Cộng cẩn thận $16$ số liệu ở mỗi dòng để tránh sai sót từ đầu: $\sum x_A = 111.4 \implies \bar{x}_A = 6.9625$; $\sum x_B = 100.2 \implies \bar{x}_B = 6.2625$.`,
          String.raw`Đề đã cho biết **độ lệch chuẩn tổng thể** $\sigma = 0.2\ \text{mg/l}$ cho cả hai khu vực, nên không cần tính $s_A, s_B$ và dùng hoàn toàn **phân phối Chuẩn tắc $Z$**.`,
          String.raw`Tra bảng Phụ lục 1: với KTC $97\%$ và kiểm định 2 phía $\alpha = 3\%$, $\Phi(2.17) = 0.9850$ tròn đẹp; với kiểm định 1 phía $\alpha = 3\%$, $z_{0.97} \approx 1.8808$ (tra bảng $1.88$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính trung bình mẫu & Câu (a) — KTC $97\%$ cho $\mu_A$`,
            formula: String.raw`\begin{aligned}
\bar{x}_A &= \frac{111.4}{16} = 6.9625\ \text{mg/l}, \qquad \bar{x}_B = \frac{100.2}{16} = 6.2625\ \text{mg/l} \\
1 - \alpha &= 0.97 \implies z_{1 - \alpha/2} = z_{0.985} = 2.17 \\
\varepsilon &= z_{0.985}\frac{\sigma}{\sqrt{n_A}} = 2.17 \times \frac{0.2}{\sqrt{16}} = 2.17 \times 0.05 = 0.1085 \\
\text{CI}_{97\%}(\mu_A) &: 6.9625 \pm 0.1085 = [6.8540;\; 7.0710]\ \text{mg/l}
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1: $\Phi(2.17) = 0.9850$ (chính xác $2.170090$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu để $\varepsilon \le 0.05\ \text{mg/l}$`,
            formula: String.raw`\begin{aligned}
n \ge \left(\frac{z_{0.985}\,\sigma}{0.05}\right)^2 &= \left(\frac{2.17 \times 0.2}{0.05}\right)^2 = (8.68)^2 = 75.3424 \\
&\implies n_{\min} = \lceil 75.3424 \rceil = 76
\end{aligned}`,
            condition: String.raw`Cần lấy ít nhất **$76$ mẫu** (dùng $z_{0.985}$ chính xác $2.170090$ cho $75.3487 \to 76$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định $\mu_A > 6.9$ ở mức $\alpha = 3\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \le 6.9 \quad\text{vs}\quad H_1: \mu_A > 6.9 \\
z_0 &= \frac{\bar{x}_A - 6.9}{\sigma / \sqrt{n_A}} = \frac{6.9625 - 6.9}{0.2 / 4} = \frac{0.0625}{0.05} = 1.2500 \\
z_{1-\alpha} &= z_{0.97} \approx 1.8808 \quad (\text{Table 1: } \Phi(1.88) = 0.9699 \implies 1.88)
\end{aligned}`,
            condition: String.raw`Vì $z_0 = 1.2500 < 1.8808$ ($p\text{-value} = 1 - \Phi(1.25) = 0.1056 > 0.03$), ta **không bác bỏ $H_0$**. Ở mức ý nghĩa $3\%$, chưa đủ bằng chứng thống kê cho rằng nồng độ oxy trung bình ở khu A lớn hơn $6.9\ \text{mg/l}$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (d) — So sánh $\mu_A$ và $\mu_B$ ở mức $\alpha = 3\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A = \mu_B \quad\text{vs}\quad H_1: \mu_A \ne \mu_B \\
z_0 &= \frac{\bar{x}_A - \bar{x}_B}{\sigma\sqrt{\dfrac{1}{n_A} + \dfrac{1}{n_B}}} = \frac{6.9625 - 6.2625}{0.2\sqrt{\dfrac{1}{16} + \dfrac{1}{16}}} \approx \frac{0.70}{0.070711} \approx 9.8995 \\
z_{1-\alpha/2} &= z_{0.985} = 2.17
\end{aligned}`,
            condition: String.raw`Vì $|z_0| \approx 9.8995 > 2.17$ ($p\text{-value} \approx 0 < 0.03$), ta **bác bỏ $H_0$**. Có sự khác biệt rất có ý nghĩa thống kê về nồng độ oxy hòa tan trung bình giữa khu A và khu B ở mức ý nghĩa $3\%$.`,
          },
        ],
        pitfalls: [
          String.raw`Tốn thời gian tính $s_A, s_B$ rồi dùng Student $t$ mặc dù đề đã cho biết $\sigma = 0.2\ \text{mg/l}$ cho cả hai khu vực.`,
          String.raw`Nhầm $z_{0.985}$ (câu a, d) với $z_{0.97}$ (câu c).`,
        ],
        relatedTopicId: 'MTH00044-c5-t2',
        sourceTag: 'dethi_cuoiky.pdf · CK3 2024–2025 (CLC)',
      },
      {
        id: 'mth00044-dtck-2425hk3-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Khoảng tin cậy & Kiểm định Tỷ lệ (Vi khuẩn E. coli)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Hai trung tâm xét nghiệm X và Y cùng kiểm tra khả năng phát hiện vi khuẩn E. coli trong mẫu nước sinh hoạt.
- Trung tâm X xét nghiệm $180$ mẫu, trong đó có $160$ kết quả dương tính.
- Trung tâm Y xét nghiệm $150$ mẫu, trong đó có $120$ kết quả dương tính.

(a) Tìm khoảng tin cậy $98\%$ cho tỷ lệ kết quả dương tính ở trung tâm X.
(b) Với mức ý nghĩa $2\%$, kiểm định xem tỷ lệ kết quả dương tính ở trung tâm X có lớn hơn $0.85$ hay không.
(c) Với mức ý nghĩa $2\%$, kiểm định xem liệu tỷ lệ kết quả dương tính ở hai trung tâm có khác nhau hay không.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\hat{p}_X = \frac{160}{180} = \frac{8}{9} \approx 0.8889$, tra $z_{0.99} \approx 2.3263$ (tra bảng $2.33$), tính $\varepsilon \approx 0.0545$ (hoặc $0.0546$) và KTC $98\%$ là $[0.8344;\; 0.9434]$ (tra bảng $[0.8343;\; 0.9435]$)`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Đặt $H_0: p_X \le 0.85$, $H_1: p_X > 0.85$; tính $z_0 \approx 1.4612 < z_{0.98} \approx 2.0537$ (tra bảng $2.05$) và không bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $\hat{p}_Y = 0.80$, tỷ lệ gộp $\hat{p} = \frac{280}{330} \approx 0.8485$, $z_0 \approx 2.2424 < z_{0.99} \approx 2.3263$ (tra bảng $2.33$) và kết luận không bác bỏ $H_0$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Giữ nguyên phân số $\hat{p}_X = \frac{8}{9}$, $\hat{p}_Y = \frac{4}{5} = 0.80$, $\hat{p} = \frac{280}{330} = \frac{28}{33}$ trong các phép tính trung gian để tránh sai số làm tròn.`,
          String.raw`Chú ý câu (c) rất dễ bẫy: $z_0 \approx 2.2424$ sẽ bác bỏ ở $\alpha = 5\%$ ($z_{0.975} = 1.96$), nhưng đề yêu cầu **$\alpha = 2\%$** ($z_{0.99} \approx 2.3263$, $p\text{-value} \approx 0.0249 > 0.02$) nên **không bác bỏ $H_0$**!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $98\%$ cho $p_X$`,
            formula: String.raw`\begin{aligned}
\hat{p}_X &= \frac{160}{180} = \frac{8}{9} \approx 0.8889, \qquad z_{0.99} \approx 2.3263 \quad (\text{Table 1: } 2.33) \\
\varepsilon &= 2.326348\sqrt{\frac{\frac{8}{9}\cdot\frac{1}{9}}{180}} \approx 2.326348 \times 0.023424 \approx 0.0545 \\
\text{CI}_{98\%}(p_X) &: 0.8889 \pm 0.0545 = [0.8344;\; 0.9434]
\end{aligned}`,
            condition: String.raw`Nếu lấy $z_{0.99} = 2.33$ theo Phụ lục 1 ($\Phi(2.33) = 0.9901$) thì $\varepsilon \approx 0.0546$ và KTC là $[0.8343;\; 0.9435]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định $p_X > 0.85$ ở mức $\alpha = 2\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: p_X \le 0.85 \quad\text{vs}\quad H_1: p_X > 0.85 \\
z_0 &= \frac{\hat{p}_X - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n_X}}} = \frac{\frac{8}{9} - 0.85}{\sqrt{\dfrac{0.85 \times 0.15}{180}}} = \frac{0.038889}{0.026615} \approx 1.4612 \\
z_{1-\alpha} &= z_{0.98} \approx 2.0537 \quad (\text{Table 1: } 2.05)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 1.4612 < 2.0537$ ($p\text{-value} \approx 0.0720 > 0.02$), ta **không bác bỏ $H_0$**. Ở mức ý nghĩa $2\%$, chưa đủ bằng chứng thống kê cho thấy tỷ lệ dương tính ở trung tâm X lớn hơn $0.85$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — So sánh hai tỷ lệ $p_X$ và $p_Y$ ở mức $\alpha = 2\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: p_X = p_Y \quad\text{vs}\quad H_1: p_X \ne p_Y \\
\hat{p}_X &= \frac{8}{9} \approx 0.8889, \qquad \hat{p}_Y = \frac{120}{150} = 0.8000 \\
\hat{p} &= \frac{160 + 120}{180 + 150} = \frac{280}{330} = \frac{28}{33} \approx 0.8485 \\
z_0 &= \frac{\frac{8}{9} - 0.80}{\sqrt{\frac{28}{33}\cdot\frac{5}{33}\left(\frac{1}{180} + \frac{1}{150}\right)}} \approx \frac{0.088889}{0.039639} \approx 2.2424 \\
z_{1-\alpha/2} &= z_{0.99} \approx 2.3263 \quad (\text{Table 1: } 2.33)
\end{aligned}`,
            condition: String.raw`Vì $|z_0| \approx 2.2424 < 2.3263$ ($p\text{-value} \approx 0.0249 > 0.02$), ta **không bác bỏ $H_0$**. Ở mức ý nghĩa $2\%$, chưa đủ bằng chứng để kết luận tỷ lệ phát hiện dương tính ở hai trung tâm là khác nhau.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (c), dùng nhầm ngưỡng một phía $z_{0.98} = 2.05$ thay vì hai phía $z_{0.99} = 2.33$ sẽ dẫn đến kết luận bác bỏ $H_0$ trái ngược hoàn toàn!`,
          String.raw`Làm tròn $\hat{p}_X \approx 0.89$ quá sớm làm thay đổi đáng kể tử số $0.89 - 0.85 = 0.04$ ở câu (b).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK3 2024–2025 (CLC)',
      },
      {
        id: 'mth00044-dtck-2425hk3-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Hồi quy tuyến tính đơn từ các tổng thống kê & R²',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nhóm nghiên cứu đánh giá sự ảnh hưởng của nhiệt độ ($x$, đơn vị: $^\circ\text{C}$) đến tốc độ tăng trưởng của một loại vi khuẩn ($y$, đơn vị: đơn vị tế bào/giờ). Dữ liệu từ $10$ thí nghiệm cho các tổng sau:
$$\sum_{i=1}^{10} x = 200, \qquad \sum_{i=1}^{10} y = 400, \qquad \sum_{i=1}^{10} x^2 = 5100, \qquad \sum_{i=1}^{10} y^2 = 20500, \qquad \sum_{i=1}^{10} xy = 10100.$$

(a) Tìm phương trình hồi quy tuyến tính biểu diễn tốc độ tăng trưởng $y$ theo nhiệt độ $x$, dạng: $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.
(b) Giải thích ý nghĩa của hệ số góc $\hat{\beta}_1$, và ước lượng tốc độ tăng trưởng khi nhiệt độ là $30^\circ\text{C}$.
(c) Tính hệ số xác định $R^2$ và nêu ý nghĩa của nó trong bối cảnh bài toán.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\bar{x} = 20,\; \bar{y} = 40$, $S_{xx} = 1100$, $S_{yy} = 4500$, $S_{xy} = 2100$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 = \frac{21}{11} \approx 1.9091$, $\hat{\beta}_0 = \frac{20}{11} \approx 1.8182$ và phương trình $\hat{y} = 1.8182 + 1.9091 x$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải thích đúng ý nghĩa $\hat{\beta}_1$ và ước lượng tại $x = 30^\circ\text{C}$ được $\hat{y} = \frac{650}{11} \approx 59.0909$ đơn vị tế bào/giờ`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Tính đúng $R^2 = \frac{49}{55} \approx 0.8909$ ($89.09\%$) và nêu rõ ý nghĩa trong bối cảnh bài toán`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đề cho sẵn $5$ tổng nên tính trực tiếp $\bar{x} = 20$, $\bar{y} = 40$, $S_{xx} = 5100 - 10(400) = 1100$, $S_{yy} = 20500 - 10(1600) = 4500$, $S_{xy} = 10100 - 10(800) = 2100$.`,
          String.raw`Giữ dạng phân số gọn $\hat{\beta}_1 = \frac{21}{11}$, $\hat{\beta}_0 = \frac{20}{11}$ khi tính $\hat{y}(30) = \frac{20 + 630}{11} = \frac{650}{11} \approx 59.0909$ rồi làm tròn $4$ chữ số thập phân.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm phương trình hồi quy tuyến tính $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$`,
            formula: String.raw`\begin{aligned}
\bar{x} &= \frac{200}{10} = 20, \qquad \bar{y} = \frac{400}{10} = 40 \\
S_{xx} &= 5100 - 10(20)^2 = 1100 \\
S_{yy} &= 20500 - 10(40)^2 = 4500 \\
S_{xy} &= 10100 - 10(20)(40) = 2100 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{2100}{1100} = \frac{21}{11} \approx 1.9091 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1\bar{x} = 40 - \frac{21}{11}\times 20 = \frac{20}{11} \approx 1.8182 \\
\hat{y} &= 1.8182 + 1.9091 x
\end{aligned}`,
            condition: String.raw`Tất cả giá trị cuối làm tròn đến $4$ chữ số thập phân.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Ý nghĩa của $\hat{\beta}_1$ và dự báo tại $x = 30^\circ\text{C}$`,
            formula: String.raw`\hat{y}(30) = \frac{20}{11} + \frac{21}{11}\times 30 = \frac{650}{11} \approx 59.0909`,
            condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 1.9091$:** Khi nhiệt độ môi trường tăng thêm $1^\circ\text{C}$ (trong miền nhiệt độ thí nghiệm), tốc độ tăng trưởng trung bình của vi khuẩn tăng thêm khoảng $1.9091$ đơn vị tế bào/giờ. Tại $30^\circ\text{C}$, tốc độ tăng trưởng ước lượng là **$59.0909$ đơn vị tế bào/giờ** (thay hệ số làm tròn $1.8182 + 1.9091 \times 30$ cho $59.0912$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Hệ số xác định $R^2$ và ý nghĩa`,
            formula: String.raw`R^2 = \frac{S_{xy}^2}{S_{xx}\,S_{yy}} = \frac{2100^2}{1100 \times 4500} = \frac{4410000}{4950000} = \frac{49}{55} \approx 0.8909`,
            condition: String.raw`**Ý nghĩa:** Khoảng **$89.09\%$** sự biến thiên của tốc độ tăng trưởng vi khuẩn $y$ được giải thích bởi mối quan hệ tuyến tính với nhiệt độ $x$; $10.91\%$ còn lại do các yếu tố khác hoặc sai số ngẫu nhiên. Mô hình hồi quy tuyến tính có mức độ phù hợp cao ($r = +\sqrt{R^2} \approx 0.9439$).`,
          },
        ],
        pitfalls: [
          String.raw`Quên nhân $n = 10$ trong công thức $S_{xx} = \sum x^2 - n\bar{x}^2$ (hoặc chia nhầm cho $n^2$).`,
          String.raw`Viết $R^2 = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}} \approx 0.9439$ (nhầm hệ số tương quan $r$ với hệ số xác định $R^2$).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK3 2024–2025 (CLC)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 (TOC #9) — HK I · 2023–2024 (CQ, MTH00040)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 17–18, trang in 16–17)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2324-hk1-cq',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 1 (Hệ Chính quy) · 2023–2024 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Mã HP gốc MTH00040 (CQ) · Độc lập với đề CNTT Ca 2',
    yearLabel: 'Đề thi thật · CK1 2023–2024 (CQ)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ I năm học 2023–2024 (Hệ Chính quy — CQ, Mã HP gốc MTH00040)** — gồm **4 câu tự luận** ($3.0 + 2.5 + 3.0 + 1.5 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Đề này hoàn toàn độc lập với đề **CNTT Ca 2 HK1 2023–2024** (` + '`mock-MTH00044-2023-2024-cntt-ca2`' + String.raw`); có bài toán đặc trưng Welch $t$-test lệch mốc $D_0 = 10$ ở Câu 2(a) và tìm ngược cỡ mẫu $n$ từ xấp xỉ chuẩn ở Câu 4(c).`,
      String.raw`Lưu ý nguyên bản Câu 2(a) viết ngắn gọn *"lớn hơn $10\ \text{N/mm}^2$"* (ngữ cảnh so sánh hai phương pháp: lớn hơn phương pháp thông thường $10\ \text{N/mm}^2$, tức $\mu_1 - \mu_2 > 10$). Nguồn số hóa: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 17–18).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2324cq-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Bảng phân lớp, KTC Trung bình & Kiểm định Tỷ lệ',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một đợt kiểm tra sức khỏe sinh viên của một trường đại học, người ta thu được bảng thống kê chiều cao $X$ ($\text{cm}$) và cân nặng $Y$ ($\text{kg}$) của các sinh viên như bảng bên dưới. Giả sử chiều cao và trọng lượng của một sinh viên tuân theo phân phối chuẩn.

(a) Tìm khoảng tin cậy $97\%$ cho chiều cao trung bình của các sinh viên.
(b) Tìm khoảng tin cậy $99\%$ cho trọng lượng trung bình của những sinh viên có chiều cao trên $165\ \text{cm}$.
(c) Có ý kiến cho rằng tỷ lệ sinh viên có cân nặng từ $70\ \text{kg}$ trở lên là nhiều hơn $35\%$. Hãy cho kết luận về ý kiến trên với mức ý nghĩa $1\%$.`,
        promptTable: {
          headers: ['Chỉ tiêu', '150–155', '155–160', '160–165', '165–170', '170–175', '175–180'],
          rows: [
            ['Y (kg)', '50', '54', '62', '65', '70', '76'],
            ['Số người', '7', '14', '33', '27', '23', '19'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Lấy tâm lớp $X \in \{152.5, 157.5, 162.5, 167.5, 172.5, 177.5\}$, tính $n = 123$, $\bar{x} \approx 166.6463$, $s_X \approx 7.1204$ và KTC $97\%$ ($z_{0.985} = 2.17$) là $[165.2532;\; 168.0395]$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Lọc nhóm $X > 165\ \text{cm}$ ($n_1 = 69$, $Y \in \{65, 70, 76\}$), tính $\bar{y}_1 \approx 69.6957$, $s_{Y_1} \approx 4.4600$ và KTC $99\%$ là $[68.3126;\; 71.0787]$ (tra $z=2.58$: $[68.3104;\; 71.0809]$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính $k = 23 + 19 = 42$, $\hat{p} = \frac{42}{123} \approx 0.3415$, $z_0 \approx -0.1985 < z_{0.99} \approx 2.3263$ và kết luận chưa đủ cơ sở bác bỏ $H_0$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Bảng cho $X$ theo $6$ khoảng lớp đều rộng $5\ \text{cm}$, thay mỗi lớp bằng giá trị giữa $152.5, 157.5, 162.5, 167.5, 172.5, 177.5$. Tổng cỡ mẫu $n = 7 + 14 + 33 + 27 + 23 + 19 = 123 > 30$, dùng xấp xỉ chuẩn $z_{0.985} = 2.17$.`,
          String.raw`Câu (b): Chú ý điều kiện lọc **chiều cao trên $165\ \text{cm}$** chỉ lấy $3$ cột cuối (` + '`165–170`' + String.raw`, ` + '`170–175`' + String.raw`, ` + '`175–180`' + String.raw`), với cỡ mẫu $n_1 = 27 + 23 + 19 = 69 > 30$.`,
          String.raw`Câu (c): Sinh viên có cân nặng từ $70\ \text{kg}$ trở lên nằm ở $2$ cột cuối ($Y = 70$ và $Y = 76$), nên $k = 23 + 19 = 42$, tỷ lệ mẫu $\hat{p} = 42/123 \approx 0.3415 < 0.35$ — chắc chắn không thể bác bỏ $H_0: p \le 0.35$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $97\%$ cho chiều cao trung bình $\mu_X$`,
            formula: String.raw`\begin{aligned}
n &= 7 + 14 + 33 + 27 + 23 + 19 = 123 \\
\sum n_i x_i &= 20497.5 \implies \bar{x} = \frac{20497.5}{123} \approx 166.6463\ \text{cm} \\
\sum n_i x_i^2 &= 3422018.75 \implies s_X^2 = \frac{3422018.75 - 123\bar{x}^2}{122} \approx 50.6997 \implies s_X \approx 7.1204\ \text{cm} \\
\varepsilon_X &= z_{0.985}\frac{s_X}{\sqrt{n}} = 2.17 \times \frac{7.120374}{\sqrt{123}} \approx 1.3932 \\
\text{CI}_{97\%}(\mu_X) &: 166.6463 \pm 1.3932 \approx [165.2532;\; 168.0395]\ \text{cm}
\end{aligned}`,
            condition: String.raw`Mẫu lớn ($n = 123 > 30$), dùng phân vị chuẩn $z_{0.985} = 2.17$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Khoảng tin cậy $99\%$ cho trọng lượng TB nhóm $X > 165\ \text{cm}$`,
            formula: String.raw`\begin{aligned}
n_1 &= 27 + 23 + 19 = 69 \\
\sum n_i y_i &= 27(65) + 23(70) + 19(76) = 4809 \implies \bar{y}_1 = \frac{4809}{69} \approx 69.6957\ \text{kg} \\
\sum n_i y_i^2 &= 27(65^2) + 23(70^2) + 19(76^2) = 336519 \\
s_{Y_1}^2 &= \frac{336519 - 69\bar{y}_1^2}{68} \approx 19.8913 \implies s_{Y_1} \approx 4.4600\ \text{kg} \\
\varepsilon_Y &= z_{0.995}\frac{s_{Y_1}}{\sqrt{n_1}} = 2.575829 \times \frac{4.459967}{\sqrt{69}} \approx 1.3830 \\
\text{CI}_{99\%}(\mu_{Y|X>165}) &: 69.6957 \pm 1.3830 \approx [68.3126;\; 71.0787]\ \text{kg}
\end{aligned}`,
            condition: String.raw`Do $n_1 = 69 > 30$, chuẩn HCMUS dùng $z_{0.995}$ (nếu tra bảng $2.58$ thì $\varepsilon_Y \approx 1.3852$, KTC $[68.3104;\; 71.0809]$; nếu dùng $t_{0.995;\; 68} \approx 2.6501$ thì KTC $[68.2728;\; 71.1185]$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định tỷ lệ sinh viên nặng $\ge 70\ \text{kg}$ lớn hơn $35\%$ ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p \le 0.35 \quad\text{vs}\quad H_1: p > 0.35 \\
k &= 23 + 19 = 42, \qquad \hat{p} = \frac{42}{123} \approx 0.3415 \\
z_0 &= \frac{\hat{p} - 0.35}{\sqrt{\dfrac{0.35 \times 0.65}{123}}} = \frac{-0.008537}{0.043007} \approx -0.1985 \\
z_{0.99} &\approx 2.3263 \quad (\text{Table 1: } 2.33)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx -0.1985 < 2.3263$, ta **không bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, không đủ bằng chứng để khẳng định tỷ lệ sinh viên có cân nặng từ $70\ \text{kg}$ trở lên nhiều hơn $35\%$.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), quên lọc riêng $3$ cột $X > 165\ \text{cm}$ mà lấy nhầm toàn bộ $123$ sinh viên.`,
          String.raw`Chia phương sai mẫu cho $n$ thay vì $n - 1$ (đặc biệt ảnh hưởng đáng kể ở $n_1 = 69$).`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2023–2024 (CQ)',
      },
      {
        id: 'mth00044-dtck-2324cq-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Kiểm định Welch t (Phương sai khác nhau) & So sánh 2 Tỷ lệ',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một kỹ sư muốn so sánh độ bền kéo của các thanh thép được sản xuất bằng phương pháp thông thường và phương pháp thử nghiệm (độ bền kéo của kim loại là thước đo khả năng chống bị xé rách khi kéo theo chiều dọc). Để so sánh, kỹ sư chọn ngẫu nhiên các thanh thép được sản xuất bằng hai phương pháp và ghi lại độ bền kéo như sau (tính bằng $\text{N/mm}^2$):
- **Phương pháp thử nghiệm:** $395,\; 389,\; 421,\; 394,\; 407,\; 411,\; 389,\; 402,\; 422,\; 416,\; 402,\; 408,\; 400,\; 386,\; 411,\; 405,\; 389$
- **Phương pháp thông thường:** $362,\; 352,\; 380,\; 382,\; 413,\; 384,\; 400,\; 378,\; 419,\; 379,\; 384,\; 388,\; 372,\; 383$

(a) Với mức ý nghĩa $\alpha = 1\%$, kỹ sư có thể khẳng định rằng phương pháp thí nghiệm tạo ra thép có độ bền kéo trung bình lớn hơn $10\ \text{N/mm}^2$ không? Kỹ sư có nên khuyến nghị sử dụng phương pháp thử nghiệm không? Giả sử phương sai hai tổng thể khác nhau.
(b) Những thanh thép đạt chất lượng tốt là những thanh có độ bền kéo ít nhất là $390\ \text{N/mm}^2$. Phương pháp nào có tỷ lệ tạo ra thanh thép đạt chất lượng tốt lớn hơn? Thực hiện kiểm định với mức ý nghĩa $\alpha = 0.05$. Tính $p$-giá trị.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $n_1 = 17,\; \bar{x}_1 \approx 402.7647,\; s_1 \approx 11.3442$ và $n_2 = 14,\; \bar{x}_2 = 384.0000,\; s_2 \approx 17.6983$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Đặt $H_0: \mu_1 - \mu_2 \le 10$, $H_1: \mu_1 - \mu_2 > 10$; tính Welch $t_0 \approx 1.6017$, $df \approx 21.30 \to 21$, tra $t_{0.99;\; 21} = 2.5176$ và kết luận chưa đủ bằng chứng khuyến nghị`,
            points: 0.9,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đếm chính xác số thanh đạt $\ge 390$: $k_1 = 13/17 \approx 0.7647$, $k_2 = 3/14 \approx 0.2143$, tính $\hat{p} = 16/31 \approx 0.5161$ và $z_0 \approx 3.0518$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính đúng $p$-giá trị ($0.0023$ hai phía / $0.0011$ một phía), so sánh $\alpha = 0.05$ và kết luận phương pháp thử nghiệm có tỷ lệ đạt tốt cao hơn`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đếm kỹ số phần tử mỗi mẫu: mẫu thử nghiệm có $n_1 = 17$ thanh, mẫu thông thường có $n_2 = 14$ thanh.`,
          String.raw`Câu (a): Phương sai hai tổng thể khác nhau $\implies$ dùng **kiểm định Welch $t$** với hiệu giả thuyết $D_0 = 10$ (ngữ cảnh so sánh: trung bình phương pháp thử nghiệm vượt phương pháp thông thường hơn $10\ \text{N/mm}^2$). Bậc tự do Welch $df \approx 21.30$ làm tròn xuống $21$.`,
          String.raw`Câu (b): Đếm số phần tử $\ge 390\ \text{N/mm}^2$: nhóm thử nghiệm loại $4$ số ($389, 389, 386, 389$) còn $13/17$; nhóm thông thường chỉ có $3$ số ($413, 400, 419$) nên $3/14$. Kiểm định so sánh hai tỷ lệ với $\alpha = 0.05$ và tính $p$-giá trị.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Đặc trưng mẫu và kiểm định Welch $t$ ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
(1) &: n_1 = 17, \quad \sum x_{1i} = 6847 \implies \bar{x}_1 = \frac{6847}{17} \approx 402.7647, \quad s_1 \approx 11.3442 \\
(2) &: n_2 = 14, \quad \sum x_{2i} = 5376 \implies \bar{x}_2 = \frac{5376}{14} = 384.0000, \quad s_2 \approx 17.6983 \\
H_0 &: \mu_1 - \mu_2 \le 10 \quad\text{vs}\quad H_1: \mu_1 - \mu_2 > 10 \\
SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} = \sqrt{\frac{128.6912}{17} + \frac{313.2308}{14}} = \sqrt{7.5701 + 22.3736} \approx 5.4721 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2 - 10}{SE} = \frac{402.7647 - 384.0000 - 10}{5.4721} = \frac{8.7647}{5.4721} \approx 1.6017 \\
df &= \frac{\left(\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}\right)^2}{\dfrac{(s_1^2/n_1)^2}{n_1 - 1} + \dfrac{(s_2^2/n_2)^2}{n_2 - 1}} = \frac{(29.9437)^2}{\dfrac{57.3060}{16} + \dfrac{500.5790}{13}} = \frac{896.6251}{42.0877} \approx 21.30 \to 21 \\
t_{0.99;\; 21} &= 2.5176
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 1.6017 < 2.5176$ ($p\text{-value} \approx 0.0621 > 0.01$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, chưa đủ bằng chứng thống kê khẳng định phương pháp thử nghiệm tạo độ bền kéo trung bình cao hơn phương pháp thông thường trên $10\ \text{N/mm}^2$, do đó kỹ sư **chưa nên khuyến nghị** chuyển sang phương pháp thử nghiệm theo tiêu chuẩn vượt $10\ \text{N/mm}^2$ này.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — So sánh tỷ lệ thanh thép đạt chất lượng tốt ($\ge 390\ \text{N/mm}^2$, $\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
k_1 &= 13,\; n_1 = 17 \implies \hat{p}_1 = \frac{13}{17} \approx 0.7647 \\
k_2 &= 3,\; n_2 = 14 \implies \hat{p}_2 = \frac{3}{14} \approx 0.2143 \\
\hat{p} &= \frac{13 + 3}{17 + 14} = \frac{16}{31} \approx 0.5161 \\
H_0 &: p_1 = p_2 \quad\text{vs.}\quad H_1: p_1 \ne p_2 \quad (\text{or } H_1: p_1 > p_2) \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{17} + \dfrac{1}{14}\right)}} \approx \frac{0.550420}{0.180358} \approx 3.0518 \\
p\text{-value (two-sided)} &= 2\big[1 - \Phi(3.0518)\big] \approx 2(1 - 0.9989) = 0.0022 \quad (\text{exact: } 0.0023)
\end{aligned}`,
            condition: String.raw`Nếu đặt một phía $H_1: p_1 > p_2$ thì $p\text{-value} = 1 - \Phi(3.0518) \approx 0.0011$. Ở cả hai cách, $p\text{-value} \ll 0.05$ nên ta **bác bỏ $H_0$**: phương pháp **thử nghiệm** có tỷ lệ tạo ra thanh thép đạt chất lượng tốt cao hơn rõ rệt so với phương pháp thông thường. (Ghi chú: do $n_1 = 17,\; n_2 = 14$ khá nhỏ, phép kiểm định $z$ là chuẩn chấm thi đại cương XSTK.)`,
          },
        ],
        pitfalls: [
          String.raw`Đếm nhầm thanh $389\ \text{N/mm}^2$ vào nhóm đạt $\ge 390\ \text{N/mm}^2$ (có tới $3$ thanh $389$ ở nhóm thử nghiệm!).`,
          String.raw`Dùng nhầm công thức phương sai gộp $s_p^2$ ở câu (a) dù đề ghi rõ *"Giả sử phương sai hai tổng thể khác nhau"*.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2023–2024 (CQ)',
      },
      {
        id: 'mth00044-dtck-2324cq-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Hồi quy tuyến tính đơn, R² & Hệ số tương quan âm',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nghiên cứu về mối liên hệ giữa tỷ lệ che phủ của rừng ($X$ – đơn vị: $\%$) và nhiệt độ trung bình trong năm ($Y$ – đơn vị: $^\circ\text{C}$), khảo sát tại $15$ quốc gia (các quốc gia này có cùng kiểu khí hậu nhiệt đới), thu được dữ liệu sau:
$$\sum_{j=1}^{15} x_j = 595.68; \quad \sum_{j=1}^{15} y_j = 391.35; \quad \sum_{j=1}^{15} x_j^2 = 28491.34; \quad \sum_{j=1}^{15} y_j^2 = 10403.11; \quad \sum_{j=1}^{15} x_j y_j = 14730.36.$$

(a) Tìm phương trình đường thẳng hồi quy tuyến tính bằng phương pháp bình phương nhỏ nhất. Cho nhận xét về mô hình.
(b) Nếu một quốc gia (cùng kiểu khí hậu nhiệt đới) có tỷ lệ che phủ của rừng là $x_0 = 55\%$, dựa vào đường thẳng hồi quy tìm được ở câu (a) hãy dự đoán nhiệt độ trung bình trong năm của quốc gia đó.
(c) Tính hệ số xác định $R^2$, từ đó suy ra hệ số tương quan mẫu và nhận xét về mối liên hệ tuyến tính giữa tỷ lệ che phủ của rừng và nhiệt độ trung bình trong năm tại một quốc gia có khí hậu nhiệt đới.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\bar{x} = 39.712$, $\bar{y} = 26.09$, $S_{xx} = 4835.69584$, $S_{yy} = 192.7885$, $S_{xy} = -810.9312$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx -0.1677$, $\hat{\beta}_0 \approx 32.7496$, viết phương trình $\hat{y} = 32.7496 - 0.1677 x$ và nhận xét xu hướng nghịch biến`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dự đoán tại $x_0 = 55\%$ được $\hat{y}(55) \approx 23.5262^\circ\text{C}$ (hoặc $23.5261^\circ\text{C}$ từ hệ số làm tròn)`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Tính đúng $R^2 \approx 0.7054$, suy ra đúng dấu **âm** $r = -\sqrt{R^2} \approx -0.8399$ và nhận xét mối tương quan tuyến tính nghịch mạnh`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Chú ý $S_{xy} = 14730.36 - 15(39.712)(26.09) = -810.9312 < 0$, nghĩa là tỷ lệ che phủ rừng tăng thì nhiệt độ trung bình năm có xu hướng **giảm**.`,
          String.raw`Bẫy kinh điển ở câu (c): từ $R^2 \approx 0.7054$ suy ra hệ số tương quan mẫu $r = \operatorname{sign}(\hat{\beta}_1)\sqrt{R^2} = -\sqrt{0.705388} \approx -0.8399$ — **bắt buộc có dấu âm**!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phương trình đường thẳng hồi quy tuyến tính`,
            formula: String.raw`\begin{aligned}
\bar{x} &= \frac{595.68}{15} = 39.712, \qquad \bar{y} = \frac{391.35}{15} = 26.09 \\
S_{xx} &= 28491.34 - 15(39.712)^2 = 28491.34 - 23655.64416 = 4835.69584 \\
S_{yy} &= 10403.11 - 15(26.09)^2 = 10403.11 - 10210.3215 = 192.7885 \\
S_{xy} &= 14730.36 - 15(39.712)(26.09) = 14730.36 - 15541.2912 = -810.9312 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{-810.9312}{4835.69584} \approx -0.1677 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1\bar{x} = 26.09 - (-0.167697)(39.712) \approx 32.7496 \\
\hat{y} &= 32.7496 - 0.1677 x
\end{aligned}`,
            condition: String.raw`**Nhận xét:** Hệ số góc $\hat{\beta}_1 \approx -0.1677 < 0$ cho thấy tỷ lệ che phủ rừng và nhiệt độ trung bình năm có quan hệ tuyến tính **nghịch biến**: trung bình khi độ che phủ rừng tăng thêm $1\%$ thì nhiệt độ trung bình năm giảm khoảng $0.1677^\circ\text{C}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán nhiệt độ trung bình tại $x_0 = 55\%$`,
            formula: String.raw`\hat{y}(55) = 26.09 + \frac{-810.9312}{4835.69584}(55 - 39.712) \approx 23.5262^\circ\text{C}`,
            condition: String.raw`Nếu thay hệ số đã làm tròn $4$ chữ số ($32.7496 - 0.1677 \times 55$) được $23.5261^\circ\text{C}$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Hệ số xác định $R^2$ và hệ số tương quan mẫu $r$`,
            formula: String.raw`\begin{aligned}
R^2 &= \frac{S_{xy}^2}{S_{xx}\,S_{yy}} = \frac{(-810.9312)^2}{4835.69584 \times 192.7885} = \frac{657609.4111}{932266.5489} \approx 0.7054 \\
r &= -\sqrt{R^2} = -\sqrt{0.705388} \approx -0.8399 \quad (\hat{\beta}_1 < 0)
\end{aligned}`,
            condition: String.raw`**Nhận xét:** Khoảng **$70.54\%$** sự biến thiên của nhiệt độ trung bình năm giữa các quốc gia nhiệt đới được giải thích bởi tỷ lệ che phủ rừng. Với $r \approx -0.8399$ ($|r| > 0.8$), tồn tại **mối tương quan tuyến tính nghịch khá mạnh** giữa độ che phủ rừng và nhiệt độ trung bình năm.`,
          },
        ],
        pitfalls: [
          String.raw`Quên dấu trừ khi khai căn $r = -\sqrt{R^2} \approx -0.8399$ (mất điểm phần nhận xét tương quan nghịch!).`,
          String.raw`Nhập nhầm $x_0 = 0.55$ thay vì $x_0 = 55$ (biến $X$ đã tính theo đơn vị $\%$, thể hiện qua $\bar{x} = 39.712$).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2023–2024 (CQ)',
      },
      {
        id: 'mth00044-dtck-2324cq-q4',
        number: 4,
        section: 'Câu 4 (1.5 điểm) — Bài toán ngược Phân phối Chuẩn, Nhị thức & Tìm cỡ mẫu n',
        kind: 'written',
        points: 1.5,
        prompt: String.raw`Trong một dây chuyền đóng gói sản phẩm của một nhà máy, giả sử thời gian $X$ (phút) mà một nhân viên hoàn thành đóng gói mỗi sản phẩm là biến ngẫu nhiên tuân theo phân phối chuẩn với trung bình $\mu = 7$ phút và độ lệch chuẩn là $\sigma$ phút. Biết rằng $10\%$ số nhân viên của nhà máy hoàn thành đóng gói sản phẩm trong thời gian ít hơn $6$ phút.

(a) Tìm giá trị của $\sigma$.
(b) Chọn ngẫu nhiên $10$ nhân viên, tính xác suất để có ít hơn $2$ nhân viên hoàn thành đóng gói sản phẩm trong thời gian ít hơn $6$ phút.
(c) Nếu chọn ngẫu nhiên $n$ nhân viên ($n > 50$). Bằng cách sử dụng xấp xỉ chuẩn có hiệu chỉnh liên tục, ta tính được xác suất để có ít hơn $5$ trong số $n$ nhân viên này sẽ hoàn thành đóng gói sản phẩm trong thời gian ít hơn $6$ phút là $0.3446$. Tìm giá trị của $n$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập $\Phi\!\left(\frac{6 - 7}{\sigma}\right) = 0.10 \implies -\frac{1}{\sigma} = -1.2816$ (tra bảng $-1.28$) và giải được $\sigma \approx 0.7803$ (tra bảng $0.7813$) phút`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Nhận diện $Y \sim B(10;\; 0.10)$ và tính đúng $P(Y < 2) = P(Y=0) + P(Y=1) \approx 0.7361$`,
            points: 0.4,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Hiệu chỉnh liên tục $P(W < 5) = P(W \le 4) \approx \Phi\!\left(\frac{4.5 - 0.1n}{0.3\sqrt{n}}\right) = 0.3446 \implies z = -0.40$, giải phương trình bậc hai theo $\sqrt{n}$ được $n \approx 53.80 \implies n = 54$`,
            points: 0.6,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $P(X < 6) = 0.10 \iff \Phi\!\left(\frac{-1}{\sigma}\right) = 0.10 = 1 - 0.90$, nên $\frac{1}{\sigma} = z_{0.90} \approx 1.2816$ (tra Phụ lục 1: $\Phi(1.28) = 0.8997 \approx 0.9000$).`,
          String.raw`Câu (b): Không cần dùng $\sigma$ vì đề đã cho sẵn xác suất $p = 0.10$! "Ít hơn $2$" nghĩa là $Y \in \{0, 1\}$.`,
          String.raw`Câu (c): "Ít hơn $5$" là $W \le 4$, hiệu chỉnh liên tục thành $W_c \le 4.5$. Tra ngược Phụ lục 1: $1 - 0.3446 = 0.6554 = \Phi(0.40) \implies z = -0.40$. Giải phương trình bậc hai theo $u = \sqrt{n} > 0$: $0.1 u^2 - 0.12 u - 4.5 = 0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm độ lệch chuẩn $\sigma$`,
            formula: String.raw`\begin{aligned}
P(X < 6) &= \Phi\!\left(\frac{6 - 7}{\sigma}\right) = \Phi\!\left(-\frac{1}{\sigma}\right) = 0.10 \\
&\iff \Phi\!\left(\frac{1}{\sigma}\right) = 0.90 \implies \frac{1}{\sigma} = z_{0.90} \approx 1.2816 \quad (\text{Table 1: } 1.28) \\
\sigma &\approx \frac{1}{1.281552} \approx 0.7803\ \text{min} \quad \left(\text{table: } \frac{1}{1.28} = 0.78125 \approx 0.7813\right)
\end{aligned}`,
            condition: String.raw`Đơn vị: phút. Cả $0.7803$ (chính xác) và $0.7813$ (dùng $z = 1.28$ từ Phụ lục 1) đều chuẩn.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Tính $P(Y < 2)$ với $Y \sim B(10;\; 0.10)$`,
            formula: String.raw`\begin{aligned}
P(Y < 2) &= P(Y = 0) + P(Y = 1) \\
&= C_{10}^{0}(0.1)^0(0.9)^{10} + C_{10}^{1}(0.1)^1(0.9)^{9} \\
&= 0.348678 + 0.387420 = 0.736099 \approx 0.7361
\end{aligned}`,
            condition: String.raw`Chú ý "ít hơn $2$" là $Y < 2$, không bao gồm $Y = 2$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Tìm $n > 50$ từ xấp xỉ chuẩn có hiệu chỉnh liên tục`,
            formula: String.raw`\begin{aligned}
W &\sim B(n;\; 0.10) \implies \mu_W = 0.1n, \quad \sigma_W = \sqrt{0.1 \times 0.9\,n} = 0.3\sqrt{n} \\
P(W < 5) &= P(W \le 4) \approx P(W_c \le 4.5) = \Phi\!\left(\frac{4.5 - 0.1n}{0.3\sqrt{n}}\right) = 0.3446 \\
\text{Table 1: } &\Phi(0.40) = 0.6554 \implies \Phi(-0.40) = 1 - 0.6554 = 0.3446 \\
\implies &\frac{4.5 - 0.1n}{0.3\sqrt{n}} = -0.40 \iff 0.1n - 0.12\sqrt{n} - 4.5 = 0 \\
u = \sqrt{n} > 0: &\; 0.1 u^2 - 0.12 u - 4.5 = 0 \\
u &= \frac{0.12 + \sqrt{(-0.12)^2 + 4(0.1)(4.5)}}{0.2} = \frac{0.12 + \sqrt{1.8144}}{0.2} = \frac{0.12 + 1.346997}{0.2} \approx 7.3350 \\
\implies n &= u^2 \approx 53.8020 \implies n = 54
\end{aligned}`,
            condition: String.raw`Kiểm tra lại với số nguyên gần nhất thỏa $n > 50$: tại $n = 54$, $z = \frac{4.5 - 5.4}{0.3\sqrt{54}} \approx -0.4082 \implies \Phi(z) \approx 0.3415$ (gần $0.3446$ hơn $n = 53$ cho $0.3571$). Vậy **$n = 54$ nhân viên**.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (c), dùng nhầm $5.5$ hoặc $5$ thay vì $4.5$ cho biến cố "ít hơn $5$" ($W \le 4 \to 4.5$).`,
          String.raw`Quên dấu âm của $z = -0.40$ vì $0.3446 < 0.5$ sẽ giải ra $n \approx 38$, vi phạm điều kiện đề bài $n > 50$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'dethi_cuoiky.pdf · CK1 2023–2024 (CQ)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 5 (TOC #10) — HK II · 2023–2024 (03/05/2024, MTH00007, cho 1 tờ A4)
  // Nguồn: past-exams/MTH00044/dethi_cuoiky.pdf (trang PDF 19–20, trang in 18–19)
  // =========================================================================
  {
    id: 'mock-MTH00044-dethi-cuoiky-2324-hk2-0305',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 2 (03/05/2024) · 2023–2024 — Xác suất thống kê',
    subtitle: '3 bài tự luận thật · Mã HP gốc MTH00007 · Nổi bật: Bảng tần số 2 chiều (6.0đ)',
    yearLabel: 'Đề thi thật · CK2 2023–2024 (03/05)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ II năm học 2023–2024 (ngày 03/05/2024, Mã HP gốc MTH00007)** — gồm **3 câu tự luận** ($2.5 + 6.0 + 1.5 = 10.0$ điểm), thời gian làm bài **90 phút**. Đề gốc cho phép sử dụng **một tờ giấy cỡ A4 chép tay hoặc photo các công thức**.`,
      String.raw`Đề này hoàn toàn độc lập với đề **CK2 11/07/2024** (` + '`mock-MTH00044-2023-2024-ck2`' + String.raw`); điểm nhấn là **Câu 2 (6.0 điểm)** tích hợp đầy đủ 6 ý từ **bảng tần số kết hợp 2 chiều $(X, Y)$** (tính đặc trưng mẫu, KTC, cỡ mẫu, kiểm định tỷ lệ, kiểm định trung bình, và hồi quy $Y$ theo $X$).`,
      String.raw`Các phép tính làm tròn đến **4 chữ số thập phân**; nguồn số hóa nguyên văn: ` + '`dethi_cuoiky.pdf`' + String.raw` (trang PDF 19–20).`,
    ],
    questions: [
      {
        id: 'mth00044-dtck-2324hk2-q1',
        number: 1,
        section: 'Câu 1 (2.5 điểm) — Phân phối Chuẩn, Xấp xỉ Nhị thức & Trung bình mẫu',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Trong năm $2023$, người ta ước tính rằng chi tiêu trung bình của một sinh viên hàng tháng tại một thành phố lớn là $4\,800\,000$ đ với độ lệch chuẩn là $600\,000$ đ. Giả sử rằng chi tiêu hàng tháng $X$ của một sinh viên (được chọn ngẫu nhiên) tuân theo phân phối chuẩn.

(a) Xác suất để một sinh viên có chi tiêu hàng tháng trên $5\,500\,000$ đ là bao nhiêu?
(b) Chọn ngẫu nhiên $200$ sinh viên, xác suất để có từ $30$ đến $40$ sinh viên có chi tiêu hàng tháng trên $5\,500\,000$ đ là bao nhiêu?
(c) Khảo sát $25$ sinh viên, tính xác suất để chi tiêu trung bình của các sinh viên này từ $4\,900\,000$ đ đến $5\,100\,000$ đ?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Chuẩn hóa $z = \frac{5.5 - 4.8}{0.6} \approx 1.1667$ và tính đúng $p = 1 - \Phi(1.17) = 0.1210$ (chính xác $0.1217$)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Thiết lập $Y \sim B(200;\; p)$, kiểm tra điều kiện và xấp xỉ chuẩn có hiệu chỉnh liên tục $[29.5;\; 40.5]$, tính đúng $0.1249$ (dùng $p=0.1210$) hoặc $0.1317$ (dùng $p$ chính xác)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Xác định $\bar{X}_{25} \sim \mathcal{N}(4.8;\; 0.12^2)$, chuẩn hóa $[0.8333;\; 2.5000]$ và tính đúng $0.1971$ (tra bảng) hoặc $0.1961$ (chính xác)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đổi đơn vị sang **triệu đồng** để tính gọn: $X \sim \mathcal{N}(4.8;\; 0.6^2)$.`,
          String.raw`Câu (b): Gọi $Y \sim B(200;\; p)$. Do $np \approx 24.2 \ge 5$ và $n(1-p) \approx 175.8 \ge 5$, dùng xấp xỉ chuẩn có hiệu chỉnh liên tục cho $[30;\; 40] \to [29.5;\; 40.5]$. Lưu ý trình bày rõ sự chênh nhỏ giữa dùng $p_{\text{tab}} = 0.1210$ (tra bảng) và $p_{\text{exact}} = 0.1217$.`,
          String.raw`Câu (c): Sai số chuẩn trung bình mẫu $25$ sinh viên là $\sigma_{\bar{X}} = \frac{0.6}{\sqrt{25}} = 0.12$ triệu đồng.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $p = P(X > 5.5)$ (đơn vị: triệu đồng)`,
            formula: String.raw`\begin{aligned}
X &\sim \mathcal{N}(4.8;\; 0.6^2) \\
p = P(X > 5.5) &= 1 - \Phi\!\left(\frac{5.5 - 4.8}{0.6}\right) = 1 - \Phi(1.1667) \approx 1 - \Phi(1.17) \\
&= 1 - 0.8790 = 0.1210
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1: $\Phi(1.17) = 0.8790$. (Giá trị tính máy chính xác với $z = 7/6$ là $0.1217$.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Xác suất có từ $30$ đến $40$ sinh viên chi trên $5.5$ triệu đ`,
            formula: String.raw`\begin{aligned}
Y &\sim B(200;\; 0.1210) \\
\mu_Y &= 200 \times 0.1210 = 24.20, \qquad \sigma_Y = \sqrt{200 \times 0.1210 \times 0.8790} = \sqrt{21.2718} \approx 4.6121 \\
P(30 \le Y \le 40) &\approx P(29.5 \le Y_c \le 40.5) = \Phi\!\left(\frac{40.5 - 24.20}{4.6121}\right) - \Phi\!\left(\frac{29.5 - 24.20}{4.6121}\right) \\
&= \Phi(3.5342) - \Phi(1.1491) \approx \Phi(3.53) - \Phi(1.15) \\
&= 0.9998 - 0.8749 = 0.1249
\end{aligned}`,
            condition: String.raw`Ghi chú đối chiếu: nếu giữ nguyên $p$ chính xác $0.121673$ thì $\mu_Y = 24.3345$, $\sigma_Y = 4.6232$, xấp xỉ chuẩn cho $0.1317$ (tra bảng $0.1312$) và xác suất Nhị thức chính xác là $0.1324$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Tính $P(4.9 \le \bar{X}_{25} \le 5.1)$`,
            formula: String.raw`\begin{aligned}
\bar{X}_{25} &\sim \mathcal{N}\!\left(4.8;\; \left(\frac{0.6}{\sqrt{25}}\right)^2\right) = \mathcal{N}(4.8;\; 0.12^2) \\
P(4.9 \le \bar{X}_{25} \le 5.1) &= \Phi\!\left(\frac{5.1 - 4.8}{0.12}\right) - \Phi\!\left(\frac{4.9 - 4.8}{0.12}\right) \\
&= \Phi(2.5000) - \Phi(0.8333) \approx \Phi(2.50) - \Phi(0.83) \\
&= 0.9938 - 0.7967 = 0.1971
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1: $\Phi(2.50) = 0.9938$, $\Phi(0.83) = 0.7967$. (Giá trị tính máy chính xác: $0.993790 - 0.797672 \approx 0.1961$.)`,
          },
        ],
        pitfalls: [
          String.raw`Quên hiệu chỉnh liên tục $[29.5;\; 40.5]$ ở câu (b), hoặc cộng/trừ $0.5$ sai chiều.`,
          String.raw`Ở câu (c), dùng nhầm $\sigma = 0.6$ thay vì $\sigma_{\bar{X}} = 0.6/\sqrt{25} = 0.12$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2023–2024 (03/05/2024)',
      },
      {
        id: 'mth00044-dtck-2324hk2-q2',
        number: 2,
        section: 'Câu 2 (6.0 điểm) — Bảng tần số 2 chiều: Đặc trưng mẫu, KTC, Kiểm định & Hồi quy',
        kind: 'written',
        points: 6.0,
        prompt: String.raw`Cho $X =$ chiều dài ($\text{cm}$) và $Y =$ trọng lượng ($\text{kg}$) là hai chỉ tiêu trên cùng một loại sản phẩm của một công ty. Khảo sát một số sản phẩm, ta có bảng kết quả bên dưới (hàng thể hiện giá trị của $X$, cột thể hiện giá trị của $Y$, các ô trong bảng là tần số tương ứng với các giá trị của $X$, của $Y$, và đồng thời các cặp $(X, Y)$). Giả sử chiều dài và trọng lượng đều tuân theo phân phối chuẩn.

(a) Tính các đặc trưng mẫu: $\bar{x},\; s_X,\; \bar{y},\; s_Y$.
(b) Tìm khoảng tin cậy $95\%$ cho chiều dài trung bình $\mu_X$ của các sản phẩm. Nếu muốn sai số ước lượng tối đa là $0.2$ thì cỡ mẫu cần khảo sát là bao nhiêu?
(c) Các sản phẩm có chỉ tiêu $Y \le 105$ được phân loại là sản phẩm loại $2$. Hãy tìm khoảng tin cậy $95\%$ cho tỷ lệ sản phẩm loại $2$ do nhà máy sản xuất.
(d) Có ý kiến cho rằng tỷ lệ sản phẩm loại $2$ của nhà máy thấp hơn $30\%$. Với mức ý nghĩa $1\%$, hãy kiểm định ý kiến trên.
(e) Với dữ liệu khảo sát, ta có thể bác bỏ ý kiến rằng chiều dài trung bình của các sản phẩm bằng $16\ \text{cm}$ không? Mức ý nghĩa $3\%$.
(f) Viết phương trình đường thẳng hồi quy tuyến tính mẫu của $Y$ theo $X$. Tính hệ số xác định $R^2$. Nhận xét về mô hình thu được.`,
        promptTable: {
          headers: ['X \\ Y', '90', '100', '110', '120', '130'],
          rows: [
            ['10–12', '7', '2', '', '', ''],
            ['12–14', '', '8', '4', '', ''],
            ['14–16', '', '8', '15', '10', ''],
            ['16–18', '', '6', '17', '6', ''],
            ['18–20', '', '', '', '7', '10'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính phân phối biên ($n=100$; $n_X: 9,12,33,29,17$; $n_Y: 7,24,36,23,10$) và đúng $\bar{x} = 15.66$, $s_X \approx 2.3278$, $\bar{y} = 110.5$, $s_Y \approx 10.7661$`,
            points: 1.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tìm KTC $95\%$ cho $\mu_X$ là $[15.2038;\; 16.1162]$ và cỡ mẫu cần khảo sát cho $\varepsilon \le 0.2$ là $n_{\min} = 521$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đếm $k = 7 + 24 = 31$ ($\hat{p} = 0.31$) và tìm đúng KTC $95\%$ cho $p$ là $[0.2194;\; 0.4006]$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Kiểm định $H_1: p < 0.30$ ở $\alpha = 1\%$: $z_0 \approx 0.2182 > -2.3263$ $\implies$ không bác bỏ $H_0$`,
            points: 0.75,
          },
          {
            id: 'r5',
            label: String.raw`Câu (e): Kiểm định $H_0: \mu_X = 16$ vs $H_1: \mu_X \ne 16$ ở $\alpha = 3\%$: $|z_0| \approx 1.4606 < z_{0.985} = 2.17$ $\implies$ không bác bỏ $H_0$`,
            points: 0.75,
          },
          {
            id: 'r6',
            label: String.raw`Câu (f): Tính đúng $\sum n_{ij} x_i y_j = 174890$, $S_{xy} = 1847$, phương trình $\hat{y} = 56.5815 + 3.4431 x$, $R^2 \approx 0.5542$ và nhận xét mô hình`,
            points: 1.25,
          },
        ],
        thinkingSteps: [
          String.raw`Bước sống còn của bài $6.0$ điểm này là cộng chính xác **tần số biên hàng** ($X$ lấy tâm lớp $11, 13, 15, 17, 19$: tần số $9, 12, 33, 29, 17$) và **tần số biên cột** ($Y \in \{90, 100, 110, 120, 130\}$: tần số $7, 24, 36, 23, 10$). Kiểm tra tổng hai chiều phải khớp nhau: $n = 100$!`,
          String.raw`Nhờ $n = 100 > 30$, mọi KTC và kiểm định kỳ vọng/tỷ lệ ở câu (b)–(e) đều dùng phân phối Chuẩn tắc $Z$.`,
          String.raw`Ở câu (f), tổng tích chéo phải tính theo **từng ô khác không** trong bảng 2 chiều: $\sum_{i,j} n_{ij} x_i y_j = 174890$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phân phối biên và các đặc trưng mẫu ($n = 100$)`,
            formula: String.raw`\begin{aligned}
X &: (11;\,9),\; (13;\,12),\; (15;\,33),\; (17;\,29),\; (19;\,17) \implies n = 100 \\
\sum n_i x_i &= 1566 \implies \bar{x} = 15.66\ \text{cm} \\
\sum n_i x_i^2 &= 25060 \implies s_X^2 = \frac{25060 - 100(15.66)^2}{99} = \frac{536.44}{99} \approx 5.4186 \implies s_X \approx 2.3278\ \text{cm} \\
Y &: (90;\,7),\; (100;\,24),\; (110;\,36),\; (120;\,23),\; (130;\,10) \implies n = 100 \\
\sum m_j y_j &= 11050 \implies \bar{y} = 110.50\ \text{kg} \\
\sum m_j y_j^2 &= 1232500 \implies s_Y^2 = \frac{1232500 - 100(110.5)^2}{99} = \frac{11475}{99} \approx 115.9091 \implies s_Y \approx 10.7661\ \text{kg}
\end{aligned}`,
            condition: String.raw`Chú ý dùng công thức phương sai mẫu hiệu chỉnh chia cho $n - 1 = 99$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — KTC $95\%$ cho $\mu_X$ và cỡ mẫu tối thiểu ($\varepsilon \le 0.2$)`,
            formula: String.raw`\begin{aligned}
\varepsilon &= z_{0.975}\frac{s_X}{\sqrt{n}} = 1.96 \times \frac{2.327786}{\sqrt{100}} \approx 0.4562 \\
\text{CI}_{95\%}(\mu_X) &: 15.66 \pm 0.4562 = [15.2038;\; 16.1162]\ \text{cm} \\
n \ge \left(\frac{z_{0.975}\,s_X}{0.2}\right)^2 &= \left(\frac{1.96 \times 2.327786}{0.2}\right)^2 \approx 520.4010 \implies n_{\min} = 521
\end{aligned}`,
            condition: String.raw`Cần khảo sát ít nhất **$521$ sản phẩm** (tức khảo sát thêm $421$ sản phẩm so với $100$ sản phẩm ban đầu).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) & (d) — KTC $95\%$ và kiểm định tỷ lệ sản phẩm loại 2 ($Y \le 105$)`,
            formula: String.raw`\begin{aligned}
k &= n(Y = 90) + n(Y = 100) = 7 + 24 = 31 \implies \hat{p} = \frac{31}{100} = 0.31 \\
\varepsilon_p &= 1.96\sqrt{\frac{0.31 \times 0.69}{100}} \approx 0.0906 \implies \text{CI}_{95\%}(p) = [0.2194;\; 0.4006] \\
\text{(d)}\quad H_0 &: p \ge 0.30 \quad\text{vs.}\quad H_1: p < 0.30 \quad (\alpha = 0.01) \\
z_0 &= \frac{0.31 - 0.30}{\sqrt{\dfrac{0.30 \times 0.70}{100}}} = \frac{0.01}{0.045826} \approx 0.2182 > -z_{0.99} \approx -2.3263
\end{aligned}`,
            condition: String.raw`Ở câu (d), vì $z_0 \approx 0.2182 > -2.3263$ (thậm chí $\hat{p} = 0.31 > 0.30$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, không đủ bằng chứng khẳng định tỷ lệ sản phẩm loại 2 thấp hơn $30\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (e) — Kiểm định $\mu_X = 16\ \text{cm}$ ở mức $\alpha = 3\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_X = 16 \quad\text{vs}\quad H_1: \mu_X \ne 16 \\
z_0 &= \frac{\bar{x} - 16}{s_X / \sqrt{n}} = \frac{15.66 - 16}{2.327786 / 10} = \frac{-0.34}{0.232779} \approx -1.4606 \\
z_{1 - \alpha/2} &= z_{0.985} = 2.17
\end{aligned}`,
            condition: String.raw`Vì $|z_0| \approx 1.4606 < 2.17$ ($p\text{-value} \approx 0.1441 > 0.03$), ta **không thể bác bỏ** ý kiến cho rằng chiều dài trung bình của các sản phẩm bằng $16\ \text{cm}$ ở mức ý nghĩa $3\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`5. Câu (f) — Hồi quy tuyến tính mẫu của $Y$ theo $X$ và $R^2$`,
            formula: String.raw`\begin{aligned}
\sum_{i,j} n_{ij} x_i y_j &= 11(7\cdot 90 + 2\cdot 100) + 13(8\cdot 100 + 4\cdot 110) + 15(8\cdot 100 + 15\cdot 110 + 10\cdot 120) \\
&\quad + 17(6\cdot 100 + 17\cdot 110 + 6\cdot 120) + 19(7\cdot 120 + 10\cdot 130) \\
&= 9130 + 16120 + 54750 + 54230 + 40660 = 174890 \\
S_{xx} &= 536.44, \qquad S_{yy} = 11475, \qquad S_{xy} = 174890 - 100(15.66)(110.5) = 1847 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{1847}{536.44} \approx 3.4431, \qquad \hat{\beta}_0 = 110.5 - 3.443069 \times 15.66 \approx 56.5815 \\
\hat{y} &= 56.5815 + 3.4431 x \\
R^2 &= \frac{S_{xy}^2}{S_{xx}\,S_{yy}} = \frac{1847^2}{536.44 \times 11475} = \frac{3411409}{6155649} \approx 0.5542 \quad (r \approx +0.7444)
\end{aligned}`,
            condition: String.raw`**Nhận xét:** Chiều dài $X$ và trọng lượng $Y$ có mối quan hệ tuyến tính **đồng biến ở mức trung bình khá** ($r \approx 0.7444$): trung bình khi chiều dài tăng $1\ \text{cm}$ thì trọng lượng tăng khoảng $3.4431\ \text{kg}$. Khoảng **$55.42\%$** biến thiên của trọng lượng $Y$ được giải thích tuyến tính bởi chiều dài $X$, còn $44.58\%$ do các yếu tố khác (tiết diện, mật độ vật liệu, sai số đo).`,
          },
        ],
        pitfalls: [
          String.raw`Cộng sai tần số biên cột $Y = 100$ (phải là $2 + 8 + 8 + 6 = 24$, không quên số $2$ ở dòng đầu hoặc số $6$ ở dòng bốn!).`,
          String.raw`Bỏ sót một ô trong bảng $5 \times 5$ khi tính $\sum n_{ij} x_i y_j$ — luôn kiểm tra lại tổng tần số các ô đã tính phải bằng đúng $100$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2023–2024 (03/05/2024)',
      },
      {
        id: 'mth00044-dtck-2324hk2-q3',
        number: 3,
        section: 'Câu 3 (1.5 điểm) — Kiểm định so sánh 2 kỳ vọng (Biết σ₁, σ₂)',
        kind: 'written',
        points: 1.5,
        prompt: String.raw`Để đánh giá mức độ ô nhiễm của một con sông, các chuyên gia môi trường đã thực hiện lấy $14$ mẫu nước ở thượng nguồn và hạ nguồn của con sông này, và tiến hành đo cấp độ polychlorinated biphenyl (PCB, đơn vị $\text{ppb}$) của các mẫu nước và kết quả được ghi nhận như bảng bên dưới.

Giả sử rằng cấp độ PCB của các mẫu nước tuân theo phân phối chuẩn với độ lệch chuẩn lần lượt là $4.9$ và $4$. Với mức ý nghĩa $\alpha = 0.01$, dữ liệu có cung cấp đủ cơ sở để phát biểu rằng cấp độ PCB ở thượng nguồn và hạ nguồn là như nhau?`,
        promptTable: {
          headers: ['Vị trí lấy mẫu', 'Mẫu 1', 'Mẫu 2', 'Mẫu 3', 'Mẫu 4', 'Mẫu 5', 'Mẫu 6', 'Mẫu 7'],
          rows: [
            ['Thượng nguồn', '29', '22', '34', '27', '21', '19', '27'],
            ['Hạ nguồn', '28', '35', '28', '29', '24', '34', '20'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng trung bình mẫu: $\bar{x}_1 = \frac{179}{7} \approx 25.5714\ \text{ppb}$ và $\bar{x}_2 = \frac{198}{7} \approx 28.2857\ \text{ppb}$ ($n_1 = n_2 = 7$)`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Nhận diện kiểm định $Z$ hai mẫu (biết $\sigma_1 = 4.9,\; \sigma_2 = 4$), đặt $H_0: \mu_1 = \mu_2$, $H_1: \mu_1 \ne \mu_2$ và tính $z_0 \approx -1.1353$`,
            points: 0.6,
          },
          {
            id: 'r3',
            label: String.raw`So sánh $|z_0| \approx 1.1353 < z_{0.995} \approx 2.5758$ (tra bảng $2.58$), kết luận không bác bỏ $H_0$ (chưa có bằng chứng khác biệt giữa thượng nguồn và hạ nguồn)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Dù cỡ mẫu nhỏ ($n_1 = n_2 = 7$), đề bài cho phân phối chuẩn và **biết trước độ lệch chuẩn tổng thể** $\sigma_1 = 4.9$, $\sigma_2 = 4$, nên dùng **kiểm định $Z$ hai mẫu** (không dùng $t$-test!).`,
          String.raw`Kiểm định hai phía $H_0: \mu_1 = \mu_2$ vs $H_1: \mu_1 \ne \mu_2$ ở $\alpha = 0.01$ với miền bác bỏ $|z_0| > z_{0.995} \approx 2.5758$ (tra bảng $2.58$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính trung bình mẫu và thống kê kiểm định $Z$ hai mẫu`,
            formula: String.raw`\begin{aligned}
n_1 &= 7,\quad \sum x_{1i} = 179 \implies \bar{x}_1 = \frac{179}{7} \approx 25.5714\ \text{ppb}, \quad \sigma_1 = 4.9 \\
n_2 &= 7,\quad \sum x_{2i} = 198 \implies \bar{x}_2 = \frac{198}{7} \approx 28.2857\ \text{ppb}, \quad \sigma_2 = 4.0 \\
H_0 &: \mu_1 = \mu_2 \quad\text{vs}\quad H_1: \mu_1 \ne \mu_2 \\
SE &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} = \sqrt{\frac{4.9^2}{7} + \frac{4^2}{7}} = \sqrt{\frac{24.01 + 16}{7}} = \sqrt{\frac{40.01}{7}} \approx 2.3908 \\
z_0 &= \frac{\bar{x}_1 - \bar{x}_2}{SE} = \frac{25.571429 - 28.285714}{2.390756} = \frac{-2.714286}{2.390756} \approx -1.1353 \\
z_{1 - \alpha/2} &= z_{0.995} \approx 2.5758 \quad (\text{Table 1: } 2.58)
\end{aligned}`,
            condition: String.raw`Vì $|z_0| \approx 1.1353 < 2.5758$ ($p\text{-value} = 2[1 - \Phi(1.1353)] \approx 0.2562 > 0.01$), ta **không bác bỏ $H_0$**. Với mức ý nghĩa $\alpha = 0.01$, dữ liệu không cho thấy sự khác biệt có ý nghĩa thống kê (tức chưa đủ cơ sở bác bỏ nhận định rằng cấp độ PCB trung bình ở thượng nguồn và hạ nguồn là như nhau).`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $n_1 = n_2 = 7$ liền tự tính $s_1, s_2$ rồi dùng Welch $t$-test dù đề đã cho biết trước $\sigma_1 = 4.9$ và $\sigma_2 = 4$.`,
          String.raw`Lưu ý cách diễn đạt chặt chẽ: "không bác bỏ $H_0$" nghĩa là dữ liệu nhất quán / chưa có bằng chứng bác bỏ $\mu_1 = \mu_2$, chứ không phải chứng minh tuyệt đối $\mu_1 = \mu_2$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'dethi_cuoiky.pdf · CK2 2023–2024 (03/05/2024)',
      },
    ],
  },
];
