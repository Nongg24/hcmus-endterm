import type { ExamPrepGuide } from '../../types/exam';

export const mth00050ExamPrepGuides: ExamPrepGuide[] = [
  {
    examId: 'mock-MTH00050-demo-1',
    subjectCode: 'MTH00050',
    estimatedMinutes: 10,
    summary: String.raw`Đề 120 phút gồm 22 câu (10 Trắc nghiệm · 10 Trả lời ngắn · 2 Tự luận) phủ trọn 3 tuần học liệu gốc: **Ma trận kề & Định lý Ore (Tuần 7)**, **Cây, Cây bao trùm & DFS/BFS (Tuần 8)**, và **Mạng, Lát cắt $S$-$T$ & Ford-Fulkerson (Tuần 9)**.`,
    items: [
      {
        id: 'prep-mth00050-demo-1-i1',
        questionRefs: 'Câu 1, 2, 11, 12',
        topicTitle: String.raw`Biểu diễn đồ thị (Ma trận kề vs Danh sách kề) & Lũy thừa $M^k$ đếm cách đi`,
        relatedTopicId: 'MTH00050-w7-t2',
        coreFormulas: [
          {
            label: 'Đếm số cạnh từ ma trận kề đối xứng (đồ thị đơn vô hướng)',
            formula: String.raw`[M]_{i,j} = [M]_{j,i}, \qquad [M]_{i,i} = 0, \qquad |E| = \frac{1}{2}\sum_{i=1}^{n}\sum_{j=1}^{n}[M]_{i,j} = \frac{1}{2}\sum_{i=1}^{n}\deg(x_i)`,
            condition: String.raw`Áp dụng cho đồ thị đơn vô hướng $G = (V, E)$ có $n = |V|$ đỉnh (mỗi cạnh góp hai số $1$ đối xứng nhau trong $M$; đường chéo chính toàn $0$).`,
          },
          {
            label: 'Đường chéo $M^2$ và đếm số cách đi độ dài $k$ bằng $M^k$',
            formula: String.raw`[M^2]_{i,i} = \deg(x_i), \qquad [M^k]_{i,j} = N_k(x_i, x_j) = \sum_{r=1}^{n}[M^{k-1}]_{i,r}[M]_{r,j}`,
            condition: String.raw`Với mọi $k \in \mathbb{N}^*$, $N_k(x_i, x_j)$ là số **cách đi (walk)** độ dài $k$ từ $x_i$ đến $x_j$ (được phép lặp lại đỉnh và đi qua lại cùng một cạnh).`,
          },
          {
            label: 'Độ phức tạp cốt lõi (§13.2): Ma trận kề vs Danh sách kề',
            formula: String.raw`\text{Matrix: } O(n^2)\ \text{space},\ O(1)\ \text{edge check},\ O(n)\ \text{neighbors}; \qquad \text{List: } O(n+m)\ \text{space},\ O(\deg(u))\ \text{check/neighbors}`,
            condition: String.raw`Với $n = |V|$, $m = |E|$. Trên đồ thị thưa ($m \ll n^2$), danh sách kề tiết kiệm bộ nhớ hơn ma trận kề.`,
          },
        ],
        quickMethod: String.raw`1) Gặp câu so sánh biểu diễn đồ thị, chốt ngay cặp đối lập: ma trận kề mạnh về tra cứu/xóa cạnh $O(1)$ nhưng tốn $O(n^2)$ bộ nhớ và $O(n)$ duyệt kề; danh sách kề tốn $O(n+m)$ bộ nhớ và $O(\deg(u))$ duyệt kề. 2) Khi cần tính đúng một phần tử $[M^3]_{i,j}$, không cần nhân cả ma trận $M^3$: chỉ cần tính **hàng $i$ của $M^2$** (nhân hàng $i$ của $M$ với $M$) rồi lấy tích vô hướng với **cột $j$ của $M$**.`,
        pitfall: String.raw`Nhầm **walk** với **đường đi đơn** khi đọc $[M^k]_{i,j}$, hoặc quên chia đôi tổng số $1$ của ma trận đối xứng khi đếm $|E|$ của đồ thị vô hướng.`,
      },
      {
        id: 'prep-mth00050-demo-1-i2',
        questionRefs: 'Câu 3, 13',
        topicTitle: 'Định lý Ore (1960) — Điều kiện đủ cho chu trình Hamilton',
        relatedTopicId: 'MTH00050-w7-t3',
        coreFormulas: [
          {
            label: 'Điều kiện đủ của Định lý Ore (1960)',
            formula: String.raw`\forall\, u, v \in V,\ \{u, v\} \notin E:\quad \deg(u) + \deg(v) \ge n \implies G \text{ has a Hamiltonian cycle}`,
            condition: String.raw`Áp dụng cho đồ thị đơn vô hướng $G = (V, E)$ có $n = |V| \ge 3$. Chỉ kiểm tra trên các cặp đỉnh **không kề nhau**.`,
          },
          {
            label: 'Áp dụng cho đồ thị $k$-chính quy không đầy đủ',
            formula: String.raw`\deg(u) = \deg(v) = k \implies \deg(u) + \deg(v) = 2k \ge n \iff k \ge \left\lceil \frac{n}{2} \right\rceil`,
            condition: String.raw`Khi đồ thị $k$-chính quy có ít nhất một cặp đỉnh không kề nhau (không phải $K_n$), ngưỡng Ore tối thiểu là $k \ge n/2$.`,
          },
        ],
        quickMethod: String.raw`1) Phân biệt ngay bản chất logic: Định lý Euler là điều kiện **cần và đủ** cho chu trình Euler, còn Định lý Ore chỉ là điều kiện **đủ** cho chu trình Hamilton (không thỏa Ore chưa đủ để phủ định sự tồn tại chu trình Hamilton). 2) Khi tìm bậc $k$ nhỏ nhất thỏa Ore, thay trực tiếp $\deg(u) + \deg(v) = 2k \ge n$ và giải bất đẳng thức nguyên.`,
        pitfall: String.raw`Suy luận sai chiều đảo *"không thỏa Định lý Ore $\implies$ không có chu trình Hamilton"*, hoặc kiểm tra nhầm trên cặp đỉnh kề nhau thay vì cặp **không kề nhau**.`,
      },
      {
        id: 'prep-mth00050-demo-1-i3',
        questionRefs: 'Câu 4, 5, 14, 15',
        topicTitle: String.raw`Cây, Định lý 1 (6 tính chất tương đương) & Cây $m$-phân đầy đủ`,
        relatedTopicId: 'MTH00050-w8-t1',
        coreFormulas: [
          {
            label: 'Đặc trưng "2 trong 3" của Cây (Định lý 1)',
            formula: String.raw`T = (V, E)\ \text{is a tree} \iff \text{any 2 of: } \{\text{connected},\ \text{acyclic},\ |E| = n - 1\}`,
            condition: String.raw`Đồ thị đơn vô hướng $n \ge 1$ đỉnh; cần đồng thời ít nhất $2$ trong $3$ tính chất trên (hoặc đường đi đơn duy nhất giữa mọi cặp đỉnh) để kết luận $T$ là cây.`,
          },
          {
            label: 'Hệ thức đếm đỉnh của cây $m$-phân đầy đủ',
            formula: String.raw`n = m \cdot i + 1, \qquad n = i + l \implies l = (m - 1)i + 1, \qquad i = \frac{l - 1}{m - 1}`,
            condition: String.raw`Với $n$ là tổng số đỉnh, $i$ là số đỉnh trong (mỗi đỉnh trong có đúng $m$ con), $l$ là số lá. Riêng cây nhị phân đầy đủ ($m = 2$): $i = l - 1$ và $n = 2l - 1 = 2i + 1$.`,
          },
        ],
        quickMethod: String.raw`1) Với câu lý thuyết nhận diện cây, kiểm tra xem giả thiết có đủ **2 trong 3** mảnh ghép (liên thông, không chu trình, $|E| = n - 1$) hay có đường đi đơn duy nhất giữa mọi cặp đỉnh không. 2) Với cây $m$-phân đầy đủ, luôn viết ra cả hai phương trình $n = i + l$ và $n - 1 = m \cdot i$ (mọi đỉnh khác gốc đều là con của đúng $1$ đỉnh trong) rồi giải ẩn đề hỏi.`,
        pitfall: String.raw`Quên cộng $+1$ cho đỉnh gốc trong $n = m \cdot i + 1$, hoặc tính xong số đỉnh trong $i$ rồi điền luôn làm đáp án khi đề hỏi **tổng số đỉnh $n$**.`,
      },
      {
        id: 'prep-mth00050-demo-1-i4',
        questionRefs: 'Câu 6, 7, 16, 17 & Bài 21',
        topicTitle: 'Cây bao trùm (Định lý 2) & Thuật toán duyệt DFS / BFS',
        relatedTopicId: 'MTH00050-w8-t3',
        coreFormulas: [
          {
            label: 'Định lý 2 & Số cạnh cần xóa để thu được cây bao trùm',
            formula: String.raw`G\ \text{has a spanning tree} \iff G\ \text{is connected}; \qquad |E_{\text{removed}}| = |E| - (n - 1)`,
            condition: String.raw`Đồ thị đơn vô hướng liên thông có $n$ đỉnh và $|E|$ cạnh; mọi cây bao trùm giữ đúng $n - 1$ cạnh.`,
          },
          {
            label: 'Tiêu chí chọn cạnh $(C, D)$ ở Bước 3 của DFS và BFS',
            formula: String.raw`\mathrm{level}_T(D) = \mathrm{level}_T(C) + 1 \quad (C \in V(T),\ D \notin V(T))`,
            condition: String.raw`**Thuật toán 2 (DFS)** cực đại hóa $\mathrm{level}_T(C)$ (**mức lớn nhất**); **Thuật toán 3 (BFS)** cực tiểu hóa $\mathrm{level}_T(C)$ (**mức nhỏ nhất**).`,
          },
          {
            label: 'Chiều cao cây có gốc $T$',
            formula: String.raw`h(T) = \max_{v \in V(T)} \mathrm{level}_T(v), \qquad \mathrm{level}_T(\text{root}) = 0`,
            condition: String.raw`Chiều cao là mức lớn nhất (số cạnh từ gốc đến lá xa nhất). Trong cây BFS, $\mathrm{level}_{T_{\mathrm{BFS}}}(v)$ luôn bằng khoảng cách ngắn nhất từ gốc đến $v$ trong $G$, nên $h_{\mathrm{BFS}} \le h_{\mathrm{DFS}}$.`,
          },
        ],
        quickMethod: String.raw`Khi giải bài tự luận truy vết DFS/BFS từ gốc: kẻ bảng đúng $n - 1$ bước, ghi rõ mức của từng đỉnh đã kết nạp và áp dụng đúng quy tắc phá hòa của đề (ưu tiên đỉnh có chỉ số nhỏ hơn khi đồng mức). Với **DFS**, luôn đứng ở đỉnh vừa vào sâu nhất còn hàng xóm chưa thăm rồi mới quay lui; với **BFS**, duyệt cạn toàn bộ đỉnh ở mức $k$ (theo thứ tự chỉ số tăng) trước khi sang mức $k + 1$.`,
        pitfall: String.raw`Đảo ngược tiêu chí mức lớn nhất (DFS) và mức nhỏ nhất (BFS), đếm nhầm số tầng thay vì chiều cao $h$ (quên gốc có mức $0$), hoặc quên quy tắc ưu tiên chỉ số nhỏ hơn khi có nhiều đỉnh kề chưa thăm.`,
      },
      {
        id: 'prep-mth00050-demo-1-i5',
        questionRefs: 'Câu 8, 9, 18, 19 & Bài 22 (b–c)',
        topicTitle: String.raw`Mạng, Bảo toàn luồng & Định lý Luồng – Lát cắt $S$-$T$`,
        relatedTopicId: 'MTH00050-w9-t2',
        coreFormulas: [
          {
            label: String.raw`Hai điều kiện Luồng hợp lệ & Giá trị luồng $\mathrm{val}(f)$`,
            formula: String.raw`0 \le f(e) \le c(e)\ \forall e \in E, \qquad \sum_{e \in \mathrm{In}(v)} f(e) = \sum_{e \in \mathrm{Out}(v)} f(e)\ \forall v \in V \setminus \{S, T\}`,
            condition: String.raw`Bảo toàn luồng chỉ áp dụng cho các đỉnh **trung gian** (loại trừ nguồn $S$ và thu $T$). Khi đó $\mathrm{val}(f) = \sum_{e \in \mathrm{Out}(S)} f(e) = \sum_{e \in \mathrm{In}(T)} f(e)$.`,
          },
          {
            label: String.raw`Tập cung thuận và giá trị lát cắt $S$-$T$ ($S \in P,\ T \in \overline{P}$)`,
            formula: String.raw`E(P \mid \overline{P}) = \{(u, v) \in E : u \in P,\ v \in \overline{P}\}, \qquad \mathrm{val}(P \mid \overline{P}) = \sum_{e \in E(P \mid \overline{P})} c(e)`,
            condition: String.raw`**Chỉ** cộng khả năng thông qua $c(e)$ của các cung đi **từ $P$ sang $\overline{P}$**; tuyệt đối không cộng cung ngược từ $\overline{P}$ về $P$ và không dùng $f(e)$ thay cho $c(e)$.`,
          },
          {
            label: 'Định lý 1 (Luồng – Lát cắt) & Hệ quả chứng nhận tối ưu',
            formula: String.raw`\mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P}); \qquad \mathrm{val}(f^*) = \mathrm{val}(P^* \mid \overline{P^*}) \implies f^*\ \text{max flow},\ P^* \mid \overline{P^*}\ \text{min } S\text{-}T\ \text{cut}`,
            condition: String.raw`Đúng với mọi luồng hợp lệ $f$ và mọi lát cắt $S$-$T$ $P \mid \overline{P}$. Trong bài tự luận, chỉ ra dấu bằng là đủ chứng minh tối ưu.`,
          },
        ],
        quickMethod: String.raw`1) Gặp bài tìm ẩn bảo toàn luồng tại đỉnh $v \notin \{S, T\}$, tách rõ tổng luồng đi vào $\mathrm{In}(v)$ đặt bằng tổng luồng đi ra $\mathrm{Out}(v)$. 2) Gặp bài tính giá trị lát cắt $P \mid \overline{P}$, gạch chéo ngay các cung nội bộ (cùng phía) và mọi cung đi ngược $\overline{P} \to P$, chỉ giữ các cung có đuôi thuộc $P$ và mũi tên thuộc $\overline{P}$ rồi cộng $c(e)$.`,
        pitfall: String.raw`Hai bẫy mất điểm số 1 ở Tuần 9: (1) cộng nhầm cung đi ngược từ $\overline{P}$ về $P$ vào $\mathrm{val}(P \mid \overline{P})$, và (2) áp nhầm điều kiện bảo toàn luồng cho cả nguồn $S$ và đích $T$.`,
      },
      {
        id: 'prep-mth00050-demo-1-i6',
        questionRefs: 'Câu 10, 20 & Bài 22 (a–c)',
        topicTitle: String.raw`Đồ thị thặng dư $G_f$ & Thuật toán Ford-Fulkerson`,
        relatedTopicId: 'MTH00050-w9-t3',
        coreFormulas: [
          {
            label: 'Trọng số cung thuận & cung ngược trong đồ thị thặng dư $G_f$',
            formula: String.raw`c_f(u, v) = c(u, v) - f(u, v) > 0\ \text{(forward)}, \qquad c_f(v, u) = f(u, v) > 0\ \text{(backward)}`,
            condition: String.raw`Xóa mọi cung có trọng số bằng $0$ khỏi $G_f$. Tổng trọng số cung thuận và cung ngược của mỗi cung gốc luôn bằng $c(u, v)$.`,
          },
          {
            label: String.raw`Lượng tăng $\mathrm{val}(p)$ và quy tắc cập nhật luồng dọc theo $p$`,
            formula: String.raw`\mathrm{val}(p) = \min_{a \in p} c_f(a), \qquad f'(u, v) = \begin{cases} f(u, v) + \mathrm{val}(p), & (u, v) \in p\ \text{(forward)} \\ f(u, v) - \mathrm{val}(p), & (v, u) \in p\ \text{(backward)} \end{cases}`,
            condition: String.raw`Sau mỗi bước, $\mathrm{val}(f') = \mathrm{val}(f) + \mathrm{val}(p)$. Độ phức tạp trên mạng nguyên: $O(|E|\cdot \max_f \mathrm{val}(f))$.`,
          },
          {
            label: 'Điều kiện dừng & Trích xuất lát cắt $S$-$T$ cực tiểu',
            formula: String.raw`P = \{v \in V : \exists\ \text{directed path } S \to \cdots \to v \text{ in } G_{f^*}\}, \qquad T \notin P \implies \mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f^*)`,
            condition: String.raw`Thuật toán dừng ngay khi không còn đường đi có hướng nào từ $S$ đến $T$ trong $G_{f^*}$ (không cần mọi cung rời $S$ phải bão hòa).`,
          },
        ],
        quickMethod: String.raw`Trình bày Ford-Fulkerson theo bảng 4 cột: bước $k$, đường tăng luồng $p_k$ trong $G_{f_{k-1}}$, bottleneck $\mathrm{val}(p_k)$ và giá trị luồng mới $\mathrm{val}(f_k)$. Khi hết đường $S \to T$, chạy duyệt từ $S$ trên $G_{f^*}$ qua **cả cung thuận còn dư ($c-f > 0$) lẫn cung ngược ($f > 0$)** để gom đủ tập đỉnh $P$, liệt kê $E(P \mid \overline{P})$ và kiểm chứng $\mathrm{val}(P \mid \overline{P}) = \mathrm{val}(f^*)$.`,
        pitfall: String.raw`Cộng nhầm $\mathrm{val}(p)$ thay vì **trừ** $\mathrm{val}(p)$ khi đường tăng luồng đi qua cung ngược; hoặc bỏ sót đỉnh thuộc $P$ trong $G_{f^*}$ do quên kiểm tra một cung chưa bão hòa hay cung ngược đi ra từ các đỉnh đã đạt tới.`,
      },
    ],
    examChecklist: [
      String.raw`Phân biệt rạch ròi: $[M^k]_{i,j}$ đếm **walk** (được lặp đỉnh/cạnh), không phải đường đi đơn; đếm $|E|$ vô hướng từ $M$ nhớ **chia $2$**.`,
      String.raw`Nhớ Định lý Ore là điều kiện **đủ** trên cặp đỉnh **không kề nhau** ($\deg(u)+\deg(v) \ge n$); Định lý 1 về cây cần đủ **2 trong 3** tính chất.`,
      String.raw`Bài 21 (DFS/BFS): xác nhận lại gốc có mức $0$, số cạnh cây bao trùm đúng bằng $n - 1$, và bám chặt quy tắc phá hòa chỉ số nhỏ hơn của đề.`,
      String.raw`Bài 22 (Ford-Fulkerson): kiểm tra tổng luồng rời $S$ bằng tổng luồng vào $T$, không cộng cung ngược vào $\mathrm{val}(P \mid \overline{P})$, và đối chiếu dấu bằng $\mathrm{val}(f^*) = \mathrm{val}(P \mid \overline{P})$.`,
    ],
  },
];
