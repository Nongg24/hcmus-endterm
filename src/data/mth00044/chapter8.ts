import type { Chapter } from '../../types/exam';

export const mth00044Part8Chapters: Chapter[] = [
  {
    id: 'MTH00044-c8',
    number: 8,
    title: 'Hồi quy và tương quan',
    topics: [
      // =====================================================================
      // TOPIC 8.1 — Giới thiệu, Mô hình Hồi quy tuyến tính đơn & OLS
      // (Slides 3–15, Nguyễn Thị Hiên — 24/04/2024)
      // =====================================================================
      {
        id: 'MTH00044-c8-t1',
        title:
          'Mô hình hồi quy tuyến tính đơn & Ước lượng Bình phương bé nhất (OLS)',
        summary:
          'Khái niệm phân tích hồi quy (biến đáp ứng Y, biến giải thích X), mô hình hồi quy tuyến tính đơn Y = β₀ + β₁x + ε với 3 giả định sai số ngẫu nhiên, phương pháp bình phương bé nhất (OLS), công thức tính β̂₁, β̂₀ và tính chất tổng thặng dư bằng 0.',
        keywords: [
          'hồi quy tuyến tính đơn',
          'phân tích hồi quy',
          'biến đáp ứng',
          'biến giải thích',
          'bình phương bé nhất',
          'OLS',
          'hệ số chặn',
          'hệ số góc',
          'thặng dư',
          'residual',
          'SSE',
          'scatter plot',
          'đồ thị phân tán',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Phân tích hồi quy và mục tiêu ứng dụng (Slides 3–4)',
            items: [
              String.raw`**Phân tích hồi quy (Regression Analysis)** dùng để xác định mối liên hệ hàm số giữa một **biến phụ thuộc (biến đáp ứng)** $Y$ (biến liên tục) và một hay nhiều **biến độc lập (biến giải thích)** $X_1, X_2, \dots, X_p$ (có thể liên tục, rời rạc hoặc phân loại).`,
              String.raw`Sự thay đổi trong $Y$ được giả sử gây ra bởi những thay đổi trong $X_1, \dots, X_p$ và được biểu diễn bằng một hàm tuyến tính (với Chương 8 tập trung vào **hồi quy tuyến tính đơn** gồm $1$ biến giải thích $X$).`,
              String.raw`**Hai mục tiêu chính:** (1) **Dự đoán / dự báo** giá trị của $Y$ khi biết $x$; (2) **Giải thích** mức độ tác động của sự thay đổi ở biến giải thích $X$ lên biến phụ thuộc $Y$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Định nghĩa Mô hình hồi quy tuyến tính đơn (Slides 5–6, 8)',
            formula: String.raw`\begin{aligned}
Y &= \beta_0 + \beta_1 x + \epsilon \qquad (1) \\
Y_i &= \beta_0 + \beta_1 x_i + \epsilon_i, \qquad i = 1, 2, \dots, n \qquad (2) \\
\epsilon_i &\stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(0,\; \sigma^2) \implies \mathbb{E}(Y \mid x) = \beta_0 + \beta_1 x, \qquad Y \mid x \sim \mathcal{N}(\beta_0 + \beta_1 x,\; \sigma^2)
\end{aligned}`,
            condition: String.raw`Trong đó $\beta_0$ là **hệ số chặn (intercept)**, $\beta_1$ là **hệ số góc (slope)** (hai tham số tổng thể chưa biết); $\epsilon_i$ là thành phần sai số ngẫu nhiên đại diện cho mọi yếu tố khác ngoài $X$, thỏa **3 giả định**: độc lập nhau, $\mathbb{E}(\epsilon_i) = 0$ và $\operatorname{Var}(\epsilon_i) = \sigma^2$ không đổi, phân phối chuẩn $\epsilon_i \sim \mathcal{N}(0, \sigma^2)$.`,
          },
          {
            type: 'formula',
            title: 'Đường thẳng hồi quy ước lượng, Thặng dư & Hàm mục tiêu SSE (Slides 9–11)',
            formula: String.raw`\begin{aligned}
\hat{Y} &= \hat{\beta}_0 + \hat{\beta}_1 x \qquad (3), \qquad \hat{y}_i = \hat{\beta}_0 + \hat{\beta}_1 x_i \qquad (4) \\
e_i &= y_i - \hat{y}_i = y_i - (\hat{\beta}_0 + \hat{\beta}_1 x_i) \qquad (5) \\
SSE &= \sum_{i=1}^{n} e_i^2 = \sum_{i=1}^{n} \big[y_i - (\hat{\beta}_0 + \hat{\beta}_1 x_i)\big]^2 \qquad (6)
\end{aligned}`,
            condition: String.raw`Phương pháp **bình phương bé nhất (OLS — Method of Least Squares)** tìm các ước lượng $\hat{\beta}_0, \hat{\beta}_1$ sao cho tổng bình phương sai số $SSE$ đạt giá trị **bé nhất**.`,
          },
          {
            type: 'formula',
            title: 'Công thức ước lượng Bình phương bé nhất (OLS) (Slides 13–14)',
            formula: String.raw`\begin{aligned}
S_{xx} &= \sum_{i=1}^{n}(x_i - \bar{x})^2 = \sum_{i=1}^{n} x_i^2 - n(\bar{x})^2 \\
S_{xy} &= \sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y}) = \sum_{i=1}^{n} x_i y_i - n\bar{x}\bar{y} \\
\hat{\beta}_1 &= \frac{\sum_{i=1}^{n} x_i y_i - n\bar{x}\bar{y}}{\sum_{i=1}^{n} x_i^2 - n(\bar{x})^2} = \frac{S_{xy}}{S_{xx}} \qquad (7) \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1 \bar{x} \qquad (8) \\
SE &= \sum_{i=1}^{n}(y_i - \hat{y}_i) = \sum_{i=1}^{n} e_i = 0
\end{aligned}`,
            condition: String.raw`Đường thẳng BPBN $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ luôn đi qua trọng tâm mẫu $(\bar{x}, \bar{y})$, cực tiểu hóa $SSE$ và có tổng các thặng dư bằng đúng $0$.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý các lỗi đánh máy nhỏ trên Slide 7 & Slide 9',
            content: String.raw`Trên Slide 7 gốc ghi cặp tọa độ $(x_1, y_i)$ (đúng phải là $(x_i, y_i)$). Trên Slide 9 gốc viết *"Gọi $\hat{\beta}_1$ và $\hat{\beta}_0$ là các ước lượng của $\beta_0$ và $\beta_1$"* bị đảo thứ tự: đúng phải là **$\hat{\beta}_0$ ước lượng cho $\beta_0$** (hệ số chặn) và **$\hat{\beta}_1$ ước lượng cho $\beta_1$** (hệ số góc).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Tại sao bình phương thặng dư $e_i^2$ thay vì lấy tổng $e_i$ hay $|e_i|$?`,
              content: String.raw`Nếu chỉ cực tiểu hóa tổng $\sum e_i$, sai số dương ở trên đường thẳng và sai số âm ở dưới đường thẳng sẽ triệt tiêu lẫn nhau (mọi đường đi qua $(\bar{x}, \bar{y})$ đều có $\sum e_i = 0$!). Lấy bình phương $e_i^2$ vừa làm mọi độ lệch đều dương, vừa tạo ra hàm bậc hai trơn khả vi theo $\beta_0, \beta_1$ nên giải được nghiệm đóng duy nhất bằng đạo hàm, đồng thời phạt nặng các điểm lệch xa đường xu hướng.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất hệ phương trình chuẩn OLS từ đạo hàm riêng của SSE (Slides 12–13)',
              formula: String.raw`\begin{aligned}
\frac{\partial SSE}{\partial \beta_0} &= -2\sum_{i=1}^{n}\big[y_i - (\beta_0 + \beta_1 x_i)\big] = 0 \implies n\hat{\beta}_0 + \hat{\beta}_1\sum_{i=1}^{n} x_i = \sum_{i=1}^{n} y_i \\
\frac{\partial SSE}{\partial \beta_1} &= -2\sum_{i=1}^{n}\big[y_i - (\beta_0 + \beta_1 x_i)\big]x_i = 0 \implies \hat{\beta}_0\sum_{i=1}^{n} x_i + \hat{\beta}_1\sum_{i=1}^{n} x_i^2 = \sum_{i=1}^{n} x_i y_i
\end{aligned}`,
              condition: String.raw`Chia phương trình thứ nhất cho $n$ được ngay $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ (và lập tức suy ra $\sum e_i = 0$). Thế $\hat{\beta}_0$ vào phương trình thứ hai: $(\bar{y} - \hat{\beta}_1\bar{x})n\bar{x} + \hat{\beta}_1\sum x_i^2 = \sum x_i y_i \implies \hat{\beta}_1(\sum x_i^2 - n\bar{x}^2) = \sum x_i y_i - n\bar{x}\bar{y} \implies \hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho bảng $n$ cặp số liệu $(x_i, y_i)$ hoặc $5$ tổng $\sum x_i, \sum y_i, \sum x_i^2, \sum y_i^2, \sum x_i y_i$ và yêu cầu "tìm phương trình hồi quy tuyến tính $y$ theo $x$"`,
              method: String.raw`Tính $\bar{x}, \bar{y}$, $S_{xx} = \sum x_i^2 - n\bar{x}^2$, $S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}$ $\to$ $\hat{\beta}_1 = S_{xy}/S_{xx}$ $\to$ $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$.`,
              note: String.raw`Luôn xác định đúng đâu là biến phụ thuộc $Y$ và đâu là biến độc lập $X$; hồi quy $Y$ theo $X$ khác hoàn toàn với $X$ theo $Y$!`,
            },
            {
              signal: String.raw`Đề hỏi "giải thích ý nghĩa của hệ số góc $\hat{\beta}_1$" và "dự báo $Y$ tại $x_0$"`,
              method: String.raw`Diễn giải: trong miền dữ liệu khảo sát, khi $X$ tăng thêm $1$ đơn vị thì giá trị trung bình của $Y$ tăng (nếu $\hat{\beta}_1 > 0$) hoặc giảm (nếu $\hat{\beta}_1 < 0$) một lượng xấp xỉ $|\hat{\beta}_1|$ đơn vị; sau đó thay $x_0$ vào $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x_0$.`,
              note: String.raw`Không ngoại suy quá xa ngoài miền quan sát $[x_{\min};\; x_{\max}]$ vì quan hệ tuyến tính có thể không còn đúng.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c8-ex1',
            title: 'Ví dụ cây đậu nành (Slide 15) — Đồ thị phân tán & Đường thẳng hồi quy OLS',
            difficulty: 'basic',
            problem: String.raw`Một nhà thực vật học khảo sát mối liên hệ giữa tổng diện tích bề mặt (đv: $\text{cm}^2$) của các lá cây đậu nành ($X$) và trọng lượng khô (đv: $\text{g}$) của các cây này ($Y$). Nhà thực vật học trồng $13$ cây trong nhà kính và đo kết quả sau $16$ ngày trồng:
- $X$ ($\text{cm}^2$): $411,\; 550,\; 471,\; 393,\; 427,\; 431,\; 492,\; 371,\; 470,\; 419,\; 407,\; 489,\; 439$
- $Y$ ($\text{g}$): $2.00,\; 2.46,\; 2.11,\; 1.89,\; 2.05,\; 2.30,\; 2.46,\; 2.06,\; 2.25,\; 2.07,\; 2.17,\; 2.32,\; 2.12$

(a) Mô tả xu hướng trên biểu đồ phân tán (scatter plot) biểu diễn diện tích lá $X$ và trọng lượng khô $Y$.
(b) Tìm đường thẳng hồi quy tuyến tính biểu diễn trọng lượng khô $Y$ theo diện tích lá $X$ và giải thích ý nghĩa hệ số góc $\hat{\beta}_1$.`,
            thinkingSteps: [
              String.raw`Đếm đủ $n = 13$ cặp $(x_i, y_i)$. Quan sát bảng thấy khi diện tích lá $X$ tăng từ $371$–$393\ \text{cm}^2$ lên $492$–$550\ \text{cm}^2$ thì trọng lượng khô $Y$ tăng từ khoảng $1.89$–$2.06\ \text{g}$ lên $2.46\ \text{g}$ $\implies$ trên scatter plot các điểm tập trung dọc theo một dải đi lên (tương quan tuyến tính dương).`,
              String.raw`Tính $4$ tổng cơ bản $\sum x_i, \sum y_i, \sum x_i^2, \sum x_i y_i$ bằng máy tính ở chế độ thống kê 2 biến, sau đó tính $S_{xx}, S_{xy}$ rồi suy ra $\hat{\beta}_1, \hat{\beta}_0$. Giữ $6$ chữ số ở $\hat{\beta}_1$ khi tính $\hat{\beta}_0$ vì $\bar{x} \approx 443.85$ khá lớn.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Câu (a) — Nhận xét biểu đồ phân tán (Scatter plot)',
                content: String.raw`Biểu diễn $13$ điểm $(x_i, y_i)$ trên hệ trục $Oxy$ với trục hoành là diện tích lá $X \in [371;\; 550]\ \text{cm}^2$ và trục tung là trọng lượng khô $Y \in [1.89;\; 2.46]\ \text{g}$: các điểm phân bố xoay quanh một đường thẳng dốc lên từ trái sang phải, không có điểm ngoại lai cực đoan hay độ cong rõ rệt $\implies$ mô hình hồi quy tuyến tính đơn $Y = \beta_0 + \beta_1 x + \epsilon$ là phù hợp.`,
              },
              {
                type: 'formula',
                title: String.raw`2. Câu (b) — Tính các tổng mẫu và ước lượng OLS ($\hat{\beta}_1, \hat{\beta}_0$)`,
                formula: String.raw`\begin{aligned}
n &= 13, \quad \sum_{i=1}^{13} x_i = 5770 \implies \bar{x} = \frac{5770}{13} \approx 443.8462\ \text{cm}^2 \\
\sum_{i=1}^{13} y_i &= 28.26 \implies \bar{y} = \frac{28.26}{13} \approx 2.1738\ \text{g} \\
\sum_{i=1}^{13} x_i^2 &= 2589458, \qquad \sum_{i=1}^{13} x_i y_i = 12625.99 \\
S_{xx} &= 2589458 - \frac{5770^2}{13} \approx 28465.6923 \\
S_{xy} &= 12625.99 - \frac{5770 \times 28.26}{13} \approx 82.8977 \\
\hat{\beta}_1 &= \frac{S_{xy}}{S_{xx}} \approx \frac{82.897692}{28465.692308} \approx 0.002912 \approx 0.0029 \\
\hat{\beta}_0 &= \bar{y} - \hat{\beta}_1\bar{x} \approx 2.173846 - 0.0029122 \times 443.846154 \approx 0.8813 \\
\hat{y} &\approx 0.8813 + 0.0029 x
\end{aligned}`,
                condition: String.raw`**Ý nghĩa $\hat{\beta}_1 \approx 0.0029$:** Trong phạm vi diện tích lá $371$–$550\ \text{cm}^2$, khi tổng diện tích lá tăng thêm $1\ \text{cm}^2$ thì trọng lượng khô trung bình của cây đậu nành tăng khoảng $0.0029\ \text{g}$ (tức tăng $100\ \text{cm}^2$ diện tích lá thì trọng lượng khô tăng khoảng $0.29\ \text{g}$). Đường thẳng OLS đi qua trọng tâm $(443.8462;\; 2.1738)$ và có $\sum_{i=1}^{13} e_i = 0$.`,
              },
            ],
            pitfalls: [
              String.raw`Làm tròn sớm $\hat{\beta}_1 \approx 0.0029$ rồi nhân với $\bar{x} = 443.8462$ sẽ ra $\hat{\beta}_0 \approx 0.8867$ (lệch tới $0.0054\ \text{g}$ so với giá trị đúng $0.8813$!). Luôn giữ ít nhất $6$ chữ số khi $\hat{\beta}_1$ rất nhỏ và $\bar{x}$ lớn.`,
              String.raw`Nhập nhầm $2.06$ với $2.07$ hoặc thiếu một trong $13$ cặp số liệu (luôn kiểm tra lại $\sum x_i = 5770$ và $\sum y_i = 28.26$).`,
            ],
          },
          {
            id: 'mth00044-c8-ex2',
            title: 'Ví dụ 1a (Slide 39) — Tìm đường thẳng hồi quy OLS với dữ liệu có giá trị âm',
            difficulty: 'basic',
            problem: String.raw`Xét mẫu ngẫu nhiên gồm $10$ cặp giá trị $(x_i, y_i)$ cho bởi bảng:
- $x$: $-1,\; 0,\; 2,\; -2,\; 5,\; 6,\; 8,\; 11,\; 12,\; -3$
- $y$: $-5,\; -4,\; 2,\; -7,\; 6,\; 9,\; 13,\; 21,\; 20,\; -9$

Tìm phương trình đường thẳng hồi quy tuyến tính đơn $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ và kiểm chứng tính chất $\sum_{i=1}^{10} e_i = 0$.`,
            thinkingSteps: [
              String.raw`Cẩn thận dấu âm khi tính $\sum x_i$, $\sum y_i$, và đặc biệt là $\sum x_i y_i$ (tích hai số âm ra số dương: $(-1)(-5)=5$, $(-2)(-7)=14$, $(-3)(-9)=27$).`,
              String.raw`Bình phương của số âm luôn dương: $(-1)^2 = 1$, $(-2)^2 = 4$, $(-3)^2 = 9$. Tính chính xác $S_{xx}, S_{xy}$ rồi suy ra $\hat{\beta}_1, \hat{\beta}_0$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính các tổng mẫu, $S_{xx}$, $S_{xy}$ và đường thẳng OLS`,
                formula: String.raw`\begin{aligned}
n &= 10, \quad \sum_{i=1}^{10} x_i = 38 \implies \bar{x} = 3.8, \qquad \sum_{i=1}^{10} y_i = 46 \implies \bar{y} = 4.6 \\
\sum_{i=1}^{10} x_i^2 &= 408, \qquad \sum_{i=1}^{10} y_i^2 = 1302, \qquad \sum_{i=1}^{10} x_i y_i = 709 \\
S_{xx} &= 408 - 10(3.8)^2 = 408 - 144.4 = 263.6 \\
S_{xy} &= 709 - 10(3.8)(4.6) = 709 - 174.8 = 534.2 \\
\hat{\beta}_1 &= \frac{534.2}{263.6} \approx 2.0266 \\
\hat{\beta}_0 &= 4.6 - \frac{534.2}{263.6}\times 3.8 \approx -3.1009 \\
\hat{y} &\approx -3.1009 + 2.0266 x
\end{aligned}`,
                condition: String.raw`Kiểm tra: tại $x = \bar{x} = 3.8$, $\hat{y}(3.8) \approx -3.100910 + 2.026555 \times 3.8 \approx 4.6 = \bar{y}$, nên $\sum_{i=1}^{10} e_i = \sum y_i - n\hat{\beta}_0 - \hat{\beta}_1\sum x_i = 0$.`,
              },
            ],
            pitfalls: [
              String.raw`Bấm nhầm dấu trừ ở $-1^2$ thành $-1$ thay vì $(-1)^2 = +1$ trên máy tính cầm tay.`,
              String.raw`Quên dấu âm của $\hat{\beta}_0 \approx -3.1009$ khi viết phương trình $\hat{y} = -3.1009 + 2.0266 x$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt rạch ròi biến phụ thuộc $Y$ (liên tục) và biến giải thích $X$ trước khi bấm máy.`,
          String.raw`Nắm vững 3 giả định của sai số ngẫu nhiên $\epsilon_i$: độc lập, $\mathbb{E}(\epsilon_i) = 0$ & $\operatorname{Var}(\epsilon_i) = \sigma^2$ không đổi, phân phối chuẩn.`,
          String.raw`Thuộc công thức $\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}$ và $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$ (luôn giữ độ chính xác cao ở bước trung gian).`,
          String.raw`Nhớ 2 tính chất bất biến của đường OLS: đi qua $(\bar{x}, \bar{y})$ và tổng thặng dư $\sum e_i = 0$.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c8-fc1',
            question: String.raw`Nêu phương trình mô hình hồi quy tuyến tính đơn và 3 giả định đối với thành phần sai số $\epsilon_i$.`,
            answer: String.raw`$Y_i = \beta_0 + \beta_1 x_i + \epsilon_i$ ($i = 1, \dots, n$), với: (1) các $\epsilon_i$ độc lập nhau; (2) $\mathbb{E}(\epsilon_i) = 0$ và $\operatorname{Var}(\epsilon_i) = \sigma^2$ không đổi; (3) $\epsilon_i \sim \mathcal{N}(0, \sigma^2)$. Suy ra $Y \mid x \sim \mathcal{N}(\beta_0 + \beta_1 x, \sigma^2)$.`,
            tag: 'Định nghĩa',
          },
          {
            id: 'mth00044-c8-fc2',
            question: String.raw`Thặng dư (residual) $e_i$ là gì? Phương pháp bình phương bé nhất (OLS) cực tiểu hóa đại lượng nào?`,
            answer: String.raw`Thặng dư thứ $i$ là độ lệch giữa quan trắc và dự báo: $e_i = y_i - \hat{y}_i = y_i - (\hat{\beta}_0 + \hat{\beta}_1 x_i)$. Phương pháp OLS tìm $\hat{\beta}_0, \hat{\beta}_1$ sao cho $SSE = \sum_{i=1}^n e_i^2$ đạt giá trị nhỏ nhất.`,
            tag: 'Công thức',
          },
          {
            id: 'mth00044-c8-fc3',
            question: String.raw`Viết công thức ước lượng OLS cho $\hat{\beta}_1, \hat{\beta}_0$ và giá trị của tổng thặng dư $\sum_{i=1}^n e_i$.`,
            answer: String.raw`$\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}} = \frac{\sum x_i y_i - n\bar{x}\bar{y}}{\sum x_i^2 - n\bar{x}^2}$, $\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$. Với đường OLS, tổng các thặng dư luôn bằng $0$: $\sum_{i=1}^n e_i = 0$.`,
            tag: 'Công thức',
          },
          {
            id: 'mth00044-c8-fc4',
            question: String.raw`Ý nghĩa thực tế của hệ số góc $\hat{\beta}_1$ trong đường hồi quy $\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$ là gì?`,
            answer: String.raw`Trong phạm vi miền dữ liệu khảo sát, khi biến giải thích $X$ tăng thêm $1$ đơn vị thì giá trị trung bình của biến phụ thuộc $Y$ thay đổi (tăng nếu $\hat{\beta}_1 > 0$, giảm nếu $\hat{\beta}_1 < 0$) một lượng khoảng $|\hat{\beta}_1|$ đơn vị.`,
            tag: 'Diễn giải',
          },
        ],
      },

      // =====================================================================
      // TOPIC 8.2 — SST/SSR/SSE, R², Ước lượng σ² (MSE) & Tính chất BPBN
      // (Slides 16–27)
      // =====================================================================
      {
        id: 'MTH00044-c8-t2',
        title:
          'Phân tích biến thiên (SST, SSR, SSE), Hệ số xác định R², Ước lượng σ² (MSE) & Định lý Gauss–Markov',
        summary:
          'Phân rã tổng bình phương SST = SSR + SSE, hệ số xác định R² và 3 mức độ phù hợp, ước lượng không chệch σ̂² = MSE = SSE/(n-2) từ phân phối χ²(n-2), sai số chuẩn của mô hình và các ước lượng β̂₀, β̂₁ theo Định lý 1 & Định lý Gauss–Markov.',
        keywords: [
          'SST',
          'SSR',
          'SSE',
          'hệ số xác định',
          'R bình phương',
          'MSE',
          'ước lượng phương sai sai số',
          'sai số chuẩn',
          'Gauss-Markov',
          'BLUE',
          'ước lượng không chệch tốt nhất',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Phân rã độ đo sự biến thiên: SST, SSR và SSE (Slides 16–17)',
            formula: String.raw`\begin{aligned}
SST &= \sum_{i=1}^{n}(y_i - \bar{y})^2 = \sum_{i=1}^{n} y_i^2 - n\bar{y}^2 \\
SSR &= \sum_{i=1}^{n}(\hat{y}_i - \bar{y})^2 = \hat{\beta}_1 S_{xy} = \hat{\beta}_1^2 S_{xx} \\
SSE &= \sum_{i=1}^{n}(y_i - \hat{y}_i)^2 = SST - \hat{\beta}_1 S_{xy} \\
SST &= SSR + SSE
\end{aligned}`,
            condition: String.raw`$SST$ (Total Sum of Squares) đo tổng biến thiên của $y_i$ quanh $\bar{y}$; $SSR$ (Regression Sum of Squares) đo phần biến thiên giải thích được bởi quan hệ tuyến tính với $X$; $SSE$ (Error Sum of Squares) đo phần biến thiên còn lại do sai số / yếu tố khác.`,
          },
          {
            type: 'formula',
            title: 'Hệ số xác định R² (Slides 18–21)',
            formula: String.raw`R^2 = \frac{SSR}{SST} = 1 - \frac{SSE}{SST} = \frac{S_{xy}^2}{S_{xx}\,SST}, \qquad 0 \le R^2 \le 1`,
            condition: String.raw`$R^2$ là tỷ lệ tổng sự biến thiên của biến phụ thuộc $Y$ được giải thích bởi biến giải thích $X$ trong mô hình hồi quy tuyến tính.`,
          },
          {
            type: 'table',
            title: 'Diễn giải 3 trạng thái của hệ số xác định R² (Slides 19–21)',
            headers: ['Giá trị $R^2$', 'Hình dạng biểu đồ phân tán', 'Ý nghĩa đối với mối liên hệ $X$ và $Y$'],
            rows: [
              [
                String.raw`$R^2 = 1$`,
                'Mọi điểm nằm khít hoàn toàn trên đường thẳng hồi quy (dốc lên hoặc dốc xuống).',
                String.raw`Mối liên hệ tuyến tính hoàn hảo: $100\%$ sự biến thiên của $Y$ được giải thích bởi $X$ ($SSE = 0$).`,
              ],
              [
                String.raw`$0 < R^2 < 1$`,
                'Các điểm phân tán xung quanh đường thẳng có độ dốc khác $0$.',
                String.raw`Một phần ($100R^2\%$) biến thiên của $Y$ được giải thích bởi $X$; phần còn lại do yếu tố khác. $R^2$ càng gần $1$, mô hình giải thích càng tốt.`,
              ],
              [
                String.raw`$R^2 = 0$`,
                String.raw`Đường hồi quy nằm ngang $\hat{y} = \bar{y}$, các điểm dàn ngang không theo xu hướng dốc.`,
                String.raw`Không có mối liên hệ tuyến tính giữa $X$ và $Y$ ($0\%$ biến thiên của $Y$ được giải thích bởi $X$).`,
              ],
            ],
          },
          {
            type: 'formula',
            title: 'Ước lượng phương sai σ² của sai số (MSE) và Sai số chuẩn hồi quy (Slides 22–25)',
            formula: String.raw`\begin{aligned}
\frac{SSE}{\sigma^2} &\sim \chi^2(n - 2) \implies \mathbb{E}\!\left[\frac{SSE}{n - 2}\right] = \sigma^2 \\
\hat{\sigma}^2 &= MSE = \frac{SSE}{n - 2} = \frac{SST - \hat{\beta}_1 S_{xy}}{n - 2} \\
\hat{\sigma} &= \sqrt{MSE} = \sqrt{\frac{SSE}{n - 2}}
\end{aligned}`,
            condition: String.raw`**Định nghĩa 1 (Slide 23):** $MSE = \frac{SSE}{n-2}$ (Mean Squares Error) là **ước lượng không chệch** cho phương sai $\sigma^2$ của thành phần sai số. Đại lượng $\hat{\sigma} = \sqrt{\frac{SSE}{n-2}}$ (slide ký hiệu $SE(\hat{\sigma})$) đo độ phân tán trung bình của các giá trị quan trắc $y_i$ quanh đường thẳng hồi quy ($SE$ càng nhỏ, các điểm càng bám sát đường thẳng).`,
          },
          {
            type: 'formula',
            title: 'Định lý 1, Định nghĩa 2 & Định lý 2 (Gauss–Markov) về β̂₀ và β̂₁ (Slides 26–27)',
            formula: String.raw`\begin{aligned}
\hat{\beta}_0 &\sim \mathcal{N}\!\left(\beta_0,\; \left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)\sigma^2\right), \qquad SE(\hat{\beta}_0) = \sqrt{\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)\hat{\sigma}^2} \qquad (9, 11) \\
\hat{\beta}_1 &\sim \mathcal{N}\!\left(\beta_1,\; \frac{\sigma^2}{S_{xx}}\right), \qquad SE(\hat{\beta}_1) = \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}} \qquad (10, 12)
\end{aligned}`,
            condition: String.raw`**Định lý 2 (Gauss–Markov):** Trong lớp tất cả các ước lượng tuyến tính không chệch của $\beta_0$ và $\beta_1$, các ước lượng bình phương bé nhất $\hat{\beta}_0$ và $\hat{\beta}_1$ có phương sai bé nhất (**BLUE** — Best Linear Unbiased Estimators).`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý nhỏ về thuật ngữ trên Slide 16 & Slide 24',
            content: String.raw`Slide 16 có lỗi chính tả nhẹ *"Toatal Sum of Squares"* (đúng: **Total Sum of Squares**). Slide 24 ghi *"Sai số chuẩn (Standard Error) của $\hat{\sigma}^2$: $SE(\hat{\sigma}) = \sqrt{\frac{SSE}{n-2}}$"* — hiểu chính xác theo thống kê là **sai số chuẩn của ước lượng hồi quy** (ước lượng độ lệch chuẩn $\hat{\sigma}$ của sai số $\epsilon$, đơn vị giống biến $Y$), không phải sai số chuẩn của phương sai $\hat{\sigma}^2$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao MSE phải chia cho (n - 2) thay vì n hay (n - 1)?',
              content: String.raw`Ở Chương 4–5, tính phương sai mẫu $s^2 = \frac{1}{n-1}\sum(x_i-\bar{x})^2$ mất $1$ bậc tự do vì ta phải ước lượng $1$ tham số ($\mu$ bằng $\bar{x}$). Trong hồi quy tuyến tính đơn, để tính thặng dư $e_i = y_i - (\hat{\beta}_0 + \hat{\beta}_1 x_i)$, ta đã ước lượng **2 tham số** ($\beta_0$ và $\beta_1$) nên các thặng dư thỏa $2$ ràng buộc tuyến tính ($\sum e_i = 0$ và $\sum x_i e_i = 0$). Do đó chỉ còn đúng **$n - 2$ bậc tự do** độc lập, và $\frac{SSE}{\sigma^2} \sim \chi^2(n-2)$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh đẳng thức phân rã SST = SSR + SSE (Slides 16–17)',
              formula: String.raw`\begin{aligned}
\sum_{i=1}^{n}(y_i - \bar{y})^2 &= \sum_{i=1}^{n}\big[(y_i - \hat{y}_i) + (\hat{y}_i - \bar{y})\big]^2 \\
&= \sum_{i=1}^{n}(y_i - \hat{y}_i)^2 + \sum_{i=1}^{n}(\hat{y}_i - \bar{y})^2 + 2\sum_{i=1}^{n}(y_i - \hat{y}_i)(\hat{y}_i - \bar{y}) \\
\sum_{i=1}^{n} e_i(\hat{y}_i - \bar{y}) &= \sum_{i=1}^{n} e_i\,\hat{\beta}_1(x_i - \bar{x}) = \hat{\beta}_1\underbrace{\sum_{i=1}^{n} e_i x_i}_{=\,0} - \hat{\beta}_1\bar{x}\underbrace{\sum_{i=1}^{n} e_i}_{=\,0} = 0 \\
\implies SST &= SSE + SSR, \qquad SSR = \hat{\beta}_1^2\sum_{i=1}^{n}(x_i - \bar{x})^2 = \hat{\beta}_1^2 S_{xx} = \hat{\beta}_1 S_{xy}
\end{aligned}`,
              condition: String.raw`Nhờ hai phương trình chuẩn OLS ($\sum e_i = 0$ và $\sum e_i x_i = 0$), tích chéo triệt tiêu hoàn toàn, cho phép tính nhanh $SSE = SST - \hat{\beta}_1 S_{xy}$ mà không cần tính từng $e_i^2$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề yêu cầu tính $SSE$, ước lượng phương sai sai số $\hat{\sigma}^2$ ($MSE$), hoặc sai số chuẩn $SE(\hat{\beta}_0), SE(\hat{\beta}_1)$`,
              method: String.raw`Tính $SST = \sum y_i^2 - n\bar{y}^2$ $\to$ $SSE = SST - \hat{\beta}_1 S_{xy}$ (nhanh & chính xác, nhớ giữ $\hat{\beta}_1$ chưa làm tròn!) $\to$ $\hat{\sigma}^2 = \frac{SSE}{n-2}$ $\to$ thay vào $SE(\hat{\beta}_1) = \sqrt{\hat{\sigma}^2/S_{xx}}$ và $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}})}$.`,
            },
            {
              signal: String.raw`Đề cho câu lý thuyết về tính tối ưu của ước lượng OLS ($\hat{\beta}_0, \hat{\beta}_1$)`,
              method: String.raw`Nhớ Định lý Gauss–Markov: OLS là ước lượng **tuyến tính, không chệch, phương sai nhỏ nhất** (BLUE). Muốn giảm $\operatorname{Var}(\hat{\beta}_1) = \sigma^2/S_{xx}$, cần tăng cỡ mẫu $n$ hoặc mở rộng độ phân tán $S_{xx}$ của biến $X$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c8-ex3',
            title: 'Ví dụ cây đậu nành (tiếp Slides 15–27) — Tính SST, SSR, SSE, R², MSE và SE(β̂₀), SE(β̂₁)',
            difficulty: 'medium',
            problem: String.raw`Tiếp tục bộ dữ liệu $n = 13$ cây đậu nành ở Slide 15 ($\sum x_i = 5770$, $\sum y_i = 28.26$, $\sum x_i^2 = 2589458$, $\sum y_i^2 = 61.7966$, $\sum x_i y_i = 12625.99$; đã biết $S_{xx} \approx 28465.6923$, $S_{xy} \approx 82.8977$, $\hat{\beta}_1 \approx 0.002912$).

(a) Tính $SST$, $SSR$, $SSE$ và hệ số xác định $R^2$; nhận xét mức độ phù hợp của mô hình.
(b) Tìm ước lượng không chệch $\hat{\sigma}^2$ ($MSE$) của phương sai sai số và sai số chuẩn hồi quy $\hat{\sigma}$.
(c) Tính các sai số chuẩn $SE(\hat{\beta}_1)$ và $SE(\hat{\beta}_0)$.`,
            thinkingSteps: [
              String.raw`Giữ $6$ chữ số cho $\hat{\beta}_1 = 0.002912197$ khi nhân với $S_{xy} = 82.897692$ để $SSR$ và $SSE$ không bị sai lệch tích lũy.`,
              String.raw`Bậc tự do của sai số là $n - 2 = 13 - 2 = 11$. Kiểm tra nhanh $0 \le SSE \le SST$ và $R^2 = SSR/SST \in [0, 1]$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Câu (a) — Tính $SST$, $SSR$, $SSE$ và $R^2$`,
                formula: String.raw`\begin{aligned}
SST &= \sum_{i=1}^{13} y_i^2 - \frac{\left(\sum y_i\right)^2}{13} = 61.7966 - \frac{28.26^2}{13} \approx 0.363708 \approx 0.3637 \\
SSR &= \hat{\beta}_1 S_{xy} = \frac{S_{xy}^2}{S_{xx}} \approx \frac{(82.897692)^2}{28465.692308} \approx 0.241414 \approx 0.2414 \\
SSE &= SST - SSR \approx 0.363708 - 0.241414 \approx 0.122293 \approx 0.1223 \\
R^2 &= \frac{SSR}{SST} \approx \frac{0.241414}{0.363708} \approx 0.6638
\end{aligned}`,
                condition: String.raw`**Nhận xét:** Khoảng **$66.38\%$** sự biến thiên của trọng lượng khô cây đậu nành được giải thích bởi mối quan hệ tuyến tính với tổng diện tích lá ($33.62\%$ còn lại do các yếu tố sinh trưởng khác và sai số ngẫu nhiên).`,
              },
              {
                type: 'formula',
                title: String.raw`2. Câu (b) & (c) — Tính $\hat{\sigma}^2$ ($MSE$), $\hat{\sigma}$, $SE(\hat{\beta}_1)$ và $SE(\hat{\beta}_0)$`,
                formula: String.raw`\begin{aligned}
\hat{\sigma}^2 &= MSE = \frac{SSE}{n - 2} \approx \frac{0.122293}{11} \approx 0.011118 \approx 0.0111 \\
\hat{\sigma} &= \sqrt{MSE} \approx \sqrt{0.011118} \approx 0.1054\ \text{g} \\
SE(\hat{\beta}_1) &= \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}} \approx \sqrt{\frac{0.011118}{28465.692308}} \approx 0.000625 \\
SE(\hat{\beta}_0) &= \sqrt{\hat{\sigma}^2\left(\frac{1}{13} + \frac{\bar{x}^2}{S_{xx}}\right)} \approx \sqrt{0.011118\left(\frac{1}{13} + \frac{443.846154^2}{28465.692308}\right)} \approx 0.2789
\end{aligned}`,
                condition: String.raw`Lưu ý vì $SE(\hat{\beta}_1) \approx 0.000625$ rất nhỏ nên cần giữ đủ $6$ chữ số thập phân (tránh làm tròn thành $0.0006$ nếu còn dùng tiếp cho KTC và kiểm định!).`,
              },
            ],
            pitfalls: [
              String.raw`Chia $SSE$ cho $n - 1 = 12$ hoặc $n = 13$ thay vì $n - 2 = 11$ khi tính $\hat{\sigma}^2 = MSE$.`,
              String.raw`Tính $SSE = SST - \hat{\beta}_1 S_{xy}$ bằng $\hat{\beta}_1$ đã làm tròn thô ($0.0029$) sẽ cho $SSE \approx 0.1233$ lệch mất gần $1\%$.`,
            ],
          },
          {
            id: 'mth00044-c8-ex4',
            title: 'Ví dụ 1b (Slide 39) — Ước lượng σ̂² (MSE), R² và sai số chuẩn của β̂₀, β̂₁',
            difficulty: 'basic',
            problem: String.raw`Với bộ dữ liệu $n = 10$ cặp $(x_i, y_i)$ của Ví dụ 1 (Slide 39: $\bar{x} = 3.8$, $\bar{y} = 4.6$, $\sum y_i^2 = 1302$, $S_{xx} = 263.6$, $S_{xy} = 534.2$, $\hat{\beta}_1 \approx 2.0266$, $\hat{\beta}_0 \approx -3.1009$):

(a) Tính $SST$, $SSR$, $SSE$ và hệ số xác định $R^2$.
(b) Tìm ước lượng không chệch $\hat{\sigma}^2$ cho phương sai $\sigma^2$ của sai số ngẫu nhiên, cùng $SE(\hat{\beta}_0)$ và $SE(\hat{\beta}_1)$.`,
            thinkingSteps: [
              String.raw`Tính chính xác $SST = 1302 - 10(4.6)^2 = 1090.4$ và $SSR = S_{xy}^2 / S_{xx} = 534.2^2 / 263.6 \approx 1082.5859$, từ đó lấy hiệu ra $SSE \approx 7.8141$.`,
              String.raw`Với $n = 10$, bậc tự do của sai số là $n - 2 = 8$, tính $\hat{\sigma}^2 = SSE/8 \approx 0.9768$ rồi suy ra $SE(\hat{\beta}_1)$ và $SE(\hat{\beta}_0)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính $SST, SSR, SSE, R^2$ và ước lượng $\hat{\sigma}^2$, $SE(\hat{\beta}_0)$, $SE(\hat{\beta}_1)$`,
                formula: String.raw`\begin{aligned}
SST &= 1302 - 10(4.6)^2 = 1302 - 211.6 = 1090.4 \\
SSR &= \frac{S_{xy}^2}{S_{xx}} = \frac{534.2^2}{263.6} \approx 1082.5859 \\
SSE &= SST - SSR \approx 1090.4 - 1082.585888 \approx 7.814112 \approx 7.8141 \\
R^2 &= \frac{SSR}{SST} \approx \frac{1082.585888}{1090.4} \approx 0.9928 \\
\hat{\sigma}^2 &= MSE = \frac{SSE}{n - 2} \approx \frac{7.814112}{8} \approx 0.9768, \qquad \hat{\sigma} \approx 0.9883 \\
SE(\hat{\beta}_1) &= \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}} \approx \sqrt{\frac{0.976764}{263.6}} \approx 0.0609 \\
SE(\hat{\beta}_0) &= \sqrt{\hat{\sigma}^2\left(\frac{1}{10} + \frac{3.8^2}{263.6}\right)} \approx \sqrt{0.976764 \times 0.154780} \approx 0.3888
\end{aligned}`,
                condition: String.raw`Mô hình giải thích tới **$99.28\%$** biến thiên của $Y$, phương sai sai số ước lượng $\hat{\sigma}^2 \approx 0.9768$ (độ lệch chuẩn sai số $\hat{\sigma} \approx 0.9883$).`,
              },
            ],
            pitfalls: [
              String.raw`Thay $\hat{\beta}_1 = 2.0266$ đã làm tròn vào $SSE = 1090.4 - 2.0266 \times 534.2 = 7.7903$ làm lệch $\hat{\sigma}^2$ thành $0.9738$ thay vì $0.9768$ — luôn dùng công thức $SSR = S_{xy}^2 / S_{xx}$ để tránh sai số dây chuyền!`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc đẳng thức $SST = SSR + SSE$ và công thức tính nhanh $SSE = SST - \frac{S_{xy}^2}{S_{xx}}$.`,
          String.raw`Biết diễn giải $R^2 = \frac{SSR}{SST} \in [0, 1]$ theo tỷ lệ phần trăm biến thiên của $Y$ được $X$ giải thích.`,
          String.raw`Nhớ bậc tự do của $SSE$ là $n - 2$: $\hat{\sigma}^2 = MSE = \frac{SSE}{n-2}$.`,
          String.raw`Thuộc công thức $SE(\hat{\beta}_1) = \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}}$ và $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)}$ (có $\frac{1}{n}$, KHÔNG phải $1$!).`,
        ],
        flashcards: [
          {
            id: 'mth00044-c8-fc5',
            question: String.raw`Viết đẳng thức phân rã tổng bình phương và công thức hệ số xác định $R^2$.`,
            answer: String.raw`$SST = SSR + SSE$, với $SST = \sum(y_i - \bar{y})^2$, $SSR = \sum(\hat{y}_i - \bar{y})^2 = \hat{\beta}_1 S_{xy}$, $SSE = \sum(y_i - \hat{y}_i)^2 = SST - \hat{\beta}_1 S_{xy}$. Hệ số xác định: $R^2 = \frac{SSR}{SST} = 1 - \frac{SSE}{SST} \in [0, 1]$.`,
            tag: 'Công thức',
          },
          {
            id: 'mth00044-c8-fc6',
            question: String.raw`Ước lượng không chệch cho phương sai $\sigma^2$ của sai số trong hồi quy tuyến tính đơn là gì và có phân phối liên quan nào?`,
            answer: String.raw`Vì $\frac{SSE}{\sigma^2} \sim \chi^2(n-2)$, ước lượng không chệch của $\sigma^2$ là $MSE = \hat{\sigma}^2 = \frac{SSE}{n-2}$.`,
            tag: 'Định nghĩa',
          },
          {
            id: 'mth00044-c8-fc7',
            question: String.raw`Viết công thức kỳ vọng, phương sai và sai số chuẩn của $\hat{\beta}_0$ và $\hat{\beta}_1$.`,
            answer: String.raw`$\mathbb{E}(\hat{\beta}_0) = \beta_0$, $\operatorname{Var}(\hat{\beta}_0) = \left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)\sigma^2$, $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)}$; $\mathbb{E}(\hat{\beta}_1) = \beta_1$, $\operatorname{Var}(\hat{\beta}_1) = \frac{\sigma^2}{S_{xx}}$, $SE(\hat{\beta}_1) = \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}}$.`,
            tag: 'Định lý 1',
          },
          {
            id: 'mth00044-c8-fc8',
            question: String.raw`Định lý Gauss–Markov (Định lý 2) phát biểu điều gì về ước lượng BPBN $\hat{\beta}_0, \hat{\beta}_1$?`,
            answer: String.raw`Trong mô hình hồi quy tuyến tính đơn $Y = \beta_0 + \beta_1 x + \epsilon$, các ước lượng bình phương bé nhất $\hat{\beta}_0, \hat{\beta}_1$ là các ước lượng tuyến tính không chệch tốt nhất (có phương sai nhỏ nhất — BLUE).`,
            tag: 'Định lý 2',
          },
        ],
      },

      // =====================================================================
      // TOPIC 8.3 — Khoảng tin cậy cho β₀, β₁, μ_{Y|x₀} & Khoảng dự đoán Y₀
      // (Slides 28–39)
      // =====================================================================
      {
        id: 'MTH00044-c8-t3',
        title:
          'Khoảng tin cậy cho β₀, β₁, Trung bình biến đáp ứng E(Y|x₀) & Khoảng dự đoán giá trị mới Y₀',
        summary:
          'Xây dựng các thống kê Student t(n-2) và khoảng tin cậy 100(1-α)% cho hệ số góc β₁, hệ số chặn β₀, giá trị trung bình biến đáp ứng E(Y|x₀), cùng khoảng dự đoán cho một quan trắc mới Y₀ tại x₀.',
        keywords: [
          'khoảng tin cậy hệ số hồi quy',
          'khoảng tin cậy trung bình biến đáp ứng',
          'khoảng dự đoán',
          'prediction interval',
          'confidence interval',
          'Student t',
          'n-2 bậc tự do',
          'quan trắc mới',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Khoảng tin cậy 100(1 - α)% cho hệ số hồi quy β₁ và β₀ (Slides 28–30)',
            formula: String.raw`\begin{aligned}
T_{\beta_1} &= \frac{\hat{\beta}_1 - \beta_1}{SE(\hat{\beta}_1)} \sim t(n - 2), \qquad T_{\beta_0} = \frac{\hat{\beta}_0 - \beta_0}{SE(\hat{\beta}_0)} \sim t(n - 2) \qquad (13, 14) \\
\text{CI}_{1-\alpha}(\beta_1) &: \hat{\beta}_1 - t_{\alpha/2}^{n-2}\,SE(\hat{\beta}_1) \le \beta_1 \le \hat{\beta}_1 + t_{\alpha/2}^{n-2}\,SE(\hat{\beta}_1) \qquad (15) \\
\text{CI}_{1-\alpha}(\beta_0) &: \hat{\beta}_0 - t_{\alpha/2}^{n-2}\,SE(\hat{\beta}_0) \le \beta_0 \le \hat{\beta}_0 + t_{\alpha/2}^{n-2}\,SE(\hat{\beta}_0) \qquad (16)
\end{aligned}`,
            condition: String.raw`Ký hiệu $t_{\alpha/2}^{n-2}$ trên slide là **phân vị đuôi phải** mức $\alpha/2$ của phân phối $t(n-2)$, tức $P(T > t_{\alpha/2}^{n-2}) = \alpha/2$. Khi tra Bảng Student $t$ HCMUS Trang 91 / Phụ lục 2 (bảng đuôi trái $P(T \le t_{q;\; n-2}) = q$), tra cột **$q = 1 - \alpha/2$** với bậc tự do **$n - 2$**.`,
          },
          {
            type: 'formula',
            title: String.raw`Khoảng tin cậy $100(1 - \alpha)\%$ cho trung bình biến đáp ứng $\mu_{Y|x_0}$ (Slides 31–33)`,
            formula: String.raw`\begin{aligned}
\hat{\mu}_{Y|x_0} &= \hat{\beta}_0 + \hat{\beta}_1 x_0, \qquad \operatorname{Var}(\hat{\mu}_{Y|x_0}) = \left[\frac{1}{n} + \frac{(\bar{x} - x_0)^2}{S_{xx}}\right]\sigma^2 \\
SE(\hat{\mu}_{Y|x_0}) &= \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{(\bar{x} - x_0)^2}{S_{xx}}\right)} \qquad (17) \\
\text{CI}_{1-\alpha}(\mu_{Y|x_0}) &: \hat{\mu}_{Y|x_0} - t_{\alpha/2}^{n-2}\,SE(\hat{\mu}_{Y|x_0}) \le \mu_{Y|x_0} \le \hat{\mu}_{Y|x_0} + t_{\alpha/2}^{n-2}\,SE(\hat{\mu}_{Y|x_0}) \qquad (18)
\end{aligned}`,
            condition: String.raw`Ước lượng khoảng cho **giá trị kỳ vọng** $\mu_{Y|x_0} = \mathbb{E}(Y \mid x_0) = \beta_0 + \beta_1 x_0$ của toàn bộ các cá thể có cùng mức $x_0$.`,
          },
          {
            type: 'formula',
            title: 'Khoảng dự đoán 100(1 - α)% cho một giá trị quan trắc mới Y₀ tại x₀ (Slides 34–38)',
            formula: String.raw`\begin{aligned}
\hat{Y}_0 &= \hat{\beta}_0 + \hat{\beta}_1 x_0, \qquad \eta = Y_0 - \hat{Y}_0 \sim \mathcal{N}\!\left(0,\; \left[1 + \frac{1}{n} + \frac{(\bar{x} - x_0)^2}{S_{xx}}\right]\sigma^2\right) \\
SE(\hat{Y}_0) &= \sqrt{\frac{SSE}{n - 2}\left[1 + \frac{1}{n} + \frac{(\bar{x} - x_0)^2}{S_{xx}}\right]} \\
\text{PI}_{1-\alpha}(Y_0) &: \hat{Y}_0 - t_{\alpha/2}^{n-2}\,SE(\hat{Y}_0) \le Y_0 \le \hat{Y}_0 + t_{\alpha/2}^{n-2}\,SE(\hat{Y}_0) \qquad (22)
\end{aligned}`,
            condition: String.raw`Dự báo cho **một giá trị quan trắc đơn lẻ mới** $Y_0 = \beta_0 + \beta_1 x_0 + \epsilon_0$ (độc lập với mẫu đã dùng để ước lượng $\hat{\beta}_0, \hat{\beta}_1$).`,
          },
          {
            type: 'table',
            title: String.raw`So sánh KTC trung bình $\mu_{Y|x_0}$ vs Khoảng dự đoán cá thể mới $Y_0$ (Slides 34–35)`,
            headers: ['Tiêu chí', String.raw`KTC cho trung bình $\mu_{Y|x_0}$`, 'Khoảng dự đoán cho $Y_0$ mới'],
            rows: [
              [
                'Đối tượng ước lượng',
                String.raw`Tham số cố định $\mathbb{E}(Y \mid x_0) = \beta_0 + \beta_1 x_0$`,
                String.raw`Biến ngẫu nhiên mới $Y_0 = \beta_0 + \beta_1 x_0 + \epsilon_0$`,
              ],
              [
                'Tâm khoảng',
                String.raw`$\hat{\mu}_{Y|x_0} = \hat{\beta}_0 + \hat{\beta}_1 x_0$`,
                String.raw`$\hat{Y}_0 = \hat{\beta}_0 + \hat{\beta}_1 x_0$ (giống nhau!)`,
              ],
              [
                'Sai số chuẩn $SE$',
                String.raw`$\sqrt{\hat{\sigma}^2\left(\dfrac{1}{n} + \dfrac{(\bar{x}-x_0)^2}{S_{xx}}\right)}$`,
                String.raw`$\sqrt{\hat{\sigma}^2\left(\mathbf{1} + \dfrac{1}{n} + \dfrac{(\bar{x}-x_0)^2}{S_{xx}}\right)}$`,
              ],
              [
                'Độ rộng dải tin cậy',
                'Hẹp hơn (chỉ chứa bất định của đường hồi quy ước lượng)',
                String.raw`Luôn **rộng hơn** (chứa thêm phương sai nội tại $\sigma^2$ của quan trắc mới)`,
              ],
              [
                'Độ chính xác theo $x_0$',
                String.raw`Hẹp nhất tại $x_0 = \bar{x}$, loe rộng đối xứng khi $|x_0 - \bar{x}|$ tăng`,
                String.raw`Hẹp nhất tại $x_0 = \bar{x}$, loe rộng đối xứng khi $|x_0 - \bar{x}|$ tăng`,
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý lỗi tham chiếu trên Slide 30 & Slide 35',
            content: String.raw`Slide 30 ghi *"$SE(\hat{\beta}_0)$ và $SE(\hat{\beta}_1)$ cho bởi phương trình (9) và (10)"* — đúng phải là phương trình **(11) và (12)** ở Slide 27 (còn (9)–(10) ở Slide 26 là công thức phương sai lý thuyết theo $\sigma^2$). Trên hình minh họa Slide 35, hộp chữ $\hat{y} = \beta_0 + \beta_1 x_i$ in thiếu dấu mũ trên $\hat{\beta}_0, \hat{\beta}_1$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao Khoảng dự đoán cho Y₀ có thêm đúng số "1" trong căn?',
              content: String.raw`Sai số dự đoán $\eta = Y_0 - \hat{Y}_0$ chịu **2 nguồn bất định độc lập**: (1) ta chưa biết đường thẳng thật nên $\hat{Y}_0$ dao động với phương sai $\sigma^2(\frac{1}{n} + \frac{(\bar{x}-x_0)^2}{S_{xx}})$; (2) ngay cả khi biết chính xác đường thẳng thật ($n \to \infty$), một cá thể mới $Y_0$ vẫn nhảy quanh đường thẳng đó với phương sai riêng $\operatorname{Var}(Y_0) = \sigma^2$. Cộng hai phương sai độc lập ta được ngay hệ số **$1 + \frac{1}{n} + \frac{(\bar{x}-x_0)^2}{S_{xx}}$**!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất phân phối Student t(n - 2) cho hệ số hồi quy và dự báo (Slides 28–29, 32, 36–37)',
              formula: String.raw`\begin{aligned}
\text{With } Z &= \frac{\hat{\theta} - \theta}{\sqrt{\operatorname{Var}(\hat{\theta})}} \sim \mathcal{N}(0, 1) \text{ independent of } U = \frac{SSE}{\sigma^2} \sim \chi^2(n - 2): \\
T &= \frac{Z}{\sqrt{U / (n - 2)}} = \frac{\hat{\theta} - \theta}{SE(\hat{\theta})} \sim t(n - 2) \\
\operatorname{Var}(\eta) &= \operatorname{Var}(Y_0 - \hat{Y}_0) = \operatorname{Var}(Y_0) + \operatorname{Var}(\hat{Y}_0) = \sigma^2 + \sigma^2\left[\frac{1}{n} + \frac{(\bar{x} - x_0)^2}{S_{xx}}\right]
\end{aligned}`,
              condition: String.raw`Cấu trúc chung $T = Z / \sqrt{\chi^2(n-2)/(n-2)} \sim t(n-2)$ áp dụng đồng nhất cho cả $4$ đối tượng: $\beta_1$, $\beta_0$, $\mu_{Y|x_0}$ và $Y_0$ (chú ý $\beta_0 = \mu_{Y|0}$ nên công thức $SE(\hat{\beta}_0)$ chính là trường hợp đặc biệt $x_0 = 0$ của $SE(\hat{\mu}_{Y|x_0})$!).`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề hỏi "khoảng tin cậy cho **trung bình** $Y$ khi $x = x_0$" hoặc "kỳ vọng của $Y$ ứng với $x_0$"`,
              method: String.raw`Dùng $SE(\hat{\mu}_{Y|x_0}) = \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{(\bar{x}-x_0)^2}{S_{xx}}\right)}$ (KHÔNG có số $1$!).`,
            },
            {
              signal: String.raw`Đề hỏi "khoảng **dự đoán** tại $x = x_0$" hoặc "khoảng tin cậy cho một **giá trị quan trắc mới** $Y_0$ ứng với $x_0$"`,
              method: String.raw`Dùng $SE(\hat{Y}_0) = \sqrt{\hat{\sigma}^2\left(1 + \frac{1}{n} + \frac{(\bar{x}-x_0)^2}{S_{xx}}\right)}$ (CÓ số $1$!).`,
            },
            {
              signal: String.raw`Đề ghi chung chung "khoảng tin cậy $95\%$ cho $Y$ tại $x_0$" (như Ví dụ 3c Slide 58)`,
              method: String.raw`Kiểm tra ngữ cảnh xem đang hỏi trung bình $\mu_{Y|x_0}$ hay cá thể mới $Y_0$; nếu đề thi chưa nói rõ "trung bình" hay "quan trắc mới", nên tính cả hai hoặc nêu rõ giả định đối tượng ước lượng.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c8-ex5',
            title: 'Ví dụ 1c–1d (Slide 39) — KTC 95% cho β₀, β₁ và Khoảng dự đoán 95% tại x = 5',
            difficulty: 'medium',
            problem: String.raw`Tiếp tục Ví dụ 1 (Slide 39, $n = 10$ cặp số liệu; đã biết $\bar{x} = 3.8$, $S_{xx} = 263.6$, $\hat{\beta}_0 \approx -3.1009$, $\hat{\beta}_1 \approx 2.0266$, $\hat{\sigma}^2 \approx 0.9768$, $SE(\hat{\beta}_0) \approx 0.3888$, $SE(\hat{\beta}_1) \approx 0.0609$):

(c) Tìm khoảng tin cậy $95\%$ cho các hệ số $\beta_0$ và $\beta_1$.
(d) Tìm khoảng dự đoán $95\%$ tại $x_0 = 5$ (và so sánh độ rộng với KTC $95\%$ cho trung bình $\mu_{Y|5}$).`,
            thinkingSteps: [
              String.raw`Với $n = 10$ và độ tin cậy $95\%$ ($\alpha = 0.05$), tra Bảng Student $t$ (Phụ lục 2 / Trang 91) tại bậc tự do $df = n - 2 = 8$, cột đuôi trái $q = 1 - \alpha/2 = 0.975$ được $t_{0.025}^{8} = t_{0.975;\; 8} = 2.3060$.`,
              String.raw`Ở câu (d), tính tâm dự báo $\hat{Y}_0 = \hat{\beta}_0 + \hat{\beta}_1(5) \approx 7.0319$. Đề hỏi "khoảng dự đoán" nên bắt buộc dùng công thức **có số $1$** trong căn $SE(\hat{Y}_0)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Câu (c) — Khoảng tin cậy $95\%$ cho $\beta_0$ và $\beta_1$ ($df = 8$)`,
                formula: String.raw`\begin{aligned}
t_{0.025}^{8} &= t_{0.975;\; 8} = 2.3060 \\
\varepsilon_{\beta_0} &= 2.3060 \times 0.388823 \approx 0.8966 \\
\text{CI}_{95\%}(\beta_0) &: -3.100910 \pm 0.896628 \approx [-3.9975;\; -2.2043] \\
\varepsilon_{\beta_1} &= 2.3060 \times 0.060873 \approx 0.1404 \\
\text{CI}_{95\%}(\beta_1) &: 2.026555 \pm 0.140373 \approx [1.8862;\; 2.1669]
\end{aligned}`,
                condition: String.raw`Cả hai khoảng tin cậy $95\%$ đều không chứa $0$, gợi ý cả $\beta_0$ và $\beta_1$ đều khác $0$ có ý nghĩa thống kê ở mức $5\%$.`,
              },
              {
                type: 'formula',
                title: String.raw`2. Câu (d) — Khoảng dự đoán $95\%$ cho $Y_0$ tại $x_0 = 5$`,
                formula: String.raw`\begin{aligned}
\hat{Y}_0 &= -3.100910 + 2.026555 \times 5 \approx 7.0319 \\
SE(\hat{Y}_0) &= \sqrt{\hat{\sigma}^2\left(1 + \frac{1}{10} + \frac{(3.8 - 5)^2}{263.6}\right)} \approx \sqrt{0.976764 \times 1.105463} \approx 1.0391 \\
\varepsilon_{\text{PI}} &= 2.3060 \times 1.039123 \approx 2.3962 \\
\text{PI}_{95\%}(Y_0) &: 7.031866 \pm 2.396222 \approx [4.6356;\; 9.4281]
\end{aligned}`,
                condition: String.raw`**So sánh với KTC $95\%$ cho trung bình $\mu_{Y|5}$:** $SE(\hat{\mu}_{Y|5}) \approx \sqrt{0.976764 \times 0.105463} \approx 0.3210 \implies \text{CI}_{95\%}(\mu_{Y|5}) : 7.031866 \pm 0.740124 \approx [6.2917;\; 7.7720]$. Dễ thấy khoảng dự đoán $[4.6356;\; 9.4281]$ rộng gấp $3.24$ lần KTC trung bình!`,
              },
            ],
            pitfalls: [
              String.raw`Tra nhầm bậc tự do $n - 1 = 9$ thay vì $n - 2 = 8$ khi lấy $t_{0.975}$.`,
              String.raw`Quên số $1$ trong căn khi đề hỏi "khoảng dự đoán" (Prediction Interval) tại $x = 5$.`,
            ],
          },
          {
            id: 'mth00044-c8-ex6',
            title: 'Ví dụ 3c (Slide 58, Barbiturate) — Phân biệt KTC trung bình & Khoảng dự đoán tại x₀ = 4',
            difficulty: 'medium',
            problem: String.raw`Trong nghiên cứu ảnh hưởng của liều dùng barbiturate $X$ ($\text{mg/kg}$) lên thời gian ngủ $Y$ (giờ) trên $n = 8$ quan sát (Slide 58: $\bar{x} = 2.875$, $S_{xx} = 18.875$, $\hat{\beta}_0 \approx 0.9060$, $\hat{\beta}_1 \approx 0.3066$, $\hat{\sigma}^2 \approx 0.029029$):

Tìm khoảng tin cậy $95\%$ cho $Y$ nếu liều dùng $x_0 = 4\ \text{mg/kg}$ (trình bày cả hai trường hợp: trung bình $\mu_{Y|4}$ và một cá thể mới $Y_0$).`,
            thinkingSteps: [
              String.raw`Bậc tự do $df = n - 2 = 6$, tra Bảng Student $t$ cột $q = 0.975$ được $t_{0.025}^{6} = t_{0.975;\; 6} = 2.4469$.`,
              String.raw`Tính tâm ước lượng $\hat{y}(4) = \frac{684}{755} + \frac{463}{1510}(4) = \frac{322}{151} \approx 2.1325$ giờ. Vì đề ghi gọn "khoảng tin cậy $95\%$ cho $Y$", ta tính rõ cả $\text{CI}_{95\%}(\mu_{Y|4})$ (theo trung bình) lẫn $\text{PI}_{95\%}(Y_0)$ (cho một cá thể mới, cũng được Slide 38 gọi là "khoảng tin cậy cho giá trị dự báo mới $Y_0$").`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. KTC $95\%$ cho trung bình $\mu_{Y|4}$ và Khoảng dự đoán $95\%$ cho $Y_0$ tại $x_0 = 4\ \text{mg/kg}$`,
                formula: String.raw`\begin{aligned}
\hat{y}(4) &= \frac{684}{755} + \frac{463}{1510}\times 4 = \frac{322}{151} \approx 2.1325, \qquad t_{0.025}^{6} = 2.4469 \\
\frac{1}{8} + \frac{(2.875 - 4)^2}{18.875} &= 0.125 + \frac{1.265625}{18.875} \approx 0.192053 \\
SE(\hat{\mu}_{Y|4}) &\approx \sqrt{0.029029 \times 0.192053} \approx 0.0747 \\
\text{CI}_{95\%}(\mu_{Y|4}) &: 2.132450 \pm 0.182702 \approx [1.9497;\; 2.3152] \\
SE(\hat{Y}_0) &\approx \sqrt{0.029029 \times 1.192053} \approx 0.1860 \\
\text{PI}_{95\%}(Y_0) &: 2.132450 \pm 0.455177 \approx [1.6773;\; 2.5876]
\end{aligned}`,
                condition: String.raw`Đơn vị: giờ. Thời gian ngủ **trung bình** ở liều $4\ \text{mg/kg}$ nằm trong $[1.9497;\; 2.3152]$ giờ, còn thời gian ngủ của **một cá thể mới** dùng liều $4\ \text{mg/kg}$ được dự đoán nằm trong $[1.6773;\; 2.5876]$ giờ với độ tin cậy $95\%$.`,
              },
            ],
            pitfalls: [
              String.raw`Thay nhầm $\hat{\sigma} \approx 0.1704$ thay vì $\hat{\sigma}^2 \approx 0.029029$ vào bên trong dấu căn của $SE$.`,
              String.raw`Dùng $z_{0.975} = 1.96$ thay vì $t_{0.975;\; 6} = 2.4469$ — trong hồi quy tuyến tính đơn, khoảng tin cậy luôn dùng Student $t(n-2)$ vì $\sigma^2$ chưa biết!`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Luôn dùng phân phối Student $t$ với **$n - 2$ bậc tự do** và tra cột $q = 1 - \alpha/2$ trên Bảng Trang 91.`,
          String.raw`Nhớ mẹo: $SE(\hat{\beta}_0)$ chính là $SE(\hat{\mu}_{Y|x_0})$ đặt $x_0 = 0$.`,
          String.raw`Phân biệt rõ KTC trung bình $\mu_{Y|x_0}$ (KHÔNG có số $1$) với Khoảng dự đoán $Y_0$ (CÓ số $1$).`,
          String.raw`Kiểm tra tính hợp lý: Khoảng dự đoán luôn rộng hơn KTC trung bình tại cùng $x_0$, và cả hai đều nhận $\hat{y}(x_0)$ làm tâm.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c8-fc9',
            question: String.raw`Viết công thức khoảng tin cậy $100(1-\alpha)\%$ cho hệ số góc $\beta_1$ và hệ số chặn $\beta_0$.`,
            answer: String.raw`$\hat{\beta}_1 \pm t_{\alpha/2}^{n-2} SE(\hat{\beta}_1)$ và $\hat{\beta}_0 \pm t_{\alpha/2}^{n-2} SE(\hat{\beta}_0)$, trong đó $t_{\alpha/2}^{n-2} = t_{1-\alpha/2;\; n-2}$ là phân vị Student với $n-2$ bậc tự do.`,
            tag: 'Công thức',
          },
          {
            id: 'mth00044-c8-fc10',
            question: String.raw`Sự khác nhau duy nhất trong công thức $SE$ giữa KTC cho $\mu_{Y|x_0}$ và Khoảng dự đoán cho $Y_0$ mới là gì?`,
            answer: String.raw`$SE(\hat{\mu}_{Y|x_0}) = \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{(\bar{x}-x_0)^2}{S_{xx}}\right)}$ còn $SE(\hat{Y}_0) = \sqrt{\hat{\sigma}^2\left(1 + \frac{1}{n} + \frac{(\bar{x}-x_0)^2}{S_{xx}}\right)}$. Khoảng dự đoán có thêm số $1$ (phương sai $\sigma^2$ của quan trắc mới) nên luôn rộng hơn.`,
            tag: 'So sánh',
          },
          {
            id: 'mth00044-c8-fc11',
            question: String.raw`Tại giá trị $x_0$ nào thì KTC cho $\mu_{Y|x_0}$ và Khoảng dự đoán cho $Y_0$ đạt độ rộng hẹp nhất?`,
            answer: String.raw`Tại $x_0 = \bar{x}$ (khi đó số hạng $\frac{(\bar{x}-x_0)^2}{S_{xx}} = 0$). Càng đi xa $\bar{x}$, sai số chuẩn càng lớn và dải tin cậy càng loe rộng.`,
            tag: 'Trực giác',
          },
          {
            id: 'mth00044-c8-fc12',
            question: String.raw`Khi slide ghi $t_{\alpha/2}^{n-2}$ với $\alpha = 0.05$ và $n = 10$, ta tra cột nào và hàng nào trên Bảng Student $t$ Trang 91?`,
            answer: String.raw`Hàng bậc tự do $n - 2 = 8$, cột đuôi trái $q = 1 - \alpha/2 = 0.975$ $\implies t_{0.025}^{8} = t_{0.975;\; 8} = 2.3060$.`,
            tag: 'Bảng tra',
          },
        ],
      },

      // =====================================================================
      // TOPIC 8.4 — Kiểm định giả thuyết cho β₀, β₁ & Phân tích thặng dư
      // (Slides 40–49)
      // =====================================================================
      {
        id: 'MTH00044-c8-t4',
        title:
          'Kiểm định giả thuyết cho hệ số hồi quy (β₀, β₁) & Phân tích thặng dư',
        summary:
          'Quy trình 5 bước kiểm định Student t(n-2) cho hệ số chặn β₀ và hệ số góc β₁ (miền bác bỏ & p-giá trị cho cả 3 dạng đối thuyết), cảnh báo các lỗi in nguy hiểm trên Slides 40–43, và phân tích đồ thị thặng dư + Normal Q-Q plot để chẩn đoán 4 giả định mô hình.',
        keywords: [
          'kiểm định hệ số hồi quy',
          'kiểm định beta 0',
          'kiểm định beta 1',
          'phân tích thặng dư',
          'analysis of residuals',
          'đồ thị thặng dư',
          'Q-Q plot',
          'phương sai đồng nhất',
          'giả định mô hình hồi quy',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Thống kê kiểm định Student t(n - 2) cho β₀ và β₁ (Slides 40–45)',
            formula: String.raw`\begin{aligned}
T_{\beta_0} &= \frac{\hat{\beta}_0 - b_0}{SE(\hat{\beta}_0)} \sim t(n - 2), \qquad SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)} \\
T_{\beta_1} &= \frac{\hat{\beta}_1 - b_1}{SE(\hat{\beta}_1)} \sim t(n - 2), \qquad SE(\hat{\beta}_1) = \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}}
\end{aligned}`,
            condition: String.raw`Thông thường bài toán kiểm định hệ số góc hay gặp nhất là $H_0: \beta_1 = 0$ vs $H_1: \beta_1 \ne 0$ (kiểm tra xem $X$ có thực sự ảnh hưởng tuyến tính lên $Y$ hay không).`,
          },
          {
            type: 'table',
            title: 'Miền bác bỏ và p-giá trị cho kiểm định hệ số θ ∈ {β₀, β₁} (Slides 42, 45)',
            headers: ['Đối thuyết $H_1$', String.raw`Miền bác bỏ $W_\alpha$`, String.raw`Công thức $p$-giá trị ($T \sim t(n-2)$)`],
            rows: [
              [
                String.raw`$H_1 : \theta \ne \theta_0$`,
                String.raw`$|t_\theta| > t_{\alpha/2}^{n-2}$`,
                String.raw`$p = 2\,P\big(T^{n-2} \ge |t_\theta|\big)$`,
              ],
              [
                String.raw`$H_1 : \theta < \theta_0$`,
                String.raw`$t_\theta < -t_{\alpha}^{n-2}$`,
                String.raw`$p = P\big(T^{n-2} \le t_\theta\big)$`,
              ],
              [
                String.raw`$H_1 : \theta > \theta_0$`,
                String.raw`$t_\theta > t_{\alpha}^{n-2}$`,
                String.raw`$p = P\big(T^{n-2} \ge t_\theta\big)$`,
              ],
            ],
            content: String.raw`Quy trình 5 bước chuẩn trên slide: (1) Phát biểu $H_0, H_1$; (2) Xác định mức ý nghĩa $\alpha$; (3) Tính thống kê kiểm định $t_\theta$; (4) Xác định miền bác bỏ / $p$-giá trị với $df = n - 2$; (5) Kết luận (Bác bỏ $H_0$ hoặc Chưa đủ cơ sở để bác bỏ $H_0$).`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'CẢNH BÁO ĐỎ — 3 lỗi in quan trọng trên Slides 40, 41 và 43 của chuong8.pdf!',
            content: String.raw`**1) Slide 41 (Lỗi nghiêm trọng!):** In công thức $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2\left(1 + \frac{\bar{x}^2}{S_{xx}}\right)}$ bị **nhầm số $1$ thay vì $\frac{1}{n}$**! Công thức đúng đã chứng minh ở Slides 26, 27, 29 là $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2\left(\mathbf{\frac{1}{n}} + \frac{\bar{x}^2}{S_{xx}}\right)}$ (dùng số $1$ sẽ làm sai lệch hoàn toàn $t_{\beta_0}$!). **2) Slides 40(a) & 43(a):** In thiếu dấu khác trong $H_1$ ($H_1: \beta_0 = b_0$, $H_1: \beta_1 = b_1$ — đúng phải là $\ne$, như đã in chuẩn ở Slides 42 & 45). **3) Slide 43:** Chữ *"hệ chặn $\beta_1$"* bị copy từ slide $\beta_0$ — đúng phải là **hệ số góc $\beta_1$**.`,
          },
          {
            type: 'bullets',
            title: 'Phân tích thặng dư — 4 giả định cần kiểm tra (Slides 46–47)',
            items: [
              String.raw`**1. Tuyến tính:** Đường hồi quy tổng thể có dạng $\mathbb{E}(Y \mid x) = \beta_0 + \beta_1 x$.`,
              String.raw`**2. Phương sai bằng nhau (Homoscedasticity):** Phương sai $\operatorname{Var}(Y \mid x) = \sigma^2$ không đổi với mọi giá trị của $X$.`,
              String.raw`**3. Phân phối chuẩn:** Với mỗi $x$, phân phối có điều kiện của $Y$ là chuẩn: $Y \mid x \sim \mathcal{N}(\beta_0 + \beta_1 x,\; \sigma^2)$.`,
              String.raw`**4. Độc lập:** Các quan trắc $Y_1, \dots, Y_n$ (hay các sai số $\epsilon_1, \dots, \epsilon_n$) độc lập với nhau.`,
            ],
          },
          {
            type: 'table',
            title: String.raw`Chẩn đoán đồ thị thặng dư $e_i$ theo $X$ và Normal Q-Q plot (Slides 48–49)`,
            headers: ['Công cụ chẩn đoán', 'Dạng ĐẠT giả định', 'Dạng VI PHẠM giả định & Ý nghĩa'],
            rows: [
              [
                String.raw`**Đồ thị thặng dư** ($e_i$ theo $x_i$, Slide 48)`,
                'Các điểm rải ngẫu nhiên, không quy luật, thành dải ngang đều và đối xứng quanh đường $e = 0$.',
                '• **Dạng cong chữ U / parabol (hình giữa Slide 48):** Vi phạm giả định **tuyến tính** (cần thêm bậc hai $x^2$ hoặc biến đổi phi tuyến). • **Dạng hình phễu loe dần (hình phải Slide 48):** Vi phạm **phương sai đồng nhất** (phương sai thay đổi theo $X$).',
              ],
              [
                String.raw`**Đồ thị phân vị chuẩn** (Normal Q-Q plot, Slide 49)`,
                'Các điểm bám sát dọc theo đường thẳng chéo chuẩn.',
                String.raw`Các điểm uốn cong hình chữ S (đuôi nặng/nhẹ) hoặc uốn cong một phía (phân phối lệch trái/phải) $\implies$ vi phạm giả định **phân phối chuẩn** của sai số.`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đọc đồ thị thặng dư như bác sĩ đọc phim X-quang của mô hình',
              content: String.raw`Nếu mô hình tuyến tính $Y = \beta_0 + \beta_1 x + \epsilon$ đã "hút sạch" toàn bộ thông tin có quy luật từ $X$, phần thừa $e_i = y_i - \hat{y}_i$ chỉ còn lại **nhiễu trắng ngẫu nhiên** quanh $0$ với bề rộng đều đặn. Hễ mắt bạn vẫn còn nhìn thấy một *hình thù* rõ rệt trong đồ thị thặng dư (đường cong, hình cái loa/phễu, chu kỳ lên xuống), nghĩa là mô hình đang bỏ sót quy luật hoặc sai giả định phương sai!`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Liên hệ giữa KTC hai phía và Kiểm định hai phía cho β₀, β₁',
              content: String.raw`Với cùng mức ý nghĩa $\alpha$, điều kiện không bác bỏ $H_0: \beta_j = b_j$ ($|t_{\beta_j}| \le t_{\alpha/2}^{n-2}$) tương đương đại số hoàn toàn với việc giá trị giả thuyết $b_j$ **nằm trong khoảng tin cậy $100(1-\alpha)\%$** của $\beta_j$: $\hat{\beta}_j - t_{\alpha/2}^{n-2}SE(\hat{\beta}_j) \le b_j \le \hat{\beta}_j + t_{\alpha/2}^{n-2}SE(\hat{\beta}_j)$. Do đó, chỉ cần nhìn KTC $95\%$ có chứa $0$ hay không là biết ngay kết quả kiểm định hai phía ở mức $\alpha = 5\%$!`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho một phương trình lý thuyết/tài liệu $Y = b_0 + b_1 x$ và hỏi "kết quả quan sát có phù hợp với phương trình không?" (như Ví dụ 3d Slide 58)`,
              method: String.raw`Thực hiện kiểm định hai phía cho từng hệ số: $H_0: \beta_1 = b_1$ vs $H_1: \beta_1 \ne b_1$ và $H_0: \beta_0 = b_0$ vs $H_1: \beta_0 \ne b_0$ bằng thống kê $t(n-2)$ ở mức $\alpha$ đã cho.`,
            },
            {
              signal: String.raw`Đề hỏi "X có ảnh hưởng có ý nghĩa tuyến tính lên Y không?"`,
              method: String.raw`Kiểm định $H_0: \beta_1 = 0$ vs $H_1: \beta_1 \ne 0$ với $t_{\beta_1} = \frac{\hat{\beta}_1}{SE(\hat{\beta}_1)} \sim t(n-2)$. Bác bỏ $H_0$ nghĩa là đường hồi quy có ý nghĩa thống kê.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c8-ex7',
            title: 'Ví dụ 3a–3b–3d (Slide 58, Barbiturate) — Hồi quy & Kiểm định phù hợp với tài liệu',
            difficulty: 'hard',
            problem: String.raw`Một nghiên cứu ảnh hưởng việc gia tăng liều dùng $X$ ($\text{mg/kg}$) của một loại barbiturate lên thời gian ngủ $Y$ (giờ) ghi nhận $n = 8$ quan sát:
- $X$ ($\text{mg/kg}$): $1,\; 1,\; 2,\; 2,\; 3,\; 4,\; 5,\; 5$
- $Y$ (giờ): $1,\; 1.2,\; 1.5,\; 1.7,\; 2,\; 2.2,\; 2.5,\; 2.2$

(a) Tìm phương trình hồi quy của $Y$ theo $X$.
(b) Tìm $\hat{\sigma}^2$ và hệ số xác định $R^2$.
(d) Có tài liệu cho biết phương trình hồi quy của $Y$ theo $X$ là $Y = 0.29 x + 0.93$. Hỏi kết quả quan sát có phù hợp với phương trình không ở mức $\alpha = 0.05$?`,
            thinkingSteps: [
              String.raw`Tính chính xác $5$ tổng mẫu từ $8$ cặp số liệu: $\sum x = 23$, $\sum y = 14.3$, $\sum x^2 = 85$, $\sum y^2 = 27.51$, $\sum xy = 46.9$. Từ đó rút ra $S_{xx} = 18.875$, $SST = 1.94875$, $S_{xy} = 5.7875$ (đều là số thập phân hữu hạn chính xác!).`,
              String.raw`Ở câu (d), cần kiểm định xem cả hai hệ số có khớp với tài liệu $b_1 = 0.29$ và $b_0 = 0.93$ hay không: kiểm định hai phía $H_0: \beta_1 = 0.29$ và $H_0: \beta_0 = 0.93$ với $df = n - 2 = 6$, $t_{0.025}^{6} = t_{0.975;\; 6} = 2.4469$. **Cảnh báo:** tính $SE(\hat{\beta}_0)$ bằng $\frac{1}{8}$ (KHÔNG dùng lỗi in số $1$ của Slide 41!).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Câu (a) & (b) — Phương trình hồi quy, $\hat{\sigma}^2$ và $R^2$`,
                formula: String.raw`\begin{aligned}
n &= 8, \quad \bar{x} = \frac{23}{8} = 2.875, \quad \bar{y} = \frac{14.3}{8} = 1.7875 \\
S_{xx} &= 85 - 8(2.875)^2 = 18.875, \qquad SST = 27.51 - 8(1.7875)^2 = 1.94875 \\
S_{xy} &= 46.9 - 8(2.875)(1.7875) = 5.7875 \\
\hat{\beta}_1 &= \frac{5.7875}{18.875} = \frac{463}{1510} \approx 0.3066, \qquad \hat{\beta}_0 = 1.7875 - \frac{463}{1510}(2.875) = \frac{684}{755} \approx 0.9060 \\
\hat{y} &\approx 0.9060 + 0.3066 x \\
SSR &= \frac{5.7875^2}{18.875} \approx 1.7746, \qquad SSE \approx 1.94875 - 1.774578 \approx 0.1742 \\
\hat{\sigma}^2 &= \frac{SSE}{6} \approx \frac{0.174172}{6} \approx 0.0290, \qquad R^2 = \frac{SSR}{SST} \approx 0.9106
\end{aligned}`,
                condition: String.raw`Khoảng $91.06\%$ biến thiên của thời gian ngủ được giải thích bởi liều dùng barbiturate.`,
              },
              {
                type: 'formula',
                title: String.raw`2. Câu (d) — Kiểm định sự phù hợp với $Y = 0.29 x + 0.93$ ($\alpha = 0.05,\; df = 6$)`,
                formula: String.raw`\begin{aligned}
SE(\hat{\beta}_1) &= \sqrt{\frac{\hat{\sigma}^2}{S_{xx}}} \approx \sqrt{\frac{0.029029}{18.875}} \approx 0.039217 \\
SE(\hat{\beta}_0) &= \sqrt{\hat{\sigma}^2\left(\frac{1}{8} + \frac{2.875^2}{18.875}\right)} \approx \sqrt{0.029029 \times 0.562914} \approx 0.127831 \\
\text{(1)}\quad H_0 &: \beta_1 = 0.29 \quad\text{vs.}\quad H_1: \beta_1 \ne 0.29 \\
t_{\beta_1} &= \frac{\hat{\beta}_1 - 0.29}{SE(\hat{\beta}_1)} \approx \frac{0.306623 - 0.29}{0.039217} \approx 0.4239, \qquad |t_{\beta_1}| < t_{0.025}^{6} = 2.4469 \\
\text{(2)}\quad H_0 &: \beta_0 = 0.93 \quad\text{vs.}\quad H_1: \beta_0 \ne 0.93 \\
t_{\beta_0} &= \frac{\hat{\beta}_0 - 0.93}{SE(\hat{\beta}_0)} \approx \frac{0.905960 - 0.93}{0.127831} \approx -0.1881, \qquad |t_{\beta_0}| < t_{0.025}^{6} = 2.4469
\end{aligned}`,
                condition: String.raw`Cả hai phép kiểm định đều không bác bỏ $H_0$ ($p_{\beta_1} \approx 0.6864 > 0.05$, $p_{\beta_0} \approx 0.8570 > 0.05$; đồng thời $0.29 \in \text{CI}_{95\%}(\beta_1) \approx [0.2107;\; 0.4026]$ và $0.93 \in \text{CI}_{95\%}(\beta_0) \approx [0.5932;\; 1.2188]$). **Kết luận:** Ở mức ý nghĩa $\alpha = 0.05$, kết quả quan sát **phù hợp** với phương trình tài liệu $Y = 0.29x + 0.93$.`,
              },
            ],
            pitfalls: [
              String.raw`Áp dụng nhầm công thức bị lỗi in trên Slide 41 (dùng số $1$ thay vì $\frac{1}{8}$) cho $SE(\hat{\beta}_0)$ sẽ cho $SE \approx 0.2043$ sai hẳn bản chất!`,
              String.raw`Chỉ kiểm định mỗi $\beta_1 = 0.29$ mà bỏ quên kiểm định $\beta_0 = 0.93$ khi đề hỏi sự phù hợp của cả phương trình $Y = 0.29x + 0.93$.`,
            ],
          },
          {
            id: 'mth00044-c8-ex8',
            title: 'Kiểm định ý nghĩa β₀ = 0, β₁ = 0 và Phân tích bảng thặng dư (từ Ví dụ 1 Slide 39)',
            difficulty: 'medium',
            problem: String.raw`Sử dụng bộ dữ liệu $n = 10$ cặp của Ví dụ 1 (Slide 39: $\hat{\beta}_0 \approx -3.1009$, $\hat{\beta}_1 \approx 2.0266$, $SE(\hat{\beta}_0) \approx 0.3888$, $SE(\hat{\beta}_1) \approx 0.0609$):

(a) Kiểm định ở mức ý nghĩa $\alpha = 0.05$ xem hệ số góc $\beta_1$ và hệ số chặn $\beta_0$ có khác $0$ hay không.
(b) Lập bảng giá trị dự báo $\hat{y}_i$ và thặng dư $e_i = y_i - \hat{y}_i$ để chẩn đoán nhanh giả định mô hình.`,
            thinkingSteps: [
              String.raw`Tính $t_{\beta_1} = \hat{\beta}_1 / SE(\hat{\beta}_1)$ và $t_{\beta_0} = \hat{\beta}_0 / SE(\hat{\beta}_0)$ rồi so sánh với $t_{0.025}^{8} = 2.3060$.`,
              String.raw`Sắp xếp $10$ thặng dư $e_i$ theo thứ tự tăng dần của $x_i$ ($-3, -2, -1, 0, 2, 5, 6, 8, 11, 12$) để kiểm tra xem dấu của $e_i$ có đan xen ngẫu nhiên quanh $0$ hay tạo hình cong / hình phễu không.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Câu (a) — Kiểm định $H_0: \beta_1 = 0$ và $H_0: \beta_0 = 0$ ($\alpha = 0.05,\; df = 8$)`,
                formula: String.raw`\begin{aligned}
t_{\beta_1} &= \frac{\hat{\beta}_1 - 0}{SE(\hat{\beta}_1)} \approx \frac{2.026555}{0.060873} \approx 33.2917 \implies |t_{\beta_1}| > t_{0.025}^{8} = 2.3060 \\
t_{\beta_0} &= \frac{\hat{\beta}_0 - 0}{SE(\hat{\beta}_0)} \approx \frac{-3.100910}{0.388823} \approx -7.9751 \implies |t_{\beta_0}| > t_{0.025}^{8} = 2.3060
\end{aligned}`,
                condition: String.raw`Cả hai thống kê đều có $|t| \gg 2.3060$ ($p$-giá trị $< 0.0001 \ll 0.05$). Bác bỏ cả hai $H_0$: mô hình tuyến tính có ý nghĩa thống kê rất cao và hệ số chặn $\beta_0$ thực sự khác $0$.`,
              },
              {
                type: 'table',
                title: String.raw`2. Câu (b) — Bảng thặng dư $e_i$ sắp xếp theo $x_i$ tăng dần`,
                headers: ['$x_i$', '-3', '-2', '-1', '0', '2', '5', '6', '8', '11', '12'],
                rows: [
                  ['$y_i$', '-9', '-7', '-5', '-4', '2', '6', '9', '13', '21', '20'],
                  [String.raw`$\hat{y}_i$`, '-9.1806', '-7.1540', '-5.1275', '-3.1009', '0.9522', '7.0319', '9.0584', '13.1115', '19.1912', '21.2178'],
                  ['$e_i$', '+0.1806', '+0.1540', '+0.1275', '-0.8991', '+1.0478', '-1.0319', '-0.0584', '-0.1115', '+1.8088', '-1.2178'],
                ],
                content: String.raw`**Nhận xét chẩn đoán:** Tổng thặng dư $\sum e_i = 0$; các giá trị $e_i$ đan xen dấu dương/âm dọc theo trục $x$ (không tạo dạng parabol rõ rệt), tuy nhiên độ lớn $|e_i|$ có xu hướng nhỉnh hơn nhẹ ở miền $x$ lớn ($x = 11, 12$) so với miền $x$ âm ($-3, -2, -1$) — nếu cỡ mẫu lớn hơn, nên theo dõi thêm giả định phương sai đồng nhất.`,
              },
            ],
            pitfalls: [
              String.raw`Thấy $R^2 = 0.9928$ rất cao nên chủ quan bỏ qua kiểm tra đồ thị thặng dư — $R^2$ cao vẫn có thể che giấu độ cong phi tuyến hoặc phương sai tăng dần theo $X$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Luôn dùng đúng $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)}$ (tránh lỗi in số $1$ trên Slide 41!).`,
          String.raw`Phân biệt ngưỡng kiểm định hai phía $t_{\alpha/2}^{n-2}$ với một phía $t_{\alpha}^{n-2}$ trên bảng Student $t$ ($df = n - 2$).`,
          String.raw`Ghi nhớ đủ 4 giả định mô hình hồi quy tuyến tính (Tuyến tính — Phương sai đồng nhất — Chuẩn — Độc lập).`,
          String.raw`Nhận diện ngay 2 vi phạm kinh điển trên đồ thị thặng dư (hình chữ U $\to$ phi tuyến; hình phễu $\to$ phương sai không đều) và độ lệch trên Normal Q-Q plot.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c8-fc13',
            question: String.raw`Viết thống kê kiểm định cho $H_0: \beta_1 = b_1$ và cho $H_0: \beta_0 = b_0$ cùng bậc tự do của phân phối Student $t$.`,
            answer: String.raw`$T_{\beta_1} = \frac{\hat{\beta}_1 - b_1}{SE(\hat{\beta}_1)} \sim t(n-2)$ và $T_{\beta_0} = \frac{\hat{\beta}_0 - b_0}{SE(\hat{\beta}_0)} \sim t(n-2)$, với $SE(\hat{\beta}_0) = \sqrt{\hat{\sigma}^2(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}})}$ (chú ý có $\frac{1}{n}$, sửa lỗi in trên Slide 41).`,
            tag: 'Công thức',
          },
          {
            id: 'mth00044-c8-fc14',
            question: String.raw`Phân tích thặng dư kiểm tra 4 giả định nào của mô hình hồi quy tuyến tính đơn?`,
            answer: String.raw`(1) Tuyến tính: $\mathbb{E}(Y|x) = \beta_0 + \beta_1 x$; (2) Phương sai đồng nhất: $\operatorname{Var}(Y|x) = \sigma^2$; (3) Phân phối chuẩn: $Y|x \sim \mathcal{N}(\beta_0 + \beta_1 x, \sigma^2)$; (4) Các quan trắc $Y_i$ độc lập với nhau.`,
            tag: 'Lý thuyết',
          },
          {
            id: 'mth00044-c8-fc15',
            question: String.raw`Trên đồ thị thặng dư ($e_i$ theo $x_i$), hình dạng chữ U và hình dạng cái phễu lần lượt báo hiệu vi phạm giả định nào?`,
            answer: String.raw`• Hình dạng **chữ U / parabol**: vi phạm giả định **tuyến tính**. • Hình dạng **cái phễu** (biên độ $e_i$ mở rộng dần theo $x$): vi phạm giả định **phương sai đồng nhất**.`,
            tag: 'Chẩn đoán',
          },
          {
            id: 'mth00044-c8-fc16',
            question: String.raw`Normal Q-Q plot dùng để kiểm tra giả định nào và khi nào mô hình đạt giả định đó?`,
            answer: String.raw`Normal Q-Q plot kiểm tra giả định **phân phối chuẩn** của sai số (thặng dư). Giả định đạt khi các điểm trên đồ thị xếp gần như thẳng hàng dọc theo đường chéo tuyến tính.`,
            tag: 'Chẩn đoán',
          },
        ],
      },

      // =====================================================================
      // TOPIC 8.5 — Phân tích tương quan: Cov(X,Y), ρ_{XY}, r_{XY} & Kiểm định ρ
      // (Slides 50–58)
      // =====================================================================
      {
        id: 'MTH00044-c8-t5',
        title:
          'Phân tích tương quan: Hiệp phương sai, Hệ số tương quan ρ, r & Kiểm định giả thuyết cho ρ',
        summary:
          'Hiệp phương sai Cov(X, Y), hệ số tương quan tổng thể ρ và mẫu r, mối liên hệ đại số giữa hệ số góc β̂₁, R² và r, diễn giải 6 hình thái tương quan và quy trình 5 bước kiểm định giả thuyết cho ρ bằng thống kê Student t(n-2).',
        keywords: [
          'phân tích tương quan',
          'hiệp phương sai',
          'covariance',
          'hệ số tương quan',
          'correlation coefficient',
          'r_XY',
          'rho_XY',
          'kiểm định hệ số tương quan',
          'tương quan âm',
          'tương quan dương',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: String.raw`Hiệp phương sai $\operatorname{Cov}(X, Y)$ & Hệ số tương quan tổng thể $\rho_{XY}$ (Slide 50)`,
            formula: String.raw`\begin{aligned}
\operatorname{Cov}(X, Y) &= \mathbb{E}\big[(X - \mathbb{E}(X))(Y - \mathbb{E}(Y))\big] = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y) \qquad (23) \\
\rho_{XY} &= \frac{\operatorname{Cov}(X, Y)}{\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}}, \qquad -1 \le \rho_{XY} \le 1 \qquad (24)
\end{aligned}`,
            condition: String.raw`Phân tích tương quan (Correlation Analysis) đo **độ mạnh và chiều hướng** của mối liên hệ tuyến tính giữa hai biến ngẫu nhiên $X$ và $Y$ (không phân biệt vai trò nhân–quả như hồi quy).`,
          },
          {
            type: 'formula',
            title: String.raw`Hệ số tương quan mẫu $r_{XY}$ & Liên hệ vàng với Hồi quy tuyến tính đơn (Slide 51)`,
            formula: String.raw`\begin{aligned}
r_{XY} &= \frac{\sum_{i=1}^{n}(X_i - \bar{X})(Y_i - \bar{Y})}{\sqrt{\sum_{i=1}^{n}(X_i - \bar{X})^2 \sum_{i=1}^{n}(Y_i - \bar{Y})^2}} = \frac{S_{XY}}{\sqrt{S_{XX}\,SST}}, \qquad -1 \le r_{XY} \le 1 \\
\hat{\beta}_1 &= \sqrt{\frac{SST}{S_{XX}}}\,r_{XY}, \qquad R^2 = r_{XY}^2 = \hat{\beta}_1^2\frac{S_{XX}}{SST} = \hat{\beta}_1\frac{S_{XY}}{SST} = \frac{SSR}{SST}
\end{aligned}`,
            condition: String.raw`Vì $\sqrt{\frac{SST}{S_{XX}}} > 0$, hệ số tương quan mẫu **$r_{XY}$ luôn cùng dấu với hệ số góc $\hat{\beta}_1$** (và cùng dấu với $S_{XY}$): $r_{XY} = \operatorname{sign}(\hat{\beta}_1)\sqrt{R^2}$.`,
          },
          {
            type: 'table',
            title: 'Đánh giá Hiệp phương sai và Hệ số tương quan (Slides 52–54)',
            headers: ['Giá trị', 'Ý nghĩa thống kê', 'Hình ảnh minh họa (Slide 54)'],
            rows: [
              [
                String.raw`$\operatorname{Cov}(X, Y) > 0$ hay $0 < r_{XY} \le 1$`,
                'Tương quan **dương (thuận)**: $X$ và $Y$ có xu hướng biến thiên cùng chiều; $r_{XY}$ càng gần $+1$, liên hệ tuyến tính thuận càng mạnh.',
                String.raw`$r = +1$: thẳng hàng dốc lên hoàn hảo; $r = +0.3$: đám mây phân tán rộng nhưng hơi nghiêng lên.`,
              ],
              [
                String.raw`$\operatorname{Cov}(X, Y) < 0$ hay $-1 \le r_{XY} < 0$`,
                'Tương quan **âm (nghịch)**: $X$ và $Y$ có xu hướng biến thiên ngược chiều; $r_{XY}$ càng gần $-1$, liên hệ tuyến tính nghịch càng mạnh.',
                String.raw`$r = -1$: thẳng hàng dốc xuống hoàn hảo; $r = -0.6$: đám mây nghiêng xuống ở mức trung bình khá.`,
              ],
              [
                String.raw`$\operatorname{Cov}(X, Y) = 0$ hay $r_{XY} = 0$`,
                'Độc lập **tuyến tính** (không có mối liên hệ tuyến tính giữa $X$ và $Y$; lưu ý vẫn có thể tồn tại quan hệ phi tuyến!).',
                String.raw`$r = 0$: đám mây tròn/ngang đối xứng quanh đường ngang, hoặc các điểm nằm trên đường ngang cố định $Y = \text{const}$.`,
              ],
            ],
          },
          {
            type: 'formula',
            title: String.raw`Kiểm định giả thuyết cho hệ số tương quan $\rho_{XY}$ (Slides 55–57)`,
            formula: String.raw`T = r_{XY}\sqrt{\frac{n - 2}{1 - r_{XY}^2}} \sim t(n - 2) \qquad (\text{under } H_0: \rho = 0)`,
            condition: String.raw`Áp dụng cho cả 3 dạng bài toán kiểm định: $H_0: \rho = 0$ với đối thuyết $H_1: \rho \ne 0$ (miền bác bỏ $|t| > t_{\alpha/2}^{n-2}$, $p = 2P(T^{n-2} \ge |t|)$), $H_1: \rho < 0$ ($t < -t_{\alpha}^{n-2}$, $p = P(T^{n-2} \le t)$), hoặc $H_1: \rho > 0$ ($t > t_{\alpha}^{n-2}$, $p = P(T^{n-2} \ge t)$).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao cần hệ số tương quan r khi đã có hiệp phương sai Cov(X, Y)?',
              content: String.raw`Hiệp phương sai phụ thuộc nặng vào **đơn vị đo**: nếu đổi chiều cao từ mét sang milimét, $\operatorname{Cov}(X, Y)$ lập tức phình to gấp $1000$ lần dù bản chất liên hệ không hề đổi! Chia $\operatorname{Cov}(X, Y)$ cho tích hai độ lệch chuẩn $\sigma_X \sigma_Y$ giống như "chuẩn hóa về thang điểm chung $[-1;\; 1]$" — hoàn toàn **không có đơn vị**, cho phép so sánh độ mạnh tương quan giữa mọi cặp biến trên đời!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh kiểm định H₀: ρ = 0 tương đương tuyệt đối với H₀: β₁ = 0',
              formula: String.raw`\begin{aligned}
T_{\beta_1}(b_1 = 0) &= \frac{\hat{\beta}_1}{SE(\hat{\beta}_1)} = \frac{\hat{\beta}_1}{\sqrt{\dfrac{SSE}{(n - 2)S_{xx}}}} = \frac{\hat{\beta}_1\sqrt{S_{xx}}}{\sqrt{SST(1 - R^2)}}\sqrt{n - 2} \\
&= \frac{\sqrt{SST}\,r_{XY}}{\sqrt{SST(1 - r_{XY}^2)}}\sqrt{n - 2} = r_{XY}\sqrt{\frac{n - 2}{1 - r_{XY}^2}} = T_\rho
\end{aligned}`,
              condition: String.raw`Trong hồi quy tuyến tính đơn, $T_{\beta_1}$ (khi $H_0: \beta_1 = 0$) và $T_\rho$ (khi $H_0: \rho = 0$) bằng nhau **chính xác đến mọi chữ số thập phân**! Đây là công cụ tự kiểm tra chéo cực mạnh trong phòng thi.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề đã cho hoặc yêu cầu tính $R^2$ trước rồi mới hỏi "suy ra hệ số tương quan mẫu $r$"`,
              method: String.raw`Tính $r = \pm\sqrt{R^2}$ và **bắt buộc kiểm tra dấu của $\hat{\beta}_1$ (hoặc $S_{xy}$)**! Nếu $\hat{\beta}_1 < 0$ thì $r = -\sqrt{R^2}$ (bẫy mất điểm kinh điển trong đề thi HCMUS!).`,
            },
            {
              signal: String.raw`Đề hỏi "kiểm định xem $X$ và $Y$ có tương quan tuyến tính (hoặc tương quan dương / âm) hay không" với mức ý nghĩa $\alpha$`,
              method: String.raw`Đặt $H_0: \rho = 0$ với đối thuyết phù hợp ($\ne 0$, $> 0$, hoặc $< 0$), tính $t = r_{XY}\sqrt{\frac{n-2}{1 - r_{XY}^2}}$ và tra phân vị Student $t$ tại $df = n - 2$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c8-ex9',
            title: String.raw`Ví dụ cây đậu nành (Slide 15 + 51–57) — Tính $r_{XY}$ và kiểm định tương quan dương $\rho > 0$`,
            difficulty: 'medium',
            problem: String.raw`Xét lại bộ dữ liệu $n = 13$ cây đậu nành ở Slide 15 (đã tính được $S_{xx} \approx 28465.6923$, $SST \approx 0.363708$, $S_{xy} \approx 82.897692$, $R^2 \approx 0.6638$).

(a) Tính hệ số tương quan mẫu $r_{XY}$ và kiểm chứng đẳng thức $R^2 = r_{XY}^2$.
(b) Với mức ý nghĩa $\alpha = 0.05$, kiểm định xem diện tích lá $X$ và trọng lượng khô $Y$ có tương quan tuyến tính **dương** hay không?`,
            thinkingSteps: [
              String.raw`Tính $r_{XY} = \frac{S_{xy}}{\sqrt{S_{xx} SST}}$ (vì $S_{xy} > 0$ nên $r_{XY} > 0$, khớp với $+\sqrt{R^2}$).`,
              String.raw`Câu (b): tương quan tuyến tính dương $\implies$ kiểm định một phía bên phải $H_0: \rho = 0$ vs $H_1: \rho > 0$ với $df = n - 2 = 11$, tra cột $q = 1 - \alpha = 0.95$ của Bảng Student $t$ được $t_{0.05}^{11} = t_{0.95;\; 11} = 1.7959$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Câu (a) & (b) — Tính $r_{XY}$ và kiểm định $H_0: \rho = 0$ vs $H_1: \rho > 0$ ($\alpha = 0.05$)`,
                formula: String.raw`\begin{aligned}
r_{XY} &= \frac{S_{xy}}{\sqrt{S_{xx}\,SST}} \approx \frac{82.897692}{\sqrt{28465.692308 \times 0.363708}} \approx \frac{82.897692}{101.750643} \approx 0.8147 \\
r_{XY}^2 &\approx (0.814714)^2 \approx 0.6638 = R^2 \\
H_0 &: \rho = 0 \quad\text{vs.}\quad H_1: \rho > 0 \qquad (\alpha = 0.05,\; df = 11) \\
t &= r_{XY}\sqrt{\frac{n - 2}{1 - r_{XY}^2}} \approx 0.814714\sqrt{\frac{11}{1 - 0.663759}} \approx 4.6599 \\
t_{0.05}^{11} &= t_{0.95;\; 11} = 1.7959
\end{aligned}`,
                condition: String.raw`Vì $t \approx 4.6599 > 1.7959$ (và tra Bảng Trang 91 thấy $4.6599 > t_{0.9995;\; 11} = 4.4370 \implies p\text{-value} < 0.0005$, chính xác $0.0003$), ta **bác bỏ $H_0$**. Ở mức ý nghĩa $5\%$, có đủ bằng chứng khẳng định tồn tại **tương quan tuyến tính dương mạnh** giữa diện tích lá và trọng lượng khô của cây đậu nành. (Kiểm tra chéo: $t_{\beta_1} \approx 0.002912197 / 0.000624948 \approx 4.6599 \equiv t_\rho$!)`,
              },
            ],
            pitfalls: [
              String.raw`Tra nhầm $t_{0.975;\; 11} = 2.2010$ (hai phía) thay vì $t_{0.95;\; 11} = 1.7959$ (một phía) cho giả thuyết "tương quan dương" ($\rho > 0$).`,
              String.raw`Bấm sai $1 - r_{XY}$ ở mẫu số thay vì $1 - r_{XY}^2$.`,
            ],
          },
          {
            id: 'mth00044-c8-ex10',
            title: String.raw`Ví dụ barbiturate (Slide 58) — Tính $r_{XY}$, Kiểm định $\rho \ne 0$ & Đối chiếu $T_\rho = T_{\beta_1}$`,
            difficulty: 'basic',
            problem: String.raw`Từ dữ liệu $n = 8$ quan sát của Ví dụ 3 (Slide 58: $S_{xx} = 18.875$, $SST = 1.94875$, $S_{xy} = 5.7875$, $\hat{\beta}_1 \approx 0.3066$, $SE(\hat{\beta}_1) \approx 0.039217$, $R^2 \approx 0.9106$):

(a) Tính hệ số tương quan mẫu $r_{XY}$ giữa liều dùng barbiturate và thời gian ngủ, rồi nhận xét.
(b) Với mức ý nghĩa $\alpha = 0.05$, kiểm định xem hai biến có tương quan tuyến tính với nhau hay không ($H_0: \rho = 0$ vs $H_1: \rho \ne 0$) và kiểm chứng $T_\rho = T_{\beta_1}(b_1 = 0)$.`,
            thinkingSteps: [
              String.raw`Tính $r_{XY} = +\sqrt{R^2} \approx +0.9543$ (dương vì $S_{xy} = 5.7875 > 0$).`,
              String.raw`Thay vào thống kê $T = r_{XY}\sqrt{\frac{n-2}{1-r_{XY}^2}}$ với $n - 2 = 6$, rồi so sánh $|t|$ với $t_{0.025}^{6} = t_{0.975;\; 6} = 2.4469$ và đối chiếu với $\hat{\beta}_1 / SE(\hat{\beta}_1)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính $r_{XY}$, kiểm định $H_0: \rho = 0$ vs $H_1: \rho \ne 0$ ($\alpha = 0.05,\; df = 6$)`,
                formula: String.raw`\begin{aligned}
r_{XY} &= \frac{5.7875}{\sqrt{18.875 \times 1.94875}} \approx 0.9543 \\
H_0 &: \rho = 0 \quad\text{vs.}\quad H_1: \rho \ne 0 \\
t_\rho &= r_{XY}\sqrt{\frac{6}{1 - r_{XY}^2}} \approx 0.954266\sqrt{\frac{6}{1 - 0.910624}} \approx 7.8187 \\
t_{\beta_1}(b_1 = 0) &= \frac{\hat{\beta}_1}{SE(\hat{\beta}_1)} \approx \frac{0.306623}{0.039217} \approx 7.8187 \equiv t_\rho \\
t_{0.025}^{6} &= t_{0.975;\; 6} = 2.4469
\end{aligned}`,
                condition: String.raw`Vì $|t_\rho| \approx 7.8187 > 2.4469$ ($p\text{-value} \approx 0.0002 < 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có bằng chứng rất mạnh về mối tương quan tuyến tính thuận giữa liều dùng barbiturate và thời gian ngủ.`,
              },
            ],
            pitfalls: [
              String.raw`Thấy $r_{XY} \approx 0.9543$ rất gần $1$ nhưng vội kết luận mà không chạy kiểm định $t$ (nếu $n$ quá nhỏ như $n = 3$, một giá trị $r = 0.95$ vẫn chưa chắc bác bỏ được $H_0$ ở $\alpha = 5\%$!).`,
              String.raw`Kết luận "tương quan mạnh đồng nghĩa nhân–quả tuyệt đối" — phân tích tương quan chỉ đo độ mạnh tuyến tính, không tự mình chứng minh quan hệ nhân–quả.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt Hiệp phương sai $\operatorname{Cov}(X, Y)$ (có đơn vị) với Hệ số tương quan $\rho_{XY}, r_{XY} \in [-1, 1]$ (không đơn vị).`,
          String.raw`Nhớ liên hệ vàng: $\hat{\beta}_1 = \sqrt{\frac{SST}{S_{XX}}} r_{XY}$ và $R^2 = r_{XY}^2$ ($r_{XY}$ luôn **cùng dấu** với $\hat{\beta}_1$).`,
          String.raw`Hiểu $r_{XY} = 0$ chỉ nói không có quan hệ **tuyến tính** (không loại trừ quan hệ phi tuyến như parabol/đường tròn!).`,
          String.raw`Thuộc công thức kiểm định tương quan $T = r_{XY}\sqrt{\frac{n-2}{1-r_{XY}^2}} \sim t(n-2)$ và biết đối chiếu với $T_{\beta_1}(b_1 = 0)$.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c8-fc17',
            question: String.raw`Viết công thức Hiệp phương sai $\operatorname{Cov}(X, Y)$ và Hệ số tương quan tổng thể $\rho_{XY}$.`,
            answer: String.raw`$\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mathbb{E}(X))(Y - \mathbb{E}(Y))] = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)$; $\rho_{XY} = \frac{\operatorname{Cov}(X, Y)}{\sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}} \in [-1, 1]$.`,
            tag: 'Định nghĩa',
          },
          {
            id: 'mth00044-c8-fc18',
            question: String.raw`Viết công thức hệ số tương quan mẫu $r_{XY}$ và mối liên hệ với $\hat{\beta}_1$ và $R^2$ trong hồi quy tuyến tính đơn.`,
            answer: String.raw`$r_{XY} = \frac{S_{XY}}{\sqrt{S_{XX} SST}} \in [-1, 1]$. Ta có $\hat{\beta}_1 = \sqrt{\frac{SST}{S_{XX}}} r_{XY}$ (cùng dấu!) và $R^2 = r_{XY}^2$.`,
            tag: 'Công thức',
          },
          {
            id: 'mth00044-c8-fc19',
            question: String.raw`Nếu biết $R^2 = 0.81$ và phương trình hồi quy là $\hat{y} = 50 - 2.4x$, hệ số tương quan mẫu $r_{XY}$ bằng bao nhiêu?`,
            answer: String.raw`Vì $\hat{\beta}_1 = -2.4 < 0$, $r_{XY} = -\sqrt{R^2} = -\sqrt{0.81} = -0.90$ (tương quan tuyến tính nghịch mạnh).`,
            tag: 'Bẫy thi',
          },
          {
            id: 'mth00044-c8-fc20',
            question: String.raw`Viết thống kê kiểm định giả thuyết $H_0: \rho = 0$ và phân phối của nó.`,
            answer: String.raw`$T = r_{XY}\sqrt{\frac{n - 2}{1 - r_{XY}^2}} \sim t(n - 2)$ (bằng đúng thống kê $T_{\beta_1}$ khi kiểm định $H_0: \beta_1 = 0$).`,
            tag: 'Kiểm định',
          },
        ],
      },
    ],
  },
];
