import type { Chapter } from '../../types/exam';

export const mth00044Part4Chapters: Chapter[] = [
  {
    id: 'MTH00044-c4',
    number: 4,
    title: 'Thống kê mô tả',
    topics: [
      {
        id: 'MTH00044-c4-t1',
        title: 'Các khái niệm cơ bản: Biến, Dữ liệu, Tổng thể, Mẫu & Phân ngành Thống kê',
        summary:
          'Hệ thống hóa các khái niệm nền tảng của thống kê theo slide Chương 4 (Nguyễn Thị Hiên): biến định tính/định lượng (rời rạc, liên tục), dữ liệu, tổng thể (N), mẫu (n), tham số và thống kê, phương pháp chọn mẫu ngẫu nhiên đơn giản, phân biệt thống kê mô tả và thống kê suy luận.',
        keywords: [
          'biến định tính',
          'biến định lượng',
          'biến rời rạc',
          'biến liên tục',
          'tập dữ liệu',
          'tổng thể',
          'mẫu',
          'tham số',
          'thống kê',
          'chọn mẫu ngẫu nhiên đơn giản',
          'thống kê mô tả',
          'thống kê suy luận',
          'ước lượng',
          'kiểm định giả thuyết',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Biến (Variable) và Dữ liệu (Data)',
            items: [
              String.raw`**Biến (Variable):** Một đặc trưng thay đổi từ người hay vật, hiện tượng này sang vật, hiện tượng khác. Biến gồm hai loại: **biến định tính** (*qualitative variable*) và **biến định lượng** (*quantitative variable*).`,
              String.raw`**Biến định tính:** Biểu diễn tính chất của đặc trưng mà nó thể hiện, có tác dụng phân loại. *Ví dụ:* nhóm máu ($\text{A, B, AB, O}$), giới tính (nam, nữ),...`,
              String.raw`**Biến định lượng:** Biểu diễn độ lớn của đặc trưng mà nó thể hiện. *Ví dụ:* chiều cao, cân nặng, thời gian,... Biến định lượng gồm hai loại: **biến rời rạc** (*discrete variable*) và **biến liên tục** (*continuous variable*).`,
              String.raw`**Biến rời rạc:** Thông thường liên quan đến bài toán **đếm** số các phần tử của một tổng thể. *Ví dụ:* số sản phẩm hỏng trong $1$ lô hàng, số con trong $1$ gia đình, số cuộc điện thoại đến tổng đài trong $1$ giờ,...`,
              String.raw`**Biến liên tục:** Liên quan đến sự **đo đạc**. *Ví dụ:* cân nặng của $1$ sản phẩm, chiều cao của $1$ cái cây, cường độ dòng điện, nhiệt độ,...`,
              String.raw`**Dữ liệu (Data):** Các giá trị của một biến. Tập hợp tất cả những quan trắc cho một biến cụ thể được gọi là một **tập dữ liệu** (*Data set*).`,
            ],
          },
          {
            type: 'diagram',
            title: 'Sơ đồ phân loại Biến (Theo Slide 4)',
            mermaid: `flowchart TD
    V["Biến (Variable)"] --> Qual["Biến định tính (Qualitative)"]
    V --> Quant["Biến định lượng (Quantitative)"]
    Quant --> Disc["Biến rời rạc (Discrete) — Đếm"]
    Quant --> Cont["Biến liên tục (Continuous) — Đo đạc"]`,
          },
          {
            type: 'bullets',
            title: '2. Tổng thể (Population), Mẫu (Sample), Tham số & Thống kê',
            items: [
              String.raw`**Tổng thể (Population):** Tập hợp tất cả những phần tử mang đặc trưng quan tâm hay cần nghiên cứu. Ký hiệu kích thước tổng thể là $N$. *Ví dụ:* số cử tri đăng ký đi bầu cử; thu nhập của các hộ gia đình trong thành phố; điểm trung bình của tất cả sinh viên trong một trường đại học.`,
              String.raw`**Lý do không khảo sát toàn bộ tổng thể:** (1) Số phần tử của tổng thể rất lớn; (2) Thời gian và kinh phí không cho phép; (3) Có thể làm hư hại các phần tử của tổng thể. Do đó ta chỉ thực hiện nghiên cứu trên các mẫu được chọn ra từ tổng thể.`,
              String.raw`**Mẫu (Sample):** Là một tập con được chọn ra từ tổng thể. Ký hiệu cỡ mẫu là $n$.`,
              String.raw`**Tham số (Parameter):** Là một đặc trưng cụ thể tính từ dữ liệu của **tổng thể** (thường ký hiệu bằng chữ Hy Lạp như $\mu, \sigma^2, \sigma, p$).`,
              String.raw`**Thống kê (Statistic):** Là một đặc trưng cụ thể tính từ dữ liệu của **mẫu** (thường ký hiệu bằng chữ Latin như $\bar{X}, S^2, S, \hat{P}$).`,
            ],
          },
          {
            type: 'table',
            title: 'Bảng đối chiếu Tổng thể (Tham số) và Mẫu (Thống kê)',
            headers: ['Tiêu chí', 'Tổng thể (Population)', 'Mẫu (Sample)'],
            rows: [
              ['Bản chất', 'Tập hợp toàn bộ phần tử cần nghiên cứu', 'Tập con được chọn ra từ tổng thể'],
              ['Kích thước', String.raw`$N$`, String.raw`$n$ (cỡ mẫu)`],
              ['Đặc trưng tính được', '**Tham số** (Parameter)', '**Thống kê** (Statistic)'],
              ['Trung bình', String.raw`$\mu$`, String.raw`$\bar{X}$ (hoặc $\bar{x}$)`],
              ['Phương sai & Độ lệch chuẩn', String.raw`$\sigma^2,\; \sigma$`, String.raw`$S^2,\; S$ (hoặc $s^2,\; s$)`],
              ['Tỷ lệ', String.raw`$p$`, String.raw`$\hat{P}$ (hoặc $\hat{p}$)`],
            ],
          },
          {
            type: 'bullets',
            title: '3. Chọn mẫu ngẫu nhiên & Phương pháp chọn mẫu ngẫu nhiên đơn giản',
            items: [
              String.raw`**3 điều kiện của một mẫu ngẫu nhiên (Random sample) cỡ $n$:** (1) Mỗi phần tử trong tổng thể phải được chọn ngẫu nhiên và độc lập; (2) Mỗi phần tử trong tổng thể có khả năng được chọn như nhau (xác suất được chọn bằng nhau); (3) Mọi mẫu cỡ $n$ cũng có cùng khả năng được chọn từ tổng thể.`,
              String.raw`**Phương pháp chọn mẫu ngẫu nhiên đơn giản (Simple random sampling):** Đánh số các phần tử của tổng thể từ $1$ đến $N$ và lập các phiếu đánh số tương ứng; trộn đều các phiếu, sau đó **chọn có hoàn lại** $n$ phiếu. Các phần tử của tổng thể có số thứ tự trong phiếu lấy ra sẽ được chọn làm mẫu.`,
            ],
          },
          {
            type: 'table',
            title: '4. Phân biệt Thống kê mô tả và Thống kê suy luận',
            headers: ['Phân ngành', 'Định nghĩa theo giáo trình', 'Nội dung / Bài toán chính'],
            rows: [
              [
                '**Thống kê mô tả** (Descriptive statistics)',
                'Quá trình thu thập, tổng hợp và xử lý dữ liệu để biến đổi dữ liệu thành thông tin.',
                '• Thu thập dữ liệu (khảo sát, đo đạc,...)\n• Biểu diễn dữ liệu (bảng tần số, đồ thị)\n• Tổng hợp dữ liệu (trung bình mẫu, phương sai mẫu, trung vị,...)',
              ],
              [
                '**Thống kê suy luận** (Inferential statistics)',
                'Quá trình rút ra kết luận hoặc đưa ra quyết định về một tổng thể dựa vào kết quả nghiên cứu từ mẫu; xử lý thông tin từ thống kê mô tả để dự đoán (predictions), dự báo (forecasts) và ước lượng (estimations).',
                '• **Ước lượng:** VD ước lượng tỷ lệ sản phẩm kém chất lượng trong 1 nhà máy; ước lượng trọng lượng trung bình.\n• **Kiểm định giả thuyết:** VD kiểm định khẳng định trọng lượng trung bình của 1 sản phẩm là $20\\,\\text{kg}$.',
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Quy tắc chữ P–S và Hy Lạp–Latin để không bao giờ nhầm Tham số với Thống kê',
              content: String.raw`[Gợi ý tư duy] Nhớ cặp chữ cái đầu tiếng Anh: **P**opulation $\leftrightarrow$ **P**arameter (Tổng thể $\leftrightarrow$ Tham số, hằng số cố định nhưng thường chưa biết, ký hiệu chữ Hy Lạp $\mu, \sigma, p$) và **S**ample $\leftrightarrow$ **S**tatistic (Mẫu $\leftrightarrow$ Thống kê, biến ngẫu nhiên thay đổi theo từng lần lấy mẫu, ký hiệu chữ Latin $\bar{X}, S, \hat{P}$).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Phân biệt nhanh Rời rạc và Liên tục',
              content: String.raw`[Gợi ý tư duy] Hãy tự hỏi: ta dùng **máy đếm** hay **thước đo**? Nếu đếm được $0, 1, 2, \dots$ (không thể có $2.37$ cuộc gọi) thì là **rời rạc**. Nếu dùng thước, cân, đồng hồ, nhiệt kế (giữa hai giá trị bất kỳ luôn có thể đo chi tiết hơn nữa, như $165.24\,\text{cm}$) thì là **liên tục**.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Tại sao chọn mẫu ngẫu nhiên đơn giản trong giáo trình nhấn mạnh "chọn có hoàn lại"?',
              content: String.raw`[Gợi ý tư duy] Khi rút có hoàn lại $n$ phiếu từ $N$ phần tử, các quan trắc $X_1, X_2, \dots, X_n$ đảm bảo **độc lập** và có **cùng phân phối** (i.i.d.) với biến gốc $X$ của tổng thể — đây chính là giả thiết nền tảng để áp dụng các định lý phân phối mẫu ở cuối Chương 4 và bài toán ước lượng ở Chương 5.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề hỏi phân loại biến (nhóm máu, giới tính, xếp loại, màu sắc vs số sản phẩm lỗi, số con vs chiều cao, cân nặng, nhiệt độ, thời gian).',
              method: 'Phân loại theo cây 2 tầng: (1) Định tính (nhãn/phân loại) hay Định lượng (số đo độ lớn); (2) Nếu Định lượng thì xét đếm được (rời rạc) hay đo đạc trên khoảng liên tục (liên tục).',
              note: 'Số thứ tự hoặc mã số sinh viên tuy viết bằng chữ số nhưng chỉ để phân loại nên vẫn là biến định tính.',
            },
            {
              signal: 'Đề cho câu phát biểu về toàn bộ đối tượng ("tất cả sinh viên", "toàn bộ lô hàng") vs một nhóm được khảo sát ("chọn ngẫu nhiên 50 sinh viên").',
              method: 'Đại lượng gắn với toàn bộ đối tượng là **tham số** của tổng thể; đại lượng tính từ nhóm khảo sát là **thống kê** của mẫu.',
            },
            {
              signal: 'Đề yêu cầu phân biệt nhiệm vụ thống kê mô tả và thống kê suy luận.',
              method: 'Chỉ tóm tắt, lập bảng, vẽ biểu đồ, tính $\\bar{x}, s^2$ trên mẫu đã thu $\\to$ **Thống kê mô tả**. Dùng kết quả mẫu để suy rộng, ước lượng hoặc kiểm định giả thuyết về tổng thể $\\to$ **Thống kê suy luận**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c4-ex1',
            title: 'Nhận diện loại biến, tổng thể, mẫu, tham số, thống kê & phân ngành thống kê (Tổng hợp Slides 3–10)',
            difficulty: 'basic',
            problem: String.raw`Xét các tình huống thực tế trích từ bài giảng Chương 4:
a) Phân loại các biến sau thành biến định tính, biến định lượng rời rạc hoặc biến định lượng liên tục: (1) Nhóm máu ($\text{A, B, AB, O}$); (2) Số sản phẩm hỏng trong $1$ lô hàng; (3) Chiều cao của sinh viên; (4) Số cuộc điện thoại đến tổng đài trong $1$ giờ; (5) Nhiệt độ ngoài trời.
b) Một trường đại học muốn biết điểm trung bình của tất cả sinh viên trong trường, nhưng do số sinh viên rất lớn nên chỉ chọn ngẫu nhiên $100$ sinh viên để tính điểm trung bình là $7.45$. Hãy xác định tổng thể, mẫu, tham số và thống kê.
c) Hãy cho biết mỗi công việc sau thuộc **thống kê mô tả** hay **thống kê suy luận**: (i) Lập bảng tần số và tính trung bình mẫu thời gian tự học của $90$ sinh viên; (ii) Kiểm định khẳng định trọng lượng trung bình của $1$ sản phẩm trong nhà máy là $20\,\text{kg}$.`,
            thinkingSteps: [
              'Câu (a): Xác định mỗi đặc trưng dùng để phân loại (định tính) hay đo độ lớn (định lượng); với định lượng thì phân biệt đếm (rời rạc) hay đo đạc (liên tục).',
              'Câu (b): Đối chiếu định nghĩa Tổng thể (toàn bộ đối tượng quan tâm), Mẫu (tập con được chọn), Tham số (đặc trưng của tổng thể) và Thống kê (đặc trưng tính từ mẫu).',
              'Câu (c): Kiểm tra xem công việc chỉ dừng ở tổng hợp dữ liệu mẫu (mô tả) hay rút ra kết luận/quyết định về tổng thể (suy luận).',
            ],
            solutionSteps: [
              {
                type: 'bullets',
                title: 'a) Phân loại các biến',
                items: [
                  String.raw`(1) Nhóm máu ($\text{A, B, AB, O}$): **Biến định tính** (chỉ phân loại tính chất, không có độ lớn số học).`,
                  String.raw`(2) Số sản phẩm hỏng trong $1$ lô hàng: **Biến định lượng rời rạc** (thu được từ phép đếm $0, 1, 2, \dots$).`,
                  String.raw`(3) Chiều cao của sinh viên: **Biến định lượng liên tục** (thu được từ phép đo đạc).`,
                  String.raw`(4) Số cuộc điện thoại đến tổng đài trong $1$ giờ: **Biến định lượng rời rạc** (bài toán đếm).`,
                  String.raw`(5) Nhiệt độ ngoài trời: **Biến định lượng liên tục** (bài toán đo đạc).`,
                ],
              },
              {
                type: 'bullets',
                title: 'b) Xác định Tổng thể, Mẫu, Tham số và Thống kê',
                items: [
                  '**Tổng thể:** Tất cả các sinh viên của trường đại học đó (kích thước $N$).',
                  String.raw`**Mẫu:** Nhóm $100$ sinh viên được chọn ngẫu nhiên để khảo sát (cỡ mẫu $n = 100$).`,
                  String.raw`**Tham số:** Điểm trung bình thực sự $\mu$ của **tất cả** sinh viên trong trường (chưa biết).`,
                  String.raw`**Thống kê:** Điểm trung bình mẫu $\bar{x} = 7.45$ tính trên $100$ sinh viên được chọn.`,
                ],
              },
              {
                type: 'bullets',
                title: 'c) Phân loại Thống kê mô tả và Thống kê suy luận',
                items: [
                  String.raw`(i) Lập bảng tần số và tính trung bình mẫu trên $90$ sinh viên là **thống kê mô tả** (biểu diễn và tổng hợp dữ liệu mẫu thành thông tin).`,
                  String.raw`(ii) Kiểm định khẳng định trọng lượng trung bình của sản phẩm là $20\,\text{kg}$ là **thống kê suy luận** (bài toán kiểm định giả thuyết để đưa ra quyết định về tổng thể dựa trên dữ liệu mẫu).`,
                ],
              },
            ],
            pitfalls: [
              'Nhầm giá trị $7.45$ là tham số: vì $7.45$ chỉ tính trên $100$ sinh viên trong mẫu nên nó là **thống kê** (giá trị ước lượng cho tham số $\\mu$).',
              'Nhầm biến rời rạc với biến định tính: số sản phẩm hỏng vẫn là biến **định lượng** (có ý nghĩa độ lớn, cộng trừ trung bình được), chỉ là rời rạc chứ không phải định tính.',
            ],
          },
        ],
        quickChecklist: [
          'Phân biệt rõ 3 nhóm biến: định tính, định lượng rời rạc (đếm) và định lượng liên tục (đo đạc).',
          'Nắm vững 3 lý do thực tế phải nghiên cứu trên mẫu thay vì toàn bộ tổng thể.',
          'Phân biệt chính xác cặp khái niệm Tổng thể ($N$, tham số) và Mẫu ($n$, thống kê).',
          'Nhớ 3 điều kiện của mẫu ngẫu nhiên và cách chọn mẫu ngẫu nhiên đơn giản (có hoàn lại).',
          'Phân biệt rõ chức năng của thống kê mô tả và 2 bài toán chính của thống kê suy luận (ước lượng, kiểm định giả thuyết).',
        ],
        flashcards: [
          {
            id: 'mth00044-c4-fc1',
            question: 'Biến định lượng được chia thành những loại nào và dấu hiệu nhận biết mỗi loại?',
            answer:
              'Gồm **biến rời rạc** (liên quan đến bài toán đếm: số sản phẩm hỏng, số con, số cuộc gọi) và **biến liên tục** (liên quan đến sự đo đạc: chiều cao, cân nặng, nhiệt độ, cường độ dòng điện).',
            tag: 'Khái niệm cơ bản',
          },
          {
            id: 'mth00044-c4-fc2',
            question: 'Sự khác nhau giữa Tham số (Parameter) và Thống kê (Statistic)?',
            answer:
              '**Tham số** là đặc trưng cụ thể của **tổng thể** (VD: $\\mu, \\sigma^2, p$); còn **thống kê** là đặc trưng cụ thể được tính từ dữ liệu của **mẫu** (VD: $\\bar{X}, S^2, \\hat{P}$).',
            tag: 'Tổng thể & Mẫu',
          },
          {
            id: 'mth00044-c4-fc3',
            question: 'Một mẫu ngẫu nhiên cỡ $n$ phải thỏa mãn 3 điều kiện nào?',
            answer:
              '(1) Mỗi phần tử được chọn ngẫu nhiên và độc lập; (2) Mỗi phần tử trong tổng thể có xác suất được chọn bằng nhau; (3) Mọi mẫu cỡ $n$ đều có cùng khả năng được chọn từ tổng thể.',
            tag: 'Chọn mẫu',
          },
          {
            id: 'mth00044-c4-fc4',
            question: 'Thống kê suy luận gồm hai bài toán cơ bản nào?',
            answer:
              'Gồm **Ước lượng** (ước lượng điểm, ước lượng khoảng cho tham số tổng thể) và **Kiểm định giả thuyết** (kiểm định các khẳng định về tham số tổng thể dựa trên mẫu).',
            tag: 'Phân ngành',
          },
        ],
      },
      {
        id: 'MTH00044-c4-t2',
        title: 'Mô tả dữ liệu bằng bảng & đồ thị: Phân phối tần số, Histogram, Stem-and-Leaf & Scatter Plot',
        summary:
          'Cách tổ chức dữ liệu thô thành bảng phân phối tần số và biểu diễn trực quan qua đồ thị tổ chức tần số (Histogram), nhận biết hình dạng phân phối (đối xứng, lệch phải/trái, 9 dạng chuẩn), đồ thị Stem-and-Leaf (đơn vị hàng chục & hàng trăm có làm tròn) và đồ thị phân tán Scatter plot.',
        keywords: [
          'phân phối tần số',
          'bảng tần số',
          'tần suất',
          'histogram',
          'đồ thị tổ chức tần số',
          'đối xứng',
          'bất đối xứng',
          'lệch phải',
          'lệch trái',
          'stem-and-leaf',
          'đồ thị phân tán',
          'scatter plot',
        ],
        coreTheory: [
          {
            type: 'bullets',
            title: '1. Tổ chức dữ liệu và Phân phối tần số (Frequency Distribution)',
            items: [
              'Đưa ra quyết định từ dữ liệu dạng thô thường khó, do vậy cần tổ chức lại dữ liệu dưới hai dạng: **Bảng** và **Đồ thị** (loại đồ thị phụ thuộc vào biến được tổng hợp).',
              'Các dạng đồ thị quan trọng thường dùng: biểu đồ đường (*line chart*), đồ thị tổ chức tần số (*histogram*), đồ thị *stem-and-leaf*, đồ thị phân tán (*scatter plot*).',
              '**Phân phối tần số** là một danh sách hoặc bảng chứa các khoảng được phân nhóm theo dữ liệu quan trắc và các **tần số** tương ứng của dữ liệu nằm bên trong từng khoảng.',
              '**Mục đích:** Tổng hợp dữ liệu, biến đổi dữ liệu thô thành thông tin hữu ích hơn, và tạo cái nhìn trực quan để giải thích dữ liệu.',
            ],
          },
          {
            type: 'formula',
            title: 'Quy tắc xây dựng bảng phân phối tần số (Slide 13)',
            formula: String.raw`\text{Width} = \frac{x_{\max} - x_{\min}}{k}`,
            condition: String.raw`Mỗi nhóm có bề rộng bằng nhau; số khoảng $k$ tối thiểu là $5$ và không nhiều hơn $20$ (thực tế thường chọn từ $5$ đến $15$); các khoảng không trùng nhau (dạng $[a, b)$).`,
          },
          {
            type: 'bullets',
            title: '2. Histogram & Nguyên tắc chọn số khoảng (Slides 16–18)',
            items: [
              '**Đồ thị tổ chức tần số (Histogram):** Là đồ thị cột biểu diễn bảng phân phối tần số; **không có khoảng cách giữa các cột** vì trục hoành biểu diễn các khoảng liên tiếp của biến định lượng.',
              '**Cách chọn số khoảng và điểm cắt:** Là quá trình *"thử"* và *"sai"*, với mục tiêu tạo được một phân phối không quá *"lởm chởm"* (quá nhiều khoảng), không có nhiều đỉnh giả và không có dạng *"khối"* (quá ít khoảng), qua đó chỉ ra rõ sự biến thiên trong dữ liệu.',
            ],
          },
          {
            type: 'table',
            title: '3. Hình dạng của phân phối trên Histogram (Slides 19–21)',
            headers: ['Hình dạng phân phối', 'Đặc điểm nhận dạng'],
            rows: [
              ['**Đối xứng** (Symmetric)', 'Các giá trị quan trắc cân bằng xung quanh trung tâm (VD: *Bell shaped* hình chuông, *Triangular* hình tam giác, *Uniform / rectangular* hình chữ nhật đều).'],
              ['**Lệch dương / Lệch phải** (Positively / Right skewed)', 'Đỉnh nằm về phía trái, phần **đuôi kéo dài sang bên phải** (về phía các giá trị lớn).'],
              ['**Lệch âm / Lệch trái** (Negatively / Left skewed)', 'Đỉnh nằm về phía phải, phần **đuôi kéo dài sang bên trái** (về phía các giá trị nhỏ).'],
              ['**Các dạng đặc biệt khác (Slide 21)**', '*Reverse J shaped* (chữ J ngược), *J shaped* (chữ J), *Bimodal* (2 đỉnh), *Multimodal* (đa đỉnh).'],
            ],
          },
          {
            type: 'bullets',
            title: '4. Đồ thị Stem-and-Leaf và Đồ thị phân tán (Scatter Plot) (Slides 22–28)',
            items: [
              '**Đồ thị Stem-and-Leaf (Nhánh và Lá):** Phương pháp đơn giản để nhận biết chi tiết hình dạng phân phối trong một tập dữ liệu mà vẫn giữ nguyên thông tin từng chữ số.',
              '**Phương pháp vẽ:** Sắp xếp dữ liệu theo thứ tự tăng dần; chia mỗi giá trị thành hai phần: phần thứ nhất gồm các chữ số dẫn đầu gọi là **nhánh (stem)** và phần thứ hai là chữ số đuôi gọi là **lá (leaf)**.',
              '**Trường hợp dữ liệu có 3–4 chữ số (Slides 25–26):** Dùng đơn vị hàng trăm cho *stem*, **làm tròn chữ số hàng chục để làm *leaf*** (VD: $613 \\to 6\\mid 1$; $776 \\to 7\\mid 8$; $1224 \\to 12\\mid 2$).',
              String.raw`**Đồ thị phân tán (Scatter plot):** Được sử dụng để xác định mối liên hệ (tương quan tuyến tính dương/âm, phi tuyến hoặc không tương quan) giữa hai biến $X$ và $Y$.`,
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Cách nhớ chiều "Lệch phải" hay "Lệch trái" không bao giờ bị ngược',
              content: String.raw`[Gợi ý tư duy] Rất nhiều sinh viên nhìn **đỉnh** cao ở bên trái rồi gọi nhầm là lệch trái — ĐÓ LÀ SAI! Tên gọi độ lệch luôn gọi theo phía **cái đuôi kéo dài** (skew = kéo giãn): đuôi kéo dài về phía dương (bên phải) là **lệch phải / lệch dương** (*Positively skewed*); đuôi kéo dài về phía âm (bên trái) là **lệch trái / lệch âm** (*Negatively skewed*).`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Stem-and-Leaf thực chất là một Histogram xoay ngang $90^\\circ$',
              content: String.raw`[Gợi ý tư duy] Nếu bạn xoay bảng Stem-and-Leaf ngược chiều kim đồng hồ $90^\circ$, độ dài các hàng *Leaves* chính là chiều cao các cột *Histogram*, nhưng ưu điểm lớn hơn của Stem-and-Leaf là bạn vẫn đọc lại được từng giá trị cụ thể và tìm nhanh trung vị, tứ phân vị.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Quan hệ giữa Tần số ($f_i$) và Tần suất ($r_i$)',
              content: String.raw`Với cỡ mẫu $n$ và $k$ khoảng không giao nhau phủ kín dữ liệu, tần suất của khoảng thứ $i$ là $r_i = \frac{f_i}{n}$, luôn thỏa $\sum_{i=1}^{k} f_i = n$ và $\sum_{i=1}^{k} r_i = 1.00$. Việc chọn nửa khoảng $[a, b)$ ("từ $a$ đến dưới $b$") đảm bảo mỗi điểm nằm đúng ở biên (như giá trị $30$) chỉ rơi vào **duy nhất một khoảng** $[30, 40)$, không bị đếm trùng.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho một dãy số liệu thô và yêu cầu lập bảng phân phối tần số (và tần suất).',
              method: 'Thực hiện đúng 6 bước Slide 15: (1) Sắp tăng; (2) Tính $\\text{Range} = x_{\\max} - x_{\\min}$; (3) Chọn số khoảng $k \\in [5, 15]$; (4) Tính bề rộng $\\approx \\text{Range}/k$ và làm tròn đẹp; (5) Chia các nửa khoảng $[a, b)$ không trùng nhau; (6) Đếm tần số $f_i$, tính tần suất $f_i/n$ và kiểm tra tổng $= n$ và $1.00$.',
            },
            {
              signal: 'Đề yêu cầu vẽ đồ thị Stem-and-Leaf cho dữ liệu 2 chữ số hoặc 3–4 chữ số.',
              method: 'Sắp tăng dữ liệu trước; chọn đơn vị Stem (hàng chục cho số 2 chữ số, hoặc hàng chục/hàng trăm tùy độ trải dữ liệu); liệt kê các chữ số Leaf theo thứ tự tăng dần trên mỗi hàng và kiểm tra tổng số lá đúng bằng $n$.',
              note: 'Nếu có hàng trăm làm stem (VD dữ liệu từ 613 đến 1224), nhớ làm tròn chữ số hàng chục theo quy tắc chuẩn (Slide 25–26).',
            },
            {
              signal: 'Đề hỏi cần dùng biểu đồ gì để khảo sát mối liên hệ giữa hai biến định lượng $X$ và $Y$.',
              method: 'Chọn **đồ thị phân tán (Scatter plot)**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c4-ex2',
            title: 'Ví dụ 1 (Slides 14–17): Lập bảng phân phối tần số cho nhiệt độ 20 ngày mùa đông',
            difficulty: 'basic',
            problem: String.raw`Chọn ngẫu nhiên $20$ ngày mùa đông và đo nhiệt độ (đơn vị: Độ F) được số liệu như sau:
$$24,\; 35,\; 17,\; 21,\; 24,\; 37,\; 26,\; 46,\; 58,\; 30$$
$$32,\; 13,\; 12,\; 38,\; 41,\; 43,\; 44,\; 27,\; 53,\; 27$$
Hãy lập bảng phân phối tần số và tần suất cho số liệu này.`,
            thinkingSteps: [
              'Sắp xếp toàn bộ $n = 20$ giá trị theo thứ tự tăng dần và đếm đủ $20$ phần tử để tránh sót.',
              String.raw`Tính miền dữ liệu $\text{Range} = x_{\max} - x_{\min} = 58 - 12 = 46$.`,
              'Chọn số khoảng $k = 5$ (trong khung khuyến nghị $5$–$15$), suy ra bề rộng xấp xỉ $46/5 = 9.2$, làm tròn đẹp thành $10$.',
              'Xác định 5 nửa khoảng liên tiếp không giao nhau từ $[10, 20)$ đến $[50, 60)$, sau đó đếm tần số và chia cho $20$ để lấy tần suất.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1: Sắp xếp tăng dần và xác định khoảng chia',
                content: String.raw`Dữ liệu sắp tăng ($n = 20$): $12, 13, 17, 21, 24, 24, 26, 27, 27, 30, 32, 35, 37, 38, 41, 43, 44, 46, 53, 58$.
- Miền dữ liệu (Range): $58 - 12 = 46$.
- Chọn số khoảng: $k = 5$.
- Độ rộng mỗi khoảng: làm tròn $\frac{46}{5} = 9.2 \to 10$.
- Biên các khoảng: $[10, 20),\; [20, 30),\; [30, 40),\; [40, 50),\; [50, 60)$ (từ đầu dưới đến dưới đầu trên).`,
              },
              {
                type: 'table',
                title: 'Bước 2: Bảng phân phối tần số và tần suất',
                headers: ['Khoảng', 'Các giá trị thuộc khoảng', 'Tần số', 'Tần suất'],
                rows: [
                  ['$[10, 20)$', '$12, 13, 17$', '$3$', '$0.15$'],
                  ['$[20, 30)$', '$21, 24, 24, 26, 27, 27$', '$6$', '$0.30$'],
                  ['$[30, 40)$', '$30, 32, 35, 37, 38$', '$5$', '$0.25$'],
                  ['$[40, 50)$', '$41, 43, 44, 46$', '$4$', '$0.20$'],
                  ['$[50, 60)$', '$53, 58$', '$2$', '$0.10$'],
                  ['**Tổng**', '**20 quan trắc**', '**20**', '**1.00**'],
                ],
                content:
                  'Khi vẽ đồ thị tổ chức tần số (Histogram), 5 cột hình chữ nhật đặt sát nhau (không có khoảng cách giữa các cột) với chiều cao tương ứng $3, 6, 5, 4, 2$.',
              },
              {
                type: 'callout',
                variant: 'warning',
                title: 'Lưu ý lỗi đánh máy trên Slide 16 gốc',
                content:
                  'Trên Slide 16 gốc, dòng liệt kê dữ liệu sắp tăng có lỗi gõ nhầm số `43` thành `423`, tuy nhiên đề gốc ở Slide 14–15 và kết quả đếm tần số của khoảng $[40, 50)$ bằng $4$ đều ứng với giá trị đúng là $43$.',
              },
            ],
            pitfalls: [
              'Đặt giá trị biên $30$ vào nhầm khoảng $[20, 30)$ thay vì $[30, 40)$ (dấu ngoặc tròn `)` nghĩa là "dưới 30", không lấy $30$).',
              'Vẽ Histogram có khe hở giữa các cột như biểu đồ cột của biến định tính.',
            ],
          },
          {
            id: 'mth00044-c4-ex3',
            title: 'Ví dụ 2 (Slide 27) & Quy tắc Stem hàng trăm (Slides 25–26): Vẽ đồ thị Stem-and-Leaf',
            difficulty: 'basic',
            problem: String.raw`a) (**Ví dụ 2 — Slide 27**) Vẽ đồ thị *stem-and-leaf* cho tập dữ liệu gồm $25$ giá trị sau:
$$61,\; 63,\; 70,\; 71,\; 71,\; 81,\; 83,\; 84,\; 64,\; 65$$
$$65,\; 66,\; 84,\; 87,\; 73,\; 75,\; 92,\; 93,\; 77,\; 78$$
$$78,\; 88,\; 88,\; 95,\; 79$$
b) (**Minh họa Slides 25–26**) Giải thích cách ghi các số $613,\; 776,\; 1224$ khi dùng đơn vị hàng trăm cho *stem*.`,
            thinkingSteps: [
              'Câu (a): Đếm tổng số quan trắc ($n = 25$), sắp xếp tăng dần theo từng chục $60, 70, 80, 90$.',
              'Dùng chữ số hàng chục ($6, 7, 8, 9$) làm *Stem* và chữ số hàng đơn vị làm *Leaves* (giữ nguyên các giá trị lặp lại như $65, 65$ hay $71, 71$!).',
              'Câu (b): Với đơn vị hàng trăm làm *Stem*, chữ số hàng chục được làm tròn dựa theo chữ số hàng đơn vị để tạo *Leaf*.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'a) Sắp xếp dữ liệu tăng dần ($n = 25$)',
                content: String.raw`Dãy số đã sắp xếp:
$61, 63, 64, 65, 65, 66,\; 70, 71, 71, 73, 75, 77, 78, 78, 79,\; 81, 83, 84, 84, 87, 88, 88,\; 92, 93, 95$.`,
              },
              {
                type: 'table',
                title: 'Đồ thị Stem-and-Leaf hoàn chỉnh (Đơn vị Stem: hàng chục)',
                headers: ['Stem', 'Leaves', 'Số lượng lá'],
                rows: [
                  ['$6$', '$1\\; 3\\; 4\\; 5\\; 5\\; 6$', '$6$'],
                  ['$7$', '$0\\; 1\\; 1\\; 3\\; 5\\; 7\\; 8\\; 8\\; 9$', '$9$'],
                  ['$8$', '$1\\; 3\\; 4\\; 4\\; 7\\; 8\\; 8$', '$7$'],
                  ['$9$', '$2\\; 3\\; 5$', '$3$'],
                ],
                content:
                  'Kiểm tra tổng số lá: $6 + 9 + 7 + 3 = 25 = n$ (khớp chính xác, không bỏ sót hay trùng lặp).',
              },
              {
                type: 'bullets',
                title: 'b) Quy tắc Stem hàng trăm có làm tròn chữ số hàng chục (Slides 25–26)',
                items: [
                  String.raw`$613 \approx 610 \implies$ Stem $= 6$, Leaf $= 1$ (chữ số hàng đơn vị là $3 < 5$ nên giữ nguyên hàng chục là $1$).`,
                  String.raw`$776 \approx 780 \implies$ Stem $= 7$, Leaf $= 8$ (chữ số hàng đơn vị là $6 \ge 5$ nên làm tròn hàng chục từ $7$ lên $8$).`,
                  String.raw`$1224 \approx 1220 \implies$ Stem $= 12$, Leaf $= 2$ (hàng đơn vị là $4 < 5$ nên giữ nguyên hàng chục là $2$).`,
                ],
              },
            ],
            pitfalls: [
              'Bỏ bớt chữ số lặp lại trên hàng *Leaves*: ví dụ có hai giá trị $71$ thì bắt buộc phải ghi hai chữ số `1 1` trên nhánh `7`.',
              'Quên sắp xếp các chữ số *Leaves* theo thứ tự tăng dần từ trái sang phải trên từng dòng.',
            ],
          },
        ],
        quickChecklist: [
          'Thuộc công thức tính bề rộng khoảng $\\frac{x_{\\max} - x_{\\min}}{k}$ và khung số khoảng $5$–$20$ (thực tế $5$–$15$).',
          'Nhớ các khoảng trong bảng tần số phải liên tiếp, không trùng nhau và cột Histogram không có khe hở.',
          'Phân biệt đúng lệch phải (đuôi kéo sang phải) và lệch trái (đuôi kéo sang trái).',
          'Thành thạo vẽ Stem-and-Leaf (đủ số lá $= n$, giữ giá trị lặp, sắp tăng lá) và nhớ Scatter plot dùng cho 2 biến $(X, Y)$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c4-fc5',
            question: 'Số khoảng trong bảng phân phối tần số thường được chọn trong phạm vi nào?',
            answer:
              'Tối thiểu là $5$ khoảng và không nhiều hơn $20$ khoảng (trong thực hành thường chọn từ $5$ đến $15$ khoảng) để tránh phân phối quá "lởm chởm" hoặc dạng "khối".',
            tag: 'Phân phối tần số',
          },
          {
            id: 'mth00044-c4-fc6',
            question: 'Điểm đặc trưng về mặt hình vẽ của đồ thị Histogram là gì?',
            answer:
              'Các cột biểu diễn tần số/tần suất của từng khoảng nằm liền kề nhau, **không có khoảng cách giữa các cột**.',
            tag: 'Histogram',
          },
          {
            id: 'mth00044-c4-fc7',
            question: 'Khi nào phân phối gọi là lệch phải (Positively skewed) và khi nào gọi là lệch trái (Negatively skewed)?',
            answer:
              'Phân phối **lệch phải** khi phần đuôi kéo dài về phía bên phải (giá trị lớn); **lệch trái** khi phần đuôi kéo dài về phía bên trái (giá trị nhỏ).',
            tag: 'Hình dạng',
          },
          {
            id: 'mth00044-c4-fc8',
            question: 'Đồ thị phân tán (Scatter plot) được sử dụng cho mục đích gì?',
            answer:
              'Dùng để biểu diễn đồng thời các cặp quan trắc nhằm xác định **mối liên hệ** giữa hai biến $X$ và $Y$.',
            tag: 'Đồ thị',
          },
        ],
      },
      {
        id: 'MTH00044-c4-t3',
        title: 'Mô tả dữ liệu số: Các độ đo xu hướng trung tâm & Các độ đo sự biến thiên',
        summary:
          'Toàn bộ hệ thống công thức mô tả dữ liệu số (Slides 29–50): Trung bình (μ, x̄), Trung vị (Median), Mode, quan hệ Mean–Median theo độ lệch; Miền giá trị (Range), Miền phân vị (IQR) & Boxplot, công thức tìm vị trí Q1–Q2–Q3, Phương sai (σ², S² chia n−1), Độ lệch tiêu chuẩn (σ, S) và Hệ số biến thiên (CV).',
        keywords: [
          'trung bình mẫu',
          'trung vị',
          'median',
          'mode',
          'outliers',
          'miền giá trị',
          'range',
          'miền phân vị',
          'iqr',
          'boxplot',
          'phân vị',
          'phương sai mẫu',
          'độ lệch tiêu chuẩn',
          'hệ số biến thiên',
          'cv',
        ],
        coreTheory: [
          {
            type: 'diagram',
            title: 'Hệ thống các đại lượng Mô tả dữ liệu số (Theo Slide 29)',
            mermaid: `flowchart TD
    Root["Mô tả dữ liệu số"] --> C["Độ đo xu hướng trung tâm"]
    Root --> V["Độ đo sự biến thiên"]
    C --> C1["Trung bình (Mean)"]
    C --> C2["Trung vị (Median)"]
    C --> C3["Mode"]
    V --> V1["Miền giá trị (Range)"]
    V --> V2["Miền phân vị (IQR) & Boxplot"]
    V --> V3["Phương sai (Variance)"]
    V --> V4["Độ lệch tiêu chuẩn (Std Dev)"]
    V --> V5["Hệ số biến thiên (CV)"]`,
          },
          {
            type: 'formula',
            title: '1. Trung bình tổng thể (1) và Trung bình mẫu (2)',
            formula: String.raw`\mu = \frac{\sum_{i=1}^{N} x_i}{N} = \frac{x_1 + x_2 + \cdots + x_N}{N}, \qquad \bar{x} = \frac{\sum_{i=1}^{n} x_i}{n} = \frac{x_1 + x_2 + \cdots + x_n}{n}`,
            condition: String.raw`Trung bình **bị ảnh hưởng mạnh bởi điểm ngoại lai (outliers)** (Slide 32: thay $5 \to 10$ trong $\{1,2,3,4,5\}$ làm $\text{Mean}$ tăng từ $3$ lên $4$).`,
          },
          {
            type: 'formula',
            title: '2. Trung vị (Median) & Công thức vị trí phân vị $Q_1, Q_2, Q_3$ (Slides 33–34, 42)',
            formula: String.raw`\begin{aligned}
i &= \frac{n + 1}{2} \\
\text{Median} &= \begin{cases} x_i, & \text{khi } i \in \mathbb{Z} \ (n \text{ odd}) \\ \dfrac{x_{[i]} + x_{[i]+1}}{2}, & \text{khi } i \notin \mathbb{Z} \ (n \text{ even}) \end{cases}
\end{aligned}`,
            condition: String.raw`Dữ liệu phải sắp theo thứ tự tăng dần; $[i]$ là phần nguyên của $i$. Vị trí các tứ phân vị (Slide 42): $Q_1$ tại $0.25(n+1)$, $Q_2$ (trung vị) tại $0.5(n+1)$, $Q_3$ tại $0.75(n+1)$. Trung vị **không bị ảnh hưởng bởi outliers**.`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Ghi chú cách diễn đạt trên Slide 34',
            content: String.raw`Trên Slide 34, tác giả viết *"Nếu $i$ chẵn, trung vị $= x_i$; nếu $i$ lẻ, trung vị $= \frac{x_{[i]} + x_{[i]+1}}{2}$"* theo cách nói thông dụng trong tiếng Việt ("chẵn" nghĩa là số nguyên tròn không dư thập phân — ứng với $n$ lẻ; "lẻ" nghĩa là số bán nguyên có đuôi $.5$ — ứng với $n$ chẵn). Cần nhớ đúng bản chất: $i$ nguyên lấy $x_i$, $i$ có đuôi $.5$ lấy trung bình cộng $x_{[i]}$ và $x_{[i]+1}$.`,
          },
          {
            type: 'bullets',
            title: '3. Mode và Quy tắc chọn độ đo trung tâm tốt nhất (Slides 35–36)',
            items: [
              '**Mode:** Là giá trị thường xảy ra nhất (tần số lớn nhất); không bị ảnh hưởng bởi điểm ngoại lai; dùng được cho **cả dữ liệu dạng số lẫn dữ liệu phân loại**; có thể có nhiều mode hoặc **không tồn tại mode**.',
              '**Độ đo nào tốt nhất?** Trung bình luôn được sử dụng nếu không có outliers; Trung vị thường được dùng khi có outliers vì không bị kéo lệch bởi ngoại lai.',
              String.raw`**Quan hệ giữa Mean và Median theo hình dạng phân phối (Slide 36):** Lệch trái $\implies \text{Mean} < \text{Median}$; Đối xứng $\implies \text{Mean} = \text{Median}$; Lệch phải $\implies \text{Median} < \text{Mean}$.`,
            ],
          },
          {
            type: 'formula',
            title: '4. Miền giá trị (Range) và Miền phân vị (IQR — công thức 3) (Slides 38–41)',
            formula: String.raw`\text{Range} = x_{\max} - x_{\min}, \qquad \text{IQR} = Q_3 - Q_1`,
            condition: String.raw`Nhược điểm của Range: bỏ qua phân bố bên trong dữ liệu và rất nhạy với outliers. Boxplot biểu diễn $Q_1, Q_2, Q_3$ cùng hai râu ở mức $Q_1 - 1.5\,\text{IQR}$ và $Q_3 + 1.5\,\text{IQR}$ để nhận diện outliers.`,
          },
          {
            type: 'formula',
            title: '5. Phương sai (4)–(5) và Độ lệch tiêu chuẩn (6)–(7) (Slides 43–44)',
            formula: String.raw`\begin{aligned}
\sigma^2 &= \frac{\sum_{i=1}^{N} (x_i - \mu)^2}{N}, & \sigma &= \sqrt{\frac{\sum_{i=1}^{N} (x_i - \mu)^2}{N}} \\
S^2 &= \frac{\sum_{i=1}^{n} (X_i - \bar{X})^2}{n - 1}, & S &= \sqrt{\frac{\sum_{i=1}^{n} (X_i - \bar{X})^2}{n - 1}}
\end{aligned}`,
            condition: String.raw`Quy ước xuyên suốt slide HCMUS: phương sai mẫu $S^2$ chia cho $n - 1$ (bậc tự do). Độ lệch tiêu chuẩn có **cùng đơn vị đo với dữ liệu gốc**; độ lệch chuẩn càng nhỏ thì dữ liệu càng tập trung quanh trung bình (Slide 46–47).`,
          },
          {
            type: 'formula',
            title: '6. Hệ số biến thiên (Coefficient of Variation — công thức 8) (Slides 48–49)',
            formula: String.raw`\mathrm{CV} = \frac{S}{\bar{X}} \cdot 100\%`,
            condition: String.raw`Đơn vị tính bằng $\%$; đo sự biến thiên tương đối so với trung bình, dùng để so sánh độ phân tán của hai hay nhiều tập dữ liệu có thể khác đơn vị đo hoặc khác quy mô trung bình ($\bar{X} > 0$).`,
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao phân phối lệch phải lại có $\\text{Mean} > \\text{Median}$?',
              content: String.raw`[Gợi ý tư duy] Hãy nghĩ trung vị ($\text{Median}$) là **điểm chia đôi số lượng người**, còn trung bình ($\text{Mean}$) là **điểm cân bằng trọng lượng (tâm khối lượng)**. Khi phân phối lệch phải (có vài giá trị rất lớn ở đuôi phải, ví dụ thu nhập của vài tỷ phú), trung vị hầu như không nhúc nhích, còn trung bình bị kéo mạnh về phía đuôi phải $\implies \text{Mean} > \text{Median}$. Ngược lại, đuôi trái kéo trung bình xuống dưới trung vị.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao không thể dùng $S$ để so sánh biến thiên khi đơn vị hoặc quy mô khác nhau?',
              content: String.raw`[Gợi ý tư duy] Cùng độ lệch chuẩn $s = 5\text{ USD}$ (Slide 49): nếu cổ phiếu $A$ có giá trung bình $50\text{ USD}$ thì dao động $5\text{ USD}$ là $10\%$ giá trị, còn cổ phiếu $B$ giá trung bình $100\text{ USD}$ thì $5\text{ USD}$ chỉ là $5\%$. Chia $S$ cho $\bar{X}$ tạo ra đại lượng **không thứ nguyên** ($\mathrm{CV}$) giúp so sánh công bằng dù một bên tính bằng $\text{cm}$ và bên kia tính bằng $\text{kg}$!`,
            },
          ],
          derivations: [
            {
              type: 'formula',
              title: 'Công thức khai triển tính nhanh tổng bình phương độ lệch khi làm bài thi',
              formula: String.raw`\sum_{i=1}^{n} (x_i - \bar{x})^2 = \sum_{i=1}^{n} x_i^2 - n\bar{x}^2 = \sum_{i=1}^{n} x_i^2 - \frac{\left(\sum_{i=1}^{n} x_i\right)^2}{n}`,
              condition: String.raw`Với bảng tần số gồm $k$ giá trị $x_j$ có tần số $n_j$ ($\sum n_j = n$): $\bar{x} = \frac{1}{n}\sum_{j=1}^k n_j x_j$ và $s^2 = \frac{1}{n-1}\left(\sum_{j=1}^k n_j x_j^2 - n\bar{x}^2\right)$.`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho dữ liệu thô hoặc bảng tần số và yêu cầu "tính các thống kê mẫu".',
              method: 'Tính đầy đủ 2 nhóm: (1) Xu hướng trung tâm: $\\bar{x}$, Median ($Q_2$), Mode; (2) Sự biến thiên: Range, $Q_1, Q_3, \\text{IQR}$, phương sai mẫu $s^2$ (chia $n-1$), độ lệch chuẩn mẫu $s$, và hệ số biến thiên $\\mathrm{CV}$.',
              note: 'Bắt buộc dùng công thức chia $n - 1$ cho phương sai mẫu $s^2$ theo quy ước slide Chương 4 & 5.',
            },
            {
              signal: 'Đề yêu cầu so sánh mức độ biến động / rủi ro giữa hai tập dữ liệu có trung bình hoặc đơn vị đo khác nhau.',
              method: 'Tính và so sánh Hệ số biến thiên $\\mathrm{CV} = \\frac{s}{\\bar{x}} \\cdot 100\\%$; tập nào có $\\mathrm{CV}$ nhỏ hơn thì biến thiên ít hơn (ổn định hơn).',
            },
            {
              signal: 'Đề hỏi tìm điểm ngoại lai (outliers) bằng Boxplot.',
              method: 'Tìm $Q_1, Q_3$, tính $\\text{IQR} = Q_3 - Q_1$, lập hai ngưỡng $Q_1 - 1.5\\,\\text{IQR}$ và $Q_3 + 1.5\\,\\text{IQR}$; các quan trắc nằm ngoài đoạn này là điểm ngoại lai.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c4-ex4',
            title: 'Ví dụ Độ lệch chuẩn (Slide 45) & So sánh Hệ số biến thiên hai cổ phiếu (Slide 49)',
            difficulty: 'basic',
            problem: String.raw`a) (**Slide 45**) Tính trung bình mẫu $\bar{x}$ và độ lệch tiêu chuẩn mẫu $s$ cho dữ liệu mẫu $x_i$ ($n = 8$):
$$10,\; 12,\; 14,\; 15,\; 17,\; 18,\; 18,\; 24$$
b) (**Slide 49**) So sánh mức độ biến thiên của hai cổ phiếu:
- Cổ phiếu $A$: giá trung bình $\bar{x}_A = 50\text{ USD}$, độ lệch chuẩn $s_A = 5\text{ USD}$.
- Cổ phiếu $B$: giá trung bình $\bar{x}_B = 100\text{ USD}$, độ lệch chuẩn $s_B = 5\text{ USD}$.`,
            thinkingSteps: [
              'Câu (a): Tính tổng 8 giá trị chia $8$ để lấy $\\bar{x}$, sau đó tính đầy đủ tổng bình phương độ lệch của CẢ 8 quan trắc (chú ý có HAI giá trị $18$) rồi chia $n - 1 = 7$ và lấy căn bậc hai.',
              'Câu (b): Hai cổ phiếu có cùng độ lệch chuẩn $5\\text{ USD}$ nhưng giá trung bình khác nhau $\\implies$ dùng hệ số biến thiên $\\mathrm{CV} = \\frac{s}{\\bar{x}}\\cdot 100\\%$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Tính $\\bar{x}$ và độ lệch tiêu chuẩn mẫu $s$',
                formula: String.raw`\begin{aligned}
\bar{x} &= \frac{10 + 12 + 14 + 15 + 17 + 18 + 18 + 24}{8} = \frac{128}{8} = 16 \\
\sum_{i=1}^{8} (x_i - \bar{x})^2 &= (10-16)^2 + (12-16)^2 + (14-16)^2 + (15-16)^2 \\
&\quad + (17-16)^2 + (18-16)^2 + (18-16)^2 + (24-16)^2 \\
&= 36 + 16 + 4 + 1 + 1 + 4 + 4 + 64 = 130 \\
s &= \sqrt{\frac{130}{8 - 1}} = \sqrt{\frac{130}{7}} \approx 4.3095
\end{aligned}`,
              },
              {
                type: 'callout',
                variant: 'warning',
                title: 'Cảnh báo lỗi cộng trên Slide 45 gốc',
                content: String.raw`Trên Slide 45 gốc có ghi $s = \sqrt{\frac{126}{7}} = 4.2426$ do người soạn vô tình bỏ sót một số hạng $(18 - 16)^2 = 4$ khi cộng tổng $8$ bình phương độ lệch ($36+16+4+1+1+4+4+64 = 130$, không phải $126$). Khi trình bày bài làm, luôn kiểm tra đủ đúng $n = 8$ số hạng để thu kết quả chính xác $s = \sqrt{130/7} \approx 4.3095$.`,
              },
              {
                type: 'formula',
                title: 'b) So sánh Hệ số biến thiên $\\mathrm{CV}$ của hai cổ phiếu',
                formula: String.raw`\begin{aligned}
\mathrm{CV}_A &= \frac{s_A}{\bar{x}_A} \cdot 100\% = \frac{5}{50} \cdot 100\% = 10\% \\
\mathrm{CV}_B &= \frac{s_B}{\bar{x}_B} \cdot 100\% = \frac{5}{100} \cdot 100\% = 5\%
\end{aligned}`,
                condition: String.raw`Kết luận: Cả hai tập dữ liệu có cùng độ lệch chuẩn ($5\text{ USD}$), nhưng cổ phiếu $B$ có $\mathrm{CV}_B = 5\% < \mathrm{CV}_A = 10\%$ nên dữ liệu $B$ biến thiên ít hơn so với giá trị của nó.`,
              },
            ],
            pitfalls: [
              'Chia cho $n = 8$ thay vì $n - 1 = 7$ khi tính phương sai/độ lệch chuẩn mẫu.',
              'Kết luận hai cổ phiếu có độ biến thiên tương đương chỉ vì thấy $s_A = s_B = 5\\text{ USD}$.',
            ],
          },
          {
            id: 'mth00044-c4-ex5',
            title: 'Ví dụ 3 (Slide 50): Chiều cao của 15 sinh viên — Stem-and-Leaf & Các thống kê mẫu',
            difficulty: 'medium',
            problem: String.raw`Khảo sát chiều cao ($\text{cm}$) của $15$ sinh viên trong một lớp học thu được số liệu:
$$160,\; 165,\; 155,\; 162,\; 167,\; 145,\; 158,\; 170,\; 165,\; 155$$
$$158,\; 160,\; 170,\; 175,\; 169$$
a) Vẽ đồ thị Stem-and-Leaf.
b) Tính các thống kê mẫu.`,
            thinkingSteps: [
              'Sắp xếp $n = 15$ chiều cao theo thứ tự tăng dần; dùng chữ số hàng trăm và hàng chục ($14, 15, 16, 17$) làm Stem và chữ số hàng đơn vị làm Leaf.',
              'Vì $n = 15$, các vị trí phân vị $0.25(n+1) = 4$, $0.5(n+1) = 8$, $0.75(n+1) = 12$ đều là **số nguyên tròn**, đọc trực tiếp $x_4, x_8, x_{12}$!',
              'Tính $\\sum x_i$, $\\sum x_i^2$, sau đó suy ra $\\bar{x}$, $s^2 = \\frac{1}{n-1}(\\sum x_i^2 - n\\bar{x}^2)$, $s = \\sqrt{s^2}$, $\\mathrm{CV}$, Range, IQR và Mode.',
            ],
            solutionSteps: [
              {
                type: 'text',
                title: 'Bước 1: Sắp xếp tăng dần ($n = 15$)',
                content: String.raw`Dãy sắp tăng: $145,\; 155,\; 155,\; 158,\; 158,\; 160,\; 160,\; 162,\; 165,\; 165,\; 167,\; 169,\; 170,\; 170,\; 175$.`,
              },
              {
                type: 'table',
                title: 'a) Đồ thị Stem-and-Leaf (Stem: hàng chục, Leaf: hàng đơn vị)',
                headers: ['Stem', 'Leaves'],
                rows: [
                  ['$14$', '$5$'],
                  ['$15$', '$5\\; 5\\; 8\\; 8$'],
                  ['$16$', '$0\\; 0\\; 2\\; 5\\; 5\\; 7\\; 9$'],
                  ['$17$', '$0\\; 0\\; 5$'],
                ],
                content: 'Tổng số lá $= 1 + 4 + 7 + 3 = 15 = n$.',
              },
              {
                type: 'formula',
                title: 'b) Tính các độ đo trung tâm và phân vị',
                formula: String.raw`\begin{aligned}
\sum_{i=1}^{15} x_i &= 2434 \implies \bar{x} = \frac{2434}{15} \approx 162.2667 \\
\text{Pos}(Q_1) &= 0.25(15 + 1) = 4 \implies Q_1 = x_4 = 158 \\
\text{Pos}(Q_2) &= 0.5(15 + 1) = 8 \implies \text{Median} = Q_2 = x_8 = 162 \\
\text{Pos}(Q_3) &= 0.75(15 + 1) = 12 \implies Q_3 = x_{12} = 169
\end{aligned}`,
                condition: String.raw`Mode: có $5$ giá trị cùng xuất hiện nhiều nhất ($2$ lần) là $155, 158, 160, 165, 170$ (dữ liệu đa mode).`,
              },
              {
                type: 'formula',
                title: 'Tính các độ đo sự biến thiên',
                formula: String.raw`\begin{aligned}
\text{Range} &= 175 - 145 = 30, \qquad \text{IQR} = Q_3 - Q_1 = 169 - 158 = 11 \\
\sum_{i=1}^{15} x_i^2 &= 395772 \\
\sum_{i=1}^{15} (x_i - \bar{x})^2 &= 395772 - \frac{2434^2}{15} = \frac{12224}{15} \approx 814.9333 \\
s^2 &= \frac{12224 / 15}{15 - 1} = \frac{6112}{105} \approx 58.2095 \\
s &= \sqrt{58.2095} \approx 7.6295, \qquad \mathrm{CV} = \frac{7.6295}{162.2667}\cdot 100\% \approx 4.70\%
\end{aligned}`,
              },
            ],
            pitfalls: [
              'Làm tròn $\\bar{x} \\approx 162.3$ quá sớm rồi mới thế vào $\\sum x_i^2 - n\\bar{x}^2$ dễ gây sai số lớn ở $s^2$ (vì $n\\bar{x}^2$ rất lớn $\\approx 395000$!). Luôn giữ dạng phân số $\\frac{2434^2}{15}$ hoặc tối thiểu 4 chữ số thập phân.',
              'Quên trừ $1$ ở mẫu số của $s^2$ (phải chia $14$, không phải $15$).',
            ],
          },
          {
            id: 'mth00044-c4-ex6',
            title: 'Ví dụ 4 (Slide 50): Thời gian tự học của 90 sinh viên (Dữ liệu dạng bảng tần số)',
            difficulty: 'medium',
            problem: String.raw`Thời gian tự học của $90$ sinh viên của một trường đại học cho bởi bảng sau:
- Thời gian tự học ($x_j$): $1,\; 2,\; 3,\; 4,\; 5,\; 6$
- Số sinh viên ($n_j$): $7,\; 8,\; 17,\; 24,\; 20,\; 14$

Tính các thống kê mẫu.`,
            thinkingSteps: [
              'Lập thêm các dòng/cột phụ: tần số tích lũy $F_j$, tích $n_j x_j$ và tích $n_j x_j^2$, kiểm tra tổng $\\sum n_j = 90$.',
              'Dùng tần số tích lũy để đọc nhanh các vị trí phân vị $Q_1$ ($0.25 \\times 91 = 22.75$), $Q_2$ ($0.5 \\times 91 = 45.5$), $Q_3$ ($0.75 \\times 91 = 68.25$).',
              'Áp dụng công thức có trọng số $n_j$ để tính $\\bar{x}$, $s^2$, $s$, $\\mathrm{CV}$, $\\text{Range}$, $\\text{IQR}$ và Mode.',
            ],
            solutionSteps: [
              {
                type: 'table',
                title: 'Bước 1: Lập bảng tính trung gian ($n = 90$)',
                headers: ['$x_j$', '$n_j$', 'Tần số tích lũy', '$n_j x_j$', '$n_j x_j^2$'],
                rows: [
                  ['$1$', '$7$', '$7$', '$7$', '$7$'],
                  ['$2$', '$8$', '$15$', '$16$', '$32$'],
                  ['$3$', '$17$', '$32$', '$51$', '$153$'],
                  ['$4$', '$24$', '$56$', '$96$', '$384$'],
                  ['$5$', '$20$', '$76$', '$100$', '$500$'],
                  ['$6$', '$14$', '$90$', '$84$', '$504$'],
                  ['**Tổng**', '**90**', '—', '**354**', '**1580**'],
                ],
              },
              {
                type: 'formula',
                title: 'Bước 2: Các độ đo xu hướng trung tâm và tứ phân vị',
                formula: String.raw`\begin{aligned}
\bar{x} &= \frac{\sum n_j x_j}{n} = \frac{354}{90} = \frac{59}{15} \approx 3.9333 \\
\text{Pos}(Q_1) &= 0.25(90 + 1) = 22.75 \implies x_{22} = x_{23} = 3 \implies Q_1 = 3 \\
\text{Pos}(Q_2) &= 0.50(90 + 1) = 45.5 \implies \text{Median} = \frac{x_{45} + x_{46}}{2} = \frac{4 + 4}{2} = 4 \\
\text{Pos}(Q_3) &= 0.75(90 + 1) = 68.25 \implies x_{68} = x_{69} = 5 \implies Q_3 = 5
\end{aligned}`,
                condition: String.raw`Mode $= 4$ (có tần số lớn nhất là $24$ sinh viên).`,
              },
              {
                type: 'formula',
                title: 'Bước 3: Các độ đo sự biến thiên',
                formula: String.raw`\begin{aligned}
\text{Range} &= 6 - 1 = 5, \qquad \text{IQR} = Q_3 - Q_1 = 5 - 3 = 2 \\
\sum_{j=1}^{6} n_j (x_j - \bar{x})^2 &= \sum_{j=1}^{6} n_j x_j^2 - \frac{\left(\sum n_j x_j\right)^2}{n} = 1580 - \frac{354^2}{90} = 1580 - 1392.4 = 187.6 \\
s^2 &= \frac{187.6}{90 - 1} = \frac{187.6}{89} \approx 2.1079 \\
s &= \sqrt{2.1079} \approx 1.4518, \qquad \mathrm{CV} = \frac{1.4518}{3.9333}\cdot 100\% \approx 36.91\%
\end{aligned}`,
              },
            ],
            pitfalls: [
              'Tính nhầm Mode $= 24$ (lấy tần số thay vì giá trị $x = 4$ ứng với tần số lớn nhất!).',
              'Chia $s^2$ cho $k - 1 = 5$ (số cột bảng) thay vì $n - 1 = 89$ (tổng số sinh viên trừ $1$).',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ phân biệt công thức phương sai tổng thể (chia $N$) và phương sai mẫu $S^2$ (chia $n - 1$).',
          'Thuộc công thức vị trí phân vị $Q_1 = 0.25(n+1)$, $Q_2 = 0.5(n+1)$, $Q_3 = 0.75(n+1)$ và công thức $\\text{IQR} = Q_3 - Q_1$.',
          'Nhớ 2 hàng rào Boxplot $Q_1 - 1.5\\,\\text{IQR}$ và $Q_3 + 1.5\\,\\text{IQR}$ để phát hiện outliers.',
          'Nắm vững quan hệ vị trí Mean vs Median theo 3 dạng phân phối (lệch trái, đối xứng, lệch phải).',
          'Biết cách dùng $\\mathrm{CV} = \\frac{S}{\\bar{X}}\\cdot 100\\%$ để so sánh độ biến thiên khác quy mô/đơn vị và bấm máy bảng tần số đúng cỡ mẫu $n = \\sum n_j$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c4-fc9',
            question: 'Độ đo trung tâm nào bị ảnh hưởng mạnh bởi outliers và độ đo nào không bị ảnh hưởng?',
            answer:
              '**Trung bình (Mean)** bị ảnh hưởng mạnh bởi điểm ngoại lai; **Trung vị (Median)** và **Mode** không bị ảnh hưởng bởi điểm ngoại lai.',
            tag: 'Độ đo trung tâm',
          },
          {
            id: 'mth00044-c4-fc10',
            question: 'Quan hệ giữa Mean và Median trong phân phối lệch trái, đối xứng và lệch phải?',
            answer:
              'Lệch trái: $\\text{Mean} < \\text{Median}$; Đối xứng: $\\text{Mean} = \\text{Median}$; Lệch phải: $\\text{Median} < \\text{Mean}$.',
            tag: 'Độ lệch phân phối',
          },
          {
            id: 'mth00044-c4-fc11',
            question: 'Công thức tính miền phân vị IQR và hai ngưỡng phát hiện outliers trên Boxplot?',
            answer:
              '$\\text{IQR} = Q_3 - Q_1$; hai râu của Boxplot ở mức $Q_1 - 1.5\\,\\text{IQR}$ và $Q_3 + 1.5\\,\\text{IQR}$.',
            tag: 'IQR & Boxplot',
          },
          {
            id: 'mth00044-c4-fc12',
            question: 'Viết công thức phương sai mẫu $S^2$ và độ lệch tiêu chuẩn mẫu $S$ theo quy ước HCMUS.',
            answer:
              '$S^2 = \\dfrac{\\sum_{i=1}^n (X_i - \\bar{X})^2}{n - 1}$ và $S = \\sqrt{S^2}$ (có cùng đơn vị đo với dữ liệu gốc).',
            tag: 'Phương sai',
          },
          {
            id: 'mth00044-c4-fc13',
            question: 'Khi nào cần dùng Hệ số biến thiên $\\mathrm{CV}$ thay vì độ lệch tiêu chuẩn $S$?',
            answer:
              'Khi cần so sánh độ biến thiên của hai hay nhiều tập dữ liệu có **đơn vị đo khác nhau** hoặc **giá trị trung bình khác nhau**. Công thức: $\\mathrm{CV} = \\frac{S}{\\bar{X}}\\cdot 100\\%$.',
            tag: 'CV',
          },
        ],
      },
      {
        id: 'MTH00044-c4-t4',
        title: 'Các phân phối thường dùng trong thống kê (Chuẩn, Chi bình phương, Student) & Phân phối mẫu',
        summary:
          'Định nghĩa, hàm mật độ, kỳ vọng, phương sai và mối liên hệ của phân phối Chi bình phương χ²(n) và phân phối Student t(n) với phân phối Chuẩn; định nghĩa thống kê và phân phối mẫu; Định lý 3 (phân phối mẫu của X̄, S² khi tổng thể chuẩn), xấp xỉ CLT khi tổng thể không chuẩn, sai số chuẩn σ_X̄ và phân phối mẫu của tỷ lệ P̂.',
        keywords: [
          'phân phối chuẩn',
          'phân phối chi bình phương',
          'chi-squared',
          'hàm gamma',
          'phân phối student',
          'bậc tự do',
          'phân phối mẫu',
          'trung bình mẫu',
          'phương sai mẫu',
          'độc lập',
          'định lý giới hạn trung tâm',
          'sai số chuẩn',
          'standard error',
          'phân phối mẫu của tỷ lệ',
        ],
        coreTheory: [
          {
            type: 'formula',
            title: '1. Phân phối Chi bình phương $\\chi^2(n)$ — Định nghĩa 1 & Chú ý 1 (Slide 51)',
            formula: String.raw`f(x) = \begin{cases} 0, & x \le 0 \\ \dfrac{1}{2^{n/2}\,\Gamma(n/2)}\,x^{n/2 - 1} e^{-x/2}, & x > 0 \end{cases}, \qquad \Gamma(x) = \int_{0}^{\infty} t^{x-1} e^{-t}\,dt`,
            condition: String.raw`Biến ngẫu nhiên liên tục $X$ nhận giá trị trên $(0, +\infty)$ có phân phối Chi bình phương với $n$ bậc tự do, ký hiệu $X \sim \chi^2(n)$. **Chú ý 1:** $X \sim \chi^2(n)$ nếu $X = \sum_{i=1}^{n} X_i^2$ với $X_1, \dots, X_n$ độc lập và $X_i \sim N(0, 1)$.`,
          },
          {
            type: 'formula',
            title: 'Định lý 1: Các đặc trưng của phân phối Chi bình phương (Slide 53)',
            formula: String.raw`E(X) = n, \qquad \mathrm{Var}(X) = 2n, \qquad X \sim \chi^2(n),\; Y \sim \chi^2(m)\ \text{(indep.)} \implies X + Y \sim \chi^2(m + n)`,
            condition: String.raw`Cho $X \sim \chi^2(n)$; tính cộng đòi hỏi $X$ và $Y$ là hai biến ngẫu nhiên độc lập.`,
          },
          {
            type: 'formula',
            title: '2. Phân phối Student $t(n)$ — Định nghĩa 2 & Chú ý 2 (Slides 54, 56)',
            formula: String.raw`f(t) = \frac{\Gamma\!\left(\frac{n+1}{2}\right)}{\sqrt{n\pi}\,\Gamma\!\left(\frac{n}{2}\right)}\left(1 + \frac{t^2}{n}\right)^{-\frac{n+1}{2}}, \qquad t \in (-\infty, +\infty)`,
            condition: String.raw`Ký hiệu $X \sim t(n)$ ($n$ bậc tự do). **Chú ý 2:** Đồ thị mật độ hình chuông đối xứng giống phân phối chuẩn nhưng **đỉnh thấp hơn** và **hai phần đuôi cao hơn** $N(0,1)$ (khi $n$ tăng tiến gần $N(0,1)$). Biểu diễn cấu tạo: $X = \dfrac{Z}{\sqrt{Y/n}} \sim t(n)$ với $Z \sim N(0, 1)$, $Y \sim \chi^2(n)$ độc lập.`,
          },
          {
            type: 'formula',
            title: 'Định lý 2: Các đặc trưng của phân phối Student $X \\sim t(n)$ (Slide 57)',
            formula: String.raw`\begin{aligned}
E(X) &= \begin{cases} 0, & n > 1 \\ \text{undefined}, & n \le 1 \end{cases} \\
\mathrm{Var}(X) &= \begin{cases} \dfrac{n}{n - 2}, & n > 2 \\ \infty, & 1 < n \le 2 \\ \text{undefined}, & n \le 1 \end{cases}
\end{aligned}`,
            condition: String.raw`Khi $n > 2$, $\mathrm{Var}(X) = \frac{n}{n-2} > 1$ (lớn hơn phương sai $1$ của $N(0,1)$ — phản ánh hai đuôi dày hơn) và tiến về $1$ khi $n \to \infty$.`,
          },
          {
            type: 'bullets',
            title: '3. Phân phối mẫu (Sampling Distribution) — Định nghĩa 3 & Định nghĩa 4 (Slides 58–59)',
            items: [
              String.raw`**Định nghĩa 3:** Xét mẫu ngẫu nhiên $X_1, X_2, \dots, X_n$ chọn từ tổng thể và hàm giá trị thực (hay vector) $T(x_1, \dots, x_n)$. Khi đó biến ngẫu nhiên $Y = T(X_1, \dots, X_n)$ gọi là một **thống kê**, và phân phối xác suất của $Y$ gọi là **phân phối mẫu** của $Y$.`,
              String.raw`**Định nghĩa 4:** Trung bình mẫu $\bar{X} = \frac{X_1 + \cdots + X_n}{n} = \frac{1}{n}\sum_{i=1}^{n} X_i$ (công thức 9); Phương sai mẫu $S^2 = \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \bar{X})^2$ (công thức 10).`,
              'Ba phân phối mẫu trọng tâm được khảo sát: phân phối mẫu của **trung bình**, của **phương sai**, và của **tỷ lệ**.',
            ],
          },
          {
            type: 'formula',
            title: 'Định lý 3: Phân phối mẫu của $\\bar{X}$ và $S^2$ khi tổng thể chuẩn (Slide 60)',
            formula: String.raw`\begin{aligned}
\bar{X} &\sim N\!\left(\mu,\; \frac{\sigma^2}{n}\right) \\
\frac{(n - 1)S^2}{\sigma^2} &= \sum_{i=1}^{n} \frac{(X_i - \bar{X})^2}{\sigma^2} \sim \chi^2(n - 1) \\
\frac{(\bar{X} - \mu)\sqrt{n}}{S} &\sim t(n - 1)
\end{aligned}`,
            condition: String.raw`Điều kiện: Tổng thể $X \sim N(\mu, \sigma^2)$ và $(X_1, \dots, X_n)$ là mẫu ngẫu nhiên. Ngoài 3 phân phối trên, Định lý 3 còn khẳng định kết quả thứ 4 cực kỳ quan trọng: **$\bar{X}$ và $S^2$ là hai biến ngẫu nhiên độc lập**.`,
          },
          {
            type: 'formula',
            title: 'Trường hợp tổng thể KHÔNG chuẩn — Định lý Giới hạn Trung tâm (Slide 61)',
            formula: String.raw`\frac{(\bar{X} - \mu)\sqrt{n}}{\sigma} \xrightarrow{D} N(0, 1), \qquad \frac{(\bar{X} - \mu)\sqrt{n}}{S} \xrightarrow{D} N(0, 1)`,
            condition: String.raw`Trong thực hành, khi cỡ mẫu $n$ đủ lớn, ta có các xấp xỉ chuẩn: $\frac{(\bar{X} - \mu)\sqrt{n}}{\sigma} \approx N(0, 1)$ và $\frac{(\bar{X} - \mu)\sqrt{n}}{S} \approx N(0, 1)$.`,
          },
          {
            type: 'formula',
            title: '4. Sai số chuẩn của trung bình — Định nghĩa 5 (Slides 62–63)',
            formula: String.raw`\sigma_{\bar{X}} = \frac{\sigma}{\sqrt{n}}`,
            condition: String.raw`Áp dụng cho mẫu ngẫu nhiên cỡ $n$ từ tổng thể có trung bình $\mu$ và phương sai $\sigma^2 < \infty$ (công thức 11). $\sigma_{\bar{X}}$ đo độ biến thiên của $\bar{X}$ quanh $\mu$; càng nhỏ thì ước lượng càng tốt và độ tin cậy càng cao. Ảnh hưởng bởi 2 yếu tố: cỡ mẫu $n$ ($n$ tăng $\Rightarrow \sigma_{\bar{X}}$ giảm; khi $n=1$ thì $\sigma_{\bar{X}} = \sigma$) và độ biến thiên tổng thể $\sigma$ ($\sigma$ lớn $\Rightarrow \sigma_{\bar{X}}$ lớn).`,
          },
          {
            type: 'formula',
            title: '5. Phân phối mẫu của tỷ lệ $\\hat{P}$ (Slides 64–65)',
            formula: String.raw`\begin{aligned}
\hat{P} &= \frac{X}{n}, & E(\hat{P}) &= p, & \mathrm{Var}(\hat{P}) &= \frac{p(1 - p)}{n} \\
\frac{\hat{P} - p}{\sqrt{\dfrac{p(1 - p)}{n}}} &\rightsquigarrow N(0, 1), & \hat{P} &\approx N\!\left(p,\; \frac{p(1 - p)}{n}\right)
\end{aligned}`,
            condition: String.raw`Với $X_i \sim B(p)$ ($X_i = 1$ nếu thỏa đặc trưng $\mathcal{A}$, $=0$ nếu ngược lại), $X = \sum_{i=1}^n X_i \sim B(n, p)$ (công thức 12). Điều kiện thực hành để dùng xấp xỉ chuẩn: $np \ge 5$ và $n(1 - p) \ge 5$.`,
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Lưu ý sửa lỗi đánh máy trên Slide 65 gốc',
            content: String.raw`Trên Slide 65 gốc, ở biểu thức chuẩn hóa dưới dấu căn có lỗi in chữ $p$ ở mẫu số ($\sqrt{\frac{p(1-p)}{p}}$); mẫu số đúng phải là cỡ mẫu $n$: $\sqrt{\frac{p(1-p)}{n}}$ (khớp với $\mathrm{Var}(\hat{P}) = \frac{p(1-p)}{n}$ và dòng kết luận $\hat{P} \approx N(p, \frac{p(1-p)}{n})$ ngay bên dưới trên cùng slide).`,
          },
          {
            type: 'table',
            title: 'Bảng tổng hợp so sánh 3 phân phối chuẩn hóa cốt lõi trong Thống kê',
            headers: ['Phân phối', 'Miền giá trị', 'Cấu tạo từ $N(0,1)$', 'Kỳ vọng', 'Phương sai'],
            rows: [
              ['Chuẩn tắc $N(0,1)$', '$(-\\infty, +\\infty)$', '$Z \\sim N(0,1)$', '$0$', '$1$'],
              ['Chi bình phương $\\chi^2(n)$', '$(0, +\\infty)$', '$\\sum_{i=1}^n Z_i^2$ ($Z_i$ độc lập)', '$n$', '$2n$'],
              [
                'Student $t(n)$',
                '$(-\\infty, +\\infty)$',
                '$\\dfrac{Z}{\\sqrt{Y/n}}$ ($Y \\sim \\chi^2(n)$ độc lập $Z$)',
                '$0$ (khi $n > 1$)',
                '$\\dfrac{n}{n-2}$ (khi $n > 2$)',
              ],
            ],
          },
        ],
        intuitionAndThinking: {
          conceptIntuition: [
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Vì sao thay $\\sigma$ bằng $S$ lại biến phân phối Chuẩn thành Student $t(n-1)$?',
              content: String.raw`[Gợi ý tư duy] Khi biết $\sigma$, tử số $\bar{X} - \mu$ là nguồn ngẫu nhiên duy nhất nên $\frac{\bar{X}-\mu}{\sigma/\sqrt{n}} \sim N(0,1)$. Khi không biết $\sigma$ mà thay bằng $S$, **mẫu số cũng trở thành biến ngẫu nhiên**, làm tăng độ bất định $\implies$ đồ thị bị đè bẹt đỉnh và **hai đuôi phình cao hơn** ($t(n-1)$). Khi $n$ lớn, $S$ hội tụ rất sát $\sigma$ nên hai đuôi co lại và $t(n-1)$ tiến sát $N(0,1)$.`,
            },
            {
              type: 'callout',
              variant: 'intuition',
              title: '[Gợi ý tư duy] Bậc tự do $n - 1$ đến từ đâu trong $\\chi^2(n-1)$ và $t(n-1)$?',
              content: String.raw`[Gợi ý tư duy] Trong tổng $\sum_{i=1}^n (X_i - \bar{X})^2$, có $n$ độ lệch $(X_i - \bar{X})$ nhưng chúng bị ràng buộc bởi đúng $1$ phương trình tuyến tính $\sum_{i=1}^n (X_i - \bar{X}) = 0$. Biết $n - 1$ độ lệch đầu là biết ngay độ lệch cuối, nên chỉ còn đúng $n - 1$ bậc tự do độc lập.`,
            },
          ],
          derivations: [
            {
              type: 'text',
              title: 'Suy ra $\\frac{(\\bar{X} - \\mu)\\sqrt{n}}{S} \\sim t(n-1)$ từ Chú ý 2 và Định lý 3',
              content: String.raw`Từ Định lý 3 (khi $X \sim N(\mu, \sigma^2)$), đặt $Z = \frac{(\bar{X} - \mu)\sqrt{n}}{\sigma} \sim N(0, 1)$ và $Y = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2(n-1)$. Do $\bar{X}$ và $S^2$ độc lập nên $Z$ và $Y$ độc lập. Áp dụng Chú ý 2 (Slide 56):`,
            },
            {
              type: 'formula',
              title: 'Triệt tiêu $\\sigma$ để tạo thống kê Student $T$',
              formula: String.raw`T = \frac{Z}{\sqrt{Y / (n - 1)}} = \frac{\dfrac{(\bar{X} - \mu)\sqrt{n}}{\sigma}}{\sqrt{\dfrac{(n-1)S^2 / \sigma^2}{n - 1}}} = \frac{(\bar{X} - \mu)\sqrt{n}}{S} \sim t(n - 1)`,
              condition: String.raw`Tham số chưa biết $\sigma$ tự triệt tiêu hoàn toàn — đây chính là cầu nối trực tiếp sang Chương 5 (Khoảng tin cậy cho $\mu$ khi chưa biết $\sigma^2$).`,
            },
          ],
          patterns: [
            {
              signal: 'Đề cho $X \\sim N(\\mu, \\sigma^2)$ và hỏi phân phối của $\\bar{X}$, của $\\frac{(n-1)S^2}{\\sigma^2}$, hoặc của $\\frac{(\\bar{X}-\\mu)\\sqrt{n}}{S}$.',
              method: 'Áp dụng trực tiếp 3 mục đầu của Định lý 3: $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$; $\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2(n-1)$; $\\frac{(\\bar{X}-\\mu)\\sqrt{n}}{S} \\sim t(n-1)$.',
            },
            {
              signal: 'Đề cho tổng thể KHÔNG chuẩn (hoặc không nêu phân phối) nhưng cỡ mẫu $n$ lớn và hỏi xác suất liên quan tới $\\bar{X}$.',
              method: 'Dùng Định lý Giới hạn Trung tâm (Slide 61): chuẩn hóa $Z = \\frac{(\\bar{X} - \\mu)\\sqrt{n}}{\\sigma} \\approx N(0,1)$ (hoặc thay $\\sigma$ bằng $S$).',
            },
            {
              signal: 'Đề hỏi phân phối xấp xỉ của tỷ lệ mẫu $\\hat{P} = X/n$ hoặc xác suất $P(a \\le \\hat{P} \\le b)$.',
              method: 'Kiểm tra đủ hai điều kiện $np \\ge 5$ và $n(1-p) \\ge 5$, rồi dùng $\\hat{P} \\approx N\\!\\left(p, \\frac{p(1-p)}{n}\\right)$ và chuẩn hóa về $Z \\sim N(0,1)$.',
            },
            {
              signal: 'Đề hỏi cần tăng cỡ mẫu $n$ lên mấy lần để sai số chuẩn $\\sigma_{\\bar{X}}$ giảm đi $k$ lần.',
              method: 'Từ $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$, muốn giảm $\\sigma_{\\bar{X}}$ đi $k$ lần phải tăng $n$ lên **$k^2$ lần**.',
            },
          ],
        },
        workedExamples: [
          {
            id: 'mth00044-c4-ex7',
            title: '[Gợi ý tư duy] Ví dụ minh họa vận dụng Định lý 1–3 & Sai số chuẩn (Slides 51–63)',
            difficulty: 'medium',
            problem: String.raw`[Gợi ý tư duy] *Ví dụ minh họa tổng hợp áp dụng trực tiếp Định lý 1, Định lý 2, Định lý 3 và Định nghĩa 5 (do phần 4 của ` + '`chuong4.pdf`' + String.raw` chỉ trình bày định nghĩa và định lý lý thuyết).*

Cho mẫu ngẫu nhiên $(X_1, \dots, X_{16})$ cỡ $n = 16$ rút từ tổng thể chuẩn $X \sim N(\mu = 50, \sigma^2 = 36)$.
a) Xác định phân phối mẫu của $\bar{X}$ và tính sai số chuẩn $\sigma_{\bar{X}}$. Muốn $\sigma_{\bar{X}}$ giảm đi một nửa thì cỡ mẫu $n$ phải là bao nhiêu?
b) Xác định phân phối, kỳ vọng và phương sai của thống kê $W = \frac{15 S^2}{36}$.
c) Xác định phân phối, kỳ vọng và phương sai của thống kê $T = \frac{(\bar{X} - 50)\sqrt{16}}{S}$.`,
            thinkingSteps: [
              'Câu (a): Tổng thể $X \\sim N(50, 36)$ nên $\\mu = 50, \\sigma = 6$. Áp dụng Định lý 3 mục 1 và Định nghĩa 5 ($\\sigma_{\\bar{X}} = \\sigma/\\sqrt{n}$).',
              'Câu (b): Nhận diện $W = \\frac{(n-1)S^2}{\\sigma^2}$ với $n = 16 \\implies W \\sim \\chi^2(15)$, rồi dùng Định lý 1 ($E = df, \\mathrm{Var} = 2\\,df$).',
              'Câu (c): Nhận diện $T = \\frac{(\\bar{X} - \\mu)\\sqrt{n}}{S} \\sim t(15)$, rồi dùng Định lý 2 kiểm tra điều kiện $df > 1$ và $df > 2$.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Phân phối mẫu của $\\bar{X}$ và Sai số chuẩn $\\sigma_{\\bar{X}}$',
                formula: String.raw`\begin{aligned}
\bar{X} &\sim N\!\left(50,\; \frac{36}{16}\right) = N(50,\; 2.25) \\
\sigma_{\bar{X}} &= \frac{\sigma}{\sqrt{n}} = \frac{6}{\sqrt{16}} = \frac{6}{4} = 1.5 \\
\frac{6}{\sqrt{n_{\text{new}}}} &= \frac{1.5}{2} = 0.75 \implies \sqrt{n_{\text{new}}} = 8 \implies n_{\text{new}} = 64
\end{aligned}`,
                condition: String.raw`Muốn sai số chuẩn giảm $2$ lần, cỡ mẫu phải tăng $2^2 = 4$ lần (từ $16$ lên $64$).`,
              },
              {
                type: 'formula',
                title: 'b) Phân phối, kỳ vọng và phương sai của $W$',
                formula: String.raw`\begin{aligned}
W &= \frac{(16 - 1)S^2}{6^2} = \frac{15 S^2}{36} \sim \chi^2(15) \\
E(W) &= 15, \qquad \mathrm{Var}(W) = 2 \times 15 = 30
\end{aligned}`,
              },
              {
                type: 'formula',
                title: 'c) Phân phối, kỳ vọng và phương sai của $T$',
                formula: String.raw`\begin{aligned}
T &= \frac{(\bar{X} - 50)\sqrt{16}}{S} \sim t(15) \\
E(T) &= 0 \quad (15 > 1), \qquad \mathrm{Var}(T) = \frac{15}{15 - 2} = \frac{15}{13} \approx 1.1538 \quad (15 > 2)
\end{aligned}`,
              },
            ],
            pitfalls: [
              'Nhầm bậc tự do là $n = 16$ thay vì $n - 1 = 15$ cho cả $\\chi^2(n-1)$ và $t(n-1)$.',
              'Nhầm $\\sigma^2 = 36$ với $\\sigma = 36$ khi tính $\\sigma_{\\bar{X}}$ (nhớ lấy căn $\\sigma = 6$).',
              'Tưởng rằng muốn giảm sai số chuẩn đi $2$ lần chỉ cần tăng cỡ mẫu lên $2$ lần (thực tế phải tăng $4$ lần vì có $\\sqrt{n}$ ở mẫu).',
            ],
          },
          {
            id: 'mth00044-c4-ex8',
            title: '[Gợi ý tư duy] Ví dụ minh họa Phân phối mẫu của tỷ lệ $\\hat{P}$ (Slides 64–65)',
            difficulty: 'basic',
            problem: String.raw`[Gợi ý tư duy] *Ví dụ minh họa áp dụng trực tiếp công thức Phân phối mẫu của tỷ lệ trên Slides 64–65.*

Biết tỷ lệ sinh viên đăng ký tham gia câu lạc bộ học thuật của một trường là $p = 0.20$. Chọn ngẫu nhiên $n = 100$ sinh viên, gọi $X$ là số sinh viên có đăng ký và $\hat{P} = \frac{X}{n}$ là tỷ lệ mẫu.
a) Tìm kỳ vọng $E(\hat{P})$, phương sai $\mathrm{Var}(\hat{P})$ và kiểm tra điều kiện xấp xỉ chuẩn của $\hat{P}$.
b) Tính xác suất xấp xỉ $P(0.16 \le \hat{P} \le 0.24)$ (biết $\Phi(1) \approx 0.8413$).`,
            thinkingSteps: [
              'Xác định $X \\sim B(100, 0.20)$ và $\\hat{P} = X/100$.',
              'Tính $E(\\hat{P}) = p$, $\\mathrm{Var}(\\hat{P}) = \\frac{p(1-p)}{n}$, rồi kiểm tra đồng thời $np \\ge 5$ và $n(1-p) \\ge 5$.',
              'Chuẩn hóa hai đầu mút $0.16$ và $0.24$ bằng $Z = \\frac{\\hat{P} - p}{\\sqrt{p(1-p)/n}}$ để tra bảng chuẩn tắc.',
            ],
            solutionSteps: [
              {
                type: 'formula',
                title: 'a) Kỳ vọng, phương sai và điều kiện xấp xỉ chuẩn',
                formula: String.raw`\begin{aligned}
E(\hat{P}) &= p = 0.20 \\
\mathrm{Var}(\hat{P}) &= \frac{p(1 - p)}{n} = \frac{0.20 \times 0.80}{100} = 0.0016 \implies \sigma_{\hat{P}} = \sqrt{0.0016} = 0.04
\end{aligned}`,
                condition: String.raw`Kiểm tra điều kiện: $np = 100(0.20) = 20 \ge 5$ và $n(1 - p) = 100(0.80) = 80 \ge 5 \implies$ thỏa mãn để dùng $\hat{P} \approx N(0.20,\; 0.04^2)$.`,
              },
              {
                type: 'formula',
                title: 'b) Tính xác suất xấp xỉ $P(0.16 \\le \\hat{P} \\le 0.24)$',
                formula: String.raw`\begin{aligned}
P(0.16 \le \hat{P} \le 0.24) &\approx P\!\left(\frac{0.16 - 0.20}{0.04} \le Z \le \frac{0.24 - 0.20}{0.04}\right) \\
&= P(-1 \le Z \le 1) = 2\Phi(1) - 1 \\
&\approx 2(0.8413) - 1 = 0.6826
\end{aligned}`,
              },
            ],
            pitfalls: [
              'Quên kiểm tra cả HAI điều kiện $np \\ge 5$ và $n(1-p) \\ge 5$ (nếu $p$ rất gần $0$ hoặc rất gần $1$ thì xấp xỉ chuẩn không còn tốt).',
              'Quên lấy căn bậc hai của $\\mathrm{Var}(\\hat{P}) = 0.0016$ khi chia chuẩn hóa ở mẫu số.',
            ],
          },
        ],
        quickChecklist: [
          'Nhớ cấu tạo, kỳ vọng và phương sai của $\\chi^2(n)$ ($E=n, \\mathrm{Var}=2n$, tính cộng độc lập) và $t(n)$ ($E=0$ khi $n>1$, $\\mathrm{Var}=\\frac{n}{n-2}$ khi $n>2$).',
          'Thuộc trọn vẹn 4 khẳng định của Định lý 3 khi tổng thể $X \\sim N(\\mu, \\sigma^2)$ (đặc biệt $\\bar{X}$ và $S^2$ độc lập!).',
          'Phân biệt khi nào dùng phân phối chính xác $t(n-1)$ và khi nào dùng xấp xỉ chuẩn CLT khi tổng thể không chuẩn ($n$ lớn).',
          'Nhớ công thức sai số chuẩn $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$ và quy luật $n$ tăng $k^2$ lần thì $\\sigma_{\\bar{X}}$ giảm $k$ lần.',
          'Nhớ công thức phân phối mẫu của tỷ lệ $\\hat{P} = X/n$ và hai điều kiện xấp xỉ chuẩn $np \\ge 5, n(1-p) \\ge 5$.',
        ],
        flashcards: [
          {
            id: 'mth00044-c4-fc14',
            question: 'Biến ngẫu nhiên $X \\sim \\chi^2(n)$ được cấu tạo thế nào từ $N(0,1)$, có kỳ vọng và phương sai bằng bao nhiêu?',
            answer:
              '$X = \\sum_{i=1}^n X_i^2$ với $X_i \\sim N(0,1)$ độc lập. Kỳ vọng $E(X) = n$, phương sai $\\mathrm{Var}(X) = 2n$. Nếu $X \\sim \\chi^2(n), Y \\sim \\chi^2(m)$ độc lập thì $X+Y \\sim \\chi^2(m+n)$.',
            tag: 'Chi bình phương',
          },
          {
            id: 'mth00044-c4-fc15',
            question: 'Biến ngẫu nhiên $X \\sim t(n)$ được cấu tạo thế nào và điều kiện tồn tại $E(X), \\mathrm{Var}(X)$?',
            answer:
              '$X = \\dfrac{Z}{\\sqrt{Y/n}}$ với $Z \\sim N(0,1), Y \\sim \\chi^2(n)$ độc lập. $E(X) = 0$ khi $n > 1$; $\\mathrm{Var}(X) = \\dfrac{n}{n-2}$ khi $n > 2$, $= \\infty$ khi $1 < n \\le 2$, không xác định khi $n \\le 1$.',
            tag: 'Student',
          },
          {
            id: 'mth00044-c4-fc16',
            question: 'Đồ thị hàm mật độ của phân phối Student $t(n)$ khác gì so với phân phối chuẩn tắc $N(0,1)$?',
            answer:
              'Cùng có dạng hình chuông đối xứng quanh $0$, nhưng phân phối Student có **phần đỉnh thấp hơn** và **hai phần đuôi cao hơn** so với phân phối chuẩn.',
            tag: 'Student',
          },
          {
            id: 'mth00044-c4-fc17',
            question: 'Nêu 4 kết quả của Định lý 3 khi rút mẫu ngẫu nhiên cỡ $n$ từ tổng thể chuẩn $N(\\mu, \\sigma^2)$.',
            answer:
              '(1) $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$; (2) $\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2(n-1)$; (3) $\\frac{(\\bar{X}-\\mu)\\sqrt{n}}{S} \\sim t(n-1)$; (4) $\\bar{X}$ và $S^2$ độc lập.',
            tag: 'Định lý 3',
          },
          {
            id: 'mth00044-c4-fc18',
            question: 'Định nghĩa Sai số chuẩn của trung bình $\\sigma_{\\bar{X}}$ và hai yếu tố ảnh hưởng đến nó?',
            answer:
              '$\\sigma_{\\bar{X}} = \\dfrac{\\sigma}{\\sqrt{n}}$. Nó giảm khi cỡ mẫu $n$ tăng (khi $n=1$ thì $\\sigma_{\\bar{X}} = \\sigma$) và tăng khi độ lệch chuẩn tổng thể $\\sigma$ tăng.',
            tag: 'Sai số chuẩn',
          },
          {
            id: 'mth00044-c4-fc19',
            question: 'Điều kiện thực hành để tỷ lệ mẫu $\\hat{P} = X/n$ có phân phối xấp xỉ chuẩn là gì?',
            answer:
              'Khi $np \\ge 5$ và $n(1 - p) \\ge 5$, ta có $\\hat{P} \\approx N\\!\\left(p, \\dfrac{p(1-p)}{n}\\right)$ với $E(\\hat{P}) = p$ và $\\mathrm{Var}(\\hat{P}) = \\dfrac{p(1-p)}{n}$.',
            tag: 'Phân phối tỷ lệ',
          },
        ],
      },
    ],
  },
];
