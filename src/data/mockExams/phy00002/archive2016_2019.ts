import type { MockExam } from '../../../types/exam';

export const phy00002Archive20162019Exams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 — HK1 2018–2019 (02/01/2019, PHY00002, 90 phút, được dùng tài liệu)
  // Nguồn ảnh gốc: page-04.png + crops/p04_fig1.png · 3 câu (4 + 3 + 3 = 10đ)
  // =========================================================================
  {
    id: 'mock-PHY00002-2018-2019-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 1 · 2018–2019 — Điện từ - Quang',
    subtitle: '3 câu tự luận thật · Mã HP PHY00002 · Thi ngày 02/01/2019 · Được dùng tài liệu',
    yearLabel: 'Đề thi thật · HK1 2018–2019',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ 1 năm học 2018–2019 (ngày 02/01/2019, Mã HP PHY00002 — Điện từ - Quang)** gồm **3 câu tự luận** ($4.0 + 3.0 + 3.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Quy định đề gốc: sinh viên **được phép** sử dụng tài liệu khi làm bài.`,
      String.raw`Thống nhất đổi các đại lượng về hệ đơn vị chuẩn SI ($\text{m},\; \text{s},\; \text{T},\; \text{Wb},\; \text{A},\; \Omega$) khi thay số; ghi rõ quy ước chiều vectơ cảm ứng từ ($\otimes$ đi vào, $\odot$ đi ra mặt phẳng hình vẽ) và chiều dòng điện cảm ứng.`,
      String.raw`Sau khi làm bài xong, nhấn **Nộp bài**, đối chiếu **Lời giải 2 bước** (đã kiểm chứng độc lập bằng Python) và tự tích chọn từng mốc **Thang điểm chấm (Rubric)** để lưu kết quả luyện tập.`,
    ],
    questions: [
      {
        id: 'phy00002-1819hk1-q1',
        number: 1,
        section: 'Câu 1 (4.0 điểm) — Cảm ứng điện từ: Thanh dẫn trượt trên khung chữ V',
        kind: 'written',
        points: 4.0,
        prompt: String.raw`Một dây thẳng có điện trở $R_1$ ứng với một đơn vị chiều dài. Dây được gấp lại thành hai cạnh của một góc $2\alpha$. Một thanh chắn $AB$ cũng bằng dây dẫn đó đặt vuông góc với đường phân giác của góc $2\alpha$ tạo với dây dẫn gấp khúc thành một chu vi tam giác kín. Chu vi này đặt trong một từ trường đều $\vec{B}$ vuông góc với mặt khung của chu vi. Tìm chiều và cường độ của dòng điện đi qua chu vi khi thanh chắn chuyển động với vận tốc $v$ không đổi.

*(Mô tả hình vẽ đề gốc: Đỉnh $O$ nằm bên trái, hai cạnh $OA$ (trên) và $OB$ (dưới) mở rộng sang phải đối xứng qua đường phân giác ngang, nửa góc giữa $OA$ và đường phân giác là $\alpha$. Thanh chắn $AB$ thẳng đứng vuông góc với đường phân giác, chuyển động sang phải ra xa $O$ với vận tốc $\vec{v}$ không đổi. Từ trường đều $\vec{B}$ vuông góc đi vào mặt phẳng hình vẽ, ký hiệu $\otimes\,\vec{B}$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c4-sliding-rod-v-angle.svg',
          alt: 'Sơ đồ thanh dẫn AB trượt vuông góc với đường phân giác trên khung dây chữ V góc 2 alpha trong từ trường đều B hướng vào trong',
          title: String.raw`Thanh chắn $AB$ trượt trên khung chữ V góc $2\alpha$ trong từ trường đều $\vec{B}$`,
          caption: String.raw`Hình học mạch kín tam giác $OAB$ khi thanh $AB$ trượt đều dọc theo đường phân giác với vận tốc $\vec{v}$ trong từ trường đều $\vec{B}$ ($\otimes$).`,
        },
        promptCode: {
          language: 'text',
          code: `                A  /
                | /
             /  |/
          /  a  |  ---> v
     O ---------|---------
          \\     |
             \\  |\\     (x) B (vuong goc di vao)
                | \\
                B  \\`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Thiết lập đúng theo khoảng cách $x$: $AB = 2x\tan\alpha$, $OA = OB = \frac{x}{\cos\alpha}$, diện tích $S = x^2\tan\alpha$ và từ thông $\Phi_m = B x^2 \tan\alpha$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng suất điện động cảm ứng $|\varepsilon_c| = \left|\frac{d\Phi_m}{dt}\right| = 2 B v x \tan\alpha$ (hoặc dùng trực tiếp $|\varepsilon_c| = B \cdot AB \cdot v$)`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Tính đúng chu vi $P = 2x\frac{1 + \sin\alpha}{\cos\alpha}$, điện trở toàn mạch $R = R_1 P$ và rút gọn $I = \frac{B v \sin\alpha}{R_1 (1 + \sin\alpha)}$ (nhận xét $I$ là hằng số không phụ thuộc $x$)`,
            points: 1.0,
          },
          {
            id: 'r4',
            label: String.raw`Áp dụng đúng định luật Lenz (hoặc lực Lorentz) kết luận dòng điện cảm ứng chạy ngược chiều kim đồng hồ ($B \to A \to O \to B$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Đặt $x = x(t)$ là khoảng cách từ đỉnh $O$ đến thanh chắn $AB$ dọc theo đường phân giác (với $\frac{dx}{dt} = v > 0$). Mọi kích thước của tam giác kín $OAB$ đều tỉ lệ bậc nhất với $x$.`,
          String.raw`Tính suất điện động cảm ứng bằng định luật Faraday $|\varepsilon_c| = \left|\frac{d\Phi_m}{dt}\right|$ (hoặc công thức thanh dẫn cắt đường sức $|\varepsilon_c| = B \cdot AB \cdot v$). Cả hai cách đều cho kết quả tỉ lệ bậc nhất với $x$.`,
          String.raw`Lưu ý đề cho thanh $AB$ làm **cùng loại dây dẫn** với khung chữ V nên tổng điện trở toàn chu vi $OAB$ bằng $R = R_1(OA + OB + AB)$, cũng tỉ lệ bậc nhất với $x$. Khi chia $I = |\varepsilon_c|/R$, biến $x$ triệt tiêu hoàn toàn!`,
          String.raw`Xác định chiều bằng định luật Lenz: thanh đi sang phải $\implies$ diện tích tam giác $OAB$ tăng $\implies$ từ thông hướng $\otimes$ tăng $\implies$ từ trường cảm ứng $\vec{B}_c$ hướng ra ngoài ($\odot$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Biểu diễn hình học tam giác $OAB$ và từ thông $\Phi_m(t)$`,
            formula: String.raw`\begin{aligned}
AB &= 2 x \tan\alpha, \qquad OA = OB = \frac{x}{\cos\alpha} \\
S(t) &= \frac{1}{2} \cdot x \cdot AB = x^2 \tan\alpha \\
\Phi_m(t) &= B \cdot S(t) = B x^2 \tan\alpha
\end{aligned}`,
            condition: String.raw`Chọn pháp vectơ $\vec{n}$ của khung hướng vào trong mặt phẳng hình vẽ (cùng chiều $\vec{B}$) để $\Phi_m > 0$. Với vận tốc không đổi hướng sang phải: $\frac{dx}{dt} = v > 0$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Suất điện động cảm ứng, điện trở mạch kín và cường độ dòng điện $I$`,
            formula: String.raw`\begin{aligned}
|\varepsilon_c| &= \left|\frac{d\Phi_m}{dt}\right| = 2 B x \tan\alpha \cdot \frac{dx}{dt} = 2 B v x \tan\alpha = 2 B v x \frac{\sin\alpha}{\cos\alpha} \\
P(x) &= OA + OB + AB = \frac{2x}{\cos\alpha} + 2 x \tan\alpha = 2 x \frac{1 + \sin\alpha}{\cos\alpha} \\
R(x) &= R_1 \cdot P(x) = 2 R_1 x \frac{1 + \sin\alpha}{\cos\alpha} \\
I &= \frac{|\varepsilon_c|}{R(x)} = \frac{2 B v x \frac{\sin\alpha}{\cos\alpha}}{2 R_1 x \frac{1 + \sin\alpha}{\cos\alpha}} = \frac{B v \sin\alpha}{R_1 (1 + \sin\alpha)}
\end{aligned}`,
            condition: String.raw`Biểu thức tương đương: $I = \frac{B v \tan\alpha}{R_1 (\tan\alpha + \sec\alpha)}$. Nhận xét: cường độ $I$ là **hằng số**, hoàn toàn không phụ thuộc vào vị trí $x$ của thanh chắn!`,
          },
          {
            type: 'text',
            title: '3. Xác định chiều dòng điện cảm ứng',
            content: String.raw`Khi thanh $AB$ chuyển động sang phải (ra xa đỉnh $O$), diện tích tam giác $OAB$ tăng nên từ thông $\Phi_m$ (hướng $\otimes$) xuyên qua khung **tăng**.

Theo định luật Lenz, dòng điện cảm ứng phải sinh ra từ trường cảm ứng $\vec{B}_c$ hướng **ra ngoài mặt phẳng hình vẽ ($\odot$)** để chống lại sự tăng từ thông. Áp dụng quy tắc nắm tay phải, dòng điện cảm ứng chạy **ngược chiều kim đồng hồ** theo chu vi **$B \to A \to O \to B$** (trên thanh chắn $AB$, dòng đi lên từ $B$ đến $A$).

*(Kiểm tra chéo bằng lực Lorentz: $\vec{v}$ hướng sang phải, $\vec{B}$ hướng $\otimes \implies \vec{v} \times \vec{B}$ hướng lên trên, đẩy hạt mang điện dương đi từ $B$ lên $A$ — hoàn toàn trùng khớp.)*`,
          },
        ],
        pitfalls: [
          String.raw`Quên tính điện trở của chính thanh chắn $AB$ vào chu vi $P = OA + OB + AB$ (đề nêu rõ "thanh chắn $AB$ cũng bằng dây dẫn đó"), dẫn đến thiếu số hạng $2x\tan\alpha$ ở mẫu số.`,
          String.raw`Nhầm góc giữa hai cạnh là $\alpha$ thay vì $2\alpha$, làm sai nửa góc thành $\alpha/2$ khi viết $AB = 2x\tan\alpha$ và $OA = x/\cos\alpha$.`,
          String.raw`Không nhận ra biến $x$ bị triệt tiêu hoàn toàn nên tưởng dòng điện thay đổi theo thời gian.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 HK1 2018–2019 (02/01/2019) — Câu 1',
      },
      {
        id: 'phy00002-1819hk1-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Giao thoa màng mỏng: Lớp phủ tăng cường phản xạ',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Người ta phủ lên một tấm thủy tinh chiết suất $n_1 = 1.5$ một màng mỏng có chiết suất $n_2 = 1.6$ để tăng cường sự phản xạ của ánh sáng bước sóng $\lambda = 500\ \text{nm}$.
a) Viết hiệu quang lộ của các tia sáng phản xạ từ bề mặt màn.
b) Xác định bề dày nhỏ nhất của màng mỏng.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên màng mỏng chiết suất cao hơn hai môi trường kề bên',
          title: String.raw`Giao thoa màng mỏng chiết suất $n_0 < n_2 > n_1$`,
          caption: String.raw`Sơ đồ phản xạ tại hai mặt phân cách khi lớp phủ ($n_2 = 1.6$) có chiết suất lớn hơn cả không khí ($n_0 = 1$) lẫn đế thủy tinh ($n_1 = 1.5$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Phân tích đúng sự đổi pha tại $2$ mặt phân cách: không khí $\to$ màng ($n_0 = 1 < n_2 = 1.6$, mất nửa bước sóng) và màng $\to$ thủy tinh ($n_2 = 1.6 > n_1 = 1.5$, không đổi pha)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Viết đúng hiệu quang lộ cho trường hợp chiếu vuông góc $\Delta L = 2 n_2 d - \frac{\lambda}{2}$ (hoặc $2 n_2 d + \frac{\lambda}{2}$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập đúng điều kiện tăng cường phản xạ $2 n_2 d = \left(k + \frac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$) và chọn $k = 0$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính chính xác bề dày nhỏ nhất $d_{\min} = \frac{\lambda}{4 n_2} = 78.125\ \text{nm} = 7.8125 \times 10^{-8}\ \text{m}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Sắp xếp thứ tự chiết suất dọc theo chiều tia tới từ không khí: $n_0 = 1 < n_2 = 1.6 > n_1 = 1.5$. Đây là màng chiết suất cao đặt giữa hai môi trường chiết suất thấp hơn.`,
          String.raw`Kiểm tra quy tắc mất nửa bước sóng ($\pm\frac{\lambda}{2}$): tia phản xạ ở mặt trên ($n_0 < n_2$) bị đổi pha $\pi$; tia phản xạ ở mặt dưới ($n_2 > n_1$) không đổi pha. Do chỉ có **1 lần** đổi pha nên hiệu quang lộ chứa số hạng $\pm\frac{\lambda}{2}$.`,
          String.raw`Khi không cho góc tới, mặc định ánh sáng chiếu vuông góc mặt màng ($i = r = 0 \implies \cos r = 1$). Để tăng cường phản xạ (giao thoa cực đại), đặt $\Delta L = k\lambda$ và chọn bậc nguyên nhỏ nhất sao cho $d > 0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Hiệu quang lộ giữa hai tia phản xạ (chiếu vuông góc)`,
            formula: String.raw`\begin{aligned}
n_0 &= 1 < n_2 = 1.6 > n_1 = 1.5 \\
\Delta L &= 2 n_2 d \cos r - \frac{\lambda}{2} \xrightarrow{\;i = r = 0\;} \Delta L = 2 n_2 d - \frac{\lambda}{2}
\end{aligned}`,
            condition: String.raw`Tia (1) phản xạ tại mặt không khí–màng ($n_0 < n_2$) mất nửa bước sóng; tia (2) phản xạ tại mặt màng–thủy tinh ($n_2 > n_1$) không đổi pha. Viết $\Delta L = 2 n_2 d + \frac{\lambda}{2}$ vẫn hoàn toàn tương đương về điều kiện giao thoa.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Điều kiện tăng cường phản xạ và bề dày nhỏ nhất $d_{\min}$`,
            formula: String.raw`\begin{aligned}
\Delta L &= k \lambda \iff 2 n_2 d - \frac{\lambda}{2} = k \lambda \\
&\iff 2 n_2 d = \left(k + \frac{1}{2}\right)\lambda \qquad (k = 0, 1, 2, \dots) \\
d_{\min} &= \left.\frac{\left(k + \frac{1}{2}\right)\lambda}{2 n_2}\right|_{k = 0} = \frac{\lambda}{4 n_2} = \frac{500}{4 \times 1.6} = 78.125\ \text{nm} = 7.8125 \times 10^{-8}\ \text{m}
\end{aligned}`,
            condition: String.raw`Nếu dùng quy ước $\Delta L = 2 n_2 d + \frac{\lambda}{2} = k\lambda$ thì chọn $k = 1$ cũng cho cùng kết quả $d_{\min} = \frac{\lambda}{4 n_2} = 78.125\ \text{nm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm thứ tự chiết suất thành $1 < n_2 < n_1$ (như bài toán phủ chống phản xạ $n_2 < n_1$) rồi bỏ mất số hạng $\frac{\lambda}{2}$, tính sai thành $d_{\min} = \frac{\lambda}{2 n_2} = 156.25\ \text{nm}$.`,
          String.raw`Dùng nhầm chiết suất thủy tinh $n_1 = 1.5$ thay vì chiết suất màng mỏng $n_2 = 1.6$ trong công thức $2 n_2 d$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 HK1 2018–2019 (02/01/2019) — Câu 2',
      },
      {
        id: 'phy00002-1819hk1-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Nhiễu xạ qua cách tử: Số cực đại chính & Bước sóng giới hạn',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho một cách tử có chu kỳ $2\ \mu\text{m}$
a) Hãy xác định số vạch cực đại chính tối đa cho bởi cách tử nếu ánh sáng dùng trong thí nghiệm là ánh sáng vàng của ngọn lửa natri ($\lambda = 0.5890\ \mu\text{m}$).
b) Tìm bước sóng cực đại mà ta có thể quan sát được trong quang phổ cho bởi cách tử đó.`,
        promptFigure: {
          src: '/figures/phy00002/c6-diffraction-grating.svg',
          alt: 'Sơ đồ nhiễu xạ ánh sáng qua cách tử chu kỳ d và phổ cực đại chính',
          title: String.raw`Cách tử nhiễu xạ chu kỳ $d$ và phổ cực đại chính`,
          caption: String.raw`Chùm sáng đơn sắc chiếu vuông góc vào cách tử nhiễu xạ chu kỳ $d$, tạo hệ cực đại chính tại các góc lệch $\theta$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Viết đúng công thức cực đại chính của cách tử nhiễu xạ $d \sin\theta = k \lambda$ và điều kiện $|\sin\theta| \le 1$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đúng $|k| \le \frac{d}{\lambda} \approx 3.3956 \implies k_{\max} = 3$ và tổng số vạch cực đại chính tối đa $N = 2 k_{\max} + 1 = 7$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải thích đúng để quan sát được quang phổ nhiễu xạ phải quan sát được ít nhất cực đại chính bậc $k = 1$ (vì $k = 0$ không tách sắc)`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Từ $\lambda = d \sin\theta \le d$ suy ra bước sóng cực đại $\lambda_{\max} = d = 2\ \mu\text{m}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Với ánh sáng chiếu vuông góc cách tử chu kỳ $d$, các cực đại chính thỏa $d\sin\theta = k\lambda$ ($k \in \mathbb{Z}$). Chặn $|\sin\theta| \le 1$ để tìm bậc lớn nhất $k_{\max} = \lfloor d/\lambda \rfloor$, sau đó đếm đầy đủ cả $k = 0$ và hai phía đối xứng $\pm 1, \dots, \pm k_{\max}$.`,
          String.raw`Câu (b): Quang phổ nhiễu xạ đòi hỏi góc lệch $\theta$ phụ thuộc vào $\lambda$, nên bậc nhỏ nhất tạo ra quang phổ là $k = 1$ (bậc $k = 0$ mọi bước sóng đều ở $\theta = 0$). Cho $\sin\theta \to 1$ để tìm giới hạn trên $\lambda_{\max}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Số vạch cực đại chính tối đa với $\lambda = 0.5890\ \mu\text{m}$`,
            formula: String.raw`\begin{aligned}
d \sin\theta &= k \lambda \implies |k| = \frac{d |\sin\theta|}{\lambda} \le \frac{d}{\lambda} \\
\frac{d}{\lambda} &= \frac{2\ \mu\text{m}}{0.5890\ \mu\text{m}} \approx 3.3956 \implies k_{\max} = 3 \\
k &\in \{-3,\; -2,\; -1,\; 0,\; +1,\; +2,\; +3\} \\
N &= 2 k_{\max} + 1 = 2(3) + 1 = 7
\end{aligned}`,
            condition: String.raw`Số vạch cực đại chính tối đa là $7$ (giả sử không có cực đại chính nào bị triệt tiêu bởi cực tiểu nhiễu xạ của từng khe đơn).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Bước sóng cực đại quan sát được trong quang phổ`,
            formula: String.raw`\begin{aligned}
k = 1:\qquad d \sin\theta &= 1 \cdot \lambda \implies \lambda = d \sin\theta \\
|\sin\theta| \le 1 &\implies \lambda_{\max} = d = 2\ \mu\text{m}
\end{aligned}`,
            condition: String.raw`Cực đại trung tâm $k = 0$ không tách các bước sóng thành quang phổ, nên muốn quan sát được quang phổ của bức xạ có bước sóng $\lambda$ thì ít nhất phải thấy được cực đại bậc $k = 1$ ($\theta \to 90^\circ$).`,
          },
        ],
        pitfalls: [
          String.raw`Ở câu (a), chỉ tính ra $k_{\max} = 3$ rồi kết luận có $3$ hoặc $6$ vạch mà quên cộng $1$ vạch cực đại trung tâm $k = 0$ ($N = 2k_{\max} + 1 = 7$).`,
          String.raw`Làm tròn $\frac{d}{\lambda} \approx 3.3956$ lên $4$ thay vì lấy phần nguyên dưới $\lfloor d/\lambda \rfloor = 3$ (với $k = 4$ thì $\sin\theta > 1$, vô nghiệm).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật PHY00002 HK1 2018–2019 (02/01/2019) — Câu 3',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 — HK2 2017–2018 (16/06/2018, PHY00002, 90 phút, được dùng tài liệu in)
  // Nguồn ảnh gốc: page-03.png · 4 câu (3 + 2 + 3 + 2 = 10đ)
  // =========================================================================
  {
    id: 'mock-PHY00002-2017-2018-hk2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 2 · 2017–2018 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 16/06/2018 (7g45) · Được dùng tài liệu bản in/vở/slide',
    yearLabel: 'Đề thi thật · HK2 2017–2018',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ II năm học 2017–2018 (ngày 16/06/2018, ca 7g45, Mã HP PHY00002 — Vật lý đại cương 2)** gồm **4 câu tự luận** ($3.0 + 2.0 + 3.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Quy định tài liệu đề gốc: sinh viên **được phép** mang sách *Vật lý đại cương 2* và *Bài tập Vật lý đại cương 2* của Nguyễn Thành Vấn (bản in), vở chép tay bài giảng (bản chính) và slide bài giảng; **cấm** tài liệu photocopy (trừ slide bài giảng).`,
      String.raw`**Lưu ý minh bạch về đề gốc (Câu 3):** Biểu thức $B = 5 e^{-0.5t}$ trong bản in gốc bị **thiếu đơn vị đo của $B$** trong khi câu (b) hỏi $I_c$ theo $\mu\text{A}$. Lời giải trình bày đầy đủ theo chuẩn SI ($B$ tính bằng $\text{T}$) và ghi chú rõ giá trị tương ứng nếu đề ngầm định $B$ tính bằng $\text{mT}$.`,
      String.raw`Lấy $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$ và $e = 1.6 \times 10^{-19}\ \text{C}$; sau khi hoàn thành, nhấn **Nộp bài** để đối chiếu lời giải và tự chấm theo Rubric.`,
    ],
    questions: [
      {
        id: 'phy00002-1718hk2-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Từ trường của dòng điện tròn trên trục đối xứng',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho dòng điện $I = 10\ \text{A}$ chạy trên vòng tròn bằng dây kim loại tâm $O$, bán kính $R = 5\ \text{cm}$.
a) Tính độ lớn vector cảm ứng từ tại tâm $O$.
b) Tại vị trí nào trên trục đường tròn có vectơ cảm ứng từ bằng $\frac{1}{\sqrt{8}}$ giá trị cảm ứng từ tại tâm $O$?`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn bán kính R mang dòng điện I và cảm ứng từ dọc theo trục đối xứng',
          title: String.raw`Từ trường trên trục vòng dây tròn tâm $O$, bán kính $R$`,
          caption: String.raw`Mô hình vòng dây tròn mang dòng điện $I$ và sự suy giảm cảm ứng từ dọc theo trục đối xứng cách tâm $O$ khoảng $x$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Đổi $R = 0.05\ \text{m}$, áp dụng $B_0 = \frac{\mu_0 I}{2 R}$ và tính đúng $B_0 = 4\pi \times 10^{-5}\ \text{T} \approx 1.257 \times 10^{-4}\ \text{T}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (b): Viết đúng $B(x) = \frac{\mu_0 I R^2}{2 (R^2 + x^2)^{3/2}}$ và lập tỉ số $\frac{B(x)}{B_0} = \frac{R^3}{(R^2 + x^2)^{3/2}} = \frac{1}{\sqrt{8}}$`,
            points: 1.0,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải đúng $(1 + x^2/R^2)^{3/2} = 2^{3/2} \implies x = \pm R = \pm 5\ \text{cm}$ (chỉ rõ $2$ vị trí đối xứng hai bên tâm $O$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Đổi bán kính $R = 5\ \text{cm} = 0.05\ \text{m}$ rồi áp dụng trực tiếp công thức cảm ứng từ tại tâm vòng dây tròn $B_0 = \frac{\mu_0 I}{2 R}$.`,
          String.raw`Câu (b): Viết tỉ số $B(x)/B_0$ theo $x$ và $R$ để khử $\mu_0$ và $I$. Chú ý $\sqrt{8} = 2^{3/2}$ triệt tiêu gọn với lũy thừa $3/2$! Đừng quên dấu $\pm$ vì trên trục vòng dây có $2$ điểm đối xứng nhau qua tâm $O$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Cảm ứng từ tại tâm $O$ của vòng dây`,
            formula: String.raw`\begin{aligned}
R &= 5\ \text{cm} = 0.05\ \text{m}, \qquad I = 10\ \text{A} \\
B_0 &= \frac{\mu_0 I}{2 R} = \frac{4\pi \times 10^{-7} \times 10}{2 \times 0.05} = 4\pi \times 10^{-5}\ \text{T} \approx 1.257 \times 10^{-4}\ \text{T}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Vị trí trên trục có $B(x) = \frac{B_0}{\sqrt{8}}$`,
            formula: String.raw`\begin{aligned}
B(x) &= \frac{\mu_0 I R^2}{2 (R^2 + x^2)^{3/2}} = B_0 \left(1 + \frac{x^2}{R^2}\right)^{-3/2} \\
\frac{B(x)}{B_0} &= \frac{1}{\sqrt{8}} = 2^{-3/2} \iff \left(1 + \frac{x^2}{R^2}\right)^{3/2} = 2^{3/2} \\
&\iff 1 + \frac{x^2}{R^2} = 2 \iff x^2 = R^2 \iff x = \pm R = \pm 5\ \text{cm}
\end{aligned}`,
            condition: String.raw`Có $2$ vị trí nằm đối xứng hai bên tâm $O$ trên trục vòng dây, mỗi điểm cách tâm $O$ một khoảng $5\ \text{cm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $R = 5\ \text{cm}$ sang $0.05\ \text{m}$ khi tính $B_0$ (dẫn đến sai lệch $100$ lần).`,
          String.raw`Viết nhầm mẫu số công thức trục vòng dây thành $(R^2 + x^2)$ hoặc $(R^2 + x^2)^{1/2}$ thay vì $(R^2 + x^2)^{3/2}$.`,
          String.raw`Chỉ kết luận một nghiệm $x = +5\ \text{cm}$ mà bỏ sót vị trí đối xứng $x = -5\ \text{cm}$ ở phía bên kia mặt phẳng vòng dây.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2017–2018 (16/06/2018) — Câu 1',
      },
      {
        id: 'phy00002-1718hk2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Lực Lorentz & Chuyển động tròn của hạt alpha',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một hạt alpha ($q = +2e$, $m = 6.65 \times 10^{-27}\ \text{kg}$) có động năng $K = 2\ \text{MeV}$ ($1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$) bay thẳng góc vào trong từ trường đều có cảm ứng từ $B = 1.5 \times 10^{-3}\ \text{T}$.
a) Tính lực Lorentz tác dụng lên hạt alpha trong từ trường.
b) Tính bán kính quỹ đạo hạt alpha trong từ trường.`,
        promptFigure: {
          src: '/figures/phy00002/c3-lorentz-motion.svg',
          alt: 'Sơ đồ quỹ đạo tròn của hạt mang điện bay vuông góc vào từ trường đều dưới tác dụng lực Lorentz',
          title: String.raw`Quỹ đạo hạt mang điện trong từ trường đều $\vec{B}$`,
          caption: String.raw`Hạt tích điện chuyển động với $\vec{v} \perp \vec{B}$ chịu tác dụng của lực Lorentz hướng tâm tạo quỹ đạo tròn bán kính $R$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đổi đúng $K = 3.2 \times 10^{-13}\ \text{J}$, $q = 3.2 \times 10^{-19}\ \text{C}$ và tính đúng vận tốc $v = \sqrt{\frac{2K}{m}} \approx 9.810 \times 10^6\ \text{m/s}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Áp dụng $F_L = |q| v B \sin 90^\circ$ và tính đúng $F_L \approx 4.709 \times 10^{-15}\ \text{N}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập cân bằng lực hướng tâm $R = \frac{m v}{|q| B} = \frac{\sqrt{2 m K}}{|q| B}$ và tính đúng $R \approx 135.91\ \text{m}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đổi động năng từ $\text{MeV}$ sang $\text{J}$ và chú ý điện tích hạt alpha là $q = +2e = 3.2 \times 10^{-19}\ \text{C}$ (gấp đôi điện tích nguyên tố $e$).`,
          String.raw`Từ $K = \frac{1}{2} m v^2$ rút $v = \sqrt{2K/m}$ (kiểm tra $v \approx 0.033 c \ll c$ nên công thức cổ điển hoàn toàn chính xác).`,
          String.raw`Vì $\vec{v} \perp \vec{B}$, lực Lorentz có độ lớn $F_L = |q| v B$ và đóng vai trò lực hướng tâm giữ hạt chuyển động tròn đều bán kính $R = \frac{m v}{|q| B}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Vận tốc của hạt alpha và lực Lorentz $F_L$`,
            formula: String.raw`\begin{aligned}
q &= 2e = 2 \times 1.6 \times 10^{-19} = 3.2 \times 10^{-19}\ \text{C} \\
K &= 2\ \text{MeV} = 2 \times 1.6 \times 10^{-13} = 3.2 \times 10^{-13}\ \text{J} \\
v &= \sqrt{\frac{2 K}{m}} = \sqrt{\frac{2 \times 3.2 \times 10^{-13}}{6.65 \times 10^{-27}}} \approx 9.810 \times 10^6\ \text{m/s} \\
F_L &= |q| v B \sin 90^\circ = (3.2 \times 10^{-19})(9.8102 \times 10^6)(1.5 \times 10^{-3}) \approx 4.709 \times 10^{-15}\ \text{N}
\end{aligned}`,
            condition: String.raw`Tỉ số $v/c \approx 0.0327 \ll 1$, nên dùng cơ học phi tương đối tính là chính xác.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Bán kính quỹ đạo tròn $R$`,
            formula: String.raw`\begin{aligned}
F_L &= \frac{m v^2}{R} \implies R = \frac{m v}{|q| B} = \frac{\sqrt{2 m K}}{|q| B} \\
R &= \frac{(6.65 \times 10^{-27})(9.8102 \times 10^6)}{(3.2 \times 10^{-19})(1.5 \times 10^{-3})} \approx 135.91\ \text{m}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm điện tích hạt alpha bằng $q = e = 1.6 \times 10^{-19}\ \text{C}$ thay vì $+2e$, làm sai gấp đôi cả $F_L$ lẫn $R$.`,
          String.raw`Quên nhân hệ số $2$ trong công thức vận tốc $v = \sqrt{2K/m}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2017–2018 (16/06/2018) — Câu 2',
      },
      {
        id: 'phy00002-1718hk2-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Cảm ứng điện từ: Từ trường biến thiên hàm mũ',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho khung kim loại hình chữ nhật cạnh $a = 10\ \text{cm}$, $b = 20\ \text{cm}$, đặt vào trong từ trường đều $B = 5 e^{-0.5t}$ sao cho $\vec{B}$ hợp với pháp vectơ $\vec{n}$ của khung một góc $60^\circ$.
a) Tính từ thông gửi qua khung tại thời điểm $t = 1\ \text{s}$.
b) Tính cường độ dòng điện cảm ứng (theo đơn vị $\mu\text{A}$) trong khung tại thời điểm $t = 1\ \text{s}$. Biết điện trở của khung $R = 2\ \Omega$.

*(Ghi chú minh bạch: Đề thi gốc in $B = 5 e^{-0.5t}$ mà không ghi rõ đơn vị của $B$; dưới đây giải chuẩn theo hệ SI với $B$ tính bằng $\text{T}$ và đối chiếu thêm trường hợp $B$ tính bằng $\text{mT}$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
          alt: 'Sơ đồ định luật Faraday-Lenz cho khung dây kín đặt trong từ trường biến thiên theo thời gian',
          title: String.raw`Khung dây kín trong từ trường biến thiên $B(t)$`,
          caption: String.raw`Sơ đồ tham khảo định luật cảm ứng điện từ Faraday–Lenz khi từ trường xuyên qua khung dây thay đổi theo thời gian.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $S = a b = 0.02\ \text{m}^2$ và thiết lập hàm từ thông $\Phi_m(t) = B(t) S \cos 60^\circ = 0.05 e^{-0.5t}\ (\text{Wb})$ theo hệ SI`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Thay $t = 1\ \text{s}$ tính đúng $\Phi_m(1) = 0.05 e^{-0.5} \approx 0.03033\ \text{Wb}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Lấy đạo hàm đúng $\varepsilon_c(t) = -\frac{d\Phi_m}{dt} = 0.025 e^{-0.5t}\ (\text{V})$ và tính $\varepsilon_c(1) \approx 0.01516\ \text{V}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính đúng $I_c(1) = \frac{|\varepsilon_c(1)|}{R} \approx 7.582 \times 10^{-3}\ \text{A} \approx 7581.6\ \mu\text{A}$ (và ghi chú rõ nếu $B$ tính theo $\text{mT}$ thì $I_c(1) \approx 7.58\ \mu\text{A}$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc kỹ góc đề cho: $\vec{B}$ hợp với **pháp vectơ $\vec{n}$** góc $60^\circ \implies$ dùng trực tiếp $\cos 60^\circ = 0.5$ (không lấy góc phụ $30^\circ$!).`,
          String.raw`Lập hàm tường minh $\Phi_m(t)$ theo $t$ trước rồi mới thay $t = 1\ \text{s}$ cho câu (a) và lấy đạo hàm $-\frac{d\Phi_m}{dt}$ cho câu (b).`,
          String.raw`Cẩn thận đổi đơn vị kết quả cuối sang $\mu\text{A}$ ($1\ \text{A} = 10^6\ \mu\text{A}$) và ghi chú rõ giả định đơn vị SI ($\text{T}$) vì bản in gốc bỏ sót đơn vị của $B$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Biểu thức từ thông $\Phi_m(t)$ và giá trị tại $t = 1\ \text{s}$ (chuẩn SI: $B$ tính bằng $\text{T}$)`,
            formula: String.raw`\begin{aligned}
S &= a b = 0.10 \times 0.20 = 0.02\ \text{m}^2 \\
\Phi_m(t) &= B(t) S \cos 60^\circ = (5 e^{-0.5t})(0.02)(0.5) = 0.05 e^{-0.5t}\ (\text{Wb}) \\
\Phi_m(1) &= 0.05 e^{-0.5} \approx 3.033 \times 10^{-2}\ \text{Wb} = 0.03033\ \text{Wb}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Suất điện động và cường độ dòng điện cảm ứng tại $t = 1\ \text{s}$`,
            formula: String.raw`\begin{aligned}
\varepsilon_c(t) &= -\frac{d\Phi_m}{dt} = -0.05 \times (-0.5) e^{-0.5t} = 0.025 e^{-0.5t}\ (\text{V}) \\
\varepsilon_c(1) &= 0.025 e^{-0.5} \approx 1.516 \times 10^{-2}\ \text{V} \\
I_c(1) &= \frac{|\varepsilon_c(1)|}{R} = \frac{0.025 e^{-0.5}}{2} = 0.0125 e^{-0.5} \approx 7.582 \times 10^{-3}\ \text{A} \approx 7581.6\ \mu\text{A}
\end{aligned}`,
            condition: String.raw`Đổi đơn vị: $1\ \text{A} = 10^6\ \mu\text{A} \implies I_c(1) \approx 7581.6\ \mu\text{A}$.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: String.raw`Ghi chú minh bạch về đơn vị bị khuyết của $B$ trên đề thi gốc`,
            content: String.raw`Bản in gốc chỉ viết $B = 5 e^{-0.5t}$ không kèm đơn vị nhưng yêu cầu đổi $I_c$ ra $\mu\text{A}$. Theo chuẩn SI ($B$ đo bằng $\text{T}$), ta có $\Phi_m(1) \approx 0.03033\ \text{Wb}$ và $I_c(1) \approx 7581.6\ \mu\text{A}$. Nếu người ra đề gốc ngầm định $B = 5 e^{-0.5t}\ (\text{mT})$ (lệch $10^{-3}$ lần), các kết quả tương ứng sẽ là $\Phi_m(1) \approx 3.033 \times 10^{-5}\ \text{Wb}$ và $I_c(1) \approx 7.582\ \mu\text{A}$.`,
          },
        ],
        pitfalls: [
          String.raw`Thay $t = 1\ \text{s}$ vào $\Phi_m$ trước khi đạo hàm (hoặc chia nhầm $\Phi_m(1)/1\ \text{s}$ thay vì lấy đạo hàm theo $t$).`,
          String.raw`Nhầm góc $60^\circ$ là góc giữa $\vec{B}$ và mặt phẳng khung nên thay nhầm $\sin 60^\circ = \frac{\sqrt{3}}{2}$ thay vì $\cos 60^\circ = 0.5$.`,
          String.raw`Quên đổi kết quả $I_c$ từ $\text{A}$ sang $\mu\text{A}$ theo yêu cầu đề bài.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2017–2018 (16/06/2018) — Câu 3 (đề gốc thiếu đơn vị của B)',
      },
      {
        id: 'phy00002-1718hk2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Giao thoa màng mỏng: Cực đại đỏ và cực tiểu xanh',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một lớp rượu mỏng ($n = 1.36$) nằm trên mặt bản thủy tinh ($n_1 = 1.56$). Khi nhìn thẳng xuống mặt thủy tinh, lớp rượu cho phản xạ mạnh nhất đối với ánh sáng đỏ tại bước sóng $640\ \text{nm}$, không cho phản xạ đối với ánh sáng xanh tại bước sóng $512\ \text{nm}$. Tính bề dày của lớp rượu.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-2shifts.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên màng mỏng có chiết suất tăng dần từ không khí sang màng rồi sang đế thủy tinh',
          title: String.raw`Giao thoa màng mỏng $n_0 < n < n_1$ (không khí – rượu – thủy tinh)`,
          caption: String.raw`Mô hình hai tia phản xạ trên lớp màng mỏng có chiết suất trung gian ($n_0 = 1 < n = 1.36 < n_1 = 1.56$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Phân tích đúng phản xạ tại cả $2$ mặt ($n_0 = 1 < n = 1.36 < n_1 = 1.56$) đều mất nửa bước sóng nên triệt tiêu nhau, suy ra hiệu quang lộ $\Delta L = 2 n t$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Thiết lập đúng hệ điều kiện: phản xạ mạnh nhất $2 n t = k_1 \lambda_1$ và không phản xạ $2 n t = \left(k_2 + \frac{1}{2}\right)\lambda_2$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Lập tỉ số $\frac{k_1}{k_2 + 0.5} = \frac{512}{640} = \frac{4}{5}$, tìm nghiệm nguyên dương nhỏ nhất $k_1 = 2,\; k_2 = 2$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Tính chính xác bề dày nhỏ nhất của lớp rượu $t = \frac{2 \times 640}{2 \times 1.36} \approx 470.59\ \text{nm}$ ($\approx 471\ \text{nm}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra bậc chiết suất: không khí ($n_0 = 1$) $<$ rượu ($n = 1.36$) $<$ thủy tinh ($n_1 = 1.56$). Cả hai tia phản xạ ở mặt trên và mặt dưới đều gặp môi trường chiết quang hơn nên **cùng mất nửa bước sóng** $\implies$ hiệu pha đổi triệt tiêu hoàn toàn!`,
          String.raw`Với góc nhìn thẳng ($i = r = 0$), hiệu quang lộ chỉ còn $\Delta L = 2 n t$. Cực đại phản xạ ứng với $2nt = k_1\lambda_1$, cực tiểu (không phản xạ) ứng với $2nt = (k_2 + \frac{1}{2})\lambda_2$.`,
          String.raw`Chia hai phương trình để tìm cặp số nguyên dương nhỏ nhất $(k_1, k_2)$ ứng với "lớp rượu mỏng", rồi thay ngược tính $t$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Hiệu quang lộ và hệ phương trình cực đại / cực tiểu`,
            formula: String.raw`\begin{aligned}
n_0 &= 1 < n = 1.36 < n_1 = 1.56 \implies \Delta L = 2 n t \\
\lambda_1 &= 640\ \text{nm}:\qquad 2 n t = k_1 \lambda_1 \qquad (k_1 \in \mathbb{Z}^+) \\
\lambda_2 &= 512\ \text{nm}:\qquad 2 n t = \left(k_2 + \frac{1}{2}\right)\lambda_2 \qquad (k_2 \in \mathbb{Z}_{\ge 0})
\end{aligned}`,
            condition: String.raw`Cả hai lần phản xạ tại mặt không khí–rượu và rượu–thủy tinh đều từ môi trường chiết suất nhỏ sang lớn nên đều đổi pha $\pi$, triệt tiêu nhau trong $\Delta L$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tìm bậc giao thoa $(k_1, k_2)$ và bề dày lớp rượu $t$`,
            formula: String.raw`\begin{aligned}
\frac{k_1}{k_2 + \frac{1}{2}} &= \frac{\lambda_2}{\lambda_1} = \frac{512}{640} = \frac{4}{5} \implies 5 k_1 = 4 k_2 + 2 \\
k_1 &= 2,\quad k_2 = 2 \implies 2 n t = 2 \times 640 = 1280\ \text{nm} \\
t &= \frac{1280}{2 \times 1.36} = \frac{640}{1.36} \approx 470.59\ \text{nm} \approx 471\ \text{nm}
\end{aligned}`,
            condition: String.raw`Nghiệm tổng quát của phương trình nghiệm nguyên là $k_1 = 4m + 2,\; k_2 = 5m + 2$ ($m = 0, 1, 2, \dots$). Do lớp rượu là màng mỏng (và giữa $512\ \text{nm}$ với $640\ \text{nm}$ không có cực trị trung gian), ta chọn nghiệm nhỏ nhất $m = 0 \implies t \approx 470.59\ \text{nm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng thừa $\frac{\lambda}{2}$ vào hiệu quang lộ dù $1 < 1.36 < 1.56$ (làm đảo ngược điều kiện cực đại và cực tiểu).`,
          String.raw`Ngộ nhận hai bậc $k_1, k_2$ bắt buộc thỏa $k_1 = k_2 + 1$ hoặc giải nhầm $k_1 = 4,\; k_2 = 5$ (không thỏa $k_2 + 0.5 = 5$).`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2017–2018 (16/06/2018) — Câu 4',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 — HK1 2017–2018 (08/01/2018, PHY00002, 90 phút, KHÔNG dùng tài liệu)
  // Nguồn ảnh gốc: page-02.png + crops/p02_figs.png · 4 câu (2 + 3 + 3 + 2 = 10đ)
  // =========================================================================
  {
    id: 'mock-PHY00002-2017-2018-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 1 · 2017–2018 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 08/01/2018 · Không dùng tài liệu',
    yearLabel: 'Đề thi thật · HK1 2017–2018',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ 1 năm học 2017–2018 (ngày 08/01/2018, Mã HP PHY00002 — Vật lý đại cương 2)** gồm **4 câu tự luận** ($2.0 + 3.0 + 3.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`**Lưu ý minh bạch về lỗi in ấn đề gốc (Câu 2):** Bản in gốc ghi nhầm *"cách cạnh gần nhất của khung những khoảng $d_2$ và $d_2$"*, trong khi hình vẽ gốc và dữ kiện câu (b) đều ghi rõ hai khoảng cách là **$d_1$** (từ $I_1$) và **$d_2$** (từ $I_2$). Nội dung dưới đây giữ trung thực cả chú thích lỗi in gốc lẫn hình vẽ chính xác.`,
      String.raw`Các sơ đồ hình vẽ của Câu 1 và Câu 2 được tái hiện đầy đủ bằng sơ đồ minh họa và mô tả chi tiết theo đúng bản quét gốc.`,
      String.raw`Sau khi hoàn thành, nhấn **Nộp bài**, đối chiếu **Lời giải 2 bước** (đã kiểm chứng bằng Python) và tự tích chọn các mốc **Rubric**.`,
    ],
    questions: [
      {
        id: 'phy00002-1718hk1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Lực từ tác dụng lên khung dây vuông đồng phẳng',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một dòng điện thẳng cường độ $I_1 = 10\ \text{A}$, dài vô hạn nằm trong cùng mặt phẳng của một khung dây dẫn hình vuông cạnh $a = 40\ \text{cm}$ và có dòng điện cường độ $I_2 = 2.5\ \text{A}$ chạy trong khung. Dòng điện thẳng nằm song song với một cạnh của khung dây và cách cạnh gần nhất một đoạn $d = 0.02\ \text{m}$. Khung dây không bị biến dạng và chiều của các dòng điện như hình vẽ. Xác định lực tác dụng $\vec{F}$ của dòng điện $I_1$ lên khung dây dẫn.

*(Mô tả hình vẽ đề gốc: Dây thẳng đứng $x'x$ nằm bên trái mang dòng $I_1$ hướng lên trên ($x' \to x$). Khung dây hình vuông cạnh $a$ nằm bên phải $x'x$, cạnh đứng gần nhất cách $x'x$ một đoạn $d$. Dòng $I_2$ trong khung chạy cùng chiều kim đồng hồ: cạnh trái hướng lên, cạnh trên sang phải, cạnh phải hướng xuống, cạnh dưới sang trái.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ lực từ Ampère của dòng điện thẳng dài I1 tác dụng lên khung dây chữ nhật đồng phẳng mang dòng I2',
          title: String.raw`Lực từ của dòng thẳng dài $I_1$ tác dụng lên khung dây đồng phẳng $I_2$`,
          caption: String.raw`Sơ đồ tham khảo phân bố lực từ trên các cạnh của khung dây đồng phẳng đặt song song với dòng thẳng dài vô hạn $I_1$.`,
        },
        promptCode: {
          language: 'text',
          code: `   x
   |          +----->----+
   |          |          |
I1 ^   <--d-->^          v I2
   |          |          |
   |          +-----<----+
   x'              a`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Phân tích đúng $\vec{B}_1$ tại mặt phẳng khung hướng vào trong ($\otimes$), hai cạnh ngang chịu hai lực từ cùng độ lớn, ngược chiều nên tự triệt tiêu`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Xác định đúng lực hút sang trái trên cạnh đứng gần (cùng chiều $I_1$) và lực đẩy sang phải trên cạnh đứng xa (ngược chiều $I_1$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Viết đúng biểu thức hợp lực $F = \frac{\mu_0 I_1 I_2 a}{2\pi}\left(\frac{1}{d} - \frac{1}{d + a}\right)$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Đổi $a = 0.40\ \text{m}$, tính chính xác $F \approx 9.524 \times 10^{-5}\ \text{N}$ và kết luận hướng sang trái (hút về phía $I_1$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Chia khung vuông thành $4$ cạnh riêng biệt đặt trong từ trường $B_1(r) = \frac{\mu_0 I_1}{2\pi r}$ (hướng $\otimes$) của dòng thẳng dài vô hạn $I_1$.`,
          String.raw`Hai cạnh nằm ngang đối xứng nhau trong cùng phân bố $B_1(r)$ nhưng dòng $I_2$ ngược chiều nhau $\implies$ hai lực từ trên cạnh trên (hướng lên) và cạnh dưới (hướng xuống) hoàn toàn triệt tiêu.`,
          String.raw`Hai cạnh thẳng đứng song song với $I_1$ nằm ở các khoảng cách đều $d$ và $d + a$: áp dụng lực tương tác giữa hai dòng song song (cùng chiều hút nhau, ngược chiều đẩy nhau). Vì $d < d + a$ nên lực hút thắng lực đẩy.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Lực từ trên từng cạnh của khung vuông`,
            formula: String.raw`\begin{aligned}
\vec{F}_{\text{top}} + \vec{F}_{\text{bot}} &= \vec{0} \\
F_1 &= \frac{\mu_0 I_1 I_2 a}{2\pi d} = \frac{4\pi \times 10^{-7} \times 10 \times 2.5 \times 0.40}{2\pi \times 0.02} = 1.000 \times 10^{-4}\ \text{N} \\
F_2 &= \frac{\mu_0 I_1 I_2 a}{2\pi (d + a)} = \frac{4\pi \times 10^{-7} \times 10 \times 2.5 \times 0.40}{2\pi \times (0.02 + 0.40)} = \frac{2.0 \times 10^{-6}}{0.42} \approx 4.762 \times 10^{-6}\ \text{N}
\end{aligned}`,
            condition: String.raw`Cạnh gần (cách $d = 0.02\ \text{m}$) có dòng $I_2$ hướng lên (cùng chiều $I_1$) nên chịu lực hút $\vec{F}_1$ hướng sang trái; cạnh xa (cách $d + a = 0.42\ \text{m}$) có dòng $I_2$ hướng xuống (ngược chiều $I_1$) nên chịu lực đẩy $\vec{F}_2$ hướng sang phải.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Hợp lực $\vec{F}$ tác dụng lên khung dây`,
            formula: String.raw`\begin{aligned}
F &= F_1 - F_2 = \frac{\mu_0 I_1 I_2 a}{2\pi}\left(\frac{1}{d} - \frac{1}{d + a}\right) = \frac{\mu_0 I_1 I_2 a^2}{2\pi d (d + a)} \\
F &= 1.000 \times 10^{-4} - 4.762 \times 10^{-6} = \frac{2.0 \times 10^{-3}}{21} \approx 9.524 \times 10^{-5}\ \text{N}
\end{aligned}`,
            condition: String.raw`Kết luận: Hợp lực $\vec{F}$ nằm trong mặt phẳng khung, vuông góc với dây $I_1$, hướng **sang trái (hút khung về phía dòng $I_1$)** với độ lớn $F \approx 9.524 \times 10^{-5}\ \text{N}$.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng hai lực $F_1 + F_2$ thay vì trừ $F_1 - F_2$ (bỏ qua việc dòng trên cạnh gần và cạnh xa ngược chiều nhau).`,
          String.raw`Quên kết luận đầy đủ **phương và chiều** của vectơ lực $\vec{F}$ (đề hỏi xác định $\vec{F}$, không chỉ độ lớn $F$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK1 2017–2018 (08/01/2018) — Câu 1',
      },
      {
        id: 'phy00002-1718hk1-q2',
        number: 2,
        section: 'Câu 2 (3.0 điểm) — Cảm ứng điện từ: Khung chữ nhật cạnh hai dòng ngược chiều',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Một khung dây dẫn hình chữ nhật cạnh $a$ và $b$. Hai dây dẫn song song dài vô hạn mang dòng điện ngược chiều nhưng có cùng trị số về cường độ: $I_1 = I_2 = I$, cùng nằm trên mặt phẳng của khung, song song và cách cạnh gần nhất của khung những khoảng $d_1$ và $d_2$ *(đề gốc in lỗi chính tả là “$d_2$ và $d_2$”; hình vẽ gốc và câu b ghi rõ $d_1$ và $d_2$)* như hình vẽ:
a) Tìm từ thông gửi qua khung.
b) Cho biết $a = 20\ \text{cm}$, $b = 40\ \text{cm}$, $d_1 = 10\ \text{cm}$, $d_2 = 15\ \text{cm}$, $R = 0.5\ \Omega$ và tốc độ biến thiên của dòng điện là $\frac{dI}{dt} = 200\ \text{A/s}$. Tìm sức điện động cảm ứng, cường độ và chiều của dòng điện cảm ứng trong khung.

*(Mô tả hình vẽ đề gốc: Hai dây thẳng đứng song song nằm bên trái khung chữ nhật (bề ngang $a$, chiều cao $b$ song song hai dây). Dây $I_1$ nằm gần khung hơn mang dòng hướng lên trên, cách cạnh trái khung đoạn $d_1$; dây $I_2$ nằm xa hơn về phía trái mang dòng hướng xuống dưới, cách cạnh trái khung đoạn $d_2 > d_1$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-flux-uniform-nonuniform.svg',
          alt: 'Sơ đồ chia dải vi phân tính từ thông không đều của dòng thẳng dài qua khung dây chữ nhật đồng phẳng',
          title: String.raw`Từ thông không đều qua khung dây chữ nhật cạnh dây thẳng dài`,
          caption: String.raw`Sơ đồ tham khảo phương pháp chia dải diện tích vi phân $dS = b\,dr$ để tích phân từ thông của mỗi dòng thẳng dài xuyên qua khung chữ nhật.`,
        },
        promptCode: {
          language: 'text',
          code: `   |  |            a
   |  |       +----------+
I2 v  ^ I1    |          |
   |  |       |          | b
   |  |<-d1-->|          |
   |  |       +----------+
   |<---d2--->|
   |  |`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định đúng $\vec{B}_1$ ($\otimes$) và $\vec{B}_2$ ($\odot$) ngược chiều trong khung và thiết lập tích phân vi phân $d\Phi = B(r)\, b\, dr$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính chính xác từ thông $\Phi_m = \frac{\mu_0 I b}{2\pi}\ln\!\left(\frac{(d_1 + a) d_2}{d_1 (d_2 + a)}\right)$ (hướng $\otimes$ do $d_1 < d_2$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Lấy đạo hàm theo $t$ và tính đúng $|\varepsilon_c| \approx 4.021 \times 10^{-6}\ \text{V}$ ($4.021\ \mu\text{V}$), $I_c = \frac{|\varepsilon_c|}{R} \approx 8.042\ \mu\text{A}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Áp dụng định luật Lenz với $\frac{dI}{dt} = +200\ \text{A/s} > 0$ ($\Phi_m\ \otimes$ tăng $\implies \vec{B}_c\ \odot$) kết luận dòng cảm ứng chạy ngược chiều kim đồng hồ`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Vì từ trường của dây thẳng dài không đều theo khoảng cách $r$ ($B \propto 1/r$), chia diện tích khung chữ nhật thành các dải hình chữ nhật rất mảnh bề rộng $dr$, chiều dài $b$ song song với hai dây dẫn rồi lấy tích phân.`,
          String.raw`Chọn pháp vectơ $\vec{n}$ của khung hướng vào trong ($\otimes$): dây $I_1$ (hướng lên) tạo $\vec{B}_1$ đi vào ($\otimes$, từ thông dương), còn dây $I_2$ (hướng xuống) tạo $\vec{B}_2$ đi ra ($\odot$, từ thông âm). Do $d_1 < d_2$ nên $|\Phi_1| > |\Phi_2| \implies \Phi_m$ tổng hợp hướng $\otimes$.`,
          String.raw`Với $\frac{dI}{dt} = +200\ \text{A/s} > 0$, cường độ $I$ tăng làm $\Phi_m$ (hướng $\otimes$) tăng $\implies$ theo định luật Lenz, $\vec{B}_c$ phải hướng ra ngoài ($\odot$) $\implies$ dòng điện cảm ứng chạy ngược chiều kim đồng hồ.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tích phân từ thông tổng hợp gửi qua khung`,
            formula: String.raw`\begin{aligned}
\Phi_1 &= \int_{d_1}^{d_1 + a} \frac{\mu_0 I}{2\pi r}\, b\, dr = \frac{\mu_0 I b}{2\pi} \ln\!\left(\frac{d_1 + a}{d_1}\right) \\
\Phi_2 &= -\int_{d_2}^{d_2 + a} \frac{\mu_0 I}{2\pi r'}\, b\, dr' = -\frac{\mu_0 I b}{2\pi} \ln\!\left(\frac{d_2 + a}{d_2}\right) \\
\Phi_m &= \Phi_1 + \Phi_2 = \frac{\mu_0 I b}{2\pi} \ln\!\left(\frac{(d_1 + a) d_2}{d_1 (d_2 + a)}\right)
\end{aligned}`,
            condition: String.raw`Chọn chiều pháp tuyến $\vec{n}$ đi vào mặt phẳng hình vẽ ($\otimes$). Vì $d_1 < d_2$ nên $\frac{d_1 + a}{d_1} > \frac{d_2 + a}{d_2} \implies \Phi_m > 0$ (từ thông ròng hướng $\otimes$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Suất điện động cảm ứng $|\varepsilon_c|$ và dòng điện $I_c$`,
            formula: String.raw`\begin{aligned}
\frac{(d_1 + a) d_2}{d_1 (d_2 + a)} &= \frac{(0.10 + 0.20) \times 0.15}{0.10 \times (0.15 + 0.20)} = \frac{0.045}{0.035} = \frac{9}{7} \\
|\varepsilon_c| &= \left|\frac{d\Phi_m}{dt}\right| = \frac{\mu_0 b}{2\pi} \ln\!\left(\frac{9}{7}\right) \left|\frac{dI}{dt}\right| \\
&= \frac{4\pi \times 10^{-7} \times 0.40}{2\pi} \ln\!\left(\frac{9}{7}\right) \times 200 = 1.6 \times 10^{-5} \ln\!\left(\frac{9}{7}\right) \approx 4.021 \times 10^{-6}\ \text{V} \\
I_c &= \frac{|\varepsilon_c|}{R} = \frac{4.0210 \times 10^{-6}}{0.5} \approx 8.042 \times 10^{-6}\ \text{A} = 8.042\ \mu\text{A}
\end{aligned}`,
          },
          {
            type: 'text',
            title: '3. Chiều dòng điện cảm ứng trong khung',
            content: String.raw`Do dây $I_1$ nằm gần khung hơn dây $I_2$ ($d_1 = 10\ \text{cm} < d_2 = 15\ \text{cm}$) nên từ trường tổng hợp xuyên qua khung cùng chiều với $\vec{B}_1$, tức hướng **vào trong mặt phẳng hình vẽ ($\otimes$)**.

Vì $\frac{dI}{dt} = +200\ \text{A/s} > 0$, dòng điện $I$ đang tăng nên từ thông $\Phi_m$ (hướng $\otimes$) **tăng**. Theo định luật Lenz, dòng cảm ứng sinh ra $\vec{B}_c$ hướng **ra ngoài ($\odot$)** $\implies$ áp dụng quy tắc nắm tay phải, dòng điện cảm ứng chạy **ngược chiều kim đồng hồ**.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng hai từ thông $\Phi_1 + |\Phi_2|$ thay vì trừ nhau (quên rằng hai dòng điện ngược chiều tạo hai từ trường ngược hướng trong khung).`,
          String.raw`Nhầm cận tích phân theo chiều cao $b$ thay vì bề rộng $a$ vuông góc với dây dẫn.`,
          String.raw`Xác định sai chiều dòng cảm ứng do không xét xem dây nào nằm gần khung hơn ($I_1$ gần hơn $I_2$ nên $\vec{B}_1\ \otimes$ chi phối).`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 HK1 2017–2018 (08/01/2018) — Câu 2 (đề gốc in nhầm "d2 và d2" thay vì "d1 và d2")',
      },
      {
        id: 'phy00002-1718hk1-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Giao thoa nêm không khí với một và hai bước sóng',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Chiếu một chùm tia sáng đơn sắc (bước sóng $\lambda = 0.5\ \mu\text{m}$) vuông góc với mặt của một nêm không khí và quan sát ánh sáng phản xạ trên mặt nêm, người ta thấy bề rộng của mỗi vân bằng $0.05\ \text{cm}$.
a) Tìm góc nghiêng giữa 2 mặt nêm;
b) Nếu chiếu đồng thời hai chùm tia sáng đơn sắc (bước sóng lần lượt bằng $\lambda_1 = 0.5\ \mu\text{m}$ và $\lambda_2 = 0.6\ \mu\text{m}$) xuống mặt nêm thì hệ thống vân trên mặt nêm có gì thay đổi? Xác định vị trí tại đó các vân tối của 2 hệ thống vân trùng nhau?`,
        promptFigure: {
          src: '/figures/phy00002/c5-air-wedge.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên nêm không khí góc nghiêng nhỏ alpha',
          title: String.raw`Giao thoa trên nêm không khí góc nghiêng $\alpha$`,
          caption: String.raw`Hai bản thủy tinh hợp góc nhỏ $\alpha$ tạo lớp nêm không khí và hệ vân giao thoa phản xạ song song cách đều.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập đúng công thức khoảng vân (bề rộng mỗi vân) trên nêm không khí $i = \frac{\lambda}{2 n \alpha} = \frac{\lambda}{2\alpha}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Đổi đơn vị SI và tính đúng $\alpha = 5.0 \times 10^{-4}\ \text{rad} \approx 0.02865^\circ \approx 1.72'$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Giải thích đúng sự thay đổi hệ vân (hai hệ vân độc lập có $i_1 = 0.5\ \text{mm} \ne i_2 = 0.6\ \text{mm}$ chồng chập không kết hợp, lệch nhau và trùng nhau tuần hoàn)`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Lập đúng điều kiện trùng vân tối $k_1 \lambda_1 = k_2 \lambda_2 \implies k_1 = 6m,\; k_2 = 5m$ và tìm vị trí $x_m = 3.0\, m\ (\text{mm})$ ($m = 0, 1, 2, \dots$; cách đều $3.0\ \text{mm}$ kể từ mép nêm $x_0 = 0$)`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Trên nêm không khí ($n = 1$) quan sát ánh sáng phản xạ vuông góc: tia phản xạ mặt dưới (không khí $\to$ thủy tinh) mất nửa bước sóng nên $\Delta L = 2d + \frac{\lambda}{2}$. Điều kiện vân tối là $2d_k = k\lambda$ ($k = 0, 1, 2, \dots$), do đó ngay tại mép nêm ($d = 0, x = 0$) là vân tối bậc $0$ cho **mọi** bước sóng!`,
          String.raw`Câu (a): Bề rộng của mỗi vân (khoảng vân) là khoảng cách giữa hai vân tối (hoặc hai vân sáng) liên tiếp: $i = \frac{\lambda}{2\alpha}$ (vì $\alpha$ rất nhỏ nên $\tan\alpha \approx \alpha$).`,
          String.raw`Câu (b): Hai bước sóng khác nhau không giao thoa với nhau mà tạo hai hệ vân độc lập chồng chập. Vị trí vân tối trùng nhau thỏa $x = k_1 i_1 = k_2 i_2 \iff k_1 \lambda_1 = k_2 \lambda_2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Góc nghiêng $\alpha$ giữa hai mặt nêm không khí`,
            formula: String.raw`\begin{aligned}
\Delta L &= 2 n d + \frac{\lambda}{2} = 2 d + \frac{\lambda}{2} \qquad (n = 1) \\
d_k &= \frac{k \lambda}{2}, \qquad x_k = \frac{d_k}{\tan\alpha} \approx \frac{k \lambda}{2\alpha} \implies i = x_{k+1} - x_k = \frac{\lambda}{2\alpha} \\
\alpha &= \frac{\lambda}{2 i} = \frac{0.5 \times 10^{-6}\ \text{m}}{2 \times 0.05 \times 10^{-2}\ \text{m}} = 5.0 \times 10^{-4}\ \text{rad} \approx 0.02865^\circ \approx 1.72'
\end{aligned}`,
          },
          {
            type: 'text',
            title: '2. Câu (b) — Sự thay đổi của hệ thống vân trên mặt nêm',
            content: String.raw`Do hai chùm sáng có bước sóng khác nhau ($\lambda_1 = 0.5\ \mu\text{m}$ và $\lambda_2 = 0.6\ \mu\text{m}$) nên chúng **không kết hợp** và tạo trên mặt nêm **hai hệ vân giao thoa độc lập** chồng chập lên nhau với khoảng vân khác nhau: $i_1 = 0.5\ \text{mm}$ và $i_2 = \frac{\lambda_2}{2\alpha} = 0.6\ \text{mm}$.

Vì $i_1 \ne i_2$, các vân sáng và vân tối của hai hệ dịch lệch nhau dọc theo mặt nêm, tạo các dải màu thay đổi (tại nơi vân sáng hai hệ trùng nhau có màu pha trộn, tại nơi vân sáng hệ này rơi vào vân tối hệ kia chỉ còn đơn sắc của hệ còn lại, và tại nơi hai vân tối trùng nhau có vạch **tối hoàn toàn** lặp lại tuần hoàn).`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Vị trí các vân tối của hai hệ trùng nhau`,
            formula: String.raw`\begin{aligned}
x_1 &= k_1 i_1 = \frac{k_1 \lambda_1}{2\alpha}, \qquad x_2 = k_2 i_2 = \frac{k_2 \lambda_2}{2\alpha} \qquad (k_1, k_2 = 0, 1, 2, \dots) \\
x_1 &= x_2 \iff \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} = \frac{0.6}{0.5} = \frac{6}{5} \implies k_1 = 6m,\quad k_2 = 5m \qquad (m = 0, 1, 2, \dots) \\
x_m &= k_1 i_1 = 6m \times 0.5\ \text{mm} = 3.0\, m\ (\text{mm}) = 0.3\, m\ (\text{cm})
\end{aligned}`,
            condition: String.raw`Tại mép nêm ($x_0 = 0$) hai vân tối bậc $0$ trùng nhau đầu tiên; các vị trí vân tối trùng nhau kế tiếp nằm tại $x = 3\ \text{mm},\; 6\ \text{mm},\; 9\ \text{mm},\dots$ (cách đều nhau $3.0\ \text{mm}$, tương ứng bề dày nêm $d_m = x_m \alpha = 1.5\, m\ \mu\text{m}$).`,
          },
        ],
        pitfalls: [
          String.raw`Quên hệ số $2$ trong công thức $i = \frac{\lambda}{2\alpha}$ (nhầm với giao thoa khe Young), tính sai góc $\alpha$ lên gấp đôi.`,
          String.raw`Bỏ sót vị trí trùng nhau đầu tiên ngay tại mép nêm $x_0 = 0$ ($m = 0$) do nhầm mép nêm là vân sáng.`,
          String.raw`Đổi nhầm $\text{rad}$ sang phút góc: $1\ \text{rad} = \frac{180^\circ}{\pi} \approx 57.296^\circ \approx 3437.75'$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 HK1 2017–2018 (08/01/2018) — Câu 3',
      },
      {
        id: 'phy00002-1718hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Nhiễu xạ Fresnel qua lỗ tròn',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một màn ảnh được đặt cách một nguồn sáng điểm đơn sắc ($\lambda = 0.5\ \mu\text{m}$) một khoảng $2\ \text{m}$. Chính giữa khoảng ấy có đặt một lỗ tròn đường kính $0.2\ \text{cm}$. Hỏi hình nhiễu xạ trên màn ảnh có tâm sáng hay tối?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fresnel-zones.svg',
          alt: 'Sơ đồ nhiễu xạ Fresnel qua lỗ tròn với phương pháp đới cầu Fresnel',
          title: String.raw`Nhiễu xạ Fresnel qua lỗ tròn (nguồn sáng điểm)`,
          caption: String.raw`Sơ đồ tham khảo chia đới cầu Fresnel qua lỗ tròn bán kính $r$ nằm giữa nguồn điểm $S$ (cách $a$) và màn quan sát (cách $b$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng $a = b = 1\ \text{m}$, bán kính lỗ tròn $r = \frac{0.2}{2} = 0.1\ \text{cm} = 10^{-3}\ \text{m}$ và $\lambda = 5 \times 10^{-7}\ \text{m}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Áp dụng đúng công thức số đới cầu Fresnel $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$ và tính đúng $k = 4$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Giải thích đúng biên độ tổng hợp $A = \frac{A_1 - A_k}{2} \approx 0$ khi $k$ nguyên chẵn và kết luận tâm hình nhiễu xạ là **tối**`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Cẩn thận hai bẫy số liệu cực quen thuộc: lỗ đặt **chính giữa** khoảng $2\ \text{m} \implies a = b = 1\ \text{m}$ (không phải $2\ \text{m}$!); đề cho **đường kính** $D = 0.2\ \text{cm} \implies$ bán kính $r = 0.1\ \text{cm} = 10^{-3}\ \text{m}$.`,
          String.raw`Tính số đới cầu Fresnel $k$ mà lỗ tròn để lọt: nếu $k$ lẻ $\implies$ tâm sáng; nếu $k$ chẵn $\implies$ các đới triệt tiêu nhau từng đôi nên tâm tối.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính số đới cầu Fresnel $k$ chứa trong lỗ tròn`,
            formula: String.raw`\begin{aligned}
a &= b = \frac{2\ \text{m}}{2} = 1\ \text{m}, \qquad r = \frac{0.2\ \text{cm}}{2} = 10^{-3}\ \text{m}, \qquad \lambda = 5.0 \times 10^{-7}\ \text{m} \\
k &= \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right) = \frac{(10^{-3})^2}{5.0 \times 10^{-7}}\left(\frac{1}{1} + \frac{1}{1}\right) = 2 \times 2 = 4
\end{aligned}`,
          },
          {
            type: 'text',
            title: '2. Biện luận độ sáng tại tâm hình nhiễu xạ',
            content: String.raw`Vì lỗ tròn chứa một **số nguyên chẵn** đới cầu Fresnel ($k = 4$), biên độ dao động ánh sáng tổng hợp tại tâm $M$ trên màn ảnh bằng:
$$A_M = A_1 - A_2 + A_3 - A_4 \approx \frac{A_1 - A_4}{2} \approx 0$$
Do đó cường độ sáng tại tâm gần như triệt tiêu $\implies$ **hình nhiễu xạ trên màn ảnh có tâm TỐI**.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm đường kính $D = 0.2\ \text{cm}$ vào vị trí bán kính $r$, ra $k = 16$ (vô tình vẫn chẵn nhưng sai bản chất công thức và mất điểm).`,
          String.raw`Quên chia đôi khoảng cách $2\ \text{m}$ nên thay nhầm $a = b = 2\ \text{m}$ (ra $k = 2$, cũng sai giá trị $k$).`,
        ],
        relatedTopicId: 'PHY00002-c6-t2',
        sourceTag: 'Đề thi thật PHY00002 HK1 2017–2018 (08/01/2018) — Câu 4',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 — HK2 2016–2017 (20/06/2017, PHY00002, 90 phút, KHÔNG dùng tài liệu)
  // Nguồn ảnh gốc: page-01.png + crops/p01_figs.png · 7 câu (2+1+1+1+2+1+2 = 10đ)
  // =========================================================================
  {
    id: 'mock-PHY00002-2016-2017-hk2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ 2 · 2016–2017 — Vật lý đại cương 2',
    subtitle: '7 câu tự luận thật · Mã HP PHY00002 · Thi ngày 20/06/2017 · Không dùng tài liệu',
    yearLabel: 'Đề thi thật · HK2 2016–2017',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ II năm học 2016–2017 (ngày 20/06/2017, Mã HP PHY00002 — Vật lý đại cương 2)** gồm **7 câu tự luận ngắn** ($2.0 + 1.0 + 1.0 + 1.0 + 2.0 + 1.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**, **không được phép** sử dụng tài liệu.`,
      String.raw`**Lưu ý minh bạch về đề gốc (Câu 2):** Bản in gốc của Câu 2 bị **khuyết giá trị số của cảm ứng từ $B$** nên không thể ra con số cụ thể; lời giải biểu diễn chính xác đáp số dưới dạng tổng quát theo $B$: $\Phi_m = 10 B\ (\text{Wb})$.`,
      String.raw`Các hình vẽ Hình 1 (Câu 1), Hình 2 (Câu 3) và Hình 3 (Câu 5) được tái hiện chi tiết bằng sơ đồ minh họa và mô tả hình học chuẩn xác theo bản quét gốc.`,
      String.raw`Sau khi hoàn thành, nhấn **Nộp bài**, đối chiếu **Lời giải 2 bước** (đã kiểm chứng bằng Python) và tự chấm theo từng mốc **Rubric**.`,
    ],
    questions: [
      {
        id: 'phy00002-1617hk2-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Nguyên lý chồng chất từ trường: Dây thẳng & Cung tròn',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một dây dẫn dài vô hạn được uốn thành mạch điện như hình 1. Biết $I = 10\ \text{A}$, $R = 10\ \text{cm}$. Tính độ lớn vector cảm ứng từ $\vec{B}$ tại $O$. Cho $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$.

*(Mô tả Hình 1 đề gốc: Dòng $I$ đi từ $-\infty$ dọc theo tia thẳng nằm ngang phía dưới hướng sang phải, tiếp tuyến với đường tròn tâm $O$ bán kính $R$ tại điểm thấp nhất $A$ ($OA$ thẳng đứng xuống dưới). Tại $A$, dây uốn theo cung tròn $270^\circ$ chạy **cùng chiều kim đồng hồ** vòng qua bên trái và phía trên đến điểm $B$ ở bên phải sao cho $\angle AOB = 90^\circ$. Từ $B$, dây đi thẳng tiếp sang phải ra $+\infty$ dọc theo phương kéo dài của bán kính $OB$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ nguyên lý chồng chất cảm ứng từ cho dây dẫn uốn gồm tia thẳng nửa vô hạn và cung tròn',
          title: String.raw`Chồng chất từ trường của dây uốn (tia nửa vô hạn và cung tròn)`,
          caption: String.raw`Sơ đồ tham khảo tách dây dẫn uốn thành các đoạn tia thẳng (tiếp tuyến/xuyên tâm) và cung tròn đồng tâm $O$; đối chiếu đúng cung $270^\circ$ và chiều dòng của Hình 1.`,
        },
        promptCode: {
          language: 'text',
          code: `          .---I--->---.
        /               \\
       |        O - - - -B---I---> (+inf)
       |        |  90 deg
        \\     R |
  (-inf) ---I--->A`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Chia dây thành $3$ đoạn và biện luận đúng tia thẳng từ $B$ ra $+\infty$ đi qua $O$ nên gây cảm ứng từ $B_3 = 0$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng cảm ứng từ của tia thẳng nửa vô hạn tiếp tuyến tại $A$: $B_1 = \frac{\mu_0 I}{4\pi R} = 1.0 \times 10^{-5}\ \text{T}$, hướng ra ngoài ($\odot$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Tính đúng cảm ứng từ của cung tròn $270^\circ$: $B_2 = \frac{3}{4}\frac{\mu_0 I}{2 R} = \frac{3\pi}{2} \times 10^{-5}\ \text{T} \approx 4.712 \times 10^{-5}\ \text{T}$, hướng vào trong ($\otimes$)`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Tổng hợp hai vectơ ngược chiều tính chính xác $B_O = B_2 - B_1 \approx 3.712 \times 10^{-5}\ \text{T}$ (hướng $\otimes$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Tách mạch thành $3$ phần tử quen thuộc: (1) tia nửa vô hạn từ $-\infty$ đến $A$ (khoảng cách từ $O$ bằng $R$, góc quét $\theta_1 = 0,\; \theta_2 = \frac{\pi}{2}$); (2) cung tròn $270^\circ = \frac{3}{4}$ vòng tròn; (3) tia nửa vô hạn từ $B$ ra $+\infty$ nằm đúng trên đường thẳng $OB$.`,
          String.raw`Rất dễ nhầm dấu cộng/trừ: hãy dùng quy tắc nắm tay phải kiểm tra kỹ chiều từng vectơ! Tia dưới đi sang phải phía dưới tâm $O$ tạo $\vec{B}_1$ hướng **ra ngoài ($\odot$)**, còn cung tròn $270^\circ$ chạy **cùng chiều kim đồng hồ** tạo $\vec{B}_2$ hướng **vào trong ($\otimes$)** $\implies$ hai vectơ ngược chiều nên phải lấy hiệu!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Cảm ứng từ do từng đoạn dây gây ra tại tâm $O$`,
            formula: String.raw`\begin{aligned}
R &= 10\ \text{cm} = 0.10\ \text{m}, \qquad I = 10\ \text{A} \\
B_1 &= \frac{\mu_0 I}{4\pi R}(\cos 0^\circ - \cos 90^\circ) = \frac{4\pi \times 10^{-7} \times 10}{4\pi \times 0.10} = 1.000 \times 10^{-5}\ \text{T} \quad (\odot) \\
B_2 &= \frac{3}{4}\cdot\frac{\mu_0 I}{2 R} = \frac{3 \times 4\pi \times 10^{-7} \times 10}{8 \times 0.10} = \frac{3\pi}{2} \times 10^{-5}\ \text{T} \approx 4.712 \times 10^{-5}\ \text{T} \quad (\otimes) \\
B_3 &= 0
\end{aligned}`,
            condition: String.raw`Tia thẳng từ $B$ ra $+\infty$ có phương đi qua $O$ nên $d\vec{l} \times \vec{r} = \vec{0} \implies B_3 = 0$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tổng hợp cảm ứng từ tại $O$`,
            formula: String.raw`\begin{aligned}
\vec{B}_O &= \vec{B}_1 + \vec{B}_2 + \vec{B}_3, \qquad \vec{B}_1 \uparrow\downarrow \vec{B}_2 \\
B_O &= |B_2 - B_1| = \left(\frac{3\pi}{2} - 1\right) \times 10^{-5}\ \text{T} \approx 3.712 \times 10^{-5}\ \text{T}
\end{aligned}`,
            condition: String.raw`Vì $B_2 > B_1$ nên $\vec{B}_O$ hướng vuông góc **vào trong mặt phẳng hình vẽ ($\otimes$)**.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng $B_1 + B_2 \approx 5.712 \times 10^{-5}\ \text{T}$ thay vì trừ do không kiểm tra chiều ngược nhau giữa $\vec{B}_1$ ($\odot$) và $\vec{B}_2$ ($\otimes$).`,
          String.raw`Dùng nhầm công thức dây thẳng dài vô hạn $\frac{\mu_0 I}{2\pi R}$ (gấp đôi giá trị đúng) cho đoạn thẳng **nửa** vô hạn kết thúc tại $A$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 1',
      },
      {
        id: 'phy00002-1617hk2-q2',
        number: 2,
        section: 'Câu 2 (1.0 điểm) — Từ thông gửi qua khung dây nhiều vòng',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Một khung dây hình chữ nhật có kích thước $a = 10\ \text{cm}$, $b = 20\ \text{cm}$, gồm $1000$ vòng. Khung được đặt trong từ trường đều sao cho đường sức từ trường hợp với pháp vector của mặt phẳng khung một góc $60^\circ$.
Tính từ thông gửi qua khung.

*(Ghi chú minh bạch: Bản in đề thi gốc bị khuyết giá trị số của cảm ứng từ $B$; hãy tính và biểu diễn kết quả chính xác theo ẩn $B$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-flux-uniform-nonuniform.svg',
          alt: 'Sơ đồ từ thông đều gửi qua khung dây phẳng nghiêng góc so với pháp tuyến',
          title: String.raw`Từ thông đều qua khung dây phẳng nghiêng góc với $\vec{B}$`,
          caption: String.raw`Sơ đồ tham khảo góc giữa đường sức từ $\vec{B}$ và pháp vectơ $\vec{n}$ của mặt phẳng khung dây.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đổi đúng $a = 0.10\ \text{m},\; b = 0.20\ \text{m}$, tính $S = 0.02\ \text{m}^2$ và viết đúng $\Phi_m = N B S \cos 60^\circ$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Chỉ rõ đề gốc khuyết số liệu $B$ và tính đúng kết quả tổng quát $\Phi_m = 10 B\ (\text{Wb})$ (với $B$ tính bằng $\text{T}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra kỹ tất cả dữ kiện: $N = 1000$ vòng, $S = a b = 0.02\ \text{m}^2$, góc giữa $\vec{B}$ và pháp vectơ $\vec{n}$ là $\alpha = 60^\circ \implies \cos\alpha = 0.5$.`,
          String.raw`Phát hiện đề gốc không cho giá trị $B$: không tự bịa số, trình bày đúng biểu thức tổng quát $\Phi_m = 10 B\ (\text{Wb})$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính từ thông toàn phần gửi qua $N = 1000$ vòng dây`,
            formula: String.raw`\begin{aligned}
S &= a b = 0.10 \times 0.20 = 0.02\ \text{m}^2, \qquad N = 1000, \qquad \alpha = (\vec{B}, \vec{n}) = 60^\circ \\
\Phi_m &= N B S \cos\alpha = 1000 \times B \times 0.02 \times \cos 60^\circ = 10 B\ (\text{Wb})
\end{aligned}`,
            condition: String.raw`Với $B$ đo bằng đơn vị $\text{T}$ (Tesla). Vì bản in đề gốc bị thiếu giá trị số của $B$, kết quả dừng lại ở dạng hàm theo $B$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên nhân số vòng dây $N = 1000$ hoặc quên đổi $\text{cm}^2$ sang $\text{m}^2$ ($1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$).`,
          String.raw`Nhầm góc $60^\circ$ là góc hợp với mặt phẳng khung rồi lấy $\sin 60^\circ$ thay vì $\cos 60^\circ$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 2 (đề gốc khuyết giá trị số của B)',
      },
      {
        id: 'phy00002-1617hk2-q3',
        number: 3,
        section: 'Câu 3 (1.0 điểm) — Định lý Ampère về dòng điện toàn phần',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Đường cong $(c)$ bao quanh các dòng điện như hình 2. Tính lưu số của cảm ứng từ $\vec{B}$ trên đường $(c)$. Biết $I_1 = 2 I_2 = 0.5 I_3 = 4 I_4 = 10\ \text{A}$. $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$.

*(Mô tả Hình 2 đề gốc: Đường cong kín $(c)$ hình trái tim định hướng **ngược chiều kim đồng hồ** (mũi tên bên nhánh phải hướng lên trên). Bên trong $(c)$ chứa $3$ dòng điện: $I_1$ ký hiệu $\otimes$ (đi vào), $I_3$ ký hiệu $\odot$ (đi ra), $I_4$ ký hiệu $\otimes$ (đi vào). Riêng dòng $I_2$ ký hiệu $\odot$ nằm hoàn toàn **bên ngoài** phía trên lõm đường cong $(c)$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-circulation.svg',
          alt: 'Sơ đồ định lý Ampère về lưu số cảm ứng từ dọc theo đường cong kín bao quanh các dòng điện',
          title: String.raw`Định lý Ampère về lưu số $\vec{B}$ trên đường cong kín $(c)$`,
          caption: String.raw`Sơ đồ tham khảo quy ước dấu các dòng điện nằm trong và ngoài đường cong kín $(c)$; đối chiếu các dòng $I_1, I_2, I_3, I_4$ của Hình 2.`,
        },
        promptCode: {
          language: 'text',
          code: `          (.) I2   [NGOAI (c)]
       .---.   .---.
      /     \\ /     \\
     | (x)I1 v (.)I3 ^  <-- (c) nguoc chieu KDH
      \\             /
       \\   (x)I4   /
        \\         /
         '---v---'`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng $I_1 = 10\ \text{A},\; I_2 = 5\ \text{A},\; I_3 = 20\ \text{A},\; I_4 = 2.5\ \text{A}$; loại đúng $I_2$ nằm ngoài $(c)$ và lấy đúng dấu theo chiều ngược kim đồng hồ ($\odot$ dương, $\otimes$ âm)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Áp dụng định lý Ampère tính chính xác $\oint_{(c)} \vec{B}\cdot d\vec{l} = \mu_0(-I_1 + I_3 - I_4) = 3\pi \times 10^{-6}\ \text{T}\cdot\text{m} \approx 9.425 \times 10^{-6}\ \text{T}\cdot\text{m}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Giải dãy đẳng thức để tìm từng cường độ: $I_1 = 10\ \text{A}$, $I_2 = 5\ \text{A}$, $I_3 = 20\ \text{A}$, $I_4 = 2.5\ \text{A}$.`,
          String.raw`Chỉ những dòng điện **xuyên qua diện tích giới hạn bởi đường cong kín $(c)$** mới góp vào lưu số; dòng $I_2$ nằm bên ngoài nên đóng góp bằng $0$.`,
          String.raw`Áp dụng quy tắc vặn đinh ốc thuận (nắm tay phải) cho chiều ngược kim đồng hồ của $(c)$: ngón cái hướng **ra ngoài ($\odot$)** $\implies$ dòng $\odot$ mang dấu $+$, dòng $\otimes$ mang dấu $-$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Cường độ các dòng điện và lưu số $\oint_{(c)} \vec{B} \cdot d\vec{l}$`,
            formula: String.raw`\begin{aligned}
I_1 &= 10\ \text{A}\ (\otimes), \qquad I_2 = 5\ \text{A}\ (\odot), \qquad I_3 = 20\ \text{A}\ (\odot), \qquad I_4 = 2.5\ \text{A}\ (\otimes) \\
\sum I_{\text{in}} &= -I_1 + I_3 - I_4 = -10 + 20 - 2.5 = 7.5\ \text{A} \\
\oint_{(c)} \vec{B} \cdot d\vec{l} &= \mu_0 \sum I_{\text{in}} = (4\pi \times 10^{-7}) \times 7.5 = 3\pi \times 10^{-6}\ \text{T}\cdot\text{m} \approx 9.425 \times 10^{-6}\ \text{T}\cdot\text{m}
\end{aligned}`,
            condition: String.raw`Dòng $I_2$ nằm ngoài đường cong kín $(c)$ nên không tính vào tổng đại số $\sum I_{\text{in}}$.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng nhầm cả dòng $I_2 = 5\ \text{A}$ nằm bên ngoài đường cong $(c)$ vào tổng dòng điện.`,
          String.raw`Ngược quy ước dấu giữa chiều đường cong $(c)$ (ngược kim đồng hồ $\implies \odot$ dương) dẫn đến sai dấu kết quả thành âm.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 3',
      },
      {
        id: 'phy00002-1617hk2-q4',
        number: 4,
        section: 'Câu 4 (1.0 điểm) — Động năng proton chuyển động tròn trong từ trường đều',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Một hạt proton bay thẳng góc vào trong từ trường đều $B = 0.4\ \text{T}$. Tính động năng $K$ (đơn vị $\text{MeV}$) của proton để quỹ đạo của nó là đường tròn có bán kính $R = 0.5\ \text{m}$. Biết khối lượng của proton $m_p = 1.67 \times 10^{-27}\ \text{kg}$ và điện tích $q = 1.6 \times 10^{-19}\ \text{C}$. $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-lorentz-motion.svg',
          alt: 'Sơ đồ chuyển động tròn của proton bay vuông góc vào từ trường đều',
          title: String.raw`Chuyển động tròn của proton trong từ trường đều $\vec{B}$`,
          caption: String.raw`Lực Lorentz vuông góc vận tốc $\vec{v}$ đóng vai trò lực hướng tâm giữ proton chuyển động tròn bán kính $R$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Thiết lập đúng $R = \frac{m_p v}{q B} \implies v = \frac{q B R}{m_p} \approx 1.916 \times 10^7\ \text{m/s}$ (hoặc trực tiếp $K = \frac{q^2 B^2 R^2}{2 m_p}$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính chính xác $K \approx 3.066 \times 10^{-13}\ \text{J}$ và đổi sang $\text{MeV}$ thu được $K \approx 1.916\ \text{MeV}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Cân bằng lực Lorentz với lực hướng tâm $q v B = \frac{m_p v^2}{R}$ để rút vận tốc $v = \frac{q B R}{m_p}$.`,
          String.raw`Thay vào $K = \frac{1}{2} m_p v^2 = \frac{q^2 B^2 R^2}{2 m_p}$ rồi chia cho $1.6 \times 10^{-13}\ \text{J/MeV}$ để đổi sang đơn vị $\text{MeV}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Vận tốc và động năng $K$ của proton`,
            formula: String.raw`\begin{aligned}
q v B &= \frac{m_p v^2}{R} \implies v = \frac{q B R}{m_p} = \frac{1.6 \times 10^{-19} \times 0.4 \times 0.5}{1.67 \times 10^{-27}} \approx 1.916 \times 10^7\ \text{m/s} \\
K &= \frac{1}{2} m_p v^2 = \frac{q^2 B^2 R^2}{2 m_p} = \frac{(3.2 \times 10^{-20})^2}{2 \times 1.67 \times 10^{-27}} \approx 3.066 \times 10^{-13}\ \text{J} \\
K &= \frac{3.0659 \times 10^{-13}}{1.6 \times 10^{-13}} \approx 1.916\ \text{MeV}
\end{aligned}`,
            condition: String.raw`Kiểm tra $v/c \approx 0.064 \ll 1$ nên tính theo động năng cổ điển $K = \frac{1}{2} m_p v^2$ là hợp lệ.`,
          },
        ],
        pitfalls: [
          String.raw`Để kết quả ở đơn vị Joule ($\text{J}$) mà quên đổi sang $\text{MeV}$ theo yêu cầu đề bài.`,
          String.raw`Nhầm hệ số đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$ với $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 4',
      },
      {
        id: 'phy00002-1617hk2-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Suất điện động cảm ứng trên thanh dẫn chuyển động',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Đoạn dây dẫn $AB$ chuyển động vuông góc với các đường sức từ của một từ trường đều $B = 1\ \text{T}$ với vận tốc không đổi $v = 2\ \text{m/s}$ và luôn tiếp xúc với một khung dây dẫn như hình 3. Biết $AB = 50\ \text{cm}$, điện trở của đoạn $AB$ là $R_{AB} = 5\ \Omega$, điện trở của các đoạn dây khác là không đáng kể. Xác định chiều và độ lớn của dòng điện cảm ứng trên đoạn $AB$.

*(Mô tả Hình 3 đề gốc: Khung dây dẫn hình chữ $\Pi$ đóng kín cạnh ngang phía trên và có hai thanh ray thẳng đứng kéo dài xuống dưới. Thanh ngang $AB$ trượt thẳng đứng xuống dưới với vận tốc $\vec{v}$ hướng xuống; đầu bên trái của thanh ghi nhãn **$B$**, đầu bên phải ghi nhãn **$A$**. Từ trường đều $\vec{B}$ vuông góc hướng **ra ngoài mặt phẳng hình vẽ**, ký hiệu $\odot\,\vec{B}$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c4-sliding-rod-rails.svg',
          alt: 'Sơ đồ tham khảo thanh dẫn trượt đều trên hai thanh ray song song trong từ trường đều',
          title: String.raw`Mô hình thanh dẫn trượt trên hai thanh ray song song trong từ trường đều`,
          caption: String.raw`Sơ đồ tham khảo thanh dẫn chuyển động cắt đường sức từ; chú ý đối chiếu đúng hướng $\vec{B}$ ($\odot$), chiều $\vec{v}$ đi xuống và hai đầu $B$ (trái) – $A$ (phải) của Hình 3.`,
        },
        promptCode: {
          language: 'text',
          code: `   +-------------+
   |    (.) B    |
   |             |
 B +------+------+ A
   |      |      |
   |      v      |
   |      v      |`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đổi đúng $l = AB = 0.50\ \text{m}$ và tính suất điện động cảm ứng $|\varepsilon_c| = B l v = 1.0\ \text{V}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Áp dụng định luật Ohm tính đúng cường độ dòng điện cảm ứng $I_c = \frac{|\varepsilon_c|}{R_{AB}} = 0.20\ \text{A}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Biện luận đúng định luật Lenz ($\Phi_m\ \odot$ tăng $\implies \vec{B}_c\ \otimes \implies$ dòng cùng chiều kim đồng hồ trong khung trên) và đọc đúng vị trí $B$ trái, $A$ phải để kết luận dòng trên thanh đi **từ $A$ sang $B$**`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Tính độ lớn nhanh từ định luật Faraday cho thanh trượt vuông góc từ trường: $|\varepsilon_c| = B l v$, rồi chia cho điện trở toàn mạch $R = R_{AB} = 5\ \Omega$.`,
          String.raw`Cẩn thận quan sát kỹ nhãn hai đầu thanh trên Hình 3: **$B$ nằm bên trái, $A$ nằm bên phải**! Khi thanh đi xuống, diện tích mạch kín phía trên tăng $\implies$ từ thông hướng $\odot$ tăng $\implies \vec{B}_c$ hướng vào $\otimes \implies$ dòng chạy cùng chiều kim đồng hồ (từ phải sang trái dọc theo thanh $AB$, tức từ **$A$ sang $B$**).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Suất điện động cảm ứng và độ lớn dòng điện $I_c$`,
            formula: String.raw`\begin{aligned}
l &= AB = 50\ \text{cm} = 0.50\ \text{m}, \qquad B = 1\ \text{T}, \qquad v = 2\ \text{m/s}, \qquad R_{AB} = 5\ \Omega \\
|\varepsilon_c| &= \left|\frac{d\Phi_m}{dt}\right| = B l v = 1 \times 0.50 \times 2 = 1.0\ \text{V} \\
I_c &= \frac{|\varepsilon_c|}{R_{AB}} = \frac{1.0}{5} = 0.20\ \text{A}
\end{aligned}`,
          },
          {
            type: 'text',
            title: String.raw`2. Xác định chiều dòng điện cảm ứng trên đoạn $AB$`,
            content: String.raw`Khi thanh $AB$ chuyển động đi xuống, diện tích khung kín phía trên tăng làm từ thông $\Phi_m$ (hướng ra ngoài $\odot$) **tăng**. Theo định luật Lenz, dòng cảm ứng sinh ra từ trường $\vec{B}_c$ hướng **vào trong ($\otimes$)** để chống lại sự tăng đó.

Theo quy tắc nắm tay phải, dòng điện trong khung kín phía trên chạy **cùng chiều kim đồng hồ**. Vì đầu $A$ ở bên phải và đầu $B$ ở bên trái, trên đoạn dây $AB$ dòng điện cảm ứng chạy từ phải sang trái, tức **từ $A$ sang $B$**.

*(Kiểm tra chéo bằng lực Lorentz: $\vec{v}$ hướng xuống, $\vec{B}$ hướng $\odot \implies \vec{v} \times \vec{B}$ hướng sang trái, đẩy điện tích dương từ $A$ sang $B$.)*`,
          },
        ],
        pitfalls: [
          String.raw`Đọc lướt Hình 3 rồi mặc định $A$ ở bên trái, $B$ ở bên phải (thực tế hình gốc ghi **$B$ bên trái, $A$ bên phải**), dẫn đến kết luận ngược chiều thành $B \to A$.`,
          String.raw`Quên đổi $AB = 50\ \text{cm}$ sang $0.50\ \text{m}$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 5',
      },
      {
        id: 'phy00002-1617hk2-q6',
        number: 6,
        section: 'Câu 6 (1.0 điểm) — Giao thoa màng xà phòng trong ánh sáng nhìn thấy',
        kind: 'written',
        points: 1.0,
        prompt: String.raw`Một bong bóng xà phòng (chiết suất $n = 1.33$) nổi trên không khí. Tính các bước sóng của ánh sáng nhìn thấy để có phản xạ mạnh nhất (giao thoa cực đại). Biết bề dày của bong bóng là $115\ \text{nm}$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên màng xà phòng đặt trong không khí',
          title: String.raw`Giao thoa trên màng xà phòng trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Mô hình hai tia phản xạ trên màng mỏng đặt trong không khí hai phía ($n_0 = 1 < n = 1.33 > n_0 = 1$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Thiết lập đúng điều kiện cực đại phản xạ cho màng xà phòng trong không khí: $2 n d = \left(k + \frac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Thay số tìm $\lambda = \frac{305.9}{k + 0.5}\ \text{nm}$, lọc miền ánh sáng nhìn thấy ($[380;\; 760]\ \text{nm}$) suy ra duy nhất $k = 0 \implies \lambda = 611.8\ \text{nm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Bong bóng xà phòng ($n = 1.33$) nằm trong không khí ($n_0 = 1$) ở cả hai mặt: phản xạ mặt trên ($1 < 1.33$) mất nửa bước sóng, phản xạ mặt dưới ($1.33 > 1$) không đổi pha $\implies \Delta L = 2 n d - \frac{\lambda}{2}$ (chiếu vuông góc).`,
          String.raw`Giải điều kiện cực đại $\Delta L = k\lambda$ theo $\lambda$ và kiểm tra từng giá trị nguyên $k = 0, 1, 2, \dots$ rơi vào miền nhìn thấy $[380;\; 760]\ \text{nm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Điều kiện phản xạ cực đại và lọc miền ánh sáng nhìn thấy`,
            formula: String.raw`\begin{aligned}
\Delta L &= 2 n d - \frac{\lambda}{2} = k \lambda \implies 2 n d = \left(k + \frac{1}{2}\right)\lambda \qquad (k = 0, 1, 2, \dots) \\
\lambda &= \frac{2 n d}{k + \frac{1}{2}} = \frac{2 \times 1.33 \times 115}{k + 0.5} = \frac{305.9}{k + 0.5}\ (\text{nm}) \\
k = 0:\quad \lambda_0 &= \frac{305.9}{0.5} = 611.8\ \text{nm} \in [380;\; 760]\ \text{nm} \\
k = 1:\quad \lambda_1 &= \frac{305.9}{1.5} \approx 203.9\ \text{nm} < 380\ \text{nm}
\end{aligned}`,
            condition: String.raw`Với mọi $k \ge 1$ đều cho $\lambda < 380\ \text{nm}$ (vùng tử ngoại). Vậy chỉ có duy nhất một bước sóng ánh sáng nhìn thấy thỏa mãn là $\lambda = 611.8\ \text{nm}$ ($0.6118\ \mu\text{m}$).`,
          },
        ],
        pitfalls: [
          String.raw`Quên số hạng $\frac{\lambda}{2}$ do phản xạ mặt trên của màng xà phòng, dẫn đến viết sai thành $2 n d = k\lambda$ và không tìm ra nghiệm trong vùng nhìn thấy.`,
          String.raw`Chỉ thử $k \ge 1$ mà quên $k = 0$, dẫn đến kết luận nhầm là không có bước sóng nào.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 6',
      },
      {
        id: 'phy00002-1617hk2-q7',
        number: 7,
        section: 'Câu 7 (2.0 điểm) — Vân tròn Newton có hạt bụi ở giữa',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một thấu kính phẳng-lồi đặt trên bản thủy tinh, nhưng do có hạt bụi dày nằm giữa thấu kính và bản thủy tinh nên chúng không tiếp xúc nhau. Chiếu ánh sáng đơn sắc có bước sóng $\lambda = 589\ \text{nm}$ thẳng góc lên mặt phẳng thấu kính cho nền giao thoa vân sáng – tối là những đường tròn đồng tâm nhau. Đường kính của vân tối thứ $5$ và thứ $15$ là $D_1 = 0.7\ \text{mm}$ và $D_2 = 1.7\ \text{mm}$. Tính bán kính cong $R$ của thấu kính.`,
        promptFigure: {
          src: '/figures/phy00002/c5-newton-rings.svg',
          alt: 'Sơ đồ hệ vân tròn Newton giữa thấu kính phẳng-lồi bán kính cong R và bản thủy tinh phẳng',
          title: String.raw`Hệ quang học vân tròn Newton (thấu kính phẳng–lồi bán kính cong $R$)`,
          caption: String.raw`Mô hình hình học bản mỏng không khí giữa mặt cầu bán kính cong $R$ và bản thủy tinh phẳng; trong bài toán này có thêm khe hở hạt bụi $e_0$ ở tâm.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Thiết lập đúng bề dày lớp không khí có hạt bụi dày $e_0$: $d(r) \approx e_0 + \frac{r^2}{2 R} = e_0 + \frac{D^2}{8 R}$ (với $r \ll R$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Viết đúng điều kiện vân tối phản xạ $2 d = k\lambda \implies D_k^2 = 4 R (k\lambda - 2 e_0)$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Khử ẩn $e_0$ và bậc khởi đầu bằng hiệu bình phương đường kính $D_2^2 - D_1^2 = 4 R (15 - 5)\lambda$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Đổi đúng đơn vị SI và tính chính xác $R \approx 0.1019\ \text{m}$ ($\approx 10.19\ \text{cm}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Vì có hạt bụi dày $e_0$ kênh ở tâm, ta **không** được dùng trực tiếp $D_k^2 = 4 k R \lambda$ cho từng vân riêng lẻ vì $e_0$ chưa biết và vân tối thứ $5$ quan sát được có bậc thực $k_1$ chưa chắc bằng $5$.`,
          String.raw`Tuy nhiên, vân tối thứ $15$ luôn cách vân tối thứ $5$ đúng $\Delta k = 15 - 5 = 10$ bậc! Khi lấy hiệu $D_{15}^2 - D_5^2$, cả bề dày hạt bụi $e_0$ lẫn bậc khởi đầu đều bị triệt tiêu hoàn toàn.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Thiết lập hệ thức đường kính vân tối Newton khi có hạt bụi dày $e_0$`,
            formula: String.raw`\begin{aligned}
d(r) &= e_0 + \left(R - \sqrt{R^2 - r^2}\right) \approx e_0 + \frac{r^2}{2 R} = e_0 + \frac{D^2}{8 R} \\
\Delta L &= 2 d + \frac{\lambda}{2} = \left(k + \frac{1}{2}\right)\lambda \iff 2 d = k \lambda \\
&\iff 2 e_0 + \frac{D_k^2}{4 R} = k \lambda \iff D_k^2 = 4 R (k \lambda - 2 e_0)
\end{aligned}`,
            condition: String.raw`Áp dụng xấp xỉ $r \ll R$ và chiết suất lớp không khí $n = 1$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Khử $e_0$ và tính bán kính cong $R$ của thấu kính`,
            formula: String.raw`\begin{aligned}
D_2^2 - D_1^2 &= 4 R (k_2 - k_1)\lambda = 4 R (15 - 5)\lambda = 40 R \lambda \\
R &= \frac{D_2^2 - D_1^2}{40 \lambda} = \frac{(1.7 \times 10^{-3})^2 - (0.7 \times 10^{-3})^2}{40 \times 589 \times 10^{-9}} \\
&= \frac{(2.89 - 0.49) \times 10^{-6}}{2.356 \times 10^{-5}} = \frac{2.40 \times 10^{-6}}{2.356 \times 10^{-5}} \approx 0.1019\ \text{m} \approx 10.19\ \text{cm}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm **đường kính** $D$ thành **bán kính** $r$, thiếu hệ số $4$ trong $D_k^2 = 4 r_k^2$ nên tính sai $R$ lên gấp $4$ lần ($0.4075\ \text{m}$).`,
          String.raw`Dùng $(D_2 - D_1)^2$ thay vì hiệu hai bình phương $D_2^2 - D_1^2$.`,
          String.raw`Cố áp dụng $D_5^2 = 4 \times 5 R \lambda$ bỏ qua hạt bụi $e_0$, cho ra hai giá trị $R$ mâu thuẫn nhau giữa vân $5$ và vân $15$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật PHY00002 HK2 2016–2017 (20/06/2017) — Câu 7',
      },
    ],
  },
];
