import type { MockExam } from '../../../types/exam';

export const mth00044RecentPastExams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 — CK1 2025–2026 (Ca 1: 7g45, 19/01/2026, MTH00044, 90 phút)
  // Nguồn ảnh gốc: 4.1_Ca1_CK_XSTK_2025_2026.jpg + 4.2_Ca1_CK_XSTK_2025_2026.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2025-2026-ca1',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 1 (Ca 1) · 2025–2026 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Mã HP MTH00044 · Thi ngày 19/01/2026 (Ca 1: 7g45)',
    yearLabel: 'Đề thi thật · CK1 2025–2026 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 1 năm học 2025–2026 (Ca 1: 7g45, ngày 19/01/2026, Mã HP MTH00044)** — gồm **4 câu tự luận** ($3.0 + 2.0 + 2.0 + 3.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`Bảng tra phân phối chuẩn tắc (phân phối Gauss) và phân phối Student $t$ được in ở Phụ lục 1 và 2 (trang 3–4 của đề gốc; không kèm ảnh 2 trang phụ lục nên lời giải đối chiếu theo Bảng tra chuẩn HCMUS Trang 90–91 và kiểm chứng bằng giá trị chính xác).`,
      String.raw`Các phép tính toán cần **làm tròn đến 4 chữ số thập phân**; **không viết đáp án dưới dạng phân số** (giữ đầy đủ chữ số trong bước trung gian).`,
      String.raw`Ghi chú nguồn số hóa: ảnh gốc ` + '`4.1_Ca1_CK_XSTK_2025_2026.jpg`' + String.raw` & ` + '`4.2_Ca1_CK_XSTK_2025_2026.jpg`' + String.raw` (tiêu đề in chữ GIỮA gạch ngang, sửa thành CUỐI; Mã lưu trữ phòng KT-ĐBCL: CK 2526 1 / MTH00044).`,
    ],
    questions: [
      {
        id: 'mth00044-2526c1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Phân phối Chuẩn, Nhị thức & Xấp xỉ Chuẩn',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một hệ thống Cloud Server xử lý các yêu cầu từ người dùng. Giả sử thời gian phản hồi của hệ thống cho mỗi yêu cầu là một biến ngẫu nhiên $X$ tuân theo phân phối chuẩn với trung bình $\mu = 200\ \text{ms}$ và độ lệch chuẩn $\sigma = 40\ \text{ms}$. Một gói tin được coi là bị lỗi nếu thời gian phản hồi của nó vượt quá tiêu chuẩn cho phép. Theo tiêu chuẩn dịch vụ, một yêu cầu bị coi là “trễ hạn” (lỗi kỹ thuật) nếu thời gian phản hồi của nó vượt quá $282\ \text{ms}$.
a) Tính xác suất để một yêu cầu bất kỳ được xử lý với thời gian phản hồi nằm trong khoảng từ $180\ \text{ms}$ đến $250\ \text{ms}$.
b) Tính xác suất để một gói tin bị lỗi khi truyền tải. Xét một phiên làm việc gồm $20$ gói tin được gửi đi độc lập. Gọi $Y$ là số gói tin bị lỗi trong phiên này. Hãy tính xác suất để có nhiều nhất $2$ gói tin bị lỗi.
c) Trong giờ cao điểm, hệ thống phải xử lý một lượng lớn gói tin là $n = 10000$ gói. Xác suất để số lượng gói tin bị lỗi trong đợt truyền này nằm trong khoảng từ $185$ đến $225$ gói bằng xấp xỉ bao nhiêu?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Chuẩn hóa đúng $Z = \frac{X - 200}{40}$, tra bảng $\Phi(1.25) = 0.8944$, $\Phi(-0.50) = 0.3085$ và tính $P(180 \le X \le 250) = 0.5859$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính đúng xác suất một gói tin bị lỗi $p = P(X > 282) = 1 - \Phi(2.05) = 0.0202$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Nhận diện $Y \sim B(20;\; 0.0202)$ và tính chính xác $P(Y \le 2) = P(Y=0) + P(Y=1) + P(Y=2) \approx 0.9927$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Xác định $W \sim B(10000;\; 0.0202)$, tính $\mu_W = 202$, $\sigma_W \approx 14.0684$ và kiểm tra điều kiện xấp xỉ chuẩn ($np \ge 5,\; n(1-p) \ge 5$)`,
            points: 0.5,
          },
          {
            id: 'r5',
            label: String.raw`Câu (c): Áp dụng hiệu chỉnh liên tục $P(184.5 \le W_c \le 225.5)$ và tra bảng tính đúng xác suất xấp xỉ $0.8450$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $X \sim \mathcal{N}(200;\; 40^2)$ (lưu ý đề cho trực tiếp độ lệch chuẩn $\sigma = 40$, không phải phương sai!). Chuẩn hóa hai đầu $180$ và $250$ về $Z \sim \mathcal{N}(0;\; 1)$ rồi tra Bảng Trang 90.`,
          String.raw`Câu (b): Tìm xác suất lỗi $p = P(X > 282) = 1 - \Phi(2.05)$. Với $20$ gói tin độc lập, $Y \sim B(20;\; p)$. "Nhiều nhất $2$ gói tin bị lỗi" là biến cố $Y \le 2$, tính tổng $3$ số hạng $k = 0, 1, 2$ (không xấp xỉ chuẩn vì $np = 0.404 < 5$!).`,
          String.raw`Câu (c): Với $n = 10000$, gọi $W \sim B(10000;\; p)$ là số gói tin bị lỗi. Do $np = 202 \ge 5$ và $n(1-p) = 9798 \ge 5$, áp dụng xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh liên tục: $[185;\; 225] \to [184.5;\; 225.5]$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $P(180 \le X \le 250)$`,
            formula: String.raw`\begin{aligned}
X &\sim \mathcal{N}(\mu = 200;\; \sigma^2 = 40^2) \\
P(180 \le X \le 250) &= P\!\left(\frac{180 - 200}{40} \le Z \le \frac{250 - 200}{40}\right) = P(-0.50 \le Z \le 1.25) \\
&= \Phi(1.25) - \Phi(-0.50) = \Phi(1.25) - [1 - \Phi(0.50)] \\
&= 0.8944 - (1 - 0.6915) = 0.8944 - 0.3085 = 0.5859
\end{aligned}`,
            condition: String.raw`Tra Bảng Trang 90: $\Phi(1.25) = 0.8944$, $\Phi(0.50) = 0.6915$. (Giá trị tính máy chính xác: $0.5858$.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Xác suất một gói tin bị lỗi & $P(Y \le 2)$`,
            formula: String.raw`\begin{aligned}
p = P(X > 282) &= 1 - \Phi\!\left(\frac{282 - 200}{40}\right) = 1 - \Phi(2.05) = 1 - 0.9798 = 0.0202 \\
Y &\sim B(n = 20;\; p = 0.0202) \\
P(Y \le 2) &= P(Y = 0) + P(Y = 1) + P(Y = 2) \\
&= C_{20}^{0}(0.0202)^0(0.9798)^{20} + C_{20}^{1}(0.0202)^1(0.9798)^{19} + C_{20}^{2}(0.0202)^2(0.9798)^{18} \\
&= 0.6649 + 0.2742 + 0.0537 = 0.9927
\end{aligned}`,
            condition: String.raw`Giữ chính xác trung gian: $0.664888 + 0.274153 + 0.053695 = 0.992736 \approx 0.9927$. (Dùng $p$ chính xác $0.020182$ cho $0.9928$.)`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Xấp xỉ Nhị thức bằng Chuẩn cho $n = 10000$`,
            formula: String.raw`\begin{aligned}
W &\sim B(10000;\; 0.0202) \\
\mu_W &= np = 10000 \times 0.0202 = 202 \\
\sigma_W &= \sqrt{np(1 - p)} = \sqrt{10000 \times 0.0202 \times 0.9798} = \sqrt{197.9196} \approx 14.0684 \\
P(185 \le W \le 225) &\approx P(184.5 \le W_c \le 225.5) = \Phi\!\left(\frac{225.5 - 202}{14.0684}\right) - \Phi\!\left(\frac{184.5 - 202}{14.0684}\right) \\
&= \Phi(1.6704) - \Phi(-1.2439) \approx \Phi(1.67) - [1 - \Phi(1.24)] \\
&= 0.9525 - (1 - 0.8925) = 0.9525 - 0.1075 = 0.8450
\end{aligned}`,
            condition: String.raw`Điều kiện xấp xỉ thỏa mạnh ($np = 202 \ge 5,\; n(1-p) = 9798 \ge 5$). Tra bảng Trang 90: $\Phi(1.67) = 0.9525$, $\Phi(1.24) = 0.8925$ (giá trị chính xác: $0.8458$). Ghi chú: nếu không dùng hiệu chỉnh liên tục, $\Phi(1.63) - \Phi(-1.21) = 0.9484 - 0.1131 = 0.8353$.`,
          },
        ],
        pitfalls: [
          String.raw`Lấy nhầm $p = \Phi(2.05) = 0.9798$ thay vì $1 - \Phi(2.05) = 0.0202$ cho biến cố "vượt quá $282\ \text{ms}$".`,
          String.raw`Ở câu (b), dùng xấp xỉ chuẩn cho $Y \sim B(20; 0.0202)$ là sai hoàn toàn vì $np = 0.404 < 5$; bắt buộc tính trực tiếp tổng Nhị thức.`,
          String.raw`Ở câu (c), hiệu chỉnh liên tục sai chiều cho đoạn đóng $[185; 225]$: cận dưới phải **trừ** $0.5$ ($184.5$) và cận trên phải **cộng** $0.5$ ($225.5$).`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề CK1 2025–2026 Ca 1 (4.1–4.2)',
      },
      {
        id: 'mth00044-2526c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Khoảng tin cậy Trung bình & Chọn cỡ mẫu',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một kỹ sư mạng muốn đánh giá tốc độ phản hồi trung bình (ms) của một cụm máy chủ mới dưới tải trọng cao. Do hệ thống đo lường có sai số cố định, mỗi kết quả đo được đều phải cộng thêm một hệ số điều chỉnh là $2\ \text{ms}$. Kỹ sư tiến hành đo ngẫu nhiên $10$ gói tin và thu được bộ dữ liệu thô (chưa điều chỉnh) như bảng bên dưới.
(a) Tìm khoảng tin cậy $95\%$ cho tốc độ phản hồi trung bình của toàn hệ thống. Biết rằng tốc độ phản hồi tuân theo phân phối chuẩn.
(b) Nếu muốn sai số ước lượng (độ chính xác của ước lượng) không vượt quá $3\ \text{ms}$ với độ tin cậy $99\%$, kỹ sư cần phải đo thêm ít nhất bao nhiêu gói tin nữa?`,
        promptTable: {
          headers: ['Gói tin', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Tốc độ đo (ms)', '195', '208', '192', '215', '202', '198', '210', '205', '190', '205'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Cộng đúng hệ số điều chỉnh $+2\ \text{ms}$ ($\bar{x}_{\text{raw}} = 202 \implies \bar{x} = 204\ \text{ms}$) và tính đúng độ lệch chuẩn mẫu hiệu chỉnh $s \approx 8.1377\ \text{ms}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Xác định Student $df = 9$, tra $t_{0.975}^{9} = 2.2622$, tính biên sai số $\varepsilon \approx 5.8215$ và KTC $95\%$: $[198.1785;\; 209.8215]\ \text{ms}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập đúng công thức cỡ mẫu với $z_{0.995} \approx 2.5758$, tính $n \ge 48.8197$ và làm tròn lên $n_{\min} = 49$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Trừ đi $10$ gói tin đã đo để kết luận cần đo **thêm** ít nhất $49 - 10 = 39$ gói tin nữa`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc kỹ bẫy dữ liệu thô: mỗi giá trị đo $x_i^{\text{raw}}$ phải cộng thêm $2\ \text{ms}$ thành $x_i = x_i^{\text{raw}} + 2$. Theo tính chất thống kê mô tả, trung bình tăng thêm $2$ ($\bar{x} = \bar{x}_{\text{raw}} + 2$) còn phương sai và độ lệch chuẩn mẫu $s$ **không đổi**.`,
          String.raw`Câu (a): $n = 10 \le 30$, tổng thể phân phối chuẩn, chưa biết $\sigma^2 \implies$ dùng phân phối Student với bậc tự do $df = n - 1 = 9$ và tra cột $1 - \alpha/2 = 0.975$ trên Bảng Trang 91.`,
          String.raw`Câu (b): Theo công thức chọn cỡ mẫu HCMUS (Trang 43), khi chưa biết $\sigma$ ta dùng $s$ thay cho $\sigma$: $n \ge \left(\frac{z_{1-\alpha/2}\cdot s}{\varepsilon^*}\right)^2$ với $1 - \alpha/2 = 0.995$. Sau khi làm tròn lên $n_{\min}$, nhớ **trừ $10$** vì đề hỏi cần đo **thêm** bao nhiêu gói tin nữa!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính thống kê mẫu sau khi điều chỉnh $+2\ \text{ms}$`,
            formula: String.raw`\begin{aligned}
\sum_{i=1}^{10} x_i^{\text{raw}} &= 195 + 208 + 192 + 215 + 202 + 198 + 210 + 205 + 190 + 205 = 2020 \\
\bar{x}_{\text{raw}} &= \frac{2020}{10} = 202.0\ \text{ms} \implies \bar{x} = \bar{x}_{\text{raw}} + 2 = 204.0\ \text{ms} \\
s^2 &= \frac{1}{n - 1}\sum_{i=1}^{10}(x_i^{\text{raw}} - 202)^2 = \frac{49 + 36 + 100 + 169 + 0 + 16 + 64 + 9 + 144 + 9}{9} = \frac{596}{9} \approx 66.2222 \\
s &= \sqrt{\frac{596}{9}} \approx 8.1377\ \text{ms}
\end{aligned}`,
            condition: String.raw`Dữ liệu sau điều chỉnh: $197, 210, 194, 217, 204, 200, 212, 207, 192, 207$ có $\bar{x} = 204.0\ \text{ms}$ và độ lệch chuẩn mẫu hiệu chỉnh $s \approx 8.1377\ \text{ms}$ (bất biến dưới phép tịnh tiến $+2$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) — Khoảng tin cậy $95\%$ cho tốc độ phản hồi trung bình $\mu$`,
            formula: String.raw`\begin{aligned}
df &= n - 1 = 9, \qquad 1 - \frac{\alpha}{2} = 0.975 \implies t_{0.975}^{9} = 2.2622 \quad (\text{Table p. 91}) \\
\varepsilon &= t_{0.975}^{9} \cdot \frac{s}{\sqrt{n}} = 2.2622 \times \frac{8.1377}{\sqrt{10}} = 2.2622 \times 2.5734 \approx 5.8215\ \text{ms} \\
\text{CI}_{95\%}(\mu) &= [\bar{x} - \varepsilon;\; \bar{x} + \varepsilon] = [204.0 - 5.8215;\; 204.0 + 5.8215] = [198.1785;\; 209.8215]\ \text{ms}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Số gói tin cần đo thêm ở độ tin cậy $99\%$`,
            formula: String.raw`\begin{aligned}
1 - \alpha &= 0.99 \implies 1 - \frac{\alpha}{2} = 0.995 \implies z_{0.995} = 2.5758 \\
n &\ge \left(\frac{z_{0.995} \cdot s}{\varepsilon^*}\right)^2 = \left(\frac{2.5758 \times 8.1377}{3}\right)^2 = (6.9871)^2 \approx 48.8197 \\
&\implies n_{\min} = \lceil 48.8197 \rceil = 49 \\
n_{\text{extra}} &= n_{\min} - n_0 = 49 - 10 = 39
\end{aligned}`,
            condition: String.raw`Kết luận: Kỹ sư cần phải đo **thêm ít nhất $39$ gói tin nữa** (dù tra $z_{0.995} = 2.576$ hay $2.58$ thì $n \ge 48.83$ hoặc $48.98$ vẫn cho cùng kết quả $n_{\min} = 49 \implies$ đo thêm $39$ gói tin theo công thức HCMUS Trang 43; lưu ý nếu dùng biến thể bảo thủ thay bằng phân vị Student $t_{0.995}^{9} = 3.2498$ thì $n \ge 77.7165 \implies 78 - 10 = 68$ gói tin).`,
          },
        ],
        pitfalls: [
          String.raw`Quên cộng hệ số điều chỉnh $+2\ \text{ms}$ khiến tâm khoảng tin cậy bị lệch thành $202.0$ thay vì $204.0\ \text{ms}$!`,
          String.raw`Bấm nhầm độ lệch chuẩn tổng thể $\sigma_n = \sqrt{596/10} \approx 7.7201$ trên máy tính Casio thay vì độ lệch chuẩn mẫu hiệu chỉnh $s_{n-1} = \sqrt{596/9} \approx 8.1377$.`,
          String.raw`Kết luận $49$ gói tin mà quên trừ $10$ gói tin đã đo ở câu (b) khi đề hỏi cần đo **thêm** ít nhất bao nhiêu gói tin nữa.`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'Đề CK1 2025–2026 Ca 1 (4.1–4.2)',
      },
      {
        id: 'mth00044-2526c1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Kiểm định 1 mẫu & 2 mẫu độc lập (Welch t-test)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một công ty viễn thông muốn so sánh tốc độ tải xuống ($\text{Mbps}$) giữa hai loại modem: modem $X$ (thế hệ cũ) và modem $Y$ (thế hệ mới). Sau khi đo tốc độ tại nhiều hộ gia đình, thu được hai mẫu độc lập với các thông tin sau:
$$n_x = 20;\quad \bar{x} = 47.2;\quad s_x = 5.6;\qquad n_y = 25;\quad \bar{y} = 50.1;\quad s_y = 6.1$$
Biết rằng tốc độ tải xuống có phân phối chuẩn.
(a) Kiểm định ý kiến cho rằng trung bình tốc độ tải xuống của modem $Y$ cao hơn $50\ \text{Mbps}$ với mức ý nghĩa $3\%$.
(b) Kiểm định ý kiến cho rằng trung bình tốc độ tải xuống của modem $Y$ cao hơn của modem $X$ $5\ \text{Mbps}$ với mức ý nghĩa $4\%$. Giả sử phương sai hai tổng thể khác nhau.

*Cho biết công thức tính bậc tự do ($df$) trong trường hợp thống kê kiểm định có phân phối Student $t$ như sau:*
$$df = \frac{\left[\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}\right]^2}{\dfrac{(s_x^2/n_x)^2}{n_x - 1} + \dfrac{(s_y^2/n_y)^2}{n_y - 1}}.$$`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Đặt đúng giả thuyết một phía phải $H_0: \mu_Y \le 50$, $H_1: \mu_Y > 50$ và tính đúng thống kê kiểm định $t_0 \approx 0.0820$ với $df = 24$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Lập đúng miền bác bỏ $W_{0.03} = (t_{0.97}^{24}; +\infty)$ ($t_{0.97}^{24} \approx 1.9740$, bị chặn dưới bởi $t_{0.95}^{24} = 1.7109$), đối chiếu $t_0 \notin W_{0.03}$ và kết luận chưa đủ cơ sở bác bỏ $H_0$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đặt cặp giả thuyết cho $\mu_Y - \mu_X$ với $D_0 = 5$, tính đúng thống kê Welch $t_0 \approx -1.2012$ và bậc tự do $df \approx 42.1348 \implies \lfloor df \rfloor = 42$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Xác định miền bác bỏ ở mức $\alpha = 4\%$ ($t_{0.98}^{42} \approx 2.1195$, bị chặn dưới bởi $t_{0.975}^{40} = 2.0211$) và kết luận chưa đủ cơ sở bác bỏ $H_0$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Mẫu đơn của modem $Y$ có $n_y = 25 \le 30$, tổng thể chuẩn, chưa biết $\sigma_y^2 \implies$ dùng Student-$t$ một mẫu với $df = 25 - 1 = 24$. Ý kiến "cao hơn $50\ \text{Mbps}$" đặt vào đối thuyết $H_1: \mu_Y > 50$ (kiểm định 1 phía phải).`,
          String.raw`Chú ý mức ý nghĩa "lạ" $\alpha = 3\%$ ($1 - \alpha = 0.97$) không nằm trên cột tiêu chuẩn của Bảng Trang 91: ta dễ dàng kẹp $t_{0.95}^{24} = 1.7109 < t_{0.97}^{24} \approx 1.9740 < t_{0.975}^{24} = 2.0639$, mà $t_0 = 0.0820 \ll 1.7109$ nên kết luận chắc chắn tuyệt đối!`,
          String.raw`Câu (b): Hai mẫu độc lập, chưa biết phương sai và **phương sai khác nhau** $\implies$ áp dụng **Welch $t$-test** đúng theo công thức $df$ đề đã in sẵn. Phát biểu "modem $Y$ cao hơn modem $X$ $5\ \text{Mbps}$" tương ứng hiệu $\mu_Y - \mu_X = 5$ (hai phía $H_0: \mu_Y - \mu_X = 5$ vs. $H_1: \mu_Y - \mu_X \neq 5$, $D_0 = 5$). Lưu ý ngay cả khi hiểu theo hướng 1 phía phải ($H_1: \mu_Y - \mu_X > 5$) thì vì $t_0 = -1.2012 < 0$, ta vẫn không bác bỏ $H_0$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Kiểm định một mẫu cho modem $Y$ ($\alpha = 3\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_Y \le 50 \quad (\text{or } \mu_Y = 50) \qquad \text{vs.} \qquad H_1 : \mu_Y > 50 \\
t_0 &= \frac{\bar{y} - \mu_0}{s_y / \sqrt{n_y}} = \frac{50.1 - 50}{6.1 / \sqrt{25}} = \frac{0.1}{1.22} \approx 0.0820 \\
df &= n_y - 1 = 24, \qquad W_{0.03} = (t_{0.97}^{24};\; +\infty)
\end{aligned}`,
            condition: String.raw`Giá trị tới hạn chính xác $t_{0.97}^{24} \approx 1.9740$ (nếu dùng Bảng Trang 91 chỉ có cột $0.95$ và $0.975$, ta kẹp chặt $t_{0.95}^{24} = 1.7109 < t_{0.97}^{24} < t_{0.975}^{24} = 2.0639$; $p\text{-value} \approx 0.4677$). Vì $t_0 = 0.0820 < 1.7109 < t_{0.97}^{24}$, nên $t_0 \notin W_{0.03} \implies$ **Chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, chưa đủ bằng chứng kết luận tốc độ trung bình của modem $Y$ cao hơn $50\ \text{Mbps}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Tính thống kê Welch $t_0$ và bậc tự do $df$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_Y - \mu_X = 5 \qquad \text{vs.} \qquad H_1 : \mu_Y - \mu_X \neq 5 \\
\frac{s_x^2}{n_x} &= \frac{5.6^2}{20} = \frac{31.36}{20} = 1.5680, \qquad \frac{s_y^2}{n_y} = \frac{6.1^2}{25} = \frac{37.21}{25} = 1.4884 \\
t_0 &= \frac{(\bar{y} - \bar{x}) - 5}{\sqrt{\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}}} = \frac{(50.1 - 47.2) - 5}{\sqrt{1.5680 + 1.4884}} = \frac{-2.1}{\sqrt{3.0564}} = \frac{-2.1}{1.7483} \approx -1.2012 \\
df &= \frac{(1.5680 + 1.4884)^2}{\dfrac{1.5680^2}{19} + \dfrac{1.4884^2}{24}} = \frac{9.3416}{0.1294 + 0.0923} = \frac{9.3416}{0.2217} \approx 42.1348 \implies \lfloor df \rfloor = 42
\end{aligned}`,
          },
          {
            type: 'text',
            title: String.raw`3. Miền bác bỏ & Kết luận Câu (b) ($\alpha = 4\%$)`,
            content: String.raw`Với kiểm định hai phía ở mức ý nghĩa $\alpha = 0.04$ ($1 - \alpha/2 = 0.98$) và $df = 42$:
- Giá trị tới hạn chính xác là $t_{0.98}^{42} \approx 2.1195$ (trên Bảng Trang 91 không có cột $0.98$ và hàng $42$, ta đối chiếu hàng gần nhất $df = 40$: $t_{0.975}^{40} = 2.0211 < t_{0.98}^{42} < t_{0.99}^{40} = 2.4233$).
- Miền bác bỏ $W_{0.04} = \{t_0 : |t_0| > t_{0.98}^{42} \approx 2.1195\}$.
- Vì $|t_0| = 1.2012 < 2.0211 < 2.1195$ ($p\text{-value} \approx 0.2364 > 0.04$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $4\%$, chưa có bằng chứng thống kê bác bỏ ý kiến cho rằng tốc độ tải xuống trung bình của modem $Y$ cao hơn modem $X$ $5\ \text{Mbps}$.

*(Ghi chú mở rộng: Nếu diễn giải đề theo hướng kiểm định một phía phải $H_1: \mu_Y - \mu_X > 5$ thì $W_{0.04} = (t_{0.96}^{42}; +\infty)$ với $t_{0.96}^{42} \approx 1.7941$; vì $t_0 = -1.2012 < 0$, ta vẫn **không bác bỏ $H_0$** với $p\text{-value} \approx 0.8818$.)*`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $\alpha = 3\%$ hay $4\%$ không có trong cột Bảng Trang 91 rồi lúng túng bỏ câu: hãy sử dụng tính đơn điệu của phân vị Student để kẹp chặt giữa hai cột liền kề ($0.95 < 0.97 < 0.975$ và $0.975 < 0.98 < 0.99$).`,
          String.raw`Ở câu (b), quên trừ $D_0 = 5$ trên tử số $t_0$ (nhầm sang kiểm định $\mu_Y - \mu_X = 0$), hoặc dùng nhầm công thức Pooled $s_p^2$ dù đề ghi rõ **phương sai hai tổng thể khác nhau**.`,
          String.raw`Quên bình phương $(s_x^2/n_x)$ và $(s_y^2/n_y)$ ở mẫu số khi tính bậc tự do Welch $df$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề CK1 2025–2026 Ca 1 (4.1–4.2)',
      },
      {
        id: 'mth00044-2526c1-q4',
        number: 4,
        section: 'Câu 4 (3.0 điểm) — Hồi quy Tuyến tính & Tuyến tính hóa Hàm mũ',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Bảng bên dưới thể hiện trọng lượng chất hữu cơ (gọi là $Y$, đơn vị: $\text{kg}$) trong một túi thí nghiệm, thay đổi theo số tuần thí nghiệm (gọi là $X$).
(a) Một nhà nghiên cứu đã áp dụng mô hình hồi quy tuyến tính cho dữ liệu trên, tức là
$$Y = a_0 + a_1 X + \varepsilon.$$
Hãy ước lượng các hệ số $a_0$ và $a_1$ bằng phương pháp bình phương bé nhất. Cho nhận xét về mô hình.
(b) Với các ước lượng thu được ở câu (a), hãy ước tính $\widehat{Y}$ tại $X = 20$. Giá trị này có phù hợp với đặc tính của dữ liệu $Y$? Giải thích.
(c) Tính hệ số xác định $R^2$ của mô hình ở câu (a), suy ra hệ số tương quan mẫu và cho nhận xét về mối liên hệ tuyến tính giữa trọng lượng chất hữu cơ và số tuần thí nghiệm.
(d) Một nhà nghiên cứu khác đã đề xuất sử dụng mô hình phân rã hàm mũ $Y = b_0 b_1^X$ để ước tính trọng lượng chất hữu cơ theo thời gian (đơn vị: tuần). Sử dụng biến đổi $Z = \log(Y)$, hãy phát biểu mô hình hồi quy tuyến tính cho $Z$ dựa trên $X$.
(e) Sử dụng dữ liệu trong bảng, hãy xác định ước lượng cho các hệ số $b_0$ và $b_1$ theo mô hình tuyến tính được phát biểu ở câu (d). Cho nhận xét về mô hình này. Xác định $\widehat{Y}$ tại $X = 0$ (thời điểm bắt đầu) và $X = 20$ (thời điểm kết thúc).`,
        promptTable: {
          headers: ['$X$', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '11', '15', '20'],
          rows: [
            ['$Y$', '75.0', '60.9', '51.8', '45.2', '34.7', '34.6', '26.2', '20.4', '14.0', '12.3', '8.2', '3.1', '1.4'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $S_{xx} = 394$, $S_{yy} \approx 6421.6677$, $S_{xy} = -1415.3$, ước lượng $\hat{a}_1 \approx -3.5921$, $\hat{a}_0 \approx 54.9757$ ($\widehat{Y} = 54.9757 - 3.5921X$) và nhận xét`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính đúng $\widehat{Y}(20) \approx -16.8669\ \text{kg}$ và giải thích giá trị âm **không phù hợp** vì trọng lượng chất hữu cơ luôn dương ($Y > 0$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Tính đúng $R^2 \approx 0.7917$ ($79.17\%$), $r \approx -0.8898$ (đúng dấu âm!) và nhận xét mối liên hệ tuyến tính nghịch`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (d): Biến đổi đúng $Z = \ln(Y) = \ln(b_0) + X\ln(b_1) + \varepsilon' = c_0 + c_1 X + \varepsilon'$ với $c_0 = \ln(b_0),\; c_1 = \ln(b_1)$`,
            points: 0.5,
          },
          {
            id: 'r5',
            label: String.raw`Câu (e): Tính đúng $\hat{c}_1 \approx -0.2065$, $\hat{c}_0 \approx 4.3898$, suy ra $\hat{b}_0 \approx 80.6239$, $\hat{b}_1 \approx 0.8134$, $\widehat{Y}(0) \approx 80.6239\ \text{kg}$, $\widehat{Y}(20) \approx 1.2972\ \text{kg}$ và nhận xét mô hình hàm mũ khớp vượt trội ($R^2 \approx 0.9936$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a)–(c): Dùng chuẩn quy trình 4 tầng Hồi quy tuyến tính đơn ($n = 13$): tính $6$ tổng cơ bản $\to S_{xx}, S_{yy}, S_{xy} \to \hat{a}_1, \hat{a}_0 \to \widehat{Y}(20) \to R^2$ và $r = -\sqrt{R^2}$ (vì $\hat{a}_1 < 0$!).`,
          String.raw`Quan sát bảng dữ liệu thấy $Y$ giảm rất nhanh lúc đầu ($75 \to 60.9 \to 51.8$) rồi tiến dần về $0$ ($3.1 \to 1.4$) — đặc trưng điển hình của đường cong phân rã hàm mũ, nên đường thẳng OLS chắc chắn cắt xuống âm ở $X = 20$!`,
          String.raw`Câu (d)–(e): Lấy logarit hai vế của $Y = b_0 b_1^X$ (dùng logarit tự nhiên $\ln$ theo quy ước thống kê; lưu ý dùng $\log_{10}$ cũng cho **chính xác cùng giá trị** $\hat{b}_0, \hat{b}_1, \widehat{Y}$ nhờ tính bất biến thang đo của OLS!). Sau khi hồi quy tuyến tính $Z$ theo $X$, lấy lũy thừa ngược $\hat{b}_0 = e^{\hat{c}_0}, \hat{b}_1 = e^{\hat{c}_1}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Ước lượng OLS cho mô hình tuyến tính $Y = a_0 + a_1 X + \varepsilon$`,
            formula: String.raw`\begin{aligned}
n &= 13, \qquad \sum x_i = 91 \implies \bar{x} = 7, \qquad \sum y_i = 387.8 \implies \bar{y} \approx 29.8308 \\
\sum x_i^2 &= 1031, \qquad \sum y_i^2 = 17990.04, \qquad \sum x_i y_i = 1299.3 \\
S_{xx} &= 1031 - 13(7)^2 = 394 \\
S_{yy} &= 17990.04 - \frac{387.8^2}{13} \approx 6421.6677 \\
S_{xy} &= 1299.3 - \frac{91 \times 387.8}{13} = 1299.3 - 2714.6 = -1415.3 \\
\hat{a}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{-1415.3}{394} \approx -3.5921 \\
\hat{a}_0 &= \bar{y} - \hat{a}_1\bar{x} = 29.8308 - (-3.592132)(7) \approx 54.9757
\end{aligned}`,
            condition: String.raw`Phương trình hồi quy tuyến tính: $\widehat{Y} = 54.9757 - 3.5921X$. Nhận xét: hệ số góc $\hat{a}_1 = -3.5921 < 0$ cho thấy trung bình mỗi tuần trọng lượng chất hữu cơ giảm khoảng $3.5921\ \text{kg}$; tuy nhiên sai lệch tại đầu đoạn ($X=0$: thực tế $75.0$ vs. dự báo $54.98$) khá lớn do dữ liệu có độ cong phi tuyến rõ rệt.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) & (c) — Dự báo tại $X = 20$, $R^2$ và hệ số tương quan $r$`,
            formula: String.raw`\begin{aligned}
\widehat{Y}(20) &= 54.9757 - 3.592132 \times 20 \approx -16.8669\ \text{kg} \\
SSR &= \hat{a}_1 S_{xy} = (-3.592132)(-1415.3) \approx 5083.9444, \qquad SST = S_{yy} \approx 6421.6677 \\
R^2 &= \frac{SSR}{SST} = \frac{5083.9444}{6421.6677} \approx 0.7917 \quad (79.17\%) \\
r &= -\sqrt{R^2} = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}} \approx -0.8898
\end{aligned}`,
            condition: String.raw`**Câu (b)**: $\widehat{Y}(20) \approx -16.8669\ \text{kg} < 0$ là **không phù hợp** về mặt vật lý vì trọng lượng chất hữu cơ $Y$ không thể mang giá trị âm (thực tế $Y(20) = 1.4\ \text{kg}$), chứng tỏ mô hình tuyến tính thất bại ở vùng đuôi. **Câu (c)**: $R^2 \approx 79.17\%$ và $r \approx -0.8898$ phản ánh mối liên hệ tuyến tính nghịch khá mạnh, nhưng vẫn còn $20.83\%$ biến thiên chưa giải thích được do bản chất phân rã phi tuyến.`,
          },
          {
            type: 'text',
            title: String.raw`3. Câu (d) — Tuyến tính hóa mô hình hàm mũ bằng $Z = \log(Y)$`,
            content: String.raw`Lấy logarit tự nhiên $Z = \ln(Y)$ hai vế của mô hình phân rã hàm mũ $Y = b_0 b_1^X$ (với $b_0 > 0,\; b_1 > 0$):
$$Z = \ln(Y) = \ln(b_0) + X\ln(b_1) + \varepsilon' = c_0 + c_1 X + \varepsilon'$$
trong đó $c_0 = \ln(b_0)$ và $c_1 = \ln(b_1)$. Đây là một **mô hình hồi quy tuyến tính đơn** của biến đáp ứng $Z$ theo biến giải thích $X$; sau khi ước lượng được $\hat{c}_0, \hat{c}_1$ bằng bình phương bé nhất, ta khôi phục $\hat{b}_0 = e^{\hat{c}_0}$ và $\hat{b}_1 = e^{\hat{c}_1}$. *(Lưu ý: nếu chọn $\log_{10}(Y)$ thì $\hat{c}'_0 = \hat{c}_0 / \ln 10$, $\hat{c}'_1 = \hat{c}_1 / \ln 10$ và $\hat{b}_0 = 10^{\hat{c}'_0}$, $\hat{b}_1 = 10^{\hat{c}'_1}$ vẫn cho **chính xác cùng giá trị** $\hat{b}_0, \hat{b}_1$ và $\widehat{Y}$!)*`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (e) — Ước lượng $\hat{b}_0, \hat{b}_1$ và dự báo tại $X = 0,\; X = 20$`,
            formula: String.raw`\begin{aligned}
\sum z_i &= \sum \ln(y_i) \approx 38.2778 \implies \bar{z} \approx 2.9444 \\
\sum z_i^2 &\approx 129.6131, \qquad \sum x_i z_i \approx 186.5916 \\
S_{xz} &= 186.5916 - 13(7)(2.944443) \approx -81.3527, \qquad S_{zz} \approx 16.9064 \\
\hat{c}_1 &= \frac{S_{xz}}{S_{xx}} = \frac{-81.3527}{394} \approx -0.2065, \qquad \hat{c}_0 = \bar{z} - \hat{c}_1\bar{x} \approx 4.3898 \\
\hat{b}_0 &= e^{\hat{c}_0} = e^{4.389796} \approx 80.6239, \qquad \hat{b}_1 = e^{\hat{c}_1} = e^{-0.206479} \approx 0.8134 \\
\widehat{Y}(X) &= 80.6239 \times (0.8134)^X \\
\widehat{Y}(0) &= 80.6239 \times (0.813443)^0 = 80.6239\ \text{kg} \\
\widehat{Y}(20) &= 80.6239 \times (0.813443)^{20} \approx 1.2972\ \text{kg}
\end{aligned}`,
            condition: String.raw`Kiểm chứng độ khớp của mô hình tuyến tính hóa: $R^2_{XZ} = \frac{S_{xz}^2}{S_{xx}S_{zz}} \approx 0.9936$ ($99.36\%$, $r_{XZ} \approx -0.9968$). Nhận xét: mô hình phân rã hàm mũ **phù hợp vượt trội** so với mô hình tuyến tính — mỗi tuần trọng lượng chất hữu cơ trung bình còn lại $81.34\%$ (phân rã khoảng $18.66\%$/tuần), luôn đảm bảo $\widehat{Y} > 0$, và giá trị dự báo $\widehat{Y}(20) \approx 1.2972\ \text{kg}$ bám rất sát thực nghiệm $1.4\ \text{kg}$. (Nếu dùng $\log_{10}$: $\hat{c}'_0 \approx 1.9065$, $\hat{c}'_1 \approx -0.0897$, vẫn cho $10^{\hat{c}'_0} = 80.6239$ và $10^{\hat{c}'_1} = 0.8134$.)`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (c), bấm $r = +\sqrt{R^2} = +0.8898$ mà quên lấy **dấu âm** cùng dấu với hệ số góc $\hat{a}_1 = -3.5921 < 0$.`,
          String.raw`Ở câu (e), nhầm lẫn giữa $b_0, b_1$ với $c_0, c_1$ (quên lấy hàm mũ ngược $e^{\hat{c}_0}, e^{\hat{c}_1}$ hoặc $10^{\hat{c}'_0}, 10^{\hat{c}'_1}$!).`,
          String.raw`Lấy $\log_{10}(Y)$ khi hồi quy nhưng lại lấy $e^{\hat{c}'_0}$ thay vì $10^{\hat{c}'_0}$ khi khôi phục $b_0, b_1$ (lệch cơ số!).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề CK1 2025–2026 Ca 1 (4.1–4.2)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 — CK1 2025–2026 (Ca 2: 9g55, 20/01/2026, MTH00040, 90 phút)
  // Nguồn ảnh gốc: 5.1_Ca2_CK_XSTK_2025_2026.jpg + 5.2_Ca2_CK_XSTK_2025_2026.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2025-2026-ca2',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 1 (Ca 2) · 2025–2026 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Thi ngày 20/01/2026 (Ca 2: 9g55) · Mã HP in trên đề: MTH00040',
    yearLabel: 'Đề thi thật · CK1 2025–2026 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 1 năm học 2025–2026 (Ca 2: 9g55, ngày 20/01/2026)** — gồm **4 câu tự luận** ($2.0 + 3.0 + 2.0 + 3.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu. Đề gốc in mã HP ` + '`MTH00040`' + String.raw` (mã chung môn Xác suất – Thống kê HCMUS tương đương ` + '`MTH00044`' + String.raw`).`,
      String.raw`Các phép tính toán **làm tròn đến 4 chữ số thập phân**. Các bảng tra phân phối chuẩn tắc $\mathcal{N}(0, 1)$ và phân phối Student $t$ ở Phụ lục 1 và 2 (trang 3–4 của đề gốc; không kèm ảnh phụ lục nên đối chiếu theo Bảng tra HCMUS Trang 90–91).`,
      String.raw`**Lưu ý quan trọng về Câu 4 (số liệu gốc in trên ảnh đề thật):** ảnh ` + '`5.2_Ca2_CK_XSTK_2025_2026.jpg`' + String.raw` in nguyên văn $\sum_{j=1}^{15} x_j y_j = 7048.52$, tuy nhiên giá trị này vi phạm bất đẳng thức Cauchy–Schwarz ($|S_{xy}| > \sqrt{S_{xx} S_{yy}} \implies R^2 > 1$). Đề được giữ nguyên văn $100\%$ theo ảnh gốc và lời giải phân tích minh bạch cả kết quả theo số liệu in lẫn chứng minh lỗi đề gốc!`,
      String.raw`Ghi chú nguồn số hóa: ảnh gốc ` + '`5.1_Ca2_CK_XSTK_2025_2026.jpg`' + String.raw` & ` + '`5.2_Ca2_CK_XSTK_2025_2026.jpg`' + String.raw` (Mã lưu trữ phòng KT-ĐBCL: CK.2526-1 / MTH00040).`,
    ],
    questions: [
      {
        id: 'mth00044-2526c2-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Phân phối Chuẩn & Phân phối Nhị thức',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Giả sử trọng lượng của một loại trái cây khi thu hoạch là một biến ngẫu nhiên tuân theo phân phối chuẩn với trung bình là $150\ \text{g}$ và độ lệch chuẩn là $15\ \text{g}$. Những quả có trọng lượng dưới $115\ \text{g}$ sẽ không đủ tiêu chuẩn xuất khẩu.
(a) Hãy tính tỷ lệ trái cây không đủ tiêu chuẩn xuất khẩu.
(b) Chọn ngẫu nhiên $30$ quả để kiểm tra. Tính xác suất để có ít nhất một quả không đủ tiêu chuẩn xuất khẩu.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập đúng $X \sim \mathcal{N}(150;\; 15^2)$ và chuẩn hóa $z = \frac{115 - 150}{15} \approx -2.3333$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tra Bảng Trang 90 $\Phi(2.33) = 0.9901$ và tính đúng tỷ lệ không đạt chuẩn $p = 1 - 0.9901 = 0.0099$ ($0.99\%$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Gọi $Y \sim B(30;\; p)$ và áp dụng biến cố đối lập $P(Y \ge 1) = 1 - P(Y = 0) = 1 - (1 - p)^{30}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính chính xác $P(Y \ge 1) = 1 - (1 - 0.0099)^{30} \approx 0.2581$ (hoặc $0.2561$ nếu dùng $p$ chính xác $0.009815$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Gọi $X$ là trọng lượng trái cây ($X \sim \mathcal{N}(150;\; 15^2)$). Tỷ lệ không đạt chuẩn là xác suất $p = P(X < 115) = \Phi(-35/15)$.`,
          String.raw`Câu (b): Trong $30$ quả chọn độc lập, số quả không đạt chuẩn $Y \sim B(30;\; p)$. Gặp cụm từ **"ít nhất một"** ($Y \ge 1$), luôn dùng biến cố đối lập $1 - P(Y = 0) = 1 - (1 - p)^{30}$ để tính nhanh và chính xác!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tỷ lệ trái cây không đủ tiêu chuẩn xuất khẩu`,
            formula: String.raw`\begin{aligned}
X &\sim \mathcal{N}(\mu = 150;\; \sigma^2 = 15^2) \\
p = P(X < 115) &= \Phi\!\left(\frac{115 - 150}{15}\right) = \Phi\!\left(-\frac{7}{3}\right) = \Phi(-2.3333) \\
&\approx 1 - \Phi(2.33) = 1 - 0.9901 = 0.0099 \quad (0.99\%)
\end{aligned}`,
            condition: String.raw`Tra Bảng Trang 90 tại hàng $2.3$, cột $0.03$: $\Phi(2.33) = 0.9901$. (Giá trị chính xác không làm tròn $z$: $p = \Phi(-7/3) \approx 0.009815 \approx 0.0098$.)`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Xác suất có ít nhất một quả không đạt chuẩn trong $30$ quả`,
            formula: String.raw`\begin{aligned}
Y &\sim B(n = 30;\; p = 0.0099) \\
P(Y \ge 1) &= 1 - P(Y = 0) = 1 - C_{30}^{0}\,p^{0}(1 - p)^{30} \\
&= 1 - (1 - 0.0099)^{30} = 1 - (0.9901)^{30} \\
&\approx 1 - 0.741945 = 0.2581 \quad (25.81\%)
\end{aligned}`,
            condition: String.raw`Nếu sử dụng $p = 0.009815$ (chính xác chưa làm tròn bảng): $P(Y \ge 1) = 1 - (0.990185)^{30} \approx 0.2561$.`,
          },
        ],
        pitfalls: [
          String.raw`Dùng xấp xỉ chuẩn cho $Y \sim B(30;\; 0.0099)$ dù $np \approx 0.297 \ll 5$, gây sai số cực lớn; câu (b) phải tính trực tiếp bằng công thức Nhị thức đối lập.`,
          String.raw`Tính $P(Y = 1)$ thay vì $P(Y \ge 1) = 1 - P(Y = 0)$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề CK1 2025–2026 Ca 2 (5.1–5.2)',
      },
      {
        id: 'mth00044-2526c2-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Khoảng tin cậy & Kiểm định Trung bình 1–2 mẫu',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Tại một xưởng sản xuất linh kiện điện tử, hai máy M1 và M2 được sử dụng để tạo ra cùng một loại linh kiện. Người ta chọn ngẫu nhiên $22$ linh kiện từ kho, trong đó có $10$ linh kiện do máy M1 sản xuất và $12$ linh kiện do máy M2 sản xuất. Kết quả đo chiều dài (đơn vị $\text{cm}$) của các linh kiện từ máy M1 như sau:
$$19.5;\quad 20.1;\quad 20.4;\quad 19.8;\quad 20.2;\quad 19.7;\quad 20.0;\quad 20.3;\quad 19.9;\quad 20.1$$
Đối với máy M2, trung bình mẫu là $19.6\ \text{cm}$ và độ lệch chuẩn mẫu là $0.5\ \text{cm}$. Giả sử rằng kích thước chiều dài của các linh kiện do hai máy sản xuất đều phân phối chuẩn và có phương sai bằng nhau.
(a) Hãy tìm khoảng tin cậy $95\%$ cho chiều dài trung bình của các linh kiện do máy M1 sản xuất.
(b) Với mức ý nghĩa $1\%$, có thể kết luận rằng chiều dài trung bình của linh kiện từ máy M1 lớn hơn $19.8\ \text{cm}$ hay không?
(c) Với mức ý nghĩa $5\%$, có thể kết luận rằng chiều dài trung bình của linh kiện do hai máy sản xuất là khác nhau hay không?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính chính xác thống kê mẫu M1 từ $10$ giá trị thô: $\bar{x}_1 = 20.0\ \text{cm}$, $s_1^2 \approx 0.0778$, $s_1 \approx 0.2789\ \text{cm}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tra $t_{0.975}^{9} = 2.2622$, tính $\varepsilon \approx 0.1995$ và KTC $95\%$: $[19.8005;\; 20.1995]\ \text{cm}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đặt giả thuyết $H_0: \mu_1 \le 19.8$, $H_1: \mu_1 > 19.8$ và tính đúng $t_0 \approx 2.2678$ ($df = 9$)`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tra $t_{0.99}^{9} = 2.8214$, đối chiếu $t_0 \notin W_{0.01}$ và kết luận **chưa đủ cơ sở** bác bỏ $H_0$ ở mức $1\%$`,
            points: 0.5,
          },
          {
            id: 'r5',
            label: String.raw`Câu (c): Tính đúng phương sai gộp $s_p^2 = 0.1725$ ($s_p \approx 0.4153$), $df = 20$ và thống kê Pooled $t_0 \approx 2.2493$`,
            points: 0.5,
          },
          {
            id: 'r6',
            label: String.raw`Câu (c): Tra $t_{0.975}^{20} = 2.0860$, đối chiếu $|t_0| > 2.0860$ và kết luận bác bỏ $H_0$ (chiều dài trung bình hai máy **khác nhau** ở mức $5\%$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bước chuẩn bị: từ $10$ số liệu máy M1, tính $\bar{x}_1$ và độ lệch chuẩn mẫu hiệu chỉnh $s_1$ (chia $n_1 - 1 = 9$). Nhận thấy $\sum x_{1i} = 200.0 \implies \bar{x}_1 = 20.0$ rất đẹp!`,
          String.raw`Câu (a): $n_1 = 10 \le 30$, tổng thể chuẩn, chưa biết $\sigma_1^2 \implies$ KTC Student-$t$ với $df = 9$, cột $0.975$.`,
          String.raw`Câu (b): Kiểm định 1 phía phải ($H_1: \mu_1 > 19.8$) ở mức $\alpha = 1\% \implies$ tra cột $1 - \alpha = 0.99$ (hàng $df = 9$). Cảnh giác: tuy KTC $95\%$ ở câu (a) nằm ngay trên $19.8$, nhưng ở mức khắt khe $\alpha = 1\%$ kết luận hoàn toàn có thể đổi chiều!`,
          String.raw`Câu (c): Hai mẫu độc lập cỡ nhỏ ($n_1 = 10, n_2 = 12$), tổng thể chuẩn và đề cho rõ **phương sai bằng nhau** $\implies$ dùng **Pooled $t$-test** hai phía với $df = 10 + 12 - 2 = 20$, cột $0.975$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Thống kê mẫu của máy M1 ($n_1 = 10$)`,
            formula: String.raw`\begin{aligned}
\sum_{i=1}^{10} x_{1i} &= 19.5 + 20.1 + 20.4 + 19.8 + 20.2 + 19.7 + 20.0 + 20.3 + 19.9 + 20.1 = 200.0 \\
\bar{x}_1 &= \frac{200.0}{10} = 20.0\ \text{cm} \\
s_1^2 &= \frac{1}{9}\sum_{i=1}^{10}(x_{1i} - 20.0)^2 = \frac{0.25 + 0.01 + 0.16 + 0.04 + 0.04 + 0.09 + 0 + 0.09 + 0.01 + 0.01}{9} = \frac{0.70}{9} \approx 0.0778 \\
s_1 &= \sqrt{\frac{0.70}{9}} \approx 0.2789\ \text{cm}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) — Khoảng tin cậy $95\%$ cho chiều dài trung bình $\mu_1$`,
            formula: String.raw`\begin{aligned}
df &= n_1 - 1 = 9, \qquad t_{0.975}^{9} = 2.2622 \quad (\text{Table p. 91}) \\
\varepsilon &= t_{0.975}^{9} \cdot \frac{s_1}{\sqrt{n_1}} = 2.2622 \times \frac{0.278887}{\sqrt{10}} \approx 0.1995\ \text{cm} \\
\text{CI}_{95\%}(\mu_1) &= [20.0 - 0.1995;\; 20.0 + 0.1995] = [19.8005;\; 20.1995]\ \text{cm}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Kiểm định $\mu_1 > 19.8\ \text{cm}$ ở mức ý nghĩa $\alpha = 1\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 \le 19.8 \qquad \text{vs.} \qquad H_1 : \mu_1 > 19.8 \\
t_0 &= \frac{\bar{x}_1 - 19.8}{s_1 / \sqrt{n_1}} = \frac{20.0 - 19.8}{0.278887 / \sqrt{10}} = \frac{0.2}{0.088192} \approx 2.2678 \\
t_{1 - \alpha}^{n_1 - 1} &= t_{0.99}^{9} = 2.8214 \implies W_{0.01} = (2.8214;\; +\infty)
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 2.2678 < 2.8214$ ($t_0 \notin W_{0.01}$, $p\text{-value} \approx 0.0248 > 0.01$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, **chưa thể kết luận** chiều dài trung bình của linh kiện máy M1 lớn hơn $19.8\ \text{cm}$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (c) — So sánh hai trung bình máy M1 và M2 (Pooled $t$-test, $\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 = \mu_2 \qquad \text{vs.} \qquad H_1 : \mu_1 \neq \mu_2 \\
df &= n_1 + n_2 - 2 = 10 + 12 - 2 = 20 \\
s_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{9(0.70/9) + 11(0.5^2)}{20} = \frac{0.70 + 2.75}{20} = \frac{3.45}{20} = 0.1725 \\
s_p &= \sqrt{0.1725} \approx 0.4153 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2}{s_p \sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} = \frac{20.0 - 19.6}{0.415331 \sqrt{\dfrac{1}{10} + \dfrac{1}{12}}} = \frac{0.4}{0.177834} \approx 2.2493 \\
t_{1 - \alpha/2}^{20} &= t_{0.975}^{20} = 2.0860 \implies W_{0.05} = \{t_0 : |t_0| > 2.0860\}
\end{aligned}`,
            condition: String.raw`Vì $|t_0| \approx 2.2493 > 2.0860$ ($p\text{-value} \approx 0.0359 < 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, **có đủ cơ sở kết luận** chiều dài trung bình của linh kiện do hai máy sản xuất là khác nhau.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), nhìn KTC $95\%$ ở câu (a) là $[19.8005;\; 20.1995]$ nằm hoàn toàn trên $19.8$ rồi kết luận vội là $\mu_1 > 19.8$ ở mức $\alpha = 1\%$! KTC $95\%$ chỉ ứng với kiểm định một phía mức $2.5\%$, còn ở mức $1\%$ thì $t_0 = 2.2678 < 2.8214$ nên KHÔNG bác bỏ được $H_0$!`,
          String.raw`Ở câu (c), dùng nhầm $s_p^2 = 0.1725$ thay vì $s_p = \sqrt{0.1725} \approx 0.4153$ dưới mẫu số $t_0$, hoặc quên trừ $2$ khi tính $df = 20$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề CK1 2025–2026 Ca 2 (5.1–5.2)',
      },
      {
        id: 'mth00044-2526c2-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Khoảng tin cậy & Kiểm định So sánh 2 Tỷ lệ',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nhóm nghiên cứu tiến hành đánh giá hiệu quả của hai phương pháp đào tạo an ninh mạng trong việc giúp nhân viên phát hiện các email lừa đảo (phishing). Phương pháp A là đào tạo trực tuyến qua video, trong khi phương pháp B là đào tạo trực tiếp kết hợp mô phỏng thực tế.
Trong số $160$ nhân viên được đào tạo bằng phương pháp A, có $92$ người phát hiện đúng các email lừa đảo trong bài kiểm tra sau khóa học. Trong số $174$ nhân viên được đào tạo bằng phương pháp B, có $121$ người làm được điều đó.
(a) Tính khoảng tin cậy $95\%$ cho tỷ lệ nhân viên phát hiện đúng phishing sau khi được đào tạo bằng phương pháp A.
(b) Có ý kiến cho rằng phương pháp đào tạo kết hợp (phương pháp B) hiệu quả hơn phương pháp đào tạo qua video (phương pháp A). Với mức ý nghĩa $\alpha = 1\%$, hãy kiểm định xem có đủ bằng chứng thống kê để ủng hộ ý kiến này hay không.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng tỷ lệ mẫu $\hat{p}_A = \frac{92}{160} = 0.5750$ và sai số chuẩn $\sqrt{\hat{p}_A(1-\hat{p}_A)/160} \approx 0.0391$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Dùng $z_{0.975} = 1.96$, tính biên sai số $\varepsilon \approx 0.0766$ và KTC $95\%$: $[0.4984;\; 0.6516]$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đặt giả thuyết $H_0: p_B \le p_A$, $H_1: p_B > p_A$, tính $\hat{p}_B \approx 0.6954$, tỷ lệ gộp $\hat{p} = \frac{213}{334} \approx 0.6377$ và $z_0 \approx 2.2870$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Xác định $W_{0.01} = (z_{0.99}; +\infty) = (2.3263; +\infty)$, đối chiếu $z_0 \notin W_{0.01}$ ($p \approx 0.0111 > 0.01$) và kết luận **chưa đủ bằng chứng** ủng hộ ý kiến ở mức $1\%$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Bài toán khoảng tin cậy cho tỷ lệ $p_A$ với cỡ mẫu lớn ($n_A \hat{p}_A = 92 \ge 5,\; n_A(1-\hat{p}_A) = 68 \ge 5$), dùng $z_{0.975} = 1.96$.`,
          String.raw`Câu (b): So sánh hai tỷ lệ độc lập; phương pháp B "hiệu quả hơn" phương pháp A tương đương $p_B > p_A$ (một phía phải nếu đặt hiệu $p_B - p_A$, hoặc một phía trái nếu đặt $p_A - p_B < 0$). Nhớ dùng **tỷ lệ gộp** $\hat{p} = \frac{x_A + x_B}{n_A + n_B}$ trong mẫu số $z_0$ và tra phân vị một phía $z_{0.99} \approx 2.3263$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $95\%$ cho tỷ lệ $p_A$`,
            formula: String.raw`\begin{aligned}
\hat{p}_A &= \frac{92}{160} = 0.5750, \qquad z_{0.975} = 1.96 \\
\varepsilon &= z_{0.975}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}} = 1.96\sqrt{\frac{0.5750 \times 0.4250}{160}} = 1.96 \times 0.039081 \approx 0.0766 \\
\text{CI}_{95\%}(p_A) &= [0.5750 - 0.0766;\; 0.5750 + 0.0766] = [0.4984;\; 0.6516]
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định so sánh hai tỷ lệ ($p_B > p_A$, $\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_B \le p_A \quad (p_B - p_A = 0) \qquad \text{vs.} \qquad H_1 : p_B > p_A \quad (p_B - p_A > 0) \\
\hat{p}_A &= \frac{92}{160} = 0.5750, \qquad \hat{p}_B = \frac{121}{174} \approx 0.6954 \\
\hat{p} &= \frac{92 + 121}{160 + 174} = \frac{213}{334} \approx 0.6377 \\
z_0 &= \frac{\hat{p}_B - \hat{p}_A}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_A} + \dfrac{1}{n_B}\right)}} = \frac{0.695402 - 0.575000}{\sqrt{0.637725 \times 0.362275 \times \left(\dfrac{1}{160} + \dfrac{1}{174}\right)}} \\
&= \frac{0.120402}{0.052647} \approx 2.2870 \\
W_{0.01} &= \{z_0 : z_0 > z_{0.99} = 2.3263\} \qquad (\text{table: } 2.33)
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 2.2870 < 2.3263$ ($z_0 \notin W_{0.01}$; $p\text{-value} = 1 - \Phi(2.29) = 0.0110 > 0.01$, chính xác $0.0111$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $\alpha = 1\%$, **chưa đủ bằng chứng thống kê** để ủng hộ ý kiến phương pháp B hiệu quả hơn phương pháp A.`,
          },
        ],
        pitfalls: [
          String.raw`Giá trị $z_0 = 2.2870$ cực sát ngưỡng $z_{0.99} = 2.3263$: nếu dùng sai công thức mẫu số không gộp $\sqrt{\hat{p}_A(1-\hat{p}_A)/n_A + \hat{p}_B(1-\hat{p}_B)/n_B}$ sẽ ra $z_0 \approx 2.2974$ (vẫn không bác bỏ), hoặc nếu dùng nhầm ngưỡng $\alpha = 5\%$ ($1.645$) sẽ đảo ngược hoàn toàn kết luận!`,
          String.raw`Tính sai tỷ lệ gộp bằng trung bình cộng $(\hat{p}_A + \hat{p}_B)/2 = 0.6352$ thay vì $\frac{x_A + x_B}{n_A + n_B} = 0.6377$ vì $n_A = 160 \neq n_B = 174$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề CK1 2025–2026 Ca 2 (5.1–5.2)',
      },
      {
        id: 'mth00044-2526c2-q4',
        number: 4,
        section: 'Câu 4 (3.0 điểm) — Hồi quy Tuyến tính Đơn từ Tổng thống kê',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nghiên cứu về mối liên hệ giữa tỷ lệ thất nghiệp ($X$ – đơn vị: $\%$) và chỉ số tiêu dùng bình quân ($Y$ – đơn vị: điểm), khảo sát tại $15$ quốc gia đang phát triển, thu được dữ liệu sau:
$$\sum_{j=1}^{15} x_j = 112.6; \qquad \sum_{j=1}^{15} x_j^2 = 893.84; \qquad \sum_{j=1}^{15} x_j y_j = 7048.52;$$
$$\sum_{j=1}^{15} y_j = 1314.9; \qquad \sum_{j=1}^{15} y_j^2 = 117580.63;$$
(a) Hãy tìm phương trình đường thẳng hồi quy tuyến tính theo phương pháp bình phương nhỏ nhất. Cho nhận xét về mô hình.
(b) Nếu một quốc gia có tỷ lệ thất nghiệp là $x_0 = 6.5\%$, hãy dự đoán chỉ số tiêu dùng bình quân của quốc gia đó dựa vào mô hình tìm được ở câu (a).
(c) Tính hệ số xác định $R^2$, suy ra hệ số tương quan mẫu và nhận xét về mối liên hệ tuyến tính giữa tỷ lệ thất nghiệp và chỉ số tiêu dùng bình quân.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng các đại lượng $\bar{x} \approx 7.5067$, $\bar{y} = 87.66$, $S_{xx} \approx 48.5893$, $S_{yy} = 2316.4960$, $S_{xy} = -2821.9960$ theo số liệu đề in`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Áp dụng đúng công thức bình phương nhỏ nhất ra $\hat{\beta}_1 \approx -58.0785$, $\hat{\beta}_0 \approx 523.6360$ ($\hat{y} = 523.6360 - 58.0785x$) và nêu nhận xét`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thế đúng $x_0 = 6.5$ vào mô hình câu (a) ra $\hat{y}(6.5) \approx 146.1257$ điểm`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Viết đúng công thức $R^2 = \frac{S_{xy}^2}{S_{xx}S_{yy}}$ và $r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$, chỉ ra $R^2 \approx 70.7523 > 1$ là **vô lý toán học (lỗi in đề gốc vi phạm Cauchy–Schwarz)**`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Đề cho sẵn trọn bộ $6$ đại lượng thống kê ($n = 15$ và $5$ tổng), ta áp dụng trực tiếp bộ công thức Hồi quy Trang 46: tính $S_{xx}, S_{yy}, S_{xy} \to \hat{\beta}_1, \hat{\beta}_0 \to \hat{y}(6.5) \to R^2, r$.`,
          String.raw`**Chốt kiểm tra vàng Cauchy–Schwarz**: sau khi tính $S_{xx}, S_{yy}, S_{xy}$, LUÔN kiểm tra ngay $|S_{xy}| \le \sqrt{S_{xx} S_{yy}}$ (tương đương $0 \le R^2 \le 1$ và $|r| \le 1$)!`,
          String.raw`Ở đề thi thật này, $\sqrt{S_{xx}S_{yy}} \approx 335.4952$ trong khi $|S_{xy}| = 2821.9960 \gg 335.4952$, chứng tỏ số liệu $\sum x_j y_j = 7048.52$ in trên tờ đề gốc bị **lỗi gõ đề**! Khi gặp tình huống này trong phòng thi, cần trình bày đầy đủ công thức, tính trung thực theo số liệu đề cho và ghi rõ nhận xét phát hiện vô lý $R^2 > 1$ (không tự ý sửa đề khi chưa có thông báo đính chính của hội đồng thi).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) & (b) — Tính $S_{xx}, S_{yy}, S_{xy}$, hệ số hồi quy và dự báo (theo số liệu in trên đề)`,
            formula: String.raw`\begin{aligned}
n &= 15, \qquad \bar{x} = \frac{112.6}{15} \approx 7.5067, \qquad \bar{y} = \frac{1314.9}{15} = 87.6600 \\
S_{xx} &= 893.84 - \frac{112.6^2}{15} = 893.84 - 845.2507 = 48.5893 \\
S_{yy} &= 117580.63 - \frac{1314.9^2}{15} = 117580.63 - 115264.1340 = 2316.4960 \\
S_{xy} &= 7048.52 - \frac{112.6 \times 1314.9}{15} = 7048.52 - 9870.5160 = -2821.9960 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{-2821.9960}{48.589333} \approx -58.0785 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 87.66 - (-58.078508)(7.506667) \approx 523.6360 \\
\hat{y}(6.5) &= 523.6360 - 58.078508 \times 6.5 \approx 146.1257
\end{aligned}`,
            condition: String.raw`Phương trình tính thuần đại số từ số liệu đề in: $\hat{y} = 523.6360 - 58.0785x$ (hệ số góc âm cực lớn khiến khi $x > 9.02\%$ chỉ số tiêu dùng bị âm — dấu hiệu bất thường rõ rệt của bộ tổng đã cho).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (c) — Kiểm tra $R^2$, $r$ và phát hiện lỗi số liệu gốc`,
            formula: String.raw`\begin{aligned}
\sqrt{S_{xx} S_{yy}} &= \sqrt{48.589333 \times 2316.4960} = \sqrt{112556.9961} \approx 335.4952 \\
R^2 &= \frac{S_{xy}^2}{S_{xx} S_{yy}} = \frac{(-2821.9960)^2}{112556.9961} \approx 70.7523 > 1 \quad (\text{impossible!}) \\
r &= \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{-2821.9960}{335.4952} \approx -8.4114 \notin [-1;\; 1]
\end{aligned}`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Chứng minh lỗi in số liệu gốc trên tờ đề thi thật (Bất đẳng thức Cauchy–Schwarz)',
            content: String.raw`Với mọi tập $15$ cặp số thực $(x_j, y_j)$ thỏa mãn $S_{xx} = 48.5893$ và $S_{yy} = 2316.4960$, theo **bất đẳng thức Cauchy–Schwarz** bắt buộc phải có:
$$|S_{xy}| \le \sqrt{S_{xx} S_{yy}} \approx 335.4952 \iff \sum_{j=1}^{15} x_j y_j \in [9870.516 - 335.495;\; 9870.516 + 335.495] = [9535.02;\; 10206.01]$$
Giá trị $\sum_{j=1}^{15} x_j y_j = 7048.52$ in trên ảnh gốc ` + '`5.2_Ca2_CK_XSTK_2025_2026.jpg`' + String.raw` nằm rất xa miền hợp lệ này (khả năng cao lỗi gõ nhầm hai chữ số đầu của tổng tích chéo khi biên soạn đề), dẫn đến $R^2 \approx 70.7523 > 1$ và $SSE = SST - SSR < 0$. Không tồn tại bộ dữ liệu thực nào đồng thời thỏa mãn $5$ tổng đã cho; do đó không thể kết luận một cách hợp lệ về mối liên hệ tuyến tính nếu chưa có số liệu $\sum x_j y_j$ đã đính chính.`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $R^2 \approx 70.75 > 1$ rồi nghịch đảo thành $1/70.75 \approx 0.0141$ để cố ép kết quả vào $[0; 1]$ — đây là sai lầm nghiêm trọng (không được bóp méo công thức $R^2 = SSR/SST$!).`,
          String.raw`Không kiểm tra điều kiện $0 \le R^2 \le 1$ và $|r| \le 1$, dẫn đến chép vô thức $r = -8.4114$ mà không phát hiện bất thường.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề CK1 2025–2026 Ca 2 (5.1–5.2)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 — CK2 2025–2026 (25CKH, 05/05/2026, MTH00040, 90 phút)
  // Nguồn ảnh gốc: 25CKH_1_CK2_XSTK_2025_2026.jpg + 25CKH_2_CK2_XSTK_2025_2026.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2025-2026-25ckh',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 2 (Khóa 25CKH) · 2025–2026 — Xác suất thống kê',
    subtitle: '3 bài tự luận thật · Thi ngày 05/05/2026 · Mã HP in trên đề: MTH00040',
    yearLabel: 'Đề thi thật · CK2 2025–2026 (25CKH)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ 2 năm học 2025–2026 (Khóa 25CKH, ngày 05/05/2026)** — gồm **3 câu tự luận lớn** ($4.0 + 3.0 + 3.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu. Đề gốc in mã HP ` + '`MTH00040`' + String.raw` (mã chung Xác suất thống kê HCMUS, cùng chuẩn chương trình với ` + '`MTH00044`' + String.raw`).`,
      String.raw`Đề gốc gồm 4 trang (Trang 1–2 là đề thi, Trang 3–4 là phụ lục bảng tra không kèm trong ảnh; lời giải sử dụng Bảng tra chuẩn tắc $\Phi(z)$ & Student $t$ HCMUS Trang 90–91 và đối chiếu giá trị chính xác đến $4$ chữ số thập phân).`,
      String.raw`Chú ý độ tin cậy **$98\%$** xuất hiện xuyên suốt Câu 1 và Câu 2 ($1 - \alpha/2 = 0.99 \implies z_{0.99} \approx 2.3263$ hoặc $2.33$; $t_{0.99}^{15} = 2.6025$) và phân biệt rõ yêu cầu **"ít nhất bao nhiêu lần"** (Câu 1b) với **"kiểm tra thêm ít nhất bao nhiêu bao nữa"** (Câu 2b).`,
      String.raw`Ghi chú nguồn số hóa: ảnh gốc ` + '`25CKH_1_CK2_XSTK_2025_2026.jpg`' + String.raw` & ` + '`25CKH_2_CK2_XSTK_2025_2026.jpg`' + String.raw` (Mã lưu trữ phòng KT-ĐBCL: CK2526-2 / MTH00040).`,
    ],
    questions: [
      {
        id: 'mth00044-25ckh-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — KTC, Chọn cỡ mẫu & Kiểm định Trung bình 1–2 mẫu',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Một kỹ sư hóa học đang so sánh hiệu suất chiết tách Anthocyanin từ bã quả nho bằng hai dung môi khác nhau: dung môi A (Methanol $80\%$) và dung môi B (Ethanol $80\%$). Kết quả đo hàm lượng Anthocyanin (đơn vị: $\text{mg/100g}$) từ $16$ mẫu thử nghiệm cho mỗi loại dung môi được ghi nhận trong bảng bên dưới.
Giả sử hàm lượng Anthocyanin chiết được ở cả hai phương pháp đều có phân phối chuẩn.
(a) Dựa trên dữ liệu của dung môi A, hãy tìm khoảng tin cậy $98\%$ cho hàm lượng Anthocyanin trung bình thu được khi sử dụng dung môi này.
(b) Nếu muốn sai số ước lượng của khoảng tin cậy $98\%$ cho hàm lượng Anthocyanin trung bình ở dung môi A không vượt quá $0.15\ \text{mg/100g}$, thì cần thực hiện ít nhất bao nhiêu lần thí nghiệm? Giả sử độ lệch chuẩn tổng thể là $\sigma = 0.5\ \text{mg/100g}$.
(c) Có ý kiến cho rằng hàm lượng Anthocyanin trung bình khi chiết bằng dung môi A thấp hơn $19.6\ \text{mg/100g}$. Hãy kiểm định ý kiến này với mức ý nghĩa $1\%$.
(d) Giả sử phương sai của hai tổng thể bằng nhau. Với mức ý nghĩa $1\%$, hãy kiểm định xem liệu dung môi A có cho hiệu suất chiết tách trung bình cao hơn dung môi B hay không?`,
        promptTable: {
          headers: ['Dung môi', 'Dữ liệu hàm lượng Anthocyanin thu được (mg/100g) — $n = 16$ mẫu mỗi loại'],
          rows: [
            ['A', '18.2; 18.9; 19.7; 19.8; 19.5; 20.0; 19.0; 19.4; 19.7; 20.0; 19.5; 19.7; 19.2; 19.8; 18.8; 20.1'],
            ['B', '17.5; 18.2; 18.8; 19.0; 18.7; 19.2; 18.3; 18.6; 18.9; 19.1; 18.6; 18.9; 18.4; 18.8; 18.1; 19.3'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính chính xác thống kê hai mẫu ($n_A = n_B = 16$): $\bar{x}_A \approx 19.4563$, $s_A \approx 0.5176$; $\bar{x}_B = 18.6500$, $s_B \approx 0.4648$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Xác định $df = 15$, tra đúng $t_{0.99}^{15} = 2.6025$, tính $\varepsilon \approx 0.3368$ và KTC $98\%$: $[19.1195;\; 19.7930]\ \text{mg/100g}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Dùng $z_{0.99} \approx 2.3263$ (hoặc $2.33$) với $\sigma = 0.5,\; \varepsilon^* = 0.15$ tính $n \ge 60.1297$ và làm tròn lên $n_{\min} = 61$ lần thí nghiệm`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Đặt $H_0: \mu_A \ge 19.6$, $H_1: \mu_A < 19.6$, tính $t_0 \approx -1.1108$, đối chiếu $W_{0.01} = (-\infty;\; -2.6025)$ và kết luận chưa bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r5',
            label: String.raw`Câu (d): Đặt $H_0: \mu_A \le \mu_B$, $H_1: \mu_A > \mu_B$, tính $s_p^2 \approx 0.2420$, $t_0 \approx 4.6358$, so sánh $t_{0.99}^{30} = 2.4573$ và kết luận bác bỏ $H_0$ (dung môi A cao hơn B ở mức $1\%$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Nhập cẩn thận $16$ số liệu dung môi A và $16$ số liệu dung môi B (nên kiểm tra lại $n = 16$ và tổng $\sum x_A = 311.3$, $\sum x_B = 298.4$ trên máy tính Casio ở chế độ 1-Var Stats để lấy đúng $s_{n-1}$).`,
          String.raw`Câu (a): Độ tin cậy $98\% \implies \alpha = 0.02 \implies 1 - \alpha/2 = 0.99$. Vì $n_A = 16 \le 30$, chưa biết $\sigma_A^2$, mẫu chuẩn $\implies$ tra $t_{0.99}^{15} = 2.6025$.`,
          String.raw`Câu (b): Đã cho biết $\sigma = 0.5 \implies$ dùng phân vị chuẩn $z_{0.99} \approx 2.3263$. Đọc kỹ đề hỏi **"cần thực hiện ít nhất bao nhiêu lần thí nghiệm?"** (tổng số lần $n_{\min} = 61$, KHÔNG trừ $16$!).`,
          String.raw`Câu (c): Kiểm định một phía trái ($H_1: \mu_A < 19.6$) với $\alpha = 1\% \implies$ miền bác bỏ $(-\infty;\; -t_{0.99}^{15}) = (-\infty;\; -2.6025)$ (trùng giá trị tới hạn $2.6025$ nhưng mang dấu âm!).`,
          String.raw`Câu (d): Hai mẫu độc lập $n_A = n_B = 16$, phương sai bằng nhau $\implies$ Pooled $t$-test một phía phải với $df = 16 + 16 - 2 = 30$; vì $n_A = n_B$ nên $s_p^2$ đơn giản là trung bình cộng $(s_A^2 + s_B^2)/2$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Thống kê mẫu từ dữ liệu thô ($n_A = n_B = 16$)`,
            formula: String.raw`\begin{aligned}
\sum x_{Ai} &= 311.3 \implies \bar{x}_A = \frac{311.3}{16} = 19.45625 \approx 19.4563 \\
s_A^2 &= \frac{1}{15}\sum_{i=1}^{16}(x_{Ai} - \bar{x}_A)^2 \approx 0.267958 \implies s_A \approx 0.5176\ \text{mg/100g} \\
\sum x_{Bi} &= 298.4 \implies \bar{x}_B = \frac{298.4}{16} = 18.6500 \\
s_B^2 &= \frac{1}{15}\sum_{i=1}^{16}(x_{Bi} - \bar{x}_B)^2 = 0.216000 \implies s_B \approx 0.4648\ \text{mg/100g}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) & (b) — Khoảng tin cậy $98\%$ cho $\mu_A$ & Cỡ mẫu tối thiểu`,
            formula: String.raw`\begin{aligned}
\text{(a)}\quad df &= 15, \qquad t_{0.99}^{15} = 2.6025 \quad (\text{Table p. 91}) \\
\varepsilon &= t_{0.99}^{15} \cdot \frac{s_A}{\sqrt{16}} = 2.6025 \times \frac{0.517647}{4} \approx 0.3368 \\
\text{CI}_{98\%}(\mu_A) &= [19.45625 - 0.3368;\; 19.45625 + 0.3368] = [19.1195;\; 19.7930]\ \text{mg/100g} \\
\text{(b)}\quad z_{0.99} &\approx 2.3263, \qquad n \ge \left(\frac{z_{0.99}\cdot \sigma}{\varepsilon^*}\right)^2 \approx \left(\frac{2.3263 \times 0.5}{0.15}\right)^2 \approx 60.1297 \\
&\implies n_{\min} = \lceil 60.1297 \rceil = 61
\end{aligned}`,
            condition: String.raw`Ở câu (b), dù tra bảng làm tròn $z_{0.99} = 2.33$ thì $n \ge (2.33 \times 0.5 / 0.15)^2 = 60.3211$ vẫn cho cùng kết quả $n_{\min} = 61$ lần thí nghiệm.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định $\mu_A < 19.6$ ở mức ý nghĩa $\alpha = 1\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \ge 19.6 \qquad \text{vs.} \qquad H_1 : \mu_A < 19.6 \\
t_0 &= \frac{\bar{x}_A - 19.6}{s_A / \sqrt{16}} = \frac{19.45625 - 19.6}{0.517647 / 4} = \frac{-0.14375}{0.129412} \approx -1.1108 \\
W_{0.01} &= (-\infty;\; -t_{0.99}^{15}) = (-\infty;\; -2.6025)
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx -1.1108 > -2.6025$ ($t_0 \notin W_{0.01}$, $p\text{-value} \approx 0.1421 > 0.01$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, chưa đủ bằng chứng kết luận hàm lượng Anthocyanin trung bình khi chiết bằng dung môi A thấp hơn $19.6\ \text{mg/100g}$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (d) — So sánh hiệu suất dung môi A và B (Pooled $t$-test, $\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \le \mu_B \qquad \text{vs.} \qquad H_1 : \mu_A > \mu_B \\
df &= n_A + n_B - 2 = 16 + 16 - 2 = 30 \\
s_p^2 &= \frac{15 s_A^2 + 15 s_B^2}{30} = \frac{0.267958 + 0.216000}{2} \approx 0.2420 \implies s_p \approx 0.4919 \\
t_0 &= \frac{\bar{x}_A - \bar{x}_B}{s_p \sqrt{\dfrac{1}{16} + \dfrac{1}{16}}} = \frac{19.45625 - 18.6500}{0.491914 \times \sqrt{0.125}} = \frac{0.80625}{0.173918} \approx 4.6358 \\
t_{1 - \alpha}^{30} &= t_{0.99}^{30} = 2.4573 \implies W_{0.01} = (2.4573;\; +\infty)
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx 4.6358 > 2.4573$ ($p\text{-value} \approx 0.000033 \ll 0.01$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, có đủ bằng chứng khẳng định **dung môi A cho hiệu suất chiết tách trung bình cao hơn dung môi B**.`,
          },
        ],
        pitfalls: [
          String.raw`Tra nhầm cột $0.98$ thay vì $1 - \alpha/2 = 0.99$ cho KTC $98\%$ ở câu (a) và câu (b).`,
          String.raw`Ở câu (b), dùng nhầm độ lệch chuẩn mẫu $s_A = 0.5176$ thay vì độ lệch chuẩn tổng thể $\sigma = 0.5$ mà đề đã giả sử rõ.`,
          String.raw`Ở câu (d), tra nhầm cột hai phía $t_{0.995}^{30} = 2.7500$ thay vì cột một phía $t_{0.99}^{30} = 2.4573$ (dù bài này $t_0 = 4.6358$ vẫn bác bỏ $H_0$, nhưng vẫn bị trừ điểm tra bảng).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề CK2 2025–2026 25CKH (25CKH_1–2)',
      },
      {
        id: 'mth00044-25ckh-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — KTC, Chọn cỡ mẫu & Kiểm định 2 Tỷ lệ',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một chiến dịch kiểm tra chất lượng định kỳ tại kho nguyên liệu của công ty hóa chất X, các kỹ sư tiến hành lấy mẫu kiểm tra nồng độ tạp chất. Nếu nồng độ tạp chất vượt quá ngưỡng $0.05\%$, lô hàng đó bị coi là “không đạt độ tinh khiết chuẩn”.
Tại kho của nhà cung cấp A, nhóm kỹ sư kiểm tra ngẫu nhiên $200$ bao phụ gia và phát hiện có $20$ bao không đạt độ tinh khiết chuẩn.
(a) Tìm khoảng tin cậy $98\%$ cho tỷ lệ bao phụ gia không đạt độ tinh khiết chuẩn của nhà cung cấp A.
(b) Dựa trên tỷ lệ thu được từ câu (a), nếu bộ phận thu mua muốn sai số ước lượng của tỷ lệ này không vượt quá $0.03$, họ cần yêu cầu kiểm tra thêm ít nhất bao nhiêu bao phụ gia nữa?
Tại kho của nhà cung cấp B, các kỹ sư tiến hành lấy mẫu kiểm tra độc lập trên $150$ bao phụ gia cùng loại và thấy có $10$ bao không đạt độ tinh khiết chuẩn.
(c) Với mức ý nghĩa $1\%$, hãy kết luận xem có đủ bằng chứng để khẳng định tỷ lệ bao không đạt chuẩn của nhà cung cấp A cao hơn so với nhà cung cấp B hay không?`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính $\hat{p}_A = \frac{20}{200} = 0.10$, tra $z_{0.99} \approx 2.3263$ (hoặc $2.33$), tính $\varepsilon \approx 0.0493$ và KTC $98\%$: $[0.0507;\; 0.1493]$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Tính tổng cỡ mẫu $n \ge (2.3263/0.03)^2(0.10)(0.90) \approx 541.1672 \implies n_{\min} = 542$, trừ $200$ bao ban đầu ra cần kiểm tra **thêm** ít nhất $342$ bao (hoặc $343$ nếu dùng $z = 2.33$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (c): Đặt giả thuyết $H_0: p_A \le p_B$, $H_1: p_A > p_B$, tính $\hat{p}_B \approx 0.0667$, tỷ lệ gộp $\hat{p} = \frac{30}{350} \approx 0.0857$ và thống kê $z_0 \approx 1.1024$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Xác định $W_{0.01} = (2.3263;\; +\infty)$, đối chiếu $z_0 \notin W_{0.01}$ ($p \approx 0.1351 > 0.01$) và kết luận **chưa đủ bằng chứng** khẳng định $p_A > p_B$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Con số $0.05\%$ trong câu mở đầu chỉ là ngưỡng định nghĩa tiêu chuẩn kỹ thuật (thông tin bối cảnh), KHÔNG dùng vào công thức xác suất! Dữ liệu thống kê thực sự là $n_A = 200, x_A = 20$ và $n_B = 150, x_B = 10$.`,
          String.raw`Câu (a): KTC $98\%$ cho tỷ lệ $p_A$ dùng $1 - \alpha/2 = 0.99 \implies z_{0.99} \approx 2.3263$ (hoặc $2.33$ khi tra bảng 2 chữ số thập phân).`,
          String.raw`Câu (b): Đề ghi rõ **"dựa trên tỷ lệ thu được từ câu (a)"** $\implies$ thay $\hat{p}_A = 0.10$ vào công thức $n \ge (z_{0.99}/\varepsilon^*)^2 \hat{p}_A(1-\hat{p}_A)$ (không dùng $0.25$!), giữ nguyên độ tin cậy $98\%$, làm tròn lên và **trừ đi $200$** vì hỏi **"kiểm tra thêm"**!`,
          String.raw`Câu (c): Kiểm định một phía phải so sánh hai tỷ lệ độc lập ($H_1: p_A > p_B$) ở mức $\alpha = 1\%$, dùng tỷ lệ gộp $\hat{p} = \frac{20+10}{200+150} = \frac{3}{35}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $98\%$ cho tỷ lệ $p_A$`,
            formula: String.raw`\begin{aligned}
\hat{p}_A &= \frac{20}{200} = 0.1000, \qquad 1 - \frac{\alpha}{2} = 0.99 \implies z_{0.99} \approx 2.3263 \\
\varepsilon &= z_{0.99}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}} = 2.3263\sqrt{\frac{0.10 \times 0.90}{200}} = 2.3263 \times 0.021213 \approx 0.0493 \\
\text{CI}_{98\%}(p_A) &= [0.1000 - 0.0493;\; 0.1000 + 0.0493] = [0.0507;\; 0.1493]
\end{aligned}`,
            condition: String.raw`Nếu lấy $z_{0.99} = 2.33$ theo Bảng Trang 90 ($\Phi(2.33) = 0.9901$): $\varepsilon = 0.0494 \implies \text{CI}_{98\%}(p_A) = [0.0506;\; 0.1494]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Số bao phụ gia cần kiểm tra thêm ($\varepsilon^* = 0.03$, độ tin cậy $98\%$)`,
            formula: String.raw`\begin{aligned}
n &\ge \left(\frac{z_{0.99}}{\varepsilon^*}\right)^2 \hat{p}_A(1 - \hat{p}_A) \approx \left(\frac{2.3263}{0.03}\right)^2 \times 0.10 \times 0.90 \approx 541.1672 \\
&\implies n_{\min} = \lceil 541.1672 \rceil = 542 \\
n_{\text{extra}} &= n_{\min} - n_A = 542 - 200 = 342
\end{aligned}`,
            condition: String.raw`Kết luận: Bộ phận thu mua cần kiểm tra **thêm ít nhất $342$ bao phụ gia nữa**. *(Lưu ý: nếu dùng $z_{0.99} = 2.33$ theo bảng làm tròn 2 chữ số, $n \ge 542.89 \implies n_{\min} = 543 \implies$ kiểm tra thêm $343$ bao.)*`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định so sánh hai tỷ lệ ($p_A > p_B$, $\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_A \le p_B \qquad \text{vs.} \qquad H_1 : p_A > p_B \\
\hat{p}_A &= \frac{20}{200} = 0.1000, \qquad \hat{p}_B = \frac{10}{150} \approx 0.0667 \\
\hat{p} &= \frac{20 + 10}{200 + 150} = \frac{30}{350} \approx 0.0857 \\
z_0 &= \frac{\hat{p}_A - \hat{p}_B}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{200} + \dfrac{1}{150}\right)}} = \frac{0.100000 - 0.066667}{\sqrt{0.085714 \times 0.914286 \times \dfrac{7}{600}}} = \frac{0.033333}{0.030237} \approx 1.1024 \\
W_{0.01} &= \{z_0 : z_0 > z_{0.99} = 2.3263\}
\end{aligned}`,
            condition: String.raw`Vì $z_0 \approx 1.1024 < 2.3263$ ($p\text{-value} = 1 - \Phi(1.10) = 0.1357 > 0.01$, chính xác $0.1351$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, **chưa đủ bằng chứng** để khẳng định tỷ lệ bao không đạt chuẩn của nhà cung cấp A cao hơn nhà cung cấp B.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm con số $0.05\%$ (ngưỡng tạp chất của đề) thành mức ý nghĩa $\alpha = 5\%$!`,
          String.raw`Ở câu (b), dùng công thức chưa biết $\hat{p}$ (nhân $0.25$) thay vì dùng $\hat{p}_A(1-\hat{p}_A) = 0.09$ như đề đã chỉ dẫn rõ "Dựa trên tỷ lệ thu được từ câu (a)", hoặc quên trừ $200$ bao đã kiểm tra.`,
        ],
        relatedTopicId: 'MTH00044-c5-t4',
        sourceTag: 'Đề CK2 2025–2026 25CKH (25CKH_1–2)',
      },
      {
        id: 'mth00044-25ckh-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Hồi quy Tuyến tính Đơn & Đánh giá Độ tin cậy',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một thí nghiệm xác định hàm lượng Kali Permanganat ($\mathrm{KMnO}_4$) trong nước, kỹ sư tiến hành đo độ hấp thụ quang học ($y$, đơn vị: $\text{Abs}$) của dung dịch ở các nồng độ khác nhau ($x$, đơn vị: $\text{mg/L}$) tại bước sóng $525\ \text{nm}$. Dữ liệu thu được như bảng bên dưới.
(a) Thiết lập phương trình đường thẳng hồi quy tuyến tính biểu diễn mối quan hệ giữa độ hấp thụ ($y$) theo nồng độ ($x$) dưới dạng: $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.
(b) Giải thích ý nghĩa hóa học của hệ số góc $\hat{\beta}_1$ trong thực nghiệm này. Dựa vào mô hình vừa thiết lập, hãy dự đoán độ hấp thụ quang học khi nồng độ dung dịch là $15\ \text{mg/L}$.
(c) Hãy tính hệ số tương quan ($r$) và hệ số xác định ($R^2$). Mô hình hồi quy trên có đáng tin cậy để sử dụng trong phân tích định lượng hay không? Tại sao?`,
        promptTable: {
          headers: ['Nồng độ ($x$)', '2', '4', '6', '8', '10', '12', '14', '16', '18', '20'],
          rows: [
            ['Độ hấp thụ ($y$)', '0.23', '0.32', '0.37', '0.63', '0.64', '0.93', '1.18', '1.21', '1.28', '1.35'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính chính xác $6$ tổng cơ bản ($n = 10$, $\sum x = 110$, $\sum y = 8.14$, $\sum x^2 = 1540$, $\sum y^2 = 8.281$, $\sum xy = 112.48$) và $S_{xx} = 330$, $S_{yy} = 1.65504$, $S_{xy} = 22.94$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.0695$, $\hat{\beta}_0 \approx 0.0493$ và viết phương trình hồi quy $\hat{y} = 0.0493 + 0.0695x$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải thích đúng ý nghĩa hóa học của $\hat{\beta}_1$ (độ tăng hấp thụ trên mỗi $1\ \text{mg/L}$ theo định luật Beer–Lambert) và dự đoán đúng $\hat{y}(15) \approx 1.0921\ \text{Abs}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (c): Tính đúng $r \approx 0.9816$, $R^2 \approx 0.9635$ ($96.35\%$) và đánh giá thuyết phục độ tin cậy của mô hình tuyến tính`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Tính cẩn thận $6$ tổng cơ bản của $10$ cặp dữ liệu ($x$ cách đều $2, 4, \dots, 20$ nên $\bar{x} = 11$ và $S_{xx} = 330$ là số nguyên đẹp!).`,
          String.raw`Câu (b): Trong phân tích quang phổ UV-Vis (định luật Beer–Lambert $A = \varepsilon l C$), hệ số góc $\hat{\beta}_1$ chính là độ nhạy quang học (hệ số hấp thụ nhân chiều dài cuvet), cho biết khi nồng độ $\mathrm{KMnO}_4$ tăng $1\ \text{mg/L}$ thì độ hấp thụ tăng trung bình $\hat{\beta}_1\ \text{Abs}$. Nồng độ $x = 15\ \text{mg/L}$ nằm trong khoảng khảo sát $[2;\; 20]$ nên phép dự đoán là nội suy hợp lệ.`,
          String.raw`Câu (c): Kiểm tra chéo $R^2 = r^2$ và $r > 0$ cùng dấu $\hat{\beta}_1 > 0$; nhận xét mức độ tin cậy dựa trên $R^2 = 96.35\%$ rất cao (đồng thời có thể lưu ý yêu cầu khắt khe $R^2 \ge 0.99$ trong chuẩn định lượng hóa phân tích thực tế).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $S_{xx}, S_{yy}, S_{xy}$ và đường thẳng hồi quy tuyến tính`,
            formula: String.raw`\begin{aligned}
n &= 10, \qquad \sum x_i = 110 \implies \bar{x} = 11, \qquad \sum y_i = 8.14 \implies \bar{y} = 0.814 \\
\sum x_i^2 &= 1540, \qquad \sum y_i^2 = 8.281, \qquad \sum x_i y_i = 112.48 \\
S_{xx} &= 1540 - 10(11)^2 = 330 \\
S_{yy} &= 8.281 - 10(0.814)^2 = 8.281 - 6.62596 = 1.65504 \\
S_{xy} &= 112.48 - 10(11)(0.814) = 112.48 - 89.54 = 22.94 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{22.94}{330} \approx 0.0695 \quad (\text{exact: } 0.069515) \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 0.814 - 0.069515 \times 11 \approx 0.0493
\end{aligned}`,
            condition: String.raw`Phương trình đường thẳng hồi quy tuyến tính: $\hat{y} = 0.0493 + 0.0695x$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Ý nghĩa hóa học của $\hat{\beta}_1$ và dự đoán tại $x = 15\ \text{mg/L}$`,
            formula: String.raw`\hat{y}(15) = 0.049333 + 0.069515 \times 15 \approx 1.0921\ \text{Abs}`,
            condition: String.raw`**Ý nghĩa hóa học của $\hat{\beta}_1 \approx 0.0695\ \text{Abs}\cdot\text{L/mg}$**: tại bước sóng $525\ \text{nm}$, khi nồng độ dung dịch $\mathrm{KMnO}_4$ tăng thêm $1\ \text{mg/L}$ thì độ hấp thụ quang học tăng trung bình khoảng $0.0695\ \text{Abs}$ (tương ứng tích hệ số hấp thụ và chiều dày lớp dung dịch $\varepsilon l$ trong định luật Beer–Lambert, biểu thị độ nhạy của đường chuẩn đo quang). *(Ghi chú: nếu thay trực tiếp hai hệ số đã làm tròn $4$ chữ số thì $\hat{y}(15) = 0.0493 + 0.0695 \times 15 = 1.0918\ \text{Abs}$.)*`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Hệ số tương quan $r$, Hệ số xác định $R^2$ và Đánh giá độ tin cậy`,
            formula: String.raw`\begin{aligned}
r &= \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{22.94}{\sqrt{330 \times 1.65504}} = \frac{22.94}{\sqrt{546.1632}} = \frac{22.94}{23.3701} \approx 0.9816 \\
R^2 &= r^2 = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}} = \frac{1.594678}{1.65504} \approx 0.9635 \quad (96.35\%)
\end{aligned}`,
            condition: String.raw`**Nhận xét độ tin cậy**: $r \approx 0.9816$ rất gần $+1$ và $R^2 \approx 96.35\%$ cho thấy nồng độ $\mathrm{KMnO}_4$ và độ hấp thụ quang học có mối tương quan tuyến tính thuận **rất chặt**, mô hình giải thích tới $96.35\%$ biến thiên của độ hấp thụ $\implies$ mô hình **đáng tin cậy** để xây dựng đường chuẩn dự đoán trong miền nồng độ khảo sát $[2;\; 20]\ \text{mg/L}$ (lưu ý thực nghiệm: trong phân tích định lượng độ chính xác cao thường ưu tiên $R^2 \ge 0.99$ và hệ số chặn gần $0$, nên có thể kiểm tra lại sai số đo tại các điểm nhảy ở $x = 8, 10, 14\ \text{mg/L}$).`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm lẫn thứ tự hệ số chặn $\hat{\beta}_0 = 0.0493$ và hệ số góc $\hat{\beta}_1 = 0.0695$ khi viết phương trình $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.`,
          String.raw`Giải thích $\hat{\beta}_1$ chung chung mà không gắn đơn vị thực nghiệm ($\text{Abs}$ trên mỗi $1\ \text{mg/L}$ nồng độ $\mathrm{KMnO}_4$).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề CK2 2025–2026 25CKH (25CKH_1–2)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 — CK1 2024–2025 (Ca 1, 17/02/2025, MTH00040, 90 phút)
  // Nguồn ảnh gốc: 3_Ca1_CK_XSTK_2024_2025.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2024-2025-ca1',
    subjectCode: 'MTH00044',
    title: 'Đề thi Cuối kỳ 1 (Ca 1) · 2024–2025 — Xác suất thống kê',
    subtitle: '4 bài tự luận thật · Thi ngày 17/02/2025 (Ca 1) · Mã HP in trên đề: MTH00040',
    yearLabel: 'Đề thi thật · CK1 2024–2025 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi thật Học kỳ I năm học 2024–2025 (Ca 1, ngày 17/02/2025)** — gồm **4 câu tự luận** ($2.0 + 2.0 + 4.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu. Đề gốc in mã HP ` + '`MTH00040`' + String.raw` (cùng chương trình Xác suất thống kê ` + '`MTH00044`' + String.raw` HCMUS).`,
      String.raw`Đề gốc gồm 3 trang: Trang 1 chứa toàn bộ $4$ câu thi (kết thúc bằng chữ HẾT.), Trang 2–3 là phụ lục bảng tra Chuẩn tắc và Student $t$ không kèm trong ảnh; lời giải sử dụng Bảng tra HCMUS Trang 90–91 và đối chiếu kết quả chính xác đến $4$ chữ số thập phân.`,
      String.raw`Chú ý các dạng đặc sắc của đề: tìm cỡ mẫu $n$ từ xác suất trung bình mẫu $\overline{X}_n$ (Câu 1a), đổi độ tin cậy KTC tỷ lệ $95\% \to 99\%$ không cần biết trước $n$ (Câu 2a), và kẹp bậc tự do $df = 38$ trên Bảng Student Trang 91 (Câu 3b).`,
      String.raw`Ghi chú nguồn số hóa: ảnh gốc ` + '`3_Ca1_CK_XSTK_2024_2025.jpg`' + String.raw` (Mã lưu trữ phòng KT-ĐBCL: CK 2425-1 / MTH00040).`,
    ],
    questions: [
      {
        id: 'mth00044-2425c1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Phân phối Trung bình mẫu & Xấp xỉ Chuẩn có hiệu chỉnh',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Thời gian xử lý của một thuật toán trên một máy tính cụ thể có phân phối chuẩn với trung bình là $250\ \text{ms}$ và độ lệch chuẩn là $15\ \text{ms}$. Gọi $\overline{X}_n$ là trung bình thời gian xử lý của thuật toán trong một mẫu ngẫu nhiên gồm $n$ lần chạy.
(a) Tìm $n$ sao cho $\mathbb{P}(248 < \overline{X}_n < 252) = 0.95$.
(b) Chạy thuật toán $300$ lần. Sử dụng xấp xỉ chuẩn có hiệu chỉnh để tìm xác suất có ít nhất $70$ lần trong số đó có thời gian xử lý dài hơn $260\ \text{ms}$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định đúng phân phối $\overline{X}_n \sim \mathcal{N}(250;\; 15^2/n)$ và biến đổi về $\Phi\!\left(\frac{2\sqrt{n}}{15}\right) = 0.975$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tra $z_{0.975} = 1.96$, giải ra $n = 216.09$ và chọn số nguyên $n = 217$ (ghi rõ nếu làm tròn gần nhất là $216$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính đúng $p = P(X > 260) = 1 - \Phi(0.67) = 0.2514$, lập $Y \sim B(300;\; 0.2514)$ với $\mu_Y = 75.42$, $\sigma_Y \approx 7.5139$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Áp dụng hiệu chỉnh liên tục $P(Y \ge 70) \approx 1 - \Phi\!\left(\frac{69.5 - 75.42}{7.5139}\right) \approx \Phi(0.79) = 0.7852$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Vì $X \sim \mathcal{N}(250;\; 15^2)$, trung bình mẫu $\overline{X}_n$ tuân theo phân phối chuẩn chính xác $\mathcal{N}(250;\; 15^2/n)$ với mọi $n \ge 1$. Khoảng $(248;\; 252)$ đối xứng quanh $\mu = 250$ với bán kính $2$, nên $\mathbb{P}(|Z| < \frac{2\sqrt{n}}{15}) = 0.95 \iff \frac{2\sqrt{n}}{15} = z_{0.975} = 1.96$.`,
          String.raw`Câu (b): Bước 1 tính xác suất một lần chạy vượt quá $260\ \text{ms}$: $p = P(X > 260) = 1 - \Phi(10/15)$. Bước 2 đặt $Y \sim B(300;\; p)$ là số lần chạy vượt $260\ \text{ms}$; do $np > 75 \ge 5$ và $n(1-p) > 224 \ge 5$, áp dụng xấp xỉ chuẩn **có hiệu chỉnh liên tục**: $Y \ge 70 \to Y_c \ge 69.5$ (trừ $0.5$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm cỡ mẫu $n$ để $\mathbb{P}(248 < \overline{X}_n < 252) = 0.95$`,
            formula: String.raw`\begin{aligned}
\overline{X}_n &\sim \mathcal{N}\!\left(250;\; \frac{15^2}{n}\right) \\
\mathbb{P}(248 < \overline{X}_n < 252) &= \mathbb{P}\!\left(\frac{248 - 250}{15/\sqrt{n}} < Z < \frac{252 - 250}{15/\sqrt{n}}\right) = \mathbb{P}\!\left(-\frac{2\sqrt{n}}{15} < Z < \frac{2\sqrt{n}}{15}\right) \\
&= 2\Phi\!\left(\frac{2\sqrt{n}}{15}\right) - 1 = 0.95 \iff \Phi\!\left(\frac{2\sqrt{n}}{15}\right) = 0.975 \\
&\iff \frac{2\sqrt{n}}{15} = z_{0.975} = 1.96 \iff \sqrt{n} = \frac{1.96 \times 15}{2} = 14.7 \\
&\implies n = (14.7)^2 = 216.09 \implies n = 217
\end{aligned}`,
            condition: String.raw`Vì $n \in \mathbb{N}^*$, chọn $n = 217$ để xác suất đạt tối thiểu $0.95$ ($\mathbb{P} \approx 0.9505$; nếu làm tròn đến số nguyên gần nhất $n = 216$ thì $\mathbb{P} \approx 0.9499$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Xấp xỉ Chuẩn có hiệu chỉnh cho $P(Y \ge 70)$`,
            formula: String.raw`\begin{aligned}
p = P(X > 260) &= 1 - \Phi\!\left(\frac{260 - 250}{15}\right) = 1 - \Phi(0.6667) \approx 1 - \Phi(0.67) = 1 - 0.7486 = 0.2514 \\
Y &\sim B(300;\; 0.2514) \\
\mu_Y &= np = 300 \times 0.2514 = 75.42, \qquad \sigma_Y = \sqrt{np(1 - p)} = \sqrt{75.42 \times 0.7486} \approx 7.5139 \\
P(Y \ge 70) &\approx P(Y_c \ge 69.5) = 1 - \Phi\!\left(\frac{69.5 - 75.42}{7.5139}\right) = 1 - \Phi(-0.7879) \\
&= \Phi(0.7879) \approx \Phi(0.79) = 0.7852
\end{aligned}`,
            condition: String.raw`Tra Bảng Trang 90: $\Phi(0.67) = 0.7486$ và $\Phi(0.79) = 0.7852$. *(Ghi chú: nếu giữ $p$ chính xác chưa làm tròn bảng $p = 1 - \Phi(2/3) \approx 0.2525$, thì $\mu_Y = 75.7478$, $\sigma_Y = 7.5248$, $z = -0.8303 \implies P(Y \ge 70) \approx \Phi(0.83) = 0.7967$.)*`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), tra nhầm $z_{0.95} = 1.645$ thay vì $z_{0.975} = 1.96$ do quên chia đôi $1 - 0.95 = 0.05$ cho hai đuôi của khoảng đối xứng $(248; 252)$.`,
          String.raw`Ở câu (b), hiệu chỉnh liên tục sai chiều thành $70.5$ thay vì $69.5$ cho biến cố $Y \ge 70$, hoặc quên đổi $1 - \Phi(-0.79) = \Phi(0.79)$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề CK1 2024–2025 Ca 1 (3_Ca1)',
      },
      {
        id: 'mth00044-2425c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Khoảng tin cậy Tỷ lệ & Cỡ mẫu tối thiểu',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một công ty phát triển phần mềm muốn ước lượng tỷ lệ lỗi $p$ (bugs) trong các module phần mềm của một dự án lớn. Dựa trên một mẫu kiểm thử lớn, tỷ lệ mẫu $\hat{p}$ là $0.25$ và dung sai (sai số) của khoảng tin cậy $95\%$ cho $p$ là $0.06$.
(a) Tìm khoảng tin cậy $99\%$ cho $p$.
(b) Tìm cỡ mẫu tối thiểu để dung sai của khoảng tin cậy trong câu (a) không quá $0.06$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Từ $\varepsilon_{95\%} = 1.96\sqrt{\frac{\hat{p}(1-\hat{p})}{n}} = 0.06$, rút ra sai số chuẩn $\mathrm{SE} = \frac{0.06}{1.96} \approx 0.0306$ (tương ứng $n \approx 200$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng dung sai $99\%$: $\varepsilon_{99\%} = 2.5758 \times \frac{0.06}{1.96} \approx 0.0789$ và KTC $99\%$: $[0.1711;\; 0.3289]$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập đúng công thức cỡ mẫu cho KTC $99\%$ với $\hat{p} = 0.25$ và $\varepsilon^* = 0.06$: $n \ge \left(\frac{z_{0.995}}{0.06}\right)^2 \hat{p}(1-\hat{p})$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính chính xác $n \ge 345.5597$ và làm tròn lên $n_{\min} = 346$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a) là dạng rất hay gặp ở HCMUS: đề KHÔNG cho trực tiếp cỡ mẫu $n$, mà cho sẵn dung sai ở độ tin cậy $95\%$ là $\varepsilon_{95\%} = z_{0.975}\cdot \mathrm{SE} = 0.06$. Vì $\mathrm{SE} = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$ không đổi trên cùng một mẫu, ta lập thẳng tỉ số $\varepsilon_{99\%} = \frac{z_{0.995}}{z_{0.975}}\cdot \varepsilon_{95\%}$ (không cần làm tròn trung gian $n$!).`,
          String.raw`Câu (b): Giữ độ tin cậy $99\%$ của câu (a) ($z_{0.995} \approx 2.5758$, hoặc $2.576$) và tỷ lệ mẫu $\hat{p} = 0.25$, giải bất đẳng thức $\varepsilon_{99\%} \le 0.06$ rồi làm tròn lên số nguyên $n_{\min}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm khoảng tin cậy $99\%$ cho tỷ lệ lỗi $p$`,
            formula: String.raw`\begin{aligned}
\varepsilon_{95\%} &= z_{0.975}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = 0.06 \implies \mathrm{SE} = \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = \frac{0.06}{1.96} \approx 0.030612 \\
\varepsilon_{99\%} &= z_{0.995} \cdot \mathrm{SE} = 2.5758 \times \frac{0.06}{1.96} \approx 0.0789 \\
\text{CI}_{99\%}(p) &= [\hat{p} - \varepsilon_{99\%};\; \hat{p} + \varepsilon_{99\%}] = [0.25 - 0.0789;\; 0.25 + 0.0789] = [0.1711;\; 0.3289]
\end{aligned}`,
            condition: String.raw`Dùng $z_{0.975} = 1.96$ và $z_{0.995} = 2.5758$ (hoặc $2.576$ đều cho $\varepsilon_{99\%} = 0.0789$ và KTC $[0.1711;\; 0.3289]$). Ghi chú: cỡ mẫu hàm ẩn của mẫu kiểm thử là $n = (1.96/0.06)^2(0.25)(0.75) \approx 200.08 \approx 200$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu để dung sai KTC $99\%$ không quá $0.06$`,
            formula: String.raw`\begin{aligned}
z_{0.995}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} \le 0.06 &\iff n \ge \left(\frac{z_{0.995}}{0.06}\right)^2 \hat{p}(1 - \hat{p}) \\
&\approx \left(\frac{2.5758}{0.06}\right)^2 \times 0.25 \times 0.75 \approx 345.5597 \\
&\implies n_{\min} = \lceil 345.5597 \rceil = 346
\end{aligned}`,
            condition: String.raw`Kết luận: Cần cỡ mẫu tối thiểu $n_{\min} = 346$ module (dùng $z_{0.995} = 2.576$ cho $345.6133 \implies$ vẫn là $346$; nếu làm tròn thô $z = 2.58$ sẽ cho $346.6875 \implies 347$).`,
          },
        ],
        pitfalls: [
          String.raw`Thấy thiếu $n$ ở câu (a) rồi bối rối không làm được: thực chất $\mathrm{SE} = \varepsilon_{95\%}/1.96$ tính trực tiếp được ngay mà không cần biết $n$ trước!`,
          String.raw`Ở câu (b), dùng nhầm $z_{0.975} = 1.96$ thay vì $z_{0.995} = 2.5758$ của KTC $99\%$ trong câu (a), hoặc làm tròn xuống $345$ thay vì làm tròn lên $346$.`,
        ],
        relatedTopicId: 'MTH00044-c5-t4',
        sourceTag: 'Đề CK1 2024–2025 Ca 1 (3_Ca1)',
      },
      {
        id: 'mth00044-2425c1-q3',
        number: 3,
        section: 'Câu 3 (4.0 điểm) — Kiểm định Giả thuyết 1 mẫu & 2 mẫu độc lập',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Mục tiêu của một nghiên cứu là so sánh hiệu suất của hai hệ thống lưu trữ dữ liệu trong môi trường đám mây, phục vụ cho các ứng dụng quản lý cơ sở dữ liệu. Hệ thống A và hệ thống B đều được triển khai để lưu trữ và truy xuất dữ liệu từ các ứng dụng quản lý cơ sở dữ liệu. Việc so sánh hiệu suất của hai hệ thống này là rất quan trọng để lựa chọn hệ thống tối ưu cho doanh nghiệp, đảm bảo tốc độ truy xuất và độ bền vững của dữ liệu. Dữ liệu thu thập được từ hai hệ thống như sau:
- Hệ thống A: số thử nghiệm $m = 20$, trung bình thời gian truy xuất dữ liệu $\bar{x} = 150\ \text{ms}$, độ lệch chuẩn $s_1 = 12\ \text{ms}$.
- Hệ thống B: số thử nghiệm $n = 20$, trung bình thời gian truy xuất dữ liệu $\bar{y} = 160\ \text{ms}$, độ lệch chuẩn $s_2 = 14\ \text{ms}$.

Biết rằng thời gian truy xuất dữ liệu ở hai hệ thống có phân phối chuẩn.
(a) Có giả thuyết cho rằng trung bình thời gian truy xuất dữ liệu của hệ thống A ít hơn $155\ \text{ms}$. Hãy kiểm định giả thuyết này với mức ý nghĩa $5\%$.
(b) Liệu trung bình thời gian truy xuất của hệ thống B có dài hơn hệ thống A không? Giả sử phương sai của hai hệ thống là bằng nhau, và sử dụng mức ý nghĩa $5\%$.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Đặt đúng giả thuyết một phía trái $H_0: \mu_A \ge 155$, $H_1: \mu_A < 155$ và tính đúng $t_0 \approx -1.8634$ với $df = 19$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tra đúng $t_{0.95}^{19} = 1.7291$, lập $W_{0.05} = (-\infty;\; -1.7291)$, so sánh $t_0 \in W_{0.05}$ và kết luận bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Đặt giả thuyết $H_0: \mu_B \le \mu_A$, $H_1: \mu_B > \mu_A$, tính đúng $s_p^2 = 170$ ($s_p \approx 13.0384$), $df = 38$ và thống kê Pooled $t_0 \approx 2.4254$`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Xác định ngưỡng $t_{0.95}^{38} \approx 1.6860$ (kẹp bởi $t_{0.95}^{40} = 1.6839 < t_{0.95}^{38} < t_{0.95}^{30} = 1.6973$), đối chiếu $t_0 > 1.6973$ và kết luận bác bỏ $H_0$ (hệ thống B dài hơn A ở mức $5\%$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Một mẫu nhỏ $m = 20 \le 30$, tổng thể chuẩn, chưa biết $\sigma_A^2 \implies$ Student-$t$ với $df = m - 1 = 19$. "Ít hơn $155\ \text{ms}$" đặt vào đối thuyết $H_1: \mu_A < 155$ (kiểm định 1 phía trái, miền bác bỏ có dấu trừ!).`,
          String.raw`Câu (b): Hai mẫu độc lập $m = n = 20$, tổng thể chuẩn và **phương sai bằng nhau** $\implies$ Pooled $t$-test với $df = m + n - 2 = 38$. Vì $m = n$ nên $s_p^2 = (12^2 + 14^2)/2 = 170$ tính nhẩm được ngay!`,
          String.raw`Chú ý tra bảng cho $df = 38$: trên Bảng Student Trang 91 chỉ in hàng $30$ và $40$ (không có hàng $38$). Dùng tính giảm đơn điệu theo $df$: $t_{0.95}^{40} = 1.6839 < t_{0.95}^{38} \approx 1.6860 < t_{0.95}^{30} = 1.6973$, nên thấy ngay $t_0 = 2.4254 > 1.6973 > t_{0.95}^{38}$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Kiểm định một phía trái cho hệ thống A ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A \ge 155 \qquad \text{vs.} \qquad H_1 : \mu_A < 155 \\
t_0 &= \frac{\bar{x} - 155}{s_1 / \sqrt{m}} = \frac{150 - 155}{12 / \sqrt{20}} = \frac{-5}{2.683282} \approx -1.8634 \\
df &= m - 1 = 19, \qquad t_{0.95}^{19} = 1.7291 \quad (\text{Table p. 91}) \\
W_{0.05} &= (-\infty;\; -1.7291)
\end{aligned}`,
            condition: String.raw`Vì $t_0 \approx -1.8634 < -1.7291$ ($t_0 \in W_{0.05}$, $p\text{-value} \approx 0.0390 < 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ bằng chứng kết luận thời gian truy xuất dữ liệu trung bình của hệ thống A ít hơn $155\ \text{ms}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định so sánh hai hệ thống B và A (Pooled $t$-test, $\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_B \le \mu_A \quad (\mu_B - \mu_A = 0) \qquad \text{vs.} \qquad H_1 : \mu_B > \mu_A \quad (\mu_B - \mu_A > 0) \\
df &= m + n - 2 = 20 + 20 - 2 = 38 \\
s_p^2 &= \frac{(m - 1)s_1^2 + (n - 1)s_2^2}{m + n - 2} = \frac{19(12^2) + 19(14^2)}{38} = \frac{144 + 196}{2} = 170 \\
s_p &= \sqrt{170} \approx 13.0384 \\
t_0 &= \frac{\bar{y} - \bar{x}}{s_p \sqrt{\dfrac{1}{m} + \dfrac{1}{n}}} = \frac{160 - 150}{13.038405 \sqrt{\dfrac{1}{20} + \dfrac{1}{20}}} = \frac{10}{4.123106} \approx 2.4254 \\
W_{0.05} &= (t_{0.95}^{38};\; +\infty) \qquad (t_{0.95}^{38} \approx 1.6860)
\end{aligned}`,
            condition: String.raw`Trên Bảng Trang 91: $t_{0.95}^{40} = 1.6839 < t_{0.95}^{38} \approx 1.6860 < t_{0.95}^{30} = 1.6973$. Vì $t_0 \approx 2.4254 > 1.6973 > t_{0.95}^{38}$ ($p\text{-value} \approx 0.0101 < 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ bằng chứng kết luận **thời gian truy xuất trung bình của hệ thống B dài hơn hệ thống A**. *(Lưu ý: nếu đặt ngược hiệu $\mu_A - \mu_B < 0$ thì $t_0 = -2.4254 < -1.6860$, vẫn cho cùng kết luận.)*`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), quên dấu âm ở miền bác bỏ bên trái ($W_{0.05} = (-\infty;\; -1.7291)$) hoặc tra nhầm cột hai phía $t_{0.975}^{19} = 2.0930$ sẽ đảo ngược hoàn toàn kết luận vì $|-1.8634| < 2.0930$!`,
          String.raw`Ở câu (b), thấy $df = 38$ không in trực tiếp trên Bảng Trang 91 rồi dùng sai $df = 20$; chỉ cần kẹp giữa hàng $30$ và $40$ là chứng minh chặt chẽ $t_0 > t_{0.95}^{30} > t_{0.95}^{38}$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề CK1 2024–2025 Ca 1 (3_Ca1)',
      },
      {
        id: 'mth00044-2425c1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Hồi quy Tuyến tính Đơn & Dự báo',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Bảng bên dưới trình bày thời gian phản hồi trung bình ($y$, đv: $\text{s}$) của một hệ thống máy chủ đối với các kích thước cơ sở dữ liệu khác nhau ($x$, đv: $\text{GB}$).
(a) Tìm phương trình hồi quy tuyến tính đơn $y$ theo $x$. Giải thích ý nghĩa của $\hat{\beta}_1$ nhận được.
(b) Hãy dự đoán thời gian phản hồi của hệ thống khi kích thước cơ sở dữ liệu là $1.55\ \text{GB}$.`,
        promptTable: {
          headers: ['$x$ (GB)', '0.25', '0.75', '1.25', '1.75', '2.25', '2.75', '3.25', '3.75', '4.00', '4.30', '4.55'],
          rows: [
            ['$y$ (s)', '1.087', '1.228', '1.583', '1.798', '1.939', '2.138', '2.172', '2.315', '2.455', '2.735', '2.954'],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính chính xác $n = 11$, $\sum x = 28.85$, $\sum y = 22.404$, $\sum x^2 = 97.6925$, $\sum xy = 67.3217$ và $S_{xx} \approx 22.0268$, $S_{xy} \approx 8.5621$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 \approx 0.3887$, $\hat{\beta}_0 \approx 1.0172$ và viết phương trình hồi quy $\hat{y} = 1.0172 + 0.3887x$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (a): Giải thích đúng ý nghĩa của $\hat{\beta}_1$: khi kích thước cơ sở dữ liệu tăng thêm $1\ \text{GB}$, thời gian phản hồi trung bình của hệ thống tăng thêm khoảng $0.3887$ giây`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Dự đoán chính xác thời gian phản hồi tại $x = 1.55\ \text{GB}$ là $\hat{y}(1.55) \approx 1.6197\ \text{s}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đếm kỹ số cặp quan sát $n = 11$ (tránh đếm sót cột khi nhập máy tính Casio 2-Var Stats / Regression mode!).`,
          String.raw`Áp dụng bộ công thức Trang 46 tính $S_{xx}, S_{xy} \to \hat{\beta}_1 = S_{xy}/S_{xx}$ và $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}$.`,
          String.raw`Giải thích $\hat{\beta}_1$ gắn đúng đơn vị ($1\ \text{GB} \to +0.3887\ \text{s}$), sau đó thay $x = 1.55$ (điểm nội suy nằm trong $[0.25;\; 4.55]\ \text{GB}$) vào phương trình hồi quy.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm phương trình hồi quy tuyến tính đơn ($n = 11$)`,
            formula: String.raw`\begin{aligned}
n &= 11, \qquad \sum x_i = 28.85 \implies \bar{x} \approx 2.6227, \qquad \sum y_i = 22.404 \implies \bar{y} \approx 2.0367 \\
\sum x_i^2 &= 97.6925, \qquad \sum y_i^2 = 49.0692, \qquad \sum x_i y_i = 67.3217 \\
S_{xx} &= 97.6925 - \frac{28.85^2}{11} = 97.6925 - 75.665682 \approx 22.0268 \\
S_{xy} &= 67.3217 - \frac{28.85 \times 22.404}{11} = 67.3217 - 58.759582 \approx 8.5621 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{8.562118}{22.026818} \approx 0.3887 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 2.036727 - 0.388713 \times 2.622727 \approx 1.0172
\end{aligned}`,
            condition: String.raw`Phương trình hồi quy tuyến tính đơn: $\hat{y} = 1.0172 + 0.3887x$. **Ý nghĩa của $\hat{\beta}_1 \approx 0.3887\ \text{s/GB}$**: khi kích thước cơ sở dữ liệu tăng thêm $1\ \text{GB}$, thời gian phản hồi trung bình của hệ thống máy chủ tăng thêm khoảng $0.3887$ giây.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Dự đoán thời gian phản hồi tại $x = 1.55\ \text{GB}$`,
            formula: String.raw`\hat{y}(1.55) = 1.017238 + 0.388713 \times 1.55 = 1.619744 \approx 1.6197\ \text{s}`,
            condition: String.raw`Kết luận: Khi kích thước cơ sở dữ liệu là $1.55\ \text{GB}$, thời gian phản hồi trung bình dự đoán là khoảng **$1.6197$ giây** (thay trực tiếp hệ số làm tròn $4$ chữ số: $1.0172 + 0.3887 \times 1.55 = 1.6197\ \text{s}$, khớp hoàn toàn; kiểm tra thêm $R^2 \approx 0.9680,\; r \approx 0.9839$ cho thấy phép dự báo nội suy rất chính xác).`,
          },
        ],
        pitfalls: [
          String.raw`Nhập thiếu một trong $11$ cặp dữ liệu (nhất là $3$ cột cuối $4.00,\; 4.30,\; 4.55$ có bước nhảy không còn đều $0.50\ \text{GB}$ như $8$ cột đầu!).`,
          String.raw`Viết ngược $\hat{y} = 0.3887 + 1.0172x$ dẫn đến dự báo sai hoàn toàn tại $x = 1.55\ \text{GB}$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề CK1 2024–2025 Ca 1 (3_Ca1)',
      },
    ],
  },
];
