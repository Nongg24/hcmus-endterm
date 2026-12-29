import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';

export const PHY00002: Subject = {
  code: 'PHY00002',
  name: 'Vật lý đại cương 2 (Điện từ - Quang)',
  shortName: 'VLĐC 2',
  category: 'physics',
  accentColor: 'orange',
  exam: EXAM_SCHEDULE.PHY00002,
  hasTheoryUploaded: false,
  chapters: [
    {
      id: 'phy00002-c1',
      number: 1,
      title: 'Tĩnh điện học & Định lý Gauss cho Điện trường',
      topics: [
        {
          id: 'phy00002-c1-gauss-law',
          title: 'Định lý Gauss (Điện thông) & Tính cường độ điện trường đối xứng',
          summary:
            'Sử dụng tích phân mặt kín của định lý Gauss để tính nhanh cường độ điện trường cho các hệ phân bố điện tích đối xứng cầu, trụ và phẳng.',
          keywords: [
            'định lý gauss',
            'điện thông',
            'tích phân mặt kín',
            'cường độ điện trường',
            'mật độ điện tích khối',
            'quả cầu tích điện đều',
            'vật dẫn cân bằng tĩnh điện',
          ],
          isSample: true,
          coreTheory: [
            {
              type: 'callout',
              variant: 'info',
              title: 'Dữ liệu mẫu kiểm thử UI (chưa nạp tài liệu lý thuyết gốc)',
              content:
                'Chủ đề mẫu kiểm thử công thức vectơ, tích phân mặt kín (`\\oint`), chứng minh nhiều dòng (`aligned`) và tính toán vật lý có đơn vị chuẩn SI.',
            },
            {
              type: 'formula',
              title: 'Định lý Gauss dạng tích phân và dạng vi phân (Phương trình Maxwell thứ nhất)',
              formula: String.raw`\Phi_E = \oint_S \vec{E} \cdot d\vec{A} = \frac{Q_{\text{in}}}{\varepsilon_0}, \qquad \nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0}`,
              condition: String.raw`Trong chân không: $\varepsilon_0 \approx 8.854 \times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$, $k_e = \frac{1}{4\pi\varepsilon_0} \approx 9.0 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$.`,
            },
            {
              type: 'bullets',
              title: 'Quy trình 4 bước giải bài toán bằng Định lý Gauss',
              items: [
                '1. **Nhận diện đối xứng** của phân bố điện tích (cầu, trụ dài vô hạn, mặt phẳng vô hạn) để xác định phương của $\\vec{E}$.',
                '2. **Chọn mặt Gauss kín $S$** đi qua điểm cần tính sao cho trên từng phần mặt, $\\vec{E}$ hoặc song song $d\\vec{A}$ (độ lớn $E$ không đổi) hoặc vuông góc $d\\vec{A}$ (điện thông bằng $0$).',
                '3. **Tính tổng điện tích $Q_{\\text{in}}$ nằm bên trong mặt $S$** (tích phân mật độ $\\lambda, \\sigma, \\rho$ chỉ trên phần thể tích bên trong $S$).',
                '4. **Cân bằng** $\\oint_S \\vec{E} \\cdot d\\vec{A} = Q_{\\text{in}} / \\varepsilon_0$ để rút ra $E(r)$.',
              ],
            },
            {
              type: 'table',
              title: 'Bảng tra cứu nhanh $E(r)$ cho 3 dạng đối xứng kinh điển',
              headers: ['Hệ phân bố điện tích', 'Mặt Gauss chọn', 'Cường độ điện trường $E$'],
              rows: [
                [
                  'Quả cầu điện môi đặc tích điện đều ($Q, R$), trong ($r < R$)',
                  'Mặt cầu đồng tâm bán kính $r$',
                  String.raw`$E = k_e \frac{Q r}{R^3} = \frac{\rho r}{3\varepsilon_0}$`,
                ],
                [
                  String.raw`Quả cầu tích điện đối xứng cầu ($Q, R$), ngoài ($r \ge R$)`,
                  'Mặt cầu đồng tâm bán kính $r$',
                  String.raw`$E = k_e \frac{Q}{r^2} = \frac{Q}{4\pi\varepsilon_0 r^2}$`,
                ],
                [
                  String.raw`Dây dẫn thẳng dài vô hạn, mật độ dài $\lambda$`,
                  'Mặt trụ đồng trục bán kính $r$, dài $L$',
                  String.raw`$E = \frac{\lambda}{2\pi\varepsilon_0 r}$`,
                ],
                [
                  String.raw`Mặt phẳng vô hạn tích điện đều, mật độ mặt $\sigma$`,
                  'Hình trụ vuông góc mặt phẳng (2 đáy $A$)',
                  String.raw`$E = \frac{|\sigma|}{2\varepsilon_0}$ (đều, không phụ thuộc $r$)`,
                ],
              ],
            },
          ],
          intuitionAndThinking: {
            conceptIntuition: [
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Định lý Gauss là "định luật đếm số đường sức thoát ra khỏi mặt kín"',
                content:
                  '[Gợi ý tư duy] Mọi điện tích nằm **bên ngoài** mặt kín $S$ đều có đường sức đi vào mặt bao nhiêu thì đi ra bấy nhiêu nên đóng góp điện thông ròng bằng $0$. Do đó tổng điện thông $\\Phi_E$ chỉ phụ thuộc vào điện tích **$Q_{\\text{in}}$ bên trong** — dù $Q_{\\text{in}}$ đặt lệch tâm hay mặt $S$ méo mó. Tuy nhiên, ta chỉ rút được $E$ ra khỏi dấu tích phân khi chọn được mặt $S$ có tính đối xứng hoàn hảo!',
              },
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Quả cầu điện môi vs Quả cầu kim loại (vật dẫn)',
                content:
                  '[Gợi ý tư duy] Ở trạng thái cân bằng tĩnh điện, **bên trong vật dẫn điện trường luôn bằng $0$** và toàn bộ điện tích dạt ra bề mặt ngoài. Ngược lại, trong **điện môi** tích điện đều theo thể tích, điện tích phân bố khắp bên trong nên $E(r)$ tăng tuyến tính từ $0$ tại tâm đến cực đại tại bề mặt $r = R$.',
              },
            ],
            derivations: [
              {
                type: 'formula',
                title: 'Thiết lập công thức $E(r)$ bên trong và bên ngoài quả cầu điện môi đặc',
                formula: String.raw`\begin{aligned}
\rho &= \frac{Q}{\frac{4}{3}\pi R^3} \\
\text{For } r < R:\quad Q_{\text{in}} &= \rho \cdot \frac{4}{3}\pi r^3 = Q\left(\frac{r}{R}\right)^3 \\
\oint_S \vec{E}\cdot d\vec{A} &= E(r)\cdot 4\pi r^2 = \frac{Q r^3}{\varepsilon_0 R^3} \implies E(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q r}{R^3} \\
\text{For } r \ge R:\quad Q_{\text{in}} &= Q \implies E(r)\cdot 4\pi r^2 = \frac{Q}{\varepsilon_0} \implies E(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}
\end{aligned}`,
                condition: String.raw`Kiểm tra tính liên tục tại biên $r = R$: cả hai nhánh đều cho $E(R) = k_e Q / R^2$.`,
              },
            ],
            patterns: [
              {
                signal:
                  'Đề cho vật cầu/trụ/phẳng có mật độ điện tích phụ thuộc bán kính $\\rho(r) = A r$ hoặc $\\rho = \\text{const}$.',
                method: 'Tính $Q_{\\text{in}} = \\int_0^r \\rho(r\')\\,4\\pi r\'^2\\,dr\'$ (đối xứng cầu) hoặc $\\int_0^r \\rho(r\')\\,2\\pi r\' L\\,dr\'$ (đối xứng trụ) rồi thay vào Gauss.',
                note: 'Chú ý phân biệt phần tử thể tích cầu $dV = 4\\pi r^2 dr$ và trụ $dV = 2\\pi r L dr$.',
              },
              {
                signal:
                  'Đề hỏi điện thông qua một mặt phẳng hữu hạn (ví dụ một mặt của hình lập phương có điện tích $q$ đặt tại tâm).',
                method: 'Tận dụng tính đối xứng hình học: tổng điện thông qua 6 mặt bằng $q / \\varepsilon_0 \\implies$ mỗi mặt bằng $q / (6\\varepsilon_0)$.',
                note: 'Không cần tính tích phân mặt phức tạp khi có thể khai thác đối xứng.',
              },
              {
                signal:
                  'Đề cho vỏ cầu dẫn điện rỗng bao quanh điện tích điểm $q$ ở tâm.',
                method: 'Dùng $E = 0$ bên trong thành vật dẫn để suy ra điện tích cảm ứng mặt trong $q_{\\text{in}} = -q$, và bảo toàn điện tích để tìm mặt ngoài.',
                note: 'Mặt Gauss đặt ngay trong bề dày thành kim loại luôn có $Q_{\\text{in}} = 0$.',
              },
            ],
          },
          workedExamples: [
            {
              id: 'phy00002-ex1-gauss-sphere',
              title: 'Tính điện trường trong và ngoài quả cầu điện môi tích điện đều',
              difficulty: 'basic',
              problem: String.raw`Một quả cầu điện môi đặc bán kính $R = 0.10\ \text{m}$ tích điện đều theo thể tích với tổng điện tích $Q = +4.0\ \mu\text{C}$. Lấy $k_e = \frac{1}{4\pi\varepsilon_0} = 9.0 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$. Tính độ lớn cường độ điện trường tại:
a) Điểm $M$ cách tâm $r_1 = 0.05\ \text{m}$.
b) Điểm $N$ cách tâm $r_2 = 0.20\ \text{m}$.`,
              thinkingSteps: [
                String.raw`Đổi đơn vị về hệ SI chuẩn: $Q = 4.0 \times 10^{-6}\ \text{C}$, $R = 0.10\ \text{m}$, $r_1 = 0.05\ \text{m}$, $r_2 = 0.20\ \text{m}$.`,
                String.raw`So sánh vị trí điểm xét với bán kính $R$: $r_1 = 0.05\ \text{m} < R$ (bên trong điện môi, chỉ lấy phần điện tích chứa trong bán kính $r_1$) còn $r_2 = 0.20\ \text{m} > R$ (bên ngoài, bao trọn toàn bộ $Q$).`,
                String.raw`Áp dụng Định lý Gauss cho mặt cầu đồng tâm bán kính $r$ rồi thế số và kiểm tra tỷ lệ với $E(R)$.`,
              ],
              solutionSteps: [
                {
                  type: 'formula',
                  title: String.raw`a) Tại $r_1 = 0.05\ \text{m} < R$ (bên trong quả cầu điện môi)`,
                  formula: String.raw`\begin{aligned}
Q_{\text{in}} &= Q \left(\frac{r_1}{R}\right)^3 = (4.0 \times 10^{-6})\left(\frac{0.05}{0.10}\right)^3 = 0.50 \times 10^{-6}\ \text{C} \\
E(r_1) &= k_e \frac{Q r_1}{R^3} = (9.0 \times 10^9) \cdot \frac{(4.0 \times 10^{-6})(0.05)}{(0.10)^3} \\
&= (9.0 \times 10^9) \cdot \frac{2.0 \times 10^{-7}}{1.0 \times 10^{-3}} = 1.8 \times 10^6\ \text{N/C}
\end{aligned}`,
                },
                {
                  type: 'formula',
                  title: String.raw`b) Tại $r_2 = 0.20\ \text{m} > R$ (bên ngoài quả cầu)`,
                  formula: String.raw`\begin{aligned}
Q_{\text{in}} &= Q = 4.0 \times 10^{-6}\ \text{C} \\
E(r_2) &= k_e \frac{Q}{r_2^2} = (9.0 \times 10^9) \cdot \frac{4.0 \times 10^{-6}}{(0.20)^2} \\
&= \frac{3.6 \times 10^4}{0.04} = 9.0 \times 10^5\ \text{N/C}
\end{aligned}`,
                },
                {
                  type: 'text',
                  title: 'Kiểm tra nhanh tính hợp lý',
                  content: String.raw`Tại bề mặt $R = 0.10\ \text{m}$, $E(R) = 3.6 \times 10^6\ \text{N/C}$. Ở $r_1 = R/2$, do $E \propto r$ nên $E(r_1) = E(R)/2 = 1.8 \times 10^6\ \text{N/C}$. Ở $r_2 = 2R$, do $E \propto 1/r^2$ nên $E(r_2) = E(R)/4 = 9.0 \times 10^5\ \text{N/C}$. Hai kết quả hoàn toàn khớp.`,
                },
              ],
              pitfalls: [
                'Nhầm quả cầu **điện môi** với quả cầu **dẫn điện** rồi kết luận $E(r_1) = 0$. Nếu đề đổi thành "quả cầu kim loại", lúc đó $E(r_1) = 0$ mới đúng!',
                'Quên đổi đơn vị $\\mu\\text{C} = 10^{-6}\\ \\text{C}$ hoặc $\\text{cm} = 10^{-2}\\ \\text{m}$, dẫn đến lệch kết quả theo lũy thừa bậc 10.',
                'Dùng công thức $k_e Q / r_1^2$ cho điểm nằm bên trong quả cầu (sai vì đã tính cả lớp vỏ điện tích nằm ngoài bán kính $r_1$).',
              ],
            },
          ],
          quickChecklist: [
            'Viết chính xác định lý Gauss dạng tích phân và dạng vi phân cùng giá trị hằng số $\\varepsilon_0, k_e$.',
            'Phân biệt dứt khoát bài toán quả cầu **điện môi tích điện đều** ($E \\propto r$ bên trong) và **vật dẫn cân bằng tĩnh điện** ($E = 0$ bên trong).',
            'Chọn đúng hình dạng mặt Gauss (cầu / trụ / hộp) cho từng loại đối xứng.',
            'Luôn đổi hết đơn vị về hệ SI ($\\text{m}, \\text{C}, \\text{N/C}$) và kiểm tra chiều/độ lớn tại biên $r = R$.',
          ],
          flashcards: [
            {
              id: 'phy00002-fc1',
              question: 'Điện thông toàn phần gửi qua một mặt kín không chứa điện tích bên trong bằng bao nhiêu?',
              answer:
                'Bằng $0$ ($\\Phi_E = Q_{\\text{in}}/\\varepsilon_0 = 0$), ngay cả khi mặt kín đó đang đặt trong một điện trường ngoài rất mạnh.',
              tag: 'Gauss Law',
            },
            {
              id: 'phy00002-fc2',
              question: 'Tại sao bên trong một vật dẫn kim loại ở trạng thái cân bằng tĩnh điện thì $\\vec{E} = \\vec{0}$?',
              answer:
                'Nếu tồn tại $\\vec{E} \\neq \\vec{0}$ bên trong vật dẫn, các electron tự do sẽ tiếp tục dịch chuyển tạo thành dòng điện, trái với giả thiết **cân bằng tĩnh điện**. Do đó điện tích tự do phân bố hoàn toàn trên mặt ngoài và triệt tiêu điện trường bên trong.',
              tag: 'Conductors',
            },
            {
              id: 'phy00002-fc3',
              question: 'Độ lớn điện trường gần một mặt phẳng dẫn điện vô hạn có mật độ mặt $\\sigma$ khác gì so với mặt phẳng điện môi mỏng vô hạn cùng $\\sigma$?',
              answer:
                'Mặt phẳng điện môi mỏng (điện trường hướng ra 2 phía đối xứng): $E = |\\sigma|/(2\\varepsilon_0)$. Bề mặt vật dẫn (điện trường bên trong vật dẫn bằng $0$, chỉ đi qua 1 đáy mặt Gauss): $E = |\\sigma|/\\varepsilon_0$ (gấp đôi).',
              tag: 'Symmetry',
            },
          ],
        },
      ],
    },
  ],
};
