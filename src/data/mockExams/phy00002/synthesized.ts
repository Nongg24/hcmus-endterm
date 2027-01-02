import type { MockExam } from '../../../types/exam';

export const phy00002SynthesizedExams: MockExam[] = [
  // =========================================================================
  // ĐỀ TỔNG HỢP DỰ ĐOÁN #01 — CHUẨN PHẠM VI CK 50% (CH.3–6 · LỚP 25CTT2)
  // Cấu trúc: 4 câu tự luận (3.0 + 2.5 + 2.5 + 2.0 = 10.0đ) · 90 phút
  // Bám sát 100% khung đề thi thật HCMUS 2024–2026 (02 tờ A4 viết tay)
  // =========================================================================
  {
    id: 'mock-PHY00002-synth-1',
    subjectCode: 'PHY00002',
    title: 'Đề Tổng hợp Dự đoán #01 — Chuẩn Phạm vi CK 50% (Ch.3–6)',
    subtitle:
      '4 câu tự luận bám sát cấu trúc đề thật 2024–2026 (Biot–Savart & Lorentz · Thanh trượt & Mạch RL · Young 2 bức xạ & Chống phản xạ · Khe hẹp & Cách tử)',
    yearLabel: 'Đề Tổng hợp · Chuẩn Phạm vi CK 50% (Ch.3–6)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề Tổng hợp Dự đoán #01 cho lớp 25CTT2 (thi 26/01/2027, ca 07:45–09:15)** — bám sát $100\%$ ma trận đề thi thật PHY00002 giai đoạn 2024–2026 gồm **4 câu tự luận** ($3.0 + 2.5 + 2.5 + 2.0 = 10.0$ điểm), thời gian **90 phút**, chỉ bao phủ đúng **4 chương trọng tâm CK 50% (Ch.3, 4, 5, 6)**.`,
      String.raw`Theo quy định đề thi thật gần đây (2020–2026), sinh viên **được phép sử dụng 02 tờ giấy A4 chép tay** (không photo, không in) và máy tính cầm tay.`,
      String.raw`Dùng hằng số chuẩn SI: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$, $e = 1.6 \times 10^{-19}\ \text{C}$, $m_p = 1.67 \times 10^{-27}\ \text{kg}$, $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$, phổ ánh sáng nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
      String.raw`Sau khi hoàn thành, nhấn **Nộp bài**, đối chiếu **Lời giải 2 bước** (đã kiểm chứng bằng Python) và tự chấm theo **Thang điểm Rubric**.`,
    ],
    questions: [
      {
        id: 'phy00002-synth1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Chương 3: Từ trường tĩnh trong chân không',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`**1.1.** *(1.5 điểm)* Một dây dẫn dài vô hạn đặt trong không khí mang dòng điện $I = 8.0\ \text{A}$ được uốn gồm ba phần liên tiếp trong cùng mặt phẳng trang giấy:
- Phần $1$: nửa đường thẳng từ vô cực đi thẳng xuyên tâm tới điểm $A$ nằm trên đường tròn tâm $O$, bán kính $R = 12\ \text{cm}$.
- Phần $2$: cung tròn $AB$ tâm $O$, bán kính $R = 12\ \text{cm}$, góc ở tâm $\alpha = 270^\circ$ ($3/4$ vòng tròn), dòng điện chạy **ngược chiều kim đồng hồ** từ $A$ đến $B$.
- Phần $3$: nửa đường thẳng từ $B$ đi thẳng tiếp tuyến với đường tròn tại $B$ (theo tiếp tuyến cùng chiều chuyển động ngược kim đồng hồ) ra tới vô cực.

Xác định phương, chiều và độ lớn vector cảm ứng từ tổng hợp $\vec{B}$ tại tâm $O$.

**1.2.** *(1.5 điểm)* Một hạt proton ($q = +1.6 \times 10^{-19}\ \text{C}$, $m_p = 1.67 \times 10^{-27}\ \text{kg}$) có động năng $K = 2.5\ \text{MeV}$ ($1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$) bay theo phương ngang từ trái sang phải vuông góc vào vùng từ trường đều có cảm ứng từ $B = 0.40\ \text{T}$ hướng vuông góc **vào trong** mặt phẳng trang giấy ($\otimes$).
a) Xác định chiều và độ lớn lực Lorentz $\vec{F}_L$ tác dụng lên proton ngay khi vừa bay vào từ trường.
b) Tính bán kính quỹ đạo $R$, chu kỳ quay $T$ và tần số cyclotron $f$ của proton trong từ trường.`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ chồng chất từ trường của dây uốn gồm tia thẳng xuyên tâm, cung tròn và tia tiếp tuyến',
          title: String.raw`Mục 1.1 — Dây dẫn uốn gồm tia xuyên tâm, cung tròn và tia tiếp tuyến`,
          caption: String.raw`Sơ đồ tham khảo nguyên lý chồng chất cảm ứng từ tại tâm $O$ của dây uốn; áp dụng cho cung $270^\circ$ và hai nửa đường thẳng của đề bài.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`1.1: Tách đúng 3 phần dây: $B_1 = 0$ (xuyên tâm), $B_2 = \frac{3\mu_0 I}{8R}$ ($\odot$), $B_3 = \frac{\mu_0 I}{4\pi R}$ ($\odot$, cùng chiều cung tròn)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`1.1: Cộng vectơ đúng chiều ($\odot$) và tính chính xác $B_O = B_2 + B_3 \approx 3.808 \times 10^{-5}\ \text{T}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`1.2a: Quy đổi $K = 4.0 \times 10^{-13}\ \text{J}$, tính $v \approx 2.189 \times 10^7\ \text{m/s}$, lực Lorentz $F_L \approx 1.401 \times 10^{-12}\ \text{N}$ và chiều **hướng lên trên**`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`1.2b: Tính đúng bán kính $R \approx 0.571\ \text{m}$, chu kỳ $T \approx 1.640 \times 10^{-7}\ \text{s}$ và tần số $f \approx 6.099 \times 10^6\ \text{Hz}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`1.1: Chia mạch dây thành 3 đoạn chuẩn Biot–Savart: tia xuyên tâm cho $B_1 = 0$; cung $270^\circ$ ($3/4$ vòng tròn, ngược kim đồng hồ) cho $\vec{B}_2$ hướng ra ($\odot$); tia tiếp tuyến tại $B$ theo cùng hướng vòng tròn nên tâm $O$ nằm bên trái dòng điện $\implies \vec{B}_3$ cũng hướng ra ($\odot$).`,
          String.raw`1.2: Đổi $K$ từ $\text{MeV}$ sang $\text{J}$ để suy ra tốc độ $v = \sqrt{2K/m_p}$ (kiểm tra $v \ll c$ nên dùng cơ học cổ điển). Với $q > 0$, $\vec{v}$ sang phải, $\vec{B}\otimes$, quy tắc tích có hướng $\vec{v} \times \vec{B}$ hướng lên trên.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1.1 — Nguyên lý chồng chất cảm ứng từ tại tâm $O$`,
            formula: String.raw`\begin{aligned}
B_1 &= 0 \\
B_2 &= \frac{\alpha}{2\pi}\frac{\mu_0 I}{2R} = \frac{3}{4}\frac{4\pi \times 10^{-7} \times 8.0}{2 \times 0.12} = \pi \times 10^{-5} \approx 3.142 \times 10^{-5}\ \text{T} \quad (\odot) \\
B_3 &= \frac{\mu_0 I}{4\pi R} = \frac{4\pi \times 10^{-7} \times 8.0}{4\pi \times 0.12} = \frac{2}{3} \times 10^{-5} \approx 0.667 \times 10^{-5}\ \text{T} \quad (\odot) \\
B_O &= B_2 + B_3 = \left(\pi + \frac{2}{3}\right) \times 10^{-5} \approx 3.808 \times 10^{-5}\ \text{T} \quad (\odot)
\end{aligned}`,
            condition: String.raw`Tia $1$ có đường kéo dài đi qua $O$ nên $B_1 = 0$; phương $\vec{B}_O$ vuông góc mặt phẳng trang giấy, chiều từ trong ra ngoài ($\odot$).`,
          },
          {
            type: 'formula',
            title: String.raw`1.2 — Lực Lorentz và chuyển động tròn của proton`,
            formula: String.raw`\begin{aligned}
K &= 2.5 \times 1.6 \times 10^{-13} = 4.0 \times 10^{-13}\ \text{J} \\
v &= \sqrt{\frac{2K}{m_p}} = \sqrt{\frac{2 \times 4.0 \times 10^{-13}}{1.67 \times 10^{-27}}} \approx 2.189 \times 10^7\ \text{m/s} \\
F_L &= |q| v B \sin 90^\circ = (1.6 \times 10^{-19})(2.1887 \times 10^7)(0.40) \approx 1.401 \times 10^{-12}\ \text{N} \\
R &= \frac{m_p v}{|q| B} = \frac{1.67 \times 10^{-27} \times 2.1887 \times 10^7}{1.6 \times 10^{-19} \times 0.40} \approx 0.571\ \text{m} \\
T &= \frac{2\pi m_p}{|q| B} = \frac{2\pi \times 1.67 \times 10^{-27}}{1.6 \times 10^{-19} \times 0.40} \approx 1.640 \times 10^{-7}\ \text{s} \\
f &= \frac{1}{T} \approx 6.099 \times 10^6\ \text{Hz} \approx 6.10\ \text{MHz}
\end{aligned}`,
            condition: String.raw`Chiều lực Lorentz: do $q > 0$, $\vec{v}$ sang phải, $\vec{B}\otimes \implies \vec{F}_L = q(\vec{v} \times \vec{B})$ hướng **thẳng đứng lên trên** (hạt chuyển động tròn ngược chiều kim đồng hồ).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-lorentz-motion.svg',
            alt: 'Quỹ đạo tròn ngược chiều kim đồng hồ của proton trong từ trường đều hướng vào trong',
            title: String.raw`Minh họa Mục 1.2 — Quỹ đạo tròn của proton trong từ trường đều $\vec{B}$ ($\otimes$)`,
            caption: String.raw`Hạt mang điện dương bay ngang sang phải vào vùng $\vec{B}\otimes$ chịu lực Lorentz hướng lên, quay ngược chiều kim đồng hồ.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm hệ số của nửa dây thẳng dài vô hạn $\frac{\mu_0 I}{4\pi R}$ với dây dài vô hạn cả hai đầu $\frac{\mu_0 I}{2\pi R}$ (lệch gấp đôi phần $B_3$).`,
          String.raw`Quên đổi $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$ (nhầm sang $1.6 \times 10^{-19}\ \text{J}$ của $1\ \text{eV}$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề Tổng hợp #01 · Chương 3 (chuẩn ma trận 2024–2026)',
      },
      {
        id: 'phy00002-synth1-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Chương 4: Cảm ứng điện từ & Mạch RL',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`**2.1.** *(1.25 điểm)* Một thanh dẫn thẳng $MN$ dài $l = 40\ \text{cm}$, có điện trở $r = 2.0\ \Omega$, đặt thẳng đứng ($M$ ở trên, $N$ ở dưới) trượt không ma sát với vận tốc không đổi $v = 5.0\ \text{m/s}$ sang phải dọc theo hai thanh ray ngang song song (điện trở không đáng kể). Đầu bên trái của hai thanh ray được nối với điện trở $R = 6.0\ \Omega$. Toàn bộ hệ đặt trong từ trường đều $B = 0.50\ \text{T}$ vuông góc với mặt phẳng khung và hướng **ra ngoài** ($\odot$).
a) Tính suất điện động cảm ứng $\varepsilon_c$, cường độ và chiều dòng điện cảm ứng $I_c$ chạy qua thanh $MN$.
b) Tính độ lớn lực kéo cần thiết để duy trì vận tốc không đổi của thanh và công suất tỏa nhiệt toàn mạch.

**2.2.** *(1.25 điểm)* Một mạch $RL$ mắc nối tiếp gồm nguồn điện có suất điện động $\varepsilon = 30\ \text{V}$, điện trở $R = 15\ \Omega$, cuộn cảm thuần có độ tự cảm $L = 0.30\ \text{H}$ và khóa $K$. Khi đóng khóa $K$ tại $t = 0$:
a) Tính hằng số thời gian tự cảm $\tau_L$, dòng điện cực đại $I_0$ và độ lớn suất điện động tự cảm $|\varepsilon_{tc}|$ tại thời điểm $t = 20\ \text{ms}$.
b) Sau bao lâu kể từ khi đóng khóa $K$ thì năng lượng từ trường tích lũy trong cuộn cảm đạt $36\%$ năng lượng cực đại $W_{m,\max}$?`,
        promptFigure: {
          src: '/figures/phy00002/c4-sliding-rod-rails.svg',
          alt: 'Sơ đồ thanh dẫn MN trượt đều trên hai thanh ray song song trong từ trường đều',
          title: String.raw`Mục 2.1 — Thanh dẫn $MN$ trượt trên hai thanh ray song song`,
          caption: String.raw`Sơ đồ tham khảo thanh dẫn trượt không ma sát trên ray song song nối điện trở $R$; chú ý đề bài dùng từ trường $\vec{B}$ hướng ra ngoài ($\odot$) và thanh $MN$ có điện trở trong $r = 2.0\ \Omega$ (tổng trở mạch là $R + r$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`2.1a: Tính đúng $\varepsilon_c = B l v = 1.0\ \text{V}$, tổng trở $R + r = 8.0\ \Omega$, $I_c = 0.125\ \text{A}$ và chiều từ $M$ đến $N$ (cùng chiều kim đồng hồ)`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`2.1b: Tính đúng lực kéo $F = B I_c l = 0.025\ \text{N}$ và công suất tỏa nhiệt $P = I_c^2(R + r) = 0.125\ \text{W}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`2.2a: Tính $\tau_L = L/R = 20\ \text{ms}$, $I_0 = 2.0\ \text{A}$ và $|\varepsilon_{tc}(20\ \text{ms})| = \varepsilon e^{-1} \approx 11.04\ \text{V}$`,
            points: 0.65,
          },
          {
            id: 'r4',
            label: String.raw`2.2b: Suy đúng $W_m / W_{m,\max} = (i/I_0)^2 = 0.36 \implies i = 0.6 I_0 \implies t_1 = \tau_L \ln(2.5) \approx 18.33\ \text{ms}$`,
            points: 0.6,
          },
        ],
        thinkingSteps: [
          String.raw`2.1: Khi $MN$ trượt sang phải, diện tích vòng kín tăng $\implies$ từ thông hướng $\odot$ tăng $\implies \vec{B}_c$ hướng $\otimes$ (chống lại sự tăng) $\implies$ dòng cảm ứng chạy theo chiều kim đồng hồ, tức trên thanh $MN$ đi từ $M$ xuống $N$. Đừng quên điện trở trong $r = 2.0\ \Omega$ của chính thanh $MN$!`,
          String.raw`2.2: Năng lượng từ trường tỷ lệ với **bình phương** dòng điện: $W_m = \frac{1}{2} L i^2 \implies \frac{W_m}{W_{m,\max}} = \left(\frac{i}{I_0}\right)^2 = 0.36 \implies \frac{i}{I_0} = 0.60$, không phải $0.36$!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`2.1 — Thanh dẫn chuyển động trong từ trường đều`,
            formula: String.raw`\begin{aligned}
|\varepsilon_c| &= B l v = 0.50 \times 0.40 \times 5.0 = 1.0\ \text{V} \\
I_c &= \frac{|\varepsilon_c|}{R + r} = \frac{1.0}{6.0 + 2.0} = 0.125\ \text{A} \\
F &= F_B = B I_c l = 0.50 \times 0.125 \times 0.40 = 0.025\ \text{N} \\
P &= I_c^2(R + r) = F v = 0.025 \times 5.0 = 0.125\ \text{W}
\end{aligned}`,
            condition: String.raw`Chiều dòng cảm ứng trên thanh đi từ $M$ đến $N$ (cùng chiều kim đồng hồ trong vòng kín). Kiểm tra bảo toàn năng lượng: $P = Fv = I_c^2(R+r) = 0.125\ \text{W}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2.2 — Mạch $RL$ khi đóng khóa $K$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.30}{15} = 0.020\ \text{s} = 20\ \text{ms}, \qquad I_0 = \frac{\varepsilon}{R} = \frac{30}{15} = 2.0\ \text{A} \\
i(t) &= I_0\left(1 - e^{-t/\tau_L}\right) \implies \varepsilon_{tc}(t) = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L} \\
|\varepsilon_{tc}(20\ \text{ms})| &= 30\,e^{-20/20} = 30\,e^{-1} \approx 11.04\ \text{V} \\
\frac{W_m(t_1)}{W_{m,\max}} &= \left(\frac{i(t_1)}{I_0}\right)^2 = 0.36 \implies 1 - e^{-t_1/\tau_L} = 0.60 \implies e^{-t_1/\tau_L} = 0.40 \\
t_1 &= -\tau_L \ln(0.40) = 20 \times \ln(2.5) \approx 18.33\ \text{ms}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Đồ thị tích lũy năng lượng từ trường trong cuộn cảm mạch RL đóng khóa K',
            title: String.raw`Minh họa Mục 2.2 — Tích lũy năng lượng từ trường $W_m(t)/W_{\max}$ trong mạch $RL$`,
            caption: String.raw`Do $W_m/W_{\max} = (i/I_0)^2 = (1 - e^{-t/\tau_L})^2$, mốc $36\%$ năng lượng tương ứng $i = 0.6 I_0$ tại $t_1 \approx 18.33\ \text{ms}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên cộng điện trở $r = 2.0\ \Omega$ của thanh $MN$ vào tổng trở mạch ở câu 2.1.`,
          String.raw`Đặt nhầm $1 - e^{-t_1/\tau_L} = 0.36$ thay vì lấy căn $\sqrt{0.36} = 0.60$ ở câu 2.2b.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề Tổng hợp #01 · Chương 4 (chuẩn ma trận 2024–2026)',
      },
      {
        id: 'phy00002-synth1-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Chương 5: Giao thoa ánh sáng',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`**3.1.** *(1.25 điểm)* Trong thí nghiệm Young về giao thoa ánh sáng trong không khí, hai khe hẹp cách nhau $a = 0.40\ \text{mm}$, màn quan sát đặt cách hai khe $D = 2.0\ \text{m}$. Nguồn sáng phát đồng thời hai ánh sáng đơn sắc có bước sóng $\lambda_1 = 480\ \text{nm}$ và $\lambda_2 = 640\ \text{nm}$.
a) Tính khoảng vân $i_1, i_2$ và khoảng cách giữa hai vân sáng bậc $4$ của hai bức xạ nằm cùng phía so với vân sáng trung tâm.
b) Xác định vị trí gần vân trung tâm nhất tại đó vân sáng của hai bức xạ trùng nhau.

**3.2.** *(1.25 điểm)* Phủ một lớp màng mỏng $\text{MgF}_2$ (chiết suất $n = 1.38$) lên bề mặt thấu kính thủy tinh (chiết suất $n_g = 1.52$) trong không khí ($n_0 = 1$).
a) Chiếu thẳng góc ánh sáng đơn sắc $\lambda = 552\ \text{nm}$. Viết biểu thức hiệu quang lộ giữa hai tia phản xạ và tính bề dày tối thiểu $t_{\min}$ của lớp màng để chống phản xạ (giao thoa cực tiểu).
b) Giữ nguyên hệ vật liệu trên nhưng thay bề dày màng bằng $t = 400\ \text{nm}$ và chiếu thẳng góc ánh sáng trắng ($380\ \text{nm} \le \lambda \le 760\ \text{nm}$). Xác định các bước sóng trong vùng nhìn thấy được phản xạ mạnh nhất và bị triệt tiêu phản xạ.`,
        promptFigure: {
          src: '/figures/phy00002/c5-double-wavelength-overlap.svg',
          alt: 'Sơ đồ chồng chập hai hệ vân giao thoa khe Young của hai bước sóng đơn sắc',
          title: String.raw`Mục 3.1 — Giao thoa Young đồng thời hai bức xạ $\lambda_1$ và $\lambda_2$`,
          caption: String.raw`Hai hệ vân có khoảng vân $i_1, i_2$ tỉ lệ theo bước sóng chồng lên nhau và trùng nhau tuần hoàn trên màn quan sát.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`3.1a: Tính đúng $i_1 = 2.4\ \text{mm}$, $i_2 = 3.2\ \text{mm}$ và $\Delta y_4 = 4(i_2 - i_1) = 3.2\ \text{mm}$`,
            points: 0.65,
          },
          {
            id: 'r2',
            label: String.raw`3.1b: Lập tỷ số $k_1/k_2 = \lambda_2/\lambda_1 = 4/3 \implies k_1 = 4, k_2 = 3 \implies y = 9.6\ \text{mm}$`,
            points: 0.6,
          },
          {
            id: 'r3',
            label: String.raw`3.2a: Xét đúng $1 < 1.38 < 1.52$ (cả hai mặt đều dịch pha $\pi$) $\implies \Delta L = 2nt$, tìm $t_{\min} = \frac{\lambda}{4n} = 100\ \text{nm}$`,
            points: 0.65,
          },
          {
            id: 'r4',
            label: String.raw`3.2b: Tính $2nt = 1104\ \text{nm}$, lọc đúng vùng $[380;\; 760]\ \text{nm}$: cực đại $552\ \text{nm}$ ($k=2$); cực tiểu $736\ \text{nm}$ ($k=1$) và $441.6\ \text{nm}$ ($k=2$)`,
            points: 0.6,
          },
        ],
        thinkingSteps: [
          String.raw`3.1: Dùng $i = \lambda D / a$ (đổi chuẩn đơn vị). Vân sáng trùng nhau: $k_1 \lambda_1 = k_2 \lambda_2 \implies k_1/k_2 = \lambda_2/\lambda_1 = 640/480 = 4/3$, cặp nguyên dương nhỏ nhất là $(4, 3)$.`,
          String.raw`3.2: Kiểm tra thứ tự chiết suất $n_0 = 1 < n = 1.38 < n_g = 1.52$: cả hai tia phản xạ ở mặt trên và mặt dưới đều phản xạ từ môi trường chiết quang hơn nên đều tăng quang lộ thêm $\lambda/2 \implies$ hiệu quang lộ triệt tiêu phần $\lambda/2$, còn $\Delta L = 2nt$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`3.1 — Giao thoa Young với hai bước sóng đồng thời`,
            formula: String.raw`\begin{aligned}
i_1 &= \frac{\lambda_1 D}{a} = \frac{480 \times 10^{-9} \times 2.0}{0.40 \times 10^{-3}} = 2.4 \times 10^{-3}\ \text{m} = 2.4\ \text{mm} \\
i_2 &= \frac{\lambda_2 D}{a} = \frac{640 \times 10^{-9} \times 2.0}{0.40 \times 10^{-3}} = 3.2 \times 10^{-3}\ \text{m} = 3.2\ \text{mm} \\
\Delta y_4 &= |y_{4,2} - y_{4,1}| = 4(i_2 - i_1) = 4(3.2 - 2.4) = 3.2\ \text{mm} \\
k_1 i_1 &= k_2 i_2 \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} = \frac{640}{480} = \frac{4}{3} \implies k_1 = 4,\; k_2 = 3 \\
y_{\min} &= 4 i_1 = 3 i_2 = 9.6\ \text{mm}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3.2 — Màng mỏng chống phản xạ ($n_0 < n < n_g$)`,
            formula: String.raw`\begin{aligned}
L_1 &= L_0 + \frac{\lambda}{2}, \qquad L_2 = L_0 + 2nt + \frac{\lambda}{2} \implies \Delta L = L_2 - L_1 = 2nt \\
\text{(a)}\quad 2nt &= \left(k + \frac{1}{2}\right)\lambda \xrightarrow{k = 0} t_{\min} = \frac{\lambda}{4n} = \frac{552}{4 \times 1.38} = 100\ \text{nm} \\
\text{(b)}\quad 2nt &= 2 \times 1.38 \times 400 = 1104\ \text{nm} \\
\lambda_{\max} &= \frac{1104}{k} \in [380;\; 760]\ \text{nm} \implies k = 2:\; \lambda = 552\ \text{nm} \\
\lambda_{\min} &= \frac{1104}{k + 0.5} \in [380;\; 760]\ \text{nm} \implies \begin{cases} k = 1:\; \lambda = 736\ \text{nm} \\ k = 2:\; \lambda = 441.6\ \text{nm} \end{cases}
\end{aligned}`,
            condition: String.raw`Với (b): $\lambda_{\max}$ ứng với điều kiện giao thoa cực đại ($2nt = k\lambda$) và $\lambda_{\min}$ ứng với giao thoa cực tiểu ($2nt = (k + \tfrac{1}{2})\lambda$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ lớp phủ chống phản xạ MgF2 trên thấu kính thủy tinh với hai lần đảo pha',
            title: String.raw`Minh họa Mục 3.2 — Lớp phủ chống phản xạ $\text{MgF}_2$ ($1 < 1.38 < 1.52$)`,
            caption: String.raw`Cả mặt trên và mặt dưới đều đổi pha $\pi$, do đó $\Delta L = 2nt$ (triệt tiêu phản xạ tại $2nt = (k + \frac{1}{2})\lambda$).`,
          },
        ],
        pitfalls: [
          String.raw`Áp dụng nhầm $\Delta L = 2nt - \lambda/2$ (chỉ đúng khi màng nằm trong không khí hai phía hoặc trên nền chiết suất nhỏ hơn màng).`,
          String.raw`Thay $k = 1$ thay vì $k = 0$ vào $2nt = (k + \tfrac{1}{2})\lambda$ khi tìm bề dày tối thiểu chống phản xạ.`,
        ],
        relatedTopicId: 'PHY00002-c5-t3',
        sourceTag: 'Đề Tổng hợp #01 · Chương 5 (chuẩn ma trận 2024–2026)',
      },
      {
        id: 'phy00002-synth1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Chương 6: Nhiễu xạ ánh sáng',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`**4.1.** *(1.25 điểm)* Chiếu chùm ánh sáng đơn sắc có bước sóng $\lambda = 540\ \text{nm}$ thẳng góc tới một khe hẹp có bề rộng $a = 0.18\ \text{mm}$. Màn quan sát đặt cách khe một đoạn $D = 1.5\ \text{m}$.
a) Tính bề rộng của cực đại nhiễu xạ trung tâm và bề rộng của cực đại nhiễu xạ bậc $1$ trên màn.
b) Trong vùng góc nhiễu xạ $-6^\circ < \theta < +6^\circ$ có bao nhiêu cực tiểu và bao nhiêu cực đại nhiễu xạ quan sát được trên màn?

**4.2.** *(0.75 điểm)* Chiếu thẳng góc chùm sáng có bước sóng $\lambda = 540\ \text{nm}$ lên một cách tử nhiễu xạ có mật độ $5000$ vạch/cm. Xác định góc nhiễu xạ của cực đại chính bậc $2$ và tổng số vạch cực đại chính tối đa quan sát được trên màn.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a',
          title: String.raw`Mục 4.1 — Nhiễu xạ Fraunhofer qua một khe hẹp`,
          caption: String.raw`Sơ đồ chùm sáng đơn sắc chiếu vuông góc vào khe hẹp bề rộng $a$ và phân bố cường độ trên màn cách khe $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`4.1a: Tính đúng $\Delta y_0 = \frac{2\lambda D}{a} = 9.0\ \text{mm}$ và $\Delta y_1 = \frac{\lambda D}{a} = 4.5\ \text{mm}$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`4.1b: Tính $\frac{a\sin 6^\circ}{\lambda} \approx 34.84 \implies$ $68$ cực tiểu ($|k| \le 34$) và $69$ cực đại ($1$ trung tâm $+ 2 \times 34$ cực đại phụ do $34.5 < 34.84$)`,
            points: 0.65,
          },
          {
            id: 'r3',
            label: String.raw`4.2: Tính chu kỳ cách tử $d = 2.0\ \mu\text{m}$, góc bậc 2 $\theta_2 \approx 32.68^\circ$ và tổng số cực đại chính $N = 2(3) + 1 = 7$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`4.1: Nhớ cực đại trung tâm rộng gấp đôi cực đại bậc $k \ge 1$. Khi đếm cực đại nhiễu xạ trong $(-6^\circ, +6^\circ)$, kiểm tra cẩn thận điều kiện cực đại phụ $(k + \tfrac{1}{2})\lambda < a\sin 6^\circ$: $34.5 < 34.843 < 35.5 \implies k_{\max} = 34 \implies 2(34) + 1 = 69$ cực đại!`,
          String.raw`4.2: Chu kỳ cách tử $d = \frac{1\ \text{cm}}{5000} = 2.0 \times 10^{-6}\ \text{m} = 2.0\ \mu\text{m}$. Điều kiện cực đại chính cách tử: $d\sin\theta = k\lambda$ (trái với khe đơn nơi $a\sin\theta = k\lambda$ là cực tiểu!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`4.1 — Nhiễu xạ Fraunhofer qua một khe hẹp`,
            formula: String.raw`\begin{aligned}
\Delta y_0 &= \frac{2\lambda D}{a} = \frac{2 \times 540 \times 10^{-9} \times 1.5}{0.18 \times 10^{-3}} = 9.0 \times 10^{-3}\ \text{m} = 9.0\ \text{mm} \\
\Delta y_1 &= \frac{\lambda D}{a} = \frac{\Delta y_0}{2} = 4.5\ \text{mm} \\
\frac{a\sin 6^\circ}{\lambda} &= \frac{0.18 \times 10^{-3} \times \sin 6^\circ}{540 \times 10^{-9}} \approx 34.843 \\
|k| &< 34.843 \implies k \in \{\pm 1, \dots, \pm 34\} \implies N_{\min} = 2 \times 34 = 68 \\
k + 0.5 &< 34.843 \implies k \in \{1, \dots, 34\} \implies N_{\max} = 1 + 2 \times 34 = 69
\end{aligned}`,
            condition: String.raw`$N_{\min} = 68$ cực tiểu nhiễu xạ; $N_{\max} = 69$ cực đại nhiễu xạ ($1$ cực đại trung tâm $+ 2 \times 34$ cực đại phụ).`,
          },
          {
            type: 'formula',
            title: String.raw`4.2 — Cách tử nhiễu xạ`,
            formula: String.raw`\begin{aligned}
d &= \frac{1\ \text{cm}}{5000} = \frac{10^{-2}}{5000} = 2.0 \times 10^{-6}\ \text{m} = 2.0\ \mu\text{m} \\
\sin\theta_2 &= \frac{2\lambda}{d} = \frac{2 \times 0.54}{2.0} = 0.54 \implies \theta_2 = \arcsin(0.54) \approx 32.68^\circ \\
|k| &< \frac{d}{\lambda} = \frac{2.0}{0.54} \approx 3.704 \implies k \in \{0, \pm 1, \pm 2, \pm 3\} \implies N = 2 \times 3 + 1 = 7
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-diffraction-grating.svg',
            alt: 'Sơ đồ cách tử nhiễu xạ chu kỳ d và phổ cực đại chính',
            title: String.raw`Minh họa Mục 4.2 — Cách tử nhiễu xạ $d = 2.0\ \mu\text{m}$`,
            caption: String.raw`Các cực đại chính sắc nét thỏa mãn $d\sin\theta = k\lambda$ với $k \in \{0, \pm 1, \pm 2, \pm 3\}$ ($7$ vạch).`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm điều kiện cực tiểu của khe đơn ($a\sin\theta = k\lambda$) sang cực đại của cách tử ($d\sin\theta = k\lambda$).`,
          String.raw`Quên cộng thêm cực đại trung tâm ($k = 0$) khi tính tổng số cực đại nhiễu xạ.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề Tổng hợp #01 · Chương 6 (chuẩn ma trận 2024–2026)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ TỔNG HỢP DỰ ĐOÁN #02 — NÂNG CAO & BẪY ĐIỂN HÌNH CK 50% (CH.3–6)
  // Cấu trúc: 4 câu tự luận (3.0 + 2.5 + 2.5 + 2.0 = 10.0đ) · 90 phút
  // Bao phủ các dạng biến thể mạnh trong kho đề 2017–2026
  // =========================================================================
  {
    id: 'mock-PHY00002-synth-2',
    subjectCode: 'PHY00002',
    title: 'Đề Tổng hợp Dự đoán #02 — Biến thể Nâng cao CK 50% (Ch.3–6)',
    subtitle:
      '4 câu tự luận luyện sâu các dạng hay gây mất điểm (2 vòng đồng trục & tích phân lực từ · Khung xoay/B biến thiên & Solenoid xả dòng · Nêm không khí & Vân tròn Newton · Vùng màn khe đơn & Lỗ tròn Fresnel)',
    yearLabel: 'Đề Tổng hợp · Chuẩn Phạm vi CK 50% (Ch.3–6)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề Tổng hợp Dự đoán #02 (Phạm vi CK 50%: Ch.3, 4, 5, 6)** — tổng hợp các biến thể đòi hỏi thiết lập tích phân lực từ, phân biệt năng lượng từ trường còn lại vs đã tỏa nhiệt khi ngắt mạch $RL$, nêm không khí, vân tròn Newton và lỗ tròn Fresnel từng xuất hiện trong các kỳ thi HCMUS 2017–2026.`,
      String.raw`Thời gian **90 phút**, **4 câu tự luận** ($3.0 + 2.5 + 2.5 + 2.0 = 10.0$ điểm), được dùng **02 tờ A4 viết tay** và máy tính cầm tay.`,
      String.raw`Lấy $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$; chú ý đơn vị góc $\text{rad}$ khi tính hàm lượng giác theo thời gian $\omega t$.`,
    ],
    questions: [
      {
        id: 'phy00002-synth2-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Chương 3: Vòng dây đồng trục & Tích phân lực Ampère',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`**1.1.** *(1.5 điểm)* Hai vòng dây tròn đồng trục, song song, bán kính $R_1 = 8.0\ \text{cm}$ và $R_2 = 16\ \text{cm}$, có tâm $O_1, O_2$ cách nhau $d = O_1 O_2 = 24\ \text{cm}$. Cho dòng điện $I_1 = 12\ \text{A}$ và $I_2 = 6.0\ \text{A}$ chạy **ngược chiều** nhau qua hai vòng dây. Tính độ lớn cảm ứng từ tổng hợp tại điểm $M$ nằm trên trục chung, ở phía ngoài $O_2$ (không nằm giữa $O_1, O_2$) và cách $O_2$ một đoạn $x = 30\ \text{cm}$.

**1.2.** *(1.5 điểm)* Một dây dẫn thẳng dài vô hạn đặt thẳng đứng mang dòng điện $I_1 = 15\ \text{A}$ hướng **lên trên**. Đặt một đoạn dây thẳng $AB$ dài $l = 20\ \text{cm}$ mang dòng điện $I_2 = 4.0\ \text{A}$ đồng phẳng và **vuông góc** với dây $I_1$, đầu gần $A$ cách dây $I_1$ khoảng $d = 10\ \text{cm}$, chiều dòng $I_2$ đi từ $A$ sang $B$ (hướng sang phải, ra xa dây $I_1$). Dùng phương pháp tích phân tính độ lớn và xác định chiều lực từ tổng hợp do $I_1$ tác dụng lên đoạn dây $AB$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn mang dòng điện và điểm khảo sát nằm trên trục đối xứng',
          title: String.raw`Mục 1.1 — Cảm ứng từ trên trục của vòng dây tròn`,
          caption: String.raw`Sơ đồ tham khảo cảm ứng từ trên trục đối xứng của vòng dây tròn; áp dụng nguyên lý chồng chất cho hai vòng đồng trục ngược chiều.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`1.1: Xác định đúng $x_1 = d + x = 54\ \text{cm}$, $x_2 = 30\ \text{cm}$ và tính $B_1 \approx 2.966 \times 10^{-7}\ \text{T}$, $B_2 \approx 2.455 \times 10^{-6}\ \text{T}$`,
            points: 1.0,
          },
          {
            id: 'r2',
            label: String.raw`1.1: Do hai dòng ngược chiều nên $B_M = |B_2 - B_1| \approx 2.159 \times 10^{-6}\ \text{T}$ (cùng chiều $\vec{B}_2$)`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`1.2: Lập đúng vi phân lực $dF = \frac{\mu_0 I_1 I_2}{2\pi r}dr$ và lấy tích phân từ $r = d$ đến $r = d + l$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`1.2: Tính chính xác $F = \frac{\mu_0 I_1 I_2}{2\pi}\ln\frac{d+l}{d} \approx 1.318 \times 10^{-5}\ \text{N}$ và xác định chiều **hướng lên trên** (song song cùng chiều $I_1$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`1.1: Công thức cảm ứng từ trên trục vòng dây tròn: $B = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$. Vì $M$ nằm phía ngoài $O_2$ nên khoảng cách tới $O_1$ là $x_1 = d + x = 54\ \text{cm}$. Hai vòng dòng ngược chiều $\implies \vec{B}_1, \vec{B}_2$ ngược chiều trên toàn trục.`,
          String.raw`1.2: Dọc theo đoạn $AB$ vuông góc $I_1$, độ lớn $B_1(r) = \frac{\mu_0 I_1}{2\pi r}$ không đều nên bắt buộc phải chia phần tử $dr$ và tích phân từ $d$ tới $d + l$. Tại vùng bên phải $I_1$, $\vec{B}_1\otimes$, $\vec{I}_2$ sang phải $\implies$ lực Ampère $d\vec{F} = I_2 (d\vec{l} \times \vec{B}_1)$ hướng thẳng đứng lên trên.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1.1 — Cảm ứng từ của hai vòng tròn đồng trục ngược chiều`,
            formula: String.raw`\begin{aligned}
x_1 &= d + x = 0.24 + 0.30 = 0.54\ \text{m}, \qquad x_2 = 0.30\ \text{m} \\
B_1 &= \frac{\mu_0 I_1 R_1^2}{2(R_1^2 + x_1^2)^{3/2}} = \frac{4\pi \times 10^{-7} \times 12 \times 0.08^2}{2(0.08^2 + 0.54^2)^{3/2}} \approx 2.966 \times 10^{-7}\ \text{T} \\
B_2 &= \frac{\mu_0 I_2 R_2^2}{2(R_2^2 + x_2^2)^{3/2}} = \frac{4\pi \times 10^{-7} \times 6.0 \times 0.16^2}{2(0.16^2 + 0.30^2)^{3/2}} \approx 2.455 \times 10^{-6}\ \text{T} \\
B_M &= |B_2 - B_1| \approx 2.4555 \times 10^{-6} - 0.2966 \times 10^{-6} \approx 2.159 \times 10^{-6}\ \text{T}
\end{aligned}`,
            condition: String.raw`$\vec{B}_M$ hướng cùng chiều với $\vec{B}_2$.`,
          },
          {
            type: 'formula',
            title: String.raw`1.2 — Tích phân lực từ tác dụng lên đoạn dây vuông góc $I_1$`,
            formula: String.raw`\begin{aligned}
dF &= I_2\, B_1(r)\, dr = \frac{\mu_0 I_1 I_2}{2\pi r}\, dr \\
F &= \int_{d}^{d+l} \frac{\mu_0 I_1 I_2}{2\pi r}\, dr = \frac{\mu_0 I_1 I_2}{2\pi} \ln\!\left(\frac{d + l}{d}\right) \\
&= (2 \times 10^{-7})(15)(4.0)\ln\!\left(\frac{10 + 20}{10}\right) = 1.2 \times 10^{-5} \ln 3 \approx 1.318 \times 10^{-5}\ \text{N}
\end{aligned}`,
            condition: String.raw`Quy tắc bàn tay trái: $\vec{B}_1 \otimes$ (tại vùng bên phải $I_1$), dòng $I_2$ từ $A$ sang $B$ (sang phải) $\implies \vec{F}$ hướng **lên trên** (song song và cùng chiều $I_1$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-ampere-force-parallel.svg',
            alt: 'Sơ đồ tham khảo lực từ Ampère trong từ trường không đều của dây dẫn thẳng dài I1',
            title: String.raw`Minh họa Mục 1.2 — Từ trường $B_1(r) \propto 1/r$ và lực từ Ampère`,
            caption: String.raw`Khi đoạn $AB$ đặt vuông góc đồng phẳng với dây dài $I_1$, từ trường giảm dần theo $1/r$ nên phải tích phân $dF = I_2 B_1(r)\,dr$ từ $d$ đến $d + l$.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $B_1$ tại trung điểm đoạn $AB$ vào $F = I_2 l B_1$ thay vì tích phân $\ln\!\left(\frac{d+l}{d}\right)$.`,
          String.raw`Quên cộng $d$ vào $x$ khi tính khoảng cách từ $O_1$ đến $M$ ($x_1 = 54\ \text{cm}$, không phải $30\ \text{cm}$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề Tổng hợp #02 · Chương 3 (chuẩn ma trận 2024–2026)',
      },
      {
        id: 'phy00002-synth2-q2',
        number: 2,
        section: 'Câu 2 (2.5 điểm) — Chương 4: Từ trường biến thiên & Solenoid xả năng lượng',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`**2.1.** *(1.25 điểm)* Một cuộn dây phẳng gồm $N = 50$ vòng hình chữ nhật kích thước $a = 12\ \text{cm}$, $b = 15\ \text{cm}$, có điện trở tổng cộng $R = 9.0\ \Omega$, đặt trong từ trường đều sao cho đường sức hợp với pháp vector của mặt phẳng khung góc $60^\circ$. Cảm ứng từ biến thiên theo quy luật $B(t) = 0.40 \cos(50\pi t)\ (\text{T})$ ($t$ tính bằng giây). Tính từ thông cực đại $\Phi_{m,\max}$, suất điện động cảm ứng tại thời điểm $t = 0.01\ \text{s}$ và cường độ dòng điện cảm ứng cực đại $I_{c,\max}$.

**2.2.** *(1.25 điểm)* Một ống dây solenoid dài $l = 40\ \text{cm}$, tiết diện ngang $S = 5.0\ \text{cm}^2$, gồm $N = 800$ vòng dây (lõi không khí), mắc nối tiếp với điện trở $R = 5.0\ \Omega$ và nguồn $\varepsilon = 25\ \text{V}$.
a) Tính hệ số tự cảm $L$ và hằng số thời gian $\tau_L$.
b) Sau khi dòng điện ổn định ở $I_0 = \varepsilon/R$, chuyển khóa để ngắt nguồn và cho cuộn dây xả dòng qua điện trở $R$ theo quy luật $i(t) = I_0 e^{-t/\tau_L}$. Tính suất điện động tự cảm $\varepsilon_{tc}$ tại $t = 0.5\tau_L$, năng lượng từ trường còn lại $W_m(2\tau_L)$ trong ống dây và phần năng lượng $\Delta W$ thực sự đã tỏa nhiệt trên $R$ trong khoảng $[0;\; 2\tau_L]$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-faraday-lenz-loop.svg',
          alt: 'Sơ đồ định luật Faraday-Lenz cho cuộn dây phẳng đặt trong từ trường biến thiên',
          title: String.raw`Mục 2.1 — Cuộn dây phẳng trong từ trường biến thiên $B(t) = 0.40\cos(50\pi t)$`,
          caption: String.raw`Sơ đồ tham khảo định luật Faraday–Lenz khi từ trường xuyên qua cuộn dây thay đổi điều hòa theo thời gian.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`2.1: Tính $S = 0.018\ \text{m}^2$, $\Phi_{m,\max} = N B_0 S \cos 60^\circ = 0.18\ \text{Wb}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`2.1: Đạo hàm đúng $\varepsilon_c(t) = 9\pi\sin(50\pi t)$, tính $\varepsilon_c(0.01) = 9\pi \approx 28.27\ \text{V}$ và $I_{c,\max} = \pi \approx 3.142\ \text{A}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`2.2a: Tính $L = \mu_0 N^2 S / l \approx 1.005\ \text{mH}$ và $\tau_L = L/R \approx 201.1\ \mu\text{s}$`,
            points: 0.6,
          },
          {
            id: 'r4',
            label: String.raw`2.2b: Tính $\varepsilon_{tc}(0.5\tau_L) = 25 e^{-0.5} \approx 15.16\ \text{V}$, $W_m(2\tau_L) \approx 0.230\ \text{mJ}$ và $\Delta W = W_0 - W_m(2\tau_L) \approx 12.34\ \text{mJ}$`,
            points: 0.65,
          },
        ],
        thinkingSteps: [
          String.raw`2.1: Chú ý đề cho góc giữa $\vec{B}$ và **pháp vector** $\vec{n}$ là $60^\circ \implies$ nhân $\cos 60^\circ = 0.5$ (nếu đề cho góc với mặt phẳng khung mới dùng $\sin$). Nhớ để máy tính ở chế độ RAD khi thế $50\pi(0.01) = \pi/2\ \text{rad}$.`,
          String.raw`2.2: Đổi $S = 5.0\ \text{cm}^2 = 5.0 \times 10^{-4}\ \text{m}^2$. Khi xả dòng, phân biệt rạch ròi năng lượng còn lưu giữ $W_m(t) = \frac{1}{2}L i(t)^2 = W_0 e^{-2t/\tau_L}$ (công thức slide Bài giảng Ch.4 dùng trực tiếp) với năng lượng đã tỏa nhiệt $\Delta W = W_0 - W_m(t) = W_0(1 - e^{-2t/\tau_L})$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`2.1 — Định luật Faraday cho cuộn dây chữ nhật`,
            formula: String.raw`\begin{aligned}
S &= a b = 0.12 \times 0.15 = 0.018\ \text{m}^2 \\
\Phi_{m,\max} &= N B_0 S \cos 60^\circ = 50 \times 0.40 \times 0.018 \times 0.5 = 0.18\ \text{Wb} \\
\varepsilon_c(t) &= -\frac{d\Phi_m}{dt} = 0.18 \times 50\pi \sin(50\pi t) = 9\pi \sin(50\pi t)\ (\text{V}) \\
\varepsilon_c(0.01) &= 9\pi \sin\!\left(\frac{\pi}{2}\right) = 9\pi \approx 28.27\ \text{V} \\
I_{c,\max} &= \frac{\varepsilon_{c,\max}}{R} = \frac{9\pi}{9.0} = \pi \approx 3.142\ \text{A}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2.2 — Hệ số tự cảm và xả năng lượng từ trường trong solenoid`,
            formula: String.raw`\begin{aligned}
L &= \mu_0 \frac{N^2 S}{l} = (4\pi \times 10^{-7}) \frac{800^2 \times 5.0 \times 10^{-4}}{0.40} = 0.32\pi \times 10^{-3} \approx 1.005\ \text{mH} \\
\tau_L &= \frac{L}{R} \approx \frac{1.0053 \times 10^{-3}}{5.0} \approx 2.011 \times 10^{-4}\ \text{s} \approx 201.1\ \mu\text{s} \\
\varepsilon_{tc}(0.5\tau_L) &= -L\frac{di}{dt} = \varepsilon e^{-0.5} = 25 e^{-0.5} \approx 15.16\ \text{V} \\
W_0 &= \frac{1}{2} L I_0^2 = \frac{1}{2}(1.0053 \times 10^{-3})(5.0)^2 \approx 12.566\ \text{mJ} \\
W_m(2\tau_L) &= W_0 e^{-4} \approx 0.230\ \text{mJ}, \qquad \Delta W = W_0\left(1 - e^{-4}\right) \approx 12.34\ \text{mJ}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-rl-circuit-transient.svg',
            alt: 'Sơ đồ mạch RL và đồ thị quá độ xả dòng hàm mũ qua điện trở R',
            title: String.raw`Minh họa Mục 2.2 — Quá trình xả dòng $i(t) = I_0 e^{-t/\tau_L}$ trong mạch $RL$`,
            caption: String.raw`Khi ngắt nguồn nối tắt qua $R$, dòng điện suy giảm theo hàm mũ $e^{-t/\tau_L}$ và năng lượng từ trường giảm theo $e^{-2t/\tau_L}$.`,
          },
        ],
        pitfalls: [
          String.raw`Đổi sai $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$ thành $10^{-2}\ \text{m}^2$ khi tính $L$ của solenoid.`,
          String.raw`Bấm $\sin(50\pi \times 0.01)$ ở chế độ DEG thay vì RAD.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề Tổng hợp #02 · Chương 4 (chuẩn ma trận 2024–2026)',
      },
      {
        id: 'phy00002-synth2-q3',
        number: 3,
        section: 'Câu 3 (2.5 điểm) — Chương 5: Nêm không khí & Vân tròn Newton',
        kind: 'written',
        points: 2.5,
        prompt: String.raw`**3.1.** *(1.25 điểm)* Chiếu thẳng góc chùm sáng đơn sắc bước sóng $\lambda = 560\ \text{nm}$ lên mặt của một nêm không khí. Quan sát ánh sáng phản xạ, người ta đo được $11$ vân tối liên tiếp nằm trên một đoạn dài $5.0\ \text{mm}$.
a) Tính khoảng vân $i$ và góc nghiêng $\alpha$ giữa hai mặt nêm.
b) Nếu đổ đầy chất lỏng trong suốt chiết suất $n = 1.40$ vào khe nêm (chiết suất chất lỏng nhỏ hơn thủy tinh), tính khoảng vân mới $i'$.

**3.2.** *(1.25 điểm)* Trong hệ vân tròn Newton trong không khí, thấu kính phẳng–lồi có bán kính cong $R = 8.0\ \text{m}$ tiếp xúc với bản thủy tinh phẳng. Chiếu thẳng góc ánh sáng đơn sắc bước sóng $\lambda = 600\ \text{nm}$ (vân tối ở tâm là vân tối số $0$).
a) Tính bán kính vân tối thứ $4$ và bán kính vân sáng thứ $4$ quan sát được bằng tia phản xạ.
b) Đổ đầy nước chiết suất $n = 4/3$ vào khe giữa thấu kính và bản phẳng. Tính bán kính vân tối thứ $4$ khi đó.`,
        promptFigure: {
          src: '/figures/phy00002/c5-air-wedge.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên nêm không khí góc nghiêng nhỏ alpha',
          title: String.raw`Mục 3.1 — Giao thoa trên nêm không khí góc nghiêng $\alpha$`,
          caption: String.raw`Sơ đồ nêm không khí tạo bởi hai mặt phẳng nghiêng góc nhỏ $\alpha$ và hệ vân giao thoa phản xạ song song cách đều.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`3.1a: Nhận diện $11$ vân tối liên tiếp chứa $10$ khoảng vân $\implies i = 0.50\ \text{mm}$, góc nêm $\alpha = \frac{\lambda}{2i} = 5.6 \times 10^{-4}\ \text{rad}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`3.1b: Tính đúng khoảng vân trong chất lỏng $i' = i/n \approx 0.357\ \text{mm}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`3.2a: Áp dụng đúng quy ước slide HCMUS: vân tối thứ 4 ($k=4$) $r_{t4} = \sqrt{4R\lambda} \approx 4.382\ \text{mm}$; vân sáng thứ 4 ($k=3$) $r_{s4} = \sqrt{3.5 R\lambda} \approx 4.099\ \text{mm}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`3.2b: Đổ nước chiết suất $n = 4/3 \implies r'_{t4} = \sqrt{4R\lambda/n} \approx 3.795\ \text{mm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`3.1: Cẩn thận "11 vân tối liên tiếp" chỉ có $11 - 1 = 10$ khoảng vân! Với nêm chứa môi trường chiết suất $n$, khoảng vân $i' = \frac{\lambda}{2n\alpha} = \frac{i}{n}$.`,
          String.raw`3.2: Theo Bài giảng Chương 5 HCMUS (Ví dụ 7 & 8): vân tối thứ $k$ có $r_k = \sqrt{k R\lambda}$ ($k = 0$ là tâm tối, nên vân tối thứ 4 là $k = 4$), còn vân sáng có $r_k = \sqrt{(k + \tfrac{1}{2})R\lambda}$ với $k = 0$ là vân sáng thứ 1, nên vân sáng thứ 4 ứng với $k = 3$ ($k + \tfrac{1}{2} = 3.5$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`3.1 — Giao thoa trên nêm không khí và nêm chất lỏng`,
            formula: String.raw`\begin{aligned}
10\, i &= 5.0\ \text{mm} \implies i = 0.50\ \text{mm} = 5.0 \times 10^{-4}\ \text{m} \\
i &= \frac{\lambda}{2\alpha} \implies \alpha = \frac{\lambda}{2i} = \frac{560 \times 10^{-9}}{2 \times 5.0 \times 10^{-4}} = 5.6 \times 10^{-4}\ \text{rad} \approx 1.93' \\
i' &= \frac{\lambda}{2 n \alpha} = \frac{i}{n} = \frac{0.50}{1.40} \approx 0.357\ \text{mm}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`3.2 — Bán kính vân tròn Newton trong không khí và trong nước`,
            formula: String.raw`\begin{aligned}
r_{t4} &= \sqrt{4 R \lambda} = \sqrt{4 \times 8.0 \times 600 \times 10^{-9}} \approx 4.382 \times 10^{-3}\ \text{m} = 4.382\ \text{mm} \\
r_{s4} &= \sqrt{\left(3 + \frac{1}{2}\right) R \lambda} = \sqrt{3.5 \times 8.0 \times 600 \times 10^{-9}} \approx 4.099 \times 10^{-3}\ \text{m} = 4.099\ \text{mm} \\
r'_{t4} &= \sqrt{\frac{4 R \lambda}{n}} = \sqrt{\frac{4 \times 8.0 \times 600 \times 10^{-9}}{4/3}} = \sqrt{3 \times 8.0 \times 600 \times 10^{-9}} \approx 3.795\ \text{mm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-newton-rings.svg',
            alt: 'Sơ đồ hệ vân tròn Newton với thấu kính phẳng-lồi bán kính cong R trên bản thủy tinh phẳng',
            title: String.raw`Minh họa Mục 3.2 — Hệ vân tròn Newton (tâm tối $k = 0$)`,
            caption: String.raw`Khi đổ nước chiết suất $n = 4/3 < n_{\text{glass}}$ vào khe, bán kính các vòng vân co lại theo hệ số $1/\sqrt{n}$.`,
          },
        ],
        pitfalls: [
          String.raw`Chia cho $11$ thay vì $10$ khi đề cho khoảng cách giữa $11$ vân liên tiếp.`,
          String.raw`Thay $k = 4$ (tức $4.5$) vào công thức vân sáng thứ $4$ thay vì $k = 3$ ($3.5$, vì vân sáng thứ $1$ ứng với $k = 0$).`,
        ],
        relatedTopicId: 'PHY00002-c5-t4',
        sourceTag: 'Đề Tổng hợp #02 · Chương 5 (chuẩn ma trận 2024–2026)',
      },
      {
        id: 'phy00002-synth2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Chương 6: Vùng quan sát khe đơn & Lỗ tròn Fresnel',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`**4.1.** *(1.25 điểm)* Chiếu ánh sáng đơn sắc bước sóng $\lambda = 600\ \text{nm}$ thẳng góc vào một khe hẹp bề rộng $a = 0.24\ \text{mm}$, màn quan sát đặt cách khe $D = 1.2\ \text{m}$. Xét vùng quan sát đối xứng trên màn từ $y = -10.0\ \text{mm}$ đến $y = +10.0\ \text{mm}$ quanh cực đại trung tâm.
a) Tại điểm $M$ có tọa độ $y_M = 7.5\ \text{mm}$ ta quan sát thấy cực đại hay cực tiểu nhiễu xạ, bậc mấy?
b) Đếm tổng số cực tiểu và cực đại nhiễu xạ quan sát được trong vùng $[-10.0\ \text{mm};\; +10.0\ \text{mm}]$.

**4.2.** *(0.75 điểm)* Một màn chắn có lỗ tròn đường kính $d = 2.0\ \text{mm}$ đặt giữa nguồn sáng điểm đơn sắc ($\lambda = 0.50\ \mu\text{m}$) và màn quan sát, cách nguồn $a_1 = 1.0\ \text{m}$ và cách màn $b_1 = 1.0\ \text{m}$.
a) Tính số đới cầu Fresnel $k$ chứa trong lỗ tròn và cho biết tâm ảnh nhiễu xạ trên màn sáng hay tối.
b) Giữ nguyên nguồn và màn chắn, cần dịch chuyển màn quan sát ra cách lỗ tròn khoảng $b_2$ bằng bao nhiêu để lỗ tròn chứa đúng $k = 3$ đới cầu Fresnel (tâm sáng)?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và phân bố cực đại cực tiểu trên màn',
          title: String.raw`Mục 4.1 — Nhiễu xạ Fraunhofer qua một khe hẹp`,
          caption: String.raw`Phân bố cường độ nhiễu xạ khe đơn đối xứng trên màn quan sát đặt cách khe đoạn $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`4.1a: Tính bước vân $\frac{\lambda D}{a} = 3.0\ \text{mm}$, lập tỷ số $\frac{y_M}{\lambda D/a} = 2.5 = 2 + \frac{1}{2} \implies$ cực đại nhiễu xạ bậc $2$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`4.1b: Trong $[-10;\; +10]\ \text{mm}$ ($\frac{10}{3} \approx 3.333$): $6$ cực tiểu ($k = \pm 1, \pm 2, \pm 3$) và $5$ cực đại ($1$ trung tâm + cực đại bậc $\pm 1, \pm 2$)`,
            points: 0.65,
          },
          {
            id: 'r3',
            label: String.raw`4.2: Tính $r = 1.0\ \text{mm}$, $k = \frac{r^2}{\lambda}(\frac{1}{a_1} + \frac{1}{b_1}) = 4$ (chẵn $\implies$ tâm tối) và giải $k = 3 \implies b_2 = 2.0\ \text{m}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`4.1: Vì $y \ll D$ ($10\ \text{mm} \ll 1.2\ \text{m}$), dùng $y_k = k\frac{\lambda D}{a}$ cho cực tiểu và $y_k \approx (k + \tfrac{1}{2})\frac{\lambda D}{a}$ cho cực đại phụ ($k \ge 1$). Kiểm tra $k = 3$: cực đại phụ bậc $3$ ở $3.5 \times 3.0 = 10.5\ \text{mm} > 10.0\ \text{mm}$ nên nằm NGOÀI vùng quan sát!`,
          String.raw`4.2: Công thức số đới Fresnel cho lỗ tròn bán kính $r = d/2$ với nguồn điểm cách $a_1$ và màn cách $b_1$: $k = \frac{r^2}{\lambda}\left(\frac{1}{a_1} + \frac{1}{b_1}\right)$. Số đới chẵn $\implies$ tâm tối; số đới lẻ $\implies$ tâm sáng.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`4.1 — Vị trí cực đại/cực tiểu và đếm vân trong vùng $[-10;\; +10]\ \text{mm}$`,
            formula: String.raw`\begin{aligned}
\delta &= \frac{\lambda D}{a} = \frac{600 \times 10^{-9} \times 1.2}{0.24 \times 10^{-3}} = 3.0 \times 10^{-3}\ \text{m} = 3.0\ \text{mm} \\
\frac{y_M}{\delta} &= \frac{7.5}{3.0} = 2.5 = 2 + \frac{1}{2} \\
|k|\delta &\le 10.0 \implies |k| \le 3.333 \implies k \in \{\pm 1, \pm 2, \pm 3\} \implies N_{\min} = 6 \\
(k + 0.5)\delta &\le 10.0 \implies k \le 2.833 \implies k \in \{1, 2\} \implies N_{\max} = 1 + 2 \times 2 = 5
\end{aligned}`,
            condition: String.raw`Tại $y_M = 7.5\ \text{mm}$ ($y_M/\delta = 2.5$) là **cực đại nhiễu xạ bậc $2$**. Trong $[-10;\; +10]\ \text{mm}$ có $6$ cực tiểu và $5$ cực đại ($1$ trung tâm + $4$ phụ).`,
          },
          {
            type: 'formula',
            title: String.raw`4.2 — Nhiễu xạ Fresnel qua lỗ tròn`,
            formula: String.raw`\begin{aligned}
r &= \frac{d}{2} = 1.0\ \text{mm} = 1.0 \times 10^{-3}\ \text{m} \\
k &= \frac{r^2}{\lambda}\left(\frac{1}{a_1} + \frac{1}{b_1}\right) = \frac{(1.0 \times 10^{-3})^2}{0.50 \times 10^{-6}}\left(\frac{1}{1.0} + \frac{1}{1.0}\right) = 2 \times 2 = 4 \\
k &= 3 \implies 3 = \frac{(1.0 \times 10^{-3})^2}{0.50 \times 10^{-6}}\left(1 + \frac{1}{b_2}\right) \implies 1 + \frac{1}{b_2} = 1.5 \implies b_2 = 2.0\ \text{m}
\end{aligned}`,
            condition: String.raw`Với $k = 4$ (số chẵn), tâm ảnh nhiễu xạ là **điểm tối**; dịch màn ra $b_2 = 2.0\ \text{m}$ cho $k = 3$ (lẻ, tâm sáng).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fresnel-zones.svg',
            alt: 'Sơ đồ chia đới cầu Fresnel qua lỗ tròn và giản đồ biên độ xen kẽ',
            title: String.raw`Minh họa Mục 4.2 — Phương pháp đới cầu Fresnel qua lỗ tròn`,
            caption: String.raw`Số đới cầu $k$ chẵn ($k = 4$) làm biên độ khử nhau từng đôi cho tâm tối; $k$ lẻ ($k = 3$) cho tâm sáng.`,
          },
        ],
        pitfalls: [
          String.raw`Thay đường kính $d = 2.0\ \text{mm}$ thay vì bán kính $r = d/2 = 1.0\ \text{mm}$ vào công thức đới cầu Fresnel (sai gấp $4$ lần!).`,
          String.raw`Đếm nhầm cực đại bậc $3$ vào vùng $[-10;\; +10]\ \text{mm}$ dù vị trí của nó ở $10.5\ \text{mm} > 10.0\ \text{mm}$.`,
        ],
        relatedTopicId: 'PHY00002-c6-t2',
        sourceTag: 'Đề Tổng hợp #02 · Chương 6 (chuẩn ma trận 2024–2026)',
      },
    ],
  },
];
