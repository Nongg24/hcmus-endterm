import type { ExamPrepGuide } from '../../../types/exam';

export const phy00002ExamPrepPart1: ExamPrepGuide[] = [
  // =========================================================================
  // 1. ĐỀ TỔNG HỢP DỰ ĐOÁN #01 (mock-PHY00002-synth-1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-synth-1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề phủ đủ 4 chương trọng tâm cuối kỳ (Ch.3–6): từ trường dây uốn kết hợp lực Lorentz, thanh trượt trên ray và mạch $RL$ đóng khóa, giao thoa Young hai bức xạ kèm màng chống phản xạ, và nhiễu xạ một khe kết hợp cách tử.`,
    items: [
      {
        id: 'prep-phy00002-synth1-i1',
        questionRefs: 'Câu 1 (1.1)',
        topicTitle: 'Chồng chất cảm ứng từ của dây dẫn uốn gồm tia thẳng và cung tròn',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Cung tròn góc ở tâm $\alpha$ (rad) tại tâm $O$`,
            formula: String.raw`B_{\text{arc}} = \frac{\alpha}{2\pi}\frac{\mu_0 I}{2R} = \frac{\mu_0 I \alpha}{4\pi R}`,
            condition: String.raw`$\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$; $R$ đổi sang $\text{m}$, $\alpha$ theo $\text{rad}$ (hoặc dùng $\alpha^\circ/360^\circ$).`,
          },
          {
            label: 'Tia nửa vô hạn tiếp tuyến vs tia xuyên tâm',
            formula: String.raw`B_{\text{ray}} = \frac{\mu_0 I}{4\pi R}, \qquad B_{\text{radial}} = 0`,
            condition: String.raw`Tia có đường kéo dài đi qua $O$ cho $B = 0$; tia vuông góc bán kính tại đầu mút bằng đúng nửa dây thẳng vô hạn.`,
          },
        ],
        quickMethod: String.raw`Tách dây thành từng đoạn cơ bản (tia xuyên tâm, cung tròn, tia tiếp tuyến) $\to$ dùng quy tắc bàn tay phải xác định chiều $\odot$ hay $\otimes$ của từng thành phần tại tâm $O$ $\to$ cộng đại số nếu cùng chiều hoặc lấy hiệu trị tuyệt đối nếu ngược chiều.`,
        pitfall: String.raw`Nhầm tia nửa vô hạn ($\frac{\mu_0 I}{4\pi R}$) với dây thẳng dài vô hạn cả hai đầu ($\frac{\mu_0 I}{2\pi R}$), làm sai gấp đôi đóng góp của nhánh thẳng tiếp tuyến.`,
      },
      {
        id: 'prep-phy00002-synth1-i2',
        questionRefs: 'Câu 1 (1.2)',
        topicTitle: 'Lực Lorentz và chuyển động tròn đều của hạt mang điện biết động năng',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Vận tốc từ động năng & Độ lớn lực Lorentz',
            formula: String.raw`v = \sqrt{\frac{2K}{m}}, \qquad \vec{F}_L = q(\vec{v} \times \vec{B}), \qquad F_L = |q| v B \sin\theta`,
            condition: String.raw`Khi $\vec{v} \perp \vec{B}$ thì $\sin\theta = 1$; đổi năng lượng về Joule ($1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$).`,
          },
          {
            label: 'Bán kính quỹ đạo, chu kỳ và tần số cyclotron',
            formula: String.raw`R = \frac{mv}{|q|B}, \qquad T = \frac{2\pi m}{|q|B}, \qquad f = \frac{1}{T} = \frac{|q|B}{2\pi m}`,
            condition: String.raw`Chu kỳ $T$ và tần số $f$ không phụ thuộc tốc độ $v$ hay bán kính $R$ trong giới hạn phi tương đối tính ($v \ll c$).`,
          },
        ],
        quickMethod: String.raw`Đổi động năng $K$ sang $\text{J}$ để suy ra $v$ $\to$ kiểm tra chiều $\vec{F}_L$ theo tích có hướng $q(\vec{v}\times\vec{B})$ (chú ý dấu của $q$) $\to$ áp dụng lực hướng tâm $|q|vB = mv^2/R$ để tính $R, T, f$.`,
        pitfall: String.raw`Quên hệ số $10^6$ khi đổi từ $\text{MeV}$ sang $\text{J}$ (nhầm $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$ với $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$).`,
      },
      {
        id: 'prep-phy00002-synth1-i3',
        questionRefs: 'Câu 2 (2.1)',
        topicTitle: 'Thanh dẫn trượt trên ray song song trong từ trường đều',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Suất điện động cảm ứng và dòng điện cảm ứng toàn mạch',
            formula: String.raw`|\varepsilon_c| = B \ell v, \qquad I_c = \frac{|\varepsilon_c|}{R + r}`,
            condition: String.raw`Thanh dài $\ell$ (đổi sang $\text{m}$) trượt vuông góc thanh và vuông góc $\vec{B}$; $r$ là điện trở nội của chính thanh trượt.`,
          },
          {
            label: 'Lực kéo duy trì vận tốc đều và công suất tỏa nhiệt',
            formula: String.raw`F = F_B = B I_c \ell, \qquad P = I_c^2(R + r) = F v`,
            condition: String.raw`Kiểm tra chéo bảo toàn năng lượng: công suất cơ học $Fv$ luôn bằng tổng công suất tỏa nhiệt trên toàn mạch $I_c^2(R + r)$.`,
          },
        ],
        quickMethod: String.raw`Xác định diện tích vòng kín tăng hay giảm $\to$ áp dụng định luật Lenz ("tăng chống, giảm bù") và nắm tay phải tìm chiều $I_c$ trên thanh $\to$ tính $|\varepsilon_c|$, chia cho tổng trở $(R + r)$ rồi tính $F$ và $P$.`,
        pitfall: String.raw`Quên cộng điện trở riêng $r$ của thanh trượt vào tổng trở mạch $(R + r)$ khi tính cường độ dòng cảm ứng $I_c$ và công suất tỏa nhiệt.`,
      },
      {
        id: 'prep-phy00002-synth1-i4',
        questionRefs: 'Câu 2 (2.2)',
        topicTitle: 'Mạch RL khi đóng khóa K và thời điểm theo tỉ lệ năng lượng từ trường',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: 'Hằng số thời gian, dòng điện và suất điện động tự cảm',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad I_0 = \frac{\varepsilon}{R}, \qquad i(t) = I_0\left(1 - e^{-t/\tau_L}\right), \qquad |\varepsilon_{\text{tc}}(t)| = \varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Áp dụng khi đóng khóa $K$ với điều kiện đầu $i(0) = 0$; đồng bộ đơn vị $t$ và $\tau_L$ ($\text{s}$ hoặc $\text{ms}$).`,
          },
          {
            label: 'Tỉ lệ năng lượng từ trường tích lũy trong cuộn cảm',
            formula: String.raw`W_m(t) = \frac{1}{2} L i(t)^2 \implies \frac{W_m(t)}{W_{m,\max}} = \left(\frac{i(t)}{I_0}\right)^2 = \left(1 - e^{-t/\tau_L}\right)^2`,
            condition: String.raw`Năng lượng tỉ lệ bậc hai với cường độ dòng điện, nên khi biết $W_m / W_{m,\max} = p$ phải lấy $i/I_0 = \sqrt{p}$.`,
          },
        ],
        quickMethod: String.raw`Tính ngay $\tau_L = L/R$ và $I_0 = \varepsilon/R$ $\to$ dùng trực tiếp $|\varepsilon_{\text{tc}}(t)| = \varepsilon e^{-t/\tau_L}$ $\to$ với câu tỉ lệ năng lượng, lấy căn bậc hai $1 - e^{-t/\tau_L} = \sqrt{p}$ rồi giải $t = -\tau_L\ln(1 - \sqrt{p})$.`,
        pitfall: String.raw`Đặt nhầm $1 - e^{-t/\tau_L} = p$ thay vì lấy căn bậc hai $\sqrt{p}$ khi bài toán cho phần trăm năng lượng từ trường $W_m / W_{m,\max}$.`,
      },
      {
        id: 'prep-phy00002-synth1-i5',
        questionRefs: 'Câu 3 (3.1–3.2)',
        topicTitle: 'Giao thoa Young hai bức xạ và màng mỏng chống phản xạ trên nền chiết suất cao',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Khoảng vân Young và điều kiện trùng vân sáng hai bức xạ',
            formula: String.raw`i = \frac{\lambda D}{a}, \qquad k_1 \lambda_1 = k_2 \lambda_2 \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}`,
            condition: String.raw`Rút gọn phân số $\lambda_2/\lambda_1$ về tối giản để lấy cặp số nguyên dương $(k_1, k_2)$ nhỏ nhất cho vị trí trùng gần vân trung tâm nhất.`,
          },
          {
            label: String.raw`Màng mỏng chế độ 2 ($n_0 < n < n_g$, chiếu thẳng góc)`,
            formula: String.raw`\Delta L = 2nt, \qquad \text{Max: } 2nt = k\lambda, \qquad \text{Min: } 2nt = \left(k + \frac{1}{2}\right)\lambda`,
            condition: String.raw`Vì cả hai mặt đều phản xạ từ môi trường chiết quang kém sang hơn nên cùng đổi pha $\pi$; bề dày tối thiểu chống phản xạ ứng với $k = 0$: $t_{\min} = \lambda/(4n)$.`,
          },
        ],
        quickMethod: String.raw`Phần Young: tính riêng $i_1, i_2$, lấy hiệu bậc vân cùng phía và rút gọn tối giản $k_1/k_2$. Phần màng mỏng: luôn xếp thứ tự $(n_0, n, n_g)$ để xác định số mặt đổi pha $\pi$, rồi chặn $\lambda = 2nt/k$ và $2nt/(k+0.5)$ trong vùng khả kiến $[380;\; 760]\ \text{nm}$.`,
        pitfall: String.raw`Viết nhầm $\Delta L = 2nt - \lambda/2$ (chỉ đúng khi $n_0 < n > n_g$) hoặc thay $k = 1$ thay vì $k = 0$ khi tìm bề dày chống phản xạ nhỏ nhất.`,
      },
      {
        id: 'prep-phy00002-synth1-i6',
        questionRefs: 'Câu 4 (4.1–4.2)',
        topicTitle: 'Nhiễu xạ Fraunhofer qua một khe hẹp và cách tử nhiễu xạ',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Bề rộng vân và điều kiện cực tiểu/cực đại của một khe hẹp',
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a}, \qquad \Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}, \qquad a\sin\theta_{\min} = k\lambda, \qquad a\sin\theta_{\max} \approx \left(m + \frac{1}{2}\right)\lambda`,
            condition: String.raw`$k = \pm 1, \pm 2, \dots$ cho cực tiểu; $|m| = 1, 2, \dots$ cho cực đại phụ (còn $m = 0$ là cực đại trung tâm).`,
          },
          {
            label: 'Cách tử nhiễu xạ (chiếu thẳng góc)',
            formula: String.raw`d = \frac{1}{n_{\text{slits}}}, \qquad d\sin\theta = k\lambda, \qquad |k| < \frac{d}{\lambda} \implies N_{\max} = 2k_{\max} + 1`,
            condition: String.raw`Đổi mật độ vạch (vạch/cm) sang chu kỳ $d$ (mét): chia $10^{-2}\ \text{m}$ cho số vạch trên $1\ \text{cm}$.`,
          },
        ],
        quickMethod: String.raw`Với 1 khe trong vùng góc $(-\theta_0, +\theta_0)$: tính $M = \frac{a\sin\theta_0}{\lambda}$, đếm cực tiểu theo $|k| < M$ và cực đại phụ theo $m + 0.5 < M$ rồi cộng $1$ cực đại trung tâm. Với cách tử: tính $d$, dùng $\arcsin(k\lambda/d)$ cho góc bậc $k$ và chặn chặt $|k| < d/\lambda$.`,
        pitfall: String.raw`Nhầm $a\sin\theta = k\lambda$ (cực tiểu của 1 khe) với $d\sin\theta = k\lambda$ (cực đại chính của cách tử), hoặc quên cộng cực đại trung tâm khi đếm tổng số cực đại.`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị sẵn 02 tờ giấy A4 viết tay (không photo, không in) chứa bảng công thức Ch.3–6 và máy tính cầm tay kiểm tra kỹ chế độ DEG/RAD.`,
      String.raw`Kiểm tra toàn bộ đổi đơn vị SI trước khi thay số: $\text{cm} \to 10^{-2}\ \text{m}$, $\text{mm} \to 10^{-3}\ \text{m}$, $\text{nm} \to 10^{-9}\ \text{m}$, $\text{ms} \to 10^{-3}\ \text{s}$, $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$.`,
      String.raw`Mọi câu hỏi về vectơ ($\vec{B}$, $\vec{F}_L$, chiều $I_c$) phải kết luận đủ phương, chiều ($\odot/\otimes$ hoặc lên/xuống/trái/phải) và độ lớn kèm đơn vị.`,
      String.raw`Với câu màng mỏng và khe đơn, luôn kiểm tra thứ tự chiết suất $3$ lớp và so sánh phần thập phân của $a\sin\theta_0/\lambda$ với $0.5$ trước khi đếm vân.`,
    ],
  },

  // =========================================================================
  // 2. ĐỀ TỔNG HỢP DỰ ĐOÁN #02 (mock-PHY00002-synth-2)
  // =========================================================================
  {
    examId: 'mock-PHY00002-synth-2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 10,
    summary: String.raw`Đề tập trung các biến thể nâng cao giàu tính phân loại trong Ch.3–6: hai vòng dây đồng trục, tích phân lực từ vuông góc, cuộn dây trong từ trường điều hòa, solenoid xả năng lượng, nêm không khí, vân tròn Newton, đếm vân vùng màn khe đơn và lỗ tròn Fresnel.`,
    items: [
      {
        id: 'prep-phy00002-synth2-i1',
        questionRefs: 'Câu 1 (1.1)',
        topicTitle: 'Cảm ứng từ tổng hợp trên trục hai vòng dây tròn đồng trục',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Cảm ứng từ tại điểm cách tâm vòng dây tròn đoạn $x$ trên trục`,
            formula: String.raw`B(x) = \frac{\mu_0 I R^2}{2\left(R^2 + x^2\right)^{3/2}}`,
            condition: String.raw`Vectơ $\vec{B}$ nằm dọc trục vòng dây, chiều xác định bằng quy tắc nắm tay phải theo chiều dòng điện $I$.`,
          },
          {
            label: String.raw`Chồng chất hai vòng đồng trục cách nhau đoạn $d$`,
            formula: String.raw`B_M = B_1 + B_2 \quad (\text{same sense}), \qquad B_M = |B_2 - B_1| \quad (\text{opposite sense})`,
            condition: String.raw`Khi điểm $M$ nằm phía ngoài vòng 2 (không nằm giữa $O_1, O_2$) thì khoảng cách tới tâm $O_1$ là $x_1 = d + x_2$.`,
          },
        ],
        quickMethod: String.raw`Vẽ trục đồng tâm xác định chính xác $x_1, x_2$ từ từng tâm đến điểm $M$ $\to$ đổi $R_i, x_i$ sang mét để tính $B_1, B_2$ $\to$ dựa vào hai dòng cùng chiều hay ngược chiều để cộng hoặc trừ.`,
        pitfall: String.raw`Quên cộng khoảng cách $d = O_1 O_2$ vào $x_2$ khi tính $x_1$, hoặc bấm nhầm số mũ ở mẫu số thành $1/2$ thay vì $3/2$.`,
      },
      {
        id: 'prep-phy00002-synth2-i2',
        questionRefs: 'Câu 1 (1.2)',
        topicTitle: 'Tích phân lực Ampère lên đoạn dây vuông góc đồng phẳng với dây thẳng dài',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Vi phân lực và tích phân lực từ trong từ trường không đều',
            formula: String.raw`dF = I_2 B_1(r)\,dr = \frac{\mu_0 I_1 I_2}{2\pi r}\,dr \implies F = \int_{d}^{d+\ell} \frac{\mu_0 I_1 I_2}{2\pi r}\,dr = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\frac{d + \ell}{d}\right)`,
            condition: String.raw`Đoạn dây $I_2$ dài $\ell$ đặt đồng phẳng và vuông góc dây dài $I_1$, đầu gần cách $I_1$ khoảng $d$; mọi $d\vec{F}$ cùng chiều song song dây $I_1$.`,
          },
        ],
        quickMethod: String.raw`Tìm chiều $\vec{B}_1$ ($\odot/\otimes$) ở phía đặt đoạn dây $I_2$ $\to$ dùng quy tắc bàn tay trái cho $d\vec{F} = I_2(d\vec{s}\times\vec{B}_1)$ thấy các lực vi phân cùng phương song song $I_1$ $\to$ tích phân từ $r = d$ đến $r = d + \ell$.`,
        pitfall: String.raw`Lấy nhầm giá trị $B_1$ tại trung điểm hay đầu gần rồi nhân $I_2 \ell$ thay vì tích phân logarit tự nhiên $\ln\!\left(\frac{d+\ell}{d}\right)$.`,
      },
      {
        id: 'prep-phy00002-synth2-i3',
        questionRefs: 'Câu 2 (2.1–2.2)',
        topicTitle: 'Từ trường biến thiên điều hòa & Solenoid xả năng lượng từ trường',
        relatedTopicId: 'PHY00002-c4-t4',
        coreFormulas: [
          {
            label: String.raw`Từ thông qua cuộn $N$ vòng nghiêng góc $\alpha$ và định luật Faraday`,
            formula: String.raw`\Phi_m(t) = N B(t) S \cos\alpha, \qquad \varepsilon_c(t) = -\frac{d\Phi_m}{dt}, \qquad I_{c,\max} = \frac{\varepsilon_{c,\max}}{R}`,
            condition: String.raw`$\alpha = \angle(\vec{B}, \vec{n})$ là góc hợp với **pháp vectơ** khung; bấm $\sin(\omega t), \cos(\omega t)$ ở chế độ **RAD**.`,
          },
          {
            label: 'Độ tự cảm solenoid, xả dòng và phân biệt hai đại lượng năng lượng',
            formula: String.raw`L = \mu_0 \frac{N^2 S}{\ell}, \qquad \tau_L = \frac{L}{R}, \qquad W_m(t) = W_0 e^{-2t/\tau_L}, \qquad \Delta W = W_0 - W_m(t) = W_0\left(1 - e^{-2t/\tau_L}\right)`,
            condition: String.raw`$W_0 = \frac{1}{2}L I_0^2$; $W_m(t) = \frac{1}{2}Li(t)^2$ là năng lượng **còn lại** trong ống dây lúc $t$, còn $\Delta W$ là năng lượng **đã tỏa nhiệt** trên $R$ trong $[0;\; t]$.`,
          },
        ],
        quickMethod: String.raw`Câu 2.1: kiểm tra góc cho so với pháp vectơ hay mặt phẳng khung, đạo hàm $\Phi_m(t)$ rồi thế $t$ ở chế độ RAD. Câu 2.2: đổi $S$ từ $\text{cm}^2 \to 10^{-4}\ \text{m}^2$, tính $L, \tau_L, W_0$, rồi tách bạch $W_m(t)$ và $\Delta W$.`,
        pitfall: String.raw`Đổi nhầm $1\ \text{cm}^2 = 10^{-2}\ \text{m}^2$ (đúng là $10^{-4}\ \text{m}^2$), bấm chế độ DEG cho $\omega t$, hoặc quên hệ số $2$ trong số mũ $e^{-2t/\tau_L}$ của năng lượng.`,
      },
      {
        id: 'prep-phy00002-synth2-i4',
        questionRefs: 'Câu 3 (3.1–3.2)',
        topicTitle: 'Giao thoa trên nêm không khí và hệ vân tròn Newton',
        relatedTopicId: 'PHY00002-c5-t4',
        coreFormulas: [
          {
            label: String.raw`Khoảng vân trên nêm không khí và nêm chất lỏng ($n < n_{\text{glass}}$)`,
            formula: String.raw`i = \frac{\lambda}{2\alpha}, \qquad i' = \frac{\lambda}{2n\alpha} = \frac{i}{n}, \qquad L_N = (N - 1)i`,
            condition: String.raw`Góc nêm $\alpha$ nhỏ tính bằng $\text{rad}$; $N$ vân tối liên tiếp chứa đúng $(N - 1)$ khoảng vân.`,
          },
          {
            label: String.raw`Bán kính vân tròn Newton (tâm $k = 0$ tối) và khi đổ chất lỏng`,
            formula: String.raw`r_{\text{dark},k} = \sqrt{k R \lambda}, \qquad r_{\text{bright},m} = \sqrt{\left(m - \frac{1}{2}\right) R \lambda}, \qquad r' = \frac{r}{\sqrt{n}}`,
            condition: String.raw`Theo quy ước bài giảng HCMUS: vân tối thứ $k$ ($k = 1, 2, \dots$) dùng $k$; vân sáng thứ $m$ ($m = 1, 2, \dots$) ứng với $k = m - 1$ trong $(k + \frac{1}{2})$.`,
          },
        ],
        quickMethod: String.raw`Phần nêm: tìm $i = L_N / (N - 1) \to \alpha = \lambda/(2i) \to i' = i/n$. Phần Newton: tách rõ chỉ số vân tối thứ $k$ ($k R\lambda$) và vân sáng thứ $m$ ($(m - 0.5)R\lambda$), khi đổ chất lỏng chiết suất $n$ chia bán kính cho $\sqrt{n}$.`,
        pitfall: String.raw`Chia cho $N$ thay vì $(N - 1)$ với $N$ vân liên tiếp, hoặc thay $m + 0.5$ thay vì $m - 0.5$ khi tính bán kính vân sáng thứ $m$ của hệ vân tròn Newton.`,
      },
      {
        id: 'prep-phy00002-synth2-i5',
        questionRefs: 'Câu 4 (4.1)',
        topicTitle: 'Nhận dạng bậc vân và đếm vân nhiễu xạ một khe trong đoạn màn đối xứng',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Bước vân góc nhỏ và điều kiện cực tiểu / cực đại phụ',
            formula: String.raw`\delta = \frac{\lambda D}{a}, \qquad y_{\min,k} = k\delta \quad (|k| \ge 1), \qquad y_{\max,m} \approx \left(m + \frac{1}{2}\right)\delta \quad (|m| \ge 1)`,
            condition: String.raw`Áp dụng khi $y \ll D$; vị trí $y = 0$ là cực đại trung tâm (rộng $2\delta$).`,
          },
        ],
        quickMethod: String.raw`Tính bước vân chuẩn $\delta = \lambda D/a$ $\to$ muốn nhận dạng điểm $M$ hãy tính $y_M/\delta$ (nguyên $\implies$ cực tiểu bậc $|k|$; bán nguyên $m + 0.5$ với $m \ge 1 \implies$ cực đại phụ bậc $m$) $\to$ đếm vân trong $[-y_0;\; +y_0]$ bằng hai bất đẳng thức $|k|\delta \le y_0$ và $(m + 0.5)\delta \le y_0$.`,
        pitfall: String.raw`Đếm lố cực đại phụ ngoài biên khi $(m + 0.5)\delta > y_0$ dù cực tiểu $m\delta \le y_0$, hoặc quên cộng cực đại trung tâm $y = 0$.`,
      },
      {
        id: 'prep-phy00002-synth2-i6',
        questionRefs: 'Câu 4 (4.2)',
        topicTitle: 'Nhiễu xạ Fresnel qua lỗ tròn (Phương pháp đới cầu Fresnel)',
        relatedTopicId: 'PHY00002-c6-t2',
        coreFormulas: [
          {
            label: String.raw`Số đới cầu Fresnel chứa trong lỗ tròn bán kính $r$ với nguồn điểm`,
            formula: String.raw`k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right) \iff r_k = \sqrt{k\lambda\frac{ab}{a + b}}`,
            condition: String.raw`$r = d/2$ là **bán kính** lỗ tròn; $a$ là khoảng cách nguồn–lỗ, $b$ là khoảng cách lỗ–màn.`,
          },
        ],
        quickMethod: String.raw`Đổi đường kính $d$ thành bán kính $r = d/2$ và quy về mét $\to$ tính $k$ để kết luận tâm sáng ($k$ **lẻ**) hay tâm tối ($k$ **chẵn**) $\to$ cố định $a, r, \lambda$ và thay giá trị $k$ yêu cầu để giải ngược $1/b$.`,
        pitfall: String.raw`Thay nhầm **đường kính** $d$ vào vị trí **bán kính** $r$ trong $r^2$, khiến số đới cầu Fresnel bị phóng đại sai gấp $4$ lần.`,
      },
    ],
    examChecklist: [
      String.raw`Mang theo 02 tờ A4 viết tay có đủ công thức tích phân lực từ, mạch $RL$ xả năng lượng, quy ước chỉ số vân Newton và công thức đới cầu Fresnel.`,
      String.raw`Đổi đơn vị cẩn trọng: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $r = d/2$ cho lỗ tròn, $1\ \mu\text{m} = 10^{-6}\ \text{m}$, $1\ \text{nm} = 10^{-9}\ \text{m}$.`,
      String.raw`Chuyển máy tính sang chế độ **RAD** trước khi bấm $\sin(\omega t), \cos(\omega t)$ ở câu từ trường điều hòa.`,
      String.raw`Phân biệt rõ đề hỏi năng lượng từ trường **còn lại** $W_m(t)$ hay năng lượng **đã tỏa nhiệt** $\Delta W = W_0 - W_m(t)$.`,
    ],
  },

  // =========================================================================
  // 3. ĐỀ THI THẬT HK2 2025–2026 · CA 2 (mock-PHY00002-2025-2026-hk2-c2)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2025-2026-hk2-c2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề thi thật chuẩn 4 câu Ch.3–6: hai dây song song ngược chiều tác dụng lực lên dây thứ ba và đo khối lượng hạt bằng lực Lorentz, tự cảm khi dòng giảm đều, Young kết hợp màng chống phản xạ thấu kính, và đếm vân khe hẹp trên đoạn màn đối xứng.`,
    items: [
      {
        id: 'prep-phy00002-2526hk2c2-i1',
        questionRefs: 'Câu 1 (1.1)',
        topicTitle: 'Cảm ứng từ tổng hợp của hai dây song song & lực Ampère lên dây thứ ba',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ dây thẳng dài vô hạn & Lực từ lên đoạn dây song song',
            formula: String.raw`B_i = \frac{\mu_0 I_i}{2\pi r_i}, \qquad \vec{F} = I_0 (\vec{\ell} \times \vec{B}_O) \implies F = I_0 \ell B_O`,
            condition: String.raw`Tại điểm nằm trên đường nối hai dây song song ngược chiều (trong khoảng giữa), $\vec{B}_1$ và $\vec{B}_2$ **cùng chiều** ($\odot$ hoặc $\otimes$) nên $B_O = B_1 + B_2$.`,
          },
        ],
        quickMethod: String.raw`Xác định khoảng cách từ mỗi dây đến trung điểm $O$ ($r_1 = r_2 = AB/2$) $\to$ dùng quy tắc nắm tay phải tìm chiều $\vec{B}_1, \vec{B}_2$ tại $O$ rồi cộng vectơ $\to$ tính $F = I_0 \ell B_O$ và kiểm tra chéo chiều lực bằng quy tắc "cùng chiều hút, ngược chiều đẩy".`,
        pitfall: String.raw`Thay khoảng cách toàn phần $AB$ thay vì $r = AB/2$ tại trung điểm $O$, hoặc trừ nhầm hai cảm ứng từ khi hai dòng ngược chiều đặt hai phía của $O$.`,
      },
      {
        id: 'prep-phy00002-2526hk2c2-i2',
        questionRefs: 'Câu 1 (1.2)',
        topicTitle: 'Lực Lorentz và xác định khối lượng hạt từ bán kính quỹ đạo tròn',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Lực Lorentz và phương trình lực hướng tâm rút khối lượng $m$`,
            formula: String.raw`F_L = |q| v B, \qquad |q| v B = \frac{m v^2}{R} \implies m = \frac{|q| B R}{v}`,
            condition: String.raw`Áp dụng khi $\vec{v} \perp \vec{B}$; nhớ đổi bán kính quỹ đạo $R$ từ $\text{cm}$ sang $\text{m}$.`,
          },
        ],
        quickMethod: String.raw`Tính độ lớn $F_L = |q|vB$ $\to$ dùng $\vec{F}_L = q(\vec{v}\times\vec{B})$ xác định hướng lực lệch ngay khi hạt vào từ trường để suy ra chiều quay (cùng hay ngược chiều kim đồng hồ) $\to$ rút $m = |q|BR/v$.`,
        pitfall: String.raw`Quên đổi bán kính $R$ từ $\text{cm}$ sang $\text{m}$ khi tính khối lượng $m$, hoặc bỏ sót yêu cầu nêu chiều chuyển động tròn của hạt.`,
      },
      {
        id: 'prep-phy00002-2526hk2c2-i3',
        questionRefs: 'Câu 2',
        topicTitle: 'Suất điện động tự cảm khi dòng biến thiên đều và năng lượng từ trường',
        relatedTopicId: 'PHY00002-c4-t2',
        coreFormulas: [
          {
            label: 'Suất điện động tự cảm, dòng cảm ứng và năng lượng từ trường ban đầu',
            formula: String.raw`|\varepsilon_{\text{tc}}| = L\left|\frac{\Delta I}{\Delta t}\right|, \qquad I_c = \frac{|\varepsilon_{\text{tc}}|}{R}, \qquad W_m = \frac{1}{2} L I_0^2`,
            condition: String.raw`Khi dòng điện giảm đều theo thời gian, tốc độ biến thiên $\Delta I / \Delta t$ là hằng số; đổi $L$ từ $\text{mH}$ sang $\text{H}$ ($1\ \text{mH} = 10^{-3}\ \text{H}$).`,
          },
        ],
        quickMethod: String.raw`Đổi $L$ sang $\text{H}$ $\to$ tính tốc độ biến thiên $|\Delta I / \Delta t|$ từ giá trị đầu $I_0$ về $0$ trong $\Delta t$ $\to$ suy ra $|\varepsilon_{\text{tc}}|$, chia cho $R$ ra $I_c$ $\to$ tính $W_m = \frac{1}{2}LI_0^2$.`,
        pitfall: String.raw`Quên đổi tiền tố $\text{mH} \to 10^{-3}\ \text{H}$ làm cả $|\varepsilon_{\text{tc}}|$, $I_c$ lẫn $W_m$ sai lệch đúng $1000$ lần.`,
      },
      {
        id: 'prep-phy00002-2526hk2c2-i4',
        questionRefs: 'Câu 3',
        topicTitle: 'Giao thoa Young tìm bước sóng và lớp màng chống phản xạ trên thấu kính',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Vị trí vân sáng bậc 1 trong thí nghiệm Young',
            formula: String.raw`y_1 = i = \frac{\lambda D}{\ell} \implies \lambda = \frac{y_1 \ell}{D}`,
            condition: String.raw`Đổi $y_1, \ell$ từ $\text{mm}$ sang $\text{m}$ để thu được $\lambda$ tính bằng $\text{m}$ (rồi quy đổi $\text{nm}$).`,
          },
          {
            label: String.raw`Màng chống phản xạ ($n_0 < n < n'$, chiếu thẳng góc)`,
            formula: String.raw`\Delta L = 2 n d = \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4n}`,
            condition: String.raw`Do cả hai phản xạ đều gặp môi trường chiết suất lớn hơn, hai bước nhảy pha $\pi$ triệt tiêu nhau nên $\Delta L = 2nd$.`,
          },
        ],
        quickMethod: String.raw`Dùng dữ kiện vân sáng bậc 1 rút bước sóng $\lambda$ $\to$ kiểm tra thứ tự chiết suất $n_0 < n < n'$ để khẳng định $\Delta L = 2nd$ $\to$ áp dụng điều kiện cực tiểu phản xạ với $k = 0$ tìm $d_{\min} = \lambda/(4n)$.`,
        pitfall: String.raw`Áp nhầm $\Delta L = 2nd - \lambda/2$ dẫn tới công thức cực tiểu $d_{\min} = \lambda/(2n)$, sai gấp đôi bề dày tối thiểu.`,
      },
      {
        id: 'prep-phy00002-2526hk2c2-i5',
        questionRefs: 'Câu 4',
        topicTitle: 'Nhiễu xạ một khe hẹp và đếm vân trong vùng quan sát đối xứng trên màn',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: String.raw`Bề rộng cực đại trung tâm và bề rộng cực đại phụ bậc $k$`,
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a} \implies a = \frac{2\lambda D}{\Delta y_0}, \qquad \Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}`,
            condition: String.raw`Mọi cực đại phụ bậc $k \ge 1$ đều có bề rộng bằng đúng một nửa bề rộng cực đại trung tâm (góc nhỏ).`,
          },
          {
            label: String.raw`Đếm cực tiểu và cực đại trong đoạn đối xứng $[-y_{\max};\; +y_{\max}]$`,
            formula: String.raw`M = \frac{y_{\max}}{\Delta y_k}: \qquad |k| \le M \implies N_{\min} = 2k_{\max}, \qquad m + \frac{1}{2} \le M \implies N_{\max} = 1 + 2m_{\max}`,
            condition: String.raw`Kiểm tra phần thập phân của $M$ so với $0.5$ để không sót hay thừa cực đại phụ sát biên vùng quan sát.`,
          },
        ],
        quickMethod: String.raw`Rút bề rộng khe $a$ từ $\Delta y_0 = 2\lambda D/a$ $\to$ suy ngay $\Delta y_2 = \Delta y_0 / 2$ $\to$ lập tỉ số $M = y_{\max}/\Delta y_2$ rồi kiểm tra đồng thời $|k| \le M$ và $m + 0.5 \le M$.`,
        pitfall: String.raw`Quên hệ số $2$ trong $\Delta y_0 = 2\lambda D/a$, hoặc không kiểm tra cả hai nhánh phần thập phân của $M$ so với $0.5$ ($< 0.5 \implies m_{\max} = k_{\max} - 1$; $\ge 0.5 \implies m_{\max} = k_{\max}$).`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị 02 tờ giấy A4 viết tay (công thức Ch.3–6) và máy tính cầm tay; kiểm tra đổi $\text{cm}, \text{mm}, \text{mH}, \text{nm}$ về hệ SI.`,
      String.raw`Câu 1: vẽ rõ hướng $\odot/\otimes$ của $\vec{B}_1, \vec{B}_2$, chiều hợp lực $\vec{F}$ và chiều chuyển động tròn của hạt mang điện.`,
      String.raw`Câu 3: kiểm tra thứ tự chiết suất $n_0, n, n'$ trước khi chọn $\Delta L = 2nd$ hay $2nd - \lambda/2$.`,
      String.raw`Câu 4: nhớ $\Delta y_0 = 2\Delta y_k$ và kiểm tra kỹ cực đại phụ cuối cùng có nằm trong $[-y_{\max};\; +y_{\max}]$ hay không.`,
    ],
  },

  // =========================================================================
  // 4. ĐỀ THI THẬT HK2 2025–2026 · CA 1 (mock-PHY00002-2025-2026-hk2-c1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2025-2026-hk2-c1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 4 câu tự luận chuẩn HCMUS: hai dây song song ngược chiều tại điểm bất kỳ kèm hạt $\alpha$ trong từ trường đều, mạch $RL$ đóng khóa tại $t = \tau_L$, số vân liên tiếp khe Young kết hợp lớp phủ chống phản xạ pin Mặt Trời, và đếm vân khe hẹp trong miền góc đối xứng.`,
    items: [
      {
        id: 'prep-phy00002-2526hk2c1-i1',
        questionRefs: 'Câu 1 (1.1)',
        topicTitle: 'Từ trường tại điểm lệch tâm giữa hai dây song song và hợp lực từ',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ tổng hợp giữa hai dây song song ngược chiều',
            formula: String.raw`B_1 = \frac{\mu_0 I_1}{2\pi r_1}, \qquad B_2 = \frac{\mu_0 I_2}{2\pi r_2}, \qquad B_M = B_1 + B_2`,
            condition: String.raw`Với hai dây ngược chiều, ở mọi điểm nằm trong dải không gian giữa hai dây, $\vec{B}_1$ và $\vec{B}_2$ cùng chiều ($\otimes$ hoặc $\odot$).`,
          },
          {
            label: String.raw`Hợp lực từ lên đoạn dây song song đặt qua $M$`,
            formula: String.raw`F = I_3 \ell B_M`,
            condition: String.raw`Chiều lực $\vec{F}$ xác định theo bàn tay trái với $\vec{B}_M$, hoặc kiểm tra chéo: dây cùng chiều hút, dây ngược chiều đẩy.`,
          },
        ],
        quickMethod: String.raw`Tính riêng $B_1, B_2$ bằng khoảng cách $r_1, r_2$ tương ứng (đổi sang mét) $\to$ xác định chiều từng vectơ bằng nắm tay phải để cộng tổng $B_M$ $\to$ tính $F = I_3\ell B_M$ và nêu rõ hướng sang trái/phải.`,
        pitfall: String.raw`Trừ nhầm $|B_1 - B_2|$ do tưởng hai dòng ngược chiều luôn sinh từ trường ngược chiều ở vùng giữa hai dây.`,
      },
      {
        id: 'prep-phy00002-2526hk2c1-i2',
        questionRefs: 'Câu 1 (1.2)',
        topicTitle: 'Lực Lorentz, bán kính quỹ đạo và tần số chuyển động tròn của hạt mang điện',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Lực Lorentz, bán kính quỹ đạo $R$ và tần số $f$`,
            formula: String.raw`F_L = |q| v B, \qquad R = \frac{mv}{|q|B}, \qquad f = \frac{|q|B}{2\pi m}`,
            condition: String.raw`Áp dụng khi $\vec{v} \perp \vec{B}$; đơn vị chuẩn SI cho $R$ là $\text{m}$ và $f$ là $\text{Hz}$.`,
          },
        ],
        quickMethod: String.raw`Tính độ lớn $F_L = |q|vB$ $\to$ dùng tích có hướng $q(\vec{v}\times\vec{B})$ (chú ý $\vec{B}$ là $\odot$ hay $\otimes$ và dấu của $q$) xác định chiều lực $\to$ thế số tính $R$ và tần số cyclotron $f$.`,
        pitfall: String.raw`Nhìn nhầm ký hiệu $\odot$ (hướng ra) thành $\otimes$ (hướng vào) làm ngược chiều lực Lorentz, hoặc quên thừa số $2\pi$ ở mẫu của $f$.`,
      },
      {
        id: 'prep-phy00002-2526hk2c1-i3',
        questionRefs: 'Câu 2',
        topicTitle: 'Mạch RL khi đóng khóa K tại thời điểm bằng hằng số thời gian',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: String.raw`Hằng số thời gian, dòng cực đại và dòng điện khi đóng khóa $K$`,
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad I_0 = \frac{\varepsilon}{R}, \qquad i(t) = I_0\left(1 - e^{-t/\tau_L}\right)`,
            condition: String.raw`Tại đúng mốc $t = \tau_L$: $i(\tau_L) = I_0(1 - e^{-1}) \approx 0.632\,I_0$.`,
          },
          {
            label: 'Năng lượng từ trường tức thời trong cuộn cảm',
            formula: String.raw`W_m(t) = \frac{1}{2} L i(t)^2`,
            condition: String.raw`Đổi $L$ từ $\text{mH}$ sang $\text{H}$ trước khi tính $\tau_L$ và $W_m$.`,
          },
        ],
        quickMethod: String.raw`Tính $\tau_L = L/R$ và $I_0 = \varepsilon/R$ $\to$ thế $t/\tau_L = 1$ vào hàm đóng mạch $I_0(1 - e^{-1})$ $\to$ giữ đủ chữ số trung gian của $i(\tau_L)$ rồi thế vào $W_m = \frac{1}{2}Li^2$.`,
        pitfall: String.raw`Dùng nhầm công thức ngắt khóa $i(t) = I_0 e^{-t/\tau_L}$ thay vì công thức đóng khóa $I_0(1 - e^{-t/\tau_L})$.`,
      },
      {
        id: 'prep-phy00002-2526hk2c1-i4',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Khoảng cách $N$ vân liên tiếp khe Young & lớp chống phản xạ pin Mặt Trời`,
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Độ dài đoạn chứa $N$ vân cùng loại liên tiếp trong giao thoa Young`,
            formula: String.raw`L = (N_1 - 1)i_1 = (N_2 - 1)i_2 \implies (N_1 - 1)\lambda_1 = (N_2 - 1)\lambda_2`,
            condition: String.raw`Đúng cho cả $N$ vân sáng liên tiếp lẫn $N$ vân tối liên tiếp vì khoảng vân đều bằng $i = \lambda D / a$.`,
          },
          {
            label: String.raw`Bề dày tối thiểu lớp phủ chống phản xạ ($n_0 < n < n_p$)`,
            formula: String.raw`\Delta L = 2nt = \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} t_{\min} = \frac{\lambda}{4n}`,
            condition: String.raw`Kiểm tra $1 < n < n_p$ để xác nhận cả hai mặt phản xạ đều đổi pha $\pi$, nên cực tiểu ứng với $(k + \frac{1}{2})\lambda$.`,
          },
        ],
        quickMethod: String.raw`Đếm số khoảng vân $(N_1 - 1)$ và $(N_2 - 1)$ để lập tỉ số rút nhanh $\lambda_2$ mà không cần biết $D$ và $a$ $\to$ so sánh chiết suất $1 < n < n_p$ $\to$ tính $t_{\min} = \lambda_2/(4n)$.`,
        pitfall: String.raw`Lập nhầm $N_1 \lambda_1 = N_2 \lambda_2$ thay vì $(N_1 - 1)\lambda_1 = (N_2 - 1)\lambda_2$ khi đề cho khoảng cách giữa $N$ vân liên tiếp.`,
      },
      {
        id: 'prep-phy00002-2526hk2c1-i5',
        questionRefs: 'Câu 4',
        topicTitle: 'Nhiễu xạ một khe hẹp và đếm vân trong miền góc đối xứng',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: String.raw`Bề rộng khe $a$ và bề rộng cực đại bậc $k \ge 1$`,
            formula: String.raw`a = \frac{2\lambda D}{\Delta y_0}, \qquad \Delta y_k = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}`,
            condition: String.raw`Áp dụng xấp xỉ góc nhỏ cho các cực đại gần tâm màn.`,
          },
          {
            label: String.raw`Đếm cực tiểu và cực đại trong miền góc $[-\theta_0;\; +\theta_0]$`,
            formula: String.raw`M = \frac{a\sin\theta_0}{\lambda}: \qquad |k| \le M \implies N_{\min} = 2k_{\max}, \qquad m + \frac{1}{2} \le M \implies N_{\max} = 1 + 2m_{\max}`,
            condition: String.raw`Phải dùng chính xác $\sin\theta_0$ (không xấp xỉ $\theta_0$); luôn kiểm tra phần thập phân của $M$ so với $0.5$.`,
          },
        ],
        quickMethod: String.raw`Từ $\Delta y_0$ rút $a$ và $\Delta y_2 = \Delta y_0/2$ $\to$ tính $M = \frac{a\sin\theta_0}{\lambda}$ $\to$ so sánh phần thập phân của $M$ với $0.5$: nếu $< 0.5$ thì $m_{\max} = k_{\max} - 1$, nếu $\ge 0.5$ thì $m_{\max} = k_{\max}$.`,
        pitfall: String.raw`Suy luận máy móc $N_{\max} = 2k_{\max} + 1$ từ bậc cực tiểu $k_{\max}$ mà quên kiểm tra $k_{\max} + 0.5$ có nhỏ hơn hay lớn hơn $M$.`,
      },
    ],
    examChecklist: [
      String.raw`Sẵn sàng 02 tờ A4 viết tay và kiểm tra đơn vị hệ SI: $\text{cm} \to 10^{-2}\ \text{m}$, $\text{mm} \to 10^{-3}\ \text{m}$, $\mu\text{m} \to 10^{-6}\ \text{m}$, $\text{mH} \to 10^{-3}\ \text{H}$.`,
      String.raw`Câu 1: xác nhận đúng hướng $\odot/\otimes$ ở cả 1.1 và 1.2 trước khi cộng vectơ hay áp dụng quy tắc bàn tay trái.`,
      String.raw`Câu 2 & 3: phân biệt đóng khóa $(1 - e^{-t/\tau})$ vs ngắt khóa $e^{-t/\tau}$; kiểm tra $N - 1$ khoảng vân và thứ tự chiết suất $1 < n < n_p$.`,
      String.raw`Câu 4: chuyển máy tính sang chế độ **DEG** khi bấm $\sin\theta_0$ với góc độ, và so sánh phần thập phân của $M$ với $0.5$.`,
    ],
  },

  // =========================================================================
  // 5. ĐỀ THI THẬT HK1 2025–2026 (mock-PHY00002-2025-2026-hk1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2025-2026-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 4 câu tự luận kinh điển Ch.3–6: electron quay tròn trong từ trường đều và dây dẫn uốn bán nguyệt, vòng/cuộn dây trong từ trường giảm đều theo định luật Faraday–Lenz, đếm vân giao thoa Young có tính biên khi đổi bước sóng, và xác định màu sắc ánh sáng qua khe đơn.`,
    items: [
      {
        id: 'prep-phy00002-2526hk1-i1',
        questionRefs: 'Câu 1 (1.1)',
        topicTitle: 'Quỹ đạo tròn, chu kỳ quay và số vòng quay của electron trong từ trường đều',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Bán kính quỹ đạo, chu kỳ và số vòng quay trong thời gian $t$`,
            formula: String.raw`R = \frac{m_e v}{|q_e| B}, \qquad T = \frac{2\pi m_e}{|q_e| B}, \qquad N = \frac{t}{T}`,
            condition: String.raw`Dùng trị tuyệt đối $|q_e| = 1.6 \times 10^{-19}\ \text{C}$ cho độ lớn bán kính và chu kỳ; kiểm tra $T$ không phụ thuộc $v$.`,
          },
        ],
        quickMethod: String.raw`Áp dụng lực hướng tâm $|q_e|vB = m_e v^2/R$ để rút $R$ và $T = 2\pi R/v$ $\to$ chia khoảng thời gian khảo sát $t$ cho chu kỳ $T$ để tìm số vòng quay $N$.`,
        pitfall: String.raw`Để dấu âm của $q_e$ làm ra bán kính/chu kỳ âm, hoặc tính nhầm $N = T/t$ thay vì $t/T$.`,
      },
      {
        id: 'prep-phy00002-2526hk1-i2',
        questionRefs: 'Câu 1 (1.2)',
        topicTitle: 'Cảm ứng từ tại tâm dây dẫn uốn bán nguyệt có hai nhánh thẳng xuyên tâm',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Đóng góp của hai nhánh xuyên tâm và nửa vòng tròn bán kính $R$`,
            formula: String.raw`B_1 = B_3 = 0, \qquad B_P = \frac{1}{2}\frac{\mu_0 I}{2R} = \frac{\mu_0 I}{4R}`,
            condition: String.raw`Hai nhánh thẳng nằm trên đường thẳng đi qua tâm $P$ không sinh từ trường tại $P$; đổi $R$ sang mét.`,
          },
        ],
        quickMethod: String.raw`Lập luận rõ hai nhánh thẳng kéo dài qua $P$ cho $\vec{B}_1 = \vec{B}_3 = \vec{0}$ $\to$ tính $B_P = \frac{\mu_0 I}{4R}$ cho cung nửa đường tròn $\to$ khum 4 ngón tay phải theo chiều dòng trên cung để suy ra $\otimes$ hay $\odot$.`,
        pitfall: String.raw`Quên chia đôi công thức vòng tròn kín $\frac{\mu_0 I}{2R}$ cho nửa đường tròn, hoặc quên nêu phương và chiều của $\vec{B}_P$.`,
      },
      {
        id: 'prep-phy00002-2526hk1-i3',
        questionRefs: 'Câu 2',
        topicTitle: 'Định luật Faraday–Lenz cho vòng dây và cuộn dây trong từ trường giảm đều',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: String.raw`Suất điện động cảm ứng và dòng điện cảm ứng cho $1$ vòng và $N$ vòng`,
            formula: String.raw`\Phi_m = N B S, \qquad \varepsilon_c = -N S \frac{dB}{dt}, \qquad I_c = \frac{|\varepsilon_c|}{R}`,
            condition: String.raw`Diện tích hình tròn $S = \pi a^2$; đổi tốc độ biến thiên từ $\text{mT/s}$ sang $\text{T/s}$ ($10^{-3}\ \text{T/s}$).`,
          },
        ],
        quickMethod: String.raw`Tính $S = \pi a^2$ $\to$ tính $|\varepsilon_c|$ cho 1 vòng và chia $R$ tìm $I_c$ $\to$ xét từ thông $\Phi_m$ đang tăng hay giảm rồi áp dụng định luật Lenz ("tăng chống, giảm bù") kết hợp quy tắc nắm tay phải tìm chiều $I_c$ $\to$ nhân thêm $N$ cho cuộn dây cùng bán kính.`,
        pitfall: String.raw`Quên đổi $\text{mT/s}$ sang $\text{T/s}$ và $a$ từ $\text{cm}$ sang $\text{m}$, hoặc xác định sai chiều dòng cảm ứng theo định luật Lenz khi $\Phi_m$ biến thiên.`,
      },
      {
        id: 'prep-phy00002-2526hk1-i4',
        questionRefs: 'Câu 3',
        topicTitle: 'Đếm số vân sáng và vân tối Young trong vùng màn đối xứng khi đổi bước sóng',
        relatedTopicId: 'PHY00002-c5-t2',
        coreFormulas: [
          {
            label: String.raw`Khoảng vân và điều kiện đếm vân trên đoạn $[-L/2;\; +L/2]$ (tính cả biên)`,
            formula: String.raw`i = \frac{\lambda D}{a}, \qquad |k| \le \frac{L}{2i} \implies N_s = 2k_{\max} + 1, \qquad \left|k + \frac{1}{2}\right| \le \frac{L}{2i} \implies N_t = 2m_{\max}`,
            condition: String.raw`Với $m_{\max} = \left\lfloor \frac{L}{2i} + \frac{1}{2} \right\rfloor$ (khi tính cả hai biên); ở ý (c) tính lại khoảng vân $i'$ rồi tự so sánh số vân sáng và vân tối.`,
          },
        ],
        quickMethod: String.raw`Tính khoảng vân $i$ (cùng đơn vị $\text{mm}$ với $L/2$) $\to$ xét tỉ số $\frac{L}{2i}$ (chú ý khi đúng bằng số nguyên và đề quy ước tính cả biên $\le$) $\to$ lặp lại cho bước sóng mới $\lambda'$ rồi rút ra nhận xét định tính.`,
        pitfall: String.raw`Bỏ sót hai vân sáng nằm đúng tại hai mép biên $\pm L/2$ khi $\frac{L}{2i}$ là số nguyên, hoặc quên đổi $L$ từ $\text{cm}$ sang $\text{mm}$ cho khớp đơn vị của $i$.`,
      },
      {
        id: 'prep-phy00002-2526hk1-i5',
        questionRefs: 'Câu 4',
        topicTitle: 'Xác định bước sóng và màu ánh sáng từ nhiễu xạ qua một khe hẹp',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Khoảng cách giữa hai cực tiểu bậc nhất (bề rộng cực đại trung tâm)',
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a} \implies \lambda = \frac{\Delta y_0\,a}{2D}`,
            condition: String.raw`Đổi $\Delta y_0, a$ sang mét để tính $\lambda$ rồi quy về $\text{nm}$; đối chiếu bảng phổ nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
          },
        ],
        quickMethod: String.raw`Nhận diện ngay khoảng cách giữa hai cực tiểu bậc 1 hai bên tâm chính là $\Delta y_0 = 2|y_1| = 2\lambda D/a$ $\to$ rút $\lambda$ theo $\text{nm}$ $\to$ tra dải màu chuẩn (tím $380$–$440$, lam $450$–$510$, lục $510$–$570$, vàng $570$–$600$, cam $600$–$640$, đỏ $640$–$760\ \text{nm}$).`,
        pitfall: String.raw`Quên chia $2$ khi rút $\lambda$ từ khoảng cách giữa hai cực tiểu bậc $1$, khiến bước sóng tăng gấp đôi và rơi ra ngoài vùng ánh sáng nhìn thấy.`,
      },
    ],
    examChecklist: [
      String.raw`Mang theo 02 tờ giấy A4 viết tay (nên chép sẵn bảng dải màu phổ khả kiến $380$–$760\ \text{nm}$ và các hằng số $m_e, e, \mu_0$).`,
      String.raw`Đổi chuẩn đơn vị ở Câu 1 & Câu 2: $\text{cm} \to 10^{-2}\ \text{m}$, $\text{mT/s} \to 10^{-3}\ \text{T/s}$.`,
      String.raw`Câu 3: đọc kỹ quy ước tính cả vân tại biên vùng quan sát ($\le$) và nhớ viết câu nhận xét so sánh tăng/giảm số vân ở ý (c).`,
      String.raw`Câu 4: kiểm tra lại kết quả $\lambda$ phải nằm trong khoảng $[380;\; 760]\ \text{nm}$ trước khi kết luận màu ánh sáng.`,
    ],
  },

  // =========================================================================
  // 6. ĐỀ THI THẬT HK2 2024–2025 · CA 3 (mock-PHY00002-2024-2025-hk2-c3)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2024-2025-hk2-c3',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 4 câu tự luận bám sát trọng tâm Ch.3–6: hai nửa vòng tròn đồng tâm kèm lực Lorentz, cuộn dây chữ nhật trong từ trường hàm cos, khe Young nối tiếp bản mỏng đặt trong không khí, và nhiễu xạ một khe đếm cực đại trên toàn màn.`,
    items: [
      {
        id: 'prep-phy00002-2425hk2c3-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Hai nửa vòng tròn đồng tâm & lực Lorentz tại tâm',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Cảm ứng từ tổng hợp của hai nửa vòng đồng tâm bán kính $a < b$`,
            formula: String.raw`B_a = \frac{\mu_0 I}{4a}, \qquad B_b = \frac{\mu_0 I}{4b}, \qquad B_P = |B_a \pm B_b|`,
            condition: String.raw`Hai đoạn thẳng nối hai cung đi xuyên tâm $P$ cho $B = 0$; dấu cộng nếu hai cung tạo từ trường cùng chiều, dấu trừ nếu ngược chiều.`,
          },
          {
            label: String.raw`Lực Lorentz tác dụng lên điện tích chuyển động qua tâm $P$`,
            formula: String.raw`\vec{F}_L = q(\vec{v} \times \vec{B}_P), \qquad F_L = |q| v B_P \sin 90^\circ`,
            condition: String.raw`Đổi $q$ từ $\mu\text{C}$ sang $\text{C}$ ($10^{-6}\ \text{C}$) và xác định chiều $\vec{F}_L$ nằm trong mặt phẳng khung dây, vuông góc $\vec{v}$.`,
          },
        ],
        quickMethod: String.raw`Loại hai đoạn xuyên tâm ($B = 0$) $\to$ dùng quy tắc nắm tay phải xác định chiều $\odot/\otimes$ của từng cung rồi cộng hoặc trừ độ lớn tương ứng $\to$ lấy chiều theo thành phần có độ lớn lớn hơn rồi tính $\vec{F}_L$ tại $P$.`,
        pitfall: String.raw`Cộng hoặc trừ sai $B_a$ với $B_b$ do không kiểm tra kỹ chiều quay của dòng điện trên từng cung quanh tâm $P$.`,
      },
      {
        id: 'prep-phy00002-2425hk2c3-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Cảm ứng điện từ trong cuộn dây đặt trong từ trường biến thiên điều hòa',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Từ thông, suất điện động tức thời và dòng cảm ứng cực đại',
            formula: String.raw`\Phi_m(t) = N B_0 S \cos(\omega t), \qquad \varepsilon_c(t) = -\frac{d\Phi_m}{dt} = N B_0 S \omega \sin(\omega t), \qquad I_{c,\max} = \frac{N B_0 S \omega}{R}`,
            condition: String.raw`Diện tích $S = ab$ (đổi sang $\text{m}^2$); pha $\omega t$ có đơn vị **radian** (phải chuyển máy tính sang chế độ **RAD**).`,
          },
        ],
        quickMethod: String.raw`Đổi kích thước sang mét tính $S = ab$ $\to$ lập $\Phi_m(t)$ gồm đủ số vòng $N$ $\to$ lấy đạo hàm tìm $\varepsilon_c(t)$ rồi bấm máy ở chế độ RAD tại $t$ $\to$ lấy biên độ $\varepsilon_{c,\max}$ chia cho $R$.`,
        pitfall: String.raw`Bấm $\sin(\omega t)$ ở chế độ **DEG** thay vì **RAD** khi $\omega$ không chứa $\pi$ — đây là bẫy mất điểm kinh điển nhất của dạng bài này.`,
      },
      {
        id: 'prep-phy00002-2425hk2c3-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Đo bước sóng bằng khe Young & bản mỏng đặt trong không khí hai phía',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Bước sóng từ vị trí vân sáng đầu tiên (bậc 1) khe Young',
            formula: String.raw`y_1 = \frac{\lambda D}{\ell} \implies \lambda = \frac{y_1 \ell}{D}`,
            condition: String.raw`Đổi $y_1, \ell$ về mét để tính $\lambda$.`,
          },
          {
            label: String.raw`Bản mỏng trong không khí hai phía ($1 < n > 1$, chiếu thẳng góc)`,
            formula: String.raw`\Delta L = 2nd - \frac{\lambda}{2} = k\lambda \implies 2nd = \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4n}`,
            condition: String.raw`Chỉ mặt phản xạ trên đổi pha $\pi$; điều kiện quan sát được tia phản xạ (cực đại) cho $d_{\min} = \lambda/(4n)$.`,
          },
        ],
        quickMethod: String.raw`Rút $\lambda$ từ dữ kiện vân sáng bậc 1 $\to$ xác định bản mỏng nằm trong không khí hai phía nên chỉ có 1 lần đổi pha $\pi$ $\to$ viết điều kiện cực đại phản xạ và chọn $k = 0$ để tìm $d_{\min}$.`,
        pitfall: String.raw`Nhầm điều kiện cực đại với cực tiểu trên bản mỏng đặt trong không khí, dẫn tới thay $2nd = \lambda \implies d_{\min} = \lambda/(2n)$ (sai gấp đôi).`,
      },
      {
        id: 'prep-phy00002-2425hk2c3-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Nhiễu xạ một khe hẹp — vị trí cực tiểu bậc 1 và tổng số cực đại toàn màn',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Vị trí cực tiểu bậc 1 và bề rộng cực đại trung tâm',
            formula: String.raw`y_1 = \pm\frac{\lambda D}{a}, \qquad \Delta y_0 = 2|y_1| = \frac{2\lambda D}{a}`,
            condition: String.raw`Áp dụng xấp xỉ góc nhỏ khi $\lambda/a \ll 1$.`,
          },
          {
            label: String.raw`Tổng số cực đại nhiễu xạ quan sát được trên toàn màn ($|\sin\theta| < 1$)`,
            formula: String.raw`\left(k + \frac{1}{2}\right)\lambda < a \implies k < \frac{a}{\lambda} - \frac{1}{2}, \qquad N_{\max} = 1 + 2k_{\max}`,
            condition: String.raw`Phải trừ $0.5$ khỏi $a/\lambda$ trước khi lấy phần nguyên $k_{\max}$ cho bậc cực đại phụ cao nhất.`,
          },
        ],
        quickMethod: String.raw`Tính $y_1 = \pm\lambda D/a$ rồi nhân đôi ra $\Delta y_0$ $\to$ ở câu đếm tổng cực đại trên màn, tính $a/\lambda$, trừ $0.5$ rồi lấy phần nguyên $k_{\max}$, cuối cùng tính $N_{\max} = 1 + 2k_{\max}$.`,
        pitfall: String.raw`Lấy nhầm $k_{\max} = \lfloor a/\lambda \rfloor$ (vốn là bậc **cực tiểu** lớn nhất!) mà không kiểm tra hai nhánh phần thập phân của $a/\lambda$ so với $0.5$ ($< 0.5 \implies m_{\max} = k_{\max} - 1$; $\ge 0.5 \implies m_{\max} = k_{\max}$).`,
      },
    ],
    examChecklist: [
      String.raw`Mang theo 02 tờ A4 viết tay; nhớ chuyển máy tính sang chế độ **RAD** ở Câu 2 trước khi bấm $\sin(\omega t)$.`,
      String.raw`Câu 1: kiểm tra đổi $a, b$ từ $\text{cm} \to \text{m}$ và $q$ từ $\mu\text{C} \to 10^{-6}\ \text{C}$, kết luận đủ chiều cả $\vec{B}_P$ lẫn $\vec{F}_L$.`,
      String.raw`Câu 3: lập luận tường minh số mặt đổi pha $\pi$ cho bản mỏng đặt trong không khí hai phía.`,
      String.raw`Câu 4: kiểm tra điều kiện cực đại phụ $k + 0.5 < a/\lambda$ thay vì $k < a/\lambda$ trên toàn màn.`,
    ],
  },

  // =========================================================================
  // 7. ĐỀ THI THẬT HK2 2024–2025 · CA 2 (mock-PHY00002-2024-2025-hk2-c2)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2024-2025-hk2-c2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 4 câu tự luận nhiều bẫy dấu và điều kiện pha: dây thẳng song song kèm lực Lorentz lên electron ($q < 0$), khung tam giác đều và mạch $RL$ đạt phần trăm năng lượng cực đại, Young kèm màng $\text{TiO}_2$ chiết suất lớn hơn đế thủy tinh, và bề rộng góc khe đơn.`,
    items: [
      {
        id: 'prep-phy00002-2425hk2c2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Từ trường dây thẳng dài, lực Ampère hai dây ngược chiều & lực Lorentz electron',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Cảm ứng từ của $I_1$ tại $I_2$ và lực Ampère giữa hai dây song song`,
            formula: String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}, \qquad F = B_1 I_2 \ell = \frac{\mu_0 I_1 I_2 \ell}{2\pi d}`,
            condition: String.raw`Hai dòng song song ngược chiều đẩy nhau; chiều $\vec{B}_1$ xác định bằng quy tắc nắm tay phải.`,
          },
          {
            label: String.raw`Lực Lorentz lên electron ($q_e < 0$) chạy trong dòng dẫn`,
            formula: String.raw`\vec{F}_L = q_e (\vec{v} \times \vec{B}_1), \qquad F_L = |q_e| v B_1`,
            condition: String.raw`Vì $q_e < 0$, chiều $\vec{F}_L$ **ngược** với chiều tích có hướng $\vec{v} \times \vec{B}_1$.`,
          },
        ],
        quickMethod: String.raw`Tính $B_1$ và chiều $\odot/\otimes$ tại đoạn dây $I_2$ $\to$ tính lực từ $F = B_1 I_2 \ell$ $\to$ khi xét electron chuyển động trong dây $I_2$, tìm $\vec{v}\times\vec{B}_1$ rồi **đảo ngược chiều** vì $q_e < 0$.`,
        pitfall: String.raw`Quên đảo chiều lực Lorentz khi điện tích là electron ($q_e = -1.6 \times 10^{-19}\ \text{C} < 0$), dẫn tới chiều $\vec{F}_L$ bị ngược $180^\circ$.`,
      },
      {
        id: 'prep-phy00002-2425hk2c2-i2',
        questionRefs: 'Câu 2 (2.1)',
        topicTitle: 'Khung tam giác đều trong từ trường biến thiên điều hòa',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Diện tích tam giác đều, từ thông cực đại và dòng cảm ứng cực đại',
            formula: String.raw`S = \frac{a^2\sqrt{3}}{4}, \qquad \Phi_{m,\max} = B_0 S, \qquad \varepsilon_{c,\max} = \omega \Phi_{m,\max}, \qquad I_{c,\max} = \frac{\varepsilon_{c,\max}}{R}`,
            condition: String.raw`Đường sức vuông góc mặt khung ($\cos 0^\circ = 1$); đổi cạnh $a$ sang mét trước khi bình phương.`,
          },
        ],
        quickMethod: String.raw`Tính diện tích tam giác đều $S = a^2\sqrt{3}/4$ theo $\text{m}^2$ $\to$ nhân $B_0$ ra $\Phi_{m,\max}$ $\to$ lấy biên độ đạo hàm $\omega\Phi_{m,\max}$ rồi chia cho $R$ ra $I_{c,\max}$.`,
        pitfall: String.raw`Nhầm diện tích tam giác đều thành $a^2/2$ hoặc quên nhân thừa số tần số góc $\omega$ khi đạo hàm $\cos(\omega t)$.`,
      },
      {
        id: 'prep-phy00002-2425hk2c2-i3',
        questionRefs: 'Câu 2 (2.2)',
        topicTitle: 'Mạch RL đóng khóa K — suất điện động tự cảm và thời gian theo tỉ lệ năng lượng',
        relatedTopicId: 'PHY00002-c4-t4',
        coreFormulas: [
          {
            label: 'Suất điện động tự cảm tức thời và tỉ lệ năng lượng từ trường',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad |\varepsilon_{\text{tc}}(t)| = \varepsilon e^{-t/\tau_L}, \qquad \frac{W_m(t)}{W_{m,\max}} = \left(1 - e^{-t/\tau_L}\right)^2`,
            condition: String.raw`Khi biết $W_m/W_{m,\max} = p$, rút $1 - e^{-t/\tau_L} = \sqrt{p} \implies t = -\tau_L\ln(1 - \sqrt{p})$.`,
          },
        ],
        quickMethod: String.raw`Tính $\tau_L = L/R$ (đổi sang $\text{ms}$ cho khớp với $t$) $\to$ thế trực tiếp vào $|\varepsilon_{\text{tc}}| = \varepsilon e^{-t/\tau_L}$ $\to$ lấy căn bậc hai tỉ lệ năng lượng trước khi lấy $\ln$.`,
        pitfall: String.raw`Quên lấy căn bậc hai tỉ lệ năng lượng ($\sqrt{p}$) do nhầm $W_m \propto i$ thay vì $W_m \propto i^2$.`,
      },
      {
        id: 'prep-phy00002-2425hk2c2-i4',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Khoảng cách $N$ vân sáng Young & màng mỏng chiết suất cao trên đế chiết suất thấp`,
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Bước sóng từ khoảng cách giữa $N$ vân sáng liên tiếp`,
            formula: String.raw`L_N = (N - 1)i, \qquad \lambda = \frac{i \ell}{D}`,
            condition: String.raw`Đếm số khoảng vân là $(N - 1)$ chứ không phải $N$.`,
          },
          {
            label: String.raw`Màng mỏng có $n_0 < n_1 > n_2$ (chiết suất màng lớn hơn cả không khí lẫn đế)`,
            formula: String.raw`\Delta L = 2 n_1 d - \frac{\lambda}{2} = k\lambda \implies 2 n_1 d = \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4 n_1}`,
            condition: String.raw`Chỉ mặt trên ($n_0 \to n_1$) dịch pha $\pi$; mặt dưới ($n_1 \to n_2$ với $n_1 > n_2$) **không** dịch pha $\pi$.`,
          },
        ],
        quickMethod: String.raw`Tính $i = L_N/(N - 1) \to \lambda = i\ell/D$ $\to$ so sánh cẩn thận ba chiết suất $n_0, n_1, n_2$: khi $n_1 > n_2$ thì chế độ pha giống màng trong không khí ($\Delta L = 2n_1 d - \lambda/2$) $\to$ giải cực đại với $k = 0$.`,
        pitfall: String.raw`Mặc định mọi màng phủ trên thủy tinh đều có $\Delta L = 2nd$ mà quên kiểm tra xem $n_1$ nhỏ hơn hay lớn hơn $n_2$.`,
      },
      {
        id: 'prep-phy00002-2425hk2c2-i5',
        questionRefs: 'Câu 4',
        topicTitle: 'Bề rộng góc cực đại trung tâm, cực đại bậc 1 & tổng số cực đại toàn màn',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Bề rộng góc cực đại trung tâm và bề rộng cực đại bậc 1 trên màn',
            formula: String.raw`\sin\theta_1 = \frac{\lambda}{a} \implies \Delta\theta_0 = 2\theta_1 \approx \frac{2\lambda}{a}\ (\text{rad}), \qquad \Delta y_1 = \frac{\lambda D}{a}`,
            condition: String.raw`Bề rộng góc cực đại trung tâm là $2\theta_1$ (từ $-\theta_1$ đến $+\theta_1$); có thể ghi cả $\text{rad}$ và độ.`,
          },
          {
            label: 'Tổng số cực đại nhiễu xạ trên toàn màn',
            formula: String.raw`k + \frac{1}{2} < \frac{a}{\lambda} \implies N_{\max} = 1 + 2k_{\max}`,
            condition: String.raw`Kiểm tra phần thập phân của $a/\lambda$ so với $0.5$ để lấy đúng $k_{\max}$.`,
          },
        ],
        quickMethod: String.raw`Tính $\theta_1 = \arcsin(\lambda/a)$ rồi nhân đôi ra bề rộng góc $\Delta\theta_0$ $\to$ tính bề rộng cực đại bậc 1 bằng $\lambda D/a$ $\to$ trừ $0.5$ từ $a/\lambda$ để đếm tổng số cực đại.`,
        pitfall: String.raw`Quên nhân $2$ khi tính bề rộng góc cực đại trung tâm (chỉ lấy $\theta_1$ một phía), hoặc nhầm $\Delta y_1$ thành $2\lambda D/a$.`,
      },
    ],
    examChecklist: [
      String.raw`Mang theo 02 tờ A4 viết tay; nhớ kiểm tra kỹ dấu âm của electron $q_e < 0$ khi xác định chiều lực Lorentz ở Câu 1.`,
      String.raw`Câu 2: kiểm tra công thức diện tích tam giác đều $S = a^2\sqrt{3}/4$ và nhớ lấy căn $\sqrt{p}$ với phần trăm năng lượng từ trường.`,
      String.raw`Câu 3: luôn viết rõ so sánh chiết suất 3 môi trường $n_0, n_1, n_2$ trước khi lập biểu thức $\Delta L$.`,
      String.raw`Câu 4: phân biệt rõ **bề rộng góc** ($2\theta_1$, đơn vị $\text{rad}$/độ) với **bề rộng tuyến tính** trên màn ($\text{mm}$).`,
    ],
  },

  // =========================================================================
  // 8. ĐỀ THI THẬT HK1 2024–2025 (mock-PHY00002-2024-2025-hk1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2024-2025-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 4 câu tự luận bám sát slide bài giảng HCMUS: dây dẫn uốn nửa đường tròn kèm nhánh tiếp tuyến, độ tự cảm solenoid và khung trượt ra khỏi từ trường đều, giao thoa Young hai bức xạ đồng thời, và khe hẹp kết hợp cách tử laser.`,
    items: [
      {
        id: 'prep-phy00002-2425hk1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Biot–Savart cho dây uốn nửa đường tròn nối một tia xuyên tâm và một tia tiếp tuyến',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Ba thành phần cảm ứng từ tại tâm $O$ và rút ngược dòng $I$`,
            formula: String.raw`B_1 = 0, \qquad B_2 = \frac{\mu_0 I}{4R}, \qquad B_3 = \frac{\mu_0 I}{4\pi R}, \qquad B_O = |B_2 \pm B_3|`,
            condition: String.raw`Xác định chiều $\odot/\otimes$ của nửa vòng tròn và tia tiếp tuyến bằng quy tắc bàn tay phải: cộng nếu cùng chiều, trừ nếu ngược chiều.`,
          },
        ],
        quickMethod: String.raw`Tách mạch dây thành 3 đoạn: nhánh xuyên tâm ($B_1 = 0$), nửa vòng tròn ($B_2 = \frac{\mu_0 I}{4R}$), nhánh tiếp tuyến vuông góc bán kính ($B_3 = \frac{\mu_0 I}{4\pi R}$) $\to$ kiểm tra chiều bằng bàn tay phải $\to$ rút biểu thức $B_O(I, R)$ rồi giải tìm $I$.`,
        pitfall: String.raw`Bỏ sót đóng góp $B_3 = \frac{\mu_0 I}{4\pi R}$ của nhánh thẳng tiếp tuyến (tưởng cả hai nhánh thẳng đều cho cảm ứng từ bằng $0$).`,
      },
      {
        id: 'prep-phy00002-2425hk1-i2',
        questionRefs: 'Câu 2 (a)',
        topicTitle: 'Độ tự cảm và suất điện động tự cảm của ống dây solenoid rỗng',
        relatedTopicId: 'PHY00002-c4-t2',
        coreFormulas: [
          {
            label: 'Hệ số tự cảm solenoid dài và suất điện động tự cảm',
            formula: String.raw`L = \mu_0 \frac{N^2 S}{\ell}, \qquad |\varepsilon_{\text{tc}}| = L\left|\frac{dI}{dt}\right|`,
            condition: String.raw`Đổi tiết diện ngang từ $\text{cm}^2$ sang $\text{m}^2$ ($1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$) và chiều dài $\ell$ sang $\text{m}$.`,
          },
        ],
        quickMethod: String.raw`Đổi $\ell, S$ về hệ SI $\to$ tính $L = \mu_0 N^2 S/\ell$ (nhớ bình phương $N$) $\to$ nhân với $|dI/dt|$ ra $|\varepsilon_{\text{tc}}|$ $\to$ ở ý a3, xét tốc độ biến thiên $dI/dt$ khi dòng đã đạt cực đại ổn định rồi tự kết luận $\varepsilon_{\text{tc}}$.`,
        pitfall: String.raw`Quên bình phương $N^2$ trong công thức $L$ hoặc đổi sai $1\ \text{cm}^2 = 10^{-2}\ \text{m}^2$ thay vì $10^{-4}\ \text{m}^2$.`,
      },
      {
        id: 'prep-phy00002-2425hk1-i3',
        questionRefs: 'Câu 2 (b)',
        topicTitle: 'Giải thích định tính khung chuyển động qua vùng từ trường đều (Faraday & Lenz)',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Điều kiện xuất hiện suất điện động cảm ứng trong khung kín',
            formula: String.raw`\Phi_m = B S_{\text{in}} \cos\alpha, \qquad \varepsilon_c = -\frac{d\Phi_m}{dt}`,
            condition: String.raw`Suất điện động cảm ứng $\varepsilon_c \ne 0$ chỉ xuất hiện khi từ thông $\Phi_m$ gửi qua khung thực sự biến thiên theo thời gian.`,
          },
        ],
        quickMethod: String.raw`Với mỗi hình: xét đồng thời $B$, diện tích phần khung trong từ trường $S_{\text{in}}$ và góc $\alpha$ để xem $\Phi_m$ tăng, giảm hay không đổi $\to$ nếu biến thiên thì áp dụng định luật Lenz ("tăng chống, giảm bù") kết hợp quy tắc nắm tay phải tìm chiều $I_c$.`,
        pitfall: String.raw`Kết luận vội có hoặc không có $\varepsilon_c$ chỉ vì khung đang chuyển động mà không kiểm tra biến thiên thực tế của từ thông $\Phi_m$.`,
      },
      {
        id: 'prep-phy00002-2425hk1-i4',
        questionRefs: 'Câu 3',
        topicTitle: 'Giao thoa Young đồng thời hai ánh sáng đơn sắc',
        relatedTopicId: 'PHY00002-c5-t2',
        coreFormulas: [
          {
            label: 'Khoảng cách hai vân sáng cùng bậc và vị trí vân sáng trùng nhau',
            formula: String.raw`\Delta y_m = m\left|i' - i\right| = m\frac{|\lambda' - \lambda|D}{a}, \qquad \frac{k}{k'} = \frac{\lambda'}{\lambda}`,
            condition: String.raw`Tối giản phân số $\lambda'/\lambda$ để lấy cặp nguyên dương $(k, k')$ nhỏ nhất, rồi tính $y_{\min} = k i = k' i'$.`,
          },
        ],
        quickMethod: String.raw`Tính riêng hai khoảng vân $i, i'$ (cùng đơn vị $\text{mm}$) $\to$ lấy $m|i' - i|$ cho hai vân bậc $m$ nằm cùng phía $\to$ tối giản tỉ số $\lambda'/\lambda$ để tìm vị trí trùng gần vân trung tâm nhất.`,
        pitfall: String.raw`Không rút gọn phân số $\lambda'/\lambda$ về tối giản nên tìm ra vị trí trùng bậc bội cao hơn thay vì vị trí gần vân trung tâm nhất.`,
      },
      {
        id: 'prep-phy00002-2425hk1-i5',
        questionRefs: 'Câu 4',
        topicTitle: 'Bề rộng vân trung tâm khe hẹp & số vạch cực đại chính của cách tử',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Bề rộng vân sáng trung tâm của một khe hẹp',
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a}`,
            condition: String.raw`Góc nhỏ ($\lambda \ll a$); kết quả thường biểu diễn bằng $\text{mm}$.`,
          },
          {
            label: 'Chu kỳ cách tử và số cực đại chính tối đa quan sát được',
            formula: String.raw`d = \frac{1}{n_{\text{slits}}}, \qquad |k| < \frac{d}{\lambda} \implies N_{\max} = 2k_{\max} + 1`,
            condition: String.raw`Với mật độ cho theo khe/cm thì $d = \frac{10^{-2}\ \text{m}}{n_{\text{slits}}}$; xét bất đẳng thức nghiêm ngặt $|\sin\theta| < 1$.`,
          },
        ],
        quickMethod: String.raw`Ý (a): thế thẳng công thức $\Delta y_0 = 2\lambda D/a$. Ý (b): đổi mật độ khe/cm sang chu kỳ $d$ (mét hoặc $\text{nm}$), chia $d/\lambda$, lấy số nguyên nhỏ hơn nghiêm ngặt $d/\lambda$ làm $k_{\max}$ rồi tính $2k_{\max} + 1$.`,
        pitfall: String.raw`Quên đổi $1\ \text{cm} = 10^{-2}\ \text{m}$ khi tính $d$, hoặc quên cộng cực đại trung tâm $k = 0$ và hai phía đối xứng $\pm k$ của cách tử.`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị 02 tờ giấy A4 viết tay (không photo, không in) và đối chiếu các công thức Ch.3–6 trước khi bấm giờ.`,
      String.raw`Câu 1: vẽ rõ mũi tên chiều dòng điện trên cả 3 đoạn dây để chắc chắn nhánh nào xuyên tâm ($B = 0$) và nhánh nào tiếp tuyến ($B = \frac{\mu_0 I}{4\pi R}$).`,
      String.raw`Câu 2: đổi chính xác $S\ (\text{cm}^2 \to 10^{-4}\ \text{m}^2)$ và giải thích rõ biến thiên $\Phi_m$ trong cả hai hình b1, b2.`,
      String.raw`Câu 3 & 4: rút gọn tối giản tỉ số bước sóng trùng vân và kiểm tra bất đẳng thức chặt $|k| < d/\lambda$ cho cách tử.`,
    ],
  },

  // =========================================================================
  // 9. ĐỀ THI THẬT HK2 2023–2024 · CA 2 (mock-PHY00002-2023-2024-hk2-c2)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2023-2024-hk2-c2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 4 câu tự luận phân bố đều 2.5đ/câu: đoạn dây thẳng hữu hạn nối cung tròn và lực giữa hai dây song song, Young kèm màng mỏng đổi từ không khí sang phủ lên thủy tinh, mạch $RL$ đóng mạch và ngắt mạch, và nhiễu xạ 1 khe kết hợp cách tử hai bước sóng.`,
    items: [
      {
        id: 'prep-phy00002-2324hk2c2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Biot–Savart cho đoạn dây hữu hạn, cung tròn nối đầu mút & lực hai dây song song',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Đoạn dây thẳng hữu hạn và cung tròn góc $\varphi$ (rad)`,
            formula: String.raw`B_1 = \frac{\mu_0 I_1}{4\pi a}\left(\sin\theta_1 + \sin\theta_2\right), \qquad B_2 = \frac{\mu_0 I_1 \varphi}{4\pi R}, \qquad R = \sqrt{a^2 + \left(\frac{\ell}{2}\right)^2}`,
            condition: String.raw`Điểm $A$ nằm trên trung trực đoạn dây dài $\ell$ cách đoạn dây khoảng $a$; khi cung tròn tâm $A$ nối tiếp từ đầu mút đoạn dây thì bán kính là cạnh huyền $R$. Đọc kỹ cả lời văn lẫn ký hiệu góc trên hình vẽ khi tính cung tròn ở ý (b) để tránh bất nhất.`,
          },
          {
            label: 'Lực tương tác giữa hai dòng song song (cùng chiều hút, ngược chiều đẩy)',
            formula: String.raw`F = \frac{\mu_0 I_1 I_2 \ell}{2\pi a}`,
            condition: String.raw`$a$ là khoảng cách giữa hai dây song song; đổi $a, \ell$ sang $\text{m}$ và xét hai dòng cùng chiều (hút) hay ngược chiều (đẩy).`,
          },
        ],
        quickMethod: String.raw`Xác định góc $\theta_1, \theta_2$ từ tam giác vuông tạo bởi trung điểm đoạn dây và điểm $A$ $\to$ tính bán kính cung tròn $R = \sqrt{a^2 + (\ell/2)^2}$ và xác định chiều $\odot/\otimes$ của $\vec{B}_1, \vec{B}_2$ để cộng hay trừ $\to$ xác định hút/đẩy và tính lực ở ý (c).`,
        pitfall: String.raw`Lấy nhầm bán kính cung tròn $R = a$ thay vì cạnh huyền $\sqrt{a^2 + (\ell/2)^2}$, hoặc dùng nhầm công thức dây dài vô hạn $\frac{\mu_0 I}{2\pi a}$ cho đoạn hữu hạn.`,
      },
      {
        id: 'prep-phy00002-2324hk2c2-i2',
        questionRefs: 'Câu 2 (a)',
        topicTitle: String.raw`Nhận dạng vân sáng/vân tối tại tọa độ $y$ trong giao thoa khe Young`,
        relatedTopicId: 'PHY00002-c5-t2',
        coreFormulas: [
          {
            label: String.raw`Khoảng vân và tiêu chuẩn xác định bậc vân tại tọa độ $y$`,
            formula: String.raw`i = \frac{\lambda D}{a}, \qquad \frac{y}{i} = \begin{cases} k \in \mathbb{Z} & \text{(bright)} \\ k + \tfrac{1}{2} & \text{(dark)} \end{cases}`,
            condition: String.raw`Đổi đồng nhất $a, D, \lambda, y$ về cùng hệ SI (hoặc tính $i$ và $y$ cùng theo $\text{mm}$).`,
          },
        ],
        quickMethod: String.raw`Đổi toàn bộ kích thước sang mét $\to$ tính $i = \lambda D/a$ $\to$ lập tỉ số $y/i$ để kết luận chính xác điểm $P$ là vân sáng bậc mấy hay vân tối thứ mấy.`,
        pitfall: String.raw`Quên đổi tọa độ $y$ từ $\text{cm}$ sang $\text{mm}$ (hoặc $\text{m}$) cho đồng bộ với khoảng vân $i$.`,
      },
      {
        id: 'prep-phy00002-2324hk2c2-i3',
        questionRefs: 'Câu 2 (b)',
        topicTitle: 'Tìm chiết suất màng mỏng trong không khí & phổ phản xạ khi phủ lên thủy tinh',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Chế độ 1 (màng trong không khí $1 < n > 1$): tìm chiết suất $n$`,
            formula: String.raw`2nt = \left(k_1 + \frac{1}{2}\right)\lambda_{\text{bright}} = k_2 \lambda_{\text{dark}} \implies \frac{2k_1 + 1}{2k_2} = \frac{\lambda_{\text{dark}}}{\lambda_{\text{bright}}}`,
            condition: String.raw`Chọn cặp số nguyên dương phù hợp dải chiết suất quang học thông thường ($1 < n < 3$) để suy ra $2nt$ và $n$.`,
          },
          {
            label: String.raw`Phủ màng lên nền thủy tinh chiết suất $n_g$: đối chiếu chế độ đổi pha`,
            formula: String.raw`\Delta L = \begin{cases} 2nt & (1 < n < n_g) \\ 2nt - \tfrac{\lambda}{2} & (1 < n > n_g) \end{cases}, \qquad 380\ \text{nm} \le \lambda \le 760\ \text{nm}`,
            condition: String.raw`So sánh $n$ vừa tìm với $n_g$: nếu $1 < n < n_g$ (cả hai mặt đổi pha $\pi$) thì cực đại là $2nt = m\lambda$; ngược lại nếu $n > n_g$ thì cực đại là $2nt = (m + \frac{1}{2})\lambda$.`,
          },
        ],
        quickMethod: String.raw`Lập tỉ số điều kiện phản xạ mạnh và không phản xạ trong không khí để xác định $(k_1, k_2)$ và $n$ $\to$ so sánh $n$ vừa tìm với chiết suất thủy tinh $n_g$ để chọn đúng điều kiện cực đại phản xạ $\to$ chặn mọi số nguyên $m$ trong $[380;\; 760]\ \text{nm}$.`,
        pitfall: String.raw`Quên so sánh $n$ với chiết suất nền $n_g$ để chọn đúng điều kiện cực đại ($2nt = m\lambda$ hay $2nt = (m + \frac{1}{2})\lambda$) sau khi phủ màng lên thủy tinh.`,
      },
      {
        id: 'prep-phy00002-2324hk2c2-i4',
        questionRefs: 'Câu 3',
        topicTitle: 'Mạch RL khi đóng mạch và khi ngắt khóa — suất điện động & chiều dòng tự cảm',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: String.raw`Đóng mạch $RL$ ($i(0) = 0$) và ngắt mạch $RL$ ($i(0) = \varepsilon/r$)`,
            formula: String.raw`i_{\text{close}}(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right), \qquad i_{\text{open}}(t) = \frac{\varepsilon}{r} e^{-t/\tau_L}, \qquad \varepsilon_{\text{tc}}(t) = -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Hằng số thời gian $\tau_L = L/R$ (hoặc $L/r$); nhớ công thức ngắt mạch chuẩn trên slide Chương 4 HCMUS.`,
          },
        ],
        quickMethod: String.raw`Ý (a): tính $\tau_L = L/R$, $I_0 = \varepsilon/R$ rồi thế vào $i_{\text{close}}(t)$. Ý (b): tính $\tau_L = L/r$, đạo hàm $i_{\text{open}}(t)$ thu $\varepsilon_{\text{tc}}(t) = \varepsilon e^{-t/\tau_L}$; xét dòng trong mạch đang tăng hay giảm rồi áp dụng định luật Lenz đối chiếu cực nguồn trên Hình 2.`,
        pitfall: String.raw`Không xét đúng quá trình đóng khóa (dòng tăng) hay ngắt khóa (dòng giảm) khi áp dụng định luật Lenz, hoặc tính nhầm $\tau_L = R/L$.`,
      },
      {
        id: 'prep-phy00002-2324hk2c2-i5',
        questionRefs: 'Câu 4',
        topicTitle: String.raw`Nhiễu xạ qua một khe hẹp & góc cực đại bậc $k$ của cách tử hai bước sóng`,
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Vị trí vân tối bậc 1 và bề rộng vân sáng trung tâm của 1 khe',
            formula: String.raw`y_1 = \pm\frac{\lambda D}{d}, \qquad \Delta y_0 = 2|y_1| = \frac{2\lambda D}{d}`,
            condition: String.raw`Cẩn thận đề ký hiệu bề rộng 1 khe là $d$ ở ý (a), còn ở ý (b) $d$ là chu kỳ cách tử.`,
          },
          {
            label: String.raw`Chu kỳ cách tử và góc cực đại chính bậc $k$`,
            formula: String.raw`d = \frac{L}{N}, \qquad d\sin\theta_k = k\lambda \implies \theta_k = \arcsin\!\left(\frac{k\lambda}{d}\right)`,
            condition: String.raw`Góc nhiễu xạ ở cách tử thường lớn nên bắt buộc dùng $\arcsin$, tuyệt đối không xấp xỉ góc nhỏ.`,
          },
        ],
        quickMethod: String.raw`Ý (a): kiểm tra $\lambda/d \ll 1$ rồi tính $y_1$ và $\Delta y_0 = 2|y_1|$. Ý (b): tính chu kỳ $d = L/N$ theo mét $\to$ thay lần lượt từng bước sóng $\lambda_1, \lambda_2$ vào $\arcsin(k\lambda/d)$ (để máy ở chế độ DEG).`,
        pitfall: String.raw`Nhầm $d\sin\theta = k\lambda$ (cực tiểu ở 1 khe nhưng lại là **cực đại** ở cách tử), hoặc quên nhân $2$ khi tính bề rộng vân sáng trung tâm.`,
      },
    ],
    examChecklist: [
      String.raw`Mang theo 02 tờ A4 viết tay mực xanh và đọc kỹ hình vẽ đi kèm đề ở Câu 1 và Câu 3 trước khi tính.`,
      String.raw`Câu 1: xác nhận đúng hình học bán kính cung tròn $R = \sqrt{a^2 + (\ell/2)^2}$ và chiều dòng điện trên cả 3 hình.`,
      String.raw`Câu 2 & 3: phân biệt rạch ròi 2 chế độ phản xạ màng mỏng ($1 < n > 1$ vs $1 < n < n_g$) và chiều dòng tự cảm khi ngắt khóa $S$.`,
      String.raw`Câu 4: để máy tính ở chế độ **DEG** khi bấm $\arcsin(k\lambda/d)$ cho cách tử nhiễu xạ.`,
    ],
  },

  // =========================================================================
  // 10. ĐỀ THI THẬT HK1 2023–2024 (mock-PHY00002-2023-2024-hk1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2023-2024-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 5 câu tự luận trải đều Ch.3–6: bài toán tỉ số cảm ứng từ trên trục vòng dây tròn, mạch $RL$ mở khóa tính $\varepsilon_{\text{tc}}$ và $W_m(t)$, so sánh hạt $\alpha$ và proton cùng động năng, màng mỏng thiếu hai bước sóng rồi đặt lên bản nền khác, và bề rộng vân sáng liền kề tâm khe đơn.`,
    items: [
      {
        id: 'prep-phy00002-2324hk1-i1',
        questionRefs: 'Câu 1',
        topicTitle: String.raw`Cảm ứng từ trên trục vòng dây tròn & giải ngược tọa độ theo tỉ số $B_2/B_1$`,
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ trên trục vòng dây tròn dạng chuẩn hóa',
            formula: String.raw`B_0 = \frac{\mu_0 I}{2R}, \qquad B(x) = \frac{\mu_0 I R^2}{2\left(R^2 + x^2\right)^{3/2}} = \frac{B_0}{\left(1 + x^2/R^2\right)^{3/2}}`,
            condition: String.raw`Khi bán kính $R$ chứa thừa số $\pi$, rút gọn ngay $\pi$ với $\mu_0 = 4\pi \times 10^{-7}$ để biểu thức $B_0$ cực đẹp.`,
          },
          {
            label: String.raw`Khử lũy thừa $3/2$ khi giải phương trình tỉ số`,
            formula: String.raw`\left(1 + \frac{x_2^2}{R^2}\right)^{3/2} = \frac{B_0}{B_2} \implies |x_2| = R\sqrt{\left(\frac{B_0}{B_2}\right)^{2/3} - 1}`,
            condition: String.raw`Có hai vị trí đối xứng $\pm |x_2|$ ở hai phía tâm $O$ trên trục vòng dây.`,
          },
        ],
        quickMethod: String.raw`Tính trước $B_0 = \frac{\mu_0 I}{2R}$ rồi rút $B_1$ qua tỉ số $y_1/R$ $\to$ ở ý (b) đừng thay số sớm mà lập tỉ số $B_0/B_2$, nâng hai vế lên lũy thừa $2/3$ để giải gọn $|x_2|$.`,
        pitfall: String.raw`Nâng nhầm lũy thừa $3/2$ thay vì $2/3$ khi khử số mũ $(1 + x_2^2/R^2)^{3/2}$, hoặc quên đổi bán kính $R$ từ $\text{cm}$ sang $\text{m}$.`,
      },
      {
        id: 'prep-phy00002-2324hk1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Suất điện động tự cảm và năng lượng từ trường khi mở khóa mạch RL',
        relatedTopicId: 'PHY00002-c4-t4',
        coreFormulas: [
          {
            label: 'Quy luật xả dòng và suất điện động tự cảm',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad i(t) = \frac{\varepsilon}{R} e^{-t/\tau_L}, \qquad \varepsilon_{\text{tc}}(t) = -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Kiểm tra đồng nhất đơn vị $t$ ($\text{ms} \to \text{s}$) và $\tau_L$.`,
          },
          {
            label: 'Năng lượng từ trường tức thời và năng lượng đã tỏa nhiệt',
            formula: String.raw`W_0 = \frac{1}{2}L I_0^2, \qquad W_m(t) = \frac{1}{2}L i(t)^2 = W_0 e^{-2t/\tau_L}, \qquad \Delta W = W_0 - W_m(t)`,
            condition: String.raw`Theo quy ước bài giảng Ch.4 HCMUS, tính trực tiếp $W_m(t) = \frac{1}{2}Li(t)^2$ (và có thể ghi chú thêm phần nhiệt tỏa ra $\Delta W$ để chặt chẽ tuyệt đối).`,
          },
        ],
        quickMethod: String.raw`Tính $\tau_L = L/R$ và $I_0 = \varepsilon/R$ $\to$ đạo hàm $i(t)$ ra $\varepsilon_{\text{tc}}(t) = \varepsilon e^{-t/\tau_L}$ $\to$ bình phương dòng điện $i(t)^2 \propto e^{-2t/\tau_L}$ để tính $W_m(t)$ và ghi chú kèm $\Delta W$.`,
        pitfall: String.raw`Quên hệ số $2$ trong số mũ khi bình phương dòng điện $i(t) = I_0 e^{-t/\tau_L}$ vào năng lượng từ trường ($W_m(t) \propto e^{-2t/\tau_L}$).`,
      },
      {
        id: 'prep-phy00002-2324hk1-i3',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Quỹ đạo và lực Lorentz của hai hạt mang điện có cùng động năng $K$`,
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Bán kính quỹ đạo và lực Lorentz biểu diễn trực tiếp qua động năng $K$`,
            formula: String.raw`v = \sqrt{\frac{2K}{m}}, \qquad R = \frac{\sqrt{2mK}}{|q|B}, \qquad F_L = |q|vB = \frac{2K}{R}`,
            condition: String.raw`Đổi $K$ từ $\text{MeV}$ sang $\text{J}$ ($1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$); nhớ hạt $\alpha$ có điện tích $q_\alpha = +2e$.`,
          },
        ],
        quickMethod: String.raw`Đổi $K$ sang $\text{J}$ $\to$ tính bán kính $R = \frac{\sqrt{2mK}}{|q|B}$ cho từng hạt $\to$ dùng $F_L = |q|vB$ và kiểm tra chéo siêu nhanh bằng hệ thức $F_L = 2K/R$.`,
        pitfall: String.raw`Quên hệ số $2$ trong điện tích hạt $\alpha$ ($q_\alpha = 2e$) hoặc đổi thiếu $10^6$ khi chuyển từ $\text{MeV}$ sang $\text{J}$.`,
      },
      {
        id: 'prep-phy00002-2324hk1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Đo chiết suất màng mỏng bằng hai bước sóng thiếu & đặt lên bản nền khác',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Hai cực tiểu phản xạ liên tiếp của màng trong không khí ($1 < n > 1$)`,
            formula: String.raw`2nt = k_1 \lambda_1 = (k_1 + 1)\lambda_2 \qquad (\lambda_1 > \lambda_2)`,
            condition: String.raw`Trong không khí, tia bị thiếu (cực tiểu) thỏa $2nt = k\lambda$; bước sóng ngắn hơn có bậc $k$ lớn hơn $1$ đơn vị.`,
          },
          {
            label: String.raw`Đặt màng lên bản nền chiết suất $n_1$: xét chế độ đổi pha & lọc phổ khả kiến`,
            formula: String.raw`\Delta L = \begin{cases} 2nt & (1 < n < n_1) \\ 2nt - \tfrac{\lambda}{2} & (1 < n > n_1) \end{cases}, \qquad 380\ \text{nm} \le \lambda \le 760\ \text{nm}`,
            condition: String.raw`So sánh $n$ vừa tìm với $n_1$: nếu $1 < n < n_1$ thì cực đại (quan sát thấy) là $2nt = k\lambda$; ngược lại nếu $n > n_1$ thì là $2nt = (k + \frac{1}{2})\lambda$. Giữ nguyên giá trị $2nt$ chính xác khi chặn $k$.`,
          },
        ],
        quickMethod: String.raw`Giải $k_1 \lambda_1 = (k_1 + 1)\lambda_2$ tìm $k_1 \to$ suy ra $2nt$ và $n$ $\to$ so sánh $n$ với $n_1$ để chọn đúng điều kiện **quan sát thấy** (cực đại) $\to$ chặn chặt $k$ theo $[380;\; 760]\ \text{nm}$.`,
        pitfall: String.raw`Dùng nhầm $2nt = (k + \frac{1}{2})\lambda$ cho bước sóng bị thiếu trong không khí, hoặc chỉ thử vài giá trị $k$ ở ý (b) làm sót nghiệm sát hai biên $380/760\ \text{nm}$.`,
      },
      {
        id: 'prep-phy00002-2324hk1-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Bề rộng vân sáng liền kề vân sáng trung tâm trong nhiễu xạ một khe hẹp',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Bề rộng cực đại phụ bậc 1 (liền kề cực đại trung tâm)',
            formula: String.raw`\Delta y_1 = y_{\min,2} - y_{\min,1} = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}`,
            condition: String.raw`Kiểm tra điều kiện góc nhỏ $\sin\theta_1 = \lambda/a \ll 1$; cực đại phụ bậc 1 kẹp giữa hai cực tiểu $k = 1$ và $k = 2$.`,
          },
        ],
        quickMethod: String.raw`Đọc kỹ cụm từ "vân sáng **liền kề** với vân sáng trung tâm" $\to$ viết vị trí hai cực tiểu biên $y_1 = \lambda D/a$ và $y_2 = 2\lambda D/a$ $\to$ lấy hiệu $\Delta y_1 = \lambda D/a$.`,
        pitfall: String.raw`Đọc lướt rồi bấm nhầm bề rộng vân sáng trung tâm $\Delta y_0 = \frac{2\lambda D}{a}$ (sai gấp đôi so với vân sáng liền kề!).`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị 02 tờ giấy A4 viết tay; phân bổ thời gian hợp lý cho cả 5 câu (Câu 1 & 2 chiếm $6/10$ điểm).`,
      String.raw`Câu 1 & 3: nhớ lũy thừa $2/3$ khi khử $(1 + x^2/R^2)^{3/2}$ và đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$.`,
      String.raw`Câu 2: kiểm tra hệ số $2$ trong số mũ $e^{-2t/\tau_L}$ khi tính năng lượng $W_m(t) = \frac{1}{2}Li(t)^2$.`,
      String.raw`Câu 4 & 5: chặn đủ mọi bậc $k$ trong $[380;\; 760]\ \text{nm}$ và phân biệt rõ vân sáng trung tâm ($2\lambda D/a$) với vân sáng liền kề ($\lambda D/a$).`,
    ],
  },

  // =========================================================================
  // 11. ĐỀ THI THẬT HK3 2022–2023 (mock-PHY00002-2022-2023-hk3)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2022-2023-hk3',
    subjectCode: 'PHY00002',
    estimatedMinutes: 10,
    summary: String.raw`Đề 6 câu tự luận rất đặc sắc: dây uốn hai tia không tiếp tuyến + cung tròn, từ thông qua các mặt hình hộp trong hệ $Oxyz$, khung hình thang vuông trong $B(t)$ tuyến tính, màng mỏng trên thủy tinh, câu hỏi mở liên hệ chuyên ngành và phác thảo ảnh nhiễu xạ Fraunhofer 2D.`,
    items: [
      {
        id: 'prep-phy00002-2223hk3-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Biot–Savart cho hai tia nửa vô hạn không tiếp tuyến nối với cung tròn',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Tia nửa vô hạn khi chân đường vuông góc $H$ nằm trên tia vs ngoài tia`,
            formula: String.raw`B_{\text{on}} = \frac{\mu_0 I}{4\pi d}\left(1 + \sin\varphi\right), \qquad B_{\text{off}} = \frac{\mu_0 I}{4\pi d}\left(1 - \sin\varphi\right)`,
            condition: String.raw`Với $d$ là khoảng cách vuông góc từ tâm $O$ đến đường thẳng chứa tia, và $\varphi$ là góc giữa đoạn $OH$ với bán kính nối $O$ tới đầu mút tia.`,
          },
          {
            label: String.raw`Cung tròn góc ở tâm $\alpha$ (rad) tại tâm $O$`,
            formula: String.raw`B_{\text{arc}} = \frac{\mu_0 I \alpha}{4\pi R}`,
            condition: String.raw`Xác định chiều $\odot/\otimes$ của từng đoạn bằng quy tắc bàn tay phải trước khi cộng đại số.`,
          },
        ],
        quickMethod: String.raw`Dựng tam giác cân $OAB$ để tính chính xác hai khoảng cách vuông góc $d_1, d_3$ (lưu ý tia không tiếp tuyến nên $d \ne R$!) $\to$ kiểm tra chân đường vuông góc $H$ nằm trên hay ngoài từng tia để chọn dấu $(1 + \sin\varphi)$ hay $(1 - \sin\varphi)$ $\to$ xác định chiều $\odot/\otimes$ từng thành phần rồi cộng đại số.`,
        pitfall: String.raw`Nhầm dấu $(1 + \sin\varphi)$ cho tia có chân đường vuông góc nằm **ngoài** tia, hoặc tưởng nhầm tia thẳng tiếp tuyến với đường tròn ($d = R$).`,
      },
      {
        id: 'prep-phy00002-2223hk3-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Tính từ thông qua các mặt phẳng tọa độ của hình hộp chữ nhật',
        relatedTopicId: 'PHY00002-c3-t2',
        coreFormulas: [
          {
            label: String.raw`Từ thông trong từ trường đều qua mặt phẳng diện tích $S$`,
            formula: String.raw`\Phi_m = \vec{B}\cdot\vec{S} = B S \cos\alpha`,
            condition: String.raw`$\alpha = \angle(\vec{B}, \vec{n})$; nếu $\vec{B} \parallel \vec{n}$ (vuông góc mặt phẳng) thì $|\Phi_m| = BS$; nếu $\vec{B} \perp \vec{n}$ (song song mặt phẳng) thì $\Phi_m = 0$.`,
          },
        ],
        quickMethod: String.raw`Đọc kỹ hệ trục $Oxyz$ gắn với từng cạnh $a, b, c$ của hình hộp $\to$ xác định trục mà $\vec{B}$ song song $\to$ tìm đúng hai cạnh tạo nên từng mặt phẳng được hỏi, đổi $\text{cm}^2 \to 10^{-4}\ \text{m}^2$ và $\mu\text{T} \to 10^{-6}\ \text{T}$.`,
        pitfall: String.raw`Ghép nhầm cặp kích thước cạnh của mặt phẳng do không đối chiếu nhãn cạnh với hệ trục tọa độ, hoặc quên đổi $\mu\text{T}$ và $\text{cm}^2$ sang SI.`,
      },
      {
        id: 'prep-phy00002-2223hk3-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Định luật Faraday–Lenz cho khung dây hình thang vuông trong từ trường tuyến tính',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Chiều cao, diện tích hình thang vuông và dòng cảm ứng',
            formula: String.raw`h = (b_2 - b_1)\tan\alpha, \qquad S = \frac{b_1 + b_2}{2}h, \qquad |\varepsilon_c| = S\left|\frac{dB}{dt}\right|, \qquad I_c = \frac{|\varepsilon_c|}{R}`,
            condition: String.raw`$b_1, b_2$ là hai đáy song song (đổi sang mét); khi $B(t) = B_0 + kt$ thì $dB/dt = k = \text{const}$.`,
          },
        ],
        quickMethod: String.raw`Hạ đường cao từ đỉnh góc tù xuống đáy lớn tạo tam giác vuông có cạnh góc vuông bằng hiệu hai đáy $(b_2 - b_1)$ để tìm $h$ và $S$ $\to$ tính $|\varepsilon_c| = S|dB/dt|$, chia $R$ ra $I_c$ $\to$ áp dụng Lenz ("tăng chống, giảm bù") cho chiều dòng.`,
        pitfall: String.raw`Tính nhầm chiều cao $h = \frac{b_2 - b_1}{2}\tan\alpha$ (nhầm hình thang vuông sang hình thang cân!), hoặc đọc ngược ký hiệu $\odot$ và $\otimes$.`,
      },
      {
        id: 'prep-phy00002-2223hk3-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa màng mỏng trên nền thủy tinh với ánh sáng trắng',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Chế độ 2 ($1 < n < n_g$): bước sóng thấy và không thấy`,
            formula: String.raw`\Delta L = 2nd, \qquad \text{Visible (max): } \lambda = \frac{2nd}{k}, \qquad \text{Missing (min): } \lambda = \frac{2nd}{k + 0.5}`,
            condition: String.raw`Chặn đồng thời hai đầu $380\ \text{nm} \le \lambda \le 760\ \text{nm}$ cho cả hai phương trình để tìm đủ mọi bậc nguyên $k$.`,
          },
        ],
        quickMethod: String.raw`So sánh $1 < n < n_g$ khẳng định cả 2 mặt đổi pha $\pi$ ($\Delta L = 2nd$) $\to$ tính $2nd$ theo $\text{nm}$ $\to$ giải hai bất phương trình chặn $k$ trong $[380;\; 760]\ \text{nm}$ rồi tính từng bước sóng.`,
        pitfall: String.raw`Đảo ngược công thức cực đại và cực tiểu do quen tay với bài màng mỏng trong không khí ($1 < n > 1$).`,
      },
      {
        id: 'prep-phy00002-2223hk3-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Phương pháp triển khai câu hỏi mở liên hệ Điện từ – Quang với chuyên ngành',
        relatedTopicId: 'PHY00002-review-t1',
        coreFormulas: [
          {
            label: 'Khung 3 trụ cột ghi điểm tuyệt đối cho câu tự luận mở',
            formula: String.raw`\text{Physics Law (Ch.3--6)} \;\longrightarrow\; \text{Physical Mechanism} \;\longrightarrow\; \text{Domain Application}`,
            condition: String.raw`Phạm vi bắt buộc nằm trong 4 chương: Từ học (Ch.3), Cảm ứng điện từ (Ch.4), Giao thoa (Ch.5) hoặc Nhiễu xạ (Ch.6).`,
          },
        ],
        quickMethod: String.raw`Chọn 1 chủ đề cốt lõi trong Ch.3–6 mà bạn hiểu chắc nhất (vd: Cảm ứng điện từ $\varepsilon_c = -d\Phi_m/dt$, Giao thoa màng mỏng, hay Nhiễu xạ Fraunhofer & biến đổi Fourier 2D) $\to$ nêu rõ bản chất vật lý + công thức gốc $\to$ giải thích cơ chế kỹ thuật ứng dụng cụ thể vào ngành học của bạn (tránh liệt kê chung chung).`,
        pitfall: String.raw`Chọn nhầm kiến thức ngoài phạm vi (Ch.1–2 tĩnh điện) hoặc viết cảm tính thiếu công thức và thiếu cơ chế vận dụng cụ thể.`,
      },
      {
        id: 'prep-phy00002-2223hk3-i6',
        questionRefs: 'Câu 6',
        topicTitle: 'Nguyên tắc phác thảo định tính ảnh nhiễu xạ Fraunhofer 2D của các khẩu độ',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Tỉ lệ nghịch không gian–góc và phân bố cường độ khẩu độ chữ nhật/vuông',
            formula: String.raw`\Delta\theta \sim \frac{\lambda}{a}, \qquad I(x, y) \propto \operatorname{sinc}^2(\alpha)\operatorname{sinc}^2(\beta)`,
            condition: String.raw`Chiều nào của khẩu độ **hẹp** hơn thì dải nhiễu xạ trải **rộng** hơn dọc đúng phương đó (vuông góc với cạnh dài!).`,
          },
          {
            label: 'Định lý Friedel về tính đối xứng tâm cho mọi khẩu độ truyền sáng thực',
            formula: String.raw`I(-\vec{k}) = I(\vec{k})`,
            condition: String.raw`Mọi khẩu độ có hàm truyền thực ($0$ hoặc $1$) đều tạo ảnh cường độ **đối xứng qua tâm** dù bản thân hình dạng lỗ không đối xứng.`,
          },
        ],
        quickMethod: String.raw`Với mỗi hình khẩu độ: (1) xét tính đối xứng quay hoặc các đoạn biên thẳng (mỗi biên thẳng sinh dải vân vuông góc với nó); (2) áp dụng tỉ lệ nghịch $\Delta\theta \sim \lambda/a$ — chiều nào của khẩu độ hẹp hơn thì ảnh nhiễu xạ trải rộng hơn theo đúng chiều đó; (3) kiểm tra ảnh cường độ cuối cùng có **tâm đối xứng** theo định lý Friedel.`,
        pitfall: String.raw`Vẽ dải vân nhiễu xạ trải **song song** thay vì **vuông góc** với chiều dài khe hẹp, hoặc vẽ ảnh nhiễu xạ của hình chữ cái giống bóng hình học mà mất tính đối xứng tâm.`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị 02 tờ A4 viết tay; phân bổ thời gian chặt cho 6 câu (đừng bỏ quên 4 điểm lớn ở Câu 5 & Câu 6!).`,
      String.raw`Câu 1 & 2: vẽ lại hình phẳng tọa độ để xác định đúng $d_1, d_3$, dấu $(1\pm\sin\varphi)$ và cặp cạnh của từng mặt hộp.`,
      String.raw`Câu 3 & 4: kiểm tra công thức chiều cao hình thang vuông và so sánh chiết suất $1 < n < n_g$.`,
      String.raw`Câu 6: kiểm tra lại từng hình phác thảo đã thỏa quy tắc vuông góc với khe và tính đối xứng tâm $I(-\vec{k}) = I(\vec{k})$ chưa.`,
    ],
  },

  // =========================================================================
  // 12. ĐỀ THI THẬT HK2 2022–2023 · CA 1 (mock-PHY00002-2022-2023-hk2-c1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2022-2023-hk2-c1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 5 câu tự luận đồng đều 2.0đ/câu bao phủ trọn vẹn 4 chương CK: dây uốn hai tia không tiếp tuyến + cung tròn, so sánh bán kính và lực Lorentz proton–alpha, khung chữ nhật trong lòng solenoid có dòng hàm mũ, váng dầu nổi trên mặt nước, và tỉ lệ nghịch bề rộng khe đơn.`,
    items: [
      {
        id: 'prep-phy00002-2223hk2c1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ tổng hợp của dây dẫn uốn gồm hai tia nửa vô hạn và cung tròn',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Tia nửa vô hạn ($H$ trên tia vs $H$ ngoài tia) và cung tròn`,
            formula: String.raw`B_{\text{ray}} = \frac{\mu_0 I}{4\pi d}\left(1 \pm \sin\varphi\right), \qquad B_{\text{arc}} = \frac{\mu_0 I \alpha}{4\pi R}`,
            condition: String.raw`Dùng dấu $(+)$ khi chân đường vuông góc $H$ hạ từ $O$ nằm trên tia, dùng dấu $(-)$ khi $H$ nằm ngoài tia.`,
          },
        ],
        quickMethod: String.raw`Khai thác hình học tam giác cân $OAB$ để tính $d_1, d_3$ và các góc nhọn $\to$ phân biệt dấu $(+)$ và $(-)$ cho hai tia $\to$ xác định chiều $\odot/\otimes$ của từng thành phần rồi cộng đại số và rút gọn biểu thức trước khi bấm số.`,
        pitfall: String.raw`Nhầm dấu thành $(1 + \sin\varphi)$ cho nhánh tia có hình chiếu $H$ nằm ngoài tia, làm mất phép triệt tiêu đẹp và sai giá trị $B_O$.`,
      },
      {
        id: 'prep-phy00002-2223hk2c1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'So sánh bán kính quỹ đạo & tính lực Lorentz của hai hạt cùng động năng',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Tỉ số bán kính quỹ đạo của hai hạt cùng động năng $K$ trong cùng $B$`,
            formula: String.raw`R = \frac{\sqrt{2mK}}{|q|B} \implies \frac{R_2}{R_1} = \frac{|q_1|}{|q_2|}\sqrt{\frac{m_2}{m_1}}`,
            condition: String.raw`So sánh ngay qua tỉ số trước rồi mới tính giá trị cụ thể từng bán kính để tránh sai số làm tròn.`,
          },
          {
            label: String.raw`Độ lớn lực Lorentz theo động năng $K$`,
            formula: String.raw`F_L = |q| v B = |q| B \sqrt{\frac{2K}{m}} = \frac{2K}{R}`,
            condition: String.raw`Đổi động năng sang Joule ($1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$).`,
          },
        ],
        quickMethod: String.raw`Lập tỉ số $R_\alpha/R_p$ từ công thức tổng quát $\to$ đổi $K$ sang $\text{J}$ để tính $R_p, R_\alpha$ và vận tốc $v_p, v_\alpha$ $\to$ tính lực Lorentz từng hạt và kiểm tra chéo bằng $2K/R$.`,
        pitfall: String.raw`Tưởng hai hạt có cùng động năng $K$ thì có cùng vận tốc $v$ (vận tốc tỉ lệ nghịch với $\sqrt{m}$!), hoặc quên hệ số $2$ ở $q_\alpha = 2e$.`,
      },
      {
        id: 'prep-phy00002-2223hk2c1-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Từ thông và suất điện động cảm ứng của khung đặt đồng trục trong solenoid',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ trong lòng solenoid dài và từ thông qua khung đồng trục',
            formula: String.raw`B(t) = \mu_0 n I(t), \qquad \Phi_m(t) = B(t) S = \mu_0 n (ab) I(t)`,
            condition: String.raw`$n$ là mật độ vòng dây trên $1\ \text{m}$ chiều dài ($\text{m}^{-1}$); mặt khung vuông góc trục ống nên $\cos 0^\circ = 1$.`,
          },
          {
            label: 'Đạo hàm hàm mũ tìm độ lớn suất điện động cảm ứng',
            formula: String.raw`I(t) = I_0\left(1 - e^{-\gamma t}\right) \implies |\varepsilon_c(t)| = \left|\frac{d\Phi_m}{dt}\right| = \mu_0 n S I_0 \gamma e^{-\gamma t}`,
            condition: String.raw`Đổi $a, b$ từ $\text{cm}$ sang $\text{m}$ để $S = ab$ đúng đơn vị $\text{m}^2$.`,
          },
        ],
        quickMethod: String.raw`Tính $S = ab$ theo $\text{m}^2$ $\to$ viết $B(t) = \mu_0 n I(t)$ rồi nhân $S$ ra biểu thức $\Phi_m(t)$ theo $t$ $\to$ đạo hàm theo $t$ (nhớ nhân hệ số $\gamma$ trong số mũ!) rồi thay mốc thời gian yêu cầu.`,
        pitfall: String.raw`Quên nhân hệ số $\gamma$ khi đạo hàm hàm hợp $\frac{d}{dt}(1 - e^{-\gamma t}) = \gamma e^{-\gamma t}$, hoặc quên đổi diện tích $\text{cm}^2 \to 10^{-4}\ \text{m}^2$.`,
      },
      {
        id: 'prep-phy00002-2223hk2c1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa váng dầu mỏng nổi trên mặt nước với ánh sáng nhìn thấy',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Chế độ 1 ($n_0 < n_{\text{oil}} > n_{\text{water}}$): chỉ mặt trên đổi pha $\pi$`,
            formula: String.raw`\Delta L = 2nd - \frac{\lambda}{2}, \qquad \text{Visible (max): } \lambda = \frac{2nd}{k + 0.5}, \qquad \text{Missing (min): } \lambda = \frac{2nd}{k}`,
            condition: String.raw`Đổi bề dày $d$ từ $\mu\text{m}$ sang $\text{nm}$ (hoặc giữ cùng $\mu\text{m}$ với dải $0.38$–$0.76\ \mu\text{m}$) và chặn đủ hai đầu phổ nhìn thấy.`,
          },
        ],
        quickMethod: String.raw`So sánh chiết suất ba lớp $1 < n_{\text{oil}} > n_{\text{water}}$ để xác nhận chỉ mặt trên dịch pha $\pi$ $\to$ tính $2nd$ $\to$ giải bất phương trình $0.38 \le \lambda \le 0.76\ (\mu\text{m})$ cho cả cực đại và cực tiểu.`,
        pitfall: String.raw`Nhầm váng dầu trên nước sang chế độ 2 (cả 2 mặt đổi pha $\pi$) vì không kiểm tra $n_{\text{oil}} > n_{\text{water}}$.`,
      },
      {
        id: 'prep-phy00002-2223hk2c1-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Quan hệ tỉ lệ nghịch giữa bề rộng khe và bề rộng vân sáng trung tâm',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: String.raw`Tỉ lệ nghịch khi giữ nguyên bước sóng $\lambda$ và khoảng cách màn $D$`,
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a} \implies a_1 \Delta y_{01} = a_2 \Delta y_{02} \implies a_2 = a_1\frac{\Delta y_{01}}{\Delta y_{02}}`,
            condition: String.raw`Áp dụng khi góc nhiễu xạ nhỏ; $\Delta y_{01}$ và $\Delta y_{02}$ chỉ cần cùng đơn vị (vd cùng $\text{cm}$) là tự rút gọn.`,
          },
        ],
        quickMethod: String.raw`Viết $\Delta y_0 = 2\lambda D/a$ $\to$ lập tích bất biến $a_1 \Delta y_{01} = a_2 \Delta y_{02}$ $\to$ kiểm tra trực giác vật lý: vân trung tâm càng **rộng** thì khe càng **hẹp** và ngược lại.`,
        pitfall: String.raw`Lập nhầm tỉ lệ thuận $a_2 = a_1(\Delta y_{02}/\Delta y_{01})$ thay vì tỉ lệ nghịch.`,
      },
    ],
    examChecklist: [
      String.raw`Mang theo 02 tờ A4 viết tay; phân bổ đều khoảng $16$–$18$ phút cho mỗi câu ($5 \times 2.0 = 10$ điểm).`,
      String.raw`Câu 1 & 2: kiểm tra dấu $(1 \pm \sin\varphi)$ theo chân đường vuông góc $H$ và đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$.`,
      String.raw`Câu 3: kết hợp đúng công thức từ trường solenoid $B = \mu_0 n I$ (Ch.3) với định luật Faraday (Ch.4) và nhớ hệ số đạo hàm hàm hợp.`,
      String.raw`Câu 4 & 5: so sánh chiết suất 3 lớp dầu–nước trước khi chọn chế độ pha và kiểm tra lại tính tỉ lệ nghịch giữa $a$ và $\Delta y_0$.`,
    ],
  },

  // =========================================================================
  // 13. ĐỀ THI THẬT HK1 2022–2023 (mock-PHY00002-2022-2023-hk1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2022-2023-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 4 câu tự luận kết hợp đồ thị và tính toán chuẩn: vẽ đồ thị chuẩn hóa $B_x/B_0$ trên trục vòng dây tròn và hợp lực trên hệ 3 dây song song, ngắt mạch $RL$ tính $\varepsilon_{\text{tc}}$ và $W_m(t)$, màng mỏng thiếu 2 bước sóng rồi đặt lên bản nền khác, và góc vân tối bậc $3$ kèm đếm tổng số vân sáng khe đơn.`,
    items: [
      {
        id: 'prep-phy00002-2223hk1-i1',
        questionRefs: 'Câu 1 (1a)',
        topicTitle: String.raw`Khảo sát và vẽ đồ thị chuẩn hóa $B_x/B_0$ theo $x/R$ của vòng dây tròn`,
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Hàm không thứ nguyên mô tả cảm ứng từ dọc trục vòng tròn',
            formula: String.raw`f(u) = \frac{B_x}{B_0} = \left(1 + u^2\right)^{-3/2}, \qquad u = \frac{x}{R}`,
            condition: String.raw`Với $B_0 = \frac{\mu_0 I}{2R}$; tại $u = 0$ có $f(0) = 1$ và $f'(0) = 0$ (đỉnh trơn tiếp tuyến ngang).`,
          },
        ],
        quickMethod: String.raw`Chia $B_x$ cho $B_0$ rút gọn thành $f(u) = (1 + u^2)^{-3/2}$ $\to$ kiểm tra $f'(0) = 0$ và giải $f''(u) = 0$ xác định điểm uốn chuyển từ lõm xuống sang lõm lên $\to$ lập bảng giá trị tại vài mốc $u$ trong miền đề cho rồi phác thảo đường cong mượt tiến nhanh về $0$.`,
        pitfall: String.raw`Vẽ đồ thị thành đường thẳng giảm đều hoặc có góc nhọn tại $u = 0$ thay vì đỉnh trơn nằm ngang kèm điểm uốn và đuôi tiệm cận $\sim u^{-3}$.`,
      },
      {
        id: 'prep-phy00002-2223hk1-i2',
        questionRefs: 'Câu 1 (1b)',
        topicTitle: 'Hợp lực từ trên từng dây trong hệ 3 dây dẫn thẳng song song đồng phẳng',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Lực tương tác từng cặp dây song song và nguyên lý chồng chất lực',
            formula: String.raw`F_{ij} = \frac{\mu_0 I_i I_j \ell}{2\pi r_{ij}}, \qquad \vec{F}_k = \sum_{j \ne k} \vec{F}_{jk}`,
            condition: String.raw`Hai dòng **cùng chiều hút nhau**, **ngược chiều đẩy nhau**; chú ý khoảng cách hai dây ngoài cùng $r_{13} = r_{12} + r_{23}$.`,
          },
        ],
        quickMethod: String.raw`Xác định chiều hút/đẩy của từng cặp $(1,2)$, $(1,3)$, $(2,3)$ $\to$ tính từng lực thành phần $F_{21}, F_{31}, F_{12}, F_{32}$ (đổi $\ell, d$ sang mét; lưu ý định luật III Newton $F_{12} = F_{21}$) $\to$ cộng đại số theo trục vuông góc các dây.`,
        pitfall: String.raw`Quên lấy khoảng cách $r_{13} = 2d$ cho cặp dây $1$ và $3$, hoặc xác định ngược chiều hút/đẩy của cặp dòng cùng chiều.`,
      },
      {
        id: 'prep-phy00002-2223hk1-i3',
        questionRefs: 'Câu 2',
        topicTitle: 'Suất điện động tự cảm và năng lượng từ trường khi mở khóa mạch RL',
        relatedTopicId: 'PHY00002-c4-t4',
        coreFormulas: [
          {
            label: String.raw`Hằng số thời gian và suất điện động tự cảm khi ngắt khóa $K$`,
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad i(t) = \frac{\varepsilon}{R} e^{-t/\tau_L}, \qquad \varepsilon_{\text{tc}}(t) = -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Đồng bộ đơn vị giữa $t$ ($\text{ms}$) và $\tau_L$ ($\text{s}$ hoặc $\text{ms}$) trước khi tính $t/\tau_L$.`,
          },
          {
            label: String.raw`Năng lượng từ trường tức thời $W_m(t)$ và nhiệt năng tỏa ra $\Delta W$`,
            formula: String.raw`W_m(t) = \frac{1}{2}L i(t)^2 = W_0 e^{-2t/\tau_L}, \qquad \Delta W = W_0 - W_m(t)`,
            condition: String.raw`Theo quy ước bài giảng Ch.4 HCMUS, tính trực tiếp $W_m(t) = \frac{1}{2}Li(t)^2$ và ghi chú kèm $\Delta W$ để chặt chẽ.`,
          },
        ],
        quickMethod: String.raw`Tính $\tau_L = L/R$ và $I_0 = \varepsilon/R$ $\to$ tính $\varepsilon_{\text{tc}}(t)$ bằng $\varepsilon e^{-t/\tau_L}$ $\to$ tính $W_0 = \frac{1}{2}LI_0^2$, rồi thế vào $W_m(t) = W_0 e^{-2t/\tau_L}$ và ghi kèm $\Delta W$.`,
        pitfall: String.raw`Quên đổi $t$ từ $\text{ms}$ sang $\text{s}$ trước khi chia cho $\tau_L$, hoặc quên nhân $2$ ở số mũ $e^{-2t/\tau_L}$.`,
      },
      {
        id: 'prep-phy00002-2223hk1-i4',
        questionRefs: 'Câu 3',
        topicTitle: 'Đo chiết suất màng mỏng bằng hai bước sóng thiếu & phổ phản xạ trên bản nền',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Hai cực tiểu phản xạ liên tiếp trong không khí ($1 < n > 1$)`,
            formula: String.raw`2nt = k_1 \lambda_1 = (k_1 + 1)\lambda_2 \implies n = \frac{k_1 \lambda_1}{2t}`,
            condition: String.raw`Giữ nguyên giá trị chính xác của tích $2nt$ (hoặc phân số của $n$) khi chuyển sang ý (b) để tránh sai số làm tròn.`,
          },
          {
            label: String.raw`Màng phủ trên bản nền chiết suất $n_1$: xét chế độ đổi pha & lọc phổ khả kiến`,
            formula: String.raw`\Delta L = \begin{cases} 2nt & (1 < n < n_1) \\ 2nt - \tfrac{\lambda}{2} & (1 < n > n_1) \end{cases}, \qquad 380\ \text{nm} \le \lambda \le 760\ \text{nm}`,
            condition: String.raw`So sánh $n$ với $n_1$: nếu $1 < n < n_1$ (cả hai mặt đổi pha $\pi$) thì cực đại là $2nt = k\lambda$; ngược lại nếu $n > n_1$ thì cực đại là $2nt = (k + \frac{1}{2})\lambda$.`,
          },
        ],
        quickMethod: String.raw`Giải $k_1\lambda_1 = (k_1 + 1)\lambda_2$ tìm $k_1$, tính tích $2nt$ và suy ra $n$ $\to$ so sánh $n$ với $n_1$ để chọn đúng điều kiện cực đại $\to$ chặn số nguyên $k$ trong $[380;\; 760]\ \text{nm}$ trực tiếp từ giá trị chính xác của $2nt$.`,
        pitfall: String.raw`Làm tròn sớm chiết suất $n$ ở ý (a) rồi đem nhân lại $2nt$ ở ý (b) gây sai lệch nhẹ toàn bộ các bước sóng tìm được.`,
      },
      {
        id: 'prep-phy00002-2223hk1-i5',
        questionRefs: 'Câu 4',
        topicTitle: String.raw`Góc vân tối bậc $k$ và tổng số vân sáng trên màn trong nhiễu xạ một khe`,
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: String.raw`Góc nhiễu xạ cực tiểu bậc $k$ và tổng số vân sáng toàn màn`,
            formula: String.raw`a\sin\theta_k = k\lambda \implies \theta_k = \arcsin\!\left(\frac{k\lambda}{a}\right), \qquad k_{\max} < \frac{a}{\lambda} - \frac{1}{2} \implies N = 1 + 2k_{\max}`,
            condition: String.raw`Toàn màn tương ứng $-90^\circ < \theta < +90^\circ$ ($|\sin\theta| < 1$); luôn trừ $0.5$ trước khi lấy bậc cực đại phụ $k_{\max}$.`,
          },
        ],
        quickMethod: String.raw`Đổi $\lambda$ từ $\text{nm}$ sang $\text{m}$ $\to$ bấm $\arcsin(k\lambda/a)$ ở chế độ DEG cho ý (a) $\to$ tính $a/\lambda$, trừ $0.5$ lấy phần nguyên $k_{\max}$ rồi suy ra $N = 1 + 2k_{\max}$.`,
        pitfall: String.raw`Quên trừ $0.5$ trong điều kiện cực đại phụ $k + 0.5 < a/\lambda$ mà không kiểm tra phần thập phân của $a/\lambda$ so với $0.5$ ($< 0.5 \implies k_{\max} = \lfloor a/\lambda \rfloor - 1$; $\ge 0.5 \implies k_{\max} = \lfloor a/\lambda \rfloor$).`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị tài liệu được phép (02 tờ A4 viết tay) và kiểm tra máy tính chế độ **DEG** cho Câu 4a.`,
      String.raw`Câu 1: vẽ rõ trục tọa độ, bảng giá trị chuẩn hóa cho 1a và kiểm tra khoảng cách $2d$ giữa dây 1–3 ở 1b.`,
      String.raw`Câu 2: kiểm tra đơn vị $\text{ms} \to \text{s}$ và hệ số $2$ ở số mũ năng lượng $e^{-2t/\tau_L}$.`,
      String.raw`Câu 3 & 4: giữ nguyên giá trị chính xác $2nt$ từ 3a sang 3b và nhớ trừ $0.5$ khi đếm cực đại phụ khe đơn.`,
    ],
  },

  // =========================================================================
  // 14. ĐỀ THI THẬT HK2 2021–2022 · CA 2 (mock-PHY00002-2021-2022-hk2-c2)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2021-2022-hk2-c2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 4 câu tự luận đồng đều 2.5đ/câu nổi bật với tích phân lực từ vuông góc và bẫy làm tròn trong nhiễu xạ: hai dòng tròn đồng trục ngược chiều, dây thẳng tác dụng lực lên đoạn dây vuông góc đồng phẳng, đo bước sóng Young kèm bản mỏng trong không khí, và đếm vân 1 khe trong miền góc đối xứng.`,
    items: [
      {
        id: 'prep-phy00002-2122hk2c2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ tổng hợp của hai dòng điện tròn đồng trục ngược chiều',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ trên trục từng vòng tròn và chồng chất ngược chiều',
            formula: String.raw`B_i = \frac{\mu_0 I_i R_i^2}{2\left(R_i^2 + x_i^2\right)^{3/2}}, \qquad B_M = |B_2 - B_1|`,
            condition: String.raw`Khi $M$ nằm phía ngoài vòng 2 trên trục chung thì $x_1 = d + x_2$; hai dòng **ngược chiều** sinh hai cảm ứng từ ngược chiều nhau dọc trục.`,
          },
        ],
        quickMethod: String.raw`Đọc hình xác định chính xác $x_1 = d + x$ và $x_2 = x$ (đổi sang mét) $\to$ tính riêng $B_1, B_2$ $\to$ trừ $|B_2 - B_1|$ và kết luận chiều $\vec{B}_M$ theo thành phần lớn hơn.`,
        pitfall: String.raw`Quên cộng khoảng cách $d = O_1 O_2$ vào $x_1$, hoặc cộng nhầm $B_1 + B_2$ dù đề nhấn mạnh hai dòng **ngược chiều**.`,
      },
      {
        id: 'prep-phy00002-2122hk2c2-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Tích phân lực từ giữa dây thẳng dài và đoạn dây đặt vuông góc đồng phẳng',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: String.raw`Tích phân lực từ dọc đoạn dây vuông góc và giải tìm khoảng cách $d$`,
            formula: String.raw`F = \int_{d}^{d+\ell} \frac{\mu_0 I_1 I_2}{2\pi r}\,dr = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(1 + \frac{\ell}{d}\right) \implies d = \frac{\ell}{e^{\frac{2\pi F}{\mu_0 I_1 I_2}} - 1}`,
            condition: String.raw`Vì $B_1(r) \propto 1/r$ biến thiên dọc đoạn dây $I_2$, tuyệt đối không dùng công thức hai dây song song; dùng logarit tự nhiên $\ln$ (cơ số $e$).`,
          },
        ],
        quickMethod: String.raw`Viết vi phân lực $dF = I_2 B_1(r)\,dr$ và lập luận mọi $d\vec{F}$ cùng chiều song song $I_1$ $\to$ tích phân từ $d$ đến $d + \ell$ $\to$ tính tỉ số không thứ nguyên $\frac{2\pi F}{\mu_0 I_1 I_2}$ rồi dùng hàm mũ $e^{(\cdot)}$ rút $d$.`,
        pitfall: String.raw`Áp dụng nhầm công thức lực hai dây song song $F = \frac{\mu_0 I_1 I_2 \ell}{2\pi d}$, hoặc nhầm logarit tự nhiên $\ln$ thành $\log_{10}$ (cơ số $10$).`,
      },
      {
        id: 'prep-phy00002-2122hk2c2-i3',
        questionRefs: 'Câu 3',
        topicTitle: String.raw`Đo bước sóng bằng vân sáng bậc $k$ khe Young & bề dày tối thiểu bản mỏng`,
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Rút bước sóng từ tọa độ vân sáng bậc $k$ khe Young`,
            formula: String.raw`y_k = k\frac{\lambda D}{a} \implies \lambda = \frac{a y_k}{k D}`,
            condition: String.raw`Đổi $a, y_k$ sang mét và kiểm tra đúng bậc vân $k$ của đề.`,
          },
          {
            label: String.raw`Bản mỏng trong không khí hai phía ($1 < n > 1$, giao thoa cực đại)`,
            formula: String.raw`\Delta L = 2nd - \frac{\lambda}{2} = k\lambda \implies 2nd = \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4n}`,
            condition: String.raw`Tia phản xạ mặt trên dịch pha $\pi$, mặt dưới không dịch pha; bề dày dương nhỏ nhất ứng với $k = 0$.`,
          },
        ],
        quickMethod: String.raw`Tính $\lambda$ từ $y_k = k\lambda D/a$ $\to$ khẳng định bản mỏng đặt trong không khí hai phía nên $\Delta L = 2nd - \lambda/2$ $\to$ giải cực đại phản xạ với $k = 0$ ra $d_{\min} = \lambda/(4n)$.`,
        pitfall: String.raw`Quên bước nhảy pha $\pi$ tại mặt trên của bản mỏng trong không khí nên dùng nhầm $d_{\min} = \lambda/(2n)$ (sai gấp đôi).`,
      },
      {
        id: 'prep-phy00002-2122hk2c2-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Rút bước sóng khe đơn & đếm cực đại–cực tiểu chính xác trong miền góc đối xứng',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: String.raw`Rút bước sóng $\lambda$ và biểu thức chính xác của $M$ không bị làm tròn`,
            formula: String.raw`\lambda = \frac{a \Delta y_0}{2D}, \qquad M = \frac{a\sin\theta_0}{\lambda} = \frac{2D\sin\theta_0}{\Delta y_0}`,
            condition: String.raw`Giữ nguyên biểu thức chữ (hoặc phân số chính xác của $\lambda$) khi tính $M$ để tránh sai số làm tròn làm sai lệch phần nguyên hoặc phần thập phân của $M$.`,
          },
          {
            label: String.raw`Đếm cực tiểu và cực đại trong miền góc mở $(-\theta_0,\; +\theta_0)$`,
            formula: String.raw`|k| < M \implies N_{\min} = 2k_{\max}, \qquad m + \frac{1}{2} < M \implies N_{\max} = 1 + 2m_{\max}`,
            condition: String.raw`Nếu phần thập phân của $M$ nhỏ hơn $0.5$ thì $m_{\max} = k_{\max} - 1$ (nên $N_{\max} = N_{\min} - 1$); nếu lớn hơn $0.5$ thì $m_{\max} = k_{\max}$ ($N_{\max} = N_{\min} + 1$).`,
          },
        ],
        quickMethod: String.raw`Tính $\lambda$ từ $\Delta y_0 = 2\lambda D/a$ nhưng giữ dạng phân số chính xác $\to$ tính $M = \frac{2D\sin\theta_0}{\Delta y_0}$ (máy tính chế độ DEG) $\to$ so sánh phần thập phân của $M$ với $0.5$ để đếm chuẩn $N_{\min}$ và $N_{\max}$.`,
        pitfall: String.raw`Làm tròn sớm $\lambda$ ở ý (a) làm sai lệch phần nguyên hoặc phần thập phân của $M$; hoặc không xét đủ cả hai trường hợp so sánh phần thập phân của $M$ với $0.5$.`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị tài liệu được phép (02 tờ A4 viết tay) và kiểm tra máy tính ở chế độ **DEG** cho Câu 4.`,
      String.raw`Câu 1 & 2: kiểm tra kỹ $x_1 = d + x$ (ngược chiều thì trừ) và dùng logarit tự nhiên $\ln$ ở bài lực từ vuông góc.`,
      String.raw`Câu 3: kiểm tra đúng bậc vân $k$ khi rút $\lambda$ và hệ số $4n$ ở mẫu của $d_{\min}$.`,
      String.raw`Câu 4: tuyệt đối không làm tròn sớm $\lambda$ — nên tính trực tiếp $M = \frac{2D\sin\theta_0}{\Delta y_0}$ rồi kiểm tra phần thập phân so với $0.5$.`,
    ],
  },

  // =========================================================================
  // 15. ĐỀ THI THẬT HK2 2021–2022 · CA 1 (mock-PHY00002-2021-2022-hk2-c1)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2021-2022-hk2-c1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 4 câu tự luận đồng đều 2.5đ/câu đối xứng với Ca 2 cùng ngày: hai dòng tròn đồng trục cùng chiều, lập tỉ số lực từ hai dây song song khi đổi khoảng cách, dời màn khe Young tìm bước sóng kèm bản mỏng trong không khí, và đếm vân 1 khe trong miền góc đối xứng.`,
    items: [
      {
        id: 'prep-phy00002-2122hk2c1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ tổng hợp của hai dòng điện tròn đồng trục cùng chiều',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ trên trục từng vòng tròn và chồng chất cùng chiều',
            formula: String.raw`B_i = \frac{\mu_0 I_i R_i^2}{2\left(R_i^2 + x_i^2\right)^{3/2}}, \qquad B_M = B_1 + B_2`,
            condition: String.raw`Với điểm $M$ nằm phía ngoài vòng 2: $x_1 = d + x_2$; hai dòng **cùng chiều** nên $\vec{B}_1 \uparrow\uparrow \vec{B}_2$.`,
          },
        ],
        quickMethod: String.raw`Xác định đúng $x_1 = d + x$ và $x_2 = x$ (đổi toàn bộ $R_i, x_i$ sang mét) $\to$ tính $B_1, B_2$ $\to$ cộng $B_M = B_1 + B_2$ và kiểm tra chiều dọc trục bằng quy tắc nắm tay phải.`,
        pitfall: String.raw`Quên cộng khoảng cách hai tâm $d = O_1 O_2$ khi tính khoảng cách $x_1$ từ vòng 1 đến $M$, hoặc nhầm số mũ ở mẫu số.`,
      },
      {
        id: 'prep-phy00002-2122hk2c1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Lập tỉ số lực từ giữa hai dây dẫn song song khi thay đổi khoảng cách',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Lực tương tác hai dây song song và tỉ số theo khoảng cách',
            formula: String.raw`F = \frac{\mu_0 I_1 I_2 \ell}{2\pi d}, \qquad \frac{F}{F'} = \frac{d + \Delta d}{d}`,
            condition: String.raw`Tỉ số $F/F'$ khử ngay ẩn $I_2$ để tìm $d$ cùng đơn vị với $\Delta d$; sau đó đổi $d, \ell$ sang mét để thế ngược tìm $I_2$.`,
          },
        ],
        quickMethod: String.raw`Lập tỉ số $F/F' = (d + \Delta d)/d$ để giải nhanh khoảng cách ban đầu $d$ $\to$ đổi $d$ và $\ell$ sang hệ SI (mét) $\to$ thay ngược vào $F = \frac{\mu_0 I_1 I_2 \ell}{2\pi d}$ để tìm $I_2$.`,
        pitfall: String.raw`Quên đổi khoảng cách $d$ vừa giải được từ $\text{cm}$ sang $\text{m}$ (hoặc $\ell$ từ $\text{cm}$ sang $\text{m}$) trước khi tính $I_2$.`,
      },
      {
        id: 'prep-phy00002-2122hk2c1-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Dịch chuyển màn giao thoa khe Young & bề dày tối thiểu bản mỏng trong không khí',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: String.raw`Hiệu tọa độ vân sáng bậc $k$ khi dịch màn thêm $\Delta D$`,
            formula: String.raw`\Delta y_k = y'_k - y_k = k\frac{\lambda\,\Delta D}{a} \implies \lambda = \frac{a\,\Delta y_k}{k\,\Delta D}`,
            condition: String.raw`Trừ vế theo vế giúp rút trực tiếp bước sóng $\lambda$ (và có thể tìm $D$ qua tỉ số $\frac{D + \Delta D}{D} = \frac{y'_k}{y_k}$ để kiểm tra chéo).`,
          },
          {
            label: String.raw`Bề dày tối thiểu bản mỏng trong không khí ($1 < n > 1$, cực đại phản xạ)`,
            formula: String.raw`\Delta L = 2nd - \frac{\lambda}{2} = k\lambda \xrightarrow{k = 0} d_{\min} = \frac{\lambda}{4n}`,
            condition: String.raw`Chỉ mặt phản xạ trên đổi pha $\pi$; bề dày tối thiểu ứng với $k = 0$.`,
          },
        ],
        quickMethod: String.raw`Lấy hiệu $\Delta y_k = y'_k - y_k$ để rút $\lambda = \frac{a\Delta y_k}{k\Delta D}$ (nhớ đổi $a, \Delta y_k, \Delta D$ về mét) $\to$ áp dụng điều kiện cực đại phản xạ cho bản mỏng trong không khí với $k = 0$ tìm $d_{\min} = \lambda/(4n)$.`,
        pitfall: String.raw`Quên hệ số bậc vân $k$ trong $y_k = k\lambda D/a$ khi tính $\lambda$, hoặc dùng nhầm $d_{\min} = \lambda/(2n)$ cho bản mỏng trong không khí.`,
      },
      {
        id: 'prep-phy00002-2122hk2c1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Bề rộng cực đại trung tâm, cực đại bậc 1 & đếm vân trong miền góc đối xứng',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Bề rộng cực đại trung tâm và bề rộng cực đại nhiễu xạ bậc 1',
            formula: String.raw`\Delta y_0 = \frac{2\lambda D}{a}, \qquad \Delta y_1 = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}`,
            condition: String.raw`Góc nhỏ ($\lambda \ll a$); cực đại bậc 1 rộng bằng đúng một nửa cực đại chính giữa.`,
          },
          {
            label: String.raw`Đếm cực tiểu và cực đại trong vùng góc mở $(-\theta_0,\; +\theta_0)$`,
            formula: String.raw`M = \frac{a\sin\theta_0}{\lambda}: \qquad |k| < M \implies N_{\min} = 2k_{\max}, \qquad m + \frac{1}{2} < M \implies N_{\max} = 1 + 2m_{\max}`,
            condition: String.raw`So sánh phần thập phân của $M$ với $0.5$: nếu $> 0.5$ thì $m_{\max} = k_{\max}$ ($N_{\max} = N_{\min} + 1$); nếu $< 0.5$ thì $m_{\max} = k_{\max} - 1$ ($N_{\max} = N_{\min} - 1$).`,
          },
        ],
        quickMethod: String.raw`Tính $\Delta y_0$ rồi chia đôi ra $\Delta y_1$ $\to$ tính $M = \frac{a\sin\theta_0}{\lambda}$ (máy tính ở chế độ DEG) $\to$ kiểm tra phần thập phân của $M$ so với $0.5$ để đếm chính xác cả $N_{\min}$ lẫn $N_{\max}$.`,
        pitfall: String.raw`Nhầm bề rộng cực đại bậc 1 bằng bề rộng cực đại chính giữa, hoặc quên kiểm tra phần thập phân của $M$ so với $0.5$ khi đếm cực đại phụ.`,
      },
    ],
    examChecklist: [
      String.raw`Chuẩn bị 02 tờ A4 viết tay và kiểm tra máy tính chế độ **DEG** cho câu góc nhiễu xạ.`,
      String.raw`Câu 1 & 2: kiểm tra $x_1 = d + x$ (cùng chiều thì cộng) và đổi đầy đủ $\text{cm} \to 10^{-2}\ \text{m}$ trước khi tính $I_2$.`,
      String.raw`Câu 3: nhớ chia cho bậc vân $k$ khi rút $\lambda$ từ $\Delta y_k$ và kiểm tra 1 mặt đổi pha $\pi$ trên bản mỏng trong không khí.`,
      String.raw`Câu 4: kiểm tra $\Delta y_1 = \Delta y_0/2$ và đối chiếu phần thập phân của $M = a\sin\theta_0/\lambda$ với $0.5$.`,
    ],
  },
];
