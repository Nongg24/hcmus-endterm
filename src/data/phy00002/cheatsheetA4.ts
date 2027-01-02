import type { Chapter } from '../../types/exam';

export const phy00002CheatsheetChapters: Chapter[] = [
  {
    id: 'PHY00002-cheatsheet-a4',
    number: 0,
    title: 'Cheat Sheet Mẫu 2 Tờ A4 Viết Tay (Phòng thi CK)',
    topics: [
      // =====================================================================
      // TOPIC 1 — TỜ A4 #1 (MẶT 1–2): CHƯƠNG 3 TỪ TRƯỜNG & CHƯƠNG 4 CẢM ỨNG
      // =====================================================================
      {
        id: 'PHY00002-a4-sheet1',
        title:
          'Tờ A4 #1 (Mặt 1–2): Điện từ học — Chương 3 Từ trường & Chương 4 Cảm ứng điện từ',
        summary:
          'Bản mẫu tối ưu để chép tay trực tiếp lên Tờ A4 #1 (Mặt 1: Hằng số SI & Chương 3 Từ trường trong chân không; Mặt 2: Chương 4 Cảm ứng điện từ, Tự cảm, Mạch RL & Năng lượng từ trường) kèm quy trình giải nhanh 10 dạng bài kinh điển và 2 bài tập tổng hợp tự kiểm tra.',
        keywords: [
          'cheat sheet A4',
          'tờ A4 viết tay',
          'phòng thi cuối kỳ PHY00002',
          'hằng số vật lý SI',
          'Biot-Savart',
          'Solenoid',
          'Toroid',
          'lưu số Ampère',
          'lực Ampère',
          'lực Lorentz',
          'Faraday-Lenz',
          'thanh dẫn chuyển động',
          'độ tự cảm',
          'mạch RL',
          'năng lượng từ trường',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'tip',
            title: 'Hướng dẫn bố cục chép tay Tờ A4 #1 (Trang 1/4 & Trang 2/4 — Điện từ học)',
            content: String.raw`Quy chế thi cuối kỳ **PHY00002 (HCMUS)** cho phép mang **02 tờ giấy A4 viết tay** ($= 4$ mặt giấy). Để tra cứu trong $3$ giây giữa phòng thi mà không rối mắt, hãy chép **Tờ A4 #1** theo bố cục chuẩn sau:
- **Gấp dọc tờ giấy chia đúng 2 cột/mặt** (mỗi cột rộng $\approx 9.5\ \text{cm}$, chừa lề $0.5\ \text{cm}$): **Mặt 1** dành trọn cho **Chương 3**, **Mặt 2** dành trọn cho **Chương 4**.
- **Đóng khung ngang trên cùng Mặt 1** (cao $\approx 3.5\ \text{cm}$) cho **Bảng 0: Hằng số Vật lý & Đổi đơn vị SI** để liếc phát bấm máy ngay.
- **Quy ước 3 màu mực thống nhất:** **Xanh dương/Đen** = Công thức chuẩn & Điều kiện áp dụng; **Xanh lá** = Quy tắc xác định chiều/dấu (Bàn tay phải, Bàn tay trái, Lenz); **Đỏ** = Công thức bẫy, hệ số $2$, bình phương hoặc đơn vị dễ sai!`,
          },
          {
            type: 'table',
            title: 'BẢNG 0 (GÓC TRÊN MẶT 1) — Hằng số Vật lý & Đổi đơn vị SI bắt buộc chép',
            headers: [
              'Đại lượng / Tiền tố',
              'Giá trị chuẩn SI cần chép',
              'Mẹo bấm máy & Cảnh báo phòng thi',
            ],
            rows: [
              [
                'Hằng số từ chân không',
                String.raw`$\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$ (hay $\text{H/m}$)`,
                String.raw`Rút gọn ngay $\dfrac{\mu_0}{4\pi} = 10^{-7}$ và $\dfrac{\mu_0}{2\pi} = 2 \times 10^{-7}$ trước khi bấm máy!`,
              ],
              [
                'Điện tích nguyên tố',
                String.raw`$e = 1.602 \times 10^{-19}\ \text{C}$`,
                String.raw`Nhiều đề làm tròn $1.6 \times 10^{-19}\ \text{C}$; electron mang $q_e = -e$, proton mang $q_p = +e$.`,
              ],
              [
                'Khối lượng electron ($e^-$)',
                String.raw`$m_e = 9.11 \times 10^{-31}\ \text{kg}$`,
                String.raw`Kiểm tra số mũ $-31$; nhiều bài giảng lấy $9.1 \times 10^{-31}\ \text{kg}$.`,
              ],
              [
                'Khối lượng proton ($p^+$)',
                String.raw`$m_p = 1.673 \times 10^{-27}\ \text{kg}$`,
                String.raw`Nặng gấp $\approx 1836$ lần electron; slide Ch.3 hay lấy $1.67 \times 10^{-27}\ \text{kg}$.`,
              ],
              [
                String.raw`Hạt alpha ($\alpha = {}^4_2\text{He}^{2+}$)`,
                String.raw`$m_\alpha = 6.64 \times 10^{-27}\ \text{kg},\quad q_\alpha = +2e$`,
                String.raw`**BẪY ĐỎ:** Điện tích hạt $\alpha$ là **$+2e \approx 3.204 \times 10^{-19}\ \text{C}$** (rất dễ quên hệ số $2$!).`,
              ],
              [
                String.raw`Đổi năng lượng hạt ($\text{eV}, \text{MeV}$)`,
                String.raw`$1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J};\quad 1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$`,
                String.raw`$1\ \text{keV} = 10^3\ \text{eV}$; gia tốc qua hiệu điện thế $U$: $K = |q|U$. (Chính xác $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.)`,
              ],
              [
                'Đổi đơn vị mạch & từ trường',
                String.raw`$1\ \text{mH} = 10^{-3}\ \text{H};\quad 1\ \mu\text{T} = 10^{-6}\ \text{T}$`,
                String.raw`Nhớ kèm: $1\ \text{mT} = 10^{-3}\ \text{T}$, $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $1\ \mu\text{s} = 10^{-6}\ \text{s}$, $1\ \text{ms} = 10^{-3}\ \text{s}$.`,
              ],
            ],
          },
          {
            type: 'table',
            title: 'MẶT 1 (TRANG 1/4) — Bảng Công thức Vàng Chương 3: Từ trường trong chân không',
            headers: [
              'Chủ đề / Cấu hình',
              'Công thức cốt lõi (chép đóng khung)',
              'Điều kiện, chiều & lưu ý bẫy',
            ],
            rows: [
              [
                'Định luật Biot–Savart & Chồng chất',
                String.raw`$d\vec{B} = \dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec{s}\times\vec{r}}{r^3};\quad |d\vec{B}| = \dfrac{\mu_0}{4\pi}\dfrac{I\,ds\sin\theta}{r^2};\quad \vec{B} = \sum \vec{B}_i$`,
                String.raw`Bàn tay phải xác định chiều $\odot / \otimes$. Điểm nằm trên giá tia thẳng: $\theta = 0^\circ, 180^\circ \implies B = 0$.`,
              ],
              [
                'Dây thẳng hữu hạn / nửa vô hạn / vô hạn',
                String.raw`Hữu hạn: $B = \dfrac{\mu_0 I}{4\pi R}(\cos\theta_1 - \cos\theta_2) = \dfrac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$; Nửa vô hạn ($\perp$ đầu mút): $B = \dfrac{\mu_0 I}{4\pi d}$; Vô hạn: $B = \dfrac{\mu_0 I}{2\pi d}$`,
                String.raw`$\theta_1, \theta_2$ là góc hợp với $+\vec{I}$ tại hai đầu dây $A, B$ (như hình minh họa, $R = MH = d$); $\alpha_1, \alpha_2$ là hai góc nhọn nhìn từ đường vuông góc $MH$. Nửa vô hạn bất kỳ: $B = \dfrac{\mu_0 I}{4\pi d}(1 \pm \sin\alpha)$ ($+$ nếu dây qua $H$, $-$ nếu dừng trước $H$).`,
              ],
              [
                String.raw`Vòng tròn tâm $O$ & trục $x$`,
                String.raw`Tâm $O$: $B_O = \dfrac{\mu_0 I}{2R}$ ($N$ vòng: nhân $N$). Trục $x$: $B_x = \dfrac{\mu_0 I R^2}{2(x^2 + R^2)^{3/2}} = \dfrac{\mu_0 I}{2R}\!\left(1 + \dfrac{x^2}{R^2}\right)^{-3/2}$`,
                String.raw`Bàn tay phải: $4$ ngón khum theo $I \implies$ ngón cái chỉ $\vec{B}$ (cùng kim đồng hồ $\to \otimes$, ngược kim đồng hồ $\to \odot$).`,
              ],
              [
                String.raw`Cung tròn góc $\alpha$ & Khung vuông cạnh $a$`,
                String.raw`Cung tròn: $B = \dfrac{\alpha^\circ}{360^\circ}\dfrac{\mu_0 I}{2R} = \dfrac{\alpha_{\text{rad}}}{2\pi}\dfrac{\mu_0 I}{2R}$. Khung vuông: $B_O = \dfrac{2\sqrt{2}\,\mu_0 I}{\pi a}$`,
                String.raw`Mốc nhanh cung tròn: $180^\circ \to \frac{1}{2}$, $120^\circ \to \frac{1}{3}$, $90^\circ \to \frac{1}{4}$ của $\frac{\mu_0 I}{2R}$. Khung vuông: $4$ cạnh đều có $d = a/2, \alpha_1 = \alpha_2 = 45^\circ$.`,
              ],
              [
                'Ống Solenoid dài & Ống Toroid',
                String.raw`Solenoid: $B = \mu_0\dfrac{N}{\ell}I = \mu_0 n I$. Toroid: $B = \dfrac{\mu_0 N I}{2\pi r}$ ($R_1 < r < R_2$)`,
                String.raw`Trong solenoid dài: từ trường **đều**; trong toroid: $B \propto 1/r$ (ngoài ống $B = 0$). Tổng chiều dài dây quấn: $L_{\text{wire}} = N\pi d_{\text{tube}}$.`,
              ],
              [
                'Từ thông đều & không đều (dây dài) + Gauss',
                String.raw`Đều: $\Phi_m = N B S\cos\alpha$. Dây dài qua khung $a\times b$: $\Phi_m = \dfrac{\mu_0 I b}{2\pi}\ln\!\left(\dfrac{d + a}{d}\right)$. Gauss: $\displaystyle\oint_{(S)}\vec{B}\cdot d\vec{S} = 0$`,
                String.raw`$\alpha = \angle(\vec{B}, \vec{n})$ (nếu cho góc với mặt khung $\beta$ thì $\cos\alpha = \sin\beta$). Khung cạnh dây: $b \parallel I$, $a \perp I$. Đơn vị: $\text{Wb}$.`,
              ],
              [
                'Lưu số Ampère (Định lý dòng toàn phần)',
                String.raw`$L = \displaystyle\oint_{(C)} \vec{B}\cdot d\vec{s} = \mu_0 \sum I_{\text{in}}$ (đơn vị: $\text{T}\cdot\text{m}$)`,
                String.raw`Khung $(C)$ ngược kim đồng hồ $\implies \odot$ dấu $(+)$, $\otimes$ dấu $(-)$. Gạch bỏ mọi dây **ngoài** $(C)$! Quấn $2$ vòng quanh $I \Rightarrow 2\mu_0 I$.`,
              ],
              [
                'Lực Ampère & 2 dây song song / vuông góc',
                String.raw`$d\vec{F} = I\,d\vec{s}\times\vec{B}$; $F = I\ell B\sin\theta$. Song song: $\dfrac{F}{\ell} = \dfrac{\mu_0 I_1 I_2}{2\pi d}$. Vuông góc: $F = \dfrac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\dfrac{d + \ell}{d}\right)$`,
                String.raw`**Bàn tay TRÁI** cho lực! Hai dòng song song: **cùng chiều HÚT**, **ngược chiều ĐẨY**. Khung chữ nhật cạnh dây dài: 2 cạnh $\perp$ triệt tiêu, $F = |F_1 - F_3|$.`,
              ],
              [
                'Lực Lorentz & Quỹ đạo tròn / xoắn ốc',
                String.raw`$\vec{F}_L = q\vec{v}\times\vec{B}$; $F_L = |q|vB\sin\theta$. Tròn ($\theta=90^\circ$): $R = \dfrac{mv}{|q|B} = \dfrac{\sqrt{2mK}}{|q|B}$; $T = \dfrac{2\pi m}{|q|B}$; $f = \dfrac{|q|B}{2\pi m}$; $\omega = \dfrac{|q|B}{m}$. Xoắn ốc: $R = \dfrac{mv\sin\theta}{|q|B}$, bước $h = (v\cos\theta)T$`,
                String.raw`$\vec{F}_L \perp \vec{v} \implies$ **không sinh công**, bảo toàn $v$ và $K$. $T, f, \omega$ **không phụ thuộc $v, R$**. Hạt âm ($e^-$): **đảo ngược $180^\circ$** chiều ngón cái bàn tay trái!`,
              ],
            ],
          },
          {
            type: 'bullets',
            title: 'MẶT 1 — Cách làm bài từng bước 5 Dạng Kinh điển Chương 3',
            items: [
              String.raw`**Dạng 3.1 — Dây uốn tia thẳng + cung tròn / 2 cung đồng tâm:** (B1) Tách dây thành từng mảnh sơ cấp (tia thẳng, đoạn thẳng, cung tròn); (B2) Gạch bỏ ngay mọi tia thẳng có đường kéo dài đi qua tâm $O$ ($B = 0$); (B3) Dùng bàn tay phải chấm dấu $\odot / \otimes$ cho từng mảnh còn lại; (B4) Tính từng $B_i$ rồi cộng đại số (cùng chiều) hoặc trừ (ngược chiều) — với 2 cung đồng tâm bán kính $R_1 < R_2$ chạy ngược chiều: $B_O = \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2}\left|\frac{1}{R_1} - \frac{1}{R_2}\right|$.`,
              String.raw`**Dạng 3.2 — Hai dây song song / Khung đa giác đều:** (B1) Xác định khoảng cách $r_1, r_2$ từ điểm $M$ đến hai dây và kiểm tra bộ số Pytago ($r_1^2 + r_2^2 = d^2 \implies \vec{B}_1 \perp \vec{B}_2 \implies B_M = \sqrt{B_1^2 + B_2^2}$); (B2) Nếu thẳng hàng: 2 dòng cùng chiều thì giữa hai dây trừ nhau ($|B_1 - B_2|$), bên ngoài cộng nhau ($B_1 + B_2$); (B3) Với đa giác đều $N$ cạnh (hình vuông, tam giác đều): cả $N$ cạnh đều tạo $\vec{B}_i$ cùng chiều tại tâm $\implies B = N \cdot \frac{\mu_0 I}{4\pi d}(\sin\alpha_1 + \sin\alpha_2)$.`,
              String.raw`**Dạng 3.3 — Lực từ Ampère lên đoạn dây / khung chữ nhật:** (B1) Tìm chiều $\vec{B}$ nguồn bằng bàn tay phải trước; (B2) Xác định chiều lực $\vec{F}$ trên từng đoạn bằng **bàn tay trái** (hoặc nhớ *cùng chiều hút – ngược chiều đẩy*); (B3) Với khung chữ nhật đồng phẳng cạnh dây dài $I_1$: viết rõ $\vec{F}_2 + \vec{F}_4 = \vec{0}$ trên 2 cạnh vuông góc, rồi tính $F = |F_1 - F_3| = \frac{\mu_0 I_1 I_2 b}{2\pi}\left|\frac{1}{d} - \frac{1}{d+a}\right|$.`,
              String.raw`**Dạng 3.4 — Từ thông đều & không đều + Lưu số Ampère:** (B1) Từ trường đều: quy góc về $\alpha = \angle(\vec{B}, \vec{n})$, đổi $S$ sang $\text{m}^2$, nhân $N$ vòng; (B2) Từ trường dòng thẳng dài qua khung chữ nhật: chia dải $dS = b\,dx$ song song dây, tích phân $\Phi_m = \frac{\mu_0 I b}{2\pi}\ln\frac{r_{\max}}{r_{\min}}$ (nếu có 2 dây song song thì xét $\vec{B}_1, \vec{B}_2$ cùng hay ngược chiều trong vùng khung để cộng/trừ $\Phi$); (B3) Lưu số Ampère: xác định chiều dương theo bàn tay phải gắn với mũi tên của $(C)$, gạch bỏ dây ngoài, tính $L = \mu_0\sum I_{\text{in}}$.`,
              String.raw`**Dạng 3.5 — Hạt $e^-, p^+, \alpha$ chuyển động trong $\vec{B}$:** (B1) Đọc kỹ tên hạt để bốc đúng $m$ và $|q|$ (đặc biệt $q_\alpha = +2e$!); (B2) Đổi $K$ từ $\text{eV}/\text{MeV}$ sang $\text{J}$ (hoặc $K = |q|U$ nếu gia tốc qua $U$); (B3) Xét góc $\theta = \angle(\vec{v}, \vec{B})$: vuông góc $\to$ quỹ đạo tròn ($R = \frac{\sqrt{2mK}}{|q|B}$, $T = \frac{2\pi m}{|q|B}$); xiên góc $\to$ tách $v_\perp = v\sin\theta$ tính $R$ và $v_\parallel = v\cos\theta$ tính bước xoắn $h = v_\parallel T$.`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-biot-savart-straight.svg',
            alt: 'Hình chép nhanh Mặt 1 về Định luật Biot-Savart cho đoạn dây thẳng hữu hạn, vô hạn và quy tắc bàn tay phải',
            title: String.raw`Hình chép nhanh Mặt 1 (a) — Biot–Savart & Quy ước góc $\theta_1, \theta_2$ (tương đương $\alpha_1, \alpha_2$) của đoạn dây thẳng`,
            caption: String.raw`Phác thảo gọn vào góc cột trái Mặt 1: theo hình vẽ, $\theta_1, \theta_2$ lấy cùng chiều $+\vec{I}$ tại hai đầu dây $A, B$ với khoảng cách $R = MH$ cho $B = \frac{\mu_0 I}{4\pi R}(\cos\theta_1 - \cos\theta_2)$ (tương đương $\frac{\mu_0 I}{4\pi R}(\sin\alpha_1 + \sin\alpha_2)$ nếu lấy hai góc nhọn từ đường vuông góc $MH$ — lưu ý **không trộn** $\cos$ với góc tại $M$ hay $\sin$ với góc tại đầu dây!) và nhớ nhanh chiều $\odot / \otimes$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c3-lorentz-motion.svg',
            alt: 'Hình chép nhanh Mặt 1 về quỹ đạo tròn và quỹ đạo xoắn ốc của hạt mang điện trong từ trường đều',
            title: String.raw`Hình chép nhanh Mặt 1 (b) — Quỹ đạo tròn & xoắn ốc dưới tác dụng Lực Lorentz`,
            caption: String.raw`Phác thảo gọn vào góc dưới cột phải Mặt 1 để nhớ trực quan chiều uốn ngược nhau giữa hạt dương ($+$) và electron ($-$) cùng hai thành phần $v_\perp, v_\parallel$ của chuyển động xoắn ốc.`,
          },
          {
            type: 'table',
            title: 'MẶT 2 (TRANG 2/4) — Bảng Công thức Vàng Chương 4: Cảm ứng điện từ & Mạch RL',
            headers: [
              'Chủ đề / Cơ chế',
              'Công thức cốt lõi (chép đóng khung)',
              'Điều kiện, dấu & lưu ý bẫy',
            ],
            rows: [
              [
                'Định luật Faraday–Lenz & Điện lượng cảm ứng',
                String.raw`$\mathcal{E}_c = -N\dfrac{d\Phi_m}{dt}$ ($1$ vòng: $-\dfrac{d\Phi_m}{dt}$); $I_c = \dfrac{|\mathcal{E}_c|}{R}$; $q = \dfrac{N|\Delta\Phi_m|}{R}$`,
                String.raw`Dấu $(-)$ là Lenz (*Tăng chống – Giảm bù*). Điện lượng $q$ chỉ phụ thuộc độ biến thiên $|\Delta\Phi_m|$, không phụ thuộc tốc độ thay đổi nhanh hay chậm!`,
              ],
              [
                'Thanh dẫn chuyển động (đều & gần dây dài)',
                String.raw`Từ trường đều: $|\mathcal{E}_c| = B\ell v\sin\theta$ ($\perp$: $B\ell v$); lực cản $F_t = I_c\ell B = \dfrac{B^2\ell^2 v}{R}$. Gần dây dài: $|\mathcal{E}_c| = \dfrac{\mu_0 I v}{2\pi}\ln\!\left(\dfrac{b}{a}\right)$`,
                String.raw`Với thanh trượt đều trên 2 ray song song: lực kéo $F_{\text{pull}} = F_t$ và công suất cơ $P_{\text{mech}} = F_{\text{pull}}v = I_c^2 R$. Gần dây dài: $a = r_{\min}, b = r_{\min} + \ell$.`,
              ],
              [
                String.raw`Thanh trượt trên ray góc $2\alpha$`,
                String.raw`$\Phi_m(t) = B(vt)^2\tan\alpha$; $|\mathcal{E}_c| = 2 B v^2 t\tan\alpha$; $I_c = \dfrac{B v\sin\alpha}{R_0(1 + \sin\alpha)}$`,
                String.raw`$R(t) = 2 R_0 vt\left(\tan\alpha + \frac{1}{\cos\alpha}\right)$ tỉ lệ bậc nhất theo $t$ nên $I_c$ là **hằng số**! Nhớ $\alpha$ là **nửa góc** đỉnh ($\widehat{AOH}$).`,
              ],
              [
                'Khung dây quay đều (Máy phát AC)',
                String.raw`$\Phi_m(t) = N B S\cos(\omega t + \varphi_0) \implies \mathcal{E}_c(t) = N B S\omega\sin(\omega t + \varphi_0)$`,
                String.raw`Biên độ $\mathcal{E}_0 = N B S\omega = 2\pi f N B S$. Từ thông $\Phi_m(t)$ và suất điện động $\mathcal{E}_c(t)$ luôn **vuông pha** ($\pi/2$).`,
              ],
              [
                'Độ tự cảm Solenoid & Suất điện động tự cảm',
                String.raw`$\Phi_m = L i$; $L = \mu_0\dfrac{N^2 S}{\ell}$ (đơn vị $\text{H}$); $\mathcal{E}_{tc} = -L\dfrac{di}{dt}$`,
                String.raw`**BẪY ĐỎ:** Quên bình phương $N^2$ trong $L$ hoặc đổi sai $S$ từ $\text{cm}^2 \to \text{m}^2$ ($10^{-4}$). Dòng **giảm** $\Rightarrow \frac{di}{dt} < 0 \Rightarrow \mathcal{E}_{tc} > 0$.`,
              ],
              [
                String.raw`Mạch $RL$ đóng khóa $K$ & ngắt khóa $K$`,
                String.raw`$I = \dfrac{\mathcal{E}}{R}$; $\tau_L = \dfrac{L}{R}$. Đóng $K$: $i(t) = I\!\left(1 - e^{-t/\tau_L}\right)$; Ngắt $K$: $i(t) = I e^{-t/\tau_L}$. Cả 2: $|\mathcal{E}_{tc}(t)| = \mathcal{E}e^{-t/\tau_L}$`,
                String.raw`Tại $t = \tau_L$: đóng $K \Rightarrow i \approx 0.632 I$; ngắt $K \Rightarrow i \approx 0.368 I$. Tìm thời gian đạt $p\%$ khi đóng $K$: $t = -\tau_L\ln(1 - p/100)$.`,
              ],
              [
                'Năng lượng từ trường & Mật độ năng lượng',
                String.raw`$W_m(t) = \dfrac{1}{2} L i^2$; $W_m^{\max} = \dfrac{1}{2} L I^2$; $w_m = \dfrac{B^2}{2\mu_0}$ ($\text{J/m}^3$); $W_m = \displaystyle\int_V w_m\,dV$`,
                String.raw`Khi đóng $K$: $W_m(t) = W_m^{\max}(1 - e^{-t/\tau_L})^2$ (tại $\tau_L$ đạt $40.0\%$, nhớ bình phương!). Solenoid thể tích $V = \pi(d/2)^2\ell \Rightarrow W_m = w_m V$.`,
              ],
              [
                'Cân bằng năng lượng & Công suất mạch $RL$',
                String.raw`$\mathcal{E} i\,dt = R i^2\,dt + L i\,di \implies P_{\text{src}} = \mathcal{E}i = P_R + P_L$, với $P_R = R i^2$, $P_L = L i\dfrac{di}{dt} = \dfrac{dW_m}{dt}$`,
                String.raw`Ở trạng thái xác lập ($i = I = \text{const}$): $\frac{di}{dt} = 0 \implies P_{\text{src}} = P_R = RI^2$, công suất tỏa nhiệt trên cuộn thuần cảm $r = 0$ là $P_{L,\text{heat}} = 0$.`,
              ],
            ],
          },
          {
            type: 'bullets',
            title: 'MẶT 2 — Cách làm bài từng bước 5 Dạng Kinh điển Chương 4',
            items: [
              String.raw`**Dạng 4.1 — Khung dây trong $B(t)$ biến thiên (hàm mũ / đa thức / điều hòa) + Lenz:** (B1) Viết $\Phi_m(t) = N B(t) S\cos\alpha$ (nhớ đổi $S$ sang $\text{m}^2$, chú ý $\alpha = \angle(\vec{B}, \vec{n})$); (B2) Lấy đạo hàm theo $t$ thu $\mathcal{E}_c(t) = -N S\cos\alpha\frac{dB}{dt}$ (vd $B = B_0 e^{-\omega t} \Rightarrow |\mathcal{E}_c| = N S|\cos\alpha| B_0\omega e^{-\omega t}$); (B3) Tính $I_c = |\mathcal{E}_c|/R$ (hoặc $q = N|\Delta\Phi_m|/R$ nếu hỏi điện lượng); (B4) Dùng 3 bước Lenz xác định chiều $I_c$.`,
              String.raw`**Dạng 4.2 — Thanh trượt trên 2 ray song song / ray góc $2\alpha$ / gần dây thẳng dài:** (B1) Xác định biểu thức $\Phi_m(t)$ theo tọa độ tức thời $x(t) = vt$ (đều: $B\ell x$; ray góc $2\alpha$: $B(vt)^2\tan\alpha$; gần dây dài: $\frac{\mu_0 I}{2\pi}x\ln\frac{b}{a}$); (B2) Lấy đạo hàm $|\mathcal{E}_c| = |d\Phi_m/dt|$ rồi chia tổng trở mạch tức thời $R(t)$ để tìm $I_c$; (B3) Xác định cực dương/âm của thanh (bên trong thanh nguồn, dòng $I_c$ chạy từ cực âm $\to$ cực dương!) và tính lực từ cản $F_t = I_c \ell B$.`,
              String.raw`**Dạng 4.3 — Độ tự cảm $L$ & vẽ đồ thị $\mathcal{E}_{tc}(t)$ từ $i(t)$:** (B1) Tính $L = \mu_0 \frac{N^2 S}{\ell}$ (đổi $\ell \to \text{m}, S \to \text{m}^2$); (B2) Khi gặp đồ thị $i(t)$ gấp khúc từng đoạn: kiểm tra ngay đơn vị 2 trục (vd $\text{mA/ms} = \text{A/s}$ tự khử $10^{-3}$!); (B3) Trên từng đoạn $[t_1, t_2]$, tính độ dốc $a = \frac{i_2 - i_1}{t_2 - t_1}$ rồi nhân $-L$ thu mức hằng số bậc thang $\mathcal{E}_{tc} = -La$ (dốc lên $\to$ âm, nằm ngang $\to 0$, dốc xuống $\to$ dương).`,
              String.raw`**Dạng 4.4 — Mạch quá độ $RL$ đóng / ngắt khóa $K$:** (B1) Đổi $L$ ($\text{mH} \to \text{H}$) và $t$ ($\mu\text{s}, \text{ms} \to \text{s}$), tính ngay $\tau_L = L/R$ và $I = \mathcal{E}/R$; (B2) Phân biệt đúng chế độ: **đóng $K$** dùng $i = I(1 - e^{-t/\tau_L})$, **ngắt $K$** dùng $i = I e^{-t/\tau_L}$, còn $|\mathcal{E}_{tc}| = \mathcal{E}e^{-t/\tau_L}$ (không nhầm với $u_R = Ri$!); (B3) Bài toán ngược tìm $t$: cô lập $e^{-t/\tau_L}$ rồi lấy $\ln$ hai vế.`,
              String.raw`**Dạng 4.5 — Năng lượng từ trường & Công suất mạch $RL$ / Solenoid:** (B1) Với mạch $RL$ tại thời điểm $t$: tính $i(t)$ trước rồi thay $W_m(t) = \frac{1}{2}L i(t)^2$ (khi ngắt $K$, phân biệt năng lượng **còn lại** $W_m(t) = W_m^{\max} e^{-2t/\tau_L}$ với nhiệt năng **đã tỏa** $\Delta W_m = W_m^{\max}(1 - e^{-2t/\tau_L})$); (B2) Với solenoid cho $B, d, \ell$: tính $w_m = \frac{B^2}{2\mu_0}$ và thể tích $V = \pi(d/2)^2\ell$ (nhớ chia đôi đường kính $d$!), rồi nhân $W_m = w_m V$.`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-sliding-rod-rails.svg',
            alt: 'Hình chép nhanh Mặt 2 về thanh dẫn trượt trên hai ray song song trong từ trường đều B',
            title: String.raw`Hình chép nhanh Mặt 2 (a) — Thanh dẫn trượt trên hai ray song song & Cân bằng lực`,
            caption: String.raw`Phác thảo nhanh vào cột trái Mặt 2: nhớ rõ chiều dòng cảm ứng theo Lenz, đầu cực $(+)/( -)$ của thanh nguồn và lực từ cản ngược chiều vận tốc $\vec{v}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c4-rl-circuit-transient.svg',
            alt: 'Hình chép nhanh Mặt 2 về sơ đồ mạch RL nối tiếp và đồ thị quá độ đóng ngắt khóa K',
            title: String.raw`Hình chép nhanh Mặt 2 (b) — Mạch quá độ $RL$ & Hai đường cong $i(t)$ đóng / ngắt khóa $K$`,
            caption: String.raw`Phác thảo nhanh vào cột phải Mặt 2: đánh dấu ngay hai mốc vàng $0.632 I$ (đóng $K$) và $0.368 I$ (ngắt $K$) tại thời điểm $t = \tau_L = L/R$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo chia ô trình bày Tờ A4 #1 gọn – sạch – tra 3 giây',
              content: String.raw`[Gợi ý tư duy] Đừng chép lan man toàn bộ chữ giải thích vào tờ A4! Hãy thiết kế **Tờ A4 #1** theo kiểu lưới ô (grid):
- **Mặt 1:** Dải ngang trên cùng = **Khung Hằng số SI**; Cột trái = **Biot–Savart, Dây thẳng, Vòng tròn, Cung tròn, Solenoid, Toroid** + hình góc $\theta_1, \theta_2$ ($\alpha_1, \alpha_2$); Cột phải = **Từ thông, Gauss, Ampère, Lực Ampère, Lực Lorentz** + hình quỹ đạo tròn/xoắn ốc.
- **Mặt 2:** Cột trái = **Faraday–Lenz, Thanh trượt (song song / góc $2\alpha$ / gần dây dài), Khung quay AC, Tự cảm $L$** + hình thanh trượt; Cột phải = **Mạch $RL$ đóng/ngắt $K$, Bảng mốc $0, \tau_L, \infty$, Năng lượng $W_m, w_m$, Công suất** + đồ thị $i(t)$.
- Viết chữ cao $\approx 2.5\ \text{mm}$, đóng khung vuông các công thức hay dùng và đánh dấu sao đỏ (\*) bên cạnh 5 công thức bẫy dễ sai nhất!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Chuỗi 3 Quy tắc Chiều bất khả chiến bại: Tay PHẢI — Tay TRÁI — Lenz "Tăng chống, Giảm bù"',
              content: String.raw`[Gợi ý tư duy] Ghi đóng khung 3 dòng này ngay góc phải Mặt 1 để không bao giờ nhầm tay trong phòng thi:
1. **Bàn tay PHẢI = Tìm từ trường $\vec{B}$ (và dấu lưu số Ampère):** Ngón cái theo $I \Rightarrow 4$ ngón khum chỉ $\vec{B}$ (cho dây thẳng); $4$ ngón khum theo $I \Rightarrow$ ngón cái chỉ $\vec{B}$ (cho vòng tròn & chiều dương đường cong kín $(C)$).
2. **Bàn tay TRÁI = Tìm lực từ $\vec{F}$ (Ampère & Lorentz):** Hứng $\vec{B}$ đâm vào lòng bàn tay, cổ tay $\to$ ngón tay chỉ chiều $I$ (hoặc $\vec{v}$), ngón cái choãi $90^\circ$ chỉ $\vec{F}$. Riêng hạt âm ($q < 0$, electron): **lật ngược $180^\circ$ chiều ngón cái**!
3. **Định luật Lenz = "Tăng chống – Giảm bù":** Xác định chiều $\vec{B}$ ngoài $\to$ nếu $\Phi_m$ **tăng** vẽ $\vec{B}_c$ ngược chiều $\vec{B}$, nếu $\Phi_m$ **giảm** vẽ $\vec{B}_c$ cùng chiều $\vec{B}$ $\to$ nắm bàn tay phải theo $\vec{B}_c$ ra ngay chiều $I_c$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: '1. Tự suy lại trong 10 giây: Từ thông & Lực vuông góc gần dây thẳng dài (Ch.3–4)',
              formula: String.raw`\begin{aligned}
B(x) &= \frac{\mu_0 I}{2\pi x} \\
\Phi_m &= \int_{r_{\min}}^{r_{\max}} \frac{\mu_0 I}{2\pi x}\,b\,dx = \frac{\mu_0 I b}{2\pi}\ln\!\left(\frac{r_{\max}}{r_{\min}}\right) \\
|\mathcal{E}_c| &= \frac{d\Phi_m}{dt}\;\text{(rod moving parallel to wire at } v = \frac{db}{dt}\text{)} = \frac{\mu_0 I v}{2\pi}\ln\!\left(\frac{r_{\max}}{r_{\min}}\right) \\
F_{\perp} &= \int_{d}^{d+\ell} I_2\frac{\mu_0 I_1}{2\pi x}\,dx = \frac{\mu_0 I_1 I_2}{2\pi}\ln\!\left(\frac{d + \ell}{d}\right)
\end{aligned}`,
              condition: String.raw`Nhớ một tích phân gốc duy nhất $\int_{r_1}^{r_2}\frac{dx}{x} = \ln(r_2/r_1)$ là suy ra ngay cả 3 công thức kinh điển của Chương 3 và Chương 4 mà không cần học thuộc rời rạc!`,
            },
            {
              type: 'formula',
              title: '2. Kiểm tra thứ nguyên nhanh chống bấm nhầm mũ & đơn vị mạch RL',
              formula: String.raw`\begin{aligned}
[\tau_L] &= \frac{[L]}{[R]} = \frac{\text{V}\cdot\text{s/A}}{\text{V/A}} = \text{s} \implies \frac{t}{\tau_L} = \frac{R t}{L}\ \text{(dimensionless!)} \\
i(t) &= I\left(1 - e^{-t/\tau_L}\right) \implies |\mathcal{E}_{tc}| = L\frac{di}{dt} = L\left(\frac{\mathcal{E}}{R}\cdot\frac{R}{L}e^{-t/\tau_L}\right) = \mathcal{E}e^{-t/\tau_L} \\
W_m(t) &= \frac{1}{2} L i^2 = W_m^{\max}\left(1 - e^{-t/\tau_L}\right)^2 \quad \text{(closing } K\text{)}
\end{aligned}`,
              condition: String.raw`Nếu lỡ quên số mũ là $-Rt/L$ hay $-Lt/R$, chỉ cần nhớ $\tau_L = L/R$ có đơn vị giây nên số mũ không thứ nguyên bắt buộc là $-t/\tau_L = -Rt/L$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho dây dẫn uốn gồm nhiều tia thẳng + cung tròn $90^\circ, 120^\circ, 180^\circ$ và hỏi $\vec{B}$ tại tâm $O$`,
              method: String.raw`Bốc công thức chồng chất $\vec{B}_O = \sum \vec{B}_i$: tia đi qua $O \Rightarrow 0$; nửa dây vuông góc đầu mút $\Rightarrow \frac{\mu_0 I}{4\pi d}$; cung tròn $\Rightarrow \frac{\alpha^\circ}{360^\circ}\frac{\mu_0 I}{2R}$.`,
              note: String.raw`Gắn dấu $\odot / \otimes$ bằng bàn tay phải cho từng phần trước khi cộng/trừ.`,
            },
            {
              signal: String.raw`Đề cho 2 dây thẳng song song cách nhau $d$ và điểm $M$ cách 2 dây $r_1, r_2$ thỏa $r_1^2 + r_2^2 = d^2$`,
              method: String.raw`Nhận diện $\triangle I_1 M I_2$ vuông tại $M \implies \vec{B}_1 \perp \vec{B}_2 \implies B_M = \sqrt{B_1^2 + B_2^2}$ với $B_i = \frac{\mu_0 I_i}{2\pi r_i}$.`,
            },
            {
              signal: String.raw`Đề cho khung dây hình chữ nhật đặt đồng phẳng gần dây thẳng dài vô hạn mang dòng $I_1$`,
              method: String.raw`Nếu hỏi từ thông: $\Phi_m = \frac{\mu_0 I_1 b}{2\pi}\ln\frac{d+a}{d}$. Nếu hỏi lực từ tổng hợp: 2 cạnh vuông góc tự khử, lấy $F = |F_1 - F_3| = \frac{\mu_0 I_1 I_2 b}{2\pi}\left|\frac{1}{d} - \frac{1}{d+a}\right|$.`,
              note: String.raw`Luôn xác định đúng cạnh nào song song dây ($b$) và cạnh nào vuông góc dây ($a$).`,
            },
            {
              signal: String.raw`Đề cho hạt $e^-, p^+, \alpha$ có động năng $K$ ($\text{eV}, \text{MeV}$) hoặc gia tốc qua $U$ bay vào từ trường đều $\vec{B}$`,
              method: String.raw`Bốc ngay $R = \frac{\sqrt{2mK}}{|q|B}$ (với $K = |q|U$) và $T = \frac{2\pi m}{|q|B}$; nếu bay góc $\theta \neq 90^\circ$ dùng $R = \frac{mv\sin\theta}{|q|B}$ và bước xoắn $h = (v\cos\theta)T$.`,
              note: String.raw`Kiểm tra ngay hạt $\alpha$ có $q_\alpha = +2e$ và chu kỳ $T$ độc lập với bán kính $R$.`,
            },
            {
              signal: String.raw`Đề cho khung dây $N$ vòng đứng yên trong $B(t)$ hàm thời gian và hỏi $I_c(t)$ hoặc điện lượng $q$`,
              method: String.raw`Tính $I_c(t) = \frac{N S|\cos\alpha|}{R}\left|\frac{dB}{dt}\right|$; nếu hỏi tổng điện lượng dịch chuyển giữa $t_1, t_2$ dùng thẳng $q = \frac{N|\Delta\Phi_m|}{R}$.`,
            },
            {
              signal: String.raw`Đề cho thanh dẫn trượt đều trên 2 ray song song hoặc ray góc $2\alpha$ trong từ trường đều $\vec{B}$`,
              method: String.raw`Ray song song: $|\mathcal{E}_c| = B\ell v$, $I_c = \frac{B\ell v}{R}$, lực kéo $F = I_c\ell B$. Ray góc $2\alpha$: $|\mathcal{E}_c| = 2Bv^2 t\tan\alpha$, $I_c = \frac{Bv\sin\alpha}{R_0(1+\sin\alpha)}$ (hằng số!).`,
            },
            {
              signal: String.raw`Đề cho đồ thị $i(t)$ dạng đường gấp khúc từng đoạn qua cuộn dây $L$ và yêu cầu tính/vẽ $\mathcal{E}_{tc}(t)$`,
              method: String.raw`Tính độ dốc $a = \frac{\Delta i}{\Delta t}$ trên từng đoạn tuyến tính rồi nhân $-L$: $\mathcal{E}_{tc} = -La$ (hàm bậc thang hằng số trên từng đoạn).`,
              note: String.raw`Đổi khớp đơn vị trục ($i$ theo $\text{mA}$, $t$ theo $\text{ms}$ thì $\text{mA/ms} = \text{A/s}$!).`,
            },
            {
              signal: String.raw`Đề cho mạch $RL$ nối tiếp (nguồn $\mathcal{E}, R, L$) đóng hoặc ngắt khóa $K$, hỏi $i(t), |\mathcal{E}_{tc}(t)|, W_m(t)$ hay thời điểm đạt $p\%$`,
              method: String.raw`Tính ngay $\tau_L = L/R$ và $I = \mathcal{E}/R$. Đóng $K$: $i = I(1 - e^{-t/\tau_L})$, $t = -\tau_L\ln(1 - p/100)$; Ngắt $K$: $i = Ie^{-t/\tau_L}$; cả 2 trường hợp $|\mathcal{E}_{tc}| = \mathcal{E}e^{-t/\tau_L}$ và $W_m = \frac{1}{2}Li^2$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-a4-ex1',
            title: 'Bài test Tờ A4 #1 (Ch.3 tổng hợp) — Dây uốn tia thẳng–cung tròn & Quỹ đạo hạt proton',
            difficulty: 'medium',
            problem: String.raw`**Phần (a) — Chồng chất từ trường dây uốn:** Một dây dẫn mảnh mang dòng điện $I_1 = 10\ \text{A}$ nằm trong mặt phẳng trang giấy, gồm hai tia thẳng nửa vô hạn nằm trên cùng đường thẳng đi qua điểm $O$ và nối với một cung nửa vòng tròn ($180^\circ$) tâm $O$, bán kính $R = 5.0\ \text{cm}$ (dòng $I_1$ chạy qua cung tròn theo chiều ngược chiều kim đồng hồ). Tiếp xúc phía trên cung tròn (cách tâm $O$ một đoạn $d = 5.0\ \text{cm}$), đặt thêm một dây dẫn thẳng dài vô hạn đồng phẳng mang dòng điện $I_2 = 10\ \text{A}$ chạy theo phương ngang sang phải. Xác định độ lớn và chiều vectơ cảm ứng từ tổng hợp $\vec{B}_O$ tại tâm $O$.

**Phần (b) — Lực Lorentz & Quỹ đạo proton:** Một hạt proton ($q_p = +1.602 \times 10^{-19}\ \text{C}$, $m_p = 1.673 \times 10^{-27}\ \text{kg}$) được gia tốc từ trạng thái nghỉ qua hiệu điện thế $U = 4.0\ \text{kV}$ rồi bay vuông góc vào vùng từ trường đều $B = 0.20\ \text{T}$. Tính tốc độ $v$, bán kính quỹ đạo tròn $R_p$ và chu kỳ quay $T$ của proton.`,
            problemFigure: {
              src: '/figures/phy00002/c3-bent-wire-arc.svg',
              alt: 'Sơ đồ dây dẫn uốn gồm hai tia thẳng đi qua tâm O nối cung nửa vòng tròn bán kính R dùng để tách thành phần từ trường tại tâm O',
              title: String.raw`Cấu hình dây uốn tia thẳng – cung nửa vòng tròn tại tâm $O$ (Tự test Tờ A4 #1)`,
              caption: String.raw`Áp dụng quy trình tách đoạn trên Mặt 1 Tờ A4 #1 để xác định đóng góp của từng tia thẳng, cung tròn và dây thẳng dài vô hạn đặt song song phía trên tại điểm $O$.`,
            },
            thinkingSteps: [
              String.raw`Tra nhanh Mặt 1 (Dạng 3.1): Tách hệ thành $4$ phần: hai tia thẳng có đường kéo dài đi qua $O$ (cho $B = 0$), cung nửa vòng tròn $I_1$ bán kính $R = 0.05\ \text{m}$, và dây thẳng dài vô hạn $I_2$ cách $O$ đoạn $d = 0.05\ \text{m}$.`,
              String.raw`Dùng quy tắc bàn tay phải xác định chiều tại $O$: cung tròn ngược chiều kim đồng hồ $\implies \vec{B}_1$ hướng ra ($\odot$); dây $I_2$ nằm phía trên $O$ chạy sang phải $\implies$ ở vùng dưới dây (tại $O$), $\vec{B}_2$ hướng vào ($\otimes$). Vì $\vec{B}_1 \uparrow\downarrow \vec{B}_2$, lấy $B_O = |B_1 - B_2|$.`,
              String.raw`Tra nhanh Bảng 0 & Dạng 3.5 cho Phần (b): Tính động năng $K = q_p U$ (với $U = 4000\ \text{V}$), suy ra $v = \sqrt{2K/m_p}$, $R_p = m_p v / (q_p B)$ và $T = 2\pi m_p / (q_p B)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Phần (a) — Cảm ứng từ tổng hợp tại tâm $O$`,
                formula: String.raw`\begin{aligned}
B_{\text{rays}} &= 0 \qquad (\text{lines pass through } O) \\
B_1 &= \frac{180^\circ}{360^\circ}\frac{\mu_0 I_1}{2R} = \frac{\mu_0 I_1}{4R} = \frac{4\pi \times 10^{-7} \times 10}{4 \times 0.05} = 2\pi \times 10^{-5} \approx 6.283 \times 10^{-5}\ \text{T} \quad (\odot) \\
B_2 &= \frac{\mu_0 I_2}{2\pi d} = \frac{2 \times 10^{-7} \times 10}{0.05} = 4.000 \times 10^{-5}\ \text{T} \quad (\otimes) \\
B_O &= |B_1 - B_2| = (2\pi - 4) \times 10^{-5} \approx 2.283 \times 10^{-5}\ \text{T} \approx 22.8\ \mu\text{T}
\end{aligned}`,
                condition: String.raw`Do $B_1 > B_2$, vectơ cảm ứng từ tổng hợp $\vec{B}_O$ có độ lớn **$22.8\ \mu\text{T}$** và hướng vuông góc **đi ra khỏi mặt phẳng trang giấy ($\odot$)**.`,
              },
              {
                type: 'formula',
                title: '2. Phần (b) — Tốc độ, bán kính quỹ đạo và chu kỳ quay của proton',
                formula: String.raw`\begin{aligned}
K &= q_p U = (1.602 \times 10^{-19})(4.0 \times 10^3) = 6.408 \times 10^{-16}\ \text{J} \\
v &= \sqrt{\frac{2K}{m_p}} = \sqrt{\frac{2 \times 6.408 \times 10^{-16}}{1.673 \times 10^{-27}}} \approx 8.752 \times 10^5\ \text{m/s} \\
R_p &= \frac{m_p v}{q_p B} = \frac{\sqrt{2 m_p K}}{q_p B} = \frac{1.673 \times 10^{-27} \times 8.752 \times 10^5}{1.602 \times 10^{-19} \times 0.20} \approx 0.04570\ \text{m} \approx 4.57\ \text{cm} \\
T &= \frac{2\pi m_p}{q_p B} = \frac{2\pi \times 1.673 \times 10^{-27}}{1.602 \times 10^{-19} \times 0.20} \approx 3.281 \times 10^{-7}\ \text{s} \approx 0.328\ \mu\text{s}
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo: $T = \dfrac{2\pi R_p}{v} \approx \dfrac{2\pi \times 0.04570}{8.752 \times 10^5} \approx 3.281 \times 10^{-7}\ \text{s}$ — khớp tuyệt đối!`,
              },
            ],
            pitfalls: [
              String.raw`Cộng nhầm $B_1 + B_2$ thay vì trừ $|B_1 - B_2|$ do quên kiểm tra dây $I_2$ đặt **phía trên** điểm $O$ (chiều $\otimes$ ngược với $\odot$ của cung tròn).`,
              String.raw`Quên chia đôi công thức vòng tròn nguyên $\frac{\mu_0 I}{2R}$ cho cung nửa vòng tròn $180^\circ$ ($\frac{\mu_0 I}{4R}$).`,
              String.raw`Quên đổi $U = 4.0\ \text{kV} = 4000\ \text{V}$ sang Volt trước khi tính $K = q_p U$.`,
            ],
          },
          {
            id: 'phy00002-a4-ex2',
            title: 'Bài test Tờ A4 #1 (Ch.4 tổng hợp) — Thanh trượt trên 2 ray song song & Mạch quá độ RL',
            difficulty: 'medium',
            problem: String.raw`**Phần (a) — Thanh dẫn chuyển động:** Một thanh kim loại thẳng dài $\ell = 40\ \text{cm}$ trượt thẳng đều sang phải với tốc độ $v = 5.0\ \text{m/s}$ trên hai thanh ray song song nhẵn (điện trở ray không đáng kể) được nối kín bên trái bằng điện trở $R_1 = 2.0\ \Omega$. Toàn bộ khung đặt trong từ trường đều $B = 0.50\ \text{T}$ hướng vuông góc đi vào mặt phẳng hình vẽ ($\otimes$). Tính độ lớn suất điện động cảm ứng $|\mathcal{E}_c|$, cường độ dòng cảm ứng $I_c$, lực kéo ngang $F$ cần đặt lên thanh và xác định chiều dòng điện cảm ứng trong khung.

**Phần (b) — Mạch quá độ $RL$:** Một mạch $RL$ nối tiếp gồm nguồn suất điện động $\mathcal{E} = 24\ \text{V}$, điện trở $R = 6.0\ \Omega$ và cuộn dây thuần cảm $L = 30\ \text{mH}$. Tại thời điểm $t = 0$, người ta đóng khóa $K$.
(i) Tính hằng số thời gian $\tau_L$ và cường độ dòng điện ổn định cực đại $I$.
(ii) Tính cường độ dòng điện $i$, độ lớn suất điện động tự cảm $|\mathcal{E}_{tc}|$ và năng lượng từ trường $W_m$ tích trữ trong cuộn dây tại thời điểm $t = 5.0\ \text{ms}$.
(iii) Sau bao lâu kể từ lúc đóng khóa $K$ thì cường độ dòng điện đạt $75\%$ giá trị cực đại $I$?`,
            problemFigure: {
              src: '/figures/phy00002/c4-rl-circuit-transient.svg',
              alt: 'Sơ đồ mạch RL nối tiếp và đồ thị dòng điện quá độ theo thời gian dùng cho bài luyện tập Chương 4',
              title: String.raw`Sơ đồ mạch $RL$ nối tiếp & Đường đặc tuyến quá độ $i(t)$ (Tự test Tờ A4 #1)`,
              caption: String.raw`Tra cứu Mặt 2 Tờ A4 #1 để đối chiếu đồng thời bài toán thanh trượt (cột trái) và quá trình thiết lập dòng trong mạch $RL$ khi đóng khóa $K$ (cột phải).`,
            },
            thinkingSteps: [
              String.raw`Phần (a): Đổi $\ell = 0.40\ \text{m}$. Dùng bảng Mặt 2: $|\mathcal{E}_c| = B\ell v$, $I_c = |\mathcal{E}_c|/R_1$, lực kéo cân bằng lực từ cản $F = I_c\ell B$. Khi thanh trượt sang phải, diện tích khung tăng $\implies \Phi_m$ ($\otimes$) tăng $\implies$ áp dụng Lenz "Tăng chống".`,
              String.raw`Phần (b): Đổi $L = 30 \times 10^{-3}\ \text{H}$, tính ngay $\tau_L = L/R$ và $I = \mathcal{E}/R$. Nhận ra $t = 5.0\ \text{ms}$ đúng bằng $\tau_L$ ($t/\tau_L = 1$)!`,
              String.raw`Ở ý (iii), lập phương trình $I(1 - e^{-t_1/\tau_L}) = 0.75 I \implies e^{-t_1/\tau_L} = 0.25$, lấy $\ln$ hai vế tìm $t_1$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Phần (a) — Suất điện động, dòng cảm ứng và lực kéo thanh trượt',
                formula: String.raw`\begin{aligned}
|\mathcal{E}_c| &= B \ell v = 0.50 \times 0.40 \times 5.0 = 1.00\ \text{V} \\
I_c &= \frac{|\mathcal{E}_c|}{R_1} = \frac{1.00}{2.0} = 0.50\ \text{A} \\
F &= F_t = I_c \ell B = 0.50 \times 0.40 \times 0.50 = 0.10\ \text{N}
\end{aligned}`,
                condition: String.raw`**Chiều dòng $I_c$:** Diện tích tăng $\implies \Phi_m$ ($\otimes$) tăng $\implies \vec{B}_c$ hướng ra ($\odot$) $\implies$ dòng $I_c$ chạy **ngược chiều kim đồng hồ** quanh khung (đi từ dưới lên trên dọc theo thanh trượt). Kiểm tra công suất: $P_{\text{mech}} = F v = 0.50\ \text{W} = I_c^2 R_1$.`,
              },
              {
                type: 'formula',
                title: String.raw`2. Phần (b) — Các đại lượng quá độ của mạch $RL$ khi đóng khóa $K$`,
                formula: String.raw`\begin{aligned}
\text{(i)}\quad \tau_L &= \frac{L}{R} = \frac{30 \times 10^{-3}}{6.0} = 5.0 \times 10^{-3}\ \text{s} = 5.0\ \text{ms}, \qquad I = \frac{\mathcal{E}}{R} = \frac{24}{6.0} = 4.0\ \text{A} \\
\text{(ii)}\quad \frac{t}{\tau_L} &= \frac{5.0\ \text{ms}}{5.0\ \text{ms}} = 1 \implies i(\tau_L) = 4.0\left(1 - e^{-1}\right) \approx 2.528\ \text{A} \approx 2.53\ \text{A} \\
|\mathcal{E}_{tc}(\tau_L)| &= \mathcal{E}e^{-1} = 24 e^{-1} \approx 8.829\ \text{V} \approx 8.83\ \text{V} \\
W_m(\tau_L) &= \frac{1}{2} L i^2 = \frac{1}{2}(30 \times 10^{-3})(2.5285)^2 \approx 0.09590\ \text{J} \approx 95.9\ \text{mJ} \\
\text{(iii)}\quad 1 - e^{-t_1/\tau_L} &= 0.75 \implies e^{-t_1/\tau_L} = 0.25 \implies t_1 = -\tau_L\ln(0.25) = \tau_L\ln 4 \approx 6.93\ \text{ms}
\end{aligned}`,
                condition: String.raw`Kiểm tra bảo toàn điện áp tại $t = \tau_L$: $u_R + |\mathcal{E}_{tc}| = R i + |\mathcal{E}_{tc}| \approx 6.0(2.5285) + 8.829 = 15.171 + 8.829 = 24.00\ \text{V} = \mathcal{E}$!`,
              },
            ],
            pitfalls: [
              String.raw`Tính nhầm $W_m(\tau_L) = 0.632 W_m^{\max}$ thay vì $(0.632)^2 W_m^{\max} \approx 0.400 W_m^{\max}$ (với $W_m^{\max} = \frac{1}{2}(0.030)(4.0)^2 = 240\ \text{mJ}$, kiểm tra $0.3996 \times 240 \approx 95.9\ \text{mJ}$!).`,
              String.raw`Ở ý (iii), bấm nhầm $t_1 = -\tau_L\ln(0.75) \approx 1.44\ \text{ms}$ do quên lấy $1 - 0.75 = 0.25$.`,
              String.raw`Tính nhầm $|\mathcal{E}_{tc}| = \mathcal{E}(1 - e^{-t/\tau_L})$ (đây là điện áp $u_R$ trên điện trở, không phải suất điện động tự cảm!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Đã đóng khung đủ **Bảng 0 Hằng số SI** ở góc trên Mặt 1 ($\mu_0, e, m_e, m_p, m_\alpha, q_\alpha = +2e$, đổi $\text{eV}/\text{MeV}, \text{mH}, \mu\text{T}, \text{cm}^2$)?`,
          String.raw`Đã ghi rõ điều kiện dấu $(1 \pm \sin\alpha)$ cho tia nửa vô hạn và hệ số $\frac{\alpha^\circ}{360^\circ}$ cho cung tròn ở Mặt 1?`,
          String.raw`Đã ghi nổi bật phân biệt **Bàn tay PHẢI** (tìm $\vec{B}$, dấu lưu số) vs **Bàn tay TRÁI** (tìm lực $\vec{F}, \vec{F}_L$; đảo chiều cho $q < 0$)?`,
          String.raw`Đã ghi đủ hai công thức tích phân $\ln$ gần dây thẳng dài: từ thông $\Phi_m = \frac{\mu_0 I b}{2\pi}\ln\frac{d+a}{d}$ và lực vuông góc $F = \frac{\mu_0 I_1 I_2}{2\pi}\ln\frac{d+\ell}{d}$?`,
          String.raw`Đã ghi đầy đủ bộ công thức hạt điện ($R = \frac{\sqrt{2mK}}{|q|B}$, $T = \frac{2\pi m}{|q|B}$, bước xoắn $h = v\cos\theta\cdot T$) và lưu ý $T$ không phụ thuộc $v, R$?`,
          String.raw`Đã khoanh đỏ hệ số $N^2$ trong $L = \mu_0\frac{N^2 S}{\ell}$ và dấu trừ trong $\mathcal{E}_{tc} = -L\frac{di}{dt}$ ở Mặt 2?`,
          String.raw`Đã tách rõ 2 nhánh **Đóng $K$** ($1 - e^{-t/\tau_L}$) vs **Ngắt $K$** ($e^{-t/\tau_L}$) và công thức chung $|\mathcal{E}_{tc}| = \mathcal{E}e^{-t/\tau_L}$ của mạch $RL$?`,
          String.raw`Đã chép gọn 4 hình phác thảo mẫu (Biot–Savart, Lorentz, Thanh trượt, Đồ thị mạch $RL$) với kích thước dễ nhìn và mực không lem?`,
        ],
        flashcards: [
          {
            id: 'phy00002-a4-fc1',
            question: String.raw`Khi gặp bài hạt $\alpha$ có động năng $K = 2\ \text{MeV}$ bay vuông góc vào $\vec{B}$, hai lỗi đổi số/hằng số dễ mất trọn điểm nhất là gì?`,
            answer: String.raw`(1) Quên điện tích hạt $\alpha$ là **$q_\alpha = +2e \approx 3.204 \times 10^{-19}\ \text{C}$** (chép nhầm $1e$); (2) Đổi nhầm $1\ \text{MeV} = 1.6 \times 10^{-13}\ \text{J}$ thành $10^{-19}\ \text{J}$ của $\text{eV}$.`,
            tag: 'Hằng số & Đơn vị',
          },
          {
            id: 'phy00002-a4-fc2',
            question: String.raw`Trong công thức từ thông $\Phi_m = N B S\cos\alpha$, nếu đề cho $\vec{B}$ hợp với **mặt phẳng khung dây** một góc $30^\circ$ thì thay $\cos$ của góc nào?`,
            answer: String.raw`Góc $\alpha$ luôn là góc giữa $\vec{B}$ và **pháp vectơ $\vec{n}$**, nên $\alpha = 90^\circ - 30^\circ = 60^\circ \implies \Phi_m = N B S\cos 60^\circ = 0.5 N B S$.`,
            tag: 'Bẫy góc Ch.3',
          },
          {
            id: 'phy00002-a4-fc3',
            question: String.raw`Electron ($q < 0$) bay sang phải vào vùng từ trường đều $\vec{B}$ hướng vào ($\otimes$). Dùng bàn tay trái tìm chiều lực Lorentz như thế nào?`,
            answer: String.raw`Hứng $\vec{B}$ ($\otimes$) vào lòng bàn tay trái, ngón tay chỉ sang phải theo $\vec{v} \Rightarrow$ ngón cái hướng lên trên (cho hạt dương); vì electron mang điện **âm**, **đảo $180^\circ$** $\implies \vec{F}_L$ hướng **xuống dưới**!`,
            tag: 'Quy tắc chiều',
          },
          {
            id: 'phy00002-a4-fc4',
            question: String.raw`Đường cong kín $(C)$ định hướng ngược chiều kim đồng hồ bao quanh $I_1 = 4\ \text{A}$ ($\odot$), $I_2 = 6\ \text{A}$ ($\otimes$) và có $I_3 = 5\ \text{A}$ ($\odot$) nằm bên ngoài $(C)$. Lưu số $L$ mang dấu gì và bằng bao nhiêu?`,
            answer: String.raw`Gạch bỏ $I_3$ (ngoài $(C)$). Ngược kim đồng hồ $\Rightarrow \odot$ dương, $\otimes$ âm: $L = \mu_0(4 - 6) = -2\mu_0 = -8\pi \times 10^{-7}\ \text{T}\cdot\text{m}$ (đơn vị $\text{T}\cdot\text{m}$, không phải $\text{T}$!).`,
            tag: 'Lưu số Ampère',
          },
          {
            id: 'phy00002-a4-fc5',
            question: String.raw`Trên đồ thị $i(t)$ có trục tung đo bằng $\text{mA}$, trục hoành đo bằng $\text{ms}$, một đoạn dốc xuống có hệ số góc $-2.0$. Với $L = 5.0\ \text{mH}$, suất điện động tự cảm $\mathcal{E}_{tc}$ trên đoạn đó bằng bao nhiêu (cả dấu và đơn vị)?`,
            answer: String.raw`$\frac{di}{dt} = -2.0\ \text{mA/ms} = -2.0\ \text{A/s} \implies \mathcal{E}_{tc} = -L\frac{di}{dt} = -(5.0\ \text{mH})(-2.0\ \text{A/s}) = +10.0\ \text{mV}$ (mang dấu **dương** vì dòng giảm!).`,
            tag: 'Tự cảm Ch.4',
          },
          {
            id: 'phy00002-a4-fc6',
            question: String.raw`Trong mạch $RL$ đóng khóa $K$, tại $t = \tau_L = L/R$, tỉ lệ $i/I$, $|\mathcal{E}_{tc}|/\mathcal{E}$ và $W_m/W_m^{\max}$ lần lượt bằng bao nhiêu phần trăm?`,
            answer: String.raw`$i/I = 1 - e^{-1} \approx 63.2\%$; $|\mathcal{E}_{tc}|/\mathcal{E} = e^{-1} \approx 36.8\%$; còn $W_m/W_m^{\max} = (1 - e^{-1})^2 \approx 40.0\%$ (nhớ bình phương cho năng lượng!).`,
            tag: 'Mốc mạch RL',
          },
        ],
      },

      // =====================================================================
      // TOPIC 2 — TỜ A4 #2 (MẶT 3–4): CHƯƠNG 5 GIAO THOA & CHƯƠNG 6 NHIỄU XẠ
      // =====================================================================
      {
        id: 'PHY00002-a4-sheet2',
        title:
          'Tờ A4 #2 (Mặt 3–4): Quang học sóng — Chương 5 Giao thoa & Chương 6 Nhiễu xạ ánh sáng',
        summary:
          'Bản mẫu tối ưu để chép tay trực tiếp lên Tờ A4 #2 (Mặt 3: Chương 5 Giao thoa ánh sáng — Young, Bản mỏng 2 chế độ, Nêm không khí, Vân tròn Newton; Mặt 4: Chương 6 Nhiễu xạ Fraunhofer 1 khe, Cách tử vạch khuyết, Đới cầu Fresnel & Ảnh nhiễu xạ 2D) kèm 6 bẫy kinh điển và 2 bài luyện tổng hợp.',
        keywords: [
          'cheat sheet A4',
          'tờ A4 viết tay',
          'quang học sóng',
          'giao thoa hai khe Young',
          'bản mỏng đảo pha',
          'lớp chống phản xạ',
          'nêm không khí',
          'vân tròn Newton',
          'nhiễu xạ Fraunhofer một khe',
          'cách tử nhiễu xạ',
          'vạch khuyết',
          'đới cầu Fresnel',
          'điểm sáng Poisson',
          'ảnh nhiễu xạ 2D',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'tip',
            title: 'Hướng dẫn bố cục chép tay Tờ A4 #2 (Trang 3/4 & Trang 4/4 — Quang học sóng)',
            content: String.raw`Tương tự Tờ #1, hãy gấp dọc **Tờ A4 #2** thành 2 cột rõ ràng (**Mặt 3 = Chương 5 Giao thoa**, **Mặt 4 = Chương 6 Nhiễu xạ**) và đóng khung ngay góc trên Mặt 3 bộ quy đổi Quang học bắt buộc:
- **Đổi đơn vị bước sóng & kích thước khe:** $1\ \mu\text{m} = 10^{-6}\ \text{m}$, $1\ \text{nm} = 10^{-9}\ \text{m}$, $1\ \text{mm} = 10^{-3}\ \text{m}$ ($\implies 1\ \mu\text{m} = 1000\ \text{nm}$; $1\ \text{mm} = 10^3\ \mu\text{m}$).
- **Dải ánh sáng khả kiến:** Luôn đọc kỹ giới hạn trong đề bài — bộ slide bài giảng HCMUS dùng **$380$–$760\ \text{nm}$**, một số đề thi dùng **$400$–$750\ \text{nm}$** (chỉ nhận các bước sóng rơi đúng vào khoảng đề cho!).
- **Đồng nhất ký hiệu hai khe Young:** Trong bảng dưới dùng $a$ cho khoảng cách 2 khe và $x$ cho tọa độ vân trên màn; lưu ý trên slide bài giảng HCMUS ký hiệu khoảng cách 2 khe là $\ell$ và tọa độ là $y$ (công thức hoàn toàn như nhau!).`,
          },
          {
            type: 'table',
            title: 'MẶT 3 (TRANG 3/4) — Bảng Công thức Vàng Chương 5: Giao thoa ánh sáng',
            headers: [
              'Hệ giao thoa / Đại lượng',
              'Công thức cốt lõi (chép đóng khung)',
              'Điều kiện, quy ước bậc & lưu ý bẫy',
            ],
            rows: [
              [
                'Quang lộ, Hiệu pha & Cường độ sáng',
                String.raw`$L = n d$ ($L = \sum n_i d_i$); $\Delta\varphi = \dfrac{2\pi\Delta L}{\lambda}$; $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\Delta\varphi$. Khi $I_1 = I_2 = I_0$: $I = 4I_0\cos^2\!\left(\dfrac{\Delta\varphi}{2}\right)$`,
                String.raw`Sóng kết hợp cực đại: $\Delta L = k\lambda$; cực tiểu: $\Delta L = \left(k+\frac{1}{2}\right)\lambda$. Sóng **không kết hợp**: $\bar{I} = I_1 + I_2$. Luôn dùng $\lambda$ chân không!`,
              ],
              [
                'Hai khe Young (góc nhỏ & góc lớn)',
                String.raw`Khoảng vân: $i = \dfrac{\lambda D}{a}$. Sáng: $x_s = k i$; Tối: $x_t = \left(k + \dfrac{1}{2}\right)i$. Góc lớn: $a\sin\theta = k\lambda$ (sáng), $\left(k+\dfrac{1}{2}\right)\lambda$ (tối)`,
                String.raw`**Slide ghi $a \equiv \ell,\; x \equiv y$.** Vân tối bậc $m \ge 1$ cách tâm $\left(m - \frac{1}{2}\right)i$. Khoảng cách $N$ vân cùng loại liên tiếp $= (N - 1)i$! Nhúng chất lỏng $n$: $i' = i/n$.`,
              ],
              [
                String.raw`Bản mỏng che 1 khe Young & Trùng vân 2 $\lambda$`,
                String.raw`Dịch hệ vân: $\Delta x = \dfrac{(n - 1)e D}{a}$. Trùng vân: $k_1\lambda_1 = k_2\lambda_2 \implies \dfrac{k_1}{k_2} = \dfrac{\lambda_2}{\lambda_1}$`,
                String.raw`Bản mỏng $(n, e)$ làm tăng quang lộ $(n-1)e \implies$ toàn hệ vân dịch **về phía khe có đặt bản mỏng**. Trùng vân: rút phân số tối giản và kiểm tra $\sin\theta = \frac{k_1\lambda_1}{a} < 1$.`,
              ],
              [
                'Bản mỏng góc tới xiên (chiếu góc $i$)',
                String.raw`$\Delta L_{\text{geom}} = 2 n_2 t\cos r = 2 t\sqrt{n_2^2 - n_1^2\sin^2 i}$ (cộng/trừ $\frac{\lambda}{2}$ tùy số lần đảo pha!)`,
                String.raw`Khi chiếu vuông góc ($i = 0^\circ$): rút gọn thành $2 n_2 t$. Xem **Bảng đối chiếu 2 chế độ Bản mỏng** ngay bên dưới!`,
              ],
              [
                'Nêm không khí (chùm tia phản xạ)',
                String.raw`$\Delta L = 2 t + \dfrac{\lambda}{2}$; Vân tối: $t_k = k\dfrac{\lambda}{2}$; Vân sáng: $t_k = \left(k + \dfrac{1}{2}\right)\dfrac{\lambda}{2}$; Khoảng vân: $i = \dfrac{\lambda}{2\alpha}$`,
                String.raw`**Mép tiếp xúc ($t=0, k=0$) là vân TỐI!** Chêm dây **bán kính** $r \implies t_{\max} = d = 2r$. Có $N$ vân tối kể cả mép $\implies k_{\max} = N - 1$.`,
              ],
              [
                'Vân tròn Newton (không khí / chất lỏng / hạt bụi $d_0$)',
                String.raw`Không khí: $r_{t,k} = \sqrt{k R\lambda}$, $r_{s,k} = \sqrt{\left(k + \dfrac{1}{2}\right)R\lambda}$. Chất lỏng ($n < n_g$): $r_k' = \dfrac{r_k}{\sqrt{n}} \implies n = \left(\dfrac{D_k}{D_k'}\right)^2$. Có hạt bụi $d_0$: $R = \dfrac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda} = \dfrac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}$`,
                String.raw`**Tâm ($k=0$) là vân TỐI.** Vân tối bậc $m \Rightarrow k = m$; vân sáng bậc $m \Rightarrow k = m - 1$ (trong $k+\frac{1}{2}$). Chiết suất thủy tinh $n_g$ không xuất hiện khi khe là không khí!`,
              ],
            ],
          },
          {
            type: 'table',
            title: 'MẶT 3 — BẢNG ĐỐI CHIẾU 2 CHẾ ĐỘ BẢN MỎNG (Chiếu vuông góc — ĐÓNG KHUNG ĐỎ!)',
            headers: [
              'Tiêu chí đối chiếu',
              'Chế độ 1: 1 lần đảo pha ($n_1 < n_2 > n_3$ hoặc $n_1 > n_2 < n_3$)',
              'Chế độ 2: 2 lần đảo pha ($n_1 < n_2 < n_3$, hoặc 0 lần $n_1 > n_2 > n_3$)',
            ],
            rows: [
              [
                'Tình huống điển hình',
                String.raw`Bong bóng xà phòng ($1 < 1.33 > 1$); váng dầu trên nước ($1 < 1.45 > 1.33$); màng $\text{TiO}_2$ trên thủy tinh.`,
                String.raw`Lớp phủ chống phản xạ $\text{MgF}_2$ / polymer trên thủy tinh hoặc pin Mặt Trời ($1 < 1.38 < 1.52$).`,
              ],
              [
                String.raw`Hiệu quang lộ $\Delta L$`,
                String.raw`$\Delta L = 2 n_2 t \pm \dfrac{\lambda}{2}$ (lệch nửa bước sóng do $1$ lần đảo pha $\pi$)`,
                String.raw`$\Delta L = 2 n_2 t$ (hai lần đảo pha $\pi$ tự triệt tiêu)`,
              ],
              [
                '**Cực đại phản xạ** (sáng nhất)',
                String.raw`$2 n_2 t = \left(k + \dfrac{1}{2}\right)\lambda$ ($k = 0, 1, 2,\dots$) $\implies t_{\min} = \dfrac{\lambda}{4 n_2}$`,
                String.raw`$2 n_2 t = k\lambda$ ($k = 1, 2, 3,\dots$) $\implies t_{\min} = \dfrac{\lambda}{2 n_2}$`,
              ],
              [
                '**Cực tiểu phản xạ** (triệt tiêu / chống phản xạ)',
                String.raw`$2 n_2 t = k\lambda$ ($k = 1, 2, 3,\dots$) $\implies t_{\min} = \dfrac{\lambda}{2 n_2}$`,
                String.raw`$2 n_2 t = \left(k + \dfrac{1}{2}\right)\lambda$ ($k = 0, 1, 2,\dots$) $\implies t_{\min} = \dfrac{\lambda}{4 n_2}$`,
              ],
              [
                String.raw`Dải màu ánh sáng trắng ($380$–$760\ \text{nm}$)`,
                String.raw`Đỏ $640$–$760$, Cam $590$–$650$, Vàng $570$–$600$, Lục $500$–$575$ ($\text{nm}$)`,
                String.raw`Lam $450$–$510$, Chàm $430$–$460$, Tím $380$–$440$ ($\text{nm}$)`,
              ],
            ],
          },
          {
            type: 'bullets',
            title: 'MẶT 3 — Cách làm bài từng bước 5 Dạng Kinh điển Chương 5',
            items: [
              String.raw`**Dạng 5.1 — Hai khe Young (tính $\lambda, a, D$, đếm vân, cường độ):** (B1) Đổi tất cả về mét (hoặc giữ mẹo $i\ [\text{mm}] = \frac{\lambda\ [\mu\text{m}]\cdot D\ [\text{m}]}{a\ [\text{mm}]}$); (B2) Đếm vân trên màn rộng $L$ đối xứng: $k_{\max} = \lfloor L/(2i) \rfloor \Rightarrow N_s = 2k_{\max} + 1$; đếm trong góc lớn $-\theta_0 < \theta < \theta_0$: bắt buộc dùng $|k| < \frac{a\sin\theta_0}{\lambda}$; (B3) Biết $I/I_{\max} \Rightarrow \cos^2(\Delta\varphi/2) = I/I_{\max}$ (bấm $\arccos$ ở chế độ **RAD**!).`,
              String.raw`**Dạng 5.2 — Young 2 bước sóng trùng vân + Bản mỏng / Nhúng chất lỏng:** (B1) Trùng vân sáng: giải $\frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}$ tối giản lấy cặp nguyên dương nhỏ nhất $(k_1, k_2)$, tính $x = k_1 i_1$ và kiểm tra $\sin\theta = k_1\lambda_1/a < 1$; (B2) Đặt bản mỏng $(n, e)$ che 1 khe: hệ vân dịch đoạn $\Delta x = \frac{(n-1)eD}{a}$ về phía khe che (giải tìm $n$ hoặc $e$ từ số khoảng vân dịch $m = \Delta x / i = (n-1)e/\lambda$); (B3) Nhúng cả hệ vào chất lỏng chiết suất $n$: thay $\lambda \to \lambda/n \implies i' = i/n$.`,
              String.raw`**Dạng 5.3 — Giao thoa Bản mỏng 4 bước chuẩn xác tuyệt đối:** (B1) Viết hàng ngang 3 chiết suất $n_1 \mid n_2 \mid n_3$ và đánh dấu mũi tên tăng ($n_{\text{in}} < n_{\text{ref}} \Rightarrow$ **đảo pha $\pi$, $+\lambda/2$**); (B2) Đếm số lần đảo pha: **1 lần** $\Rightarrow \Delta L = 2n_2 t \pm \frac{\lambda}{2}$, **0 hoặc 2 lần** $\Rightarrow \Delta L = 2n_2 t$; (B3) Đặt $\Delta L = k\lambda$ (cực đại) hoặc $(k+\frac{1}{2})\lambda$ (cực tiểu) tùy đề hỏi sáng hay triệt tiêu; (B4) Nếu hỏi $t_{\min} > 0$: chọn $k$ nguyên nhỏ nhất để $t > 0$; nếu chiếu ánh sáng trắng: chặn bất phương trình $\lambda_{\min} \le \lambda(k) \le \lambda_{\max}$ để tìm mọi $k \in \mathbb{Z}$.`,
              String.raw`**Dạng 5.4 — Nêm không khí chêm sợi dây & đếm vân kể cả mép:** (B1) Kiểm tra đề cho **bán kính $r$** hay **đường kính $d$** của sợi dây chêm ($t_{\max} = d = 2r$!); (B2) Nhớ mép tiếp xúc là vân tối $k = 0$: nếu đếm số vân sáng trong $0 < t \le t_{\max}$, giải $(k + 0.5)\frac{\lambda}{2} \le t_{\max}$ và đếm từ $k = 0 \to k_{\max}$ ($N = k_{\max} + 1$); (B3) Nếu đề cho $N$ vân tối (kể cả mép) trên chiều dài $L$: có $N - 1$ khoảng vân $\implies i = L/(N - 1)$ và $\alpha = \frac{\lambda}{2i} = \frac{(N-1)\lambda}{2L}$.`,
              String.raw`**Dạng 5.5 — Vân tròn Newton & khử hạt bụi $d_0$:** (B1) Xác định vân tối thứ $m$ ($k = m$) hay vân sáng thứ $m$ ($k = m - 1$); (B2) Nếu có **hạt bụi dày $d_0$** ở tâm: viết $t_k = d_0 + \frac{r_k^2}{2R}$, lấy hiệu bình phương 2 vân để khử sạch $d_0$: $R = \frac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda}$, rồi thế ngược tính $d_0 = t_{k_1} - \frac{r_{k_1}^2}{2R}$; (B3) Nếu đổ chất lỏng ($n < n_g$): $r_k' = r_k/\sqrt{n} \implies n = (D_k/D_k')^2$.`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-1shift.svg',
            alt: 'Hình chép nhanh Mặt 3 về giao thoa bản mỏng chế độ 1 lần đảo pha khi n1 nhỏ hơn n2 và n2 lớn hơn n3',
            title: String.raw`Hình chép nhanh Mặt 3 (a) — Bản mỏng Chế độ 1: $1$ lần đảo pha ($n_1 < n_2 > n_3$)`,
            caption: String.raw`Phác thảo nhỏ cạnh Bảng bản mỏng trên Mặt 3 để nhìn rõ mặt trên đảo pha $\pi$, mặt dưới giữ pha $\implies \Delta L = 2n_2 t \pm \frac{\lambda}{2}$ (cả hai dấu đều cho cùng điều kiện cực đại $2n_2 t = (k + \frac{1}{2})\lambda$ và cực tiểu $2n_2 t = k\lambda$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-thin-film-2shifts.svg',
            alt: 'Hình chép nhanh Mặt 3 về giao thoa bản mỏng chế độ 2 lần đảo pha khi n1 nhỏ hơn n2 nhỏ hơn n3 cho lớp chống phản xạ',
            title: String.raw`Hình chép nhanh Mặt 3 (b) — Bản mỏng Chế độ 2: $2$ lần đảo pha ($n_1 < n_2 < n_3$)`,
            caption: String.raw`Phác thảo ngay kế bên Chế độ 1: bậc thang chiết suất tăng dần làm cả 2 mặt cùng đảo pha $\pi \implies \Delta L = 2n_2 t$, chống phản xạ tối thiểu $t_{\min} = \frac{\lambda}{4n_2}$.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c5-newton-rings.svg',
            alt: 'Hình chép nhanh Mặt 3 về hệ vân tròn Newton với thấu kính phẳng lồi tiếp xúc bản phẳng và các vòng tròn đồng tâm',
            title: String.raw`Hình chép nhanh Mặt 3 (c) — Cấu tạo & Hệ vân tròn đồng tâm Newton`,
            caption: String.raw`Phác thảo góc dưới Mặt 3 để nhớ tam giác vuông cho $r_k^2 \approx 2Rt_k$ và quy luật tâm tối ($k = 0$), các vòng ngoài sít dần ($r_k \propto \sqrt{k}$).`,
          },
          {
            type: 'table',
            title: 'MẶT 4 (TRANG 4/4) — Bảng Công thức Vàng Chương 6: Nhiễu xạ ánh sáng',
            headers: [
              'Hiện tượng / Dụng cụ',
              'Công thức cốt lõi (chép đóng khung)',
              'Điều kiện, quy tắc đếm & lưu ý bẫy',
            ],
            rows: [
              [
                'Fraunhofer 1 khe hẹp bề rộng $a$',
                String.raw`Cực tiểu: $a\sin\varphi = k\lambda$ ($k = \pm 1, \pm 2,\dots;\ k \neq 0$). Cực đại phụ: $a\sin\varphi = \left(k + \dfrac{1}{2}\right)\lambda$ ($|k| \ge 1$). Cường độ: $I(\varphi) = I_0\,\mathrm{sinc}^2(\beta) = I_0\left(\dfrac{\sin\beta}{\beta}\right)^2$, $\beta = \dfrac{\pi a\sin\varphi}{\lambda}$`,
                String.raw`**BẪY ĐỎ:** Ở $1$ khe, $a\sin\varphi = k\lambda$ là **CỰC TIỂU** (và bỏ $k = 0$ vì $k = 0$ là cực đại trung tâm!). Số cực tiểu $N_{\min} = 2k_{\max}$ (chẵn); số cực đại $N_{\max} = 2m_{\max} + 1$ (lẻ).`,
              ],
              [
                'Bề rộng cực đại trung tâm vs cực đại phụ (1 khe)',
                String.raw`Góc nhỏ: $\Delta y_0 = \dfrac{2\lambda D}{a}$, $\Delta y_k = \dfrac{\lambda D}{a} = \dfrac{\Delta y_0}{2}$. Góc lớn: $\Delta y_0 = 2 D\tan\varphi_1$ với $\sin\varphi_1 = \dfrac{\lambda}{a}$`,
                String.raw`Cực đại trung tâm rộng **GẤP ĐÔI** mỗi cực đại phụ! Khi $\lambda/a \ge 0.1$ (góc $\varphi_1 > 6^\circ$), dùng chính xác $y = D\tan\varphi$, KHÔNG thay $\tan\varphi \approx \sin\varphi$!`,
              ],
              [
                'Cách tử nhiễu xạ chu kỳ $d$',
                String.raw`$d = \dfrac{1}{N} = \dfrac{L}{N_{\text{tot}}}$; Cực đại chính: $d\sin\varphi = k\lambda$ ($k = 0, \pm 1, \pm 2,\dots$); $k_{\max} = \left\lfloor \dfrac{d}{\lambda} \right\rfloor$; $N_{\max} = 2 k_{\max} + 1$`,
                String.raw`Nếu $d/\lambda$ là **số nguyên** $M$ thì bỏ $|\sin\varphi| = 1$ ($\varphi = \pm 90^\circ$) $\implies k_{\max} = M - 1$! Bước sóng lớn nhất ở bậc 1: $\lambda_{\max} < d$.`,
              ],
              [
                'Vạch khuyết (Missing orders) ở cách tử',
                String.raw`Cách tử ($d\sin\varphi = k\lambda$) trùng cực tiểu khe đơn ($a\sin\varphi = m\lambda$) $\implies k = m\dfrac{d}{a}$ ($m = \pm 1, \pm 2,\dots$)`,
                String.raw`Nếu tỉ số $d/a$ là số nguyên (vd $d/a = 2$ hoặc $3$), các bậc $k = \pm\frac{d}{a}, \pm 2\frac{d}{a},\dots$ bị **khuyết** (biến mất khỏi phổ)!`,
              ],
              [
                'Nhiễu xạ Fresnel đới cầu (Lỗ tròn & Đĩa chắn)',
                String.raw`Nguồn điểm: $r_k = \sqrt{\dfrac{ab}{a + b}k\lambda} \iff k = \dfrac{r^2}{\lambda}\left(\dfrac{1}{a} + \dfrac{1}{b}\right)$. Chùm song song ($a \to \infty$): $r_k = \sqrt{k b\lambda}$`,
                String.raw`**$k$ lẻ $\implies$ tâm SÁNG** ($k = 1 \Rightarrow I_1 = 4 I_\infty$); **$k$ chẵn $\implies$ tâm TỐI** ($I \approx 0$). Đĩa chắn che $m$ đới đầu: tâm **luôn sáng** (điểm sáng Poisson, $I' \approx I_\infty$).`,
              ],
              [
                '3 ảnh nhiễu xạ Fraunhofer 2D kinh điển',
                String.raw`Lỗ tròn $\to$ Đĩa Airy + vòng đồng tâm; Lỗ vuông $\to$ Hình chữ thập $\perp$; Khe hẹp $\to$ Dải vân $\perp$ trục khe`,
                String.raw`**Quy luật nghịch đảo kích thước:** lỗ/khe càng hẹp theo phương nào thì ảnh nhiễu xạ **bung càng rộng** theo phương đó!`,
              ],
            ],
          },
          {
            type: 'bullets',
            title: 'MẶT 4 — Cách làm bài từng bước 5 Dạng Kinh điển Chương 6',
            items: [
              String.raw`**Dạng 6.1 — Fraunhofer 1 khe góc nhỏ & góc lớn:** (B1) Tính ngay tỉ số $\sin\varphi_1 = \lambda/a$: nếu $\lambda/a \ll 1$ dùng góc nhỏ $y_{\min,k} = k\frac{\lambda D}{a}$, $\Delta y_0 = \frac{2\lambda D}{a}$, $\Delta y_k = \frac{\lambda D}{a}$; (B2) Nếu $\lambda/a$ lớn (vd $\ge 0.1$): bắt buộc tính góc $\varphi_k = \arcsin(k\lambda/a)$ trước rồi mới tính tọa độ trên màn $y_k = D\tan\varphi_k$ và bề rộng $\Delta y_0 = 2D\tan\varphi_1$!`,
              String.raw`**Dạng 6.2 — Đếm số cực tiểu / cực đại trên màn & 2 bước sóng 1 khe:** (B1) Trên toàn màn ($|\varphi| < 90^\circ$) hoặc góc $|\varphi| < \varphi_0$: cực tiểu lấy $|k| < \frac{a\sin\varphi_0}{\lambda}$ ($k \neq 0$) $\Rightarrow N_{\min} = 2k_{\max}$ (luôn chẵn); cực đại phụ lấy $|m| + 0.5 < \frac{a\sin\varphi_0}{\lambda}$ $\Rightarrow N_{\max} = 2m_{\max} + 1$ (luôn lẻ); (B2) Trùng vân tối 2 bước sóng qua 1 khe: giải $k_1\lambda_1 = k_2\lambda_2 \Rightarrow \frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1}$ tối giản rồi tính $y = k_1\frac{\lambda_1 D}{a}$.`,
              String.raw`**Dạng 6.3 — Cách tử nhiễu xạ & kiểm tra vạch khuyết:** (B1) Đổi ngay mật độ khe sang chu kỳ $d$ bằng mét (chú ý $n$ khe/cm $\Rightarrow d = \frac{10^{-2}}{n}\ \text{m}$, $n$ khe/mm $\Rightarrow d = \frac{10^{-3}}{n}\ \text{m}$); (B2) Tìm góc bậc $k$: $\sin\varphi = k\lambda/d$; đếm cực đại chính: $|k| < d/\lambda$ (nếu chia hết đúng số nguyên $M$ thì hạ xuống $k_{\max} = M - 1$!), tổng lý thuyết $2k_{\max} + 1$; (B3) Nếu đề cho thêm bề rộng khe $a$: tính $d/a$, loại bỏ các bậc $k = m(d/a)$ bị khuyết trong $[-k_{\max}, k_{\max}]$.`,
              String.raw`**Dạng 6.4 — Đới cầu Fresnel qua lỗ tròn & đĩa tròn chắn sáng:** (B1) Kiểm tra kỹ đề cho **bán kính $r$** hay **đường kính $2r$**, nguồn điểm ($a, b$ hữu hạn) hay chùm song song ($a \to \infty$); (B2) Tính $k = \frac{r^2}{\lambda}(\frac{1}{a} + \frac{1}{b})$ hoặc $k = \frac{r^2}{b\lambda}$: $k$ lẻ $\to$ tâm sáng, $k$ chẵn $\to$ tâm tối; (B3) Mở rộng lỗ qua 2 cực đại liên tiếp: hiệu số đới $\Delta k = 2$ (không phải $1$!) $\Rightarrow r_2^2 - r_1^2 = 2\lambda\frac{ab}{a+b}$; thay bằng đĩa chắn $m$ đới: tâm luôn sáng $I' \approx I_\infty$.`,
              String.raw`**Dạng 6.5 — Phác thảo ảnh nhiễu xạ 2D lỗ tròn / lỗ vuông / khe hẹp:** (B1) Xác định trục hẹp nhất của khẩu độ; (B2) Vẽ vùng sáng trung tâm lớn nhất, sau đó vẽ dải vân (đối với khe hẹp) trải dài **vuông góc** với chiều dài khe, hoặc 2 dải vuông góc tạo **hình chữ thập** (lỗ vuông), hoặc **đĩa Airy + các vòng tròn đồng tâm** yếu dần (lỗ tròn).`,
            ],
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
            alt: 'Hình chép nhanh Mặt 4 về nhiễu xạ Fraunhofer qua một khe hẹp và đồ thị cường độ sinc bình',
            title: String.raw`Hình chép nhanh Mặt 4 (a) — Nhiễu xạ Fraunhofer 1 khe & Đồ thị cường độ $I(\varphi)$`,
            caption: String.raw`Phác thảo góc trái Mặt 4 để nhìn ngay cực đại trung tâm rộng gấp đôi cực đại phụ ($2\lambda D/a$ so với $\lambda D/a$) và cực tiểu $k = \pm 1, \pm 2$ (bỏ $k = 0$).`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-fresnel-zones.svg',
            alt: 'Hình chép nhanh Mặt 4 về đới cầu Fresnel từ nguồn điểm qua lỗ tròn bán kính r tới điểm quan sát P',
            title: String.raw`Hình chép nhanh Mặt 4 (b) — Đới cầu Fresnel & Phép cộng biên độ đan dấu`,
            caption: String.raw`Phác thảo góc phải Mặt 4: nhớ rõ hai khoảng cách $a$ (nguồn $\to$ lỗ) và $b$ (lỗ $\to$ màn) cùng quy luật $k$ lẻ sáng, $k$ chẵn tối.`,
          },
          {
            type: 'figure',
            src: '/figures/phy00002/c6-aperture-patterns.svg',
            alt: 'Hình chép nhanh Mặt 4 phác thảo ba ảnh nhiễu xạ Fraunhofer hai chiều của lỗ tròn, lỗ vuông và khe hẹp',
            title: String.raw`Hình chép nhanh Mặt 4 (c) — 3 Ảnh nhiễu xạ 2D kinh điển (Lỗ tròn / Lỗ vuông / Khe hẹp)`,
            caption: String.raw`Vẽ nhanh 3 ô vuông nhỏ ở đáy Mặt 4 để giải trọn điểm câu vẽ định tính ảnh nhiễu xạ 2D trong đề thi cuối kỳ!`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] 6 Bẫy kinh điển Quang học sóng (Ch.5–6) — Khoanh ĐỎ trên Tờ A4 #2!',
              content: String.raw`[Gợi ý tư duy] Hầu hết sinh viên mất điểm ở Chương 5–6 không phải vì không biết công thức mà vì dính đúng 6 cái bẫy sau — hãy ghi đóng khung đỏ ở mép dưới Tờ A4 #2:
1. **Bẫy số khoảng vân ($N - 1$):** Khoảng cách giữa $N$ vân sáng (hoặc tối) liên tiếp là **$(N - 1)i$**, KHÔNG phải $Ni$! Tương tự, nêm không khí có $N$ vân tối **kể cả mép** ($k = 0$) thì $k_{\max} = N - 1$.
2. **Bẫy quên nhân $2$ bề dày bản mỏng ($2n_2 t$):** Tia sáng đi **xuống** qua bản dày $t$ rồi phản xạ đi **lên** thêm $t$, nên hiệu quang lộ hình học luôn có hệ số **$2$** ($2n_2 t$, không phải $n_2 t$!).
3. **Bẫy nhầm số lần đảo pha bản mỏng:** Tuyệt đối không học vẹt "$t_{\min} = \lambda/(4n)$ là chống phản xạ"! Luôn kiểm tra bậc thang $n_1 \mid n_2 \mid n_3$: $1$ lần đảo pha ($n_1 < n_2 > n_3$) thì $\frac{\lambda}{4n_2}$ là **cực đại sáng**, còn $2$ lần đảo pha ($n_1 < n_2 < n_3$) thì $\frac{\lambda}{4n_2}$ mới là **cực tiểu chống phản xạ**.
4. **Bẫy quên bỏ $k = 0$ ở cực tiểu 1 khe:** Công thức $a\sin\varphi = k\lambda$ của 1 khe chỉ lấy $k = \pm 1, \pm 2,\dots$ ($k \neq 0$, vì $k = 0$ là **cực đại trung tâm**!), nên tổng số cực tiểu luôn **chẵn** ($2k_{\max}$), còn tổng số cực đại luôn **lẻ** ($2m_{\max} + 1$).
5. **Bẫy góc lớn quên $\tan\varphi \neq \sin\varphi$:** Khi khe hẹp $a$ cỡ vài lần $\lambda$ (hoặc đếm vân ở góc $\pm 30^\circ, \pm 45^\circ$), $\sin\varphi$ tính từ $a\sin\varphi = k\lambda$ nhưng vị trí trên màn là **$y = D\tan\varphi$** (KHÔNG bằng $D\sin\varphi$!).
6. **Bẫy nhầm chiều bung nhiễu xạ 2D:** Khe hẹp đặt **thẳng đứng** (hẹp theo phương ngang) thì dải vân nhiễu xạ bung **nằm ngang** (vuông góc với trục khe)!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Mẹo trình bày Tờ A4 #2 để tra ngay bảng đảo pha & phân biệt 3 công thức sin',
              content: String.raw`[Gợi ý tư duy] Điểm "đắt giá" nhất trên **Tờ A4 #2** là đặt **cạnh nhau** 3 phương trình có dạng giống hệt nhau nhưng ý nghĩa trái ngược:
- **2 khe Young:** $a\sin\theta = k\lambda \longrightarrow$ **CỰC ĐẠI** ($k = 0, \pm 1, \pm 2,\dots$)
- **Cách tử nhiễu xạ:** $d\sin\varphi = k\lambda \longrightarrow$ **CỰC ĐẠI CHÍNH** ($k = 0, \pm 1, \pm 2,\dots$)
- **1 khe hẹp (Fraunhofer):** $a\sin\varphi = k\lambda \longrightarrow$ **CỰC TIỂU** ($k = \pm 1, \pm 2,\dots;\; k \neq 0$)

Chỉ cần đóng khung 3 dòng này ngay đầu Mặt 4 là triệt tiêu $100\%$ nguy cơ râu ông nọ cắm cằm bà kia giữa phòng thi!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: String.raw`1. Tự suy lại trong 10 giây: Vân tròn Newton có hạt bụi $d_0$ ở tâm`,
              formula: String.raw`\begin{aligned}
t_k &= d_0 + \frac{r_k^2}{2R} = k\frac{\lambda}{2} \quad (\text{dark ring } k) \\
\implies r_k^2 &= k R \lambda - 2 R d_0 \\
\implies r_{k_2}^2 - r_{k_1}^2 &= (k_2 - k_1) R \lambda \implies R = \frac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda} = \frac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}
\end{aligned}`,
              condition: String.raw`Hiệu bình phương bán kính (hoặc đường kính) khử hoàn toàn độ dày hạt bụi $d_0$ (đồng thời đúng cho cả hai vân sáng thứ $k_1, k_2$ vì hằng số $\frac{1}{2}R\lambda$ cũng tự triệt tiêu!).`,
            },
            {
              type: 'formula',
              title: '2. Điều kiện vạch khuyết ở cách tử & giới hạn đếm nghiêm ngặt',
              formula: String.raw`\begin{aligned}
\text{Grating principal max:}\quad d\sin\varphi &= k\lambda \quad (k \in \mathbb{Z}) \\
\text{Single-slit diffraction min:}\quad a\sin\varphi &= m\lambda \quad (m \in \mathbb{Z}\setminus\{0\}) \\
\text{Missing order } (\text{divide}):\quad \frac{k}{m} &= \frac{d}{a} \implies k = m\frac{d}{a} \\
\text{Screen limit } (|\sin\varphi| < 1):\quad |k| &< \frac{d}{\lambda} \implies k_{\max} = \left\lceil \frac{d}{\lambda} \right\rceil - 1
\end{aligned}`,
              condition: String.raw`Công thức $k_{\max} = \lceil d/\lambda \rceil - 1$ tự động xử lý đúng cả trường hợp $d/\lambda$ lẻ (vd $2.63 \to 3 - 1 = 2$) lẫn trường hợp chia hết đúng số nguyên (vd $5.00 \to 5 - 1 = 4$, loại góc $\pm 90^\circ$!).`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề Young cho "khoảng cách giữa $N$ vân sáng liên tiếp là $L$" hoặc "dịch màn đoạn $\Delta D$ làm vân bậc $k$ dịch $\Delta x$"`,
              method: String.raw`Lập tức dùng $L = (N - 1)i$ để tìm $i$; hoặc $\Delta x = k\frac{\lambda\,\Delta D}{a}$ để rút $\lambda$ mà không cần biết $D$ ban đầu.`,
            },
            {
              signal: String.raw`Đề Young đặt thêm bản thủy tinh dày $e$, chiết suất $n$ trước một khe (hoặc nhúng cả hệ vào nước chiết suất $n$)`,
              method: String.raw`Bản mỏng che khe: hệ vân dịch đoạn $\Delta x = \frac{(n-1)eD}{a} = \frac{(n-1)e}{\lambda}\,i$ về phía khe có bản mỏng. Nhúng chất lỏng: $i' = i/n$.`,
            },
            {
              signal: String.raw`Đề cho lớp màng mỏng $n_2$ phủ lên đế $n_3$ (hoặc nổi trong không khí), hỏi bề dày tối thiểu $t_{\min}$ để phản xạ mạnh / chống phản xạ`,
              method: String.raw`Xếp $n_1 \mid n_2 \mid n_3$, đếm số lần đảo pha ($1$ lần $\Rightarrow \Delta L = 2n_2 t \pm \frac{\lambda}{2}$; $2$ lần $\Rightarrow \Delta L = 2n_2 t$), rồi thế điều kiện cực đại/cực tiểu chọn $k$ nhỏ nhất sao cho $t > 0$.`,
              note: String.raw`Nếu chiếu ánh sáng trắng: rút $\lambda(k)$ và chặn $\lambda_{\min} \le \lambda(k) \le \lambda_{\max}$ để liệt kê đủ mọi $k \in \mathbb{Z}$.`,
            },
            {
              signal: String.raw`Đề nêm không khí chêm sợi dây bán kính $r$ (hoặc đường kính $d$) và hỏi tổng số vân sáng/tối hoặc góc nêm $\alpha$`,
              method: String.raw`Ghi ngay $t_{\max} = d = 2r$; vân tối $t_k = k\frac{\lambda}{2}$ ($k = 0$ tại mép!), vân sáng $t_k = (k + 0.5)\frac{\lambda}{2}$; góc nêm $\alpha = \frac{\lambda}{2i}$.`,
            },
            {
              signal: String.raw`Đề vân tròn Newton cho 2 đường kính vân tối $D_{k_1}, D_{k_2}$ (có thể do hạt bụi) hoặc đổ chất lỏng làm đổi đường kính $D_k \to D_k'$`,
              method: String.raw`Có hạt bụi / cho 2 vân: $R = \frac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}$. Đổ chất lỏng ($n < n_g$): $n = (D_k / D_k')^2$.`,
            },
            {
              signal: String.raw`Đề Fraunhofer 1 khe cho $a$ nhỏ cỡ vài $\mu\text{m}$ (hoặc hỏi góc lớn $\varphi$), yêu cầu tính bề rộng cực đại trung tâm hoặc đếm vân`,
              method: String.raw`Tính $\sin\varphi_1 = \lambda/a$: nếu góc lớn dùng $\Delta y_0 = 2D\tan\varphi_1$ (không dùng $2\lambda D/a$!). Đếm cực tiểu: $N_{\min} = 2k_{\max}$ ($|k| < a/\lambda$); cực đại: $N_{\max} = 2m_{\max} + 1$ ($|m|+0.5 < a/\lambda$).`,
            },
            {
              signal: String.raw`Đề cách tử cho mật độ $N$ khe/mm (hoặc khe/cm), hỏi số vạch cực đại chính và có cho thêm bề rộng khe $a$`,
              method: String.raw`Đổi $d = 1/N$ về mét, tìm $|k| < d/\lambda$ (nghiêm ngặt, bỏ $d/\lambda$ nếu nguyên!) $\Rightarrow 2k_{\max} + 1$ vạch lý thuyết; kiểm tra vạch khuyết $k = m(d/a)$ rồi trừ đi các bậc bị khuyết.`,
            },
            {
              signal: String.raw`Đề đới cầu Fresnel cho lỗ tròn đường kính $d$ đặt giữa nguồn điểm và màn (cách $a, b$) hoặc chùm song song, hỏi tâm sáng/tối hay đĩa chắn`,
              method: String.raw`Chia đôi đường kính lấy $r = d/2$, tính $k = \frac{r^2}{\lambda}(\frac{1}{a} + \frac{1}{b})$ (song song: $\frac{r^2}{b\lambda}$): $k$ lẻ $\to$ tâm sáng, $k$ chẵn $\to$ tâm tối; hai cực đại liên tiếp $\Rightarrow \Delta k = 2$; đĩa chắn $\Rightarrow$ tâm luôn sáng ($I' \approx I_\infty$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'phy00002-a4-ex3',
            title: 'Bài test Tờ A4 #2 (Ch.5 tổng hợp) — Bản mỏng 2 chế độ & Vân tròn Newton có hạt bụi và chất lỏng',
            difficulty: 'medium',
            problem: String.raw`**Phần (a) — Đối chiếu 2 chế độ Bản mỏng:** Một lớp màng mỏng trong suốt chiết suất $n_2 = 1.40$ được chiếu thẳng góc bằng ánh sáng đơn sắc có bước sóng $\lambda = 560\ \text{nm}$ trong không khí ($n_1 = 1.00$). Tính bề dày nhỏ nhất $t_{\min} > 0$ của màng để **triệt tiêu tia phản xạ (cực tiểu phản xạ)** trong hai trường hợp:
(i) Lớp màng căng tự do trong không khí ($n_3 = 1.00$).
(ii) Lớp màng phủ lên mặt bản thủy tinh chiết suất $n_3 = 1.52$ làm lớp chống phản xạ.

**Phần (b) — Vân tròn Newton có hạt bụi $d_0$ & đổ chất lỏng:** Trong thí nghiệm vân tròn Newton chiếu thẳng góc ánh sáng $\lambda = 600\ \text{nm}$ trong không khí, do có một hạt bụi nhỏ dày $d_0 < \lambda/2$ nằm tại tâm tiếp xúc nên người ta đo được bán kính vân tối thứ $4$ ($k_1 = 4$) là $r_4 = 2.00\ \text{mm}$ và bán kính vân tối thứ $14$ ($k_2 = 14$) là $r_{14} = 4.00\ \text{mm}$.
(i) Tính bán kính cong $R$ của thấu kính phẳng–lồi và bề dày $d_0$ của hạt bụi.
(ii) Sau khi lau sạch hoàn toàn hạt bụi ($d_0 = 0$) và đổ đầy nước chiết suất $n = 1.33$ ($n < n_{\text{glass}}$) vào khe giữa thấu kính và bản phẳng, tính đường kính $D_4'$ của vân tối bậc $4$.`,
            problemFigure: {
              src: '/figures/phy00002/c5-newton-rings.svg',
              alt: 'Sơ đồ hệ vân tròn Newton với mặt cắt thấu kính phẳng lồi trên bản phẳng và các vòng tròn giao thoa đồng tâm',
              title: String.raw`Cấu hình giao thoa vân tròn Newton (Tự test Tờ A4 #2 — Ch.5)`,
              caption: String.raw`Tra cứu Bảng bản mỏng 2 chế độ và công thức vân tròn Newton trên Mặt 3 Tờ A4 #2 để giải hai câu hỏi độc lập của bài toán.`,
            },
            thinkingSteps: [
              String.raw`Phần (a): Áp dụng đúng 4 bước Bản mỏng trên Mặt 3. Ở (i): $1.00 < 1.40 > 1.00 \implies$ Chế độ 1 (1 lần đảo pha, $\Delta L = 2n_2 t - \lambda/2$), cực tiểu là $2n_2 t = k\lambda$ với $k = 1$. Ở (ii): $1.00 < 1.40 < 1.52 \implies$ Chế độ 2 (2 lần đảo pha, $\Delta L = 2n_2 t$), cực tiểu là $2n_2 t = (k + 0.5)\lambda$ với $k = 0$.`,
              String.raw`Phần (b-i): Dùng công thức khử hạt bụi $R = \frac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda}$ (đổi $r$ sang $\text{m}$, $\lambda$ sang $\text{m}$), sau đó thay vào $d_0 = k_1\frac{\lambda}{2} - \frac{r_{k_1}^2}{2R}$ và kiểm tra chéo với $k_2 = 14$.`,
              String.raw`Phần (b-ii): Khi $d_0 = 0$ và đổ nước $n = 1.33$, dùng $r_4' = \sqrt{\frac{4 R\lambda}{n}}$ rồi nhân $2$ để ra **đường kính** $D_4'$!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Phần (a) — Bề dày tối thiểu triệt tiêu phản xạ ở hai chế độ',
                formula: String.raw`\begin{aligned}
\text{(i) Air } (1.00 < 1.40 > 1.00,\text{ 1 shift}):\quad \Delta L &= 2 n_2 t - \frac{\lambda}{2} = \left(k - \frac{1}{2}\right)\lambda \iff 2 n_2 t = k\lambda \quad (k = 1, 2,\dots) \\
\implies t_{\min,1} &= \frac{\lambda}{2 n_2} = \frac{560}{2 \times 1.40} = 200\ \text{nm} \\
\text{(ii) Glass } (1.00 < 1.40 < 1.52,\text{ 2 shifts}):\quad \Delta L &= 2 n_2 t = \left(k + \frac{1}{2}\right)\lambda \quad (k = 0, 1, 2,\dots) \\
\implies t_{\min,2} &= \frac{\lambda}{4 n_2} = \frac{560}{4 \times 1.40} = 100\ \text{nm}
\end{aligned}`,
                condition: String.raw`Cùng một yêu cầu *triệt tiêu phản xạ*, chỉ cần đổi môi trường nền từ không khí sang thủy tinh là $t_{\min}$ giảm đúng một nửa (từ $200\ \text{nm}$ xuống $100\ \text{nm}$)!`,
              },
              {
                type: 'formula',
                title: String.raw`2. Phần (b) — Bán kính cong $R$, bề dày hạt bụi $d_0$ và đường kính $D_4'$ trong nước`,
                formula: String.raw`\begin{aligned}
\text{(i)}\quad R &= \frac{r_{14}^2 - r_4^2}{(14 - 4)\lambda} = \frac{(4.00^2 - 2.00^2) \times 10^{-6}}{10 \times 600 \times 10^{-9}} = \frac{12 \times 10^{-6}}{6.0 \times 10^{-6}} = 2.00\ \text{m} \\
t_4 &= d_0 + \frac{r_4^2}{2R} = 4\frac{\lambda}{2} \implies d_0 = 2\lambda - \frac{r_4^2}{2R} = 1.20\ \mu\text{m} - \frac{4.00 \times 10^{-6}}{2 \times 2.00} = 0.20\ \mu\text{m} \\
\text{(ii)}\quad r_4' &= \sqrt{\frac{4 R \lambda}{n}} = \sqrt{\frac{4 \times 2.00 \times 600 \times 10^{-9}}{1.33}} \approx 1.900 \times 10^{-3}\ \text{m} = 1.900\ \text{mm} \\
\implies D_4' &= 2 r_4' \approx 3.80\ \text{mm}
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo $d_0$ với vân $k_2 = 14$: $7\lambda - \frac{r_{14}^2}{2R} = 4.20\ \mu\text{m} - \frac{16\times 10^{-6}}{4.00} = 0.20\ \mu\text{m}$ — khớp tuyệt đối! (Và $d_0 = 0.20\ \mu\text{m} < \lambda/2 = 0.30\ \mu\text{m}$ nên vân tối $k = 1$ vẫn tồn tại đúng thứ tự.)`,
              },
            ],
            pitfalls: [
              String.raw`Áp dụng nhầm $t_{\min} = \frac{\lambda}{4n_2} = 100\ \text{nm}$ cho cả câu (a-i) khi màng căng trong không khí ($1$ lần đảo pha).`,
              String.raw`Quên lấy bình phương $r_{14}^2 - r_4^2$ (viết nhầm $(r_{14} - r_4)^2 = 4\ \text{mm}^2$ thay vì $16 - 4 = 12\ \text{mm}^2$!).`,
              String.raw`Ở câu (b-ii), dừng ở bán kính $r_4' = 1.90\ \text{mm}$ mà quên nhân $2$ ra **đường kính** $D_4' = 3.80\ \text{mm}$.`,
            ],
          },
          {
            id: 'phy00002-a4-ex4',
            title: 'Bài test Tờ A4 #2 (Ch.6 tổng hợp) — Fraunhofer 1 khe góc lớn, Cách tử vạch khuyết & Đới cầu Fresnel',
            difficulty: 'hard',
            problem: String.raw`**Phần (a) — Fraunhofer 1 khe góc lớn:** Chiếu chùm sáng đơn sắc song song bước sóng $\lambda = 600\ \text{nm}$ vuông góc qua một khe hẹp bề rộng $a = 1.50\ \mu\text{m}$ lên màn quan sát đặt cách khe $D = 1.00\ \text{m}$. Tính góc nhiễu xạ $\varphi_1$ của cực tiểu bậc $1$, bề rộng chính xác $\Delta y_0$ của cực đại trung tâm (so sánh với giá trị xấp xỉ góc nhỏ $\frac{2\lambda D}{a}$) và tổng số cực tiểu nhiễu xạ quan sát được trên toàn màn ($|\varphi| < 90^\circ$).

**Phần (b) — Cách tử nhiễu xạ & Vạch khuyết:** Một cách tử nhiễu xạ có mật độ $N = 400$ khe/mm với bề rộng mỗi khe $a_0 = 1.25\ \mu\text{m}$, được chiếu vuông góc bằng ánh sáng đơn sắc $\lambda = 500\ \text{nm}$. Tính chu kỳ cách tử $d$, tổng số vạch cực đại chính lý thuyết trong miền $|\varphi| < 90^\circ$, chỉ ra các bậc cực đại chính bị khuyết và kết luận số vạch sáng thực tế quan sát được.

**Phần (c) — Đới cầu Fresnel:** Chiếu chùm sáng song song bước sóng $\lambda = 500\ \text{nm}$ vuông góc qua một lỗ tròn nhỏ bán kính $r = 1.00\ \text{mm}$ lên màn đặt cách lỗ $b = 0.50\ \text{m}$. Tính số đới cầu Fresnel $k$ chứa trong lỗ và cho biết tâm hình nhiễu xạ là sáng hay tối.`,
            problemFigure: {
              src: '/figures/phy00002/c6-fraunhofer-single-slit.svg',
              alt: 'Sơ đồ thí nghiệm nhiễu xạ Fraunhofer qua một khe hẹp và đồ thị cường độ dùng để đối chiếu góc nhiễu xạ cực tiểu bậc nhất',
              title: String.raw`Sơ đồ nhiễu xạ Fraunhofer qua một khe hẹp (Tự test Tờ A4 #2 — Ch.6)`,
              caption: String.raw`Sử dụng trọn bộ bảng công thức Mặt 4 Tờ A4 #2 để giải ba phần trọng tâm của Chương 6: khe đơn góc lớn, cách tử có vạch khuyết và đới cầu Fresnel.`,
            },
            thinkingSteps: [
              String.raw`Phần (a): Kiểm tra $\sin\varphi_1 = \lambda/a = 0.60/1.50 = 0.40$ — đây là **góc lớn** ($\varphi_1 > 20^\circ$), bắt buộc tính $\Delta y_0 = 2D\tan\varphi_1$ (không dùng $2\lambda D/a$!). Đếm cực tiểu toàn màn: $|k| < a/\lambda = 2.5$ với $k \neq 0$.`,
              String.raw`Phần (b): Đổi $d = \frac{10^{-3}\ \text{m}}{400} = 2.50\ \mu\text{m}$. Tính $d/\lambda = 2.50/0.50 = 5$ (số nguyên chính xác $\implies$ bẫy bỏ $|\sin\varphi| = 1$, nên $k_{\max} = 4$!). Sau đó tính tỉ số $d/a_0 = 2.50/1.25 = 2$ để tìm các bậc $k = 2m$ bị khuyết.`,
              String.raw`Phần (c): Chùm sáng song song ($a \to \infty$) $\implies$ dùng $k = \frac{r^2}{b\lambda}$ và đối chiếu quy tắc chẵn/lẻ.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Phần (a) — Fraunhofer 1 khe góc lớn & Đếm cực tiểu toàn màn',
                formula: String.raw`\begin{aligned}
\sin\varphi_1 &= \frac{\lambda}{a} = \frac{0.60\ \mu\text{m}}{1.50\ \mu\text{m}} = 0.40 \implies \varphi_1 = \arcsin(0.40) \approx 23.58^\circ \\
\Delta y_0^{\text{exact}} &= 2 D \tan\varphi_1 = 2(1.00)\cdot\frac{0.40}{\sqrt{1 - 0.40^2}} = \frac{0.80}{\sqrt{0.84}} \approx 0.8729\ \text{m} \approx 87.3\ \text{cm} \\
\Delta y_0^{\text{approx}} &= \frac{2\lambda D}{a} = 0.800\ \text{m} = 80.0\ \text{cm} \quad (\text{error } \approx 8.3\%!) \\
|k| &< \frac{a}{\lambda} = 2.5 \implies k \in \{-2, -1, +1, +2\} \implies N_{\min} = 2(2) = 4
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`2. Phần (b) — Cách tử nhiễu xạ, giới hạn $|k| < d/\lambda$ & Vạch khuyết`,
                formula: String.raw`\begin{aligned}
d &= \frac{10^{-3}\ \text{m}}{400} = 2.50 \times 10^{-6}\ \text{m} = 2.50\ \mu\text{m} \\
|\sin\varphi| < 1 &\implies |k| < \frac{d}{\lambda} = \frac{2.50}{0.50} = 5 \implies k_{\max} = 4 \quad (k \in \{0, \pm 1, \pm 2, \pm 3, \pm 4\}) \\
N_{\text{total}} &= 2 k_{\max} + 1 = 2(4) + 1 = 9 \\
\text{Missing orders:}\quad k &= m\frac{d}{a_0} = m\frac{2.50}{1.25} = 2m \implies k \in \{\pm 2, \pm 4\} \text{ vanish} \\
\implies N_{\text{obs}} &= 9 - 4 = 5 \quad (k \in \{0, \pm 1, \pm 3\})
\end{aligned}`,
                condition: String.raw`Có **$9$ vạch cực đại chính lý thuyết** ($k = 0, \pm 1, \pm 2, \pm 3, \pm 4$), trong đó $4$ vạch $k = \pm 2, \pm 4$ bị khuyết do trùng cực tiểu khe đơn, nên thực tế chỉ quan sát được **$5$ vạch sáng** ($k = 0, \pm 1, \pm 3$).`,
              },
              {
                type: 'formula',
                title: '3. Phần (c) — Số đới cầu Fresnel & Kết luận tâm ảnh',
                formula: String.raw`k = \frac{r^2}{b\lambda} = \frac{(1.00 \times 10^{-3})^2}{0.50 \times 500 \times 10^{-9}} = \frac{1.00 \times 10^{-6}}{2.50 \times 10^{-7}} = 4`,
                condition: String.raw`Vì lỗ tròn chứa $k = 4$ đới cầu Fresnel (**số nguyên chẵn**), tâm hình nhiễu xạ trên màn là **điểm tối** ($I \approx 0$).`,
              },
            ],
            pitfalls: [
              String.raw`Ở Phần (a), dùng công thức góc nhỏ $\frac{2\lambda D}{a} = 80.0\ \text{cm}$ thay vì $\Delta y_0 = 2D\tan\varphi_1 = 87.3\ \text{cm}$ dù $\varphi_1 = 23.58^\circ$ đã vượt xa vùng góc nhỏ!`,
              String.raw`Ở Phần (b), thấy $d/\lambda = 5$ nên lấy nhầm $k_{\max} = 5$ ($11$ vạch) mà quên rằng tại $k = \pm 5$ thì $\sin\varphi = \pm 1 \Rightarrow \varphi = \pm 90^\circ$ (tia đi song song mặt cách tử, không đập lên màn!).`,
              String.raw`Ở Phần (b), đổi sai $400$ khe/mm thành $10^{-2}/400$ (nhầm $\text{mm}$ với $\text{cm}$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Đã ghi rõ đổi đơn vị quang học ($1\ \mu\text{m} = 10^{-6}\ \text{m}$, $1\ \text{nm} = 10^{-9}\ \text{m}$) và nhắc kiểm tra dải khả kiến ($380$–$760\ \text{nm}$ hay $400$–$750\ \text{nm}$) ở đầu Mặt 3?`,
          String.raw`Đã đóng khung đủ công thức Young ($i = \frac{\lambda D}{a}$, góc lớn $a\sin\theta = k\lambda$, bản mỏng che khe $\Delta x = \frac{(n-1)eD}{a}$, nhúng chất lỏng $i' = i/n$) và ghi chú $a \equiv \ell$?`,
          String.raw`Đã kẻ rõ **Bảng đối chiếu 2 chế độ Bản mỏng** (1 lần đảo pha vs 2 lần đảo pha) kèm hình vẽ nhỏ minh họa trên Mặt 3?`,
          String.raw`Đã ghi đậm quy ước nêm không khí (mép $k = 0$ tối, dây bán kính $r \Rightarrow t_{\max} = 2r$) và vân tròn Newton (tâm $k = 0$ tối, chất lỏng $r' = r/\sqrt{n}$, công thức khử hạt bụi $d_0$)?`,
          String.raw`Đã đóng khung đỏ phân biệt 3 công thức dạng $\sin$: **Young ($a\sin\theta = k\lambda$ sáng)**, **Cách tử ($d\sin\varphi = k\lambda$ sáng)** vs **1 khe ($a\sin\varphi = k\lambda$ TỐI, bỏ $k = 0$)** ở đầu Mặt 4?`,
          String.raw`Đã ghi rõ cả công thức góc nhỏ ($\Delta y_0 = \frac{2\lambda D}{a}$) lẫn góc lớn ($\Delta y_0 = 2D\tan\varphi_1$) và công thức vạch khuyết cách tử ($k = m\frac{d}{a}$)?`,
          String.raw`Đã chép đủ 2 công thức đới cầu Fresnel (nguồn điểm vs chùm song song), quy luật $k$ lẻ sáng / $k$ chẵn tối, $I_1 = 4I_\infty$ và điểm sáng Poisson sau đĩa chắn?`,
          String.raw`Đã phác thảo gọn 3 ô ảnh nhiễu xạ 2D (lỗ tròn / lỗ vuông / khe hẹp) ở cuối Mặt 4 và kiểm tra đủ đúng **02 tờ A4 (4 mặt viết tay)**?`,
        ],
        flashcards: [
          {
            id: 'phy00002-a4-fc7',
            question: String.raw`Màng dầu ($n_2 = 1.45$) nổi trên nước ($n_3 = 1.33$) trong không khí ($n_1 = 1.00$) thuộc chế độ bản mỏng nào? $t_{\min} = \frac{\lambda}{4 n_2}$ ứng với phản xạ cực đại hay cực tiểu?`,
            answer: String.raw`Bậc chiết suất $1.00 < 1.45 > 1.33 \implies$ **Chế độ 1 (chỉ 1 lần đảo pha ở mặt trên)**, nên $\Delta L = 2n_2 t - \frac{\lambda}{2}$. Khi $t_{\min} = \frac{\lambda}{4 n_2}$ thì $2n_2 t = \frac{\lambda}{2} \implies \Delta L = 0$, ứng với **CỰC ĐẠI phản xạ** (sáng nhất)!`,
            tag: 'Bản mỏng',
          },
          {
            id: 'phy00002-a4-fc8',
            question: String.raw`Đặt bản thủy tinh mỏng dày $e$, chiết suất $n$ che trước khe trên $S_1$ trong thí nghiệm Young (khoảng cách 2 khe $a$, màn $D$). Hệ vân dịch theo chiều nào và một đoạn bằng bao nhiêu?`,
            answer: String.raw`Toàn hệ vân dịch **về phía khe $S_1$ (đi lên)** một đoạn $\Delta x = \dfrac{(n - 1)e D}{a}$ (tương ứng dịch đúng $\dfrac{(n - 1)e}{\lambda}$ khoảng vân).`,
            tag: 'Khe Young',
          },
          {
            id: 'phy00002-a4-fc9',
            question: String.raw`Trong thí nghiệm vân tròn Newton, khi biết đường kính 2 vân tối thứ $k_1, k_2$ (có hạt bụi $d_0$ ở tâm), công thức tìm bán kính cong $R$ là gì?`,
            answer: String.raw`$R = \dfrac{r_{k_2}^2 - r_{k_1}^2}{(k_2 - k_1)\lambda} = \dfrac{D_{k_2}^2 - D_{k_1}^2}{4(k_2 - k_1)\lambda}$ (hiệu bình phương khử hoàn toàn độ dày hạt bụi $d_0$!).`,
            tag: 'Vân tròn Newton',
          },
          {
            id: 'phy00002-a4-fc10',
            question: String.raw`So sánh ý nghĩa phương trình $a\sin\varphi = k\lambda$ trong nhiễu xạ Fraunhofer $1$ khe hẹp với $d\sin\varphi = k\lambda$ trong cách tử nhiễu xạ.`,
            answer: String.raw`Trong **1 khe hẹp**, $a\sin\varphi = k\lambda$ là điều kiện **CỰC TIỂU nhiễu xạ** và phải **loại $k = 0$** ($k = \pm 1, \pm 2,\dots$). Trong **cách tử**, $d\sin\varphi = k\lambda$ là điều kiện **CỰC ĐẠI CHÍNH** và **có lấy $k = 0$** ($k = 0, \pm 1, \pm 2,\dots$).`,
            tag: 'Phân biệt Ch.6',
          },
          {
            id: 'phy00002-a4-fc11',
            question: String.raw`Một cách tử có $d/\lambda = 4.00$ (đúng số nguyên) và tỉ số $d/a = 2$. Hỏi có bao nhiêu vạch cực đại chính lý thuyết trong $|\varphi| < 90^\circ$ và bậc nào bị khuyết?`,
            answer: String.raw`Vì $|\sin\varphi| < 1 \implies |k| < 4 \implies k_{\max} = 3$ ($k \in \{0, \pm 1, \pm 2, \pm 3\}$, gồm **$7$ vạch lý thuyết**). Với $d/a = 2$, vạch khuyết là $k = 2m \Rightarrow$ bậc **$k = \pm 2$ bị khuyết**, còn $5$ vạch quan sát được.`,
            tag: 'Cách tử & Vạch khuyết',
          },
          {
            id: 'phy00002-a4-fc12',
            question: String.raw`Với chùm sáng song song chiếu qua lỗ tròn nhỏ bán kính $r$ mở đúng $k = 1$ đới cầu Fresnel ($r = \sqrt{b\lambda}$), cường độ tại tâm $I_1$ bằng mấy lần $I_\infty$? Nếu thay lỗ bằng đĩa chắn cùng bán kính $r$ thì tâm sáng hay tối?`,
            answer: String.raw`Lỗ $1$ đới cho **$I_1 = 4 I_\infty$** (sáng gấp $4$ lần không có màn chắn). Khi thay bằng **đĩa tròn chắn sáng** cùng bán kính $r$, tại tâm bóng vẫn xuất hiện **điểm sáng Poisson** có cường độ $I' \approx I_\infty = I_1 / 4$.`,
            tag: 'Đới cầu Fresnel',
          },
        ],
      },
    ],
  },
];
