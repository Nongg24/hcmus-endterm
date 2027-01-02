import type { ExamPrepGuide } from '../../../types/exam';

export const mth00044ExamPrepPart2: ExamPrepGuide[] = [
  // =========================================================================
  // 1. CNTT Ca 2 — HK1 2023–2024 (4 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2023-2024-cntt-ca2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 9,
    summary: String.raw`Đề tự luận 4 câu phủ trọn cả Xác suất lẫn Thống kê suy diễn: khoảng tin cậy & cỡ mẫu (tỷ lệ và kỳ vọng mẫu nhỏ), kiểm định 2 kỳ vọng biết $\sigma$ và 1–2 tỷ lệ có tính $p$-giá trị, hồi quy tuyến tính từ 6 tổng ($R^2$, $r$), và bài toán ngược phân phối Chuẩn – xấp xỉ Nhị thức.`,
    items: [
      {
        id: 'prep-mth00044-2324-cntt-ca2-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: 'Khoảng tin cậy tỷ lệ, KTC kỳ vọng mẫu nhỏ (Student-t) & Bài toán cỡ mẫu tối thiểu',
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy cho tỷ lệ $p$ (mẫu lớn)`,
            formula: String.raw`\hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}, \qquad \hat{p} = \frac{k}{n}`,
            condition: String.raw`Kiểm tra điều kiện xấp xỉ chuẩn $n\hat{p} \ge 5$ và $n(1-\hat{p}) \ge 5$; tra $z_{1-\alpha/2}$ theo quy ước tích lũy bên trái $\Phi(z_\gamma) = \gamma$.`,
          },
          {
            label: String.raw`Khoảng tin cậy kỳ vọng $\mu$ khi chưa biết $\sigma^2$ ($n \le 30$, tổng thể chuẩn)`,
            formula: String.raw`\bar{x} \pm t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}}, \qquad s^2 = \frac{1}{n-1}\left(\sum_{i=1}^{n} x_i^2 - n\bar{x}^2\right)`,
            condition: String.raw`Bậc tự do $df = n - 1$; dùng độ lệch chuẩn mẫu hiệu chỉnh $s$ (chia $n - 1$, đọc phím $s_x$ trên máy tính).`,
          },
          {
            label: String.raw`Cỡ mẫu tối thiểu đạt sai số ước lượng $\varepsilon < \varepsilon^*$`,
            formula: String.raw`n > \left(\frac{t_{1-\alpha/2}^{n_0-1}\,s}{\varepsilon^*}\right)^2 \quad \text{or} \quad n > \left(\frac{z_{1-\alpha/2}\,s}{\varepsilon^*}\right)^2`,
            condition: String.raw`Quy ước bảo thủ giữ phân vị sơ bộ $t_{1-\alpha/2}^{n_0-1}$ (Slide Chương 5 HCMUS) hoặc xấp xỉ cỡ mẫu lớn $z_{1-\alpha/2}$; luôn làm tròn lên số nguyên $\lceil \cdot \rceil$.`,
          },
        ],
        quickMethod: String.raw`Tách rõ dữ kiện tổng mẫu (cho tỷ lệ ở ý đầu) với mẫu con dữ liệu thô (cho kỳ vọng ở ý sau). Ở bài toán kỳ vọng mẫu nhỏ chưa có giả thiết về $\sigma$, bắt buộc dùng Student-$t$ với $df = n - 1$, không lấy giả thiết $\sigma$ từ ý khác sang.`,
        pitfall: String.raw`Đọc nhầm độ lệch chuẩn tổng thể $\sigma_x$ (chia $n$) thay vì $s_x$ (chia $n - 1$) trên máy tính, hoặc dùng nhầm $z_{1-\alpha/2}$ thay cho $t_{1-\alpha/2}^{n-1}$ khi $n \le 30$ chưa biết $\sigma$.`,
      },
      {
        id: 'prep-mth00044-2324-cntt-ca2-i2',
        questionRefs: 'Câu 1 (c) & Câu 2',
        topicTitle: String.raw`Kiểm định 2 kỳ vọng (biết $\sigma$) & Kiểm định tỷ lệ 1 mẫu – 2 mẫu kèm $p$-giá trị`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`So sánh 2 kỳ vọng độc lập khi đã biết $\sigma_1, \sigma_2$`,
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}} \sim \mathcal{N}(0, 1)`,
            condition: String.raw`Áp dụng ngay cả khi một mẫu có cỡ nhỏ miễn hai tổng thể chuẩn và biết $\sigma_1, \sigma_2$; hai phía bác bỏ khi $|z_0| > z_{1-\alpha/2}$.`,
          },
          {
            label: String.raw`Kiểm định tỷ lệ 1 mẫu & $p$-giá trị một phía phải`,
            formula: String.raw`z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}, \qquad p\text{-value}_{H_1:\,p > p_0} = 1 - \Phi(z_0)`,
            condition: String.raw`Điều kiện $np_0 \ge 5,\; n(1-p_0) \ge 5$; mẫu số luôn dùng $p_0(1-p_0)$ dưới $H_0$.`,
          },
          {
            label: String.raw`So sánh 2 tỷ lệ độc lập (tỷ lệ gộp $\hat{p}$)`,
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}`,
            condition: String.raw`Với đối thuyết hai phía $H_1: p_1 \neq p_2$, miền bác bỏ là $|z_0| > z_{1-\alpha/2}$ và $p\text{-value} = 2[1 - \Phi(|z_0|)]$.`,
          },
        ],
        quickMethod: String.raw`Đọc kỹ giả thiết bổ sung theo từng ý nhỏ: hễ ý đó cho trước $\sigma$ tổng thể thì dùng $Z$-test. Với kiểm định tỷ lệ 1 mẫu có yêu cầu tính $p$-giá trị, xác định chiều đối thuyết $H_1$ trước rồi áp đúng công thức đuôi tương ứng.`,
        pitfall: String.raw`Với đối thuyết một phía phải $H_1: p > p_0$, công thức $p\text{-value} = 1 - \Phi(z_0)$ luôn đúng bất kể $z_0$ dương hay âm — tuyệt đối không tự đổi sang đuôi trái $\Phi(z_0)$. Ngoài ra không được thay $\hat{p}$ vào mẫu số của kiểm định 1 tỷ lệ.`,
      },
      {
        id: 'prep-mth00044-2324-cntt-ca2-i3',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ 6 tổng, dự báo điểm, $R^2$ & hệ số tương quan $r$`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Các tổng bình phương & tích chéo',
            formula: String.raw`S_{xx} = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}, \quad S_{yy} = \sum y_i^2 - \frac{\left(\sum y_i\right)^2}{n}, \quad S_{xy} = \sum x_i y_i - \frac{\left(\sum x_i\right)\left(\sum y_i\right)}{n}`,
            condition: String.raw`Kiểm tra nhanh $S_{xx} > 0$ và $S_{yy} > 0$; luôn giữ đầy đủ chữ số trong máy tính khi tính trung gian.`,
          },
          {
            label: 'Đường thẳng hồi quy OLS & Dự báo',
            formula: String.raw`\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad \hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0`,
            condition: String.raw`Diễn giải $\hat{\beta}_1$: khi $x$ tăng $1$ đơn vị, giá trị trung bình của $y$ thay đổi khoảng $|\hat{\beta}_1|$ đơn vị (tăng nếu $\hat{\beta}_1 > 0$, giảm nếu $\hat{\beta}_1 < 0$).`,
          },
          {
            label: String.raw`Hệ số xác định $R^2$ & Hệ số tương quan mẫu $r$`,
            formula: String.raw`R^2 = \frac{SSR}{SST} = \frac{\hat{\beta}_1 S_{xy}}{S_{yy}} = \frac{S_{xy}^2}{S_{xx}S_{yy}}, \qquad r = \operatorname{sgn}(\hat{\beta}_1)\sqrt{R^2}`,
            condition: String.raw`$R^2 \in [0; 1]$ cho biết tỷ lệ phần trăm biến thiên của $y$ được giải thích bởi mô hình; $r \in [-1; 1]$ luôn cùng dấu với $\hat{\beta}_1$.`,
          },
        ],
        quickMethod: String.raw`Từ $6$ tổng đã cho, tính theo dây chuyền: $(\bar{x}, \bar{y}) \to (S_{xx}, S_{yy}, S_{xy}) \to (\hat{\beta}_1, \hat{\beta}_0) \to \hat{y}(x_0) \to R^2 \to r$. Luôn kiểm tra chéo $0 \le R^2 \le 1$ và viết đủ nhận xét về chiều lẫn độ mạnh mối liên hệ.`,
        pitfall: String.raw`Nhầm mẫu số $\hat{\beta}_1 = S_{xy}/S_{yy}$ thay vì $S_{xy}/S_{xx}$, nhầm dấu phẩy thập phân trên đề in kiểu Việt Nam, hoặc khai căn $r = \sqrt{R^2}$ mà quên đối chiếu dấu của $\hat{\beta}_1$.`,
      },
      {
        id: 'prep-mth00044-2324-cntt-ca2-i4',
        questionRefs: 'Câu 4 (a–c)',
        topicTitle: String.raw`Bài toán ngược Phân phối Chuẩn, Nhị thức & Giải ngược cỡ mẫu $n$ từ xấp xỉ Chuẩn`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Chuẩn hóa ngược tìm tham số $\sigma$ của $X \sim \mathcal{N}(\mu, \sigma^2)$`,
            formula: String.raw`P(X < x_0) = \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right) = \gamma \implies \frac{x_0 - \mu}{\sigma} = z_\gamma`,
            condition: String.raw`Nếu $\gamma < 0.5$ thì $z_\gamma = -z_{1-\gamma} < 0$; tra ngược bảng $\Phi(z)$ để lấy $z_{1-\gamma}$.`,
          },
          {
            label: 'Phân phối Nhị thức chính xác & Xấp xỉ Chuẩn có hiệu chỉnh liên tục',
            formula: String.raw`P(Y < m) = P(Y \le m - 1) = \sum_{k=0}^{m-1} \binom{n}{k}p^k(1-p)^{n-k} \approx \Phi\!\left(\frac{(m - 1) + 0.5 - np}{\sqrt{np(1-p)}}\right)`,
            condition: String.raw`Xấp xỉ chuẩn hợp lệ khi $np \ge 5$ và $n(1-p) \ge 5$. Đặt $t = \sqrt{n} > 0$ để đưa phương trình chứa $n$ và $\sqrt{n}$ về phương trình bậc hai.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Giải $\sigma$ từ phương trình phân vị chuẩn. Bước 2: Với cỡ mẫu nhỏ, tính trực tiếp tổng Nhị thức cho bất đẳng thức nghiêm ngặt $Y < k$ (chỉ cộng đến $k - 1$). Bước 3: Với bài toán tìm $n$, chuyển $Y < m \iff Y \le m - 1$, áp dụng hiệu chỉnh $+0.5$ thành $m - 0.5$, tra ngược $z$ (chú ý dấu âm khi xác suất $< 0.5$), rồi đặt $t = \sqrt{n} > 0$ giải phương trình bậc hai.`,
        pitfall: String.raw`Hiệu chỉnh liên tục sai cho bất đẳng thức nghiêm ngặt $Y < m$ (lấy nhầm $m + 0.5$ hoặc $m$ thay vì $m - 0.5$), hoặc quên dấu trừ của $z$ khi xác suất tích lũy nhỏ hơn $0.5$.`,
      },
    ],
    examChecklist: [
      String.raw`Phân biệt rõ ý nào **chưa biết $\sigma$** ($n \le 30 \to$ Student-$t$, $df = n - 1$) và ý nào **đã cho $\sigma$** ($\to Z$-test).`,
      String.raw`Kiểm tra đúng chiều $H_1$ trước khi tính $p$-giá trị ở bài kiểm định tỷ lệ 1 mẫu ($H_1 >$ luôn dùng $1 - \Phi(z_0)$).`,
      String.raw`Lưu biến trung gian trên máy tính (không làm tròn quá sớm) khi tính $S_{xx}, S_{xy}, \hat{\beta}_1, \hat{\beta}_0$ và làm tròn kết quả cuối đến $4$ chữ số thập phân.`,
      String.raw`Đọc kỹ dấu nghiêm ngặt **"ít hơn"** ($<$) ở bài Nhị thức và áp dụng đúng hiệu chỉnh liên tục $(m - 1) + 0.5 = m - 0.5$.`,
    ],
  },

  // =========================================================================
  // 2. CK2 2023–2024 (11/07/2024 · 3 câu tự luận từ dữ liệu thô · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2023-2024-ck2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề tự luận 3 câu hoàn toàn từ dữ liệu thô (không dùng tài liệu): KTC & kiểm định Student-$t$ một mẫu kèm quy đổi KTC số lượng $Np$, kiểm định Pooled $t$-test & so sánh 2 tỷ lệ lọc ngưỡng, và tương quan – hồi quy tuyến tính kèm đánh giá độ phù hợp qua $R^2$.`,
    items: [
      {
        id: 'prep-mth00044-2324-ck2-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Đặc trưng mẫu từ dữ liệu thô, KTC & Kiểm định Student-t một mẫu (chưa biết $\sigma$)`,
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: 'Trung bình mẫu & Phương sai mẫu hiệu chỉnh',
            formula: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i, \qquad s^2 = \frac{1}{n - 1}\sum_{i=1}^{n}(x_i - \bar{x})^2`,
            condition: String.raw`Dùng chế độ thống kê 1 biến (**1-Var**) trên máy tính và đọc đúng giá trị $s_x$ (chia $n - 1$).`,
          },
          {
            label: String.raw`Khoảng tin cậy & Thống kê kiểm định Student-$t$ một mẫu`,
            formula: String.raw`\mu \in \left[\bar{x} - t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}};\; \bar{x} + t_{1-\alpha/2}^{n-1}\frac{s}{\sqrt{n}}\right], \qquad t_0 = \frac{\bar{x} - \mu_0}{s / \sqrt{n}} \sim T(n - 1)`,
            condition: String.raw`Áp dụng khi tổng thể chuẩn, chưa biết $\sigma^2$ và cỡ mẫu nhỏ $n \le 30$; kiểm định hai phía bác bỏ $H_0$ khi $|t_0| > t_{1-\alpha/2}^{n-1}$.`,
          },
        ],
        quickMethod: String.raw`Đếm thật kỹ cỡ mẫu $n$ rồi nhập toàn bộ dãy số vào máy tính lấy $\bar{x}, s$. Tự kiểm tra chéo tính đối ngẫu: ở cùng mức $\alpha$, kết quả kiểm định hai phía $H_0: \mu = \mu_0$ luôn khớp với việc $\mu_0$ nằm trong hay ngoài KTC $(1-\alpha)$. Khi bình luận thực tế, dựa trên kết luận kiểm định và các đặc trưng mẫu đã tính.`,
        pitfall: String.raw`Tra nhầm hàng bậc tự do $n$ thay vì $df = n - 1$ trên bảng Student Trang 91.`,
      },
      {
        id: 'prep-mth00044-2324-ck2-i2',
        questionRefs: 'Câu 1 (c) & Câu 2 (b)',
        topicTitle: String.raw`Lọc biến cố từ dữ liệu thô, KTC số lượng kỳ vọng $Np$ & So sánh hai tỷ lệ độc lập`,
        relatedTopicId: 'MTH00044-c5-t4',
        coreFormulas: [
          {
            label: String.raw`KTC tỷ lệ $p$ & Quy đổi sang KTC số lượng $Np$`,
            formula: String.raw`\text{CI}_{1-\alpha}(p) = \left[\hat{p} - z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}};\; \hat{p} + z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right], \qquad \text{CI}_{1-\alpha}(Np) = N\cdot \text{CI}_{1-\alpha}(p)`,
            condition: String.raw`Với $\hat{p} = k/n$ là tỷ lệ quan sát thỏa điều kiện lọc; nhân hai đầu mút KTC của $p$ với quy mô $N$ khi đề hỏi số lượng đối tượng.`,
          },
          {
            label: 'Kiểm định hai phía so sánh hai tỷ lệ độc lập',
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}`,
            condition: String.raw`Đặt $H_0: p_1 = p_2$ vs. $H_1: p_1 \neq p_2$; bác bỏ $H_0$ khi $|z_0| > z_{1-\alpha/2}$.`,
          },
        ],
        quickMethod: String.raw`Gạch chân trực tiếp các quan sát thỏa điều kiện trên dãy dữ liệu (đặc biệt để ý cụm từ **"từ ... tới ..."** hay **"từ ... trở lên"** là lấy cả dấu bằng $\le, \ge$). Đếm lại $2$ lần để chắc chắn đúng $k$, rồi mới lập KTC hoặc kiểm định $Z$.`,
        pitfall: String.raw`Dừng lại ở KTC cho tỷ lệ $p$ mà quên nhân với quy mô nhóm $N$ để ra số đối tượng kỳ vọng, hoặc bỏ sót các giá trị lặp lại nằm đúng tại biên của ngưỡng lọc.`,
      },
      {
        id: 'prep-mth00044-2324-ck2-i3',
        questionRefs: 'Câu 2 (a)',
        topicTitle: 'Kiểm định Pooled Student-t hai mẫu nhỏ độc lập (phương sai đồng nhất)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Phương sai gộp $S_p^2$ & Thống kê kiểm định $t_0$`,
            formula: String.raw`S_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{S_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Dùng khi hai mẫu nhỏ độc lập từ tổng thể chuẩn, chưa biết $\sigma^2$ nhưng giả sử $\sigma_1^2 = \sigma_2^2$. Khi $n_1 = n_2$, $S_p^2 = (s_1^2 + s_2^2)/2$.`,
          },
          {
            label: 'Miền bác bỏ một phía phải',
            formula: String.raw`H_0: \mu_1 \le \mu_2 \quad \text{vs.} \quad H_1: \mu_1 > \mu_2 \implies W_\alpha = \left(t_{1-\alpha}^{n_1+n_2-2};\; +\infty\right)`,
            condition: String.raw`Tra cột tích lũy bên trái $1 - \alpha$ (không chia đôi $\alpha$) tại dòng bậc tự do $df = n_1 + n_2 - 2$.`,
          },
        ],
        quickMethod: String.raw`Tính riêng $(\bar{x}_1, s_1^2)$ và $(\bar{x}_2, s_2^2)$ cho hai nhóm từ bảng dữ liệu thô, sau đó gộp thành $S_p^2$ và lấy căn $S_p = \sqrt{S_p^2}$. Chú ý gán đúng chỉ số $1, 2$ khớp với chiều so sánh "lớn hơn" của đề bài.`,
        pitfall: String.raw`Tra nhầm cột hai phía $t_{1-\alpha/2}^{df}$ cho kiểm định một phía, hoặc quên trừ $2$ khi tính bậc tự do $df = n_1 + n_2 - 2$.`,
      },
      {
        id: 'prep-mth00044-2324-ck2-i4',
        questionRefs: 'Câu 3 (a–d)',
        topicTitle: String.raw`Hệ số tương quan $r$, Hồi quy tuyến tính đơn & Đánh giá mô hình qua $R^2$`,
        relatedTopicId: 'MTH00044-c8-t5',
        coreFormulas: [
          {
            label: String.raw`Hệ số tương quan mẫu $r$ & Hệ số xác định $R^2$`,
            formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} \in [-1;\; 1], \qquad R^2 = r^2 = \frac{SSR}{SST} \in [0;\; 1]`,
            condition: String.raw`Mẹo kiểm tra chéo phòng thi: bình phương $r$ tính ở câu đầu phải khớp sát giá trị $R^2$ của mô hình hồi quy đơn.`,
          },
          {
            label: String.raw`Đường thẳng hồi quy dự đoán $Y$ theo $X$`,
            formula: String.raw`\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad \hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0`,
            condition: String.raw`Chỉ kết luận mô hình đủ tốt để dự đoán khi $R^2$ đủ cao (phần biến thiên giải thích được lớn); khi $R^2$ thấp thì phần lớn biến thiên $(1 - R^2)$ do yếu tố ngoài mô hình.`,
          },
        ],
        quickMethod: String.raw`Đọc kỹ yêu cầu "dự đoán biến nào theo biến nào" để gán đúng biến giải thích $X$ và biến phụ thuộc $Y$ trước khi bấm chế độ thống kê 2 biến. Tính $r$, ước lượng $\hat{\beta}_1, \hat{\beta}_0$ (giữ tối đa chữ số khi dự báo tại $x_0$), giải thích ý nghĩa thực tế của cả $\hat{\beta}_1$ và $\hat{\beta}_0$ (kiểm tra xem $x = 0$ có ý nghĩa thực tế hay không), rồi diễn giải $R^2$ theo tỷ lệ phần trăm.`,
        pitfall: String.raw`Nhập ngược hàng trên thành $X$, hàng dưới thành $Y$ khi thứ tự hàng trong bảng không xếp $X$ trước $Y$: tuy $r$ đối xứng không đổi, nhưng toàn bộ $\hat{\beta}_1, \hat{\beta}_0$ và giá trị dự báo sẽ sai hoàn toàn.`,
      },
    ],
    examChecklist: [
      String.raw`Đếm đủ cỡ mẫu từng dãy dữ liệu thô và đọc đúng $s_x$ (chia $n - 1$) trên máy tính.`,
      String.raw`Phân biệt chính xác $df = n - 1$ (Câu 1) với $df = n_1 + n_2 - 2$ (Câu 2), và cột một phía $1 - \alpha$ với hai phía $1 - \alpha/2$.`,
      String.raw`Kiểm tra kỹ biên dấu bằng ($\ge, \le$) khi đếm số phần tử thỏa điều kiện lọc tỷ lệ và nhớ nhân $N$ khi quy đổi sang KTC số lượng.`,
      String.raw`Kiểm tra lại vai trò biến độc lập $X$ và biến phụ thuộc $Y$ ở Câu 3 trước khi bấm máy, rồi đối chiếu $r^2$ với $R^2$.`,
    ],
  },

  // =========================================================================
  // 3. Lớp AI — HK2 2023–2024 (4 câu tự luận chuyên sâu Xác suất · 60 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2023-2024-ai',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề thi 60 phút chuyên sâu phần Xác suất gồm 4 câu tự luận (kèm bảng $\Phi(z)$): xác suất biên và có điều kiện từ bảng chéo, biến ngẫu nhiên liên tục (hàm mật độ PDF & biến đổi $Y = g(X) + c$), phân phối Chuẩn kết hợp Nhị thức, và phân phối Poisson.`,
    items: [
      {
        id: 'prep-mth00044-2324-ai-i1',
        questionRefs: 'Câu 1 (a–c)',
        topicTitle: 'Bảng chéo tần số: Xác suất biên & Xác suất có điều kiện',
        relatedTopicId: 'MTH00044-c1-t3',
        coreFormulas: [
          {
            label: 'Xác suất biên & Xác suất có điều kiện trên bảng tần số',
            formula: String.raw`P(A) = \frac{n(A)}{N}, \qquad P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)}`,
            condition: String.raw`Cộng đầy đủ tổng từng hàng, tổng từng cột và kiểm tra khớp tổng quy mô mẫu $N = \sum n_{\text{row}} = \sum n_{\text{col}}$.`,
          },
        ],
        quickMethod: String.raw`Bổ sung ngay cột tổng hàng và ô tổng toàn bảng $N$ ra nháp. Định nghĩa ký hiệu rõ ràng cho hai biến cố $A, B$, tính xác suất biên bằng cách chia cho $N$, và tính xác suất có điều kiện $P(A \mid B)$ bằng cách thu hẹp mẫu số về đúng tổng hàng/cột của biến cố điều kiện $B$. Đổi kết quả cuối sang số thập phân $4$ chữ số.`,
        pitfall: String.raw`Nhầm xác suất có điều kiện $P(A \mid B) = n(A \cap B)/n(B)$ với xác suất giao $P(A \cap B) = n(A \cap B)/N$, hoặc đảo ngược điều kiện thành $P(B \mid A) = n(A \cap B)/n(A)$.`,
      },
      {
        id: 'prep-mth00044-2324-ai-i2',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: String.raw`Biến ngẫu nhiên liên tục: Chuẩn hóa PDF, xác suất & Kỳ vọng–Phương sai hàm $Y = g(X) + c$`,
        relatedTopicId: 'MTH00044-c2-t3',
        coreFormulas: [
          {
            label: String.raw`Điều kiện chuẩn hóa hàm mật độ & Tính xác suất trên miền hữu hạn $[a, b]$`,
            formula: String.raw`\int_{a}^{b} f(x)\,dx = 1 \quad (f(x) \ge 0), \qquad P(X > x_0) = \int_{x_0}^{b} f(x)\,dx \quad (a \le x_0 \le b)`,
            condition: String.raw`Vì $f(x) = 0$ ngoài khoảng $(a, b)$, cận trên của tích phân đuôi phải là $b$ chứ không phải $+\infty$.`,
          },
          {
            label: String.raw`Kỳ vọng & Phương sai của hàm biến đổi $Y = g(X) + c$`,
            formula: String.raw`\mathbb{E}(Y) = \int_{a}^{b} g(x)f(x)\,dx + c, \qquad \mathrm{Var}(Y) = \mathrm{Var}(g(X)) = \mathbb{E}\!\left[g(X)^2\right] - \big[\mathbb{E}(g(X))\big]^2`,
            condition: String.raw`Áp dụng tính chất $\mathbb{E}(U + c) = \mathbb{E}(U) + c$ và $\mathrm{Var}(U + c) = \mathrm{Var}(U)$ với mọi hằng số $c$.`,
          },
        ],
        quickMethod: String.raw`Giải hằng số chuẩn hóa $C$ và **giữ nguyên dạng phân số chính xác** của $C$ suốt câu (b) và câu (c) để biểu thức rút gọn triệt tiêu đẹp. Với $Y = g(X) + c$, tính riêng hai tích phân $\mathbb{E}[g(X)]$ và $\mathbb{E}[g(X)^2]$ bằng công thức $\int_a^b h(x)f(x)\,dx$ rồi ráp vào công thức phương sai.`,
        pitfall: String.raw`Làm tròn hằng số $C$ quá sớm trước khi nhân vào tích phân bậc cao (gây sai số lớn), hoặc viết sai $\mathrm{Var}(g(X)) = g(\mathrm{Var}(X))$ cho hàm phi tuyến.`,
      },
      {
        id: 'prep-mth00044-2324-ai-i3',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: 'Phân phối Chuẩn kết hợp Phân phối Nhị thức & Xấp xỉ Chuẩn',
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: 'Xác suất đuôi phải của Phân phối Chuẩn',
            formula: String.raw`p = P(X > x_0) = 1 - \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right)`,
            condition: String.raw`Tra bảng Phụ lục $\Phi(z)$ làm tròn $z$ đến $2$ chữ số thập phân; nhớ lấy phần bù $1 - \Phi(z)$ cho biến cố $> x_0$.`,
          },
          {
            label: String.raw`Phân phối Nhị thức $Y \sim B(n, p)$ & Xấp xỉ Chuẩn có hiệu chỉnh liên tục`,
            formula: String.raw`P(a \le Y \le b) = \sum_{k=a}^{b}\binom{n}{k}p^k(1-p)^{n-k} \approx \Phi\!\left(\frac{b + 0.5 - np}{\sqrt{np(1-p)}}\right) - \Phi\!\left(\frac{a - 0.5 - np}{\sqrt{np(1-p)}}\right)`,
            condition: String.raw`Khi số phép thử độc lập $n$ lớn và $np \ge 5,\; n(1-p) \ge 5$, có thể tính tổng chính xác (bấm phím $\sum$ trên máy tính) hoặc xấp xỉ chuẩn với đoạn hiệu chỉnh $[a - 0.5;\; b + 0.5]$.`,
          },
        ],
        quickMethod: String.raw`Tính xác suất đơn $p$ từ phân phối Chuẩn ở ý (a), sau đó chỉ rõ biến đếm $Y$ tuân theo phân phối Nhị thức $B(n;\; p)$ nhờ $n$ phép thử độc lập cùng xác suất $p$. Nếu khoảng $[a, b]$ không quá dài, bấm tổng $\sum_{k=a}^b$ cho giá trị chính xác tuyệt đối; nếu dùng bảng $\Phi(z)$, bắt buộc kèm hiệu chỉnh liên tục $\pm 0.5$.`,
        pitfall: String.raw`Quên lấy $1 - \Phi(z)$ khi tính tỷ lệ vượt ngưỡng ở ý (a), hoặc bỏ qua hiệu chỉnh liên tục $[a - 0.5;\; b + 0.5]$ khi dùng xấp xỉ Chuẩn làm lệch mạnh kết quả.`,
      },
      {
        id: 'prep-mth00044-2324-ai-i4',
        questionRefs: 'Câu 4 (a–d)',
        topicTitle: 'Phân phối Poisson: Nhận diện, đặc trưng, xác suất điểm & kiểm tra sự kiện bất thường',
        relatedTopicId: 'MTH00044-c2-t4',
        coreFormulas: [
          {
            label: String.raw`Hàm khối xác suất & Đặc trưng của $X \sim \mathcal{P}(\lambda)$`,
            formula: String.raw`P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!} \quad (k = 0, 1, 2, \dots), \qquad \mathbb{E}(X) = \mathrm{Var}(X) = \lambda, \qquad \sigma_X = \sqrt{\lambda}`,
            condition: String.raw`Mô hình chuẩn cho số lần xuất hiện của sự kiện ngẫu nhiên độc lập trong một đơn vị thời gian/không gian cố định với tốc độ trung bình $\lambda$.`,
          },
          {
            label: String.raw`Xác suất tích lũy đuôi trái & Tránh tràn số khi $k, \lambda$ lớn`,
            formula: String.raw`P(X \le k_0) = \sum_{k=0}^{k_0} \frac{e^{-\lambda}\lambda^k}{k!}, \qquad \ln P(X = k) = -\lambda + k\ln\lambda - \sum_{i=1}^{k}\ln i`,
            condition: String.raw`Nếu bấm trực tiếp $\lambda^k$ hoặc $k!$ báo **Math ERROR**, dùng chức năng **Poisson PD / CD** trên máy tính hoặc biến đổi logarit rồi lấy $e^{\ln P}$.`,
          },
        ],
        quickMethod: String.raw`Nêu rõ tên phân phối Poisson kèm tham số $\lambda$, tách bạch kỳ vọng $\lambda$ với độ lệch chuẩn $\sqrt{\lambda}$. Ở ý kiểm tra "thấp bất thường", dịch cụm **"nhiều nhất $k_0$"** thành $P(X \le k_0)$ và đối chiếu trực tiếp với ngưỡng xác suất hiếm đề cho.`,
        pitfall: String.raw`Ghi nhầm độ lệch chuẩn bằng $\lambda$ (quên lấy căn $\sqrt{\lambda}$), tính nhầm $P(X = k_0)$ thay vì $P(X \le k_0)$, hoặc chỉ dùng xấp xỉ Chuẩn mà không kiểm tra bằng hàm tích lũy Poisson (Poisson CDF) chính xác.`,
      },
    ],
    examChecklist: [
      String.raw`Đề chỉ có **60 phút** và yêu cầu làm tròn đến **$4$ chữ số thập phân** (không để đáp án dạng phân số).`,
      String.raw`Ở Câu 1, cộng đủ tổng hàng và kiểm tra tổng hàng khớp tổng cột trước khi tính $P(A \mid B)$.`,
      String.raw`Ở Câu 2, giữ nguyên phân số hằng số chuẩn hóa $C$ khi tính tích phân $\mathbb{E}[g(X)]$ và $\mathbb{E}[g(X)^2]$.`,
      String.raw`Ở Câu 4, dùng chức năng **Poisson PD / CD** (hoặc công thức logarit) để tránh lỗi tràn số giai thừa khi $k$ lớn.`,
    ],
  },

  // =========================================================================
  // 4. Hóa CLC / CTTA — HK3 2023–2024 (3 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-2023-2024-ctta',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề tự luận 3 câu chuẩn thống kê suy diễn (90 phút, không dùng tài liệu) nổi bật với các mức tin cậy và mức ý nghĩa không quen thuộc: KTC–cỡ mẫu–kiểm định kỳ vọng biết $\sigma$, KTC–cỡ mẫu–kiểm định 1 và 2 tỷ lệ khác cỡ mẫu, và hồi quy tuyến tính từ 6 tổng.`,
    items: [
      {
        id: 'prep-mth00044-2324-ctta-i1',
        questionRefs: 'Câu 1 (a–c)',
        topicTitle: String.raw`KTC, Cỡ mẫu tối thiểu & Kiểm định kỳ vọng một mẫu khi đã biết $\sigma$`,
        relatedTopicId: 'MTH00044-c5-t2',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy $(1-\alpha)$ & Cỡ mẫu tối thiểu cho $\mu$ (biết $\sigma$)`,
            formula: String.raw`\mu \in \left[\bar{x} - z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}};\; \bar{x} + z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}\right], \qquad n \ge \left(\frac{z_{1-\alpha/2}\,\sigma}{\varepsilon^*}\right)^2`,
            condition: String.raw`Dùng phân phối Chuẩn tắc $Z$ ngay cả khi $n \le 30$ miễn tổng thể chuẩn và đã biết độ lệch chuẩn tổng thể $\sigma$; luôn làm tròn lên $n_{\min} = \lceil \cdot \rceil$.`,
          },
          {
            label: String.raw`Kiểm định một phía trái $H_1: \mu < \mu_0$ khi biết $\sigma$`,
            formula: String.raw`z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}, \qquad W_\alpha = (-\infty;\; -z_{1-\alpha})`,
            condition: String.raw`Với mức ý nghĩa $\alpha$ bất kỳ, tra ngược bảng $\Phi(z)$ tìm $z_{1-\alpha}$ (một phía) và $z_{1-\alpha/2}$ (hai phía / KTC).`,
          },
        ],
        quickMethod: String.raw`Từ dãy dữ liệu thô, chỉ cần tính đúng cỡ mẫu $n$ và trung bình mẫu $\bar{x}$ (không mất thời gian tính $s$ vì đề đã cho $\sigma$). Tính chính xác chỉ số $1 - \alpha/2$ cho câu (a)–(b) và $1 - \alpha$ cho câu (c) rồi tra ngược bảng $\Phi(z)$ (Trang 90).`,
        pitfall: String.raw`Thấy mẫu nhỏ $n \le 30$ liền tự tính $s$ và dùng nhầm Student-$t$, hoặc kết luận theo thói quen mức $\alpha = 5\%$ thay vì mức $\alpha$ đề bài yêu cầu.`,
      },
      {
        id: 'prep-mth00044-2324-ctta-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: String.raw`Khoảng tin cậy tỷ lệ & Xác định cỡ mẫu tối thiểu (có và không dùng $\hat{p}$)`,
        relatedTopicId: 'MTH00044-c5-t4',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy $(1-\alpha)$ cho tỷ lệ $p$`,
            formula: String.raw`\hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}, \qquad \hat{p} = \frac{x}{n}`,
            condition: String.raw`Điều kiện mẫu lớn $n\hat{p} \ge 5$ và $n(1-\hat{p}) \ge 5$.`,
          },
          {
            label: String.raw`Cỡ mẫu tối thiểu cho sai số tỷ lệ $\varepsilon \le \varepsilon^*$`,
            formula: String.raw`n \ge \left(\frac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \hat{p}(1-\hat{p}) \quad (\text{known } \hat{p}); \qquad n \ge \left(\frac{z_{1-\alpha/2}}{2\varepsilon^*}\right)^2 \quad (\text{unknown } \hat{p})`,
            condition: String.raw`Khi câu hỏi gắn với sai số ước lượng của câu (a) đã có $\hat{p}$, áp dụng công thức dùng $\hat{p}(1-\hat{p})$ và luôn làm tròn lên số nguyên.`,
          },
        ],
        quickMethod: String.raw`Giữ nguyên phân vị $z_{1-\alpha/2}$ từ câu (a) cho câu (b). Kiểm tra kỹ đề hỏi "lấy mẫu trên ít nhất bao nhiêu" (trả lời $n_{\min}$) hay "khảo sát thêm bao nhiêu" (lấy $n_{\min} - n_0$).`,
        pitfall: String.raw`Làm tròn xuống khi kết quả cỡ mẫu có phần thập phân nhỏ, hoặc nhầm $z_{1-\alpha}$ thay cho $z_{1-\alpha/2}$ khi lập khoảng tin cậy với độ tin cậy không quen thuộc.`,
      },
      {
        id: 'prep-mth00044-2324-ctta-i3',
        questionRefs: 'Câu 2 (c–d)',
        topicTitle: 'Kiểm định tỷ lệ 1 mẫu & So sánh 2 tỷ lệ độc lập (cỡ mẫu khác nhau)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định tỷ lệ 1 mẫu ($H_1: p > p_0$)`,
            formula: String.raw`z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}, \qquad W_\alpha = (z_{1-\alpha};\; +\infty)`,
            condition: String.raw`Mẫu số bắt buộc dùng giá trị giả thuyết $p_0(1-p_0)$, không dùng $\hat{p}(1-\hat{p})$.`,
          },
          {
            label: String.raw`So sánh 2 tỷ lệ độc lập ($H_1: p_1 > p_2$)`,
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}`,
            condition: String.raw`Khi $n_1 \neq n_2$, tỷ lệ gộp $\hat{p}$ là tổng số ca chia tổng cỡ mẫu, không phải trung bình cộng $(\hat{p}_1 + \hat{p}_2)/2$.`,
          },
        ],
        quickMethod: String.raw`Cả hai ý (c) và (d) đều là kiểm định một phía bên phải ở cùng mức $\alpha$: dùng chung ngưỡng $z_{1-\alpha}$. Tính riêng $\hat{p}_1, \hat{p}_2$, gộp $\hat{p} = (x_1+x_2)/(n_1+n_2)$ rồi đối chiếu $z_0$ với miền bác bỏ $(z_{1-\alpha};\; +\infty)$.`,
        pitfall: String.raw`Lấy nhầm trung bình cộng $(\hat{p}_1 + \hat{p}_2)/2$ làm tỷ lệ gộp khi $n_1 \neq n_2$, hoặc dùng nhầm $z_{1-\alpha/2}$ (hai phía) cho bài toán một phía.`,
      },
      {
        id: 'prep-mth00044-2324-ctta-i4',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ 6 tổng, giải thích $\hat{\beta}_1$ & ước lượng điểm`,
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: 'Hệ số hồi quy OLS từ các tổng cho sẵn',
            formula: String.raw`S_{xx} = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}, \quad S_{xy} = \sum x_i y_i - \frac{\left(\sum x_i\right)\left(\sum y_i\right)}{n}, \quad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \quad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Phương trình đường thẳng hồi quy viết đúng thứ tự $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$.`,
          },
        ],
        quickMethod: String.raw`Lưu giá trị chính xác (hoặc phân số) của $\hat{\beta}_1$ vào bộ nhớ máy tính trước khi tính $\hat{\beta}_0$ và thế $x_0$ để ước lượng $\hat{y}(x_0)$. Khi diễn giải $\hat{\beta}_1$, nêu đủ $3$ ý: khi $x$ tăng $1$ đơn vị, giá trị **trung bình** của $y$ tăng/giảm khoảng $|\hat{\beta}_1|$ đơn vị kèm đúng đơn vị đo của đề.`,
        pitfall: String.raw`Làm tròn sớm $\hat{\beta}_1$ rồi nhân với $\bar{x}$ và $x_0$ làm trôi chữ số thập phân thứ $4$, hoặc diễn giải $\hat{\beta}_1$ thiếu chữ "trung bình" và đơn vị đo.`,
      },
    ],
    examChecklist: [
      String.raw`Đề dùng mức tin cậy và mức ý nghĩa không quen thuộc: luôn viết rõ phép đổi $1 - \alpha/2$ (KTC / 2 phía) và $1 - \alpha$ (1 phía) trước khi tra bảng $\Phi(z)$.`,
      String.raw`Câu 1 đã cho biết $\sigma$ tổng thể $\implies$ dùng toàn bộ công thức $Z$, tuyệt đối không dùng Student-$t$.`,
      String.raw`Câu 2(d) có hai cỡ mẫu khác nhau $\implies$ gộp $\hat{p} = (x_1 + x_2)/(n_1 + n_2)$, không lấy trung bình cộng.`,
      String.raw`Giữ giá trị **Ans** đầy đủ chữ số trên máy tính ở Câu 3 rồi mới làm tròn kết quả cuối $4$ chữ số thập phân.`,
    ],
  },

  // =========================================================================
  // 5. CK3 2025–2026 (25HOH CLC · 3 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2526-hk3-25hoh',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề tự luận 3 câu chuẩn thống kê hóa phân tích (90 phút, không tài liệu): KTC–cỡ mẫu–kiểm định 1 & 2 kỳ vọng khi đã biết $\sigma$ chung, KTC–kiểm định 1 & 2 tỷ lệ từ bảng định tính, và xây dựng đường chuẩn hồi quy tuyến tính kèm $R^2$.`,
    items: [
      {
        id: 'prep-mth00044-2526-hk3-25hoh-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Khoảng tin cậy kỳ vọng & Cỡ mẫu tối thiểu khi đã biết $\sigma$`,
        relatedTopicId: 'MTH00044-c5-t2',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy $(1-\alpha)$ & Cỡ mẫu tối thiểu`,
            formula: String.raw`\varepsilon = z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}, \qquad \text{CI}_{1-\alpha}(\mu) = [\bar{x} - \varepsilon;\; \bar{x} + \varepsilon], \qquad n \ge \left(\frac{z_{1-\alpha/2}\,\sigma}{\varepsilon^*}\right)^2`,
            condition: String.raw`Hợp lệ cho mọi cỡ mẫu $n$ (kể cả $n \le 30$) khi tổng thể chuẩn và đã biết độ lệch chuẩn tổng thể $\sigma$; luôn lấy trần $n_{\min} = \lceil \cdot \rceil$.`,
          },
        ],
        quickMethod: String.raw`Nhận diện ngay dữ kiện "độ lệch chuẩn tổng thể đã biết $\sigma$" để khóa chọn phân phối Chuẩn tắc $Z$. Ở ý tìm cỡ mẫu, giữ nguyên phân vị $z_{1-\alpha/2}$ của câu (a) và thay đúng ngưỡng sai số $\varepsilon^*$ cùng đơn vị đo.`,
        pitfall: String.raw`Thấy $n < 30$ liền chuyển sang Student-$t$ là sai bản chất khi đề đã cho trước $\sigma$ tổng thể.`,
      },
      {
        id: 'prep-mth00044-2526-hk3-25hoh-i2',
        questionRefs: 'Câu 1 (c–d)',
        topicTitle: String.raw`Kiểm định $Z$ cho 1 kỳ vọng (1 phía) & So sánh 2 kỳ vọng (2 phía) khi biết $\sigma$`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định 1 kỳ vọng (một phía phải) biết $\sigma$`,
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \mu_0}{\sigma / \sqrt{n_1}}, \qquad W_\alpha = (z_{1-\alpha};\; +\infty)`,
            condition: String.raw`Đặt $H_0: \mu_1 \le \mu_0$ vs. $H_1: \mu_1 > \mu_0$; tra ngược bảng $\Phi(z)$ tại mức $1 - \alpha$.`,
          },
          {
            label: String.raw`Kiểm định 2 kỳ vọng độc lập (hai phía) biết $\sigma_1 = \sigma_2 = \sigma$`,
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sigma\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}}, \qquad W_\alpha = \{z_0 : |z_0| > z_{1-\alpha/2}\}`,
            condition: String.raw`Đặt $H_0: \mu_1 = \mu_2$ vs. $H_1: \mu_1 \neq \mu_2$; nhớ chia đôi $\alpha$ để tra $z_{1-\alpha/2}$.`,
          },
        ],
        quickMethod: String.raw`Cùng một mức ý nghĩa $\alpha$ nhưng ý (c) kiểm định **một phía** ("lớn hơn" $\to z_{1-\alpha}$), còn ý (d) kiểm định **hai phía** ("có sự khác biệt" $\to z_{1-\alpha/2}$). Tra đúng hai mốc phân vị khác nhau ngay từ đầu để không lẫn.`,
        pitfall: String.raw`Dùng cùng một ngưỡng tới hạn $z_{1-\alpha}$ cho cả hai ý (c) và (d), quên chia đôi $\alpha$ ở bài toán kiểm định hai phía.`,
      },
      {
        id: 'prep-mth00044-2526-hk3-25hoh-i3',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: 'Khoảng tin cậy tỷ lệ & Kiểm định tỷ lệ 1 mẫu – 2 mẫu từ bảng định tính',
        relatedTopicId: 'MTH00044-c7-t2',
        coreFormulas: [
          {
            label: 'KTC tỷ lệ & Kiểm định tỷ lệ 1 mẫu',
            formula: String.raw`\text{CI}_{1-\alpha}(p) = \hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}, \qquad z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}`,
            condition: String.raw`Kiểm tra $n\hat{p} \ge 5,\; n(1-\hat{p}) \ge 5$. Lưu ý KTC dùng $\hat{p}$, còn kiểm định 1 mẫu dùng $p_0$ dưới dấu căn.`,
          },
          {
            label: 'Kiểm định hai phía so sánh 2 tỷ lệ độc lập',
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}`,
            condition: String.raw`Bác bỏ $H_0: p_1 = p_2$ khi $|z_0| > z_{1-\alpha/2}$.`,
          },
        ],
        quickMethod: String.raw`Từ bảng kết quả kiểm nghiệm, trích đúng số lô đạt chuẩn $x_1, x_2$ trên tổng số lô $n_1, n_2$ (không lấy nhầm số lô không đạt). Thực hiện tuần tự: KTC cho nhóm thứ nhất $\to$ kiểm định 1 phía phải ($z_{1-\alpha}$) $\to$ kiểm định 2 phía so sánh hai nhóm (tỷ lệ gộp $\hat{p}$ và ngưỡng $z_{1-\alpha/2}$).`,
        pitfall: String.raw`Thay nhầm $\hat{p}$ vào mẫu số kiểm định 1 tỷ lệ thay vì $p_0$, hoặc quên tính tỷ lệ gộp $\hat{p} = (x_1+x_2)/(n_1+n_2)$ khi so sánh 2 quy trình có cỡ mẫu khác nhau.`,
      },
      {
        id: 'prep-mth00044-2526-hk3-25hoh-i4',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ dữ liệu thô, giải thích $\hat{\beta}_1$, nội suy & $R^2$`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: String.raw`Ước lượng OLS đường chuẩn $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$`,
            formula: String.raw`\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}`,
            condition: String.raw`Giữ nguyên phân số hoặc tối đa chữ số của $\hat{\beta}_1$ khi tính $\hat{\beta}_0$ và dự báo $\hat{y}(x_0)$.`,
          },
          {
            label: String.raw`Hệ số xác định $R^2$`,
            formula: String.raw`R^2 = \frac{S_{xy}^2}{S_{xx}\,S_{yy}} = \frac{SSR}{SST}, \qquad S_{yy} = \sum y_i^2 - n\bar{y}^2`,
            condition: String.raw`Diễn giải: $100 R^2\%$ sự biến thiên của biến đáp ứng $y$ được giải thích bởi quan hệ tuyến tính với $x$.`,
          },
        ],
        quickMethod: String.raw`Nhập cẩn thận toàn bộ $n$ cặp $(x_i, y_i)$ vào chế độ thống kê 2 biến trên máy tính (chú ý các điểm đo lặp lại có cùng giá trị $x$ nhưng $y$ khác nhau). Đối chiếu đủ $n$ cặp, tính các tổng bình phương, viết phương trình đường chuẩn, nêu ý nghĩa $\hat{\beta}_1$ kèm đơn vị đo, thế $x_0$ dự báo rồi tính và diễn giải $R^2$.`,
        pitfall: String.raw`Bỏ sót một cặp quan sát trùng giá trị $x$ khi nhập bảng dữ liệu thô, hoặc làm tròn $\hat{\beta}_1$ quá sớm trước khi tính $\hat{\beta}_0$ và dự báo.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1 đã biết $\sigma$ tổng thể $\implies$ dùng phân phối Chuẩn tắc $Z$ cho trọn bộ ý (a)–(d).`,
      String.raw`Phân biệt ngưỡng tới hạn một phía $z_{1-\alpha}$ với hai phía $z_{1-\alpha/2}$ cho cùng mức $\alpha$ ở Câu 1 và Câu 2.`,
      String.raw`Kiểm tra mẫu số kiểm định tỷ lệ 1 mẫu dùng $p_0(1-p_0)$ và 2 mẫu dùng tỷ lệ gộp $\hat{p}(1-\hat{p})$.`,
      String.raw`Ở Câu 3, kiểm tra lại số cặp $n$ đã nhập trên máy tính (đặc biệt các cột có cùng hoành độ $x$) và làm tròn kết quả cuối $4$ chữ số thập phân.`,
    ],
  },

  // =========================================================================
  // 6. CK1 2024–2025 (Ca 2 · 4 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2425-hk1-ca2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề tự luận 4 câu cân bằng Xác suất & Thống kê (90 phút, không tài liệu): phân phối trung bình mẫu $\bar{X}_n$ & xấp xỉ Nhị thức, quy đổi dung sai KTC tỷ lệ không cần biết cỡ mẫu $n$, kiểm định Student-$t$ 1 mẫu & Pooled $t$-test 2 mẫu, và hồi quy tuyến tính từ dữ liệu thô.`,
    items: [
      {
        id: 'prep-mth00044-2425-hk1-ca2-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Phân phối trung bình mẫu $\bar{X}_n$ & Xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Phân phối của trung bình mẫu $\bar{X}_n$ từ tổng thể chuẩn`,
            formula: String.raw`X \sim \mathcal{N}(\mu;\; \sigma^2) \implies \bar{X}_n \sim \mathcal{N}\!\left(\mu;\; \frac{\sigma^2}{n}\right), \qquad Z = \frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} \sim \mathcal{N}(0;\; 1)`,
            condition: String.raw`Khoảng đối xứng quanh $\mu$: $P(-z < Z < z) = 2\Phi(z) - 1$.`,
          },
          {
            label: String.raw`Xấp xỉ Chuẩn có hiệu chỉnh liên tục cho biến cố $Y \ge a$`,
            formula: String.raw`Y \sim B(N;\; p) \implies P(Y \ge a) \approx 1 - \Phi\!\left(\frac{a - 0.5 - Np}{\sqrt{Np(1-p)}}\right)`,
            condition: String.raw`Trước hết tính xác suất đơn $p = P(X < x_0)$ từ phân phối Chuẩn gốc; kiểm tra $Np \ge 5$ và $N(1-p) \ge 5$.`,
          },
        ],
        quickMethod: String.raw`Ở ý (a), luôn tính sai số chuẩn $\sigma_{\bar{X}} = \sigma/\sqrt{n}$ trước khi chuẩn hóa. Ở ý (b), giải theo $2$ tầng: tầng $1$ tìm xác suất $p$ cho $1$ cá thể, tầng $2$ đặt $Y \sim B(N;\; p)$ và áp dụng hiệu chỉnh liên tục lùi xuống $a - 0.5$ cho biến cố "ít nhất $a$" ($Y \ge a$).`,
        pitfall: String.raw`Quên chia $\sigma$ cho $\sqrt{n}$ khi chuẩn hóa $\bar{X}_n$, hoặc hiệu chỉnh nhầm $Y \ge a$ thành $a + 0.5$ thay vì $a - 0.5$.`,
      },
      {
        id: 'prep-mth00044-2425-hk1-ca2-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: String.raw`Quy đổi dung sai KTC tỷ lệ không cần biết $n$ & Tìm cỡ mẫu tối thiểu`,
        relatedTopicId: 'MTH00044-c5-t4',
        coreFormulas: [
          {
            label: String.raw`Quy đổi dung sai $\varepsilon$ giữa hai độ tin cậy $1 - \alpha_1 \to 1 - \alpha_2$`,
            formula: String.raw`\widehat{SE} = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}} = \frac{\varepsilon_1}{z_{1-\alpha_1/2}} \implies \varepsilon_2 = \varepsilon_1 \cdot \frac{z_{1-\alpha_2/2}}{z_{1-\alpha_1/2}}`,
            condition: String.raw`Vì $\widehat{SE}$ không đổi trên cùng một mẫu, lập tỷ số hai phân vị $z$ giúp tìm ngay KTC mới $\hat{p} \pm \varepsilon_2$ mà không cần biết $n$.`,
          },
          {
            label: String.raw`Cỡ mẫu tối thiểu cho độ tin cậy mới $1 - \alpha_2$`,
            formula: String.raw`n \ge \left(\frac{z_{1-\alpha_2/2}}{\varepsilon^*}\right)^2 \hat{p}(1 - \hat{p})`,
            condition: String.raw`Vì đề đã cho ước lượng mẫu $\hat{p}$, dùng $\hat{p}(1-\hat{p})$ và làm tròn lên $n_{\min} = \lceil \cdot \rceil$.`,
          },
        ],
        quickMethod: String.raw`Không bị lúng túng khi đề không ghi cỡ mẫu $n$: rút $\widehat{SE} = \varepsilon_1 / z_{1-\alpha_1/2}$, nhân với $z_{1-\alpha_2/2}$ để lập KTC mới ở ý (a). Sang ý (b), thế đúng phân vị $z_{1-\alpha_2/2}$ của độ tin cậy mới cùng $\hat{p}(1-\hat{p})$ để tìm $n_{\min}$.`,
        pitfall: String.raw`Tưởng đề thiếu dữ kiện $n$ ở ý (a), hoặc quên nhân thừa số $\hat{p}(1-\hat{p})$ ở công thức cỡ mẫu ý (b).`,
      },
      {
        id: 'prep-mth00044-2425-hk1-ca2-i3',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: 'Kiểm định Student-t một mẫu & Pooled t-test hai mẫu nhỏ (phương sai bằng nhau)',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định Student-$t$ một mẫu (một phía phải)`,
            formula: String.raw`t_0 = \frac{\bar{x}_1 - \mu_0}{s_1 / \sqrt{n_1}} \sim T(n_1 - 1), \qquad W_\alpha = \left(t_{1-\alpha}^{n_1 - 1};\; +\infty\right)`,
            condition: String.raw`Tổng thể chuẩn, cỡ mẫu nhỏ $n_1 \le 30$, chưa biết $\sigma_1$ (chỉ có $s_1$).`,
          },
          {
            label: String.raw`Kiểm định Pooled Student-$t$ hai mẫu nhỏ ($\sigma_1^2 = \sigma_2^2$)`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_2 - \bar{x}_1}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Với đối thuyết một phía trái $H_1: \mu_2 < \mu_1$, miền bác bỏ là $t_0 < -t_{1-\alpha}^{n_1 + n_2 - 2}$.`,
          },
        ],
        quickMethod: String.raw`Xác định rõ hai bậc tự do khác nhau: $df_a = n_1 - 1$ ở ý (a) và $df_b = n_1 + n_2 - 2$ ở ý (b). Cả hai ý đều là kiểm định một phía nên đều tra cột $1 - \alpha$ trên bảng Student Trang 91.`,
        pitfall: String.raw`Tra nhầm cột hai phía $1 - \alpha/2$ cho bài toán một phía, hoặc tính nhầm $s_p = (s_1 + s_2)/2$ (quên bình phương $s_1, s_2$ và trọng số bậc tự do $n_i - 1$).`,
      },
      {
        id: 'prep-mth00044-2425-hk1-ca2-i4',
        questionRefs: 'Câu 4 (a–b)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ bảng thực nghiệm, diễn giải $\hat{\beta}_1$ & dự đoán điểm`,
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: String.raw`Công thức OLS cho đường thẳng $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Dự đoán tại $x_0$ trong miền quan sát: $\hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0$.`,
          },
        ],
        quickMethod: String.raw`Dùng chế độ thống kê 2 biến nhập cẩn thận từng cặp $(x_i, y_i)$ (chú ý các số thập phân ở $x_i$), lấy $4$ tổng $\sum x_i, \sum y_i, \sum x_i^2, \sum x_i y_i$ rồi tính $S_{xx}, S_{xy}, \hat{\beta}_1, \hat{\beta}_0$. Khi giải thích $\hat{\beta}_1$, ghi đầy đủ đơn vị của cả $x$ và $y$.`,
        pitfall: String.raw`Nhập nhầm ngược $x$ và $y$ vào máy tính hoặc thiếu đơn vị đo của $x, y$ khi giải thích ý nghĩa hệ số góc $\hat{\beta}_1$.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1(a) dùng $\sigma_{\bar{X}} = \sigma/\sqrt{n}$; Câu 1(b) hiệu chỉnh liên tục $Y \ge a \to a - 0.5$.`,
      String.raw`Câu 2(a) dùng tỷ số phân vị $\varepsilon_2 = \varepsilon_1 \cdot (z_{1-\alpha_2/2}/z_{1-\alpha_1/2})$, không cần biết $n$.`,
      String.raw`Câu 3 dùng cột một phía $1 - \alpha$ trên bảng Student cho cả hai ý, với $df = n_1 - 1$ ở ý (a) và $df = n_1 + n_2 - 2$ ở ý (b).`,
      String.raw`Câu 4 đối chiếu lại số cặp $(x_i, y_i)$ đã nhập trước khi tính $\hat{\beta}_1, \hat{\beta}_0$ và làm tròn $4$ chữ số thập phân.`,
    ],
  },

  // =========================================================================
  // 7. CK3 2024–2025 (CLC · 3 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2425-hk3-clc',
    subjectCode: 'MTH00044',
    estimatedMinutes: 7,
    summary: String.raw`Đề tự luận 3 câu chuẩn thống kê ứng dụng (90 phút, không tài liệu) với các mức tin cậy và mức ý nghĩa không quen thuộc: dữ liệu thô & suy diễn kỳ vọng 1–2 mẫu biết $\sigma$, KTC & kiểm định 1–2 tỷ lệ, và hồi quy tuyến tính kèm $R^2$ từ các tổng thống kê.`,
    items: [
      {
        id: 'prep-mth00044-2425-hk3-clc-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Trung bình mẫu từ dữ liệu thô, KTC kỳ vọng & Cỡ mẫu tối thiểu (biết $\sigma$)`,
        relatedTopicId: 'MTH00044-c5-t2',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy $(1-\alpha)$ & Cỡ mẫu tối thiểu khi biết $\sigma$`,
            formula: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i, \qquad \text{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}, \qquad n \ge \left(\frac{z_{1-\alpha/2}\,\sigma}{\varepsilon^*}\right)^2`,
            condition: String.raw`Tổng thể chuẩn và biết độ lệch chuẩn tổng thể $\sigma$ cho phép dùng chuẩn tắc $Z$ ngay cả khi $n \le 30$; luôn làm tròn lên $n_{\min} = \lceil \cdot \rceil$.`,
          },
        ],
        quickMethod: String.raw`Cộng cẩn thận hai dãy dữ liệu thô để lấy chính xác $\bar{x}_A, \bar{x}_B$ (bấm lại $2$ lần để tránh sai dây chuyền cả 4 ý). Tính đúng chỉ số $1 - \alpha/2$ cho mức tin cậy đề cho rồi tra ngược bảng $\Phi(z)$.`,
        pitfall: String.raw`Tốn thời gian tính $s_A, s_B$ rồi áp nhầm Student-$t$ mặc dù đề đã cho sẵn độ lệch chuẩn tổng thể $\sigma$ của cả hai khu vực.`,
      },
      {
        id: 'prep-mth00044-2425-hk3-clc-i2',
        questionRefs: 'Câu 1 (c–d)',
        topicTitle: String.raw`Kiểm định $Z$ cho 1 kỳ vọng (1 phía) & So sánh 2 kỳ vọng (2 phía) khi biết $\sigma$`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Thống kê kiểm định $Z$ một mẫu & hai mẫu biết $\sigma$`,
            formula: String.raw`z_{0,\,(1)} = \frac{\bar{x}_1 - \mu_0}{\sigma / \sqrt{n_1}}, \qquad z_{0,\,(2)} = \frac{\bar{x}_1 - \bar{x}_2}{\sigma\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}}`,
            condition: String.raw`Một phía phải ($H_1: \mu_1 > \mu_0$) so với $z_{1-\alpha}$; hai phía ($H_1: \mu_1 \neq \mu_2$) so với $z_{1-\alpha/2}$.`,
          },
        ],
        quickMethod: String.raw`Ghi tách bạch hai phân vị ở cùng mức $\alpha$: $z_{1-\alpha}$ cho ý kiểm định một phía (c) và $z_{1-\alpha/2}$ cho ý kiểm định hai phía (d) (trùng phân vị đã dùng ở KTC câu a).`,
        pitfall: String.raw`Trộn lẫn hai phân vị $z_{1-\alpha}$ và $z_{1-\alpha/2}$ khi cả câu (a), (c), (d) dùng cùng một mức $\alpha$ phi tiêu chuẩn.`,
      },
      {
        id: 'prep-mth00044-2425-hk3-clc-i3',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: 'KTC tỷ lệ & Kiểm định tỷ lệ 1 mẫu – 2 mẫu ở mức ý nghĩa phi tiêu chuẩn',
        relatedTopicId: 'MTH00044-c7-t2',
        coreFormulas: [
          {
            label: 'KTC tỷ lệ & Kiểm định tỷ lệ 1 mẫu',
            formula: String.raw`\text{CI}_{1-\alpha}(p_1) = \hat{p}_1 \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}_1(1-\hat{p}_1)}{n_1}}, \qquad z_0 = \frac{\hat{p}_1 - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n_1}}}`,
            condition: String.raw`Giữ nguyên phân số $\hat{p}_1 = x_1/n_1$ trong các phép tính trung gian để tránh sai số làm tròn.`,
          },
          {
            label: 'So sánh 2 tỷ lệ độc lập (hai phía)',
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}`,
            condition: String.raw`Miền bác bỏ hai phía là $|z_0| > z_{1-\alpha/2}$ (không phải $z_{1-\alpha}$).`,
          },
        ],
        quickMethod: String.raw`Lưu các phân số $\hat{p}_1, \hat{p}_2$ và tỷ lệ gộp $\hat{p}$ ở dạng chính xác trên máy tính. Chú ý kiểm tra kỹ giá trị $|z_0|$ ở câu so sánh hai tỷ lệ phải so sánh với ngưỡng hai phía $z_{1-\alpha/2}$ thay vì ngưỡng một phía $z_{1-\alpha}$.`,
        pitfall: String.raw`Dùng nhầm ngưỡng một phía $z_{1-\alpha}$ (hoặc mốc $z_{0.975}$ của $\alpha = 5\%$) cho bài kiểm định hai phía ở mức $\alpha$ đề cho.`,
      },
      {
        id: 'prep-mth00044-2425-hk3-clc-i4',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ các tổng thống kê, dự báo & Hệ số xác định $R^2$`,
        relatedTopicId: 'MTH00044-c8-t2',
        coreFormulas: [
          {
            label: String.raw`Hệ số hồi quy OLS từ $5$ tổng cho sẵn`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \quad S_{yy} = \sum y_i^2 - n\bar{y}^2, \quad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \quad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \quad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Đặt $\bar{x} = \frac{1}{n}\sum x_i$, $\bar{y} = \frac{1}{n}\sum y_i$; giữ phân số gọn khi tính $\hat{y}(x_0)$.`,
          },
          {
            label: String.raw`Hệ số xác định $R^2$`,
            formula: String.raw`R^2 = \frac{SSR}{SST} = \frac{S_{xy}^2}{S_{xx}\,S_{yy}} \in [0;\; 1]`,
            condition: String.raw`Không nhầm $R^2$ với hệ số tương quan $r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$; diễn giải theo tỷ lệ phần trăm biến thiên của $y$ được giải thích bởi $x$.`,
          },
        ],
        quickMethod: String.raw`Tính trước $\bar{x}, \bar{y}$ rồi lắp vào $S_{xx}, S_{yy}, S_{xy}$, viết $\hat{\beta}_1, \hat{\beta}_0$ ở dạng phân số tối giản trước khi làm tròn $4$ chữ số. Giải thích $\hat{\beta}_1$ kèm đơn vị đo, dự báo tại $x_0$, rồi tính $R^2$ và nêu cả phần biến thiên giải thích được ($100R^2\%$) lẫn phần còn lại ($100(1-R^2)\%$).`,
        pitfall: String.raw`Quên nhân $n$ trong $S_{xx} = \sum x_i^2 - n\bar{x}^2$, hoặc tính nhầm $r = S_{xy}/\sqrt{S_{xx}S_{yy}}$ rồi ghi thành $R^2$.`,
      },
    ],
    examChecklist: [
      String.raw`Kiểm tra lại tổng các dãy số liệu thô ở Câu 1 hai lần trước khi lập KTC và kiểm định.`,
      String.raw`Phân biệt rõ phân vị một phía $z_{1-\alpha}$ và hai phía $z_{1-\alpha/2}$ ở cả Câu 1 và Câu 2.`,
      String.raw`Giữ nguyên dạng phân số cho $\hat{p}_1, \hat{p}_2, \hat{p}$ (Câu 2) và $\hat{\beta}_1, \hat{\beta}_0$ (Câu 3) suốt các bước trung gian.`,
      String.raw`Ở Câu 3(c), chắc chắn đã bình phương tử số (không lấy căn mẫu số) khi tính $R^2 = S_{xy}^2/(S_{xx}S_{yy})$.`,
    ],
  },

  // =========================================================================
  // 8. CK1 2023–2024 (Hệ Chính quy · 4 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2324-hk1-cq',
    subjectCode: 'MTH00044',
    estimatedMinutes: 9,
    summary: String.raw`Đề tự luận 4 câu đầy đủ độ khó (90 phút, không tài liệu): bảng phân lớp lọc nhóm con (KTC & kiểm định), kiểm định Welch $t$-test có hiệu giả thuyết $D_0 \neq 0$ & so sánh 2 tỷ lệ có $p$-giá trị, hồi quy tuyến tính kèm $R^2, r$, và bài toán ngược Chuẩn – Nhị thức tìm $n$.`,
    items: [
      {
        id: 'prep-mth00044-2324-hk1-cq-i1',
        questionRefs: 'Câu 1 (a–c)',
        topicTitle: 'Bảng phân lớp, lọc nhóm con, KTC trung bình mẫu lớn & Kiểm định tỷ lệ',
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Đặc trưng mẫu từ bảng phân lớp & KTC mẫu lớn ($n > 30$)`,
            formula: String.raw`x_i = \frac{a_i + b_i}{2}, \quad \bar{x} = \frac{1}{n}\sum n_i x_i, \quad s^2 = \frac{\sum n_i x_i^2 - n\bar{x}^2}{n - 1}, \quad \text{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{s}{\sqrt{n}}`,
            condition: String.raw`Với dữ liệu ghép lớp $[a_i; b_i]$, thay mỗi lớp bằng tâm lớp $x_i$; khi $n > 30$, dùng chuẩn tắc $z_{1-\alpha/2}$.`,
          },
          {
            label: 'Kiểm định tỷ lệ một phía phải trên toàn mẫu',
            formula: String.raw`z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}, \qquad W_\alpha = (z_{1-\alpha};\; +\infty)`,
            condition: String.raw`Cộng tổng tần số các cột thỏa điều kiện ngưỡng (chú ý dấu $\ge$) chia cho tổng cỡ mẫu $n$.`,
          },
        ],
        quickMethod: String.raw`Cộng tổng tần số toàn bảng $n$ trước tiên. Khi gặp yêu cầu ước lượng trên **nhóm con thỏa điều kiện** (ví dụ biến thứ nhất vượt một mốc), lập bảng con chỉ gồm các cột thỏa điều kiện rồi tính lại riêng $n_1$, trung bình mẫu con và độ lệch chuẩn mẫu con (chia $n_1 - 1$) trước khi lập KTC.`,
        pitfall: String.raw`Quên lọc nhóm con ở ý (b) mà tính trên toàn bộ $n$ phần tử, hoặc dùng mẫu số $n$ thay vì $n - 1$ khi tính phương sai mẫu hiệu chỉnh.`,
      },
      {
        id: 'prep-mth00044-2324-hk1-cq-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: String.raw`Kiểm định Welch t-test (phương sai khác nhau, $D_0 \neq 0$) & So sánh 2 tỷ lệ kèm $p$-giá trị`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Thống kê Welch $t_0$ với hiệu giả thuyết $D_0 \neq 0$ & Bậc tự do Welch`,
            formula: String.raw`t_0 = \frac{(\bar{x}_1 - \bar{x}_2) - D_0}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}, \qquad df = \frac{\left(\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}\right)^2}{\dfrac{(s_1^2/n_1)^2}{n_1 - 1} + \dfrac{(s_2^2/n_2)^2}{n_2 - 1}}`,
            condition: String.raw`Dùng khi hai mẫu nhỏ độc lập, chuẩn và giả sử $\sigma_1^2 \neq \sigma_2^2$; làm tròn xuống bậc tự do $\lfloor df \rfloor$ khi tra bảng Student.`,
          },
          {
            label: String.raw`So sánh 2 tỷ lệ độc lập & $p$-giá trị`,
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{k_1 + k_2}{n_1 + n_2}`,
            condition: String.raw`Tính $p\text{-value} = 2[1 - \Phi(|z_0|)]$ (hai phía) hoặc $1 - \Phi(z_0)$ (một phía phải) khớp đúng với đối thuyết $H_1$ đã đặt.`,
          },
        ],
        quickMethod: String.raw`Đếm thật chính xác cỡ mẫu $n_1, n_2$ của hai dãy số liệu thô, bấm máy lấy $(\bar{x}_1, s_1)$ và $(\bar{x}_2, s_2)$. Đọc kỹ cụm từ "phương sai hai tổng thể khác nhau" để chọn **Welch $t$** (tuyệt đối không gộp $s_p^2$), và nhớ trừ mốc chênh lệch $D_0$ trên tử số. Ở ý (b), rà kỹ từng giá trị để đếm số phần tử đạt ngưỡng "ít nhất" ($\ge c$).`,
        pitfall: String.raw`Dùng nhầm phương sai gộp $s_p^2$ dù đề giả sử $\sigma_1^2 \neq \sigma_2^2$, quên trừ $D_0$ trên tử số của $t_0$, hoặc đếm nhầm giá trị nhỏ hơn sát ngưỡng vào nhóm đạt chuẩn.`,
      },
      {
        id: 'prep-mth00044-2324-hk1-cq-i3',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ 5 tổng, $R^2$ & xác định đúng dấu hệ số tương quan $r$`,
        relatedTopicId: 'MTH00044-c8-t5',
        coreFormulas: [
          {
            label: 'Ước lượng OLS & Dự đoán điểm',
            formula: String.raw`\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad \hat{y}(x_0) = \hat{\beta}_0 + \hat{\beta}_1 x_0`,
            condition: String.raw`Kiểm tra kỹ đơn vị đo của biến $X$: nếu dữ liệu $X$ đã tính theo đơn vị phần trăm thì nhập trực tiếp giá trị $x_0$ theo đơn vị đó, không chia cho $100$.`,
          },
          {
            label: String.raw`Quan hệ giữa $R^2$ và hệ số tương quan mẫu $r$`,
            formula: String.raw`R^2 = \frac{S_{xy}^2}{S_{xx}\,S_{yy}}, \qquad r = \operatorname{sgn}(\hat{\beta}_1)\sqrt{R^2} = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}`,
            condition: String.raw`Luôn đối chiếu dấu của $S_{xy}$ và $\hat{\beta}_1$: chọn $r = +\sqrt{R^2}$ khi $\hat{\beta}_1 > 0$ và $r = -\sqrt{R^2}$ khi $\hat{\beta}_1 < 0$.`,
          },
        ],
        quickMethod: String.raw`Tính $S_{xx}, S_{yy}, S_{xy}$ từ các tổng cho sẵn và kiểm tra kỹ dấu của $S_{xy}$. Khi tính $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$, giữ đủ chữ số trung gian và cẩn thận quy tắc dấu. Sau khi tính $R^2$, suy ra $r$ cùng dấu với $S_{xy}$ (và $\hat{\beta}_1$).`,
        pitfall: String.raw`Quên đối chiếu dấu khi khai căn $r = \operatorname{sgn}(\hat{\beta}_1)\sqrt{R^2}$ ($r$ luôn cùng dấu với $S_{xy}$ và $\hat{\beta}_1$), hoặc đổi nhầm $x_0$ từ phần trăm sang số thập phân ($x_0/100$) làm sai kết quả dự báo.`,
      },
      {
        id: 'prep-mth00044-2324-hk1-cq-i4',
        questionRefs: 'Câu 4 (a–c)',
        topicTitle: String.raw`Bài toán ngược Phân phối Chuẩn, Nhị thức & Giải ngược cỡ mẫu $n$`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Tìm $\sigma$ từ phân vị trái & Xác suất Nhị thức chính xác`,
            formula: String.raw`\Phi\!\left(\frac{x_0 - \mu}{\sigma}\right) = \gamma \implies \sigma = \frac{x_0 - \mu}{z_\gamma}, \qquad P(Y < k) = \sum_{j=0}^{k-1}\binom{n}{j}p^j(1-p)^{n-j}`,
            condition: String.raw`Ở ý (b), dùng trực tiếp xác suất $p$ đã cho ở đề bài (không cần phụ thuộc giá trị làm tròn của $\sigma$ ở ý a).`,
          },
          {
            label: String.raw`Giải ngược cỡ mẫu $n$ qua xấp xỉ Chuẩn có hiệu chỉnh liên tục`,
            formula: String.raw`P(W < m) = P(W \le m - 1) \approx \Phi\!\left(\frac{m - 0.5 - np}{\sqrt{np(1-p)}}\right) = \gamma \implies \frac{m - 0.5 - np}{\sqrt{np(1-p)}} = z_\gamma`,
            condition: String.raw`Đặt ẩn phụ $u = \sqrt{n} > 0$ đưa về phương trình bậc hai $p u^2 + z_\gamma\sqrt{p(1-p)}\,u - (m - 0.5) = 0$; kiểm tra điều kiện chặn dưới của $n$ và chọn số nguyên thích hợp.`,
          },
        ],
        quickMethod: String.raw`Chuyển bất đẳng thức nghiêm ngặt $W < m$ thành $W \le m - 1$ rồi cộng $+0.5$ thành $m - 0.5$. Khi xác suất đề cho $\gamma < 0.5$, tính $1 - \gamma > 0.5$, tra ngược bảng $\Phi(z)$ lấy $z_{1-\gamma}$ và đặt $z_\gamma = -z_{1-\gamma} < 0$. Giải phương trình bậc hai theo $u = \sqrt{n} > 0$ rồi bình phương ra $n$.`,
        pitfall: String.raw`Hiệu chỉnh nhầm thành $m + 0.5$ cho biến cố "ít hơn $m$", hoặc quên dấu âm ở $z_\gamma$ khi $\gamma < 0.5$ khiến nghiệm $n$ vi phạm điều kiện bài toán.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1(b): lọc đúng các cột thỏa điều kiện lọc trước khi tính lại $n_1, \bar{y}_1, s_{Y_1}$.`,
      String.raw`Câu 2(a): dùng **Welch $t$-test** (phương sai khác nhau), nhớ trừ $D_0$ trên tử số và làm tròn xuống $\lfloor df \rfloor$.`,
      String.raw`Câu 3(c): kiểm tra dấu của $S_{xy}$ và $\hat{\beta}_1$ để chọn đúng dấu $\pm$ cho hệ số tương quan $r$.`,
      String.raw`Câu 4(c): chuyển $W < m \to m - 0.5$, chú ý dấu âm của $z_\gamma$ khi $\gamma < 0.5$, rồi đặt $u = \sqrt{n} > 0$.`,
    ],
  },

  // =========================================================================
  // 9. CK2 2023–2024 (03/05/2024 · 3 câu tự luận · Bảng tần số 2 chiều)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2324-hk2-0305',
    subjectCode: 'MTH00044',
    estimatedMinutes: 9,
    summary: String.raw`Đề tự luận 3 câu (90 phút, được mang 1 tờ công thức A4) với trọng tâm lớn ở Câu 2 về bảng tần số kết hợp 2 chiều $(X, Y)$ (đặc trưng mẫu, KTC, cỡ mẫu, kiểm định 1 mẫu & hồi quy $Y$ theo $X$), kẹp giữa Câu 1 (Chuẩn – Nhị thức – $\bar{X}_n$) và Câu 3 (so sánh 2 kỳ vọng biết $\sigma_1, \sigma_2$).`,
    items: [
      {
        id: 'prep-mth00044-2324-hk2-0305-i1',
        questionRefs: 'Câu 1 (a–c)',
        topicTitle: String.raw`Phân phối Chuẩn, Xấp xỉ Nhị thức có hiệu chỉnh & Phân phối trung bình mẫu $\bar{X}_n$`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Chuẩn hóa biến đơn $X$ & Trung bình mẫu $\bar{X}_n$`,
            formula: String.raw`P(X > x_0) = 1 - \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right), \qquad P(a \le \bar{X}_n \le b) = \Phi\!\left(\frac{b - \mu}{\sigma/\sqrt{n}}\right) - \Phi\!\left(\frac{a - \mu}{\sigma/\sqrt{n}}\right)`,
            condition: String.raw`Nên quy đổi về cùng một thang đơn vị gọn (ví dụ rút gọn bội số $10^6$) để tránh bấm sót chữ số $0$.`,
          },
          {
            label: String.raw`Xấp xỉ Chuẩn có hiệu chỉnh liên tục cho đoạn $[a;\; b]$ của $Y \sim B(N, p)$`,
            formula: String.raw`P(a \le Y \le b) \approx \Phi\!\left(\frac{b + 0.5 - Np}{\sqrt{Np(1-p)}}\right) - \Phi\!\left(\frac{a - 0.5 - Np}{\sqrt{Np(1-p)}}\right)`,
            condition: String.raw`Hợp lệ khi $Np \ge 5$ và $N(1-p) \ge 5$; cận dưới trừ $0.5$, cận trên cộng $0.5$.`,
          },
        ],
        quickMethod: String.raw`Quy đổi về cùng một đơn vị gọn ngay từ dòng đầu. Ý (a) tìm $p$ cho $1$ cá thể; ý (b) lắp $p$ vào Nhị thức $B(N, p)$ và xấp xỉ Chuẩn trên $[a - 0.5;\; b + 0.5]$; ý (c) dùng sai số chuẩn $\sigma_{\bar{X}} = \sigma/\sqrt{n}$ cho trung bình mẫu.`,
        pitfall: String.raw`Quên hiệu chỉnh liên tục (hoặc cộng/trừ $0.5$ ngược chiều) ở ý (b), và dùng nhầm $\sigma$ thay vì $\sigma/\sqrt{n}$ ở ý (c).`,
      },
      {
        id: 'prep-mth00044-2324-hk2-0305-i2',
        questionRefs: 'Câu 2 (a–e)',
        topicTitle: 'Phân phối biên từ bảng 2 chiều, Đặc trưng mẫu, KTC, Cỡ mẫu & Kiểm định 1 mẫu',
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: String.raw`Phân phối biên & Đặc trưng mẫu từ bảng tần số 2 chiều ($n_{ij}$)`,
            formula: String.raw`n_i = \sum_j n_{ij}, \quad m_j = \sum_i n_{ij}, \quad n = \sum_i n_i = \sum_j m_j, \quad s_X^2 = \frac{\sum n_i x_i^2 - n\bar{x}^2}{n - 1}`,
            condition: String.raw`Nếu biến $X$ chia theo khoảng lớp $[a_i; b_i]$, lấy tâm lớp $x_i = (a_i + b_i)/2$; tương tự tính $\bar{y}, s_Y$ theo tần số biên cột $m_j$.`,
          },
          {
            label: String.raw`KTC trung bình, KTC tỷ lệ & Cỡ mẫu tối thiểu ($n > 30$)`,
            formula: String.raw`\text{CI}(\mu_X) = \bar{x} \pm z_{1-\alpha/2}\frac{s_X}{\sqrt{n}}, \quad \text{CI}(p) = \hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}, \quad n_{\min} = \left\lceil\left(\frac{z_{1-\alpha/2}\,s_X}{\varepsilon^*}\right)^2\right\rceil`,
            condition: String.raw`Cả KTC kỳ vọng mẫu lớn và KTC tỷ lệ đều dùng phân vị chuẩn $z_{1-\alpha/2}$; luôn làm tròn lên $n_{\min}$.`,
          },
          {
            label: String.raw`Kiểm định $Z$ một mẫu cho tỷ lệ & trung bình ($n > 30$)`,
            formula: String.raw`z_{0,\,p} = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}}, \qquad z_{0,\,\mu} = \frac{\bar{x} - \mu_0}{s_X / \sqrt{n}}`,
            condition: String.raw`Đặt $H_1$ theo đúng chiều ý kiến: một phía trái $W_\alpha = (-\infty;\; -z_{1-\alpha})$, một phía phải $W_\alpha = (z_{1-\alpha};\; +\infty)$, hai phía $W_\alpha = \{|z_0| > z_{1-\alpha/2}\}$.`,
          },
        ],
        quickMethod: String.raw`Kẻ thêm cột tổng hàng $n_i$ và hàng tổng cột $m_j$ ngay bên cạnh bảng 2 chiều; **chỉ đi tiếp khi tổng hàng bằng đúng tổng cột** ($= n$). Từ hai phân phối biên đó, tính trọn bộ $\bar{x}, s_X, \bar{y}, s_Y$ ở ý (a), rồi tái sử dụng xuyên suốt các ý (b)–(e).`,
        pitfall: String.raw`Cộng sót một ô tần số khi lập phân phối biên $n_i$ hoặc $m_j$ (làm sai dây chuyền toàn bộ các ý sau), hoặc dùng nhầm $\hat{p}$ thay cho $p_0$ dưới căn ở ý kiểm định tỷ lệ.`,
      },
      {
        id: 'prep-mth00044-2324-hk2-0305-i3',
        questionRefs: 'Câu 2 (f)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn $Y$ theo $X$ và $R^2$ từ bảng tần số kết hợp 2 chiều`,
        relatedTopicId: 'MTH00044-review-t3',
        coreFormulas: [
          {
            label: 'Tổng tích chéo 2 chiều & Các tổng bình phương',
            formula: String.raw`S_{xy} = \sum_{i,j} n_{ij} x_i y_j - n\bar{x}\bar{y}, \qquad S_{xx} = (n - 1)s_X^2, \qquad S_{yy} = (n - 1)s_Y^2`,
            condition: String.raw`Tận dụng ngay $S_{xx} = (n-1)s_X^2$ và $S_{yy} = (n-1)s_Y^2$ đã tính ở ý (a) để tiết kiệm thời gian và tránh bấm lại.`,
          },
          {
            label: String.raw`Phương trình hồi quy & Hệ số xác định $R^2$`,
            formula: String.raw`\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}, \qquad R^2 = \frac{S_{xy}^2}{S_{xx}\,S_{yy}}`,
            condition: String.raw`Nhận xét mô hình cần nêu chiều biến thiên ($\hat{\beta}_1$), tỷ lệ biến thiên giải thích được ($100 R^2\%$) và phần do yếu tố khác ($100(1 - R^2)\%$).`,
          },
        ],
        quickMethod: String.raw`Tính $\sum_{i,j} n_{ij} x_i y_j$ theo từng hàng: với mỗi hàng có tâm lớp $x_i$, đặt $x_i$ làm nhân tử chung nhân với tổng $\sum_j n_{ij} y_j$ của các ô khác không trên hàng đó, rồi cộng tất cả các hàng lại. Tự kiểm tra tổng các $n_{ij}$ đã nhân phải bằng đúng $n$.`,
        pitfall: String.raw`Bỏ sót một ô khác không trong bảng 2 chiều khi tính $\sum_{i,j} n_{ij} x_i y_j$, hoặc lấy nhầm $s_X^2$ thay cho $S_{xx} = (n-1)s_X^2$ khi tính $\hat{\beta}_1$.`,
      },
      {
        id: 'prep-mth00044-2324-hk2-0305-i4',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Kiểm định $Z$ hai phía so sánh 2 kỳ vọng mẫu nhỏ khi đã biết $\sigma_1, \sigma_2$`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Thống kê kiểm định $Z$ hai mẫu độc lập biết $\sigma_1, \sigma_2$`,
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}} \sim \mathcal{N}(0;\; 1), \qquad W_\alpha = \{z_0 : |z_0| > z_{1-\alpha/2}\}`,
            condition: String.raw`Áp dụng khi hai tổng thể phân phối chuẩn và biết trước $\sigma_1, \sigma_2$ (kể cả khi $n_1, n_2$ nhỏ và $\sigma_1 \neq \sigma_2$).`,
          },
        ],
        quickMethod: String.raw`Từ hai hàng dữ liệu thô, chỉ cần tính trung bình mẫu $\bar{x}_1, \bar{x}_2$ và cỡ mẫu $n_1, n_2$. Lắp thẳng $\sigma_1^2, \sigma_2^2$ đề cho vào mẫu số của $z_0$ và kiểm định hai phía $H_0: \mu_1 = \mu_2$ vs. $H_1: \mu_1 \neq \mu_2$.`,
        pitfall: String.raw`Thấy cỡ mẫu rất nhỏ rồi tự tính $s_1, s_2$ và áp dụng nhầm Welch $t$-test dù đề đã cho rõ hai độ lệch chuẩn tổng thể $\sigma_1, \sigma_2$.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 2 có trọng số lớn nhất đề: kiểm tra tổng hàng bằng đúng tổng cột ($= n$) trước khi làm tiếp mọi ý (a)–(f).`,
      String.raw`Ở Câu 2(f), nhóm nhân tử chung theo từng hàng $x_i\sum_j n_{ij}y_j$ và đếm tổng tần số các ô đã dùng phải khớp $n$.`,
      String.raw`Ở Câu 1, đổi đơn vị gọn, hiệu chỉnh liên tục $[a - 0.5;\; b + 0.5]$ cho Nhị thức và chia $\sqrt{n}$ cho $\bar{X}_n$.`,
      String.raw`Ở Câu 3, đề đã biết $\sigma_1, \sigma_2$ nên dùng kiểm định $Z$ hai phía, không dùng $t$-test.`,
    ],
  },

  // =========================================================================
  // 10. CK1 2022–2023 (Ca 1 · 5 câu tự luận · 5 trụ cột kinh điển · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2223-hk1-ca1',
    subjectCode: 'MTH00044',
    estimatedMinutes: 9,
    summary: String.raw`Đề tự luận 5 câu (90 phút, không tài liệu) phủ trọn 5 trụ cột kinh điển: Nhị thức & xấp xỉ Chuẩn, KTC–kiểm định kỳ vọng biết $\sigma$, KTC–kiểm định tỷ lệ 1 mẫu, so sánh 2 kỳ vọng mẫu lớn, và hồi quy tuyến tính từ bảng dữ liệu.`,
    items: [
      {
        id: 'prep-mth00044-2223-hk1-ca1-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: 'Phân phối Nhị thức chính xác & Xấp xỉ Chuẩn có hiệu chỉnh liên tục',
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Xác suất đuôi phải Nhị thức chính xác ($X \sim B(n, p)$)`,
            formula: String.raw`P(X \ge k_0) = \sum_{k=k_0}^{n} \binom{n}{k} p^k (1-p)^{n-k}`,
            condition: String.raw`Khi số số hạng ở đuôi ít, tính trực tiếp từng số hạng và giữ $6$ chữ số thập phân trước khi cộng.`,
          },
          {
            label: 'Xấp xỉ Nhị thức bằng Chuẩn (có hiệu chỉnh liên tục)',
            formula: String.raw`P(Y \ge a) \approx 1 - \Phi\!\left(\frac{a - 0.5 - np}{\sqrt{np(1-p)}}\right) = \Phi\!\left(\frac{np - (a - 0.5)}{\sqrt{np(1-p)}}\right)`,
            condition: String.raw`Kiểm tra điều kiện $np \ge 5$ và $n(1-p) \ge 5$; dùng tính đối xứng $\Phi(-z) = 1 - \Phi(z)$ khi tra bảng $\Phi(z)$ Trang 90.`,
          },
        ],
        quickMethod: String.raw`Ở ý (a), liệt kê đủ các giá trị từ $k_0$ đến $n$ rồi tính chính xác. Ở ý (b), kiểm tra điều kiện $np \ge 5,\; n(1-p) \ge 5$ để giải thích lý do chọn xấp xỉ Chuẩn (thay vì Poisson), rồi chuẩn hóa mốc $a - 0.5$. So sánh mốc $a$ với kỳ vọng $np$ để tự kiểm tra kết quả có hợp lý (gần $0$ hay gần $1$) hay không.`,
        pitfall: String.raw`Nhầm $\Phi(z)$ với $1 - \Phi(z) = \Phi(-z)$ khi tính $P(Y \ge a)$, hoặc quên trừ $0.5$ khi hiệu chỉnh liên tục.`,
      },
      {
        id: 'prep-mth00044-2223-hk1-ca1-i2',
        questionRefs: 'Câu 2 (a–b)',
        topicTitle: String.raw`KTC & Kiểm định hai phía cho kỳ vọng mẫu nhỏ khi đã biết $\sigma$`,
        relatedTopicId: 'MTH00044-c5-t2',
        coreFormulas: [
          {
            label: String.raw`KTC $(1-\alpha)$ & Kiểm định hai phía biết $\sigma$`,
            formula: String.raw`\text{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}, \qquad z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}, \qquad W_\alpha = \{|z_0| > z_{1-\alpha/2}\}`,
            condition: String.raw`Tổng thể chuẩn và đã biết độ lệch chuẩn tổng thể $\sigma$ $\implies$ luôn dùng chuẩn tắc $Z$ dù $n \le 30$.`,
          },
        ],
        quickMethod: String.raw`Nhận diện cụm từ "yêu cầu trung bình **là** $\mu_0$" (không thiên về lớn hơn hay nhỏ hơn) $\implies$ đặt kiểm định **hai phía** $H_0: \mu = \mu_0$ vs. $H_1: \mu \neq \mu_0$ và tra $z_{1-\alpha/2}$ cho mức $\alpha$ ở ý (b).`,
        pitfall: String.raw`Dùng nhầm Student-$t$ khi $n < 30$ dù đề đã cho $\sigma$, hoặc đặt nhầm kiểm định một phía ở ý (b).`,
      },
      {
        id: 'prep-mth00044-2223-hk1-ca1-i3',
        questionRefs: 'Câu 3 (a–b)',
        topicTitle: String.raw`KTC tỷ lệ & Kiểm định tỷ lệ 1 mẫu một phía trái (phân biệt $\hat{p}$ vs $p_0$)`,
        relatedTopicId: 'MTH00044-c7-t2',
        coreFormulas: [
          {
            label: String.raw`Khoảng tin cậy tỷ lệ $p$ (dùng $\hat{p}$)`,
            formula: String.raw`\text{CI}_{1-\alpha}(p) = \hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}`,
            condition: String.raw`Ước lượng khoảng không có giá trị giả thuyết $p_0$ nên dùng $\hat{p}(1-\hat{p})$ dưới dấu căn.`,
          },
          {
            label: String.raw`Kiểm định tỷ lệ 1 mẫu một phía trái (dùng $p_0$)`,
            formula: String.raw`H_0: p \ge p_0 \quad \text{vs.} \quad H_1: p < p_0, \qquad z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}, \qquad W_\alpha = (-\infty;\; -z_{1-\alpha})`,
            condition: String.raw`Kiểm tra điều kiện mẫu lớn dưới $H_0$: $np_0 \ge 5$ và $n(1-p_0) \ge 5$.`,
          },
        ],
        quickMethod: String.raw`Để "chứng minh tỷ lệ lỗi dưới $p_0$", đặt điều cần chứng minh vào đối thuyết $H_1: p < p_0$. Tính $z_0$ bằng mẫu số $\sqrt{p_0(1-p_0)/n}$ và so sánh với đúng ngưỡng $-z_{1-\alpha}$ của mức ý nghĩa ở ý (b), độc lập với mức độ tin cậy ở ý (a).`,
        pitfall: String.raw`Thay nhầm $\hat{p}$ vào mẫu số của $z_0$ thay vì $p_0$, hoặc dùng KTC ở ý (a) (khác mức tin cậy/mức ý nghĩa) để kết luận cho ý (b).`,
      },
      {
        id: 'prep-mth00044-2223-hk1-ca1-i4',
        questionRefs: 'Câu 4',
        topicTitle: String.raw`Kiểm định $Z$ một phía so sánh hai kỳ vọng hai mẫu lớn độc lập`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Thống kê kiểm định $Z$ hai mẫu lớn ($n_1 > 30,\; n_2 > 30$, chưa biết $\sigma$)`,
            formula: String.raw`z_0 = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}} \sim \mathcal{N}(0;\; 1), \qquad W_\alpha = (z_{1-\alpha};\; +\infty)`,
            condition: String.raw`Đặt $H_0: \mu_1 \le \mu_2$ vs. $H_1: \mu_1 > \mu_2$; không cần giả thiết $\sigma_1^2 = \sigma_2^2$ vì cả hai cỡ mẫu đều lớn.`,
          },
        ],
        quickMethod: String.raw`Kiểm tra ngay $n_1, n_2 > 30$ để chọn kiểm định $Z$ hai mẫu lớn thay vì Pooled/Welch $t$-test. Bình phương đúng $s_1, s_2$ trong sai số chuẩn $SE$, rồi đối chiếu $z_0$ với phân vị một phía $z_{1-\alpha}$.`,
        pitfall: String.raw`Quên bình phương độ lệch chuẩn mẫu $s_1, s_2$ dưới dấu căn của $SE$, hoặc tra nhầm phân vị hai phía $z_{1-\alpha/2}$ thay vì một phía $z_{1-\alpha}$.`,
      },
      {
        id: 'prep-mth00044-2223-hk1-ca1-i5',
        questionRefs: 'Câu 5 (a–b)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ bảng số liệu thô, diễn giải $\hat{\beta}_1$ & dự đoán`,
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: String.raw`Ước lượng OLS $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ & Dự báo tại $x_0$`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \quad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \quad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \quad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Khi các mốc $x_i$ cách đều, $\bar{x} = (x_{\min} + x_{\max})/2$ giúp kiểm tra nhanh thao tác nhập máy tính.`,
          },
        ],
        quickMethod: String.raw`Nhập đúng $n$ cặp $(x_i, y_i)$ vào chế độ thống kê 2 biến, kiểm tra lại $\bar{x}$ rồi tính $\hat{\beta}_1, \hat{\beta}_0$ ở dạng phân số tối giản trước khi làm tròn $4$ chữ số. Nêu ý nghĩa $\hat{\beta}_1$ kèm đúng đơn vị của $y$ trên mỗi $1$ đơn vị của $x$, rồi thế $x_0$ tính dự báo.`,
        pitfall: String.raw`Làm tròn $\hat{\beta}_1$ quá thô (chỉ lấy $2$ chữ số thập phân) rồi nhân với giá trị $x_0$ lớn làm lệch đáng kể kết quả dự báo, hoặc ghi sai đơn vị độ dốc.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1(b): kiểm tra mốc $a$ nằm bên trái hay bên phải $np$ để không nhầm $\Phi(z)$ với $1 - \Phi(z)$.`,
      String.raw`Câu 2: đề đã cho $\sigma$ tổng thể $\implies$ dùng $Z$ (không dùng Student-$t$), và Câu 2(b) là kiểm định hai phía.`,
      String.raw`Câu 3(b): bắt buộc dùng $p_0(1-p_0)$ ở mẫu số của $z_0$ và dùng đúng mức $\alpha$ của câu (b).`,
      String.raw`Câu 4: nhớ bình phương $s_1, s_2$ trong $SE = \sqrt{s_1^2/n_1 + s_2^2/n_2}$ và tra phân vị một phía $z_{1-\alpha}$.`,
      String.raw`Câu 5: giữ nguyên phân số/đầy đủ chữ số của $\hat{\beta}_1, \hat{\beta}_0$ khi tính dự báo tại $x_0$.`,
    ],
  },

  // =========================================================================
  // 11. CK2 2022–2023 (5 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2223-hk2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 9,
    summary: String.raw`Đề tự luận 5 câu (90 phút, không tài liệu) trải đều toàn bộ chương trình: phân phối Chuẩn & kỳ vọng số phần tử $\mathbb{E}(Y) = Np$, bảng tần số mẫu lớn (KTC, cỡ mẫu giữ đúng đơn vị, kiểm định 1 phía), Pooled $t$-test hai mẫu rất nhỏ, so sánh 2 tỷ lệ một phía kèm $p$-giá trị, và hồi quy tuyến tính.`,
    items: [
      {
        id: 'prep-mth00044-2223-hk2-i1',
        questionRefs: 'Câu 1 (a–b)',
        topicTitle: String.raw`Phân phối Chuẩn (khoảng chứa $z$ âm) & Kỳ vọng số phần tử $\mathbb{E}(Y) = Np$`,
        relatedTopicId: 'MTH00044-c2-t6',
        coreFormulas: [
          {
            label: String.raw`Xác suất trên khoảng của $X \sim \mathcal{N}(\mu, \sigma^2)$`,
            formula: String.raw`P(a < X < b) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right), \qquad \Phi(-z) = 1 - \Phi(z)`,
            condition: String.raw`Khi cận dưới cho $z_1 < 0$, đổi $\Phi(z_1) = 1 - \Phi(|z_1|)$ trước khi tra bảng $\Phi(z)$ Trang 90.`,
          },
          {
            label: String.raw`Số phần tử trung bình thỏa tính chất trong $N$ đối tượng`,
            formula: String.raw`p = P(X < x_0) = \Phi\!\left(\frac{x_0 - \mu}{\sigma}\right), \qquad Y \sim B(N;\; p) \implies \mathbb{E}(Y) = Np`,
            condition: String.raw`Cụm từ "số bao/sản phẩm trung bình" yêu cầu tính kỳ vọng $\mathbb{E}(Y) = Np$, không phải tính xác suất.`,
          },
        ],
        quickMethod: String.raw`Ở ý (a), chuẩn hóa hai đầu mút và kiểm tra dấu của $z_1, z_2$ trước khi tra Phụ lục 1. Ở ý (b), tính xác suất đơn $p = P(X < x_0)$ bằng công thức đối xứng $\Phi(-|z|) = 1 - \Phi(|z|)$, rồi nhân với tổng quy mô lô hàng $N$.`,
        pitfall: String.raw`Lấy nhầm $\Phi(|z|)$ thay vì $1 - \Phi(|z|)$ khi $x_0 < \mu$, hoặc đọc lướt ý (b) tưởng tính xác suất thay vì kỳ vọng $Np$.`,
      },
      {
        id: 'prep-mth00044-2223-hk2-i2',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle: String.raw`Bảng tần số mẫu lớn: $\bar{x}, s$, KTC, chọn cỡ mẫu giữ đúng đơn vị & kiểm định 1 phía`,
        relatedTopicId: 'MTH00044-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Đặc trưng mẫu từ bảng tần số $(x_i, N_i)$ & KTC mẫu lớn ($n > 30$)`,
            formula: String.raw`n = \sum N_i, \quad \bar{x} = \frac{1}{n}\sum N_i x_i, \quad s^2 = \frac{\sum N_i x_i^2 - n\bar{x}^2}{n - 1}, \quad \text{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{s}{\sqrt{n}}`,
            condition: String.raw`Kiểm tra tổng tần số $n > 30$ để áp dụng xấp xỉ Chuẩn tắc $Z$.`,
          },
          {
            label: 'Cỡ mẫu tối thiểu & Kiểm định một phía phải',
            formula: String.raw`n \ge \left(\frac{z_{1-\alpha/2}\,s}{\varepsilon^*}\right)^2, \qquad z_0 = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad W_\alpha = (z_{1-\alpha};\; +\infty)`,
            condition: String.raw`Đảm bảo $\varepsilon^*$ và $s$ dùng **cùng thang đơn vị**: nếu biến $X$ trong bảng đã ghi theo đơn vị $\%$ thì giữ nguyên số $\varepsilon^*$ (không chia $100$).`,
          },
        ],
        quickMethod: String.raw`Bật cột tần số **FREQ** trên máy tính nhập bảng $(x_i, N_i)$ để lấy chính xác $n, \bar{x}, s$ (chia $n - 1$). Phân biệt phân vị $z_{1-\alpha/2}$ cho KTC & cỡ mẫu (ý a, b) với phân vị $z_{1-\alpha}$ cho kiểm định một phía "tăng lên" ở ý (c).`,
        pitfall: String.raw`Chia sai số phần trăm $\varepsilon^*$ cho $100$ trong khi các giá trị $x_i$ của bảng đã ở đơn vị $\%$ (làm cỡ mẫu phình to gấp $10000$ lần), hoặc dùng nhầm $z_{1-\alpha/2}$ cho kiểm định một phía.`,
      },
      {
        id: 'prep-mth00044-2223-hk2-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Kiểm định Pooled Student-t một phía từ dữ liệu thô hai mẫu rất nhỏ',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Phương sai gộp $s_p^2$ & Thống kê Pooled Student-$t$`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Dùng khi hai mẫu rất nhỏ độc lập, phân phối chuẩn và giả sử $\sigma_1^2 = \sigma_2^2$. Đối thuyết một phía phải $H_1: \mu_1 > \mu_2$ có miền bác bỏ $t_0 > t_{1-\alpha}^{n_1 + n_2 - 2}$.`,
          },
        ],
        quickMethod: String.raw`Tính thật chính xác $(\bar{x}_1, s_1^2)$ và $(\bar{x}_2, s_2^2)$ bằng mẫu số $n_1 - 1$ và $n_2 - 1$ (khi cỡ mẫu rất nhỏ, chia nhầm cho $n$ gây lệch lớn). Tính $s_p^2$, lấy căn $s_p$, rồi so $t_0$ với $t_{1-\alpha}^{df}$ tại $df = n_1 + n_2 - 2$.`,
        pitfall: String.raw`Chia phương sai mẫu cho $n_1, n_2$ thay vì $n_1 - 1, n_2 - 1$, hoặc tính nhầm bậc tự do thành $n_1 + n_2 - 1$ thay vì $n_1 + n_2 - 2$.`,
      },
      {
        id: 'prep-mth00044-2223-hk2-i4',
        questionRefs: 'Câu 4',
        topicTitle: String.raw`So sánh 2 tỷ lệ một phía trái & Tính chính xác $p$-giá trị`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Thống kê kiểm định $z_0$ & $p$-giá trị một phía trái ($H_1: p_1 < p_2$)`,
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad p\text{-value} = \Phi(z_0)`,
            condition: String.raw`Bác bỏ $H_0: p_1 \ge p_2$ khi $z_0 < -z_{1-\alpha}$ (tương đương $p\text{-value} \le \alpha$). Vì là kiểm định **một phía**, tuyệt đối không nhân $2$ cho $p$-giá trị.`,
          },
        ],
        quickMethod: String.raw`Gán rõ nhóm $1$ (can thiệp) và nhóm $2$ (đối chứng) khớp câu hỏi "giảm tỷ lệ" ($H_1: p_1 < p_2$). Tính tỷ lệ gộp $\hat{p}$, tính $z_0$, rồi tính $p\text{-value} = \Phi(z_0)$ (dùng $\Phi(-|z|) = 1 - \Phi(|z|)$ nếu $z_0 < 0$) và so sánh trực tiếp với $\alpha$.`,
        pitfall: String.raw`Nhân đôi $p$-giá trị thành $2\Phi(z_0)$ do nhầm sang kiểm định hai phía, hoặc quên tính tỷ lệ gộp $\hat{p}$.`,
      },
      {
        id: 'prep-mth00044-2223-hk2-i5',
        questionRefs: 'Câu 5 (a–b)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ bảng thực nghiệm, diễn giải $\hat{\beta}_1$ & dự đoán`,
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: String.raw`Công thức OLS $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Giữ dạng phân số tối giản của $\hat{\beta}_1, \hat{\beta}_0$ khi tính dự báo $\hat{y}(x_0)$ rồi mới làm tròn $4$ chữ số thập phân.`,
          },
        ],
        quickMethod: String.raw`Đếm đủ số cặp quan sát $n$ trong bảng (kể cả điểm biên có hoành độ $x_i = 0$). Tính $\bar{x}, \bar{y}, S_{xx}, S_{xy}$, rút gọn $\hat{\beta}_1, \hat{\beta}_0$, nêu ý nghĩa $\hat{\beta}_1$ theo đúng đơn vị biến $x$ và $y$, rồi thế $x_0$ dự báo.`,
        pitfall: String.raw`Bỏ sót điểm đầu bảng có hoành độ $x_i = 0$ (tuy $x_i = 0$ không cộng vào $\sum x_i$ nhưng $y_i$ vẫn cộng vào $\sum y_i$ và cặp đó vẫn tính vào $n$).`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1(b): đọc kỹ cụm "số bao trung bình" $\implies$ tính kỳ vọng $\mathbb{E}(Y) = Np$, không phải xác suất.`,
      String.raw`Câu 2(b): giữ nguyên thang đơn vị $\%$ của $X$ khi thay sai số $\varepsilon^*$ vào công thức cỡ mẫu.`,
      String.raw`Câu 3: mẫu rất nhỏ nên bắt buộc chia $n_1 - 1,\; n_2 - 1$ khi tính $s_1^2, s_2^2$ và dùng $df = n_1 + n_2 - 2$.`,
      String.raw`Câu 4: kiểm định một phía trái $\implies p\text{-value} = \Phi(z_0)$, không nhân $2$.`,
      String.raw`Câu 5: đếm đủ mọi cặp kể cả điểm có $x_i = 0$.`,
    ],
  },

  // =========================================================================
  // 12. CK2 2021–2022 (4 câu tự luận · 90 phút · Câu 2 yêu cầu cả 2 phương pháp)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2122-hk2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề tự luận 4 câu (90 phút, không tài liệu): bảng tần số mẫu lớn có ngưỡng phân loại nghiêm ngặt ($>$) và câu hỏi khảo sát thêm, Pooled $t$-test yêu cầu đủ **cả Miền bác bỏ lẫn $p$-giá trị**, so sánh 2 tỷ lệ hai phía kèm $p$-giá trị, và hồi quy tuyến tính có số liệu nhiều chữ số thập phân.`,
    items: [
      {
        id: 'prep-mth00044-2122-hk2-i1',
        questionRefs: 'Câu 1 (a–d)',
        topicTitle: 'Bảng tần số mẫu lớn: KTC trung bình–tỷ lệ, cỡ mẫu khảo sát thêm & Kiểm định 1 mẫu',
        relatedTopicId: 'MTH00044-c5-t4',
        coreFormulas: [
          {
            label: String.raw`KTC kỳ vọng & KTC tỷ lệ mẫu lớn ($n > 30$)`,
            formula: String.raw`\text{CI}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{s}{\sqrt{n}}, \qquad \text{CI}(p) = \hat{p} \pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}`,
            condition: String.raw`Kiểm tra kỹ độ tin cậy thay đổi giữa các ý nhỏ để tra đúng $z_{1-\alpha/2}$ tương ứng.`,
          },
          {
            label: 'Số phần tử cần khảo sát THÊM & Kiểm định 1 mẫu',
            formula: String.raw`n_{\text{extra}} = n_{\min} - n_0, \qquad n_{\min} = \left\lceil\left(\frac{z_{1-\alpha/2}}{\varepsilon^*}\right)^2 \hat{p}(1-\hat{p})\right\rceil`,
            condition: String.raw`Kiểm định trung bình dùng $z_0 = \frac{\bar{x}-\mu_0}{s/\sqrt{n}}$; kiểm định tỷ lệ dùng $z_0 = \frac{\hat{p}-p_0}{\sqrt{p_0(1-p_0)/n}}$.`,
          },
        ],
        quickMethod: String.raw`Đọc cực kỹ điều kiện phân loại tỷ lệ: nếu đề ghi **"lớn hơn"** (dấu $>$ nghiêm ngặt) thì loại bỏ cột có giá trị đúng bằng mốc ngưỡng. Khi đề hỏi "cần khảo sát **thêm** bao nhiêu", tìm tổng cỡ mẫu tối thiểu $n_{\min}$ rồi trừ đi cỡ mẫu ban đầu $n_0$.`,
        pitfall: String.raw`Cộng nhầm cột nằm đúng tại biên ngưỡng vào nhóm phân loại dù đề yêu cầu dấu nghiêm ngặt ($>$), hoặc quên trừ $n_0$ khi đề hỏi số phần tử cần khảo sát **thêm**.`,
      },
      {
        id: 'prep-mth00044-2122-hk2-i2',
        questionRefs: 'Câu 2',
        topicTitle: String.raw`Pooled Student-t hai mẫu nhỏ bằng cả hai phương pháp: Miền bác bỏ & Chặn $p$-giá trị`,
        relatedTopicId: 'MTH00044-review-t4',
        coreFormulas: [
          {
            label: String.raw`Thống kê Pooled $t_0$ ($\sigma_1 = \sigma_2$, một phía phải)`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_2 - \bar{x}_1}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(df), \qquad df = n_1 + n_2 - 2`,
            condition: String.raw`Phương pháp miền bác bỏ: đối chiếu $t_0 > t_{1-\alpha}^{df}$ (cột $1 - \alpha$ trên bảng Student Trang 91).`,
          },
          {
            label: String.raw`Chặn khoảng $p$-giá trị một phía phải từ bảng Student Trang 91`,
            formula: String.raw`t_{q_1}^{df} < t_0 < t_{q_2}^{df} \implies 1 - q_2 < p\text{-value} < 1 - q_1`,
            condition: String.raw`Vì bảng Student HCMUS in xác suất tích lũy bên trái $q = P(T \le t_q^{df})$, xác suất đuôi phải bằng $1 - q$; nếu $1 - q_1 \le \alpha$ thì bác bỏ $H_0$.`,
          },
        ],
        quickMethod: String.raw`Trình bày rõ ràng $2$ mục riêng: (1) **Miền bác bỏ**: so $t_0$ với $t_{1-\alpha}^{df}$; (2) **$p$-giá trị**: dò trên đúng dòng $df = n_1 + n_2 - 2$ của bảng Student để kẹp $t_0$ giữa hai cột liên tiếp $q_1 < q_2$, suy ra $1 - q_2 < p\text{-value} < 1 - q_1$ rồi so sánh khoảng đó với $\alpha$.`,
        pitfall: String.raw`Trình bày thiếu phương pháp $p$-giá trị dù đề bắt buộc làm cả hai, hoặc quên lấy $1 - q$ khi đổi từ tiêu đề cột đuôi trái $q$ của bảng Student sang xác suất đuôi phải.`,
      },
      {
        id: 'prep-mth00044-2122-hk2-i3',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Kiểm định hai phía so sánh 2 tỷ lệ độc lập & Công thức $p$-giá trị hai phía`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Thống kê kiểm định 2 tỷ lệ & $p$-giá trị hai phía`,
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad p\text{-value} = 2\big[1 - \Phi(|z_0|)\big]`,
            condition: String.raw`Đặt $H_0: p_1 = p_2$ vs. $H_1: p_1 \neq p_2$; nếu $|z_0|$ vượt biên bảng tra, dùng $\Phi(|z_0|) \approx 1$.`,
          },
        ],
        quickMethod: String.raw`Nhận diện câu hỏi "hai giải pháp có khác nhau không" $\implies$ kiểm định hai phía. Tính tỷ lệ gộp $\hat{p}$, tính $z_0$, đối chiếu $|z_0| > z_{1-\alpha/2}$ và tính đủ $p\text{-value} = 2[1 - \Phi(|z_0|)]$.`,
        pitfall: String.raw`Quên hệ số $2$ trong công thức $p$-giá trị hai phía, hoặc bỏ sót thừa số $\left(\frac{1}{n_1} + \frac{1}{n_2}\right)$ dưới dấu căn.`,
      },
      {
        id: 'prep-mth00044-2122-hk2-i4',
        questionRefs: 'Câu 4 (a–b)',
        topicTitle: 'Hồi quy tuyến tính đơn với số liệu thập phân tinh & giữ độ chính xác dự báo',
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: String.raw`Đường thẳng hồi quy OLS $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Khi biến $y$ có nhiều chữ số thập phân, tuyệt đối không làm tròn trung gian $\hat{\beta}_1$ trước bước cuối.`,
          },
        ],
        quickMethod: String.raw`Bấm chế độ thống kê 2 biến nhập cẩn thận từng số thập phân của $y_i$ (kiểm tra lại $\sum x_i, \sum y_i$ trên màn hình trước khi tính tiếp). Lưu giá trị đầy đủ của $\hat{\beta}_1$ vào biến nhớ máy tính để tính $\hat{\beta}_0$ và $\hat{y}(x_0)$ chính xác đến $4$ chữ số thập phân.`,
        pitfall: String.raw`Nhập thiếu chữ số $0$ sau dấu chấm ở các số thập phân lẻ, hoặc làm tròn sớm $\hat{\beta}_1$ gây sai lệch ở chữ số thập phân thứ $3$–$4$ khi dự báo.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: kiểm tra dấu nghiêm ngặt ($>$) khi đếm tỷ lệ, và nhớ trừ $n_0$ khi đề hỏi số lượng cần khảo sát **thêm**.`,
      String.raw`Câu 2: trình bày đầy đủ **cả 2 phương pháp** (miền bác bỏ $t_0 > t_{1-\alpha}^{df}$ và chặn khoảng $p$-giá trị $1-q_2 < p < 1-q_1$).`,
      String.raw`Câu 3: nhớ nhân $2$ cho $p$-giá trị hai phía $2[1 - \Phi(|z_0|)]$.`,
      String.raw`Câu 4: kiểm tra kỹ từng số thập phân $y_i$ đã nhập và giữ tối đa chữ số của $\hat{\beta}_1$ đến bước dự báo cuối cùng.`,
    ],
  },

  // =========================================================================
  // 13. CK2 2020–2021 (Ca 1 · 4 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2021-hk2-ca1',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề tự luận 4 câu (90 phút, không tài liệu): bảng tần số mẫu lớn thay đổi mức tin cậy/ý nghĩa qua từng ý nhỏ, so sánh 2 tỷ lệ một phía bằng **cả Miền bác bỏ & $p$-giá trị** (có nhiễu bối cảnh), Pooled $t$-test với hiệu giả thuyết $D_0 \neq 0$, và hồi quy tuyến tính từ bảng đều bước.`,
    items: [
      {
        id: 'prep-mth00044-2021-hk2-ca1-i1',
        questionRefs: 'Câu 1 (a–d)',
        topicTitle: 'Bảng tần số mẫu lớn: KTC trung bình–tỷ lệ, cỡ mẫu & kiểm định đổi mức tin cậy liên tục',
        relatedTopicId: 'MTH00044-review-t2',
        coreFormulas: [
          {
            label: String.raw`Đặc trưng mẫu bảng tần số & KTC – Cỡ mẫu ($n > 30$)`,
            formula: String.raw`\text{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{s}{\sqrt{n}}, \qquad n_{\min} = \left\lceil\left(\frac{z_{1-\alpha'/2}\,s}{\varepsilon^*}\right)^2\right\rceil`,
            condition: String.raw`Cộng tổng tần số $n = \sum n_i$ trước (không mặc định $n = 100$). Lưu ý độ tin cậy $1 - \alpha'$ ở câu cỡ mẫu có thể **khác** câu KTC trước đó.`,
          },
          {
            label: 'KTC tỷ lệ & Kiểm định hai phía cho trung bình mẫu lớn',
            formula: String.raw`\text{CI}_{1-\alpha''}(p) = \hat{p} \pm z_{1-\alpha''/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}, \qquad z_0 = \frac{\bar{x} - \mu_0}{s/\sqrt{n}}, \qquad W_{\alpha'''} = \{|z_0| > z_{1-\alpha'''/2}\}`,
            condition: String.raw`Cả KTC và kiểm định hai phía đều dùng chỉ số $1 - \alpha/2$ (tra ngược bảng $\Phi(z)$ riêng cho từng ý).`,
          },
        ],
        quickMethod: String.raw`Trước khi tính, liệt kê $4$ mức phân vị $z$ tương ứng với $4$ ý (a), (b), (c), (d) ra góc nháp để tránh dùng nhầm phân vị của ý trước cho ý sau. Chú ý dấu $\ge$ khi lọc cột phân loại tỷ lệ ở ý (c).`,
        pitfall: String.raw`Quên đổi phân vị $z$ khi sang ý tìm cỡ mẫu (dùng lại phân vị của ý a), hoặc quên chia đôi $\alpha$ ở ý kiểm định hai phía (tra nhầm $z_{1-\alpha}$ thay vì $z_{1-\alpha/2}$).`,
      },
      {
        id: 'prep-mth00044-2021-hk2-ca1-i2',
        questionRefs: 'Câu 2',
        topicTitle: String.raw`So sánh 2 tỷ lệ một phía bằng cả Miền bác bỏ & $p$-giá trị (lọc nhiễu bối cảnh)`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Kiểm định $Z$ so sánh 2 tỷ lệ ($H_1: p_1 > p_2$) & $p$-giá trị một phía`,
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad p\text{-value} = 1 - \Phi(z_0)`,
            condition: String.raw`Miền bác bỏ một phía phải: $W_\alpha = (z_{1-\alpha};\; +\infty)$; đối chiếu $p\text{-value} \le \alpha$ và đảm bảo hai phương pháp cho cùng kết luận.`,
          },
        ],
        quickMethod: String.raw`Đọc tách bạch số liệu bối cảnh ban đầu (tổng số đối tượng khảo sát nền) với hai cỡ mẫu thực tế $n_1, n_2$ của hai nhóm trực tiếp so sánh với nhau. Trình bày đầy đủ cả miền bác bỏ lẫn $p$-giá trị một phía.`,
        pitfall: String.raw`Lấy nhầm tổng số người khảo sát nền vào làm cỡ mẫu $n$, hoặc trình bày thiếu một trong hai phương pháp (miền bác bỏ / $p$-giá trị) theo yêu cầu đề bài.`,
      },
      {
        id: 'prep-mth00044-2021-hk2-ca1-i3',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Kiểm định Pooled Student-t hai mẫu nhỏ có hiệu giả thuyết khác không ($D_0 \neq 0$)`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Phương sai gộp & Thống kê $t_0$ với hiệu giả thuyết $D_0 \neq 0$`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{(\bar{x}_2 - \bar{x}_1) - D_0}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Đặt $H_0: \mu_2 - \mu_1 \le D_0$ vs. $H_1: \mu_2 - \mu_1 > D_0$; miền bác bỏ là $t_0 > t_{1-\alpha}^{n_1 + n_2 - 2}$.`,
          },
        ],
        quickMethod: String.raw`Xác định rõ nhóm $2$ (mức tăng) và nhóm $1$ (mức nền) để viết đúng hiệu $(\bar{x}_2 - \bar{x}_1) - D_0$ cùng dấu với $H_1: \mu_2 - \mu_1 > D_0$. Tính $s_p^2$ theo hai độ lệch chuẩn mẫu $s_1, s_2$ rồi tra cột $1 - \alpha$ tại dòng $df = n_1 + n_2 - 2$.`,
        pitfall: String.raw`Quên trừ hiệu giả thuyết $D_0$ trên tử số của $t_0$, hoặc đảo thứ tự $\bar{x}_1 - \bar{x}_2$ mà vẫn trừ $+D_0$ làm sai dấu tử số.`,
      },
      {
        id: 'prep-mth00044-2021-hk2-ca1-i4',
        questionRefs: 'Câu 4 (a–b)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ bảng đều bước, diễn giải $\hat{\beta}_1$ & ước lượng điểm`,
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: String.raw`Công thức OLS $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ & Ước lượng tại $x_0$`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Với dãy $x_i$ đều bước từ $x_{\min}$ đến $x_{\max}$ bước $h$, số điểm là $n = \frac{x_{\max} - x_{\min}}{h} + 1$ (có cộng $1$).`,
          },
        ],
        quickMethod: String.raw`Đếm thật kỹ cỡ mẫu $n$ (nhớ cộng thêm $1$ khi dãy $x$ đều bước gồm cả hai đầu mút). Giữ nguyên phân số $\bar{y} = \frac{1}{n}\sum y_i$ khi tính $S_{xy} = \sum x_i y_i - \frac{1}{n}(\sum x_i)(\sum y_i)$ để không bị trôi số do làm tròn $\bar{y}$ quá sớm.`,
        pitfall: String.raw`Đếm thiếu $1$ quan sát khi dãy $x$ đều bước, hoặc làm tròn sớm $\bar{y}$ trước khi nhân vào $n\bar{x}\bar{y}$ làm sai lệch $S_{xy}$ và $\hat{\beta}_1$.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: cộng tổng $n = \sum n_i$ trước và ghi riêng từng phân vị $z$ cho cả $4$ ý (a)–(d).`,
      String.raw`Câu 2: lọc bỏ số liệu khảo sát nền, dùng đúng $n_1, n_2$ và trình bày đủ **cả Miền bác bỏ lẫn $p$-giá trị**.`,
      String.raw`Câu 3: nhớ trừ hiệu giả thuyết $D_0$ trên tử số của $t_0$ đúng chiều $\mu_2 - \mu_1$.`,
      String.raw`Câu 4: đếm đủ số cặp $n$ (gồm cả hai đầu mút) và giữ phân số khi tính $S_{xy}, \hat{\beta}_1, \hat{\beta}_0$.`,
    ],
  },

  // =========================================================================
  // 14. CK2 2020–2021 (Ca 2 · 4 câu tự luận · 90 phút)
  // =========================================================================
  {
    examId: 'mock-MTH00044-dethi-cuoiky-2021-hk2-ca2',
    subjectCode: 'MTH00044',
    estimatedMinutes: 8,
    summary: String.raw`Đề tự luận 4 câu (90 phút, không tài liệu): bảng tần số mẫu lớn với 4 mức tin cậy/ý nghĩa phi tiêu chuẩn liên tiếp, so sánh 2 tỷ lệ hai phía bằng **cả Miền bác bỏ & $p$-giá trị**, Pooled $t$-test một phía hai mẫu rất nhỏ, và hồi quy tuyến tính từ bảng số liệu thô.`,
    items: [
      {
        id: 'prep-mth00044-2021-hk2-ca2-i1',
        questionRefs: 'Câu 1 (a–d)',
        topicTitle: String.raw`Bảng tần số mẫu lớn: Tra ngược $z_{1-\alpha/2}$ cho 4 mức tin cậy/ý nghĩa khác nhau`,
        relatedTopicId: 'MTH00044-review-t4',
        coreFormulas: [
          {
            label: String.raw`KTC trung bình & KTC tỷ lệ mẫu lớn ($n > 30$)`,
            formula: String.raw`\text{CI}_{1-\alpha}(\mu) = \bar{x} \pm z_{1-\alpha/2}\frac{s}{\sqrt{n}}, \qquad \text{CI}_{1-\alpha'}(p) = \hat{p} \pm z_{1-\alpha'/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}`,
            condition: String.raw`Mọi KTC hai phía ở độ tin cậy $\gamma$ đều phải đổi sang chỉ số tích lũy trái $\frac{1 + \gamma}{2} = 1 - \frac{\alpha}{2}$ trước khi tra ngược bảng $\Phi(z)$.`,
          },
          {
            label: String.raw`Kiểm định hai phía cho kỳ vọng & tỷ lệ 1 mẫu ($n > 30$)`,
            formula: String.raw`z_{0,\,\mu} = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad z_{0,\,p} = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}, \qquad W_\alpha = \{|z_0| > z_{1-\alpha/2}\}`,
            condition: String.raw`Kiểm định "trung bình là $\mu_0$" và "tỷ lệ là $p_0$" đều là kiểm định **hai phía** $\implies$ chia đôi $\alpha$ để tra $z_{1-\alpha/2}$.`,
          },
        ],
        quickMethod: String.raw`Bấm bảng tần số lấy ngay $n, \bar{x}, s$ (chia $n - 1$) và đếm tổng tần số các cột thỏa điều kiện tỷ lệ $\hat{p}$. Với $4$ mức độ tin cậy/ý nghĩa khác nhau ở (a)–(d), viết hẳn phép tính $1 - \alpha/2$ cho từng ý rồi tra ngược bảng $\Phi(z)$ Trang 90.`,
        pitfall: String.raw`Tra nhầm $z_{1-\alpha}$ thay vì $z_{1-\alpha/2}$ cho KTC hoặc kiểm định hai phía ở các mức phần trăm lạ, và thay nhầm $\hat{p}$ vào mẫu số của kiểm định tỷ lệ 1 mẫu thay vì $p_0$.`,
      },
      {
        id: 'prep-mth00044-2021-hk2-ca2-i2',
        questionRefs: 'Câu 2',
        topicTitle: String.raw`Kiểm định hai phía so sánh 2 tỷ lệ bằng cả Miền bác bỏ & $p$-giá trị`,
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: 'Thống kê kiểm định 2 tỷ lệ & Hai tiêu chuẩn ra quyết định',
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}, \qquad \hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \qquad p\text{-value} = 2\big[1 - \Phi(|z_0|)\big]`,
            condition: String.raw`Miền bác bỏ hai phía: $|z_0| > z_{1-\alpha/2}$; đồng thời kiểm chứng $p\text{-value} \le \alpha$ cho cùng kết luận.`,
          },
        ],
        quickMethod: String.raw`Đặt đúng cặp giả thuyết hai phía $H_0: p_1 = p_2$ vs. $H_1: p_1 \neq p_2$, tính tỷ lệ gộp $\hat{p}$ trên tổng $n_1 + n_2$ (chú ý hai cỡ mẫu khác nhau), rồi trình bày đầy đủ cả đối chiếu miền bác bỏ lẫn tính $p$-giá trị hai phía.`,
        pitfall: String.raw`Quên nhân $2$ khi tính $p$-giá trị hai phía $2[1 - \Phi(|z_0|)]$, hoặc trình bày thiếu một trong hai phương pháp theo yêu cầu đề bài.`,
      },
      {
        id: 'prep-mth00044-2021-hk2-ca2-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Kiểm định Pooled Student-t một phía từ dữ liệu thô hai mẫu rất nhỏ',
        relatedTopicId: 'MTH00044-c7-t3',
        coreFormulas: [
          {
            label: String.raw`Phương sai gộp $s_p^2$ & Thống kê Pooled Student-$t$`,
            formula: String.raw`s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \qquad t_0 = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}} \sim T(n_1 + n_2 - 2)`,
            condition: String.raw`Dùng khi hai mẫu nhỏ độc lập, tổng thể chuẩn và giả sử $\sigma_1^2 = \sigma_2^2$; một phía phải bác bỏ khi $t_0 > t_{1-\alpha}^{n_1 + n_2 - 2}$.`,
          },
        ],
        quickMethod: String.raw`Nhập riêng từng mẫu nhỏ vào máy tính để lấy $\bar{x}_1, s_1^2$ (chia $n_1 - 1$) và $\bar{x}_2, s_2^2$ (chia $n_2 - 1$). Tính $s_p^2$, lấy $s_p = \sqrt{s_p^2}$, tính $t_0$ và tra cột một phía $1 - \alpha$ tại bậc tự do $df = n_1 + n_2 - 2$.`,
        pitfall: String.raw`Dùng phương sai chia cho $n$ thay vì $n - 1$ trên mẫu rất nhỏ, hoặc tra nhầm cột hai phía $t_{1-\alpha/2}^{df}$ thay vì cột một phía $t_{1-\alpha}^{df}$.`,
      },
      {
        id: 'prep-mth00044-2021-hk2-ca2-i4',
        questionRefs: 'Câu 4 (a–b)',
        topicTitle: String.raw`Hồi quy tuyến tính đơn từ bảng thực nghiệm, diễn giải $\hat{\beta}_1$ & dự báo`,
        relatedTopicId: 'MTH00044-c8-t1',
        coreFormulas: [
          {
            label: String.raw`Công thức OLS $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ & Dự báo tại $x_0$`,
            formula: String.raw`S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \qquad \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}`,
            condition: String.raw`Giữ nguyên phân số tối giản của $\hat{\beta}_1, \hat{\beta}_0$ khi tính dự báo $\hat{y}(x_0)$ và làm tròn kết quả cuối $4$ chữ số thập phân.`,
          },
        ],
        quickMethod: String.raw`Đếm đủ mọi cặp $(x_i, y_i)$ trong bảng (kể cả điểm đầu có $x_i = 0$). Tính $S_{xx}, S_{xy}$, rút gọn $\hat{\beta}_1, \hat{\beta}_0$, nêu ý nghĩa $\hat{\beta}_1$ kèm đơn vị đo của $y$ trên mỗi $1$ đơn vị $x$, rồi thế $x_0$ dự báo.`,
        pitfall: String.raw`Bỏ sót điểm biên $x_i = 0$ khi đếm cỡ mẫu $n$ và cộng $\sum y_i$, hoặc giải thích ý nghĩa $\hat{\beta}_1$ thiếu đơn vị đo.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: đổi đúng chỉ số $1 - \alpha/2$ cho cả $4$ mức độ tin cậy/ý nghĩa phi tiêu chuẩn trước khi tra bảng $\Phi(z)$.`,
      String.raw`Câu 1(d): dùng $p_0(1-p_0)$ dưới căn cho kiểm định tỷ lệ 1 mẫu, không dùng $\hat{p}(1-\hat{p})$.`,
      String.raw`Câu 2: trình bày đủ **cả Miền bác bỏ lẫn $p$-giá trị hai phía** $2[1 - \Phi(|z_0|)]$.`,
      String.raw`Câu 3: chia $n_1 - 1,\; n_2 - 1$ cho phương sai mẫu và tra cột một phía $t_{1-\alpha}^{n_1+n_2-2}$.`,
      String.raw`Câu 4: đếm đủ mọi cột bảng thực nghiệm kể cả điểm có $x_i = 0$.`,
    ],
  },
];
