import type { MockExam } from '../../../types/exam';

export const csc10003ExamCQ2022: MockExam = {
  id: 'mock-CSC10003-cq2022',
  subjectCode: 'CSC10003',
  title: 'Đề thi Cuối kỳ Chính thức — LTHDT CQ2022 (HK2 2023–2024 · 02/07/2024)',
  subtitle:
    '3 câu tự luận chính thức HCMUS · 100 phút · Template & Virtual/Pure Virtual · Interface IStack & StackByLinkedList + Exception · Hệ thống Tài chính cá nhân & Composite Hũ tài chính',
  yearLabel: 'Đề thật HK2 2023–2024 · 02/07/2024 · Khóa CQ2022',
  format: 'written',
  durationMinutes: 100,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: true,
  instructions: [
    'Đề thi Kết thúc học phần **Phương pháp lập trình hướng đối tượng (`CSC10003`) — Học kỳ 2, Năm học 2023–2024 (Ngày thi: `02/07/2024`, Khóa CQ2022)**, chuyển thể nguyên văn từ `LTHDT-CQ2022-De thi LTCK-Final.pdf` (10 trang).',
    String.raw`Thời gian làm bài **100 phút**, gồm **3 câu tự luận** ($2.0 + 3.0 + 5.0 = 10.0$ điểm). Sinh viên **được phép sử dụng tài liệu giấy** khi làm bài.`,
    'Lưu ý chung của đề thi: **Tất cả cài đặt trong bài thi này đều phải sử dụng ngôn ngữ lập trình C++** (và ở Câu 2 không được dùng các lớp `std::stack`, `std::queue` có sẵn).',
  ],
  questions: [
    // =========================================================================
    // CÂU 1 (2.0 điểm) — Template & Virtual vs Pure Virtual Function
    // =========================================================================
    {
      id: 'csc10003-cq2022-q1',
      number: 1,
      section: 'Câu 1 (2.0 điểm) — Lý thuyết Template & Hàm ảo / Hàm thuần ảo',
      kind: 'written',
      points: 2.0,
      prompt: `**a) (1 điểm)** Mục tiêu của việc sử dụng template là gì? Hãy cho một ví dụ minh họa cài đặt và sử dụng function template.

**b) (1 điểm)** Hãy phân biệt hàm ảo (virtual function) và hàm thuần ảo (pure virtual function). Cho ví dụ minh họa. Tại sao hàm ảo quan trọng cho việc kế thừa trong lập trình hướng đối tượng?`,
      rubricSteps: [
        {
          id: 'r1',
          label:
            'Câu 1a — Nêu đúng mục tiêu của Template: lập trình tổng quát (Generic Programming), viết một lần dùng cho nhiều kiểu dữ liệu, giảm trùng lặp code, bảo toàn kiểm tra kiểu an toàn (type-safe) ở compile-time',
          points: 0.5,
        },
        {
          id: 'r2',
          label:
            'Câu 1a — Cài đặt chính xác Function Template (`template <typename T>`) và minh họa lời gọi với ít nhất 2 kiểu dữ liệu khác nhau (ví dụ `int`, `double`, `std::string`)',
          points: 0.5,
        },
        {
          id: 'r3',
          label:
            'Câu 1b — Phân biệt chính xác hàm ảo (`virtual`, có thân hàm mặc định, lớp vẫn khởi tạo được) vs hàm thuần ảo (`virtual ... = 0;`, tạo abstract class không khởi tạo trực tiếp, bắt buộc lớp con cài đặt) kèm ví dụ C++',
          points: 0.5,
        },
        {
          id: 'r4',
          label:
            'Câu 1b — Giải thích rõ tầm quan trọng của hàm ảo trong kế thừa OOP: kích hoạt đa hình động (dynamic binding qua `vtable`/`vptr` trên `Base*`/`Base&`), hỗ trợ mở rộng (OCP) và `virtual destructor` tránh rò rỉ bộ nhớ',
          points: 0.5,
        },
      ],
      thinkingSteps: [
        'Ý (a): Trả lời đủ 2 vế — (1) mục tiêu cốt lõi của Template (tái sử dụng thuật toán/cấu trúc độc lập với kiểu dữ liệu, an toàn kiểu tại compile-time, tránh copy-paste overload hay dùng `void*`/macro kém an toàn); (2) ví dụ Function Template ngắn gọn, rõ ràng kèm `main()` gọi trên nhiều kiểu.',
        'Ý (b): Trả lời đủ 3 vế — (1) bảng phân biệt trực quan giữa `virtual function` và `pure virtual function`; (2) ví dụ C++ thể hiện cả hai trong cùng một lớp cơ sở `Shape`; (3) lý giải vai trò nền tảng của `virtual` trong kế thừa OOP (liên kết động, thiết kế hướng giao diện, và hàm hủy ảo).',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Câu 1a — Mục tiêu của việc sử dụng Template trong C++',
          items: [
            '**Lập trình tổng quát (*Generic Programming*):** Cho phép viết hàm (*Function Template*) hoặc lớp (*Class Template*) làm việc với kiểu dữ liệu tham số hóa `T`, viết logic một lần và tái sử dụng cho nhiều kiểu dữ liệu (`int`, `double`, `std::string`, kiểu tự định nghĩa...).',
            '**Giảm trùng lặp mã nguồn & dễ bảo trì:** Không cần viết nhiều hàm nạp chồng giống hệt nhau về thuật toán (như `findMax(int, int)`, `findMax(double, double)`...); khi sửa thuật toán chỉ cần sửa tại một chỗ duy nhất.',
            '**An toàn kiểu tại thời điểm biên dịch (*Compile-time Type Safety*):** Khác với macro `#define` hay con trỏ `void*` trong C, trình biên dịch sinh mã thực thể (*template instantiation*) theo đúng kiểu thực tế và kiểm tra lỗi kiểu ngay lúc biên dịch, đồng thời không tốn chi phí runtime (đa hình tĩnh).',
          ],
        },
        {
          type: 'code',
          title: 'Câu 1a — Ví dụ cài đặt và sử dụng Function Template (đã kiểm chứng g++)',
          language: 'cpp',
          code: `#include <iostream>
#include <string>

template <typename T>
T findMax(const T& a, const T& b) {
    return (a > b) ? a : b;
}

template <typename T>
void swapValues(T& a, T& b) {
    T temp = a;
    a = b;
    b = temp;
}

int main() {
    std::cout << "max(int): " << findMax(10, 25) << "\\n";
    std::cout << "max(double): " << findMax(3.14, 2.71) << "\\n";
    std::cout << "max(string): " << findMax<std::string>("OOP", "C++") << "\\n";

    int x = 5, y = 9;
    swapValues(x, y);
    std::cout << "After swap: x = " << x << ", y = " << y << "\\n";
    return 0;
}`,
        },
        {
          type: 'table',
          title: 'Câu 1b — Phân biệt Hàm ảo (Virtual Function) và Hàm thuần ảo (Pure Virtual Function)',
          headers: ['Tiêu chí', 'Hàm ảo (Virtual Function)', 'Hàm thuần ảo (Pure Virtual Function)'],
          rows: [
            ['Cú pháp khai báo', '`virtual ReturnType func(params);`', '`virtual ReturnType func(params) = 0;`'],
            ['Phần cài đặt (thân hàm)', '**Có** thân hàm mặc định ở lớp cơ sở.', 'Thường **không có** cài đặt ở lớp cơ sở (chỉ định nghĩa giao diện/hợp đồng).'],
            ['Khởi tạo đối tượng lớp chứa nó', 'Lớp cơ sở **vẫn khởi tạo được** đối tượng trực tiếp nếu không có hàm thuần ảo nào khác.', 'Biến lớp cơ sở thành **lớp trừu tượng (Abstract Class)** — **không thể** tạo đối tượng trực tiếp (`Shape s;` lỗi biên dịch).'],
            ['Nghĩa vụ của lớp dẫn xuất', 'Lớp con **tùy chọn** ghi đè (`override`) hoặc kế thừa dùng luôn bản mặc định của lớp cha.', 'Lớp con cụ thể **bắt buộc** phải `override` tất cả hàm thuần ảo; nếu không, lớp con cũng trở thành lớp trừu tượng.'],
            ['Mục đích thiết kế', 'Cung cấp hành vi chung mặc định nhưng cho phép lớp con tùy biến khi cần.', 'Áp đặt giao diện chung (*Interface / Contract*) buộc mọi lớp con phải cài đặt cách xử lý riêng.'],
          ],
        },
        {
          type: 'code',
          title: 'Câu 1b — Ví dụ minh họa Virtual Function vs Pure Virtual Function (đã kiểm chứng g++)',
          language: 'cpp',
          code: `#include <iostream>
#include <string>
#include <vector>

class Shape {
protected:
    std::string name;

public:
    explicit Shape(const std::string& n) : name(n) {}
    virtual ~Shape() = default;

    // Ham thuan ao (pure virtual): bat buoc lop con phai cai dat
    virtual double area() const = 0;

    // Ham ao (virtual): co cai dat mac dinh, lop con co the ghi de hoac dung lai
    virtual void describe() const {
        std::cout << name << " | Dien tich = " << area() << "\\n";
    }
};

class Circle : public Shape {
    double r;
public:
    explicit Circle(double radius) : Shape("Circle"), r(radius) {}
    double area() const override { return 3.14159 * r * r; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double width, double height) : Shape("Rectangle"), w(width), h(height) {}
    double area() const override { return w * h; }
    void describe() const override {
        std::cout << name << " (" << w << "x" << h << ") | Dien tich = " << area() << "\\n";
    }
};

int main() {
    // Shape s("Test"); // LOI BIEN DICH: khong the khoi tao abstract class
    std::vector<Shape*> shapes = { new Circle(2.0), new Rectangle(3.0, 4.0) };
    for (const Shape* s : shapes) {
        s->describe(); // Da hinh dong qua con tro lop co so
    }
    for (Shape* s : shapes) {
        delete s;
    }
    return 0;
}`,
        },
        {
          type: 'bullets',
          title: 'Câu 1b — Tại sao hàm ảo quan trọng cho việc kế thừa trong OOP?',
          items: [
            '**Kích hoạt Đa hình động (*Runtime Polymorphism*):** Khi thao tác với danh sách hỗn hợp các đối tượng lớp con thông qua con trỏ hoặc tham chiếu lớp cơ sở (`Shape*`, `Shape&`), từ khóa `virtual` giúp C++ sử dụng liên kết động (*dynamic binding* qua `vptr`/`vtable`) để gọi đúng phiên bản hàm của đối tượng thực tế lúc chạy, thay vì gọi cứng hàm của lớp cơ sở.',
            '**Hỗ trợ mở rộng không sửa mã cũ (*Open/Closed Principle*):** Các đoạn mã xử lý chung (như vòng lặp duyệt `vector<Shape*>`) chỉ phụ thuộc vào giao diện lớp cha; khi thêm lớp con mới (`Triangle`, `Ellipse`), mã gọi không cần sửa đổi.',
            '**Đảm bảo giải phóng tài nguyên an toàn (`virtual destructor`):** Trong kế thừa đa hình, hàm hủy của lớp cơ sở phải là `virtual` để lệnh `delete basePtr;` gọi đúng `~Derived()` trước rồi mới gọi `~Base()`, tránh rò rỉ bộ nhớ và Undefined Behavior.',
          ],
        },
      ],
      pitfalls: [
        'Nhầm rằng gọi `findMax("OOP", "C++")` không chỉ định `<std::string>` sẽ so sánh nội dung chuỗi: thực tế hai hằng chuỗi là `const char*`, nên nếu không viết `findMax<std::string>(...)` nó sẽ so sánh **địa chỉ con trỏ** thay vì thứ tự từ điển!',
        'Nêu thiếu ý thứ 3 của câu 1b (*"Tại sao hàm ảo quan trọng cho việc kế thừa?"*) hoặc chỉ định nghĩa lại cú pháp mà không giải thích cơ chế liên kết động qua con trỏ/tham chiếu lớp cơ sở.',
        'Trong ví dụ lớp cơ sở có hàm ảo/thuần ảo lại quên khai báo `virtual ~Shape() = default;`.',
      ],
      relatedTopicId: 'CSC10003-c5-t2',
      sourceTag: 'Đề thật CQ2022 · HK2 2023–2024 (Trang 1–2)',
    },

    // =========================================================================
    // CÂU 2 (3.0 điểm) — Interface IStack, StackByLinkedList & Exception Handling
    // =========================================================================
    {
      id: 'csc10003-cq2022-q2',
      number: 2,
      section: 'Câu 2 (3.0 điểm) — Interface, Cài đặt Stack bằng DSLK đơn & Xử lý ngoại lệ',
      kind: 'written',
      points: 3.0,
      prompt: `**Stack (ngăn xếp)** là một cấu trúc dữ liệu rất quen thuộc và có nhiều ứng dụng quan trọng trong tin học.

Stack chứa một danh sách các phần tử, tương tự như mảng, danh sách liên kết, nhưng hoạt động theo cơ chế LIFO (Last In First Out, phần tử nào đưa vào sau cùng thì phải được lấy ra đầu tiên và ngược lại).

Trong môn Kỹ thuật lập trình, Cấu trúc dữ liệu, sinh viên đã được giới thiệu về Stack và có 2 cách cài đặt stack là dùng mảng hoặc dùng danh sách liên kết.

*Lưu ý: sinh viên không được sử dụng các lớp stack, queue có sẵn trong C++.*

**a) (0.5 điểm)** Hãy khai báo một **lớp trừu tượng** (abstract class) đóng vai trò như một **interface**, đặt tên là \`IStack\`, để quản lý một stack chứa các số nguyên, có 4 hàm thuần ảo:
- i. \`void push(x)\`: thêm 1 phần tử vào trong stack.
- ii. \`int pop()\`: xóa một phần tử trên đỉnh stack, ra khỏi stack, trả về phần tử được xóa.
- iii. \`int size()\`: cho biết số phần tử hiện tại đang có trong stack.
- iv. \`void clear()\`: xóa rỗng stack.

**b) (0.5 điểm)** Hãy khai báo một lớp \`StackByLinkedList\`, **kế thừa interface \`IStack\`** ở trên, trong đó sẽ cài đặt stack bằng cách **sử dụng một danh sách liên kết đơn** bên trong.

**c) (1 điểm)** Hãy cài đặt các hàm \`push(x)\`, \`pop()\`, \`size()\`, \`clear()\` và các hàm liên quan cho class \`StackByLinkedList\`.

**d) (1 điểm)** Thao tác \`pop()\` có thể bị lỗi khi stack hiện tại đang rỗng. Hãy chỉnh sửa lại hàm \`int pop()\` bằng cách áp dụng cơ chế xử lý ngoại lệ (exception handling) đơn giản. Viết một đoạn code trong hàm \`main()\` để minh họa sử dụng hàm \`pop()\` trong trường hợp bình thường và trong trường hợp lỗi (và sử dụng exception handling để xử lý).`,
      rubricSteps: [
        {
          id: 'r1',
          label:
            'Câu 2a — Khai báo đúng interface `IStack` với đủ 4 hàm thuần ảo (`push(int)`, `pop()`, `size()`, `clear()`) và bổ sung `virtual ~IStack() = default;`',
          points: 0.5,
        },
        {
          id: 'r2',
          label:
            'Câu 2b — Khai báo lớp `StackByLinkedList : public IStack` với cấu trúc `Node` của DSLK đơn, con trỏ `_top`, biến đếm `_count` và khai báo bộ hàm Rule of Three',
          points: 0.5,
        },
        {
          id: 'r3',
          label:
            'Câu 2c — Cài đặt chính xác `push` ($O(1)$ thêm đầu), `pop` ($O(1)$ xóa đầu + `delete`), `size` ($O(1)$), `clear` (giải phóng toàn bộ node) cùng constructor, destructor và deep copy',
          points: 1.0,
        },
        {
          id: 'r4',
          label:
            'Câu 2d — Định nghĩa ngoại lệ kế thừa `std::runtime_error` (`EmptyStackException`), `throw` trong `pop()` khi `_top == nullptr` và viết `main()` minh họa cả trường hợp bình thường lẫn `try/catch` khi rỗng',
          points: 1.0,
        },
      ],
      thinkingSteps: [
        'Interface `IStack` trong C++ là một abstract class chỉ chứa các hàm thuần ảo (`= 0`) và **bắt buộc có `virtual ~IStack() = default;`** để khi hủy qua `delete stackPtr;` (`IStack*`) hàm hủy của `StackByLinkedList` được gọi đúng.',
        'Để cả `push`, `pop`, và `size` đều đạt độ phức tạp $O(1)$, đỉnh stack `_top` chính là **node đầu (`head`)** của danh sách liên kết đơn và lưu thêm biến đếm `_count` (thay vì duyệt lại toàn bộ danh sách mỗi lần gọi `size()`).',
        'Vì `StackByLinkedList` quản lý bộ nhớ động (`Node*` cấp phát bằng `new`), cần cài đặt đầy đủ **Rule of Three**: Destructor (`~StackByLinkedList()` gọi `clear()`), Copy Constructor (sao chép sâu giữ đúng thứ tự đỉnh $\\to$ đáy) và Copy Assignment Operator (kiểm tra tự gán `this != &other`).',
        'Ở ý (d), tạo ngoại lệ `EmptyStackException : public std::runtime_error` để tương thích với hệ phân cấp `std::exception`, ném ngoại lệ ngay đầu `pop()` khi `_top == nullptr`, và bắt theo tham chiếu hằng `catch (const EmptyStackException& ex)` trong `main()`.',
      ],
      solutionSteps: [
        {
          type: 'diagram',
          title: 'Sơ đồ lớp quan hệ giữa IStack, StackByLinkedList, Node & EmptyStackException',
          mermaid: `classDiagram
    class IStack {
        <<interface>>
        +push(int x) void*
        +pop() int*
        +size() int*
        +clear() void*
        +virtual ~IStack()
    }
    class Node {
        +int data
        +Node* next
    }
    class StackByLinkedList {
        -Node* _top
        -int _count
        +StackByLinkedList()
        +StackByLinkedList(StackByLinkedList other)
        +~StackByLinkedList()
        +push(int x) void
        +pop() int
        +size() int
        +clear() void
    }
    class EmptyStackException {
        +EmptyStackException(string msg)
    }

    IStack <|.. StackByLinkedList
    StackByLinkedList *-- Node : manages
    StackByLinkedList ..> EmptyStackException : throws`,
        },
        {
          type: 'code',
          title: 'Cài đặt đầy đủ Câu 2a–2d bằng C++17 (Rule of Three + Exception Handling, đã kiểm chứng g++)',
          language: 'cpp',
          code: `#include <iostream>
#include <stdexcept>
#include <string>

class EmptyStackException : public std::runtime_error {
public:
    explicit EmptyStackException(
        const std::string& msg = "Loi: Khong the pop() vi stack dang rong!")
        : std::runtime_error(msg) {}
};

// Cau 2a: Interface IStack
class IStack {
public:
    virtual void push(int x) = 0;
    virtual int pop() = 0;
    virtual int size() const = 0;
    virtual void clear() = 0;
    virtual ~IStack() = default;
};

// Cau 2b, 2c, 2d: StackByLinkedList (DSLK don + Rule of Three + Exception)
class StackByLinkedList : public IStack {
private:
    struct Node {
        int data;
        Node* next;
        Node(int val, Node* nxt = nullptr) : data(val), next(nxt) {}
    };

    Node* _top;
    int _count;

    void copyFrom(const StackByLinkedList& other) {
        if (other._top == nullptr) {
            return;
        }
        _top = new Node(other._top->data);
        Node* dstTail = _top;
        Node* srcCur = other._top->next;
        while (srcCur != nullptr) {
            dstTail->next = new Node(srcCur->data);
            dstTail = dstTail->next;
            srcCur = srcCur->next;
        }
        _count = other._count;
    }

public:
    StackByLinkedList() : _top(nullptr), _count(0) {}

    // Rule of Three: Copy constructor (sao chep sau giu dung thu tu LIFO)
    StackByLinkedList(const StackByLinkedList& other) : _top(nullptr), _count(0) {
        copyFrom(other);
    }

    // Rule of Three: Copy assignment operator
    StackByLinkedList& operator=(const StackByLinkedList& other) {
        if (this != &other) {
            clear();
            copyFrom(other);
        }
        return *this;
    }

    // Rule of Three: Destructor
    ~StackByLinkedList() override {
        clear();
    }

    void push(int x) override {
        _top = new Node(x, _top);
        ++_count;
    }

    int pop() override {
        if (_top == nullptr) {
            throw EmptyStackException("Loi: Khong the pop() tren stack rong!");
        }
        Node* oldTop = _top;
        int value = oldTop->data;
        _top = _top->next;
        delete oldTop;
        --_count;
        return value;
    }

    int size() const override {
        return _count;
    }

    void clear() override {
        while (_top != nullptr) {
            Node* temp = _top;
            _top = _top->next;
            delete temp;
        }
        _count = 0;
    }
};

int main() {
    IStack* st = new StackByLinkedList();
    st->push(10);
    st->push(20);
    st->push(30);
    std::cout << "Kich thuoc sau khi push 3 phan tu: " << st->size() << "\\n";

    // Truong hop binh thuong: pop lan luot theo LIFO
    try {
        std::cout << "Pop #1: " << st->pop() << "\\n";
        std::cout << "Pop #2: " << st->pop() << "\\n";
        std::cout << "Pop #3: " << st->pop() << "\\n";
        std::cout << "Kich thuoc hien tai: " << st->size() << "\\n";
    } catch (const EmptyStackException& ex) {
        std::cerr << ex.what() << "\\n";
    }

    // Truong hop loi: pop khi stack dang rong
    try {
        std::cout << "Thu pop() tren stack rong...\\n";
        int val = st->pop();
        std::cout << "Gia tri pop: " << val << "\\n";
    } catch (const EmptyStackException& ex) {
        std::cout << "Bat ngoai le thanh cong -> " << ex.what() << "\\n";
    }

    delete st;
    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Kết quả chạy kiểm chứng (g++ -std=c++17 -Wall -Wextra)',
          language: 'plaintext',
          code: `Kich thuoc sau khi push 3 phan tu: 3
Pop #1: 30
Pop #2: 20
Pop #3: 10
Kich thuoc hien tai: 0
Thu pop() tren stack rong...
Bat ngoai le thanh cong -> Loi: Khong the pop() tren stack rong!`,
        },
      ],
      pitfalls: [
        '**Quên `virtual ~IStack()`:** Nếu xóa đối tượng qua `delete st;` (kiểu `IStack*`) mà `IStack` không có virtual destructor, `~StackByLinkedList()` sẽ không chạy và toàn bộ các `Node` còn trong stack bị rò rỉ bộ nhớ.',
        '**Rò rỉ bộ nhớ trong `pop()`:** Chỉ dời `_top = _top->next;` mà quên `delete oldTop;` hoặc đọc `oldTop->data` sau khi đã `delete oldTop` (use-after-free).',
        '**Quên Rule of Three:** Nếu sao chép hai đối tượng `StackByLinkedList` bằng copy mặc định (shallow copy), cả hai sẽ cùng trỏ vào một chuỗi `Node` dẫn đến lỗi **double free** khi hủy.',
        '**Bắt ngoại lệ theo giá trị (`catch (std::runtime_error ex)`):** Gây *Object Slicing* mất thông tin lớp ngoại lệ con; luôn bắt bằng tham chiếu hằng `catch (const EmptyStackException& ex)`.',
      ],
      relatedTopicId: 'CSC10003-c5-t3',
      sourceTag: 'Đề thật CQ2022 · HK2 2023–2024 (Trang 3–6)',
    },

    // =========================================================================
    // CÂU 3 (5.0 điểm) — Hệ thống Quản lý Tài chính Cá nhân & Composite Hũ tài chính
    // =========================================================================
    {
      id: 'csc10003-cq2022-q3',
      number: 3,
      section: 'Câu 3 (5.0 điểm) — Hệ thống Quản lý Tài chính Cá nhân & Composite Pattern',
      kind: 'written',
      points: 5.0,
      prompt: `Bạn được yêu cầu xây dựng một **ứng dụng quản lý tài chính cá nhân**.

Mỗi người dùng có thể sở hữu một danh mục bao gồm nhiều loại tài khoản khác nhau: **tài khoản Ngân hàng** (thông tin bao gồm Tên ngân hàng, Số dư), **tài khoản Chứng khoán** (thông tin bao gồm Mã cổ phiếu, Số lượng, Giá cổ phiếu), **tài khoản Tiền số** (thông tin bao gồm Mã tiền số, Số dư, Tỉ giá). Giá trị mỗi tài khoản được tính toán như sau:
- Tài khoản Ngân hàng: \`Số dư\`
- Tài khoản Chứng khoán: \`Số lượng * Giá cổ phiếu\`
- Tài khoản Tiền số: \`Số dư * Tỉ giá\`

Ứng dụng có 2 loại người dùng: người dùng thường và người dùng VIP. **Người dùng thường** có các chức năng: thêm một tài khoản (chỉ được tạo tối đa 10 tài khoản), chức năng thống kê danh sách tài khoản (bao gồm thông tin chi tiết của từng tài khoản), và chức năng thống kê tổng giá trị của các tài khoản. Ngoài các chức năng của người dùng thường, **người dùng VIP** còn được hỗ trợ thêm các chức năng: không giới hạn số lượng tài khoản được tạo, thống kê tổng giá trị của các tài khoản theo loại tài khoản.

**a) (2 điểm)** Hãy áp dụng các tính chất hướng đối tượng đã học để **vẽ sơ đồ lớp (class)** thể hiện các lớp và quan hệ (relationship) giữa các lớp. Ghi rõ các thuộc tính (attribute) và các hàm (method) cần có trong mỗi lớp.

**b) (2 điểm)** Cài đặt chi tiết các hàm liên quan chức năng **thống kê** tổng giá trị của các tài khoản (in ra màn hình).

**c) (1 điểm)** Việc quản lý trực tiếp danh mục tài khoản có thể gây khó khăn cho người dùng đặc biệt khi số lượng tài khoản lớn. **Hũ tài chính** được đề xuất để giải quyết vấn đề này. Hũ tài chính được thiết kế theo dạng cây, mỗi hũ sẽ chứa danh sách các tài khoản và các hũ con nếu có. Thông tin chi tiết của một hũ sẽ bao gồm thông tin chi tiết của các thành phần con, giá trị của hũ sẽ là tổng giá trị của các thành phần con. **Bạn sẽ thay đổi hay bổ sung thêm cho các lớp đối tượng như thế nào?** Hãy giải thích và minh họa thêm trên sơ đồ lớp ở câu a (xem sơ đồ minh họa cấu trúc hũ tài chính bên dưới).`,
      promptDiagram: `flowchart BT
    H2["Hũ2"] --> H1["Hũ1"]
    NH1["TKNH1"] --> H1
    CK1["TKCK1"] --> H1
    NH2["TKNH2"] --> H2
    TS1["TKTS1"] --> H2`,
      rubricSteps: [
        {
          id: 'r1',
          label:
            'Câu 3a — Thiết kế đúng phân cấp tài khoản (`Account` trừu tượng với `getValue()`, `getType()`, `printDetails()`, `virtual ~Account()`; 3 lớp con `BankAccount`, `StockAccount`, `CryptoAccount` đủ thuộc tính)',
          points: 1.0,
        },
        {
          id: 'r2',
          label: String.raw`Câu 3a — Thiết kế đúng phân cấp người dùng (` + '`User`' + String.raw` quản lý danh sách ` + '`Account*`' + String.raw`, ` + '`RegularUser`' + String.raw` giới hạn $\le 10$ TK, ` + '`VipUser`' + String.raw` không giới hạn + thống kê theo loại) cùng đúng ký hiệu quan hệ UML`,
          points: 1.0,
        },
        {
          id: 'r3',
          label:
            'Câu 3b — Cài đặt chính xác công thức đa hình `getValue()` cho cả 3 loại tài khoản (`balance`, `quantity * stockPrice`, `balance * exchangeRate`)',
          points: 1.0,
        },
        {
          id: 'r4',
          label:
            'Câu 3b — Cài đặt đầy đủ các hàm thống kê in ra màn hình: `printTotalValueStats()` dùng chung cho mọi người dùng và `printTotalValueByType()` cho `VipUser` (dùng đa hình `getType()`, không cần `dynamic_cast`)',
          points: 1.0,
        },
        {
          id: 'r5',
          label:
            'Câu 3c — Áp dụng chính xác **Composite Design Pattern**: thêm lớp trừu tượng `FinancialComponent`, lớp `FinancialJar` (chứa `vector<FinancialComponent*>` đệ quy `getValue()`, `printDetails()`, `accumulateByType()`), cập nhật `User` và vẽ sơ đồ lớp cập nhật',
          points: 1.0,
        },
      ],
      thinkingSteps: [
        'Tách hệ thống thành 2 phân cấp kế thừa rõ ràng: (1) **Tài khoản**: lớp trừu tượng `Account` với 3 lớp con `BankAccount`, `StockAccount`, `CryptoAccount`; (2) **Người dùng**: lớp trừu tượng `User` với 2 lớp con `RegularUser` (giới hạn 10 tài khoản qua `canAddAccount()`) và `VipUser` (không giới hạn và bổ sung `printTotalValueByType()`).',
        'Tại sao nên cho cả `RegularUser` và `VipUser` cùng kế thừa lớp cơ sở `User` thay vì `VipUser : public RegularUser`? Vì `RegularUser` có bất biến (*invariant*) tối đa 10 tài khoản còn `VipUser` thì không — tách lớp cơ sở `User` với phương thức ảo `canAddAccount()` tuân thủ chặt chẽ nguyên lý **Liskov Substitution Principle (LSP)** và tái sử dụng trọn vẹn `addAccount()`, `printAccountList()`, `printTotalValueStats()`.',
        'Để `VipUser::printTotalValueByType()` không cần dùng `dynamic_cast` hay `typeid` (gây phụ thuộc cứng vào từng lớp con), khai báo thêm hàm thuần ảo `getType() const` trong `Account` rồi gom nhóm bằng `std::map<std::string, double>`.',
        'Nhận diện tín hiệu của Câu 3c: *"thiết kế theo dạng cây, mỗi hũ chứa danh sách tài khoản và hũ con; thông tin/giá trị của hũ là tổng hợp từ các thành phần con"* $\\implies$ đây là bài toán kinh điển của **Composite Design Pattern**! Bổ sung lớp trừu tượng chung `FinancialComponent` làm cha của cả `Account` (Leaf) và `FinancialJar` (Composite).',
        'Để chức năng thống kê theo loại của `VipUser` và giới hạn 10 tài khoản của `RegularUser` vẫn chạy mượt khi có hũ lồng nhau, thêm 2 hàm đa hình đệ quy `accumulateByType(map&)` và `countAccounts()` vào `FinancialComponent`.',
      ],
      solutionSteps: [
        {
          type: 'diagram',
          title: 'Câu 3a — Sơ đồ lớp UML hệ thống Quản lý Tài chính Cá nhân (trước khi mở rộng Hũ)',
          mermaid: `classDiagram
    class Account {
        <<abstract>>
        +virtual ~Account()
        +getValue() double*
        +getType() string*
        +printDetails() void*
    }
    class BankAccount {
        -string bankName
        -double balance
        +getValue() double
        +getType() string
        +printDetails() void
    }
    class StockAccount {
        -string stockCode
        -int quantity
        -double stockPrice
        +getValue() double
        +getType() string
        +printDetails() void
    }
    class CryptoAccount {
        -string coinCode
        -double balance
        -double exchangeRate
        +getValue() double
        +getType() string
        +printDetails() void
    }
    class User {
        <<abstract>>
        #string username
        #vector~Account*~ accounts
        #canAddAccount() bool*
        +virtual ~User()
        +addAccount(Account* acc) bool
        +printAccountList() void
        +calculateTotalValue() double
        +printTotalValueStats() void
    }
    class RegularUser {
        -size_t MAX_ACCOUNTS$
        #canAddAccount() bool
    }
    class VipUser {
        #canAddAccount() bool
        +printTotalValueByType() void
    }

    Account <|-- BankAccount
    Account <|-- StockAccount
    Account <|-- CryptoAccount
    User <|-- RegularUser
    User <|-- VipUser
    User "1" *-- "0..*" Account : owns`,
        },
        {
          type: 'code',
          title: 'Câu 3b — Cài đặt chi tiết C++17 chức năng thống kê tổng giá trị tài khoản (đã kiểm chứng g++)',
          language: 'cpp',
          code: `#include <iomanip>
#include <iostream>
#include <map>
#include <string>
#include <vector>

class Account {
public:
    virtual ~Account() = default;
    virtual double getValue() const = 0;
    virtual std::string getType() const = 0;
    virtual void printDetails() const = 0;
};

class BankAccount : public Account {
private:
    std::string bankName;
    double balance;

public:
    BankAccount(const std::string& bankName, double balance)
        : bankName(bankName), balance(balance) {}

    double getValue() const override {
        return balance;
    }

    std::string getType() const override {
        return "Ngan hang";
    }

    void printDetails() const override {
        std::cout << "[Ngan hang] " << bankName
                  << " | So du: " << std::fixed << std::setprecision(0)
                  << balance << " VND\\n";
    }
};

class StockAccount : public Account {
private:
    std::string stockCode;
    int quantity;
    double stockPrice;

public:
    StockAccount(const std::string& stockCode, int quantity, double stockPrice)
        : stockCode(stockCode), quantity(quantity), stockPrice(stockPrice) {}

    double getValue() const override {
        return static_cast<double>(quantity) * stockPrice;
    }

    std::string getType() const override {
        return "Chung khoan";
    }

    void printDetails() const override {
        std::cout << "[Chung khoan] Ma: " << stockCode
                  << " | SL: " << quantity
                  << " | Gia: " << std::fixed << std::setprecision(0) << stockPrice
                  << " | Gia tri: " << getValue() << " VND\\n";
    }
};

class CryptoAccount : public Account {
private:
    std::string coinCode;
    double balance;
    double exchangeRate;

public:
    CryptoAccount(const std::string& coinCode, double balance, double exchangeRate)
        : coinCode(coinCode), balance(balance), exchangeRate(exchangeRate) {}

    double getValue() const override {
        return balance * exchangeRate;
    }

    std::string getType() const override {
        return "Tien so";
    }

    void printDetails() const override {
        std::cout << "[Tien so] Ma: " << coinCode
                  << " | So du: " << std::fixed << std::setprecision(4) << balance
                  << " | Ti gia: " << std::setprecision(0) << exchangeRate
                  << " | Gia tri: " << getValue() << " VND\\n";
    }
};

class User {
protected:
    std::string username;
    std::vector<Account*> accounts;

    virtual bool canAddAccount() const = 0;

public:
    explicit User(const std::string& username) : username(username) {}

    User(const User&) = delete;
    User& operator=(const User&) = delete;

    virtual ~User() {
        for (Account* acc : accounts) {
            delete acc;
        }
    }

    bool addAccount(Account* acc) {
        if (acc == nullptr) return false;
        if (!canAddAccount()) {
            delete acc;
            return false;
        }
        accounts.push_back(acc);
        return true;
    }

    void printAccountList() const {
        std::cout << "=== Danh muc tai khoan cua " << username
                  << " (" << accounts.size() << " TK) ===\\n";
        for (size_t i = 0; i < accounts.size(); ++i) {
            std::cout << (i + 1) << ". ";
            accounts[i]->printDetails();
        }
    }

    double calculateTotalValue() const {
        double total = 0.0;
        for (const Account* acc : accounts) {
            total += acc->getValue();
        }
        return total;
    }

    // Chuc nang thong ke tong gia tri (in ra man hinh) - dung cho moi nguoi dung
    virtual void printTotalValueStats() const {
        std::cout << "Tong gia tri tai san cua " << username << ": "
                  << std::fixed << std::setprecision(0)
                  << calculateTotalValue() << " VND\\n";
    }
};

class RegularUser : public User {
private:
    static constexpr size_t MAX_ACCOUNTS = 10;

protected:
    bool canAddAccount() const override {
        return accounts.size() < MAX_ACCOUNTS;
    }

public:
    explicit RegularUser(const std::string& username) : User(username) {}
};

class VipUser : public User {
protected:
    bool canAddAccount() const override {
        return true; // Khong gioi han so tai khoan
    }

public:
    explicit VipUser(const std::string& username) : User(username) {}

    // Chuc nang mo rong cua VIP: thong ke tong gia tri theo tung loai tai khoan
    void printTotalValueByType() const {
        std::map<std::string, double> totalsByType;
        double grandTotal = 0.0;
        for (const Account* acc : accounts) {
            double val = acc->getValue();
            totalsByType[acc->getType()] += val;
            grandTotal += val;
        }

        std::cout << "=== Thong ke theo loai tai khoan (VIP: " << username << ") ===\\n";
        for (const auto& entry : totalsByType) {
            std::cout << "  - " << entry.first << ": "
                      << std::fixed << std::setprecision(0)
                      << entry.second << " VND\\n";
        }
        std::cout << "  => Tong cong: " << std::fixed << std::setprecision(0)
                  << grandTotal << " VND\\n";
    }
};

int main() {
    RegularUser an("An (Thuong)");
    an.addAccount(new BankAccount("Vietcombank", 25000000));
    an.addAccount(new StockAccount("FPT", 100, 130000));
    an.printAccountList();
    an.printTotalValueStats();

    std::cout << "\\n";

    VipUser binh("Binh (VIP)");
    binh.addAccount(new BankAccount("Techcombank", 50000000));
    binh.addAccount(new BankAccount("ACB", 30000000));
    binh.addAccount(new StockAccount("VNM", 200, 68000));
    binh.addAccount(new CryptoAccount("BTC", 0.02, 1600000000));
    binh.printAccountList();
    binh.printTotalValueStats();
    binh.printTotalValueByType();
    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Kết quả chạy kiểm chứng Câu 3b (g++ -std=c++17 -Wall -Wextra)',
          language: 'plaintext',
          code: `=== Danh muc tai khoan cua An (Thuong) (2 TK) ===
1. [Ngan hang] Vietcombank | So du: 25000000 VND
2. [Chung khoan] Ma: FPT | SL: 100 | Gia: 130000 | Gia tri: 13000000 VND
Tong gia tri tai san cua An (Thuong): 38000000 VND

=== Danh muc tai khoan cua Binh (VIP) (4 TK) ===
1. [Ngan hang] Techcombank | So du: 50000000 VND
2. [Ngan hang] ACB | So du: 30000000 VND
3. [Chung khoan] Ma: VNM | SL: 200 | Gia: 68000 | Gia tri: 13600000 VND
4. [Tien so] Ma: BTC | So du: 0.0200 | Ti gia: 1600000000 | Gia tri: 32000000 VND
Tong gia tri tai san cua Binh (VIP): 125600000 VND
=== Thong ke theo loai tai khoan (VIP: Binh (VIP)) ===
  - Chung khoan: 13600000 VND
  - Ngan hang: 80000000 VND
  - Tien so: 32000000 VND
  => Tong cong: 125600000 VND`,
        },
        {
          type: 'bullets',
          title: 'Câu 3c — Giải thích mở rộng Hũ tài chính bằng Composite Design Pattern',
          items: [
            '**Áp dụng Composite Design Pattern:** Cấu trúc cây gồm đối tượng đơn lẻ (*tài khoản*) và đối tượng chứa nhiều thành phần con (*hũ tài chính* có thể lồng hũ con nhiều cấp) cần được xử lý đồng nhất qua cùng một giao diện chung.',
            '**1. Bổ sung lớp trừu tượng chung `FinancialComponent` (Component):** Khai báo các thao tác chung: `getValue()`, `printDetails(indent)`, `accumulateByType(totals)` (phục vụ thống kê theo loại của VIP xuyên qua mọi tầng hũ), và `countAccounts()` (phục vụ kiểm tra giới hạn 10 tài khoản lá của `RegularUser`).',
            '**2. Cập nhật `Account` (Leaf):** Cho `Account` kế thừa `FinancialComponent`; cài đặt mặc định `accumulateByType()` cộng vào `totals[getType()]` và `countAccounts()` trả về `1`. Ba lớp `BankAccount`, `StockAccount`, `CryptoAccount` hầu như giữ nguyên.',
            '**3. Bổ sung lớp `FinancialJar` (Composite):** Kế thừa `FinancialComponent`, lưu `jarName` và danh sách con `vector<FinancialComponent*> children` cùng `add()`/`remove()`. Các phương thức `getValue()`, `printDetails()`, `accumulateByType()`, `countAccounts()` đều duyệt đệ quy trên `children` để tổng hợp kết quả.',
            '**4. Cập nhật lớp `User`:** Đổi danh mục từ `vector<Account*>` thành `vector<FinancialComponent*> portfolio`. Nhờ tính đồng nhất của Composite, mã thống kê ở `User` và `VipUser` gọi đa hình giống nhau cho cả tài khoản lẻ lẫn hũ lồng nhau nhiều tầng.',
          ],
        },
        {
          type: 'diagram',
          title: 'Câu 3c — Sơ đồ lớp UML sau khi mở rộng Hũ tài chính (Composite Pattern)',
          mermaid: `classDiagram
    class FinancialComponent {
        <<abstract>>
        +virtual ~FinancialComponent()
        +getValue() double*
        +printDetails(int indent) void*
        +accumulateByType(map~string,double~ totals) void*
        +countAccounts() int*
    }
    class Account {
        <<abstract>>
        +getType() string*
        +accumulateByType(map~string,double~ totals) void
        +countAccounts() int
    }
    class BankAccount {
        -string bankName
        -double balance
        +getValue() double
        +getType() string
        +printDetails(int indent) void
    }
    class StockAccount {
        -string stockCode
        -int quantity
        -double stockPrice
        +getValue() double
        +getType() string
        +printDetails(int indent) void
    }
    class CryptoAccount {
        -string coinCode
        -double balance
        -double exchangeRate
        +getValue() double
        +getType() string
        +printDetails(int indent) void
    }
    class FinancialJar {
        -string jarName
        -vector~FinancialComponent*~ children
        +add(FinancialComponent* item) void
        +remove(FinancialComponent* item) void
        +getValue() double
        +printDetails(int indent) void
        +accumulateByType(map~string,double~ totals) void
        +countAccounts() int
    }
    class User {
        <<abstract>>
        #string username
        #vector~FinancialComponent*~ portfolio
        #canAddAccount() bool*
        +addComponent(FinancialComponent* item) bool
        +printAccountList() void
        +printTotalValueStats() void
    }
    class RegularUser {
        -size_t MAX_ACCOUNTS$
        #canAddAccount() bool
    }
    class VipUser {
        #canAddAccount() bool
        +printTotalValueByType() void
    }

    FinancialComponent <|-- Account
    FinancialComponent <|-- FinancialJar
    Account <|-- BankAccount
    Account <|-- StockAccount
    Account <|-- CryptoAccount
    FinancialJar "1" o-- "0..*" FinancialComponent : contains
    User "1" *-- "0..*" FinancialComponent : manages
    User <|-- RegularUser
    User <|-- VipUser`,
        },
        {
          type: 'code',
          title: 'Câu 3c — Minh họa cài đặt Composite trên cây Hũ1 → {Hũ2 → {TKNH2, TKTS1}, TKNH1, TKCK1} (đã kiểm chứng g++)',
          language: 'cpp',
          code: `#include <iomanip>
#include <iostream>
#include <map>
#include <string>
#include <vector>

class FinancialComponent {
public:
    virtual ~FinancialComponent() = default;
    virtual double getValue() const = 0;
    virtual void printDetails(int indent = 0) const = 0;
    virtual void accumulateByType(std::map<std::string, double>& totals) const = 0;
    virtual int countAccounts() const = 0;
};

class Account : public FinancialComponent {
public:
    virtual std::string getType() const = 0;

    void accumulateByType(std::map<std::string, double>& totals) const override {
        totals[getType()] += getValue();
    }

    int countAccounts() const override {
        return 1;
    }
};

class BankAccount : public Account {
    std::string bankName;
    double balance;
public:
    BankAccount(const std::string& name, double bal) : bankName(name), balance(bal) {}
    double getValue() const override { return balance; }
    std::string getType() const override { return "Ngan hang"; }
    void printDetails(int indent = 0) const override {
        std::cout << std::string(indent * 2, ' ')
                  << "- [Ngan hang] " << bankName << ": "
                  << std::fixed << std::setprecision(0) << balance << " VND\\n";
    }
};

class StockAccount : public Account {
    std::string code;
    int qty;
    double price;
public:
    StockAccount(const std::string& c, int q, double p) : code(c), qty(q), price(p) {}
    double getValue() const override { return static_cast<double>(qty) * price; }
    std::string getType() const override { return "Chung khoan"; }
    void printDetails(int indent = 0) const override {
        std::cout << std::string(indent * 2, ' ')
                  << "- [Chung khoan] " << code << ": "
                  << std::fixed << std::setprecision(0) << getValue() << " VND\\n";
    }
};

class CryptoAccount : public Account {
    std::string code;
    double bal;
    double rate;
public:
    CryptoAccount(const std::string& c, double b, double r) : code(c), bal(b), rate(r) {}
    double getValue() const override { return bal * rate; }
    std::string getType() const override { return "Tien so"; }
    void printDetails(int indent = 0) const override {
        std::cout << std::string(indent * 2, ' ')
                  << "- [Tien so] " << code << ": "
                  << std::fixed << std::setprecision(0) << getValue() << " VND\\n";
    }
};

// Composite: Hu tai chinh chua cac tai khoan va cac hu con
class FinancialJar : public FinancialComponent {
private:
    std::string jarName;
    std::vector<FinancialComponent*> children;

public:
    explicit FinancialJar(const std::string& name) : jarName(name) {}
    FinancialJar(const FinancialJar&) = delete;
    FinancialJar& operator=(const FinancialJar&) = delete;

    ~FinancialJar() override {
        for (FinancialComponent* c : children) {
            delete c;
        }
    }

    void add(FinancialComponent* item) {
        if (item != nullptr) children.push_back(item);
    }

    double getValue() const override {
        double sum = 0.0;
        for (const FinancialComponent* c : children) {
            sum += c->getValue();
        }
        return sum;
    }

    void printDetails(int indent = 0) const override {
        std::cout << std::string(indent * 2, ' ')
                  << "+ [Hu] " << jarName << " (Tong: "
                  << std::fixed << std::setprecision(0) << getValue() << " VND)\\n";
        for (const FinancialComponent* c : children) {
            c->printDetails(indent + 1);
        }
    }

    void accumulateByType(std::map<std::string, double>& totals) const override {
        for (const FinancialComponent* c : children) {
            c->accumulateByType(totals);
        }
    }

    int countAccounts() const override {
        int total = 0;
        for (const FinancialComponent* c : children) {
            total += c->countAccounts();
        }
        return total;
    }
};

int main() {
    // Cay dung nhu hinh minh hoa trong de: Hu1 -> {Hu2 -> {TKNH2, TKTS1}, TKNH1, TKCK1}
    auto* hu2 = new FinancialJar("Hu2");
    hu2->add(new BankAccount("TKNH2", 15000000));
    hu2->add(new CryptoAccount("TKTS1", 0.01, 1500000000));

    auto* hu1 = new FinancialJar("Hu1");
    hu1->add(hu2);
    hu1->add(new BankAccount("TKNH1", 40000000));
    hu1->add(new StockAccount("TKCK1", 100, 120000));

    hu1->printDetails();
    std::cout << "So tai khoan la trong Hu1: " << hu1->countAccounts() << "\\n";

    std::map<std::string, double> byType;
    hu1->accumulateByType(byType);
    std::cout << "Thong ke theo loai trong Hu1:\\n";
    for (const auto& kv : byType) {
        std::cout << "  - " << kv.first << ": "
                  << std::fixed << std::setprecision(0) << kv.second << " VND\\n";
    }
    delete hu1;
    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Kết quả chạy kiểm chứng cây Hũ tài chính Câu 3c',
          language: 'plaintext',
          code: `+ [Hu] Hu1 (Tong: 82000000 VND)
  + [Hu] Hu2 (Tong: 30000000 VND)
    - [Ngan hang] TKNH2: 15000000 VND
    - [Tien so] TKTS1: 15000000 VND
  - [Ngan hang] TKNH1: 40000000 VND
  - [Chung khoan] TKCK1: 12000000 VND
So tai khoan la trong Hu1: 4
Thong ke theo loai trong Hu1:
  - Chung khoan: 12000000 VND
  - Ngan hang: 55000000 VND
  - Tien so: 15000000 VND`,
        },
      ],
      pitfalls: [
        'Tách 3 mảng riêng `vector<BankAccount>`, `vector<StockAccount>`, `vector<CryptoAccount>` trong `User` thay vì dùng đa hình `vector<Account*>`: làm mất tính đa hình, khó thêm loại tài khoản mới (ví dụ tài khoản Vàng/Tiết kiệm) và hoàn toàn tắc khi sang Câu 3c (Hũ tài chính).',
        'Trong `StockAccount`, lưu `quantity` và `stockPrice` là `int` rồi tính `quantity * stockPrice` dễ tràn số 32-bit; cần dùng `double` (hoặc ép `static_cast<double>(quantity) * stockPrice`).',
        'Ở Câu 3c, tách 2 vector riêng trong `FinancialJar` (`vector<Account*>` và `vector<FinancialJar*>`) thay vì dùng chung `vector<FinancialComponent*>` sẽ làm mất bản chất đồng nhất của **Composite Design Pattern** và nhân đôi mọi vòng lặp.',
        'Trong `VipUser`, dùng chuỗi `if (dynamic_cast<BankAccount*>(acc)) ...` thay vì phương thức ảo `getType()` hoặc `accumulateByType()` vi phạm nguyên lý **Open/Closed** khi thêm loại tài khoản mới.',
      ],
      relatedTopicId: 'CSC10003-c6-t1',
      sourceTag: 'Đề thật CQ2022 · HK2 2023–2024 (Trang 6–10)',
    },
  ],
};
