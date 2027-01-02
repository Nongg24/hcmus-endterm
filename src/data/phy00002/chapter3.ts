import type { Chapter } from '../../types/exam';

export const phy00002Chapter3: Chapter[] = [
  {
    id: 'PHY00002-c3',
    number: 3,
    title: 'Từ trường trong chân không',
    topics: [
      // =====================================================================
      // TOPIC 3.1 — Tương tác từ, Định luật Ampère, Định luật Biot–Savart
      // & Cảm ứng từ của các dòng điện đơn giản (Slides 1–22, 48)
      // =====================================================================
      {
        id: 'PHY00002-c3-t1',
        title:
          'Định luật Ampère, Định luật Biot–Savart & Cảm ứng từ dòng điện đơn giản',
        summary:
          'Thí nghiệm Oersted và Ampère về tương tác từ, Định luật Ampère giữa hai phần tử dòng điện, khái niệm từ trường và vectơ cảm ứng từ B (Tesla), Định luật Biot–Savart, quy tắc bàn tay phải, nguyên lý chồng chất từ trường và các công thức cảm ứng từ cho đoạn dây thẳng, dây thẳng dài vô hạn, tia nửa vô hạn, vòng dây tròn và cung tròn.',
        keywords: [
          'tương tác từ',
          'định luật Ampère',
          'từ trường',
          'vectơ cảm ứng từ',
          'Tesla',
          'hằng số từ',
          'Biot-Savart',
          'quy tắc bàn tay phải',
          'nguyên lý chồng chất',
          'dòng điện thẳng',
          'dòng điện tròn',
          'cung tròn',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Thí nghiệm về tương tác từ & Khái niệm từ trường (Slides 3, 6)',
            items: [
              String.raw`**Thí nghiệm Oersted (slide ghi Ecstet):** Khi có dòng điện $I$ chạy qua dây dẫn đặt song song phía trên kim nam châm, kim nam châm bị lệch khỏi phương Bắc–Nam cân bằng $\implies$ dòng điện và nam châm tương tác từ với nhau.`,
              String.raw`**Thí nghiệm Ampère:** (1) Ống dây treo tự do có dòng điện $I$ bị thanh nam châm ($B$–$N$) hút hoặc đẩy; (2) Hai dây dẫn thẳng song song mang dòng điện $I_1, I_2$ **cùng chiều thì hút nhau**, **ngược chiều thì đẩy nhau**.`,
              String.raw`**Khái niệm từ trường (Slide 6):** Khi $I = 0$, môi trường xung quanh chưa biến dạng; khi $I \neq 0$, môi trường xung quanh dòng điện bị biến dạng tạo thành **từ trường**. Tính chất cơ bản: *bất kỳ một dòng điện nào nằm trong từ trường do dòng điện tạo ra đều bị tác dụng bởi một lực, gọi là lực từ*.`,
            ],
          },
          {
            type: 'formula',
            title: 'Định luật Ampère về tương tác giữa hai phần tử dòng điện (Slides 4–5)',
            formula: String.raw`\begin{aligned}
|d\vec{F}| &= \frac{\mu_0}{4\pi}\,\frac{I_1\,ds_1\sin\theta_1 \cdot I_2\,ds_2\sin\theta_2}{r^2}, \qquad \mu_0 = 4\pi \times 10^{-7}\ \text{H/m} \\
d\vec{F} &= \frac{\mu_0}{4\pi}\,\frac{I_2\,d\vec{s}_2 \times \left(I_1\,d\vec{s}_1 \times \vec{r}\right)}{r^3} \\
\vec{F} &= \int_{(I_1)}\int_{(I_2)} d\vec{F} = \int_{(I_1)}\int_{(I_2)} \frac{\mu_0}{4\pi}\,\frac{I_2\,d\vec{s}_2 \times \left(I_1\,d\vec{s}_1 \times \vec{r}\right)}{r^3}
\end{aligned}`,
            condition: String.raw`Xét phần tử dòng điện $I_1 d\vec{s}_1$ tại $A$ tác dụng lên phần tử $I_2 d\vec{s}_2$ tại $M$, với $\vec{r} = \overrightarrow{AM}$, $\theta_1 = \angle(I_1 d\vec{s}_1, \vec{r})$, $\vec{n}$ là vectơ pháp tuyến đơn vị vuông góc với mặt phẳng $(I_1 d\vec{s}_1, \vec{r})$ sao cho $(d\vec{s}_1, \vec{r}, \vec{n})$ lập thành tam diện thuận, và $\theta_2 = \angle(I_2 d\vec{s}_2, \vec{n})$. Lực $d\vec{F}$ vuông góc với mặt phẳng chứa $(I_2 d\vec{s}_2, \vec{n})$ và có chiều sao cho $(d\vec{s}_2, \vec{n}, d\vec{F})$ lập thành tam diện thuận. $\mu_0$ là **hằng số từ** (độ từ thẩm của chân không).`,
          },
          {
            type: 'formula',
            title: 'Vectơ cảm ứng từ, Định luật Biot–Savart & Nguyên lý chồng chất (Slides 7–10)',
            formula: String.raw`\begin{aligned}
d\vec{B} &= \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{s} \times \vec{r}}{r^3}, \qquad |d\vec{B}| = \frac{\mu_0}{4\pi}\,\frac{I\,ds\sin\theta}{r^2} \\
d\vec{F} &= I_2\,d\vec{s}_2 \times d\vec{B} \\
\vec{B} &= \int_{(C)} d\vec{B} = \frac{\mu_0 I}{4\pi}\int_{(C)} \frac{d\vec{s} \times \vec{r}}{r^3}, \qquad \vec{B} = \vec{B}_1 + \vec{B}_2 + \dots + \vec{B}_n
\end{aligned}`,
            condition: String.raw`**Vectơ cảm ứng từ** $\vec{B}$ là đại lượng vật lý đặc trưng cho từ trường về phương diện lực tác dụng, đơn vị chuẩn SI là **Tesla ($\text{T}$)**. Tại điểm $P$, $d\vec{B}$ có: **gốc** tại $P$; **phương** vuông góc với mặt phẳng chứa $I d\vec{s}$ và $\vec{r}$; **chiều** xác định theo **Quy tắc bàn tay phải**; độ lớn tỉ lệ với $\sin\theta$ ($\theta = \angle(I d\vec{s}, \vec{r})$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-biot-savart-straight.svg',
            alt: 'Sơ đồ minh họa Định luật Biot-Savart cho phần tử dòng điện và cảm ứng từ của đoạn dây thẳng hữu hạn và vô hạn cùng quy tắc bàn tay phải',
            title: String.raw`Hình 3.1 — Định luật Biot–Savart & Cảm ứng từ của đoạn dây dẫn thẳng`,
            caption: String.raw`Phần tử dòng điện $I\,d\vec{s}$ tạo vectơ cảm ứng từ $d\vec{B}$ vuông góc với mặt phẳng $(d\vec{s}, \vec{r})$ theo quy tắc bàn tay phải ($\odot$ hướng ra, $\otimes$ hướng vào); tích phân dọc đoạn dây thẳng cho độ lớn phụ thuộc khoảng cách vuông góc và hai góc nhìn đầu mút.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý hai lỗi đánh máy nhỏ trên Slide 7 & Slide 12',
            content: String.raw`Trên Slide 7 gốc, ở biểu thức vế giữa bị đảo thứ tự tích có hướng thành $(I_1 d\vec{s}_1 \times \vec{r}) \times I_2 d\vec{s}_2$ (do tích có hướng phản giao hoán $\vec{a}\times\vec{b} = -\vec{b}\times\vec{a}$, thứ tự đúng phải như Slide 5 và công thức đóng khung cuối Slide 7: $d\vec{F} = I_2 d\vec{s}_2 \times d\vec{B}$). Trên Slide 12 gốc, ở phần chứng minh dòng thẳng ghi $\cos^2 a, \cos a$ — thực chất là $\cos^2\alpha$ và $\cos\alpha$.`,
          },
          {
            type: 'table',
            title: String.raw`6 tình huống kinh điển xác định chiều vectơ cảm ứng từ $\vec{B}$ (Slide 9)`,
            headers: [
              'Cấu hình dòng điện',
              'Vị trí điểm xét',
              String.raw`Chiều của $\vec{B}$ theo quy tắc bàn tay phải`,
            ],
            rows: [
              [
                String.raw`Dây thẳng đứng, dòng $I$ hướng lên ($\uparrow$)`,
                String.raw`Bên trái ($N$) / Bên phải ($M$)`,
                String.raw`Tại $N$: hướng ra mặt phẳng ($\odot$); tại $M$: hướng vào mặt phẳng ($\otimes$).`,
              ],
              [
                String.raw`Dây nằm ngang, dòng $I$ hướng sang phải ($\rightarrow$)`,
                String.raw`Phía trên ($N$) / Phía dưới ($M$)`,
                String.raw`Tại $N$: hướng ra ($\odot$); tại $M$: hướng vào ($\otimes$).`,
              ],
              [
                String.raw`Vòng tròn nằm trong mặt phẳng trang giấy, $I$ cùng chiều kim đồng hồ`,
                String.raw`Tại tâm $O$ của vòng tròn`,
                String.raw`Hướng vuông góc đi vào mặt phẳng trang giấy ($\otimes$).`,
              ],
              [
                String.raw`Dây vuông góc trang giấy, dòng $I$ đi vào ($\otimes$)`,
                String.raw`Điểm $M$ nằm bên phải dây`,
                String.raw`Tiếp tuyến đường tròn cảm ứng từ (quay cùng chiều kim đồng hồ) $\implies$ hướng xuống ($\downarrow$).`,
              ],
              [
                String.raw`Dây vuông góc trang giấy, dòng $I$ đi ra ($\odot$)`,
                String.raw`Điểm $M$ nằm bên phải dây`,
                String.raw`Tiếp tuyến đường tròn cảm ứng từ (quay ngược chiều kim đồng hồ) $\implies$ hướng lên ($\uparrow$).`,
              ],
              [
                String.raw`Đoạn dây thẳng mang dòng $I$ bất kỳ`,
                String.raw`Điểm $O$ nằm trên đường thẳng chứa dây (phần kéo dài)`,
                String.raw`$\theta = 0^\circ$ hoặc $180^\circ \implies \sin\theta = 0 \implies \vec{B} = \vec{0}$.`,
              ],
            ],
          },
          {
            type: 'table',
            title: String.raw`Bảng tra cứu cảm ứng từ $B$ của các dòng điện đơn giản (Slides 12–20)`,
            headers: [
              'Dạng dòng điện & vị trí điểm xét',
              String.raw`Công thức độ lớn $B$`,
              'Điều kiện / Ghi chú',
            ],
            rows: [
              [
                String.raw`Đoạn dây thẳng hữu hạn $AB$, hình chiếu $H$ nằm giữa $A, B$, $MH = d$`,
                String.raw`$B = \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$`,
                String.raw`$\alpha_1 = \angle AMH > 0,\; \alpha_2 = \angle BMH > 0$ (nếu $H$ nằm ngoài đoạn $AB$, lấy hiệu $|\sin\alpha_2 - \sin\alpha_1|$).`,
              ],
              [
                String.raw`Dây thẳng dài vô hạn, cách dây đoạn $d$`,
                String.raw`$B = \frac{\mu_0 I}{2\pi d}$`,
                String.raw`Trường hợp giới hạn $\alpha_1 = \alpha_2 = \frac{\pi}{2}$.`,
              ],
              [
                String.raw`Dây nửa vô hạn $xA$, $AM \perp xA$ ($AM = d$)`,
                String.raw`$B = \frac{1}{2}\frac{\mu_0 I}{2\pi d} = \frac{\mu_0 I}{4\pi d}$`,
                String.raw`$\alpha_1 = \frac{\pi}{2},\; \alpha_2 = 0$ (Slide 14).`,
              ],
              [
                String.raw`Dây nửa vô hạn $xA$, hình chiếu $H$ nằm ngoài $xA$ (trên phần kéo dài qua $A$)`,
                String.raw`$B_{xA} = \frac{\mu_0 I}{4\pi d}(1 - \sin\alpha)$`,
                String.raw`$\alpha = \angle AMH$; $B_{xA} = B_{xH} - B_{AH}$ (Slide 14).`,
              ],
              [
                String.raw`Dây nửa vô hạn $xA$, hình chiếu $H$ nằm trên $xA$ (vượt qua $H$ tới $A$)`,
                String.raw`$B_{xA} = \frac{\mu_0 I}{4\pi d}(1 + \sin\alpha)$`,
                String.raw`$\alpha = \angle AMH$; $B_{xA} = B_{xH} + B_{AH}$ (Slide 14).`,
              ],
              [
                String.raw`Điểm $M$ nằm trên trục vòng dây tròn bán kính $R$, cách tâm $O$ đoạn $x$`,
                String.raw`$B = \frac{\mu_0 I}{2R}\left[1 + \frac{x^2}{R^2}\right]^{-3/2} = \frac{\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}$`,
                String.raw`$\vec{B}$ nằm dọc theo trục vòng dây (Slides 18–19).`,
              ],
              [
                String.raw`Tại tâm $O$ của vòng dây tròn bán kính $R$ ($x = 0$)`,
                String.raw`$B_O = \frac{\mu_0 I}{2R}$`,
                String.raw`Nếu khung gồm $N$ vòng mảnh sát nhau: $B_O = N\frac{\mu_0 I}{2R}$.`,
              ],
              [
                String.raw`Tại tâm $O$ của cung tròn góc ở tâm $\alpha^\circ$ (bán kính $R$)`,
                String.raw`$B = \frac{\alpha^\circ}{360^\circ}\,\frac{\mu_0 I}{2R}$`,
                String.raw`Đặc biệt (Slide 20): $180^\circ \to \frac{1}{2}$, $120^\circ \to \frac{1}{3}$, $90^\circ \to \frac{1}{4}$ của $\frac{\mu_0 I}{2R}$.`,
              ],
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-circular-loop-axis.svg',
            alt: 'Vòng dây tròn bán kính R mang dòng điện I cùng điểm M trên trục cách tâm x và đồ thị tỉ số Bx trên B0 theo x trên R',
            title: String.raw`Hình 3.2 — Cảm ứng từ trên trục vòng dây tròn và đồ thị $B_x/B_0$ theo $x/R$`,
            caption: String.raw`Do đối xứng quay quanh trục, các thành phần vuông góc trục tự triệt tiêu và cảm ứng từ tổng hợp dọc trục giảm theo quy luật $B_x/B_0 = \left(1 + x^2/R^2\right)^{-3/2}$, đạt cực đại $B_0 = \frac{\mu_0 I}{2R}$ tại tâm $x = 0$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-bent-wire-arc.svg',
            alt: 'Dây dẫn uốn tổ hợp gồm tia thẳng nửa vô hạn và cung nửa vòng tròn bán kính R tâm O minh họa nguyên lý chồng chất từ trường',
            title: String.raw`Hình 3.3 — Nguyên lý chồng chất cho dây uốn gồm tia thẳng & cung tròn tại tâm $O$`,
            caption: String.raw`Tách mạch uốn thành từng đoạn thẳng và cung tròn riêng lẻ: tia thẳng có giá đi qua tâm $O$ cho $B = 0$, còn các tia tiếp tuyến hoặc cung tròn được xác định chiều $\odot / \otimes$ bằng quy tắc bàn tay phải rồi cộng/trừ đại số.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc bàn tay phải 2 chiều cho cả dòng thẳng lẫn dòng tròn',
              content: String.raw`Bàn tay phải dùng được song song theo hai cách đối ngẫu cực nhanh:
- **Cho dây thẳng:** Ngón cái duỗi dọc chiều dòng điện $I$ $\implies$ $4$ ngón tay khum lại chỉ chiều đường sức từ $\vec{B}$ ôm quanh dây.
- **Cho vòng/cung tròn:** $4$ ngón tay khum theo chiều dòng điện chạy trên vòng tròn $\implies$ ngón cái duỗi ra chỉ ngay chiều vectơ $\vec{B}$ tại tâm $O$ (cùng chiều kim đồng hồ $\to \otimes$ đi vào; ngược chiều kim đồng hồ $\to \odot$ đi ra).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Mẹo không bao giờ nhầm dấu trong $B_{xA} = \frac{\mu_0 I}{4\pi d}(1 \pm \sin\alpha)$`,
              content: String.raw`Hãy nhìn vào chân đường vuông góc $H$ hạ từ điểm xét $M$ xuống đường thẳng chứa tia dòng điện $xA$:
- Nếu **phần dây có dòng điện đi qua cả $H$** (dư thêm đoạn $HA$ vượt qua $H$) $\implies$ mạnh hơn một nửa dây vô hạn $\implies$ **dấu cộng $(1 + \sin\alpha)$**.
- Nếu **phần dây dừng lại trước $H$** (thiếu mất đoạn $AH$ so với nửa dây $xH$) $\implies$ yếu hơn một nửa dây vô hạn $\implies$ **dấu trừ $(1 - \sin\alpha)$**.
- Kiểm chứng giới hạn: khi đầu $A$ chạm đúng $H$ ($\alpha = 0^\circ$), cả hai công thức cùng trả về $\frac{\mu_0 I}{4\pi d}$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh cảm ứng từ của đoạn dòng điện thẳng (Slides 12–13)',
              formula: String.raw`\begin{aligned}
dB &= \frac{\mu_0}{4\pi}\,\frac{I\,ds\sin\theta}{r^2} \\
s &= d\tan\alpha \implies ds = \frac{d\,d\alpha}{\cos^2\alpha}, \qquad \sin\theta = \cos\alpha, \qquad r = \frac{d}{\cos\alpha} \\
\implies dB &= \frac{\mu_0}{4\pi}\,\frac{I\left(\dfrac{d\,d\alpha}{\cos^2\alpha}\right)\cos\alpha}{\dfrac{d^2}{\cos^2\alpha}} = \frac{\mu_0 I}{4\pi d}\cos\alpha\,d\alpha \\
B &= \frac{\mu_0 I}{4\pi d}\int_{\alpha_1}^{\alpha_2} \cos\alpha\,d\alpha = \frac{\mu_0 I}{4\pi d}(\sin\alpha_2 - \sin\alpha_1)
\end{aligned}`,
              condition: String.raw`Do quy ước chiều tích phân lấy gốc tại $H$, đầu $A$ ở phía âm nên $\alpha_1 < 0 \implies \sin(\alpha_1) = -\sin(|\alpha_1|)$. Khi dùng độ lớn góc nhọn không dấu $\alpha_1, \alpha_2 > 0$, ta được $B = \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$. Với dây dài vô hạn $\alpha_1 = \alpha_2 = \frac{\pi}{2} \implies B = \frac{\mu_0 I}{2\pi d}$.`,
            },
            {
              type: 'formula',
              title: 'Chứng minh cảm ứng từ trên trục dòng điện tròn (Slides 18–19)',
              formula: String.raw`\begin{aligned}
\vec{r} \perp I\,d\vec{s} &\implies dB = \frac{\mu_0}{4\pi}\,\frac{I\,ds}{r^2} \\
B_y &= 0 \implies dB_x = dB\cos\alpha = \frac{\mu_0}{4\pi}\,\frac{I\,ds}{r^2}\cos\alpha \\
\sin\beta &= \frac{R}{r} = \frac{R}{\sqrt{x^2 + R^2}} \implies r = \frac{R}{\sin\beta},\quad \cos\alpha = \sin\beta \\
\implies dB_x &= \frac{\mu_0 I}{4\pi R^2}\sin^3\beta\,ds \\
B = B_x &= \frac{\mu_0 I}{4\pi R^2}\sin^3\beta \int_0^{2\pi R} ds = \frac{\mu_0 I}{2R}\sin^3\beta = \frac{\mu_0 I}{2R}\left[1 + \frac{x^2}{R^2}\right]^{-3/2}
\end{aligned}`,
              condition: String.raw`Do tính đối xứng quay quanh trục $Ox$, mọi cặp phần tử xuyên tâm trên vòng dây tạo $d\vec{B}_y$ triệt tiêu nhau ($B_y = 0$), chỉ cộng dồn thành phần dọc trục $Ox$. Đặt $x = 0$ thu ngay $B_O = \frac{\mu_0 I}{2R}$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho dây dẫn uốn thành nhiều đoạn nối tiếp nhau (tia thẳng + cung tròn + tia thẳng) và hỏi $\vec{B}$ tại tâm $O$ của cung tròn`,
              method: String.raw`Tách dây thành từng đoạn riêng lẻ, viết $\vec{B}_O = \sum \vec{B}_i$. Kiểm tra ngay các đoạn thẳng kéo dài đi qua $O$ (cho $B_i = 0$ tức thì!), sau đó xác định chiều $\odot / \otimes$ của các phần còn lại rồi cộng hoặc trừ đại số.`,
              note: String.raw`Áp dụng nguyên mẫu ở Slide 11, Ví dụ 5.2a (Slide 21), Ví dụ 5.2b (Slide 22) và Bài tập ôn 2 (Slide 48).`,
            },
            {
              signal: String.raw`Đề cho đa giác đều $N$ cạnh (hình vuông cạnh $a$, tam giác đều) có dòng điện $I$ chạy khép kín và hỏi $B$ tại tâm`,
              method: String.raw`Áp dụng quy tắc bàn tay phải thấy cả $N$ cạnh đều tạo $\vec{B}_i$ **cùng chiều** tại tâm, độ lớn bằng nhau $\implies B = N \cdot \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$ với $d$ là khoảng cách từ tâm đến mỗi cạnh.`,
              note: String.raw`Với hình vuông cạnh $a$: $4$ cạnh, $d = a/2$, $\alpha_1 = \alpha_2 = 45^\circ \implies B = \frac{2\sqrt{2}\mu_0 I}{\pi a}$.`,
            },
            {
              signal: String.raw`Đề cho hai dòng điện đặt vuông góc chéo nhau (một dây $\otimes/\odot$, một dây nằm trong mặt phẳng trang giấy — như Slide 11)`,
              method: String.raw`Xác định phương hai vectơ $\vec{B}_1, \vec{B}_2$ tại điểm $M$: một vectơ nằm trong mặt phẳng trang giấy, vectơ kia vuông góc mặt phẳng $\implies \vec{B}_1 \perp \vec{B}_2 \implies B_M = \sqrt{B_1^2 + B_2^2}$.`,
            },
            {
              signal: String.raw`Đề cho hai dòng song song $I_1, I_2$ và điểm $M$ nằm trong khoảng giữa hoặc bên ngoài hai dây (Slide 10)`,
              method: String.raw`Hai dòng **cùng chiều**: ở khoảng giữa hai dây $\vec{B}_1, \vec{B}_2$ ngược chiều ($B = |B_1 - B_2|$), ở hai bên ngoài cùng chiều ($B = B_1 + B_2$). Hai dòng **ngược chiều** thì đảo ngược lại.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c3-ex1',
            title: 'Ví dụ 5.1 (Slides 15–17) — Cảm ứng từ của hai tia dòng điện nửa vô hạn song song tại M và N',
            difficulty: 'medium',
            problem: String.raw`Hai dòng điện nửa vô hạn $xA$ và $x'B$ có cường độ $I_1 = 5\ \text{A}$ và $I_2 = 10\ \text{A}$, đặt song song và cùng chiều hướng lên ($x \to A$, $x' \to B$), hai dây cách nhau khoảng $AB = 20\ \text{cm}$. Tính cảm ứng từ $B$ tại hai điểm $M$ (phía trên $AB$) và $N$ (phía dưới $AB$) nằm trên đường trung trực của $AB$ và cùng nhìn đoạn $AB$ dưới góc $90^\circ$ ($\angle AMB = \angle ANB = 90^\circ$).`,
            problemFigure: {
              src: '/figures/phy00002/c3-two-semi-infinite-parallel.svg',
              alt: 'Sơ đồ hình học hai tia dòng điện nửa vô hạn song song cách nhau đoạn AB cùng vị trí hai điểm M và N trên đường trung trực',
              title: String.raw`Sơ đồ hình học hai tia dòng điện nửa vô hạn song song (Ví dụ 5.1)`,
              caption: String.raw`Mô hình vị trí tương đối giữa hai tia dòng điện nửa vô hạn song song và hai điểm xét $M$ (hình chiếu nằm ngoài tia) và $N$ (hình chiếu nằm trên tia).`,
            },
            thinkingSteps: [
              String.raw`Nhận dạng hình học: $\triangle AMB$ và $\triangle ANB$ vuông cân tại $M$ và $N$. Hạ các đường vuông góc $MH \perp xA$, $MH' \perp x'B$ (phần kéo dài phía trên) và $NP \perp xA$, $NQ \perp x'B$ (nằm trên hai tia dây). Ta có khoảng cách đều bằng nửa $AB$: $MH = MH' = NP = NQ = \frac{AB}{2} = 10\ \text{cm} = 0.1\ \text{m}$, và góc $\alpha = \angle AMH = \angle BMH' = \angle ANP = \angle BNQ = 45^\circ$.`,
              String.raw`Xác định chiều $\vec{B}_1, \vec{B}_2$ tại cả $M$ và $N$ bằng quy tắc bàn tay phải: cả $M$ và $N$ đều nằm ở dải không gian giữa hai dây $\implies \vec{B}_1$ hướng vào ($\otimes$) và $\vec{B}_2$ hướng ra ($\odot$), nên cả hai điểm đều có $B = |B_1 - B_2|$.`,
              String.raw`Phân biệt dấu $(1 \pm \sin 45^\circ)$: tại $M$, hình chiếu $H, H'$ nằm **ngoài** hai tia $xA, x'B$ $\implies$ dùng $(1 - \sin 45^\circ)$; tại $N$, hình chiếu $P, Q$ nằm **trên** hai tia $xA, x'B$ $\implies$ dùng $(1 + \sin 45^\circ)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Cảm ứng từ tại điểm M (phía trên AB)',
                formula: String.raw`\begin{aligned}
\vec{B}_M &= \vec{B}_1 + \vec{B}_2 \quad (\vec{B}_1: \otimes,\; \vec{B}_2: \odot) \implies B_M = |B_1 - B_2| \\
B_1 &= B_{xA} = B_{xH} - B_{AH} = \frac{\mu_0 I_1}{4\pi\,MH}(1 - \sin 45^\circ) \\
&= \frac{4\pi \times 10^{-7} \times 5}{4\pi \times 0.1}\left(1 - \frac{\sqrt{2}}{2}\right) \approx 1.464 \times 10^{-6}\ \text{T} \approx 1.5 \times 10^{-6}\ \text{T} \\
B_2 &= B_{x'B} = B_{x'H'} - B_{BH'} = \frac{\mu_0 I_2}{4\pi\,MH'}(1 - \sin 45^\circ) \\
&= \frac{4\pi \times 10^{-7} \times 10}{4\pi \times 0.1}\left(1 - \frac{\sqrt{2}}{2}\right) \approx 2.929 \times 10^{-6}\ \text{T} \approx 3.0 \times 10^{-6}\ \text{T} \\
B_M &= |B_1 - B_2| \approx 1.464 \times 10^{-6}\ \text{T} \approx 1.5 \times 10^{-6}\ \text{T}
\end{aligned}`,
                condition: String.raw`Do $B_2 > B_1$, vectơ tổng hợp $\vec{B}_M$ hướng ra ngoài mặt phẳng trang giấy ($\odot$). Giá trị làm tròn $2$ chữ số có nghĩa trên Slide 16 là $B_M = 1.5 \times 10^{-6}\ \text{T}$.`,
              },
              {
                type: 'formula',
                title: '2. Cảm ứng từ tại điểm N (phía dưới AB)',
                formula: String.raw`\begin{aligned}
\vec{B}_N &= \vec{B}_1 + \vec{B}_2 \quad (\vec{B}_1: \otimes,\; \vec{B}_2: \odot) \implies B_N = |B_1 - B_2| \\
B_1 &= \frac{\mu_0 I_1}{4\pi\,NP}(1 + \sin 45^\circ) = \frac{4\pi \times 10^{-7} \times 5}{4\pi \times 0.1}\left(1 + \frac{\sqrt{2}}{2}\right) \approx 8.536 \times 10^{-6}\ \text{T} \\
B_2 &= \frac{\mu_0 I_2}{4\pi\,NQ}(1 + \sin 45^\circ) = \frac{4\pi \times 10^{-7} \times 10}{4\pi \times 0.1}\left(1 + \frac{\sqrt{2}}{2}\right) \approx 1.707 \times 10^{-5}\ \text{T} \\
B_N &= |B_1 - B_2| \approx 8.536 \times 10^{-6}\ \text{T} \approx 8.5 \times 10^{-6}\ \text{T}
\end{aligned}`,
                condition: String.raw`Tương tự, vì $B_2 > B_1$ nên $\vec{B}_N$ cũng hướng ra ngoài mặt phẳng ($\odot$). Giá trị làm tròn trên Slide 17 là $B_N = 8.5 \times 10^{-6}\ \text{T}$.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm hai tia nửa vô hạn $xA, x'B$ thành hai dây dài vô hạn về cả hai phía rồi áp nhầm công thức $\frac{\mu_0 I}{2\pi d}$ — phải đọc kỹ hình vẽ Slide 15–17!`,
              String.raw`Lấy nhầm khoảng cách $d = MA = 10\sqrt{2}\ \text{cm}$ thay vì khoảng cách vuông góc từ $M$ đến đường thẳng chứa dây ($MH = 10\ \text{cm} = 0.1\ \text{m}$).`,
              String.raw`Đổi nhầm dấu $(1 - \sin 45^\circ)$ tại $M$ và $(1 + \sin 45^\circ)$ tại $N$.`,
            ],
          },
          {
            id: 'phy00002-c3-ex2',
            title: 'Ví dụ 5.2a (Slide 21) — Dây uốn gồm tia nằm ngang, nửa vòng tròn và tia thẳng đứng',
            difficulty: 'basic',
            problem: String.raw`Một dây dẫn dài có dòng điện $I = 10\ \text{A}$ chạy qua được uốn thành $3$ phần liên tiếp: tia thẳng nằm ngang $xA$ (hướng sang phải, kéo dài đi qua tâm $O$), nửa vòng tròn $AB$ tâm $O$ bán kính $R = 10\ \text{cm}$ (dòng chạy theo chiều kim đồng hồ từ $A$ đến $B$), và tia thẳng đứng $Bx'$ vuông góc với đường kính $AB$ hướng lên trên. Tính cảm ứng từ $B$ tại tâm $O$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-bent-wire-arc.svg',
              alt: 'Sơ đồ dây dẫn uốn gồm tia thẳng đi qua tâm, nửa vòng tròn tâm O bán kính R và tia thẳng tiếp tuyến',
              title: String.raw`Minh họa cấu hình dây uốn gồm tia thẳng và nửa vòng tròn (Ví dụ 5.2a)`,
              caption: String.raw`Cấu hình nguyên lý chồng chất cho dây uốn gồm tia thẳng xuyên tâm, nửa vòng tròn tâm $O$ bán kính $R$ và tia thẳng vuông góc đường kính tại đầu mút.`,
            },
            thinkingSteps: [
              String.raw`Đổi đơn vị: $R = 10\ \text{cm} = 0.1\ \text{m}$. Áp dụng nguyên lý chồng chất: $\vec{B}_O = \vec{B}_{xA} + \vec{B}_{AB} + \vec{B}_{Bx'}$.`,
              String.raw`Xét từng đoạn: (1) Tia $xA$ có đường kéo dài đi qua tâm $O \implies \vec{B}_{xA} = \vec{0}$; (2) Nửa vòng tròn $AB$ chạy cùng chiều kim đồng hồ $\implies \vec{B}_{AB}$ hướng vào ($\otimes$); (3) Tia $Bx'$ hướng lên trên và $O$ nằm bên trái tia, cách đầu mút $B$ đúng đoạn vuông góc $OB = R \implies \vec{B}_{Bx'}$ hướng ra ($\odot$).`,
              String.raw`Vì $\vec{B}_{AB}$ và $\vec{B}_{Bx'}$ ngược chiều nên $B_O = |B_{AB} - B_{Bx'}|$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính từng thành phần và tổng hợp tại tâm O',
                formula: String.raw`\begin{aligned}
\vec{B}_O &= \vec{B}_{xA} + \vec{B}_{AB} + \vec{B}_{Bx'} \quad (\vec{B}_{xA} = \vec{0},\; \vec{B}_{AB}: \otimes,\; \vec{B}_{Bx'}: \odot) \\
B_{AB} &= \frac{1}{2}\,\frac{\mu_0 I}{2R} = \frac{1}{2}\,\frac{4\pi \times 10^{-7} \times 10}{2 \times 0.1} = \pi \times 10^{-5} \approx 3.142 \times 10^{-5}\ \text{T} \\
B_{Bx'} &= \frac{1}{2}\,\frac{\mu_0 I}{2\pi R} = \frac{1}{2}\,\frac{4\pi \times 10^{-7} \times 10}{2\pi \times 0.1} = 1.0 \times 10^{-5}\ \text{T} \\
B_O &= |B_{AB} - B_{Bx'}| = (\pi - 1)\times 10^{-5} \approx 2.142 \times 10^{-5}\ \text{T} \approx 2.14 \times 10^{-5}\ \text{T}
\end{aligned}`,
                condition: String.raw`Do $B_{AB} > B_{Bx'}$, vectơ $\vec{B}_O$ có chiều hướng vào mặt phẳng trang giấy ($\otimes$).`,
              },
            ],
            pitfalls: [
              String.raw`Quên hệ số $\frac{1}{2}$ ở tia nửa vô hạn $Bx'$ (viết nhầm thành $\frac{\mu_0 I}{2\pi R} = 2 \times 10^{-5}\ \text{T}$ của dây dài vô hạn 2 phía!).`,
              String.raw`Cộng nhầm $B_{AB} + B_{Bx'}$ thay vì trừ — luôn kiểm tra kỹ chiều dòng $Bx'$ hướng lên trên hay hướng xuống dưới so với chiều vòng cung $AB$!`,
            ],
          },
          {
            id: 'phy00002-c3-ex3',
            title: 'Ví dụ 5.2b (Slide 22) — Dây uốn gồm tia xuyên tâm, cung 3/4 vòng tròn và tia nằm ngang',
            difficulty: 'medium',
            problem: String.raw`Một dây dẫn có dòng điện $I = 10\ \text{A}$ chạy qua được uốn gồm $3$ phần liên tiếp: tia thẳng $x'A$ nằm trên phương bán kính $OA$ (kéo dài đi qua tâm $O$), cung tròn $AB$ bằng $\frac{3}{4}$ đường tròn tâm $O$ bán kính $R = 10\ \text{cm}$ (góc trống $\angle AOB = 90^\circ$ đối xứng hai bên trục thẳng đứng qua $O$, dòng chạy chiều kim đồng hồ), và tia nằm ngang $Bx$ hướng sang phải. Tính cảm ứng từ $B$ tại tâm $O$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-bent-wire-arc.svg',
              alt: 'Minh họa phân tách dây dẫn uốn thành các đoạn tia thẳng và cung tròn tâm O bán kính R',
              title: String.raw`Sơ đồ phân tách thành phần cho dây uốn cung tròn & tia thẳng (Ví dụ 5.2b)`,
              caption: String.raw`Nguyên tắc tách mạch uốn thành từng đoạn tia thẳng và cung tròn bán kính $R$ để áp dụng nguyên lý chồng chất vectơ cảm ứng từ tại tâm $O$.`,
            },
            thinkingSteps: [
              String.raw`Xét chiều các thành phần tại $O$: tia $x'A$ hướng thẳng vào tâm $O \implies \vec{B}_{x'A} = \vec{0}$; cung $3/4$ vòng tròn $AB$ chạy chiều kim đồng hồ $\implies \vec{B}_{AB}$ hướng vào ($\otimes$); tia nằm ngang $Bx$ chạy sang phải và $O$ nằm **phía trên** đường thẳng $Bx \implies \vec{B}_{Bx}$ hướng ra ($\odot$). Suy ra $B_O = |B_{AB} - B_{Bx}|$.`,
              String.raw`Hạ $OH \perp Bx$ ($H$ nằm trên phần kéo dài về bên trái của tia $Bx$). Vì góc trống $\angle AOB = 90^\circ$ đối xứng qua trục thẳng đứng $OH$ nên $\angle BOH = 45^\circ$. Do đó khoảng cách vuông góc là $OH = R\cos 45^\circ = R\frac{\sqrt{2}}{2}$, và vì $H$ nằm **ngoài** tia $Bx$ nên dùng công thức $B_{Bx} = \frac{\mu_0 I}{4\pi\,OH}(1 - \sin 45^\circ)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Tính cảm ứng từ của cung 3/4 vòng tròn, tia ngang Bx và tổng hợp tại O',
                formula: String.raw`\begin{aligned}
B_{AB} &= \frac{3}{4}\,\frac{\mu_0 I}{2R} = \frac{3}{4}\,\frac{4\pi \times 10^{-7} \times 10}{2 \times 0.1} = \frac{3\pi}{2}\times 10^{-5} \approx 4.712 \times 10^{-5}\ \text{T} \\
OH &= R\cos 45^\circ = 0.1 \times \frac{\sqrt{2}}{2}\ \text{m} \\
B_{Bx} &= \frac{\mu_0 I}{4\pi\,OH}(1 - \sin 45^\circ) = \frac{4\pi \times 10^{-7} \times 10}{4\pi \times 0.1 \times \frac{\sqrt{2}}{2}}\left(1 - \frac{\sqrt{2}}{2}\right) \\
&= (\sqrt{2} - 1)\times 10^{-5} \approx 4.142 \times 10^{-6}\ \text{T} \\
B_O &= |B_{AB} - B_{Bx}| \approx (4.712 - 0.414)\times 10^{-5} \approx 4.298 \times 10^{-5}\ \text{T} \approx 4.30 \times 10^{-5}\ \text{T}
\end{aligned}`,
                condition: String.raw`Chiều $\vec{B}_O$ hướng vào mặt phẳng trang giấy ($\otimes$). *Lưu ý đối chiếu Slide 22:* trên slide làm tròn sớm $B_{AB} \approx 4.7 \times 10^{-5}\ \text{T}$ nên $4.7\times 10^{-5} - 4.14\times 10^{-6} = 4.286\times 10^{-5} \approx 4.29 \times 10^{-5}\ \text{T}$; khi giữ đủ chữ số trung gian, kết quả chính xác là $4.30 \times 10^{-5}\ \text{T}$.`,
              },
            ],
            pitfalls: [
              String.raw`Thay nhầm $OH = R$ thay vì $OH = R\cos 45^\circ$ (vì tia $Bx$ không tiếp tuyến tại $B$ mà nằm ngang tạo góc $45^\circ$ với bán kính $OB$).`,
              String.raw`Nhầm thứ tự lũy thừa khi trừ $4.712 \times 10^{-5}\ \text{T}$ với $4.142 \times 10^{-6}\ \text{T}$ (phải quy về cùng bậc $10^{-5}$ là $0.4142 \times 10^{-5}\ \text{T}$).`,
            ],
          },
          {
            id: 'phy00002-c3-ex4',
            title: 'Bài tập ôn 1 & 2 (Slide 48) — Cảm ứng từ tại tâm hình vuông & dây uốn 1/4 vòng tròn',
            difficulty: 'basic',
            problem: String.raw`**Bài 1:** Một dây dẫn mảnh được uốn thành hình vuông cạnh $a = 10\ \text{cm}$ đặt trong chân không, có dòng điện $I = 10\ \text{A}$ chạy qua. Tính độ lớn cảm ứng từ $B$ tại tâm hình vuông.

**Bài 2 (Hình 6.7):** Một dây dẫn rất dài đặt trong không khí, có dòng điện $I = 10\ \text{A}$ chạy qua, được uốn làm $3$ phần liên tiếp: tia thẳng đứng hướng xuống đi qua tâm $O$, cung $1/4$ vòng tròn tâm $O$ bán kính $R = 5\ \text{cm}$ (chiều kim đồng hồ), và tia nằm ngang hướng sang phải có đường kéo dài đi qua tâm $O$. Tính cảm ứng từ tại tâm $O$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-square-loop-center.svg',
              alt: 'Sơ đồ khung dây hình vuông cạnh a với 4 cạnh đối xứng cách tâm O đoạn a/2 và các góc nhìn 45 độ',
              title: String.raw`Hình học khung dây hình vuông cạnh $a$ xét tại tâm $O$`,
              caption: String.raw`Minh họa $4$ cạnh đối xứng của khung vuông cạnh $a$ cách tâm $O$ một khoảng $d = a/2$ và nhìn mỗi cạnh dưới các góc đối xứng $45^\circ$.`,
            },
            thinkingSteps: [
              String.raw`**Bài 1:** Hình vuông gồm $4$ đoạn dây thẳng dài $a$, tâm $O$ cách mỗi cạnh đoạn vuông góc $d = a/2 = 0.05\ \text{m}$ và nhìn mỗi cạnh với hai góc nửa $\alpha_1 = \alpha_2 = 45^\circ$. Theo quy tắc bàn tay phải, cả $4$ cạnh tạo tại $O$ các vectơ cảm ứng từ cùng chiều và bằng nhau $\implies B = 4 B_1$.`,
              String.raw`**Bài 2:** Đọc Hình 6.7 thấy cả tia thẳng đứng lẫn tia nằm ngang đều có đường thẳng kéo dài đi đúng qua tâm $O$ $\implies$ cảm ứng từ do hai tia thẳng gây ra tại $O$ đều bằng $0$! Toàn bộ cảm ứng từ tại $O$ chỉ do cung $1/4$ vòng tròn tạo ra.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Bài 1 — Tâm hình vuông cạnh a = 10 cm',
                formula: String.raw`\begin{aligned}
d &= \frac{a}{2} = 0.05\ \text{m}, \qquad \alpha_1 = \alpha_2 = 45^\circ \\
B &= 4 \cdot \frac{\mu_0 I}{4\pi d}(\sin 45^\circ + \sin 45^\circ) = \frac{2\sqrt{2}\,\mu_0 I}{\pi a} \\
&= \frac{2\sqrt{2} \times 4\pi \times 10^{-7} \times 10}{\pi \times 0.10} = 8\sqrt{2} \times 10^{-5} \approx 1.131 \times 10^{-4}\ \text{T}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Bài 2 (Hình 6.7) — Dây uốn cung 1/4 vòng tròn R = 5 cm',
                formula: String.raw`\begin{aligned}
\vec{B}_O &= \vec{B}_1 + \vec{B}_{\text{c}} + \vec{B}_2 \qquad (\vec{B}_1 = \vec{0},\; \vec{B}_2 = \vec{0}) \\
B_O &= \frac{1}{4}\,\frac{\mu_0 I}{2R} = \frac{1}{4}\,\frac{4\pi \times 10^{-7} \times 10}{2 \times 0.05} = \pi \times 10^{-5} \approx 3.142 \times 10^{-5}\ \text{T}
\end{aligned}`,
                condition: String.raw`Dòng điện chạy trên cung $1/4$ vòng tròn theo chiều kim đồng hồ $\implies \vec{B}_O$ hướng vào mặt phẳng trang giấy ($\otimes$).`,
              },
            ],
            pitfalls: [
              String.raw`Ở Bài 1, thay nhầm $d = a = 0.10\ \text{m}$ thay vì khoảng cách từ tâm đến cạnh $d = a/2 = 0.05\ \text{m}$ (sai đi hệ số $2$ lần).`,
              String.raw`Ở Bài 2, quên đổi $R = 5\ \text{cm} = 0.05\ \text{m}$ hoặc tính nhầm thêm đóng góp cho hai tia thẳng dù đường kéo dài của chúng đi qua tâm $O$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc hằng số từ chân không $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$ và đơn vị cảm ứng từ Tesla ($\text{T}$).`,
          String.raw`Thành thạo quy tắc bàn tay phải cho cả $6$ tình huống ở Slide 9 ($\odot$, $\otimes$, $\uparrow$, $\downarrow$, và $\vec{B} = \vec{0}$ trên đường kéo dài của dây thẳng).`,
          String.raw`Phân biệt chính xác $B = \frac{\mu_0 I}{2\pi d}$ (dây thẳng dài vô hạn), $\frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$ (đoạn thẳng), và $\frac{\mu_0 I}{4\pi d}(1 \pm \sin\alpha)$ (tia nửa vô hạn).`,
          String.raw`Thuộc công thức $B$ trên trục và tại tâm vòng dây tròn ($B_O = \frac{\mu_0 I}{2R}$) cùng công thức cung tròn góc $\alpha^\circ$.`,
          String.raw`Luôn đổi toàn bộ kích thước từ $\text{cm}, \text{mm}$ sang $\text{m}$ trước khi thay số và kiểm tra chiều cộng/trừ vectơ.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c3-fc1',
            question: String.raw`Viết công thức Định luật Ampère dạng vectơ cho từ lực $d\vec{F}$ do phần tử $I_1 d\vec{s}_1$ tác dụng lên $I_2 d\vec{s}_2$ và nêu giá trị hằng số từ $\mu_0$.`,
            answer: String.raw`$d\vec{F} = \frac{\mu_0}{4\pi}\frac{I_2 d\vec{s}_2 \times (I_1 d\vec{s}_1 \times \vec{r})}{r^3}$, độ lớn $|d\vec{F}| = \frac{\mu_0}{4\pi}\frac{I_1 ds_1\sin\theta_1 \cdot I_2 ds_2\sin\theta_2}{r^2}$, với $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$.`,
            tag: 'Định luật Ampère',
          },
          {
            id: 'phy00002-c3-fc2',
            question: String.raw`Viết Định luật Biot–Savart dạng vectơ và dạng độ lớn cho vectơ cảm ứng từ $d\vec{B}$ do phần tử dòng điện $I d\vec{s}$ gây ra tại điểm $P$.`,
            answer: String.raw`$d\vec{B} = \frac{\mu_0}{4\pi}\frac{I d\vec{s} \times \vec{r}}{r^3}$ và $|d\vec{B}| = \frac{\mu_0}{4\pi}\frac{I ds\sin\theta}{r^2}$ (đơn vị: Tesla, $\text{T}$). Chiều xác định theo quy tắc bàn tay phải.`,
            tag: 'Biot–Savart',
          },
          {
            id: 'phy00002-c3-fc3',
            question: String.raw`Cảm ứng từ tại một điểm nằm trên đường kéo dài của một đoạn dây dẫn thẳng mang dòng điện $I$ bằng bao nhiêu? Vì sao?`,
            answer: String.raw`Bằng $0$ ($\vec{B} = \vec{0}$), vì với mọi phần tử dòng điện trên đoạn dây, góc $\theta = \angle(I d\vec{s}, \vec{r})$ bằng $0^\circ$ hoặc $180^\circ \implies \sin\theta = 0 \implies d\vec{B} = \vec{0}$.`,
            tag: 'Cực kỳ hay thi',
          },
          {
            id: 'phy00002-c3-fc4',
            question: String.raw`So sánh công thức $B$ của dây thẳng dài vô hạn với tia dây nửa vô hạn tại điểm nằm trên đường vuông góc ở đầu mút cách dây đoạn $d$.`,
            answer: String.raw`Dây thẳng dài vô hạn: $B = \frac{\mu_0 I}{2\pi d}$. Tia dây nửa vô hạn tại đầu mút ($AM \perp xA$): chỉ bằng một nửa, $B = \frac{1}{2}\frac{\mu_0 I}{2\pi d} = \frac{\mu_0 I}{4\pi d}$.`,
            tag: 'Dòng điện thẳng',
          },
          {
            id: 'phy00002-c3-fc5',
            question: String.raw`Viết công thức cảm ứng từ tại điểm $M$ nằm trên trục vòng dây tròn bán kính $R$ cách tâm đoạn $x$, và suy ra giá trị tại tâm $O$.`,
            answer: String.raw`Trên trục: $B = \frac{\mu_0 I}{2R}\left[1 + \frac{x^2}{R^2}\right]^{-3/2} = \frac{\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}$. Tại tâm $O$ ($x = 0$): $B_O = \frac{\mu_0 I}{2R}$.`,
            tag: 'Dòng điện tròn',
          },
          {
            id: 'phy00002-c3-fc6',
            question: String.raw`Một cung tròn bán kính $R$ có góc ở tâm $\alpha^\circ$ mang dòng điện $I$ gây ra cảm ứng từ tại tâm $O$ có độ lớn bao nhiêu?`,
            answer: String.raw`$B = \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}$. Ví dụ: nửa vòng tròn ($180^\circ$) lấy $\frac{1}{2}$, cung $120^\circ$ lấy $\frac{1}{3}$, cung $90^\circ$ lấy $\frac{1}{4}$ của $\frac{\mu_0 I}{2R}$.`,
            tag: 'Cung tròn',
          },
        ],
      },

      // =====================================================================
      // TOPIC 3.2 — Đường sức từ, Từ thông & Định lý Gauss cho từ trường
      // (Slides 23–27, 48)
      // =====================================================================
      {
        id: 'PHY00002-c3-t2',
        title: 'Đường cảm ứng từ, Từ thông & Định lý Gauss cho từ trường',
        summary:
          'Đường cảm ứng từ (đường sức từ trường) và quy ước mật độ đường sức |B| = dN/dS, định nghĩa từ thông φm (Weber), dấu của từ thông theo góc α giữa B và pháp tuyến n, tính từ thông qua khung dây trong từ trường đều và không đều, Định lý Gauss cho từ trường (dạng tích phân & dạng vi phân) và so sánh với điện trường.',
        keywords: [
          'đường cảm ứng từ',
          'đường sức từ',
          'từ thông',
          'Weber',
          'pháp tuyến',
          'từ trường đều',
          'từ trường không đều',
          'định lý Gauss cho từ trường',
          'mặt kín',
          'đơn cực từ',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Đường cảm ứng từ (đường sức từ trường) (Slide 23)',
            items: [
              String.raw`**Định nghĩa:** Đường cảm ứng từ là đường cong được vẽ trong từ trường sao cho tiếp tuyến tại mọi điểm trùng với phương của vectơ $\vec{B}$, còn chiều đường sức là chiều của $\vec{B}$.`,
              String.raw`**Quy ước mật độ đường sức:** Độ lớn cảm ứng từ bằng số đường cảm ứng từ đi qua một đơn vị diện tích đặt vuông góc với đường sức: $|\vec{B}| = \dfrac{dN}{dS}$.`,
              String.raw`**Đặc điểm hình học:** Các đường cảm ứng từ luôn là những **đường cong khép kín** (quanh dây thẳng là các đường tròn đồng tâm; quanh vòng dây tròn hay nam châm là các đường cong kín không có điểm đầu, không có điểm cuối).`,
            ],
          },
          {
            type: 'formula',
            title: String.raw`Định nghĩa Từ thông $\phi_m$ và trường hợp từ trường đều (Slides 24–25)`,
            formula: String.raw`\begin{aligned}
d\phi_m &= \vec{B}\cdot d\vec{S} = B\,dS\cos\alpha \qquad \left(d\vec{S} = \vec{n}\,dS\right) \\
\phi_m &= \int_{(S)} \vec{B}\cdot d\vec{S} = \int_{(S)} B\,dS\cos\alpha \\
\phi_m &= B S \cos\alpha \quad (N = 1), \qquad \phi_m = N B S \cos\alpha
\end{aligned}`,
            condition: String.raw`Hai công thức ở dòng cuối áp dụng khi từ trường **đều** gửi qua mặt phẳng diện tích $S$ ($1$ vòng hoặc khung dây gồm $N$ vòng). Đơn vị chuẩn SI của từ thông là $\text{T}\cdot\text{m}^2$ hay **Weber ($\text{Wb}$)**, với $\alpha = \angle(\vec{B}, \vec{n})$ là góc hợp bởi vectơ cảm ứng từ $\vec{B}$ và **pháp vectơ đơn vị $\vec{n}$** của mặt $(S)$. Từ thông là đại lượng **đại số**: $\alpha < 90^\circ \implies \phi_m > 0$; $\alpha > 90^\circ \implies \phi_m < 0$; $\alpha = 90^\circ \implies \phi_m = 0$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-flux-uniform-nonuniform.svg',
            alt: 'Hai bảng minh họa từ thông trong từ trường đều qua khung nghiêng với pháp tuyến n và từ thông không đều của dòng thẳng dài qua khung chữ nhật đồng phẳng',
            title: String.raw`Hình 3.4 — Từ thông trong từ trường đều và từ trường không đều của dòng thẳng dài`,
            caption: String.raw`(a) Khung phẳng trong từ trường đều: góc trong công thức $\cos$ luôn lấy giữa $\vec{B}$ và pháp tuyến $\vec{n}$. (b) Khung chữ nhật cạnh dây thẳng dài: chia dải vi phân song song dây để tích phân theo khoảng cách $r$.`,
          },
          {
            type: 'formula',
            title: 'Định lý Gauss cho từ trường — Dạng tích phân & Dạng vi phân (Slide 27)',
            formula: String.raw`\phi_m = \oint_{(S)} \vec{B}\cdot d\vec{S} = 0, \qquad \nabla \cdot \vec{B} = 0`,
            condition: String.raw`Từ thông toàn phần gửi qua **mọi mặt kín $(S)$ bất kỳ** trong từ trường luôn bằng $0$ (kể cả khi mặt kín bao quanh một cực Bắc hoặc Nam của thanh nam châm). *Ghi chú ký hiệu:* trên Slide 27 gốc viết gọn dạng vi phân là $\nabla\vec{B} = 0$ (ký hiệu chuẩn giải tích vectơ là toán tử divergence $\nabla\cdot\vec{B} = 0$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-flux-prism-box.svg',
            alt: 'Hình hộp chữ nhật đặt trong từ trường đều B với các vectơ pháp tuyến hướng ra ngoài ở từng mặt minh họa định lý Gauss cho từ trường',
            title: String.raw`Hình 3.5 — Minh họa Định lý Gauss cho từ trường qua mặt kín hình hộp`,
            caption: String.raw`Với mọi mặt kín (như hình hộp chữ nhật trong từ trường $\vec{B}$), số đường cảm ứng từ đi vào mặt kín luôn bằng số đường đi ra nên tổng từ thông $\sum \phi_i = \oint_{(S)} \vec{B}\cdot d\vec{S} = 0$.`,
          },
          {
            type: 'table',
            title: 'So sánh Định lý Gauss cho Điện trường vs Từ trường (Slide 27)',
            headers: [
              'Tiêu chí so sánh',
              String.raw`Tĩnh điện trường $\vec{E}$`,
              String.raw`Từ trường $\vec{B}$`,
            ],
            rows: [
              [
                String.raw`Thông lượng qua mặt kín $(S)$`,
                String.raw`$\Phi_e = \oint_{(S)} \vec{E}\cdot d\vec{S} = \frac{\sum q_{\text{in}}}{\varepsilon_0}$ (khác $0$ khi bao quanh điện tích)`,
                String.raw`$\phi_m = \oint_{(S)} \vec{B}\cdot d\vec{S} = 0$ (luôn bằng $0$ với mọi mặt kín)`,
              ],
              [
                'Dạng vi phân (Maxwell)',
                String.raw`$\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0}$`,
                String.raw`$\nabla \cdot \vec{B} = 0$`,
              ],
              [
                'Cấu trúc đường sức',
                String.raw`Đường sức hở: xuất phát từ điện tích dương ($+$), kết thúc ở điện tích âm ($-$).`,
                'Đường sức luôn khép kín: số đường đi vào mặt kín luôn bằng số đường đi ra.',
              ],
              [
                'Bản chất nguồn trường',
                String.raw`Tồn tại điện tích điểm cô lập ($+q$, $-q$).`,
                String.raw`Không tồn tại từ tích cô lập (đơn cực từ); hai cực $N$–$S$ luôn đi thành cặp.`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao cắt đôi nam châm vẫn không thể cô lập cực Bắc hay cực Nam?',
              content: String.raw`Mọi đường sức từ đi ra khỏi cực Bắc ($N$) bên ngoài nam châm đều chạy vòng về cực Nam ($S$) rồi **chạy tiếp xuyên qua bên trong thân nam châm từ $S$ trở lại $N$** để khép kín vòng! Do đó, dù bạn vẽ một mặt kín $(S)$ ôm trọn đầu cực Nam $S$ như trên Slide 27, số đường sức đâm từ ngoài vào cực $S$ bằng chính xác số đường sức đi từ thân nam châm thoát ra khỏi mặt kín $\implies \oint_{(S)} \vec{B}\cdot d\vec{S} = 0$ tuyệt đối!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Bẫy kinh điển: góc với PHÁP TUYẾN $\vec{n}$ vs góc với MẶT PHẲNG khung`,
              content: String.raw`Trong công thức $\phi_m = N B S \cos\alpha$, góc $\alpha$ **LUÔN** là góc giữa $\vec{B}$ và **vectơ pháp tuyến $\vec{n}$** (vuông góc với mặt khung):
- $\vec{B}$ **vuông góc mặt phẳng khung** $\implies \vec{B} \parallel \vec{n} \implies \alpha = 0^\circ \implies \cos 0^\circ = 1$ (từ thông cực đại!).
- $\vec{B}$ **song song mặt phẳng khung** $\implies \vec{B} \perp \vec{n} \implies \alpha = 90^\circ \implies \cos 90^\circ = 0$ (không có đường sức nào xuyên qua mặt khung!).
- Nếu đề cho $\vec{B}$ hợp với **mặt phẳng khung** góc $\beta$ (ví dụ $30^\circ$) thì $\alpha = 90^\circ - \beta$ ($= 60^\circ$), nên $\cos\alpha = \sin\beta$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Thiết lập tích phân từ thông của dòng thẳng dài vô hạn qua khung chữ nhật đồng phẳng (Slide 26)',
              formula: String.raw`\begin{aligned}
B(x) &= \frac{\mu_0 I}{2\pi x}, \qquad dS = b\,dx, \qquad \cos\alpha = 1 \\
d\phi_m &= B(x)\,dS = \frac{\mu_0 I}{2\pi x}\,b\,dx \\
\phi_m &= \int_{d}^{d+a} \frac{\mu_0 I}{2\pi x}\,b\,dx = \frac{\mu_0 I b}{2\pi}\int_{d}^{d+a}\frac{dx}{x} = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d + a}{d}\right)
\end{aligned}`,
              condition: String.raw`Do $\vec{B}$ vuông góc với mặt phẳng khung nên $\alpha = 0^\circ$ ($\cos\alpha = 1$). Dải vi phân có bề rộng $dx$ (theo phương vuông góc với dây dẫn) và chiều dài $b$ (song song với dây dẫn), tại đó mọi điểm đều cách dây một khoảng không đổi $x$ nên $B(x)$ đều dọc theo cả dải.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho từ trường đều $B$, khung dây $N$ vòng diện tích $S$ và góc nghiêng của $\vec{B}$ so với pháp tuyến hoặc mặt phẳng khung`,
              method: String.raw`Quy góc về góc $\alpha = \angle(\vec{B}, \vec{n})$, đổi $S$ từ $\text{cm}^2$ sang $\text{m}^2$ ($1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$) rồi áp dụng ngay $\phi_m = N B S \cos\alpha$.`,
              note: String.raw`Cẩn thận dấu âm khi $\alpha > 90^\circ$ (như Ví dụ 5.3b: $\cos 120^\circ = -0.5$).`,
            },
            {
              signal: String.raw`Đề cho khung chữ nhật đồng phẳng với một dây dẫn thẳng dài vô hạn mang dòng $I$ và yêu cầu tính từ thông qua khung`,
              method: String.raw`KHÔNG được lấy $B$ tại tâm khung nhân diện tích $S$ (vì $B \propto 1/x$ không đều!). Phải chia khung thành các dải hẹp $dS = b\,dx$ song song dây dẫn rồi tích phân $\phi_m = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d+a}{d}\right)$.`,
              note: String.raw`Cạnh $b$ là cạnh **song song** dây dẫn, cạnh $a$ là cạnh **vuông góc** dây dẫn (chạy từ $d$ đến $d + a$).`,
            },
            {
              signal: String.raw`Đề hỏi từ thông qua một mặt kín (mặt cầu, mặt lập phương, hình trụ kín) bao quanh dòng điện hoặc cực nam châm`,
              method: String.raw`Áp dụng ngay Định lý Gauss cho từ trường $\oint_{(S)} \vec{B}\cdot d\vec{S} = 0$ — không cần tính tích phân!`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c3-ex5',
            title: 'Ví dụ 5.3 (Slide 25) — Từ thông qua khung chữ nhật 200 vòng trong từ trường đều',
            difficulty: 'basic',
            problem: String.raw`Một khung dây hình chữ nhật có chiều rộng $a = 10\ \text{cm}$, chiều dài $b = 20\ \text{cm}$, gồm $N = 200$ vòng dây, được đặt trong từ trường đều có cảm ứng từ $B = 0.2\ \text{T}$. Tính từ thông gửi qua khung dây trong các trường hợp:
a) Cảm ứng từ $\vec{B}$ vuông góc với mặt phẳng khung dây.
b) Cảm ứng từ $\vec{B}$ hợp với pháp vectơ mặt phẳng khung một góc $120^\circ$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-flux-uniform-nonuniform.svg',
              alt: 'Sơ đồ khung dây phẳng đặt trong từ trường đều B với vectơ pháp tuyến n tạo góc nghiêng so với B',
              title: String.raw`Mô hình hình học từ thông qua khung phẳng trong từ trường đều (Ví dụ 5.3)`,
              caption: String.raw`Xem bảng (a): góc trong biểu thức từ thông $\phi_m = N B S \cos\alpha$ là góc hợp bởi vectơ cảm ứng từ $\vec{B}$ và pháp vectơ đơn vị $\vec{n}$ của mặt phẳng khung.`,
            },
            thinkingSteps: [
              String.raw`Đổi đơn vị kích thước về mét: $a = 0.1\ \text{m}$, $b = 0.2\ \text{m} \implies S = ab = 0.02\ \text{m}^2$.`,
              String.raw`Xác định đúng góc $\alpha = \angle(\vec{B}, \vec{n})$ cho từng câu: câu (a) $\vec{B} \perp$ mặt phẳng khung $\implies \vec{B} \parallel \vec{n} \implies \alpha = 0^\circ$ (chọn chiều dương $\vec{n}$ cùng chiều $\vec{B}$); câu (b) đề cho trực tiếp $\alpha = 120^\circ \implies \cos 120^\circ = -0.5 < 0$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Cảm ứng từ B vuông góc mặt phẳng khung (α = 0°)',
                formula: String.raw`\phi_m = N B S \cos 0^\circ = 200 \times 0.2 \times (0.1 \times 0.2) \times 1 = 0.8\ \text{Wb}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Cảm ứng từ B hợp với pháp vectơ góc 120°',
                formula: String.raw`\phi_m = N B S \cos 120^\circ = 200 \times 0.2 \times (0.1 \times 0.2) \times (-0.5) = -0.4\ \text{Wb}`,
                condition: String.raw`Từ thông mang dấu âm ($\phi_m < 0$) vì góc $\alpha = 120^\circ > 90^\circ$ (đường sức đâm ngược chiều pháp tuyến dương $\vec{n}$).`,
              },
            ],
            pitfalls: [
              String.raw`Quên nhân số vòng dây $N = 200$ (mất đúng hệ số $200$ lần!).`,
              String.raw`Thay nhầm $\alpha = 90^\circ$ cho câu (a) vì đọc thấy chữ "vuông góc với mặt phẳng khung dây" — nhớ rằng vuông góc với mặt phẳng chính là song song với pháp tuyến ($\alpha = 0^\circ$)!`,
            ],
          },
          {
            id: 'phy00002-c3-ex6',
            title: 'Ví dụ 5.4 & Bài tập ôn 3 (Slides 26, 48) — Từ thông không đều của dòng thẳng dài qua khung chữ nhật',
            difficulty: 'medium',
            problem: String.raw`**Ví dụ 5.4 (Slide 26):** Một khung dây hình chữ nhật có chiều rộng $a = 10\ \text{cm}$, chiều dài $b = 20\ \text{cm}$ đặt đồng phẳng với một dòng điện thẳng dài vô hạn cường độ $I = 10\ \text{A}$ (cạnh dài $b$ song song với dây dẫn). Cạnh gần của khung cách dòng điện đoạn $d = 10\ \text{cm}$. Tính từ thông gửi qua khung.

**Mở rộng (Bài tập ôn 3 — Slide 48, Hình 7.7):** Viết biểu thức từ thông gửi qua khung theo khoảng cách $x$ bất kỳ từ dây dẫn đến cạnh gần của khung.`,
            problemFigure: {
              src: '/figures/phy00002/c3-flux-uniform-nonuniform.svg',
              alt: 'Sơ đồ khung dây chữ nhật đặt đồng phẳng cạnh dây dẫn thẳng dài vô hạn mang dòng I cùng dải diện tích vi phân song song dây',
              title: String.raw`Cấu hình khung chữ nhật đặt đồng phẳng gần dòng thẳng dài (Ví dụ 5.4)`,
              caption: String.raw`Xem bảng (b): chia diện tích khung thành các dải hẹp song song với dây thẳng dài để xét từ trường biến thiên theo khoảng cách $r$ từ cạnh gần đến cạnh xa.`,
            },
            thinkingSteps: [
              String.raw`Từ trường do dòng thẳng dài tạo ra là $B(x) = \frac{\mu_0 I}{2\pi x}$ vuông góc với mặt phẳng khung ($\otimes$ ở bên phải dây hay $\odot$ ở bên trái dây, tùy phía đặt khung; chọn pháp tuyến $\vec{n}$ cùng chiều $\vec{B}$ để $\phi_m > 0$).`,
              String.raw`Vì $B(x)$ giảm theo khoảng cách $x$ đến dây dẫn, chia khung thành các dải hình chữ nhật song song dây rộng $dx$, dài $b$, diện tích $dS = b\,dx$, rồi tích phân từ cận gần $d$ đến cận xa $d + a$.`,
              String.raw`Hoàn tất bước thay số mà Slide 26 ghi *"SV tự thay số"*: đổi $a = 0.1\ \text{m}, b = 0.2\ \text{m}, d = 0.1\ \text{m}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Thiết lập công thức tích phân & Thay số Ví dụ 5.4',
                formula: String.raw`\begin{aligned}
d\phi_m &= B\,dS = \frac{\mu_0 I}{2\pi x}\,b\,dx \\
\phi_m &= \int_{d}^{d+a} \frac{\mu_0 I}{2\pi x}\,b\,dx = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d + a}{d}\right) \\
&= \frac{4\pi \times 10^{-7} \times 10 \times 0.2}{2\pi}\ln\left(\frac{0.1 + 0.1}{0.1}\right) \\
&= 4 \times 10^{-7}\ln 2 \approx 2.773 \times 10^{-7}\ \text{Wb}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Biểu thức theo khoảng cách x cho Bài tập ôn 3 (Hình 7.7)',
                formula: String.raw`\phi_m(x) = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{x + a}{x}\right) = 4 \times 10^{-7}\ln\left(\frac{x + 0.1}{x}\right)\ \text{Wb}`,
                condition: String.raw`Với khoảng cách $x > 0$ tính theo đơn vị mét ($\text{m}$). Kiểm tra: khi $x = d = 0.1\ \text{m}$, biểu thức trả về đúng $4\times 10^{-7}\ln 2 \approx 2.773 \times 10^{-7}\ \text{Wb}$.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm vai trò hai cạnh $a$ và $b$: cạnh đứng ngoài dấu $\ln$ là cạnh **song song** dây dẫn ($b$), còn cạnh nằm trong phân số $\frac{d+a}{d}$ là cạnh **vuông góc** dây dẫn ($a$).`,
              String.raw`Bấm nhầm $\log_{10}$ thay vì logarit tự nhiên $\ln$ trên máy tính cầm tay ($\log_{10}(2) \approx 0.301$ lệch hoàn toàn so với $\ln 2 \approx 0.6931$!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Hiểu ý nghĩa vật lý của quy ước mật độ đường sức $|\vec{B}| = dN/dS$ và tính chất khép kín của đường sức từ.`,
          String.raw`Phân biệt rạch ròi góc $\alpha = \angle(\vec{B}, \vec{n})$ (góc với pháp tuyến) với góc giữa $\vec{B}$ và mặt phẳng khung dây.`,
          String.raw`Thuộc đơn vị từ thông $1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$ và xét đúng dấu đại số của $\phi_m$ khi $\alpha \lessgtr 90^\circ$.`,
          String.raw`Thành thạo bài toán tích phân từ thông không đều $\phi_m = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d+a}{d}\right)$.`,
          String.raw`Nắm vững Định lý Gauss cho từ trường $\oint_{(S)} \vec{B}\cdot d\vec{S} = 0$, $\nabla\cdot\vec{B} = 0$ và ý nghĩa không tồn tại đơn cực từ.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c3-fc7',
            question: String.raw`Viết định nghĩa từ thông gửi qua mặt diện tích $(S)$ bất kỳ và nêu đơn vị chuẩn SI.`,
            answer: String.raw`$d\phi_m = \vec{B}\cdot d\vec{S} = B\,dS\cos\alpha$ (với $d\vec{S} = \vec{n}\,dS$) và $\phi_m = \int_{(S)}\vec{B}\cdot d\vec{S}$. Đơn vị: $\text{T}\cdot\text{m}^2$ hay Weber ($\text{Wb}$).`,
            tag: 'Từ thông',
          },
          {
            id: 'phy00002-c3-fc8',
            question: String.raw`Từ thông $\phi_m$ mang dấu dương, âm hay bằng $0$ ứng với các khoảng giá trị nào của góc $\alpha = \angle(\vec{B}, \vec{n})$?`,
            answer: String.raw`$\alpha < 90^\circ \implies \phi_m > 0$; $\alpha > 90^\circ \implies \phi_m < 0$; $\alpha = 90^\circ$ ($\vec{B}$ song song mặt phẳng) $\implies \phi_m = 0$.`,
            tag: 'Dấu từ thông',
          },
          {
            id: 'phy00002-c3-fc9',
            question: String.raw`Nếu $\vec{B}$ hợp với **mặt phẳng** khung dây $N$ vòng diện tích $S$ một góc $30^\circ$, công thức tính từ thông $\phi_m$ là gì?`,
            answer: String.raw`Góc với pháp tuyến là $\alpha = 90^\circ - 30^\circ = 60^\circ \implies \phi_m = N B S \cos 60^\circ = N B S \sin 30^\circ = \frac{1}{2} N B S$.`,
            tag: 'Bẫy góc',
          },
          {
            id: 'phy00002-c3-fc10',
            question: String.raw`Phát biểu Định lý Gauss cho từ trường ở cả dạng tích phân lẫn dạng vi phân và nêu ý nghĩa vật lý.`,
            answer: String.raw`Dạng tích phân: $\oint_{(S)} \vec{B}\cdot d\vec{S} = 0$; dạng vi phân: $\nabla\cdot\vec{B} = 0$. Ý nghĩa: đường sức từ luôn khép kín và trong tự nhiên không tồn tại từ tích cô lập (đơn cực từ).`,
            tag: 'Định lý Gauss',
          },
          {
            id: 'phy00002-c3-fc11',
            question: String.raw`Viết công thức từ thông do dây dẫn thẳng dài vô hạn mang dòng $I$ gửi qua khung chữ nhật đồng phẳng có cạnh song song dây dài $b$, cạnh vuông góc dây rộng $a$, cạnh gần cách dây đoạn $d$.`,
            answer: String.raw`$\phi_m = \int_d^{d+a} \frac{\mu_0 I}{2\pi x}\,b\,dx = \frac{\mu_0 I b}{2\pi}\ln\left(\frac{d + a}{d}\right)$.`,
            tag: 'Tích phân từ thông',
          },
        ],
      },

      // =====================================================================
      // TOPIC 3.3 — Lưu số của vectơ cảm ứng từ, Định lý dòng điện toàn phần
      // (Định lý Ampère) & Ứng dụng Toroid, Solenoid (Slides 28–35)
      // =====================================================================
      {
        id: 'PHY00002-c3-t3',
        title: 'Lưu số của vectơ cảm ứng từ, Định lý Ampère & Ống Toroid – Solenoid',
        summary:
          'Định nghĩa lưu số L của vectơ cảm ứng từ B (đơn vị T·m), Định lý dòng điện toàn phần (Định lý Ampère) với quy tắc dấu đại số của dòng điện xuyên qua đường cong kín (c), các trường hợp bao quanh 1 vòng, 2 vòng hay nằm ngoài, cùng 2 ứng dụng kinh điển tính cảm ứng từ trong ống hình xuyến (Toroid) và ống Solenoid dài vô hạn.',
        keywords: [
          'lưu số',
          'định lý dòng điện toàn phần',
          'định lý Ampère',
          'đường cong kín',
          'tổng đại số dòng điện',
          'ống hình xuyến',
          'toroid',
          'ống solenoid',
          'mật độ vòng dây',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Lưu số của vectơ cảm ứng từ & Định lý dòng điện toàn phần (Slides 28–30)',
            formula: String.raw`\begin{aligned}
L &= \oint_{(c)} \vec{B}\cdot d\vec{s} \\
L &= \oint_{(c)} \vec{B}\cdot d\vec{s} = \mu_0 \sum_{i=1}^{n} I_i
\end{aligned}`,
            condition: String.raw`Đơn vị của lưu số $L$ là $\text{T}\cdot\text{m}$. **Phát biểu Định lý dòng điện toàn phần (Định lý Ampère):** Lưu số của vectơ cảm ứng từ trên một đường cong kín $(c)$ bất kỳ bằng $\mu_0$ nhân với **tổng đại số** các cường độ dòng điện xuyên qua diện tích giới hạn bởi $(c)$. **Quy ước dấu:** $I_i > 0$ nếu chiều $I_i$ liên hệ với chiều đi dọc $(c)$ theo quy tắc bàn tay phải (nắm bàn tay phải theo chiều mũi tên trên $(c)$, ngón cái chỉ chiều dương); $I_i < 0$ nếu ngược lại.`,
          },
          {
            type: 'bullets',
            title: 'Các trường hợp cơ bản của Định lý Ampère (Slides 28–29)',
            items: [
              String.raw`**Dòng điện $I$ được bao quanh $1$ lần bởi đường cong kín $(c)$** (thuận chiều quy tắc bàn tay phải): $L = \mu_0 I$.`,
              String.raw`**Dòng điện $I$ bị bao quanh $2$ vòng liên tiếp cùng chiều** (đường cong $(c)$ quấn $2$ vòng quanh $I$, Slide 29): $L = 2\mu_0 I$.`,
              String.raw`**Dòng điện $I$ nằm bên ngoài đường cong kín $(c)$:** không xuyên qua mặt giới hạn bởi $(c) \implies L = 0$ (dù tại từng điểm trên $(c)$, $\vec{B}$ do dòng đó tạo ra khác $\vec{0}$!).`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-ampere-circulation.svg',
            alt: 'Đường cong kín định hướng ngược chiều kim đồng hồ bao quanh các dòng điện đi ra và đi vào mặt phẳng cùng dòng nằm bên ngoài minh họa Định lý Ampère',
            title: String.raw`Hình 3.6 — Minh họa Định lý Ampère về lưu số và quy tắc dấu dòng điện`,
            caption: String.raw`Chỉ các dòng điện xuyên qua diện tích giới hạn bởi đường cong kín $(c)$ mới đóng góp vào lưu số $L = \mu_0 \sum I_i$; dấu $(+)$ hay $(-)$ xác định theo quy tắc bàn tay phải gắn với chiều duyệt trên $(c)$.`,
          },
          {
            type: 'formula',
            title: 'Cảm ứng từ trong ống hình xuyến (Toroid) & ống Solenoid dài vô hạn (Slides 32–33)',
            formula: String.raw`\begin{aligned}
B_{\text{tor}} &= \frac{\mu_0 N I}{2\pi r} = n \mu_0 I, \qquad n = \frac{N}{2\pi r} \\
B_{\text{sol}} &= \mu_0 \frac{N}{\ell} I = \mu_0 n I, \qquad n = \frac{N}{\ell}
\end{aligned}`,
            condition: String.raw`Dòng trên: **ống hình xuyến (Toroid)** tại bán kính $r$ nằm trong lòng ống; dòng dưới: **ống Solenoid dài vô hạn** chiều dài $\ell$. Trong đó $N$ là tổng số vòng dây, $n$ là **mật độ vòng dây trên một đơn vị chiều dài** ($\text{m}^{-1}$). Trong lòng ống solenoid dài vô hạn, từ trường là **đều** dọc theo trục ống (và gần như bằng $0$ ở bên ngoài); trong lòng ống hình xuyến, $B$ tỉ lệ nghịch với bán kính $r$ và bằng $0$ ở bên ngoài ống.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-solenoid-toroid.svg',
            alt: 'Mặt cắt ống Solenoid dài với vòng Ampère chữ nhật và mặt cắt ống hình xuyến Toroid với vòng Ampère đồng tâm bán kính r',
            title: String.raw`Hình 3.7 — Vòng Ampère và phân bố từ trường trong ống Solenoid & ống hình xuyến Toroid`,
            caption: String.raw`(a) Vòng Ampère chữ nhật chứng minh từ trường đều $B = \mu_0 n I$ trong lòng solenoid dài. (b) Vòng Ampère tròn bán kính $r$ trong lòng toroid cho $B = \frac{\mu_0 N I}{2\pi r}$.`,
          },
          {
            type: 'table',
            title: 'Khi nào dùng Định luật Biot–Savart vs Định lý Ampère?',
            headers: ['Phương pháp', 'Điều kiện áp dụng tốt nhất', 'Các bài toán điển hình'],
            rows: [
              [
                'Định luật Biot–Savart',
                'Dòng điện hữu hạn, gấp khúc, không đủ đối xứng đường cong kín',
                String.raw`Đoạn dây thẳng $AB$, tia nửa vô hạn, tâm và trục vòng tròn, cung tròn, khung đa giác.`,
              ],
              [
                'Định lý Ampère (Lưu số)',
                String.raw`Hệ có tính đối xứng cao cho phép chọn $(c)$ sao cho $\vec{B} \parallel d\vec{s}$ với $B = \text{const}$ hoặc $\vec{B} \perp d\vec{s}$`,
                String.raw`Dây thẳng dài vô hạn, ống hình xuyến (Toroid), ống Solenoid dài vô hạn, bài tính lưu số $L$ trực tiếp.`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Định lý Ampère là "người anh em song sinh" của Định lý Gauss trong từ học',
              content: String.raw`Nếu Định lý Gauss cho điện trường dùng **mặt kín $(S)$** đếm tổng điện tích bên trong ($Q_{\text{in}}$) thì Định lý Ampère dùng **đường cong kín $(c)$** đếm tổng dòng điện xuyên qua ($\sum I_i$). Mọi dòng điện nằm **ngoài $(c)$** giống hệt điện tích ngoài mặt Gauss: chúng vẫn gây ra từ trường tại từng điểm trên $(c)$, nhưng phần tích phân đi thuận chiều $\vec{B}$ và phần đi ngược chiều $\vec{B}$ triệt tiêu nhau hoàn toàn nên tổng đóng góp vào lưu số $L$ bằng đúng $0$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Mẹo kiểm tra nhanh chiều dương của $I_i$ trong bài tính lưu số`,
              content: String.raw`Đặt $4$ ngón tay bàn tay phải uốn theo chiều mũi tên đánh dấu trên đường cong kín $(c)$:
- Nếu $(c)$ vẽ **ngược chiều kim đồng hồ** $\implies$ ngón cái hướng **ra ngoài trang giấy ($\odot$)** $\implies$ dòng $\odot$ mang dấu **$(+)$**, dòng $\otimes$ mang dấu **$(-)$**.
- Nếu $(c)$ vẽ **cùng chiều kim đồng hồ** $\implies$ ngón cái hướng **vào trong trang giấy ($\otimes$)** $\implies$ dòng $\otimes$ mang dấu **$(+)$**, dòng $\odot$ mang dấu **$(-)$**.
Luôn gạch bỏ ngay các dòng nằm **ngoài** đường cong $(c)$ trước khi cộng!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh cảm ứng từ trong ống hình xuyến (Toroid) (Slide 32)',
              formula: String.raw`\begin{aligned}
\oint_{(C)} \vec{B}\cdot d\vec{\ell} &= B \oint_{(C)} d\ell = B \cdot 2\pi r \\
\oint_{(C)} \vec{B}\cdot d\vec{\ell} &= \mu_0 N I \\
\implies B \cdot 2\pi r &= \mu_0 N I \implies B = \frac{\mu_0 N I}{2\pi r} = n \mu_0 I
\end{aligned}`,
              condition: String.raw`Chọn đường cong kín $(C)$ là đường tròn đồng tâm bán kính $r$ nằm bên trong lòng ống hình xuyến. Do đối xứng quay quanh trục ống xuyến, trên $(C)$ vectơ $\vec{B}$ luôn tiếp tuyến với $(C)$ và có độ lớn không đổi; áp dụng Định lý dòng điện toàn phần cho $N$ vòng dây dòng $I$ đi cùng chiều qua mặt giới hạn bởi $(C)$.`,
            },
            {
              type: 'formula',
              title: 'Chứng minh cảm ứng từ trong ống Solenoid dài vô hạn (Slide 33)',
              formula: String.raw`\begin{aligned}
L &= \oint_{(abcda)} \vec{B}\cdot d\vec{s} = \int_a^b B\,ds + \underbrace{\int_b^c \vec{B}\cdot d\vec{s}}_{0\ (\vec{B}\perp d\vec{s})} + \underbrace{\int_c^d \vec{B}\cdot d\vec{s}}_{0\ (B_{\text{out}} = 0)} + \underbrace{\int_d^a \vec{B}\cdot d\vec{s}}_{0\ (\vec{B}\perp d\vec{s})} = B\ell \\
L &= N \mu_0 I \implies B\ell = N \mu_0 I \implies B = \mu_0 \frac{N}{\ell} I = \mu_0 n I
\end{aligned}`,
              condition: String.raw`Chọn đường cong kín hình chữ nhật $(abcda)$ có cạnh $ab = \ell$ nằm dọc trục trong lòng ống (nơi $\vec{B} \parallel d\vec{s}$ và $B$ đều), hai cạnh $bc, da$ vuông góc với $\vec{B}$ (tích phân bằng $0$), cạnh $cd$ ở ngoài ống rất dài nơi $B_{\text{out}} \approx 0$. Kết hợp Định lý dòng điện toàn phần với $N$ vòng dây xuyên qua hình chữ nhật.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho một đường cong kín $(c)$ có mũi tên định hướng và nhiều dây dẫn mang ký hiệu $\odot, \otimes$ nằm trong và ngoài $(c)$, yêu cầu tính lưu số $L$`,
              method: String.raw`Bước 1: Xác định chiều dương ($\odot$ hay $\otimes$) từ chiều mũi tên của $(c)$ bằng quy tắc bàn tay phải. Bước 2: Gạch bỏ mọi dây nằm **ngoài** $(c)$. Bước 3: Tính $L = \mu_0 \sum_{\text{in}} (\pm I_i)$.`,
              note: String.raw`Đừng quên đơn vị của lưu số là $\text{T}\cdot\text{m}$ (không phải Tesla!).`,
            },
            {
              signal: String.raw`Đề cho ống dây solenoid dài $\ell$, đường kính $d$ (hoặc bán kính $R$), yêu cầu tìm chiều dài cuộn dây quấn thành solenoid để đạt cảm ứng từ $B$ cho trước`,
              method: String.raw`Từ $B = \mu_0 \frac{N}{\ell} I \implies N = \frac{B\ell}{\mu_0 I}$, sau đó nhân với chu vi $1$ vòng $L_0 = \pi d = 2\pi R$ để được tổng chiều dài dây $L = N L_0 = \frac{B\ell \pi d}{\mu_0 I}$.`,
              note: String.raw`Nhận xét hay: hệ số $\pi$ trong $\pi d$ và trong $\mu_0 = 4\pi \times 10^{-7}$ tự triệt tiêu nhau hoàn toàn nên kết quả rất gọn!`,
            },
            {
              signal: String.raw`Đề cho ống hình xuyến bán kính trong $R_1$, bán kính ngoài $R_2$ và hỏi $B$ tại điểm cách tâm $r$`,
              method: String.raw`Kiểm tra vị trí $r$: nếu $r < R_1$ hoặc $r > R_2$ thì $B = 0$; nếu $R_1 < r < R_2$ thì $B = \frac{\mu_0 N I}{2\pi r}$ (cảm ứng từ không đều, giảm dần từ thành trong ra thành ngoài).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c3-ex7',
            title: 'Ví dụ 5.5 (Slide 31) — Tính lưu số của B trên đường cong kín (c) chứa nhiều dòng điện',
            difficulty: 'basic',
            problem: String.raw`Tính lưu số $L$ của vectơ cảm ứng từ $\vec{B}$ trên đường cong kín $(c)$ có chiều đi **ngược chiều kim đồng hồ** như hình vẽ Slide 31. Biết cường độ các dòng điện là $I_1 = 2\ \text{A}$, $I_2 = 1\ \text{A}$, $I_3 = I_4 = 3\ \text{A}$, $I_5 = I_6 = 1.5\ \text{A}$, với vị trí và chiều như sau:
- Bên trong $(c)$: $I_1$ ($\otimes$), $I_2$ ($\odot$), $I_3$ ($\odot$), $I_6$ ($\otimes$).
- Bên ngoài $(c)$: $I_4$ ($\otimes$), $I_5$ ($\odot$).`,
            problemFigure: {
              src: '/figures/phy00002/c3-ampere-circulation.svg',
              alt: 'Sơ đồ minh họa đường cong kín định hướng ngược chiều kim đồng hồ bao quanh các dòng điện xuyên qua và bỏ qua các dòng bên ngoài',
              title: String.raw`Sơ đồ nguyên tắc xét dấu lưu số theo Định lý Ampère (Ví dụ 5.5)`,
              caption: String.raw`Hình minh họa tổng quát cách phân loại dòng điện nằm trong vs nằm ngoài đường cong kín $(c)$ định hướng ngược chiều kim đồng hồ để áp dụng $L = \mu_0 \sum I_i$.`,
            },
            thinkingSteps: [
              String.raw`Áp dụng quy tắc bàn tay phải cho chiều đi **ngược chiều kim đồng hồ** của đường cong $(c)$: ngón cái hướng ra ngoài trang giấy ($\odot$) $\implies$ dòng $\odot$ lấy dấu **$(+)$**, dòng $\otimes$ lấy dấu **$(-)$**.`,
              String.raw`Loại bỏ hoàn toàn $I_4$ và $I_5$ vì chúng nằm **bên ngoài** đường cong kín $(c)$ (đóng góp bằng $0$).`,
              String.raw`Áp dụng Định lý dòng điện toàn phần $L = \mu_0 \sum I_i$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Áp dụng Định lý dòng điện toàn phần cho đường cong (c)',
                formula: String.raw`\begin{aligned}
L &= \mu_0 \sum_i I_i = \mu_0(-I_1 + I_2 + I_3 + 0 + 0 - I_6) \\
&= 4\pi \times 10^{-7} \times (-2 + 1 + 3 - 1.5) \\
&= 4\pi \times 10^{-7} \times 0.5 = 2\pi \times 10^{-7} \approx 6.283 \times 10^{-7}\ \text{T}\cdot\text{m}
\end{aligned}`,
                condition: String.raw`Giá trị làm tròn trên Slide 31 là $6.28 \times 10^{-7}\ \text{T}\cdot\text{m}$. Nếu đảo chiều mũi tên của $(c)$ thành cùng chiều kim đồng hồ thì $L$ đổi dấu thành $-6.28 \times 10^{-7}\ \text{T}\cdot\text{m}$.`,
              },
            ],
            pitfalls: [
              String.raw`Cộng nhầm cả hai dòng nằm bên ngoài đường cong kín là $I_4$ và $I_5$ vào tổng $\sum I_i$.`,
              String.raw`Quên kiểm tra mũi tên định hướng của $(c)$ dẫn đến sai dấu toàn bộ biểu thức.`,
            ],
          },
          {
            id: 'phy00002-c3-ex8',
            title: 'Ví dụ 5.6 (Slides 34–35) — Thiết kế ống Solenoid điều trị từ trường trong Y sinh',
            difficulty: 'basic',
            problem: String.raw`Một bệnh nhân cao $\ell = 1.6\ \text{m}$ được bác sĩ chỉ định điều trị bằng từ trường với cảm ứng từ $B = 5 \times 10^{-3}\ \text{T}$. Bệnh nhân được đặt vào trong ống solenoid sao cho chiều dài của ống đúng bằng chiều cao bệnh nhân ($\ell = 1.6\ \text{m}$). Ống solenoid có đường kính $d = 1.0\ \text{m}$. Để tạo cảm ứng từ $B$ như chỉ định, kỹ thuật viên cho dòng điện $I = 10\ \text{A}$ chạy qua ống dây. Tính tổng chiều dài $L$ của cuộn dây cần dùng để quấn thành ống solenoid này (biết dây quấn sát nhau và cách nhau bởi lớp cách điện mỏng).`,
            problemFigure: {
              src: '/figures/phy00002/c3-solenoid-toroid.svg',
              alt: 'Mặt cắt ống dây solenoid dài minh họa các vòng dây quấn sát nhau và đường sức từ trường đều dọc trục',
              title: String.raw`Mô hình ống dây Solenoid tạo từ trường đều dọc trục (Ví dụ 5.6)`,
              caption: String.raw`Xem bảng (a): mặt cắt ống solenoid có chiều dài $\ell$ và đường kính $d$, với $N$ vòng dây quấn sát nhau tạo từ trường đều bên trong lòng ống.`,
            },
            thinkingSteps: [
              String.raw`Xem ống solenoid tạo từ trường đều theo công thức chuẩn $B = \mu_0 n I = \mu_0 \frac{N}{\ell} I$, từ đó rút ra số vòng dây cần quấn $N = \frac{B\ell}{\mu_0 I}$.`,
              String.raw`Mỗi vòng dây là một đường tròn có đường kính $d = 1.0\ \text{m}$, nên chu vi $1$ vòng là $L_0 = \pi d$.`,
              String.raw`Tổng chiều dài cuộn dây là $L = N L_0$. Không nên tính làm tròn số vòng $N$ trước mà giữ biểu thức chữ để rút gọn chính xác hệ số $\pi$!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Số vòng dây cần thiết & Chu vi mỗi vòng',
                formula: String.raw`\begin{aligned}
B &= \mu_0 n I = \mu_0 \frac{N}{\ell} I \implies N = \frac{B\ell}{\mu_0 I} \\
L_0 &= \pi d
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tổng chiều dài dây quấn solenoid',
                formula: String.raw`\begin{aligned}
L &= N L_0 = \frac{B\ell}{\mu_0 I}\times \pi d \\
&= \frac{5 \times 10^{-3} \times 1.6 \times \pi \times 1.0}{4\pi \times 10^{-7} \times 10} = \frac{8 \times 10^{-3}}{4 \times 10^{-6}} = 2000\ \text{m}
\end{aligned}`,
                condition: String.raw`Số vòng dây tương ứng là $N = \frac{5\times 10^{-3}\times 1.6}{4\pi\times 10^{-7}\times 10} \approx 636.6$ vòng, tổng chiều dài dây chính xác đúng $2000\ \text{m}$ ($= 2\ \text{km}$).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm **đường kính** $d = 1.0\ \text{m}$ thành **bán kính** rồi tính nhầm chu vi vòng là $2\pi d$ (sai gấp đôi thành $4000\ \text{m}$!).`,
              String.raw`Nhầm chữ $L$ (chiều dài cuộn dây) với $\ell$ (chiều dài ống solenoid = $1.6\ \text{m}$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Viết đúng định nghĩa lưu số $L = \oint_{(c)} \vec{B}\cdot d\vec{s}$ (đơn vị $\text{T}\cdot\text{m}$) và Định lý dòng điện toàn phần $L = \mu_0 \sum I_i$.`,
          String.raw`Xác định đúng dấu đại số của $I_i$ theo quy tắc bàn tay phải và loại bỏ các dòng nằm ngoài đường cong $(c)$.`,
          String.raw`Nhớ trường hợp đường cong kín quấn $2$ vòng quanh cùng một dòng điện $I$ thì $L = 2\mu_0 I$.`,
          String.raw`Thuộc và phân biệt công thức $B$ trong ống hình xuyến ($B = \frac{\mu_0 N I}{2\pi r}$) và ống solenoid dài vô hạn ($B = \mu_0 \frac{N}{\ell} I = \mu_0 n I$).`,
          String.raw`Biết liên hệ giữa số vòng dây $N$, chiều dài ống $\ell$, đường kính ống $d$ và tổng chiều dài dây quấn $L = N\pi d$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c3-fc12',
            question: String.raw`Viết công thức định nghĩa lưu số của vectơ $\vec{B}$, nêu đơn vị và phát biểu Định lý dòng điện toàn phần (Định lý Ampère).`,
            answer: String.raw`$L = \oint_{(c)} \vec{B}\cdot d\vec{s} = \mu_0 \sum_{i=1}^n I_i$ (đơn vị $\text{T}\cdot\text{m}$). Lưu số của $\vec{B}$ dọc theo đường cong kín $(c)$ bằng $\mu_0$ nhân tổng đại số các dòng điện xuyên qua $(c)$.`,
            tag: 'Định lý Ampère',
          },
          {
            id: 'phy00002-c3-fc13',
            question: String.raw`Một dòng điện $I$ nằm bên ngoài đường cong kín $(c)$ thì có làm thay đổi lưu số $L = \oint_{(c)}\vec{B}\cdot d\vec{s}$ không?`,
            answer: String.raw`Không — đóng góp của nó vào lưu số toàn phần bằng đúng $0$ (dù nó vẫn làm thay đổi giá trị $\vec{B}$ cục bộ tại từng điểm trên đường cong $(c)$).`,
            tag: 'Khái niệm',
          },
          {
            id: 'phy00002-c3-fc14',
            question: String.raw`Đường cong kín $(c)$ chạy ngược chiều kim đồng hồ bao quanh $2$ dòng điện $I_1 = 3\ \text{A}$ ($\odot$) và $I_2 = 5\ \text{A}$ ($\otimes$). Tính lưu số $L$.`,
            answer: String.raw`Chiều ngược kim đồng hồ $\implies \odot$ dương, $\otimes$ âm: $L = \mu_0(I_1 - I_2) = 4\pi\times 10^{-7}(3 - 5) = -8\pi\times 10^{-7} \approx -2.51 \times 10^{-6}\ \text{T}\cdot\text{m}$.`,
            tag: 'Tính lưu số',
          },
          {
            id: 'phy00002-c3-fc15',
            question: String.raw`Viết công thức cảm ứng từ bên trong ống hình xuyến (Toroid) có $N$ vòng dây, dòng $I$, tại bán kính $r$. Từ trường trong ống hình xuyến có đều không?`,
            answer: String.raw`$B = \frac{\mu_0 N I}{2\pi r} = n\mu_0 I$ (với $n = \frac{N}{2\pi r}$). Từ trường **không đều** vì $B$ tỉ lệ nghịch với khoảng cách $r$ tính từ tâm vòng xuyến.`,
            tag: 'Toroid',
          },
          {
            id: 'phy00002-c3-fc16',
            question: String.raw`Viết công thức cảm ứng từ trong lòng ống Solenoid dài vô hạn gồm $N$ vòng trên đoạn chiều dài $\ell$ có dòng $I$ chạy qua.`,
            answer: String.raw`$B = \mu_0 \frac{N}{\ell} I = \mu_0 n I$ (với $n = N/\ell$ là mật độ vòng dây trên $1\ \text{m}$ chiều dài). Từ trường bên trong ống là **từ trường đều** dọc theo trục ống.`,
            tag: 'Solenoid',
          },
        ],
      },

      // =====================================================================
      // TOPIC 3.4 — Tác dụng của từ trường lên dòng điện (Lực Ampère)
      // & Chuyển động của hạt điện trong từ trường (Lực Lorentz)
      // (Slides 36–47, 49)
      // =====================================================================
      {
        id: 'PHY00002-c3-t4',
        title: 'Lực từ lên dòng điện (Lực Ampère) & Chuyển động hạt điện (Lực Lorentz)',
        summary:
          'Từ lực tác dụng lên phần tử dòng điện dF = Ids × B và Quy tắc bàn tay trái, lực tương tác của dòng điện thẳng dài vô hạn lên đoạn dây song song và đoạn dây vuông góc đồng phẳng, Lực Lorentz FL = qv × B, chuyển động tròn đều của hạt điện trong từ trường đều (không sinh công, bảo toàn động năng K, bán kính R, chu kỳ T, tần số f, tần số góc ω) và ứng dụng bẻ cong chùm hạt.',
        keywords: [
          'lực từ',
          'lực Ampère',
          'quy tắc bàn tay trái',
          'hai dòng điện song song',
          'hai dòng điện vuông góc',
          'khung dây chữ nhật',
          'lực Lorentz',
          'lực hướng tâm',
          'bán kính quỹ đạo',
          'chu kỳ quay',
          'proton',
          'electron',
          'hạt alpha',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Lực từ tác dụng lên phần tử dòng điện & Đoạn dây thẳng (Slide 36)',
            formula: String.raw`\begin{aligned}
d\vec{F} &= I\,d\vec{s} \times \vec{B}, \qquad dF = I\,ds\,B\sin\theta \\
F &= I \ell B \sin\theta
\end{aligned}`,
            condition: String.raw`Dòng dưới áp dụng cho đoạn dây thẳng dài $\ell$ đặt trong từ trường đều $\vec{B}$. Từ lực $d\vec{F}$ đặt tại điểm $M$ của phần tử dòng điện, có **phương** vuông góc với mặt phẳng $(I d\vec{s}, \vec{B})$, **chiều** xác định theo **Quy tắc bàn tay trái** (đặt bàn tay trái hứng $\vec{B}$ đâm vào lòng bàn tay, chiều từ cổ tay đến ngón tay giữa chỉ chiều $I d\vec{s}$, ngón cái choãi ra $90^\circ$ chỉ chiều $d\vec{F}$), với $\theta = \angle(I d\vec{s}, \vec{B})$.`,
          },
          {
            type: 'formula',
            title: String.raw`Lực của dòng điện thẳng dài vô hạn $I_1$ tác dụng lên đoạn dây thẳng $AB = \ell$ (Slides 37, 41)`,
            formula: String.raw`\begin{aligned}
I_1 \parallel I_2:\qquad F &= \frac{\mu_0}{2\pi}\,\frac{I_1 I_2 \ell}{d}, \qquad \frac{F}{\ell} = \frac{\mu_0}{2\pi}\,\frac{I_1 I_2}{d} \\
I_1 \perp I_2:\qquad F &= \frac{\mu_0}{2\pi}\,I_1 I_2 \ln\left(\frac{d + \ell}{d}\right)
\end{aligned}`,
            condition: String.raw`Với hai dòng song song cách nhau đoạn $d$: **cùng chiều hút nhau**, **ngược chiều đẩy nhau** (với $\frac{\mu_0}{2\pi} = 2 \times 10^{-7}\ \text{N/A}^2$). Với hai dòng vuông góc đồng phẳng: đoạn dây $I_2$ dài $\ell$ có đầu gần cách $I_1$ đoạn $d$, đầu xa cách $d + \ell$; chiều lực $\vec{F}$ luôn **song song với dây $I_1$** (xác định bằng quy tắc bàn tay trái).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-ampere-force-parallel.svg',
            alt: 'Hai bảng minh họa lực Ampère giữa hai dây dẫn thẳng song song và bốn lực từ tác dụng lên các cạnh khung dây chữ nhật đặt đồng phẳng cạnh dây thẳng dài',
            title: String.raw`Hình 3.8 — Lực từ Ampère giữa hai dòng song song & lên khung dây chữ nhật`,
            caption: String.raw`(a) Hai dòng song song cùng chiều hút nhau, ngược chiều đẩy nhau. (b) Trên khung chữ nhật đồng phẳng cạnh dây $I_1$, cặp lực $\vec{F}_2, \vec{F}_4$ trên hai cạnh vuông góc triệt tiêu nhau, hợp lực chỉ còn hiệu $|F_1 - F_3|$.`,
          },
          {
            type: 'formula',
            title: String.raw`Lực Lorentz & Chuyển động tròn đều của hạt điện khi $\vec{v} \perp \vec{B}$ (Slides 43–44, 47)`,
            formula: String.raw`\begin{aligned}
I\,d\vec{s} &= q\vec{v} \implies \vec{F}_L = q\vec{v} \times \vec{B}, \qquad F_L = |q| v B \sin\theta \\
\vec{v} \perp \vec{B}:\quad |q| v B &= m\frac{v^2}{R} \implies R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B} \qquad \left(K = \frac{1}{2}mv^2\right) \\
T &= \frac{2\pi R}{v} = \frac{2\pi m}{|q|B}, \qquad f = \frac{1}{T} = \frac{|q|B}{2\pi m}, \qquad \omega = 2\pi f = \frac{|q|B}{m}
\end{aligned}`,
            condition: String.raw`Do $\vec{F}_L \perp \vec{v}$ mọi thời điểm nên lực Lorentz: (1) **không sinh công**; (2) **không làm thay đổi động năng $K$** (và tốc độ $v$) của hạt; (3) đóng vai trò **lực hướng tâm** giữ hạt chuyển động tròn đều. Chu kỳ $T$, tần số $f$ và tần số góc $\omega$ hoàn toàn **không phụ thuộc** vào tốc độ $v$ hay bán kính quỹ đạo $R$! (Lưu ý trên Slide 43 có lỗi đánh máy chữ *"LỰC LORENTS"*, tên đúng là **Lực Lorentz**).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-lorentz-motion.svg',
            alt: 'Quỹ đạo tròn của hạt điện dương và âm khi bay vuông góc từ trường đều cùng quỹ đạo xoắn ốc khi vận tốc hợp góc nhọn với vectơ cảm ứng từ',
            title: String.raw`Hình 3.9 — Chuyển động tròn đều và quỹ đạo xoắn ốc của hạt điện dưới tác dụng lực Lorentz`,
            caption: String.raw`(a) Khi $\vec{v} \perp \vec{B}$, lực Lorentz đóng vai trò lực hướng tâm giữ hạt quay tròn với bán kính $R = \frac{mv}{|q|B}$ (hạt dương và hạt âm uốn cong theo hai chiều ngược nhau). (b) Khi $\vec{v}$ xiên góc so với $\vec{B}$, hạt vạch quỹ đạo xoắn ốc bước $h$.`,
          },
          {
            type: 'table',
            title: 'Bảng hằng số hạt cơ bản & quy đổi năng lượng dùng trong Chương 3 (Slides 45–46, 49)',
            headers: [
              'Hạt / Đại lượng',
              String.raw`Điện tích $q$`,
              String.raw`Khối lượng $m$ / Quy đổi SI`,
            ],
            rows: [
              [
                String.raw`Electron ($e^-$)`,
                String.raw`$q_e = -e = -1.6 \times 10^{-19}\ \text{C}$`,
                String.raw`$m_e = 9.1 \times 10^{-31}\ \text{kg}$`,
              ],
              [
                String.raw`Proton ($p^+$)`,
                String.raw`$q_p = +e = +1.6 \times 10^{-19}\ \text{C}$`,
                String.raw`$m_p = 1.67 \times 10^{-27}\ \text{kg}$ (Slide 46)`,
              ],
              [
                String.raw`Hạt alpha ($\alpha = {}^4_2\text{He}^{2+}$)`,
                String.raw`$q_\alpha = +2e = +3.2 \times 10^{-19}\ \text{C}$`,
                String.raw`$m_\alpha = 6.6 \times 10^{-27}\ \text{kg}$ (Slide 49)`,
              ],
              [
                'Quy đổi electron-volt & Gia tốc tĩnh điện',
                String.raw`$K = |q|U$ (Slide 45: $K = eU$)`,
                String.raw`$1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, $\;1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt dứt khoát Bàn tay PHẢI (sinh ra B) vs Bàn tay TRÁI (tính lực F)',
              content: String.raw`Lỗi mất điểm phổ biến nhất của sinh viên là dùng nhầm tay! Hãy nhớ khẩu quyết:
- **Bàn tay PHẢI = Nguồn tạo từ trường ($\vec{B}$):** Biết dòng điện $I \to$ tìm chiều $\vec{B}$.
- **Bàn tay TRÁI = Lực tác dụng ($\vec{F}, \vec{F}_L$):** Biết $\vec{B}$ và $I$ (hoặc $\vec{v}$) $\to$ tìm chiều lực từ.
- **Đặc biệt với hạt điện tích âm ($q < 0$, như electron):** Chiều $q\vec{v}$ **ngược chiều** vận tốc $\vec{v}$! Bạn có thể dùng bàn tay trái như bình thường với chiều $\vec{v}$ rồi **đảo ngược $180^\circ$ chiều ngón cái** (kiểm tra trên Slide 44: khi $\vec{B}$ vào $\otimes$ và $\vec{v}$ sang phải, hạt dương $+$ lệch **lên trên**, hạt âm $-$ lệch **xuống dưới**!).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Điện trường làm TĂNG TỐC, Từ trường chỉ BẺ HƯỚNG (Slide 45)',
              content: String.raw`Sơ đồ trên Slide 45 minh họa hoàn hảo sự phân công vai trò giữa điện trường và từ trường trong máy gia tốc / máy phát tia X: điện trường tĩnh ($U = 1\ \text{MV}$) sinh công $A = eU$ nâng động năng electron từ $1\ \text{eV}$ lên $K = 1\ \text{MeV}$; sau đó khi chùm electron đi vào vùng từ trường của cuộn dây bẻ chùm bán kính $R$, lực Lorentz luôn vuông góc $\vec{v}$ nên **không sinh công** — chùm hạt đổi hướng $90^\circ$ đi tới bia $X$ mà động năng $K = 1\ \text{MeV}$ vẫn bảo toàn tuyệt đối!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Chứng minh lực tương tác cho hai dòng song song & hai dòng vuông góc (Slides 37, 41)',
              formula: String.raw`\begin{aligned}
I_1 \parallel I_2:\quad dF &= I_2\,ds\,B\sin 90^\circ = \frac{\mu_0 I_1}{2\pi d}\,I_2\,ds \implies F = \frac{\mu_0}{2\pi}\,\frac{I_1 I_2}{d}\int_0^\ell ds = \frac{\mu_0}{2\pi}\,\frac{I_1 I_2 \ell}{d} \\
I_1 \perp I_2:\quad dF &= I_2\,dx\,B(x)\sin 90^\circ = \frac{\mu_0 I_1}{2\pi x}\,I_2\,dx \implies F = \frac{\mu_0}{2\pi}\,I_1 I_2 \int_d^{d+\ell}\frac{dx}{x} = \frac{\mu_0}{2\pi}\,I_1 I_2 \ln\left(\frac{d+\ell}{d}\right)
\end{aligned}`,
              condition: String.raw`Trong trường hợp hai dòng vuông góc đồng phẳng, $\vec{B}$ do $I_1$ tạo ra luôn vuông góc với mặt phẳng chứa hai dây nên $\vec{B} \perp I_2 d\vec{x}$ ($\sin 90^\circ = 1$), nhưng độ lớn $B(x) = \frac{\mu_0 I_1}{2\pi x}$ thay đổi dọc theo đoạn $AB$ nên bắt buộc phải tích phân từ $d$ đến $d + \ell$.`,
            },
            {
              type: 'formula',
              title: String.raw`Thiết lập bán kính quỹ đạo $R$ và chu kỳ $T$ của hạt điện trong từ trường đều (Slides 44, 47)`,
              formula: String.raw`\begin{aligned}
|q| v B &= m\frac{v^2}{R} \implies R = \frac{mv}{|q|B} \\
K &= \frac{1}{2}mv^2 \implies v = \sqrt{\frac{2K}{m}} \implies R = \frac{m\sqrt{2K/m}}{|q|B} = \frac{\sqrt{2mK}}{|q|B} \\
T &= \frac{2\pi R}{v} = \frac{2\pi}{v}\cdot\frac{mv}{|q|B} = \frac{2\pi m}{|q|B} \implies f = \frac{|q|B}{2\pi m}, \quad \omega = 2\pi f = \frac{|q|B}{m}
\end{aligned}`,
              condition: String.raw`Tốc độ $v$ bị triệt tiêu hoàn toàn trong biểu thức chu kỳ $T$: hạt bay nhanh gấp đôi sẽ vẽ đường tròn có chu vi lớn gấp đôi nên thời gian đi hết $1$ vòng không đổi!`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho $2$ dây song song $I_1, I_2$ và đặt thêm đoạn dây $I_0$ song song ở giữa, yêu cầu tìm vị trí để tổng từ lực lên $I_0$ bằng $0$`,
              method: String.raw`Xét chiều hút/đẩy: nếu $I_1, I_2$ cùng chiều thì vị trí cân bằng nằm **trong đoạn $AB$** thỏa $\frac{I_1}{x} = \frac{I_2}{AB - x}$ (gần dây có dòng nhỏ hơn). Chú ý nghiệm $x$ không phụ thuộc vào độ lớn hay chiều của $I_0$!`,
            },
            {
              signal: String.raw`Đề cho dây thẳng dài vô hạn $I_1$ đặt đồng phẳng gần khung dây chữ nhật mang dòng $I_2$ và hỏi tổng hợp lực từ lên cả khung`,
              method: String.raw`Tách khung thành $4$ cạnh: hai cạnh vuông góc với dây $I_1$ chịu cặp lực $\vec{F}_2, \vec{F}_4$ bằng nhau về độ lớn ($\frac{\mu_0}{2\pi}I_1 I_2\ln\frac{d+a}{d}$) và ngược chiều nhau nên **tự triệt tiêu** ($\vec{F}_2 + \vec{F}_4 = \vec{0}$). Chỉ cần tính hiệu hai cạnh song song: $F = |F_1 - F_3|$!`,
              note: String.raw`Nếu cạnh gần có dòng $I_2$ **cùng chiều** $I_1$ thì $F_1$ là lực hút lớn hơn lực đẩy $F_3 \implies$ tổng lực **hút** khung về phía dây $I_1$; ngược lại thì **đẩy** khung ra xa.`,
            },
            {
              signal: String.raw`Đề cho hạt điện tích có động năng $K$ tính theo $\text{eV}$ hoặc $\text{MeV}$ (hoặc gia tốc qua hiệu điện thế $U$) bay vuông góc từ trường $B$`,
              method: String.raw`Đổi ngay $K$ sang Joule ($1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$; hoặc $K = |q|U$), rồi tính trực tiếp $R = \frac{\sqrt{2mK}}{|q|B}$ và $F_L = |q|B\sqrt{\frac{2K}{m}}$.`,
            },
            {
              signal: String.raw`Đề cho bán kính quỹ đạo $R$ và từ trường $B$ của electron/proton rồi hỏi chu kỳ quay $T$ (như Bài tập ôn 5 — Slide 49)`,
              method: String.raw`Dùng thẳng $T = \frac{2\pi m}{|q|B}$ — dữ kiện bán kính $R$ là **dữ kiện thừa** (chỉ có ích nếu đề hỏi thêm vận tốc $v = \frac{|q|BR}{m}$)!`,
            },
            {
              signal: String.raw`Đề nhắc tới "hạt $\alpha$" (hạt nhân Heli)`,
              method: String.raw`Lập tức ghi rõ điện tích **$q_\alpha = +2e = 3.2 \times 10^{-19}\ \text{C}$** (rất hay quên hệ số $2$ so với proton!).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-c3-ex9',
            title: 'Ví dụ 5.7 (Slides 38–40) — Từ lực của hai dòng song song lên đoạn dây I₀ & Vị trí cân bằng',
            difficulty: 'basic',
            problem: String.raw`Cho hai dòng điện thẳng dài đặt song song có cường độ $I_1 = 5\ \text{A}$ và $I_2 = 10\ \text{A}$ cùng chiều chạy qua, cách nhau $AB = 30\ \text{cm}$. Một đoạn dây thứ ba có dòng điện $I_0 = 1\ \text{A}$ (cùng chiều $I_1, I_2$), dài $\ell = 10\ \text{cm}$, đặt song song với $I_1, I_2$ tại trung điểm $O$ của $AB$.
a) Tính từ lực $F$ do hai dòng điện $I_1$ và $I_2$ tác dụng lên đoạn dây $I_0$ tại $O$.
b) Xác định vị trí điểm $M$ trên đoạn $AB$ đặt $I_0$ để tổng từ lực tác dụng lên $I_0$ bằng không.`,
            problemFigure: {
              src: '/figures/phy00002/c3-ampere-force-parallel.svg',
              alt: 'Sơ đồ tương tác lực từ giữa các dòng điện thẳng dài song song cách nhau một khoảng d',
              title: String.raw`Mô hình tương tác lực từ giữa các dòng điện thẳng song song (Ví dụ 5.7)`,
              caption: String.raw`Xem bảng (a): chiều hút/đẩy giữa hai dây dẫn thẳng song song mang dòng điện cùng chiều hoặc ngược chiều để tổng hợp lực lên đoạn dây $I_0$.`,
            },
            thinkingSteps: [
              String.raw`Đổi đơn vị về SI: $AB = 0.30\ \text{m} \implies AO = BO = 0.15\ \text{m}$, $\ell = 0.10\ \text{m}$.`,
              String.raw`Câu (a): Vì $I_0$ cùng chiều với cả $I_1$ và $I_2$, lực $\vec{F}_1$ kéo $I_0$ về phía $I_1$ (sang trái) còn lực $\vec{F}_2$ kéo $I_0$ về phía $I_2$ (sang phải) $\implies \vec{F}_1 \uparrow\downarrow \vec{F}_2 \implies F = |F_1 - F_2|$. Hoàn tất các con số bỏ trống trên Slide 39.`,
              String.raw`Câu (b): Đặt $AM = x$ ($0 < x < 30\ \text{cm}$), suy ra $BM = 30 - x$ (vì tỉ số đơn vị tự triệt tiêu nên giữ $\text{cm}$ khi giải phương trình tỉ lệ rất tiện!). Giải $F_1 = F_2$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Tính từ lực tổng hợp F tại trung điểm O',
                formula: String.raw`\begin{aligned}
F_1 &= \frac{\mu_0}{2\pi}\,\frac{I_1 I_0 \ell}{AO} = \frac{4\pi \times 10^{-7}}{2\pi}\,\frac{5 \times 1 \times 0.10}{0.15} = \frac{2}{3}\times 10^{-6} \approx 6.67 \times 10^{-7}\ \text{N} \\
F_2 &= \frac{\mu_0}{2\pi}\,\frac{I_2 I_0 \ell}{BO} = \frac{4\pi \times 10^{-7}}{2\pi}\,\frac{10 \times 1 \times 0.10}{0.15} = \frac{4}{3}\times 10^{-6} \approx 1.33 \times 10^{-6}\ \text{N} \\
F &= |F_1 - F_2| = \frac{2}{3}\times 10^{-6} \approx 6.67 \times 10^{-7}\ \text{N}
\end{aligned}`,
                condition: String.raw`Do $F_2 > F_1$, lực tổng hợp $\vec{F}$ hướng sang phải (về phía dây $I_2$).`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) — Tìm vị trí M trên đoạn AB để từ lực F = 0',
                formula: String.raw`\begin{aligned}
\vec{F}_1 + \vec{F}_2 = \vec{0} &\iff \vec{F}_1 = -\vec{F}_2 \implies F_1 = F_2 \\
\frac{\mu_0}{2\pi}\,\frac{I_1 I_0 \ell}{x} &= \frac{\mu_0}{2\pi}\,\frac{I_2 I_0 \ell}{30 - x} \iff \frac{30 - x}{x} = \frac{I_2}{I_1} = \frac{10}{5} = 2 \\
&\implies 30 - x = 2x \implies x = 10\ \text{cm}
\end{aligned}`,
                condition: String.raw`Điểm $M$ nằm trên đoạn $AB$, cách dòng $I_1$ một đoạn $AM = 10\ \text{cm}$ và cách dòng $I_2$ một đoạn $BM = 20\ \text{cm}$.`,
              },
            ],
            pitfalls: [
              String.raw`Thay nhầm khoảng cách $AO = 30\ \text{cm}$ thay vì $AO = AB/2 = 15\ \text{cm} = 0.15\ \text{m}$.`,
              String.raw`Nếu $I_0$ đổi ngược chiều (hướng xuống), cả $\vec{F}_1$ và $\vec{F}_2$ đều đổi thành lực đẩy nhưng vẫn ngược chiều nhau $\implies$ độ lớn $F$ ở câu (a) và vị trí $x = 10\ \text{cm}$ ở câu (b) hoàn toàn không đổi!`,
            ],
          },
          {
            id: 'phy00002-c3-ex10',
            title: 'Ví dụ 5.8 (Slide 42) — Tổng hợp từ lực do dòng dài tác dụng lên khung chữ nhật đồng phẳng',
            difficulty: 'medium',
            problem: String.raw`Cho dây dẫn thẳng dài vô hạn mang dòng điện $I_1$ hướng lên trên và khung dây hình chữ nhật đồng phẳng mang dòng điện $I_2$ chạy cùng chiều kim đồng hồ (cạnh gần dài $b$ có dòng $I_2$ hướng lên cùng chiều $I_1$, cạnh trên và dưới rộng $a$ vuông góc với $I_1$). Biết $I_1 = 2 I_2 = 10\ \text{A}$, $a = 0.5 b = 10\ \text{cm}$, khoảng cách từ $I_1$ đến cạnh gần là $d = 10\ \text{cm}$. Tính độ lớn và chiều của từ lực tổng hợp $\vec{F}$ do $I_1$ tác dụng lên khung dây.`,
            problemFigure: {
              src: '/figures/phy00002/c3-ampere-force-parallel.svg',
              alt: 'Sơ đồ khung dây chữ nhật mang dòng điện đặt đồng phẳng cạnh dây dẫn thẳng dài vô hạn cùng bốn lực từ tác dụng lên bốn cạnh',
              title: String.raw`Phân bố lực từ lên bốn cạnh khung chữ nhật đồng phẳng cạnh dây dài (Ví dụ 5.8)`,
              caption: String.raw`Xem bảng (b): bốn cạnh của khung chữ nhật kích thước $a \times b$ cách dây thẳng dài $I_1$ khoảng $d$ chịu các thành phần từ lực dọc theo từng cạnh.`,
            },
            thinkingSteps: [
              String.raw`Đọc kỹ hệ số đề bài: $I_1 = 10\ \text{A} \implies I_2 = 5\ \text{A}$; $a = 10\ \text{cm} = 0.1\ \text{m} \implies b = 2a = 20\ \text{cm} = 0.2\ \text{m}$; $d = 10\ \text{cm} = 0.1\ \text{m}$.`,
              String.raw`Phân tích lực lên $4$ cạnh của khung ($\vec{B}$ do $I_1$ tạo ra ở bên phải dây hướng vào $\otimes$): cạnh trên chịu $\vec{F}_2$ hướng lên, cạnh dưới chịu $\vec{F}_4$ hướng xuống, độ lớn bằng nhau nên $\vec{F}_2 + \vec{F}_4 = \vec{0}$.`,
              String.raw`Cạnh gần (dòng lên, cùng chiều $I_1$) bị hút sang trái bởi $\vec{F}_1$; cạnh xa (dòng xuống, ngược chiều $I_1$, cách dây $d + a = 0.2\ \text{m}$) bị đẩy sang phải bởi $\vec{F}_3 \implies F = |F_1 - F_3|$. Hoàn tất số liệu bỏ trống trên Slide 42.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Triệt tiêu cặp lực trên hai cạnh vuông góc & Tính lực trên hai cạnh song song',
                formula: String.raw`\begin{aligned}
\vec{F} &= (\vec{F}_1 + \vec{F}_3) + (\vec{F}_2 + \vec{F}_4) \\
F_2 &= F_4 = \frac{\mu_0}{2\pi}\,I_1 I_2 \ln\left(\frac{d + a}{d}\right) = 10^{-5}\ln 2 \approx 6.93 \times 10^{-6}\ \text{N}, \quad \vec{F}_2 \uparrow\downarrow \vec{F}_4 \implies \vec{F}_2 + \vec{F}_4 = \vec{0} \\
F_1 &= \frac{\mu_0}{2\pi}\,\frac{I_1 I_2 b}{d} = \frac{4\pi \times 10^{-7}}{2\pi}\,\frac{10 \times 5 \times 0.2}{0.1} = 2.0 \times 10^{-5}\ \text{N} \\
F_3 &= \frac{\mu_0}{2\pi}\,\frac{I_1 I_2 b}{d + a} = \frac{4\pi \times 10^{-7}}{2\pi}\,\frac{10 \times 5 \times 0.2}{0.1 + 0.1} = 1.0 \times 10^{-5}\ \text{N} \\
F &= |F_1 - F_3| = (2.0 - 1.0)\times 10^{-5} = 1.0 \times 10^{-5}\ \text{N}
\end{aligned}`,
                condition: String.raw`Do $F_1 > F_3$, từ lực tổng hợp $\vec{F}$ có độ lớn $1.0 \times 10^{-5}\ \text{N}$ và hướng sang trái (kéo khung dây lại gần dòng điện $I_1$).`,
              },
            ],
            pitfalls: [
              String.raw`Đọc lướt $a = 0.5 b = 10\ \text{cm}$ rồi lấy nhầm $b = 5\ \text{cm}$ thay vì $b = 20\ \text{cm}$!`,
              String.raw`Dùng nhầm khoảng cách cạnh xa bằng $a$ thay vì $d + a = 0.1 + 0.1 = 0.2\ \text{m}$.`,
            ],
          },
          {
            id: 'phy00002-c3-ex11',
            title: 'Ví dụ 5.9 (Slides 46–47) — Proton động năng 2 MeV chuyển động trong từ trường đều',
            difficulty: 'medium',
            problem: String.raw`Một hạt proton ($q = +e = 1.6 \times 10^{-19}\ \text{C}$, $m_p = 1.67 \times 10^{-27}\ \text{kg}$) có động năng $K = 2\ \text{MeV}$ (biết $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$) bay thẳng góc vào trong từ trường đều có cảm ứng từ $B = 0.5\ \text{T}$.
a) Tính lực Lorentz tác dụng lên hạt proton trong từ trường.
b) Tính bán kính quỹ đạo hạt proton trong từ trường.
c) Tính chu kỳ, tần số và tần số góc của proton trong từ trường.`,
            problemFigure: {
              src: '/figures/phy00002/c3-lorentz-motion.svg',
              alt: 'Sơ đồ quỹ đạo tròn của hạt điện tích dương chuyển động vuông góc với từ trường đều dưới tác dụng lực hướng tâm Lorentz',
              title: String.raw`Quỹ đạo tròn của hạt mang điện bay vuông góc vào từ trường đều (Ví dụ 5.9)`,
              caption: String.raw`Xem bảng (a): khi hạt mang điện bay với $\vec{v} \perp \vec{B}$, lực Lorentz đóng vai trò lực hướng tâm giữ hạt chuyển động tròn đều trên quỹ đạo bán kính $R$.`,
            },
            thinkingSteps: [
              String.raw`Đổi động năng sang Joule: $K = 2 \times 1.6 \times 10^{-13} = 3.2 \times 10^{-13}\ \text{J}$. Từ $K = \frac{1}{2}m_p v^2 \implies v = \sqrt{\frac{2K}{m_p}}$.`,
              String.raw`Vì hạt bay thẳng góc ($\theta = 90^\circ \implies \sin 90^\circ = 1$): dùng $F_L = q v B$, $R = \frac{\sqrt{2m_p K}}{qB}$, $T = \frac{2\pi m_p}{qB}$, $f = \frac{1}{T}$ và $\omega = 2\pi f = \frac{qB}{m_p}$.`,
              String.raw`Hoàn tất toàn bộ kết quả bỏ trống trên Slides 46–47 (lưu ý đề câu c hỏi "chu kỳ và tần số góc" trong khi bài giải Slide 47 ghi $T$ và tần số $f$, ta tính đầy đủ cả $T, f, \omega$!).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Câu (a) — Tính vận tốc v và Lực Lorentz FL',
                formula: String.raw`\begin{aligned}
K &= 2 \times 1.6 \times 10^{-13} = 3.2 \times 10^{-13}\ \text{J} \\
v &= \sqrt{\frac{2K}{m_p}} = \sqrt{\frac{2 \times 3.2 \times 10^{-13}}{1.67 \times 10^{-27}}} \approx 1.958 \times 10^7\ \text{m/s} \\
F_L &= q v B = 1.6 \times 10^{-19} \times \sqrt{\frac{2 \times 2 \times 1.6 \times 10^{-13}}{1.67 \times 10^{-27}}} \times 0.5 \approx 1.566 \times 10^{-12}\ \text{N}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Câu (b) & (c) — Bán kính quỹ đạo R, Chu kỳ T, Tần số f và Tần số góc ω',
                formula: String.raw`\begin{aligned}
R &= \frac{m_p v}{qB} = \frac{\sqrt{2 m_p K}}{qB} = \frac{\sqrt{2 \times 1.67 \times 10^{-27} \times 3.2 \times 10^{-13}}}{1.6 \times 10^{-19} \times 0.5} \approx 0.4087\ \text{m} \approx 40.9\ \text{cm} \\
T &= \frac{2\pi R}{v} = \frac{2\pi m_p}{qB} = \frac{2\pi \times 1.67 \times 10^{-27}}{1.6 \times 10^{-19} \times 0.5} \approx 1.312 \times 10^{-7}\ \text{s} \\
f &= \frac{1}{T} \approx 7.624 \times 10^6\ \text{Hz} \approx 7.62\ \text{MHz} \\
\omega &= 2\pi f = \frac{qB}{m_p} \approx 4.790 \times 10^7\ \text{rad/s}
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo: $F_L = m_p \frac{v^2}{R} \approx 1.67\times 10^{-27}\frac{(1.9576\times 10^7)^2}{0.40866} \approx 1.566 \times 10^{-12}\ \text{N}$ — khớp chính xác tuyệt đối!`,
              },
            ],
            pitfalls: [
              String.raw`Quên đổi $1\ \text{MeV} = 10^6\ \text{eV} = 1.6 \times 10^{-13}\ \text{J}$ (nhầm với $1.6 \times 10^{-19}\ \text{J}$ của $1\ \text{eV}$ sẽ làm lệch kết quả tới $10^3$ lần!).`,
              String.raw`Nhầm lẫn giữa tần số $f$ ($\text{Hz}$) và tần số góc $\omega = 2\pi f$ ($\text{rad/s}$) khi đề hỏi "tần số góc".`,
            ],
          },
          {
            id: 'phy00002-c3-ex12',
            title: 'Bài tập ôn 4, 5 & 6 (Slide 49) — Lực trên mỗi mét dây, Chu kỳ electron & Bán kính hạt α',
            difficulty: 'medium',
            problem: String.raw`**Bài 4:** Hai dây dẫn thẳng song song cách nhau $d = 20\ \text{cm}$ trong không khí, có dòng điện $I_1 = 2\ \text{A}$ và $I_2 = 5\ \text{A}$ cùng chiều chạy qua. Tính độ lớn lực tương tác lên mỗi mét chiều dài của chúng.

**Bài 5:** Một electron bay vào từ trường đều $B = 10^{-5}\ \text{T}$ theo hướng vuông góc với đường sức từ, vạch ra đường tròn bán kính $R = 91\ \text{cm}$. Tính chu kỳ quay $T$ của electron.

**Bài 6:** Hạt $\alpha$ có động năng $K = 500\ \text{eV}$ bay vuông góc với đường sức của từ trường đều $B = 0.01\ \text{T}$. Tính bán kính quỹ đạo của hạt $\alpha$, biết $m_\alpha = 6.6 \times 10^{-27}\ \text{kg}$.`,
            problemFigure: {
              src: '/figures/phy00002/c3-lorentz-motion.svg',
              alt: 'Sơ đồ chuyển động tròn của electron mang điện tích âm và hạt alpha mang điện tích dương trong từ trường đều B',
              title: String.raw`Mô hình chuyển động tròn của electron và hạt $\alpha$ trong từ trường đều`,
              caption: String.raw`Xem bảng (a): lực Lorentz bẻ cong quỹ đạo hạt điện dương ($q > 0$) và electron ($q < 0$) thành đường tròn bán kính $R$ với tốc độ không đổi khi $\vec{v} \perp \vec{B}$.`,
            },
            thinkingSteps: [
              String.raw`**Bài 4:** Áp dụng công thức lực trên đơn vị chiều dài $\frac{F}{\ell} = \frac{\mu_0}{2\pi}\frac{I_1 I_2}{d}$ với $d = 0.20\ \text{m}$ (hai dòng cùng chiều $\implies$ lực hút).`,
              String.raw`**Bài 5:** Chu kỳ quay của electron ($m_e = 9.1 \times 10^{-31}\ \text{kg}$, $|q_e| = 1.6 \times 10^{-19}\ \text{C}$) là $T = \frac{2\pi m_e}{|q_e| B}$ — không phụ thuộc vào $R = 91\ \text{cm}$! (Nếu muốn kiểm tra chéo, từ $R = 0.91\ \text{m}$ suy ra $v = 1.6 \times 10^6\ \text{m/s}$ rồi $T = 2\pi R/v$ vẫn cho đúng giá trị ấy).`,
              String.raw`**Bài 6:** Chú ý hạt $\alpha$ có điện tích $q_\alpha = +2e = 3.2 \times 10^{-19}\ \text{C}$ và đổi $K = 500\ \text{eV} = 500 \times 1.6 \times 10^{-19} = 8.0 \times 10^{-17}\ \text{J}$ rồi thế vào $R = \frac{\sqrt{2 m_\alpha K}}{q_\alpha B}$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Bài 4 — Lực tương tác trên mỗi mét chiều dài',
                formula: String.raw`\frac{F}{\ell} = \frac{\mu_0}{2\pi}\,\frac{I_1 I_2}{d} = 2 \times 10^{-7}\,\frac{2 \times 5}{0.20} = 1.0 \times 10^{-5}\ \text{N/m}`,
                condition: String.raw`Hai dòng điện cùng chiều nên hai dây dẫn **hút nhau** với lực $1.0 \times 10^{-5}\ \text{N}$ trên mỗi mét chiều dài.`,
              },
              {
                type: 'formula',
                title: '2. Lời giải Bài 5 — Chu kỳ quay của electron (nhận diện dữ kiện thừa R = 91 cm)',
                formula: String.raw`\begin{aligned}
T &= \frac{2\pi m_e}{|q_e| B} = \frac{2\pi \times 9.1 \times 10^{-31}}{1.6 \times 10^{-19} \times 10^{-5}} \approx 3.574 \times 10^{-6}\ \text{s} \approx 3.57\ \mu\text{s}
\end{aligned}`,
                condition: String.raw`Kiểm tra qua bán kính $R = 0.91\ \text{m}$: $v = \frac{|q_e| B R}{m_e} = \frac{1.6\times 10^{-19}\times 10^{-5}\times 0.91}{9.1\times 10^{-31}} = 1.6 \times 10^6\ \text{m/s} \implies T = \frac{2\pi \times 0.91}{1.6\times 10^6} \approx 3.574 \times 10^{-6}\ \text{s}$.`,
              },
              {
                type: 'formula',
                title: '3. Lời giải Bài 6 — Bán kính quỹ đạo của hạt α',
                formula: String.raw`\begin{aligned}
q_\alpha &= +2e = 3.2 \times 10^{-19}\ \text{C}, \qquad K = 500 \times 1.6 \times 10^{-19} = 8.0 \times 10^{-17}\ \text{J} \\
R &= \frac{\sqrt{2 m_\alpha K}}{q_\alpha B} = \frac{\sqrt{2 \times 6.6 \times 10^{-27} \times 8.0 \times 10^{-17}}}{3.2 \times 10^{-19} \times 0.01} \\
&= \frac{\sqrt{1.056 \times 10^{-42}}}{3.2 \times 10^{-21}} \approx 0.3211\ \text{m} \approx 32.1\ \text{cm}
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Ở Bài 6, lấy nhầm điện tích hạt $\alpha$ là $q = e = 1.6 \times 10^{-19}\ \text{C}$ thay vì $q_\alpha = +2e = 3.2 \times 10^{-19}\ \text{C}$ (sai gấp đôi bán kính!).`,
              String.raw`Ở Bài 5, quên nhớ hằng số khối lượng electron $m_e = 9.1 \times 10^{-31}\ \text{kg}$ hoặc nhầm $B = 10^{-5}\ \text{T}$ khi bấm máy.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Áp dụng chính xác Quy tắc bàn tay trái cho $d\vec{F} = I d\vec{s} \times \vec{B}$ và $\vec{F}_L = q\vec{v} \times \vec{B}$ (nhớ đảo chiều ngón cái khi $q < 0$).`,
          String.raw`Thuộc hai công thức lực tương tác của dây dài vô hạn: $F = \frac{\mu_0}{2\pi}\frac{I_1 I_2 \ell}{d}$ (song song) và $F = \frac{\mu_0}{2\pi} I_1 I_2 \ln\left(\frac{d+\ell}{d}\right)$ (vuông góc đồng phẳng).`,
          String.raw`Biết xử lý bài toán khung chữ nhật cạnh dòng thẳng dài: hai cạnh vuông góc tự triệt tiêu, chỉ còn $F = |F_1 - F_3|$.`,
          String.raw`Nắm vững 3 hệ quả của $\vec{F}_L \perp \vec{v}$: không sinh công, bảo toàn động năng $K$, đóng vai trò lực hướng tâm.`,
          String.raw`Thuộc trọn bộ $R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B}$, $T = \frac{2\pi m}{|q|B}$, $f = \frac{|q|B}{2\pi m}$, $\omega = \frac{|q|B}{m}$ và nhớ $T, f, \omega$ độc lập với $v, R$.`,
          String.raw`Thuộc bộ hằng số $e, m_e, m_p, q_\alpha = +2e, 1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}, 1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$.`,
        ],
        flashcards: [
          {
            id: 'phy00002-c3-fc17',
            question: String.raw`Viết công thức lực từ tác dụng lên phần tử dòng điện $I d\vec{s}$ đặt trong từ trường $\vec{B}$ và nêu quy tắc xác định chiều của nó.`,
            answer: String.raw`$d\vec{F} = I d\vec{s} \times \vec{B}$, độ lớn $dF = I\,ds\,B\sin\theta$. Chiều xác định theo **Quy tắc bàn tay trái**: $\vec{B}$ đâm vào lòng bàn tay, cổ tay $\to$ ngón tay chỉ chiều $I d\vec{s}$, ngón cái choãi $90^\circ$ chỉ chiều $d\vec{F}$.`,
            tag: 'Lực Ampère',
          },
          {
            id: 'phy00002-c3-fc18',
            question: String.raw`Viết công thức lực từ do dòng thẳng dài vô hạn $I_1$ tác dụng lên đoạn dây thẳng $AB = \ell$ mang dòng $I_2$ đặt: (a) song song cách $d$; (b) vuông góc đồng phẳng có đầu gần cách $d$.`,
            answer: String.raw`(a) Song song: $F = \frac{\mu_0}{2\pi}\frac{I_1 I_2 \ell}{d}$ (cùng chiều hút, ngược chiều đẩy). (b) Vuông góc đồng phẳng: $F = \frac{\mu_0}{2\pi} I_1 I_2 \ln\left(\frac{d + \ell}{d}\right)$.`,
            tag: 'Tương tác 2 dây',
          },
          {
            id: 'phy00002-c3-fc19',
            question: String.raw`Khi một khung dây chữ nhật đặt đồng phẳng cạnh một dây dẫn thẳng dài vô hạn mang dòng điện, tại sao lực từ tác dụng lên hai cạnh vuông góc với dây dẫn lại không góp phần vào hợp lực?`,
            answer: String.raw`Vì hai cạnh vuông góc có dòng điện chạy ngược chiều nhau nhưng nằm ở vùng từ trường hoàn toàn đối xứng, nên chịu hai lực $\vec{F}_2, \vec{F}_4$ cùng phương, ngược chiều và cùng độ lớn $\frac{\mu_0}{2\pi}I_1 I_2\ln\left(\frac{d+a}{d}\right) \implies \vec{F}_2 + \vec{F}_4 = \vec{0}$.`,
            tag: 'Khung dây',
          },
          {
            id: 'phy00002-c3-fc20',
            question: String.raw`Viết công thức Lực Lorentz và nêu $3$ hệ quả quan trọng của việc $\vec{F}_L \perp \vec{v}$ khi hạt điện bay vuông góc vào từ trường đều.`,
            answer: String.raw`$\vec{F}_L = q\vec{v} \times \vec{B}$ ($F_L = |q|vB\sin\theta$). Do $\vec{F}_L \perp \vec{v}$: (1) lực Lorentz không sinh công; (2) không làm thay đổi động năng $K$ (và tốc độ $v$); (3) đóng vai trò lực hướng tâm khiến hạt chuyển động tròn đều.`,
            tag: 'Lực Lorentz',
          },
          {
            id: 'phy00002-c3-fc21',
            question: String.raw`Viết công thức bán kính quỹ đạo $R$, chu kỳ $T$, tần số $f$ và tần số góc $\omega$ của hạt khối lượng $m$, điện tích $q$, động năng $K$ bay vuông góc vào từ trường đều $B$.`,
            answer: String.raw`$R = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B}$; $T = \frac{2\pi m}{|q|B}$; $f = \frac{|q|B}{2\pi m}$; $\omega = \frac{|q|B}{m}$. Đặc biệt $T, f, \omega$ **không phụ thuộc** vào tốc độ $v$ hay bán kính $R$.`,
            tag: 'Quỹ đạo tròn',
          },
          {
            id: 'phy00002-c3-fc22',
            question: String.raw`Nếu tăng tốc độ $v$ của một hạt điện bay vuông góc vào từ trường đều $B$ lên gấp đôi thì bán kính quỹ đạo $R$ và chu kỳ quay $T$ thay đổi thế nào?`,
            answer: String.raw`Bán kính quỹ đạo $R = \frac{mv}{|q|B}$ **tăng gấp đôi**, còn chu kỳ quay $T = \frac{2\pi m}{|q|B}$ **không đổi**.`,
            tag: 'Bẫy lý thuyết',
          },
        ],
      },
    ],
  },
];
