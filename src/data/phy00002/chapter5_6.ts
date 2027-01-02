import type { Chapter } from '../../types/exam';

export const phy00002Chapter56: Chapter[] = [
  // =========================================================================
  // CHƯƠNG 5 — GIAO THOA ÁNH SÁNG
  // Nguồn chính: Bai giang Chuong 5 - Giao thoa anh sang.pdf (47 slides,
  // GV: Huỳnh Trúc Phương — ĐH Khoa học Tự nhiên, ĐHQG-HCM)
  // Đối chiếu thêm: BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2.pdf (tr. 23–24) & De cuoi ky VL2.pdf
  // =========================================================================
  {
    id: 'PHY00002-c5',
    number: 5,
    title: 'Giao thoa ánh sáng',
    topics: [
      // ---------------------------------------------------------------------
      // TOPIC 5.1 — Cơ sở quang học sóng, Quang lộ & Điều kiện giao thoa
      // (Slides 1–14: Mục 1.1 & 1.2 trong slide bài giảng)
      // ---------------------------------------------------------------------
      {
        id: 'PHY00002-c5-t1',
        title: 'Cơ sở quang học sóng, Quang lộ & Điều kiện giao thoa ánh sáng',
        summary:
          'Khái niệm quang học sóng, quang lộ L = ct = ns (và dạng tổng/tích phân qua môi trường chiết suất thay đổi), hàm sóng ánh sáng, độ trễ pha Δφ = 2πL/λ, cường độ sáng I ~ |E|², nguyên lý chồng chất, điều kiện giao thoa cực đại/cực tiểu cho sóng kết hợp và cường độ trung bình của sóng không kết hợp.',
        keywords: [
          'quang học sóng',
          'quang lộ',
          'hiệu quang lộ',
          'hàm sóng ánh sáng',
          'độ trễ pha',
          'cường độ ánh sáng',
          'nguyên lý chồng chất',
          'sóng kết hợp',
          'sóng không kết hợp',
          'điều kiện giao thoa',
          'giao thoa cực đại',
          'giao thoa cực tiểu',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Quang học sóng & Nguyên lý chồng chất ánh sáng (Slides 3, 8)',
            items: [
              String.raw`**Quang học** là ngành vật lý học nghiên cứu về bản chất, sự lan truyền và tương tác của ánh sáng với môi trường vật chất.`,
              String.raw`**Quang học sóng** nghiên cứu bản chất, sự lan truyền và tương tác của ánh sáng với môi trường vật chất dựa trên cơ sở **tính chất sóng** của ánh sáng (sóng điện từ ngang, với vectơ cường độ điện trường $\vec{E}$ đóng vai trò vectơ sáng).`,
              String.raw`**Nguyên lý chồng chất ánh sáng (Slide 8):** Khi hai hay nhiều sóng ánh sáng gặp nhau thì từng sóng riêng biệt không bị các sóng khác làm nhiễu loạn. Sau khi gặp nhau, các sóng ánh sáng vẫn truyền đi như cũ; còn tại những điểm gặp nhau, dao động sóng bằng **tổng các dao động thành phần**.`,
            ],
          },
          {
            type: 'formula',
            title: '2. Quang lộ (Optical Path Length) (Slides 4–5)',
            formula: String.raw`\begin{aligned}
L &= c t \\
c &= n v = n\frac{s}{t} \implies L = n s = n \cdot AB \\
L &= \sum_{i} n_i s_i \quad \text{(discrete media)}, \qquad L = \int_{A}^{B} n\,ds \quad \text{(continuous } n \text{)}
\end{aligned}`,
            condition: String.raw`**Định nghĩa:** Quang lộ $L$ của ánh sáng trong thời gian $t$ là quãng đường ánh sáng truyền được **trong chân không** trong cùng khoảng thời gian $t$ đó. Trong môi trường đồng tính chiết suất $n$, quang lộ giữa hai điểm $A, B$ bằng tích chiết suất $n$ với độ dài hình học $s = AB$.`,
          },
          {
            type: 'formula',
            title: '3. Hàm sóng ánh sáng & Cường độ ánh sáng (Slides 6–7)',
            formula: String.raw`\begin{aligned}
\vec{E}(O) &= \vec{a}\sin(\omega t), \qquad \vec{E}(M) = \vec{a}\sin\!\left(\omega t - \frac{2\pi L}{\lambda}\right) \\
\Delta\varphi &= \frac{2\pi L}{\lambda}, \qquad \lambda = c T, \qquad L = n \cdot OM = c\tau \\
I &= \frac{W}{S t} = \frac{P}{S} = k a^2 \propto |\vec{E}|^2
\end{aligned}`,
            condition: String.raw`Trong đó $\lambda = cT$ là bước sóng ánh sáng **trong chân không** và $L = n \cdot OM = c\tau$ là quang lộ trên đoạn $OM$. Sóng tại $M$ luôn **trễ pha** hơn sóng tại nguồn $O$ một lượng $\Delta\varphi = \frac{2\pi L}{\lambda}$. **Cường độ sáng $I$** tại một điểm có trị số bằng năng lượng ánh sáng $W$ truyền qua một đơn vị diện tích $S$ đặt vuông góc phương truyền sáng trong một đơn vị thời gian $t$ (mật độ dòng quang năng $P/S$), tỉ lệ với bình phương biên độ sóng.`,
          },
          {
            type: 'formula',
            title: '4. Tổng hợp hai sóng tại M & Điều kiện có giao thoa (Slides 9–11)',
            formula: String.raw`\begin{aligned}
X_1 &= A_1\cos\!\left(\omega_1 t - \frac{2\pi L_1}{\lambda}\right), \qquad X_2 = A_2\cos\!\left(\omega_2 t - \frac{2\pi L_2}{\lambda}\right) \\
X &= X_1 + X_2 = A\cos\varphi, \qquad A^2 = A_1^2 + A_2^2 + 2 A_1 A_2 \cos(\varphi_2 - \varphi_1) \\
\tan\varphi &= \frac{A_1\sin\varphi_1 + A_2\sin\varphi_2}{A_1\cos\varphi_1 + A_2\cos\varphi_2}, \qquad \Delta\varphi = \varphi_2 - \varphi_1 = (\omega_2 - \omega_1)t + \frac{2\pi}{\lambda}(L_1 - L_2) \\
I &= I_1 + I_2 + 2\sqrt{I_1}\sqrt{I_2}\cos(\varphi_2 - \varphi_1)
\end{aligned}`,
            condition: String.raw`Trên Slide 10 lấy quy ước đơn vị $I = A^2$. Để có hình ảnh **giao thoa ổn định**, hai sóng phải là **hai sóng kết hợp**: có **cùng tần số** ($\omega_1 = \omega_2 = \omega$) và **hiệu pha $\Delta\varphi = \varphi_2 - \varphi_1$ không đổi theo thời gian** (Slide 11).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-optical-path-phase.svg',
            alt: 'Sơ đồ quang lộ, hiệu quang lộ và hai bảng chồng chất sóng ánh sáng kết hợp cùng pha tạo cực đại và ngược pha triệt tiêu thành cực tiểu',
            title: String.raw`Hình 5.1 — Quang lộ, Hiệu pha & Sự chồng chất hai sóng ánh sáng kết hợp`,
            caption: String.raw`Hiệu quang lộ $\Delta L = L_2 - L_1$ quyết định độ lệch pha $\Delta\varphi = \frac{2\pi\Delta L}{\lambda}$: cùng pha ($\Delta\varphi = 2k\pi$) cho giao thoa tăng cường cực đại, ngược pha ($\Delta\varphi = (2k+1)\pi$) cho giao thoa triệt tiêu cực tiểu.`,
          },
          {
            type: 'table',
            title: '5. Tổng hợp điều kiện Cực đại, Cực tiểu (Sóng kết hợp) vs Sóng không kết hợp (Slides 10–13)',
            headers: ['Trường hợp', 'Điều kiện pha $\\Delta\\varphi$ / quang lộ $\\Delta L$', 'Cường độ sáng tổng hợp'],
            rows: [
              [
                '**Giao thoa cực đại** (sóng kết hợp, $\\cos\\Delta\\varphi = +1$)',
                String.raw`$\Delta\varphi = \dfrac{2\pi}{\lambda}(L_1 - L_2) = 2k\pi \iff \Delta L = L_1 - L_2 = k\lambda$ ($k = 0, \pm 1, \pm 2, \dots$)`,
                String.raw`$I_{\max} = \left(\sqrt{I_1} + \sqrt{I_2}\right)^2$`,
              ],
              [
                '**Giao thoa cực tiểu** (sóng kết hợp, $\\cos\\Delta\\varphi = -1$)',
                String.raw`$\Delta\varphi = \dfrac{2\pi}{\lambda}(L_1 - L_2) = (2k + 1)\pi \iff \Delta L = L_1 - L_2 = \left(k + \dfrac{1}{2}\right)\lambda$`,
                String.raw`$I_{\min} = \left(\sqrt{I_1} - \sqrt{I_2}\right)^2$`,
              ],
              [
                '**Sóng không kết hợp** ($\\Delta\\varphi$ biến đổi theo thời gian)',
                String.raw`Trung bình chu kỳ: $\dfrac{1}{T}\displaystyle\int_0^T \cos(\varphi_2 - \varphi_1)\,dt = 0$`,
                String.raw`$\bar{I} = I_1 + I_2$ (đều tại mọi điểm, không có cực đại/cực tiểu)`,
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: '6. Nguyên tắc tạo ra hai sóng kết hợp (Slide 14)',
            content: String.raw`**Tách sóng phát ra từ một nguồn duy nhất thành hai sóng, sau đó lại cho chúng gặp nhau.** Hai nguồn sáng riêng biệt thông thường (ví dụ hai bóng đèn độc lập) phát xạ nguyên tử ngẫu nhiên nên hiệu pha biến đổi hỗn loạn cực nhanh — không có tính kết hợp và không thể tạo vân giao thoa ổn định.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao phải nhân quãng đường hình học với chiết suất n để ra quang lộ L = ns?',
              content: String.raw`[Gợi ý tư duy] Khi ánh sáng đi vào môi trường chiết suất $n > 1$, tần số $f$ giữ nguyên nhưng vận tốc giảm còn $v = c/n$ và bước sóng ngắn lại còn $\lambda_n = \lambda / n$. Do đó trên cùng đoạn đường hình học $s$, số bước sóng mà ánh sáng "nén" được bên trong môi trường là $\frac{s}{\lambda_n} = \frac{n s}{\lambda} = \frac{L}{\lambda}$. Nói cách khác, **quang lộ $L = ns$ chính là quãng đường chân không tương đương chứa đúng cùng số bước sóng (và cùng độ trễ pha)** — giúp ta quy đổi mọi tia truyền qua nhiều môi trường khác nhau về duy nhất một bước sóng chân không $\lambda$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Giao thoa có vi phạm định luật bảo toàn năng lượng khi I_max = 4I_1 không?',
              content: String.raw`[Gợi ý tư duy] Không hề! Khi hai sóng kết hợp cùng cường độ $I_1 = I_2$ chồng chất, cường độ tại vân sáng đạt $I_{\max} = 4I_1$ nhưng tại vân tối lại giảm xuống $I_{\min} = 0$. Trung bình trên toàn bộ màn quan sát, $\langle \cos\Delta\varphi \rangle = 0$ nên cường độ trung bình vẫn đúng bằng $2 I_1 = I_1 + I_2$. Giao thoa chỉ **phân bố lại quang năng trong không gian** (dồn từ vùng tối sang vùng sáng), chứ không sinh thêm hay mất đi năng lượng.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất hiệu quang lộ khi một tia đi qua bản mỏng song song dày e, chiết suất n',
              formula: String.raw`\begin{aligned}
L_1 &= n_0 s = s \qquad (n_0 = 1) \\
L_2 &= n_0(s - e) + n e = s + (n - 1)e \\
\Delta L &= L_2 - L_1 = (n - 1)e, \qquad \Delta\varphi = \frac{2\pi(n - 1)e}{\lambda}
\end{aligned}`,
              condition: String.raw`Áp dụng trực tiếp công thức quang lộ qua nhiều môi trường $L = \sum n_i s_i$ (Slide 5): thay đoạn không khí dày $e$ bằng bản chiết suất $n$ làm quang lộ của tia đó tăng thêm đúng $(n - 1)e$ (tương ứng, nếu đặt bản mỏng này trước một khe trong thí nghiệm Young thì vân trung tâm và toàn hệ vân dịch chuyển một đoạn $\Delta y = \frac{(n - 1)e D}{\ell}$ về phía khe có bản mỏng).`,
            },
            {
              type: 'formula',
              title: 'Chứng minh cường độ trung bình của hai sóng không kết hợp (Slides 12–13)',
              formula: String.raw`\begin{aligned}
\bar{I} &= \frac{1}{T}\int_{0}^{T} I\,dt = \frac{1}{T}\int_{0}^{T} \left[I_1 + I_2 + 2\sqrt{I_1}\sqrt{I_2}\cos(\varphi_2 - \varphi_1)\right]dt \\
&= I_1 + I_2 + 2\sqrt{I_1}\sqrt{I_2}\cdot \underbrace{\frac{1}{T}\int_{0}^{T} \cos(\varphi_2 - \varphi_1)\,dt}_{=\,0} = I_1 + I_2
\end{aligned}`,
              condition: String.raw`Sau mỗi chu kỳ $T$, hiệu pha $\Delta\varphi = \varphi_2 - \varphi_1$ biến đổi một lượng $2\pi$ (hoặc biến thiên ngẫu nhiên đều trên $[0, 2\pi]$) nên giá trị trung bình của hàm $\cos(\varphi_2 - \varphi_1)$ triệt tiêu, làm số hạng giao thoa biến mất.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho tia sáng truyền qua nhiều đoạn môi trường có chiết suất $n_1, n_2, \dots$ và hỏi quang lộ hoặc hiệu pha tại $M$`,
              method: String.raw`Tính tổng $L = \sum n_i s_i$ cho từng tia $\to$ hiệu quang lộ $\Delta L = L_2 - L_1$ $\to$ hiệu pha $\Delta\varphi = \frac{2\pi \Delta L}{\lambda}$ (luôn dùng $\lambda$ chân không!).`,
              note: String.raw`Đổi tất cả $s_i$ và $\lambda$ về cùng đơn vị ($\text{m}$ hoặc $\mu\text{m}$ hoặc $\text{nm}$) trước khi chia tỉ số $\Delta L / \lambda$.`,
            },
            {
              signal: String.raw`Đề cho $I_1, I_2$ và hỏi $I_{\max}, I_{\min}$ (khi kết hợp), cường độ trung bình (khi không kết hợp) hoặc cường độ tại điểm có hiệu quang lộ $\Delta L$`,
              method: String.raw`Kết hợp: $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\!\left(\frac{2\pi\Delta L}{\lambda}\right)$, với $I_{\max} = (\sqrt{I_1}+\sqrt{I_2})^2$, $I_{\min} = (\sqrt{I_1}-\sqrt{I_2})^2$. Không kết hợp: $\bar{I} = I_1 + I_2$.`,
            },
            {
              signal: String.raw`Đề hỏi xác định điểm $M$ là cực đại hay cực tiểu giao thoa khi biết $\Delta L$ và $\lambda$`,
              method: String.raw`Tính tỉ số $m = \frac{\Delta L}{\lambda}$: nếu $m$ là **số nguyên** ($0, \pm 1, \pm 2, \dots$) $\Rightarrow$ giao thoa cực đại; nếu $m$ là **số bán nguyên** ($\pm 0.5, \pm 1.5, \dots$) $\Rightarrow$ giao thoa cực tiểu.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c5-ex1',
            title: 'Tính quang lộ qua nhiều môi trường, hiệu pha và điều kiện giao thoa tại M',
            difficulty: 'basic',
            problem: String.raw`Hai tia sáng kết hợp cùng pha ban đầu, bước sóng trong chân không $\lambda = 600\ \text{nm}$, cùng đi quãng đường hình học $s = 10\ \text{cm}$ trong không khí ($n_0 = 1$) để gặp nhau tại điểm $M$. Trên đường đi của tia thứ hai, người ta đặt vuông góc một bản thủy tinh mỏng mặt song song có bề dày $e = 3.0\ \mu\text{m}$ và chiết suất $n = 1.50$.
a) Tính hiệu quang lộ $\Delta L = L_2 - L_1$ và hiệu pha $\Delta\varphi$ giữa hai tia tại $M$.
b) Điểm $M$ là vị trí giao thoa cực đại hay cực tiểu?`,
            problemFigure: {
              src: '/figures/phy00002/c5-optical-path-phase.svg',
              alt: 'Sơ đồ minh họa quang lộ qua môi trường chiết suất n và độ lệch pha giữa hai sóng kết hợp gặp nhau tại điểm M',
              title: String.raw`Minh họa quang lộ và hiệu pha của hai tia sáng gặp nhau tại $M$`,
              caption: String.raw`So sánh quang lộ $L = \sum n_i s_i$ của hai tia truyền qua các môi trường khác nhau để xác định độ lệch pha $\Delta\varphi$ và trạng thái giao thoa tại $M$.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Đổi đơn vị đồng nhất về $\mu\text{m}$ (hoặc $\text{m}$): $\lambda = 600\ \text{nm} = 0.60\ \mu\text{m}$, $e = 3.0\ \mu\text{m}$, $s = 10\ \text{cm} = 0.10\ \text{m}$.`,
              String.raw`Bước 2 — Dùng công thức quang lộ qua nhiều môi trường $L = \sum n_i s_i$: tia 1 chỉ đi trong không khí ($L_1 = s$), tia 2 đi đoạn $(s - e)$ trong không khí và đoạn $e$ trong thủy tinh ($L_2 = (s - e) + n e$).`,
              String.raw`Bước 3 — Tính tỉ số $\Delta L / \lambda$ và đối chiếu điều kiện cực đại ($k\lambda$) hay cực tiểu ($(k + 1/2)\lambda$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Hiệu quang lộ $\Delta L$ và hiệu pha $\Delta\varphi$`,
                formula: String.raw`\begin{aligned}
L_1 &= n_0 s = s \\
L_2 &= n_0(s - e) + n e = s + (n - 1)e \\
\Delta L &= L_2 - L_1 = (n - 1)e = (1.50 - 1)\times 3.0\ \mu\text{m} = 1.50\ \mu\text{m} \\
\Delta\varphi &= \frac{2\pi\,\Delta L}{\lambda} = \frac{2\pi \times 1.50\ \mu\text{m}}{0.60\ \mu\text{m}} = 5\pi\ \text{rad}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Xác định trạng thái giao thoa tại M',
                formula: String.raw`\frac{\Delta L}{\lambda} = \frac{1.50\ \mu\text{m}}{0.60\ \mu\text{m}} = 2.5 = 2 + \frac{1}{2}`,
                condition: String.raw`Vì $\Delta L = \left(2 + \frac{1}{2}\right)\lambda$ (tương đương $\Delta\varphi = 5\pi = (2\times 2 + 1)\pi$), hai sóng gặp nhau tại $M$ ngược pha nhau $\implies$ tại $M$ có **giao thoa cực tiểu**.`,
              },
            ],
            pitfalls: [
              String.raw`Quên trừ đi đoạn không khí dày $e$ đã bị bản thủy tinh chiếm chỗ, dẫn đến tính nhầm $\Delta L = n e = 4.5\ \mu\text{m}$ thay vì $(n - 1)e = 1.5\ \mu\text{m}$!`,
              String.raw`Chia nhầm đơn vị $e = 3.0\ \mu\text{m}$ cho $\lambda = 600\ \text{nm}$ mà không đổi về cùng đơn vị.`,
            ],
          },
          {
            id: 'phy00002-c5-ex2',
            title: 'Tính cường độ tổng hợp của hai sóng kết hợp và không kết hợp',
            difficulty: 'basic',
            problem: String.raw`Hai sóng ánh sáng đơn sắc có cường độ lần lượt là $I_1 = 4.0\ \text{W/m}^2$ và $I_2 = 9.0\ \text{W/m}^2$ gặp nhau tại điểm $M$.
a) Nếu hai sóng là **không kết hợp**, cường độ sáng trung bình $\bar{I}$ tại $M$ bằng bao nhiêu?
b) Nếu hai sóng là **kết hợp**, tính $I_{\max}$, $I_{\min}$ và cường độ sáng $I$ tại điểm $M$ có hiệu quang lộ $\Delta L = \frac{\lambda}{3}$.`,
            problemFigure: {
              src: '/figures/phy00002/c5-optical-path-phase.svg',
              alt: 'Sơ đồ chồng chất hai sóng ánh sáng theo độ lệch pha giữa chúng',
              title: String.raw`Mô hình tổng hợp hai sóng ánh sáng tại điểm $M$`,
              caption: String.raw`Khi hai sóng kết hợp gặp nhau tại $M$, cường độ tổng hợp phụ thuộc hàm cosin của độ lệch pha $\Delta\varphi = \frac{2\pi}{\lambda}\Delta L$.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Phân biệt rõ 2 chế độ: sóng không kết hợp cộng trực tiếp cường độ ($\bar{I} = I_1 + I_2$); sóng kết hợp phải giữ số hạng giao thoa $2\sqrt{I_1 I_2}\cos\Delta\varphi$.`,
              String.raw`Bước 2 — Đổi hiệu quang lộ $\Delta L = \lambda/3$ sang hiệu pha $\Delta\varphi = \frac{2\pi}{\lambda}\cdot\frac{\lambda}{3} = \frac{2\pi}{3}\ \text{rad}$, suy ra $\cos\Delta\varphi = -\frac{1}{2}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Trường hợp hai sóng không kết hợp',
                formula: String.raw`\bar{I} = I_1 + I_2 = 4.0 + 9.0 = 13.0\ \text{W/m}^2`,
              },
              {
                type: 'formula',
                title: String.raw`b) Trường hợp hai sóng kết hợp ($I_{\max}, I_{\min}$ và $I$ tại $\Delta L = \lambda/3$)`,
                formula: String.raw`\begin{aligned}
I_{\max} &= \left(\sqrt{I_1} + \sqrt{I_2}\right)^2 = (\sqrt{4.0} + \sqrt{9.0})^2 = (2 + 3)^2 = 25.0\ \text{W/m}^2 \\
I_{\min} &= \left(\sqrt{I_1} - \sqrt{I_2}\right)^2 = (2 - 3)^2 = 1.0\ \text{W/m}^2 \\
\Delta\varphi &= \frac{2\pi}{\lambda}\Delta L = \frac{2\pi}{\lambda}\cdot\frac{\lambda}{3} = \frac{2\pi}{3}\ \text{rad} \implies \cos\Delta\varphi = -\frac{1}{2} \\
I &= I_1 + I_2 + 2\sqrt{I_1}\sqrt{I_2}\cos\Delta\varphi = 4.0 + 9.0 + 2\sqrt{4.0 \times 9.0}\left(-\frac{1}{2}\right) \\
&= 13.0 - 6.0 = 7.0\ \text{W/m}^2
\end{aligned}`,
                condition: String.raw`Kiểm tra hợp lý: $I_{\min} = 1.0 < I = 7.0 < I_{\max} = 25.0\ \text{W/m}^2$, và vì $I_1 \neq I_2$ nên tại cực tiểu cường độ không giảm về $0$ ($I_{\min} = 1.0\ \text{W/m}^2$).`,
              },
            ],
            pitfalls: [
              String.raw`Mặc định $I_{\min} = 0$ và $I_{\max} = 4 I_1$ mà quên kiểm tra xem $I_1$ có bằng $I_2$ hay không.`,
              String.raw`Thay nhầm $\Delta\varphi = \frac{2\pi}{3}$ ở chế độ độ (DEG) thay vì radian (RAD) trên máy tính.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phát biểu đúng định nghĩa quang lộ $L = ct = ns$ và viết được $L = \sum n_i s_i$, $L = \int_A^B n\,ds$.`,
          String.raw`Thuộc công thức độ trễ pha theo quang lộ $\Delta\varphi = \frac{2\pi L}{\lambda}$ (nhớ $\lambda$ là bước sóng trong chân không).`,
          String.raw`Nắm vững 2 điều kiện của sóng kết hợp: cùng tần số ($\omega_1 = \omega_2$) và hiệu pha không đổi theo thời gian.`,
          String.raw`Thuộc công thức cường độ tổng hợp $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\Delta\varphi$, phân biệt rõ $I_{\max}, I_{\min}$ với $\bar{I} = I_1 + I_2$ của sóng không kết hợp.`,
          String.raw`Biết nguyên tắc thực nghiệm tạo sóng kết hợp: tách từ một nguồn sáng duy nhất thành 2 sóng rồi cho gặp nhau.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c5-fc1',
            question: String.raw`Định nghĩa quang lộ $L$ của ánh sáng và viết công thức cho môi trường đồng tính, nhiều môi trường, và môi trường chiết suất biến đổi liên tục.`,
            answer: String.raw`Quang lộ $L = c t$ là quãng đường ánh sáng truyền được trong chân không trong thời gian $t$. Trong môi trường chiết suất $n$: $L = n s$; qua nhiều môi trường: $L = \sum n_i s_i$; môi trường chiết suất liên tục: $L = \int_A^B n\,ds$.`,
            tag: 'Quang lộ',
          },
          {
            id: 'phy00002-c5-fc2',
            question: String.raw`Hàm sóng ánh sáng tại điểm $M$ cách nguồn $O$ một quang lộ $L$ có dạng như thế nào và trễ pha hơn nguồn bao nhiêu?`,
            answer: String.raw`$\vec{E}(M) = \vec{a}\sin\!\left(\omega t - \frac{2\pi L}{\lambda}\right)$, trễ pha hơn sóng tại nguồn $\vec{E}(O) = \vec{a}\sin(\omega t)$ một lượng $\Delta\varphi = \frac{2\pi L}{\lambda}$ (với $\lambda = cT$ là bước sóng chân không).`,
            tag: 'Hàm sóng',
          },
          {
            id: 'phy00002-c5-fc3',
            question: String.raw`Hai sóng ánh sáng cần thỏa điều kiện gì để giao thoa ổn định? Nguyên tắc tạo hai sóng kết hợp trong thực nghiệm là gì?`,
            answer: String.raw`Hai sóng phải là **sóng kết hợp**: có cùng tần số ($\omega_1 = \omega_2$) và có độ lệch pha $\Delta\varphi$ không đổi theo thời gian. Nguyên tắc tạo: tách sóng phát ra từ **một nguồn duy nhất** thành 2 sóng rồi cho chúng gặp nhau.`,
            tag: 'Sóng kết hợp',
          },
          {
            id: 'phy00002-c5-fc4',
            question: String.raw`Viết điều kiện hiệu quang lộ $\Delta L$ và cường độ sáng cho giao thoa cực đại và giao thoa cực tiểu.`,
            answer: String.raw`Cực đại: $\Delta L = k\lambda$ ($k = 0, \pm 1, \pm 2, \dots$), $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$. Cực tiểu: $\Delta L = \left(k + \frac{1}{2}\right)\lambda$, $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$.`,
            tag: 'Điều kiện giao thoa',
          },
          {
            id: 'phy00002-c5-fc5',
            question: String.raw`Khi hai sóng **không kết hợp** có cường độ $I_1, I_2$ chồng chất lên nhau thì cường độ trung bình $\bar{I}$ bằng bao nhiêu? Vì sao?`,
            answer: String.raw`$\bar{I} = I_1 + I_2$ (như nhau tại mọi điểm, không có vân giao thoa) vì hiệu pha $\Delta\varphi$ biến đổi theo thời gian nên $\frac{1}{T}\int_0^T \cos(\varphi_2 - \varphi_1)\,dt = 0$.`,
            tag: 'Không kết hợp',
          },
          {
            id: 'phy00002-c5-fc6',
            question: String.raw`Đặt vuông góc một bản mỏng dày $e$, chiết suất $n$ trong không khí ($n_0 = 1$) trên đường truyền của một tia sáng làm quang lộ tia đó tăng thêm bao nhiêu?`,
            answer: String.raw`Tăng thêm $\Delta L = (n - 1)e$, vì đoạn không khí dày $e$ (quang lộ $1\cdot e$) được thay bằng vật liệu chiết suất $n$ (quang lộ $n e$).`,
            tag: 'Ứng dụng quang lộ',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // TOPIC 5.2 — Giao thoa qua hai khe Young & Sự phân bố cường độ
      // (Slides 15–26, 42: Mục 1.3 & 1.4 trong slide bài giảng)
      // ---------------------------------------------------------------------
      {
        id: 'PHY00002-c5-t2',
        title: 'Giao thoa qua hai khe Young & Sự phân bố cường độ giao thoa',
        summary:
          'Hình học thí nghiệm hai khe Young, hiệu quang lộ ΔL = ℓ sin θ ≈ ℓy/D, vị trí vân sáng y_s = ki, vân tối y_t = (k + 1/2)i, khoảng vân i = λD/ℓ, bài toán đếm vân trong vùng góc/vùng màn, trùng vân 2 bức xạ và quy luật phân bố cường độ I = I₀ cos²(φ/2).',
        keywords: [
          'hai khe Young',
          'khoảng vân',
          'vị trí vân sáng',
          'vị trí vân tối',
          'vân sáng trung tâm',
          'đếm số vân sáng',
          'trùng vân giao thoa',
          'phân bố cường độ giao thoa',
          'góc nhỏ',
          'I0 cos bình phi chia 2',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Hiệu quang lộ, Vị trí vân & Khoảng vân trong thí nghiệm Young (Slides 17–19)',
            formula: String.raw`\begin{aligned}
\Delta L &= r_2 - r_1 = \ell\sin\theta \approx \ell\tan\theta = \ell\frac{y}{D} \\
\text{Max (bright):}\quad \Delta L &= \ell\sin\theta = k\lambda \implies y_s = k\frac{\lambda D}{\ell} = k i \qquad (k = 0, \pm 1, \pm 2, \dots) \\
\text{Min (dark):}\quad \Delta L &= \ell\sin\theta = \left(k + \frac{1}{2}\right)\lambda \implies y_t = \left(k + \frac{1}{2}\right)\frac{\lambda D}{\ell} = \left(k + \frac{1}{2}\right)i \\
i &= \frac{\lambda D}{\ell}
\end{aligned}`,
            condition: String.raw`Ký hiệu chuẩn trên slide HCMUS: $\ell$ là khoảng cách giữa hai khe $O_1, O_2$ (một số đề thi dùng $a$ hoặc $d$), $D$ là khoảng cách từ mặt phẳng hai khe đến màn quan sát, $y$ là tọa độ điểm $M$ tính từ vân sáng trung tâm $O$ (VSTT, ứng với $k = 0$), $\theta$ là góc nhìn từ trung điểm $B$ của hai khe đến $M$. **Khoảng vân $i = \frac{\lambda D}{\ell}$** là khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-young-double-slit.svg',
            alt: 'Sơ đồ thí nghiệm giao thoa qua hai khe Young kèm hiệu đường đi và đồ thị phân bố cường độ sáng dạng cos bình trên màn quan sát',
            title: String.raw`Hình 5.2 — Thí nghiệm hai khe Young & Phân bố cường độ $I = I_0\cos^2(\varphi/2)$`,
            caption: String.raw`Hai tia từ hai khe gặp nhau trên màn cách $D$ tạo hiệu quang lộ $\Delta L = \ell\sin\theta$, sinh hệ vân sáng–tối cách đều nhau một khoảng vân $i = \frac{\lambda D}{\ell}$ với đỉnh cường độ bằng nhau.`,
          },
          {
            type: 'table',
            title: '2. Quy ước bậc vân & Các công thức đếm vân hay ra trong đề thi HCMUS',
            headers: ['Dạng yêu cầu', 'Công thức áp dụng', 'Lưu ý quan trọng'],
            rows: [
              [
                String.raw`Vị trí **vân sáng bậc $m$** ($m \ge 1$)`,
                String.raw`$y_{sm} = \pm m i = \pm m\dfrac{\lambda D}{\ell}$`,
                String.raw`Vân sáng trung tâm ứng $m = 0$.`,
              ],
              [
                String.raw`Vị trí **vân tối bậc $m$** (hay thứ $m$, $m \ge 1$)`,
                String.raw`$y_{tm} = \pm \left(m - \dfrac{1}{2}\right)i$ (tức $k = m - 1$ ở nhánh dương)`,
                String.raw`Vân tối bậc 1 cách VSTT $0.5 i$; bậc 2 cách $1.5 i$; bậc 5 cách $4.5 i$ (khớp Đề 04/07/2025 Ca 1 & BT 2, 3 tr. 23).`,
              ],
              [
                'Khoảng cách giữa $N$ vân sáng (hoặc tối) liên tiếp',
                String.raw`$L_{N} = (N - 1)i$`,
                String.raw`Ví dụ: 5 vân sáng liên tiếp dài $4i$; 15 vân sáng liên tiếp dài $14i$; 11 vân tối liên tiếp dài $10i$ (Đề 2025 & 2026!).`,
              ],
              [
                'Số vân sáng trong khoảng góc $-\\theta_0 < \\theta < +\\theta_0$',
                String.raw`$-\sin\theta_0 < \dfrac{k\lambda}{\ell} < +\sin\theta_0 \implies N_s = 2 k_{\max} + 1$`,
                String.raw`Dùng đúng $\sin\theta$ (KHÔNG dùng xấp xỉ $\tan\theta$) khi góc $\theta_0$ lớn (vd $10^\circ, 30^\circ, 45^\circ, 90^\circ$)!`,
              ],
              [
                'Vị trí trùng nhau của 2 vân sáng $\\lambda_1, \\lambda_2$',
                String.raw`$k_1\lambda_1 = k_2\lambda_2 \implies \dfrac{k_1}{k_2} = \dfrac{\lambda_2}{\lambda_1}$ (rút gọn tối giản)`,
                String.raw`Vị trí gần VSTT nhất lấy cặp nguyên dương tối giản $(k_1, k_2)$ nhỏ nhất; luôn kiểm tra $\sin\theta = \frac{k_1\lambda_1}{\ell} < 1$!`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-double-wavelength-overlap.svg',
            alt: 'Hai dải vân giao thoa song song của hai bước sóng lambda 1 và lambda 2 đánh dấu vân trung tâm và vị trí vân sáng trùng nhau đầu tiên',
            title: String.raw`Hình 5.3 — Hiện tượng trùng vân giao thoa của hai bước sóng $\lambda_1, \lambda_2$`,
            caption: String.raw`Hai hệ vân có khoảng vân tỉ lệ $i_1 : i_2 = \lambda_1 : \lambda_2$ luôn trùng nhau tại vân trung tâm $k = 0$ và trùng lại lần đầu khi $k_1\lambda_1 = k_2\lambda_2$ với cặp $(k_1, k_2)$ tối giản.`,
          },
          {
            type: 'formula',
            title: '3. Sự phân bố cường độ giao thoa hai khe Young (Slides 23–25)',
            formula: String.raw`\begin{aligned}
\vec{E} &= \vec{E}_1 + \vec{E}_2 \implies I \propto E^2 = E_1^2 + E_2^2 + 2(\vec{E}_1\cdot\vec{E}_2) \\
\bar{I} &= \overline{E_1^2} + \overline{E_2^2} + 2\overline{(\vec{E}_1\cdot\vec{E}_2)} \\
\text{Incoherent:}\quad \overline{(\vec{E}_1\cdot\vec{E}_2)} &= 0 \implies \bar{I}_{\text{inc}} = \bar{I}_1 + \bar{I}_2 \\
\text{Coherent } (E_{01}=E_{02}=E_0):\quad \varphi &= \frac{2\pi}{\lambda}\Delta L = \frac{2\pi}{\lambda}\ell\sin\theta \\
I &= I_0\cos^2\!\left(\frac{\varphi}{2}\right) = I_0\cos^2\!\left(\frac{\pi\ell\sin\theta}{\lambda}\right), \qquad I_0 = 4\bar{I}_1
\end{aligned}`,
            condition: String.raw`Với hai khe giống hệt nhau cùng biên độ điện trường $E_0$: tại cực đại giao thoa ($\vec{E}_1 = \vec{E}_2$), $\bar{I} = I_0 = 4\bar{I}_1$; tại cực tiểu giao thoa ($\vec{E}_1 = -\vec{E}_2$), $\bar{I} = 0$. Đồ thị $I/I_0$ theo $\ell\sin\theta/\lambda$ là hàm $\cos^2$ tuần hoàn bằng nhau về đỉnh cực đại (khi bỏ qua ảnh hưởng nhiễu xạ qua từng khe).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-young-glass-plate.svg',
            alt: 'Thí nghiệm hai khe Young có đặt bản thủy tinh mỏng bề dày e chiết suất n trước một khe làm dịch chuyển vân sáng trung tâm về phía khe đặt bản mỏng',
            title: String.raw`Hình 5.4 — Dịch chuyển hệ vân Young khi đặt bản mỏng $(e, n)$ trước một khe`,
            caption: String.raw`Bản mỏng làm quang lộ tia đi qua nó tăng thêm $(n - 1)e$, khiến vân sáng trung tâm và toàn hệ vân dịch chuyển về phía khe có bản mỏng một đoạn $\Delta y = \frac{(n - 1)e D}{\ell}$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Điều kiện góc nhỏ sin θ ≈ tan θ có giới hạn gì?',
              content: String.raw`[Gợi ý tư duy] Công thức $y_s = k\frac{\lambda D}{\ell}$ chỉ chính xác khi $y \ll D$ (góc $\theta$ rất nhỏ, dưới khoảng $5^\circ$–$10^\circ$) để $\sin\theta \approx \tan\theta = y/D$. Khi đề hỏi đếm vân trên **toàn màn** ($-90^\circ < \theta < +90^\circ$) hoặc trong góc lớn như $-45^\circ < \theta < +45^\circ$, bạn **bắt buộc** quay về công thức gốc chính xác $\ell\sin\theta = k\lambda$. Ngoài ra, vì $|\sin\theta| < 1$ nên mọi bậc vân $k$ có $|k|\lambda \ge \ell$ **không thể tồn tại về mặt vật lý** (đây chính là lý do Slide 22 ghi chú đỏ rất tinh tế cho Ví dụ 3!).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: '1. Dẫn xuất hiệu quang lộ ΔL = ℓ sin θ từ hình học hai khe Young (Slides 17–18)',
              formula: String.raw`\begin{aligned}
\Delta L &= r_2 - r_1 \quad \text{(drop } O_2 H \perp O_1 M \text{ so } O_1 H \approx r_1 - r_2 \text{)} \\
\text{Since } D \gg \ell:\quad O_1 M \parallel O_2 M \parallel BM &\implies \widehat{O_1 O_2 H} \approx \theta \\
\implies |\Delta L| &= O_1 H = \ell\sin\theta \\
\text{For small } \theta:\quad \sin\theta \approx \tan\theta &= \frac{y}{D} \implies \Delta L \approx \ell\frac{y}{D}
\end{aligned}`,
              condition: String.raw`Giả thiết $D \gg \ell$ đảm bảo hai tia $O_1 M, O_2 M$ gần như song song với đoạn $BM$, giúp tính hiệu đường đi bằng hình chiếu $\ell\sin\theta$.`,
            },
            {
              type: 'formula',
              title: '2. Dẫn xuất công thức phân bố cường độ I = I₀ cos²(φ/2) (Slides 24–25)',
              formula: String.raw`\begin{aligned}
E_1 &= E_0\sin(\omega t), \qquad E_2 = E_0\sin(\omega t + \varphi) \\
E &= E_1 + E_2 = E_0\big[\sin(\omega t) + \sin(\omega t + \varphi)\big] = 2 E_0\cos\!\left(\frac{\varphi}{2}\right)\sin\!\left(\omega t + \frac{\varphi}{2}\right) \\
I &\propto \overline{E^2} = 4 E_0^2\cos^2\!\left(\frac{\varphi}{2}\right)\underbrace{\overline{\sin^2\!\left(\omega t + \frac{\varphi}{2}\right)}}_{=\,1/2} = 2 E_0^2\cos^2\!\left(\frac{\varphi}{2}\right) \\
\implies I &= I_0\cos^2\!\left(\frac{\varphi}{2}\right) = I_0\cos^2\!\left(\frac{\pi\ell\sin\theta}{\lambda}\right)
\end{aligned}`,
              condition: String.raw`Chú ý giá trị trung bình theo thời gian $\overline{\sin^2(\omega t + \varphi/2)} = \frac{1}{2}$, còn cường độ cực đại $I_0 \propto 2E_0^2 = 4\left(\frac{1}{2}E_0^2\right) = 4 \bar{I}_1$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho khoảng cách dịch chuyển màn $\Delta D$ làm vị trí vân sáng bậc $k$ đổi từ $y_1$ sang $y_2$ (Đề HK2 2021–2022 Ca 1)`,
              method: String.raw`Viết $y_1 = k\frac{\lambda D}{\ell}$ và $y_2 = k\frac{\lambda(D + \Delta D)}{\ell}$ $\implies$ trừ vế theo vế: $y_2 - y_1 = k\frac{\lambda\,\Delta D}{\ell} \implies \lambda = \frac{(y_2 - y_1)\ell}{k\,\Delta D}$ (không cần biết $D$ ban đầu!).`,
            },
            {
              signal: String.raw`Đề hỏi đếm số vân sáng / vân tối trong vùng đối xứng $[-L/2;\; +L/2]$ trên màn (Đề 28/01/2026)`,
              method: String.raw`Tính khoảng vân $i = \frac{\lambda D}{\ell}$. Vân sáng: $|k|i \le \frac{L}{2} \implies k_{\max} = \left\lfloor \frac{L}{2i} \right\rfloor \Rightarrow N_s = 2k_{\max} + 1$. Vân tối: $\left|k + \frac{1}{2}\right|i \le \frac{L}{2} \implies m_{\max} = \left\lfloor \frac{L}{2i} + \frac{1}{2} \right\rfloor \Rightarrow N_t = 2m_{\max}$.`,
              note: String.raw`Đọc kỹ xem đề có tính vân nằm **đúng tại biên** vùng quan sát hay không ($\le$ so với $<$).`,
            },
            {
              signal: String.raw`Đề cho tỉ lệ cường độ $I / I_0$ tại điểm $P$ và hỏi độ lệch pha $\varphi$ nhỏ nhất hoặc hiệu quang lộ $\Delta L$`,
              method: String.raw`Từ $\cos^2(\varphi/2) = I/I_0 \implies \varphi_{\min} = 2\arccos\!\left(\sqrt{I/I_0}\right)$ (đơn vị $\text{rad}$!) $\to$ $\Delta L = \frac{\varphi_{\min}}{2\pi}\lambda$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c5-ex3',
            title: 'Ví dụ 1 & Ví dụ 2 (Slides 20–21) — Xác định bậc vân & Đếm vân sáng trong khoảng góc',
            difficulty: 'basic',
            problem: String.raw`**Phần A (Ví dụ 1 — Slide 20):** Trong thực nghiệm giao thoa qua 2 khe Young có $\ell = 0.150\ \text{mm}$, $D = 120\ \text{cm}$, $\lambda = 833\ \text{nm}$, điểm $P$ trên màn có tọa độ $y = 2.00\ \text{cm}$.
a) Tính hiệu quang lộ $\Delta L$ giữa hai tia đến $P$.
b) Biểu diễn $\Delta L$ theo $\lambda$ và kết luận tại $P$ là vân sáng hay vân tối, bậc mấy?

**Phần B (Ví dụ 2 — Slide 21):** Với hai khe cách nhau $\ell = 0.320\ \text{mm}$ và ánh sáng $\lambda = 500\ \text{nm}$, kể cả vân sáng trung tâm, có bao nhiêu vân sáng quan sát được trong khoảng góc $-45^\circ < \theta < +45^\circ$?`,
            problemFigure: {
              src: '/figures/phy00002/c5-young-double-slit.svg',
              alt: 'Sơ đồ hình học thí nghiệm giao thoa qua hai khe Young với góc nhìn theta, khoảng cách hai khe và tọa độ điểm trên màn',
              title: String.raw`Sơ đồ hình học giao thoa hai khe Young (Ví dụ 1 & 2)`,
              caption: String.raw`Quan hệ giữa khoảng cách hai khe, khoảng cách màn $D$, góc quan sát $\theta$ và vị trí điểm $M$ trên màn giao thoa.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Phần A: Kiểm tra $y/D = 2/120 \approx 0.0167 \ll 1$ (góc rất nhỏ) nên dùng chính xác $\Delta L = \ell \frac{y}{D}$. Đổi tất cả về mét: $\ell = 0.150\times 10^{-3}\ \text{m}$, $y = 2.00\times 10^{-2}\ \text{m}$, $D = 1.20\ \text{m}$.`,
              String.raw`Bước 2 — Phần B: Góc $\theta$ lên tới $\pm 45^\circ$ (góc lớn!), bắt buộc dùng điều kiện chính xác $\ell\sin\theta = k\lambda$ và bất đẳng thức nghiêm ngặt $-\frac{\sqrt{2}}{2} < \sin\theta < +\frac{\sqrt{2}}{2}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Phần A (Slide 20)',
                formula: String.raw`\begin{aligned}
\Delta L &= \ell\frac{y}{D} = (0.150 \times 10^{-3})\cdot\frac{2.00 \times 10^{-2}}{1.20} = 2.50 \times 10^{-6}\ \text{m} = 2.50\ \mu\text{m} \\
m &= \frac{\Delta L}{\lambda} = \frac{2.50 \times 10^{-6}}{833 \times 10^{-9}} \approx 3.001 \approx 3 \implies \Delta L = 3\lambda
\end{aligned}`,
                condition: String.raw`Vì $\Delta L = 3\lambda$ ($m = 3 \in \mathbb{Z}$), tại điểm $P$ là **vân sáng bậc 3**.`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Phần B (Slide 21)',
                formula: String.raw`\begin{aligned}
-45^\circ < \theta < +45^\circ &\implies -\frac{\sqrt{2}}{2} < \sin\theta < +\frac{\sqrt{2}}{2} \\
\Delta L = \ell\sin\theta = k\lambda &\implies \sin\theta = \frac{k\lambda}{\ell} \\
-\frac{\sqrt{2}}{2}\frac{\ell}{\lambda} < k < +\frac{\sqrt{2}}{2}\frac{\ell}{\lambda}, \qquad \frac{\sqrt{2}}{2}\cdot\frac{0.320 \times 10^{-3}}{500 \times 10^{-9}} &\approx 452.55 \\
\implies -452.55 < k < +452.55 &\implies k \in \{-452, \dots, 0, \dots, +452\} \\
N &= 2 k_{\max} + 1 = 2(452) + 1 = 905
\end{aligned}`,
                condition: String.raw`Kể cả vân sáng trung tâm ($k = 0$), có tất cả **$905$ vân sáng** trong khoảng góc $-45^\circ < \theta < +45^\circ$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên cộng $+1$ cho vân sáng trung tâm ($k = 0$) khi đếm số vân sáng đối xứng hai bên ($2 k_{\max} + 1$, KHÔNG phải $2 k_{\max}$!).`,
              String.raw`Dùng nhầm $\tan 45^\circ = 1$ thay vì $\sin 45^\circ = \frac{\sqrt{2}}{2}$ cho điều kiện giao thoa ở góc lớn.`,
            ],
          },
          {
            id: 'phy00002-c5-ex4',
            title: 'Ví dụ 3 & Bài tập ôn 1 (Slides 22, 42) — Giao thoa hai bước sóng & Cảnh báo giới hạn góc nhỏ',
            difficulty: 'medium',
            problem: String.raw`Một nguồn sáng phát ra ánh sáng nhìn thấy gồm 2 bước sóng $\lambda_1 = 430\ \text{nm}$ và $\lambda_2 = 510\ \text{nm}$, chiếu qua 2 khe Young cách nhau $\ell = 0.025\ \text{mm}$, màn đặt cách 2 khe $D = 1.5\ \text{m}$ (Slide 42; chú thích thêm trường hợp Slide 22 với $D = 1.2\ \text{m}, \ell = 20\ \mu\text{m}$).
a) Tính khoảng cách $\Delta y$ giữa hai vân sáng bậc 3 của hai bước sóng.
b) Xác định vị trí gần vân trung tâm nhất mà vân sáng của hai sóng trùng nhau (và kiểm tra điều kiện vật lý của phép xấp xỉ góc nhỏ).`,
            problemFigure: {
              src: '/figures/phy00002/c5-double-wavelength-overlap.svg',
              alt: 'Sơ đồ hai hệ vân giao thoa đồng thời của hai bước sóng lambda 1 và lambda 2 với vị trí vân trùng nhau',
              title: String.raw`Sơ đồ chồng chập hai hệ vân giao thoa $\lambda_1$ và $\lambda_2$ (Ví dụ 3)`,
              caption: String.raw`Minh họa khoảng cách lệch nhau giữa các vân cùng bậc và điều kiện trùng vân $k_1\lambda_1 = k_2\lambda_2$ khi chiếu đồng thời hai bức xạ đơn sắc.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Câu (a): Với $k = 3$, tính $y_{s3}(\lambda_1) = 3\frac{\lambda_1 D}{\ell}$ và $y_{s3}(\lambda_2) = 3\frac{\lambda_2 D}{\ell}$, lấy hiệu $\Delta y = 3(\lambda_2 - \lambda_1)\frac{D}{\ell}$. Chú ý tỉ số $D/\ell = 1.5 / (25\times 10^{-6}) = 60\,000$ (bằng đúng $1.2 / (20\times 10^{-6})$ ở Slide 22).`,
              String.raw`Bước 2 — Câu (b): Giải điều kiện trùng vân $k_1 \lambda_1 = k_2 \lambda_2 \implies \frac{k_1}{k_2} = \frac{510}{430} = \frac{51}{43}$ (tối giản vì $43$ là số nguyên tố).`,
              String.raw`Bước 3 — Kiểm tra giới hạn vật lý $\sin\theta = \frac{k_1\lambda_1}{\ell}$ để hiểu ghi chú đỏ cực kỳ quan trọng của giảng viên trên Slide 22!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Khoảng cách giữa hai vân sáng bậc 3',
                formula: String.raw`\begin{aligned}
\Delta y &= y_{s3}(\lambda_2) - y_{s3}(\lambda_1) = 3(\lambda_2 - \lambda_1)\frac{D}{\ell} \\
&= 3(510 - 430)\times 10^{-9}\cdot\frac{1.5}{0.025 \times 10^{-3}} \\
&= 3(80 \times 10^{-9})(6.0 \times 10^4) = 0.0144\ \text{m} = 1.44\ \text{cm}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Vị trí vân sáng trùng nhau gần trung tâm nhất',
                formula: String.raw`\begin{aligned}
y_1 = y_2 &\iff k_1\frac{\lambda_1 D}{\ell} = k_2\frac{\lambda_2 D}{\ell} \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} = \frac{510}{430} = \frac{51}{43} \\
&\implies k_1 = 51,\quad k_2 = 43 \\
y_{\text{approx}} &= k_1\frac{\lambda_1 D}{\ell} = 51 \times (430 \times 10^{-9}) \times (6.0 \times 10^4) = 1.3158\ \text{m} \approx 1.32\ \text{m}
\end{aligned}`,
              },
              {
                type: 'callout',
                variant: 'warning',
                title: 'Kiểm tra vật lý (Giải thích ghi chú đỏ trên Slide 22)',
                content: String.raw`Với dữ kiện Slide 22 ($\ell = 20\ \mu\text{m}, D = 1.2\ \text{m}$): $\sin\theta = \frac{k_1\lambda_1}{\ell} = \frac{51 \times 0.43}{20} = 1.0965 > 1$ — **vô nghiệm vật lý**, nên thực tế không tồn tại vân trùng bậc $(51, 43)$! Còn với dữ kiện Slide 42 ($\ell = 25\ \mu\text{m}, D = 1.5\ \text{m}$): $\sin\theta = \frac{51 \times 0.43}{25} = 0.8772 < 1 \implies \theta \approx 61.31^\circ$ (góc rất lớn nên $y_{\text{exact}} = D\tan\theta \approx 2.74\ \text{m} \neq 1.32\ \text{m}$). Khi đi thi, nếu đề cho $\ell \gg k_1\lambda_1$ (như Đề 04/07/2025 Ca 1 với $\ell = 0.2\ \text{mm}$), góc rất nhỏ nên $y = k_1\frac{\lambda_1 D}{\ell}$ hoàn toàn chính xác!`,
              },
            ],
            pitfalls: [
              String.raw`Quên rút gọn phân số $\frac{\lambda_2}{\lambda_1}$ về tối giản khi tìm vị trí trùng **gần vân trung tâm nhất**.`,
              String.raw`Nhầm $k_1$ với $k_2$: bước sóng **nhỏ hơn** ($\lambda_1 = 430\ \text{nm}$) luôn có bậc vân **lớn hơn** ($k_1 = 51 > k_2 = 43$).`,
            ],
          },
          {
            id: 'phy00002-c5-ex5',
            title: 'Ví dụ 3 mục 1.4 (Slide 26) — Độ lệch pha & Hiệu quang lộ từ tỉ số cường độ sáng',
            difficulty: 'basic',
            problem: String.raw`Biết cường độ sáng tại điểm $P$ trên màn trong nền giao thoa qua 2 khe Young bằng $60\%$ cường độ cực đại ($I = 0.60\,I_0$).
a) Tính độ lệch pha nhỏ nhất $\varphi$ giữa hai tia sáng đến $P$.
b) Với kết quả câu (a), tính hiệu quang lộ $\Delta L$ giữa hai tia sáng biết bước sóng ánh sáng $\lambda = 500\ \text{nm}$.`,
            problemFigure: {
              src: '/figures/phy00002/c5-young-double-slit.svg',
              alt: 'Đồ thị phân bố cường độ giao thoa dạng cos bình theo tọa độ trên màn của thí nghiệm hai khe Young',
              title: String.raw`Đồ thị phân bố cường độ giao thoa hai khe Young (Ví dụ 3, mục 1.4)`,
              caption: String.raw`Đường cong cường độ $I = I_0\cos^2(\varphi/2)$ dọc theo màn quan sát liên hệ tỉ số cường độ $I/I_0$ với độ lệch pha $\varphi$ và hiệu quang lộ $\Delta L$.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Áp dụng công thức phân bố cường độ giao thoa hai khe Young $I = I_0\cos^2(\varphi/2)$ với $I/I_0 = 0.60$.`,
              String.raw`Bước 2 — Để có độ lệch pha dương nhỏ nhất, lấy nhánh dương $\cos(\varphi/2) = +\sqrt{0.60}$ và tính $\arccos$ theo **radian**!`,
              String.raw`Bước 3 — Dùng hệ thức $\frac{\Delta L}{\lambda} = \frac{\varphi}{2\pi}$ để rút ra $\Delta L$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Độ lệch pha nhỏ nhất giữa hai tia sáng',
                formula: String.raw`\begin{aligned}
I &= I_0\cos^2\!\left(\frac{\varphi}{2}\right) = 0.60\,I_0 \\
\implies \cos\!\left(\frac{\varphi}{2}\right) &= \sqrt{0.60} \approx 0.7746 \\
\implies \frac{\varphi}{2} &= \arccos(\sqrt{0.60}) \approx 0.6847\ \text{rad} \\
\implies \varphi &\approx 1.3694\ \text{rad} \approx 1.37\ \text{rad}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Hiệu quang lộ giữa hai tia sáng',
                formula: String.raw`\Delta L = \frac{\varphi}{2\pi}\lambda \approx \frac{1.3694}{2\pi} \times 500\ \text{nm} \approx 108.98\ \text{nm} \approx 109\ \text{nm}`,
                condition: String.raw`Khớp hoàn toàn với đáp số trên Slide 26: $\varphi = 1.37\ \text{rad}$ và $\Delta L = 109\ \text{nm}$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên lấy căn bậc hai của $0.60$ (viết nhầm $\cos(\varphi/2) = 0.60$ thay vì $\sqrt{0.60}$).`,
              String.raw`Quên nhân $2$ sau khi bấm $\arccos(\sqrt{0.60})$, hoặc để máy tính ở chế độ độ (DEG) rồi đem chia $2\pi$ ở câu (b)!`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc công thức hiệu quang lộ $\Delta L = \ell\sin\theta \approx \ell\frac{y}{D}$ và khoảng vân $i = \frac{\lambda D}{\ell}$.`,
          String.raw`Phân biệt chính xác $y_{sm} = m i$ (vân sáng bậc $m$) và $y_{tm} = \left(m - \frac{1}{2}\right)i$ (vân tối bậc $m$, $m \ge 1$).`,
          String.raw`Nhớ khoảng cách giữa $N$ vân sáng (hoặc tối) liên tiếp bằng $(N - 1)i$, và đếm vân góc lớn phải dùng $\ell\sin\theta = k\lambda$.`,
          String.raw`Thuộc công thức phân bố cường độ $I = I_0\cos^2(\varphi/2) = I_0\cos^2\!\left(\frac{\pi\ell\sin\theta}{\lambda}\right)$ với $I_0 = 4\bar{I}_1$.`,
          String.raw`Biết tìm vị trí trùng vân của 2 bức xạ bằng tỉ số tối giản $\frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c5-fc7',
            question: String.raw`Viết công thức khoảng vân $i$, vị trí vân sáng và vị trí vân tối trong thí nghiệm hai khe Young.`,
            answer: String.raw`Khoảng vân: $i = \frac{\lambda D}{\ell}$. Vân sáng: $y_s = k i = k\frac{\lambda D}{\ell}$ ($k \in \mathbb{Z}$). Vân tối: $y_t = \left(k + \frac{1}{2}\right)i$ ($k \in \mathbb{Z}$; vân tối bậc $m \ge 1$ cách tâm $\left(m - \frac{1}{2}\right)i$).`,
            tag: 'Khe Young',
          },
          {
            id: 'phy00002-c5-fc8',
            question: String.raw`Khi nào được dùng $\Delta L = \ell\frac{y}{D}$ và khi nào BẮT BUỘC dùng $\Delta L = \ell\sin\theta$?`,
            answer: String.raw`Chỉ dùng $\ell\frac{y}{D}$ khi góc nhỏ ($y \ll D$). Khi đếm vân trong vùng góc lớn (vd $-45^\circ < \theta < +45^\circ$ hay toàn màn $|\theta| < 90^\circ$) bắt buộc dùng công thức chính xác $\ell\sin\theta = k\lambda$.`,
            tag: 'Điều kiện áp dụng',
          },
          {
            id: 'phy00002-c5-fc9',
            question: String.raw`Khoảng cách giữa $15$ vân sáng liên tiếp trên màn giao thoa Young bằng bao nhiêu lần khoảng vân $i$?`,
            answer: String.raw`Bằng $(15 - 1)i = 14i$. Tổng quát, $N$ vân cùng loại liên tiếp cách nhau đúng $(N - 1)i$.`,
            tag: 'Đếm vân',
          },
          {
            id: 'phy00002-c5-fc10',
            question: String.raw`Viết quy luật phân bố cường độ giao thoa qua hai khe Young giống hệt nhau theo độ lệch pha $\varphi$ và theo góc $\theta$.`,
            answer: String.raw`$I = I_0\cos^2\!\left(\frac{\varphi}{2}\right) = I_0\cos^2\!\left(\frac{\pi\ell\sin\theta}{\lambda}\right)$, trong đó $\varphi = \frac{2\pi}{\lambda}\ell\sin\theta$ và $I_0 = 4\bar{I}_1$.`,
            tag: 'Phân bố cường độ',
          },
          {
            id: 'phy00002-c5-fc11',
            question: String.raw`Cách tìm vị trí gần vân trung tâm nhất mà hai vân sáng của $\lambda_1$ và $\lambda_2$ trùng nhau?`,
            answer: String.raw`Từ $k_1\lambda_1 = k_2\lambda_2 \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}$, rút gọn về phân số tối giản để lấy cặp số nguyên dương $(k_1, k_2)$ nhỏ nhất, rồi tính $y = k_1\frac{\lambda_1 D}{\ell}$ (kiểm tra $\sin\theta = \frac{k_1\lambda_1}{\ell} < 1$).`,
            tag: 'Trùng vân',
          },
          {
            id: 'phy00002-c5-fc12',
            question: String.raw`Nếu dịch chuyển màn quan sát ra xa hai khe thêm một đoạn $\Delta D$ thì khoảng vân $i$ tăng hay giảm một lượng bao nhiêu?`,
            answer: String.raw`Vì $i = \frac{\lambda D}{\ell}$ tỉ lệ thuận với $D$, khoảng vân **tăng** thêm một lượng $\Delta i = \frac{\lambda\,\Delta D}{\ell}$.`,
            tag: 'Dịch chuyển màn',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // TOPIC 5.3 — Thay đổi pha do phản xạ & Giao thoa trên bản mỏng
      // (Slides 27–36, 43, 45–47: Mục 1.5 & 1.6 trong slide bài giảng)
      // ---------------------------------------------------------------------
      {
        id: 'PHY00002-c5-t3',
        title: 'Thay đổi pha do phản xạ & Giao thoa trên bản mỏng (Lớp chống phản xạ)',
        summary:
          'Thí nghiệm Gương Lloyd và quy tắc đổi pha π (tương đương +λ/2) khi phản xạ trên môi trường chiết quang hơn (n₁ < n₂); giao thoa trên bản mỏng song song ở góc tới bất kỳ và góc tới vuông góc cho hai chế độ chiết suất (1 mặt đổi pha vs cả 2 mặt đổi pha), ứng dụng lớp chống phản xạ t_min = λ/(4n) và xác định màu phổ ánh sáng trắng.',
        keywords: [
          'gương Lloyd',
          'đổi pha khi phản xạ',
          'mất nửa bước sóng',
          'giao thoa bản mỏng',
          'bong bóng xà phòng',
          'váng dầu trên nước',
          'lớp chống phản xạ',
          'ánh sáng nhìn thấy',
          'bảng màu quang phổ',
          'hiệu quang lộ bản mỏng',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'warning',
            title: '1. Quy tắc vàng về sự thay đổi pha do phản xạ — Gương Lloyd (Slides 27–28)',
            content: String.raw`Trong thí nghiệm **Gương Lloyd**, những điểm $M$ mà lý thuyết (chưa tính đổi pha) dự đoán là sáng thì thực tế lại tối và ngược lại. Điều này chứng tỏ khi phản xạ trên bề mặt môi trường có **chiết suất lớn hơn** môi trường tới ($n_1 < n_2$), tia phản xạ **đổi pha $\pi$ ($180^\circ$)**, tương đương **quang lộ cộng thêm $\frac{\lambda}{2}$**. Ngược lại, khi phản xạ trên môi trường có **chiết suất nhỏ hơn** ($n_1 > n_2$), tia phản xạ **không đổi pha ($0$)** (không cộng thêm $\frac{\lambda}{2}$).`,
          },
          {
            type: 'formula',
            title: '2. Hiệu quang lộ trên bản mỏng chiết suất n, bề dày t (Slides 28–29, 36)',
            formula: String.raw`\begin{aligned}
\text{Oblique incidence (in air, } 1 < n > 1 \text{):}\quad \Delta L &= 2t\sqrt{n^2 - \sin^2 i} - \frac{\lambda}{2} \\
\text{Normal incidence, Case 1 } (n_0 < n > n' \text{ or } n_0 > n < n'):\quad L_1 &= L_0 + \frac{\lambda}{2},\quad L_2 = L_0 + 2nt \\
\implies \Delta L &= L_2 - L_1 = 2nt - \frac{\lambda}{2} \\
\text{Normal incidence, Case 2 } (n_0 < n < n'):\quad L_1 &= L_0 + \frac{\lambda}{2},\quad L_2 = L_0 + 2nt + \frac{\lambda}{2} \\
\implies \Delta L &= L_2 - L_1 = 2nt
\end{aligned}`,
            condition: String.raw`Luôn viết tường minh $L_1$ (tia phản xạ ở mặt trên $n_0/n$) và $L_2$ (tia phản xạ ở mặt dưới $n/n'$) rồi lấy hiệu $\Delta L = L_2 - L_1$! Sai chỉ một dấu $\frac{\lambda}{2}$ sẽ đảo ngược hoàn toàn cực đại và cực tiểu.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Sơ đồ giao thoa trên bản mỏng chế độ 1 lần đảo pha khi n1 nhỏ hơn n2 và n2 lớn hơn n3 với mặt trên đảo pha pi và mặt dưới không đảo pha',
            title: String.raw`Hình 5.5 — Giao thoa bản mỏng Chế độ 1: Chỉ $1$ mặt đảo pha ($n_1 < n_2 > n_3$)`,
            caption: String.raw`Ánh sáng phản xạ tại mặt trên ($n_1 < n_2$) bị đảo pha $\pi$ ($+\lambda/2$), còn phản xạ tại mặt dưới ($n_2 > n_3$) không đảo pha (như màng xà phòng trong không khí hay váng dầu trên nước).`,
          },
          {
            type: 'table',
            title: '3. Bảng tổng hợp 2 chế độ Giao thoa bản mỏng ở góc tới vuông góc (Slides 29–36, 43–47)',
            headers: ['Tiêu chí', 'Chế độ 1: Chỉ 1 mặt đổi pha ($n_0 < n > n\'$)', 'Chế độ 2: Cả 2 mặt đổi pha ($n_0 < n < n\'$)'],
            rows: [
              [
                'Ví dụ thực tế',
                'Bong bóng xà phòng trong không khí ($1 < 1.33 > 1$); váng dầu trên nước ($1 < 1.45 > 1.33$); màng $\\text{TiO}_2$ trên thủy tinh ($1 < 2.4 > 1.5$).',
                'Lớp $\\text{MgF}_2$ / polymer / rượu phủ trên thủy tinh, nhôm, đế pin Mặt Trời ($1 < 1.38 < 1.61$; $1 < 1.47 < 1.52$).',
              ],
              [
                'Hiệu quang lộ $\\Delta L$',
                String.raw`$\Delta L = 2nt - \dfrac{\lambda}{2}$`,
                String.raw`$\Delta L = 2nt$`,
              ],
              [
                '**Cực đại phản xạ** (sáng nhất / nhìn thấy rõ)',
                String.raw`$2nt = \left(k + \dfrac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$) $\implies t_{\min} = \dfrac{\lambda}{4n}$`,
                String.raw`$2nt = k\lambda$ ($k = 1, 2, 3, \dots$) $\implies t_{\min} = \dfrac{\lambda}{2n}$`,
              ],
              [
                '**Cực tiểu phản xạ** (triệt tiêu / chống phản xạ / màu còn thiếu)',
                String.raw`$2nt = k\lambda$ ($k = 1, 2, \dots$ với $t > 0$) $\implies t_{\min} = \dfrac{\lambda}{2n}$`,
                String.raw`$2nt = \left(k + \dfrac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$) $\implies t_{\min} = \dfrac{\lambda}{4n}$`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ giao thoa trên bản mỏng chế độ 2 lần đảo pha khi n1 nhỏ hơn n2 nhỏ hơn n3 với cả hai mặt trên và dưới đều đảo pha pi như lớp phủ chống phản xạ',
            title: String.raw`Hình 5.6 — Giao thoa bản mỏng Chế độ 2: Cả $2$ mặt đảo pha ($n_1 < n_2 < n_3$)`,
            caption: String.raw`Khi chiết suất tăng theo bậc thang $n_1 < n_2 < n_3$ (như lớp phủ chống phản xạ $\text{MgF}_2$ hoặc polymer trên thủy tinh), hai lần đảo pha $\pi$ triệt tiêu nhau nên $\Delta L = 2n_2 t$.`,
          },
          {
            type: 'table',
            title: '4. Bảng bước sóng ánh sáng nhìn thấy (380 nm ≤ λ ≤ 760 nm) trên Slides 45–47',
            headers: ['Màu sắc', 'Đỏ', 'Da cam', 'Vàng', 'Lục', 'Lam', 'Chàm', 'Tím'],
            rows: [
              [
                String.raw`Bước sóng ($\text{nm}$)`,
                '$640$–$760$',
                '$590$–$650$',
                '$570$–$600$',
                '$500$–$575$',
                '$450$–$510$',
                '$430$–$460$',
                '$380$–$440$',
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao lớp phủ chống phản xạ trên ống kính máy ảnh & pin Mặt Trời phải có n₀ < n < n\' và dày t = λ/(4n)?',
              content: String.raw`[Gợi ý tư duy] Hãy liên tưởng đến sóng truyền trên dây: khi sóng từ dây nhẹ ($n_1$) gặp đầu cố định là dây nặng hơn ($n_2 > n_1$), sóng phản xạ bị **lật ngược đầu** (đổi pha $\pi$); còn khi gặp dây nhẹ hơn ($n_2 < n_1$), sóng phản xạ không bị lật. Nhờ chọn lớp phủ có chiết suất trung gian $n_0 < n < n'$, cả tia phản xạ mặt trên và tia phản xạ mặt dưới đều bị lật pha $180^\circ$ như nhau nên hiệu đổi pha do phản xạ triệt tiêu ($\Delta L = 2nt$). Khi đó, chỉ cần bề dày nhỏ bằng $1/4$ bước sóng trong lớp phủ ($t = \frac{\lambda_n}{4} = \frac{\lambda}{4n}$), tia đi xuống rồi đi lên dài hơn đúng $\frac{\lambda}{2}$, triệt tiêu hoàn toàn tia phản xạ và giúp gần như $100\%$ ánh sáng đi xuyên vào ống kính hoặc tế bào pin Mặt Trời!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất hiệu quang lộ bản mỏng ở góc tới i bất kỳ (Slide 29)',
              formula: String.raw`\begin{aligned}
n_0\sin i &= n\sin r \implies \sin r = \frac{\sin i}{n},\qquad \cos r = \frac{\sqrt{n^2 - \sin^2 i}}{n} \quad (n_0 = 1) \\
\Delta L_{\text{geom}} &= n(AB + BC) - AD = n\frac{2t}{\cos r} - (2t\tan r)\sin i \\
&= \frac{2nt}{\cos r} - 2t\frac{\sin r}{\cos r}(n\sin r) = \frac{2nt(1 - \sin^2 r)}{\cos r} = 2nt\cos r = 2t\sqrt{n^2 - \sin^2 i} \\
\implies \Delta L &= 2t\sqrt{n^2 - \sin^2 i} - \frac{\lambda}{2} \quad (\text{for } 1 < n > 1)
\end{aligned}`,
              condition: String.raw`Khi ánh sáng chiếu gần vuông góc ($i \approx 0 \implies \sin i \approx 0$), công thức rút gọn ngay về $\Delta L = 2nt - \frac{\lambda}{2}$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề hỏi "tính bề dày bé nhất của lớp mỏng để quan sát được tia phản xạ (sáng)" hoặc "để triệt tiêu phản xạ (chống phản xạ)"`,
              method: String.raw`BƯỚC 0: So sánh 3 chiết suất $n_0, n, n'$ để đếm số lần đổi pha ($1$ lần $\Rightarrow \Delta L = 2nt - \frac{\lambda}{2}$; $0$ hoặc $2$ lần $\Rightarrow \Delta L = 2nt$). Sau đó đặt $\Delta L = k\lambda$ (cực đại) hoặc $(k + \frac{1}{2})\lambda$ (cực tiểu) và chọn $k$ nguyên không âm **nhỏ nhất sao cho $t > 0$**!`,
              note: String.raw`Tuyệt đối không học vẹt "$t_{\min} = \lambda/(4n)$ là chống phản xạ" vì ở chế độ 1 (vd bong bóng xà phòng trong không khí), $\lambda/(4n)$ lại là **cực đại phản xạ**!`,
            },
            {
              signal: String.raw`Đề cho 2 bước sóng liên tiếp $\lambda_1, \lambda_2$ cùng cực đại (hoặc cùng cực tiểu, hoặc 1 cực đại & 1 cực tiểu) và hỏi bề dày $t$ hoặc chiết suất $n$`,
              method: String.raw`Lập tỉ số 2 phương trình quang lộ để triệt tiêu $2nt$: ví dụ cùng cực tiểu $2nt = m_1\lambda_1 = m_2\lambda_2 \implies \frac{m_1}{m_2} = \frac{\lambda_2}{\lambda_1}$; hoặc $\lambda_1$ cực tiểu & $\lambda_2$ cực đại: $\frac{k_1 + 1/2}{k_2} = \frac{\lambda_2}{\lambda_1}$ (như Bài tập ôn 2 Slide 43). Giải tìm cặp số nguyên $(k_1, k_2)$ rồi thế ngược tính $t$ hoặc $n$.`,
            },
            {
              signal: String.raw`Đề chiếu ánh sáng trắng ($380\ \text{nm} \le \lambda \le 760\ \text{nm}$) và hỏi các bước sóng (hoặc màu) nhìn thấy / không nhìn thấy`,
              method: String.raw`Rút $\lambda$ theo $k$ (vd $\lambda = \frac{2nt}{k}$ hoặc $\lambda = \frac{2nt}{k+0.5}$), giải bất phương trình $380 \le \lambda \le 760$ để chặn khoảng giá trị nguyên của $k$ (Slide 35) rồi thay từng $k$ nguyên để tìm đủ mọi $\lambda$ thỏa mãn.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c5-ex6',
            title: 'Ví dụ 4 (Slides 30–31) — Phản xạ mạnh nhất trên bong bóng xà phòng',
            difficulty: 'basic',
            problem: String.raw`Một bong bóng xà phòng (chiết suất $n = 1.33$) nổi trong không khí ($n_0 = 1$). Biết bề dày của lớp màng bong bóng là $t = 115\ \text{nm}$. Tính bước sóng của ánh sáng nhìn thấy ($380\ \text{nm} \le \lambda \le 760\ \text{nm}$) để có phản xạ mạnh nhất khi chiếu ánh sáng vuông góc.`,
            problemFigure: {
              src: '/figures/phy00002/c5-thin-film-1shift.svg',
              alt: 'Sơ đồ giao thoa phản xạ của màng bong bóng xà phòng đặt giữa hai lớp không khí',
              title: String.raw`Sơ đồ phản xạ trên màng bong bóng xà phòng trong không khí (Ví dụ 4)`,
              caption: String.raw`Cấu hình $3$ môi trường không khí — màng xà phòng ($n = 1.33$, bề dày $t$) — không khí khi chiếu ánh sáng vuông góc.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Kiểm tra đổi pha ở 2 mặt màng ($1 < 1.33 > 1$): tia 1 phản xạ mặt ngoài (không khí $\to$ xà phòng) đổi pha $180^\circ$ ($+\lambda/2$); tia 2 phản xạ mặt trong (xà phòng $\to$ không khí) không đổi pha.`,
              String.raw`Bước 2 — Viết hiệu quang lộ $\Delta L = L_2 - L_1 = 2nt - \frac{\lambda}{2}$, đặt điều kiện giao thoa cực đại $\Delta L = k\lambda$ và rút $\lambda$ theo $k$.`,
              String.raw`Bước 3 — Thử các số nguyên $k = 0, 1, 2, \dots$ và chỉ giữ lại bước sóng nằm trong miền nhìn thấy $[380;\; 760]\ \text{nm}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Thiết lập điều kiện phản xạ mạnh nhất (GTCĐ)',
                formula: String.raw`\begin{aligned}
L_1 &= L_0 + \frac{\lambda}{2}, \qquad L_2 = L_0 + 2nt \implies \Delta L = 2nt - \frac{\lambda}{2} \\
\Delta L &= k\lambda \implies 2nt = \left(k + \frac{1}{2}\right)\lambda \qquad (k = 0, 1, 2, \dots) \\
\implies \lambda &= \frac{2nt}{k + 0.5} = \frac{2 \times 1.33 \times 115}{k + 0.5} = \frac{305.9}{k + 0.5}\ \text{nm}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Lọc bước sóng trong vùng ánh sáng nhìn thấy',
                formula: String.raw`\begin{aligned}
k = 0 &\implies \lambda = \frac{305.9}{0.5} = 611.8\ \text{nm} \quad \text{(valid, orange-red)} \\
k = 1 &\implies \lambda = \frac{305.9}{1.5} \approx 203.9\ \text{nm} < 380\ \text{nm} \quad \text{(rejected)}
\end{aligned}`,
                condition: String.raw`Vậy bước sóng ánh sáng nhìn thấy phản xạ mạnh nhất là **$\lambda = 611.8\ \text{nm}$** (vùng da cam).`,
              },
            ],
            pitfalls: [
              String.raw`Quên bước đổi pha ở mặt trước của bong bóng nên dùng nhầm $2nt = k\lambda$, cho ra $\lambda = 305.9\ \text{nm}$ (tử ngoại, không nhìn thấy!).`,
              String.raw`Bỏ sót $k = 0$ trong công thức $2nt = (k + 0.5)\lambda$.`,
            ],
          },
          {
            id: 'phy00002-c5-ex7',
            title: 'Ví dụ 5 (Slides 32–36) — Lớp mỏng thiếu bước sóng trong không khí và khi đặt lên thủy tinh',
            difficulty: 'medium',
            problem: String.raw`Một lớp mỏng có chiết suất $n = 1.5$ bao quanh bởi không khí. Chiếu chùm sáng trắng thẳng góc lên bề mặt lớp mỏng này, phân tích các tia phản xạ thấy các bước sóng $360\ \text{nm}$, $450\ \text{nm}$ và $602\ \text{nm}$ bị thiếu (triệt tiêu). Cho miền ánh sáng nhìn thấy là $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.
a) Tính bề dày $t$ của lớp mỏng.
b) Tính các bước sóng ánh sáng nhìn thấy sáng nhất trong nền giao thoa phản xạ.
c) Nếu đặt lớp mỏng này lên bản thủy tinh có chiết suất $n' = 1.6$, hãy tính các bước sóng trong phổ ánh sáng nhìn thấy còn thiếu trong các tia phản xạ.`,
            problemFigure: {
              src: '/figures/phy00002/c5-thin-film-1shift.svg',
              alt: 'Sơ đồ lớp mỏng chiết suất n đặt trong không khí được chiếu thẳng góc với hai tia phản xạ ở mặt trên và mặt dưới',
              title: String.raw`Sơ đồ lớp mỏng đặt trong không khí — cấu hình câu (a, b) (Ví dụ 5)`,
              caption: String.raw`Cấu hình ban đầu ở câu (a, b): lớp mỏng chiết suất $n = 1.5$ bao quanh hai phía bởi không khí ($n_0 = 1.0$) dưới chùm ánh sáng trắng chiếu thẳng góc.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Câu (a) & (b): Lớp mỏng trong không khí ($1 < 1.5 > 1$) thuộc Chế độ 1: $\Delta L = 2nt - \frac{\lambda}{2}$. Các bước sóng còn thiếu thỏa GTCT $\Delta L = (k + \frac{1}{2})\lambda \iff 2nt = m\lambda$ ($m = k + 1 \in \mathbb{N}^*$). Dùng hai bước sóng liên tiếp bị thiếu $\lambda_1 = 360\ \text{nm}, \lambda_2 = 450\ \text{nm}$ để tìm tỉ số $m_1/m_2$.`,
              String.raw`Bước 2 — Câu (b): Sáng nhất thỏa GTCĐ $2nt = (k + 0.5)\lambda$, dùng bất phương trình chặn $k$ từ $380 \le \frac{2nt}{k + 0.5} \le 760$ (mẹo Slide 35).`,
              String.raw`Bước 3 — Câu (c): Đặt lên bản thủy tinh $n' = 1.6 > n = 1.5 \implies$ chuyển sang Chế độ 2 ($1 < 1.5 < 1.6$): cả 2 mặt đều đổi pha $180^\circ$ nên $\Delta L = 2nt$, điều kiện GTCT trở thành $2nt = (k + 0.5)\lambda$ — trùng khớp về mặt toán học với phương trình câu (b)!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Bề dày lớp mỏng',
                formula: String.raw`\begin{aligned}
\Delta L &= 2nt - \frac{\lambda}{2} = \left(k + \frac{1}{2}\right)\lambda \implies 2nt = m\lambda \qquad (m = 1, 2, \dots) \\
\frac{m_1}{m_2} &= \frac{\lambda_2}{\lambda_1} = \frac{450}{360} = \frac{5}{4} \implies m_1 = 5,\quad m_2 = 4 \\
t &= \frac{m_1\lambda_1}{2n} = \frac{5 \times 360}{2 \times 1.5} = 600\ \text{nm}
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo với $m_3 = 3$: $\lambda_3 = \frac{2nt}{3} = \frac{1800}{3} = 600\ \text{nm}$ (phù hợp với giá trị đo thực nghiệm $602\ \text{nm}$ trong đề).`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Các bước sóng sáng nhất trong nền phản xạ',
                formula: String.raw`\begin{aligned}
2nt &= \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{2nt}{k + 0.5} = \frac{1800}{k + 0.5}\ \text{nm} \\
380 \le \frac{1800}{k + 0.5} \le 760 &\implies \frac{1800}{760} - 0.5 \le k \le \frac{1800}{380} - 0.5 \\
&\implies 1.87 \le k \le 4.24 \implies k \in \{2, 3, 4\} \\
k = 2 &\implies \lambda = \frac{1800}{2.5} = 720\ \text{nm} \\
k = 3 &\implies \lambda = \frac{1800}{3.5} \approx 514.3\ \text{nm} \\
k = 4 &\implies \lambda = \frac{1800}{4.5} = 400\ \text{nm}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`3. Câu (c) — Đặt lớp mỏng lên bản thủy tinh $n' = 1.6 > n = 1.5$`,
                formula: String.raw`\begin{aligned}
L_1 &= L_0 + \frac{\lambda}{2}, \qquad L_2 = L_0 + 2nt + \frac{\lambda}{2} \implies \Delta L = 2nt \\
\text{Min (missing):}\quad \Delta L &= 2nt = \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{1800}{k + 0.5}\ \text{nm}
\end{aligned}`,
                condition: String.raw`Giải tương tự câu (b) thu được $k \in \{2, 3, 4\}$, nên các bước sóng còn thiếu là **$\lambda = 720\ \text{nm},\; 514.3\ \text{nm},\; 400\ \text{nm}$**.`,
              },
              {
                type: 'figure',
                src: '/figures/phy00002/c5-thin-film-2shifts.svg',
                alt: 'Sơ đồ giao thoa bản mỏng chế độ 2 lần đảo pha khi lớp mỏng đặt trên đế thủy tinh chiết suất lớn hơn',
                title: String.raw`Minh họa Câu (c) — Chế độ $2$ lần đảo pha khi đặt lớp mỏng lên đế thủy tinh ($1 < 1.5 < 1.6$)`,
                caption: String.raw`Khi thay lớp không khí bên dưới bằng đế thủy tinh $n' = 1.6 > n = 1.5$, cả hai mặt phân cách đều đảo pha $\pi$ nên $\Delta L = 2nt$, làm điều kiện cực tiểu ở câu (c) trùng phương trình cực đại của câu (b).`,
              },
            ],
            pitfalls: [
              String.raw`Quên đổi chế độ phản xạ ở câu (c) khi thay lớp đế từ không khí ($n' = 1 < 1.5$) sang thủy tinh ($n' = 1.6 > 1.5$).`,
              String.raw`Chỉ thử một vài giá trị $k$ rồi dừng sớm mà không giải bất phương trình chặn hai đầu $380 \le \lambda \le 760$, dễ sót nghiệm.`,
            ],
          },
          {
            id: 'phy00002-c5-ex8',
            title: 'Bài tập ôn 4 (Slides 45–47 & Đề 10/08/2020) — Lớp polymer phủ trên thủy tinh',
            difficulty: 'medium',
            problem: String.raw`Trong giờ thực hành về giao thoa ánh sáng trên bản mỏng, Lan phủ một lớp mỏng vật liệu polymer dày $t = 500\ \text{nm}$, chiết suất $n = 1.47$ lên bản thủy tinh có chiết suất $n_{\text{g}} = 1.52$. Chiếu ánh sáng trắng ($380\ \text{nm} \le \lambda \le 760\ \text{nm}$) thẳng góc lên lớp polymer.
a) Lan nhìn thấy ánh sáng màu gì trong chùm tia phản xạ?
b) Lan không nhìn thấy ánh sáng màu gì trong chùm tia phản xạ?`,
            problemFigure: {
              src: '/figures/phy00002/c5-thin-film-2shifts.svg',
              alt: 'Sơ đồ giao thoa phản xạ của lớp polymer phủ lên bản thủy tinh trong không khí',
              title: String.raw`Cấu hình $3$ tầng môi trường lớp polymer phủ trên thủy tinh`,
              caption: String.raw`Sơ đồ lớp mỏng polymer ($n = 1.47$, dày $t = 500\ \text{nm}$) phủ trên bản thủy tinh ($n_{\text{g}} = 1.52$) trong không khí khi chiếu ánh sáng trắng thẳng góc.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — So sánh chiết suất 3 lớp: $n_0 = 1 < n = 1.47 < n_{\text{g}} = 1.52 \implies$ cả hai tia phản xạ ở mặt trên và mặt dưới đều đổi pha $180^\circ$ ($\Delta L = 2nt = 2 \times 1.47 \times 500 = 1470\ \text{nm}$).`,
              String.raw`Bước 2 — Màu nhìn thấy (phản xạ mạnh nhất) thỏa GTCĐ $2nt = k\lambda$; màu không nhìn thấy (triệt tiêu) thỏa GTCT $2nt = (k + 0.5)\lambda$.`,
              String.raw`Bước 3 — Chặn $k$ theo $380 \le \lambda \le 760$, tính từng $\lambda$ rồi đối chiếu bảng 7 màu quang phổ ở mục Lý thuyết.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Ánh sáng Lan nhìn thấy (GTCĐ)',
                formula: String.raw`\begin{aligned}
\Delta L &= 2nt = 2 \times 1.47 \times 500 = 1470\ \text{nm} \\
\Delta L &= k\lambda \implies \lambda = \frac{1470}{k}\ \text{nm} \\
380 \le \frac{1470}{k} \le 760 &\implies \frac{1470}{760} \le k \le \frac{1470}{380} \implies 1.93 \le k \le 3.87 \implies k \in \{2, 3\} \\
k = 2 &\implies \lambda = \frac{1470}{2} = 735\ \text{nm} \quad \text{(red: } 640\text{--}760\ \text{nm)} \\
k = 3 &\implies \lambda = \frac{1470}{3} = 490\ \text{nm} \quad \text{(blue: } 450\text{--}510\ \text{nm)}
\end{aligned}`,
                condition: String.raw`Vậy Lan nhìn thấy **màu đỏ ($735\ \text{nm}$)** và **màu lam ($490\ \text{nm}$)**.`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Ánh sáng Lan không nhìn thấy (GTCT)',
                formula: String.raw`\begin{aligned}
\Delta L &= \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{1470}{k + 0.5}\ \text{nm} \\
380 \le \frac{1470}{k + 0.5} \le 760 &\implies 1.43 \le k \le 3.37 \implies k \in \{2, 3\} \\
k = 2 &\implies \lambda = \frac{1470}{2.5} = 588\ \text{nm} \quad \text{(yellow: } 570\text{--}600\ \text{nm)} \\
k = 3 &\implies \lambda = \frac{1470}{3.5} = 420\ \text{nm} \quad \text{(violet: } 380\text{--}440\ \text{nm)}
\end{aligned}`,
                condition: String.raw`Vậy Lan không nhìn thấy **màu vàng ($588\ \text{nm}$)** và **màu tím ($420\ \text{nm}$)**.`,
              },
            ],
            pitfalls: [
              String.raw`Thấy bài bản mỏng là vội viết ngay $\Delta L = 2nt - \lambda/2$ mà quên kiểm tra $n_{\text{g}} = 1.52 > n = 1.47$ — sẽ làm hoán đổi ngược hoàn toàn đáp án câu (a) và câu (b)!`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Luôn kiểm tra 2 lần phản xạ trước khi viết $\Delta L$: phản xạ $n_1 \to n_2$ với $n_1 < n_2$ cộng thêm $\frac{\lambda}{2}$, còn $n_1 > n_2$ cộng $0$.`,
          String.raw`Thuộc công thức góc tới bất kỳ $\Delta L = 2t\sqrt{n^2 - \sin^2 i} - \frac{\lambda}{2}$ (bản trong không khí).`,
          String.raw`Phân biệt rạch ròi Chế độ 1 ($\Delta L = 2nt - \lambda/2$) và Chế độ 2 ($\Delta L = 2nt$, lớp chống phản xạ $t_{\min} = \frac{\lambda}{4n}$).`,
          String.raw`Luôn giải bất phương trình $380\ \text{nm} \le \lambda \le 760\ \text{nm}$ để tìm ĐẦY ĐỦ tất cả các giá trị $k$ nguyên trong vùng ánh sáng nhìn thấy.`,
          String.raw`Ghi nhớ các mốc chính của phổ nhìn thấy ($380$–$760\ \text{nm}$: Tím–Chàm–Lam–Lục–Vàng–Da cam–Đỏ).`,
        ],
        flashcards: [
          {
            id: 'phy00002-c5-fc13',
            question: String.raw`Khi nào tia sáng phản xạ bị đổi pha $\pi$ ($180^\circ$)? Độ đổi pha này tương đương cộng thêm bao nhiêu vào quang lộ?`,
            answer: String.raw`Chỉ khi ánh sáng đi từ môi trường chiết suất nhỏ phản xạ trên bề mặt môi trường có **chiết suất lớn hơn** ($n_1 < n_2$). Đổi pha $\pi$ tương đương quang lộ tăng thêm **$\frac{\lambda}{2}$**.`,
            tag: 'Đổi pha phản xạ',
          },
          {
            id: 'phy00002-c5-fc14',
            question: String.raw`Thí nghiệm Gương Lloyd chứng minh điều gì về sự phản xạ ánh sáng?`,
            answer: String.raw`Các vị trí lẽ ra sáng (khi chưa tính đổi pha) lại tối và ngược lại, chứng tỏ tia sáng phản xạ trên gương đã bị đổi pha $\pi$ (quang lộ tăng thêm $\frac{\lambda}{2}$).`,
            tag: 'Gương Lloyd',
          },
          {
            id: 'phy00002-c5-fc15',
            question: String.raw`Viết hiệu quang lộ và điều kiện cực đại/cực tiểu phản xạ cho bản mỏng chiết suất $n$, dày $t$ đặt trong không khí (góc tới vuông góc).`,
            answer: String.raw`$\Delta L = 2nt - \frac{\lambda}{2}$. Cực đại (sáng): $2nt = \left(k + \frac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$). Cực tiểu (tối): $2nt = k\lambda$ ($k = 1, 2, \dots$ với $t > 0$).`,
            tag: 'Bản mỏng Chế độ 1',
          },
          {
            id: 'phy00002-c5-fc16',
            question: String.raw`Lớp phủ chống phản xạ chiết suất $n$ nằm giữa không khí ($n_0 = 1$) và đế thủy tinh/pin Mặt Trời ($n' > n$) có hiệu quang lộ và bề dày tối thiểu bằng bao nhiêu?`,
            answer: String.raw`Vì cả hai mặt đều phản xạ từ môi trường chiết suất nhỏ sang lớn ($1 < n < n'$), cả hai tia đều đổi pha $\pi \implies \Delta L = 2nt$. Triệt tiêu phản xạ khi $2nt = \left(k + \frac{1}{2}\right)\lambda \implies t_{\min} = \frac{\lambda}{4n}$ (ứng với $k = 0$).`,
            tag: 'Chống phản xạ',
          },
          {
            id: 'phy00002-c5-fc17',
            question: String.raw`Viết công thức hiệu quang lộ tổng quát cho bản mỏng chiết suất $n$, dày $t$ đặt trong không khí khi ánh sáng chiếu tới dưới góc tới $i$ bất kỳ.`,
            answer: String.raw`$\Delta L = 2t\sqrt{n^2 - \sin^2 i} - \frac{\lambda}{2}$.`,
            tag: 'Góc tới bất kỳ',
          },
          {
            id: 'phy00002-c5-fc18',
            question: String.raw`Một lớp váng dầu ($n = 1.50$) nổi trên mặt nước ($n' = 1.33$) nằm trong không khí ($n_0 = 1$) thuộc chế độ đổi pha nào?`,
            answer: String.raw`Thuộc **Chế độ 1** ($1 < 1.50 > 1.33$): chỉ mặt trên (không khí $\to$ dầu) đổi pha $\pi$, mặt dưới (dầu $\to$ nước) không đổi pha $\implies \Delta L = 2nt - \frac{\lambda}{2}$.`,
            tag: 'Phân loại bản mỏng',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // TOPIC 5.4 — Giao thoa trên nêm không khí & Vân tròn Newton
      // (Slides 37–41, 44: Mục 1.7 & 1.8 trong slide bài giảng)
      // ---------------------------------------------------------------------
      {
        id: 'PHY00002-c5-t4',
        title: 'Giao thoa trên nêm không khí & Vân tròn Newton',
        summary:
          'Vân giao thoa cùng độ dày trên nêm không khí (ΔL = 2t + λ/2, vân tối t = kλ/2, vân sáng t = (k + 1/2)λ/2, mép nêm là vân tối k = 0, khoảng vân trên nêm i = λ/(2α)) và hệ vân tròn Newton (r_k² ≈ 2Rt_k, bán kính vân tối r_k = √(kRλ), vân sáng r_k = √((k+1/2)Rλ), trường hợp đổ chất lỏng và trường hợp có hạt bụi tại tâm).',
        keywords: [
          'nêm không khí',
          'vân cùng độ dày',
          'góc nghiêng nêm',
          'vân tròn Newton',
          'bán kính vân tối Newton',
          'bán kính vân sáng Newton',
          'bán kính cong thấu kính',
          'vân tối tại tâm',
          'chất lỏng trong khe Newton',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Giao thoa trên nêm không khí (Slides 37–38, 44)',
            formula: String.raw`\begin{aligned}
L_1 &= L_0 \quad (\text{glass}\to\text{air, no shift}), \qquad L_2 = L_0 + 2t + \frac{\lambda}{2} \quad (\text{air}\to\text{glass, } \pi\text{ shift}) \\
\Delta L &= L_2 - L_1 = 2t + \frac{\lambda}{2} \qquad (\text{if filled with liquid } n < n_{\text{glass}}:\ \Delta L = 2nt + \frac{\lambda}{2}) \\
\text{Dark fringes:}\quad t &= k\frac{\lambda}{2} \qquad (k = 0, 1, 2, \dots) \\
\text{Bright fringes:}\quad t &= k\frac{\lambda}{2} - \frac{\lambda}{4}\ (k = 1, 2, \dots) \quad \text{or} \quad t = \left(k + \frac{1}{2}\right)\frac{\lambda}{2}\ (k = 0, 1, 2, \dots) \\
t &= x\tan\alpha \approx x\sin\alpha \approx x\alpha, \qquad i_{\text{wedge}} = \Delta x = \frac{\lambda}{2\tan\alpha} \approx \frac{\lambda}{2\alpha}
\end{aligned}`,
            condition: String.raw`Chiếu ánh sáng đơn sắc thẳng góc lên hệ hai bản thủy tinh $\Sigma_1, \Sigma_2$ tạo góc nghiêng rất nhỏ $\alpha$ và quan sát các tia phản xạ. Các vân là những **đường thẳng song song cạnh nêm** (vân cùng độ dày), cách đều nhau một khoảng $i_{\text{wedge}} = \frac{\lambda}{2\alpha}$. **Ngay tại mép tiếp xúc ($t = 0$, $k = 0$) luôn là vân tối!**`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-air-wedge.svg',
            alt: 'Sơ đồ giao thoa trên nêm không khí giữa hai bản thủy tinh nghiêng góc nhỏ alpha chêm sợi dây ở đầu phải cùng hệ vân sáng tối cách đều',
            title: String.raw`Hình 5.7 — Giao thoa trên nêm không khí và hệ vân thẳng cách đều`,
            caption: String.raw`Tia phản xạ tại mặt dưới (không khí $\to$ thủy tinh) đảo pha $\pi$, tạo vân tối ngay mép tiếp xúc ($k = 0$) và các vân song song mép nêm cách đều $i = \frac{\lambda}{2\alpha}$.`,
          },
          {
            type: 'formula',
            title: '2. Vân tròn Newton (Slides 39–41)',
            formula: String.raw`\begin{aligned}
\Delta L &= 2t + \frac{\lambda}{2}, \qquad r_k^2 = R^2 - (R - t_k)^2 = 2 R t_k - t_k^2 \approx 2 R t_k \quad (t_k \ll R) \\
\text{Dark ring } k:\quad t_k &= k\frac{\lambda}{2} \implies r_k = \sqrt{k R \lambda} \qquad (k = 0, 1, 2, \dots) \\
\text{Bright ring } k:\quad t_k &= \left(k + \frac{1}{2}\right)\frac{\lambda}{2} \implies r_k = \sqrt{\left(k + \frac{1}{2}\right) R \lambda} \qquad (k = 0, 1, 2, \dots) \\
\text{With liquid } (n < n_{\text{glass}}):\quad r_k' &= \sqrt{\frac{k R \lambda}{n}} = \frac{r_k}{\sqrt{n}} \implies n = \left(\frac{r_k}{r_k'}\right)^2 = \left(\frac{D_k}{D_k'}\right)^2
\end{aligned}`,
            condition: String.raw`Thấu kính phẳng–lồi bán kính cong $R$ đặt tiếp xúc bản thủy tinh phẳng $C$, chiếu ánh sáng đơn sắc thẳng góc và quan sát bằng tia phản xạ. Tâm tiếp xúc ($r = 0, k = 0$) là **đốm tối trung tâm**. Lưu ý: khi khe là không khí thì chiết suất của bản thủy tinh và thấu kính ($n_{\text{g}} = 1.5$ hay $1.6$) **không xuất hiện** trong công thức $r_k$!`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-newton-rings.svg',
            alt: 'Mặt cắt thấu kính phẳng lồi đặt trên bản thủy tinh phẳng cùng hình chiếu nhìn từ trên xuống của hệ vân tròn đồng tâm Newton với tâm tối',
            title: String.raw`Hình 5.8 — Cấu tạo hệ vân tròn Newton & Hình ảnh các vòng giao thoa đồng tâm`,
            caption: String.raw`(a) Quan hệ hình học $r^2 \approx 2Rt$ giữa bán kính vòng $r$, bề dày khe $t$ và bán kính cong $R$. (b) Hình chiếu vân tròn đồng tâm với tâm tối $k = 0$ và các vòng càng ra xa tâm càng sít lại ($r_k \propto \sqrt{k}$).`,
          },
          {
            type: 'table',
            title: '3. Quy ước đánh số bậc vân trên Slides 38, 40–41 & Đề thi HCMUS (RẤT HAY NHẦM!)',
            headers: ['Tên vân trong đề thi', 'Giá trị $k$ thay vào công thức', 'Công thức tương ứng (không khí)'],
            rows: [
              [
                'Vân tối tại mép nêm / tâm vòng Newton',
                '$k = 0$',
                '$t_0 = 0,\\quad r_0 = 0$',
              ],
              [
                '**Vân tối bậc / thứ $m$** (không kể vân tối ở mép/tâm, $m = 1, 2, 3, \\dots$)',
                '$k = m$',
                String.raw`$t_{tm} = m\dfrac{\lambda}{2},\quad r_{tm} = \sqrt{m R \lambda}$`,
              ],
              [
                '**Vân sáng bậc / thứ $m$** ($m = 1, 2, 3, \\dots$)',
                '$k = m - 1$ (trong công thức $k + \\frac{1}{2}$)',
                String.raw`$t_{sm} = \left(m - \dfrac{1}{2}\right)\dfrac{\lambda}{2},\quad r_{sm} = \sqrt{\left(m - \dfrac{1}{2}\right) R \lambda}$`,
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý hai lỗi in nhỏ trên Slides 37 & 39 gốc',
            content: String.raw`Trên Slides 37 và 39 gốc, dòng thứ hai ghi *"Quang lộ tia 2: $L_1 = L_0 + 2t + \lambda/2$"* là lỗi đánh máy ký hiệu — đúng phải là **$L_2 = L_0 + 2t + \lambda/2$**. Ngoài ra, tiêu đề Slides 39–41 in số mục *1.7. VÂN TRÒN NEWTON* bị trùng số với *1.7. GIAO THOA VỚI NÊM KHÔNG KHÍ* (ở Slide 2 mục lục đánh số đúng là **1.8. Vân tròn Newton**).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao các vân trên nêm không khí cách đều nhau, còn các vân tròn Newton càng ra xa tâm càng sít lại?',
              content: String.raw`[Gợi ý tư duy] Ở cả nêm không khí lẫn hệ vân tròn Newton, hai vân cùng loại liên tiếp luôn chênh nhau đúng một bước bề dày không đổi $\Delta t = \frac{\lambda}{2}$. Với **nêm không khí**, bề dày tăng **tuyến tính** theo vị trí ($t = \alpha x$) nên khoảng cách ngang giữa các vân hoàn toàn đều nhau ($\Delta x = \frac{\lambda}{2\alpha}$). Ngược lại, với **vân tròn Newton**, bề dày khe tăng **bậc hai** theo bán kính ($t \approx \frac{r^2}{2R}$) nên độ dốc mặt cầu càng ra xa càng lớn — vì vậy chỉ cần tăng $r$ thêm một khoảng nhỏ hơn là bề dày $t$ đã nhảy thêm $\frac{\lambda}{2}$, khiến các vòng tròn Newton càng ra xa tâm càng nằm sít gần nhau!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: '1. Dẫn xuất bán kính vân tròn Newton & trường hợp có hạt bụi dày e₀ ở tâm (Đề 20/06/2017)',
              formula: String.raw`\begin{aligned}
r_k^2 &= R^2 - (R - t_k)^2 = 2 R t_k - t_k^2 \approx 2 R t_k \qquad (t_k \ll R) \\
\text{With dust thickness } e_0:\quad t_k &= e_0 + \frac{r_k^2}{2R} \implies r_k^2 = 2R(t_k - e_0) \\
\implies r_{k_2}^2 - r_{k_1}^2 &= 2R(t_{k_2} - t_{k_1}) = (k_2 - k_1)R\lambda \implies R = \frac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda} = \frac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}
\end{aligned}`,
              condition: String.raw`Dù có hạt bụi dày $e_0$ làm thấu kính không tiếp xúc bản phẳng (Câu 7 Đề thi 20/06/2017), hiệu bình phương hai bán kính (hoặc đường kính) của hai vân tối/sáng thứ $k_1, k_2$ vẫn **khử hoàn toàn $e_0$**, cho phép đo chính xác bán kính cong $R$ của thấu kính!`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho nêm không khí có một sợi dây tròn **bán kính $r$** (hoặc đường kính $d$) chêm ở mép ngoài`,
              method: String.raw`Bề dày cực đại ở đầu chêm là đường kính sợi dây: $t_{\max} = d = 2r$ (cực kỳ chú ý phân biệt bán kính $r$ và đường kính $d$!). Sau đó giải bất đẳng thức $0 < t \le t_{\max}$ để đếm số vân sáng hoặc tìm $d$.`,
            },
            {
              signal: String.raw`Đề cho nêm không khí có "bề rộng mỗi vân là $i$" (Đề 08/01/2018) hoặc "trên $d\ \text{cm}$ có $N$ vân tối không kể mép" (Slide 38)`,
              method: String.raw`Dùng $i = \frac{\lambda}{2\alpha} \implies \alpha = \frac{\lambda}{2i}$, hoặc $\sin\alpha \approx \alpha = \frac{t_N}{d} = \frac{N\lambda}{2d}$.`,
            },
            {
              signal: String.raw`Đề hỏi đổ chất lỏng chiết suất $n$ vào khe Newton làm bán kính (hoặc đường kính) vân thứ $k$ thay đổi từ $D_k$ sang $D_k'$ (Bài 9 tr. 24 & Đề 07/01/2020)`,
              method: String.raw`Với $n < n_{\text{glass}}$, $r_k' = \sqrt{\frac{k R\lambda}{n}} = \frac{r_k}{\sqrt{n}} \implies n = \left(\frac{r_k}{r_k'}\right)^2 = \left(\frac{D_k}{D_k'}\right)^2$.`,
            },
            {
              signal: String.raw`Đề cho số vân sáng $M$ (kèm vân nằm đúng tại mép thấu kính bán kính $r$) và hỏi bán kính cong $R$ (Slide 41)`,
              method: String.raw`Vân sáng thứ $M$ ứng với $k = M - 1$, nên tại mép có $r = \sqrt{(M - 0.5) R\lambda} \implies R = \frac{r^2}{(M - 0.5)\lambda}$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c5-ex9',
            title: 'Ví dụ 6 (Slide 38) — Góc nêm không khí, khoảng cách bề dày & nhận dạng bậc vân',
            difficulty: 'basic',
            problem: String.raw`Một nêm không khí mỏng được tạo ra bằng cách chêm miếng giấy nhỏ giữa mép của hai bản thủy tinh phẳng. Chiếu ánh sáng có bước sóng $\lambda = 700\ \text{nm}$ thẳng góc với bản thủy tinh, quan sát vân giao thoa từ các tia phản xạ.
a) Tính góc $\alpha$ của nêm, biết trên mỗi $d = 1\ \text{cm}$ quan sát được $5$ vân tối liên tiếp (không kể vân tối tại mép).
b) Tính hiệu bề dày $\Delta t$ giữa vị trí vân sáng bậc 5 và vân tối bậc 3.
c) Tại vị trí có bề dày $t = 2625\ \text{nm}$, ta quan sát thấy vân sáng hay vân tối? Bậc mấy?`,
            problemFigure: {
              src: '/figures/phy00002/c5-air-wedge.svg',
              alt: 'Sơ đồ nêm không khí góc nghiêng nhỏ alpha giữa hai bản thủy tinh phẳng cùng sự phân bố vân giao thoa phản xạ',
              title: String.raw`Sơ đồ hình học nêm không khí góc nghiêng $\alpha$ (Ví dụ 6)`,
              caption: String.raw`Hai bản thủy tinh tạo khe không khí có bề dày $t$ tăng tuyến tính theo khoảng cách từ mép tiếp xúc, tạo hệ vân thẳng cách đều trong chùm tia phản xạ.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Câu (a): Không kể vân tối tại mép ($k = 0$), 5 vân tối tiếp theo ứng với $k = 1, 2, 3, 4, 5$, nên tại $d = 1\ \text{cm}$ là vị trí vân tối $k = 5$ có bề dày $t_5 = 5\frac{\lambda}{2}$.`,
              String.raw`Bước 2 — Câu (b): Theo quy ước Slide 38, vân sáng bậc 5 ứng $k = 4 \Rightarrow t_{s5} = (4 + 1/2)\frac{\lambda}{2} = 4.5\frac{\lambda}{2}$, còn vân tối bậc 3 ứng $k = 3 \Rightarrow t_{t3} = 3\frac{\lambda}{2}$.`,
              String.raw`Bước 3 — Câu (c): Tính tỉ số $m = \frac{2t}{\lambda}$: nếu nguyên thì là vân tối bậc $m$; nếu bán nguyên $k + 0.5$ thì là vân sáng bậc $k + 1$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Góc nghiêng α của nêm',
                formula: String.raw`\sin\alpha = \frac{t_5}{d} = \frac{5\lambda}{2d} = \frac{5 \times 700 \times 10^{-9}}{2 \times 10^{-2}} = 1.75 \times 10^{-4}\ \text{rad} \implies \alpha \approx 1.75 \times 10^{-4}\ \text{rad}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) & (c) — Hiệu bề dày và nhận dạng vân tại t = 2625 nm',
                formula: String.raw`\begin{aligned}
\Delta t &= t_{s5} - t_{t3} = \left(4 + \frac{1}{2}\right)\frac{\lambda}{2} - 3\frac{\lambda}{2} = 1.5\frac{\lambda}{2} = 1.5 \times 350 = 525\ \text{nm} \\
m &= \frac{2t}{\lambda} = \frac{2 \times 2625}{700} = 7.5 = 7 + \frac{1}{2}
\end{aligned}`,
                condition: String.raw`Vì $t = \left(7 + \frac{1}{2}\right)\frac{\lambda}{2}$ ($k = 7$), tại vị trí đó là **vân sáng bậc $7 + 1 = 8$**.`,
              },
            ],
            pitfalls: [
              String.raw`Gán nhầm $m = 7.5 \Rightarrow$ "vân sáng bậc 7" thay vì **vân sáng bậc 8** (vì vân sáng bậc 1 ứng với $0.5\frac{\lambda}{2}$, bậc 2 ứng $1.5\frac{\lambda}{2}$, ..., bậc 8 ứng $7.5\frac{\lambda}{2}$!).`,
              String.raw`Dùng nhầm $t_{s5} = 5.5\frac{\lambda}{2}$ thay vì $4.5\frac{\lambda}{2}$ cho vân sáng bậc 5.`,
            ],
          },
          {
            id: 'phy00002-c5-ex10',
            title: 'Bài tập ôn 3 (Slide 44) — Đếm tổng số vân sáng dọc theo nêm không khí chêm sợi dây tròn',
            difficulty: 'basic',
            problem: String.raw`Chiếu ánh sáng có bước sóng $\lambda = 600\ \text{nm}$ theo phương thẳng đứng vào hai bản thủy tinh dài $22\ \text{cm}$. Hai đầu một phía chạm vào nhau, đầu còn lại được chêm bằng một sợi dây tròn có **bán kính** $r = 0.025\ \text{mm}$. Có bao nhiêu vân sáng xuất hiện dọc theo chiều dài của hai bản?`,
            problemFigure: {
              src: '/figures/phy00002/c5-air-wedge.svg',
              alt: 'Sơ đồ hai bản thủy tinh chạm nhau ở một đầu và chêm sợi dây tròn ở đầu còn lại tạo nêm không khí',
              title: String.raw`Cấu hình nêm không khí chêm sợi dây tròn (Bài tập ôn 3)`,
              caption: String.raw`Sợi dây tiết diện tròn đặt ở đầu ngoài quyết định bề dày khe cực đại $t_{\max}$ giữa hai bản thủy tinh khi đếm các vân dọc chiều dài bản.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Chú ý cực quan trọng: sợi dây có **bán kính** $r = 0.025\ \text{mm}$ nên bề dày cực đại của nêm không khí ở mép chêm bằng **đường kính** $t_{\max} = 2r = 0.050\ \text{mm} = 50\ \mu\text{m}$! Chiều dài $22\ \text{cm}$ là dữ kiện dư (không ảnh hưởng đến số vân).`,
              String.raw`Bước 2 — Giải bất đẳng thức $0 < t_k = \left(k + \frac{1}{2}\right)\frac{\lambda}{2} \le 2r$ để đếm số giá trị nguyên không âm của $k$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Đếm số vân sáng dọc theo chiều dài hai bản thủy tinh',
                formula: String.raw`\begin{aligned}
0 < t &= \left(k + \frac{1}{2}\right)\frac{\lambda}{2} \le 2r \\
\implies -0.5 < k &\le \frac{4r}{\lambda} - 0.5 = \frac{4 \times 0.025 \times 10^{-3}}{600 \times 10^{-9}} - 0.5 \approx 166.67 - 0.5 = 166.17 \\
\implies k &\in \{0, 1, 2, \dots, 166\} \\
\implies N &= 166 - 0 + 1 = 167
\end{aligned}`,
                condition: String.raw`Có tất cả **$167$ vân sáng** dọc theo chiều dài của hai bản thủy tinh (khớp đáp số Slide 44).`,
              },
            ],
            pitfalls: [
              String.raw`Thay nhầm bề dày cực đại là bán kính $r = 0.025\ \text{mm}$ thay vì đường kính $2r = 0.050\ \text{mm}$ (sẽ ra sai một nửa: $83$ vân!).`,
              String.raw`Đếm từ $k = 0$ đến $166$ mà kết luận $N = 166$ thay vì $166 + 1 = 167$.`,
            ],
          },
          {
            id: 'phy00002-c5-ex11',
            title: 'Ví dụ 7 & Ví dụ 8 (Slides 40–41) & Mở rộng chất lỏng — Tính bán kính vân và bán kính cong thấu kính Newton',
            difficulty: 'medium',
            problem: String.raw`**Phần A (Ví dụ 7 — Slide 40):** Một thấu kính thủy tinh phẳng–lồi bán kính cong $R = 2\ \text{m}$ tiếp xúc bản thủy tinh phẳng (chiết suất cả hai đều là $1.60$). Chiếu thẳng góc ánh sáng $\lambda = 520\ \text{nm}$. Tính bán kính vân sáng thứ nhất ($r_1$) và thứ hai ($r_2$) trong chùm phản xạ.

**Phần B (Ví dụ 8 — Slide 41):** Trong thí nghiệm vân tròn Newton khác với thấu kính bán kính mép $r = 5\ \text{cm}$ ($n_{\text{g}} = 1.5$), chiếu $\lambda = 650\ \text{nm}$, ta quan sát thấy $55$ vân sáng và có một vân sáng nằm đúng tại mép thấu kính. Tính bán kính cong $R$ của thấu kính.

**Phần C (Mở rộng theo Đề 07/01/2020 & Bài 9 tr. 24):** Nếu đổ một chất lỏng trong suốt ($n < 1.5$) lấp đầy khe không khí của một bộ vòng Newton khiến đường kính vòng tối thứ 10 giảm từ $D_{10} = 1.50\ \text{cm}$ xuống $D_{10}' = 1.31\ \text{cm}$, hãy tìm chiết suất $n$ của chất lỏng.`,
            problemFigure: {
              src: '/figures/phy00002/c5-newton-rings.svg',
              alt: 'Sơ đồ thấu kính phẳng lồi tiếp xúc bản thủy tinh phẳng tạo hệ vân tròn đồng tâm Newton',
              title: String.raw`Sơ đồ dụng cụ giao thoa vân tròn Newton (Ví dụ 7 & 8)`,
              caption: String.raw`Mặt cắt thấu kính phẳng–lồi bán kính cong $R$ tiếp xúc bản phẳng và hệ vân tròn đồng tâm quan sát theo chùm tia phản xạ thẳng góc.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Phần A: Chiết suất $1.60$ của thủy tinh không vào công thức vì khe giao thoa là không khí. Vân sáng thứ nhất ứng $k = 0$, thứ hai ứng $k = 1$ trong $r_k = \sqrt{(k + 1/2) R\lambda}$.`,
              String.raw`Bước 2 — Phần B: Vân sáng thứ 55 nằm đúng tại mép $\implies k = 54 \implies r = \sqrt{54.5 R\lambda}$, rút $R$.`,
              String.raw`Bước 3 — Phần C: Dùng hệ thức $r_k' = r_k / \sqrt{n} \implies n = (D_{10}/D_{10}')^2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Phần A (Slide 40)',
                formula: String.raw`\begin{aligned}
r_k &= \sqrt{\left(k + \frac{1}{2}\right) R \lambda} \qquad (k = 0, 1, 2, \dots) \\
k = 0:\quad r_1 &= \sqrt{\frac{R\lambda}{2}} = \sqrt{\frac{2 \times 520 \times 10^{-9}}{2}} \approx 7.211 \times 10^{-4}\ \text{m} \approx 0.72\ \text{mm} \\
k = 1:\quad r_2 &= \sqrt{\frac{3 R\lambda}{2}} = \sqrt{\frac{3 \times 2 \times 520 \times 10^{-9}}{2}} \approx 1.249 \times 10^{-3}\ \text{m} \approx 1.25\ \text{mm}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Phần B (Slide 41) & Phần C (Bài 9 tr. 24)',
                formula: String.raw`\begin{aligned}
\text{Part B (55th bright ring, } k = 54 \text{):}\quad r &= \sqrt{(54 + 0.5) R\lambda} \\
\implies R &= \frac{r^2}{54.5\lambda} = \frac{(5 \times 10^{-2})^2}{54.5 \times 650 \times 10^{-9}} \approx 70.57\ \text{m} \approx 70.6\ \text{m} \\
\text{Part C (liquid filled):}\quad n &= \left(\frac{D_{10}}{D_{10}'}\right)^2 = \left(\frac{1.50}{1.31}\right)^2 \approx 1.311 \approx 1.31
\end{aligned}`,
                condition: String.raw`Tất cả giá trị ($0.72\ \text{mm}$, $1.25\ \text{mm}$, $70.6\ \text{m}$, $n = 1.31$) đều khớp chính xác với đáp số trên Slides 40–41 và Bài 9 trang 24.`,
              },
            ],
            pitfalls: [
              String.raw`Thay nhầm chiết suất thủy tinh $n_{\text{g}} = 1.60$ vào công thức $r_k$ ở Phần A (môi trường tạo hiệu quang lộ là lớp không khí trong khe, không phải thân thấu kính!).`,
              String.raw`Dùng $k = 55$ ($55.5\lambda$) thay vì $k = 54$ ($54.5\lambda$) cho vân sáng thứ 55 ở Phần B.`,
              String.raw`Quên bình phương tỉ số đường kính khi tìm chiết suất chất lỏng ở Phần C (viết nhầm $n = D/D'$ thay vì $(D/D')^2$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nhớ mép tiếp xúc nêm không khí và tâm hệ vân tròn Newton ($t = 0, k = 0$) luôn là **vân tối** trong chùm phản xạ.`,
          String.raw`Thuộc công thức nêm không khí: $\Delta L = 2t + \frac{\lambda}{2}$, vân tối $t = k\frac{\lambda}{2}$, vân sáng $t = \left(k + \frac{1}{2}\right)\frac{\lambda}{2}$, khoảng vân $i = \frac{\lambda}{2\alpha}$.`,
          String.raw`Thuộc công thức vân tròn Newton: $r_k^2 \approx 2Rt_k$, vân tối $r_k = \sqrt{kR\lambda}$, vân sáng $r_k = \sqrt{(k + 1/2)R\lambda}$.`,
          String.raw`Nắm vững quy ước bậc: vân tối thứ $m \Rightarrow k = m$; vân sáng thứ $m \Rightarrow k = m - 1$ (trong $k + 1/2$).`,
          String.raw`Biết 2 công thức mở rộng hay gặp: đổ chất lỏng $r_k' = r_k/\sqrt{n}$ và có hạt bụi ở tâm $R = \frac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda}$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c5-fc19',
            question: String.raw`Tại mép tiếp xúc của nêm không khí và tại tâm hệ vân tròn Newton (chùm phản xạ) là vân sáng hay vân tối? Vì sao?`,
            answer: String.raw`Là **vân tối** ($k = 0$), vì tại $t = 0$ tia phản xạ mặt dưới (không khí $\to$ thủy tinh) bị đổi pha $\pi$, cho $\Delta L = 2(0) + \frac{\lambda}{2} = \frac{\lambda}{2}$ (giao thoa cực tiểu).`,
            tag: 'Nêm & Newton',
          },
          {
            id: 'phy00002-c5-fc20',
            question: String.raw`Viết công thức vị trí bề dày $t$ của vân tối, vân sáng và khoảng vân $i$ trên nêm không khí góc nghiêng nhỏ $\alpha$.`,
            answer: String.raw`Vân tối: $t = k\frac{\lambda}{2}$ ($k = 0, 1, 2, \dots$). Vân sáng: $t = \left(k + \frac{1}{2}\right)\frac{\lambda}{2}$ ($k = 0, 1, 2, \dots$). Khoảng vân dọc mặt nêm: $i = \frac{\lambda}{2\tan\alpha} \approx \frac{\lambda}{2\alpha}$.`,
            tag: 'Nêm không khí',
          },
          {
            id: 'phy00002-c5-fc21',
            question: String.raw`Viết công thức bán kính vân tối thứ $k$ và vân sáng thứ $k$ trong hệ vân tròn Newton (trong không khí).`,
            answer: String.raw`Từ $r_k^2 \approx 2 R t_k$: vân tối $r_k = \sqrt{k R \lambda}$ ($k = 0, 1, 2, \dots$); vân sáng $r_k = \sqrt{\left(k + \frac{1}{2}\right) R \lambda}$ ($k = 0, 1, 2, \dots$).`,
            tag: 'Vân tròn Newton',
          },
          {
            id: 'phy00002-c5-fc22',
            question: String.raw`Trong hệ vân tròn Newton, "vân sáng thứ nhất" và "vân sáng thứ ba" ứng với giá trị $k$ nào trong $r_k = \sqrt{(k + 1/2) R\lambda}$?`,
            answer: String.raw`Vân sáng thứ nhất ứng **$k = 0$** ($r_1 = \sqrt{0.5 R\lambda}$); vân sáng thứ ba ứng **$k = 2$** ($r_3 = \sqrt{2.5 R\lambda}$). Tổng quát, vân sáng thứ $m$ ứng $k = m - 1$.`,
            tag: 'Quy ước bậc',
          },
          {
            id: 'phy00002-c5-fc23',
            question: String.raw`Khi đổ chất lỏng trong suốt chiết suất $n$ ($1 < n < n_{\text{glass}}$) vào khe của hệ vân tròn Newton thì bán kính các vân thay đổi như thế nào?`,
            answer: String.raw`Bán kính các vân **giảm đi $\sqrt{n}$ lần**: $r_k' = \frac{r_k}{\sqrt{n}}$, suy ra $n = \left(\frac{r_k}{r_k'}\right)^2 = \left(\frac{D_k}{D_k'}\right)^2$.`,
            tag: 'Đổ chất lỏng',
          },
          {
            id: 'phy00002-c5-fc24',
            question: String.raw`Nếu có một hạt bụi nằm ở tâm khiến thấu kính phẳng–lồi không tiếp xúc bản phẳng, làm sao tính chính xác bán kính cong $R$ từ đường kính 2 vân tối thứ $k_1$ và $k_2$?`,
            answer: String.raw`Dùng hiệu bình phương đường kính để khử bề dày hạt bụi $e_0$: $R = \frac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda} = \frac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}$.`,
            tag: 'Hạt bụi Newton',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHƯƠNG 6 — NHIỄU XẠ ÁNH SÁNG
  // Không có slide bài giảng riêng trong materials/PHY00002/; tổng hợp minh bạch
  // 100% trực tiếp từ BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2.pdf (tr. 25–30) & De cuoi ky VL2.pdf
  // =========================================================================
  {
    id: 'PHY00002-c6',
    number: 6,
    title: 'Nhiễu xạ ánh sáng',
    topics: [
      // ---------------------------------------------------------------------
      // TOPIC 6.1 — Nhiễu xạ Fraunhofer qua một khe hẹp & Cách tử nhiễu xạ
      // (BÀI TẬP CHƯƠNG 6 Bài 5–8 tr. 25 + Đề thi cuối kỳ 2018–2026)
      // ---------------------------------------------------------------------
      {
        id: 'PHY00002-c6-t1',
        title: 'Nhiễu xạ Fraunhofer qua một khe hẹp & Cách tử nhiễu xạ',
        summary:
          'Điều kiện cực tiểu nhiễu xạ qua một khe hẹp a sin θ = kλ, bề rộng cực đại trung tâm Δy₀ = 2λD/a (gấp đôi bề rộng cực đại bậc k ≥ 1), đếm số cực tiểu và cực đại nhiễu xạ trên màn/vùng góc, trùng vân tối hai bước sóng, và điều kiện cực đại chính của cách tử nhiễu xạ d sin θ = kλ.',
        keywords: [
          'nhiễu xạ ánh sáng',
          'nhiễu xạ Fraunhofer',
          'nhiễu xạ qua một khe hẹp',
          'cực tiểu nhiễu xạ',
          'cực đại nhiễu xạ trung tâm',
          'bề rộng cực đại trung tâm',
          'cực đại nhiễu xạ bậc k',
          'cách tử nhiễu xạ',
          'chu kỳ cách tử',
          'số vạch cực đại chính',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú minh bạch về nguồn tài liệu Chương 6',
            content:
              'Hiện thư mục `materials/PHY00002/` chưa có file slide bài giảng riêng của Chương 6; các công thức & ví dụ dưới đây được tổng hợp trực tiếp từ `BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2.pdf` (tr. 25–30) và `De cuoi ky VL2.pdf` (các đề thi cuối kỳ HCMUS 2018–2026) (phần giải thích trực giác đánh dấu `[Gợi ý tư duy]`).',
          },
          {
            type: 'formula',
            title: '1. Nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a (BT Ch.6 Bài 5–8 & Đề 2019–2026)',
            formula: String.raw`\begin{aligned}
\text{Diffraction minima (dark):}\quad a\sin\theta &= k\lambda \qquad (k = \pm 1, \pm 2, \pm 3, \dots;\ k \neq 0) \\
\text{Small angle } (\sin\theta \approx \tan\theta = y/D):\quad y_{\min, k} &= k\frac{\lambda D}{a} \\
\text{Central maximum width:}\quad \Delta y_0 &= 2 y_{\min, 1} = \frac{2\lambda D}{a}, \qquad \Delta\theta_0 = 2\theta_1 \approx \frac{2\lambda}{a} \\
\text{Secondary maxima (approx.):}\quad a\sin\theta &= \left(k + \frac{1}{2}\right)\lambda \qquad (|k| = 1, 2, 3, \dots) \\
\text{Width of order } k \ge 1 \text{ maximum:}\quad \Delta y_k &= y_{\min, k+1} - y_{\min, k} = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}
\end{aligned}`,
            condition: String.raw`Chiếu chùm sáng song song đơn sắc bước sóng $\lambda$ vuông góc tới một khe hẹp bề rộng $a$, màn đặt cách khe một khoảng $D$ (hay $L$). **Cực đại nhiễu xạ trung tâm** nằm giữa hai cực tiểu bậc nhất ($k = -1$ và $k = +1$), có bề rộng **gấp đôi** bề rộng mỗi cực đại phụ bậc $k \ge 1$. Lưu ý: ở $k = 0$ ($\theta = 0$) là **cực đại chính giữa**, KHÔNG phải cực tiểu!`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
            alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a và đồ thị phân bố cường độ sáng với cực đại trung tâm rộng gấp đôi cực đại phụ',
            title: String.raw`Hình 6.1 — Nhiễu xạ Fraunhofer qua một khe hẹp & Đồ thị cường độ $I(\theta)$`,
            caption: String.raw`Chùm sáng song song nhiễu xạ qua khe rộng $a$ tạo cực đại trung tâm rộng gấp đôi các cực đại phụ và các cực tiểu nhiễu xạ tại $a\sin\theta = k\lambda$ ($k = \pm 1, \pm 2, \dots$).`,
          },
          {
            type: 'table',
            title: '2. Công thức đếm số cực tiểu & cực đại nhiễu xạ qua 1 khe hẹp (Đề 2020, 2022, 2023, 2025, 2026)',
            headers: ['Đại lượng cần đếm', 'Miền giới hạn', 'Điều kiện tìm bậc lớn nhất & Tổng số vân'],
            rows: [
              [
                '**Số cực tiểu nhiễu xạ** (vân tối)',
                'Toàn màn ($|\\theta| < 90^\\circ$) hoặc vùng góc $|\\theta| < \\theta_0$',
                String.raw`$|k| < \dfrac{a\sin\theta_0}{\lambda}$ ($k \in \mathbb{Z}\setminus\{0\}$) $\implies N_{\min} = 2 k_{\max}$ (luôn là số **chẵn**; toàn màn lấy $\sin\theta_0 = 1$).`,
              ],
              [
                '**Số cực đại nhiễu xạ** (gồm 1 cực đại trung tâm + các cực đại phụ)',
                'Toàn màn hoặc vùng góc $|\\theta| < \\theta_0$',
                String.raw`$|m| + \dfrac{1}{2} < \dfrac{a\sin\theta_0}{\lambda}$ ($|m| \ge 1$) $\implies N_{\max} = 2 m_{\max} + 1$ (luôn là số **lẻ**; nếu $|a\sin\theta_0/\lambda| < 1.5$ thì chỉ có $1$ cực đại trung tâm).`,
              ],
              [
                String.raw`Trong đoạn màn đối xứng $[-y_0;\; +y_0]$ (Đề 2025–2026 Ca 2)`,
                String.raw`Góc nhỏ: $|y| \le y_0$`,
                String.raw`Cực tiểu: $|k|\dfrac{\lambda D}{a} \le y_0 \Rightarrow N_{\min} = 2k_{\max}$. Cực đại phụ: $\left(|m| + \dfrac{1}{2}\right)\dfrac{\lambda D}{a} \le y_0 \Rightarrow N_{\max} = 2m_{\max} + 1$.`,
              ],
              [
                'Vị trí **trùng nhau đầu tiên của 2 vân tối** ($\\lambda_1, \\lambda_2$) (Đề 07/01/2020 & 2020–2021)',
                'Chiếu đồng thời $\\lambda_1, \\lambda_2$ qua cùng 1 khe',
                String.raw`$k_1\lambda_1 = k_2\lambda_2 \implies \dfrac{k_1}{k_2} = \dfrac{\lambda_2}{\lambda_1}$ tối giản $\implies y = k_1\dfrac{\lambda_1 D}{a}$.`,
              ],
            ],
          },
          {
            type: 'formula',
            title: '3. Nhiễu xạ qua cách tử nhiễu xạ (Đề HK1 2018–2019, Đề 02/07/2024, Đề 19/02/2025)',
            formula: String.raw`\begin{aligned}
d &= \frac{L}{N} = \frac{1}{n_{\text{slits}}} \\
\text{Principal maxima (normal incidence):}\quad d\sin\theta &= k\lambda \qquad (k = 0, \pm 1, \pm 2, \dots) \\
|\sin\theta| < 1 \implies |k| < \frac{d}{\lambda} &\implies k_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor_{\text{strict}}, \qquad N_{\max} = 2 k_{\max} + 1 \\
\text{Longest observable wavelength (order 1):}\quad \lambda_{\max} &< d \quad (\text{limit: } \lambda_{\max} = d \text{ as } \theta \to 90^\circ)
\end{aligned}`,
            condition: String.raw`Trong đó $d$ là **chu kỳ (hằng số) cách tử** (khoảng cách tâm giữa 2 khe kế tiếp), $N$ là tổng số vạch/khe trên bề rộng $L$, và $n_{\text{slits}}$ là mật độ khe trên một đơn vị chiều dài (vd $6000$ khe/cm $\Rightarrow d = \frac{10^{-2}}{6000}\ \text{m}$). Nếu $d/\lambda$ đúng bằng số nguyên $M$ thì tia bậc $M$ đi dọc mặt phẳng cách tử ($\theta = 90^\circ$, không đập lên màn phẳng) nên bậc quan sát tối đa là $M - 1$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-diffraction-grating.svg',
            alt: 'Sơ đồ cách tử nhiễu xạ chu kỳ d với hiệu đường đi d sin theta giữa hai khe kề nhau và đồ thị phổ các vạch cực đại chính sắc nhọn',
            title: String.raw`Hình 6.2 — Cách tử nhiễu xạ chu kỳ $d$ & Phổ các vạch cực đại chính`,
            caption: String.raw`Các khe cách đều chu kỳ $d$ tạo hiệu quang lộ $d\sin\theta = k\lambda$ sinh các vạch cực đại chính rất sắc nét nằm dưới đường bao nhiễu xạ của một khe đơn.`,
          },
          {
            type: 'bullets',
            title: '4. Nhận dạng định tính ảnh nhiễu xạ Fraunhofer 2D (Câu 6 Đề 31/08/2023)',
            items: [
              String.raw`**Lỗ tròn nhỏ:** Ảnh nhiễu xạ là đĩa sáng trung tâm (đĩa Airy) bao quanh bởi các **vòng tròn sáng–tối đồng tâm** giảm dần cường độ.`,
              String.raw`**Khe hẹp nằm ngang (hoặc dọc):** Ảnh nhiễu xạ trải dài thành dải các vạch sáng–tối theo phương **vuông góc** với chiều dài khe (khe càng hẹp theo phương nào thì ảnh nhiễu xạ càng trải rộng theo phương đó).`,
              String.raw`**Lỗ hình vuông:** Ảnh nhiễu xạ có dạng **hình chữ thập vuông góc** gồm hai hệ vân vuông góc với hai cặp cạnh của hình vuông (chồng chập nhiễu xạ theo hai phương $x$ và $y$).`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-aperture-patterns.svg',
            alt: 'Phác thảo ba ảnh nhiễu xạ Fraunhofer hai chiều qua lỗ tròn tạo đĩa Airy, qua lỗ vuông tạo hình chữ thập và qua khe hẹp dọc tạo dải vân ngang',
            title: String.raw`Hình 6.3 — Phác thảo ảnh nhiễu xạ Fraunhofer 2D qua lỗ tròn, lỗ vuông và khe hẹp`,
            caption: String.raw`So sánh đặc trưng hình học của ba ảnh nhiễu xạ 2D kinh điển: đĩa tròn Airy đồng tâm (lỗ tròn), chữ thập vuông góc (lỗ vuông) và dải vân trải vuông góc với trục khe (khe hẹp).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao a sin θ = kλ ở khe đơn lại là CỰC TIỂU, còn ℓ sin θ = kλ ở 2 khe Young & d sin θ = kλ ở cách tử lại là CỰC ĐẠI?',
              content: String.raw`[Gợi ý tư duy] Đây là cạm bẫy kinh điển nhất môn Quang học! Ở **2 khe Young** hay **cách tử**, $\ell$ (hoặc $d$) là khoảng cách giữa **2 khe khác nhau**: khi hiệu đường đi bằng $k\lambda$, sóng từ khe 1 và khe 2 **cùng pha** nên tăng cường thành **cực đại**. Ngược lại, ở **1 khe đơn** bề rộng $a$, ta chia khe thành $2k$ dải sóng liên tục nằm sát nhau: khi hiệu quang lộ giữa hai mép khe là $a\sin\theta = k\lambda$, hiệu quang lộ giữa mép trên và **trung điểm khe** (hay giữa từng cặp dải kề nhau) bằng đúng $\frac{a}{2k}\sin\theta = \frac{\lambda}{2}$ — nên cứ từng cặp tia trong khe lại **triệt tiêu nhau từng đôi một**, tạo thành **cực tiểu nhiễu xạ**!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất điều kiện cực tiểu nhiễu xạ khe đơn bằng phương pháp chia dải nửa bước sóng',
              formula: String.raw`\begin{aligned}
\text{Divide slit of width } a \text{ into } 2k \text{ equal strips of width } \frac{a}{2k}: \\
\Delta L_{\text{adjacent pair}} = \frac{a}{2k}\sin\theta &= \frac{\lambda}{2} \implies a\sin\theta = k\lambda \quad (k = \pm 1, \pm 2, \dots) \\
\text{Between } k = -1 \text{ and } k = +1:\quad \Delta y_0 &= y_{\min, +1} - y_{\min, -1} = \frac{\lambda D}{a} - \left(-\frac{\lambda D}{a}\right) = \frac{2\lambda D}{a}
\end{aligned}`,
              condition: String.raw`Khi chia khe thành số lẻ $(2k + 1)$ dải nửa bước sóng ($a\sin\theta = \left(k + \frac{1}{2}\right)\lambda$, $|k| \ge 1$), $2k$ dải đầu triệt tiêu theo từng cặp và còn dư đúng $1$ dải chưa bị khử, tạo ra **cực đại phụ bậc $k$** (cường độ nhỏ hơn rất nhiều so với cực đại trung tâm).`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề nói "bề rộng vân sáng trung tâm là $\Delta y_0$" hoặc "khoảng cách giữa 2 cực tiểu bậc nhất là $w$"`,
              method: String.raw`Đặt ngay $\Delta y_0 = \frac{2\lambda D}{a}$ (nhớ hệ số **$2$**!). Khi thay khe mới giữ nguyên $\lambda, D$ (Bài 7 tr. 25 & Đề 29/06/2023): $\frac{\Delta y_{0,1}}{\Delta y_{0,2}} = \frac{a_2}{a_1}$ (bề rộng vân trung tâm **tỉ lệ nghịch** với bề rộng khe $a$).`,
            },
            {
              signal: String.raw`Đề hỏi "bề rộng cực đại nhiễu xạ bậc 1 / bậc 2 / vân sáng liền kề vân trung tâm"`,
              method: String.raw`Mọi cực đại phụ bậc $k \ge 1$ đều có bề rộng bằng đúng một nửa cực đại trung tâm: $\Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$.`,
            },
            {
              signal: String.raw`Đề cho cách tử có "$n$ vạch/cm" hoặc "$N$ vạch trên độ rộng $L$"`,
              method: String.raw`Bước đầu tiên luôn quy đổi ra chu kỳ cách tử $d = \frac{L}{N}$ (đơn vị mét hoặc $\mu\text{m}$), sau đó dùng $d\sin\theta = k\lambda$ (với $k = 0, \pm 1, \pm 2, \dots$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c6-ex1',
            title: 'Bài 8 Chương 6 (BÀI TẬP tr. 25) — Tính bề rộng khe hẹp & bề rộng cực đại nhiễu xạ bậc 2',
            difficulty: 'basic',
            problem: String.raw`Màn đặt cách một khe hẹp $D = 0.6\ \text{m}$. Chiếu ánh sáng đơn sắc có bước sóng $\lambda = 510\ \text{nm}$ vuông góc qua khe này và quan sát được nền nhiễu xạ trên màn. Bề rộng vân sáng trung tâm đo được là $\Delta y_0 = 0.05\ \text{m}$.
a) Tính bề rộng $a$ của khe hẹp.
b) Tính bề rộng cực đại nhiễu xạ bậc 2.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
              alt: 'Sơ đồ thí nghiệm nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a và phân bố các cực đại, cực tiểu trên màn cách D',
              title: String.raw`Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp (Bài 8 Ch.6)`,
              caption: String.raw`Bề rộng cực đại trung tâm giới hạn giữa hai cực tiểu $k = \pm 1$, trong khi mỗi cực đại phụ bậc $k \ge 1$ nằm giữa hai cực tiểu liên tiếp $k$ và $k + 1$.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Dùng công thức bề rộng cực đại trung tâm $\Delta y_0 = \frac{2\lambda D}{a}$ để rút ra $a = \frac{2\lambda D}{\Delta y_0}$.`,
              String.raw`Bước 2 — Bề rộng cực đại bậc 2 là khoảng cách giữa cực tiểu bậc 2 và cực tiểu bậc 3: $\Delta y_2 = y_{\min, 3} - y_{\min, 2} = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Bề rộng a của khe hẹp',
                formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a} \implies a = \frac{2\lambda D}{\Delta y_0} = \frac{2 \times (510 \times 10^{-9}) \times 0.6}{0.05} = 1.224 \times 10^{-5}\ \text{m} \approx 1.2 \times 10^{-5}\ \text{m}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Bề rộng cực đại nhiễu xạ bậc 2',
                formula: String.raw`\begin{aligned}
\Delta y_2 &= y_{\min, 3} - y_{\min, 2} = \frac{\lambda D}{a} \\
\text{Exact } (a = 1.224 \times 10^{-5}\ \text{m}):\quad \Delta y_2 &= \frac{\Delta y_0}{2} = \frac{0.05}{2} = 0.0250\ \text{m} = 2.50\ \text{cm} \\
\text{Using rounded } a = 1.2 \times 10^{-5}\ \text{m}:\quad \Delta y_2 &= \frac{510 \times 10^{-9} \times 0.6}{1.2 \times 10^{-5}} = 0.0255\ \text{m} = 2.55\ \text{cm}
\end{aligned}`,
                condition: String.raw`Lưu ý: Sách Bài tập tr. 25 lấy kết quả câu (a) làm tròn $a = 1.2\times 10^{-5}\ \text{m}$ thay vào câu (b) nên ghi đáp số $2.55\ \text{cm}$; nếu tính trực tiếp $\Delta y_2 = \Delta y_0 / 2$ không làm tròn trung gian sẽ ra chính xác $2.50\ \text{cm}$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên nhân $2$ trong công thức bề rộng vân sáng trung tâm $\Delta y_0 = \frac{2\lambda D}{a}$ (dẫn tới tính $a$ nhỏ đi một nửa).`,
              String.raw`Nhầm lẫn cực đại bậc 2 rộng gấp đôi cực đại bậc 1 — thực tế mọi cực đại phụ bậc $k \ge 1$ đều có cùng bề rộng $\frac{\lambda D}{a}$ (trong giới hạn góc nhỏ).`,
            ],
          },
          {
            id: 'phy00002-c6-ex2',
            title: 'Đề thi cuối kỳ 04/07/2025 Ca 3 (Câu 4) — Cực tiểu bậc 1, Bề rộng trung tâm & Đếm số cực đại trên màn',
            difficulty: 'medium',
            problem: String.raw`Ánh sáng đơn sắc có bước sóng $\lambda = 580\ \text{nm}$ truyền vuông góc qua một khe hẹp có bề rộng $a = 0.3\ \text{mm}$. Màn quan sát đặt cách khe $D = 2.0\ \text{m}$.
a) Xác định vị trí cực tiểu nhiễu xạ bậc nhất trên màn.
b) Tính bề rộng của cực đại nhiễu xạ trung tâm.
c) Xác định số cực đại nhiễu xạ quan sát được trên màn.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
              alt: 'Sơ đồ hình học và phân bố cường độ sáng trong nhiễu xạ một khe hẹp bề rộng a trên màn đặt cách D',
              title: String.raw`Cấu hình nhiễu xạ một khe hẹp và đồ thị cường độ (Đề 04/07/2025 Ca 3)`,
              caption: String.raw`Quan hệ giữa bề rộng khe $a$, khoảng cách màn $D$ với vị trí cực tiểu bậc nhất, bề rộng cực đại trung tâm và các cực đại phụ hai bên.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Đổi đơn vị SI: $\lambda = 580\times 10^{-9}\ \text{m}$, $a = 0.3\times 10^{-3}\ \text{m}$, $D = 2.0\ \text{m}$. Kiểm tra $\lambda/a \approx 1.93\times 10^{-3} \ll 1$ nên góc bậc 1 cực nhỏ, dùng chính xác $y_{\min, 1} = \frac{\lambda D}{a}$.`,
              String.raw`Bước 2 — Câu (b): Bề rộng cực đại trung tâm $\Delta y_0 = 2 y_{\min, 1}$.`,
              String.raw`Bước 3 — Câu (c): Trên toàn màn ($|\sin\theta| < 1$), các cực đại phụ thỏa $\left(|m| + \frac{1}{2}\right)\frac{\lambda}{a} < 1 \implies |m| < \frac{a}{\lambda} - 0.5$. Đếm đủ hai bên cộng $1$ cực đại trung tâm ($N_{\max} = 2 m_{\max} + 1$).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) & (b) — Vị trí cực tiểu bậc 1 và bề rộng cực đại trung tâm',
                formula: String.raw`\begin{aligned}
y_{\min, 1} &= \pm \frac{\lambda D}{a} = \pm \frac{580 \times 10^{-9} \times 2.0}{0.3 \times 10^{-3}} \approx \pm 3.87 \times 10^{-3}\ \text{m} = \pm 3.87\ \text{mm} \\
\Delta y_0 &= 2 |y_{\min, 1}| = \frac{2\lambda D}{a} \approx 7.73 \times 10^{-3}\ \text{m} = 7.73\ \text{mm}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (c) — Tổng số cực đại nhiễu xạ quan sát được trên màn',
                formula: String.raw`\begin{aligned}
\sin\theta &= \left(m + \frac{1}{2}\right)\frac{\lambda}{a}, \qquad |\sin\theta| < 1 \implies |m| < \frac{a}{\lambda} - 0.5 \\
\frac{a}{\lambda} &= \frac{0.3 \times 10^{-3}}{580 \times 10^{-9}} \approx 517.24 \implies |m| < 516.74 \implies m_{\max} = 516 \\
\implies N_{\max} &= 2 m_{\max} + 1 = 2(516) + 1 = 1033
\end{aligned}`,
                condition: String.raw`Gồm $1$ cực đại trung tâm và $2 \times 516 = 1032$ cực đại phụ hai bên, tổng cộng **$1033$ cực đại nhiễu xạ** (và nếu hỏi thêm số cực tiểu: $|k| < 517.24 \Rightarrow k_{\max} = 517 \Rightarrow N_{\min} = 2\times 517 = 1034$ cực tiểu).`,
              },
            ],
            pitfalls: [
              String.raw`Quên trừ $0.5$ khi đếm cực đại phụ (lấy nhầm $m_{\max} = 517$ thay vì $516$, ra sai $1035$ thay vì $1033$!).`,
              String.raw`Quên cộng $+1$ cho cực đại trung tâm khi đếm tổng số cực đại trên màn.`,
            ],
          },
          {
            id: 'phy00002-c6-ex3',
            title: 'Đề thi cuối kỳ 02/07/2024 (Câu 4b) & 19/02/2025 (Câu 4b) — Cách tử nhiễu xạ',
            difficulty: 'medium',
            problem: String.raw`**Phần A (Đề 02/07/2024, Câu 4b):** Một cách tử nhiễu xạ có $N = 1.26 \times 10^4$ vạch cách đều nhau trên bề rộng $L = 25.4\ \text{mm}$, được chiếu vuông góc bằng hai ánh sáng đơn sắc $\lambda_1 = 450\ \text{nm}$ và $\lambda_2 = 625\ \text{nm}$. Hỏi cực đại chính bậc 2 đối với mỗi bước sóng nằm dưới góc $\theta$ bằng bao nhiêu?

**Phần B (Đề 19/02/2025, Câu 4b):** Chiếu chùm sáng laser He–Ne ($\lambda = 632.8\ \text{nm}$) thẳng góc với một cách tử nhiễu xạ có mật độ $6000$ khe/cm. Xác định số vạch cực đại chính tối đa quan sát được trên màn.`,
            problemFigure: {
              src: '/figures/phy00002/c6-diffraction-grating.svg',
              alt: 'Sơ đồ cách tử nhiễu xạ nhiều khe cách đều chu kỳ d và phổ cực đại chính theo góc nhiễu xạ',
              title: String.raw`Sơ đồ cách tử nhiễu xạ và điều kiện cực đại chính`,
              caption: String.raw`Ánh sáng đơn sắc chiếu vuông góc tới cách tử chu kỳ $d$ tạo các vạch cực đại chính sắc nhọn thỏa mãn điều kiện góc nhiễu xạ $|\sin\theta| < 1$.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Phần A: Tính chu kỳ cách tử $d = L / N = 25.4\times 10^{-3} / (1.26\times 10^4)\ \text{m}$, sau đó thay $k = 2$ vào $d\sin\theta = k\lambda \implies \theta = \arcsin(2\lambda/d)$.`,
              String.raw`Bước 2 — Phần B: Đổi mật độ $6000$ khe/cm sang chu kỳ $d = \frac{1\ \text{cm}}{6000} = \frac{10^{-2}}{6000}\ \text{m}$, giải $|k| < d/\lambda$ rồi tính $N_{\max} = 2k_{\max} + 1$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Phần A (Đề 02/07/2024)',
                formula: String.raw`\begin{aligned}
d &= \frac{L}{N} = \frac{25.4 \times 10^{-3}}{1.26 \times 10^4} \approx 2.0159 \times 10^{-6}\ \text{m} \approx 2.016\ \mu\text{m} \\
\sin\theta_1 &= \frac{2\lambda_1}{d} \approx \frac{2 \times 450 \times 10^{-9}}{2.0159 \times 10^{-6}} \approx 0.4465 \implies \theta_1 \approx 26.52^\circ \\
\sin\theta_2 &= \frac{2\lambda_2}{d} \approx \frac{2 \times 625 \times 10^{-9}}{2.0159 \times 10^{-6}} \approx 0.6201 \implies \theta_2 \approx 38.32^\circ
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Phần B (Đề 19/02/2025)',
                formula: String.raw`\begin{aligned}
d &= \frac{10^{-2}\ \text{m}}{6000} \approx 1.6667 \times 10^{-6}\ \text{m} \\
|k| &< \frac{d}{\lambda} \approx \frac{1.6667 \times 10^{-6}}{632.8 \times 10^{-9}} \approx 2.634 \implies k \in \{-2, -1, 0, +1, +2\} \\
\implies N_{\max} &= 2 k_{\max} + 1 = 2(2) + 1 = 5
\end{aligned}`,
                condition: String.raw`Quan sát được tối đa **$5$ vạch cực đại chính** trên màn (bậc $0$, $\pm 1$, $\pm 2$).`,
              },
            ],
            pitfalls: [
              String.raw`Đổi nhầm $6000$ khe/cm thành $d = 1/6000\ \text{m}$ thay vì $10^{-2}/6000\ \text{m}$ (sai lệch $100$ lần!).`,
              String.raw`Đọc đề hỏi "số vạch cực đại chính" nhưng chỉ trả lời $k_{\max} = 2$ mà quên nhân $2$ cộng $1$ thành $5$ vạch.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt dứt khoát: **1 khe hẹp** $a\sin\theta = k\lambda$ là **CỰC TIỂU** ($k \neq 0$); **cách tử** $d\sin\theta = k\lambda$ là **CỰC ĐẠI CHÍNH** ($k = 0, \pm 1, \dots$).`,
          String.raw`Thuộc bề rộng cực đại trung tâm khe đơn $\Delta y_0 = \frac{2\lambda D}{a}$ và bề rộng cực đại bậc $k \ge 1$ là $\Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$.`,
          String.raw`Nắm chắc đếm vân khe đơn: số cực tiểu $N_{\min} = 2 k_{\max}$ (chẵn, bỏ $k = 0$), số cực đại $N_{\max} = 2 m_{\max} + 1$ (lẻ, dùng $|m| + 0.5 < \frac{a\sin\theta_0}{\lambda}$).`,
          String.raw`Quy đổi chính xác chu kỳ cách tử $d = L/N = 1/n_{\text{slits}}$ về mét (chú ý đơn vị khe/cm và khe/mm!).`,
          String.raw`Nhớ bước sóng cực đại quan sát được ở quang phổ bậc 1 qua cách tử là $\lambda_{\max} < d$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c6-fc1',
            question: String.raw`Viết điều kiện cực tiểu nhiễu xạ và điều kiện gần đúng cực đại phụ trong nhiễu xạ Fraunhofer qua một khe hẹp bề rộng $a$.`,
            answer: String.raw`Cực tiểu: $a\sin\theta = k\lambda$ ($k = \pm 1, \pm 2, \dots$; $k \neq 0$). Cực đại phụ (gần đúng): $a\sin\theta = \left(k + \frac{1}{2}\right)\lambda$ ($|k| = 1, 2, \dots$); tại $\theta = 0$ là cực đại chính giữa.`,
            tag: 'Khe hẹp',
          },
          {
            id: 'phy00002-c6-fc2',
            question: String.raw`Bề rộng cực đại nhiễu xạ trung tâm $\Delta y_0$ và bề rộng cực đại bậc $k \ge 1$ trên màn cách khe $D$ liên hệ với nhau như thế nào?`,
            answer: String.raw`$\Delta y_0 = \frac{2\lambda D}{a}$ và $\Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}$ (cực đại trung tâm rộng gấp đôi mỗi cực đại phụ).`,
            tag: 'Bề rộng vân',
          },
          {
            id: 'phy00002-c6-fc3',
            question: String.raw`Trong nhiễu xạ qua 1 khe hẹp, nếu thay khe bằng một khe hẹp hơn (giảm $a$) thì bề rộng vân sáng trung tâm tăng hay giảm?`,
            answer: String.raw`**Tăng lên** (tỉ lệ nghịch với bề rộng khe: $\Delta y_0 = \frac{2\lambda D}{a}$). Khe càng hẹp thì ánh sáng loe ra càng mạnh!`,
            tag: 'Trực giác khe đơn',
          },
          {
            id: 'phy00002-c6-fc4',
            question: String.raw`Cách tính tổng số cực tiểu và tổng số cực đại nhiễu xạ qua 1 khe hẹp trong khoảng góc $-\theta_0 < \theta < +\theta_0$?`,
            answer: String.raw`Cực tiểu: tìm $k_{\max}$ nguyên lớn nhất thỏa $k_{\max} < \frac{a\sin\theta_0}{\lambda} \Rightarrow N_{\min} = 2 k_{\max}$. Cực đại: tìm $m_{\max}$ nguyên lớn nhất thỏa $m_{\max} + 0.5 < \frac{a\sin\theta_0}{\lambda} \Rightarrow N_{\max} = 2 m_{\max} + 1$.`,
            tag: 'Đếm vân nhiễu xạ',
          },
          {
            id: 'phy00002-c6-fc5',
            question: String.raw`Viết điều kiện cực đại chính và công thức số vạch cực đại chính tối đa của cách tử nhiễu xạ có chu kỳ $d$.`,
            answer: String.raw`Cực đại chính (chiếu vuông góc): $d\sin\theta = k\lambda$ ($k = 0, \pm 1, \pm 2, \dots$). Với $|k| < d/\lambda$, số vạch cực đại chính tối đa là $N_{\max} = 2 k_{\max} + 1$.`,
            tag: 'Cách tử',
          },
          {
            id: 'phy00002-c6-fc6',
            question: String.raw`Bước sóng cực đại $\lambda_{\max}$ có thể quan sát được trong quang phổ của một cách tử có chu kỳ $d = 2\ \mu\text{m}$ là bao nhiêu?`,
            answer: String.raw`Xét bậc quang phổ nhỏ nhất $k = 1$: $d\sin\theta = \lambda \le d \implies \lambda_{\max} = d = 2\ \mu\text{m}$ (giới hạn $\theta \to 90^\circ$).`,
            tag: 'Cách tử',
          },
        ],
      },

      // ---------------------------------------------------------------------
      // TOPIC 6.2 — Nhiễu xạ Fresnel qua lỗ tròn & đĩa tròn (Đới cầu Fresnel)
      // (BÀI TẬP CHƯƠNG 6 Bài 1–4 tr. 25 + Đề thi 08/01/2018 Câu 4)
      // ---------------------------------------------------------------------
      {
        id: 'PHY00002-c6-t2',
        title: 'Nhiễu xạ Fresnel qua lỗ tròn & đĩa tròn (Phương pháp đới cầu Fresnel)',
        summary:
          'Phương pháp đới cầu Fresnel cho nguồn điểm và chùm sáng song song chiếu qua lỗ tròn nhỏ: công thức bán kính đới cầu thứ k (r_k = √(kλab/(a+b)) và r_k = √(kλD)), quy luật tâm sáng (k lẻ) / tâm tối (k chẵn), tỉ số cường độ I₁ = 4I_∞ và điểm sáng tâm sau đĩa chắn tròn.',
        keywords: [
          'nhiễu xạ Fresnel',
          'đới cầu Fresnel',
          'lỗ tròn',
          'đĩa tròn chắn sáng',
          'bán kính đới cầu',
          'tâm sáng tâm tối',
          'cường độ tại tâm',
          'điểm sáng Poisson',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú minh bạch về nguồn tài liệu Chương 6',
            content:
              'Hiện thư mục `materials/PHY00002/` chưa có file slide bài giảng riêng của Chương 6; các công thức & ví dụ dưới đây được tổng hợp trực tiếp từ `BÀI TẬP VẬT LÝ ĐẠI CƯƠNG 2.pdf` (Chương 6, Bài 1–4, tr. 25) và `De cuoi ky VL2.pdf` (Đề thi 08/01/2018, Câu 4) (phần giải thích trực giác đánh dấu `[Gợi ý tư duy]`).',
          },
          {
            type: 'formula',
            title: '1. Bán kính đới cầu Fresnel & Số đới chứa trong lỗ tròn bán kính r (BT Ch.6 Bài 1–4)',
            formula: String.raw`\begin{aligned}
\text{Point source (distances } a, b \text{):}\quad r_k &= \sqrt{k\lambda\frac{a b}{a + b}} \iff \frac{1}{a} + \frac{1}{b} = \frac{k\lambda}{r^2} \\
\implies k &= \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right) \\
\text{Parallel beam } (a \to \infty,\ b = D):\quad r_k &= \sqrt{k\lambda D} \iff k = \frac{r^2}{\lambda D}
\end{aligned}`,
            condition: String.raw`Trong đó $a$ là khoảng cách từ nguồn sáng điểm đến màn chắn có lỗ tròn bán kính $r$, $b$ (hoặc $D$) là khoảng cách từ màn chắn đến điểm quan sát $P$ trên trục lỗ tròn, $\lambda$ là bước sóng ánh sáng, và $k$ là số đới cầu Fresnel chứa trọn bên trong lỗ tròn.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fresnel-zones.svg',
            alt: 'Sơ đồ chia mặt cầu sóng từ nguồn điểm thành các đới cầu Fresnel qua lỗ tròn bán kính r và giản đồ cộng biên độ đan dấu',
            title: String.raw`Hình 6.4 — Phương pháp đới cầu Fresnel cho nguồn điểm & Giản đồ biên độ đan dấu`,
            caption: String.raw`(a) Chia mặt sóng cầu thành các đới cách điểm quan sát $P$ tăng dần từng $\lambda/2$ dẫn đến $r_k = \sqrt{k\lambda\frac{ab}{a+b}}$. (b) Phép cộng biên độ đan dấu giải thích quy luật $k$ lẻ tâm sáng, $k$ chẵn tâm tối.`,
          },
          {
            type: 'table',
            title: '2. Trạng thái sáng–tối & Cường độ sáng tại tâm P theo số đới Fresnel k (BT Ch.6 Bài 2–4 & Đề 08/01/2018)',
            headers: ['Cấu hình chắn sáng', 'Biên độ sóng tổng hợp $A_P$', 'Cường độ sáng $I_P$ & Kết luận tại tâm $P$'],
            rows: [
              [
                'Không có màn chắn (lỗ mở $r \\to \\infty$)',
                String.raw`$A_\infty = \dfrac{a_1}{2}$`,
                String.raw`$I_\infty = \left(\dfrac{a_1}{2}\right)^2$ (cường độ sáng tự do không màn chắn).`,
              ],
              [
                'Lỗ tròn chứa **$k$ lẻ** đới ($k = 1, 3, 5, \\dots$)',
                String.raw`$A_k = \dfrac{a_1}{2} + \dfrac{a_k}{2}$ (với $k = 1$: $A_1 = a_1 = 2 A_\infty$)`,
                String.raw`**Tâm sáng (cực đại)**. Khi lỗ chứa đúng $1$ đới ($r_1 = \sqrt{\lambda D}$): **$I_1 = 4 I_\infty$** (sáng gấp 4 lần không màn chắn!).`,
              ],
              [
                'Lỗ tròn chứa **$k$ chẵn** đới ($k = 2, 4, 6, \\dots$)',
                String.raw`$A_k = \dfrac{a_1}{2} - \dfrac{a_k}{2} \approx 0$ (khi $k$ nhỏ, $a_k \approx a_1$)`,
                String.raw`**Tâm tối (cực tiểu)**: $I \approx 0$. Với chùm song song, tối nhất đầu tiên tại $k = 2$: $r_2 = \sqrt{2\lambda D}$.`,
              ],
              [
                String.raw`**Đĩa tròn chắn sáng** bán kính $r_m$ (che $m$ đới đầu, vd $m = 1$: $r_1 = \sqrt{\lambda D}$)`,
                String.raw`$A' = \dfrac{a_{m+1}}{2} \approx \dfrac{a_1}{2} = A_\infty$ (còn các đới từ $m + 1$ đến $\infty$)`,
                String.raw`**Tâm luôn sáng!** Với $m = 1$: $I' \approx I_\infty = \dfrac{I_1}{4}$ (Bài 3d tr. 25).`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fresnel-parallel-disk.svg',
            alt: 'So sánh nhiễu xạ Fresnel chùm sáng song song chiếu qua lỗ tròn và chiếu gặp đĩa tròn chắn sáng tạo điểm sáng Poisson ở tâm bóng',
            title: String.raw`Hình 6.5 — Nhiễu xạ Fresnel chùm sáng song song: Lỗ tròn vs Đĩa tròn chắn sáng`,
            caption: String.raw`Với chùm song song ($a \to \infty$, $r_k = \sqrt{k\lambda D}$): lỗ tròn mở $1$ đới cho cường độ tâm $I_1 = 4I_\infty$, trong khi đĩa tròn che $m$ đới đầu vẫn luôn tạo điểm sáng tại tâm bóng hình học.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao đặt màn chắn có lỗ nhỏ (k = 1) lại làm tâm sáng GẤP 4 LẦN khi bỏ hoàn toàn màn chắn?',
              content: String.raw`[Gợi ý tư duy] Theo cách chia đới cầu Fresnel, khoảng cách từ biên mỗi đới đến điểm quan sát $P$ tăng dần đúng từng bậc $\frac{\lambda}{2}$, nên dao động gửi đến $P$ từ hai đới liên tiếp **ngược pha nhau** ($A = a_1 - a_2 + a_3 - a_4 + \dots$). Khi **không có màn chắn**, đới 2 khử gần hết nửa năng lượng của đới 1, chỉ còn lại $A_\infty = a_1 / 2$. Khi dùng lỗ tròn giữ lại **chỉ đúng đới thứ nhất ($k = 1$)** và chặn sạch đới thứ 2 (vốn gây triệt tiêu), biên độ tăng gấp đôi lên $A_1 = a_1 = 2 A_\infty$, kéo cường độ tăng gấp **$2^2 = 4$ lần** ($I_1 = 4 I_\infty$)!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: '1. Dẫn xuất bán kính đới cầu thứ k và phép cộng đan dấu biên độ Fresnel',
              formula: String.raw`\begin{aligned}
\sqrt{a^2 + r_k^2} + \sqrt{b^2 + r_k^2} &= (a + b) + k\frac{\lambda}{2} \\
\text{For } r_k \ll a, b:\quad \left(a + \frac{r_k^2}{2a}\right) + \left(b + \frac{r_k^2}{2b}\right) &\approx a + b + k\frac{\lambda}{2} \\
\implies \frac{r_k^2}{2}\left(\frac{1}{a} + \frac{1}{b}\right) &= k\frac{\lambda}{2} \implies r_k = \sqrt{k\lambda\frac{ab}{a + b}} \\
A = a_1 - a_2 + a_3 - \dots + (-1)^{k-1}a_k &= \frac{a_1}{2} + \left(\frac{a_1}{2} - a_2 + \frac{a_3}{2}\right) + \dots \pm \frac{a_k}{2} \approx \frac{a_1}{2} \pm \frac{a_k}{2}
\end{aligned}`,
              condition: String.raw`Vì biên độ $a_m$ giảm rất chậm và đều theo $m$, mỗi cụm $\frac{a_{m-1}}{2} - a_m + \frac{a_{m+1}}{2} \approx 0$, dẫn tới công thức rút gọn kỳ diệu $A_k \approx \frac{a_1}{2} \pm \frac{a_k}{2}$ (dấu $+$ khi $k$ lẻ, dấu $-$ khi $k$ chẵn).`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho nguồn điểm đặt cách màn chắn $a$, cách màn ảnh $b$, lỗ tròn bán kính $r$ (hoặc đường kính $d = 2r$) và hỏi tâm sáng hay tối`,
              method: String.raw`Tính $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$. Nếu $k$ là số nguyên **lẻ** $\Rightarrow$ tâm sáng; $k$ là số nguyên **chẵn** $\Rightarrow$ tâm tối.`,
              note: String.raw`Chú ý đề hay cho **đường kính** lỗ tròn (như Đề 08/01/2018 cho đường kính $0.2\ \text{cm} \Rightarrow r = 0.1\ \text{cm} = 1\ \text{mm}$!) và cho tổng khoảng cách $a + b$ chứ không tách sẵn $a, b$.`,
            },
            {
              signal: String.raw`Đề tăng dần bán kính lỗ tròn từ $r_1$ đến $r_2$ để đạt hai **cực đại liên tiếp** tại tâm (Bài 2 Ch.6 tr. 25)`,
              method: String.raw`Hai cực đại liên tiếp ứng với hai số **lẻ liên tiếp** $k_1$ và $k_2 = k_1 + 2$ (hiệu $\Delta k = 2$, KHÔNG phải $1$!). Trừ vế theo vế: $r_2^2 - r_1^2 = 2\lambda\frac{ab}{a + b} \implies \lambda = \frac{(r_2^2 - r_1^2)(a + b)}{2 a b}$.`,
            },
            {
              signal: String.raw`Đề cho chùm sáng song song chiếu lỗ tròn bán kính $r$ và hỏi khoảng cách $D$ **lớn nhất** để hội tụ thành điểm sáng (Bài 4 Ch.6 tr. 25)`,
              method: String.raw`Từ $D = \frac{r^2}{k\lambda}$, để $D$ lớn nhất và tâm sáng ($k$ lẻ), chọn **$k = 1$** $\implies D_{\max} = \frac{r^2}{\lambda}$, và cường độ tại tâm lúc này là $I_1 = 4 I_\infty$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c6-ex4',
            title: 'Bài 1 & Bài 2 Chương 6 (tr. 25) + Đề 08/01/2018 — Tính số đới, khoảng cách b và bước sóng λ',
            difficulty: 'medium',
            problem: String.raw`**Phần A (Bài 1 Ch.6 — tr. 25):** Nguồn điểm ánh sáng $\lambda = 0.5\ \mu\text{m}$ đặt cách màn chắn có lỗ tròn bán kính $r = 1\ \text{mm}$ một khoảng $a = 100\ \text{cm}$. Tính khoảng cách $b$ từ màn chắn đến điểm quan sát $P$ để lỗ tròn chứa đúng $k = 3$ đới cầu Fresnel.

**Phần B (Bài 2 Ch.6 — tr. 25):** Màn chắn đặt giữa nguồn điểm và màn quan sát sao cho $a = 100\ \text{cm}$, $b = 125\ \text{cm}$. Khi thay đổi bán kính lỗ tròn, tâm đạt cực đại tại $r_1 = 1\ \text{mm}$ và đạt cực đại **tiếp theo** tại $r_2 = 1.29\ \text{mm}$. Xác định bước sóng $\lambda$.

**Phần C (Đề 08/01/2018 — Câu 4):** Màn ảnh đặt cách nguồn điểm đơn sắc ($\lambda = 0.5\ \mu\text{m}$) một khoảng $2\ \text{m}$. Chính giữa khoảng ấy đặt lỗ tròn **đường kính** $0.2\ \text{cm}$. Hỏi hình nhiễu xạ có tâm sáng hay tối?`,
            problemFigure: {
              src: '/figures/phy00002/c6-fresnel-zones.svg',
              alt: 'Sơ đồ hình học nguồn điểm cách lỗ tròn bán kính r một đoạn a và màn quan sát đặt cách lỗ tròn đoạn b theo phương pháp đới cầu Fresnel',
              title: String.raw`Sơ đồ nhiễu xạ Fresnel qua lỗ tròn với nguồn sáng điểm`,
              caption: String.raw`Cấu hình nguồn điểm cách màn chắn khoảng $a$, màn quan sát cách màn chắn khoảng $b$ và lỗ tròn bán kính $r$ dùng để xác định số đới cầu Fresnel $k$.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Phần A: Dùng $\frac{1}{a} + \frac{1}{b} = \frac{k\lambda}{r^2}$ với $a = 1.0\ \text{m}, r = 10^{-3}\ \text{m}, \lambda = 0.5\times 10^{-6}\ \text{m}, k = 3$ để giải tìm $b$.`,
              String.raw`Bước 2 — Phần B: Hai cực đại liên tiếp ứng với hai số nguyên lẻ kế tiếp $k_2 - k_1 = 2$, nên $r_2^2 - r_1^2 = 2\lambda\frac{ab}{a + b}$.`,
              String.raw`Bước 3 — Phần C: Đọc kỹ "chính giữa khoảng $2\ \text{m}$" $\Rightarrow a = b = 1.0\ \text{m}$, và "đường kính $0.2\ \text{cm}$" $\Rightarrow r = 0.1\ \text{cm} = 10^{-3}\ \text{m}$. Tính $k$ rồi xét chẵn/lẻ.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Phần A (Bài 1 tr. 25)',
                formula: String.raw`\begin{aligned}
\frac{1}{a} + \frac{1}{b} &= \frac{k\lambda}{r^2} = \frac{3 \times 0.5 \times 10^{-6}}{(10^{-3})^2} = 1.5\ \text{m}^{-1} \\
\implies \frac{1}{b} &= 1.5 - \frac{1}{1.0} = 0.5\ \text{m}^{-1} \implies b = 2.0\ \text{m}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Phần B (Bài 2 tr. 25) & Phần C (Đề 08/01/2018)',
                formula: String.raw`\begin{aligned}
\text{Part B:}\quad r_2^2 - r_1^2 &= (k_2 - k_1)\lambda\frac{ab}{a + b} = 2\lambda\frac{ab}{a + b} \\
\implies \lambda &= \frac{(r_2^2 - r_1^2)(a + b)}{2ab} = \frac{(1.29^2 - 1.00^2)\times 10^{-6}\times (1.00 + 1.25)}{2 \times 1.00 \times 1.25} \\
&= \frac{0.6641 \times 10^{-6} \times 2.25}{2.50} \approx 0.5977 \times 10^{-6}\ \text{m} \approx 0.6\ \mu\text{m} \\
\text{Part C:}\quad k &= \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right) = \frac{(10^{-3})^2}{0.5 \times 10^{-6}}\left(\frac{1}{1.0} + \frac{1}{1.0}\right) = 4
\end{aligned}`,
                condition: String.raw`Ở Phần C, vì $k = 4$ là **số chẵn**, hình nhiễu xạ trên màn ảnh có **tâm tối**! (Kiểm tra chéo Phần B: $k_1 = \frac{r_1^2}{\lambda}(\frac{1}{a}+\frac{1}{b}) \approx 3.01 \approx 3$ và $k_2 \approx 5$ — đúng hai số lẻ liên tiếp!)`,
              },
            ],
            pitfalls: [
              String.raw`Ở Phần B, lấy nhầm $k_2 - k_1 = 1$ thay vì $k_2 - k_1 = 2$ (cực đại liên tiếp nhảy từ lẻ sang lẻ; chênh $1$ đơn vị sẽ đi từ cực đại sang cực tiểu!).`,
              String.raw`Ở Phần C, lấy nhầm đường kính $0.2\ \text{cm}$ thay cho bán kính $r = 0.1\ \text{cm}$ (sẽ tính ra $k = 16$, dù vô tình vẫn chẵn nhưng hoàn toàn sai số đới!).`,
            ],
          },
          {
            id: 'phy00002-c6-ex5',
            title: 'Bài 3 & Bài 4 Chương 6 (tr. 25) — Chùm sáng song song chiếu lỗ tròn và thay bằng đĩa chắn',
            difficulty: 'basic',
            problem: String.raw`**Phần A (Bài 4 Ch.6 — tr. 25):** Một màn chắn có lỗ tròn nhỏ bán kính $r = 0.5\ \text{mm}$. Chiếu chùm sáng song song có bước sóng $\lambda = 500\ \text{nm}$ thẳng góc với màn chắn. Phải đặt màn quan sát cách lỗ tròn một khoảng $D$ lớn nhất bao nhiêu để ánh sáng hội tụ thành một điểm sáng tại tâm? So sánh cường độ sáng tại điểm này với cường độ sáng $I_\infty$ khi không có màn chắn.

**Phần B (Bài 3d Ch.6 — tr. 25):** Giữ nguyên khoảng cách $D$ vừa tìm ở Phần A, thay màn chắn có lỗ tròn bán kính $r$ bằng một **đĩa tròn chắn sáng** có cùng bán kính $r$. Tính cường độ sáng $I'$ tại tâm $P$ theo $I_1$ và $I_\infty$.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fresnel-parallel-disk.svg',
              alt: 'Sơ đồ chùm sáng song song chiếu vuông góc vào lỗ tròn nhỏ và đĩa tròn chắn sáng cùng bán kính r ở khoảng cách D trước màn',
              title: String.raw`Mô hình chùm song song qua lỗ tròn và đĩa tròn chắn sáng`,
              caption: String.raw`Đối chiếu hai cấu hình bổ sung nhau với chùm sáng song song ($a \to \infty$): lỗ tròn bán kính $r$ mở các đới trong và đĩa tròn bán kính $r$ che các đới trong.`,
            },
            thinkingSteps: [
              String.raw`Bước 1 — Chùm sáng song song tương ứng $a \to \infty$, công thức rút gọn thành $r_k = \sqrt{k\lambda D} \implies D = \frac{r^2}{k\lambda}$.`,
              String.raw`Bước 2 — Để tâm sáng ($k$ lẻ) và khoảng cách $D$ lớn nhất, phải chọn $k$ lẻ nhỏ nhất là $k = 1$. Khi lỗ chỉ chứa đúng $1$ đới, $A_1 = a_1 = 2 A_\infty \implies I_1 = 4 I_\infty$.`,
              String.raw`Bước 3 — Khi thay bằng đĩa chắn có bán kính đúng bằng bán kính đới 1 ($r = r_1$), đĩa che đúng đới thứ nhất, để mở tất cả các đới từ $k = 2$ đến $\infty$: $A' = \frac{a_2}{2} \approx \frac{a_1}{2} = A_\infty$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Phần A (Bài 4 tr. 25)',
                formula: String.raw`\begin{aligned}
D &= \frac{r^2}{k\lambda}, \qquad D_{\max} \text{ with bright center } (k = 1): \\
D_{\max} &= \frac{r^2}{\lambda} = \frac{(0.5 \times 10^{-3})^2}{500 \times 10^{-9}} = \frac{2.5 \times 10^{-7}}{5 \times 10^{-7}} = 0.50\ \text{m} = 500\ \text{mm} \\
A_1 &= a_1 = 2\left(\frac{a_1}{2}\right) = 2 A_\infty \implies I_1 = 4 I_\infty
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Phần B (Bài 3d tr. 25)',
                formula: String.raw`\begin{aligned}
A' &= a_2 - a_3 + a_4 - \dots = \frac{a_2}{2} \approx \frac{a_1}{2} = A_\infty \\
\implies I' &= (A')^2 \approx I_\infty = \frac{I_1}{4}
\end{aligned}`,
                condition: String.raw`Ngay tại tâm bóng hình học của đĩa tròn chắn sáng vẫn xuất hiện một **điểm sáng** có cường độ gần bằng cường độ sáng tự do $I_\infty$ khi không có màn chắn!`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm lẫn chùm sáng song song ($r_k = \sqrt{k\lambda D}$) với nguồn điểm đặt ở khoảng cách hữu hạn ($r_k = \sqrt{k\lambda\frac{ab}{a+b}}$).`,
              String.raw`Cho rằng sau đĩa chắn sáng thì tâm $P$ phải tối ($I' = 0$) — theo quang học sóng, tâm bóng đĩa tròn chắn ít đới luôn sáng với $I' \approx I_\infty$!`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc công thức bán kính đới cầu Fresnel cho nguồn điểm $r_k = \sqrt{k\lambda\frac{ab}{a + b}}$ và chùm song song $r_k = \sqrt{k\lambda D}$.`,
          String.raw`Nhớ quy tắc chẵn–lẻ tại tâm $P$: lỗ tròn chứa **$k$ lẻ $\Rightarrow$ tâm sáng**, **$k$ chẵn $\Rightarrow$ tâm tối**.`,
          String.raw`Nhớ hai cực đại liên tiếp (hoặc hai cực tiểu liên tiếp) tại tâm chênh nhau **$\Delta k = 2$** đới cầu.`,
          String.raw`Thuộc tỉ số cường độ kinh điển: $I_1 = 4 I_\infty$ (lỗ 1 đới), $I_{\text{disc}} \approx I_\infty = I_1 / 4$ (đĩa chắn 1 đới).`,
          String.raw`Luôn kiểm tra kỹ đề cho **bán kính $r$** hay **đường kính $2r$** trước khi thay vào $r^2$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c6-fc7',
            question: String.raw`Viết công thức tính số đới cầu Fresnel $k$ chứa trong lỗ tròn bán kính $r$ (với nguồn điểm cách lỗ $a$, điểm quan sát cách lỗ $b$) và trường hợp chùm song song.`,
            answer: String.raw`Nguồn điểm: $k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)$ (tức $r_k = \sqrt{k\lambda\frac{ab}{a+b}}$). Chùm song song ($a \to \infty$, $b = D$): $k = \frac{r^2}{\lambda D}$ (tức $r_k = \sqrt{k\lambda D}$).`,
            tag: 'Đới cầu Fresnel',
          },
          {
            id: 'phy00002-c6-fc8',
            question: String.raw`Khi lỗ tròn chứa $k$ đới cầu Fresnel, điều kiện nào cho tâm sáng và điều kiện nào cho tâm tối?`,
            answer: String.raw`**$k$ lẻ** ($1, 3, 5, \dots$): tâm **sáng** (cực đại). **$k$ chẵn** ($2, 4, 6, \dots$): tâm **tối** (cực tiểu).`,
            tag: 'Tâm sáng/tối',
          },
          {
            id: 'phy00002-c6-fc9',
            question: String.raw`So sánh cường độ sáng tại tâm $P$ khi lỗ tròn chứa đúng $1$ đới cầu Fresnel ($I_1$) với cường độ sáng khi không có màn chắn ($I_\infty$).`,
            answer: String.raw`Vì $A_1 = a_1$ còn $A_\infty = \frac{a_1}{2}$, nên $A_1 = 2 A_\infty \implies I_1 = 4 I_\infty$ (sáng gấp $4$ lần khi mở toàn bộ sóng!).`,
            tag: 'Cường độ Fresnel',
          },
          {
            id: 'phy00002-c6-fc10',
            question: String.raw`Nếu thay màn chắn có lỗ tròn chứa $1$ đới ($r_1 = \sqrt{\lambda D}$) bằng một **đĩa tròn chắn sáng** có cùng bán kính $r_1$, cường độ tại tâm $P$ bằng bao nhiêu?`,
            answer: String.raw`Đĩa che đới 1 nên còn các đới từ $2$ đến $\infty$: $A' = \frac{a_2}{2} \approx \frac{a_1}{2} = A_\infty \implies I' \approx I_\infty = \frac{I_1}{4}$ (tâm vẫn sáng!).`,
            tag: 'Đĩa tròn chắn sáng',
          },
          {
            id: 'phy00002-c6-fc11',
            question: String.raw`Khi mở rộng dần bán kính lỗ tròn từ $r_1$ lên $r_2$ để thu được hai cực đại liên tiếp tại tâm $P$, hiệu số đới cầu $k_2 - k_1$ bằng bao nhiêu?`,
            answer: String.raw`Bằng **$2$** (hai số nguyên lẻ liên tiếp), suy ra $r_2^2 - r_1^2 = 2\lambda\frac{ab}{a + b}$.`,
            tag: 'Cực đại liên tiếp',
          },
          {
            id: 'phy00002-c6-fc12',
            question: String.raw`Với chùm sáng song song bước sóng $\lambda$ chiếu lỗ tròn bán kính $r$, bán kính lỗ để tâm sáng nhất đầu tiên ($r_a$) và tối nhất đầu tiên ($r_b$) cách màn $D$ là bao nhiêu?`,
            answer: String.raw`Sáng nhất đầu tiên ($k = 1$): $r_a = \sqrt{\lambda D}$. Tối nhất đầu tiên ($k = 2$): $r_b = \sqrt{2\lambda D}$.`,
            tag: 'Chùm song song',
          },
        ],
      },
    ],
  },
];
