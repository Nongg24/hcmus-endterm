import type { MockExam } from '../../../types/exam';

export const mth00044Archive20232024Exams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 — CNTT CA 2 CK1 2023–2024 (29/01/2024 · 90 phút · 4 câu · 10.0đ)
  // Nguồn: 1.1_CNTT_Ca2_CK1_XSTK_2023_2024.jpg + 1.2_CNTT_Ca2_CK1_XSTK_2023_2024.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2023-2024-cntt-ca2',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật CNTT Ca 2 — HK1 2023–2024 (MTH00040 / MTH00044)',
    subtitle:
      'Ngày thi 29/01/2024 (Ca 2: 09g55) · 4 câu tự luận: KTC & Kiểm định 1–2 mẫu, Hồi quy tuyến tính, Phân phối Chuẩn & Xấp xỉ Nhị thức',
    yearLabel: 'Đề thi thật · CNTT Ca 2 CK1 2023–2024',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      'Đề thi kết thúc học phần **Học kỳ 1 – Năm học 2023–2024** (Mã HP gốc: **MTH00040**, tương đương **MTH00044**; mã lưu trữ `CK.2324.1`), ngày thi **29/01/2024 – Ca 2: 9g55**, thời gian làm bài **90 phút**.',
      'Ghi chú trên đề gốc: Sinh viên **được phép** sử dụng **1 tờ giấy cỡ A4** để ghi công thức (**phải là bản photo** có ghi họ tên, MSSV và chữ ký của sinh viên; không sử dụng tờ công thức chép tay).',
      'Bảng tra phân phối chuẩn tắc (Gauss) và phân phối Student $t$ được đính kèm ở phụ lục đề thi (tương ứng Trang 90–91 trong học liệu ôn tập HCMUS).',
      'Các phép tính toán cần **làm tròn đến 4 chữ số thập phân**; không viết đáp án dưới dạng phân số.',
      String.raw`Lưu ý minh bạch từ ảnh đề gốc: ở **Câu 1(c)**, đề vừa nêu độ lệch chuẩn tổng thể $0.9\text{ cm}$ vừa ghi câu *"Giả sử phương sai hai tổng thể bằng nhau"* (tự động thỏa khi $\sigma_A = \sigma_B = 0.9\text{ cm}$); ở **Câu 4(c)**, đề in điều kiện $(n > 100)$ trong khi nghiệm chính xác của phương trình xấp xỉ chuẩn là $n = 100$ — lời giải trình bày đầy đủ và minh bạch cả hai chi tiết này.`,
    ],
    questions: [
      {
        id: 'mth00044-2324cntt-q1',
        number: 1,
        section: 'Phần Thống kê suy luận — Ước lượng & Kiểm định (Câu 1–2 · 5.5 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một kho chứa các sản phẩm do máy A và máy B sản xuất, người ta lấy ngẫu nhiên $200$ chi tiết thì thấy có $10$ chi tiết từ máy A và $190$ chi tiết từ máy B. Đo các chi tiết do máy A sản xuất, người ta thu được chiều dài của chúng như sau (đơn vị $\text{cm}$):
$$23.4 \quad 23.5 \quad 23.8 \quad 24.1 \quad 24.4 \quad 25.2 \quad 25.7 \quad 26.1 \quad 24.8 \quad 24.9$$
Đo chiều dài các chi tiết do máy B sản xuất, người ta tính được trung bình mẫu là $25.0\text{ cm}$ và độ lệch chuẩn mẫu là $0.85\text{ cm}$. Giả sử chiều dài các chi tiết do mỗi máy sản xuất đều có phân phối chuẩn.

(a) Tìm khoảng tin cậy $95\%$ cho tỷ lệ các chi tiết do máy A sản xuất có trong kho.
(b) Tìm khoảng tin cậy $95\%$ cho chiều dài trung bình của các chi tiết do máy A sản xuất. Với cùng độ tin cậy, nếu muốn sai số ước lượng bé hơn $0.2$ thì cần khảo sát ít nhất bao nhiêu chi tiết máy?
(c) Nếu chiều dài các chi tiết do mỗi máy sản xuất đều tuân theo phân phối chuẩn với độ lệch chuẩn $0.9\text{ cm}$, có thể kết luận các chi tiết do hai máy sản xuất có chiều dài trung bình khác nhau hay không? Biết rằng mức ý nghĩa bằng $1\%$. Giả sử phương sai hai tổng thể bằng nhau.`,
        rubricSteps: [
          {
            id: 'mth00044-2324cntt-q1-r1',
            label: String.raw`Câu (a): Tính $\hat{p} = 0.05$, tra $z_{0.975} = 1.96$, tính sai số $\varepsilon_p = 0.0302$ và lập KTC $95\%$: $[0.0198;\; 0.0802]$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324cntt-q1-r2',
            label: String.raw`Câu (b1): Tính đúng đặc trưng mẫu máy A: $\bar{x}_A = 24.59\text{ cm}$, $s_A^2 = 0.8366$, $s_A = 0.9146\text{ cm}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q1-r3',
            label: String.raw`Câu (b2): Dùng phân phối Student $df = 9$, tra $t_{0.975}^{9} = 2.2622$, tính $\varepsilon = 0.6543$ và lập KTC $95\%$: $[23.9357;\; 25.2443]\text{ cm}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q1-r4',
            label: String.raw`Câu (b3): Thiết lập bất đẳng thức cỡ mẫu tối thiểu cho $\varepsilon < 0.2$ (ra $n_{\min} = 108$ theo $t_{0.975}^9$ bảo thủ hoặc $n_{\min} = 81$ theo xấp xỉ chuẩn $z_{0.975} = 1.96$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q1-r5',
            label: String.raw`Câu (c): Đặt đúng cặp giả thuyết hai phía $H_0: \mu_A = \mu_B$, $H_1: \mu_A \neq \mu_B$, tính $z_0 = -1.4041$, đối chiếu $W_{0.01} = \{|z_0| > 2.5758\}$ và kết luận chưa đủ cơ sở bác bỏ $H_0$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Tóm tắt dữ kiện ngay từ đầu: tổng mẫu kho $n = 200$ gồm $n_A = 10$ chi tiết máy A và $n_B = 190$ chi tiết máy B ($\bar{x}_B = 25.0$, $s_B = 0.85$).`,
          String.raw`Câu (a) hỏi KTC $95\%$ cho **tỷ lệ** $p_A$: kiểm tra $n\hat{p} = 10 \ge 5$ và $n(1-\hat{p}) = 190 \ge 5 \implies$ dùng phân vị chuẩn $z_{0.975} = 1.96$.`,
          String.raw`Câu (b) hỏi KTC $95\%$ cho **kỳ vọng** $\mu_A$ với $n_A = 10$, tổng thể chuẩn và **chưa biết** $\sigma_A^2$ (ở ý b chưa có giả thiết $\sigma = 0.9$!) $\implies$ phải dùng **Student-$t$** với bậc tự do $df = n_A - 1 = 9$. Với bài toán cỡ mẫu tối thiểu cho $\varepsilon < 0.2$, trình bày theo cả quy ước giữ phân vị $t_{0.975}^9$ sơ bộ lẫn xấp xỉ chuẩn cỡ mẫu lớn $z_{0.975} = 1.96$.`,
          String.raw`Câu (c) bổ sung giả thiết mới: biết độ lệch chuẩn tổng thể $\sigma_A = \sigma_B = 0.9\text{ cm}$ $\implies$ dùng tiêu chuẩn kiểm định $Z$ hai mẫu độc lập với mức ý nghĩa $\alpha = 1\%$ ($z_{0.995} = 2.5758$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $95\%$ cho tỷ lệ chi tiết máy A trong kho`,
            formula: String.raw`\begin{aligned}
n &= 200, \qquad k = 10 \implies \hat{p} = \frac{10}{200} = 0.0500 \\
1 - \alpha &= 0.95 \implies 1 - \frac{\alpha}{2} = 0.975 \implies z_{0.975} = 1.9600 \\
\varepsilon_p &= z_{0.975}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = 1.96 \times \sqrt{\frac{0.05 \times 0.95}{200}} = 1.96 \times 0.015411 \approx 0.0302 \\
\text{CI}_{95\%}(p_A) &= [\hat{p} - \varepsilon_p;\; \hat{p} + \varepsilon_p] = [0.0500 - 0.0302;\; 0.0500 + 0.0302] = [0.0198;\; 0.0802]
\end{aligned}`,
            condition: String.raw`Điều kiện xấp xỉ chuẩn thỏa: $n\hat{p} = 10 \ge 5$ và $n(1 - \hat{p}) = 190 \ge 5$. Vậy với độ tin cậy $95\%$, tỷ lệ chi tiết máy A trong kho nằm trong $[0.0198;\; 0.0802]$ (tức $1.98\%$ đến $8.02\%$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Đặc trưng mẫu máy A & KTC $95\%$ cho chiều dài trung bình $\mu_A$`,
            formula: String.raw`\begin{aligned}
n_A &= 10, \qquad \sum_{i=1}^{10} x_i = 245.9, \qquad \sum_{i=1}^{10} x_i^2 = 6054.21 \\
\bar{x}_A &= \frac{245.9}{10} = 24.5900\text{ cm} \\
s_A^2 &= \frac{6054.21 - 10 \times 24.59^2}{10 - 1} = \frac{7.529}{9} \approx 0.8366 \implies s_A = \sqrt{0.836556} \approx 0.9146\text{ cm} \\
df &= n_A - 1 = 9 \implies t_{0.975}^{9} = 2.2622 \quad (\text{Table p. 91}) \\
\varepsilon &= t_{0.975}^{9}\cdot\frac{s_A}{\sqrt{n_A}} = 2.2622 \times \frac{0.914634}{\sqrt{10}} \approx 0.6543\text{ cm} \\
\text{CI}_{95\%}(\mu_A) &= [24.5900 - 0.6543;\; 24.5900 + 0.6543] = [23.9357;\; 25.2443]\text{ cm}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Cỡ mẫu tối thiểu để sai số ước lượng $\varepsilon < 0.2\text{ cm}$`,
            formula: String.raw`\begin{aligned}
\text{Conservative } (t_{0.975}^{9} = 2.2622): \quad n &> \left(\frac{t_{0.975}^{9}\cdot s_A}{0.2}\right)^2 = \left(\frac{2.2622 \times 0.914634}{0.2}\right)^2 \approx 107.0278 \implies n_{\min} = 108 \\
\text{Large-sample } (z_{0.975} = 1.9600): \quad n &> \left(\frac{z_{0.975}\cdot s_A}{0.2}\right)^2 = \left(\frac{1.96 \times 0.914634}{0.2}\right)^2 \approx 80.3428 \implies n_{\min} = 81
\end{aligned}`,
            condition: String.raw`Theo quy ước giữ phân vị mẫu sơ bộ $t_{0.975}^{9}$ (Chương 5 Slide 22 HCMUS), cần khảo sát ít nhất **$108$ chi tiết** máy A; nếu dùng xấp xỉ chuẩn cỡ mẫu lớn ($n \ge 30$, thay $\sigma \approx s_A$) với $z_{0.975} = 1.96$, cần ít nhất **$81$ chi tiết** (dù dùng $s_A = 0.9146$ làm tròn 4 chữ số vẫn ra đúng $108$ và $81$).`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (c) — Kiểm định so sánh hai kỳ vọng $\mu_A$ và $\mu_B$ ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_A - \mu_B = 0 \qquad \text{vs.} \qquad H_1 : \mu_A - \mu_B \neq 0 \\
\sigma_A &= \sigma_B = 0.9\text{ cm}, \qquad n_A = 10, \quad n_B = 190, \quad \bar{x}_A = 24.59, \quad \bar{x}_B = 25.00 \\
z_0 &= \frac{\bar{x}_A - \bar{x}_B}{\sqrt{\dfrac{\sigma_A^2}{n_A} + \dfrac{\sigma_B^2}{n_B}}} = \frac{24.59 - 25.00}{\sqrt{\dfrac{0.9^2}{10} + \dfrac{0.9^2}{190}}} = \frac{-0.41}{\sqrt{0.081 + 0.004263}} = \frac{-0.41}{0.2920} \approx -1.4041 \\
z_{1 - \alpha/2} &= z_{0.995} \approx 2.5758 \quad (\text{table: } 2.576) \implies W_{0.01} = \{z_0 : |z_0| > 2.5758\}
\end{aligned}`,
            condition: String.raw`Vì $|z_0| = 1.4041 < 2.5758$ (với $p\text{-value} = 2[1 - \Phi(1.4041)] \approx 0.1603 > 0.01$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Ở mức ý nghĩa $1\%$, chưa thể kết luận các chi tiết do hai máy A và B sản xuất có chiều dài trung bình khác nhau.`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú kiểm tra chéo cho câu "Giả sử phương sai hai tổng thể bằng nhau" ở Câu 1(c)',
            content: String.raw`Vì đề đã cho rõ độ lệch chuẩn của cả hai máy đều là $\sigma_A = \sigma_B = 0.9\text{ cm}$, điều kiện $\sigma_A^2 = \sigma_B^2$ tự động thỏa mãn và ta dùng tiêu chuẩn $Z$ như trên. Ngay cả khi kiểm tra chéo bằng Pooled $t$-test dùng độ lệch chuẩn mẫu $(s_A = 0.9146,\; s_B = 0.85)$, ta thu được $S_p^2 = \frac{9(0.8366) + 189(0.85^2)}{198} = 0.7277 \implies S_p = 0.8530$ và $t_0 = -1.4814$ với $|t_0| < t_{0.995}^{198} \approx 2.6009$, vẫn cho **cùng một kết luận** là chưa bác bỏ $H_0$.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), dùng nhầm $z_{0.975} = 1.96$ thay vì phân vị Student $t_{0.975}^{9} = 2.2622$ cho mẫu nhỏ $n_A = 10$ chưa biết $\sigma_A$ (lưu ý dữ kiện $\sigma = 0.9$ chỉ được giả thiết riêng ở câu (c)!).`,
          String.raw`Trên máy tính Casio khi nhập $10$ số liệu máy A, đọc nhầm độ lệch chuẩn tổng thể $\sigma_x = 0.8677$ (chia $10$) thay vì độ lệch chuẩn mẫu hiệu chỉnh $s_x = 0.9146$ (chia $9$).`,
          String.raw`Ở câu (c), tra nhầm $z_{0.99} = 2.3263$ (một phía) thay vì $z_{0.995} = 2.5758$ (hai phía vì câu hỏi là "khác nhau hay không").`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'Đề thi thật · 1.1_CNTT_Ca2_CK1_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324cntt-q2',
        number: 2,
        section: 'Phần Thống kê suy luận — Ước lượng & Kiểm định (Câu 1–2 · 5.5 điểm)',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`Một công ty sản xuất thuốc diệt côn trùng muốn so sánh hiệu quả của hai loại thuốc. Các kỹ sư hóa chất chọn hai căn phòng có kích thước giống nhau và phun vào tương ứng hai loại thuốc diệt côn trùng $1$ và $2$. Sau đó ở mỗi phòng, họ thả vào $132$ con côn trùng các loại và đếm số côn trùng chết sau $1$ giờ. Kết quả cho thấy có $117$ côn trùng chết ở phòng $1$ và $112$ côn trùng chết ở phòng $2$.

(a) Với mức ý nghĩa $\alpha = 5\%$, có thể khẳng định rằng loại thuốc diệt côn trùng $1$ có hiệu quả diệt trên $90\%$ số lượng côn trùng hay không? Tính $p$-giá trị.
(b) Với dữ liệu thực nghiệm, ta có đủ bằng chứng để kết luận rằng hiệu quả của hai loại thuốc diệt côn trùng là như nhau hay không? $\alpha = 1\%$.`,
        rubricSteps: [
          {
            id: 'mth00044-2324cntt-q2-r1',
            label: String.raw`Câu (a1): Đặt đúng cặp giả thuyết một phía phải $H_0: p_1 = 0.90$, $H_1: p_1 > 0.90$ và tính đúng $\hat{p}_1 = 0.8864$, $z_0 = -0.5222$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324cntt-q2-r2',
            label: String.raw`Câu (a2): Lập miền bác bỏ $W_{0.05} = (1.6449;\; +\infty)$, tính đúng $p\text{-value} = 1 - \Phi(-0.5222) = \Phi(0.5222) \approx 0.6992$ (tra bảng $\Phi(0.52) = 0.6985$) và kết luận không thể khẳng định`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q2-r3',
            label: String.raw`Câu (b1): Đặt đúng giả thuyết hai phía $H_0: p_1 = p_2$, $H_1: p_1 \neq p_2$, tính $\hat{p}_2 = 0.8485$, tỷ lệ gộp $\hat{p} = 0.8674$ và thống kê $z_0 = 0.9074$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324cntt-q2-r4',
            label: String.raw`Câu (b2): Lập $W_{0.01} = \{|z_0| > 2.5758\}$, đối chiếu $|z_0| = 0.9074 < 2.5758$ và kết luận chưa bác bỏ $H_0$ (chưa có bằng chứng hiệu quả hai loại thuốc khác nhau)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Tóm tắt dữ kiện: Phòng 1 ($n_1 = 132$, $x_1 = 117 \implies \hat{p}_1 = 117/132 \approx 0.8864$); Phòng 2 ($n_2 = 132$, $x_2 = 112 \implies \hat{p}_2 = 112/132 \approx 0.8485$).`,
          String.raw`Câu (a) là kiểm định **tỷ lệ 1 mẫu** một phía phải ($H_1: p_1 > 0.90$). Chú ý **cái bẫy cực hiểm**: $\hat{p}_1 = 0.8864 < 0.90$ nên $z_0 < 0$! Vì $H_1$ là phía phải ($>$), công thức $p$-giá trị luôn là $p = 1 - \Phi(z_0) = \Phi(|z_0|) > 0.5$ — tuyệt đối không được lấy nhầm đuôi trái $\Phi(z_0)$!`,
          String.raw`Câu (b) là kiểm định **so sánh hai tỷ lệ độc lập** hai phía ($H_0: p_1 = p_2$ vs. $H_1: p_1 \neq p_2$) ở $\alpha = 1\%$: bắt buộc tính tỷ lệ gộp $\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}$ rồi dùng chuẩn tắc $Z$ với $z_{0.995} = 2.5758$.`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: String.raw`1. Câu (a) — Kiểm định tỷ lệ 1 mẫu ($H_1: p_1 > 0.90$, $\alpha = 5\%$)`,
            content: String.raw`Gọi $p_1$ là tỷ lệ côn trùng bị diệt sau $1$ giờ của loại thuốc $1$. Ta kiểm định cặp giả thuyết một phía phải:
$$H_0 : p_1 = 0.90 \qquad \text{vs.} \qquad H_1 : p_1 > 0.90$$
Kiểm tra điều kiện mẫu lớn dưới $H_0$: $n_1 p_0 = 132 \times 0.90 = 118.8 > 5$ và $n_1(1 - p_0) = 13.2 > 5$.`,
          },
          {
            type: 'formula',
            title: 'Tính thống kê $z_0$, miền bác bỏ và $p$-giá trị cho Câu (a)',
            formula: String.raw`\begin{aligned}
\hat{p}_1 &= \frac{117}{132} \approx 0.8864 \\
z_0 &= \frac{\hat{p}_1 - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n_1}}} = \frac{\dfrac{117}{132} - 0.90}{\sqrt{\dfrac{0.90 \times 0.10}{132}}} = \frac{-0.013636}{0.026112} \approx -0.5222 \\
W_{0.05} &= \{z_0 : z_0 > z_{0.95} = 1.6449\} \quad (\text{or } 1.645) \\
p\text{-value} &= P(Z \ge z_0) = 1 - \Phi(-0.5222) = \Phi(0.5222) \approx 0.6992 \quad (\text{table } \Phi(0.52) = 0.6985)
\end{aligned}`,
            condition: String.raw`Vì $z_0 = -0.5222 \notin W_{0.05}$ (và $p\text{-value} \approx 0.6985 > 0.05$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, **không thể khẳng định** loại thuốc diệt côn trùng $1$ có hiệu quả diệt trên $90\%$ số lượng côn trùng.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Kiểm định so sánh hai tỷ lệ độc lập ($\alpha = 1\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_1 - p_2 = 0 \qquad \text{vs.} \qquad H_1 : p_1 - p_2 \neq 0 \\
\hat{p}_1 &= \frac{117}{132} \approx 0.8864, \qquad \hat{p}_2 = \frac{112}{132} \approx 0.8485 \\
\hat{p} &= \frac{x_1 + x_2}{n_1 + n_2} = \frac{117 + 112}{132 + 132} = \frac{229}{264} \approx 0.8674 \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}} = \frac{0.886364 - 0.848485}{\sqrt{0.867424 \times 0.132576 \times \dfrac{2}{132}}} = \frac{0.037879}{0.041742} \approx 0.9074 \\
W_{0.01} &= \{z_0 : |z_0| > z_{0.995} = 2.5758\}
\end{aligned}`,
            condition: String.raw`Vì $|z_0| = 0.9074 < 2.5758$ (với $p\text{-value} = 2[1 - \Phi(0.91)] = 0.3628$, chính xác $0.3642 > 0.01$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, dữ liệu thực nghiệm **chưa cho thấy sự khác biệt** có ý nghĩa thống kê — hay chưa có bằng chứng bác bỏ nhận định hiệu quả của hai loại thuốc là như nhau.`,
          },
        ],
        pitfalls: [
          String.raw`Bẫy kinh điển ở Câu (a): thấy $z_0 = -0.5222$ âm nên tính nhầm $p\text{-value} = \Phi(-0.52) = 0.3015$! Vì đối thuyết là phía phải $H_1: p_1 > 0.90$, xác suất đuôi phải luôn là $1 - \Phi(-0.5222) = \Phi(0.5222) \approx 0.6985$ (rất lớn, hoàn toàn khớp việc tỷ lệ mẫu $88.64\%$ còn thấp hơn $90\%$).`,
          String.raw`Ở Câu (a), thay nhầm $\hat{p}_1(1-\hat{p}_1)$ vào mẫu số của $z_0$ thay vì $p_0(1-p_0) = 0.90 \times 0.10$ theo giả thuyết $H_0$.`,
          String.raw`Ở Câu (b), lưu ý cách phát biểu kết luận chuẩn thống kê: không bác bỏ $H_0: p_1 = p_2$ nghĩa là **chưa đủ bằng chứng bác bỏ** việc hiệu quả hai thuốc như nhau (không khẳng định tuyệt đối $p_1 = p_2$ như chân lý).`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · 1.1_CNTT_Ca2_CK1_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324cntt-q3',
        number: 3,
        section: 'Phần Hồi quy tuyến tính & Xác suất (Câu 3–4 · 4.5 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong một nghiên cứu về mối liên hệ giữa việc tiếp xúc tiếng ồn và bệnh tăng huyết áp, người ta cho một nhóm $n = 18$ người tiếp xúc với các nguồn âm thanh có cường độ khác nhau và ghi nhận được kết quả thực nghiệm như sau, trong đó $x$ là tiếng ồn (Đơn vị: dê-xi-ben) và $y$ là độ tăng huyết áp (Đơn vị: $1$ mì-li-mét thủy ngân):
$$\sum_{i=1}^{n} x_i = 1352; \qquad \sum_{i=1}^{n} y_i = 444.848; \qquad \sum_{i=1}^{n} x_i^2 = 106024,$$
$$\sum_{i=1}^{n} y_i^2 = 11460.641; \qquad \sum_{i=1}^{n} x_i y_i = 34853.976.$$

(a) Tìm phương trình đường thẳng hồi quy tuyến tính bằng phương pháp bình phương nhỏ nhất. Cho nhận xét về mô hình.
(b) Nếu một người tiếp xúc tiếng ồn có cường độ bằng $x = 68$ (dê-xi-ben) thì độ tăng huyết áp trung bình là bao nhiêu?
(c) Tính hệ số xác định $R^2$, từ đó suy ra hệ số tương quan mẫu và nhận xét về mối liên hệ tuyến tính giữa tiếng ồn và độ tăng huyết áp.`,
        rubricSteps: [
          {
            id: 'mth00044-2324cntt-q3-r1',
            label: String.raw`Tính đúng các đại lượng trung gian: $\bar{x} = 75.1111$, $\bar{y} = 24.7138$, $S_{xx} = 4473.7778$, $S_{yy} = 466.7664$, $S_{xy} = 1440.9484$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324cntt-q3-r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 = 0.3221$, $\hat{\beta}_0 = 0.5214$, viết phương trình $\hat{y} = 0.5214 + 0.3221x$ và nhận xét đúng chiều dương cùng ý nghĩa $\hat{\beta}_1$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324cntt-q3-r3',
            label: String.raw`Câu (b): Thế $x = 68$ vào phương trình hồi quy, tính đúng độ tăng huyết áp trung bình $\hat{y}(68) = 22.4234\text{ mmHg}$ (hoặc $22.4242$ nếu dùng hệ số đã làm tròn $4$ chữ số)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q3-r4',
            label: String.raw`Câu (c): Tính đúng $R^2 = 0.9943$ ($99.43\%$), suy ra $r = +\sqrt{R^2} = 0.9972$ (lấy dấu dương theo $\hat{\beta}_1 > 0$) và nhận xét mối liên hệ tuyến tính đồng biến rất mạnh`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Đề đã cho sẵn trọn bộ $6$ tổng cơ bản ($n, \sum x_i, \sum y_i, \sum x_i^2, \sum y_i^2, \sum x_i y_i$) — áp dụng thẳng hệ công thức Hồi quy tuyến tính đơn Trang 46 HCMUS.`,
          String.raw`Giữ tối đa chữ số trong máy tính khi tính $S_{xx}, S_{yy}, S_{xy}, \hat{\beta}_1, \hat{\beta}_0$ để tránh sai số tích lũy khi dự báo $\hat{y}(68)$.`,
          String.raw`Ở câu (c), sau khi tính $R^2 = \frac{SSR}{SST} = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}}$, nhớ kiểm tra **dấu** của hệ số tương quan $r$: vì $\hat{\beta}_1 > 0$ (hay $S_{xy} > 0$) nên chọn $r = +\sqrt{R^2}$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tính trung bình mẫu và các tổng $S_{xx}, S_{yy}, S_{xy}$',
            formula: String.raw`\begin{aligned}
\bar{x} &= \frac{1352}{18} \approx 75.1111\text{ dB}, \qquad \bar{y} = \frac{444.848}{18} \approx 24.7138\text{ mmHg} \\
S_{xx} &= \sum x_i^2 - \frac{(\sum x_i)^2}{n} = 106024 - \frac{1352^2}{18} = 106024 - 101550.2222 \approx 4473.7778 \\
S_{yy} &= \sum y_i^2 - \frac{(\sum y_i)^2}{n} = 11460.641 - \frac{444.848^2}{18} = 11460.641 - 10993.8746 \approx 466.7664 \\
S_{xy} &= \sum x_i y_i - \frac{(\sum x_i)(\sum y_i)}{n} = 34853.976 - \frac{1352 \times 444.848}{18} = 34853.976 - 33413.0276 \approx 1440.9484
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '2. Câu (a) — Phương trình đường thẳng hồi quy tuyến tính & Nhận xét',
            formula: String.raw`\begin{aligned}
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{1440.948444}{4473.777778} \approx 0.3221 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 24.713778 - 0.322088 \times 75.111111 \approx 0.5214 \\
\hat{y} &= 0.5214 + 0.3221x
\end{aligned}`,
            condition: String.raw`**Nhận xét mô hình:** Hệ số góc $\hat{\beta}_1 = 0.3221 > 0$ cho thấy cường độ tiếng ồn $x$ và độ tăng huyết áp $y$ có quan hệ **đồng biến**: khi cường độ tiếng ồn tăng thêm $1\text{ dB}$, độ tăng huyết áp trung bình tăng thêm khoảng $0.3221\text{ mmHg}$. Hệ số chặn $\hat{\beta}_0 = 0.5214$ cho giá trị dự báo hình thức khi $x = 0\text{ dB}$ (ngoài phạm vi thực nghiệm chính quanh $\bar{x} = 75.11\text{ dB}$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Dự báo độ tăng huyết áp trung bình tại $x = 68\text{ dB}$`,
            formula: String.raw`\hat{y}(68) = 0.521419 + 0.322088 \times 68 \approx 22.4234\text{ mmHg}`,
            condition: String.raw`Nếu thay trực tiếp hệ số đã làm tròn $4$ chữ số ($\hat{\beta}_0 = 0.5214,\; \hat{\beta}_1 = 0.3221$), ta thu được $\hat{y}(68) = 0.5214 + 0.3221(68) = 22.4242\text{ mmHg}$.`,
          },
          {
            type: 'formula',
            title: '4. Câu (c) — Hệ số xác định $R^2$, Hệ số tương quan mẫu $r$ & Nhận xét',
            formula: String.raw`\begin{aligned}
SSR &= \hat{\beta}_1 S_{xy} = 0.322088 \times 1440.948444 \approx 464.1117, \qquad SST = S_{yy} \approx 466.7664 \\
R^2 &= \frac{SSR}{SST} = \frac{464.111657}{466.766383} \approx 0.9943 \ (99.43\%) \\
r &= \operatorname{sgn}(\hat{\beta}_1)\sqrt{R^2} = +\sqrt{0.994313} \approx +0.9972
\end{aligned}`,
            condition: String.raw`**Nhận xét:** $R^2 = 0.9943$ chứng tỏ khoảng **$99.43\%$** sự biến thiên của độ tăng huyết áp được giải thích bởi mô hình hồi quy tuyến tính theo cường độ tiếng ồn (chỉ còn $0.57\%$ do yếu tố khác). Hệ số tương quan $r = +0.9972$ rất gần $+1$, khẳng định tiếng ồn và độ tăng huyết áp có **mối liên hệ tuyến tính đồng biến rất mạnh**, mô hình phù hợp rất tốt với dữ liệu.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm dấu phẩy thập phân trên đề gốc Việt Nam ($444,848$ nghĩa là $444.848$, không phải bốn trăm bốn mươi bốn nghìn!) — có thể phát hiện ngay nếu thấy $S_{yy} < 0$.`,
          String.raw`Tính nhầm $\hat{\beta}_1 = S_{xy}/S_{yy}$ thay vì $S_{xy}/S_{xx}$, hoặc quên kiểm tra dấu của $r$ theo dấu của $\hat{\beta}_1$.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề thi thật · 1.2_CNTT_Ca2_CK1_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324cntt-q4',
        number: 4,
        section: 'Phần Hồi quy tuyến tính & Xác suất (Câu 3–4 · 4.5 điểm)',
        kind: 'written',
        points: 1.5,
        prompt: String.raw`Giả sử thời gian $X$ (phút) để một sinh viên được chọn ngẫu nhiên hoàn thành một bài kiểm tra ngắn tuân theo phân phối chuẩn với trung bình $\mu = 14$ (phút) và phương sai $\sigma^2$. Biết rằng $10\%$ số sinh viên hoàn thành bài kiểm tra trong thời gian ít hơn $12$ phút.

(a) Tìm giá trị của $\sigma$.
(b) Nếu giảng viên chọn ngẫu nhiên $15$ sinh viên. Tìm xác suất có ít hơn $2$ sinh viên hoàn thành bài kiểm tra trong thời gian ít hơn $12$ phút.
(c) Nếu giảng viên chọn ngẫu nhiên $n$ sinh viên ($n > 100$). Bằng cách sử dụng xấp xỉ chuẩn có hiệu chỉnh liên tục, ta tính được xác suất để có ít hơn $9$ trong số $n$ sinh viên này sẽ hoàn thành bài kiểm tra trong thời gian ít hơn $12$ phút là $0.3085$. Tìm giá trị của $n$.`,
        rubricSteps: [
          {
            id: 'mth00044-2324cntt-q4-r1',
            label: String.raw`Câu (a): Chuẩn hóa $P(X < 12) = \Phi\left(\frac{12 - 14}{\sigma}\right) = 0.10$, tra $z_{0.10} = -1.2816$ (hoặc $-1.28$ theo bảng) và tính đúng $\sigma \approx 1.5606$ (hoặc $1.5625$ theo bảng)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q4-r2',
            label: String.raw`Câu (b): Nhận diện $Y \sim B(15;\; 0.10)$ và tính chính xác $P(Y < 2) = P(Y = 0) + P(Y = 1) = 0.5490$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324cntt-q4-r3',
            label: String.raw`Câu (c): Chuyển $P(Y < 9) = P(Y \le 8) \approx \Phi\left(\frac{8.5 - 0.1n}{0.3\sqrt{n}}\right) = 0.3085 = \Phi(-0.50)$, giải phương trình bậc hai $2t^2 - 3t - 170 = 0$ ra $\sqrt{n} = 10 \implies n = 100$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $X \sim \mathcal{N}(14, \sigma^2)$ và $P(X < 12) = 0.10 < 0.5 \implies$ phân vị $z$ mang dấu **âm**: $\Phi\left(\frac{-2}{\sigma}\right) = 0.10 \iff \Phi\left(\frac{2}{\sigma}\right) = 0.90$.`,
          String.raw`Câu (b): Số sinh viên hoàn thành trong ít hơn $12$ phút tuân theo phân phối Nhị thức $Y \sim B(15, 0.10)$. Lưu ý **"ít hơn $2$"** là $Y < 2 \iff Y \in \{0, 1\}$ (KHÔNG lấy $Y = 2$!).`,
          String.raw`Câu (c): Với $Y \sim B(n, 0.10)$, ta có $\mu_Y = 0.1n$ và $\sigma_Y = \sqrt{n(0.1)(0.9)} = 0.3\sqrt{n}$. Vì $Y < 9 \iff Y \le 8$, hiệu chỉnh liên tục lấy cận trên là $8 + 0.5 = 8.5$! Tra ngược $1 - 0.3085 = 0.6915 = \Phi(0.50) \implies z = -0.50$, đặt $t = \sqrt{n} > 0$ giải phương trình bậc hai cực đẹp.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm độ lệch chuẩn $\sigma$`,
            formula: String.raw`\begin{aligned}
P(X < 12) &= 0.10 \iff \Phi\!\left(\frac{12 - 14}{\sigma}\right) = 0.10 \iff 1 - \Phi\!\left(\frac{2}{\sigma}\right) = 0.10 \\
&\iff \Phi\!\left(\frac{2}{\sigma}\right) = 0.90 \implies \frac{2}{\sigma} = z_{0.90} \approx 1.2816 \quad (\text{table: } 1.28) \\
\sigma &= \frac{2}{1.2816} \approx 1.5606\text{ min} \qquad \left(\text{with table } 1.28:\; \sigma = \frac{2}{1.28} = 1.5625\text{ min}\right)
\end{aligned}`,
            condition: String.raw`Tra Bảng $\Phi(z)$ Trang 90: $\Phi(1.28) = 0.8997$ gần $0.9000$ nhất ($\Phi(1.29) = 0.9015$), nên dùng $z_{0.90} = 1.28$ cho $\sigma = 1.5625$ phút; dùng phân vị chính xác $1.2816$ cho $\sigma = 1.5606$ phút.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Phân phối Nhị thức $Y \sim B(15;\; 0.10)$`,
            formula: String.raw`\begin{aligned}
Y &\sim B(n = 15,\; p = 0.10) \\
P(Y < 2) &= P(Y = 0) + P(Y = 1) \\
&= \binom{15}{0}(0.10)^0(0.90)^{15} + \binom{15}{1}(0.10)^1(0.90)^{14} \\
&= 0.2059 + 0.3432 = 0.5490 \quad (\text{exact: } 0.549043)
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Giải ngược cỡ mẫu $n$ từ xấp xỉ chuẩn có hiệu chỉnh liên tục',
            formula: String.raw`\begin{aligned}
Y &\sim B(n,\; p = 0.10) \implies \mu_Y = 0.1n, \qquad \sigma_Y = \sqrt{n(0.1)(0.9)} = 0.3\sqrt{n} \\
P(Y < 9) &= P(Y \le 8) \approx P(Y_c \le 8.5) = \Phi\!\left(\frac{8.5 - 0.1n}{0.3\sqrt{n}}\right) = 0.3085 \\
\text{Since } \Phi(-0.50) &= 1 - \Phi(0.50) = 1 - 0.6915 = 0.3085: \\
\frac{8.5 - 0.1n}{0.3\sqrt{n}} &= -0.50 \iff 0.1n - 0.15\sqrt{n} - 8.5 = 0 \\
\text{Let } t &= \sqrt{n} > 0: \quad 2t^2 - 3t - 170 = 0 \\
\Delta &= (-3)^2 - 4(2)(-170) = 9 + 1360 = 1369 = 37^2 \\
t &= \frac{3 + 37}{4} = 10 \quad (\text{reject } t = -8.5 < 0) \implies n = t^2 = 100
\end{aligned}`,
            condition: String.raw`Kiểm tra lại: với $n = 100$, $\mu_Y = 10$, $\sigma_Y = 3$, ta có $\Phi\left(\frac{8.5 - 10}{3}\right) = \Phi(-0.50) = 0.3085$ chính xác tuyệt đối đến $4$ chữ số thập phân! (Ghi chú minh bạch: đề in điều kiện $(n > 100)$ nhưng biệt thức $\Delta = 37^2$ cho nghiệm nguyên duy nhất $n = 100$ — đây là lỗi viết dấu $>$ thay cho $\ge$ ở điều kiện gợi ý cỡ mẫu lớn của đề gốc.)`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), hiểu nhầm "ít hơn $2$" thành $P(Y \le 2)$ (cộng thừa số hạng $Y = 2$).`,
          String.raw`Ở câu (c), hiệu chỉnh liên tục sai thành $9.5$ hoặc $9.0$ thay vì $8.5$ (vì biến cố rời rạc $Y < 9 \iff Y \le 8$, nên cộng $0.5$ vào $8$ được $8.5$!).`,
          String.raw`Ở câu (c), quên dấu trừ của $z = -0.50$ khi $\Phi(z) = 0.3085 < 0.5$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề thi thật · 1.2_CNTT_Ca2_CK1_XSTK_2023_2024.jpg',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 — CK2 2023–2024 (11/07/2024 · Ca 1: 07g45 · 90 phút · 3 câu · 10.0đ)
  // Nguồn: 2.1_CK2_XSTK_2023_2024.jpg + 2.2_CK2_XSTK_2023_2024.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2023-2024-ck2',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật HK2 — 2023–2024 (Ca 1: 11/07/2024)',
    subtitle:
      '90 phút · Không dùng tài liệu · 3 câu tự luận từ dữ liệu thô: KTC & Kiểm định 1 mẫu, So sánh 2 mẫu độc lập (Pooled t & 2 tỷ lệ), Tương quan & Hồi quy',
    yearLabel: 'Đề thi thật · CK2 2023–2024',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      'Đề thi kết thúc học phần **Học kỳ 2 – Năm học 2023–2024** (Mã HP gốc: **MTH00040**, mã lưu trữ `CK2324-2`), ngày thi **11/07/2024 – Ca 1: 07g45**, thời gian làm bài **90 phút**.',
      'Ghi chú trên đề gốc: Sinh viên **KHÔNG được phép** sử dụng tài liệu khi làm bài.',
      'Bảng tra phân phối chuẩn tắc (Gauss) và phân phối Student $t$ xem ở các phụ lục của đề thi (Trang 90–91 HCMUS).',
      'Các phép tính toán cần **làm tròn đến 4 chữ số thập phân**; không viết đáp án dưới dạng phân số.',
      'Lưu ý minh bạch về bản đính chính viết tay trên ảnh đề gốc (`2.1_CK2_XSTK_2023_2024.jpg`, Câu 2): hai số liệu đầu của Pennsylvania in ban đầu là `155, 142` đã được đính chính tại phòng thi thành **`135, 132`** (và giải thích thêm *"phương sai đồng nhất (hai phương sai bằng nhau)"*), giúp điều kiện mẫu lớn cho câu 2(b) thỏa mãn (' + String.raw`$7, 5, 6, 6 \ge 5$` + '). Lời giải dùng bộ số liệu đã đính chính làm chuẩn và đính kèm đối chiếu đầy đủ cho cả bộ số liệu in gốc.',
    ],
    questions: [
      {
        id: 'mth00044-2324ck2-q1',
        number: 1,
        section: 'Phần 1 — Ước lượng & Kiểm định một mẫu (4.0 điểm)',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Các sinh viên tổ chức một cuộc thi ước tính độ dài của một phút mà không cần dựa vào đồng hồ đeo tay hoặc đồng hồ treo tường hay bất kỳ một thiết bị đo thời gian nào. Thời gian ước đoán (đơn vị: giây) của những người chơi được liệt kê bên dưới:
$$69 \quad 81 \quad 39 \quad 65 \quad 42 \quad 21 \quad 60 \quad 63 \quad 66 \quad 48 \quad 64 \quad 70 \quad 96 \quad 91 \quad 65 \quad 58$$
Giả sử rằng thời gian ước đoán của sinh viên tuân theo một phân phối chuẩn.

(a) Tìm khoảng tin cậy $95\%$ cho trung bình số giây dự đoán của các sinh viên.
(b) Sử dụng mức ý nghĩa $0.05$ để kiểm tra khẳng định rằng thời gian ước đoán của sinh viên là từ một tổng thể có giá trị trung bình bằng $60$ giây. Có vẻ như sinh viên khá giỏi trong việc ước tính một phút?
(c) Ban tổ chức dự định nhân rộng cuộc thi và sẽ trao quà cho những ai đoán số giây chính xác trong khoảng $\pm 5$ giây (tức là từ $55$ tới $65$ giây). Dựa trên kết quả thử nghiệm này, hãy tính khoảng tin cậy $95\%$ cho số người sẽ trúng thưởng nếu cuộc thi cũng có $16$ người tham gia.`,
        rubricSteps: [
          {
            id: 'mth00044-2324ck2-q1-r1',
            label: String.raw`Tính chính xác đặc trưng mẫu từ $n = 16$ giá trị: $\sum x_i = 998$, $\bar{x} = 62.3750$, $s^2 = 355.5833$, $s = 18.8569$ giây`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ck2-q1-r2',
            label: String.raw`Câu (a): Tra đúng $t_{0.975}^{15} = 2.1314$, tính sai số $\varepsilon = 10.0479$ và lập KTC $95\%$: $[52.3271;\; 72.4229]$ giây`,
            points: 1.0,
          },
          {
            id: 'mth00044-2324ck2-q1-r3',
            label: String.raw`Câu (b): Kiểm định $H_0: \mu = 60$ vs. $H_1: \mu \neq 60$, tính $t_0 = 0.5038$, so sánh $|t_0| < 2.1314$, chưa bác bỏ $H_0$ và nhận xét đúng cả trung bình lẫn độ phân tán lớn ($s \approx 18.86$ giây)`,
            points: 1.25,
          },
          {
            id: 'mth00044-2324ck2-q1-r4',
            label: String.raw`Câu (c): Đếm đúng $6/16$ người trong $[55;\; 65]$, lập KTC $95\%$ cho $p$ là $[0.1378;\; 0.6122]$, nhân $N = 16$ ra KTC cho số người trúng thưởng $[2.2045;\; 9.7955]$ người`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Đếm thật kỹ cỡ mẫu $n = 16$, bấm máy chế độ 1-Var lấy $\bar{x} = 62.375$ và độ lệch chuẩn mẫu hiệu chỉnh $s_x = 18.8569$ (chia $n - 1 = 15$).`,
          String.raw`Câu (a) và (b) đều có tổng thể chuẩn, chưa biết $\sigma^2$, $n = 16 \implies$ dùng **Student-$t$** với $df = 15$ và $t_{0.975}^{15} = 2.1314$. Chú ý liên hệ đối ngẫu: $60 \in [52.3271;\; 72.4229]$ nên câu (b) chắc chắn **không bác bỏ $H_0$**!`,
          String.raw`Câu (c) có 2 bước: (1) lọc các giá trị thỏa $55 \le x_i \le 65$ (lấy cả hai đầu mút $55$ và $65$!) để tìm $\hat{p} = 6/16 = 0.375$ và KTC $95\%$ cho tỷ lệ $p$; (2) đề hỏi KTC cho **số người sẽ trúng thưởng** trong $N = 16$ người $\implies$ nhân hai đầu mút của KTC tỷ lệ $p$ với $16$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Đặc trưng mẫu từ $16$ quan sát',
            formula: String.raw`\begin{aligned}
n &= 16, \qquad \sum_{i=1}^{16} x_i = 998, \qquad \sum_{i=1}^{16} x_i^2 = 67584 \\
\bar{x} &= \frac{998}{16} = 62.3750\text{ s} \\
s^2 &= \frac{67584 - 16 \times 62.375^2}{16 - 1} = \frac{5333.75}{15} \approx 355.5833 \\
s &= \sqrt{355.583333} \approx 18.8569\text{ s}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) — Khoảng tin cậy $95\%$ cho thời gian ước đoán trung bình $\mu$`,
            formula: String.raw`\begin{aligned}
df &= n - 1 = 15, \qquad 1 - \frac{\alpha}{2} = 0.975 \implies t_{0.975}^{15} = 2.1314 \quad (\text{Table p. 91}) \\
\varepsilon &= t_{0.975}^{15}\cdot\frac{s}{\sqrt{n}} = 2.1314 \times \frac{18.856917}{\sqrt{16}} = 2.1314 \times 4.714229 \approx 10.0479\text{ s} \\
\text{CI}_{95\%}(\mu) &= [62.3750 - 10.0479;\; 62.3750 + 10.0479] = [52.3271;\; 72.4229]\text{ s}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Kiểm định $H_0: \mu = 60$ ($\alpha = 0.05$) & Nhận xét`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu = 60 \qquad \text{vs.} \qquad H_1 : \mu \neq 60 \\
t_0 &= \frac{\bar{x} - \mu_0}{s / \sqrt{n}} = \frac{62.3750 - 60}{18.856917 / \sqrt{16}} = \frac{2.3750}{4.714229} \approx 0.5038 \\
W_{0.05} &= \{t_0 : |t_0| > t_{0.975}^{15} = 2.1314\}
\end{aligned}`,
            condition: String.raw`Vì $|t_0| = 0.5038 < 2.1314$ (với $p\text{-value} \approx 0.6217 > 0.05$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Về mặt **trung bình tổng thể**, chưa có bằng chứng cho thấy sinh viên ước đoán lệch khỏi $60$ giây ($\bar{x} = 62.375$ gần $60$). Tuy nhiên, độ lệch chuẩn mẫu rất lớn ($s \approx 18.86$ giây, dao động từ $21$ đến $96$ giây) và chỉ $6/16$ ($37.5\%$) đoán trong $\pm 5$ giây, nên xét từng cá nhân sinh viên thực tế ước tính khá phân tán (không đồng đều).`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (c) — KTC $95\%$ cho tỷ lệ $p$ và số người trúng thưởng (trên $N = 16$ người)`,
            formula: String.raw`\begin{aligned}
\text{Values in } [55;\; 65] &: \{65,\; 60,\; 63,\; 64,\; 65,\; 58\} \implies k = 6 \\
\hat{p} &= \frac{6}{16} = 0.3750 \qquad (n\hat{p} = 6 \ge 5,\; n(1-\hat{p}) = 10 \ge 5) \\
\varepsilon_p &= z_{0.975}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = 1.96 \times \sqrt{\frac{0.375 \times 0.625}{16}} = 1.96 \times 0.121031 \approx 0.2372 \\
\text{CI}_{95\%}(p) &= [0.3750 - 0.2372;\; 0.3750 + 0.2372] = [0.1378;\; 0.6122] \\
\text{CI}_{95\%}(16p) &= [16 \times 0.137780;\; 16 \times 0.612220] = [2.2045;\; 9.7955]
\end{aligned}`,
            condition: String.raw`Với độ tin cậy $95\%$, số người trúng thưởng kỳ vọng trong cuộc thi gồm $16$ người nằm trong khoảng **$[2.2045;\; 9.7955]$ người** (nếu nhân từ cận đã làm tròn $4$ chữ số $[0.1378;\; 0.6122]$ ra $[2.2048;\; 9.7952]$, tức khoảng từ $3$ đến $9$ người theo số nguyên).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (c), dừng lại ở khoảng tin cậy cho **tỷ lệ** $[0.1378;\; 0.6122]$ mà quên nhân với $N = 16$ để ra **số người sẽ trúng thưởng**.`,
          String.raw`Ở câu (c), đếm sót hai giá trị biên $65$ (xuất hiện **2 lần** trong dãy số liệu!) dẫn đến đếm sai $k = 4$ hoặc $k = 5$ thay vì $k = 6$.`,
          String.raw`Ở câu (b), chỉ kết luận "sinh viên giỏi" dựa vào không bác bỏ $H_0: \mu = 60$ mà không để ý độ phân tán $s = 18.86$ giây rất rộng.`,
        ],
        relatedTopicId: 'MTH00044-c5-t3',
        sourceTag: 'Đề thi thật · 2.1_CK2_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ck2-q2',
        number: 2,
        section: 'Phần 2 — Kiểm định so sánh hai mẫu độc lập (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nghiên cứu được thực hiện tại Mỹ trong thập niên $80$, về sự gia tăng chất phóng xạ trong răng sữa của trẻ em, cụ thể là chất strontium-90. Dữ liệu hàm lượng strontium-90 (đơn vị: $\text{mBq/gr}$ canxi) trong răng của $12$ trẻ em ở New York và ở Pennsylvania được thu thập như bảng bên dưới *(số liệu đã cập nhật theo bản đính chính tại phòng thi trên đề gốc: hai giá trị đầu của Pennsylvania sửa từ $155, 142$ thành $135, 132$)*.

Giả sử rằng, hàm lượng strontium-90 trong răng của trẻ em ở hai thành phố là tuân theo phân phối chuẩn, với phương sai đồng nhất *(hai phương sai bằng nhau)*.

(a) Sử dụng mức ý nghĩa $0.05$ để kiểm tra khẳng định rằng lượng strontium-90 trung bình của trẻ em Pennsylvania lớn hơn lượng trung bình của trẻ em New York.
(b) Một nhà nghiên cứu cho rằng, tỷ lệ trẻ em có hàm lượng strontium-90 trong răng từ $140\text{ mBq/gr}$ canxi trở lên là giống nhau cho hai thành phố. Bạn có đồng tình với nhận định này? Hãy kiểm định với mức ý nghĩa $0.05$.`,
        promptTable: {
          headers: ['Thành phố', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          rows: [
            ['**Pennsylvania** *(đính chính)*', '135', '132', '149', '130', '151', '163', '151', '142', '156', '133', '138', '161'],
            ['**New York**', '133', '140', '142', '131', '134', '129', '128', '140', '140', '140', '137', '143'],
          ],
        },
        rubricSteps: [
          {
            id: 'mth00044-2324ck2-q2-r1',
            label: String.raw`Tính đúng đặc trưng hai mẫu ($n_1 = n_2 = 12$): $\bar{x}_{PA} = 145.0833$, $s_{PA}^2 = 134.9924$; $\bar{x}_{NY} = 136.4167$, $s_{NY}^2 = 27.1742$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ck2-q2-r2',
            label: String.raw`Câu (a): Đặt đúng $H_0: \mu_1 = \mu_2$, $H_1: \mu_1 > \mu_2$, tính $S_p^2 = 81.0833$, $S_p = 9.0046$, $t_0 = 2.3576 > t_{0.95}^{22} = 1.7171 \implies$ bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'mth00044-2324ck2-q2-r3',
            label: String.raw`Câu (b1): Đếm đúng số trẻ $\ge 140$: Pennsylvania $7/12 = 0.5833$, New York $6/12 = 0.5000$, tính $\hat{p} = 13/24 = 0.5417$ và $z_0 = 0.4097$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ck2-q2-r4',
            label: String.raw`Câu (b2): Lập miền bác bỏ hai phía $W_{0.05} = \{|z_0| > 1.96\}$, đối chiếu $|z_0| = 0.4097 < 1.96$ và kết luận chưa bác bỏ $H_0$ (đồng tình với nhận định hai tỷ lệ như nhau)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Hai mẫu độc lập cỡ nhỏ ($n_1 = n_2 = 12$), tổng thể chuẩn, chưa biết $\sigma^2$ nhưng đề đã cho rõ **"phương sai đồng nhất (hai phương sai bằng nhau)"** $\implies$ áp dụng ngay **Pooled $t$-test** với bậc tự do $df = n_1 + n_2 - 2 = 22$!`,
          String.raw`Vì $n_1 = n_2 = 12$, phương sai gộp rút gọn cực nhanh thành trung bình cộng: $S_p^2 = \frac{s_1^2 + s_2^2}{2}$. Đối thuyết là một phía phải $H_1: \mu_1 - \mu_2 > 0 \implies$ tra cột $1 - \alpha = 0.95$ trên bảng Student Trang 91: $t_{0.95}^{22} = 1.7171$.`,
          String.raw`Câu (b): Đếm kỹ các giá trị **từ $140$ trở lên** ($\ge 140$, có tính đúng bằng $140$ — New York có tới bốn giá trị bằng $140$!). Sau đó thực hiện kiểm định hai phía so sánh hai tỷ lệ độc lập với mức ý nghĩa $\alpha = 0.05$ ($z_{0.975} = 1.96$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Đặc trưng mẫu của Pennsylvania ($X_1$) và New York ($X_2$)',
            formula: String.raw`\begin{aligned}
\text{Pennsylvania } (n_1 = 12) &: \quad \sum x_{1i} = 1741, \quad \sum x_{1i}^2 = 254075 \\
\bar{x}_1 &= \frac{1741}{12} \approx 145.0833, \qquad s_1^2 = \frac{254075 - \dfrac{1741^2}{12}}{11} \approx 134.9924 \implies s_1 \approx 11.6186 \\
\text{New York } (n_2 = 12) &: \quad \sum x_{2j} = 1637, \quad \sum x_{2j}^2 = 223613 \\
\bar{x}_2 &= \frac{1637}{12} \approx 136.4167, \qquad s_2^2 = \frac{223613 - \dfrac{1637^2}{12}}{11} \approx 27.1742 \implies s_2 \approx 5.2129
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) — Kiểm định Pooled $t$-test một phía phải ($\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu_1 - \mu_2 = 0 \qquad \text{vs.} \qquad H_1 : \mu_1 - \mu_2 > 0 \\
S_p^2 &= \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} = \frac{11(134.992424) + 11(27.174242)}{22} = 81.0833 \\
S_p &= \sqrt{81.083333} \approx 9.0046 \\
t_0 &= \frac{\bar{x}_1 - \bar{x}_2}{S_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} = \frac{145.083333 - 136.416667}{9.004628 \times \sqrt{\dfrac{2}{12}}} = \frac{8.666667}{3.676124} \approx 2.3576 \\
df &= n_1 + n_2 - 2 = 22 \implies t_{0.95}^{22} = 1.7171 \quad (\text{Table p. 91}) \implies W_{0.05} = (1.7171;\; +\infty)
\end{aligned}`,
            condition: String.raw`Vì $t_0 = 2.3576 > 1.7171$ (với $p\text{-value} \approx 0.0139 < 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ bằng chứng thống kê khẳng định lượng strontium-90 trung bình trong răng trẻ em Pennsylvania **lớn hơn** trẻ em New York.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Kiểm định so sánh hai tỷ lệ ($\ge 140\text{ mBq/gr}$, $\alpha = 0.05$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_1 - p_2 = 0 \qquad \text{vs.} \qquad H_1 : p_1 - p_2 \neq 0 \\
\text{PA } (\ge 140) &: \{149, 151, 163, 151, 142, 156, 161\} \implies x_1 = 7 \implies \hat{p}_1 = \frac{7}{12} \approx 0.5833 \\
\text{NY } (\ge 140) &: \{140, 142, 140, 140, 140, 143\} \implies x_2 = 6 \implies \hat{p}_2 = \frac{6}{12} = 0.5000 \\
\hat{p} &= \frac{7 + 6}{12 + 12} = \frac{13}{24} \approx 0.5417 \\
z_0 &= \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{12} + \dfrac{1}{12}\right)}} = \frac{0.583333 - 0.500000}{\sqrt{0.541667 \times 0.458333 \times \dfrac{1}{6}}} = \frac{0.083333}{0.203414} \approx 0.4097 \\
W_{0.05} &= \{z_0 : |z_0| > z_{0.975} = 1.9600\}
\end{aligned}`,
            condition: String.raw`Vì $|z_0| = 0.4097 < 1.9600$ (với $p\text{-value} = 2[1 - \Phi(0.41)] = 0.6818$, chính xác $0.6820 > 0.05$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, **đồng tình** với nhận định của nhà nghiên cứu (chưa có bằng chứng cho thấy tỷ lệ trẻ em có hàm lượng strontium-90 từ $140\text{ mBq/gr}$ trở lên khác nhau giữa hai thành phố).`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Đối chiếu với bộ số liệu in ban đầu (trước đính chính viết tay: 155, 142)',
            content: String.raw`Nếu giải theo hai số in ban đầu của Pennsylvania là ` + '`155, 142`' + String.raw` (chưa áp dụng bản đính chính ` + '`135, 132`' + String.raw` viết tay trên đề): $\bar{x}_1 = 147.5833$, $s_1^2 = 113.1742$, $S_p^2 = 70.1742$, $S_p = 8.3770$, $t_0 = 3.2652 > 1.7171$ (vẫn **bác bỏ $H_0$** ở câu a); ở câu b Pennsylvania có $9/12 = 0.7500$, $\hat{p} = 15/24 = 0.6250$, $z_0 = 1.2649 < 1.96$ (vẫn **chưa bác bỏ $H_0$**, nhưng khi đó $n_1(1-\hat{p}_1) = 3 < 5$ — đó chính là lý do phòng thi đính chính thành $135, 132$!).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), tra nhầm cột hai phía $t_{0.975}^{22} = 2.0739$ thay vì cột một phía $t_{0.95}^{22} = 1.7171$, hoặc quên trừ $2$ khi tính bậc tự do $df = 12 + 12 - 2 = 22$.`,
          String.raw`Ở câu (b), đọc sót cụm **"từ $140$ trở lên"** (dấu $\ge 140$) nên bỏ mất $4$ giá trị đúng bằng $140$ của New York!`,
        ],
        relatedTopicId: 'MTH00044-c7-t3',
        sourceTag: 'Đề thi thật · 2.1_CK2_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ck2-q3',
        number: 3,
        section: 'Phần 3 — Tương quan & Hồi quy tuyến tính đơn (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một nhóm các nhà nghiên cứu nghĩ rằng chỉ số IQ có thể bị ảnh hưởng bởi thể tích não (đơn vị: $\text{cm}^3$). Để làm sáng tỏ nghi vấn này, họ đã thực hiện một nghiên cứu, trong đó, họ đo chỉ số IQ và thể tích não của $11$ người tình nguyện viên. Kết quả như bảng bên dưới.

Dựa vào dữ liệu trên:
(a) Tìm hệ số tương quan tuyến tính giữa chỉ số IQ và thể tích não. Nhận xét về kết quả.
(b) Thiết lập mô hình hồi quy tuyến tính dự đoán chỉ số IQ theo thể tích não. Ước lượng các hệ số trong mô hình. Nhận xét và giải thích kết quả ước lượng của các hệ số.
(c) Nếu một người có thể tích não là $1200\text{ cm}^3$ thì chỉ số IQ sẽ có thể là bao nhiêu?
(d) Từ dữ liệu này, nhóm nghiên cứu đã tính được hệ số xác định $R^2$ cho mô hình xây dựng ở câu (b) là $0.1947$. Hãy giải thích kết quả này? Liệu rằng, mô hình được xây dựng có đủ tốt để dự đoán chỉ số IQ dựa trên thể tích não?`,
        promptTable: {
          headers: ['Biến đo', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
          rows: [
            ['**IQ** ($y$)', '87', '101', '103', '96', '101', '96', '93', '88', '97', '114', '113'],
            [String.raw`**Thể tích não** ($x$, $\text{cm}^3$)`, '1027', '1281', '1051', '1079', '1173', '1079', '1067', '1104', '1029', '1100', '1204'],
          ],
        },
        rubricSteps: [
          {
            id: 'mth00044-2324ck2-q3-r1',
            label: String.raw`Xác định đúng biến $x$ = Thể tích não, $y$ = IQ; tính chính xác $S_{xx} = 62860.7273$, $S_{yy} = 768.0000$, $S_{xy} = 3066.0000$ và Câu (a): $r = 0.4413$ kèm nhận xét tương quan dương mức trung bình – yếu`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ck2-q3-r2',
            label: String.raw`Câu (b): Ước lượng đúng $\hat{\beta}_1 = 0.0488$, $\hat{\beta}_0 = 44.9313$, viết mô hình $\hat{y} = 44.9313 + 0.0488x$ và giải thích đúng ý nghĩa của $\hat{\beta}_1$ và $\hat{\beta}_0$`,
            points: 1.0,
          },
          {
            id: 'mth00044-2324ck2-q3-r3',
            label: String.raw`Câu (c): Dự báo đúng chỉ số IQ khi $x = 1200\text{ cm}^3$ là $\hat{y}(1200) \approx 103.4606$ (hoặc $103.4913$ nếu dùng hệ số đã làm tròn $4$ chữ số)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324ck2-q3-r4',
            label: String.raw`Câu (d): Giải thích đúng $R^2 = 0.1947$ ($19.47\%$ biến thiên IQ giải thích bởi thể tích não; $80.53\%$ do yếu tố khác) và kết luận mô hình **chưa đủ tốt** để dự đoán IQ`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`**Chú ý bẫy đảo hàng cực quan trọng:** Trong bảng đề bài, hàng trên là **IQ**, hàng dưới là **Thể tích não**, nhưng câu (b) yêu cầu dự đoán **chỉ số IQ theo thể tích não** $\implies$ phải gán **$x$ = Thể tích não** (biến độc lập) và **$y$ = chỉ số IQ** (biến phụ thuộc)!`,
          String.raw`Một mẹo tự kiểm tra tuyệt vời ngay trong phòng thi: sau khi bấm máy tính ra $r = 0.4413$, bình phương lên được $r^2 = 0.4413^2 = 0.1947$ — **khớp chính xác** con số $R^2 = 0.1947$ mà đề in sẵn ở câu (d)!`,
          String.raw`Khi dự báo tại $x = 1200$, nên giữ nguyên độ chính xác máy tính của $\hat{\beta}_1 = 3066 / 62860.7273 \approx 0.048774$ rồi mới nhân $1200$ để tránh sai số làm tròn.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tính $6$ tổng cơ bản và $S_{xx}, S_{yy}, S_{xy}$ ($x$: Thể tích não, $y$: IQ)',
            formula: String.raw`\begin{aligned}
n &= 11, \qquad \sum x_i = 12194, \qquad \sum y_i = 1089 \\
\sum x_i^2 &= 13580464, \qquad \sum y_i^2 = 108579, \qquad \sum x_i y_i = 1210272 \\
\bar{x} &= \frac{12194}{11} \approx 1108.5455\text{ cm}^3, \qquad \bar{y} = \frac{1089}{11} = 99.0000 \\
S_{xx} &= 13580464 - \frac{12194^2}{11} = 13580464 - 13517603.2727 \approx 62860.7273 \\
S_{yy} &= 108579 - \frac{1089^2}{11} = 108579 - 107811 = 768.0000 \\
S_{xy} &= 1210272 - \frac{12194 \times 1089}{11} = 1210272 - 1207206 = 3066.0000
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '2. Câu (a) — Hệ số tương quan tuyến tính $r$ & Nhận xét',
            formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{3066}{\sqrt{62860.7273 \times 768}} = \frac{3066}{6948.1684} \approx 0.4413`,
            condition: String.raw`**Nhận xét:** $r = +0.4413 > 0$ cho thấy chỉ số IQ và thể tích não có tương quan tuyến tính **dương (đồng biến)** ở mức **trung bình yếu** (không đủ chặt; kiểm tra chéo $r^2 = 0.441267^2 \approx 0.1947$, khớp chính xác đề câu d!).`,
          },
          {
            type: 'formula',
            title: '3. Câu (b) — Mô hình hồi quy tuyến tính & Giải thích hệ số',
            formula: String.raw`\begin{aligned}
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{3066}{62860.727273} \approx 0.0488 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = 99 - 0.048774 \times 1108.545455 \approx 44.9313 \\
\hat{y} &= 44.9313 + 0.0488x
\end{aligned}`,
            condition: String.raw`**Giải thích hệ số:** (1) $\hat{\beta}_1 \approx 0.0488 > 0$: khi thể tích não tăng thêm $1\text{ cm}^3$, chỉ số IQ trung bình tăng thêm khoảng $0.0488$ điểm (hay tăng $100\text{ cm}^3$ tương ứng tăng khoảng $4.88$ điểm IQ). (2) $\hat{\beta}_0 \approx 44.9313$: là tung độ gốc hình thức tại $x = 0\text{ cm}^3$; không có ý nghĩa thực tế trực tiếp vì thể tích não người không thể bằng $0\text{ cm}^3$ (dữ liệu chỉ quan sát trong khoảng $1027$–$1281\text{ cm}^3$).`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (c) — Dự báo chỉ số IQ khi thể tích não $x = 1200\text{ cm}^3$`,
            formula: String.raw`\hat{y}(1200) = 44.931259 + 0.048774 \times 1200 \approx 103.4606`,
            condition: String.raw`Nếu thay trực tiếp các hệ số đã làm tròn $4$ chữ số ($\hat{\beta}_0 = 44.9313,\; \hat{\beta}_1 = 0.0488$), ta thu được $\hat{y}(1200) = 44.9313 + 0.0488(1200) = 103.4913$ (chỉ số IQ dự báo vào khoảng $103.5$).`,
          },
          {
            type: 'text',
            title: '5. Câu (d) — Giải thích $R^2 = 0.1947$ & Đánh giá độ phù hợp mô hình',
            content: String.raw`Hệ số xác định $R^2 = 0.1947$ ($19.47\%$) có nghĩa là **chỉ khoảng $19.47\%$ sự biến thiên của chỉ số IQ** trong mẫu được giải thích bởi mối quan hệ tuyến tính với thể tích não; còn lại tới **$80.53\%$** sự biến thiên của chỉ số IQ là do các yếu tố khác ngoài mô hình (môi trường, giáo dục, di truyền, cấu trúc nơ-ron...) hoặc nhiễu ngẫu nhiên.

**Kết luận:** Vì $R^2 = 0.1947$ rất thấp (và cỡ mẫu $n = 11$ nhỏ), **mô hình được xây dựng KHÔNG đủ tốt** để dự đoán chính xác chỉ số IQ chỉ dựa trên thể tích não.`,
          },
        ],
        pitfalls: [
          String.raw`Bẫy chí mạng: nhập nhầm hàng trên (IQ) làm $x$ và hàng dưới (Thể tích não) làm $y$! Dù $r$ đối xứng không đổi, nhưng phương trình hồi quy $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ và dự báo tại $x = 1200$ sẽ sai hoàn toàn.`,
          String.raw`Làm tròn quá sớm $\hat{\beta}_1 \approx 0.049$ trước khi nhân $x = 1200$ khiến sai số dự báo lệch tới hơn $0.3$ điểm.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề thi thật · 2.2_CK2_XSTK_2023_2024.jpg',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 — AI (GK/CK HK2 2023–2024 · 27/04/2024 · 60 phút · 4 câu · 10.0đ)
  // Nguồn: AI_1_CK_XSTK_2023_2024.jpg + AI_2_CK_XSTK_2023_2024.jpg + AI_3_CK_XSTK_2023_2024.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2023-2024-ai',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật lớp AI — HK2 2023–2024 (Chuyên sâu Phần Xác suất)',
    subtitle:
      'Ngày thi 27/04/2024 (Ca 1: 07g45) · 60 phút · 4 câu tự luận: Bảng chéo XS có điều kiện, BNN liên tục & Y = X²+1, Chuẩn & Nhị thức, Poisson',
    yearLabel: 'Đề thi thật · AI (HK2 2023–2024)',
    format: 'written',
    durationMinutes: 60,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      'Đề thi **Học kỳ 2 – Năm học 2023–2024** (tiêu đề in *Đề thi Kết thúc học phần*, mã lưu trữ ghi tay `GK 2324.2 MTH00040`, lưu trữ thư mục đề thi ngành AI), ngày thi **27/04/2024 – Ca 1: 07g45**, thời gian làm bài **60 phút**.',
      'Ghi chú trên đề gốc: Sinh viên **KHÔNG được phép** sử dụng tài liệu khi làm bài.',
      'Phụ lục 1 (Trang 3/3 của đề gốc, file `AI_3_CK_XSTK_2023_2024.jpg`) đính kèm **Bảng tra phân phối chuẩn tắc (Gauss)** ' + String.raw`$\Phi(z) = \mathbb{P}(Z \le z)$ cho $z$ từ $0.00$ đến $3.99$.`,
      'Các phép tính toán cần **làm tròn đến 4 chữ số thập phân**; không viết đáp án dưới dạng phân số.',
    ],
    questions: [
      {
        id: 'mth00044-2324ai-q1',
        number: 1,
        section: 'Phần 1 — Xác suất & Biến ngẫu nhiên liên tục (Câu 1–2 · 6.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một công ty bảo hiểm thực hiện khảo sát trên diện rộng về tình trạng sức khỏe và việc mua bảo hiểm sức khỏe của một cộng đồng dân cư. Kết quả được tổng hợp ở bảng bên dưới.

Dựa vào bảng tổng hợp trên, hãy tính xác suất trong các trường hợp sau:
(a) Gặp một người có sức khỏe yếu?
(b) Gặp một người không mua bảo hiểm sức khỏe?
(c) Gặp một người có sức khỏe yếu khi biết người đó không mua bảo hiểm sức khỏe?`,
        promptTable: {
          headers: ['Bảo hiểm sức khỏe \\ Tình trạng sức khỏe', 'Hoàn hảo', 'Rất tốt', 'Tốt', 'Tương đối', 'Yếu'],
          rows: [
            ['**Không**', '459', '727', '854', '385', '99'],
            ['**Có**', '4198', '6245', '4821', '1634', '578'],
            ['**Tổng cộng**', '4657', '6972', '5675', '2019', '677'],
          ],
        },
        rubricSteps: [
          {
            id: 'mth00044-2324ai-q1-r1',
            label: String.raw`Tính đúng tổng quy mô cộng đồng $N = 20000$ và tổng hai hàng: Không bảo hiểm $= 2524$, Có bảo hiểm $= 17476$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q1-r2',
            label: String.raw`Câu (a): Tính đúng $P(\text{Weak}) = \frac{677}{20000} = 0.03385 \approx 0.0339$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q1-r3',
            label: String.raw`Câu (b): Tính đúng $P(\text{No}) = \frac{2524}{20000} = 0.1262$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q1-r4',
            label: String.raw`Câu (c): Áp dụng công thức xác suất có điều kiện tính đúng $P(\text{Weak} \mid \text{No}) = \frac{99}{2524} \approx 0.0392$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Bảng gốc chỉ cho sẵn tổng cột, chưa cho tổng hàng và tổng toàn bảng — bước đầu tiên là cộng tổng toàn cộng đồng $N$ và tổng hàng "Không".`,
          String.raw`Gọi $A$: "người có sức khỏe yếu", $B$: "người không mua bảo hiểm sức khỏe". Câu (a) hỏi $P(A)$, câu (b) hỏi $P(B)$, và câu (c) hỏi **xác suất có điều kiện** $P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)}$.`,
          String.raw`Chú ý yêu cầu đề bài: không để kết quả dưới dạng phân số, làm tròn đến $4$ chữ số thập phân!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Tổng số người khảo sát và tổng các hàng',
            formula: String.raw`\begin{aligned}
N &= 4657 + 6972 + 5675 + 2019 + 677 = 20000 \\
n(B) &= 459 + 727 + 854 + 385 + 99 = 2524 \\
n(\bar{B}) &= 4198 + 6245 + 4821 + 1634 + 578 = 17476 \quad (2524 + 17476 = 20000)
\end{aligned}`,
            condition: String.raw`Gọi $A$ là biến cố "gặp một người có sức khỏe yếu" và $B$ là biến cố "gặp một người không mua bảo hiểm sức khỏe".`,
          },
          {
            type: 'formula',
            title: '2. Câu (a), (b) và (c) — Tính các xác suất biên và có điều kiện',
            formula: String.raw`\begin{aligned}
\text{(a)}\quad P(A) &= \frac{677}{20000} = 0.03385 \approx 0.0339 \\
\text{(b)}\quad P(B) &= \frac{2524}{20000} = 0.1262 \\
\text{(c)}\quad P(A \mid B) &= \frac{P(A \cap B)}{P(B)} = \frac{99 / 20000}{2524 / 20000} = \frac{99}{2524} \approx 0.0392
\end{aligned}`,
            condition: String.raw`Nhận xét nhanh: tỷ lệ người sức khỏe yếu trong nhóm không mua bảo hiểm ($3.92\%$) cao hơn nhẹ so với tỷ lệ chung toàn cộng đồng ($3.39\%$).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (c), nhầm $P(A \mid B)$ thành xác suất giao $P(A \cap B) = \frac{99}{20000} = 0.0050$ (chia nhầm cho $20000$ thay vì chia cho $n(B) = 2524$), hoặc đảo ngược thành $P(B \mid A) = \frac{99}{677} = 0.1462$.`,
          String.raw`Để kết quả dạng phân số $\frac{99}{2524}$ mà quên đổi sang số thập phân $4$ chữ số theo yêu cầu in đậm ở phần Chú ý của đề.`,
        ],
        relatedTopicId: 'MTH00044-c1-t3',
        sourceTag: 'Đề thi thật · AI_1_CK_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ai-q2',
        number: 2,
        section: 'Phần 1 — Xác suất & Biến ngẫu nhiên liên tục (Câu 1–2 · 6.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho $X$ là một biến ngẫu nhiên liên tục, có hàm mật độ xác suất như sau:
$$f(x) = \begin{cases} C\dfrac{1}{x^2}, & \text{if } 1 < x < 70 \\ 0, & \text{if } x \le 1 \text{ or } x \ge 70 \end{cases}$$

(a) Tìm hằng số $C$.
(b) Tính xác suất $\mathbb{P}(X > 35)$.
(c) Đặt $Y = X^2 + 1$. Hãy tính trung bình và phương sai của $Y$.`,
        rubricSteps: [
          {
            id: 'mth00044-2324ai-q2-r1',
            label: String.raw`Câu (a): Giải $\int_1^{70} C x^{-2}\,dx = 1$ ra $C = \frac{70}{69} \approx 1.0145$ (và kiểm tra $f(x) \ge 0$)`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q2-r2',
            label: String.raw`Câu (b): Tính $\mathbb{P}(X > 35) = \int_{35}^{70} \frac{70}{69x^2}\,dx = \frac{1}{69} \approx 0.0145$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q2-r3',
            label: String.raw`Câu (c1): Tính đúng $\mathbb{E}(X^2) = 70$ và suy ra trung bình $\mathbb{E}(Y) = \mathbb{E}(X^2) + 1 = 71$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q2-r4',
            label: String.raw`Câu (c2): Tính đúng $\mathbb{E}(X^4) = 115990$ và phương sai $\mathrm{Var}(Y) = \mathrm{Var}(X^2) = 115990 - 70^2 = 111090$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a) dùng tính chất chuẩn hóa $\int_1^{70} \frac{C}{x^2}\,dx = 1$ với nguyên hàm $\int x^{-2}\,dx = -x^{-1}$.`,
          String.raw`Câu (b) tích phân từ $35$ đến $70$ (lưu ý $f(x) = 0$ với $x \ge 70$ nên cận trên là $70$, KHÔNG phải $+\infty$!).`,
          String.raw`Câu (c) dùng công thức kỳ vọng hàm của BNN $\mathbb{E}[g(X)] = \int g(x)f(x)\,dx$ và tính chất **phương sai bất biến với hằng số cộng**: $\mathrm{Var}(X^2 + 1) = \mathrm{Var}(X^2) = \mathbb{E}(X^4) - [\mathbb{E}(X^2)]^2$! Giữ nguyên phân số $C = \frac{70}{69}$ trong quá trình tính sẽ thấy $69$ triệt tiêu hoàn toàn cho ra các số nguyên tuyệt đẹp ($71$ và $111090$)!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Tìm hằng số chuẩn hóa $C$',
            formula: String.raw`\begin{aligned}
\int_{-\infty}^{+\infty} f(x)\,dx = 1 &\iff \int_{1}^{70} \frac{C}{x^2}\,dx = 1 \\
&\iff C\left[-\frac{1}{x}\right]_{1}^{70} = C\left(1 - \frac{1}{70}\right) = \frac{69}{70}C = 1 \\
&\implies C = \frac{70}{69} \approx 1.0145
\end{aligned}`,
            condition: String.raw`Với $C = \frac{70}{69} > 0$, rõ ràng $f(x) \ge 0$ với mọi $x \in \mathbb{R}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Tính xác suất $\mathbb{P}(X > 35)$`,
            formula: String.raw`\begin{aligned}
\mathbb{P}(X > 35) &= \int_{35}^{70} \frac{70}{69}\cdot\frac{1}{x^2}\,dx = \frac{70}{69}\left[-\frac{1}{x}\right]_{35}^{70} \\
&= \frac{70}{69}\left(\frac{1}{35} - \frac{1}{70}\right) = \frac{70}{69}\cdot\frac{1}{70} = \frac{1}{69} \approx 0.0145
\end{aligned}`,
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Trung bình và Phương sai của $Y = X^2 + 1$',
            formula: String.raw`\begin{aligned}
\mathbb{E}(X^2) &= \int_{1}^{70} x^2 \cdot \frac{70}{69x^2}\,dx = \frac{70}{69}\int_{1}^{70} 1\,dx = \frac{70}{69}(70 - 1) = 70 \\
\mathbb{E}(Y) &= \mathbb{E}(X^2 + 1) = \mathbb{E}(X^2) + 1 = 70 + 1 = 71 \\
\mathbb{E}(X^4) &= \int_{1}^{70} x^4 \cdot \frac{70}{69x^2}\,dx = \frac{70}{69}\int_{1}^{70} x^2\,dx = \frac{70}{69}\left[\frac{x^3}{3}\right]_{1}^{70} \\
&= \frac{70}{69}\cdot\frac{70^3 - 1}{3} = \frac{70}{69}\cdot\frac{69(70^2 + 70 + 1)}{3} = 70 \times \frac{4971}{3} = 70 \times 1657 = 115990 \\
\mathrm{Var}(Y) &= \mathrm{Var}(X^2 + 1) = \mathrm{Var}(X^2) = \mathbb{E}(X^4) - [\mathbb{E}(X^2)]^2 \\
&= 115990 - 70^2 = 115990 - 4900 = 111090
\end{aligned}`,
            condition: String.raw`Kết quả cực đẹp: $\mathbb{E}(Y) = 71$ và $\mathrm{Var}(Y) = 111090$ (cả hai đều là số nguyên chính xác!).`,
          },
        ],
        pitfalls: [
          String.raw`Dùng số làm tròn $C \approx 1.0145$ thế vào tích phân $\mathbb{E}(X^4)$ thay vì giữ nguyên phân số $C = \frac{70}{69}$ sẽ gây sai số tới hàng chục đơn vị (ra $115990.8$ thay vì đúng $115990$)!`,
          String.raw`Nhầm $\mathrm{Var}(X^2 + 1) = [\mathrm{Var}(X)]^2$ — phương sai KHÔNG đi qua hàm phi tuyến $X^2$; bắt buộc tính $\mathbb{E}(X^4) - [\mathbb{E}(X^2)]^2$.`,
        ],
        relatedTopicId: 'MTH00044-c2-t3',
        sourceTag: 'Đề thi thật · AI_1_CK_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ai-q3',
        number: 3,
        section: 'Phần 2 — Phân phối Chuẩn, Nhị thức & Poisson (Câu 3–4 · 4.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Giả sử trọng lượng hành lý ký gửi của hành khách đi máy bay tuân theo phân phối chuẩn với trung bình $20.41\text{ kg}$ và độ lệch chuẩn $1.45\text{ kg}$. Hầu hết các hãng hàng không đều tính phí hành lý nặng hơn $22.67\text{ kg}$.

(a) Xác định bao nhiêu phần trăm hành khách đi máy bay phải chịu khoản phí này.
(b) Giả sử rằng trong một chuyến bay có $200$ hành khách. Cân nặng hành lý của từng hành khách là độc lập nhau. Gọi $Y$ là số lượng hành khách bị phạt vì có hành lý nặng hơn $22.67\text{ kg}$. Hãy xác định phân phối xác suất của $Y$, và tính xác suất cho việc có từ $10$ tới $20$ hành khách bị phạt, tức là $\mathbb{P}(10 \le Y \le 20)$.`,
        rubricSteps: [
          {
            id: 'mth00044-2324ai-q3-r1',
            label: String.raw`Câu (a): Chuẩn hóa $z = \frac{22.67 - 20.41}{1.45} \approx 1.56$, tra Phụ lục 1 ($\Phi(1.56) = 0.9406$) và tính $p = 1 - 0.9406 = 0.0594$ ($5.94\%$)`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ai-q3-r2',
            label: String.raw`Câu (b1): Xác định đúng phân phối Nhị thức $Y \sim B(n = 200,\; p = 0.0594)$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324ai-q3-r3',
            label: String.raw`Câu (b2): Tính chính xác $\mathbb{P}(10 \le Y \le 20) = \sum_{k=10}^{20}\binom{200}{k}p^k(1-p)^{200-k} = 0.7465$ (hoặc bằng xấp xỉ chuẩn có hiệu chỉnh liên tục ra $0.7562$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): $X \sim \mathcal{N}(20.41;\; 1.45^2)$. Tính $z = \frac{22.67 - 20.41}{1.45} = 1.5586 \approx 1.56$, sau đó tra trực tiếp Phụ lục 1 (` + '`AI_3`' + String.raw`): $\Phi(1.56) = 0.9406$.`,
          String.raw`Câu (b): $200$ hành khách độc lập, mỗi người bị phạt với cùng xác suất $p = 0.0594 \implies Y \sim B(200;\; 0.0594)$.`,
          String.raw`Để tính $\mathbb{P}(10 \le Y \le 20)$: ta có thể tính **chính xác** tổng nhị thức $11$ số hạng (bấm ` + '`Σ`' + String.raw` trên máy Casio được $0.7465$), hoặc dùng **xấp xỉ chuẩn có hiệu chỉnh liên tục** (vì $np = 11.88 \ge 5$ và $n(1-p) = 188.12 \ge 5$) bằng Bảng Phụ lục 1 (ra $0.7562$). Trình bày cả hai để sinh viên nắm trọn điểm mọi barem!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: '1. Câu (a) — Tỷ lệ phần trăm hành khách bị tính phí hành lý',
            formula: String.raw`\begin{aligned}
X &\sim \mathcal{N}(\mu = 20.41,\; \sigma^2 = 1.45^2) \\
p = \mathbb{P}(X > 22.67) &= 1 - \Phi\!\left(\frac{22.67 - 20.41}{1.45}\right) = 1 - \Phi(1.5586) \\
&\approx 1 - \Phi(1.56) = 1 - 0.9406 = 0.0594 \ (5.94\%)
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1 (` + '`AI_3`' + String.raw`): hàng ` + '`1,5`' + String.raw`, cột ` + '`0,06`' + String.raw` cho $\Phi(1.56) = 0.9406$. Vậy có **$5.94\%$** hành khách phải chịu phí (giá trị không làm tròn $z$: $5.95\%$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Phân phối của $Y$ và tính chính xác $\mathbb{P}(10 \le Y \le 20)$`,
            formula: String.raw`\begin{aligned}
Y &\sim B(n = 200,\; p = 0.0594) \\
\mathbb{P}(10 \le Y \le 20) &= \sum_{k=10}^{20} \binom{200}{k}(0.0594)^k(1 - 0.0594)^{200 - k} \approx 0.7465
\end{aligned}`,
            condition: String.raw`Tổng nhị thức chính xác với $p = 0.0594$ bằng **$0.7465$** (với $p = 0.059543$ chưa làm tròn bằng $0.7489$).`,
          },
          {
            type: 'formula',
            title: '3. Câu (b) — Cách 2: Xấp xỉ Nhị thức bằng Chuẩn (có hiệu chỉnh liên tục)',
            formula: String.raw`\begin{aligned}
\mu_Y &= np = 200 \times 0.0594 = 11.88 \ge 5, \qquad n(1 - p) = 188.12 \ge 5 \\
\sigma_Y &= \sqrt{np(1 - p)} = \sqrt{200 \times 0.0594 \times 0.9406} \approx 3.3428 \\
\mathbb{P}(10 \le Y \le 20) &\approx \mathbb{P}(9.5 \le Y_c \le 20.5) \\
&= \Phi\!\left(\frac{20.5 - 11.88}{3.3428}\right) - \Phi\!\left(\frac{9.5 - 11.88}{3.3428}\right) \\
&= \Phi(2.5787) - \Phi(-0.7120) \approx \Phi(2.58) - [1 - \Phi(0.71)] \\
&= 0.9951 + 0.7611 - 1 = 0.7562
\end{aligned}`,
            condition: String.raw`Tra Phụ lục 1 (` + '`AI_3`' + String.raw`): $\Phi(2.58) = 0.9951$ và $\Phi(0.71) = 0.7611 \implies 0.7562$ (sai lệch nhẹ $+0.0097$ so với tổng nhị thức chính xác $0.7465$ do $p = 0.0594$ nhỏ làm phân phối nhị thức hơi lệch phải).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), quên lấy $1 - \Phi(1.56)$ mà trả lời thẳng $94.06\%$ (đó là tỷ lệ hành khách **không** bị phạt!).`,
          String.raw`Ở câu (b), nếu dùng xấp xỉ chuẩn mà quên hiệu chỉnh liên tục $[9.5;\; 20.5]$, kết quả bị tụt xuống chỉ còn $0.7048$ (lệch tới $0.042$ so với giá trị đúng $0.7465$!).`,
        ],
        relatedTopicId: 'MTH00044-c2-t6',
        sourceTag: 'Đề thi thật · AI_2_CK_XSTK_2023_2024.jpg & AI_3_CK_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ai-q4',
        number: 4,
        section: 'Phần 2 — Phân phối Chuẩn, Nhị thức & Poisson (Câu 3–4 · 4.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một quán cà phê phục vụ trung bình $75$ khách hàng mỗi giờ vào giờ cao điểm buổi sáng.

(a) Phân phối xác suất nào là thích hợp nhất để tính xác suất mà một số lượng khách hàng nhất định đến trong vòng một giờ vào thời điểm này trong ngày?
(b) Giá trị trung bình và độ lệch chuẩn của số lượng khách hàng mà quán cà phê này phục vụ trong một giờ vào thời gian này trong ngày là bao nhiêu?
(c) Tính xác suất mà quán cà phê này phục vụ $70$ khách hàng trong một giờ vào thời điểm này trong ngày?
(d) Một sự kiện được coi là bất thường nếu xác suất xảy ra sự kiện đó là nhỏ hơn $1\%$, nhưng sự kiện đó vẫn xảy ra trong thực tế. Giả sử rằng, có nhiều nhất là $55$ khách hàng đến quán cà phê này trong một giờ vào giờ cao điểm buổi sáng. Liệu số lượng khách hàng này có được coi là thấp bất thường?`,
        rubricSteps: [
          {
            id: 'mth00044-2324ai-q4-r1',
            label: String.raw`Câu (a): Nhận diện đúng **Phân phối Poisson** với tham số $\lambda = 75$ ($X \sim \mathcal{P}(75)$)`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324ai-q4-r2',
            label: String.raw`Câu (b): Tính đúng trung bình $\mathbb{E}(X) = \lambda = 75$ khách và độ lệch chuẩn $\sigma_X = \sqrt{\lambda} = \sqrt{75} \approx 8.6603$ khách`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324ai-q4-r3',
            label: String.raw`Câu (c): Tính đúng $\mathbb{P}(X = 70) = \frac{e^{-75}\cdot 75^{70}}{70!} \approx 0.0402$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324ai-q4-r4',
            label: String.raw`Câu (d): Tính đúng xác suất $\mathbb{P}(X \le 55) = \sum_{k=0}^{55}\frac{e^{-75}75^k}{k!} \approx 0.0096 < 0.01$ và kết luận **CÓ**, được coi là thấp bất thường`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đếm số lần xuất hiện của một biến cố ngẫu nhiên (khách hàng đến) trong một khoảng thời gian cố định ($1$ giờ) với tốc độ trung bình $\lambda = 75$ không đổi $\implies$ hình mẫu chuẩn của **Phân phối Poisson** $X \sim \mathcal{P}(75)$.`,
          String.raw`Nhớ đặc trưng Poisson: $\mathbb{E}(X) = \mathrm{Var}(X) = \lambda = 75$, nên độ lệch chuẩn là $\sigma = \sqrt{75} \approx 8.6603$ (đừng quên lấy căn!).`,
          String.raw`Ở câu (d), "có nhiều nhất $55$ khách" là $\mathbb{P}(X \le 55)$. Kiểm tra kỹ sự khác biệt tinh tế giữa **Poisson chính xác** ($0.0096 < 0.01$) và **xấp xỉ chuẩn** ($0.0122 > 0.01$): do phân phối Poisson lệch phải nên đuôi trái thực sự mảnh hơn đường cong chuẩn đối xứng — bấm trực tiếp hàm tích lũy Poisson (hoặc tổng $\sum_{k=0}^{55}$) cho kết luận chính xác tuyệt đối là **CÓ, thấp bất thường**!`,
        ],
        solutionSteps: [
          {
            type: 'text',
            title: '1. Câu (a) — Phân phối xác suất thích hợp',
            content: String.raw`Gọi $X$ là số lượng khách hàng quán cà phê phục vụ trong $1$ giờ vào giờ cao điểm buổi sáng. Vì $X$ đếm số lần xảy ra của các sự kiện ngẫu nhiên độc lập trong một đơn vị thời gian cố định với cường độ trung bình $\lambda = 75$ khách/giờ, phân phối thích hợp nhất là **phân phối Poisson** với tham số $\lambda = 75$:
$$X \sim \mathcal{P}(\lambda = 75), \qquad \mathbb{P}(X = k) = \frac{e^{-75}\cdot 75^k}{k!} \quad (k = 0, 1, 2, \dots)$$`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) và (c) — Trung bình, Độ lệch chuẩn & $\mathbb{P}(X = 70)$`,
            formula: String.raw`\begin{aligned}
\text{(b)}\quad \mathbb{E}(X) &= \lambda = 75, \qquad \mathrm{Var}(X) = \lambda = 75 \\
\sigma_X &= \sqrt{\mathrm{Var}(X)} = \sqrt{75} = 5\sqrt{3} \approx 8.6603 \\
\text{(c)}\quad \mathbb{P}(X = 70) &= \frac{e^{-75}\cdot 75^{70}}{70!} \approx 0.0402 \quad (\text{exact: } 0.040160)
\end{aligned}`,
            condition: String.raw`Mẹo bấm máy Casio để tránh tràn số ` + '`Math ERROR`' + String.raw` khi tính $75^{70}$ hay $70!$: dùng chức năng có sẵn ` + '`Poisson PD`' + String.raw` (Menu ` + '`7`' + String.raw` Distribution), hoặc tính logarit $\ln P = -75 + 70\ln 75 - \sum_{i=1}^{70}\ln i \approx -3.2149 \implies e^{-3.2149} \approx 0.0402$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (d) — Tính $\mathbb{P}(X \le 55)$ & Kết luận bất thường`,
            formula: String.raw`\mathbb{P}(X \le 55) = \sum_{k=0}^{55} \frac{e^{-75}\cdot 75^k}{k!} \approx 0.0096 \ (0.96\%) < 0.01 \ (1\%)`,
            condition: String.raw`Vì $\mathbb{P}(X \le 55) \approx 0.0096 < 0.01$ ($1\%$), sự kiện có nhiều nhất $55$ khách hàng đến quán trong một giờ cao điểm **CÓ được coi là thấp bất thường**.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: String.raw`Cảnh báo tinh tế: Xấp xỉ Chuẩn bị lệch ngưỡng $1\%$ ở Câu 4(d)!`,
            content: String.raw`Nếu dùng xấp xỉ chuẩn $X \approx \mathcal{N}(75;\; 75)$ với hiệu chỉnh liên tục, ta được $z = \frac{55.5 - 75}{\sqrt{75}} \approx -2.25 \implies \Phi(-2.25) = 1 - 0.9878 = 0.0122 > 0.01$ (không hiệu chỉnh liên tục: $z \approx -2.31 \implies 0.0104 > 0.01$). Nguyên nhân là phân phối Poisson($75$) có độ lệch dương ($\gamma_1 = 1/\sqrt{75} \approx 0.1155 > 0$) nên **đuôi trái thực tế mảnh hơn** phân phối chuẩn đối xứng! Do đó, khi kết quả xấp xỉ chuẩn nằm sát ranh giới $1\%$, cần dùng giá trị tích lũy **Poisson chính xác** ($0.0096 < 0.01$) để kết luận chính xác.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (b), trả lời độ lệch chuẩn bằng $75$ thay vì $\sqrt{75} \approx 8.6603$ (nhầm phương sai với độ lệch chuẩn!).`,
          String.raw`Ở câu (c), bấm trực tiếp $75^{70}$ trên máy tính thường bị tràn bộ nhớ ($> 10^{100}$) dẫn tới ` + '`Math ERROR`' + String.raw` nếu không dùng chức năng ` + '`Poisson PD`' + String.raw` hoặc biến đổi logarit.`,
          String.raw`Ở câu (d), tính nhầm $\mathbb{P}(X = 55)$ thay vì $\mathbb{P}(X \le 55)$ ("nhiều nhất $55$ khách").`,
        ],
        relatedTopicId: 'MTH00044-c2-t4',
        sourceTag: 'Đề thi thật · AI_2_CK_XSTK_2023_2024.jpg & AI_3_CK_XSTK_2023_2024.jpg',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 — CTTA / HOH-CLC HK3 2023–2024 (05/08/2024 · 90 phút · 3 câu · 10.0đ)
  // Nguồn: CTTA_CK_XSTK_2023_2024.jpg
  // =========================================================================
  {
    id: 'mock-MTH00044-2023-2024-ctta',
    subjectCode: 'MTH00044',
    title: 'Đề thi thật Hóa CLC (CTTA) — HK3 2023–2024 (05/08/2024)',
    subtitle:
      '90 phút · Không dùng tài liệu · 3 câu tự luận chuẩn thống kê suy luận: KTC & Kiểm định trung bình (biết σ), KTC & Kiểm định 1–2 tỷ lệ, Hồi quy tuyến tính',
    yearLabel: 'Đề thi thật · Hóa CLC (CTTA) HK3 2023–2024',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      'Đề thi kết thúc học phần **Học kỳ 3 – Năm học 2023–2024** (Mã HP gốc: **MTH00040**, mã lưu trữ viết tay `HOH-CLC-CK2324-3`, tên file lưu `CTTA_CK_XSTK_2023_2024.jpg`), ngày thi **05/08/2024**, thời gian làm bài **90 phút**.',
      'Ghi chú trên đề gốc: Sinh viên **KHÔNG được phép** sử dụng tài liệu khi làm bài. Đề thi gồm $2$ trang (Trang 1/2 chứa đề bài đầy đủ; Trang 2/2 là phụ lục bảng tra chuẩn tắc).',
      String.raw`Đặc trưng nổi bật của đề: sử dụng **độ tin cậy $96\%$** ($1 - \alpha/2 = 0.98 \implies z_{0.98} \approx 2.0537$, tra bảng chuẩn Trang 90 gần nhất là $2.05$) và **mức ý nghĩa $3\%$ một phía** ($1 - \alpha = 0.97 \implies z_{0.97} \approx 1.8808$, tra bảng gần nhất là $1.88$). Lời giải ghi rõ kết quả theo cả phân vị chính xác lẫn phân vị đọc $2$ chữ số từ bảng.`,
    ],
    questions: [
      {
        id: 'mth00044-2324ctta-q1',
        number: 1,
        section: 'Phần 1 — Ước lượng & Kiểm định Kỳ vọng một mẫu (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Người ta đo nồng độ Natri máu (đv: $\text{mmol/l}$) trên một số người và ghi nhận lại được kết quả như sau:
$$129,\; 132,\; 140,\; 141,\; 138,\; 143,\; 133,\; 137,\; 140,\; 143,\; 138,\; 140.$$
Giả sử rằng độ lệch chuẩn của tổng thể là $\sigma = 4.5\text{ (mmol/l)}$ và tổng thể có phân phối chuẩn.

(a) Tìm khoảng tin cậy $96\%$ cho nồng độ Natri máu trung bình của con người.
(b) Nếu muốn sai số ước lượng trong câu (a) không quá $2\text{ (mmol/l)}$ thì phải lấy mẫu trên ít nhất bao nhiêu người?
(c) Có ý kiến cho rằng nồng độ Natri máu trung bình của con người nhỏ hơn $140\text{ (mmol/l)}$. Bạn hãy kiểm định ý kiến trên với mức ý nghĩa $3\%$.`,
        rubricSteps: [
          {
            id: 'mth00044-2324ctta-q1-r1',
            label: String.raw`Tính đúng cỡ mẫu $n = 12$ và trung bình mẫu $\bar{x} = \frac{1654}{12} \approx 137.8333\text{ mmol/l}$`,
            points: 0.5,
          },
          {
            id: 'mth00044-2324ctta-q1-r2',
            label: String.raw`Câu (a): Xác định đúng dùng phân phối Chuẩn (biết $\sigma = 4.5$), tra $z_{0.98} = 2.0537$ (hoặc $2.05$), lập KTC $96\%$: $[135.1654;\; 140.5012]$ (hoặc $[135.1703;\; 140.4964]$ với $z = 2.05$)`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ctta-q1-r3',
            label: String.raw`Câu (b): Giải bất đẳng thức $n \ge \left(\frac{z_{0.98}\cdot 4.5}{2}\right)^2 \approx 21.35$ và làm tròn lên ra tối thiểu $n_{\min} = 22$ người`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ctta-q1-r4',
            label: String.raw`Câu (c): Đặt đúng $H_0: \mu = 140$, $H_1: \mu < 140$, tính $z_0 = -1.6679$, đối chiếu $W_{0.03} = (-\infty;\; -1.8808)$ và kết luận chưa đủ cơ sở chấp nhận ý kiến`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`**Đừng sập bẫy cỡ mẫu nhỏ $n = 12$:** Dù $n = 12 < 30$, đề đã cho rõ tổng thể chuẩn và **biết trước $\sigma = 4.5$** $\implies$ cả 3 ý (a), (b), (c) đều dùng phân phối **Chuẩn tắc $Z$**, KHÔNG dùng Student-$t$ và không cần tính $s$!`,
          String.raw`Tra ngược đúng cột phân vị: KTC $96\% \implies 1 - \alpha/2 = 0.98 \implies z_{0.98} \approx 2.0537$ (trên Bảng Trang 90, $\Phi(2.05) = 0.9798$ và $\Phi(2.06) = 0.9803$ nên hay lấy $2.05$ hoặc nội suy $2.054$).`,
          String.raw`Câu (c) kiểm định **một phía trái** ($H_1: \mu < 140$) ở $\alpha = 3\% \implies 1 - \alpha = 0.97 \implies -z_{0.97} \approx -1.8808$ (trên Bảng Trang 90: $\Phi(1.88) = 0.9699 \implies -1.88$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Trung bình mẫu & Khoảng tin cậy $96\%$ cho $\mu$`,
            formula: String.raw`\begin{aligned}
n &= 12, \qquad \sum_{i=1}^{12} x_i = 1654 \implies \bar{x} = \frac{1654}{12} \approx 137.8333\text{ mmol/l} \\
1 - \alpha &= 0.96 \implies 1 - \frac{\alpha}{2} = 0.98 \implies z_{0.98} \approx 2.0537 \quad (\text{table: } 2.05) \\
\varepsilon &= z_{0.98}\cdot\frac{\sigma}{\sqrt{n}} = 2.053749 \times \frac{4.5}{\sqrt{12}} \approx 2.6679\text{ mmol/l} \\
\text{CI}_{96\%}(\mu) &= [137.8333 - 2.6679;\; 137.8333 + 2.6679] = [135.1654;\; 140.5012]\text{ mmol/l}
\end{aligned}`,
            condition: String.raw`Nếu tra Bảng Trang 90 lấy $z_{0.98} = 2.05$ ($\Phi(2.05) = 0.9798$): $\varepsilon = 2.6630 \implies \text{CI}_{96\%} = [135.1703;\; 140.4964]\text{ mmol/l}$ (với $z_{0.98} = 2.0537$: $[135.1655;\; 140.5012]$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu để sai số ước lượng $\varepsilon \le 2\text{ mmol/l}$`,
            formula: String.raw`\begin{aligned}
z_{0.98}\cdot\frac{\sigma}{\sqrt{n}} \le 2 &\iff n \ge \left(\frac{z_{0.98}\cdot\sigma}{2}\right)^2 = \left(\frac{2.053749 \times 4.5}{2}\right)^2 \approx 21.3530 \\
&\implies n_{\min} = \lceil 21.3530 \rceil = 22
\end{aligned}`,
            condition: String.raw`Kiểm tra với $z_{0.98} = 2.05$: $n \ge (2.05 \times 4.5 / 2)^2 = 21.2752 \implies$ cả hai cách tra phân vị đều cho cùng đáp số **$22$ người**!`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định một phía trái $H_1: \mu < 140$ ($\alpha = 3\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: \mu = 140 \qquad \text{vs.} \qquad H_1 : \mu < 140 \\
z_0 &= \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} = \frac{137.833333 - 140}{4.5 / \sqrt{12}} = \frac{-2.166667}{1.299038} \approx -1.6679 \\
z_{1 - \alpha} &= z_{0.97} \approx 1.8808 \quad (\text{table: } 1.88) \implies W_{0.03} = (-\infty;\; -1.8808)
\end{aligned}`,
            condition: String.raw`Vì $z_0 = -1.6679 > -1.8808$ (nên $z_0 \notin W_{0.03}$; $p\text{-value} = \Phi(-1.6679) \approx 0.0477 > 0.03$, tra bảng $\Phi(-1.67) = 0.0475$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, **chưa đủ bằng chứng** ủng hộ ý kiến cho rằng nồng độ Natri máu trung bình nhỏ hơn $140\text{ mmol/l}$.`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $n = 12$ nhỏ rồi tự tính $s$ và dùng nhầm Student $t^{11}$ mặc dù đề đã cho sẵn độ lệch chuẩn tổng thể $\sigma = 4.5$!`,
          String.raw`Ở câu (c), thấy $p\text{-value} = 0.0477 < 0.05$ nên kết luận nhầm là bác bỏ $H_0$ theo thói quen $\alpha = 5\%$ — đề yêu cầu $\alpha = 3\%$ ($0.03$) nên **không bác bỏ**!`,
        ],
        relatedTopicId: 'MTH00044-c5-t2',
        sourceTag: 'Đề thi thật · CTTA_CK_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ctta-q2',
        number: 2,
        section: 'Phần 2 — Ước lượng & Kiểm định Tỷ lệ (1 mẫu & 2 mẫu · 4.0 điểm)',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Trong một mẫu ngẫu nhiên $200$ người trưởng thành ở khu vực A thì có $20$ người bị ung thư.

(a) Tìm khoảng tin cậy $96\%$ cho tỷ lệ người trưởng thành bị ung thư ở khu vực A.
(b) Nếu muốn sai số ước lượng trong câu (a) không quá $0.03$ thì phải lấy mẫu trên ít nhất bao nhiêu người trưởng thành?
(c) Có ý kiến cho rằng tỷ lệ người trưởng thành bị ung thư ở khu vực A là cao hơn $0.09$. Bạn hãy kiểm định ý kiến trên với mức ý nghĩa $3\%$.
(d) Ở khu vực B, trong một mẫu ngẫu nhiên $150$ người trưởng thành thì có $10$ người bị ung thư. Hỏi có bằng chứng cho thấy tỷ lệ người trưởng thành bị ung thư ở khu vực A cao hơn so với khu vực B hay không với mức ý nghĩa $3\%$?`,
        rubricSteps: [
          {
            id: 'mth00044-2324ctta-q2-r1',
            label: String.raw`Câu (a): Tính $\hat{p}_A = 0.10$, tra $z_{0.98} = 2.0537$ (hoặc $2.05$), tính $\varepsilon = 0.0436$ ($0.0435$) và lập KTC $96\%$: $[0.0564;\; 0.1436]$ (hoặc $[0.0565;\; 0.1435]$)`,
            points: 1.0,
          },
          {
            id: 'mth00044-2324ctta-q2-r2',
            label: String.raw`Câu (b): Áp dụng công thức cỡ mẫu dùng $\hat{p}_A = 0.10$ ra $n_{\min} = 422$ (hoặc $421$ nếu dùng $z = 2.05$; và ghi nhận cách bảo thủ không dùng $\hat{p}$ là $1172$)`,
            points: 1.0,
          },
          {
            id: 'mth00044-2324ctta-q2-r3',
            label: String.raw`Câu (c): Kiểm định $H_0: p_A = 0.09$ vs. $H_1: p_A > 0.09$, tính $z_0 = 0.4942 < z_{0.97} = 1.8808$ và kết luận chưa đủ cơ sở bác bỏ $H_0$`,
            points: 1.0,
          },
          {
            id: 'mth00044-2324ctta-q2-r4',
            label: String.raw`Câu (d): Kiểm định $H_0: p_A = p_B$ vs. $H_1: p_A > p_B$, tính $\hat{p}_B = 0.0667$, $\hat{p} = \frac{30}{350} = 0.0857$, $z_0 = 1.1024 < 1.8808$ và kết luận chưa có bằng chứng $p_A > p_B$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a) và (b) đều dùng độ tin cậy $96\%$ ($z_{0.98} \approx 2.0537$, tra bảng $2.05$). Ở câu (b), vì đề ghi *"sai số ước lượng trong câu (a)"* (đã có ước lượng điểm $\hat{p}_A = 0.10$), ta dùng công thức $n \ge \left(\frac{z_{0.98}}{\varepsilon}\right)^2 \hat{p}_A(1-\hat{p}_A)$ (đồng thời chú thích thêm công thức bảo thủ $\hat{p}(1-\hat{p}) \le \frac{1}{4}$ để sinh viên phân biệt rõ).`,
          String.raw`Câu (c) là kiểm định **tỷ lệ 1 mẫu** một phía phải ($H_1: p_A > 0.09$): nhớ đặt $p_0 = 0.09$ dưới căn ở mẫu số của $z_0$!`,
          String.raw`Câu (d) là kiểm định **hai tỷ lệ độc lập** một phía phải ($H_1: p_A > p_B$) với hai cỡ mẫu khác nhau ($n_A = 200 \neq n_B = 150$) $\implies$ bắt buộc tính tỷ lệ gộp $\hat{p} = \frac{20 + 10}{200 + 150} = \frac{30}{350}$ (KHÔNG lấy trung bình cộng $\frac{\hat{p}_A + \hat{p}_B}{2}$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Khoảng tin cậy $96\%$ cho tỷ lệ $p_A$`,
            formula: String.raw`\begin{aligned}
n_A &= 200, \qquad x_A = 20 \implies \hat{p}_A = \frac{20}{200} = 0.1000 \\
z_{0.98} &\approx 2.0537 \quad (\text{table: } 2.05) \\
\varepsilon &= 2.053749 \times \sqrt{\frac{0.10 \times 0.90}{200}} = 2.053749 \times 0.021213 \approx 0.0436 \\
\text{CI}_{96\%}(p_A) &= [0.1000 - 0.0436;\; 0.1000 + 0.0436] = [0.0564;\; 0.1436]
\end{aligned}`,
            condition: String.raw`Với phân vị đọc bảng $z_{0.98} = 2.05$: $\varepsilon = 0.0435 \implies \text{CI}_{96\%}(p_A) = [0.0565;\; 0.1435]$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cỡ mẫu tối thiểu cho sai số $\varepsilon \le 0.03$`,
            formula: String.raw`\begin{aligned}
\text{Using } \hat{p}_A = 0.10 &: \quad n \ge \left(\frac{2.053749}{0.03}\right)^2 (0.10)(0.90) \approx 421.7885 \implies n_{\min} = 422 \\
(\text{With table } z_{0.98} = 2.05 &: \quad n \ge \left(\frac{2.05}{0.03}\right)^2 (0.09) = 420.25 \implies n_{\min} = 421)
\end{aligned}`,
            condition: String.raw`Cần lấy mẫu ít nhất **$422$ người trưởng thành** (hoặc $421$ người nếu lấy $z_{0.98} = 2.05$). Ghi chú: nếu **không sử dụng** ước lượng sơ bộ $\hat{p}_A = 0.10$ (công thức bảo thủ $p(1-p) \le 0.25$), cỡ mẫu tối thiểu là $\lceil (2.053749 / 0.06)^2 \rceil = 1172$ người (hoặc $1168$ với $z = 2.05$).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (c) — Kiểm định tỷ lệ 1 mẫu $H_1: p_A > 0.09$ ($\alpha = 3\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_A = 0.09 \qquad \text{vs.} \qquad H_1 : p_A > 0.09 \\
z_0 &= \frac{\hat{p}_A - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n_A}}} = \frac{0.10 - 0.09}{\sqrt{\dfrac{0.09 \times 0.91}{200}}} = \frac{0.01}{0.020236} \approx 0.4942 \\
W_{0.03} &= (z_{0.97};\; +\infty) = (1.8808;\; +\infty) \quad (\text{table: } (1.88;\; +\infty))
\end{aligned}`,
            condition: String.raw`Vì $z_0 = 0.4942 < 1.8808$ ($p\text{-value} \approx 0.3106$, tra bảng $1 - \Phi(0.49) = 0.3121 > 0.03$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, chưa đủ bằng chứng kết luận tỷ lệ ung thư ở khu vực A cao hơn $0.09$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Câu (d) — Kiểm định so sánh hai tỷ lệ $H_1: p_A > p_B$ ($\alpha = 3\%$)`,
            formula: String.raw`\begin{aligned}
H_0 &: p_A - p_B = 0 \qquad \text{vs.} \qquad H_1 : p_A - p_B > 0 \\
\hat{p}_A &= \frac{20}{200} = 0.1000, \qquad \hat{p}_B = \frac{10}{150} \approx 0.0667 \\
\hat{p} &= \frac{x_A + x_B}{n_A + n_B} = \frac{20 + 10}{200 + 150} = \frac{30}{350} \approx 0.0857 \\
z_0 &= \frac{\hat{p}_A - \hat{p}_B}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{200} + \dfrac{1}{150}\right)}} = \frac{0.10 - 0.066667}{\sqrt{0.085714 \times 0.914286 \times \dfrac{7}{600}}} = \frac{0.033333}{0.030238} \approx 1.1024 \\
W_{0.03} &= (1.8808;\; +\infty)
\end{aligned}`,
            condition: String.raw`Vì $z_0 = 1.1024 < 1.8808$ ($p\text{-value} \approx 0.1351$, tra bảng $1 - \Phi(1.10) = 0.1357 > 0.03$), ta **chưa đủ cơ sở bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, **chưa có đủ bằng chứng** cho thấy tỷ lệ người trưởng thành bị ung thư ở khu vực A cao hơn khu vực B.`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (d), vì $n_A = 200 \neq n_B = 150$, tuyệt đối không tính $\hat{p} = \frac{0.10 + 0.0667}{2} = 0.0833$ mà bắt buộc gộp tổng số ca $\hat{p} = \frac{30}{350} = 0.0857$.`,
          String.raw`Ở câu (b), nhớ làm tròn **lên** số nguyên kế tiếp ($420.25 \to 421$, $421.79 \to 422$; không bao giờ làm tròn xuống!).`,
        ],
        relatedTopicId: 'MTH00044-c5-t4',
        sourceTag: 'Đề thi thật · CTTA_CK_XSTK_2023_2024.jpg',
      },
      {
        id: 'mth00044-2324ctta-q3',
        number: 3,
        section: 'Phần 3 — Hồi quy tuyến tính đơn (3.0 điểm)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Khối lượng của một hợp chất hóa học ($y$, đv: $\text{gram}$) hòa tan trong $100\text{ gram}$ nước ở các nhiệt độ khác nhau ($x$, đv: $^\circ\text{C}$) được ghi lại. Từ dữ liệu ta tính được các tổng sau:
$$\sum_{i=1}^{18} x_i = 675; \quad \sum_{i=1}^{18} x_i^2 = 37125; \quad \sum_{i=1}^{18} y_i = 488; \quad \sum_{i=1}^{18} y_i^2 = 17142; \quad \sum_{i=1}^{18} x_i y_i = 25005; \quad n = 18.$$

(a) Tìm phương trình của đường thẳng hồi quy tuyến tính biểu diễn $y$ theo $x$ dưới dạng: $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.
(b) Giải thích ý nghĩa của hệ số $\hat{\beta}_1$ nhận được và ước lượng khối lượng của hợp chất hóa học sẽ hòa tan trong $100\text{ gram}$ nước ở $50^\circ\text{C}$.`,
        rubricSteps: [
          {
            id: 'mth00044-2324ctta-q3-r1',
            label: String.raw`Tính đúng $\bar{x} = 37.5$, $\bar{y} = 27.1111$, $S_{xx} = 11812.5$, $S_{xy} = 6705$ (và $S_{yy} = 3911.7778$)`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ctta-q3-r2',
            label: String.raw`Câu (a): Tính đúng $\hat{\beta}_1 = 0.5676$, $\hat{\beta}_0 = 5.8254$ và viết phương trình $\hat{y} = 5.8254 + 0.5676x$`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ctta-q3-r3',
            label: String.raw`Câu (b1): Giải thích đúng ý nghĩa $\hat{\beta}_1 = 0.5676$: khi nhiệt độ nước tăng $1^\circ\text{C}$, khối lượng hợp chất hòa tan trung bình tăng $0.5676\text{ gram}$ (trong $100\text{ g}$ nước)`,
            points: 0.75,
          },
          {
            id: 'mth00044-2324ctta-q3-r4',
            label: String.raw`Câu (b2): Ước lượng đúng khối lượng hòa tan tại $x = 50^\circ\text{C}$ là $\hat{y}(50) = 34.2063\text{ gram}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Áp dụng hệ công thức chuẩn Hồi quy tuyến tính đơn Trang 46 HCMUS trực tiếp từ $6$ tổng đã cho.`,
          String.raw`Giữ giá trị phân số chính xác $\hat{\beta}_1 = \frac{6705}{11812.5} = 0.567619\dots$ khi tính $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ và $\hat{y}(50)$ để không bị trôi chữ số thập phân thứ $4$!`,
          String.raw`Có thể tính thêm $r = 0.9864$ ($R^2 = 97.29\%$) để tự tin rằng đường thẳng hồi quy khớp dữ liệu hóa học cực kỳ tốt.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tính $S_{xx}, S_{xy}$ và ước lượng $\hat{\beta}_1, \hat{\beta}_0$`,
            formula: String.raw`\begin{aligned}
\bar{x} &= \frac{675}{18} = 37.5000^\circ\text{C}, \qquad \bar{y} = \frac{488}{18} \approx 27.1111\text{ g} \\
S_{xx} &= 37125 - \frac{675^2}{18} = 37125 - 25312.5 = 11812.5 \\
S_{xy} &= 25005 - \frac{675 \times 488}{18} = 25005 - 18300 = 6705 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} = \frac{6705}{11812.5} \approx 0.5676 \quad (\text{exact: } 0.567619) \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} = \frac{488}{18} - \frac{6705}{11812.5}\times 37.5 \approx 5.8254 \\
\hat{y} &= 5.8254 + 0.5676x
\end{aligned}`,
            condition: String.raw`Kiểm tra bổ sung: $S_{yy} = 17142 - 488^2/18 = 3911.7778 \implies r = 0.9864$, $R^2 = 0.9729$ ($97.29\%$ biến thiên độ tan được giải thích bởi nhiệt độ).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Ý nghĩa $\hat{\beta}_1$ và ước lượng tại $x = 50^\circ\text{C}$`,
            formula: String.raw`\hat{y}(50) = 5.825397 + 0.567619 \times 50 \approx 34.2063\text{ g}`,
            condition: String.raw`**Ý nghĩa của $\hat{\beta}_1 \approx 0.5676$:** Khi nhiệt độ nước tăng thêm $1^\circ\text{C}$, khối lượng hợp chất hóa học hòa tan trong $100\text{ gram}$ nước **tăng trung bình khoảng $0.5676\text{ gram}$**. Tại nhiệt độ $50^\circ\text{C}$, khối lượng hợp chất hòa tan ước lượng vào khoảng **$34.2063\text{ gram}$**.`,
          },
        ],
        pitfalls: [
          String.raw`Làm tròn sớm $\hat{\beta}_1 = 0.5676$ trước khi tính $\hat{\beta}_0 = 27.1111 - 0.5676 \times 37.5$ sẽ làm lệch $\hat{\beta}_0$ thành $5.8261$ (trôi $0.0007$) và lệch $\hat{y}(50)$ thành $34.2061$ (hoặc $34.2054$ nếu dùng $5.8254 + 0.5676 \times 50$)! Luôn giữ giá trị ` + '`Ans`' + String.raw` trên máy tính đến bước cuối cùng.`,
          String.raw`Giải thích $\hat{\beta}_1$ thiếu đơn vị ($1^\circ\text{C}$, $\text{gram}$ trên $100\text{ gram}$ nước) hoặc thiếu chữ **"trung bình"** theo đúng bản chất hồi quy.`,
        ],
        relatedTopicId: 'MTH00044-review-t3',
        sourceTag: 'Đề thi thật · CTTA_CK_XSTK_2023_2024.jpg',
      },
    ],
  },
];
