import type { MockExam } from '../../../types/exam';

export const mth00044SynthesizedExams: MockExam[] = [
  // =========================================================================
  // ĐỀ TỔNG HỢP DỰ ĐOÁN #01 — CHUẨN MA TRẬN CNTT 2024–2026 (LỚP 25CTT2)
  // Cấu trúc: 4 câu tự luận (2.0 + 3.0 + 2.0 + 3.0 = 10.0đ) · 90 phút
  // Bám sát 100% khung đề thi thật CNTT HCMUS 2024–2026 (Ca 1, Ca 2, 24CLC, 23CLC)
  // =========================================================================
  {
    id: 'mock-MTH00044-synth-1',
    subjectCode: 'MTH00044',
    title: 'Đề Tổng hợp Dự đoán #01 — Chuẩn Ma trận CNTT 2024–2026',
    subtitle:
      '4 câu tự luận chuẩn đề thi thật HCMUS lớp 25CTT2 (Chuẩn/Nhị thức/CLT · KTC & KĐ Trung bình · KTC & KĐ Tỷ lệ · Hồi quy tuyến tính đơn)',
    yearLabel: 'Đề Tổng hợp · Chuẩn Ma trận CNTT 2024–2026',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề Tổng hợp Dự đoán #01 cho lớp 25CTT2 (thi 11/01/2027, ca 07:45–09:45)** — thiết kế bám sát $100\%$ cấu trúc đề thi thật XSTK CNTT HCMUS giai đoạn 2024–2026 gồm **4 câu tự luận** ($2.0 + 3.0 + 2.0 + 3.0 = 10.0$ điểm), thời gian làm bài tiêu chuẩn **90 phút**, **không sử dụng tài liệu**.`,
      String.raw`Được sử dụng Phụ lục **Bảng tra Phân phối Chuẩn tắc $\Phi(z)$ (Trang 90)** và **Bảng tra Phân phối Student $t_\alpha^n$ đuôi trái (Trang 91)** đúng quy ước HCMUS.`,
      String.raw`Các kết quả số học (xác suất, khoảng tin cậy, thống kê kiểm định, hệ số hồi quy) **làm tròn đến 4 chữ số thập phân**, **không viết dưới dạng phân số**; giữ đầy đủ chữ số trong bước tính trung gian.`,
      String.raw`Sau khi hoàn thành, nhấn **Nộp bài**, đối chiếu **Lời giải 2 bước** (đã kiểm chứng độc lập bằng Python) và tự tích chọn từng mốc **Thang điểm chấm (Rubric)** để lưu kết quả luyện đề.`,
    ],
    questions: [
      {
        id: 'mth00044-synth1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Phân phối Chuẩn, Nhị thức & Xấp xỉ Chuẩn có hiệu chỉnh',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Thời gian biên dịch (build time) $X$ (đơn vị: giây) của một dự án phần mềm trên hệ thống tích hợp liên tục CI/CD là biến ngẫu nhiên tuân theo phân phối chuẩn $X \sim \mathcal{N}(\mu = 84;\; \sigma^2 = 144)$. Một bản build bị hệ thống gắn nhãn “quá chậm” nếu thời gian biên dịch vượt quá $102$ giây.
(a) *(0.5 điểm)* Tính xác suất một bản build hoàn thành trong khoảng từ $75$ giây đến $102$ giây và tính tỷ lệ $p$ các bản build bị gắn nhãn “quá chậm”.
(b) *(0.75 điểm)* Trong một buổi làm việc, nhóm lập trình kích hoạt $15$ bản build độc lập. Gọi $Y$ là số bản build bị gắn nhãn “quá chậm” trong $15$ bản build đó. Tính xác suất để có **ít nhất $2$** bản build bị gắn nhãn “quá chậm”.
(c) *(0.75 điểm)* Trong một tháng, hệ thống chạy tổng cộng $n = 400$ bản build độc lập. Sử dụng **xấp xỉ Nhị thức bằng phân phối Chuẩn có hiệu chỉnh liên tục**, tính xác suất số bản build bị gắn nhãn “quá chậm” nằm trong đoạn từ $22$ đến $35$ bản build.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định đúng $\sigma = \sqrt{144} = 12$ giây, chuẩn hóa $z_1 = -0.75,\; z_2 = 1.50$, tính $P(75 \le X \le 102) = 0.7066$ và tỷ lệ $p = 0.0668$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Nhận diện đúng $Y \sim B(15;\; 0.0668)$ và lập công thức đối lập $P(Y \ge 2) = 1 - P(Y = 0) - P(Y = 1)$`,
            points: 0.25,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính chính xác $P(Y = 0) \approx 0.3545$, $P(Y = 1) \approx 0.3806$ và $P(Y \ge 2) \approx 0.2649$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Thiết lập $W \sim B(400;\; 0.0668)$, kiểm tra điều kiện $np = 26.72 \ge 5,\; n(1-p) = 373.28 \ge 5$ và tính $\sigma_W \approx 4.9935$`,
            points: 0.25,
          },
          {
            id: 'r5',
            label: String.raw`Câu (c): Áp dụng hiệu chỉnh liên tục $[22;\; 35] \to [21.5;\; 35.5]$, tra Bảng Trang 90 $\Phi(1.76) = 0.9608$, $\Phi(1.05) = 0.8531$ và tính ra $0.8139$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Cẩn thận bẫy ký hiệu $\mathcal{N}(84;\; 144)$ — tham số thứ hai là **phương sai** $\sigma^2 = 144 \implies$ độ lệch chuẩn $\sigma = 12$ giây (không phải $144$!). Cả hai mốc $75$ và $102$ chuẩn hóa về đúng $z = -0.75$ và $z = 1.50$ trên Bảng Trang 90.`,
          String.raw`Câu (b): $Y \sim B(15;\; p)$ có $np = 1.002 < 5 \implies$ KHÔNG được xấp xỉ chuẩn! Biến cố "ít nhất $2$" ($Y \ge 2$) tính gọn nhất qua phần bù $1 - P(Y=0) - P(Y=1)$.`,
          String.raw`Câu (c): Với $n = 400$, đặt $W \sim B(400;\; p)$. Kiểm tra cả hai điều kiện $np = 26.72 \ge 5$ và $n(1-p) = 373.28 \ge 5$ rồi mở rộng hai đầu đoạn đóng $[22;\; 35]$ thêm $0.5$ mỗi phía thành $[21.5;\; 35.5]$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Chuẩn hóa và tra Bảng $\Phi(z)$ Trang 90`,
            formula: String.raw`\begin{aligned}
\mu &= 84, \qquad \sigma = \sqrt{144} = 12 \\
P(75 \le X \le 102) &= P\!\left(\frac{75 - 84}{12} \le Z \le \frac{102 - 84}{12}\right) = P(-0.75 \le Z \le 1.50) \\
&= \Phi(1.50) - \Phi(-0.75) = \Phi(1.50) - [1 - \Phi(0.75)] \\
&= 0.9332 - (1 - 0.7734) = 0.9332 - 0.2266 = 0.7066 \\
p = P(X > 102) &= 1 - \Phi(1.50) = 1 - 0.9332 = 0.0668 \quad (6.68\%)
\end{aligned}`,
            condition: String.raw`Tra Bảng Trang 90: $\Phi(1.50) = 0.9332$ (hàng $1.5$, cột $0.00$) và $\Phi(0.75) = 0.7734$ (hàng $0.7$, cột $0.05$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Phân phối Nhị thức $Y \sim B(15;\; 0.0668)$`,
            formula: String.raw`\begin{aligned}
P(Y = 0) &= C_{15}^{0}(0.0668)^0(1 - 0.0668)^{15} = (0.9332)^{15} \approx 0.354504 \\
P(Y = 1) &= C_{15}^{1}(0.0668)^1(0.9332)^{14} = 15 \times 0.0668 \times (0.9332)^{14} \approx 0.380640 \\
P(Y \ge 2) &= 1 - P(Y = 0) - P(Y = 1) = 1 - 0.354504 - 0.380640 = 0.264856 \approx 0.2649
\end{aligned}`,
            condition: String.raw`Ngay cả khi dùng giá trị chính xác $p = 1 - \Phi(1.50) \approx 0.066807$, kết quả vẫn làm tròn chính xác thành $0.2649$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh liên tục ($n = 400$)`,
            formula: String.raw`\begin{aligned}
W &\sim B(400;\; 0.0668) \\
\mu_W &= np = 400 \times 0.0668 = 26.72 \ge 5, \qquad n(1 - p) = 400 \times 0.9332 = 373.28 \ge 5 \\
\sigma_W &= \sqrt{np(1 - p)} = \sqrt{26.72 \times 0.9332} = \sqrt{24.935104} \approx 4.9935 \\
P(22 \le W \le 35) &\approx P(21.5 \le W_c \le 35.5) = \Phi\!\left(\frac{35.5 - 26.72}{4.9935}\right) - \Phi\!\left(\frac{21.5 - 26.72}{4.9935}\right) \\
&= \Phi(1.7583) - \Phi(-1.0454) \approx \Phi(1.76) - [1 - \Phi(1.05)] \\
&= 0.9608 - (1 - 0.8531) = 0.9608 - 0.1469 = 0.8139
\end{aligned}`,
            condition: String.raw`Tra Bảng Trang 90: $\Phi(1.76) = 0.9608$ và $\Phi(1.05) = 0.8531$ (giá trị xấp xỉ chuẩn không làm tròn $z$: $0.8127$; xác suất Nhị thức chính xác: $0.8091$).`,
          },
        ],
        pitfalls: [
          String.raw`Chia nhầm cho phương sai $144$ thay vì độ lệch chuẩn $\sigma = \sqrt{144} = 12$ khi chuẩn hóa ở câu (a).`,
          String.raw`Ở câu (b), chỉ tính $1 - P(Y = 0)$ (nhầm sang "ít nhất $1$") mà quên trừ thêm $P(Y = 1)$ cho biến cố "ít nhất $2$".`,
          String.raw`Ở câu (c), hiệu chỉnh liên tục sai chiều đoạn đóng $[22;\; 35]$ thành $[22.5;\; 34.5]$ thay vì mở rộng thành $[21.5;\; 35.5]$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth1-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Dữ liệu thô, KTC Student, Cỡ mẫu & Kiểm định Trung bình 1–2 mẫu',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nhóm kỹ sư AI đánh giá độ trễ suy luận (inference latency, đơn vị: $\text{ms}$) của hai mô hình lượng tử hóa độc lập **Model A** và **Model B** trên cùng một thiết bị biên. Giả sử độ trễ suy luận của cả hai mô hình đều tuân theo phân phối chuẩn.
- Đo ngẫu nhiên $12$ lượt chạy của **Model A**, thu được dữ liệu thô như bảng bên dưới.
- Đo độc lập $n_B = 14$ lượt chạy của **Model B**, thu được trung bình mẫu $\bar{x}_B = 49.4\ \text{ms}$ và độ lệch chuẩn mẫu hiệu chỉnh $s_B = 3.2\ \text{ms}$.

(a) *(0.75 điểm)* Tìm khoảng tin cậy $95\%$ cho độ trễ suy luận trung bình $\mu_A$ của Model A.
(b) *(0.75 điểm)* Sử dụng độ lệch chuẩn mẫu $s_A$ của Model A làm ước lượng cho độ lệch chuẩn tổng thể, nếu muốn xây dựng khoảng tin cậy $99\%$ cho $\mu_A$ với sai số ước lượng không vượt quá $1.5\ \text{ms}$ thì nhóm kỹ sư cần đo **thêm** ít nhất bao nhiêu lượt chạy nữa?
(c) *(0.75 điểm)* Có ý kiến cho rằng độ trễ suy luận trung bình của Model A nhỏ hơn $48.5\ \text{ms}$. Với mức ý nghĩa $\alpha = 1\%$, hãy kiểm định ý kiến này.
(d) *(0.75 điểm)* Giả sử phương sai độ trễ của hai mô hình bằng nhau. Với mức ý nghĩa $\alpha = 5\%$, có đủ bằng chứng thống kê kết luận độ trễ trung bình của Model A thấp hơn Model B hay không?`,
        promptTable: {
          headers: ['Lượt đo (Model A)', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          rows: [
            ['Độ trễ (ms)', '42', '49', '45', '51', '44', '48', '50', '45', '49', '43', '48', '44'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính chính xác thống kê mẫu Model A ($n_A = 12$): $\sum x_{Ai} = 558$, $\bar{x}_A = 46.5\ \text{ms}$, $s_A^2 = 9.0$, $s_A = 3.0\ \text{ms}$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Xác định $df = 11$, tra đúng $t_{0.975}^{11} = 2.2010$, tính $\varepsilon \approx 1.9061$ và KTC $95\%$: $[44.5939;\; 48.4061]\ \text{ms}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Lập đúng công thức cỡ mẫu với $z_{0.995} \approx 2.5758$, tính $n \ge 26.5390 \implies n_{\min} = 27$, trừ $12$ lượt đã đo ra cần đo **thêm** ít nhất $15$ lượt`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Đặt $H_0: \mu_A \ge 48.5$, $H_1: \mu_A < 48.5$, tính $t_0 \approx -2.3094$, tra $t_{0.99}^{11} = 2.7181$, đối chiếu $t_0 \notin W_{0.01}$ và kết luận **chưa đủ cơ sở** bác bỏ $H_0$ ở mức $1\%$`,
            points: 0.75,
          },
          {
            id: 'r5',
            label: String.raw`Câu (d): Đặt $H_0: \mu_A \ge \mu_B$, $H_1: \mu_A < \mu_B$, tính $s_p^2 \approx 9.6717$ ($s_p \approx 3.1099$), $df = 24$, $t_0 \approx -2.3704$, tra $t_{0.95}^{24} = 1.7109$ và kết luận bác bỏ $H_0$ (Model A thấp hơn Model B ở mức $5\%$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Bước chuẩn bị: từ $12$ số liệu thô Model A, bấm thống kê 1 biến (lấy đúng độ lệch chuẩn mẫu hiệu chỉnh $s_{n-1}$, chia $11$). Kiểm tra nhanh: $\sum x_{Ai} = 558 \implies \bar{x}_A = 46.5$ và $\sum (x_{Ai} - 46.5)^2 = 99 \implies s_A^2 = 99/11 = 9 \implies s_A = 3.0$ cực đẹp!`,
          String.raw`Câu (a): $n_A = 12 \le 30$, tổng thể chuẩn, chưa biết $\sigma_A^2 \implies$ dùng Student-$t$ với $df = 11$, cột $1 - \alpha/2 = 0.975$ trên Bảng Trang 91.`,
          String.raw`Câu (b): Theo công thức chọn cỡ mẫu HCMUS (Trang 43), dùng phân vị chuẩn $z_{0.995} \approx 2.5758$ cùng $s_A = 3.0$; nhớ từ khóa **"đo thêm"** $\implies n_{\min} - 12$.`,
          String.raw`Câu (c) cài bẫy kinh điển của đề thi thật CK1 2025–2026 Ca 2: mặc dù KTC $95\%$ ở câu (a) là $[44.5939;\; 48.4061]$ nằm trọn dưới $48.5$, nhưng đó chỉ tương ứng kiểm định một phía mức $\alpha = 2.5\%$! Khi siết mức ý nghĩa xuống $\alpha = 1\%$, phải so trực tiếp $t_0$ với $-t_{0.99}^{11} = -2.7181$.`,
          String.raw`Câu (d): Hai mẫu độc lập cỡ nhỏ ($12$ và $14$), tổng thể chuẩn và đề cho rõ **phương sai bằng nhau** $\implies$ áp dụng **Pooled $t$-test** một phía trái với $df = 12 + 14 - 2 = 24$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Thống kê mẫu từ dữ liệu thô của Model A ($n_A = 12$)`,
            formula: String.raw`\begin{aligned}
\sum_{i=1}^{12} x_{Ai} &= 42 + 49 + 45 + 51 + 44 + 48 + 50 + 45 + 49 + 43 + 48 + 44 = 558 \\
\bar{x}_A &= \frac{558}{12} = 46.5000\ \text{ms} \\
s_A^2 &= \frac{1}{11}\sum_{i=1}^{12}(x_{Ai} - 46.5)^2 \\
&= \frac{20.25 + 6.25 + 2.25 + 20.25 + 6.25 + 2.25 + 12.25 + 2.25 + 6.25 + 12.25 + 2.25 + 6.25}{11} \\
&= \frac{99}{11} = 9.0000 \implies s_A = \sqrt{9} = 3.0000\ \text{ms}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) & (b) — KTC $95\%$ cho $\mu_A$ và số lượt cần đo thêm ở độ tin cậy $99\%$`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad df &= 12 - 1 = 11, \qquad t_{0.975}^{11} = 2.2010 \quad (\text{Table p. 91}) \\
\varepsilon &= t_{0.975}^{11}\cdot \frac{s_A}{\sqrt{n_A}} = 2.2010 \times \frac{3.0}{\sqrt{12}} \approx 1.9061\ \text{ms} \\
\text{CI}_{95\%}(\mu_A) &= [46.5 - 1.9061;\; 46.5 + 1.9061] = [44.5939;\; 48.4061]\ \text{ms} \\
\text{(b)}\quad z_{0.995} &\approx 2.5758, \qquad n \ge \left(\frac{z_{0.995}\cdot s_A}{\varepsilon^*}\right)^2 = \left(\frac{2.5758 \times 3.0}{1.5}\right)^2 = (5.1516)^2 \approx 26.5390 \\
&\implies n_{\min} = \lceil 26.5390 \rceil = 27 \implies n_{\text{extra}} = 27 - 12 = 15
\end{aligned}`,
            condition: String.raw`Ở câu (b), dù dùng $z_{0.995} = 2.5758$, $2.576$ hay $2.58$ ($26.54$ đến $26.63$), tất cả đều làm tròn lên $n_{\min} = 27 \implies$ cần đo **thêm ít nhất $15$ lượt chạy nữa**.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định một mẫu $\mu_A < 48.5\ \text{ms}$ ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \ge 48.5 \qquad \text{vs.} \qquad H_1 : \mu_A < 48.5 \\
t_0 &= \frac{\bar{x}_A - 48.5}{s_A / \sqrt{n_A}} = \frac{46.5 - 48.5}{3.0 / \sqrt{12}} = \frac{-2.0}{0.866025} \approx -2.3094 \\
t_{1 - \alpha}^{11} &= t_{0.99}^{11} = 2.7181 \implies W_{0.01} = (-\infty;\; -2.7181)
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx -2.3094 > -2.7181$ ($t_0 \notin W_{0.01}$; $p\text{-value} \approx 0.0207 > 0.01$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, chưa thể kết luận độ trễ trung bình của Model A nhỏ hơn $48.5\ \text{ms}$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (d) — So sánh hai mô hình bằng Pooled $t$-test ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \ge \mu_B \qquad \text{vs.} \qquad H_1 : \mu_A < \mu_B \\
df &= n_A + n_B - 2 = 12 + 14 - 2 = 24 \\
s_p^2 &= \frac{(n_A - 1)s_A^2 + (n_B - 1)s_B^2}{n_A + n_B - 2} = \frac{11(9.0) + 13(3.2^2)}{24} = \frac{99 + 133.12}{24} = \frac{232.12}{24} \approx 9.6717 \\
s_p &= \sqrt{9.671667} \approx 3.1099 \\
t_0 &= \frac{\bar{x}_A - \bar{x}_B}{s_p\sqrt{\dfrac{1}{12} + \dfrac{1}{14}}} = \frac{46.5 - 49.4}{3.109930\sqrt{\dfrac{13}{84}}} = \frac{-2.9}{1.223438} \approx -2.3704 \\
t_{1 - \alpha}^{24} &= t_{0.95}^{24} = 1.7109 \implies W_{0.05} = (-\infty;\; -1.7109)
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx -2.3704 < -1.7109$ ($t_0 \in W_{0.05}$; $p\text{-value} \approx 0.0131 < 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ bằng chứng thống kê kết luận **độ trễ suy luận trung bình của Model A thấp hơn Model B**.`,
          },
        ],
        pitfalls: [
          String.raw`Bấm nhầm độ lệch chuẩn không hiệu chỉnh $\sigma_n = \sqrt{99/12} \approx 2.8723$ thay vì $s_{n-1} = \sqrt{99/11} = 3.0$.`,
          String.raw`Ở câu (b), kết luận $27$ lượt mà quên trừ $12$ lượt đã đo khi đề hỏi cần đo **thêm** bao nhiêu lượt.`,
          String.raw`Ở câu (c), thấy cận trên KTC $95\%$ là $48.4061 < 48.5$ rồi vội kết luận bác bỏ $H_0$ ở mức $\alpha = 1\%$ — sai vì KTC $95\%$ chỉ tương ứng kiểm định một phía mức $2.5\%$ ($0.01 < p = 0.0207 < 0.025$)!`,
          String.raw`Ở câu (d), dùng $s_p^2 = 9.6717$ thay vì $s_p = \sqrt{9.6717} \approx 3.1099$ dưới mẫu số $t_0$, hoặc quên dấu âm ở miền bác bỏ bên trái.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — KTC, Cỡ mẫu & Kiểm định So sánh 2 Tỷ lệ (Mức lẻ + p-giá trị)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nền tảng thương mại điện tử tiến hành thử nghiệm A/B so sánh giao diện thanh toán hiện hành (**Phiên bản A**) với giao diện mới (**Phiên bản B**) nhằm tăng tỷ lệ hoàn tất đơn hàng. Kết quả theo dõi hai nhóm người dùng độc lập như sau:
- **Phiên bản A:** trong $250$ phiên giao dịch, có $155$ phiên hoàn tất đơn hàng.
- **Phiên bản B:** trong $200$ phiên giao dịch, có $142$ phiên hoàn tất đơn hàng.

(a) *(0.75 điểm)* Tìm khoảng tin cậy **$98\%$** cho tỷ lệ hoàn tất đơn hàng $p_A$ của Phiên bản A.
(b) *(0.5 điểm)* Dựa trên tỷ lệ mẫu của Phiên bản A ở câu (a), nếu muốn sai số ước lượng của khoảng tin cậy $98\%$ cho $p_A$ không vượt quá $0.04$ thì cần quan sát **thêm** ít nhất bao nhiêu phiên giao dịch nữa?
(c) *(0.75 điểm)* Với mức ý nghĩa **$\alpha = 2\%$**, hãy kiểm định xem có đủ bằng chứng thống kê để kết luận Phiên bản B có tỷ lệ hoàn tất đơn hàng cao hơn Phiên bản A hay không? Tính thêm **$p$-giá trị** của kiểm định để kiểm chứng chéo kết luận.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\hat{p}_A = \frac{155}{250} = 0.6200$, tra $z_{0.99} \approx 2.3263$ (hoặc $2.33$), tính $\varepsilon \approx 0.0714$ và KTC $98\%$: $[0.5486;\; 0.6914]$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Thiết lập đúng $n \ge (z_{0.99}/0.04)^2\hat{p}_A(1-\hat{p}_A) \approx 796.8687 \implies n_{\min} = 797$, trừ $250$ phiên ban đầu ra cần quan sát **thêm** ít nhất $547$ phiên (ghi chú $550$ nếu dùng $z = 2.33$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đặt $H_0: p_B \le p_A$, $H_1: p_B > p_A$, tính $\hat{p}_B = 0.7100$, tỷ lệ gộp $\hat{p} = \frac{297}{450} = 0.6600$ và thống kê $z_0 \approx 2.0027$`,
            points: 0.25,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Lập miền bác bỏ $W_{0.02} = (2.0537;\; +\infty)$ (tra bảng $z_{0.98} \approx 2.05$), tính $p\text{-value} \approx 0.0226$ (tra bảng $0.0228 > 0.02$) và kết luận **chưa đủ bằng chứng** khẳng định $p_B > p_A$ ở mức $2\%$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): KTC **$98\%$** tương ứng $\alpha = 0.02 \implies 1 - \alpha/2 = 0.99 \implies z_{0.99} \approx 2.3263$ (tra ngược Bảng Trang 90 cho $z_{0.99} = 2.33$ vì $\Phi(2.33) = 0.9901$).`,
          String.raw`Câu (b): Đề ghi rõ *"dựa trên tỷ lệ mẫu của Phiên bản A"* $\implies$ dùng $\hat{p}_A(1-\hat{p}_A) = 0.62 \times 0.38 = 0.2356$ (KHÔNG thay bằng $0.25$!), giữ nguyên độ tin cậy $98\%$, làm tròn lên rồi **trừ $250$** vì hỏi *"quan sát thêm"*!`,
          String.raw`Câu (c): Kiểm định một phía phải $H_1: p_B > p_A$ ở mức ý nghĩa lẻ **$\alpha = 2\%$** $\implies$ phải tra ngược phân vị một phía $z_{1 - 0.02} = z_{0.98} \approx 2.0537$ (Bảng Trang 90: $\Phi(2.05) = 0.9798$, $\Phi(2.06) = 0.9803$). Bắt buộc dùng **tỷ lệ gộp** $\hat{p} = \frac{155+142}{250+200} = 0.66$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $98\%$ cho tỷ lệ $p_A$`,
            formula: String.raw`\begin{aligned}
\hat{p}_A &= \frac{155}{250} = 0.6200, \qquad 1 - \frac{\alpha}{2} = 0.99 \implies z_{0.99} \approx 2.3263 \\
\varepsilon &= z_{0.99}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}} = 2.3263\sqrt{\frac{0.62 \times 0.38}{250}} = 2.3263 \times 0.030699 \approx 0.0714 \\
\text{CI}_{98\%}(p_A) &= [0.6200 - 0.0714;\; 0.6200 + 0.0714] = [0.5486;\; 0.6914]
\end{aligned}`,
            condition: String.raw`Điều kiện mẫu lớn thỏa ($n_A\hat{p}_A = 155 \ge 5$, $n_A(1-\hat{p}_A) = 95 \ge 5$). Nếu dùng giá trị bảng $z_{0.99} = 2.33$: $\varepsilon \approx 0.0715 \implies \text{CI}_{98\%}(p_A) = [0.5485;\; 0.6915]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Số phiên giao dịch cần quan sát thêm ($\varepsilon^* = 0.04$, độ tin cậy $98\%$)`,
            formula: String.raw`\begin{aligned}
n &\ge \left(\frac{z_{0.99}}{\varepsilon^*}\right)^2 \hat{p}_A(1 - \hat{p}_A) = \left(\frac{2.3263}{0.04}\right)^2 \times 0.62 \times 0.38 \approx 796.8687 \\
&\implies n_{\min} = \lceil 796.8687 \rceil = 797 \\
n_{\text{extra}} &= n_{\min} - n_A = 797 - 250 = 547
\end{aligned}`,
            condition: String.raw`Kết luận: Cần quan sát **thêm ít nhất $547$ phiên giao dịch nữa**. *(Ghi chú: nếu dùng giá trị bảng làm tròn $z_{0.99} = 2.33$, ta được $n \ge 799.4055 \implies n_{\min} = 800 \implies$ cần quan sát thêm $550$ phiên.)*`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định so sánh hai tỷ lệ ($p_B > p_A$, $\alpha = 2\%$) và $p$-giá trị`,
            formula: String.raw`\begin{aligned}
H_0 &: p_B \le p_A \qquad \text{vs.} \qquad H_1 : p_B > p_A \\
\hat{p}_A &= \frac{155}{250} = 0.6200, \qquad \hat{p}_B = \frac{142}{200} = 0.7100 \\
\hat{p} &= \frac{155 + 142}{250 + 200} = \frac{297}{450} = 0.6600 \\
z_0 &= \frac{\hat{p}_B - \hat{p}_A}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{250} + \dfrac{1}{200}\right)}} = \frac{0.7100 - 0.6200}{\sqrt{0.66 \times 0.34 \times 0.009}} = \frac{0.0900}{0.044940} \approx 2.0027 \\
W_{0.02} &= \{z_0 : z_0 > z_{0.98} = 2.0537\} \qquad (\text{Table p. 90: } 2.05) \\
p\text{-value} &= 1 - \Phi(2.0027) \approx 0.0226 \qquad (\text{Table p. 90: } 1 - \Phi(2.00) = 1 - 0.9772 = 0.0228)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 2.0027 < 2.0537$ (tương đương $p\text{-value} \approx 0.0226 > 0.02$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $2\%$, **chưa đủ bằng chứng thống kê** để khẳng định Phiên bản B có tỷ lệ hoàn tất đơn hàng cao hơn Phiên bản A.`,
          },
        ],
        pitfalls: [
          String.raw`Thống kê $z_0 \approx 2.0027$ rơi vào vùng bẫy kinh điển: nếu nhớ máy móc ngưỡng $\alpha = 5\%$ ($1.645$) hoặc $\text{KTC } 95\%$ ($1.96$) thì sẽ bác bỏ nhầm $H_0$! Ở mức $\alpha = 2\%$ một phía, ngưỡng là $z_{0.98} \approx 2.0537$ nên KHÔNG bác bỏ $H_0$.`,
          String.raw`Tính sai tỷ lệ gộp bằng trung bình cộng $(0.62 + 0.71)/2 = 0.665$ thay vì $\frac{155 + 142}{250 + 200} = 0.6600$ khi $n_A \neq n_B$.`,
          String.raw`Ở câu (c), nhân đôi $p$-giá trị thành $2 \times 0.0226 = 0.0452$ dù đây là kiểm định **một phía** ($H_1: p_B > p_A$).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth1-q4',
        number: 4,
        section: 'Câu 4 (3.0 điểm) — Hồi quy Tuyến tính Đơn, Phân rã Biến thiên & Tương quan',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nhóm kỹ sư hệ thống khảo sát mối liên hệ giữa số luồng tính toán song song ($x$, đơn vị: luồng) và công suất tiêu thụ điện ($y$, đơn vị: $\text{W}$) của một nút máy chủ GPU trên $10$ cấu hình thử nghiệm, thu được bảng số liệu bên dưới.
(a) *(1.0 điểm)* Thiết lập phương trình đường thẳng hồi quy tuyến tính đơn $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ theo phương pháp bình phương bé nhất. Giải thích ý nghĩa thực tiễn của hệ số góc $\hat{\beta}_1$ và hệ số chặn $\hat{\beta}_0$.
(b) *(0.75 điểm)* Dựa vào mô hình ở câu (a), hãy dự đoán công suất tiêu thụ điện khi nút máy chủ chạy $x_0 = 15$ luồng. Theo bạn, có nên dùng thẳng phương trình này để dự đoán công suất ở $x = 64$ luồng hay không? Giải thích ngắn gọn.
(c) *(1.25 điểm)* Tính các tổng bình phương biến thiên $SST$, $SSR$, $SSE$, hệ số xác định $R^2$ và hệ số tương quan mẫu $r_{XY}$. Đánh giá mức độ phù hợp của mô hình hồi quy tuyến tính.`,
        promptTable: {
          headers: ['Số luồng ($x$)', '2', '4', '6', '8', '10', '12', '14', '16', '18', '20'],
          rows: [
            ['Công suất $y$ (W)', '94', '118', '122', '149', '152', '184', '182', '211', '218', '240'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính chính xác $6$ tổng cơ bản ($n = 10$, $\sum x = 110$, $\sum y = 1670$, $\sum x^2 = 1540$, $\sum y^2 = 299574$, $\sum xy = 20960$) và $S_{xx} = 330$, $S_{yy} = 20684$, $S_{xy} = 2590$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 7.8485$, $\hat{\beta}_0 \approx 80.6667$, viết $\hat{y} = 80.6667 + 7.8485x$ và giải thích đúng ý nghĩa $\hat{\beta}_1, \hat{\beta}_0$ gắn đơn vị $\text{W}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dự đoán chính xác $\hat{y}(15) \approx 198.3939\ \text{W}$ (hoặc $198.3942\ \text{W}$ khi thế hệ số làm tròn $4$ chữ số) và chỉ rõ không nên ngoại suy tại $x = 64$ luồng vì vượt xa miền khảo sát $[2;\; 20]$ (nguy cơ nghẽn/trần công suất TDP)`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Tính chính xác $SST = 20684$, $SSR \approx 20327.5758$, $SSE \approx 356.4242$`,
            points: 0.5,
          },
          {
            id: 'r5',
            label: String.raw`Câu (c): Tính đúng $R^2 \approx 0.9828$ ($98.28\%$), $r_{XY} \approx +0.9913$ và nhận xét mô hình tuyến tính phù hợp rất cao`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Áp dụng quy trình 4 tầng Hồi quy Trang 46 trên $n = 10$ cặp dữ liệu: kiểm tra nhanh $\bar{x} = 11.0$ và $\bar{y} = 167.0$ đều là số nguyên đẹp giúp tính $S_{xx}, S_{yy}, S_{xy}$ chính xác tuyệt đối.`,
          String.raw`Câu (a): $\hat{\beta}_1$ đo mức tăng công suất trung bình ($\text{W}$) khi tăng thêm $1$ luồng song song; $\hat{\beta}_0$ thể hiện công suất nền ước lượng ở trạng thái rảnh (idle power) khi không chạy luồng tải ($x = 0$).`,
          String.raw`Câu (b): $x_0 = 15$ nằm trong miền dữ liệu $[2;\; 20]$ nên là **nội suy** hợp lệ; ngược lại $x = 64$ nằm rất xa miền khảo sát (**ngoại suy**), thực tế phần cứng còn bị giới hạn trần công suất (TDP) và bão hòa bộ nhớ nên quan hệ tuyến tính không còn bảo đảm.`,
          String.raw`Câu (c): Chốt kiểm tra nhanh: $0 \le SSR \le SST$, $SSE = SST - SSR \ge 0$, $r_{XY}$ cùng dấu dương với $\hat{\beta}_1$, và $r_{XY}^2 = 0.9913^2 \approx 0.9827 \approx R^2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $S_{xx}, S_{yy}, S_{xy}$ và đường thẳng hồi quy OLS`,
            formula: String.raw`\begin{aligned}
n &= 10, \qquad \sum x_i = 110 \implies \bar{x} = 11.0, \qquad \sum y_i = 1670 \implies \bar{y} = 167.0 \\
\sum x_i^2 &= 1540, \qquad \sum y_i^2 = 299574, \qquad \sum x_i y_i = 20960 \\
S_{xx} &= 1540 - 10(11)^2 = 330 \\
S_{yy} &= 299574 - 10(167)^2 = 299574 - 278890 = 20684 \\
S_{xy} &= 20960 - 10(11)(167) = 20960 - 18370 = 2590 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{2590}{330} = \frac{259}{33} \approx 7.8485 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 167 - \frac{259}{33} \times 11 = 167 - \frac{259}{3} = \frac{242}{3} \approx 80.6667
\end{aligned}`,
            condition: String.raw`Phương trình đường thẳng hồi quy tuyến tính: $\hat{y} = 80.6667 + 7.8485x$. **Ý nghĩa thực tiễn:** (1) $\hat{\beta}_1 \approx 7.8485\ \text{W}$ trên mỗi luồng cho biết khi tăng thêm $1$ luồng tính toán song song (trong miền $[2;\; 20]$ luồng), công suất tiêu thụ trung bình của nút máy chủ tăng thêm khoảng $7.8485\ \text{W}$; (2) $\hat{\beta}_0 \approx 80.6667\ \text{W}$ ước lượng công suất tiêu thụ nền (khi chạy $0$ luồng tính toán, tức trạng thái chờ của hệ thống).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán tại $x_0 = 15$ luồng & Cảnh báo ngoại suy tại $x = 64$`,
            formula: String.raw`\hat{y}(15) = 80.666667 + 7.848485 \times 15 = 198.393939 \approx 198.3939\ \text{W}`,
            condition: String.raw`Nếu thay trực tiếp hệ số đã làm tròn $4$ chữ số: $80.6667 + 7.8485 \times 15 = 198.3942\ \text{W}$. **Không nên** dùng mô hình này để dự đoán tại $x = 64$ luồng vì đây là phép **ngoại suy** vượt rất xa miền quan sát $[2;\; 20]$ luồng — trên thực tế GPU có giới hạn công suất nhiệt tối đa (TDP) và hiện tượng nghẽn tài nguyên khiến đường cong công suất bị bão hòa chứ không tăng tuyến tính mãi.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Độ đo biến thiên $SST, SSR, SSE$, Hệ số xác định $R^2$ và Tương quan $r_{XY}$`,
            formula: String.raw`\begin{aligned}
SST &= S_{yy} = 20684.0000 \\
SSR &= \hat{\beta}_1 S_{xy} = \frac{259}{33} \times 2590 = \frac{670810}{33} \approx 20327.5758 \\
SSE &= SST - SSR = 20684 - 20327.5758 = 356.4242 \\
R^2 &= \frac{SSR}{SST} = \frac{20327.5758}{20684} \approx 0.9828 \quad (98.28\%) \\
r_{XY} &= \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{2590}{\sqrt{330 \times 20684}} = \frac{2590}{\sqrt{6825720}} \approx +0.9913
\end{aligned}`,
            condition: String.raw`**Đánh giá mô hình:** $r_{XY} \approx +0.9913$ rất gần $+1$ khẳng định số luồng song song và công suất tiêu thụ có mối tương quan tuyến tính thuận cực mạnh; $R^2 \approx 98.28\%$ cho thấy $98.28\%$ biến thiên của công suất điện được giải thích bởi mô hình hồi quy tuyến tính theo số luồng (chỉ còn $1.72\%$ do sai số ngẫu nhiên) $\implies$ mô hình **phù hợp rất tốt** trong miền nội suy $[2;\; 20]$ luồng.`,
          },
        ],
        pitfalls: [
          String.raw`Viết ngược $\hat{y} = 7.8485 + 80.6667x$ (nhầm vị trí hệ số chặn và hệ số góc).`,
          String.raw`Tính nhầm $SSR = \hat{\beta}_1 S_{xx}$ thay vì $\hat{\beta}_1 S_{xy}$, hoặc tính sai $\hat{\beta}_1 = S_{xy}/S_{yy}$.`,
          String.raw`Bấm máy tính ra $S_{yy}$ nhưng quên kiểm tra chốt $SSE = SST - SSR \ge 0$ và $R^2 = r_{XY}^2 \in [0;\; 1]$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
    ],
  },

  // =========================================================================
  // ĐỀ TỔNG HỢP DỰ ĐOÁN #02 — DẠNG NÂNG CAO & PHỦ BẪY 2021–2026 (LỚP 25CTT2)
  // Cấu trúc: 5 câu tự luận nâng cao (2.0 × 5 = 10.0đ) · 120 phút (07:45–09:45)
  // Phủ toàn bộ bẫy kinh điển & dạng phân hóa từ 12 đề thật + học liệu MTH00044
  // =========================================================================
  {
    id: 'mock-MTH00044-synth-2',
    subjectCode: 'MTH00044',
    title: 'Đề Tổng hợp Dự đoán #02 — Dạng Nâng cao & Phủ Bẫy 2021–2026',
    subtitle:
      '5 câu tự luận nâng cao & phủ bẫy tổng hợp từ 12 đề thật + học liệu MTH00044 (PDF từng khúc & Trung vị · Bayes & Chuẩn ngược/CLT · F-test → Welch t-test · Chi bình phương có gộp lớp · Tuyến tính hóa Hàm mũ)',
    yearLabel: 'Đề Tổng hợp · Dạng Nâng cao & Bẫy 2021–2026',
    format: 'written',
    durationMinutes: 120,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề Tổng hợp Dự đoán #02 (Phủ Bẫy & Phân hóa)** dành cho lớp **25CTT2** (khung lịch thi ` + '`11/01/2027, 07:45–09:45`' + String.raw`), gồm **5 câu tự luận** ($2.0 \times 5 = 10.0$ điểm), thời lượng luyện tập **120 phút** *(lưu ý: đề thi thật CNTT HCMUS thường có 4 câu trong 90 phút; đề này mở rộng lên 5 câu/120 phút để phủ trọn mọi bẫy khó và dạng nâng cao từ 12 đề thật 2021–2026 cùng toàn bộ lý thuyết MTH00044)*.`,
      String.raw`Sử dụng **Bảng tra Chuẩn tắc $\Phi(z)$ (Trang 90)**, **Bảng tra Student $t_\alpha^n$ đuôi trái (Trang 91)** và các phân vị $F$, $\chi^2$ được in trực tiếp ngay trong từng câu.`,
      String.raw`Làm tròn các kết quả số thập phân đến **4 chữ số thập phân** (giữ nguyên độ chính xác trong các bước tính trung gian). Đọc thật kỹ từng chi tiết bẫy: miền xác định của CDF, hệ số hiệu chuẩn tịnh tiến, gộp lớp $E_j < 5$, trừ $r$ tham số ước lượng trong $\chi^2$, và thứ tự đảo hàng $Y/X$ ở bảng hồi quy!`,
    ],
    questions: [
      {
        id: 'mth00044-synth2-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — BNN Liên tục Từng khúc, Trung vị & Xác suất Có điều kiện',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Thời gian khắc phục một sự cố hạ tầng máy chủ $X$ (đơn vị: giờ) là biến ngẫu nhiên liên tục có hàm mật độ xác suất từng khúc:
$$f(x) = \begin{cases} c x, & 0 \le x \le 1 \\ \dfrac{c}{2}(3 - x), & 1 < x \le 3 \\ 0, & \text{otherwise} \end{cases}$$
(a) *(0.5 điểm)* Tìm hằng số $c$ và xác định hàm phân phối tích lũy $F(x) = P(X \le x)$ với mọi $x \in \mathbb{R}$.
(b) *(0.5 điểm)* Tìm **trung vị** $m_e$ của thời gian khắc phục sự cố $X$.
(c) *(0.5 điểm)* Biết rằng một sự cố đã kéo dài hơn $1$ giờ mà chưa xong, tính xác suất sự cố đó kéo dài ít nhất $2$ giờ.
(d) *(0.5 điểm)* Tính kỳ vọng $\mathbb{E}(X)$ và phương sai $\mathrm{Var}(X)$. Biết chi phí vận hành sự cố được tính theo công thức $C = 60X + 50$ (đơn vị: nghìn đồng), hãy tính $\mathbb{E}(C)$ và $\mathrm{Var}(C)$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Giải đúng $\int_0^1 cx\,dx + \int_1^3 \frac{c}{2}(3-x)\,dx = 1 \implies c = \frac{2}{3}$ và viết đủ $4$ nhánh của $F(x)$ ($x<0$, $[0,1]$, $(1,3]$, $x>3$) với $F(x) = 1 - \frac{(3-x)^2}{6}$ trên $(1, 3]$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Chỉ ra $F(1) = \frac{1}{3} < 0.5 < F(3) = 1 \implies m_e \in (1;\; 3)$, giải $F(m_e) = 0.5$ và chọn đúng nghiệm $m_e = 3 - \sqrt{3} \approx 1.2679$ giờ (loại nghiệm $3 + \sqrt{3} > 3$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Áp dụng công thức xác suất có điều kiện $P(X \ge 2 \mid X > 1) = \frac{1 - F(2)}{1 - F(1)} = \frac{1/6}{2/3} = 0.2500$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Tính đúng $\mathbb{E}(X) = \frac{4}{3} \approx 1.3333$, $\mathbb{E}(X^2) = \frac{13}{6}$, $\mathrm{Var}(X) = \frac{7}{18} \approx 0.3889$ và suy ra $\mathbb{E}(C) = 130.0$, $\mathrm{Var}(C) = 1400.0$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Hàm $f(x)$ chia thành $2$ nhánh khác $0$ trên $[0;\; 1]$ và $(1;\; 3]$, do đó hàm phân phối $F(x)$ bắt buộc phải chia đủ **$4$ miền** ($x < 0$, $0 \le x \le 1$, $1 < x \le 3$, $x > 3$). Bẫy kinh điển: trên miền $(1;\; 3]$, đừng quên **cộng phần tích lũy $F(1) = \frac{1}{3}$** của nhánh trước!`,
          String.raw`Câu (b): Trung vị $m_e$ thỏa $F(m_e) = 0.5$. Kiểm tra mốc phân nhánh $F(1) = \frac{1}{3} < 0.5$ giúp biết ngay $m_e \in (1;\; 3)$ để chọn đúng nhánh phương trình bậc $2$ và loại nghiệm ngoài miền.`,
          String.raw`Câu (c): Vì $\{X \ge 2\} \subset \{X > 1\}$, ta có $P(X \ge 2 \mid X > 1) = \frac{P(X \ge 2)}{P(X > 1)} = \frac{1 - F(2)}{1 - F(1)}$.`,
          String.raw`Câu (d): Tính $\mathbb{E}(X), \mathbb{E}(X^2)$ bằng tổng $2$ tích phân trên $[0;\; 1]$ và $[1;\; 3]$; sau đó dùng tính chất tuyến tính $\mathbb{E}(60X + 50) = 60\mathbb{E}(X) + 50$ và $\mathrm{Var}(60X + 50) = 60^2\mathrm{Var}(X)$ (bỏ hằng số cộng $+50$ và **bình phương** hệ số $60$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm hằng số $c$ và Hàm phân phối tích lũy $F(x)$`,
            formula: String.raw`\begin{aligned}
\int_{-\infty}^{+\infty} f(x)\,dx &= \int_{0}^{1} cx\,dx + \int_{1}^{3} \frac{c}{2}(3 - x)\,dx = c\left[\frac{x^2}{2}\right]_0^1 + \frac{c}{2}\left[3x - \frac{x^2}{2}\right]_1^3 \\
&= \frac{c}{2} + \frac{c}{2}\left[\left(9 - \frac{9}{2}\right) - \left(3 - \frac{1}{2}\right)\right] = \frac{c}{2} + c = \frac{3}{2}c = 1 \implies c = \frac{2}{3} \\
F(x) &= \begin{cases}
0, & x < 0 \\
\displaystyle\int_{0}^{x} \frac{2}{3}t\,dt = \frac{x^2}{3}, & 0 \le x \le 1 \\
\displaystyle\frac{1}{3} + \int_{1}^{x} \frac{1}{3}(3 - t)\,dt = -\frac{1}{2} + x - \frac{x^2}{6} = 1 - \frac{(3 - x)^2}{6}, & 1 < x \le 3 \\
1, & x > 3
\end{cases}
\end{aligned}`,
            condition: String.raw`Kiểm tra tính liên tục tại các điểm nối: $F(0) = 0$, $F(1^-) = F(1^+) = \frac{1}{3}$, $F(3) = 1$, và $f(x) \ge 0\ \forall x \in \mathbb{R}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) & (c) — Trung vị $m_e$ và Xác suất có điều kiện $P(X \ge 2 \mid X > 1)$`,
            formula: String.raw`\begin{aligned}
\text{(b)}\quad F(1) &= \frac{1}{3} < 0.5 < 1 = F(3) \implies m_e \in (1;\; 3) \\
F(m_e) = 0.5 &\iff 1 - \frac{(3 - m_e)^2}{6} = \frac{1}{2} \iff (3 - m_e)^2 = 3 \iff 3 - m_e = \pm\sqrt{3} \\
&\implies m_e = 3 - \sqrt{3} \approx 1.2679 \quad (\text{reject } 3 + \sqrt{3} \approx 4.7321 > 3) \\
\text{(c)}\quad P(X \ge 2 \mid X > 1) &= \frac{P(X \ge 2 \cap X > 1)}{P(X > 1)} = \frac{P(X \ge 2)}{P(X > 1)} = \frac{1 - F(2)}{1 - F(1)} \\
&= \frac{1 - \left(1 - \dfrac{(3 - 2)^2}{6}\right)}{1 - \dfrac{1}{3}} = \frac{1/6}{2/3} = \frac{1}{4} = 0.2500
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (d) — Kỳ vọng, Phương sai của $X$ và của chi phí $C = 60X + 50$`,
            formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= \int_{0}^{1} \frac{2}{3}x^2\,dx + \int_{1}^{3} \frac{1}{3}(3x - x^2)\,dx \\
&= \frac{2}{9} + \frac{1}{3}\left[\frac{3x^2}{2} - \frac{x^3}{3}\right]_1^3 = \frac{2}{9} + \frac{1}{3}\left(\frac{9}{2} - \frac{7}{6}\right) = \frac{2}{9} + \frac{10}{9} = \frac{4}{3} \approx 1.3333 \\
\mathbb{E}(X^2) &= \int_{0}^{1} \frac{2}{3}x^3\,dx + \int_{1}^{3} \frac{1}{3}(3x^2 - x^3)\,dx \\
&= \frac{1}{6} + \frac{1}{3}\left[x^3 - \frac{x^4}{4}\right]_1^3 = \frac{1}{6} + \frac{1}{3}\left(\frac{27}{4} - \frac{3}{4}\right) = \frac{1}{6} + 2 = \frac{13}{6} \approx 2.1667 \\
\mathrm{Var}(X) &= \mathbb{E}(X^2) - [\mathbb{E}(X)]^2 = \frac{13}{6} - \frac{16}{9} = \frac{39 - 32}{18} = \frac{7}{18} \approx 0.3889 \\
\mathbb{E}(C) &= 60\,\mathbb{E}(X) + 50 = 60\left(\frac{4}{3}\right) + 50 = 130.0000 \\
\mathrm{Var}(C) &= 60^2\,\mathrm{Var}(X) = 3600 \times \frac{7}{18} = 1400.0000
\end{aligned}`,
            condition: String.raw`Kết luận: $\mathbb{E}(C) = 130$ nghìn đồng và $\mathrm{Var}(C) = 1400$ (đơn vị bình phương của nghìn đồng, tương ứng độ lệch chuẩn $\approx 37.4166$ nghìn đồng). *(Kiểm chứng nhanh bằng công thức phân phối Tam giác trên $[0, 3]$ có đỉnh $1$: $\mathbb{E}(X) = \frac{0+3+1}{3} = \frac{4}{3}$ và $\mathrm{Var}(X) = \frac{0+9+1-3}{18} = \frac{7}{18}$, khớp tuyệt đối!)*`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), viết $F(x) = \int_1^x \frac{1}{3}(3-t)\,dt$ trên $(1;\; 3]$ mà quên cộng thêm $F(1) = \frac{1}{3}$ làm cho $F(3) = \frac{2}{3} \neq 1$!`,
          String.raw`Ở câu (b), giải phương trình bậc $2$ rồi lấy nhầm nghiệm $3 + \sqrt{3} \approx 4.7321$ nằm ngoài miền $(1;\; 3]$, hoặc thử giải nhầm nhánh $x^2/3 = 0.5 \implies x = \sqrt{1.5} > 1$ (vi phạm miền $[0;\; 1]$!).`,
          String.raw`Ở câu (d), tính sai $\mathrm{Var}(60X + 50) = 60\,\mathrm{Var}(X) + 50$ thay vì $60^2\,\mathrm{Var}(X)$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t2',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Công thức Bayes, Phân phối Chuẩn ngược & Trung bình mẫu (CLT)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một hệ thống tường lửa ứng dụng Web (WAF) tiếp nhận lưu lượng từ $3$ cổng vào độc lập $H_1, H_2, H_3$ với tỷ trọng lưu lượng lần lượt là $40\%$, $35\%$ và $25\%$. Tỷ lệ gói tin bị gắn cờ nghi vấn tấn công từ từng cổng tương ứng là $3\%$, $5\%$ và $8\%$.
(a) *(0.75 điểm)* Chọn ngẫu nhiên một gói tin đi qua tường lửa. Tính xác suất gói tin bị gắn cờ nghi vấn tấn công. Biết rằng gói tin được chọn đã bị gắn cờ nghi vấn, tính xác suất nó đến từ cổng $H_3$ và so sánh với xác suất nó đến từ cổng $H_2$.
(b) *(0.5 điểm)* Thời gian phân tích chuyên sâu $X$ (đơn vị: $\text{ms}$) cho mỗi gói tin nghi vấn tuân theo phân phối chuẩn $X \sim \mathcal{N}(\mu = 120;\; \sigma^2)$ chưa biết $\sigma$. Biết rằng có đúng $5\%$ gói tin cần thời gian phân tích nhiều hơn $152.90\ \text{ms}$ (sử dụng $z_{0.95} = 1.645$). Hãy xác định độ lệch chuẩn $\sigma$ và tính tỷ lệ gói tin có thời gian phân tích nằm trong đoạn $[95;\; 138]\ \text{ms}$.
(c) *(0.75 điểm)* Gọi $\overline{X}_n$ là thời gian phân tích trung bình của một mẫu ngẫu nhiên gồm $n$ gói tin nghi vấn độc lập. Tìm cỡ mẫu nguyên nhỏ nhất $n$ sao cho $P(116 < \overline{X}_n < 124) \ge 0.98$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Khẳng định $\{H_1, H_2, H_3\}$ là hệ đầy đủ, áp dụng công thức xác suất đầy đủ tính đúng $P(A) = 0.0495$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Áp dụng công thức Bayes tính đúng $P(H_3 \mid A) \approx 0.4040$, $P(H_2 \mid A) \approx 0.3535$ và kết luận khả năng từ $H_3$ cao hơn $H_2$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải ngược từ $1 - \Phi\!\left(\frac{152.90 - 120}{\sigma}\right) = 0.05$ ra $\sigma = 20.0\ \text{ms}$ và tính đúng $P(95 \le X \le 138) = \Phi(0.90) - \Phi(-1.25) = 0.7103$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Xác định $\overline{X}_n \sim \mathcal{N}(120;\; 20^2/n)$, chuyển về $\Phi\!\left(\frac{\sqrt{n}}{5}\right) \ge 0.99$`,
            points: 0.25,
          },
          {
            id: 'r5',
            label: String.raw`Câu (c): Tra đúng $z_{0.99} \approx 2.3263$ (hoặc $2.33$), giải $n \ge 135.2918$ và kết luận cỡ mẫu nguyên nhỏ nhất $n_{\min} = 136$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Bài toán chuẩn Hệ đầy đủ + Xác suất đầy đủ + Công thức Bayes ($P(H_1)+P(H_2)+P(H_3) = 1$). Chú ý so sánh hai xác suất hậu nghiệm $P(H_3 \mid A)$ và $P(H_2 \mid A)$ (dù $H_3$ có lưu lượng nhỏ nhất $25\%$, nhưng tỷ lệ nghi vấn $8\%$ lớn nên tích $0.25 \times 0.08 = 0.0200$ vẫn vượt $0.35 \times 0.05 = 0.0175$!).`,
          String.raw`Câu (b): Dạng bài tìm ngược $\sigma$ (giống Câu 4 Đề CNTT 2023–2024): "có $5\%$ nhiều hơn $152.90$" $\iff P(X > 152.90) = 0.05 \iff \Phi\!\left(\frac{32.90}{\sigma}\right) = 0.95 \iff \frac{32.90}{\sigma} = 1.645 \implies \sigma = 20$.`,
          String.raw`Câu (c): Dạng bài tìm cỡ mẫu $n$ cho trung bình mẫu $\overline{X}_n$ (giống Câu 1a Đề CK1 2024–2025 Ca 1), kết hợp bẫy độ tin cậy lẻ $98\%$: khoảng $(116;\; 124)$ đối xứng quanh $120$ nên $2\Phi(\sqrt{n}/5) - 1 \ge 0.98 \iff \Phi(\sqrt{n}/5) \ge 0.99$ (KHÔNG phải $0.98$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Công thức Xác suất Đầy đủ & Công thức Bayes`,
            formula: String.raw`\begin{aligned}
P(A) &= P(H_1)P(A \mid H_1) + P(H_2)P(A \mid H_2) + P(H_3)P(A \mid H_3) \\
&= (0.40)(0.03) + (0.35)(0.05) + (0.25)(0.08) \\
&= 0.0120 + 0.0175 + 0.0200 = 0.0495 \\
P(H_3 \mid A) &= \frac{P(H_3)P(A \mid H_3)}{P(A)} = \frac{0.0200}{0.0495} = \frac{40}{99} \approx 0.4040 \\
P(H_2 \mid A) &= \frac{P(H_2)P(A \mid H_2)}{P(A)} = \frac{0.0175}{0.0495} = \frac{35}{99} \approx 0.3535
\end{aligned}`,
            condition: String.raw`Vì $0.4040 > 0.3535$, khi đã biết gói tin bị gắn cờ nghi vấn, khả năng nó đến từ cổng $H_3$ cao hơn từ cổng $H_2$ (và cao nhất trong cả $3$ cổng vì $P(H_1 \mid A) = 24/99 \approx 0.2424$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Tìm ngược $\sigma$ và tính $P(95 \le X \le 138)$`,
            formula: String.raw`\begin{aligned}
P(X > 152.90) = 0.05 &\iff 1 - \Phi\!\left(\frac{152.90 - 120}{\sigma}\right) = 0.05 \iff \Phi\!\left(\frac{32.90}{\sigma}\right) = 0.95 \\
&\iff \frac{32.90}{\sigma} = z_{0.95} = 1.645 \implies \sigma = \frac{32.90}{1.645} = 20.0000\ \text{ms} \\
P(95 \le X \le 138) &= P\!\left(\frac{95 - 120}{20} \le Z \le \frac{138 - 120}{20}\right) = P(-1.25 \le Z \le 0.90) \\
&= \Phi(0.90) - [1 - \Phi(1.25)] = 0.8159 - (1 - 0.8944) = 0.7103
\end{aligned}`,
            condition: String.raw`Tra Bảng Trang 90: $\Phi(0.90) = 0.8159$ và $\Phi(1.25) = 0.8944$ (khớp chính xác giá trị máy tính $0.7103$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Tìm cỡ mẫu $n$ nhỏ nhất từ phân phối của $\overline{X}_n$`,
            formula: String.raw`\begin{aligned}
\overline{X}_n &\sim \mathcal{N}\!\left(120;\; \frac{20^2}{n}\right) \\
P(116 < \overline{X}_n < 124) &= P\!\left(\frac{116 - 120}{20/\sqrt{n}} < Z < \frac{124 - 120}{20/\sqrt{n}}\right) = P\!\left(-\frac{\sqrt{n}}{5} < Z < \frac{\sqrt{n}}{5}\right) \\
&= 2\Phi\!\left(\frac{\sqrt{n}}{5}\right) - 1 \ge 0.98 \iff \Phi\!\left(\frac{\sqrt{n}}{5}\right) \ge 0.99 \\
&\iff \frac{\sqrt{n}}{5} \ge z_{0.99} \approx 2.3263 \iff n \ge (5 \times 2.3263)^2 \approx 135.2918 \\
&\implies n_{\min} = \lceil 135.2918 \rceil = 136
\end{aligned}`,
            condition: String.raw`Kết luận: Cỡ mẫu nguyên nhỏ nhất cần chọn là $n = 136$ gói tin. *(Dù dùng giá trị làm tròn Bảng Trang 90 $z_{0.99} = 2.33$, ta có $(5 \times 2.33)^2 = 135.7225$ vẫn làm tròn lên chính xác $n_{\min} = 136$!)*`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), viết nhầm $\Phi(32.90/\sigma) = 0.05$ thay vì $0.95$ (do quên chuyển $P(X > a) = 1 - \Phi(\dots)$).`,
          String.raw`Ở câu (c), quên chia độ lệch chuẩn cho $\sqrt{n}$ trong phân phối $\overline{X}_n$, hoặc tra nhầm $z_{0.98} \approx 2.0537$ thay vì $z_{0.99} \approx 2.3263$ khi biến đổi $2\Phi(\dots) - 1 \ge 0.98$.`,
        ],
        relatedTopicId: 'MTH00044-c1-t4',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth2-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Bẫy KTC Tỷ lệ, Hiệu chuẩn mẫu, Kiểm định F → Welch t-test',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`(a) *(0.5 điểm)* Trên một mẫu kiểm thử phần mềm tự động cỡ lớn (không công bố cỡ mẫu $n$), tỷ lệ cảnh báo giả mẫu là $\hat{p} = 0.20$ và dung sai (biên sai số) của khoảng tin cậy $95\%$ cho tỷ lệ $p$ là $\varepsilon_{95\%} = 0.049$ (dùng $z_{0.975} = 1.96$). Hãy tìm **khoảng tin cậy $96\%$** cho $p$ và xác định cỡ mẫu tối thiểu để dung sai của khoảng tin cậy $96\%$ này không vượt quá $0.04$.

(b) *(0.75 điểm)* Một công ty phần cứng so sánh thời lượng pin (đơn vị: giờ) của hai dòng cảm biến IoT độc lập **X** (thế hệ mới) và **Y** (thế hệ cũ) đều có phân phối chuẩn:
- Cảm biến **X**: $n_x = 16$, trung bình đo thô $\bar{x}_{\text{raw}} = 46.5$ giờ, độ lệch chuẩn mẫu hiệu chỉnh $s_x = 6.0$ giờ. *(Lưu ý: thiết bị đo lô X bị sai lệch cố định cộng dư $+0.5$ giờ vào mỗi phép đo, do đó thời lượng thực của mỗi cảm biến bằng giá trị đo **trừ đi $0.5$ giờ**.)*
- Cảm biến **Y**: $n_y = 12$, trung bình mẫu $\bar{y} = 40.0$ giờ, độ lệch chuẩn mẫu hiệu chỉnh $s_y = 3.0$ giờ.

Với mức ý nghĩa $\alpha = 5\%$, hãy thực hiện **kiểm định $F$** để kiểm tra xem phương sai thời lượng pin của hai dòng cảm biến có bằng nhau hay không? *(Cho biết phân vị đuôi trái $F_{0.975}(15, 11) = 3.3299$ và $F_{0.975}(11, 15) = 3.0078$.)*

(c) *(0.75 điểm)* Dựa vào kết luận ở câu (b), hãy sử dụng tiêu chuẩn kiểm định phù hợp ở mức ý nghĩa **$\alpha = 3\%$** để kiểm định ý kiến cho rằng thời lượng pin trung bình của cảm biến X **cao hơn cảm biến Y hơn $2.0$ giờ**. *(Cho biết công thức bậc tự do Welch khi hai phương sai khác nhau:)*
$$df = \frac{\left(\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}\right)^2}{\dfrac{(s_x^2/n_x)^2}{n_x - 1} + \dfrac{(s_y^2/n_y)^2}{n_y - 1}}.$$`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\mathrm{SE} = \frac{0.049}{1.96} = 0.0250$, tra $z_{0.98} \approx 2.0537$, lập KTC $96\%$: $[0.1487;\; 0.2513]$ và tính cỡ mẫu tối thiểu $n_{\min} = 422$ (ghi chú $421$ nếu dùng $z = 2.05$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Hiệu chỉnh đúng $\bar{x} = 46.5 - 0.5 = 46.0$ giờ và khẳng định $s_x = 6.0$ giờ **không đổi** dưới phép tịnh tiến`,
            points: 0.25,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đặt $H_0: \sigma_X^2 = \sigma_Y^2$, $H_1: \sigma_X^2 \neq \sigma_Y^2$, tính $F_0 = \frac{6^2}{3^2} = 4.0000$, lập miền bác bỏ hai phía $(0;\; 0.3325) \cup (3.3299;\; +\infty)$ và kết luận bác bỏ $H_0$ ($\sigma_X^2 \neq \sigma_Y^2$)`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Chọn đúng **Welch $t$-test** cho $H_1: \mu_X - \mu_Y > 2.0$ ($D_0 = 2.0$), tính $t_0 \approx 2.3094$ và bậc tự do $df \approx 23.1579 \implies \lfloor df \rfloor = 23$`,
            points: 0.5,
          },
          {
            id: 'r5',
            label: String.raw`Câu (c): Kẹp chặt $t_{0.97}^{23} \approx 1.9782 < t_{0.975}^{23} = 2.0687 < t_0 = 2.3094$ trên Bảng Trang 91, kết luận bác bỏ $H_0$ (cảm biến X cao hơn Y hơn $2.0$ giờ ở mức $3\%$)`,
            points: 0.25,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Kết hợp bẫy "không cho $n$" (Đề CK1 2024–2025 Ca 1) và bẫy "độ tin cậy lẻ $96\%$" (Đề Hóa CLC / 23CLC): rút ngay $\mathrm{SE} = \frac{0.049}{1.96} = 0.025$ rồi nhân với $z_{1 - 0.04/2} = z_{0.98} \approx 2.0537$ (tương ứng $n = 256$ hàm ẩn).`,
          String.raw`Câu (b): Nhớ trừ sai số đo cố định $-0.5$ giờ cho $\bar{x}$ (còn độ lệch chuẩn $s_x$ bất biến khi trừ hằng số!). Kiểm định $F$ hai phía luôn kiểm tra tỷ số phương sai $F_0 = s_x^2 / s_y^2 = 4.0$ (nhớ bình phương độ lệch chuẩn!) với hai đuôi $F_{0.025}(15,11) = 1/F_{0.975}(11,15)$ và $F_{0.975}(15,11)$.`,
          String.raw`Câu (c): Do câu (b) bác bỏ $\sigma_X^2 = \sigma_Y^2$, bắt buộc chuyển sang **Welch $t$-test** với hiệu giả thuyết $D_0 = 2.0$ (đừng quên trừ $2.0$ trên tử số!). Tuy $\alpha = 3\%$ ($1 - \alpha = 0.97$) không có cột riêng trên Bảng Trang 91, nhưng tại hàng $df = 23$ ta có $t_{0.97}^{23} < t_{0.975}^{23} = 2.0687$, mà $t_0 = 2.3094 > 2.0687 \implies$ chứng minh được bác bỏ $H_0$ hoàn toàn chặt chẽ chỉ bằng Bảng Trang 91!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Đổi độ tin cậy KTC $95\% \to 96\%$ và tính cỡ mẫu tối thiểu`,
            formula: String.raw`\begin{aligned}
\varepsilon_{95\%} &= z_{0.975}\cdot \mathrm{SE} = 0.049 \implies \mathrm{SE} = \frac{0.049}{1.96} = 0.0250 \\
1 - \alpha &= 0.96 \implies 1 - \frac{\alpha}{2} = 0.98 \implies z_{0.98} \approx 2.0537 \\
\varepsilon_{96\%} &= z_{0.98}\cdot \mathrm{SE} = 2.0537 \times 0.0250 \approx 0.0513 \\
\text{CI}_{96\%}(p) &= [0.20 - 0.0513;\; 0.20 + 0.0513] = [0.1487;\; 0.2513] \\
n &\ge \left(\frac{z_{0.98}}{0.04}\right)^2 \hat{p}(1 - \hat{p}) = \left(\frac{2.053749}{0.04}\right)^2 \times 0.20 \times 0.80 \approx 421.7885 \implies n_{\min} = 422
\end{aligned}`,
            condition: String.raw`Nếu dùng giá trị tra Bảng Trang 90 làm tròn $2$ chữ số $z_{0.98} = 2.05$: $\varepsilon_{96\%} = 0.05125 \approx 0.0513$ ($\text{CI}_{96\%} = [0.1487;\; 0.2513]$) và $n \ge 420.25 \implies n_{\min} = 421$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Hiệu chuẩn số liệu & Kiểm định $F$ so sánh hai phương sai ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
\bar{x} &= \bar{x}_{\text{raw}} - 0.5 = 46.5 - 0.5 = 46.0\ \text{h}, \qquad s_x = 6.0\ \text{h} \ (\text{invariant under shift}) \\
H_0 &: \sigma_X^2 = \sigma_Y^2 \qquad \text{vs.} \qquad H_1 : \sigma_X^2 \neq \sigma_Y^2 \\
F_0 &= \frac{s_x^2}{s_y^2} = \frac{6.0^2}{3.0^2} = \frac{36}{9} = 4.0000 \sim \mathfrak{F}(15;\; 11) \quad (\text{under } H_0) \\
F_{0.025}(15, 11) &= \frac{1}{F_{0.975}(11, 15)} = \frac{1}{3.0078} \approx 0.3325, \qquad F_{0.975}(15, 11) = 3.3299 \\
W_{0.05} &= (0;\; 0.3325) \cup (3.3299;\; +\infty)
\end{aligned}`,
            condition: String.raw`Vì $F_0 = 4.0000 > 3.3299$ ($F_0 \in W_{0.05}$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ cơ sở kết luận **phương sai thời lượng pin của hai dòng cảm biến là khác nhau** ($\sigma_X^2 \neq \sigma_Y^2$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định Welch $t$-test với $D_0 = 2.0$ ($\alpha = 3\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_X - \mu_Y \le 2.0 \qquad \text{vs.} \qquad H_1 : \mu_X - \mu_Y > 2.0 \\
\frac{s_x^2}{n_x} &= \frac{36}{16} = 2.25, \qquad \frac{s_y^2}{n_y} = \frac{9}{12} = 0.75 \\
t_0 &= \frac{(\bar{x} - \bar{y}) - 2.0}{\sqrt{\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}}} = \frac{(46.0 - 40.0) - 2.0}{\sqrt{2.25 + 0.75}} = \frac{4.0}{\sqrt{3}} \approx 2.3094 \\
df &= \frac{(2.25 + 0.75)^2}{\dfrac{2.25^2}{15} + \dfrac{0.75^2}{11}} = \frac{9}{0.3375 + 0.051136} = \frac{9}{0.388636} \approx 23.1579 \implies \lfloor df \rfloor = 23 \\
W_{0.03} &= (t_{0.97}^{23};\; +\infty)
\end{aligned}`,
            condition: String.raw`Giá trị tới hạn chính xác là $t_{0.97}^{23} \approx 1.9782$. Khi chỉ dùng Bảng Trang 91 tại hàng $df = 23$, nhờ tính đơn điệu ta kẹp chặt: $t_{0.95}^{23} = 1.7139 < t_{0.97}^{23} < t_{0.975}^{23} = 2.0687$. Vì $t_0 \approx 2.3094 > 2.0687 > t_{0.97}^{23}$ ($p\text{-value} \approx 0.0151 < 0.03$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, có đủ bằng chứng kết luận thời lượng pin trung bình của cảm biến X cao hơn cảm biến Y **hơn $2.0$ giờ**.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), tính nhầm $F_0 = s_x / s_y = 6/3 = 2.0$ (quên bình phương thành $s_x^2 / s_y^2 = 4.0$!) khiến kết luận ngược sang không bác bỏ $H_0$ và chọn nhầm Pooled $t$-test ở câu (c)!`,
          String.raw`Quên trừ sai số đo cố định $-0.5$ giờ khỏi $\bar{x}_{\text{raw}} = 46.5$ (làm sai tử số $t_0$ thành $4.5$ thay vì $4.0$), hoặc trừ nhầm $-0.5$ vào $s_x$!`,
          String.raw`Ở câu (c), quên trừ $D_0 = 2.0$ trên tử số của $t_0$, hoặc thấy $\alpha = 3\%$ không có cột trên Bảng Trang 91 rồi bỏ câu thay vì kẹp qua cột $0.975$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Kiểm định Chi bình phương: Phân phối Poisson & Tính Độc lập',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`(a) *(1.0 điểm)* Theo dõi số sự cố nghiêm trọng xảy ra mỗi giờ tại một cụm máy chủ trong $N = 100$ giờ hoạt động độc lập, người ta thu được thống kê tần số thực nghiệm như sau:
- Số sự cố mỗi giờ ($x_j$): $0,\quad 1,\quad 2,\quad 3,\quad 4$
- Số giờ quan sát ($O_j$): $38,\quad 28,\quad 17,\quad 10,\quad 7$

Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định xem số sự cố nghiêm trọng mỗi giờ có tuân theo **phân phối Poisson** hay không? *(Cho biết các phân vị đuôi trái: $\chi^2_{0.95,\, 1} = 3.8415$, $\chi^2_{0.95,\, 2} = 5.9915$, $\chi^2_{0.95,\, 3} = 7.8147$, $\chi^2_{0.95,\, 4} = 9.4877$.)*

(b) *(1.0 điểm)* Khảo sát ngẫu nhiên $N = 200$ sinh viên CNTT về hình thức ôn thi và mức xếp loại kết quả cuối kỳ, thu được bảng ngẫu nhiên $2 \times 3$ bên dưới. Với mức ý nghĩa $\alpha = 5\%$, hãy kiểm định xem kết quả thi cuối kỳ có **độc lập** với hình thức ôn thi hay không? Nếu hạ mức ý nghĩa xuống $\alpha = 1\%$ thì kết luận có thay đổi không? *(Cho biết $\chi^2_{0.95,\, 2} = 5.9915$ và $\chi^2_{0.99,\, 2} = 9.2103$.)*`,
        promptTable: {
          headers: ['Hình thức ôn thi (Câu b)', 'Giỏi', 'Khá – Trung bình', 'Chưa đạt', 'Tổng hàng'],
          rows: [
            ['Tự học cá nhân', '20', '62', '28', '110'],
            ['Học theo nhóm', '30', '48', '12', '90'],
            ['**Tổng cột**', '**50**', '**110**', '**40**', '**200**'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Ước lượng đúng tham số Poisson $\hat{\lambda} = \bar{x} = \frac{120}{100} = 1.20$ ($r = 1$), tính các $E_j$ và phát hiện $E_{\ge 4} \approx 3.3769 < 5$ để **gộp lớp** $x \ge 3$ ($O_{\ge 3} = 17,\; E_{\ge 3} \approx 12.0513$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $Q^2 \approx 6.9413$, xác định chính xác $df = k - r - 1 = 4 - 1 - 1 = 2$, so sánh $Q^2 \ge 5.9915$ và kết luận **bác bỏ $H_0$** (không tuân theo phân phối Poisson ở mức $5\%$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính đủ $6$ tần số lý thuyết $e_{ij} = \frac{n_i m_j}{200}$ ($27.5,\; 60.5,\; 22.0;\; 22.5,\; 49.5,\; 18.0$, mọi $e_{ij} \ge 5$) và tính đúng $Q^2 \approx 8.2645$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Xác định $df = (2-1)(3-1) = 2$, kết luận bác bỏ $H_0$ ở $\alpha = 5\%$ ($8.2645 \ge 5.9915$) nhưng **có thay đổi** ở $\alpha = 1\%$ ($8.2645 < 9.2103$: chưa bác bỏ $H_0$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a) cài liên hoàn **hai bẫy kinh điển** của kiểm định $\chi^2$ Goodness-of-fit: (1) chưa cho tham số $\lambda \implies$ phải ước lượng $\hat{\lambda} = \bar{x} = 1.20$ nên $r = 1$ (trừ thêm $1$ bậc tự do!); (2) tính lớp đuôi $p_{\ge 4} = 1 - (p_0+p_1+p_2+p_3)$ thấy $E_{\ge 4} \approx 3.3769 < 5 \implies$ BẮT BUỘC gộp hai lớp cuối thành $x \ge 3$, còn $k = 4$ lớp $\implies df = 4 - 1 - 1 = 2$!`,
          String.raw`Chú ý lý do đề in sẵn cả $4$ ngưỡng $df = 1, 2, 3, 4$: vì $Q^2 \approx 6.9413$ nằm chính giữa $5.9915$ ($df=2$) và $7.8147$ ($df=3$), nên nếu quên trừ $r = 1$ hoặc quên gộp lớp sẽ ra **sai hoàn toàn kết luận**!`,
          String.raw`Câu (b): Bảng $2 \times 3$ có $df = (2 - 1)(3 - 1) = 2$. Kiểm tra tất cả $6$ giá trị $e_{ij}$ đều $\ge 5$ (các số rất đẹp $27.5, 60.5, 22, 22.5, 49.5, 18$). Đối chiếu $Q^2$ với cả hai ngưỡng $\chi^2_{0.95,\, 2} = 5.9915$ và $\chi^2_{0.99,\, 2} = 9.2103$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Ước lượng $\hat{\lambda}$ ($r = 1$), tính $E_j$ và gộp lớp $E_j < 5$`,
            formula: String.raw`\begin{aligned}
H_0 &: X \sim \mathcal{P}(\lambda) \qquad \text{vs.} \qquad H_1 : X \not\sim \mathcal{P}(\lambda) \\
\hat{\lambda} &= \bar{x} = \frac{0(38) + 1(28) + 2(17) + 3(10) + 4(7)}{100} = \frac{0 + 28 + 34 + 30 + 28}{100} = 1.20 \quad (r = 1) \\
p_0 &= e^{-1.2} \approx 0.3012 \implies E_0 = 30.1194, \qquad p_1 = 1.2 e^{-1.2} \approx 0.3614 \implies E_1 = 36.1433 \\
p_2 &= \frac{1.2^2}{2!}e^{-1.2} \approx 0.2169 \implies E_2 = 21.6860, \qquad p_3 = \frac{1.2^3}{3!}e^{-1.2} \approx 0.0867 \implies E_3 = 8.6744 \\
p_{\ge 4} &= 1 - (p_0 + p_1 + p_2 + p_3) \approx 0.0338 \implies E_{\ge 4} = 3.3769 < 5 \quad (\text{must merge!})
\end{aligned}`,
            condition: String.raw`Vì $E_{\ge 4} = 3.3769 < 5$, gộp lớp $x = 3$ và $x \ge 4$ thành nhóm $x \ge 3$: $O_{\ge 3} = 10 + 7 = 17$, $E_{\ge 3} = 8.6744 + 3.3769 = 12.0513 \ge 5$. Sau khi gộp còn $k = 4$ lớp.`,
          },
          {
            type: 'table',
            title: String.raw`2. Bảng tính thống kê $Q^2$ Câu (a) sau khi gộp lớp ($k = 4,\; r = 1$)`,
            headers: ['Lớp $x$', '$O_j$', '$p_j$', '$E_j = 100p_j$', '$(O_j - E_j)^2 / E_j$'],
            rows: [
              ['$0$', '$38$', '$0.3012$', '$30.1194$', '$2.0619$'],
              ['$1$', '$28$', '$0.3614$', '$36.1433$', '$1.8347$'],
              ['$2$', '$17$', '$0.2169$', '$21.6860$', '$1.0126$'],
              [String.raw`$\ge 3$`, '$17$', '$0.1205$', '$12.0513$', '$2.0321$'],
              ['**Tổng**', '**$100$**', '**$1.0000$**', '**$100.0000$**', '**$Q^2 = 6.9413$**'],
            ],
            content: String.raw`Bậc tự do: $df = k - r - 1 = 4 - 1 - 1 = 2$. Miền bác bỏ $W_{0.05} = [\chi^2_{0.95,\, 2};\; +\infty) = [5.9915;\; +\infty)$. Vì $Q^2 \approx 6.9413 \ge 5.9915$ ($p\text{-value} \approx 0.0311 < 0.05$), ta **bác bỏ $H_0$**: với mức ý nghĩa $5\%$, số sự cố mỗi giờ **không tuân theo** phân phối Poisson.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Kiểm định tính độc lập ($\chi^2$, bảng $2 \times 3$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \text{Independent} \qquad \text{vs.} \qquad H_1 : \text{Dependent} \\
e_{11} &= \frac{110 \times 50}{200} = 27.5, \qquad e_{12} = \frac{110 \times 110}{200} = 60.5, \qquad e_{13} = \frac{110 \times 40}{200} = 22.0 \\
e_{21} &= \frac{90 \times 50}{200} = 22.5, \qquad e_{22} = \frac{90 \times 110}{200} = 49.5, \qquad e_{23} = \frac{90 \times 40}{200} = 18.0 \\
Q^2 &= \frac{(20 - 27.5)^2}{27.5} + \frac{(62 - 60.5)^2}{60.5} + \frac{(28 - 22.0)^2}{22.0} + \frac{(30 - 22.5)^2}{22.5} + \frac{(48 - 49.5)^2}{49.5} + \frac{(12 - 18.0)^2}{18.0} \\
&= 2.0455 + 0.0372 + 1.6364 + 2.5000 + 0.0455 + 2.0000 = 8.2645 \\
df &= (r - 1)(s - 1) = (2 - 1)(3 - 1) = 2
\end{aligned}`,
            condition: String.raw`Mọi $e_{ij} \ge 5$ thỏa điều kiện Pearson (kiểm tra chéo bằng công thức rút gọn: $\sum\sum n_{ij}^2/e_{ij} - 200 = 208.2645 - 200 = 8.2645$). **Ở $\alpha = 5\%$:** $Q^2 = 8.2645 \ge 5.9915 = \chi^2_{0.95,\, 2} \implies$ **Bác bỏ $H_0$** (kết quả thi phụ thuộc hình thức ôn thi). **Ở $\alpha = 1\%$:** $Q^2 = 8.2645 < 9.2103 = \chi^2_{0.99,\, 2} \implies$ **Chưa đủ cơ sở bác bỏ $H_0$** — kết luận **CÓ thay đổi** (phù hợp $0.01 < p\text{-value} \approx 0.0160 < 0.05$).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), quên kiểm tra điều kiện $E_{\ge 4} = 3.3769 < 5$ mà tính thẳng $5$ lớp, hoặc đã gộp còn $k = 4$ nhưng quên trừ $r = 1$ (lấy $df = 3 \implies 7.8147 > 6.9413$) dẫn đến **ngược kết luận**!`,
          String.raw`Tính $p_4 = e^{-1.2}(1.2)^4/4!$ thay vì $p_{\ge 4} = 1 - (p_0 + p_1 + p_2 + p_3)$ làm tổng xác suất lý thuyết $\sum p_j < 1$.`,
          String.raw`Ở câu (b), tính nhầm $df = 2 \times 3 - 1 = 5$ thay vì $(2 - 1)(3 - 1) = 2$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t5',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
      {
        id: 'mth00044-synth2-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Hồi quy Đảo hàng & Tuyến tính hóa Mô hình Hàm mũ',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Bảng bên dưới ghi lại giá trị hàm mất mát kiểm định (validation loss, biến phụ thuộc $Y > 0$) của một mô hình mạng nơ-ron sâu theo số vòng huấn luyện (epoch, biến độc lập $X$) tại $n = 8$ thời điểm quan sát. *(Chú ý kỹ thứ tự hai hàng trong bảng dữ liệu!)*
(a) *(0.75 điểm)* Áp dụng mô hình hồi quy tuyến tính đơn $Y = a_0 + a_1 X + \varepsilon$, hãy ước lượng $\hat{a}_0, \hat{a}_1$ bằng phương pháp bình phương bé nhất, tính hệ số xác định $R^2$ và hệ số tương quan mẫu $r_{XY}$. Từ đó dự đoán $\widehat{Y}$ tại $X = 20$ và giải thích vì sao mô hình tuyến tính không phù hợp với đặc tính của dữ liệu ở vùng đuôi.
(b) *(1.25 điểm)* Để khắc phục nhược điểm ở câu (a), một kỹ sư đề xuất mô hình suy giảm hàm mũ $Y = b_0 b_1^X$ ($b_0 > 0,\; b_1 > 0$). Sử dụng phép biến đổi $Z = \ln(Y)$, hãy phát biểu mô hình hồi quy tuyến tính của $Z$ theo $X$, ước lượng $\hat{b}_0, \hat{b}_1$, dự báo $\widehat{Y}(0)$ và $\widehat{Y}(20)$, đồng thời tính $R^2_{XZ}$ để đánh giá độ phù hợp của mô hình mới.`,
        promptTable: {
          headers: ['Biến quan sát', '1', '2', '3', '4', '5', '6', '7', '8'],
          rows: [
            ['Hàm mất mát $Y$', '2.50', '1.82', '1.31', '0.94', '0.68', '0.49', '0.25', '0.10'],
            ['Số epoch $X$', '0', '2', '4', '6', '8', '10', '14', '20'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Đọc đúng biến độc lập $X$ ở **hàng dưới** và $Y$ ở **hàng trên**, tính đúng $S_{xx} = 304$, $S_{yy} \approx 4.7561$, $S_{xy} = -34.36$, ước lượng $\hat{a}_1 \approx -0.1130$, $\hat{a}_0 \approx 1.9155$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $R^2 \approx 0.8166$, $r_{XY} \approx -0.9036$ (đúng dấu âm!), $\widehat{Y}(20) \approx -0.3451 < 0$ và giải thích bất hợp lý vì hàm mất mát $Y > 0$ không thể âm`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tuyến tính hóa đúng $Z = \ln(Y) = \ln(b_0) + X\ln(b_1) + \varepsilon' = c_0 + c_1 X + \varepsilon'$ và tính đúng $\hat{c}_1 \approx -0.1620$, $\hat{c}_0 \approx 0.9131$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Khôi phục đúng $\hat{b}_0 = e^{\hat{c}_0} \approx 2.4921$, $\hat{b}_1 = e^{\hat{c}_1} \approx 0.8504$ ($\widehat{Y} = 2.4921 \times 0.8504^X$)`,
            points: 0.25,
          },
          {
            id: 'r5',
            label: String.raw`Câu (b): Dự báo đúng $\widehat{Y}(0) \approx 2.4921$, $\widehat{Y}(20) \approx 0.0976$ (bám sát thực tế $0.10$) và tính $R^2_{XZ} \approx 0.9998$ ($99.98\%$) khẳng định mô hình hàm mũ khớp vượt trội`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`**Bẫy đọc bảng kinh điển** (từ Đề CK2 2023–2024 Câu 3): hàng đầu tiên là $Y$ (hàm mất mát) còn hàng thứ hai mới là $X$ (số epoch)! Luôn gán đúng $x_i$ vào cột $X$ và $y_i$ vào cột $Y$ trên máy tính Casio.`,
          String.raw`Câu (a): Tính $S_{xx}, S_{yy}, S_{xy} \to \hat{a}_1, \hat{a}_0$. Vì hàm mất mát giảm theo epoch nên $S_{xy} < 0, \hat{a}_1 < 0 \implies$ **nhớ lấy dấu âm** cho $r_{XY} = -\sqrt{R^2}$! Tại $X = 20$, đường thẳng OLS đâm xuống dưới trục hoành ($\widehat{Y}(20) < 0$), vi phạm ràng buộc $Y > 0$.`,
          String.raw`Câu (b): Lấy $\ln$ hai vế biến $Y = b_0 b_1^X$ thành hồi quy tuyến tính $Z = c_0 + c_1 X$ với $c_0 = \ln(b_0),\; c_1 = \ln(b_1)$. Sau khi tìm $\hat{c}_0, \hat{c}_1$, PHẢI lấy hàm mũ ngược $\hat{b}_0 = e^{\hat{c}_0}$ và $\hat{b}_1 = e^{\hat{c}_1}$ (nếu dùng $\log_{10}(Y)$ thì lấy $10^{\hat{c}'_0}, 10^{\hat{c}'_1}$ vẫn ra chính xác cùng đáp án!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Mô hình hồi quy tuyến tính đơn $Y = a_0 + a_1 X + \varepsilon$`,
            formula: String.raw`\begin{aligned}
n &= 8, \qquad \sum x_i = 64 \implies \bar{x} = 8.0, \qquad \sum y_i = 8.09 \implies \bar{y} = 1.01125 \\
\sum x_i^2 &= 816, \qquad \sum y_i^2 = 12.9371, \qquad \sum x_i y_i = 30.36 \\
S_{xx} &= 816 - 8(8)^2 = 304, \qquad S_{yy} = 12.9371 - 8(1.01125)^2 \approx 4.7561 \\
S_{xy} &= 30.36 - 8(8)(1.01125) = 30.36 - 64.72 = -34.36 \\
\hat{a}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{-34.36}{304} \approx -0.1130, \qquad \hat{a}_0 = \bar{y} - \hat{a}_1\bar{x} \approx 1.9155 \\
R^2 &= \frac{\hat{a}_1 S_{xy}}{S_{yy}} = \frac{3.883584}{4.756088} \approx 0.8166 \quad (81.66\%), \qquad r_{XY} = -\sqrt{R^2} \approx -0.9036 \\
\widehat{Y}(20) &= 1.915461 + (-0.113026)(20) \approx -0.3451 < 0
\end{aligned}`,
            condition: String.raw`Phương trình tuyến tính: $\widehat{Y} = 1.9155 - 0.1130X$. Tại $X = 20$, mô hình dự báo $\widehat{Y}(20) \approx -0.3451 < 0$ là **vô lý về mặt thực nghiệm** vì giá trị hàm mất mát kiểm định $Y > 0$ không bao giờ âm (thực tế tại $X = 20$, $Y = 0.10$), chứng tỏ xu hướng giảm của loss có dạng cong hàm mũ chứ không tuyến tính.`,
          },
          {
            type: 'text',
            title: String.raw`2. Câu (b) — Tuyến tính hóa mô hình hàm mũ bằng $Z = \ln(Y)$`,
            content: String.raw`Lấy logarit tự nhiên hai vế của $Y = b_0 b_1^X$ ($b_0 > 0,\; b_1 > 0$), đặt $Z = \ln(Y)$:
$$Z = \ln(Y) = \ln(b_0) + X\ln(b_1) + \varepsilon' = c_0 + c_1 X + \varepsilon'$$
với $c_0 = \ln(b_0)$ và $c_1 = \ln(b_1)$. Tính bảng giá trị $z_i = \ln(y_i)$ cho $8$ điểm quan sát:
$$z_i \in \{0.9163,\; 0.5988,\; 0.2700,\; -0.0619,\; -0.3857,\; -0.7133,\; -1.3863,\; -2.3026\}$$`,
          },
          {
            type: 'formula',
            title: String.raw`3. Ước lượng $\hat{b}_0, \hat{b}_1$, dự báo $\widehat{Y}(0),\; \widehat{Y}(20)$ và kiểm chứng $R^2_{XZ}$`,
            formula: String.raw`\begin{aligned}
\sum z_i &\approx -3.0646 \implies \bar{z} \approx -0.3831, \qquad \sum z_i^2 \approx 9.1563, \qquad \sum x_i z_i \approx -73.7721 \\
S_{zz} &= 9.156251 - 8(-0.383077)^2 \approx 7.9823 \\
S_{xz} &= -73.772093 - 8(8)(-0.383077) \approx -49.2552 \\
\hat{c}_1 &= \frac{S_{xz}}{S_{xx}} = \frac{-49.255190}{304} \approx -0.1620, \qquad \hat{c}_0 = \bar{z} - \hat{c}_1\bar{x} \approx 0.9131 \\
\hat{b}_0 &= e^{\hat{c}_0} = e^{0.913113} \approx 2.4921, \qquad \hat{b}_1 = e^{\hat{c}_1} = e^{-0.162024} \approx 0.8504 \\
\widehat{Y}(X) &= 2.4921 \times (0.8504)^X \\
\widehat{Y}(0) &= 2.4921, \qquad \widehat{Y}(20) = 2.492067 \times (0.850421)^{20} \approx 0.0976 \\
R^2_{XZ} &= \frac{\hat{c}_1 S_{xz}}{S_{zz}} = \frac{7.980506}{7.982269} \approx 0.9998 \quad (99.98\%)
\end{aligned}`,
            condition: String.raw`**Nhận xét:** Mô hình suy giảm hàm mũ $\widehat{Y} = 2.4921 \times (0.8504)^X$ đạt $R^2_{XZ} \approx 99.98\%$ ($r_{XZ} \approx -0.9999$), cho thấy sau mỗi epoch hàm mất mát còn lại trung bình $85.04\%$ (giảm đều $14.96\%$/epoch), luôn thỏa $\widehat{Y} > 0$, đồng thời dự báo $\widehat{Y}(0) \approx 2.4921$ (thực tế $2.50$) và $\widehat{Y}(20) \approx 0.0976$ (thực tế $0.10$) khớp gần như hoàn hảo! *(Lưu ý: nếu dùng $Z' = \log_{10}(Y)$ thì $\hat{b}_0 = 10^{\hat{c}'_0} = 2.4921$ và $\hat{b}_1 = 10^{\hat{c}'_1} = 0.8504$ hoàn toàn trùng khớp.)*`,
          },
        ],
        pitfalls: [
          String.raw`Nhập ngược hàng trên ($Y$) làm biến độc lập $X$ và hàng dưới ($X$) làm $Y$ khiến toàn bộ phương trình hồi quy và dự báo sai hoàn toàn!`,
          String.raw`Ghi $r_{XY} = +0.9036$ thay vì $-0.9036$ khi bấm căn bậc hai $\sqrt{R^2}$ mà quên đối chiếu dấu âm của $\hat{a}_1$.`,
          String.raw`Ở câu (b), kết luận nhầm $\hat{b}_0 = 0.9131,\; \hat{b}_1 = -0.1620$ (quên bước lấy lũy thừa ngược $e^{\hat{c}_0}, e^{\hat{c}_1}$!), hoặc dùng $\log_{10}$ nhưng khôi phục bằng $e^{(\cdot)}$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Tổng hợp từ 12 đề thật (2021–2026) & học liệu MTH00044',
      },
    ],
  },
];
