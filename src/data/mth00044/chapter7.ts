import type { Chapter } from '../../types/exam';

export const mth00044Part7Chapters: Chapter[] = [
  {
    id: 'MTH00044-c7',
    number: 7,
    title: 'Kiểm định giả thuyết thống kê',
    topics: [
      {
        id: 'MTH00044-c7-t1',
        title:
          'Bài toán kiểm định giả thuyết thống kê: H₀/H₁, Miền bác bỏ, Sai lầm loại I–II & p-giá trị',
        summary:
          'Nền tảng của kiểm định giả thuyết thống kê theo giáo trình HCMUS: định nghĩa giả thuyết không H₀ và đối thuyết H₁, 3 nguyên tắc đặt giả thuyết, tiêu chuẩn kiểm định, miền bác bỏ W_α, sai lầm loại I–II và cách tính p-giá trị.',
        keywords: [
          'kiểm định giả thuyết',
          'giả thuyết không',
          'đối thuyết',
          'miền bác bỏ',
          'tiêu chuẩn kiểm định',
          'mức ý nghĩa',
          'sai lầm loại I',
          'sai lầm loại II',
          'p-giá trị',
          'p-value',
          'kiểm định hai phía',
          'kiểm định một phía',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Định nghĩa cơ bản (Slides 3–4)',
            items: [
              String.raw`**Giả thuyết thống kê** là những phát biểu về các tham số, quy luật phân phối, hoặc tính độc lập của các đại lượng ngẫu nhiên.`,
              String.raw`**Kiểm định giả thuyết** là quá trình mà qua đó có thể quyết định bác bỏ giả thuyết hay không, dựa vào mẫu $(X_1, \dots, X_n)$ lấy từ tổng thể.`,
              String.raw`**Giả thuyết không (null hypothesis)** là giả thuyết cần được kiểm định, ký hiệu $H_0$.`,
              String.raw`**Đối thuyết (alternative hypothesis)** là giả thuyết được xem xét để thay thế giả thuyết không, ký hiệu $H_1$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Mô hình tổng quát bài toán kiểm định tham số (Slide 4)',
            formula: String.raw`\begin{cases} H_0 : \theta \in \Theta_0 \\ H_1 : \theta \in \Theta_0^c \end{cases}`,
            condition: String.raw`Mẫu ngẫu nhiên $(X_1, \dots, X_n)$ lấy từ $X$ có mật độ $f(x; \theta)$, không gian tham số $\Theta$ với $\Theta_0 \cap \Theta_0^c = \emptyset$ và $\Theta_0 \cup \Theta_0^c = \Theta$.`,
          },
          {
            type: 'bullets',
            title: 'Ba nguyên tắc đặt giả thuyết (Slide 6)',
            items: [
              String.raw`Giả thuyết được đặt ra sao cho khi chấp nhận hay bác bỏ nó sẽ có tác dụng trả lời bài toán thực tế đặt ra.`,
              String.raw`Giả thuyết được đặt ra sao cho nếu nó đúng thì ta sẽ xác định được quy luật phân phối xác suất của đại lượng ngẫu nhiên được chọn làm tiêu chuẩn kiểm định.`,
              String.raw`Khi đặt giả thuyết, ta thường so sánh **cái chưa biết** (điều cần kiểm định, kiểm tra, làm rõ) với **cái đã biết** (thông tin trong quá khứ, các định mức kinh tế, kỹ thuật).`,
            ],
          },
          {
            type: 'table',
            title: 'Ba dạng bài toán kiểm định tổng quát cho tham số $\\theta$ (Slide 7)',
            headers: ['Loại kiểm định', 'Giả thuyết không ($H_0$)', 'Đối thuyết ($H_1$)', 'Ngữ cảnh nhận diện'],
            rows: [
              [
                'Hai phía (two-sided)',
                String.raw`$H_0 : \theta = \theta_0$`,
                String.raw`$H_1 : \theta \neq \theta_0$`,
                'Kiểm tra xem có khác biệt / thay đổi / còn đúng định mức hay không.',
              ],
              [
                'Một phía bên trái (left-tailed)',
                String.raw`$H_0 : \theta \ge \theta_0$ (hoặc $\theta = \theta_0$)`,
                String.raw`$H_1 : \theta < \theta_0$`,
                'Kiểm tra xem tham số có nhỏ hơn / giảm xuống / thấp hơn mức chuẩn hay không.',
              ],
              [
                'Một phía bên phải (right-tailed)',
                String.raw`$H_0 : \theta \le \theta_0$ (hoặc $\theta = \theta_0$)`,
                String.raw`$H_1 : \theta > \theta_0$`,
                'Kiểm tra xem tham số có lớn hơn / tăng lên / vượt mức chuẩn hay không.',
              ],
            ],
            content: String.raw`Trong đó $\theta_0$ là giá trị kiểm định đã biết. Trong các bài toán cụ thể ở Chương 7, $H_0$ thường viết gọn ở biên bằng $H_0 : \theta = \theta_0$.`,
          },
          {
            type: 'formula',
            title: 'Miền bác bỏ $W_\\alpha$ và Tiêu chuẩn kiểm định $Z$ (Slides 8–9)',
            formula: String.raw`P(Z \in W_\alpha) = \alpha, \qquad Z = h(X_1, \dots, X_n; \theta_0)`,
            condition: String.raw`Giả sử $H_0$ đúng, chọn mức ý nghĩa $\alpha > 0$ bé tùy ý. $W_\alpha$ là **miền bác bỏ** $H_0$; phần bù $W_\alpha^c$ là **miền chấp nhận** $H_0$; $Z$ là **tiêu chuẩn kiểm định**.`,
          },
          {
            type: 'bullets',
            title: 'Quy tắc ra quyết định từ mẫu thực nghiệm (Slide 9)',
            items: [
              String.raw`Từ mẫu thực nghiệm $(x_1, \dots, x_n)$, tính giá trị quan sát $z = h(x_1, \dots, x_n; \theta_0)$.`,
              String.raw`Nếu $z \in W_\alpha \implies$ **bác bỏ giả thuyết $H_0$**.`,
              String.raw`Nếu $z \in W_\alpha^c \implies$ **chưa đủ cơ sở để bác bỏ $H_0$**.`,
            ],
          },
          {
            type: 'table',
            title: 'Sai lầm loại I và Sai lầm loại II (Slides 10–11)',
            headers: ['Quyết định \\ Thực tế', '$H_0$ đúng', '$H_0$ sai'],
            rows: [
              [
                String.raw`**Không bác bỏ $H_0$**`,
                String.raw`Không có sai lầm (xác suất $1 - \alpha$)`,
                String.raw`**Sai lầm loại II** (xác suất $\beta = P(W_\alpha^c \mid H_1)$)`,
              ],
              [
                String.raw`**Bác bỏ $H_0$**`,
                String.raw`**Sai lầm loại I** (xác suất $\alpha = P(W_\alpha \mid H_0)$)`,
                String.raw`Không có sai lầm (xác suất $1 - \beta$)`,
              ],
            ],
            content: String.raw`**Sai lầm loại I**: bác bỏ $H_0$ khi thực tế $H_0$ đúng ($\alpha$ là mức ý nghĩa). **Sai lầm loại II**: chấp nhận $H_0$ khi thực tế $H_0$ sai ($\beta$).`,
          },
          {
            type: 'formula',
            title: 'Định nghĩa 4 & Công thức tính $p$-giá trị (Slide 12)',
            formula: String.raw`p = \begin{cases} P(|TS| > |a| \mid H_0), & \text{two-sided } (H_1: \theta \neq \theta_0) \\ P(TS < a \mid H_0), & \text{left-tailed } (H_1: \theta < \theta_0) \\ P(TS > a \mid H_0), & \text{right-tailed } (H_1: \theta > \theta_0) \end{cases}`,
            condition: String.raw`$p$-giá trị là **mức ý nghĩa nhỏ nhất dùng để bác bỏ $H_0$**, với $TS$ là thống kê kiểm định và $a$ là giá trị $TS$ tính trên mẫu thực nghiệm. Bác bỏ $H_0$ khi $p \le \alpha$.`,
          },
          {
            type: 'diagram',
            title: 'Quy trình 5 bước kiểm định giả thuyết thống kê',
            mermaid: String.raw`flowchart TD
  S1["1. Phát biểu giả thuyết H0 và đối thuyết H1"] --> S2["2. Xác định mức ý nghĩa alpha"]
  S2 --> S3["3. Tính giá trị thống kê kiểm định TS trên mẫu"]
  S3 --> S4A["4a. Dùng miền bác bỏ W_alpha"]
  S3 --> S4B["4b. Dùng p-giá trị (p-value)"]
  S4A --> D1{"TS thuộc W_alpha?"}
  S4B --> D2{"p-value <= alpha?"}
  D1 -- "Có" --> R1["5. Bác bỏ H0 (chấp nhận H1 với độ tin cậy 1 - alpha)"]
  D1 -- "Không" --> R2["5. Chưa đủ cơ sở để bác bỏ H0"]
  D2 -- "Có" --> R1
  D2 -- "Không" --> R2`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tư duy "Phiên tòa hình sự" cho H₀, H₁ và hai loại sai lầm',
              content: String.raw`[Gợi ý tư duy] Hãy coi $H_0$ là giả định **"vô tội"** và $H_1$ là **"có tội"** (điều ta cần tìm bằng chứng mạnh để chứng minh). Khi dữ liệu mẫu quá bất thường so với giả định $H_0$ (rơi vào miền đuôi $W_\alpha$ có xác suất xảy ra rất nhỏ $\alpha$), ta tuyên bố **bác bỏ $H_0$**. Nếu dữ liệu không đủ bất thường, ta chỉ kết luận **"chưa đủ cơ sở bác bỏ $H_0$"** chứ không bao giờ khẳng định chứng minh được $H_0$ đúng tuyệt đối! Trong phép ví này: **Sai lầm loại I ($\alpha$)** là kết án oan người vô tội (bác bỏ $H_0$ đúng), còn **Sai lầm loại II ($\beta$)** là bỏ lọt tội phạm (không bác bỏ $H_0$ sai).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Bản chất trực quan của p-giá trị (p-value)',
              content: String.raw`[Gợi ý tư duy] $p$-giá trị trả lời câu hỏi: *"Nếu $H_0$ thật sự đúng, xác suất để ngẫu nhiên gặp một mẫu cực đoan bằng hoặc hơn mẫu ta vừa đo là bao nhiêu?"*. Nếu $p$ rất nhỏ ($p \le \alpha$), nghĩa là sự kiện ta quan sát quá khó xảy ra ngẫu nhiên dưới $H_0 \implies$ ta nghi ngờ và bác bỏ $H_0$. Nhớ câu thần chú: **"$p$ nhỏ hơn $\alpha$ thì bỏ $H_0$"**.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Quan hệ tương đương giữa Miền bác bỏ $W_\\alpha$ và $p$-giá trị',
              content: String.raw`Với kiểm định một phía phải ($H_1: \theta > \theta_0$), miền bác bỏ là $\{TS > c_\alpha\}$ với $P(TS > c_\alpha \mid H_0) = \alpha$. Khi giá trị thực nghiệm $a > c_\alpha$, hàm sống sót $x \mapsto P(TS > x \mid H_0)$ nghịch biến nên $p = P(TS > a \mid H_0) \le P(TS > c_\alpha \mid H_0) = \alpha$. Do đó quyết định theo $W_\alpha$ và quyết định theo $p$-giá trị luôn cho **cùng một kết luận**.`,
            },
            {
              type: 'formula',
              title: 'Tính tương đương hai tiêu chuẩn quyết định',
              formula: String.raw`a \in W_\alpha \iff p\text{-value}(a) \le \alpha`,
              condition: String.raw`Áp dụng nhất quán cho cả kiểm định hai phía, một phía trái và một phía phải.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề bài hỏi "có khác biệt không", "có thay đổi không", "có vận hành đúng định mức không", "kiểm định lời khẳng định là bằng $c$".',
              method: String.raw`Đặt kiểm định **hai phía**: $H_0: \theta = \theta_0$, $H_1: \theta \neq \theta_0$.`,
              note: String.raw`Khi tra bảng giá trị tới hạn nhớ chia đôi mức ý nghĩa: dùng $1 - \alpha/2$.`,
            },
            {
              signal:
                'Đề bài hỏi "có làm giảm không", "có thấp hơn mức cho phép không", "có bé hơn $c$ không".',
              method: String.raw`Đặt kiểm định **một phía bên trái**: $H_0: \theta \ge \theta_0$ (hay $\theta = \theta_0$), $H_1: \theta < \theta_0$.`,
              note: String.raw`Miền bác bỏ nằm hoàn toàn ở đuôi trái ($z_0 < -z_{1-\alpha}$ hoặc $t_0 < -t^{df}_{1-\alpha}$).`,
            },
            {
              signal: String.raw`Đề bài hỏi "có làm tăng không", "có vượt quá $c$ không", hoặc kiểm định xem có đạt chuẩn "$\le c$" mà mẫu lại cho kết quả lớn hơn $c$.`,
              method: String.raw`Đặt kiểm định **một phía bên phải**: $H_0: \theta \le \theta_0$ (hay $\theta = \theta_0$), $H_1: \theta > \theta_0$.`,
              note: String.raw`Dấu bằng ($=$, $\le$, $\ge$) LUÔN nằm ở $H_0$; dấu chặt ($\neq$, $<$, $>$) LUÔN nằm ở $H_1$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c7-ex1',
            title: 'Ví dụ 1 (Slides 3 & 5): Nhận diện và phát biểu cặp giả thuyết $H_0, H_1$',
            difficulty: 'basic',
            problem: String.raw`Phát biểu giả thuyết không $H_0$ và đối thuyết $H_1$ cho 3 tình huống sau (Slides 3 & 5):
a) Giám đốc nhà máy sản xuất bo mạch chủ máy vi tính tuyên bố tuổi thọ trung bình của một bo mạch chủ là $5$ năm.
b) Gọi $\mu$ là độ thay đổi trung bình trong huyết áp của bệnh nhân sau khi dùng thuốc; bác sĩ cần kiểm tra xem thuốc có ảnh hưởng lên huyết áp hay không.
c) Một khách hàng quan tâm đến tỷ lệ sản phẩm kém chất lượng trong lô hàng mua từ nhà cung cấp, biết tỷ lệ sản phẩm kém tối đa được phép là $5\%$.`,
            thinkingSteps: [
              'Áp dụng 3 nguyên tắc đặt giả thuyết: luôn gắn dấu bằng ($=$, $\\le$, $\\ge$) cho $H_0$ để biết được phân phối của tiêu chuẩn kiểm định tại biên, còn dấu chặt ($\\neq$, $<$, $>$) cho $H_1$.',
              'Xác định đúng tham số tổng thể đang quan tâm: câu (a), (b) là kỳ vọng $\\mu$; câu (c) là tỷ lệ $p$.',
              'Đọc kỹ mục tiêu thực tế của người kiểm định ở câu (c): khách hàng chỉ yên tâm chấp nhận lô hàng khi có bằng chứng tỷ lệ lỗi nhỏ hơn $5\\%$, nên đặt $H_1: p < 0.05$ và $H_0: p \\ge 0.05$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'a) Tuổi thọ bo mạch chủ (Slide 3)',
                content: String.raw`Gọi $X$ là tuổi thọ của một bo mạch chủ (đơn vị: năm) và $\mu = E(X)$. Tuyên bố của giám đốc là giả thuyết về kỳ vọng $\mu = 5$. Nếu kiểm định xem tuyên bố có đúng không (khác $5$ năm là sai):`,
              },
              {
                type: 'formula',
                title: 'Cặp giả thuyết câu (a)',
                formula: String.raw`\begin{cases} H_0 : \mu = 5 \\ H_1 : \mu \neq 5 \end{cases}`,
                condition: String.raw`Kiểm định hai phía với $\mu_0 = 5$.`,
              },
              {
                type: 'formula',
                title: 'b) Ảnh hưởng của thuốc lên huyết áp (Slide 5)',
                formula: String.raw`\begin{cases} H_0 : \mu = 0 \\ H_1 : \mu \neq 0 \end{cases}`,
                condition: String.raw`$H_0$: Không có ảnh hưởng của thuốc lên huyết áp; $H_1$: Có ảnh hưởng của thuốc lên huyết áp.`,
              },
              {
                type: 'formula',
                title: 'c) Tỷ lệ sản phẩm kém chất lượng trong lô hàng (Slide 5)',
                formula: String.raw`\begin{cases} H_0 : p \ge 0.05 \\ H_1 : p < 0.05 \end{cases}`,
                condition: String.raw`$H_0$: Tỷ lệ sản phẩm kém cao hơn (hoặc bằng) mức cho phép $5\%$; $H_1$: Tỷ lệ sản phẩm kém ở mức chấp nhận được ($< 5\%$).`,
              },
            ],
            pitfalls: [
              'Đặt ngược $H_0$ và $H_1$ dẫn đến đặt dấu chặt ($<$, $>$, $\\neq$) vào $H_0$ — vi phạm nguyên tắc 2 vì không xác định được phân phối chuẩn của thống kê kiểm định.',
              'Ở câu (c), nếu đặt $H_0: p \\le 0.05$ thì khi không bác bỏ $H_0$ khách hàng có nguy cơ nhận lô hàng kém chất lượng mà chưa có bằng chứng mạnh; đặt $H_0: p \\ge 0.05$ giúp kiểm soát rủi ro mua nhầm hàng xấu dưới mức $\\alpha$.',
            ],
          },
          {
            id: 'mth00044-c7-ex2',
            title: '[Gợi ý tư duy] Diễn giải Sai lầm loại I, loại II & Quy tắc p-giá trị cho tình huống lô hàng 5%',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] Xét tiếp bài toán kiểm định tỷ lệ sản phẩm kém chất lượng ở Slide 5 với $H_0: p \ge 0.05$ và $H_1: p < 0.05$ (mức ý nghĩa $\alpha = 0.05$).
a) Hãy mô tả bằng lời Sai lầm loại I và Sai lầm loại II trong ngữ cảnh thực tế của khách hàng.
b) Giả sử từ mẫu kiểm tra, ta tính được $p\text{-value} = 0.023$. Hãy đưa ra kết luận ở mức ý nghĩa $\alpha = 0.05$ và $\alpha = 0.01$.`,
            thinkingSteps: [
              'Nhớ định nghĩa Slide 10: Sai lầm loại I = bác bỏ $H_0$ khi thực tế $H_0$ đúng; Sai lầm loại II = không bác bỏ $H_0$ khi thực tế $H_0$ sai.',
              'Thay ý nghĩa thực tế của $H_0$ ("lô hàng kém chất lượng, $p \\ge 5\\%$") và $H_1$ ("lô hàng đạt chuẩn, $p < 5\\%$") vào hai định nghĩa trên.',
              'So sánh trực tiếp $p\\text{-value} = 0.023$ với từng mức $\\alpha$: bác bỏ $H_0$ khi và chỉ khi $p \\le \\alpha$.',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'a) Phân tích Sai lầm loại I và Sai lầm loại II',
                items: [
                  String.raw`**Sai lầm loại I (xác suất $\alpha$)**: Bác bỏ $H_0$ (kết luận lô hàng đạt chuẩn và mua hàng) trong khi thực tế $H_0$ đúng (tỷ lệ lỗi thực tế $\ge 5\%$). Đây là rủi ro khách hàng mua phải lô hàng kém chất lượng.`,
                  String.raw`**Sai lầm loại II (xác suất $\beta$)**: Không bác bỏ $H_0$ (từ chối mua lô hàng) trong khi thực tế $H_0$ sai (lô hàng thực sự tốt, $p < 5\%$). Đây là rủi ro bỏ lỡ một lô hàng đạt yêu cầu.`,
                ],
              },
              {
                type: 'bullets',
                title: 'b) Kết luận theo $p$-giá trị $= 0.023$',
                items: [
                  String.raw`Tại $\alpha = 0.05$: Vì $p = 0.023 \le 0.05 \implies$ **Bác bỏ $H_0$**. Có đủ cơ sở kết luận tỷ lệ sản phẩm kém ở mức chấp nhận được ($p < 5\%$).`,
                  String.raw`Tại $\alpha = 0.01$: Vì $p = 0.023 > 0.01 \implies$ **Chưa đủ cơ sở để bác bỏ $H_0$**. (Điều này minh họa đúng Định nghĩa 4: $p = 0.023$ chính là mức ý nghĩa nhỏ nhất để có thể bác bỏ $H_0$.)`,
                ],
              },
            ],
            pitfalls: [
              'Nhầm chiều so sánh $p$-value (tưởng $p > \\alpha$ mới bác bỏ $H_0$). Luôn nhớ: $p$-value càng NHỎ thì bằng chứng chống lại $H_0$ càng MẠNH.',
              'Kết luận "chấp nhận $H_0$ hoàn toàn đúng" khi $p > \\alpha$ thay vì phát biểu chuẩn mực "chưa đủ cơ sở để bác bỏ $H_0$".',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt chính xác $H_0$ (luôn chứa dấu bằng $=, \\le, \\ge$) và $H_1$ (chứa dấu chặt $\\neq, <, >$).',
          'Nhận diện đúng 3 dạng kiểm định (hai phía, một phía trái, một phía phải) từ câu hỏi thực tế của đề bài.',
          'Hiểu rõ miền bác bỏ $W_\\alpha$, miền chấp nhận $W_\\alpha^c$ và quy tắc $z \\in W_\\alpha \\implies$ bác bỏ $H_0$.',
          'Thuộc lòng ma trận $2 \\times 2$ của Sai lầm loại I ($\\alpha = P(W_\\alpha \\mid H_0)$) và Sai lầm loại II ($\\beta = P(W_\\alpha^c \\mid H_1)$).',
          'Áp dụng thành thạo công thức $p$-giá trị cho cả 3 dạng đối thuyết và quy tắc bác bỏ $H_0$ khi $p \\le \\alpha$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c7-fc1',
            question: 'Phân biệt Sai lầm loại I ($\\alpha$) và Sai lầm loại II ($\\beta$) trong kiểm định giả thuyết?',
            answer:
              'Sai lầm loại I: bác bỏ $H_0$ khi thực tế $H_0$ đúng, $\\alpha = P(W_\\alpha \\mid H_0)$ (mức ý nghĩa). Sai lầm loại II: không bác bỏ $H_0$ khi thực tế $H_0$ sai, $\\beta = P(W_\\alpha^c \\mid H_1)$.',
            tag: 'Khái niệm',
          },
          {
            id: 'mth00044-c7-fc2',
            question: 'Định nghĩa $p$-giá trị (p-value) theo Slide 12 và quy tắc ra quyết định?',
            answer:
              '$p$-giá trị là mức ý nghĩa nhỏ nhất dùng để bác bỏ giả thuyết $H_0$ ứng với giá trị thống kê kiểm định tính trên mẫu. Ta bác bỏ $H_0$ khi $p\\text{-value} \\le \\alpha$.',
            tag: 'p-value',
          },
          {
            id: 'mth00044-c7-fc3',
            question: 'Nếu giá trị thống kê thực nghiệm $z \\in W_\\alpha^c$, kết luận chuẩn xác là gì?',
            answer:
              'Chưa đủ cơ sở để bác bỏ giả thuyết $H_0$ với mức ý nghĩa $\\alpha$ cho trước.',
            tag: 'Quy tắc',
          },
          {
            id: 'mth00044-c7-fc4',
            question: 'Công thức tổng quát tính $p$-giá trị cho 3 dạng kiểm định (hai phía, trái, phải) với thống kê $TS$ và giá trị mẫu $a$?',
            answer:
              'Hai phía: $P(|TS| > |a| \\mid H_0)$; Một phía trái: $P(TS < a \\mid H_0)$; Một phía phải: $P(TS > a \\mid H_0)$.',
            tag: 'p-value',
          },
        ],
      },

      {
        id: 'MTH00044-c7-t2',
        title: 'Kiểm định giả thuyết cho trường hợp một mẫu (Kỳ vọng & Tỷ lệ)',
        summary:
          'Toàn bộ lý thuyết, tiêu chuẩn kiểm định, bảng miền bác bỏ W_α, p-giá trị và 4 ví dụ đầy đủ (Ví dụ 2–5) cho bài toán kiểm định một mẫu: kỳ vọng biết phương sai, kỳ vọng chưa biết phương sai và tỷ lệ tổng thể.',
        keywords: [
          'kiểm định một mẫu',
          'kiểm định kỳ vọng',
          'biết phương sai',
          'không biết phương sai',
          'phân phối chuẩn tắc',
          'phân phối student',
          'kiểm định tỷ lệ',
          'z0',
          't0',
          'miền bác bỏ',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Kiểm định kỳ vọng — TH biết phương sai $\\sigma^2$ (Slides 14–17)',
            formula: String.raw`z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \sim \mathcal{N}(0, 1)`,
            condition: String.raw`Mẫu $X_1, \dots, X_n$ từ tổng thể chuẩn $\mathcal{N}(\mu, \sigma^2)$ (hoặc mẫu lớn $n > 30$) với $\sigma^2$ đã biết, so sánh $\mu$ với $\mu_0$.`,
          },
          {
            type: 'table',
            title: 'Bảng Miền bác bỏ $W_\\alpha$ và $p$-giá trị cho thống kê $Z$ (Slides 16–17 & 29)',
            headers: ['Giả thuyết', 'Miền bác bỏ $W_\\alpha$', '$p$-giá trị (p-value)'],
            rows: [
              [
                String.raw`$H_0: \mu = \mu_0$, $H_1: \mu \neq \mu_0$`,
                String.raw`$W_\alpha = \{z_0 : |z_0| > z_{1-\alpha/2}\}$`,
                String.raw`$p = 2[1 - \Phi(|z_0|)]$`,
              ],
              [
                String.raw`$H_0: \mu = \mu_0$, $H_1: \mu < \mu_0$`,
                String.raw`$W_\alpha = \{z_0 : z_0 < -z_{1-\alpha}\}$`,
                String.raw`$p = \Phi(z_0)$`,
              ],
              [
                String.raw`$H_0: \mu = \mu_0$, $H_1: \mu > \mu_0$`,
                String.raw`$W_\alpha = \{z_0 : z_0 > z_{1-\alpha}\}$`,
                String.raw`$p = 1 - \Phi(z_0)$`,
              ],
            ],
            content: String.raw`Ký hiệu $z_\gamma$ là phân vị trái của chuẩn tắc thỏa $\Phi(z_\gamma) = P(Z \le z_\gamma) = \gamma$. Bảng này dùng chung cho **kiểm định kỳ vọng biết $\sigma^2$**, **kiểm định kỳ vọng chưa biết $\sigma^2$ khi mẫu lớn ($n > 30$)**, và **kiểm định tỷ lệ mẫu lớn**.`,
          },
          {
            type: 'formula',
            title: '2. Kiểm định kỳ vọng — TH không biết phương sai $\\sigma^2$ (Slides 20–23)',
            formula: String.raw`t_0 = \frac{\bar{x} - \mu_0}{s / \sqrt{n}} \sim T(n - 1)`,
            condition: String.raw`Mẫu $X_1, \dots, X_n$ từ tổng thể chuẩn $\mathcal{N}(\mu, \sigma^2)$, chưa biết $\sigma^2$; dùng ước lượng không chệch $s$ thay cho $\sigma$. Khi $H_0$ đúng, $t_0$ có phân phối Student với $n-1$ bậc tự do. (Khi $n > 30$, có thể xấp xỉ bởi chuẩn tắc $Z_0 \sim \mathcal{N}(0,1)$ theo ĐL Giới hạn Trung tâm.)`,
          },
          {
            type: 'table',
            title: 'Bảng Miền bác bỏ $W_\\alpha$ và $p$-giá trị cho thống kê $T$ — mẫu nhỏ (Slides 22–23)',
            headers: ['Giả thuyết', 'Miền bác bỏ $W_\\alpha$', '$p$-giá trị (p-value)'],
            rows: [
              [
                String.raw`$H_0: \mu = \mu_0$, $H_1: \mu \neq \mu_0$`,
                String.raw`$W_\alpha = \{t_0 : |t_0| > t_{1-\alpha/2}^{n-1}\}$`,
                String.raw`$p = 2\mathbb{P}(t^{n-1} \ge |t_0|)$`,
              ],
              [
                String.raw`$H_0: \mu = \mu_0$, $H_1: \mu < \mu_0$`,
                String.raw`$W_\alpha = \{t_0 : t_0 < -t_{1-\alpha}^{n-1}\}$`,
                String.raw`$p = \mathbb{P}(t^{n-1} \le t_0)$`,
              ],
              [
                String.raw`$H_0: \mu = \mu_0$, $H_1: \mu > \mu_0$`,
                String.raw`$W_\alpha = \{t_0 : t_0 > t_{1-\alpha}^{n-1}\}$`,
                String.raw`$p = \mathbb{P}(t^{n-1} \ge t_0)$`,
              ],
            ],
            content: String.raw`Trong bảng tra Student HCMUS, $t_\gamma^{n-1}$ thỏa $\mathbb{P}(T \le t_\gamma^{n-1}) = \gamma$.`,
          },
          {
            type: 'formula',
            title: '3. Kiểm định giả thuyết cho tỷ lệ tổng thể $p$ (Slides 25–29)',
            formula: String.raw`z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} \sim \mathcal{N}(0, 1), \qquad \hat{p} = \frac{Y}{n}`,
            condition: String.raw`Cỡ mẫu lớn thỏa $np_0 \ge 5$ và $n(1 - p_0) \ge 5$, với $Y \sim B(n, p)$ là số phần tử mang đặc tính $A$ trong $n$ phép thử độc lập. Miền bác bỏ và $p$-giá trị giống kiểm định $Z$ cho kỳ vọng.`,
          },
          {
            type: 'diagram',
            title: 'Sơ đồ chọn tiêu chuẩn kiểm định một mẫu',
            mermaid: String.raw`flowchart TD
  Q1{"Tham số cần kiểm định?"}
  Q1 -- "Tỷ lệ p" --> P1{"np0 >= 5 và n(1-p0) >= 5?"}
  P1 -- "Có (mẫu lớn)" --> PZ["Dùng z0 với mẫu số sqrt(p0(1-p0)/n)"]
  Q1 -- "Kỳ vọng mu" --> Q2{"Đã biết phương sai tổng thể sigma^2?"}
  Q2 -- "Đã biết" --> MZ1["Dùng z0 = (xbar - mu0) / (sigma / sqrt(n))"]
  Q2 -- "Chưa biết (dùng s)" --> Q3{"Cỡ mẫu n > 30?"}
  Q3 -- "Có (mẫu lớn)" --> MZ2["Xấp xỉ chuẩn tắc z0 hoặc Student T(n-1)"]
  Q3 -- "Không (n <= 30, mẫu chuẩn)" --> MT["Dùng Student t0 ~ T(n-1), tra bảng t^(n-1)"]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao kiểm định tỷ lệ lại dùng $p_0(1-p_0)$ dưới mẫu số mà KHÔNG dùng $\\hat{p}(1-\\hat{p})$?',
              content: String.raw`[Gợi ý tư duy] Đây là khác biệt kinh điển giữa **Khoảng tin cậy** và **Kiểm định giả thuyết**: khi tìm khoảng tin cậy ta không có giá trị giả định nào cho $p$ nên bắt buộc dùng $\hat{p}(1-\hat{p})$. Ngược lại, trong **kiểm định giả thuyết**, mọi tính toán xác suất đều thực hiện **dưới giả định $H_0: p = p_0$ là đúng**, nên phương sai chính xác của $\hat{p}$ khi $H_0$ đúng là $\frac{p_0(1-p_0)}{n}$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đuôi phân phối Student dày hơn chuẩn tắc vì sao?',
              content: String.raw`[Gợi ý tư duy] Khi thay $\sigma$ (hằng số) bằng độ lệch chuẩn mẫu $S$ (bản thân là biến ngẫu nhiên), mẫu số có thêm độ bất định, khiến thống kê $t_0$ dễ dao động ra hai đuôi hơn. Vì vậy giá trị tới hạn $t^{n-1}_{1-\alpha/2}$ luôn lớn hơn $z_{1-\alpha/2}$ — ta đòi hỏi bằng chứng mạnh hơn mới dám bác bỏ $H_0$. Khi $n > 30$, $S$ ước lượng $\sigma$ rất sát nên $T(n-1)$ hội tụ gần như trùng với $\mathcal{N}(0, 1)$.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Nguồn gốc tiêu chuẩn kiểm định $Z_0$ cho tỷ lệ từ định lý Moivre–Laplace / CLT',
              formula: String.raw`\begin{aligned}
Y \sim B(n, p_0) &\implies E(\hat{p}) = E\!\left(\frac{Y}{n}\right) = p_0, \quad \mathrm{Var}(\hat{p}) = \frac{p_0(1-p_0)}{n} \\
&\implies Z_0 = \frac{\hat{p} - E(\hat{p})}{\sqrt{\mathrm{Var}(\hat{p})}} = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}} \approx \mathcal{N}(0, 1)
\end{aligned}`,
              condition: String.raw`Xấp xỉ tốt khi $np_0 \ge 5$ và $n(1 - p_0) \ge 5$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề cho trung bình mẫu $\\bar{x}$, cỡ mẫu $n$, và nói rõ "độ lệch tiêu chuẩn **của tổng thể** $\\sigma$" (hoặc phương sai tổng thể đã biết).',
              method: String.raw`Kiểm định kỳ vọng TH biết $\sigma^2$: tính $z_0 = \frac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$ và so sánh với $z_{1-\alpha/2}$ hoặc $z_{1-\alpha}$.`,
            },
            {
              signal:
                'Đề cho mẫu gồm $n$ quan sát có "trung bình mẫu $\\bar{x}$ và độ lệch tiêu chuẩn (mẫu) $s$", không nhắc tới $\\sigma$ tổng thể.',
              method: String.raw`Kiểm định kỳ vọng TH chưa biết $\sigma^2$: tính $t_0 = \frac{\bar{x}-\mu_0}{s/\sqrt{n}}$. Nếu $n \le 30$ tra bảng Student $t^{n-1}$; nếu $n > 30$ có thể tra chuẩn tắc $Z$ (hoặc $t^{n-1}$).`,
            },
            {
              signal:
                'Đề cho khảo sát $n$ đối tượng thấy có $Y$ đối tượng mang tính chất $A$, yêu cầu kiểm định tỷ lệ so với mốc $p_0$ (dạng phần trăm).',
              method: String.raw`Kiểm định tỷ lệ 1 mẫu: kiểm tra $np_0 \ge 5, n(1-p_0) \ge 5$, tính $\hat{p} = Y/n$ rồi tính $z_0 = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}}$.`,
              note: 'Nhớ đổi phần trăm về số thập phân (ví dụ $50\\% = 0.5$) và dùng $p_0$ ở mẫu số.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c7-ex3',
            title: 'Ví dụ 2 (Slide 18): Kiểm định kỳ vọng biết $\\sigma^2$ — Dây chuyền kem đánh răng P/S',
            difficulty: 'basic',
            problem: String.raw`Dây chuyền sản xuất kem đánh răng P/S được thiết kế để đóng hộp những tuýt kem có trọng lượng trung bình là $6\text{ oz}$ ($1\text{ oz} = 28\text{g}$). Một mẫu gồm $30$ tuýt kem được chọn ngẫu nhiên để kiểm tra định kỳ. Bộ phận điều khiển dây chuyền phải đảm bảo để trọng lượng trung bình mỗi tuýt kem là $6\text{ oz}$; nếu nhiều hơn hoặc ít hơn, dây chuyền phải được điều chỉnh lại.
Giả sử trung bình mẫu của $30$ tuýt kem là $6.1\text{ oz}$ và độ lệch tiêu chuẩn của tổng thể $\sigma = 0.2\text{ oz}$.
Thực hiện kiểm định giả thuyết với mức ý nghĩa $3\%$ để xác định xem dây chuyền sản xuất có vận hành tốt hay không?`,
            thinkingSteps: [
              'Xác định dữ kiện: $\\mu_0 = 6$, $n = 30$, $\\bar{x} = 6.1$, độ lệch chuẩn tổng thể đã biết $\\sigma = 0.2$, mức ý nghĩa $\\alpha = 3\\% = 0.03$.',
              'Cụm từ "nếu nhiều hơn hoặc ít hơn, dây chuyền phải được điều chỉnh lại" $\\implies$ kiểm định **hai phía**: $H_0: \\mu = 6$, $H_1: \\mu \\neq 6$.',
              'Biết $\\sigma^2$ $\\implies$ dùng tiêu chuẩn $z_0 = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$, tra phân vị $z_{1-\\alpha/2} = z_{0.985}$ từ bảng Chuẩn tắc.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định và mức ý nghĩa',
                content: String.raw`Gọi $\mu$ là trọng lượng trung bình thực tế của mỗi tuýt kem. Ta kiểm định hai phía với $\alpha = 0.03$:
$$H_0 : \mu = 6 \quad \text{vs.} \quad H_1 : \mu \neq 6$$`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $z_0$',
                formula: String.raw`z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} = \frac{6.1 - 6}{0.2 / \sqrt{30}} = \frac{0.1}{0.036515} \approx 2.7386`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.03}$ và đối chiếu $p$-giá trị',
                formula: String.raw`\begin{aligned}
z_{1 - \alpha/2} &= z_{1 - 0.015} = z_{0.985} \approx 2.1701 \quad (\Phi(2.17) = 0.9850) \\
W_{0.03} &= \{z_0 : |z_0| > 2.1701\} \\
p\text{-value} &= 2\big[1 - \Phi(|z_0|)\big] \approx 2\big[1 - \Phi(2.74)\big] = 2(1 - 0.9969) = 0.0062
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $|z_0| \approx 2.7386 > 2.1701$ (tương đương $p \approx 0.0062 \le \alpha = 0.03$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $3\%$, dây chuyền sản xuất **không vận hành tốt** và cần được điều chỉnh lại.`,
              },
            ],
            pitfalls: [
              'Quên chia đôi $\\alpha = 0.03$ cho kiểm định hai phía (tra nhầm $z_{0.97} = 1.88$ thay vì $z_{0.985} = 2.17$).',
              'Đổi đơn vị $1\\text{ oz} = 28\\text{g}$ không cần thiết (vì $\\mu_0$, $\\bar{x}$, $\\sigma$ đều đang cùng đơn vị $\\text{oz}$).',
            ],
          },
          {
            id: 'mth00044-c7-ex4',
            title: 'Ví dụ 3 (Slide 19): Kiểm định kỳ vọng biết $\\sigma^2$ (một phía) — Dịch vụ cấp cứu EMS',
            difficulty: 'basic',
            problem: String.raw`Một bệnh viện tại trung tâm thành phố cung cấp dịch vụ cấp cứu tại nhà. Với khoảng $20$ xe cấp cứu, mục tiêu của trung tâm là cung cấp dịch vụ cấp cứu trong khoảng thời gian trung bình là $12$ phút sau khi nhận được điện thoại yêu cầu. Một mẫu ngẫu nhiên gồm thời gian đáp ứng khi có yêu cầu của $40$ ca cấp cứu được chọn. Trung bình mẫu là $13.25$ phút. Biết rằng độ lệch tiêu chuẩn của tổng thể là $\sigma = 3.2$ phút. Giám đốc EMS muốn thực hiện một kiểm định, với mức ý nghĩa $5\%$, để xác định xem liệu thời gian một ca cấp cứu có bé hơn hoặc bằng $12$ phút hay không?`,
            thinkingSteps: [
              'Tóm tắt dữ kiện: $\\mu_0 = 12$, $n = 40$, $\\bar{x} = 13.25$, $\\sigma = 3.2$ (đã biết), $\\alpha = 5\\% = 0.05$. Lưu ý con số "$20$ xe cấp cứu" chỉ là bối cảnh, KHÔNG phải cỡ mẫu $n$!',
              'Giả thuyết $H_0$ chứa dấu bằng: $H_0: \\mu \\le 12$ (hay $\\mu = 12$ — đạt mục tiêu), đối thuyết một phía phải $H_1: \\mu > 12$ (không đạt mục tiêu, lớn hơn $12$ phút).',
              'Dùng tiêu chuẩn $z_0$ và miền bác bỏ một phía phải $W_{0.05} = \\{z_0 : z_0 > z_{0.95}\\}$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết và mức ý nghĩa',
                content: String.raw`Gọi $\mu$ là thời gian đáp ứng trung bình của một ca cấp cứu. Với $\alpha = 0.05$, ta kiểm định một phía bên phải:
$$H_0 : \mu \le 12 \ (\text{hay } \mu = 12) \quad \text{vs.} \quad H_1 : \mu > 12$$`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $z_0$',
                formula: String.raw`z_0 = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} = \frac{13.25 - 12}{3.2 / \sqrt{40}} = \frac{1.25}{0.505964} \approx 2.4705`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.05}$ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
z_{1-\alpha} &= z_{0.95} \approx 1.6449 \quad (\text{table: } 1.645) \\
W_{0.05} &= \{z_0 : z_0 > 1.6449\} \\
p\text{-value} &= 1 - \Phi(z_0) \approx 1 - \Phi(2.47) = 1 - 0.9932 = 0.0068
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $z_0 \approx 2.4705 > 1.6449$ (và $p \approx 0.0068 \le 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ bằng chứng kết luận thời gian trung bình một ca cấp cứu **lớn hơn $12$ phút** (chưa đạt mục tiêu $\le 12$ phút của trung tâm).`,
              },
            ],
            pitfalls: [
              'Đọc lướt lấy nhầm $n = 20$ (số xe cấp cứu) thay vì cỡ mẫu đúng $n = 40$ (số ca cấp cứu được chọn).',
              'Đặt nhầm $H_1: \\mu < 12$ dù đề hỏi "có bé hơn hoặc bằng $12$ phút hay không" — vì dấu $\\le$ PHẢI thuộc $H_0$, phần phủ định là $H_1: \\mu > 12$.',
            ],
          },
          {
            id: 'mth00044-c7-ex5',
            title: 'Ví dụ 4 (Slide 24): Kiểm định kỳ vọng không biết $\\sigma^2$ — Trạm radar bắn tốc độ',
            difficulty: 'basic',
            problem: String.raw`Trạm cảnh sát giao thông trên đường cao tốc thực hiện bắn tốc độ định kỳ tại các địa điểm khác nhau để kiểm tra tốc độ phương tiện. Một mẫu tốc độ xe được chọn để kiểm định giả thuyết:
$$\begin{cases} H_0 : \mu = 65 \\ H_1 : \mu > 65 \end{cases}$$
Những vị trí mà bác bỏ $H_0$ là những vị trí tốt nhất được chọn để đặt radar kiểm soát tốc độ.
Tại địa điểm F, một mẫu gồm tốc độ của $64$ phương tiện có trung bình là $66.2\text{ mph}$ và độ lệch tiêu chuẩn $4.2\text{ mph}$. Sử dụng $\alpha = 5\%$ để kiểm định giả thuyết.`,
            thinkingSteps: [
              'Tóm tắt dữ kiện: $\\mu_0 = 65$, $n = 64$, $\\bar{x} = 66.2$, độ lệch chuẩn mẫu $s = 4.2$ (không biết $\\sigma^2$), $\\alpha = 0.05$, kiểm định một phía bên phải ($H_1: \\mu > 65$).',
              'Tính thống kê $t_0 = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$.',
              'Vì $n = 64 > 30$, đối chiếu cả hai cách: dùng phân phối Student $T(63)$ (theo Slide 21–22) và xấp xỉ chuẩn tắc $\\mathcal{N}(0,1)$ (theo bảng `Ôn tập XSTK.pdf` cho $n > 30$).',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Bước 1–3: Giả thuyết và giá trị thống kê kiểm định',
                formula: String.raw`t_0 = \frac{\bar{x} - \mu_0}{s / \sqrt{n}} = \frac{66.2 - 65}{4.2 / \sqrt{64}} = \frac{1.2}{4.2 / 8} = \frac{1.2}{0.525} = \frac{16}{7} \approx 2.2857`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.05}$ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
\text{Student } T(63): \quad t_{0.95}^{63} &\approx 1.6694 \quad (t_{0.95}^{60} = 1.6706,\ p \approx 0.0128) \\
\text{Normal approx. } (n > 30): \quad z_{0.95} &\approx 1.6449 \quad (p \approx 1 - \Phi(2.29) = 0.0110)
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Trong cả hai cách tra bảng, ta đều có $t_0 \approx 2.2857 > 1.6694 > 1.6449$ (và $p < 0.05$), nên ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, tốc độ trung bình tại địa điểm F lớn hơn $65\text{ mph}$, do đó **địa điểm F là vị trí tốt để đặt radar kiểm soát tốc độ**.`,
              },
            ],
            pitfalls: [
              'Tra nhầm cột hai phía $t^{63}_{0.975} \\approx 1.998$ thay vì cột một phía $t^{63}_{0.95} \\approx 1.6694$ (tuy bài này vẫn bác bỏ $H_0$, nhưng sai điểm quy trình).',
              'Bấm nhầm $\\sqrt{64}$ ở mẫu số thành $64$.',
            ],
          },
          {
            id: 'mth00044-c7-ex6',
            title: 'Ví dụ 5 (Slide 26): Kiểm định tỷ lệ một mẫu — Cục An toàn giao thông',
            difficulty: 'basic',
            problem: String.raw`Trong kỳ nghỉ giáng sinh và đầu năm mới, Cục An toàn giao thông đã thống kê được có $500$ người chết và $25000$ người bị thương do các vụ tai nạn giao thông trên toàn quốc. Theo thông cáo của Cục ATGT thì khoảng $50\%$ số vụ tai nạn có liên quan đến rượu bia.
Khảo sát ngẫu nhiên $120$ vụ tai nạn thấy có $67$ vụ do ảnh hưởng của rượu bia. Sử dụng số liệu trên để kiểm định lời khẳng định của Cục ATGT với mức ý nghĩa $\alpha = 5\%$.`,
            thinkingSteps: [
              'Lọc đúng dữ kiện kiểm định: $p_0 = 50\\% = 0.5$, cỡ mẫu $n = 120$, số vụ liên quan rượu bia $Y = 67$. (Các số $500$ người chết và $25000$ người bị thương chỉ là thông tin nền!)',
              'Kiểm tra điều kiện mẫu lớn: $np_0 = 120(0.5) = 60 \\ge 5$ và $n(1-p_0) = 60 \\ge 5$ (thỏa mãn).',
              'Kiểm định "lời khẳng định khoảng $50\\%$" $\\implies$ kiểm định **hai phía**: $H_0: p = 0.5$, $H_1: p \\neq 0.5$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định và tỷ lệ mẫu',
                content: String.raw`Gọi $p$ là tỷ lệ thực tế các vụ tai nạn liên quan đến rượu bia. Với $\alpha = 0.05$, ta kiểm định:
$$H_0 : p = 0.5 \quad \text{vs.} \quad H_1 : p \neq 0.5$$
Tỷ lệ mẫu: $\hat{p} = \dfrac{67}{120} \approx 0.5583$. Kiểm tra điều kiện: $np_0 = 60 \ge 5$, $n(1-p_0) = 60 \ge 5$.`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $z_0$',
                formula: String.raw`z_0 = \frac{\hat{p} - p_0}{\sqrt{\dfrac{p_0(1 - p_0)}{n}}} = \frac{\dfrac{67}{120} - 0.5}{\sqrt{\dfrac{0.5 \times 0.5}{120}}} = \frac{7/120}{0.045644} = \frac{7}{\sqrt{30}} \approx 1.2780`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.05}$ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
z_{1 - \alpha/2} &= z_{0.975} = 1.9600 \\
W_{0.05} &= \{z_0 : |z_0| > 1.96\} \\
p\text{-value} &= 2\big[1 - \Phi(1.2780)\big] \approx 2\big[1 - \Phi(1.28)\big] = 2(1 - 0.8997) = 0.2006 \quad (\text{exact: } 0.2012)
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $|z_0| \approx 1.2780 < 1.96$ (và $p \approx 0.2012 > 0.05$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Số liệu mẫu không mâu thuẫn với lời khẳng định $50\%$ của Cục ATGT ở mức ý nghĩa $5\%$.`,
              },
            ],
            pitfalls: [
              'Dùng sai mẫu số $\\sqrt{\\hat{p}(1-\\hat{p})/n}$ thay vì $\\sqrt{p_0(1-p_0)/n}$.',
              'Làm tròn $\\hat{p} = 67/120 \\approx 0.56$ quá sớm rồi mới trừ $0.5$, gây sai lệch kết quả $z_0$.',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt ngay 3 bài toán 1 mẫu: kỳ vọng biết $\\sigma^2$ ($Z$), kỳ vọng chưa biết $\\sigma^2$ ($T(n-1)$ hoặc $Z$ khi $n > 30$), tỷ lệ ($Z$).',
          'Kiểm tra điều kiện mẫu lớn $np_0 \\ge 5$ và $n(1-p_0) \\ge 5$ trước khi dùng xấp xỉ chuẩn cho tỷ lệ.',
          'Luôn dùng $p_0(1-p_0)$ dưới căn ở mẫu số thống kê kiểm định tỷ lệ.',
          'Không nhầm mức phân vị hai phía ($1-\\alpha/2$) với một phía ($1-\\alpha$).',
          'Luôn kiểm tra dấu của $z_0$ / $t_0$ có thuận chiều với đối thuyết một phía hay không.',
        ],
        flashcards: [
          {
            id: 'mth00044-c7-fc5',
            question: 'Công thức tiêu chuẩn kiểm định kỳ vọng 1 mẫu khi chưa biết $\\sigma^2$ (mẫu nhỏ $n \\le 30$, tổng thể chuẩn)?',
            answer:
              '$t_0 = \\dfrac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\sim T(n - 1)$ (phân phối Student với $n-1$ bậc tự do).',
            tag: '1 mẫu — Kỳ vọng',
          },
          {
            id: 'mth00044-c7-fc6',
            question: 'Điều kiện và công thức thống kê kiểm định tỷ lệ 1 mẫu?',
            answer:
              'Điều kiện: $np_0 \\ge 5$ và $n(1-p_0) \\ge 5$. Thống kê: $z_0 = \\dfrac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}} \\sim \\mathcal{N}(0, 1)$ với $\\hat{p} = Y/n$.',
            tag: '1 mẫu — Tỷ lệ',
          },
          {
            id: 'mth00044-c7-fc7',
            question: 'Miền bác bỏ $W_\\alpha$ của kiểm định $Z$ cho 3 dạng đối thuyết $\\neq$, $<$, $>$?',
            answer:
              '$H_1 (\\neq): |z_0| > z_{1-\\alpha/2}$; $H_1 (<): z_0 < -z_{1-\\alpha}$; $H_1 (>): z_0 > z_{1-\\alpha}$.',
            tag: 'Miền bác bỏ',
          },
          {
            id: 'mth00044-c7-fc8',
            question: 'Công thức $p$-giá trị của kiểm định Student $T(n-1)$ cho 3 dạng đối thuyết?',
            answer:
              '$H_1 (\\neq): 2\\mathbb{P}(t^{n-1} \\ge |t_0|)$; $H_1 (<): \\mathbb{P}(t^{n-1} \\le t_0)$; $H_1 (>): \\mathbb{P}(t^{n-1} \\ge t_0)$.',
            tag: 'p-value',
          },
        ],
      },

      {
        id: 'MTH00044-c7-t3',
        title:
          'Kiểm định giả thuyết cho trường hợp hai mẫu độc lập (Hai tỷ lệ, Kiểm định F hai phương sai & Hai kỳ vọng)',
        summary:
          'Đầy đủ các bài toán so sánh trên hai mẫu độc lập (Slides 30–47): so sánh hai tỷ lệ, so sánh hai kỳ vọng khi biết phương sai, kiểm định F so sánh hai phương sai, so sánh hai kỳ vọng khi chưa biết phương sai (mẫu lớn, pooled t-test khi σ₁² = σ₂², Welch t-test khi σ₁² ≠ σ₂²) kèm 5 ví dụ (Ví dụ 6–10).',
        keywords: [
          'hai mẫu độc lập',
          'so sánh hai tỷ lệ',
          'so sánh hai kỳ vọng',
          'kiểm định F',
          'so sánh hai phương sai',
          'phương sai mẫu chung',
          'pooled variance',
          'Welch t-test',
          'bậc tự do df',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. So sánh hai tỷ lệ $p_1, p_2$ trên hai mẫu độc lập (Slides 30–32)',
            formula: String.raw`z_0 = \frac{\hat{p}_1 - \hat{p}_2 - D_0}{\sqrt{\hat{p}(1 - \hat{p})\left(\dfrac{1}{n} + \dfrac{1}{m}\right)}} \sim \mathcal{N}(0, 1), \quad \hat{p}_1 = \frac{X}{n}, \quad \hat{p}_2 = \frac{Y}{m}, \quad \hat{p} = \frac{X + Y}{n + m}`,
            condition: String.raw`Hai mẫu độc lập cỡ $n$ và $m$ với $X \sim B(n, p_1)$, $Y \sim B(m, p_2)$; điều kiện cỡ mẫu lớn: $np_1 > 5$, $n(1-p_1) > 5$, $mp_2 > 5$, $m(1-p_2) > 5$. Miền bác bỏ & $p$-giá trị theo chuẩn tắc $Z$.`,
          },
          {
            type: 'formula',
            title: '2. So sánh hai kỳ vọng — TH biết phương sai $\\sigma_1^2, \\sigma_2^2$ (Slides 34–36)',
            formula: String.raw`z_0 = \frac{\bar{X} - \bar{Y} - D_0}{\sqrt{\dfrac{\sigma_1^2}{n} + \dfrac{\sigma_2^2}{m}}} \sim \mathcal{N}(0, 1)`,
            condition: String.raw`Hai mẫu độc lập $X_1, \dots, X_n \sim \mathcal{N}(\mu_1, \sigma_1^2)$ và $Y_1, \dots, Y_m \sim \mathcal{N}(\mu_2, \sigma_2^2)$, đã biết $\sigma_1^2, \sigma_2^2$. Kiểm định $H_0: \mu_1 - \mu_2 = D_0$; miền bác bỏ & $p$-giá trị theo chuẩn tắc $Z$.`,
          },
          {
            type: 'formula',
            title: '3. Kiểm định phụ $F$ so sánh hai phương sai $H_0: \\sigma_1^2 = \\sigma_2^2$ vs. $H_1: \\sigma_1^2 \\neq \\sigma_2^2$ (Slides 40–42)',
            formula: String.raw`F = \frac{S_1^2 / \sigma_1^2}{S_2^2 / \sigma_2^2} \sim \mathfrak{F}(n - 1, m - 1); \qquad \text{under } H_0: \quad f = \frac{S_1^2}{S_2^2} \sim \mathfrak{F}(n - 1, m - 1)`,
            condition: String.raw`Vì $\frac{(n-1)S_1^2}{\sigma_1^2} \sim \chi^2(n-1)$ và $\frac{(m-1)S_2^2}{\sigma_2^2} \sim \chi^2(m-1)$ độc lập. Quy ước phân vị trên $\mathbb{P}(F > f_{\alpha, u, v}) = \alpha$ và tính chất nghịch đảo chuẩn: $f_{1-\alpha, u, v} = \dfrac{1}{f_{\alpha, v, u}}$.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý quan trọng về miền bác bỏ hai phía của kiểm định $F$ (Slides 41–42)',
            content: String.raw`Phân phối $\mathfrak{F}(u, v)$ chỉ nhận giá trị dương và **không đối xứng**. Slide 42 ghi gọn quy tắc so sánh đuôi phải: nếu đặt phương sai mẫu **lớn hơn** lên tử số ($f = \max(S_1^2, S_2^2) / \min(S_1^2, S_2^2) \ge 1$) với bậc tự do tử và mẫu tương ứng $(df_1, df_2)$, ta bác bỏ $H_0: \sigma_1^2 = \sigma_2^2$ khi $f > F_{1-\alpha/2}(df_1, df_2)$ (theo ký hiệu phân vị trái; tức $f > f_{\alpha/2, df_1, df_2}$ theo phân vị trên). Nếu giữ cố định $f = S_1^2 / S_2^2$, miền bác bỏ hai phía đầy đủ là $f > F_{1-\alpha/2}(n-1, m-1)$ hoặc $f < F_{\alpha/2}(n-1, m-1) = 1 / F_{1-\alpha/2}(m-1, n-1)$.`,
          },
          {
            type: 'formula',
            title: '4a. So sánh hai kỳ vọng — Không biết $\\sigma^2$, mẫu nhỏ, $\\sigma_1^2 = \\sigma_2^2 = \\sigma^2$ (Slides 43–44)',
            formula: String.raw`t_0 = \frac{\bar{x} - \bar{y} - D_0}{S_p \sqrt{\dfrac{1}{n} + \dfrac{1}{m}}} \sim T(n + m - 2), \qquad S_p^2 = \frac{(n - 1)S_1^2 + (m - 1)S_2^2}{n + m - 2}`,
            condition: String.raw`$S_p^2$ là **phương sai mẫu chung** (pooled variance); bậc tự do $df = n + m - 2$. Miền bác bỏ & $p$-giá trị theo Student $t^{df}$.`,
          },
          {
            type: 'formula',
            title: '4b. So sánh hai kỳ vọng — Không biết $\\sigma^2$, mẫu nhỏ, $\\sigma_1^2 \\neq \\sigma_2^2$ (Welch, Slide 45)',
            formula: String.raw`t_0 = \frac{\bar{x} - \bar{y} - D_0}{\sqrt{\dfrac{S_1^2}{n} + \dfrac{S_2^2}{m}}} \sim T(df), \qquad df = \frac{\left[(s_1^2 / n) + (s_2^2 / m)\right]^2}{\dfrac{(s_1^2 / n)^2}{n - 1} + \dfrac{(s_2^2 / m)^2}{m - 1}}`,
            condition: String.raw`Miền bác bỏ và $p$-giá trị giống trường hợp $\sigma_1^2 = \sigma_2^2$ nhưng dùng bậc tự do $df$ (làm tròn xuống phần nguyên khi tra bảng Student). Với **mẫu lớn** ($n > 30, m > 30$), thống kê trên xấp xỉ $\mathcal{N}(0, 1)$.`,
          },
          {
            type: 'table',
            title: 'Bảng tổng hợp Miền bác bỏ & $p$-giá trị cho hai mẫu độc lập (Slides 32, 36, 44–45)',
            headers: ['Đối thuyết $H_1$', 'Thống kê $Z$ (tỷ lệ / biết $\\sigma^2$ / mẫu lớn)', 'Thống kê $T$ (mẫu nhỏ, bậc tự do $df$)'],
            rows: [
              [
                String.raw`Hai phía ($\neq D_0$)`,
                String.raw`$|z_0| > z_{1-\alpha/2}$; $p = 2[1-\Phi(|z_0|)]$`,
                String.raw`$|t_0| > t_{1-\alpha/2}^{df}$; $p = 2\mathbb{P}(t^{df} \ge |t_0|)$`,
              ],
              [
                String.raw`Một phía trái ($< D_0$)`,
                String.raw`$z_0 < -z_{1-\alpha}$; $p = \Phi(z_0)$`,
                String.raw`$t_0 < -t_{1-\alpha}^{df}$; $p = \mathbb{P}(t^{df} \le t_0)$`,
              ],
              [
                String.raw`Một phía phải ($> D_0$)`,
                String.raw`$z_0 > z_{1-\alpha}$; $p = 1-\Phi(z_0)$`,
                String.raw`$t_0 > t_{1-\alpha}^{df}$; $p = \mathbb{P}(t^{df} \ge t_0)$`,
              ],
            ],
          },
          {
            type: 'diagram',
            title: 'Cây quyết định kiểm định hai mẫu độc lập',
            mermaid: String.raw`flowchart TD
  A{"So sánh 2 mẫu độc lập"}
  A -- "Hai tỷ lệ p1, p2" --> P["Tính p_hat gộp -> dùng Z0"]
  A -- "Hai kỳ vọng mu1, mu2" --> B{"Biết sigma1^2, sigma2^2?"}
  B -- "Có" --> Z1["Dùng Z0 với sigma1^2/n + sigma2^2/m"]
  B -- "Không" --> C{"Cả hai mẫu lớn (n>30, m>30)?"}
  C -- "Có" --> Z2["Dùng Z0 thay sigma bằng S1, S2"]
  C -- "Không (mẫu nhỏ)" --> D{"Kiểm định F hoặc giả thiết đề bài: sigma1^2 = sigma2^2?"}
  D -- "Bằng nhau" --> T1["Tính Sp^2 -> Pooled t-test, df = n + m - 2"]
  D -- "Khác nhau" --> T2["Welch t-test, df theo công thức (6)"]`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao $S_p^2$ là trung bình có trọng số của $S_1^2$ và $S_2^2$?',
              content: String.raw`[Gợi ý tư duy] Khi biết hai tổng thể có cùng phương sai $\sigma^2$, cả $S_1^2$ và $S_2^2$ đều đang ước lượng cùng một đại lượng $\sigma^2$. Mẫu nào có bậc tự do lớn hơn ($n-1$ so với $m-1$) thì mang nhiều thông tin hơn nên được gán trọng số lớn hơn trong $S_p^2 = \frac{(n-1)S_1^2 + (m-1)S_2^2}{(n-1)+(m-1)}$. Khi $n = m$, $S_p^2$ đơn giản là trung bình cộng $\frac{S_1^2 + S_2^2}{2}$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc vàng nhớ chiều hiệu $\\mu_1 - \\mu_2$ để không bị ngược dấu $H_1$',
              content: String.raw`[Gợi ý tư duy] Luôn viết rõ tổng thể 1 là gì, tổng thể 2 là gì ngay dòng đầu bài làm, sau đó dịch câu hỏi tiếng Việt sang bất đẳng thức trực tiếp giữa $\mu_1$ và $\mu_2$, rồi mới chuyển vế sang $\mu_1 - \mu_2$. Ví dụ: "Sơn phụ gia (mẫu 2) làm giảm thời gian khô so với sơn thường (mẫu 1)" $\iff \mu_2 < \mu_1 \iff \mu_1 - \mu_2 > 0$ (một phía phải!).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Phương sai của hiệu hai trung bình độc lập $\\bar{X} - \\bar{Y}$',
              formula: String.raw`\begin{aligned}
E(\bar{X} - \bar{Y}) &= \mu_1 - \mu_2 \\
\mathrm{Var}(\bar{X} - \bar{Y}) &= \mathrm{Var}(\bar{X}) + \mathrm{Var}(\bar{Y}) = \frac{\sigma_1^2}{n} + \frac{\sigma_2^2}{m}
\end{aligned}`,
              condition: String.raw`Vì $X$ và $Y$ độc lập nên dấu trừ giữa $\bar{X}$ và $\bar{Y}$ vẫn cho dấu **cộng** trong phương sai: $\mathrm{Var}(\bar{X} - \bar{Y}) = \mathrm{Var}(\bar{X}) + (-1)^2\mathrm{Var}(\bar{Y})$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề chia ngẫu nhiên đối tượng thành 2 nhóm độc lập (thuốc vs. giả dược; nam vs. nữ) và đếm số người thỏa tính chất trong mỗi nhóm.',
              method: String.raw`So sánh hai tỷ lệ độc lập: tính $\hat{p}_1, \hat{p}_2, \hat{p} = \frac{X+Y}{n+m}$ và thống kê $z_0$.`,
            },
            {
              signal:
                'Đề cho hai mẫu độc lập nhỏ ($n, m \\le 30$), không biết $\\sigma_1^2, \\sigma_2^2$, và ghi rõ "Giả sử phương sai bằng nhau".',
              method: String.raw`Bỏ qua bước $F$-test, tính trực tiếp phương sai gộp $S_p^2$ và thống kê Student $t_0$ với $df = n + m - 2$.`,
            },
            {
              signal:
                'Đề cho dữ liệu thô hai mẫu độc lập nhỏ ($n, m \\le 30$) mà KHÔNG nói gì về việc phương sai bằng nhau hay khác nhau.',
              method: String.raw`Thực hiện kiểm định $F$ cho $H_0: \sigma_1^2 = \sigma_2^2$ trước; nếu bác bỏ $H_0$ thì dùng Welch $t$-test (công thức $df$ (6)), nếu không bác bỏ thì dùng pooled $t$-test.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c7-ex7',
            title: 'Ví dụ 6 (Slide 33): So sánh hai tỷ lệ — Hiệu quả thuốc giảm cơn đau ngực',
            difficulty: 'basic',
            problem: String.raw`Một công ty sản xuất thuốc cần kiểm tra một loại thuốc có tác dụng làm giảm việc xuất hiện cơn đau ngực ở các bệnh nhân. Công ty thực hiện thí nghiệm trên $400$ người, chia làm hai nhóm: nhóm 1 gồm $200$ người được uống thuốc và nhóm 2 gồm $200$ người được uống giả dược. Theo dõi thấy ở nhóm 1 có $8$ người lên cơn đau ngực và nhóm 2 có $25$ người lên cơn đau ngực. Với mức ý nghĩa $\alpha = 0.05$, hãy cho kết luận về hiệu quả của thuốc mới sản xuất.`,
            thinkingSteps: [
              'Xác định hai mẫu độc lập: Nhóm 1 (uống thuốc) $n = 200, X = 8 \\implies \\hat{p}_1 = 8/200 = 0.04$; Nhóm 2 (giả dược) $m = 200, Y = 25 \\implies \\hat{p}_2 = 25/200 = 0.125$.',
              'Thuốc "làm giảm cơn đau ngực" $\\iff p_1 < p_2 \\iff p_1 - p_2 < 0$. Vậy $H_0: p_1 - p_2 = 0$, $H_1: p_1 - p_2 < 0$ (một phía bên trái, $D_0 = 0$).',
              'Tính tỷ lệ gộp $\\hat{p} = \\frac{X+Y}{n+m} = \\frac{33}{400} = 0.0825$ và thống kê $z_0$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định và tỷ lệ mẫu',
                content: String.raw`Gọi $p_1, p_2$ lần lượt là tỷ lệ bệnh nhân lên cơn đau ngực ở nhóm uống thuốc và nhóm uống giả dược. Với $\alpha = 0.05$, ta kiểm định:
$$H_0 : p_1 - p_2 = 0 \quad \text{vs.} \quad H_1 : p_1 - p_2 < 0$$
Ta có $\hat{p}_1 = \dfrac{8}{200} = 0.04$, $\hat{p}_2 = \dfrac{25}{200} = 0.125$, tỷ lệ gộp $\hat{p} = \dfrac{8 + 25}{200 + 200} = \dfrac{33}{400} = 0.0825$.
(Điều kiện mẫu lớn thỏa: $n\hat{p}_1 = 8 > 5, n(1-\hat{p}_1) = 192 > 5, m\hat{p}_2 = 25 > 5, m(1-\hat{p}_2) = 175 > 5$.)`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $z_0$',
                formula: String.raw`z_0 = \frac{0.04 - 0.125}{\sqrt{0.0825(1 - 0.0825)\left(\dfrac{1}{200} + \dfrac{1}{200}\right)}} = \frac{-0.085}{\sqrt{0.0825 \times 0.9175 \times 0.01}} = \frac{-0.085}{0.027512} \approx -3.0895`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.05}$ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
W_{0.05} &= \{z_0 : z_0 < -z_{0.95} = -1.6449\} \\
p\text{-value} &= \Phi(-3.0895) \approx 1 - \Phi(3.09) = 1 - 0.9990 = 0.0010
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $z_0 \approx -3.0895 < -1.6449$ (và $p \approx 0.0010 \le 0.05$), ta **bác bỏ $H_0$**. Với độ tin cậy $95\%$, có đủ cơ sở kết luận thuốc mới **có tác dụng làm giảm xuất hiện cơn đau ngực**.`,
              },
            ],
            pitfalls: [
              'Tính $\\hat{p}$ bằng trung bình cộng $\\frac{\\hat{p}_1 + \\hat{p}_2}{2}$ (chỉ tình cờ đúng khi $n = m$; tổng quát PHẢI dùng $\\hat{p} = \\frac{X+Y}{n+m}$).',
              'Nhầm dấu miền bác bỏ một phía trái (phải là $z_0 < -z_{1-\\alpha}$, có dấu trừ!).',
            ],
          },
          {
            id: 'mth00044-c7-ex8',
            title: 'Ví dụ 7 (Slide 37): So sánh hai kỳ vọng biết $\\sigma_1^2, \\sigma_2^2$ — Sơn có chất phụ gia mới',
            difficulty: 'basic',
            problem: String.raw`Một công ty sản xuất sơn nghiên cứu về $1$ loại phụ gia làm giảm thời gian khô của sơn. Thực hiện thí nghiệm trên $2$ mẫu: mẫu thứ nhất gồm $10$ vật mẫu được sơn bằng loại sơn bình thường; mẫu thứ hai gồm $10$ mẫu vật được sơn với sơn có chất phụ gia mới. Trong những nghiên cứu trước, biết rằng độ lệch tiêu chuẩn của thời gian khô sau khi quét sơn là $8$ phút và không thay đổi khi thêm phụ gia vào. Trung bình của mẫu 1 và mẫu 2 lần lượt là $\bar{x} = 121$ phút và $\bar{y} = 112$ phút. Với mức ý nghĩa $5\%$, hãy cho kết luận về loại sơn với chất phụ gia mới.`,
            thinkingSteps: [
              'Tóm tắt: Mẫu 1 (sơn thường): $n = 10, \\bar{x} = 121, \\sigma_1 = 8$; Mẫu 2 (sơn có phụ gia): $m = 10, \\bar{y} = 112, \\sigma_2 = 8$; $\\alpha = 0.05$.',
              'Cả hai độ lệch chuẩn tổng thể $\\sigma_1, \\sigma_2$ đã biết $\\implies$ dù $n = m = 10$ nhỏ, ta vẫn dùng thống kê **chuẩn tắc $Z_0$**!',
              'Phụ gia "làm giảm thời gian khô" $\\iff \\mu_2 < \\mu_1 \\iff \\mu_1 - \\mu_2 > 0$ (một phía bên phải!).',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định',
                content: String.raw`Gọi $\mu_1, \mu_2$ lần lượt là thời gian khô trung bình của sơn thường và sơn có phụ gia mới. Với $\alpha = 0.05$:
$$H_0 : \mu_1 - \mu_2 = 0 \quad \text{vs.} \quad H_1 : \mu_1 - \mu_2 > 0$$`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $z_0$',
                formula: String.raw`z_0 = \frac{\bar{x} - \bar{y} - 0}{\sqrt{\dfrac{\sigma_1^2}{n} + \dfrac{\sigma_2^2}{m}}} = \frac{121 - 112}{\sqrt{\dfrac{8^2}{10} + \dfrac{8^2}{10}}} = \frac{9}{\sqrt{12.8}} = \frac{9}{3.5777} \approx 2.5156`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.05}$ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
W_{0.05} &= \{z_0 : z_0 > z_{0.95} = 1.6449\} \\
p\text{-value} &= 1 - \Phi(2.5156) \approx 1 - \Phi(2.52) = 1 - 0.9941 = 0.0059
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $z_0 \approx 2.5156 > 1.6449$ (và $p \approx 0.0059 \le 0.05$), ta **bác bỏ $H_0$**. Với độ tin cậy $95\%$, loại chất phụ gia mới **có tác dụng làm giảm thời gian khô của sơn**.`,
              },
            ],
            pitfalls: [
              'Thấy $n = m = 10$ nhỏ rồi dùng nhầm phân phối Student $T$, trong khi đề đã cho rõ $\\sigma_1 = \\sigma_2 = 8$ phút của tổng thể.',
              'Đặt nhầm $H_1: \\mu_1 - \\mu_2 < 0$ vì đọc chữ "giảm" mà quên rằng mẫu 1 là sơn thường và mẫu 2 là sơn có phụ gia.',
            ],
          },
          {
            id: 'mth00044-c7-ex9',
            title: 'Ví dụ 8 (Slide 38): So sánh hai kỳ vọng chưa biết $\\sigma^2$ (mẫu lớn) — Chiều cao sinh viên khoa Toán và CNTT',
            difficulty: 'medium',
            problem: String.raw`Khảo sát về chiều cao của sinh viên hai khoa Toán và CNTT: chọn ngẫu nhiên $50$ sinh viên khoa Toán, tính được chiều cao trung bình là $163\text{ cm}$ và độ lệch tiêu chuẩn $5\text{ cm}$. Đo chiều cao $50$ sinh viên khoa CNTT, có trung bình mẫu là $166\text{ cm}$ và độ lệch tiêu chuẩn $8\text{ cm}$. Với mức ý nghĩa $\alpha = 1\%$, hãy cho kết luận về chiều cao của sinh viên hai khoa.`,
            thinkingSteps: [
              'Tóm tắt: Khoa Toán: $n = 50, \\bar{x} = 163, s_1 = 5$; Khoa CNTT: $m = 50, \\bar{y} = 166, s_2 = 8$; $\\alpha = 0.01$.',
              'Đề hỏi "kết luận về chiều cao sinh viên hai khoa" (không chỉ hướng lớn hơn hay bé hơn) $\\implies$ kiểm định **hai phía**: $H_0: \\mu_1 - \\mu_2 = 0$, $H_1: \\mu_1 - \\mu_2 \\neq 0$.',
              'Chưa biết $\\sigma_1^2, \\sigma_2^2$ nhưng cả hai mẫu đều lớn ($n = 50 > 30, m = 50 > 30$) $\\implies$ áp dụng thống kê $Z_0$ xấp xỉ chuẩn tắc (trùng giá trị với $t_0$ của Welch).',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định',
                content: String.raw`Gọi $\mu_1, \mu_2$ lần lượt là chiều cao trung bình của sinh viên khoa Toán và khoa CNTT. Với $\alpha = 0.01$:
$$H_0 : \mu_1 - \mu_2 = 0 \quad \text{vs.} \quad H_1 : \mu_1 - \mu_2 \neq 0$$`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $z_0$ (mẫu lớn)',
                formula: String.raw`z_0 = \frac{\bar{x} - \bar{y}}{\sqrt{\dfrac{s_1^2}{n} + \dfrac{s_2^2}{m}}} = \frac{163 - 166}{\sqrt{\dfrac{5^2}{50} + \dfrac{8^2}{50}}} = \frac{-3}{\sqrt{0.5 + 1.28}} = \frac{-3}{\sqrt{1.78}} \approx -2.2486`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.01}$ và $p$-giá trị',
                formula: String.raw`\begin{aligned}
z_{1 - \alpha/2} &= z_{0.995} \approx 2.5758 \quad (\text{table: } 2.576) \\
W_{0.01} &= \{z_0 : |z_0| > 2.5758\} \\
p\text{-value} &= 2\big[1 - \Phi(2.2486)\big] \approx 2\big[1 - \Phi(2.25)\big] = 2(1 - 0.9878) = 0.0244 \quad (\text{exact: } 0.0245)
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $|z_0| \approx 2.2486 < 2.5758$ (và $p \approx 0.0245 > \alpha = 0.01$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, chưa đủ bằng chứng kết luận có sự khác biệt về chiều cao trung bình giữa sinh viên hai khoa Toán và CNTT. (Ghi chú: nếu kiểm tra thêm bằng Welch $t$-test với $df \approx 82.2$, $t^{82}_{0.995} \approx 2.637$ vẫn cho cùng kết luận.)`,
              },
            ],
            pitfalls: [
              'Tra nhầm mức ý nghĩa $\\alpha = 5\\%$ ($z_{0.975} = 1.96 < 2.2486$) sẽ dẫn tới kết luận ngược là bác bỏ $H_0$! Đề yêu cầu $\\alpha = 1\\%$ nên phải dùng $z_{0.995} = 2.576$.',
              'Quên bình phương độ lệch chuẩn ($5^2, 8^2$) trong mẫu số $\\sqrt{s_1^2/n + s_2^2/m}$.',
            ],
          },
          {
            id: 'mth00044-c7-ex10',
            title: 'Ví dụ 9 (Slide 46): So sánh hai kỳ vọng mẫu nhỏ ($\\sigma_1^2 = \\sigma_2^2$) — Chỉ số IQ hai khu vực A và B',
            difficulty: 'medium',
            problem: String.raw`Tại một thành phố, khu vực A, người ta chọn ngẫu nhiên $17$ sinh viên và cho làm bài kiểm tra để đo chỉ số IQs, thu được trung bình mẫu là $106$ và độ lệch tiêu chuẩn bằng $10$; tại khu vực B, chỉ số IQs trung bình của một mẫu gồm $14$ sinh viên bằng $109$ với độ lệch tiêu chuẩn là $7$. Giả sử phương sai bằng nhau. Có sự khác biệt về chỉ số IQs của sinh viên ở hai khu vực A và B hay không? ($\alpha = 0.02$).`,
            thinkingSteps: [
              'Tóm tắt: Khu vực A: $n = 17, \\bar{x} = 106, s_1 = 10$; Khu vực B: $m = 14, \\bar{y} = 109, s_2 = 7$; $\\alpha = 0.02$.',
              'Mẫu nhỏ ($n = 17, m = 14$), chưa biết $\\sigma^2$, và đề bài đã cho rõ **"Giả sử phương sai bằng nhau"** ($\\sigma_1^2 = \\sigma_2^2$) $\\implies$ dùng **Pooled $t$-test** với $df = n + m - 2 = 29$.',
              'Hỏi "Có sự khác biệt hay không" $\\implies$ kiểm định hai phía: $H_0: \\mu_1 - \\mu_2 = 0$, $H_1: \\mu_1 - \\mu_2 \\neq 0$; tra $t^{29}_{1 - 0.02/2} = t^{29}_{0.99}$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định',
                content: String.raw`Gọi $\mu_1, \mu_2$ lần lượt là chỉ số IQ trung bình của sinh viên khu vực A và B. Với $\alpha = 0.02$:
$$H_0 : \mu_1 - \mu_2 = 0 \quad \text{vs.} \quad H_1 : \mu_1 - \mu_2 \neq 0$$`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính phương sai mẫu chung $S_p^2$ và thống kê $t_0$',
                formula: String.raw`\begin{aligned}
S_p^2 &= \frac{(n - 1)s_1^2 + (m - 1)s_2^2}{n + m - 2} = \frac{16 \times 10^2 + 13 \times 7^2}{17 + 14 - 2} = \frac{1600 + 637}{29} = \frac{2237}{29} \approx 77.1379 \\
S_p &= \sqrt{77.1379} \approx 8.7828 \\
t_0 &= \frac{\bar{x} - \bar{y}}{S_p \sqrt{\dfrac{1}{n} + \dfrac{1}{m}}} = \frac{106 - 109}{8.7828 \sqrt{\dfrac{1}{17} + \dfrac{1}{14}}} = \frac{-3}{8.7828 \times 0.3609} = \frac{-3}{3.1698} \approx -0.9464
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.02}$ (bậc tự do $df = 29$)',
                formula: String.raw`t_{1 - \alpha/2}^{n + m - 2} = t_{0.99}^{29} = 2.4620 \implies W_{0.02} = \{t_0 : |t_0| > 2.4620\}`,
                condition: String.raw`Tra bảng Student (trang 91 ` + '`Ôn tập XSTK.pdf`' + String.raw`): hàng $n = 29$, cột $0.99$ cho đúng $2.4620$ ($p \approx 0.3517$).`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $|t_0| \approx 0.9464 < 2.4620$, ta **chưa đủ cơ sở để bác bỏ $H_0$**. Ở mức ý nghĩa $2\%$, chưa đủ bằng chứng kết luận có sự khác biệt về chỉ số IQ giữa sinh viên hai khu vực A và B.`,
              },
            ],
            pitfalls: [
              'Quên trừ $2$ khi tính bậc tự do ($df = n + m - 2 = 29$, KHÔNG phải $31$ hay $30$).',
              'Lấy nhầm $S_p^2$ thay cho $S_p$ (quên lấy căn bậc hai $S_p = \\sqrt{S_p^2}$) khi thế vào mẫu số $t_0$.',
            ],
          },
          {
            id: 'mth00044-c7-ex11',
            title: 'Ví dụ 10 (Slide 47): Kiểm định $F$ và Welch $t$-test ($\\sigma_1^2 \\neq \\sigma_2^2$) — Hàm lượng thạch tín ở Biên Hòa',
            difficulty: 'hard',
            problem: String.raw`Hàm lượng thạch tín (đơn vị: ppb) trong nước càng cao càng có hại cho sức khỏe. Người ta kiểm tra hàm lượng thạch tín ở hai khu vực: Trung tâm TP Biên Hòa và Khu vực gần sân bay Biên Hòa. Tại mỗi khu vực đo ngẫu nhiên $10$ điểm khác nhau:
- **Trung tâm TP ($X$, $n=10$)**: $3,\ 7,\ 25,\ 10,\ 15,\ 6,\ 12,\ 25,\ 15,\ 7$
- **KV gần sân bay ($Y$, $m=10$)**: $48,\ 44,\ 40,\ 38,\ 33,\ 21,\ 20,\ 12,\ 1,\ 18$

Với $\alpha = 0.05$, hãy kiểm tra xem có sự khác biệt về hàm lượng thạch tín ở hai khu vực này.`,
            thinkingSteps: [
              'Đây là hai mẫu độc lập cỡ nhỏ ($n = m = 10$) từ dữ liệu thô, không cho trước phương sai có bằng nhau hay không.',
              'Bước chuẩn bị: tính trung bình mẫu $\\bar{x}, \\bar{y}$ và phương sai mẫu không chệch $s_1^2, s_2^2$.',
              'Giai đoạn 1: thực hiện kiểm định $F$ cho $H_0: \\sigma_1^2 = \\sigma_2^2$ vs. $H_1: \\sigma_1^2 \\neq \\sigma_2^2$ ở mức $\\alpha = 0.05$ để quyết định dùng Pooled $t$-test hay Welch $t$-test.',
              'Giai đoạn 2: tính thống kê $t_0$, bậc tự do Welch $df$ theo công thức (6), tra bảng Student và kết luận cho $H_0: \\mu_1 = \\mu_2$ vs. $H_1: \\mu_1 \\neq \\mu_2$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính các đặc trưng mẫu từ số liệu thô',
                formula: String.raw`\begin{aligned}
\bar{x} &= \frac{3+7+25+10+15+6+12+25+15+7}{10} = \frac{125}{10} = 12.5 \\
s_1^2 &= \frac{1}{9}\sum_{i=1}^{10}(x_i - 12.5)^2 = \frac{524.5}{9} \approx 58.2778 \implies s_1 \approx 7.6340 \\
\bar{y} &= \frac{48+44+40+38+33+21+20+12+1+18}{10} = \frac{275}{10} = 27.5 \\
s_2^2 &= \frac{1}{9}\sum_{j=1}^{10}(y_j - 27.5)^2 = \frac{2120.5}{9} \approx 235.6111 \implies s_2 \approx 15.3496
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Kiểm định $F$ so sánh hai phương sai ($\\alpha = 0.05$)',
                formula: String.raw`\begin{aligned}
H_0 &: \sigma_1^2 = \sigma_2^2 \quad \text{vs.} \quad H_1 : \sigma_1^2 \neq \sigma_2^2 \\
f &= \frac{s_2^2}{s_1^2} = \frac{235.6111}{58.2778} \approx 4.0429 \quad \big(\text{or } f' = s_1^2/s_2^2 \approx 0.2473\big) \\
F_{0.975}(9, 9) &\approx 4.0260 \quad \big(F_{0.025}(9, 9) = 1 / 4.0260 \approx 0.2484\big)
\end{aligned}`,
                condition: String.raw`Vì $f \approx 4.0429 > 4.0260$ (hay $0.2473 < 0.2484$), ta bác bỏ $H_0: \sigma_1^2 = \sigma_2^2$ ở mức $5\% \implies$ xét trường hợp **phương sai khác nhau** ($\sigma_1^2 \neq \sigma_2^2$).`,
              },
              {
                type: 'formula',
                title: '3. Kiểm định hai kỳ vọng theo Welch $t$-test (Slide 45)',
                formula: String.raw`\begin{aligned}
H_0 &: \mu_1 - \mu_2 = 0 \quad \text{vs.} \quad H_1 : \mu_1 - \mu_2 \neq 0 \\
t_0 &= \frac{\bar{x} - \bar{y}}{\sqrt{\dfrac{s_1^2}{n} + \dfrac{s_2^2}{m}}} = \frac{12.5 - 27.5}{\sqrt{\dfrac{58.2778}{10} + \dfrac{235.6111}{10}}} = \frac{-15}{\sqrt{29.3889}} = \frac{-15}{5.4212} \approx -2.7669 \\
df &= \frac{\left(5.8278 + 23.5611\right)^2}{\dfrac{5.8278^2}{9} + \dfrac{23.5611^2}{9}} = \frac{863.7068}{3.7737 + 61.6806} = \frac{863.7068}{65.4543} \approx 13.1956 \implies \lfloor df \rfloor = 13
\end{aligned}`,
              },
              {
                type: 'text',
                title: '4. Miền bác bỏ và Kết luận',
                content: String.raw`Tra bảng phân phối Student với $df = 13$ và $1 - \alpha/2 = 0.975$: $t_{0.975}^{13} = 2.1604$.
Miền bác bỏ $W_{0.05} = \{t_0 : |t_0| > 2.1604\}$.
Vì $|t_0| \approx 2.7669 > 2.1604$ (và $p \approx 0.0160 \le 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, **có sự khác biệt có ý nghĩa thống kê** về hàm lượng thạch tín giữa hai khu vực (khu vực gần sân bay có hàm lượng thạch tín trung bình cao hơn hẳn trung tâm thành phố).`,
              },
            ],
            pitfalls: [
              'Bấm nhầm chế độ độ lệch chuẩn tổng thể ($\\sigma_n$, chia cho $n=10$) trên máy tính Casio thay vì độ lệch chuẩn mẫu hiệu chỉnh ($s_{n-1}$, chia cho $n-1=9$).',
              'Không kiểm tra $F$-test trước nên nhầm sang $df = 18$; bài này $f = 4.0429$ vượt nhẹ $F_{0.975}(9,9) = 4.0260$, buộc phải dùng Welch $t$-test với $df = 13$.',
              'Khi tính $df$ Welch, quên bình phương $(s_1^2/n)$ và $(s_2^2/m)$ ở mẫu số.',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ công thức tỷ lệ gộp $\\hat{p} = \\frac{X+Y}{n+m}$ cho so sánh hai tỷ lệ (không lấy trung bình cộng $\\frac{\\hat{p}_1+\\hat{p}_2}{2}$ khi $n \\neq m$).',
          'Nhận diện đúng 4 trường hợp so sánh hai kỳ vọng độc lập: biết $\\sigma^2$, mẫu lớn ($>30$), mẫu nhỏ $\\sigma_1^2=\\sigma_2^2$ (Pooled), mẫu nhỏ $\\sigma_1^2 \\neq \\sigma_2^2$ (Welch).',
          'Nhớ kiểm định $F$ có thống kê $f = S_1^2/S_2^2 \\sim \\mathfrak{F}(n-1, m-1)$ và công thức đảo bậc tự do $f_{1-\\alpha, u, v} = 1/f_{\\alpha, v, u}$.',
          'Phân biệt bậc tự do Pooled ($df = n + m - 2$) và bậc tự do Welch (công thức (6), làm tròn xuống khi tra bảng).',
          'Kiểm tra cẩn thận chiều hiệu $\\mu_1 - \\mu_2$ hay $p_1 - p_2$ cho khớp câu hỏi đề bài.',
          'Trên máy tính bỏ túi, luôn đọc $s_x$ (chia $n-1$) chứ không đọc $\\sigma_x$ (chia $n$).',
        ],
        flashcards: [
          {
            id: 'mth00044-c7-fc9',
            question: 'Công thức tỷ lệ gộp $\\hat{p}$ và thống kê kiểm định $z_0$ khi so sánh hai tỷ lệ $p_1 - p_2 = D_0$?',
            answer:
              '$\\hat{p} = \\dfrac{X+Y}{n+m}$ và $z_0 = \\dfrac{\\hat{p}_1 - \\hat{p}_2 - D_0}{\\sqrt{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n} + \\frac{1}{m}\\right)}} \\sim \\mathcal{N}(0, 1)$.',
            tag: '2 mẫu — Tỷ lệ',
          },
          {
            id: 'mth00044-c7-fc10',
            question: 'Công thức phương sai mẫu chung $S_p^2$ và bậc tự do của Pooled $t$-test?',
            answer:
              '$S_p^2 = \\dfrac{(n-1)S_1^2 + (m-1)S_2^2}{n + m - 2}$ với bậc tự do $df = n + m - 2$.',
            tag: '2 mẫu — Pooled t',
          },
          {
            id: 'mth00044-c7-fc11',
            question: 'Công thức bậc tự do $df$ của Welch $t$-test khi $\\sigma_1^2 \\neq \\sigma_2^2$?',
            answer:
              '$df = \\dfrac{\\left[(s_1^2/n) + (s_2^2/m)\\right]^2}{\\dfrac{(s_1^2/n)^2}{n-1} + \\dfrac{(s_2^2/m)^2}{m-1}}$.',
            tag: '2 mẫu — Welch t',
          },
          {
            id: 'mth00044-c7-fc12',
            question: 'Thống kê kiểm định $F$ để kiểm định $H_0: \\sigma_1^2 = \\sigma_2^2$ có phân phối gì?',
            answer:
              'Khi $H_0$ đúng, $f = \\dfrac{S_1^2}{S_2^2} \\sim \\mathfrak{F}(n-1, m-1)$ (phân phối Fisher–Snedecor với $(n-1, m-1)$ bậc tự do).',
            tag: 'Kiểm định F',
          },
          {
            id: 'mth00044-c7-fc13',
            question: 'Quan hệ giữa phân vị mức $1-\\alpha$ và phân vị mức $\\alpha$ của phân phối $F$?',
            answer:
              '$f_{1-\\alpha, u, v} = \\dfrac{1}{f_{\\alpha, v, u}}$ (lưu ý thứ tự hai bậc tự do $(u, v)$ bị đảo ngược thành $(v, u)$).',
            tag: 'Kiểm định F',
          },
        ],
      },

      {
        id: 'MTH00044-c7-t4',
        title: 'So sánh hai kỳ vọng hai mẫu không độc lập (Paired t-test)',
        summary:
          'Nhận diện 4 tình huống hai mẫu ghép cặp (không độc lập), chuyển về bài toán một mẫu trên biến sai khác D_i = X_{1i} - X_{2i}, công thức thống kê t_0 ~ T(n-1) và lời giải đầy đủ Ví dụ 11 (Slides 48–53).',
        keywords: [
          'hai mẫu không độc lập',
          'paired t-test',
          'ghép cặp',
          'trước và sau',
          'sai khác cặp',
          'd ngang',
          'sd',
          'Student n-1',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Khi nào hai mẫu không độc lập (ghép cặp)? (Slide 48)',
            items: [
              'Khi hai mẫu không độc lập, mỗi giá trị quan trắc trong mẫu thứ nhất có mối liên hệ tương ứng $1$–$1$ với một giá trị quan trắc ở mẫu thứ hai nên ta có thể **ghép cặp** chúng.',
              'Bốn nguồn gốc ghép cặp điển hình theo Slide 48:',
              '1. **Quan trắc giá trị trước và sau** khi thực hiện một thí nghiệm (ví dụ: đo trọng lượng trước và sau chế độ ăn kiêng, đo đường huyết trước và sau điều trị).',
              '2. **So sánh cùng một đặc tính** trên cùng một đối tượng.',
              '3. **Thí nghiệm trên cùng 1 địa điểm**.',
              '4. **Thí nghiệm với cùng thời gian**.',
            ],
          },
          {
            type: 'formula',
            title: 'Định nghĩa sai khác cặp $D_i$ và các đặc trưng mẫu (Slides 49–50)',
            formula: String.raw`\begin{aligned}
D_i &= X_{1i} - X_{2i}, \quad i = 1, 2, \dots, n, \qquad \mu_D = E(D_i) \\
\bar{d} &= \frac{1}{n}\sum_{i=1}^{n} d_i \\
s_d^2 &= \frac{1}{n - 1}\sum_{i=1}^{n} (d_i - \bar{d})^2 = \frac{1}{n - 1}\sum_{i=1}^{n} d_i^2 - \frac{n}{n - 1}(\bar{d})^2
\end{aligned}`,
            condition: String.raw`Xét $n$ cặp $(X_{1i}, X_{2i})$, giả sử các sai khác $D_1, \dots, D_n$ độc lập, có cùng phân phối chuẩn với kỳ vọng $\mu_D = \mu_1 - \mu_2$.`,
          },
          {
            type: 'formula',
            title: 'Tiêu chuẩn kiểm định Paired $t$-test (Slide 51)',
            formula: String.raw`t_0 = \frac{\bar{d} - D_0}{s_d / \sqrt{n}} \sim T(n - 1)`,
            condition: String.raw`Kiểm định $H_0: \mu_D = D_0$ với 3 dạng đối thuyết $H_1: \mu_D \neq D_0$, $H_1: \mu_D < D_0$, $H_1: \mu_D > D_0$. Bậc tự do là $n - 1$ (với $n$ là **số cặp**!).`,
          },
          {
            type: 'table',
            title: 'Bảng Miền bác bỏ $W_\\alpha$ và $p$-giá trị của Paired $t$-test (Slide 52)',
            headers: ['Đối thuyết', 'Miền bác bỏ $W_\\alpha$', '$p$-giá trị'],
            rows: [
              [
                String.raw`$H_1 : \mu_D \neq D_0$`,
                String.raw`$|t_0| > t_{1-\alpha/2}^{n-1}$`,
                String.raw`$p = 2\mathbb{P}(t^{n-1} \ge |t_0|)$`,
              ],
              [
                String.raw`$H_1 : \mu_D < D_0$`,
                String.raw`$t_0 < -t_{1-\alpha}^{n-1}$`,
                String.raw`$p = \mathbb{P}(t^{n-1} \le t_0)$`,
              ],
              [
                String.raw`$H_1 : \mu_D > D_0$`,
                String.raw`$t_0 > t_{1-\alpha}^{n-1}$`,
                String.raw`$p = \mathbb{P}(t^{n-1} \ge t_0)$`,
              ],
            ],
            content: String.raw`Kết luận: Nếu bác bỏ $H_0$, kết luận $H_1$ đúng với $(1-\alpha)100\%$ độ tin cậy; ngược lại kết luận chưa đủ cơ sở bác bỏ $H_0$ với $\alpha$ cho trước.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao Paired $t$-test mạnh hơn Two-sample $t$-test khi dữ liệu có ghép cặp?',
              content: String.raw`[Gợi ý tư duy] Mỗi bệnh nhân có mức đường huyết nền khác nhau rất xa (người $185$, người $307$). Nếu dùng kiểm định hai mẫu độc lập, sự biến thiên tự nhiên giữa các cá thể sẽ làm phình to mẫu số, che khuất hiệu quả thật sự của liệu trình. Khi lấy hiệu $d_i = x_{1i} - x_{2i}$ (Trước trừ Sau) trên **chính cùng một bệnh nhân**, yếu tố cơ địa cá nhân tự triệt tiêu, biến bài toán 2 mẫu thành bài toán **1 mẫu duy nhất** trên dãy $d_1, \dots, d_n$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Rút gọn công thức tính nhanh phương sai sai khác $s_d^2$',
              formula: String.raw`\begin{aligned}
\sum_{i=1}^{n}(d_i - \bar{d})^2 &= \sum_{i=1}^{n}\left(d_i^2 - 2\bar{d}d_i + \bar{d}^2\right) = \sum_{i=1}^{n} d_i^2 - 2\bar{d}(n\bar{d}) + n\bar{d}^2 = \sum_{i=1}^{n} d_i^2 - n(\bar{d})^2 \\
\implies s_d^2 &= \frac{1}{n - 1}\sum_{i=1}^{n} d_i^2 - \frac{n}{n - 1}(\bar{d})^2
\end{aligned}`,
              condition: String.raw`Khớp chính xác với công thức Slide 50, rất tiện bấm máy tính cầm tay.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề đo $n$ đối tượng **trước và sau** một tác động (ăn kiêng, dùng thuốc, tập huấn), hoặc 2 máy/2 phương pháp đo trên **cùng $n$ vật mẫu** (bảng có đúng $n$ cột ghép đôi).',
              method: String.raw`Lập ngay dòng hiệu $d_i = x_{1i} - x_{2i}$ cho từng cặp, tính $\bar{d}, s_d$ rồi kiểm định Student 1 mẫu $t_0 = \frac{\bar{d}-D_0}{s_d/\sqrt{n}}$ với $df = n-1$.`,
              note: 'Cẩn thận phân biệt với Ví dụ 10 (10 điểm ở khu vực A và 10 điểm ở khu vực B là hai mẫu ĐỘC LẬP, không ghép cặp!).',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c7-ex12',
            title: 'Ví dụ 11 (Slide 53): Paired $t$-test — Chế độ ăn kiêng và tập thể dục giảm đường huyết',
            difficulty: 'medium',
            problem: String.raw`Một bác sĩ dinh dưỡng nghiên cứu một chế độ ăn kiêng và tập thể dục mới để làm giảm lượng đường trong máu của các bệnh nhân bị bệnh tiểu đường. $10$ bệnh nhân được chọn thử nghiệm, bảng kết quả lượng đường trong máu trước và sau chương trình như sau:
- **Trước ($X_1$)**: $268,\ 225,\ 252,\ 192,\ 307,\ 228,\ 246,\ 298,\ 231,\ 185$
- **Sau ($X_2$)**: $106,\ 186,\ 223,\ 110,\ 203,\ 101,\ 211,\ 176,\ 194,\ 203$

Số liệu được cung cấp có đủ bằng chứng để kết luận rằng chế độ ăn kiêng và tập thể dục làm giảm lượng đường trong máu không? ($\alpha = 0.05$).`,
            thinkingSteps: [
              'Đo lượng đường của **cùng 10 bệnh nhân** trước và sau chương trình $\\implies$ hai mẫu không độc lập (ghép cặp), $n = 10$ cặp.',
              String.raw`Đặt $D_i = X_{1i} - X_{2i}$ (Trước trừ Sau). Nếu chế độ làm giảm đường huyết thì giá trị Sau nhỏ hơn Trước, tức $\mu_D > 0$. Vậy $H_0: \mu_D = 0$, $H_1: \mu_D > 0$ (một phía phải!).`,
              'Tính lần lượt $10$ hiệu $d_i$, tổng $\\sum d_i$, tổng bình phương $\\sum d_i^2$, từ đó tính $\\bar{d}$, $s_d^2$, $s_d$ và thống kê $t_0 \\sim T(9)$.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng tính sai khác từng cặp $d_i = x_{1i} - x_{2i}$',
                headers: ['Bệnh nhân', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
                rows: [
                  ['Trước ($x_{1i}$)', '268', '225', '252', '192', '307', '228', '246', '298', '231', '185'],
                  ['Sau ($x_{2i}$)', '106', '186', '223', '110', '203', '101', '211', '176', '194', '203'],
                  ['$d_i = x_{1i} - x_{2i}$', '162', '39', '29', '82', '104', '127', '35', '122', '37', '-18'],
                ],
              },
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết kiểm định và mức ý nghĩa',
                content: String.raw`Gọi $\mu_D = E(X_1 - X_2)$ là mức giảm trung bình lượng đường trong máu. Với $\alpha = 0.05$:
$$H_0 : \mu_D = 0 \quad \text{vs.} \quad H_1 : \mu_D > 0$$`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính $\\bar{d}$, $s_d^2$, $s_d$ và thống kê $t_0$',
                formula: String.raw`\begin{aligned}
\sum_{i=1}^{10} d_i &= 162+39+29+82+104+127+35+122+37+(-18) = 719 \implies \bar{d} = \frac{719}{10} = 71.9 \\
\sum_{i=1}^{10} d_i^2 &= 162^2+39^2+29^2+82^2+104^2+127^2+35^2+122^2+37^2+(-18)^2 = 80077 \\
s_d^2 &= \frac{1}{9}\left(80077 - 10 \times 71.9^2\right) = \frac{80077 - 51696.1}{9} = \frac{28380.9}{9} \approx 3153.4333 \\
s_d &= \sqrt{3153.4333} \approx 56.1554 \\
t_0 &= \frac{\bar{d} - 0}{s_d / \sqrt{n}} = \frac{71.9}{56.1554 / \sqrt{10}} = \frac{71.9}{17.7579} \approx 4.0489
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'Bước 4: Miền bác bỏ $W_{0.05}$ (bậc tự do $df = 9$)',
                formula: String.raw`t_{1-\alpha}^{n-1} = t_{0.95}^{9} = 1.8331 \implies W_{0.05} = \{t_0 : t_0 > 1.8331\}`,
                condition: String.raw`Tra bảng Student: hàng $n = 9$, cột $0.95$ cho $1.8331$ (giá trị $p \approx 0.0014 \le 0.05$).`,
              },
              {
                type: 'text',
                title: 'Bước 5: Kết luận',
                content: String.raw`Vì $t_0 \approx 4.0489 > 1.8331$, ta **bác bỏ $H_0$**. Với độ tin cậy $95\%$, có đủ bằng chứng kết luận chế độ ăn kiêng và tập thể dục **làm giảm lượng đường trong máu** của bệnh nhân tiểu đường.`,
              },
            ],
            pitfalls: [
              'Nhầm dấu bệnh nhân thứ 10: $d_{10} = 185 - 203 = -18$ (số âm!), nếu viết thành $+18$ sẽ sai toàn bộ $\\bar{d}$ và $s_d$.',
              String.raw`Đặt $D_i = X_{2i} - X_{1i}$ (Sau trừ Trước) thì $\bar{d} = -71.9$ và $H_1$ phải đổi thành $\mu_D < 0$ (cùng kết luận $t_0 = -4.0489 < -1.8331$), tuyệt đối không trộn lẫn chiều của $D_i$ và chiều của $H_1$.`,
              'Lấy nhầm bậc tự do $df = 10 + 10 - 2 = 18$ như hai mẫu độc lập thay vì $df = n - 1 = 9$.',
            ],
          },
        ],
        quickChecklist: [
          'Nhận diện chính xác 4 trường hợp ghép cặp (trước–sau, cùng đặc tính, cùng địa điểm, cùng thời gian).',
          'Ghi rõ chiều phép trừ $D_i = X_{1i} - X_{2i}$ để chọn đúng dấu $H_1$ ($> D_0$, $< D_0$, hay $\\neq D_0$).',
          'Nhớ $n$ là số cặp và bậc tự do của Paired $t$-test là $n - 1$.',
          'Kiểm tra lại dấu âm/dương của từng hiệu $d_i$ trước khi bấm $\\bar{d}$ và $s_d$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c7-fc14',
            question: 'Nêu 4 tình huống dẫn tới ghép cặp (hai mẫu không độc lập) theo Slide 48?',
            answer:
              '(1) Quan trắc trước và sau một thí nghiệm; (2) So sánh cùng một đặc tính; (3) Thí nghiệm trên cùng 1 địa điểm; (4) Thí nghiệm với cùng thời gian.',
            tag: 'Paired t-test',
          },
          {
            id: 'mth00044-c7-fc15',
            question: 'Thống kê kiểm định và bậc tự do của Paired $t$-test cho $n$ cặp quan trắc?',
            answer:
              '$t_0 = \\dfrac{\\bar{d} - D_0}{s_d / \\sqrt{n}} \\sim T(n - 1)$, với $d_i = x_{1i} - x_{2i}$ và $df = n - 1$.',
            tag: 'Paired t-test',
          },
          {
            id: 'mth00044-c7-fc16',
            question: String.raw`Nếu đặt $D_i = X_{\text{before},i} - X_{\text{after},i}$ (Trước trừ Sau) để kiểm định liệu trình "làm giảm" chỉ số, đối thuyết $H_1$ mang dấu gì?`,
            answer: String.raw`Giảm nghĩa là giá trị Sau nhỏ hơn Trước ($X_{\text{after}} < X_{\text{before}} \iff X_{\text{before}} - X_{\text{after}} > 0$), nên đối thuyết là $H_1 : \mu_D > 0$ (một phía bên phải).`,
            tag: 'Paired t-test',
          },
        ],
      },

      {
        id: 'MTH00044-c7-t5',
        title: 'Kiểm định Chi bình phương: Kiểm định phân phối & Kiểm định tính độc lập',
        summary:
          'Toàn bộ kiểm định phi tham số Chi bình phương (Slides 54–70): kiểm định phù hợp quy luật phân phối (Goodness-of-fit, r tham số ước lượng, quy tắc gộp lớp E_j >= 5) và kiểm định tính độc lập trên bảng ngẫu nhiên r × s (Định lý Pearson) cùng 5 ví dụ đầy đủ (Ví dụ 12–16).',
        keywords: [
          'chi bình phương',
          'kiểm định phân phối',
          'goodness of fit',
          'tần số thực nghiệm',
          'tần số lý thuyết',
          'gộp lớp',
          'kiểm định tính độc lập',
          'bảng ngẫu nhiên',
          'định lý Pearson',
          'Q^2',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Kiểm định giả thuyết về phân phối — Goodness-of-fit (Slides 54–56)',
            items: [
              String.raw`**Bước 1**: Chọn mẫu ngẫu nhiên cỡ $n$: $(X_1, \dots, X_n)$. Chia miền giá trị thành $k$ khoảng không trùng nhau $I_1, \dots, I_k$ (nếu $X$ rời rạc, chia thành $k$ điểm $x_1, \dots, x_k$).`,
              String.raw`**Bước 2**: Gọi $O_j$ là **tần số thực nghiệm** (số giá trị mẫu nằm trong khoảng $I_j$ hoặc nhận $x_j$), $j = 1, \dots, k$.`,
              String.raw`**Bước 3**: Phát biểu $H_0$: $X$ tuân theo luật phân phối $F(x, \theta)$. Tính xác suất lý thuyết $p_j = \mathbb{P}(X \in I_j)$ (hoặc $\mathbb{P}(X = x_j)$) và **tần số lý thuyết** $E_j = n p_j$. **Điều kiện bắt buộc**: $E_j \ge 5\ \forall j = 1, \dots, k$ (nếu vi phạm thì gộp các lớp kề nhau lại).`,
              String.raw`**Bước 4–5**: Tính thống kê $Q^2$ và bác bỏ $H_0$ nếu $Q^2 \ge \chi^2_{1-\alpha, k - r - 1}$, với $r$ là **số tham số chưa biết phải ước lượng từ mẫu**.`,
            ],
          },
          {
            type: 'formula',
            title: 'Thống kê kiểm định phân phối $Q^2$ và miền bác bỏ (Slide 56)',
            formula: String.raw`Q^2 = \sum_{j=1}^{k} \frac{(O_j - E_j)^2}{E_j} \approx \chi^2(k - r - 1), \qquad W_\alpha = \left\{Q^2 : Q^2 \ge \chi^2_{1-\alpha,\, k - r - 1}\right\}`,
            condition: String.raw`Điều kiện: $E_j = np_j \ge 5\ \forall j = 1, \dots, k$; $k$ là số lớp (sau khi gộp nếu có), $r$ là số tham số ước lượng từ mẫu ($r = 0$ nếu phân phối đã biết hoàn toàn).`,
          },
          {
            type: 'bullets',
            title: '2. Kiểm định giả thuyết về tính độc lập — Bảng ngẫu nhiên $r \\times s$ (Slides 60–66)',
            items: [
              String.raw`Khảo sát $N$ phần tử phân loại theo hai đặc tính $X$ ($r$ giá trị $x_1, \dots, x_r$) và $Y$ ($s$ giá trị $y_1, \dots, y_s$). Đặt $P_{ij} = \mathbb{P}(X = x_i, Y = y_j)$, $p_i = \sum_{j=1}^s P_{ij}$, $q_j = \sum_{i=1}^r P_{ij}$.`,
              String.raw`**Giả thuyết**: $H_0 : P_{ij} = p_i q_j\ \forall i, j$ ($X$ và $Y$ độc lập) vs. $H_1 : \exists (i, j)$ sao cho $P_{ij} \neq p_i q_j$ ($X$ và $Y$ phụ thuộc).`,
              String.raw`Trong bảng ngẫu nhiên $r \times s$: $n_{ij}$ là tần số thực nghiệm ô $(i, j)$, $n_i = \sum_{j=1}^s n_{ij}$ là tổng hàng $i$, $m_j = \sum_{i=1}^r n_{ij}$ là tổng cột $j$, tổng cỡ mẫu $N = \sum n_i = \sum m_j$.`,
              String.raw`Ước lượng $\hat{p}_i = \dfrac{n_i}{N}$, $\hat{q}_j = \dfrac{m_j}{N}$ và tần số lý thuyết $e_{ij} = N\hat{p}_i\hat{q}_j = \dfrac{n_i m_j}{N}$ (điều kiện $e_{ij} \ge 5$).`,
            ],
          },
          {
            type: 'formula',
            title: 'Định lý Pearson & Thống kê kiểm định tính độc lập $Q^2$ (Slides 64–66)',
            formula: String.raw`\begin{aligned}
Q^2 &= \sum_{i=1}^{r}\sum_{j=1}^{s} \frac{(n_{ij} - e_{ij})^2}{e_{ij}} = \sum_{i=1}^{r}\sum_{j=1}^{s} \frac{n_{ij}^2}{e_{ij}} - N \sim \chi^2_{(r - 1)(s - 1)} \\
e_{ij} &= \frac{n_i m_j}{N}, \qquad W_\alpha = \left\{Q^2 : Q^2 > \chi^2_{(r - 1)(s - 1)}(1 - \alpha)\right\}
\end{aligned}`,
            condition: String.raw`Điều kiện: mọi tần số lý thuyết $e_{ij} \ge 5$. Dùng $p$-giá trị: $p = \mathbb{P}(\chi^2_{(r-1)(s-1)} \ge Q^2)$, bác bỏ $H_0$ khi $p \le \alpha$.`,
          },
          {
            type: 'table',
            title: 'So sánh nhanh 2 bài toán kiểm định Chi bình phương ($\\chi^2$)',
            headers: ['Tiêu chí', 'Kiểm định về phân phối (Goodness-of-fit)', 'Kiểm định về tính độc lập (Independence)'],
            rows: [
              [
                'Giả thuyết $H_0$',
                '$X$ tuân theo phân phối $F(x, \\theta)$',
                '$X$ và $Y$ độc lập ($P_{ij} = p_i q_j$)',
              ],
              [
                'Tần số lý thuyết',
                String.raw`$E_j = n p_j$ (tính từ luật phân phối $H_0$)`,
                String.raw`$e_{ij} = \dfrac{n_i m_j}{N}$ (tổng hàng $\times$ tổng cột / $N$)`,
              ],
              [
                'Bậc tự do ($df$)',
                String.raw`$k - r - 1$ ($r$: số tham số ước lượng)`,
                String.raw`$(r - 1)(s - 1)$ ($r$ hàng, $s$ cột)`,
              ],
              [
                'Miền bác bỏ',
                String.raw`Luôn **một phía phải**: $Q^2 \ge \chi^2_{1-\alpha,\, df}$`,
                String.raw`Luôn **một phía phải**: $Q^2 > \chi^2_{df}(1-\alpha)$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao kiểm định $\\chi^2$ LUÔN là kiểm định một phía bên phải?',
              content: String.raw`[Gợi ý tư duy] $Q^2 = \sum \frac{(O - E)^2}{E} \ge 0$ đo **tổng khoảng cách tương đối** giữa thực tế quan sát ($O$) và mô hình lý thuyết ($E$). Khi $H_0$ đúng, $O$ sát $E$ nên $Q^2$ rất nhỏ (gần $0$). Khi $H_0$ sai, thực tế lệch xa lý thuyết nên $Q^2$ phình rất lớn. Vì vậy ta **chỉ bao giờ bác bỏ $H_0$ ở đuôi phải** (khi $Q^2$ vượt ngưỡng $\chi^2_{1-\alpha, df}$), không bao giờ chia đôi $\alpha/2$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo nhớ bậc tự do $k - r - 1$ và $(r-1)(s-1)$',
              content: String.raw`[Gợi ý tư duy] Ban đầu có $k$ ô tần số; ta mất $1$ bậc tự do vì tổng tần số bị cố định $\sum O_j = n$, và cứ mỗi tham số chưa biết phải lấy mẫu để ước lượng (như ước lượng $\hat{\lambda}$ cho Poisson mất $r=1$, ước lượng $\hat{\mu}, \hat{\sigma}$ cho Chuẩn mất $r=2$) thì mất thêm $1$ bậc tự do $\implies df = k - 1 - r$. Với bảng $r \times s$, tổng $r$ hàng và $s$ cột đã cố định nên chỉ cần điền tự do $(r-1)(s-1)$ ô là mọi ô còn lại tự động xác định!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh công thức rút gọn $Q^2 = \\sum\\sum \\frac{n_{ij}^2}{e_{ij}} - N$ (Slide 66)',
              formula: String.raw`\begin{aligned}
\sum_{i=1}^{r}\sum_{j=1}^{s} \frac{(n_{ij} - e_{ij})^2}{e_{ij}} &= \sum_{i,j} \frac{n_{ij}^2 - 2n_{ij}e_{ij} + e_{ij}^2}{e_{ij}} \\
&= \sum_{i,j} \frac{n_{ij}^2}{e_{ij}} - 2\sum_{i,j} n_{ij} + \sum_{i,j} e_{ij} \\
&= \sum_{i,j} \frac{n_{ij}^2}{e_{ij}} - 2N + N = \sum_{i,j} \frac{n_{ij}^2}{e_{ij}} - N
\end{aligned}`,
              condition: String.raw`Vì $\sum_{i,j} n_{ij} = \sum_{i,j} e_{ij} = N$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề cho bảng tần số 1 chiều (số ngày, số sinh viên, số người theo nhóm) và hỏi "có tuân theo phân phối Poisson / Chuẩn / tỷ lệ cho trước hay không".',
              method: String.raw`Kiểm định $\chi^2$ về phân phối: xác định $r$ (có cần ước lượng tham số không), tính $E_j = np_j$, gộp lớp nếu $E_j < 5$, tính $Q^2$ và so với $\chi^2_{1-\alpha, k-r-1}$.`,
            },
            {
              signal: String.raw`Đề cho bảng chéo $r \times s$ (2 dấu hiệu phân loại đồng thời như Sống/Chết vs. Nuôi thú cưng; Loại vé vs. Chuyến bay) và hỏi hai đặc tính "có độc lập / có phụ thuộc nhau không".`,
              method: String.raw`Kiểm định $\chi^2$ về tính độc lập: tính tổng hàng $n_i$, tổng cột $m_j$, tính $e_{ij} = \frac{n_i m_j}{N}$, kiểm tra $e_{ij} \ge 5$, tính $Q^2$ và so với $\chi^2_{(r-1)(s-1)}(1-\alpha)$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c7-ex13',
            title: 'Ví dụ 12 (Slide 57): Kiểm định phân phối Poisson — Số vụ tai nạn xe máy/ngày',
            difficulty: 'hard',
            problem: String.raw`Bảng thống kê số vụ tai nạn xe máy/ngày ở một quận của thành phố trong $80$ ngày:
- Số vụ tai nạn ($x_j$): $0,\ 1,\ 2,\ 3,\ 4$
- Số ngày ($O_j$): $34,\ 25,\ 11,\ 7,\ 3$

Với mức ý nghĩa $5\%$, hãy kiểm tra xem số vụ tai nạn xe máy hàng ngày có tuân theo luật phân phối Poisson hay không?`,
            thinkingSteps: [
              'Đề hỏi "có tuân theo luật phân phối Poisson không" nhưng KHÔNG cho trước tham số $\\lambda \\implies$ phải ước lượng $\\hat{\\lambda} = \\bar{x}$ từ mẫu ($r = 1$).',
              String.raw`Tính các xác suất $p_j = e^{-\hat{\lambda}}\hat{\lambda}^j / j!$ và tần số lý thuyết $E_j = 80 p_j$ (nhớ lớp đuôi cuối phải tính $p_{\ge 4}$ để $\sum p_j = 1$).`,
              'Kiểm tra điều kiện $E_j \\ge 5$: thấy $E_3 \\approx 4.91 < 5$ và $E_{\\ge 4} \\approx 1.52 < 5 \\implies$ gộp thành lớp $x \\ge 3$! Khi đó $k = 4$ lớp và $df = k - r - 1 = 4 - 1 - 1 = 2$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Bước 1–2: Ước lượng tham số $\\hat{\\lambda}$ của phân phối Poisson ($r = 1$)',
                formula: String.raw`\hat{\lambda} = \bar{x} = \frac{0(34) + 1(25) + 2(11) + 3(7) + 4(3)}{80} = \frac{0 + 25 + 22 + 21 + 12}{80} = \frac{80}{80} = 1`,
              },
              {
                type: 'text',
                title: 'Bước 3: Tính $p_j$, $E_j = 80p_j$ và gộp lớp vi phạm $E_j < 5$',
                content: String.raw`Dưới $H_0: X \sim \mathcal{P}(1)$, ta có $p_j = \dfrac{e^{-1}\cdot 1^j}{j!}$:
- $x=0$: $p_0 = e^{-1} \approx 0.3679 \implies E_0 = 29.4304$
- $x=1$: $p_1 = e^{-1} \approx 0.3679 \implies E_1 = 29.4304$
- $x=2$: $p_2 = e^{-1}/2 \approx 0.1839 \implies E_2 = 14.7152$
- $x=3$: $p_3 = e^{-1}/6 \approx 0.0613 \implies E_3 = 4.9051 < 5$
- $x \ge 4$: $p_{\ge 4} = 1 - (p_0+p_1+p_2+p_3) \approx 0.0190 \implies E_{\ge 4} = 1.5191 < 5$

Vì $E_3 < 5$ và $E_{\ge 4} < 5$, ta **gộp hai lớp cuối** thành nhóm $x \ge 3$: $O_{\ge 3} = 7 + 3 = 10$, $p_{\ge 3} = 1 - (p_0 + p_1 + p_2) \approx 0.0803$, $E_{\ge 3} = 80 \times 0.0803 = 6.4241 \ge 5$.`,
              },
              {
                type: 'table',
                title: 'Bảng tính thống kê $Q^2$ sau khi gộp còn $k = 4$ lớp',
                headers: ['Số vụ $x$', '$O_j$', '$p_j$', '$E_j = 80p_j$', '$(O_j - E_j)^2 / E_j$'],
                rows: [
                  ['$0$', '$34$', '$0.3679$', '$29.4304$', '$0.7095$'],
                  ['$1$', '$25$', '$0.3679$', '$29.4304$', '$0.6669$'],
                  ['$2$', '$11$', '$0.1839$', '$14.7152$', '$0.9380$'],
                  ['$\\ge 3$', '$10$', '$0.0803$', '$6.4241$', '$1.9905$'],
                  ['**Tổng**', '**$80$**', '**$1.0000$**', '**$80.0000$**', '**$Q^2 \\approx 4.3049$**'],
                ],
              },
              {
                type: 'formula',
                title: 'Bước 4–5: Bậc tự do, giá trị tới hạn và kết luận',
                formula: String.raw`df = k - r - 1 = 4 - 1 - 1 = 2, \qquad \chi^2_{0.95,\, 2} = 5.9915`,
                condition: String.raw`Vì $Q^2 \approx 4.3049 < 5.9915$ ($p \approx 0.1162 > 0.05$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có thể xem số vụ tai nạn xe máy hàng ngày tuân theo luật phân phối Poisson.`,
              },
            ],
            pitfalls: [
              'Quên trừ thêm $r = 1$ (do ước lượng $\\hat{\\lambda}$ từ mẫu) khi tính bậc tự do, lấy nhầm $df = 4 - 1 = 3$ thay vì $2$.',
              'Không gộp lớp $x = 3$ và $x \\ge 4$ dù $E_3 = 4.91 < 5$ và $E_{\\ge 4} = 1.52 < 5$.',
              'Tính $p_4 = e^{-1}/4!$ thay vì $p_{\\ge 4} = 1 - \\sum_{j=0}^3 p_j$, làm tổng xác suất $\\sum p_j < 1$.',
            ],
          },
          {
            id: 'mth00044-c7-ex14',
            title: 'Ví dụ 13 (Slide 58): Kiểm định phân phối Chuẩn $\\mathcal{N}(75, 8^2)$ — Điểm thi 200 sinh viên',
            difficulty: 'medium',
            problem: String.raw`Điểm thi của $200$ sinh viên trong một lớp học cho bởi bảng bên dưới. Có ý kiến cho rằng điểm thi của sinh viên là đại lượng ngẫu nhiên có phân phối chuẩn với điểm trung bình bằng $75$ và độ lệch chuẩn bằng $8$. Với $\alpha = 0.05$, hãy kiểm tra ý kiến này.
- Điểm thi: $(0, 60]$, $(60, 70]$, $(70, 80]$, $(80, 90]$, $(90, 100]$
- Số sinh viên ($O_j$): $12,\ 36,\ 90,\ 44,\ 18$`,
            thinkingSteps: [
              'Đề cho rõ cả hai tham số $\\mu = 75$ và $\\sigma = 8$ $\\implies$ KHÔNG ước lượng tham số nào ($r = 0$). Số khoảng $k = 5$.',
              'Để phân phối chuẩn $\\mathcal{N}(75, 8^2)$ trên $\\mathbb{R}$ có tổng xác suất $\\sum p_j = 1$, hai khoảng biên mở rộng thành $(-\\infty, 60]$ và $(90, +\\infty)$ (chú ý $P(X \\le 0) \\approx 0$ và $P(X > 100) \\approx 0.0009$ rất nhỏ).',
              'Chuẩn hóa các mốc $60, 70, 80, 90$ về $z = (x - 75)/8$, tra bảng $\\Phi(z)$ tính $p_j, E_j = 200 p_j$, kiểm tra $E_j \\ge 5$, rồi tính $Q^2$ và so với $\\chi^2_{0.95, 4}$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1–2: Giả thuyết $H_0$ và chuẩn hóa các đầu mút',
                content: String.raw`Giả thuyết $H_0$: Điểm thi $X \sim \mathcal{N}(75, 8^2)$ ($r = 0$).
Chuẩn hóa $z = \dfrac{x - 75}{8}$ tại các mốc $60, 70, 80, 90$:
- $z_1 = \dfrac{60 - 75}{8} = -1.875 \implies \Phi(-1.875) = 1 - \Phi(1.875) \approx 1 - 0.9696 = 0.0304$
- $z_2 = \dfrac{70 - 75}{8} = -0.625 \implies \Phi(-0.625) = 1 - \Phi(0.625) \approx 1 - 0.7340 = 0.2660$
- $z_3 = \dfrac{80 - 75}{8} = +0.625 \implies \Phi(0.625) \approx 0.7340$
- $z_4 = \dfrac{90 - 75}{8} = +1.875 \implies \Phi(1.875) \approx 0.9696$`,
              },
              {
                type: 'table',
                title: 'Bước 3–4: Bảng tần số lý thuyết và thống kê $Q^2$',
                headers: ['Khoảng điểm', '$O_j$', '$p_j$', '$E_j = 200 p_j$', '$(O_j - E_j)^2 / E_j$'],
                rows: [
                  ['$(-\\infty, 60]$', '$12$', '$0.0304$', '$6.08$', '$5.7642$'],
                  ['$(60, 70]$', '$36$', '$0.2356$', '$47.12$', '$2.6242$'],
                  ['$(70, 80]$', '$90$', '$0.4680$', '$93.60$', '$0.1385$'],
                  ['$(80, 90]$', '$44$', '$0.2356$', '$47.12$', '$0.2066$'],
                  ['$(90, +\\infty)$', '$18$', '$0.0304$', '$6.08$', '$23.3695$'],
                  ['**Tổng**', '**$200$**', '**$1.0000$**', '**$200.00$**', '**$Q^2 \\approx 32.1030$**'],
                ],
                content: String.raw`Mọi $E_j \ge 5$ nên không cần gộp lớp ($k = 5$). (Nếu tính không làm tròn bảng tra, $Q^2 \approx 32.1100$.)`,
              },
              {
                type: 'formula',
                title: 'Bước 5: So sánh với giá trị tới hạn và kết luận',
                formula: String.raw`df = k - r - 1 = 5 - 0 - 1 = 4, \qquad \chi^2_{0.95,\, 4} = 9.4877`,
                condition: String.raw`Vì $Q^2 \approx 32.11 \ge 9.4877$ ($p \approx 1.8 \times 10^{-6} \ll 0.05$), ta **bác bỏ $H_0$**. Ý kiến cho rằng điểm thi tuân theo phân phối chuẩn $\mathcal{N}(75, 8^2)$ là **không phù hợp** ở mức ý nghĩa $5\%$.`,
              },
            ],
            pitfalls: [
              'Trừ nhầm $r = 2$ (tưởng phải ước lượng $\\mu, \\sigma$) trong khi đề đã cho cụ thể $\\mu = 75$ và $\\sigma = 8$ nên $r = 0$, $df = 4$.',
              'Chặn cứng ở $100$ khiến $\\sum p_j < 1$; chuẩn xác trong kiểm định $\\chi^2$ luôn mở hai đầu mút ra $(-\\infty, 60]$ và $(90, +\\infty)$.',
            ],
          },
          {
            id: 'mth00044-c7-ex15',
            title: 'Ví dụ 14 (Slide 59): Kiểm định phân phối rời rạc — Tỷ lệ nhóm máu của 500 người',
            difficulty: 'basic',
            problem: String.raw`Nhóm máu của $500$ người chọn ngẫu nhiên từ một khu vực cho bởi bảng sau:
- Nhóm máu: A ($75$), B ($150$), AB ($15$), O ($260$).

Theo từ điển y khoa thì tỷ lệ nhóm máu trong dân số là $0.18,\ 0.28,\ 0.05,\ 0.49$. Hỏi nhóm máu trong dân số có phù hợp với từ điển y khoa hay không với mức ý nghĩa $1\%$?`,
            thinkingSteps: [
              'Kiểm định sự phù hợp phân phối với các tỷ lệ $p_j$ đã cho sẵn hoàn toàn ($r = 0$, $k = 4$ nhóm máu).',
              'Tính $E_j = 500 p_j$: $90, 140, 25, 245$ — tất cả đều $\\ge 5$.',
              String.raw`Tính $Q^2$ và so sánh với $\chi^2_{1 - 0.01,\, 4 - 1} = \chi^2_{0.99,\, 3} = 11.3449$.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng tính tần số lý thuyết và thống kê $Q^2$',
                headers: ['Nhóm máu', '$O_j$', '$p_j$', '$E_j = 500p_j$', '$(O_j - E_j)^2 / E_j$'],
                rows: [
                  ['A', '$75$', '$0.18$', '$90$', '$(75-90)^2/90 = 2.5000$'],
                  ['B', '$150$', '$0.28$', '$140$', '$(150-140)^2/140 = 0.7143$'],
                  ['AB', '$15$', '$0.05$', '$25$', '$(15-25)^2/25 = 4.0000$'],
                  ['O', '$260$', '$0.49$', '$245$', '$(260-245)^2/245 = 0.9184$'],
                  ['**Tổng**', '**$500$**', '**$1.00$**', '**$500$**', '**$Q^2 \\approx 8.1327$**'],
                ],
              },
              {
                type: 'formula',
                title: 'Giá trị tới hạn và kết luận ($\\alpha = 1\\%$)',
                formula: String.raw`df = k - 1 = 4 - 1 = 3, \qquad \chi^2_{0.99,\, 3} = 11.3449`,
                condition: String.raw`Vì $Q^2 \approx 8.1327 < 11.3449$ ($p \approx 0.0433 > 0.01$), ta **chưa đủ cơ sở để bác bỏ $H_0$**. Với mức ý nghĩa $1\%$, phân bố nhóm máu trong dân số phù hợp với từ điển y khoa.`,
              },
            ],
            pitfalls: [
              'Đọc nhầm mức ý nghĩa thành $\\alpha = 5\\%$ ($\\chi^2_{0.95, 3} = 7.8147 < 8.1327$) sẽ dẫn đến kết luận sai là bác bỏ $H_0$! Đề bài yêu cầu $\\alpha = 1\\%$.',
            ],
          },
          {
            id: 'mth00044-c7-ex16',
            title: 'Ví dụ 15 (Slides 67–69): Kiểm định tính độc lập — Nuôi thú cưng và sống sót sau cơn đau tim',
            difficulty: 'basic',
            problem: String.raw`Một báo cáo khoa học tuyên bố việc sở hữu thú cưng trong nhà (chó hoặc mèo) làm tăng khả năng sống sót của người hay bị lên cơn đau tim. Một mẫu ngẫu nhiên gồm $95$ người đã lên cơn đau tim được khảo sát theo 2 đặc tính (sống sót/tử vong sau $1$ năm và có/không nuôi thú cưng):
- **Sống sót**: Có nuôi thú cưng $= 28$; Không nuôi thú cưng $= 44$.
- **Tử vong**: Có nuôi thú cưng $= 8$; Không nuôi thú cưng $= 15$.

Kiểm định giả thuyết về tính độc lập với mức ý nghĩa $\alpha = 0.05$.`,
            thinkingSteps: [
              String.raw`Bảng ngẫu nhiên cỡ $r \times s = 2 \times 2$, tổng $N = 95$.`,
              'Tính tổng hàng $n_1 = 28+44 = 72$, $n_2 = 8+15 = 23$; tổng cột $m_1 = 28+8 = 36$, $m_2 = 44+15 = 59$.',
              'Tính 4 tần số lý thuyết $e_{ij} = n_i m_j / 95$, kiểm tra đều $\\ge 5$, rồi tính $Q^2 = \\sum\\sum \\frac{n_{ij}^2}{e_{ij}} - N$ và so sánh với $\\chi^2_1(0.95) = 3.841$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1: Phát biểu giả thuyết',
                content: String.raw`$H_0$: Bệnh lên cơn đau tim (khả năng sống sót) **độc lập** với việc nuôi thú cưng.
$H_1$: Khả năng sống sót **phụ thuộc** vào việc nuôi thú cưng.`,
              },
              {
                type: 'formula',
                title: 'Bước 2: Tính các tần số lý thuyết $e_{ij}$ (với $n_1=72, n_2=23, m_1=36, m_2=59, N=95$)',
                formula: String.raw`\begin{aligned}
e_{11} &= \frac{72 \times 36}{95} \approx 27.284, & e_{12} &= \frac{72 \times 59}{95} \approx 44.716 \\
e_{21} &= \frac{23 \times 36}{95} \approx 8.716, & e_{22} &= \frac{23 \times 59}{95} \approx 14.284
\end{aligned}`,
                condition: String.raw`Mọi $e_{ij} \ge 5$ (đạt điều kiện kiểm định Chi bình phương).`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính giá trị thống kê $Q^2$',
                formula: String.raw`Q^2 = \sum_{i=1}^{2}\sum_{j=1}^{2} \frac{n_{ij}^2}{e_{ij}} - N = \left(\frac{28^2}{27.284} + \frac{44^2}{44.716} + \frac{8^2}{8.716} + \frac{15^2}{14.284}\right) - 95 \approx 0.125`,
                condition: String.raw`Giá trị chính xác là $Q^2 \approx 0.1249$ ($p \approx 0.7238$).`,
              },
              {
                type: 'text',
                title: 'Bước 4: Giá trị tới hạn và Kết luận (Slide 69)',
                content: String.raw`Bậc tự do $df = (2-1)(2-1) = 1$. Tra bảng Chi bình phương với $\alpha = 0.05$: $\chi_1^2(0.95) = 3.841$.
Vì $Q^2 = 0.125 < 3.841$, ta **chưa đủ cơ sở để bác bỏ $H_0$**, tức là khả năng sống sót sau cơn đau tim **độc lập** với việc nuôi thú cưng.`,
              },
            ],
            pitfalls: [
              'Đính chính lỗi in ấn trên Slide 68: ở dòng tính $Q^2$, slide in nhầm mẫu số cuối là `15.284` thay vì $e_{22} = 14.284$ (nhưng kết quả cuối slide vẫn tính đúng theo `14.284` ra $0.125$). Khi học theo slide cần sửa lại đúng `14.284`!',
              'Quên trừ $N = 95$ khi dùng công thức rút gọn $\\sum\\sum (n_{ij}^2 / e_{ij}) - N$.',
            ],
          },
          {
            id: 'mth00044-c7-ex17',
            title: 'Ví dụ 16 (Slide 70): Kiểm định tính độc lập — Loại vé và loại chuyến bay Vietnam Airlines',
            difficulty: 'medium',
            problem: String.raw`Vé máy bay của hãng hàng không Vietnam Airlines được chia làm $3$ loại: Hạng thường (C), hạng trung (B) và hạng doanh nhân (A). Hành khách bay theo $2$ dạng: nội địa hoặc quốc tế. Khảo sát $920$ hành khách cho bảng sau:
- **Hạng thường (C)**: Nội địa $= 29$; Quốc tế $= 22$.
- **Hạng trung (B)**: Nội địa $= 95$; Quốc tế $= 121$.
- **Hạng doanh nhân (A)**: Nội địa $= 518$; Quốc tế $= 135$.

Có ý kiến cho rằng hành khách mua loại vé nào (A, B, C) sẽ phụ thuộc vào việc bay nội địa hay quốc tế. Với mức ý nghĩa $5\%$, hãy kiểm tra ý kiến trên.`,
            thinkingSteps: [
              String.raw`Bảng ngẫu nhiên cỡ $r \times s = 3 \times 2$, $N = 920$, bậc tự do $df = (3-1)(2-1) = 2$.`,
              'Tính tổng hàng $n_1 = 51, n_2 = 216, n_3 = 653$ và tổng cột $m_1 = 642, m_2 = 278$ (kiểm tra $51+216+653 = 642+278 = 920$).',
              'Tính $6$ tần số lý thuyết $e_{ij} = n_i m_j / 920$, kiểm tra đều $\\ge 5$, tính $Q^2$ và so với $\\chi^2_2(0.95) = 5.9915$.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1: Giả thuyết kiểm định',
                content: String.raw`$H_0$: Loại vé (A, B, C) **độc lập** với loại chuyến bay (nội địa / quốc tế).
$H_1$: Loại vé **phụ thuộc** vào loại chuyến bay.`,
              },
              {
                type: 'table',
                title: 'Bước 2: Bảng tần số thực nghiệm $n_{ij}$ và tần số lý thuyết $e_{ij} = n_i m_j / 920$',
                headers: ['Loại vé', 'Nội địa ($n_{i1}$ / $e_{i1}$)', 'Quốc tế ($n_{i2}$ / $e_{i2}$)', 'Tổng hàng ($n_i$)'],
                rows: [
                  ['Hạng thường (C)', '$29$ / $35.589$', '$22$ / $15.411$', '$51$'],
                  ['Hạng trung (B)', '$95$ / $150.730$', '$121$ / $65.270$', '$216$'],
                  ['Hạng doanh nhân (A)', '$518$ / $455.680$', '$135$ / $197.320$', '$653$'],
                  ['**Tổng cột ($m_j$)**', '**$642$**', '**$278$**', '**$N = 920$**'],
                ],
                content: String.raw`Mọi $e_{ij} \ge 5$ (giá trị nhỏ nhất là $e_{12} = 15.411 \ge 5$).`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Tính thống kê kiểm định $Q^2$',
                formula: String.raw`\begin{aligned}
Q^2 &= \frac{(29 - 35.589)^2}{35.589} + \frac{(22 - 15.411)^2}{15.411} + \frac{(95 - 150.730)^2}{150.730} \\
&\quad + \frac{(121 - 65.270)^2}{65.270} + \frac{(518 - 455.680)^2}{455.680} + \frac{(135 - 197.320)^2}{197.320} \\
&= 1.2199 + 2.8172 + 20.6054 + 47.5848 + 8.5230 + 19.6832 \approx 100.4335
\end{aligned}`,
              },
              {
                type: 'text',
                title: 'Bước 4: Giá trị tới hạn và Kết luận',
                content: String.raw`Bậc tự do $df = (3-1)(2-1) = 2$. Với $\alpha = 0.05$, tra bảng Chi bình phương: $\chi_2^2(0.95) = 5.9915$.
Vì $Q^2 \approx 100.4335 > 5.9915$ ($p \approx 0 \ll 0.05$), ta **bác bỏ $H_0$**. Với mức ý nghĩa $5\%$, có đủ bằng chứng khẳng định **loại vé hành khách mua phụ thuộc vào việc bay nội địa hay quốc tế**.`,
              },
            ],
            pitfalls: [
              'Đếm sai kích thước bảng $r \\times s$ (tính nhầm cả hàng Tổng/cột Tổng vào $r, s$); bảng này có $3$ hàng loại vé và $2$ cột loại chuyến bay nên $df = (3-1)(2-1) = 2$.',
              'Làm tròn $e_{ij}$ quá thô (chỉ lấy 1 chữ số thập phân) gây sai lệch cộng dồn khi tính $Q^2$; nên giữ tối thiểu 3 chữ số thập phân.',
            ],
          },
        ],
        quickChecklist: [
          'Kiểm tra điều kiện $E_j \\ge 5$ (hoặc $e_{ij} \\ge 5$) trước khi tính $Q^2$; gộp các lớp kề nhau nếu có $E_j < 5$.',
          'Trong kiểm định phân phối, nhớ bậc tự do là $k - r - 1$ với $r$ là số tham số ước lượng từ mẫu.',
          'Trong kiểm định tính độc lập, nhớ $e_{ij} = n_i m_j / N$ và bậc tự do là $(r-1)(s-1)$.',
          'Nhớ kiểm định $\\chi^2$ luôn có miền bác bỏ ở **đuôi phải** ($Q^2 > \\chi^2_{1-\\alpha, df}$), không chia đôi $\\alpha$.',
          'Khi dùng công thức rút gọn $\\sum\\sum (n_{ij}^2/e_{ij}) - N$, kiểm tra kết quả phải luôn $\\ge 0$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c7-fc17',
            question: 'Điều kiện áp dụng kiểm định Chi bình phương ($\\chi^2$) về phân phối và cách xử lý khi vi phạm?',
            answer:
              'Mọi tần số lý thuyết $E_j = n p_j \\ge 5$. Nếu có lớp có $E_j < 5$, ta phải gộp các lớp kề nhau lại cho đến khi mọi lớp đều thỏa $E_j \\ge 5$, rồi tính $k$ theo số lớp sau khi gộp.',
            tag: 'Chi bình phương',
          },
          {
            id: 'mth00044-c7-fc18',
            question: 'Công thức bậc tự do của kiểm định Chi bình phương về phân phối ($k$ lớp, ước lượng $r$ tham số)?',
            answer:
              '$df = k - r - 1$ (ví dụ: Poisson chưa biết $\\lambda$ có $r=1$; Chuẩn chưa biết $\\mu, \\sigma$ có $r=2$; phân phối đã biết mọi tham số có $r=0$).',
            tag: 'Chi bình phương',
          },
          {
            id: 'mth00044-c7-fc19',
            question: 'Công thức tần số lý thuyết $e_{ij}$ và bậc tự do trong kiểm định tính độc lập bảng $r \\times s$?',
            answer:
              '$e_{ij} = \\dfrac{n_i m_j}{N}$ (tổng hàng $i$ nhân tổng cột $j$ chia $N$) và bậc tự do $df = (r - 1)(s - 1)$.',
            tag: 'Tính độc lập',
          },
          {
            id: 'mth00044-c7-fc20',
            question: 'Hai dạng công thức tương đương tính thống kê $Q^2$ cho kiểm định tính độc lập?',
            answer:
              '$Q^2 = \\sum_{i=1}^r \\sum_{j=1}^s \\dfrac{(n_{ij} - e_{ij})^2}{e_{ij}} = \\sum_{i=1}^r \\sum_{j=1}^s \\dfrac{n_{ij}^2}{e_{ij}} - N$.',
            tag: 'Tính độc lập',
          },
          {
            id: 'mth00044-c7-fc21',
            question: 'Vì sao miền bác bỏ của kiểm định Chi bình phương luôn là $Q^2 > \\chi^2_{1-\\alpha, df}$ (một phía phải)?',
            answer:
              'Vì $Q^2 \\ge 0$ đo độ lệch giữa tần số thực nghiệm và tần số lý thuyết; $Q^2$ càng lớn thì thực tế càng mâu thuẫn mạnh với $H_0$.',
            tag: 'Chi bình phương',
          },
        ],
      },
    ],
  },
];
