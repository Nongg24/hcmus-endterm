import type { Chapter } from '../../types/exam';

export const phy00002Chapter4: Chapter[] = [
  {
    id: 'PHY00002-c4',
    number: 4,
    title: 'Hiện tượng cảm ứng từ (Cảm ứng điện từ)',
    topics: [
      // =======================================================================
      // TOPIC 4.1 — Hiện tượng cảm ứng, Định luật Lenz & Định luật Faraday
      // (Slides 1–11 & Bài tập ôn 1–4, Slides 29–33 — GV. Huỳnh Trúc Phương)
      // =======================================================================
      {
        id: 'PHY00002-c4-t1',
        title:
          '4.1. Hiện tượng cảm ứng điện từ, Định luật Lenz & Định luật Faraday',
        summary:
          'Thí nghiệm Faraday và 4 kết luận thực nghiệm, định luật Lenz xác định chiều dòng điện cảm ứng Ic, dẫn xuất định luật cơ bản εc = -dΦm/dt từ công của lực từ, suất điện động cảm ứng trên thanh dẫn chuyển động U = Bℓv và bài toán từ thông biến thiên trong từ trường đều lẫn từ trường dòng thẳng vô hạn.',
        keywords: [
          'hiện tượng cảm ứng điện từ',
          'thí nghiệm Faraday',
          'từ thông',
          'định luật Lenz',
          'định luật Faraday',
          'suất điện động cảm ứng',
          'dòng điện cảm ứng',
          'thanh dẫn chuyển động',
          'từ trường dòng thẳng vô hạn',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Thí nghiệm Faraday và 4 kết luận cơ bản (Slides 3–4)',
            content: String.raw`Khi cho thanh nam châm dịch chuyển tương đối so với một ống dây (hoặc vòng dây kín) nối với điện kế $G$, kim điện kế bị lệch, chứng tỏ trong mạch kín xuất hiện **dòng điện cảm ứng $I_c$**.`,
            items: [
              String.raw`**1) Điều kiện xuất hiện $I_c$:** $\dfrac{d\Phi_m}{dt} \to I_c$ — khi từ thông $\Phi_m$ gửi qua diện tích giới hạn bởi mạch kín biến thiên theo thời gian thì trong mạch xuất hiện dòng điện cảm ứng $I_c$.`,
              String.raw`**2) Độ lớn của $I_c$:** $\dfrac{d\Phi_m}{dt} \sim I_c$ — cường độ dòng điện cảm ứng tỉ lệ thuận với tốc độ biến thiên từ thông qua mạch (đẩy/kéo nam châm càng nhanh, kim điện kế lệch càng mạnh).`,
              String.raw`**3) Trường hợp từ thông không đổi:** $\dfrac{d\Phi_m}{dt} = 0 \implies I_c = 0$ — khi nam châm đứng yên so với vòng dây, từ thông không đổi nên không có dòng điện cảm ứng.`,
              String.raw`**4) Chiều của $I_c$:** phụ thuộc vào chiều **tăng** hay **giảm** của từ thông $\Phi_m$ (đẩy nam châm lại gần và kéo nam châm ra xa làm kim điện kế lệch về hai phía ngược nhau).`,
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Định luật Lenz về chiều của dòng điện cảm ứng (Slide 5)',
            content: String.raw`**Phát biểu nguyên văn (Slide 5):** *"Dòng điện cảm ứng phải có chiều sao cho từ trường do nó sinh ra có tác dụng chống lại nguyên nhân đã sinh ra nó."*

Gọi $\vec{B}$ là từ trường ngoài gửi qua mạch và $\vec{B}'$ là từ trường cảm ứng do dòng $I_c$ sinh ra:
- Khi từ thông $\Phi_m$ **tăng** (ví dụ đẩy nam châm lại gần vòng dây): $\vec{B}'$ **ngược chiều** với $\vec{B}$ để chống lại sự tăng của $\Phi_m$.
- Khi từ thông $\Phi_m$ **giảm** (ví dụ kéo nam châm ra xa vòng dây): $\vec{B}'$ **cùng chiều** với $\vec{B}$ để chống lại sự giảm của $\Phi_m$.`,
          },
          {
            type: 'formula',
            title: 'Định luật cơ bản của hiện tượng cảm ứng điện từ (Slide 6)',
            formula: String.raw`\varepsilon_c = -\frac{d\Phi_m}{dt}, \qquad I_c = \frac{|\varepsilon_c|}{R} = \frac{1}{R}\left|-\frac{d\Phi_m}{dt}\right|`,
            condition: String.raw`Từ thông gửi qua một mặt phẳng diện tích $S$ đặt trong từ trường đều $\vec{B}$ là $\Phi_m = B S \cos\alpha$ (với $\alpha$ là góc giữa $\vec{B}$ và pháp vectơ mặt phẳng khung dây; trong từ trường không đều thì $\Phi_m = \int_S \vec{B}\cdot d\vec{S}$). Đơn vị SI: $\Phi_m$ tính bằng Weber ($\text{Wb}$), $\varepsilon_c$ tính bằng Volt ($\text{V}$), $R$ tính bằng Ohm ($\Omega$). Dấu trừ ($-$) biểu thị **định luật Lenz**.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
            alt: 'Hai bảng minh họa Định luật Faraday-Lenz khi cảm ứng từ B xuyên vào khung đang tăng và khi B đang giảm kèm chiều từ trường cảm ứng Bc và dòng cảm ứng ic',
            title: String.raw`Hình 4.1 — Minh họa Định luật Faraday–Lenz: "Tăng chống — Giảm bù"`,
            caption: String.raw`(a) Khi từ thông $\Phi_m$ tăng, dòng $I_c$ tạo $\vec{B}_c$ ngược chiều $\vec{B}$ để chống lại. (b) Khi $\Phi_m$ giảm, dòng $I_c$ tạo $\vec{B}_c$ cùng chiều $\vec{B}$ để bù lại sự suy giảm.`,
          },
          {
            type: 'formula',
            title: 'Suất điện động cảm ứng trên thanh dẫn chuyển động đều (Slides 10–11)',
            formula: String.raw`U = |\varepsilon_c| = \left|-\frac{d\Phi_m}{dt}\right| = B\ell v`,
            condition: String.raw`Áp dụng cho thanh dẫn thẳng dài $\ell$ chuyển động tịnh tiến với vận tốc không đổi $\vec{v}$ theo phương vuông góc với chính thanh và vuông góc với đường sức của từ trường đều $\vec{B}$. Khi thanh khép kín thành mạch có tổng điện trở $R$, cường độ dòng điện cảm ứng là $I_c = \dfrac{U}{R} = \dfrac{B\ell v}{R}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-sliding-rod-rails.svg',
            alt: 'Thanh dẫn trượt với vận tốc v trên hai ray song song chữ U nối điện trở R trong từ trường đều B kèm chiều dòng cảm ứng, cực điện và cân bằng lực kéo với lực từ cản',
            title: String.raw`Hình 4.2 — Thanh dẫn trượt trên hai ray song song trong từ trường đều $\vec{B}$`,
            caption: String.raw`Khi thanh dẫn dài $\ell$ trượt đều với vận tốc $\vec{v} \perp \vec{B}$ trên khung chữ U nối điện trở $R$, suất điện động $|\varepsilon_c| = B\ell v$ tạo dòng cảm ứng $I_c$ và lực từ cản cân bằng với ngoại lực kéo.`,
          },
          {
            type: 'table',
            title: String.raw`Tổng hợp các dạng biến thiên từ thông $\Phi_m$ trong Chương 4`,
            headers: [
              String.raw`Cơ chế biến thiên $\Phi_m$`,
              String.raw`Biểu thức $\Phi_m$ hoặc $d\Phi_m$`,
              String.raw`Độ lớn suất điện động $|\varepsilon_c|$`,
              'Ví dụ / Bài tập trên slide',
            ],
            rows: [
              [
                'Thanh trượt trong từ trường đều (khung chữ nhật)',
                String.raw`$\Phi_m = B\ell y$`,
                String.raw`$|\varepsilon_c| = B\ell v$`,
                'Ví dụ 4.2, 4.3 & Bài tập ôn 3',
              ],
              [
                String.raw`Thanh trượt trên ray tạo góc $2\alpha$ trong từ trường đều`,
                String.raw`$\Phi_m = B(vt)^2 \tan\alpha$`,
                String.raw`$|\varepsilon_c| = 2 B v^2 t \tan\alpha$`,
                'Ví dụ 4.1 (Slides 7–9)',
              ],
              [
                String.raw`Khung cố định trong từ trường biến thiên $B(t) = B_0 e^{-\omega t}$`,
                String.raw`$\Phi_m = B_0 e^{-\omega t} \pi R^2 \cos\alpha$`,
                String.raw`$|\varepsilon_c| = B_0 \omega e^{-\omega t} \pi R^2 |\cos\alpha|$`,
                'Bài tập ôn 1 (Slide 29)',
              ],
              [
                String.raw`Khung / thanh trượt gần dây dẫn thẳng vô hạn dòng $I$`,
                String.raw`$d\Phi_m = \dfrac{\mu_0 I}{2\pi y} x\,dy$`,
                String.raw`$|\varepsilon_c| = \dfrac{\mu_0 I v}{2\pi}\ln\!\left(\dfrac{b}{a}\right)$`,
                'Bài tập ôn 2 & 4 (Slides 30–31, 33)',
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-rotating-coil-ac.svg',
            alt: 'Khung dây chữ nhật quay đều với tốc độ góc omega trong từ trường đều B cùng đồ thị pha của từ thông cos(omega t) và suất điện động cảm ứng sin(omega t)',
            title: String.raw`Hình 4.3 — Khung dây quay đều trong từ trường đều & độ lệch pha giữa $\Phi_m(t)$ và $\varepsilon_c(t)$`,
            caption: String.raw`Khi góc giữa pháp tuyến $\vec{n}$ và $\vec{B}$ biến thiên $\theta = \omega t$, từ thông $\Phi_m(t) \propto \cos(\omega t)$ và suất điện động cảm ứng $\varepsilon_c(t) = -\frac{d\Phi_m}{dt} \propto \sin(\omega t)$ luôn vuông pha nhau ($\frac{\pi}{2}$).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc 3 bước "Tăng chống — Giảm bù" cho Định luật Lenz',
              content: String.raw`Để không bao giờ xác định sai chiều $I_c$ trong phòng thi, luôn làm theo đúng 3 bước:
1. **Xác định chiều từ trường ngoài $\vec{B}$** xuyên qua khung ($\otimes$ đi vào hay $\odot$ đi ra; nếu là dây thẳng vô hạn dòng $I$, dùng quy tắc nắm tay phải tìm chiều $\vec{B}$ trước).
2. **Xem từ thông $\Phi_m$ đang tăng hay giảm:** nếu $\Phi_m$ **tăng** $\implies$ vẽ $\vec{B}'$ **ngược chiều** $\vec{B}$; nếu $\Phi_m$ **giảm** $\implies$ vẽ $\vec{B}'$ **cùng chiều** $\vec{B}$.
3. **Dùng quy tắc nắm tay phải cho $\vec{B}'$:** đặt ngón cái chỉ theo chiều $\vec{B}'$, chiều khum của bốn ngón tay chính là chiều dòng điện cảm ứng $I_c$ ($\vec{B}'$ hướng $\odot \implies I_c$ ngược chiều kim đồng hồ; $\vec{B}'$ hướng $\otimes \implies I_c$ cùng chiều kim đồng hồ).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Bản chất dấu trừ trong định luật Faraday là bảo toàn năng lượng',
              content: String.raw`Nếu chiều $I_c$ không chống lại mà lại **hỗ trợ** sự biến thiên từ thông, chỉ cần nhích nhẹ nam châm một chút là lực từ sẽ hút nam châm lao vào nhanh hơn nữa, làm $I_c$ tăng vô hạn và sinh ra năng lượng từ hư không — vi phạm định luật bảo toàn năng lượng! Dấu trừ trong $\varepsilon_c = -\dfrac{d\Phi_m}{dt}$ đảm bảo ngoại lực luôn phải tốn công cơ học $dA' = -I_c\,d\Phi_m > 0$ để thắng lực từ cản trở, và phần công đó chuyển hóa thành điện năng $\varepsilon_c I_c\,dt$.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`Dẫn xuất Định luật cơ bản $\varepsilon_c = -d\Phi_m/dt$ từ bảo toàn năng lượng (Slide 6)`,
              formula: String.raw`\begin{aligned}
dA &= I_c\,d\Phi_m \\
dA' &= -dA = -I_c\,d\Phi_m \\
\varepsilon_c I_c\,dt &= dA' = -I_c\,d\Phi_m \implies \varepsilon_c = -\frac{d\Phi_m}{dt}
\end{aligned}`,
              condition: String.raw`Xét mạch kín $(C)$ dịch chuyển trong thời gian $dt$ từ vị trí ứng với thời điểm $t$ sang $t + dt$: $dA$ là công của lực từ tác dụng lên dòng cảm ứng $I_c$, $dA' = -dA$ là công ngoại lực dịch chuyển khung dây, chuyển hóa hoàn toàn thành điện năng $\varepsilon_c I_c\,dt$ của dòng cảm ứng.`,
            },
            {
              type: 'formula',
              title: 'Dẫn xuất suất điện động trên thanh chuyển động trong từ trường đều & không đều (Slides 11, 30, 33)',
              formula: String.raw`\begin{aligned}
d\Phi_m &= B\,dS = B\ell\,dx \implies |\varepsilon_c| = \left|-\frac{d\Phi_m}{dt}\right| = B\ell\frac{dx}{dt} = B\ell v \\
\Phi_m &= \int_a^b \frac{\mu_0 I}{2\pi y}\,x\,dy = \frac{\mu_0 I}{2\pi} x \ln\!\left(\frac{b}{a}\right) \implies |\varepsilon_c| = \frac{\mu_0 I}{2\pi}\frac{dx}{dt}\ln\!\left(\frac{b}{a}\right) = \frac{\mu_0 I v}{2\pi}\ln\!\left(\frac{b}{a}\right)
\end{aligned}`,
              condition: String.raw`Với dây dẫn thẳng dài vô hạn mang dòng điện $I$, cảm ứng từ tại điểm cách dây khoảng $y$ có độ lớn $B(y) = \dfrac{\mu_0 I}{2\pi y}$ (kiến thức Chương 3), nên không được kéo $B$ ra ngoài dấu tích phân mà phải chia dải song song với dây dài $x$, bề rộng $dy$ rồi lấy tích phân từ $a$ đến $b$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Thanh dẫn dài $\ell$ chuyển động vuông góc với $\vec{B}$ đều và vuông góc với thân thanh (khung chữ nhật hoặc thanh cô lập).`,
              method: String.raw`Viết $\Phi_m = B\ell y \implies U = |\varepsilon_c| = B\ell v$ và $I_c = \dfrac{B\ell v}{R}$ (nếu khép kín mạch tổng trở $R$).`,
              note: String.raw`Đổi ngay $\text{cm} \to \text{m}$ trước khi thay số; kiểm tra chiều dòng bằng định luật Lenz.`,
            },
            {
              signal: String.raw`Thanh trượt trên hai ray cắt nhau tạo góc $2\alpha$ (hoặc $\alpha$) xuất phát từ đỉnh $O$, biết điện trở trên mỗi đơn vị chiều dài $R_0$.`,
              method: String.raw`Biểu diễn diện tích tam giác $S(t)$ theo $OH = vt$ để lấy đạo hàm $|\varepsilon_c| = \left|\dfrac{d\Phi_m}{dt}\right|$, đồng thời tính chu vi tức thời $C(t)$ của $\triangle OAB$ để tìm $R(t) = R_0 C(t)$.`,
              note: String.raw`Do cả $\varepsilon_c(t)$ và $R(t)$ đều tỉ lệ bậc nhất theo $t$, biến $t$ sẽ triệt tiêu và $I_c$ trở thành hằng số!`,
            },
            {
              signal: String.raw`Khung dây đứng yên nhưng cảm ứng từ $B(t)$ cho dưới dạng hàm số của thời gian (ví dụ $B = B_0 e^{-\omega t}$).`,
              method: String.raw`Viết $\Phi_m(t) = B(t) S \cos\alpha$, giữ nguyên $S\cos\alpha$ rồi lấy đạo hàm trực tiếp theo $t$: $|\varepsilon_c| = S|\cos\alpha|\left|\dfrac{dB}{dt}\right|$.`,
              note: String.raw`Đọc kỹ góc $\alpha$ là góc giữa $\vec{B}$ và **pháp vectơ** $\vec{n}$ (dùng $\cos\alpha$) hay góc giữa $\vec{B}$ và **mặt phẳng khung** (dùng $\sin\beta$).`,
            },
            {
              signal: String.raw`Khung thanh trượt hoặc thanh dẫn chuyển động song song với một dây dẫn thẳng dài vô hạn mang dòng $I$.`,
              method: String.raw`Xác định chiều $\vec{B}$ bằng quy tắc nắm tay phải, viết $d\Phi_m = \dfrac{\mu_0 I}{2\pi r}\,dS$ trên dải song song dây rồi tích phân theo khoảng cách từ mép gần đến mép xa trước khi lấy đạo hàm theo $t$.`,
              note: String.raw`Kết quả luôn chứa nhân tử $\dfrac{\mu_0 I v}{2\pi}\ln\!\left(\dfrac{r_{\max}}{r_{\min}}\right)$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c4-ex1',
            title: 'Ví dụ 4.1 (Slides 7–9) — Thanh trượt trên ray góc 2α trong từ trường đều',
            difficulty: 'medium',
            problem: String.raw`Thanh dẫn $AB$ di chuyển từ đỉnh $O$ với vận tốc không đổi $\vec{v}$ dọc theo đường phân giác $OH$ trong từ trường đều $\vec{B}$ hướng vuông góc vào mặt phẳng hình vẽ ($\otimes$). Hai thanh ray cố định hợp với $OH$ cùng góc $\alpha$ (tức $\widehat{AOH} = \widehat{BOH} = \alpha$). Sau thời gian $t$, thanh $AB$ đi được đoạn $OH$. Tính cường độ dòng điện cảm ứng $I_c$ và xác định chiều của nó. Biết $R_0$ là điện trở trên một đơn vị chiều dài của mạch $\triangle OAB$.`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-v-angle.svg',
              alt: 'Hai thanh ray tạo góc 2 alpha tại đỉnh O với thanh dẫn AB trượt vuông góc đường phân giác vận tốc v trong từ trường đều B',
              title: String.raw`Hình học thanh dẫn trượt trên hai thanh ray tạo góc $2\alpha$ (Ví dụ 4.1)`,
              caption: String.raw`Thanh dẫn $AB$ trượt dọc đường phân giác $OH$ với vận tốc không đổi $\vec{v}$ tạo thành mạch tam giác kín $\triangle OAB$ có diện tích và chu vi cùng biến thiên theo thời gian $t$.`,
            },
            thinkingSteps: [
              String.raw`Tại thời điểm $t$, thanh $AB$ cách đỉnh $O$ một đoạn $OH = vt$ và vuông góc với $OH$. Trong tam giác vuông $OHA$: $AH = OH\tan\alpha$, $OA = \dfrac{OH}{\cos\alpha}$, và $AB = 2AH$.`,
              String.raw`Tính từ thông $\Phi_m(t) = B S_{OAB}(t)$ theo $t$, sau đó lấy đạo hàm để có độ lớn suất điện động cảm ứng $|\varepsilon_c| = \left|-\dfrac{d\Phi_m}{dt}\right|$.`,
              String.raw`Vì dây dẫn có điện trở đều theo chiều dài $R_0$, tổng điện trở tức thời của mạch kín $\triangle OAB$ tỉ lệ với chu vi: $R(t) = R_0(2AH + 2OA)$. Chia $|\varepsilon_c|$ cho $R(t)$ để rút gọn $OH = vt$, rồi áp dụng định luật Lenz tìm chiều $I_c$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính từ thông $\Phi_m(t)$ và suất điện động cảm ứng $\varepsilon_c$`,
                formula: String.raw`\begin{aligned}
\Phi_m &= B S_{OAB} = B \cdot \frac{1}{2}\,OH \cdot AB = B \cdot OH \cdot AH \\
&= B \cdot OH \cdot (OH \tan\alpha) = B (OH)^2 \tan\alpha = B (vt)^2 \tan\alpha \\
|\varepsilon_c| &= \left|-\frac{d\Phi_m}{dt}\right| = 2 B v^2 t \tan\alpha = 2 B v (OH) \tan\alpha
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tính điện trở mạch kín $R$ và cường độ dòng điện cảm ứng $I_c$',
                formula: String.raw`\begin{aligned}
R &= R_0 (2AH + 2OA) = 2 R_0 \left(OH \tan\alpha + \frac{OH}{\cos\alpha}\right) \\
I_c &= \frac{|\varepsilon_c|}{R} = \frac{2 B v (OH) \tan\alpha}{2 R_0 \left(OH \tan\alpha + \dfrac{OH}{\cos\alpha}\right)} = \frac{B v \tan\alpha}{R_0\left(\tan\alpha + \dfrac{1}{\cos\alpha}\right)} \\
&= \frac{B v \dfrac{\sin\alpha}{\cos\alpha}}{R_0 \dfrac{\sin\alpha + 1}{\cos\alpha}} = \frac{B v \sin\alpha}{R_0(1 + \sin\alpha)}
\end{aligned}`,
                condition: String.raw`Cường độ dòng điện cảm ứng $I_c$ là một hằng số **không phụ thuộc thời gian $t$**.`,
              },
              {
                type: 'text',
                title: '3. Xác định chiều dòng điện cảm ứng $I_c$',
                content: String.raw`Khi thanh $AB$ trượt sang phải ra xa đỉnh $O$, diện tích tam giác $S_{OAB}$ tăng dần $\implies$ từ thông $\Phi_m$ (với $\vec{B}$ hướng $\otimes$ vào trong mặt phẳng) **tăng**. Theo định luật Lenz, từ trường cảm ứng $\vec{B}'$ phải hướng ra ngoài mặt phẳng ($\odot$) để chống lại sự tăng của $\Phi_m$. Áp dụng quy tắc nắm tay phải, dòng điện cảm ứng $I_c$ chạy **ngược chiều kim đồng hồ** quanh $\triangle OAB$, tức trên thanh $AB$ có chiều **từ $B \to A$**.`,
              },
            ],
            pitfalls: [
              String.raw`Quên hệ số $2$ khi tính diện tích $S_{OAB} = \frac{1}{2} OH \cdot AB = OH \cdot AH$ hoặc quên nhân $2$ cho cả cạnh $OB$ trong chu vi $2AH + 2OA$.`,
              String.raw`Nhầm lẫn góc ở đỉnh $\widehat{AOB}$ là $\alpha$ thay vì $2\alpha$ (trên hình vẽ Slide 7, $\alpha$ là nửa góc $\widehat{AOH}$ giữa ray $OA$ và đường phân giác $OH$).`,
              String.raw`Quên rằng điện trở mạch $R$ cũng tăng tuyến tính theo thời gian vì chiều dài các cạnh của $\triangle OAB$ tăng tỉ lệ với $OH = vt$.`,
            ],
          },
          {
            id: 'phy00002-c4-ex2',
            title: 'Ví dụ 4.2 (Slide 10) — Thanh dẫn AB trượt trên khung chữ nhật trong từ trường đều',
            difficulty: 'basic',
            problem: String.raw`Đoạn dây dẫn $AB$ chuyển động vuông góc với các đường sức từ của một từ trường đều $B = 1\ \text{T}$ (hướng vuông góc ra ngoài mặt phẳng hình vẽ $\odot$, với đầu $B$ bên trái, đầu $A$ bên phải, thanh $AB$ trượt thẳng đứng xuống dưới theo chiều tăng tọa độ $y$) với vận tốc không đổi $v = 2\ \text{m/s}$ và luôn tiếp xúc với một khung dây dẫn cố định phía trên (Hình 9.7). Biết $AB = 50\ \text{cm}$, điện trở của đoạn $AB$ là $R_{AB} = 5\ \Omega$, điện trở của các đoạn dây khác là không đáng kể. Xác định chiều và độ lớn của dòng điện cảm ứng trên đoạn $AB$.`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-rails.svg',
              alt: 'Sơ đồ nguyên lý thanh dẫn trượt trên hai ray song song hình chữ U trong từ trường đều vuông góc mặt phẳng khung',
              title: String.raw`Mô hình thanh dẫn trượt trên khung ray song song (Ví dụ 4.2)`,
              caption: String.raw`Sơ đồ tham khảo nguyên lý thanh trượt trên khung chữ U; lưu ý đối chiếu đúng chiều $\vec{B}$ ($\odot$) và hướng trượt xuống của thanh $AB$ trong đề bài này khi áp dụng định luật Lenz.`,
            },
            thinkingSteps: [
              String.raw`Đổi các đại lượng về đơn vị SI chuẩn: $B = 1\ \text{T}$, $v = 2\ \text{m/s}$, $AB = 50\ \text{cm} = 0.50\ \text{m}$, $R = R_{AB} = 5\ \Omega$.`,
              String.raw`Viết từ thông qua phần khung kín phía trên thanh $AB$: $\Phi_m = B S = B \cdot AB \cdot y$, rồi lấy đạo hàm theo $t$ với $\dfrac{dy}{dt} = v$ để tính $|\varepsilon_c|$ và $I_c = \dfrac{|\varepsilon_c|}{R}$.`,
              String.raw`Xác định chiều $I_c$ bằng định luật Lenz: khi thanh trượt xuống, $y$ tăng $\implies \Phi_m$ (ứng với $\vec{B}$ hướng $\odot$) tăng $\implies \vec{B}'$ hướng $\otimes$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Tính suất điện động cảm ứng và độ lớn dòng điện cảm ứng $I_c$',
                formula: String.raw`\begin{aligned}
\Phi_m &= B S = B \cdot AB \cdot y \\
|\varepsilon_c| &= \left|-\frac{d\Phi_m}{dt}\right| = B \cdot AB \cdot \frac{dy}{dt} = B \cdot AB \cdot v = 1 \times 0.50 \times 2 = 1.0\ \text{V} \\
I_c &= \frac{|\varepsilon_c|}{R} = \frac{B \cdot AB \cdot v}{R} = \frac{1.0}{5} = 0.2\ \text{A}
\end{aligned}`,
              },
              {
                type: 'text',
                title: '2. Xác định chiều dòng điện cảm ứng trên đoạn $AB$',
                content: String.raw`Khi thanh $AB$ trượt xuống dưới, diện tích khung kín phía trên tăng $\implies$ từ thông $\Phi_m$ (với $\vec{B}$ hướng ra ngoài $\odot$) **tăng**. Theo định luật Lenz, từ trường cảm ứng $\vec{B}'$ hướng **vào trong** mặt phẳng ($\otimes$). Áp dụng quy tắc nắm tay phải, dòng điện cảm ứng trong khung chạy **cùng chiều kim đồng hồ**, tức trên thanh $AB$ dòng điện $I_c$ đi sang trái **từ $A \to B$** (khớp mũi tên đỏ trên Hình 9.7, Slide 10).`,
              },
            ],
            pitfalls: [
              String.raw`Quên đổi $AB = 50\ \text{cm} = 0.50\ \text{m}$ nên tính nhầm $\varepsilon_c = 100\ \text{V}$ và $I_c = 20\ \text{A}$ (sai lệch $100$ lần).`,
              String.raw`Nhìn nhầm ký hiệu $\odot$ (hướng ra ngoài mặt phẳng) thành $\otimes$ (hướng vào trong), dẫn đến xác định ngược chiều $I_c$ thành $B \to A$.`,
            ],
          },
          {
            id: 'phy00002-c4-ex3',
            title: 'Ví dụ 4.3 (Slide 11) — Hiệu điện thế giữa hai đầu thanh dẫn chuyển động thẳng đều',
            difficulty: 'basic',
            problem: String.raw`Cho thanh dẫn $AB$ dài $\ell$ chuyển động thẳng đều với vận tốc $\vec{v}$ theo phương vuông góc với thanh và vuông góc với các đường sức của một từ trường đều $\vec{B}$ ($\otimes$, hướng vào mặt phẳng hình vẽ).
a) Tính hiệu điện thế $U$ giữa hai đầu thanh.
b) Giả sử thanh dẫn được mắc khép kín thành mạch có điện trở tổng cộng $R$. Tính cường độ dòng điện cảm ứng $I_c$ trong thanh dẫn.`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-rails.svg',
              alt: 'Thanh dẫn dài l chuyển động thẳng đều với vận tốc v vuông góc với thanh và vuông góc với từ trường đều B',
              title: String.raw`Thanh dẫn dài $\ell$ chuyển động vuông góc với từ trường đều $\vec{B}$ (Ví dụ 4.3)`,
              caption: String.raw`Thanh dẫn quét diện tích $dS = \ell\,dx$ trong thời gian $dt$ khi trượt vuông góc với $\vec{B}$ ($\otimes$), tạo suất điện động giữa hai đầu thanh và dòng điện khi khép mạch qua điện trở $R$.`,
            },
            thinkingSteps: [
              String.raw`Trong khoảng thời gian vô cùng nhỏ $dt$, thanh quét được một đoạn đường $dx = v\,dt$, tạo ra diện tích quét nguyên tố $dS = \ell\,dx$.`,
              String.raw`Tính vi phân từ thông $d\Phi_m = B\,dS = B\ell\,dx$, suy ra độ lớn suất điện động cảm ứng (chính là hiệu điện thế hở mạch giữa hai đầu thanh) $U = |\varepsilon_c| = \left|-\dfrac{d\Phi_m}{dt}\right|$.`,
              String.raw`Với câu (b), áp dụng định luật Ohm $I_c = \dfrac{U}{R}$ khi thanh đóng vai trò nguồn suất điện động trong mạch kín có điện trở $R$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Câu (a) & Câu (b) — Hiệu điện thế $U$ và cường độ dòng cảm ứng $I_c$',
                formula: String.raw`\begin{aligned}
d\Phi_m &= B\,dS = B\ell\,dx \\
U &= |\varepsilon_c| = \left|-\frac{d\Phi_m}{dt}\right| = B\ell\frac{dx}{dt} = B\ell v \\
I_c &= \frac{U}{R} = \frac{B\ell v}{R}
\end{aligned}`,
                condition: String.raw`Kết quả $U = B\ell v$ là công thức chuẩn cho suất điện động chuyển động khi $\vec{v} \perp \vec{B}$ và thanh vuông góc với cả $\vec{v}$ lẫn $\vec{B}$.`,
              },
            ],
            pitfalls: [
              String.raw`Nếu thanh chuyển động **cô lập** (mạch hở, không nối vào khung dây), giữa hai đầu thanh vẫn tồn tại hiệu điện thế $U = B\ell v$ nhưng không có dòng điện liên tục chạy trong thanh; công thức $I_c = U/R$ ở câu (b) chỉ áp dụng khi thanh nối khép kín thành mạch có điện trở $R$.`,
            ],
          },
          {
            id: 'phy00002-c4-ex4',
            title: 'Bài tập ôn 1 (Slide 29) — Khung dây tròn đặt trong từ trường suy giảm theo hàm mũ',
            difficulty: 'basic',
            problem: String.raw`Một khung dây dẫn tròn bán kính $R$ được đặt trong một từ trường đều có độ lớn biến thiên theo thời gian $B = B_0 e^{-\omega t}$, với $B_0$ không đổi và vectơ $\vec{B}$ hợp với pháp vectơ mặt phẳng khung dây một góc $\alpha$ không đổi. Tính suất điện động cảm ứng xuất hiện trong khung.`,
            problemFigure: {
              src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
              alt: 'Khung dây kín đứng yên đặt trong từ trường đều có độ lớn B biến thiên theo thời gian minh họa định luật Faraday-Lenz',
              title: String.raw`Khung dây kín trong từ trường biến thiên theo thời gian $B(t)$`,
              caption: String.raw`Minh họa hiện tượng cảm ứng điện từ khi diện tích khung và góc $\alpha$ cố định còn độ lớn cảm ứng từ $B(t)$ thay đổi theo thời gian.`,
            },
            thinkingSteps: [
              String.raw`Khung dây đứng yên nên diện tích $S = \pi R^2$ và góc $\alpha$ đều là hằng số; chỉ có độ lớn $B(t) = B_0 e^{-\omega t}$ biến thiên theo thời gian.`,
              String.raw`Viết từ thông $\Phi_m(t) = B(t) S \cos\alpha = B_0 e^{-\omega t}\pi R^2 \cos\alpha$, lấy đạo hàm $\dfrac{d\Phi_m}{dt}$ bằng quy tắc $(e^{-\omega t})' = -\omega e^{-\omega t}$ rồi lấy trị tuyệt đối tìm độ lớn $|\varepsilon_c|$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Thiết lập từ thông và tính suất điện động cảm ứng $\varepsilon_c$`,
                formula: String.raw`\begin{aligned}
\Phi_m &= B S \cos\alpha = B_0 e^{-\omega t} \pi R^2 \cos\alpha \\
\frac{d\Phi_m}{dt} &= -B_0 \omega e^{-\omega t} \pi R^2 \cos\alpha \\
|\varepsilon_c| &= \left|-\frac{d\Phi_m}{dt}\right| = B_0 \omega e^{-\omega t} \pi R^2 |\cos\alpha|
\end{aligned}`,
                condition: String.raw`Với góc nhọn $0 \le \alpha < \frac{\pi}{2}$ (nên $\cos\alpha > 0$), biểu thức gọn thành $\varepsilon_c = B_0 \omega e^{-\omega t} \pi R^2 \cos\alpha$ (khớp Slide 29).`,
              },
            ],
            pitfalls: [
              String.raw`Quên nhân thêm hệ số $-\omega$ khi đạo hàm hàm hợp $e^{-\omega t}$ theo $t$.`,
              String.raw`Thay nhầm $\cos\alpha$ thành $\sin\alpha$ mặc dù đề đã cho rõ $\alpha$ là góc hợp với **pháp vectơ** mặt phẳng khung dây.`,
            ],
          },
          {
            id: 'phy00002-c4-ex5',
            title: 'Bài tập ôn 2 (Slides 30–31) — Khung thanh trượt đặt gần dòng điện thẳng vô hạn',
            difficulty: 'hard',
            problem: String.raw`Một khung dây dẫn gồm hai dây ray dài song song nối với nhau ở đầu trái bằng một điện trở $R$, và một thanh trượt vuông góc hai ray. Đặt khung nằm cùng mặt phẳng và ở phía trên một dây dẫn thẳng dài vô hạn mang dòng điện $I$ chạy sang trái, song song với hai ray; khoảng cách từ dòng $I$ đến hai ray lần lượt là $a$ và $b$ ($b > a$). Cho thanh trượt sang phải với vận tốc không đổi $v$ (bỏ qua điện trở các ray và thanh trượt). Xác định chiều và độ lớn dòng điện cảm ứng $I_c$ trong khung.`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-near-wire.svg',
              alt: 'Khung ray song song và thanh dẫn trượt đặt đồng phẳng gần dây dẫn thẳng dài vô hạn mang dòng điện I tạo từ trường không đều',
              title: String.raw`Sơ đồ khung thanh trượt đặt gần dây dẫn thẳng dài vô hạn`,
              caption: String.raw`Sơ đồ tham khảo nguyên lý tích phân từ thông trong từ trường không đều $B(y) \propto 1/y$ (hình vẽ xoay $90^\circ$ so với đề bài: ở Bài tập ôn 2, dây $I$ nằm ngang hướng sang trái và thanh trượt sang phải trên hai ray cách dây đoạn $a, b$).`,
            },
            thinkingSteps: [
              String.raw`Dòng thẳng $I$ chạy sang trái $\implies$ theo quy tắc nắm tay phải, trong miền phía trên dây (nơi đặt khung), từ trường $\vec{B}$ hướng **vuông góc vào trong** mặt phẳng hình vẽ ($\otimes$) và có độ lớn không đều $B(y) = \dfrac{\mu_0 I}{2\pi y}$.`,
              String.raw`Tại thời điểm $t$, gọi $x$ là khoảng cách từ cạnh chứa điện trở $R$ đến thanh trượt ($\dfrac{dx}{dt} = v$). Chia diện tích khung thành các dải hình chữ nhật hẹp song song dòng $I$, chiều dài $x$, bề rộng $dy$, diện tích $dS = x\,dy$, rồi tích phân từ $y = a$ đến $y = b$ để tìm $\Phi_m(x)$.`,
              String.raw`Lấy đạo hàm theo thời gian tìm $|\varepsilon_c| = \left|-\dfrac{d\Phi_m}{dt}\right|$ và $I_c = \dfrac{|\varepsilon_c|}{R}$, cuối cùng áp dụng định luật Lenz tìm chiều $I_c$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính từ thông $\Phi_m$ gửi qua mạch kín`,
                formula: String.raw`\begin{aligned}
d\Phi_m &= B\,dS = \frac{\mu_0 I}{2\pi y}\,x\,dy \\
\Phi_m &= \frac{\mu_0 I}{2\pi} x \int_a^b \frac{dy}{y} = \frac{\mu_0 I}{2\pi} x \ln\!\left(\frac{b}{a}\right)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`2. Tính suất điện động cảm ứng $\varepsilon_c$ và cường độ dòng $I_c$`,
                formula: String.raw`\begin{aligned}
|\varepsilon_c| &= \left|-\frac{d\Phi_m}{dt}\right| = \frac{\mu_0 I}{2\pi}\frac{dx}{dt}\ln\!\left(\frac{b}{a}\right) = \frac{\mu_0 I v}{2\pi}\ln\!\left(\frac{b}{a}\right) \\
I_c &= \frac{|\varepsilon_c|}{R} = \frac{\mu_0 I}{2\pi}\frac{v}{R}\ln\!\left(\frac{b}{a}\right)
\end{aligned}`,
              },
              {
                type: 'text',
                title: '3. Xác định chiều dòng điện cảm ứng $I_c$',
                content: String.raw`Khi thanh trượt sang phải, chiều dài $x$ tăng $\implies$ từ thông $\Phi_m$ (với $\vec{B}$ hướng vào trong $\otimes$) **tăng**. Theo định luật Lenz, từ trường cảm ứng $\vec{B}'$ hướng **ra ngoài** mặt phẳng ($\odot$) $\implies$ theo quy tắc nắm tay phải, dòng điện cảm ứng $I_c$ chạy **ngược chiều kim đồng hồ** trong khung (khớp Slide 31).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm lẫn lấy giá trị trung bình $B$ tại trung điểm $\frac{a+b}{2}$ thay vì tích phân $\int_a^b \frac{dy}{y} = \ln(b/a)$.`,
              String.raw`Xác định sai chiều $\vec{B}$ do dòng $I$ chạy sang trái gây ra ở phía trên dây (luôn nắm tay phải: ngón cái chỉ sang trái $\implies$ các đầu ngón tay phía trên dây đâm vào mặt phẳng $\otimes$).`,
            ],
          },
          {
            id: 'phy00002-c4-ex6',
            title: 'Bài tập ôn 3 (Slide 32) — Tính cảm ứng từ B từ hiệu điện thế trên đoạn dây chuyển động',
            difficulty: 'basic',
            problem: String.raw`Một đoạn dây dẫn thẳng dài $\ell = 40\ \text{cm}$ chuyển động đều với vận tốc $v = 5\ \text{m/s}$ theo phương vuông góc với các đường cảm ứng từ của một từ trường đều (và vuông góc với đoạn dây). Hiệu điện thế giữa hai đầu đoạn dây là $U = 0.6\ \text{V}$. Tính cảm ứng từ $B$.`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-rails.svg',
              alt: 'Thanh dẫn dài l chuyển động thẳng đều vuông góc với từ trường đều B sinh hiệu điện thế cảm ứng giữa hai đầu thanh',
              title: String.raw`Mô hình thanh dẫn chuyển động đều trong từ trường đều $\vec{B}$`,
              caption: String.raw`Đoạn dây dẫn dài $\ell$ chuyển động vuông góc với chính nó và vuông góc với các đường cảm ứng từ $\vec{B}$ đều tạo ra hiệu điện thế $U$ giữa hai đầu thanh.`,
            },
            thinkingSteps: [
              String.raw`Đổi chiều dài về hệ SI: $\ell = 40\ \text{cm} = 0.40\ \text{m}$.`,
              String.raw`Áp dụng trực tiếp công thức hiệu điện thế chuyển động từ Ví dụ 4.3 (Slide 11): $U = B\ell v \implies B = \dfrac{U}{\ell v}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính cảm ứng từ $B$',
                formula: String.raw`U = B\ell v \implies B = \frac{U}{\ell v} = \frac{0.6}{0.40 \times 5} = \frac{0.6}{2.0} = 0.3\ \text{T}`,
              },
            ],
            pitfalls: [
              String.raw`Quên đổi $40\ \text{cm} = 0.40\ \text{m}$ nên tính nhầm $B = 0.003\ \text{T}$ (nhỏ hơn thực tế $100$ lần).`,
            ],
          },
          {
            id: 'phy00002-c4-ex7',
            title: 'Bài tập ôn 4 (Slide 33) — Thanh dẫn chuyển động song song dây dài mang dòng điện I',
            difficulty: 'hard',
            problem: String.raw`Một thanh dẫn dài $\ell$ chuyển động với vận tốc không đổi $\vec{v}$ song song với một dây dẫn thẳng dài vô hạn mang dòng điện $I$ (Hình 6.6). Trục của thanh luôn vuông góc với dây và đầu gần của thanh cách dây một đoạn $r$. Chứng minh rằng độ lớn của suất điện động cảm ứng xuất hiện trên thanh là:
$$\varepsilon_c = \frac{\mu_0 I v}{2\pi}\ln\!\left(1 + \frac{\ell}{r}\right)$$`,
            problemFigure: {
              src: '/figures/phy00002/c4-sliding-rod-near-wire.svg',
              alt: 'Thanh dẫn thẳng dài l đặt vuông góc và chuyển động song song với dây dẫn thẳng dài vô hạn mang dòng điện I ở khoảng cách từ r đến r cộng l',
              title: String.raw`Thanh dẫn chuyển động song song dây dẫn thẳng dài vô hạn`,
              caption: String.raw`Sơ đồ tham khảo vùng từ trường không đều $B(x) \propto 1/x$ gần dây thẳng dài; lưu ý ở Bài tập ôn 4 là **thanh dẫn rời** (không có khung ray kín hay điện trở $R$), đầu gần cách dây $r$ và đầu xa cách $r + \ell$.`,
            },
            thinkingSteps: [
              String.raw`Tại khoảng cách $x$ tính từ dây dẫn thẳng dài ($r \le x \le r + \ell$), cảm ứng từ do dòng $I$ gây ra vuông góc với mặt phẳng chuyển động và có độ lớn $B(x) = \dfrac{\mu_0 I}{2\pi x}$.`,
              String.raw`Xét phần tử chiều dài $dx$ trên thanh ở khoảng cách $x$: sau thời gian $t$, thanh dịch chuyển đoạn $y = vt$, phần tử $dx$ quét diện tích $dS = y\,dx$ với từ thông $d\Phi_m = B(x) y\,dx$.`,
              String.raw`Tích phân $x$ từ đầu gần $r$ đến đầu xa $r + \ell$ để tìm từ thông $\Phi_m$ thanh quét được, rồi lấy đạo hàm theo $t$ với $\dfrac{dy}{dt} = v$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính từ thông $\Phi_m$ thanh quét được sau thời gian $t$`,
                formula: String.raw`\begin{aligned}
d\Phi_m &= B\,dS = \frac{\mu_0 I}{2\pi x}\,y\,dx \\
\Phi_m &= \frac{\mu_0 I}{2\pi} y \int_r^{r+\ell} \frac{dx}{x} = \frac{\mu_0 I}{2\pi} y \ln\!\left(\frac{r + \ell}{r}\right)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tính độ lớn suất điện động cảm ứng trên thanh',
                formula: String.raw`|\varepsilon_c| = \left|-\frac{d\Phi_m}{dt}\right| = \frac{\mu_0 I}{2\pi}\frac{dy}{dt}\ln\!\left(\frac{r + \ell}{r}\right) = \frac{\mu_0 I v}{2\pi}\ln\!\left(1 + \frac{\ell}{r}\right)`,
                condition: String.raw`Điều phải chứng minh (khớp hoàn toàn Slide 33).`,
              },
            ],
            pitfalls: [
              String.raw`Đặt nhầm cận tích phân từ $0$ đến $\ell$ thay vì từ $r$ đến $r + \ell$ (làm tích phân $\int_0^\ell \frac{dx}{x}$ phân kỳ!).`,
              String.raw`Nhầm biến tích phân $x$ (khoảng cách vuông góc tới dây) với tọa độ dịch chuyển $y = vt$ dọc theo dây.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc 4 kết luận của thí nghiệm Faraday và điều kiện sinh dòng cảm ứng $\dfrac{d\Phi_m}{dt} \ne 0$.`,
          String.raw`Phát biểu đúng định luật Lenz và thực hành thành thạo 3 bước "Tăng chống — Giảm bù" tìm chiều $I_c$.`,
          String.raw`Nắm vững định luật cơ bản $\varepsilon_c = -\dfrac{d\Phi_m}{dt}$ và cách dẫn xuất từ bảo toàn công $dA' = -I_c\,d\Phi_m$.`,
          String.raw`Sử dụng nhanh $U = B\ell v$ cho thanh chuyển động trong từ trường đều và kiểm tra đổi đơn vị SI ($\text{cm} \to \text{m}$).`,
          String.raw`Biết thiết lập tích phân $\Phi_m = \int \dfrac{\mu_0 I}{2\pi r}\,dS$ khi khung hoặc thanh đặt cạnh dòng điện thẳng dài vô hạn.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c4-fc1',
            question: String.raw`Phát biểu Định luật Lenz về chiều dòng điện cảm ứng $I_c$.`,
            answer: String.raw`Dòng điện cảm ứng phải có chiều sao cho từ trường do nó sinh ra có tác dụng chống lại nguyên nhân đã sinh ra nó (từ thông $\Phi_m$ tăng $\implies \vec{B}'$ ngược chiều $\vec{B}$; $\Phi_m$ giảm $\implies \vec{B}'$ cùng chiều $\vec{B}$).`,
            tag: 'Định luật Lenz',
          },
          {
            id: 'phy00002-c4-fc2',
            question: String.raw`Viết công thức Định luật cơ bản của hiện tượng cảm ứng điện từ (Định luật Faraday) và nêu ý nghĩa dấu trừ.`,
            answer: String.raw`$\varepsilon_c = -\dfrac{d\Phi_m}{dt}$ (với $\Phi_m$ tính bằng $\text{Wb}$, $\varepsilon_c$ tính bằng $\text{V}$). Dấu trừ biểu thị định luật Lenz (suất điện động cảm ứng luôn có chiều chống lại sự biến thiên từ thông).`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc3',
            question: String.raw`Nêu 4 kết luận rút ra từ thí nghiệm Faraday (Slide 4).`,
            answer: String.raw`(1) $\dfrac{d\Phi_m}{dt} \to I_c$; (2) $\dfrac{d\Phi_m}{dt} \sim I_c$; (3) $\dfrac{d\Phi_m}{dt} = 0 \implies I_c = 0$; (4) Chiều của $I_c$ phụ thuộc chiều tăng hay giảm của $\Phi_m$.`,
            tag: 'Lý thuyết',
          },
          {
            id: 'phy00002-c4-fc4',
            question: String.raw`Một thanh dẫn dài $\ell$ chuyển động thẳng đều vận tốc $v$ vuông góc với thanh và vuông góc với từ trường đều $\vec{B}$. Hiệu điện thế giữa hai đầu thanh bằng bao nhiêu?`,
            answer: String.raw`$U = |\varepsilon_c| = B\ell v$. Nếu thanh khép kín thành mạch có điện trở tổng cộng $R$ thì cường độ dòng điện cảm ứng là $I_c = \dfrac{B\ell v}{R}$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc5',
            question: String.raw`Trong Ví dụ 4.1 (thanh $AB$ trượt đều vận tốc $v$ từ đỉnh $O$ trên ray góc $2\alpha$, điện trở đơn vị chiều dài $R_0$), cường độ dòng $I_c$ có phụ thuộc thời gian $t$ không?`,
            answer: String.raw`Không! $I_c = \dfrac{B v \sin\alpha}{R_0(1 + \sin\alpha)}$ là hằng số vì cả suất điện động $\varepsilon_c = 2 B v^2 t \tan\alpha$ và điện trở chu vi $R(t)$ đều tỉ lệ bậc nhất với thời gian $t$.`,
            tag: 'Ví dụ chuẩn',
          },
          {
            id: 'phy00002-c4-fc6',
            question: String.raw`Độ lớn suất điện động cảm ứng trên thanh dài $\ell$ chuyển động vận tốc $v$ song song dây thẳng dài dòng $I$ (trục thanh vuông góc dây, đầu gần cách dây $r$) là gì?`,
            answer: String.raw`$|\varepsilon_c| = \dfrac{\mu_0 I v}{2\pi}\ln\!\left(1 + \dfrac{\ell}{r}\right)$, thu được bằng cách tích phân $d\Phi_m = \dfrac{\mu_0 I}{2\pi x}\,y\,dx$ từ $x = r$ đến $x = r + \ell$ rồi đạo hàm theo $t$.`,
            tag: 'Tích phân từ thông',
          },
        ],
      },

      // =======================================================================
      // TOPIC 4.2 (Phần 1) — Hiện tượng tự cảm, Độ tự cảm L & Suất điện động tự cảm
      // (Slides 12–16, Slide 21 [4.3 Đọc thêm] & Bài tập ôn 5, Slides 34–37)
      // =======================================================================
      {
        id: 'PHY00002-c4-t2',
        title:
          '4.2 (Phần 1). Hiện tượng tự cảm, Độ tự cảm L & Suất điện động tự cảm',
        summary:
          'Định nghĩa hiện tượng tự cảm và thí nghiệm đóng/ngắt khóa K với điện kế (G), từ thông riêng Φm = Li, suất điện động tự cảm εtc = -L di/dt, độ tự cảm solenoid dài L = μ0(N²/ℓ)S, bài toán đồ thị i(t) suy ra εtc(t), và ghi chú minh bạch về mục 4.3 Hiện tượng hỗ cảm (Đọc thêm).',
        keywords: [
          'hiện tượng tự cảm',
          'dòng điện tự cảm',
          'suất điện động tự cảm',
          'hệ số tự cảm',
          'độ tự cảm',
          'Henry',
          'solenoid',
          'đồ thị suất điện động tự cảm',
          'hiện tượng hỗ cảm',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Định nghĩa Hiện tượng tự cảm (Slide 12)',
            content: String.raw`**Phát biểu nguyên văn (Slide 12):** *"Dòng điện được sinh ra trong mạch, do sự cảm ứng của dòng điện trong chính mạch đó được gọi là **dòng điện tự cảm** và hiện tượng nói trên gọi là **hiện tượng tự cảm**."*`,
          },
          {
            type: 'table',
            title: 'Thí nghiệm đóng và ngắt khóa $K$ với ống dây lõi sắt & điện kế $(G)$ (Slides 12–13)',
            headers: [
              'Thao tác khóa $K$',
              'Biến thiên dòng nguồn $i_0$ qua ống dây',
              'Chiều dòng tự cảm $i_{tc}$ trong ống dây',
              'Chiều $i_{tc}$ qua điện kế $(G)$ & Hiện tượng kim',
            ],
            rows: [
              [
                '**Khi khóa $K$ đóng** (Slide 12)',
                String.raw`$i_0$ qua ống dây **tăng**`,
                String.raw`$i_{tc}$ **ngược chiều** $i_0$ (chống lại sự tăng dòng)`,
                String.raw`$i_{tc}$ đi từ **$A \to B$** (cùng chiều dòng qua $G$), làm kim lệch vượt qua vị trí ổn định $g$ rồi quay về ổn định tại $g$.`,
              ],
              [
                '**Khi khóa $K$ ngắt** (Slide 13)',
                String.raw`$i_0$ qua ống dây **giảm**`,
                String.raw`$i_{tc}$ **cùng chiều** $i_0$ (chống lại sự giảm dòng)`,
                String.raw`$i_{tc}$ đi từ **$B \to A$** (ngược chiều dòng ban đầu qua $G$), làm kim giật ngược qua vạch $0$ rồi mới trở về $0$.`,
              ],
            ],
          },
          {
            type: 'formula',
            title: 'Từ thông riêng và Suất điện động tự cảm (Slide 14)',
            formula: String.raw`\Phi_m = L i, \qquad \varepsilon_{tc} = -\frac{d\Phi_m}{dt} = -L\frac{di}{dt}`,
            condition: String.raw`Do từ thông riêng $\Phi_m \sim B \sim i$, hệ số tỉ lệ $L$ gọi là **hệ số tự cảm (độ tự cảm)** của cuộn dây (chỉ phụ thuộc cấu tạo hình học và môi trường từ, không phụ thuộc $i$ khi không có lõi sắt bão hòa). Đơn vị SI của $L$ là **Henry ($\text{H}$)**, với $1\ \text{H} = 1\ \text{Wb/A} = 1\ \text{V}\cdot\text{s/A}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-self-inductance-graph.svg',
            alt: 'Đồ thị hai tầng so sánh dòng điện i(t) biến thiên tuyến tính từng đoạn và đồ thị bậc thang suất điện động tự cảm tương ứng',
            title: String.raw`Hình 4.4 — Liên hệ giữa đồ thị dòng điện $i(t)$ từng đoạn và hàm bậc thang $\varepsilon_{tc}(t) = -L\frac{di}{dt}$`,
            caption: String.raw`Trên mỗi khoảng tuyến tính của $i(t)$, suất điện động tự cảm $\varepsilon_{tc}(t)$ là hằng số tỉ lệ với âm độ dốc: dòng tăng $\Rightarrow \varepsilon_{tc} < 0$, dòng không đổi $\Rightarrow \varepsilon_{tc} = 0$, dòng giảm $\Rightarrow \varepsilon_{tc} > 0$.`,
          },
          {
            type: 'formula',
            title: 'Độ tự cảm của ống dây dài (Solenoid rỗng) (Slide 15)',
            formula: String.raw`L = \mu_0 \frac{N^2}{\ell} S`,
            condition: String.raw`Áp dụng cho solenoid rỗng (chân không / không khí) gồm $N$ vòng dây, chiều dài $\ell$ rất lớn so với bán kính ống, diện tích tiết diện ngang $S$, với hằng số từ thẩm chân không $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$ (hay $\text{T}\cdot\text{m/A}$).`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú minh bạch về Mục 4.3. Hiện tượng hỗ cảm (Slide 21)',
            content: String.raw`Trong bộ slide gốc ` + '`Bai giang Chuong 4.pdf`' + String.raw` (Slide 21), mục **4.3. Hiện tượng hỗ cảm** được giảng viên đánh dấu nguyên trang là **ĐỌC THÊM** và không trình bày công thức hay ví dụ tính toán riêng trong slide bài giảng. Sinh viên chỉ cần tập trung trọng tâm lý thuyết và bài tập của ba mục giảng chính: **4.1 Hiện tượng cảm ứng**, **4.2 Hiện tượng tự cảm (gồm mạch RL)** và **4.4 Năng lượng từ trường**.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Độ tự cảm $L$ đóng vai trò như "quán tính" của dòng điện',
              content: String.raw`Trong cơ học, vật có khối lượng $m$ càng lớn thì càng khó thay đổi vận tốc đột ngột ($F = m\frac{dv}{dt}$). Trong điện từ học, cuộn dây có độ tự cảm $L$ càng lớn thì càng chống lại mạnh mẽ sự thay đổi nhanh của dòng điện ($\varepsilon_{tc} = -L\frac{di}{dt}$): dòng muốn tăng thì cuộn dây sinh $i_{tc}$ cản lại; dòng muốn ngắt thì cuộn dây sinh $i_{tc}$ kéo dòng chạy tiếp.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Mẹo đọc dấu $\varepsilon_{tc}(t)$ tức thì trên đồ thị $i(t)$ từng đoạn`,
              content: String.raw`Vì $\varepsilon_{tc} = -L\dfrac{di}{dt}$ tỉ lệ với **âm hệ số góc** của đồ thị $i(t)$:
- Đoạn thẳng **dốc lên** ($\dfrac{di}{dt} > 0$) $\implies \varepsilon_{tc}$ là hằng số **âm**.
- Đoạn thẳng **nằm ngang** ($\dfrac{di}{dt} = 0$) $\implies \varepsilon_{tc} = 0$.
- Đoạn thẳng **dốc xuống** ($\dfrac{di}{dt} < 0$) $\implies \varepsilon_{tc}$ là hằng số **dương**.
Đồng thời kiểm tra kỹ đơn vị trục: nếu $i$ theo $\text{mA}$ và $t$ theo $\text{ms}$ thì $\dfrac{10^{-3}\ \text{A}}{10^{-3}\ \text{s}} = 1\ \text{A/s}$, nên khi nhân với $L$ theo $\text{mH}$ sẽ ra ngay $\varepsilon_{tc}$ theo $\text{mV}$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Dẫn xuất độ tự cảm của ống dây dài (Solenoid rỗng) (Slide 15)',
              formula: String.raw`\begin{aligned}
B &= \mu_0 \frac{N}{\ell} i \\
\Phi_m &= N B S = N \left(\mu_0 \frac{N}{\ell} i\right) S = \mu_0 \frac{N^2}{\ell} S \cdot i \\
\Phi_m &= L i \implies L = \mu_0 \frac{N^2}{\ell} S
\end{aligned}`,
              condition: String.raw`Vì $\ell$ rất lớn so với bán kính solenoid, từ trường bên trong lòng ống được xem là đều dọc theo trục với độ lớn $B = \mu_0 \frac{N}{\ell} i$. Nhân $N$ vòng dây vì từ thông gửi qua mỗi vòng đều là $BS$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Cho số vòng $N$, chiều dài $\ell$, tiết diện $S$ (hoặc đường kính $d$) của solenoid rỗng và tốc độ tăng/giảm của dòng điện $\dfrac{di}{dt}$.`,
              method: String.raw`Đổi $\ell \to \text{m}$, $S \to \text{m}^2$ (chú ý $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$), tính $L = \mu_0 \dfrac{N^2}{\ell} S$, sau đó tính $\varepsilon_{tc} = -L\dfrac{di}{dt}$.`,
              note: String.raw`Dòng **giảm** với tốc độ $50\ \text{A/s}$ nghĩa là $\dfrac{di}{dt} = -50\ \text{A/s} \implies \varepsilon_{tc} = -L(-50) = +50L > 0$.`,
            },
            {
              signal: String.raw`Cho độ tự cảm $L$ và đồ thị $i(t)$ dạng đường gấp khúc tuyến tính từng đoạn, yêu cầu tính hoặc vẽ đồ thị $\varepsilon_{tc}(t)$.`,
              method: String.raw`Trên mỗi đoạn $[t_1, t_2]$, tính hệ số góc $a = \dfrac{i(t_2) - i(t_1)}{t_2 - t_1}$ (hoặc lập $i = at + b$) rồi suy ra $\varepsilon_{tc} = -La$ (hằng số bậc thang trên đoạn đó).`,
              note: String.raw`Luôn kiểm tra đơn vị của cả hai trục tọa độ ($i$ bằng $\text{A}$ hay $\text{mA}$; $t$ bằng $\text{s}$ hay $\text{ms}$) trước khi nhân với $L$.`,
            },
            {
              signal: String.raw`Hỏi hiện tượng định tính (chiều $i_{tc}$, chiều lệch kim điện kế) khi đóng hoặc ngắt khóa $K$ trong mạch có cuộn cảm.`,
              method: String.raw`Đóng $K \implies i_0$ tăng $\implies i_{tc}$ ngược chiều $i_0$; Ngắt $K \implies i_0$ giảm $\implies i_{tc}$ cùng chiều $i_0$. Lần theo mạch vòng kín chứa cuộn cảm và điện kế để suy ra chiều đi qua $G$.`,
              note: String.raw`Khi ngắt $K$, nguồn điện đã bị tách khỏi mạch, dòng $i_{tc}$ khép kín duy nhất qua vòng (ống dây + điện kế).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c4-ex8',
            title: 'Ví dụ 4.4 (Slides 15–16) — Độ tự cảm và suất điện động tự cảm của solenoid rỗng',
            difficulty: 'basic',
            problem: String.raw`Một solenoid rỗng có $N$ vòng và chiều dài $\ell$. Xem $\ell$ lớn hơn nhiều so với bán kính của solenoid.
1) Tìm biểu thức độ tự cảm $L$ của ống dây.
2) Nếu ống dây có $N = 300$ vòng, chiều dài $\ell = 25\ \text{cm}$ và diện tích tiết diện ngang $S = 4\ \text{cm}^2$. Tính $L$.
3) Nếu tốc độ giảm của dòng điện qua ống là $50\ \text{A/s}$, hãy tính suất điện động tự cảm $\varepsilon_{tc}$ của ống dây.`,
            problemFigure: {
              src: '/figures/phy00002/c3-solenoid-toroid.svg',
              alt: 'Mặt cắt ống dây solenoid dài có N vòng dây, chiều dài l và diện tích tiết diện ngang S',
              title: String.raw`Mô hình hình học ống dây Solenoid rỗng dài $\ell$ (Ví dụ 4.4)`,
              caption: String.raw`Xem bảng (a): từ trường đều dọc trục bên trong solenoid dài cho phép thiết lập từ thông riêng qua $N$ vòng dây và suy ra độ tự cảm $L$.`,
            },
            thinkingSteps: [
              String.raw`Ý (1): Viết từ trường trong lòng solenoid dài $B = \mu_0 \frac{N}{\ell} i$, tính tổng từ thông qua $N$ vòng $\Phi_m = NBS$ rồi đồng nhất với $\Phi_m = Li$.`,
              String.raw`Ý (2): Đổi đơn vị SI cẩn thận: $\ell = 25\ \text{cm} = 0.25\ \text{m}$, $S = 4\ \text{cm}^2 = 4 \times 10^{-4}\ \text{m}^2$, $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$.`,
              String.raw`Ý (3): Dòng điện **giảm** $50\ \text{A/s}$ nên $\dfrac{di}{dt} = -50\ \text{A/s}$. Thay vào $\varepsilon_{tc} = -L\dfrac{di}{dt} = 50 L$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Thiết lập công thức độ tự cảm $L$ của solenoid dài',
                formula: String.raw`\Phi_m = N B S = N \left(\mu_0 \frac{N}{\ell} i\right) S = L i \implies L = \mu_0 \frac{N^2}{\ell} S`,
              },
              {
                type: 'formula',
                title: '2. Thế số tính độ tự cảm $L$',
                formula: String.raw`\begin{aligned}
L &= (4\pi \times 10^{-7}) \cdot \frac{300^2}{0.25} \cdot (4 \times 10^{-4}) \\
&= (4\pi \times 10^{-7}) \cdot 360000 \cdot (4 \times 10^{-4}) \\
&\approx 1.8096 \times 10^{-4}\ \text{H} \approx 0.181\ \text{mH}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`3. Tính suất điện động tự cảm $\varepsilon_{tc}$`,
                formula: String.raw`\varepsilon_{tc} = -L\frac{di}{dt} = -L \times (-50) = 50 L \approx 50 \times (1.8096 \times 10^{-4}) \approx 9.048 \times 10^{-3}\ \text{V} \approx 9.05\ \text{mV}`,
                condition: String.raw`Khớp hoàn toàn đáp số trên Slide 15–16: $L = 0.181\ \text{mH}$, $\varepsilon_{tc} = 9.05\ \text{mV}$.`,
              },
            ],
            pitfalls: [
              String.raw`Đổi sai $4\ \text{cm}^2 = 4 \times 10^{-2}\ \text{m}^2$ thay vì $4 \times 10^{-4}\ \text{m}^2$ (lệch $100$ lần!).`,
              String.raw`Quên bình phương số vòng $N^2$ trong $L = \mu_0 \frac{N^2}{\ell} S$ (một hệ số $N$ đến từ cảm ứng từ $B$, hệ số $N$ thứ hai đến từ $N$ vòng dây của từ thông $\Phi_m = NBS$).`,
            ],
          },
          {
            id: 'phy00002-c4-ex9',
            title: 'Bài tập ôn 5 (Slides 34–37) — Vẽ đồ thị suất điện động tự cảm từ đồ thị i(t)',
            difficulty: 'medium',
            problem: String.raw`Dòng điện chạy trong cuộn dây có độ tự cảm $L = 4.0\ \text{mH}$ biến thiên theo thời gian như đồ thị gấp khúc trên Hình 6.7 (trục tung $i$ đơn vị $\text{mA}$, trục hoành $t$ đơn vị $\text{ms}$), nối qua các điểm đỉnh:
$$(t,\, i) = (0,\, 0) \to (4,\, -2) \to (8,\, 3) \to (10,\, 3) \to (12,\, 0)$$
Xác định giá trị và mô tả đồ thị biểu diễn suất điện động tự cảm $\varepsilon_{tc}(t)$ trong khoảng thời gian từ $0$ đến $12\ \text{ms}$.`,
            problemFigure: {
              src: '/figures/phy00002/c4-self-inductance-graph.svg',
              alt: 'Đồ thị mẫu hai tầng minh họa phương pháp suy ra suất điện động tự cảm bậc thang từ độ dốc của đồ thị dòng điện i(t) từng đoạn',
              title: String.raw`Mô hình phương pháp đọc đồ thị $i(t) \to \varepsilon_{tc}(t)$`,
              caption: String.raw`Hình minh họa tổng quát cách chuyển từng đoạn tuyến tính của đồ thị $i(t)$ sang các mức hằng số bậc thang của $\varepsilon_{tc}(t) = -L\frac{di}{dt}$ (áp dụng cho 4 đoạn dữ kiện của đề bài).`,
            },
            thinkingSteps: [
              String.raw`Kiểm tra đơn vị trên Hình 6.7: trục tung là $i\ (\text{mA})$ và trục hoành là $t\ (\text{ms})$, do đó đạo hàm $\dfrac{di}{dt}$ có đơn vị $\dfrac{\text{mA}}{\text{ms}} = \dfrac{10^{-3}\ \text{A}}{10^{-3}\ \text{s}} = \text{A/s}$ (hệ số $10^{-3}$ tự triệt tiêu!).`,
              String.raw`Vì $L = 4.0\ \text{mH} = 4.0 \times 10^{-3}\ \text{H}$, khi nhân với $\dfrac{di}{dt}$ (theo $\text{A/s}$) ta thu được trực tiếp $\varepsilon_{tc} = -L\dfrac{di}{dt}$ tính theo đơn vị $\text{mV}$.`,
              String.raw`Chia khoảng $[0;\, 12]\ \text{ms}$ thành 4 đoạn thẳng, lập phương trình tuyến tính $i = at + b$ (tính hệ số góc $a = \dfrac{\Delta i}{\Delta t}$) trên từng đoạn rồi tính $\varepsilon_{tc} = -La$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính $\varepsilon_{tc} = -L\frac{di}{dt}$ trên từng khoảng thời gian`,
                formula: String.raw`\begin{aligned}
0 < t < 4\ \text{ms}:\quad i(t) &= -0.5 t \implies \varepsilon_{tc} = -(4.0 \times 10^{-3})(-0.5) = +2.0\ \text{mV} \\
4 < t < 8\ \text{ms}:\quad i(t) &= 1.25 t - 7 \implies \varepsilon_{tc} = -(4.0 \times 10^{-3})(1.25) = -5.0\ \text{mV} \\
8 < t < 10\ \text{ms}:\quad i(t) &= 3 \implies \varepsilon_{tc} = -(4.0 \times 10^{-3})(0) = 0\ \text{mV} \\
10 < t < 12\ \text{ms}:\quad i(t) &= -1.5 t + 18 \implies \varepsilon_{tc} = -(4.0 \times 10^{-3})(-1.5) = +6.0\ \text{mV}
\end{aligned}`,
                condition: String.raw`Trong các phương trình $i(t)$ ở trên, $i$ đo bằng $\text{mA}$ và $t$ đo bằng $\text{ms}$ nên hệ số góc $a = \dfrac{di}{dt}$ đo trực tiếp bằng $\text{mA/ms} = \text{A/s}$.`,
              },
              {
                type: 'table',
                title: String.raw`2. Bảng giá trị vẽ đồ thị hàm bậc thang $\varepsilon_{tc}(t)$ (Slides 34–37)`,
                headers: [
                  'Khoảng thời gian $t$',
                  'Phương trình $i(t)$',
                  String.raw`Hệ số góc $\dfrac{di}{dt}$ ($\text{A/s}$)`,
                  String.raw`$\varepsilon_{tc}$ ($\text{mV}$)`,
                ],
                rows: [
                  [String.raw`$0 \to 4\ \text{ms}$`, String.raw`$i = -0.5t$`, String.raw`$-0.5$`, String.raw`$+2$`],
                  [String.raw`$4 \to 8\ \text{ms}$`, String.raw`$i = 1.25t - 7$`, String.raw`$+1.25$`, String.raw`$-5$`],
                  [String.raw`$8 \to 10\ \text{ms}$`, String.raw`$i = 3$`, String.raw`$0$`, String.raw`$0$`],
                  [String.raw`$10 \to 12\ \text{ms}$`, String.raw`$i = -1.5t + 18$`, String.raw`$-1.5$`, String.raw`$+6$`],
                ],
                content: String.raw`Đồ thị $\varepsilon_{tc}(t)$ gồm 4 đoạn thẳng nằm ngang song song trục $Ot$ ở các mức $+2\ \text{mV}$, $-5\ \text{mV}$, $0\ \text{mV}$, và $+6\ \text{mV}$ tương ứng với 4 khoảng thời gian trên.`,
              },
            ],
            pitfalls: [
              String.raw`Quên dấu trừ trong $\varepsilon_{tc} = -L\frac{di}{dt}$ sẽ làm toàn bộ đồ thị bị lật ngược dấu qua trục $Ot$.`,
              String.raw`Lưu ý đính chính nhỏ từ slide gốc: lời văn Slides 34–37 gõ là "$0$ đến $12\ \text{s}$" trong khi trục hình vẽ gốc Hình 6.7 ghi đúng là $i\ (\text{mA})$ và $t\ (\text{ms})$ — chính vì cả hai đều là đơn vị milli ($\text{mA/ms} = \text{A/s}$) nên nhân $L = 4.0\ \text{mH}$ mới cho ra đúng đơn vị $\text{mV}$. Ngoài ra dòng nháp trên Slide 37 gõ nhầm ` + '`3=a.84+b`' + String.raw` (đúng phải là hệ $-2 = 4a + b$ và $3 = 8a + b \implies a = 1.25, b = -7$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Hiểu đúng bản chất hiện tượng tự cảm và giải thích được chiều $i_{tc}$ qua điện kế $(G)$ khi đóng/ngắt khóa $K$.`,
          String.raw`Thuộc công thức $\Phi_m = L i$, $\varepsilon_{tc} = -L\dfrac{di}{dt}$ và đơn vị SI của $L$ là Henry ($\text{H}$).`,
          String.raw`Nhớ và biết dẫn xuất độ tự cảm của solenoid rỗng dài $L = \mu_0 \dfrac{N^2}{\ell} S$.`,
          String.raw`Đọc nhanh dấu và tính đúng giá trị hàm bậc thang $\varepsilon_{tc}(t)$ từ đồ thị $i(t)$ từng đoạn tuyến tính.`,
          String.raw`Ghi nhớ rằng mục 4.3 (Hiện tượng hỗ cảm) được đánh dấu **ĐỌC THÊM** trên Slide 21.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c4-fc7',
            question: String.raw`Hiện tượng tự cảm là gì?`,
            answer: String.raw`Là hiện tượng dòng điện cảm ứng (gọi là dòng điện tự cảm) được sinh ra trong một mạch kín do chính sự biến thiên của dòng điện trong mạch đó gây ra.`,
            tag: 'Định nghĩa',
          },
          {
            id: 'phy00002-c4-fc8',
            question: String.raw`Trong thí nghiệm tự cảm (Slides 12–13), chiều dòng tự cảm $i_{tc}$ so với dòng nguồn $i_0$ qua ống dây như thế nào khi đóng khóa $K$ và khi ngắt khóa $K$?`,
            answer: String.raw`Khi đóng $K$: $i_0$ tăng $\implies i_{tc}$ **ngược chiều** $i_0$. Khi ngắt $K$: $i_0$ giảm $\implies i_{tc}$ **cùng chiều** $i_0$.`,
            tag: 'Thí nghiệm',
          },
          {
            id: 'phy00002-c4-fc9',
            question: String.raw`Viết công thức từ thông riêng $\Phi_m$, suất điện động tự cảm $\varepsilon_{tc}$ và đơn vị SI của độ tự cảm $L$.`,
            answer: String.raw`$\Phi_m = L i$, $\varepsilon_{tc} = -L\dfrac{di}{dt}$. Đơn vị SI của $L$ là Henry ($\text{H}$), với $1\ \text{H} = 1\ \text{Wb/A} = 1\ \text{V}\cdot\text{s/A}$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc10',
            question: String.raw`Viết công thức tính độ tự cảm $L$ của một ống dây solenoid rỗng dài $\ell$, có $N$ vòng và tiết diện ngang $S$.`,
            answer: String.raw`$L = \mu_0 \dfrac{N^2}{\ell} S$, với $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$. (Suy từ $B = \mu_0 \frac{N}{\ell} i$ và $\Phi_m = N B S = L i$.)`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc11',
            question: String.raw`Trên đồ thị $i(t)$, nếu dòng điện tăng đều tuyến tính thì suất điện động tự cảm $\varepsilon_{tc}(t)$ có dạng và dấu như thế nào?`,
            answer: String.raw`Vì $\dfrac{di}{dt} = a > 0$ (hằng số dương), nên $\varepsilon_{tc} = -La < 0$ là một **hằng số âm** (đoạn thẳng nằm ngang dưới trục $Ot$).`,
            tag: 'Đồ thị',
          },
          {
            id: 'phy00002-c4-fc12',
            question: String.raw`Nếu dòng điện trong cuộn cảm $L = 0.181\ \text{mH}$ giảm đều với tốc độ $50\ \text{A/s}$ thì suất điện động tự cảm $\varepsilon_{tc}$ mang dấu gì và bằng bao nhiêu?`,
            answer: String.raw`Do dòng giảm nên $\dfrac{di}{dt} = -50\ \text{A/s} \implies \varepsilon_{tc} = -L(-50) = +50 L \approx +9.05\ \text{mV}$ (mang dấu dương, cùng chiều dòng đang chạy để chống lại sự giảm dòng).`,
            tag: 'Tính nhanh',
          },
        ],
      },

      // =======================================================================
      // TOPIC 4.2 (Phần 2) — Mạch RL: Đóng/mở khóa K & Hằng số thời gian τ_L
      // (Slides 17–20)
      // =======================================================================
      {
        id: 'PHY00002-c4-t3',
        title:
          '4.2 (Phần 2). Mạch điện RL: Quá trình đóng/ngắt khóa K & Hằng số thời gian',
        summary:
          'Thiết lập và giải phương trình vi phân mạch RL nối tiếp khi đóng khóa K và khi ngắt khóa K, quy luật tăng/giảm hàm mũ của dòng điện i(t), dòng ổn định cực đại I = ε/R, hằng số thời gian tự cảm τL = L/R, và suất điện động tự cảm tức thời |εtc(t)| = ε exp(-Rt/L).',
        keywords: [
          'mạch RL',
          'hằng số thời gian tự cảm',
          'thời gian tự cảm',
          'đóng khóa K',
          'ngắt khóa K',
          'dòng điện ổn định',
          'suất điện động tự cảm tức thời',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Mạch RL khi khóa K đóng — Quá trình thiết lập dòng điện (Slide 17)',
            formula: String.raw`\begin{aligned}
\varepsilon + \varepsilon_{tc} &= R i \implies \varepsilon - R i - L\frac{di}{dt} = 0 \\
i(t) &= \frac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right) = I\left(1 - e^{-t/\tau_L}\right)
\end{aligned}`,
            condition: String.raw`Điều kiện đầu $i(0) = 0$. Dòng điện tăng dần theo quy luật hàm mũ từ $0$ lên giá trị ổn định cực đại $I = \dfrac{\varepsilon}{R}$.`,
          },
          {
            type: 'formula',
            title: 'Mạch RL khi khóa K mở — Quá trình ngắt dòng điện (Slide 17)',
            formula: String.raw`\begin{aligned}
\varepsilon_{tc} &= R i \implies R i + L\frac{di}{dt} = 0 \\
i(t) &= \frac{\varepsilon}{R} e^{-Rt/L} = I e^{-t/\tau_L}
\end{aligned}`,
            condition: String.raw`Xét mạch kín gồm cuộn cảm $L$ và điện trở $R$ ngay sau khi ngắt nguồn điện từ trạng thái ổn định $i(0) = I = \dfrac{\varepsilon}{R}$. Dòng điện giảm theo hàm mũ từ $I$ về $0$.`,
          },
          {
            type: 'formula',
            title: 'Hai đại lượng đặc trưng của mạch RL & Suất điện động tự cảm tức thời (Slides 17–18)',
            formula: String.raw`I = \frac{\varepsilon}{R}, \qquad \tau_L = \frac{L}{R}, \qquad |\varepsilon_{tc}(t)| = \left|-L\frac{di}{dt}\right| = \varepsilon e^{-Rt/L} = \varepsilon e^{-t/\tau_L}`,
            condition: String.raw`$I$ là **cường độ dòng điện ổn định (cực đại)** ($\text{A}$); $\tau_L = \dfrac{L}{R}$ là **hằng số thời gian (thời gian tự cảm)** của mạch $RL$ ($\text{s}$). Biểu thức $|\varepsilon_{tc}(t)| = \varepsilon e^{-Rt/L}$ đúng cho cả khi đóng $K$ (với $\varepsilon_{tc} = -\varepsilon e^{-Rt/L}$) lẫn khi mở $K$ từ dòng $I = \varepsilon/R$ (với $\varepsilon_{tc} = +\varepsilon e^{-Rt/L}$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-rl-circuit-transient.svg',
            alt: 'Sơ đồ mạch điện RL nối tiếp với khóa chuyển mạch K và đồ thị quá độ tăng trưởng và tắt dần theo hàm mũ của cường độ dòng điện i(t)',
            title: String.raw`Hình 4.5 — Sơ đồ mạch $RL$ nối tiếp và đồ thị quá độ $i(t)$ khi đóng / ngắt khóa $K$`,
            caption: String.raw`Khi đóng $K$, dòng điện tăng theo $i(t) = I(1 - e^{-t/\tau_L})$ và đạt $63.2\%\,I$ tại $t = \tau_L = L/R$; khi ngắt nguồn nối tắt, dòng tắt dần theo $i(t) = I e^{-t/\tau_L}$ còn $36.8\%\,I$ tại $t = \tau_L$.`,
          },
          {
            type: 'table',
            title: 'Bảng trạng thái mạch $RL$ tại các mốc thời gian đặc biệt',
            headers: [
              'Thời điểm $t$',
              'Khi $K$ đóng: $i(t)$',
              String.raw`Khi $K$ đóng: $|\varepsilon_{tc}(t)|$`,
              'Khi $K$ mở: $i(t)$',
            ],
            rows: [
              [
                String.raw`$t = 0$ (ngay khi thao tác)`,
                String.raw`$0$`,
                String.raw`$\varepsilon$ (cực đại)`,
                String.raw`$I = \dfrac{\varepsilon}{R}$`,
              ],
              [
                String.raw`$t = \tau_L = \dfrac{L}{R}$`,
                String.raw`$I(1 - e^{-1}) \approx 0.632 I$`,
                String.raw`$\varepsilon e^{-1} \approx 0.368 \varepsilon$`,
                String.raw`$I e^{-1} \approx 0.368 I$`,
              ],
              [
                String.raw`$t \to \infty$ (xác lập)`,
                String.raw`$I = \dfrac{\varepsilon}{R}$`,
                String.raw`$0$`,
                String.raw`$0$`,
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý nhỏ về lỗi đánh máy dấu ở biểu thức trung gian trên Slide 17',
            content: String.raw`Trên Slide 17 gốc có dòng trung gian viết $-\varepsilon_{tc} + Ri - \varepsilon = 0$ (và $-\varepsilon_{tc} + Ri = 0$) bị nhầm dấu của $\varepsilon_{tc}$, trong khi phương trình vi phân kế tiếp ($\varepsilon - Ri - L\frac{di}{dt} = 0$ và $Ri + L\frac{di}{dt} = 0$) cùng công thức chuẩn trên **Slide 23** ($\varepsilon + \varepsilon_{tc} = Ri$) là hoàn toàn chính xác. Khi trình bày bài thi, luôn viết phương trình định luật Ohm đúng theo Slide 23: $\varepsilon + \varepsilon_{tc} = Ri$ với $\varepsilon_{tc} = -L\dfrac{di}{dt}$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hai trạng thái biên cực dễ nhớ của cuộn cảm lý tưởng trong mạch RL',
              content: String.raw`- **Ngay lúc vừa đóng khóa $K$ ($t = 0^+$):** dòng điện không thể nhảy vọt từ $0$ lên $I$, nên $i(0^+) = 0$ — cuộn cảm hành xử như **mạch hở**, toàn bộ suất điện động nguồn $\varepsilon$ bị triệt tiêu bởi suất điện động tự cảm $|\varepsilon_{tc}(0^+)| = \varepsilon$.
- **Sau thời gian rất dài ($t \to \infty$, trạng thái ổn định):** dòng đã không đổi ($\frac{di}{dt} = 0 \implies \varepsilon_{tc} = 0$) — cuộn cảm lý tưởng hành xử như một **đoạn dây nối tắt** không có điện trở, dòng trong mạch đơn giản là $I = \dfrac{\varepsilon}{R}$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Ý nghĩa vật lý của hằng số thời gian $\tau_L = L/R$`,
              content: String.raw`$\tau_L = \dfrac{L}{R}$ đo **độ "lì" (tốc độ thiết lập hay tắt dần)** của dòng điện trong mạch $RL$. Cuộn cảm $L$ càng lớn (quán tính từ càng mạnh) hoặc điện trở $R$ càng nhỏ thì $\tau_L$ càng lớn, dòng điện càng mất nhiều thời gian để tiến sát giá trị ổn định $I$. Chỉ sau khoảng $t = 5\tau_L$, dòng điện đã đạt $1 - e^{-5} \approx 99.3\%$ giá trị cực đại.`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Giải phương trình vi phân tách biến cho mạch $RL$ khi $K$ đóng và khi $K$ mở',
              formula: String.raw`\begin{aligned}
\varepsilon - R i - L\frac{di}{dt} &= 0 \implies \frac{di}{\dfrac{\varepsilon}{R} - i} = \frac{R}{L}\,dt \\
\int_0^i \frac{di'}{I - i'} &= \int_0^t \frac{R}{L}\,dt' \implies -\ln\!\left(\frac{I - i}{I}\right) = \frac{Rt}{L} \implies i(t) = I\left(1 - e^{-Rt/L}\right) \\
R i + L\frac{di}{dt} &= 0 \implies \int_I^i \frac{di'}{i'} = -\int_0^t \frac{R}{L}\,dt' \implies i(t) = I e^{-Rt/L}
\end{aligned}`,
              condition: String.raw`Với $I = \dfrac{\varepsilon}{R}$ và $\tau_L = \dfrac{L}{R}$. Kiểm tra lại: lấy đạo hàm $i(t) = \frac{\varepsilon}{R}(1 - e^{-Rt/L})$ theo $t$ cho ngay $\frac{di}{dt} = \frac{\varepsilon}{L} e^{-Rt/L}$, suy ra $|\varepsilon_{tc}| = L\frac{di}{dt} = \varepsilon e^{-Rt/L}$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Cho $L, R, \varepsilon$ và thời điểm $t$ kể từ khi đóng khóa $S$ (hoặc $K$); hỏi $\tau_L$, $I$, $i(t)$ hoặc $|\varepsilon_{tc}(t)|$.`,
              method: String.raw`Tính $\tau_L = L/R$, $I = \varepsilon/R$, tỉ số không thứ nguyên $t/\tau_L = Rt/L$, rồi thay vào $i(t) = I(1 - e^{-t/\tau_L})$ hoặc $|\varepsilon_{tc}(t)| = \varepsilon e^{-t/\tau_L}$.`,
              note: String.raw`Luôn kiểm tra đơn vị của $t$ và $\tau_L$ phải cùng nhau ($\text{s}$ hoặc cùng $\text{ms}$, $\mu\text{s}$) trước khi bấm $e^{-t/\tau_L}$.`,
            },
            {
              signal: String.raw`Hỏi "sau bao lâu kể từ khi đóng $K$ thì dòng điện đạt $p\%$ giá trị cực đại $I$?"`,
              method: String.raw`Đặt $1 - e^{-t/\tau_L} = k$ (với $k = p/100$) $\implies e^{-t/\tau_L} = 1 - k \implies t = -\tau_L \ln(1 - k) = \dfrac{L}{R}\ln\!\left(\dfrac{1}{1 - k}\right)$.`,
              note: String.raw`Cẩn thận không nhầm thành $e^{-t/\tau_L} = k$ (chỉ dùng cho trường hợp **ngắt** khóa $K$ khi dòng giảm còn $kI$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c4-ex10',
            title: 'Ví dụ 4.5 (Slide 18) — Tính suất điện động tự cảm trong mạch RL tại thời điểm t',
            difficulty: 'basic',
            problem: String.raw`Cho mạch điện $RL$ nối tiếp gồm nguồn suất điện động $\varepsilon = 120\ \text{V}$, điện trở $R = 9.0\ \Omega$, cuộn cảm $L = 7.0\ \text{H}$ và khóa $S$. Tính độ lớn suất điện động tự cảm $\varepsilon_{tc}$ tại thời điểm $t = 0.2\ \text{s}$ kể từ khi khóa $S$ đóng.`,
            problemFigure: {
              src: '/figures/phy00002/c4-rl-circuit-transient.svg',
              alt: 'Sơ đồ mạch điện RL nối tiếp gồm nguồn, khóa đóng mạch, điện trở R và cuộn cảm L cùng đường cong quá độ dòng điện',
              title: String.raw`Sơ đồ mạch $RL$ nối tiếp khi đóng khóa (Ví dụ 4.5)`,
              caption: String.raw`Mạch $RL$ nối tiếp gồm nguồn $\varepsilon$, điện trở $R$ và cuộn cảm $L$ trong giai đoạn quá độ thiết lập dòng điện sau khi đóng khóa.`,
            },
            thinkingSteps: [
              String.raw`Khi khóa $S$ đóng, dòng điện trong mạch biến thiên theo $i(t) = \dfrac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right)$.`,
              String.raw`Lấy đạo hàm theo $t$ để rút gọn công thức $|\varepsilon_{tc}| = \left|-L\dfrac{di}{dt}\right| = \varepsilon e^{-Rt/L}$ (không cần tính $i(t)$ trung gian!).`,
              String.raw`Tính số mũ $-\dfrac{Rt}{L} = -\dfrac{9.0 \times 0.2}{7.0} = -\dfrac{1.8}{7.0}$ rồi bấm máy nhân với $120\ \text{V}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Thiết lập biểu thức độ lớn suất điện động tự cảm khi $S$ đóng',
                formula: String.raw`\begin{aligned}
i(t) &= \frac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right) \\
|\varepsilon_{tc}| &= \left|-L\frac{di}{dt}\right| = \left|-L \cdot \frac{\varepsilon}{R} \cdot \frac{R}{L} e^{-Rt/L}\right| = \varepsilon e^{-Rt/L}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`2. Thế số tại $t = 0.2\ \text{s}$`,
                formula: String.raw`|\varepsilon_{tc}| = 120 \cdot e^{-(9.0 \times 0.2)/7.0} = 120 \cdot e^{-1.8/7.0} \approx 120 \times 0.77326 \approx 92.79\ \text{V} \approx 92.8\ \text{V}`,
                condition: String.raw`Khớp hoàn toàn đáp số trên Slide 18: $\varepsilon_{tc} = 92.8\ \text{V}$.`,
              },
            ],
            pitfalls: [
              String.raw`Bấm nhầm số mũ thành $-Lt/R$ thay vì $-Rt/L$ (luôn kiểm tra đơn vị: $\tau_L = L/R$ tính bằng giây, nên tỉ số không thứ nguyên trong hàm mũ phải là $t/\tau_L = Rt/L$).`,
              String.raw`Tính nhầm $|\varepsilon_{tc}| = \varepsilon(1 - e^{-Rt/L})$ (đây là điện áp trên điện trở $u_R = R i$, KHÔNG phải suất điện động tự cảm trên cuộn dây!).`,
            ],
          },
          {
            id: 'phy00002-c4-ex11',
            title: 'Ví dụ 4.6 (Slides 19–20) — Phân tích đầy đủ mạch RL đóng khóa S (4 câu)',
            difficulty: 'medium',
            problem: String.raw`Xét mạch $RL$ nối tiếp biết $L = 8.0\ \text{mH}$, $R = 4.0\ \Omega$ và $\varepsilon = 6.0\ \text{V}$.
(a) Tính hằng số thời gian tự cảm $\tau_L$.
(b) Tính cường độ dòng điện trong mạch tại thời điểm $t = 250\ \mu\text{s}$ kể từ khi khóa $S$ đóng.
(c) Tính cường độ dòng điện cực đại $I$ trong mạch.
(d) Sau khoảng thời gian bao lâu kể từ khi đóng $S$ thì dòng điện bằng $80\%$ giá trị cực đại của nó?`,
            problemFigure: {
              src: '/figures/phy00002/c4-rl-circuit-transient.svg',
              alt: 'Sơ đồ mạch RL nối tiếp và đồ thị đường cong tăng trưởng dòng điện theo hằng số thời gian tau L',
              title: String.raw`Sơ đồ mạch $RL$ và đặc tuyến tăng dòng theo thời gian (Ví dụ 4.6)`,
              caption: String.raw`Sơ đồ mạch $RL$ nối tiếp và đường cong đặc trưng quá trình thiết lập dòng điện $i(t)$ tiến tới dòng ổn định $I$ theo hằng số thời gian $\tau_L = L/R$.`,
            },
            thinkingSteps: [
              String.raw`Đổi các tiền tố SI về chuẩn: $L = 8.0 \times 10^{-3}\ \text{H}$, $t = 250 \times 10^{-6}\ \text{s} = 0.25\ \text{ms}$.`,
              String.raw`Câu (a) & (c): Tính ngay $\tau_L = L/R$ và $I = \varepsilon/R$.`,
              String.raw`Câu (b): Tính tỉ số $t/\tau_L = 0.25\ \text{ms} / 2.0\ \text{ms} = 0.125$ rồi thay vào $i = I(1 - e^{-t/\tau_L})$.`,
              String.raw`Câu (d): Giải phương trình $I(1 - e^{-t/\tau_L}) = 0.8 I \implies e^{-t/\tau_L} = 0.2 \implies t = -\tau_L \ln(0.2)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Câu (a) & Câu (c) — Hằng số thời gian $\tau_L$ và dòng cực đại $I$`,
                formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{8.0 \times 10^{-3}}{4.0} = 2.0 \times 10^{-3}\ \text{s} = 2.0\ \text{ms} \\
I &= \frac{\varepsilon}{R} = \frac{6.0}{4.0} = 1.5\ \text{A}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`Câu (b) — Dòng điện tại $t = 250\ \mu\text{s}$`,
                formula: String.raw`\begin{aligned}
\frac{Rt}{L} &= \frac{t}{\tau_L} = \frac{250 \times 10^{-6}}{2.0 \times 10^{-3}} = 0.125 \\
i &= \frac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right) = 1.5\left(1 - e^{-0.125}\right) \approx 1.5 \times 0.11750 \approx 0.176\ \text{A}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`Câu (d) — Thời gian để dòng điện đạt $80\%$ giá trị cực đại`,
                formula: String.raw`\begin{aligned}
i &= I\left(1 - e^{-Rt/L}\right) = 0.8 I \implies 1 - e^{-Rt/L} = 0.8 \implies e^{-Rt/L} = 0.2 \\
t &= -\frac{L}{R}\ln(0.2) = -\tau_L \ln(0.2) \approx -(2.0\ \text{ms})(-1.60944) \approx 3.22\ \text{ms}
\end{aligned}`,
                condition: String.raw`Khớp hoàn toàn cả 4 đáp số trên Slides 19–20: a) $\tau_L = 2\ \text{ms}$; b) $i = 0.176\ \text{A}$; c) $I = 1.5\ \text{A}$; d) $t = 3.22\ \text{ms}$.`,
              },
            ],
            pitfalls: [
              String.raw`Đổi nhầm $250\ \mu\text{s}$ thành $250 \times 10^{-3}\ \text{s}$ (nhầm $\mu\text{s}$ với $\text{ms}$), làm sai hoàn toàn số mũ $t/\tau_L$.`,
              String.raw`Ở câu (d), bấm nhầm $t = -\tau_L \ln(0.8) \approx 0.446\ \text{ms}$ do quên bước lấy $1 - 0.8 = 0.2$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Viết đúng phương trình mạch $RL$ khi $K$ đóng ($\varepsilon - Ri - L\frac{di}{dt} = 0$) và khi $K$ mở ($Ri + L\frac{di}{dt} = 0$).`,
          String.raw`Thuộc công thức $i(t) = I(1 - e^{-t/\tau_L})$ (đóng $K$), $i(t) = I e^{-t/\tau_L}$ (mở $K$), $I = \frac{\varepsilon}{R}$, $\tau_L = \frac{L}{R}$.`,
          String.raw`Nhớ công thức nhanh cho suất điện động tự cảm tức thời $|\varepsilon_{tc}(t)| = \varepsilon e^{-t/\tau_L}$ (phân biệt rõ với $u_R = \varepsilon(1 - e^{-t/\tau_L})$).`,
          String.raw`Giải thành thạo bài toán ngược tìm thời điểm $t$ bằng hàm logarit tự nhiên $\ln$ khi biết tỉ lệ $i/I$.`,
          String.raw`Luôn đồng bộ đơn vị SI ($\text{mH} = 10^{-3}\ \text{H}$, $\mu\text{s} = 10^{-6}\ \text{s}$) trước khi tính $t/\tau_L$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c4-fc13',
            question: String.raw`Viết biểu thức cường độ dòng điện $i(t)$ trong mạch $RL$ nối tiếp khi đóng khóa $K$ (với $i(0) = 0$) và nêu công thức của $I$, $\tau_L$.`,
            answer: String.raw`$i(t) = \dfrac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right) = I\left(1 - e^{-t/\tau_L}\right)$, trong đó $I = \dfrac{\varepsilon}{R}$ là dòng ổn định cực đại và $\tau_L = \dfrac{L}{R}$ là hằng số thời gian tự cảm.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc14',
            question: String.raw`Viết biểu thức cường độ dòng điện $i(t)$ trong mạch $RL$ khi ngắt nguồn điện (mở khóa $K$) từ trạng thái ổn định $I = \varepsilon/R$.`,
            answer: String.raw`$i(t) = \dfrac{\varepsilon}{R} e^{-Rt/L} = I e^{-t/\tau_L}$, giải từ phương trình $Ri + L\dfrac{di}{dt} = 0$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc15',
            question: String.raw`Độ lớn suất điện động tự cảm $|\varepsilon_{tc}(t)|$ trong mạch $RL$ khi đóng khóa $K$ phụ thuộc vào thời gian như thế nào?`,
            answer: String.raw`$|\varepsilon_{tc}(t)| = \left|-L\dfrac{di}{dt}\right| = \varepsilon e^{-Rt/L} = \varepsilon e^{-t/\tau_L}$. Tại $t = 0$, $|\varepsilon_{tc}| = \varepsilon$; khi $t \to \infty$, $|\varepsilon_{tc}| \to 0$.`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc16',
            question: String.raw`Tại thời điểm $t = \tau_L = L/R$ kể từ khi đóng khóa $K$, dòng điện $i$ đạt bao nhiêu phần trăm giá trị cực đại $I$?`,
            answer: String.raw`$i(\tau_L) = I(1 - e^{-1}) \approx 0.632 I$, tức khoảng $63.2\%$ giá trị cực đại $I$.`,
            tag: 'Mốc đặc biệt',
          },
          {
            id: 'phy00002-c4-fc17',
            question: String.raw`Thứ nguyên (đơn vị SI) của tỉ số $L/R$ là gì?`,
            answer: String.raw`Giây ($\text{s}$), vì $1\ \text{H}/\Omega = \dfrac{1\ \text{V}\cdot\text{s/A}}{1\ \text{V/A}} = 1\ \text{s}$. Đó chính là hằng số thời gian tự cảm $\tau_L$.`,
            tag: 'Đơn vị SI',
          },
          {
            id: 'phy00002-c4-fc18',
            question: String.raw`Sau bao lâu kể từ khi đóng khóa $K$, dòng điện trong mạch $RL$ đạt $80\%$ giá trị cực đại $I$?`,
            answer: String.raw`Từ $1 - e^{-t/\tau_L} = 0.8 \implies e^{-t/\tau_L} = 0.2 \implies t = -\tau_L \ln(0.2) = \tau_L \ln 5 \approx 1.609\,\tau_L$.`,
            tag: 'Dạng bài',
          },
        ],
      },

      // =======================================================================
      // TOPIC 4.4 — Năng lượng từ trường & Mật độ năng lượng từ trường
      // (Slides 22–28 & Bài tập ôn 6, Slides 38–39)
      // =======================================================================
      {
        id: 'PHY00002-c4-t4',
        title: '4.4. Năng lượng từ trường & Mật độ năng lượng từ trường',
        summary:
          'Cân bằng năng lượng trong mạch RL khi đóng/mở khóa K (εidt = Ri²dt + Lidi), năng lượng từ trường cực đại Wm = ½LI² và tức thời Wm(t) = ½Li², mật độ năng lượng từ trường wm = B²/(2μ0), năng lượng của từ trường bất kỳ ∫wm dV, cùng trọn bộ Ví dụ 4.7–4.9 và Bài tập ôn 6.',
        keywords: [
          'năng lượng từ trường',
          'mật độ năng lượng từ trường',
          'cân bằng năng lượng mạch RL',
          'công suất nguồn điện',
          'nhiệt năng Joule-Lenz',
          'solenoid siêu dẫn',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Phân tích chuyển hóa năng lượng khi đóng và mở khóa K (Slide 22)',
            content: String.raw`Ở chế độ dòng điện không đổi bình thường, toàn bộ điện năng của nguồn biến thành nhiệt năng. Điều này **không còn đúng** trong quá trình đóng mạch và ngắt mạch có cuộn cảm $L$:`,
            items: [
              String.raw`**Khi $K$ đóng ($i = i_0 - i_{tc}$, dòng tăng theo Hình 9.12.b):** chỉ có một phần điện năng của nguồn biến thành nhiệt năng trên $R$; phần còn lại tích trữ thành năng lượng từ trường trong ống dây.`,
              String.raw`**Khi $K$ mở ($i = i_0 + i_{tc}$, dòng giảm theo Hình 9.12.c):** nhiệt năng tỏa ra trong mạch lớn hơn năng lượng do nguồn sinh ra (khi đã ngắt nguồn, toàn bộ nhiệt năng tỏa ra lấy từ năng lượng từ trường đã tích trữ trong ống dây).`,
            ],
          },
          {
            type: 'formula',
            title: 'Phương trình cân bằng năng lượng trong mạch RL (Slide 23)',
            formula: String.raw`\begin{aligned}
\varepsilon + \varepsilon_{tc} &= R i \implies \varepsilon = R i + L\frac{di}{dt} \\
\varepsilon i\,dt &= R i^2\,dt + L i\,di
\end{aligned}`,
            condition: String.raw`Ý nghĩa ba số hạng trong khoảng thời gian vô cùng nhỏ $dt$: $\varepsilon i\,dt$ là **điện năng do nguồn điện sinh ra**; $R i^2\,dt$ là **điện năng biến thành nhiệt năng**; $L i\,di = dW_m$ là **năng lượng tiềm tàng tích lũy dưới dạng năng lượng từ trường** trong ống dây.`,
          },
          {
            type: 'formula',
            title: 'Năng lượng từ trường trong ống dây (Slide 24)',
            formula: String.raw`\begin{aligned}
W_m^{\max} &= L\int_0^I i\,di = \frac{1}{2} L I^2 \\
W_m(t) &= \frac{1}{2} L i^2
\end{aligned}`,
            condition: String.raw`**Khi $K$ đóng** (năng lượng từ trường lưu trữ trong ống dây tại thời điểm $t$): thay $i = I\left(1 - e^{-t/\tau_L}\right) = \dfrac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right)$. **Khi $K$ ngắt** (Slide 24 viết công thức tức thời tại thời điểm $t$): thay $i = I e^{-t/\tau_L} = \dfrac{\varepsilon}{R} e^{-t/\tau_L}$. Đơn vị SI: Joule ($\text{J}$).`,
          },
          {
            type: 'formula',
            title: 'Mật độ năng lượng từ trường & Năng lượng của từ trường bất kỳ (Slide 25)',
            formula: String.raw`w_m = \frac{dW_m}{dV} = \frac{1}{2}\frac{B^2}{\mu_0}, \qquad W_m = \int_V w_m\,dV = \frac{1}{2\mu_0}\int_V B^2\,dV`,
            condition: String.raw`Mật độ năng lượng từ trường $w_m$ có đơn vị SI là $\text{J/m}^3$. Nếu từ trường đều có độ lớn $B$ trong thể tích $V$ (như bên trong solenoid dài $V = S\ell = \pi(d/2)^2\ell$) thì $W_m = w_m V = \dfrac{B^2}{2\mu_0} V$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Ống dây solenoid chứa mật độ năng lượng từ trường wm và đồ thị quá trình tích lũy năng lượng từ trường Wm(t) theo thời gian trong mạch RL',
            title: String.raw`Hình 4.6 — Mật độ năng lượng từ trường trong solenoid & Đồ thị tích lũy $W_m(t)$`,
            caption: String.raw`Năng lượng từ trường định xứ trong vùng không gian có từ trường với mật độ $w_m = \frac{B^2}{2\mu_0}$; trong mạch $RL$ đóng khóa $K$, $W_m(t)/W_{m,\max} = \left(1 - e^{-t/\tau_L}\right)^2$ đạt xấp xỉ $40\%$ tại $t = \tau_L$.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý quan trọng về cách dùng thuật ngữ trên Slide 24 & Bài tập ôn 6b (Slide 39)',
            content: String.raw`Trên Slide 24 và lời giải Bài tập ôn 6b (Slide 39), giảng viên gọi trực tiếp biểu thức $W_m(t) = \dfrac{1}{2} L\left(\dfrac{\varepsilon}{R} e^{-Rt/L}\right)^2$ là *"năng lượng từ trường giải ra khỏi ống dây tại thời điểm $t$ khi $K$ ngắt"*. Về mặt vật lý chặt chẽ:
- $W_m(t) = \dfrac{1}{2} L i(t)^2$ là năng lượng từ trường **còn lại trong ống dây tại thời điểm $t$**.
- Phần năng lượng từ trường **đã giải phóng (chuyển thành nhiệt trên $R$) trong khoảng thời gian $[0;\, t]$** là $\Delta W_m = W_m(0) - W_m(t) = \dfrac{1}{2} L I^2\left(1 - e^{-2Rt/L}\right)$.

Khi gặp đúng câu hỏi theo mẫu Bài tập ôn 6b của bài giảng, hãy ghi rõ công thức $W_m(t) = \frac{1}{2}Li^2$ khớp slide, đồng thời hiểu rõ bản chất vật lý của cả hai đại lượng để không nhầm nếu đề thi cuối kỳ hỏi rõ phần năng lượng "tỏa nhiệt trong khoảng thời gian $t$".`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Năng lượng từ trường định xứ ngay trong không gian chứa đường sức từ',
              content: String.raw`Công thức $W_m = \dfrac{1}{2} L I^2$ rất giống động năng $\dfrac{1}{2} m v^2$ (tiện khi giải mạch điện), nhưng công thức $w_m = \dfrac{B^2}{2\mu_0}$ tiết lộ bản chất sâu xa hơn: năng lượng không nằm trong lõi đồng của dây dẫn mà **định xứ trực tiếp trong vùng không gian có từ trường $\vec{B}$**. Dù không còn dòng điện chạy trong ống dây mà xét một từ trường bất kỳ trong chân không, mỗi mét khối không gian có cảm ứng từ $B$ đều mang mật độ năng lượng $\dfrac{B^2}{2\mu_0}$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Kiểm tra nhanh cân bằng công suất ở trạng thái dòng cực đại',
              content: String.raw`Chia phương trình cân bằng năng lượng $\varepsilon i\,dt = R i^2\,dt + L i\,di$ cho $dt$ ta có phương trình **công suất tức thời**:
$$P = \varepsilon i = R i^2 + L i\frac{di}{dt} = P_R + \frac{dW_m}{dt}$$
Ngay khi dòng đạt cực đại ổn định ($i = I = \text{const}$), ta có $\dfrac{di}{dt} = 0 \implies \dfrac{dW_m}{dt} = 0$: cuộn cảm đã tích đủ năng lượng $W_m = \frac{1}{2}LI^2$ và không nhận thêm năng lượng nữa, nên toàn bộ công suất nguồn $P = \varepsilon I$ đều tỏa nhiệt trên điện trở $P_R = R I^2$ (và công suất tỏa nhiệt trên cuộn cảm thuần $r = 0$ bằng $0$).`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: '1. Dẫn xuất năng lượng từ trường trong ống dây từ cân bằng năng lượng (Slides 23–24)',
              formula: String.raw`dW_m = L i\,di \implies W_m = \int_0^I L i\,di = \frac{1}{2} L I^2`,
              condition: String.raw`Áp dụng khi cường độ dòng điện tăng từ $0$ đến giá trị ổn định $I$ trong cuộn cảm có độ tự cảm $L$ không đổi.`,
            },
            {
              type: 'formula',
              title: '2. Dẫn xuất mật độ năng lượng từ trường $w_m$ từ solenoid dài (Slide 25)',
              formula: String.raw`\begin{aligned}
L &= \mu_0 \frac{N^2}{\ell} S, \qquad V = S\ell, \qquad B = \mu_0 \frac{N I}{\ell} \\
w_m &= \frac{W_m}{V} = \frac{\dfrac{1}{2}\left(\mu_0 \dfrac{N^2}{\ell} S\right) I^2}{S\ell} = \frac{1}{2}\frac{\mu_0 N^2 I^2}{\ell^2} = \frac{1}{2\mu_0}\left(\mu_0 \frac{N I}{\ell}\right)^2 = \frac{1}{2}\frac{B^2}{\mu_0}
\end{aligned}`,
              condition: String.raw`Từ kết quả cho từ trường đều trong solenoid, mở rộng cho phần tử thể tích vô cùng nhỏ $dV$ trong từ trường bất kỳ: $dW_m = w_m\,dV \implies W_m = \dfrac{1}{2\mu_0}\int_V B^2\,dV$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Mạch $RL$ nối tiếp đã đạt dòng cực đại ổn định; hỏi công suất pin, công suất tỏa nhiệt trên $R$, trên cuộn cảm thuần $L$ và năng lượng từ trường $W_m$.`,
              method: String.raw`Tính $I = \varepsilon/R \implies P = \varepsilon I = \varepsilon^2/R$, $P_R = R I^2 = P$, $P_L = r I^2 = 0$, $W_m = \frac{1}{2} L I^2$.`,
              note: String.raw`Đọc kỹ đề xem cuộn cảm có điện trở thuần $r$ hay không; nếu đề không cho $r$ thì xem là cuộn cảm thuần ($r = 0 \implies P_L = 0$).`,
            },
            {
              signal: String.raw`Hỏi năng lượng từ trường tại thời điểm $t$ (ví dụ $t = \tau_L$) kể từ khi đóng hoặc ngắt khóa $K$.`,
              method: String.raw`Tính dòng tức thời $i(t)$ tương ứng rồi thay vào $W_m(t) = \frac{1}{2} L i(t)^2 = W_m^{\max}(1 - e^{-t/\tau_L})^2$ (khi đóng $K$) hoặc $W_m^{\max} e^{-2t/\tau_L}$ (khi ngắt $K$).`,
              note: String.raw`Nhớ **bình phương** thừa số hàm mũ $(1 - e^{-t/\tau_L})^2$ hoặc $(e^{-t/\tau_L})^2 = e^{-2t/\tau_L}$!`,
            },
            {
              signal: String.raw`Cho cảm ứng từ $B$ trong lòng solenoid cùng đường kính $d$ (hoặc bán kính $R$) và chiều dài $\ell$; hỏi $w_m$ và $W_m$.`,
              method: String.raw`Tính $w_m = \dfrac{B^2}{2\mu_0}$ ($\text{J/m}^3$), tính thể tích hình trụ $V = \pi\left(\dfrac{d}{2}\right)^2\ell$ ($\text{m}^3$), rồi nhân $W_m = w_m V$.`,
              note: String.raw`Giữ nguyên giá trị $w_m$ chưa làm tròn khi nhân với $V$ để tránh sai số tích lũy; phân biệt rõ đường kính $d$ và bán kính $r = d/2$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c4-ex12',
            title: 'Ví dụ 4.7 (Slide 26) — Công suất và năng lượng từ trường ở trạng thái dòng cực đại',
            difficulty: 'basic',
            problem: String.raw`Một pin có suất điện động $\varepsilon = 10.0\ \text{V}$, một điện trở $R = 5.0\ \Omega$ và một cuộn cảm thuần $L = 10.0\ \text{H}$ mắc nối tiếp nhau. Sau khi dòng điện trong mạch đạt giá trị cực đại ổn định, hãy tính:
(a) Tốc độ cung cấp năng lượng (công suất) của pin.
(b) Tốc độ tỏa nhiệt trên điện trở.
(c) Tốc độ tỏa nhiệt trên cuộn dây.
(d) Năng lượng từ trường chứa trong cuộn dây.`,
            problemFigure: {
              src: '/figures/phy00002/c4-magnetic-energy.svg',
              alt: 'Sơ đồ cuộn cảm tích trữ năng lượng từ trường và đường tiệm cận năng lượng cực đại khi dòng ổn định',
              title: String.raw`Trạng thái bão hòa năng lượng từ trường trong cuộn cảm (Ví dụ 4.7)`,
              caption: String.raw`Khi dòng điện trong mạch $RL$ đạt trạng thái xác lập ổn định, năng lượng từ trường chứa trong cuộn dây tiệm cận giá trị cực đại $W_m = \frac{1}{2}LI^2$.`,
            },
            thinkingSteps: [
              String.raw`Khi dòng điện đã đạt cực đại ổn định: $I = \dfrac{\varepsilon}{R} = \dfrac{10.0}{5.0} = 2.0\ \text{A}$ và $\dfrac{di}{dt} = 0$.`,
              String.raw`Áp dụng lần lượt: $P = \varepsilon I$, $P_R = R I^2$, $P_L = r I^2 = 0$ (cuộn dây thuần cảm không có điện trở trong), và $W_m = \dfrac{1}{2} L I^2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính các công suất và năng lượng từ trường cực đại',
                formula: String.raw`\begin{aligned}
I &= \frac{\varepsilon}{R} = \frac{10.0}{5.0} = 2.0\ \text{A} \\
\text{(a)}\quad P &= \varepsilon I = \frac{\varepsilon^2}{R} = \frac{10.0^2}{5.0} = 20\ \text{W} \\
\text{(b)}\quad P_R &= R I^2 = R\left(\frac{\varepsilon}{R}\right)^2 = \frac{10.0^2}{5.0} = 20\ \text{W} \\
\text{(c)}\quad P_L &= r I^2 = 0\ \text{W} \\
\text{(d)}\quad W_m &= \frac{1}{2} L I^2 = \frac{1}{2}(10.0)\left(\frac{10.0}{5.0}\right)^2 = 20\ \text{J}
\end{aligned}`,
                condition: String.raw`Kiểm tra bảo toàn công suất ở trạng thái xác lập: $P = P_R + P_L + \frac{dW_m}{dt} = 20 + 0 + 0 = 20\ \text{W}$. Khớp hoàn toàn đáp số Slide 26.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm lẫn tốc độ cung cấp năng lượng ($P$, đơn vị $\text{W}$) với năng lượng ($W_m$, đơn vị $\text{J}$).`,
              String.raw`Bấm nhầm $W_m = \frac{1}{2} L I$ (quên bình phương dòng điện $I^2$).`,
            ],
          },
          {
            id: 'phy00002-c4-ex13',
            title: 'Ví dụ 4.8 (Slide 27) — Năng lượng từ trường cực đại và tại thời điểm t = τL',
            difficulty: 'basic',
            problem: String.raw`Một pin $\varepsilon = 24\ \text{V}$ mắc nối tiếp với điện trở $R = 8\ \Omega$ và cuộn cảm $L = 4\ \text{H}$. Tìm năng lượng từ trường chứa trong cuộn cảm:
(a) Khi dòng điện đạt giá trị cực đại.
(b) Tại thời điểm bằng hằng số thời gian tự cảm ($t = \tau_L$) kể từ khi khóa $K$ đóng.`,
            problemFigure: {
              src: '/figures/phy00002/c4-magnetic-energy.svg',
              alt: 'Đồ thị đường cong tích lũy năng lượng từ trường theo thời gian t trong mạch RL khi đóng khóa K',
              title: String.raw`Đồ thị tích lũy năng lượng từ trường trong mạch $RL$ (Ví dụ 4.8)`,
              caption: String.raw`Đường cong mô tả sự tăng trưởng của năng lượng từ trường $W_m(t) = \frac{1}{2} L i(t)^2$ theo tỉ số $t/\tau_L$ kể từ thời điểm đóng khóa $K$.`,
            },
            thinkingSteps: [
              String.raw`Tính dòng điện cực đại $I = \dfrac{\varepsilon}{R} = \dfrac{24}{8} = 3\ \text{A}$, suy ra câu (a): $W_m^{\max} = \dfrac{1}{2} L I^2$.`,
              String.raw`Ở câu (b), tại $t = \tau_L$ thì tỉ số $t/\tau_L = 1$, nên $i(\tau_L) = I(1 - e^{-1})$ và $W_m(\tau_L) = \dfrac{1}{2} L i^2 = W_m^{\max}(1 - e^{-1})^2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Câu (a) & Câu (b) — Tính $W_m^{\max}$ và $W_m(\tau_L)$`,
                formula: String.raw`\begin{aligned}
\text{(a)}\quad W_m^{\max} &= \frac{1}{2} L I^2 = \frac{1}{2} L\left(\frac{\varepsilon}{R}\right)^2 = \frac{1}{2}(4)\left(\frac{24}{8}\right)^2 = 18\ \text{J} \\
\text{(b)}\quad W_m(\tau_L) &= \frac{1}{2} L\left[\frac{\varepsilon}{R}\left(1 - e^{-1}\right)\right]^2 = 18\left(1 - e^{-1}\right)^2 \approx 18 \times 0.39958 \approx 7.19\ \text{J}
\end{aligned}`,
                condition: String.raw`Giá trị chính xác là $7.1924\ \text{J}$ (đáp số dòng xanh trên Slide 27 ghi $7.19\ \text{J}$, bước cuối làm tròn 1 chữ số thập phân là $7.2\ \text{J}$).`,
              },
            ],
            pitfalls: [
              String.raw`Quên bình phương hệ số $(1 - e^{-1})$ và tính nhầm $18(1 - e^{-1}) \approx 11.38\ \text{J}$ (sai vì $W_m \propto i^2$, không tỉ lệ bậc nhất với $i$!).`,
            ],
          },
          {
            id: 'phy00002-c4-ex14',
            title: 'Ví dụ 4.9 (Slide 28) — Mật độ năng lượng và năng lượng từ trường trong solenoid siêu dẫn',
            difficulty: 'basic',
            problem: String.raw`Từ trường bên trong một solenoid siêu dẫn có độ lớn $B = 4.5\ \text{T}$. Solenoid có đường kính trong $d = 6.2\ \text{cm}$ và chiều dài $\ell = 26.0\ \text{cm}$. Xác định:
(a) Mật độ năng lượng từ trường $w_m$.
(b) Năng lượng từ trường $W_m$ chứa bên trong solenoid.`,
            problemFigure: {
              src: '/figures/phy00002/c4-magnetic-energy.svg',
              alt: 'Ống dây solenoid hình trụ có vùng từ trường đều B bên trong lòng ống chứa mật độ năng lượng từ trường wm',
              title: String.raw`Năng lượng từ trường định xứ trong lòng solenoid siêu dẫn (Ví dụ 4.9)`,
              caption: String.raw`Thể tích hình trụ bên trong ống solenoid dài $\ell$, đường kính $d$ chứa từ trường đều $\vec{B}$ với mật độ năng lượng đồng nhất $w_m$.`,
            },
            thinkingSteps: [
              String.raw`Đổi các kích thước về mét: $d = 6.2\ \text{cm} = 0.062\ \text{m} \implies r = d/2 = 0.031\ \text{m}$, $\ell = 26.0\ \text{cm} = 0.260\ \text{m}$, $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$.`,
              String.raw`Câu (a): Tính mật độ năng lượng $w_m = \dfrac{B^2}{2\mu_0}$.`,
              String.raw`Câu (b): Tính thể tích hình trụ trong lòng solenoid $V = \pi(d/2)^2\ell$, rồi nhân $W_m = w_m V$ (giữ độ chính xác cao ở bước trung gian).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Câu (a) — Mật độ năng lượng từ trường $w_m$',
                formula: String.raw`w_m = \frac{1}{2\mu_0} B^2 = \frac{4.5^2}{2 \times 4\pi \times 10^{-7}} = \frac{20.25}{8\pi \times 10^{-7}} \approx 8.0572 \times 10^6\ \text{J/m}^3 \approx 8.06\ \text{MJ/m}^3`,
              },
              {
                type: 'formula',
                title: 'Câu (b) — Năng lượng từ trường $W_m$ chứa trong solenoid',
                formula: String.raw`\begin{aligned}
V &= \pi\left(\frac{d}{2}\right)^2\ell = \pi (0.031)^2 (0.260) \approx 7.8496 \times 10^{-4}\ \text{m}^3 \\
W_m &= w_m V \approx (8.0572 \times 10^6)(7.8496 \times 10^{-4}) \approx 6324.6\ \text{J} \approx 6.32\ \text{kJ}
\end{aligned}`,
                condition: String.raw`Khớp hoàn toàn đáp số trên Slide 28: $w_m = 8.06\ \text{MJ/m}^3$ và $W_m = 6.32\ \text{kJ}$ (bài giải slide ghi $6324\ \text{J}$).`,
              },
            ],
            pitfalls: [
              String.raw`Thay đường kính $d = 0.062\ \text{m}$ trực tiếp vào công thức diện tích $\pi r^2$ mà quên chia $2$, làm kết quả $W_m$ lớn gấp $4$ lần ($25.3\ \text{kJ}$).`,
              String.raw`Quên nhân hệ số $2$ ở mẫu số của $w_m = \dfrac{B^2}{2\mu_0}$ hoặc đổi sai đơn vị $\text{MJ} = 10^6\ \text{J}$, $\text{kJ} = 10^3\ \text{J}$.`,
            ],
          },
          {
            id: 'phy00002-c4-ex15',
            title: 'Bài tập ôn 6 (Slides 38–39) — Tổng hợp mạch RL khi đóng K và khi ngắt K',
            difficulty: 'medium',
            problem: String.raw`Một mạch điện gồm nguồn điện có suất điện động $\varepsilon = 80\ \text{V}$ nối tiếp với cuộn dây có độ tự cảm $L = 25\ \text{mH}$, điện trở $R = 50\ \Omega$, và khóa $K$. Khi khóa $K$ đóng, cường độ dòng điện chạy qua cuộn dây là $i = \dfrac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right)$. Khi khóa $K$ ngắt, cường độ dòng điện chạy qua cuộn dây là $i = \dfrac{\varepsilon}{R} e^{-Rt/L}$.
a) Tính độ lớn suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $t = 50\ \mu\text{s}$ kể từ khi khóa $K$ đóng.
b) Tính năng lượng từ trường $W_m$ của cuộn dây tại thời điểm $t = 50\ \mu\text{s}$ kể từ khi khóa $K$ ngắt (theo quy ước công thức Slide 24 & 39).`,
            problemFigure: {
              src: '/figures/phy00002/c4-rl-circuit-transient.svg',
              alt: 'Sơ đồ mạch RL với hai chế độ đóng khóa K và ngắt khóa K cùng hai đường cong quá độ tăng và giảm của dòng điện i(t)',
              title: String.raw`Sơ đồ mạch $RL$ cho hai quá trình đóng khóa $K$ và ngắt khóa $K$`,
              caption: String.raw`So sánh quá trình thiết lập dòng khi đóng nguồn (vị trí 1) và quá trình tắt dần dòng điện khi ngắt nguồn nối tắt (vị trí 2) trong mạch $RL$.`,
            },
            thinkingSteps: [
              String.raw`Đổi các đại lượng về SI: $L = 25 \times 10^{-3}\ \text{H}$, $R = 50\ \Omega$, $t = 50 \times 10^{-6}\ \text{s}$. Tính ngay tỉ số mũ không thứ nguyên: $\dfrac{Rt}{L} = \dfrac{50 \times 50 \times 10^{-6}}{25 \times 10^{-3}} = 0.10$.`,
              String.raw`Câu (a): Khi $K$ đóng, $|\varepsilon_{tc}| = \left|-L\dfrac{di}{dt}\right| = \varepsilon e^{-Rt/L} = 80 e^{-0.10}$.`,
              String.raw`Câu (b): Khi $K$ ngắt, thay $i = \dfrac{\varepsilon}{R} e^{-Rt/L}$ vào công thức $W_m = \dfrac{1}{2} L i^2$ đúng theo Slide 24 & 39 (đồng thời đối chiếu với năng lượng đã tỏa nhiệt $\Delta W_m = W_m(0) - W_m(t)$ để nắm vững bản chất).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Câu (a) — Suất điện động tự cảm tại $t = 50\ \mu\text{s}$ kể từ khi $K$ đóng`,
                formula: String.raw`\begin{aligned}
\frac{Rt}{L} &= \frac{50 \times 50 \times 10^{-6}}{25 \times 10^{-3}} = 0.10 \\
|\varepsilon_{tc}| &= \left|-L\frac{di}{dt}\right| = \left|-L\left(-\frac{\varepsilon}{R}\right)\left(-\frac{R}{L} e^{-Rt/L}\right)\right| = \varepsilon e^{-Rt/L} \\
&= 80 \cdot e^{-0.10} \approx 72.39\ \text{V} \approx 72.4\ \text{V}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`Câu (b) — Năng lượng từ trường tại $t = 50\ \mu\text{s}$ kể từ khi $K$ ngắt (Slide 39)`,
                formula: String.raw`\begin{aligned}
W_m(t) &= \frac{1}{2} L i^2 = \frac{1}{2} L\left(\frac{\varepsilon}{R} e^{-Rt/L}\right)^2 \\
&= \frac{1}{2}(25 \times 10^{-3})\left(\frac{80}{50} e^{-0.10}\right)^2 \\
&\approx 0.0125 \times (1.6 \times 0.904837)^2 \approx 0.02620\ \text{J} \approx 26.2\ \text{mJ} \approx 26\ \text{mJ}
\end{aligned}`,
                condition: String.raw`Khớp hoàn toàn bài giải trên Slide 39 ($\varepsilon_{tc} = 72.4\ \text{V}$, $W_m = 26\ \text{mJ}$).`,
              },
            ],
            pitfalls: [
              String.raw`Chú ý bản chất vật lý ở câu (b): năng lượng ban đầu lúc vừa ngắt $K$ là $W_m(0) = \frac{1}{2}(0.025)(1.6)^2 = 32.0\ \text{mJ}$; giá trị $26.2\ \text{mJ} \approx 26\ \text{mJ}$ mà Slide 39 tính là năng lượng từ trường **còn lại trong cuộn dây** tại $t = 50\ \mu\text{s}$. Nếu đề thi hỏi chính xác *phần năng lượng đã tiêu tán thành nhiệt trong khoảng thời gian $[0;\, 50\ \mu\text{s}]$*, giá trị đó là $\Delta W_m = W_m(0) - W_m(t) = 32.0 - 26.2 \approx 5.8\ \text{mJ}$.`,
              String.raw`Tính nhầm số mũ $\dfrac{Rt}{L}$ do nhầm $50\ \mu\text{s} = 50 \times 10^{-6}\ \text{s}$ với $50 \times 10^{-3}\ \text{s}$ hoặc quên bình phương $e^{-0.10}$ khi tính $i^2$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Viết và giải thích được 3 số hạng của phương trình cân bằng năng lượng $\varepsilon i\,dt = R i^2\,dt + L i\,di$.`,
          String.raw`Thuộc công thức năng lượng từ trường cực đại $W_m = \dfrac{1}{2} L I^2$ và tức thời $W_m(t) = \dfrac{1}{2} L i^2$.`,
          String.raw`Thuộc công thức mật độ năng lượng từ trường $w_m = \dfrac{B^2}{2\mu_0}$ và tích phân $W_m = \dfrac{1}{2\mu_0}\int_V B^2\,dV$.`,
          String.raw`Nhớ bình phương thừa số $(1 - e^{-t/\tau_L})^2$ hoặc $e^{-2t/\tau_L}$ khi tính $W_m(t)$ theo thời gian.`,
          String.raw`Phân biệt rõ năng lượng từ trường còn lại trong ống dây $W_m(t)$ với năng lượng đã giải phóng $\Delta W_m = W_m(0) - W_m(t)$ khi ngắt mạch.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c4-fc19',
            question: String.raw`Viết phương trình cân bằng năng lượng vi phân của mạch $RL$ khi đóng khóa $K$ và giải thích ý nghĩa 3 số hạng.`,
            answer: String.raw`$\varepsilon i\,dt = R i^2\,dt + L i\,di$: $\varepsilon i\,dt$ là điện năng nguồn cung cấp; $R i^2\,dt$ là nhiệt năng tỏa ra trên $R$; $L i\,di$ là năng lượng tích lũy dưới dạng năng lượng từ trường trong ống dây.`,
            tag: 'Năng lượng',
          },
          {
            id: 'phy00002-c4-fc20',
            question: String.raw`Viết công thức năng lượng từ trường cực đại $W_m^{\max}$ và năng lượng tức thời $W_m(t)$ trong ống dây có độ tự cảm $L$.`,
            answer: String.raw`$W_m^{\max} = \dfrac{1}{2} L I^2$ (với $I = \varepsilon/R$) và $W_m(t) = \dfrac{1}{2} L i^2$ (đơn vị $\text{J}$).`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc21',
            question: String.raw`Viết công thức mật độ năng lượng từ trường $w_m$ trong chân không và năng lượng của một từ trường bất kỳ trong thể tích $V$.`,
            answer: String.raw`$w_m = \dfrac{dW_m}{dV} = \dfrac{1}{2}\dfrac{B^2}{\mu_0}$ ($\text{J/m}^3$) và $W_m = \int_V w_m\,dV = \dfrac{1}{2\mu_0}\int_V B^2\,dV$ ($\text{J}$).`,
            tag: 'Công thức',
          },
          {
            id: 'phy00002-c4-fc22',
            question: String.raw`Tại thời điểm $t = \tau_L$ kể từ khi đóng khóa $K$ trong mạch $RL$, năng lượng từ trường $W_m(\tau_L)$ bằng bao nhiêu lần năng lượng cực đại $W_m^{\max}$?`,
            answer: String.raw`$W_m(\tau_L) = W_m^{\max}(1 - e^{-1})^2 \approx 0.400\,W_m^{\max}$ (khoảng $40.0\%$ năng lượng cực đại, không phải $63.2\%$!).`,
            tag: 'Bẫy hay gặp',
          },
          {
            id: 'phy00002-c4-fc23',
            question: String.raw`Trong mạch $RL$ nối tiếp (cuộn cảm thuần $r = 0$) khi dòng đã đạt cực đại ổn định, công suất tỏa nhiệt trên cuộn dây $P_L$ bằng bao nhiêu?`,
            answer: String.raw`$P_L = r I^2 = 0$. Toàn bộ công suất của nguồn $P = \varepsilon I = \varepsilon^2/R$ chuyển hóa thành công suất tỏa nhiệt trên điện trở $P_R = R I^2$.`,
            tag: 'Mạch xác lập',
          },
          {
            id: 'phy00002-c4-fc24',
            question: String.raw`Từ một solenoid có từ trường đều $B$, đường kính trong $d$ và chiều dài $\ell$, công thức tính tổng năng lượng từ trường bên trong solenoid là gì?`,
            answer: String.raw`$W_m = w_m V = \dfrac{B^2}{2\mu_0} \cdot \pi\left(\dfrac{d}{2}\right)^2\ell$ (chú ý chia đôi đường kính $d$ để lấy bán kính $r = d/2$).`,
            tag: 'Công thức',
          },
        ],
      },
    ],
  },
];
