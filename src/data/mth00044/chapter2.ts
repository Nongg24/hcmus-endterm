import type { Chapter } from '../../types/exam';

export const mth00044Part2Chapters: Chapter[] = [
  {
    id: 'MTH00044-c2',
    number: 2,
    title: 'Biến ngẫu nhiên',
    topics: [
      {
        id: 'MTH00044-c2-t1',
        title: 'Định nghĩa, Phân loại Biến ngẫu nhiên & Phân phối xác suất BNN rời rạc',
        summary:
          'Khái niệm biến ngẫu nhiên là ánh xạ từ không gian mẫu vào tập số thực, phân loại rời rạc và liên tục, tính chất hàm phân phối tích lũy CDF, hàm xác suất PMF và bảng phân phối xác suất của biến ngẫu nhiên rời rạc.',
        keywords: [
          'biến ngẫu nhiên',
          'biến ngẫu nhiên rời rạc',
          'biến ngẫu nhiên liên tục',
          'quy luật phân phối xác suất',
          'hàm phân phối xác suất',
          'cdf',
          'hàm xác suất',
          'pmf',
          'bảng phân phối xác suất',
          'chọn không hoàn lại',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Định nghĩa Biến ngẫu nhiên (Random Variable)',
            formula: String.raw`X : \Omega \longrightarrow \mathbb{R}, \qquad \omega \longmapsto X = X(\omega)`,
            condition: String.raw`Biến ngẫu nhiên $X$ là một ánh xạ từ không gian các biến cố sơ cấp $\Omega$ vào $\mathbb{R}$. Ký hiệu chữ in hoa $X, Y, Z, \dots$ cho biến ngẫu nhiên và chữ thường $x, y, z, \dots$ cho các giá trị mà biến ngẫu nhiên nhận.`,
          },
          {
            type: 'bullets',
            title: 'Ví dụ minh họa từ slide: Gieo đồng thời 3 đồng xu cân đối',
            items: [
              String.raw`Không gian mẫu gồm $8$ biến cố sơ cấp: $\omega_1 = (SSS),\ \omega_2 = (SSN),\ \omega_3 = (SNN),\ \omega_4 = (SNS),\ \omega_5 = (NNN),\ \omega_6 = (NNS),\ \omega_7 = (NSS),\ \omega_8 = (NSN)$.`,
              String.raw`Gọi $X$ là **số đồng xu ngửa** xuất hiện, khi đó ánh xạ $X(\omega)$ gán mỗi biến cố sơ cấp với một số thực: $X(\omega_1)=0$, $X(\omega_2)=X(\omega_4)=X(\omega_7)=1$, $X(\omega_3)=X(\omega_6)=X(\omega_8)=2$, $X(\omega_5)=3$.`,
            ],
          },
          {
            type: 'diagram',
            title: 'Phân loại Biến ngẫu nhiên (theo tập giá trị có thể nhận)',
            mermaid: `flowchart TD
    RV["Biến ngẫu nhiên X : Omega -> R"] --> D["Biến ngẫu nhiên rời rạc"]
    RV --> C["Biến ngẫu nhiên liên tục"]
    D --> D1["Tập giá trị hữu hạn hoặc vô hạn đếm được"]
    D --> D2["Dùng hàm xác suất PMF và bảng phân phối"]
    C --> C1["Tập giá trị là khoảng (a,b), [a,b] hoặc R"]
    C --> C2["Dùng hàm mật độ PDF và tích phân"]`,
          },
          {
            type: 'table',
            title: 'So sánh Biến ngẫu nhiên rời rạc và Biến ngẫu nhiên liên tục',
            headers: ['Tiêu chí', 'Biến ngẫu nhiên rời rạc', 'Biến ngẫu nhiên liên tục'],
            rows: [
              [
                'Định nghĩa tập giá trị',
                'Tập hợp các giá trị có thể nhận là tập **hữu hạn** hoặc **vô hạn đếm được**.',
                String.raw`Tập hợp các giá trị nhận được là một **khoảng** dạng $(a, b)$, $[a, b)$, $(a, b]$, $[a, b]$ hoặc toàn bộ $\mathbb{R}$.`,
              ],
              [
                'Ví dụ điển hình trong slide',
                String.raw`Số chấm khi tung 1 xúc xắc ($1, 2, \dots, 6$ với $P(X=x_i)=1/6$); số sản phẩm kém chất lượng trong lô hàng; số bit lỗi trên kênh truyền số; số con trong gia đình; số cuộc điện thoại đến tổng đài trong ngày.`,
                String.raw`Nhiệt độ không khí ở một thời điểm; độ pH ($0 \le \text{pH} \le 14$) của chất hóa học; chiều cao / độ dài đo bằng km, m, cm, mm và nhỏ hơn nữa; thời gian hoạt động bình thường của một bóng đèn điện tử.`,
              ],
              [
                'Bản chất đo đạc',
                'Thường gắn với phép **đếm** số lần xảy ra.',
                'Giá trị có thể lấy bất kỳ số thực nào trong khoảng tùy thuộc khả năng **đo lường**.',
              ],
            ],
          },
          {
            type: 'formula',
            title: 'Quy luật phân phối & Hàm phân phối xác suất (CDF)',
            formula: String.raw`F(x) = P(X \le x), \qquad \forall x \in (-\infty, +\infty)`,
            condition: String.raw`Một hệ thức biểu diễn mối quan hệ giữa các giá trị có thể có của BNN với xác suất nhận các giá trị tương ứng gọi là **quy luật phân phối xác suất**. Hàm $F(x)$ xác định cho mọi $x \in \mathbb{R}$.`,
          },
          {
            type: 'bullets',
            title: String.raw`5 tính chất cơ bản của Hàm phân phối xác suất $F(x)$`,
            items: [
              String.raw`**(i)** $0 \le F(x) \le 1$ với mọi $x \in \mathbb{R}$.`,
              String.raw`**(ii)** Hàm phân phối $F(x)$ là **hàm không giảm** (nếu $x_1 < x_2$ thì $F(x_1) \le F(x_2)$).`,
              String.raw`**(iii)** **Liên tục phải** và có giới hạn bên trái tại mỗi điểm.`,
              String.raw`**(iv)** $F(-\infty) = \lim_{x \to -\infty} F(x) = 0$ và $F(+\infty) = \lim_{x \to +\infty} F(x) = 1$.`,
              String.raw`**(v)** $P(a < X \le b) = F(b) - F(a)$ với mọi $a, b \in \mathbb{R}$ và $a \le b$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Hàm xác suất (PMF) của Biến ngẫu nhiên rời rạc',
            formula: String.raw`\begin{aligned}
\text{(i)}\quad & f(x_i) \ge 0 \\
\text{(ii)}\quad & \sum_{i=1}^{n} f(x_i) = 1 \\
\text{(iii)}\quad & f(x_i) = P(X = x_i)
\end{aligned}`,
            condition: String.raw`Với BNN rời rạc $X$ nhận các giá trị $x_1, x_2, \dots, x_n$ (nếu tập giá trị vô hạn đếm được thì tổng chạy từ $i=1$ đến $+\infty$).`,
          },
          {
            type: 'table',
            title: String.raw`Cấu trúc Bảng phân phối xác suất của BNN rời rạc $X$`,
            headers: [String.raw`$X$`, String.raw`$x_1$`, String.raw`$x_2$`, String.raw`$\dots$`, String.raw`$x_n$`, String.raw`$\dots$`],
            rows: [
              [String.raw`$P$`, String.raw`$f(x_1)$`, String.raw`$f(x_2)$`, String.raw`$\dots$`, String.raw`$f(x_n)$`, String.raw`$\dots$`],
            ],
            content: String.raw`Dòng 1 ghi tất cả giá trị có thể nhận (thường sắp tăng dần $x_1 < x_2 < \cdots < x_n$), dòng 2 ghi xác suất tương ứng $f(x_i) = P(X = x_i)$ với tổng bằng $1$.`,
          },
          {
            type: 'formula',
            title: 'Hàm phân phối xác suất (CDF) dạng bậc thang của BNN rời rạc',
            formula: String.raw`F(x) = P(X \le x) = \sum_{x_i \le x} f(x_i) = \begin{cases} 0, & x < x_1 \\ f(x_1), & x_1 \le x < x_2 \\ f(x_1) + f(x_2), & x_2 \le x < x_3 \\ \vdots & \\ f(x_1) + \dots + f(x_{n-1}), & x_{n-1} \le x < x_n \\ 1, & x \ge x_n \end{cases}`,
            condition: String.raw`Với $x_1 < x_2 < \dots < x_n$. Chú ý dấu $\le$ ở cận trái và dấu $<$ ở cận phải của mỗi bậc (tính **liên tục phải**).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Biến ngẫu nhiên là "máy số hóa" kết quả thí nghiệm',
              content: String.raw`[Gợi ý tư duy] Không gian mẫu $\Omega$ ban đầu thường chứa mô tả bằng chữ như $(SSN)$ hay "viên bi đỏ" rất khó làm phép tính đại số. Biến ngẫu nhiên $X$ đóng vai trò **bộ chuyển đổi** biến mỗi kết quả $\omega$ thành một con số thực $X(\omega)$ để ta có thể tính tổng, trung bình, phương sai và vẽ đồ thị.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Quy ước dấu ngoặc $[x_i, x_{i+1})$ trong CDF của BNN rời rạc`,
              content: String.raw`[Gợi ý tư duy] Vì giáo trình HCMUS định nghĩa $F(x) = P(X \le x)$ (có dấu **bằng** tại $x$), ngay khi $x$ chạm đúng điểm $x_k$ thì xác suất $f(x_k)$ **đã được cộng dồn vào ngay lập tức**. Do đó đồ thị $F(x)$ là các bậc thang đóng bên trái, mở bên phải: $x_k \le x < x_{k+1}$, và bước nhảy tại $x_k$ đúng bằng $f(x_k) = P(X = x_k)$.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Suy ra công thức $P(a < X \le b) = F(b) - F(a)$ từ tiên đề xác suất`,
              formula: String.raw`\begin{aligned}
\{X \le b\} &= \{X \le a\} \cup \{a < X \le b\} \quad (a \le b,\ \text{disjoint}) \\
\implies P(X \le b) &= P(X \le a) + P(a < X \le b) \\
\implies P(a < X \le b) &= F(b) - F(a)
\end{aligned}`,
              condition: String.raw`Đúng cho MỌI biến ngẫu nhiên (cả rời rạc lẫn liên tục). Với BNN rời rạc, nếu lấy $P(a \le X \le b)$ thì phải cộng thêm $P(X = a)$ nếu $a$ thuộc miền giá trị!`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho phép thử dừng sớm (ví dụ: bắn tối đa $n$ viên đạn, trúng 1 viên hoặc hết đạn thì dừng) và yêu cầu lập bảng phân phối số lần thử $X$.`,
              method: String.raw`Liệt kê $X \in \{1, 2, \dots, n\}$. Với $k < n$: $P(X=k) = q^{k-1} p$ (trượt $k-1$ lần đầu rồi trúng ở lần $k$). Riêng tại mốc cuối $k = n$: $P(X=n) = q^{n-1}$ vì chỉ cần $n-1$ lần đầu trượt là chắc chắn phải thử lần cuối.`,
              note: String.raw`Luôn cộng dòng xác suất kiểm tra $\sum P(X = k) = 1$ để phát hiện ngay lỗi quên cộng trường hợp trượt cả $n$ lần!`,
            },
            {
              signal:
                String.raw`Đề chọn ngẫu nhiên $k$ sản phẩm **không hoàn lại** từ lô $N$ sản phẩm có $M$ phế phẩm, hỏi bảng phân phối số phế phẩm $X$.`,
              method: String.raw`Tính trực tiếp bằng công thức xác suất cổ điển (tổ hợp): $P(X = x) = \frac{C_M^x C_{N-M}^{k-x}}{C_N^k}$, sau đó cộng dồn từ trái sang phải để viết hàm phân phối $F(x)$.`,
              note: String.raw`Phân biệt kỹ "không hoàn lại" (dùng tổ hợp $C_n^k$) với "có hoàn lại" (các lần độc lập, xác suất $p$ không đổi).`,
            },
            {
              signal:
                String.raw`Đề cho bảng phân phối rời rạc và yêu cầu viết hàm phân phối $F(x)$.`,
              method: String.raw`Sắp các giá trị $x_1 < x_2 < \dots < x_n$, chia trục $\mathbb{R}$ thành $n+1$ khoảng: $x < x_1$, $x_1 \le x < x_2$, ..., $x \ge x_n$ và cộng dồn $f(x_i)$ tương ứng.`,
              note: String.raw`Bắt buộc $F(x) = 0$ ở khoảng đầu tiên và $F(x) = 1$ ở khoảng cuối cùng.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c2-ex1',
            title: 'Ví dụ 1 (BNN rời rạc): Lập bảng phân phối & tính xác suất từ PMF',
            difficulty: 'basic',
            problem: String.raw`Cho biến ngẫu nhiên rời rạc $X$ có hàm xác suất:
$$f(x) = \frac{2x + 1}{25}, \qquad x = 0, 1, 2, 3, 4$$
a) Lập bảng phân phối xác suất của $X$.
b) Tính $P(X \le 1)$ và $P(2 \le X \le 4)$.`,
            thinkingSteps: [
              String.raw`Thay lần lượt $x \in \{0, 1, 2, 3, 4\}$ vào công thức $f(x) = \frac{2x+1}{25}$ để tính từng xác suất $P(X = x)$.`,
              String.raw`Kiểm tra điều kiện hàm xác suất hợp lệ: mọi $f(x) \ge 0$ và $\sum_{x=0}^4 f(x) = 1$.`,
              String.raw`Với BNN rời rạc, cộng trực tiếp xác suất các giá trị nguyên thỏa điều kiện: $\{X \le 1\} = \{0, 1\}$ và $\{2 \le X \le 4\} = \{2, 3, 4\}$.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`a) Bảng phân phối xác suất của $X$`,
                headers: [String.raw`$X$`, String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$4$`],
                rows: [
                  [
                    String.raw`$P$`,
                    String.raw`$\frac{1}{25}$`,
                    String.raw`$\frac{3}{25}$`,
                    String.raw`$\frac{5}{25}$`,
                    String.raw`$\frac{7}{25}$`,
                    String.raw`$\frac{9}{25}$`,
                  ],
                ],
                content: String.raw`Kiểm tra tổng xác suất: $\frac{1 + 3 + 5 + 7 + 9}{25} = \frac{25}{25} = 1$.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Tính $P(X \le 1)$ và $P(2 \le X \le 4)$`,
                formula: String.raw`\begin{aligned}
P(X \le 1) &= P(X = 0) + P(X = 1) = \frac{1}{25} + \frac{3}{25} = \frac{4}{25} = 0.16 \\
P(2 \le X \le 4) &= P(X = 2) + P(X = 3) + P(X = 4) = \frac{5}{25} + \frac{7}{25} + \frac{9}{25} = \frac{21}{25} = 0.84
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo bằng biến cố đối: $P(2 \le X \le 4) = 1 - P(X \le 1) = 1 - 0.16 = 0.84$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên tính giá trị tại $x = 0$ (nhiều sinh viên bắt đầu từ $x = 1$, khiến tổng xác suất chỉ còn $\frac{24}{25} \neq 1$).`,
              String.raw`Nhầm $P(2 \le X \le 4)$ thành chỉ lấy $X = 3$ (bỏ mất hai đầu mút $2$ và $4$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex2',
            title: 'Ví dụ 2 (BNN rời rạc): Xạ thủ bắn tối đa 4 viên đạn',
            difficulty: 'medium',
            problem: String.raw`Một xạ thủ có $4$ viên đạn, bắn lần lượt từng viên vào một mục tiêu một cách độc lập. Xác suất bắn trúng mục tiêu ở mỗi lần bắn là $0.7$. Nếu có một viên trúng hoặc hết đạn thì dừng. Gọi $X$ là số viên đạn đã bắn, lập bảng phân phối xác suất cho $X$.`,
            thinkingSteps: [
              String.raw`Xác định miền giá trị của $X$: ít nhất bắn $1$ viên (trúng ngay viên 1) và nhiều nhất bắn $4$ viên (hết đạn), nên $X \in \{1, 2, 3, 4\}$.`,
              String.raw`Gọi $A_i$ là biến cố "viên thứ $i$ trúng mục tiêu", ta có $P(A_i) = 0.7$ và $P(\overline{A_i}) = 0.3$ (độc lập).`,
              String.raw`Chú ý biến cố $\{X = 4\}$ xảy ra khi $3$ viên đầu đều trượt — viên thứ 4 dù trúng hay trượt cũng đều dừng vì đã hết đạn!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Tính xác suất cho từng giá trị $X \in \{1, 2, 3, 4\}$`,
                formula: String.raw`\begin{aligned}
P(X = 1) &= P(A_1) = 0.7 \\
P(X = 2) &= P(\overline{A_1} A_2) = 0.3 \times 0.7 = 0.21 \\
P(X = 3) &= P(\overline{A_1}\,\overline{A_2} A_3) = (0.3)^2 \times 0.7 = 0.063 \\
P(X = 4) &= P(\overline{A_1}\,\overline{A_2}\,\overline{A_3} A_4) + P(\overline{A_1}\,\overline{A_2}\,\overline{A_3}\,\overline{A_4}) = (0.3)^3 (0.7 + 0.3) = (0.3)^3 = 0.027
\end{aligned}`,
                condition: String.raw`Kiểm tra tổng xác suất: $0.7 + 0.21 + 0.063 + 0.027 = 1$.`,
              },
              {
                type: 'table',
                title: String.raw`Bảng phân phối xác suất của $X$`,
                headers: [String.raw`$X$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`, String.raw`$4$`],
                rows: [
                  [String.raw`$P$`, String.raw`$0.7$`, String.raw`$0.21$`, String.raw`$0.063$`, String.raw`$0.027$`],
                ],
              },
            ],
            pitfalls: [
              String.raw`Sai lầm kinh điển nhất: tính $P(X = 4) = (0.3)^3 \times 0.7 = 0.0189$ (quên mất trường hợp cả $4$ viên đều trượt cũng làm xạ thủ bắn hết $4$ viên và dừng!). Khi đó tổng xác suất chỉ ra $0.9919 \neq 1$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex3',
            title: 'Ví dụ 3 (Hàm phân phối rời rạc): Gieo 1 đồng xu cân đối',
            difficulty: 'basic',
            problem: String.raw`Gọi $X$ là số lần xuất hiện mặt sấp trong một lần gieo đồng xu cân đối đồng chất. Hãy lập bảng phân phối và xác định hàm phân phối xác suất của $X$.`,
            thinkingSteps: [
              String.raw`Gieo $1$ đồng xu có 2 kết quả đồng khả năng: Ngửa ($X = 0$) hoặc Sấp ($X = 1$), mỗi kết quả có xác suất $1/2$.`,
              String.raw`Chia trục số thực thành $3$ khoảng dựa theo các mốc $x_1 = 0$ và $x_2 = 1$: $x < 0$, $0 \le x < 1$, và $x \ge 1$.`,
              String.raw`Tính $F(x) = P(\{\omega \in \Omega : X(\omega) \le x\})$ trên từng khoảng.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`Bảng phân phối xác suất của $X$`,
                headers: [String.raw`$X$`, String.raw`$0$`, String.raw`$1$`],
                rows: [
                  [String.raw`$P$`, String.raw`$\frac{1}{2}$`, String.raw`$\frac{1}{2}$`],
                ],
              },
              {
                type: 'formula',
                title: String.raw`Hàm phân phối xác suất $F(x)$ của $X$`,
                formula: String.raw`F(x) = P\{\omega \in \Omega : X(\omega) \le x\} = \begin{cases} P(\emptyset) = 0, & x < 0 \\ P(\{X = 0\}) = \frac{1}{2}, & 0 \le x < 1 \\ P(\Omega) = 1, & x \ge 1 \end{cases}`,
                condition: String.raw`Chú ý tại $x = 0$: $F(0) = \frac{1}{2}$; tại $x = 1$: $F(1) = 1$ (liên tục phải).`,
              },
            ],
            pitfalls: [
              String.raw`Viết nhầm dấu thành $0 < x \le 1$ (đó là quy ước liên tục trái ở một số tài liệu cũ; trong slide HCMUS định nghĩa $F(x) = P(X \le x)$ nên bắt buộc là $0 \le x < 1$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex4',
            title: 'Ví dụ 4 (Chọn không hoàn lại): Lô 850 sản phẩm có 50 kém chất lượng',
            difficulty: 'medium',
            problem: String.raw`Một lô hàng có $850$ sản phẩm trong đó có $50$ sản phẩm kém chất lượng. Chọn ngẫu nhiên lần lượt $2$ sản phẩm không hoàn lại. Gọi $X$ là số sản phẩm không đạt chất lượng trong $2$ sản phẩm được chọn.
a) Lập bảng phân phối xác suất cho $X$.
b) Viết hàm phân phối xác suất của $X$.`,
            thinkingSteps: [
              String.raw`Lô hàng có $800$ sản phẩm đạt chất lượng và $50$ sản phẩm kém chất lượng. Chọn không hoàn lại $2$ sản phẩm nên $X \in \{0, 1, 2\}$.`,
              String.raw`Vì chọn không hoàn lại, dùng tổ hợp (hoặc quy tắc nhân xác suất có điều kiện): mẫu số $C_{850}^2 = \frac{850 \times 849}{2} = 360{,}825$.`,
              String.raw`Cộng dồn các xác suất để lập hàm phân phối $F(x)$ trên $4$ khoảng: $x < 0$, $0 \le x < 1$, $1 \le x < 2$, $x \ge 2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Tính xác suất cho từng giá trị $X \in \{0, 1, 2\}$`,
                formula: String.raw`\begin{aligned}
P(X = 0) &= \frac{C_{800}^2}{C_{850}^2} = \frac{800 \times 799}{850 \times 849} = \frac{752}{849} \approx 0.8857 \\
P(X = 1) &= \frac{C_{50}^1 \cdot C_{800}^1}{C_{850}^2} = \frac{50 \times 800}{360825} = \frac{1600}{14433} \approx 0.1109 \\
P(X = 2) &= \frac{C_{50}^2}{C_{850}^2} = \frac{50 \times 49}{850 \times 849} = \frac{49}{14433} \approx 0.0034
\end{aligned}`,
                condition: String.raw`Kiểm tra tổng chính xác: $\frac{752}{849} + \frac{1600}{14433} + \frac{49}{14433} = \frac{12784 + 1600 + 49}{14433} = \frac{14433}{14433} = 1$.`,
              },
              {
                type: 'table',
                title: String.raw`Bảng phân phối xác suất của $X$`,
                headers: [String.raw`$X$`, String.raw`$0$`, String.raw`$1$`, String.raw`$2$`],
                rows: [
                  [
                    String.raw`$P$`,
                    String.raw`$\frac{752}{849} \approx 0.8857$`,
                    String.raw`$\frac{1600}{14433} \approx 0.1109$`,
                    String.raw`$\frac{49}{14433} \approx 0.0034$`,
                  ],
                ],
              },
              {
                type: 'formula',
                title: String.raw`b) Hàm phân phối xác suất $F(x)$ của $X$`,
                formula: String.raw`F(x) = P(X \le x) = \begin{cases} 0, & x < 0 \\ \frac{752}{849} \approx 0.8857, & 0 \le x < 1 \\ \frac{14384}{14433} \approx 0.9966, & 1 \le x < 2 \\ 1, & x \ge 2 \end{cases}`,
                condition: String.raw`Ở nhánh $1 \le x < 2$: $F(x) = P(X=0) + P(X=1) = 1 - P(X=2) = 1 - \frac{49}{14433} = \frac{14384}{14433}$.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm sang chọn có hoàn lại rồi dùng $(50/850)^2$ thay vì $\frac{50}{850}\cdot\frac{49}{849}$.`,
              String.raw`Khi tính $P(X = 1)$ bằng quy tắc nhân xác suất lần lượt mà quên nhân $2$ cho $2$ thứ tự (Tốt–Kém và Kém–Tốt).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt ngay BNN rời rạc (tập giá trị hữu hạn/đếm được) và BNN liên tục (tập giá trị là khoảng trên $\mathbb{R}$).`,
          String.raw`Thuộc lòng 5 tính chất của hàm phân phối $F(x) = P(X \le x)$, đặc biệt tính liên tục phải và $P(a < X \le b) = F(b) - F(a)$.`,
          String.raw`Kiểm tra 2 điều kiện PMF: $f(x_i) \ge 0$ và $\sum f(x_i) = 1$ sau khi lập xong mọi bảng phân phối.`,
          String.raw`Viết đúng khoảng nửa đóng trái $[x_i, x_{i+1})$ trong công thức hàm phân phối bậc thang của BNN rời rạc.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c2-fc1',
            question: String.raw`Định nghĩa toán học của biến ngẫu nhiên $X$ và quy ước ký hiệu?`,
            answer: String.raw`Biến ngẫu nhiên $X$ là một ánh xạ từ không gian biến cố sơ cấp $\Omega$ vào $\mathbb{R}$: $X: \Omega \to \mathbb{R},\ \omega \mapsto X(\omega)$. Chữ in hoa ($X, Y, Z$) ký hiệu biến ngẫu nhiên; chữ thường ($x, y, z$) ký hiệu giá trị của biến ngẫu nhiên.`,
            tag: 'Định nghĩa',
          },
          {
            id: 'mth00044-c2-fc2',
            question: String.raw`Nêu 5 tính chất cơ bản của hàm phân phối xác suất $F(x) = P(X \le x)$?`,
            answer: String.raw`(i) $0 \le F(x) \le 1$; (ii) không giảm; (iii) liên tục phải, có giới hạn trái tại mọi điểm; (iv) $F(-\infty)=0,\ F(+\infty)=1$; (v) $P(a < X \le b) = F(b) - F(a)$ với $a \le b$.`,
            tag: 'CDF',
          },
          {
            id: 'mth00044-c2-fc3',
            question: String.raw`Hàm xác suất (PMF) $f(x_i)$ của biến ngẫu nhiên rời rạc phải thỏa mãn 3 điều kiện gì?`,
            answer: String.raw`(i) $f(x_i) \ge 0$; (ii) $\sum_{i=1}^n f(x_i) = 1$ (hoặc $\sum_{i=1}^{+\infty} f(x_i) = 1$); (iii) $f(x_i) = P(X = x_i)$.`,
            tag: 'PMF',
          },
          {
            id: 'mth00044-c2-fc4',
            question: String.raw`Với BNN rời rạc có giá trị $x_1 < x_2 < \dots < x_n$, khoảng giá trị trên nhánh thứ $k$ của hàm phân phối $F(x)$ viết dấu bất đẳng thức như thế nào?`,
            answer: String.raw`Viết $x_k \le x < x_{k+1}$ (đóng bên trái, mở bên phải) vì $F(x) = P(X \le x)$ là hàm liên tục phải.`,
            tag: 'CDF rời rạc',
          },
          {
            id: 'mth00044-c2-fc5',
            question: String.raw`Xạ thủ có $4$ viên đạn, trúng ($p = 0.7$) hoặc hết đạn thì dừng. Vì sao $P(X = 4) = 0.3^3$ chứ không phải $0.3^3 \times 0.7$?`,
            answer: String.raw`Vì chỉ cần $3$ viên đầu đều trượt là xạ thủ chắc chắn phải bắn viên thứ $4$ rồi dừng dù viên $4$ trúng hay trượt: $P(X=4) = 0.3^3 \cdot 0.7 + 0.3^4 = 0.3^3 = 0.027$.`,
            tag: 'Bẫy thi',
          },
        ],
      },
      {
        id: 'MTH00044-c2-t2',
        title: 'Phân phối xác suất của Biến ngẫu nhiên liên tục (Hàm mật độ PDF & Hàm phân phối CDF)',
        summary:
          'Định nghĩa hàm mật độ xác suất f(x), điều kiện chuẩn hóa tích phân, mối liên hệ đạo hàm – tích phân giữa PDF và CDF, tính bất biến tại hai đầu mút và 4 bài toán mẫu kinh điển trong giáo trình.',
        keywords: [
          'biến ngẫu nhiên liên tục',
          'hàm mật độ xác suất',
          'pdf',
          'hàm phân phối xác suất',
          'cdf',
          'tích phân chuẩn hóa',
          'đạo hàm cdf',
          'xác suất trên khoảng',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Định nghĩa Hàm mật độ xác suất (Probability Density Function — PDF)',
            formula: String.raw`\begin{aligned}
\text{(i)}\quad & P(X \in I) = \int_{I} f(x)\,dx, \qquad \forall I \subset \mathbb{R} \\
\text{(ii)}\quad & \int_{-\infty}^{+\infty} f(x)\,dx = 1
\end{aligned}`,
            condition: String.raw`Hàm $f(x)$ không âm ($f(x) \ge 0,\ \forall x \in \mathbb{R}$), xác định trên $\mathbb{R}$. Ngược lại, **mọi hàm $f(x) \ge 0$ thỏa $\int_{-\infty}^{+\infty} f(x)\,dx = 1$ đều là hàm mật độ của một BNN liên tục $X$ nào đó**.`,
          },
          {
            type: 'formula',
            title: String.raw`Mối liên hệ Tích phân – Đạo hàm giữa PDF $f(x)$ và CDF $F(x)$`,
            formula: String.raw`F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt, \qquad F'(x) = \frac{dF(x)}{dx} = f(x)`,
            condition: String.raw`Công thức $F'(x) = f(x)$ đúng tại mọi điểm $f$ liên tục. Chú ý dùng biến tích phân hình thức $t$ bên trong $\int_{-\infty}^{x} f(t)\,dt$ để không trùng với cận trên $x$.`,
          },
          {
            type: 'formula',
            title: 'Tính xác suất trên khoảng của Biến ngẫu nhiên liên tục',
            formula: String.raw`\begin{aligned}
P(x_1 \le X \le x_2) &= P(x_1 < X \le x_2) = P(x_1 \le X < x_2) \\
&= P(x_1 < X < x_2) = \int_{x_1}^{x_2} f(x)\,dx = F(x_2) - F(x_1)
\end{aligned}`,
            condition: String.raw`Với mọi $x_1 \le x_2$. Hệ quả trực tiếp: tại mỗi điểm đơn lẻ $a$, xác suất bằng $0$, tức $P(X = a) = \int_a^a f(x)\,dx = 0$.`,
          },
          {
            type: 'table',
            title: 'Bảng đối chiếu nhanh công thức Rời rạc (PMF) và Liên tục (PDF)',
            headers: ['Tính chất / Phép tính', 'BNN Rời rạc', 'BNN Liên tục'],
            rows: [
              [
                'Điều kiện không âm & chuẩn hóa',
                String.raw`$f(x_i) \ge 0$ và $\sum_{i} f(x_i) = 1$`,
                String.raw`$f(x) \ge 0$ và $\int_{-\infty}^{+\infty} f(x)\,dx = 1$`,
              ],
              [
                String.raw`Xác suất tại 1 điểm $P(X = a)$`,
                String.raw`$f(a)$ (có thể $> 0$)`,
                String.raw`Luôn bằng $0$`,
              ],
              [
                String.raw`Hàm phân phối $F(x)$`,
                String.raw`$\sum_{x_i \le x} f(x_i)$ (hàm bậc thang)`,
                String.raw`$\int_{-\infty}^{x} f(t)\,dt$ (hàm liên tục trên $\mathbb{R}$)`,
              ],
              [
                String.raw`Ảnh hưởng của dấu $<$ và $\le$`,
                'Khác nhau (phải cẩn thận hai đầu mút)',
                String.raw`Như nhau, đều bằng $F(x_2) - F(x_1)$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] $f(x)$ là "mật độ" chứ KHÔNG phải xác suất!`,
              content: String.raw`[Gợi ý tư duy] Giống như mật độ khối lượng tuyến tính (kg/m) của một thanh kim loại: tại đúng một điểm toán học có độ dài bằng $0$ thì khối lượng bằng $0$, nhưng trên đoạn $[a, b]$ khối lượng là tích phân $\int_a^b \rho(x)\,dx$. Tương tự, **diện tích dưới đồ thị $f(x)$** mới là xác suất; bản thân $f(x)$ có thể lớn hơn $1$ miễn là $f(x) \ge 0$ và tổng diện tích bằng $1$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Hai chiều ngược nhau: PDF $\xrightarrow{\int}$ CDF và CDF $\xrightarrow{d/dx}$ PDF`,
              content: String.raw`[Gợi ý tư duy] Khi đề cho $f(x)$ từng khúc trên $[a, b]$, hãy chia trục $\mathbb{R}$ thành đúng $3$ miền: (1) $x < a \implies F(x)=0$; (2) $a \le x \le b \implies F(x) = \int_a^x f(t)\,dt$; (3) $x > b \implies F(x) = 1$. Sau khi tính xong $F(x)$, kiểm tra ngay tại hai biên: $F(a) = 0$ và $F(b) = 1$ — nếu khớp là tích phân đúng!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Cách thiết lập hàm phân phối $F(x)$ khi $f(x)$ khác $0$ trên đoạn $[a, b]$`,
              formula: String.raw`F(x) = \int_{-\infty}^{x} f(t)\,dt = \begin{cases} 0, & x < a \\ \int_{a}^{x} f(t)\,dt, & a \le x \le b \\ \int_{a}^{b} f(t)\,dt = 1, & x > b \end{cases}`,
              condition: String.raw`Vì $F(x)$ liên tục trên $\mathbb{R}$ nên dấu $<$ hay $\le$ ở các điểm nối biên $a, b$ cho giá trị bằng nhau ($F(a)=0,\ F(b)=1$).`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho hàm $f(x)$ chứa hằng số chưa biết ($a, c, k$) trên khoảng $[u, v]$ và yêu cầu tìm hằng số để $f(x)$ là hàm mật độ.`,
              method: String.raw`Giải phương trình $\int_u^v f(x)\,dx = 1$ để tìm hằng số, đồng thời kiểm tra lại điều kiện $f(x) \ge 0$ với mọi $x \in [u, v]$.`,
              note: String.raw`Chỉ tích phân trên miền $f(x) \neq 0$, KHÔNG tích phân công thức đó ra tận $\pm\infty$.`,
            },
            {
              signal:
                String.raw`Đề cho hàm phân phối tích lũy $F(x)$ và hỏi hàm mật độ $f(x)$ cùng xác suất $P(X \le b)$ hoặc $P(a \le X \le b)$.`,
              method: String.raw`Lấy đạo hàm từng khúc $f(x) = F'(x)$ để tìm PDF; còn xác suất tính trực tiếp bằng $F(b)$ hoặc $F(b) - F(a)$ mà KHÔNG cần tích phân lại $f(x)$.`,
              note: String.raw`Nếu $F(x)$ đã có sẵn, tính $P(X \le 200) = F(200)$ nhanh hơn và ít sai số hơn rất nhiều so với lấy tích phân $f(x)$.`,
            },
            {
              signal:
                String.raw`Đề hỏi "tìm thời điểm $x_0$ sao cho có $p\%$ thiết bị hỏng trước thời gian đó".`,
              method: String.raw`Thiết lập phương trình phân vị $P(X \le x_0) = F(x_0) = p$ (ví dụ $0.10$) rồi giải phương trình (thường lấy $\ln$ với hàm mũ) để tìm $x_0$.`,
              note: String.raw`Đọc kỹ "hỏng trước $x_0$" ($P(X \le x_0) = p$) khác với "sống sót quá $x_0$" ($P(X > x_0) = 1 - F(x_0) = p$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c2-ex5',
            title: String.raw`Ví dụ 1 (BNN liên tục): Tìm tham số $a$, tính xác suất & tìm CDF`,
            difficulty: 'basic',
            problem: String.raw`Cho hàm số:
$$f(x) = \begin{cases} a, & x \in [0, 1] \\ 0, & x \notin [0, 1] \end{cases}$$
a) Xác định $a$ để $f(x)$ là hàm mật độ của biến ngẫu nhiên liên tục $X$.
b) Tính $P\left(\frac{1}{4} \le X \le \frac{1}{2}\right)$.
c) Xác định hàm phân phối $F(x)$ của $X$.`,
            thinkingSteps: [
              String.raw`Áp dụng 2 điều kiện của hàm mật độ: $f(x) \ge 0\ (\forall x \in \mathbb{R})$ và $\int_{-\infty}^{+\infty} f(x)\,dx = 1$.`,
              String.raw`Tính $P(1/4 \le X \le 1/2)$ bằng tích phân $\int_{1/4}^{1/2} f(x)\,dx$.`,
              String.raw`Xét $3$ miền $x \le 0$, $0 < x < 1$, $x \ge 1$ để tính $F(x) = \int_{-\infty}^x f(t)\,dt$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Tìm hằng số $a$`,
                formula: String.raw`\begin{aligned}
\int_{-\infty}^{+\infty} f(x)\,dx = 1 &\iff \int_{0}^{1} a\,dx = 1 \\
&\iff a \cdot (1 - 0) = 1 \implies a = 1
\end{aligned}`,
                condition: String.raw`Với $a = 1 > 0$, ta có $f(x) \ge 0$ với mọi $x \in \mathbb{R}$, nên $f(x)$ là hàm mật độ hợp lệ.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Tính $P(1/4 \le X \le 1/2)$`,
                formula: String.raw`P\left(\frac{1}{4} \le X \le \frac{1}{2}\right) = \int_{1/4}^{1/2} 1\,dx = \frac{1}{2} - \frac{1}{4} = \frac{1}{4} = 0.25`,
              },
              {
                type: 'formula',
                title: String.raw`c) Xác định hàm phân phối $F(x)$`,
                formula: String.raw`F(x) = \int_{-\infty}^{x} f(t)\,dt = \begin{cases} 0, & x \le 0 \\ \int_{0}^{x} dt = x, & 0 < x < 1 \\ 1, & x \ge 1 \end{cases}`,
                condition: String.raw`Kiểm tra tại biên: $F(0) = 0$ và $F(1) = 1$; $F'(x) = 1 = f(x)$ trên $(0, 1)$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên viết đủ 3 nhánh cho hàm phân phối $F(x)$ (chỉ viết $F(x) = x$ mà thiếu nhánh $0$ khi $x \le 0$ và $1$ khi $x \ge 1$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex6',
            title: String.raw`Ví dụ 2 (BNN liên tục): Hàm mật độ bậc hai $f(x) = \frac{3}{8}x^2$`,
            difficulty: 'basic',
            problem: String.raw`Cho hàm số:
$$f(x) = \begin{cases} \frac{3}{8}x^2, & 0 \le x \le 2 \\ 0, & x \notin [0, 2] \end{cases}$$
a) Chứng tỏ $f(x)$ là hàm mật độ của biến ngẫu nhiên $X$.
b) Xác định hàm phân phối của $X$.
c) Tính $P\left(1 \le X \le \frac{3}{2}\right)$.`,
            thinkingSteps: [
              String.raw`Câu (a): kiểm tra $f(x) \ge 0$ với mọi $x \in \mathbb{R}$ và tính $\int_0^2 \frac{3}{8}x^2\,dx$ xem có bằng $1$ không.`,
              String.raw`Câu (b): tính $F(x) = \int_0^x \frac{3}{8}t^2\,dt$ với $0 \le x \le 2$, ngoài khoảng gán $0$ (trái) và $1$ (phải).`,
              String.raw`Câu (c): dùng trực tiếp $F(3/2) - F(1)$ từ câu (b) cho nhanh và chính xác.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Chứng tỏ $f(x)$ là hàm mật độ xác suất`,
                formula: String.raw`\begin{aligned}
f(x) &\ge 0 \quad \forall x \in \mathbb{R} \\
\int_{-\infty}^{+\infty} f(x)\,dx &= \int_{0}^{2} \frac{3}{8}x^2\,dx = \frac{3}{8}\left[\frac{x^3}{3}\right]_{0}^{2} = \frac{2^3 - 0}{8} = 1
\end{aligned}`,
                condition: String.raw`Cả hai điều kiện của hàm mật độ đều thỏa mãn.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Hàm phân phối xác suất $F(x)$`,
                formula: String.raw`F(x) = \begin{cases} 0, & x < 0 \\ \int_{0}^{x} \frac{3}{8}t^2\,dt = \frac{x^3}{8}, & 0 \le x \le 2 \\ 1, & x > 2 \end{cases}`,
                condition: String.raw`Kiểm tra biên: $F(0) = 0$ và $F(2) = \frac{8}{8} = 1$.`,
              },
              {
                type: 'formula',
                title: String.raw`c) Tính $P(1 \le X \le 3/2)$`,
                formula: String.raw`P\left(1 \le X \le \frac{3}{2}\right) = F\left(\frac{3}{2}\right) - F(1) = \frac{(3/2)^3}{8} - \frac{1^3}{8} = \frac{27}{64} - \frac{8}{64} = \frac{19}{64} = 0.296875`,
              },
            ],
            pitfalls: [
              String.raw`Lấy nhầm $(3/2)^3 / 8 = 27/16$ thay vì $27/64$ khi tính phân số lồng nhau.`,
            ],
          },
          {
            id: 'mth00044-c2-ex7',
            title: 'Ví dụ 3 (BNN liên tục): Tuổi thọ thiết bị điện tử trong máy photocopy',
            difficulty: 'medium',
            problem: String.raw`Biết tuổi thọ của một thiết bị điện tử trong máy photocopy (đơn vị: giờ) là biến ngẫu nhiên liên tục có hàm mật độ xác suất là:
$$f(x) = \begin{cases} \frac{e^{-x/1000}}{1000}, & x > 0 \\ 0, & x \le 0 \end{cases}$$
a) Xác định xác suất để một thiết bị có tuổi thọ trên $3000$ giờ.
b) Xác định xác suất để một thiết bị có tuổi thọ trong khoảng từ $1000$ đến $2000$ giờ.
c) Xác định số giờ mà có khoảng $10\%$ thiết bị hỏng trước thời gian đó.
d) Tìm hàm phân phối xác suất $F(x)$.`,
            thinkingSteps: [
              String.raw`Có thể tính hàm phân phối $F(x)$ trước (hoặc tính trực tiếp tích phân $\int_a^b \frac{1}{1000}e^{-x/1000}\,dx = \left[-e^{-x/1000}\right]_a^b$) để giải mọi câu a, b, c rất gọn.`,
              String.raw`Câu (a): $P(X > 3000) = \int_{3000}^{+\infty} f(x)\,dx = 1 - F(3000)$.`,
              String.raw`Câu (c): tìm $x_0 > 0$ sao cho $P(X < x_0) = F(x_0) = 0.10$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`d) Hàm phân phối xác suất $F(x)$ (tính tổng quát cho mọi câu)`,
                formula: String.raw`\begin{aligned}
x > 0:\quad F(x) &= \int_{0}^{x} \frac{1}{1000} e^{-t/1000}\,dt = \left[-e^{-t/1000}\right]_{0}^{x} = 1 - e^{-x/1000} \\
\implies F(x) &= \begin{cases} 0, & x \le 0 \\ 1 - e^{-x/1000}, & x > 0 \end{cases}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`a) & b) Tính xác suất tuổi thọ trên $3000$ giờ và từ $1000$ đến $2000$ giờ`,
                formula: String.raw`\begin{aligned}
P(X > 3000) &= 1 - F(3000) = e^{-3000/1000} = e^{-3} \approx 0.0498 \\
P(1000 \le X \le 2000) &= F(2000) - F(1000) = (1 - e^{-2}) - (1 - e^{-1}) = e^{-1} - e^{-2} \approx 0.2325
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`c) Tìm thời gian $x_0$ để $10\%$ thiết bị hỏng trước $x_0$`,
                formula: String.raw`\begin{aligned}
P(X < x_0) = 0.1 &\iff 1 - e^{-x_0/1000} = 0.1 \\
&\iff e^{-x_0/1000} = 0.9 \\
&\iff x_0 = -1000 \ln(0.9) \approx 105.36\ \text{(h)}
\end{aligned}`,
                condition: String.raw`Đơn vị: giờ ($105.36$ giờ).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm dấu ở nguyên hàm $\int \frac{1}{1000} e^{-t/1000}\,dt = -e^{-t/1000}$ (thiếu dấu trừ dẫn đến xác suất âm).`,
              String.raw`Ở câu (c), đặt nhầm $e^{-x_0/1000} = 0.1$ (tức $90\%$ hỏng trước $x_0$) thay vì $1 - e^{-x_0/1000} = 0.1$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex8',
            title: 'Ví dụ 4 (BNN liên tục): Thời gian hoàn thành phản ứng hóa học (từ CDF ra PDF)',
            difficulty: 'basic',
            problem: String.raw`Thời gian để hoàn thành một phản ứng hóa học (đơn vị: mili-giây) là biến ngẫu nhiên liên tục $X$ và có hàm phân phối xác suất:
$$F(x) = \begin{cases} 0, & x < 0 \\ 1 - e^{-0.01x}, & x \ge 0 \end{cases}$$
a) Xác định hàm mật độ xác suất của $X$.
b) Xác suất để phản ứng hoàn thành trong vòng $200$ mili-giây là bao nhiêu?`,
            thinkingSteps: [
              String.raw`Câu (a): áp dụng trực tiếp $f(x) = F'(x)$ trên từng khoảng $x < 0$ và $x \ge 0$.`,
              String.raw`Câu (b): "trong vòng $200$ mili-giây" nghĩa là $X \le 200$, thay thẳng $x = 200$ vào hàm $F(x)$ đề đã cho.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Đạo hàm $F(x)$ để tìm hàm mật độ $f(x)$`,
                formula: String.raw`f(x) = F'(x) = \begin{cases} 0, & x < 0 \\ 0.01 e^{-0.01x}, & x \ge 0 \end{cases}`,
                condition: String.raw`Kiểm tra: $f(x) \ge 0$ và $\int_0^{+\infty} 0.01 e^{-0.01x}\,dx = 1$.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Xác suất phản ứng hoàn thành trong vòng $200$ mili-giây`,
                formula: String.raw`P(X \le 200) = F(200) = 1 - e^{-0.01 \times 200} = 1 - e^{-2} \approx 0.8647`,
              },
            ],
            pitfalls: [
              String.raw`Quên quy tắc đạo hàm hàm hợp $(1 - e^{-0.01x})' = -(-0.01)e^{-0.01x} = +0.01 e^{-0.01x}$ (dễ quên nhân hệ số $0.01$ hoặc sai dấu).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc 2 điều kiện của PDF: $f(x) \ge 0\ (\forall x \in \mathbb{R})$ và $\int_{-\infty}^{+\infty} f(x)\,dx = 1$.`,
          String.raw`Thành thạo chuyển đổi hai chiều: $F(x) = \int_{-\infty}^x f(t)\,dt$ và $f(x) = F'(x)$.`,
          String.raw`Nhớ rõ với BNN liên tục $P(X = a) = 0$ nên $4$ dạng bất đẳng thức $(<, \le)$ trên đoạn $[x_1, x_2]$ đều bằng $F(x_2) - F(x_1)$.`,
          String.raw`Luôn viết đầy đủ các nhánh (kể cả nhánh $0$ và nhánh $1$) khi kết luận hàm $F(x)$ và $f(x)$.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c2-fc6',
            question: String.raw`Hai điều kiện cần và đủ để một hàm $f(x)$ là hàm mật độ xác suất (PDF) của một BNN liên tục?`,
            answer: String.raw`$f(x) \ge 0$ với mọi $x \in \mathbb{R}$ và $\int_{-\infty}^{+\infty} f(x)\,dx = 1$.`,
            tag: 'PDF',
          },
          {
            id: 'mth00044-c2-fc7',
            question: String.raw`Quan hệ giữa hàm phân phối $F(x)$ và hàm mật độ $f(x)$ của BNN liên tục là gì?`,
            answer: String.raw`$F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt$ và ngược lại $F'(x) = \frac{dF(x)}{dx} = f(x)$ (tại các điểm $f$ liên tục).`,
            tag: 'PDF ↔ CDF',
          },
          {
            id: 'mth00044-c2-fc8',
            question: String.raw`Giá trị hàm mật độ $f(x)$ có bắt buộc phải $\le 1$ không? Giải thích ngắn gọn.`,
            answer: String.raw`Không! $f(x)$ là mật độ xác suất chứ không phải xác suất; chỉ cần $f(x) \ge 0$ và diện tích toàn phần $\int_{-\infty}^{+\infty} f(x)\,dx = 1$. Ví dụ $f(x) = 2$ trên $[0, 0.5]$ vẫn hợp lệ.`,
            tag: 'Bản chất PDF',
          },
          {
            id: 'mth00044-c2-fc9',
            question: String.raw`Với BNN liên tục $X$, $P(x_1 \le X \le x_2)$ khác gì với $P(x_1 < X < x_2)$?`,
            answer: String.raw`Không khác gì cả! Cả $4$ dạng bất đẳng thức có hoặc không có dấu bằng tại hai đầu mút đều bằng $\int_{x_1}^{x_2} f(x)\,dx = F(x_2) - F(x_1)$ vì $P(X = x_1) = P(X = x_2) = 0$.`,
            tag: 'Xác suất khoảng',
          },
          {
            id: 'mth00044-c2-fc10',
            question: String.raw`Cho $F(x) = 1 - e^{-0.01x}$ với $x \ge 0$ và $0$ với $x < 0$. Tính nhanh $P(X \le 200)$ và $f(x)$?`,
            answer: String.raw`$P(X \le 200) = F(200) = 1 - e^{-2} \approx 0.8647$; và $f(x) = F'(x) = 0.01 e^{-0.01x}$ khi $x \ge 0$ ($0$ khi $x < 0$).`,
            tag: 'Áp dụng',
          },
        ],
      },
      {
        id: 'MTH00044-c2-t3',
        title: 'Các đặc trưng của Biến ngẫu nhiên (Kỳ vọng, Phương sai, Trung vị & Mode)',
        summary:
          'Công thức, tính chất và ý nghĩa thực tiễn của kỳ vọng E(X), phương sai Var(X), độ lệch chuẩn σ(X), trung vị Med(X) và Mode(X) cho cả BNN rời rạc lẫn liên tục, kèm toàn bộ ví dụ và 6 bài tập cuối chương.',
        keywords: [
          'kỳ vọng',
          'expectation',
          'phương sai',
          'variance',
          'độ lệch chuẩn',
          'trung vị',
          'median',
          'mode',
          'tính chất kỳ vọng',
          'tính chất phương sai',
          'bài tập biến ngẫu nhiên',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Kỳ vọng của Biến ngẫu nhiên (Expectation) — Rời rạc & Liên tục',
            formula: String.raw`\begin{aligned}
\text{Discrete:}\quad \mathbb{E}(X) &= \sum_{i=1}^{+\infty} x_i P(X = x_i) = \sum_{i=1}^{+\infty} x_i f(x_i) \\
\text{Continuous:}\quad \mathbb{E}(X) &= \int_{-\infty}^{+\infty} x f(x)\,dx
\end{aligned}`,
            condition: String.raw`Ý nghĩa: Kỳ vọng là giá trị trung bình theo xác suất của tất cả các giá trị có thể có của BNN; phản ánh **giá trị trung tâm** của phân phối xác suất.`,
          },
          {
            type: 'bullets',
            title: String.raw`Tính chất của Kỳ vọng (với $X, Y$ bất kỳ và hằng số $c \in \mathbb{R}$)`,
            items: [
              String.raw`$\mathbb{E}(c) = c$.`,
              String.raw`$\mathbb{E}(cX) = c\mathbb{E}(X)$.`,
              String.raw`$\mathbb{E}(X + Y) = \mathbb{E}(X) + \mathbb{E}(Y)$ (đúng ngay cả khi $X, Y$ **không** độc lập).`,
              String.raw`Nếu hai biến ngẫu nhiên $X$ và $Y$ **độc lập** thì $\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Phương sai (Variance) & Độ lệch chuẩn (Standard Deviation)',
            formula: String.raw`\begin{aligned}
\mathrm{Var}(X) &= \mathbb{E}\left[X - \mathbb{E}(X)\right]^2 = \mathbb{E}(X^2) - \left[\mathbb{E}(X)\right]^2 \\
\sigma(X) &= \sqrt{\mathrm{Var}(X)}
\end{aligned}`,
            condition: String.raw`Trong slide giáo trình còn ký hiệu phương sai là $\mathbb{V}ar(X)$. Đặt $\mu = \mathbb{E}(X)$: rời rạc $\mathrm{Var}(X) = \sum_x (x-\mu)^2 f(x) = \sum_x x^2 f(x) - \mu^2$; liên tục $\mathrm{Var}(X) = \int_{-\infty}^{+\infty} (x-\mu)^2 f(x)\,dx = \int_{-\infty}^{+\infty} x^2 f(x)\,dx - \mu^2$.`,
          },
          {
            type: 'bullets',
            title: 'Tính chất & Ý nghĩa thực tiễn của Phương sai (slide tr.87–93)',
            items: [
              String.raw`**(i)** $\mathrm{Var}(c) = 0$.`,
              String.raw`**(ii)** $\mathrm{Var}(cX) = c^2 \mathrm{Var}(X)$ (lưu ý bình phương hằng số $c$!).`,
              String.raw`**(iii)** $\mathrm{Var}(X + c) = \mathrm{Var}(X)$ (tịnh tiến không làm thay đổi độ phân tán).`,
              String.raw`**(iv)** Nếu $X$ và $Y$ **độc lập** thì $\mathrm{Var}(X + Y) = \mathrm{Var}(X) + \mathrm{Var}(Y)$.`,
              String.raw`**Ý nghĩa:** Phương sai là trung bình bình phương sai lệch giữa $X$ và $\mathbb{E}(X)$, phản ánh **mức độ phân tán** xung quanh giá trị trung bình. Trong công nghiệp, $\mathrm{Var}(X)$ biểu thị **độ chính xác** kích cỡ sản phẩm; trong chăn nuôi, thể hiện **mức độ tăng trưởng đồng đều** của gia súc.`,
            ],
          },
          {
            type: 'formula',
            title: 'Trung vị (Median) và Mode của Biến ngẫu nhiên',
            formula: String.raw`\begin{aligned}
\operatorname{Med}(X) = m &\iff \begin{cases} P(X \le m) \ge \frac{1}{2} \\ P(X \ge m) \ge \frac{1}{2} \end{cases} \quad \left(\text{Continuous: } P(X \le m) = P(X \ge m) = \frac{1}{2}\right) \\
\operatorname{Mode}(X) &= \begin{cases} x_i,\ p_i = P(X = x_i) = \max\{p_1, p_2, \dots\}, & X \text{ discrete} \\ x_0,\ f(x_0) = \max_{x \in \mathbb{R}} f(x), & X \text{ continuous} \end{cases}
\end{aligned}`,
            condition: String.raw`Với BNN liên tục, trung vị $m$ là điểm chia diện tích phân phối thành hai nửa bằng nhau: $F(m) = \frac{1}{2}$. Mode là giá trị mà BNN nhận được với xác suất (hoặc mật độ) lớn nhất.`,
          },
          {
            type: 'table',
            title: 'Tóm tắt 5 đặc trưng số quan trọng của Biến ngẫu nhiên',
            headers: ['Đặc trưng', 'Ký hiệu', 'Công thức rời rạc', 'Công thức liên tục'],
            rows: [
              [
                'Kỳ vọng',
                String.raw`$\mathbb{E}(X)$ hoặc $\mu$`,
                String.raw`$\sum x_i f(x_i)$`,
                String.raw`$\int_{-\infty}^{+\infty} x f(x)\,dx$`,
              ],
              [
                'Phương sai',
                String.raw`$\mathrm{Var}(X)$ / $\mathbb{V}ar(X)$`,
                String.raw`$\sum x_i^2 f(x_i) - \mu^2$`,
                String.raw`$\int_{-\infty}^{+\infty} x^2 f(x)\,dx - \mu^2$`,
              ],
              [
                'Độ lệch chuẩn',
                String.raw`$\sigma(X)$`,
                String.raw`$\sqrt{\mathrm{Var}(X)}$`,
                String.raw`$\sqrt{\mathrm{Var}(X)}$`,
              ],
              [
                'Trung vị',
                String.raw`$\operatorname{Med}(X)$`,
                String.raw`$P(X \le m) \ge \frac{1}{2},\ P(X \ge m) \ge \frac{1}{2}$`,
                String.raw`Giải $F(m) = \frac{1}{2}$`,
              ],
              [
                'Mode',
                String.raw`$\operatorname{Mode}(X)$`,
                String.raw`$\arg\max_{x_i} P(X = x_i)$`,
                String.raw`$\arg\max_{x \in \mathbb{R}} f(x)$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Kỳ vọng là "trọng tâm vật lý", Phương sai là "mô-men quán tính"',
              content: String.raw`[Gợi ý tư duy] Hãy tưởng tượng mỗi giá trị $x_i$ trên trục số có treo một quả cân nặng $f(x_i)$. **Kỳ vọng $\mathbb{E}(X)$** chính là điểm đặt gối tựa để thanh trục cân bằng! Nếu cộng thêm hằng số $c$ vào $X$, cả thanh dịch sang phải $c$ đơn vị nên trọng tâm tăng thêm $c$, nhưng khoảng cách tương đối giữa các quả cân không đổi nên $\mathrm{Var}(X+c) = \mathrm{Var}(X)$. Còn nếu nhân $X$ với $c$, mọi khoảng cách giãn ra $|c|$ lần nên bình phương sai lệch nhân lên $c^2$ lần: $\mathrm{Var}(cX) = c^2 \mathrm{Var}(X)$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Vì sao $\mathrm{Var}(X - Y) = \mathrm{Var}(X) + \mathrm{Var}(Y)$ khi $X, Y$ độc lập?`,
              content: String.raw`[Gợi ý tư duy] Đừng bị đánh lừa bởi dấu trừ! Áp dụng tính chất (ii) và (iv): $\mathrm{Var}(X - Y) = \mathrm{Var}(X + (-1)Y) = \mathrm{Var}(X) + (-1)^2 \mathrm{Var}(Y) = \mathrm{Var}(X) + \mathrm{Var}(Y)$. Sự bất định của hai biến độc lập luôn **cộng dồn**, không bao giờ triệt tiêu nhau khi lấy hiệu.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Chứng minh công thức thực hành $\mathrm{Var}(X) = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2$`,
              formula: String.raw`\begin{aligned}
\mathrm{Var}(X) &= \mathbb{E}\left[(X - \mu)^2\right] = \mathbb{E}\left[X^2 - 2\mu X + \mu^2\right] \\
&= \mathbb{E}(X^2) - 2\mu\,\mathbb{E}(X) + \mu^2 \\
&= \mathbb{E}(X^2) - 2\mu^2 + \mu^2 = \mathbb{E}(X^2) - \mu^2
\end{aligned}`,
              condition: String.raw`Ký hiệu $\mu = \mathbb{E}(X)$ là hằng số nên $\mathbb{E}(\mu^2) = \mu^2$ và $\mathbb{E}(2\mu X) = 2\mu\,\mathbb{E}(X)$.`,
            },
            {
              type: 'formula',
              title: String.raw`Kỳ vọng của hàm số $h(X)$ (áp dụng cho $\mathbb{E}(X^2)$ và Bài tập 6e)`,
              formula: String.raw`\mathbb{E}\left[h(X)\right] = \begin{cases} \sum_{i} h(x_i) f(x_i), & X \text{ discrete} \\ \int_{-\infty}^{+\infty} h(x) f(x)\,dx, & X \text{ continuous} \end{cases}`,
              condition: String.raw`Trường hợp hay dùng nhất là $h(X) = X^2$ để tính $\mathbb{E}(X^2)$ phục vụ công thức phương sai.`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho bảng phân phối có $2$ ẩn $a, b$ (một ẩn ở dòng $X$, một ẩn ở dòng $P$) và cho biết trước $\mathbb{E}(X)$.`,
              method: String.raw`Dùng $\sum p_i = 1$ để giải ngay ẩn ở dòng $P$ trước, sau đó thế vào phương trình $\sum x_i p_i = \mathbb{E}(X)$ để giải ẩn ở dòng $X$.`,
              note: String.raw`Kiểm tra lại xác suất tìm được phải nằm trong $[0, 1]$.`,
            },
            {
              signal:
                'Bài toán lợi nhuận bảo hiểm / đầu tư / nhiều công việc độc lập hỏi "trung bình lãi bao nhiêu".',
              method: String.raw`Lập biến ngẫu nhiên tiền lãi $X$ (chú ý dấu âm khi lỗ/chi trả!), lập bảng phân phối rồi tính $\mathbb{E}(X)$. Nếu gồm nhiều hạng mục $X_A, X_B$, tính riêng $\mathbb{E}(X_A), \mathbb{E}(X_B)$ rồi cộng lại bằng tính tuyến tính $\mathbb{E}(X_A + X_B) = \mathbb{E}(X_A) + \mathbb{E}(X_B)$.`,
              note: String.raw`Trong bài toán bảo hiểm, khi rủi ro xảy ra công ty vẫn đã thu phí trước nên lãi thực là (Phí $-$ Chi trả), KHÔNG phải $(-)$Chi trả!`,
            },
            {
              signal:
                String.raw`Đề cho $f(x)$ hoặc $F(x)$ của BNN liên tục và yêu cầu tính Trung vị $\operatorname{Med}(X)$ và $\operatorname{Mode}(X)$.`,
              method: String.raw`Tìm $\operatorname{Med}(X)$ bằng cách giải $F(m) = 0.5$ trên miền có xác suất dương; tìm $\operatorname{Mode}(X)$ bằng cách tìm điểm đạt giá trị lớn nhất của $f(x)$ trên miền xác định (khảo sát $f'(x)$ và kiểm tra biên).`,
              note: String.raw`Nếu $f(x)$ đơn điệu trên $[a, b]$, cực đại sẽ nằm ở một trong hai đầu mút chứ không phải nghiệm của $f'(x) = 0$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c2-ex9',
            title: 'Ví dụ Kỳ vọng BNN rời rạc: Hộp 10 viên bi có khối lượng khác nhau',
            difficulty: 'basic',
            problem: String.raw`Một hộp chứa $10$ viên bi, trong đó có $3$ viên bi đỏ nặng $10\text{ g}$, $5$ viên bi trắng nặng $50\text{ g}$ và $2$ viên bi xanh nặng $20\text{ g}$. Chọn ngẫu nhiên ra $1$ viên bi và gọi $X$ là khối lượng của viên bi đó. Tính $\mathbb{E}(X)$?`,
            thinkingSteps: [
              String.raw`Xác định các giá trị khối lượng $X \in \{10, 20, 50\}$ (gam) kèm xác suất chọn tương ứng: $3/10$, $2/10$, $5/10$.`,
              String.raw`Áp dụng công thức $\mathbb{E}(X) = \sum x_i P(X = x_i)$.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`Bảng phân phối xác suất của khối lượng $X$ (đơn vị: g)`,
                headers: [String.raw`$X$`, String.raw`$10$`, String.raw`$20$`, String.raw`$50$`],
                rows: [
                  [String.raw`$P$`, String.raw`$0.3$`, String.raw`$0.2$`, String.raw`$0.5$`],
                ],
              },
              {
                type: 'formula',
                title: String.raw`Tính kỳ vọng $\mathbb{E}(X)$`,
                formula: String.raw`\mathbb{E}(X) = 10 \times 0.3 + 20 \times 0.2 + 50 \times 0.5 = 3 + 4 + 25 = 32\ (\text{g})`,
              },
            ],
            pitfalls: [
              String.raw`Tính trung bình cộng giản đơn $(10 + 20 + 50)/3 = 26.67\text{ g}$ mà bỏ qua trọng số số lượng từng loại bi.`,
            ],
          },
          {
            id: 'mth00044-c2-ex10',
            title: String.raw`Ví dụ Kỳ vọng BNN liên tục: $f(x) = 2x$ trên $[0, 1]$`,
            difficulty: 'basic',
            problem: String.raw`Cho $X$ là một biến ngẫu nhiên liên tục có hàm mật độ:
$$f(x) = \begin{cases} 2x, & x \in [0, 1] \\ 0, & x \notin [0, 1] \end{cases}$$
Tính kỳ vọng của $X$.`,
            thinkingSteps: [
              String.raw`Kiểm tra nhanh tính hợp lệ: $\int_0^1 2x\,dx = [x^2]_0^1 = 1$.`,
              String.raw`Áp dụng $\mathbb{E}(X) = \int_{-\infty}^{+\infty} x f(x)\,dx = \int_0^1 x \cdot 2x\,dx$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính tích phân kỳ vọng',
                formula: String.raw`\mathbb{E}(X) = \int_{0}^{1} x \cdot (2x)\,dx = \int_{0}^{1} 2x^2\,dx = \left[\frac{2x^3}{3}\right]_{0}^{1} = \frac{2}{3} \approx 0.6667`,
              },
            ],
            pitfalls: [
              String.raw`Quên nhân thêm $x$ vào trước $f(x)$ (ra kết quả $1$ thay vì $2/3$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex11',
            title: String.raw`Ví dụ Kỳ vọng hàm mật độ mũ dịch chuyển: $f(x) = 20 e^{-20(x - 12.5)}$`,
            difficulty: 'medium',
            problem: String.raw`Cho biến ngẫu nhiên $X$ có hàm mật độ xác suất:
$$f(x) = \begin{cases} 20 e^{-20(x - 12.5)}, & x \ge 12.5 \\ 0, & x < 12.5 \end{cases}$$
a) Tính $P(X > 12.6)$.
b) Tính kỳ vọng của $X$.`,
            thinkingSteps: [
              String.raw`Câu (a): tính $P(X > 12.6) = \int_{12.6}^{+\infty} 20 e^{-20(x - 12.5)}\,dx$ bằng phép đổi biến $u = 20(x - 12.5)$.`,
              String.raw`Câu (b): đặt $t = x - 12.5 \ge 0$ để tách $\mathbb{E}(X) = \int_{12.5}^{+\infty} x f(x)\,dx = 12.5 + \int_0^{+\infty} t \cdot 20 e^{-20t}\,dt$, sau đó dùng tích phân từng phần (hoặc nhận diện $Y = X - 12.5 \sim \exp(20)$ có kỳ vọng $1/20 = 0.05$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Tính $P(X > 12.6)$`,
                formula: String.raw`\begin{aligned}
P(X > 12.6) &= \int_{12.6}^{+\infty} 20 e^{-20(x - 12.5)}\,dx \\
&= \left[-e^{-20(x - 12.5)}\right]_{12.6}^{+\infty} = 0 - \left(-e^{-20(0.1)}\right) = e^{-2} \approx 0.1353
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`b) Tính kỳ vọng $\mathbb{E}(X)$ bằng phép đổi biến $t = x - 12.5$`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= \int_{12.5}^{+\infty} x \cdot 20 e^{-20(x - 12.5)}\,dx = \int_{0}^{+\infty} (t + 12.5) \cdot 20 e^{-20t}\,dt \\
&= \int_{0}^{+\infty} t \cdot 20 e^{-20t}\,dt + 12.5 \int_{0}^{+\infty} 20 e^{-20t}\,dt \\
&= \left[-t e^{-20t} - \frac{1}{20}e^{-20t}\right]_{0}^{+\infty} + 12.5 \cdot 1 = \frac{1}{20} + 12.5 = 12.55
\end{aligned}`,
                condition: String.raw`Kiểm tra trực quan: $X \ge 12.5$ nên $\mathbb{E}(X) = 12.55 > 12.5$ hoàn toàn hợp lý.`,
              },
            ],
            pitfalls: [
              String.raw`Lấy nhầm cận dưới tích phân từ $0$ thay vì từ $12.5$.`,
              String.raw`Khi đổi biến $t = x - 12.5$, quên thay $x = t + 12.5$ dẫn đến thiếu hằng số $+12.5$ trong kỳ vọng.`,
            ],
          },
          {
            id: 'mth00044-c2-ex12',
            title: String.raw`Ví dụ Phương sai BNN rời rạc: Tính $\mathbb{E}(X)$ và $\mathrm{Var}(X)$ từ bảng phân phối`,
            difficulty: 'basic',
            problem: String.raw`Cho $X$ là biến ngẫu nhiên rời rạc với bảng phân phối xác suất:
- $X = 1$ với $P = 0.3$
- $X = 2$ với $P = 0.4$
- $X = 3$ với $P = 0.3$

Tính $\mathbb{E}(X)$ và $\mathrm{Var}(X)$?`,
            thinkingSteps: [
              String.raw`Tính $\mathbb{E}(X) = \sum x_i p_i$.`,
              String.raw`Lập dòng $X^2 \in \{1, 4, 9\}$ giữ nguyên xác suất tương ứng $\{0.3, 0.4, 0.3\}$ để tính $\mathbb{E}(X^2)$.`,
              String.raw`Áp dụng $\mathrm{Var}(X) = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2$.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`Bảng phân phối của $X$ và $X^2$`,
                headers: [String.raw`Biến`, String.raw`Giá trị 1`, String.raw`Giá trị 2`, String.raw`Giá trị 3`],
                rows: [
                  [String.raw`$X$`, String.raw`$1$`, String.raw`$2$`, String.raw`$3$`],
                  [String.raw`$X^2$`, String.raw`$1$`, String.raw`$4$`, String.raw`$9$`],
                  [String.raw`$P$`, String.raw`$0.3$`, String.raw`$0.4$`, String.raw`$0.3$`],
                ],
              },
              {
                type: 'formula',
                title: String.raw`Tính $\mathbb{E}(X)$, $\mathbb{E}(X^2)$ và $\mathrm{Var}(X)$`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= 1(0.3) + 2(0.4) + 3(0.3) = 0.3 + 0.8 + 0.9 = 2 \\
\mathbb{E}(X^2) &= 1(0.3) + 4(0.4) + 9(0.3) = 0.3 + 1.6 + 2.7 = 4.6 \\
\mathrm{Var}(X) &= \mathbb{E}(X^2) - [\mathbb{E}(X)]^2 = 4.6 - 2^2 = 0.6
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Bình phương nhầm cả xác suất $P$ (tính $1^2(0.3)^2 + \dots$) khi lập bảng cho $X^2$ — xác suất $P$ phải giữ nguyên!`,
            ],
          },
          {
            id: 'mth00044-c2-ex13',
            title: String.raw`Bài tập 1 (cuối chương BNN): Tìm $a, b$ trong bảng phân phối & tìm $F(x)$`,
            difficulty: 'basic',
            problem: String.raw`Cho biến ngẫu nhiên rời rạc $X$ có bảng phân phối xác suất:
- $X$: $a,\ 0.1,\ 0.3,\ 0.4,\ 2$
- $P$: $0.3,\ 0.2,\ 0.2,\ b,\ 0.1$

a) Xác định $a, b$ biết $\mathbb{E}(X) = 0.3$.
b) Tìm hàm phân phối xác suất của $X$.`,
            thinkingSteps: [
              String.raw`Dùng điều kiện tổng xác suất $\sum p_i = 1$ để tìm $b$ trước.`,
              String.raw`Thay $b$ vừa tìm vào phương trình $\mathbb{E}(X) = \sum x_i p_i = 0.3$ để giải $a$.`,
              String.raw`Kiểm tra thứ tự tăng dần các giá trị $x_i$ rồi cộng dồn xác suất để viết $F(x)$ trên $6$ khoảng.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Giải tìm $b$ và $a$`,
                formula: String.raw`\begin{aligned}
\sum P(X = x_i) = 1 &\iff 0.3 + 0.2 + 0.2 + b + 0.1 = 1 \implies b = 0.2 \\
\mathbb{E}(X) = 0.3 &\iff 0.3a + 0.1(0.2) + 0.3(0.2) + 0.4(0.2) + 2(0.1) = 0.3 \\
&\iff 0.3a + 0.02 + 0.06 + 0.08 + 0.20 = 0.3 \\
&\iff 0.3a + 0.36 = 0.3 \iff 0.3a = -0.06 \implies a = -0.2
\end{aligned}`,
                condition: String.raw`Giá trị $a = -0.2$ (âm là hoàn toàn hợp lệ vì $a$ là giá trị của $X$, không phải xác suất!) và thỏa $-0.2 < 0.1 < 0.3 < 0.4 < 2$.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Hàm phân phối xác suất $F(x)$`,
                formula: String.raw`F(x) = P(X \le x) = \begin{cases} 0, & x < -0.2 \\ 0.3, & -0.2 \le x < 0.1 \\ 0.5, & 0.1 \le x < 0.3 \\ 0.7, & 0.3 \le x < 0.4 \\ 0.9, & 0.4 \le x < 2 \\ 1, & x \ge 2 \end{cases}`,
              },
            ],
            pitfalls: [
              String.raw`Hoang mang khi ra $a = -0.2 < 0$: chỉ có **xác suất** $p_i$ mới bắt buộc không âm, còn giá trị $x_i$ của biến ngẫu nhiên có thể là bất kỳ số thực nào.`,
            ],
          },
          {
            id: 'mth00044-c2-ex14',
            title: 'Bài tập 2 (cuối chương BNN): Lãi trung bình của công ty bảo hiểm sinh mạng',
            difficulty: 'basic',
            problem: String.raw`Theo thống kê, một người Mỹ $25$ tuổi sẽ sống thêm trên $1$ năm với xác suất là $0.992$ và xác suất người đó chết trong vòng $1$ năm tới là $0.008$. Một công ty bảo hiểm A đề nghị người đó bảo hiểm sinh mạng cho $1$ năm với số tiền chi trả là $10{,}000\text{ USD}$, phí bảo hiểm là $100\text{ USD}$. Hỏi trung bình công ty A lãi bao nhiêu khi bán bảo hiểm cho người đó?`,
            thinkingSteps: [
              String.raw`Gọi $X$ (USD) là số tiền lãi của công ty A từ hợp đồng bảo hiểm $1$ năm này.`,
              String.raw`Nếu người đó sống thêm trên $1$ năm (xác suất $0.992$): công ty giữ trọn phí bảo hiểm nên $X = +100$.`,
              String.raw`Nếu người đó chết trong vòng $1$ năm (xác suất $0.008$): công ty đã thu phí $100$ nhưng phải chi trả $10{,}000$, nên $X = 100 - 10{,}000 = -9{,}900$.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`Bảng phân phối xác suất của tiền lãi $X$ (đơn vị: USD)`,
                headers: [String.raw`$X$`, String.raw`$100$`, String.raw`$-9{,}900$`],
                rows: [
                  [String.raw`$P$`, String.raw`$0.992$`, String.raw`$0.008$`],
                ],
              },
              {
                type: 'formula',
                title: String.raw`Tính lãi trung bình $\mathbb{E}(X)$`,
                formula: String.raw`\mathbb{E}(X) = 100 \times 0.992 + (-9900) \times 0.008 = 99.2 - 79.2 = 20\ (\text{USD})`,
                condition: String.raw`Cách viết tương đương: $\mathbb{E}(X) =$ Phí thu $-$ $\mathbb{E}(\text{Payout}) = 100 - 10000 \times 0.008 = 20\text{ USD}$.`,
              },
            ],
            pitfalls: [
              String.raw`Đặt nhầm $X = -10{,}000$ khi người đó chết (quên trừ lại $100\text{ USD}$ phí bảo hiểm khách hàng đã đóng trước!), dẫn đến kết quả sai $99.2 - 80 = 19.2\text{ USD}$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex15',
            title: 'Bài tập 3 (cuối chương BNN): Thu nhập trung bình của người thợ chép 2 bức tranh',
            difficulty: 'medium',
            problem: String.raw`Người thợ chép tranh mỗi tuần chép hai bức tranh độc lập A và B với xác suất hỏng tương ứng là $0.03$ và $0.05$. Biết rằng nếu thành công thì người thợ sẽ kiếm lời từ bức tranh A là $1.3$ triệu đồng và B là $0.9$ triệu đồng, nhưng nếu hỏng thì bị lỗ do bức tranh A là $0.8$ triệu đồng và do B là $0.6$ triệu đồng. Hỏi trung bình người thợ kiếm được bao nhiêu tiền chép tranh mỗi tuần?`,
            thinkingSteps: [
              String.raw`Gọi $X_A$ và $X_B$ (triệu đồng) lần lượt là tiền kiếm được từ bức tranh A và B; tổng thu nhập mỗi tuần là $T = X_A + X_B$.`,
              String.raw`Dùng tính chất tuyến tính $\mathbb{E}(T) = \mathbb{E}(X_A) + \mathbb{E}(X_B)$ để tính cực nhanh mà không cần liệt kê bảng $4$ trường hợp phức tạp.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`Bảng phân phối của $X_A$ và $X_B$ (triệu đồng)`,
                headers: ['Bức tranh', 'Thành công (lời)', 'Hỏng (lỗ)'],
                rows: [
                  ['Tranh A ($X_A$)', String.raw`$+1.3$ ($p = 0.97$)`, String.raw`$-0.8$ ($p = 0.03$)`],
                  ['Tranh B ($X_B$)', String.raw`$+0.9$ ($p = 0.95$)`, String.raw`$-0.6$ ($p = 0.05$)`],
                ],
              },
              {
                type: 'formula',
                title: String.raw`Tính $\mathbb{E}(X_A)$, $\mathbb{E}(X_B)$ và tổng thu nhập trung bình $\mathbb{E}(T)$`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(X_A) &= 1.3 \times 0.97 + (-0.8) \times 0.03 = 1.261 - 0.024 = 1.237 \\
\mathbb{E}(X_B) &= 0.9 \times 0.95 + (-0.6) \times 0.05 = 0.855 - 0.030 = 0.825 \\
\mathbb{E}(T) &= \mathbb{E}(X_A + X_B) = \mathbb{E}(X_A) + \mathbb{E}(X_B) = 1.237 + 0.825 = 2.062
\end{aligned}`,
                condition: String.raw`Đơn vị: triệu đồng. Trung bình mỗi tuần người thợ kiếm được $2.062$ triệu đồng.`,
              },
            ],
            pitfalls: [
              String.raw`Quên đặt dấu âm trước tiền lỗ ($-0.8$ và $-0.6$), hoặc dùng nhầm $0.03$ cho thành công và $0.97$ cho hỏng.`,
            ],
          },
          {
            id: 'mth00044-c2-ex16',
            title: String.raw`Bài tập 4 (cuối chương BNN): Tuổi thọ người dân từ hàm phân phối $F(x) = 1 - e^{-\lambda x}$`,
            difficulty: 'medium',
            problem: String.raw`Tuổi thọ $X$ (năm) của người dân ở một địa phương là biến ngẫu nhiên có hàm phân phối xác suất như sau:
$$F(x) = \begin{cases} 1 - e^{-\lambda x}, & \text{khi } x > 0 \\ 0, & \text{khi } x \le 0 \end{cases}$$
với $\lambda = 0.013$. Tính:
a) Tỷ lệ người dân thọ từ $60$ đến $70$ tuổi.
b) Hàm mật độ của $X$.
c) Tuổi thọ trung bình và $\mathrm{Var}(X)$.`,
            thinkingSteps: [
              String.raw`Câu (a): tỷ lệ người dân thọ từ $60$ đến $70$ tuổi là $P(60 \le X \le 70) = F(70) - F(60)$.`,
              String.raw`Câu (b): lấy đạo hàm $f(x) = F'(x)$.`,
              String.raw`Câu (c): tính $\mathbb{E}(X) = \int_0^{+\infty} x \lambda e^{-\lambda x}\,dx = \frac{1}{\lambda}$ và $\mathbb{E}(X^2) = \int_0^{+\infty} x^2 \lambda e^{-\lambda x}\,dx = \frac{2}{\lambda^2}$ bằng tích phân từng phần (hoặc nhận diện phân phối Mũ $X \sim \exp(\lambda)$), suy ra $\mathrm{Var}(X) = \frac{1}{\lambda^2}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Tỷ lệ người dân thọ từ $60$ đến $70$ tuổi`,
                formula: String.raw`\begin{aligned}
P(60 \le X \le 70) &= F(70) - F(60) = \left(1 - e^{-0.013 \times 70}\right) - \left(1 - e^{-0.013 \times 60}\right) \\
&= e^{-0.78} - e^{-0.91} \approx 0.4584 - 0.4025 = 0.0559 \quad (5.59\%)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`b) Hàm mật độ xác suất $f(x)$`,
                formula: String.raw`f(x) = F'(x) = \begin{cases} 0.013 e^{-0.013x}, & \text{khi } x > 0 \\ 0, & \text{khi } x \le 0 \end{cases}`,
              },
              {
                type: 'formula',
                title: String.raw`c) Tuổi thọ trung bình $\mathbb{E}(X)$ và phương sai $\mathrm{Var}(X)$`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= \int_{0}^{+\infty} x \lambda e^{-\lambda x}\,dx = \frac{1}{\lambda} = \frac{1}{0.013} = \frac{1000}{13} \approx 76.9231 \\
\mathbb{E}(X^2) &= \int_{0}^{+\infty} x^2 \lambda e^{-\lambda x}\,dx = \frac{2}{\lambda^2} \\
\mathrm{Var}(X) &= \mathbb{E}(X^2) - \left[\mathbb{E}(X)\right]^2 = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2} = \frac{1}{(0.013)^2} \approx 5917.1598
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Đảo dấu phép trừ thành $e^{-0.91} - e^{-0.78} < 0$ khi bỏ ngoặc $(1 - e^{-0.91}) - (1 - e^{-0.78})$.`,
              String.raw`Lấy nhầm $\mathbb{E}(X) = \lambda = 0.013$ thay vì $1/\lambda$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex17',
            title: 'Bài tập 5 (cuối chương BNN): Tuổi thọ bộ phận dây chuyền sản xuất',
            difficulty: 'hard',
            problem: String.raw`Tuổi thọ $X$ (tháng) của một bộ phận trong một dây chuyền sản xuất là biến ngẫu nhiên liên tục có hàm mật độ:
$$f(x) = \begin{cases} \frac{25}{2}(x + 10)^{-2}, & \text{khi } x \in (0, 40) \\ 0, & \text{khi } x \notin (0, 40) \end{cases}$$
Tính:
a) Xác suất tuổi thọ của bộ phận này nhỏ hơn $6$ tháng.
b) Tuổi thọ trung bình của bộ phận này.
c) Hàm phân phối xác suất của $X$.`,
            thinkingSteps: [
              String.raw`Kiểm tra nhanh chuẩn hóa: $\int_0^{40} \frac{25}{2}(x+10)^{-2}\,dx = \frac{25}{2}\left[-\frac{1}{x+10}\right]_0^{40} = \frac{25}{2}\left(\frac{1}{10} - \frac{1}{50}\right) = 1$.`,
              String.raw`Câu (a) & (c): nguyên hàm của $(t+10)^{-2}$ là $-\frac{1}{t+10}$.`,
              String.raw`Câu (b): để tính $\int_0^{40} \frac{x}{(x+10)^2}\,dx$, tách tử số $x = (x + 10) - 10$ thành $\frac{1}{x+10} - \frac{10}{(x+10)^2}$ rất gọn!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Xác suất tuổi thọ nhỏ hơn $6$ tháng`,
                formula: String.raw`P(X < 6) = \int_{0}^{6} \frac{25}{2}(x + 10)^{-2}\,dx = \frac{25}{2}\left[-\frac{1}{x + 10}\right]_{0}^{6} = \frac{25}{2}\left(\frac{1}{10} - \frac{1}{16}\right) = \frac{25}{2} \cdot \frac{3}{80} = \frac{15}{32} = 0.46875`,
              },
              {
                type: 'formula',
                title: String.raw`b) Tuổi thọ trung bình $\mathbb{E}(X)$`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= \int_{0}^{40} \frac{25}{2} \cdot \frac{x}{(x + 10)^2}\,dx = \frac{25}{2}\int_{0}^{40} \left(\frac{1}{x + 10} - \frac{10}{(x + 10)^2}\right)dx \\
&= \frac{25}{2}\left[\ln(x + 10) + \frac{10}{x + 10}\right]_{0}^{40} \\
&= \frac{25}{2}\left[\left(\ln 50 + \frac{10}{50}\right) - \left(\ln 10 + \frac{10}{10}\right)\right] \\
&= \frac{25}{2}\left(\ln 5 - \frac{4}{5}\right) = 12.5 \ln 5 - 10 \approx 10.1180
\end{aligned}`,
                condition: String.raw`Đơn vị: tháng (tuổi thọ trung bình xấp xỉ $10.1180$ tháng).`,
              },
              {
                type: 'formula',
                title: String.raw`c) Hàm phân phối xác suất $F(x)$`,
                formula: String.raw`\begin{aligned}
x \in (0, 40):\quad F(x) &= \int_{0}^{x} \frac{25}{2}(t + 10)^{-2}\,dt = \frac{25}{2}\left(\frac{1}{10} - \frac{1}{x + 10}\right) = \frac{5x}{4(x + 10)} \\
\implies F(x) &= \begin{cases} 0, & x \le 0 \\ \frac{5x}{4(x + 10)}, & 0 < x < 40 \\ 1, & x \ge 40 \end{cases}
\end{aligned}`,
                condition: String.raw`Kiểm tra biên & câu (a): $F(0)=0$, $F(40)=\frac{200}{200}=1$, $F(6)=\frac{30}{64}=\frac{15}{32}$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên cận dưới $x = 0$ khi tính $\left[\ln(x+10) + \frac{10}{x+10}\right]_0^{40}$ (tại $x=0$, biểu thức bằng $\ln 10 + 1$, KHÔNG phải $0$!).`,
            ],
          },
          {
            id: 'mth00044-c2-ex18',
            title: 'Bài tập 6 (cuối chương BNN): Bài toán tổng hợp 6 yêu cầu (CDF, PDF, Med, E, Var, Mode)',
            difficulty: 'medium',
            problem: String.raw`Cho $X$ là biến ngẫu nhiên có hàm phân phối tích lũy như sau:
$$F(x) = \begin{cases} 0, & \text{khi } x < 0 \\ \frac{x^2}{4}, & \text{khi } 0 \le x < 2 \\ 1, & \text{khi } x \ge 2 \end{cases}$$
a) Tính $P(X \le 1)$, $P(0.5 \le X \le 1)$ và $P(X \ge 1.5)$.
b) Tìm hàm mật độ xác suất của biến ngẫu nhiên $X$.
c) Tìm giá trị trung vị của $X$.
d) Tính $\mathbb{E}(X)$ và $\mathrm{Var}(X)$.
e) Tính giá trị kỳ vọng của biến ngẫu nhiên $h(X) = X^2$.
f) Tính $\operatorname{Mode}(X)$.`,
            thinkingSteps: [
              String.raw`Câu (a): dùng trực tiếp công thức $F(x)$ đã cho, nhớ $P(X \ge 1.5) = 1 - F(1.5)$.`,
              String.raw`Câu (b): đạo hàm $f(x) = F'(x) = \frac{x}{2}$ trên $[0, 2]$ (và $0$ ngoài khoảng).`,
              String.raw`Câu (c): giải $F(m) = \frac{1}{2}$ với $m \in [0, 2]$.`,
              String.raw`Câu (d) & (e): tính $\mathbb{E}(X) = \int_0^2 x \cdot \frac{x}{2}\,dx$ và $\mathbb{E}(X^2) = \int_0^2 x^2 \cdot \frac{x}{2}\,dx$, rồi suy ra $\mathrm{Var}(X) = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2$.`,
              String.raw`Câu (f): $f(x) = \frac{x}{2}$ là hàm bậc nhất tăng ngặt trên $[0, 2]$, nên đạt cực đại tại biên phải $x = 2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Tính các xác suất từ hàm phân phối $F(x)$`,
                formula: String.raw`\begin{aligned}
P(X \le 1) &= F(1) = \frac{1^2}{4} = \frac{1}{4} = 0.25 \\
P(0.5 \le X \le 1) &= F(1) - F(0.5) = \frac{1}{4} - \frac{0.25}{4} = \frac{3}{16} = 0.1875 \\
P(X \ge 1.5) &= 1 - F(1.5) = 1 - \frac{2.25}{4} = 1 - \frac{9}{16} = \frac{7}{16} = 0.4375
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`b) & c) Hàm mật độ $f(x)$ và Trung vị $\operatorname{Med}(X)$`,
                formula: String.raw`\begin{aligned}
f(x) &= F'(x) = \begin{cases} \frac{x}{2}, & 0 \le x \le 2 \\ 0, & x \notin [0, 2] \end{cases} \\
F(m) = \frac{1}{2} &\iff \frac{m^2}{4} = \frac{1}{2} \iff m^2 = 2 \implies \operatorname{Med}(X) = \sqrt{2} \approx 1.4142 \quad (m \in [0, 2])
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`d), e) & f) Kỳ vọng $\mathbb{E}(X)$, $\mathbb{E}[h(X)] = \mathbb{E}(X^2)$, Phương sai $\mathrm{Var}(X)$ và Mode`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= \int_{0}^{2} x \cdot \frac{x}{2}\,dx = \left[\frac{x^3}{6}\right]_{0}^{2} = \frac{8}{6} = \frac{4}{3} \approx 1.3333 \\
\mathbb{E}\left[h(X)\right] &= \mathbb{E}(X^2) = \int_{0}^{2} x^2 \cdot \frac{x}{2}\,dx = \left[\frac{x^4}{8}\right]_{0}^{2} = \frac{16}{8} = 2 \\
\mathrm{Var}(X) &= \mathbb{E}(X^2) - \left[\mathbb{E}(X)\right]^2 = 2 - \left(\frac{4}{3}\right)^2 = 2 - \frac{16}{9} = \frac{2}{9} \approx 0.2222 \\
\operatorname{Mode}(X) &= 2 \quad \left(\max_{x \in [0, 2]} f(x) = f(2) = 1\right)
\end{aligned}`,
                condition: String.raw`Lưu ý tinh tế về Mode: với BNN liên tục, xác suất tại điểm biên $x = 2$ bằng $0$ nên có thể định nghĩa $f(x) = x/2$ trên đoạn đóng $[0, 2]$, khi đó $\operatorname{Mode}(X) = 2$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (c), chọn cả nghiệm âm $m = -\sqrt{2}$ dù miền hỗ trợ là $[0, 2]$.`,
              String.raw`Ở câu (f), đi giải phương trình $f'(x) = 0 \implies \frac{1}{2} = 0$ (vô nghiệm) rồi kết luận vội là "không có Mode" thay vì xét giá trị lớn nhất của $f(x)$ trên đoạn $[0, 2]$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc công thức $\mathbb{E}(X)$, $\mathrm{Var}(X) = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2$ và $\sigma(X) = \sqrt{\mathrm{Var}(X)}$ cho cả rời rạc và liên tục.`,
          String.raw`Ghi nhớ 4 tính chất của kỳ vọng và 4 tính chất của phương sai (đặc biệt $\mathrm{Var}(cX) = c^2 \mathrm{Var}(X)$ và $\mathrm{Var}(X+c) = \mathrm{Var}(X)$).`,
          String.raw`Biết tìm $\operatorname{Med}(X)$ bằng $F(m) = 1/2$ (liên tục) và tìm $\operatorname{Mode}(X)$ bằng $\max p_i$ hoặc $\max f(x)$.`,
          String.raw`Kiểm tra luôn $\mathrm{Var}(X) \ge 0$ sau khi tính xong.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c2-fc11',
            question: String.raw`Công thức tính nhanh phương sai $\mathrm{Var}(X)$ và độ lệch chuẩn $\sigma(X)$?`,
            answer: String.raw`$\mathrm{Var}(X) = \mathbb{E}[X - \mathbb{E}(X)]^2 = \mathbb{E}(X^2) - [\mathbb{E}(X)]^2 \ge 0$, và $\sigma(X) = \sqrt{\mathrm{Var}(X)}$.`,
            tag: 'Phương sai',
          },
          {
            id: 'mth00044-c2-fc12',
            question: String.raw`Cho hằng số $c \in \mathbb{R}$ và $X, Y$ độc lập. So sánh $\mathbb{E}(cX + b)$ và $\mathrm{Var}(cX + b)$, $\mathrm{Var}(X \pm Y)$?`,
            answer: String.raw`$\mathbb{E}(cX + b) = c\mathbb{E}(X) + b$; $\mathrm{Var}(cX + b) = c^2 \mathrm{Var}(X)$; và khi $X, Y$ độc lập: $\mathrm{Var}(X + Y) = \mathrm{Var}(X - Y) = \mathrm{Var}(X) + \mathrm{Var}(Y)$.`,
            tag: 'Tính chất',
          },
          {
            id: 'mth00044-c2-fc13',
            question: String.raw`Tính chất $\mathbb{E}(X + Y) = \mathbb{E}(X) + \mathbb{E}(Y)$ có cần điều kiện $X, Y$ độc lập không? Còn $\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)$ thì sao?`,
            answer: String.raw`$\mathbb{E}(X + Y) = \mathbb{E}(X) + \mathbb{E}(Y)$ đúng với **mọi** $X, Y$ bất kỳ (không cần độc lập). Ngược lại, $\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)$ cần điều kiện $X$ và $Y$ **độc lập**.`,
            tag: 'Kỳ vọng',
          },
          {
            id: 'mth00044-c2-fc14',
            question: String.raw`Định nghĩa Trung vị $\operatorname{Med}(X)$ tổng quát và trường hợp BNN liên tục?`,
            answer: String.raw`Tổng quát: $m$ thỏa $P(X \le m) \ge \frac{1}{2}$ và $P(X \ge m) \ge \frac{1}{2}$. Với BNN liên tục: $P(X \le m) = P(X \ge m) = \frac{1}{2}$, tức giải $F(m) = \frac{1}{2}$.`,
            tag: 'Trung vị',
          },
          {
            id: 'mth00044-c2-fc15',
            question: String.raw`Định nghĩa $\operatorname{Mode}(X)$ cho BNN rời rạc và BNN liên tục?`,
            answer: String.raw`Rời rạc: giá trị $x_i$ có xác suất $p_i = P(X = x_i)$ lớn nhất. Liên tục: giá trị $x_0$ làm hàm mật độ $f(x)$ đạt cực đại toàn cục $f(x_0) = \max_{x \in \mathbb{R}} f(x)$.`,
            tag: 'Mode',
          },
          {
            id: 'mth00044-c2-fc16',
            question: String.raw`Ý nghĩa thực tiễn của Kỳ vọng và Phương sai (theo giáo trình HCMUS)?`,
            answer: String.raw`Kỳ vọng phản ánh **giá trị trung tâm** của phân phối. Phương sai phản ánh **mức độ phân tán** quanh trung bình (trong công nghiệp biểu thị độ chính xác kích cỡ sản phẩm; trong chăn nuôi biểu thị độ tăng trưởng đồng đều).`,
            tag: 'Ý nghĩa',
          },
        ],
      },
    ],
  },
  {
    id: 'MTH00044-c2-pp',
    number: 2,
    title: 'Các phân phối xác suất thường dùng',
    topics: [
      {
        id: 'MTH00044-c2-t4',
        title: 'Các phân phối rời rạc thường dùng (Bernoulli, Nhị thức & Poisson)',
        summary:
          'Phân phối Bernoulli B(1, p), phân phối Nhị thức B(n, p), phân phối Poisson P(λ), ý nghĩa thực tế, dẫn xuất từ bảng tần số giao thông và định lý xấp xỉ Nhị thức bằng Poisson.',
        keywords: [
          'phân phối bernoulli',
          'phép thử bernoulli',
          'phân phối nhị thức',
          'binomial',
          'phân phối poisson',
          'xấp xỉ poisson',
          'b(n, p)',
          'p(lambda)',
          'đếm sự kiện',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: String.raw`1. Phân phối Bernoulli — $X \sim B(1, p)$`,
            formula: String.raw`\begin{aligned}
P(A) &= P(X = 1) = p, \qquad P(\overline{A}) = P(X = 0) = 1 - p = q \\
\mathbb{E}(X) &= p, \qquad \mathrm{Var}(X) = pq
\end{aligned}`,
            condition: String.raw`Tham số $0 < p < 1$, $q = 1 - p$. Thực hiện $1$ phép thử chỉ có 2 kết quả: biến cố $A$ xảy ra (thành công $\to X=1$) hoặc không xảy ra (thất bại $\to X=0$).`,
          },
          {
            type: 'bullets',
            title: 'Ví dụ nhận diện phép thử & dãy phép thử Bernoulli (slide tr.4–12)',
            items: [
              String.raw`**1 phép thử Bernoulli:** Tung 1 đồng xu ($X=1$ sấp, $X=0$ ngửa); kiểm tra 1 sản phẩm ($X=1$ tốt, $X=0$ kém); trả lời ngẫu nhiên 1 câu trắc nghiệm ($X=0$ đúng, $X=1$ sai); mua 1 vé số ($X=0$ trúng, $X=1$ không trúng).`,
              String.raw`**Dãy $n$ phép thử Bernoulli độc lập (cùng xác suất $p$):** Gieo 1 đồng xu $5$ lần $\to$ $5$ phép thử Bernoulli; 1 người bắn lần lượt $7$ viên đạn vào mục tiêu $\to$ $7$ phép thử Bernoulli.`,
              String.raw`**Lưu ý tinh tế:** Nếu $7$ người bắn, mỗi người $1$ viên đạn thì nhìn chung **không phải** dãy phép thử Bernoulli (do xác suất trúng khác nhau giữa từng người); tuy nhiên nếu biết khả năng bắn trúng của cả $7$ người là **như nhau** (và độc lập) thì đó lại là $7$ phép thử Bernoulli.`,
            ],
          },
          {
            type: 'formula',
            title: String.raw`2. Phân phối Nhị thức (Binomial) — $X \sim B(n, p)$`,
            formula: String.raw`\begin{aligned}
P(X = k) &= C_n^k p^k q^{n-k}, \qquad k \in S = \{0, 1, \dots, n\} \\
\mathbb{E}(X) &= np, \qquad \mathrm{Var}(X) = npq
\end{aligned}`,
            condition: String.raw`Thực hiện $n$ phép thử Bernoulli độc lập cùng xác suất thành công $p$ ($q = 1-p$). Gọi $X = X_1 + \dots + X_n$ là số lần thành công trong $n$ phép thử. Với $x, h$ nguyên dương: $P(x \le X \le x+h) = P(X=x) + P(X=x+1) + \dots + P(X=x+h)$.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Phân phối Poisson — $X \sim P(\lambda)$`,
            formula: String.raw`\begin{aligned}
f(x) = P(X = x) &= \frac{e^{-\lambda}\lambda^x}{x!}, \qquad x = 0, 1, 2, \dots \\
\mathbb{E}(X) &= \lambda, \qquad \mathrm{Var}(X) = \lambda
\end{aligned}`,
            condition: String.raw`Tham số $\lambda > 0$ (tốc độ / số lần xảy ra trung bình trong một đơn vị thời gian hoặc không gian). Miền giá trị là tập vô hạn đếm được $\{0, 1, 2, \dots\}$.`,
          },
          {
            type: 'bullets',
            title: 'Các hiện tượng thực tế thường tuân theo phân phối Poisson (slide tr.33–37)',
            items: [
              'Số lỗi in trong một (hoặc một số) trang sách.',
              String.raw`Số người sống lâu trên $100$ tuổi.`,
              'Số người đến một bưu điện nào đó trong một ngày.',
              'Số tai nạn hoặc sự cố giao thông xảy ra tại một điểm giao thông trong một ngày.',
              String.raw`Tổng quát: các biến ngẫu nhiên dùng để **"đếm" số lần xảy ra** của một biến cố, sự kiện trong một khoảng thời gian (hoặc không gian) cố định không bị chặn trên rõ ràng thường tuân theo phân phối Poisson.`,
            ],
          },
          {
            type: 'formula',
            title: '4. Định lý Xấp xỉ phân phối Nhị thức bằng phân phối Poisson',
            formula: String.raw`X \sim B(n, p) \xrightarrow[\;np \to \lambda\;]{n \to \infty,\; p \to 0} P(X = x) \approx \frac{e^{-\lambda}\lambda^x}{x!}, \qquad \lambda = np`,
            condition: String.raw`**Điều kiện áp dụng thực tế (slide HCMUS tr.42):** $n \ge 100$, $p \le 0.01$ và $np \le 20$.`,
          },
          {
            type: 'table',
            title: 'Bảng so sánh nhanh 3 phân phối rời rạc thường dùng',
            headers: ['Phân phối', 'Ký hiệu', 'Miền giá trị', 'Hàm xác suất $P(X = k)$', String.raw`$\mathbb{E}(X)$`, String.raw`$\mathrm{Var}(X)$`],
            rows: [
              [
                'Bernoulli',
                String.raw`$B(1, p)$`,
                String.raw`$\{0, 1\}$`,
                String.raw`$P(1)=p,\ P(0)=q$`,
                String.raw`$p$`,
                String.raw`$pq$`,
              ],
              [
                'Nhị thức',
                String.raw`$B(n, p)$`,
                String.raw`$\{0, 1, \dots, n\}$`,
                String.raw`$C_n^k p^k q^{n-k}$`,
                String.raw`$np$`,
                String.raw`$npq$`,
              ],
              [
                'Poisson',
                String.raw`$P(\lambda)$`,
                String.raw`$\{0, 1, 2, \dots\}$`,
                String.raw`$\frac{e^{-\lambda}\lambda^k}{k!}$`,
                String.raw`$\lambda$`,
                String.raw`$\lambda$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Nhị thức vs Poisson: "Đếm trong $n$ lần thử hữu hạn" vs "Đếm trong khoảng thời gian/không gian"`,
              content: String.raw`[Gợi ý tư duy] Cả Nhị thức và Poisson đều **đếm số lần sự kiện xảy ra**, nhưng: nếu đề cho rõ **số phép thử cố định $n$** (chọn $8$ người, làm $60$ câu trắc nghiệm, kiểm tra $15$ vi mạch) và xác suất $p$ từng lần $\implies$ **Nhị thức $B(n, p)$**. Nếu đề cho **tỷ lệ trung bình $\lambda$ trên một đơn vị thời gian/không gian** (10 cuộc gọi/giờ, 0.5 lỗi/trang) và không giới hạn số lần tối đa $\implies$ **Poisson $P(\lambda)$** (với dấu hiệu đặc trưng là kỳ vọng bằng đúng phương sai: $\mathbb{E}(X) = \mathrm{Var}(X) = \lambda$).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Quy tắc nhân tỷ lệ $\lambda$ khi đổi khoảng thời gian trong Poisson`,
              content: String.raw`[Gợi ý tư duy] Nếu tốc độ trung bình là $\lambda_0$ sự kiện trong $1$ giờ, thì trong khoảng thời gian $t$ giờ số sự kiện tuân theo $P(\lambda_t)$ với $\lambda_t = t \cdot \lambda_0$. Ví dụ: $10$ cuộc/giờ $\implies$ trong $2$ giờ dùng $\lambda = 20$; trong $30$ phút ($0.5$ giờ) dùng $\lambda = 5$.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Chứng minh nhanh $\mathbb{E}(X) = np$ và $\mathrm{Var}(X) = npq$ của $B(n, p)$ từ Bernoulli`,
              formula: String.raw`\begin{aligned}
X &= X_1 + X_2 + \dots + X_n, \qquad X_i \sim B(1, p)\ \text{(i.i.d.)} \\
\mathbb{E}(X) &= \sum_{i=1}^{n} \mathbb{E}(X_i) = \sum_{i=1}^{n} p = np \\
\mathrm{Var}(X) &= \sum_{i=1}^{n} \mathrm{Var}(X_i) = \sum_{i=1}^{n} pq = npq
\end{aligned}`,
              condition: String.raw`Dùng tính chất cộng phương sai cho các biến ngẫu nhiên độc lập — ngắn gọn hơn rất nhiều so với khai triển tổng tổ hợp!`,
            },
            {
              type: 'table',
              title: 'Ví dụ 5 (slide tr.20–31): Dẫn xuất phân phối Poisson từ khảo sát 1000 phút lưu lượng xe tải',
              headers: [String.raw`$X$ (xe/phút)`, '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', String.raw`$\ge 15$`],
              rows: [
                ['Tần số', '7', '34', '84', '140', '176', '176', '146', '104', '65', '36', '18', '8', '4', '1', '1', '0'],
              ],
              content: String.raw`Tổng số phút khảo sát $N = 1000$. Từ bảng dữ liệu tính được trung bình $\bar{x} = \frac{0\times 7 + 1\times 34 + \dots + 14\times 1}{1000} \approx 4.997 \approx 5$ và phương sai $s^2 = \frac{0^2\times 7 + 1^2\times 34 + \dots + 14^2\times 1}{1000} - 4.997^2 \approx 5.013 \approx 5$.`,
            },
            {
              type: 'formula',
              title: 'Suy ra công thức Poisson từ tỉ số các tần số liên tiếp trong Ví dụ 5',
              formula: String.raw`\begin{aligned}
\frac{34}{7} &\approx \frac{5}{1},\quad \frac{84}{34} \approx \frac{5}{2},\quad \frac{140}{84} = \frac{5}{3},\quad \dots,\quad \frac{18}{36} = \frac{5}{10} \\
\implies P(X = n) &= \frac{5}{n} P(X = n - 1) = \frac{5^n}{n!} P(X = 0) \\
1 = \sum_{n=0}^{+\infty} P(X = n) &= p \left(1 + 5 + \frac{5^2}{2!} + \frac{5^3}{3!} + \dots\right) = p e^5 \implies p = P(X = 0) = e^{-5}
\end{aligned}`,
              condition: String.raw`Đặt $p = P(X = 0) \approx 0.007$ (so sánh $e^{-5} \approx 0.00674$). Tổng quát hóa $5 \to \lambda$ cho ta đúng công thức $P(X=n) = \frac{e^{-\lambda}\lambda^n}{n!}$.`,
            },
            {
              type: 'formula',
              title: String.raw`Ví dụ 6 (slide tr.40–41): Giới hạn Nhị thức $\to$ Poisson khi truyền $n$ bit qua kênh số`,
              formula: String.raw`\begin{aligned}
P(X = x) &= C_n^x p^x (1 - p)^{n-x} = C_n^x \left(\frac{\lambda}{n}\right)^x \left(1 - \frac{\lambda}{n}\right)^{n-x} \quad (\lambda = np) \\
\lim_{n \to \infty} P(X = x) &= \frac{e^{-\lambda}\lambda^x}{x!}, \qquad x = 0, 1, 2, \dots
\end{aligned}`,
              condition: String.raw`Khi số bit truyền $n$ tăng rất lớn và xác suất lỗi $p$ giảm rất nhỏ sao cho $\mathbb{E}(X) = np = \lambda$ không đổi.`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho $n$ phép thử độc lập (chọn $n$ người, kiểm tra $n$ sản phẩm, đánh $n$ câu trắc nghiệm) với xác suất xảy ra biến cố là $p$ không đổi.`,
              method: String.raw`Gọi $X$ là số lần xảy ra $\implies X \sim B(n, p)$. Dùng $P(X=k) = C_n^k p^k (1-p)^{n-k}$, $\mathbb{E}(X) = np$, $\mathrm{Var}(X) = npq$.`,
              note: String.raw`Nếu hỏi "ít nhất $1$ lần": luôn dùng biến cố đối $P(X \ge 1) = 1 - P(X = 0) = 1 - q^n$.`,
            },
            {
              signal:
                String.raw`Đề mô tả mô hình 2 tầng: kiểm tra ngẫu nhiên $m$ sản phẩm trong 1 kiện để quyết định nhận/trả kiện, sau đó xét $N$ kiện độc lập.`,
              method: String.raw`Bước 1: Dùng tổ hợp (xác suất cổ điển) tính xác suất $p$ để **1 kiện** được nhận. Bước 2: Với $N$ kiện độc lập, số kiện được nhận tuân theo $X \sim B(N, p)$.`,
              note: String.raw`Đây là dạng bài rất hay ra thi cuối kỳ (Ví dụ 4 trong slide). Giữ $p$ ở dạng phân số tối giản để không sai số làm tròn!`,
            },
            {
              signal:
                String.raw`Đề có mô hình Bernoulli nhưng $n$ rất lớn ($n \ge 100$) và $p$ rất nhỏ ($p \le 0.01$, với $np \le 20$).`,
              method: String.raw`Xấp xỉ $B(n, p)$ bằng phân phối Poisson $P(\lambda)$ với $\lambda = np$, rồi tính $P(X=k) \approx \frac{e^{-\lambda}\lambda^k}{k!}$.`,
              note: String.raw`Nếu $np > 20$ (ví dụ $np = 160$) thì chuyển sang xấp xỉ Chuẩn thay vì Poisson!`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c2-ex19',
            title: 'Ví dụ 1 (Phân phối Nhị thức): Tỷ lệ mắc bệnh A trong 8 người được chọn',
            difficulty: 'basic',
            problem: String.raw`Tại $1$ địa phương, theo số liệu thống kê có $20\%$ dân số mắc bệnh A. Chọn ngẫu nhiên $8$ người, tính khả năng để có $3$ người mắc bệnh A.`,
            thinkingSteps: [
              String.raw`Mỗi lần chọn $1$ người là một phép thử Bernoulli (mắc bệnh hoặc không) với xác suất mắc bệnh $p = 0.2$ (dân số lớn nên xem như $8$ phép thử độc lập).`,
              String.raw`Gọi $X$ là số người mắc bệnh A trong $8$ người được chọn $\implies X \sim B(8, 0.2)$.`,
              String.raw`Áp dụng $P(X = 3) = C_8^3 (0.2)^3 (0.8)^5$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Áp dụng công thức phân phối Nhị thức $B(8, 0.2)$`,
                formula: String.raw`P(X = 3) = C_8^3 (0.2)^3 (0.8)^5 = 56 \times 0.008 \times 0.32768 \approx 0.1468`,
                condition: String.raw`Slide giáo trình làm tròn kết quả thành $0.147$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên nhân hệ số tổ hợp $C_8^3 = 56$ (chỉ tính $(0.2)^3(0.8)^5$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex20',
            title: 'Ví dụ 2 (Phân phối Nhị thức): Kiểm tra 15 vi mạch điện tử',
            difficulty: 'basic',
            problem: String.raw`Trong một nhà máy sản xuất vi mạch điện tử, biết rằng tỷ lệ vi mạch không đạt chất lượng là $5\%$. Kiểm tra ngẫu nhiên $15$ vi mạch. Tính xác suất:
a) Có đúng $7$ vi mạch không đạt chất lượng.
b) Có ít nhất $1$ vi mạch không đạt chất lượng.`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số vi mạch không đạt chất lượng trong $15$ vi mạch kiểm tra $\implies X \sim B(15, 0.05)$, với $q = 0.95$.`,
              String.raw`Câu (a): tính trực tiếp $P(X = 7)$.`,
              String.raw`Câu (b): dùng biến cố đối $P(X \ge 1) = 1 - P(X = 0)$ để tránh cộng $15$ số hạng.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính xác suất câu (a) và câu (b)',
                formula: String.raw`\begin{aligned}
\text{a)}\quad P(X = 7) &= C_{15}^7 (0.05)^7 (0.95)^8 = 6435 \times (0.05)^7 \times (0.95)^8 \approx 3.3352 \times 10^{-6} \\
\text{b)}\quad P(X \ge 1) &= 1 - P(X = 0) = 1 - C_{15}^0 (0.05)^0 (0.95)^{15} = 1 - (0.95)^{15} \approx 0.5367
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm $5\%$ thành $0.5$ thay vì $0.05$.`,
              String.raw`Ở câu (b), tính nhầm $P(X \ge 1) = P(X = 1)$ thay vì $1 - P(X = 0)$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex21',
            title: 'Ví dụ 3 (Phân phối Nhị thức): Đánh ngẫu nhiên 60 câu trắc nghiệm',
            difficulty: 'basic',
            problem: String.raw`Một học sinh làm một bài thi trắc nghiệm có $60$ câu hỏi, mỗi câu có $5$ đáp án và chỉ có $1$ đáp án đúng. Biết rằng học sinh không học bài và đánh ngẫu nhiên toàn bộ bài thi. Tính xác suất:
a) Học sinh làm đúng ít nhất $1$ câu.
b) Học sinh làm đúng $30$ câu.
c) Số câu trả lời đúng trung bình mà học sinh làm được là bao nhiêu? Tính phương sai của số câu trả lời đúng.`,
            thinkingSteps: [
              String.raw`Mỗi câu hỏi là $1$ phép thử Bernoulli độc lập với xác suất đoán đúng $p = \frac{1}{5} = 0.2$ và sai $q = 0.8$.`,
              String.raw`Gọi $X$ là số câu trả lời đúng trong $60$ câu $\implies X \sim B(60, 0.2)$.`,
              String.raw`Câu (a) dùng biến cố đối; câu (b) áp dụng PMF tại $k = 30$; câu (c) áp dụng $\mathbb{E}(X) = np$ và $\mathrm{Var}(X) = npq$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Giải 3 câu (a), (b), (c) với $X \sim B(60, 0.2)$`,
                formula: String.raw`\begin{aligned}
\text{a)}\quad P(X \ge 1) &= 1 - P(X = 0) = 1 - (0.8)^{60} \approx 0.9999985 \\
\text{b)}\quad P(X = 30) &= C_{60}^{30} (0.2)^{30} (0.8)^{30} \approx 1.5720 \times 10^{-7} \\
\text{c)}\quad \mathbb{E}(X) &= np = 60 \times 0.2 = 12 \\
\mathrm{Var}(X) &= npq = 60 \times 0.2 \times 0.8 = 9.6
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Quên nhân $q = 0.8$ khi tính phương sai $\mathrm{Var}(X) = npq$ (nhầm với kỳ vọng $np = 12$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex22',
            title: 'Ví dụ 4 (Tổ hợp kết hợp Nhị thức): Kiểm tra và nhận 50 kiện hàng',
            difficulty: 'medium',
            problem: String.raw`Trong một nhà máy, hàng đóng thành từng kiện, mỗi kiện $10$ sản phẩm, trong đó có $3$ phế phẩm. Khi kiện hàng được giao cho khách hàng, khách hàng sẽ lấy ngẫu nhiên ra $2$ sản phẩm trong kiện để kiểm tra. Nếu cả $2$ sản phẩm đều tốt, kiện hàng sẽ được nhận, ngược lại thì kiện hàng sẽ bị trả lại. Gọi $X$ là số kiện hàng được nhận trong số $50$ kiện hàng giao cho khách.
a) Tính xác suất có $40$ kiện hàng được nhận.
b) Tính $\mathbb{E}(X)$ và $\mathrm{Var}(X)$.`,
            thinkingSteps: [
              String.raw`Bước 1 (trong $1$ kiện hàng): có $7$ sản phẩm tốt và $3$ phế phẩm. Xác suất để $1$ kiện được nhận (chọn cả $2$ sản phẩm đều tốt) là $p = \frac{C_7^2}{C_{10}^2}$.`,
              String.raw`Bước 2 (trên $50$ kiện hàng độc lập): $X \sim B(50, p)$.`,
              String.raw`Thay $n = 50$ và $p = \frac{7}{15}$ vào công thức PMF, kỳ vọng và phương sai.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Bước 1: Xác suất $p$ để $1$ kiện hàng được nhận`,
                formula: String.raw`p = \frac{C_7^2}{C_{10}^2} = \frac{21}{45} = \frac{7}{15} \approx 0.4667, \qquad q = 1 - p = \frac{8}{15}`,
              },
              {
                type: 'formula',
                title: String.raw`Bước 2: Áp dụng $X \sim B\left(50, \frac{7}{15}\right)$ cho câu (a) và câu (b)`,
                formula: String.raw`\begin{aligned}
\text{a)}\quad P(X = 40) &= C_{50}^{40} \left(\frac{7}{15}\right)^{40} \left(\frac{8}{15}\right)^{10} \approx 1.1013 \times 10^{-6} \\
\text{b)}\quad \mathbb{E}(X) &= np = 50 \times \frac{7}{15} = \frac{70}{3} \approx 23.3333 \\
\mathrm{Var}(X) &= npq = 50 \times \frac{7}{15} \times \frac{8}{15} = \frac{112}{9} \approx 12.4444
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Tính nhầm xác suất $1$ kiện được nhận là $(7/10)^2 = 0.49$ (đây là chọn **có hoàn lại**, trong khi lấy $2$ sản phẩm để kiểm tra là chọn **không hoàn lại**!).`,
              String.raw`Làm tròn sớm $p \approx 0.47$ rồi nâng lên lũy thừa $40$ sẽ làm lệch nghiêm trọng kết quả $P(X=40)$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex23',
            title: 'Ví dụ 7 (Phân phối Poisson): Số lỗi in trên một trang sách',
            difficulty: 'basic',
            problem: String.raw`Giả sử số lỗi in trong một trang nào đó của quyển sách có phân phối Poisson với tham số $\lambda = 0.5$. Tính xác suất có ít nhất một lỗi in trong trang này?`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số lỗi in trong trang sách $\implies X \sim P(0.5)$.`,
              String.raw`Vì $X$ nhận vô hạn giá trị $0, 1, 2, \dots$, bắt buộc dùng biến cố đối: $P(X \ge 1) = 1 - P(X = 0)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính xác suất có ít nhất 1 lỗi in',
                formula: String.raw`P(X \ge 1) = 1 - P(X = 0) = 1 - \frac{e^{-0.5} (0.5)^0}{0!} = 1 - e^{-0.5} \approx 0.3935`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm $0! = 0$ (phải nhớ quy ước $0! = 1$ và $a^0 = 1$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex24',
            title: 'Ví dụ 8 (Phân phối Poisson): Tổng đài điện thoại & đổi đơn vị thời gian',
            difficulty: 'medium',
            problem: String.raw`Số cuộc điện thoại gọi đến một tổng đài điện thoại trong một giờ có phân phối Poisson với $\lambda = 10$. Tính xác suất:
a) Có $5$ cuộc gọi điện thoại đến trong $1$ giờ.
b) Có nhiều nhất $3$ cuộc gọi điện thoại đến trong $1$ giờ.
c) Có $15$ cuộc gọi điện thoại đến trong $2$ giờ.
d) Có $5$ cuộc gọi điện thoại đến trong $30$ phút.`,
            thinkingSteps: [
              String.raw`Câu (a) & (b): khoảng thời gian là $1$ giờ nên dùng $X \sim P(10)$. Lưu ý "nhiều nhất $3$ cuộc" là $X \le 3$, tức tổng $k = 0, 1, 2, 3$.`,
              String.raw`Câu (c): khoảng thời gian $2$ giờ $\implies$ gọi $Y \sim P(\lambda_{2\text{h}})$ với $\lambda_{2\text{h}} = 2 \times 10 = 20$.`,
              String.raw`Câu (d): khoảng thời gian $30$ phút $= 0.5$ giờ $\implies$ gọi $W \sim P(\lambda_{0.5\text{h}})$ với $\lambda_{0.5\text{h}} = 0.5 \times 10 = 5$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) & b) Trong $1$ giờ ($X \sim P(10)$)`,
                formula: String.raw`\begin{aligned}
\text{a)}\quad P(X = 5) &= \frac{e^{-10} \cdot 10^5}{5!} \approx 0.0378 \\
\text{b)}\quad P(X \le 3) &= \sum_{k=0}^{3} \frac{e^{-10} \cdot 10^k}{k!} = e^{-10}\left(1 + 10 + \frac{10^2}{2!} + \frac{10^3}{3!}\right) \\
&= e^{-10}\left(61 + \frac{500}{3}\right) = \frac{683}{3} e^{-10} \approx 0.0103
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`c) Trong $2$ giờ ($Y \sim P(20)$) và d) Trong $30$ phút ($W \sim P(5)$)`,
                formula: String.raw`\begin{aligned}
\text{c)}\quad P(Y = 15) &= \frac{e^{-20} \cdot 20^{15}}{15!} \approx 0.0516 \\
\text{d)}\quad P(W = 5) &= \frac{e^{-5} \cdot 5^5}{5!} \approx 0.1755
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Giữ nguyên $\lambda = 10$ cho câu (c) và (d) mà quên nhân tỷ lệ theo độ dài khoảng thời gian ($2$ giờ $\to \lambda = 20$, $30$ phút $\to \lambda = 5$).`,
              String.raw`Ở câu (b), quên số hạng $k = 0$ khi tính $P(X \le 3)$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex25',
            title: 'Ví dụ 9 (Xấp xỉ Nhị thức bằng Poisson): Kiểm tra 1000 ống thuốc',
            difficulty: 'basic',
            problem: String.raw`Trong $1$ lô thuốc, tỷ lệ thuốc hỏng là $p = 0.002$. Kiểm tra $1000$ ống. Tính xác suất để gặp $3$ ống bị hỏng?`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số ống thuốc bị hỏng trong $1000$ ống $\implies X \sim B(1000, 0.002)$.`,
              String.raw`Kiểm tra điều kiện xấp xỉ Poisson: $n = 1000 \ge 100$, $p = 0.002 \le 0.01$, và $\lambda = np = 1000 \times 0.002 = 2 \le 20$ — thỏa hoàn toàn!`,
              String.raw`Xấp xỉ $X \sim P(2)$ và tính $P(X = 3)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Xấp xỉ Poisson với $\lambda = np = 2$`,
                formula: String.raw`P(X = 3) \approx \frac{2^3 e^{-2}}{3!} = \frac{4}{3}e^{-2} \approx 0.1804 \quad (\text{slide ghi } 0.18)`,
              },
            ],
            pitfalls: [
              String.raw`Thay nhầm $p = 0.002$ vào làm tham số $\lambda$ thay vì $\lambda = np = 2$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex26',
            title: 'Ví dụ 10 (Xấp xỉ Nhị thức bằng Poisson): Tiêm chủng cho 2000 trẻ em',
            difficulty: 'basic',
            problem: String.raw`Trong một đợt tiêm chủng cho trẻ em ở một khu vực, biết xác suất một trẻ bị phản ứng với thuốc sau khi tiêm là $0.001$. Thực hiện tiêm cho $2000$ trẻ, tính xác suất có nhiều nhất $2$ trẻ bị phản ứng với thuốc sau khi tiêm.`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số trẻ bị phản ứng trong $2000$ trẻ $\implies X \sim B(2000, 0.001)$.`,
              String.raw`Kiểm tra điều kiện xấp xỉ Poisson: $n = 2000 \ge 100$, $p = 0.001 \le 0.01$, $\lambda = np = 2 \le 20$.`,
              String.raw`Xấp xỉ $X \sim P(2)$ và tính $P(X \le 2) = P(X=0) + P(X=1) + P(X=2)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Tính xác suất có nhiều nhất $2$ trẻ bị phản ứng ($X \approx P(2)$)`,
                formula: String.raw`\begin{aligned}
P(X \le 2) &= P(X = 0) + P(X = 1) + P(X = 2) \\
&\approx e^{-2}\left(\frac{2^0}{0!} + \frac{2^1}{1!} + \frac{2^2}{2!}\right) = e^{-2}(1 + 2 + 2) = 5e^{-2} \approx 0.6767
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Bỏ sót trường hợp $X = 0$ ("nhiều nhất $2$" bao gồm $0, 1$ và $2$ trẻ).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt chính xác $B(1, p)$, $B(n, p)$ và $P(\lambda)$ cùng công thức PMF, $\mathbb{E}(X)$ và $\mathrm{Var}(X)$ tương ứng.`,
          String.raw`Nhớ điều kiện xấp xỉ Nhị thức bằng Poisson trong giáo trình: $n \ge 100$, $p \le 0.01$ và $np \le 20$ (đặt $\lambda = np$).`,
          String.raw`Biết nhân tỷ lệ tham số $\lambda$ khi đổi độ dài khoảng thời gian trong phân phối Poisson.`,
          String.raw`Luôn dùng biến cố đối $P(X \ge 1) = 1 - P(X = 0)$ cho câu hỏi "ít nhất $1$".`,
        ],
        flashcards: [
          {
            id: 'mth00044-c2-fc17',
            question: String.raw`Cho $X \sim B(1, p)$ (Bernoulli). Viết bảng phân phối, $\mathbb{E}(X)$ và $\mathrm{Var}(X)$?`,
            answer: String.raw`$P(X=1)=p,\ P(X=0)=q=1-p$; $\mathbb{E}(X) = p$; $\mathrm{Var}(X) = pq$.`,
            tag: 'Bernoulli',
          },
          {
            id: 'mth00044-c2-fc18',
            question: String.raw`Cho $X \sim B(n, p)$ (Nhị thức). Viết PMF, miền giá trị, $\mathbb{E}(X)$ và $\mathrm{Var}(X)$?`,
            answer: String.raw`$P(X=k) = C_n^k p^k q^{n-k}$ với $k \in \{0, 1, \dots, n\}$, $q = 1-p$; $\mathbb{E}(X) = np$; $\mathrm{Var}(X) = npq$.`,
            tag: 'Nhị thức',
          },
          {
            id: 'mth00044-c2-fc19',
            question: String.raw`Cho $X \sim P(\lambda)$ (Poisson). Viết PMF, miền giá trị, $\mathbb{E}(X)$ và $\mathrm{Var}(X)$?`,
            answer: String.raw`$P(X=x) = \frac{e^{-\lambda}\lambda^x}{x!}$ với $x = 0, 1, 2, \dots$; $\mathbb{E}(X) = \lambda$ và $\mathrm{Var}(X) = \lambda$.`,
            tag: 'Poisson',
          },
          {
            id: 'mth00044-c2-fc20',
            question: String.raw`Điều kiện thực tế (theo slide HCMUS) để xấp xỉ phân phối Nhị thức $B(n, p)$ bằng phân phối Poisson $P(\lambda)$?`,
            answer: String.raw`$n \ge 100$, $p \le 0.01$ và $np \le 20$; khi đó đặt $\lambda = np$.`,
            tag: 'Xấp xỉ Poisson',
          },
          {
            id: 'mth00044-c2-fc21',
            question: String.raw`7 người bắn, mỗi người 1 viên đạn vào bia: khi nào đây là 7 phép thử Bernoulli và khi nào không?`,
            answer: String.raw`Nếu xác suất bắn trúng của 7 người khác nhau thì **không phải** dãy phép thử Bernoulli; nếu xác suất bắn trúng của cả 7 người **như nhau** (và bắn độc lập) thì **là** 7 phép thử Bernoulli.`,
            tag: 'Bernoulli',
          },
          {
            id: 'mth00044-c2-fc22',
            question: String.raw`Số cuộc gọi đến tổng đài trong $1$ giờ tuân theo $P(10)$. Tham số $\lambda$ cho $2$ giờ và cho $30$ phút lần lượt là bao nhiêu?`,
            answer: String.raw`Trong $2$ giờ: $\lambda = 2 \times 10 = 20$. Trong $30$ phút ($0.5$ giờ): $\lambda = 0.5 \times 10 = 5$.`,
            tag: 'Poisson',
          },
          {
            id: 'mth00044-c2-fc23',
            question: String.raw`Đặc trưng nhận diện nổi bật nhất về mối quan hệ giữa kỳ vọng và phương sai của phân phối Poisson là gì?`,
            answer: String.raw`Kỳ vọng và phương sai bằng nhau và cùng bằng tham số $\lambda$: $\mathbb{E}(X) = \mathrm{Var}(X) = \lambda$.`,
            tag: 'Poisson',
          },
        ],
      },
      {
        id: 'MTH00044-c2-t5',
        title: 'Phân phối Đều & Phân phối Mũ (Liên tục)',
        summary:
          'Phân phối đều liên tục U[a, b] và phân phối mũ exp(λ): hàm mật độ PDF, hàm phân phối CDF, kỳ vọng, phương sai, mối liên hệ giữa quá trình Poisson và phân phối Mũ cùng 5 ví dụ ứng dụng thực tế.',
        keywords: [
          'phân phối đều',
          'uniform',
          'u[a, b]',
          'phân phối mũ',
          'exponential',
          'exp(lambda)',
          'thời gian chờ',
          'tuổi thọ bảo hành',
          'liên hệ poisson mũ',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: String.raw`1. Phân phối Đều (Uniform) — $X \sim U[a, b]$`,
            formula: String.raw`\begin{aligned}
f(x) &= \begin{cases} \frac{1}{b - a}, & x \in [a, b] \\ 0, & x \notin [a, b] \end{cases} \qquad
F(x) = \begin{cases} 0, & \text{khi } x < a \\ \frac{x - a}{b - a}, & \text{khi } x \in [a, b] \\ 1, & \text{khi } x > b \end{cases} \\
\mathbb{E}(X) &= \frac{a + b}{2}, \qquad \mathrm{Var}(X) = \frac{(b - a)^2}{12} = \frac{(a - b)^2}{12}
\end{aligned}`,
            condition: String.raw`Tham số $a < b$. Mọi khoảng con có cùng độ dài $L$ nằm trong $[a, b]$ đều có cùng xác suất $\frac{L}{b - a}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Phân phối Mũ (Exponential) — $T \sim \exp(\lambda)$`,
            formula: String.raw`\begin{aligned}
f(t) &= \begin{cases} \lambda e^{-\lambda t}, & t \ge 0 \\ 0, & t < 0 \end{cases} \qquad
F(t) = \begin{cases} 1 - e^{-\lambda t}, & t \ge 0 \\ 0, & t < 0 \end{cases} \\
\mathbb{E}(T) &= \frac{1}{\lambda}, \qquad \mathrm{Var}(T) = \frac{1}{\lambda^2}
\end{aligned}`,
            condition: String.raw`Tham số $\lambda > 0$: số biến cố trung bình xảy ra trong $1$ đơn vị thời gian; $t \ge 0$: số đơn vị thời gian cho đến biến cố kế tiếp. Hệ quả rất tiện dụng: $P(T > t) = 1 - F(t) = e^{-\lambda t}$ (với $t \ge 0$).`,
          },
          {
            type: 'table',
            title: String.raw`Đối chiếu nhanh Phân phối Đều $U[a, b]$ và Phân phối Mũ $\exp(\lambda)$`,
            headers: ['Tiêu chí', String.raw`Phân phối Đều $U[a, b]$`, String.raw`Phân phối Mũ $\exp(\lambda)$`],
            rows: [
              ['Miền hỗ trợ', String.raw`$[a, b]$`, String.raw`$[0, +\infty)$`],
              ['Hàm mật độ $f$', String.raw`$\frac{1}{b-a}$ (hằng số)`, String.raw`$\lambda e^{-\lambda t}$ (giảm theo hàm mũ)`],
              ['Hàm phân phối $F$', String.raw`$\frac{x-a}{b-a}$ trên $[a, b]$`, String.raw`$1 - e^{-\lambda t}$ với $t \ge 0$`],
              ['Kỳ vọng', String.raw`$\frac{a+b}{2}$`, String.raw`$\frac{1}{\lambda}$`],
              ['Phương sai', String.raw`$\frac{(b-a)^2}{12}$`, String.raw`$\frac{1}{\lambda^2}$`],
              ['Ứng dụng tiêu biểu', 'Thời điểm đến ngẫu nhiên (chờ xe bus), sai số làm tròn.', 'Thời gian chờ giữa 2 khách/2 lượt đăng nhập, tuổi thọ linh kiện.'],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Cầu nối vàng giữa Poisson và Phân phối Mũ',
              content: String.raw`[Gợi ý tư duy] Hãy nhớ cặp đôi hoàn hảo này: **Poisson** đếm *bao nhiêu sự kiện xảy ra trong 1 đơn vị thời gian* (tốc độ $\lambda$), còn **Phân phối Mũ** đo *thời gian chờ $T$ cho đến sự kiện kế tiếp* (cũng với chính tham số $\lambda$ đó!). Bằng chứng đẹp nhất: "không có sự kiện nào xảy ra trong khoảng thời gian $t$" tương đương "thời gian chờ lớn hơn $t$", và cả hai đều cho đúng cùng một đáp số $P(X_t = 0) = e^{-\lambda t} = P(T > t)$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Đọc kỹ đề phân phối Mũ cho $\lambda$ (tỷ lệ) hay cho $\mathbb{E}(T)$ (trung bình)!`,
              content: String.raw`[Gợi ý tư duy] Đây là bẫy số 1 của phân phối Mũ: nếu đề cho **"tỷ lệ $15$ người/giờ"** thì đó là $\lambda = 15$ (đơn vị: người/giờ). Nhưng nếu đề cho **"tuổi thọ trung bình $6.25$ năm"** thì đó là $\mathbb{E}(T) = \frac{1}{\lambda} = 6.25 \implies \lambda = \frac{1}{6.25} = 0.16$ (năm$^{-1}$). Luôn đồng nhất đơn vị của $\lambda$ và $t$ trước khi bấm $e^{-\lambda t}$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Chứng minh $\mathbb{E}(X) = \frac{a+b}{2}$ và $\mathrm{Var}(X) = \frac{(b-a)^2}{12}$ của $U[a, b]$`,
              formula: String.raw`\begin{aligned}
\mathbb{E}(X) &= \int_{a}^{b} \frac{x}{b - a}\,dx = \frac{b^2 - a^2}{2(b - a)} = \frac{a + b}{2} \\
\mathbb{E}(X^2) &= \int_{a}^{b} \frac{x^2}{b - a}\,dx = \frac{b^3 - a^3}{3(b - a)} = \frac{a^2 + ab + b^2}{3} \\
\mathrm{Var}(X) &= \frac{a^2 + ab + b^2}{3} - \frac{a^2 + 2ab + b^2}{4} = \frac{a^2 - 2ab + b^2}{12} = \frac{(b - a)^2}{12}
\end{aligned}`,
              condition: String.raw`Sử dụng hằng đẳng thức $b^3 - a^3 = (b-a)(a^2+ab+b^2)$.`,
            },
            {
              type: 'formula',
              title: String.raw`Chứng minh $\mathbb{E}(T) = \frac{1}{\lambda}$ và $\mathrm{Var}(T) = \frac{1}{\lambda^2}$ của $\exp(\lambda)$`,
              formula: String.raw`\begin{aligned}
\mathbb{E}(T) &= \int_{0}^{+\infty} t \lambda e^{-\lambda t}\,dt = \left[-t e^{-\lambda t} - \frac{1}{\lambda}e^{-\lambda t}\right]_{0}^{+\infty} = \frac{1}{\lambda} \\
\mathbb{E}(T^2) &= \int_{0}^{+\infty} t^2 \lambda e^{-\lambda t}\,dt = \left[-t^2 e^{-\lambda t} - \frac{2t}{\lambda}e^{-\lambda t} - \frac{2}{\lambda^2}e^{-\lambda t}\right]_{0}^{+\infty} = \frac{2}{\lambda^2} \\
\mathrm{Var}(T) &= \frac{2}{\lambda^2} - \left(\frac{1}{\lambda}\right)^2 = \frac{1}{\lambda^2}
\end{aligned}`,
              condition: String.raw`Dùng tích phân từng phần với $\lim_{t \to +\infty} t^k e^{-\lambda t} = 0$ ($\lambda > 0$).`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho hàm mật độ hằng số trên $[a, b]$ hoặc thời điểm đến ngẫu nhiên trong một khung giờ cố định (bài toán chờ xe bus).`,
              method: String.raw`Dùng phân phối Đều $U[a, b]$: xác suất biến cố chính là tỉ số giữa tổng độ dài miền thuận lợi và độ dài đoạn $(b - a)$.`,
              note: String.raw`Với bài toán xe bus định kỳ theo chu kỳ $T$ (15 phút), vẽ đoạn $[0, 30]$ rồi tô các khung giờ thỏa điều kiện chờ để tránh nhầm chiều!`,
            },
            {
              signal:
                String.raw`Đề cho quá trình Poisson với tốc độ $\lambda$ sự kiện/giờ, nhưng câu hỏi lại hỏi về **thời gian chờ** đến sự kiện kế tiếp (tính bằng phút hoặc giờ).`,
              method: String.raw`Chuyển sang phân phối Mũ $T \sim \exp(\lambda)$ (nhớ quy đổi thời gian sang cùng đơn vị với $\lambda$!) rồi tính bằng $P(T \le t) = 1 - e^{-\lambda t}$, $P(T > t) = e^{-\lambda t}$ hoặc $P(t_1 \le T \le t_2) = e^{-\lambda t_1} - e^{-\lambda t_2}$.`,
              note: String.raw`Kiểm tra tích $\lambda t$ phải **không thứ nguyên** (ví dụ: (người/giờ) $\times$ (giờ) hoặc (người/phút) $\times$ (phút)).`,
            },
            {
              signal:
                String.raw`Đề cho tuổi thọ linh kiện tuân theo phân phối Mũ với tuổi thọ trung bình $\mu$, hỏi tỷ lệ sản phẩm phải bảo hành trong $t_0$ năm.`,
              method: String.raw`Suy ra $\lambda = \frac{1}{\mu}$, sau đó tính $P(T \le t_0) = F(t_0) = 1 - e^{-t_0 / \mu}$ (sản phẩm hỏng trước khi hết hạn bảo hành).`,
              note: String.raw`Phân biệt "phải bảo hành" ($T \le t_0$) với "không phải bảo hành / bền quá $t_0$" ($T > t_0$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c2-ex27',
            title: String.raw`Ví dụ 11 (Phân phối Đều): Tính $P(|X - 10| > 2.5)$ với $X \sim U[5, 25]$`,
            difficulty: 'basic',
            problem: String.raw`Tỷ lệ mắc bệnh A tại khu dân cư B là biến ngẫu nhiên có hàm mật độ:
$$f(x) = \begin{cases} \frac{1}{20}, & x \in [5, 25] \\ 0, & x \notin [5, 25] \end{cases}$$
Tính $P(|X - 10| > 2.5)$?`,
            thinkingSteps: [
              String.raw`Nhận diện $X \sim U[5, 25]$ vì $b - a = 25 - 5 = 20$ và $f(x) = \frac{1}{20}$ trên $[5, 25]$.`,
              String.raw`Phá dấu giá trị tuyệt đối: $|X - 10| > 2.5 \iff X < 7.5 \lor X > 12.5$.`,
              String.raw`Tính qua hàm phân phối $F(x) = \frac{x - 5}{20}$ trên $[5, 25]$: $P = F(7.5) + 1 - F(12.5)$ (hoặc dùng biến cố đối $1 - P(7.5 \le X \le 12.5) = 1 - \frac{5}{20} = 0.75$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Hàm phân phối $F(x)$ của $X \sim U[5, 25]$`,
                formula: String.raw`F(x) = \begin{cases} 0, & \text{khi } x < 5 \\ \frac{x - 5}{20}, & \text{khi } x \in [5, 25] \\ 1, & \text{khi } x > 25 \end{cases}`,
              },
              {
                type: 'formula',
                title: String.raw`Tính xác suất $P(|X - 10| > 2.5)$`,
                formula: String.raw`\begin{aligned}
|X - 10| > 2.5 &\iff X < 7.5 \ \lor \ X > 12.5 \\
P(|X - 10| > 2.5) &= P(X < 7.5) + P(X > 12.5) = F(7.5) + 1 - F(12.5) \\
&= \frac{7.5 - 5}{20} + 1 - \frac{12.5 - 5}{20} = \frac{2.5}{20} + 1 - \frac{7.5}{20} = 0.75
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Phá nhầm bất đẳng thức $|X - 10| > 2.5$ thành $7.5 < X < 12.5$ (đó là phần bù $|X - 10| < 2.5$ có xác suất $0.25$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex28',
            title: 'Ví dụ 12 (Phân phối Đều): Thời gian chờ xe bus trong khung 7h–7h30',
            difficulty: 'medium',
            problem: String.raw`Lịch xuất bến của một trạm xe bus như sau: chiếc xe đầu tiên trong ngày sẽ khởi hành vào lúc $7\text{h}$, sau $15$ phút sẽ có một xe khác đến trạm. Giả sử một hành khách đến trạm trong khoảng thời gian từ $7\text{h}$–$7\text{h}30$. Tìm xác suất để hành khách này chờ:
a) Ít hơn $5$ phút.
b) Ít nhất $12$ phút.`,
            thinkingSteps: [
              String.raw`Gọi $X$ (phút) là thời điểm hành khách đến trạm tính từ $7\text{h}00$ ($X \sim U[0, 30]$) và $W$ (phút) là thời gian hành khách phải chờ xe bus.`,
              String.raw`Các chuyến xe đến lúc $t = 0$ phút ($7\text{h}00$), $t = 15$ phút ($7\text{h}15$) và $t = 30$ phút ($7\text{h}30$).`,
              String.raw`Để chờ **ít hơn $5$ phút**: khách phải đến ngay trước chuyến xe $7\text{h}15$ hoặc $7\text{h}30$, tức $X \in (10, 15)$ hoặc $X \in (25, 30)$.`,
              String.raw`Để chờ **ít nhất $12$ phút**: khách phải vừa lỡ chuyến xe, tức $X \in (0, 3]$ (chờ chuyến $7\text{h}15$) hoặc $X \in (15, 18]$ (chờ chuyến $7\text{h}30$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Xác suất chờ ít hơn $5$ phút`,
                formula: String.raw`\begin{aligned}
P(W < 5) &= P(10 < X < 15) + P(25 < X < 30) \\
&= \frac{15 - 10}{30} + \frac{30 - 25}{30} = \frac{5 + 5}{30} = \frac{1}{3} \approx 0.3333
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`b) Xác suất chờ ít nhất $12$ phút`,
                formula: String.raw`\begin{aligned}
P(W \ge 12) &= P(0 < X \le 3) + P(15 < X \le 18) \\
&= \frac{3 - 0}{30} + \frac{18 - 15}{30} = \frac{3 + 3}{30} = \frac{1}{5} = 0.2
\end{aligned}`,
                condition: String.raw`Cách nhìn tương đương: do lịch xe tuần hoàn chu kỳ $15$ phút, thời gian chờ $W \sim U[0, 15]$ nên $P(W < 5) = 5/15 = 1/3$ và $P(W \ge 12) = (15 - 12)/15 = 3/15 = 0.2$.`,
              },
            ],
            pitfalls: [
              String.raw`Chỉ xét một chu kỳ $(10, 15)$ mà quên mất chu kỳ thứ hai $(25, 30)$ trên $[0, 30]$, làm đáp số bị chia đôi.`,
              String.raw`Nhầm khoảng chờ ít nhất $12$ phút thành $(12, 15)$ — đến lúc $7\text{h}12$ chỉ phải chờ $3$ phút chứ không phải $12$ phút!`,
            ],
          },
          {
            id: 'mth00044-c2-ex29',
            title: 'Ví dụ 13 (Phân phối Mũ & Poisson): Người dùng đăng nhập vào mạng máy tính',
            difficulty: 'medium',
            problem: String.raw`Trong một mạng máy tính ở một công ty, biết rằng số người dùng đăng nhập vào mạng trong một giờ có phân phối Poisson với trung bình bằng $25$.
a) Tính xác suất không có người dùng nào đăng nhập trong khoảng thời gian $6$ phút.
b) Tính xác suất lần đăng nhập kế tiếp cách lần đăng nhập đầu từ $2$ đến $3$ phút.`,
            thinkingSteps: [
              String.raw`Tốc độ trung bình là $\lambda = 25$ lượt/giờ. Quy đổi thời gian sang **giờ**: $6$ phút $= \frac{6}{60} = 0.1$ giờ; $2$ phút $= \frac{2}{60} = \frac{1}{30}$ giờ; $3$ phút $= \frac{3}{60} = \frac{1}{20}$ giờ.`,
              String.raw`Gọi $T$ (giờ) là khoảng thời gian giữa hai lần đăng nhập liên tiếp $\implies T \sim \exp(25)$.`,
              String.raw`Câu (a): "không có người đăng nhập trong $6$ phút" tương đương $T > 0.1$ (hoặc theo Poisson trong $6$ phút với $\lambda_{6\text{p}} = 2.5$ thì $P(X = 0) = e^{-2.5}$).`,
              String.raw`Câu (b): tính $P\left(\frac{1}{30} \le T \le \frac{1}{20}\right) = F\left(\frac{1}{20}\right) - F\left(\frac{1}{30}\right)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Không có người dùng đăng nhập trong $6$ phút ($0.1$ giờ)`,
                formula: String.raw`P(T > 0.1) = 1 - F(0.1) = e^{-25 \times 0.1} = e^{-2.5} \approx 0.0821`,
                condition: String.raw`Kiểm tra bằng Poisson: trong $6$ phút ($0.1$ giờ), $\lambda' = 25 \times 0.1 = 2.5 \implies P(X = 0) = e^{-2.5} \approx 0.0821$ (trùng khớp tuyệt đối!).`,
              },
              {
                type: 'formula',
                title: String.raw`b) Lần đăng nhập kế tiếp cách lần đầu từ $2$ đến $3$ phút`,
                formula: String.raw`\begin{aligned}
P\left(\frac{1}{30} \le T \le \frac{1}{20}\right) &= F\left(\frac{1}{20}\right) - F\left(\frac{1}{30}\right) \\
&= \left(1 - e^{-25/20}\right) - \left(1 - e^{-25/30}\right) \\
&= e^{-5/6} - e^{-5/4} \approx 0.4346 - 0.2865 = 0.1481
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Quên đổi phút sang giờ rồi bấm $e^{-25 \times 6} = e^{-150}$! Luôn đồng nhất đơn vị của $\lambda$ và $t$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex30',
            title: 'Ví dụ 14 (Phân phối Mũ): Thời gian giữa 2 khách hàng liên tiếp ở ngân hàng',
            difficulty: 'basic',
            problem: String.raw`Số khách hàng đến làm thủ tục tại một quầy dịch vụ ở ngân hàng với tỷ lệ là $15$ người một giờ. Hỏi xác suất thời gian giữa $2$ khách hàng liên tiếp đến quầy dịch vụ ít hơn $3$ phút là bao nhiêu?`,
            thinkingSteps: [
              String.raw`Gọi $T$ (giờ) là thời gian giữa $2$ khách hàng liên tiếp $\implies T \sim \exp(\lambda)$ với $\lambda = 15$ người/giờ.`,
              String.raw`Đổi $3$ phút $= \frac{3}{60} = 0.05$ giờ (hoặc đổi $\lambda = 15/60 = 0.25$ người/phút).`,
              String.raw`Tính $P(T < 0.05) = F(0.05) = 1 - e^{-\lambda t}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Tính xác suất $P(T < 0.05)$ (ít hơn $3$ phút)`,
                formula: String.raw`P(T < 0.05) = F(0.05) = 1 - e^{-15 \times 0.05} = 1 - e^{-0.75} \approx 0.5276`,
              },
            ],
            pitfalls: [
              String.raw`Lấy nhầm $e^{-0.75} \approx 0.4724$ (đây là xác suất **nhiều hơn** $3$ phút, không phải ít hơn $3$ phút!).`,
            ],
          },
          {
            id: 'mth00044-c2-ex31',
            title: 'Ví dụ 15 (Phân phối Mũ): Tỷ lệ sản phẩm bảo hành của nhà máy linh kiện',
            difficulty: 'basic',
            problem: String.raw`Trong một nhà máy sản xuất linh kiện điện tử, biết tuổi thọ của một mạch điện là biến ngẫu nhiên có phân phối mũ với tuổi thọ trung bình $6.25$ năm. Nếu thời gian bảo hành của sản phẩm là $5$ năm. Hỏi tỷ lệ sản phẩm bảo hành của nhà máy là bao nhiêu?`,
            thinkingSteps: [
              String.raw`Gọi $T$ (năm) là tuổi thọ của mạch điện, $T \sim \exp(\lambda)$.`,
              String.raw`Đề cho tuổi thọ trung bình $\mathbb{E}(T) = \frac{1}{\lambda} = 6.25 \implies \lambda = \frac{1}{6.25} = 0.16$ (lần/năm).`,
              String.raw`Sản phẩm phải bảo hành khi hỏng trong thời gian bảo hành ($T \le 5$), nên tính $P(T \le 5) = F(5)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Tìm $\lambda$ và tính tỷ lệ sản phẩm bảo hành $P(T \le 5)$`,
                formula: String.raw`\begin{aligned}
\mathbb{E}(T) = \frac{1}{\lambda} = 6.25 &\implies \lambda = \frac{1}{6.25} = 0.16 \\
P(T \le 5) &= F(5) = 1 - e^{-0.16 \times 5} = 1 - e^{-0.8} \approx 0.5507 \quad (55.07\%)
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Lấy nhầm $\lambda = 6.25$ thay vì $\lambda = \frac{1}{6.25} = 0.16$ — lỗi cực kỳ phổ biến khi đề cho "trung bình" thay vì "tỷ lệ"!`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc lòng PDF, CDF, $\mathbb{E}(X) = \frac{a+b}{2}$ và $\mathrm{Var}(X) = \frac{(b-a)^2}{12}$ của phân phối Đều $U[a, b]$.`,
          String.raw`Thuộc lòng PDF $\lambda e^{-\lambda t}$, CDF $1 - e^{-\lambda t}$, $P(T > t) = e^{-\lambda t}$, $\mathbb{E}(T) = \frac{1}{\lambda}$ và $\mathrm{Var}(T) = \frac{1}{\lambda^2}$ của phân phối Mũ $\exp(\lambda)$.`,
          String.raw`Luôn kiểm tra đề cho tỷ lệ $\lambda$ hay cho kỳ vọng $\mathbb{E}(T) = 1/\lambda$, và đồng nhất đơn vị thời gian (giờ ↔ phút).`,
          String.raw`Nắm vững mối liên hệ giữa quá trình Poisson (đếm số biến cố) và phân phối Mũ (thời gian chờ đến biến cố kế tiếp).`,
        ],
        flashcards: [
          {
            id: 'mth00044-c2-fc24',
            question: String.raw`Cho $X \sim U[a, b]$ (Phân phối Đều). Viết PDF, CDF, $\mathbb{E}(X)$ và $\mathrm{Var}(X)$?`,
            answer: String.raw`$f(x) = \frac{1}{b-a}$ trên $[a, b]$ ($0$ ngoài khoảng); $F(x) = \frac{x-a}{b-a}$ trên $[a, b]$; $\mathbb{E}(X) = \frac{a+b}{2}$; $\mathrm{Var}(X) = \frac{(b-a)^2}{12}$.`,
            tag: 'Phân phối Đều',
          },
          {
            id: 'mth00044-c2-fc25',
            question: String.raw`Cho $T \sim \exp(\lambda)$ (Phân phối Mũ). Viết PDF, CDF, $P(T > t)$, $\mathbb{E}(T)$ và $\mathrm{Var}(T)$?`,
            answer: String.raw`Với $t \ge 0$: $f(t) = \lambda e^{-\lambda t}$, $F(t) = 1 - e^{-\lambda t}$, $P(T > t) = e^{-\lambda t}$ (bằng $0$ khi $t < 0$); $\mathbb{E}(T) = \frac{1}{\lambda}$ và $\mathrm{Var}(T) = \frac{1}{\lambda^2}$.`,
            tag: 'Phân phối Mũ',
          },
          {
            id: 'mth00044-c2-fc26',
            question: String.raw`Nếu $T \sim \exp(\lambda)$ có tuổi thọ trung bình là $6.25$ năm thì tham số $\lambda$ bằng bao nhiêu?`,
            answer: String.raw`Vì $\mathbb{E}(T) = \frac{1}{\lambda} = 6.25$ nên $\lambda = \frac{1}{6.25} = 0.16$ (lần/năm).`,
            tag: 'Bẫy phân phối Mũ',
          },
          {
            id: 'mth00044-c2-fc27',
            question: String.raw`Số sự kiện trong $1$ giờ tuân theo $P(\lambda)$. Thời gian $T$ (giờ) cho đến sự kiện kế tiếp tuân theo phân phối gì?`,
            answer: String.raw`$T$ tuân theo phân phối Mũ $\exp(\lambda)$ với cùng tham số tốc độ $\lambda$; đặc biệt $P(T > t) = e^{-\lambda t}$ chính là xác suất không có sự kiện nào xảy ra trong khoảng thời gian $t$.`,
            tag: 'Poisson ↔ Mũ',
          },
          {
            id: 'mth00044-c2-fc28',
            question: String.raw`Xe bus đến đều đặn mỗi $15$ phút kể từ $7\text{h}$. Hành khách đến ngẫu nhiên trong $7\text{h}$–$7\text{h}30$. Xác suất chờ ít hơn $5$ phút là bao nhiêu?`,
            answer: String.raw`Khách cần đến trong $(7\text{h}10, 7\text{h}15)$ hoặc $(7\text{h}25, 7\text{h}30)$ $\implies P = \frac{5 + 5}{30} = \frac{1}{3}$.`,
            tag: 'Phân phối Đều',
          },
        ],
      },
      {
        id: 'MTH00044-c2-t6',
        title: 'Phân phối Chuẩn, Định lý Giới hạn Trung tâm & Xấp xỉ Nhị thức bằng Chuẩn',
        summary:
          'Phân phối chuẩn N(μ, σ²), tính chất tuyến tính & tổng biến chuẩn độc lập, chuẩn hóa sang N(0, 1) với hàm Φ(z), quy tắc k-sigma (3-sigma), phân vị chuẩn hóa, Định lý Giới hạn Trung tâm (CLT) và xấp xỉ Nhị thức bằng Chuẩn có hiệu chỉnh liên tục ±0.5.',
        keywords: [
          'phân phối chuẩn',
          'normal distribution',
          'phân phối chuẩn hóa',
          'chuẩn tắc',
          'hàm phi(z)',
          'quy tắc 3-sigma',
          'phân vị chuẩn hóa',
          'định lý giới hạn trung tâm',
          'clt',
          'xấp xỉ chuẩn cho nhị thức',
          'hiệu chỉnh liên tục',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: String.raw`1. Định nghĩa Phân phối Chuẩn (Normal) — $X \sim N(\mu, \sigma^2)$`,
            formula: String.raw`\begin{aligned}
f(x) &= \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right), \qquad -\infty < x < +\infty \\
\mathbb{E}(X) &= \mu, \qquad \mathrm{Var}(X) = \sigma^2
\end{aligned}`,
            condition: String.raw`Tham số $-\infty < \mu < +\infty$ và $\sigma > 0$. Chú ý cực quan trọng: trong ký hiệu $N(\mu, \sigma^2)$, **tham số thứ hai là phương sai $\sigma^2$**, nên độ lệch chuẩn là $\sigma = \sqrt{\sigma^2}$!`,
          },
          {
            type: 'bullets',
            title: 'Tính chất hình học của đồ thị Phân phối Chuẩn (slide tr.58–63)',
            items: [
              String.raw`Đồ thị hàm mật độ có dạng hình cái chuông (bell curve), xác định trên toàn trục $\mathbb{R}$.`,
              String.raw`Phân phối đối xứng qua đường thẳng $x = \mu$.`,
              String.raw`Vị trí trung tâm của phân phối được xác định bởi kỳ vọng $\mu$.`,
              String.raw`Độ phân tán (bề rộng / độ dẹt của hình chuông) được xác định bởi độ lệch tiêu chuẩn $\sigma$: $\sigma$ càng lớn thì chuông càng thấp và trải rộng, $\sigma$ càng nhỏ thì chuông càng cao và nhọn.`,
            ],
          },
          {
            type: 'formula',
            title: '2. Tính "tuyến tính" & Tổ hợp tuyến tính của các BNN Chuẩn độc lập (slide tr.64–67)',
            formula: String.raw`\begin{aligned}
X \sim N(\mu, \sigma^2) &\implies Y = aX + b \sim N(a\mu + b,\ a^2\sigma^2) \qquad (a \neq 0) \\
X_i \sim N(\mu_i, \sigma_i^2)\ \text{(indep., } i = \overline{1, n}\text{)} &\implies \sum_{i=1}^{n} X_i \sim N\left(\sum_{i=1}^{n} \mu_i,\ \sum_{i=1}^{n} \sigma_i^2\right) \\
\text{General:}\quad \sum_{i=1}^{n} a_i X_i + b &\sim N\left(\sum_{i=1}^{n} a_i \mu_i + b,\ \sum_{i=1}^{n} a_i^2 \sigma_i^2\right)
\end{aligned}`,
            condition: String.raw`Trong mệnh đề tổng quát, $a_1, \dots, a_n, b$ là các hằng số sao cho có ít nhất một $a_i \neq 0$ và $X_1, \dots, X_n$ độc lập.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Phân phối Chuẩn hóa (Chuẩn tắc) $Z \sim N(0, 1)$ & Quy ước hàm $\Phi(z)$ HCMUS`,
            formula: String.raw`\begin{aligned}
\Phi(z) &= P(Z \le z) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{z} e^{-\frac{x^2}{2}}\,dx, \qquad Z = \frac{X - \mu}{\sigma} \sim N(0, 1) \\
P(X \le b) &= \Phi\left(\frac{b - \mu}{\sigma}\right), \qquad P(a < X \le b) = \Phi\left(\frac{b - \mu}{\sigma}\right) - \Phi\left(\frac{a - \mu}{\sigma}\right)
\end{aligned}`,
            condition: String.raw`Quy ước của giáo trình HCMUS: $\Phi(z)$ là hàm phân phối tích lũy (CDF) từ $-\infty$ đến $z$, thỏa $\Phi(-z) = 1 - \Phi(z)$ và $\Phi(0) = 0.5$.`,
          },
          {
            type: 'formula',
            title: String.raw`4. Quy tắc $k$-sigma ($k\sigma$), Quy tắc $3$-sigma & Phân vị chuẩn hóa $x_\alpha$`,
            formula: String.raw`\begin{aligned}
P(|X - \mu| \le k\sigma) &= P\left(-k \le \frac{X - \mu}{\sigma} \le k\right) = 2\Phi(k) - 1 \\
k = 3:\quad P(|X - \mu| \le 3\sigma) &= 2\Phi(3) - 1 \approx 0.9973 \\
\alpha\text{-quantile:}\quad P(X \le x_\alpha) &= \alpha \iff x_\alpha = \mu + \sigma z_\alpha \quad (\Phi(z_\alpha) = \alpha)
\end{aligned}`,
            condition: String.raw`Quy tắc $3$-sigma cho thấy hầu như toàn bộ ($99.73\%$) giá trị của BNN chuẩn nằm trong đoạn $[\mu - 3\sigma,\ \mu + 3\sigma]$.`,
          },
          {
            type: 'formula',
            title: '5. Định lý Giới hạn Trung tâm (Central Limit Theorem — CLT, slide tr.76)',
            formula: String.raw`\begin{aligned}
S_n = X_1 + \dots + X_n &\xrightarrow{\;F\;} X \sim N(n\mu,\ n\sigma^2) \\
Z_n = \frac{S_n - n\mu}{\sigma\sqrt{n}} &\xrightarrow{\;F\;} Z \sim N(0, 1) \implies P\left(\frac{S_n - n\mu}{\sigma\sqrt{n}} < x\right) \approx \Phi(x)
\end{aligned}`,
            condition: String.raw`Khi $X_1, \dots, X_n$ độc lập và cùng phân phối với kỳ vọng $\mu$, phương sai $\sigma^2$ hữu hạn và $n \to \infty$ ($n$ đủ lớn).`,
          },
          {
            type: 'formula',
            title: String.raw`6. Xấp xỉ phân phối Nhị thức bằng phân phối Chuẩn (hiệu chỉnh liên tục $\pm 0.5$)`,
            formula: String.raw`\begin{aligned}
P(X \le b) &= P(X \le b + 0.5) \approx \Phi\left(\frac{b + 0.5 - np}{\sqrt{npq}}\right) \\
P(X \ge a) &= P(X \ge a - 0.5) \approx 1 - \Phi\left(\frac{a - 0.5 - np}{\sqrt{npq}}\right) \\
P(a \le X \le b) &\approx \Phi\left(\frac{b + 0.5 - np}{\sqrt{npq}}\right) - \Phi\left(\frac{a - 0.5 - np}{\sqrt{npq}}\right)
\end{aligned}`,
            condition: String.raw`**Điều kiện xấp xỉ (slide HCMUS tr.80):** $np \ge 5$ và $n(1 - p) \ge 5$, với $X \sim B(n, p) \approx N(np, npq)$. Riêng xác suất tại 1 điểm nguyên: $P(X = k) = P(k \le X \le k) \approx \Phi\left(\frac{k + 0.5 - np}{\sqrt{npq}}\right) - \Phi\left(\frac{k - 0.5 - np}{\sqrt{npq}}\right)$.`,
          },
          {
            type: 'diagram',
            title: 'Sơ đồ quyết định chọn phân phối & điều kiện xấp xỉ Chương 2',
            mermaid: `flowchart TD
    Q["Xác định bản chất BNN X"] --> R["Rời rạc (đếm)"]
    Q --> L["Liên tục (đo)"]
    R --> R1["1 phép thử: Bernoulli B(1, p)"]
    R --> R2["n phép thử độc lập: Nhị thức B(n, p)"]
    R --> R3["Đếm theo thời gian/không gian: Poisson P(lambda)"]
    R2 --> A1["n >= 100, p <= 0.01, np <= 20 -> Xấp xỉ Poisson(np)"]
    R2 --> A2["np >= 5 và n(1-p) >= 5 -> Xấp xỉ Chuẩn N(np, npq) +/- 0.5"]
    L --> L1["Đều trên [a, b]: Uniform U[a, b]"]
    L --> L2["Thời gian chờ / tuổi thọ: Mũ exp(lambda)"]
    L --> L3["Hình chuông đối xứng: Chuẩn N(mu, sigma^2)"]`,
          },
          {
            type: 'table',
            title: 'Bảng Cheat Sheet Tổng hợp toàn bộ 6 phân phối thường dùng trong Chương 2',
            headers: ['Phân phối', 'Ký hiệu', 'PMF / PDF', String.raw`$\mathbb{E}(X)$`, String.raw`$\mathrm{Var}(X)$`],
            rows: [
              [
                'Bernoulli',
                String.raw`$B(1, p)$`,
                String.raw`$P(1)=p,\ P(0)=q$`,
                String.raw`$p$`,
                String.raw`$pq$`,
              ],
              [
                'Nhị thức',
                String.raw`$B(n, p)$`,
                String.raw`$C_n^k p^k q^{n-k}\ (k=0..n)$`,
                String.raw`$np$`,
                String.raw`$npq$`,
              ],
              [
                'Poisson',
                String.raw`$P(\lambda)$`,
                String.raw`$\frac{e^{-\lambda}\lambda^x}{x!}\ (x=0,1,\dots)$`,
                String.raw`$\lambda$`,
                String.raw`$\lambda$`,
              ],
              [
                'Đều',
                String.raw`$U[a, b]$`,
                String.raw`$\frac{1}{b-a}$ trên $[a, b]$`,
                String.raw`$\frac{a+b}{2}$`,
                String.raw`$\frac{(b-a)^2}{12}$`,
              ],
              [
                'Mũ',
                String.raw`$\exp(\lambda)$`,
                String.raw`$\lambda e^{-\lambda t}\ (t \ge 0)$`,
                String.raw`$\frac{1}{\lambda}$`,
                String.raw`$\frac{1}{\lambda^2}$`,
              ],
              [
                'Chuẩn',
                String.raw`$N(\mu, \sigma^2)$`,
                String.raw`$\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$`,
                String.raw`$\mu$`,
                String.raw`$\sigma^2$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Quy tắc nhớ hiệu chỉnh liên tục $\pm 0.5$ không bao giờ nhầm`,
              content: String.raw`[Gợi ý tư duy] Hãy hình dung mỗi số nguyên $k$ của phân phối Nhị thức là một **cột hình chữ nhật rộng $1$ đơn vị trải từ $k - 0.5$ đến $k + 0.5$**. Muốn **bao trọn** cột $b$ khi lấy $X \le b$ thì phải nới sang phải thành $b + 0.5$; muốn **bao trọn** cột $a$ khi lấy $X \ge a$ thì phải nới sang trái thành $a - 0.5$. Nếu đề cho dấu ngặt như $X > 8$ (số nguyên!), hãy đổi ngay sang dấu có bằng **$X \ge 9$** rồi mới nới sang trái thành $9 - 0.5 = 8.5$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Cảnh giác với định nghĩa $\Phi(z)$ giữa các giáo trình!`,
              content: String.raw`[Gợi ý tư duy] Trong giáo trình này (HCMUS), $\Phi(z) = P(Z \le z) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^z e^{-x^2/2}\,dx$ nên $\Phi(0) = 0.5$, $\Phi(+\infty) = 1$, $\Phi(-z) = 1 - \Phi(z)$ và $P(-k \le Z \le k) = 2\Phi(k) - 1$. Đừng nhầm với hàm Laplace $\Phi_0(z) = \int_0^z$ ở một số sách cũ (nơi $\Phi_0(0) = 0$ và $P(-k \le Z \le k) = 2\Phi_0(k)$)!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Chứng minh quy tắc $k$-sigma từ tính đối xứng của $N(0, 1)$`,
              formula: String.raw`\begin{aligned}
P(|X - \mu| \le k\sigma) &= P\left(-k \le \frac{X - \mu}{\sigma} \le k\right) = \Phi(k) - \Phi(-k) \\
&= \Phi(k) - \left[1 - \Phi(k)\right] = 2\Phi(k) - 1
\end{aligned}`,
              condition: String.raw`Sử dụng tính đối xứng $\Phi(-k) = 1 - \Phi(k)$. Với $k = 1, 2, 3$: $68.27\%$, $95.45\%$, $99.73\%$.`,
            },
            {
              type: 'bullets',
              title: String.raw`Các mốc phân vị chuẩn tắc $Z \sim N(0, 1)$ cần nhớ nhanh khi giải bài toán ngược`,
              items: [
                String.raw`$\Phi(0) = 0.5000 \implies z_{0.5} = 0$.`,
                String.raw`$\Phi(1.645) \approx 0.9500$ (chính xác $1.6449$); $\Phi(1.96) \approx 0.9750$; $\Phi(2.576) \approx 0.9950$ (tra bảng 2 chữ số hay lấy $2.58$).`,
                String.raw`Đối xứng $P(-z < Z < z) = 1 - \alpha \iff 2\Phi(z) - 1 = 1 - \alpha \iff \Phi(z) = 1 - \frac{\alpha}{2}$. Ví dụ: $95\% \to z = 1.96$; $99\% \to z = 2.576$.`,
              ],
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho $X \sim N(\mu, \sigma^2)$ (ví dụ $N(10, 4)$) và hỏi xác suất $P(X < b)$, $P(X > a)$ hoặc $P(a < X < b)$.`,
              method: String.raw`Lấy ngay $\sigma = \sqrt{\sigma^2}$ (với $N(10, 4)$ thì $\sigma = 2$, KHÔNG phải $4$!), chuẩn hóa $z = \frac{x - \mu}{\sigma}$ rồi dùng $\Phi(z)$ và $\Phi(-z) = 1 - \Phi(z)$.`,
              note: String.raw`Vẽ nhanh phác thảo đường cong hình chuông để ước lượng xác suất $> 0.5$ hay $< 0.5$ nhằm tránh sai dấu!`,
            },
            {
              signal:
                String.raw`Đề cho xác suất và hỏi ngược tìm $x$ (ví dụ $P(X < x) = 0.95$ hoặc $P(-x < X - \mu < x) = 0.95$).`,
              method: String.raw`Đưa về $\Phi(z) = p$, tra bảng ngược tìm $z$ (chú ý nếu $p < 0.5$ thì $z < 0$ và tra $\Phi(-z) = 1 - p$), rồi giải $\frac{x - \mu}{\sigma} = z \implies x = \mu + \sigma z$.`,
              note: String.raw`Với dạng đối xứng $P(-x < X - \mu < x) = \gamma$: lập tức dùng $2\Phi(x/\sigma) - 1 = \gamma \implies \Phi(x/\sigma) = \frac{1 + \gamma}{2}$.`,
            },
            {
              signal:
                String.raw`Đề cho mô hình Nhị thức $B(n, p)$ với $n$ lớn mà $np \ge 5$ và $n(1-p) \ge 5$ (đặc biệt khi $np > 20$ nên Poisson không còn tiện).`,
              method: String.raw`Tính $\mu = np$, $\sigma = \sqrt{npq}$, đổi mọi dấu ngặt $(<, >)$ sang dấu có bằng $(\le, \ge)$ trên tập nguyên, áp dụng hiệu chỉnh liên tục $\pm 0.5$ rồi chuẩn hóa về $\Phi(z)$.`,
              note: String.raw`Cẩn thận $P(X > 8) = P(X \ge 9) \to P(X \ge 8.5)$ và $P(X = 5) \to P(4.5 \le X \le 5.5)$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c2-ex32',
            title: String.raw`Ví dụ 16 (Phân phối Chuẩn): Tính 5 xác suất cơ bản với $X \sim N(10, 4)$`,
            difficulty: 'basic',
            problem: String.raw`Cho $X \sim N(10, 4)$, tính các xác suất sau:
a) $P(X < 13)$
b) $P(X > 9)$
c) $P(6 < X < 14)$
d) $P(2 < X < 4)$
e) $P(-2 < X < 8)$`,
            thinkingSteps: [
              String.raw`Đọc tham số thật cẩn thận: $X \sim N(10, 4)$ nghĩa là $\mu = 10$ và $\sigma^2 = 4 \implies \sigma = \sqrt{4} = 2$.`,
              String.raw`Chuẩn hóa $Z = \frac{X - 10}{2} \sim N(0, 1)$ cho từng câu rồi dùng bảng chuẩn tắc $\Phi(z)$ và tính đối xứng $\Phi(-z) = 1 - \Phi(z)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Chuẩn hóa và tính lần lượt 5 câu a–e ($\mu = 10,\ \sigma = 2$)`,
                formula: String.raw`\begin{aligned}
\text{a)}\quad P(X < 13) &= \Phi\left(\frac{13 - 10}{2}\right) = \Phi(1.5) \approx 0.9332 \\
\text{b)}\quad P(X > 9) &= 1 - \Phi\left(\frac{9 - 10}{2}\right) = 1 - \Phi(-0.5) = \Phi(0.5) \approx 0.6915 \\
\text{c)}\quad P(6 < X < 14) &= \Phi\left(\frac{14 - 10}{2}\right) - \Phi\left(\frac{6 - 10}{2}\right) = \Phi(2) - \Phi(-2) = 2\Phi(2) - 1 \\
&\approx 2(0.97725) - 1 = 0.9545 \\
\text{d)}\quad P(2 < X < 4) &= \Phi\left(\frac{4 - 10}{2}\right) - \Phi\left(\frac{2 - 10}{2}\right) = \Phi(-3) - \Phi(-4) = \Phi(4) - \Phi(3) \\
&\approx 0.999968 - 0.998650 \approx 0.0013 \\
\text{e)}\quad P(-2 < X < 8) &= \Phi\left(\frac{8 - 10}{2}\right) - \Phi\left(\frac{-2 - 10}{2}\right) = \Phi(-1) - \Phi(-6) = \Phi(6) - \Phi(1) \\
&\approx 1 - 0.841345 \approx 0.1587
\end{aligned}`,
                condition: String.raw`Với $z = 6$, $\Phi(6) \approx 0.999999999 \approx 1$ nên $\Phi(-6) \approx 0$.`,
              },
            ],
            pitfalls: [
              String.raw`Chia cho $\sigma^2 = 4$ thay vì $\sigma = 2$ khi chuẩn hóa — lỗi phổ biến nhất toàn chương!`,
              String.raw`Ở câu (d), tính nhầm $\Phi(-3) - \Phi(-4) = \Phi(3) - \Phi(4) < 0$ (đúng phải là $[1-\Phi(3)] - [1-\Phi(4)] = \Phi(4) - \Phi(3) > 0$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex33',
            title: String.raw`Ví dụ 17 (Bài toán ngược — Phân vị Chuẩn): Tìm $x$ với $X \sim N(10, 4)$`,
            difficulty: 'medium',
            problem: String.raw`Cho $X \sim N(10, 4)$, tìm $x$ sao cho:
a) $P(X > x) = 0.5$
b) $P(X < x) = 0.95$
c) $P(x < X < 10) = 0.2$
d) $P(-x < X - 10 < x) = 0.95$
e) $P(-x < X - 10 < x) = 0.99$`,
            thinkingSteps: [
              String.raw`Ta có $\mu = 10$ và $\sigma = 2$, chuẩn hóa $Z = \frac{X - 10}{2} \sim N(0, 1)$.`,
              String.raw`Câu (a) & (b): đưa về dạng $\Phi(z) = p$ rồi tra ngược bảng chuẩn tắc.`,
              String.raw`Câu (c): dùng $P(x < X < 10) = \Phi(0) - \Phi\left(\frac{x-10}{2}\right) = 0.5 - \Phi\left(\frac{x-10}{2}\right) = 0.2 \implies \Phi\left(\frac{x-10}{2}\right) = 0.3$.`,
              String.raw`Câu (d) & (e): đây chính là dạng quy tắc $k$-sigma $P\left(|X - 10| < x\right) = 2\Phi\left(\frac{x}{2}\right) - 1 = \gamma$ (với $x > 0$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Giải 5 câu (a)–(e) bằng tra bảng ngược phân vị chuẩn tắc',
                formula: String.raw`\begin{aligned}
\text{a)}\quad P(X > x) = 0.5 &\iff \Phi\left(\frac{x - 10}{2}\right) = 0.5 \implies \frac{x - 10}{2} = 0 \implies x = 10 \\
\text{b)}\quad P(X < x) = 0.95 &\iff \Phi\left(\frac{x - 10}{2}\right) = 0.95 \implies \frac{x - 10}{2} \approx 1.6449 \implies x \approx 13.2897 \\
\text{c)}\quad P(x < X < 10) = 0.2 &\iff \Phi(0) - \Phi\left(\frac{x - 10}{2}\right) = 0.2 \iff \Phi\left(\frac{x - 10}{2}\right) = 0.3 \\
&\implies \frac{x - 10}{2} = -\Phi^{-1}(0.7) \approx -0.5244 \implies x \approx 8.9512 \\
\text{d)}\quad P(-x < X - 10 < x) = 0.95 &\iff 2\Phi\left(\frac{x}{2}\right) - 1 = 0.95 \iff \Phi\left(\frac{x}{2}\right) = 0.975 \\
&\implies \frac{x}{2} \approx 1.9600 \implies x \approx 3.9200 \\
\text{e)}\quad P(-x < X - 10 < x) = 0.99 &\iff 2\Phi\left(\frac{x}{2}\right) - 1 = 0.99 \iff \Phi\left(\frac{x}{2}\right) = 0.995 \\
&\implies \frac{x}{2} \approx 2.5758 \implies x \approx 5.1517
\end{aligned}`,
                condition: String.raw`Nếu dùng bảng tra 2 chữ số thập phân phổ biến: $z_{0.95} \approx 1.645 \to x \approx 13.29$; $z_{0.7} \approx 0.52 \to x \approx 8.96$; $z_{0.975} \approx 1.96 \to x \approx 3.92$; $z_{0.995} \approx 2.58 \to x \approx 5.16$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (c), tra nhầm $\Phi(z) = 0.2$ thay vì $\Phi(z) = 0.5 - 0.2 = 0.3$, hoặc quên dấu âm khi $z < 0$ (vì $x < 10$ nên chắc chắn $z < 0$).`,
              String.raw`Ở câu (d), dùng nhầm $z_{0.95} = 1.645$ (1 đuôi) thay vì $z_{0.975} = 1.96$ (2 đuôi đối xứng!).`,
            ],
          },
          {
            id: 'mth00044-c2-ex34',
            title: 'Ví dụ 18 (Xấp xỉ Nhị thức bằng Chuẩn): 16 triệu bit trên kênh truyền tín hiệu số',
            difficulty: 'medium',
            problem: String.raw`Trong một kênh truyền hình tín hiệu số, biết rằng xác suất một bit bị lỗi khi truyền là $1 \times 10^{-5}$. Nếu $16$ triệu bit được truyền đi, hỏi xác suất có nhiều nhất $150$ lỗi là bao nhiêu?`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số bit bị lỗi trong $n = 16 \times 10^6$ bit với $p = 10^{-5} \implies X \sim B(16 \times 10^6,\ 10^{-5})$.`,
              String.raw`Kiểm tra điều kiện xấp xỉ: $np = 160 \ge 5$ và $n(1 - p) = 15{,}999{,}840 \ge 5$ (chú ý $np = 160 > 20$ nên dùng xấp xỉ **Chuẩn**, không dùng Poisson!).`,
              String.raw`Tính $\mu = np = 160$, $\sigma = \sqrt{npq} = \sqrt{160(1 - 10^{-5})} \approx 12.6490$.`,
              String.raw`Áp dụng hiệu chỉnh liên tục cho $P(X \le 150) \approx P(X \le 150.5)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Xấp xỉ Chuẩn $N(160,\ 159.9984)$ có hiệu chỉnh liên tục`,
                formula: String.raw`\begin{aligned}
\mu &= np = 16 \times 10^6 \times 10^{-5} = 160 \\
\sigma &= \sqrt{np(1 - p)} = \sqrt{160 \times 0.99999} \approx 12.6490 \\
P(X \le 150) &\approx \Phi\left(\frac{150 + 0.5 - 160}{12.6490}\right) = \Phi(-0.7510) \approx 0.2263
\end{aligned}`,
                condition: String.raw`Khi làm tròn $z \approx -0.75$ để tra bảng $2$ chữ số thập phân: $\Phi(-0.75) = 1 - \Phi(0.75) \approx 1 - 0.7734 = 0.2266$.`,
              },
            ],
            pitfalls: [
              String.raw`Thấy $p = 10^{-5}$ nhỏ nên vội dùng xấp xỉ Poisson mà quên kiểm tra $np = 160 \gg 20$ (tính tổng $151$ số hạng Poisson bằng tay là bất khả thi!).`,
              String.raw`Quên lấy căn bậc hai cho $\sigma = \sqrt{npq}$ (chia cho $160$ thay vì $\sqrt{160}$).`,
            ],
          },
          {
            id: 'mth00044-c2-ex35',
            title: String.raw`Ví dụ 19 (Xấp xỉ Chuẩn có hiệu chỉnh liên tục tại biên $np = 5$): Truyền $n = 50$ bit, $p = 0.1$`,
            difficulty: 'hard',
            problem: String.raw`Tiếp theo Ví dụ 18, giả sử truyền đi $n = 50$ bit và xác suất một bit bị lỗi là $p = 0.1$. Tính các xác suất sau:
a) Có nhiều nhất $2$ lỗi bị sai.
b) Có nhiều hơn $8$ lỗi bị sai.
c) Có đúng $5$ lỗi bị sai.`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số bit bị lỗi $\implies X \sim B(50, 0.1)$. Kiểm tra điều kiện xấp xỉ Chuẩn: $np = 50 \times 0.1 = 5 \ge 5$ và $n(1-p) = 45 \ge 5$ (đạt đúng ngưỡng điều kiện!).`,
              String.raw`Tính $\mu = np = 5$ và $\sigma = \sqrt{npq} = \sqrt{50 \times 0.1 \times 0.9} = \sqrt{4.5} \approx 2.1213$.`,
              String.raw`Áp dụng chuẩn xác hiệu chỉnh liên tục cho từng trường hợp: (a) $X \le 2 \to X \le 2.5$; (b) $X > 8 \iff X \ge 9 \to X \ge 8.5$; (c) $X = 5 \to 4.5 \le X \le 5.5$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tham số xấp xỉ Chuẩn & giải 3 câu có hiệu chỉnh liên tục',
                formula: String.raw`\begin{aligned}
\mu &= np = 5, \qquad \sigma = \sqrt{npq} = \sqrt{4.5} \approx 2.1213 \\
\text{a)}\quad P(X \le 2) &\approx \Phi\left(\frac{2.5 - 5}{2.1213}\right) = \Phi(-1.1785) \approx 0.1193 \quad (\text{tra } z=-1.18 \to 0.1190) \\
\text{b)}\quad P(X > 8) &= P(X \ge 9) \approx 1 - \Phi\left(\frac{8.5 - 5}{2.1213}\right) = 1 - \Phi(1.6499) \approx 0.0495 \\
\text{c)}\quad P(X = 5) &\approx \Phi\left(\frac{5.5 - 5}{2.1213}\right) - \Phi\left(\frac{4.5 - 5}{2.1213}\right) = 2\Phi(0.2357) - 1 \approx 0.1863
\end{aligned}`,
                condition: String.raw`Đối chiếu với xác suất Nhị thức chính xác $B(50, 0.1)$: (a) $0.1117$; (b) $0.0579$; (c) $0.1849$ — thấy rõ hiệu chỉnh liên tục $\pm 0.5$ giúp tính được cả xác suất tại $1$ điểm $P(X=5)$ rất sát!`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (b), thấy $P(X > 8)$ lại lấy $8 - 0.5 = 7.5$! Vì $X$ nguyên nên $X > 8$ là $X \ge 9$, nới trái $0.5$ phải ra $9 - 0.5 = 8.5$.`,
              String.raw`Ở câu (c), nếu quên hiệu chỉnh liên tục thì với BNN liên tục $P(X = 5) = 0$ (vô nghĩa!); bắt buộc dùng đoạn $[4.5,\ 5.5]$.`,
            ],
          },
          {
            id: 'mth00044-c2-ex36',
            title: String.raw`Ví dụ 20 (Xấp xỉ Chuẩn trên đoạn $[a, b]$): Bầu cử chọn ngẫu nhiên 200 người`,
            difficulty: 'medium',
            problem: String.raw`Trong một cuộc bầu cử ở một thành phố, biết rằng $40\%$ người dân ủng hộ ứng cử viên A. Chọn ngẫu nhiên $200$ người, hỏi xác suất gặp được từ $76$ đến $120$ người ủng hộ ứng cử viên A là bao nhiêu?`,
            thinkingSteps: [
              String.raw`Gọi $X$ là số người ủng hộ ứng cử viên A trong $200$ người được chọn $\implies X \sim B(200, 0.4)$.`,
              String.raw`Kiểm tra điều kiện xấp xỉ Chuẩn: $np = 200 \times 0.4 = 80 \ge 5$ và $n(1 - p) = 200 \times 0.6 = 120 \ge 5$.`,
              String.raw`Tính $\mu = 80$, $\sigma = \sqrt{200 \times 0.4 \times 0.6} = \sqrt{48} \approx 6.9282$.`,
              String.raw`Hiệu chỉnh liên tục hai đầu đoạn: $P(76 \le X \le 120) \approx P(75.5 \le X \le 120.5)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Tính $P(76 \le X \le 120)$ bằng xấp xỉ Chuẩn $N(80, 48)$`,
                formula: String.raw`\begin{aligned}
\mu &= np = 80, \qquad \sigma = \sqrt{npq} = \sqrt{48} \approx 6.9282 \\
P(76 \le X \le 120) &\approx \Phi\left(\frac{120.5 - 80}{6.9282}\right) - \Phi\left(\frac{75.5 - 80}{6.9282}\right) \\
&= \Phi(5.8457) - \Phi(-0.6495) \\
&\approx 1 - \left[1 - \Phi(0.6495)\right] = \Phi(0.6495) \approx 0.7420
\end{aligned}`,
                condition: String.raw`Nếu làm tròn $z = -0.65$ khi tra bảng $2$ chữ số thập phân: $1 - \Phi(-0.65) = \Phi(0.65) \approx 0.7422$.`,
              },
            ],
            pitfalls: [
              String.raw`Hiệu chỉnh nhầm chiều thành $[76.5,\ 119.5]$ (thu hẹp đoạn thay vì mở rộng đoạn $[75.5,\ 120.5]$ để bao trọn hai đầu mút $76$ và $120$!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Luôn nhớ $X \sim N(\mu, \sigma^2)$ có tham số thứ hai là **phương sai $\sigma^2$**, nên chuẩn hóa phải chia cho $\sigma = \sqrt{\sigma^2}$.`,
          String.raw`Nắm chắc quy ước $\Phi(z) = P(Z \le z) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^z e^{-x^2/2}\,dx$, $\Phi(-z) = 1 - \Phi(z)$ và quy tắc $3\sigma$: $2\Phi(3) - 1 \approx 0.9973$.`,
          String.raw`Thuộc công thức tổ hợp tuyến tính các BNN chuẩn độc lập: $\sum a_i X_i + b \sim N(\sum a_i \mu_i + b,\ \sum a_i^2 \sigma_i^2)$.`,
          String.raw`Kiểm tra điều kiện $np \ge 5,\ n(1-p) \ge 5$ và áp dụng đúng hiệu chỉnh liên tục $\pm 0.5$ khi xấp xỉ Nhị thức bằng Chuẩn.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c2-fc29',
            question: String.raw`Viết hàm mật độ PDF, $\mathbb{E}(X)$ và $\mathrm{Var}(X)$ của phân phối Chuẩn $X \sim N(\mu, \sigma^2)$?`,
            answer: String.raw`$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$ với $x \in \mathbb{R}$; $\mathbb{E}(X) = \mu$; $\mathrm{Var}(X) = \sigma^2$.`,
            tag: 'Phân phối Chuẩn',
          },
          {
            id: 'mth00044-c2-fc30',
            question: String.raw`Nếu $X_1 \sim N(\mu_1, \sigma_1^2)$ và $X_2 \sim N(\mu_2, \sigma_2^2)$ độc lập, thì $Y = a_1 X_1 + a_2 X_2 + b$ (với $a_1^2 + a_2^2 > 0$) có phân phối gì?`,
            answer: String.raw`$Y \sim N\left(a_1\mu_1 + a_2\mu_2 + b,\ a_1^2\sigma_1^2 + a_2^2\sigma_2^2\right)$. Đặc biệt khi trừ $X_1 - X_2$, phương sai vẫn là $\sigma_1^2 + \sigma_2^2$!`,
            tag: 'Tính tuyến tính',
          },
          {
            id: 'mth00044-c2-fc31',
            question: String.raw`Định nghĩa hàm $\Phi(z)$ trong slide HCMUS và công thức quy đổi $P(a < X \le b)$ cho $X \sim N(\mu, \sigma^2)$?`,
            answer: String.raw`$\Phi(z) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^z e^{-x^2/2}\,dx = P(Z \le z)$, với $Z = \frac{X-\mu}{\sigma} \sim N(0, 1)$. Khi đó $P(a < X \le b) = \Phi\left(\frac{b-\mu}{\sigma}\right) - \Phi\left(\frac{a-\mu}{\sigma}\right)$.`,
            tag: 'Chuẩn hóa',
          },
          {
            id: 'mth00044-c2-fc32',
            question: String.raw`Phát biểu Quy tắc $k$-sigma và giá trị số của Quy tắc $3$-sigma?`,
            answer: String.raw`$P(|X - \mu| \le k\sigma) = 2\Phi(k) - 1$. Với $k = 3$: $P(|X - \mu| \le 3\sigma) = 2\Phi(3) - 1 \approx 0.9973$ ($99.73\%$).`,
            tag: 'Quy tắc 3-sigma',
          },
          {
            id: 'mth00044-c2-fc33',
            question: String.raw`Định nghĩa phân vị chuẩn hóa mức $\alpha$ (ký hiệu $x_\alpha$) của $X \sim N(\mu, \sigma^2)$?`,
            answer: String.raw`Là giá trị $x_\alpha$ thỏa $P(X \le x_\alpha) = \alpha$, tương đương $x_\alpha = \mu + \sigma z_\alpha$ với $\Phi(z_\alpha) = \alpha$.`,
            tag: 'Phân vị chuẩn',
          },
          {
            id: 'mth00044-c2-fc34',
            question: String.raw`Nội dung Định lý Giới hạn Trung tâm (CLT) cho tổng $S_n = X_1 + \dots + X_n$?`,
            answer: String.raw`Nếu $X_1, \dots, X_n$ độc lập, cùng phân phối với kỳ vọng $\mu$ và phương sai $\sigma^2$ hữu hạn thì khi $n \to \infty$: $S_n \to_F N(n\mu, n\sigma^2)$ hay $Z_n = \frac{S_n - n\mu}{\sigma\sqrt{n}} \to_F N(0, 1)$.`,
            tag: 'CLT',
          },
          {
            id: 'mth00044-c2-fc35',
            question: String.raw`Điều kiện xấp xỉ $B(n, p)$ bằng phân phối Chuẩn $N(np, npq)$ và công thức hiệu chỉnh liên tục cho $P(X \le b)$ và $P(X \ge a)$?`,
            answer: String.raw`Điều kiện: $np \ge 5$ và $n(1 - p) \ge 5$. Hiệu chỉnh liên tục: $P(X \le b) \approx \Phi\left(\frac{b + 0.5 - np}{\sqrt{npq}}\right)$ và $P(X \ge a) \approx 1 - \Phi\left(\frac{a - 0.5 - np}{\sqrt{npq}}\right)$.`,
            tag: 'Xấp xỉ Chuẩn',
          },
          {
            id: 'mth00044-c2-fc36',
            question: String.raw`Khi xấp xỉ $B(n, p)$ bằng Chuẩn, cách hiệu chỉnh liên tục đúng cho $P(X > 8)$ và $P(X = 5)$ là gì?`,
            answer: String.raw`Đổi $P(X > 8) = P(X \ge 9) \approx P(X_{\text{norm}} \ge 8.5)$ và $P(X = 5) \approx P(4.5 \le X_{\text{norm}} \le 5.5)$.`,
            tag: 'Hiệu chỉnh liên tục',
          },
        ],
      },
    ],
  },
];
