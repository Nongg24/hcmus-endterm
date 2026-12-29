import type { Chapter } from '../../types/exam';

export const mth00050Week8Chapters: Chapter[] = [
  {
    id: 'MTH00050-w8',
    number: 8,
    title: 'Tuần 8: §14. Cây, Cây bao trùm & Thuật toán duyệt (DFS, BFS)',
    topics: [
      // =========================================================================
      // TOPIC 1: 14.1a. Định nghĩa Cây, Định lý 1 & Thuật ngữ Cây có gốc
      // =========================================================================
      {
        id: 'MTH00050-w8-t1',
        title: '14.1a. Định nghĩa Cây, Định lý 1 (6 tính chất tương đương) & Thuật ngữ Cây có gốc',
        summary:
          'Toàn bộ nền tảng mục 14.1 (Tuần 8 — Trang 1–3): định nghĩa cây, 6 khẳng định tương đương của Định lý 1 và phép chứng minh đầy đủ, hệ thống thuật ngữ trên cây có gốc (mức, chiều cao, cha–con, anh em, lá, đỉnh trước–sau, đỉnh trong, cây cân bằng, cây m-phân, cây đầy đủ) cùng các ví dụ T1, T2 và bài toán đếm đỉnh cây nhị phân đầy đủ.',
        keywords: [
          'cây',
          'tree',
          'định lý 1',
          'không có chu trình',
          'liên thông',
          'đường đi duy nhất',
          'cây có gốc',
          'khoảng cách',
          'mức',
          'chiều cao',
          'đỉnh cha',
          'đỉnh con',
          'anh em',
          'lá',
          'đỉnh trước',
          'đỉnh sau',
          'đỉnh trong',
          'cây cân bằng',
          'cây m-phân',
          'cây nhị phân đầy đủ',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Định nghĩa Cây (§14.1 — Trang 1)',
            items: [
              String.raw`**Định nghĩa:** **Cây** là một đồ thị **vô hướng**, **liên thông** và **không có chu trình**.`,
              String.raw`**Ký hiệu:** $T = (V, E)$, trong đó $V$ là tập đỉnh và $E$ là tập cạnh.`,
              String.raw`**Ví dụ nhận diện (Trang 1):** Đồ thị vô hướng $5$ đỉnh, $4$ cạnh không có chu trình là một **cây**; ngược lại, đồ thị chu trình $5$ đỉnh $C_5$ ($5$ đỉnh, $5$ cạnh khép kín) **không phải cây** vì chứa chu trình.`,
            ],
          },
          {
            type: 'diagram',
            title: 'Ví dụ minh họa (Trang 1): Phân biệt Cây (5 đỉnh, 4 cạnh) và Không phải cây (C5)',
            mermaid: String.raw`flowchart LR
  subgraph G1["Cây (liên thông, không chu trình)"]
    direction TB
    u1(("1")) --- u2(("2"))
    u1 --- u3(("3"))
    u2 --- u4(("4"))
    u2 --- u5(("5"))
  end
  subgraph G2["Không phải cây (có chu trình C5)"]
    direction TB
    v1(("1")) --- v2(("2"))
    v2 --- v3(("3"))
    v3 --- v4(("4"))
    v4 --- v5(("5"))
    v5 --- v1
  end`,
          },
          {
            type: 'bullets',
            title: String.raw`2. Định lý 1 — 6 khẳng định tương đương đặc trưng cho Cây (Trang 1)`,
            content: String.raw`Xét đồ thị vô hướng $T = (V, E)$ với $|V| = n$. Khi đó, **6 khẳng định sau tương đương nhau**:`,
            items: [
              String.raw`**i)** $T$ là một **cây** (tức $T$ liên thông và không có chu trình).`,
              String.raw`**ii)** $T$ **không có chu trình** và có $n - 1$ cạnh.`,
              String.raw`**iii)** $T$ **liên thông** và nếu **bỏ đi một cạnh bất kỳ** sẽ làm mất đi tính liên thông.`,
              String.raw`**iv)** Giữa $2$ đỉnh bất kỳ của $T$, tồn tại một **đường đi duy nhất**.`,
              String.raw`**v)** $T$ **không có chu trình** và nếu **thêm một cạnh bất kỳ** nối hai đỉnh của $T$ sẽ tạo ra chu trình.`,
              String.raw`**vi)** $T$ **liên thông** và có $n - 1$ cạnh.`,
            ],
          },
          {
            type: 'formula',
            title: 'Tóm tắt công thức cốt lõi rút ra từ Định lý 1',
            formula: String.raw`T = (V, E) \text{ is a tree with } |V| = n \iff |E| = n - 1 \text{ and } T \text{ is connected (or acyclic)}`,
            condition: String.raw`Áp dụng cho đồ thị vô hướng hữu hạn $T = (V, E)$ với $n = |V| \ge 1$. Chỉ cần có **2 trong 3** tính chất: (1) liên thông, (2) không có chu trình, (3) $|E| = n - 1$, tính chất thứ 3 tự động được suy ra.`,
          },
          {
            type: 'table',
            title: '3. Hệ thống thuật ngữ trên Cây và Cây có gốc T = (V, E) với gốc R (Trang 1–2)',
            headers: ['Thuật ngữ', 'Định nghĩa chính xác theo bài giảng'],
            rows: [
              [
                '**Cây có gốc**',
                'Là một cây trong đó $1$ đỉnh được chọn làm **gốc** (ký hiệu $R$).',
              ],
              [
                '**Khoảng cách giữa $A$ và $B$**',
                String.raw`Từ tính chất **(iv)** của Định lý 1, độ dài của đường đi duy nhất giữa $2$ đỉnh $A, B$ được gọi là **khoảng cách** giữa $A$ và $B$.`,
              ],
              [
                '**Mức của một đỉnh**',
                String.raw`Khoảng cách từ gốc $R$ đến đỉnh đó (gốc $R$ có mức $0$).`,
              ],
              [
                '**Chiều cao của cây**',
                'Mức lớn nhất trong tất cả các đỉnh của cây (thường ký hiệu $h$).',
              ],
              [
                '**Đỉnh cha & Đỉnh con**',
                String.raw`Nếu $A$ kề $B$ và mức của $B$ bằng mức của $A$ cộng $1$ thì $A$ là **đỉnh cha**, $B$ là **đỉnh con**.`,
              ],
              [
                '**Anh em**',
                'Hai đỉnh có cùng một đỉnh cha.',
              ],
              [
                '**Lá**',
                String.raw`Trên cây có gốc: những đỉnh **không có con**. *(Lưu ý trong bài giảng: Với đồ thị thông thường / cây không có gốc, đỉnh **bậc $1$** gọi là lá.)*`,
              ],
              [
                '**Đỉnh trước & Đỉnh sau**',
                String.raw`Nếu tồn tại một đường đi **tăng mức** từ $A$ đến $B$ thì $A$ là **đỉnh trước** (tổ tiên), $B$ là **đỉnh sau** (hậu duệ).`,
              ],
              [
                '**Đỉnh trong**',
                'Những đỉnh **không phải lá** (tức có ít nhất $1$ đỉnh con trên cây có gốc).',
              ],
              [
                '**Cây cân bằng**',
                String.raw`Một cây có chiều cao $h$ được gọi là **cân bằng** nếu **mọi lá** đều ở mức $h$ hoặc $h - 1$.`,
              ],
              [
                String.raw`**Cây $m$-phân**`,
                String.raw`Nếu số con tối đa của một đỉnh trong của $T$ là $m$ thì $T$ được gọi là **cây $m$-phân** ($m = 2$: **nhị phân**; $m = 3$: **tam phân**).`,
              ],
              [
                '**Cây đầy đủ**',
                String.raw`Nếu số con của **tất cả mọi đỉnh trong** bằng nhau thì cây được gọi là **đầy đủ** (với cây $m$-phân đầy đủ: mọi đỉnh trong đều có đúng $m$ con).`,
              ],
            ],
          },
          {
            type: 'diagram',
            title: 'Ví dụ (Trang 2): Cây T1 (nhị phân đầy đủ, chiều cao 3) và Cây T2 (cân bằng, chiều cao 2)',
            mermaid: String.raw`flowchart TD
  subgraph T1["Cây T1: gốc A, nhị phân đầy đủ, h = 3, lá = D, G, F, C"]
    A1(("A")) --- B1(("B"))
    A1 --- C1(("C"))
    B1 --- D1(("D"))
    B1 --- E1(("E"))
    E1 --- G1(("G"))
    E1 --- F1(("F"))
  end
  subgraph T2["Cây T2: gốc A, cân bằng, h = 2, B và C anh em, lá = B, D"]
    A2(("A")) --- B2(("B"))
    A2 --- C2(("C"))
    C2 --- D2(("D"))
  end`,
          },
          {
            type: 'table',
            title: 'Phân tích đối chiếu Cây T1 và Cây T2 (Trang 2)',
            headers: ['Đặc trưng', 'Cây $T_1$', 'Cây $T_2$'],
            rows: [
              ['Gốc & Số đỉnh / Số cạnh', String.raw`Gốc $A$, $|V| = 7$, $|E| = 6$`, String.raw`Gốc $A$, $|V| = 4$, $|E| = 3$`],
              ['Mức các đỉnh', String.raw`$A:0;\ B,C:1;\ D,E:2;\ G,F:3$`, String.raw`$A:0;\ B,C:1;\ D:2$`],
              ['Chiều cao $h$', String.raw`$h = 3$`, String.raw`$h = 2$`],
              ['Các đỉnh lá', String.raw`$D, G, F, C$ ($4$ lá)`, String.raw`$B, D$ ($2$ lá)`],
              ['Các đỉnh trong', String.raw`$A, B, E$ ($3$ đỉnh trong, đều có $2$ con)`, String.raw`$A$ ($2$ con), $C$ ($1$ con)`],
              ['Tính đầy đủ & cân bằng', String.raw`**Nhị phân đầy đủ**; *không* cân bằng (lá $C$ ở mức $1 < 3 - 1$)`, String.raw`**Cân bằng** (lá $B$ mức $1 = h-1$, lá $D$ mức $2 = h$); *không* đầy đủ`],
            ],
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: String.raw`[Gợi ý tư duy] Hệ liên hệ giữa số đỉnh $n$, số đỉnh trong $i$ và số lá $l$ của cây $m$-phân đầy đủ`,
            content: String.raw`[Gợi ý tư duy] Tổng quát hóa trực tiếp lời giải bài tập Trang 3: trên một **cây $m$-phân đầy đủ** có $n$ đỉnh, $i$ đỉnh trong và $l$ lá, ta luôn có hai phương trình đếm độc lập:
$$n = i + l, \qquad n - 1 = m i$$
(vì mọi đỉnh khác gốc đều là con của duy nhất $1$ đỉnh trong, và mỗi đỉnh trong sinh ra đúng $m$ đỉnh con). Từ đó suy nhanh: $i = \dfrac{l - 1}{m - 1}$ và $n = \dfrac{ml - 1}{m - 1}$. Riêng với **cây nhị phân đầy đủ** ($m = 2$): $i = l - 1$ và $n = 2l - 1 = 2i + 1$.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Cây là đồ thị "vừa khít" — không thừa một cạnh, không thiếu một cạnh',
              content: String.raw`[Gợi ý tư duy] Hình dung **6 khẳng định của Định lý 1** xoay quanh trạng thái "cân bằng tới hạn" ở đúng ngưỡng $|E| = n - 1$:
- **Liên thông tối tiểu (iii):** Bỏ bất kỳ $1$ cạnh nào là đứt rời ngay (không có cạnh thừa nào để đi vòng).
- **Không chu trình tối đại (v):** Thêm bất kỳ $1$ cạnh nào là đóng kín thành chu trình ngay (không thể nối thêm mà giữ nguyên tính không chu trình).
Do đó $n - 1$ là "con số vàng" đúng ranh giới giữa thiếu liên thông và thừa chu trình.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt nhanh hai cặp khái niệm dễ nhầm: Cây đầy đủ vs Cây cân bằng',
              content: String.raw`[Gợi ý tư duy] **Đầy đủ** kiểm tra **số con của từng đỉnh trong** (mọi đỉnh trong đều có số con bằng nhau, bất kể độ sâu các nhánh khác nhau — như $T_1$ có lá $C$ ở mức $1$ và lá $G, F$ ở mức $3$). Ngược lại, **Cân bằng** kiểm tra **mức của mọi lá** (chênh lệch mức giữa lá sâu nhất và bất kỳ lá nào khác không vượt quá $1$, bất kể có đỉnh trong chỉ có $1$ con — như $T_2$). Một cây có thể đầy đủ mà không cân bằng ($T_1$), hoặc cân bằng mà không đầy đủ ($T_2$).`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Bổ đề nền tảng để chứng minh Định lý 1 (rất hay dùng trong Tự luận)',
              items: [
                String.raw`**Bổ đề A (Tồn tại lá):** Mọi cây $T$ có $n \ge 2$ đỉnh đều có ít nhất $2$ đỉnh bậc $1$. *Chứng minh:* Xét đường đi đơn dài nhất $v_0 - v_1 - \cdots - v_k$ ($k \ge 1$). Mọi đỉnh kề $v_0$ phải thuộc đường đi (nếu không thì kéo dài được), nhưng $v_0$ không thể kề $v_j$ với $j \ge 2$ vì tạo chu trình. Vậy $v_0$ chỉ kề duy nhất $v_1 \implies \deg(v_0) = 1$; tương tự $\deg(v_k) = 1$.`,
                String.raw`**Bổ đề B (Số cạnh của cây bằng $n - 1$):** Quy nạp theo $n$. Với $n = 1$, $T$ có $0 = 1 - 1$ cạnh. Với $n \ge 2$, chọn $1$ lá $u$ theo Bổ đề A và xóa $u$ cùng cạnh kề nó, thu được cây $T - u$ có $n - 1$ đỉnh. Theo giả thiết quy nạp $|E(T - u)| = n - 2 \implies |E(T)| = n - 1$.`,
                String.raw`**Bổ đề C (Rừng $k$ thành phần liên thông):** Đồ thị không có chu trình gồm $n$ đỉnh và $k$ thành phần liên thông (mỗi thành phần là $1$ cây có $n_j$ đỉnh) có tổng số cạnh $\sum_{j=1}^{k} (n_j - 1) = n - k$.`,
                String.raw`**Bổ đề D (Xóa cạnh trên chu trình bảo toàn liên thông):** Nếu cạnh $e = (u, v)$ thuộc một chu trình $C$, thì sau khi bỏ $e$ vẫn còn đường đi $C \setminus \{e\}$ nối $u$ và $v$, nên mọi đường đi dùng $e$ đều thay được bằng đường đi vòng qua $C \setminus \{e\}$.`,
              ],
            },
            {
              type: 'text',
              title: 'Lập luận đếm hai cách của bài toán Cây nhị phân đầy đủ (Trang 3)',
              content: String.raw`Với cây nhị phân đầy đủ $T$ có $n$ đỉnh, $i$ đỉnh trong và $l$ lá:
1. Phân hoạch tập đỉnh $V$ thành hai tập rời nhau là đỉnh trong và lá cho ta $n = i + l$.
2. Đếm số đỉnh con trong cây: mọi đỉnh ngoại trừ gốc $R$ đều có duy nhất $1$ đỉnh cha (do đó có đúng $n - 1$ đỉnh con); mặt khác mỗi trong số $i$ đỉnh trong sinh ra đúng $2$ đỉnh con, nên số đỉnh con cũng bằng $2i$. Suy ra $n - 1 = 2i$, hay $n = 2i + 1$.`,
            },
          ],
          patterns: [
            {
              signal:
                String.raw`Đề Trắc nghiệm / Trả lời ngắn cho đồ thị vô hướng $|V| = n$ kèm $2$ dữ kiện trong bộ ba: liên thông, không chu trình, $|E| = n - 1$.`,
              method: String.raw`Kết luận ngay đồ thị là cây theo Định lý 1 (ii) hoặc (vi), từ đó suy ra mọi tính chất còn lại (ví dụ: đường đi duy nhất giữa mọi cặp đỉnh, bỏ $1$ cạnh mất liên thông).`,
              note: String.raw`Cẩn thận: nếu đề chỉ nói "$|E| = n - 1$" mà KHÔNG nói liên thông hoặc không chu trình thì CHƯA chắc là cây (ví dụ đồ thị $4$ đỉnh gồm một tam giác $C_3$ và $1$ đỉnh cô lập vẫn có $3 = 4 - 1$ cạnh!).`,
            },
            {
              signal:
                String.raw`Đề cho cây $m$-phân đầy đủ biết $1$ trong $3$ số: số đỉnh $n$, số đỉnh trong $i$, hoặc số lá $l$; yêu cầu tính hai số còn lại (dạng Trả lời ngắn rất phổ biến).`,
              method: String.raw`Lập hệ hai phương trình $n = i + l$ và $n - 1 = mi$, giải trực tiếp tìm ẩn còn lại.`,
              note: String.raw`Luôn kiểm tra $(l - 1)$ chia hết cho $(m - 1)$ và kiểm tra lại $n = i + l = mi + 1$.`,
            },
            {
              signal:
                'Đề cho hình vẽ một cây có gốc và hỏi mức, chiều cao, danh sách lá, anh em, đỉnh trước/sau, hoặc kiểm tra cây cân bằng / cây đầy đủ.',
              method: String.raw`Đánh số mức từ gốc $R$ (mức $0$) đi xuống từng tầng, sau đó đối chiếu từng định nghĩa: chiều cao $h = \max(\text{level})$; cân bằng $\iff$ mọi lá có mức $\in \{h, h - 1\}$; đầy đủ $\iff$ mọi đỉnh trong có cùng số con.`,
              note: String.raw`Gốc có mức $0$ (không phải mức $1$!). Với cây có gốc $n \ge 2$, gốc $R$ dù có bậc $1$ vẫn là đỉnh trong (có $1$ con), không phải lá.`,
            },
            {
              signal:
                String.raw`Đề Tự luận yêu cầu chứng minh tương đương giữa các tính chất của Định lý 1 (ví dụ: chứng minh cây $n$ đỉnh có $n - 1$ cạnh, hoặc chứng minh (ii) $\Leftrightarrow$ (vi)).`,
              method: String.raw`Trình bày rõ Bổ đề tồn tại lá (từ đường đi đơn dài nhất), quy nạp số cạnh $n - 1$, công thức rừng $n - k$ cạnh và bổ đề xóa cạnh trên chu trình không làm mất tính liên thông.`,
              note: String.raw`Không được bỏ qua trường hợp cơ sở $n = 1$ khi quy nạp.`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w8-ex1',
            title: 'BT (Trang 1) — Chứng minh Định lý 1 (6 khẳng định tương đương của Cây)',
            difficulty: 'hard',
            problem: String.raw`Xét đồ thị vô hướng $T = (V, E)$ với $|V| = n$ ($n \ge 1$). Chứng minh $6$ khẳng định sau trong **Định lý 1** là tương đương:
- **(i)** $T$ là một cây (liên thông và không có chu trình).
- **(ii)** $T$ không có chu trình và có $n - 1$ cạnh.
- **(iii)** $T$ liên thông và nếu bỏ đi một cạnh bất kỳ sẽ làm mất đi tính liên thông.
- **(iv)** Giữa $2$ đỉnh bất kỳ của $T$, tồn tại một đường đi duy nhất.
- **(v)** $T$ không có chu trình và nếu thêm một cạnh bất kỳ nối hai đỉnh của $T$ sẽ tạo ra chu trình.
- **(vi)** $T$ liên thông và có $n - 1$ cạnh.`,
            thinkingSteps: [
              String.raw`Bước 1 (Chiến lược nối vòng tương đương): Thay vì chứng minh $6 \times 5 = 30$ chiều riêng lẻ, ta chứng minh hai vòng khép kín giao nhau tại **(i)**: vòng $1$ là $(i) \Rightarrow (iv) \Rightarrow (iii) \Rightarrow (i)$ và vòng $2$ là $(i) \Rightarrow (vi) \Rightarrow (ii) \Rightarrow (v) \Rightarrow (i)$.`,
              String.raw`Bước 2 (Chuẩn bị công cụ quy nạp): Để đi từ tính chất cấu trúc sang số cạnh $n - 1$, dùng bổ đề cây $n \ge 2$ đỉnh luôn có ít nhất $2$ đỉnh bậc $1$ (xét đường đi đơn dài nhất), từ đó chứng minh bằng quy nạp mọi cây $n$ đỉnh có $n - 1$ cạnh và mọi rừng $k$ thành phần liên thông có $n - k$ cạnh.`,
              String.raw`Bước 3 (Kiểm tra phản chứng sạch sẽ): Với các chiều $(i) \Rightarrow (iv)$, $(iii) \Rightarrow (i)$ và $(vi) \Rightarrow (ii)$, lập luận phản chứng bằng cách chỉ ra chu trình hoặc xóa cạnh trên chu trình bảo toàn liên thông.`,
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Phần 1 — Vòng tương đương thứ nhất: (i) => (iv) => (iii) => (i)',
                items: [
                  String.raw`**$(i) \Rightarrow (iv)$:** Do $T$ liên thông nên giữa hai đỉnh bất kỳ $u, v \in V$ luôn có ít nhất một đường đi đơn. Giả sử có hai đường đi đơn phân biệt $P_1, P_2$ từ $u$ đến $v$. Gọi $x$ là đỉnh đầu tiên nơi $P_1, P_2$ rẽ khác nhau và $y$ là đỉnh đầu tiên sau $x$ nơi $P_1$ gặp lại $P_2$. Hai đoạn đường từ $x$ đến $y$ trên $P_1$ và $P_2$ chỉ chung đúng hai đầu mút $x, y$, ghép lại tạo thành một chu trình — mâu thuẫn với giả thiết $T$ không có chu trình. Vậy đường đi giữa $u$ và $v$ là duy nhất.`,
                  String.raw`**$(iv) \Rightarrow (iii)$:** Giữa hai đỉnh bất kỳ đều có đường đi nên $T$ liên thông. Xét cạnh bất kỳ $e = (u, v) \in E$. Chính cạnh $e$ là một đường đi nối $u$ và $v$; theo $(iv)$ đây là đường đi **duy nhất** nối $u$ và $v$. Khi bỏ $e$, trong $T - e$ không còn đường đi nào giữa $u$ và $v$, tức $T - e$ mất tính liên thông.`,
                  String.raw`**$(iii) \Rightarrow (i)$:** Ta đã có $T$ liên thông, chỉ cần chứng minh $T$ không có chu trình. Giả sử phản chứng $T$ chứa một chu trình $C$. Chọn một cạnh $e = (u, v)$ thuộc $C$. Nếu bỏ $e$, giữa $u$ và $v$ vẫn còn phần đường đi $C \setminus \{e\}$, nên mọi đường đi trong $T$ đi qua $e$ đều thay được bằng đoạn vòng qua $C \setminus \{e\}$. Do đó $T - e$ vẫn liên thông — mâu thuẫn với $(iii)$. Vậy $T$ không có chu trình, tức $T$ là cây.`,
                ],
              },
              {
                type: 'bullets',
                title: 'Phần 2 — Chứng minh (i) => (vi) bằng quy nạp theo số đỉnh n',
                items: [
                  String.raw`**Cơ sở ($n = 1$):** Cây gồm $1$ đỉnh duy nhất không có khuyên (chu trình độ dài $1$), nên có $0 = 1 - 1$ cạnh.`,
                  String.raw`**Bước quy nạp:** Giả sử mọi cây có $n - 1$ đỉnh đều có $n - 2$ cạnh ($n \ge 2$). Xét cây $T$ có $n$ đỉnh và một đường đi đơn dài nhất $v_0 - v_1 - \cdots - v_k$ ($k \ge 1$ do $T$ liên thông và $n \ge 2$). Mọi đỉnh kề $v_0$ phải nằm trên đường đi này (trái lại ta kéo dài được đường đi), nhưng $v_0$ không thể kề $v_j$ ($j \ge 2$) vì sẽ tạo chu trình $v_0 - v_1 - \cdots - v_j - v_0$. Suy ra $\deg(v_0) = 1$.`,
                  String.raw`Xóa đỉnh $v_0$ và cạnh duy nhất $(v_0, v_1)$ thu được đồ thị $T' = T - v_0$ có $n - 1$ đỉnh. Vì $v_0$ có bậc $1$ nên không thể nằm ở giữa đường đi đơn nối hai đỉnh khác $v_0$; do đó $T'$ vẫn liên thông và không có chu trình, tức $T'$ là cây. Theo giả thiết quy nạp, $|E(T')| = n - 2 \implies |E(T)| = (n - 2) + 1 = n - 1$. Vậy $(i) \Rightarrow (vi)$.`,
                ],
              },
              {
                type: 'bullets',
                title: 'Phần 3 — Vòng tương đương thứ hai: (vi) => (ii) => (v) => (i)',
                items: [
                  String.raw`**$(vi) \Rightarrow (ii)$:** Giả sử $T$ liên thông, $|E| = n - 1$, nhưng phản chứng rằng $T$ có chu trình. Ta lần lượt xóa từng cạnh nằm trên một chu trình đang tồn tại (mỗi bước xóa làm giảm số cạnh đi $1$ nhưng vẫn bảo toàn tính liên thông). Quá trình dừng lại tại đồ thị con $T'$ liên thông, không có chu trình trên cùng $n$ đỉnh, tức $T'$ là cây. Do đã xóa ít nhất $1$ cạnh, $|E(T')| \le n - 2$, mâu thuẫn với $(i) \Rightarrow (vi)$ khẳng định cây $n$ đỉnh phải có đúng $n - 1$ cạnh. Vậy $T$ không có chu trình và có $n - 1$ cạnh.`,
                  String.raw`**$(ii) \Rightarrow (v)$:** Giả sử $T$ không có chu trình và $|E| = n - 1$. Gọi $k \ge 1$ là số thành phần liên thông $T_1, \dots, T_k$ của $T$ với số đỉnh lần lượt là $n_1, \dots, n_k$ ($\sum_{j=1}^{k} n_j = n$). Mỗi $T_j$ liên thông và không có chu trình nên là một cây, suy ra $|E(T_j)| = n_j - 1$. Cộng lại: $|E| = \sum_{j=1}^{k} (n_j - 1) = n - k$. So sánh với $|E| = n - 1$ cho $k = 1$, tức $T$ liên thông. Khi thêm một cạnh $e = (u, v)$ bất kỳ nối hai đỉnh của $T$: nếu $u, v$ chưa kề nhau, do $T$ liên thông đã tồn tại đường đi $P$ nối $u, v$ trong $T$, nên $P \cup \{e\}$ là một chu trình (nếu nối hai đỉnh đã kề trong đa đồ thị cũng tạo chu trình độ dài $2$).`,
                  String.raw`**$(v) \Rightarrow (i)$:** Ta đã có $T$ không có chu trình; cần chứng minh $T$ liên thông. Lấy hai đỉnh bất kỳ $u, v \in V$. Nếu $(u, v) \in E$ thì hiển nhiên có đường đi từ $u$ đến $v$. Nếu $(u, v) \notin E$, theo $(v)$, khi thêm cạnh $e = (u, v)$ vào $T$ sẽ xuất hiện một chu trình $C$. Vì $T$ ban đầu không có chu trình nên $C$ bắt buộc chứa cạnh $e$. Khi đó $C \setminus \{e\}$ là một đường đi nối $u$ và $v$ nằm hoàn toàn trong $T$. Vậy $T$ liên thông, suy ra $T$ là một cây.`,
                ],
              },
              {
                type: 'formula',
                title: 'Kết luận chuỗi tương đương',
                formula: String.raw`(i) \iff (iv) \iff (iii) \qquad \text{and} \qquad (i) \iff (vi) \iff (ii) \iff (v)`,
                condition: String.raw`Cả $6$ khẳng định **(i)–(vi)** của Định lý 1 tương đương nhau đôi một.`,
              },
            ],
            pitfalls: [
              String.raw`Chứng minh $(ii) \Rightarrow (i)$ bị ngộ nhận rằng "không có chu trình thì cứ xóa cạnh": muốn chứng minh $T$ liên thông từ $|E| = n - 1$ và không chu trình, bắt buộc phải tách $T$ thành $k$ thành phần liên thông (rừng) để lập phương trình $n - k = n - 1 \implies k = 1$.`,
              String.raw`Trong bước quy nạp $(i) \Rightarrow (vi)$, quên chứng minh sự tồn tại của đỉnh bậc $1$ hoặc quên giải thích tại sao xóa lá không làm mất tính liên thông của phần còn lại.`,
            ],
          },
          {
            id: 'mth00050-w8-ex2',
            title: 'BT (Trang 3) — Tính số đỉnh của cây nhị phân đầy đủ có 10 lá',
            difficulty: 'basic',
            problem: String.raw`Cho $T$ là một **cây nhị phân đầy đủ**. Biết $T$ có $10$ lá. Hỏi $T$ có bao nhiêu đỉnh?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$18$ đỉnh`, isCorrect: false },
              { label: 'B', text: String.raw`$19$ đỉnh`, isCorrect: true },
              { label: 'C', text: String.raw`$20$ đỉnh`, isCorrect: false },
              { label: 'D', text: String.raw`$21$ đỉnh`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Đặt ẩn): Gọi $n$ là tổng số đỉnh và $i$ là số đỉnh trong của cây $T$.`,
              String.raw`Bước 2 (Lập 2 phương trình theo 2 cách đếm): Tổng số đỉnh bằng số đỉnh trong cộng số lá ($n = i + 10$). Mặt khác, mọi đỉnh trừ gốc đều là con của đúng $1$ đỉnh trong, và trên cây nhị phân đầy đủ mỗi đỉnh trong có đúng $2$ con nên $n - 1 = 2i$.`,
              String.raw`Bước 3 (Giải hệ): Thay $n = 2i + 1$ vào $n = i + 10$ để tìm $i$, sau đó suy ra $n$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Thiết lập và giải hệ phương trình (nguyên bản lời giải Trang 3)',
                formula: String.raw`\begin{aligned}
n &= i + 10 && (\text{total vertices} = \text{internal} + \text{leaves}) \\
n - 1 &= 2i && (\text{every non-root vertex is a child of 1 internal vertex})
\end{aligned}`,
                condition: String.raw`Trong đó $n$ là số đỉnh và $i$ là số đỉnh trong của cây nhị phân đầy đủ $T$.`,
              },
              {
                type: 'formula',
                title: 'Thế và kết luận đáp số',
                formula: String.raw`2i + 1 = i + 10 \implies i = 9 \implies n = 9 + 10 = 19`,
                condition: String.raw`Chọn phương án **B ($19$ đỉnh)**. Số cạnh của cây là $n - 1 = 18$.`,
              },
            ],
            pitfalls: [
              String.raw`Quên trừ $1$ cho đỉnh gốc nên viết nhầm $n = 2i$, dẫn tới $2i = i + 10 \implies i = 10, n = 20$ (bẫy phương án C!).`,
              String.raw`Nhầm số cạnh $n - 1 = 18$ thành số đỉnh (bẫy phương án A!).`,
            ],
          },
          {
            id: 'mth00050-w8-ex3',
            title: 'Ví dụ Cây T1 và Cây T2 (Trang 2) — Kiểm tra thuật ngữ cây có gốc',
            difficulty: 'basic',
            problem: String.raw`Xét hai cây có gốc $A$ cho ở Ví dụ Trang 2:
- **Cây $T_1$:** $A$ có hai con $B, C$; $B$ có hai con $D, E$; $E$ có hai con $G, F$.
- **Cây $T_2$:** $A$ có hai con $B, C$; $C$ có một con $D$.

Khẳng định nào sau đây là **đúng**?`,
            mcqOptions: [
              {
                label: 'A',
                text: String.raw`Cây $T_1$ là cây cân bằng có chiều cao bằng $3$ và $3$ đỉnh lá.`,
                isCorrect: false,
              },
              {
                label: 'B',
                text: String.raw`Cây $T_1$ là cây nhị phân đầy đủ có chiều cao bằng $3$ và $4$ lá là $D, G, F, C$; cây $T_2$ là cây cân bằng có $B$ và $C$ là anh em.`,
                isCorrect: true,
              },
              {
                label: 'C',
                text: String.raw`Cây $T_2$ là cây nhị phân đầy đủ có chiều cao bằng $3$ và có $2$ lá là $B, D$.`,
                isCorrect: false,
              },
              {
                label: 'D',
                text: String.raw`Trong cây $T_1$, đỉnh $A$ có mức bằng $1$, còn $D$ và $F$ là hai đỉnh anh em.`,
                isCorrect: false,
              },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Gán mức từng đỉnh từ gốc $A$ mức $0$): Trong $T_1$: $A(0)$, $B(1), C(1)$, $D(2), E(2)$, $G(3), F(3) \implies h(T_1) = 3$. Trong $T_2$: $A(0)$, $B(1), C(1)$, $D(2) \implies h(T_2) = 2$.`,
              String.raw`Bước 2 (Kiểm tra lá và đỉnh trong): Trong $T_1$, các lá là $C, D, G, F$ ($4$ lá); các đỉnh trong là $A, B, E$ đều có đúng $2$ con $\implies T_1$ nhị phân đầy đủ, nhưng lá $C$ ở mức $1 \notin \{3, 2\}$ nên $T_1$ không cân bằng.`,
              String.raw`Bước 3 (Kiểm tra $T_2$): Các lá là $B$ (mức $1 = h - 1$) và $D$ (mức $2 = h$) nên $T_2$ cân bằng; $B$ và $C$ cùng cha $A$ nên là anh em; đỉnh trong $C$ chỉ có $1$ con còn $A$ có $2$ con nên $T_2$ không đầy đủ.`,
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Đối chiếu từng phương án với kết quả phân tích $T_1$ và $T_2$',
                items: [
                  String.raw`**A sai:** $T_1$ có $4$ lá ($D, G, F, C$) và **không** cân bằng vì lá $C$ ở mức $1 < h - 1 = 2$.`,
                  String.raw`**B đúng:** Khớp chính xác nhận xét của bài giảng Trang 2: $T_1$ gốc $A$, nhị phân đầy đủ, chiều cao $3$, $4$ lá $D, G, F, C$; $T_2$ cân bằng ($h = 2$, lá $B$ mức $1$, lá $D$ mức $2$), $B$ và $C$ cùng cha $A$ nên là anh em.`,
                  String.raw`**C sai:** Chiều cao của $T_2$ là $2$ (không phải $3$) và $T_2$ không đầy đủ ($A$ có $2$ con nhưng $C$ chỉ có $1$ con).`,
                  String.raw`**D sai:** Gốc $A$ có mức $0$ (khoảng cách từ $A$ đến $A$ là $0$); $D$ là con của $B$ còn $F$ là con của $E$ nên không phải anh em.`,
                ],
              },
            ],
            pitfalls: [
              String.raw`Đếm số đỉnh trên đường đi thay vì số cạnh khi tính mức và chiều cao (ví dụ đường $A - C - D$ có $3$ đỉnh nhưng chiều cao chỉ là $2$, không phải $3$!).`,
              String.raw`Ngộ nhận "nhị phân đầy đủ" đồng nghĩa với "cân bằng" ($T_1$ là phản ví dụ trực tiếp ngay trong bài giảng!).`,
            ],
          },
          {
            id: 'mth00050-w8-ex4',
            title: '[Gợi ý tư duy] Ứng dụng phương pháp đếm Trang 3 cho cây tam phân đầy đủ (m = 3)',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Cho $T$ là một **cây tam phân đầy đủ** (mọi đỉnh trong đều có đúng $3$ con). Biết $T$ có $15$ lá. Hỏi $T$ có bao nhiêu đỉnh trong $i$ và tổng số đỉnh $n$ là bao nhiêu?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$i = 7$ và $n = 22$`, isCorrect: true },
              { label: 'B', text: String.raw`$i = 5$ và $n = 20$`, isCorrect: false },
              { label: 'C', text: String.raw`$i = 8$ và $n = 23$`, isCorrect: false },
              { label: 'D', text: String.raw`$i = 14$ và $n = 29$`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Đặt ẩn giống hệt BT Trang 3): Gọi $n$ là số đỉnh và $i$ là số đỉnh trong của cây tam phân đầy đủ $T$.`,
              String.raw`Bước 2 (Lập hệ 2 phương trình): $n = i + 15$ (đỉnh trong + lá) và $n - 1 = 3i$ (mọi đỉnh khác gốc đều là con của $1$ đỉnh trong, mỗi đỉnh trong có đúng $3$ con).`,
              String.raw`Bước 3 (Giải và kiểm tra): Thay $n = 3i + 1$ vào $n = i + 15$, tìm $i$ rồi kiểm tra lại $n - 1 = 3i$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Giải hệ phương trình đếm đỉnh',
                formula: String.raw`\begin{aligned}
n &= i + 15 \\
n - 1 &= 3i \implies n = 3i + 1 \\
\implies 3i + 1 &= i + 15 \implies 2i = 14 \implies i = 7 \\
\implies n &= 7 + 15 = 22
\end{aligned}`,
                condition: String.raw`Kiểm tra chéo: $3i + 1 = 3(7) + 1 = 22 = 7 + 15$. Số cạnh của cây là $n - 1 = 21$. Chọn **A**.`,
              },
            ],
            pitfalls: [
              String.raw`Áp dụng máy móc công thức $i = l - 1$ của cây nhị phân ($m = 2$) sang cây tam phân ($m = 3$), ra nhầm $i = 14, n = 29$ (bẫy phương án D!).`,
              String.raw`Chia nhầm $15 / 3 = 5$ để tìm $i$ mà quên công thức $n - 1 = 3i$ (bẫy phương án B!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Thuộc chính xác định nghĩa Cây: đồ thị **vô hướng**, **liên thông** và **không có chu trình**.`,
          String.raw`Nắm vững đủ **6 khẳng định tương đương** của Định lý 1 (liên thông, không chu trình, $n - 1$ cạnh, bỏ $1$ cạnh mất liên thông, thêm $1$ cạnh tạo chu trình, đường đi duy nhất).`,
          String.raw`Phân biệt rõ **mức** (gốc $R$ mức $0$) và **chiều cao $h$** (mức lớn nhất = số cạnh trên đường đi dài nhất từ gốc đến lá).`,
          String.raw`Phân biệt rõ **cây cân bằng** (mọi lá ở mức $h$ hoặc $h - 1$) và **cây $m$-phân đầy đủ** (mọi đỉnh trong đều có đúng $m$ con).`,
          String.raw`Thành thạo hệ phương trình đếm $n = i + l$ và $n - 1 = mi$ cho cây $m$-phân đầy đủ (nhị phân đầy đủ: $n = 2i + 1 = 2l - 1$).`,
        ],
        flashcards: [
          {
            id: 'mth00050-w8-fc1',
            question: 'Định nghĩa một **cây** $T = (V, E)$ trong lý thuyết đồ thị là gì?',
            answer: 'Cây là một đồ thị **vô hướng**, **liên thông** và **không có chu trình**.',
            tag: 'Định nghĩa',
          },
          {
            id: 'mth00050-w8-fc2',
            question: String.raw`Nêu 6 khẳng định tương đương của **Định lý 1** cho đồ thị vô hướng $T = (V, E)$ có $|V| = n$.`,
            answer: String.raw`(i) $T$ là cây; (ii) không chu trình và có $n - 1$ cạnh; (iii) liên thông và bỏ $1$ cạnh bất kỳ mất liên thông; (iv) giữa $2$ đỉnh bất kỳ có đường đi duy nhất; (v) không chu trình và thêm $1$ cạnh bất kỳ tạo chu trình; (vi) liên thông và có $n - 1$ cạnh.`,
            tag: 'Định lý 1',
          },
          {
            id: 'mth00050-w8-fc3',
            question: String.raw`Đồ thị vô hướng có $|V| = n$ và $|E| = n - 1$ đã chắc chắn là cây chưa?`,
            answer: String.raw`**Chưa!** Phải kèm thêm điều kiện **liên thông** (vi) hoặc **không có chu trình** (ii). Nếu không, có thể có thành phần chứa chu trình và thành phần khác gồm đỉnh cô lập.`,
            tag: 'Bẫy trắc nghiệm',
          },
          {
            id: 'mth00050-w8-fc4',
            question: 'Trên cây có gốc $R$, **mức** của một đỉnh và **chiều cao** của cây được định nghĩa thế nào?',
            answer: String.raw`**Mức** của một đỉnh là khoảng cách (độ dài đường đi duy nhất) từ gốc $R$ đến đỉnh đó (gốc $R$ có mức $0$). **Chiều cao** của cây là mức lớn nhất trong tất cả các đỉnh.`,
            tag: 'Thuật ngữ',
          },
          {
            id: 'mth00050-w8-fc5',
            question: String.raw`Phân biệt định nghĩa **lá** trên cây có gốc và trên đồ thị thông thường (cây không có gốc).`,
            answer: String.raw`Trên **cây có gốc**, lá là những đỉnh **không có con** (nếu gốc có $1$ con thì gốc vẫn không phải lá). Trên **đồ thị thông thường**, đỉnh có **bậc $1$** gọi là lá.`,
            tag: 'Thuật ngữ',
          },
          {
            id: 'mth00050-w8-fc6',
            question: String.raw`Thế nào là **cây cân bằng** chiều cao $h$ và **cây $m$-phân đầy đủ**?`,
            answer: String.raw`Cây chiều cao $h$ **cân bằng** nếu mọi lá đều ở mức $h$ hoặc $h - 1$. Cây **$m$-phân đầy đủ** nếu mọi đỉnh trong đều có đúng $m$ đỉnh con.`,
            tag: 'Phân loại cây',
          },
          {
            id: 'mth00050-w8-fc7',
            question: String.raw`Cây nhị phân đầy đủ có $l$ lá thì có bao nhiêu đỉnh trong $i$ và bao nhiêu đỉnh $n$? (Áp dụng cho $l = 10$.)`,
            answer: String.raw`Từ $n = i + l$ và $n - 1 = 2i$ suy ra $i = l - 1$ và $n = 2l - 1$. Với $l = 10$: $i = 9$ đỉnh trong và $n = 19$ đỉnh.`,
            tag: 'Công thức đếm',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: 14.1b. Cây bao trùm & Điều kiện tồn tại (Định lý 2, Thuật toán 1)
      // =========================================================================
      {
        id: 'MTH00050-w8-t2',
        title: '14.1b. Cây bao trùm (Spanning Tree), Định lý 2 & Thuật toán 1 tìm cây bao trùm',
        summary:
          'Định nghĩa cây bao trùm (Trang 3), ví dụ và bài toán đếm số cây bao trùm trên đồ thị C4, Định lý 2 về điều kiện cần và đủ để đồ thị đơn vô hướng có cây bao trùm kèm chứng minh xóa cạnh phá chu trình, và Thuật toán 1 xây dựng cây bao trùm tổng quát (Trang 4).',
        keywords: [
          'cây bao trùm',
          'spanning tree',
          'đồ thị con',
          'định lý 2',
          'liên thông',
          'xóa cạnh phá chu trình',
          'thuật toán 1',
          'tìm cây bao trùm',
          'số cây bao trùm',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Định nghĩa Cây bao trùm (Trang 3)',
            items: [
              String.raw`**Định nghĩa:** Cho đồ thị $G = (V, E)$. Một đồ thị con $T$ được gọi là một **cây bao trùm** (spanning tree) của $G$ nếu:
  1. $T$ là một **cây** (liên thông và không có chu trình), và
  2. $T$ **chứa hết mọi đỉnh của $G$** (tức $V(T) = V(G)$ và $E(T) \subseteq E(G)$).`,
              String.raw`**Hệ quả trực tiếp từ Định lý 1:** Nếu $G$ có $|V| = n$ đỉnh thì mọi cây bao trùm $T$ của $G$ đều có đúng $n$ đỉnh và đúng $n - 1$ cạnh.`,
            ],
          },
          {
            type: 'diagram',
            title: 'Ví dụ (Trang 3): Đồ thị G (chu trình C4) và một cây bao trùm T của G',
            mermaid: String.raw`flowchart LR
  subgraph G["Đồ thị G = (V, E) (chu trình C4)"]
    direction TB
    A1(("A")) --- D1(("D"))
    A1 --- B1(("B"))
    B1 --- C1(("C"))
    D1 --- C1
  end
  subgraph T["Cây bao trùm T: đỉnh A, B, C, D và cạnh AB, BC, CD"]
    direction TB
    A2(("A")) --- B2(("B"))
    B2 --- C2(("C"))
    C2 --- D2(("D"))
  end`,
          },
          {
            type: 'formula',
            title: '2. Định lý 2 — Điều kiện cần và đủ tồn tại Cây bao trùm (Trang 3)',
            formula: String.raw`G = (V, E) \text{ has a spanning tree} \iff G \text{ is connected}`,
            condition: String.raw`Phát biểu chính xác theo bài giảng: Một đồ thị (**đơn, vô hướng**) $G$ có cây bao trùm **khi và chỉ khi** $G$ liên thông.`,
          },
          {
            type: 'text',
            title: 'Ý tưởng chứng minh trong bài giảng (Trang 3)',
            content: String.raw`Nếu $G$ liên thông và còn chu trình, ta luôn có thể **xóa một cạnh** nằm trên chu trình để **giảm số chu trình** và **vẫn bảo toàn tính liên thông**. Lặp lại quá trình này cho tới khi không còn chu trình nào sẽ thu được một cây bao trùm của $G$.`,
          },
          {
            type: 'bullets',
            title: '3. Thuật toán 1 — Tìm cây bao trùm (Trang 4)',
            content: String.raw`Thay vì xóa dần cạnh từ trên xuống như chứng minh Định lý 2, **Thuật toán 1** xây dựng cây bao trùm $T$ bằng cách **thêm dần đỉnh và cạnh** từ dưới lên:`,
            items: [
              String.raw`**Input:** Đồ thị $G = (V, E)$ liên thông.`,
              String.raw`**Output:** Cây bao trùm $T$.`,
              String.raw`**Bước 1:** Chọn đỉnh $A \in V$ bất kỳ đặt vào $T$ (khởi tạo $T = \emptyset$).`,
              String.raw`**Bước 2:** Nếu mọi đỉnh trong $G$ đã thuộc $T$: **Dừng** và trả về $T$. Ngược lại: làm tiếp Bước 3.`,
              String.raw`**Bước 3:** Tìm một cạnh $(B, C) \in E$ sao cho $B \in T$ và $C \notin T$, rồi thêm $C$ (cùng cạnh $(B, C)$) vào $T$ và xóa cạnh $(B, C)$ khỏi danh sách cạnh đang xét. Quay lại Bước 2.`,
            ],
          },
          {
            type: 'diagram',
            title: 'Lưu đồ vận hành Thuật toán 1 (Tìm cây bao trùm)',
            mermaid: String.raw`flowchart TD
  S["Khởi tạo T rỗng, thêm 1 đỉnh A bất kỳ vào T"] --> C{"Mọi đỉnh của G đã thuộc T?"}
  C -- "Đúng" --> E["Dừng và trả về cây bao trùm T"]
  C -- "Sai" --> P["Chọn cạnh (B, C) với B thuộc T và C chưa thuộc T"]
  P --> U["Thêm đỉnh C và cạnh (B, C) vào T, loại cạnh (B, C) khỏi tập xét"]
  U --> C`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Hai cách đối ngẫu để tìm cây bao trùm: "Cắt bớt chu trình" vs "Nuôi lớn cây"',
              content: String.raw`[Gợi ý tư duy] Hãy đối chiếu hai góc nhìn rất đẹp trong Trang 3 và Trang 4:
- **Từ trên xuống (Chứng minh Định lý 2):** Bắt đầu từ toàn bộ đồ thị $G$ ($m$ cạnh), lần lượt **xóa cạnh thuộc chu trình** cho đến khi hết chu trình $\implies$ số cạnh xóa đi luôn đúng bằng $m - (n - 1)$.
- **Từ dưới lên (Thuật toán 1):** Bắt đầu từ $1$ đỉnh $A$, mỗi bước **nối thêm đúng $1$ đỉnh mới $C \notin T$ vào một đỉnh cũ $B \in T$**. Vì $C$ là đỉnh hoàn toàn mới nên cạnh $(B, C)$ **không bao giờ tạo chu trình**, và sau đúng $n - 1$ bước ta thu trọn $n$ đỉnh cùng $n - 1$ cạnh!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Tại sao Thuật toán 1 chắc chắn tìm được cạnh (B, C) khi chưa phủ hết V?',
              content: String.raw`[Gợi ý tư duy] Giả sử tập đỉnh đã vào $T$ là $S \subsetneq V$ ($S \neq \emptyset, V \setminus S \neq \emptyset$). Vì đầu vào $G$ là đồ thị **liên thông**, phải tồn tại đường đi từ một đỉnh trong $S$ tới một đỉnh trong $V \setminus S$; dọc theo đường đi đó ắt có ít nhất một cạnh bắc cầu $(B, C)$ với $B \in S$ và $C \notin S$. Nếu $G$ không liên thông thì bước này sẽ bị kẹt trước khi phủ hết $V$!`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Chứng minh tính đúng đắn của Thuật toán 1 (bất biến vòng lặp)',
              items: [
                String.raw`**Khởi tạo:** Sau Bước 1, $T$ có $1$ đỉnh và $0$ cạnh $\implies T$ là một cây.`,
                String.raw`**Bảo toàn tính chất cây ở Bước 3:** Giả sử trước Bước 3, $T$ là cây có $k$ đỉnh ($k < n$). Vì $G$ liên thông nên luôn tồn tại cạnh $(B, C) \in E$ với $B \in V(T)$ và $C \notin V(T)$. Khi thêm $C$ và cạnh $(B, C)$ vào $T$: đỉnh $C$ nối được với $B$ (nên mọi đỉnh mới nối được với toàn bộ $T$, giữ tính liên thông), và $\deg_T(C) = 1$ (nên $C$ không thể nằm trên bất kỳ chu trình nào, giữ tính không chu trình). Vậy $T$ mới là cây có $k + 1$ đỉnh.`,
                String.raw`**Kết thúc:** Sau đúng $n - 1$ lần lặp Bước 3, $V(T) = V(G)$, thuật toán dừng ở Bước 2 và trả về cây bao trùm $T$ gồm $n$ đỉnh và $n - 1$ cạnh.`,
              ],
            },
          ],
          patterns: [
            {
              signal:
                'Đề hỏi đồ thị $G$ cho trước có cây bao trùm hay không (Trắc nghiệm).',
              method: String.raw`Áp dụng **Định lý 2**: kiểm tra $G$ có **liên thông** hay không. Liên thông $\iff$ có ít nhất $1$ cây bao trùm; không liên thông (có từ $2$ thành phần liên thông trở lên) $\implies$ có $0$ cây bao trùm.`,
              note: String.raw`Đừng nhầm với "đồ thị chỉ cần có $m \ge n - 1$ cạnh": đồ thị không liên thông vẫn có thể có nhiều hơn $n - 1$ cạnh nhưng không bao giờ có cây bao trùm!`,
            },
            {
              signal:
                'Đề cho đồ thị chu trình $C_n$ (hoặc đồ thị có $n$ đỉnh và $n$ cạnh liên thông) và hỏi số cây bao trùm (Trả lời ngắn / Trắc nghiệm).',
              method: String.raw`Mọi cây bao trùm có $n - 1$ cạnh nên ta cần xóa đúng $1$ cạnh thuộc chu trình duy nhất. Với chu trình $C_n$, có đúng $n$ cách xóa $\implies$ có đúng $n$ cây bao trùm.`,
              note: String.raw`Tổng quát hơn: nếu đồ thị liên thông gồm $1$ chu trình độ dài $k$ gắn thêm các nhánh cây không chu trình, chỉ được xóa cạnh nằm trên chu trình $\implies$ có đúng $k$ cây bao trùm.`,
            },
            {
              signal:
                'Đề cho đồ thị đơn, vô hướng, liên thông $G$ có $n$ đỉnh và $m$ cạnh, hỏi cần xóa đúng bao nhiêu cạnh để thu được một cây bao trùm.',
              method: String.raw`Mọi cây bao trùm có đúng $n - 1$ cạnh nên số cạnh cần xóa luôn cố định là $m - (n - 1) = m - n + 1$.`,
              note: String.raw`Lưu ý: không được xóa tùy tiện $m - n + 1$ cạnh mà phải xóa sao cho không làm mất tính liên thông (xóa cạnh thuộc chu trình).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w8-ex5',
            title: 'BT (Trang 3) — Đếm số cây bao trùm của đồ thị G (chu trình C4)',
            difficulty: 'basic',
            problem: String.raw`Cho đồ thị $G = (V, E)$ ở Ví dụ Trang 3 gồm $4$ đỉnh $V = \{A, B, C, D\}$ và $4$ cạnh tạo thành chu trình $E = \{AB, BC, CD, DA\}$. Hỏi đồ thị $G$ có bao nhiêu cây bao trùm?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$3$ cây bao trùm`, isCorrect: false },
              { label: 'B', text: String.raw`$4$ cây bao trùm`, isCorrect: true },
              { label: 'C', text: String.raw`$6$ cây bao trùm`, isCorrect: false },
              { label: 'D', text: String.raw`$8$ cây bao trùm`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Xác định số cạnh của mỗi cây bao trùm): $G$ có $n = 4$ đỉnh và $m = 4$ cạnh. Mọi cây bao trùm $T$ của $G$ đều phải có $4$ đỉnh và đúng $n - 1 = 3$ cạnh.`,
              String.raw`Bước 2 (Xét các tập con gồm $3$ cạnh): Để lấy $3$ cạnh từ $4$ cạnh của $G$, ta bỏ đi đúng $1$ cạnh trong $4$ cạnh $\{AB, BC, CD, DA\}$.`,
              String.raw`Bước 3 (Kiểm tra tính cây): Vì cả $4$ cạnh đều nằm trên chu trình duy nhất $A - B - C - D - A$, việc bỏ bất kỳ $1$ cạnh nào cũng phá vỡ hoàn toàn chu trình và để lại một đường đi nối đủ $4$ đỉnh (liên thông, không chu trình).`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Đếm số cây bao trùm của $G = C_4$',
                formula: String.raw`\binom{4}{1} = \binom{4}{3} = 4`,
                condition: String.raw`Bỏ bất kỳ $1$ cạnh nào trong $4$ cạnh của chu trình $C_4$ đều thu được một cây bao trùm hợp lệ.`,
              },
              {
                type: 'table',
                title: 'Liệt kê tường minh đủ 4 cây bao trùm của G',
                headers: ['Cây bao trùm', 'Cạnh bị bỏ', 'Tập cạnh của $T$', 'Hình dạng'],
                rows: [
                  [String.raw`$T_1$ (Ví dụ Trang 3)`, String.raw`$DA$`, String.raw`$\{AB, BC, CD\}$`, String.raw`Đường đi $A - B - C - D$`],
                  [String.raw`$T_2$`, String.raw`$AB$`, String.raw`$\{BC, CD, DA\}$`, String.raw`Đường đi $B - C - D - A$`],
                  [String.raw`$T_3$`, String.raw`$BC$`, String.raw`$\{CD, DA, AB\}$`, String.raw`Đường đi $C - D - A - B$`],
                  [String.raw`$T_4$`, String.raw`$CD$`, String.raw`$\{DA, AB, BC\}$`, String.raw`Đường đi $D - A - B - C$`],
                ],
              },
            ],
            pitfalls: [
              String.raw`Đếm nhầm số cây bao trùm bằng số cạnh của một cây bao trùm ($3$, bẫy phương án A) hoặc nhầm sang số tập con cạnh bất kỳ.`,
              String.raw`Nếu đồ thị có thêm một cạnh chéo (không còn là $C_4$), lưu ý KHÔNG phải mọi tổ hợp $\binom{m}{n-1}$ cạnh đều là cây (vì có thể chứa chu trình tam giác nên mất liên thông ở đỉnh còn lại!).`,
            ],
          },
          {
            id: 'mth00050-w8-ex6',
            title: 'Định lý 2 (Trang 3) — Chứng minh điều kiện cần và đủ để G có cây bao trùm',
            difficulty: 'medium',
            problem: String.raw`Chứng minh **Định lý 2**: Một đồ thị đơn, vô hướng $G = (V, E)$ có cây bao trùm khi và chỉ khi $G$ liên thông.`,
            thinkingSteps: [
              String.raw`Bước 1 (Chiều thuận $\Rightarrow$): Giả sử $G$ có cây bao trùm $T$. Vì $T$ là cây chứa mọi đỉnh của $G$, mọi cặp đỉnh $u, v \in V$ đều có đường đi trong $T$, mà $E(T) \subseteq E(G)$ nên đường đi đó cũng thuộc $G$.`,
              String.raw`Bước 2 (Chiều đảo $\Leftarrow$ theo ý chứng minh Trang 3): Giả sử $G$ liên thông. Xét thuật toán xóa cạnh dần: chừng nào đồ thị hiện tại còn chu trình, chọn một cạnh trên chu trình và xóa đi.`,
              String.raw`Bước 3 (Kiểm tra điều kiện dừng & bất biến): Mỗi bước xóa giảm số cạnh đi $1$ (hữu hạn bước sẽ dừng) và bảo toàn tính liên thông (nhờ phần còn lại của chu trình). Khi dừng, đồ thị thu được liên thông, không chu trình và giữ nguyên tập đỉnh $V$ $\implies$ chính là cây bao trùm.`,
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'Chứng minh đầy đủ hai chiều của Định lý 2',
                items: [
                  String.raw`**Chiều thuận ($\Rightarrow$):** Giả sử $G = (V, E)$ có một cây bao trùm $T = (V, E_T)$ với $E_T \subseteq E$. Lấy hai đỉnh bất kỳ $u, v \in V$. Vì $T$ là cây nên $T$ liên thông, do đó tồn tại một đường đi $P$ nối $u$ và $v$ sử dụng các cạnh trong $E_T$. Bởi $E_T \subseteq E$, đường đi $P$ cũng là một đường đi nối $u$ và $v$ trong $G$. Vậy $G$ liên thông.`,
                  String.raw`**Chiều đảo ($\Leftarrow$):** Giả sử $G = (V, E)$ liên thông. Đặt $G_0 = G$. Nếu $G_0$ không có chu trình thì $G_0$ chính là một cây bao trùm của $G$. Ngược lại, ở bước thứ $k$, nếu đồ thị $G_k$ vẫn còn chứa ít nhất một chu trình $C_k$, ta chọn một cạnh $e_k = (u, v)$ nằm trên $C_k$ và đặt $G_{k+1} = G_k - e_k$.`,
                  String.raw`**Bảo toàn tính liên thông:** Khi xóa $e_k = (u, v)$, giữa $u$ và $v$ vẫn tồn tại đường đi $C_k \setminus \{e_k\}$ trong $G_{k+1}$. Mọi đường đi giữa hai đỉnh bất kỳ trong $G_k$ nếu có dùng cạnh $e_k$ đều có thể thay đoạn $e_k$ bằng đường đi $C_k \setminus \{e_k\}$, nên $G_{k+1}$ vẫn liên thông và vẫn chứa đầy đủ tập đỉnh $V$.`,
                  String.raw`**Kết thúc hữu hạn:** Do $|E(G)|$ hữu hạn và mỗi bước giảm số cạnh đi $1$ (đồng thời giảm số chu trình), quá trình chắc chắn dừng sau hữu hạn bước $r$ tại đồ thị con $T = G_r$ thỏa mãn: $V(T) = V$, $T$ liên thông và $T$ không còn chu trình nào. Vậy $T$ là một cây bao trùm của $G$.`,
                ],
              },
            ],
            pitfalls: [
              String.raw`Chỉ viết một chiều $(\Leftarrow)$ theo dòng tóm tắt trên bảng mà quên chứng minh chiều thuận $(\Rightarrow)$ — mất điểm trong bài Tự luận chứng minh "khi và chỉ khi".`,
              String.raw`Quên lập luận **dừng sau hữu hạn bước** (vì $|E|$ hữu hạn và mỗi bước xóa làm giảm $|E|$ đúng $1$).`,
            ],
          },
          {
            id: 'mth00050-w8-ex7',
            title: '[Gợi ý tư duy] Số cạnh cần xóa để tạo cây bao trùm & Kiểm tra điều kiện tồn tại',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] Xét một đồ thị đơn, vô hướng, liên thông $G = (V, E)$ có $|V| = 8$ đỉnh và $|E| = 10$ cạnh (chính là kích thước đồ thị trong bài tập Trang 6). Nếu thực hiện quy trình xóa cạnh thuộc chu trình như chứng minh Định lý 2 để thu được một cây bao trùm $T$ của $G$, ta phải xóa đúng bao nhiêu cạnh?`,
            mcqOptions: [
              { label: 'A', text: String.raw`$2$ cạnh`, isCorrect: false },
              { label: 'B', text: String.raw`$3$ cạnh`, isCorrect: true },
              { label: 'C', text: String.raw`$4$ cạnh`, isCorrect: false },
              { label: 'D', text: String.raw`Phụ thuộc vào thứ tự chọn cạnh xóa nên không xác định duy nhất.`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Xác định số cạnh của mọi cây bao trùm): Vì $G$ liên thông có $n = 8$ đỉnh, theo Định lý 2 tồn tại cây bao trùm $T$, và theo Định lý 1 mọi cây trên $8$ đỉnh đều có đúng $n - 1 = 7$ cạnh.`,
              String.raw`Bước 2 (Tính số cạnh phải xóa): Ban đầu $G$ có $m = 10$ cạnh, sau khi xóa còn lại $7$ cạnh, nên số cạnh đã xóa là $m - (n - 1) = 10 - 7 = 3$.`,
              String.raw`Bước 3 (Kiểm tra tính bất biến): Dù chọn thứ tự xóa cạnh thuộc chu trình khác nhau và thu được các cây bao trùm khác nhau, số cạnh của mọi cây bao trùm luôn bằng $7$, nên số cạnh xóa luôn cố định là $3$.`,
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'Công thức số cạnh cần xóa (số chu trình độc lập)',
                formula: String.raw`|E(G)| - |E(T)| = m - (n - 1) = 10 - (8 - 1) = 10 - 7 = 3`,
                condition: String.raw`Chọn phương án **B ($3$ cạnh)**. Kết quả không phụ thuộc vào thứ tự xóa cạnh miễn là mỗi cạnh bị xóa đều nằm trên một chu trình.`,
              },
            ],
            pitfalls: [
              String.raw`Chọn nhầm phương án D vì thấy có thể tạo ra nhiều cây bao trùm khác nhau — dù hình dạng cây khác nhau nhưng **số cạnh** của mọi cây bao trùm trên cùng $n$ đỉnh luôn là $n - 1$.`,
              String.raw`Tính nhầm $m - n = 10 - 8 = 2$ (quên rằng cây có $n - 1$ cạnh chứ không phải $n$ cạnh — bẫy phương án A!).`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nhớ đủ 2 điều kiện của **cây bao trùm** $T$ của $G$: $T$ là đồ thị con là một **cây** VÀ **chứa mọi đỉnh** của $G$.`,
          String.raw`Thuộc **Định lý 2**: Đồ thị đơn, vô hướng $G$ có cây bao trùm $\iff G$ liên thông.`,
          String.raw`Biết viết đủ 2 chiều chứng minh Định lý 2 (chiều thuận từ đường đi trong $T$; chiều đảo bằng cách xóa dần cạnh trên chu trình).`,
          String.raw`Nhớ kết quả bài tập Trang 3: chu trình $C_4$ có đúng $4$ cây bao trùm (và tổng quát $C_n$ có đúng $n$ cây bao trùm).`,
          String.raw`Nắm rõ 3 bước của **Thuật toán 1**: khởi tạo $T = \{A\}$, lặp chọn cạnh $(B, C)$ với $B \in T, C \notin T$ cho đến khi $V(T) = V(G)$.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w8-fc8',
            question: 'Định nghĩa **cây bao trùm** (spanning tree) của đồ thị $G = (V, E)$ là gì?',
            answer: String.raw`Là một đồ thị con $T$ của $G$ sao cho $T$ là một **cây** và $T$ chứa hết **mọi đỉnh** của $G$ ($V(T) = V(G)$).`,
            tag: 'Định nghĩa',
          },
          {
            id: 'mth00050-w8-fc9',
            question: 'Phát biểu **Định lý 2** về điều kiện tồn tại cây bao trùm.',
            answer: 'Một đồ thị (đơn, vô hướng) $G$ có cây bao trùm **khi và chỉ khi** $G$ **liên thông**.',
            tag: 'Định lý 2',
          },
          {
            id: 'mth00050-w8-fc10',
            question: String.raw`Ý tưởng cốt lõi để chứng minh chiều đảo $(\Leftarrow)$ của Định lý 2 là gì?`,
            answer: 'Nếu $G$ liên thông và còn chu trình, ta luôn có thể **xóa một cạnh nằm trên chu trình** để giảm số chu trình mà **vẫn bảo toàn tính liên thông**; lặp lại hữu hạn bước sẽ thu được cây bao trùm.',
            tag: 'Chứng minh',
          },
          {
            id: 'mth00050-w8-fc11',
            question: String.raw`Đồ thị chu trình $C_4$ (Ví dụ & BT Trang 3) có bao nhiêu cây bao trùm?`,
            answer: String.raw`Có đúng **$4$ cây bao trùm**, tương ứng với việc xóa đi đúng $1$ trong $4$ cạnh $AB, BC, CD, DA$.`,
            tag: 'Bài tập PDF',
          },
          {
            id: 'mth00050-w8-fc12',
            question: String.raw`Điều kiện chọn cạnh $(B, C) \in E$ ở Bước 3 của **Thuật toán 1** (Tìm cây bao trùm) là gì?`,
            answer: String.raw`Chọn cạnh $(B, C) \in E$ sao cho đúng một đầu mút đã nằm trong cây và đầu kia chưa nằm trong cây: **$B \in T$ và $C \notin T$** (nhờ vậy thêm $C$ và $(B, C)$ không bao giờ tạo chu trình).`,
            tag: 'Thuật toán 1',
          },
          {
            id: 'mth00050-w8-fc13',
            question: String.raw`Một đồ thị liên thông có $n$ đỉnh và $m$ cạnh thì cần xóa đi đúng bao nhiêu cạnh (thuộc chu trình) để thu được một cây bao trùm?`,
            answer: String.raw`Cần xóa đúng **$m - (n - 1) = m - n + 1$** cạnh vì mọi cây bao trùm trên $n$ đỉnh đều có đúng $n - 1$ cạnh.`,
            tag: 'Công thức',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: 14.2. Các thuật toán duyệt cây — DFS & BFS
      // =========================================================================
      {
        id: 'MTH00050-w8-t3',
        title: '14.2. Thuật toán duyệt cây theo chiều sâu (DFS) & chiều rộng (BFS)',
        summary:
          'Trọn vẹn mục 14.2 (Tuần 8 — Trang 4–6): Thuật toán 2 (Tìm kiếm theo chiều sâu — DFS chọn cạnh làm mức đỉnh mới lớn nhất), Thuật toán 3 (Tìm kiếm theo chiều rộng — BFS chọn cạnh làm mức đỉnh mới nhỏ nhất), phân tích từng bước Ví dụ C5 (Trang 5) và giải chi tiết Bài tập đồ thị 8 đỉnh gốc tại 1 (Trang 6).',
        keywords: [
          'duyệt cây',
          'dfs',
          'depth first search',
          'tìm kiếm theo chiều sâu',
          'bfs',
          'breadth first search',
          'tìm kiếm theo chiều rộng',
          'mức lớn nhất',
          'mức nhỏ nhất',
          'cây bao trùm gốc A',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Thuật toán 2 — Tìm kiếm theo chiều sâu (Depth First Search – DFS) (Trang 4)',
            items: [
              String.raw`**Input:** Đồ thị liên thông $G = (V, E)$ và đỉnh gốc $A \in V$.`,
              String.raw`**Output:** Cây bao trùm $T$ gốc $A$.`,
              String.raw`**Bước 1:** Thêm $A$ vào $T$ (khởi tạo $T = \emptyset$, gốc $A$ có mức $0$).`,
              String.raw`**Bước 2:** Nếu mọi đỉnh trong $G$ đã thuộc $T$: **Dừng** và trả về $T$. Ngược lại: làm tiếp Bước 3.`,
              String.raw`**Bước 3:** Thêm một cạnh $(B, C) \in E$ (cùng đỉnh $C$) vào $T$ sao cho $B \in T$, $C \notin T$ và **mức của $C$ trong $T$ là lớn nhất**. Quay lại Bước 2.`,
            ],
          },
          {
            type: 'bullets',
            title: '2. Thuật toán 3 — Tìm kiếm theo chiều rộng (Breadth First Search – BFS) (Trang 4–5)',
            items: [
              String.raw`**Input:** Đồ thị liên thông $G = (V, E)$ và đỉnh gốc $A \in V$.`,
              String.raw`**Output:** Cây bao trùm $T$ gốc $A$.`,
              String.raw`**Bước 1:** Thêm $A$ vào $T$ (khởi tạo $T = \emptyset$, gốc $A$ có mức $0$).`,
              String.raw`**Bước 2:** Nếu mọi đỉnh trong $G$ đã thuộc $T$: **Dừng** và trả về $T$. Ngược lại: làm tiếp Bước 3.`,
              String.raw`**Bước 3:** Thêm một cạnh $(B, C) \in E$ (cùng đỉnh $C$) vào $T$ sao cho $B \in T$, $C \notin T$ và **mức của $C$ trong $T$ là nhỏ nhất**. Quay lại Bước 2.`,
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Lưu ý đối chiếu bản ghi tay gốc (Trang 4)',
            content: String.raw`Ở dòng tiêu đề Thuật toán 3 (cuối Trang 4 của file ` + '`Mth50-Tuan 8.pdf`' + String.raw`), bản viết tay ghi nhầm cụm từ *"chiều sâu"* ngay trước phần mở ngoặc đúng **(breadth first search – BFS)** và Bước 3 chọn **mức nhỏ nhất**. Bản chất chính xác của Thuật toán 3 là **Tìm kiếm theo chiều rộng (BFS)**.`,
          },
          {
            type: 'table',
            title: '3. So sánh trực diện Thuật toán 1, DFS (Thuật toán 2) và BFS (Thuật toán 3)',
            headers: ['Tiêu chí', 'Thuật toán 1 (Tổng quát)', 'Thuật toán 2 (DFS)', 'Thuật toán 3 (BFS)'],
            rows: [
              [
                'Đỉnh xuất phát',
                String.raw`Chọn $A \in V$ bất kỳ`,
                String.raw`Gốc $A$ cho trước`,
                String.raw`Gốc $A$ cho trước`,
              ],
              [
                String.raw`Tiêu chí chọn cạnh $(B, C)$ ($B \in T, C \notin T$)`,
                'Chọn **bất kỳ** cạnh hợp lệ nào',
                String.raw`Mức của $C$ trong $T$ ($\text{level}(B) + 1$) **lớn nhất**`,
                String.raw`Mức của $C$ trong $T$ ($\text{level}(B) + 1$) **nhỏ nhất**`,
              ],
              [
                'Chiến lược mở rộng',
                'Tự do',
                'Đào sâu tối đa theo một nhánh trước khi quay lui',
                String.raw`Lan tỏa đều từng tầng mức $1, 2, 3, \dots$ quanh gốc $A$`,
              ],
              [
                'Đặc điểm cây bao trùm $T$',
                'Tùy thứ tự chọn cạnh',
                'Thường **cao và hẹp** (ít nhánh, đường đi dài)',
                'Thường **thấp và rộng**; mức của mọi đỉnh $v$ đúng bằng khoảng cách ngắn nhất $d_G(A, v)$',
              ],
              [
                'Tính duy nhất của cây $T$',
                'Không duy nhất',
                'Không duy nhất nếu có nhiều cạnh đồng mức lớn nhất',
                'Cây không nhất thiết duy nhất, nhưng **mức của mọi đỉnh** luôn duy nhất',
              ],
            ],
          },
          {
            type: 'formula',
            title: 'Quy tắc tính mức ứng viên ở Bước 3',
            formula: String.raw`\text{level}_T(C) = \text{level}_T(B) + 1 \qquad (B \in T,\ C \notin T,\ (B, C) \in E)`,
            condition: String.raw`**DFS** cực đại hóa $\text{level}_T(B) + 1$ (tức ưu tiên mở rộng từ đỉnh $B \in T$ đang sâu nhất còn kề với đỉnh ngoài $T$); **BFS** cực tiểu hóa $\text{level}_T(B) + 1$ (ưu tiên mở rộng từ đỉnh $B \in T$ nông nhất còn kề với đỉnh ngoài $T$).`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú minh bạch về mục 14.3 (Thuật toán Dijkstra) trong Mth50-Tuan 8.pdf',
            content: String.raw`Tài liệu ` + '`Mth50-Tuan 8.pdf`' + String.raw` có liệt kê mục lục *"Thuật toán Dijkstra"* ở đầu Trang 1 và ghi dòng tiêu đề **"14.3. Thuật toán Dijkstra"** ở cuối Trang 6, nhưng toàn bộ phần nội dung bên dưới của Trang 6 để trống (chưa có ghi chép trong file PDF gốc). Để giữ tính trung thực $100\%$ với tài liệu bài giảng, mục này không bịa thêm nội dung ngoài PDF.`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao chọn "mức lớn nhất" chính là DFS, còn "mức nhỏ nhất" chính là BFS?',
              content: String.raw`[Gợi ý tư duy] Vì mức của đỉnh mới $C$ luôn là $\text{level}(B) + 1$:
- **DFS (chọn mức lớn nhất):** Luôn móc đỉnh mới $C$ vào đỉnh $B \in T$ đang ở **tầng sâu nhất** còn lối đi ra ngoài $T$. Khi đầu nhánh hiện tại đi vào ngõ cụt (không còn đỉnh kề nào ngoài $T$), đỉnh sâu nhất còn lối đi sẽ tự động lùi lên cha/tổ tiên gần nhất — chính là cơ chế **quay lui (backtracking)** của DFS!
- **BFS (chọn mức nhỏ nhất):** Chừng nào còn đỉnh ở mức $k$ chưa kết nạp hết các láng giềng mới (mức $k + 1$), thuật toán **tuyệt đối không** đụng tới các cạnh sinh mức $k + 2$. Kết quả là toàn bộ mức $1$ xong hết rồi mới tới mức $2$, mức $3$, $\dots$ — chính là cơ chế **duyệt theo lớp** của BFS!`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc phá vỡ hòa (tie-breaking) khi làm bài thi tự luận & trắc nghiệm',
              content: String.raw`[Gợi ý tư duy] Ở Bước 3, thường có nhiều cạnh cùng đạt mức lớn nhất (DFS) hoặc mức nhỏ nhất (BFS). Ví dụ trên $C_5$ ở Trang 5, ngay bước đầu có thể chọn $(A, B)$ hoặc $(A, E)$ vì cả hai đều cho mức $1$. Khi làm bài Tự luận, hãy **nêu rõ quy ước ưu tiên** (thường ưu tiên theo thứ tự từ điển / nhãn số tăng dần $1 < 2 < \cdots < n$ hoặc $A < B < \cdots$) và ghi rõ mức của đỉnh được chọn ở từng bước để người chấm kiểm chứng dễ dàng.`,
            },
          ],
          derivations: [
            {
              type: 'bullets',
              title: 'Vì sao cây BFS bảo toàn khoảng cách ngắn nhất từ gốc A?',
              items: [
                String.raw`**Tầng 0:** Chỉ có gốc $A$ với $\text{level}(A) = 0 = d_G(A, A)$.`,
                String.raw`**Tầng 1:** Trước khi thêm bất kỳ đỉnh mức $2$ nào, Thuật toán 3 bắt buộc thêm **mọi** đỉnh kề trực tiếp với $A$ (vì chúng đều có mức $1$, nhỏ hơn mọi mức $\ge 2$). Vậy tập đỉnh mức $1$ của $T_{\text{BFS}}$ đúng bằng tập các đỉnh cách $A$ khoảng cách $1$ trong $G$.`,
                String.raw`**Quy nạp theo tầng $k$:** Mọi đỉnh cách $A$ khoảng cách $k$ trong $G$ đều kề với ít nhất $1$ đỉnh ở tầng $k - 1$ và không kề với đỉnh nào ở tầng $< k - 1$, nên sẽ được Thuật toán 3 kết nạp vào đúng tầng $k$ trước khi xét đến tầng $k + 1$. Do đó $\text{level}_{T_{\text{BFS}}}(v) = d_G(A, v)$ với mọi $v \in V$.`,
              ],
            },
          ],
          patterns: [
            {
              signal:
                'Đề yêu cầu thực hiện DFS và BFS từ một đỉnh gốc cho trước trên một đồ thị cụ thể (dạng bài Tự luận cực kỳ trọng tâm).',
              method: String.raw`Kẻ bảng vết theo từng bước ($n - 1$ bước cho đồ thị $n$ đỉnh): ghi rõ tập đỉnh $T$ hiện tại, các cạnh ứng viên $(B, C)$ kèm mức dự kiến $\text{level}(B) + 1$, cạnh được chọn (theo mức lớn nhất với DFS / nhỏ nhất với BFS), rồi vẽ rõ cây kết quả phân theo từng tầng mức.`,
              note: String.raw`Kiểm tra cuối bài: cây đầu ra phải có đủ $n$ đỉnh, đúng $n - 1$ cạnh và không có chu trình!`,
            },
            {
              signal:
                'Đề Trắc nghiệm / Trả lời ngắn cho đồ thị + gốc $A$ và hỏi chiều cao của cây BFS, hoặc mức của một đỉnh $v$ trong cây BFS.',
              method: String.raw`Không cần lo lắng về thứ tự phá hòa (tie-breaking): mức của mọi đỉnh $v$ trong **mọi** cây BFS gốc $A$ luôn duy nhất và bằng độ dài đường đi ngắn nhất (ít cạnh nhất) từ $A$ đến $v$ trong $G$!`,
              note: String.raw`Ngược lại, chiều cao của cây DFS **có thể thay đổi** tùy theo cách chọn cạnh khi đồng mức lớn nhất.`,
            },
            {
              signal:
                'Đề Trắc nghiệm hỏi ở một trạng thái trung gian của $T$, cạnh nào hợp lệ theo Bước 3 của DFS hay BFS.',
              method: String.raw`Lọc toàn bộ cạnh có đúng $1$ đầu $B \in T$ và $1$ đầu $C \notin T$, tính $\text{level}(C) = \text{level}(B) + 1$ cho từng ứng viên, rồi chọn $\max$ (DFS) hoặc $\min$ (BFS).`,
              note: String.raw`Loại ngay các cạnh có cả $2$ đầu thuộc $T$ (sẽ tạo chu trình!) hoặc cả $2$ đầu ngoài $T$ (làm cây bị rời!).`,
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00050-w8-ex8',
            title: 'Ví dụ (Trang 5) — Thực hiện DFS và BFS từ đỉnh A trên đồ thị chu trình C5',
            difficulty: 'basic',
            problem: String.raw`Cho đồ thị chu trình $C_5$ gồm $5$ đỉnh $V = \{A, B, C, D, E\}$ và $5$ cạnh $E = \{(A, B), (B, C), (C, D), (D, E), (E, A)\}$.
Hãy thực hiện **Thuật toán DFS** và **Thuật toán BFS** xuất phát từ đỉnh $A$ để tìm cây bao trùm $T$ gốc $A$.`,
            thinkingSteps: [
              String.raw`Bước 1 (Khởi tạo chung): Bắt đầu với $T = \emptyset$, thêm gốc $A$ vào $T$ với $\text{level}(A) = 0$. Cần thêm $5 - 1 = 4$ cạnh.`,
              String.raw`Bước 2 (Chạy DFS — ưu tiên mức lớn nhất): Sau khi chọn $(A, B)$ ($B$ mức $1$), hai ứng viên là $(B, C)$ cho mức $2$ và $(A, E)$ cho mức $1 \implies$ bắt buộc chọn $(B, C)$ (mức $2$ cao hơn). Tiếp tục đào sâu theo $(C, D)$ (mức $3$) và $(D, E)$ (mức $4$).`,
              String.raw`Bước 3 (Chạy BFS — ưu tiên mức nhỏ nhất): Sau khi chọn $(A, B)$ ($B$ mức $1$), giữa $(A, E)$ (mức $1$) và $(B, C)$ (mức $2$) $\implies$ bắt buộc chọn $(A, E)$ vì mức $1 < 2$. Sau đó mới mở rộng sang mức $2$ bằng $(B, C)$ và $(E, D)$.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: '1. Theo dõi từng bước Thuật toán DFS từ đỉnh A (Trang 5)',
                headers: ['Bước', 'Cạnh ứng viên $(B, C)$ & mức của $C$', 'Lựa chọn (mức lớn nhất)', 'Đỉnh & mức mới'],
                rows: [
                  ['Khởi tạo', String.raw`$T = \emptyset \to$ thêm $A$`, String.raw`$A \to T$`, String.raw`$A$ (mức $0$)`],
                  ['Lần 1', String.raw`$(A,B): 1$, $(A,E): 1$`, String.raw`Chọn $(A, B) \to T$ (hoặc $(A, E)$)`, String.raw`$B$ (mức $1$)`],
                  ['Lần 2', String.raw`$(B,C): 2$, $(A,E): 1$`, String.raw`Chọn $(B, C) \to T$ (mức $2$ cao nhất)`, String.raw`$C$ (mức $2$)`],
                  ['Lần 3', String.raw`$(C,D): 3$, $(A,E): 1$`, String.raw`Chọn $(C, D) \to T$ (mức $3$ cao nhất)`, String.raw`$D$ (mức $3$)`],
                  ['Lần 4', String.raw`$(D,E): 4$, $(A,E): 1$`, String.raw`Chọn $(D, E) \to T$ (mức $4$ cao nhất)`, String.raw`$E$ (mức $4$)`],
                ],
                content: String.raw`**Output DFS:** Cây $T_{\text{DFS}}$ là đường đi $A - B - C - D - E$ (chiều cao $h = 4$).`,
              },
              {
                type: 'table',
                title: '2. Theo dõi từng bước Thuật toán BFS từ đỉnh A (Trang 5)',
                headers: ['Bước', 'Cạnh ứng viên $(B, C)$ & mức của $C$', 'Lựa chọn (mức nhỏ nhất)', 'Đỉnh & mức mới'],
                rows: [
                  ['Khởi tạo', String.raw`$T = \emptyset \to$ thêm $A$`, String.raw`$A \to T$`, String.raw`$A$ (mức $0$)`],
                  ['Lần 1', String.raw`$(A,B): 1$, $(A,E): 1$`, String.raw`Chọn $(A, B) \to T$`, String.raw`$B$ (mức $1$)`],
                  ['Lần 2', String.raw`$(A,E): 1$, $(B,C): 2$`, String.raw`Chọn $(A, E) \to T$ (mức $1 < 2$)`, String.raw`$E$ (mức $1$)`],
                  ['Lần 3', String.raw`$(B,C): 2$, $(E,D): 2$`, String.raw`Chọn $(B, C) \to T$ (mức $2$)`, String.raw`$C$ (mức $2$)`],
                  ['Lần 4', String.raw`$(E,D): 2$, $(C,D): 3$`, String.raw`Chọn $(E, D) \to T$ (mức $2 < 3$)`, String.raw`$D$ (mức $2$)`],
                ],
                content: String.raw`**Output BFS:** Cây $T_{\text{BFS}}$ gốc $A$ gồm $2$ nhánh đối xứng $A - B - C$ và $A - E - D$ (chiều cao $h = 2$).`,
              },
              {
                type: 'diagram',
                title: 'Đối chiếu trực quan đồ thị C5, cây DFS (h = 4) và cây BFS (h = 2)',
                mermaid: String.raw`flowchart TD
  subgraph C5["Đồ thị ban đầu C5"]
    A0(("A")) --- B0(("B"))
    B0 --- C0(("C"))
    C0 --- D0(("D"))
    D0 --- E0(("E"))
    E0 --- A0
  end
  subgraph TDFS["Cây DFS từ A (h = 4)"]
    A1(("A")) --- B1(("B"))
    B1 --- C1(("C"))
    C1 --- D1(("D"))
    D1 --- E1(("E"))
  end
  subgraph TBFS["Cây BFS từ A (h = 2)"]
    A2(("A")) --- B2(("B"))
    A2 --- E2(("E"))
    B2 --- C2(("C"))
    E2 --- D2(("D"))
  end`,
              },
            ],
            pitfalls: [
              String.raw`Ở Lần 4 của BFS, chọn nhầm cạnh $(C, D)$ thay vì $(E, D)$: cạnh $(C, D)$ đưa $D$ vào mức $3$, trong khi cạnh $(E, D)$ đưa $D$ vào mức $2$ (nhỏ hơn nên BFS bắt buộc chọn $(E, D)$!).`,
              String.raw`Quên xóa/bỏ qua cạnh khép kín $(A, E)$ ở bước cuối của DFS: không được thêm $(A, E)$ sau khi đã thêm $(D, E)$ vì $E$ đã thuộc $T$ (sẽ tạo lại chu trình $C_5$).`,
            ],
          },
          {
            id: 'mth00050-w8-ex9',
            title: 'BT (Trang 6) — Thực hiện DFS và BFS tìm cây bao trùm gốc ở 1 cho đồ thị 8 đỉnh',
            difficulty: 'hard',
            problem: String.raw`Thực hiện **thuật toán DFS** và **thuật toán BFS** để tìm cây bao trùm gốc ở đỉnh $1$ cho đồ thị vô hướng $G = (V, E)$ ở Trang 6 gồm $8$ đỉnh $V = \{1, 2, 3, 4, 5, 6, 7, 8\}$ và $10$ cạnh:
$$E = \{(1,2),\ (2,3),\ (2,4),\ (2,5),\ (3,5),\ (4,7),\ (5,7),\ (5,8),\ (6,7),\ (7,8)\}$$`,
            thinkingSteps: [
              String.raw`Bước 1 (Đọc chính xác danh sách kề từ hình Trang 6): $N(1)=\{2\}$, $N(2)=\{1,3,4,5\}$, $N(3)=\{2,5\}$, $N(4)=\{2,7\}$, $N(5)=\{2,3,7,8\}$, $N(6)=\{7\}$, $N(7)=\{4,5,6,8\}$, $N(8)=\{5,7\}$. Kiểm tra tổng bậc: $1+4+2+2+4+1+4+2 = 20 = 2 \times 10$ cạnh.`,
              String.raw`Bước 2 (Quy ước phá hòa nhất quán): Khi có nhiều cạnh $(B, C)$ cùng đạt mức cực đại (DFS) hoặc cực tiểu (BFS), ta ưu tiên chọn cạnh có nhãn đỉnh nhỏ hơn (ưu tiên $B$ nhỏ trước, rồi $C$ nhỏ) và ghi chú các nhánh đồng mức hợp lệ khác.`,
              String.raw`Bước 3 (Theo dõi đủ $8 - 1 = 7$ cạnh): Mỗi bước liệt kê tất cả cạnh $(B, C)$ với $B \in T, C \notin T$, tính mức $\text{level}(C) = \text{level}(B) + 1$, chọn cạnh tối ưu cho tới khi $V(T) = \{1, 2, 3, 4, 5, 6, 7, 8\}$.`,
            ],
            solutionSteps: [
              {
                type: 'diagram',
                title: '1. Đồ thị G (BT Trang 6 — 8 đỉnh, 10 cạnh)',
                mermaid: String.raw`flowchart TD
  n1(("1")) --- n2(("2"))
  n2 --- n3(("3"))
  n2 --- n4(("4"))
  n2 --- n5(("5"))
  n3 --- n5
  n4 --- n7(("7"))
  n5 --- n7
  n5 --- n8(("8"))
  n6(("6")) --- n7
  n7 --- n8`,
              },
              {
                type: 'table',
                title: '2. Bảng chạy Thuật toán 2 (DFS) từ gốc 1 (ưu tiên nhãn nhỏ khi đồng mức)',
                headers: ['Bước', 'Các cạnh ứng viên $(B, C)$ [mức của $C$]', 'Cạnh chọn (mức lớn nhất)', 'Đỉnh mới & mức'],
                rows: [
                  ['Khởi tạo', String.raw`$T = \emptyset \to$ thêm đỉnh gốc $1$`, String.raw`$1 \to T$`, String.raw`$1$ (mức $0$)`],
                  ['Lần 1', String.raw`$(1,2)\,[1]$`, String.raw`$(1, 2)$`, String.raw`$2$ (mức $1$)`],
                  ['Lần 2', String.raw`$(2,3)\,[2],\ (2,4)\,[2],\ (2,5)\,[2]$`, String.raw`$(2, 3)$ (đồng mức $2$)`, String.raw`$3$ (mức $2$)`],
                  ['Lần 3', String.raw`$(3,5)\,[3],\ (2,4)\,[2],\ (2,5)\,[2]$`, String.raw`$(3, 5)$ (mức $3$ lớn nhất)`, String.raw`$5$ (mức $3$)`],
                  ['Lần 4', String.raw`$(5,7)\,[4],\ (5,8)\,[4],\ (2,4)\,[2]$`, String.raw`$(5, 7)$ (đồng mức $4$)`, String.raw`$7$ (mức $4$)`],
                  ['Lần 5', String.raw`$(7,4)\,[5],\ (7,6)\,[5],\ (7,8)\,[5],\ (5,8)\,[4],\ (2,4)\,[2]$`, String.raw`$(7, 4)$ (đồng mức $5$)`, String.raw`$4$ (mức $5$)`],
                  ['Lần 6', String.raw`$(7,6)\,[5],\ (7,8)\,[5],\ (5,8)\,[4]$`, String.raw`$(7, 6)$ (đồng mức $5$)`, String.raw`$6$ (mức $5$)`],
                  ['Lần 7', String.raw`$(7,8)\,[5],\ (5,8)\,[4]$`, String.raw`$(7, 8)$ (mức $5$ lớn nhất)`, String.raw`$8$ (mức $5$)`],
                ],
                content: String.raw`**Output DFS:** $E(T_{\text{DFS}}) = \{(1,2), (2,3), (3,5), (5,7), (7,4), (7,6), (7,8)\}$ ($7$ cạnh, chiều cao $h = 5$, các lá là $4, 6, 8$). *(Lưu ý: Nếu ở Lần 2 hoặc Lần 4 chọn cạnh đồng mức khác như $(2, 4)$ hay $(5, 8)$, ta vẫn thu được một cây DFS hợp lệ khác.)*`,
              },
              {
                type: 'table',
                title: '3. Bảng chạy Thuật toán 3 (BFS) từ gốc 1 (ưu tiên nhãn nhỏ khi đồng mức)',
                headers: ['Bước', 'Các cạnh ứng viên $(B, C)$ [mức của $C$]', 'Cạnh chọn (mức nhỏ nhất)', 'Đỉnh mới & mức'],
                rows: [
                  ['Khởi tạo', String.raw`$T = \emptyset \to$ thêm đỉnh gốc $1$`, String.raw`$1 \to T$`, String.raw`$1$ (mức $0$)`],
                  ['Lần 1', String.raw`$(1,2)\,[1]$`, String.raw`$(1, 2)$`, String.raw`$2$ (mức $1$)`],
                  ['Lần 2', String.raw`$(2,3)\,[2],\ (2,4)\,[2],\ (2,5)\,[2]$`, String.raw`$(2, 3)$ (đồng mức $2$)`, String.raw`$3$ (mức $2$)`],
                  ['Lần 3', String.raw`$(2,4)\,[2],\ (2,5)\,[2],\ (3,5)\,[3]$`, String.raw`$(2, 4)$ (đồng mức $2$)`, String.raw`$4$ (mức $2$)`],
                  ['Lần 4', String.raw`$(2,5)\,[2],\ (3,5)\,[3],\ (4,7)\,[3]$`, String.raw`$(2, 5)$ (mức $2$ nhỏ nhất)`, String.raw`$5$ (mức $2$)`],
                  ['Lần 5', String.raw`$(4,7)\,[3],\ (5,7)\,[3],\ (5,8)\,[3]$`, String.raw`$(4, 7)$ (đồng mức $3$)`, String.raw`$7$ (mức $3$)`],
                  ['Lần 6', String.raw`$(5,8)\,[3],\ (7,6)\,[4],\ (7,8)\,[4]$`, String.raw`$(5, 8)$ (mức $3$ nhỏ nhất)`, String.raw`$8$ (mức $3$)`],
                  ['Lần 7', String.raw`$(7,6)\,[4]$`, String.raw`$(7, 6)$ (duy nhất, mức $4$)`, String.raw`$6$ (mức $4$)`],
                ],
                content: String.raw`**Output BFS:** $E(T_{\text{BFS}}) = \{(1,2), (2,3), (2,4), (2,5), (4,7), (5,8), (7,6)\}$ ($7$ cạnh, chiều cao $h = 4$). *(Lưu ý: Ở Lần 5 có thể chọn $(5, 7)$ thay cho $(4, 7)$ vì cùng mức $3$, nhưng bảng mức các đỉnh $1:0;\ 2:1;\ 3,4,5:2;\ 7,8:3;\ 6:4$ hoàn toàn không đổi!)*`,
              },
              {
                type: 'diagram',
                title: '4. Đối chiếu hai cây bao trùm gốc 1 thu được từ DFS (h = 5) và BFS (h = 4)',
                mermaid: String.raw`flowchart TD
  subgraph DFS["Cây DFS gốc 1 (h = 5)"]
    d1(("1")) --- d2(("2"))
    d2 --- d3(("3"))
    d3 --- d5(("5"))
    d5 --- d7(("7"))
    d7 --- d4(("4"))
    d7 --- d6(("6"))
    d7 --- d8(("8"))
  end
  subgraph BFS["Cây BFS gốc 1 (h = 4)"]
    b1(("1")) --- b2(("2"))
    b2 --- b3(("3"))
    b2 --- b4(("4"))
    b2 --- b5(("5"))
    b4 --- b7(("7"))
    b5 --- b8(("8"))
    b7 --- b6(("6"))
  end`,
              },
            ],
            pitfalls: [
              String.raw`Nhìn nhầm hình Trang 6 thành có cạnh $(1, 4)$ hoặc $(4, 6)$: trong đề gốc đỉnh $1$ chỉ kề duy nhất $2$, và đỉnh $6$ chỉ kề duy nhất $7$!`,
              String.raw`Ở Lần 6 của DFS (sau khi đã thêm $(7, 4)$ vào mức $5$), không để ý rằng đỉnh $4$ không còn đỉnh kề nào ngoài $T$ (vì $2$ và $7$ đều đã ở trong $T$), nên đỉnh sâu nhất còn lối ra vẫn là đỉnh $7$ (mức $4$), cho ứng viên $(7, 6)$ và $(7, 8)$ ở mức $5$ — cao hơn $(5, 8)$ ở mức $4$!`,
              String.raw`Ở Lần 6 của BFS, chọn nhầm $(7, 8)$ (mức $4$) thay vì $(5, 8)$ (mức $3$): BFS bắt buộc chọn $(5, 8)$ vì mức $3 < 4$.`,
            ],
          },
          {
            id: 'mth00050-w8-ex10',
            title: 'Trắc nghiệm kiểm tra tiêu chí chọn cạnh của DFS trên đồ thị BT Trang 6',
            difficulty: 'medium',
            problem: String.raw`Khi thực hiện **Thuật toán 2 (DFS)** từ gốc $1$ trên đồ thị $8$ đỉnh (BT Trang 6, tập cạnh $E = \{(1,2),(2,3),(2,4),(2,5),(3,5),(4,7),(5,7),(5,8),(6,7),(7,8)\}$), giả sử cây $T$ hiện đang chứa tập đỉnh $\{1, 2, 3\}$ với $2$ cạnh $(1, 2)$ và $(2, 3)$. Theo Bước 3 của Thuật toán 2, cạnh nào sau đây **bắt buộc** được chọn tiếp theo?`,
            mcqOptions: [
              { label: 'A', text: String.raw`Cạnh $(2, 4)$`, isCorrect: false },
              { label: 'B', text: String.raw`Cạnh $(2, 5)$`, isCorrect: false },
              { label: 'C', text: String.raw`Cạnh $(3, 5)$`, isCorrect: true },
              { label: 'D', text: String.raw`Cạnh $(4, 7)$`, isCorrect: false },
            ],
            thinkingSteps: [
              String.raw`Bước 1 (Xác định mức hiện tại của các đỉnh trong $T$): $\text{level}(1) = 0$, $\text{level}(2) = 1$, $\text{level}(3) = 2$.`,
              String.raw`Bước 2 (Liệt kê toàn bộ cạnh ứng viên $(B, C)$ với $B \in \{1, 2, 3\}$ và $C \notin \{1, 2, 3\}$): Từ $1$ không còn đỉnh ngoài $T$; từ $2$ có $(2, 4)$ và $(2, 5)$ đều tạo mức $1 + 1 = 2$; từ $3$ có $(3, 5)$ tạo mức $2 + 1 = 3$.`,
              String.raw`Bước 3 (Áp dụng tiêu chí DFS): Bước 3 của Thuật toán 2 yêu cầu mức của $C$ trong $T$ là **lớn nhất**, nên $(3, 5)$ với mức $3$ là lựa chọn duy nhất.`,
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'So sánh 4 phương án tại trạng thái V(T) = {1, 2, 3}',
                headers: ['Phương án', String.raw`Điều kiện $B \in T,\ C \notin T$`, String.raw`Mức dự kiến của $C$`, 'Đánh giá theo DFS'],
                rows: [
                  [String.raw`**A:** $(2, 4)$`, String.raw`Thỏa mãn ($2 \in T,\ 4 \notin T$)`, String.raw`$\text{level}(4) = 1 + 1 = 2$`, 'Không đạt mức lớn nhất (dùng cho BFS)'],
                  [String.raw`**B:** $(2, 5)$`, String.raw`Thỏa mãn ($2 \in T,\ 5 \notin T$)`, String.raw`$\text{level}(5) = 1 + 1 = 2$`, 'Không đạt mức lớn nhất (dùng cho BFS)'],
                  [String.raw`**C:** $(3, 5)$`, String.raw`Thỏa mãn ($3 \in T,\ 5 \notin T$)`, String.raw`$\text{level}(5) = 2 + 1 = 3$`, String.raw`**ĐÚNG** — duy nhất đạt mức lớn nhất ($3$)`],
                  [String.raw`**D:** $(4, 7)$`, String.raw`Vi phạm ($4 \notin T$ và $7 \notin T$)`, 'Không xác định', 'Sai ngay điều kiện cạnh nối vào $T$'],
                ],
              },
            ],
            pitfalls: [
              String.raw`Nhầm tiêu chí DFS (mức **lớn nhất**) với BFS (mức **nhỏ nhất**) nên chọn A hoặc B.`,
              String.raw`Quên kiểm tra điều kiện $B \in T, C \notin T$ nên bị đánh lừa bởi cạnh rời $(4, 7)$.`,
            ],
          },
        ],
        quickChecklist: [
          String.raw`Nắm vững tiêu chí Bước 3 của **DFS (Thuật toán 2)**: chọn cạnh $(B, C)$ với $B \in T, C \notin T$ sao cho **mức của $C$ trong $T$ lớn nhất**.`,
          String.raw`Nắm vững tiêu chí Bước 3 của **BFS (Thuật toán 3)**: chọn cạnh $(B, C)$ với $B \in T, C \notin T$ sao cho **mức của $C$ trong $T$ nhỏ nhất**.`,
          String.raw`Kiểm chứng thành thạo Ví dụ $C_5$ (Trang 5): DFS từ $A$ cho đường đi chiều cao $4$; BFS từ $A$ cho cây đối xứng chiều cao $2$.`,
          String.raw`Thực hành trơn tru bảng trace DFS và BFS từ đỉnh $1$ trên đồ thị $8$ đỉnh (BT Trang 6), chú ý không vẽ nhầm cạnh không tồn tại.`,
          String.raw`Ghi nhớ tính chất quan trọng: trong **mọi** cây BFS gốc $A$, mức của đỉnh $v$ luôn bằng khoảng cách ngắn nhất $d_G(A, v)$.`,
        ],
        flashcards: [
          {
            id: 'mth00050-w8-fc14',
            question: String.raw`Điểm khác biệt duy nhất giữa **Thuật toán 2 (DFS)** và **Thuật toán 3 (BFS)** trong bài giảng Tuần 8 là gì?`,
            answer: String.raw`Ở Bước 3 khi chọn cạnh $(B, C) \in E$ ($B \in T, C \notin T$): **DFS** chọn sao cho **mức của $C$ trong $T$ lớn nhất**, còn **BFS** chọn sao cho **mức của $C$ trong $T$ nhỏ nhất**.`,
            tag: 'DFS vs BFS',
          },
          {
            id: 'mth00050-w8-fc15',
            question: String.raw`Chạy DFS và BFS từ đỉnh $A$ trên đồ thị chu trình $C_5$ ($A-B-C-D-E-A$, Trang 5) cho ra hai cây có chiều cao bằng bao nhiêu?`,
            answer: String.raw`**DFS** cho cây đường đi $A - B - C - D - E$ có chiều cao **$h = 4$**; **BFS** cho cây $2$ nhánh $A - B - C$ và $A - E - D$ có chiều cao **$h = 2$**.`,
            tag: 'Ví dụ PDF',
          },
          {
            id: 'mth00050-w8-fc16',
            question: String.raw`Trong quá trình chạy Thuật toán 2 (DFS) hoặc Thuật toán 3 (BFS), nếu $B \in T$ và $C \notin T$ thì mức dự kiến của $C$ khi thêm cạnh $(B, C)$ được tính thế nào?`,
            answer: String.raw`$\text{level}_T(C) = \text{level}_T(B) + 1$ (vì $B$ trở thành đỉnh cha của $C$ trong cây bao trùm $T$).`,
            tag: 'Công thức mức',
          },
          {
            id: 'mth00050-w8-fc17',
            question: String.raw`Vì sao ở Bước 3 của DFS/BFS không bao giờ được chọn cạnh $(B, C)$ có cả $B \in T$ và $C \in T$?`,
            answer: String.raw`Vì $T$ hiện đang liên thông nên đã có đường đi giữa $B$ và $C$ trong $T$; thêm cạnh $(B, C)$ sẽ lập tức **tạo chu trình**, phá hỏng tính chất cây.`,
            tag: 'Tính đúng đắn',
          },
          {
            id: 'mth00050-w8-fc18',
            question: String.raw`Trên đồ thị $8$ đỉnh của BT Trang 6, khi chạy BFS từ gốc $1$, mức của các đỉnh $1, 2, 3, 4, 5, 6, 7, 8$ và chiều cao của cây BFS là bao nhiêu?`,
            answer: String.raw`Mức các đỉnh: $1 \to 0$; $2 \to 1$; $3, 4, 5 \to 2$; $7, 8 \to 3$; $6 \to 4$. Chiều cao cây BFS luôn là **$h = 4$** (bất kể chọn $(4,7)$ hay $(5,7)$ ở bước nối đỉnh $7$).`,
            tag: 'Bài tập PDF',
          },
          {
            id: 'mth00050-w8-fc19',
            question: String.raw`Nếu $G$ có $n$ đỉnh và liên thông, vòng lặp Bước 2–3 của Thuật toán 1, DFS và BFS luôn thực hiện đúng bao nhiêu lần thêm cạnh?`,
            answer: String.raw`Đúng **$n - 1$ lần**, vì khởi đầu $T$ có $1$ đỉnh (gốc $A$) và mỗi lần lặp thêm đúng $1$ đỉnh mới cùng $1$ cạnh mới cho tới khi đủ $n$ đỉnh.`,
            tag: 'Số bước lặp',
          },
          {
            id: 'mth00050-w8-fc20',
            question: String.raw`Cây bao trùm đầu ra của DFS hoặc BFS xuất phát từ cùng một gốc $A$ có luôn duy nhất không?`,
            answer: String.raw`**Không nhất thiết duy nhất** nếu tại Bước 3 tồn tại nhiều cạnh $(B, C)$ cùng đạt mức lớn nhất (với DFS) hoặc cùng đạt mức nhỏ nhất (với BFS). Tuy nhiên, riêng với **BFS**, mức của mọi đỉnh trong cây luôn duy nhất (bằng khoảng cách ngắn nhất từ $A$).`,
            tag: 'Nhận xét',
          },
        ],
      },
    ],
  },
];
