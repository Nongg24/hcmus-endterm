import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';

export const BAA00102: Subject = {
  code: 'BAA00102',
  name: 'Kinh tế chính trị Mác - Lênin',
  shortName: 'KTCT',
  category: 'politics',
  accentColor: 'yellow',
  exam: EXAM_SCHEDULE.BAA00102,
  hasTheoryUploaded: false,
  chapters: [
    {
      id: 'baa00102-c1',
      number: 1,
      title: 'Học thuyết Giá trị thặng dư & Các đại lượng kinh tế cơ bản',
      topics: [
        {
          id: 'baa00102-c1-surplus-value',
          title: 'Hàng hóa Sức lao động, Giá trị thặng dư (m) & Tỷ suất lợi nhuận (p\')',
          summary:
            'Nắm bản chất hàng hóa sức lao động, phân biệt tư bản bất biến (c) và khả biến (v), các phương pháp sản xuất giá trị thặng dư và công thức tính m\', M, p\'.',
          keywords: [
            'giá trị thặng dư',
            'sức lao động',
            'tư bản bất biến',
            'tư bản khả biến',
            'tỷ suất giá trị thặng dư',
            'tỷ suất lợi nhuận',
            'cấu tạo hữu cơ',
            'tuyệt đối',
            'tương đối',
            'siêu ngạch',
          ],
          isSample: true,
          coreTheory: [
            {
              type: 'callout',
              variant: 'info',
              title: 'Dữ liệu mẫu kiểm thử UI (chưa nạp tài liệu lý thuyết gốc)',
              content:
                'Nội dung mẫu giúp kiểm thử trình bày bảng so sánh khái niệm kinh tế chính trị, công thức định lượng ($W, m\', p\'$) và chế độ ôn tập Flashcards.',
            },
            {
              type: 'bullets',
              title: 'Hai điều kiện để Sức lao động trở thành Hàng hóa',
              items: [
                '**Điều kiện 1 (Tự do về thân thể):** Người lao động có quyền sở hữu và tự do bán sức lao động của mình trong một thời gian nhất định.',
                '**Điều kiện 2 (Không có tư liệu sản xuất):** Người lao động không đủ tư liệu sản xuất để tự tổ chức sản xuất hàng hóa nên buộc phải bán sức lao động để tồn tại.',
                '**Đặc điểm giá trị sử dụng đặc biệt:** Khi sử dụng (tiêu dùng) hàng hóa sức lao động trong quá trình lao động, nó tạo ra **giá trị mới lớn hơn giá trị bản thân nó** — phần dôi ra chính là **giá trị thặng dư ($m$)**.',
              ],
            },
            {
              type: 'formula',
              title: 'Hệ thống công thức cốt lõi của Học thuyết Giá trị thặng dư',
              formula: String.raw`\begin{aligned}
W &= c + v + m, & m' &= \frac{m}{v} \times 100\% = \frac{t'}{t} \times 100\% \\
M &= m' \cdot V, & p' &= \frac{m}{c + v} \times 100\% = m' \cdot \frac{v}{c + v}
\end{aligned}`,
              condition: String.raw`$c$: tư bản bất biến; $v$: tư bản khả biến; $m$: giá trị thặng dư; $t'$: thời gian lao động thặng dư; $t$: thời gian lao động tất yếu; $c/v$: cấu tạo hữu cơ của tư bản.`,
            },
            {
              type: 'table',
              title: 'Phân biệt Tư bản bất biến ($c$) và Tư bản khả biến ($v$)',
              headers: ['Tiêu chí', 'Tư bản bất biến ($c$)', 'Tư bản khả biến ($v$)'],
              rows: [
                ['Hình thái tồn tại', 'Tư liệu sản xuất (máy móc, thiết bị, nhà xưởng, nguyên nhiên liệu)', 'Giá trị hàng hóa sức lao động (tiền công trả cho công nhân)'],
                ['Vai trò trong sản xuất $m$', 'Là **điều kiện** không thể thiếu, nhưng không trực tiếp tạo ra giá trị mới', 'Là **nguồn gốc trực tiếp** tạo ra giá trị mới ($v + m$)'],
                ['Sự biến đổi giá trị', 'Bảo toàn và chuyển nguyên vẹn (một phần hoặc toàn phần) vào sản phẩm mới', 'Biến đổi về lượng trong quá trình sản xuất (tăng từ $v$ thành $v + m$)'],
              ],
            },
            {
              type: 'table',
              title: 'So sánh 3 hình thức Giá trị thặng dư',
              headers: ['Hình thức', 'Biện pháp thực hiện', 'Tác động đến $t$ và $t\'$'],
              rows: [
                ['Giá trị thặng dư **tuyệt đối**', 'Kéo dài ngày lao động hoặc tăng cường độ lao động', 'Giữ nguyên $t$, kéo dài tổng ngày lao động $\\implies$ tăng $t\'$'],
                ['Giá trị thặng dư **tương đối**', 'Tăng năng suất lao động **xã hội** làm giảm giá trị tư liệu sinh hoạt', 'Giữ nguyên độ dài ngày lao động, rút ngắn $t \\implies$ tăng tương ứng $t\'$'],
                ['Giá trị thặng dư **siêu ngạch**', 'Tăng năng suất lao động **cá biệt** tại từng xí nghiệp (đổi mới công nghệ)', 'Giá trị cá biệt < Giá trị xã hội (hình thái biến tướng của $m$ tương đối)'],
              ],
            },
          ],
          intuitionAndThinking: {
            conceptIntuition: [
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Phân biệt nhanh $m\'$ (Tỷ suất giá trị thặng dư) và $p\'$ (Tỷ suất lợi nhuận)',
                content:
                  '[Gợi ý tư duy] Cả hai đều lấy tử số là $m$, nhưng khác nhau ở **mẫu số**: $m\' = m/v$ chỉ so $m$ với phần tư bản tạo ra nó ($v$), phản ánh **trình độ khai thác sức lao động**. Còn $p\' = m/(c+v)$ so $m$ với **toàn bộ tư bản ứng trước** ($K = c + v$), phản ánh **mức độ sinh lời của tổng vốn đầu tư**. Vì $c > 0$ nên luôn có $p\' < m\'$!',
              },
            ],
            derivations: [
              {
                type: 'bullets',
                title: 'Mối quan hệ suy diễn giữa $c/v$ và $p\'$',
                items: [
                  String.raw`Chia cả tử và mẫu của $p' = \frac{m}{c + v}$ cho $v$, ta thu được $p' = \frac{m/v}{c/v + 1} = \frac{m'}{c/v + 1}$.`,
                  String.raw`Hệ quả quan trọng hay ra trắc nghiệm: khi giữ nguyên $m'$, nếu cấu tạo hữu cơ $c/v$ **tăng lên** (tự động hóa, tăng tỷ trọng máy móc) thì tỷ suất lợi nhuận $p'$ có xu hướng **giảm xuống**.`,
                ],
              },
            ],
            patterns: [
              {
                signal:
                  'Câu hỏi trắc nghiệm hỏi: "Nguồn gốc trực tiếp tạo ra giá trị thặng dư là gì?" hoặc "Bộ phận tư bản nào biến đổi về lượng?".',
                method: 'Chọn ngay **Tư bản khả biến ($v$)** / **Lao động sống của công nhân làm thuê** (không chọn máy móc hay tư bản cố định).',
                note: 'Cẩn thận bẫy nhầm cặp **cố định / lưu động** (căn cứ phương thức chuyển giá trị) với cặp **bất biến / khả biến** (căn cứ vai trò tạo ra $m$).',
              },
              {
                signal:
                  'Đề cho tổng tư bản ứng trước $K$, cấu tạo hữu cơ $c/v$ và tỷ suất $m\'$, yêu cầu tính $W$ và $p\'$.',
                method: 'Giải hệ $c + v = K$ và $c/v = a/b$ để tách $c, v \\implies$ tính $m = m\' \\cdot v \\implies W = c + v + m$ và $p\' = m/K$.',
                note: 'Đọc kỹ xem máy móc có khấu hao từng phần hay chuyển hết giá trị trong 1 chu kỳ.',
              },
              {
                signal:
                  'Đề hỏi hình thức giá trị thặng dư nào là động lực trực tiếp thúc đẩy từng nhà tư bản cải tiến kỹ thuật và có tính tạm thời ở từng xí nghiệp nhưng phổ biến trong toàn xã hội.',
                method: 'Chọn ngay **Giá trị thặng dư siêu ngạch**.',
                note: 'Siêu ngạch gắn với năng suất **cá biệt**; tương đối gắn với năng suất **xã hội**.',
              },
            ],
          },
          workedExamples: [
            {
              id: 'baa00102-ex1-surplus-calc',
              title: 'Bài tập định lượng: Tính $c, v, m$, giá trị sản phẩm $W$ và tỷ suất lợi nhuận $p\'$',
              difficulty: 'basic',
              problem: String.raw`Một doanh nghiệp tư bản đầu tư tổng tư bản ứng trước $K = 500\,000\ \text{USD}$ với cấu tạo hữu cơ $c/v = 4/1$. Giả sử toàn bộ tư bản bất biến $c$ chuyển hết giá trị vào sản phẩm trong một chu kỳ sản xuất và tỷ suất giá trị thặng dư là $m' = 150\%$.
a) Xác định $c$, $v$, khối lượng giá trị thặng dư $m$ và tổng giá trị sản phẩm $W$.
b) Tính tỷ suất lợi nhuận $p'$ (trong điều kiện giá cả bằng giá trị) và so sánh với $m'$.`,
              thinkingSteps: [
                String.raw`Từ $K = c + v = 500\,000\ \text{USD}$ và tỷ lệ $c/v = 4/1$, chia tổng vốn thành $4 + 1 = 5$ phần bằng nhau để tìm ngay $v$ và $c$.`,
                String.raw`Từ định nghĩa $m' = \frac{m}{v} \times 100\%$, rút ra $m = m' \cdot v$.`,
                String.raw`Cộng cơ cấu giá trị hàng hóa $W = c + v + m$, sau đó tính $p' = \frac{m}{c + v} \times 100\%$ và kiểm tra bất đẳng thức $p' < m'$.`,
              ],
              solutionSteps: [
                {
                  type: 'formula',
                  title: 'a) Tách $c, v$ và tính $m, W$',
                  formula: String.raw`\begin{aligned}
\begin{cases} c + v = 500\,000 \\ c = 4v \end{cases} &\implies 5v = 500\,000 \implies v = 100\,000\ \text{USD},\quad c = 400\,000\ \text{USD} \\
m &= m' \cdot v = 1.50 \times 100\,000 = 150\,000\ \text{USD} \\
W &= c + v + m = 400\,000 + 100\,000 + 150\,000 = 650\,000\ \text{USD}
\end{aligned}`,
                },
                {
                  type: 'formula',
                  title: 'b) Tính tỷ suất lợi nhuận $p\'$',
                  formula: String.raw`p' = \frac{m}{c + v} \times 100\% = \frac{150\,000}{500\,000} \times 100\% = 30\%`,
                },
                {
                  type: 'text',
                  title: 'Nhận xét ý nghĩa kinh tế',
                  content: String.raw`Ta thấy $p' = 30\% < m' = 150\%$ đúng với quy luật: tỷ suất lợi nhuận luôn nhỏ hơn tỷ suất giá trị thặng dư vì $p'$ tính trên toàn bộ tư bản ứng trước ($c + v$), làm che khuất nguồn gốc thực sự của giá trị thặng dư từ $v$.`,
                },
              ],
              pitfalls: [
                'Nhân nhầm $m = m\' \\times K$ thay vì $m = m\' \\times v$ (lỗi sai bản chất kinh tế rất hay gặp!).',
                'Nhầm giá trị mới ($v + m = 250\\,000\\ \\text{USD}$) với tổng giá trị hàng hóa ($W = c + v + m = 650\\,000\\ \\text{USD}$).',
              ],
            },
          ],
          quickChecklist: [
            'Nêu đủ 2 điều kiện để sức lao động trở thành hàng hóa và 2 thuộc tính của hàng hóa sức lao động.',
            'Phân biệt rành mạch 2 cặp phạm trù: (Bất biến $c$ / Khả biến $v$) vs (Cố định $c_1$ / Lưu động $c_2 + v$).',
            'Phân biệt chính xác 3 phương pháp sản xuất giá trị thặng dư: tuyệt đối, tương đối, siêu ngạch.',
            'Thuộc và giải trơn tru bài tập tính $c, v, m, m\', M, W, p\'$.',
          ],
          flashcards: [
            {
              id: 'baa00102-fc1',
              question: 'Thuộc tính đặc biệt của giá trị sử dụng hàng hóa sức lao động là gì?',
              answer:
                'Trong quá trình tiêu dùng (lao động), nó không mất đi giá trị như hàng hóa thông thường mà còn tạo ra một lượng **giá trị mới lớn hơn giá trị bản thân nó** ($v + m > v$).',
              tag: 'Sức lao động',
            },
            {
              id: 'baa00102-fc2',
              question: 'Điểm khác nhau cốt lõi giữa chia tư bản thành $c, v$ và chia thành tư bản cố định, tư bản lưu động?',
              answer:
                'Chia **$c, v$** căn cứ vào **vai trò tạo ra giá trị thặng dư** ($v$ trực tiếp tạo $m$). Chia **cố định / lưu động** căn cứ vào **phương thức chu chuyển giá trị** vào sản phẩm (cố định $c_1$ chuyển từng phần qua khấu hao; lưu động $c_2 + v$ chuyển toàn bộ trong một chu kỳ).',
              tag: 'Phân loại tư bản',
            },
            {
              id: 'baa00102-fc3',
              question: 'Phân biệt Giá trị mới và Tổng giá trị hàng hóa?',
              answer:
                'Tổng giá trị hàng hóa là $W = c + v + m$; trong đó $c$ là giá trị cũ (lao động quá khứ chuyển sang), còn **$v + m$** là **giá trị mới** do lao động sống của công nhân tạo ra.',
              tag: 'Công thức',
            },
            {
              id: 'baa00102-fc4',
              question: 'Vì sao nói giá trị thặng dư siêu ngạch là "hình thái biến tướng của giá trị thặng dư tương đối"?',
              answer:
                'Vì cả hai đều dựa trên cơ sở **tăng năng suất lao động** (khác ở chỗ siêu ngạch dựa trên năng suất **cá biệt**, khi công nghệ lan rộng toàn xã hội sẽ trở thành giá trị thặng dư tương đối).',
              tag: 'Giá trị thặng dư',
            },
            {
              id: 'baa00102-fc5',
              question: 'Khi $m\'$ không đổi mà cấu tạo hữu cơ $c/v$ tăng lên thì $p\'$ thay đổi thế nào?',
              answer:
                'Vì $p\' = \\frac{m\'}{c/v + 1}$, khi $c/v$ tăng thì mẫu số tăng, do đó tỷ suất lợi nhuận $p\'$ **giảm xuống**.',
              tag: 'Lợi nhuận',
            },
          ],
        },
      ],
    },
  ],
};
