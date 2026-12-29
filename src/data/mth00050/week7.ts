import type { Chapter } from '../../types/exam';

export const mth00050Week7Chapters: Chapter[] = [
  {
    id: 'MTH00050-w7',
    number: 7,
    title: 'Tuần 7: Ma trận kề (§13) & Định lý Ore về đồ thị Hamilton (§12)',
    topics: [
      // =========================================================================
      // TOPIC 1: §13.1 & §13.2 — Danh sách kề, Ma trận kề & So sánh độ phức tạp
      // =========================================================================
      {
        id: 'MTH00050-w7-t1',
        title: '§13.1 & §13.2: Biểu diễn đồ thị bằng Danh sách kề, Ma trận kề & So sánh độ phức tạp',
        summary:
          'Định nghĩa đồ thị đơn, hai cách biểu diễn cơ bản của đồ thị (danh sách kề và ma trận kề) trên cả đồ thị vô hướng lẫn có hướng (Ví dụ ① và ②), cùng bảng so sánh 8 tiêu chí về bộ nhớ và độ phức tạp thao tác.',
        keywords: [
          'đồ thị đơn',
          'khuyên',
          'cạnh song song',
          'danh sách kề',
          'adjacency list',
          'ma trận kề',
          'adjacency matrix',
          'đồ thị vô hướng',
          'đồ thị có hướng',
          'so sánh biểu diễn đồ thị',
          'độ phức tạp',
          'tuần 7',
          'mục 13',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Đồ thị đơn & Hai dạng biểu diễn cơ bản (§13.1)',
            items: [
              String.raw`**Đồ thị đơn (Simple graph):** Xét đồ thị $G = (V, E)$. Đồ thị **đơn** là đồ thị **không có khuyên** (cạnh nối $1$ đỉnh với chính nó) và **không có cạnh song song** ($2$ cạnh nối cùng hai đỉnh).`,
              String.raw`**Danh sách kề (Adjacency list):** Giả sử tập đỉnh $V = \{x_1, \dots, x_n\}$. Danh sách kề của $G$ bao gồm $n$ tập hợp $\mathrm{adj}(x_i)$ cho mỗi đỉnh $x_i$ ($i = 1, 2, \dots, n$).`,
              String.raw`**Ma trận kề (Adjacency matrix):** Ma trận kề ứng với $G$ là một ma trận vuông kích thước $n \times n$, ký hiệu $M(G)$ (hay viết gọn là $M$), chỉ nhận giá trị $0$ hoặc $1$ đối với đồ thị đơn.`,
            ],
          },
          {
            type: 'formula',
            title: String.raw`Định nghĩa Danh sách kề và Ma trận kề của đồ thị đơn $G = (V, E)$`,
            formula: String.raw`\begin{aligned}
\mathrm{adj}(x_i) &= \{x_j : (x_i, x_j) \in E\}, \qquad i = 1, 2, \dots, n \\[6pt]
[M(G)]_{i,j} &= \begin{cases}
1, & (x_i, x_j) \in E, \\
0, & (x_i, x_j) \notin E.
\end{cases}
\end{aligned}`,
            condition: String.raw`Với $V = \{x_1, \dots, x_n\}$ ($|V| = n$). Với đồ thị vô hướng, $(x_i, x_j) \in E$ hiểu là cạnh không phân biệt thứ tự nối $x_i$ và $x_j$; với đồ thị có hướng, $(x_i, x_j) \in E$ là cung đi từ $x_i$ đến $x_j$. Vì đồ thị đơn không có khuyên nên mọi phần tử trên đường chéo chính đều bằng $0$: $[M(G)]_{i,i} = 0$.`,
          },
          {
            type: 'diagram',
            title: 'Ví dụ ① (Bài giảng §13.1) — Đồ thị đơn vô hướng G = (V, E) trên 4 đỉnh',
            mermaid: String.raw`flowchart TD
  V1(("1")) --- V3(("3"))
  V1 --- V2(("2"))
  V1 --- V4(("4"))
  V3 --- V2`,
            content: String.raw`Đồ thị vô hướng gồm $V = \{1, 2, 3, 4\}$ và $4$ cạnh: $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$. Danh sách kề: $\mathrm{adj}(1) = \{2, 3, 4\}$, $\mathrm{adj}(2) = \{1, 3\}$, $\mathrm{adj}(3) = \{1, 2\}$, $\mathrm{adj}(4) = \{1\}$.`,
          },
          {
            type: 'diagram',
            title: 'Ví dụ ② (Bài giảng §13.1) — Đồ thị đơn có hướng G trên 4 đỉnh',
            mermaid: String.raw`flowchart TD
  V3(("3")) --> V1(("1"))
  V1 --> V2(("2"))
  V1 --> V4(("4"))
  V2 --> V3`,
            content: String.raw`Đồ thị có hướng gồm $V = \{1, 2, 3, 4\}$ và $4$ cung: $(1, 2)$, $(1, 4)$, $(2, 3)$, $(3, 1)$. Danh sách kề: $\mathrm{adj}(1) = \{2, 4\}$, $\mathrm{adj}(2) = \{3\}$, $\mathrm{adj}(3) = \{1\}$, $\mathrm{adj}(4) = \emptyset$.`,
          },
          {
            type: 'formula',
            title: 'Ma trận kề của Ví dụ ① (vô hướng) và Ví dụ ② (có hướng)',
            formula: String.raw`M_{(1)} = \begin{pmatrix}
0 & 1 & 1 & 1 \\
1 & 0 & 1 & 0 \\
1 & 1 & 0 & 0 \\
1 & 0 & 0 & 0
\end{pmatrix}, \qquad
M_{(2)} = \begin{pmatrix}
0 & 1 & 0 & 1 \\
0 & 0 & 1 & 0 \\
1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix}`,
            condition: String.raw`Nhận xét trực quan: $M_{(1)}$ đối xứng qua đường chéo chính, còn $M_{(2)}$ không đối xứng (vì cung $(1, 2) \in E$ nhưng $(2, 1) \notin E$, và đỉnh $4$ không có cung đi ra nên hàng $4$ toàn số $0$).`,
          },
          {
            type: 'table',
            title: '2. So sánh 2 cách biểu diễn đồ thị (§13.2 — Bảng gốc bài giảng)',
            headers: ['Tiêu chí', 'Danh sách kề', 'Ma trận kề'],
            rows: [
              ['Cấu trúc', String.raw`$|V|$ danh sách`, String.raw`Mảng $2$ chiều $|V| \times |V|$`],
              ['Bộ nhớ', String.raw`$O(V + E)$`, String.raw`$O(V^2)$`],
              [String.raw`Kiểm tra $\exists$ cạnh $(A, B)$`, String.raw`$O(\deg(A))$`, String.raw`$O(1)$`],
              [String.raw`Duyệt đỉnh kề $A$`, String.raw`$O(\deg(A))$`, String.raw`$O(V)$`],
              ['Thêm cạnh', String.raw`$O(1)$`, String.raw`$O(1)$`],
              [String.raw`Xóa cạnh $(A, B)$`, String.raw`$O(\deg(A))$`, String.raw`$O(1)$`],
              [String.raw`Thêm đỉnh $C$`, String.raw`$O(\deg(C))$`, String.raw`$O(V^2)$ hoặc $O(V)$`],
              ['Xóa đỉnh', String.raw`$O(V + E)$`, String.raw`$O(V^2)$ hoặc $O(V)$`],
            ],
            content: String.raw`Ký hiệu $V, E$ trong biểu thức $O(\cdot)$ chỉ lực lượng $|V|, |E|$ theo đúng quy ước ký hiệu của bảng bài giảng §13.2.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Khi nào chọn Danh sách kề, khi nào chọn Ma trận kề?',
              content: String.raw`[Gợi ý tư duy] Hãy nhớ sự đánh đổi cốt lõi giữa **đồ thị thưa** ($|E| \ll |V|^2$) và **đồ thị dày** ($|E| \approx |V|^2$):
- **Danh sách kề** chỉ lưu những cạnh thực sự tồn tại nên cực kỳ tiết kiệm bộ nhớ ($O(V+E)$) và duyệt tất cả hàng xóm của $A$ đúng bằng số hàng xóm thực tế $O(\deg(A))$. Đổi lại, muốn hỏi "$A$ có nối $B$ không?" phải dò trong danh sách của $A$ mất $O(\deg(A))$.
- **Ma trận kề** trải sẵn một bảng tra cứu $|V| \times |V|$ nên hỏi/thêm/xóa một cạnh bất kỳ chỉ tốn $O(1)$ nhờ truy cập trực tiếp ô $[M]_{A,B}$, nhưng phải trả giá $O(V^2)$ bộ nhớ và luôn mất $O(V)$ để quét trọn hàng $A$ khi duyệt các đỉnh kề.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Giải mã dòng "$O(V^2)$ hoặc $O(V)$" khi thêm/xóa đỉnh ở Ma trận kề`,
              content: String.raw`[Gợi ý tư duy] Tại sao bài giảng ghi thêm/xóa đỉnh ở ma trận kề là "$O(V^2)$ hoặc $O(V)$"?
- Nếu ma trận lưu trong mảng kích thước khít $|V| \times |V|$, việc thêm/xóa một đỉnh buộc phải **cấp phát mảng mới** và sao chép lại toàn bộ ma trận $\implies O(V^2)$.
- Nếu mảng đã cấp phát dư sức chứa trước (hoặc khi xóa ta hoán đổi hàng/cột cần xóa với hàng/cột cuối, hoặc đánh dấu xóa), ta chỉ cần cập nhật đúng $1$ hàng và $1$ cột mới/cũ $\implies O(V)$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Đọc nhanh bậc đỉnh và số cạnh trực tiếp từ ma trận kề',
              content: String.raw`[Gợi ý tư duy] Với **đồ thị đơn vô hướng**, tổng các số $1$ trên hàng $i$ (hoặc cột $i$) chính là $\deg(x_i)$, và tổng toàn bộ phần tử trong ma trận bằng $\sum_{i=1}^n \deg(x_i) = 2|E|$ (vì mỗi cạnh $\{x_i, x_j\}$ xuất hiện $2$ lần tại $(i, j)$ và $(j, i)$). Với **đồ thị đơn có hướng**, tổng hàng $i$ là bậc ra $\deg^+(x_i)$, tổng cột $j$ là bậc vào $\deg^-(x_j)$, và tổng toàn bộ ma trận bằng đúng $|E|$.`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Giải thích nguồn gốc độ phức tạp từng thao tác trong bảng §13.2',
              items: [
                String.raw`**Bộ nhớ:** Danh sách kề lưu mảng $|V|$ đầu danh sách cùng tổng độ dài các danh sách bằng $2|E|$ (vô hướng) hoặc $|E|$ (có hướng) $\implies O(V + E)$. Ma trận kề luôn cấp phát $|V| \times |V|$ ô $\implies O(V^2)$.`,
                String.raw`**Kiểm tra & Xóa cạnh $(A, B)$:** Ma trận kề chỉ cần đọc/ghi $1$ ô $[M]_{A,B}$ (và $[M]_{B,A}$ nếu vô hướng) nên là $O(1)$. Danh sách kề phải quét tuyến tính danh sách $\mathrm{adj}(A)$ gồm $\deg(A)$ phần tử nên là $O(\deg(A))$ (lưu ý: với đồ thị vô hướng cần xóa thêm $A$ trong $\mathrm{adj}(B)$, tổng $O(\deg(A) + \deg(B))$, còn bảng §13.2 ghi gọn theo hướng truy cập từ $A$ là $O(\deg(A))$).`,
                String.raw`**Thêm cạnh:** Trong danh sách kề, chèn thêm $1$ phần tử vào đầu danh sách liên kết (hoặc cuối mảng động amortized) tốn $O(1)$; ma trận kề chỉ gán $[M]_{A,B} = 1$ tốn $O(1)$.`,
                String.raw`**Duyệt đỉnh kề $A$:** Danh sách kề đi đúng qua từng phần tử của $\mathrm{adj}(A)$ nên tốn $O(\deg(A))$; ma trận kề buộc phải kiểm tra đủ $|V|$ cột trên hàng $A$ để lọc các ô bằng $1$ nên tốn $O(V)$.`,
                String.raw`**Thêm đỉnh $C$ và Xóa đỉnh trong Danh sách kề:** Thêm đỉnh $C$ kèm các cạnh kề của nó cần tạo danh sách gồm $\deg(C)$ đỉnh kề (và nối cạnh tương ứng) nên là $O(\deg(C))$. Xóa một đỉnh $A$ buộc phải duyệt qua danh sách kề của mọi đỉnh còn lại để gỡ bỏ tất cả cạnh nối tới $A$ nên mất $O(V + E)$.`,
              ],
            },
          ],
          patterns: [
            {
              signal:
                String.raw`[Trắc nghiệm] Đề hỏi so sánh độ phức tạp của $1$ thao tác cụ thể (kiểm tra cạnh, duyệt đỉnh kề, xóa cạnh, xóa đỉnh, bộ nhớ) giữa danh sách kề và ma trận kề.`,
              method:
                String.raw`Đối chiếu ngay $4$ điểm khác biệt lớn nhất của bảng §13.2: Bộ nhớ ($O(V+E)$ vs $O(V^2)$), Kiểm tra/Xóa cạnh ($O(\deg(A))$ vs $O(1)$), Duyệt kề ($O(\deg(A))$ vs $O(V)$), Thêm/Xóa đỉnh ($O(\deg(C))$ / $O(V+E)$ vs $O(V^2)$ hoặc $O(V)$).`,
              note: String.raw`Thêm cạnh là thao tác duy nhất cả hai cấu trúc đều đạt $O(1)$!`,
            },
            {
              signal:
                String.raw`[Trả lời ngắn] Đề cho hình vẽ đồ thị $G$ (vô hướng hoặc có hướng) hoặc cho ma trận kề $M$ rồi hỏi số cạnh $|E|$, bậc đỉnh $\deg(x_i)$, hoặc một phần tử $[M]_{i,j}$.`,
              method:
                String.raw`Kiểm tra kỹ đồ thị có mũi tên (có hướng) hay không (vô hướng) trước khi đọc! Vô hướng: $[M]_{i,j} = [M]_{j,i}$ và $|E| = \frac{1}{2}\sum_{i,j} [M]_{i,j}$. Có hướng: hàng $i$ = đỉnh đi, cột $j$ = đỉnh đến, và $|E| = \sum_{i,j} [M]_{i,j}$.`,
              note: String.raw`Kiểm tra nhanh đường chéo chính: đồ thị đơn không có khuyên nên $[M]_{i,i} = 0$ với mọi $i$.`,
            },
            {
              signal:
                String.raw`[Tự luận] Đề yêu cầu lập danh sách kề và ma trận kề từ đồ thị cho trước (như Ví dụ ①, ②).`,
              method:
                String.raw`Cố định rõ thứ tự tập đỉnh $V = \{x_1, \dots, x_n\}$, liệt kê lần lượt $\mathrm{adj}(x_1), \dots, \mathrm{adj}(x_n)$ rồi điền từng hàng của $M$ theo đúng danh sách kề vừa lập; cuối cùng kiểm tra đối xứng (nếu vô hướng) và tổng số $1$ ($2|E|$ hoặc $|E|$).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w7-ex1',
            title: 'Ví dụ ① & Ví dụ ② (Bài giảng §13.1) — Lập Danh sách kề và Ma trận kề cho đồ thị vô hướng & có hướng',
            difficulty: 'basic',
            problem: String.raw`Cho hai đồ thị đơn trên cùng tập $4$ đỉnh $V = \{1, 2, 3, 4\}$ theo hình vẽ bài giảng §13.1:
a) **Ví dụ ① (Vô hướng):** Tập cạnh $E_1 = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{2, 3\}\}$.
b) **Ví dụ ② (Có hướng):** Tập cung $E_2 = \{(1, 2), (1, 4), (2, 3), (3, 1)\}$.

Hãy viết **danh sách kề** và **ma trận kề** tương ứng cho cả hai đồ thị.`,
            thinkingSteps: [
              String.raw`Bước 1: Giữ thứ tự chuẩn các đỉnh $x_1 = 1, x_2 = 2, x_3 = 3, x_4 = 4$ để đánh chỉ số hàng và cột của ma trận $4 \times 4$.`,
              String.raw`Bước 2 (Câu a — Vô hướng): Với mỗi cạnh $\{u, v\} \in E_1$, đưa $v$ vào $\mathrm{adj}(u)$ và $u$ vào $\mathrm{adj}(v)$, đồng thời đặt $[M_{(1)}]_{u,v} = [M_{(1)}]_{v,u} = 1$.`,
              String.raw`Bước 3 (Câu b — Có hướng): Với mỗi cung $(u, v) \in E_2$ có mũi tên từ $u$ đến $v$, CHỈ đưa $v$ vào $\mathrm{adj}(u)$ và đặt $[M_{(2)}]_{u,v} = 1$ (không tự động đặt vị trí đối xứng $(v, u)$).`,
              String.raw`Bước 4: Kiểm tra chéo đường chéo chính toàn $0$ (đồ thị đơn không khuyên), tổng số $1$ của $M_{(1)}$ bằng $2|E_1| = 8$, tổng số $1$ của $M_{(2)}$ bằng $|E_2| = 4$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Danh sách kề và Ma trận kề của Ví dụ ① (đồ thị vô hướng)',
                formula: String.raw`\begin{aligned}
\mathrm{adj}(1) &= \{2, 3, 4\}, \qquad \mathrm{adj}(3) = \{1, 2\} \\
\mathrm{adj}(2) &= \{1, 3\}, \qquad \quad \mathrm{adj}(4) = \{1\} \\[6pt]
M_{(1)} &= \begin{pmatrix}
0 & 1 & 1 & 1 \\
1 & 0 & 1 & 0 \\
1 & 1 & 0 & 0 \\
1 & 0 & 0 & 0
\end{pmatrix}
\end{aligned}`,
                condition: String.raw`Kiểm tra: $M_{(1)}$ đối xứng, đường chéo chính gồm toàn số $0$, tổng các hàng lần lượt là $3, 2, 2, 1$ (tổng $= 8 = 2|E_1|$).`,
              },
              {
                type: 'formula',
                title: 'b) Danh sách kề và Ma trận kề của Ví dụ ② (đồ thị có hướng)',
                formula: String.raw`\begin{aligned}
\mathrm{adj}(1) &= \{2, 4\}, \qquad \mathrm{adj}(3) = \{1\} \\
\mathrm{adj}(2) &= \{3\}, \qquad \quad \mathrm{adj}(4) = \emptyset \\[6pt]
M_{(2)} &= \begin{pmatrix}
0 & 1 & 0 & 1 \\
0 & 0 & 1 & 0 \\
1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix}
\end{aligned}`,
                condition: String.raw`Kiểm tra: đỉnh $4$ không có cung đi ra nên $\mathrm{adj}(4) = \emptyset$ và toàn bộ hàng $4$ bằng $0$; tổng các phần tử trong $M_{(2)}$ bằng $2 + 1 + 1 + 0 = 4 = |E_2|$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở đồ thị có hướng (Ví dụ ②), nhầm chiều cung $(3, 1)$ thành $(1, 3)$ dẫn đến điền sai phần tử ở hàng $1$, cột $3$ thay vì hàng $3$, cột $1$.`,
              String.raw`Quên ghi $\mathrm{adj}(4) = \emptyset$ cho đỉnh không có cung đi ra, hoặc điền $1$ trên đường chéo chính cho đồ thị đơn.`,
            ],
          },
          {
            id: 'mth00050-w7-ex2',
            title: '[Gợi ý tư duy — Trắc nghiệm] So sánh độ phức tạp giữa Danh sách kề và Ma trận kề (§13.2)',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] Theo bảng so sánh hai cách biểu diễn đồ thị trong mục §13.2, xét đồ thị đơn $G = (V, E)$. Phát biểu nào sau đây là **ĐÚNG**?`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`Duyệt tất cả các đỉnh kề của đỉnh $A$ tốn $O(1)$ với ma trận kề và $O(\deg(A))$ với danh sách kề.`,
                isCorrect: false,
              },
              {
                label: 'B',
                text: String.raw`Kiểm tra tồn tại cạnh $(A, B)$ tốn $O(1)$ với ma trận kề và $O(\deg(A))$ với danh sách kề; còn duyệt các đỉnh kề của $A$ tốn $O(V)$ với ma trận kề và $O(\deg(A))$ với danh sách kề.`,
                isCorrect: true,
              },
              {
                label: 'C',
                text: String.raw`Bộ nhớ của danh sách kề là $O(V^2)$, còn bộ nhớ của ma trận kề là $O(V + E)$.`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`Xóa cạnh $(A, B)$ trong cả danh sách kề và ma trận kề đều có độ phức tạp $O(1)$.`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1: Đối chiếu từng phương án với bảng so sánh 8 dòng trong mục §13.2.`,
              String.raw`Bước 2: Kiểm tra A — duyệt đỉnh kề của $A$ trong ma trận kề phải quét hết hàng $A$ gồm $|V|$ ô nên là $O(V)$, không phải $O(1)$ $\implies$ A sai.`,
              String.raw`Bước 3: Kiểm tra C — đảo ngược bộ nhớ giữa hai cấu trúc (danh sách kề mới là $O(V+E)$, ma trận kề là $O(V^2)$) $\implies$ C sai.`,
              String.raw`Bước 4: Kiểm tra D — chỉ **thêm cạnh** mới là $O(1)$ ở cả hai cách; còn **xóa cạnh $(A, B)$** trong danh sách kề tốn $O(\deg(A))$ (chỉ ma trận kề là $O(1)$) $\implies$ D sai. Do đó B đúng.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Đáp án đúng: B',
                content: String.raw`Trong ma trận kề, truy cập trực tiếp ô $[M]_{A,B}$ mất $O(1)$ nên kiểm tra tồn tại cạnh $(A, B)$ mất $O(1)$, nhưng để liệt kê mọi đỉnh kề $A$ ta phải duyệt toàn bộ $|V|$ cột trên hàng $A$ nên mất $O(V)$. Ngược lại, trong danh sách kề ta chỉ cần đi qua danh sách $\mathrm{adj}(A)$ có độ dài $\deg(A)$ nên cả hai thao tác đều mất $O(\deg(A))$.`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm "kiểm tra tồn tại cạnh $(A, B)$" ($O(1)$ trên ma trận kề) với "duyệt tất cả đỉnh kề của $A$" ($O(V)$ trên ma trận kề).`,
              String.raw`Nhầm "thêm cạnh" ($O(1)$ ở cả hai) với "xóa cạnh" ($O(\deg(A))$ ở danh sách kề, $O(1)$ ở ma trận kề).`,
            ],
          },
          {
            id: 'mth00050-w7-ex3',
            title: String.raw`[Gợi ý tư duy — Trả lời ngắn] Đọc số cạnh và bậc đỉnh từ ma trận kề $M_{(1)}$ và $M_{(2)}$`,
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] Cho hai ma trận kề $M_{(1)}$ (đồ thị đơn vô hướng Ví dụ ①) và $M_{(2)}$ (đồ thị đơn có hướng Ví dụ ②):
$$M_{(1)} = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}, \qquad M_{(2)} = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$
Tính trực tiếp từ ma trận (không vẽ hình):
a) Tổng các phần tử của $M_{(1)}$, suy ra số cạnh $|E_1|$ và dãy bậc $(\deg(1), \deg(2), \deg(3), \deg(4))$.
b) Tổng các phần tử của $M_{(2)}$, suy ra số cung $|E_2|$, dãy bậc ra $(\deg^+(i))$ và dãy bậc vào $(\deg^-(i))$.`,
            thinkingSteps: [
              String.raw`Bước 1 (Câu a): Với đồ thị đơn vô hướng, bậc của đỉnh $i$ bằng tổng hàng $i$, và số cạnh $|E_1|$ bằng một nửa tổng tất cả các phần tử của $M_{(1)}$.`,
              String.raw`Bước 2 (Câu b): Với đồ thị đơn có hướng, tổng hàng $i$ là số cung đi ra từ $i$ ($\deg^+(i)$), tổng cột $j$ là số cung đi vào $j$ ($\deg^-(j)$), và tổng toàn bộ ma trận bằng đúng số cung $|E_2|$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`a) Tính trên $M_{(1)}$ (đồ thị vô hướng)`,
                formula: String.raw`\begin{aligned}
\deg(1) &= 0+1+1+1 = 3, \quad \deg(2) = 1+0+1+0 = 2 \\
\deg(3) &= 1+1+0+0 = 2, \quad \deg(4) = 1+0+0+0 = 1 \\
\sum_{i,j} [M_{(1)}]_{i,j} &= 3 + 2 + 2 + 1 = 8 \implies |E_1| = \frac{8}{2} = 4
\end{aligned}`,
              },
              {
                type: 'formula',
                title: String.raw`b) Tính trên $M_{(2)}$ (đồ thị có hướng)`,
                formula: String.raw`\begin{aligned}
(\deg^+(1), \deg^+(2), \deg^+(3), \deg^+(4)) &= (2, 1, 1, 0) \\
(\deg^-(1), \deg^-(2), \deg^-(3), \deg^-(4)) &= (1, 1, 1, 1) \\
|E_2| &= \sum_{i,j} [M_{(2)}]_{i,j} = 2 + 1 + 1 + 0 = 4
\end{aligned}`,
                condition: String.raw`Kiểm tra bổ trợ: tổng bậc ra $= 2+1+1+0 = 4$ và tổng bậc vào $= 1+1+1+1 = 4$, đều khớp $|E_2| = 4$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên chia đôi tổng phần tử khi đếm số cạnh đồ thị vô hướng (nhầm $|E_1| = 8$ thay vì $4$), hoặc ngược lại lại chia đôi đối với đồ thị có hướng (nhầm $|E_2| = 2$ thay vì $4$).`,
              String.raw`Nhầm tổng hàng (bậc ra) với tổng cột (bậc vào) trong ma trận kề của đồ thị có hướng.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nêu chính xác định nghĩa đồ thị đơn: không có khuyên và không có cạnh song song.`,
          String.raw`Viết được ngay danh sách kề $\mathrm{adj}(x_i)$ và ma trận kề $M(G)$ cho cả đồ thị vô hướng lẫn đồ thị có hướng.`,
          String.raw`Thuộc trọn vẹn 8 dòng bảng so sánh §13.2 (cấu trúc, bộ nhớ, kiểm tra cạnh, duyệt kề, thêm/xóa cạnh, thêm/xóa đỉnh).`,
          String.raw`Phân biệt rõ quy tắc đọc số cạnh: vô hướng $\sum M_{i,j} = 2|E|$, có hướng $\sum M_{i,j} = |E|$.`,
          String.raw`Nhớ thao tác xóa đỉnh trong danh sách kề tốn $O(V + E)$, còn thêm/xóa đỉnh trong ma trận kề tốn $O(V^2)$ hoặc $O(V)$.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w7-fc1',
            question: String.raw`Thế nào là **đồ thị đơn** $G = (V, E)$ theo định nghĩa trong bài giảng §13.1?`,
            answer: String.raw`Đồ thị đơn là đồ thị **không có khuyên** (cạnh nối $1$ đỉnh với chính nó) và **không có cạnh song song** ($2$ cạnh nối cùng hai đỉnh).`,
            tag: '§13.1 Định nghĩa',
          },
          {
            id: 'mth00050-w7-fc2',
            question: String.raw`Công thức xác định phần tử $[M(G)]_{i,j}$ của ma trận kề ứng với đồ thị đơn $G = (V, E)$ ($V = \{x_1, \dots, x_n\}$) là gì?`,
            answer: String.raw`$[M(G)]_{i,j} = 1$ nếu $(x_i, x_j) \in E$, và $[M(G)]_{i,j} = 0$ ngược lại.`,
            tag: '§13.1 Ma trận kề',
          },
          {
            id: 'mth00050-w7-fc3',
            question: String.raw`So sánh **bộ nhớ** của Danh sách kề và Ma trận kề cho đồ thị $G = (V, E)$.`,
            answer: String.raw`Danh sách kề tốn $O(V + E)$ (tối ưu cho đồ thị thưa); Ma trận kề tốn $O(V^2)$ (mảng $2$ chiều $|V| \times |V|$).`,
            tag: '§13.2 Độ phức tạp',
          },
          {
            id: 'mth00050-w7-fc4',
            question: String.raw`Độ phức tạp của hai thao tác **Kiểm tra tồn tại cạnh $(A, B)$** và **Duyệt đỉnh kề $A$** ở hai cách biểu diễn là gì?`,
            answer: String.raw`Danh sách kề: cả hai đều là $O(\deg(A))$. Ma trận kề: kiểm tra cạnh là $O(1)$, còn duyệt đỉnh kề $A$ là $O(V)$.`,
            tag: '§13.2 Độ phức tạp',
          },
          {
            id: 'mth00050-w7-fc5',
            question: String.raw`So sánh độ phức tạp của **Thêm cạnh** và **Xóa cạnh $(A, B)$** giữa Danh sách kề và Ma trận kề.`,
            answer: String.raw`**Thêm cạnh:** cả hai đều $O(1)$. **Xóa cạnh $(A, B)$:** Danh sách kề là $O(\deg(A))$, Ma trận kề là $O(1)$.`,
            tag: '§13.2 Độ phức tạp',
          },
          {
            id: 'mth00050-w7-fc6',
            question: String.raw`So sánh độ phức tạp của **Thêm đỉnh $C$** và **Xóa đỉnh** giữa Danh sách kề và Ma trận kề theo bảng §13.2.`,
            answer: String.raw`Danh sách kề: Thêm đỉnh $C$ là $O(\deg(C))$, Xóa đỉnh là $O(V + E)$. Ma trận kề: cả hai đều là $O(V^2)$ hoặc $O(V)$.`,
            tag: '§13.2 Độ phức tạp',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: §13.2 (tt) — Ma trận kề đồ thị vô hướng, Lũy thừa M^k & Đếm cách đi
      // =========================================================================
      {
        id: 'MTH00050-w7-t2',
        title: '§13.2 (tt): Ma trận kề của đồ thị vô hướng, Lũy thừa M^k & Đếm số cách đi',
        summary:
          'Ba tính chất nền tảng của ma trận kề M trên đồ thị vô hướng (đối xứng, đường chéo của M^2 bằng bậc đỉnh, phần tử [M^k]_{i,j} đếm số cách đi độ dài k), chứng minh quy nạp Mệnh đề 3, bài tập kiểm chứng trên Ví dụ ① và BTVN chứng minh Mệnh đề 1 & 2.',
        keywords: [
          'ma trận đối xứng',
          'bậc đỉnh',
          'lũy thừa ma trận kề',
          'số cách đi độ dài k',
          'walk',
          'quy nạp toán học',
          'quy tắc cộng',
          'quy tắc nhân',
          'đường chéo M^2',
          'mục 13.2',
        ],
        coreTheory: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú đánh số mục theo bài giảng gốc',
            content: String.raw`Trong bản viết tay Tuần 7 (trang 2), mục **"Ma trận kề của đồ thị vô hướng"** cũng được ghi số hiệu **13.2** ngay sau bảng so sánh **13.2. So sánh 2 cách biểu diễn**. Nội dung dưới đây giữ nguyên toàn bộ phát biểu và thứ tự Mệnh đề 1), 2), 3) của bài giảng.`,
          },
          {
            type: 'formula',
            title: String.raw`Mệnh đề (§13.2 — Ma trận kề của đồ thị vô hướng $G = (V, E)$)`,
            formula: String.raw`\begin{aligned}
\text{(1)}\quad & [M]_{i,j} = [M]_{j,i}, \quad \forall i, j \in \{1, \dots, n\} \quad (M = M^T) \\[4pt]
\text{(2)}\quad & [M^2]_{i,i} = \deg(x_i), \quad \forall i = 1, 2, \dots, n \\[4pt]
\text{(3)}\quad & \forall k \in \mathbb{N}^*,\quad [M^k]_{i,j} = N_k(x_i, x_j)
\end{aligned}`,
            condition: String.raw`Xét đồ thị đơn **vô hướng** $G = (V, E)$ với $V = \{x_1, \dots, x_n\}$ và $M$ là ma trận kề của $G$. Trong (3), $N_k(x_i, x_j)$ ký hiệu **số cách đi (walk) có độ dài $k$** (gồm đúng $k$ cạnh, được phép đi lặp lại đỉnh và cạnh) từ $x_i$ đến $x_j$.`,
          },
          {
            type: 'bullets',
            title: 'Tóm tắt 3 ý nghĩa ứng dụng ngay trong phòng thi',
            items: [
              String.raw`**Tính chất (1) — Tính đối xứng:** $M$ là ma trận đối xứng ($[M]_{i,j} = [M]_{j,i}$). Nhờ đó mọi lũy thừa $M^k$ ($k \in \mathbb{N}^*$) cũng đối xứng: $[M^k]_{i,j} = [M^k]_{j,i}$ (số cách đi độ dài $k$ từ $x_i$ đến $x_j$ bằng số cách đi ngược từ $x_j$ đến $x_i$).`,
              String.raw`**Tính chất (2) — Đường chéo của $M^2$:** Phần tử nằm trên đường chéo chính $[M^2]_{i,i}$ cho biết ngay **bậc $\deg(x_i)$** của đỉnh $x_i$. Suy ra vết (trace) của $M^2$ thỏa $\sum_{i=1}^n [M^2]_{i,i} = \sum_{i=1}^n \deg(x_i) = 2|E|$.`,
              String.raw`**Tính chất (3) — Đếm cách đi bằng lũy thừa $M^k$:** Để tìm số cách đi có độ dài $k$ từ $x_i$ đến $x_j$, chỉ cần nhân ma trận tính $M^k$ (hoặc tính riêng hàng $i$ của $M^{k-1}$ nhân với cột $j$ của $M$) rồi đọc phần tử $[M^k]_{i,j}$.`,
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt sống còn: "Cách đi" (Walk) vs "Đường đi đơn" (Simple path)',
              content: String.raw`[Gợi ý tư duy] Phần tử $[M^k]_{i,j}$ đếm **số cách đi (walk)** có độ dài $k$ — tức là một dãy $k+1$ đỉnh $v_0 - v_1 - \cdots - v_k$ với $v_0 = x_i, v_k = x_j$ và mỗi cặp kề nhau $(v_{t-1}, v_t) \in E$, **cho phép lặp lại đỉnh và đi qua đi lại cùng một cạnh**!
Ví dụ trên đồ thị Ví dụ ①: từ $1$ đến $4$ chỉ có duy nhất $1$ đường đi đơn (độ dài $1$: $1-4$), nhưng lại có tới $[M^3]_{1,4} = 3$ **cách đi độ dài $3$**: $1-2-1-4$, $1-3-1-4$, và $1-4-1-4$. Đây là bẫy rất phổ biến trong câu hỏi Trắc nghiệm và Trả lời ngắn!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Trực giác nhân ma trận = Quy tắc nhân + Quy tắc cộng',
              content: String.raw`[Gợi ý tư duy] Khi ta viết công thức nhân ma trận $[M^{k+1}]_{i,j} = \sum_{l=1}^n [M^k]_{i,l}[M]_{l,j}$, mỗi số hạng ứng với việc **chọn trạm áp chót $x_l$**:
- Có $[M^k]_{i,l}$ cách đi $k$ bước từ $x_i$ tới $x_l$.
- Có $[M]_{l,j} \in \{0, 1\}$ cách đi $1$ bước cuối từ $x_l$ tới $x_j$ (bằng $1$ nếu $x_l$ kề $x_j$, và tự động "tắt" thành $0$ nếu không kề).
Nhân hai giai đoạn rồi cộng theo mọi đỉnh trung gian $x_l \in V$ chính là định nghĩa phép nhân ma trận!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao Mệnh đề (1) & (2) cần đồ thị vô hướng, còn phép chứng minh (3) vẫn hoạt động trên đồ thị có hướng?',
              content: String.raw`[Gợi ý tư duy] Thử kiểm tra trên đồ thị có hướng Ví dụ ②: $M_{(2)}$ **không đối xứng**, và $M_{(2)}^2$ có đường chéo chính toàn số $0$ dù $\deg^+(1) = 2 \neq 0$ (vì $1 \to 2$ nhưng không có chiều về $2 \to 1$, nên không có cách đi độ dài $2$ quay lại $1$). Như vậy (1) và (2) chỉ đúng cho **đồ thị vô hướng**. Trong khi đó, lập luận quy nạp của (3) chỉ dựa vào định nghĩa nhân ma trận nên vẫn đếm đúng số cách đi có hướng độ dài $k$ (chẳng hạn $[M_{(2)}^3]_{1,1} = 1$ ứng với chu trình có hướng $1 \to 2 \to 3 \to 1$).`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: String.raw`Chứng minh Mệnh đề 3) bằng quy nạp theo $k$ (Bài giảng trang 3)`,
              content: String.raw`Ta chứng minh bằng quy nạp toán học theo $k \in \mathbb{N}^*$ mệnh đề: "$[M^k]_{i,j}$ bằng số cách đi có độ dài $k$ từ $x_i$ đến $x_j$ với mọi $i, j \in \{1, \dots, n\}$".`,
            },
            {
              type: 'bullets',
              title: 'Các bước chứng minh chuẩn (Giữ đúng lập luận bài giảng)',
              items: [
                String.raw`**Bước cơ sở ($k = 1$):** Đúng do theo định nghĩa ma trận kề, $[M^1]_{i,j} = [M]_{i,j} = 1$ khi và chỉ khi $(x_i, x_j) \in E$ (tương đương có đúng $1$ cách đi độ dài $1$ từ $x_i$ đến $x_j$), và $[M]_{i,j} = 0$ khi $(x_i, x_j) \notin E$ (có $0$ cách đi độ dài $1$).`,
                String.raw`**Giả thiết quy nạp:** Giả sử mệnh đề đúng với $k$, nghĩa là $[M^k]_{i,l} =$ số cách đi có độ dài $k$ từ $x_i$ đến $x_l$ với mọi $i, l$.`,
                String.raw`**Bước quy nạp (Xét $k + 1$):** Một cách đi độ dài $k + 1$ từ $x_i$ đến $x_j$ bất kỳ phải đi theo $2$ chặng: trước hết là một cách đi độ dài $k$ từ $x_i$ đến một đỉnh áp chót $x_l$ nào đó, rồi đi $1$ bước cuối từ $x_l$ đến $x_j$, trong đó $x_l$ kề với $x_j$.`,
                String.raw`**Áp dụng quy tắc cộng và quy tắc nhân:** Với mỗi đỉnh $x_l$ kề $x_j$, ta có $[M]_{l,j} = 1$ và số cách đi độ dài $k+1$ qua $x_l$ là $[M^k]_{i,l} \cdot 1 = [M^k]_{i,l}[M]_{l,j}$. Mặt khác, với mọi $x_l$ không kề $x_j$ thì $[M]_{l,j} = 0$, nên có thể mở rộng tổng ra toàn bộ tập đỉnh $V$.`,
              ],
            },
            {
              type: 'formula',
              title: 'Biến đổi đại số ở bước quy nạp (Trang 3 PDF)',
              formula: String.raw`\begin{aligned}
N_{k+1}(x_i, x_j) &= \sum_{(x_l, x_j) \in E} [M^k]_{i,l} [M]_{l,j} \\
&= \sum_{x_l \in V} [M^k]_{i,l} [M]_{l,j} \\
&= [M^k \cdot M]_{i,j} = [M^{k+1}]_{i,j}
\end{aligned}`,
              condition: String.raw`Ở đây $N_{k+1}(x_i, x_j)$ ký hiệu số cách đi độ dài $k+1$ từ $x_i$ đến $x_j$. Theo nguyên lý quy nạp toán học, Mệnh đề 3) đúng với mọi $k \in \mathbb{N}^*$.`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`[Trả lời ngắn / Trắc nghiệm] Đề cho ma trận kề $M$ (hoặc hình đồ thị) và hỏi số cách đi có độ dài $k = 2$ hoặc $k = 3$ giữa hai đỉnh $x_i, x_j$.`,
              method:
                String.raw`Tính trực tiếp phần tử $[M^k]_{i,j}$! Mẹo tiết kiệm thời gian: với $k = 2$, $[M^2]_{i,j}$ chính là tích vô hướng của hàng $i$ và cột $j$ của $M$ (bằng số đỉnh kề chung của $x_i$ và $x_j$ khi $i \neq j$, và bằng $\deg(x_i)$ khi $i = j$). Với $k = 3$, chỉ cần tính hàng $i$ của $M^2$ rồi nhân vô hướng với cột $j$ của $M$!`,
              note: String.raw`Không cần tính trọn bộ $n^2$ phần tử của $M^3$ nếu đề chỉ hỏi đúng một cặp $(x_i, x_j)$!`,
            },
            {
              signal:
                String.raw`[Trắc nghiệm / Trả lời ngắn] Đề cho đường chéo chính của $M^2$ (với $G$ đơn vô hướng) và hỏi bậc đỉnh hoặc số cạnh $|E|$.`,
              method:
                String.raw`Áp dụng ngay Mệnh đề (2): $\deg(x_i) = [M^2]_{i,i}$, và theo bổ đề bắt tay $|E| = \frac{1}{2}\sum_{i=1}^n [M^2]_{i,i}$.`,
            },
            {
              signal:
                String.raw`[Tự luận] Đề yêu cầu chứng minh $[M]_{i,j} = [M]_{j,i}$, $[M^2]_{i,i} = \deg(x_i)$, hoặc chứng minh $[M^k]_{i,j}$ là số cách đi độ dài $k$ từ $x_i$ đến $x_j$.`,
              method:
                String.raw`Dùng định nghĩa đồ thị vô hướng cho (1); dùng định nghĩa nhân ma trận + tính đối xứng + $([M]_{i,l})^2 = [M]_{i,l}$ cho (2); dùng quy nạp theo $k$ + quy tắc cộng/nhân cho (3).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w7-ex4',
            title: 'Ví dụ (Viết bảng — Bài giảng §13.2): Kiểm tra Mệnh đề 1, 2, 3 cho đồ thị Ví dụ ①',
            difficulty: 'medium',
            problem: String.raw`Xét đồ thị đơn vô hướng $G = (V, E)$ ở **Ví dụ ①** với $V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{2, 3\}\}$ và ma trận kề:
$$M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}$$
Hãy tính $M^2$, $M^3$ và **kiểm tra cả $3$ khẳng định của Mệnh đề §13.2** trên đồ thị này (kèm liệt kê minh họa các cách đi độ dài $2$ và $3$).`,
            thinkingSteps: [
              String.raw`Bước 1 (Kiểm tra Mệnh đề 1): So sánh $M$ và $M^T$ để kiểm tra $[M]_{i,j} = [M]_{j,i}$ với mọi $i, j$.`,
              String.raw`Bước 2 (Tính $M^2$ và kiểm tra Mệnh đề 2): Nhân $M \cdot M$, đọc $4$ phần tử trên đường chéo chính $[M^2]_{i,i}$ rồi đối chiếu với bậc $\deg(1)=3, \deg(2)=2, \deg(3)=2, \deg(4)=1$.`,
              String.raw`Bước 3 (Tính $M^3$ và kiểm tra Mệnh đề 3): Nhân $M^2 \cdot M$, chọn các vị trí tiêu biểu trong $M^2$ và $M^3$ (ví dụ $(1, 1)$, $(1, 3)$, $(2, 4)$ ở $M^2$ và $(1, 1)$, $(1, 2)$, $(1, 4)$, $(2, 4)$ ở $M^3$) rồi liệt kê tường minh mọi cách đi trên đồ thị để đối chiếu khớp $100\%$.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: '1. Kiểm tra Mệnh đề 1) — Tính đối xứng',
                content: String.raw`Ta thấy các cặp phần tử đối xứng đều bằng nhau: $[M]_{1,2} = [M]_{2,1} = 1$, $[M]_{1,3} = [M]_{3,1} = 1$, $[M]_{1,4} = [M]_{4,1} = 1$, $[M]_{2,3} = [M]_{3,2} = 1$, còn $[M]_{2,4} = [M]_{4,2} = 0$ và $[M]_{3,4} = [M]_{4,3} = 0$. Do đó $M = M^T$ (ma trận đối xứng).`,
              },
              {
                type: 'formula',
                title: String.raw`2. Tính $M^2$ và kiểm tra Mệnh đề 2)`,
                formula: String.raw`M^2 = \begin{pmatrix}
0 & 1 & 1 & 1 \\
1 & 0 & 1 & 0 \\
1 & 1 & 0 & 0 \\
1 & 0 & 0 & 0
\end{pmatrix}
\begin{pmatrix}
0 & 1 & 1 & 1 \\
1 & 0 & 1 & 0 \\
1 & 1 & 0 & 0 \\
1 & 0 & 0 & 0
\end{pmatrix}
= \begin{pmatrix}
3 & 1 & 1 & 0 \\
1 & 2 & 1 & 1 \\
1 & 1 & 2 & 1 \\
0 & 1 & 1 & 1
\end{pmatrix}`,
                condition: String.raw`Đường chéo chính của $M^2$ là $(3, 2, 2, 1)$, khớp chính xác với $(\deg(1), \deg(2), \deg(3), \deg(4)) = (3, 2, 2, 1)$.`,
              },
              {
                type: 'formula',
                title: String.raw`3. Tính $M^3$ bằng $M^2 \cdot M$`,
                formula: String.raw`M^3 = M^2 \cdot M = \begin{pmatrix}
3 & 1 & 1 & 0 \\
1 & 2 & 1 & 1 \\
1 & 1 & 2 & 1 \\
0 & 1 & 1 & 1
\end{pmatrix}
\begin{pmatrix}
0 & 1 & 1 & 1 \\
1 & 0 & 1 & 0 \\
1 & 1 & 0 & 0 \\
1 & 0 & 0 & 0
\end{pmatrix}
= \begin{pmatrix}
2 & 4 & 4 & 3 \\
4 & 2 & 3 & 1 \\
4 & 3 & 2 & 1 \\
3 & 1 & 1 & 0
\end{pmatrix}`,
                condition: String.raw`Chú ý cả $M^2$ và $M^3$ đều đối xứng vì $M$ đối xứng.`,
              },
              {
                type: 'table',
                title: '4. Đối chiếu tường minh Mệnh đề 3) với danh sách các cách đi trên Ví dụ ①',
                headers: ['Phần tử', 'Giá trị', 'Liệt kê toàn bộ các cách đi tương ứng'],
                rows: [
                  [String.raw`$[M^2]_{1,1}$`, String.raw`$3$`, String.raw`$1-2-1,\quad 1-3-1,\quad 1-4-1$`],
                  [String.raw`$[M^2]_{1,3}$`, String.raw`$1$`, String.raw`$1-2-3$`],
                  [String.raw`$[M^2]_{1,4}$`, String.raw`$0$`, String.raw`Không có cách đi độ dài $2$ từ $1$ đến $4$`],
                  [String.raw`$[M^2]_{2,4}$`, String.raw`$1$`, String.raw`$2-1-4$`],
                  [String.raw`$[M^3]_{1,1}$`, String.raw`$2$`, String.raw`$1-2-3-1,\quad 1-3-2-1$`],
                  [String.raw`$[M^3]_{1,2}$`, String.raw`$4$`, String.raw`$1-2-1-2,\quad 1-2-3-2,\quad 1-3-1-2,\quad 1-4-1-2$`],
                  [String.raw`$[M^3]_{1,4}$`, String.raw`$3$`, String.raw`$1-2-1-4,\quad 1-3-1-4,\quad 1-4-1-4$`],
                  [String.raw`$[M^3]_{2,4}$`, String.raw`$1$`, String.raw`$2-3-1-4$`],
                ],
              },
            ],
            pitfalls: [
              String.raw`Nhân ma trận sai hàng-cột dẫn đến $M^2$ hoặc $M^3$ mất tính đối xứng (luôn kiểm tra tính đối xứng ngay sau khi nhân xong ma trận của đồ thị vô hướng!).`,
              String.raw`Đếm thiếu các cách đi lặp lại cạnh như $1-2-1-2$ hay $1-4-1-4$ khi tự kiểm chứng $[M^3]_{1,2} = 4$ và $[M^3]_{1,4} = 3$.`,
            ],
          },
          {
            id: 'mth00050-w7-ex5',
            title: 'BTVN (Bài giảng §13.2): Chứng minh Mệnh đề 1) và 2) cho ma trận kề đồ thị vô hướng',
            difficulty: 'medium',
            problem: String.raw`Cho đồ thị đơn vô hướng $G = (V, E)$ với $V = \{x_1, x_2, \dots, x_n\}$ và $M$ là ma trận kề của $G$. Chứng minh rằng:
1) $M$ là ma trận đối xứng (tức $[M]_{i,j} = [M]_{j,i}$ với mọi $i, j$).
2) $[M^2]_{i,i} = \deg(x_i)$ với mọi $i = 1, 2, \dots, n$.`,
            thinkingSteps: [
              String.raw`Bước 1 (Chứng minh 1): Sử dụng tính không phân biệt thứ tự của cạnh trong đồ thị vô hướng: $(x_i, x_j) \in E \iff (x_j, x_i) \in E$.`,
              String.raw`Bước 2 (Chứng minh 2): Khai triển $[M^2]_{i,i} = \sum_{l=1}^n [M]_{i,l}[M]_{l,i}$, thay $[M]_{l,i} = [M]_{i,l}$ nhờ kết quả (1), rồi khai thác tính chất nhị phân $[M]_{i,l} \in \{0, 1\} \implies ([M]_{i,l})^2 = [M]_{i,l}$.`,
              String.raw`Bước 3: Nhận ra tổng $\sum_{l=1}^n [M]_{i,l}$ đếm đúng số đỉnh $x_l$ kề với $x_i$, tức là $\deg(x_i)$. (Tránh lập luận vòng tròn bằng cách không cần dùng trước Mệnh đề 3).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: String.raw`1. Chứng minh Mệnh đề 1) — $M$ là ma trận đối xứng`,
                content: String.raw`Vì $G = (V, E)$ là đồ thị **vô hướng**, cạnh nối hai đỉnh $x_i$ và $x_j$ không phân biệt thứ tự đỉnh đầu và đỉnh cuối, nghĩa là với mọi $i, j \in \{1, \dots, n\}$:
$$(x_i, x_j) \in E \iff (x_j, x_i) \in E.$$
Theo định nghĩa ma trận kề:
- Nếu $(x_i, x_j) \in E$ thì $(x_j, x_i) \in E$, suy ra $[M]_{i,j} = 1 = [M]_{j,i}$.
- Nếu $(x_i, x_j) \notin E$ thì $(x_j, x_i) \notin E$, suy ra $[M]_{i,j} = 0 = [M]_{j,i}$.

Vậy $[M]_{i,j} = [M]_{j,i}$ với mọi $i, j \in \{1, \dots, n\}$, tức $M$ là ma trận đối xứng.`,
              },
              {
                type: 'formula',
                title: String.raw`2. Chứng minh Mệnh đề 2) — $[M^2]_{i,i} = \deg(x_i)$`,
                formula: String.raw`\begin{aligned}
[M^2]_{i,i} &= \sum_{l=1}^{n} [M]_{i,l} [M]_{l,i} \\
&= \sum_{l=1}^{n} \left([M]_{i,l}\right)^2 \qquad (\text{by (1): } [M]_{l,i} = [M]_{i,l}) \\
&= \sum_{l=1}^{n} [M]_{i,l} \qquad (\text{since } [M]_{i,l} \in \{0, 1\} \implies 0^2 = 0,\ 1^2 = 1) \\
&= \left|\{x_l \in V : (x_i, x_l) \in E\}\right| = \deg(x_i)
\end{aligned}`,
                condition: String.raw`Đúng với mọi $i = 1, 2, \dots, n$. (Nhận xét bổ trợ: nếu dùng Mệnh đề 3 với $k = 2$, mỗi cách đi độ dài $2$ từ $x_i$ về $x_i$ có dạng $x_i - x_l - x_i$ với $x_l$ kề $x_i$, nên số cách đi đúng bằng số đỉnh kề của $x_i$, tức $\deg(x_i)$.)`,
              },
            ],
            pitfalls: [
              String.raw`Quên giải thích bước $\left([M]_{i,l}\right)^2 = [M]_{i,l}$ (chỉ đúng vì $G$ là đồ thị đơn nên mọi phần tử của $M$ chỉ thuộc $\{0, 1\}$; nếu có cạnh song song với trọng số $2$ thì $2^2 = 4 \neq 2$!).`,
              String.raw`Quên vận dụng giả thiết đồ thị **vô hướng** ở bước $[M]_{l,i} = [M]_{i,l}$ — đây là lý do tính chất (2) không còn đúng trên đồ thị có hướng.`,
            ],
          },
          {
            id: 'mth00050-w7-ex6',
            title: String.raw`[Gợi ý tư duy — Trắc nghiệm] Đếm nhanh số cách đi độ dài $3$ trên đồ thị Ví dụ ①`,
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Xét lại đồ thị đơn vô hướng $G$ ở Ví dụ ① với $V = \{1, 2, 3, 4\}$ và $E = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{2, 3\}\}$. Hỏi có tất cả bao nhiêu **cách đi có độ dài $3$** từ đỉnh $1$ đến đỉnh $4$ (tức giá trị của $[M^3]_{1,4}$)?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$0$` , isCorrect: false },
              { label: 'B', text: String.raw`$1$` , isCorrect: false },
              { label: 'C', text: String.raw`$2$` , isCorrect: false },
              { label: 'D', text: String.raw`$3$` , isCorrect: true },
            ],
            thinkingSteps: [
              String.raw`Bước 1: Áp dụng Mệnh đề 3): số cách đi độ dài $3$ từ $1$ đến $4$ là $[M^3]_{1,4} = \sum_{l=1}^4 [M^2]_{1,l}[M]_{l,4}$.`,
              String.raw`Bước 2: Nhìn cột $4$ của $M$: đỉnh $4$ chỉ kề duy nhất đỉnh $1$, tức $[M]_{1,4} = 1$ và $[M]_{2,4} = [M]_{3,4} = [M]_{4,4} = 0$.`,
              String.raw`Bước 3: Do đó tổng rút gọn ngay chỉ còn $1$ số hạng: $[M^3]_{1,4} = [M^2]_{1,1} \cdot [M]_{1,4} = \deg(1) \cdot 1 = 3$!`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: String.raw`Đáp án đúng: D ($3$ cách đi)`,
                formula: String.raw`[M^3]_{1,4} = \sum_{l=1}^{4} [M^2]_{1,l}[M]_{l,4} = [M^2]_{1,1}[M]_{1,4} = \deg(1) \cdot 1 = 3`,
                condition: String.raw`Liệt kê đủ $3$ cách đi độ dài $3$ từ $1$ đến $4$: $1-2-1-4$, $1-3-1-4$, và $1-4-1-4$.`,
              },
            ],
            pitfalls: [
              String.raw`Chọn A ($0$) vì nhầm "cách đi" với "đường đi đơn" (không có đường đi đơn độ dài $3$ từ $1$ đến $4$ vì đỉnh $4$ là lá nối vào $1$, nhưng lại có $3$ cách đi cho phép quay lại $1$!).`,
              String.raw`Chọn C ($2$) vì quên mất cách đi $1-4-1-4$ (đi qua cạnh $\{1, 4\}$ ba lần).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc cả $3$ khẳng định của Mệnh đề §13.2 cho ma trận kề đồ thị đơn vô hướng $G$.`,
          String.raw`Hiểu chắc bản chất $[M^k]_{i,j}$ đếm **cách đi (walk)** được phép lặp đỉnh/cạnh, không phải đường đi đơn.`,
          String.raw`Biết cách tính nhanh riêng một phần tử $[M^2]_{i,j}$ hoặc $[M^3]_{i,j}$ bằng nhân hàng-cột chọn lọc.`,
          String.raw`Tự viết lại trọn vẹn chứng minh quy nạp Mệnh đề 3) (cơ sở $k=1$, quy nạp $k \to k+1$, mở rộng tổng từ $x_l$ kề $x_j$ ra $x_l \in V$).`,
          String.raw`Tự trình bày gọn gàng BTVN chứng minh Mệnh đề 1) (đối xứng) và Mệnh đề 2) ($[M^2]_{i,i} = \deg(x_i)$).`,
        ],
        flashcards: [
          {
            id: 'mth00050-w7-fc7',
            question: String.raw`Với đồ thị đơn vô hướng $G = (V, E)$ và ma trận kề $M$, phần tử $[M^2]_{i,i}$ trên đường chéo chính bằng gì?`,
            answer: String.raw`$[M^2]_{i,i} = \deg(x_i)$ với mọi $i = 1, 2, \dots, n$.`,
            tag: '§13.2 Mệnh đề 2',
          },
          {
            id: 'mth00050-w7-fc8',
            question: String.raw`Với $k \in \mathbb{N}^*$, phần tử $[M^k]_{i,j}$ của ma trận kề biểu thị đại lượng tổ hợp nào?`,
            answer: String.raw`$[M^k]_{i,j}$ là **số cách đi có độ dài $k$** (walk, được phép lặp đỉnh và cạnh) từ $x_i$ đến $x_j$.`,
            tag: '§13.2 Mệnh đề 3',
          },
          {
            id: 'mth00050-w7-fc9',
            question: String.raw`Trong chứng minh quy nạp Mệnh đề 3), vì sao ta viết được $\sum_{(x_l, x_j) \in E} [M^k]_{i,l}[M]_{l,j} = \sum_{x_l \in V} [M^k]_{i,l}[M]_{l,j}$?`,
            answer: String.raw`Vì với mọi đỉnh $x_l \in V$ **không kề** $x_j$, ta có $[M]_{l,j} = 0$, nên thêm các số hạng đó vào tổng không làm thay đổi giá trị của tổng.`,
            tag: '§13.2 Chứng minh',
          },
          {
            id: 'mth00050-w7-fc10',
            question: String.raw`Mấu chốt đại số nào dùng để rút gọn $\sum_{l=1}^n \left([M]_{i,l}\right)^2$ thành $\deg(x_i)$ khi chứng minh Mệnh đề 2)?`,
            answer: String.raw`Vì $G$ là đồ thị đơn nên $[M]_{i,l} \in \{0, 1\}$, do đó $\left([M]_{i,l}\right)^2 = [M]_{i,l}$; lấy tổng theo $l$ chính là số đỉnh kề $x_i$, tức $\deg(x_i)$.`,
            tag: '§13.2 BTVN',
          },
          {
            id: 'mth00050-w7-fc11',
            question: String.raw`Nếu $G$ là đồ thị đơn vô hướng có ma trận kề $M$, tổng các phần tử trên đường chéo chính của $M^2$ liên hệ thế nào với số cạnh $|E|$?`,
            answer: String.raw`$\sum_{i=1}^n [M^2]_{i,i} = \sum_{i=1}^n \deg(x_i) = 2|E|$, nên $|E| = \frac{1}{2}\sum_{i=1}^n [M^2]_{i,i}$.`,
            tag: '§13.2 Hệ quả',
          },
          {
            id: 'mth00050-w7-fc12',
            question: String.raw`Mệnh đề 1) ($M$ đối xứng) và Mệnh đề 2) ($[M^2]_{i,i} = \deg(x_i)$) có còn luôn đúng với đồ thị **có hướng** không?`,
            answer: String.raw`**Không.** Đồ thị có hướng (như Ví dụ ②) có ma trận kề không đối xứng và $[M^2]_{i,i}$ chỉ đếm số cặp cung ngược chiều $x_i \to x_l \to x_i$, không bằng bậc ra hay bậc vào.`,
            tag: '§13.2 Lưu ý',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: §12 — Đồ thị Euler & Hamilton — Định lý Ore (1960)
      // =========================================================================
      {
        id: 'MTH00050-w7-t3',
        title: '§12: Đồ thị Euler, Đồ thị Hamilton & Định lý Ore (1960)',
        summary:
          'So sánh tính chất điều kiện của Định lý Euler (cần & đủ) với Định lý Ore (1960 — điều kiện đủ cho chu trình Hamilton), toàn bộ chứng minh phản chứng của Định lý Ore bằng đồ thị cực đại G\', hai tập chỉ số S_A, S_B và phép đảo đoạn tạo chu trình Hamilton.',
        keywords: [
          'đồ thị euler',
          'đồ thị hamilton',
          'chu trình hamilton',
          'đường đi hamilton',
          'định lý ore',
          'ore 1960',
          'điều kiện đủ',
          'phản chứng',
          'đồ thị cực đại',
          'mục 12',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Bối cảnh §12: Định lý Euler vs Điều kiện tồn tại chu trình Hamilton',
            items: [
              String.raw`**Định lý Euler (nhắc lại từ bài giảng giới thiệu đồ thị):** Cung cấp **điều kiện cần và đủ** để tồn tại **chu trình Euler** (chu trình đi qua mỗi cạnh đúng $1$ lần).`,
              String.raw`**Bài toán chu trình Hamilton:** Cho tới nay chưa có một tiêu chuẩn đơn giản nào là điều kiện cần & đủ cho mọi đồ thị. Trong mục §12, bài giảng giới thiệu **Định lý Ore (1960)** — một **điều kiện đủ** kinh điển đảm bảo đồ thị đơn vô hướng có **chu trình Hamilton** (chu trình đi qua mỗi đỉnh đúng $1$ lần và quay về đỉnh xuất phát).`,
            ],
          },
          {
            type: 'formula',
            title: '2. Định lý Ore (1960) — Điều kiện đủ tồn tại chu trình Hamilton',
            formula: String.raw`\forall\, X, Y \in V \text{ with } (X, Y) \notin E:\quad \deg(X) + \deg(Y) \ge |V| \implies G \text{ has a Hamiltonian cycle}`,
            condition: String.raw`Áp dụng cho **đồ thị đơn vô hướng** $G = (V, E)$ (với số đỉnh $n = |V| \ge 3$; lưu ý kỹ rằng với $n = 1, 2$ đồ thị đơn không có chu trình, còn trong chứng minh phản chứng bước $|S_A \cup S_B| \le n - 3$ cũng tự động đòi hỏi $n \ge 3$, thực tế $n \ge 4$ nếu tồn tại cặp không kề thỏa giả thiết). Điều kiện Ore chỉ là **điều kiện đủ**, KHÔNG phải điều kiện cần.`,
          },
          {
            type: 'diagram',
            title: '3. Hình minh họa phép đảo đoạn trong chứng minh Định lý Ore (Trang 4 PDF)',
            mermaid: String.raw`flowchart LR
  X1(("A = x1")) --- X2(("x2"))
  X2 --- X3(("x3"))
  X3 -.- XI(("xi"))
  XI --- XI1(("x(i+1)"))
  XI1 -.- XN2(("x(n-2)"))
  XN2 --- XN1(("x(n-1)"))
  XN1 --- XN(("B = xn"))
  X1 -. "x(i+1) kề A (i trong S_A)" .- XI1
  XI -. "xi kề B (i trong S_B)" .- XN`,
            content: String.raw`Khi tìm được chỉ số $i \in S_A \cap S_B$ (tức $x_i$ kề $B = x_n$ và $x_{i+1}$ kề $A = x_1$), ta bỏ cạnh $(x_i, x_{i+1})$, nối hai cạnh chéo $(x_i, x_n)$ và $(x_{i+1}, x_1)$ rồi đi ngược đoạn cuối để đóng thành chu trình Hamilton: $x_1 \dots x_i \, x_n \, x_{n-1} \dots x_{i+1} \, x_1$.`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú bài tập cuối Tuần 7 (Trang 4 PDF)',
            content: String.raw`Cuối trang 4 bài giảng lưu ý: **Làm "Bài tập về đồ thị: Phần 1" (trên Moodle)** để luyện thêm các bài nhận diện ma trận kề, đồ thị Euler và điều kiện Định lý Ore.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao Định lý Ore chỉ là điều kiện ĐỦ, không phải điều kiện CẦN?',
              content: String.raw`[Gợi ý tư duy] Xét ngay đồ thị chu trình $C_n$ với $n \ge 5$ (chẳng hạn ngũ giác $C_5$ hoặc lục giác $C_6$): chính nó **đã là một chu trình Hamilton**, nhưng mọi đỉnh đều có bậc $2$, nên hai đỉnh không kề nhau bất kỳ chỉ có $\deg(X) + \deg(Y) = 2 + 2 = 4 < n$! Do đó:
- Thỏa điều kiện Ore $\implies$ **chắc chắn có** chu trình Hamilton.
- **Không** thỏa điều kiện Ore $\implies$ **chưa kết luận được gì** (đồ thị vẫn có thể có chu trình Hamilton như $C_5, C_6$, hoặc không có như đồ thị có đỉnh bậc $1$).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Tại sao phải "thêm cạnh đến cực đại" tạo ra $G'$ trước khi chứng minh?`,
              content: String.raw`[Gợi ý tư duy] Nếu làm trực tiếp trên $G$, ta thậm chí còn chưa có trong tay một **đường đi Hamilton** để bắt đầu! Bằng cách giả sử phản chứng $G$ không có chu trình Hamilton rồi **thêm dần cạnh** cho tới khi không thể thêm cạnh nào nữa mà vẫn giữ tính "không có chu trình Hamilton", ta thu được đồ thị cực đại $G'$.
- Thêm cạnh chỉ làm tăng (hoặc giữ nguyên) bậc đỉnh nên điều kiện (i) $\deg(X) + \deg(Y) \ge n$ **vẫn được bảo toàn**!
- Tính cực đại (iii) "tặng miễn phí" một **đường đi Hamilton** $A = x_1 - x_2 - \cdots - x_n = B$ cho mọi cặp đỉnh không kề $A, B$ trong $G'$!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: String.raw`[Gợi ý tư duy] Trực giác phép đếm $S_A \cap S_B \neq \emptyset$ (Nguyên lý Bù trừ / Chuồng bồ câu)`,
              content: String.raw`[Gợi ý tư duy] Trên đường đi $x_1 - x_2 - \cdots - x_n$, ta có đúng $n - 3$ "khe cắt" giữa các cặp kề nhau $(x_i, x_{i+1})$ với $i \in \{2, \dots, n - 2\}$ (không tính khe đầu $(x_1, x_2)$ và khe cuối $(x_{n-1}, x_n)$).
- Đầu mút $A = x_1$ có $\deg(A) - 1$ hàng xóm còn lại nằm trong $\{x_3, \dots, x_{n-1}\}$, đánh dấu $\deg(A) - 1$ khe trong tập $S_A$.
- Đầu mút $B = x_n$ có $\deg(B) - 1$ hàng xóm còn lại nằm trong $\{x_2, \dots, x_{n-2}\}$, đánh dấu $\deg(B) - 1$ khe trong tập $S_B$.
Vì tổng số dấu đánh lớn hơn hoặc bằng $(\deg(A) - 1) + (\deg(B) - 1) \ge n - 2$, trong khi chỉ có tối đa $n - 3$ khe, chắc chắn phải có ít nhất $1$ khe $i$ được **cả $A$ lẫn $B$ đánh dấu**! Khi đó bẻ khe $(x_i, x_{i+1})$ và nối chéo sẽ khép kín chu trình Hamilton!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Liên hệ nhanh với hệ quả quen thuộc (Định lý Dirac)',
              content: String.raw`[Gợi ý tư duy] Nếu mọi đỉnh $X \in V$ đều có $\deg(X) \ge \frac{|V|}{2}$ (với $|V| \ge 3$), thì tự động mọi cặp đỉnh không kề $X, Y$ đều thỏa $\deg(X) + \deg(Y) \ge \frac{|V|}{2} + \frac{|V|}{2} = |V|$, nên điều kiện Ore thỏa mãn ngay lập tức. Ngược lại, một đồ thị có đỉnh bậc nhỏ hơn $\frac{|V|}{2}$ vẫn có thể thỏa Định lý Ore miễn là mọi đỉnh không kề với nó đều có bậc đủ lớn để bù vào tổng $\ge |V|$.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Chứng minh đầy đủ Định lý Ore (1960) (Bài giảng trang 3–4)',
              content: String.raw`Ta sử dụng **phương pháp phản chứng** (từng bước bám sát tuyệt đối bản trình bày trên trang 3 và trang 4 của PDF):`,
            },
            {
              type: 'bullets',
              title: String.raw`Bước 1 — Xây dựng đồ thị cực đại không Hamilton $G' = (V, E')$`,
              items: [
                String.raw`Giả sử ngược lại, $G = (V, E)$ thỏa điều kiện Ore nhưng **không có chu trình Hamilton**.`,
                String.raw`Lần lượt thêm cạnh mới vào $G$ chừng nào đồ thị vẫn chưa xuất hiện chu trình Hamilton (quá trình phải dừng vì số cạnh tối đa của đồ thị đơn trên $n = |V|$ đỉnh là $\binom{n}{2}$, và đồ thị đầy đủ $K_n$ với $n \ge 3$ có chu trình Hamilton). Ta thu được đồ thị $G' = (V, E')$ thỏa mãn đồng thời $3$ điều kiện:`,
                String.raw`**(i)** $\forall$ cặp đỉnh $X, Y$ không kề nhau trong $G'$: $\deg_{G'}(X) + \deg_{G'}(Y) \ge n := |V|$ (vì thêm cạnh không làm giảm bậc của bất kỳ đỉnh nào).`,
                String.raw`**(ii)** $G'$ không có chu trình Hamilton.`,
                String.raw`**(iii)** Thêm $1$ cạnh mới bất kỳ vào $G'$ sẽ tạo ra chu trình Hamilton.`,
              ],
            },
            {
              type: 'bullets',
              title: String.raw`Bước 2 — Tồn tại đường đi Hamilton nối hai đỉnh không kề $A, B$`,
              items: [
                String.raw`Vì $G'$ không có chu trình Hamilton nên $G'$ không thể là đồ thị đầy đủ $K_n$; do đó tồn tại cặp đỉnh $A, B \in V$ **không kề nhau** trong $G'$.`,
                String.raw`Theo **(iii)**, khi thêm cạnh $(A, B)$ vào $G'$, đồ thị thu được có một chu trình Hamilton (và chu trình này bắt buộc phải đi qua cạnh mới $(A, B)$, nếu không thì nó đã là chu trình Hamilton sẵn trong $G'$ — trái với (ii)).`,
                String.raw`Bỏ cạnh $(A, B)$ khỏi chu trình Hamilton đó, ta thu được một **đường đi Hamilton có độ dài $n - 1$** nằm hoàn toàn trong $G'$, bắt đầu từ $A$ và kết thúc ở $B$: $A = x_1 - x_2 - x_3 - \cdots - x_i - x_{i+1} - \cdots - x_{n-2} - x_{n-1} - x_n = B$.`,
              ],
            },
            {
              type: 'formula',
              title: String.raw`Bước 3 — Thiết lập hai tập chỉ số $S_A, S_B$ và đánh giá $|S_A \cap S_B|$`,
              formula: String.raw`\begin{aligned}
S_A &:= \{i \in \{2, \dots, n - 2\} : (A, x_{i+1}) \in E'\} \\
S_B &:= \{i \in \{2, \dots, n - 2\} : (B, x_i) \in E'\} \\[6pt]
|S_A| &= \deg(A) - 1, \qquad |S_B| = \deg(B) - 1 \\[4pt]
S_A \cup S_B &\subset \{2, \dots, n - 2\} \implies |S_A \cup S_B| \le n - 3 \\[6pt]
|S_A \cap S_B| &= |S_A| + |S_B| - |S_A \cup S_B| \\
&\ge (\deg(A) - 1) + (\deg(B) - 1) - (n - 3) \\
&\ge n - 2 - (n - 3) = 1
\end{aligned}`,
              condition: String.raw`Giải thích chặt chẽ lực lượng: do $A = x_1$ kề $x_2$ và không kề $x_n = B$ (và không có khuyên nối với chính nó), nên mọi đỉnh kề còn lại của $A$ đều thuộc $\{x_3, \dots, x_{n-1}\} = \{x_{i+1} : i \in \{2, \dots, n-2\}\}$, suy ra $|S_A| = \deg(A) - 1$. Tương tự, do $B = x_n$ kề $x_{n-1}$ và không kề $x_1 = A$, nên $|S_B| = \deg(B) - 1$. Bước cuối áp dụng (i): $\deg(A) + \deg(B) \ge n$.`,
            },
            {
              type: 'text',
              title: 'Bước 4 — Đóng chu trình Hamilton và rút ra mâu thuẫn',
              content: String.raw`Vì $|S_A \cap S_B| \ge 1$, tồn tại chỉ số $i \in \{2, \dots, n - 2\}$ sao cho đồng thời **$x_i$ kề $B = x_n$** và **$x_{i+1}$ kề $A = x_1$** trong $G'$. Lúc này, dãy đỉnh:
$$x_1 - x_2 - \cdots - x_i - x_n - x_{n-1} - \cdots - x_{i+1} - x_1$$
đi qua tất cả $n$ đỉnh của $G'$, mỗi đỉnh đúng $1$ lần và chỉ dùng các cạnh thuộc $E'$, nên là một **chu trình Hamilton trong $G'$** — **mâu thuẫn với (ii)**. Vậy điều giả sử sai và $G$ phải có chu trình Hamilton. $\square$`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`[Trắc nghiệm] Đề hỏi Định lý Ore là điều kiện cần / đủ / cần và đủ, hoặc cho một đồ thị vi phạm điều kiện Ore rồi hỏi kết luận về chu trình Hamilton.`,
              method:
                String.raw`Ghi nhớ dứt khoát: **Định lý Euler** là điều kiện **cần và đủ** cho chu trình Euler; **Định lý Ore (1960)** chỉ là điều kiện **đủ** cho chu trình Hamilton (phản ví dụ kinh điển: $C_5, C_6$ có chu trình Hamilton nhưng không thỏa Ore).`,
            },
            {
              signal:
                String.raw`[Trả lời ngắn / Trắc nghiệm] Đề cho đồ thị đơn vô hướng $n$ đỉnh ($n \ge 3$) và hỏi đồ thị có thỏa mãn điều kiện Định lý Ore hay không (hoặc tìm số cạnh/bậc tối thiểu để thỏa Ore).`,
              method:
                String.raw`Liệt kê mọi cặp đỉnh **không kề nhau** $(X, Y)$ (mẹo nhanh: chỉ cần kiểm tra các cặp không kề nhau có tổng bậc nhỏ nhất!), kiểm tra xem có đúng $\deg(X) + \deg(Y) \ge n$ cho TẤT CẢ các cặp không kề nhau hay không.`,
              note: String.raw`CHỈ kiểm tra trên các cặp đỉnh **không kề nhau**; nếu hai đỉnh đã kề nhau thì tổng bậc của chúng nhỏ hơn $n$ cũng không vi phạm điều kiện Ore!`,
            },
            {
              signal:
                String.raw`[Tự luận] Đề yêu cầu phát biểu & chứng minh Định lý Ore (1960), hoặc cho trước một đường đi Hamilton $x_1 \dots x_n$ ($x_1$ không kề $x_n$, $\deg(x_1)+\deg(x_n) \ge n$) và yêu cầu dựng chu trình Hamilton.`,
              method:
                String.raw`Trình bày đủ $4$ mốc của chứng minh Ore: (1) Đồ thị cực đại $G'$ thỏa (i)-(ii)-(iii); (2) Đường đi Hamilton $A = x_1 \dots x_n = B$; (3) Tập $S_A, S_B \subset \{2, \dots, n-2\}$ và $|S_A \cap S_B| \ge 1$; (4) Đảo đoạn $x_1 \dots x_i x_n x_{n-1} \dots x_{i+1} x_1$ tạo mâu thuẫn.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w7-ex7',
            title: '[Gợi ý tư duy — Trắc nghiệm] Bản chất logic của Định lý Ore (1960) & bẫy điều kiện cần – đủ',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] Xét đồ thị đơn vô hướng $G = (V, E)$ với $|V| = n \ge 3$. Phát biểu nào sau đây là **ĐÚNG** theo Định lý Ore (1960)?`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`Nếu $G$ có chu trình Hamilton thì mọi cặp đỉnh không kề nhau $X, Y \in V$ phải thỏa $\deg(X) + \deg(Y) \ge n$.`,
                isCorrect: false,
              },
              {
                label: 'B',
                text: String.raw`Nếu mọi cặp đỉnh **không kề nhau** $X, Y \in V$ đều thỏa $\deg(X) + \deg(Y) \ge n$ thì $G$ có chu trình Hamilton.`,
                isCorrect: true,
              },
              {
                label: 'C',
                text: String.raw`Nếu tồn tại một cặp đỉnh không kề nhau $X, Y \in V$ thỏa $\deg(X) + \deg(Y) < n$ thì $G$ chắc chắn không có chu trình Hamilton.`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`Định lý Ore yêu cầu $\deg(X) + \deg(Y) \ge n$ cho mọi cặp đỉnh $X \neq Y$ kể cả khi $X$ và $Y$ kề nhau.`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1: Nhớ chính xác phát biểu Định lý Ore (1960): điều kiện đặt trên mọi cặp đỉnh $X, Y$ **không kề nhau**, và đây là **điều kiện đủ** ($\text{Ore} \implies \text{Hamilton}$).`,
              String.raw`Bước 2: Bác bỏ A và C bằng cùng một phản ví dụ: đồ thị chu trình $C_6$ ($n = 6$, mọi đỉnh bậc $2$). $C_6$ có chu trình Hamilton nhưng với hai đỉnh không kề nhau $X, Y$ ta có $\deg(X) + \deg(Y) = 4 < 6$.`,
              String.raw`Bước 3: Bác bỏ D vì giả thiết Ore chỉ ràng buộc các cặp không kề nhau (một đồ thị thỏa Ore hoàn toàn có thể có $2$ đỉnh kề nhau với tổng bậc $< n$, ví dụ xét $K_3$ có $n=3$ hoặc đồ thị có cạnh nối hai đỉnh bậc nhỏ miễn không vi phạm cặp không kề).`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Đáp án đúng: B',
                content: String.raw`Định lý Ore (1960) phát biểu chính xác chiều suy ra: $\forall X, Y \in V$ không kề nhau, $\deg(X) + \deg(Y) \ge |V| \implies G$ có chu trình Hamilton. Chiều ngược lại (A và C) sai với phản ví dụ $C_6$ ($|V| = 6$, bậc mọi đỉnh bằng $2$, có chu trình Hamilton nhưng $\deg(X)+\deg(Y) = 4 < 6$).`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm Định lý Ore là điều kiện "cần và đủ" giống như Định lý Euler.`,
              String.raw`Quên chữ **"không kề nhau"** trong phát biểu giả thiết của Định lý Ore.`,
            ],
          },
          {
            id: 'mth00050-w7-ex8',
            title: String.raw`[Gợi ý tư duy — Trả lời ngắn & Tự luận] Kiểm tra Định lý Ore và áp dụng phép đảo đoạn tìm chu trình Hamilton trên đồ thị $6$ đỉnh`,
            difficulty: 'hard',
            problem: String.raw`[Gợi ý tư duy] Cho đồ thị đơn vô hướng $G = (V, E)$ gồm $n = 6$ đỉnh $V = \{1, 2, 3, 4, 5, 6\}$ và $9$ cạnh:
$$E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 5\}, \{5, 6\}, \{1, 4\}, \{1, 5\}, \{2, 6\}, \{3, 6\}\}.$$
a) Kiểm tra xem $G$ có thỏa mãn điều kiện của **Định lý Ore (1960)** hay không.
b) Biết $G$ có sẵn đường đi Hamilton $x_1 - x_2 - x_3 - x_4 - x_5 - x_6$ với $x_k = k$ ($k = 1, \dots, 6$), trong đó $A = x_1 = 1$ và $B = x_6 = 6$ không kề nhau. Hãy xác định tường minh hai tập chỉ số $S_A, S_B \subset \{2, 3, 4\}$, tìm chỉ số $i \in S_A \cap S_B$ theo đúng chứng minh trang 4 bài giảng, và viết chu trình Hamilton thu được.`,
            thinkingSteps: [
              String.raw`Bước 1 (Câu a): Liệt kê bậc của tất cả $6$ đỉnh và liệt kê tất cả $\binom{6}{2} - 9 = 6$ cặp đỉnh không kề nhau để kiểm tra $\deg(X) + \deg(Y) \ge 6$.`,
              String.raw`Bước 2 (Câu b): Áp dụng đúng công thức trang 4 bài giảng với $n = 6 \implies \{2, \dots, n-2\} = \{2, 3, 4\}$: tìm $S_A = \{i \in \{2, 3, 4\} : (1, x_{i+1}) \in E\}$ và $S_B = \{i \in \{2, 3, 4\} : (6, x_i) \in E\}$.`,
              String.raw`Bước 3: Kiểm chứng $|S_A| = \deg(1) - 1$, $|S_B| = \deg(6) - 1$, tìm $i \in S_A \cap S_B$, rồi lắp vào công thức đảo đoạn $x_1 \dots x_i \, x_6 \dots x_{i+1} \, x_1$ và kiểm tra mọi cạnh đều thuộc $E$.`,
            ],
            solutionSteps: [
              {
                type: 'diagram',
                title: 'Minh họa đường đi Hamilton 1–2–3–4–5–6 và 4 cạnh chéo của G',
                mermaid: String.raw`flowchart LR
  V1(("1")) --- V2(("2"))
  V2 --- V3(("3"))
  V3 --- V4(("4"))
  V4 --- V5(("5"))
  V5 --- V6(("6"))
  V1 -. "1 kề 4" .- V4
  V1 -. "1 kề 5" .- V5
  V2 -. "2 kề 6" .- V6
  V3 -. "3 kề 6" .- V6`,
              },
              {
                type: 'text',
                title: 'a) Kiểm tra điều kiện Định lý Ore (1960)',
                content: String.raw`Danh sách kề và bậc của $6$ đỉnh:
- $\mathrm{adj}(1) = \{2, 4, 5\} \implies \deg(1) = 3$
- $\mathrm{adj}(2) = \{1, 3, 6\} \implies \deg(2) = 3$
- $\mathrm{adj}(3) = \{2, 4, 6\} \implies \deg(3) = 3$
- $\mathrm{adj}(4) = \{1, 3, 5\} \implies \deg(4) = 3$
- $\mathrm{adj}(5) = \{1, 4, 6\} \implies \deg(5) = 3$
- $\mathrm{adj}(6) = \{2, 3, 5\} \implies \deg(6) = 3$

Toàn bộ $6$ cặp đỉnh không kề nhau trong $G$ là: $\{1, 3\}, \{1, 6\}, \{2, 4\}, \{2, 5\}, \{3, 5\}, \{4, 6\}$. Với mọi cặp không kề $\{X, Y\}$ này, ta đều có:
$$\deg(X) + \deg(Y) = 3 + 3 = 6 \ge |V| = 6.$$
Vậy $G$ **thỏa mãn điều kiện Định lý Ore**, suy ra $G$ chắc chắn có chu trình Hamilton.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Dựng $S_A, S_B$ và chu trình Hamilton bằng phép đảo đoạn`,
                formula: String.raw`\begin{aligned}
S_A &= \{i \in \{2, 3, 4\} : (1, x_{i+1}) \in E\} = \{3, 4\} \quad (x_4 = 4,\ x_5 = 5 \text{ adj } 1) \\
S_B &= \{i \in \{2, 3, 4\} : (6, x_i) \in E\} = \{2, 3\} \quad (x_2 = 2,\ x_3 = 3 \text{ adj } 6) \\[4pt]
|S_A| &= 2 = \deg(1) - 1, \qquad |S_B| = 2 = \deg(6) - 1 \\
|S_A \cup S_B| &= |\{2, 3, 4\}| = 3 \le n - 3 = 3 \\
S_A \cap S_B &= \{3\} \implies |S_A \cap S_B| = 2 + 2 - 3 = 1 \ge 1
\end{aligned}`,
                condition: String.raw`Với chỉ số duy nhất $i = 3$: $x_3 = 3$ kề $B = 6$ và $x_4 = 4$ kề $A = 1$.`,
              },
              {
                type: 'text',
                title: String.raw`Chu trình Hamilton thu được từ phép đảo đoạn tại $i = 3$`,
                content: String.raw`Thay $i = 3$ vào công thức $x_1 \dots x_i \, x_n \, x_{n-1} \dots x_{i+1} \, x_1$, ta thu được chu trình:
$$1 - 2 - 3 - 6 - 5 - 4 - 1.$$
Kiểm tra từng cạnh: $\{1, 2\}, \{2, 3\}, \{3, 6\}, \{6, 5\}, \{5, 4\}, \{4, 1\}$ đều thuộc $E$, đi qua đủ $6$ đỉnh mỗi đỉnh đúng $1$ lần và khép kín tại $1$. Khớp hoàn toàn!`,
              },
            ],
            pitfalls: [
              String.raw`Nhầm định nghĩa chỉ số của $S_A$ ($x_{i+1}$ kề $A$, không phải $x_i$ kề $A$!) dẫn đến lệch chỉ số $1$ đơn vị và chọn sai cặp cạnh chéo.`,
              String.raw`Viết sai chiều đoạn đảo sau $x_n$: phải đi ngược $x_n - x_{n-1} - \cdots - x_{i+1} - x_1$ (ở đây là $6 - 5 - 4 - 1$), KHÔNG viết $6 - 4 - 5 - 1$ (vì $6$ không kề $4$).`,
            ],
          },
          {
            id: 'mth00050-w7-ex9',
            title: String.raw`[Gợi ý tư duy — Tự luận] Kiểm tra Định lý Ore trên đồ thị Ví dụ ① (4 đỉnh) và khi thêm cạnh $\{2, 4\}$`,
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Xét lại đồ thị đơn vô hướng $G_1$ ở **Ví dụ ① (trang 1)** gồm $V = \{1, 2, 3, 4\}$ và $E_1 = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{2, 3\}\}$.
a) $G_1$ có thỏa mãn điều kiện Định lý Ore không? $G_1$ có chu trình Hamilton không? Giải thích.
b) Nếu thêm vào $G_1$ đúng $1$ cạnh mới $\{2, 4\}$ để được đồ thị $G_1'$, hãy kiểm tra điều kiện Định lý Ore trên $G_1'$ và chỉ ra một chu trình Hamilton của $G_1'$.`,
            thinkingSteps: [
              String.raw`Bước 1 (Câu a): Tính bậc trên $G_1$: $\deg(1)=3, \deg(2)=2, \deg(3)=2, \deg(4)=1$; tìm $2$ cặp không kề nhau $\{2, 4\}$ và $\{3, 4\}$ để kiểm tra tổng bậc với $n = 4$. Sau đó dùng lập luận bậc đỉnh ($\deg(4) = 1$) để kết luận trực tiếp về sự tồn tại chu trình Hamilton.`,
              String.raw`Bước 2 (Câu b): Sau khi thêm cạnh $\{2, 4\}$, cập nhật $\deg(2)=3, \deg(4)=2$; lúc này chỉ còn duy nhất $1$ cặp đỉnh không kề nhau là $\{3, 4\}$. Kiểm tra $\deg(3) + \deg(4) \ge 4$ và chỉ ra chu trình Hamilton.`,
            ],
            solutionSteps: [
              {
                type: 'text',
                title: String.raw`a) Phân tích trên đồ thị $G_1$ (Ví dụ ①)`,
                content: String.raw`Trên $G_1$ ($|V| = 4$), ta có $\deg(1) = 3, \deg(2) = 2, \deg(3) = 2, \deg(4) = 1$. Các cặp đỉnh không kề nhau là $\{2, 4\}$ và $\{3, 4\}$, với:
$$\deg(2) + \deg(4) = 2 + 1 = 3 < 4, \qquad \deg(3) + \deg(4) = 2 + 1 = 3 < 4.$$
Do đó $G_1$ **không thỏa mãn** điều kiện Định lý Ore. Hơn nữa, vì đỉnh $4$ chỉ có $\deg(4) = 1$ (trong khi mọi đỉnh trên một chu trình Hamilton đều phải có bậc ít nhất bằng $2$ để vừa đi vào vừa đi ra theo hai cạnh khác nhau), nên $G_1$ **không có chu trình Hamilton**.`,
              },
              {
                type: 'formula',
                title: String.raw`b) Sau khi thêm cạnh $\{2, 4\}$ thành đồ thị $G_1'$`,
                formula: String.raw`\begin{aligned}
\deg_{G_1'}(1) &= 3, \quad \deg_{G_1'}(2) = 3, \quad \deg_{G_1'}(3) = 2, \quad \deg_{G_1'}(4) = 2 \\
\text{Non-adjacent pair: } & \{3, 4\} \implies \deg_{G_1'}(3) + \deg_{G_1'}(4) = 2 + 2 = 4 \ge |V| = 4
\end{aligned}`,
                condition: String.raw`Vì cặp không kề duy nhất $\{3, 4\}$ thỏa điều kiện Ore, $G_1'$ chắc chắn có chu trình Hamilton, chẳng hạn: $1 - 3 - 2 - 4 - 1$.`,
              },
            ],
            pitfalls: [
              String.raw`Ở câu (a), vội kết luận "$G_1$ không có chu trình Hamilton **vì** $G_1$ vi phạm điều kiện Ore" — lập luận đó **sai logic**! Muốn chứng minh không có chu trình Hamilton phải dùng lý do riêng (ở đây là đỉnh $4$ có bậc $1 < 2$).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Phân biệt rõ Định lý Euler (điều kiện cần & đủ cho chu trình Euler) với Định lý Ore (1960 — điều kiện đủ cho chu trình Hamilton).`,
          String.raw`Phát biểu chuẩn xác Định lý Ore: đồ thị đơn vô hướng $G=(V,E)$ ($|V| \ge 3$), $\forall X, Y$ không kề nhau có $\deg(X)+\deg(Y) \ge |V| \implies G$ có chu trình Hamilton.`,
          String.raw`Nhớ phản ví dụ chứng tỏ Ore không phải điều kiện cần: chu trình $C_5$ hoặc $C_6$.`,
          String.raw`Tái hiện đủ $4$ bước chứng minh Ore: đồ thị cực đại $G'$ (i)-(ii)-(iii) $\to$ đường đi Hamilton $A = x_1 \dots x_n = B$ $\to$ tập $S_A, S_B \subset \{2,\dots,n-2\}$ và $|S_A \cap S_B| \ge 1$ $\to$ chu trình đảo đoạn $x_1 \dots x_i x_n \dots x_{i+1} x_1$.`,
          String.raw`Hoàn thành thêm "Bài tập về đồ thị: Phần 1" trên Moodle theo dặn dò cuối bài giảng Tuần 7.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w7-fc13',
            question: String.raw`Phát biểu chính xác **Định lý Ore (1960)**.`,
            answer: String.raw`Cho đồ thị đơn vô hướng $G = (V, E)$ (với $|V| \ge 3$). Nếu với mọi cặp đỉnh $X, Y \in V$ **không kề nhau**, ta có $\deg(X) + \deg(Y) \ge |V|$, thì $G$ có chu trình Hamilton.`,
            tag: '§12 Định lý Ore',
          },
          {
            id: 'mth00050-w7-fc14',
            question: String.raw`Định lý Ore (1960) là điều kiện cần, điều kiện đủ, hay điều kiện cần và đủ để tồn tại chu trình Hamilton? Nêu $1$ phản ví dụ cho chiều ngược lại.`,
            answer: String.raw`Chỉ là **điều kiện đủ**. Phản ví dụ: chu trình $C_5$ ($|V| = 5$, bậc mọi đỉnh là $2$) có chu trình Hamilton nhưng mọi cặp đỉnh không kề có $\deg(X) + \deg(Y) = 4 < 5$.`,
            tag: '§12 Điều kiện đủ',
          },
          {
            id: 'mth00050-w7-fc15',
            question: String.raw`Trong chứng minh phản chứng Định lý Ore, đồ thị cực đại $G' = (V, E')$ thu được sau khi lần lượt thêm cạnh thỏa $3$ tính chất (i), (ii), (iii) nào?`,
            answer: String.raw`(i) $\forall X, Y$ không kề nhau: $\deg(X)+\deg(Y) \ge n := |V|$; (ii) $G'$ không có chu trình Hamilton; (iii) Thêm $1$ cạnh mới bất kỳ vào $G'$ sẽ tạo ra chu trình Hamilton.`,
            tag: '§12 Chứng minh Ore',
          },
          {
            id: 'mth00050-w7-fc16',
            question: String.raw`Trong chứng minh Định lý Ore, hai tập chỉ số $S_A$ và $S_B$ được định nghĩa như thế nào và có lực lượng bằng bao nhiêu?`,
            answer: String.raw`$S_A = \{i \in \{2,\dots,n-2\} : (A, x_{i+1}) \in E'\}$ ($x_{i+1}$ kề $A$) có $|S_A| = \deg(A) - 1$; $S_B = \{i \in \{2,\dots,n-2\} : (B, x_i) \in E'\}$ ($x_i$ kề $B$) có $|S_B| = \deg(B) - 1$.`,
            tag: '§12 Chứng minh Ore',
          },
          {
            id: 'mth00050-w7-fc17',
            question: String.raw`Đánh giá nào chứng minh được $S_A \cap S_B \neq \emptyset$ trong chứng minh Định lý Ore?`,
            answer: String.raw`Do $S_A \cup S_B \subset \{2, \dots, n-2\}$ nên $|S_A \cup S_B| \le n - 3$. Suy ra $|S_A \cap S_B| = |S_A| + |S_B| - |S_A \cup S_B| \ge (\deg(A) - 1) + (\deg(B) - 1) - (n - 3) \ge n - 2 - (n - 3) = 1$.`,
            tag: '§12 Chứng minh Ore',
          },
          {
            id: 'mth00050-w7-fc18',
            question: String.raw`Khi có chỉ số $i$ thỏa $x_i$ kề $B = x_n$ và $x_{i+1}$ kề $A = x_1$, chu trình Hamilton mới trong $G'$ được viết theo thứ tự đỉnh nào?`,
            answer: String.raw`$x_1 - x_2 - \cdots - x_i - x_n - x_{n-1} - \cdots - x_{i+1} - x_1$ (mâu thuẫn với tính chất (ii) của $G'$).`,
            tag: '§12 Chứng minh Ore',
          },
        ],
      },
    ],
  },
];
