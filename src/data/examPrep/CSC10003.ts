import type { ExamPrepGuide } from '../../types/exam';

export const csc10003ExamPrepGuides: ExamPrepGuide[] = [
  // ===========================================================================
  // 1. ĐỀ THẬT CQ2021 (HK2 2022–2023) — 100 PHÚT · 3 CÂU (2.0 + 3.0 + 5.0)
  // ===========================================================================
  {
    examId: 'mock-CSC10003-cq2021',
    subjectCode: 'CSC10003',
    estimatedMinutes: 10,
    summary: String.raw`Đề tự luận **100 phút** gồm **3 câu** ($2.0 + 3.0 + 5.0 = 10.0$ điểm, được dùng tài liệu giấy) kiểm tra trọn bộ 3 năng lực kinh điển của LTHDT C++: **(1)** Đóng gói lớp dữ liệu, nạp chồng toán tử nhập/xuất & so sánh theo ngày tháng; **(2)** Truy vết vòng đời đối tượng trong kế thừa và đa hình động; **(3)** Thiết kế lớp trừu tượng đa hình kèm mở rộng kiến trúc định dạng, hiển thị và chính sách theo SOLID/GoF.`,
    items: [
      {
        id: 'prep-csc10003-cq2021-i1',
        questionRefs: 'Câu 1',
        topicTitle:
          'Đóng gói Lớp dữ liệu, Toán tử Nhập/Xuất (`operator>>`, `operator<<`) & So sánh Ngày tháng',
        relatedTopicId: 'CSC10003-c2-t2',
        coreFormulas: [
          {
            label: 'Chữ ký chuẩn của toán tử nhập/xuất luồng dạng `friend` (hỗ trợ nối chuỗi)',
            formula: String.raw`\texttt{friend istream\& operator>>(istream\& is, T\& obj)}, \qquad \texttt{friend ostream\& operator<<(ostream\& os, const T\& obj)}`,
            condition:
              'Vế trái là `std::istream` / `std::ostream` nên **bắt buộc** khai báo non-member `friend`; phải `return is;` / `return os;` để viết được `cin >> a >> b` và `cout << a << b`.',
          },
          {
            label: 'Thứ tự so sánh thời gian chuẩn trên bộ `(year, month, day)`',
            formula: String.raw`(y_1, m_1, d_1) < (y_2, m_2, d_2) \iff (y_1 < y_2) \lor (y_1 = y_2 \land m_1 < m_2) \lor (y_1 = y_2 \land m_1 = m_2 \land d_1 < d_2)`,
            condition:
              'Tách kiểu phụ `struct Date { int day, month, year; }` rồi so sánh bằng `std::tie(year, month, day)` và đánh dấu `const` trên mọi hàm so sánh (`compare`, `<`, `==`, `>`).',
          },
        ],
        quickMethod:
          '1) Đặt toàn bộ thuộc tính vào vùng `private` để bảo đảm đóng gói (*Encapsulation*) và đọc thật kỹ danh sách trường dữ liệu đề liệt kê (không bỏ sót thuộc tính nào dù câu dẫn có thể gõ nhầm số đếm). 2) Với thuộc tính chuỗi có thể chứa khoảng trắng, dùng `std::getline(is >> std::ws, field)` trong `operator>>` để tự động bỏ ký tự xuống dòng còn sót sau thao tác đọc số trước đó. 3) Với `operator<<`, nhận tham số `const T&` để in được cả đối tượng hằng lẫn đối tượng tạm. 4) Tách `Date` thành kiểu riêng có hàm so sánh trả về `-1 / 0 / 1` (theo `year` -> `month` -> `day`), sau đó cài `operator<`, `operator==`, `operator>` gọi lại đúng một hàm so sánh đó để tránh lặp logic (DRY).',
        pitfall:
          'Lưu ngày tháng dạng chuỗi `"dd/mm/yyyy"` rồi so sánh chuỗi trực tiếp sẽ **sai thứ tự thời gian** theo ngày trước năm; quên `std::ws` (hoặc `is.ignore()`) trước `std::getline` khiến lần nhập thứ hai đọc phải chuỗi rỗng; khai báo `operator<<` là hàm thành viên khiến `cout << obj` không biên dịch được.',
      },
      {
        id: 'prep-csc10003-cq2021-i2',
        questionRefs: 'Câu 2',
        topicTitle:
          'Kỹ thuật Truy vết Output: Vòng đời Kế thừa, Copy/Assign, `virtual` vs Non-`virtual` & Hủy LIFO',
        relatedTopicId: 'CSC10003-c4-t3',
        coreFormulas: [
          {
            label: 'Bất biến thứ tự Khởi tạo (Top-down) và Hủy (Bottom-up / LIFO) trong Kế thừa',
            formula: String.raw`\text{Ctor: } \text{Base} \to \text{Members} \to \text{Derived}, \qquad \text{Dtor: } {\sim}\text{Derived} \to {\sim}\text{Members} \to {\sim}\text{Base}`,
            condition:
              'Nếu constructor của `Derived` **không** viết `: Base(...)` trong Member Initializer List, C++ **luôn tự động gọi `Base()` mặc định** — không bao giờ tự chuyển tiếp tham số sang `Base(a, b)`.',
          },
          {
            label: 'Phân loại liên kết hàm trên tham chiếu/con trỏ lớp cơ sở (`Base&` / `Base*`)',
            formula: String.raw`\text{Dispatch}(f) = \begin{cases} \text{Dynamic Binding (runtime type via vtable)} & \text{if } f \text{ is } \texttt{virtual} \\ \text{Static Binding (compile-time type)} & \text{if } f \text{ is non-}\texttt{virtual} \end{cases}`,
            condition:
              'Khi gọi trực tiếp trên biến kiểu cụ thể `Derived x;`, cả hàm `virtual` lẫn non-`virtual` đều gọi phiên bản của `Derived`.',
          },
          {
            label: 'Định luật bảo toàn số cặp khởi tạo – hủy trên toàn chương trình',
            formula: String.raw`N_{\text{ctor}} + N_{\text{copy-ctor}} = N_{\text{dtor}} \quad (\text{locals} + \text{by-value parameters})`,
            condition:
              'Mỗi tham số truyền **theo giá trị** (`Derived param`) là một đối tượng cục bộ độc lập: copy constructor chạy **ngay lúc gọi hàm** (trước dòng đầu trong thân hàm) và destructor chạy **khi thoát lời gọi hàm**.',
          },
        ],
        quickMethod:
          'Dùng quy trình truy vết 5 bước theo từng dòng lệnh: (1) Đánh dấu trước mọi constructor của `Derived` xem cái nào có/không có `: Base(...)` và kiểm tra `Derived::operator=` xem có gọi tường minh `Base::operator=(src)` hay không (mặc định C++ **KHÔNG** tự gọi `Base::operator=`). (2) Khi gặp lời gọi hàm, phân biệt tham số `Base&` (0 bản sao) với tham số truyền trị `Derived` (chạy copy ctor `Base` -> `Derived` trước khi vào thân hàm). (3) Với phép gán `a = b;`, chỉ chạy `operator=` (không chạy copy ctor). (4) Với mỗi lời gọi phương thức trên `Base&`, tra từ khóa `virtual` để chốt bản `Derived` hay `Base`. (5) Hết mỗi block `{}`, hủy ngược chiều khai báo (LIFO): biến cục bộ trong thân hàm trước, tham số truyền trị ngay khi rời lời gọi, cuối cùng kiểm đếm lại tổng số cặp tạo = tổng số cặp hủy.',
        pitfall:
          'Bốn bẫy kinh điển ở bài truy vết: (1) tưởng `Derived(a, b)` tự gọi `Base(a, b)` dù thiếu initializer list; (2) đặt dòng copy ctor của tham số truyền trị **sau** dòng `cout` đầu tiên trong thân hàm; (3) tưởng `Derived::operator=` tự gọi `Base::operator=`; (4) quên hủy **tham số truyền theo giá trị** khi thoát hàm phụ.',
      },
      {
        id: 'prep-csc10003-cq2021-i3',
        questionRefs: 'Câu 3 (3.1)',
        topicTitle:
          'Thiết kế Lớp Trừu tượng, Đa hình `vector<Base*>` & Khuôn mẫu Template Method',
        relatedTopicId: 'CSC10003-c5-t2',
        coreFormulas: [
          {
            label: 'Hợp đồng Lớp cơ sở Trừu tượng (Abstract Base Class) & Hàm hủy ảo bắt buộc',
            formula: String.raw`\text{Abstract Class} \iff \exists\,\texttt{virtual } f(\dots)\ \texttt{const} = 0; \qquad \texttt{delete basePtr} \implies \texttt{virtual }{\sim}\text{Base}()`,
            condition:
              'Lưu danh sách đa hình bằng `std::vector<Base*>` (hoặc `std::unique_ptr<Base>`); luôn giải phóng an toàn qua `virtual ~Base()`.',
          },
          {
            label: 'Khuôn mẫu Template Method gom khung hiển thị chung về lớp cơ sở',
            formula: String.raw`\text{Base::display}() \;\longrightarrow\; \big\{\text{typeLabel}^*(),\; \text{name}(),\; \text{details}^*(),\; \text{computeValue}^*()\big\}`,
            condition:
              'Tách các mảnh thông tin nhỏ thành phương thức thuần ảo `const` ở lớp cha vừa triệt tiêu code trùng lặp, vừa giúp mọi chế độ hiển thị mới (như xuất dạng bảng) gọi lại ngay mà không phá vỡ lớp dữ liệu.',
          },
        ],
        quickMethod:
          '1) Suy ngược giao diện bắt buộc từ hàm `main()` đề cho: tên lớp cơ sở, tên các lớp con, chính xác số lượng & **thứ tự tham số constructor** (đối chiếu kỹ với mẫu output để không đảo ngược hai tham số cùng kiểu `int`), cùng chữ ký chính xác của các hàm được gọi qua con trỏ `Base*`. 2) Vẽ sơ đồ lớp UML 3 ngăn đầy đủ `+ / - / #`, stereotype `<<abstract>>`, hàm thuần ảo và mũi tên kế thừa `--|>`. 3) Cài đặt `Base::print()` theo Template Method (gọi các hook thuần ảo) và kiểm tra từng ký tự khoảng trắng, dấu chấm, dấu hai chấm so với mẫu output.',
        pitfall:
          'Đảo ngược thứ tự hai tham số nguyên trong constructor lớp con do không đối chiếu với output mẫu; quên khoảng trắng đầu dòng khi `main()` chỉ in số thứ tự và dấu chấm; dùng kiểu `int` cộng dồn các giá trị lớn dễ tràn `INT_MAX` (' +
          String.raw`$\approx 2.14 \times 10^9$` +
          ', nên dùng `long long` khi mở rộng); quên `virtual ~Base()`.',
      },
      {
        id: 'prep-csc10003-cq2021-i4',
        questionRefs: 'Câu 3 (3.2 a–d)',
        topicTitle:
          'Tư duy Mở rộng Kiến trúc theo SOLID & Tín hiệu Nhận diện GoF (Strategy, Composite, Decorator)',
        relatedTopicId: 'CSC10003-c6-t2',
        coreFormulas: [
          {
            label: 'Nguyên tắc tách trục biến thiên độc lập theo SRP, OCP & DIP',
            formula: String.raw`\text{Domain Entity} \;\perp\; \text{IFormatStrategy} \;\perp\; \text{IDisplayStrategy} \;\perp\; \text{IPolicyStrategy}`,
            condition:
              'Mỗi trục dễ thay đổi trong tương lai (cách định dạng giá trị, cách trình bày đầu ra, hoặc quy tắc tính toán) nên tách thành một giao diện riêng; khi thêm yêu cầu mới chỉ cần **thêm lớp thực thi mới**, không sửa mã lớp thực thể hiện có.',
          },
          {
            label: 'Tín hiệu Composite (tổ hợp đa phần tử) & Decorator (bổ sung quy tắc động theo ngưỡng)',
            formula: String.raw`\text{Eval}(\text{Composite}) = \sum_{c \in \text{children}} \text{Eval}(c), \qquad \Delta_{\text{extra}} = \begin{cases} 0 & \text{if } m \le m_0 \\ \alpha \cdot r \cdot (m - m_0) & \text{if } m > m_0 \end{cases}`,
            condition: String.raw`Khi đầu ra cần gom nhiều thành phần dị biệt dưới một giao diện thống nhất $\to$ cân nhắc **Composite**; khi cần gắn thêm hoặc xếp chồng quy tắc phụ trội vượt mốc $m_0$ mà không sửa thuật toán lõi $\to$ cân nhắc **Decorator** bọc ngoài **Strategy**.`,
          },
        ],
        quickMethod:
          'Với mỗi yêu cầu cải tiến thiết kế, trình bày mạch lạc theo khung 3 bước: **(1) Khoanh trục biến thiên & Nguyên lý SOLID** (SRP tách trách nhiệm định dạng/hiển thị/chính sách khỏi lớp dữ liệu; OCP + DIP phụ thuộc interface thay vì sửa mã cũ); **(2) Chọn mẫu GoF theo tín hiệu tổng quát** — hoán đổi cách định dạng giá trị hoặc kiểu trình bày đầu ra lúc chạy -> **Strategy** (có thể kết tập hai tầng chiến lược qua `o--` để tái sử dụng), gom nhiều loại thành phần đầu ra thành một gói thống nhất -> **Composite**, xếp chồng chính sách cộng thêm theo ngưỡng -> **Decorator**; **(3) Vẽ lại Sơ đồ lớp UML cập nhật** thể hiện rõ `..|>`, `o--`, `..>`.',
        pitfall:
          'Sửa trực tiếp bằng cờ `if/else` hoặc `switch` ngay trong hàm `print()` / hàm tính toán của lớp thực thể (vi phạm nặng SRP và OCP, mất điểm thiết kế); quên **vẽ lại sơ đồ lớp** khi đề yêu cầu rõ; ' +
          String.raw`áp dụng tỷ lệ phụ trội vượt ngưỡng $\alpha$ cho toàn bộ $m$ kỳ thay vì chỉ phần vượt $(m - m_0)$ kỳ.`,
      },
    ],
    examChecklist: [
      'Câu 1: kiểm đủ số lượng thuộc tính đề liệt kê (không sót trường), tách `Date` so sánh theo `(year, month, day)`, dùng `friend` + `std::ws` cho `operator>>` và `const T&` cho `operator<<`.',
      'Câu 2: kiểm tra đủ 4 bẫy truy vết — thiếu `: Base(...)`, copy ctor tham số truyền trị trước thân hàm, `Derived::operator=` không tự gọi `Base::operator=`, và cân bằng số cặp tạo = số cặp hủy (gồm cả tham số truyền trị).',
      'Câu 3.1: đối chiếu chính xác tên lớp, thứ tự tham số constructor, `virtual ~Base()`, và từng khoảng trắng/dấu câu so với `main()` mẫu.',
      'Câu 3.2: tách mọi trục thay đổi bằng giao diện và mẫu GoF phù hợp (Strategy, Composite, Decorator) thay vì thêm nhánh `if/else`, và **luôn vẽ lại sơ đồ lớp UML cập nhật**.',
    ],
  },

  // ===========================================================================
  // 2. ĐỀ THẬT CQ2022 (HK2 2023–2024) — 100 PHÚT · 3 CÂU (2.0 + 3.0 + 5.0)
  // ===========================================================================
  {
    examId: 'mock-CSC10003-cq2022',
    subjectCode: 'CSC10003',
    estimatedMinutes: 11,
    summary: String.raw`Đề tự luận **100 phút** gồm **3 câu** ($2.0 + 3.0 + 5.0 = 10.0$ điểm, được dùng tài liệu giấy; cấm dùng ` +
      '`std::stack`/`std::queue`' +
      String.raw`) phủ 3 mảng trụ cột: **(1)** Lý thuyết Template và phân biệt hàm ảo vs hàm thuần ảo; **(2)** Thiết kế Interface thuần ảo, tự cài đặt CTDL bằng danh sách liên kết đơn chuẩn Rule of Three kết hợp Exception Handling; **(3)** Phân tích thiết kế UML hệ thống đa phân cấp, cài đặt thống kê đa hình và mở rộng cấu trúc cây bằng **Composite Pattern**.`,
    items: [
      {
        id: 'prep-csc10003-cq2022-i1',
        questionRefs: 'Câu 1 (a)',
        topicTitle:
          'Lập trình Tổng quát với Template (`template <typename T>`) & An toàn Kiểu Biên dịch',
        relatedTopicId: 'CSC10003-c1-t3',
        coreFormulas: [
          {
            label: 'Cơ chế sinh thực thể tại thời điểm biên dịch (Compile-time Instantiation)',
            formula: String.raw`\texttt{template <typename T>}\; f(\texttt{const T\&}) \xrightarrow{\text{compile-time}} \big\{f(\texttt{int}),\; f(\texttt{double}),\; f(\texttt{string}),\dots\big\}`,
            condition:
              'Trình biên dịch tự sinh phiên bản hàm tương ứng với từng kiểu dữ liệu thực tế lúc gọi (đa hình tĩnh, **0 chi phí `vtable`** lúc chạy) và kiểm tra lỗi kiểu ngay lúc biên dịch.',
          },
        ],
        quickMethod:
          'Trả lời trọn vẹn 2 vế cho câu hỏi về Template: **(1) Mục tiêu**: nêu rõ 3 ý — lập trình tổng quát (*Generic Programming*) viết thuật toán một lần dùng cho nhiều kiểu dữ liệu; giảm trùng lặp code/dễ bảo trì so với viết nhiều hàm nạp chồng giống hệt nhau; bảo toàn an toàn kiểu tại compile-time (vượt trội macro `#define` và con trỏ `void*` trong C). **(2) Ví dụ Function Template**: khai báo ngắn gọn `template <typename T>` dùng tham chiếu hằng `const T&`, sau đó viết đoạn `main()` minh họa gọi trên ít nhất 2–3 kiểu khác nhau (`int`, `double`, `std::string`).',
        pitfall:
          'Gọi hàm template trên hai chuỗi hằng `"abc", "xyz"` mà không chỉ định rõ `<std::string>`: trình biên dịch suy diễn `T = const char*` nên phép `<` / `>` sẽ so sánh **địa chỉ con trỏ** thay vì nội dung chuỗi! Đồng thời chú ý cài **Function Template** (không viết nhầm thành Class Template nếu đề chỉ hỏi Function Template).',
      },
      {
        id: 'prep-csc10003-cq2022-i2',
        questionRefs: 'Câu 1 (b)',
        topicTitle:
          'Phân biệt Hàm ảo (`virtual`) vs Hàm thuần ảo (`= 0`) & Vai trò trong Kế thừa OOP',
        relatedTopicId: 'CSC10003-c5-t2',
        coreFormulas: [
          {
            label: 'Phân biệt cú pháp & hệ quả khởi tạo của lớp cơ sở',
            formula: String.raw`\texttt{virtual } R\ f()\;\{\dots\} \implies \text{concrete base}; \qquad \texttt{virtual } R\ f() = 0; \implies \text{Abstract Class (cannot instantiate)}`,
            condition:
              'Lớp con kế thừa Abstract Class **bắt buộc** ghi đè toàn bộ hàm thuần ảo nếu muốn khởi tạo đối tượng; nếu bỏ sót dù chỉ 1 hàm `= 0`, lớp con cũng trở thành Abstract Class.',
          },
          {
            label: 'Vai trò nền tảng của `virtual` trong kế thừa đa hình',
            formula: String.raw`\text{Base*}/\text{Base\&} \xrightarrow{\texttt{vptr} \to \texttt{vtable}} \text{Derived::}f(), \qquad \texttt{delete basePtr} \implies \texttt{virtual }{\sim}\text{Base}()`,
            condition:
              'Bật liên kết động (Runtime Polymorphism), hỗ trợ mở rộng không sửa mã gọi (OCP), và đảm bảo giải phóng bộ nhớ an toàn qua `virtual destructor`.',
          },
        ],
        quickMethod:
          'Trình bày đầy đủ 3 vế để ăn trọn điểm: **(1) Bảng so sánh 5 tiêu chí** (cú pháp, thân hàm mặc định, khả năng khởi tạo trực tiếp lớp cha, nghĩa vụ của lớp con, mục đích thiết kế); **(2) Một ví dụ C++ ngắn gọn** trong đó lớp cơ sở trừu tượng có **cả** một hàm thuần ảo `= 0` **lẫn** một hàm ảo thường có cài đặt mặc định, kèm `virtual ~Base() = default;` và đoạn gọi qua `Base*`; **(3) Giải thích tầm quan trọng của hàm ảo trong kế thừa** (kích hoạt đa hình động qua `vptr`/`vtable`, đạt OCP, và hàm hủy ảo tránh rò rỉ bộ nhớ).',
        pitfall:
          'Bỏ sót ý thứ 3 (*"Tại sao hàm ảo quan trọng cho việc kế thừa?"*), hoặc viết ví dụ minh họa lớp đa hình lại quên khai báo `virtual ~Base() = default;`.',
      },
      {
        id: 'prep-csc10003-cq2022-i3',
        questionRefs: 'Câu 2 (a–c)',
        topicTitle:
          'Interface thuần ảo, Cài đặt CTDL bằng Danh sách Liên kết Đơn $O(1)$ & Rule of Three',
        relatedTopicId: 'CSC10003-c2-t3',
        coreFormulas: [
          {
            label: 'Độ phức tạp thao tác đầu danh sách liên kết đơn có biến đếm kích thước',
            formula: String.raw`T(\text{push}) = O(1), \qquad T(\text{pop}) = O(1), \qquad T(\text{size}) = O(1), \qquad T(\text{clear}) = O(n)`,
            condition:
              'Đặt đỉnh ngăn xếp tại **node đầu (`head`)** của DSLK đơn và duy trì trường `_count` giúp cả thêm, lấy và đếm phần tử đều đạt $O(1)$ không cần duyệt lại danh sách.',
          },
          {
            label: 'Bộ Ba Kinh điển (The Big Three) bắt buộc khi tự cấp phát `Node*` bằng `new`',
            formula: String.raw`\text{Rule of Three} = \big\{\,{\sim}T(),\;\; T(\texttt{const } T\&),\;\; T\&\ \texttt{operator=}(\texttt{const } T\&)\,\big\}`,
            condition:
              'Destructor gọi `clear()`; ' +
              String.raw`Copy Constructor sao chép sâu giữ đúng thứ tự đỉnh $\to$ đáy; ` +
              'Copy Assignment kiểm tra tự gán `if (this != &other)` rồi mới `clear()` và sao chép sâu.',
          },
        ],
        quickMethod:
          '1) **Khai báo Interface C++**: một `class` chỉ gồm các hàm `public virtual ... = 0;` đúng chữ ký đề yêu cầu và **bắt buộc có `virtual ~I...() = default;`**. 2) **Khai báo lớp cài đặt**: kế thừa `public` interface, đặt `struct Node { int data; Node* next; };`, con trỏ `_top` (hoặc `_head`) và `_count` trong vùng `private`. 3) **Cài đặt thao tác**: thêm đầu bằng `_top = new Node(x, _top); ++_count;`; xóa đầu lưu giá trị `val = old->data` **trước** khi dời `_top = _top->next; delete old; --_count;`; `clear()` lặp `while (_top != nullptr)` giải phóng từng nút và đặt `_count = 0`. 4) Bổ sung đủ **Rule of Three** (dùng con trỏ đuôi `dstTail` khi deep-copy để không bị đảo ngược thứ tự phần tử).',
        pitfall:
          'Quên `virtual ~Interface()` (gây rò rỉ toàn bộ `Node` khi xóa qua con trỏ interface); quên `delete oldNode` trong hàm xóa hoặc đọc `oldNode->data` **sau** khi `delete oldNode` (use-after-free); quên cài Rule of Three dẫn đến **double-free** khi sao chép đối tượng; dùng thư viện STL cấm như `std::stack` / `std::list`.',
      },
      {
        id: 'prep-csc10003-cq2022-i4',
        questionRefs: 'Câu 2 (d)',
        topicTitle:
          'Xử lý Ngoại lệ C++ (`std::runtime_error`, `try/throw/catch`) & Kiểm thử 2 Kịch bản',
        relatedTopicId: 'CSC10003-c5-t3',
        coreFormulas: [
          {
            label: 'Khai báo ngoại lệ chuẩn & Bắt theo tham chiếu hằng chống Exception Slicing',
            formula: String.raw`\text{CustomEx} \longrightarrow \texttt{std::runtime\_error}, \qquad \texttt{try} \xrightarrow{\text{empty}} \texttt{throw CustomEx}(\dots) \longrightarrow \texttt{catch (const CustomEx\& ex)}`,
            condition:
              'Kiểm tra điều kiện rỗng (`_top == nullptr`) **ngay đầu hàm** trước khi đọc/hủy nút hay giảm `_count`; bắt ngoại lệ bằng `const CustomEx&` để giữ nguyên kiểu động và gọi `ex.what()`.',
          },
        ],
        quickMethod:
          '1) Định nghĩa lớp ngoại lệ kế thừa `std::runtime_error` (hoặc ném trực tiếp `std::underflow_error` / `std::runtime_error` từ `<stdexcept>`). 2) Chèn nhánh `if (_top == nullptr) throw ...;` ngay dòng đầu hàm lấy phần tử. 3) Trong `main()`, viết **hai khối `try/catch` rõ ràng**: khối 1 minh họa thao tác bình thường lấy hết phần tử thành công; khối 2 cố tình gọi thêm một lần trên cấu trúc rỗng để chứng minh khối `catch (const CustomEx& ex)` bắt và xử lý an toàn mà chương trình không crash.',
        pitfall:
          'Bắt ngoại lệ theo giá trị (`catch (std::runtime_error ex)`) gây cắt đối tượng (*Exception Slicing*); ném hằng số nguyên `throw -1;` thiếu ngữ nghĩa OOP; hoặc trong `main()` chỉ minh họa một trong hai kịch bản (thiếu trường hợp bình thường hoặc thiếu trường hợp lỗi).',
      },
      {
        id: 'prep-csc10003-cq2022-i5',
        questionRefs: 'Câu 3 (a–c)',
        topicTitle:
          'Thiết kế Đa phân cấp tuân thủ LSP, Thống kê Theo Loại & Mở rộng Cây bằng Composite Pattern',
        relatedTopicId: 'CSC10003-c6-t1',
        coreFormulas: [
          {
            label: 'Tổng hợp đa hình & Gom nhóm theo loại không cần `dynamic_cast`',
            formula: String.raw`V_{\text{total}} = \sum_{x \in \mathcal{P}} x.\text{getValue}(), \qquad V_{\text{byType}}[k] = \sum_{x.\text{getType}() = k} x.\text{getValue}()`,
            condition:
              'Đưa hàm thuần ảo `getType() const` (hoặc `accumulateByType(map&)`) vào lớp cơ sở để lớp thống kê chỉ dùng `std::map<std::string, double>` — tuân thủ tuyệt đối OCP.',
          },
          {
            label: 'Quy tắc đệ quy của Composite Pattern cho nhánh cây lồng nhiều cấp',
            formula: String.raw`\text{Val}(\text{Node}) = \sum_{c \in \text{children}} \text{Val}(c), \qquad \text{Count}(\text{Node}) = \sum_{c \in \text{children}} \text{Count}(c)`,
            condition:
              'Tín hiệu nhận diện **Composite**: *"cấu trúc dạng cây, mỗi nhóm chứa cả đối tượng lá lẫn nhóm con, và giá trị/thông tin của nhóm là tổng hợp của các thành phần con"*.',
          },
        ],
        quickMethod:
          '1) **UML ban đầu (3a)**: tách rõ 2 cây kế thừa độc lập — cây thực thể dữ liệu (abstract base + các lớp con có công thức `getValue()` riêng) và cây vai trò người dùng (abstract `User` chứa `vector<Base*>` + hook ảo `canAdd()`; hai lớp con ngang hàng đặt chính sách giới hạn khác nhau nhằm tôn trọng **Liskov Substitution Principle — LSP**, tránh cho lớp không giới hạn kế thừa lớp bị giới hạn). 2) **Cài đặt thống kê (3b)**: lớp cha cài sẵn hàm tính tổng và in danh sách dùng chung; lớp nâng cao chỉ cần bổ sung hàm thống kê theo từng loại dựa trên `getType()` + `std::map`. 3) **Mở rộng dạng cây (3c)**: chèn lớp trừu tượng gốc `Component` làm cha chung của cả `LeafBase` và lớp tổ hợp `CompositeContainer` (lưu một `vector<Component*>` duy nhất), rồi chuyển danh mục của `User` sang `vector<Component*>` và vẽ lại sơ đồ lớp.',
        pitfall:
          'Tách mỗi loại thực thể thành một `vector` riêng trong `User` (phá vỡ đa hình và bế tắc hoàn toàn ở câu mở rộng cây); dùng chuỗi `if (dynamic_cast<...>)` để gom nhóm theo loại; dùng `int * int` dễ tràn số 32-bit thay vì ép sang `double`; hoặc trong lớp Composite lại tách 2 mảng riêng cho lá và nhóm con thay vì một `vector<Component*>` thống nhất.',
      },
    ],
    examChecklist: [
      'Câu 1: kiểm tra đủ 2 vế cho Template (mục tiêu + Function Template + gọi trên nhiều kiểu, lưu ý `<std::string>`) và đủ 3 vế cho Virtual vs Pure Virtual (bảng so sánh + code ví dụ có `virtual ~Base()` + vai trò trong kế thừa).',
      'Câu 2: KHÔNG dùng `std::stack`/`std::queue`; interface có đủ hàm `= 0` và `virtual ~I()`; DSLK đơn thao tác đầu $O(1)$ + Rule of Three + ngoại lệ kế thừa `std::runtime_error` kèm `main()` 2 khối `try/catch`.',
      'Câu 3a–b: vẽ đúng quan hệ UML (`--|>`, `*--`, bội số, `+ / - / #`), dùng đa hình `getValue()` / `getType()` và `double` tránh tràn số — tuyệt đối không dùng `dynamic_cast` để rẽ nhánh loại.',
      'Câu 3c: nhận diện đúng **Composite Pattern**, dùng **một** lớp gốc trừu tượng chung cho lá và nhóm con, đảm bảo cả thống kê theo loại lẫn giới hạn số lượng lá vẫn đệ quy xuyên cây.',
    ],
  },

  // ===========================================================================
  // 3. ĐỀ LUYỆN CHUẨN CK 2026–2027 #01 — 100 PHÚT · 3 CÂU (4.0 + 2.0 + 4.0)
  // ===========================================================================
  {
    examId: 'mock-CSC10003-2026-1',
    subjectCode: 'CSC10003',
    estimatedMinutes: 12,
    summary: String.raw`Đề luyện chuẩn cấu trúc CK 2026–2027 (**100 phút · Không tài liệu · 01 bài toán thống nhất gồm 3 câu ` +
      '`4.0 + 2.0 + 4.0 = 10.0`' +
      String.raw` điểm**). Trọng tâm đề #01 xoay quanh bộ ba mẫu thiết kế **Composite – Strategy – Singleton**, phân biệt sắc nét **Composition (` +
      '`*--`' +
      String.raw`) vs Aggregation (` +
      '`o--`' +
      String.raw`) & bất biến Snapshot**, cơ chế **` +
      '`virtual ~`' +
      String.raw` / Abstract Class / Object Slicing / ` +
      '`vptr`/`vtable`' +
      String.raw`**, và kỹ thuật viết C++17 sạch bằng Smart Pointers RAII.`,
    items: [
      {
        id: 'prep-csc10003-2026-1-i1',
        questionRefs: 'Câu 1 (a)',
        topicTitle:
          'Ký pháp UML Class Diagram & Nhận diện Bộ Ba Mẫu Composite – Strategy – Singleton',
        relatedTopicId: 'CSC10003-c3-t1',
        coreFormulas: [
          {
            label: 'Thang độ gắn kết 6 quan hệ UML cốt lõi (Coupling Ladder)',
            formula: String.raw`\texttt{..>}\ (\text{Dep}) < \texttt{-->}\ (\text{Assoc}) < \texttt{o--}\ (\text{Aggr}) < \texttt{*--}\ (\text{Comp}); \qquad \text{Is-A: } \texttt{--|>}\ (\text{Extends}) \;\big|\; \texttt{..|>}\ (\text{Implements})`,
            condition:
              'Hình thoi (`*--`, `o--`) **luôn đặt sát lớp Toàn thể (Whole)**; tam giác rỗng (`--|>`, `..|>`) **luôn chĩa về lớp Cha / Interface**; ghi đủ bội số (`1`, `0..*`, `1..*`) ở hai đầu cạnh.',
          },
          {
            label: 'Quy luật giá tổ hợp đệ quy (Composite) & Ràng buộc chiết khấu an toàn (Strategy)',
            formula: String.raw`P_{\text{group}} = (1 - r)\sum_{k=1}^{m} P_k \quad (0 \le r < 1), \qquad \text{Final} = \max\!\Big(0,\; S - \min\big(S,\, D(S)\big)\Big)`,
            condition:
              'Mọi phần tử lá và nhóm lồng nhau cùng cài đặt một giao diện chung để tính $P_k$ đệ quy; chiến lược chiết khấu $D(S)$ luôn được chặn trên bởi tạm tính $S$ để tổng thanh toán không bao giờ âm.',
          },
        ],
        quickMethod:
          'Đọc đề Câu 1 và khoanh nhanh 4 tín hiệu thiết kế trước khi vẽ UML: (1) *"tổ hợp chứa phần tử đơn lẫn tổ hợp con nhiều cấp"* -> **Composite** (`Leaf ..|> IItem`, `Group ..|> IItem`, `Group "1" o-- "0..*" IItem`); (2) *"đổi linh hoạt chính sách tính/giảm giá lúc runtime"* -> **Strategy** (`Context --> IStrategy`, các lớp chính sách `..|> IStrategy`); (3) *"chỉ tồn tại duy nhất một bộ cấp mã toàn cục"* -> **Singleton** (`<<singleton>>`, `-ctor()`, `+getInstance()$` gạch chân static); (4) *"chứng từ gồm nhiều dòng chi tiết sống gắn chặt với nó"* -> **Composition** (`Header "1" *-- "1..*" LineItem`) trong khi dòng chi tiết tham chiếu thực thể danh mục dùng chung qua **Aggregation** (`LineItem "0..*" o-- "1" IItem`). Ghi đủ `+ / - / #`, stereotype và tên phương thức cốt lõi.',
        pitfall:
          'Vẽ nhầm `*--` (Composition) giữa dòng chứng từ với thực thể danh mục dùng chung (sai ngữ nghĩa vòng đời); nhầm mũi tên kế thừa `--|>` với thực thi giao diện `..|>`; quên ghi constructor `private` và hàm `static getInstance()` trên lớp Singleton.',
      },
      {
        id: 'prep-csc10003-2026-1-i2',
        questionRefs: 'Câu 1 (b)',
        topicTitle:
          'Lập luận Lựa chọn Design Pattern & Chứng minh Khả năng Mở rộng theo SOLID (SRP, OCP, DIP)',
        relatedTopicId: 'CSC10003-c3-t2',
        coreFormulas: [
          {
            label: 'Sơ đồ Đảo ngược Phụ thuộc (DIP) đảm bảo Đóng-Mở (OCP)',
            formula: String.raw`\text{High-Level Context} \longrightarrow \text{Abstract Interface} \longleftarrow \text{New Concrete Class} \implies \Delta_{\text{Context}} = 0`,
            condition:
              'Lớp điều phối cấp cao chỉ giữ con trỏ/tham chiếu tới Interface, hoàn toàn không biết các lớp cụ thể; nhờ đó thêm biến thể mới không phải sửa bất kỳ dòng mã cũ nào.',
          },
        ],
        quickMethod:
          'Trình bày Câu 1(b) theo đúng 2 khung chấm điểm: **(1) Bảng 3 dòng giải thích Design Patterns**: mỗi pattern nêu rõ [Các lớp tham gia trong sơ đồ Câu 1a] + [Vấn đề nghiệp vụ giải quyết cụ thể]. **(2) Chứng minh SOLID cho từng kịch bản mở rộng**: chỉ rõ **SRP** (mỗi lớp một trục trách nhiệm), **DIP** (lớp điều phối phụ thuộc giao diện nào), rồi mô tả 2 bước mở rộng: tạo lớp mới kế thừa giao diện tương ứng + ghi đè đúng hàm thuần ảo -> kết luận **0 dòng mã bị sửa** ở lớp điều phối và lớp tổ hợp hiện có.',
        pitfall:
          'Chép lý thuyết SOLID chung chung mà không nhắc đích danh tên giao diện và lớp cụ thể từ sơ đồ Câu 1(a); hoặc thiết kế `enum` + `switch/case` trong lớp điều phối làm mâu thuẫn hoàn toàn với lập luận OCP.',
      },
      {
        id: 'prep-csc10003-2026-1-i3',
        questionRefs: 'Câu 2 (a)',
        topicTitle:
          'Composition (`*--`) vs Aggregation (`o--`), Lưu trữ C++ & Bất biến Chụp Giá (Snapshot)',
        relatedTopicId: 'CSC10003-c3-t1',
        coreFormulas: [
          {
            label: 'Ánh xạ quan hệ sở hữu UML sang cấu trúc lưu trữ chuẩn C++17',
            formula: String.raw`\text{Composition } (\texttt{*--}) \mapsto \texttt{vector<Part>} \text{ / } \texttt{unique\_ptr<Part>}; \qquad \text{Aggregation } (\texttt{o--}) \mapsto \texttt{shared\_ptr<const T>} \text{ / non-owning } \texttt{const T*}`,
            condition:
              'Composition gắn chặt vòng đời (hủy Whole hủy luôn Part, sở hữu độc quyền); Aggregation tách rời vòng đời (Part dùng chung cho nhiều Whole và vẫn tồn tại sau khi một Whole bị hủy).',
          },
          {
            label: 'Bất biến giá trị lịch sử nhờ cơ chế Snapshot tại thời điểm lập chứng từ $t_0$',
            formula: String.raw`\text{LineTotal}(t_0) = q \cdot p_{\text{snapshot}}(t_0) \quad \text{remains unchanged when } p_{\text{catalog}}(t_1) \neq p_{\text{catalog}}(t_0)`,
            condition:
              'Chụp giá trị `snapshot = target->getPrice()` ngay trong constructor của dòng chi tiết để bảo vệ chứng từ đã chốt khỏi mọi điều chỉnh giá danh mục về sau.',
          },
        ],
        quickMethod:
          'Quy tắc vàng của Câu 2 chuẩn 2026–2027: **mọi luận điểm phải neo trực tiếp vào tên lớp, thuộc tính, phương thức ở Câu 1** (nếu chỉ lấy ví dụ chung chung sẽ bị trừ tối thiểu 50% điểm!). Kẻ bảng 3 hàng so sánh trực tiếp cặp Composition và cặp Aggregation trong sơ đồ của bạn theo: (i) vòng đời đối tượng, (ii) quyền chia sẻ, (iii) kiểu thành viên C++ tương ứng. Sau đó lập luận ngắn gọn lý do chụp `snapshot`: vì quan hệ tới danh mục là Aggregation dùng chung, nếu truy vấn lại `getPrice()` sau khi danh mục tăng/giảm giá thì toàn bộ chứng từ lịch sử sẽ sai lệch.',
        pitfall:
          'Trả lời lý thuyết sách giáo khoa kiểu *"Xe – Bánh xe"* mà không gắn tên lớp/thuộc tính từ Câu 1; hoặc quên liên hệ giữa tính **dùng chung của Aggregation** với nhu cầu bắt buộc phải chụp giá `snapshot`.',
      },
      {
        id: 'prep-csc10003-2026-1-i4',
        questionRefs: 'Câu 2 (b)',
        topicTitle:
          'Virtual Destructor, Lớp Trừu tượng, Object Slicing & Cơ chế `vptr`/`vtable` trong Container',
        relatedTopicId: 'CSC10003-c5-t1',
        coreFormulas: [
          {
            label: 'Hai hệ quả khi lưu đa hình trực tiếp theo giá trị `vector<Base>` thay vì con trỏ',
            formula: String.raw`\texttt{vector<Base>} \implies \begin{cases} \text{Compile Error} & \text{if } \text{Base is Abstract (has } = 0\text{)} \\ \text{Object Slicing} & \text{if } \text{Base is Concrete (extra fields + dynamic } \texttt{vptr} \text{ stripped)} \end{cases}`,
            condition:
              'Đa hình động (Dynamic Binding qua `vptr`/`vtable`) trong C++ **chỉ hoạt động** thông qua con trỏ (`Base*`, `shared_ptr<Base>`, `unique_ptr<Base>`) hoặc tham chiếu (`Base&`).',
          },
          {
            label: 'Cơ chế giải phóng đa hình an toàn nhờ `virtual ~Base()`',
            formula: String.raw`\texttt{delete basePtr} \xrightarrow{\texttt{vptr} \to \texttt{vtable}} {\sim}\text{Derived}() \to {\sim}\text{Derived::members} \to {\sim}\text{Base}()`,
            condition:
              'Nếu thiếu `virtual` trên `~Base()`, lệnh hủy đối tượng lớp con qua con trỏ lớp cha rơi vào **Undefined Behavior**, bỏ qua destructor lớp con và gây **rò rỉ bộ nhớ** các container/tài nguyên bên trong.',
          },
        ],
        quickMethod:
          'Trả lời dứt khoát 3 ý gắn tên lớp cụ thể từ Câu 1: (1) Vai trò `virtual ~Interface() = default;` khi hủy một nút tổ hợp qua con trỏ giao diện — chỉ rõ thành viên nào (như `vector` con bên trong lớp tổ hợp) sẽ bị rò rỉ nếu thiếu `virtual`; (2) Phân tích `std::vector<Interface>`: **trường hợp 1** báo lỗi biên dịch ngay vì Interface có hàm thuần ảo `= 0` (Abstract Class không khởi tạo được giá trị); (3) **trường hợp 2** giả sử bỏ `= 0`, đẩy lớp con vào theo giá trị vẫn gây **Object Slicing** (cắt bỏ thuộc tính riêng và cố định `vptr` vào `vtable` lớp cha, làm hỏng đa hình động).',
        pitfall:
          'Chỉ nêu Object Slicing mà quên lỗi biên dịch không thể khởi tạo Abstract Class (phải nêu đủ cả hai tầng phân tích mới đạt trọn điểm); nhầm `std::vector<Base&>` là hợp lệ (C++ cấm vector chứa tham chiếu).',
      },
      {
        id: 'prep-csc10003-2026-1-i5',
        questionRefs: 'Câu 3',
        topicTitle:
          'Cài đặt C++17 Chuẩn Giấy Thi: Meyers Singleton, Smart Pointers RAII & Kiểm tra Biên',
        relatedTopicId: 'CSC10003-c6-t3',
        coreFormulas: [
          {
            label: 'Mẫu Meyers Singleton chuẩn C++17 (an toàn luồng, cấm sao chép)',
            formula: String.raw`\texttt{S(const S\&) = delete},\quad \texttt{S\& operator=(const S\&) = delete}, \qquad \texttt{static S\& getInstance()}`,
            condition:
              'Đặt constructor ở vùng `private`, khai báo `static S instance;` bên trong `getInstance()` và trả về tham chiếu `S&` — không cần `new`/`delete` thủ công.',
          },
          {
            label: 'Tập bất biến kiểm tra đầu vào ném `std::invalid_argument`',
            formula: String.raw`\text{price} \ge 0,\quad \text{qty} > 0,\quad 0 \le r < 1,\quad \text{ptr} \neq \texttt{nullptr},\quad \text{child.get()} \neq \texttt{this}`,
            condition:
              'Kiểm tra ngay trong constructor và hàm `add`/`set`; chặn `child.get() == this` giúp tránh vòng lặp đệ quy vô hạn (stack overflow) trong Composite.',
          },
        ],
        quickMethod:
          'Giữ nhất quán 100% tên lớp/phương thức từ Câu 1 khi code giấy: (1) Interface thuần ảo có `virtual ~I() = default;` và mọi hàm đọc đều đánh dấu `const`; (2) Dùng `std::shared_ptr<IItem>` cho quan hệ dùng chung (Aggregation giữa danh mục, tổ hợp và dòng chứng từ) và `std::unique_ptr<IStrategy>` kèm `std::move` cho chiến lược sở hữu độc quyền; (3) Ghi rõ `override` trên mọi phương thức lớp con; (4) Chặn biên chiết khấu bằng `std::min(flat, subtotal)` và `std::max(0.0, subtotal - discount)`; (5) Viết `main()` bao phủ đủ mọi kịch bản yêu cầu và khối `try/catch (const std::invalid_argument&)`.',
        pitfall:
          'Dùng `std::unique_ptr` cho thực thể cần dùng chung ở cả tổ hợp lẫn dòng chứng từ (không sao chép/chia sẻ được -> lỗi biên dịch); quên kiểm tra `item.get() == this` trong Composite; quên chặn giảm giá vượt tạm tính khiến tổng tiền âm; quên `std::move` khi gán `unique_ptr`.',
      },
    ],
    examChecklist: [
      'Phân bổ thời gian chuẩn 100 phút không tài liệu: **35 phút Câu 1 (4đ) · 20 phút Câu 2 (2đ) · 40 phút Câu 3 (4đ) · 5 phút rà soát**.',
      'Câu 1: rà đủ 6 loại ký hiệu UML (`..|>`, `*--`, `o--`, `-->`, `..>`), bội số hai đầu, `+ / - / #`, và lập luận mở rộng SOLID gắn tên lớp cụ thể.',
      'Câu 2: kiểm tra lại **mọi ý trả lời đã dẫn chứng trực tiếp tên lớp/thuộc tính/hàm từ Câu 1** (không viết lý thuyết suông) và nêu đủ cả Abstract Class lẫn Object Slicing.',
      'Câu 3: kiểm tra đồng bộ tên với Câu 1, `virtual ~`, `override`, `const`, `= delete` trên Singleton, `std::shared_ptr`/`std::unique_ptr` + `std::move`, và khối `try/catch` kiểm thử.',
    ],
  },

  // ===========================================================================
  // 4. ĐỀ LUYỆN CHUẨN CK 2026–2027 #02 — 100 PHÚT · 3 CÂU (4.0 + 2.0 + 4.0)
  // ===========================================================================
  {
    examId: 'mock-CSC10003-2026-2',
    subjectCode: 'CSC10003',
    estimatedMinutes: 12,
    summary: String.raw`Đề luyện chuẩn cấu trúc CK 2026–2027 (**100 phút · Không tài liệu · 01 bài toán thống nhất gồm 3 câu ` +
      '`4.0 + 2.0 + 4.0 = 10.0`' +
      String.raw` điểm**). Đề #02 tập trung vào hệ phân cấp cây lưu trữ phối hợp **4 mẫu GoF (Composite – Singleton – Prototype – Object Adapter)**, phân biệt **Abstract Class vs Pure Interface**, phân tích **Stack Unwinding gây rò rỉ bộ nhớ & giải pháp RAII (` +
      '`std::unique_ptr`' +
      String.raw`) + Rule of Three**, và cài đặt **Strong Exception Safety** trong C++17.`,
    items: [
      {
        id: 'prep-csc10003-2026-2-i1',
        questionRefs: 'Câu 1 (a)',
        topicTitle:
          'UML Đa mẫu Thiết kế: Composite – Singleton – Prototype (`clone`) – Object Adapter',
        relatedTopicId: 'CSC10003-c6-t1',
        coreFormulas: [
          {
            label: 'Cấu trúc Object Adapter tích hợp lớp thư viện cũ không được phép chỉnh sửa',
            formula: String.raw`\text{Adapter} \;\texttt{--|>}\; \text{TargetBase}, \qquad \text{Adapter} \;\texttt{-->}\; \text{LegacyAdaptee}\quad (\text{Adaptee untouched})`,
            condition:
              'Adapter kế thừa giao diện mục tiêu (`TargetBase`) và **chứa/bọc** đối tượng `LegacyAdaptee` bên trong để dịch tên hàm và quy đổi đơn vị đo.',
          },
          {
            label: 'Công thức quy đổi nguyên làm tròn lên & Bất biến dung lượng chứa hữu hạn',
            formula: String.raw`\left\lceil \frac{b}{U} \right\rceil = \begin{cases} 0 & \text{if } b = 0 \\ \left\lfloor \dfrac{b + U - 1}{U} \right\rfloor & \text{if } b > 0 \end{cases}, \qquad \text{Free} = \text{Capacity} - \sum_{i} S_i \ge 0`,
            condition:
              'Với quy đổi đơn vị nhị phân ($U = 1024$), dùng `(b + 1023) / 1024` (xử lý riêng `b == 0`) giúp mọi dữ liệu dương nhỏ hơn $U$ vẫn được làm tròn lên đúng $1$ đơn vị.',
          },
        ],
        quickMethod:
          'Nhận diện nhanh 4 tín hiệu mẫu GoF trên sơ đồ lớp UML: (1) Cây đối tượng lá + nút chứa đệ quy nhiều tầng -> **Composite** (`AbstractNode` có `#name`, `getSize()*`, `clone()*`; `Container "1" *-- "0..*" AbstractNode`); (2) Trình quản lý duy nhất toàn hệ thống -> **Singleton** (`<<singleton>>`, private ctor, static `getInstance()$`); (3) Nhân bản sâu một nhánh bất kỳ qua con trỏ lớp cha mà không biết kiểu cụ thể -> **Prototype** (`virtual unique_ptr<Base> clone() const = 0`); (4) Gắn lớp thư viện bên thứ ba có API/đơn vị khác vào cây hiện tại mà không sửa mã nguồn thư viện -> **Object Adapter**. Thể hiện thêm quan hệ ném ngoại lệ bằng mũi tên phụ thuộc `Manager ..> CustomException`.',
        pitfall:
          'Cho lớp thư viện cũ kế thừa trực tiếp `TargetBase` (phá luật "không được sửa Adaptee" của Adapter Pattern!); chia nguyên `b / 1024` thay vì làm tròn lên `(b + 1023) / 1024`; vẽ nhầm `o--` thay vì `*--` khi lớp chứa sở hữu hoàn toàn vòng đời các nút con.',
      },
      {
        id: 'prep-csc10003-2026-2-i2',
        questionRefs: 'Câu 1 (b)',
        topicTitle:
          'Phối hợp 4 Mẫu Thiết kế & Chứng minh Khả năng Mở rộng theo OCP / DIP',
        relatedTopicId: 'CSC10003-c3-t2',
        coreFormulas: [
          {
            label: 'Nhân bản sâu đệ quy (Prototype trên Composite) & Nguyên tắc Mở rộng OCP',
            formula: String.raw`\text{clone}(\text{Composite}) = \text{Composite}\!\big(\{\,c.\text{clone}() : c \in \text{children}\,\}\big), \qquad \text{Manager} \longrightarrow \text{AbstractNode}`,
            condition:
              'Nhờ ủy quyền `child->clone()` đa hình, lớp chứa sao chép sâu xuyên qua mọi lớp lá, nút con và cả lớp Adapter mà không dùng `typeid` hay `dynamic_cast`.',
          },
        ],
        quickMethod:
          'Trong Câu 1(b), liên kết 4 pattern thành một bức tranh vận hành thống nhất thay vì định nghĩa rời rạc: **Singleton** giữ điểm quản lý tập trung; **Composite** cho phép lớp quản lý cộng dồn kích thước đồng nhất qua một hàm ảo; **Prototype** cho phép sao chép sâu độc lập toàn cây; **Object Adapter** chuyển đổi nguồn ngoài về đúng hợp đồng nút cơ sở. Khi chứng minh mở rộng (thêm loại nút nén mới hoặc nhà cung cấp ngoài thứ hai), khẳng định **DIP** (lớp quản lý và nút chứa chỉ phụ thuộc lớp trừu tượng gốc) -> chỉ cần thêm lớp con mới kế thừa gốc và cài đặt các hàm thuần ảo, **0 dòng mã cũ bị sửa (OCP)**.',
        pitfall:
          'Quên giải thích sự phối hợp giữa **Prototype (`clone`)** với **Composite** và **Adapter** (nếu Adapter quên cài `clone()` thì sao chép nhánh chứa Adapter sẽ gãy!); hoặc chứng minh OCP mà không chỉ rõ lớp nào giữ nguyên không đổi.',
      },
      {
        id: 'prep-csc10003-2026-2-i3',
        questionRefs: 'Câu 2 (a)',
        topicTitle:
          'Phân biệt Abstract Class vs Pure Interface & Lý do Bắt buộc Hàm Thuần ảo (`= 0`)',
        relatedTopicId: 'CSC10003-c5-t2',
        coreFormulas: [
          {
            label: 'Ranh giới cấu trúc trong C++: Abstract Class vs Pure Interface',
            formula: String.raw`\text{Abstract Class} = \big\{\text{shared state } \#m,\; \text{ctor},\; \text{common methods},\; \ge 1\text{ pure virtual } (= 0)\big\}`,
            condition:
              'Ngược lại, **Pure Interface** trong C++ không có thuộc tính dữ liệu thành viên, chỉ gồm `virtual ~I() = default;` và các hàm thuần ảo `= 0` (rất an toàn cho đa kế thừa giao diện).',
          },
        ],
        quickMethod:
          'Neo trực tiếp vào lớp cơ sở trừu tượng trong sơ đồ Câu 1 của bạn: (1) Lập bảng so sánh 3 tiêu chí giữa **Abstract Class** (của hệ thống Câu 1 — có thuộc tính dùng chung `#name_`, constructor kiểm tra tên hợp lệ và getter/setter cài sẵn theo DRY) với **Pure Interface** (không trạng thái, chỉ hợp đồng hành vi). (2) Nêu đủ **2 lý do** phương thức đo kích thước phải là thuần ảo `= 0` thay vì trả mặc định `0`: **(i) Ngữ nghĩa miền bài toán** (một nút trừu tượng chung không có quy tắc tính kích thước thống nhất giữa lá, nút cố định, nút tổ hợp và Adapter); **(ii) Cưỡng chế lúc biên dịch** (ngăn tạo đối tượng lớp gốc vô nghĩa và ép trình biên dịch báo lỗi ngay nếu lớp con mới quên `override`, tránh âm thầm trả sai `0`).',
        pitfall:
          'Định nghĩa Abstract Class và Pure Interface chung chung mà không chỉ ra thuộc tính `#name_` và hàm cài sẵn của lớp gốc ở Câu 1; hoặc chỉ nêu 1 trong 2 lý do của hàm thuần ảo `= 0`.',
      },
      {
        id: 'prep-csc10003-2026-2-i4',
        questionRefs: 'Câu 2 (b)',
        topicTitle:
          'Stack Unwinding, Rò rỉ Bộ nhớ khi Ném Ngoại lệ, RAII (`unique_ptr`) & Rule of Three',
        relatedTopicId: 'CSC10003-c5-t3',
        coreFormulas: [
          {
            label: 'Hành vi của Stack Unwinding với Con trỏ thô vs Con trỏ thông minh RAII',
            formula: String.raw`\texttt{throw} \implies \begin{cases} \texttt{Base* p = new Derived()} & \to \text{stack pointer destroyed, heap object LEAKED} \\ \texttt{unique\_ptr<Base> p} & \to {\sim}\texttt{unique\_ptr}() \to \texttt{virtual }{\sim}\text{Base}() \text{ (0 leak)} \end{cases}`,
            condition:
              'Stack Unwinding **chỉ** gọi destructor của các đối tượng cấp phát trên **Stack** khi thoát khung hàm; nó **không** tự `delete` vùng nhớ Heap mà con trỏ thô đang trỏ tới.',
          },
          {
            label: 'Rule of Three + Copy-and-Swap khi tự quản lý `vector<Base*>` bằng con trỏ thô',
            formula: String.raw`\text{Rule of Three} = \big\{\,{\sim}C()\text{ deletes all},\;\; C(\texttt{const } C\&)\text{ via } \texttt{clone()},\;\; \texttt{operator=}\text{ via Copy-and-Swap}\,\big\}`,
            condition:
              'Copy sâu bằng `clone()` ngăn lỗi **double-free**; kỹ thuật tạo bản sao tạm trước khi xóa cũ trong `operator=` đảm bảo dữ liệu gốc không hỏng nếu cấp phát ném ngoại lệ.',
          },
        ],
        quickMethod:
          'Trả lời theo tiến trình nhân–quả 3 bước rõ ràng, gắn tên lớp và ngoại lệ của Câu 1: **(1) Nguyên nhân Memory Leak**: khi cấp phát `new` vào raw pointer rồi gọi hàm thêm vào vùng chứa, nếu vượt dung lượng và `throw` ngoại lệ trước khi lưu vào container (hoặc trước dòng `delete`), Stack Unwinding nhảy thẳng ra `catch` khiến vùng nhớ Heap mất chủ vĩnh viễn. **(2) Giải pháp RAII (`std::unique_ptr<Base>`)**: quyền sở hữu Heap gắn chặt vào biến Stack `unique_ptr`; khi `throw` xảy ra trước `push_back(std::move(entry))`, `~unique_ptr()` tự động chạy trong lúc Stack Unwinding và gọi `virtual ~Base()` giải phóng sạch cả cây con. **(3) Vai trò Rule of Three**: phân tích đủ 3 hàm (Destructor, Deep Copy Constructor, Exception-Safe Copy Assignment) nếu lớp tổ hợp dùng `std::vector<Base*>` thô.',
        pitfall:
          'Hiểu sai rằng Stack Unwinding tự động giải phóng bộ nhớ `new` của con trỏ thô; ' +
          String.raw`quên giải thích hậu quả **shallow copy $\to$ double-free** ở Rule of Three; ` +
          'quên nêu yêu cầu kiểm tra điều kiện **trước** khi biến đổi trạng thái container.',
      },
      {
        id: 'prep-csc10003-2026-2-i5',
        questionRefs: 'Câu 3',
        topicTitle:
          'Cài đặt C++17: Strong Exception Safety, Deep Clone Đệ quy, Adapter & Custom Exception',
        relatedTopicId: 'CSC10003-c6-t3',
        coreFormulas: [
          {
            label: 'Nguyên tắc Strong Exception Safety (Kiểm tra trước — Ghi nhận sau)',
            formula: String.raw`\text{Check}(\text{needed} \le \text{free}) \xrightarrow{\text{false}} \texttt{throw CustomEx}\;(\text{state untouched}); \qquad \xrightarrow{\text{true}} \texttt{entries.push\_back(std::move(item))}`,
            condition:
              'Tuyệt đối không đẩy phần tử vào container rồi mới kiểm tra tràn dung lượng; đảm bảo nếu ngoại lệ xảy ra, trạng thái vùng chứa giữ nguyên như trước lời gọi.',
          },
          {
            label: 'Định nghĩa ngoại lệ tùy chỉnh kế thừa `std::runtime_error`',
            formula: String.raw`\texttt{class CustomEx : public std::runtime\_error}; \qquad \text{getters: }\texttt{const noexcept}`,
            condition:
              'Truyền chuỗi mô tả lên `std::runtime_error(msg)` trong initializer list và lưu thêm các thông số ngữ cảnh (cần bao nhiêu, còn trống bao nhiêu).',
          },
        ],
        quickMethod:
          'Sắp xếp thứ tự code giấy 1 file để biên dịch mượt từ trên xuống dưới: (1) Lớp ngoại lệ kế thừa `std::runtime_error`; (2) `enum class` & lớp cơ sở trừu tượng (`virtual ~Base() = default;`, `const = 0`); (3) Các lớp lá + lớp thư viện cũ + lớp Object Adapter (làm tròn lên `(bytes + 1023) / 1024` khi `bytes > 0`, cài đủ `clone()`); (4) Lớp Composite giữ `std::vector<std::unique_ptr<Base>>` có `getSize()` đệ quy và `clone()` tạo nút mới rồi lặp `copy->add(child->clone())`; (5) Lớp quản lý dung lượng kiểm tra `needed > free` trước khi `push_back(std::move(...))`; (6) Meyers Singleton; (7) `main()` kiểm thử cây lồng nhau, chứng minh bản sao `clone()` độc lập với bản gốc, và khối `try/catch (const CustomEx&)` xác nhận dung lượng trống không đổi sau lỗi.',
        pitfall:
          'Đẩy phần tử vào `vector` rồi mới kiểm tra tràn dung lượng (làm hỏng Strong Exception Safety); copy nông trong `clone()` khiến sửa bản sao làm thay đổi luôn bản gốc; quên `std::move` với `std::unique_ptr`; bắt ngoại lệ theo giá trị `catch (CustomEx ex)` thay vì `const CustomEx& ex`.',
      },
    ],
    examChecklist: [
      'Phân bổ thời gian chuẩn 100 phút không tài liệu: **35 phút Câu 1 (4đ) · 20 phút Câu 2 (2đ) · 40 phút Câu 3 (4đ) · 5 phút rà soát**.',
      'Câu 1: kiểm tra Adapter kế thừa Target và bọc Adaptee (`-->`), tuyệt đối không sửa Adaptee; kiểm tra đủ 4 pattern (Composite, Singleton, Prototype, Adapter) và bội số `*--`.',
      'Câu 2: bám sát tên lớp/ngoại lệ của Câu 1; nêu đủ 2 lý do của `= 0`, cơ chế Stack Unwinding rò rỉ raw pointer, giải pháp `std::unique_ptr` RAII và đủ 3 hàm của Rule of Three.',
      'Câu 3: kiểm tra công thức làm tròn lên `(b + U - 1) / U` (có nhánh `b == 0`), **kiểm tra dung lượng trước khi `push_back`**, `clone()` đệ quy sâu, và bắt ngoại lệ bằng `const CustomEx&`.',
    ],
  },

  // ===========================================================================
  // 5. ĐỀ LUYỆN CHUẨN CK 2026–2027 #03 — 100 PHÚT · 3 CÂU (4.0 + 2.0 + 4.0)
  // ===========================================================================
  {
    examId: 'mock-CSC10003-2026-3',
    subjectCode: 'CSC10003',
    estimatedMinutes: 12,
    summary: String.raw`Đề luyện chuẩn cấu trúc CK 2026–2027 (**100 phút · Không tài liệu · 01 bài toán thống nhất gồm 3 câu ` +
      '`4.0 + 2.0 + 4.0 = 10.0`' +
      String.raw` điểm**). Đề #03 kết hợp **Factory Method – Strategy – Composite**, kiểm tra lý thuyết gắn thiết kế về **Thứ tự Constructor/Destructor đa hình (` +
      '`Base* p = new Derived`' +
      String.raw`)**, **Static vs Dynamic Binding, ` +
      '`override`' +
      String.raw` và chuỗi ` +
      '`const`' +
      String.raw`-correctness với ` +
      '`operator<<`' +
      String.raw`**, cùng các kỹ thuật cài đặt C++17: **Forward Declaration**, **Move-only container** và **nạp chồng ` +
      '`friend operator<<`' +
      String.raw`**.`,
    items: [
      {
        id: 'prep-csc10003-2026-3-i1',
        questionRefs: 'Câu 1 (a)',
        topicTitle:
          'UML Kết hợp Factory Method – Strategy – Composite & Hook Đa hình Chống `dynamic_cast`',
        relatedTopicId: 'CSC10003-c3-t3',
        coreFormulas: [
          {
            label: 'Phân tách 3 chiều biến thiên (Khởi tạo – Tính giá – Dịch vụ tổ hợp)',
            formula: String.raw`\text{Factory} \;\texttt{..>}\; \text{BaseEntity}, \qquad \text{Coordinator} \;\texttt{-->}\; \text{IPolicy (Strategy)}, \qquad \text{Composite} \;\texttt{*--}\; \text{IService}`,
            condition:
              'Chỉ gắn quan hệ `*-- IService` vào đúng lớp con được phép dùng dịch vụ phụ trợ (không đẩy lên lớp cơ sở nếu các lớp con khác không hỗ trợ).',
          },
          {
            label: String.raw`Công thức tính giá phân đoạn theo ngưỡng (giảm tỷ lệ $\alpha$ từ đơn vị thứ $k$ trở đi)`,
            formula: String.raw`C_{\text{base}}(r, d) = \begin{cases} r \cdot d & \text{if ineligible or } d < k \\ (k - 1)\,r + (d - k + 1)(1 - \alpha)\,r & \text{if eligible and } d \ge k \end{cases}`,
            condition:
              'Chú ý ranh giới bao gồm cả đơn vị thứ $k$: có đúng $k - 1$ đơn vị nguyên giá và $d - (k - 1)$ đơn vị hưởng giảm giá (ví dụ khi $d = k$ thì có đúng $1$ đơn vị được giảm, không phải $0$).',
          },
        ],
        quickMethod:
          'Đọc đề và tách ngay 3 trục độc lập: (1) **Họ thực thể đa hạng + Khởi tạo theo mã loại** -> lớp trừu tượng gốc + các lớp con (`--|>`) + `Factory` (`..> Base`, hàm `static create(...)` gạch chân); (2) **Nhiều chính sách tính giá linh hoạt** -> **Strategy** (`IPolicy` + các lớp chính sách `..|> IPolicy`), đồng thời thêm phương thức thuần ảo hỏi điều kiện áp dụng (`isDiscountEligible() const = 0`) trên lớp gốc để Strategy hỏi đa hình mà không cần ép kiểu; (3) **Dịch vụ đơn lẻ và gói kết hợp có chiết khấu gói** -> **Composite** (`IService` + lá + gói `Package *-- IService`). Vẽ rõ quan hệ `Manager *-- Coordinator`, `Coordinator *-- BaseEntity`, `Coordinator --> IPolicy`.',
        pitfall:
          'Dùng `dynamic_cast` hoặc `typeid` bên trong lớp Strategy để nhận diện loại đối tượng (vi phạm OCP ngay khi có hạng mới); tính sai số đơn vị được giảm thành `d - k` thay vì `d - (k - 1)` khi đề ghi *"từ đơn vị thứ $k$ trở đi"*; đặt danh sách dịch vụ phụ trợ lên thẳng lớp cơ sở dù nhiều lớp con không có dịch vụ.',
      },
      {
        id: 'prep-csc10003-2026-3-i2',
        questionRefs: 'Câu 1 (b)',
        topicTitle:
          'Chứng minh Khả năng Mở rộng (OCP / DIP) khi Thêm Hạng Sản phẩm Mới hoặc Chính sách Giá Mới',
        relatedTopicId: 'CSC10003-c6-t2',
        coreFormulas: [
          {
            label: 'Bất biến đóng với sửa đổi (OCP) của lớp điều phối và trình quản lý',
            formula: String.raw`\text{Coordinator}(\text{BaseEntity},\; \text{IPolicy}) \implies \Delta_{\text{Coordinator}} = \Delta_{\text{Manager}} = 0`,
            condition:
              'Cả lớp điều phối lẫn lớp quản lý tổng chỉ gọi phương thức ảo trên lớp cơ sở và Strategy, nên hoàn toàn miễn nhiễm trước việc bổ sung hạng thực thể mới hoặc chính sách giá mới.',
          },
        ],
        quickMethod:
          'Chứng minh rạch ròi theo hai kịch bản chuẩn: **(1) Bổ sung hạng thực thể mới**: tạo lớp con mới kế thừa lớp cơ sở (hoặc kế thừa một lớp trung gian hỗ trợ dịch vụ nếu hạng mới cũng dùng dịch vụ), ghi đè đơn giá, cờ điều kiện giảm giá và hàm tính tổng phí, rồi đăng ký nhánh tạo mới trong Factory (hoặc thêm Creator con theo GoF Factory Method đầy đủ) -> khẳng định **lớp điều phối và lớp quản lý không sửa một dòng nào**. **(2) Bổ sung chính sách giá mới**: tạo lớp mới thực thi `IPolicy` rồi tiêm vào lớp điều phối -> **0 dòng mã cũ bị chạm** ở bất kỳ lớp thực thể hay lớp quản lý nào.',
        pitfall:
          'Cho lớp điều phối tự gọi `new ConcreteClass(...)` làm mất tác dụng tách khởi tạo của Factory Method; quên giải thích tại sao hook đa hình `isDiscountEligible()` giúp các chính sách cũ tự động tương thích với hạng mới.',
      },
      {
        id: 'prep-csc10003-2026-3-i3',
        questionRefs: 'Câu 2 (a)',
        topicTitle:
          'Thứ tự Constructor / Destructor trên Con trỏ Đa hình (`Base* p = new Derived`) & `virtual ~Base()`',
        relatedTopicId: 'CSC10003-c4-t2',
        coreFormulas: [
          {
            label: 'Trình tự 4 bước Khởi tạo (Top-down) bao gồm thành viên dữ liệu',
            formula: String.raw`\text{Heap alloc} \to \text{Base members} \to \text{Base::Base()} \to \text{Derived members} \to \text{Derived::Derived()}`,
            condition:
              'Trong lúc chạy `Base::Base()`, `vptr` tạm trỏ tới `vtable` của `Base`; sau đó trước khi vào thân `Derived::Derived()`, `vptr` được cập nhật trỏ tới `vtable` của `Derived`.',
          },
          {
            label: 'Trình tự Hủy (Bottom-up / LIFO) khi `~Base()` có `virtual`',
            formula: String.raw`\texttt{delete basePtr} \xrightarrow{\texttt{vptr}} {\sim}\text{Derived}() \to {\sim}\text{Derived members} \to {\sim}\text{Base}() \to {\sim}\text{Base members} \to \text{Heap free}`,
            condition:
              'Thiếu `virtual` trên `~Base()` khiến `delete basePtr` rơi vào **Undefined Behavior**: chỉ chạy `~Base()`, bỏ qua hoàn toàn `~Derived()` và làm rò rỉ toàn bộ thành viên/container động của lớp con.',
          },
        ],
        quickMethod:
          'Trình bày thành 2 pha đánh số từng bước và **gắn đúng tên lớp cha, lớp con, thuộc tính chung và danh sách dịch vụ riêng từ Câu 1**: Pha 1 (Khởi tạo) đi từ cấp phát Heap -> thành viên & constructor lớp cha -> thành viên riêng (ví dụ vector `unique_ptr<IService>`) & constructor lớp con. Pha 2 (Giải phóng qua `delete basePtr`) đi ngược hoàn toàn LIFO: thân `~Derived()` -> hủy vector dịch vụ (kích hoạt `~unique_ptr` -> `virtual ~IService()`) -> thân `~Base()` -> hủy thuộc tính lớp cha -> thu hồi Heap. Cuối cùng chỉ đích danh vùng nhớ nào bị rò rỉ nếu quên `virtual ~Base()`.',
        pitfall:
          'Đảo ngược thứ tự khởi tạo/hủy; bỏ quên bước khởi tạo và hủy **các thành viên dữ liệu** nằm giữa thân Base và thân Derived; hoặc không gắn vào danh sách dịch vụ thực tế của lớp con ở Câu 1.',
      },
      {
        id: 'prep-csc10003-2026-3-i4',
        questionRefs: 'Câu 2 (b)',
        topicTitle:
          'Static Binding vs Dynamic Binding, Từ khóa `override` & Chuỗi `const`-Correctness với `operator<<`',
        relatedTopicId: 'CSC10003-c5-t1',
        coreFormulas: [
          {
            label: 'Chuỗi lan truyền `const`-correctness từ `operator<<` tới các hàm đa hình',
            formula: String.raw`\texttt{operator<<(ostream\&, const C\& c)} \implies c.\text{total}()\;\texttt{const} \implies \text{entity->fee}(\dots)\;\texttt{const override}`,
            condition:
              'Một tham chiếu hằng `const C&` **chỉ được phép gọi các hàm thành viên có đánh dấu `const`**; toàn bộ dây chuyền hàm tính toán và truy vấn đi sau đều phải nhất quán `const`.',
          },
          {
            label: 'Vai trò chốt chặn biên dịch của từ khóa `override` (C++11+)',
            formula: String.raw`\text{Signature mismatch (name / params / }\texttt{const}\text{)} \begin{cases} \text{without }\texttt{override} & \to \text{silent Name Hiding (broken polymorphism)} \\ \text{with }\texttt{override} & \to \text{immediate Compile Error} \end{cases}`,
            condition:
              'Chỉ định `const` là một phần của chữ ký hàm; thiếu `const` ở lớp con sẽ tạo hàm mới che khuất hàm ảo lớp cha thay vì ghi đè.',
          },
        ],
        quickMethod:
          '1) Kẻ bảng 3 hàng so sánh **Static Binding** (liên kết lúc biên dịch theo kiểu tĩnh `Base*` nếu thiếu `virtual` -> gọi nhầm bản lớp cha, bỏ sót phí phụ trợ của lớp con) và **Dynamic Binding** (liên kết lúc chạy qua `vptr`/`vtable` theo kiểu động -> gọi đúng bản lớp con) trên đúng tên phương thức ở Câu 1. 2) Giải thích vai trò của `override` (bắt ngay lỗi lệch tên, lệch tham số, hoặc quên `const` tại compile-time). 3) Giải thích 3 tác dụng của `const` method: đảm bảo bất biến trạng thái, khớp chữ ký `override`, và là điều kiện bắt buộc để gọi được từ `friend operator<<(ostream&, const Coordinator&)`.',
        pitfall:
          'Giải thích `const` một cách rời rạc (*"giá trị không đổi"*) mà không chỉ ra dây chuyền gọi từ `const T&` bên trong `operator<<` xuống hàm tính phí đa hình; hoặc quên nêu hiện tượng **Name Hiding** khi thiếu `override`.',
      },
      {
        id: 'prep-csc10003-2026-3-i5',
        questionRefs: 'Câu 3',
        topicTitle:
          'Cài đặt C++17: Forward Declaration, Factory Method, Move-Only Container & `friend operator<<`',
        relatedTopicId: 'CSC10003-c6-t3',
        coreFormulas: [
          {
            label: 'Phá phụ thuộc vòng hai lớp bằng Forward Declaration trong 1 tệp mã nguồn',
            formula: String.raw`\texttt{class EntityBase;} \;\to\; \texttt{class IPolicy \{ ... const EntityBase\& ... \};} \;\to\; \texttt{class EntityBase \{ ... const IPolicy\& ... \};}`,
            condition:
              'Khai báo trước `class EntityBase;` đủ để `IPolicy` dùng kiểu tham chiếu/con trỏ `const EntityBase&`; phần định nghĩa thân hàm của các Strategy cụ thể (gọi method trên `EntityBase`) đặt **sau** khi `EntityBase` đã định nghĩa đầy đủ.',
          },
          {
            label: 'Chuẩn nạp chồng `friend operator<<` & Di chuyển đối tượng Move-Only vào `vector`',
            formula: String.raw`\texttt{friend ostream\& operator<<(ostream\& os, const T\& x) \{ ... return os; \}}, \qquad \texttt{vec.push\_back(std::move(obj))}`,
            condition:
              'Bất kỳ lớp nào sở hữu thành viên `std::unique_ptr` đều tự động mất copy constructor (**move-only**), nên phải dùng `std::move` khi truyền vào hàm hoặc đẩy vào `std::vector`.',
          },
        ],
        quickMethod:
          'Tuân thủ 5 chốt kỹ thuật khi viết mã C++17 trên giấy: (1) Cài Composite dịch vụ trước (`IService`, lá, gói dùng `std::unique_ptr<IService>`); (2) Đặt **Forward Declaration** `class BaseEntity;` -> định nghĩa `IPolicy` -> định nghĩa `BaseEntity` (`virtual ~BaseEntity() = default;`, `const`) -> rồi mới định nghĩa các lớp Strategy cụ thể (tránh lỗi *incomplete type*!); (3) Cài các lớp con + `enum class` + `Factory::create(...)` trả `std::unique_ptr<BaseEntity>`; (4) Trong lớp điều phối, kiểm tra tiền điều kiện (`days <= 0`, con trỏ null, chuỗi rỗng) ném `std::invalid_argument` và nạp chồng `friend std::ostream& operator<<` có `return os;`; (5) Trong lớp quản lý, đẩy đối tượng điều phối bằng `std::move`, viết `main()` kiểm thử tất cả trường hợp + khối `try/catch (const std::invalid_argument&)`.',
        pitfall:
          'Gọi phương thức của `BaseEntity` bên trong Strategy trước khi `BaseEntity` được định nghĩa đầy đủ (lỗi *incomplete type*); viết `operator<<` là hàm thành viên thay vì `friend` hoặc quên `return os;`; quên `std::move` khi đẩy lớp chứa `unique_ptr` vào `std::vector`; định dạng số thực thiếu `std::fixed << std::setprecision(2)`.',
      },
    ],
    examChecklist: [
      'Phân bổ thời gian chuẩn 100 phút không tài liệu: **35 phút Câu 1 (4đ) · 20 phút Câu 2 (2đ) · 40 phút Câu 3 (4đ) · 5 phút rà soát**.',
      'Câu 1: kiểm tra công thức phân đoạn *"từ đơn vị thứ $k$ trở đi"* ($k - 1$ nguyên giá, $d - k + 1$ giảm giá), gắn `IService` đúng lớp con, và dùng hook đa hình thay vì `dynamic_cast`.',
      'Câu 2: nêu đủ cả thành viên dữ liệu trong thứ tự Constructor/Destructor, phân tích đúng rò rỉ nếu thiếu `virtual ~Base()`, và nối chặt `const` method với `const T&` trong `operator<<`.',
      'Câu 3: đặt đúng thứ tự **Forward Declaration** (`class Base;` -> `IPolicy` -> `Base` -> Concrete Strategies), kiểm tra `std::move` cho `unique_ptr`, `return os;` trong `friend operator<<`, và `try/catch` ngoại lệ.',
    ],
  },
];
