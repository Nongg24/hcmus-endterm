import type { MockExam } from '../../types/exam';

export const mth00050MockExams: MockExam[] = [
  {
    id: 'mock-MTH00050-demo-1',
    subjectCode: 'MTH00050',
    title: 'Đề thi thử #01 (Demo) — Toán học tổ hợp',
    subtitle: '22 câu chuẩn cấu trúc thi (10 Trắc nghiệm · 10 Trả lời ngắn · 2 Tự luận) bám sát tài liệu gốc Tuần 7–9',
    yearLabel: 'Đề Demo (10 TN · 10 TLN · 2 Tự luận · Phạm vi Tuần 7–9)',
    format: 'mixed',
    durationMinutes: 120,
    totalPoints: 10,
    isDemo: true,
    basedOnPastExams: false,
    instructions: [
      'Đề mô phỏng cấu trúc đề cuối kỳ môn **Toán học tổ hợp (`MTH00050`)**, thời gian **120 phút** (khớp ca thi `09:55 – 11:55`), tổng **10.0 điểm** gồm **3 phần**:',
      '**Phần I — Trắc nghiệm (Câu 1–10 · `0.3đ/câu` = `3.0đ`):** Chọn 1 đáp án đúng duy nhất (`mcq_single`), chấm điểm tự động ngay khi nộp bài.',
      '**Phần II — Trả lời ngắn (Câu 11–20 · `0.3đ/câu` = `3.0đ`):** Nhập đáp số ngắn gọn (số nguyên), chấm điểm tự động ngay khi nộp bài.',
      '**Phần III — Tự luận (Bài 21–22 · `2.0đ/bài` = `4.0đ`):** Ghi nháp lời giải vào khung bài làm, sau khi nộp bài tự chấm chi tiết từng mốc **Thang điểm Rubric** (mỗi bài 4 ý × `0.5đ`).',
      '*Lưu ý phạm vi:* Đề Demo này chỉ kiểm tra kiến thức thuộc **3 tuần học liệu gốc đã nạp (Tuần 7: Ma trận kề & Định lý Ore · Tuần 8: Cây, Cây bao trùm, DFS/BFS · Tuần 9: Mạng & Luồng, Ford-Fulkerson)** — không bịa nội dung ngoài tài liệu đã tải lên.',
    ],
    questions: [
      // ===================== PHẦN I: 10 CÂU TRẮC NGHIỆM (0.3đ x 10 = 3.0đ) =====================
      {
        id: 'mock-mth00050-1-q1',
        number: 1,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Xét một đồ thị đơn vô hướng $G = (V, E)$ có $n = |V|$ đỉnh và $m = |E|$ cạnh. Theo bảng so sánh biểu diễn đồ thị (§13.2 Tuần 7), nhận định nào sau đây là **ĐÚNG** về **Ma trận kề** so với **Danh sách kề**?`,
        options: [
          {
            label: 'A',
            text: String.raw`Ma trận kề tốn bộ nhớ $O(n^2)$ và kiểm tra hai đỉnh $u, v$ có kề nhau hay không trong thời gian $O(1)$.`,
            isCorrect: true,
          },
          {
            label: 'B',
            text: String.raw`Ma trận kề tốn bộ nhớ $O(n + m)$ và tìm tất cả đỉnh kề với $u$ trong thời gian $O(\deg(u))$.`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`Danh sách kề tốn bộ nhớ $O(n^2)$ và kiểm tra hai đỉnh $u, v$ có kề nhau trong thời gian $O(1)$.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`Ma trận kề luôn tiết kiệm bộ nhớ hơn Danh sách kề trên các đồ thị thưa ($m \ll n^2$).`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Nhớ bảng so sánh §13.2 Tuần 7: **Ma trận kề** dùng mảng $n \\times n$ nên bộ nhớ $O(n^2)$, tra cứu ô $M[u][v]$ mất $O(1)$, nhưng duyệt hàng xóm mất $O(n)$.',
          '**Danh sách kề** chỉ lưu các cạnh thực sự tồn tại nên bộ nhớ $O(n + m)$ (tiết kiệm trên đồ thị thưa), nhưng kiểm tra kề phải duyệt danh sách mất $O(\\deg(u))$.',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **A**. Ma trận kề lưu $n \times n$ phần tử ($O(n^2)$ bộ nhớ) nên truy cập trực tiếp $[M(G)]_{u,v}$ trong $O(1)$. Loại **B** và **C** vì đánh tráo độ phức tạp của Danh sách kề với Ma trận kề; loại **D** vì trên đồ thị thưa ($m \ll n^2$), Danh sách kề ($O(n + m)$) mới tiết kiệm bộ nhớ hơn.`,
          },
        ],
        pitfalls: [
          'Đảo ngược ưu điểm bộ nhớ của Danh sách kề ($O(n+m)$) và ưu điểm kiểm tra cạnh $O(1)$ của Ma trận kề.',
        ],
        relatedTopicId: 'MTH00050-w7-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q2',
        number: 2,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Cho $M = M(G)$ là ma trận kề của một đồ thị đơn vô hướng $G$ gồm $n$ đỉnh $\{x_1, \dots, x_n\}$. Theo các mệnh đề về ma trận kề (§13.2 Tuần 7), phát biểu nào sau đây **SAI**?`,
        options: [
          {
            label: 'A',
            text: String.raw`$M$ là ma trận đối xứng ($[M]_{i,j} = [M]_{j,i}$) với mọi phần tử trên đường chéo chính bằng $0$.`,
            isCorrect: false,
          },
          {
            label: 'B',
            text: String.raw`Phần tử trên đường chéo chính $[M^2]_{i,i}$ bằng bậc $\deg(x_i)$ của đỉnh $x_i$.`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`Với mọi số nguyên dương $k$, $[M^k]_{i,j}$ là số **cách đi (walk)** có độ dài $k$ từ đỉnh $x_i$ đến đỉnh $x_j$.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`Với mọi số nguyên dương $k \ge 3$, $[M^k]_{i,j}$ chỉ đếm các **đường đi đơn** (không lặp đỉnh, không lặp cạnh) độ dài $k$ từ $x_i$ đến $x_j$.`,
            isCorrect: true,
          },
        ],
        thinkingSteps: [
          'Nhớ đúng 3 mệnh đề của §13.2 Tuần 7: (1) $M$ đối xứng, (2) $[M^2]_{i,i} = \\deg(x_i)$, (3) $[M^k]_{i,j}$ đếm số **cách đi (walk)** độ dài $k$ (được phép lặp lại đỉnh và lặp lại cạnh!).',
          'Do đề hỏi phát biểu **SAI**, chọn ngay phương án đánh đồng walk với đường đi đơn!',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **D** (phát biểu sai). Phép nhân ma trận $[M^k]_{i,j} = \sum_{r=1}^{n} [M^{k-1}]_{i,r}[M]_{r,j}$ đếm mọi dãy đỉnh liên tiếp độ dài $k$ (**cách đi / walk**), bao gồm cả các cách đi đi qua lại cùng một cạnh nhiều lần (ví dụ $x_1 \to x_2 \to x_1 \to x_2$ vẫn được tính vào $[M^3]_{1,2}$!). Các phát biểu **A, B, C** đều là mệnh đề đúng trong Tuần 7.`,
          },
        ],
        pitfalls: [
          String.raw`Lầm tưởng $[M^k]_{i,j}$ đếm đường đi đơn không lặp đỉnh — với $k \ge 3$ luôn tồn tại các cách đi quay lui cạnh cũ.`,
        ],
        relatedTopicId: 'MTH00050-w7-t2',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q3',
        number: 3,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Xét **Định lý Ore (1960)** cho đồ thị đơn vô hướng $G$ có $n \ge 3$ đỉnh: *"Nếu $\deg(u) + \deg(v) \ge n$ với mọi cặp đỉnh không kề nhau $\{u, v\}$ thì $G$ có chu trình Hamilton."* Kết luận nào sau đây là **ĐÚNG**?`,
        options: [
          {
            label: 'A',
            text: String.raw`Định lý Ore là điều kiện **cần và đủ**: nếu tồn tại cặp đỉnh không kề nhau có $\deg(u) + \deg(v) < n$ thì chắc chắn $G$ không có chu trình Hamilton.`,
            isCorrect: false,
          },
          {
            label: 'B',
            text: String.raw`Định lý Ore chỉ là điều kiện **đủ**: một đồ thị vi phạm điều kiện Ore vẫn có thể có chu trình Hamilton (ví dụ chu trình $C_6$).`,
            isCorrect: true,
          },
          {
            label: 'C',
            text: String.raw`Điều kiện $\deg(u) + \deg(v) \ge n$ chỉ cần kiểm tra cho các cặp đỉnh **kề nhau** trong $G$.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`Định lý Ore đảm bảo đồ thị $G$ luôn có chu trình Euler.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'So sánh Định lý Euler (cần và đủ: liên thông + mọi đỉnh bậc chẵn) với Định lý Ore (chỉ là điều kiện **đủ** cho chu trình Hamilton!).',
          'Kiểm tra phản ví dụ chuẩn: chu trình $C_6$ có $n = 6$, mọi đỉnh bậc $2$, nên mọi cặp không kề nhau có $\\deg(u) + \\deg(v) = 4 < 6$ (vi phạm Ore), nhưng bản thân $C_6$ chính là một chu trình Hamilton!',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **B**. Định lý Ore (1960) là điều kiện **đủ** cho sự tồn tại chu trình Hamilton, không phải điều kiện cần (phản ví dụ: mọi chu trình $C_n$ với $n \ge 5$ đều có $\deg(u) + \deg(v) = 4 < n$ nhưng vẫn là đồ thị Hamilton). Loại **A** (nhầm cần và đủ); loại **C** (Ore xét cặp **không kề nhau**); loại **D** (nhầm Hamilton với Euler).`,
          },
        ],
        pitfalls: [
          'Rất dễ kết luận sai "không thỏa Định lý Ore $\\implies$ không có chu trình Hamilton" khi gặp câu trắc nghiệm.',
        ],
        relatedTopicId: 'MTH00050-w7-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q4',
        number: 4,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Theo **Định lý 1** về 6 tính chất tương đương của cây (§14.1 Tuần 8), với một đồ thị đơn vô hướng $G = (V, E)$ có $n \ge 1$ đỉnh, điều kiện nào sau đây **KHÔNG đủ** để kết luận $G$ là một **cây**?`,
        options: [
          {
            label: 'A',
            text: String.raw`$G$ liên thông và có đúng $n - 1$ cạnh.`,
            isCorrect: false,
          },
          {
            label: 'B',
            text: String.raw`$G$ không chứa chu trình và có đúng $n - 1$ cạnh.`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`Giữa hai đỉnh phân biệt bất kỳ của $G$ có duy nhất một đường đi đơn.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`$G$ có đúng $n - 1$ cạnh (không có thêm giả thiết về liên thông hay chu trình).`,
            isCorrect: true,
          },
        ],
        thinkingSteps: [
          'Nhớ nguyên tắc "2 trong 3" của Định lý 1: một đồ thị là cây $\\iff$ thỏa bất kỳ **2 trong 3** tính chất {liên thông, không chu trình, $|E| = n - 1$}.',
          'Nếu chỉ có duy nhất $|E| = n - 1$ thì chưa đủ: ví dụ đồ thị 4 đỉnh gồm một tam giác $K_3$ (3 cạnh) cộng thêm 1 đỉnh cô lập có $n = 4, |E| = 3 = n - 1$ nhưng vừa không liên thông vừa có chu trình!',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **D**. Các điều kiện **A**, **B**, **C** đều nằm trong 6 khẳng định tương đương của Định lý 1 (Tuần 8). Riêng **D** chỉ cho $|E| = n - 1$ mà thiếu liên thông hoặc không chu trình (phản ví dụ: $K_3 \cup K_1$ có $4$ đỉnh, $3$ cạnh nhưng không phải cây).`,
          },
        ],
        pitfalls: [
          'Thấy $|E| = n - 1$ là vội kết luận ngay là cây mà quên kiểm tra thêm tính liên thông hoặc không chu trình.',
        ],
        relatedTopicId: 'MTH00050-w8-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q5',
        number: 5,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Cho một **cây $m$-phân đầy đủ** (mỗi đỉnh trong có đúng $m$ đỉnh con) gồm $n$ đỉnh, trong đó có $i$ đỉnh trong và $l$ lá. Cặp hệ thức nào sau đây luôn đúng?`,
        options: [
          {
            label: 'A',
            text: String.raw`$n = m \cdot i + 1$ và $l = (m - 1)i + 1$`,
            isCorrect: true,
          },
          {
            label: 'B',
            text: String.raw`$n = m \cdot l + 1$ và $i = (m - 1)l + 1$`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`$n = m \cdot i - 1$ và $l = m \cdot i + 1$`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`$n = i + l$ và $l = m \cdot i$`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Mỗi đỉnh trong sinh ra đúng $m$ đỉnh con; mọi đỉnh trên cây đều là con của đúng $1$ đỉnh trong trừ **gốc** $\\implies n = m \\cdot i + 1$.',
          'Thay $n = i + l$ vào $n = m \\cdot i + 1$ ta rút ngay ra $l = (m - 1)i + 1$. (Kiểm tra nhanh với cây nhị phân đầy đủ 1 gốc + 2 lá: $m=2, i=1 \\implies n = 3, l = 2$, đúng!)',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Chứng minh nhanh hệ thức cây m-phân đầy đủ',
            formula: String.raw`\begin{aligned}
n &= (\text{root}) + (\text{children of } i \text{ internal vertices}) = 1 + m \cdot i \\
l &= n - i = (m \cdot i + 1) - i = (m - 1)i + 1
\end{aligned}`,
          },
          {
            type: 'text',
            content:
              'Chọn **A**. Các phương án **B**, **C**, **D** đều sai khi thử ngay cây nhị phân đầy đủ nhỏ nhất ($m = 2, i = 1, l = 2, n = 3$).',
          },
        ],
        pitfalls: [
          'Quên cộng $+1$ cho đỉnh gốc hoặc đảo vai trò của $i$ (đỉnh trong) và $l$ (lá).',
        ],
        relatedTopicId: 'MTH00050-w8-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q6',
        number: 6,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Theo **Định lý 2** về cây bao trùm (§14.1 Tuần 8), một đồ thị đơn vô hướng $G$ có tồn tại **cây bao trùm (Spanning Tree)** khi và chỉ khi nào?`,
        options: [
          {
            label: 'A',
            text: String.raw`$G$ là đồ thị liên thông.`,
            isCorrect: true,
          },
          {
            label: 'B',
            text: String.raw`$G$ là đồ thị phẳng không chứa chu trình lẻ.`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`Mọi đỉnh của $G$ đều có bậc chẵn.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`$G$ có ít nhất một chu trình Hamilton.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Nhớ Định lý 2 (Tuần 8): *"Đồ thị đơn vô hướng $G$ có cây bao trùm $\\iff G$ liên thông."* Cách chứng minh trực tiếp: nếu còn chu trình thì xóa 1 cạnh thuộc chu trình (không làm mất liên thông), lặp cho đến khi hết chu trình.',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **A**. Nếu $G$ có cây bao trùm $T$ thì mọi cặp đỉnh có đường đi trong $T \subseteq G \implies G$ liên thông; ngược lại nếu $G$ liên thông, liên tục xóa cạnh nằm trên chu trình cho tới khi không còn chu trình nào ta thu được một cây bao trùm của $G$. Loại **B, C, D** vì không phải điều kiện cần và đủ.`,
          },
        ],
        pitfalls: [
          'Nhầm điều kiện tồn tại cây bao trùm (chỉ cần liên thông) với điều kiện chu trình Euler (**C**) hay Hamilton (**D**).',
        ],
        relatedTopicId: 'MTH00050-w8-t2',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q7',
        number: 7,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Trong **Thuật toán 2 (DFS)** và **Thuật toán 3 (BFS)** xây dựng cây bao trùm có gốc $T$ từ đồ thị liên thông $G$ (§14.2 Tuần 8), ở mỗi bước mở rộng bằng cách chọn cạnh $e = \{C, D\}$ với $C \in V(T)$ và $D \notin V(T)$, tiêu chí chọn đỉnh $C$ khác nhau như thế nào?`,
        options: [
          {
            label: 'A',
            text: String.raw`DFS chọn $C \in V(T)$ có **mức nhỏ nhất**; BFS chọn $C \in V(T)$ có **mức lớn nhất**.`,
            isCorrect: false,
          },
          {
            label: 'B',
            text: String.raw`DFS chọn $C \in V(T)$ có **mức lớn nhất** (đi sâu tối đa trước khi quay lui); BFS chọn $C \in V(T)$ có **mức nhỏ nhất** (loang đều từng tầng).`,
            isCorrect: true,
          },
          {
            label: 'C',
            text: String.raw`Cả DFS và BFS đều luôn tạo ra cùng một chiều cao cây bao trùm trên mọi đồ thị liên thông.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`DFS luôn chọn cạnh có bậc của $D$ lớn nhất, còn BFS chọn cạnh có bậc của $D$ nhỏ nhất.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Nhớ bản chất của tên thuật toán: **Depth-First Search (DFS)** ưu tiên đỉnh đang ở sâu nhất (**mức lớn nhất** trong $T$); **Breadth-First Search (BFS)** ưu tiên đỉnh gần gốc nhất (**mức nhỏ nhất** trong $T$).',
          'Kiểm chứng bằng ví dụ $C_5$ trong Tuần 8: $h_{\\text{DFS}} = 4 \\neq h_{\\text{BFS}} = 2 \\implies$ loại ngay **C**.',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **B**. Đúng theo Thuật toán 2 & Thuật toán 3 (Tuần 8, trang 4): DFS mở rộng từ đỉnh $C \in V(T)$ có **mức lớn nhất**, còn BFS mở rộng từ đỉnh $C \in V(T)$ có **mức nhỏ nhất**. Loại **A** (đảo ngược DFS/BFS), **C** (sai, trên $C_5$ có $h_{\text{DFS}} = 4 > h_{\text{BFS}} = 2$), và **D** (không dựa theo bậc đỉnh $D$).`,
          },
        ],
        pitfalls: [
          'Đọc nhầm mức lớn nhất/nhỏ nhất giữa DFS và BFS (lưu ý bản viết tay p.4 Tuần 8 có lỗi gõ chữ "chiều sâu" trước `(BFS)` nhưng nội dung thuật toán ghi rõ **mức nhỏ nhất**!).',
        ],
        relatedTopicId: 'MTH00050-w8-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q8',
        number: 8,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Cho mạng $N = (V, E, S, T, c)$ có nguồn $S$ và đích $T$. Một hàm $f: E \to \mathbb{R}$ là một **luồng hợp lệ** trên mạng $N$ khi và chỉ khi thỏa mãn hai điều kiện nào sau đây (Tuần 9)?`,
        options: [
          {
            label: 'A',
            text: String.raw`$0 \le f(e) \le c(e)\ \forall e \in E$, và $\sum_{e \in \mathrm{In}(v)} f(e) = \sum_{e \in \mathrm{Out}(v)} f(e)$ với mọi đỉnh $v \in V \setminus \{S, T\}$.`,
            isCorrect: true,
          },
          {
            label: 'B',
            text: String.raw`$0 \le f(e) \le c(e)\ \forall e \in E$, và $\sum_{e \in \mathrm{In}(v)} f(e) = \sum_{e \in \mathrm{Out}(v)} f(e)$ với **mọi** đỉnh $v \in V$ (kể cả $S$ và $T$).`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`$f(e) = c(e)$ trên mọi cung đi ra từ $S$, và $f(e) \ge 0$ trên mọi cung còn lại.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`$\sum_{e \in \mathrm{Out}(S)} f(e) = \sum_{e \in \mathrm{In}(T)} f(e)$ mà không cần ràng buộc $f(e) \le c(e)$.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Nhớ 2 điều kiện định nghĩa Luồng (Tuần 9 tr. 1–2): (1) Ràng buộc dung lượng $0 \\le f(e) \\le c(e)$; (2) Bảo toàn luồng tại mọi đỉnh **trung gian** $v \\notin \\{S, T\\}$.',
          'Tại $S$ chỉ phát luồng ra ($\\mathrm{In}(S) = \\emptyset$) và tại $T$ chỉ thu luồng vào ($\\mathrm{Out}(T) = \\emptyset$), nên nếu bắt bảo toàn ở cả $S, T$ thì chỉ có luồng tầm thường $f \\equiv 0$!',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **A**. Điều kiện bảo toàn luồng chỉ áp dụng cho các đỉnh trung gian $v \in V \setminus \{S, T\}$ (từ đó suy ra Mệnh đề $\sum_{e \in \mathrm{Out}(S)} f(e) = \sum_{e \in \mathrm{In}(T)} f(e) = \mathrm{val}(f)$). Loại **B** (gồm cả $S, T$ khiến $\mathrm{val}(f)$ luôn bằng $0$); loại **C** (không bắt buộc bão hòa mọi cung ra từ $S$); loại **D** (bỏ qua ràng buộc dung lượng).`,
          },
        ],
        pitfalls: [
          'Bẫy kinh điển ở đáp án **B**: quên loại trừ hai đỉnh nguồn $S$ và đích $T$ khỏi điều kiện bảo toàn luồng.',
        ],
        relatedTopicId: 'MTH00050-w9-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q9',
        number: 9,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Cho lát cắt $S$-$T$ là phân hoạch $P \mid \overline{P}$ của tập đỉnh $V$ với $S \in P$ và $T \in \overline{P}$. Theo **Định lý 1 (Luồng – Lát cắt)** và định nghĩa giá trị lát cắt (Tuần 9), phát biểu nào sau đây là **ĐÚNG**?`,
        options: [
          {
            label: 'A',
            text: String.raw`$\mathrm{val}(P \mid \overline{P})$ bằng tổng khả năng thông qua $c(e)$ của **tất cả các cạnh nối giữa $P$ và $\overline{P}$ theo cả hai chiều**.`,
            isCorrect: false,
          },
          {
            label: 'B',
            text: String.raw`Với mọi luồng $f$ và mọi lát cắt $S$-$T$ $P \mid \overline{P}$, luôn có $\mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P}) = \sum_{e \in E(P \mid \overline{P})} c(e)$ (chỉ tính cung đi **từ $P$ sang $\overline{P}$**).`,
            isCorrect: true,
          },
          {
            label: 'C',
            text: String.raw`Với mọi luồng $f$ và mọi lát cắt $S$-$T$ $P \mid \overline{P}$, luôn có $\mathrm{val}(f) \ge \mathrm{val}(P \mid \overline{P})$.`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`$\mathrm{val}(P \mid \overline{P})$ bằng tổng giá trị luồng $f(e)$ trên các cung từ $P$ sang $\overline{P}$.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Nhớ định nghĩa $E(P \\mid \\overline{P}) = \\{(u, v) \\in E : u \\in P,\\; v \\in \\overline{P}\\}$ — CHỈ tính chiều đi từ $P$ sang $\\overline{P}$ và cộng **khả năng thông qua $c(e)$**, không phải luồng $f(e)$.',
          'Theo Định lý 1: mọi luồng đều bị chặn trên bởi mọi lát cắt $S$-$T$: $\\mathrm{val}(f) \\le \\mathrm{val}(P \\mid \\overline{P})$.',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **B**. Giá trị lát cắt $\mathrm{val}(P \mid \overline{P})$ chỉ phụ thuộc vào khả năng thông qua $c(e)$ của các cung có hướng đi từ $P$ sang $\overline{P}$, và mọi luồng hợp lệ đều thỏa $\mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P})$. Loại **A** (cộng nhầm cung ngược từ $\overline{P}$ về $P$), **C** (ngược dấu bất đẳng thức), **D** (nhầm $c(e)$ với $f(e)$).`,
          },
        ],
        pitfalls: [
          'Cộng nhầm cung đi ngược từ $\\overline{P}$ về $P$ vào giá trị lát cắt — đây là bẫy mất điểm số 1 ở Tuần 9.',
        ],
        relatedTopicId: 'MTH00050-w9-t2',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q10',
        number: 10,
        section: 'Phần I — Trắc nghiệm 1 lựa chọn (Câu 1–10 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'mcq_single',
        points: 0.3,
        prompt: String.raw`Trong **Thuật toán Ford-Fulkerson** (Tuần 9) chạy trên mạng có khả năng thông qua nguyên dương $c(e) \in \mathbb{Z}^+$, khi xây dựng đồ thị thặng dư $G_f$ và tìm được đường tăng luồng $p$ từ $S$ đến $T$ với lượng tăng $\mathrm{val}(p)$, phát biểu nào sau đây là **ĐÚNG**?`,
        options: [
          {
            label: 'A',
            text: String.raw`Khi cập nhật luồng dọc theo đường $p$: **cộng** $\mathrm{val}(p)$ trên cung thuận, và **trừ** $\mathrm{val}(p)$ trên cung gốc tương ứng với cung ngược đi qua trong $G_f$.`,
            isCorrect: true,
          },
          {
            label: 'B',
            text: String.raw`Đồ thị thặng dư $G_f$ không bao giờ chứa cung ngược chiều với các cung của mạng gốc $N$.`,
            isCorrect: false,
          },
          {
            label: 'C',
            text: String.raw`Thuật toán chỉ dừng khi tất cả các cung đi ra khỏi nguồn $S$ đều bão hòa ($f(e) = c(e)$).`,
            isCorrect: false,
          },
          {
            label: 'D',
            text: String.raw`Độ phức tạp thời gian của Thuật toán Ford-Fulkerson trên mạng nguyên là $O(|V| + |E|)$.`,
            isCorrect: false,
          },
        ],
        thinkingSteps: [
          'Cung ngược $(v, u)$ trong $G_f$ có trọng số $f(u, v) > 0$ biểu diễn khả năng **rút bớt (hoàn trả)** luồng đang chảy trên cung gốc $(u, v)$ để chuyển hướng sang nhánh khác.',
          'Thuật toán dừng khi **không còn đường đi có hướng nào từ $S$ đến $T$ trong $G_f$** (không đòi hỏi bão hòa mọi cung ra từ $S$), và độ phức tạp trên mạng nguyên là $O(|E| \\cdot \\max_f \\mathrm{val}(f))$.',
        ],
        solutionSteps: [
          {
            type: 'text',
            content: String.raw`Chọn **A**. Quy tắc cập nhật của Ford-Fulkerson: trên cung thuận $(u, v) \in E$ đặt $f'(u, v) = f(u, v) + \mathrm{val}(p)$; trên cung ngược $(v, u)$ trong $G_f$ (ứng với cung gốc $(u, v) \in E$) đặt $f'(u, v) = f(u, v) - \mathrm{val}(p)$. Loại **B** (cung ngược là cốt lõi của $G_f$), **C** (min-cut có thể nằm ở giữa mạng nên cung ra từ $S$ chưa chắc bão hòa), và **D** (độ phức tạp là $O(|E| \cdot \max_f \mathrm{val}(f))$).`,
          },
        ],
        pitfalls: [
          'Cộng nhầm $\\mathrm{val}(p)$ thay vì **trừ** $\\mathrm{val}(p)$ khi đường tăng luồng đi qua cung ngược trong đồ thị thặng dư $G_f$.',
        ],
        relatedTopicId: 'MTH00050-w9-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },

      // ===================== PHẦN II: 10 CÂU TRẢ LỜI NGẮN (0.3đ x 10 = 3.0đ) =====================
      {
        id: 'mock-mth00050-1-q11',
        number: 11,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Cho đồ thị đơn vô hướng $G$ gồm $5$ đỉnh có ma trận kề $M(G)$ như sau:
$$M(G) = \begin{pmatrix} 0 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 & 0 \end{pmatrix}$$
Hỏi đồ thị $G$ có tất cả bao nhiêu **cạnh**?`,
        acceptedAnswers: ['6'],
        answerDisplay: '$6$',
        answerPlaceholder: 'Nhập số nguyên (vd: 6)',
        thinkingSteps: [
          String.raw`Với đồ thị đơn vô hướng, mỗi cạnh $\{x_i, x_j\}$ xuất hiện **đúng 2 lần** trong ma trận kề đối xứng $M(G)$ (tại ô $(i, j)$ và ô $(j, i)$).`,
          'Đếm tổng số chữ số `1` trong ma trận rồi chia $2$ (hoặc chỉ đếm các số `1` ở phần tam giác trên đường chéo chính).',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Đếm số cạnh từ ma trận kề đối xứng',
            formula: String.raw`\begin{aligned}
\sum_{i=1}^{5} \deg(x_i) &= 2 + 3 + 3 + 2 + 2 = 12 \\
|E| &= \frac{1}{2}\sum_{i=1}^{5} \deg(x_i) = \frac{12}{2} = 6
\end{aligned}`,
            condition: String.raw`Liệt kê đủ 6 cạnh từ phần tam giác trên: $\{1,2\}, \{1,3\}, \{2,3\}, \{2,4\}, \{3,5\}, \{4,5\}$.`,
          },
        ],
        pitfalls: [
          'Quên chia đôi tổng số chữ số `1` trong ma trận đối xứng của đồ thị **vô hướng** (nhầm ra `12` — chỉ không chia đôi khi là đồ thị **có hướng**!).',
        ],
        relatedTopicId: 'MTH00050-w7-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q12',
        number: 12,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Cho đồ thị đơn vô hướng $G$ gồm $4$ đỉnh $\{1, 2, 3, 4\}$ với tập cạnh $E = \{\{1,2\}, \{1,3\}, \{2,3\}, \{2,4\}, \{3,4\}\}$ và ma trận kề $M = M(G)$. Tính giá trị phần tử $[M^3]_{2,3}$ (tức số cách đi độ dài $3$ từ đỉnh $2$ đến đỉnh $3$).`,
        acceptedAnswers: ['5'],
        answerDisplay: '$5$',
        answerPlaceholder: 'Nhập số nguyên (vd: 5)',
        thinkingSteps: [
          'Cách 1 (Nhân ma trận): Viết $M$, tính hàng $2$ của $M^2$ (bằng tích hàng $2$ của $M$ với các cột của $M$), rồi nhân vô hướng hàng $2$ của $M^2$ với cột $3$ của $M$.',
          String.raw`Cách 2 (Đếm trực tiếp cách đi độ dài 3 từ $2$ đến $3$, kiểm tra chéo): liệt kê mọi dãy $2 \to u \to v \to 3$ (nhớ tính cả cách đi lặp cạnh như $2 \to 3 \to 2 \to 3$!).`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Tính hàng 2 của $M^2$ và phần tử $[M^3]_{2,3}$',
            formula: String.raw`\begin{aligned}
M &= \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{pmatrix} \\
\text{Row } 2 \text{ of } M^2 &= (1,0,1,1) \cdot M = (1,\; 3,\; 2,\; 1) \\
[M^3]_{2,3} &= (1,\; 3,\; 2,\; 1) \cdot \begin{pmatrix} 1 \\ 1 \\ 0 \\ 1 \end{pmatrix} = 1(1) + 3(1) + 2(0) + 1(1) = 5
\end{aligned}`,
            condition: String.raw`Kiểm tra bằng liệt kê đủ 5 cách đi độ dài 3 từ $2$ đến $3$: $(2,1,2,3)$, $(2,3,1,3)$, $(2,3,2,3)$, $(2,3,4,3)$, $(2,4,2,3)$.`,
          },
        ],
        pitfalls: [
          String.raw`Bỏ sót các cách đi lặp cạnh như $2 \to 1 \to 2 \to 3$ hay $2 \to 3 \to 2 \to 3$ khi đếm bằng tay (khiến kết quả sai nhỏ hơn $5$).`,
        ],
        relatedTopicId: 'MTH00050-w7-t2',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q13',
        number: 13,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Cho đồ thị đơn vô hướng $k$-chính quy (mọi đỉnh đều có cùng bậc $k$) gồm $n = 12$ đỉnh và không phải đồ thị đầy đủ $K_{12}$ (tức có ít nhất một cặp đỉnh không kề nhau). Tìm giá trị nguyên nhỏ nhất của $k$ sao cho đồ thị chắc chắn thỏa mãn điều kiện của **Định lý Ore (1960)** để có chu trình Hamilton.`,
        acceptedAnswers: ['6'],
        answerDisplay: '$6$',
        answerPlaceholder: 'Nhập số nguyên (vd: 6)',
        thinkingSteps: [
          String.raw`Điều kiện Định lý Ore (1960) với $n = 12$ yêu cầu mọi cặp đỉnh không kề nhau $\{u, v\}$ thỏa $\deg(u) + \deg(v) \ge 12$.`,
          String.raw`Vì đồ thị $k$-chính quy nên $\deg(u) + \deg(v) = k + k = 2k \ge 12 \iff k \ge 6$.`,
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Giải bất đẳng thức điều kiện Ore cho đồ thị k-chính quy',
            formula: String.raw`\deg(u) + \deg(v) = 2k \ge n = 12 \iff k \ge 6 \implies k_{\min} = 6`,
          },
        ],
        pitfalls: [
          'Nhầm điều kiện thành $k \\ge n = 12$ (thực tế là tổng bậc **hai đỉnh** $\\deg(u) + \\deg(v) \\ge n$, tương ứng $k \\ge n/2 = 6$).',
        ],
        relatedTopicId: 'MTH00050-w7-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q14',
        number: 14,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Một cây $T = (V, E)$ có đúng $n = 2027$ đỉnh. Hỏi cây $T$ có bao nhiêu **cạnh**?`,
        acceptedAnswers: ['2026'],
        answerDisplay: '$2026$',
        answerPlaceholder: 'Nhập số nguyên (vd: 2026)',
        thinkingSteps: [
          'Theo Định lý 1 (§14.1 Tuần 8), mọi cây có $n$ đỉnh đều có đúng $n - 1$ cạnh.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Áp dụng tính chất số cạnh của cây',
            formula: String.raw`|E| = n - 1 = 2027 - 1 = 2026`,
          },
        ],
        pitfalls: [
          'Nhầm giữa $n - 1$ và $n + 1$.',
        ],
        relatedTopicId: 'MTH00050-w8-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q15',
        number: 15,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Một **cây nhị phân đầy đủ** (mỗi đỉnh trong có đúng $2$ đỉnh con) có đúng $l = 15$ lá. Hỏi cây này có tổng cộng bao nhiêu **đỉnh** (kể cả gốc và các lá)?`,
        acceptedAnswers: ['29'],
        answerDisplay: '$29$',
        answerPlaceholder: 'Nhập số nguyên (vd: 29)',
        thinkingSteps: [
          'Áp dụng công thức cây $m$-phân đầy đủ với $m = 2$: $l = (2 - 1)i + 1 = i + 1 \\implies$ số đỉnh trong $i = l - 1 = 14$.',
          'Tổng số đỉnh: $n = i + l = 14 + 15 = 29$ (hay công thức nhanh $n = 2l - 1$).',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Tính số đỉnh trong và tổng số đỉnh của cây nhị phân đầy đủ',
            formula: String.raw`\begin{aligned}
l &= (m - 1)i + 1 \implies 15 = (2 - 1)i + 1 \implies i = 14 \\
n &= i + l = 14 + 15 = 29
\end{aligned}`,
          },
        ],
        pitfalls: [
          'Trả lời nhầm số đỉnh trong $i = 14$ thay vì **tổng số đỉnh** $n = 29$, hoặc nhân đôi mà quên trừ $1$ ($2 \\times 15 = 30$).',
        ],
        relatedTopicId: 'MTH00050-w8-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q16',
        number: 16,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Một đồ thị đơn vô hướng liên thông $G$ có $n = 11$ đỉnh và $|E| = 18$ cạnh. Muốn thu được một **cây bao trùm** của $G$, ta cần xóa đi đúng bao nhiêu **cạnh**?`,
        acceptedAnswers: ['8'],
        answerDisplay: '$8$',
        answerPlaceholder: 'Nhập số nguyên (vd: 8)',
        thinkingSteps: [
          'Mọi cây bao trùm của đồ thị $n = 11$ đỉnh đều giữ lại đúng $n - 1 = 10$ cạnh.',
          'Số cạnh phải loại bỏ bằng $|E| - (n - 1) = 18 - 10 = 8$.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Tính số cạnh cần loại bỏ để tạo cây bao trùm',
            formula: String.raw`|E| - (n - 1) = 18 - (11 - 1) = 18 - 10 = 8`,
          },
        ],
        pitfalls: [
          'Lấy nhầm $|E| - n = 18 - 11 = 7$ do quên số cạnh của cây bao trùm là $n - 1 = 10$.',
        ],
        relatedTopicId: 'MTH00050-w8-t2',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q17',
        number: 17,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Thực hiện **Thuật toán 3 (BFS)** xuất phát từ đỉnh $A$ trên đồ thị chu trình $C_8$ (gồm $8$ đỉnh nối vòng tròn $A - B - C - D - E - F - G - H - A$). Hỏi **chiều cao** của cây bao trùm BFS thu được bằng bao nhiêu?`,
        acceptedAnswers: ['4'],
        answerDisplay: '$4$',
        answerPlaceholder: 'Nhập số nguyên (vd: 4)',
        thinkingSteps: [
          String.raw`BFS loang đều hai nhánh đối xứng từ gốc $A$ (mức $0$): mức $1$ là $\{B, H\}$, mức $2$ là $\{C, G\}$, mức $3$ là $\{D, F\}$, và đỉnh đối diện $E$ nằm ở mức $4$.`,
          String.raw`Chiều cao cây có gốc là mức lớn nhất của các đỉnh trong cây: $h_{\text{BFS}} = 4$.`,
        ],
        solutionSteps: [
          {
            type: 'bullets',
            title: 'Phân tầng các đỉnh theo BFS từ gốc $A$ trên $C_8$',
            items: [
              '**Mức 0:** $A$ (gốc)',
              String.raw`**Mức 1:** $B, H$ (thêm $\{A, B\}, \{A, H\}$)`,
              String.raw`**Mức 2:** $C, G$ (thêm $\{B, C\}, \{H, G\}$)`,
              String.raw`**Mức 3:** $D, F$ (thêm $\{C, D\}, \{G, F\}$)`,
              String.raw`**Mức 4:** $E$ (thêm $\{D, E\}$ hoặc $\{F, E\}$) $\implies h_{\text{BFS}} = 4$.`,
            ],
          },
        ],
        pitfalls: [
          'Nhầm chiều cao BFS ($4$) với chiều cao DFS ($n - 1 = 7$) trên đồ thị chu trình $C_8$, hoặc đếm nhầm số mức (5 mức `0..4`) thay vì chiều cao (`4`).',
        ],
        relatedTopicId: 'MTH00050-w8-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q18',
        number: 18,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Trên một mạng $N = (V, E, S, T, c)$, xét một đỉnh trung gian $v \notin \{S, T\}$ có $2$ cung đi vào mang luồng $f(e_1) = 7$, $f(e_2) = 5$ và $3$ cung đi ra mang luồng $f(e_3) = 4$, $f(e_4) = 3$, $f(e_5) = x$. Để $f$ thỏa mãn điều kiện **bảo toàn luồng** tại $v$, giá trị $x$ phải bằng bao nhiêu?`,
        acceptedAnswers: ['5'],
        answerDisplay: '$5$',
        answerPlaceholder: 'Nhập số nguyên (vd: 5)',
        thinkingSteps: [
          'Tại đỉnh trung gian $v \\notin \\{S, T\\}$: tổng luồng đi vào bằng tổng luồng đi ra.',
          'Giải $7 + 5 = 4 + 3 + x \\implies x = 12 - 7 = 5$.',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Áp dụng phương trình bảo toàn luồng tại đỉnh trung gian v',
            formula: String.raw`\sum_{e \in \mathrm{In}(v)} f(e) = \sum_{e \in \mathrm{Out}(v)} f(e) \iff 7 + 5 = 4 + 3 + x \iff 12 = 7 + x \implies x = 5`,
          },
        ],
        pitfalls: [
          'Cộng nhầm một cung đi ra sang vế cung đi vào.',
        ],
        relatedTopicId: 'MTH00050-w9-t1',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q19',
        number: 19,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Cho mạng gồm $5$ đỉnh $\{S, A, B, C, T\}$ với $8$ cung có hướng và khả năng thông qua: $(S, A): 8$, $(S, B): 6$, $(A, B): 3$, $(A, C): 5$, $(B, C): 4$, $(B, T): 7$, $(C, T): 9$, và $(C, A): 2$. Tính **giá trị lát cắt $S$-$T$** $\mathrm{val}(P \mid \overline{P})$ ứng với $P = \{S, A, B\}$ (tức $\overline{P} = \{C, T\}$).`,
        acceptedAnswers: ['16'],
        answerDisplay: '$16$',
        answerPlaceholder: 'Nhập số nguyên (vd: 16)',
        thinkingSteps: [
          'Lọc các cung thuộc $E(P \\mid \\overline{P})$: đỉnh đầu nằm trong $P = \\{S, A, B\\}$ và đỉnh cuối nằm trong $\\overline{P} = \\{C, T\\}$.',
          'Kiểm tra từng cung: $(A, C): 5$, $(B, C): 4$, $(B, T): 7$ thỏa mãn. Bỏ qua cung nội bộ $(S,A), (S,B), (A,B), (C,T)$ và đặc biệt **bỏ qua cung ngược $(C, A): 2$** vì đi từ $\\overline{P}$ về $P$!',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Liệt kê $E(P \\mid \\overline{P})$ và tính $\\mathrm{val}(P \\mid \\overline{P})$',
            formula: String.raw`\begin{aligned}
E(P \mid \overline{P}) &= \{(A, C),\; (B, C),\; (B, T)\} \\
\mathrm{val}(P \mid \overline{P}) &= c(A, C) + c(B, C) + c(B, T) = 5 + 4 + 7 = 16
\end{aligned}`,
            condition: String.raw`Cung ngược $(C, A)$ có đầu $C \in \overline{P}$ và cuối $A \in P$ nên **KHÔNG** thuộc $E(P \mid \overline{P})$ (không cộng $2$!).`,
          },
        ],
        pitfalls: [
          'Cộng nhầm cung ngược $(C, A) = 2$ dẫn đến kết quả sai `18`!',
        ],
        relatedTopicId: 'MTH00050-w9-t2',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q20',
        number: 20,
        section: 'Phần II — Trả lời ngắn (Câu 11–20 · 0.3 điểm/câu = 3.0 điểm)',
        kind: 'short_answer',
        points: 0.3,
        prompt: String.raw`Trên một mạng $N$, cung có hướng $(u, v)$ có khả năng thông qua $c(u, v) = 12$ và hiện đang mang luồng $f(u, v) = 7$. Trong **đồ thị thặng dư $G_f$** (§3.1 Tuần 9), trọng số (dung lượng thặng dư) của **cung ngược $(v, u)$** bằng bao nhiêu?`,
        acceptedAnswers: ['7'],
        answerDisplay: '$7$',
        answerPlaceholder: 'Nhập số nguyên (vd: 7)',
        thinkingSteps: [
          'Nhớ đúng 2 quy tắc dựng cung trong $G_f$ từ cung gốc $(u, v)$ có $c(u,v) = 12, f(u,v) = 7$:',
          '- **Cung thuận $(u, v)$** có trọng số $c(u, v) - f(u, v) = 12 - 7 = 5$ (lượng còn tăng thêm được).',
          '- **Cung ngược $(v, u)$** có trọng số đúng bằng $f(u, v) = 7$ (lượng luồng hiện có có thể rút bớt lại).',
        ],
        solutionSteps: [
          {
            type: 'formula',
            title: 'Trọng số cung thuận và cung ngược trong đồ thị thặng dư $G_f$',
            formula: String.raw`c_f(u, v) = c(u, v) - f(u, v) = 12 - 7 = 5, \qquad c_f(v, u) = f(u, v) = 7`,
          },
        ],
        pitfalls: [
          'Nhầm trọng số cung ngược $(v, u)$ với trọng số cung thuận $(u, v)$ là $12 - 7 = 5$.',
        ],
        relatedTopicId: 'MTH00050-w9-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },

      // ===================== PHẦN III: 2 BÀI TỰ LUẬN (2.0đ x 2 = 4.0đ) =====================
      {
        id: 'mock-mth00050-1-q21',
        number: 21,
        section: 'Phần III — Tự luận (Bài 21–22 · 2.0 điểm/bài = 4.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Cho đồ thị đơn vô hướng liên thông $G = (V, E)$ gồm $7$ đỉnh $V = \{1, 2, 3, 4, 5, 6, 7\}$ và $10$ cạnh $E = \{\{1,2\}, \{1,3\}, \{2,4\}, \{2,5\}, \{3,5\}, \{3,6\}, \{4,5\}, \{4,7\}, \{5,7\}, \{6,7\}\}$ như hình dưới đây:
a) *(0.5 điểm)* Xác định số cạnh của mọi cây bao trùm của $G$ và số cạnh cần loại bỏ khỏi $G$ để thu được một cây bao trùm.
b) *(1.0 điểm)* Thực hiện **Thuật toán 2 (DFS)** xuất phát từ gốc $1$ (khi có nhiều đỉnh cùng mức lớn nhất hoặc nhiều đỉnh kề chưa thăm, ưu tiên chọn đỉnh có chỉ số nhỏ hơn). Ghi rõ thứ tự thêm từng cạnh vào cây bao trùm $T_{\text{DFS}}$ và xác định chiều cao $h_{\text{DFS}}$.
c) *(0.5 điểm)* Thực hiện **Thuật toán 3 (BFS)** xuất phát từ gốc $1$ (ưu tiên chỉ số nhỏ hơn khi đồng mức nhỏ nhất). Ghi rõ thứ tự thêm cạnh vào $T_{\text{BFS}}$, xác định chiều cao $h_{\text{BFS}}$ và so sánh với $h_{\text{DFS}}$.`,
        promptDiagram: `flowchart LR
    1(("1")) --- 2(("2"))
    1 --- 3(("3"))
    2 --- 4(("4"))
    2 --- 5(("5"))
    3 --- 5
    3 --- 6(("6"))
    4 --- 5
    4 --- 7(("7"))
    5 --- 7
    6 --- 7`,
        rubricSteps: [
          {
            id: 'mock-mth00050-1-q21-r1',
            label: String.raw`Câu (a): Nêu đúng mọi cây bao trùm có $n - 1 = 6$ cạnh và cần loại bỏ $|E| - (n - 1) = 10 - 6 = 4$ cạnh`,
            points: 0.5,
          },
          {
            id: 'mock-mth00050-1-q21-r2',
            label: String.raw`Câu (b) — Truy vết DFS: Trình bày đúng 3 bước đầu $(1,2) \to (2,4) \to (4,5)$ theo quy tắc chọn đỉnh có **mức lớn nhất**`,
            points: 0.5,
          },
          {
            id: 'mock-mth00050-1-q21-r3',
            label: String.raw`Câu (b) — Hoàn tất DFS: Nối đúng tiếp $(5,3) \to (3,6) \to (6,7)$ (6 cạnh) và kết luận chiều cao $h_{\text{DFS}} = 6$`,
            points: 0.5,
          },
          {
            id: 'mock-mth00050-1-q21-r4',
            label: String.raw`Câu (c) — Truy vết BFS: Liệt kê đúng 6 cạnh $(1,2), (1,3), (2,4), (2,5), (3,6), (4,7)$, kết luận $h_{\text{BFS}} = 3 < h_{\text{DFS}} = 6$`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          'Câu (a): $G$ liên thông có $n = 7, |E| = 10 \\implies$ mọi cây bao trùm có $6$ cạnh, cần loại $4$ cạnh.',
          'Câu (b) — **DFS (Thuật toán 2)**: Luôn mở rộng từ đỉnh $C \\in V(T)$ có **mức lớn nhất** hiện tại (nhớ khi ở đỉnh $5$ mức $3$, các đỉnh kề chưa thăm của $5$ là $3$ và $7$, ưu tiên chỉ số nhỏ hơn $\\implies$ chọn $(5, 3)$, KHÔNG chọn $(5, 7)$!).',
          'Câu (c) — **BFS (Thuật toán 3)**: Luôn mở rộng hết các đỉnh ở mức $0$ (`1`), rồi mới xét mức $1$ (`2`, rồi `3`), rồi mức $2$ (`4`, `5`, `6`), ưu tiên chỉ số nhỏ hơn.',
        ],
        solutionSteps: [
          {
            type: 'text',
            title: '1. Câu (a) — Số cạnh cây bao trùm và số cạnh cần loại bỏ',
            content: String.raw`Đồ thị $G$ liên thông có $n = |V| = 7$ đỉnh và $|E| = 10$ cạnh. Theo Định lý 1 và Định lý 2 (§14.1 Tuần 8), mọi cây bao trùm của $G$ đều có đúng $n - 1 = 7 - 1 = \mathbf{6}$ cạnh; do đó cần loại bỏ đúng $10 - 6 = \mathbf{4}$ cạnh.`,
          },
          {
            type: 'table',
            title: '2. Câu (b) — Bảng truy vết Thuật toán 2 (DFS từ gốc 1)',
            headers: ['Bước', 'Đỉnh $C \\in V(T)$ mức lớn nhất', 'Kề chưa thăm của $C$', 'Cạnh thêm vào $T_{\\text{DFS}}$', 'Mức đỉnh mới'],
            rows: [
              ['1', '$1$ (mức `0`)', '`2, 3`', '$\\{1, 2\\}$', '$\\mathrm{level}(2) = 1$'],
              ['2', '$2$ (mức `1`)', '`4, 5`', '$\\{2, 4\\}$', '$\\mathrm{level}(4) = 2$'],
              ['3', '$4$ (mức `2`)', '`5, 7`', '$\\{4, 5\\}$', '$\\mathrm{level}(5) = 3$'],
              ['4', '$5$ (mức `3`)', '`3, 7`', '$\\{5, 3\\}$', '$\\mathrm{level}(3) = 4$'],
              ['5', '$3$ (mức `4`)', '`6`', '$\\{3, 6\\}$', '$\\mathrm{level}(6) = 5$'],
              ['6', '$6$ (mức `5`)', '`7`', '$\\{6, 7\\}$', '$\\mathrm{level}(7) = 6$'],
            ],
            content: String.raw`Cây bao trùm $T_{\text{DFS}}$ là đường đi đơn $1 - 2 - 4 - 5 - 3 - 6 - 7$ có $6$ cạnh và chiều cao $h_{\text{DFS}} = \mathbf{6}$.`,
          },
          {
            type: 'table',
            title: '3. Câu (c) — Bảng truy vết Thuật toán 3 (BFS từ gốc 1)',
            headers: ['Bước', 'Đỉnh $C \\in V(T)$ mức nhỏ nhất còn kề ngoài $T$', 'Cạnh thêm vào $T_{\\text{BFS}}$', 'Mức đỉnh mới'],
            rows: [
              ['1', '$1$ (mức `0`)', '$\\{1, 2\\}$', '$\\mathrm{level}(2) = 1$'],
              ['2', '$1$ (mức `0`)', '$\\{1, 3\\}$', '$\\mathrm{level}(3) = 1$'],
              ['3', '$2$ (mức `1`)', '$\\{2, 4\\}$', '$\\mathrm{level}(4) = 2$'],
              ['4', '$2$ (mức `1`)', '$\\{2, 5\\}$', '$\\mathrm{level}(5) = 2$'],
              ['5', '$3$ (mức `1`)', '$\\{3, 6\\}$', '$\\mathrm{level}(6) = 2$'],
              ['6', '$4$ (mức `2`)', '$\\{4, 7\\}$', '$\\mathrm{level}(7) = 3$'],
            ],
            content: String.raw`Cây bao trùm $T_{\text{BFS}}$ gồm 6 cạnh $\{\{1,2\}, \{1,3\}, \{2,4\}, \{2,5\}, \{3,6\}, \{4,7\}\}$ có chiều cao $h_{\text{BFS}} = \mathbf{3}$. Nhận xét: $h_{\text{BFS}} = 3 < h_{\text{DFS}} = 6$ vì BFS luôn tạo cây bao trùm bảo toàn khoảng cách ngắn nhất từ gốc $1$ đến mọi đỉnh (cây nông và tỏa rộng hơn DFS).`,
          },
        ],
        pitfalls: [
          String.raw`Ở bước 4 của DFS (khi đang ở đỉnh $5$ mức $3$), quên cạnh $\{3, 5\}$ nên đi nhầm sang $\{5, 7\}$ thay vì ưu tiên chỉ số nhỏ hơn là đỉnh $3$.`,
          'Ở bước 6 của BFS, lấy đỉnh $7$ từ đỉnh $5$ hoặc $6$ thay vì ưu tiên đỉnh có chỉ số nhỏ hơn trong nhóm cùng mức $2$ là đỉnh $4$.',
        ],
        relatedTopicId: 'MTH00050-w8-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
      {
        id: 'mock-mth00050-1-q22',
        number: 22,
        section: 'Phần III — Tự luận (Bài 21–22 · 2.0 điểm/bài = 4.0 điểm)',
        kind: 'written',
        points: 2.0,
        prompt: String.raw`Cho mạng $N = (V, E, S, T, c)$ gồm $6$ đỉnh $V = \{S, A, B, C, D, T\}$ và $9$ cung có hướng kèm khả năng thông qua như sơ đồ dưới đây: $(S, A): 10$, $(S, B): 5$, $(A, B): 4$, $(A, C): 5$, $(B, D): 7$, $(C, B): 2$, $(C, T): 9$, $(D, C): 4$, $(D, T): 8$.
a) *(1.0 điểm)* Áp dụng **Thuật toán Ford-Fulkerson** (bắt đầu từ luồng không $f_0 \equiv 0$), trình bày từng bước tìm đường tăng luồng $p_k$ trên đồ thị thặng dư, lượng tăng $\mathrm{val}(p_k)$ và giá trị luồng sau mỗi bước cho đến khi dừng tại luồng $f^*$.
b) *(0.5 điểm)* Từ đồ thị thặng dư cuối cùng $G_{f^*}$, xác định tập đỉnh $P$ đạt tới được từ $S$, chỉ ra lát cắt $S$-$T$ tương ứng $P \mid \overline{P}$ và liệt kê tập cung $E(P \mid \overline{P})$.
c) *(0.5 điểm)* Tính $\mathrm{val}(P \mid \overline{P})$ và vận dụng **Hệ quả Định lý Luồng – Lát cắt** (Tuần 9) để chứng minh $f^*$ là luồng cực đại và $P \mid \overline{P}$ là lát cắt $S$-$T$ nhỏ nhất.`,
        promptDiagram: `flowchart LR
    S(("S")) -->|"10"| A(("A"))
    S -->|"5"| B(("B"))
    A -->|"4"| B
    A -->|"5"| C(("C"))
    B -->|"7"| D(("D"))
    C -->|"2"| B
    C -->|"9"| T(("T"))
    D -->|"4"| C
    D -->|"8"| T`,
        rubricSteps: [
          {
            id: 'mock-mth00050-1-q22-r1',
            label: String.raw`Câu (a) — Bước 1 & 2: Tìm đúng 2 đường tăng luồng đầu (vd $S \to A \to C \to T$ tăng $5$; $S \to B \to D \to T$ tăng $5$) đạt $\mathrm{val}(f_2) = 10$`,
            points: 0.5,
          },
          {
            id: 'mock-mth00050-1-q22-r2',
            label: String.raw`Câu (a) — Bước 3 & Kết luận dừng: Tìm đúng đường tăng $S \to A \to B \to D \to T$ tăng $2$, đạt $\mathrm{val}(f^*) = 12$ và chỉ rõ hết đường $S \to T$ trong $G_{f^*}$`,
            points: 0.5,
          },
          {
            id: 'mock-mth00050-1-q22-r3',
            label: String.raw`Câu (b): Xác định đúng $P = \{S, A, B\}$, $\overline{P} = \{C, D, T\}$ từ $G_{f^*}$ và liệt kê đúng $E(P \mid \overline{P}) = \{(A, C), (B, D)\}$ (không tính cung ngược $(C, B)$)`,
            points: 0.5,
          },
          {
            id: 'mock-mth00050-1-q22-r4',
            label: String.raw`Câu (c): Tính đúng $\mathrm{val}(P \mid \overline{P}) = 5 + 7 = 12 = \mathrm{val}(f^*)$ và trích dẫn chính xác Hệ quả Định lý Luồng – Lát cắt để chứng nhận tối ưu`,
            points: 0.5,
          },
        ],
        thinkingSteps: [
          'Khởi tạo $f_0(e) = 0$ trên toàn bộ $9$ cung. Ở mỗi bước, chọn 1 đường đi có hướng từ $S$ đến $T$ trong $G_f$, lấy nút thắt cổ chai $\\mathrm{val}(p) = \\min_{e \\in p} c_f(e)$ và cập nhật luồng.',
          'Khi không còn đường đi từ $S$ đến $T$ trong $G_{f^*}$, gom toàn bộ đỉnh đi tới được từ $S$ theo các cung có trọng số dương của $G_{f^*}$ thành tập $P$ — đừng quên kiểm tra các cung chưa bão hòa như $(S, A)$ còn dư $3$ và $(A, B)$ còn dư $2$!',
          'Tính $\\mathrm{val}(P \\mid \\overline{P})$ chỉ trên các cung đi **từ $P$ sang $\\overline{P}$** (cẩn thận bẫy cung ngược $(C, B): 2$!), rồi đối chiếu dấu bằng $\\mathrm{val}(f^*) = \\mathrm{val}(P \\mid \\overline{P})$ theo Hệ quả Tuần 9.',
        ],
        solutionSteps: [
          {
            type: 'table',
            title: '1. Câu (a) — Truy vết từng bước Thuật toán Ford-Fulkerson',
            headers: ['Bước', 'Đường tăng luồng $p_k$ trong $G_{f_{k-1}}$', 'Lượng tăng $\\mathrm{val}(p_k)$', 'Giá trị luồng $\\mathrm{val}(f_k)$'],
            rows: [
              ['Khởi tạo', '$f_0 \\equiv 0$ trên mọi cung', '—', '$0$'],
              ['Bước 1', '$p_1: S \\to A \\to C \\to T$', '$\\min(10, 5, 9) = 5$', '$5$'],
              ['Bước 2', '$p_2: S \\to B \\to D \\to T$', '$\\min(5, 7, 8) = 5$', '$10$'],
              ['Bước 3', '$p_3: S \\to A \\to B \\to D \\to T$', String.raw`$\min(10-5,\; 4,\; 7-5,\; 8-5) = \min(5, 4, 2, 3) = 2$`, '$12$'],
            ],
            content: String.raw`Giá trị luồng $f^* = f_3$ trên từng cung: $f^*(S,A)=7/10$, $f^*(S,B)=5/5$, $f^*(A,B)=2/4$, $f^*(A,C)=5/5$, $f^*(B,D)=7/7$, $f^*(C,B)=0/2$, $f^*(C,T)=5/9$, $f^*(D,C)=0/4$, $f^*(D,T)=7/8$. Tổng luồng ra từ $S$: $7 + 5 = 12$; tổng luồng vào $T$: $5 + 7 = 12$.`,
          },
          {
            type: 'bullets',
            title: '2. Câu (b) — Tập đỉnh đạt tới được $P$ trong $G_{f^*}$ và Lát cắt $S$-$T$',
            items: [
              String.raw`Xuất phát từ $S$ trong $G_{f^*}$: cung thuận $(S, A)$ còn dung lượng thặng dư $10 - 7 = 3 > 0 \implies A \in P$ (còn $(S, B)$ đã bão hòa $5/5$).`,
              String.raw`Từ $A$: cung thuận $(A, B)$ còn dung lượng thặng dư $4 - 2 = 2 > 0 \implies B \in P$ (còn $(A, C)$ đã bão hòa $5/5$).`,
              String.raw`Từ $B$: cung thuận $(B, D)$ đã bão hòa $7/7$; các cung ngược từ $B$ chỉ quay về $S$ ($5$) và $A$ ($2$) vốn đã thuộc $P$. Không thể đi sang $C, D, T$.`,
              String.raw`Vậy $P = \{S, A, B\}$ và $\overline{P} = \{C, D, T\}$. Tập cung đi từ $P$ sang $\overline{P}$ là: $E(P \mid \overline{P}) = \{(A, C),\; (B, D)\}$ (chú ý cung $(C, B)$ đi ngược từ $\overline{P}$ về $P$ nên **không** thuộc $E(P \mid \overline{P})$).`,
            ],
          },
          {
            type: 'formula',
            title: '3. Câu (c) — Chứng nhận tối ưu bằng Hệ quả Định lý Luồng – Lát cắt',
            formula: String.raw`\mathrm{val}(P \mid \overline{P}) = c(A, C) + c(B, D) = 5 + 7 = 12 = \mathrm{val}(f^*)`,
            condition: String.raw`Theo Định lý 1, mọi luồng $f$ và mọi lát cắt $S$-$T$ $Q \mid \overline{Q}$ đều thỏa $\mathrm{val}(f) \le \mathrm{val}(P \mid \overline{P}) = 12 = \mathrm{val}(f^*) \le \mathrm{val}(Q \mid \overline{Q})$. Do đó theo **Hệ quả (Tuần 9 tr. 5)**, $f^*$ là **luồng cực đại** (giá trị $12$) và $P \mid \overline{P} = \{S, A, B\} \mid \{C, D, T\}$ là **lát cắt $S$-$T$ nhỏ nhất**.`,
          },
        ],
        pitfalls: [
          String.raw`Quên kiểm tra cung chưa bão hòa $(A, B)$ còn dư $2$ nên bỏ sót đỉnh $B$ khỏi tập $P$ (tạo ra lát cắt sai $\{S, A\} \mid \{B, C, D, T\}$ có giá trị $5 + 4 + 5 = 14 \neq 12$!).`,
          String.raw`Cộng nhầm cung ngược $(C, B): 2$ vào $\mathrm{val}(P \mid \overline{P})$ làm lệch dấu bằng thành $14 \neq 12$.`,
        ],
        relatedTopicId: 'MTH00050-w9-t3',
        sourceTag: 'Đề Demo · Bám sát tài liệu Tuần 7–9 MTH00050',
      },
    ],
  },
];
