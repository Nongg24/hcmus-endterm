import type { Chapter } from '../../types/exam';

export const mth00050Week9Chapters: Chapter[] = [
  {
    id: 'MTH00050-w9',
    number: 9,
    title: 'Tuần 9: Mạng & Luồng (Network & Flow)',
    topics: [
      // =========================================================================
      // TOPIC 1: Mạng, Luồng & Bài toán Luồng cực đại
      // =========================================================================
      {
        id: 'MTH00050-w9-t1',
        title: '1. Mạng, Luồng & Bài toán Luồng cực đại',
        summary:
          'Hệ thống ký hiệu đồ thị có hướng (In, Out), định nghĩa Mạng có đỉnh nguồn S và đỉnh thu T, hàm thông lượng c(e), định nghĩa Luồng f thỏa ràng buộc thông lượng và bảo toàn luồng, Mệnh đề giá trị luồng val(f) và phát biểu Bài toán luồng cực đại.',
        keywords: [
          'mạng',
          'luồng',
          'thông lượng',
          'đỉnh nguồn',
          'đỉnh thu',
          'bảo toàn luồng',
          'giá trị luồng',
          'luồng cực đại',
          'luồng không',
          'in out',
          'val(f)',
          'mạng và luồng',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: 'Quy ước ký hiệu (Trang 1 — Mth50-Tuan 9.pdf)',
            items: [
              String.raw`**Tên đỉnh:** Dùng chữ in hoa hoặc số, ví dụ $A, B, 1, 2, \dots$`,
              String.raw`**Tên cạnh (cung có hướng):** Dùng chữ thường (như $e$) hoặc bộ hai đỉnh có thứ tự, ví dụ $(A, B), (1, 2)$ (đi từ đỉnh thứ nhất đến đỉnh thứ hai).`,
              String.raw`**Tập đỉnh đi vào $A$:** $\mathrm{In}(A) = \{ B \in V : (B, A) \in E \}$ (bậc vào $d^-(A) = |\mathrm{In}(A)|$).`,
              String.raw`**Tập đỉnh đi ra từ $A$:** $\mathrm{Out}(A) = \{ B \in V : (A, B) \in E \}$ (bậc ra $d^+(A) = |\mathrm{Out}(A)|$).`,
            ],
          },
          {
            type: 'bullets',
            title: 'Định nghĩa 1 — Mạng (Network)',
            items: [
              String.raw`Một **mạng** là một đồ thị có hướng có trọng số $G = (V, E)$ thỏa đồng thời 3 điều kiện:`,
              String.raw`1) $\exists$ **duy nhất** một **đỉnh nguồn** $S \in V$ mà $d^-(S) = 0$ (tức $\mathrm{In}(S) = \emptyset$, không có cạnh đi vào $S$).`,
              String.raw`2) $\exists$ **duy nhất** một **đỉnh thu** $T \in V$ mà $d^+(T) = 0$ (tức $\mathrm{Out}(T) = \emptyset$, không có cạnh đi ra từ $T$).`,
              String.raw`3) Trọng số của mỗi cạnh là một hàm không âm $c : E \to \mathbb{R}_{\ge 0}$. Giá trị $c(e) \ge 0$ với $e \in E$ được gọi là **thông lượng** (capacity) của cạnh $e$.`,
            ],
          },
          {
            type: 'diagram',
            title: 'Ví dụ 1 (Trang 1) — Mạng G = (V, E) với nguồn S = A, thu T = Z và thông lượng c(e)',
            mermaid: `flowchart LR
  A(("A (Nguon S)")) -->|"5"| B(("B"))
  A -->|"5"| C(("C"))
  B -->|"6"| D(("D"))
  B -->|"3"| E(("E"))
  C -->|"3"| D
  C -->|"1"| E
  D -->|"6"| Z(("Z (Thu T)"))
  E -->|"6"| Z`,
          },
          {
            type: 'formula',
            title: String.raw`Định nghĩa 2 — Luồng (Flow) trên mạng $G = (V, E)$`,
            formula: String.raw`\begin{cases}
0 \le f(e) \le c(e), & \forall e \in E \\[4pt]
\displaystyle \sum_{B \in \mathrm{In}(A)} f(B, A) = \sum_{B \in \mathrm{Out}(A)} f(A, B), & \forall A \in V \setminus \{S, T\}
\end{cases}`,
            condition: String.raw`Hàm số $f : E \to \mathbb{R}_{\ge 0}$ là một **luồng** khi thỏa đồng thời (1) **ràng buộc thông lượng** $f(e) \le c(e)$ với mọi cạnh $e \in E$ và (2) **điều kiện bảo toàn luồng** tại mọi đỉnh trung gian $A \in V \setminus \{S, T\}$.`,
          },
          {
            type: 'formula',
            title: String.raw`Mệnh đề & Hệ quả — Giá trị của luồng $\mathrm{val}(f)$ (Trang 2)`,
            formula: String.raw`\mathrm{val}(f) = |f| := \sum_{A \in \mathrm{Out}(S)} f(S, A) = \sum_{A \in \mathrm{In}(T)} f(A, T)`,
            condition: String.raw`Đúng với mọi luồng $f$ trên mạng $G = (V, E)$: tổng luồng đi ra khỏi nguồn $S$ luôn bằng tổng luồng đi vào thu $T$. Giá trị chung này gọi là **giá trị của luồng $f$**, ký hiệu $\mathrm{val}(f)$ hoặc $|f|$.`,
          },
          {
            type: 'table',
            title: 'Bài toán Luồng cực đại (Maximum Flow Problem — Trang 3)',
            headers: ['Thành phần', 'Nội dung chính xác theo bài giảng'],
            rows: [
              ['**Input**', String.raw`Mạng $G = (V, E)$ với nguồn $S$, thu $T$ và hàm thông lượng $c : E \to \mathbb{R}_{\ge 0}$.`],
              ['**Output**', String.raw`Một luồng $f$ trên $G$ sao cho $|f| = \mathrm{val}(f)$ đạt **giá trị lớn nhất**.`],
              ['**Câu hỏi trên lớp (Trang 2)**', String.raw`Hàm hằng $f(e) = 0\ \forall e \in E$ **luôn là một luồng hợp lệ** (luồng không, $\mathrm{val}(f) = 0$) vì $0 \le c(e)$ và tại mọi đỉnh trung gian $0 = 0$.`],
              ['**Câu hỏi trên lớp (Trang 3)**', String.raw`Luồng cực đại trong mạng Ví dụ 1 có giá trị $\max_f \mathrm{val}(f) = 9$ (chứng minh và tìm tường minh bằng Lát cắt & Ford-Fulkerson ở Mục 2 và Mục 3).`],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hình dung Mạng & Luồng như hệ thống đường ống nước một chiều',
              content: String.raw`[Gợi ý tư duy] Hãy coi mạng $G = (V, E)$ như một hệ thống ống dẫn nước có van một chiều: đỉnh nguồn $S$ là **nhà máy bơm nước** (chỉ bơm ra, $d^-(S) = 0$), đỉnh thu $T$ là **bể chứa cuối** (chỉ nhận vào, $d^+(T) = 0$), mỗi cạnh $e$ là một đoạn ống có sức chứa tối đa $c(e)$ lít/giây. Một **luồng** $f$ là lưu lượng nước thực tế chảy qua từng đoạn ống: không ống nào bị vỡ ($0 \le f(e) \le c(e)$) và tại mọi ngã ba trung gian $A \notin \{S, T\}$, nước **không tự sinh ra cũng không rò rỉ** (tổng lượng chảy vào $=$ tổng lượng chảy ra). Vì vậy, toàn bộ lượng nước nhà máy $S$ bơm ra chắc chắn phải đổ đủ về bể chứa $T$ — đó chính là ý nghĩa trực quan của Mệnh đề $\sum_{\mathrm{Out}(S)} f = \sum_{\mathrm{In}(T)} f$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đọc nhanh nhãn cạnh dạng "c, f" trên hình vẽ bài giảng',
              content: String.raw`[Gợi ý tư duy] Trong toàn bộ tài liệu Tuần 9 (Ví dụ 2, Ví dụ 4), mỗi cạnh được ghi cặp số dạng $c(e), f(e)$ (hoặc trong một số tài liệu khác là $f(e)/c(e)$). Cần đọc kỹ quy ước của đề: ở bài giảng HCMUS Tuần 9, **giá trị luồng $f(e)$ đứng bên phải dấu phẩy**, còn **thông lượng $c(e)$ đứng bên trái dấu phẩy** — luôn kiểm tra nhanh $f(e) \le c(e)$ để không đọc ngược thứ tự!`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Chứng minh Mệnh đề: Tổng luồng ra khỏi S bằng tổng luồng vào T (Trang 2)',
              content: String.raw`Cho $f$ là một luồng bất kỳ trên mạng $G = (V, E)$. Ta cần chứng minh $\sum_{A \in \mathrm{Out}(S)} f(S, A) = \sum_{A \in \mathrm{In}(T)} f(A, T)$.`,
            },
            {
              type: 'formula',
              title: 'Bước 1 — Cộng điều kiện bảo toàn luồng trên mọi đỉnh trung gian',
              formula: String.raw`\sum_{A \in V \setminus \{S, T\}} \left( \sum_{B \in \mathrm{In}(A)} f(B, A) - \sum_{B \in \mathrm{Out}(A)} f(A, B) \right) = 0`,
              condition: String.raw`Mỗi số hạng ứng với một đỉnh $A \in V \setminus \{S, T\}$ đều bằng $0$ theo điều kiện (2) của định nghĩa luồng.`,
            },
            {
              type: 'bullets',
              title: 'Bước 2 — Đếm đóng góp của từng loại cạnh e = (X, Y) trong tổng trên',
              items: [
                String.raw`**Loại 1 — Cạnh nội bộ $e = (X, Y) \in E$ với $X, Y \notin \{S, T\}$:** Xuất hiện với dấu $+f(X, Y)$ trong tổng tại đỉnh $A = Y$ (do $X \in \mathrm{In}(Y)$) và với dấu $-f(X, Y)$ trong tổng tại đỉnh $A = X$ (do $Y \in \mathrm{Out}(X)$). Tổng đóng góp là $f(X, Y) - f(X, Y) = 0$.`,
                String.raw`**Loại 2 — Cạnh xuất phát từ nguồn $e = (S, A) \in E$ với $A \neq T$:** Vì $S \notin V \setminus \{S, T\}$ nhưng $A \in V \setminus \{S, T\}$ và $S \in \mathrm{In}(A)$, cạnh này chỉ xuất hiện đúng một lần với dấu $+f(S, A)$ (lưu ý: nếu đảo thứ tự hiệu thành $\mathrm{Out} - \mathrm{In}$ như khi nhân hai vế với $-1$ thì dấu tương ứng là $-f(S, A)$ và $+f(A, T)$, kết quả hoàn toàn tương đương).`,
                String.raw`**Loại 3 — Cạnh đi vào đỉnh thu $e = (A, T) \in E$ với $A \neq S$:** Vì $T \notin V \setminus \{S, T\}$ nhưng $A \in V \setminus \{S, T\}$ và $T \in \mathrm{Out}(A)$, cạnh này chỉ xuất hiện đúng một lần với dấu $-f(A, T)$.`,
                String.raw`**Loại 4 — Cạnh trực tiếp $(S, T) \in E$ (nếu có):** Không xuất hiện trong tổng trên vì cả $S, T \notin V \setminus \{S, T\}$. Do đó tổng trên rút gọn thành $\sum_{A \in \mathrm{Out}(S) \setminus \{T\}} f(S, A) - \sum_{A \in \mathrm{In}(T) \setminus \{S\}} f(A, T) = 0$. Cộng thêm $f(S, T)$ vào cả hai vế (nếu $(S, T) \in E$), ta thu được đẳng thức cần chứng minh: $\sum_{A \in \mathrm{Out}(S)} f(S, A) = \sum_{A \in \mathrm{In}(T)} f(A, T)$.`,
              ],
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề hỏi trắc nghiệm / trả lời ngắn: "Đồ thị có hướng $G$ có phải là một mạng không?"`,
              method: String.raw`Kiểm tra đúng 3 điều kiện: (1) có **duy nhất** 1 đỉnh $d^-(S) = 0$; (2) có **duy nhất** 1 đỉnh $d^+(T) = 0$; (3) mọi cạnh đều có trọng số không âm $c(e) \ge 0$.`,
              note: String.raw`Nếu có $\ge 2$ đỉnh có bậc vào $0$ hoặc có cạnh trọng số âm thì KHÔNG phải mạng theo định nghĩa bài giảng.`,
            },
            {
              signal: String.raw`Đề cho một phép gán số $f(e)$ trên các cạnh và hỏi "$f$ có phải là luồng hợp lệ không?" hoặc "tìm ẩn $x$ để $f$ là luồng".`,
              method: String.raw`Kiểm tra 2 điều kiện: (1) $0 \le f(e) \le c(e)$ tại mọi cạnh $e \in E$; (2) $\sum_{\mathrm{In}(A)} f = \sum_{\mathrm{Out}(A)} f$ tại **mọi** đỉnh trung gian $A \in V \setminus \{S, T\}$.`,
              note: String.raw`Không áp dụng điều kiện bảo toàn luồng tại đỉnh nguồn $S$ và đỉnh thu $T$!`,
            },
            {
              signal: String.raw`Đề yêu cầu tính nhanh giá trị luồng $\mathrm{val}(f)$ (câu hỏi trả lời ngắn).`,
              method: String.raw`Tính tổng luồng đi ra khỏi nguồn $\sum_{A \in \mathrm{Out}(S)} f(S, A)$ và **kiểm tra chéo** ngay bằng tổng luồng đi vào thu $\sum_{A \in \mathrm{In}(T)} f(A, T)$.`,
              note: String.raw`Nếu hai tổng này khác nhau thì hoặc cộng nhầm, hoặc $f$ không phải luồng hợp lệ!`,
            },
            {
              signal: String.raw`Đề Tự luận yêu cầu chứng minh tổng luồng rời nguồn $S$ bằng tổng luồng vào thu $T$.`,
              method: String.raw`Viết tổng $\sum_{A \in V \setminus \{S, T\}} \left(\sum_{B \in \mathrm{In}(A)} f(B, A) - \sum_{B \in \mathrm{Out}(A)} f(A, B)\right) = 0$ rồi phân loại đóng góp của cạnh nội bộ (triệt tiêu), cạnh $(S, A)$ và cạnh $(A, T)$.`,
              note: String.raw`Trình bày ngắn gọn, rõ từng loại cạnh như Chứng minh Trang 2 của bài giảng để đạt trọn điểm.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w9-ex1',
            title: 'Ví dụ 1 & Ví dụ 2 (Trang 1–2) — Xác định mạng, kiểm tra luồng f và tính val(f)',
            difficulty: 'basic',
            problem: String.raw`Xét mạng $G = (V, E)$ trong Ví dụ 1 với tập đỉnh $V = \{A, B, C, D, E, Z\}$, đỉnh nguồn $S = A$, đỉnh thu $T = Z$, cùng các cạnh và cặp giá trị $(c(e), f(e))$ trong Ví dụ 2 (trong đó giá trị $f(e)$ đứng bên phải dấu phẩy):
$$(A, B): 5, 5; \quad (A, C): 5, 2; \quad (B, D): 6, 5; \quad (B, E): 3, 0;$$
$$(C, D): 3, 1; \quad (C, E): 1, 1; \quad (D, Z): 6, 6; \quad (E, Z): 6, 1.$$
a) Kiểm tra $G$ là một mạng và $f$ là một luồng hợp lệ trên $G$.
b) Tính giá trị $\mathrm{val}(f)$ theo cả hai phía: từ đỉnh nguồn $A$ và vào đỉnh thu $Z$.`,
            thinkingSteps: [
              String.raw`Bước 1 (Kiểm tra tính mạng): Xác định $d^-(v)$ và $d^+(v)$ của từng đỉnh để kiểm tra $A$ là nguồn duy nhất ($d^-(A) = 0$), $Z$ là thu duy nhất ($d^+(Z) = 0$), và mọi thông lượng $c(e) \ge 0$.`,
              String.raw`Bước 2 (Kiểm tra ràng buộc thông lượng): Đối chiếu $0 \le f(e) \le c(e)$ trên đủ $8$ cạnh của mạng.`,
              String.raw`Bước 3 (Kiểm tra bảo toàn luồng): Tại $4$ đỉnh trung gian $B, C, D, E$, so sánh $\sum_{X \in \mathrm{In}(v)} f(X, v)$ với $\sum_{Y \in \mathrm{Out}(v)} f(v, Y)$.`,
              String.raw`Bước 4 (Tính $\mathrm{val}(f)$): Cộng luồng rời $A$ và kiểm tra chéo với tổng luồng vào $Z$.`,
            ],
            solutionSteps: [
              {
                type: 'diagram',
                title: 'Sơ đồ mạng và luồng f trong Ví dụ 2 (nhãn cạnh: c(e), f(e))',
                mermaid: `flowchart LR
  A(("A (S)")) -->|"5, 5"| B(("B"))
  A -->|"5, 2"| C(("C"))
  B -->|"6, 5"| D(("D"))
  B -->|"3, 0"| E(("E"))
  C -->|"3, 1"| D
  C -->|"1, 1"| E
  D -->|"6, 6"| Z(("Z (T)"))
  E -->|"6, 1"| Z`,
              },
              {
                type: 'bullets',
                title: '1. Kiểm tra G là mạng và f thỏa điều kiện thông lượng',
                items: [
                  String.raw`**Tính mạng:** Chỉ duy nhất $A$ có $d^-(A) = 0$ (nên $S = A$); chỉ duy nhất $Z$ có $d^+(Z) = 0$ (nên $T = Z$); mọi thông lượng $c(e) \in \{1, 3, 5, 6\}$ đều không âm $\implies G$ là một mạng.`,
                  String.raw`**Điều kiện (1) $0 \le f(e) \le c(e)$:** Cả $8$ cạnh đều thỏa mãn: $(A, B): 0 \le 5 \le 5$; $(A, C): 0 \le 2 \le 5$; $(B, D): 0 \le 5 \le 6$; $(B, E): 0 \le 0 \le 3$; $(C, D): 0 \le 1 \le 3$; $(C, E): 0 \le 1 \le 1$; $(D, Z): 0 \le 6 \le 6$; $(E, Z): 0 \le 1 \le 6$.`,
                ],
              },
              {
                type: 'table',
                title: '2. Kiểm tra điều kiện (2) — Bảo toàn luồng tại 4 đỉnh trung gian',
                headers: ['Đỉnh trung gian', String.raw`Tổng luồng vào $\sum_{\mathrm{In}} f$`, String.raw`Tổng luồng ra $\sum_{\mathrm{Out}} f$`, 'Kết luận'],
                rows: [
                  [String.raw`$B$`, String.raw`$f(A, B) = 5$`, String.raw`$f(B, D) + f(B, E) = 5 + 0 = 5$`, 'Bảo toàn ($5 = 5$)'],
                  [String.raw`$C$`, String.raw`$f(A, C) = 2$`, String.raw`$f(C, D) + f(C, E) = 1 + 1 = 2$`, 'Bảo toàn ($2 = 2$)'],
                  [String.raw`$D$`, String.raw`$f(B, D) + f(C, D) = 5 + 1 = 6$`, String.raw`$f(D, Z) = 6$`, 'Bảo toàn ($6 = 6$)'],
                  [String.raw`$E$`, String.raw`$f(B, E) + f(C, E) = 0 + 1 = 1$`, String.raw`$f(E, Z) = 1$`, 'Bảo toàn ($1 = 1$)'],
                ],
              },
              {
                type: 'formula',
                title: '3. Tính giá trị luồng val(f)',
                formula: String.raw`\begin{aligned}
\sum_{X \in \mathrm{Out}(A)} f(A, X) &= f(A, B) + f(A, C) = 5 + 2 = 7 \\
\sum_{X \in \mathrm{In}(Z)} f(X, Z) &= f(D, Z) + f(E, Z) = 6 + 1 = 7 \\
\implies \mathrm{val}(f) &= 7
\end{aligned}`,
                condition: String.raw`Khớp chính xác với kết luận ở Trang 2: "Luồng trong Ví dụ 2 có $\mathrm{val}(f) = 7$."`,
              },
            ],
            pitfalls: [
              String.raw`Đọc ngược thứ tự cặp số $c(e), f(e)$ (nhớ: trong bài giảng Tuần 9, $c(e)$ ở bên trái, $f(e)$ ở bên phải dấu phẩy).`,
              String.raw`Cộng tổng luồng trên **tất cả các cạnh** của mạng ($5+2+5+0+1+1+6+1 = 21$) để làm $\mathrm{val}(f)$ — SAI! Giá trị luồng chỉ là tổng luồng đi ra khỏi nguồn $S$ (bằng tổng luồng đi vào thu $T$).`,
            ],
          },
          {
            id: 'mth00050-w9-ex2',
            title: 'Câu hỏi trên lớp (Trang 2) & Trắc nghiệm — Luồng hằng f ≡ 0 và kiểm tra luồng hợp lệ',
            difficulty: 'basic',
            problem: String.raw`Xét mạng $G = (V, E)$ trong Ví dụ 1 (đỉnh nguồn $A$, đỉnh thu $Z$) với hàm thông lượng $c : E \to \mathbb{R}_{\ge 0}$. Xét hai nhận định sau:
- **(I)** Hàm hằng $f_0(e) = 0$ với mọi $e \in E$ luôn là một luồng hợp lệ trên mọi mạng $G$.
- **(II)** Hàm $g$ trên mạng Ví dụ 1 cho bởi $g(A, B) = 5$, $g(A, C) = 3$, $g(B, D) = 5$, $g(B, E) = 0$, $g(C, D) = 1$, $g(C, E) = 1$, $g(D, Z) = 6$, $g(E, Z) = 1$ là một luồng hợp lệ.

Khẳng định nào sau đây là **đúng**?`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`Chỉ **(I)** đúng; **(II)** sai vì vi phạm điều kiện bảo toàn luồng tại đỉnh $C$.`,
                isCorrect: true,
              },
              {
                label: 'B',
                text: String.raw`Cả **(I)** và **(II)** đều đúng vì mọi cạnh của $g$ đều thỏa $0 \le g(e) \le c(e)$.`,
                isCorrect: false,
              },
              {
                label: 'C',
                text: String.raw`Chỉ **(II)** đúng; **(I)** sai vì một luồng bắt buộc phải có $\mathrm{val}(f) > 0$.`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`Cả **(I)** và **(II)** đều sai vì $f_0$ có $\mathrm{val}(f_0) = 0$ còn $g$ vượt quá thông lượng trên cạnh $(A, C)$.`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Xét nhận định I — câu hỏi Trang 2): Kiểm tra hàm $f_0(e) = 0$ với định nghĩa luồng $f : E \to \mathbb{R}_{\ge 0}$: có thỏa $0 \le f_0(e) \le c(e)$ và $\sum_{\mathrm{In}} f_0 = \sum_{\mathrm{Out}} f_0$ không?`,
              String.raw`Bước 2 (Xét nhận định II): So sánh $g$ với luồng hợp lệ $f$ ở Ví dụ 2 — ta thấy chỉ cạnh $(A, C)$ bị tăng từ $2$ lên $3$ (vẫn $\le c(A, C) = 5$). Kiểm tra bảo toàn luồng tại hai đầu mút của $(A, C)$, đặc biệt là đỉnh trung gian $C$.`,
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: '1. Kiểm tra nhận định (I) — Giải đáp câu hỏi Trang 2',
                items: [
                  String.raw`Tập giá trị: $f_0(e) = 0 \in \mathbb{R}_{\ge 0}$ với mọi $e \in E$.`,
                  String.raw`Điều kiện thông lượng: Do $c : E \to \mathbb{R}_{\ge 0}$ nên $f_0(e) = 0 \le c(e)$ với mọi $e \in E$.`,
                  String.raw`Điều kiện bảo toàn luồng: Với mọi $v \in V \setminus \{S, T\}$, $\sum_{u \in \mathrm{In}(v)} f_0(u, v) = 0 = \sum_{w \in \mathrm{Out}(v)} f_0(v, w)$.`,
                  String.raw`Vậy **(I) ĐÚNG**: hàm hằng $f_0 \equiv 0$ luôn là một luồng hợp lệ (có $\mathrm{val}(f_0) = 0$), thường được chọn làm **luồng khởi tạo** cho thuật toán Ford-Fulkerson (Trang 7).`,
                ],
              },
              {
                type: 'formula',
                title: '2. Kiểm tra nhận định (II) tại đỉnh trung gian C',
                formula: String.raw`\sum_{X \in \mathrm{In}(C)} g(X, C) = g(A, C) = 3 \neq 2 = 1 + 1 = g(C, D) + g(C, E) = \sum_{Y \in \mathrm{Out}(C)} g(C, Y)`,
                condition: String.raw`Dù mọi cạnh của $g$ đều thỏa $0 \le g(e) \le c(e)$ (kể cả $g(A, C) = 3 \le 5$), $g$ vẫn vi phạm bảo toàn luồng tại $C$ (và dễ thấy tổng rời nguồn $= 8 \neq 7 =$ tổng vào thu). Vậy **(II) SAI**. Chọn đáp án **A**.`,
              },
            ],
            pitfalls: [
              String.raw`Ngộ nhận rằng luồng không ($f \equiv 0$) không được tính là luồng — định nghĩa ghi rõ $f : E \to \mathbb{R}_{\ge 0}$ (bao gồm $0$).`,
              String.raw`Chỉ kiểm tra $f(e) \le c(e)$ trên từng cạnh mà quên kiểm tra cân bằng vào–ra tại các đỉnh trung gian.`,
            ],
          },
          {
            id: 'mth00050-w9-ex3',
            title: '[Gợi ý tư duy] Bài toán Trả lời ngắn — Tìm ẩn bảo toàn luồng và tính val(f) trên mạng Ví dụ 1',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Trên mạng $G = (V, E)$ của Ví dụ 1 (thông lượng các cạnh lần lượt là $c(A, B) = 5$, $c(A, C) = 5$, $c(B, D) = 6$, $c(B, E) = 3$, $c(C, D) = 3$, $c(C, E) = 1$, $c(D, Z) = 6$, $c(E, Z) = 6$), xét một luồng hợp lệ $h$ biết:
$$h(A, B) = 5, \quad h(B, E) = 3, \quad h(C, D) = 3, \quad h(C, E) = 1.$$
Hãy xác định giá trị của các cạnh còn lại $h(A, C)$, $h(B, D)$, $h(D, Z)$, $h(E, Z)$ và tính $\mathrm{val}(h)$.`,
            thinkingSteps: [
              String.raw`Bước 1: Áp dụng bảo toàn luồng tại đỉnh $C$ (chỉ có $1$ cạnh vào là $(A, C)$ và $2$ cạnh ra đã biết là $(C, D), (C, E)$) để tìm $h(A, C)$.`,
              String.raw`Bước 2: Áp dụng bảo toàn luồng tại đỉnh $B$ (cạnh vào $(A, B) = 5$ và cạnh ra $(B, E) = 3$) để tìm $h(B, D)$.`,
              String.raw`Bước 3: Áp dụng bảo toàn luồng tại $D$ và $E$ để tìm $h(D, Z)$ và $h(E, Z)$, sau đó kiểm tra lại ràng buộc $0 \le h(e) \le c(e)$ trên cả $4$ cạnh mới tìm.`,
              String.raw`Bước 4: Tính $\mathrm{val}(h)$ từ nguồn $A$ và kiểm tra chéo từ thu $Z$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Giải các phương trình bảo toàn luồng tại C, B, D, E',
                formula: String.raw`\begin{aligned}
\text{At } C:\quad h(A, C) &= h(C, D) + h(C, E) = 3 + 1 = 4 \le c(A, C) = 5 \\
\text{At } B:\quad h(B, D) &= h(A, B) - h(B, E) = 5 - 3 = 2 \le c(B, D) = 6 \\
\text{At } D:\quad h(D, Z) &= h(B, D) + h(C, D) = 2 + 3 = 5 \le c(D, Z) = 6 \\
\text{At } E:\quad h(E, Z) &= h(B, E) + h(C, E) = 3 + 1 = 4 \le c(E, Z) = 6
\end{aligned}`,
                condition: String.raw`Tất cả $8$ cạnh đều thỏa $0 \le h(e) \le c(e)$ nên $h$ là một luồng hợp lệ trên mạng Ví dụ 1.`,
              },
              {
                type: 'formula',
                title: '2. Tính giá trị luồng val(h) và kiểm tra chéo',
                formula: String.raw`\begin{aligned}
\mathrm{val}(h) &= h(A, B) + h(A, C) = 5 + 4 = 9 \\
\text{Check at } Z:\quad h(D, Z) + h(E, Z) &= 5 + 4 = 9
\end{aligned}`,
                condition: String.raw`[Gợi ý tư duy] Nhận xét thú vị: $h$ là một luồng cực đại **khác** với luồng $f'$ ở Trang 6 (trong $f'$ ta có $f'(B, D) = 3, f'(B, E) = 2, f'(D, Z) = 6, f'(E, Z) = 3$), nhưng cả hai cùng đạt giá trị cực đại duy nhất $\mathrm{val} = 9$!`,
              },
            ],
            pitfalls: [
              String.raw`Quên kiểm tra lại điều kiện thông lượng $0 \le h(e) \le c(e)$ sau khi giải hệ bảo toàn luồng (nhiều bài trắc nghiệm đặt ẩn sao cho bảo toàn luồng khớp nhưng một cạnh bị vượt quá $c(e)$ hoặc ra số âm).`,
              String.raw`Ngộ nhận rằng luồng cực đại trên một mạng phải là duy nhất — thực tế chỉ có **giá trị luồng cực đại** $\max_f \mathrm{val}(f)$ là duy nhất, còn bản thân hàm $f$ có thể không duy nhất.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc chính xác ký hiệu $\mathrm{In}(A) = \{B \in V : (B, A) \in E\}$ và $\mathrm{Out}(A) = \{B \in V : (A, B) \in E\}$.`,
          String.raw`Nhớ đủ 3 điều kiện của một **mạng** $G = (V, E)$: duy nhất nguồn $S$ ($d^-(S) = 0$), duy nhất thu $T$ ($d^+(T) = 0$), hàm thông lượng $c : E \to \mathbb{R}_{\ge 0}$.`,
          String.raw`Nhớ đủ 2 điều kiện của một **luồng** $f : E \to \mathbb{R}_{\ge 0}$: $f(e) \le c(e)\ \forall e \in E$ và $\sum_{\mathrm{In}(A)} f = \sum_{\mathrm{Out}(A)} f\ \forall A \in V \setminus \{S, T\}$.`,
          String.raw`Biết vì sao hàm hằng $f(e) = 0\ \forall e$ luôn là luồng hợp lệ với $\mathrm{val}(f) = 0$.`,
          String.raw`Tự trình bày lại được chứng minh Mệnh đề $\mathrm{val}(f) = \sum_{A \in \mathrm{Out}(S)} f(S, A) = \sum_{A \in \mathrm{In}(T)} f(A, T)$ bằng cách cộng điều kiện bảo toàn luồng trên $V \setminus \{S, T\}$.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w9-fc1',
            question: String.raw`Định nghĩa một **mạng** $G = (V, E)$ theo tài liệu Tuần 9 gồm những điều kiện nào?`,
            answer: String.raw`Là đồ thị có hướng có trọng số thỏa 3 điều kiện: (1) tồn tại duy nhất đỉnh nguồn $S$ với $d^-(S) = 0$; (2) tồn tại duy nhất đỉnh thu $T$ với $d^+(T) = 0$; (3) trọng số là hàm không âm $c : E \to \mathbb{R}_{\ge 0}$ gọi là thông lượng.`,
            tag: 'Định nghĩa Mạng',
          },
          {
            id: 'mth00050-w9-fc2',
            question: String.raw`Phân biệt hai tập $\mathrm{In}(A)$ và $\mathrm{Out}(A)$ của một đỉnh $A \in V$.`,
            answer: String.raw`$\mathrm{In}(A) = \{B \in V : (B, A) \in E\}$ (các đỉnh có cạnh đi **vào** $A$); $\mathrm{Out}(A) = \{B \in V : (A, B) \in E\}$ (các đỉnh có cạnh đi **ra** từ $A$).`,
            tag: 'Ký hiệu',
          },
          {
            id: 'mth00050-w9-fc3',
            question: String.raw`Hai điều kiện để hàm $f : E \to \mathbb{R}_{\ge 0}$ là một **luồng** trên mạng $G = (V, E)$ là gì?`,
            answer: String.raw`(1) $f(e) \le c(e)$ với mọi $e \in E$ (không vượt thông lượng); (2) với mọi $A \in V \setminus \{S, T\}$, $\sum_{B \in \mathrm{In}(A)} f(B, A) = \sum_{B \in \mathrm{Out}(A)} f(A, B)$ (bảo toàn luồng).`,
            tag: 'Định nghĩa Luồng',
          },
          {
            id: 'mth00050-w9-fc4',
            question: String.raw`Hàm hằng $f(e) = 0$ với mọi $e \in E$ có phải là một luồng không? Vì sao?`,
            answer: String.raw`**Có.** Vì $c(e) \ge 0$ nên $0 \le f(e) \le c(e)$ với mọi $e \in E$, và tại mọi đỉnh trung gian $A \in V \setminus \{S, T\}$ tổng luồng vào bằng tổng luồng ra đều bằng $0$. Giá trị luồng là $\mathrm{val}(f) = 0$.`,
            tag: 'Câu hỏi Trang 2',
          },
          {
            id: 'mth00050-w9-fc5',
            question: String.raw`Giá trị của luồng $\mathrm{val}(f)$ (còn ký hiệu $|f|$) được định nghĩa thế nào và Mệnh đề Trang 2 khẳng định điều gì?`,
            answer: String.raw`Mệnh đề khẳng định với mọi luồng $f$: $\sum_{A \in \mathrm{Out}(S)} f(S, A) = \sum_{A \in \mathrm{In}(T)} f(A, T)$. Giá trị chung này được định nghĩa là $\mathrm{val}(f)$ (hay $|f|$).`,
            tag: 'Giá trị luồng',
          },
          {
            id: 'mth00050-w9-fc6',
            question: String.raw`Trong chứng minh Mệnh đề $\sum_{\mathrm{Out}(S)} f = \sum_{\mathrm{In}(T)} f$, vì sao mọi cạnh $e = (X, Y)$ có $X, Y \notin \{S, T\}$ đều triệt tiêu?`,
            answer: String.raw`Vì khi cộng $\sum_{\mathrm{In}(A)} f(B, A) - \sum_{\mathrm{Out}(A)} f(A, B) = 0$ trên tất cả $A \in V \setminus \{S, T\}$, cạnh $(X, Y)$ xuất hiện đúng một lần với dấu $+f(X, Y)$ tại đỉnh $A = Y$ và đúng một lần với dấu $-f(X, Y)$ tại đỉnh $A = X$, nên $f(X, Y) - f(X, Y) = 0$.`,
            tag: 'Chứng minh',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Lát cắt, Lát cắt S-T nhỏ nhất & Định lý Luồng – Lát cắt
      // =========================================================================
      {
        id: 'MTH00050-w9-t2',
        title: '2. Lát cắt, Lát cắt S-T nhỏ nhất & Định lý Luồng – Lát cắt',
        summary:
          'Định nghĩa lát cắt P | P̄, tập cạnh thuận E(P | P̄), giá trị lát cắt val(P | P̄), lát cắt S-T, bài toán lát cắt S-T nhỏ nhất, Định lý 1 (bất đẳng thức val(f) ≤ val(P | P̄)) và Hệ quả chứng nhận đồng thời luồng cực đại – lát cắt cực tiểu.',
        keywords: [
          'lát cắt',
          'lát cắt S-T',
          'lát cắt nhỏ nhất',
          'min cut',
          'giá trị lát cắt',
          'định lý 1',
          'bất đẳng thức luồng lát cắt',
          'luồng cực đại lát cắt cực tiểu',
          'chứng nhận tối ưu',
          'E(P|P bar)',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Định nghĩa 1 — Lát cắt, Tập cạnh qua lát cắt & Giá trị lát cắt (Trang 3)',
            formula: String.raw`\begin{aligned}
\overline{P} &= V \setminus P, \qquad P \mid \overline{P} \text{ (partition of } V \text{)} \\
E(P \mid \overline{P}) &:= \{ (A, B) \in E : A \in P,\ B \in \overline{P} \} \\
\mathrm{val}(P \mid \overline{P}) &:= \sum_{e \in E(P \mid \overline{P})} c(e)
\end{aligned}`,
            condition: String.raw`Một **lát cắt** trong mạng $G = (V, E)$ là một phân hoạch tập đỉnh $V$ thành hai phần $P$ và $\overline{P} = V \setminus P$. Giá trị $\mathrm{val}(P \mid \overline{P})$ có thể hiểu là **thông lượng tối đa qua tập cạnh thuận $E(P \mid \overline{P})$**. Lưu ý: chỉ tính các cạnh đi **từ $P$ sang $\overline{P}$**, KHÔNG tính cạnh đi ngược từ $\overline{P}$ về $P$!`,
          },
          {
            type: 'bullets',
            title: 'Nhận xét (Trang 3) & Định nghĩa Lát cắt S-T (Trang 4)',
            items: [
              String.raw`**Nhận xét trong bài giảng (Trang 3):** Lát cắt $P \mid \overline{P}$ được xác định duy nhất bởi $E(P \mid \overline{P})$ *(ghi chú [Gợi ý tư duy]: khi làm bài thi luôn chỉ rõ cả tập đỉnh $P$ lẫn $\overline{P} = V \setminus P$, rồi liệt kê chính xác $E(P \mid \overline{P})$ gồm các cạnh $(A, B)$ có đầu $A \in P$ và cuối $B \in \overline{P}$)*.`,
              String.raw`**Định nghĩa Lát cắt $S$-$T$ (Trang 4):** Một lát cắt $P \mid \overline{P}$ được gọi là **lát cắt $S$-$T$** khi và chỉ khi đỉnh nguồn $S \in P$ và đỉnh thu $T \in \overline{P}$ (tức $P$ chứa $S$ nhưng không chứa $T$).`,
              String.raw`**Bài toán lát cắt $S$-$T$ nhỏ nhất (Trang 4):** **Input:** Mạng $G = (V, E)$. **Output:** Lát cắt $S$-$T$ $P \mid \overline{P}$ sao cho $\mathrm{val}(P \mid \overline{P})$ đạt giá trị nhỏ nhất.`,
            ],
          },
          {
            type: 'formula',
            title: 'Định lý 1 — Bất đẳng thức Luồng – Lát cắt (Trang 4)',
            formula: String.raw`\mathrm{val}(f) = \sum_{e \in E(P \mid \overline{P})} f(e) - \sum_{e \in E(\overline{P} \mid P)} f(e) \le \sum_{e \in E(P \mid \overline{P})} c(e) = \mathrm{val}(P \mid \overline{P})`,
            condition: String.raw`Đúng với **mọi luồng $f$** và **mọi lát cắt $S$-$T$** $P \mid \overline{P}$ trên mạng $G = (V, E)$. Dấu bằng xảy ra khi và chỉ khi mọi cạnh thuận $e \in E(P \mid \overline{P})$ đều bão hòa ($f(e) = c(e)$) và mọi cạnh ngược $e \in E(\overline{P} \mid P)$ đều mang luồng $f(e) = 0$.`,
          },
          {
            type: 'formula',
            title: 'Hệ quả — Tiêu chuẩn chứng nhận Luồng cực đại & Lát cắt S-T cực tiểu (Trang 4–5)',
            formula: String.raw`\mathrm{val}(f_0) = \mathrm{val}(P_0 \mid \overline{P_0}) \implies \begin{cases}
\mathrm{val}(f_0) = \displaystyle \max_{f} \mathrm{val}(f) & \text{(} f_0 \text{ is a max flow)} \\[6pt]
\mathrm{val}(P_0 \mid \overline{P_0}) = \displaystyle \min_{P} \mathrm{val}(P \mid \overline{P}) & \text{(} P_0 \mid \overline{P_0} \text{ is a min } S\text{-}T \text{ cut)}
\end{cases}`,
            condition: String.raw`Áp dụng khi $f_0$ là một luồng hợp lệ và $P_0 \mid \overline{P_0}$ là một **lát cắt $S$-$T$** (bắt buộc $S \in P_0$ và $T \in \overline{P_0}$!).`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Bẫy cực kỳ phổ biến: Lát cắt thường vs Lát cắt S-T (Minh họa ngay từ Ví dụ 3)',
            content: String.raw`Trong Ví dụ 3 (Trang 3), lát cắt $P' = \{C, D\}$ có $\mathrm{val}(P' \mid \overline{P'}) = c(C, E) + c(D, Z) = 1 + 6 = 7$, nhỏ hơn giá trị luồng cực đại $9$! Điều này **KHÔNG hề mâu thuẫn** với Định lý 1 vì $S = A \notin P'$, nên $P' \mid \overline{P'}$ **không phải lát cắt $S$-$T$**. Định lý 1 chỉ áp dụng cho lát cắt $S$-$T$ ($S \in P$ và $T \in \overline{P}$)!`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao mọi lát cắt S-T đều là "nút cổ chai" chặn trên của mọi luồng?',
              content: String.raw`[Gợi ý tư duy] Hãy tưởng tượng bạn vẽ một đường biên khép kín bao quanh nhà máy bơm $S$ (bên trong là $P$) và tách riêng bể chứa $T$ ở bên ngoài ($\overline{P}$). Mọi giọt nước đi từ $S$ tới $T$ bắt buộc phải vượt qua biên giới này theo chiều từ $P$ sang $\overline{P}$. Tổng lượng nước ròng chảy qua biên giới đúng bằng (lượng chảy ra theo các ống $P \to \overline{P}$) trừ đi (lượng chảy ngược lại theo các ống $\overline{P} \to P$). Ngay cả khi bạn đẩy hết công suất tất cả ống đi ra ($f = c$) và không cho giọt nào chảy ngược ($f = 0$), lưu lượng tối đa vẫn không thể vượt quá tổng sức chứa $\mathrm{val}(P \mid \overline{P})$ của các ống đi từ $P$ sang $\overline{P}$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Sức mạnh của Hệ quả (Weak Duality Certificate) trong bài thi Tự luận',
              content: String.raw`[Gợi ý tư duy] Để chứng minh một luồng $f_0$ là cực đại, bạn **không cần** phải thử toàn bộ vô số luồng khác nhau! Chỉ cần chỉ ra **đúng một** lát cắt $S$-$T$ $P_0 \mid \overline{P_0}$ có $\mathrm{val}(P_0 \mid \overline{P_0}) = \mathrm{val}(f_0)$ là lập tức "khóa chặt" cả hai đầu: không luồng nào vượt qua $\mathrm{val}(P_0 \mid \overline{P_0})$, và không lát cắt $S$-$T$ nào nhỏ hơn $\mathrm{val}(f_0)$.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Chứng minh Định lý 1: val(f) ≤ val(P | P̄) (Trang 4)',
              content: String.raw`Cho $f$ là một luồng bất kỳ và $P \mid \overline{P}$ là một lát cắt $S$-$T$ bất kỳ ($S \in P$, $T \in \overline{P}$).`,
            },
            {
              type: 'formula',
              title: 'Bước 1 — Biểu diễn val(f) thành tổng hiệu (Out - In) trên tập P',
              formula: String.raw`\begin{aligned}
\forall A \in P \setminus \{S\}:\quad & \sum_{B \in \mathrm{Out}(A)} f(A, B) - \sum_{B \in \mathrm{In}(A)} f(B, A) = 0 \\
\text{At } S \in P:\quad & \sum_{B \in \mathrm{Out}(S)} f(S, B) - \underbrace{\sum_{B \in \mathrm{In}(S)} f(B, S)}_{= 0 \text{ since } d^-(S) = 0} = \mathrm{val}(f) \\
\implies \mathrm{val}(f) &= \sum_{A \in P} \left( \sum_{B \in \mathrm{Out}(A)} f(A, B) - \sum_{B \in \mathrm{In}(A)} f(B, A) \right)
\end{aligned}`,
              condition: String.raw`Vì $T \in \overline{P}$ nên mọi đỉnh $A \in P \setminus \{S\}$ đều là đỉnh trung gian ($A \in V \setminus \{S, T\}$), thỏa điều kiện bảo toàn luồng.`,
            },
            {
              type: 'bullets',
              title: 'Bước 2 — Phân loại đóng góp của từng cạnh (A, B) ∈ E trong tổng trên',
              items: [
                String.raw`**Nếu $A \in P$ và $B \in P$ (cạnh nội bộ trong $P$):** Đóng góp $+f(A, B) - f(A, B) = 0$. Tổng nhóm này bằng $0$.`,
                String.raw`**Nếu $A \in P$ và $B \in \overline{P}$ (cạnh thuận thuộc $E(P \mid \overline{P})$):** Chỉ xuất hiện trong $\mathrm{Out}(A)$ với dấu $+f(A, B)$. Vì $f(A, B) \le c(A, B)$, tổng nhóm này là $\sum_{e \in E(P \mid \overline{P})} f(e) \le \sum_{e \in E(P \mid \overline{P})} c(e) = \mathrm{val}(P \mid \overline{P})$.`,
                String.raw`**Nếu $A \in \overline{P}$ và $B \in P$ (cạnh ngược thuộc $E(\overline{P} \mid P)$):** Chỉ xuất hiện trong $-\mathrm{In}(B)$ với dấu $-f(A, B)$. Vì $f(A, B) \ge 0$, tổng nhóm này là $-\sum_{e \in E(\overline{P} \mid P)} f(e) \le 0$.`,
                String.raw`**Nếu $A \in \overline{P}$ và $B \in \overline{P}$:** Không xuất hiện trong tổng (đóng góp $0$).`,
                String.raw`**Cộng lại:** $\mathrm{val}(f) = \sum_{e \in E(P \mid \overline{P})} f(e) - \sum_{e \in E(\overline{P} \mid P)} f(e) \le \mathrm{val}(P \mid \overline{P}) - 0 = \mathrm{val}(P \mid \overline{P})$. $\square$`,
              ],
            },
            {
              type: 'formula',
              title: 'Chứng minh Hệ quả (Trang 5)',
              formula: String.raw`\begin{aligned}
\forall f, \forall P:\ \mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P}) &\implies \max_{f} \mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P}) \quad \text{and} \quad \mathrm{val}(f) \le \min_{P} \mathrm{val}(P \mid \overline{P}) \\
\text{Given } \mathrm{val}(P_0 \mid \overline{P_0}) = \mathrm{val}(f_0) &\implies \min_{P} \mathrm{val}(P \mid \overline{P}) \le \mathrm{val}(P_0 \mid \overline{P_0}) = \mathrm{val}(f_0) \le \min_{P} \mathrm{val}(P \mid \overline{P}) \\
&\implies \mathrm{val}(P_0 \mid \overline{P_0}) = \min_{P} \mathrm{val}(P \mid \overline{P}) \\
\text{Similarly:}\quad \max_{f} \mathrm{val}(f) &\le \mathrm{val}(P_0 \mid \overline{P_0}) = \mathrm{val}(f_0) \le \max_{f} \mathrm{val}(f) \implies \mathrm{val}(f_0) = \max_{f} \mathrm{val}(f)
\end{aligned}`,
              condition: String.raw`Dấu "$=$" bắt buộc xảy ra ở cả hai phía nên $f_0$ là luồng cực đại và $P_0 \mid \overline{P_0}$ là lát cắt $S$-$T$ cực tiểu.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề cho một tập đỉnh $P \subset V$ và yêu cầu tính $\mathrm{val}(P \mid \overline{P})$ (Trắc nghiệm / Trả lời ngắn).`,
              method: String.raw`Xác định ngay $\overline{P} = V \setminus P$. Duyệt từng cạnh có hướng $(u, v) \in E$: **chỉ lấy** những cạnh có $u \in P$ và $v \in \overline{P}$, rồi cộng thông lượng $c(u, v)$ của chúng.`,
              note: String.raw`TUYỆT ĐỐI bỏ qua cạnh có $u \in \overline{P}, v \in P$ (cạnh ngược) và cạnh nội bộ ($u, v$ cùng phía).`,
            },
            {
              signal: String.raw`Đề cho biết $P \mid \overline{P}$ có giá trị $k$ và hỏi có suy ra được $\mathrm{val}(f) \le k$ không.`,
              method: String.raw`Kiểm tra ngay điều kiện lát cắt $S$-$T$: $S \in P$ **và** $T \in \overline{P}$. Nếu đúng thì $\mathrm{val}(f) \le k$ đúng với mọi luồng $f$; nếu sai thì không áp dụng được Định lý 1.`,
              note: String.raw`Đề thi rất hay gài một phân hoạch không chứa $S$ hoặc chứa cả $S, T$ như $P' = \{C, D\}$ trong Ví dụ 3!`,
            },
            {
              signal: String.raw`Đề yêu cầu chứng minh một luồng $f_0$ vừa tìm được là luồng cực đại (Tự luận).`,
              method: String.raw`Chỉ rõ một lát cắt $S$-$T$ $P_0 \mid \overline{P_0}$ sao cho $\mathrm{val}(P_0 \mid \overline{P_0}) = \mathrm{val}(f_0)$ (hoặc tìm $P_0$ là tập đỉnh tới được từ $S$ trong đồ thị thặng dư $G_{f_0}$) rồi viện dẫn Hệ quả của Định lý 1.`,
              note: String.raw`Kiểm tra nhanh hai điều kiện dấu bằng: mọi cạnh $P_0 \to \overline{P_0}$ phải bão hòa ($f_0 = c$), mọi cạnh $\overline{P_0} \to P_0$ phải có $f_0 = 0$.`,
            },
            {
              signal: String.raw`Đề cho trước một luồng cực đại $f^*$ và hỏi tìm lát cắt $S$-$T$ nhỏ nhất (Trả lời ngắn / Tự luận).`,
              method: String.raw`Lập đồ thị thặng dư $G_{f^*}$ (Mục 3) và tìm tập đỉnh $P_0$ đi tới được từ $S$ trong $G_{f^*}$. Khi đó $P_0 \mid (V \setminus P_0)$ chắc chắn là một lát cắt $S$-$T$ nhỏ nhất.`,
              note: String.raw`Có thể kiểm chứng ngay bằng cách tính lại $\mathrm{val}(P_0 \mid \overline{P_0})$ và đối chiếu xem có bằng $\mathrm{val}(f^*)$ hay không.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w9-ex4',
            title: 'Ví dụ 3 (Trang 3–4) — Tính tập cạnh E(P | P̄), giá trị lát cắt và phân biệt lát cắt S-T',
            difficulty: 'basic',
            problem: String.raw`Cho mạng $G = (V, E)$ (như trong Ví dụ 1, nguồn $S = A$, thu $T = Z$) với các cạnh và thông lượng:
$$(A, B): 5, \quad (A, C): 5, \quad (B, D): 6, \quad (B, E): 3, \quad (C, D): 3, \quad (C, E): 1, \quad (D, Z): 6, \quad (E, Z): 6.$$
a) Với $P = \{A, C\}$, hãy xác định $\overline{P}$, $E(P \mid \overline{P})$ và $\mathrm{val}(P \mid \overline{P})$. Đây có phải lát cắt $S$-$T$ không? So sánh với luồng $f$ trong Ví dụ 2 ($\mathrm{val}(f) = 7$).
b) Với $P' = \{C, D\}$, hãy xác định $\overline{P'}$, $E(P' \mid \overline{P'})$ và $\mathrm{val}(P' \mid \overline{P'})$. Đây có phải lát cắt $S$-$T$ không?`,
            thinkingSteps: [
              String.raw`Bước 1 (Câu a): Viết phần bù $\overline{P} = V \setminus \{A, C\} = \{B, D, E, Z\}$. Kiểm tra $A \in P$ và $Z \in \overline{P}$ để kết luận loại lát cắt.`,
              String.raw`Bước 2 (Câu a): Duyệt đủ $8$ cạnh của mạng, giữ lại đúng các cạnh có đỉnh đầu thuộc $\{A, C\}$ và đỉnh cuối thuộc $\{B, D, E, Z\}$, rồi cộng thông lượng.`,
              String.raw`Bước 3 (Câu b): Viết phần bù $\overline{P'} = V \setminus \{C, D\} = \{A, B, E, Z\}$. Lưu ý $A \notin P'$ nên không phải lát cắt $S$-$T$.`,
              String.raw`Bước 4 (Câu b): Duyệt đủ $8$ cạnh, đặc biệt chú ý loại bỏ cạnh nội bộ $(C, D)$ và các cạnh đi ngược $(A, C), (B, D)$ từ $\overline{P'}$ vào $P'$.`,
            ],
            solutionSteps: [
              {
                type: 'diagram',
                title: 'Minh họa lát cắt S-T P = {A, C} | P̄ = {B, D, E, Z} trên mạng Ví dụ 3',
                mermaid: `flowchart LR
  subgraph P["Tap P = {A, C}"]
    A(("A (S)"))
    C(("C"))
  end
  subgraph Pbar["Tap P_bar = {B, D, E, Z}"]
    B(("B"))
    D(("D"))
    E(("E"))
    Z(("Z (T)"))
  end
  A -->|"5 (trong P)"| C
  A ==>|"5 (cat qua)"| B
  C ==>|"3 (cat qua)"| D
  C ==>|"1 (cat qua)"| E
  B -->|"6"| D
  B -->|"3"| E
  D -->|"6"| Z
  E -->|"6"| Z`,
              },
              {
                type: 'formula',
                title: '1. Câu a) Với P = {A, C} và P̄ = {B, D, E, Z}',
                formula: String.raw`\begin{aligned}
E(P \mid \overline{P}) &= \{ (A, B),\ (C, D),\ (C, E) \} \\
\mathrm{val}(P \mid \overline{P}) &= c(A, B) + c(C, D) + c(C, E) = 5 + 3 + 1 = 9
\end{aligned}`,
                condition: String.raw`Vì nguồn $A \in P$ và thu $Z \in \overline{P}$, nên $\{A, C\} \mid \{B, D, E, Z\}$ **là lát cắt $S$-$T$**. Đối chiếu với luồng $f$ trong Ví dụ 2 (Trang 4): $\mathrm{val}(P \mid \overline{P}) = 9 \ge 7 = \mathrm{val}(f)$, hoàn toàn phù hợp với Định lý 1.`,
              },
              {
                type: 'formula',
                title: '2. Câu b) Với P\' = {C, D} và P̄\' = {A, B, E, Z}',
                formula: String.raw`\begin{aligned}
E(P' \mid \overline{P'}) &= \{ (C, E),\ (D, Z) \} \\
\mathrm{val}(P' \mid \overline{P'}) &= c(C, E) + c(D, Z) = 1 + 6 = 7
\end{aligned}`,
                condition: String.raw`Vì $A \notin P'$ nên $P' \mid \overline{P'}$ chỉ là lát cắt tổng quát, **KHÔNG phải lát cắt $S$-$T$**. Chú ý: $(C, D)$ nằm hoàn toàn trong $P'$; $(A, C)$ và $(B, D)$ đi ngược từ $\overline{P'}$ vào $P'$; $(A, B), (B, E), (E, Z)$ nằm hoàn toàn trong $\overline{P'}$ — tất cả đều không thuộc $E(P' \mid \overline{P'})$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (b), cộng nhầm cạnh ngược $(A, C): 5$ hoặc $(B, D): 6$ vào $E(P' \mid \overline{P'})$ — phải nhớ định nghĩa có hướng: đầu $\in P'$, cuối $\in \overline{P'}$.`,
              String.raw`Ở câu (a), cộng nhầm cạnh nội bộ $(A, C): 5$ dù cả $A$ và $C$ đều thuộc $P$.`,
            ],
          },
          {
            id: 'mth00050-w9-ex5',
            title: '[Gợi ý tư duy] Trắc nghiệm — Bẫy cạnh đi ngược khi tính giá trị lát cắt S-T',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Tiếp tục xét mạng $G = (V, E)$ trong Ví dụ 3 (nguồn $S = A$, thu $T = Z$). Xét phân hoạch $P = \{A, B, D\}$ và $\overline{P} = \{C, E, Z\}$. Khẳng định nào sau đây là **đúng**?`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`$P \mid \overline{P}$ là lát cắt $S$-$T$ có $E(P \mid \overline{P}) = \{(A, C), (B, E), (D, Z)\}$ và $\mathrm{val}(P \mid \overline{P}) = 14$.`,
                isCorrect: true,
              },
              {
                label: 'B',
                text: String.raw`$P \mid \overline{P}$ là lát cắt $S$-$T$ có $E(P \mid \overline{P}) = \{(A, C), (B, E), (C, D), (D, Z)\}$ và $\mathrm{val}(P \mid \overline{P}) = 17$.`,
                isCorrect: false,
              },
              {
                label: 'C',
                text: String.raw`$P \mid \overline{P}$ là lát cắt $S$-$T$ có $\mathrm{val}(P \mid \overline{P}) = 11$ vì phải trừ đi cạnh ngược $(C, D)$ có thông lượng $3$.`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`$P \mid \overline{P}$ không phải lát cắt $S$-$T$ vì tồn tại cạnh $(C, D)$ đi ngược từ $\overline{P}$ vào $P$.`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1: Kiểm tra điều kiện lát cắt $S$-$T$: $S = A \in \{A, B, D\} = P$ và $T = Z \in \{C, E, Z\} = \overline{P} \implies$ ĐÂY LÀ lát cắt $S$-$T$ (cạnh đi ngược không làm mất tính chất lát cắt $S$-$T$, loại D).`,
              String.raw`Bước 2: Phân loại từng cạnh trong $8$ cạnh của mạng Ví dụ 3 theo hai tập $P = \{A, B, D\}$ và $\overline{P} = \{C, E, Z\}$.`,
              String.raw`Bước 3: Chỉ cộng thông lượng của các cạnh đi theo chiều $P \to \overline{P}$; tuyệt đối không cộng thêm và cũng không trừ đi cạnh đi ngược $(C, D)$.`,
            ],
            solutionSteps: [
            {
              type: 'table',
              title: String.raw`1. Phân loại cả 8 cạnh đối với lát cắt $P = \{A, B, D\} \mid \overline{P} = \{C, E, Z\}$`,
              headers: [String.raw`Cạnh $e = (u, v)$`, String.raw`Thông lượng $c(e)$`, String.raw`Vị trí $(u, v)$`, String.raw`Thuộc $E(P \mid \overline{P})$?`],
              rows: [
                [String.raw`$(A, B)$`, String.raw`$5$`, String.raw`$P \to P$ (nội bộ $P$)`, 'Không'],
                [String.raw`$(A, C)$`, String.raw`$5$`, String.raw`$P \to \overline{P}$ (cạnh thuận)`, '**Có** ($+5$)'],
                [String.raw`$(B, D)$`, String.raw`$6$`, String.raw`$P \to P$ (nội bộ $P$)`, 'Không'],
                [String.raw`$(B, E)$`, String.raw`$3$`, String.raw`$P \to \overline{P}$ (cạnh thuận)`, '**Có** ($+3$)'],
                [String.raw`$(C, D)$`, String.raw`$3$`, String.raw`$\overline{P} \to P$ (cạnh ngược)`, '**Không** (bỏ qua!)'],
                [String.raw`$(C, E)$`, String.raw`$1$`, String.raw`$\overline{P} \to \overline{P}$ (nội bộ $\overline{P}$)`, 'Không'],
                [String.raw`$(D, Z)$`, String.raw`$6$`, String.raw`$P \to \overline{P}$ (cạnh thuận)`, '**Có** ($+6$)'],
                [String.raw`$(E, Z)$`, String.raw`$6$`, String.raw`$\overline{P} \to \overline{P}$ (nội bộ $\overline{P}$)`, 'Không'],
              ],
            },
            {
              type: 'formula',
              title: '2. Tính giá trị lát cắt và kết luận',
              formula: String.raw`\mathrm{val}(P \mid \overline{P}) = c(A, C) + c(B, E) + c(D, Z) = 5 + 3 + 6 = 14`,
              condition: String.raw`Đáp án đúng là **A**. Lưu ý phân biệt rõ: khi tính **giá trị luồng ròng** qua lát cắt mới lấy tổng thuận trừ tổng ngược ($\sum_{P \to \overline{P}} f - \sum_{\overline{P} \to P} f$), còn khi tính **giá trị (thông lượng) lát cắt** $\mathrm{val}(P \mid \overline{P})$ chỉ cộng duy nhất các cạnh thuận $P \to \overline{P}$!`,
            },
          ],
          pitfalls: [
            String.raw`Chọn nhầm **B** ($17$) do coi đồ thị như vô hướng và cộng luôn cạnh ngược $(C, D)$.`,
            String.raw`Chọn nhầm **C** ($11$) do nhầm công thức $\mathrm{val}(f) = \sum_{e \in E(P \mid \overline{P})} f(e) - \sum_{e \in E(\overline{P} \mid P)} f(e)$ sang công thức giá trị lát cắt $\mathrm{val}(P \mid \overline{P})$.`,
          ],
          },
          {
            id: 'mth00050-w9-ex6',
            title: 'Tự luận (Trang 4–6) — Dùng Định lý 1 & Hệ quả chứng minh tính tối ưu cho mạng Ví dụ 1',
            difficulty: 'hard',
            problem: String.raw`Trên mạng $G = (V, E)$ của Ví dụ 1 (nguồn $S = A$, thu $T = Z$), xét hàm $f'$ thu được ở Trang 6:
$$f'(A, B) = 5, \quad f'(A, C) = 4, \quad f'(B, D) = 3, \quad f'(B, E) = 2,$$
$$f'(C, D) = 3, \quad f'(C, E) = 1, \quad f'(D, Z) = 6, \quad f'(E, Z) = 3.$$
Không cần duyệt hết $16$ lát cắt $S$-$T$ của mạng, hãy chứng minh:
a) $f'$ là một luồng cực đại của $G$.
b) $P_0 \mid \overline{P_0} = \{A, C\} \mid \{B, D, E, Z\}$ là một lát cắt $S$-$T$ nhỏ nhất của $G$.`,
            thinkingSteps: [
              String.raw`Bước 1: Kiểm chứng $f'$ là một luồng hợp lệ (thỏa $0 \le f'(e) \le c(e)$ trên $8$ cạnh và bảo toàn luồng tại $B, C, D, E$) và tính $\mathrm{val}(f')$.`,
              String.raw`Bước 2: Kiểm chứng $P_0 \mid \overline{P_0}$ là một lát cắt $S$-$T$ ($A \in P_0$, $Z \in \overline{P_0}$) và tính $\mathrm{val}(P_0 \mid \overline{P_0})$.`,
              String.raw`Bước 3: So sánh thấy $\mathrm{val}(f') = \mathrm{val}(P_0 \mid \overline{P_0}) = 9$, áp dụng trực tiếp Hệ quả của Định lý 1 (Trang 4–5) để kết luận đồng thời cả hai câu (a) và (b).`,
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: '1. Kiểm chứng f\' là luồng hợp lệ và tính val(f\')',
                items: [
                  String.raw`**Ràng buộc thông lượng $0 \le f'(e) \le c(e)$:** $(A, B): 5 \le 5$; $(A, C): 4 \le 5$; $(B, D): 3 \le 6$; $(B, E): 2 \le 3$; $(C, D): 3 \le 3$; $(C, E): 1 \le 1$; $(D, Z): 6 \le 6$; $(E, Z): 3 \le 6$ — tất cả đều thỏa mãn.`,
                  String.raw`**Bảo toàn luồng tại các đỉnh trung gian:** tại $B$: $5 = 3 + 2$; tại $C$: $4 = 3 + 1$; tại $D$: $3 + 3 = 6$; tại $E$: $2 + 1 = 3$ — tất cả đều bảo toàn.`,
                  String.raw`**Giá trị luồng:** $\mathrm{val}(f') = f'(A, B) + f'(A, C) = 5 + 4 = 9$ (kiểm tra chéo tại $Z$: $f'(D, Z) + f'(E, Z) = 6 + 3 = 9$).`,
                ],
              },
              {
                type: 'formula',
                title: '2. Tính giá trị lát cắt S-T P₀ | P̄₀ và áp dụng Hệ quả Định lý 1',
                formula: String.raw`\begin{aligned}
P_0 &= \{A, C\} \ni S, \qquad \overline{P_0} = \{B, D, E, Z\} \ni T \\
E(P_0 \mid \overline{P_0}) &= \{ (A, B),\ (C, D),\ (C, E) \} \\
\mathrm{val}(P_0 \mid \overline{P_0}) &= c(A, B) + c(C, D) + c(C, E) = 5 + 3 + 1 = 9 = \mathrm{val}(f')
\end{aligned}`,
                condition: String.raw`Theo **Hệ quả của Định lý 1** (Trang 4–5): vì tồn tại luồng hợp lệ $f'$ và lát cắt $S$-$T$ $P_0 \mid \overline{P_0}$ thỏa $\mathrm{val}(f') = \mathrm{val}(P_0 \mid \overline{P_0}) = 9$, suy ra $f'$ là **luồng cực đại** ($\max_f \mathrm{val}(f) = 9$) và $P_0 \mid \overline{P_0}$ là **lát cắt $S$-$T$ nhỏ nhất** ($\min_P \mathrm{val}(P \mid \overline{P}) = 9$).`,
              },
            ],
            pitfalls: [
              String.raw`Quên kiểm tra $f'$ là luồng hợp lệ (bảo toàn luồng & không vượt thông lượng) trước khi áp dụng Hệ quả Định lý 1 — trong bài thi Tự luận bước kiểm chứng này thường chiếm điểm riêng.`,
              String.raw`Quên khẳng định rõ $S \in P_0$ và $T \in \overline{P_0}$ để chứng tỏ $P_0 \mid \overline{P_0}$ là lát cắt $S$-$T$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nhớ chính xác $E(P \mid \overline{P}) = \{(A, B) \in E : A \in P, B \in \overline{P}\}$ và $\mathrm{val}(P \mid \overline{P}) = \sum_{e \in E(P \mid \overline{P})} c(e)$ (chỉ tính cạnh thuận từ $P$ sang $\overline{P}$).`,
          String.raw`Phân biệt lát cắt bất kỳ với **lát cắt $S$-$T$** (điều kiện bắt buộc: $S \in P$ và $T \in \overline{P}$).`,
          String.raw`Thuộc phát biểu và tự chứng minh được **Định lý 1**: $\mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P})$ với mọi luồng $f$ và mọi lát cắt $S$-$T$ $P \mid \overline{P}$.`,
          String.raw`Nắm rõ điều kiện dấu bằng của Định lý 1: mọi cạnh thuận $P \to \overline{P}$ bão hòa ($f = c$) và mọi cạnh ngược $\overline{P} \to P$ có $f = 0$.`,
          String.raw`Biết vận dụng **Hệ quả** (Trang 4–5): chỉ cần chỉ ra $\mathrm{val}(f_0) = \mathrm{val}(P_0 \mid \overline{P_0})$ là chứng minh xong đồng thời $f_0$ cực đại và $P_0 \mid \overline{P_0}$ cực tiểu.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w9-fc7',
            question: String.raw`Tập cạnh $E(P \mid \overline{P})$ và giá trị $\mathrm{val}(P \mid \overline{P})$ của lát cắt $P \mid \overline{P}$ được định nghĩa thế nào?`,
            answer: String.raw`$E(P \mid \overline{P}) := \{(A, B) \in E : A \in P,\ B \in \overline{P}\}$ và $\mathrm{val}(P \mid \overline{P}) := \sum_{e \in E(P \mid \overline{P})} c(e)$ (chỉ cộng thông lượng các cạnh đi từ $P$ sang $\overline{P}$, bỏ qua cạnh đi ngược từ $\overline{P}$ vào $P$).`,
            tag: 'Lát cắt',
          },
          {
            id: 'mth00050-w9-fc8',
            question: String.raw`Khi nào lát cắt $P \mid \overline{P}$ được gọi là **lát cắt $S$-$T$**?`,
            answer: String.raw`Khi đỉnh nguồn $S \in P$ và đỉnh thu $T \in \overline{P}$ (tức $S \in P$ và $T \notin P$).`,
            tag: 'Lát cắt S-T',
          },
          {
            id: 'mth00050-w9-fc9',
            question: String.raw`Phát biểu Định lý 1 (Trang 4) về quan hệ giữa luồng và lát cắt $S$-$T$.`,
            answer: String.raw`Với mọi luồng $f$ và mọi lát cắt $S$-$T$ $P \mid \overline{P}$, ta luôn có $\mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P})$.`,
            tag: 'Định lý 1',
          },
          {
            id: 'mth00050-w9-fc10',
            question: String.raw`Phát biểu Hệ quả của Định lý 1 (Trang 4–5).`,
            answer: String.raw`Nếu luồng $f_0$ và lát cắt $S$-$T$ $P_0 \mid \overline{P_0}$ thỏa $\mathrm{val}(f_0) = \mathrm{val}(P_0 \mid \overline{P_0})$, thì $f_0$ là **luồng cực đại** và $P_0 \mid \overline{P_0}$ là **lát cắt $S$-$T$ cực tiểu**.`,
            tag: 'Hệ quả',
          },
          {
            id: 'mth00050-w9-fc11',
            question: String.raw`Vì sao trong Ví dụ 3 lát cắt $P' = \{C, D\}$ có $\mathrm{val}(P' \mid \overline{P'}) = 7 < 9 = \max_f \mathrm{val}(f)$ mà không mâu thuẫn Định lý 1?`,
            answer: String.raw`Vì đỉnh nguồn $A \notin P'$, nên $P' \mid \overline{P'}$ **không phải là lát cắt $S$-$T$**. Định lý 1 chỉ áp dụng cho lát cắt $S$-$T$ ($S \in P$ và $T \in \overline{P}$).`,
            tag: 'Ví dụ 3',
          },
          {
            id: 'mth00050-w9-fc12',
            question: String.raw`Điều kiện cần và đủ để $\mathrm{val}(f) = \mathrm{val}(P \mid \overline{P})$ đối với một luồng $f$ và lát cắt $S$-$T$ $P \mid \overline{P}$ là gì?`,
            answer: String.raw`Mọi cạnh thuận $e \in E(P \mid \overline{P})$ đều bão hòa ($f(e) = c(e)$) **và** mọi cạnh ngược $e \in E(\overline{P} \mid P)$ đều mang luồng bằng $0$ ($f(e) = 0$).`,
            tag: 'Điều kiện dấu bằng',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: Đồ thị thặng dư & Thuật toán Ford-Fulkerson (Tăng luồng)
      // =========================================================================
      {
        id: 'MTH00050-w9-t3',
        title: '3. Đồ thị thặng dư & Thuật toán Ford-Fulkerson (Tăng luồng)',
        summary:
          'Xây dựng đồ thị thặng dư G_f (cạnh thuận c(e) - f(e), cạnh ngược f(e), xóa cạnh trọng số 0), quy trình thuật toán Ford-Fulkerson, cập nhật luồng theo đường tăng luồng p, trích xuất lát cắt cực tiểu khi dừng, định lý tính dừng và độ phức tạp thời gian O(|E| · max val(f)).',
        keywords: [
          'ford-fulkerson',
          'thuật toán tăng luồng',
          'đồ thị thặng dư',
          'cạnh thuận',
          'cạnh ngược',
          'cạnh nghịch',
          'đường tăng luồng',
          'thu hồi luồng',
          'tính dừng',
          'độ phức tạp',
          'max-flow min-cut',
          'G_f',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: String.raw`Ý tưởng & 3.1. Xây dựng Đồ thị thặng dư $G_f$ (Trang 5–6)`,
            items: [
              String.raw`**Ý tưởng Ford-Fulkerson (Trang 5):** Với luồng $f$ hiện có trong mạng $G$, tìm đường đi $p$ từ $S$ đến $T$ thông qua **"thông lượng còn dư"** (đẩy thêm theo cạnh thuận) hoặc **"thu hồi"** một phần luồng của $f$ (đi ngược qua cạnh nghịch), sau đó làm tăng $f$ dọc theo $p$.`,
              String.raw`**Tập đỉnh của $G_f$:** Giữ nguyên tập đỉnh $V$ của $G$.`,
              String.raw`**Tập cạnh và trọng số của $G_f$:** Với mỗi cạnh gốc $e = (A, B) \in E$, ta thêm vào $G_f$: (1) **cạnh thuận** $e = (A, B)$ có trọng số $c(e) - f(e)$, và (2) **cạnh ngược (cạnh nghịch)** $\bar{e} = (B, A)$ có trọng số $f(e)$.`,
              String.raw`**Quy tắc loại bỏ:** Xóa đi tất cả các cạnh có trọng số bằng $0$ (tức cạnh bão hòa $f(e) = c(e)$ không có cạnh thuận; cạnh có $f(e) = 0$ không có cạnh ngược).`,
            ],
          },
          {
            type: 'formula',
            title: 'Thuật toán Ford-Fulkerson — Quy tắc cập nhật luồng f\' (Trang 6–7)',
            formula: String.raw`\begin{aligned}
\mathrm{val}(p) &= \min_{a \in p} w_{G_f}(a) \quad (\text{bottleneck along augmenting path } p) \\[4pt]
f'(e) &= \begin{cases}
f(e) + p(e) & \text{if forward edge } e \in p \text{ in } G_f \\
f(e) - p(\bar{e}) & \text{if backward edge } \bar{e} \in p \text{ in } G_f \\
f(e) & \text{if neither } e \text{ nor } \bar{e} \text{ lies on } p
\end{cases} \\[4pt]
\mathrm{val}(f') &= \mathrm{val}(f) + \mathrm{val}(p)
\end{aligned}`,
            condition: String.raw`Ở đây $p(e) = p(\bar{e}) = \mathrm{val}(p) > 0$ là lượng tăng luồng trên mọi cung của đường đi $p$ từ $S$ đến $T$ trong $G_f$. Khởi tạo từ một luồng $f$ bất kỳ (thường chọn $f \equiv 0$).`,
          },
          {
            type: 'diagram',
            title: 'Lưu đồ Thuật toán Ford-Fulkerson (Trang 7)',
            mermaid: `flowchart TD
  Start["Khoi tao luong f bat ky (thuong f = 0)"] --> B1["Buoc 1: Xay dung do thi thang du G_f"]
  B1 --> B2["Buoc 2: Tim duong di p tu S den T trong G_f"]
  B2 --> Check{"Co ton tai duong p?"}
  Check -->|"Truong hop 1: Khong ton tai p"| Done["Tra ve luong cuc dai f; Dat P = tap dinh toi duoc tu S trong G_f -> val(P | P_bar) = val(f)"]
  Check -->|"Truong hop 2: Ton tai p"| Update["Tinh val(p) = min trong so tren p; Cap nhat f'(e) = f(e)+val(p) (thuan) hoac f(e)-val(p) (nghich)"]
  Update --> Loop["Gan f := f' (val(f') = val(f) + val(p))"]
  Loop --> B1`,
          },
          {
            type: 'table',
            title: 'Các Ghi chú, Định lý tính dừng & Độ phức tạp thời gian (Trang 7)',
            headers: ['Kết quả trong bài giảng (Trang 7)', 'Phát biểu & Công thức chính xác'],
            rows: [
              [
                '**Ghi chú 1 — Độ tăng giá trị luồng**',
                String.raw`Sau mỗi bước tăng luồng qua đường $p$: $\mathrm{val}(f') = \mathrm{val}(f) + \mathrm{val}(p)$.`,
              ],
              [
                '**Ghi chú 2 — Trích xuất lát cắt cực tiểu khi dừng (Trường hợp 1)**',
                String.raw`Khi không tồn tại đường đi từ $S$ đến $T$ trong $G_f$, đặt $P$ gồm $S$ và tất cả các đỉnh có đường đi từ $S$ trong $G_f$ thì chứng minh được $\mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f)$ $\implies$ $f$ là **luồng cực đại** và $P \mid \overline{P}$ là **lát cắt $S$-$T$ nhỏ nhất**.`,
              ],
              [
                '**Định lý — Tính dừng hữu hạn**',
                String.raw`Nếu mạng $G = (V, E)$ có trọng số là các **số nguyên dương** và luồng khởi tạo có giá trị **nguyên dương** *(cũng đúng với khởi tạo nguyên không âm như $f \equiv 0$)*, thì thuật toán Ford-Fulkerson sẽ **dừng sau hữu hạn bước**.`,
              ],
              [
                '**Độ phức tạp thời gian**',
                String.raw`$O\left(|E| \cdot \max_{f} \mathrm{val}(f)\right)$`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Vì sao cần "cạnh ngược" trong đồ thị thặng dư $G_f$?`,
              content: String.raw`[Gợi ý tư duy] Nếu chỉ tìm đường đi qua các cạnh thuận còn dư (tham lam thuần túy), ta có thể lỡ "chiếm nhầm" một ống quan trọng và bị kẹt ở luồng chưa cực đại — đúng như luồng $f$ ($\mathrm{val}(f) = 7$) ở Ví dụ 4, nơi mọi đường chỉ dùng cạnh thuận từ $A$ đến $Z$ đều đã bị chặn! Cạnh ngược $(D, B)$ trọng số $f(B, D) = 5$ đóng vai trò **nút "Undo / Rút lại luồng"**: ta đẩy thêm $2$ đơn vị từ $A \to C \to D$, đồng thời **rút bớt $2$ đơn vị** đang đi trên $B \to D$ để chuyển hướng nó sang $B \to E \to Z$. Nhờ nút "Undo" này, Ford-Fulkerson luôn sửa sai được mọi lựa chọn tham lam trước đó để đạt luồng cực đại thực sự!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Vì sao độ phức tạp là $O(|E| \cdot \max_f \mathrm{val}(f))$ (giả đa thức)?`,
              content: String.raw`[Gợi ý tư duy] Khi mọi thông lượng $c(e)$ là số nguyên, ở mỗi bước tăng luồng thì $\mathrm{val}(p) \ge 1$ là số nguyên dương, nên giá trị luồng tăng ít nhất $1$ đơn vị sau mỗi lần lặp. Do đó số vòng lặp tối đa không vượt quá $\max_f \mathrm{val}(f)$. Mỗi vòng lặp dựng/duyệt $G_f$ bằng DFS hoặc BFS tốn $O(|V| + |E|) = O(|E|)$ (trên mạng liên thông từ $S$). Nhân lại được $O(|E| \cdot \max_f \mathrm{val}(f))$. Lưu ý: nếu chọn đường $p$ bất cẩn trên mạng có thông lượng rất lớn (ví dụ $10^9$), số bước có thể rất lớn — đây là lý do tính dừng cần giả thiết nguyên và độ phức tạp phụ thuộc vào giá trị $\max_f \mathrm{val}(f)$!`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: String.raw`Chứng minh Ghi chú 2 (Trang 7): Khi thuật toán dừng, $\mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f)$ (Định lý Max-Flow Min-Cut)`,
              content: String.raw`Giả sử thuật toán Ford-Fulkerson dừng ở **Trường hợp 1**, tức không tồn tại đường đi có hướng từ $S$ đến $T$ trong đồ thị thặng dư $G_f$. Đặt $P := \{S\} \cup \{v \in V : \text{there is a directed path } S \to \cdots \to v \text{ in } G_f\}$ (tập gồm $S$ và tất cả các đỉnh có đường đi từ $S$ trong $G_f$) và $\overline{P} = V \setminus P$.`,
            },
            {
              type: 'bullets',
              title: '4 bước suy luận chặt chẽ',
              items: [
                String.raw`**Bước 1 ($P \mid \overline{P}$ là lát cắt $S$-$T$):** Hiển nhiên $S \in P$. Vì không có đường đi từ $S$ đến $T$ trong $G_f$ nên $T \notin P \implies T \in \overline{P}$. Do đó $P \mid \overline{P}$ là một lát cắt $S$-$T$.`,
                String.raw`**Bước 2 (Mọi cạnh thuận $e = (X, Y) \in E(P \mid \overline{P})$ đều bão hòa $f(e) = c(e)$):** Phản chứng, giả sử $f(X, Y) < c(X, Y)$. Khi đó $c(X, Y) - f(X, Y) > 0$, nên cạnh thuận $(X, Y)$ tồn tại trong $G_f$. Vì $X \in P$ (có đường đi từ $S$ tới $X$ trong $G_f$), nối thêm cạnh $(X, Y)$ ta có đường đi từ $S$ tới $Y$ trong $G_f \implies Y \in P$, mâu thuẫn với $Y \in \overline{P}$! Vậy $f(e) = c(e)$ với mọi $e \in E(P \mid \overline{P})$.`,
                String.raw`**Bước 3 (Mọi cạnh ngược $e = (Y, X) \in E(\overline{P} \mid P)$ đều có $f(e) = 0$):** Phản chứng, giả sử $f(Y, X) > 0$. Khi đó trong $G_f$ tồn tại cạnh ngược $\bar{e} = (X, Y)$ có trọng số $f(Y, X) > 0$. Vì $X \in P$, đi tiếp qua $(X, Y)$ ta đến được $Y$ trong $G_f \implies Y \in P$, mâu thuẫn với $Y \in \overline{P}$! Vậy $f(e) = 0$ với mọi $e \in E(\overline{P} \mid P)$.`,
                String.raw`**Bước 4 (Kết luận):** Thay kết quả Bước 2 và Bước 3 vào đẳng thức từ chứng minh Định lý 1: $\mathrm{val}(f) = \sum_{e \in E(P \mid \overline{P})} f(e) - \sum_{e \in E(\overline{P} \mid P)} f(e) = \sum_{e \in E(P \mid \overline{P})} c(e) - 0 = \mathrm{val}(P \mid \overline{P})$. Theo Hệ quả Định lý 1, $f$ là **luồng cực đại** và $P \mid \overline{P}$ là **lát cắt $S$-$T$ nhỏ nhất**!`,
              ],
            },
            {
              type: 'text',
              title: 'Giải thích nhanh Định lý tính dừng & Độ phức tạp thời gian (Trang 7)',
              content: String.raw`Khi mọi thông lượng $c(e)$ và luồng khởi tạo $f_0$ đều là số nguyên (không âm), bằng quy nạp theo từng vòng lặp: mọi trọng số trong $G_f$ ($c(e) - f(e)$ và $f(e)$) đều là số nguyên dương (sau khi xóa cạnh $0$), nên $\mathrm{val}(p) = \min_{a \in p} w_{G_f}(a) \ge 1$ là số nguyên dương. Do đó $\mathrm{val}(f') = \mathrm{val}(f) + \mathrm{val}(p) \ge \mathrm{val}(f) + 1$ và $f'$ vẫn nguyên. Mặt khác, theo Định lý 1, $\mathrm{val}(f)$ bị chặn trên bởi một số hữu hạn (chẳng hạn $\mathrm{val}(\{S\} \mid V \setminus \{S\}) = \sum_{A \in \mathrm{Out}(S)} c(S, A)$). Vì vậy thuật toán phải dừng sau tối đa $\max_f \mathrm{val}(f)$ lần lặp. Mỗi lần lặp dựng $G_f$ và tìm đường $S \to T$ mất $O(|E|)$, cho tổng độ phức tạp $O(|E| \cdot \max_f \mathrm{val}(f))$.`,
            },
          ],
          patterns: [
            {
              signal: String.raw`Đề yêu cầu vẽ / liệt kê đồ thị thặng dư $G_f$ từ mạng $G$ và luồng $f$ cho trước.`,
              method: String.raw`Xét lần lượt từng cạnh gốc $e = (u, v)$: nếu $c(e) - f(e) > 0$ thì vẽ cung thuận $(u, v)$ trọng số $c(e) - f(e)$; nếu $f(e) > 0$ thì vẽ cung ngược $(v, u)$ trọng số $f(e)$; tuyệt đối KHÔNG vẽ cung trọng số $0$.`,
              note: String.raw`Mẹo kiểm tra nhanh: với mỗi cạnh gốc $e$, tổng trọng số của cung thuận và cung ngược trong $G_f$ luôn đúng bằng $c(e)$!`,
            },
            {
              signal: String.raw`Đề yêu cầu cập nhật luồng $f' = f + p$ dọc theo một đường tăng luồng $p$ trong $G_f$.`,
              method: String.raw`Tính $\mathrm{val}(p) = \min$ trọng số các cung trên $p$. Trên đồ thị gốc $G$: cung nào của $p$ cùng chiều cạnh gốc thì **cộng** $\mathrm{val}(p)$, cung nào ngược chiều cạnh gốc thì **trừ** $\mathrm{val}(p)$, cạnh không thuộc $p$ giữ nguyên.`,
              note: String.raw`Kiểm tra ngay sau cập nhật: $\mathrm{val}(f')$ phải tăng đúng bằng $\mathrm{val}(f) + \mathrm{val}(p)$ và mọi đỉnh trung gian vẫn bảo toàn luồng!`,
            },
            {
              signal: String.raw`Đề Tự luận yêu cầu "Tìm luồng cực đại và một lát cắt $S$-$T$ nhỏ nhất bằng thuật toán Ford-Fulkerson".`,
              method: String.raw`Khởi tạo $f = 0$ (hoặc luồng đề cho), lặp bước tìm đường tăng luồng $p$ và cập nhật cho đến khi $T$ không còn tới được từ $S$ trong $G_f$. Khi dừng, lấy $P =$ tập các đỉnh tới được từ $S$ trong $G_f$, ghi rõ $E(P \mid \overline{P})$ và kiểm chứng $\mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f)$.`,
              note: String.raw`Bắt buộc trình bày rõ từng đường tăng luồng $p_k$, giá trị $\mathrm{val}(p_k)$, và kiểm chứng $\mathrm{val}(f) = \mathrm{val}(P \mid \overline{P})$ để ăn trọn điểm Tự luận.`,
            },
            {
              signal: String.raw`Đề Trắc nghiệm / Trả lời ngắn hỏi điều kiện dừng hoặc độ phức tạp thời gian của Ford-Fulkerson.`,
              method: String.raw`Điều kiện dừng hữu hạn: trọng số cạnh $c(e)$ và luồng khởi tạo nguyên dương (hoặc nguyên không âm). Độ phức tạp thời gian: $O(|E| \cdot \max_f \mathrm{val}(f))$.`,
              note: String.raw`Cẩn thận phân biệt với các thuật toán đồ thị khác (không phải $O(|V|^2)$ hay $O(|E| \log |V|)$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w9-ex7',
            title: 'Ví dụ 4 (Trang 5–6) — Thực thi Ford-Fulkerson từ luồng f (val = 7) đến cực đại f\' (val = 9) & tìm lát cắt cực tiểu',
            difficulty: 'medium',
            problem: String.raw`Xét mạng $G = (V, E)$ trong Ví dụ 1 (nguồn $A$, thu $Z$) cùng luồng khởi tạo $f$ như Ví dụ 2 ($\mathrm{val}(f) = 7$):
$$(A, B): 5, 5; \quad (A, C): 5, 2; \quad (B, D): 6, 5; \quad (B, E): 3, 0;$$
$$(C, D): 3, 1; \quad (C, E): 1, 1; \quad (D, Z): 6, 6; \quad (E, Z): 6, 1.$$
Thực hiện thuật toán Ford-Fulkerson:
a) Dựng đồ thị thặng dư $G_f$ (Bước 1).
b) Tìm đường tăng luồng $p$ từ $A$ đến $Z$ trong $G_f$ (Bước 2) và cập nhật luồng $f' = f + p$ (Bước 3).
c) Lặp lại Bước 1 với $G_{f'}$ để kiểm tra điều kiện dừng, kết luận luồng cực đại và trích xuất lát cắt $S$-$T$ nhỏ nhất.`,
            thinkingSteps: [
              String.raw`Bước 1 (Dựng $G_f$): Với từng cạnh trong $8$ cạnh gốc, tính cạnh thuận $c(e) - f(e)$ và cạnh ngược $f(e)$, bỏ mọi cạnh có trọng số bằng $0$ (thu được đúng $12$ cung có hướng).`,
              String.raw`Bước 2 (Tìm đường $p$ trong $G_f$): Xuất phát từ $A$, chỉ có duy nhất cung $(A, C): 3$ đi ra. Từ $C$ đi theo $(C, D): 2$; từ $D$ không ra thẳng $Z$ được (vì $(D, Z)$ đã bão hòa) nên **đi lùi** qua cạnh ngược $(D, B): 5$; từ $B$ đi $(B, E): 3$; từ $E$ đi $(E, Z): 5$. Lấy giá trị nhỏ nhất trên $5$ cung.`,
              String.raw`Bước 3 (Cập nhật $f'$): Cộng $2$ vào các cạnh thuận $(A, C), (C, D), (B, E), (E, Z)$ và **trừ $2$** khỏi cạnh gốc $(B, D)$ (do $p$ đi qua cạnh ngược $(D, B)$).`,
              String.raw`Bước 4 (Kiểm tra $G_{f'}$): Từ $A$ trong $G_{f'}$, liệt kê tập đỉnh tới được $P$. Nếu $Z \notin P$ thì dừng và dùng $P \mid \overline{P}$ chứng nhận cực đại!`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`1. Bước 1 — Lập danh sách đủ 12 cung của đồ thị thặng dư $G_f$ (Trang 5)`,
                headers: [String.raw`Cạnh gốc $e$`, String.raw`$c(e), f(e)$`, String.raw`Cạnh thuận $e$: $c(e) - f(e)$`, String.raw`Cạnh ngược $\bar{e}$: $f(e)$`],
                rows: [
                  [String.raw`$(A, B)$`, String.raw`$5, 5$`, String.raw`$0$ (xóa)`, String.raw`$(B, A): 5$`],
                  [String.raw`$(A, C)$`, String.raw`$5, 2$`, String.raw`$(A, C): 3$`, String.raw`$(C, A): 2$`],
                  [String.raw`$(B, D)$`, String.raw`$6, 5$`, String.raw`$(B, D): 1$`, String.raw`$(D, B): 5$`],
                  [String.raw`$(B, E)$`, String.raw`$3, 0$`, String.raw`$(B, E): 3$`, String.raw`$0$ (xóa)`],
                  [String.raw`$(C, D)$`, String.raw`$3, 1$`, String.raw`$(C, D): 2$`, String.raw`$(D, C): 1$`],
                  [String.raw`$(C, E)$`, String.raw`$1, 1$`, String.raw`$0$ (xóa)`, String.raw`$(E, C): 1$`],
                  [String.raw`$(D, Z)$`, String.raw`$6, 6$`, String.raw`$0$ (xóa)`, String.raw`$(Z, D): 6$`],
                  [String.raw`$(E, Z)$`, String.raw`$6, 1$`, String.raw`$(E, Z): 5$`, String.raw`$(Z, E): 1$`],
                ],
              },
              {
                type: 'diagram',
                title: 'Đồ thị thặng dư G_f (nét liền = cạnh thuận c-f, nét đứt = cạnh ngược f)',
                mermaid: `flowchart LR
  B(("B")) -.->|"5"| A(("A"))
  A -->|"3"| C(("C"))
  C -.->|"2"| A
  B -->|"1"| D(("D"))
  D -.->|"5"| B
  B -->|"3"| E(("E"))
  C -->|"2"| D
  D -.->|"1"| C
  E -.->|"1"| C
  Z(("Z")) -.->|"6"| D
  E -->|"5"| Z
  Z -.->|"1"| E`,
              },
              {
                type: 'formula',
                title: '2. Bước 2 & Bước 3 — Đường tăng luồng p và cập nhật f\' = f + p (Trang 6)',
                formula: String.raw`\begin{aligned}
p &: A \xrightarrow{3} C \xrightarrow{2} D \xrightarrow{5} B \xrightarrow{3} E \xrightarrow{5} Z \\
\mathrm{val}(p) &= \min\{3, 2, 5, 3, 5\} = 2 \\[4pt]
f'(A, C) &= 2 + 2 = 4, \quad f'(C, D) = 1 + 2 = 3, \quad f'(B, D) = 5 - 2 = 3, \\
f'(B, E) &= 0 + 2 = 2, \quad f'(E, Z) = 1 + 2 = 3 \\
f'(A, B) &= 5, \quad f'(C, E) = 1, \quad f'(D, Z) = 6 \quad (\text{unchanged}) \\[4pt]
\mathrm{val}(f') &= \mathrm{val}(f) + \mathrm{val}(p) = 7 + 2 = 9
\end{aligned}`,
                condition: String.raw`Chú ý cạnh $(D, B)$ trên đường $p$ là cạnh nghịch ứng với cạnh gốc $(B, D)$, nên ta **giảm** $f(B, D)$ từ $5$ xuống $3$ ("thu hồi" $2$ đơn vị luồng).`,
              },
              {
                type: 'diagram',
                title: 'Luồng f\' thu được sau khi cập nhật (Trang 6 — nhãn cạnh: c(e), f\'(e))',
                mermaid: `flowchart LR
  A(("A (S)")) -->|"5, 5"| B(("B"))
  A -->|"5, 4"| C(("C"))
  B -->|"6, 3"| D(("D"))
  B -->|"3, 2"| E(("E"))
  C -->|"3, 3"| D
  C -->|"1, 1"| E
  D -->|"6, 6"| Z(("Z (T)"))
  E -->|"6, 3"| Z`,
              },
              {
                type: 'bullets',
                title: String.raw`3. Lặp lại Bước 1 trên $G_{f'}$ — Dừng thuật toán & trích xuất lát cắt cực tiểu`,
                items: [
                  String.raw`**Các cung rời $A$ trong $G_{f'}$:** Cạnh $(A, B)$ đã bão hòa ($5 - 5 = 0$, không còn cung thuận); cạnh $(A, C)$ còn cung thuận $(A, C)$ trọng số $5 - 4 = 1 > 0$. Vậy từ $A$ đi được sang $C$.`,
                  String.raw`**Các cung rời $C$ trong $G_{f'}$:** Cả hai cạnh thuận $(C, D)$ ($3 - 3 = 0$) và $(C, E)$ ($1 - 1 = 0$) đều đã bão hòa; chỉ còn duy nhất cung ngược $(C, A)$ trọng số $4$ quay lại $A$.`,
                  String.raw`**Kết luận Trường hợp 1:** Tập đỉnh có đường đi từ $A$ trong $G_{f'}$ là $P = \{A, C\}$. Vì $Z \notin P$, **không tồn tại đường đi từ $A$ đến $Z$ trong $G_{f'}$** $\implies$ thuật toán dừng và trả về luồng cực đại $f'$ có $\mathrm{val}(f') = 9$.`,
                  String.raw`**Lát cắt $S$-$T$ nhỏ nhất tương ứng:** $P \mid \overline{P} = \{A, C\} \mid \{B, D, E, Z\}$, với $E(P \mid \overline{P}) = \{(A, B), (C, D), (C, E)\}$ và $\mathrm{val}(P \mid \overline{P}) = 5 + 3 + 1 = 9 = \mathrm{val}(f')$.`,
                ],
              },
            ],
            pitfalls: [
              String.raw`Cộng nhầm $2$ vào $f(B, D)$ thành $5 + 2 = 7$ (vượt cả $c(B, D) = 6$!) thay vì trừ $2$ khi đường tăng luồng đi qua cạnh ngược $(D, B)$.`,
              String.raw`Nhầm rằng sau khi cập nhật xong $f'$ là dừng ngay mà không kiểm tra lại $G_{f'}$ để chứng minh không còn đường đi từ $A$ đến $Z$.`,
            ],
          },
          {
            id: 'mth00050-w9-ex8',
            title: 'Giải đáp Câu hỏi Trang 3 — Tìm luồng cực đại cho mạng Ví dụ 1 khởi tạo từ luồng không f = 0',
            difficulty: 'medium',
            problem: String.raw`**Câu hỏi (Trang 3):** Tìm luồng cực đại trong mạng ở Ví dụ 1 (đỉnh nguồn $A$, đỉnh thu $Z$; thông lượng $c(A, B) = 5$, $c(A, C) = 5$, $c(B, D) = 6$, $c(B, E) = 3$, $c(C, D) = 3$, $c(C, E) = 1$, $c(D, Z) = 6$, $c(E, Z) = 6$) bằng thuật toán Ford-Fulkerson bắt đầu từ luồng khởi tạo $f_0 \equiv 0$.`,
            thinkingSteps: [
              String.raw`Bước 1: Khởi tạo $f_0(e) = 0$ với mọi $e \in E$ ($\mathrm{val}(f_0) = 0$).`,
              String.raw`Bước 2: Ở mỗi vòng lặp, ưu tiên chọn đường tăng luồng ngắn nhất (ít cạnh nhất) từ $A$ đến $Z$ trong đồ thị thặng dư hiện hành $G_f$, tính bottleneck $\mathrm{val}(p)$, rồi cập nhật luồng.`,
              String.raw`Bước 3: Sau $3$ bước dùng cạnh thuận ta sẽ tái tạo đúng luồng $f$ ($\mathrm{val} = 7$) của Ví dụ 2; bước thứ $4$ bắt buộc sử dụng cạnh ngược $(D, B)$ để tăng lên $9$.`,
              String.raw`Bước 4: Kiểm tra tập đỉnh tới được từ $A$ trong $G_{f_4}$ để khẳng định thuật toán dừng và đối chiếu lát cắt $S$-$T$ nhỏ nhất.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: String.raw`Bảng theo dõi trọn vẹn 4 bước tăng luồng từ $f_0 \equiv 0$`,
                headers: ['Vòng lặp', String.raw`Đường tăng luồng $p$ trong $G_f$ (kèm trọng số)`, String.raw`$\mathrm{val}(p)$`, 'Cập nhật luồng', String.raw`$\mathrm{val}(f)$ mới`],
                rows: [
                  [
                    'Khởi tạo',
                    '—',
                    '—',
                    String.raw`$f_0(e) = 0\ \forall e \in E$`,
                    String.raw`$0$`,
                  ],
                  [
                    'Bước 1',
                    String.raw`$A \xrightarrow{5} B \xrightarrow{6} D \xrightarrow{6} Z$ (toàn cạnh thuận)`,
                    String.raw`$5$`,
                    String.raw`$f_1(A, B)=5,\ f_1(B, D)=5,\ f_1(D, Z)=5$`,
                    String.raw`$5$`,
                  ],
                  [
                    'Bước 2',
                    String.raw`$A \xrightarrow{5} C \xrightarrow{3} D \xrightarrow{1} Z$ (toàn cạnh thuận)`,
                    String.raw`$1$`,
                    String.raw`$f_2(A, C)=1,\ f_2(C, D)=1,\ f_2(D, Z)=6$`,
                    String.raw`$6$`,
                  ],
                  [
                    'Bước 3',
                    String.raw`$A \xrightarrow{4} C \xrightarrow{1} E \xrightarrow{6} Z$ (toàn cạnh thuận)`,
                    String.raw`$1$`,
                    String.raw`$f_3(A, C)=2,\ f_3(C, E)=1,\ f_3(E, Z)=1$ *(khớp đúng $f$ ở Ví dụ 2!)*`,
                    String.raw`$7$`,
                  ],
                  [
                    'Bước 4',
                    String.raw`$A \xrightarrow{3} C \xrightarrow{2} D \xrightarrow{5} B \xrightarrow{3} E \xrightarrow{5} Z$ *(dùng cạnh ngược $(D, B)$!)*`,
                    String.raw`$2$`,
                    String.raw`$f_4(A, C)=4,\ f_4(C, D)=3,\ f_4(B, D)=3,\ f_4(B, E)=2,\ f_4(E, Z)=3$`,
                    String.raw`$9$`,
                  ],
                ],
              },
              {
                type: 'formula',
                title: 'Kết quả luồng cực đại f₄ và kiểm chứng dừng ở Bước 5',
                formula: String.raw`\begin{aligned}
f_4(A, B) &= 5, \quad f_4(A, C) = 4, \quad f_4(B, D) = 3, \quad f_4(B, E) = 2 \\
f_4(C, D) &= 3, \quad f_4(C, E) = 1, \quad f_4(D, Z) = 6, \quad f_4(E, Z) = 3 \\
P &= \{A, C\}, \quad \overline{P} = \{B, D, E, Z\}, \quad \max_{f} \mathrm{val}(f) = \mathrm{val}(f_4) = \mathrm{val}(P \mid \overline{P}) = 9
\end{aligned}`,
                condition: String.raw`Ở Bước 5, trong $G_{f_4}$ tập đỉnh đi tới được từ $A$ chỉ gồm $P = \{A, C\}$ (không chứa $Z$), nên thuật toán dừng và trả về luồng cực đại có giá trị $9$.`,
              },
            ],
            pitfalls: [
              String.raw`Dừng sớm ở Bước 3 ($\mathrm{val} = 7$) vì không thấy đường đi nào chỉ gồm cạnh thuận từ $A$ đến $Z$, quên mất đường tăng luồng đi qua cạnh ngược $(D, B)$.`,
              String.raw`Trong Bước 2, quên rằng cạnh $(D, Z)$ chỉ còn thông lượng thặng dư $6 - 5 = 1$ (không phải $6$), nên chọn sai bottleneck thành $3$ làm vượt công suất $(D, Z)$.`,
            ],
          },
          {
            id: 'mth00050-w9-ex9',
            title: 'Trắc nghiệm (Ví dụ 4 — Trang 5–6) — Trọng số cung trong G_f và cập nhật cạnh nghịch',
            difficulty: 'medium',
            problem: String.raw`Trong Ví dụ 4 (đồ thị thặng dư $G_f$ ứng với luồng $f$ có $\mathrm{val}(f) = 7$), đường tăng luồng $p : A \to C \to D \to B \to E \to Z$ đi qua cung nghịch $(D, B)$ (ứng với cạnh gốc $(B, D)$ có $c(B, D) = 6,\ f(B, D) = 5$).
Bộ $5$ trọng số tương ứng trên $5$ cung của $p$ trong $G_f$, giá trị $\mathrm{val}(p)$, và giá trị luồng mới $f'(B, D)$ sau khi cập nhật lần lượt là bao nhiêu?`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`Trọng số trên $p$ là $(3, 2, 5, 3, 5)$, $\mathrm{val}(p) = 2$, và $f'(B, D) = 5 - 2 = 3$.`,
                isCorrect: true,
              },
              {
                label: 'B',
                text: String.raw`Trọng số trên $p$ là $(3, 2, 1, 3, 5)$, $\mathrm{val}(p) = 1$, và $f'(B, D) = 5 - 1 = 4$.`,
                isCorrect: false,
              },
              {
                label: 'C',
                text: String.raw`Trọng số trên $p$ là $(3, 2, 5, 3, 5)$, $\mathrm{val}(p) = 2$, và $f'(B, D) = 5 + 2 = 7$.`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`Trọng số trên $p$ là $(2, 1, 5, 0, 1)$, không thể đi qua $(B, E)$ vì $f(B, E) = 0$.`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1: Với từng cung trên $p$, phân biệt đâu là **cạnh thuận** (trọng số $c(e) - f(e)$) và đâu là **cạnh ngược** (trọng số $f(e)$).`,
              String.raw`Bước 2: Tính $\mathrm{val}(p) = \min$ của $5$ trọng số vừa tìm.`,
              String.raw`Bước 3: Áp dụng quy tắc cập nhật Trang 7 cho cạnh nghịch $(D, B)$: $f'(B, D) = f(B, D) - \mathrm{val}(p)$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Tính trọng số từng cung của $p$ trong $G_f$`,
                formula: String.raw`\begin{aligned}
w_{G_f}(A, C) &= c(A, C) - f(A, C) = 5 - 2 = 3 \quad (\text{forward}) \\
w_{G_f}(C, D) &= c(C, D) - f(C, D) = 3 - 1 = 2 \quad (\text{forward}) \\
w_{G_f}(D, B) &= f(B, D) = 5 \quad (\text{backward}) \\
w_{G_f}(B, E) &= c(B, E) - f(B, E) = 3 - 0 = 3 \quad (\text{forward}) \\
w_{G_f}(E, Z) &= c(E, Z) - f(E, Z) = 6 - 1 = 5 \quad (\text{forward})
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '2. Tính bottleneck val(p) và cập nhật f\'(B, D)',
                formula: String.raw`\begin{aligned}
\mathrm{val}(p) &= \min\{3, 2, 5, 3, 5\} = 2 \\
f'(B, D) &= f(B, D) - \mathrm{val}(p) = 5 - 2 = 3
\end{aligned}`,
                condition: String.raw`Chọn đáp án **A**.`,
              },
            ],
            pitfalls: [
              String.raw`Chọn nhầm **B** do lấy nhầm trọng số cạnh ngược $(D, B)$ bằng $c(B, D) - f(B, D) = 6 - 5 = 1$ thay vì $f(B, D) = 5$.`,
              String.raw`Chọn nhầm **C** do cộng $\mathrm{val}(p)$ vào cạnh nghịch thay vì trừ $\mathrm{val}(p)$.`,
              String.raw`Chọn nhầm **D** do đảo ngược công thức giữa cạnh thuận và cạnh ngược.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc lòng cách dựng đồ thị thặng dư $G_f$: cạnh thuận $e$ trọng số $c(e) - f(e)$, cạnh ngược $\bar{e}$ trọng số $f(e)$, xóa mọi cạnh có trọng số $= 0$.`,
          String.raw`Biết tính chính xác giá trị đường tăng luồng $\mathrm{val}(p) = \min_{a \in p} w_{G_f}(a)$.`,
          String.raw`Thuộc quy tắc cập nhật luồng: cộng $\mathrm{val}(p)$ với cạnh thuận, **trừ** $\mathrm{val}(p)$ với cạnh nghịch, và $\mathrm{val}(f') = \mathrm{val}(f) + \mathrm{val}(p)$.`,
          String.raw`Biết cách trích xuất ngay lát cắt $S$-$T$ nhỏ nhất khi thuật toán dừng: đặt $P$ gồm $S$ và tất cả các đỉnh có đường đi từ $S$ trong $G_f$.`,
          String.raw`Tự chứng minh được $\mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f)$ trong Trường hợp 1 (khi $G_f$ không còn đường từ $S$ đến $T$).`,
          String.raw`Nhớ điều kiện dừng hữu hạn (trọng số & luồng khởi tạo nguyên dương/nguyên không âm) và độ phức tạp thời gian $O(|E| \cdot \max_f \mathrm{val}(f))$.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w9-fc13',
            question: String.raw`Cách xây dựng đồ thị thặng dư $G_f$ từ mạng $G = (V, E)$ và luồng $f$ là gì?`,
            answer: String.raw`Giữ nguyên tập đỉnh $V$. Với mỗi cạnh $e = (A, B) \in E$: thêm cạnh thuận $(A, B)$ trọng số $c(e) - f(e)$ và cạnh ngược $(B, A)$ trọng số $f(e)$, sau đó xóa đi tất cả các cạnh có trọng số bằng $0$.`,
            tag: 'Đồ thị thặng dư',
          },
          {
            id: 'mth00050-w9-fc14',
            question: String.raw`Giá trị $\mathrm{val}(p)$ của một đường tăng luồng $p$ từ $S$ đến $T$ trong $G_f$ được xác định thế nào?`,
            answer: String.raw`$\mathrm{val}(p)$ là **trọng số nhỏ nhất** trong tất cả các cạnh nằm trên đường đi $p$ trong $G_f$.`,
            tag: 'Đường tăng luồng',
          },
          {
            id: 'mth00050-w9-fc15',
            question: String.raw`Quy tắc cập nhật luồng $f'$ theo đường tăng luồng $p$ trong thuật toán Ford-Fulkerson là gì?`,
            answer: String.raw`1) $f'(e) = f(e) + p(e)$ nếu $e$ là **cạnh thuận** trên $p$ trong $G_f$; 2) $f'(e) = f(e) - p(\bar{e})$ nếu $\bar{e}$ là **cạnh nghịch** trên $p$ trong $G_f$; các cạnh không thuộc $p$ giữ nguyên. Khi đó $\mathrm{val}(f') = \mathrm{val}(f) + \mathrm{val}(p)$.`,
            tag: 'Cập nhật luồng',
          },
          {
            id: 'mth00050-w9-fc16',
            question: String.raw`Khi thuật toán Ford-Fulkerson dừng (không tồn tại đường đi $S \to T$ trong $G_f$), làm thế nào để chỉ ra ngay lát cắt $S$-$T$ nhỏ nhất?`,
            answer: String.raw`Đặt $P$ là tập hợp gồm $S$ và tất cả các đỉnh có đường đi từ $S$ trong $G_f$, và $\overline{P} = V \setminus P$. Khi đó $P \mid \overline{P}$ là lát cắt $S$-$T$ thỏa $\mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f)$, nên là lát cắt $S$-$T$ nhỏ nhất.`,
            tag: 'Lát cắt nhỏ nhất',
          },
          {
            id: 'mth00050-w9-fc17',
            question: String.raw`Phát biểu Định lý về tính dừng của thuật toán Ford-Fulkerson (Trang 7).`,
            answer: String.raw`Nếu mạng $G = (V, E)$ có trọng số là các **số nguyên dương** và luồng khởi tạo có giá trị **nguyên dương** (cũng đúng với khởi tạo nguyên không âm như $f = 0$), thì thuật toán Ford-Fulkerson sẽ dừng sau hữu hạn bước.`,
            tag: 'Tính dừng',
          },
          {
            id: 'mth00050-w9-fc18',
            question: String.raw`Độ phức tạp thời gian của thuật toán Ford-Fulkerson theo bài giảng Tuần 9 là bao nhiêu?`,
            answer: String.raw`$O\left(|E| \cdot \max_{f} \mathrm{val}(f)\right)$ (mỗi vòng lặp duyệt $G_f$ tốn $O(|E|)$ và với trọng số nguyên, mỗi bước tăng luồng ít nhất $1$ nên có tối đa $\max_f \mathrm{val}(f)$ bước).`,
            tag: 'Độ phức tạp',
          },
          {
            id: 'mth00050-w9-fc19',
            question: String.raw`Vì sao trong đồ thị thặng dư $G_f$ ở Ví dụ 4, cạnh gốc $(B, D)$ (có $c = 6, f = 5$) lại tạo ra hai cung $(B, D): 1$ và $(D, B): 5$?`,
            answer: String.raw`Cung thuận $(B, D)$ có trọng số bằng thông lượng còn dư $c(B, D) - f(B, D) = 6 - 5 = 1$; cung ngược $(D, B)$ có trọng số bằng phần luồng có thể thu hồi $f(B, D) = 5$. Cả hai đều khác $0$ nên đều được giữ lại trong $G_f$.`,
            tag: 'Ví dụ 4',
          },
        ],
      },
    ],
  },
];
