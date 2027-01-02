import type { ExamPrepGuide } from '../../../types/exam';

export const phy00002ExamPrepPart2: ExamPrepGuide[] = [
  // =========================================================================
  // 1. ĐỀ CK HK1 2020–2021 (5 câu · 60 phút · Ch.3–6)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2020-2021-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 5 câu trải đều 4 chương cuối kỳ: chồng chất cảm ứng từ của hai cung tròn đồng tâm (Ch.3), quỹ đạo tròn lực Lorentz (Ch.3), mạch quá độ $RL$ đóng khóa (Ch.4), giao thoa bản mỏng 2 chế độ chiết suất (Ch.5) và trùng vân tối nhiễu xạ một khe (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2020-2021-hk1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ tại tâm cung tròn đồng tâm & Nguyên lý chồng chất',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ tại tâm cung tròn',
            formula: String.raw`B_{\text{arc}} = \frac{\mu_0 I}{4\pi R}\theta = \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}`,
            condition: String.raw`Đổi góc ở tâm $\theta$ sang $\text{rad}$, bán kính $R$ sang $\text{m}$; $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$.`,
          },
          {
            label: 'Đoạn dây thẳng xuyên tâm & Chồng chất từ trường',
            formula: String.raw`B_{\text{line}} = 0 \quad (d\vec{l} \parallel \vec{r}), \qquad \vec{B}_P = \vec{B}_1 + \vec{B}_2`,
            condition: String.raw`Mọi đoạn thẳng có đường kéo dài đi qua tâm $P$ đều không đóng góp từ trường tại $P$.`,
          },
        ],
        quickMethod: String.raw`Nhận diện dây dẫn đồng phẳng gồm các đoạn thẳng hướng tâm và các cung tròn đồng tâm $P$. Bước 1: Loại ngay các đoạn thẳng có đường kéo dài đi qua $P$. Bước 2: Tính độ lớn từng cung $B_1, B_2$ sau khi đổi $R \to \text{m}$ và $\theta \to \text{rad}$. Bước 3: Dùng quy tắc nắm tay phải xác định chiều quay quanh $P$ ($\odot$ hay $\otimes$) của từng cung trong từng trường hợp rồi lấy $|B_2 - B_1|$ (ngược chiều) hoặc $B_1 + B_2$ (cùng chiều).`,
        pitfall: String.raw`Không mặc định cụm từ "cùng chiều" là cộng $B_1 + B_2$; phải xác định rõ chiều $\odot / \otimes$ của từng cung quanh tâm $P$ trên hình rồi mới quyết định cộng hay trừ.`,
      },
      {
        id: 'prep-phy00002-2020-2021-hk1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Lực Lorentz & Chuyển động tròn đều của hạt mang điện',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Vận tốc từ động năng & Bán kính quỹ đạo tròn',
            formula: String.raw`v = \sqrt{\frac{2K}{m}}, \qquad R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B}`,
            condition: String.raw`Áp dụng khi $\vec{v} \perp \vec{B}$ và $v \ll c$; đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$, $1\ \text{mT} = 10^{-3}\ \text{T}$.`,
          },
          {
            label: 'Lực Lorentz & Gia tốc hướng tâm',
            formula: String.raw`F_L = |q|vB\sin\theta, \qquad a_n = \frac{F_L}{m} = \frac{v^2}{R}`,
            condition: String.raw`Khi hạt bay thẳng góc đường sức từ ($\theta = 90^\circ$), lực Lorentz là lực hướng tâm và không sinh công.`,
          },
        ],
        quickMethod: String.raw`Nhận diện bài hạt tích điện có động năng $K$ bay vuông góc từ trường đều $B$. Bước 1: Đổi toàn bộ $K$ ($\text{MeV} \to \text{J}$) và $B$ ($\text{mT} \to \text{T}$) sang SI, kiểm tra kỹ số mũ của $q, m$ trên đề. Bước 2: Rút $v = \sqrt{2K/m}$ (kiểm tra $v \ll c$) rồi thế vào $R = mv/(|q|B)$. Bước 3: Tính $F_L = |q|vB$ và $a_n = F_L/m$, kiểm tra chéo bằng $v^2/R$.`,
        pitfall: String.raw`Quên đổi $\text{MeV} \to \text{J}$ (lệch $10^6$ lần so với $\text{eV}$) hoặc bấm nhầm tiền tố $\text{mT} = 10^{-3}\ \text{T}$; luôn rà kỹ bậc lũy thừa $10$ của điện tích $q$ và khối lượng $m$ trước khi thế số.`,
      },
      {
        id: 'prep-phy00002-2020-2021-hk1-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Mạch RL đóng khóa: Suất điện động tự cảm & Năng lượng từ trường',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: 'Hằng số thời gian & Suất điện động tự cảm khi đóng khóa K',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad i(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right), \qquad \varepsilon_{tc}(t) = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Đồng bộ đơn vị $t$ và $\tau_L$ (cùng $\text{s}$ hoặc cùng $\text{ms}$); dấu trừ biểu thị $\varepsilon_{tc}$ chống lại sự tăng dòng.`,
          },
          {
            label: 'Năng lượng từ trường tích trữ tức thời',
            formula: String.raw`W_m(t) = \frac{1}{2}L\left[i(t)\right]^2 = \frac{1}{2}L\left(\frac{\varepsilon}{R}\right)^2\left(1 - e^{-t/\tau_L}\right)^2`,
            condition: String.raw`Đơn vị $\text{J}$; tại $t = \tau_L$ thì tỉ số $t/\tau_L = 1$ và $W_m(\tau_L) = W_{m,\max}(1 - e^{-1})^2$.`,
          },
        ],
        quickMethod: String.raw`Nhận diện mạch $RL$ nối tiếp có biểu thức $i(t)$ tăng theo hàm mũ khi đóng khóa $K$. Bước 1: Tính $\tau_L = L/R$ và đối chiếu với mốc thời gian $t$ đề cho để rút gọn ngay tỉ số $t/\tau_L$. Bước 2: Đạo hàm hàm hợp để tìm $\varepsilon_{tc}(t) = -\varepsilon e^{-t/\tau_L}$ rồi thế $t$. Bước 3: Tính $i(\tau_L)$ trước rồi bình phương vào $W_m = \frac{1}{2}Li^2$.`,
        pitfall: String.raw`Quên hệ số $1/\tau_L$ khi đạo hàm $e^{-t/\tau_L}$, quên đổi $\text{ms} \to \text{s}$, hoặc quên bình phương thừa số $(1 - e^{-1})$ khi tính $W_m(\tau_L)$ (dẫn đến nhầm với $W_{m,\max}$).`,
      },
      {
        id: 'prep-phy00002-2020-2021-hk1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa bản mỏng 2 chế độ: Trong không khí & Trên đế chiết suất lớn',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Chế độ 1 — Màng trong không khí (1 mặt đổi pha)',
            formula: String.raw`n_0 < n > n_0 \implies \Delta L = 2nt + \frac{\lambda}{2}, \qquad 2nt = \left(k + \frac{1}{2}\right)\lambda`,
            condition: String.raw`Điều kiện cực đại phản xạ (nhìn thấy rõ) với chiếu vuông góc; $k \in \mathbb{Z}_{\ge 0}$.`,
          },
          {
            label: String.raw`Chế độ 2 — Đặt lên đế $n_1$: so sánh $n$ với $n_1$`,
            formula: String.raw`n_0 < n < n_1 \implies \Delta L = 2nt, \qquad 2nt = \left(k + \frac{1}{2}\right)\lambda`,
            condition: String.raw`Nếu $1 < n < n_1$, cả hai mặt đều đổi pha $\pi$ nên công thức trên là điều kiện **cực tiểu** (bước sóng còn thiếu); nếu $n > n_1$, giữ $\Delta L = 2nt + \frac{\lambda}{2}$ (cực tiểu $2nt = k\lambda$). Lọc trong phổ $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1 (trong không khí): Viết điều kiện cực đại phản xạ cho hai bước sóng bậc liên tiếp $(k + \frac{1}{2})\lambda_1 = (k + \frac{3}{2})\lambda_2$ (với $\lambda_1 > \lambda_2$), giải tìm bậc nguyên $k$, suy ra tích quang học $2nt$ rồi chia $2t$ ra chiết suất $n$. Bước 2 (đặt lên đế $n_1$): So sánh $n$ vừa tìm với $n_1$ để xác định đúng số lần đổi pha $\pi$, thiết lập điều kiện cực tiểu rồi giải bất phương trình $380\ \text{nm} \le \lambda(k) \le 760\ \text{nm}$ cho mọi số nguyên $k$ thỏa mãn.`,
        pitfall: String.raw`Bỏ sót nghiệm vì không quét đủ mọi số nguyên $k$ trong phổ nhìn thấy $[380;\; 760]\ \text{nm}$, hoặc quên so sánh $n$ với $n_1$ để xét lại đổi pha tại mặt tiếp xúc bản đế.`,
      },
      {
        id: 'prep-phy00002-2020-2021-hk1-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Nhiễu xạ một khe với hai bước sóng: Vị trí trùng vân tối đầu tiên',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Điều kiện cực tiểu nhiễu xạ một khe & Trùng vân tối',
            formula: String.raw`a\sin\theta = k\lambda \quad (k \in \mathbb{Z}^+), \qquad k_1\lambda_1 = k_2\lambda_2 \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}`,
            condition: String.raw`Rút gọn $\lambda_2/\lambda_1$ về phân số tối giản để chọn cặp bậc nguyên dương $(k_1, k_2)$ nhỏ nhất.`,
          },
          {
            label: 'Kiểm tra điều kiện vật lý & Tọa độ trên màn',
            formula: String.raw`\sin\theta = \frac{k_1\lambda_1}{a} < 1, \qquad y = D\tan\theta \approx D\sin\theta = D\frac{k_1\lambda_1}{a}`,
            condition: String.raw`Xấp xỉ $y \approx D\sin\theta$ chỉ hợp lệ khi $\sin\theta \ll 1$; bắt buộc kiểm tra $\sin\theta < 1$ và đơn vị của $a$ trước khi kết luận.`,
          },
        ],
        quickMethod: String.raw`Nhận diện bài chiếu đồng thời hai bức xạ qua một khe hẹp hỏi vị trí trùng vân tối đầu tiên. Bước 1: Lập tỉ số tối giản $k_1/k_2 = \lambda_2/\lambda_1$ lấy cặp nguyên dương nhỏ nhất. Bước 2: Đổi $\lambda, a, D$ về mét và tính $\sin\theta = k_1\lambda_1/a$ — kiểm tra nghiêm ngặt điều kiện $|\sin\theta| < 1$ (đồng thời soi kỹ đơn vị bề rộng khe $a$ để tránh sập bẫy vô nghiệm). Bước 3: Tính $y \approx D\sin\theta$ (hoặc $D\tan\theta$ nếu góc lớn).`,
        pitfall: String.raw`Thay mù quáng vào công thức xấp xỉ $y = D k_1\lambda_1/a$ mà không kiểm tra $|\sin\theta| < 1$, hoặc nhầm điều kiện vân tối khe đơn ($k\lambda$) sang vân tối hai khe Young ($(k + 1/2)\lambda$).`,
      },
    ],
    examChecklist: [
      String.raw`Đổi đồng bộ đơn vị SI trước khi bấm máy: $\text{cm} \to 10^{-2}\ \text{m}$, $\text{mm} \to 10^{-3}\ \text{m}$, $\text{ms} \to 10^{-3}\ \text{s}$, $\text{MeV} \to 1.6 \times 10^{-13}\ \text{J}$, $\text{mT} \to 10^{-3}\ \text{T}$.`,
      String.raw`Câu 1: Vẽ rõ ký hiệu $\odot / \otimes$ cho từng cung tròn bằng quy tắc nắm tay phải trước khi cộng hay trừ.`,
      String.raw`Câu 4: Kiểm tra cả hai biên của phổ nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$ để không sót bậc nguyên nào.`,
      String.raw`Câu 5: Luôn kiểm tra điều kiện vật lý $|\sin\theta| = k_1\lambda_1/a < 1$ và rà kỹ đơn vị của bề rộng khe $a$.`,
    ],
  },

  // =========================================================================
  // 2. ĐỀ CK HK2 2019–2020 · CA 2 (5 câu · 90 phút · Ch.3–6)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2019-2020-hk2-c2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 5 câu kiểm tra bản chất so sánh định lượng: cảm ứng từ hai cung tròn (Ch.3), lực từ dây dài lên đoạn dây song song và vuông góc cần tích phân (Ch.3), mạch $RL$ kết hợp cả đóng lẫn ngắt khóa (Ch.4), bảng màu ánh sáng trắng trên bản mỏng polymer–thủy tinh (Ch.5) và phân loại bậc vân cùng đếm tổng cực đại nhiễu xạ một khe (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2019-2020-hk2-c2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'So sánh cảm ứng từ tại tâm cung tròn có hai tia thẳng hướng tâm',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ tổng hợp tại tâm O',
            formula: String.raw`\vec{B}_O = \vec{B}_{xA} + \vec{B}_{AB} + \vec{B}_{Bx'}, \qquad B_{\text{arc}} = \frac{\mu_0 I}{4\pi R}\alpha = \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}`,
            condition: String.raw`Khi đường kéo dài hai đoạn thẳng $xA, Bx'$ cùng đi qua $O$ thì $B_{xA} = B_{Bx'} = 0$; góc $\alpha$ tính theo $\text{rad}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Nêu rõ lập luận triệt tiêu hai đoạn dây thẳng vì $d\vec{l} \parallel \vec{r}$ tại tâm $O$. Bước 2: Đổi bán kính $R$ sang mét và đổi góc ở tâm từng hình sang radian để tính $B_1, B_2$ (lưu ý cùng $I, R$ thì $B$ tỉ lệ thuận với góc ở tâm $\alpha$). Bước 3: So sánh độ lớn hai kết quả và kết luận rõ ràng theo câu hỏi đề bài.`,
        pitfall: String.raw`Để nguyên góc $\alpha$ theo đơn vị độ thay vì radian trong $\frac{\mu_0 I \alpha}{4\pi R}$, hoặc cộng nhầm đóng góp dây bán vô hạn cho các đoạn thẳng đi qua tâm $O$.`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk2-c2-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Từ lực dây thẳng dài lên đoạn dây song song & vuông góc đồng phẳng',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Đoạn dây song song dòng thẳng dài',
            formula: String.raw`B_1(d) = \frac{\mu_0 I_1}{2\pi d}, \qquad F_{\parallel} = I_2 l B_1(d) = \frac{\mu_0 I_1 I_2 l}{2\pi d}`,
            condition: String.raw`Mọi điểm trên đoạn dây cách đều $I_1$ một khoảng $d$; cùng chiều hút nhau, ngược chiều đẩy nhau.`,
          },
          {
            label: 'Đoạn dây vuông góc đồng phẳng (từ trường không đều)',
            formula: String.raw`dF_{\perp} = I_2 B_1(r)\,dr, \qquad F_{\perp} = \int_{d}^{d+l} \frac{\mu_0 I_1 I_2}{2\pi r}\,dr = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\frac{d+l}{d}\right)`,
            condition: String.raw`Đầu gần cách $I_1$ đoạn $d$, đầu xa cách $d + l$; mọi vi phân lực $d\vec{F}_{\perp}$ cùng phương song song $I_1$ và cùng chiều.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Vẽ hình đồng phẳng, tự chọn chiều cụ thể cho $I_1, I_2$, dùng bàn tay phải tìm chiều $\vec{B}_1$ ($\otimes/\odot$) và bàn tay trái vẽ rõ chiều lực $\vec{F}$ cho cả hai trường hợp. Bước 2: Trường hợp song song dùng công thức đều $F_\parallel$; trường hợp vuông góc chia phần tử $dr$ và tích phân từ $d$ đến $d+l$ ra hàm $\ln$. Bước 3: So sánh hai giá trị và kết luận.`,
        pitfall: String.raw`Thay hằng số $B_1(d)$ hoặc $B_1(d + l/2)$ vào $I_2 l B$ cho đoạn dây vuông góc thay vì lấy tích phân, hoặc bấm nhầm $\log_{10}$ thay vì logarit tự nhiên $\ln$.`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk2-c2-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Mạch RL hai chế độ: Ngắt khóa (sđđ tự cảm) & Đóng khóa (năng lượng)',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: 'Đóng khóa K vs Ngắt khóa K',
            formula: String.raw`\text{Close:}\ i(t) = \frac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right), \qquad \text{Open:}\ i(t) = \frac{\varepsilon}{R}e^{-Rt/L}`,
            condition: String.raw`Hằng số thời gian $\tau_L = L/R$; đổi $1\ \text{mH} = 10^{-3}\ \text{H}$ và $1\ \mu\text{s} = 10^{-6}\ \text{s}$ trước khi tính tỉ số $Rt/L$.`,
          },
          {
            label: 'Suất điện động tự cảm & Năng lượng từ trường',
            formula: String.raw`\varepsilon_{tc}(t) = -L\frac{di}{dt}, \qquad W_m(t) = \frac{1}{2}L\left[i(t)\right]^2`,
            condition: String.raw`Khi ngắt khóa $K$, dòng giảm nên $\frac{di}{dt} < 0 \implies \varepsilon_{tc} = +\varepsilon e^{-Rt/L} > 0$.`,
          },
        ],
        quickMethod: String.raw`Đọc thật kỹ trạng thái khóa $K$ ở từng ý nhỏ vì đề trộn lẫn hai trạng thái khác nhau! Bước 1: Quy đổi SI và tính trước tỉ số không thứ nguyên $Rt/L = t/\tau_L$. Bước 2: Dùng đúng biểu thức dòng khi **ngắt** khóa lấy đạo hàm tìm $\varepsilon_{tc}$. Bước 3: Dùng đúng biểu thức dòng khi **đóng** khóa tính $i(t)$ rồi thế vào $W_m = \frac{1}{2}Li^2$.`,
        pitfall: String.raw`Lấy nhầm công thức dòng của trạng thái ngắt khóa ($e^{-Rt/L}$) thay cho trạng thái đóng khóa ($1 - e^{-Rt/L}$) ở câu tính năng lượng lưu trữ, hoặc đổi sai $\text{mH}$ và $\mu\text{s}$.`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk2-c2-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa ánh sáng trắng trên bản mỏng phủ thủy tinh & Bảng màu',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Hiệu quang lộ chế độ cả 2 mặt đổi pha (chiếu vuông góc)',
            formula: String.raw`n_0 < n < n_{\text{sub}} \implies \Delta L = 2nt`,
            condition: String.raw`Cả phản xạ mặt trên ($n_0 \to n$) và mặt dưới ($n \to n_{\text{sub}}$) đều đổi pha $\pi$ nên triệt tiêu nhau.`,
          },
          {
            label: 'Điều kiện cực đại (nhìn thấy) & cực tiểu (không nhìn thấy)',
            formula: String.raw`\text{Max:}\ \lambda = \frac{2nt}{k} \ (k \in \mathbb{Z}^+), \qquad \text{Min:}\ \lambda = \frac{2nt}{k + \frac{1}{2}} \ (k \in \mathbb{Z}_{\ge 0})`,
            condition: String.raw`Chặn $380\ \text{nm} \le \lambda \le 760\ \text{nm}$ tìm đủ mọi bậc $k$ rồi tra đối chiếu bảng 7 màu đề bài cho.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Kiểm tra thứ tự chiết suất không khí $<$ màng mỏng $<$ bản đế để khẳng định $\Delta L = 2nt$ (không có số hạng $\lambda/2$). Bước 2: Tính trước $2nt$ theo đơn vị $\text{nm}$. Bước 3: Lần lượt giải bất phương trình $380 \le \lambda(k) \le 760\ \text{nm}$ cho cực đại (màu nhìn thấy) và cực tiểu (màu không nhìn thấy), rồi đối chiếu từng $\lambda$ vào bảng bước sóng của đề để kết luận tên màu.`,
        pitfall: String.raw`Cộng thừa $\lambda/2$ như màng trong không khí khiến hai ý nhìn thấy và không nhìn thấy bị tráo ngược hoàn toàn, hoặc chỉ ghi số $\lambda$ mà quên tra tên màu theo bảng đề cho.`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk2-c2-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Nhiễu xạ một khe: Nhận dạng loại/bậc vân tại y & Đếm số cực đại',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Phân loại và xác định bậc vân tại tọa độ y',
            formula: String.raw`\tan\theta = \frac{y}{D}, \qquad \sin\theta = \frac{\tan\theta}{\sqrt{1 + \tan^2\theta}}, \qquad u = \frac{a\sin\theta}{\lambda}`,
            condition: String.raw`$u = k \in \mathbb{Z}^+$ là cực tiểu bậc $k$; $u = k + \frac{1}{2}$ ($k \in \mathbb{Z}^+$) là cực đại phụ bậc $k$.`,
          },
          {
            label: 'Tổng số cực đại nhiễu xạ quan sát được trên toàn màn',
            formula: String.raw`\left(k + \frac{1}{2}\right)\lambda < a \implies k < \frac{a}{\lambda} - \frac{1}{2}, \qquad N_{\max} = 2k_{\max} + 1`,
            condition: String.raw`Điều kiện $|\sin\theta| < 1$ tìm bậc phụ lớn nhất $k_{\max}$; cộng $1$ cho cực đại chính giữa ($k = 0$).`,
          },
        ],
        quickMethod: String.raw`Bước 1 (ý phân loại vân): Đổi $a, \lambda, y, D$ về mét, tính chính xác $\sin\theta$ từ $\tan\theta = y/D$ rồi tính tỉ số không thứ nguyên $u = a\sin\theta/\lambda$: nếu nguyên $\implies$ vân tối bậc $u$, nếu bán nguyên $k + 0.5$ $\implies$ vân sáng bậc $k$. Bước 2 (ý đếm cực đại): Giải $k < a/\lambda - 0.5$ lấy phần nguyên lớn nhất $k_{\max}$ và kết luận tổng $2k_{\max} + 1$ cực đại.`,
        pitfall: String.raw`Đọc nhầm tỉ số bán nguyên $k + 0.5$ thành "cực đại bậc $k + 1$" (cực đại phụ bậc $1$ ứng với $1.5$, bậc $2$ ứng với $2.5$, ...), và quên cộng $+1$ cực đại trung tâm khi đếm tổng số cực đại.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 2: Nhớ vẽ hình, chọn chiều $I_1, I_2$ rõ ràng và dùng tích phân hàm $\ln$ cho đoạn dây vuông góc.`,
      String.raw`Câu 3: Phân biệt chính xác ý nào khóa $K$ **ngắt** ($e^{-Rt/L}$) và ý nào khóa $K$ **đóng** ($1 - e^{-Rt/L}$).`,
      String.raw`Câu 4: Kiểm tra thứ tự chiết suất $n_0 < n < n_{\text{sub}}$ để không sai $\Delta L$, và nhớ đối chiếu bảng màu kết luận bằng chữ.`,
      String.raw`Câu 5: Với tỉ số $u = k + 0.5$ thì bậc cực đại phụ là $k$, và tổng cực đại trên màn luôn là số lẻ $2k_{\max} + 1$.`,
    ],
  },

  // =========================================================================
  // 3. ĐỀ CK HK1 2019–2020 (5 câu · 60 phút · Ch.3–6)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2019-2020-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 5 câu trong 60 phút đòi hỏi thao tác công thức chuẩn xác: vòng dây kín gồm ba cung tròn đồng tâm (Ch.3), mạch $RL$ đóng khóa (Ch.4), hệ vân tròn Newton trong không khí và chất lỏng (Ch.5), bản mỏng 2 chế độ chiết suất (Ch.5) và trùng vân tối nhiễu xạ một khe (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2019-2020-hk1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ của mạch kín gồm nhiều cung tròn đồng tâm',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Đóng góp từng cung tròn & Tổng hợp tại tâm P',
            formula: String.raw`B_i = \frac{\mu_0 I}{4\pi R_i}\theta_i, \qquad \vec{B}_P = \sum_{i} \vec{B}_i`,
            condition: String.raw`Các đoạn thẳng hướng tâm nối giữa các cung đều có $d\vec{l} \parallel \vec{r}$ nên cho cảm ứng từ bằng $0$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đếm đủ các đoạn thẳng hướng tâm (triệt tiêu $B = 0$) và các cung tròn đồng tâm kèm bán kính tương ứng theo $r$ và góc ở tâm $\theta_i$ ($\text{rad}$). Bước 2: Đi theo chiều dòng điện dọc theo vòng kín, xác định chiều quay quanh tâm $P$ ($\odot$ hay $\otimes$) của từng cung để quyết định cộng hay trừ tương ứng. Bước 3: Rút gọn tổng đại số dưới dạng phân số theo $\frac{\mu_0 I}{r}$ trước rồi mới thay số để tránh sai số làm tròn.`,
        pitfall: String.raw`Cộng hoặc trừ sai dấu giữa các cung do không xác định chiều quay từng cung quanh tâm $P$, hoặc đọc sai hệ số bán kính và góc của từng cung ($90^\circ = \pi/2$ so với $180^\circ = \pi$).`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Mạch RL đóng khóa: Suất điện động tự cảm & Năng lượng tại hằng số thời gian',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: 'Hằng số thời gian & Suất điện động tự cảm',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad \varepsilon_{tc}(t) = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Áp dụng cho dòng đóng khóa $i(t) = \frac{\varepsilon}{R}(1 - e^{-t/\tau_L})$; đổi $\text{ms} \to \text{s}$ trước khi chia $\tau_L$.`,
          },
          {
            label: 'Năng lượng từ trường tức thời',
            formula: String.raw`W_m(t) = \frac{1}{2}L\left[i(t)\right]^2 = \frac{1}{2}L\left(\frac{\varepsilon}{R}\right)^2\left(1 - e^{-t/\tau_L}\right)^2`,
            condition: String.raw`Thay đúng $t/\tau_L = 1$ khi đề hỏi tại mốc $t = \tau_L$; đơn vị năng lượng là $\text{J}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Tính ngay $\tau_L = L/R$ và kiểm tra xem mốc thời gian câu (a) có trùng với $\tau_L$ hay không. Bước 2: Lấy đạo hàm $i(t)$ thu được $\varepsilon_{tc} = -\varepsilon e^{-t/\tau_L}$ (ghi rõ cả dấu âm và độ lớn $|\varepsilon_{tc}|$). Bước 3: Tính $i(\tau_L)$ và thế vào $W_m = \frac{1}{2}Li^2$.`,
        pitfall: String.raw`Quên đổi $\text{ms} \to \text{s}$ khi tính số mũ $t/\tau_L$, hoặc quên bình phương thừa số $(1 - e^{-1})$ trong công thức năng lượng từ trường.`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk1-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Hệ vân tròn Newton trong không khí & Đổ chất lỏng vào khe',
        relatedTopicId: 'PHY00002-c5-t4',
        coreFormulas: [
          {
            label: 'Bán kính vân tối và vân sáng trong môi trường chiết suất n',
            formula: String.raw`r_{t,k} = \sqrt{\frac{k R\lambda}{n}} \ (k = 0, 1, 2, \dots), \qquad r_{s,k} = \sqrt{\frac{\left(k + \frac{1}{2}\right)R\lambda}{n}} \ (k = 0, 1, 2, \dots)`,
            condition: String.raw`Quy ước tâm tiếp xúc là vân tối $k = 0$ (không khí $n = 1$; đổ chất lỏng thỏa $1 < n < n_{\text{glass}}$ giữ nguyên đốm tối tâm).`,
          },
          {
            label: 'Chiết suất chất lỏng từ bán kính vân co lại',
            formula: String.raw`r'_{t,k} = \frac{r_{t,k}}{\sqrt{n}} \implies n = \left(\frac{r_{t,k}}{r'_{t,k}}\right)^2 = \frac{k R\lambda}{\left(r'_{t,k}\right)^2}`,
            condition: String.raw`Đổi đồng nhất $R, \lambda, r'$ sang mét; kiểm tra hợp lý $1 < n < n_{\text{glass}} \approx 1.5$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Xác định chính xác chỉ số $k$ theo quy ước tâm là vân tối $k = 0$: **vân tối thứ $m$** ứng với **$k = m$**, còn **vân sáng thứ $m$** ứng với **$k = m - 1$** (tức thừa số $m - \frac{1}{2}$). Bước 2: Thế $n = 1$ tìm $r_{sm}, r_{tm}$ trong không khí. Bước 3: Khi đổ chất lỏng, rút ngay $n = kR\lambda/(r'_{t,k})^2$ (hoặc bình phương tỉ số bán kính trước và sau khi đổ chất lỏng).`,
        pitfall: String.raw`Lệch 1 bậc ở vân sáng: lấy nhầm $k = m$ (thừa số $m + \frac{1}{2}$) thay vì $k = m - 1$ (thừa số $m - \frac{1}{2}$) cho vân sáng thứ $m$ — luôn nhớ không có vân sáng tại tâm!`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa bản mỏng: Tìm chiết suất trong không khí & Đặt trên đế',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Trong không khí (1 mặt đổi pha) — Hai cực đại liên tiếp',
            formula: String.raw`2nt = \left(k + \frac{1}{2}\right)\lambda_1 = \left(k + \frac{3}{2}\right)\lambda_2 \qquad (\lambda_1 > \lambda_2)`,
            condition: String.raw`Chiếu vuông góc với $n_0 = 1 < n > 1$; giải tìm $k \in \mathbb{Z}_{\ge 0}$, suy ra $2nt$ rồi $n = \frac{2nt}{2t}$.`,
          },
          {
            label: String.raw`Đặt trên bản đế $n_1$: so sánh $n$ với $n_1$ để lập điều kiện cực tiểu`,
            formula: String.raw`1 < n < n_1 \implies \Delta L = 2nt, \qquad \lambda = \frac{2nt}{k + \frac{1}{2}} \in [380;\; 760]\ \text{nm}`,
            condition: String.raw`Nếu $1 < n < n_1$ thì cả hai mặt đều đổi pha $\pi$; nếu $n > n_1$ thì cực tiểu là $2nt = k\lambda$. Thử hết mọi số nguyên $k$ trong phổ nhìn thấy.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Dùng hai bước sóng phản xạ mạnh liên tiếp trong không khí để lập phương trình bậc nhất tìm $k$ và tích $2nt$, từ đó tính $n$. Bước 2: Khi đặt lớp mỏng lên bản vật liệu chiết suất $n_1$, so sánh $n$ với $n_1$ để chọn đúng biểu thức $\Delta L$ và điều kiện bị thiếu (cực tiểu). Bước 3: Giải bất phương trình chặn $k$ trong $[380;\; 760]\ \text{nm}$ để liệt kê đủ mọi bước sóng thỏa mãn.`,
        pitfall: String.raw`Ở câu (b) không mặc định kết quả trùng hay khác câu (a); phải so sánh $n$ với $n_1$ và giải đầy đủ bất phương trình $380 \le \lambda(k) \le 760\ \text{nm}$ cho mọi số nguyên $k$.`,
      },
      {
        id: 'prep-phy00002-2019-2020-hk1-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Nhiễu xạ qua một khe hẹp: Trùng nhau đầu tiên của hai vân tối',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Trùng cực tiểu nhiễu xạ khe đơn & Tọa độ góc nhỏ',
            formula: String.raw`a\sin\theta = k_1\lambda_1 = k_2\lambda_2 \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}, \qquad y \approx D\sin\theta = D\frac{k_1\lambda_1}{a}`,
            condition: String.raw`$k_1, k_2 \in \mathbb{Z}^+$ tối giản; kiểm tra $\sin\theta = \frac{k_1\lambda_1}{a} \ll 1$ trước khi dùng $y \approx D\sin\theta$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Rút gọn $\lambda_2/\lambda_1$ thành phân số tối giản để tìm cặp bậc nguyên dương nhỏ nhất $(k_1, k_2)$ (bước sóng lớn hơn đi với bậc nhỏ hơn). Bước 2: Đổi $\lambda_1, a, D$ sang mét, tính $\sin\theta = k_1\lambda_1/a$, kiểm tra góc nhỏ ($\sin\theta \ll 1$). Bước 3: Tính $y = D\sin\theta$ và đổi ra $\text{mm}$ cho gọn.`,
        pitfall: String.raw`Đảo ngược tỉ số thành $k_1/k_2 = \lambda_1/\lambda_2$ hoặc đổi nhầm đơn vị bề rộng khe ($\text{mm} = 10^{-3}\ \text{m}$) và bước sóng ($\text{nm} = 10^{-9}\ \text{m}$).`,
      },
    ],
    examChecklist: [
      String.raw`Đề 60 phút gồm 5 câu — giữ nhịp khoảng 10–11 phút mỗi câu, ưu tiên rút gọn biểu thức chữ ở Câu 1 trước khi thế số thập phân.`,
      String.raw`Câu 3 (Newton): Phân biệt chắc chắn vân tối thứ $m$ ($k = m$) với vân sáng thứ $m$ ($k = m - 1$, dùng $m - 0.5$).`,
      String.raw`Câu 4 (Bản mỏng): So sánh $n$ với $n_1$ khi đặt lên bản đế và kiểm tra đủ mọi bậc $k$ nằm trong $[380;\; 760]\ \text{nm}$.`,
      String.raw`Câu 5 (Khe đơn): Kiểm tra nhanh $k_1\lambda_1 = k_2\lambda_2$ và điều kiện góc nhỏ $\sin\theta \ll 1$ trước khi tính $y$.`,
    ],
  },

  // =========================================================================
  // 4. ĐỀ CK HK3 (HK HÈ) 2018–2019 (5 câu · 90 phút · Câu 1 ngoài CK 50%)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2018-2019-hk3',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề HK Hè 5 câu: **Câu 1 thuộc Chương 1–2 Tĩnh điện học (ngoài phạm vi CK 50% năm nay — có thể bỏ qua khi ôn CK)**; 4 câu còn lại bám sát trọng tâm Chương 3–6: dây uốn tổ hợp (Ch.3), thanh trượt trong từ trường nghiêng góc (Ch.4), váng dầu trên nước (Ch.5) và nhiễu xạ một khe **chế độ góc lớn** (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2018-2019-hk3-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Tĩnh điện học vật dẫn cầu (Ngoài phạm vi CK 50% năm nay — Ch.1–2)',
        coreFormulas: [
          {
            label: 'Định lý Gauss đối xứng cầu & Điện trường vật dẫn cầu',
            formula: String.raw`\oint_{(S)} \vec{E}\cdot d\vec{S} = \frac{q_{\text{in}}}{\varepsilon_0} \implies E(r) = k_e\frac{q_{\text{in}}}{r^2}`,
            condition: String.raw`Hằng số Coulomb $k_e = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$; trong lòng thành kim loại cân bằng tĩnh điện có $\vec{E} = \vec{0}$.`,
          },
          {
            label: 'Điện tích hưởng ứng & Chồng chất điện thế hệ cầu đồng tâm',
            formula: String.raw`q_{\text{in}} = -q_0, \quad q_{\text{out}} = Q - q_{\text{in}}, \qquad V(r) = k_e\sum_{i}\frac{q_i}{\max(r, R_i)}`,
            condition: String.raw`Chọn gốc điện thế $V(\infty) = 0$; điện tích quả cầu cô lập ban đầu $q_0 = V_0 R_1 / k_e$.`,
          },
        ],
        quickMethod: String.raw`**Lưu ý phạm vi:** Đây là câu Tĩnh điện học (Chương 1–2) của đề tổng hợp HK Hè trước đây, **nằm ngoài phạm vi CK - 50% năm nay (chỉ thi Chương 3–6)**, nên bạn hoàn toàn có thể bỏ qua khi luyện đề cuối kỳ. Nếu muốn tham khảo thêm: tìm $q_0$ của quả cầu từ điện thế ban đầu $V_0$, dùng điều kiện $\vec{E} = \vec{0}$ trong thành vỏ cầu suy ra điện tích hưởng ứng $q_{\text{in}}, q_{\text{out}}$, rồi dùng Định lý Gauss cho $E$ và cộng chồng chất cho $V$.`,
        pitfall: String.raw`Nhầm rằng điện thế trên bề mặt quả cầu bên trong vẫn giữ nguyên $V_0$ sau khi lồng vào vỏ cầu — thực ra **điện tích $q_0$** bảo toàn còn điện thế thay đổi do cộng thêm điện thế của các lớp $q_{\text{in}}, q_{\text{out}}$ trên vỏ cầu.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk3-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Vectơ cảm ứng từ của dây uốn gồm cung tròn & hai tia nửa vô hạn',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cung tròn & Tia thẳng nửa vô hạn tiếp tuyến tại đầu mút',
            formula: String.raw`B_{\text{arc}} = \frac{\mu_0 I}{4\pi R}\theta, \qquad B_{\text{ray,1}} = \frac{\mu_0 I}{4\pi R}`,
            condition: String.raw`Tia tiếp tuyến có đầu mút vuông góc bán kính $OA = R$ nên cho đúng một nửa cảm ứng từ dây vô hạn.`,
          },
          {
            label: 'Tia thẳng nửa vô hạn lệch góc (hình chiếu H nằm ngoài tia)',
            formula: String.raw`d = R\cos\alpha, \qquad B_{\text{ray,2}} = \frac{\mu_0 I}{4\pi d}(1 - \sin\alpha) = \frac{\mu_0 I}{4\pi R}\,\frac{1 - \sin\alpha}{\cos\alpha}`,
            condition: String.raw`Hạ đường vuông góc $OH \perp$ đường thẳng chứa tia; $\alpha = \angle BOH$ khi tia dừng lại trước chân đường vuông góc $H$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đọc kỹ đề hỏi **vector cảm ứng từ** (phải nêu đủ phương, chiều $\otimes/\odot$ và độ lớn). Bước 2: Tách dây thành 3 phần liên tiếp theo chiều mũi tên dòng điện: cung tròn lớn (góc $2\pi - \alpha$), tia tiếp tuyến và tia lệch góc. Bước 3: Xác định dấu $\odot/\otimes$ từng thành phần bằng quy tắc bàn tay phải, tính đúng khoảng cách vuông góc $d = R\cos\alpha$ cho tia thứ ba, rồi tổng hợp đại số.`,
        pitfall: String.raw`Lấy nhầm khoảng cách từ tâm $O$ đến tia lệch góc là $R$ thay vì $R\cos\alpha$, hoặc cộng/trừ sai dấu do không xác định chiều $\odot / \otimes$ riêng cho từng thành phần.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk3-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Thanh dẫn trượt trong từ trường nghiêng góc: Vận tốc, lực kéo & công',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Thành phần từ trường vuông góc khung & Dòng điện cảm ứng',
            formula: String.raw`B_{\perp} = B\sin\beta, \qquad |\varepsilon_c| = B_{\perp} l v, \qquad I_c = \frac{B_{\perp} l v}{R}`,
            condition: String.raw`Với $\beta$ là góc giữa $\vec{B}$ và **mặt phẳng khung dây** (nên góc với pháp tuyến là $90^\circ - \beta \implies \cos(90^\circ - \beta) = \sin\beta$).`,
          },
          {
            label: 'Lực kéo duy trì vận tốc đều & Công cơ học',
            formula: String.raw`F = F_A\sin\beta = I_c l B_{\perp} = \frac{B_{\perp}^2 l^2 v}{R}, \qquad A = F v t = I_c^2 R t`,
            condition: String.raw`Chiếu lực Ampère $F_A = I_c l B$ lên phương chuyển động dọc ray; kiểm tra chéo bằng bảo toàn năng lượng $A = Q_J$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Chuyển ngay góc giữa $\vec{B}$ và mặt phẳng khung thành thành phần vuông góc $B_\perp = B\sin\beta$. Bước 2 (ý vận tốc): Từ $I_c = B_\perp l v / R$ rút $v$. Bước 3 (ý lực kéo và công): Tính $I_{c2}$ ở vận tốc mới, chiếu lực từ cản lên phương ray $F = I_{c2} l B\sin\beta = I_{c2} l B_\perp$ rồi tính công $A = F v_2 t$, đối chiếu ngay với nhiệt lượng $I_{c2}^2 R t$ để tự kiểm tra.`,
        pitfall: String.raw`Nhầm $\cos\beta$ thay vì $\sin\beta$ khi đề cho góc hợp với **mặt phẳng khung**, và đặc biệt quên chiếu lực từ toàn phần $I_c l B$ lên phương ray (thiếu thêm một thừa số $\sin\beta$, làm công cơ học không khớp nhiệt lượng Joule!).`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk3-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa trên váng dầu nổi trên mặt nước (Chế độ 1 mặt đổi pha)',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Hiệu quang lộ & Bề dày tối thiểu cho cực đại phản xạ',
            formula: String.raw`n_0 < n > n_1 \implies \Delta L = 2nd + \frac{\lambda}{2}, \qquad 2nd = \left(k + \frac{1}{2}\right)\lambda \implies d_{\min} = \frac{\lambda}{4n}`,
            condition: String.raw`Chỉ mặt trên (không khí $\to$ dầu) đổi pha $\pi$, mặt dưới (dầu $\to$ nước) không đổi pha; $d_{\min}$ ứng với $k = 0$.`,
          },
          {
            label: 'Điều kiện cực tiểu (không quan sát được)',
            formula: String.raw`2nd = k\lambda \implies \lambda = \frac{2nd}{k} \qquad (k \in \mathbb{Z}^+)`,
            condition: String.raw`Đổi $d$ sang $\text{nm}$ ($1\ \mu\text{m} = 1000\ \text{nm}$) và lọc trong phổ nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: So sánh bộ ba chiết suất $n_0 < n > n_1$ để xác nhận đúng chế độ 1 mặt đổi pha ($\Delta L = 2nd + \lambda/2$). Bước 2: Ý tìm bề dày nhỏ nhất nhìn thấy $\lambda$ dùng cực đại với $k = 0$ ($d_{\min} = \lambda/(4n)$). Bước 3: Ý tìm bước sóng không thấy khi biết $d$ dùng cực tiểu $2nd = k\lambda$ và chặn $k$ trong $[380;\; 760]\ \text{nm}$.`,
        pitfall: String.raw`Nhầm thứ tự chiết suất dầu–nước nên bỏ mất $\lambda/2$, dẫn đến tính nhầm $d_{\min} = \lambda/(2n)$ và đảo lộn điều kiện cực tiểu ở câu (b).`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk3-i5',
        questionRefs: 'Câu 5',
        topicTitle: 'Nhiễu xạ qua một khe hẹp ở chế độ góc lớn (tan θ → sin θ)',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Từ bề rộng vân sáng trung tâm đến góc nhiễu xạ chính xác',
            formula: String.raw`y_1 = \frac{\Delta y_0}{2}, \qquad \tan\theta_1 = \frac{y_1}{D}, \qquad \sin\theta_1 = \frac{\tan\theta_1}{\sqrt{1 + \tan^2\theta_1}}`,
            condition: String.raw`Bắt buộc chuyển $\tan\theta_1 \to \sin\theta_1$ khi $\theta_1 > 10^\circ$ (không được dùng xấp xỉ $\sin\theta \approx \tan\theta$).`,
          },
          {
            label: 'Điều kiện cực tiểu bậc nhất tìm bước sóng',
            formula: String.raw`a\sin\theta_1 = \lambda`,
            condition: String.raw`Đổi $a$ ($\mu\text{m} \to 10^{-6}\ \text{m}$) và $\Delta y_0$ ($\text{cm} \to 10^{-2}\ \text{m}$) về chuẩn SI trước khi tính.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Chia đôi $\Delta y_0$ để lấy tọa độ cực tiểu bậc nhất $y_1 = \Delta y_0/2$. Bước 2: Tính $\tan\theta_1 = y_1/D$; nếu góc $\theta_1 \gtrsim 10^\circ$ thì không dùng xấp xỉ góc nhỏ mà bắt buộc tính chính xác $\sin\theta_1 = \tan\theta_1/\sqrt{1 + \tan^2\theta_1}$. Bước 3: Thay vào $a\sin\theta_1 = \lambda$ để tìm bước sóng chính xác.`,
        pitfall: String.raw`Áp dụng máy móc công thức góc nhỏ $\lambda \approx a\Delta y_0/(2D)$ khi $\theta_1$ không còn nhỏ (gây sai số đáng kể), hoặc quên chia đôi $\Delta y_0$ nên kết quả gấp đôi bước sóng thật.`,
      },
    ],
    examChecklist: [
      String.raw`Nếu luyện sát đề **CK 50% (Chương 3–6)**, bạn có thể tập trung toàn lực vào Câu 2–5 và xem Câu 1 như phần đọc thêm.`,
      String.raw`Câu 2: Kết luận đủ 3 yếu tố của vectơ $\vec{B}_O$: phương, chiều ($\odot/\otimes$) và độ lớn.`,
      String.raw`Câu 3: Kiểm tra chéo bài lực kéo thanh trượt bằng cân bằng năng lượng $F v t = I_c^2 R t$.`,
      String.raw`Câu 5: Luôn kiểm tra độ lớn $\tan\theta_1 = y_1/D$ trước khi quyết định dùng $\sin\theta \approx \tan\theta$ hay công thức chính xác $\sin\theta = \frac{\tan\theta}{\sqrt{1 + \tan^2\theta}}$.`,
    ],
  },

  // =========================================================================
  // 5. ĐỀ CK HK2 2018–2019 · CA 2 (4 câu · 90 phút · Ch.3–6)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2018-2019-hk2-c2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 7,
    summary: String.raw`Đề 4 câu gọn nhưng nhiều bẫy tinh tế: giải ngược vị trí trên trục vòng dây tròn với lũy thừa $3/2$ (Ch.3), mạch $RL$ mở khóa và quy ước năng lượng từ trường (Ch.4), bản mỏng bắt đầu bằng bước sóng **còn thiếu** (Ch.5) và bề rộng vân sáng **phụ liền kề** vân trung tâm (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2018-2019-hk2-c2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ trên trục vòng dây tròn & Bài toán ngược tìm tọa độ x',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ tại tâm và trên trục vòng dây tròn',
            formula: String.raw`B_0 = \frac{\mu_0 I}{2R}, \qquad B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} = \frac{B_0}{\left(1 + \frac{x^2}{R^2}\right)^{3/2}}`,
            condition: String.raw`Khi bán kính $R$ chứa nhân tử $\pi$, rút gọn $\pi$ với $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$ ngay khi tính $B_0$.`,
          },
          {
            label: 'Lập tỉ số giải ngược tọa độ trên trục',
            formula: String.raw`\frac{B_2}{B_1} = \left(\frac{R^2 + x_1^2}{R^2 + x_2^2}\right)^{3/2} \implies \frac{R^2 + x_1^2}{R^2 + x_2^2} = \left(\frac{B_2}{B_1}\right)^{2/3}`,
            condition: String.raw`Nghiệm $x_2 = \pm|x_2|$ cho 2 vị trí đối xứng hai phía mặt phẳng vòng dây.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đổi $R$ sang mét và tính $B_0 = \mu_0 I / (2R)$, sau đó thế tỉ số $x_1/R$ vào $B(x)$ để tính $B_1$ gọn nhất. Bước 2: Ở ý tìm $x_2$, lập tỉ số $B_2/B_1$ để khử $\mu_0, I$, nâng lũy thừa $2/3$ hai vế (nhớ có căn bậc ba!), rồi rút $|x_2|$ và kết luận đủ hai vị trí đối xứng qua tâm $O$.`,
        pitfall: String.raw`Khử sai lũy thừa $3/2$ thành căn bậc hai hoặc chia đôi $x_1$ thay vì nâng lũy thừa $2/3$, và quên nêu có $2$ điểm đối xứng $\pm x_2$ trên trục vòng dây.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk2-c2-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Mạch RL mở khóa: Suất điện động tự cảm & Năng lượng từ trường',
        relatedTopicId: 'PHY00002-c4-t4',
        coreFormulas: [
          {
            label: 'Dòng điện giảm & Suất điện động tự cảm khi mở khóa K',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad i(t) = \frac{\varepsilon}{R}e^{-t/\tau_L}, \qquad \varepsilon_{tc}(t) = -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Khi mở khóa, dòng giảm ($\frac{di}{dt} < 0$) nên $\varepsilon_{tc} > 0$ cùng chiều dòng ban đầu.`,
          },
          {
            label: 'Năng lượng từ trường tức thời vs Nhiệt lượng tích lũy',
            formula: String.raw`W_m(t) = \frac{1}{2}L\left[i(t)\right]^2 = W_0 e^{-2t/\tau_L}, \qquad \Delta W = W_0\left(1 - e^{-2t/\tau_L}\right)`,
            condition: String.raw`Với $W_0 = \frac{1}{2}L(\varepsilon/R)^2$; chú ý bình phương làm số mũ nhân đôi thành $-2t/\tau_L$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Tính $\tau_L = L/R$ (đổi ra $\text{ms}$ nếu $t$ cho theo $\text{ms}$) và rút tỉ số $t/\tau_L$. Bước 2: Đạo hàm hàm giảm $i(t)$ ra $\varepsilon_{tc} = \varepsilon e^{-t/\tau_L}$. Bước 3: Theo quy ước bài giảng Chương 4 HCMUS, tính trực tiếp $W_m(t) = \frac{1}{2}L[i(t)]^2$ tại mốc $t$ đề hỏi (đồng thời có thể ghi chú thêm phần nhiệt lượng đã tiêu tán $\Delta W = W_0 - W_m(t)$ để bài làm tuyệt đối chặt chẽ).`,
        pitfall: String.raw`Quên nhân đôi số mũ khi bình phương $e^{-t/\tau_L}$ trong $W_m = \frac{1}{2}Li^2$ (phải thành $e^{-2t/\tau_L}$), hoặc đổi sai $\text{ms} \to \text{s}$.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk2-c2-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Giao thoa bản mỏng: Đo chiết suất từ cực tiểu & Phủ trên đế dẫn điện',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Trong không khí — Điều kiện cực tiểu (bước sóng còn thiếu)',
            formula: String.raw`n_0 < n > n_0 \implies \Delta L = 2nt + \frac{\lambda}{2} \implies 2nt = k\lambda \quad (k \in \mathbb{Z}^+)`,
            condition: String.raw`Với hai bước sóng còn thiếu liên tiếp $\lambda_1 > \lambda_2$: $k\lambda_1 = (k + 1)\lambda_2$.`,
          },
          {
            label: String.raw`Đặt trên bản đế $n_1$: so sánh $n$ với $n_1$ (điều kiện cực đại)`,
            formula: String.raw`1 < n < n_1 \implies \Delta L = 2nt \implies 2nt = k\lambda \implies \lambda = \frac{2nt}{k}`,
            condition: String.raw`Nếu $1 < n < n_1$, cả hai mặt đều đổi pha $\pi$ nên cực đại là $2nt = k\lambda$; nếu $n > n_1$, giữ $2nt = (k + \frac{1}{2})\lambda$. Lọc mọi $k$ trong $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
          },
        ],
        quickMethod: String.raw`Đọc cực kỹ từ khóa đảo ngược so với các đề quen thuộc! Bước 1 (trong không khí): Đề cho hai bước sóng **còn thiếu** (cực tiểu phản xạ) $\implies$ đặt $2nt = k\lambda$, giải $k\lambda_1 = (k+1)\lambda_2$ tìm $k, 2nt$ và $n$. Bước 2 (đặt trên đế $n_1$): So sánh $n$ với $n_1$ để chọn đúng điều kiện **quan sát thấy** (cực đại), rồi chặn toàn bộ số nguyên $k$ trong $[380;\; 760]\ \text{nm}$.`,
        pitfall: String.raw`Đọc lướt theo thói quen đề khác nên dùng nhầm công thức cực đại $2nt = (k + \frac{1}{2})\lambda$ ở câu (a) dù đề ghi rõ các tia **còn thiếu**, hoặc bỏ sót nghiệm vì không quét đủ mọi số nguyên $k$ trong $[380;\; 760]\ \text{nm}$.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk2-c2-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Nhiễu xạ một khe: Bề rộng vân sáng phụ liền kề vân trung tâm',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: String.raw`Vị trí cực tiểu & Bề rộng cực đại phụ bậc $k \ge 1$`,
            formula: String.raw`a\sin\theta_k = k\lambda \implies y_k \approx k\frac{\lambda D}{a}, \qquad \Delta y_1 = y_2 - y_1 = \frac{\lambda D}{a} = \frac{\Delta y_0}{2}`,
            condition: String.raw`Kiểm tra góc nhỏ $\sin\theta_2 = \frac{2\lambda}{a} \ll 1$; mọi vân sáng phụ bậc $k \ge 1$ rộng bằng một nửa vân sáng trung tâm.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Xác định biên giới hình học của vân sáng liền kề vân sáng trung tâm (cực đại phụ bậc $1$): nó bị kẹp giữa cực tiểu bậc $1$ ($y_1$) và cực tiểu bậc $2$ ($y_2$). Bước 2: Kiểm tra $\sin\theta_2 = 2\lambda/a \ll 1$ để hợp lệ hóa xấp xỉ góc nhỏ. Bước 3: Tính $\Delta y_1 = y_2 - y_1 = \lambda D / a$ sau khi đổi mọi đại lượng sang mét.`,
        pitfall: String.raw`Tính nhầm bề rộng vân sáng **trung tâm** $\Delta y_0 = \frac{2\lambda D}{a}$ thay vì bề rộng vân sáng **liền kề** ($\Delta y_1 = \frac{\lambda D}{a}$), làm kết quả sai gấp đôi!`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: Nhớ nâng lũy thừa $2/3$ khi giải tìm tọa độ $x_2$ từ phương trình $(R^2 + x^2)^{3/2}$.`,
      String.raw`Câu 2: Kiểm tra lũy thừa mũ $-2t/\tau_L$ trong công thức năng lượng $W_m = \frac{1}{2}Li^2$ khi mở khóa $K$.`,
      String.raw`Câu 3: Gạch chân rõ chữ **"còn thiếu"** (cực tiểu) ở ý (a) và **"quan sát thấy"** (cực đại) ở ý (b).`,
      String.raw`Câu 4: Phân biệt chắc chắn bề rộng vân sáng trung tâm ($2\lambda D/a$) với bề rộng vân sáng phụ liền kề ($\lambda D/a$).`,
    ],
  },

  // =========================================================================
  // 6. ĐỀ CK HK2 2018–2019 · CA 1 (4 câu · 90 phút · Ch.3–6)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2018-2019-hk2-c1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 7,
    summary: String.raw`Đề 4 câu chuẩn cấu trúc 3–2–3–2 điểm: cảm ứng từ trên trục vòng dây tròn và tỷ lệ dòng điện (Ch.3), mạch $RL$ đóng khóa (Ch.4), giao thoa bản mỏng trong không khí và trên đế nhôm (Ch.5) và tìm bước sóng từ cực tiểu bậc nhất nhiễu xạ một khe (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2018-2019-hk2-c1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ trên trục vòng tròn & Tỉ lệ theo dòng điện',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Liên hệ $B(x)$ theo cảm ứng từ tại tâm $B_0$`,
            formula: String.raw`B_0 = \frac{\mu_0 I}{2R}, \qquad B(x) = \frac{B_0}{\left(1 + \frac{x^2}{R^2}\right)^{3/2}}`,
            condition: String.raw`Nếu $x$ và $R$ cùng đơn vị và cùng chứa $\pi$, tỉ số $x/R$ triệt tiêu gọn cả đơn vị lẫn $\pi$.`,
          },
          {
            label: 'Tỉ lệ thuận theo cường độ dòng điện tại vị trí cố định',
            formula: String.raw`B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} \propto I \implies \frac{I_2}{I_1} = \frac{B_2}{B_1}`,
            condition: String.raw`Áp dụng khi giữ nguyên hình học ($R, x$ không đổi) và chỉ thay đổi cường độ dòng điện.`,
          },
        ],
        quickMethod: String.raw`Bước 1 (ý tính $B_1$): Rút tỉ số $x/R$ rồi thế thẳng vào $B_1 = B_{01}(1 + x^2/R^2)^{-3/2}$ mà chưa cần tính trung gian $I_1$. Bước 2 (ý tìm $I_2$): Đổi $R \to \text{m}$ để tìm dòng ban đầu $I_1 = 2R B_{01}/\mu_0$, sau đó dùng ngay tính tuyến tính $B(x) \propto I$ để suy ra $I_2 = (B_2/B_1)I_1$.`,
        pitfall: String.raw`Quên lũy thừa $3/2$ ở mẫu số $(1 + x^2/R^2)^{3/2}$, hoặc quên đổi $R$ từ $\text{cm}$ sang $\text{m}$ khi giải $I_1$ từ $B_{01}$ (lệch $100$ lần).`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk2-c1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Mạch RL đóng khóa: Suất điện động tự cảm & Năng lượng từ trường',
        relatedTopicId: 'PHY00002-c4-t3',
        coreFormulas: [
          {
            label: 'Hằng số thời gian & Suất điện động tự cảm khi đóng K',
            formula: String.raw`\tau_L = \frac{L}{R}, \qquad i(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right), \qquad \varepsilon_{tc}(t) = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}`,
            condition: String.raw`Đồng bộ đơn vị thời gian $\text{ms} \to 10^{-3}\ \text{s}$ trước khi thay vào $t/\tau_L$.`,
          },
          {
            label: String.raw`Năng lượng từ trường tại thời điểm $t = \tau_L$`,
            formula: String.raw`W_m(\tau_L) = \frac{1}{2}L\left[i(\tau_L)\right]^2 = \frac{1}{2}L\left[\frac{\varepsilon}{R}\left(1 - e^{-1}\right)\right]^2`,
            condition: String.raw`Đơn vị $\text{J}$; tại $t = \tau_L$ thì dòng tức thời mới đạt khoảng $63.2\%$ dòng cực đại.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Tính ngay $\tau_L = L/R$ và đối chiếu với mốc thời gian ở câu (a). Bước 2: Viết rõ phép đạo hàm $\varepsilon_{tc} = -L\,di/dt = -\varepsilon e^{-t/\tau_L}$ rồi thế số. Bước 3: Tính dòng điện tức thời $i(\tau_L)$ rồi thay vào $W_m = \frac{1}{2}Li^2$.`,
        pitfall: String.raw`Thay nhầm dòng bão hòa $I_0 = \varepsilon/R$ vào công thức $W_m$ thay vì dòng tức thời $i(\tau_L) = I_0(1 - e^{-1})$, hoặc quên đổi $\text{ms}$ sang $\text{s}$.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk2-c1-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Giao thoa bản mỏng: Tìm chiết suất trong không khí & Cực tiểu trên đế',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Màng trong không khí — Cực đại phản xạ hai bậc liên tiếp',
            formula: String.raw`1 < n > 1 \implies \Delta L = 2nt + \frac{\lambda}{2}, \qquad 2nt = \left(k + \frac{1}{2}\right)\lambda_1 = \left(k + \frac{3}{2}\right)\lambda_2`,
            condition: String.raw`Giải phương trình tuyến tính tìm bậc nguyên $k$ (với $\lambda_1 > \lambda_2$), suy ra $2nt$ và $n$.`,
          },
          {
            label: String.raw`Đặt lên bản đế $n_1$: so sánh $n$ với $n_1$ (các bước sóng còn thiếu)`,
            formula: String.raw`1 < n < n_1 \implies \Delta L = 2nt, \qquad \lambda = \frac{2nt}{k + \frac{1}{2}} \in [380;\; 760]\ \text{nm}`,
            condition: String.raw`Nếu $1 < n < n_1$, cả hai mặt đều đổi pha $\pi$ nên điều kiện cực tiểu là $2nt = (k + \frac{1}{2})\lambda$; nếu $n > n_1$, cực tiểu là $2nt = k\lambda$.`,
          },
        ],
        quickMethod: String.raw`Bước 1 (trong không khí): Dùng hai bước sóng phản xạ mạnh liên tiếp lập hệ giải $k \implies 2nt \implies n$. Bước 2 (trên đế $n_1$): So sánh $n$ với $n_1$ để xác định đúng số lần đổi pha $\pi$, thiết lập điều kiện cực tiểu rồi giải bất phương trình phổ nhìn thấy $380 \le \lambda(k) \le 760\ \text{nm}$ cho mọi số nguyên $k$.`,
        pitfall: String.raw`Bỏ sót nghiệm vì không quét đủ mọi số nguyên $k$ trong $[380;\; 760]\ \text{nm}$, hoặc quên so sánh $n$ với $n_1$ để xét lại đổi pha tại mặt tiếp xúc bản đế.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk2-c1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Nhiễu xạ qua một khe hẹp: Tìm bước sóng từ cực tiểu bậc nhất',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Điều kiện cực tiểu bậc nhất & Xấp xỉ góc nhỏ',
            formula: String.raw`a\sin\theta_1 = \lambda, \qquad \tan\theta_1 = \frac{y_1}{D} \ll 1 \implies \lambda \approx \frac{a y_1}{D}`,
            condition: String.raw`$y_1$ là khoảng cách từ **tâm vân sáng trung tâm** đến **vân tối thứ nhất**; đổi toàn bộ $a, y_1, D$ sang mét.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đọc kỹ xem đề cho trực tiếp khoảng cách $y_1$ từ tâm đến vân tối thứ nhất hay cho cả bề rộng vân sáng trung tâm ($2y_1$). Bước 2: Đổi $y_1$ sang mét, kiểm tra $\tan\theta_1 = y_1/D \ll 1$ để khẳng định $\sin\theta_1 \approx y_1/D$. Bước 3: Tính $\lambda = a y_1 / D$ và đổi sang $\text{nm}$ để kiểm tra có rơi vào vùng quang học hợp lý không.`,
        pitfall: String.raw`Chia đôi nhầm $y_1$ vì tưởng đề cho bề rộng toàn bộ vân sáng trung tâm $\Delta y_0 = 2y_1$, hoặc quên đổi $\text{mm} \to 10^{-3}\ \text{m}$.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: Giữ tỉ số $x/R$ dưới dạng phân số tối giản trước khi tính lũy thừa $3/2$; nhớ đổi $R$ sang mét khi tính $I_1$.`,
      String.raw`Câu 2: Phân biệt rõ dòng cực đại $I_0 = \varepsilon/R$ với dòng tức thời $i(\tau_L) = I_0(1 - e^{-1})$ khi tính $W_m$.`,
      String.raw`Câu 3: Thử cả các giá trị $k$ liền kề biên $380\ \text{nm}$ và $760\ \text{nm}$ để không bỏ sót bước sóng bị thiếu.`,
      String.raw`Câu 4: Đọc chính xác đề cho $y_1$ (tâm đến vân tối thứ nhất) — không tự ý nhân hay chia $2$.`,
    ],
  },

  // =========================================================================
  // 7. ĐỀ CK HK1 2018–2019 (3 câu: 4+3+3 · 90 phút · Ch.4–6)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2018-2019-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 7,
    summary: String.raw`Đề 3 câu tự luận sâu (4–3–3 điểm), không thi Chương 3 tĩnh mà tập trung mạnh vào bài chứng minh chữ thanh trượt trên khung chữ V (Ch.4), lớp phủ màng mỏng tăng cường phản xạ (Ch.5) và cách tử nhiễu xạ (Ch.6).`,
    items: [
      {
        id: 'prep-phy00002-2018-2019-hk1-i1',
        questionRefs: 'Câu 1 (Độ lớn I)',
        topicTitle: 'Cảm ứng điện từ: Thanh trượt trên ray chữ V & Điện trở chu vi biến thiên',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Định luật Faraday cho khung có diện tích biến thiên',
            formula: String.raw`\Phi_m(t) = B S(t), \qquad |\varepsilon_c| = \left|\frac{d\Phi_m}{dt}\right| = B \ell(t) v`,
            condition: String.raw`Đặt $x(t)$ là khoảng cách từ đỉnh $O$ đến thanh chắn theo đường phân giác ($\frac{dx}{dt} = v$); $\ell(t)$ là chiều dài tức thời đoạn thanh chắn nằm giữa hai ray.`,
          },
          {
            label: 'Điện trở toàn chu vi kín & Định luật Ohm',
            formula: String.raw`R(t) = R_1 P(t), \qquad I = \frac{|\varepsilon_c|}{R(t)}`,
            condition: String.raw`$R_1$ là điện trở trên một đơn vị chiều dài; $P(t)$ là **tổng chu vi** mạch kín gồm cả hai cạnh ray và thanh chắn.`,
          },
        ],
        quickMethod: String.raw`Nhận diện bài toán biểu thức chữ (không cho số): thanh trượt vận tốc đều $v$ trên hai ray hợp góc $2\alpha$ với dây dẫn đồng chất có điện trở đơn vị chiều dài $R_1$. Bước 1: Dùng tam giác vuông nửa góc $\alpha$ biểu diễn chiều dài thanh chắn, chiều dài hai cạnh ray và diện tích tam giác $S(x)$ theo $x$. Bước 2: Đạo hàm $\Phi_m(x)$ theo $t$ (với $\dot{x} = v$) tìm $|\varepsilon_c|$. Bước 3: Tính tổng chu vi toàn mạch $P(x)$ suy ra $R(x) = R_1 P(x)$, rồi chia $I = |\varepsilon_c|/R(x)$ và rút gọn lượng giác (nhận xét cường độ $I$ có phụ thuộc vào $x$ hay không).`,
        pitfall: String.raw`Quên cộng điện trở của chính thanh chắn vào tổng chu vi $P(x)$ dù đề nêu thanh chắn làm cùng loại dây dẫn, hoặc nhầm góc giữa hai cạnh là $\alpha$ thay vì $2\alpha$ (sai nửa góc $\alpha$).`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk1-i2',
        questionRefs: 'Câu 1 (Chiều dòng)',
        topicTitle: 'Định luật Lenz & Kiểm tra chéo chiều dòng bằng lực Lorentz',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Định luật Lenz & Kiểm tra chéo lực Lorentz trên thanh trượt',
            formula: String.raw`\varepsilon_c = -\frac{d\Phi_m}{dt}, \qquad \vec{F}_L = q\vec{v} \times \vec{B}`,
            condition: String.raw`$\Phi_m$ tăng $\implies \vec{B}_c \uparrow\downarrow \vec{B}$; $\Phi_m$ giảm $\implies \vec{B}_c \uparrow\uparrow \vec{B}$.`,
          },
        ],
        quickMethod: String.raw`Áp dụng quy trình 3 bước "Tăng chống — Giảm bù": (1) Xác định chiều $\vec{B}$ ngoài xuyên qua khung ($\otimes$ hay $\odot$); (2) Xác định diện tích khung đang tăng hay giảm để biết $\Phi_m$ tăng hay giảm $\implies$ suy ra chiều $\vec{B}_c$; (3) Dùng quy tắc nắm tay phải cho $\vec{B}_c$ suy ra chiều chạy của dòng điện cảm ứng theo thứ tự đỉnh trên hình vẽ. Sau đó kiểm tra lại bằng chiều lực $\vec{v} \times \vec{B}$ tác dụng lên điện tích dương trên thanh chắn.`,
        pitfall: String.raw`Chỉ kết luận chung chung chiều quay mà quên chỉ rõ chiều chạy qua các đỉnh khung trên hình, hoặc nhìn nhầm ký hiệu $\otimes$ (vào trong) với $\odot$ (ra ngoài).`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk1-i3',
        questionRefs: 'Câu 2',
        topicTitle: 'Giao thoa bản mỏng: Lớp phủ tăng cường phản xạ & Bề dày tối thiểu',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Hiệu quang lộ màng chiết suất cao phủ trên nền chiết suất thấp hơn',
            formula: String.raw`n_0 < n_2 > n_1 \implies \Delta L = 2n_2 d\cos r - \frac{\lambda}{2} \xrightarrow{\;i = r = 0\;} \Delta L = 2n_2 d - \frac{\lambda}{2}`,
            condition: String.raw`Chiếu vuông góc khi đề không nêu góc tới; chỉ mặt trên ($n_0 < n_2$) đổi pha $\pi$, mặt dưới ($n_2 > n_1$) không đổi pha.`,
          },
          {
            label: 'Điều kiện tăng cường phản xạ & Bề dày nhỏ nhất',
            formula: String.raw`2n_2 d = \left(k + \frac{1}{2}\right)\lambda \ (k = 0, 1, 2, \dots) \implies d_{\min} = \frac{\lambda}{4n_2}`,
            condition: String.raw`Chọn bậc nguyên nhỏ nhất sao cho $d > 0$ ($k = 0$ với quy ước trừ $\frac{\lambda}{2}$, hoặc $k = 1$ với quy ước cộng $\frac{\lambda}{2}$).`,
          },
        ],
        quickMethod: String.raw`Bước 1: Xếp thứ tự 3 chiết suất theo chiều tia tới (không khí $\to$ màng mỏng $n_2$ $\to$ bản nền $n_1$) và phân tích rõ đổi pha tại từng mặt phân cách. Bước 2: Viết tường minh hiệu quang lộ $\Delta L$ ở câu (a) (nhớ ghi rõ giả thiết chiếu vuông góc $i = r = 0$). Bước 3: Đặt điều kiện cực đại phản xạ $\Delta L = k\lambda$ và chọn bậc nguyên nhỏ nhất cho $d > 0$ để suy ra $d_{\min}$.`,
        pitfall: String.raw`Nhầm bài toán này sang bài phủ chống phản xạ ($1 < n_2 < n_1$) rồi bỏ mất $\lambda/2$, hoặc thay nhầm chiết suất nền $n_1$ thay vì chiết suất màng mỏng $n_2$ vào $2n_2 d$.`,
      },
      {
        id: 'prep-phy00002-2018-2019-hk1-i4',
        questionRefs: 'Câu 3',
        topicTitle: 'Cách tử nhiễu xạ: Số cực đại chính tối đa & Bước sóng giới hạn',
        relatedTopicId: 'PHY00002-c6-t1',
        coreFormulas: [
          {
            label: 'Cực đại chính cách tử & Tổng số vạch tối đa',
            formula: String.raw`d\sin\theta = k\lambda \ (k = 0, \pm 1, \pm 2, \dots), \qquad |k| \le \frac{d}{\lambda} \implies N_{\max} = 2k_{\max} + 1`,
            condition: String.raw`Chiếu sáng vuông góc mặt cách tử chu kỳ $d$; lấy phần nguyên dưới $k_{\max} = \lfloor d/\lambda \rfloor$ (nếu $d/\lambda$ là số nguyên thì loại tia đi dọc mặt cách tử $\theta = 90^\circ$).`,
          },
          {
            label: 'Bước sóng cực đại quan sát được trong quang phổ',
            formula: String.raw`k = 1:\quad \lambda = d\sin\theta \le d \implies \lambda_{\max} = d`,
            condition: String.raw`Cực đại trung tâm $k = 0$ không tách sắc các bước sóng, nên quang phổ đòi hỏi quan sát được ít nhất bậc $k = 1$.`,
          },
        ],
        quickMethod: String.raw`Bước 1 (ý đếm vạch): Đồng bộ đơn vị chu kỳ $d$ và bước sóng $\lambda$ (cùng $\mu\text{m}$ hoặc cùng $\text{m}$), chia $d/\lambda$ lấy phần nguyên dưới ra $k_{\max}$ rồi tính tổng $N_{\max} = 2k_{\max} + 1$ (đủ $k = 0$ và hai phía $\pm$). Bước 2 (ý tìm $\lambda_{\max}$): Biện luận bậc $k = 1$ là bậc nhỏ nhất tạo quang phổ, chặn $|\sin\theta| \le 1$ để rút $\lambda_{\max} = d$.`,
        pitfall: String.raw`Quên cộng $+1$ cho cực đại trung tâm $k = 0$ (ra $2k_{\max}$ thay vì $2k_{\max} + 1$), hoặc làm tròn lên thay vì lấy phần nguyên dưới $\lfloor d/\lambda \rfloor$ khiến $|\sin\theta| > 1$.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1 (4.0 điểm): Kiểm tra lại cả điện trở thanh chắn trong tổng chu vi $P(x)$ và đối chiếu chiều dòng bằng cả Lenz lẫn Lorentz.`,
      String.raw`Câu 2 (3.0 điểm): Luôn ghi rõ thứ tự chiết suất $n_0, n_2, n_1$ và lý do có hay không số hạng $\frac{\lambda}{2}$ ở câu (a).`,
      String.raw`Câu 3 (3.0 điểm): Nhớ phân biệt cách tử ($d\sin\theta = k\lambda$ là **cực đại chính**, có $k = 0$) với một khe hẹp ($a\sin\theta = k\lambda$ là cực tiểu, bỏ $k = 0$).`,
    ],
  },

  // =========================================================================
  // 8. ĐỀ CK HK2 2017–2018 (4 câu: 3+2+3+2 · 90 phút · Ch.3–5)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2017-2018-hk2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 7,
    summary: String.raw`Đề 4 câu tập trung trọn vẹn Chương 3–5 (không có Chương 6): cảm ứng từ trên trục vòng dây tròn (Ch.3), lực Lorentz và bán kính quỹ đạo hạt alpha (Ch.3), khung chữ nhật trong từ trường biến thiên hàm mũ (Ch.4) và tìm bề dày màng mỏng đồng thời thỏa cực đại và cực tiểu ở hai bước sóng (Ch.5).`,
    items: [
      {
        id: 'prep-phy00002-2017-2018-hk2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ tại tâm & Vị trí trên trục vòng dây tròn',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: 'Cảm ứng từ tại tâm O và tại điểm cách tâm đoạn x trên trục',
            formula: String.raw`B_0 = \frac{\mu_0 I}{2R}, \qquad B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} = B_0\left(1 + \frac{x^2}{R^2}\right)^{-3/2}`,
            condition: String.raw`Đổi bán kính $R$ sang mét khi tính $B_0$; trên trục luôn có 2 vị trí đối xứng $x = \pm|x|$ cho cùng độ lớn $B(x)$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đổi $R \to \text{m}$ và tính trực tiếp $B_0 = \mu_0 I / (2R)$. Bước 2: Lập tỉ số $B(x)/B_0 = (1 + x^2/R^2)^{-3/2}$ để khử $\mu_0$ và $I$, biến đổi vế phải về dạng lũy thừa bậc $3/2$ (hoặc nâng lũy thừa $2/3$ hai vế) rồi giải ra $x = \pm|x|$, nêu rõ cả hai điểm đối xứng hai bên tâm $O$.`,
        pitfall: String.raw`Viết nhầm mẫu số công thức trục thành $(R^2 + x^2)$ hoặc $\sqrt{R^2 + x^2}$ thay vì $(R^2 + x^2)^{3/2}$, hoặc quên dấu $\pm$ làm sót một vị trí đối xứng trên trục.`,
      },
      {
        id: 'prep-phy00002-2017-2018-hk2-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Lực Lorentz & Bán kính quỹ đạo tròn của hạt alpha',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Điện tích hạt alpha, vận tốc & Lực Lorentz',
            formula: String.raw`q_\alpha = +2e, \qquad v = \sqrt{\frac{2K}{m}}, \qquad F_L = |q_\alpha|vB\sin 90^\circ`,
            condition: String.raw`Hạt $\alpha$ ($\text{He}^{2+}$) mang điện tích gấp đôi điện tích nguyên tố: $q_\alpha = 3.2 \times 10^{-19}\ \text{C}$; đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$.`,
          },
          {
            label: 'Cân bằng lực hướng tâm & Bán kính quỹ đạo tròn',
            formula: String.raw`|q_\alpha|vB = \frac{mv^2}{R} \implies R = \frac{mv}{|q_\alpha|B} = \frac{\sqrt{2mK}}{|q_\alpha|B}`,
            condition: String.raw`Kiểm tra $v \ll c$ để đảm bảo công thức động năng cổ điển $K = \frac{1}{2}mv^2$ là hợp lệ.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Ghi rõ ngay $q_\alpha = 2e = 3.2 \times 10^{-19}\ \text{C}$ và đổi $K$ từ $\text{MeV}$ sang $\text{J}$. Bước 2: Tính $v = \sqrt{2K/m}$ rồi thế vào $F_L = |q_\alpha|vB$. Bước 3: Tính bán kính $R = mv/(|q_\alpha|B)$ và kiểm tra chéo bằng $R = \sqrt{2mK}/(|q_\alpha|B)$.`,
        pitfall: String.raw`Thay nhầm điện tích hạt alpha bằng $e = 1.6 \times 10^{-19}\ \text{C}$ thay vì $2e$ (sai gấp đôi cả $F_L$ lẫn $R$), hoặc quên hệ số $2$ trong $v = \sqrt{2K/m}$.`,
      },
      {
        id: 'prep-phy00002-2017-2018-hk2-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Cảm ứng điện từ: Khung chữ nhật trong từ trường suy giảm hàm mũ',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Từ thông theo thời gian trong từ trường đều B(t)',
            formula: String.raw`\Phi_m(t) = B(t) S \cos\theta = B_0 e^{-\alpha t} (ab)\cos\theta`,
            condition: String.raw`$\theta = \angle(\vec{B}, \vec{n})$ là góc giữa $\vec{B}$ và **pháp vectơ** khung; đổi $a, b$ sang mét để $S$ tính bằng $\text{m}^2$.`,
          },
          {
            label: 'Định luật Faraday & Dòng điện cảm ứng tức thời',
            formula: String.raw`\varepsilon_c(t) = -\frac{d\Phi_m}{dt} = \alpha B_0 e^{-\alpha t} S\cos\theta, \qquad I_c(t) = \frac{|\varepsilon_c(t)|}{R}`,
            condition: String.raw`Đạo hàm hàm biến $t$ **trước** rồi mới thay giá trị $t_0$; đổi kết quả $I_c$ sang $\mu\text{A}$ ($1\ \text{A} = 10^6\ \mu\text{A}$).`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đọc kỹ góc cho theo pháp vectơ $\vec{n}$ (dùng $\cos\theta$) và tính diện tích $S = ab$ ($\text{m}^2$). Bước 2: Lập biểu thức tường minh $\Phi_m(t)$ theo $t$ (nêu rõ đơn vị chuẩn SI nếu đề gốc bỏ trống đơn vị của $B$), rồi thay $t = t_0$ cho câu (a). Bước 3: Lấy đạo hàm $-\frac{d\Phi_m}{dt}$ trước (nhớ nhân hệ số $-\alpha$ từ hàm hợp $e^{-\alpha t}$), thay $t_0$ rồi chia $R$ và đổi ra $\mu\text{A}$.`,
        pitfall: String.raw`Thế $t = t_0$ vào $\Phi_m$ trước khi đạo hàm (hoặc chia nhầm $\Phi_m(t_0)/t_0$), nhầm $\sin\theta$ thay vì $\cos\theta$ với góc pháp tuyến, và quên đổi dòng cuối cùng sang $\mu\text{A}$.`,
      },
      {
        id: 'prep-phy00002-2017-2018-hk2-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Giao thoa bản mỏng phủ đế: Kết hợp cực đại và cực tiểu hai bước sóng',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Hiệu quang lộ khi cả 2 mặt cùng đổi pha (nhìn thẳng góc)',
            formula: String.raw`n_0 < n < n_1 \implies \Delta L = 2nt`,
            condition: String.raw`Cả mặt trên ($n_0 \to n$) và mặt dưới ($n \to n_1$) đều phản xạ từ môi trường chiết suất nhỏ sang lớn nên hai độ lệch pha $\pi$ triệt tiêu.`,
          },
          {
            label: 'Hệ điều kiện cực đại phản xạ & không phản xạ',
            formula: String.raw`2nt = k_1\lambda_1 \ (k_1 \in \mathbb{Z}^+), \qquad 2nt = \left(k_2 + \frac{1}{2}\right)\lambda_2 \ (k_2 \in \mathbb{Z}_{\ge 0})`,
            condition: String.raw`Lập tỉ số $\frac{k_1}{k_2 + 1/2} = \frac{\lambda_2}{\lambda_1}$, giải tìm cặp số nguyên dương nhỏ nhất $(k_1, k_2)$ ứng với màng mỏng rồi rút $t$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Sắp xếp thứ tự chiết suất $1 < n < n_1$ để kết luận chính xác $\Delta L = 2nt$. Bước 2: Viết đồng thời phương trình cực đại cho $\lambda_1$ (phản xạ mạnh nhất) và cực tiểu cho $\lambda_2$ (không phản xạ). Bước 3: Lập tỉ số $\frac{k_1}{k_2 + 0.5} = \frac{\lambda_2}{\lambda_1}$, nhân chéo đưa về phương trình nghiệm nguyên giữa $k_1, k_2$, chọn cặp nghiệm nguyên nhỏ nhất hợp lệ rồi tính $t = k_1\lambda_1/(2n)$.`,
        pitfall: String.raw`Cộng thừa $\frac{\lambda}{2}$ vào $\Delta L$ dù $1 < n < n_1$, hoặc ngộ nhận phải ép $k_1 = k_2 + 1$ thay vì giải phương trình nghiệm nguyên từ tỉ số $\lambda_2/\lambda_1$.`,
      },
    ],
    examChecklist: [
      String.raw`Câu 1: Kiểm tra kết quả vị trí trên trục có đủ dấu $\pm$ cho hai phía đối xứng qua tâm vòng dây.`,
      String.raw`Câu 2: Kiểm tra điện tích hạt $\alpha$ là $q = +2e$ (không phải $1e$) và đổi $K$ từ $\text{MeV}$ sang $\text{J}$.`,
      String.raw`Câu 3: Đạo hàm $\Phi_m(t)$ theo $t$ trước khi thay $t = t_0$, ghi rõ giả định đơn vị SI cho $B$, và đổi $I_c$ sang $\mu\text{A}$.`,
      String.raw`Câu 4: Kiểm tra lại cặp $(k_1, k_2)$ tìm được có thỏa đồng thời cả $2nt = k_1\lambda_1$ lẫn $2nt = (k_2 + 0.5)\lambda_2$.`,
    ],
  },

  // =========================================================================
  // 9. ĐỀ CK HK1 2017–2018 (4 câu: 2+3+3+2 · 90 phút · Ch.3–6, Fresnel!)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2017-2018-hk1',
    subjectCode: 'PHY00002',
    estimatedMinutes: 8,
    summary: String.raw`Đề 4 câu không dùng tài liệu phủ đủ 4 chương: hợp lực từ lên khung dây vuông đồng phẳng (Ch.3), tích phân từ thông và cảm ứng điện từ cạnh hai dây ngược chiều (Ch.4), giao thoa nêm không khí 1 và 2 bước sóng (Ch.5) và **nhiễu xạ Fresnel qua lỗ tròn** (Ch.6 — mục 6.2).`,
    items: [
      {
        id: 'prep-phy00002-2017-2018-hk1-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Hợp lực từ của dòng thẳng dài tác dụng lên khung vuông đồng phẳng',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Triệt tiêu hai cạnh vuông góc & Hợp lực hai cạnh song song',
            formula: String.raw`\vec{F}_{\text{top}} + \vec{F}_{\text{bot}} = \vec{0}, \qquad F = |F_{\text{near}} - F_{\text{far}}| = \frac{\mu_0 I_1 I_2 a}{2\pi}\left(\frac{1}{d} - \frac{1}{d + a}\right)`,
            condition: String.raw`Khung vuông cạnh $a$ cách dây dài $I_1$ khoảng $d$ (cạnh gần) và $d + a$ (cạnh xa); cùng chiều hút nhau, ngược chiều đẩy nhau.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Xác định chiều $\vec{B}_1$ trên mặt phẳng khung bằng quy tắc bàn tay phải. Bước 2: Dùng quy tắc bàn tay trái chỉ rõ hai lực trên hai cạnh ngang vuông góc $I_1$ bằng nhau và ngược chiều nên tự triệt tiêu. Bước 3: Tính lực trên cạnh gần ($r = d$) và cạnh xa ($r = d + a$): do dòng trên hai cạnh này ngược chiều nên hợp lực là **hiệu** $|F_{\text{near}} - F_{\text{far}}|$, hướng theo lực mạnh hơn trên cạnh gần (kết luận đủ phương, chiều và độ lớn $\vec{F}$).`,
        pitfall: String.raw`Cộng hai lực $F_{\text{near}} + F_{\text{far}}$ thay vì trừ, quên đổi cạnh khung sang mét, hoặc chỉ tính độ lớn mà quên kết luận phương và chiều của vectơ $\vec{F}$.`,
      },
      {
        id: 'prep-phy00002-2017-2018-hk1-i2',
        questionRefs: 'Câu 2',
        topicTitle: 'Tích phân từ thông & Cảm ứng điện từ cạnh hai dây ngược chiều',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Từ thông tổng hợp qua khung chữ nhật đặt cạnh hai dây ngược chiều',
            formula: String.raw`\Phi_i = \int_{d_i}^{d_i + a} \frac{\mu_0 I}{2\pi r}\,b\,dr = \frac{\mu_0 I b}{2\pi}\ln\!\left(\frac{d_i + a}{d_i}\right), \qquad \Phi_m = \Phi_1 - \Phi_2`,
            condition: String.raw`$b$ là chiều dài cạnh song song dây, $a$ là bề rộng vuông góc dây; dây gần hơn ($d_1 < d_2$) quyết định chiều từ thông ròng.`,
          },
          {
            label: 'Suất điện động cảm ứng & Dòng điện cảm ứng khi I(t) biến thiên',
            formula: String.raw`|\varepsilon_c| = \left|\frac{d\Phi_m}{dt}\right| = \frac{\mu_0 b}{2\pi}\left|\ln\!\left(\frac{(d_1 + a)d_2}{d_1(d_2 + a)}\right)\right|\left|\frac{dI}{dt}\right|, \qquad I_c = \frac{|\varepsilon_c|}{R}`,
            condition: String.raw`Chiều dòng cảm ứng xác định theo định luật Lenz dựa trên chiều từ thông ròng (của dây gần hơn) và dấu của $\frac{dI}{dt}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1 (ý từ thông): Chọn pháp vectơ khung $\vec{n}$ rõ ràng ($\otimes$ hay $\odot$), xác định chiều $\vec{B}_1, \vec{B}_2$ trong khung (hai dòng ngược chiều đặt cùng một bên khung $\implies$ hai từ trường ngược hướng nên **trừ** từ thông). Tích phân theo bề rộng $a$ vuông góc dây từ $d_i$ đến $d_i + a$. Bước 2 (ý cảm ứng): Đạo hàm $\Phi_m$ theo $t$ (chỉ có $I(t)$ biến thiên $\to dI/dt$), tính $|\varepsilon_c|, I_c$, rồi dùng định luật Lenz xét từ thông ròng của dây gần hơn đang tăng hay giảm để tìm chiều $I_c$.`,
        pitfall: String.raw`Cộng hai từ thông thay vì trừ cho hai dây ngược chiều, nhầm cận tích phân theo chiều cao $b$ thay vì bề rộng $a$, hoặc quên kiểm tra dây nào gần khung hơn khi suy chiều Lenz.`,
      },
      {
        id: 'prep-phy00002-2017-2018-hk1-i3',
        questionRefs: 'Câu 3',
        topicTitle: 'Giao thoa trên nêm không khí với một và hai bước sóng',
        relatedTopicId: 'PHY00002-c5-t4',
        coreFormulas: [
          {
            label: 'Hiệu quang lộ, vị trí vân tối & Khoảng vân trên nêm không khí',
            formula: String.raw`\Delta L = 2d + \frac{\lambda}{2}, \qquad d_k = \frac{k\lambda}{2} \implies x_k \approx k\frac{\lambda}{2\alpha}, \qquad i = \frac{\lambda}{2\alpha}`,
            condition: String.raw`Chiếu vuông góc lên nêm không khí ($n = 1$, góc nghiêng nhỏ $\tan\alpha \approx \alpha$ tính theo $\text{rad}$); tại mép nêm ($x = 0, k = 0$) luôn là vân tối.`,
          },
          {
            label: 'Điều kiện trùng vân tối khi chiếu đồng thời hai bước sóng',
            formula: String.raw`x = k_1 i_1 = k_2 i_2 \iff \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} \qquad (k_1, k_2 = 0, 1, 2, \dots)`,
            condition: String.raw`Xét xem hai bức xạ khác bước sóng có kết hợp với nhau hay không, từ đó suy ra hình ảnh tổng hợp trên mặt nêm.`,
          },
        ],
        quickMethod: String.raw`Bước 1 (ý góc nghiêng): Nhận diện "bề rộng mỗi vân" chính là khoảng vân $i = \lambda/(2\alpha)$ (đổi $\lambda, i$ về mét để tính $\alpha$ theo $\text{rad}$, có thể đổi thêm ra độ hoặc phút góc). Bước 2 (ý hai bước sóng): Tự lập luận định tính hệ vân thay đổi thế nào khi khoảng vân $i_1 \ne i_2$. Bước 3: Rút gọn $\lambda_2/\lambda_1$ tìm họ nghiệm tổng quát $k_1 = p m,\ k_2 = q m$ ($m = 0, 1, 2, \dots$) để suy ra chuỗi vị trí trùng $x_m = k_1 i_1$ (nhớ gồm cả mép nêm $m = 0$).`,
        pitfall: String.raw`Quên hệ số $2$ trong $i = \frac{\lambda}{2\alpha}$ (làm góc $\alpha$ sai gấp đôi), hoặc bỏ sót vị trí vân tối trùng nhau đầu tiên ngay tại mép tiếp xúc $x = 0$ ($m = 0$).`,
      },
      {
        id: 'prep-phy00002-2017-2018-hk1-i4',
        questionRefs: 'Câu 4',
        topicTitle: 'Nhiễu xạ Fresnel qua lỗ tròn: Phương pháp đới cầu Fresnel',
        relatedTopicId: 'PHY00002-c6-t2',
        coreFormulas: [
          {
            label: 'Số đới cầu Fresnel lọt qua lỗ tròn bán kính r',
            formula: String.raw`r_k = \sqrt{k\lambda\frac{ab}{a + b}} \iff k = \frac{r^2}{\lambda}\left(\frac{1}{a} + \frac{1}{b}\right)`,
            condition: String.raw`$a$ là khoảng cách từ nguồn điểm đến màn chắn, $b$ là khoảng cách từ màn chắn đến màn ảnh, $r$ là **bán kính** lỗ tròn (tất cả đổi về mét).`,
          },
          {
            label: 'Biên độ tổng hợp & Quy luật tâm sáng / tâm tối',
            formula: String.raw`A_M = A_1 - A_2 + A_3 - \dots + (-1)^{k-1}A_k \approx \begin{cases} \dfrac{A_1 + A_k}{2} & (k \text{ odd}) \\[6pt] \dfrac{A_1 - A_k}{2} \approx 0 & (k \text{ even}) \end{cases}`,
            condition: String.raw`Lỗ tròn chứa số đới cầu **lẻ** $\implies$ tâm **sáng** (cực đại); số đới cầu **chẵn** $\implies$ tâm **tối** (cực tiểu).`,
          },
        ],
        quickMethod: String.raw`Nhận diện bài nhiễu xạ Fresnel (nguồn sáng điểm đặt ở khoảng cách hữu hạn trước lỗ tròn). Bước 1: Tách chính xác $a, b$ từ tổng khoảng cách nguồn–màn ảnh (nếu lỗ đặt chính giữa thì chia đôi!). Bước 2: Chia đôi **đường kính** nếu đề cho đường kính để lấy **bán kính** $r$, đổi hết về mét. Bước 3: Tính số đới $k = \frac{r^2}{\lambda}(\frac{1}{a} + \frac{1}{b})$ rồi biện luận bằng công thức biên độ đan dấu (chẵn $\to$ tâm tối, lẻ $\to$ tâm sáng).`,
        pitfall: String.raw`Thay trực tiếp **đường kính** lỗ tròn vào chỗ **bán kính** $r$ (làm $k$ sai gấp $4$ lần), hoặc thay nhầm tổng khoảng cách $a + b$ vào $a$ và $b$.`,
      },
    ],
    examChecklist: [
      String.raw`Đề gốc **không dùng tài liệu** — đảm bảo thuộc lòng $\frac{\mu_0 I_1 I_2}{2\pi d}$, công thức tích phân $\ln$, khoảng vân nêm $\frac{\lambda}{2\alpha}$ và đới cầu Fresnel $\frac{r^2}{\lambda}(\frac{1}{a} + \frac{1}{b})$.`,
      String.raw`Câu 1 & Câu 2: Luôn ghi đầy đủ cả độ lớn lẫn phương, chiều (của lực $\vec{F}$ và của dòng $I_c$).`,
      String.raw`Câu 3: Nhớ trả lời cả phần định tính "hệ vân thay đổi thế nào" lẫn công thức vị trí trùng vân tối $x_m$ (gồm $m = 0$).`,
      String.raw`Câu 4 (Fresnel): Kiểm tra gấp đôi 2 phép chia đôi: **chính giữa** ($a = b = L/2$) và **đường kính $\to$ bán kính** ($r = D/2$).`,
    ],
  },

  // =========================================================================
  // 10. ĐỀ CK HK2 2016–2017 (7 câu: 2+1+1+1+2+1+2 · 90 phút · Ch.3–5)
  // =========================================================================
  {
    examId: 'mock-PHY00002-2016-2017-hk2',
    subjectCode: 'PHY00002',
    estimatedMinutes: 9,
    summary: String.raw`Đề 7 câu tự luận ngắn phủ rộng Chương 3–5 (không dùng tài liệu): dây uốn cung tròn (Ch.3), từ thông khung nhiều vòng & lưu số Ampère (Ch.3), động năng proton quỹ đạo tròn (Ch.3), thanh trượt cảm ứng điện từ (Ch.4), màng xà phòng (Ch.5) và **vân tròn Newton có hạt bụi ở tâm** (Ch.5).`,
    items: [
      {
        id: 'prep-phy00002-2016-2017-hk2-i1',
        questionRefs: 'Câu 1',
        topicTitle: 'Cảm ứng từ tại tâm dây uốn tổ hợp: Tia nửa vô hạn & Cung tròn',
        relatedTopicId: 'PHY00002-c3-t1',
        coreFormulas: [
          {
            label: String.raw`Tia nửa vô hạn tiếp tuyến & Cung tròn góc $\theta$`,
            formula: String.raw`B_{\text{ray}} = \frac{\mu_0 I}{4\pi R}, \qquad B_{\text{arc}} = \frac{\theta}{2\pi}\frac{\mu_0 I}{2R} = \frac{\mu_0 I}{4\pi R}\theta`,
            condition: String.raw`Tia thẳng có đường kéo dài đi qua tâm $O$ cho $B = 0$; đổi $R$ sang mét và góc cung $\theta$ sang $\text{rad}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Chia dây dẫn thành 3 phần liên tiếp (tia nửa vô hạn tiếp tuyến, cung tròn, tia nửa vô hạn xuyên tâm) và gạch bỏ ngay tia đi qua tâm $O$. Bước 2: Dùng quy tắc nắm tay phải kiểm tra riêng chiều $\odot / \otimes$ của tia tiếp tuyến và của cung tròn để biết chúng cùng chiều hay ngược chiều. Bước 3: Tính $B_1, B_2$ rồi cộng hoặc trừ theo đúng chiều vectơ.`,
        pitfall: String.raw`Cộng hoặc trừ nhầm mà không kiểm tra chiều $\odot / \otimes$ của tia tiếp tuyến và cung tròn, hoặc dùng công thức cả dây vô hạn $\frac{\mu_0 I}{2\pi R}$ thay vì nửa dây $\frac{\mu_0 I}{4\pi R}$.`,
      },
      {
        id: 'prep-phy00002-2016-2017-hk2-i2',
        questionRefs: 'Câu 2 & Câu 3',
        topicTitle: 'Từ thông khung nhiều vòng & Định lý Ampère về lưu số cảm ứng từ',
        relatedTopicId: 'PHY00002-c3-t3',
        coreFormulas: [
          {
            label: 'Từ thông qua khung N vòng trong từ trường đều (Câu 2)',
            formula: String.raw`\Phi_m = N B S \cos\alpha`,
            condition: String.raw`$\alpha = \angle(\vec{B}, \vec{n})$ là góc hợp với **pháp vectơ** khung; đổi diện tích $S = ab$ sang $\text{m}^2$. Nếu đề khuyết giá trị số của $B$, giữ biểu thức chuẩn theo $B$ (Câu 2: xem thêm mục Từ thông & Định lý Gauss — c3-t2).`,
          },
          {
            label: 'Định lý Ampère về dòng điện toàn phần (Câu 3)',
            formula: String.raw`\oint_{(c)} \vec{B}\cdot d\vec{l} = \mu_0 \sum I_{\text{in}}`,
            condition: String.raw`Chỉ cộng đại số các dòng điện **nằm bên trong** đường cong kín $(c)$; quy ước dấu theo quy tắc nắm tay phải dọc chiều mũi tên của $(c)$.`,
          },
        ],
        quickMethod: String.raw`Với **Câu 2**: Đổi kích thước sang mét, nhân đủ $N$ vòng và $\cos\alpha$ (nếu đề khuyết giá trị số của một tham số như $B$, tuyệt đối không tự bịa số mà trình bày kết quả tường minh theo tham số đó). Với **Câu 3**: Giải dãy đẳng thức tìm giá trị từng dòng $I_1, I_2, \dots$, loại ngay mọi dòng nằm **ngoài** đường cong $(c)$, nắm bàn tay phải theo chiều định hướng của $(c)$ để gán dấu $+ / -$ cho $\odot$ và $\otimes$ rồi nhân $\mu_0$.`,
        pitfall: String.raw`Câu 2: Quên nhân số vòng $N$ hoặc đổi sai $\text{cm}^2 \to 10^{-4}\ \text{m}^2$. Câu 3: Cộng nhầm dòng điện nằm **bên ngoài** đường cong $(c)$ hoặc ngược dấu quy tắc nắm tay phải.`,
      },
      {
        id: 'prep-phy00002-2016-2017-hk2-i3',
        questionRefs: 'Câu 4',
        topicTitle: 'Động năng hạt mang điện chuyển động tròn trong từ trường đều',
        relatedTopicId: 'PHY00002-c3-t4',
        coreFormulas: [
          {
            label: 'Vận tốc và động năng theo bán kính quỹ đạo tròn R',
            formula: String.raw`q v B = \frac{m v^2}{R} \implies v = \frac{|q| B R}{m}, \qquad K = \frac{1}{2}m v^2 = \frac{q^2 B^2 R^2}{2m}`,
            condition: String.raw`Kết quả công thức trên ra đơn vị Joule ($\text{J}$); chia $1.6 \times 10^{-13}\ \text{J/MeV}$ để đổi sang $\text{MeV}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Thiết lập cân bằng lực Lorentz bằng lực hướng tâm để rút $v = |q|BR/m$ (kiểm tra nhanh $v \ll c$). Bước 2: Tính $K = \frac{1}{2}mv^2$ (hoặc thẳng $K = q^2 B^2 R^2 / (2m)$) theo Joule. Bước 3: Chia cho $1.6 \times 10^{-13}$ để đổi đúng đơn vị $\text{MeV}$ theo yêu cầu đề.`,
        pitfall: String.raw`Dừng lại ở đơn vị Joule mà quên đổi sang $\text{MeV}$, hoặc nhầm hệ số đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$ với $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$.`,
      },
      {
        id: 'prep-phy00002-2016-2017-hk2-i4',
        questionRefs: 'Câu 5',
        topicTitle: 'Suất điện động cảm ứng trên thanh dẫn trượt & Định luật Lenz',
        relatedTopicId: 'PHY00002-c4-t1',
        coreFormulas: [
          {
            label: 'Suất điện động chuyển động & Cường độ dòng cảm ứng',
            formula: String.raw`|\varepsilon_c| = \left|\frac{d\Phi_m}{dt}\right| = B l v, \qquad I_c = \frac{|\varepsilon_c|}{R}`,
            condition: String.raw`Áp dụng khi $\vec{v} \perp \vec{B}$ và thanh vuông góc cả hai; đổi chiều dài thanh $l$ từ $\text{cm}$ sang $\text{m}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Đổi $l$ sang mét, tính nhanh $|\varepsilon_c| = Blv$ và $I_c = |\varepsilon_c|/R$. Bước 2: Áp dụng định luật Lenz xét diện tích khung kín đang tăng hay giảm và chiều $\vec{B}$ ($\odot$ hay $\otimes$) để tìm chiều $\vec{B}_c \to$ chiều dòng điện trong khung kín. Bước 3: Soi thật kỹ nhãn hai đầu thanh $A, B$ trên hình vẽ rồi đối chiếu lại bằng lực Lorentz ($\vec{v} \times \vec{B}$) trước khi ghi chiều đi trên đoạn thanh.`,
        pitfall: String.raw`Đọc lướt hình vẽ và mặc định đầu $A$ ở bên trái, $B$ ở bên phải mà không kiểm tra nhãn thực tế trên hình (dễ đảo ngược hoàn toàn kết luận chiều dòng trên thanh!), hoặc quên đổi $\text{cm} \to \text{m}$.`,
      },
      {
        id: 'prep-phy00002-2016-2017-hk2-i5',
        questionRefs: 'Câu 6',
        topicTitle: 'Giao thoa trên màng xà phòng trong không khí',
        relatedTopicId: 'PHY00002-c5-t3',
        coreFormulas: [
          {
            label: 'Hiệu quang lộ & Điều kiện phản xạ cực đại của màng xà phòng',
            formula: String.raw`1 < n > 1 \implies \Delta L = 2nd - \frac{\lambda}{2}, \qquad 2nd = \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{2nd}{k + \frac{1}{2}}`,
            condition: String.raw`$k = 0, 1, 2, \dots$; thử từ $k = 0$ trở lên và lọc các bước sóng rơi vào phổ nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
          },
        ],
        quickMethod: String.raw`Bước 1: Xác định màng xà phòng nằm trong không khí hai phía ($1 < n > 1$) nên chỉ phản xạ mặt trên đổi pha $\pi \implies \Delta L = 2nd - \frac{\lambda}{2}$. Bước 2: Đặt điều kiện cực đại $2nd = (k + \frac{1}{2})\lambda$ và rút $\lambda(k)$ theo đơn vị $\text{nm}$. Bước 3: Thay lần lượt $k = 0, 1, 2, \dots$ đến khi $\lambda < 380\ \text{nm}$ để chọn mọi nghiệm trong $[380;\; 760]\ \text{nm}$.`,
        pitfall: String.raw`Quên thử bậc $k = 0$ (vì $\Delta L$ có $-\frac{\lambda}{2}$ nên $k$ bắt đầu từ $0$), hoặc quên số hạng $\frac{\lambda}{2}$.`,
      },
      {
        id: 'prep-phy00002-2016-2017-hk2-i6',
        questionRefs: 'Câu 7',
        topicTitle: 'Vân tròn Newton có hạt bụi ở tâm: Khử độ dày bụi bằng hiệu D²',
        relatedTopicId: 'PHY00002-c5-t4',
        coreFormulas: [
          {
            label: String.raw`Bề dày khe không khí khi có hạt bụi dày $e_0$ & Điều kiện vân tối`,
            formula: String.raw`d(r) \approx e_0 + \frac{r^2}{2R} = e_0 + \frac{D^2}{8R}, \qquad 2d_k = k\lambda \implies D_k^2 = 4R(k\lambda - 2e_0)`,
            condition: String.raw`Áp dụng khi $r \ll R$, khe không khí ($n = 1$), với $D = 2r$ là **đường kính** vân tròn.`,
          },
          {
            label: String.raw`Khử ẩn $e_0$ bằng hiệu bình phương đường kính hai vân cùng loại`,
            formula: String.raw`D_{k_2}^2 - D_{k_1}^2 = 4R(k_2 - k_1)\lambda \implies R = \frac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}`,
            condition: String.raw`Hiệu $(k_2 - k_1)$ là số bậc chênh lệch giữa hai vân tối (hoặc hai vân sáng) bất kỳ; đổi $D_1, D_2, \lambda$ về mét.`,
          },
        ],
        quickMethod: String.raw`Nhận diện từ khóa "có hạt bụi ở giữa nên không tiếp xúc" $\implies$ không được áp dụng công thức đơn lẻ $D_k^2 = 4kR\lambda$ vì ẩn $e_0$ và bậc gốc đều chưa biết! Bước 1: Viết phương trình tổng quát $D_k^2 = 4R(k\lambda - 2e_0)$ cho hai vân tối đề cho. Bước 2: Trừ vế theo vế để triệt tiêu hoàn toàn $e_0$ và bậc gốc, chỉ còn hiệu bậc $\Delta k = k_2 - k_1$. Bước 3: Rút $R = (D_{k_2}^2 - D_{k_1}^2)/[4(k_2 - k_1)\lambda]$ và đổi chuẩn SI trước khi bấm máy.`,
        pitfall: String.raw`Nhầm **đường kính** $D$ thành **bán kính** $r$ (thiếu hệ số $4$ ở mẫu số làm $R$ sai gấp $4$ lần), hoặc bấm nhầm $(D_2 - D_1)^2$ thay vì hiệu hai bình phương $D_2^2 - D_1^2$.`,
      },
    ],
    examChecklist: [
      String.raw`Đề gốc có 7 câu ngắn và **không dùng tài liệu** — quản lý thời gian chặt cho các câu 2.0 điểm (Câu 1, Câu 5, Câu 7).`,
      String.raw`Câu 2 & Câu 3: Câu 2 giữ ẩn $B$ nếu đề khuyết số liệu; Câu 3 loại thẳng mọi dòng điện nằm bên ngoài đường cong $(c)$.`,
      String.raw`Câu 5: Kiểm tra kỹ nhãn hai đầu thanh $A, B$ trên hình vẽ trước khi kết luận chiều dòng cảm ứng.`,
      String.raw`Câu 7 (Newton có hạt bụi): Luôn dùng **hiệu bình phương đường kính** $D_{k_2}^2 - D_{k_1}^2$ kèm hệ số **$4$** ở mẫu số $4(k_2 - k_1)\lambda$.`,
    ],
  },
];
