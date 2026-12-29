import type { Chapter } from '../../types/exam';

export const mth00044Part1Chapters: Chapter[] = [
  {
    id: 'MTH00044-c1',
    number: 1,
    title: 'Đại cương về xác suất',
    topics: [
      // =========================================================================
      // TOPIC 1: Biến cố ngẫu nhiên, Quan hệ & Các phép toán trên biến cố
      // =========================================================================
      {
        id: 'MTH00044-c1-t1',
        title: 'Biến cố ngẫu nhiên, Quan hệ & Các phép toán trên biến cố',
        summary:
          'Hệ thống khái niệm phép thử ngẫu nhiên, không gian mẫu, biến cố sơ cấp, các quan hệ kéo theo – tương đương, các phép toán trên biến cố (tổng, tích, hiệu, xung khắc, đối lập, luật De Morgan) và hệ đầy đủ các biến cố.',
        keywords: [
          'phép thử ngẫu nhiên',
          'không gian mẫu',
          'biến cố sơ cấp',
          'biến cố ngẫu nhiên',
          'biến cố chắc chắn',
          'biến cố không thể có',
          'sự kéo theo',
          'sự tương đương',
          'biến cố tổng',
          'biến cố tích',
          'biến cố hiệu',
          'biến cố xung khắc',
          'biến cố đối lập',
          'de morgan',
          'hệ đầy đủ các biến cố',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Phép thử ngẫu nhiên, Không gian mẫu và Biến cố',
            items: [
              '**Phép thử ngẫu nhiên (Random experiment):** Là sự thực hiện một số điều kiện xác định (thí nghiệm cụ thể hay quan sát một hiện tượng nào đó), có thể lặp lại nhiều lần mà kết quả của phép thử ta không xác định trước được.',
              String.raw`**Không gian mẫu (Sample space, hay không gian các biến cố sơ cấp):** Tập hợp tất cả các kết quả có thể xảy ra khi thực hiện phép thử, ký hiệu $\Omega$.`,
              String.raw`**Biến cố / sự kiện sơ cấp (Simple event):** Mỗi kết quả của phép thử ngẫu nhiên $\omega$ ($\omega \in \Omega$).`,
              String.raw`**Biến cố / sự kiện ngẫu nhiên (Event):** Một tập con của không gian mẫu $\Omega$, ký hiệu bằng các chữ cái in hoa $A, B, C, \dots$`,
              String.raw`**Biến cố chắc chắn:** Biến cố luôn xảy ra khi thực hiện phép thử, ký hiệu $\Omega$.`,
              String.raw`**Biến cố không thể có (Empty event):** Biến cố luôn không xảy ra khi thực hiện phép thử, ký hiệu $\emptyset$.`,
            ],
          },
          {
            type: 'table',
            title: 'Ví dụ 1 (Slide bài giảng): Một số phép thử ngẫu nhiên và kết quả tương ứng',
            headers: ['Phép thử ngẫu nhiên', 'Kết quả'],
            rows: [
              ['Tung đồng tiền', 'Mặt sấp, mặt ngửa'],
              ['Điểm thi kết thúc môn', String.raw`$\{0, 1, 2, \dots, 10\}$`],
              ['Nhóm máu của một người', String.raw`$A, B, O, AB$`],
            ],
          },
          {
            type: 'bullets',
            title: '2. Quan hệ giữa các biến cố',
            items: [
              String.raw`**Sự kéo theo ($A \subset B$):** $A$ kéo theo $B$ nếu $A$ xảy ra thì $B$ xảy ra. Ta còn nói $A$ là **biến cố thuận lợi** cho $B$.`,
              String.raw`**Sự tương đương ($A = B$):** $A$ tương đương với $B$ nếu $A$ xảy ra thì $B$ xảy ra và ngược lại (tức $A \subset B$ và $B \subset A$).`,
            ],
          },
          {
            type: 'table',
            title: '3. Tổng hợp các phép toán và quan hệ đặc biệt trên biến cố',
            headers: ['Khái niệm', 'Ký hiệu', 'Ý nghĩa xác suất'],
            rows: [
              [
                'Biến cố tổng (Union)',
                String.raw`$A + B$ hay $A \cup B$`,
                String.raw`Xảy ra nếu $A$ hoặc $B$ xảy ra (có ít nhất một trong hai biến cố xảy ra).`,
              ],
              [
                'Biến cố tích (Intersection)',
                String.raw`$AB$ hay $A \cap B$`,
                String.raw`Xảy ra nếu $A$ và $B$ đồng thời xảy ra.`,
              ],
              [
                'Biến cố hiệu',
                String.raw`$A \setminus B$`,
                String.raw`Xảy ra nếu $A$ xảy ra nhưng $B$ không xảy ra.`,
              ],
              [
                'Biến cố xung khắc (Mutually exclusive)',
                String.raw`$AB = \emptyset$`,
                String.raw`$A$ và $B$ không đồng thời xảy ra. Dãy $A_1, \dots, A_n$ xung khắc từng đôi một nếu $A_i A_j = \emptyset,\ \forall i \neq j$.`,
              ],
              [
                'Biến cố đối lập / bù (Complement)',
                String.raw`$A^c$ (hoặc $\overline{A}$)`,
                String.raw`Xảy ra khi $A$ không xảy ra và ngược lại: $A + A^c = \Omega$, $A A^c = \emptyset$, hay $A^c = \Omega \setminus A$.`,
              ],
            ],
          },
          {
            type: 'formula',
            title: 'Biến cố đối lập và Tính chất (Luật De Morgan)',
            formula: String.raw`\begin{aligned}
A + A^c &= \Omega, \qquad A A^c = \emptyset, \qquad A^c = \Omega \setminus A \\
(A + B)^c &= A^c B^c \\
(AB)^c &= A^c + B^c
\end{aligned}`,
            condition: String.raw`Đúng với mọi biến cố $A, B \subset \Omega$ (lưu ý: trong giáo trình và đề thi, biến cố đối lập của $A$ có thể ký hiệu là $A^c$ hoặc $\overline{A}$).`,
          },
          {
            type: 'formula',
            title: 'Hệ đầy đủ các biến cố (Exhaustive events)',
            formula: String.raw`\begin{cases}
A_i A_j = \emptyset, & \forall i \neq j,\ i, j = \overline{1, n} \\
A_1 + A_2 + \cdots + A_n = \Omega
\end{cases}`,
            condition: String.raw`Dãy $n$ biến cố $A_1, A_2, \dots, A_n$ vừa xung khắc từng đôi một, vừa có tổng phủ kín toàn bộ không gian mẫu $\Omega$.`,
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Phân biệt nhanh: Hai biến cố đối lập vs Hai biến cố xung khắc',
            content: String.raw`[Gợi ý tư duy] Hai biến cố **đối lập** ($A$ và $A^c$) luôn xung khắc ($A A^c = \emptyset$) VÀ tổng bằng $\Omega$ ($A + A^c = \Omega$). Ngược lại, hai biến cố **xung khắc** ($AB = \emptyset$) chưa chắc đã là đối lập vì $A + B$ có thể nhỏ hơn $\Omega$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Dịch trực tiếp ngôn ngữ đời thường sang đại số biến cố',
              content: String.raw`[Gợi ý tư duy] Hãy coi mỗi biến cố là một tập con trên biểu đồ Venn và ánh xạ 1-1 các từ khóa: **"hoặc / ít nhất một"** $\leftrightarrow$ phép **tổng** ($+$ hay $\cup$); **"và / đồng thời / cả hai"** $\leftrightarrow$ phép **tích** ($\cdot$ hay $\cap$); **"nhưng không / chỉ có"** $\leftrightarrow$ phép **hiệu** ($A \setminus B = A B^c$); **"không xảy ra"** $\leftrightarrow$ phép **đối lập** ($A^c$).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hình dung trực quan về Hệ đầy đủ các biến cố',
              content: String.raw`[Gợi ý tư duy] Hãy tưởng tượng không gian mẫu $\Omega$ là một chiếc bánh hình chữ nhật được cắt thành $n$ miếng $A_1, A_2, \dots, A_n$ không chồng lấn lên nhau ($A_i A_j = \emptyset$) và ghép lại vừa khít toàn bộ chiếc bánh ($\sum_{i=1}^n A_i = \Omega$). Khi thực hiện phép thử, chắc chắn xảy ra **đúng một** biến cố trong hệ.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Suy diễn hai đồng nhất thức De Morgan từ định nghĩa biến cố đối lập',
              content: String.raw`Với hai biến cố $A, B \subset \Omega$, ta kiểm tra ý nghĩa logic của từng vế để thấy hai tập hợp luôn đồng nhất:`,
            },
            {
              type: 'bullets',
              title: String.raw`Lập luận hai chiều cho $(A + B)^c$ và $(AB)^c$`,
              items: [
                String.raw`**Chứng minh $(A + B)^c = A^c B^c$:** Kết quả $\omega \in (A + B)^c \iff$ không có biến cố nào trong $A, B$ xảy ra $\iff$ "$A$ không xảy ra" **và** "$B$ không xảy ra" $\iff \omega \in A^c$ và $\omega \in B^c \iff \omega \in A^c B^c$.`,
                String.raw`**Chứng minh $(AB)^c = A^c + B^c$:** Kết quả $\omega \in (AB)^c \iff A$ và $B$ không đồng thời xảy ra $\iff$ có ít nhất một trong hai biến cố không xảy ra $\iff \omega \in A^c$ **hoặc** $\omega \in B^c \iff \omega \in A^c + B^c$.`,
                String.raw`**Mở rộng tự nhiên cho $3$ biến cố:** $(A_1 + A_2 + A_3)^c = A_1^c A_2^c A_3^c$ và $(A_1 A_2 A_3)^c = A_1^c + A_2^c + A_3^c$ — cực kỳ hữu dụng khi rút gọn các phát biểu dạng "không quá 2" hay "cả 3 đều không".`,
              ],
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề cho các biến cố cơ bản $A_1, A_2, \dots, A_n$ và yêu cầu biểu diễn biến cố "có ít nhất một $A_i$ xảy ra".`,
              method: String.raw`Dùng phép tổng $A_1 + A_2 + \cdots + A_n$ (hoặc viết qua đối lập $(A_1^c A_2^c \cdots A_n^c)^c$ khi cần tính xác suất).`,
              note: String.raw`Biến cố đối lập của "ít nhất một" luôn là "không có cái nào" ($A_1^c A_2^c \cdots A_n^c$).`,
            },
            {
              signal:
                'Đề yêu cầu biểu diễn "có không quá $n-1$ biến cố xảy ra" (ví dụ: không quá 2 trong 3 bệnh nhân tử vong).',
              method: String.raw`Lấy biến cố đối lập của "cả $n$ biến cố đều xảy ra": $(A_1 A_2 \cdots A_n)^c = A_1^c + A_2^c + \cdots + A_n^c$.`,
              note: String.raw`Ngắn gọn hơn rất nhiều so với việc liệt kê thủ công mọi trường hợp $0, 1, \dots, n-1$.`,
            },
            {
              signal:
                'Đề yêu cầu biểu diễn "có ít nhất $2$ trong $3$ biến cố xảy ra" hoặc "có đúng $k$ biến cố xảy ra".',
              method: String.raw`Với "ít nhất 2 trong 3": viết gọn $A_1 A_2 + A_1 A_3 + A_2 A_3$; nếu cần các số hạng xung khắc để cộng xác suất, tách rõ từng tổ hợp đủ 3 nhân tử (ví dụ $A_1 A_2 A_3^c + A_1 A_2^c A_3 + A_1^c A_2 A_3 + A_1 A_2 A_3$).`,
              note: String.raw`Lưu ý: $A_1 A_2$, $A_1 A_3$, $A_2 A_3$ **không** xung khắc nhau vì cùng chứa $A_1 A_2 A_3$.`,
            },
            {
              signal:
                String.raw`Đề yêu cầu kiểm tra quan hệ $A \subset B$ hoặc $A = B$ giữa hai biến cố mô tả bằng lời.`,
              method: String.raw`Liệt kê tường minh tập các biến cố sơ cấp $\omega \in \Omega$ thuộc $A$ và thuộc $B$, sau đó so sánh quan hệ bao hàm tập hợp.`,
              note: String.raw`Nếu $A \subset B$ và $B \subset A$ thì kết luận $A = B$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c1-ex1',
            title: 'Ví dụ 2, Ví dụ 3 & Ví dụ 4 — Không gian mẫu, biến cố và quan hệ kéo theo – tương đương (Gieo xúc xắc)',
            difficulty: 'basic',
            problem: String.raw`**Ví dụ 2:** Gieo một lần con xúc xắc. Gọi $\omega_i =$ "mặt trên của xúc xắc có số chấm" $= i$. Hãy viết không gian các biến cố sơ cấp $\Omega$ và biểu diễn dưới dạng tập hợp các biến cố ngẫu nhiên: $A =$ "chấm lẻ", $B =$ "chấm chẵn", $C =$ "chấm $> 4$".

**Ví dụ 3 & Ví dụ 4:** Tung một con xúc xắc. Gọi $A_i$ là biến cố được $i$ chấm ($i = \overline{1, 6}$), $B$ là biến cố được số chấm chia hết cho $3$, $C =$ "số chấm chẵn", $P_2 =$ "số chấm nguyên tố chẵn". Hãy xác định các quan hệ kéo theo và tương đương giữa $A_2, A_3, B, C, P_2$.`,
            thinkingSteps: [
              String.raw`Bước 1 (Ví dụ 2): Liệt kê toàn bộ 6 mặt của con xúc xắc để lập không gian mẫu $\Omega$, sau đó lọc các phần tử thỏa mô tả của $A, B, C$.`,
              String.raw`Bước 2 (Ví dụ 3): Viết tường minh tập phần tử của từng biến cố $A_2, A_3, B, C, P_2$ trong $\Omega = \{1, 2, 3, 4, 5, 6\}$.`,
              String.raw`Bước 3 (Ví dụ 4): Kiểm tra tính bao hàm hai chiều: số nguyên tố chẵn duy nhất là $2$, nên đối chiếu $A_2$ với $P_2$ để kết luận quan hệ tương đương.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: '1. Lời giải Ví dụ 2 — Không gian mẫu và các biến cố ngẫu nhiên',
                formula: String.raw`\begin{aligned}
\Omega &= \{\omega_1, \omega_2, \dots, \omega_6\} = \{1, 2, \dots, 6\} \\
A &= \{1, 3, 5\}, \qquad B = \{2, 4, 6\}, \qquad C = \{5, 6\}
\end{aligned}`,
                condition: String.raw`Các tập con $A, B, C \subset \Omega$ đều là các biến cố ngẫu nhiên.`,
              },
              {
                type: 'text',
                title: '2. Liệt kê tập hợp các biến cố trong Ví dụ 3 & Ví dụ 4',
                content: String.raw`Trong không gian mẫu $\Omega = \{1, 2, 3, 4, 5, 6\}$, ta có:
- $A_2 = \{2\}$, $A_3 = \{3\}$
- $B = \{3, 6\}$ (số chấm chia hết cho $3$)
- $C = \{2, 4, 6\}$ (số chấm chẵn)
- $P_2 = \{2\}$ (số nguyên tố chẵn duy nhất trong $\Omega$ là $2$)`,
              },
              {
                type: 'formula',
                title: '3. Kết luận quan hệ kéo theo (Ví dụ 3) và tương đương (Ví dụ 4)',
                formula: String.raw`\begin{aligned}
A_2 \subset C, \qquad A_3 \subset B, \qquad A_2 \subset P_2, \qquad P_2 \subset A_2 \\
\implies A_2 = P_2
\end{aligned}`,
                condition: String.raw`Vì $A_2 \subset P_2$ và $P_2 \subset A_2$ (cùng bằng $\{2\}$) nên $A_2$ và $P_2$ là hai biến cố tương đương.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm lẫn $1$ là số nguyên tố hoặc quên rằng $2$ là số nguyên tố chẵn duy nhất.`,
              String.raw`Viết nhầm chiều bao hàm $C \subset A_2$ thay vì $A_2 \subset C$ (luôn kiểm tra: "nếu ra $2$ chấm thì chắc chắn là chấm chẵn", không đúng theo chiều ngược lại).`,
            ],
          },
          {
            id: 'mth00044-c1-ex2',
            title: 'Ví dụ 5 — Biểu diễn biến cố theo $A_i$ (Bài toán 3 bệnh nhân phỏng)',
            difficulty: 'medium',
            problem: String.raw`Có $3$ bệnh nhân phỏng. Đặt các biến cố $A_i =$ "Bệnh nhân $i$ tử vong", với $i = 1, 2, 3$.
Hãy biểu diễn theo $A_i$ các biến cố sau:
a) $B =$ "Có không quá hai bệnh nhân tử vong".
b) $C =$ "Có ít nhất một bệnh nhân tử vong".
c) $D =$ "Có ít nhất hai bệnh nhân tử vong".
d) $E =$ "Cả ba bệnh nhân đều sống sót".`,
            thinkingSteps: [
              String.raw`Xác định biến cố đối lập: $A_i^c =$ "Bệnh nhân $i$ sống sót" ($i = 1, 2, 3$).`,
              String.raw`Câu (a): "Không quá 2 bệnh nhân tử vong" nghĩa là không thể cả 3 cùng tử vong $\implies$ lấy phần bù của $A_1 A_2 A_3$ rồi áp dụng luật De Morgan.`,
              String.raw`Câu (b): "Ít nhất 1 bệnh nhân tử vong" tương ứng trực tiếp phép tổng $A_1 + A_2 + A_3$.`,
              String.raw`Câu (c): "Ít nhất 2 bệnh nhân tử vong" tương ứng có ít nhất một cặp $(1,2)$, $(1,3)$ hoặc $(2,3)$ cùng tử vong; ngoài ra có thể tách thành 4 biến cố đôi một xung khắc (đúng 2 người hoặc cả 3 người).`,
              String.raw`Câu (d): "Cả 3 đều sống sót" tức cả 3 biến cố $A_1^c, A_2^c, A_3^c$ đồng thời xảy ra (cũng chính là $C^c$).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Ký hiệu biến cố đối lập',
                content: String.raw`Đặt $A_i^c =$ "Bệnh nhân $i$ sống sót" với $i = 1, 2, 3$.`,
              },
              {
                type: 'formula',
                title: 'a) $B =$ "Có không quá hai bệnh nhân tử vong"',
                formula: String.raw`B = (A_1 A_2 A_3)^c = A_1^c + A_2^c + A_3^c`,
                condition: String.raw`Theo luật De Morgan: không phải cả 3 đều tử vong $\iff$ có ít nhất 1 bệnh nhân sống sót.`,
              },
              {
                type: 'formula',
                title: 'b) $C =$ "Có ít nhất một bệnh nhân tử vong"',
                formula: String.raw`C = A_1 + A_2 + A_3 = (A_1^c A_2^c A_3^c)^c`,
              },
              {
                type: 'formula',
                title: 'c) $D =$ "Có ít nhất hai bệnh nhân tử vong"',
                formula: String.raw`\begin{aligned}
D &= A_1 A_2 + A_1 A_3 + A_2 A_3 \\
  &= A_1 A_2 A_3^c + A_1 A_2^c A_3 + A_1^c A_2 A_3 + A_1 A_2 A_3
\end{aligned}`,
                condition: String.raw`Cách viết dòng 1 ngắn gọn về mặt tập hợp; cách viết dòng 2 phân rã $D$ thành $4$ biến cố đôi một xung khắc (thuận tiện khi cần áp dụng công thức cộng xác suất).`,
              },
              {
                type: 'formula',
                title: 'd) $E =$ "Cả ba bệnh nhân đều sống sót"',
                formula: String.raw`E = A_1^c A_2^c A_3^c = (A_1 + A_2 + A_3)^c = C^c`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (a), viết nhầm $B = A_1^c A_2^c A_3^c$ (đó là "không có ai tử vong", bỏ sót trường hợp có 1 hoặc 2 người tử vong).`,
              String.raw`Ở câu (c), nhầm "ít nhất hai" với "đúng hai" (thiếu số hạng $A_1 A_2 A_3$ khi tách xung khắc).`,
              String.raw`Dùng sai luật De Morgan: viết nhầm $(A_1 + A_2 + A_3)^c = A_1^c + A_2^c + A_3^c$ (phải đổi dấu $+$ thành phép tích).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt rõ phép thử ngẫu nhiên, không gian mẫu $\Omega$, biến cố sơ cấp $\omega$ và biến cố ngẫu nhiên $A \subset \Omega$.`,
          String.raw`Nắm chắc ký hiệu hai hệ tương đương: tổng ($A+B \equiv A \cup B$), tích ($AB \equiv A \cap B$), hiệu ($A \setminus B$), đối lập ($A^c \equiv \overline{A}$).`,
          String.raw`Thuộc lòng hai công thức De Morgan: $(A+B)^c = A^c B^c$ và $(AB)^c = A^c + B^c$.`,
          String.raw`Nhớ đủ 2 điều kiện của hệ đầy đủ $\{A_1, \dots, A_n\}$: đôi một xung khắc ($A_i A_j = \emptyset,\ \forall i \neq j$) và tổng phủ kín $\Omega$ ($A_1 + \cdots + A_n = \Omega$).`,
        ],
        flashcards: [
          {
            id: 'mth00044-c1-fc1',
            question: String.raw`Sự khác nhau giữa hai biến cố **xung khắc** và hai biến cố **đối lập** là gì?`,
            answer: String.raw`Hai biến cố xung khắc chỉ yêu cầu $AB = \emptyset$. Hai biến cố đối lập ($A$ và $A^c$) phải thỏa đồng thời **2 điều kiện**: $AA^c = \emptyset$ và $A + A^c = \Omega$.`,
            tag: 'Biến cố',
          },
          {
            id: 'mth00044-c1-fc2',
            question: String.raw`Phát biểu hai công thức De Morgan cho hai biến cố $A$ và $B$.`,
            answer: String.raw`$(A + B)^c = A^c B^c$ và $(AB)^c = A^c + B^c$.`,
            tag: 'De Morgan',
          },
          {
            id: 'mth00044-c1-fc3',
            question: String.raw`Điều kiện để dãy $n$ biến cố $A_1, A_2, \dots, A_n$ tạo thành một **hệ đầy đủ**?`,
            answer: String.raw`1) Đôi một xung khắc: $A_i A_j = \emptyset$ với mọi $i \neq j$ ($i, j = \overline{1, n}$). 2) Tổng bằng không gian mẫu: $A_1 + A_2 + \cdots + A_n = \Omega$.`,
            tag: 'Hệ đầy đủ',
          },
          {
            id: 'mth00044-c1-fc4',
            question: String.raw`Biểu diễn biến cố "$A$ kéo theo $B$" và "$A$ tương đương $B$" bằng ký hiệu tập hợp?`,
            answer: String.raw`$A$ kéo theo $B$: $A \subset B$ (nếu $A$ xảy ra thì $B$ xảy ra; $A$ là biến cố thuận lợi cho $B$). $A$ tương đương $B$: $A = B$ (khi $A \subset B$ và $B \subset A$).`,
            tag: 'Quan hệ',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: Khái niệm, Các định nghĩa xác suất & Công thức cộng xác suất
      // =========================================================================
      {
        id: 'MTH00044-c1-t2',
        title: 'Khái niệm, Các định nghĩa xác suất & Công thức cộng xác suất',
        summary:
          'Ba định nghĩa xác suất (cổ điển, thống kê, hình học) kèm ưu nhược điểm, 5 tính chất cơ bản của xác suất và công thức cộng xác suất cho biến cố tùy ý lẫn xung khắc từng đôi một.',
        keywords: [
          'xác suất cổ điển',
          'xác suất thống kê',
          'tần số',
          'tần suất',
          'xác suất hình học',
          'bài toán gặp gỡ',
          'tính chất xác suất',
          'công thức cộng xác suất',
          'xung khắc từng đôi một',
          'tổ hợp',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Khái niệm xác suất & Nhận xét 1',
            items: [
              String.raw`**Khái niệm:** Xác suất của biến cố $A$ là một con số đặc trưng cho khả năng xuất hiện của biến cố $A$ trong phép thử tương ứng, ký hiệu $P(A)$ (nằm trên thang đo từ $0$ — không thể xảy ra đến $1$ — chắc chắn xảy ra).`,
              String.raw`**Nhận xét 1:** $P(A)$ càng lớn (càng gần $1$) thì khả năng xuất hiện $A$ càng nhiều; $P(A)$ càng nhỏ (càng gần $0$) thì khả năng xuất hiện $A$ càng ít.`,
            ],
          },
          {
            type: 'formula',
            title: 'Định nghĩa 1 — Định nghĩa xác suất theo quan điểm cổ điển',
            formula: String.raw`P(A) = \frac{|A|}{|\Omega|} = \frac{m}{n}`,
            condition: String.raw`Phép thử có hữu hạn $n$ biến cố sơ cấp đồng khả năng ($P(\omega_1) = P(\omega_2) = \cdots = P(\omega_n) = \frac{1}{n}$), trong đó $m = |A|$ là số biến cố thuận lợi cho $A$ và $n = |\Omega|$ là số tất cả các biến cố có thể xảy ra.`,
          },
          {
            type: 'bullets',
            title: 'Ưu và nhược điểm của Định nghĩa cổ điển',
            items: [
              '**Ưu điểm:** Tính được chính xác giá trị của xác suất mà không cần tiến hành phép thử.',
              String.raw`**Nhược điểm:** Đòi hỏi phải có **hữu hạn** các biến cố và **tính đồng khả năng** của chúng, trong khi thực tế có nhiều phép thử không thỏa mãn tính chất đó $\implies$ cần các định nghĩa khác để khắc phục.`,
            ],
          },
          {
            type: 'formula',
            title: 'Định nghĩa 2 — Định nghĩa xác suất theo quan điểm thống kê (Công thức 1)',
            formula: String.raw`f_n(A) = \frac{m}{n}, \qquad P(A) = \lim_{n \to \infty} f_n(A) = \lim_{n \to \infty} \frac{m}{n}`,
            condition: String.raw`Thực hiện phép thử lặp lại $n$ lần, biến cố $A$ xuất hiện $m$ lần ($m$ là **tần số**, $f_n(A) = \frac{m}{n}$ là **tần suất** xuất hiện biến cố $A$ trong $n$ phép thử). Khi $n \to \infty$, tần suất tiến về một số xác định gọi là xác suất $P(A)$.`,
          },
          {
            type: 'formula',
            title: 'Định nghĩa 3 — Định nghĩa xác suất theo quan điểm hình học (Công thức 2)',
            formula: String.raw`P(A) = \frac{\mathrm{mes}(A)}{\mathrm{mes}(\Omega)}`,
            condition: String.raw`Xét phép thử đồng khả năng trên không gian mẫu vô hạn biểu diễn bởi miền hình học $\Omega$ có độ đo hữu hạn xác định (độ dài, diện tích, thể tích) và $A \subset \Omega$. Ở đây $\mathrm{mes}(A)$ là độ đo của miền $A$ và $\mathrm{mes}(\Omega)$ là độ đo của miền $\Omega$.`,
          },
          {
            type: 'bullets',
            title: '2. Tính chất của xác suất (5 tính chất cơ bản)',
            items: [
              String.raw`1) $0 \le P(A) \le 1$.`,
              String.raw`2) $P(\emptyset) = 0$.`,
              String.raw`3) $P(\Omega) = 1$.`,
              String.raw`4) $P(\overline{A}) = 1 - P(A)$ (tương đương $P(A^c) = 1 - P(A)$).`,
              String.raw`5) Nếu $A \subset B$ thì $P(A) \le P(B)$.`,
            ],
          },
          {
            type: 'formula',
            title: '3. Công thức cộng xác suất cho 2 và 3 biến cố tùy ý',
            formula: String.raw`\begin{aligned}
P(A + B) &= P(A) + P(B) - P(AB) \\
P(A + B + C) &= P(A) + P(B) + P(C) - P(AB) - P(AC) - P(BC) + P(ABC)
\end{aligned}`,
            condition: String.raw`Đúng với mọi biến cố tùy ý $A, B, C$ (không cần điều kiện xung khắc).`,
          },
          {
            type: 'formula',
            title: 'Công thức cộng xác suất cho các biến cố xung khắc (Công thức 3)',
            formula: String.raw`\begin{aligned}
P(A + B) &= P(A) + P(B) \quad (AB = \emptyset) \\
P\left(\sum_{i=1}^{n} A_i\right) &= \sum_{i=1}^{n} P(A_i) \quad (A_i A_j = \emptyset,\ \forall i \neq j)
\end{aligned}`,
            condition: String.raw`Chỉ áp dụng khi hai biến cố xung khắc ($AB = \emptyset$), hoặc dãy $A_1, A_2, \dots, A_n$ xung khắc từng đôi một ($A_i A_j = \emptyset$ với mọi $i \neq j$).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] So sánh 3 góc nhìn của 3 định nghĩa xác suất',
              content: String.raw`[Gợi ý tư duy] **Cổ điển** đếm số phần tử hữu hạn đồng khả năng ($|A|/|\Omega|$); **Hình học** mở rộng ý tưởng đồng khả năng sang miền liên tục vô hạn bằng cách thay "đếm điểm" thành "đo độ dài / diện tích / thể tích"; còn **Thống kê** bước ra ngoài phòng lý thuyết để ước lượng xác suất từ thực nghiệm lặp lại nhiều lần khi không biết trước cấu trúc đối xứng.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao công thức cộng tổng quát phải trừ đi $P(AB)$?',
              content: String.raw`[Gợi ý tư duy] Khi lấy $P(A) + P(B)$ trên biểu đồ Venn, phần giao chung $AB$ bị tính **hai lần** (một lần trong $A$, một lần trong $B$), nên phải trừ đi đúng một lần $P(AB)$. Tương tự với 3 biến cố: trừ 3 phần giao đôi sẽ làm phần giao ba $ABC$ bị trừ quá tay (cộng 3 lần rồi trừ 3 lần còn 0), nên phải cộng bù lại $+P(ABC)$.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Suy ra công thức biến cố đối lập và công thức cộng tổng quát từ tính chất xung khắc',
              content: String.raw`Sử dụng phép phân hoạch một biến cố thành các phần xung khắc và Công thức cộng (3):`,
            },
            {
              type: 'formula',
              title: String.raw`Chứng minh $P(\overline{A}) = 1 - P(A)$ và $P(A + B) = P(A) + P(B) - P(AB)$`,
              formula: String.raw`\begin{aligned}
\Omega &= A + \overline{A},\quad A\overline{A} = \emptyset \implies 1 = P(\Omega) = P(A) + P(\overline{A}) \implies P(\overline{A}) = 1 - P(A) \\
A + B &= A + (B \setminus A),\quad A(B \setminus A) = \emptyset \implies P(A + B) = P(A) + P(B \setminus A) \\
B &= AB + (B \setminus A),\quad (AB)(B \setminus A) = \emptyset \implies P(B \setminus A) = P(B) - P(AB) \\
\implies P(A + B) &= P(A) + P(B) - P(AB)
\end{aligned}`,
              condition: String.raw`Từ bước 3 cũng suy ra ngay công thức hiệu: $P(B \setminus A) = P(B) - P(AB)$ (và nếu $A \subset B$ thì $P(B \setminus A) = P(B) - P(A) \ge 0 \implies P(A) \le P(B)$).`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề cho hộp bi / quả cầu / bộ bài / sản phẩm đồng nhất, lấy ngẫu nhiên đồng thời $k$ phần tử từ $N$ phần tử.',
              method: String.raw`Dùng Định nghĩa cổ điển $P(A) = \frac{|A|}{|\Omega|}$ với $|\Omega| = C_N^k = \binom{N}{k}$ và quy tắc nhân tổ hợp để đếm $|A|$.`,
              note: String.raw`Kiểm tra tổng số phần tử ở tử số: nếu chia hộp thành $N_1 + N_2 = N$ và lấy $k_1 + k_2 = k$, thì $|A| = C_{N_1}^{k_1} C_{N_2}^{k_2}$.`,
            },
            {
              signal:
                'Đề cho hai biến thời điểm / tọa độ ngẫu nhiên chọn đều trong khoảng $[a, b]$ (như bài toán gặp gỡ, bẻ que, chọn điểm trên hình).',
              method: String.raw`Dùng Định nghĩa xác suất hình học: vẽ miền $\Omega$ trên hệ trục $Oxy$, viết bất đẳng thức mô tả biến cố $A$, tính tỷ số diện tích $P(A) = \frac{S(A)}{S(\Omega)}$.`,
              note: 'Thường tính diện tích phần bù $S(A^c)$ (các tam giác ở góc) sẽ nhanh và ít sai sót hơn tính trực tiếp miền dải chéo.',
            },
            {
              signal:
                'Đề cho biết số lượng / tỷ lệ của $A$, của $B$, và của "cả hai $A$ và $B$", hỏi xác suất "ít nhất một trong hai ($A$ hoặc $B$)".',
              method: String.raw`Áp dụng ngay Công thức cộng tổng quát $P(A + B) = P(A) + P(B) - P(AB)$.`,
              note: String.raw`Kiểm tra $AB \neq \emptyset$ trước khi tính; tuyệt đối không cộng thẳng $P(A) + P(B)$ nếu hai biến cố có thể cùng xảy ra.`,
            },
            {
              signal:
                String.raw`Đề cho bảng phân bố xác suất từng biến cố sơ cấp $\omega_i$ (không nhất thiết đồng khả năng) và hỏi $P(A), P(A^c), P(A \cup B)$.`,
              method: String.raw`Do các biến cố sơ cấp đôi một xung khắc, cộng trực tiếp xác suất của từng $\omega_i \in A$; dùng $P(A^c) = 1 - P(A)$ và công thức cộng.`,
              note: String.raw`Luôn kiểm tra điều kiện $\sum P(\omega_i) = 1$.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c1-ex3',
            title: 'Ví dụ 6 — Xác suất cổ điển: Lấy ngẫu nhiên 3 quả cầu từ hộp (3 trắng, 5 đỏ)',
            difficulty: 'basic',
            problem: String.raw`Trong một hộp có $3$ quả cầu trắng và $5$ quả cầu đỏ giống hệt nhau về kích thước. Lấy ngẫu nhiên $3$ quả cầu từ hộp đó. Tìm xác suất để được:
a) $3$ quả cầu đỏ.
b) $2$ quả cầu trắng và $1$ quả đỏ.`,
            thinkingSteps: [
              String.raw`Vì các quả cầu giống hệt nhau về kích thước và lấy ngẫu nhiên đồng thời $3$ quả từ $3 + 5 = 8$ quả, mọi tổ hợp chập $3$ đều đồng khả năng $\implies$ áp dụng Định nghĩa xác suất cổ điển.`,
              String.raw`Tính số phần tử của không gian mẫu $|\Omega| = C_8^3 = \binom{8}{3}$.`,
              String.raw`Câu (a): chọn $3$ quả từ $5$ quả đỏ $\implies |A| = C_5^3$.`,
              String.raw`Câu (b): chọn $2$ quả từ $3$ quả trắng VÀ $1$ quả từ $5$ quả đỏ $\implies |B| = C_3^2 \cdot C_5^1$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`1. Số phần tử của không gian mẫu $\Omega$`,
                formula: String.raw`|\Omega| = C_8^3 = \binom{8}{3} = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56`,
              },
              {
                type: 'formula',
                title: '2. Câu a) Gọi $A$ là biến cố lấy được $3$ quả cầu đỏ',
                formula: String.raw`\begin{aligned}
|A| &= C_5^3 = \binom{5}{3} = \frac{5 \times 4}{2} = 10 \\
P(A) &= \frac{|A|}{|\Omega|} = \frac{10}{56} = \frac{5}{28} \approx 0.1786
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '3. Câu b) Gọi $B$ là biến cố lấy được $2$ quả trắng và $1$ quả đỏ',
                formula: String.raw`\begin{aligned}
|B| &= C_3^2 \cdot C_5^1 = 3 \times 5 = 15 \\
P(B) &= \frac{|B|}{|\Omega|} = \frac{15}{56} \approx 0.2679
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Dùng phép cộng $C_3^2 + C_5^1$ thay vì phép nhân $C_3^2 \cdot C_5^1$ ở câu (b).`,
              String.raw`Dùng chỉnh hợp $A_8^3$ ở mẫu số nhưng lại dùng tổ hợp $C_5^3$ ở tử số (làm lệch tính nhất quán về thứ tự chọn).`,
            ],
          },
          {
            id: 'mth00044-c1-ex4',
            title: 'Ví dụ 7 (Bài toán gặp gỡ) — Xác suất hình học trong mặt phẳng tọa độ',
            difficulty: 'medium',
            problem: String.raw`Hai người hẹn nhau tại một địa điểm vào khoảng từ $11$ giờ đến $12$ giờ. Họ quy ước rằng người đến trước chỉ đợi $20$ phút, nếu không gặp sẽ đi. Giả sử việc đến điểm hẹn của mỗi người là ngẫu nhiên. Tìm xác suất để hai người gặp nhau.`,
            thinkingSteps: [
              String.raw`Thời điểm đến của hai người nhận giá trị liên tục trong khoảng $[0, 60]$ phút (tính từ $11$ giờ), không gian mẫu vô hạn và đồng khả năng $\implies$ áp dụng Định nghĩa xác suất hình học (Công thức 2).`,
              String.raw`Gọi $x, y \in [0, 60]$ (phút) là thời điểm đến của người thứ nhất và người thứ hai. Khi đó $\Omega = [0, 60] \times [0, 60]$ là hình vuông cạnh $60$.`,
              String.raw`Hai người gặp nhau khi chênh lệch thời điểm đến không vượt quá $20$ phút: $|x - y| \le 20 \iff x - 20 \le y \le x + 20$.`,
              String.raw`Tính diện tích miền thuận lợi $S(A)$ bằng cách lấy diện tích hình vuông $S(\Omega)$ trừ đi diện tích hai tam giác vuông cân không gặp nhau ở hai góc hình vuông.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: String.raw`1. Mô hình hóa miền hình học $\Omega$ và biến cố $A$`,
                content: String.raw`Chọn mốc $0$ là $11$ giờ, đơn vị tính là phút. Gọi $x, y$ lần lượt là thời điểm đến của hai người ($0 \le x \le 60$, $0 \le y \le 60$).
- Không gian mẫu: $\Omega = \{(x, y) : 0 \le x \le 60,\ 0 \le y \le 60\}$ có diện tích $S(\Omega) = 60^2 = 3600$.
- Biến cố $A =$ "Hai người gặp nhau" ứng với miền $A = \{(x, y) \in \Omega : |x - y| \le 20\}$.`,
              },
              {
                type: 'formula',
                title: '2. Tính diện tích phần bù $A^c$ và diện tích miền $A$',
                formula: String.raw`\begin{aligned}
A^c &= \{(x, y) \in \Omega : y > x + 20 \text{ or } y < x - 20\} \\
S(A^c) &= \frac{1}{2}(60 - 20)^2 + \frac{1}{2}(60 - 20)^2 = \frac{1}{2}\cdot 40^2 + \frac{1}{2}\cdot 40^2 = 1600 \\
S(A) &= S(\Omega) - S(A^c) = 3600 - 1600 = 2000
\end{aligned}`,
                condition: String.raw`Miền $y > x + 20$ là tam giác vuông cân đỉnh $(0, 20), (0, 60), (40, 60)$; miền $y < x - 20$ là tam giác vuông cân đỉnh $(20, 0), (60, 0), (60, 40)$, mỗi tam giác có hai cạnh góc vuông bằng $40$.`,
              },
              {
                type: 'formula',
                title: '3. Áp dụng công thức xác suất hình học',
                formula: String.raw`P(A) = \frac{S(A)}{S(\Omega)} = \frac{2000}{3600} = \frac{5}{9} \approx 0.5556`,
                condition: String.raw`Kiểm tra theo đơn vị giờ ($20$ phút $= \frac{1}{3}$ giờ): $P(A) = 1 - \left(1 - \frac{1}{3}\right)^2 = 1 - \frac{4}{9} = \frac{5}{9}$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên dấu trị tuyệt đối $|x - y| \le 20$ mà chỉ viết $y - x \le 20$ (bỏ sót trường hợp người thứ hai đến trước người thứ nhất).`,
              String.raw`Nhầm cạnh góc vuông của hai tam giác bù là $20$ thay vì $60 - 20 = 40$, dẫn đến tính sai ra $1 - 400/3600 = 8/9$.`,
            ],
          },
          {
            id: 'mth00044-c1-ex5',
            title: 'Ví dụ 8 — Công thức cộng xác suất (300 sinh viên năm I học Anh – Pháp)',
            difficulty: 'basic',
            problem: String.raw`Trong số $300$ sinh viên năm I có $100$ sinh viên biết tiếng Anh, $80$ sinh viên biết tiếng Pháp, $30$ sinh viên biết cả $2$ ngoại ngữ Anh–Pháp. Chọn ngẫu nhiên $1$ sinh viên năm I. Tính xác suất sinh viên này biết ít nhất $1$ ngoại ngữ (Anh hoặc Pháp).`,
            thinkingSteps: [
              String.raw`Đặt biến cố $A$ (biết tiếng Anh), $B$ (biết tiếng Pháp), và $N$ (biết ít nhất 1 ngoại ngữ).`,
              String.raw`Nhận xét $N = A + B$ và có $30$ sinh viên biết cả hai ngoại ngữ nên $AB \neq \emptyset$ (không xung khắc).`,
              String.raw`Áp dụng Công thức cộng tổng quát $P(A + B) = P(A) + P(B) - P(AB)$ với xác suất cổ điển tính trên $300$ sinh viên.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Đặt biến cố (theo Bài giải 1 trong slide)',
                content: String.raw`Đặt các biến cố:
- $A =$ "Sinh viên này biết tiếng Anh" $\implies P(A) = \frac{100}{300}$
- $B =$ "Sinh viên này biết tiếng Pháp" $\implies P(B) = \frac{80}{300}$
- $N =$ "Sinh viên này biết ít nhất $1$ ngoại ngữ"
Ta có $N = A + B$ và $AB \neq \emptyset$, với $P(AB) = \frac{30}{300}$.`,
              },
              {
                type: 'formula',
                title: '2. Áp dụng công thức cộng xác suất (Công thức 4)',
                formula: String.raw`\begin{aligned}
P(N) &= P(A + B) = P(A) + P(B) - P(AB) \\
     &= \frac{100}{300} + \frac{80}{300} - \frac{30}{300} = \frac{150}{300} = \frac{1}{2} = 0.5
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Quên trừ $P(AB) = \frac{30}{300}$ dẫn đến tính nhầm thành $\frac{180}{300} = 0.6$.`,
              String.raw`Hiểu nhầm "100 sinh viên biết tiếng Anh" là "chỉ biết tiếng Anh" rồi lại cộng thêm $30$ lần nữa.`,
            ],
          },
          {
            id: 'mth00044-c1-ex6',
            title: 'Ví dụ 18 (Bài tập 1.20) — Tính xác suất trên không gian mẫu không đồng khả năng',
            difficulty: 'basic',
            problem: String.raw`Không gian mẫu của một phép thử ngẫu nhiên là $\Omega = \{w_1, w_2, w_3, w_4, w_5\}$ với các xác suất tương ứng $P(w_1) = 0.1$, $P(w_2) = 0.1$, $P(w_3) = 0.2$, $P(w_4) = 0.4$, $P(w_5) = 0.2$. Đặt biến cố $A = \{w_1, w_2, w_3\}$ và biến cố $B = \{w_3, w_4, w_5\}$. Tính các xác suất sau:
a) $P(A)$; $P(B)$
b) $P(A^c)$
c) $P(A \cap B)$; $P(A \cup B)$`,
            thinkingSteps: [
              String.raw`Kiểm tra điều kiện chuẩn hóa của bảng phân bố: tổng xác suất 5 biến cố sơ cấp phải bằng $1$.`,
              String.raw`Chú ý các biến cố sơ cấp $w_i$ đôi một xung khắc nhưng KHÔNG đồng khả năng $\implies$ tuyệt đối không dùng công thức cổ điển $|A|/|\Omega|$, mà phải cộng xác suất từng phần tử $w_i$ thuộc biến cố.`,
              String.raw`Dùng công thức đối lập $P(A^c) = 1 - P(A)$ cho câu (b) và công thức cộng $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ cho câu (c), sau đó kiểm tra chéo trực tiếp bằng tập hợp.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng phân bố xác suất của các biến cố sơ cấp (Slide bài giảng)',
                headers: [String.raw`$w_i$`, String.raw`$w_1$`, String.raw`$w_2$`, String.raw`$w_3$`, String.raw`$w_4$`, String.raw`$w_5$`],
                rows: [[String.raw`$P$`, String.raw`$0.1$`, String.raw`$0.1$`, String.raw`$0.2$`, String.raw`$0.4$`, String.raw`$0.2$`]],
                content: String.raw`Kiểm tra: $\sum_{i=1}^{5} P(w_i) = 0.1 + 0.1 + 0.2 + 0.4 + 0.2 = 1.0$.`,
              },
              {
                type: 'formula',
                title: 'a) Tính $P(A)$ và $P(B)$ bằng công thức cộng cho các biến cố sơ cấp xung khắc',
                formula: String.raw`\begin{aligned}
P(A) &= P(w_1) + P(w_2) + P(w_3) = 0.1 + 0.1 + 0.2 = 0.4 \\
P(B) &= P(w_3) + P(w_4) + P(w_5) = 0.2 + 0.4 + 0.2 = 0.8
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'b) Tính $P(A^c)$',
                formula: String.raw`P(A^c) = 1 - P(A) = 1 - 0.4 = 0.6`,
                condition: String.raw`Kiểm tra trực tiếp: $A^c = \{w_4, w_5\} \implies P(A^c) = 0.4 + 0.2 = 0.6$.`,
              },
              {
                type: 'formula',
                title: String.raw`c) Tính $P(A \cap B)$ và $P(A \cup B)$`,
                formula: String.raw`\begin{aligned}
A \cap B &= \{w_3\} \implies P(A \cap B) = P(w_3) = 0.2 \\
P(A \cup B) &= P(A) + P(B) - P(A \cap B) = 0.4 + 0.8 - 0.2 = 1.0
\end{aligned}`,
                condition: String.raw`Kiểm tra trực tiếp: $A \cup B = \{w_1, w_2, w_3, w_4, w_5\} = \Omega \implies P(A \cup B) = P(\Omega) = 1$.`,
              },
            ],
            pitfalls: [
              String.raw`Áp dụng nhầm xác suất cổ điển tính $P(A) = 3/5 = 0.6$ (sai vì các $w_i$ có xác suất khác nhau, không đồng khả năng).`,
              String.raw`Cộng thẳng $P(A) + P(B) = 0.4 + 0.8 = 1.2 > 1$ do quên trừ $P(A \cap B) = 0.2$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt điều kiện áp dụng của 3 định nghĩa xác suất: cổ điển (hữu hạn, đồng khả năng), thống kê ($n \to \infty$), hình học (vô hạn, đồng khả năng, đo độ dài/diện tích/thể tích).`,
          String.raw`Thuộc 5 tính chất xác suất: $0 \le P(A) \le 1$, $P(\emptyset) = 0$, $P(\Omega) = 1$, $P(\overline{A}) = 1 - P(A)$, và $A \subset B \implies P(A) \le P(B)$.`,
          String.raw`Viết chính xác công thức cộng cho $2$ biến cố, $3$ biến cố tùy ý và cho $n$ biến cố xung khắc từng đôi một.`,
          String.raw`Luôn kiểm tra kết quả xác suất phải nằm trong đoạn $[0, 1]$ để phát hiện sớm lỗi quên trừ giao.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c1-fc5',
            question: String.raw`Ưu điểm và nhược điểm của Định nghĩa xác suất theo quan điểm cổ điển?`,
            answer: String.raw`**Ưu điểm:** Tính được chính xác giá trị xác suất mà không cần tiến hành phép thử. **Nhược điểm:** Đòi hỏi không gian mẫu phải hữu hạn và các biến cố sơ cấp phải đồng khả năng.`,
            tag: 'Định nghĩa XS',
          },
          {
            id: 'mth00044-c1-fc6',
            question: String.raw`Phân biệt **tần số** và **tần suất** trong Định nghĩa xác suất theo quan điểm thống kê?`,
            answer: String.raw`Trong $n$ phép thử, nếu $A$ xuất hiện $m$ lần thì $m$ là **tần số**, còn tỷ số $f_n(A) = \frac{m}{n}$ là **tần suất**. Khi $n \to \infty$, $P(A) = \lim_{n \to \infty} f_n(A)$.`,
            tag: 'Thống kê',
          },
          {
            id: 'mth00044-c1-fc7',
            question: String.raw`Viết công thức xác suất theo quan điểm hình học (Công thức 2).`,
            answer: String.raw`$P(A) = \frac{\mathrm{mes}(A)}{\mathrm{mes}(\Omega)}$ (tỷ số giữa độ đo của miền $A$ và độ đo của miền $\Omega$: độ dài, diện tích hoặc thể tích), áp dụng cho phép thử đồng khả năng trên không gian mẫu vô hạn.`,
            tag: 'Hình học',
          },
          {
            id: 'mth00044-c1-fc8',
            question: String.raw`Viết công thức cộng xác suất cho $3$ biến cố tùy ý $A, B, C$.`,
            answer: String.raw`$P(A + B + C) = P(A) + P(B) + P(C) - P(AB) - P(AC) - P(BC) + P(ABC)$.`,
            tag: 'Công thức cộng',
          },
          {
            id: 'mth00044-c1-fc9',
            question: String.raw`Khi nào có thể viết $P\left(\sum_{i=1}^{n} A_i\right) = \sum_{i=1}^{n} P(A_i)$?`,
            answer: String.raw`Khi $A_1, A_2, \dots, A_n$ là các biến cố **xung khắc từng đôi một**, tức $A_i A_j = \emptyset$ với mọi $i \neq j$.`,
            tag: 'Xung khắc',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: Xác suất có điều kiện, Công thức nhân & Sự độc lập các biến cố
      // =========================================================================
      {
        id: 'MTH00044-c1-t3',
        title: 'Xác suất có điều kiện, Công thức nhân xác suất & Sự độc lập của các biến cố',
        summary:
          'Định nghĩa và 4 tính chất của xác suất có điều kiện, Hệ quả 1 công thức nhân xác suất (2 biến cố và tổng quát $n$ biến cố), khái niệm độc lập của 2 biến cố và $n$ biến cố kèm phản ví dụ phân biệt độc lập từng đôi với độc lập toàn phần.',
        keywords: [
          'xác suất có điều kiện',
          'conditional probability',
          'công thức nhân xác suất',
          'multiplication rule',
          'không hoàn lại',
          'biến cố độc lập',
          'independent',
          'độc lập từng đôi một',
          'độc lập toàn phần',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: 'Định nghĩa 4 — Xác suất có điều kiện (Conditional probability, Công thức 5 & 6)',
            formula: String.raw`\begin{aligned}
P(A \mid B) &= \frac{P(AB)}{P(B)}, \qquad P(B) > 0 \\
P(B \mid A) &= \frac{P(AB)}{P(A)}, \qquad P(A) > 0
\end{aligned}`,
            condition: String.raw`$P(A \mid B)$ là xác suất xảy ra biến cố $A$ với điều kiện biến cố $B$ đã xảy ra (yêu cầu mẫu số $P(B) > 0$). Tương tự với $P(B \mid A)$ khi $P(A) > 0$.`,
          },
          {
            type: 'bullets',
            title: 'Tính chất của xác suất có điều kiện (với $P(B) > 0$)',
            items: [
              String.raw`1) $0 \le P(A \mid B) \le 1$.`,
              String.raw`2) $P(B \mid B) = 1$.`,
              String.raw`3) Nếu $AC = \emptyset$ thì $P[(A + C) \mid B] = P(A \mid B) + P(C \mid B)$.`,
              String.raw`4) $P(\overline{A} \mid B) = 1 - P(A \mid B)$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Hệ quả 1 — Công thức nhân xác suất (Multiplication rule, Công thức 7)',
            formula: String.raw`P(AB) = P(A \mid B)\,P(B) = P(B \mid A)\,P(A)`,
            condition: String.raw`Đúng với mọi biến cố tùy ý $A$ và $B$ (để các xác suất có điều kiện tương ứng xác định cần $P(B) > 0$ hoặc $P(A) > 0$).`,
          },
          {
            type: 'formula',
            title: 'Công thức nhân xác suất tổng quát cho $n$ biến cố (Công thức 8)',
            formula: String.raw`P(A_1 A_2 \dots A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 A_2) \cdots P(A_n \mid A_1 A_2 \dots A_{n-1})`,
            condition: String.raw`Cho họ $n$ biến cố $A_i$ ($i = 1, \dots, n$) với điều kiện $P(A_1 A_2 \dots A_{n-1}) > 0$.`,
          },
          {
            type: 'formula',
            title: 'Hai biến cố độc lập (Independent events, Công thức 9)',
            formula: String.raw`\begin{aligned}
P(AB) &= P(A)\cdot P(B) \\
\implies P(A \mid B) &= P(A), \qquad P(B \mid A) = P(B)
\end{aligned}`,
            condition: String.raw`Hai biến cố $A$ và $B$ được gọi là độc lập với nhau nếu $P(AB) = P(A)\cdot P(B)$. Hệ quả $P(A \mid B) = P(A)$ và $P(B \mid A) = P(B)$ có nghĩa khi $P(B) > 0, P(A) > 0$.`,
          },
          {
            type: 'formula',
            title: 'Định nghĩa $n$ biến cố độc lập toàn phần',
            formula: String.raw`\begin{aligned}
P(A_i A_j) &= P(A_i)\,P(A_j) \\
P(A_i A_j A_k) &= P(A_i)\,P(A_j)\,P(A_k) \\
&\;\;\vdots \\
P(A_1 A_2 \dots A_n) &= P(A_1)\,P(A_2) \cdots P(A_n)
\end{aligned}`,
            condition: String.raw`Phải thỏa mãn với **mọi** tổ hợp chập $2$ $(i, j)$, chập $3$ $(i, j, k)$, ..., cho đến chập $n$ của $n$ chỉ số.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Chú ý (Slide 55): Độc lập từng đôi một KHÔNG suy ra độc lập toàn phần',
            content: String.raw`Sự độc lập từng đôi một không dẫn đến sự độc lập toàn phần (xem minh họa trực tiếp ở **Ví dụ 13**). [Gợi ý tư duy] Tránh nhầm lẫn giữa **xung khắc** ($AB = \emptyset$) và **độc lập** ($P(AB) = P(A)P(B)$): khi $P(A) > 0$ và $P(B) > 0$, hai biến cố xung khắc không thể độc lập vì $P(AB) = 0 \neq P(A)P(B)$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Bản chất "thu hẹp không gian mẫu" của xác suất có điều kiện',
              content: String.raw`[Gợi ý tư duy] Khi biết chắc chắn biến cố $B$ đã xảy ra, toàn bộ phần nằm ngoài $B$ bị loại bỏ — $B$ trở thành **không gian mẫu mới** thay cho $\Omega$. Khi đó, những kết quả thuận lợi cho $A$ còn sống sót chính là phần giao $AB$, nên xác suất mới chính là tỷ lệ $P(AB) / P(B)$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Độc lập = "biết thêm thông tin không làm thay đổi dự đoán"',
              content: String.raw`[Gợi ý tư duy] $A$ và $B$ độc lập có nghĩa là việc biết $B$ đã xảy ra **không cung cấp thêm thông tin gì** cho $A$, tức $P(A \mid B) = P(A)$. Ngược lại, hai biến cố **xung khắc** (có xác suất dương) lại phụ thuộc nhau cực mạnh: hễ biết $B$ xảy ra thì chắc chắn $A$ không thể xảy ra ($P(A \mid B) = 0 \neq P(A)$)!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Suy diễn Công thức nhân (7), (8) và tính chất độc lập từ Định nghĩa 4',
              formula: String.raw`\begin{aligned}
P(A \mid B) &= \frac{P(AB)}{P(B)} \implies P(AB) = P(A \mid B)\,P(B) \\
P(A_1 A_2 A_3) &= P((A_1 A_2)\,A_3) = P(A_1 A_2)\,P(A_3 \mid A_1 A_2) \\
               &= P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 A_2) \\
\text{If } P(AB) &= P(A)P(B) \text{ and } P(B) > 0 \implies P(A \mid B) = \frac{P(A)P(B)}{P(B)} = P(A)
\end{aligned}`,
              condition: String.raw`Áp dụng quy nạp theo $n$ từ công thức nhân $2$ biến cố ta thu được ngay Công thức nhân tổng quát (8).`,
            },
            {
              type: 'formula',
              title: String.raw`Kiểm chứng tính chất 4 của xác suất có điều kiện: $P(\overline{A} \mid B) = 1 - P(A \mid B)$`,
              formula: String.raw`\begin{aligned}
B &= AB + \overline{A}B \quad \text{with } (AB)(\overline{A}B) = \emptyset \\
\implies P(B) &= P(AB) + P(\overline{A}B) \\
\implies 1 &= \frac{P(AB)}{P(B)} + \frac{P(\overline{A}B)}{P(B)} = P(A \mid B) + P(\overline{A} \mid B) \\
\implies P(\overline{A} \mid B) &= 1 - P(A \mid B)
\end{aligned}`,
              condition: String.raw`Với $P(B) > 0$. Lưu ý phần bù chỉ lấy trên biến cố đứng **trước** dấu gạch đứng, KHÔNG có công thức $P(A \mid \overline{B}) = 1 - P(A \mid B)$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề có cụm từ "Biết rằng $B$ đã xảy ra...", "Giả sử đã chọn được $B$...", hỏi xác suất xảy ra $A$.',
              method: String.raw`Xác định đúng biến cố điều kiện $B$ đứng **sau** dấu gạch đứng, rồi tính $P(A \mid B) = \frac{P(AB)}{P(B)}$ (hoặc thu hẹp trực tiếp không gian mẫu về $B$).`,
              note: String.raw`Tuyệt đối không đảo ngược $P(A \mid B)$ thành $P(B \mid A)$ (như hai câu (a) và (b) của Ví dụ 10).`,
            },
            {
              signal:
                'Đề cho phép thử lặp nhiều bước **lần lượt không hoàn lại** (lấy từng ống thuốc, từng lá bài, từng sản phẩm...).',
              method: String.raw`Dùng Công thức nhân xác suất tổng quát $P(A_1 A_2 \dots A_n) = P(A_1)P(A_2 \mid A_1)\cdots$, nhớ cập nhật cả tử số và mẫu số sau mỗi lần lấy.`,
              note: 'Nếu đề không cố định thứ tự (ví dụ "2 tốt, 1 kém"), nhớ cộng tất cả các hoán vị vị trí (hoặc kiểm tra chéo bằng tổ hợp).',
            },
            {
              signal:
                'Đề yêu cầu kiểm tra $2$ biến cố $A, B$ có độc lập không, hoặc kiểm tra $3$ biến cố $A, B, C$ có độc lập toàn phần không.',
              method: String.raw`Với 2 biến cố: tính $P(A), P(B), P(AB)$ và so sánh $P(AB)$ với $P(A)P(B)$. Với 3 biến cố: phải kiểm tra đủ **4 đẳng thức** (3 cặp đôi + tích bộ ba $P(ABC) = P(A)P(B)P(C)$).`,
              note: 'Chỉ cần một đẳng thức sai là kết luận ngay không độc lập toàn phần.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c1-ex7',
            title: 'Ví dụ 9 — Xác suất có điều kiện với bộ bài tây 52 lá',
            difficulty: 'basic',
            problem: String.raw`Một bộ bài tây có $52$ lá được trộn kỹ. Chọn ngẫu nhiên $1$ lá. Biết đã chọn được lá đỏ. Tính xác suất lá đó là lá át cơ.`,
            thinkingSteps: [
              String.raw`Xác định biến cố điều kiện $B =$ "chọn được lá đỏ" (có $26$ lá đỏ gồm $13$ cơ và $13$ rô trong $52$ lá).`,
              String.raw`Xác định biến cố cần tính $A =$ "chọn được lá át cơ" (chỉ có $1$ lá duy nhất trong bộ bài, và lá át cơ hiển nhiên là lá đỏ nên $A \subset B \implies AB = A$).`,
              String.raw`Áp dụng Định nghĩa 4: $P(A \mid B) = \frac{P(AB)}{P(B)}$ (hoặc kiểm tra nhanh bằng không gian mẫu thu hẹp $26$ lá đỏ).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Đặt biến cố và tính xác suất thành phần',
                content: String.raw`Gọi $B =$ "chọn được lá đỏ" và $A =$ "chọn được lá át cơ".
Trong bộ bài tây $52$ lá có $26$ lá đỏ ($13$ cơ, $13$ rô) và $1$ lá át cơ. Vì át cơ là lá đỏ nên $A \subset B$, suy ra $AB = A$.
Ta có: $P(B) = \frac{26}{52} = \frac{1}{2}$ và $P(AB) = P(A) = \frac{1}{52}$.`,
              },
              {
                type: 'formula',
                title: '2. Áp dụng công thức xác suất có điều kiện (Công thức 5)',
                formula: String.raw`P(A \mid B) = \frac{P(AB)}{P(B)} = \frac{1/52}{26/52} = \frac{1}{26} \approx 0.0385`,
              },
            ],
            pitfalls: [
              String.raw`Trả lời nhầm là $\frac{1}{52}$ (bỏ quên thông tin điều kiện "biết đã chọn được lá đỏ").`,
              String.raw`Nhầm tổng số lá đỏ là $13$ (chỉ tính chất cơ mà quên chất rô).`,
            ],
          },
          {
            id: 'mth00044-c1-ex8',
            title: 'Ví dụ 10 — Xác suất có điều kiện hai chiều (Nhóm 300 người và hút thuốc)',
            difficulty: 'basic',
            problem: String.raw`Một nhóm gồm $300$ người trong đó có $200$ nam và $100$ nữ. Trong $200$ nam có $100$ người hút thuốc. Trong $100$ nữ có $20$ người hút thuốc. Chọn ngẫu nhiên một người.
a) Biết đã chọn được nữ, tính xác suất người đó là người hút thuốc?
b) Biết đã chọn được người hút thuốc, tính xác suất người đó là nam?`,
            thinkingSteps: [
              String.raw`Lập bảng chéo $2 \times 2$ theo giới tính (nam $M$, nữ $F$) và tình trạng hút thuốc ($H$, $H^c$) để thấy ngay tổng số người hút thuốc là $100 + 20 = 120$.`,
              String.raw`Câu (a) hỏi $P(H \mid F)$ (điều kiện là nữ $F$).`,
              String.raw`Câu (b) hỏi $P(M \mid H)$ (điều kiện là người hút thuốc $H$). Phân biệt thật rõ chiều điều kiện của hai câu!`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: '1. Bảng phân loại $300$ người theo giới tính và tình trạng hút thuốc',
                headers: ['Giới tính', 'Hút thuốc ($H$)', 'Không hút thuốc ($H^c$)', 'Tổng'],
                rows: [
                  ['Nam ($M$)', String.raw`$100$`, String.raw`$100$`, String.raw`$200$`],
                  ['Nữ ($F$)', String.raw`$20$`, String.raw`$80$`, String.raw`$100$`],
                  ['Tổng', String.raw`$120$`, String.raw`$180$`, String.raw`$300$`],
                ],
              },
              {
                type: 'formula',
                title: '2. Câu a) Xác suất là người hút thuốc, biết đã chọn được nữ',
                formula: String.raw`P(H \mid F) = \frac{P(HF)}{P(F)} = \frac{20/300}{100/300} = \frac{20}{100} = \frac{1}{5} = 0.2`,
              },
              {
                type: 'formula',
                title: '3. Câu b) Xác suất là nam, biết đã chọn được người hút thuốc',
                formula: String.raw`P(M \mid H) = \frac{P(MH)}{P(H)} = \frac{100/300}{120/300} = \frac{100}{120} = \frac{5}{6} \approx 0.8333`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (b), tính nhầm $P(H \mid M) = \frac{100}{200} = 0.5$ thay vì $P(M \mid H) = \frac{100}{120} = \frac{5}{6}$ do đảo ngược biến cố điều kiện.`,
              String.raw`Ở câu (a), nhầm xác suất có điều kiện $P(H \mid F) = \frac{20}{100}$ với xác suất giao $P(HF) = \frac{20}{300}$.`,
            ],
          },
          {
            id: 'mth00044-c1-ex9',
            title: 'Ví dụ 11 — Công thức nhân xác suất: Lấy lần lượt không hoàn lại 3 ống thuốc',
            difficulty: 'medium',
            problem: String.raw`Một hộp có $10$ ống thuốc, trong đó có $5$ ống thuốc kém chất lượng. Lấy ngẫu nhiên lần lượt không hoàn lại $3$ ống thuốc. Tính xác suất:
a) Lấy được $3$ ống thuốc tốt.
b) Lấy được $2$ ống thuốc tốt, $1$ kém chất lượng.`,
            thinkingSteps: [
              String.raw`Trong hộp $10$ ống có $5$ ống kém chất lượng nên có $10 - 5 = 5$ ống thuốc tốt.`,
              String.raw`Gọi $T_i =$ "ống thứ $i$ tốt" và $K_i = T_i^c =$ "ống thứ $i$ kém chất lượng" ($i = 1, 2, 3$).`,
              String.raw`Câu (a): áp dụng trực tiếp Công thức nhân xác suất (8) cho $T_1 T_2 T_3$; sau mỗi lần rút không hoàn lại, số ống còn lại giảm $1$.`,
              String.raw`Câu (b): vì lấy lần lượt nên ống kém chất lượng có thể rơi vào lần 1, lần 2 hoặc lần 3 $\implies$ tách thành $3$ trường hợp đôi một xung khắc rồi cộng lại (có thể kiểm tra chéo bằng xác suất cổ điển $\frac{C_5^2 C_5^1}{C_{10}^3}$).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Đặt biến cố',
                content: String.raw`Hộp có $5$ ống thuốc tốt và $5$ ống thuốc kém chất lượng.
Gọi $T_i =$ "lần thứ $i$ lấy được ống tốt", $K_i =$ "lần thứ $i$ lấy được ống kém chất lượng" ($i = 1, 2, 3$).`,
              },
              {
                type: 'formula',
                title: '2. Câu a) Biến cố $A = T_1 T_2 T_3$ (lấy được $3$ ống thuốc tốt)',
                formula: String.raw`\begin{aligned}
P(A) &= P(T_1 T_2 T_3) = P(T_1)\,P(T_2 \mid T_1)\,P(T_3 \mid T_1 T_2) \\
     &= \frac{5}{10} \cdot \frac{4}{9} \cdot \frac{3}{8} = \frac{60}{720} = \frac{1}{12} \approx 0.0833
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo bằng tổ hợp: $P(A) = \frac{C_5^3}{C_{10}^3} = \frac{10}{120} = \frac{1}{12}$.`,
              },
              {
                type: 'formula',
                title: '3. Câu b) Biến cố $B$ (lấy được $2$ ống tốt và $1$ ống kém chất lượng)',
                formula: String.raw`\begin{aligned}
B &= T_1 T_2 K_3 + T_1 K_2 T_3 + K_1 T_2 T_3 \\
P(T_1 T_2 K_3) &= \frac{5}{10} \cdot \frac{4}{9} \cdot \frac{5}{8} = \frac{5}{36} \\
P(T_1 K_2 T_3) &= \frac{5}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} = \frac{5}{36} \\
P(K_1 T_2 T_3) &= \frac{5}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} = \frac{5}{36} \\
\implies P(B) &= \frac{5}{36} + \frac{5}{36} + \frac{5}{36} = \frac{15}{36} = \frac{5}{12} \approx 0.4167
\end{aligned}`,
                condition: String.raw`Ba biến cố $T_1 T_2 K_3$, $T_1 K_2 T_3$, $K_1 T_2 T_3$ đôi một xung khắc. Kiểm tra chéo bằng tổ hợp: $P(B) = \frac{C_5^2 C_5^1}{C_{10}^3} = \frac{50}{120} = \frac{5}{12}$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (b), chỉ tính một thứ tự $P(T_1 T_2 K_3) = \frac{5}{36}$ mà quên nhân $3$ cho $3$ vị trí xuất hiện của ống kém chất lượng.`,
              String.raw`Quên điều kiện "không hoàn lại" nên giữ nguyên mẫu số $10$ ở các lần rút sau.`,
            ],
          },
          {
            id: 'mth00044-c1-ex10',
            title: 'Ví dụ 12 — Kiểm tra sự độc lập của hai biến cố (Giới tính 2 đứa con)',
            difficulty: 'basic',
            problem: String.raw`Khảo sát giới tính của đứa con thứ nhất và thứ hai trong các gia đình có $2$ con có độc lập với nhau hay không (xét thứ tự sinh trước/sau)?`,
            thinkingSteps: [
              String.raw`Xây dựng không gian biến cố sơ cấp $\Omega$ gồm $4$ khả năng có thứ tự sinh trước/sau (giả sử đồng khả năng): $TT, TG, GT, GG$.`,
              String.raw`Chọn hai biến cố đại diện $A =$ "Con đầu là con trai" và $B =$ "Con thứ hai là con gái" (theo Bài giải 2 trong slide).`,
              String.raw`Tính $P(A)$, $P(B)$ và $P(AB)$, rồi kiểm tra đẳng thức định nghĩa $P(AB) = P(A) \cdot P(B)$.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Không gian mẫu và đặt biến cố (theo Bài giải 2 trong slide)',
                content: String.raw`Không gian biến cố sơ cấp của phép thử: $\Omega = \{TT, TG, GT, GG\}$ (gồm $4$ kết quả đồng khả năng, với $T$: trai, $G$: gái).
Đặt:
- $A =$ "Con đầu là con trai" $= \{TT, TG\}$
- $B =$ "Con thứ hai là con gái" $= \{TG, GG\}$`,
              },
              {
                type: 'formula',
                title: '2. Kiểm tra điều kiện độc lập (Công thức 9)',
                formula: String.raw`\begin{aligned}
P(A) &= \frac{2}{4} = \frac{1}{2}, \qquad P(B) = \frac{2}{4} = \frac{1}{2} \\
AB &= \{TG\} \implies P(AB) = \frac{1}{4} = \frac{1}{2} \cdot \frac{1}{2} = P(A)\cdot P(B)
\end{aligned}`,
                condition: String.raw`Vậy $A$ và $B$ là hai biến cố độc lập.`,
              },
            ],
            pitfalls: [
              String.raw`Không phân biệt thứ tự sinh (gộp $TG$ và $GT$ làm một phần tử rồi coi 3 kết quả $\{TT, TG, GG\}$ đồng khả năng) dẫn đến sai xác suất.`,
            ],
          },
          {
            id: 'mth00044-c1-ex11',
            title: 'Ví dụ 13 — Phản ví dụ: Ba biến cố độc lập từng đôi một nhưng không độc lập toàn phần',
            difficulty: 'medium',
            problem: String.raw`Xét phép thử ngẫu nhiên có các kết quả đồng khả năng $\Omega = \{\omega_1, \omega_2, \omega_3, \omega_4\}$ với $\mathbb{P}(\omega_1) = \mathbb{P}(\omega_2) = \mathbb{P}(\omega_3) = \mathbb{P}(\omega_4) = \frac{1}{4}$. Đặt $A = \{\omega_1, \omega_4\}$, $B = \{\omega_2, \omega_4\}$, $C = \{\omega_3, \omega_4\}$. Tính $P(AB)$, $P(AC)$, $P(BC)$ và $P(ABC)$, từ đó nhận xét về sự độc lập của $A, B, C$.`,
            thinkingSteps: [
              String.raw`Tính xác suất của từng biến cố đơn $P(A), P(B), P(C)$ trên không gian mẫu đồng khả năng gồm $4$ phần tử.`,
              String.raw`Tìm lần lượt các tập giao đôi $AB, AC, BC$ và tập giao ba $ABC$ rồi tính xác suất tương ứng.`,
              String.raw`So sánh từng xác suất giao với tích các xác suất thành phần để kiểm tra đủ điều kiện độc lập của $3$ biến cố.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bảng phân bố xác suất đề bài (Slide 53)',
                headers: [String.raw`$\omega$`, String.raw`$\omega_1$`, String.raw`$\omega_2$`, String.raw`$\omega_3$`, String.raw`$\omega_4$`],
                rows: [[String.raw`$\mathbb{P}(\omega)$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{4}$`, String.raw`$\frac{1}{4}$`]],
              },
              {
                type: 'formula',
                title: '1. Tính xác suất các biến cố đơn và các giao đôi',
                formula: String.raw`\begin{aligned}
P(A) &= P(B) = P(C) = \frac{2}{4} = \frac{1}{2} \\
AB &= \{\omega_4\} \implies P(AB) = \frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2} = P(A)P(B) \\
AC &= \{\omega_4\} \implies P(AC) = \frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2} = P(A)P(C) \\
BC &= \{\omega_4\} \implies P(BC) = \frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2} = P(B)P(C)
\end{aligned}`,
                condition: String.raw`Ba biến cố $A, B, C$ độc lập từng đôi một.`,
              },
              {
                type: 'formula',
                title: '2. Tính $P(ABC)$ và so sánh với $P(A)P(B)P(C)$',
                formula: String.raw`\begin{aligned}
ABC &= \{\omega_4\} \implies P(ABC) = \frac{1}{4} \\
P(A)P(B)P(C) &= \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8} \neq \frac{1}{4} = P(ABC)
\end{aligned}`,
                condition: String.raw`Kết luận: $A, B, C$ **độc lập từng đôi một** nhưng **không độc lập toàn phần** (minh họa trực tiếp cho Chú ý ở Slide 55).`,
              },
            ],
            pitfalls: [
              String.raw`Chỉ kiểm tra $3$ đẳng thức giao đôi rồi kết luận vội rằng $A, B, C$ độc lập với nhau.`,
              String.raw`Nhầm chiều ngược lại: nếu chỉ kiểm tra $P(ABC) = P(A)P(B)P(C)$ mà bỏ qua các cặp đôi cũng chưa đủ để kết luận $3$ biến cố độc lập toàn phần.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nắm vững Định nghĩa 4: $P(A \mid B) = \frac{P(AB)}{P(B)}$ ($P(B) > 0$) và 4 tính chất của xác suất có điều kiện.`,
          String.raw`Sử dụng thành thạo Công thức nhân (7) & (8) cho các bài toán rút lần lượt không hoàn lại.`,
          String.raw`Phân biệt rạch ròi: **độc lập** ($P(AB) = P(A)P(B)$) vs **xung khắc** ($AB = \emptyset$).`,
          String.raw`Nhớ đủ điều kiện cho $n$ biến cố độc lập toàn phần và biết rõ độc lập từng đôi một KHÔNG suy ra độc lập toàn phần.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c1-fc10',
            question: String.raw`Công thức định nghĩa xác suất có điều kiện $P(A \mid B)$ và điều kiện tồn tại?`,
            answer: String.raw`$P(A \mid B) = \frac{P(AB)}{P(B)}$ với điều kiện $P(B) > 0$.`,
            tag: 'XS điều kiện',
          },
          {
            id: 'mth00044-c1-fc11',
            question: String.raw`Liệt kê $4$ tính chất của xác suất có điều kiện (với $P(B) > 0$).`,
            answer: String.raw`1) $0 \le P(A \mid B) \le 1$; 2) $P(B \mid B) = 1$; 3) Nếu $AC = \emptyset$ thì $P[(A+C) \mid B] = P(A \mid B) + P(C \mid B)$; 4) $P(\overline{A} \mid B) = 1 - P(A \mid B)$.`,
            tag: 'Tính chất',
          },
          {
            id: 'mth00044-c1-fc12',
            question: String.raw`Viết công thức nhân xác suất tổng quát cho $n$ biến cố $A_1, A_2, \dots, A_n$.`,
            answer: String.raw`$P(A_1 A_2 \dots A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 A_2) \cdots P(A_n \mid A_1 A_2 \dots A_{n-1})$.`,
            tag: 'Công thức nhân',
          },
          {
            id: 'mth00044-c1-fc13',
            question: String.raw`Nếu $A, B$ độc lập (với $P(A) > 0, P(B) > 0$) thì $P(AB)$, $P(A \mid B)$ và $P(B \mid A)$ bằng gì?`,
            answer: String.raw`$P(AB) = P(A)\cdot P(B)$, từ đó suy ra $P(A \mid B) = P(A)$ và $P(B \mid A) = P(B)$.`,
            tag: 'Độc lập',
          },
          {
            id: 'mth00044-c1-fc14',
            question: String.raw`Ba biến cố $A, B, C$ độc lập từng đôi một có chắc chắn độc lập toàn phần không?`,
            answer: String.raw`Không. Cần thỏa thêm $P(ABC) = P(A)P(B)P(C)$. Phản ví dụ (Ví dụ 13): $A=\{\omega_1,\omega_4\}, B=\{\omega_2,\omega_4\}, C=\{\omega_3,\omega_4\}$ có $P(AB)=P(AC)=P(BC)=\frac{1}{4}$ nhưng $P(ABC)=\frac{1}{4} \neq \frac{1}{8}$.`,
            tag: 'Phản ví dụ',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: Công thức xác suất đầy đủ & Công thức Bayes
      // =========================================================================
      {
        id: 'MTH00044-c1-t4',
        title: 'Công thức xác suất đầy đủ & Công thức Bayes',
        summary:
          'Định nghĩa 5 Công thức xác suất đầy đủ (Total Probability Rule), Định nghĩa 6 Công thức Bayes (Bayes Formula) và hệ thống 5 bài toán trọng tâm: rút thăm công bằng, tỷ lệ phế phẩm nhiều đội/ca, dịch tễ bệnh tim và xét nghiệm y khoa.',
        keywords: [
          'công thức xác suất đầy đủ',
          'công thức xác suất toàn phần',
          'total probability rule',
          'công thức bayes',
          'bayes formula',
          'hệ đầy đủ các biến cố',
          'xác suất hậu nghiệm',
          'dương tính',
          'chẩn đoán đúng',
          'phế phẩm',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Điều kiện tiên quyết: Hệ đầy đủ các biến cố (Nhóm giả thuyết)',
            items: [
              String.raw`Họ biến cố $A_1, A_2, \dots, A_n$ là một **hệ đầy đủ** nếu $A_i A_j = \emptyset$ ($\forall i \neq j$) và $A_1 + A_2 + \cdots + A_n = \Omega$.`,
              String.raw`Hệ quả để kiểm tra nhanh trước khi tính: $\sum_{i=1}^{n} P(A_i) = 1$.`,
              String.raw`Với mọi biến cố $B$ trong cùng phép thử, ta có phân hoạch thành các biến cố đôi một xung khắc: $B = A_1 B + A_2 B + \cdots + A_n B$.`,
            ],
          },
          {
            type: 'formula',
            title: 'Định nghĩa 5 — Công thức xác suất đầy đủ (Total Probability Rule, Công thức 10)',
            formula: String.raw`P(B) = P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2) + \cdots + P(A_n)P(B \mid A_n) = \sum_{i=1}^{n} P(A_i)P(B \mid A_i)`,
            condition: String.raw`Cho $A_i$ ($i = 1, \dots, n$) là hệ đầy đủ các biến cố và $B$ là một biến cố nào đó trong cùng phép thử.`,
          },
          {
            type: 'formula',
            title: 'Định nghĩa 6 — Công thức Bayes (Bayes Formula, Công thức 12)',
            formula: String.raw`P(A_i \mid B) = \frac{P(A_i)P(B \mid A_i)}{P(B)} = \frac{P(A_i)P(B \mid A_i)}{\sum_{j=1}^{n} P(A_j)P(B \mid A_j)}`,
            condition: String.raw`Cho $A_i$ ($i = 1, \dots, n$) là hệ đầy đủ các biến cố và $B$ là biến cố liên quan đến hệ sao cho $P(B) > 0$; công thức đúng với mọi $i = \overline{1, n}$.`,
          },
          {
            type: 'table',
            title: 'So sánh nhanh Công thức Xác suất đầy đủ và Công thức Bayes',
            headers: ['Tiêu chí', 'Xác suất đầy đủ (Toàn phần)', 'Công thức Bayes'],
            rows: [
              [
                'Đại lượng cần tìm',
                String.raw`Xác suất xảy ra kết quả $P(B)$`,
                String.raw`Xác suất nguyên nhân $P(A_i \mid B)$ khi biết $B$ đã xảy ra`,
              ],
              [
                'Chiều suy luận',
                String.raw`Thuận: từ các nhánh $A_i$ đi tới $B$`,
                String.raw`Ngược: từ kết quả $B$ truy ngược về nhánh $A_i$`,
              ],
              [
                'Biểu thức',
                String.raw`$\sum_{i=1}^{n} P(A_i)P(B \mid A_i)$`,
                String.raw`$\frac{P(A_i)P(B \mid A_i)}{P(B)}$ (tử là số hạng thứ $i$ của tổng ở mẫu)`,
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Sơ đồ cây 2 tầng nối Xác suất đầy đủ với Công thức Bayes',
              content: String.raw`[Gợi ý tư duy] Mọi bài toán xác suất đầy đủ / Bayes đều là một **cây xác suất 2 tầng**: tầng 1 rẽ thành các nhánh nguyên nhân $A_1, \dots, A_n$ mang xác suất $P(A_i)$ (tổng bằng $1$); tầng 2 từ mỗi nhánh $A_i$ đi tiếp sang kết quả $B$ mang xác suất $P(B \mid A_i)$. **Công thức xác suất đầy đủ** cộng tất cả các con đường đi tới $B$; còn **Công thức Bayes** lấy đúng tỷ trọng của nhánh đi qua $A_i$ chia cho tổng tất cả các con đường dẫn tới $B$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Nghịch lý dương tính giả trong bài toán xét nghiệm y khoa',
              content: String.raw`[Gợi ý tư duy] Ở Ví dụ 17, dù xét nghiệm có độ nhạy $97\%$ và tỷ lệ dương tính giả chỉ $1\%$, xác suất thực sự bị bệnh khi dương tính chỉ khoảng $32.77\%$! Lý do là tỷ lệ bệnh trong cộng đồng rất thấp ($0.5\%$): số người khỏe mạnh đông gấp $199$ lần số người bệnh, nên $1\%$ của đám đông người khỏe ($0.00995$) vẫn lớn hơn gấp đôi $97\%$ của nhóm nhỏ người bệnh ($0.00485$).`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Chứng minh Công thức xác suất đầy đủ (10) và Công thức Bayes (12)',
              content: String.raw`Xuất phát từ tính chất của hệ đầy đủ $\{A_1, \dots, A_n\}$, công thức cộng cho biến cố xung khắc (3), Định nghĩa 4 và Hệ quả 1:`,
            },
            {
              type: 'formula',
              title: String.raw`Suy diễn hai công thức trụ cột từ phân hoạch $B = B\Omega$`,
              formula: String.raw`\begin{aligned}
B &= B\Omega = B(A_1 + A_2 + \cdots + A_n) = A_1 B + A_2 B + \cdots + A_n B \\
\text{Since } (A_i B)(A_j B) &= \emptyset\ (i \neq j): \quad P(B) = \sum_{i=1}^{n} P(A_i B) = \sum_{i=1}^{n} P(A_i)\,P(B \mid A_i) \\
P(A_i \mid B) &= \frac{P(A_i B)}{P(B)} = \frac{P(A_i)\,P(B \mid A_i)}{\sum_{j=1}^{n} P(A_j)\,P(B \mid A_j)}
\end{aligned}`,
              condition: String.raw`Điều kiện $P(B) > 0$ bảo đảm mẫu số trong Công thức Bayes khác $0$.`,
            },
          ],
          patterns: [
            {
              signal:
                'Đề cho nhiều nguồn / đội / ca / hộp / phân nhóm với tỷ lệ đóng góp (hoặc tỷ số như $3:3:2:2$, "nam bằng nửa nữ") và tỷ lệ phế phẩm / bệnh tương ứng, hỏi xác suất lấy ngẫu nhiên $1$ đối tượng có tính chất $B$.',
              method: String.raw`Lập hệ đầy đủ $\{A_1, \dots, A_n\}$ thỏa $\sum P(A_i) = 1$, đọc các $P(B \mid A_i)$, rồi áp dụng Công thức xác suất đầy đủ $P(B) = \sum P(A_i)P(B \mid A_i)$.`,
              note: String.raw`Nếu đề cho tỷ lệ tương đối $a:b:c:d$ thì $P(A_1) = \frac{a}{a+b+c+d}$, ...`,
            },
            {
              signal:
                'Đề cho biết kết quả $B$ đã xảy ra ("biết lấy phải phế phẩm", "thấy dương tính", "nếu $B$ được thưởng") và hỏi ngược xác suất xuất phát từ nhánh $A_k$.',
              method: String.raw`Áp dụng Công thức Bayes $P(A_k \mid B) = \frac{P(A_k)P(B \mid A_k)}{P(B)}$, tái sử dụng ngay số hạng thứ $k$ và giá trị $P(B)$ đã tính.`,
              note: String.raw`Luôn kiểm tra: tổng tất cả các xác suất hậu nghiệm $\sum_{k=1}^n P(A_k \mid B) = 1$.`,
            },
            {
              signal:
                'Đề bài xét nghiệm y khoa hỏi thêm "xác suất chẩn đoán đúng của phản ứng".',
              method: String.raw`Gộp 2 trường hợp xung khắc: "bị bệnh VÀ dương tính" ($HD$) cộng "không bị bệnh VÀ âm tính" ($H^c D^c$): $P(C) = P(H)P(D \mid H) + P(H^c)P(D^c \mid H^c)$.`,
              note: String.raw`Nhớ dùng tính chất $P(D^c \mid H^c) = 1 - P(D \mid H^c)$.`,
            },
            {
              signal:
                String.raw`Đề hỏi xác suất hợp $P(B \cup A_k)$ (ví dụ "là phế phẩm HOẶC do ca $3$ sản xuất") trong bài toán nhiều ca.`,
              method: String.raw`Kết hợp Công thức cộng và Công thức nhân: $P(B + A_k) = P(B) + P(A_k) - P(A_k)\,P(B \mid A_k)$.`,
              note: String.raw`Số hạng trừ đi $P(B A_k) = P(A_k)P(B \mid A_k)$ chính là số hạng thứ $k$ trong tổng xác suất đầy đủ!`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c1-ex12',
            title: 'Ví dụ 14 — Bài toán rút thăm công bằng (10 lá thăm, 4 lá trúng thưởng)',
            difficulty: 'basic',
            problem: String.raw`Có $10$ lá thăm, trong đó có $4$ lá thăm trúng thưởng. Sinh viên $A$ rút trước, $B$ rút sau (không hoàn lại).
a) Hỏi trò chơi có công bằng hay không?
b) Nếu $B$ được thưởng, tính xác suất $A$ được thưởng?`,
            thinkingSteps: [
              String.raw`Đặt biến cố $A =$ "Sinh viên $A$ rút trúng thưởng" ($A^c =$ "Sinh viên $A$ không trúng thưởng") và $B =$ "Sinh viên $B$ rút trúng thưởng".`,
              String.raw`Trò chơi công bằng khi và chỉ khi xác suất trúng thưởng của hai người bằng nhau: $P(B) = P(A)$.`,
              String.raw`Câu (a): vì kết quả của $B$ phụ thuộc lượt rút trước của $A$, dùng hệ đầy đủ $\{A, A^c\}$ và Công thức xác suất đầy đủ để tính $P(B)$.`,
              String.raw`Câu (b): biết $B$ trúng thưởng, hỏi ngược xác suất $A$ trúng thưởng $\implies$ áp dụng Công thức Bayes $P(A \mid B)$.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Lập hệ đầy đủ và xác suất có điều kiện',
                content: String.raw`Gọi $A =$ "Sinh viên $A$ rút trúng thưởng", $B =$ "Sinh viên $B$ rút trúng thưởng".
Hệ $\{A, A^c\}$ là hệ đầy đủ với:
- $P(A) = \frac{4}{10} = 0.4$, $P(A^c) = 1 - \frac{4}{10} = \frac{6}{10} = 0.6$.
- Nếu $A$ trúng thì còn $3$ lá trúng trong $9$ lá: $P(B \mid A) = \frac{3}{9}$.
- Nếu $A$ không trúng thì còn $4$ lá trúng trong $9$ lá: $P(B \mid A^c) = \frac{4}{9}$.`,
              },
              {
                type: 'formula',
                title: '2. Câu a) Tính $P(B)$ bằng Công thức xác suất đầy đủ',
                formula: String.raw`\begin{aligned}
P(B) &= P(A)\,P(B \mid A) + P(A^c)\,P(B \mid A^c) \\
     &= \frac{4}{10}\cdot\frac{3}{9} + \frac{6}{10}\cdot\frac{4}{9} = \frac{12 + 24}{90} = \frac{36}{90} = \frac{4}{10} = 0.4
\end{aligned}`,
                condition: String.raw`Vì $P(B) = P(A) = 0.4$ nên **trò chơi công bằng** (thứ tự rút trước hay sau không ảnh hưởng đến xác suất trúng thưởng).`,
              },
              {
                type: 'formula',
                title: String.raw`3. Câu b) Tính $P(A \mid B)$ bằng Công thức Bayes`,
                formula: String.raw`P(A \mid B) = \frac{P(A)\,P(B \mid A)}{P(B)} = \frac{\frac{4}{10}\cdot\frac{3}{9}}{\frac{4}{10}} = \frac{3}{9} = \frac{1}{3} \approx 0.3333`,
              },
            ],
            pitfalls: [
              String.raw`Cảm tính cho rằng rút trước có lợi hơn (hoặc rút sau có lợi hơn) mà không tính $P(B)$ theo công thức xác suất đầy đủ.`,
              String.raw`Ở câu (b), nhầm $P(A \mid B)$ với $P(A) = 0.4$ (tưởng nhầm $A$ và $B$ độc lập, trong khi rút không hoàn lại khiến $A$ và $B$ phụ thuộc: $P(A \mid B) = \frac{1}{3} < 0.4$).`,
            ],
          },
          {
            id: 'mth00044-c1-ex13',
            title: 'Ví dụ 15 — Công thức xác suất đầy đủ: Phế phẩm của 4 đội sản xuất nông trường',
            difficulty: 'basic',
            problem: String.raw`Một nông trường có $4$ đội sản xuất. Đội $1$ sản xuất $1/3$ tổng sản lượng nông sản của nông trường. Đội $2$ sản xuất $1/4$ tổng sản lượng, đội $3$ sản xuất $1/4$ tổng sản lượng và đội $4$ sản xuất $1/6$ tổng sản lượng. Tỉ lệ phế phẩm tương ứng với các đội sản xuất là $0.15$; $0.08$; $0.05$ và $0.01$. Lấy ngẫu nhiên một sản phẩm trong kho của nông trường. Tìm xác suất để lấy phải một phế phẩm.`,
            thinkingSteps: [
              String.raw`Đặt $A_i =$ "Sản phẩm chọn được do đội thứ $i$ sản xuất" ($i = 1, 2, 3, 4$) và $B =$ "Sản phẩm chọn được là một phế phẩm".`,
              String.raw`Kiểm tra hệ đầy đủ: $\frac{1}{3} + \frac{1}{4} + \frac{1}{4} + \frac{1}{6} = \frac{4 + 3 + 3 + 2}{12} = 1$.`,
              String.raw`Thay các giá trị $P(A_i)$ và $P(B \mid A_i)$ vào Công thức xác suất đầy đủ (Công thức 11 trong slide).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Đặt biến cố và hệ đầy đủ (theo lời giải Slides 59–61)',
                content: String.raw`Gọi $A_i =$ "Sản phẩm chọn được do đội thứ $i$ sản xuất" ($i = 1, 2, 3, 4$) và $B =$ "Sản phẩm chọn được là một phế phẩm".
Vì chỉ lấy ngẫu nhiên một sản phẩm nên $\{A_1, A_2, A_3, A_4\}$ là một hệ đầy đủ và theo giả thiết:
- $P(A_1) = \frac{1}{3}$, $P(A_2) = P(A_3) = \frac{1}{4}$, $P(A_4) = \frac{1}{6}$
- $P(B \mid A_1) = 0.15$, $P(B \mid A_2) = 0.08$, $P(B \mid A_3) = 0.05$, $P(B \mid A_4) = 0.01$.`,
              },
              {
                type: 'formula',
                title: '2. Áp dụng công thức xác suất toàn phần (Công thức 11)',
                formula: String.raw`\begin{aligned}
P(B) &= P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2) + P(A_3)P(B \mid A_3) + P(A_4)P(B \mid A_4) \\
     &= \frac{1}{3}\cdot 0.15 + \frac{1}{4}\cdot 0.08 + \frac{1}{4}\cdot 0.05 + \frac{1}{6}\cdot 0.01 \\
     &= 0.05 + 0.02 + 0.0125 + \frac{1}{600} = \frac{101}{1200} \approx 0.08417
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Tính sai trung bình cộng đơn giản $\frac{0.15 + 0.08 + 0.05 + 0.01}{4} = 0.0725$ thay vì trung bình có trọng số theo sản lượng từng đội.`,
            ],
          },
          {
            id: 'mth00044-c1-ex14',
            title: 'Ví dụ 16 — Công thức xác suất đầy đủ: Xác suất bị bệnh tim trong đám đông',
            difficulty: 'basic',
            problem: String.raw`Một đám đông có số đàn ông bằng nửa số phụ nữ. Xác suất để đàn ông bị bệnh tim là $0.06$ và phụ nữ là $0.036$. Chọn ngẫu nhiên $1$ người từ đám đông, tính xác suất để người này bị bệnh tim.`,
            thinkingSteps: [
              String.raw`Chuyển dữ kiện "số đàn ông bằng nửa số phụ nữ" thành xác suất hệ đầy đủ $\{A_1, A_2\}$: $P(A_1) = \frac{1}{2}P(A_2)$ và $P(A_1) + P(A_2) = 1 \implies P(A_1) = \frac{1}{3},\ P(A_2) = \frac{2}{3}$.`,
              String.raw`Đọc xác suất có điều kiện $P(B \mid A_1) = 0.06$ và $P(B \mid A_2) = 0.036$.`,
              String.raw`Áp dụng Công thức xác suất đầy đủ để tính $P(B)$.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Xác định hệ đầy đủ từ tỷ lệ giới tính',
                content: String.raw`Gọi $A_1 =$ "Người được chọn là đàn ông", $A_2 =$ "Người được chọn là phụ nữ", và $B =$ "Người được chọn bị bệnh tim".
Vì số đàn ông bằng nửa số phụ nữ nên tỷ lệ đàn ông : phụ nữ là $1 : 2$. Suy ra $\{A_1, A_2\}$ là hệ đầy đủ với:
- $P(A_1) = \frac{1}{3}$, $P(A_2) = \frac{2}{3}$
- $P(B \mid A_1) = 0.06$, $P(B \mid A_2) = 0.036$.`,
              },
              {
                type: 'formula',
                title: '2. Áp dụng công thức xác suất đầy đủ',
                formula: String.raw`\begin{aligned}
P(B) &= P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2) \\
     &= \frac{1}{3}\cdot 0.06 + \frac{2}{3}\cdot 0.036 \\
     &= 0.02 + 0.024 = 0.044 = \frac{11}{250}
\end{aligned}`,
              },
            ],
            pitfalls: [
              String.raw`Đọc nhầm "số đàn ông bằng nửa số phụ nữ" thành $P(A_1) = \frac{1}{2}$ (sai vì khi đó $P(A_2) = \frac{1}{2}$, tức số đàn ông bằng số phụ nữ!).`,
            ],
          },
          {
            id: 'mth00044-c1-ex15',
            title: 'Ví dụ 17 — Bài toán xét nghiệm y khoa: Dương tính, Bayes & Chẩn đoán đúng',
            difficulty: 'hard',
            problem: String.raw`Dùng phản ứng thì phát hiện $5$ người bị bệnh trong $1000$ người, nếu người bị bệnh thì phản ứng dương tính $97\%$, nếu người không bị bệnh thì phản ứng dương tính $1\%$.
a) Tìm xác suất dương tính của phản ứng.
b) Một người làm phản ứng thấy dương tính, tìm xác suất người đó là người bị bệnh.
c) Tìm xác suất chuẩn đoán đúng của phản ứng.`,
            thinkingSteps: [
              String.raw`Đặt hệ đầy đủ $\{H, H^c\}$ với $H =$ "người đó bị bệnh" ($P(H) = \frac{5}{1000} = 0.005$, $P(H^c) = 0.995$), và $D =$ "phản ứng dương tính".`,
              String.raw`Ghi đầy đủ 4 xác suất có điều kiện: $P(D \mid H) = 0.97 \implies P(D^c \mid H) = 0.03$; $P(D \mid H^c) = 0.01 \implies P(D^c \mid H^c) = 0.99$.`,
              String.raw`Câu (a): dùng Công thức xác suất đầy đủ tính $P(D)$.`,
              String.raw`Câu (b): biết $D$ xảy ra, tính xác suất hậu nghiệm $P(H \mid D)$ bằng Công thức Bayes.`,
              String.raw`Câu (c): "chẩn đoán đúng" gồm 2 trường hợp xung khắc: bị bệnh mà dương tính ($HD$) HOẶC không bị bệnh mà âm tính ($H^c D^c$).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Tóm tắt mô hình xác suất',
                content: String.raw`Gọi $H =$ "Người được chọn bị bệnh", $H^c =$ "Người được chọn không bị bệnh", $D =$ "Phản ứng dương tính", $D^c =$ "Phản ứng âm tính".
Ta có hệ đầy đủ $\{H, H^c\}$ với:
- $P(H) = \frac{5}{1000} = 0.005$, $P(H^c) = 1 - 0.005 = 0.995$.
- $P(D \mid H) = 0.97 \implies P(D^c \mid H) = 0.03$.
- $P(D \mid H^c) = 0.01 \implies P(D^c \mid H^c) = 0.99$.`,
              },
              {
                type: 'formula',
                title: '2. Câu a) Xác suất dương tính của phản ứng $P(D)$',
                formula: String.raw`\begin{aligned}
P(D) &= P(H)P(D \mid H) + P(H^c)P(D \mid H^c) \\
     &= 0.005 \times 0.97 + 0.995 \times 0.01 \\
     &= 0.00485 + 0.00995 = 0.0148 = \frac{37}{2500}
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`3. Câu b) Biết dương tính, xác suất người đó bị bệnh $P(H \mid D)$`,
                formula: String.raw`\begin{aligned}
P(H \mid D) &= \frac{P(H)P(D \mid H)}{P(D)} \\
            &= \frac{0.00485}{0.0148} = \frac{485}{1480} = \frac{97}{296} \approx 0.3277 \ (32.77\%)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: '4. Câu c) Xác suất chẩn đoán đúng của phản ứng $P(C)$',
                formula: String.raw`\begin{aligned}
C &= HD + H^c D^c \quad \text{with } (HD)(H^c D^c) = \emptyset \\
P(C) &= P(H)P(D \mid H) + P(H^c)P(D^c \mid H^c) \\
     &= 0.005 \times 0.97 + 0.995 \times 0.99 \\
     &= 0.00485 + 0.98505 = 0.9899 = 98.99\%
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo qua biến cố "chẩn đoán sai": $P(C^c) = 0.005 \times 0.03 + 0.995 \times 0.01 = 0.0101 \implies P(C) = 1 - 0.0101 = 0.9899$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (b), làm tròn $P(D) = 0.0148 \to 0.015$ quá sớm gây sai lệch kết quả Bayes.`,
              String.raw`Ở câu (c), quên nhánh $H^c D^c$ (người không bệnh được báo âm tính cũng là chẩn đoán đúng!).`,
              String.raw`Nhầm $P(D^c \mid H^c)$ là $1 - 0.97 = 0.03$ thay vì $1 - P(D \mid H^c) = 1 - 0.01 = 0.99$.`,
            ],
          },
          {
            id: 'mth00044-c1-ex16',
            title: 'Ví dụ 19 — Bài tập tổng hợp 4 ca sản xuất (Toàn phần, Công thức cộng & Bayes)',
            difficulty: 'medium',
            problem: String.raw`Một nhà máy có bốn ca làm việc. Trung bình mỗi ngày, tỷ lệ phế phẩm của bốn ca lần lượt là $4\%, 3\%, 2\%$ và $1\%$, tương ứng từ ca $1$ đến ca $4$. Giả sử số lượng sản phẩm của bốn ca có tỷ lệ $3:3:2:2$, tương ứng từ ca $1$ đến ca $4$. Một sản phẩm được chọn ngẫu nhiên để kiểm tra.
a) Tính xác suất sản phẩm được chọn là phế phẩm.
b) Tính xác suất sản phẩm được chọn là phế phẩm hoặc được sản xuất bởi ca $3$.
c) Nếu sản phẩm được chọn là phế phẩm, thì xác suất nó là sản phẩm của ca $3$ là bao nhiêu?`,
            thinkingSteps: [
              String.raw`Từ tỷ lệ sản lượng $3:3:2:2$ (tổng $3 + 3 + 2 + 2 = 10$ phần), lập hệ đầy đủ $\{C_1, C_2, C_3, C_4\}$ với $P(C_1) = 0.3,\ P(C_2) = 0.3,\ P(C_3) = 0.2,\ P(C_4) = 0.2$.`,
              String.raw`Câu (a): dùng Công thức xác suất đầy đủ tính $P(B)$ ($B =$ "là phế phẩm").`,
              String.raw`Câu (b): đề hỏi "phế phẩm **hoặc** do ca 3 sản xuất", tức $P(B \cup C_3) = P(B) + P(C_3) - P(B C_3)$, với $P(B C_3) = P(C_3)P(B \mid C_3)$.`,
              String.raw`Câu (c): biết là phế phẩm, tính $P(C_3 \mid B)$ bằng Công thức Bayes.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Đặt biến cố và xác định hệ đầy đủ',
                content: String.raw`Gọi $C_i =$ "Sản phẩm được chọn do ca $i$ sản xuất" ($i = 1, 2, 3, 4$) và $B =$ "Sản phẩm được chọn là phế phẩm".
Tổng số phần sản lượng là $3 + 3 + 2 + 2 = 10$, nên $\{C_1, C_2, C_3, C_4\}$ là hệ đầy đủ với:
- $P(C_1) = 0.3$, $P(C_2) = 0.3$, $P(C_3) = 0.2$, $P(C_4) = 0.2$.
- $P(B \mid C_1) = 0.04$, $P(B \mid C_2) = 0.03$, $P(B \mid C_3) = 0.02$, $P(B \mid C_4) = 0.01$.`,
              },
              {
                type: 'formula',
                title: '2. Câu a) Tính xác suất lấy được phế phẩm $P(B)$',
                formula: String.raw`\begin{aligned}
P(B) &= \sum_{i=1}^{4} P(C_i)P(B \mid C_i) \\
     &= 0.3(0.04) + 0.3(0.03) + 0.2(0.02) + 0.2(0.01) \\
     &= 0.012 + 0.009 + 0.004 + 0.002 = 0.027 \ (2.7\%)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`3. Câu b) Tính xác suất là phế phẩm hoặc do ca $3$ sản xuất $P(B \cup C_3)$`,
                formula: String.raw`\begin{aligned}
P(B C_3) &= P(C_3)P(B \mid C_3) = 0.2 \times 0.02 = 0.004 \\
P(B \cup C_3) &= P(B) + P(C_3) - P(B C_3) \\
              &= 0.027 + 0.2 - 0.004 = 0.223 \ (22.3\%)
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`4. Câu c) Biết là phế phẩm, tính xác suất do ca $3$ sản xuất $P(C_3 \mid B)$`,
                formula: String.raw`P(C_3 \mid B) = \frac{P(C_3)P(B \mid C_3)}{P(B)} = \frac{0.004}{0.027} = \frac{4}{27} \approx 0.1481 \ (14.81\%)`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (b), quên trừ giao $P(B C_3) = 0.004$ dẫn đến ra nhầm $0.227$, hoặc nhầm $P(B C_3)$ thành $P(B \mid C_3) = 0.02$.`,
              String.raw`Ở câu (c), nhầm $P(C_3 \mid B)$ với $P(B \mid C_3) = 0.02$ hay $P(B C_3) = 0.004$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Luôn kiểm tra đủ điều kiện hệ đầy đủ $\sum_{i=1}^n P(A_i) = 1$ và $A_i A_j = \emptyset$ trước khi tính.`,
          String.raw`Phân biệt rõ câu hỏi **xuôi** (tính $P(B)$ — Xác suất đầy đủ) với câu hỏi **ngược** (tính $P(A_i \mid B)$ — Bayes).`,
          String.raw`Giữ phân số chính xác hoặc ít nhất $4$–$5$ chữ số thập phân cho $P(B)$ trước khi chia trong công thức Bayes.`,
          String.raw`Nắm vững công thức "chẩn đoán đúng" $P(HD) + P(H^c D^c)$ và công thức hợp $P(B \cup A_k) = P(B) + P(A_k) - P(A_k)P(B \mid A_k)$.`,
        ],
        flashcards: [
          {
            id: 'mth00044-c1-fc15',
            question: String.raw`Viết Công thức xác suất đầy đủ (Định nghĩa 5) cho hệ đầy đủ $\{A_1, \dots, A_n\}$.`,
            answer: String.raw`$P(B) = \sum_{i=1}^{n} P(A_i)P(B \mid A_i) = P(A_1)P(B \mid A_1) + \cdots + P(A_n)P(B \mid A_n)$.`,
            tag: 'Toàn phần',
          },
          {
            id: 'mth00044-c1-fc16',
            question: String.raw`Viết Công thức Bayes (Định nghĩa 6) và nêu điều kiện áp dụng.`,
            answer: String.raw`$P(A_i \mid B) = \frac{P(A_i)P(B \mid A_i)}{P(B)} = \frac{P(A_i)P(B \mid A_i)}{\sum_{j=1}^{n} P(A_j)P(B \mid A_j)}$, với $\{A_1, \dots, A_n\}$ là hệ đầy đủ và $P(B) > 0$.`,
            tag: 'Bayes',
          },
          {
            id: 'mth00044-c1-fc17',
            question: String.raw`Trong bài toán xét nghiệm y khoa ($H$: bị bệnh, $D$: dương tính), xác suất "chẩn đoán đúng" được tính như thế nào?`,
            answer: String.raw`Chẩn đoán đúng xảy ra khi bị bệnh và dương tính ($HD$) HOẶC không bị bệnh và âm tính ($H^c D^c$): $P(C) = P(H)P(D \mid H) + P(H^c)P(D^c \mid H^c)$.`,
            tag: 'Xét nghiệm',
          },
          {
            id: 'mth00044-c1-fc18',
            question: String.raw`Trong bài toán rút thăm không hoàn lại ($A$ rút trước, $B$ rút sau), trò chơi có công bằng không? Hai biến cố "$A$ trúng" và "$B$ trúng" có độc lập không?`,
            answer: String.raw`Trò chơi **công bằng** vì $P(B) = P(A)$ theo công thức xác suất đầy đủ; tuy nhiên $A$ và $B$ **không độc lập** vì rút không hoàn lại làm $P(A \mid B) \neq P(A)$.`,
            tag: 'Ứng dụng',
          },
        ],
      },
    ],
  },
];
