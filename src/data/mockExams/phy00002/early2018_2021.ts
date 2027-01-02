import type { MockExam } from '../../../types/exam';

export const phy00002Early20182021Exams: MockExam[] = [
  // =========================================================================
  // ĐỀ 1 — CK HK1 2020–2021 (27/01/2021 · 60 phút · 5 câu × 2.0đ = 10.0đ)
  // Mã lưu trữ: CK20211-PHY00002 · Ảnh gốc: page-11.png, page-12.png
  // =========================================================================
  {
    id: 'mock-PHY00002-2020-2021-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ HK1 · 2020–2021 — Vật lý đại cương 2',
    subtitle: '5 câu tự luận thật · Mã HP PHY00002 · Thi ngày 27/01/2021 · 60 phút',
    yearLabel: 'Đề thi thật · HK1 2020–2021',
    format: 'written',
    durationMinutes: 60,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ 1 năm học 2020–2021 (ngày 27/01/2021, Mã HP PHY00002, Mã lưu trữ CK20211-PHY00002)** — gồm **5 câu tự luận** ($5 \times 2.0 = 10.0$ điểm), thời gian làm bài **60 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi **02 tờ giấy A4** chép tay công thức, phương trình trên cả 4 mặt (cấm bản đánh máy, photocopy, mượn hoặc cho bạn mượn) và **máy tính cầm tay**.`,
      String.raw`Hằng số chuẩn: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$, $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, phổ ánh sáng nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
      String.raw`Lưu ý bản in gốc: **Câu 2** có lỗi in ở điện tích ($10^{-27}\ \text{C} \to$ sửa tay $10^{-19}\ \text{C}$), bổ sung tay "thẳng góc" và khối lượng in $2.7 \times 10^{-27}\ \text{kg}$; **Câu 5** in nhầm đơn vị bề rộng khe $\text{mm}$ thay vì $\text{m}$ (được sửa tay / ghi chú "bỏ"). Cả hai câu đều được chép nguyên văn và giải minh bạch đầy đủ.`,
    ],
    questions: [
      {
        id: 'phy00002-2021hk1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Cảm ứng từ của hai cung tròn đồng tâm (Chương 3)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Hai sợi dây dẫn điện có hình học như hình vẽ, biết rằng sợi dây có dòng điện $i_1 = 0.4\ \text{A}$ chạy qua tạo thành cung dây có bán kính $5\ \text{cm}$ và góc $180^\circ$ tính từ điểm $P$. Tương tự, ta có sợi dây có dòng điện $i_2 = 2i_1$, cung dây có bán kính $4\ \text{cm}$ và góc $120^\circ$. Hãy tính độ lớn cảm ứng từ tại điểm $P$ trong hai trường hợp:
a. $i_2$ và $i_1$ cùng chiều
b. $i_2$ và $i_1$ ngược chiều

*(Mô tả hình vẽ gốc — trích từ giáo trình Halliday–Resnick: hai dây dẫn đồng phẳng có hai cung tròn đồng tâm $P$. Dây dưới gồm hai đoạn thẳng nằm ngang kéo dài đi qua $P$ nối với nửa đường tròn dưới bán kính $R_1 = 5\ \text{cm}$, góc $180^\circ$, mũi tên $i_1$ chạy từ trái sang phải dọc theo cung dưới. Dây trên gồm hai đoạn thẳng hướng tâm kéo dài đi qua $P$ nối với cung tròn trên bán kính $R_2 = 4\ \text{cm}$, góc $\theta = 120^\circ$, mũi tên $i_2$ cũng chạy từ trái sang phải dọc theo cung trên.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-double-concentric-arcs.svg',
          alt: 'Sơ đồ hai cung tròn đồng tâm P nối với các đoạn dây thẳng hướng xuyên tâm',
          title: String.raw`Hai dây dẫn uốn cung tròn đồng tâm $P$ ($R_1 = 5\ \text{cm},\; R_2 = 4\ \text{cm}$)`,
          caption: String.raw`Sơ đồ tham khảo nguyên lý chồng chất cảm ứng từ tại tâm $P$ của các cung tròn đồng tâm nối bằng đoạn thẳng xuyên tâm; lưu ý đề bài gồm $2$ dây riêng có $R_1 > R_2$, $i_2 = 2i_1$ và góc cung khác nhau ($\theta_1 = 180^\circ \ne \theta_2 = 120^\circ$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Lập luận các đoạn dây thẳng đều có đường kéo dài đi qua $P$ nên chỉ có hai cung tròn gây ra cảm ứng từ tại $P$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng $B_1 = \frac{\mu_0 i_1}{4\pi R_1}\theta_1 \approx 2.513 \times 10^{-6}\ \text{T}$ và $B_2 = \frac{\mu_0 i_2}{4\pi R_2}\theta_2 \approx 4.189 \times 10^{-6}\ \text{T}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (a): Xác định chiều $\vec{B}_1$ ($\odot$) ngược chiều $\vec{B}_2$ ($\otimes$) theo mũi tên hình vẽ và tính $B_a = |B_2 - B_1| \approx 1.676 \times 10^{-6}\ \text{T}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Đảo chiều một dòng để $\vec{B}_1 \uparrow\uparrow \vec{B}_2$ và tính $B_b = B_1 + B_2 \approx 6.702 \times 10^{-6}\ \text{T}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra hình học trước khi tính: mọi đoạn dây thẳng của cả hai dây đều hướng xuyên tâm qua $P$ nên $d\vec{l} \times \vec{r} = \vec{0}$ — chỉ còn đóng góp của hai cung tròn $B = \frac{\mu_0 i}{4\pi R}\theta$ (với $\theta$ tính bằng $\text{rad}$).`,
          String.raw`Quan sát kỹ chiều mũi tên trên hình gốc: cả $i_1$ (cung dưới) và $i_2$ (cung trên) đều đi từ trái sang phải ("cùng chiều" ngang), nhưng đối với tâm $P$ thì $i_1$ quay **ngược chiều kim đồng hồ** ($\odot$) còn $i_2$ quay **thuận chiều kim đồng hồ** ($\otimes$)!`,
          String.raw`Áp dụng nguyên lý chồng chất $\vec{B}_P = \vec{B}_1 + \vec{B}_2$: hai vectơ ngược chiều thì trừ nhau ($|B_2 - B_1|$), cùng chiều thì cộng nhau ($B_1 + B_2$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính độ lớn cảm ứng từ $B_1, B_2$ do từng cung tròn gây ra tại $P$`,
            formula: String.raw`\begin{aligned}
i_1 &= 0.4\ \text{A}, \quad R_1 = 0.05\ \text{m}, \quad \theta_1 = 180^\circ = \pi\ \text{rad} \\
i_2 &= 2i_1 = 0.8\ \text{A}, \quad R_2 = 0.04\ \text{m}, \quad \theta_2 = 120^\circ = \frac{2\pi}{3}\ \text{rad} \\
B_1 &= \frac{\mu_0 i_1}{4\pi R_1}\theta_1 = \frac{(4\pi \times 10^{-7})(0.4)}{4\pi (0.05)} \cdot \pi = 0.8\pi \times 10^{-6}\ \text{T} \approx 2.513 \times 10^{-6}\ \text{T} \\
B_2 &= \frac{\mu_0 i_2}{4\pi R_2}\theta_2 = \frac{(4\pi \times 10^{-7})(0.8)}{4\pi (0.04)} \cdot \frac{2\pi}{3} = \frac{4\pi}{3} \times 10^{-6}\ \text{T} \approx 4.189 \times 10^{-6}\ \text{T}
\end{aligned}`,
            condition: String.raw`Các đoạn dây thẳng kéo dài đi qua tâm $P$ nên $d\vec{l} \parallel \vec{r}$ và đóng góp cảm ứng từ bằng $0$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tổng hợp $\vec{B}_P = \vec{B}_1 + \vec{B}_2$ theo quy tắc nắm tay phải`,
            formula: String.raw`\begin{aligned}
\text{(a) } \vec{B}_1 \ (\odot) \uparrow\downarrow \vec{B}_2 \ (\otimes): \quad B_a &= |B_2 - B_1| = \left(\frac{4\pi}{3} - \frac{4\pi}{5}\right) \times 10^{-6} = \frac{8\pi}{15} \times 10^{-6}\ \text{T} \approx 1.676 \times 10^{-6}\ \text{T} \quad (\otimes) \\
\text{(b) } \vec{B}_1 \uparrow\uparrow \vec{B}_2: \quad B_b &= B_1 + B_2 = \left(\frac{4\pi}{3} + \frac{4\pi}{5}\right) \times 10^{-6} = \frac{32\pi}{15} \times 10^{-6}\ \text{T} \approx 6.702 \times 10^{-6}\ \text{T}
\end{aligned}`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú diễn giải cụm từ "cùng chiều / ngược chiều"',
            content: String.raw`Trên hình gốc trích từ Halliday–Resnick, cả $i_1$ và $i_2$ đều vẽ mũi tên **từ trái sang phải** (cùng chiều ngang), nên $i_1$ tạo chiều quay ngược kim đồng hồ ($\odot$) còn $i_2$ tạo chiều quay thuận kim đồng hồ ($\otimes$) quanh $P$, dẫn tới câu (a) là hiệu $1.676 \times 10^{-6}\ \text{T}$ và câu (b) là tổng $6.702 \times 10^{-6}\ \text{T}$. Nếu hiểu "cùng chiều / ngược chiều" theo nghĩa **cùng chiều quay / ngược chiều quay quanh tâm $P$**, hai đáp số sẽ đổi chỗ cho nhau (câu a lấy tổng, câu b lấy hiệu). Khi làm bài thi tự luận, hãy luôn nêu rõ chiều quay của từng cung bằng ký hiệu $\odot$ và $\otimes$ để đạt điểm tuyệt đối.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi góc $\theta$ từ độ sang radian ($180^\circ = \pi$, $120^\circ = 2\pi/3$) hoặc nhầm công thức cả vòng $\frac{\mu_0 I}{2R}$ mà quên nhân tỉ số góc $\frac{\theta}{2\pi}$.`,
          String.raw`Thấy chữ "cùng chiều" liền cộng $B_1 + B_2$ mà không kiểm tra hai cung nằm ở hai phía đối diện của tâm $P$ (một cung trên, một cung dưới).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2020–2021 (27/01/2021)',
      },
      {
        id: 'phy00002-2021hk1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Chuyển động hạt tích điện trong từ trường đều (Chương 3)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một hạt proton có động năng $5.3\ \text{MeV}$ bay *(viết tay bổ sung: thẳng góc)* vào trong từ trường đều có độ lớn vector cảm ứng từ $B = 1.2\ \text{mT}$. Cho khối lượng và điện tích tương ứng của nó là $2.7 \times 10^{-27}\ \text{kg}$ và $1.6 \times 10^{-19}\ \text{C}$ *(đề in gốc ghi $1.6 \times 10^{-27}\ \text{C}$, đã được sửa tay thành $1.6 \times 10^{-19}\ \text{C}$)*. Hãy tính:
a. Vận tốc và bán kính quỹ đạo của nó
b. Lực Lorentz và gia tốc tương ứng`,
        promptFigure: {
          src: '/figures/phy00002/c3-lorentz-motion.svg',
          alt: 'Sơ đồ chuyển động tròn đều của proton bay vuông góc vào từ trường đều',
          title: String.raw`Chuyển động tròn của proton trong từ trường đều $\vec{B}$`,
          caption: String.raw`Hạt mang điện bay vuông góc với các đường sức từ chịu lực Lorentz hướng tâm tạo quỹ đạo tròn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đổi đúng đơn vị $K = 5.3\ \text{MeV} = 8.48 \times 10^{-13}\ \text{J}$, $B = 1.2 \times 10^{-3}\ \text{T}$ và dùng $q = 1.6 \times 10^{-19}\ \text{C}$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính vận tốc $v = \sqrt{\frac{2K}{m}} \approx 2.506 \times 10^7\ \text{m/s}$ và bán kính quỹ đạo $R = \frac{mv}{qB} \approx 352.45\ \text{m}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính lực Lorentz $F_L = qvB \approx 4.812 \times 10^{-15}\ \text{N}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính gia tốc hướng tâm $a = \frac{F_L}{m} = \frac{v^2}{R} \approx 1.782 \times 10^{12}\ \text{m/s}^2$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra tính chất chuyển động: hạt bay thẳng góc với từ trường đều ($\vec{v} \perp \vec{B}$) nên lực Lorentz luôn vuông góc $\vec{v}$, đóng vai trò lực hướng tâm làm hạt chuyển động tròn đều với vận tốc có độ lớn không đổi.`,
          String.raw`Đổi động năng từ $\text{MeV}$ sang $\text{J}$ ($1\ \text{MeV} = 10^6 \times 1.6 \times 10^{-19}\ \text{J}$), tính $v = \sqrt{2K/m}$ rồi kiểm tra $v \ll c$ (ở đây $v/c \approx 0.084$, cơ học cổ điển phù hợp).`,
          String.raw`Ghi nhận minh bạch các lỗi in trên đề gốc: điện tích $10^{-27}\ \text{C}$ sửa thành $10^{-19}\ \text{C}$, bổ sung "thẳng góc", và khối lượng in $2.7 \times 10^{-27}\ \text{kg}$ (khác giá trị chuẩn $m_p = 1.67 \times 10^{-27}\ \text{kg}$). Tính đầy đủ theo số in $2.7 \times 10^{-27}\ \text{kg}$ và đối chiếu thêm kết quả với $m_p$ chuẩn.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Vận tốc $v$ và bán kính quỹ đạo $R$ (theo số liệu in trên đề $m = 2.7 \times 10^{-27}\ \text{kg}$)`,
            formula: String.raw`\begin{aligned}
K &= 5.3\ \text{MeV} = 5.3 \times 10^6 \times 1.6 \times 10^{-19}\ \text{J} = 8.48 \times 10^{-13}\ \text{J} \\
v &= \sqrt{\frac{2K}{m}} = \sqrt{\frac{2 \times 8.48 \times 10^{-13}}{2.7 \times 10^{-27}}} \approx 2.506 \times 10^7\ \text{m/s} \\
R &= \frac{mv}{qB} = \frac{(2.7 \times 10^{-27})(2.5063 \times 10^7)}{(1.6 \times 10^{-19})(1.2 \times 10^{-3})} \approx 352.45\ \text{m}
\end{aligned}`,
            condition: String.raw`Do $\vec{v} \perp \vec{B}$, lực Lorentz đóng vai trò lực hướng tâm: $qvB = \frac{mv^2}{R} \implies R = \frac{mv}{qB} = \frac{\sqrt{2mK}}{qB}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Độ lớn lực Lorentz $F_L$ và gia tốc hướng tâm $a$`,
            formula: String.raw`\begin{aligned}
F_L &= qvB\sin 90^\circ = (1.6 \times 10^{-19})(2.5063 \times 10^7)(1.2 \times 10^{-3}) \approx 4.812 \times 10^{-15}\ \text{N} \\
a &= \frac{F_L}{m} = \frac{v^2}{R} = \frac{4.8121 \times 10^{-15}}{2.7 \times 10^{-27}} \approx 1.782 \times 10^{12}\ \text{m/s}^2
\end{aligned}`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Cảnh báo lỗi in gốc của đề thi & Đối chiếu với khối lượng chuẩn của proton',
            content: String.raw`Đề in gốc có 3 chỗ lỗi/thiếu: (1) thiếu từ *"thẳng góc"* (đã thêm tay), (2) điện tích in nhầm $1.6 \times 10^{-27}\ \text{C}$ (đã sửa tay thành $1.6 \times 10^{-19}\ \text{C}$), và (3) khối lượng proton in $2.7 \times 10^{-27}\ \text{kg}$ thay vì hằng số vật lý chuẩn $m_p = 1.67 \times 10^{-27}\ \text{kg}$. Nếu dùng khối lượng proton chuẩn $m_p = 1.67 \times 10^{-27}\ \text{kg}$ thì: $v \approx 3.187 \times 10^7\ \text{m/s}$, $R \approx 277.19\ \text{m}$, $F_L \approx 6.119 \times 10^{-15}\ \text{N}$ và $a \approx 3.664 \times 10^{12}\ \text{m/s}^2$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $\text{MeV} \to \text{J}$ (nhân $1.6 \times 10^{-13}$) hoặc quên đổi $B = 1.2\ \text{mT} = 1.2 \times 10^{-3}\ \text{T}$.`,
          String.raw`Bấm máy nhầm số mũ điện tích in sai $10^{-27}\ \text{C}$ thay vì $1.6 \times 10^{-19}\ \text{C}$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2020–2021 (27/01/2021)',
      },
      {
        id: 'phy00002-2021hk1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Mạch RL đóng khóa: suất điện động tự cảm & năng lượng từ trường (Chương 4)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nguồn điện có suất điện động $\varepsilon = 40\ (\text{V})$ mắc nối tiếp với cuộn dây thuần điện trở có độ tự cảm $L = 0.2\ (\text{H})$, điện trở $R = 10\ (\Omega)$ và khóa $K$. Khi khóa $K$ đóng, cường độ dòng điện chạy qua cuộn dây có dạng: $i = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right)\ (\text{A})$, với $\tau_L$ là thời gian tự cảm, $\tau_L = L/R$.
a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $t = 20\ \text{ms}$ kể từ khi $K$ đóng.
b) Tính năng lượng từ trường $W_m$ tại thời điểm $t = \tau_L$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL nối tiếp và đồ thị quá độ dòng điện khi đóng khóa K',
          title: String.raw`Mạch $RL$ nối tiếp khi đóng khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đồ thị sự tăng cường độ dòng điện theo thời gian kể từ lúc đóng khóa $K$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng hằng số thời gian $\tau_L = \frac{L}{R} = 0.02\ \text{s} = 20\ \text{ms}$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Lấy đạo hàm $\varepsilon_{tc} = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}$ và tính tại $t = 20\ \text{ms}$: $\varepsilon_{tc} \approx -14.72\ \text{V}$ ($|\varepsilon_{tc}| \approx 14.72\ \text{V}$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính cường độ dòng điện tại $t = \tau_L$: $i(\tau_L) = 4(1 - e^{-1}) \approx 2.528\ \text{A}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính năng lượng từ trường $W_m(\tau_L) = \frac{1}{2}L[i(\tau_L)]^2 \approx 0.6393\ \text{J}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Tính ngay $\tau_L = L/R = 0.2/10 = 0.02\ \text{s} = 20\ \text{ms}$, nhận ra mốc $t = 20\ \text{ms}$ ở câu (a) trùng đúng với $t = \tau_L$ nên tỉ số $t/\tau_L = 1$.`,
          String.raw`Áp dụng định nghĩa $\varepsilon_{tc} = -L\frac{di}{dt}$: khi đóng khóa, dòng điện tăng nên $\varepsilon_{tc} < 0$ (chống lại sự tăng của dòng điện), có độ lớn $|\varepsilon_{tc}| = \varepsilon e^{-t/\tau_L}$.`,
          String.raw`Với câu (b), thay trực tiếp $i(\tau_L)$ vào công thức năng lượng từ trường tích trữ trong cuộn cảm $W_m = \frac{1}{2}Li^2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm $\varepsilon_{tc}$ tại $t = 20\ \text{ms}$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.2}{10} = 0.02\ \text{s} = 20\ \text{ms} \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = -L\frac{\varepsilon}{R}\cdot \frac{1}{\tau_L} e^{-t/\tau_L} = -\varepsilon e^{-t/\tau_L} \\
\varepsilon_{tc}(20\ \text{ms}) &= -40 e^{-20/20} = -40 e^{-1} \approx -14.72\ \text{V} \implies |\varepsilon_{tc}| \approx 14.72\ \text{V}
\end{aligned}`,
            condition: String.raw`Dấu âm biểu thị $\varepsilon_{tc}$ ngược chiều với nguồn $\varepsilon$ để chống lại sự tăng dòng điện khi đóng khóa $K$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường $W_m$ tại $t = \tau_L$`,
            formula: String.raw`\begin{aligned}
i(\tau_L) &= \frac{\varepsilon}{R}\left(1 - e^{-1}\right) = \frac{40}{10}\left(1 - e^{-1}\right) \approx 2.5285\ \text{A} \\
W_m(\tau_L) &= \frac{1}{2}L\left[i(\tau_L)\right]^2 = \frac{1}{2}(0.2)(2.5285)^2 = 1.6\left(1 - e^{-1}\right)^2 \approx 0.6393\ \text{J}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Đồ thị năng lượng từ trường tích lũy trong cuộn cảm tại mốc thời gian tự cảm',
            title: String.raw`Minh họa Câu (b) — Năng lượng từ trường $W_m(t)$ tại $t = \tau_L$`,
            caption: String.raw`Đồ thị $W_m(t)/W_{\max} = (1 - e^{-t/\tau_L})^2$ minh họa giá trị $W_m(\tau_L) \approx 0.400\,W_{\max}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên hệ số $1/\tau_L = R/L$ khi đạo hàm hàm hợp $e^{-t/\tau_L}$, hoặc quên đổi $20\ \text{ms} = 0.02\ \text{s}$.`,
          String.raw`Nhầm $W_m(\tau_L)$ với năng lượng cực đại $W_{\max} = \frac{1}{2}L(\varepsilon/R)^2 = 1.6\ \text{J}$ (thiếu thừa số $(1 - e^{-1})^2 \approx 0.3996$).`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2020–2021 (27/01/2021)',
      },
      {
        id: 'phy00002-2021hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Giao thoa ánh sáng trên bản mỏng (Chương 5)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu chùm ánh sáng nhìn thấy lên thẳng góc với lớp vật liệu mỏng, dày $t = 800\ (\text{nm})$, chiết suất $n$, đặt trong không khí. Quan sát các tia phản xạ ta thấy chỉ có 2 tia sáng nhìn thấy có bước sóng $\lambda_1 = 700\ (\text{nm})$ và $\lambda_2 = 500\ (\text{nm})$.
a) Tính chiết suất $n$ của lớp mỏng.
b) Đặt lớp mỏng này nằm trên bản vật liệu có chiết suất $n_1 = 2.75$. Tính các bước sóng trong phổ ánh sáng nhìn thấy còn thiếu trong các tia phản xạ. Biết phổ ánh sáng nhìn thấy có bước sóng $380\ (\text{nm}) \le \lambda \le 760\ (\text{nm})$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên bản mỏng đặt trong không khí',
          title: String.raw`Câu (a) — Giao thoa bản mỏng đặt trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Sơ đồ phản xạ hai tia trên lớp mỏng đặt trong không khí ở câu (a); ở câu (b) cần xét lại quan hệ chiết suất khi đặt lên bản vật liệu $n_1 = 2.75$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập đúng hiệu quang lộ trong không khí $\Delta L = 2nt + \frac{\lambda}{2}$ và điều kiện cực đại phản xạ $2nt = \left(k + \frac{1}{2}\right)\lambda$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Giải hai bậc liên tiếp tìm $k = 2$, $2nt = 1750\ \text{nm}$ và chiết suất $n = 1.09375$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Nhận diện $n_0 = 1 < n < n_1 = 2.75$ (cả 2 tia đều đảo pha $\pi$) nên điều kiện cực tiểu là $2nt = \left(k + \frac{1}{2}\right)\lambda$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Chặn khoảng $380 \le \lambda \le 760\ \text{nm}$ tìm đủ 3 bước sóng bị thiếu: $700\ \text{nm}$, $500\ \text{nm}$ và $388.89\ \text{nm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Màng mỏng đặt trong không khí ($n_0 = 1 < n > n_0 = 1$), tia phản xạ mặt trên bị đảo pha $\pi$ (cộng $\lambda/2$), tia phản xạ mặt dưới không đảo pha $\implies$ điều kiện cực đại phản xạ là $2nt = (k + 1/2)\lambda$.`,
          String.raw`Hai bước sóng quan sát được là hai bậc giao thoa liên tiếp $\lambda_1 = 700\ \text{nm}$ (bậc $k$) và $\lambda_2 = 500\ \text{nm}$ (bậc $k+1$); lập tỉ số giải ra $k = 2 \implies 2nt = 1750\ \text{nm}$.`,
          String.raw`Câu (b): Đặt lên bản $n_1 = 2.75 > n > 1$, CẢ HAI mặt phản xạ đều đi từ môi trường chiết suất nhỏ sang lớn nên đều đảo pha $\pi$ (triệt tiêu nhau!). Khi đó hiệu quang lộ chỉ còn $\Delta L = 2nt$, nên điều kiện bị triệt tiêu (còn thiếu) lại chính là $2nt = (k + 1/2)\lambda$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Tìm bậc giao thoa $k$ và chiết suất $n$`,
            formula: String.raw`\begin{aligned}
\Delta L &= 2nt + \frac{\lambda}{2} \implies 2nt = \left(k + \frac{1}{2}\right)\lambda \quad (k \in \mathbb{Z}_{\ge 0}) \\
\left(k + \frac{1}{2}\right)\lambda_1 &= \left(k + \frac{3}{2}\right)\lambda_2 \implies 700\left(k + 0.5\right) = 500\left(k + 1.5\right) \\
200k &= 400 \implies k = 2 \implies 2nt = 2.5 \times 700 = 1750\ \text{nm} \\
n &= \frac{1750}{2t} = \frac{1750}{2 \times 800} = 1.09375
\end{aligned}`,
            condition: String.raw`Bề dày $t = 800\ \text{nm}$, màng trong không khí ($n_0 = 1 < n$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng còn thiếu khi đặt trên bản $n_1 = 2.75$`,
            formula: String.raw`\begin{aligned}
1 < n = 1.09375 < n_1 = 2.75 &\implies \Delta L = 2nt \\
2nt &= \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{1750}{k + 0.5}\ (\text{nm}) \\
380 \le \frac{1750}{k + 0.5} \le 760 &\implies 1.803 \le k \le 4.105 \implies k \in \{2,\; 3,\; 4\} \\
k = 2 &: \quad \lambda = \frac{1750}{2.5} = 700.0\ \text{nm} \\
k = 3 &: \quad \lambda = \frac{1750}{3.5} = 500.0\ \text{nm} \\
k = 4 &: \quad \lambda = \frac{1750}{4.5} \approx 388.89\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ giao thoa bản mỏng đặt trên bản đế chiết suất cao hơn với hai lần đảo pha',
            title: String.raw`Minh họa Câu (b) — Lớp mỏng trên bản đế $n_1 = 2.75$ ($1 < n < n_1$)`,
            caption: String.raw`Khi đặt lên bản vật liệu $n_1 = 2.75 > n$, cả hai mặt phân cách đều đảo pha $\pi$ nên $\Delta L = 2nt$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên kiểm tra giá trị $k = 4$ ở câu (b) khiến bỏ sót bước sóng tím $\lambda \approx 388.89\ \text{nm}$ vẫn nằm trong khoảng $[380;\; 760]\ \text{nm}$.`,
          String.raw`Áp nhầm điều kiện $2nt = k\lambda$ cho câu (b) vì quên rằng đặt lên bản $n_1 = 2.75 > n$ làm xuất hiện thêm một lần đảo pha $\pi$ ở mặt dưới.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2020–2021 (27/01/2021)',
      },
      {
        id: 'phy00002-2021hk1-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Nhiễu xạ qua một khe hẹp với hai bước sóng (Chương 6)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu đồng thời ánh sáng có bước sóng $632\ \text{nm}$ và $474\ \text{nm}$ vào một khe hẹp có bề rộng $7.15 \times 10^{-5}\ \text{mm}$ *(lỗi in đơn vị ở đề gốc: trên bản quét có gạch sửa sang $\text{m}$ và ghi chú tay "bỏ")*. Sau khe hẹp $1.2\ \text{m}$ đặt một màn quan sát để ghi nhận hình ảnh của hai nền nhiễu xạ. Tính khoảng cách từ tâm nhiễu xạ đến vị trí trùng nhau đầu tiên của hai vân tối trong hai nền nhiễu xạ.`,
        promptFigure: {
          src: '/figures/phy00002/c6-single-slit-two-wavelengths.svg',
          alt: 'Đồ thị chồng chập hai nền nhiễu xạ một khe với hai bước sóng đơn sắc đồng thời',
          title: String.raw`Nhiễu xạ một khe hẹp đồng thời hai bước sóng $\lambda_1, \lambda_2$`,
          caption: String.raw`Hai đường cong cường độ nhiễu xạ một khe chồng lên nhau trên cùng màn quan sát và vị trí trùng nhau của các cực tiểu.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết điều kiện cực tiểu nhiễu xạ một khe $a\sin\theta = k\lambda$ ($k = 1, 2, \dots$) và thiết lập $k_1\lambda_1 = k_2\lambda_2$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Rút gọn tỉ số $\frac{k_1}{k_2} = \frac{474}{632} = \frac{3}{4}$ suy ra vị trí trùng nhau đầu tiên ứng với $k_1 = 3,\; k_2 = 4$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Chẩn đoán lỗi in đơn vị ($a = 7.15 \times 10^{-5}\ \text{mm} = 71.5\ \text{nm} < \lambda \implies \sin\theta > 1$, vô lý) và hiệu chỉnh về $a = 7.15 \times 10^{-5}\ \text{m}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Tính khoảng cách $y \approx D\frac{k_1\lambda_1}{a} \approx 31.82\ \text{mm}$ (hoặc chính xác $D\tan\theta \approx 31.83\ \text{mm}$)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Cực tiểu (vân tối) nhiễu xạ qua một khe hẹp thỏa $a\sin\theta = k\lambda$ ($k \in \mathbb{Z}^+$). Hai vân tối trùng nhau khi $k_1\lambda_1 = k_2\lambda_2$.`,
          String.raw`Rút gọn phân số tối giản $\frac{474}{632} = \frac{3 \times 158}{4 \times 158} = \frac{3}{4}$ để tìm ngay cặp bậc nhỏ nhất $(k_1, k_2) = (3, 4)$.`,
          String.raw`Luôn kiểm tra điều kiện vật lý $|\sin\theta| < 1$ trước khi tính $y$: với giá trị in $7.15 \times 10^{-5}\ \text{mm} = 71.5\ \text{nm} < \lambda$, ta gặp $\sin\theta \approx 26.5 > 1$ (không thể nhiễu xạ tạo vân tối!), khẳng định chắc chắn lỗi đánh máy đơn vị $\text{m} \to \text{mm}$.`,
        ],
        solutionSteps: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Chẩn đoán lỗi in nghiêm trọng ở đề gốc (đơn vị bề rộng khe)',
            content: String.raw`Đề in gốc ghi bề rộng khe $a = 7.15 \times 10^{-5}\ \text{mm} = 7.15 \times 10^{-8}\ \text{m} = 71.5\ \text{nm} < \lambda_2 < \lambda_1$. Khi đó $\sin\theta = \frac{k_1\lambda_1}{a} \approx 26.52 > 1$, **vô nghiệm vật lý** (không tạo được bất kỳ vân tối nào trên màn — đó là lý do bản gốc có ghi chú tay sửa đơn vị sang $\text{m}$ và chữ *"bỏ"*). Dưới đây là lời giải hoàn chỉnh sau khi hiệu chỉnh đúng đơn vị $a = 7.15 \times 10^{-5}\ \text{m}$.`,
          },
          {
            type: 'formula',
            title: String.raw`1. Xác định bậc trùng nhau đầu tiên $(k_1, k_2)$ của hai vân tối`,
            formula: String.raw`\begin{aligned}
a\sin\theta &= k_1\lambda_1 = k_2\lambda_2 \quad (k_1, k_2 \in \mathbb{Z}^+) \\
\frac{k_1}{k_2} &= \frac{\lambda_2}{\lambda_1} = \frac{474}{632} = \frac{3}{4} \implies k_1 = 3, \quad k_2 = 4
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tính khoảng cách $y$ từ tâm nhiễu xạ (với $a = 7.15 \times 10^{-5}\ \text{m}$, $D = 1.2\ \text{m}$)`,
            formula: String.raw`\begin{aligned}
\sin\theta &= \frac{k_1\lambda_1}{a} = \frac{3 \times 632 \times 10^{-9}}{7.15 \times 10^{-5}} \approx 0.0265175 \ll 1 \\
y &\approx D\sin\theta = 1.2 \times 0.0265175 \approx 0.031821\ \text{m} \approx 31.82\ \text{mm}
\end{aligned}`,
            condition: String.raw`Nếu dùng công thức góc chính xác $y = D\tan\theta = D\frac{\sin\theta}{\sqrt{1 - \sin^2\theta}}$, kết quả là $y \approx 31.83\ \text{mm}$ (sai lệch chỉ $0.035\%$).`,
          },
        ],
        pitfalls: [
          String.raw`Thay mù quáng $a = 7.15 \times 10^{-8}\ \text{m}$ vào công thức xấp xỉ góc nhỏ $y = D k_1 \lambda_1 / a$ sẽ ra con số vô lý $y \approx 31.82\ \text{m}$ vì không kiểm tra điều kiện $\sin\theta \le 1$.`,
          String.raw`Nhầm điều kiện vân tối nhiễu xạ một khe ($a\sin\theta = k\lambda$) sang vân tối giao thoa khe Young ($(k + 1/2)\lambda$).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2020–2021 (27/01/2021)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 2 — CK HK2 2019–2020 · CA 2 (10/08/2020 · 90 phút · 5 câu × 2.0đ = 10.0đ)
  // Mã lưu trữ: CK19202-PHY00002 (Ca 2) · Ảnh gốc: page-09.png, page-10.png
  // =========================================================================
  {
    id: 'mock-PHY00002-2019-2020-hk2-c2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ HK2 (Ca 2) · 2019–2020 — Vật lý đại cương 2',
    subtitle: '5 câu tự luận thật · Mã HP PHY00002 · Thi ngày 10/08/2020 · 90 phút',
    yearLabel: 'Đề thi thật · HK2 2019–2020 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ II năm học 2019–2020 — Ca 2 (ngày 10/08/2020, Mã HP PHY00002, Mã lưu trữ CK19202-PHY00002)** — gồm **5 câu tự luận** ($5 \times 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi **02 tờ giấy A4** chép tay bất kỳ công thức, phương trình liên quan môn học trên cả 04 mặt (bản photo hay đánh máy là vi phạm).`,
      String.raw`Sử dụng $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$ và bảng tra khoảng bước sóng 7 màu ánh sáng nhìn thấy ($380\ \text{nm} \le \lambda \le 760\ \text{nm}$) cho ở Câu 4.`,
    ],
    questions: [
      {
        id: 'phy00002-1920hk2c2-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — So sánh cảm ứng từ tại tâm cung tròn (Chương 3)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong giờ thực hành vật lý, thầy giáo đưa cho bạn Nam và bạn Nữ mỗi bạn một sợi dây dẫn dài. Thầy giáo yêu cầu các bạn gấp sợi dây thành mạch điện có một cung tròn bán kính $R = 10\ \text{cm}$ để đo độ lớn của vector cảm ứng từ $\vec{B}$ tại tâm $O$ của nó khi cho dòng điện có cường độ $I = 5\ \text{A}$ chạy qua. Bạn Nam tạo thành mạch điện như *hình 1*, bạn Nữ tạo thành mạch điện như *hình 2*. Hỏi bạn nào thu được độ lớn vector cảm ứng từ $\vec{B}$ tại tâm $O$ lớn hơn?

*(Mô tả hình vẽ gốc: **Hình 1 (bạn Nam)** gồm hai đoạn dây thẳng $xA$ và $Bx'$ nằm trên cùng đường thẳng đi qua tâm $O$, nối với nửa đường tròn $AB$ bán kính $R$ chắn góc ở tâm $\alpha_1 = 180^\circ$. **Hình 2 (bạn Nữ)** gồm hai đoạn dây thẳng $xA$ và $Bx'$ có đường kéo dài đi qua tâm $O$, nối với cung tròn $AB$ bán kính $R$ chắn góc ở tâm $\alpha_2 = 120^\circ$. Ở cả hai hình, dòng điện $I$ chạy theo chiều $x \to A \to B \to x'$ thuận chiều kim đồng hồ qua cung $AB$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ dây dẫn uốn gồm hai đoạn thẳng xuyên tâm và cung tròn bán kính R tâm O',
          title: String.raw`Dây dẫn uốn cung tròn tâm $O$, bán kính $R$ với hai nhánh xuyên tâm`,
          caption: String.raw`Sơ đồ tham khảo nguyên lý chồng chất từ trường tại tâm $O$ của mạch dây gồm các đoạn thẳng hướng tâm và cung tròn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Chỉ ra hai đoạn dây thẳng $xA, Bx'$ ở cả hai hình đều có đường kéo dài đi qua tâm $O$ nên $\vec{B}_{xA} = \vec{B}_{Bx'} = \vec{0}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính độ lớn cảm ứng từ của bạn Nam (Hình 1, $\alpha_1 = \pi$): $B_1 = \frac{\mu_0 I}{4R} \approx 1.571 \times 10^{-5}\ \text{T}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Tính độ lớn cảm ứng từ của bạn Nữ (Hình 2, $\alpha_2 = \frac{2\pi}{3}$): $B_2 = \frac{\mu_0 I}{6R} \approx 1.047 \times 10^{-5}\ \text{T}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`So sánh $B_1 > B_2$ và kết luận bạn Nam thu được cảm ứng từ lớn hơn (gấp $1.5$ lần bạn Nữ)`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Áp dụng nguyên lý chồng chất từ trường $\vec{B}_O = \vec{B}_{xA} + \vec{B}_{AB} + \vec{B}_{Bx'}$. Vì các đường thẳng chứa $xA$ và $Bx'$ đều đi qua $O$, phần tử dòng điện $I\,d\vec{l}$ cùng phương $\vec{r}$ nên đóng góp của hai đoạn thẳng triệt tiêu hoàn toàn.`,
          String.raw`Cảm ứng từ tại tâm $O$ của cung tròn bán kính $R$, góc ở tâm $\alpha$ ($\text{rad}$) là $B = \frac{\mu_0 I}{4\pi R}\alpha$, tỉ lệ thuận trực tiếp với góc ở tâm $\alpha$.`,
          String.raw`Do cùng $I = 5\ \text{A}$ và cùng $R = 0.10\ \text{m}$ mà $\alpha_1 = 180^\circ > \alpha_2 = 120^\circ$, ta dự đoán ngay $B_1 = 1.5 B_2 > B_2$ trước khi thế số kiểm chứng.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Thiết lập công thức và tính $B_1$ (bạn Nam — Hình 1) và $B_2$ (bạn Nữ — Hình 2)`,
            formula: String.raw`\begin{aligned}
B_O &= B_{xA} + B_{AB} + B_{Bx'} = 0 + \frac{\mu_0 I}{4\pi R}\alpha + 0 = \frac{\mu_0 I \alpha}{4\pi R} \\
B_1 &= \frac{(4\pi \times 10^{-7})(5)}{4\pi (0.10)} \cdot \pi = 5\pi \times 10^{-6}\ \text{T} \approx 1.571 \times 10^{-5}\ \text{T} \\
B_2 &= \frac{(4\pi \times 10^{-7})(5)}{4\pi (0.10)} \cdot \frac{2\pi}{3} = \frac{10\pi}{3} \times 10^{-6}\ \text{T} \approx 1.047 \times 10^{-5}\ \text{T}
\end{aligned}`,
            condition: String.raw`Cả $\vec{B}_1$ và $\vec{B}_2$ đều vuông góc mặt phẳng hình vẽ, hướng vào trong ($\otimes$).`,
          },
          {
            type: 'text',
            title: '2. Kết luận so sánh',
            content: String.raw`Vì $B_1 \approx 1.571 \times 10^{-5}\ \text{T} > B_2 \approx 1.047 \times 10^{-5}\ \text{T}$ (tỉ số $B_1 / B_2 = 1.5$), **bạn Nam** thu được độ lớn vector cảm ứng từ tại tâm $O$ lớn hơn.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi bán kính $R = 10\ \text{cm} = 0.10\ \text{m}$ hoặc để nguyên góc $\alpha$ theo đơn vị độ ($180, 120$) thay vì radian ($\pi, 2\pi/3$).`,
          String.raw`Cộng nhầm đóng góp của các đoạn dây thẳng $xA, Bx'$ bằng công thức dây bán vô hạn $\frac{\mu_0 I}{4\pi R}$ dù điểm $O$ nằm ngay trên đường kéo dài của chúng.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2019–2020 Ca 2 (10/08/2020)',
      },
      {
        id: 'phy00002-1920hk2c2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Từ lực của dây dài tác dụng lên đoạn dây song song và vuông góc (Chương 3)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Thầy giáo đặt một sợi dây dẫn dài có dòng điện $I_1 = 10\ \text{A}$ chạy qua. Thầy đưa cho Bình và An mỗi bạn một đoạn dây cùng chiều dài $AB = l = 10\ \text{cm}$ và yêu cầu cho dòng $I_2 = 2\ \text{A}$ chạy qua nó. Thầy giáo yêu cầu xác định từ lực do dòng điện dài $I_1$ tác dụng lên đoạn dây điện $I_2$. Bình đặt đoạn dây điện $I_2$ song song và cách dòng điện dài $I_1$ một đoạn $d = 20\ \text{cm}$, trong khi đó An đặt đoạn dây điện $I_2$ có phương vuông góc với dòng điện $I_1$ sao cho đầu $A$ của đoạn dây điện $I_2$ gần $I_1$ và cách $I_1$ một đoạn $d = 20\ \text{cm}$.
Hãy vẽ hình và cho chiều của dòng điện $I_1$ và $I_2$ tùy ý. Hỏi Bình hay An đo được độ lớn từ lực $F$ do dòng điện $I_1$ tác dụng lên đoạn dây điện $I_2$ lớn hơn?`,
        promptFigure: {
          src: '/figures/phy00002/c3-ampere-force-parallel.svg',
          alt: 'Sơ đồ tham khảo tương tác lực từ giữa dây dẫn thẳng dài mang dòng I1 và đoạn dây mang dòng I2',
          title: String.raw`Tương tác từ giữa dây thẳng dài $I_1$ và đoạn dây mang dòng $I_2$`,
          caption: String.raw`Sơ đồ tham khảo lực từ Ampère cho cấu hình song song (Bình); đối với cấu hình đặt vuông góc đồng phẳng (An), cần xét từ trường $B_1(r)$ thay đổi theo khoảng cách $r$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Chọn chiều $I_1, I_2$ rõ ràng và xác định đúng chiều cảm ứng từ $\vec{B}_1$ cùng chiều từ lực $\vec{F}_1, \vec{F}_2$ bằng quy tắc nắm tay phải và bàn tay trái`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Trường hợp của Bình (song song): tính $F_1 = \frac{\mu_0 I_1 I_2 l}{2\pi d} = 2.0 \times 10^{-6}\ \text{N}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Trường hợp của An (vuông góc đồng phẳng): chia vi phân $dF_2 = I_2 B_1(r)\,dr$, tích phân từ $d$ đến $d+l$ ra $F_2 = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\frac{d+l}{d}\right) \approx 1.622 \times 10^{-6}\ \text{N}$`,
            points: 0.8,
          },
          {
            id: 'r4',
            label: String.raw`So sánh $F_1 > F_2$ và kết luận Bình đo được độ lớn từ lực lớn hơn`,
            points: 0.3,
          },
        ],
        thinkingSteps: [
          String.raw`Chọn hệ quy chiếu đồng phẳng (chẳng hạn $I_1$ hướng lên trên, nằm bên trái; đoạn $AB$ đặt bên phải $I_1$). Theo quy tắc nắm tay phải, $\vec{B}_1$ tại mọi điểm bên phải $I_1$ đều hướng vuông góc vào mặt phẳng hình vẽ ($\otimes$) với độ lớn $B_1(r) = \frac{\mu_0 I_1}{2\pi r}$.`,
          String.raw`Với Bình (đoạn $AB$ song song $I_1$): mọi điểm trên $AB$ đều cách $I_1$ đúng $r = d = 0.20\ \text{m}$ nên $B_1$ đều dọc theo $AB$, dùng thẳng $F_1 = I_2 l B_1(d)$ (lực hút nếu $I_1, I_2$ cùng chiều, đẩy nếu ngược chiều).`,
          String.raw`Với An (đoạn $AB$ vuông góc $I_1$ trong cùng mặt phẳng, đầu $A$ ở $r = d$, đầu $B$ ở $r = d + l$): $\vec{B}_1(r)$ thay đổi theo $r$ nhưng mọi lực vi phân $d\vec{F}_2 = I_2\,d\vec{r} \times \vec{B}_1(r)$ đều cùng phương (song song $I_1$) và cùng chiều, nên lấy tích phân đại số từ $d$ đến $d+l$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Trường hợp của Bình — Đoạn dây $I_2$ đặt song song với $I_1$ (khoảng cách không đổi $d = 0.20\ \text{m}$)`,
            formula: String.raw`\begin{aligned}
B_1(d) &= \frac{\mu_0 I_1}{2\pi d} = \frac{(4\pi \times 10^{-7})(10)}{2\pi (0.20)} = 1.0 \times 10^{-5}\ \text{T} \\
F_1 &= I_2 l B_1(d) = \frac{\mu_0 I_1 I_2 l}{2\pi d} = (2)(0.10)(1.0 \times 10^{-5}) = 2.0 \times 10^{-6}\ \text{N}
\end{aligned}`,
            condition: String.raw`Nếu chọn $I_1, I_2$ hướng lên (cùng chiều), $\vec{F}_1$ hướng sang trái (hút về phía $I_1$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Trường hợp của An — Đoạn dây $I_2$ đặt vuông góc đồng phẳng với $I_1$ ($r \in [d,\; d+l]$)`,
            formula: String.raw`\begin{aligned}
dF_2 &= I_2 B_1(r)\,dr = \frac{\mu_0 I_1 I_2}{2\pi}\,\frac{dr}{r} \\
F_2 &= \int_{d}^{d+l} \frac{\mu_0 I_1 I_2}{2\pi}\,\frac{dr}{r} = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\frac{d+l}{d}\right) \\
&= \frac{(4\pi \times 10^{-7})(10)(2)}{2\pi}\ln\!\left(\frac{0.20 + 0.10}{0.20}\right) = (4.0 \times 10^{-6})\ln(1.5) \approx 1.622 \times 10^{-6}\ \text{N}
\end{aligned}`,
            condition: String.raw`Nếu chọn $I_1$ hướng lên và $I_2$ chạy từ $A$ sang $B$ (hướng sang phải), $\vec{B}_1$ hướng vào trong ($\otimes$) nên mọi $d\vec{F}_2$ đều hướng lên trên (song song cùng chiều $I_1$).`,
          },
          {
            type: 'text',
            title: '3. Kết luận so sánh',
            content: String.raw`Vì $F_1 = 2.0 \times 10^{-6}\ \text{N} > F_2 \approx 1.622 \times 10^{-6}\ \text{N}$, **Bình** đo được độ lớn từ lực lớn hơn. (Về trực giác vật lý: toàn bộ đoạn dây của An nằm ở vùng $r \ge d$ nên cảm ứng từ $B_1(r) \le B_1(d)$ tại mọi điểm, tất yếu cho lực nhỏ hơn.)`,
          },
        ],
        pitfalls: [
          String.raw`Quên tính tích phân cho đoạn dây vuông góc của An mà thay hằng số $B_1(d)$ hoặc $B_1(d + l/2)$ vào công thức $I_2 l B$.`,
          String.raw`Dùng sai logarit cơ số $10$ ($\log_{10} 1.5$) thay vì logarit tự nhiên ($\ln 1.5 \approx 0.4055$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2019–2020 Ca 2 (10/08/2020)',
      },
      {
        id: 'phy00002-1920hk2c2-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Mạch RL ngắt khóa & đóng khóa (Chương 4)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một mạch điện gồm nguồn điện có suất điện động $\varepsilon = 120\ \text{V}$ nối tiếp với cuộn dây có độ tự cảm $L = 50\ \text{mH}$, điện trở $R = 100\ \Omega$; và khóa $K$. Khi khóa $K$ đóng, cường độ dòng điện chạy qua cuộn dây là $i = \frac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right)$. Khi khóa $K$ ngắt, cường độ dòng điện chạy qua cuộn dây là $i = \frac{\varepsilon}{R} e^{-Rt/L}$.
a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $t = 50\ \mu\text{s}$ kể từ khi khóa $K$ ngắt.
b) Tính năng lượng từ trường lưu trữ trong cuộn dây trong thời gian $t = 50\ \mu\text{s}$ kể từ khi khóa $K$ đóng.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL và hai đường cong quá độ dòng điện khi đóng và ngắt khóa K',
          title: String.raw`Mạch $RL$ trong quá trình đóng khóa và ngắt khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ cùng hai đường đặc trưng dòng điện tăng khi đóng khóa và suy giảm khi ngắt khóa.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Đổi đúng đơn vị $L = 0.05\ \text{H}$, $t = 50 \times 10^{-6}\ \text{s}$ và tính $\tau_L = \frac{L}{R} = 500\ \mu\text{s}$ (tỉ số $t/\tau_L = 0.1$)`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Lấy đạo hàm dòng khi ngắt khóa $\varepsilon_{tc} = -L\frac{di}{dt} = \varepsilon e^{-Rt/L} \approx 108.58\ \text{V}$`,
            points: 0.8,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính đúng dòng khi đóng khóa $i(50\ \mu\text{s}) = 1.2(1 - e^{-0.1}) \approx 0.1142\ \text{A}$ và năng lượng $W_m = \frac{1}{2}Li^2 \approx 3.260 \times 10^{-4}\ \text{J}$`,
            points: 0.8,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc thật kỹ hai trạng thái khóa $K$ khác nhau giữa hai câu! Câu (a) hỏi lúc **khóa $K$ ngắt** ($i = \frac{\varepsilon}{R}e^{-Rt/L}$), còn câu (b) hỏi lúc **khóa $K$ đóng** ($i = \frac{\varepsilon}{R}(1 - e^{-Rt/L})$).`,
          String.raw`Tính tỉ số không thứ nguyên $\frac{Rt}{L} = \frac{100 \times 50 \times 10^{-6}}{50 \times 10^{-3}} = 0.1$ để tránh sai sót số mũ $10^{-3}, 10^{-6}$.`,
          String.raw`Ở câu (a), do dòng điện giảm theo hàm mũ nên đạo hàm $\frac{di}{dt} < 0$, suy ra $\varepsilon_{tc} = -L\frac{di}{dt} = +\varepsilon e^{-Rt/L} > 0$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm khi khóa $K$ ngắt ($t = 50\ \mu\text{s}$)`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{50 \times 10^{-3}}{100} = 5 \times 10^{-4}\ \text{s} = 500\ \mu\text{s}, \qquad \frac{Rt}{L} = \frac{50\ \mu\text{s}}{500\ \mu\text{s}} = 0.1 \\
\varepsilon_{tc}(t) &= -L\frac{d}{dt}\!\left(\frac{\varepsilon}{R}e^{-Rt/L}\right) = \varepsilon e^{-Rt/L} \\
\varepsilon_{tc}(50\ \mu\text{s}) &= 120 e^{-0.1} \approx 108.58\ \text{V}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường lưu trữ khi khóa $K$ đóng ($t = 50\ \mu\text{s}$)`,
            formula: String.raw`\begin{aligned}
i(50\ \mu\text{s}) &= \frac{\varepsilon}{R}\left(1 - e^{-Rt/L}\right) = \frac{120}{100}\left(1 - e^{-0.1}\right) \approx 0.11420\ \text{A} \\
W_m(50\ \mu\text{s}) &= \frac{1}{2}L\left[i(50\ \mu\text{s})\right]^2 = \frac{1}{2}(0.05)(0.11420)^2 \approx 3.260 \times 10^{-4}\ \text{J} \approx 0.326\ \text{mJ}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Dùng nhầm hàm dòng điện của trạng thái **ngắt khóa** ($e^{-0.1}$) thay vì **đóng khóa** ($1 - e^{-0.1}$) cho câu (b).`,
          String.raw`Đổi sai $\text{mH} = 10^{-3}\ \text{H}$ hoặc $\mu\text{s} = 10^{-6}\ \text{s}$, làm lệch hệ số mũ $Rt/L$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2019–2020 Ca 2 (10/08/2020)',
      },
      {
        id: 'phy00002-1920hk2c2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Giao thoa ánh sáng trắng trên màng polymer phủ thủy tinh (Chương 5)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong giờ thực hành về giao thoa ánh sáng trên bản mỏng, Lan phủ một lớp mỏng vật liệu polymer, dày $t = 500\ \text{nm}$, chiết suất $n = 1.47$ lên bản thủy tinh có chiết suất $n_{tt} = 1.52$. Khi chiếu ánh sáng trắng thẳng góc lên lớp vật liệu polymer, các bạn sinh viên đoán xem:
a) Lan nhìn thấy ánh sáng màu gì?
b) Lan không nhìn thấy ánh sáng màu gì?
Biết: Ánh sáng nhìn thấy có $380\ \text{nm} \le \lambda \le 760\ \text{nm}$`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-2shifts.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên màng mỏng polymer phủ trên bản thủy tinh',
          title: String.raw`Giao thoa màng mỏng polymer phủ trên thủy tinh ($n_0 < n < n_{tt}$)`,
          caption: String.raw`Sơ đồ phản xạ ánh sáng trên lớp màng chiết suất trung gian ($n_0 = 1 < n = 1.47 < n_{tt} = 1.52$).`,
        },
        promptTable: {
          headers: ['Màu', 'Bước sóng'],
          rows: [
            ['Đỏ', String.raw`$640\ \text{nm} - 760\ \text{nm}$`],
            ['Da cam', String.raw`$590\ \text{nm} - 650\ \text{nm}$`],
            ['Vàng', String.raw`$570\ \text{nm} - 600\ \text{nm}$`],
            ['Lục', String.raw`$500\ \text{nm} - 575\ \text{nm}$`],
            ['Lam', String.raw`$450\ \text{nm} - 510\ \text{nm}$`],
            ['Chàm', String.raw`$430\ \text{nm} - 460\ \text{nm}$`],
            ['Tím', String.raw`$380\ \text{nm} - 440\ \text{nm}$`],
          ],
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Nhận diện $n_0 = 1 < n = 1.47 < n_{tt} = 1.52$ nên cả hai tia phản xạ đều đổi pha $\pi$, suy ra $\Delta L = 2nt = 1470\ \text{nm}$`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Thiết lập điều kiện cực đại $2nt = k\lambda$, chặn tìm $k \in \{2, 3\} \implies \lambda = 735\ \text{nm}$ (Đỏ) và $490\ \text{nm}$ (Lam)`,
            points: 0.8,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Thiết lập điều kiện cực tiểu $2nt = \left(k + \frac{1}{2}\right)\lambda$, chặn tìm $k \in \{2, 3\} \implies \lambda = 588\ \text{nm}$ (Vàng) và $420\ \text{nm}$ (Tím)`,
            points: 0.8,
          },
        ],
        thinkingSteps: [
          String.raw`Bước sống còn của bài bản mỏng là so sánh bộ ba chiết suất $n_0 = 1 < n = 1.47 < n_{tt} = 1.52$: cả phản xạ không khí $\to$ polymer lẫn polymer $\to$ thủy tinh đều gặp môi trường chiết quang hơn nên cùng đảo pha $\pi$.`,
          String.raw`Hai sự đảo pha $\pi$ triệt tiêu lẫn nhau $\implies \Delta L = 2nt = 1470\ \text{nm}$. Cực đại (nhìn thấy) ứng với $2nt = k\lambda$; cực tiểu (không nhìn thấy) ứng với $2nt = (k + 1/2)\lambda$.`,
          String.raw`Tìm tất cả số nguyên $k$ sao cho $\lambda \in [380;\; 760]\ \text{nm}$ rồi đối chiếu trực tiếp với bảng 7 màu đề bài cho để gọi tên màu chính xác.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Hiệu quang lộ và Câu (a) — Các bước sóng (màu) Lan nhìn thấy`,
            formula: String.raw`\begin{aligned}
n_0 = 1 < n = 1.47 < n_{tt} = 1.52 &\implies \Delta L = 2nt = 2 \times 1.47 \times 500 = 1470\ \text{nm} \\
2nt &= k\lambda \implies \lambda = \frac{1470}{k}\ (\text{nm}) \\
380 \le \frac{1470}{k} \le 760 &\implies 1.934 \le k \le 3.868 \implies k \in \{2,\; 3\} \\
k = 2 &: \quad \lambda = \frac{1470}{2} = 735\ \text{nm} \in [640;\; 760]\ \text{nm} \\
k = 3 &: \quad \lambda = \frac{1470}{3} = 490\ \text{nm} \in [450;\; 510]\ \text{nm}
\end{aligned}`,
            condition: String.raw`Tra bảng màu đề bài: Lan nhìn thấy ánh sáng **màu Đỏ** ($735\ \text{nm}$) và **màu Lam** ($490\ \text{nm}$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng (màu) Lan không nhìn thấy`,
            formula: String.raw`\begin{aligned}
2nt &= \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{1470}{k + 0.5}\ (\text{nm}) \\
380 \le \frac{1470}{k + 0.5} \le 760 &\implies 1.434 \le k \le 3.368 \implies k \in \{2,\; 3\} \\
k = 2 &: \quad \lambda = \frac{1470}{2.5} = 588\ \text{nm} \in [570;\; 600]\ \text{nm} \\
k = 3 &: \quad \lambda = \frac{1470}{3.5} = 420\ \text{nm} \in [380;\; 440]\ \text{nm}
\end{aligned}`,
            condition: String.raw`Tra bảng màu đề bài: Lan không nhìn thấy ánh sáng **màu Vàng** ($588\ \text{nm}$) và **màu Tím** ($420\ \text{nm}$).`,
          },
        ],
        pitfalls: [
          String.raw`Cộng nhầm $+\lambda/2$ vào $\Delta L$ (nhầm với màng trong không khí), dẫn đến đảo ngược hoàn toàn kết quả giữa câu (a) và câu (b).`,
          String.raw`Không tra đối chiếu vào bảng màu mà chỉ ghi bước sóng bằng số (mất điểm phần kết luận màu sắc).`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2019–2020 Ca 2 (10/08/2020)',
      },
      {
        id: 'phy00002-1920hk2c2-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Xác định loại vân, bậc vân và số cực đại nhiễu xạ một khe (Chương 6)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu chùm ánh sáng có bước sóng $555.53\ \text{nm}$ song song đến một khe hẹp có bề rộng $a = 0.25\ \text{mm}$. Trên màn đặt cách khe một đoạn $D = 1.5\ \text{m}$ ta thấy được nền nhiễu xạ.
a) Tại vị trí trên màn cách cực đại chính giữa một đoạn $y = 1.5\ \text{cm}$ ta quan sát thấy cực đại nhiễu xạ (vân sáng) hay cực tiểu nhiễu xạ (vân tối), bậc mấy?
b) Trên màn có bao nhiêu cực đại nhiễu xạ (vân sáng) mà ta có thể thấy được?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp bề rộng a và phân bố cường độ trên màn',
          title: String.raw`Nhiễu xạ Fraunhofer qua một khe hẹp ($a = 0.25\ \text{mm}$)`,
          caption: String.raw`Sơ đồ chùm sáng song song nhiễu xạ qua khe hẹp và đồ thị phân bố cực đại, cực tiểu trên màn đặt cách khe $D$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Tính đúng $\tan\theta = \frac{y}{D} = 0.01 \implies \sin\theta \approx 0.0099995$ và tỉ số $\frac{a\sin\theta}{\lambda} \approx 4.500$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Đối chiếu $4.5 = 4 + \frac{1}{2}$ kết luận đúng **cực đại nhiễu xạ (vân sáng) bậc $4$**`,
            points: 0.4,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Áp dụng điều kiện $|\sin\theta| < 1 \iff k + \frac{1}{2} < \frac{a}{\lambda} \approx 450.02 \implies k_{\max} = 449$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Kết luận có $898$ cực đại phụ hai bên và $1$ cực đại chính giữa $\implies$ tổng cộng $899$ cực đại nhiễu xạ`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Tính trực tiếp tỉ số không thứ nguyên $u = \frac{a\sin\theta}{\lambda}$. Theo bài giảng Chương 6 HCMUS: nếu $u = k \in \mathbb{Z}^+$ thì là cực tiểu bậc $k$; nếu $u = k + \frac{1}{2}$ ($k = 1, 2, \dots$) thì là cực đại phụ bậc $k$.`,
          String.raw`Chú ý con số $\lambda = 555.53\ \text{nm}$ được người ra đề chọn khéo sao cho với $\sin\theta = \frac{0.01}{\sqrt{1 + 0.01^2}} \approx 0.0099995$, tỉ số $\frac{a\sin\theta}{\lambda} = 4.49998 \approx 4.500 = 4 + \frac{1}{2}$ rất sát (vân sáng bậc $4$, không phải bậc $5$!).`,
          String.raw`Câu (b): Xét điều kiện tồn tại cực đại phụ $a\sin\theta = (k + 1/2)\lambda$ với $|\sin\theta| < 1 \implies k < \frac{a}{\lambda} - 0.5 \approx 449.52 \implies k_{\max} = 449$. Nhớ cộng thêm $1$ cực đại chính giữa ($k = 0$) vào $2 \times 449 = 898$ cực đại phụ!`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Phân loại và xác định bậc vân tại $y = 1.5\ \text{cm}$`,
            formula: String.raw`\begin{aligned}
\tan\theta &= \frac{y}{D} = \frac{1.5 \times 10^{-2}}{1.5} = 0.01 \implies \sin\theta = \frac{\tan\theta}{\sqrt{1 + \tan^2\theta}} \approx 0.00999950 \\
\frac{a\sin\theta}{\lambda} &= \frac{(0.25 \times 10^{-3})(0.00999950)}{555.53 \times 10^{-9}} \approx 4.5000 = 4 + \frac{1}{2}
\end{aligned}`,
            condition: String.raw`Thỏa điều kiện cực đại nhiễu xạ phụ $a\sin\theta = \left(k + \frac{1}{2}\right)\lambda$ với $k = 4 \implies$ **cực đại nhiễu xạ (vân sáng) bậc $4$**.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Tổng số cực đại nhiễu xạ trên màn`,
            formula: String.raw`\begin{aligned}
\left(k + \frac{1}{2}\right)\lambda &< a \implies k < \frac{a}{\lambda} - 0.5 = \frac{0.25 \times 10^{-3}}{555.53 \times 10^{-9}} - 0.5 \approx 450.02 - 0.5 = 449.52 \\
\implies k_{\max} &= 449 \quad (k \in \{1, 2, \dots, 449\}) \\
N_{\max} &= 2k_{\max} + 1 = 2(449) + 1 = 899
\end{aligned}`,
            condition: String.raw`Gồm $1$ cực đại chính giữa ($k = 0$) và $2 \times 449 = 898$ cực đại phụ đối xứng hai bên.`,
          },
        ],
        pitfalls: [
          String.raw`Thấy $4.5$ liền viết nhầm "cực đại bậc $5$" thay vì giải $k + \frac{1}{2} = 4.5 \implies k = 4$ (cực đại bậc $1$ ứng với $1.5$, bậc $2$ ứng với $2.5$, bậc $3$ ứng với $3.5$, bậc $4$ ứng với $4.5$).`,
          String.raw`Quên cộng cực đại trung tâm ($k = 0$) ở câu (b) nên chỉ kết luận $898$ thay vì $899$ cực đại tổng cộng.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2019–2020 Ca 2 (10/08/2020)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 3 — CK HK1 2019–2020 (07/01/2020 · 60 phút · 5 câu × 2.0đ = 10.0đ)
  // Mã lưu trữ: CK19201-PHY00002 · Ảnh gốc: page-08.png
  // =========================================================================
  {
    id: 'mock-PHY00002-2019-2020-hk1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ HK1 · 2019–2020 — Vật lý đại cương 2',
    subtitle: '5 câu tự luận thật · Mã HP PHY00002 · Thi ngày 07/01/2020 · 60 phút',
    yearLabel: 'Đề thi thật · HK1 2019–2020',
    format: 'written',
    durationMinutes: 60,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ I năm học 2019–2020 (ngày 07/01/2020, Mã HP PHY00002, Mã lưu trữ CK19201-PHY00002)** — gồm **5 câu tự luận** ($5 \times 2.0 = 10.0$ điểm), thời gian làm bài **60 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi: Sách *Vật lý đại cương 2 (Điện từ - Quang)* và *Sách Bài tập* của Nguyễn Thành Vấn (bản in), vở chép tay bài giảng (bản chính), và slide bài giảng Vật lý đại cương 2 (cấm tài liệu photocopy trừ slide bài giảng).`,
      String.raw`Lưu ý bản in gốc: đề in nhầm nhãn **"Câu 3"** hai lần cho Câu 3 (vân tròn Newton) và Câu 4 (giao thoa bản mỏng), đã được sửa tay thành Câu 4 trên bản quét gốc.`,
      String.raw`Hằng số chuẩn: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$, phổ ánh sáng nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
    ],
    questions: [
      {
        id: 'phy00002-1920hk1-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Cảm ứng từ của vòng dây gồm ba cung tròn đồng tâm (Chương 3)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Hãy tính độ lớn cảm ứng từ tại điểm $P$ theo hình vẽ, biết rằng cường độ dòng điện chạy trong vòng dây là $3.857\ \text{A}$ và $r = 1.411\ \text{m}$.

*(Mô tả hình vẽ gốc: Một vòng dây dẫn khép kín đồng phẳng quanh tâm $P$ gồm $3$ cung tròn đồng tâm $P$ nối với nhau bởi $3$ đoạn dây thẳng hướng xuyên tâm qua $P$: nửa đường tròn phía dưới bán kính $R_1 = 3r$ chắn góc $180^\circ$; cung phần tư góc trên bên trái bán kính $R_2 = 2r$ chắn góc $90^\circ$; cung phần tư góc trên bên phải bán kính $R_3 = r$ chắn góc $90^\circ$. Ba đoạn thẳng nối $AF$ nằm ngang trái, $ED$ thẳng đứng trên, $CB$ nằm ngang phải đều nằm trên các tia xuất phát từ $P$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-double-concentric-arcs.svg',
          alt: 'Sơ đồ tham khảo vòng dây kín gồm các cung tròn đồng tâm nối bằng đoạn thẳng hướng tâm',
          title: String.raw`Vòng dây kín gồm các cung tròn đồng tâm $P$ nối bằng đoạn xuyên tâm`,
          caption: String.raw`Sơ đồ tham khảo phương pháp tách các cung tròn đồng tâm và đoạn thẳng xuyên tâm qua $P$; lưu ý xét đúng chiều dòng thực tế trên cả $3$ cung bán kính $3r, 2r, r$ trong vòng kín của đề bài (khác cấu hình $2$ cung ngược chiều $R_1 < R_2$ trên hình mẫu).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Lập luận ba đoạn dây thẳng $AF, ED, CB$ đều có đường kéo dài đi qua $P$ nên đóng góp cảm ứng từ bằng $0$`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Viết đúng độ lớn cảm ứng từ của từng cung tròn: $B_1 = \frac{\mu_0 I}{12r}$, $B_2 = \frac{\mu_0 I}{16r}$, $B_3 = \frac{\mu_0 I}{8r}$`,
            points: 0.8,
          },
          {
            id: 'r3',
            label: String.raw`Nhận diện dòng điện trong mạch kín chạy cùng một chiều quay trên cả 3 cung nên $\vec{B}_1, \vec{B}_2, \vec{B}_3$ cùng chiều, rút gọn $B_P = \frac{13\mu_0 I}{48r}$`,
            points: 0.4,
          },
          {
            id: 'r4',
            label: String.raw`Thế số $I = 3.857\ \text{A}$, $r = 1.411\ \text{m}$ tính chính xác $B_P \approx 9.303 \times 10^{-7}\ \text{T}$`,
            points: 0.4,
          },
        ],
        thinkingSteps: [
          String.raw`Chia vòng dây kín thành $3$ đoạn thẳng xuyên tâm ($AF, ED, CB$) và $3$ cung tròn đồng tâm $P$ với bán kính lần lượt $3r$ (góc $\pi$), $2r$ (góc $\pi/2$) và $r$ (góc $\pi/2$).`,
          String.raw`Mọi đoạn thẳng đều đi qua tâm $P$ nên chỉ có $3$ cung tròn đóng góp từ trường. Vì đây là một vòng kín đơn không tự cắt, dù dòng điện $I$ chạy thuận hay ngược chiều kim đồng hồ thì cả $3$ cung đều quay cùng một chiều quanh $P \implies \vec{B}_1 \uparrow\uparrow \vec{B}_2 \uparrow\uparrow \vec{B}_3$.`,
          String.raw`Cộng đại số $B_P = B_1 + B_2 + B_3$ ở dạng biểu thức chữ $\frac{13\mu_0 I}{48r}$ trước rồi mới thay các số thập phân lẻ $I = 3.857\ \text{A}, r = 1.411\ \text{m}$ để tránh sai số làm tròn.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Biểu thức tổng hợp cảm ứng từ tại $P$ từ $3$ cung tròn đồng tâm`,
            formula: String.raw`\begin{aligned}
B_1 &= \frac{\mu_0 I}{4\pi (3r)}\cdot \pi = \frac{\mu_0 I}{12r}, \qquad B_2 = \frac{\mu_0 I}{4\pi (2r)}\cdot \frac{\pi}{2} = \frac{\mu_0 I}{16r}, \qquad B_3 = \frac{\mu_0 I}{4\pi r}\cdot \frac{\pi}{2} = \frac{\mu_0 I}{8r} \\
B_P &= B_1 + B_2 + B_3 = \frac{\mu_0 I}{4r}\left(\frac{1}{3} + \frac{1}{4} + \frac{1}{2}\right) = \frac{\mu_0 I}{4r}\cdot \frac{13}{12} = \frac{13\mu_0 I}{48r}
\end{aligned}`,
            condition: String.raw`Ba đoạn thẳng hướng tâm đều có $d\vec{l} \parallel \vec{r}$ nên đóng góp bằng $0$; cả ba cung có cùng chiều quay quanh $P$ nên $\vec{B}_1, \vec{B}_2, \vec{B}_3$ cùng hướng.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Thế số tìm độ lớn $B_P$`,
            formula: String.raw`\begin{aligned}
B_P &= \frac{13 \times (4\pi \times 10^{-7}) \times 3.857}{48 \times 1.411} \approx 9.303 \times 10^{-7}\ \text{T}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Quên hệ số $2$ hoặc $3$ ở bán kính các cung ($2r, 3r$) hoặc nhầm góc của cung dưới là $90^\circ$ thay vì nửa đường tròn $180^\circ$.`,
          String.raw`Trừ nhầm cảm ứng từ của cung nhỏ $r$ khỏi cung lớn $3r$ dù tất cả đều thuộc cùng một vòng kín nên dòng điện quay cùng chiều quanh $P$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2019–2020 (07/01/2020)',
      },
      {
        id: 'phy00002-1920hk1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Mạch RL đóng khóa: suất điện động tự cảm & năng lượng từ trường (Chương 4)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nguồn điện có suất điện động $\varepsilon = 36\ (\text{V})$ mắc nối tiếp với cuộn dây thuần điện trở có độ tự cảm $L = 0.2\ (\text{H})$, điện trở $R = 10\ (\Omega)$ và khóa $K$. Khi khóa $K$ đóng, cường độ dòng điện chạy qua cuộn dây có dạng: $i = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right)\ (\text{A})$, với $\tau_L$ là thời gian tự cảm, $\tau_L = L/R$.
a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $20\ (\text{ms})$ kể từ khi $K$ đóng.
b) Tính năng lượng từ trường $W_m$ tại thời điểm $t = \tau_L$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL và đồ thị quá độ dòng điện khi đóng khóa K',
          title: String.raw`Mạch $RL$ nối tiếp khi đóng khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đặc trưng tăng dòng điện theo hằng số thời gian tự cảm $\tau_L$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng hằng số thời gian $\tau_L = \frac{L}{R} = 0.02\ \text{s} = 20\ \text{ms}$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính đạo hàm $\varepsilon_{tc} = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}$ và thế $t = 20\ \text{ms} = \tau_L$ ra $\varepsilon_{tc} \approx -13.24\ \text{V}$ ($|\varepsilon_{tc}| \approx 13.24\ \text{V}$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính $i(\tau_L) = 3.6(1 - e^{-1}) \approx 2.276\ \text{A}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính năng lượng từ trường $W_m(\tau_L) = \frac{1}{2}L[i(\tau_L)]^2 \approx 0.5179\ \text{J}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Nhận ra $\tau_L = L/R = 0.2/10 = 0.02\ \text{s} = 20\ \text{ms}$ trùng đúng thời điểm hỏi ở câu (a), nên $t/\tau_L = 1$.`,
          String.raw`Đạo hàm trực tiếp $i(t)$ để rút ra $\varepsilon_{tc}(t) = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}$ rồi thế $t = \tau_L$.`,
          String.raw`Với câu (b), tính cường độ dòng điện tức thời $i(\tau_L)$ rồi thay vào $W_m = \frac{1}{2}Li^2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm tại $t = 20\ \text{ms}$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.2}{10} = 0.02\ \text{s} = 20\ \text{ms} \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = -L\cdot \frac{\varepsilon}{R}\cdot \frac{1}{\tau_L}e^{-t/\tau_L} = -\varepsilon e^{-t/\tau_L} \\
\varepsilon_{tc}(20\ \text{ms}) &= -36 e^{-1} \approx -13.24\ \text{V} \implies |\varepsilon_{tc}| \approx 13.24\ \text{V}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường $W_m$ tại $t = \tau_L$`,
            formula: String.raw`\begin{aligned}
i(\tau_L) &= \frac{\varepsilon}{R}\left(1 - e^{-1}\right) = \frac{36}{10}\left(1 - e^{-1}\right) \approx 2.2756\ \text{A} \\
W_m(\tau_L) &= \frac{1}{2}L\left[i(\tau_L)\right]^2 = \frac{1}{2}(0.2)\left[3.6\left(1 - e^{-1}\right)\right]^2 \approx 0.5179\ \text{J}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Đồ thị tỉ số năng lượng từ trường trong cuộn cảm tại thời điểm tự cảm',
            title: String.raw`Minh họa Câu (b) — Năng lượng từ trường $W_m(t)$ tại $t = \tau_L$`,
            caption: String.raw`Đồ thị $W_m(t)/W_{\max} = (1 - e^{-t/\tau_L})^2$ cho thấy tại $t = \tau_L$ cuộn cảm tích trữ khoảng $40\%$ năng lượng cực đại.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $20\ \text{ms} = 0.02\ \text{s}$ dẫn đến tính $e^{-1000} \approx 0$.`,
          String.raw`Quên bình phương hệ số $(1 - e^{-1})$ khi tính năng lượng từ trường $W_m = \frac{1}{2}Li^2$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2019–2020 (07/01/2020)',
      },
      {
        id: 'phy00002-1920hk1-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Hệ thống vân tròn Newton trong không khí và chất lỏng (Chương 5)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong hệ thống vân tròn Newton, biết bán kính cong $R = 10\ \text{m}$, bước sóng ánh sáng tới $589\ \text{nm}$ và chiếu thẳng góc với hệ quang học.
a) Hãy xác định bán kính vân sáng và vân tối thứ ba.
b) Đổ đầy một chất lỏng vào khe giữa thấu kính và bản thủy tinh phẳng. Xác định chiết suất chất lỏng đó nếu bán kính của vân tối thứ ba bằng $3.65\ \text{mm}$ và vân tối ở tâm là vân tối số không.`,
        promptFigure: {
          src: '/figures/phy00002/c5-newton-rings.svg',
          alt: 'Sơ đồ hệ vân tròn Newton giữa thấu kính phẳng-lồi bán kính cong R và bản thủy tinh phẳng',
          title: String.raw`Hệ quang học vân tròn Newton ($R = 10\ \text{m}$)`,
          caption: String.raw`Mặt cắt thấu kính phẳng–lồi tiếp xúc bản phẳng và hệ vân tròn đồng tâm có vân tối số $0$ tại tâm $O$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết đúng công thức bán kính vân tròn Newton theo quy ước tâm là vân tối $k = 0$: vân tối $r_{t,k} = \sqrt{\frac{k R\lambda}{n_0}}$ và vân sáng $r_{s,k} = \sqrt{\frac{(k + 1/2) R\lambda}{n_0}}$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Xác định đúng vân sáng thứ ba ứng với $k = 2$ ($k + \frac{1}{2} = 2.5$) $\implies r_{s3} \approx 3.837\ \text{mm}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (a): Xác định đúng vân tối thứ ba ứng với $k = 3 \implies r_{t3} \approx 4.204\ \text{mm}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Thiết lập $r'_{t3} = \sqrt{\frac{3R\lambda}{n}}$ và tính đúng chiết suất $n = \frac{3R\lambda}{(r'_{t3})^2} \approx 1.326$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Theo chuẩn *Bài giảng Chương 5* HCMUS (và câu (b) cũng khẳng định rõ *"vân tối ở tâm là vân tối số không"*): do phản xạ ở mặt bản thủy tinh phẳng gây đảo pha $\pi$ ($\Delta L = 2n_0 d + \frac{\lambda}{2}$ với $d \approx \frac{r^2}{2R}$), vân tối ứng với $r_{t,k} = \sqrt{k R\lambda/n_0}$ ($k = 0, 1, 2, \dots$) nên vân tối thứ $3$ có $k = 3$.`,
          String.raw`Cẩn thận thứ tự đếm vân sáng! Không có vân sáng ở tâm, nên vân sáng thứ $1$ ứng với $k = 0$ ($\frac{1}{2}$), vân sáng thứ $2$ ứng với $k = 1$ ($\frac{3}{2}$), và **vân sáng thứ $3$ ứng với $k = 2$** ($k + \frac{1}{2} = 2.5 = 3 - \frac{1}{2}$)!`,
          String.raw`Ở câu (b), đổ chất lỏng chiết suất $n$ ($1 < n < n_g$, với $n_g \approx 1.5$ là chiết suất thủy tinh) vào khe thì vẫn giữ vân tối tại tâm ($k = 0$) và bán kính co lại theo hệ số $1/\sqrt{n}$: $n = \left(r_{t3}/r'_{t3}\right)^2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Bán kính vân sáng thứ ba ($r_{s3}$) và vân tối thứ ba ($r_{t3}$) trong không khí ($n_0 = 1$)`,
            formula: String.raw`\begin{aligned}
\Delta L &= 2n_0 d + \frac{\lambda}{2} = n_0\frac{r^2}{R} + \frac{\lambda}{2} \\
r_{s,k} &= \sqrt{\left(k + \frac{1}{2}\right)R\lambda} \quad (k = 0, 1, 2, \dots), \qquad r_{t,k} = \sqrt{k R\lambda} \quad (k = 0, 1, 2, \dots) \\
r_{s3} &= \sqrt{\left(2 + \frac{1}{2}\right)(10)(589 \times 10^{-9})} = \sqrt{1.4725 \times 10^{-5}} \approx 3.837 \times 10^{-3}\ \text{m} = 3.837\ \text{mm} \\
r_{t3} &= \sqrt{3(10)(589 \times 10^{-9})} = \sqrt{1.767 \times 10^{-5}} \approx 4.204 \times 10^{-3}\ \text{m} = 4.204\ \text{mm}
\end{aligned}`,
            condition: String.raw`Vân tối tâm là $k = 0 \implies$ vân tối thứ ba có $k = 3$; vân sáng thứ nhất là $k = 0 \implies$ vân sáng thứ ba có $k = 2$ ($k + 1/2 = 2.5$).`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Chiết suất $n$ của chất lỏng trong khe`,
            formula: String.raw`\begin{aligned}
r'_{t3} &= \sqrt{\frac{3R\lambda}{n}} \implies n = \frac{3R\lambda}{(r'_{t3})^2} = \frac{3(10)(589 \times 10^{-9})}{(3.65 \times 10^{-3})^2} = \frac{1.767 \times 10^{-5}}{1.33225 \times 10^{-5}} \approx 1.326
\end{aligned}`,
            condition: String.raw`Kiểm tra vật lý: $n \approx 1.326 < n_g \approx 1.5$ (chiết suất thủy tinh), thỏa điều kiện vân tối trung tâm ($k = 0$) không đổi.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $k = 3$ vào $r_{s,k} = \sqrt{(k + 1/2)R\lambda}$ (ra $\sqrt{3.5 R\lambda}$, thực chất là vân sáng thứ $4$!).`,
          String.raw`Nhầm vân tối thứ ba là $k = 2$ dù đề đã ghi tường minh *"vân tối ở tâm là vân tối số không"*.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2019–2020 (07/01/2020)',
      },
      {
        id: 'phy00002-1920hk1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm — đề gốc in nhầm "Câu 3") — Giao thoa ánh sáng trên bản mỏng (Chương 5)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu chùm ánh sáng nhìn thấy lên thẳng góc với lớp vật liệu mỏng, dày $t = 800\ (\text{nm})$, chiết suất $n$, đặt trong không khí. Quan sát các tia phản xạ ta thấy chỉ có 2 tia sáng nhìn thấy có bước sóng $\lambda_1 = 700\ (\text{nm})$ và $\lambda_2 = 500\ (\text{nm})$.
a) Tính chiết suất $n$ của lớp mỏng.
b) Đặt lớp mỏng này nằm trên bản vật liệu có chiết suất $n_1 = 2.75$. Tính các bước sóng trong phổ ánh sáng nhìn thấy còn thiếu trong các tia phản xạ. Biết phổ ánh sáng nhìn thấy có bước sóng $380\ (\text{nm}) \le \lambda \le 760\ (\text{nm})$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên bản mỏng đặt trong không khí',
          title: String.raw`Câu (a) — Giao thoa bản mỏng đặt trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Sơ đồ phản xạ hai tia trên lớp mỏng đặt trong không khí ở câu (a); ở câu (b) xét tiếp trường hợp đặt trên bản vật liệu $n_1 = 2.75$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Thiết lập điều kiện cực đại phản xạ trong không khí $2nt = \left(k + \frac{1}{2}\right)\lambda$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Giải hai bậc liên tiếp ra $k = 2$, $2nt = 1750\ \text{nm}$ và $n = 1.09375$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Biện luận $1 < n < 2.75$ nên điều kiện cực tiểu (còn thiếu) là $2nt = \left(k + \frac{1}{2}\right)\lambda$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tìm đủ 3 bước sóng trong $[380;\; 760]\ \text{nm}$: $700\ \text{nm}$, $500\ \text{nm}$ và $388.89\ \text{nm}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Đây là cùng dạng đề bản mỏng kinh điển của HCMUS (lặp lại nguyên văn ở HK1 2020–2021 Câu 4): màng trong không khí chỉ đảo pha $1$ lần ở mặt trên nên cực đại phản xạ thỏa $2nt = (k + 1/2)\lambda$.`,
          String.raw`Từ hai bậc liên tiếp $\lambda_1 = 700\ \text{nm}$ và $\lambda_2 = 500\ \text{nm}$, giải tìm $k = 2 \implies 2nt = 1750\ \text{nm} \implies n = 1.09375$.`,
          String.raw`Khi đặt lên bản vật liệu $n_1 = 2.75 > n$, cả hai mặt phản xạ đều đảo pha $\pi$ nên cực tiểu (bước sóng bị thiếu) thỏa chính phương trình $2nt = (k + 1/2)\lambda$; kiểm tra cẩn thận đến tận $k = 4$ để không sót $388.89\ \text{nm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Chiết suất $n$ của lớp mỏng đặt trong không khí`,
            formula: String.raw`\begin{aligned}
2nt &= \left(k + \frac{1}{2}\right)\lambda_1 = \left(k + \frac{3}{2}\right)\lambda_2 \\
700\left(k + 0.5\right) &= 500\left(k + 1.5\right) \implies 200k = 400 \implies k = 2 \\
2nt &= 2.5 \times 700 = 1750\ \text{nm} \implies n = \frac{1750}{2 \times 800} = 1.09375
\end{aligned}`,
            condition: String.raw`Trong không khí ($n_0 = 1 < n$): tia phản xạ mặt trên đảo pha $\pi$, mặt dưới không đảo pha $\implies \Delta L = 2nt + \lambda/2$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng còn thiếu khi đặt trên bản $n_1 = 2.75$`,
            formula: String.raw`\begin{aligned}
1 < n < n_1 = 2.75 &\implies \Delta L = 2nt = \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{1750}{k + 0.5}\ (\text{nm}) \\
380 \le \frac{1750}{k + 0.5} \le 760 &\implies 1.803 \le k \le 4.105 \implies k \in \{2,\; 3,\; 4\} \\
k = 2 &: \quad \lambda = 700.0\ \text{nm}; \qquad k = 3: \quad \lambda = 500.0\ \text{nm}; \qquad k = 4: \quad \lambda \approx 388.89\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ giao thoa bản mỏng trên bản đế chiết suất lớn hơn có hai lần đảo pha',
            title: String.raw`Minh họa Câu (b) — Lớp mỏng trên bản đế $n_1 = 2.75$ ($1 < n < n_1$)`,
            caption: String.raw`Cả hai mặt phân cách đều đảo pha $\pi$ nên hiệu quang lộ là $\Delta L = 2nt$.`,
          },
        ],
        pitfalls: [
          String.raw`Chỉ chép lại $700\ \text{nm}$ và $500\ \text{nm}$ ở câu (b) mà quên kiểm tra $k = 4$ ($\lambda \approx 388.89\ \text{nm}$ vẫn thuộc $[380;\; 760]\ \text{nm}$).`,
          String.raw`Đặt sai điều kiện cực tiểu khi có thêm đế $n_1 = 2.75 > n$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2019–2020 (07/01/2020 · bản gốc in nhầm Câu 3)',
      },
      {
        id: 'phy00002-1920hk1-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Vị trí trùng nhau đầu tiên của vân tối nhiễu xạ một khe (Chương 6)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu đồng thời ánh sáng có bước sóng $600\ \text{nm}$ và $400\ \text{nm}$ thẳng góc vào một khe hẹp có bề rộng $0.4\ \text{mm}$. Sau khe hẹp $1.5\ \text{m}$ đặt một màn quan sát để ghi nhận hình ảnh của hai nền nhiễu xạ. Tính khoảng cách từ tâm nhiễu xạ đến vị trí trùng nhau đầu tiên của hai vân tối trong nền nhiễu xạ.`,
        promptFigure: {
          src: '/figures/phy00002/c6-single-slit-two-wavelengths.svg',
          alt: 'Đồ thị chồng chập hai nền nhiễu xạ qua một khe hẹp ứng với hai bước sóng đồng thời',
          title: String.raw`Nhiễu xạ một khe hẹp đồng thời hai bước sóng $600\ \text{nm}$ và $400\ \text{nm}$`,
          caption: String.raw`Hai phân bố cường độ nhiễu xạ một khe chồng lên nhau trên cùng trục góc lệch và vị trí trùng nhau của các vân tối.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết điều kiện cực tiểu nhiễu xạ qua một khe $a\sin\theta = k\lambda$ và lập hệ thức trùng vân $k_1\lambda_1 = k_2\lambda_2$`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Rút gọn $\frac{k_1}{k_2} = \frac{400}{600} = \frac{2}{3} \implies$ vị trí trùng đầu tiên ứng với $k_1 = 2,\; k_2 = 3$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Kiểm tra góc nhỏ $\sin\theta = 3 \times 10^{-3} \ll 1$ và tính $y \approx D\frac{k_1\lambda_1}{a} = 4.50\ \text{mm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Hai vân tối nhiễu xạ trùng nhau tại cùng góc lệch $\theta$ khi $a\sin\theta = k_1\lambda_1 = k_2\lambda_2$ với $k_1, k_2 \in \mathbb{Z}^+$.`,
          String.raw`Tỉ số tối giản $\frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} = \frac{400}{600} = \frac{2}{3}$ cho ngay cặp bậc nhỏ nhất $k_1 = 2$ (của $600\ \text{nm}$) trùng với $k_2 = 3$ (của $400\ \text{nm}$).`,
          String.raw`Kiểm tra $\sin\theta = \frac{2 \times 600 \times 10^{-9}}{0.4 \times 10^{-3}} = 3 \times 10^{-3} \ll 1$, nên xấp xỉ góc nhỏ $y \approx D\sin\theta$ cực kỳ chính xác.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tìm cặp bậc vân tối trùng nhau đầu tiên và khoảng cách $y$`,
            formula: String.raw`\begin{aligned}
k_1\lambda_1 &= k_2\lambda_2 \implies \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} = \frac{400}{600} = \frac{2}{3} \implies k_1 = 2, \quad k_2 = 3 \\
\sin\theta &= \frac{k_1\lambda_1}{a} = \frac{2 \times 600 \times 10^{-9}}{0.4 \times 10^{-3}} = 3.0 \times 10^{-3} \ll 1 \\
y &\approx D\sin\theta = 1.5 \times 3.0 \times 10^{-3} = 4.50 \times 10^{-3}\ \text{m} = 4.50\ \text{mm}
\end{aligned}`,
            condition: String.raw`Vì $\sin\theta = 0.003 \ll 1$, sai khác giữa $D\tan\theta$ và $D\sin\theta$ nhỏ hơn $0.0005\%$.`,
          },
        ],
        pitfalls: [
          String.raw`Đổi sai đơn vị $a = 0.4\ \text{mm} = 4 \times 10^{-4}\ \text{m}$ hoặc $\lambda = 600 \times 10^{-9}\ \text{m}$.`,
          String.raw`Lấy nhầm $k_1 = 3, k_2 = 2$ (đảo ngược tỉ số bước sóng $\lambda_1/\lambda_2$ thay vì $\lambda_2/\lambda_1$).`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật HCMUS · HK1 2019–2020 (07/01/2020)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 4 — CK HK3 (HK HÈ) 2018–2019 (17/08/2019 · 90 phút · 5 câu × 2.0đ = 10.0đ)
  // Mã lưu trữ: CK18193-PHY00002 · Ảnh gốc: page-07.png
  // LƯU Ý: Câu 1 thuộc Chương 1–2 (Tĩnh điện — ngoài phạm vi CK 50% năm nay)
  // =========================================================================
  {
    id: 'mock-PHY00002-2018-2019-hk3',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ HK3 (HK Hè) · 2018–2019 — Vật lý đại cương 2',
    subtitle: '5 câu tự luận thật · Mã HP PHY00002 · Thi ngày 17/08/2019 · 90 phút',
    yearLabel: 'Đề thi thật · HK3 (HK Hè) 2018–2019',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ 3 (HK Hè) năm học 2018–2019 (ngày 17/08/2019, Mã HP PHY00002, Mã lưu trữ CK18193-PHY00002)** — gồm **5 câu tự luận** ($5 \times 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi: Sách *Vật lý ĐC 2 (Điện - Từ - Quang)*, sách BT *Vật lý ĐC 2*, vở ghi chép tay cá nhân và slides bài giảng (cấm các loại tài liệu photocopy trừ slides bài giảng).`,
      String.raw`**Lưu ý phạm vi ôn thi cuối kỳ 50% năm nay:** Đề HK Hè 2018–2019 thi tổng hợp toàn môn nên **Câu 1 thuộc Chương 1–2 (Tĩnh điện học)** — được giữ nguyên văn và giải đầy đủ để tham khảo, đồng thời gắn nhãn ngoài phạm vi CK (Chương 3–6).`,
      String.raw`Hằng số chuẩn: $k_e = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$, phổ ánh sáng nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
    ],
    questions: [
      {
        id: 'phy00002-1819hk3-q1',
        number: 1,
        section: 'Câu 1 (2.0 điểm) — Quả cầu dẫn điện đặt trong vỏ cầu dẫn (Ch.1–2 Tĩnh điện · Ngoài phạm vi CK 50%)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một quả cầu đặc có bán kính $2\ \text{cm}$ được tích một điện thế $V_0 = 900\ \text{V}$. Đặt quả cầu vào một vỏ cầu có bán kính trong $3\ \text{cm}$ và bán kính ngoài $4\ \text{cm}$, mang điện tích $-1\ \text{nC}$. Hãy xác định cường độ điện trường và điện thế tại:
a. Bề mặt quả cầu.
b. Mặt ngoài cùng của vỏ cầu.`,
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng điện tích ban đầu của quả cầu đặc $q_0 = \frac{V_0 R_1}{k_e} = +2\ \text{nC}$ và phân bố hưởng ứng trên vỏ cầu: $q_{\text{in}} = -2\ \text{nC}$, $q_{\text{out}} = +1\ \text{nC}$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính cường độ điện trường tại bề mặt quả cầu $E_a = k_e\frac{q_0}{R_1^2} = 45000\ \text{V/m}$ và điện thế $V_a = k_e\left(\frac{q_0}{R_1} + \frac{q_{\text{in}}}{R_2} + \frac{q_{\text{out}}}{R_3}\right) = 525\ \text{V}$`,
            points: 0.7,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính cường độ điện trường tại mặt ngoài vỏ cầu $E_b = k_e\frac{q_0 + Q}{R_3^2} = 5625\ \text{V/m}$ và điện thế $V_b = k_e\frac{q_0 + Q}{R_3} = 225\ \text{V}$`,
            points: 0.7,
          },
        ],
        thinkingSteps: [
          String.raw`Bước 1 (trước khi đặt vào vỏ cầu): Quả cầu dẫn cô lập bán kính $R_1 = 2\ \text{cm}$ có điện thế $V_0 = k_e\frac{q_0}{R_1} = 900\ \text{V} \implies q_0 = +2\ \text{nC}$.`,
          String.raw`Bước 2 (đặt đồng tâm vào vỏ cầu dẫn mang điện tích $Q = -1\ \text{nC}$): Trong bề dày thành kim loại vỏ cầu ($R_2 < r < R_3$), điện trường bằng $0$. Theo định lý Gauss, mặt trong $R_2$ tích điện hưởng ứng $q_{\text{in}} = -q_0 = -2\ \text{nC}$; theo bảo toàn điện tích, mặt ngoài $R_3$ mang $q_{\text{out}} = Q - q_{\text{in}} = +1\ \text{nC}$.`,
          String.raw`Bước 3: Áp dụng Định lý Gauss cho $E$ (chỉ phụ thuộc tổng điện tích bên trong mặt cầu đi qua điểm xét) và nguyên lý chồng chất cho điện thế $V$ (cộng đóng góp của cả 3 lớp mặt cầu $R_1, R_2, R_3$; lưu ý chọn gốc điện thế $V(\infty) = 0$).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Xác định điện tích quả cầu $q_0$ và phân bố điện tích trên hai mặt vỏ cầu`,
            formula: String.raw`\begin{aligned}
R_1 &= 0.02\ \text{m}, \quad R_2 = 0.03\ \text{m}, \quad R_3 = 0.04\ \text{m}, \quad Q = -1\ \text{nC} \\
q_0 &= \frac{V_0 R_1}{k_e} = \frac{900 \times 0.02}{9 \times 10^9} = 2 \times 10^{-9}\ \text{C} = +2\ \text{nC} \\
q_{\text{in}} &= -q_0 = -2\ \text{nC}, \qquad q_{\text{out}} = Q - q_{\text{in}} = (-1) - (-2) = +1\ \text{nC}
\end{aligned}`,
            condition: String.raw`Giả thiết tiêu chuẩn hệ quả cầu và vỏ cầu dẫn điện đồng tâm ở trạng thái cân bằng tĩnh điện.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-electrostatic-concentric-spheres.svg',
            alt: 'Sơ đồ quả cầu dẫn điện đặc đặt đồng tâm trong vỏ cầu dẫn điện rỗng với phân bố điện tích cảm ứng',
            title: String.raw`Minh họa phân bố điện tích hưởng ứng và điện trường trong hệ vỏ cầu đồng tâm`,
            caption: String.raw`Quả cầu đặc bán kính $R_1$ mang điện tích $q_0$, mặt trong vỏ cầu ($R_2$) cảm ứng $-q_0$, mặt ngoài ($R_3$) mang $q_{\text{out}} = q_0 + Q$; trong thành dẫn ($R_2 < r < R_3$) có $\vec{E} = \vec{0}$.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (a) — Cường độ điện trường $E_a$ và điện thế $V_a$ tại bề mặt quả cầu ($r = R_1$)`,
            formula: String.raw`\begin{aligned}
E_a &= k_e\frac{q_0}{R_1^2} = (9 \times 10^9)\frac{2 \times 10^{-9}}{(0.02)^2} = 45000\ \text{V/m} = 45\ \text{kV/m} \\
V_a &= k_e\left(\frac{q_0}{R_1} + \frac{q_{\text{in}}}{R_2} + \frac{q_{\text{out}}}{R_3}\right) \\
&= (9 \times 10^9)\left(\frac{2 \times 10^{-9}}{0.02} + \frac{-2 \times 10^{-9}}{0.03} + \frac{1 \times 10^{-9}}{0.04}\right) = 900 - 600 + 225 = 525\ \text{V}
\end{aligned}`,
            condition: String.raw`Vectơ $\vec{E}_a$ hướng xuyên tâm ra ngoài; điện thế mặt quả cầu giảm từ $900\ \text{V}$ xuống $525\ \text{V}$ do có vỏ cầu mang điện âm bao quanh.`,
          },
          {
            type: 'formula',
            title: String.raw`3. Câu (b) — Cường độ điện trường $E_b$ và điện thế $V_b$ tại mặt ngoài cùng vỏ cầu ($r = R_3$)`,
            formula: String.raw`\begin{aligned}
q_0 + Q &= (+2) + (-1) = +1\ \text{nC} = q_{\text{out}} \\
E_b &= k_e\frac{q_0 + Q}{R_3^2} = (9 \times 10^9)\frac{1 \times 10^{-9}}{(0.04)^2} = 5625\ \text{V/m} \\
V_b &= k_e\frac{q_0 + Q}{R_3} = (9 \times 10^9)\frac{1 \times 10^{-9}}{0.04} = 225\ \text{V}
\end{aligned}`,
            condition: String.raw`Vectơ $\vec{E}_b$ hướng xuyên tâm ra ngoài; kiểm tra lại hiệu điện thế $V_a - V_b = \int_{R_1}^{R_2} k_e\frac{q_0}{r^2}dr = 300\ \text{V} \implies V_a = 225 + 300 = 525\ \text{V}$.`,
          },
        ],
        pitfalls: [
          String.raw`Nghĩ rằng điện thế tại bề mặt quả cầu vẫn giữ nguyên $900\ \text{V}$ sau khi đặt vào vỏ cầu — thực chất **điện tích $q_0$** mới bảo toàn, còn **điện thế $V_a$** thay đổi do cộng thêm điện thế do $q_{\text{in}}$ và $q_{\text{out}}$ gây ra!`,
          String.raw`Dùng sai tổng điện tích mặt ngoài vỏ cầu là $Q = -1\ \text{nC}$ thay vì $q_0 + Q = +1\ \text{nC}$.`,
        ],
        sourceTag: 'Đề thi thật HCMUS · HK3 2018–2019 (Ngoài phạm vi CK 50% năm nay — Ch.1–2 Tĩnh điện)',
      },
      {
        id: 'phy00002-1819hk3-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Vectơ cảm ứng từ của dây uốn gồm cung tròn và hai tia thẳng (Chương 3)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Cho một dây dẫn dài vô hạn mang dòng điện $1\ \text{A}$, được uốn như hình 1. Biết rằng, $R = 10\ \text{cm}$, $\alpha = 45^\circ$. Hãy xác định vector cảm ứng từ tại $O$.

*(Mô tả hình vẽ gốc — Hình 1: Điểm $O$ là tâm đường tròn bán kính $R$. Điểm $A$ nằm thẳng đứng phía dưới $O$ ($OA = R$); dây bán vô hạn $Ax$ nằm ngang kéo dài sang trái từ $A$ đến $-\infty$ và tiếp tuyến với đường tròn tại $A$ ($OA \perp Ax$). Điểm $B$ nằm trên đường tròn sao cho bán kính $OB$ lệch về bên trái $OA$ một góc $\alpha = 45^\circ$; dây bán vô hạn $yB$ nằm ngang đi từ $-\infty$ bên trái tới $B$. Dòng điện $I = 1\ \text{A}$ chạy theo chiều $y \to B \to$ thuận chiều kim đồng hồ dọc theo cung lớn $BA$ góc $360^\circ - \alpha = 315^\circ \to A \to x$ sang trái.)*`,
        promptFigure: {
          src: '/figures/phy00002/c3-bent-wire-arc.svg',
          alt: 'Sơ đồ tham khảo nguyên lý chồng chất từ trường cho dây uốn gồm cung tròn và các tia thẳng nửa vô hạn',
          title: String.raw`Chồng chất từ trường của dây dẫn uốn gồm cung tròn và hai tia thẳng`,
          caption: String.raw`Sơ đồ tham khảo phương pháp tách dây dẫn uốn thành các đoạn thẳng nửa vô hạn và cung tròn tâm $O$; đối chiếu đúng cung $315^\circ$ và hai tia $Ax, yB$ của Hình 1.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Chia dây thành 3 phần: cung tròn lớn $BA$ ($315^\circ$), nửa đường thẳng $Ax$, và nửa đường thẳng $yB$; xác định đúng chiều từng vectơ ($\vec{B}_1 \otimes$, $\vec{B}_2 \otimes$, $\vec{B}_3 \odot$)`,
            points: 0.5,
          },
          {
            id: 'r2',
            label: String.raw`Tính đúng $B_1 = \frac{\mu_0 I}{4\pi R}\cdot \frac{7\pi}{4} \approx 5.498 \times 10^{-6}\ \text{T}$ và $B_2 = \frac{\mu_0 I}{4\pi R} = 1.000 \times 10^{-6}\ \text{T}$`,
            points: 0.5,
          },
          {
            id: 'r3',
            label: String.raw`Tính đúng khoảng cách $d_3 = R\cos\alpha$ và cảm ứng từ tia $yB$: $B_3 = \frac{\mu_0 I}{4\pi R\cos\alpha}(1 - \sin\alpha) = \frac{\mu_0 I}{4\pi R}(\sqrt{2}-1) \approx 4.142 \times 10^{-7}\ \text{T}$`,
            points: 0.6,
          },
          {
            id: 'r4',
            label: String.raw`Tổng hợp đúng $B_O = B_1 + B_2 - B_3 \approx 6.084 \times 10^{-6}\ \text{T}$ và kết luận đầy đủ phương, chiều (vuông góc mặt phẳng hình vẽ, hướng vào trong $\otimes$)`,
            points: 0.4,
          },
        ],
        thinkingSteps: [
          String.raw`Đề yêu cầu xác định **vector cảm ứng từ** tại $O$, nên bắt buộc phải nêu đủ cả **phương, chiều và độ lớn** của $\vec{B}_O$.`,
          String.raw`Chia dây thành 3 phần theo chiều dòng điện $y \to B \to$ cung $315^\circ \to A \to x$: (1) cung lớn $BA$ quay thuận kim đồng hồ ($\otimes$); (2) tia $Ax$ nằm dưới $O$, dòng sang trái $\implies$ quy tắc nắm tay phải cho $\vec{B}_2$ hướng vào trong ($\otimes$); (3) tia $yB$ nằm dưới $O$, dòng sang phải $\implies$ quy tắc nắm tay phải cho $\vec{B}_3$ hướng ra ngoài ($\odot$)!`,
          String.raw`Cẩn thận nhất là tia $yB$: khoảng cách vuông góc từ $O$ xuống đường thẳng $yB$ là $d_3 = R\cos\alpha = \frac{R\sqrt{2}}{2}$, góc đầu ở $-\infty$ là $\theta_1 = 0^\circ$ và góc tại $B$ là $\theta_2 = 90^\circ - \alpha = 45^\circ$, nên $\cos\theta_1 - \cos\theta_2 = 1 - \sin\alpha$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính độ lớn cảm ứng từ từng đoạn ($B_1$: cung $315^\circ$; $B_2$: tia $Ax$; $B_3$: tia $yB$)`,
            formula: String.raw`\begin{aligned}
\frac{\mu_0 I}{4\pi R} &= \frac{(4\pi \times 10^{-7})(1)}{4\pi (0.10)} = 1.0 \times 10^{-6}\ \text{T} \\
B_1 &= \frac{\mu_0 I}{4\pi R}\left(2\pi - \frac{\pi}{4}\right) = \frac{7\pi}{4} \times 10^{-6}\ \text{T} \approx 5.498 \times 10^{-6}\ \text{T} \quad (\otimes) \\
B_2 &= \frac{\mu_0 I}{4\pi R}\left(\cos 90^\circ - \cos 180^\circ\right) = \frac{\mu_0 I}{4\pi R} = 1.000 \times 10^{-6}\ \text{T} \quad (\otimes) \\
d_3 &= R\cos 45^\circ = \frac{R}{\sqrt{2}}, \qquad \theta_1 = 0^\circ, \qquad \theta_2 = 90^\circ - 45^\circ = 45^\circ \\
B_3 &= \frac{\mu_0 I}{4\pi d_3}\left(\cos 0^\circ - \cos 45^\circ\right) = \frac{\mu_0 I}{4\pi R}\cdot \frac{1 - 1/\sqrt{2}}{1/\sqrt{2}} = (\sqrt{2} - 1) \times 10^{-6}\ \text{T} \approx 4.142 \times 10^{-7}\ \text{T} \quad (\odot)
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Tổng hợp vectơ cảm ứng từ $\vec{B}_O = \vec{B}_1 + \vec{B}_2 + \vec{B}_3$`,
            formula: String.raw`\begin{aligned}
B_O &= B_1 + B_2 - B_3 = \left(\frac{7\pi}{4} + 1 - (\sqrt{2} - 1)\right) \times 10^{-6} \\
&= \left(\frac{7\pi}{4} + 2 - \sqrt{2}\right) \times 10^{-6}\ \text{T} \approx 6.084 \times 10^{-6}\ \text{T}
\end{aligned}`,
            condition: String.raw`Kết luận: $\vec{B}_O$ có phương vuông góc với mặt phẳng hình vẽ, chiều hướng từ ngoài vào trong ($\otimes$), và độ lớn $B_O \approx 6.084 \times 10^{-6}\ \text{T}$.`,
          },
        ],
        pitfalls: [
          String.raw`Cộng nhầm $B_3$ cùng dấu với $B_1, B_2$ mà không kiểm tra chiều dòng trên tia $yB$ đi từ trái sang phải (gây từ trường $\odot$ tại $O$ ngược chiều với $\otimes$).`,
          String.raw`Lấy nhầm khoảng cách từ $O$ tới đường thẳng $yB$ bằng $R$ thay vì $R\cos 45^\circ$, hoặc lấy nhầm góc cung tròn là $360^\circ$ thay vì $315^\circ$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK3 2018–2019 (17/08/2019)',
      },
      {
        id: 'phy00002-1819hk3-q3',
        number: 3,
        section: 'Câu 3 (2.0 điểm) — Thanh dẫn trượt trên khung trong từ trường nghiêng góc (Chương 4)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một khung dây được bố trí như hình 2, thanh $AB = 10\ \text{cm}$ có thể trượt không ma sát trên khung dây, điện trở trong mạch là $R = 2\ \Omega$. Đặt khung dây vào một từ trường $\vec{B}$ hợp với mặt phẳng khung dây một góc $30^\circ$ và có độ lớn $1\ \text{T}$.
a. Tìm vận tốc trượt của thanh $AB$ để xuất hiện dòng điện cảm ứng $0.1\ \text{A}$.
b. Tìm lực kéo để duy trì vận tốc chuyển động của thanh là $10\ \text{m/s}$ và tính công thực hiện lực kéo ấy sau thời gian $2$ giây.

*(Mô tả hình vẽ gốc — Hình 2: Hai thanh ray song song nằm ngang nối nhau ở đầu trái qua điện trở $R$; thanh dẫn $AB$ vuông góc với hai ray, trượt sang phải với vận tốc $\vec{v}$. Vectơ cảm ứng từ đều $\vec{B}$ nằm trong mặt phẳng thẳng đứng chứa $\vec{v}$ (vuông góc thanh $AB$) và chếch lên trên hợp với mặt phẳng khung dây góc $30^\circ$.)*`,
        promptFigure: {
          src: '/figures/phy00002/c4-sliding-rod-rails.svg',
          alt: 'Sơ đồ tham khảo thanh dẫn trượt trên hai thanh ray song song nối điện trở R trong từ trường đều',
          title: String.raw`Thanh dẫn $AB$ trượt trên hai thanh ray song song trong từ trường đều`,
          caption: String.raw`Sơ đồ tham khảo khung thanh trượt nối điện trở $R$; lưu ý trong Hình 2 đề bài, vectơ $\vec{B}$ nghiêng góc $30^\circ$ so với mặt phẳng khung dây.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định đúng thành phần từ trường vuông góc mặt phẳng khung $B_\perp = B\sin 30^\circ = 0.5\ \text{T}$ và suất điện động $|\varepsilon_c| = B_\perp l v$`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính vận tốc trượt $v = \frac{I_c R}{B_\perp l} = 4.0\ \text{m/s}$`,
            points: 0.6,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính $I_{c2} = 0.25\ \text{A}$ và thành phần lực từ cản dọc theo ray (bằng lực kéo) $F = I_{c2} l B\sin 30^\circ = 0.0125\ \text{N}$`,
            points: 0.6,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính công lực kéo sau $t = 2\ \text{s}$: $A = F v_2 t = 0.25\ \text{J}$`,
            points: 0.4,
          },
        ],
        thinkingSteps: [
          String.raw`Chú ý góc $30^\circ$ là góc giữa $\vec{B}$ và **mặt phẳng khung dây**, KHÔNG phải góc giữa $\vec{B}$ và pháp tuyến $\vec{n}$! Do đó $\cos(\vec{B}, \vec{n}) = \cos 60^\circ = \sin 30^\circ = 0.5 \implies B_\perp = 0.5\ \text{T}$.`,
          String.raw`Ở câu (a), $|\varepsilon_c| = \left|\frac{d\Phi_m}{dt}\right| = B_\perp l v = I_c R$, rút ngay $v$.`,
          String.raw`Ở câu (b), đây là bẫy kinh điển: lực Ampère toàn phần $F_A = I_{c2} l B$ hướng nghiêng góc $60^\circ$ so với phương ngang (vuông góc $\vec{B}$), nên **thành phần cản chuyển động dọc theo ray** chỉ là $F_{Ax} = F_A \sin 30^\circ = I_{c2} l B_\perp$! Kiểm chứng chéo bằng bảo toàn năng lượng: $P = F v_2 = I_{c2}^2 R \implies F = \frac{I_{c2}^2 R}{v_2}$ ra kết quả trùng khớp hoàn toàn.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Vận tốc trượt của thanh $AB$ khi $I_c = 0.1\ \text{A}$`,
            formula: String.raw`\begin{aligned}
B_\perp &= B\cos(90^\circ - 30^\circ) = B\sin 30^\circ = 1 \times 0.5 = 0.5\ \text{T} \\
|\varepsilon_c| &= \left|\frac{d\Phi_m}{dt}\right| = B_\perp l v \implies I_c = \frac{|\varepsilon_c|}{R} = \frac{B_\perp l v}{R} \\
v &= \frac{I_c R}{B_\perp l} = \frac{0.1 \times 2}{0.5 \times 0.10} = 4.0\ \text{m/s}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Lực kéo $F$ duy trì $v_2 = 10\ \text{m/s}$ và công $A$ sau $t = 2\ \text{s}$`,
            formula: String.raw`\begin{aligned}
|\varepsilon_{c2}| &= B_\perp l v_2 = 0.5 \times 0.10 \times 10 = 0.5\ \text{V} \implies I_{c2} = \frac{|\varepsilon_{c2}|}{R} = \frac{0.5}{2} = 0.25\ \text{A} \\
F &= F_A \sin 30^\circ = I_{c2} l B \sin 30^\circ = I_{c2} l B_\perp = 0.25 \times 0.10 \times 0.5 = 0.0125\ \text{N} \\
s &= v_2 t = 10 \times 2 = 20\ \text{m} \implies A = F s = 0.0125 \times 20 = 0.25\ \text{J}
\end{aligned}`,
            condition: String.raw`Kiểm tra bảo toàn năng lượng: nhiệt lượng tỏa ra trên $R$ trong $2\ \text{s}$ là $Q_J = I_{c2}^2 R t = (0.25)^2 (2)(2) = 0.25\ \text{J} = A$.`,
          },
        ],
        pitfalls: [
          String.raw`Thay nhầm $\cos 30^\circ = \frac{\sqrt{3}}{2}$ thay vì $\sin 30^\circ = 0.5$ vào công thức từ thông (nhầm góc với mặt phẳng và góc với pháp tuyến).`,
          String.raw`Tính lực kéo bằng toàn bộ lực từ $F_A = I_{c2} l B = 0.025\ \text{N}$ mà quên chiếu lên phương chuyển động ngang (nhân thêm $\sin 30^\circ$), khiến công cơ học gấp đôi nhiệt lượng tỏa ra trên $R$!`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật HCMUS · HK3 2018–2019 (17/08/2019)',
      },
      {
        id: 'phy00002-1819hk3-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Giao thoa trên váng dầu nổi trên mặt nước biển (Chương 5)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Quan sát thẳng góc một lớp váng dầu có chiết suất $1.5$ nổi trên mặt nước biển có chiết suất $1.3$; người ta thấy được hình ảnh giao thoa.
a. Tính bề dày nhỏ nhất của lớp màng để quan sát thấy ánh sáng có bước sóng $600\ \text{nm}$.
b. Nếu bề dày lớp màng là $0.4\ \mu\text{m}$ thì không quan sát được ánh sáng có bước sóng nào?`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên váng dầu nổi trên mặt nước biển',
          title: String.raw`Giao thoa trên váng dầu nổi trên nước biển ($n_0 < n > n_1$)`,
          caption: String.raw`Sơ đồ hai tia phản xạ khi lớp váng dầu ($n = 1.5$) có chiết suất lớn hơn cả không khí ($n_0 = 1$) lẫn nước biển ($n_1 = 1.3$).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Phân tích $n_0 = 1 < n = 1.5 > n_1 = 1.3$: chỉ tia phản xạ mặt trên đảo pha $\pi$, suy ra hiệu quang lộ $\Delta L = 2nd + \frac{\lambda}{2}$`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Điều kiện cực đại $2nd = \left(k + \frac{1}{2}\right)\lambda$, chọn $k = 0$ tính đúng $d_{\min} = \frac{\lambda}{4n} = 100\ \text{nm}$`,
            points: 0.8,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Điều kiện cực tiểu $2nd = k\lambda$ với $2nd = 1200\ \text{nm}$, chặn trong $[380;\; 760]\ \text{nm}$ tìm đúng $k \in \{2, 3\} \implies \lambda = 600\ \text{nm}$ và $400\ \text{nm}$`,
            points: 0.8,
          },
        ],
        thinkingSteps: [
          String.raw`Kiểm tra dãy chiết suất: không khí ($1.0$) $\to$ dầu ($1.5$) $\to$ nước biển ($1.3$). Phản xạ mặt trên ($1.0 \to 1.5$) đảo pha $\pi$; phản xạ mặt dưới ($1.5 \to 1.3$) không đảo pha $\implies \Delta L = 2nd + \frac{\lambda}{2}$.`,
          String.raw`Câu (a): Quan sát thấy (cực đại) ứng với $2nd = (k + 1/2)\lambda$ ($k = 0, 1, 2, \dots$), bề dày nhỏ nhất $d_{\min} > 0$ ứng với $k = 0$: $d_{\min} = \frac{\lambda}{4n}$.`,
          String.raw`Câu (b): Không quan sát được (cực tiểu) ứng với $2nd = k\lambda$ ($k \in \mathbb{Z}^+$). Đổi $d = 0.4\ \mu\text{m} = 400\ \text{nm}$ và lấy các bước sóng thuộc phổ nhìn thấy $[380;\; 760]\ \text{nm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Bề dày nhỏ nhất $d_{\min}$ để thấy $\lambda = 600\ \text{nm}$`,
            formula: String.raw`\begin{aligned}
n_0 = 1 < n = 1.5 > n_1 = 1.3 &\implies \Delta L = 2nd + \frac{\lambda}{2} \\
2nd = \left(k + \frac{1}{2}\right)\lambda \quad (k = 0, 1, 2, \dots) &\implies d_{\min} = \frac{\lambda}{4n} = \frac{600}{4 \times 1.5} = 100\ \text{nm} = 0.1\ \mu\text{m}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng nhìn thấy không quan sát được khi $d = 0.4\ \mu\text{m} = 400\ \text{nm}$`,
            formula: String.raw`\begin{aligned}
2nd &= k\lambda \implies \lambda = \frac{2nd}{k} = \frac{2 \times 1.5 \times 400}{k} = \frac{1200}{k}\ (\text{nm}) \\
380 \le \frac{1200}{k} \le 760 &\implies 1.579 \le k \le 3.158 \implies k \in \{2,\; 3\} \\
k = 2 &: \quad \lambda = \frac{1200}{2} = 600\ \text{nm}; \qquad k = 3: \quad \lambda = \frac{1200}{3} = 400\ \text{nm}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm dầu chiết suất nhỏ hơn nước nên cho rằng hai mặt đều đảo pha $\pi$ (thực tế $1.5 > 1.3$ nên mặt dưới không đảo pha).`,
          String.raw`Lấy nhầm $d_{\min} = \frac{\lambda}{2n} = 200\ \text{nm}$ thay vì $\frac{\lambda}{4n} = 100\ \text{nm}$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK3 2018–2019 (17/08/2019)',
      },
      {
        id: 'phy00002-1819hk3-q5',
        number: 5,
        section: 'Câu 5 (2.0 điểm) — Nhiễu xạ qua một khe góc lớn (Chương 6)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Người ta chiếu ánh sáng đơn sắc vào một khe hẹp có bề rộng $2\ \mu\text{m}$, sau khe hẹp $0.5\ \text{m}$ có đặt một màn ảnh ghi hình ảnh nhiễu xạ. Trên ảnh nhiễu xạ, người ta đo được bề rộng của vân sáng trung tâm là $25\ \text{cm}$. Hãy xác định bước sóng ánh sáng?`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và bề rộng vân sáng trung tâm trên màn',
          title: String.raw`Nhiễu xạ qua một khe hẹp ($a = 2\ \mu\text{m}$, $D = 0.5\ \text{m}$)`,
          caption: String.raw`Sơ đồ góc nhiễu xạ $\theta$ và bề rộng vân sáng trung tâm giới hạn giữa hai cực tiểu bậc nhất (chú ý kiểm tra điều kiện góc lớn).`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Xác định khoảng cách từ tâm đến vân tối thứ nhất $y_1 = \frac{\Delta y_0}{2} = 0.125\ \text{m}$ và tính $\tan\theta_1 = \frac{y_1}{D} = 0.25$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Nhận diện góc nhiễu xạ lớn ($\theta_1 \approx 14.04^\circ > 10^\circ$) nên không dùng $\sin\theta \approx \tan\theta$; tính chính xác $\sin\theta_1 = \frac{1}{\sqrt{17}} \approx 0.24254$`,
            points: 0.7,
          },
          {
            id: 'r3',
            label: String.raw`Áp dụng điều kiện cực tiểu bậc nhất $a\sin\theta_1 = \lambda$ tính ra $\lambda \approx 0.485\ \mu\text{m} = 485.1\ \text{nm}$`,
            points: 0.7,
          },
        ],
        thinkingSteps: [
          String.raw`Bề rộng vân sáng trung tâm $\Delta y_0 = 25\ \text{cm} = 0.25\ \text{m}$ là khoảng cách giữa hai cực tiểu bậc nhất ($k = \pm 1$) đối xứng qua tâm, nên tọa độ vân tối thứ nhất là $y_1 = \frac{\Delta y_0}{2} = 0.125\ \text{m}$.`,
          String.raw`Cảnh giác **bẫy góc lớn**! Vì $a = 2\ \mu\text{m}$ rất nhỏ so với $D = 0.5\ \text{m}$, ta có $\tan\theta_1 = \frac{0.125}{0.5} = 0.25 \implies \theta_1 \approx 14.04^\circ$ (lớn hơn ngưỡng $10^\circ$!).`,
          String.raw`Phải dùng công thức chính xác $a\sin\theta_1 = \lambda$ với $\sin\theta_1 = \frac{\tan\theta_1}{\sqrt{1 + \tan^2\theta_1}} = \frac{1}{\sqrt{17}}$ thay vì xấp xỉ $\sin\theta_1 \approx \tan\theta_1$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính góc nhiễu xạ chính xác và bước sóng $\lambda$`,
            formula: String.raw`\begin{aligned}
y_1 &= \frac{\Delta y_0}{2} = \frac{0.25}{2} = 0.125\ \text{m} \\
\tan\theta_1 &= \frac{y_1}{D} = \frac{0.125}{0.5} = 0.25 \implies \theta_1 \approx 14.04^\circ \\
\sin\theta_1 &= \frac{\tan\theta_1}{\sqrt{1 + \tan^2\theta_1}} = \frac{0.25}{\sqrt{1 + 0.25^2}} = \frac{1}{\sqrt{17}} \approx 0.24254 \\
a\sin\theta_1 &= \lambda \implies \lambda = (2 \times 10^{-6})\left(\frac{1}{\sqrt{17}}\right) \approx 4.851 \times 10^{-7}\ \text{m} \approx 0.485\ \mu\text{m} = 485.1\ \text{nm}
\end{aligned}`,
            condition: String.raw`Lưu ý: Nếu dùng xấp xỉ góc nhỏ $\lambda \approx \frac{a y_1}{D}$ sẽ cho $0.500\ \mu\text{m}$ (sai số $+3.1\%$); đáp án chính xác theo đúng phương trình $a\sin\theta = \lambda$ là $0.485\ \mu\text{m}$.`,
          },
        ],
        pitfalls: [
          String.raw`Lấy trực tiếp $\Delta y_0 = 25\ \text{cm}$ thay cho $y_1$ (quên chia đôi bề rộng vân sáng trung tâm, ra bước sóng gấp đôi).`,
          String.raw`Áp dụng máy móc công thức góc nhỏ $\Delta y_0 = \frac{2D\lambda}{a}$ dù $\tan\theta_1 = 0.25$ đã vượt xa vùng góc nhỏ.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật HCMUS · HK3 2018–2019 (17/08/2019)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 5 — CK HK2 2018–2019 · CA 2 (15/06/2019 · 90 phút · 4 câu: 3+2+3+2 = 10.0đ)
  // Mã lưu trữ: CK18192-PHY00002 (Ca 2) · Ảnh gốc: page-06.png
  // =========================================================================
  {
    id: 'mock-PHY00002-2018-2019-hk2-c2',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ HK2 (Ca 2) · 2018–2019 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 15/06/2019 · 90 phút',
    yearLabel: 'Đề thi thật · HK2 2018–2019 (Ca 2)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ II năm học 2018–2019 — Ca 2 (ngày 15/06/2019, Mã HP PHY00002, Mã lưu trữ CK18192-PHY00002)** — gồm **4 câu tự luận** ($3.0 + 2.0 + 3.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi: Sách *Vật lý đại cương 2 (Điện từ - Quang)* và *Sách Bài tập* của Nguyễn Thành Vấn (bản in), vở chép tay bài giảng (bản chính), và slide bài giảng Vật lý đại cương 2 (cấm tài liệu photocopy trừ slide bài giảng).`,
      String.raw`Hằng số chuẩn: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$, phổ ánh sáng nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
    ],
    questions: [
      {
        id: 'phy00002-1819hk2c2-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Cảm ứng từ trên trục vòng dây tròn (Chương 3)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho dòng điện có cường độ $I = 10\ (\text{A})$ chạy trên vòng tròn bằng dây kim loại tâm $O$, bán kính $R = 2\pi\ (\text{cm})$.
a) Tính độ lớn vectơ cảm ứng từ $B_1$ tại điểm nằm trên trục vòng tròn cách tâm $O$ một đoạn $x_1 = 2\pi\ (\text{cm})$.
b) Xác định vị trí $x_2$ trên trục vòng tròn có độ lớn vectơ cảm ứng từ $B_2 = 2B_1$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn bán kính R mang dòng điện I và cảm ứng từ trên trục đối xứng',
          title: String.raw`Cảm ứng từ trên trục của vòng dây tròn bán kính $R = 2\pi\ \text{cm}$`,
          caption: String.raw`Mô hình vòng dây tròn tâm $O$ và quy luật biến thiên cảm ứng từ $B(x)$ dọc theo trục đối xứng.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết đúng công thức cảm ứng từ trên trục vòng tròn $B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$ và tính $B_0 = \frac{\mu_0 I}{2R} = 1.0 \times 10^{-4}\ \text{T}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Thay $x_1 = R = 2\pi\ \text{cm}$ tính đúng $B_1 = \frac{B_0}{2\sqrt{2}} \approx 3.536 \times 10^{-5}\ \text{T}$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Lập tỉ số $\frac{B_2}{B_1} = \left(\frac{R^2 + x_1^2}{R^2 + x_2^2}\right)^{3/2} = 2$ và rút gọn $1 + \frac{x_2^2}{R^2} = 2^{1/3}$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Giải ra $|x_2| = R\sqrt{2^{1/3} - 1} \approx 3.203\ \text{cm} \approx 0.03203\ \text{m}$ (ở hai phía đối xứng qua tâm $O$)`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Nhận diện bán kính đặc biệt $R = 2\pi \times 10^{-2}\ \text{m}$ giúp triệt tiêu chính xác $2\pi$ trong $\mu_0 = 4\pi \times 10^{-7}$, cho cảm ứng từ tại tâm $B_0 = 10^{-4}\ \text{T}$ rất đẹp.`,
          String.raw`Ở câu (a), do $x_1 = R$ nên $\frac{R^3}{(R^2 + R^2)^{3/2}} = \frac{1}{2\sqrt{2}}$, suy ngay $B_1 = \frac{B_0}{2\sqrt{2}}$.`,
          String.raw`Ở câu (b), điều kiện $B_2 = 2B_1 = \frac{B_0}{\sqrt{2}} < B_0$ chắc chắn có nghiệm (hai vị trí đối xứng $\pm x_2$ trên trục); nâng lũy thừa $2/3$ hai vế để rút gọn $\frac{R^2 + x_2^2}{R^2} = 2^{1/3}$ rồi tìm $x_2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Cảm ứng từ $B_1$ tại $x_1 = 2\pi\ \text{cm} = R$`,
            formula: String.raw`\begin{aligned}
B_0 &= \frac{\mu_0 I}{2R} = \frac{(4\pi \times 10^{-7})(10)}{2(2\pi \times 10^{-2})} = 1.0 \times 10^{-4}\ \text{T} \\
B(x) &= \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} = \frac{B_0}{\left(1 + \frac{x^2}{R^2}\right)^{3/2}} \\
B_1 &= B(R) = \frac{B_0}{(1 + 1)^{3/2}} = \frac{1.0 \times 10^{-4}}{2\sqrt{2}} \approx 3.536 \times 10^{-5}\ \text{T}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Vị trí $x_2$ trên trục sao cho $B_2 = 2B_1$`,
            formula: String.raw`\begin{aligned}
\frac{B_2}{B_1} &= 2 \implies \left(\frac{R^2 + x_1^2}{R^2 + x_2^2}\right)^{3/2} = 2 \implies \frac{2R^2}{R^2 + x_2^2} = 2^{2/3} \\
R^2 + x_2^2 &= 2^{1/3} R^2 \implies |x_2| = R\sqrt{2^{1/3} - 1} \\
|x_2| &= (2\pi\ \text{cm})\sqrt{2^{1/3} - 1} \approx 6.2832 \times 0.50983 \approx 3.203\ \text{cm} \approx 0.03203\ \text{m}
\end{aligned}`,
            condition: String.raw`Có hai điểm đối xứng nằm trên trục ở hai phía của tâm $O$, đều cách $O$ một đoạn $3.203\ \text{cm}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên lấy căn bậc ba ($2^{2/3}$ khi khử số mũ $3/2$) mà chỉ lấy căn bậc hai hoặc chia đôi $x_1$.`,
          String.raw`Quên đổi đơn vị $R = 2\pi\ \text{cm} = 2\pi \times 10^{-2}\ \text{m}$ khi tính $B_0$.`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 2 (15/06/2019)',
      },
      {
        id: 'phy00002-1819hk2c2-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Mạch RL mở khóa: suất điện động tự cảm & năng lượng từ trường (Chương 4)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nguồn điện có suất điện động $\varepsilon = 48\ (\text{V})$ mắc nối tiếp với cuộn dây thuần điện trở có độ tự cảm $L = 0.4\ (\text{H})$, điện trở $R = 8\ (\Omega)$ và khóa $K$. Khi khóa $K$ mở, cường độ dòng điện chạy qua cuộn dây có dạng: $i = \frac{\varepsilon}{R} e^{-t/\tau_L}\ (\text{A})$, với $\tau_L$ là thời gian tự cảm, $\tau_L = L/R$.
a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $10\ (\text{ms})$ kể từ khi $K$ mở.
b) Tính năng lượng từ trường $W_m$ giải phóng sau thời gian $t = 2\tau_L$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL và đồ thị quá độ suy giảm dòng điện khi mở khóa K',
          title: String.raw`Mạch $RL$ trong quá trình ngắt khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đặc trưng suy giảm hàm mũ của dòng điện sau khi mở khóa $K$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng hằng số thời gian $\tau_L = \frac{L}{R} = 0.05\ \text{s} = 50\ \text{ms}$ và tỉ số $t/\tau_L = 0.2$`,
            points: 0.4,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Lấy đạo hàm $\varepsilon_{tc} = -L\frac{di}{dt} = \varepsilon e^{-t/\tau_L}$ và thế $t = 10\ \text{ms}$ tính ra $\varepsilon_{tc} \approx 39.30\ \text{V}$`,
            points: 0.8,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính theo công thức trực tiếp Bài giảng Chương 4 HCMUS $W_m(2\tau_L) = \frac{1}{2}L\left(\frac{\varepsilon}{R}e^{-2}\right)^2 \approx 0.1319\ \text{J}$ (và ghi chú rõ nhiệt lượng tích lũy $\Delta W = W_0(1 - e^{-4}) \approx 7.068\ \text{J}$)`,
            points: 0.8,
          },
        ],
        thinkingSteps: [
          String.raw`Tính hằng số thời gian $\tau_L = L/R = 0.4/8 = 0.05\ \text{s} = 50\ \text{ms}$. Với $t = 10\ \text{ms}$, ta có $t/\tau_L = 0.2$.`,
          String.raw`Câu (a): Khi khóa $K$ mở, dòng giảm theo $i(t) = \frac{\varepsilon}{R}e^{-t/\tau_L}$ nên đạo hàm âm, suy ra $\varepsilon_{tc} = -L\frac{di}{dt} = +\varepsilon e^{-t/\tau_L} > 0$.`,
          String.raw`Câu (b): **Chú ý đặc thù quy ước Bài giảng Chương 4 HCMUS!** Với cụm từ *"năng lượng từ trường $W_m$ giải phóng sau thời gian $t = 2\tau_L$"*, slide bài giảng HCMUS thế trực tiếp $i(2\tau_L)$ vào $W_m = \frac{1}{2}Li^2$ (ra $0.1319\ \text{J}$, thực chất là năng lượng từ trường còn lưu trữ tại $t = 2\tau_L$), trong khi năng lượng đã chuyển hóa thành nhiệt lượng tích lũy trong $[0,\; 2\tau_L]$ là $\Delta W = W_0(1 - e^{-4}) \approx 7.0681\ \text{J}$. Trình bày minh bạch cả hai để tuyệt đối an toàn khi chấm bài.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm tại $t = 10\ \text{ms}$ kể từ khi khóa $K$ mở`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.4}{8} = 0.05\ \text{s} = 50\ \text{ms}, \qquad \frac{t}{\tau_L} = \frac{10\ \text{ms}}{50\ \text{ms}} = 0.2 \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = -L\frac{\varepsilon}{R}\left(-\frac{1}{\tau_L}\right)e^{-t/\tau_L} = \varepsilon e^{-t/\tau_L} \\
\varepsilon_{tc}(10\ \text{ms}) &= 48 e^{-0.2} \approx 39.30\ \text{V}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường theo quy ước Bài giảng Chương 4 HCMUS tại $t = 2\tau_L$`,
            formula: String.raw`\begin{aligned}
i(2\tau_L) &= \frac{\varepsilon}{R}e^{-2} = \frac{48}{8}e^{-2} = 6e^{-2} \approx 0.8120\ \text{A} \\
W_m(2\tau_L) &= \frac{1}{2}L\left[i(2\tau_L)\right]^2 = \frac{1}{2}(0.4)\left(6e^{-2}\right)^2 = 7.2 e^{-4} \approx 0.1319\ \text{J}
\end{aligned}`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Đối chiếu quy ước slide HCMUS vs năng lượng nhiệt tích lũy đã giải phóng',
            content: String.raw`Theo đúng ví dụ mẫu trong *Bài giảng Chương 4* của HCMUS, câu hỏi *"năng lượng từ trường $W_m$ giải phóng sau thời gian $t = 2\tau_L$"* được tính thẳng bằng $W_m(2\tau_L) = \frac{1}{2}L\left(\frac{\varepsilon}{R}e^{-2}\right)^2 \approx 0.1319\ \text{J}$. Về mặt vật lý chặt chẽ, $0.1319\ \text{J}$ là năng lượng từ trường **còn lại** trong cuộn dây tại $t = 2\tau_L$, còn tổng năng lượng từ trường **đã giải phóng thành nhiệt** trên điện trở trong khoảng $[0,\; 2\tau_L]$ là $\Delta W = W_0 - W_m(2\tau_L) = \frac{1}{2}L\left(\frac{\varepsilon}{R}\right)^2\left(1 - e^{-4}\right) = 7.2(1 - e^{-4}) \approx 7.0681\ \text{J}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên nhân đôi số mũ khi bình phương $e^{-2}$ trong $W_m = \frac{1}{2}Li^2$ (phải là $e^{-4}$, không phải $e^{-2}$!).`,
          String.raw`Đổi sai $10\ \text{ms}$ thành $0.1\ \text{s}$ dẫn đến tính nhầm $e^{-2}$ ở câu (a).`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 2 (15/06/2019)',
      },
      {
        id: 'phy00002-1819hk2c2-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Đo chiết suất bản mỏng qua cực tiểu phản xạ và phủ trên bản nhôm (Chương 5)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Trong phòng thí nghiệm, một sinh viên thực hiện phép đo chiết suất $n$ của một vật liệu $X$ bằng cách đặt lớp vật liệu $X$ dày $t = 500\ (\text{nm})$ lên giá đỡ xung quanh là không khí. Chiếu thẳng góc chùm ánh sáng nhìn thấy lên vật liệu $X$. Quan sát các tia phản xạ sinh viên thấy có 2 tia sáng có bước sóng $\lambda_1 = 500\ (\text{nm})$ và $\lambda_2 = 400\ (\text{nm})$ còn thiếu trong phổ ánh sáng nhìn thấy.
a) Tính chiết suất $n$ của vật liệu $X$.
b) Đặt lớp vật liệu này nằm trên bản nhôm có chiết suất $n_1 = 2.75$. Lập lại thí nghiệm tương tự. Hỏi, sinh viên quan sát thấy các bước sóng nào trong phổ ánh sáng nhìn thấy? Biết phổ ánh sáng nhìn thấy có bước sóng $380\ (\text{nm}) \le \lambda \le 760\ (\text{nm})$`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên bản mỏng vật liệu X đặt trong không khí',
          title: String.raw`Câu (a) — Lớp vật liệu $X$ đặt trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Sơ đồ giao thoa hai tia phản xạ cho câu (a) trong không khí; ở câu (b) xét tiếp trường hợp đặt trên bản nhôm $n_1 = 2.75$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định hiệu quang lộ trong không khí $\Delta L = 2nt + \frac{\lambda}{2}$ và điều kiện cực tiểu phản xạ (tia còn thiếu) $2nt = k\lambda$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Giải hai bậc liên tiếp $k\lambda_1 = (k+1)\lambda_2 \implies k = 4$, $2nt = 2000\ \text{nm}$ và chiết suất $n = 2.0$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Nhận diện $1 < n = 2.0 < n_1 = 2.75$ (cả 2 mặt đều đảo pha $\pi$) nên điều kiện cực đại quan sát thấy là $2nt = k\lambda$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Chặn trong $[380;\; 760]\ \text{nm}$ tìm đủ 3 bước sóng: $666.67\ \text{nm}$, $500\ \text{nm}$ và $400\ \text{nm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc cực kỹ sự khác biệt với Ca 1! Ở Ca 2 này, câu (a) cho hai bước sóng **còn thiếu** (cực tiểu phản xạ) trong không khí, còn câu (b) hỏi các bước sóng **quan sát thấy** (cực đại phản xạ) trên bản nhôm.`,
          String.raw`Trong không khí ($1 < n > 1$), $\Delta L = 2nt + \frac{\lambda}{2}$, nên điều kiện **còn thiếu** (cực tiểu) là $2nt + \frac{\lambda}{2} = \left(k + \frac{1}{2}\right)\lambda \iff 2nt = k\lambda$. Với hai bậc liên tiếp $500k = 400(k+1) \implies k = 4 \implies 2nt = 2000\ \text{nm} \implies n = 2.0$ (thỏa $n < n_1 = 2.75$).`,
          String.raw`Khi đặt lên bản nhôm $n_1 = 2.75 > n = 2.0 > 1$, cả hai mặt phản xạ đều đảo pha $\pi$ nên $\Delta L = 2nt$, điều kiện **quan sát thấy** (cực đại) lại là $2nt = k\lambda$! Chặn $k$ tìm tất cả các nghiệm thuộc $[380;\; 760]\ \text{nm}$ (gồm cả $k = 3$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Chiết suất $n$ của vật liệu $X$`,
            formula: String.raw`\begin{aligned}
\Delta L &= 2nt + \frac{\lambda}{2} = \left(k + \frac{1}{2}\right)\lambda \iff 2nt = k\lambda \quad (k \in \mathbb{Z}^+) \\
k\lambda_1 &= (k + 1)\lambda_2 \implies 500k = 400(k + 1) \implies k = 4 \\
2nt &= 4 \times 500 = 2000\ \text{nm} \implies n = \frac{2000}{2 \times 500} = 2.0
\end{aligned}`,
            condition: String.raw`Nếu xét cách nhau $2$ bậc ($500k = 400(k+2)$) sẽ cho $n = 4.0 > n_1 = 2.75$ (không thực tế với lớp vật liệu điện môi thông thường); $n = 2.0 < 2.75$ là nghiệm chuẩn.`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng nhìn thấy quan sát được khi đặt trên bản nhôm $n_1 = 2.75$`,
            formula: String.raw`\begin{aligned}
1 < n = 2.0 < n_1 = 2.75 &\implies \Delta L = 2nt = k\lambda \implies \lambda = \frac{2000}{k}\ (\text{nm}) \\
380 \le \frac{2000}{k} \le 760 &\implies 2.632 \le k \le 5.263 \implies k \in \{3,\; 4,\; 5\} \\
k = 3 &: \quad \lambda = \frac{2000}{3} \approx 666.67\ \text{nm} \\
k = 4 &: \quad \lambda = \frac{2000}{4} = 500.0\ \text{nm} \\
k = 5 &: \quad \lambda = \frac{2000}{5} = 400.0\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ lớp vật liệu mỏng đặt trên bản nhôm chiết suất cao hơn với hai lần đảo pha',
            title: String.raw`Minh họa Câu (b) — Lớp vật liệu $X$ trên bản nhôm ($1 < 2.0 < 2.75$)`,
            caption: String.raw`Do $1 < n = 2.0 < n_1 = 2.75$, cả hai mặt phân cách đều đảo pha $\pi$ nên cực đại quan sát thấy thỏa $2nt = k\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Nhầm câu (a) sang điều kiện cực đại $2nt = (k + 1/2)\lambda$ vì đọc lướt theo thói quen đề Ca 1 (bỏ sót chữ **"còn thiếu"** ở câu a).`,
          String.raw`Ở câu (b), chỉ liệt kê $500\ \text{nm}$ và $400\ \text{nm}$ mà bỏ sót nghiệm $k = 3$ ($\lambda \approx 666.67\ \text{nm}$).`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 2 (15/06/2019)',
      },
      {
        id: 'phy00002-1819hk2c2-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Bề rộng vân sáng phụ liền kề vân sáng trung tâm (Chương 6)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Trong thực nghiệm nhiễu xạ qua một khe hẹp, bề rộng của khe là $2 \cdot 10^{-5}\ (\text{m})$, màn quan sát đặt cách khe $0.5\ (\text{m})$. Chiếu ánh sáng có bước sóng $480\ (\text{nm})$ xuyên qua khe và thấy có nền nhiễu xạ trên màn quan sát. Tính bề rộng vân sáng liền kề với vân sáng trung tâm.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và vân sáng phụ liền kề vân sáng trung tâm',
          title: String.raw`Nhiễu xạ qua một khe hẹp và bề rộng vân sáng phụ bậc $1$`,
          caption: String.raw`Sơ đồ phân bố cực đại trung tâm và các cực đại phụ kẹp giữa các cực tiểu liên tiếp trên màn quan sát.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Nhận diện vân sáng liền kề vân sáng trung tâm nằm giữa cực tiểu bậc $1$ ($y_1$) và cực tiểu bậc $2$ ($y_2$), nên $\Delta y_1 = y_2 - y_1$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Kiểm tra điều kiện góc nhỏ ($\sin\theta_2 = 0.048 \ll 1$) và viết $y_k \approx k\frac{D\lambda}{a}$`,
            points: 0.6,
          },
          {
            id: 'r3',
            label: String.raw`Thế số tính chính xác $\Delta y_1 = \frac{D\lambda}{a} = 12.0\ \text{mm} = 1.2\ \text{cm}$`,
            points: 0.8,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc kỹ yêu cầu: đề hỏi bề rộng **vân sáng liền kề với vân sáng trung tâm** (tức vân sáng phụ bậc $1$), KHÔNG phải bề rộng vân sáng trung tâm!`,
          String.raw`Vân sáng trung tâm có bề rộng $\Delta y_0 = 2\frac{D\lambda}{a}$ (giữa hai vân tối $k = \pm 1$), còn mỗi vân sáng phụ liền kề bị giới hạn giữa vân tối bậc $1$ ($y_1 = \frac{D\lambda}{a}$) và vân tối bậc $2$ ($y_2 = \frac{2D\lambda}{a}$) nên bề rộng bằng một nửa vân sáng trung tâm: $\Delta y_1 = y_2 - y_1 = \frac{D\lambda}{a}$.`,
          String.raw`Kiểm tra góc nhiễu xạ: $\sin\theta_2 = \frac{2\lambda}{a} = 0.048$ ($\theta_2 \approx 2.75^\circ \ll 10^\circ$), xấp xỉ góc nhỏ hoàn toàn chính xác.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính tọa độ cực tiểu bậc $1, 2$ và bề rộng vân sáng phụ bậc $1$`,
            formula: String.raw`\begin{aligned}
a\sin\theta_k &= k\lambda \implies \sin\theta_1 = \frac{480 \times 10^{-9}}{2 \times 10^{-5}} = 0.024, \qquad \sin\theta_2 = 0.048 \ll 1 \\
y_k &\approx D\sin\theta_k = k\frac{D\lambda}{a} \\
\Delta y_1 &= y_2 - y_1 = \frac{D\lambda}{a} = \frac{0.5 \times 480 \times 10^{-9}}{2 \times 10^{-5}} = 1.20 \times 10^{-2}\ \text{m} = 12.0\ \text{mm}
\end{aligned}`,
            condition: String.raw`Kiểm chứng bằng góc chính xác $D(\tan\theta_2 - \tan\theta_1) \approx 12.02\ \text{mm}$ (sai lệch chỉ $0.2\%$).`,
          },
        ],
        pitfalls: [
          String.raw`Tính nhầm bề rộng vân sáng **trung tâm** $\Delta y_0 = \frac{2D\lambda}{a} = 24.0\ \text{mm}$ thay vì vân sáng **liền kề** vân sáng trung tâm ($\Delta y_1 = 12.0\ \text{mm}$).`,
          String.raw`Đổi sai $480\ \text{nm} = 4.8 \times 10^{-7}\ \text{m}$.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 2 (15/06/2019)',
      },
    ],
  },

  // =========================================================================
  // ĐỀ 6 — CK HK2 2018–2019 · CA 1 (15/06/2019 · 90 phút · 4 câu: 3+2+3+2 = 10.0đ)
  // Mã lưu trữ: CK18192-PHY00002 (Ca 1) · Ảnh gốc: page-05.png
  // =========================================================================
  {
    id: 'mock-PHY00002-2018-2019-hk2-c1',
    subjectCode: 'PHY00002',
    title: 'Đề thi Cuối kỳ HK2 (Ca 1) · 2018–2019 — Vật lý đại cương 2',
    subtitle: '4 câu tự luận thật · Mã HP PHY00002 · Thi ngày 15/06/2019 · 90 phút',
    yearLabel: 'Đề thi thật · HK2 2018–2019 (Ca 1)',
    format: 'written',
    durationMinutes: 90,
    totalPoints: 10,
    isDemo: false,
    basedOnPastExams: true,
    instructions: [
      String.raw`**Đề thi kết thúc học phần Học kỳ II năm học 2018–2019 — Ca 1 (ngày 15/06/2019, Mã HP PHY00002, Mã lưu trữ CK18192-PHY00002)** — gồm **4 câu tự luận** ($3.0 + 2.0 + 3.0 + 2.0 = 10.0$ điểm), thời gian làm bài **90 phút**.`,
      String.raw`Sinh viên **được phép** mang vào phòng thi: Sách *Vật lý đại cương 2 (Điện từ - Quang)* và *Sách Bài tập* của Nguyễn Thành Vấn (bản in), vở chép tay bài giảng (bản chính), và slide bài giảng Vật lý đại cương 2 (cấm tài liệu photocopy trừ slide bài giảng).`,
      String.raw`Hằng số chuẩn: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$, phổ ánh sáng nhìn thấy $380\ \text{nm} \le \lambda \le 760\ \text{nm}$.`,
    ],
    questions: [
      {
        id: 'phy00002-1819hk2c1-q1',
        number: 1,
        section: 'Câu 1 (3.0 điểm) — Cảm ứng từ trên trục vòng dây tròn và cường độ dòng điện (Chương 3)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Cho dòng điện có cường độ $I_1$ chạy trên vòng tròn bằng dây kim loại tâm $O$, bán kính $R = 2\pi\ (\text{cm})$. Tại tâm $O$, vectơ cảm ứng từ có độ lớn $B_{01} = 10^{-4}\ (\text{T})$.
a) Tính độ lớn vectơ cảm ứng từ $B_1$ tại điểm nằm trên trục vòng tròn cách tâm $O$ một đoạn $x = 3\pi\ (\text{cm})$.
b) Tính cường độ dòng điện $I_2$ chạy qua vòng tròn để tại vị trí $x$ (như câu a) có độ lớn vectơ cảm ứng từ $B_2 = 2B_1$.`,
        promptFigure: {
          src: '/figures/phy00002/c3-circular-loop-axis.svg',
          alt: 'Sơ đồ vòng dây tròn bán kính R mang dòng điện và cảm ứng từ trên trục đối xứng',
          title: String.raw`Từ trường trên trục đối xứng của vòng dây tròn ($R = 2\pi\ \text{cm}$)`,
          caption: String.raw`Mô hình vòng dây tròn tâm $O$ và cảm ứng từ $B(x)$ tại điểm nằm trên trục cách tâm một đoạn $x$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Từ $B_{01} = \frac{\mu_0 I_1}{2R} = 10^{-4}\ \text{T}$ rút ra đúng cường độ dòng điện ban đầu $I_1 = 10\ \text{A}$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Thiết lập $B_1 = B_{01}\frac{R^3}{(R^2 + x^2)^{3/2}}$ với $\frac{x}{R} = \frac{3}{2}$ và tính $B_1 = \frac{8 \times 10^{-4}}{13\sqrt{13}} \approx 1.707 \times 10^{-5}\ \text{T}$`,
            points: 1.25,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Do tại cùng vị trí $x$ thì $B \propto I$, lập tỉ số $\frac{I_2}{I_1} = \frac{B_2}{B_1} = 2 \implies I_2 = 20\ \text{A}$`,
            points: 1.0,
          },
        ],
        thinkingSteps: [
          String.raw`Liên hệ trực tiếp giữa cảm ứng từ trên trục $B(x)$ và tại tâm $B_0$: $B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} = B_0 \left(1 + \frac{x^2}{R^2}\right)^{-3/2}$.`,
          String.raw`Ở câu (a), tỉ số $\frac{x}{R} = \frac{3\pi}{2\pi} = \frac{3}{2}$ không phụ thuộc $\pi$, nên tính ngay $B_1$ cực gọn mà chưa cần dùng đến $I_1$.`,
          String.raw`Ở câu (b), tìm $I_1$ từ $B_{01} = \frac{\mu_0 I_1}{2R} \implies I_1 = 10\ \text{A}$; tại cùng vị trí $x$ không đổi thì $B$ tỉ lệ thuận với $I$ nên để $B_2 = 2B_1$ chỉ cần tăng dòng gấp đôi: $I_2 = 2I_1 = 20\ \text{A}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Cường độ dòng điện $I_1$ và cảm ứng từ $B_1$ tại $x = 3\pi\ \text{cm}$`,
            formula: String.raw`\begin{aligned}
B_{01} &= \frac{\mu_0 I_1}{2R} \implies I_1 = \frac{2R B_{01}}{\mu_0} = \frac{2(2\pi \times 10^{-2})(10^{-4})}{4\pi \times 10^{-7}} = 10.0\ \text{A} \\
\frac{x}{R} &= \frac{3\pi}{2\pi} = \frac{3}{2} \\
B_1 &= \frac{B_{01}}{\left(1 + \frac{x^2}{R^2}\right)^{3/2}} = \frac{10^{-4}}{\left(1 + \frac{9}{4}\right)^{3/2}} = \frac{8 \times 10^{-4}}{13\sqrt{13}} \approx 1.707 \times 10^{-5}\ \text{T}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Cường độ dòng điện $I_2$ để $B_2 = 2B_1$ tại cùng vị trí $x$`,
            formula: String.raw`\begin{aligned}
B(x) &= \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}} \propto I \implies \frac{B_2}{B_1} = \frac{I_2}{I_1} = 2 \\
I_2 &= 2I_1 = 2 \times 10.0 = 20.0\ \text{A}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Quên lũy thừa $3/2$ ở mẫu số $(R^2 + x^2)^{3/2}$ (viết nhầm thành $R^2 + x^2$ hoặc $\sqrt{R^2 + x^2}$).`,
          String.raw`Quên đổi $R = 2\pi\ \text{cm}$ sang mét khi tìm $I_1$ (ra nhầm $I_1 = 1000\ \text{A}$).`,
        ],
        relatedTopicId: 'PHY00002-c3-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 1 (15/06/2019)',
      },
      {
        id: 'phy00002-1819hk2c1-q2',
        number: 2,
        section: 'Câu 2 (2.0 điểm) — Mạch RL đóng khóa: suất điện động tự cảm & năng lượng từ trường (Chương 4)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Một nguồn điện có suất điện động $\varepsilon = 24\ (\text{V})$ mắc nối tiếp với cuộn dây thuần điện trở có độ tự cảm $L = 0.1\ (\text{H})$, điện trở $R = 10\ (\Omega)$ và khóa $K$. Khi khóa $K$ đóng, cường độ dòng điện chạy qua cuộn dây có dạng: $i = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau_L}\right)\ (\text{A})$, với $\tau_L$ là thời gian tự cảm, $\tau_L = L/R$.
a) Tính suất điện động tự cảm $\varepsilon_{tc}$ của cuộn dây tại thời điểm $10\ (\text{ms})$ kể từ khi $K$ đóng.
b) Tính năng lượng từ trường $W_m$ tại thời điểm $t = \tau_L$.`,
        promptFigure: {
          src: '/figures/phy00002/c4-rl-circuit-transient.svg',
          alt: 'Sơ đồ mạch RL nối tiếp và đồ thị quá độ dòng điện khi đóng khóa K',
          title: String.raw`Mạch $RL$ nối tiếp khi đóng khóa $K$`,
          caption: String.raw`Sơ đồ mạch $RL$ và đặc trưng tăng dòng điện theo hằng số thời gian tự cảm $\tau_L$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Tính đúng $\tau_L = \frac{L}{R} = 0.01\ \text{s} = 10\ \text{ms}$`,
            points: 0.25,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Tính $\varepsilon_{tc} = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}$ tại $t = 10\ \text{ms}$: $\varepsilon_{tc} \approx -8.829\ \text{V}$ ($|\varepsilon_{tc}| \approx 8.829\ \text{V}$)`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Tính $i(\tau_L) = 2.4(1 - e^{-1}) \approx 1.517\ \text{A}$`,
            points: 0.5,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Tính năng lượng từ trường $W_m(\tau_L) = \frac{1}{2}L[i(\tau_L)]^2 \approx 0.1151\ \text{J}$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          String.raw`Tính hằng số thời gian $\tau_L = L/R = 0.1/10 = 0.01\ \text{s} = 10\ \text{ms}$ — trùng đúng mốc $t = 10\ \text{ms}$ của câu (a).`,
          String.raw`Áp dụng $\varepsilon_{tc} = -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L}$ tại $t = \tau_L$ cho $|\varepsilon_{tc}| = 24 e^{-1}$.`,
          String.raw`Ở câu (b), thế $i(\tau_L) = \frac{\varepsilon}{R}(1 - e^{-1})$ vào $W_m = \frac{1}{2}Li^2$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Suất điện động tự cảm tại $t = 10\ \text{ms}$`,
            formula: String.raw`\begin{aligned}
\tau_L &= \frac{L}{R} = \frac{0.1}{10} = 0.01\ \text{s} = 10\ \text{ms} \\
\varepsilon_{tc}(t) &= -L\frac{di}{dt} = -\varepsilon e^{-t/\tau_L} \\
\varepsilon_{tc}(10\ \text{ms}) &= -24 e^{-1} \approx -8.829\ \text{V} \implies |\varepsilon_{tc}| \approx 8.829\ \text{V}
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Năng lượng từ trường $W_m$ tại $t = \tau_L$`,
            formula: String.raw`\begin{aligned}
i(\tau_L) &= \frac{\varepsilon}{R}\left(1 - e^{-1}\right) = \frac{24}{10}\left(1 - e^{-1}\right) \approx 1.5171\ \text{A} \\
W_m(\tau_L) &= \frac{1}{2}L\left[i(\tau_L)\right]^2 = \frac{1}{2}(0.1)(1.5171)^2 \approx 0.1151\ \text{J}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-magnetic-energy.svg',
            alt: 'Đồ thị năng lượng từ trường tích lũy trong cuộn cảm tại mốc thời gian tự cảm',
            title: String.raw`Minh họa Câu (b) — Năng lượng từ trường $W_m(t)$ tại $t = \tau_L$`,
            caption: String.raw`Tại $t = \tau_L$, năng lượng từ trường đạt $(1 - e^{-1})^2 W_{\max} \approx 0.400\,W_{\max}$.`,
          },
        ],
        pitfalls: [
          String.raw`Quên đổi $10\ \text{ms} = 0.01\ \text{s}$ dẫn đến sai tỉ số $t/\tau_L$.`,
          String.raw`Thay dòng bão hòa $I_0 = 2.4\ \text{A}$ vào $W_m$ thay vì dòng tức thời $i(\tau_L) = 2.4(1 - e^{-1})$.`,
        ],
        relatedTopicId: 'PHY00002-c4-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 1 (15/06/2019)',
      },
      {
        id: 'phy00002-1819hk2c1-q3',
        number: 3,
        section: 'Câu 3 (3.0 điểm) — Giao thoa bản mỏng trong không khí và đặt trên bản nhôm (Chương 5)',
        kind: 'written',
        points: 3.0,
        prompt: String.raw`Chiếu chùm ánh sáng nhìn thấy lên thẳng góc với lớp vật liệu mỏng, dày $t = 500\ (\text{nm})$, chiết suất $n$, đặt trong không khí. Quan sát các tia phản xạ ta thấy chỉ có 2 tia sáng nhìn thấy có bước sóng $\lambda_1 = 700\ (\text{nm})$ và $\lambda_2 = 500\ (\text{nm})$.
a) Tính chiết suất $n$ của lớp mỏng.
b) Đặt lớp mỏng này nằm trên bản nhôm có chiết suất $n_1 = 2.75$. Tính các bước sóng trong phổ ánh sáng nhìn thấy còn thiếu trong các tia phản xạ. Biết phổ ánh sáng nhìn thấy có bước sóng $380\ (\text{nm}) \le \lambda \le 760\ (\text{nm})$.`,
        promptFigure: {
          src: '/figures/phy00002/c5-thin-film-1shift.svg',
          alt: 'Sơ đồ giao thoa ánh sáng trên bản mỏng đặt trong không khí',
          title: String.raw`Câu (a) — Bản mỏng đặt trong không khí ($n_0 < n > n_0$)`,
          caption: String.raw`Sơ đồ phản xạ hai tia trên lớp mỏng đặt trong không khí ở câu (a); ở câu (b) xét tiếp trường hợp đặt lên bản nhôm $n_1 = 2.75$.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Câu (a): Xác định hiệu quang lộ trong không khí $\Delta L = 2nt + \frac{\lambda}{2}$ và điều kiện cực đại phản xạ $2nt = \left(k + \frac{1}{2}\right)\lambda$`,
            points: 0.75,
          },
          {
            id: 'r2',
            label: String.raw`Câu (a): Giải hai bậc liên tiếp tìm $k = 2$, $2nt = 1750\ \text{nm}$ và chiết suất $n = 1.75$`,
            points: 0.75,
          },
          {
            id: 'r3',
            label: String.raw`Câu (b): Nhận diện $1 < n = 1.75 < n_1 = 2.75$ (cả 2 mặt đều đảo pha $\pi$) nên điều kiện cực tiểu (còn thiếu) là $2nt = \left(k + \frac{1}{2}\right)\lambda$`,
            points: 0.75,
          },
          {
            id: 'r4',
            label: String.raw`Câu (b): Chặn trong $[380;\; 760]\ \text{nm}$ tìm đủ 3 bước sóng bị thiếu: $700\ \text{nm}$, $500\ \text{nm}$ và $388.89\ \text{nm}$`,
            points: 0.75,
          },
        ],
        thinkingSteps: [
          String.raw`Câu (a): Màng dày $t = 500\ \text{nm}$ đặt trong không khí ($1 < n > 1$), tia phản xạ mặt trên đảo pha $\pi$ nên cực đại phản xạ thỏa $2nt = (k + 1/2)\lambda$.`,
          String.raw`Lập hệ hai bậc liên tiếp cho $700\ \text{nm}$ và $500\ \text{nm}$: $700(k + 0.5) = 500(k + 1.5) \implies k = 2 \implies 2nt = 1750\ \text{nm} \implies n = 1.75$.`,
          String.raw`Câu (b): Khi đặt trên bản nhôm $n_1 = 2.75 > n = 1.75 > 1$, cả hai mặt đều đảo pha $\pi$ nên hiệu quang lộ là $\Delta L = 2nt$, điều kiện bị thiếu (cực tiểu) là $2nt = (k + 1/2)\lambda$. Kiểm tra đủ các bậc $k = 2, 3, 4$ trong $[380;\; 760]\ \text{nm}$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Câu (a) — Chiết suất $n$ của lớp mỏng ($t = 500\ \text{nm}$)`,
            formula: String.raw`\begin{aligned}
2nt &= \left(k + \frac{1}{2}\right)\lambda_1 = \left(k + \frac{3}{2}\right)\lambda_2 \\
700\left(k + 0.5\right) &= 500\left(k + 1.5\right) \implies 200k = 400 \implies k = 2 \\
2nt &= 2.5 \times 700 = 1750\ \text{nm} \implies n = \frac{1750}{2 \times 500} = 1.75
\end{aligned}`,
          },
          {
            type: 'formula',
            title: String.raw`2. Câu (b) — Các bước sóng còn thiếu khi đặt trên bản nhôm $n_1 = 2.75$`,
            formula: String.raw`\begin{aligned}
1 < n = 1.75 < n_1 = 2.75 &\implies \Delta L = 2nt = \left(k + \frac{1}{2}\right)\lambda \implies \lambda = \frac{1750}{k + 0.5}\ (\text{nm}) \\
380 \le \frac{1750}{k + 0.5} \le 760 &\implies 1.803 \le k \le 4.105 \implies k \in \{2,\; 3,\; 4\} \\
k = 2 &: \quad \lambda = 700.0\ \text{nm} \\
k = 3 &: \quad \lambda = 500.0\ \text{nm} \\
k = 4 &: \quad \lambda = \frac{1750}{4.5} \approx 388.89\ \text{nm}
\end{aligned}`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Sơ đồ lớp mỏng đặt trên bản nhôm chiết suất cao hơn với hai lần đảo pha',
            title: String.raw`Minh họa Câu (b) — Lớp mỏng đặt trên bản nhôm ($1 < 1.75 < 2.75$)`,
            caption: String.raw`Cả hai mặt phân cách đều đảo pha $\pi$ nên $\Delta L = 2nt$ và các bước sóng bị thiếu thỏa $2nt = (k + \frac{1}{2})\lambda$.`,
          },
        ],
        pitfalls: [
          String.raw`Bỏ sót bước sóng tím $\lambda \approx 388.89\ \text{nm}$ (ứng với $k = 4$) dù $388.89 \ge 380\ \text{nm}$ nằm trong phổ đề cho.`,
          String.raw`Nhầm điều kiện cực đại và cực tiểu khi chuyển từ môi trường không khí sang bản đế $n_1 = 2.75 > n$.`,
        ],
        relatedTopicId: 'PHY00002-c5-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 1 (15/06/2019)',
      },
      {
        id: 'phy00002-1819hk2c1-q4',
        number: 4,
        section: 'Câu 4 (2.0 điểm) — Tính bước sóng ánh sáng từ cực tiểu bậc nhất nhiễu xạ một khe (Chương 6)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Chiếu ánh sáng đơn sắc vào một khe hẹp có bề rộng $5.6 \cdot 10^{-4}\ (\text{m})$. Một nền nhiễu xạ được hình thành trên màn cách khe $4\ (\text{m})$. Khoảng cách từ điểm giữa vân sáng trung tâm đến vân tối thứ nhất là $3.5\ (\text{mm})$. Tính bước sóng của ánh sáng.`,
        promptFigure: {
          src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
          alt: 'Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp và vị trí vân tối thứ nhất trên màn',
          title: String.raw`Nhiễu xạ qua một khe hẹp và vị trí cực tiểu bậc nhất`,
          caption: String.raw`Sơ đồ chùm sáng đơn sắc qua khe hẹp bề rộng $a$ và khoảng cách từ tâm cực đại chính giữa đến vân tối thứ nhất trên màn.`,
        },
        rubricSteps: [
          {
            id: 'r1',
            label: String.raw`Viết điều kiện cực tiểu bậc nhất ($k = 1$) của nhiễu xạ một khe: $a\sin\theta_1 = \lambda$`,
            points: 0.6,
          },
          {
            id: 'r2',
            label: String.raw`Kiểm tra điều kiện góc nhỏ $\tan\theta_1 = \frac{y_1}{D} = 8.75 \times 10^{-4} \ll 1 \implies \sin\theta_1 \approx \frac{y_1}{D}$`,
            points: 0.6,
          },
          {
            id: 'r3',
            label: String.raw`Thế số đổi chuẩn SI tính chính xác $\lambda = \frac{a y_1}{D} = 4.90 \times 10^{-7}\ \text{m} = 490\ \text{nm}$`,
            points: 0.8,
          },
        ],
        thinkingSteps: [
          String.raw`Đọc kỹ khái niệm hình học: đề cho trực tiếp khoảng cách từ **điểm giữa vân sáng trung tâm đến vân tối thứ nhất** là $y_1 = 3.5\ \text{mm}$ (KHÔNG phải bề rộng vân sáng trung tâm $2y_1$, nên không chia đôi!).`,
          String.raw`Kiểm tra góc nhiễu xạ $\tan\theta_1 = \frac{3.5 \times 10^{-3}}{4} = 8.75 \times 10^{-4} \ll 1$, nên $\sin\theta_1 \approx \tan\theta_1 = \frac{y_1}{D}$ chính xác đến hơn $6$ chữ số có nghĩa.`,
          String.raw`Thay vào $a\sin\theta_1 = \lambda$ tìm $\lambda = 490\ \text{nm}$ (ánh sáng màu lam).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: String.raw`1. Tính bước sóng $\lambda$ từ vị trí cực tiểu bậc nhất`,
            formula: String.raw`\begin{aligned}
a &= 5.6 \times 10^{-4}\ \text{m}, \quad D = 4\ \text{m}, \quad y_1 = 3.5 \times 10^{-3}\ \text{m} \\
\tan\theta_1 &= \frac{y_1}{D} = \frac{3.5 \times 10^{-3}}{4} = 8.75 \times 10^{-4} \ll 1 \implies \sin\theta_1 \approx \frac{y_1}{D} \\
a\sin\theta_1 &= \lambda \implies \lambda = \frac{a y_1}{D} = \frac{(5.6 \times 10^{-4})(3.5 \times 10^{-3})}{4} = 4.90 \times 10^{-7}\ \text{m} = 490\ \text{nm}
\end{aligned}`,
          },
        ],
        pitfalls: [
          String.raw`Chia đôi nhầm $y_1 = 3.5\ \text{mm}$ vì tưởng đề cho bề rộng toàn bộ vân sáng trung tâm.`,
          String.raw`Quên đổi $y_1 = 3.5\ \text{mm} = 3.5 \times 10^{-3}\ \text{m}$.`,
        ],
        relatedTopicId: 'PHY00002-c6-t1',
        sourceTag: 'Đề thi thật HCMUS · HK2 2018–2019 Ca 1 (15/06/2019)',
      },
    ],
  },
];
