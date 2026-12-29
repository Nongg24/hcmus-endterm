import type { MockExam } from '../../../types/exam';

export const mth00044CttaClcExams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 — CTTA CNTT CK2 2025–2026 (các lớp 24CLC · MTH00007)
  // =========================================================================
  {
    id: 'mock-MTH00044-2025-2026-24clc',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật CK2 2025–2026 — Xác suất Thống kê (CTTA CNTT · 24CLC)',
    subtitle:
      '4 bài tự luận (90 phút · MTH00007): Tổng phân phối chuẩn & Xấp xỉ Nhị thức, KTC & Kiểm định 1–2 mẫu trung bình (Pooled t), KTC & Kiểm định 1–2 mẫu tỷ lệ (kèm p-giá trị), Hồi quy tuyến tính đơn',
    yearLabel: 'Đề thi thật · CTTA CNTT 24CLC (2025–2026)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`Đề thi kết thúc học phần thật — **Học kỳ II, năm học 2025–2026**, lớp **CTTA CNTT 24CLC** (` +
        '`MTH00007`' +
        String.raw`, tương đương chương trình Xác suất Thống kê ` +
        '`MTH00044`' +
        String.raw`), nguồn gốc từ 2 ảnh chụp ` +
        '`CTTA_CNTT_1_CK2_XSTK_2025_2026(các lớp 24CLC).jpg`' +
        String.raw` và ` +
        '`CTTA_CNTT_2_CK2_XSTK_2025_2026(các lớp 24CLC).jpg`' +
        String.raw`.`,
      String.raw`Cấu trúc gốc: **4 bài tự luận** (` +
        '`1.5đ + 3.0đ + 3.0đ + 2.5đ = 10.0đ`' +
        String.raw`), thời gian làm bài **90 phút**, **không được phép sử dụng tài liệu**, đề gốc kèm theo **2 bảng tra** (Phân phối Chuẩn tắc $\Phi(z)$ và Phân phối Student $t_q^\nu$ đuôi trái quy ước HCMUS).`,
      String.raw`Lưu ý các mức tin cậy và mức ý nghĩa không chuẩn thường gặp trong đề CTTA CNTT: $94\%$ ($\alpha = 0.06 \implies z_{0.97} \approx 1.8808$, tra bảng lấy $1.88$), $\alpha = 3\%$ ($z_{0.97} \approx 1.8808$), và $\alpha = 2\%$ ($z_{0.99} \approx 2.3263$, tra bảng lấy $2.33$).`,
      String.raw`Tất cả lời giải đã được kiểm chứng bằng Python theo cả **giá trị tra Bảng C.1 / A.4 HCMUS** lẫn **giá trị chính xác**; làm tròn kết quả đến **4 chữ số thập phân**.`,
    ],
    questions: [
      {
        id: 'mth00044-24clc-q1',
        number: 1,
        section: 'Bài 1 — Phân phối Chuẩn, Tổng BNN độc lập & Xấp xỉ Nhị thức (1.5 điểm)',
        kind: 'written',
        points: 1.5,
        prompt: String.raw`Một hệ thống xử lý giao dịch tài chính yêu cầu độ trễ của mỗi cụm vi dịch vụ phải được kiểm soát nghiêm ngặt. Giả sử độ trễ xử lý của hệ thống trong một giờ là một biến ngẫu nhiên có phân phối chuẩn với trung bình $400\ \text{ms}$ và độ lệch chuẩn $30\ \text{ms}$. Để đảm bảo chất lượng dịch vụ, trung tâm dữ liệu thiết lập một “quỹ thời gian trễ tích lũy” cho mỗi chu kỳ vận hành $48$ giờ. Giả thiết độ trễ giữa các giờ là độc lập.
(a) Hệ thống sẽ phát cảnh báo mức độ $1$ nếu tổng độ trễ trong một chu kỳ $48$ giờ vượt quá $19,4$ giây ($19400\ \text{ms}$). Hãy tính xác suất để hệ thống vận hành an toàn (không phát cảnh báo) trong một chu kỳ.
(b) Trong giai đoạn bảo trì, các kỹ sư nhận thấy nếu xác suất để tổng độ trễ của $k$ giờ đầu tiên vượt quá một ngưỡng $T$ lớn hơn $0,05$ thì hệ thống cần phải khởi động lại. Với $k = 16$ giờ và ngưỡng $T = 6500\ \text{ms}$, hãy xác định xem hệ thống có phải khởi động lại hay không?
(c) Một giờ làm việc được coi là “kém hiệu quả” nếu độ trễ xử lý vượt quá $420\ \text{ms}$. Theo cam kết, nếu trong vòng $100$ giờ vận hành liên tục mà có từ $25$ giờ “kém hiệu quả” trở lên thì doanh nghiệp phải bồi thường cho khách hàng. Hãy sử dụng xấp xỉ phân phối chuẩn để tính xác suất doanh nghiệp phải bồi thường.`,
        rubricSteps: [
          {
            id: 'mth00044-24clc-q1-r1',
            label: String.raw`Câu (a): Xác định đúng $S_{48} \sim \mathcal{N}(19200;\; 43200)$, chuẩn hóa $z \approx 0.9623$ và tính $P(S_{48} \le 19400) \approx 0.8315$ (chính xác $0.8320$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q1-r2',
            label: String.raw`Câu (b): Xác định $S_{16} \sim \mathcal{N}(6400;\; 120^2)$, tính $P(S_{16} > 6500) = 1 - \Phi(0.83) \approx 0.2033 > 0.05$ và kết luận hệ thống **phải khởi động lại**`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q1-r3',
            label: String.raw`Câu (c): Tính đúng $p = P(X > 420) \approx 0.2514$, thiết lập $Y \sim B(100;\; 0.2514)$ và xấp xỉ chuẩn (có hiệu chỉnh liên tục $24.5$) ra $P(Y \ge 25) \approx 0.5596$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Gọi $X_i \sim \mathcal{N}(400;\; 30^2)$ ($\text{ms}$) là độ trễ của giờ thứ $i$, các $X_i$ độc lập. Tổng $n$ giờ $S_n = \sum_{i=1}^n X_i$ tuân theo phân phối chuẩn $\mathcal{N}(n\mu;\; n\sigma^2)$ — chú ý phương sai nhân với $n$, còn độ lệch chuẩn nhân với $\sqrt{n}$!`,
          String.raw`Câu (a): Hệ thống **an toàn** khi không phát cảnh báo, tức $S_{48} \le 19400$. Chú ý đồng nhất đơn vị $19.4\ \text{s} = 19400\ \text{ms}$.`,
          String.raw`Câu (b): Với $k = 16$, độ lệch chuẩn $\sigma_{S_{16}} = \sqrt{16}\cdot 30 = 120\ \text{ms}$ rất đẹp. So sánh trực tiếp $P(S_{16} > 6500)$ với ngưỡng $0.05$ để ra quyết định.`,
          String.raw`Câu (c): Đây là bài toán $2$ tầng kinh điển: Tầng 1 tính xác suất $p = P(X > 420)$ cho từng giờ; Tầng 2 đặt $Y \sim B(100;\; p)$ là số giờ kém hiệu quả trong $100$ giờ độc lập, kiểm tra $np \ge 5, n(1-p) \ge 5$ rồi xấp xỉ chuẩn có hiệu chỉnh liên tục $P(Y \ge 25) \approx P(Y_c \ge 24.5)$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Xác suất vận hành an toàn trong chu kỳ 48 giờ',
            formula: String.raw`\begin{aligned}
X_i &\overset{\text{i.i.d.}}{\sim} \mathcal{N}(400;\; 30^2) \implies S_{48} = \sum_{i=1}^{48} X_i \sim \mathcal{N}(48 \times 400;\; 48 \times 30^2) = \mathcal{N}(19200;\; 43200) \\
\sigma_{S_{48}} &= \sqrt{43200} = 120\sqrt{3} \approx 207.8461\ \text{ms} \\
P(S_{48} \le 19400) &= \Phi\!\left(\frac{19400 - 19200}{207.8461}\right) = \Phi(0.9623) \approx \Phi(0.96) = 0.8315
\end{aligned}`,
            condition: String.raw`Tra Bảng C.1 tại $z = 0.96$: $\Phi(0.96) = 0.8315$ (giá trị không làm tròn $z$: $0.8320$). Vậy xác suất hệ thống vận hành an toàn là khoảng $83.15\%$.`,
          },
          {
            type: 'formula',
            title: '2. Câu (b) — Kiểm tra điều kiện khởi động lại ($k = 16$, $T = 6500$ ms)',
            formula: String.raw`\begin{aligned}
S_{16} &= \sum_{i=1}^{16} X_i \sim \mathcal{N}(16 \times 400;\; 16 \times 30^2) = \mathcal{N}(6400;\; 14400), \qquad \sigma_{S_{16}} = 120\ \text{ms} \\
P(S_{16} > 6500) &= 1 - \Phi\!\left(\frac{6500 - 6400}{120}\right) = 1 - \Phi(0.8333) \approx 1 - \Phi(0.83) = 1 - 0.7967 = 0.2033
\end{aligned}`,
            condition: String.raw`Vì $P(S_{16} > 6500) \approx 0.2033 > 0.05$ (giá trị chính xác $0.2023 > 0.05$), nên **hệ thống PHẢI khởi động lại**.`,
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Xác suất phải bồi thường (Xấp xỉ Nhị thức bằng Chuẩn)',
            formula: String.raw`\begin{aligned}
p &= P(X > 420) = 1 - \Phi\!\left(\frac{420 - 400}{30}\right) = 1 - \Phi(0.6667) \approx 1 - \Phi(0.67) = 1 - 0.7486 = 0.2514 \\
Y &\sim B(100;\; 0.2514) \implies \mu_Y = np = 25.14 \ge 5, \quad n(1 - p) = 74.86 \ge 5 \\
\sigma_Y &= \sqrt{100 \times 0.2514 \times 0.7486} = \sqrt{18.8198} \approx 4.3382 \\
P(Y \ge 25) &\approx P(Y_c \ge 24.5) = 1 - \Phi\!\left(\frac{24.5 - 25.14}{4.3382}\right) = 1 - \Phi(-0.1475) \approx \Phi(0.15) = 0.5596
\end{aligned}`,
            condition: String.raw`Dùng hiệu chỉnh liên tục theo chuẩn HCMUS (` +
              '`Ôn tập XSTK.pdf`' +
              String.raw` Trang 10): $P(Y \ge 25) \approx 0.5596$ (rất sát xác suất Nhị thức chính xác $0.5511$ tại $p = 0.2514$; xấp xỉ chuẩn chưa làm tròn $z$ cho $0.5586$; nếu giữ $p = 0.2525$ không làm tròn ra $0.5685$; nếu không hiệu chỉnh liên tục ra $1 - \Phi(-0.03) = 0.5120$).`,
          },
        ],
        pitfalls: [
          String.raw`Nhân độ lệch chuẩn trực tiếp với $48$ (ra $48 \times 30 = 1440$) thay vì nhân với $\sqrt{48}$ (ra $207.8461$) khi tính $\sigma_{S_{48}}$!`,
          String.raw`Tính nhầm xác suất **phát cảnh báo** $P(S_{48} > 19400) = 0.1685$ thay vì xác suất **vận hành an toàn** $P(S_{48} \le 19400) = 0.8315$ ở câu (a).`,
          String.raw`Ở câu (c), hiệu chỉnh liên tục ngược chiều thành $25.5$ thay vì $24.5$ cho biến cố rời rạc $Y \ge 25$ (vì cần giữ lại điểm nguyên $25$ nên phải lùi cận dưới đi $0.5$).`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề thi thật · CTTA_CNTT_1_CK2_XSTK_2025_2026(các lớp 24CLC).jpg',
      },
      {
        id: 'mth00044-24clc-q2',
        number: 2,
        section: 'Bài 2 — Ước lượng & Kiểm định trung bình 1 mẫu và 2 mẫu độc lập (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một dự án triển khai trí tuệ nhân tạo trên thiết bị di động, nhóm kỹ sư cần đánh giá tốc độ xử lý của mô hình nhận diện khuôn mặt. Qua các đợt kiểm thử diện rộng trước đó, độ lệch chuẩn về thời gian xử lý của mô hình này được xác định là $4,5\ \text{ms}$. Tiến hành chạy thử nghiệm $36$ khung hình mẫu trên một dòng chip mới, nhóm ghi nhận thời gian xử lý trung bình là $38,5\ \text{ms}$.
(a) Hãy xây dựng khoảng tin cậy $94\%$ cho thời gian xử lý trung bình thực tế của mô hình trên dòng chip này.
(b) Nhà sản xuất chip quảng cáo rằng: “Thời gian xử lý trung bình của mô hình trên dòng chip này tối đa là $37\ \text{ms}$”. Với mức ý nghĩa $3\%$, hãy kiểm tra xem dữ liệu thực nghiệm có đủ bằng chứng để bác bỏ lời quảng cáo này hay không?
(c) Để tối ưu hóa, nhóm kỹ sư thử nghiệm một phiên bản rút gọn của mô hình trên một cấu hình phần cứng khác. Kết quả đo lường trên $16$ khung hình cho thấy thời gian xử lý trung bình là $41\ \text{ms}$ với độ lệch chuẩn mẫu là $5,2\ \text{ms}$. Trong khi đó, ở cấu hình cũ (với $26$ mẫu thử), thời gian xử lý trung bình ghi nhận được là $38,5\ \text{ms}$ với độ lệch chuẩn mẫu là $4,8\ \text{ms}$. Với mức ý nghĩa $5\%$, hãy kết luận xem tốc độ xử lý trung bình giữa hai cấu hình này có sự khác biệt đáng kể hay không? Giả thiết thời gian xử lý của cả hai đều có phân phối chuẩn và có phương sai tổng thể bằng nhau.`,
        rubricSteps: [
          {
            id: 'mth00044-24clc-q2-r1',
            label: String.raw`Câu (a): Nhận diện trường hợp đã biết $\sigma = 4.5$, xác định $1 - \alpha/2 = 0.97 \implies z_{0.97} \approx 1.8808$ (tra bảng $1.88$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q2-r2',
            label: String.raw`Câu (a): Tính đúng biên sai số $e \approx 1.4106\ \text{ms}$ (hoặc $1.4100$) và KTC $94\%$: $[37.0894;\; 39.9106]\ \text{ms}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q2-r3',
            label: String.raw`Câu (b): Đặt đúng giả thuyết một phía phải $H_0: \mu \le 37$, $H_1: \mu > 37$ và tính đúng $z_0 = 2.0000$`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q2-r4',
            label: String.raw`Câu (b): Xác định $W_{0.03} = (1.8808;\; +\infty)$ (hoặc $p = 0.0228 < 0.03$), so sánh và kết luận **đủ bằng chứng bác bỏ lời quảng cáo**`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q2-r5',
            label: String.raw`Câu (c): Đặt $H_0: \mu_1 = \mu_2$, $H_1: \mu_1 \neq \mu_2$, tính đúng $df = 40$, phương sai gộp $s_p^2 = 24.54$ ($s_p \approx 4.9538$) và $t_0 \approx 1.5883$`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q2-r6',
            label: String.raw`Câu (c): Tra đúng $t_{0.975}^{40} = 2.0211$, so sánh $|t_0| = 1.5883 < 2.0211$ và kết luận **chưa đủ bằng chứng khẳng định có sự khác biệt đáng kể**`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Đề đã cho sẵn độ lệch chuẩn tổng thể $\sigma = 4.5\ \text{ms}$ (và $n = 36 > 30$) $\implies$ dùng phân phối Chuẩn tắc $Z$. Với độ tin cậy $94\%$, $\alpha = 0.06 \implies 1 - \alpha/2 = 0.97$. Tra ngược Bảng C.1: $\Phi(1.88) = 0.9699$ rất sát $0.9700$ (giá trị chính xác $z_{0.97} = 1.8808$).`,
          String.raw`Câu (b): Quảng cáo “tối đa là $37\ \text{ms}$” ứng với $H_0: \mu \le 37$. Muốn **bác bỏ lời quảng cáo** thì đặt điều ngược lại vào đối thuyết $H_1: \mu > 37$ (kiểm định một phía phải). Mức ý nghĩa $\alpha = 0.03 \implies$ ngưỡng $z_{1 - \alpha} = z_{0.97} = 1.8808$ trùng đúng với phân vị ở câu (a)!`,
          String.raw`Câu (c): Hai mẫu độc lập cỡ nhỏ ($n_1 = 16 \le 30$, $n_2 = 26 \le 30$), chưa biết $\sigma_1^2, \sigma_2^2$ nhưng đề giả thiết **phương sai tổng thể bằng nhau** $\implies$ áp dụng kiểm định Student gộp (TH 3 Trang 45) với bậc tự do $df = 16 + 26 - 2 = 40$ (có mặt trực tiếp trên Bảng A.4!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy 94% cho thời gian xử lý trung bình $\mu$`,
            formula: String.raw`\begin{aligned}
\sigma &= 4.5,\quad n = 36,\quad \bar{x} = 38.5,\quad 1 - \alpha = 0.94 \implies 1 - \frac{\alpha}{2} = 0.97 \\
z_{0.97} &\approx 1.8808 \quad (\text{Table C.1: } \Phi(1.88) = 0.9699 \implies z_{0.97} \approx 1.88) \\
\varepsilon &= z_{0.97}\cdot\frac{\sigma}{\sqrt{n}} = 1.8808 \times \frac{4.5}{\sqrt{36}} = 1.8808 \times 0.75 \approx 1.4106\ \text{ms} \\
\text{CI}_{94\%}(\mu) &= [38.5 - 1.4106;\; 38.5 + 1.4106] = [37.0894;\; 39.9106]\ \text{ms}
\end{aligned}`,
            condition: String.raw`Nếu lấy $z_{0.97} = 1.88$ từ bảng tra thì $\varepsilon = 1.4100\ \text{ms}$, cho khoảng tin cậy $[37.0900;\; 39.9100]\ \text{ms}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định quảng cáo “tối đa 37 ms” ($\alpha = 3\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu \le 37 \quad (\text{or } \mu = 37) \qquad \text{vs.} \qquad H_1 : \mu > 37 \\
z_0 &= \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} = \frac{38.5 - 37}{4.5 / \sqrt{36}} = \frac{1.5}{0.75} = 2.0000 \\
W_{0.03} &= (z_{0.97};\; +\infty) = (1.8808;\; +\infty), \qquad p\text{-value} = 1 - \Phi(2.00) = 1 - 0.9772 = 0.0228
\end{aligned}`,
            condition: String.raw`Vì $z_0 = 2.0000 > 1.8808$ (và $p = 0.0228 < 0.03$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, dữ liệu thực nghiệm **có đủ bằng chứng để bác bỏ lời quảng cáo** của nhà sản xuất (thời gian xử lý trung bình thực tế lớn hơn $37\ \text{ms}$).`,
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Kiểm định so sánh hai cấu hình phần cứng (Pooled Student-t, $df = 40$)',
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 = \mu_2 \qquad \text{vs.} \qquad H_1 : \mu_1 \neq \mu_2 \qquad (\alpha = 0.05) \\
n_1 &= 16,\; \bar{x}_1 = 41,\; s_1 = 5.2; \qquad n_2 = 26,\; \bar{x}_2 = 38.5,\; s_2 = 4.8 \\
df &= n_1 + n_2 - 2 = 16 + 26 - 2 = 40 \\
s_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{15(5.2)^2 + 25(4.8)^2}{40} = \frac{405.6 + 576}{40} = \frac{981.6}{40} = 24.54 \\
s_p &= \sqrt{24.54} \approx 4.9538 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} = \frac{41 - 38.5}{4.9538\sqrt{\dfrac{1}{16} + \dfrac{1}{26}}} = \frac{2.5}{1.5740} \approx 1.5883 \\
t_{1 - \alpha/2}^{40} &= t_{0.975}^{40} = 2.0211 \quad (\text{Table A.4})
\end{aligned}`,
            condition: String.raw`Vì $|t_0| = 1.5883 < 2.0211$ (giá trị $p \approx 0.1201 > 0.05$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, chưa có bằng chứng thống kê cho thấy tốc độ xử lý trung bình giữa hai cấu hình có sự khác biệt đáng kể.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm tra $z_{0.94} = 1.555$ thay vì $z_{1 - 0.06/2} = z_{0.97} = 1.8808$ cho khoảng tin cậy hai phía $94\%$ ở câu (a).`,
          String.raw`Ở câu (c), dùng nhầm độ lệch chuẩn tổng thể $\sigma = 4.5$ từ đầu bài hoặc dùng sai công thức $Z_0$ mẫu lớn thay vì Pooled Student-$t$ với $s_p^2 = 24.54$ và $df = 40$.`,
          String.raw`Lấy nhầm $s_p = \frac{5.2 + 4.8}{2} = 5.0$ (trung bình cộng độ lệch chuẩn) thay vì tính phương sai gộp có trọng số bậc tự do $s_p^2 = \frac{15 s_1^2 + 25 s_2^2}{40}$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_CNTT_1_CK2_XSTK_2025_2026(các lớp 24CLC).jpg',
      },
      {
        id: 'mth00044-24clc-q3',
        number: 3,
        section: 'Bài 3 — Ước lượng & Kiểm định tỷ lệ 1 mẫu và 2 mẫu độc lập (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một công ty thương mại điện tử thực hiện thử nghiệm để đánh giá hiệu quả của hai giao diện trang thanh toán nhằm giảm tỷ lệ khách hàng “bỏ rơi giỏ hàng” (Cart Abandonment).
- Giao diện A: Trong $250$ khách hàng truy cập, có $45$ người quyết định không hoàn tất thanh toán.
- Giao diện B: Trong $300$ khách hàng truy cập, có $72$ người quyết định không hoàn tất thanh toán.

(a) Hãy xây dựng khoảng tin cậy $94\%$ cho tỷ lệ khách hàng bỏ rơi giỏ hàng thực tế của giao diện A.
(b) Bộ phận thiết kế khẳng định rằng: “Tỷ lệ bỏ rơi giỏ hàng của giao diện A là $15\%$”. Với mức ý nghĩa $2\%$, hãy kiểm định khẳng định trên. Tính $p$-giá trị và đưa ra kết luận.
(c) Dựa trên dữ liệu thực nghiệm, hãy kiểm tra xem có sự khác biệt đáng kể về tỷ lệ bỏ rơi giỏ hàng giữa hai giao diện này hay không với mức ý nghĩa $2\%$. Tính $p$-giá trị tương ứng.`,
        rubricSteps: [
          {
            id: 'mth00044-24clc-q3-r1',
            label: String.raw`Câu (a): Tính đúng $\hat{p}_A = \frac{45}{250} = 0.18$ và xác định $z_{0.97} \approx 1.8808$ (tra bảng $1.88$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q3-r2',
            label: String.raw`Câu (a): Tính đúng sai số $e \approx 0.0457$ và KTC $94\%$: $[0.1343;\; 0.2257]$ ($13.43\% - 22.57\%$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q3-r3',
            label: String.raw`Câu (b): Đặt đúng $H_0: p_A = 0.15$, $H_1: p_A \neq 0.15$ và tính đúng $z_0 \approx 1.3284$ (dùng $p_0 = 0.15$ dưới mẫu)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q3-r4',
            label: String.raw`Câu (b): Tính đúng $p\text{-value} = 2[1 - \Phi(1.33)] = 0.1836$ (chính xác $0.1840$) $> 0.02$ và kết luận **chưa đủ cơ sở bác bỏ $H_0$**`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q3-r5',
            label: String.raw`Câu (c): Đặt $H_0: p_A = p_B$, $H_1: p_A \neq p_B$, tính tỷ lệ gộp $\hat{p} = \frac{117}{550} \approx 0.2127$ và $z_0 \approx -1.7121$`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q3-r6',
            label: String.raw`Câu (c): Tính đúng $p\text{-value} = 2[1 - \Phi(1.71)] = 0.0872$ (chính xác $0.0869$) $> 0.02$ và kết luận **chưa có sự khác biệt đáng kể ở $\alpha = 2\%$**`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Tính trước các tỷ lệ mẫu: $\hat{p}_A = 45/250 = 0.18$ và $\hat{p}_B = 72/300 = 0.24$. Cả hai mẫu đều rất lớn ($n\hat{p} \ge 5, n(1-\hat{p}) \ge 5$) nên dùng thống kê $Z$.`,
          String.raw`Câu (a): Khoảng tin cậy tỷ lệ dùng **tỷ lệ mẫu $\hat{p}_A$** trong căn $\sqrt{\hat{p}_A(1 - \hat{p}_A)/n_A}$ cùng $z_{1 - 0.06/2} = z_{0.97} \approx 1.8808$ (hoặc $1.88$).`,
          String.raw`Câu (b): Kiểm định khẳng định “là $15\%$” là kiểm định **hai phía** ($H_1: p_A \neq 0.15$). Phải dùng **$p_0 = 0.15$** (KHÔNG dùng $\hat{p}_A = 0.18$!) dưới căn bậc hai ở mẫu số của $z_0$, và nhớ nhân $2$ khi tính $p$-giá trị hai phía!`,
          String.raw`Câu (c): So sánh hai tỷ lệ độc lập ($H_0: p_A = p_B$, $H_1: p_A \neq p_B$) sử dụng **tỷ lệ gộp** $\hat{p} = \frac{x_A + x_B}{n_A + n_B} = \frac{117}{550}$ ở mẫu số; $p$-giá trị hai phía là $2[1 - \Phi(|z_0|)]$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Khoảng tin cậy 94% cho tỷ lệ bỏ rơi giỏ hàng $p_A$',
            formula: String.raw`\begin{aligned}
\hat{p}_A &= \frac{45}{250} = 0.18, \qquad 1 - \frac{\alpha}{2} = 0.97 \implies z_{0.97} \approx 1.8808 \ (1.88) \\
\varepsilon &= z_{0.97}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}} = 1.8808\sqrt{\frac{0.18 \times 0.82}{250}} = 1.8808 \times 0.024298 \approx 0.0457 \\
\text{CI}_{94\%}(p_A) &= [0.18 - 0.0457;\; 0.18 + 0.0457] = [0.1343;\; 0.2257]
\end{aligned}`,
            condition: String.raw`Dùng $z_{0.97} = 1.88$ từ Bảng C.1 cũng cho đúng kết quả làm tròn 4 chữ số thập phân: $\varepsilon \approx 0.0457$, KTC $[13.43\%;\; 22.57\%]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định $H_0: p_A = 0.15$ ở mức ý nghĩa $\alpha = 2\%$ & Tính $p$-giá trị`,
            formula: String.raw`\begin{aligned}
H_0 &: p_A = 0.15 \qquad \text{vs.} \qquad H_1 : p_A \neq 0.15 \qquad (\alpha = 0.02) \\
z_0 &= \frac{\hat{p}_A - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n_A}}} = \frac{0.18 - 0.15}{\sqrt{\dfrac{0.15 \times 0.85}{250}}} = \frac{0.03}{0.022583} \approx 1.3284 \\
p\text{-value} &= 2\left[1 - \Phi(|z_0|)\right] \approx 2\left[1 - \Phi(1.33)\right] = 2(1 - 0.9082) = 0.1836 \quad (\text{exact: } 0.1840)
\end{aligned}`,
            condition: String.raw`Vì $p\text{-value} = 0.1836 > \alpha = 0.02$ (và $|z_0| = 1.3284 < z_{0.99} \approx 2.3263$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Khẳng định tỷ lệ bỏ rơi giỏ hàng của giao diện A là $15\%$ vẫn chấp nhận được ở mức ý nghĩa $2\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định so sánh tỷ lệ hai giao diện A và B ($\alpha = 2\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_A = p_B \qquad \text{vs.} \qquad H_1 : p_A \neq p_B \qquad (\alpha = 0.02) \\
\hat{p}_A &= \frac{45}{250} = 0.18, \qquad \hat{p}_B = \frac{72}{300} = 0.24, \qquad \hat{p} = \frac{45 + 72}{250 + 300} = \frac{117}{550} \approx 0.2127 \\
z_0 &= \frac{\hat{p}_A - \hat{p}_B}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_A} + \dfrac{1}{n_B}\right)}} = \frac{0.18 - 0.24}{\sqrt{\dfrac{117}{550}\cdot\dfrac{433}{550}\left(\dfrac{1}{250} + \dfrac{1}{300}\right)}} = \frac{-0.06}{0.035045} \approx -1.7121 \\
p\text{-value} &= 2\left[1 - \Phi(|z_0|)\right] \approx 2\left[1 - \Phi(1.71)\right] = 2(1 - 0.9564) = 0.0872 \quad (\text{exact: } 0.0869)
\end{aligned}`,
            condition: String.raw`Vì $p\text{-value} = 0.0872 > \alpha = 0.02$ (và $|z_0| = 1.7121 < z_{0.99} \approx 2.3263$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $2\%$, chưa có sự khác biệt đáng kể về tỷ lệ bỏ rơi giỏ hàng giữa hai giao diện.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $\hat{p}_A = 0.18$ vào mẫu số của $z_0$ ở câu (b) thay vì $p_0 = 0.15$ theo đúng giả định $H_0$ đúng.`,
          String.raw`Quên nhân $2$ khi tính $p$-giá trị cho kiểm định hai phía ở câu (b) và (c), hoặc dùng $1 - \Phi(-1.71)$ thay vì $1 - \Phi(|-1.71|)$.`,
          String.raw`Ở câu (c), lấy trung bình cộng $\frac{0.18 + 0.24}{2} = 0.21$ thay vì tỷ lệ gộp có trọng số cỡ mẫu $\hat{p} = \frac{45 + 72}{250 + 300} = 0.2127$.`,
        ],
        relatedTopicId: 'MTH00044-review-t2',
        sourceTag: 'Đề thi thật · CTTA_CNTT_2_CK2_XSTK_2025_2026(các lớp 24CLC).jpg',
      },
      {
        id: 'mth00044-24clc-q4',
        number: 4,
        section: 'Bài 4 — Hồi quy tuyến tính đơn & Hệ số tương quan (2.5 điểm)',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một nhóm kỹ sư dữ liệu nghiên cứu ảnh hưởng của dung lượng bộ nhớ đệm Cache (biến độc lập $X$, đơn vị: $\text{MB}$) đến tốc độ xử lý truy vấn (biến phụ thuộc $Y$, đơn vị: nghìn truy vấn/giây) của một hệ thống cơ sở dữ liệu phân tán. Dữ liệu thực nghiệm thu thập từ $10$ cấu hình hệ thống khác nhau được tóm tắt như sau:
$$\sum_{i=1}^{10} x_i = 65;\quad \sum_{i=1}^{10} x_i^2 = 505;\quad \sum_{i=1}^{10} y_i = 72,5;\quad \sum_{i=1}^{10} y_i^2 = 560;\quad \sum_{i=1}^{10} x_i y_i = 512,5.$$
(a) Xác định các hệ số của phương trình hồi quy tuyến tính mẫu mô tả mối quan hệ giữa dung lượng Cache và tốc độ xử lý truy vấn.
(b) Nếu nâng cấp dung lượng bộ nhớ đệm lên mức $6\ \text{MB}$, dựa vào mô hình trên, tốc độ xử lý truy vấn dự báo sẽ là bao nhiêu?
(c) Tính hệ số tương quan mẫu $r$ và hệ số xác định $R^2$. Cho biết mức độ phù hợp của mô hình hồi quy này trong việc giải thích sự biến đổi của tốc độ xử lý theo dung lượng Cache.`,
        rubricSteps: [
          {
            id: 'mth00044-24clc-q4-r1',
            label: String.raw`Tính chính xác $S_{xx} = 82.5$, $S_{yy} = 34.375$ và $S_{xy} = 41.25$ (cùng $\bar{x} = 6.5$, $\bar{y} = 7.25$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q4-r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 = 0.5$, $\hat{\beta}_0 = 4$ và viết phương trình hồi quy $\hat{y} = 4 + 0.5x$`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q4-r3',
            label: String.raw`Câu (b): Thay $x = 6$ tính đúng $\hat{y}(6) = 7.0$ (nghìn truy vấn/giây)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q4-r4',
            label: String.raw`Câu (c): Tính chính xác $r \approx 0.7746$ và $R^2 = 0.6$ ($60\%$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-24clc-q4-r5',
            label: String.raw`Câu (c): Giải thích đúng ý nghĩa $R^2 = 60\%$ (mô hình giải thích được $60\%$ sự biến thiên của tốc độ xử lý truy vấn; $40\%$ còn lại do các yếu tố khác/nhiễu) và đánh giá mức độ phù hợp khá tốt`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đề đã cho sẵn trọn bộ $6$ đại lượng cơ bản ($n = 10$ và $5$ tổng). Chỉ cần áp dụng trực tiếp hệ công thức $S_{xx}, S_{yy}, S_{xy}$ của HCMUS (` +
            '`Ôn tập XSTK.pdf`' +
            String.raw` Trang 46).`,
          String.raw`Tính $\hat{\beta}_1 = S_{xy}/S_{xx}$ trước, sau đó dùng $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ (nhớ đúng thứ tự $Y$ theo $X$!).`,
          String.raw`Kiểm tra chéo ngay sau khi tính: $R^2 = \frac{SSR}{SST} = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}}$ phải khớp hoàn toàn với $r^2 = \frac{S_{xy}^2}{S_{xx} S_{yy}}$, và dấu của $r$ phải cùng dấu với $\hat{\beta}_1 > 0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tính các trung bình mẫu và $S_{xx}, S_{yy}, S_{xy}$',
            formula: String.raw`\begin{aligned}
\bar{x} &= \frac{65}{10} = 6.5, \qquad \bar{y} = \frac{72.5}{10} = 7.25 \\
S_{xx} &= \sum_{i=1}^{10} x_i^2 - \frac{1}{10}\left(\sum_{i=1}^{10} x_i\right)^2 = 505 - \frac{65^2}{10} = 505 - 422.5 = 82.5 \\
S_{yy} &= \sum_{i=1}^{10} y_i^2 - \frac{1}{10}\left(\sum_{i=1}^{10} y_i\right)^2 = 560 - \frac{72.5^2}{10} = 560 - 525.625 = 34.375 \\
S_{xy} &= \sum_{i=1}^{10} x_i y_i - \frac{1}{10}\left(\sum_{i=1}^{10} x_i\right)\left(\sum_{i=1}^{10} y_i\right) = 512.5 - \frac{65 \times 72.5}{10} = 512.5 - 471.25 = 41.25
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '2. Câu (a) & Câu (b) — Phương trình hồi quy tuyến tính mẫu & Dự báo tại $x = 6$ MB',
            formula: String.raw`\begin{aligned}
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{41.25}{82.5} = 0.5 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1\bar{x} = 7.25 - 0.5 \times 6.5 = 7.25 - 3.25 = 4.0 \\
\hat{y} &= 4 + 0.5x \\
\hat{y}(6) &= 4 + 0.5 \times 6 = 7.0
\end{aligned}`,
            condition: String.raw`Khi dung lượng Cache là $6\ \text{MB}$, tốc độ xử lý truy vấn dự báo đạt **$7.0$ nghìn truy vấn/giây** ($7000$ truy vấn/giây).`,
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Hệ số tương quan $r$, Hệ số xác định $R^2$ & Đánh giá mô hình',
            formula: String.raw`\begin{aligned}
r &= \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{41.25}{\sqrt{82.5 \times 34.375}} = \frac{41.25}{\sqrt{2835.9375}} = \frac{41.25}{53.2535} \approx 0.7746 \\
R^2 &= r^2 = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}} = \frac{0.5 \times 41.25}{34.375} = \frac{20.625}{34.375} = 0.6000 \ (60\%)
\end{aligned}`,
            condition: String.raw`Hệ số tương quan $r \approx 0.7746 > 0$ cho thấy dung lượng Cache và tốc độ xử lý truy vấn có tương quan tuyến tính dương khá chặt. Với $R^2 = 60\%$, mô hình hồi quy tuyến tính giải thích được **$60\%$ sự biến thiên** của tốc độ xử lý truy vấn theo dung lượng Cache ($40\%$ còn lại do các yếu tố khác hoặc sai số ngẫu nhiên) $\implies$ mô hình có mức độ phù hợp **trung bình khá / khá tốt**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên chia cho $n = 10$ trong công thức $S_{xx} = \sum x_i^2 - \frac{(\sum x_i)^2}{n}$ dẫn đến $S_{xx} < 0$.`,
          String.raw`Ghi thiếu đơn vị ở câu (b) — biến $Y$ có đơn vị **nghìn truy vấn/giây**, nên $\hat{y} = 7$ nghĩa là $7$ nghìn truy vấn/giây chứ không phải $7$ truy vấn/giây.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề thi thật · CTTA_CNTT_2_CK2_XSTK_2025_2026(các lớp 24CLC).jpg',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 — CTTA CNTT CK2 2024–2025 (Các lớp 23CLC · MTH00007)
  // =========================================================================
  {
    id: 'mock-MTH00044-2024-2025-23clc',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật CK2 2024–2025 — Xác suất Thống kê (CTTA CNTT · 23CLC)',
    subtitle:
      '4 bài tự luận (90 phút · MTH00007 · 24/04/2025): Tổng phân phối chuẩn & Kỳ vọng Nhị thức, KTC & Kiểm định 1–2 mẫu trung bình (biết σ), KTC & Kiểm định 1–2 mẫu tỷ lệ (kèm p-giá trị), Hồi quy tuyến tính đơn',
    yearLabel: 'Đề thi thật · CTTA CNTT 23CLC (2024–2025)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`Đề thi kết thúc học phần thật — **Học kỳ II, năm học 2024–2025**, ngày thi **24/04/2025**, các lớp **CTTA CNTT 23CLC** (Mã lưu trữ ` +
        '`CK2425-2 / MTH00007`' +
        String.raw`), nguồn gốc từ ảnh chụp ` +
        '`CTTA_CNTT_CK_XSTK_2024_2025(Các lớp 23CLC).jpg`' +
        String.raw`.`,
      String.raw`Cấu trúc gốc: **4 bài tự luận** (` +
        '`2.0đ + 3.0đ + 3.0đ + 2.0đ = 10.0đ`' +
        String.raw`), thời gian làm bài **90 phút**, **không được phép sử dụng tài liệu**, đề gốc có kèm theo **2 bảng tra** (Phân phối Chuẩn tắc $\Phi(z)$ và Phân phối Student $t_q^\nu$).`,
      String.raw`Chú ý các phân vị đặc trưng của đề: độ tin cậy $96\%$ ($z_{0.98} \approx 2.0537$, tra Bảng C.1 lấy $2.05$), độ tin cậy $97\%$ ($z_{0.985} = 2.17$ đúng chẵn trên Bảng C.1), và mức ý nghĩa $\alpha = 2\%$ (một phía $z_{0.98} \approx 2.0537$, hai phía $z_{0.99} \approx 2.3263$).`,
      String.raw`Mọi phép tính và quyết định kiểm định đều đã được kiểm chứng độc lập bằng Python.`,
    ],
    questions: [
      {
        id: 'mth00044-23clc-q1',
        number: 1,
        section: 'Bài 1 — Tổng biến ngẫu nhiên Chuẩn độc lập & Kỳ vọng phân phối Nhị thức (2.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một người đăng ký một gói cước data 4G có tối đa $30\ \text{GB}$ lưu lượng trong $1$ tháng ($30$ ngày), hết lưu lượng hệ thống dừng truy cập. Biết rằng nhu cầu sử dụng lưu lượng mỗi ngày của người này độc lập nhau và có cùng phân phối chuẩn $\mathcal{N}(1,1;\; 0,2^2)$ (đơn vị: $\text{GB}$).
(a) Tính xác suất để trong $1$ tháng ($30$ ngày) người này không sử dụng hết lưu lượng.
(b) Tính xác suất để người này bị dừng truy cập trong vòng $4$ tuần ($28$ ngày).
(c) Nếu nhà mạng thêm ràng buộc mỗi ngày được sử dụng tối đa $1\ \text{GB}$, hết lưu lượng hệ thống dừng truy cập, thì trong $1$ tháng có trung bình bao nhiêu ngày người này bị dừng truy cập?`,
        rubricSteps: [
          {
            id: 'mth00044-23clc-q1-r1',
            label: String.raw`Câu (a): Thiết lập đúng $S_{30} \sim \mathcal{N}(33;\; 1.2)$, chuẩn hóa $z \approx -2.74$ và tính $P(S_{30} \le 30) \approx 0.0031$`,
            points: 0.75,
          },
          {
            id: 'mth00044-23clc-q1-r2',
            label: String.raw`Câu (b): Dịch đúng biến cố “bị dừng trong $28$ ngày $\iff S_{28} > 30$”, thiết lập $S_{28} \sim \mathcal{N}(30.8;\; 1.12)$ và tính $P(S_{28} > 30) \approx 0.7764$ (chính xác $0.7752$)`,
            points: 0.75,
          },
          {
            id: 'mth00044-23clc-q1-r3',
            label: String.raw`Câu (c): Tính đúng xác suất bị dừng mỗi ngày $p = P(X_i > 1) = \Phi(0.5) = 0.6915$, nhận diện $Y \sim B(30;\; p)$ và tính $\mathbb{E}(Y) = 30p \approx 20.745$ ngày`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Gọi $X_i \sim \mathcal{N}(1.1;\; 0.2^2)$ ($\text{GB}$) là nhu cầu data ngày thứ $i$, các $X_i$ độc lập. Khi đó tổng nhu cầu $k$ ngày là $S_k = \sum_{i=1}^k X_i \sim \mathcal{N}(1.1k;\; 0.04k)$.`,
          String.raw`Câu (a): “Không sử dụng hết lưu lượng trong $30$ ngày” $\iff S_{30} \le 30$.`,
          String.raw`Câu (b): “Bị dừng truy cập trong vòng $28$ ngày” $\iff$ hết sạch $30\ \text{GB}$ trước hoặc đúng ngày thứ $28 \iff$ tổng nhu cầu $28$ ngày vượt $30\ \text{GB}$ ($S_{28} > 30$).`,
          String.raw`Câu (c): Dưới ràng buộc mới $1\ \text{GB}$/ngày, ngày thứ $i$ bị dừng truy cập độc lập với xác suất $p = P(X_i > 1)$. Số ngày bị dừng trong $30$ ngày tuân theo phân phối Nhị thức $Y \sim B(30;\; p)$, do đó kỳ vọng là $\mathbb{E}(Y) = 30p$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Xác suất không sử dụng hết 30 GB trong 30 ngày',
            formula: String.raw`\begin{aligned}
S_{30} &= \sum_{i=1}^{30} X_i \sim \mathcal{N}(30 \times 1.1;\; 30 \times 0.2^2) = \mathcal{N}(33;\; 1.2), \qquad \sigma_{S_{30}} = \sqrt{1.2} \approx 1.0954 \\
P(S_{30} \le 30) &= \Phi\!\left(\frac{30 - 33}{\sqrt{1.2}}\right) = \Phi(-2.7386) \approx 1 - \Phi(2.74) = 1 - 0.9969 = 0.0031
\end{aligned}`,
            condition: String.raw`Tra Bảng C.1: $\Phi(2.74) = 0.9969$ (giá trị chính xác $0.003085 \approx 0.0031$). Xác suất không dùng hết lưu lượng chỉ khoảng $0.31\%$.`,
          },
          {
            type: 'formula',
            title: '2. Câu (b) — Xác suất bị dừng truy cập trong vòng 28 ngày',
            formula: String.raw`\begin{aligned}
S_{28} &= \sum_{i=1}^{28} X_i \sim \mathcal{N}(28 \times 1.1;\; 28 \times 0.2^2) = \mathcal{N}(30.8;\; 1.12), \qquad \sigma_{S_{28}} = \sqrt{1.12} \approx 1.0583 \\
P(S_{28} > 30) &= 1 - \Phi\!\left(\frac{30 - 30.8}{\sqrt{1.12}}\right) = 1 - \Phi(-0.7559) = \Phi(0.7559) \approx \Phi(0.76) = 0.7764
\end{aligned}`,
            condition: String.raw`Tra Bảng C.1: $\Phi(0.76) = 0.7764$ (giá trị không làm tròn $z$: $0.7752$).`,
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Số ngày trung bình bị dừng truy cập khi giới hạn 1 GB/ngày',
            formula: String.raw`\begin{aligned}
p &= P(X_i > 1) = 1 - \Phi\!\left(\frac{1 - 1.1}{0.2}\right) = 1 - \Phi(-0.50) = \Phi(0.50) = 0.6915 \\
Y &\sim B(n = 30;\; p = 0.6915) \implies \mathbb{E}(Y) = np = 30 \times 0.6915 = 20.7450
\end{aligned}`,
            condition: String.raw`Trong $1$ tháng ($30$ ngày), trung bình có **$20.745$ ngày** (giá trị chính xác $20.7439$ ngày, khoảng $20.74$–$20.75$ ngày) người này bị dừng truy cập.`,
          },
        ],
        pitfalls: [
          String.raw`Hiểu nhầm ở câu (b) rằng “bị dừng trong 28 ngày” là $S_{28} \le 30$ (ngược dấu! Phải tiêu vượt quá $30\ \text{GB}$ mới bị dừng truy cập!).`,
          String.raw`Ở câu (c), nhầm rằng gói cước tổng $30\ \text{GB}$ sẽ hết trước 30 ngày — nhưng vì mỗi ngày bị chặn tối đa $1\ \text{GB}$ nên tổng tiêu thụ $30$ ngày tối đa đúng bằng $30\ \text{GB}$, do đó các ngày hoàn toàn độc lập với ngưỡng riêng $1\ \text{GB}$/ngày!`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề thi thật · CTTA_CNTT_CK_XSTK_2024_2025(Các lớp 23CLC).jpg',
      },
      {
        id: 'mth00044-23clc-q2',
        number: 2,
        section: 'Bài 2 — Khoảng tin cậy & Kiểm định trung bình 1 mẫu và 2 mẫu (biết σ) (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Thời gian phản hồi của hệ thống máy chủ khi xử lý yêu cầu của người dùng là một biến ngẫu nhiên có phân phối chuẩn với độ lệch chuẩn là $5\ \text{ms}$ (mili giây). Một kỹ sư hệ thống ghi nhận thời gian phản hồi trung bình của hệ thống trên $25$ yêu cầu là $42\ \text{ms}$.
(a) Tính khoảng tin cậy $96\%$ cho thời gian phản hồi trung bình của hệ thống.
(b) Có một nhận định rằng: “Thời gian phản hồi trung bình của hệ thống là trên $40\ \text{ms}$”. Hãy kiểm định nhận định này với mức ý nghĩa $2\%$.
(c) So với một hệ thống khác, thời gian phản hồi trung bình là $45\ \text{ms}$ trên $16$ yêu cầu. Kiểm tra xem có sự khác biệt đáng kể giữa thời gian phản hồi của hai hệ thống này không, với mức ý nghĩa $5\%$. Giả sử hai phương sai tổng thể là bằng nhau.`,
        rubricSteps: [
          {
            id: 'mth00044-23clc-q2-r1',
            label: String.raw`Câu (a): Nhận diện đã biết $\sigma = 5\ \text{ms}$ (dùng $Z$ dù $n = 25 \le 30$), tra đúng $z_{0.98} \approx 2.0537$ (bảng tra $2.05$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q2-r2',
            label: String.raw`Câu (a): Tính đúng $SE = 1$, $e \approx 2.0537$ (hoặc $2.05$) và KTC $96\%$: $[39.9463;\; 44.0537]\ \text{ms}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q2-r3',
            label: String.raw`Câu (b): Đặt đúng $H_0: \mu \le 40$, $H_1: \mu > 40$ và tính đúng $z_0 = 2.0000$`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q2-r4',
            label: String.raw`Câu (b): So sánh $z_0 = 2.0000 < z_{0.98} = 2.0537$ (hoặc $p = 0.0228 > 0.02$) và kết luận **chưa đủ cơ sở chấp nhận nhận định $\mu > 40$**`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q2-r5',
            label: String.raw`Câu (c): Khai thác đúng giả thiết $\sigma_1^2 = \sigma_2^2 \implies \sigma_2 = \sigma_1 = 5$, dùng tiêu chuẩn 2 mẫu biết $\sigma$ tính $z_0 \approx -1.8741$`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q2-r6',
            label: String.raw`Câu (c): So sánh $|z_0| = 1.8741 < z_{0.975} = 1.96$ (hoặc $p \approx 0.0609 > 0.05$) và kết luận **chưa có sự khác biệt đáng kể giữa hai hệ thống**`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bẫy tinh vi nhất của bài này là **$n = 25 \le 30$ nhưng ĐÃ BIẾT $\sigma = 5\ \text{ms}$** (câu đầu tiên ghi rõ phân phối chuẩn có độ lệch chuẩn $5\ \text{ms}$!). Do đó cả (a), (b) và (c) đều dùng **phân phối Chuẩn tắc $Z$**, KHÔNG dùng Student-$t$!`,
          String.raw`Câu (a): Độ tin cậy $96\% \implies \alpha = 0.04 \implies 1 - \alpha/2 = 0.98$. Tra Bảng C.1: $\Phi(2.05) = 0.9798$, $\Phi(2.06) = 0.9803 \implies z_{0.98} \approx 2.0537$ (tra bảng thường lấy $2.05$ hoặc nội suy $2.054$).`,
          String.raw`Câu (b): Nhận định “trên $40\ \text{ms}$” đặt vào đối thuyết $H_1: \mu > 40$ (một phía phải), $\alpha = 0.02 \implies z_{0.98} \approx 2.0537$. Cực kỳ cẩn thận: $z_0 = 2.00$ tuy vượt $1.96$ nhưng vẫn **nhỏ hơn** $2.0537$!`,
          String.raw`Câu (c): Hệ thống 2 không cho $s_2$ mà cho “hai phương sai tổng thể là bằng nhau” $\implies \sigma_2 = \sigma_1 = 5\ \text{ms}$ đã biết $\implies$ dùng thẳng TH 1 kiểm định 2 kỳ vọng độc lập (biết $\sigma_1^2, \sigma_2^2$): thống kê $Z_0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy 96% cho thời gian phản hồi trung bình $\mu$`,
            formula: String.raw`\begin{aligned}
\sigma &= 5,\quad n = 25,\quad \bar{x} = 42,\quad 1 - \frac{\alpha}{2} = 0.98 \implies z_{0.98} \approx 2.0537 \ (2.05) \\
\varepsilon &= z_{0.98}\cdot\frac{\sigma}{\sqrt{n}} = 2.0537 \times \frac{5}{\sqrt{25}} = 2.0537\ \text{ms} \\
\text{CI}_{96\%}(\mu) &= [42 - 2.0537;\; 42 + 2.0537] = [39.9463;\; 44.0537]\ \text{ms}
\end{aligned}`,
            condition: String.raw`Nếu lấy $z_{0.98} = 2.05$ trực tiếp từ Bảng C.1 ($\Phi(2.05) = 0.9798$) thì $\varepsilon = 2.05\ \text{ms}$ và KTC là $[39.95;\; 44.05]\ \text{ms}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định nhận định “trên 40 ms” ở mức ý nghĩa $\alpha = 2\%$`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu \le 40 \quad (\text{or } \mu = 40) \qquad \text{vs.} \qquad H_1 : \mu > 40 \qquad (\alpha = 0.02) \\
z_0 &= \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} = \frac{42 - 40}{5 / \sqrt{25}} = \frac{2}{1} = 2.0000 \\
W_{0.02} &= (z_{0.98};\; +\infty) = (2.0537;\; +\infty), \qquad p\text{-value} = 1 - \Phi(2.00) = 1 - 0.9772 = 0.0228
\end{aligned}`,
            condition: String.raw`Vì $z_0 = 2.0000 \notin W_{0.02}$ (và $p\text{-value} = 0.0228 > 0.02$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $2\%$, chưa đủ bằng chứng ủng hộ nhận định thời gian phản hồi trung bình trên $40\ \text{ms}$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — So sánh thời gian phản hồi hai hệ thống ($\sigma_1 = \sigma_2 = 5$ ms, $\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 = \mu_2 \qquad \text{vs.} \qquad H_1 : \mu_1 \neq \mu_2 \qquad (\alpha = 0.05) \\
n_1 &= 25,\; \bar{x}_1 = 42,\; \sigma_1 = 5; \qquad n_2 = 16,\; \bar{x}_2 = 45,\; \sigma_2 = \sigma_1 = 5 \\
z_0 &= \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}} = \frac{42 - 45}{\sqrt{\dfrac{25}{25} + \dfrac{25}{16}}} = \frac{-3}{\sqrt{2.5625}} = \frac{-3}{1.6008} \approx -1.8741 \\
W_{0.05} &= (-\infty;\; -1.96) \cup (1.96;\; +\infty), \qquad p\text{-value} = 2\left[1 - \Phi(1.87)\right] = 0.0614 \ (\text{exact: } 0.0609)
\end{aligned}`,
            condition: String.raw`Vì $|z_0| = 1.8741 < z_{0.975} = 1.96$ (và $p \approx 0.0609 > 0.05$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, chưa thấy sự khác biệt đáng kể giữa thời gian phản hồi trung bình của hai hệ thống.`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $n = 25 \le 30$ vội vàng tra bảng Student $t^{24}$ dù đề đã cho rõ độ lệch chuẩn **tổng thể** $\sigma = 5\ \text{ms}$!`,
          String.raw`Ở câu (b), thấy $z_0 = 2.00 > 1.96$ rồi kết luận nhầm bác bỏ $H_0$ mà quên rằng $\alpha = 2\%$ một phía đòi hỏi $z_0 > z_{0.98} = 2.0537$!`,
          String.raw`Bối rối ở câu (c) vì không thấy $s_2$, trong khi câu “giả sử hai phương sai tổng thể là bằng nhau” chính là chìa khóa suy ra $\sigma_2 = \sigma_1 = 5\ \text{ms}$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_CNTT_CK_XSTK_2024_2025(Các lớp 23CLC).jpg',
      },
      {
        id: 'mth00044-23clc-q3',
        number: 3,
        section: 'Bài 3 — Khoảng tin cậy & Kiểm định tỷ lệ 1 mẫu và 2 mẫu (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Công ty phần mềm kiểm tra chất lượng hai phiên bản phần mềm:
Phiên bản 1: $150$ người dùng thử nghiệm, $18$ người gặp lỗi.
Phiên bản 2: $200$ người dùng thử nghiệm, $30$ người gặp lỗi.

(a) Tính khoảng tin cậy $97\%$ cho tỷ lệ lỗi của phiên bản 1.
(b) Hãy kiểm định tuyên bố “tỷ lệ lỗi của phần mềm là $10\%$” của phiên bản 1, với mức ý nghĩa $2\%$. Tìm $p$-giá trị.
(c) Hỏi có sự khác biệt giữa tỷ lệ lỗi của hai phiên bản phần mềm hay không với mức ý nghĩa $2\%$. Tìm $p$-giá trị.`,
        rubricSteps: [
          {
            id: 'mth00044-23clc-q3-r1',
            label: String.raw`Câu (a): Tính đúng $\hat{p}_1 = \frac{18}{150} = 0.12$ và tra đúng $z_{0.985} = 2.17$ ($\Phi(2.17) = 0.9850$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q3-r2',
            label: String.raw`Câu (a): Tính đúng biên sai số $e \approx 0.0576$ và KTC $97\%$: $[0.0624;\; 0.1776]$ ($6.24\% - 17.76\%$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q3-r3',
            label: String.raw`Câu (b): Đặt $H_0: p_1 = 0.10$, $H_1: p_1 \neq 0.10$ và tính đúng $z_0 \approx 0.8165$ (dùng $p_0 = 0.10$ ở mẫu)`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q3-r4',
            label: String.raw`Câu (b): Tính đúng $p\text{-value} = 2[1 - \Phi(0.82)] = 0.4122$ (chính xác $0.4142$) $> 0.02$ và kết luận **chưa đủ cơ sở bác bỏ $H_0$**`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q3-r5',
            label: String.raw`Câu (c): Đặt $H_0: p_1 = p_2$, $H_1: p_1 \neq p_2$, tính tỷ lệ gộp $\hat{p} = \frac{48}{350} \approx 0.1371$ và $z_0 \approx -0.8074$`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q3-r6',
            label: String.raw`Câu (c): Tính đúng $p\text{-value} = 2[1 - \Phi(0.81)] = 0.4180$ (chính xác $0.4194$) $> 0.02$ và kết luận **chưa có sự khác biệt đáng kể giữa hai phiên bản**`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Tính trước $\hat{p}_1 = 18/150 = 0.12$ và $\hat{p}_2 = 30/200 = 0.15$.`,
          String.raw`Câu (a): Độ tin cậy $97\% \implies \alpha = 0.03 \implies 1 - \alpha/2 = 0.985$. Tra Bảng C.1 cho đúng chẵn $\Phi(2.17) = 0.9850 \implies z_{0.985} = 2.17$!`,
          String.raw`Câu (b): Kiểm định hai phía $H_0: p_1 = 0.10$ vs $H_1: p_1 \neq 0.10$ với $\alpha = 0.02$; nhớ dùng $p_0 = 0.10$ ở mẫu số của $z_0$ và nhân $2$ khi tính $p$-giá trị.`,
          String.raw`Câu (c): Kiểm định hai phía so sánh hai tỷ lệ với tỷ lệ gộp $\hat{p} = \frac{18 + 30}{150 + 200} = \frac{48}{350}$; so sánh $p$-giá trị với $\alpha = 0.02$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Khoảng tin cậy 97% cho tỷ lệ lỗi $p_1$',
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{18}{150} = 0.12, \qquad 1 - \frac{\alpha}{2} = 0.985 \implies z_{0.985} = 2.17 \quad (\text{Table C.1: } \Phi(2.17) = 0.9850) \\
\varepsilon &= 2.17\sqrt{\frac{0.12 \times 0.88}{150}} = 2.17 \times 0.026533 \approx 0.0576 \\
\text{CI}_{97\%}(p_1) &= [0.12 - 0.0576;\; 0.12 + 0.0576] = [0.0624;\; 0.1776]
\end{aligned}`,
            condition: String.raw`Khoảng tin cậy $97\%$ cho tỷ lệ lỗi của phiên bản 1 là $[6.24\%;\; 17.76\%]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định tuyên bố $p_1 = 10\%$ ($\alpha = 2\%$) & Tính $p$-giá trị`,
            formula: String.raw`\begin{aligned}
H_0 &: p_1 = 0.10 \qquad \text{vs.} \qquad H_1 : p_1 \neq 0.10 \qquad (\alpha = 0.02) \\
z_0 &= \frac{\hat{p}_1 - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n_1}}} = \frac{0.12 - 0.10}{\sqrt{\dfrac{0.10 \times 0.90}{150}}} = \frac{0.02}{\sqrt{0.0006}} \approx 0.8165 \\
p\text{-value} &= 2\left[1 - \Phi(|z_0|)\right] \approx 2\left[1 - \Phi(0.82)\right] = 2(1 - 0.7939) = 0.4122 \quad (\text{exact: } 0.4142)
\end{aligned}`,
            condition: String.raw`Vì $p\text{-value} = 0.4122 > \alpha = 0.02$ (và $|z_0| = 0.8165 < z_{0.99} \approx 2.3263$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Tuyên bố tỷ lệ lỗi là $10\%$ vẫn phù hợp với dữ liệu thực nghiệm ở mức ý nghĩa $2\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định sự khác biệt tỷ lệ lỗi giữa hai phiên bản ($\alpha = 2\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_1 = p_2 \qquad \text{vs.} \qquad H_1 : p_1 \neq p_2 \qquad (\alpha = 0.02) \\
\hat{p}_1 &= 0.12,\quad \hat{p}_2 = \frac{30}{200} = 0.15,\quad \hat{p} = \frac{18 + 30}{150 + 200} = \frac{48}{350} \approx 0.1371 \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{150} + \dfrac{1}{200}\right)}} = \frac{0.12 - 0.15}{\sqrt{\dfrac{48}{350}\cdot\dfrac{302}{350}\left(\dfrac{1}{150} + \dfrac{1}{200}\right)}} = \frac{-0.03}{0.037157} \approx -0.8074 \\
p\text{-value} &= 2\left[1 - \Phi(|z_0|)\right] \approx 2\left[1 - \Phi(0.81)\right] = 2(1 - 0.7910) = 0.4180 \quad (\text{exact: } 0.4194)
\end{aligned}`,
            condition: String.raw`Vì $p\text{-value} = 0.4180 > \alpha = 0.02$, ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $2\%$, chưa có bằng chứng thống kê về sự khác biệt tỷ lệ lỗi giữa hai phiên bản.`,
          },
        ],
        pitfalls: [
          String.raw`Tra nhầm $z_{0.97} = 1.88$ thay vì $z_{1 - 0.03/2} = z_{0.985} = 2.17$ cho KTC $97\%$ ở câu (a).`,
          String.raw`Dùng sai mẫu số $\sqrt{\frac{\hat{p}_1(1-\hat{p}_1)}{n_1} + \frac{\hat{p}_2(1-\hat{p}_2)}{n_2}}$ thay vì dùng tỷ lệ gộp $\hat{p} = \frac{48}{350}$ cho kiểm định $H_0: p_1 = p_2$ ở câu (c).`,
        ],
        relatedTopicId: 'MTH00044-review-t2',
        sourceTag: 'Đề thi thật · CTTA_CNTT_CK_XSTK_2024_2025(Các lớp 23CLC).jpg',
      },
      {
        id: 'mth00044-23clc-q4',
        number: 4,
        section: 'Bài 4 — Hồi quy tuyến tính đơn & Hệ số xác định R² (2.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một trường đại học nghiên cứu mối quan hệ giữa số giờ ôn thi (biến độc lập $X$) và điểm thi (biến phụ thuộc $Y$) của sinh viên. Dữ liệu thu thập từ $10$ sinh viên được tóm tắt như sau:
$$\sum_{i=1}^{10} x_i = 65;\quad \sum_{i=1}^{10} x_i^2 = 505;\quad \sum_{i=1}^{10} y_i = 72,5;\quad \sum_{i=1}^{10} y_i^2 = 546,25;\quad \sum_{i=1}^{10} x_i y_i = 512,5.$$
(a) Lập phương trình đường thẳng hồi quy tuyến tính đơn giữa số giờ ôn thi và điểm thi.
(b) Dự báo điểm thi của sinh viên nếu họ ôn thi $6$ giờ.
(c) Xác định hệ số xác định $R^2$ để đánh giá mức độ phù hợp của mô hình hồi quy.`,
        rubricSteps: [
          {
            id: 'mth00044-23clc-q4-r1',
            label: String.raw`Tính đúng $\bar{x} = 6.5$, $\bar{y} = 7.25$, $S_{xx} = 82.5$, $S_{yy} = 20.625$ và $S_{xy} = 41.25$`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q4-r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 = 0.5$, $\hat{\beta}_0 = 4$ và lập phương trình $\hat{y} = 4 + 0.5x$`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q4-r3',
            label: String.raw`Câu (b): Thay $x = 6$ tính đúng điểm thi dự báo $\hat{y}(6) = 7.0$ điểm`,
            points: 0.5,
          },
          {
            id: 'mth00044-23clc-q4-r4',
            label: String.raw`Câu (c): Tính đúng $R^2 = \frac{20.625}{20.625} = 1$ ($100\%$, $SSE = 0$) và đánh giá mô hình phù hợp hoàn hảo với bộ dữ liệu mẫu`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Áp dụng thẳng công thức tính $S_{xx}, S_{yy}, S_{xy}$ từ $5$ tổng đã cho và $n = 10$.`,
          String.raw`Đừng hoảng khi thấy $R^2 = 1.0000$ ($100\%$)! Hãy tự kiểm tra lại $S_{yy} = 546.25 - 525.625 = 20.625$ và $SSR = \hat{\beta}_1 S_{xy} = 0.5 \times 41.25 = 20.625$ — hoàn toàn chính xác vì $10$ điểm mẫu nằm thẳng hàng tuyệt đối trên đường thẳng $y = 4 + 0.5x$ ($SSE = 0$)!`,
          String.raw`(Thú vị: sang năm 2025–2026 đề 24CLC giữ nguyên 4 tổng kia và chỉnh $\sum y_i^2$ từ $546.25$ lên $560$ để $R^2 = 0.6$.)`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Tính $S_{xx}, S_{yy}, S_{xy}$ và lập phương trình hồi quy',
            formula: String.raw`\begin{aligned}
\bar{x} &= \frac{65}{10} = 6.5, \qquad \bar{y} = \frac{72.5}{10} = 7.25 \\
S_{xx} &= 505 - \frac{65^2}{10} = 505 - 422.5 = 82.5 \\
S_{yy} &= 546.25 - \frac{72.5^2}{10} = 546.25 - 525.625 = 20.625 \\
S_{xy} &= 512.5 - \frac{65 \times 72.5}{10} = 512.5 - 471.25 = 41.25 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{41.25}{82.5} = 0.5, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x} = 7.25 - 0.5(6.5) = 4.0 \\
\hat{y} &= 4 + 0.5x
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '2. Câu (b) & Câu (c) — Dự báo tại $x = 6$ giờ & Hệ số xác định $R^2$',
            formula: String.raw`\begin{aligned}
\hat{y}(6) &= 4 + 0.5 \times 6 = 7.0 \\
SSR &= \hat{\beta}_1 S_{xy} = 0.5 \times 41.25 = 20.625, \qquad SST = S_{yy} = 20.625 \\
R^2 &= \frac{SSR}{SST} = \frac{20.625}{20.625} = 1.0000 \ (100\%)
\end{aligned}`,
            condition: String.raw`Nếu sinh viên ôn thi $6$ giờ, điểm thi dự báo là **$7.0$ điểm**. Với $R^2 = 1$ ($100\%$, $SSE = 0$), mô hình hồi quy tuyến tính giải thích trọn vẹn $100\%$ sự biến thiên của điểm thi theo số giờ ôn thi trên tập mẫu (tương quan tuyến tính dương hoàn hảo $r = +1$).`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $R^2 = 1$ tưởng mình bấm nhầm máy rồi sửa sai lại $S_{yy}$ — thực tế $546.25 - 525.625 = 20.625$ khớp hoàn toàn với $SSR = 20.625$!`,
          String.raw`Nhầm lẫn đặt ngược phương trình hồi quy của $X$ theo $Y$ thay vì $Y$ (điểm thi) theo $X$ (số giờ ôn thi).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề thi thật · CTTA_CNTT_CK_XSTK_2024_2025(Các lớp 23CLC).jpg',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 — CTTA ĐTVT CK1 2025–2026 (24DTV_DKD · MTH00040)
  // =========================================================================
  {
    id: 'mock-MTH00044-2025-2026-dtvt',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật CK1 2025–2026 — Xác suất Thống kê (CTTA ĐTVT · 24DTV)',
    subtitle:
      '4 bài tự luận (90 phút · MTH00040 · 25/12/2025): Xấp xỉ Nhị thức bằng Chuẩn, Bảng tần số phân tổ (KTC tỷ lệ & Kiểm định Student 1–2 mẫu), Kiểm định 2 tỷ lệ một phía, Hồi quy tuyến tính từ bảng 18 điểm',
    yearLabel: 'Đề thi thật · CTTA ĐTVT 24DTV (2025–2026)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`Đề thi kết thúc học phần thật — **Học kỳ I, năm học 2025–2026**, ngày thi **25/12/2025**, lớp **24DTV_DKD** (Mã lưu trữ ` +
        '`CK2526-1 / MTH00040`' +
        String.raw`), nguồn gốc từ ảnh scan ` +
        '`CTTA_ĐTVT_CK_XSTK_2025_2026.jpg`' +
        String.raw`. Thời gian làm bài **90 phút**, **không được phép sử dụng tài liệu**.`,
      String.raw`**Lưu ý minh bạch #1 (Thang điểm):** Bản in đề gốc không ghi điểm lẻ từng câu; hệ thống áp dụng thang điểm chuẩn $10.0$ điểm (` +
        '`Câu 1: 2.0đ · Câu 2: 3.0đ · Câu 3: 2.0đ · Câu 4: 3.0đ`' +
        String.raw`) để sinh viên tự chấm theo rubric.`,
      String.raw`**Lưu ý minh bạch #2 (Thiếu dữ kiện in ở Câu 1):** Bản in đề gốc Câu 1 ghi *"trong mẫu"* nhưng **bị in thiếu cỡ mẫu $n$** (nhiều khả năng giám thị bổ sung miệng trong phòng thi). Đề được chép nguyên văn 100%, lời giải tính chính xác $p = P(X > 53.0) = 0.0228$, đưa công thức tổng quát theo $n$ và giải minh họa đầy đủ tại $n = 500$ (kèm bảng kết quả cho $n \in \{250, 300, 400, 500\}$).`,
      String.raw`Lưu ý các con số viết tay bằng bút mực trên ảnh scan gốc là bài nháp của thí sinh (ví dụ ở Câu 2c thí sinh so nhầm với $1.96$ thay vì $t_{0.975}^{52} = 2.0066$); lời giải bên dưới đã được tính chuẩn xác độc lập bằng Python.`,
    ],
    questions: [
      {
        id: 'mth00044-2526dtvt-q1',
        number: 1,
        section: 'Câu 1 — Phân phối Chuẩn & Xấp xỉ Nhị thức bằng Chuẩn (2.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trở kháng đầu vào $X$ (đơn vị $\text{k}\Omega$) của một loại transistor khuếch đại tần số cao có phân phối Chuẩn với trung bình là $50,0\ \text{k}\Omega$ và độ lệch chuẩn $\sigma = 1,5\ \text{k}\Omega$. Sử dụng xấp xỉ Chuẩn để tìm xác suất có ít nhất $10$ transistor trong mẫu có trở kháng đầu vào lớn hơn $53,0\ \text{k}\Omega$.

*(Ghi chú nguyên bản đề thi: ảnh chụp đề gốc in thiếu cỡ mẫu $n$ ngay sau cụm từ “trong mẫu”. Hãy giải bước 1 tính xác suất $p = P(X > 53.0)$, viết công thức xấp xỉ Chuẩn tổng quát theo $n$, và tính số cụ thể với trường hợp minh họa $n = 500$.)*`,
        rubricSteps: [
          {
            id: 'mth00044-2526dtvt-q1-r1',
            label: String.raw`Chuẩn hóa đúng $Z = \frac{X - 50.0}{1.5}$ và tính chính xác $p = P(X > 53.0) = 1 - \Phi(2.00) = 0.0228$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q1-r2',
            label: String.raw`Nhận diện số transistor thỏa mãn $Y \sim B(n;\; p)$ và nêu điều kiện áp dụng xấp xỉ Chuẩn $np \ge 5 \iff n \ge 220$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q1-r3',
            label: String.raw`Viết chính xác công thức xấp xỉ Chuẩn (có hiệu chỉnh liên tục $9.5$): $P(Y \ge 10) \approx 1 - \Phi\!\left(\frac{9.5 - np}{\sqrt{np(1-p)}}\right)$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q1-r4',
            label: String.raw`Thế số chính xác cho trường hợp minh họa $n = 500$ ($\mu_Y = 11.4$, $\sigma_Y \approx 3.3377$, $z \approx -0.57$) ra $P(Y \ge 10) \approx 0.7157$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bước 1 (hoàn toàn xác định từ đề gốc): Xác suất để $1$ transistor bất kỳ có trở kháng đầu vào lớn hơn $53.0\ \text{k}\Omega$ là $p = P(X > 53.0) = 1 - \Phi\!\left(\frac{53.0 - 50.0}{1.5}\right) = 1 - \Phi(2.00) = 0.0228$.`,
          String.raw`Bước 2: Chọn ngẫu nhiên mẫu gồm $n$ transistor độc lập, gọi $Y$ là số transistor có $X > 53.0\ \text{k}\Omega \implies Y \sim B(n;\; p = 0.0228)$.`,
          String.raw`Điều kiện xấp xỉ Nhị thức bằng Chuẩn là $np \ge 5$ và $n(1 - p) \ge 5$, tức $n \ge \lceil 5 / 0.0228 \rceil = 220$.`,
          String.raw`Áp dụng hiệu chỉnh liên tục chuẩn HCMUS cho biến cố $Y \ge 10 \iff Y_c \ge 9.5$ để thiết lập công thức tổng quát theo $n$ và tính số minh họa.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tính xác suất $p = P(X > 53.0)$ cho một transistor',
            formula: String.raw`\begin{aligned}
X &\sim \mathcal{N}(50.0;\; 1.5^2) \\
p &= P(X > 53.0) = P\!\left(Z > \frac{53.0 - 50.0}{1.5}\right) = 1 - \Phi(2.00) = 1 - 0.9772 = 0.0228
\end{aligned}`,
            condition: String.raw`Tra Bảng C.1: $\Phi(2.00) = 0.9772$ (giá trị chính xác $p = 0.022750$).`,
          },
          {
            type: 'formula',
            title: '2. Công thức xấp xỉ Chuẩn tổng quát theo cỡ mẫu $n$ (có hiệu chỉnh liên tục)',
            formula: String.raw`\begin{aligned}
Y &\sim B(n;\; p = 0.0228), \qquad \mu_Y = 0.0228n, \qquad \sigma_Y = \sqrt{0.0228 \times 0.9772\,n} \approx 0.149265\sqrt{n} \\
P(Y \ge 10) &\approx P(Y_c \ge 9.5) = 1 - \Phi\!\left(\frac{9.5 - 0.0228n}{0.149265\sqrt{n}}\right) \qquad (n \ge 220 \text{ so that } np \ge 5)
\end{aligned}`,
            condition: String.raw`Ví dụ minh họa với **$n = 500$**: $\mu_Y = 11.40$, $\sigma_Y = \sqrt{500 \times 0.0228 \times 0.9772} \approx 3.3377$, $z = \frac{9.5 - 11.40}{3.3377} \approx -0.5693 \approx -0.57 \implies P(Y \ge 10) \approx 1 - \Phi(-0.57) = \Phi(0.57) = 0.7157$ (không hiệu chỉnh liên tục: $0.6628$).`,
          },
          {
            type: 'table',
            title: '3. Bảng đối chiếu nhanh kết quả theo một số cỡ mẫu $n$ phổ biến (với $p = 0.0228$)',
            headers: [
              'Cỡ mẫu $n$',
              String.raw`$\mu_Y = np$`,
              String.raw`$\sigma_Y$`,
              String.raw`$P(Y \ge 10)$ có hiệu chỉnh ($9.5$)`,
              String.raw`$P(Y \ge 10)$ không hiệu chỉnh ($10$)`,
            ],
            rows: [
              ['$250$', '$5.70$', '$2.3601$', String.raw`$1 - \Phi(1.61) = 0.0537$`, String.raw`$1 - \Phi(1.82) = 0.0344$`],
              ['$300$', '$6.84$', '$2.5854$', String.raw`$1 - \Phi(1.03) = 0.1515$`, String.raw`$1 - \Phi(1.22) = 0.1112$`],
              ['$400$', '$9.12$', '$2.9853$', String.raw`$1 - \Phi(0.13) = 0.4483$`, String.raw`$1 - \Phi(0.29) = 0.3859$`],
              ['$500$', '$11.40$', '$3.3377$', String.raw`$\Phi(0.57) = 0.7157$`, String.raw`$\Phi(0.42) = 0.6628$`],
            ],
          },
        ],
        pitfalls: [
          String.raw`Trong phòng thi, nếu gặp đề thiếu tham số như cỡ mẫu $n$, phải hỏi ngay giám thị để nhận đính chính chính thức (tuyệt đối không tự ý bịa ngầm $n$ mà không ghi chú).`,
          String.raw`Nhầm $p = \Phi(2.00) = 0.9772$ thay vì $1 - \Phi(2.00) = 0.0228$ cho biến cố $X > 53.0$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_CK_XSTK_2025_2026.jpg (bản in gốc Câu 1 thiếu cỡ mẫu n)',
      },
      {
        id: 'mth00044-2526dtvt-q2',
        number: 2,
        section: 'Câu 2 — Thống kê mẫu phân tổ, KTC tỷ lệ & Kiểm định Student 1–2 mẫu (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Số phút trễ của các chuyến bay tại sân bay ở thành phố A được liệt kê trong bảng bên dưới. Giả sử số phút trễ $X$ có phân phối chuẩn.
(a) Hãy ước lượng tỉ lệ chuyến bay trễ hơn $30$ phút với độ tin cậy $97\%$.
(b) Có thông tin cho rằng: thời gian trễ trung bình của các chuyến bay là $28,5$ phút. Với mức ý nghĩa $1\%$, hãy cho kết luận về ý kiến đó.
(c) Tại một thành phố khác, khảo sát $25$ chuyến bay thì thấy thời gian trễ trung bình là $27$ phút và độ lệch tiêu chuẩn $15$ phút. Giả sử độ lệch tiêu chuẩn về số phút trễ của các chuyến bay tại hai thành phố là như nhau. Với mức ý nghĩa $5\%$, hãy so sánh về thời gian trễ trung bình của các chuyến bay tại hai thành phố này.`,
        promptTable: {
          headers: [
            'Số phút trễ $X$',
            '$0 - 10$',
            '$10 - 20$',
            '$20 - 30$',
            '$30 - 40$',
            '$40 - 50$',
            '$50 - 60$',
          ],
          rows: [['Số chuyến', '$8$', '$7$', '$5$', '$3$', '$4$', '$2$']],
        },
        rubricSteps: [
          {
            id: 'mth00044-2526dtvt-q2-r1',
            label: String.raw`Quy đổi đúng đại diện lớp $c_i \in \{5, 15, 25, 35, 45, 55\}$, tính đúng $n_1 = 29$, $\bar{x}_1 = \frac{665}{29} \approx 22.9310$, $s_1^2 \approx 266.9951$ ($s_1 \approx 16.3400$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q2-r2',
            label: String.raw`Câu (a): Xác định đúng $k = 3 + 4 + 2 = 9$ chuyến trễ $> 30$ phút ($\hat{p} = \frac{9}{29} \approx 0.3103$), tra $z_{0.985} = 2.17$ và tính KTC $97\%$: $[0.1239;\; 0.4968]$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q2-r3',
            label: String.raw`Câu (b): Đặt $H_0: \mu_1 = 28.5$, $H_1: \mu_1 \neq 28.5$, dùng Student-$t$ ($df = 28$) tính đúng $t_0 \approx -1.8354$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q2-r4',
            label: String.raw`Câu (b): Tra đúng $t_{0.995}^{28} = 2.7633$, so sánh $|t_0| = 1.8354 < 2.7633$ và kết luận **chưa đủ cơ sở bác bỏ ý kiến** ($\alpha = 1\%$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q2-r5',
            label: String.raw`Câu (c): Đặt $H_0: \mu_1 = \mu_2$, $H_1: \mu_1 \neq \mu_2$, tính đúng $df = 52$, $s_p^2 \approx 247.6127$ ($s_p \approx 15.7357$) và $t_0 \approx -0.9475$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q2-r6',
            label: String.raw`Câu (c): So sánh $|t_0| = 0.9475 < t_{0.975}^{52} \approx 2.0066$ (nằm giữa $t_{0.975}^{40}=2.0211$ và $t_{0.975}^{60}=2.0003$) và kết luận **chưa có sự khác biệt đáng kể**`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Với dữ liệu phân tổ, thay mỗi khoảng $[a_i, b_i]$ bằng **giá trị đại diện (trung điểm)** $c_i = \frac{a_i + b_i}{2} \in \{5, 15, 25, 35, 45, 55\}$ rồi tính $n_1 = \sum n_i = 29$, $\bar{x}_1$ và phương sai mẫu hiệu chỉnh $s_1^2$ (CHIA CHO $n_1 - 1 = 28$!).`,
          String.raw`Câu (a): Số chuyến bay trễ hơn $30$ phút gồm $3$ lớp cuối ($30-40, 40-50, 50-60$): $k = 3 + 4 + 2 = 9$ chuyến. Độ tin cậy $97\% \implies z_{0.985} = 2.17$ (tra Bảng C.1 đúng chẵn!).`,
          String.raw`Câu (b): $n_1 = 29 \le 30$, tổng thể chuẩn, chưa biết $\sigma \implies$ bắt buộc dùng **Student-$t$** với $df = n_1 - 1 = 28$ và kiểm định hai phía ở $\alpha = 0.01$ ($t_{0.995}^{28} = 2.7633$).`,
          String.raw`Câu (c): Hai mẫu nhỏ ($n_1 = 29, n_2 = 25$), giả sử $\sigma_1 = \sigma_2 \implies$ dùng **Pooled Student-$t$** với $df = 29 + 25 - 2 = 52$. Trên Bảng A.4 không có hàng $52$, nhưng $t_{0.975}^{60} = 2.0003 < t_{0.975}^{52} < 2.0211 = t_{0.975}^{40}$ (chính xác $2.0066$), nên chỉ cần $|t_0| = 0.9475 < 2.0003$ là kết luận hoàn toàn chặt chẽ!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tính các đặc trưng mẫu từ bảng phân tổ thành phố A',
            formula: String.raw`\begin{aligned}
n_1 &= 8 + 7 + 5 + 3 + 4 + 2 = 29 \\
\sum n_i c_i &= 8(5) + 7(15) + 5(25) + 3(35) + 4(45) + 2(55) = 665 \\
\sum n_i c_i^2 &= 8(5^2) + 7(15^2) + 5(25^2) + 3(35^2) + 4(45^2) + 2(55^2) = 22725 \\
\bar{x}_1 &= \frac{665}{29} \approx 22.9310\ \text{min} \\
s_1^2 &= \frac{1}{29 - 1}\left(22725 - \frac{665^2}{29}\right) = \frac{7475.8621}{28} \approx 266.9951 \implies s_1 \approx 16.3400\ \text{min}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '2. Câu (a) — Ước lượng khoảng tin cậy 97% cho tỉ lệ chuyến bay trễ hơn 30 phút',
            formula: String.raw`\begin{aligned}
\hat{p} &= \frac{3 + 4 + 2}{29} = \frac{9}{29} \approx 0.3103, \qquad z_{1 - 0.03/2} = z_{0.985} = 2.17 \\
\varepsilon &= 2.17\sqrt{\frac{\hat{p}(1 - \hat{p})}{29}} = 2.17\sqrt{\frac{(9/29)(20/29)}{29}} = 2.17 \times 0.085909 \approx 0.1864 \\
\text{CI}_{97\%}(p) &= [\hat{p} - \varepsilon;\; \hat{p} + \varepsilon] = [0.310345 - 0.186423;\; 0.310345 + 0.186423] \approx [0.1239;\; 0.4968]
\end{aligned}`,
            condition: String.raw`Tỉ lệ chuyến bay trễ hơn $30$ phút nằm trong khoảng $[12.39\%;\; 49.68\%]$ với độ tin cậy $97\%$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Kiểm định thời gian trễ trung bình bằng 28.5 phút ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 = 28.5 \qquad \text{vs.} \qquad H_1 : \mu_1 \neq 28.5 \qquad (\alpha = 0.01,\; df = 28) \\
t_0 &= \frac{\bar{x}_1 - 28.5}{s_1 / \sqrt{n_1}} = \frac{22.9310 - 28.5}{16.3400 / \sqrt{29}} = \frac{-5.5690}{3.0343} \approx -1.8354 \\
t_{1 - \alpha/2}^{28} &= t_{0.995}^{28} = 2.7633 \quad (\text{Table A.4})
\end{aligned}`,
            condition: String.raw`Vì $|t_0| = 1.8354 < 2.7633$ (giá trị $p \approx 0.0771 > 0.01$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, thông tin thời gian trễ trung bình là $28.5$ phút vẫn có thể chấp nhận được.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (c) — So sánh thời gian trễ trung bình giữa hai thành phố ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 = \mu_2 \qquad \text{vs.} \qquad H_1 : \mu_1 \neq \mu_2 \qquad (\alpha = 0.05,\; \sigma_1 = \sigma_2) \\
df &= n_1 + n_2 - 2 = 29 + 25 - 2 = 52 \\
s_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{28(266.9951) + 24(15^2)}{52} = \frac{7475.8621 + 5400}{52} \approx 247.6127 \\
s_p &= \sqrt{247.6127} \approx 15.7357 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} = \frac{22.9310 - 27}{15.7357\sqrt{\dfrac{1}{29} + \dfrac{1}{25}}} = \frac{-4.0690}{4.2945} \approx -0.9475 \\
t_{0.975}^{60} &= 2.0003 < t_{0.975}^{52} \approx 2.0066 < 2.0211 = t_{0.975}^{40}
\end{aligned}`,
            condition: String.raw`Vì $|t_0| = 0.9475 < 2.0066$ (giá trị $p \approx 0.3478 > 0.05$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, chưa có bằng chứng về sự khác biệt thời gian trễ trung bình giữa hai thành phố.`,
          },
        ],
        pitfalls: [
          String.raw`Bấm máy chế độ ` +
            '`STAT`' +
            String.raw` lấy nhầm độ lệch chuẩn tổng thể $\sigma_x$ (chia cho $n = 29$) thay vì độ lệch chuẩn mẫu hiệu chỉnh $s_x$ (chia cho $n - 1 = 28$).`,
          String.raw`Ở câu (c), dùng nhầm $z_{0.975} = 1.96$ thay vì phân vị Student $t_{0.975}^{52} \approx 2.0066$ (như thí sinh ghi tay trên bản scan gốc) khi cả hai cỡ mẫu đều $\le 30$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_CK_XSTK_2025_2026.jpg',
      },
      {
        id: 'mth00044-2526dtvt-q3',
        number: 3,
        section: 'Câu 3 — Kiểm định so sánh hai tỷ lệ một phía (2.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trước năm $2020$, phỏng vấn ngẫu nhiên $900$ người thì có $45$ người trả lời là chọn xe buýt để di chuyển. Sau năm $2020$, nhiều xe buýt được cải tiến về hệ thống máy lạnh, phong cách phục vụ,... Phỏng vấn ngẫu nhiên $1200$ người thì có $100$ người trả lời là chọn xe buýt để di chuyển. Dựa vào số liệu trên, hãy kiểm định xem việc cải tiến có hiệu quả không? Sử dụng mức ý nghĩa $2\%$.`,
        rubricSteps: [
          {
            id: 'mth00044-2526dtvt-q3-r1',
            label: String.raw`Tính đúng $\hat{p}_1 = \frac{45}{900} = 0.05$, $\hat{p}_2 = \frac{100}{1200} \approx 0.0833$ và đặt đúng cặp giả thuyết một phía $H_0: p_1 = p_2$ (hoặc $p_1 \ge p_2$), $H_1: p_1 < p_2$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q3-r2',
            label: String.raw`Tính đúng tỷ lệ gộp $\hat{p} = \frac{45 + 100}{900 + 1200} = \frac{145}{2100} \approx 0.06905$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q3-r3',
            label: String.raw`Tính chính xác giá trị thống kê kiểm định $z_0 \approx -2.9816$ (hoặc $+2.9816$ nếu đặt $\hat{p}_2 - \hat{p}_1$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q3-r4',
            label: String.raw`Xác định đúng $W_{0.02} = (-\infty;\; -2.0537)$ (tra bảng $-2.05$), so sánh $z_0 = -2.9816 \in W_{0.02}$ (hoặc $p \approx 0.0014 < 0.02$) và kết luận **việc cải tiến có hiệu quả**`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Gọi $p_1$ là tỷ lệ người chọn xe buýt trước năm $2020$, $p_2$ là tỷ lệ sau năm $2020$. “Việc cải tiến có hiệu quả” nghĩa là tỷ lệ người chọn xe buýt **tăng lên** sau cải tiến ($p_2 > p_1$, tương đương $p_1 < p_2$).`,
          String.raw`Do đó đây là kiểm định **một phía**! Nếu tính $z_0$ theo $\hat{p}_1 - \hat{p}_2$, đối thuyết là $H_1: p_1 < p_2$ (một phía trái, $W_{0.02} = (-\infty;\; -z_{0.98})$).`,
          String.raw`Mức ý nghĩa $\alpha = 0.02$ một phía $\implies$ tra $1 - \alpha = 0.98$ (KHÔNG chia đôi $\alpha$!) để lấy $z_{0.98} \approx 2.0537$ (Bảng C.1 lấy $2.05$).`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: '1. Đặt giả thuyết và tính các tỷ lệ mẫu',
            content: String.raw`Gọi $p_1, p_2$ lần lượt là tỷ lệ người chọn xe buýt để di chuyển trước và sau năm $2020$. Để kiểm định xem việc cải tiến có hiệu quả (làm tăng tỷ lệ chọn xe buýt) hay không, ta kiểm định cặp giả thuyết một phía:
$$H_0 : p_1 = p_2 \quad (\text{or } p_1 \ge p_2) \qquad \text{vs.} \qquad H_1 : p_1 < p_2 \qquad (\alpha = 0.02)$$`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tính tỷ lệ gộp $\hat{p}$, thống kê $z_0$, miền bác bỏ & $p$-giá trị`,
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{45}{900} = 0.0500, \qquad \hat{p}_2 = \frac{100}{1200} = \frac{1}{12} \approx 0.0833 \\
\hat{p} &= \frac{45 + 100}{900 + 1200} = \frac{145}{2100} = \frac{29}{420} \approx 0.06905 \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{900} + \dfrac{1}{1200}\right)}} = \frac{0.05 - 0.083333}{\sqrt{\dfrac{29}{420}\cdot\dfrac{391}{420}\left(\dfrac{1}{900} + \dfrac{1}{1200}\right)}} = \frac{-0.033333}{0.011180} \approx -2.9816 \\
W_{0.02} &= (-\infty;\; -z_{0.98}) = (-\infty;\; -2.0537) \qquad (\text{Table C.1: } -2.05) \\
p\text{-value} &= \Phi(-2.9816) \approx 1 - \Phi(2.98) = 1 - 0.9986 = 0.0014
\end{aligned}`,
            condition: String.raw`Vì $z_0 = -2.9816 < -2.0537$ (tức $z_0 \in W_{0.02}$, đồng thời $p\text{-value} = 0.0014 < 0.02$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $2\%$, có đủ bằng chứng thống kê kết luận **việc cải tiến xe buýt có hiệu quả** (làm tăng tỷ lệ người chọn đi xe buýt).`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm kiểm định hai phía ($H_1: p_1 \neq p_2$) thay vì một phía ($H_1: p_1 < p_2$) cho câu hỏi “việc cải tiến **có hiệu quả** không?”.`,
          String.raw`Làm tròn thô $\hat{p}_2 \approx 0.08$ hoặc $\hat{p} \approx 0.07$ quá sớm khiến $z_0$ lệch đáng kể khỏi giá trị chuẩn $-2.9816$ (hãy giữ phân số hoặc ít nhất 4–5 chữ số ở bước trung gian!).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_CK_XSTK_2025_2026.jpg',
      },
      {
        id: 'mth00044-2526dtvt-q4',
        number: 4,
        section: 'Câu 4 — Tương quan & Hồi quy tuyến tính đơn từ bảng dữ liệu (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Khối lượng của một hợp chất hóa học $y$ hòa tan trong $100$ gram nước ở các nhiệt độ khác nhau $x$ được ghi lại trong bảng bên dưới ($n = 18$ quan sát).
(a) Tính hệ số tương quan mẫu. Giải thích ý nghĩa.
(b) Tìm phương trình hồi quy tuyến tính đơn biểu diễn mối liên hệ của $y$ theo $x$. Giải thích ý nghĩa của hệ số góc.
(c) Ước lượng khối lượng của hợp chất hóa học sẽ hòa tan trong $100$ gram nước ở $50^\circ\text{C}$.
(d) Tính hệ số xác định $R^2$ và giải thích ý nghĩa.`,
        promptTable: {
          headers: [
            String.raw`$x\ (^\circ\text{C})$`,
            '$0$',
            '$0$',
            '$0$',
            '$15$',
            '$15$',
            '$15$',
            '$30$',
            '$30$',
            '$30$',
            '$45$',
            '$45$',
            '$45$',
            '$60$',
            '$60$',
            '$60$',
            '$75$',
            '$75$',
            '$75$',
          ],
          rows: [
            [
              '$y$',
              '$8$',
              '$6$',
              '$8$',
              '$12$',
              '$10$',
              '$14$',
              '$25$',
              '$21$',
              '$24$',
              '$31$',
              '$33$',
              '$28$',
              '$44$',
              '$39$',
              '$42$',
              '$48$',
              '$51$',
              '$44$',
            ],
          ],
        },
        rubricSteps: [
          {
            id: 'mth00044-2526dtvt-q4-r1',
            label: String.raw`Tính đúng $6$ tổng cơ bản ($n = 18$, $\sum x = 675$, $\sum x^2 = 37125$, $\sum y = 488$, $\sum y^2 = 17142$, $\sum xy = 25005$) và $S_{xx} = 11812.5$, $S_{yy} \approx 3911.7778$, $S_{xy} = 6705$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q4-r2',
            label: String.raw`Câu (a): Tính chính xác $r \approx 0.9864$ và giải thích mối tương quan tuyến tính dương rất chặt giữa nhiệt độ và khối lượng hòa tan`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q4-r3',
            label: String.raw`Câu (b): Tính đúng $\hat{\beta}_1 = \frac{298}{525} \approx 0.5676$, $\hat{\beta}_0 \approx 5.8254$ và viết phương trình $\hat{y} = 5.8254 + 0.5676x$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q4-r4',
            label: String.raw`Câu (b): Giải thích đúng ý nghĩa hệ số góc: khi nhiệt độ nước tăng thêm $1^\circ\text{C}$, khối lượng hợp chất hòa tan tăng trung bình khoảng $0.5676\ \text{g}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q4-r5',
            label: String.raw`Câu (c): Thay $x = 50$ tính chính xác khối lượng hòa tan dự báo $\hat{y}(50) \approx 34.2063\ \text{g}$ (nếu dùng $\hat{\beta}_0 = 5.8261, \hat{\beta}_1 = 0.5676$ ra $34.2061\ \text{g}$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2526dtvt-q4-r6',
            label: String.raw`Câu (d): Tính đúng $R^2 \approx 0.9729$ ($97.29\%$; theo $0.9864^2 \approx 0.9730$) và giải thích mô hình giải thích $97.29\%$ sự biến thiên của $y$ theo $x$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Mẹo bấm máy siêu nhanh và tránh sót cặp cho bảng có $6$ mức nhiệt độ lặp $3$ lần: gom nhóm tổng $y$ theo từng mức $x$ trước! Cụ thể: $x=0 \to 22$; $x=15 \to 36$; $x=30 \to 70$; $x=45 \to 92$; $x=60 \to 125$; $x=75 \to 143$. Cộng $6$ số đó ra ngay $\sum y = 488$ và $\sum xy = 0(22) + 15(36) + 30(70) + 45(92) + 60(125) + 75(143) = 25005$!`,
          String.raw`Sau khi có $S_{xx}, S_{yy}, S_{xy}$, mọi câu (a), (b), (c), (d) đều thế trực tiếp công thức Trang 46.`,
          String.raw`Chú ý giữ phân số $\hat{\beta}_1 = \frac{298}{525}$ khi tính $\hat{\beta}_0$ và $\hat{y}(50)$ để không bị sai số tích lũy ở chữ số thập phân thứ 4.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tổng hợp 6 đại lượng cơ bản ($n = 18$) và tính $S_{xx}, S_{yy}, S_{xy}$',
            formula: String.raw`\begin{aligned}
n &= 18,\quad \sum_{i=1}^{18} x_i = 675,\quad \sum_{i=1}^{18} x_i^2 = 37125 \\
\sum_{i=1}^{18} y_i &= 488,\quad \sum_{i=1}^{18} y_i^2 = 17142,\quad \sum_{i=1}^{18} x_i y_i = 25005 \\
\bar{x} &= \frac{675}{18} = 37.5, \qquad \bar{y} = \frac{488}{18} = \frac{244}{9} \approx 27.1111 \\
S_{xx} &= 37125 - \frac{675^2}{18} = 37125 - 25312.5 = 11812.5 \\
S_{yy} &= 17142 - \frac{488^2}{18} = 17142 - 13230.2222 = 3911.7778 \\
S_{xy} &= 25005 - \frac{675 \times 488}{18} = 25005 - 18300 = 6705
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '2. Câu (a) — Hệ số tương quan mẫu $r$ & Ý nghĩa',
            formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{6705}{\sqrt{11812.5 \times 3911.7778}} \approx \frac{6705}{6797.6375} \approx 0.9864`,
            condition: String.raw`Vì $r \approx 0.9864$ rất gần $+1$, giữa nhiệt độ nước $x$ và khối lượng hợp chất hòa tan $y$ có **mối tương quan tuyến tính dương rất mạnh** (nhiệt độ càng cao, khối lượng hòa tan càng lớn).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) & Câu (c) — Phương trình hồi quy tuyến tính & Dự báo tại $x = 50^\circ\text{C}$`,
            formula: String.raw`\begin{aligned}
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{6705}{11812.5} = \frac{298}{525} \approx 0.5676 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1\bar{x} = \frac{244}{9} - \frac{298}{525}\times 37.5 = \frac{244}{9} - \frac{149}{7} = \frac{367}{63} \approx 5.8254 \\
\hat{y} &= 5.8254 + 0.5676x \\
\hat{y}(50) &= \frac{367}{63} + \frac{298}{525}\times 50 \approx 34.2063\ \text{g}
\end{aligned}`,
            condition: String.raw`**Ý nghĩa hệ số góc $\hat{\beta}_1 \approx 0.5676$:** trong phạm vi khảo sát $0^\circ\text{C} - 75^\circ\text{C}$, khi nhiệt độ nước tăng thêm $1^\circ\text{C}$ thì khối lượng hợp chất hòa tan trong $100\ \text{g}$ nước tăng trung bình khoảng **$0.5676\ \text{g}$**. Tại $50^\circ\text{C}$, khối lượng hòa tan dự báo khoảng **$34.2063\ \text{g}$** (nếu thế số làm tròn $\hat{\beta}_1 = 0.5676$ vào $\hat{\beta}_0$ sẽ ra $\hat{\beta}_0 = 5.8261$ và $\hat{y}(50) = 34.2061\ \text{g}$).`,
          },
          {
            type: 'formula',
            title: '4. Câu (d) — Hệ số xác định $R^2$ & Giải thích ý nghĩa',
            formula: String.raw`R^2 = \frac{S_{xy}^2}{S_{xx} S_{yy}} = \frac{6705^2}{11812.5 \times 3911.7778} \approx 0.9729 \ (97.29\%)`,
            condition: String.raw`Khoảng **$97.29\%$ sự biến thiên** của khối lượng hợp chất hòa tan $y$ được giải thích bởi mô hình hồi quy tuyến tính theo nhiệt độ $x$ (chỉ $2.71\%$ do sai số ngẫu nhiên/yếu tố khác) $\implies$ mô hình hồi quy phù hợp **rất tốt** với dữ liệu thực nghiệm. (Nếu bình phương giá trị làm tròn $r = 0.9864$ sẽ ra $0.9730$.)`,
          },
        ],
        pitfalls: [
          String.raw`Nhập thiếu $1$ trong $18$ cặp $(x_i, y_i)$ vào máy tính Casio (đặc biệt dễ nhầm các giá trị $x$ lặp lại $3$ lần) — luôn kiểm tra lại $n = 18$ và $\sum x_i = 675$ ngay sau khi nhập!`,
          String.raw`Chỉ viết con số $r, \hat{\beta}_1, R^2$ mà quên viết câu **giải thích ý nghĩa** theo yêu cầu rõ ràng của các câu (a), (b), (d).`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_CK_XSTK_2025_2026.jpg',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 — CTTA ĐTVT Ca 2 CK1 2021–2022 (cô Nguyễn Thị Hồng Nhung · MTH00040)
  // =========================================================================
  {
    id: 'mock-MTH00044-2021-2022-dtvt',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật CK1 2021–2022 — Xác suất Thống kê (CTTA ĐTVT · Ca 2)',
    subtitle:
      'Đề hỗn hợp 15 câu trắc nghiệm + 1 bài tự luận 4 ý tham số hóa (90 phút · MTH00040 · 27/12/2021 · Được dùng tài liệu giấy · Kèm Bảng C.1 & A.4)',
    yearLabel: 'Đề thi thật · CTTA ĐTVT Ca 2 (2021–2022)',
    format: 'mixed',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`Đề thi kết thúc học phần thật — **Học kỳ 1, năm học 2021–2022**, ngày thi **27/12/2021**, **Ca 2 ngành ĐTVT** (cô Nguyễn Thị Hồng Nhung, Mã lưu trữ ` +
        '`CK21221 / MTH00040`' +
        String.raw`), nguồn gốc từ file PDF 5 trang ` +
        '`CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf`' +
        String.raw` (Trang 1–3 đề thi; Trang 4 Bảng C.1 $\Phi(z)$; Trang 5 Bảng A.4 $t_q^\nu$). Thời gian **90 phút**, **được phép sử dụng tài liệu giấy**.`,
      String.raw`**Lưu ý minh bạch #1 (Thang điểm):** File PDF gốc không in phân bố điểm từng phần; hệ thống áp dụng thang điểm chuẩn đề hỗn hợp HCMUS: **15 câu Trắc nghiệm (` +
        '`0.4đ × 15 = 6.0đ`' +
        String.raw`) + 1 bài Tự luận 4 ý (` +
        '`1.0đ × 4 = 4.0đ`' +
        String.raw`) = ` +
        '`10.0đ`' +
        String.raw`**.`,
      String.raw`**Lưu ý minh bạch #2 (Đặc điểm bản PDF gốc):** Bản in gốc ghi tiêu đề phần tự luận là **“Phần III: Tự luận”** (bỏ trống nhãn Phần II) và tại **Câu 14** có lỗi in trùng nguyên văn nội dung phương án B và D (đều chép nguyên văn và ghi chú rõ tại Câu 14 để tránh mất điểm oan khi chấm tự động).`,
      String.raw`**Lưu ý minh bạch #3 (Bài Tự luận tham số hóa):** Câu 16 sử dụng $3$ tham số cá nhân hóa ($a$ = tháng sinh, $m$ = ngày sinh, $n$ = chữ số cuối MSSV). Lời giải cung cấp đầy đủ **công thức tổng quát theo $(a, m, n)$** và giải mẫu trọn vẹn được kiểm chứng bằng Python tại bộ số tiêu chuẩn $(a = 5,\; m = 15,\; n = 5 \implies N_1 = 120)$.`,
    ],
    questions: [
      {
        id: 'mth00044-2122dtvt-q1',
        number: 1,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trong các đặc trưng (thống kê) mẫu bên dưới, đặc trưng nào không chịu ảnh hưởng bởi các giá trị ngoại lai (outliers)?`,
        options: [
          { label: 'A', text: 'Trung bình.', isCorrect: false },
          { label: 'B', text: 'Phương sai', isCorrect: false },
          { label: 'C', text: 'Trung vị', isCorrect: true },
          { label: 'D', text: 'Miền dữ liệu.', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Nhớ lại tính bền vững (robustness) với giá trị ngoại lai (outliers) trong Thống kê mô tả Chương 4.`,
          String.raw`Trung bình ($\bar{x}$), phương sai ($s^2$) dùng toàn bộ giá trị quan trắc; miền dữ liệu ($R = \max - \min$) phụ thuộc trực tiếp vào hai cực trị lớn nhất và nhỏ nhất $\implies$ cả $3$ đều bị kéo lệch mạnh bởi ngoại lai.`,
          String.raw`Chỉ có **trung vị** (median — phần tử đứng giữa sau khi sắp xếp) không bị ảnh hưởng bởi ngoại lai ở hai đầu mút.`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: 'Đáp án đúng: C — Trung vị',
            content: String.raw`**Trung vị (Median)** chỉ phụ thuộc vào vị trí thứ tự ở giữa dãy dữ liệu đã sắp xếp nên **không chịu ảnh hưởng bởi các giá trị ngoại lai (outliers)**. Ngược lại, trung bình cộng, phương sai và miền dữ liệu ($\max - \min$) đều bị biến động rất mạnh khi xuất hiện giá trị cực lớn hoặc cực nhỏ.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm lẫn chọn Miền dữ liệu (Range) — thực tế Range $= \max - \min$ là đặc trưng **nhạy cảm nhất** với ngoại lai!`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1)',
      },
      {
        id: 'mth00044-2122dtvt-q2',
        number: 2,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Chiều cao trung bình của $100$ sinh viên khoa Toán là $1.65\text{m}$; chiều cao trung bình của $500$ sinh viên khoa Công nghệ thông tin là $1.675\text{m}$. Chiều cao trung bình của $600$ sinh viên được đề cập ở trên là:`,
        options: [
          { label: 'A', text: '$1.677$', isCorrect: false },
          { label: 'B', text: '$1.661$', isCorrect: false },
          { label: 'C', text: '$1.671$', isCorrect: true },
          { label: 'D', text: '$1.6181$', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Hai nhóm có cỡ mẫu khác nhau ($n_1 = 100, n_2 = 500$), nên phải tính **trung bình gộp có trọng số**: $\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$.`,
          String.raw`Ước lượng nhanh: vì nhóm $500$ sinh viên đông gấp $5$ lần nên kết quả phải lệch gần về phía $1.675$ hơn là $1.65$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đáp án đúng: C — $1.671$',
            formula: String.raw`\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2} = \frac{100 \times 1.65 + 500 \times 1.675}{100 + 500} = \frac{165 + 837.5}{600} = \frac{1002.5}{600} \approx 1.6708 \approx 1.671\ \text{m}`,
          },
        ],
        pitfalls: [
          String.raw`Cộng trung bình giản đơn $\frac{1.65 + 1.675}{2} = 1.6625$ mà bỏ qua trọng số cỡ mẫu $100$ và $500$.`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1)',
      },
      {
        id: 'mth00044-2122dtvt-q3',
        number: 3,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Cho bộ dữ liệu như sau: $53,\; 32,\; 45,\; 80,\; 28,\; 49,\; 70$.`,
        options: [
          { label: 'A', text: 'Trung bình mẫu nhỏ hơn trung vị mẫu.', isCorrect: false },
          { label: 'B', text: 'Trung bình mẫu bằng trung vị mẫu.', isCorrect: false },
          { label: 'C', text: 'Trung bình mẫu lớn hơn trung vị mẫu.', isCorrect: true },
          { label: 'D', text: 'Trung bình mẫu không thể so sánh với trung vị mẫu.', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Sắp xếp dãy $n = 7$ số theo thứ tự tăng dần để đọc trung vị (phần tử thứ $4$).`,
          String.raw`Tính trung bình mẫu $\bar{x} = \frac{1}{7}\sum x_i$ rồi so sánh trực tiếp với trung vị.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đáp án đúng: C — Trung bình mẫu lớn hơn trung vị mẫu',
            formula: String.raw`\begin{aligned}
\text{Sorted: } &\quad 28,\; 32,\; 45,\; \mathbf{49},\; 53,\; 70,\; 80 \implies \text{Median} = 49 \\
\bar{x} &= \frac{28 + 32 + 45 + 49 + 53 + 70 + 80}{7} = \frac{357}{7} = 51 > 49
\end{aligned}`,
            condition: String.raw`Vì $\bar{x} = 51 > \text{Median} = 49$, trung bình mẫu lớn hơn trung vị mẫu $\implies$ chọn **C**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên sắp xếp dãy số trước khi tìm trung vị rồi chọn nhầm phần tử thứ $4$ của dãy gốc ($80$).`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1)',
      },
      {
        id: 'mth00044-2122dtvt-q4',
        number: 4,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Thời gian (năm) để tốt nghiệp đại học của sinh viên nam và nữ trong ngành ĐTVT của một trường đại học cần được so sánh. Chọn ngẫu nhiên $100$ nam và $100$ nữ theo ngành ĐTVT của trường. Giả thuyết thống kê được phát biểu cho trường hợp này là:`,
        options: [
          { label: 'A', text: '$H_0 : p = p_0$', isCorrect: false },
          { label: 'B', text: String.raw`$H_0 : \mu = \mu_0$`, isCorrect: false },
          { label: 'C', text: String.raw`$H_0 : \mu_1 = \mu_2$`, isCorrect: true },
          { label: 'D', text: '$H_0 : p_1 = p_2$', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Phân loại biến nghiên cứu: “Thời gian (năm) để tốt nghiệp” là biến **định lượng** (liên tục/số đo) $\implies$ tham số cần so sánh là **kỳ vọng $\mu$** (chứ không phải tỷ lệ $p$).`,
          String.raw`So sánh giữa **2 tổng thể** (sinh viên nam và sinh viên nữ) $\implies$ giả thuyết không so sánh $2$ trung bình: $H_0: \mu_1 = \mu_2$.`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: String.raw`Đáp án đúng: C — $H_0 : \mu_1 = \mu_2$`,
            content: String.raw`Thời gian tốt nghiệp (tính bằng năm) là biến định lượng, và bài toán so sánh giá trị trung bình của **hai nhóm độc lập** (nam và nữ ngành ĐTVT). Do đó giả thuyết không là $H_0 : \mu_1 = \mu_2$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm sang so sánh hai tỷ lệ $H_0: p_1 = p_2$ do thấy hai cỡ mẫu $100$ nam và $100$ nữ.`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1)',
      },
      {
        id: 'mth00044-2122dtvt-q5',
        number: 5,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trung bình mẫu thì`,
        options: [
          { label: 'A', text: 'Luôn bằng trung bình tổng thể.', isCorrect: false },
          { label: 'B', text: 'Được tính bằng tổng các quan trắc chia cho cỡ mẫu.', isCorrect: true },
          { label: 'C', text: 'Được tính bằng tổng các quan trắc chia cho cỡ mẫu $-1$.', isCorrect: false },
          { label: 'D', text: 'Luôn bé hơn trung bình của tổng thể.', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Theo định nghĩa Chương 4: $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$ — tổng các quan trắc chia cho cỡ mẫu $n$.`,
          String.raw`Chia cho $n - 1$ là công thức của **phương sai mẫu hiệu chỉnh** $s^2$, không phải trung bình mẫu!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đáp án đúng: B',
            formula: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
            condition: String.raw`Trung bình mẫu là một ước lượng điểm của $\mu$ (không nhất thiết bằng hay bé hơn $\mu$) và luôn chia cho cỡ mẫu $n$, không chia cho $n - 1$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhớ nhầm mẫu số $n - 1$ của phương sai mẫu hiệu chỉnh $s^2$ sang cho trung bình mẫu $\bar{x}$.`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1)',
      },
      {
        id: 'mth00044-2122dtvt-q6',
        number: 6,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trong các khẳng định sau, khẳng định nào **SAI**?`,
        options: [
          { label: 'A', text: 'Nếu dữ liệu phân bố lệch trái thì trung bình lớn hơn trung vị.', isCorrect: true },
          { label: 'B', text: 'Trung bình, trung vị và mốt là các đặc trưng thể hiện sự tập trung của dữ liệu.', isCorrect: false },
          { label: 'C', text: 'Miền dữ liệu, miền phân vị và phương sai là các đặc trưng thể hiện sự biến thiên của dữ liệu.', isCorrect: false },
          { label: 'D', text: 'Nếu dữ liệu phân bố lệch phải thì trung vị bé hơn trung bình.', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Đọc kỹ yêu cầu tìm khẳng định **SAI**!`,
          String.raw`Nhớ quy tắc “đuôi kéo trung bình”: phân bố **lệch trái** (đuôi dài về bên trái) kéo trung bình xuống thấp hơn trung vị ($\text{Mean} < \text{Median} < \text{Mode}$); phân bố **lệch phải** kéo trung bình lên cao hơn trung vị ($\text{Mode} < \text{Median} < \text{Mean}$).`,
          String.raw`Do đó A sai hoàn toàn, còn B, C, D đều đúng.`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: 'Đáp án đúng: A (Khẳng định SAI)',
            content: String.raw`Khi phân bố **lệch trái** (left-skewed / negatively skewed), phần đuôi kéo dài về phía các giá trị nhỏ làm kéo **trung bình nhỏ hơn trung vị** ($\bar{x} < \text{Median} < \text{Mode}$). Do đó khẳng định A nói “trung bình lớn hơn trung vị” là **SAI**. Các khẳng định B, C, D đều đúng.`,
          },
        ],
        pitfalls: [
          String.raw`Đọc lướt bỏ sót chữ **SAI** hoặc nhớ ngược chiều lệch trái / lệch phải.`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1)',
      },
      {
        id: 'mth00044-2122dtvt-q7',
        number: 7,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trong các khẳng định sau, khẳng định nào **ĐÚNG**?`,
        options: [
          {
            label: 'A',
            text: String.raw`Thống kê $Z = \dfrac{(\bar{X} - \mu)\sqrt{n}}{S}$ có thể xấp xỉ phân phối chuẩn tắc khi cỡ mẫu đủ lớn.`,
            isCorrect: true,
          },
          {
            label: 'B',
            text: String.raw`Thống kê $Z = \dfrac{(\bar{X} - \mu)\sqrt{n}}{S}$ có phân phối chuẩn tắc.`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`Thống kê trung bình mẫu $\bar{X}$ có cùng phân phối với tổng thể $X$.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`Thống kê trung bình mẫu $\bar{X}$ có phân phối chuẩn tắc.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra từng phát biểu về phân phối mẫu (Chương 4 Mục 4):`,
          String.raw`- Vì mẫu số chứa độ lệch chuẩn mẫu ngẫu nhiên $S$ (không phải hằng số $\sigma$), nên $\frac{(\bar{X} - \mu)\sqrt{n}}{S}$ **không** có phân phối chuẩn tắc chính xác (loại B; với tổng thể chuẩn nó tuân theo phân phối Student $T(n - 1)$).`,
          String.raw`- Khi cỡ mẫu $n$ đủ lớn ($n > 30$), theo Định lý Giới hạn Trung tâm kết hợp $S \xrightarrow{P} \sigma$, thống kê này **xấp xỉ phân phối chuẩn tắc $\mathcal{N}(0; 1)$** $\implies$ A ĐÚNG!`,
          String.raw`- Loại C (phương sai của $\bar{X}$ là $\sigma^2/n \neq \sigma^2$) và loại D ($\bar{X}$ có kỳ vọng $\mu$, phương sai $\sigma^2/n$, không phải $(0; 1)$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đáp án đúng: A',
            formula: String.raw`Z = \frac{(\bar{X} - \mu)\sqrt{n}}{S} \xrightarrow{d} \mathcal{N}(0;\; 1) \quad \text{as } n \to \infty \quad (n > 30)`,
            condition: String.raw`Phát biểu B sai vì dùng $S$ thay cho $\sigma$ thì chỉ tuân theo phân phối Student $T(n-1)$ (khi $X$ chuẩn), chỉ **xấp xỉ** chuẩn tắc khi $n$ đủ lớn. Phát biểu C, D sai vì $\mathbb{E}(\bar{X}) = \mu$ và $\mathrm{Var}(\bar{X}) = \sigma^2/n$.`,
          },
        ],
        pitfalls: [
          String.raw`Chọn nhầm B vì quên phân biệt $\sigma$ (cho phân phối chuẩn tắc chính xác khi $X$ chuẩn) với $S$ (chỉ cho xấp xỉ chuẩn tắc khi $n$ lớn).`,
        ],
        relatedTopicId: 'MTH00044-c4-t4',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 1–2)',
      },
      {
        id: 'mth00044-2122dtvt-q8',
        number: 8,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`*(Dữ liệu chung cho Câu 8–9)* Trồng cùng một giống lúa trên hai thửa ruộng như nhau và bón hai loại phân khác nhau. Đến ngày thu hoạch ta có kết quả như sau:
Thửa thứ nhất lấy $1000$ bông lúa thấy số hạt trung bình của mỗi bông là $70$ với độ lệch chuẩn $10$. Thửa thứ hai lấy $500$ bông lúa thấy số hạt trung bình của mỗi bông là $72$ với độ lệch chuẩn $20$. Có ý kiến cho rằng sản lượng trung bình của $2$ thửa có như nhau hay không với mức ý nghĩa $5\%$.

**Câu 8.** Đối thuyết của kiểm định là:`,
        options: [
          { label: 'A', text: String.raw`$\mu_1 < \mu_2$. Sản lượng trung bình trên thửa thứ nhất ít hơn.`, isCorrect: false },
          { label: 'B', text: String.raw`$\mu_1 > \mu_2$. Sản lượng trung bình trên thửa thứ hai ít hơn.`, isCorrect: false },
          { label: 'C', text: String.raw`$\mu_1 \neq \mu_2$. Sản lượng trung bình trên hai thửa khác nhau.`, isCorrect: true },
          { label: 'D', text: String.raw`$\mu_1 \le \mu_2$. Sản lượng trung bình trên thửa thứ nhất không ít hơn.`, isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Câu hỏi đề bài: “sản lượng trung bình của $2$ thửa **có như nhau hay không**” — không chỉ định chiều lớn hơn hay nhỏ hơn $\implies$ kiểm định **hai phía**.`,
          String.raw`Do đó $H_0: \mu_1 = \mu_2$ và đối thuyết là $H_1: \mu_1 \neq \mu_2$ (sản lượng trung bình trên hai thửa khác nhau).`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: String.raw`Đáp án đúng: C — $\mu_1 \neq \mu_2$`,
            content: String.raw`Cụm từ *“có như nhau hay không”* tương ứng với bài toán kiểm định **hai phía**: $H_0: \mu_1 = \mu_2$ và đối thuyết $H_1: \mu_1 \neq \mu_2$ (sản lượng trung bình trên hai thửa khác nhau). Lưu ý thêm phương án D còn chứa dấu $\le$ (không bao giờ xuất hiện ở đối thuyết $H_1$!).`,
          },
        ],
        pitfalls: [
          String.raw`Nhìn thấy $\bar{x}_1 = 70 < \bar{x}_2 = 72$ trên mẫu rồi vội đặt đối thuyết một phía $H_1: \mu_1 < \mu_2$ — đối thuyết phải đặt theo **câu hỏi bài toán**, KHÔNG đặt theo chiều chênh lệch ngẫu nhiên của mẫu!`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2)',
      },
      {
        id: 'mth00044-2122dtvt-q9',
        number: 9,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`*(Sử dụng dữ liệu Câu 8: $n_1 = 1000,\; \bar{x}_1 = 70,\; s_1 = 10$; $n_2 = 500,\; \bar{x}_2 = 72,\; s_2 = 20$)*
**Câu 9.** Giá trị thống kê kiểm định là:`,
        options: [
          { label: 'A', text: '$-2.5824$', isCorrect: true },
          { label: 'B', text: '$2.5824$', isCorrect: false },
          { label: 'C', text: '$-3.65$', isCorrect: false },
          { label: 'D', text: '$3.65$', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Chú ý quan trọng khi kiểm tra bằng máy tính: nếu tính theo công thức mẫu lớn không gộp (TH 2) $z_0 = \frac{70 - 72}{\sqrt{10^2/1000 + 20^2/500}} = \frac{-2}{\sqrt{0.9}} \approx -2.1082$ thì **không xuất hiện** trong $4$ đáp án A, B, C, D!`,
          String.raw`Thử ngay công thức **phương sai gộp (pooled variance)** $s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$: ra khớp tuyệt đối **$-2.5824$** đến $4$ chữ số thập phân (Đáp án A)!`,
          String.raw`Lưu ý dấu âm vì lấy hiệu $\bar{x}_1 - \bar{x}_2 = 70 - 72 = -2 < 0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đáp án đúng: A — $-2.5824$ (theo công thức phương sai gộp $s_p^2$)',
            formula: String.raw`\begin{aligned}
s_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{999 \times 10^2 + 499 \times 20^2}{1000 + 500 - 2} = \frac{99900 + 199600}{1498} = \frac{299500}{1498} \approx 199.9332 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_p^2\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}} = \frac{70 - 72}{\sqrt{199.9332\left(\dfrac{1}{1000} + \dfrac{1}{500}\right)}} = \frac{-2}{0.77447} \approx -2.5824
\end{aligned}`,
            condition: String.raw`**Ghi chú học thuật:** Mặc dù theo chuẩn mẫu lớn không giả thiết phương sai bằng nhau ($s_1 = 10$ vs $s_2 = 20$), công thức không gộp cho $z_0 = \frac{-2}{\sqrt{0.1 + 0.8}} = -2.1082$, nhưng trong $4$ phương án của đề thi thật chỉ có đúng kết quả từ công thức gộp $t_0 = -2.5824$ (Đáp án **A**).`,
          },
        ],
        pitfalls: [
          String.raw`Bấm công thức mẫu lớn không gộp ra $-2.1082$ rồi bối rối vì không thấy trong đáp án — hãy kiểm tra ngay công thức gộp $s_p^2$!`,
          String.raw`Lấy ngược $\bar{x}_2 - \bar{x}_1$ làm đổi dấu sang $+2.5824$ (đáp án B) trong khi chuẩn thứ tự đề bài là thửa 1 trừ thửa 2 ($\mu_1 - \mu_2$).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2)',
      },
      {
        id: 'mth00044-2122dtvt-q10',
        number: 10,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trong bài toán kiểm định giả thuyết thống kê, xác suất sai lầm loại $1$ giảm khi:`,
        options: [
          { label: 'A', text: 'Mở rộng miền bác bỏ giả thuyết không.', isCorrect: false },
          { label: 'B', text: 'Thu hẹp miền chấp nhận đối thuyết.', isCorrect: true },
          { label: 'C', text: 'Tăng cỡ mẫu', isCorrect: false },
          { label: 'D', text: 'Giảm cỡ mẫu.', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Định nghĩa xác suất sai lầm loại $1$: bác bỏ $H_0$ khi thực tế $H_0$ đúng, tức $\alpha = P(\text{reject } H_0 \mid H_0 \text{ true}) = P(TS \in W_\alpha \mid H_0)$.`,
          String.raw`Chú ý cách diễn đạt tương đương: **miền bác bỏ giả thuyết không ($W_\alpha$)** cũng chính là **miền chấp nhận đối thuyết $H_1$**!`,
          String.raw`Do đó **thu hẹp** miền chấp nhận đối thuyết làm giảm diện tích đuôi $W_\alpha \implies$ giảm $\alpha$. (Còn mở rộng $W_\alpha$ ở A làm tăng $\alpha$.)`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: 'Đáp án đúng: B — Thu hẹp miền chấp nhận đối thuyết',
            content: String.raw`Xác suất sai lầm loại $1$ là $\alpha = P(TS \in W_\alpha \mid H_0)$. Vì **miền chấp nhận đối thuyết $H_1$** chính là **miền bác bỏ giả thuyết không $W_\alpha$**, nên khi **thu hẹp miền chấp nhận đối thuyết**, xác suất thống kê rơi vào miền này dưới $H_0$ (tức $\alpha$) sẽ **giảm xuống**.`,
          },
        ],
        pitfalls: [
          String.raw`Chọn nhầm C (“tăng cỡ mẫu”) — trong kiểm định cổ điển, mức ý nghĩa $\alpha$ được cố định trước theo miền bác bỏ $W_\alpha$; tăng cỡ mẫu chỉ làm giảm xác suất sai lầm loại $2$ ($\beta$) chứ không tự làm giảm $\alpha$ nếu $W_\alpha$ vẫn ấn định theo mức $\alpha$ cố định.`,
        ],
        relatedTopicId: 'MTH00044-c7-t1',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2)',
      },
      {
        id: 'mth00044-2122dtvt-q11',
        number: 11,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trong một nghiên cứu về sản lượng sữa ở cừu, một nhà nghiên cứu đã đo lượng sữa trong $3$ tháng của $11$ con cừu cái và thu được số liệu sau:
$$56.5 \quad 89.8 \quad 110.1 \quad 65.6 \quad 63.7 \quad 75.1 \quad 82.6 \quad 91.5 \quad 102.9 \quad 44.4 \quad 108.1$$
Miền giá trị là:`,
        options: [
          { label: 'A', text: '$63.7$', isCorrect: false },
          { label: 'B', text: '$53.6$', isCorrect: false },
          { label: 'C', text: '$51.6$', isCorrect: false },
          { label: 'D', text: '$65.7$', isCorrect: true },
        ],
        thinkingSteps: [
          String.raw`Miền giá trị (Range) được định nghĩa là hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của mẫu: $R = x_{\max} - x_{\min}$.`,
          String.raw`Quét cẩn thận toàn bộ $11$ số: $x_{\max} = 110.1$ và $x_{\min} = 44.4$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đáp án đúng: D — $65.7$',
            formula: String.raw`x_{\max} = 110.1, \qquad x_{\min} = 44.4 \implies R = x_{\max} - x_{\min} = 110.1 - 44.4 = 65.7`,
          },
        ],
        pitfalls: [
          String.raw`Bỏ sót số $44.4$ nằm gần cuối dãy và lấy nhầm $x_{\min} = 56.5$ (số đầu dãy) dẫn đến $110.1 - 56.5 = 53.6$ (bẫy phương án B!).`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2)',
      },
      {
        id: 'mth00044-2122dtvt-q12',
        number: 12,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Đồ thị của mẫu có dạng lệch phải thì:`,
        options: [
          { label: 'A', text: 'Mode $<$ trung vị $<$ trung bình', isCorrect: true },
          { label: 'B', text: 'Mode $<$ trung bình $<$ trung vị', isCorrect: false },
          { label: 'C', text: 'Trung bình $<$ trung vị $<$ mode', isCorrect: false },
          { label: 'D', text: 'Trung vị $<$ trung bình $<$ mode', isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Đồ thị lệch phải (right-skewed) có đỉnh (Mode) nằm lệch về bên trái và phần đuôi dài kéo về phía bên phải (các giá trị lớn).`,
          String.raw`Đuôi phải kéo Trung bình đi xa nhất về phía phải, trong khi Trung vị luôn nằm giữa Mode và Trung bình $\implies \text{Mode} < \text{Median} < \text{Mean}$ (tức Mode $<$ trung vị $<$ trung bình).`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: 'Đáp án đúng: A — Mode < trung vị < trung bình',
            content: String.raw`Với phân phối đơn đỉnh **lệch phải** (đuôi dài về phía giá trị lớn), thứ tự từ trái sang phải trên trục số là: **Mode $<$ Trung vị $<$ Trung bình**.`,
          },
        ],
        pitfalls: [
          String.raw`Đảo nhầm thứ tự của trung vị và trung bình thành B hoặc đảo hẳn sang phân bố lệch trái (C).`,
        ],
        relatedTopicId: 'MTH00044-c4-t3',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2)',
      },
      {
        id: 'mth00044-2122dtvt-q13',
        number: 13,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Tuổi thọ của bóng đèn là một đại lượng ngẫu nhiên có phân phối chuẩn với độ lệch chuẩn là $25$ giờ. Khảo sát ngẫu nhiên $20$ bóng đèn thì thấy tuổi thọ trung bình là $1014$ giờ. Xây dựng khoảng tin cậy $95\%$ cho tuổi thọ trung bình của bóng đèn.`,
        options: [
          { label: 'A', text: String.raw`$[1003.04;\; 1024.96]$`, isCorrect: true },
          { label: 'B', text: String.raw`$[1010.64;\; 1021.03]$`, isCorrect: false },
          { label: 'C', text: String.raw`$[1008.35;\; 1015.31]$`, isCorrect: false },
          { label: 'D', text: String.raw`$[1007.04;\; 1014.11]$`, isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Tổng thể chuẩn và **đã biết độ lệch chuẩn tổng thể $\sigma = 25$ giờ** $\implies$ dù $n = 20 \le 30$, vẫn dùng phân phối Chuẩn tắc $z_{0.975} = 1.96$!`,
          String.raw`Mẹo loại trừ trắc nghiệm trong 3 giây: tâm khoảng tin cậy phải đúng bằng $\bar{x} = 1014$! Chỉ duy nhất phương án A có trung điểm $\frac{1003.04 + 1024.96}{2} = 1014.00$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Đáp án đúng: A — $[1003.04;\; 1024.96]$`,
            formula: String.raw`\begin{aligned}
\sigma &= 25,\quad n = 20,\quad \bar{x} = 1014,\quad z_{0.975} = 1.96 \\
\varepsilon &= 1.96 \times \frac{25}{\sqrt{20}} = \frac{49}{4.4721} \approx 10.9567 \approx 10.96 \\
\text{CI}_{95\%}(\mu) &= [1014 - 10.96;\; 1014 + 10.96] = [1003.04;\; 1024.96]
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Dùng nhầm $t_{0.975}^{19} = 2.0930$ thay vì $z_{0.975} = 1.96$ dù $\sigma = 25$ giờ đã biết từ tổng thể.`,
        ],
        relatedTopicId: 'MTH00044-c5-t2',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2)',
      },
      {
        id: 'mth00044-2122dtvt-q14',
        number: 14,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Trong kiểm định giả thuyết thống kê, sai lầm loại $2$ xuất hiện khi:

*(Ghi chú nguyên bản PDF gốc: hai phương án B và D trong file PDF đề thi thật bị in trùng nguyên văn từng chữ; chọn **B** hiểu theo nghĩa “giả thuyết không không bị bác bỏ khi giả thuyết [không đúng / sai]”.)*`,
        options: [
          { label: 'A', text: 'Giả thuyết không bị bác bỏ khi giả thuyết không đúng.', isCorrect: false },
          { label: 'B', text: 'Giả thuyết không không bị bác bỏ khi giả thuyết không đúng.', isCorrect: true },
          { label: 'C', text: 'Giả thuyết không bị bác bỏ khi đối thuyết đúng.', isCorrect: false },
          {
            label: 'D',
            text: 'Giả thuyết không không bị bác bỏ khi giả thuyết không đúng. *(Trùng nguyên văn với B do lỗi in trên PDF gốc — chọn B)*',
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          String.raw`Nhớ bảng 2×2 về hai loại sai lầm Chương 7: **Sai lầm loại I ($\alpha$)** = bác bỏ $H_0$ khi $H_0$ đúng (phương án A); **Sai lầm loại II ($\beta$)** = **không bác bỏ $H_0$ khi $H_0$ sai (đối thuyết $H_1$ đúng)**.`,
          String.raw`Phân tích lỗi diễn đạt trên PDF gốc: cụm “giả thuyết không” là danh từ $H_0$. Phương án C (“$H_0$ bị bác bỏ khi $H_1$ đúng”) là quyết định ĐÚNG; phương án A là sai lầm loại I; còn phương án B diễn đạt “[$H_0$] [không bị bác bỏ] khi [giả thuyết] [không đúng]” (và bị gõ trùng sang D trong file PDF gốc).`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: 'Đáp án đúng: B (với ghi chú lỗi đánh máy trùng B–D trên PDF gốc)',
            content: String.raw`Theo định nghĩa chuẩn (Chương 7, Slide 10–11):
- **Sai lầm loại I ($\alpha$):** Bác bỏ $H_0$ khi thực tế $H_0$ đúng (phương án A).
- **Quyết định đúng (lực kiểm định $1 - \beta$):** Bác bỏ $H_0$ khi thực tế $H_1$ đúng (phương án C).
- **Sai lầm loại II ($\beta$):** **Không bác bỏ $H_0$ khi thực tế $H_0$ sai (không đúng)** $\implies$ phương án **B**. *(Bản PDF đề thi thật bị in lặp nguyên văn B sang D.)*`,
          },
        ],
        pitfalls: [
          String.raw`Dễ bị nhầm chữ “không” trong danh từ tiếng Việt “giả thuyết không ($H_0$)” với phó từ phủ định “không” (“không đúng”, “không bị bác bỏ”) — hãy luôn viết nháp ký hiệu $H_0$ và $H_1$ lên đề để đọc cho rõ nghĩa!`,
        ],
        relatedTopicId: 'MTH00044-c7-t1',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 2–3 · lỗi in trùng B–D gốc)',
      },
      {
        id: 'mth00044-2122dtvt-q15',
        number: 15,
        section: 'Phần I — Trắc nghiệm (15 câu · 6.0 điểm)',
        kind: 'mcq_single',
        points: 0.4,
        prompt: String.raw`Một máy đóng gói các sản phẩm có khối lượng $1.5\text{kg}$. Các kỹ thuật viên nghi ngờ máy hoạt động không bình thường nên đã khảo sát $52$ gói sản phẩm và thu được trọng lượng trung bình là $1.49\text{kg}$ với độ lệch chuẩn $184\text{gram}$. Giả thuyết không và đối thuyết là:`,
        options: [
          { label: 'A', text: String.raw`$H_0 : \mu = 1.49;\quad H_1 : \mu \neq 1.4$`, isCorrect: false },
          { label: 'B', text: String.raw`$H_0 : \bar{x} = 1.49;\quad H_1 : \bar{x} \neq 1.49$`, isCorrect: false },
          { label: 'C', text: String.raw`$H_0 : \mu = 1.5;\quad H_1 : \mu \neq 1.5$`, isCorrect: true },
          { label: 'D', text: String.raw`$H_0 : \bar{x} = 1.5;\quad H_1 : \bar{x} \neq 1.5$`, isCorrect: false },
        ],
        thinkingSteps: [
          String.raw`Quy tắc vàng khi đặt giả thuyết thống kê: (1) Giả thuyết **LUÔN phát biểu cho tham số tổng thể** ($\mu, p, \sigma^2$), KHÔNG BAO GIỜ viết cho thống kê mẫu ($\bar{x}, \hat{p}$) $\implies$ loại ngay B và D!`,
          String.raw`(2) Giá trị kiểm định $\mu_0$ là **định mức chuẩn của máy** ($1.5\ \text{kg}$), KHÔNG lấy trung bình mẫu vừa đo ($1.49\ \text{kg}$) $\implies$ loại A, chọn ngay **C**!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`Đáp án đúng: C — $H_0 : \mu = 1.5;\quad H_1 : \mu \neq 1.5$`,
            formula: String.raw`H_0 : \mu = 1.5 \qquad \text{vs.} \qquad H_1 : \mu \neq 1.5`,
            condition: String.raw`Giả thuyết thống kê luôn viết về kỳ vọng tổng thể $\mu$ (loại B, D) và so sánh với định mức tiêu chuẩn $\mu_0 = 1.5\ \text{kg}$ (loại A). Nghi ngờ “hoạt động không bình thường” (có thể đóng dư hoặc thiếu) ứng với đối thuyết hai phía $\mu \neq 1.5$.`,
          },
        ],
        pitfalls: [
          String.raw`Đặt nhầm trung bình mẫu $\bar{x} = 1.49$ vào giả thuyết thay vì định mức chuẩn $\mu_0 = 1.5\ \text{kg}$, hoặc dùng ký hiệu $\bar{x}$ thay vì $\mu$.`,
        ],
        relatedTopicId: 'MTH00044-c7-t2',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 3)',
      },
      {
        id: 'mth00044-2122dtvt-q16',
        number: 16,
        section: 'Phần III — Tự luận (1 bài 4 ý tham số hóa · 4.0 điểm)',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`**Lưu ý (theo nguyên bản đề thi):** Trong đề có các tham số, mỗi sinh viên thay giá trị $a, m, n$ tương ứng để làm bài:
- $a$: tháng sinh ($1 \le a \le 12$)
- $m$: ngày sinh ($1 \le m \le 31$)
- $n$: chữ số cuối cùng của MSSV ($0 \le n \le 9$)

Một khảo sát về chiều cao $X\ (\text{cm})$ của một giống cây trồng, người ta quan sát một mẫu và có kết quả ở hàng 1 của bảng bên dưới. Giả sử chiều cao $X$ có phân phối chuẩn.
a. Ước lượng chiều cao trung bình của giống cây trồng trên với độ tin cậy $95\%$.
b. Những cây có chiều cao từ $135\ \text{cm}$ trở lên được gọi là những cây cao. Hãy ước lượng tỷ lệ những cây cao với độ tin cậy $99\%$.
c. Người ta áp dụng phương pháp mới trong việc trồng và chăm sóc cây. Sau một thời gian, khảo sát $100$ cây đã trồng theo phương pháp mới được số liệu ở hàng 2 của bảng bên dưới. Với mức ý nghĩa $5\%$, hãy kiểm định xem phương pháp mới có làm tăng chiều cao trung bình của cây hay không?
d. Có ý kiến cho rằng, phương pháp mới làm tăng tỷ lệ cây “cao”. Với mức ý nghĩa $5\%$ hãy kiểm tra ý kiến này.`,
        promptTable: {
          headers: ['Chiều cao (cm)', '$100$', '$110$', '$120$', '$130$', '$140$', '$150$', '$160$'],
          rows: [
            ['Số cây (Mẫu ban đầu — câu a, b)', '$10$', '$3a$', '$15$', '$30$', '$m + a$', '$2n + 5$', '$15$'],
            ['Số cây (Phương pháp mới, $N_2 = 100$ — câu c, d)', '$6$', '$10$', '$20$', '$34$', '$12$', '$7$', '$11$'],
          ],
        },
        rubricSteps: [
          {
            id: 'mth00044-2122dtvt-q16-r1',
            label: String.raw`Câu (a): Tính chính xác $N_1 = 75 + 4a + m + 2n \ge 80 > 30$, trung bình $\bar{x}_1$ và độ lệch chuẩn mẫu hiệu chỉnh $s_1$ (mẫu minh họa $a=5,m=15,n=5$: $N_1=120, \bar{x}_1 \approx 131.6667, s_1 \approx 17.7912$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r2',
            label: String.raw`Câu (a): Lập đúng KTC $95\%$ mẫu lớn $\bar{x}_1 \pm 1.96\frac{s_1}{\sqrt{N_1}}$ (mẫu minh họa: $[128.4834;\; 134.8499]\ \text{cm}$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r3',
            label: String.raw`Câu (b): Đếm đúng số cây cao ($\ge 135\ \text{cm}$, tức $140, 150, 160\ \text{cm}$): $k_1 = 20 + a + m + 2n$ và $\hat{p}_1 = k_1/N_1$ (mẫu minh họa: $50/120 \approx 0.4167$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r4',
            label: String.raw`Câu (b): Tra đúng $z_{0.995} \approx 2.5758$ (bảng tra $2.58$) và lập KTC $99\%$ cho $p_1$ (mẫu minh họa: $[0.3007;\; 0.5326]$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r5',
            label: String.raw`Câu (c): Tính đúng thống kê mẫu mới cố định $N_2 = 100$, $\bar{x}_2 = 130.10\ \text{cm}$, $s_2^2 \approx 255.5455$ ($s_2 \approx 15.9858$) và đặt đúng $H_0: \mu_2 \le \mu_1$, $H_1: \mu_2 > \mu_1$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r6',
            label: String.raw`Câu (c): Tính đúng thống kê mẫu lớn $z_0 = \frac{\bar{x}_2 - \bar{x}_1}{\sqrt{s_2^2/100 + s_1^2/N_1}}$, so với $z_{0.95} = 1.6449$ (mẫu minh họa: $z_0 \approx -0.6875 < 1.6449 \implies$ chưa đủ cơ sở kết luận tăng)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r7',
            label: String.raw`Câu (d): Xác định $k_2 = 12 + 7 + 11 = 30 \implies \hat{p}_2 = 0.30$, đặt $H_0: p_2 \le p_1$, $H_1: p_2 > p_1$ và tính đúng tỷ lệ gộp $\hat{p} = \frac{k_1 + 30}{N_1 + 100}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2122dtvt-q16-r8',
            label: String.raw`Câu (d): Tính đúng $z_0$ kiểm định $2$ tỷ lệ và kết luận theo $W_{0.05} = (1.6449;\; +\infty)$ (mẫu minh họa: $z_0 \approx -1.7912 \notin W_{0.05} \implies$ chưa đủ cơ sở khẳng định tăng tỷ lệ cây cao)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Nhận xét siêu hay về cỡ mẫu ban đầu: với mọi $(a, m, n)$ hợp lệ ($a \ge 1, m \ge 1, n \ge 0$), ta luôn có $N_1 = 75 + 4a + m + 2n \ge 80 > 30$ và $N_2 = 100 > 30$! Vì vậy **tất cả 4 câu (a, b, c, d) đều dùng công thức phân phối Chuẩn tắc $Z$ (mẫu lớn)**.`,
          String.raw`Số liệu của **mẫu 2 (phương pháp mới)** là CỐ ĐỊNH cho mọi sinh viên: $N_2 = 100$, $\bar{x}_2 = 130.10\ \text{cm}$, $s_2 \approx 15.9858\ \text{cm}$, số cây cao ($\ge 135\ \text{cm}$, tức $140, 150, 160$) là $k_2 = 30 \implies \hat{p}_2 = 0.30$.`,
          String.raw`Ở câu (c) và (d), hỏi phương pháp mới “có làm **tăng** ... hay không” $\implies$ cả hai đều là **kiểm định một phía** ($H_1: \mu_2 > \mu_1$ và $H_1: p_2 > p_1$) với mức ý nghĩa $\alpha = 0.05 \implies z_{0.95} = 1.6449$ (tra Bảng C.1: $1.645$).`,
          String.raw`Dưới đây trình bày trước bộ **công thức tổng quát theo $(a, m, n)$** để bất kỳ sinh viên nào cũng thay được ngày tháng sinh & MSSV của mình, sau đó giải mẫu trọn vẹn với bộ số đại diện **$a = 5,\; m = 15,\; n = 5$** ($N_1 = 120$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Công thức tổng quát cho Mẫu 1 theo $(a, m, n)$ & Thống kê cố định của Mẫu 2',
            formula: String.raw`\begin{aligned}
N_1 &= 10 + 3a + 15 + 30 + (m + a) + (2n + 5) + 15 = 75 + 4a + m + 2n \ge 80 > 30 \\
\sum f_i x_i &= 9850 + 470a + 140m + 300n, \qquad \sum f_i x_i^2 = 1319500 + 55900a + 19600m + 45000n \\
\bar{x}_1 &= \frac{\sum f_i x_i}{N_1}, \qquad s_1^2 = \frac{1}{N_1 - 1}\left(\sum f_i x_i^2 - N_1\bar{x}_1^2\right), \qquad k_1 = 20 + a + m + 2n, \qquad \hat{p}_1 = \frac{k_1}{N_1} \\
N_2 &= 100,\quad \sum f'_i x_i = 13010 \implies \bar{x}_2 = 130.10\ \text{cm} \\
s_2^2 &= \frac{1717900 - 100(130.10)^2}{99} = \frac{25299}{99} \approx 255.5455 \implies s_2 \approx 15.9858\ \text{cm} \\
k_2 &= 12 + 7 + 11 = 30 \implies \hat{p}_2 = \frac{30}{100} = 0.30
\end{aligned}`,
            condition: String.raw`Minh họa đầy đủ bên dưới sử dụng bộ tham số chuẩn **$a = 5,\; m = 15,\; n = 5$**, khi đó hàng tần số Mẫu 1 là $(10,\; 15,\; 15,\; 30,\; 20,\; 15,\; 15)$ với $N_1 = 120$, $\sum f_i x_i = 15800$, $\sum f_i x_i^2 = 2118000$, $\bar{x}_1 = 131.6667\ \text{cm}$, $s_1^2 = 316.5266$ ($s_1 = 17.7912\ \text{cm}$), $k_1 = 50$ ($\hat{p}_1 = 50/120 \approx 0.4167$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) & Câu (b) — Khoảng tin cậy 95% cho $\mu_1$ và 99% cho $p_1$ (minh họa $a=5, m=15, n=5$)`,
            formula: String.raw`\begin{aligned}
\text{(a) } \text{CI}_{95\%}(\mu_1) &= \bar{x}_1 \pm z_{0.975}\frac{s_1}{\sqrt{N_1}} = 131.6667 \pm 1.96\times\frac{17.7912}{\sqrt{120}} \\
&= 131.6667 \pm 3.1832 = [128.4834;\; 134.8499]\ \text{cm} \\
\text{(b) } \text{CI}_{99\%}(p_1) &= \hat{p}_1 \pm z_{0.995}\sqrt{\frac{\hat{p}_1(1 - \hat{p}_1)}{N_1}} = 0.4167 \pm 2.5758\sqrt{\frac{(50/120)(70/120)}{120}} \\
&= 0.4167 \pm 0.1159 = [0.3007;\; 0.5326]
\end{aligned}`,
            condition: String.raw`Ở câu (b), nếu lấy $z_{0.995} = 2.58$ từ Bảng C.1 ($\Phi(2.58) = 0.9951$) thì $\varepsilon = 0.1161$ và KTC là $[0.3006;\; 0.5328]$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định phương pháp mới làm tăng chiều cao trung bình ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_2 \le \mu_1 \quad (\text{or } \mu_2 = \mu_1) \qquad \text{vs.} \qquad H_1 : \mu_2 > \mu_1 \qquad (\alpha = 0.05) \\
Z_0 &= \frac{\bar{X}_2 - \bar{X}_1}{\sqrt{\dfrac{S_2^2}{N_2} + \dfrac{S_1^2}{N_1}}}, \qquad W_{0.05} = (z_{0.95};\; +\infty) = (1.6449;\; +\infty) \\
z_0 &= \frac{130.10 - 131.6667}{\sqrt{\dfrac{255.5455}{100} + \dfrac{316.5266}{120}}} = \frac{-1.5667}{\sqrt{2.5555 + 2.6377}} = \frac{-1.5667}{2.2789} \approx -0.6875
\end{aligned}`,
            condition: String.raw`Với bộ số minh họa $(5, 15, 5)$: $z_0 = -0.6875 \notin W_{0.05} \implies$ **chưa đủ cơ sở bác bỏ $H_0$** (chưa có bằng chứng phương pháp mới làm tăng chiều cao trung bình ở mức ý nghĩa $5\%$). *(Với các bộ $(a, m, n)$ khác, so sánh trực tiếp $z_0$ tính được với $1.6449$: chỉ bác bỏ $H_0$ khi $z_0 > 1.6449$.)*`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (d) — Kiểm định phương pháp mới làm tăng tỷ lệ cây “cao” ($\alpha = 5\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_2 \le p_1 \quad (\text{or } p_2 = p_1) \qquad \text{vs.} \qquad H_1 : p_2 > p_1 \qquad (\alpha = 0.05) \\
\hat{p} &= \frac{k_1 + k_2}{N_1 + N_2} = \frac{50 + 30}{120 + 100} = \frac{80}{220} = \frac{4}{11} \approx 0.3636 \\
z_0 &= \frac{\hat{p}_2 - \hat{p}_1}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{N_2} + \dfrac{1}{N_1}\right)}} = \frac{0.30 - 0.4167}{\sqrt{\dfrac{4}{11}\cdot\dfrac{7}{11}\left(\dfrac{1}{100} + \dfrac{1}{120}\right)}} = \frac{-0.1167}{0.06513} \approx -1.7912 \\
W_{0.05} &= (1.6449;\; +\infty)
\end{aligned}`,
            condition: String.raw`Với bộ số minh họa $(5, 15, 5)$: $z_0 = -1.7912 \notin W_{0.05} \implies$ **chưa đủ cơ sở bác bỏ $H_0$** (không có bằng chứng phương pháp mới làm tăng tỷ lệ cây cao ở mức ý nghĩa $5\%$).`,
          },
        ],
        pitfalls: [
          String.raw`Thay sai tham số $a, m, n$ ngay từ đầu (nhớ: $a$ = **tháng** sinh, $m$ = **ngày** sinh, $n$ = **chữ số cuối** MSSV — rất hay nhầm $a$ và $m$!).`,
          String.raw`Đếm nhầm số cây “cao” ($\ge 135\ \text{cm}$) bao gồm cả cột $130\ \text{cm}$ — thực tế chỉ gồm $3$ cột $140, 150, 160\ \text{cm}$!`,
          String.raw`Lấy nhầm $z_{0.975} = 1.96$ cho kiểm định **một phía** $\alpha = 5\%$ ở câu (c) và (d) thay vì $z_{0.95} = 1.6449$ (tra bảng $1.645$).`,
        ],
        relatedTopicId: 'MTH00044-review-t2',
        sourceTag: 'Đề thi thật · CTTA_ĐTVT_Ca2_CK_XSTK_2021_2022(cô Nguyễn Thị Hồng Nhung).pdf (Trang 3)',
      },
    ],
  },
];
