import type { ExamPrepGuide } from '../../../types/exam';

export const mth00044ExamPrepPart1: ExamPrepGuide[] = [
  // =========================================================================
  // 1. ĐỀ TỔNG HỢP DỰ ĐOÁN #01 — CHUẨN MA TRẬN CNTT 2024–2026
  // =========================================================================
  {
    examId: 'mock-MTH00044-synth-1',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề tự luận 90 phút gồm 4 câu bám sát ma trận CNTT HCMUS: **Chuẩn – Nhị thức – Xấp xỉ Chuẩn có hiệu chỉnh**, **Dữ liệu thô, KTC Student, Cỡ mẫu & Kiểm định Trung bình 1–2 mẫu**, **KTC – Cỡ mẫu – Kiểm định 2 Tỷ lệ kèm $p$-giá trị**, và **Hồi quy Tuyến tính Đơn & Phân rã biến thiên**.`,
    items: [
      {
        id: 'prep-mth00044-synth-1-i1',
        questionRefs: 'Câu 1 (a–c)',
        topicTitle: 'Phân phối Chuẩn, Nhị thức & Xấp xỉ Chuẩn có hiệu chỉnh liên tục',
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Chuẩn hóa biến ngẫu nhiên Chuẩn',
            formula: String.raw`X \sim \mathcal{N}(\mu;\; \sigma^2) \implies Z = \frac{X - \mu}{\sigma} \sim \mathcal{N}(0;\; 1), \qquad \Phi(-z) = 1 - \Phi(z)`,
            condition: String.raw`Kiểm tra kỹ tham số thứ hai trong đề là **phương sai $\sigma^2$** hay độ lệch chuẩn $\sigma$ trước khi chia!`,
          },
          {
            label: 'Nhị thức cỡ nhỏ & biến cố "ít nhất $k$"',
            formula: String.raw`Y \sim B(n;\; p), \qquad P(Y \ge k) = 1 - \sum_{j=0}^{k-1} C_n^j p^j (1 - p)^{n-j}`,
            condition: String.raw`Khi $np < 5$ hoặc $n(1 - p) < 5$, bắt buộc tính trực tiếp bằng Nhị thức, **không** được xấp xỉ Chuẩn.`,
          },
          {
            label: 'Xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh liên tục cho đoạn đóng',
            formula: String.raw`P(a \le W \le b) \approx \Phi\!\left(\frac{b + 0.5 - np}{\sqrt{np(1 - p)}}\right) - \Phi\!\left(\frac{a - 0.5 - np}{\sqrt{np(1 - p)}}\right)`,
            condition: String.raw`Kiểm tra điều kiện $np \ge 5$ và $n(1 - p) \ge 5$; đoạn đóng $[a;\; b]$ mở rộng $0.5$ ra hai phía thành $[a - 0.5;\; b + 0.5]$.`,
          },
        ],
        quickMethod: String.raw`Tách rõ 3 tầng: (a) lấy đúng $\sigma = \sqrt{\sigma^2}$, chuẩn hóa và tra Bảng $\Phi(z)$ Trang 90; (b) với mẫu nhỏ tính $P(Y \ge k)$ bằng phần bù (trừ đủ mọi $j < k$); (c) với $n$ lớn kiểm tra $np \ge 5, n(1-p) \ge 5$, tính $\mu_W = np$, $\sigma_W = \sqrt{np(1-p)}$ rồi hiệu chỉnh liên tục trước khi chuẩn hóa.`,
        pitfall: String.raw`Chia nhầm cho phương sai $\sigma^2$ thay vì $\sigma = \sqrt{\sigma^2}$, quên trừ thêm $P(Y = 1)$ khi gặp biến cố "ít nhất $2$", hoặc thu hẹp sai đoạn đóng $[a;\; b]$ thành $[a + 0.5;\; b - 0.5]$.`,
      },
      {
        id: 'prep-mth00044-synth-1-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: String.raw`Dữ liệu thô, KTC Student-$t$ ($n \le 30$) & Chọn cỡ mẫu đo thêm`,
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: 'Phương sai mẫu hiệu chỉnh & Khoảng tin cậy Student-$t$',
            formula: String.raw`s^2 = \frac{1}{n - 1}\sum_{i=1}^{n}(x_i - \bar{x})^2, \qquad \mathrm{CI}_{1-\alpha}(\mu) = \left[\bar{x} - t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}};\; \bar{x} + t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}}\right]`,
            condition: String.raw`Áp dụng khi tổng thể chuẩn, chưa biết $\sigma^2$ và $n \le 30$; tra Bảng Student đuôi trái Trang 91 ở hàng $df = n - 1$, cột $1 - \alpha/2$.`,
          },
          {
            label: 'Chọn cỡ mẫu tối thiểu & số quan sát cần đo thêm',
            formula: String.raw`n \ge \left(\frac{z_{1-\alpha/2} \cdot s}{\varepsilon^*}\right)^2 \implies n_{\min} = \lceil n \rceil, \qquad n_{\text{extra}} = n_{\min} - n_0`,
            condition: String.raw`Theo quy ước HCMUS Trang 43, thay $\sigma$ bởi $s$ khi chưa biết $\sigma$, luôn làm tròn **lên** $\lceil \cdot \rceil$ và trừ $n_0$ nếu đề hỏi "đo thêm".`,
          },
        ],
        quickMethod: String.raw`Nhập dãy dữ liệu thô vào chế độ 1-Var Stats trên máy tính, kiểm tra lại đúng cỡ mẫu $n_0$ và tổng $\sum x_i$, đọc đúng $s_{n-1}$ (không lấy $\sigma_n$). Lập KTC bằng phân vị Student $t_{1-\alpha/2}^{n-1}$, rồi ở ý cỡ mẫu đọc kỹ chữ **"đo thêm"** để trừ $n_0$ sau khi lấy trần.`,
        pitfall: String.raw`Đọc nhầm độ lệch chuẩn không hiệu chỉnh $\sigma_n$ (chia $n$) thay vì $s_{n-1}$ (chia $n - 1$), hoặc nộp luôn $n_{\min}$ mà quên trừ $n_0$ lượt đã đo.`,
      },
      {
        id: 'prep-mth00044-synth-1-i3',
        questionRefs: 'Câu 2 (c–d)',
        topicTitle: 'Kiểm định Trung bình 1 mẫu & 2 mẫu độc lập (Pooled $t$-test)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định Student 1 mẫu (một phía trái $H_1: \mu < \mu_0$)`,
            formula: String.raw`t_0 = \frac{\bar{x} - \mu_0}{s / \sqrt{n}} \sim T(n - 1), \qquad W_\alpha = \left(-\infty;\; -t_{1-\alpha}^{n-1}\right)`,
            condition: String.raw`Tra cột một phía $1 - \alpha$ trên Bảng Trang 91 và nhớ đặt dấu trừ ở miền bác bỏ bên trái.`,
          },
          {
            label: String.raw`Pooled $t$-test cho 2 mẫu độc lập phương sai bằng nhau ($\sigma_1^2 = \sigma_2^2$)`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Áp dụng khi hai tổng thể chuẩn, chưa biết $\sigma^2$, mẫu nhỏ và giả thiết $\sigma_1^2 = \sigma_2^2$; bậc tự do $df = n_1 + n_2 - 2$.`,
          },
        ],
        quickMethod: String.raw`Gắn rõ đối thuyết theo chiều đề hỏi ($<$ hay $>$) và xác định đúng mức ý nghĩa $\alpha$ của từng ý. Với so sánh 2 mẫu nhỏ có giả thiết phương sai bằng nhau, tính phương sai gộp $s_p^2$ trước, khai căn lấy $s_p$ rồi mới thế vào mẫu số của $t_0$.`,
        pitfall: String.raw`Đừng suy kết luận kiểm định một phía mức $\alpha$ từ KTC có độ tin cậy khác; luôn so trực tiếp $t_0$ với giá trị tới hạn tương ứng, và nhớ khai căn $s_p = \sqrt{s_p^2}$ ở mẫu số Pooled $t$.`,
      },
      {
        id: 'prep-mth00044-synth-1-i4',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: 'KTC, Cỡ mẫu thêm & Kiểm định So sánh 2 Tỷ lệ (kèm $p$-giá trị)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`KTC cho tỷ lệ $p$ & Chọn cỡ mẫu có sẵn $\hat{p}$`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(p) = \hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}, \qquad n \ge \left(\frac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \hat{p}(1 - \hat{p})`,
            condition: String.raw`Độ tin cậy $1 - \alpha$ dùng phân vị hai phía $z_{1-\alpha/2}$. Khi đề ghi "dựa trên tỷ lệ mẫu câu trước", dùng $\hat{p}(1 - \hat{p})$ thay vì $0.25$, và trừ $n_0$ nếu hỏi "quan sát thêm".`,
          },
          {
            label: 'Kiểm định so sánh 2 tỷ lệ độc lập (tỷ lệ gộp) & $p$-giá trị một phía',
            formula: String.raw`\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad p\text{-value} = 1 - \Phi(z_0)\ \text{if } H_1: p_1 > p_2`,
            condition: String.raw`Kiểm định một phía mức $\alpha$ dùng ngưỡng $z_{1-\alpha}$ (không chia đôi $\alpha$) và **không** nhân $2$ vào $p$-giá trị.`,
          },
        ],
        quickMethod: String.raw`Luôn xác định rõ chỉ số $1 - \alpha/2$ (cho KTC) khác với $1 - \alpha$ (cho kiểm định một phía), đặc biệt khi đề dùng mức tin cậy/ý nghĩa không chuẩn (cần tra ngược từ thân Bảng Trang 90). Kiểm chứng chéo quyết định bằng cả miền bác bỏ $W_\alpha$ lẫn $p$-giá trị.`,
        pitfall: String.raw`Tính sai tỷ lệ gộp bằng trung bình cộng $(\hat{p}_1 + \hat{p}_2)/2$ khi $n_1 \neq n_2$, nhân đôi nhầm $p$-giá trị cho kiểm định một phía, hoặc dùng ngưỡng của mức $\alpha$ khác với mức $\alpha$ đề cho.`,
      },
      {
        id: 'prep-mth00044-synth-1-i5',
        questionRefs: 'Câu 4 (a–c)',
        topicTitle: 'Hồi quy Tuyến tính Đơn, Nội suy–Ngoại suy & Phân rã $SST/SSR/SSE$',
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Các tổng $S_{xx}, S_{yy}, S_{xy}$ và ước lượng OLS',
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \quad S_{yy} = \sum y_i^2 - n\bar{y}^2, \quad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}; \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \quad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Đường hồi quy $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ luôn đi qua $(\bar{x}, \bar{y})$. Diễn giải $\hat{\beta}_1, \hat{\beta}_0$ gắn đúng đơn vị của $X$ và $Y$.`,
          },
          {
            label: 'Phân rã biến thiên, Hệ số xác định $R^2$ & Tương quan $r_{XY}$',
            formula: String.raw`SST = S_{yy}, \qquad SSR = \hat{\beta}_1 S_{xy}, \qquad SSE = SST - SSR, \qquad R^2 = \frac{SSR}{SST} = r_{XY}^2, \qquad r_{XY} = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}`,
            condition: String.raw`Chốt kiểm tra nhanh: $0 \le SSR \le SST$, $SSE \ge 0$, $R^2 \in [0;\; 1]$ và $r_{XY}$ cùng dấu với $\hat{\beta}_1$.`,
          },
        ],
        quickMethod: String.raw`Thực hiện đúng quy trình 4 tầng Trang 46: 6 tổng cơ bản $\to S_{xx}, S_{yy}, S_{xy} \to \hat{\beta}_1, \hat{\beta}_0 \to$ dự báo & $SST, SSR, SSE, R^2, r_{XY}$. Khi đánh giá một điểm dự báo $x_0$, kiểm tra ngay $x_0$ có nằm trong miền khảo sát $[x_{\min};\; x_{\max}]$ (**nội suy**) hay vượt xa miền quan sát (**ngoại suy** — dễ mất tính tuyến tính do giới hạn vật lý).`,
        pitfall: String.raw`Viết ngược vị trí $\hat{\beta}_0$ và $\hat{\beta}_1$ trong $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$, hoặc nhầm $SSR = \hat{\beta}_1 S_{xx}$ thay vì $\hat{\beta}_1 S_{xy}$.`,
      },
    ],
    examChecklist: [
      String.raw`Giữ đầy đủ chữ số ở bước trung gian và làm tròn kết quả cuối đến **4 chữ số thập phân** (không ghi phân số).`,
      String.raw`Kiểm tra kỹ từ khóa **"đo thêm / quan sát thêm"** trong các câu chọn cỡ mẫu: lấy trần $\lceil n \rceil$ xong nhớ trừ $n_0$.`,
      String.raw`Đối chiếu độc lập từng mức ý nghĩa $\alpha$ (một phía dùng $1 - \alpha$, hai phía dùng $1 - \alpha/2$); không suy luận chéo từ KTC khác mức.`,
      String.raw`Ở câu hồi quy, kiểm chứng nhanh $SSE = SST - SSR \ge 0$, $R^2 = r_{XY}^2 \in [0;\; 1]$ và giữ đúng đơn vị khi diễn giải $\hat{\beta}_1, \hat{\beta}_0$.`,
    ],
  },

  // =========================================================================
  // 2. ĐỀ TỔNG HỢP DỰ ĐOÁN #02 — DẠNG NÂNG CAO & PHỦ BẪY 2021–2026
  // =========================================================================
  {
    examId: 'mock-MTH00044-synth-2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 10,
    summary: String.raw`Đề nâng cao 120 phút gồm 5 câu phủ trọn các dạng phân hóa & bẫy kinh điển: **PDF từng khúc & Trung vị**, **Bayes – Chuẩn ngược – Cỡ mẫu $\overline{X}_n$**, **Đổi độ tin cậy KTC – Hiệu chuẩn mẫu – $F$-test $\to$ Welch $t$-test**, **Kiểm định $\chi^2$ (gộp lớp & tính độc lập)**, và **Hồi quy đảo hàng – Tuyến tính hóa Hàm mũ**.`,
    items: [
      {
        id: 'prep-mth00044-synth-2-i1',
        questionRefs: 'Câu 1 (a–d)',
        topicTitle: 'BNN Liên tục Từng khúc (PDF/CDF), Trung vị & Biến đổi Tuyến tính',
        relatedTopicId: 'MTH00044-c2-t2',
        coreFormulas: [
          {
            label: 'Chuẩn hóa PDF và dựng CDF từng khúc $F(x)$',
            formula: String.raw`\int_{-\infty}^{+\infty} f(x)\,dx = 1, \qquad F(x) = \int_{-\infty}^{x} f(t)\,dt = F(a_k) + \int_{a_k}^{x} f(t)\,dt\ \ (x \in (a_k, a_{k+1}])`,
            condition: String.raw`Nếu $f(x) > 0$ trên $2$ khoảng liên tiếp thì $F(x)$ bắt buộc có đủ **$4$ nhánh** ($x < a_0$, hai nhánh giữa, và $x > a_2$ bằng $1$).`,
          },
          {
            label: 'Trung vị $m_e$ & Xác suất có điều kiện liên tục',
            formula: String.raw`F(m_e) = 0.5, \qquad P(X \ge b \mid X > a) = \frac{P(X \ge b)}{P(X > a)} = \frac{1 - F(b)}{1 - F(a)}\ \ (b > a)`,
            condition: String.raw`Tính $F$ tại điểm nối nhánh trước để khoanh đúng nhánh chứa $m_e$, rồi loại nghiệm nằm ngoài miền của nhánh đó.`,
          },
          {
            label: 'Kỳ vọng, Phương sai & Biến đổi tuyến tính $C = aX + b$',
            formula: String.raw`\mathrm{Var}(X) = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2, \qquad \mathbb{E}(aX + b) = a\mathbb{E}(X) + b, \qquad \mathrm{Var}(aX + b) = a^2\mathrm{Var}(X)`,
            condition: String.raw`Tách tích phân $\mathbb{E}(X), \mathbb{E}(X^2)$ theo từng đoạn của $f(x)$; hằng số $+b$ triệt tiêu trong phương sai còn hệ số $a$ bị **bình phương**.`,
          },
        ],
        quickMethod: String.raw`1) Giải hằng số $c$ từ $\int f = 1$ (kiểm tra $f(x) \ge 0$). 2) Dựng $F(x)$ bằng cách tích phân từng khúc và kiểm tra tính liên tục tại mọi điểm nối ($F$ ở đầu cuối phải bằng $1$). 3) Định vị nhánh chứa $m_e$ bằng giá trị $F$ tại mốc nối rồi giải $F(m_e) = 0.5$.`,
        pitfall: String.raw`Quên cộng phần tích lũy $F(a_1)$ vào nhánh thứ hai của $F(x)$ (làm $F$ tại biên phải nhỏ hơn $1$), lấy nhầm nghiệm phương trình bậc $2$ ngoài miền khi tìm $m_e$, hoặc quên bình phương $a^2$ trong $\mathrm{Var}(aX + b)$.`,
      },
      {
        id: 'prep-mth00044-synth-2-i2',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: String.raw`Xác suất Đầy đủ, Bayes, Phân phối Chuẩn ngược & Trung bình mẫu $\overline{X}_n$`,
        relatedTopicId: 'MTH00044-c1-t4',
        coreFormulas: [
          {
            label: 'Công thức Xác suất Đầy đủ & Công thức Bayes',
            formula: String.raw`P(A) = \sum_{i=1}^{m} P(H_i)P(A \mid H_i), \qquad P(H_k \mid A) = \frac{P(H_k)P(A \mid H_k)}{P(A)}`,
            condition: String.raw`$\{H_1, \dots, H_m\}$ là hệ đầy đủ (xung khắc từng đôi và $\sum P(H_i) = 1$).`,
          },
          {
            label: String.raw`Bài toán Chuẩn ngược tìm $\sigma$ từ xác suất đuôi`,
            formula: String.raw`P(X > x_0) = \alpha \iff \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right) = 1 - \alpha \iff \frac{x_0 - \mu}{\sigma} = z_{1-\alpha}`,
            condition: String.raw`Chuyển đuôi phải về hàm tích lũy $\Phi(\cdot) = 1 - \alpha$ trước khi giải tìm $\sigma$.`,
          },
          {
            label: String.raw`Tìm cỡ mẫu $n$ từ xác suất khoảng đối xứng của $\overline{X}_n$`,
            formula: String.raw`\overline{X}_n \sim \mathcal{N}\!\left(\mu;\; \frac{\sigma^2}{n}\right), \qquad P(|\overline{X}_n - \mu| < d) = 2\Phi\!\left(\frac{d\sqrt{n}}{\sigma}\right) - 1 \ge 1 - \alpha \iff \frac{d\sqrt{n}}{\sigma} \ge z_{1-\alpha/2}`,
            condition: String.raw`Luôn chia độ lệch chuẩn cho $\sqrt{n}$, giải $n \ge (z_{1-\alpha/2}\sigma/d)^2$ và làm tròn lên $n_{\min} = \lceil n \rceil$.`,
          },
        ],
        quickMethod: String.raw`Với Bayes, kiểm tra tổng $\sum P(H_i \mid A) = 1$ để phát hiện sai sót ngay. Với Chuẩn ngược và $\overline{X}_n$, vẽ nhanh trục đối xứng quanh $\mu$ để phân biệt phân vị một phía $z_{1-\alpha}$ (câu b) và phân vị hai phía $z_{1-\alpha/2}$ (câu c).`,
        pitfall: String.raw`Tra nhầm $z_{1-\alpha}$ thay vì $z_{1-\alpha/2}$ khi giải $2\Phi(\cdot) - 1 \ge 1 - \alpha$, hoặc quên yếu tố $\sqrt{n}$ trong độ lệch chuẩn $\sigma / \sqrt{n}$ của trung bình mẫu $\overline{X}_n$.`,
      },
      {
        id: 'prep-mth00044-synth-2-i3',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: String.raw`Đổi Độ tin cậy KTC Tỷ lệ, Hiệu chuẩn mẫu & $F$-test $\to$ Welch $t$-test`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: 'Đổi độ tin cậy KTC tỷ lệ không cần biết $n$ & cỡ mẫu tối thiểu',
            formula: String.raw`\mathrm{SE} = \frac{\varepsilon_1}{z_{1-\alpha_1/2}}, \qquad \varepsilon_2 = z_{1-\alpha_2/2} \cdot \mathrm{SE}, \qquad n \ge \left(\frac{z_{1-\alpha_2/2}}{\varepsilon^*}\right)^2 \hat{p}(1 - \hat{p})`,
            condition: String.raw`Trên cùng một mẫu, $\mathrm{SE} = \sqrt{\hat{p}(1-\hat{p})/n}$ không đổi nên tính thẳng $\varepsilon_2 = \varepsilon_1 \cdot \frac{z_{1-\alpha_2/2}}{z_{1-\alpha_1/2}}$.`,
          },
          {
            label: String.raw`Kiểm định $F$ hai phía so sánh hai phương sai ($H_0: \sigma_X^2 = \sigma_Y^2$)`,
            formula: String.raw`F_0 = \frac{s_x^2}{s_y^2} \sim \mathfrak{F}(df_1, df_2), \qquad W_\alpha = \left(0;\; \frac{1}{F_{1-\alpha/2}(df_2, df_1)}\right) \cup \left(F_{1-\alpha/2}(df_1, df_2);\; +\infty\right)`,
            condition: String.raw`Với $df_1 = n_x - 1$, $df_2 = n_y - 1$. Phép tịnh tiến hiệu chuẩn $x_i + c$ làm $\bar{x} = \bar{x}_{\text{raw}} + c$ nhưng **không làm đổi** $s_x$.`,
          },
          {
            label: String.raw`Kiểm định Welch $t$-test ($\sigma_X^2 \neq \sigma_Y^2$, hiệu giả thuyết $D_0$)`,
            formula: String.raw`t_0 = \frac{(\bar{x} - \bar{y}) - D_0}{\sqrt{\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}}} \sim T(df), \qquad df = \frac{\left(\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}\right)^2}{\dfrac{(s_x^2/n_x)^2}{n_x - 1} + \dfrac{(s_y^2/n_y)^2}{n_y - 1}}`,
            condition: String.raw`Lấy phần nguyên $\lfloor df \rfloor$ khi tra Bảng Student. Nếu mức ý nghĩa $\alpha$ không in sẵn cột, kẹp $t_{1-\alpha}^{df}$ giữa hai cột liền kề nhờ tính đơn điệu.`,
          },
        ],
        quickMethod: String.raw`Chạy đúng chuỗi 3 khâu: (a) tách $\mathrm{SE}$ từ biên sai số cũ rồi đổi phân vị $z$; (b) hiệu chuẩn $\bar{x}$ (giữ nguyên $s_x$) rồi tính tỷ số **bình phương** $s_x^2/s_y^2$ để kiểm định $F$; (c) căn cứ vào kết quả $F$-test chọn đúng Pooled hay Welch, nhớ trừ $D_0$ trên tử số $t_0$ và dùng kỹ thuật kẹp cột khi $\alpha$ lẻ.`,
        pitfall: String.raw`Quên bình phương thành $s_x^2 / s_y^2$ khi tính $F_0$ (lấy nhầm $s_x/s_y$), quên hiệu chuẩn $\bar{x}_{\text{raw}}$ (hoặc hiệu chuẩn nhầm cả $s_x$), hoặc bỏ sót $D_0$ trên tử số của $t_0$.`,
      },
      {
        id: 'prep-mth00044-synth-2-i4',
        questionRefs: 'Câu 4 (a–b)',
        topicTitle: String.raw`Kiểm định $\chi^2$: Phù hợp Phân phối (Gộp lớp, trừ $r$) & Tính Độc lập`,
        relatedTopicId: 'MTH00044-c7-t5',
        coreFormulas: [
          {
            label: String.raw`Kiểm định $\chi^2$ phù hợp phân phối (Goodness-of-fit)`,
            formula: String.raw`Q^2 = \sum_{j=1}^{k} \frac{(O_j - E_j)^2}{E_j} \approx \chi^2(k - r - 1), \qquad E_j = N p_j \ge 5,\qquad W_\alpha = \left[\chi^2_{1-\alpha,\, k-r-1};\; +\infty\right)`,
            condition: String.raw`$k$ là số lớp **sau khi gộp** mọi lớp có $E_j < 5$; $r$ là số tham số ước lượng từ mẫu (Poisson chưa biết $\lambda \implies \hat{\lambda} = \bar{x},\; r = 1$). Lớp đuôi cuối dùng $p_{\ge m} = 1 - \sum_{j < m} p_j$.`,
          },
          {
            label: String.raw`Kiểm định $\chi^2$ tính độc lập trên bảng ngẫu nhiên $r \times s$`,
            formula: String.raw`e_{ij} = \frac{n_i m_j}{N} \ge 5, \qquad Q^2 = \sum_{i=1}^{r}\sum_{j=1}^{s}\frac{(n_{ij} - e_{ij})^2}{e_{ij}} = \sum_{i=1}^{r}\sum_{j=1}^{s}\frac{n_{ij}^2}{e_{ij}} - N, \qquad df = (r - 1)(s - 1)`,
            condition: String.raw`Miền bác bỏ luôn **một phía phải** $Q^2 \ge \chi^2_{1-\alpha,\, df}$ (không chia đôi $\alpha$). Đối chiếu độc lập cho từng mức $\alpha$ được hỏi.`,
          },
        ],
        quickMethod: String.raw`Ở câu Goodness-of-fit: ước lượng tham số chưa biết trước $\to$ tính đủ $p_j$ (lớp cuối lấy phần bù để $\sum p_j = 1$) $\to$ kiểm tra mọi $E_j \ge 5$ và gộp lớp kề nếu có $E_j < 5$ $\to$ mới chốt $k$ và $df = k - r - 1$. Ở câu bảng chéo: kiểm tra tổng hàng/cột bằng $N$, tính $e_{ij} \ge 5$, tính $Q^2$ và so với từng ngưỡng $\chi^2_{1-\alpha,\, (r-1)(s-1)}$.`,
        pitfall: String.raw`Quên gộp lớp khi $E_j < 5$, quên trừ $r$ tham số ước lượng trong $df = k - r - 1$, tính lớp đuôi Poisson bằng $P(X = m)$ thay vì $P(X \ge m)$, hoặc lấy nhầm $df = rs - 1$ thay vì $(r - 1)(s - 1)$.`,
      },
      {
        id: 'prep-mth00044-synth-2-i5',
        questionRefs: 'Câu 5 (a–b)',
        topicTitle: String.raw`Hồi quy Đảo hàng & Tuyến tính hóa Mô hình Hàm mũ $Y = b_0 b_1^X$`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: String.raw`Hồi quy tuyến tính đơn $Y = a_0 + a_1 X + \varepsilon$ & dấu của $r_{XY}$`,
            formula: String.raw`\hat{a}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{a}_0 = \bar{y} - \hat{a}_1\bar{x}, \qquad R^2 = \frac{\hat{a}_1 S_{xy}}{S_{yy}}, \qquad r_{XY} = \operatorname{sgn}(\hat{a}_1)\sqrt{R^2}`,
            condition: String.raw`Kiểm tra kỹ nhãn hàng trong bảng dữ liệu để gán đúng biến giải thích $X$ và biến phụ thuộc $Y$!`,
          },
          {
            label: 'Tuyến tính hóa mô hình hàm mũ $Y = b_0 b_1^X$ ($b_0, b_1 > 0$)',
            formula: String.raw`Z = \ln(Y) = \ln(b_0) + X\ln(b_1) + \varepsilon' = c_0 + c_1 X + \varepsilon' \implies \hat{b}_0 = e^{\hat{c}_0}, \quad \hat{b}_1 = e^{\hat{c}_1}`,
            condition: String.raw`Hồi quy OLS biến mới $Z = \ln(Y)$ theo $X$ để tìm $\hat{c}_1 = S_{xz}/S_{xx}$, $\hat{c}_0 = \bar{z} - \hat{c}_1\bar{x}$, rồi lấy hàm mũ ngược đúng cơ số $e$ (hoặc $10$ nếu dùng $\log_{10}$).`,
          },
        ],
        quickMethod: String.raw`1) Đọc tên từng hàng trong bảng trước khi bấm máy để tránh nhập đảo $X$ và $Y$. 2) Với hàm mũ, lập cột $z_i = \ln(y_i)$, chạy lại đúng quy trình OLS giữa $(X, Z)$ để tìm $\hat{c}_1, \hat{c}_0, R^2_{XZ}$, rồi khôi phục $\hat{b}_0 = e^{\hat{c}_0}, \hat{b}_1 = e^{\hat{c}_1}$ và dự báo bằng $\widehat{Y}(x) = \hat{b}_0 \hat{b}_1^x$.`,
        pitfall: String.raw`Nhập ngược hàng trên/hàng dưới giữa $Y$ và $X$, quên dấu âm của $r_{XY}$ khi $\hat{a}_1 < 0$, hoặc dừng ngay ở $\hat{c}_0, \hat{c}_1$ mà quên lấy lũy thừa ngược $e^{\hat{c}_0}, e^{\hat{c}_1}$ (hoặc lệch cơ số giữa $\log_{10}$ và $e$).`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1 (PDF từng khúc): kiểm tra $F(x)$ đủ $4$ nhánh, liên tục tại mọi điểm nối và $F$ ở đầu cuối đúng bằng $1$.`,
      String.raw`Câu 3: kiểm tra đã hiệu chuẩn phép tịnh tiến cho $\bar{x}$ (giữ nguyên $s_x$), tính $F_0 = s_x^2/s_y^2$ (có bình phương) và trừ đúng $D_0$ trên tử số $t_0$.`,
      String.raw`Câu 4 ($\chi^2$): kiểm tra mọi $E_j \ge 5$ (gộp lớp nếu thiếu), $\sum p_j = 1$, và $df = k - r - 1$ (phân phối) vs $(r - 1)(s - 1)$ (độc lập).`,
      String.raw`Câu 5 (Hồi quy): xác nhận đúng hàng nào là $X$, hàng nào là $Y$, kiểm tra dấu của $r_{XY}$ và khôi phục đúng $\hat{b}_0 = e^{\hat{c}_0}, \hat{b}_1 = e^{\hat{c}_1}$.`,
    ],
  },

  // =========================================================================
  // 3. ĐỀ THI THẬT CK1 2025–2026 (CA 1)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2025-2026-ca1',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề thi thật CK1 2025–2026 (Ca 1, 90 phút, 4 câu tự luận): **Chuẩn – Nhị thức – Xấp xỉ Chuẩn có hiệu chỉnh**, **Hiệu chuẩn tịnh tiến, KTC Student & Cỡ mẫu đo thêm**, **Kiểm định Student 1 mẫu & Welch $t$-test mức $\alpha$ lẻ**, và **Hồi quy Tuyến tính & Tuyến tính hóa Hàm mũ**.`,
    items: [
      {
        id: 'prep-mth00044-2526-ca1-i1',
        questionRefs: 'Câu 1 (a–c)',
        topicTitle: 'Phân phối Chuẩn, Nhị thức cỡ nhỏ & Xấp xỉ Chuẩn có hiệu chỉnh',
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Chuẩn hóa biến ngẫu nhiên Chuẩn & xác suất đuôi phải',
            formula: String.raw`P(a \le X \le b) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right), \qquad p = P(X > x_0) = 1 - \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right)`,
            condition: String.raw`Với $X \sim \mathcal{N}(\mu;\; \sigma^2)$; dùng $\Phi(-z) = 1 - \Phi(z)$ khi tra Bảng Trang 90.`,
          },
          {
            label: 'Nhị thức cỡ nhỏ cho biến cố "nhiều nhất $k$"',
            formula: String.raw`Y \sim B(n;\; p), \qquad P(Y \le k) = \sum_{j=0}^{k} C_n^j p^j (1 - p)^{n-j}`,
            condition: String.raw`Bắt buộc tính trực tiếp khi $np < 5$ (không dùng xấp xỉ Chuẩn).`,
          },
          {
            label: 'Xấp xỉ Nhị thức bằng Chuẩn cỡ lớn có hiệu chỉnh liên tục',
            formula: String.raw`\mu_W = np,\quad \sigma_W = \sqrt{np(1 - p)}, \qquad P(a \le W \le b) \approx \Phi\!\left(\frac{b + 0.5 - \mu_W}{\sigma_W}\right) - \Phi\!\left(\frac{a - 0.5 - \mu_W}{\sigma_W}\right)`,
            condition: String.raw`Kiểm tra $np \ge 5$ và $n(1 - p) \ge 5$; giữ độ chính xác trung gian và làm tròn $z$ đến $2$ chữ số thập phân khi tra bảng.`,
          },
        ],
        quickMethod: String.raw`Kiểm tra rõ đề cho trực tiếp độ lệch chuẩn $\sigma$ hay phương sai $\sigma^2$. Ở phần Nhị thức, tính ngay tích $np$: nếu $np < 5$ thì cộng trực tiếp các số hạng $C_n^j p^j (1-p)^{n-j}$; nếu $np \ge 5$ và $n(1-p) \ge 5$ thì chuyển sang xấp xỉ Chuẩn có hiệu chỉnh đoạn đóng $[a - 0.5;\; b + 0.5]$.`,
        pitfall: String.raw`Lấy nhầm $p = \Phi(z_0)$ thay vì $1 - \Phi(z_0)$ cho biến cố vượt ngưỡng $X > x_0$, xấp xỉ Chuẩn nhầm khi $np < 5$, hoặc hiệu chỉnh ngược dấu hai đầu đoạn đóng.`,
      },
      {
        id: 'prep-mth00044-2526-ca1-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: 'Hiệu chuẩn Tịnh tiến, KTC Student-$t$ & Chọn cỡ mẫu đo thêm',
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Tính chất tịnh tiến dữ liệu thô $x_i = x_i^{\mathrm{raw}} + c$`,
            formula: String.raw`\bar{x} = \bar{x}_{\text{raw}} + c, \qquad s^2 = \frac{1}{n - 1}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \frac{1}{n - 1}\sum_{i=1}^{n}(x_i^{\text{raw}} - \bar{x}_{\text{raw}})^2`,
            condition: String.raw`Cộng/trừ cùng một hằng số $c$ vào mọi quan trắc làm dịch chuyển trung bình mẫu thêm $c$, nhưng phương sai và độ lệch chuẩn $s$ **không đổi**.`,
          },
          {
            label: String.raw`KTC Student-$t$ ($n \le 30$) & Chọn cỡ mẫu đo thêm`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(\mu) = \bar{x} \pm t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}}, \qquad n_{\min} = \left\lceil \left(\frac{z_{1-\alpha/2}\cdot s}{\varepsilon^*}\right)^2 \right\rceil, \qquad n_{\text{extra}} = n_{\min} - n_0`,
            condition: String.raw`Tổng thể chuẩn, chưa biết $\sigma^2$. Theo công thức Trang 43 HCMUS, dùng $z_{1-\alpha/2}$ và $s$ khi tìm cỡ mẫu rồi trừ $n_0$ nếu đề hỏi "đo thêm".`,
          },
        ],
        quickMethod: String.raw`Đọc kỹ phần mô tả phép đo để không bỏ sót hệ số điều chỉnh cố định $+c$. Bấm 1-Var Stats trên dữ liệu thô để lấy $\bar{x}_{\text{raw}}$ và $s_{n-1}$, cộng $+c$ vào trung bình, lập KTC bằng $t_{1-\alpha/2}^{n-1}$, rồi tính $n_{\min}$ ở độ tin cậy mới và trừ đi số mẫu ban đầu.`,
        pitfall: String.raw`Quên cộng hệ số hiệu chỉnh $+c$ vào $\bar{x}$, lấy nhầm $\sigma_n$ thay vì $s_{n-1}$, hoặc quên trừ $n_0$ khi đề hỏi số lượng cần đo **thêm**.`,
      },
      {
        id: 'prep-mth00044-2526-ca1-i3',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: String.raw`Kiểm định Student 1 mẫu, Welch $t$-test ($D_0 \neq 0$) & Kẹp phân vị`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định Student 1 mẫu ($n \le 30$, chưa biết $\sigma^2$)`,
            formula: String.raw`t_0 = \frac{\bar{y} - \mu_0}{s_y / \sqrt{n_y}} \sim T(n_y - 1), \qquad W_\alpha = \left(t_{1-\alpha}^{n_y - 1};\; +\infty\right)\ \text{if } H_1: \mu_Y > \mu_0`,
            condition: String.raw`Nếu $1 - \alpha$ nằm giữa hai cột $q_1 < 1 - \alpha < q_2$ của Bảng Trang 91, dùng tính đơn điệu $t_{q_1}^{df} < t_{1-\alpha}^{df} < t_{q_2}^{df}$ để kẹp chặt.`,
          },
          {
            label: String.raw`Kiểm định Welch $t$-test 2 mẫu độc lập ($\sigma_1^2 \neq \sigma_2^2$, hiệu $D_0$)`,
            formula: String.raw`t_0 = \frac{(\bar{y} - \bar{x}) - D_0}{\sqrt{\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}}} \sim T(df), \qquad df = \frac{\left(\dfrac{s_x^2}{n_x} + \dfrac{s_y^2}{n_y}\right)^2}{\dfrac{(s_x^2/n_x)^2}{n_x - 1} + \dfrac{(s_y^2/n_y)^2}{n_y - 1}}`,
            condition: String.raw`Làm tròn xuống phần nguyên $\lfloor df \rfloor$. Nếu $df$ và $1 - \alpha/2$ không in trực tiếp trên Bảng Trang 91, kẹp bằng hai cột và hai hàng lân cận.`,
          },
        ],
        quickMethod: String.raw`1) Kiểm tra kỹ câu hỏi có hiệu giả thuyết $D_0 \neq 0$ (ví dụ "cao hơn $D_0$ đơn vị") và xác định đúng kiểm định một phía hay hai phía. 2) Khi thấy mức ý nghĩa $\alpha$ lẻ không có cột sẵn trên Bảng Student Trang 91, đừng hoang mang: so sánh trực tiếp $|t_0|$ với cận dưới/cận trên từ hai cột liền kề để kết luận chặt chẽ.`,
        pitfall: String.raw`Quên trừ $D_0$ trên tử số của $t_0$, dùng nhầm Pooled $s_p^2$ dù đề ghi rõ **phương sai khác nhau**, hoặc quên bình phương từng số hạng $(s^2/n)^2$ dưới mẫu số của công thức $df$ Welch.`,
      },
      {
        id: 'prep-mth00044-2526-ca1-i4',
        questionRefs: 'Câu 4 (a–e)',
        topicTitle: String.raw`Hồi quy Tuyến tính Đơn & Tuyến tính hóa Mô hình Hàm mũ $Y = b_0 b_1^X$`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Mô hình tuyến tính OLS, $R^2$ & Hệ số tương quan $r$',
            formula: String.raw`\hat{a}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{a}_0 = \bar{y} - \hat{a}_1\bar{x}, \qquad R^2 = \frac{\hat{a}_1 S_{xy}}{S_{yy}}, \qquad r = \operatorname{sgn}(\hat{a}_1)\sqrt{R^2}`,
            condition: String.raw`Đánh giá giá trị dự báo $\widehat{Y}(x_0)$ có nằm trong miền giá trị hợp lý của $Y$ hay không và có phải phép ngoại suy hay không.`,
          },
          {
            label: 'Biến đổi logarit tuyến tính hóa $Y = b_0 b_1^X$',
            formula: String.raw`Z = \ln(Y) = \ln(b_0) + X\ln(b_1) + \varepsilon' = c_0 + c_1 X + \varepsilon' \implies \hat{b}_0 = e^{\hat{c}_0}, \quad \hat{b}_1 = e^{\hat{c}_1}`,
            condition: String.raw`Hồi quy OLS cặp $(X, Z)$ tìm $\hat{c}_1 = S_{xz}/S_{xx}$ và $\hat{c}_0 = \bar{z} - \hat{c}_1\bar{x}$, rồi lấy hàm mũ ngược. Dùng $\log_{10}(Y)$ với $10^{\hat{c}'_0}, 10^{\hat{c}'_1}$ cũng cho đúng cùng $\hat{b}_0, \hat{b}_1$.`,
          },
        ],
        quickMethod: String.raw`Ở câu tuyến tính, tính đủ 6 tổng, nhận xét độ phù hợp bằng $R^2, r$ (nhớ đối chiếu dấu của $r$ với $\hat{a}_1$) và đánh giá dự báo tại biên có nằm trong miền giá trị hợp lý của $Y$ hay không và có phải ngoại suy không. Sang phần hàm mũ, lập dãy $z_i = \ln(y_i)$ rồi lặp lại quy trình OLS, khôi phục $\hat{b}_0, \hat{b}_1$ và thế trực tiếp vào $\widehat{Y} = \hat{b}_0 \hat{b}_1^X$ để dự báo.`,
        pitfall: String.raw`Bấm $r = +\sqrt{R^2}$ mà quên gán dấu âm khi $\hat{a}_1 < 0$, quên bước lũy thừa ngược $\hat{b}_0 = e^{\hat{c}_0}, \hat{b}_1 = e^{\hat{c}_1}$, hoặc dùng $\log_{10}$ lúc biến đổi nhưng lại dùng $e^{(\cdot)}$ lúc khôi phục.`,
      },
    ],
    examChecklist: [
      String.raw`Làm tròn tất cả kết quả cuối đến **4 chữ số thập phân**, không viết dạng phân số; giữ đủ chữ số trung gian.`,
      String.raw`Câu 2: kiểm tra đã cộng hệ số hiệu chuẩn cố định vào $\bar{x}$ và đã trừ $n_0$ cho câu hỏi "đo thêm".`,
      String.raw`Câu 3: kiểm tra kỹ phân vị kẹp trên Bảng Student Trang 91 khi $\alpha$ không phải cột chuẩn, và đừng bỏ sót $D_0$ trong tử số Welch.`,
      String.raw`Câu 4: kiểm tra dấu của $r$ theo $\hat{a}_1$, và kiểm tra đã lấy lũy thừa ngược đúng cơ số để ra $\hat{b}_0, \hat{b}_1$.`,
    ],
  },

  // =========================================================================
  // 4. ĐỀ THI THẬT CK1 2025–2026 (CA 2)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2025-2026-ca2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề thi thật CK1 2025–2026 (Ca 2, 90 phút, 4 câu tự luận): **Chuẩn đuôi trái & Nhị thức đối lập**, **Dữ liệu thô, KTC Student & Kiểm định Trung bình 1–2 mẫu (Pooled $t$)**, **KTC & Kiểm định So sánh 2 Tỷ lệ một phía**, và **Hồi quy từ 5 Tổng thống kê**.`,
    items: [
      {
        id: 'prep-mth00044-2526-ca2-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: 'Phân phối Chuẩn (đuôi trái) & Biến cố "Ít nhất một" trên Nhị thức',
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Xác suất đuôi trái phân phối Chuẩn',
            formula: String.raw`X \sim \mathcal{N}(\mu;\; \sigma^2) \implies p = P(X < x_0) = \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right) = 1 - \Phi\!\left(\left|\frac{x_0 - \mu}{\sigma}\right|\right)\ \ (x_0 < \mu)`,
            condition: String.raw`Làm tròn $z$ đến $2$ chữ số thập phân để tra Bảng Trang 90 khi $x_0 < \mu$.`,
          },
          {
            label: 'Biến cố "ít nhất một" trong $n$ phép thử độc lập',
            formula: String.raw`Y \sim B(n;\; p), \qquad P(Y \ge 1) = 1 - P(Y = 0) = 1 - (1 - p)^n`,
            condition: String.raw`Khi $np < 5$, tuyệt đối dùng công thức Nhị thức chính xác thay vì xấp xỉ Chuẩn.`,
          },
        ],
        quickMethod: String.raw`Tầng 1 chuẩn hóa $x_0 < \mu$ ra $z < 0$ rồi đổi $\Phi(-|z|) = 1 - \Phi(|z|)$ để lấy tỷ lệ $p$. Tầng 2 gặp cụm từ **"ít nhất một"** lập tức dùng biến cố đối lập $1 - (1 - p)^n$ để tính một dòng ra ngay kết quả chính xác.`,
        pitfall: String.raw`Cố áp xấp xỉ Chuẩn cho Nhị thức dù $np \ll 5$ (gây sai số lớn), hoặc tính nhầm $P(Y = 1)$ thay vì $P(Y \ge 1) = 1 - P(Y = 0)$.`,
      },
      {
        id: 'prep-mth00044-2526-ca2-i2',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: 'Dữ liệu thô, KTC Student-$t$ & Kiểm định Trung bình 1–2 mẫu (Pooled $t$)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`KTC & Kiểm định Student 1 mẫu ($n_1 \le 30$, tổng thể chuẩn)`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(\mu_1) = \bar{x}_1 \pm t_{1-\alpha/2}^{n_1 - 1}\frac{s_1}{\sqrt{n_1}}, \qquad t_0 = \frac{\bar{x}_1 - \mu_0}{s_1 / \sqrt{n_1}} \sim T(n_1 - 1)`,
            condition: String.raw`Tính $s_1$ chia cho $n_1 - 1$. Kiểm định một phía phải $H_1: \mu_1 > \mu_0$ ở mức $\alpha$ có miền bác bỏ $W_\alpha = (t_{1-\alpha}^{n_1 - 1};\; +\infty)$.`,
          },
          {
            label: String.raw`Kiểm định hai phía Pooled $t$-test ($\sigma_1^2 = \sigma_2^2$)`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Đối thuyết hai phía $H_1: \mu_1 \neq \mu_2$ có miền bác bỏ $|t_0| > t_{1-\alpha/2}^{n_1 + n_2 - 2}$.`,
          },
        ],
        quickMethod: String.raw`Bấm máy tính 1-Var Stats trên dãy số liệu mẫu 1 để kiểm tra $\sum x_{1i}, \bar{x}_1, s_1$. Thực hiện độc lập 3 câu: (a) tra cột $1 - \alpha/2$ cho KTC; (b) tính riêng $t_0$ và tra cột một phía $1 - \alpha$ ở mức ý nghĩa mới; (c) tính $s_p^2 \to s_p \to t_0$ với $df = n_1 + n_2 - 2$.`,
        pitfall: String.raw`Đừng suy kết luận kiểm định một phía mức $\alpha$ từ KTC có độ tin cậy khác; luôn so trực tiếp $t_0$ với giá trị tới hạn tương ứng, và tránh dùng $s_p^2$ chưa khai căn ở mẫu số của $t_0$.`,
      },
      {
        id: 'prep-mth00044-2526-ca2-i3',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: 'Khoảng tin cậy & Kiểm định Một phía So sánh 2 Tỷ lệ',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: 'Khoảng tin cậy cho tỷ lệ $p_A$ (cỡ mẫu lớn)',
            formula: String.raw`\mathrm{CI}_{1-\alpha}(p_A) = \left[\hat{p}_A - z_{1-\alpha/2}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}};\; \hat{p}_A + z_{1-\alpha/2}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}}\right]`,
            condition: String.raw`Áp dụng khi $n_A \hat{p}_A \ge 5$ và $n_A(1 - \hat{p}_A) \ge 5$.`,
          },
          {
            label: 'Kiểm định so sánh hai tỷ lệ độc lập (tỷ lệ gộp)',
            formula: String.raw`\hat{p} = \frac{x_A + x_B}{n_A + n_B}, \qquad z_0 = \frac{\hat{p}_B - \hat{p}_A}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_A} + \dfrac{1}{n_B}\right)}} \sim \mathcal{N}(0;\; 1)`,
            condition: String.raw`Với đối thuyết một phía phải $H_1: p_B > p_A$, miền bác bỏ là $W_\alpha = (z_{1-\alpha};\; +\infty)$.`,
          },
        ],
        quickMethod: String.raw`Giữ nguyên độ chính xác của $\hat{p}_A, \hat{p}_B, \hat{p}$ trong bước trung gian để tránh sai số làm tròn tích lũy. Tra đúng phân vị một phía $z_{1-\alpha}$ theo đúng mức $\alpha$ đề yêu cầu.`,
        pitfall: String.raw`Tính nhầm tỷ lệ gộp bằng trung bình cộng $(\hat{p}_A + \hat{p}_B)/2$ khi $n_A \neq n_B$, hoặc dùng ngưỡng của mức $\alpha$ khác với mức $\alpha$ đề cho.`,
      },
      {
        id: 'prep-mth00044-2526-ca2-i4',
        questionRefs: 'Câu 4 (a–c)',
        topicTitle: 'Hồi quy Tuyến tính từ 5 Tổng thống kê & Chốt kiểm tra Cauchy–Schwarz',
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Tính $S_{xx}, S_{yy}, S_{xy}$ và hệ số OLS từ 5 tổng cho sẵn',
            formula: String.raw`S_{xx} = \sum x_j^2 - \frac{\left(\sum x_j\right)^2}{n}, \quad S_{yy} = \sum y_j^2 - \frac{\left(\sum y_j\right)^2}{n}, \quad S_{xy} = \sum x_j y_j - \frac{\left(\sum x_j\right)\left(\sum y_j\right)}{n}`,
            condition: String.raw`Sau đó tính $\hat{\beta}_1 = S_{xy}/S_{xx}$, $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ và dự báo $\hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0$.`,
          },
          {
            label: 'Hệ số xác định $R^2$, Tương quan $r$ & Bất đẳng thức Cauchy–Schwarz',
            formula: String.raw`R^2 = \frac{S_{xy}^2}{S_{xx} S_{yy}} \in [0;\; 1], \qquad r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} \in [-1;\; 1] \iff |S_{xy}| \le \sqrt{S_{xx} S_{yy}}`,
            condition: String.raw`Với mọi bộ dữ liệu thực hợp lệ, luôn phải thỏa $|S_{xy}| \le \sqrt{S_{xx}S_{yy}}$ (tương đương $0 \le R^2 \le 1$ và $SSE \ge 0$).`,
          },
        ],
        quickMethod: String.raw`Ngay sau khi tính $S_{xx}, S_{yy}, S_{xy}$ từ các tổng đề cho, kiểm tra ngay chốt vàng $S_{xx} > 0$, $S_{yy} \ge 0$ và $|S_{xy}| \le \sqrt{S_{xx} S_{yy}}$. Nếu bấm lại cẩn thận mà bộ tổng đề in vẫn vi phạm bất đẳng thức này ($R^2 > 1$ hoặc $|r| > 1$), hãy trình bày đầy đủ công thức, tính trung thực theo số liệu đề cho và ghi rõ nhận xét phát hiện bất thường toán học — không tự ý sửa đề hay đảo ngược công thức.`,
        pitfall: String.raw`Không kiểm tra điều kiện $0 \le R^2 \le 1,\; |r| \le 1$, hoặc thấy $R^2 > 1$ rồi tự ý nghịch đảo $1/R^2$ để ép số vào $[0;\; 1]$ làm sai hoàn toàn bản chất công thức.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: kiểm tra $np$ trước khi chọn Nhị thức trực tiếp hay xấp xỉ Chuẩn; với "ít nhất một" dùng ngay $1 - (1 - p)^n$.`,
      String.raw`Câu 2: lấy đúng $s_{n-1}$ từ dữ liệu thô, tính độc lập từng mức $\alpha$ và không quên khai căn $s_p$ trong Pooled $t$.`,
      String.raw`Câu 3: dùng tỷ lệ gộp $\hat{p} = (x_1 + x_2)/(n_1 + n_2)$ và giữ tối thiểu $5$ chữ số ở bước trung gian.`,
      String.raw`Câu 4: luôn kiểm tra chốt Cauchy–Schwarz $|S_{xy}| \le \sqrt{S_{xx} S_{yy}}$ ($0 \le R^2 \le 1$) và làm tròn kết quả cuối $4$ chữ số thập phân.`,
    ],
  },

  // =========================================================================
  // 5. ĐỀ THI THẬT CK2 2025–2026 (25CKH)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2025-2026-25ckh',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề thi thật CK2 2025–2026 (Khóa 25CKH, 90 phút, 3 câu tự luận lớn): **Dữ liệu thô 2 mẫu, KTC Student mức tin cậy lẻ, Cỡ mẫu biết $\sigma$ & Kiểm định Trung bình 1–2 mẫu**, **KTC – Cỡ mẫu thêm – Kiểm định 2 Tỷ lệ**, và **Đường chuẩn Hồi quy Tuyến tính & Đánh giá $r, R^2$**.`,
    items: [
      {
        id: 'prep-mth00044-2526-25ckh-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Dữ liệu thô, KTC Student-$t$ (mức tin cậy lẻ) & Cỡ mẫu tối thiểu khi biết $\sigma$`,
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy Student-$t$ cho $\mu$ từ dữ liệu thô ($n \le 30$)`,
            formula: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i, \qquad s = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^2}, \qquad \mathrm{CI}_{1-\alpha}(\mu) = \bar{x} \pm t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}}`,
            condition: String.raw`Với độ tin cậy không phải $95\%$, tính chính xác $\alpha$ rồi tra cột $1 - \alpha/2$ (không tra cột $1 - \alpha$!).`,
          },
          {
            label: String.raw`Cỡ mẫu tối thiểu khi đã giả sử biết độ lệch chuẩn tổng thể $\sigma$`,
            formula: String.raw`n \ge \left(\frac{z_{1-\alpha/2}\cdot \sigma}{\varepsilon^*}\right)^2 \implies n_{\min} = \lceil n \rceil`,
            condition: String.raw`Dùng đúng $\sigma$ mà đề giả sử (không thay bằng $s$ của mẫu câu trước). Đọc kỹ đề hỏi **"tổng số lần tối thiểu"** ($n_{\min}$) hay **"làm thêm"** ($n_{\min} - n_0$).`,
          },
        ],
        quickMethod: String.raw`Nhập cẩn thận toàn bộ dữ liệu mẫu A và B vào máy tính (kiểm tra khớp cỡ mẫu $n$ trước khi đọc $\bar{x}, s_{n-1}$). Ở câu (b), đối chiếu hai chi tiết dễ sót: (1) dùng đúng $\sigma$ đề cho, (2) xác nhận đề hỏi tổng số thí nghiệm cần thực hiện hay số thí nghiệm cần làm thêm.`,
        pitfall: String.raw`Tra nhầm cột $1 - \alpha$ thay vì $1 - \alpha/2$ cho KTC hai phía, hoặc thay nhầm $s$ của mẫu vào công thức cỡ mẫu dù đề đã giả sử rõ $\sigma$.`,
      },
      {
        id: 'prep-mth00044-2526-25ckh-i2',
        questionRefs: 'Câu 1 (c–d)',
        topicTitle: 'Kiểm định Student 1 mẫu & Pooled $t$-test 2 mẫu cùng cỡ',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định Student 1 mẫu một phía trái ($H_1: \mu_A < \mu_0$)`,
            formula: String.raw`t_0 = \frac{\bar{x}_A - \mu_0}{s_A / \sqrt{n_A}} \sim T(n_A - 1), \qquad W_\alpha = \left(-\infty;\; -t_{1-\alpha}^{n_A - 1}\right)`,
            condition: String.raw`Tra cột một phía $1 - \alpha$ (cùng giá trị số với $t_{1-\alpha'/2}^{n_A-1}$ khi $\alpha' = 2\alpha$) và đặt dấu âm ở đuôi trái.`,
          },
          {
            label: String.raw`Pooled $t$-test 2 mẫu độc lập cùng cỡ ($n_A = n_B$, $\sigma_A^2 = \sigma_B^2$)`,
            formula: String.raw`s_p^2 = \frac{(n_A - 1)s_A^2 + (n_B - 1)s_B^2}{n_A + n_B - 2} = \frac{s_A^2 + s_B^2}{2}, \qquad t_0 = \frac{\bar{x}_A - \bar{x}_B}{s_p\sqrt{\dfrac{2}{n_A}}} \sim T(2n_A - 2)`,
            condition: String.raw`Rút gọn $s_p^2 = (s_A^2 + s_B^2)/2$ chỉ dùng được khi $n_A = n_B$. Với đối thuyết một phía phải $H_1: \mu_A > \mu_B$, miền bác bỏ là $(t_{1-\alpha}^{df};\; +\infty)$.`,
          },
        ],
        quickMethod: String.raw`Kiểm tra bậc tự do $df = n_A + n_B - 2$ và tra đúng cột **một phía** $1 - \alpha$ trên Bảng Student Trang 91 (tránh nhầm sang cột hai phía $1 - \alpha/2$).`,
        pitfall: String.raw`Tra nhầm cột hai phía $t_{1-\alpha/2}^{df}$ thay vì cột một phía $t_{1-\alpha}^{df}$ cho kiểm định một phía, hoặc quên dấu trừ ở miền bác bỏ bên trái.`,
      },
      {
        id: 'prep-mth00044-2526-25ckh-i3',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: 'KTC Tỷ lệ, Cỡ mẫu kiểm tra thêm & Kiểm định 2 Tỷ lệ một phía',
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: 'KTC tỷ lệ $p_A$ & Cỡ mẫu cần kiểm tra thêm',
            formula: String.raw`\mathrm{CI}_{1-\alpha}(p_A) = \hat{p}_A \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}_A(1 - \hat{p}_A)}{n_A}}, \qquad n_{\text{extra}} = \left\lceil \left(\frac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \hat{p}_A(1 - \hat{p}_A) \right\rceil - n_A`,
            condition: String.raw`Khi đề yêu cầu dựa trên $\hat{p}_A$ từ câu trước, dùng $\hat{p}_A(1 - \hat{p}_A)$ (không dùng $0.25$) và giữ nguyên độ tin cậy của câu (a).`,
          },
          {
            label: 'Kiểm định một phía so sánh hai tỷ lệ độc lập ($H_1: p_A > p_B$)',
            formula: String.raw`\hat{p} = \frac{x_A + x_B}{n_A + n_B}, \qquad z_0 = \frac{\hat{p}_A - \hat{p}_B}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_A} + \dfrac{1}{n_B}\right)}}, \qquad W_\alpha = \left(z_{1-\alpha};\; +\infty\right)`,
            condition: String.raw`Bỏ qua các ngưỡng kỹ thuật mô tả định nghĩa biến cố ở câu mở đầu — chỉ đưa đúng $(n_A, x_A)$ và $(n_B, x_B)$ vào công thức.`,
          },
        ],
        quickMethod: String.raw`Đọc tách bạch đâu là **ngưỡng kỹ thuật định nghĩa "không đạt chuẩn"** (thông tin bối cảnh) và đâu là **mức ý nghĩa $\alpha$**. Phân biệt rõ Câu 1b (hỏi tổng cỡ mẫu $n_{\min}$) với Câu 2b (hỏi kiểm tra **thêm** $n_{\min} - n_A$).`,
        pitfall: String.raw`Nhầm con số ngưỡng tạp chất/kỹ thuật ở đầu bài thành mức ý nghĩa $\alpha$, hoặc thay nhầm $0.25$ thay vì $\hat{p}_A(1-\hat{p}_A)$ và quên trừ $n_A$ ở câu "kiểm tra thêm".`,
      },
      {
        id: 'prep-mth00044-2526-25ckh-i4',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: String.raw`Đường chuẩn Hồi quy Tuyến tính, Ý nghĩa $\hat{\beta}_1$ & Đánh giá $r, R^2$`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: String.raw`Ước lượng OLS $\hat{\beta}_1, \hat{\beta}_0$ & Dự báo nội suy`,
            formula: String.raw`\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad \hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0`,
            condition: String.raw`Giữ tối thiểu $6$ chữ số cho $\hat{\beta}_1$ khi tính $\hat{\beta}_0$ và $\hat{y}(x_0)$ để tránh sai số tích lũy ở chữ số thập phân thứ $4$.`,
          },
          {
            label: 'Hệ số tương quan $r$ & Hệ số xác định $R^2$',
            formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}}, \qquad R^2 = r^2 = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}}`,
            condition: String.raw`Giải thích $\hat{\beta}_1$ phải gắn đơn vị vật lý/hóa học của cả $y$ và $x$ (mức tăng trung bình của $y$ khi $x$ tăng $1$ đơn vị).`,
          },
        ],
        quickMethod: String.raw`Kiểm tra lại đủ $n$ cặp $(x_i, y_i)$ và tổng $\sum x_i, \sum y_i$ trên máy tính. Khi nhận xét độ tin cậy của đường chuẩn, kết hợp cả $r$ (mức độ tương quan tuyến tính thuận/nghịch) lẫn $R^2$ (phần trăm biến thiên của $y$ được giải thích bởi $x$ trong miền nội suy).`,
        pitfall: String.raw`Đảo vị trí $\hat{\beta}_0$ và $\hat{\beta}_1$ trong $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$, hoặc diễn giải ý nghĩa $\hat{\beta}_1$ chung chung mà thiếu đơn vị thực nghiệm.`,
      },
    ],
    examChecklist: [
      String.raw`Phân biệt ngay từ đầu: Câu 1b hỏi **tổng số lần tối thiểu** ($n_{\min}$), còn Câu 2b hỏi **kiểm tra thêm** ($n_{\min} - n_A$).`,
      String.raw`Kiểm tra cột tra bảng cho độ tin cậy không chuẩn: KTC hai phía dùng $1 - \alpha/2$; kiểm định một phía dùng $1 - \alpha$.`,
      String.raw`Rà soát không nhầm ngưỡng tiêu chuẩn kỹ thuật ở phần mở đầu Câu 2 thành mức ý nghĩa $\alpha$.`,
      String.raw`Câu 3: giữ nhiều chữ số trung gian cho $\hat{\beta}_1$, ghi rõ đơn vị khi giải thích $\hat{\beta}_1$ và đánh giá độ tin cậy theo cả $r$ và $R^2$.`,
    ],
  },

  // =========================================================================
  // 6. ĐỀ THI THẬT CK1 2024–2025 (CA 1)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2024-2025-ca1',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề thi thật CK1 2024–2025 (Ca 1, 90 phút, 4 câu tự luận): **Tìm $n$ từ Trung bình mẫu $\overline{X}_n$ & Xấp xỉ Nhị thức có hiệu chỉnh**, **Đổi độ tin cậy KTC tỷ lệ không cho $n$**, **Kiểm định Student 1–2 mẫu (Pooled $t$ & kẹp $df$)**, và **Hồi quy Tuyến tính Đơn & Dự báo**.`,
    items: [
      {
        id: 'prep-mth00044-2425-ca1-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Tìm cỡ mẫu $n$ từ Trung bình mẫu $\overline{X}_n$ & Xấp xỉ Nhị thức có hiệu chỉnh`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Phân phối trung bình mẫu $\overline{X}_n$ & tìm $n$ trên khoảng đối xứng`,
            formula: String.raw`\overline{X}_n \sim \mathcal{N}\!\left(\mu;\; \frac{\sigma^2}{n}\right), \qquad P(\mu - d < \overline{X}_n < \mu + d) = 2\Phi\!\left(\frac{d\sqrt{n}}{\sigma}\right) - 1 = 1 - \alpha \implies n = \left\lceil \left(\frac{z_{1-\alpha/2}\cdot \sigma}{d}\right)^2 \right\rceil`,
            condition: String.raw`Vì tổng thể chuẩn nên $\overline{X}_n$ phân phối chuẩn chính xác với mọi $n \ge 1$; biến đổi $2\Phi(u) - 1 = 1 - \alpha \iff \Phi(u) = 1 - \alpha/2$.`,
          },
          {
            label: 'Xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh liên tục cho đuôi phải',
            formula: String.raw`p = P(X > x_0) = 1 - \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right), \qquad P(Y \ge k) \approx 1 - \Phi\!\left(\frac{k - 0.5 - np}{\sqrt{np(1 - p)}}\right)`,
            condition: String.raw`Kiểm tra $np \ge 5, n(1-p) \ge 5$. Để giữ lại điểm nguyên $k$ trong biến cố $Y \ge k$, cận dưới lùi xuống $k - 0.5$.`,
          },
        ],
        quickMethod: String.raw`1) Ở câu (a), tính bán kính đối xứng $d$ quanh $\mu$, chuẩn hóa bằng $\sigma / \sqrt{n}$, giải $\Phi(d\sqrt{n}/\sigma) = 1 - \alpha/2$ rồi lấy trần lên số nguyên. 2) Ở câu (b), tính xác suất đơn lẻ $p = P(X > x_0)$ trước, lập $Y \sim B(N; p)$ rồi hiệu chỉnh $Y \ge k \to Y_c \ge k - 0.5$ và nhớ $\Phi(-z) = 1 - \Phi(z)$ khi tra bảng với $z < 0$.`,
        pitfall: String.raw`Tra nhầm $z_{1-\alpha}$ thay vì $z_{1-\alpha/2}$ khi giải $2\Phi(\cdot) - 1 = 1 - \alpha$, hoặc hiệu chỉnh ngược chiều thành $k + 0.5$ cho biến cố $Y \ge k$.`,
      },
      {
        id: 'prep-mth00044-2425-ca1-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: 'Đổi Độ tin cậy KTC Tỷ lệ (không cho $n$) & Cỡ mẫu tối thiểu',
        relatedTopicId: 'MTH00044-c5-t4',
        coreFormulas: [
          {
            label: String.raw`Rút sai số chuẩn $\mathrm{SE}$ để đổi độ tin cậy KTC tỷ lệ`,
            formula: String.raw`\mathrm{SE} = \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}} = \frac{\varepsilon_1}{z_{1-\alpha_1/2}}, \qquad \varepsilon_2 = z_{1-\alpha_2/2}\cdot \mathrm{SE}, \qquad \mathrm{CI}_{1-\alpha_2}(p) = [\hat{p} - \varepsilon_2;\; \hat{p} + \varepsilon_2]`,
            condition: String.raw`Không cần tính rồi làm tròn trung gian cỡ mẫu $n$; dùng thẳng tỷ số $\varepsilon_2 = \varepsilon_1 \cdot \frac{z_{1-\alpha_2/2}}{z_{1-\alpha_1/2}}$.`,
          },
          {
            label: String.raw`Cỡ mẫu tối thiểu cho độ tin cậy mới (dùng $\hat{p}$ đã biết)`,
            formula: String.raw`n \ge \left(\frac{z_{1-\alpha_2/2}}{\varepsilon^*}\right)^2 \hat{p}(1 - \hat{p}) \implies n_{\min} = \lceil n \rceil`,
            condition: String.raw`Dùng đúng phân vị $z_{1-\alpha_2/2}$ của độ tin cậy mới ở câu (a) và luôn làm tròn lên.`,
          },
        ],
        quickMethod: String.raw`Nhận diện dạng "cho $\hat{p}$ và dung sai $\varepsilon_1$ nhưng không cho $n$": chia ngay $\varepsilon_1$ cho $z_{1-\alpha_1/2}$ ra $\mathrm{SE}$, nhân với $z_{1-\alpha_2/2}$ ra dung sai mới $\varepsilon_2$. Sau đó thế chính $z_{1-\alpha_2/2}$, $\hat{p}$ và dung sai mục tiêu $\varepsilon^*$ vào công thức cỡ mẫu.`,
        pitfall: String.raw`Lúng túng khi không thấy $n$ ở câu (a), hoặc ở câu (b) lại lấy nhầm $z$ của độ tin cậy ban đầu thay vì độ tin cậy mới ở câu (a), hay làm tròn xuống thay vì làm tròn lên.`,
      },
      {
        id: 'prep-mth00044-2425-ca1-i3',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: 'Kiểm định Student 1–2 mẫu (Pooled $t$) & Kỹ thuật Kẹp $df$ trên Bảng',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định Student 1 mẫu một phía trái ($H_1: \mu_A < \mu_0$)`,
            formula: String.raw`t_0 = \frac{\bar{x} - \mu_0}{s_1 / \sqrt{m}} \sim T(m - 1), \qquad W_\alpha = \left(-\infty;\; -t_{1-\alpha}^{m-1}\right)`,
            condition: String.raw`Mẫu nhỏ $m \le 30$, tổng thể chuẩn, chưa biết $\sigma^2$; tra cột một phía $1 - \alpha$ trên Bảng Trang 91.`,
          },
          {
            label: String.raw`Pooled $t$-test 2 mẫu độc lập ($\sigma_A^2 = \sigma_B^2$) & tính đơn điệu theo $df$`,
            formula: String.raw`s_p^2 = \frac{(m-1)s_1^2 + (n-1)s_2^2}{m + n - 2}, \qquad t_0 = \frac{\bar{y} - \bar{x}}{s_p\sqrt{\dfrac{1}{m} + \dfrac{1}{n}}}, \qquad t_{q}^{df_{\text{hi}}} < t_{q}^{df} < t_{q}^{df_{\text{lo}}}`,
            condition: String.raw`Khi $df = m + n - 2$ nằm giữa hai hàng in sẵn $df_{\text{lo}} < df < df_{\text{hi}}$ trên Bảng Trang 91 (ví dụ giữa $30$ và $40$), phân vị $t_q^{df}$ **giảm đơn điệu** theo $df$.`,
          },
        ],
        quickMethod: String.raw`1) Ở câu (a), chú ý dấu âm ở miền bác bỏ bên trái và tra đúng cột $1 - \alpha$. 2) Ở câu (b), khi $m = n$ thì $s_p^2 = (s_1^2 + s_2^2)/2$; nếu $df = m + n - 2$ không có dòng riêng trên bảng, dùng bất đẳng thức đơn điệu kẹp $t_{1-\alpha}^{df}$ giữa hai hàng kề để chứng minh quyết định hoàn toàn chặt chẽ.`,
        pitfall: String.raw`Tra nhầm cột hai phía $1 - \alpha/2$ cho kiểm định một phía ở câu (a), hoặc thấy $df$ không có trên bảng rồi dùng sai bậc tự do của $1$ mẫu.`,
      },
      {
        id: 'prep-mth00044-2425-ca1-i4',
        questionRefs: 'Câu 4 (a–b)',
        topicTitle: String.raw`Hồi quy Tuyến tính Đơn từ Bảng $n$ cặp, Ý nghĩa $\hat{\beta}_1$ & Dự báo`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Hệ số hồi quy OLS & Đường thẳng dự báo',
            formula: String.raw`S_{xx} = \sum_{i=1}^{n} x_i^2 - \frac{\left(\sum x_i\right)^2}{n}, \quad S_{xy} = \sum_{i=1}^{n} x_i y_i - \frac{\left(\sum x_i\right)\left(\sum y_i\right)}{n}, \quad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \quad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Viết đúng dạng $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ và thay $x_0$ (điểm nội suy trong $[x_{\min};\; x_{\max}]$) để dự báo.`,
          },
        ],
        quickMethod: String.raw`Đếm thật kỹ số cột $n$ của bảng dữ liệu (đặc biệt để ý các cột cuối có thể không cách đều như các cột đầu!) rồi nhập chế độ 2-Var Stats / Regression trên Casio. Sau khi viết phương trình, giải thích rõ ý nghĩa $\hat{\beta}_1$ gắn đủ đơn vị của $X$ và $Y$, rồi tính $\hat{y}(x_0)$.`,
        pitfall: String.raw`Nhập sót $1$ cặp dữ liệu khi bước nhảy của $x$ thay đổi ở vài cột cuối, hoặc viết ngược vị trí $\hat{\beta}_0$ và $\hat{\beta}_1$ dẫn đến dự báo sai hoàn toàn.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: nhớ chuẩn hóa $\overline{X}_n$ bằng $\sigma/\sqrt{n}$ và dùng $z_{1-\alpha/2}$ cho khoảng đối xứng; ở câu (b) hiệu chỉnh $Y \ge k \to k - 0.5$.`,
      String.raw`Câu 2: rút thẳng $\mathrm{SE} = \varepsilon_1 / z_{1-\alpha_1/2}$ rồi đổi phân vị, không làm tròn trung gian $n$.`,
      String.raw`Câu 3: kiểm tra kỹ kiểm định một phía dùng cột $1 - \alpha$ và kẹp chặt $t_{1-\alpha}^{df}$ bằng hai hàng lân cận trên Bảng Trang 91.`,
      String.raw`Câu 4: kiểm tra số lượng $n$ trên máy tính khớp bảng đề bài trước khi tính $S_{xx}, S_{xy}$, và gắn đủ đơn vị khi giải thích $\hat{\beta}_1$.`,
    ],
  },

  // =========================================================================
  // 7. ĐỀ THI THẬT CTTA CNTT CK2 2025–2026 (24CLC)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2025-2026-24clc',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề thi thật CTTA CNTT 24CLC (90 phút, 4 bài tự luận): **Tổng BNN Chuẩn độc lập $S_n$ & Xấp xỉ Nhị thức 2 tầng**, **Ước lượng–Kiểm định trung bình biết $\sigma$ ($Z$) & Pooled $t$-test 2 mẫu nhỏ**, **KTC & Kiểm định Tỷ lệ 1–2 mẫu kèm $p$-giá trị**, và **Hồi quy từ 5 Tổng thống kê**.`,
    items: [
      {
        id: 'prep-mth00044-2526-24clc-i1',
        questionRefs: 'Bài 1 (a–c)',
        topicTitle: String.raw`Tổng BNN Chuẩn độc lập $S_n$ & Bài toán 2 tầng Xấp xỉ Nhị thức`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Phân phối của tổng $k$ biến ngẫu nhiên Chuẩn độc lập',
            formula: String.raw`X_i \overset{\text{i.i.d.}}{\sim} \mathcal{N}(\mu;\; \sigma^2) \implies S_k = \sum_{i=1}^{k} X_i \sim \mathcal{N}(k\mu;\; k\sigma^2), \qquad \sigma_{S_k} = \sqrt{k}\,\sigma`,
            condition: String.raw`Đồng nhất đơn vị đo (ví dụ đổi giây sang $\text{ms}$) trước khi chuẩn hóa! Phương sai nhân $k$, còn độ lệch chuẩn nhân $\sqrt{k}$.`,
          },
          {
            label: String.raw`Bài toán 2 tầng: Chuẩn $\to$ Nhị thức $B(N; p)$ $\to$ Xấp xỉ Chuẩn`,
            formula: String.raw`p = P(X > x_0) = 1 - \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right), \qquad P(Y \ge m) \approx 1 - \Phi\!\left(\frac{m - 0.5 - Np}{\sqrt{Np(1 - p)}}\right)`,
            condition: String.raw`Kiểm tra $Np \ge 5, N(1 - p) \ge 5$. Biến cố "từ $m$ trở lên" ($Y \ge m$) lùi cận dưới $0.5$ thành $m - 0.5$.`,
          },
        ],
        quickMethod: String.raw`Đọc thật kỹ chiều biến cố ở từng ý: "an toàn / không phát cảnh báo" là $S_k \le T$, còn "vượt ngưỡng để ra quyết định" là $P(S_k > T)$ rồi so trực tiếp với mức xác suất ngưỡng đề cho. Ở ý cuối, tính tỷ lệ $p$ của một đơn vị thời gian trước rồi mới lập Nhị thức $B(N; p)$ và xấp xỉ Chuẩn.`,
        pitfall: String.raw`Nhân thẳng $k\sigma$ thay vì $\sqrt{k}\sigma$ khi tính độ lệch chuẩn của $S_k$, tính ngược biến cố cảnh báo ($>$) thay vì an toàn ($\le$), hoặc quên đổi đơn vị về cùng hệ đo.`,
      },
      {
        id: 'prep-mth00044-2526-24clc-i2',
        questionRefs: 'Bài 2 (a–c)',
        topicTitle: String.raw`Ước lượng–Kiểm định biết $\sigma$ ($Z$) & Pooled $t$-test 2 mẫu nhỏ`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`KTC & Kiểm định 1 mẫu khi đã biết độ lệch chuẩn tổng thể $\sigma$`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}, \qquad z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \sim \mathcal{N}(0;\; 1)`,
            condition: String.raw`Chú ý độ tin cậy / mức ý nghĩa không chuẩn: tra ngược Bảng $\Phi(z)$ tại $1 - \alpha/2$ (KTC hai phía) hoặc $1 - \alpha$ (kiểm định một phía).`,
          },
          {
            label: String.raw`Pooled Student-$t$ hai mẫu nhỏ độc lập ($\sigma_1^2 = \sigma_2^2$ chưa biết)`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Đọc kỹ phần (c): khi đề chuyển sang hai mẫu cỡ nhỏ có $s_1, s_2$ riêng và giả thiết phương sai bằng nhau, phải chuyển sang Pooled $t$ ($df = n_1 + n_2 - 2$), không mang $\sigma$ từ đầu bài xuống!`,
          },
        ],
        quickMethod: String.raw`Tách rõ giả thiết từng ý: câu (a–b) đã biết $\sigma$ nên dùng $Z$ (chú ý phát biểu "tối đa $\mu_0$" là $H_0: \mu \le \mu_0$ nên muốn bác bỏ quảng cáo đặt $H_1: \mu > \mu_0$); câu (c) cho riêng $(n_1, \bar{x}_1, s_1)$ và $(n_2, \bar{x}_2, s_2)$ cỡ nhỏ, phương sai bằng nhau $\implies$ Pooled $t$ hai phía.`,
        pitfall: String.raw`Tra nhầm $z_{1-\alpha}$ thay vì $z_{1-\alpha/2}$ cho KTC hai phía có độ tin cậy lẻ, hoặc ở câu (c) lấy trung bình cộng $(s_1 + s_2)/2$ thay vì tính phương sai gộp có trọng số bậc tự do $s_p^2$.`,
      },
      {
        id: 'prep-mth00044-2526-24clc-i3',
        questionRefs: 'Bài 3 (a–c)',
        topicTitle: 'KTC & Kiểm định Tỷ lệ 1–2 mẫu kèm $p$-giá trị hai phía',
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: String.raw`KTC tỷ lệ (dùng $\hat{p}$) vs Kiểm định tỷ lệ 1 mẫu (dùng $p_0$)`,
            formula: String.raw`\varepsilon = z_{1-\alpha/2}\sqrt{\frac{\hat{p}_1(1 - \hat{p}_1)}{n_1}}, \qquad z_0 = \frac{\hat{p}_1 - p_0}{\sqrt{p_0(1 - p_0)/n_1}}`,
            condition: String.raw`Điểm khác biệt sống còn dưới căn: KTC dùng tỷ lệ mẫu $\hat{p}_1$, còn kiểm định 1 mẫu dùng tỷ lệ giả thuyết **$p_0$**!`,
          },
          {
            label: 'Kiểm định so sánh 2 tỷ lệ (tỷ lệ gộp) & $p$-giá trị hai phía',
            formula: String.raw`\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad p\text{-value} = 2\left[1 - \Phi(|z_0|)\right]`,
            condition: String.raw`Bác bỏ $H_0$ khi $p\text{-value} \le \alpha$ (tương đương $|z_0| > z_{1-\alpha/2}$). Nhớ lấy trị tuyệt đối $|z_0|$ rồi nhân $2$ cho kiểm định hai phía!`,
          },
        ],
        quickMethod: String.raw`Kiểm tra cùng một nguyên tắc cho cả 3 ý: (a) KTC độ tin cậy lẻ $\implies$ tra ngược $z_{1-\alpha/2}$ và dùng $\hat{p}_1$; (b) kiểm định "là $p_0$" $\implies$ hai phía, dùng $p_0$ dưới căn; (c) kiểm định "khác biệt giữa hai nhóm" $\implies$ hai phía, dùng $\hat{p}$ gộp. Luôn đối chiếu $p$-giá trị với $\alpha$ để chốt kết luận.`,
        pitfall: String.raw`Dùng nhầm $\hat{p}_1$ thay vì $p_0$ dưới mẫu số của kiểm định 1 mẫu, quên nhân $2$ (hoặc quên lấy $|z_0|$ khi $z_0 < 0$) lúc tính $p$-giá trị hai phía, hay lấy $(\hat{p}_1 + \hat{p}_2)/2$ làm tỷ lệ gộp.`,
      },
      {
        id: 'prep-mth00044-2526-24clc-i4',
        questionRefs: 'Bài 4 (a–c)',
        topicTitle: 'Hồi quy Tuyến tính từ 5 Tổng, Dự báo & Diễn giải $r, R^2$',
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Bộ công thức OLS từ 5 tổng đã tóm tắt',
            formula: String.raw`S_{xx} = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}, \quad S_{yy} = \sum y_i^2 - \frac{\left(\sum y_i\right)^2}{n}, \quad S_{xy} = \sum x_i y_i - \frac{\left(\sum x_i\right)\left(\sum y_i\right)}{n}`,
            condition: String.raw`Suy ra $\hat{\beta}_1 = S_{xy}/S_{xx}$, $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ và $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.`,
          },
          {
            label: 'Hệ số tương quan $r$ & Hệ số xác định $R^2$',
            formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}}, \qquad R^2 = r^2 = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}}`,
            condition: String.raw`$R^2$ biểu thị tỷ lệ phần trăm biến thiên của $Y$ được giải thích bởi mô hình tuyến tính theo $X$; phần $1 - R^2$ do các yếu tố khác và sai số ngẫu nhiên.`,
          },
        ],
        quickMethod: String.raw`Tính $S_{xx}, S_{yy}, S_{xy}$ rồi kiểm chứng ngay $R^2 = (\hat{\beta}_1 S_{xy})/S_{yy} = r^2$. Khi dự báo tại $x_0$, đọc lại đề để ghi đúng **đơn vị quy ước** của biến $Y$ (ví dụ nghìn đơn vị/giây chứ không phải đơn vị/giây!).`,
        pitfall: String.raw`Quên chia cho $n$ trong $(\sum x_i)^2 / n$ khiến $S_{xx} < 0$, hoặc ghi thiếu/nhầm bậc đơn vị của biến phụ thuộc $Y$ khi kết luận giá trị dự báo.`,
      },
    ],
    examChecklist: [
      String.raw`Đề CTTA CNTT hay dùng độ tin cậy và mức ý nghĩa không chuẩn (khác $95\%$ hay $\alpha = 5\%$): luôn tính tường minh $1 - \alpha/2$ (hai phía) vs $1 - \alpha$ (một phía) trước khi tra ngược Bảng $\Phi(z)$.`,
      String.raw`Bài 1: đồng nhất đơn vị đo, nhớ $\sigma_{S_k} = \sqrt{k}\sigma$ và kiểm tra đúng chiều $\le$ vs $>$.`,
      String.raw`Bài 2 & 3: tách rõ mẫu số dùng $p_0$ (kiểm định 1 tỷ lệ), $\hat{p}$ gộp (kiểm định 2 tỷ lệ), và không mang $\sigma$ câu (a) sang phần mẫu nhỏ câu (c).`,
      String.raw`Bài 4: kiểm tra $R^2 = r^2 \in [0;\; 1]$ và ghi đúng đơn vị của biến $Y$ ở câu dự báo.`,
    ],
  },

  // =========================================================================
  // 8. ĐỀ THI THẬT CTTA CNTT CK2 2024–2025 (23CLC)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2024-2025-23clc',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề thi thật CTTA CNTT 23CLC (90 phút, 4 bài tự luận): **Tổng BNN Chuẩn $S_k$ & Kỳ vọng Nhị thức**, **KTC & Kiểm định 1–2 mẫu Trung bình khi đã biết $\sigma$ (dù $n \le 30$)**, **KTC & Kiểm định Tỷ lệ 1–2 mẫu kèm $p$-giá trị**, và **Hồi quy Tuyến tính từ 5 Tổng**.`,
    items: [
      {
        id: 'prep-mth00044-2425-23clc-i1',
        questionRefs: 'Bài 1 (a–c)',
        topicTitle: String.raw`Tổng BNN Chuẩn độc lập $S_k$, Dịch chiều Biến cố & Kỳ vọng Nhị thức`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Tổng $k$ biến ngẫu nhiên Chuẩn độc lập $S_k$',
            formula: String.raw`X_i \overset{\text{i.i.d.}}{\sim} \mathcal{N}(\mu;\; \sigma^2) \implies S_k = \sum_{i=1}^{k} X_i \sim \mathcal{N}(k\mu;\; k\sigma^2), \qquad P(S_k > C) = 1 - \Phi\!\left(\frac{C - k\mu}{\sqrt{k}\,\sigma}\right)`,
            condition: String.raw`Dịch chuẩn ngôn ngữ thực tế: "không hết mức trần $C$ trong $k$ ngày" $\iff S_k \le C$; "bị ngắt trong vòng $k$ ngày" $\iff$ tổng nhu cầu $k$ ngày vượt trần $S_k > C$.`,
          },
          {
            label: 'Kỳ vọng số ngày vượt ngưỡng theo phân phối Nhị thức',
            formula: String.raw`p = P(X_i > c_0) = 1 - \Phi\!\left(\frac{c_0 - \mu}{\sigma}\right), \qquad Y \sim B(n;\; p) \implies \mathbb{E}(Y) = np`,
            condition: String.raw`Khi mỗi ngày độc lập bị giới hạn bởi ngưỡng riêng $c_0$ (tổng tối đa $n c_0 \le C$ không gây ràng buộc chéo giữa các ngày), số ngày bị chặn tuân theo $B(n; p)$.`,
          },
        ],
        quickMethod: String.raw`Lập mô hình $S_k$ riêng cho đúng số ngày $k$ của mỗi ý (để ý $1$ tháng vs $4$ tuần có số ngày khác nhau!). Kiểm tra kỹ chiều bất đẳng thức trước khi tra $\Phi(z)$, rồi ở câu cuối tính $p$ cho $1$ ngày và nhân với số ngày $n$ để lấy $\mathbb{E}(Y) = np$.`,
        pitfall: String.raw`Dịch ngược biến cố "bị dừng truy cập trong $k$ ngày" thành $S_k \le C$ (phải là $S_k > C$), hoặc quên nhân $k$ vào phương sai (nhân $\sqrt{k}$ vào $\sigma$).`,
      },
      {
        id: 'prep-mth00044-2425-23clc-i2',
        questionRefs: 'Bài 2 (a–c)',
        topicTitle: String.raw`Ước lượng & Kiểm định 1–2 mẫu Trung bình khi đã biết $\sigma$ (dù $n \le 30$)`,
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: String.raw`KTC & Kiểm định 1 mẫu khi đã biết $\sigma$ (bất kể $n \le 30$)`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}, \qquad z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \sim \mathcal{N}(0;\; 1)`,
            condition: String.raw`Tổng thể phân phối chuẩn và **đã biết $\sigma$** $\implies$ luôn dùng Chuẩn tắc $Z$, **không** dùng Student-$t$ ngay cả khi $n \le 30$!`,
          },
          {
            label: String.raw`So sánh 2 kỳ vọng độc lập biết phương sai ($\sigma_1^2 = \sigma_2^2 = \sigma^2$)`,
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}} \sim \mathcal{N}(0;\; 1), \qquad W_\alpha = \left\{z_0 : |z_0| > z_{1-\alpha/2}\right\}`,
            condition: String.raw`Khi mẫu 2 không cho $s_2$ nhưng giả thiết hai phương sai tổng thể bằng nhau, suy ra ngay $\sigma_2 = \sigma_1$ đã biết $\implies$ dùng $Z_0$.`,
          },
        ],
        quickMethod: String.raw`Đọc kỹ câu mở đầu của bài: nếu độ lệch chuẩn tổng thể $\sigma$ đã biết, khóa cứng bộ công thức $Z$ cho cả (a), (b) và (c). Ở câu kiểm định một phía mức $\alpha$ lẻ, so trực tiếp $z_0$ với đúng ngưỡng $z_{1-\alpha}$ (hoặc $p$-giá trị với $\alpha$) theo mức $\alpha$ của đề.`,
        pitfall: String.raw`Thấy $n \le 30$ liền tra Student dù đã biết $\sigma$; hoặc mặc định so $z_0$ với $1.96$ thay vì tính đúng $z_{1-\alpha}$ (một phía) hoặc $z_{1-\alpha/2}$ (hai phía) theo mức $\alpha$ của đề.`,
      },
      {
        id: 'prep-mth00044-2425-23clc-i3',
        questionRefs: 'Bài 3 (a–c)',
        topicTitle: 'KTC & Kiểm định Tỷ lệ 1–2 mẫu với $p$-giá trị hai phía',
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: String.raw`KTC tỷ lệ độ tin cậy $1 - \alpha$ & Kiểm định 1 tỷ lệ`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(p_1) = \hat{p}_1 \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}_1(1 - \hat{p}_1)}{n_1}}, \qquad z_0 = \frac{\hat{p}_1 - p_0}{\sqrt{p_0(1 - p_0)/n_1}}`,
            condition: String.raw`Tra ngược chính xác $z_{1-\alpha/2}$ trên Bảng $\Phi(z)$ khi độ tin cậy không phải $95\%$. Kiểm định 1 tỷ lệ luôn đặt $p_0$ ở mẫu số.`,
          },
          {
            label: 'Kiểm định 2 tỷ lệ độc lập (tỷ lệ gộp) & $p$-giá trị hai phía',
            formula: String.raw`\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad p\text{-value} = 2\left[1 - \Phi(|z_0|)\right]`,
            condition: String.raw`Bác bỏ $H_0$ khi $p\text{-value} \le \alpha$. Kiểm tra cả hai câu (b) và (c) đều yêu cầu tính $p$-giá trị hai phía.`,
          },
        ],
        quickMethod: String.raw`Tính trước $\hat{p}_1, \hat{p}_2$ và tỷ lệ gộp $\hat{p} = (x_1+x_2)/(n_1+n_2)$. Với mọi câu hỏi "tỷ lệ là $p_0$" hay "có sự khác biệt giữa hai phiên bản", đặt đối thuyết hai phía $\neq$, tính $z_0$ rồi lấy $p\text{-value} = 2[1 - \Phi(|z_0|)]$ so với $\alpha$.`,
        pitfall: String.raw`Tra nhầm $z_{1-\alpha}$ thay vì $z_{1-\alpha/2}$ cho KTC độ tin cậy lẻ, hoặc dùng mẫu số không gộp $\sqrt{\hat{p}_1(1-\hat{p}_1)/n_1 + \hat{p}_2(1-\hat{p}_2)/n_2}$ khi kiểm định $H_0: p_1 = p_2$.`,
      },
      {
        id: 'prep-mth00044-2425-23clc-i4',
        questionRefs: 'Bài 4 (a–c)',
        topicTitle: 'Hồi quy Tuyến tính từ 5 Tổng, Dự báo & Hệ số xác định $R^2$',
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Đường thẳng hồi quy OLS từ 5 tổng cho sẵn',
            formula: String.raw`S_{xx} = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}, \quad S_{yy} = \sum y_i^2 - \frac{\left(\sum y_i\right)^2}{n}, \quad S_{xy} = \sum x_i y_i - \frac{\left(\sum x_i\right)\left(\sum y_i\right)}{n}`,
            condition: String.raw`Tính $\hat{\beta}_1 = S_{xy}/S_{xx}$, $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ rồi dự báo $\hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0$.`,
          },
          {
            label: 'Hệ số xác định $R^2$',
            formula: String.raw`SSR = \hat{\beta}_1 S_{xy}, \qquad SST = S_{yy}, \qquad R^2 = \frac{SSR}{SST} = \frac{S_{xy}^2}{S_{xx}S_{yy}} \in [0;\; 1]`,
            condition: String.raw`Luôn thỏa $R^2 \in [0;\; 1]$; nếu kết quả nằm ngoài đoạn này thì kiểm tra lại ngay phép tính $S_{yy}$ và $S_{xx}$.`,
          },
        ],
        quickMethod: String.raw`Kiểm tra đúng biến nào là độc lập $X$, biến nào là phụ thuộc $Y$ rồi thế thẳng $5$ tổng vào $S_{xx}, S_{yy}, S_{xy}$. Tự kiểm chứng hai lần $SSR$ và $SST$ để tin chắc giá trị $R^2$ và viết câu đánh giá độ phù hợp theo tỷ lệ phần trăm biến thiên.`,
        pitfall: String.raw`Đặt ngược hồi quy $X$ theo $Y$ thay vì $Y$ theo $X$, hoặc quên chia cho $n$ trong công thức $S_{yy}$.`,
      },
    ],
    examChecklist: [
      String.raw`Bài 1: phân biệt số ngày giữa các ý ($k$ ngày khác nhau), kiểm tra chiều $\le$ vs $>$, và nhớ $\sigma_{S_k} = \sqrt{k}\sigma$.`,
      String.raw`Bài 2: vì đã biết $\sigma$ tổng thể (và giả thiết hai phương sai bằng nhau), dùng **Chuẩn tắc $Z$** cho cả 3 ý dù $n \le 30$.`,
      String.raw`Bài 3: kiểm tra kỹ phân vị hai phía $z_{1-\alpha/2}$ cho KTC độ tin cậy lẻ, dùng $p_0$ cho 1 mẫu và $\hat{p}$ gộp cho 2 mẫu, nhớ nhân $2$ khi tính $p$-giá trị hai phía.`,
      String.raw`Bài 4: giữ đúng thứ tự $Y$ theo $X$ và tự kiểm tra $R^2 \in [0;\; 1]$ từ $S_{xx}, S_{yy}, S_{xy}$.`,
    ],
  },

  // =========================================================================
  // 9. ĐỀ THI THẬT CTTA ĐTVT CK1 2025–2026 (24DTV)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2025-2026-dtvt',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề thi thật CTTA ĐTVT 24DTV (90 phút, 4 câu tự luận): **Chuẩn & Xấp xỉ Nhị thức có hiệu chỉnh**, **Bảng tần số phân tổ (Trung điểm lớp, KTC tỷ lệ & Kiểm định Student 1–2 mẫu)**, **Kiểm định Một phía 2 Tỷ lệ**, và **Hồi quy & Tương quan từ bảng có mức $x$ lặp lại**.`,
    items: [
      {
        id: 'prep-mth00044-2526-dtvt-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Phân phối Chuẩn & Xấp xỉ Nhị thức bằng Chuẩn (có hiệu chỉnh)',
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Xác suất vượt ngưỡng $p$ & Xấp xỉ Chuẩn tổng quát theo cỡ mẫu $n$',
            formula: String.raw`p = P(X > x_0) = 1 - \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right), \qquad P(Y \ge k) \approx 1 - \Phi\!\left(\frac{k - 0.5 - np}{\sqrt{np(1 - p)}}\right)`,
            condition: String.raw`Với $Y \sim B(n;\; p)$; điều kiện áp dụng xấp xỉ Chuẩn là $np \ge 5$ và $n(1 - p) \ge 5$.`,
          },
        ],
        quickMethod: String.raw`Luôn làm rõ 3 bước: (1) chuẩn hóa tính $p = P(X > x_0)$ cho $1$ phần tử; (2) đặt $Y \sim B(n; p)$ và nêu điều kiện cỡ mẫu $np \ge 5$; (3) lập công thức xấp xỉ Chuẩn tổng quát theo $n$ (có hiệu chỉnh $k \to k - 0.5$ cho $Y \ge k$) trước khi thế giá trị $n$ cụ thể.`,
        pitfall: String.raw`Lấy nhầm $p = \Phi(z_0)$ thay vì $1 - \Phi(z_0)$ cho biến cố $X > x_0$, hoặc quên trừ $0.5$ khi hiệu chỉnh liên tục biến cố rời rạc $Y \ge k$.`,
      },
      {
        id: 'prep-mth00044-2526-dtvt-i2',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: 'Bảng Phân tổ (Trung điểm $c_i$), KTC Tỷ lệ & Kiểm định Student 1–2 mẫu',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: 'Quy đổi bảng phân tổ sang trung điểm $c_i = (a_i + b_i)/2$',
            formula: String.raw`n_1 = \sum_{i} n_i, \qquad \bar{x}_1 = \frac{1}{n_1}\sum_{i} n_i c_i, \qquad s_1^2 = \frac{1}{n_1 - 1}\left(\sum_{i} n_i c_i^2 - \frac{\left(\sum n_i c_i\right)^2}{n_1}\right)`,
            condition: String.raw`Bắt buộc chia cho $n_1 - 1$ (phương sai mẫu hiệu chỉnh) khi bấm chế độ STAT có cột tần số FREQ.`,
          },
          {
            label: String.raw`KTC tỷ lệ từ tần số cộng dồn & Kiểm định Student 1 mẫu ($n_1 \le 30$)`,
            formula: String.raw`\hat{p} = \frac{k}{n_1}, \quad \mathrm{CI}_{1-\alpha}(p) = \hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1 - \hat{p})}{n_1}}; \qquad t_0 = \frac{\bar{x}_1 - \mu_0}{s_1 / \sqrt{n_1}} \sim T(n_1 - 1)`,
            condition: String.raw`Đếm $k$ bằng tổng tần số các lớp vượt mốc yêu cầu; kiểm định 1 mẫu với $n_1 \le 30$ chưa biết $\sigma$ dùng Student $df = n_1 - 1$.`,
          },
          {
            label: String.raw`Pooled Student-$t$ 2 mẫu nhỏ ($\sigma_1 = \sigma_2$) & kẹp $df$ trên Bảng`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Nếu $df = n_1 + n_2 - 2$ không có hàng riêng trên Bảng Student, kẹp $t_{1-\alpha/2}^{df}$ giữa hai hàng liền kề (không tự ý hạ về $z_{0.975} = 1.96$ khi cả hai mẫu đều $\le 30$).`,
          },
        ],
        quickMethod: String.raw`Bật cột tần số (FREQ) trên máy tính Casio, nhập trung điểm $c_i$ vào cột $X$ và tần số $n_i$ vào cột FREQ để lấy ngay $n_1, \bar{x}_1, s_1$. Với câu tỷ lệ, cộng đúng các khoảng vượt ngưỡng rồi tra $z_{1-\alpha/2}$. Với câu (b–c), dùng đúng phân phối Student ($df = n_1 - 1$ và $df = n_1 + n_2 - 2$).`,
        pitfall: String.raw`Đọc nhầm $\sigma_x$ (chia $n_1$) thay vì $s_x$ (chia $n_1 - 1$) trên máy tính, hoặc ở câu so sánh 2 mẫu nhỏ lại so nhầm $|t_0|$ với $1.96$ thay vì phân vị Student $t_{1-\alpha/2}^{df}$.`,
      },
      {
        id: 'prep-mth00044-2526-dtvt-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Kiểm định Một phía So sánh 2 Tỷ lệ độc lập',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: 'Thống kê kiểm định $z_0$ với tỷ lệ gộp & miền bác bỏ một phía',
            formula: String.raw`\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad W_\alpha = (-\infty;\; -z_{1-\alpha})\ \text{if } H_1: p_1 < p_2`,
            condition: String.raw`Câu hỏi đánh giá "cải tiến có hiệu quả không" tương ứng kiểm định **một phía** (tỷ lệ sau cải tiến lớn hơn trước cải tiến: $p_2 > p_1 \iff p_1 < p_2$).`,
          },
        ],
        quickMethod: String.raw`Định nghĩa rõ $p_1$ (trước) và $p_2$ (sau) để dấu của $z_0$ và chiều miền bác bỏ khớp nhau tuyệt đối. Giữ nguyên phân số cho $\hat{p}_1, \hat{p}_2, \hat{p}$ khi bấm máy tính $z_0$, rồi so sánh với phân vị một phía $z_{1-\alpha}$ (không chia đôi $\alpha$).`,
        pitfall: String.raw`Đặt nhầm kiểm định hai phía ($p_1 \neq p_2$) thay vì một phía ($p_2 > p_1$), hoặc làm tròn thô $\hat{p}_2, \hat{p}$ còn $2$ chữ số thập phân quá sớm làm lệch mạnh $z_0$.`,
      },
      {
        id: 'prep-mth00044-2526-dtvt-i4',
        questionRefs: 'Câu 4 (a–d)',
        topicTitle: String.raw`Hồi quy & Tương quan từ Bảng Lặp mức $x$, Dự báo & Diễn giải $r, \hat{\beta}_1, R^2$`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Hệ số tương quan $r$, Hệ số hồi quy OLS & Hệ số xác định $R^2$',
            formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}, \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad R^2 = r^2 = \frac{S_{xy}^2}{S_{xx}S_{yy}}`,
            condition: String.raw`Khi mỗi mức $x_k$ lặp $m$ lần, có thể gom tổng $Y_k = \sum_{j=1}^m y_{kj}$ để tính nhanh $\sum x_i y_i = \sum_k x_k Y_k$ và kiểm tra chéo với máy tính.`,
          },
        ],
        quickMethod: String.raw`Đếm đủ tổng số quan sát $n$ và kiểm tra lại $\sum x_i$ ngay sau khi nhập máy để không sót cột lặp. Giữ dạng phân số (hoặc ít nhất $6$ chữ số) cho $\hat{\beta}_1$ khi tính $\hat{\beta}_0$ và $\hat{y}(x_0)$, đồng thời viết đầy đủ câu **giải thích ý nghĩa** cho từng đại lượng $r$, $\hat{\beta}_1$ và $R^2$ theo đúng yêu cầu từng ý.`,
        pitfall: String.raw`Nhập thiếu một cặp $(x_i, y_i)$ khi nhiều cột có cùng giá trị $x$, hoặc chỉ viết kết quả số của $r, \hat{\beta}_1, R^2$ mà bỏ quên phần diễn giải ý nghĩa thực nghiệm.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: kiểm tra đủ $3$ bước tính $p$, nêu điều kiện $np \ge 5$ và viết công thức hiệu chỉnh liên tục $k - 0.5$.`,
      String.raw`Câu 2: kiểm tra trung điểm $c_i$ của tất cả khoảng phân tổ, lấy $s_{n-1}$ và dùng đúng Student-$t$ cho cả câu (b) và câu (c).`,
      String.raw`Câu 3: xác nhận kiểm định một phía ($z_{1-\alpha}$, không chia đôi $\alpha$) và giữ phân số trong bước trung gian.`,
      String.raw`Câu 4: kiểm tra chéo $n$ và $\sum x_i$ sau khi nhập dữ liệu lặp mức $x$, và viết đủ câu giải thích ý nghĩa cho $r, \hat{\beta}_1, R^2$.`,
    ],
  },

  // =========================================================================
  // 10. ĐỀ THI THẬT CTTA ĐTVT CA 2 CK1 2021–2022 (HỖN HỢP 15 TN + 1 TL)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2021-2022-dtvt',
    subjectCode: 'MTH00044',
    estimatedMinutes: 9,
    summary: String.raw`Đề hỗn hợp 90 phút gồm **15 câu Trắc nghiệm** (Thống kê mô tả, Phân phối mẫu, KTC biết $\sigma$, Nguyên lý Kiểm định & Sai lầm loại I–II) và **1 bài Tự luận 4 ý tham số hóa** (KTC & Kiểm định mẫu lớn 2 trung bình – 2 tỷ lệ từ bảng tần số).`,
    items: [
      {
        id: 'prep-mth00044-2122-dtvt-i1',
        questionRefs: 'Câu 1–3, 5, 6, 11, 12',
        topicTitle: 'Thống kê Mô tả: Xu hướng Trung tâm, Biến thiên, Độ lệch & Outliers',
        relatedTopicId: 'MTH00044-c4-t3',
        coreFormulas: [
          {
            label: 'Trung bình mẫu, Trung bình gộp có trọng số & Miền giá trị',
            formula: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i, \qquad \bar{x}_{\text{pool}} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}, \qquad \mathrm{Range} = x_{\max} - x_{\min}`,
            condition: String.raw`Trung bình mẫu luôn chia cho $n$ (chia $n - 1$ là của $s^2$). Nhóm có cỡ mẫu lớn hơn chiếm trọng số lớn hơn trong $\bar{x}_{\text{pool}}$.`,
          },
          {
            label: 'Quan hệ Mean – Median – Mode theo hình dạng độ lệch',
            formula: String.raw`\text{Left-skewed: } \mathrm{Mean} < \mathrm{Median} < \mathrm{Mode}; \qquad \text{Right-skewed: } \mathrm{Mode} < \mathrm{Median} < \mathrm{Mean}`,
            condition: String.raw`Nhớ mẹo **"đuôi kéo Trung bình"**: đuôi dài bên nào thì Trung bình bị kéo lệch về phía đó; Trung vị luôn đứng giữa và **không bị ảnh hưởng bởi outliers**.`,
          },
        ],
        quickMethod: String.raw`1) Phân nhóm độ đo rõ ràng: *Xu hướng trung tâm* gồm **Mean, Median, Mode**; *Sự biến thiên* gồm **Range, IQR, Variance, Std Dev**. 2) Khi tìm Trung vị hay Range từ dãy thô, luôn sắp tăng dần (hoặc quét hết dãy tìm đúng $\min, \max$) trước khi kết luận. 3) Đọc kỹ chữ **SAI** / **ĐÚNG** ở đầu câu hỏi trắc nghiệm.`,
        pitfall: String.raw`Bỏ sót giá trị nhỏ nhất nằm cuối dãy khi tính Range, quên sắp xếp dãy trước khi đọc Trung vị, nhầm Range bền vững với outliers, hoặc lấy trung bình cộng giản đơn $(\bar{x}_1 + \bar{x}_2)/2$ khi $n_1 \neq n_2$.`,
      },
      {
        id: 'prep-mth00044-2122-dtvt-i2',
        questionRefs: 'Câu 7, 13',
        topicTitle: String.raw`Phân phối Mẫu của $\bar{X}$ & Khoảng tin cậy biết $\sigma$`,
        relatedTopicId: 'MTH00044-c4-t4',
        coreFormulas: [
          {
            label: String.raw`Phân phối chuẩn hóa khi dùng $S$ vs $\sigma$`,
            formula: String.raw`\frac{(\bar{X} - \mu)\sqrt{n}}{\sigma} \sim \mathcal{N}(0;\; 1)\ \text{(normal pop.)}, \qquad Z = \frac{(\bar{X} - \mu)\sqrt{n}}{S} \xrightarrow{d} \mathcal{N}(0;\; 1)\ \text{for large } n`,
            condition: String.raw`Khi thay $\sigma$ bằng $S$, thống kê chỉ **xấp xỉ** chuẩn tắc khi cỡ mẫu $n$ đủ lớn ($n > 30$); với tổng thể chuẩn cỡ nhỏ nó theo Student $T(n - 1)$.`,
          },
          {
            label: String.raw`Khoảng tin cậy cho $\mu$ khi đã biết $\sigma$ (dù $n \le 30$)`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(\mu) = \left[\bar{x} - z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}};\; \bar{x} + z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}\right]`,
            condition: String.raw`Mẹo kiểm tra trắc nghiệm nhanh: tâm (trung điểm) của mọi khoảng tin cậy đối xứng cho $\mu$ phải đúng bằng trung bình mẫu $\bar{x}$!`,
          },
        ],
        quickMethod: String.raw`Ở câu lý thuyết phân phối mẫu, kiểm tra hai điểm: mẫu số là $\sigma$ hay $S$, và kết luận là "chính xác" hay "xấp xỉ khi cỡ mẫu đủ lớn". Ở câu KTC biết $\sigma$, dù $n \le 30$ vẫn dùng $z_{1-\alpha/2}$ và có thể kiểm tra chéo ngay trung điểm đáp án bằng $\bar{x}$.`,
        pitfall: String.raw`Nhầm thống kê $\frac{(\bar{X} - \mu)\sqrt{n}}{S}$ có phân phối chuẩn tắc chính xác với mọi $n$, hoặc dùng nhầm Student $t^{n-1}$ cho KTC khi đề đã cho sẵn $\sigma$ tổng thể.`,
      },
      {
        id: 'prep-mth00044-2122-dtvt-i3',
        questionRefs: 'Câu 10, 14, 15',
        topicTitle: String.raw`Nguyên tắc đặt $H_0 / H_1$ & Sai lầm Loại I ($\alpha$) – Loại II ($\beta$)`,
        relatedTopicId: 'MTH00044-c7-t1',
        coreFormulas: [
          {
            label: 'Định nghĩa xác suất Sai lầm loại I & Sai lầm loại II',
            formula: String.raw`\alpha = P(\text{reject } H_0 \mid H_0\ \text{true}) = P(TS \in W_\alpha \mid H_0), \qquad \beta = P(\text{do not reject } H_0 \mid H_0\ \text{false})`,
            condition: String.raw`$\alpha = P(TS \in W_\alpha \mid H_0)$: miền bác bỏ $W_\alpha$ nhỏ hơn kéo theo $\alpha$ nhỏ hơn; cỡ mẫu $n$ chỉ ảnh hưởng tới $\beta$ khi $\alpha$ cố định.`,
          },
          {
            label: 'Quy tắc viết cặp giả thuyết thống kê',
            formula: String.raw`H_0 : \mu = \mu_0 \qquad \text{vs.} \qquad H_1 : \mu \neq \mu_0\ \ (\text{or } < \mu_0,\ > \mu_0)`,
            condition: String.raw`Giả thuyết **luôn viết cho tham số tổng thể** ($\mu, p, \sigma^2$), không bao giờ viết cho thống kê mẫu ($\bar{x}, \hat{p}$), và luôn so sánh với **định mức chuẩn $\mu_0$** (không lấy $\bar{x}$ làm $\mu_0$).`,
          },
        ],
        quickMethod: String.raw`Khi gặp câu chữ tiếng Việt có từ "giả thuyết không" dễ rối với từ phủ định "không", viết ngay ký hiệu $H_0, H_1$ đè lên nháp để đọc rành mạch. Giả thuyết luôn viết cho tham số tổng thể ($\mu, p$) và so sánh với định mức $\mu_0$ cho sẵn.`,
        pitfall: String.raw`Nhầm lẫn chữ "không" trong danh từ *"giả thuyết không"* ($H_0$) với phủ định *"không đúng"*, hoặc đặt nhầm trung bình mẫu $\bar{x}$ vào $H_0$.`,
      },
      {
        id: 'prep-mth00044-2122-dtvt-i4',
        questionRefs: 'Câu 4, 8, 9',
        topicTitle: 'Kiểm định So sánh 2 Trung bình độc lập (Hai phía & Phương sai gộp)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: 'Cặp giả thuyết hai phía cho biến định lượng trên 2 nhóm độc lập',
            formula: String.raw`H_0 : \mu_1 = \mu_2 \qquad \text{vs.} \qquad H_1 : \mu_1 \neq \mu_2`,
            condition: String.raw`Biến định lượng (thời gian, sản lượng, khối lượng) dùng kỳ vọng $\mu$, không dùng tỷ lệ $p$; câu hỏi "có như nhau hay không" luôn là đối thuyết hai phía $\neq$ (bất kể $\bar{x}_1$ nhỏ hơn hay lớn hơn $\bar{x}_2$).`,
          },
          {
            label: 'Hai công thức thống kê kiểm định 2 kỳ vọng (không gộp vs gộp $s_p^2$)',
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_p^2\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}`,
            condition: String.raw`Giữ nhất quán thứ tự nhóm 1 trừ nhóm 2 ($\bar{x}_1 - \bar{x}_2$) để đúng dấu. Chọn công thức theo giả thiết: không giả thiết $\sigma_1^2 = \sigma_2^2$ dùng $z_0$ không gộp; có giả thiết $\sigma_1^2 = \sigma_2^2$ dùng công thức gộp $s_p^2$.`,
          },
        ],
        quickMethod: String.raw`Phân biệt nhanh định lượng ($\mu_1 = \mu_2$) vs định tính/đếm tỷ lệ ($p_1 = p_2$). Đặt đối thuyết hoàn toàn theo **câu hỏi đề bài**, không nhìn chiều chênh lệch mẫu $\bar{x}_1 - \bar{x}_2$ để đổi sang một phía.`,
        pitfall: String.raw`Nhìn chiều chênh lệch hai trung bình mẫu rồi đặt nhầm đối thuyết một phía cho câu hỏi "có như nhau hay không", hoặc lấy ngược hiệu $\bar{x}_2 - \bar{x}_1$ làm đổi dấu thống kê kiểm định.`,
      },
      {
        id: 'prep-mth00044-2122-dtvt-i5',
        questionRefs: 'Câu 16 (a–d)',
        topicTitle: 'Tự luận Bảng Tần số Mẫu lớn: KTC & Kiểm định 2 mẫu Trung bình – Tỷ lệ',
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: String.raw`Thống kê bảng tần số & KTC mẫu lớn ($N_1 > 30$) cho $\mu_1$ và $p_1$`,
            formula: String.raw`\mathrm{CI}_{1-\alpha}(\mu_1) = \bar{x}_1 \pm z_{1-\alpha/2}\frac{s_1}{\sqrt{N_1}}, \qquad \mathrm{CI}_{1-\alpha}(p_1) = \hat{p}_1 \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}_1(1 - \hat{p}_1)}{N_1}}`,
            condition: String.raw`Với dữ liệu có tham số cá nhân hóa, thay đúng từng tham số vào bảng tần số trước, tính $N_1 = \sum f_i$, $\bar{x}_1$, $s_1$ (chia $N_1 - 1$) và đếm đúng các cột thỏa ngưỡng để lập $\hat{p}_1 = k_1 / N_1$.`,
          },
          {
            label: 'Kiểm định một phía mẫu lớn cho 2 trung bình & 2 tỷ lệ độc lập',
            formula: String.raw`z_0^{(\mu)} = \frac{\bar{x}_2 - \bar{x}_1}{\sqrt{\dfrac{s_2^2}{N_2} + \dfrac{s_1^2}{N_1}}}, \qquad z_0^{(p)} = \frac{\hat{p}_2 - \hat{p}_1}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{N_2} + \dfrac{1}{N_1}\right)}}, \qquad \hat{p} = \frac{k_1 + k_2}{N_1 + N_2}`,
            condition: String.raw`Khi cả $N_1 > 30$ và $N_2 > 30$, dùng chuẩn tắc $Z$. Đối thuyết "phương pháp mới làm tăng" ($H_1: \mu_2 > \mu_1$, $p_2 > p_1$) có miền bác bỏ một phía phải $W_\alpha = (z_{1-\alpha};\; +\infty)$.`,
          },
        ],
        quickMethod: String.raw`Bước 0 kiểm tra thật kỹ quy ước thay các tham số cá nhân hóa vào hàng tần số Mẫu 1 (và xác nhận $N_1 > 30, N_2 > 30 \implies$ cả $4$ ý đều dùng $Z$). Dùng chế độ STAT có cột FREQ để tính $\bar{x}_1, s_1, \bar{x}_2, s_2$, đếm chính xác những cột giá trị thỏa điều kiện ngưỡng "cao" ($\ge$ mốc đề cho), rồi lần lượt giải $2$ câu KTC (phân vị $z_{1-\alpha/2}$) và $2$ câu kiểm định một phía (phân vị $z_{1-\alpha}$).`,
        pitfall: String.raw`Thay nhầm thứ tự các tham số cá nhân hóa, đếm nhầm cột nằm dưới ngưỡng vào nhóm đạt tiêu chuẩn, hoặc dùng nhầm $z_{1-\alpha/2} = 1.96$ thay vì $z_{1-\alpha} = 1.645$ cho hai câu kiểm định một phía ở mức $\alpha = 5\%$.`,
      },
    ],
    examChecklist: [
      String.raw`Phần Trắc nghiệm: đọc kỹ từ khóa **SAI / ĐÚNG**, kiểm tra lại chiều lệch trái–phải, sắp tăng dãy trước khi tìm Trung vị và kiểm tra đủ dãy trước khi lấy Range.`,
      String.raw`Phân biệt rõ giả thuyết viết cho tham số tổng thể ($\mu, p$) vs thống kê mẫu ($\bar{x}, \hat{p}$) và bản chất Sai lầm loại I ($\alpha$) vs loại II ($\beta$).`,
      String.raw`Câu 16: kiểm tra thay đúng từng tham số cá nhân hóa vào đúng cột tần số, xác nhận $N_1, N_2 > 30$ để áp dụng bộ công thức $Z$.`,
      String.raw`Phân biệt phân vị hai phía $z_{1-\alpha/2}$ ở Câu 16(a–b) với phân vị một phía $z_{1-\alpha}$ ở Câu 16(c–d).`,
    ],
  },
];
