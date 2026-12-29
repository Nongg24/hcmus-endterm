import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';

export const CSC10003: Subject = {
  code: 'CSC10003',
  name: 'Phương pháp lập trình hướng đối tượng (OOP)',
  shortName: 'OOP',
  category: 'cs',
  accentColor: 'aqua',
  exam: EXAM_SCHEDULE.CSC10003,
  hasTheoryUploaded: false,
  chapters: [
    {
      id: 'csc10003-c1',
      number: 1,
      title: 'Đa hình động (Runtime Polymorphism), vtable & Virtual Destructor',
      topics: [
        {
          id: 'csc10003-c1-polymorphism-vtable',
          title: 'Đa hình động, Pure Virtual Function & Virtual Destructor trong C++',
          summary:
            'Hiểu cơ chế liên kết động qua con trỏ vptr/vtable, phân biệt Static Binding vs Dynamic Binding và phòng tránh rò rỉ bộ nhớ khi hủy đối tượng qua con trỏ lớp cơ sở.',
          keywords: [
            'đa hình động',
            'polymorphism',
            'virtual',
            'override',
            'pure virtual',
            'abstract class',
            'virtual destructor',
            'vtable',
            'vptr',
            'object slicing',
            'memory leak',
          ],
          isSample: true,
          coreTheory: [
            {
              type: 'callout',
              variant: 'info',
              title: 'Dữ liệu mẫu kiểm thử UI (chưa nạp tài liệu lý thuyết gốc)',
              content:
                'Chủ đề mẫu kiểm thử tô màu cú pháp C++ (`highlight.js`), sơ đồ lớp Mermaid (`classDiagram`), bảng vết thực thi và khối bài tập dấu đáp án.',
            },
            {
              type: 'bullets',
              title: 'Điều kiện kích hoạt Đa hình động (Runtime Polymorphism) trong C++',
              items: [
                'Hàm thành viên ở lớp cơ sở được khai báo với từ khóa `virtual` (hoặc thuần ảo `virtual T f() = 0;`).',
                'Lớp dẫn xuất ghi đè đúng chữ ký hàm (nên luôn gắn từ khóa `override` để trình biên dịch kiểm tra sai sót tên/const/tham số).',
                'Gọi hàm thông qua **con trỏ lớp cơ sở** (`Base*`) hoặc **tham chiếu lớp cơ sở** (`Base&`), KHÔNG gọi trực tiếp trên biến giá trị (`Base obj`) để tránh cắt đối tượng (*Object Slicing*).',
                'Lớp cơ sở có kế thừa đa hình **bắt buộc phải khai báo `virtual ~Base()`** để lệnh `delete basePtr;` gọi đúng hàm hủy lớp con trước rồi mới gọi hàm hủy lớp cha.',
              ],
            },
            {
              type: 'diagram',
              title: 'Sơ đồ lớp đa hình Shape (Abstract Base Class)',
              mermaid: `classDiagram
    class Shape {
        <<abstract>>
        #string name
        +Shape(string name)
        +virtual ~Shape()
        +virtual area() double*
        +virtual describe() void
    }
    class Circle {
        -double radius
        +Circle(double radius)
        +area() double
        +describe() void
    }
    class Rectangle {
        -double width
        -double height
        +Rectangle(double w, double h)
        +area() double
        +describe() void
    }
    Shape <|-- Circle
    Shape <|-- Rectangle`,
            },
            {
              type: 'code',
              title: 'Cài đặt chuẩn C++17: Abstract Class, override và smart pointer',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual double area() const = 0;       // Pure virtual -> Abstract class
    virtual void describe() const {
        std::cout << "Shape, area = " << area() << "\\n";
    }
    virtual ~Shape() = default;            // Bat buoc virtual de tranh memory leak
};

class Circle : public Shape {
    double r;
public:
    explicit Circle(double radius) : r(radius) {}
    double area() const override { return 3.1415926535 * r * r; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double width, double height) : w(width), h(height) {}
    double area() const override { return w * h; }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2.0));
    shapes.push_back(std::make_unique<Rectangle>(3.0, 4.0));

    for (const auto& s : shapes) {
        s->describe(); // Dynamic binding -> goi dung area() cua Circle / Rectangle
    }
    return 0;
}`,
            },
            {
              type: 'table',
              title: 'So sánh Liên kết tĩnh (Static Binding) và Liên kết động (Dynamic Binding)',
              headers: ['Tiêu chí', 'Static Binding (không có virtual)', 'Dynamic Binding (có virtual + con trỏ/tham chiếu)'],
              rows: [
                ['Thời điểm quyết định hàm gọi', 'Compile-time (biên dịch)', 'Run-time (thực thi)'],
                ['Căn cứ lựa chọn hàm', 'Kiểu khai báo của con trỏ/biến (`Base*`)', 'Kiểu thực tế của đối tượng trên Heap/Stack (`Derived`)'],
                ['Cơ chế bộ nhớ', 'Gọi trực tiếp địa chỉ hàm, không tốn vptr', 'Tra bảng `vtable` thông qua con trỏ ẩn `vptr`'],
                ['Hủy bằng `delete basePtr`', 'Undefined Behavior / chỉ gọi `~Base()`, rò rỉ tài nguyên lớp con', 'Gọi `~Derived()` trước rồi tự động gọi `~Base()`'],
              ],
            },
          ],
          intuitionAndThinking: {
            conceptIntuition: [
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Cơ chế ẩn sau từ khóa `virtual`: `vptr` và `vtable`',
                content:
                  '[Gợi ý tư duy] Mỗi lớp có ít nhất một hàm `virtual` được trình biên dịch tạo sẵn một bảng con trỏ hàm gọi là **`vtable`** (lưu 1 bản duy nhất cho cả lớp). Mỗi đối tượng tạo ra từ lớp đó chứa một con trỏ ẩn **`vptr`** trỏ tới đúng `vtable` của lớp thực tế tạo ra nó. Khi chạy `p->show()`, CPU không đoán theo kiểu `Base*`, mà lần theo `p->vptr` vào `vtable` để nhảy tới đúng địa chỉ `Derived::show`.',
              },
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Quy tắc thứ tự Constructor & Destructor (Nguyên lý ngăn xếp LIFO)',
                content:
                  '[Gợi ý tư duy] Xây nhà phải đổ móng (`Base`) trước rồi mới xây tầng (`Derived`). Phá nhà phải tháo tầng trên (`~Derived`) trước rồi mới đập móng (`~Base`). Vì vậy thứ tự hủy luôn ngược hoàn toàn với thứ tự khởi tạo!',
              },
            ],
            derivations: [
              {
                type: 'bullets',
                title: 'Trình tự thực thi khi thực hiện `Base* p = new Derived(); ... delete p;`',
                items: [
                  '1. Cấp phát vùng nhớ đủ kích thước `sizeof(Derived)` (bao gồm phần dữ liệu `Base`, `vptr`, và phần dữ liệu riêng của `Derived`).',
                  '2. Chạy `Base::Base()` (tạm gán `vptr` trỏ vào `vtable` của `Base`), sau đó chạy `Derived::Derived()` (cập nhật `vptr` trỏ vào `vtable` của `Derived`).',
                  '3. Gọi hàm `virtual` qua `p`: tra `p->vptr` nên nhảy vào phiên bản `Derived`. Gọi hàm thường qua `p`: trình biên dịch gắn cứng địa chỉ `Base`.',
                  '4. Khi gọi `delete p`: nếu `~Base()` là `virtual`, tra `vtable` gọi `~Derived()`, giải phóng tài nguyên động của `Derived`, rồi tự động gọi tiếp `~Base()` và thu hồi bộ nhớ.',
                ],
              },
            ],
            patterns: [
              {
                signal:
                  'Đề cho đoạn code có `Base* p = new Derived();` và gọi 2 hàm: một hàm có `virtual`, một hàm không có `virtual`.',
                method: 'Hàm có `virtual` (và trùng chữ ký, kể cả `const`) gọi bản của `Derived`; hàm không có `virtual` gọi bản của `Base`.',
                note: 'Cẩn thận bẫy thiếu `const` hoặc khác kiểu tham số ở lớp con — khi đó là *name hiding*, không phải override!',
              },
              {
                signal:
                  'Đề cho lớp `Derived` cấp phát mảng `new int[...]` nhưng hỏi điều gì xảy ra khi `delete basePtr;` mà `~Base()` thiếu `virtual`.',
                method: 'Kết luận ngay: hành vi không xác định (Undefined Behavior), thực tế thường không gọi `~Derived()` dẫn đến **rò rỉ bộ nhớ (memory leak)**.',
                note: 'Cách sửa chuẩn: thêm `virtual ~Base()` (hoặc `virtual ~Base() = default;`).',
              },
              {
                signal:
                  'Đề yêu cầu thiết kế lớp quản lý danh sách đa loại nhân viên / hình học / sinh viên (ví dụ `vector<NhanVien*>`).',
                method: 'Tạo lớp cơ sở trừu tượng với hàm thuần ảo `= 0`, `virtual destructor`, các lớp con cài đặt `override`, lưu con trỏ (ưu tiên `unique_ptr`).',
                note: 'Tuyệt đối không dùng `vector<NhanVien>` (lưu theo giá trị) vì sẽ xảy ra Object Slicing mất sạch phần lớp con.',
              },
            ],
          },
          workedExamples: [
            {
              id: 'csc10003-ex1-trace',
              title: 'Truy vết kết quả xuất màn hình (Output Trace) với virtual & non-virtual',
              difficulty: 'medium',
              problem:
                'Cho chương trình C++ dưới đây. Hãy xác định chính xác từng dòng kết quả xuất ra màn hình khi chạy `main()`, và giải thích điều gì xảy ra nếu xóa từ khóa `virtual` trước `~Base()`.',
              problemCode: {
                language: 'cpp',
                code: `#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "Base()\\n"; }
    virtual void show() const { cout << "Base::show\\n"; }
    void ping() const { cout << "Base::ping\\n"; }
    virtual ~Base() { cout << "~Base()\\n"; }
};

class Derived : public Base {
    int* buf;
public:
    Derived() : buf(new int[10]) { cout << "Derived()\\n"; }
    void show() const override { cout << "Derived::show\\n"; }
    void ping() const { cout << "Derived::ping\\n"; }
    ~Derived() override {
        delete[] buf;
        cout << "~Derived()\\n";
    }
};

int main() {
    Base* p = new Derived();
    p->show();
    p->ping();
    delete p;
    return 0;
}`,
              },
              thinkingSteps: [
                'Bước khởi tạo `new Derived()`: luôn chạy hàm dựng lớp cha `Base()` trước, rồi mới cấp phát `buf` và chạy thân hàm dựng `Derived()`.',
                'Bước `p->show()`: `show() const` có từ khóa `virtual` ở `Base` và trùng khớp hoàn toàn chữ ký ở `Derived` (kể cả `const`) → liên kết động gọi `Derived::show`.',
                'Bước `p->ping()`: `ping()` KHÔNG có `virtual` → liên kết tĩnh dựa vào kiểu tĩnh `Base*` nên gọi `Base::ping`.',
                'Bước `delete p`: `~Base()` là `virtual` → gọi `~Derived()` trước (giải phóng `buf`), sau đó tự động gọi `~Base()`.',
              ],
              solutionSteps: [
                {
                  type: 'code',
                  title: 'Kết quả xuất ra màn hình (stdout)',
                  language: 'plaintext',
                  code: `Base()
Derived()
Derived::show
Base::ping
~Derived()
~Base()`,
                },
                {
                  type: 'table',
                  title: 'Bảng truy vết từng lệnh trong main()',
                  headers: ['Lệnh', 'Cơ chế liên kết', 'Dòng in ra / Tác động bộ nhớ'],
                  rows: [
                    ['`Base* p = new Derived();`', 'Khởi tạo cha → con', '`Base()` rồi `Derived()`, cấp phát mảng `buf` (10 phần tử `int`)'],
                    ['`p->show();`', 'Dynamic Binding (`vtable`)', '`Derived::show`'],
                    ['`p->ping();`', 'Static Binding (`Base*`)', '`Base::ping`'],
                    ['`delete p;`', 'Virtual Destructor', '`~Derived()` (gọi `delete[] buf`) rồi `~Base()`'],
                  ],
                },
                {
                  type: 'text',
                  title: 'Nếu xóa từ khóa `virtual` ở `~Base()`',
                  content:
                    'Lệnh `delete p;` thông qua con trỏ lớp cơ sở đối với đối tượng lớp dẫn xuất sẽ rơi vào **Undefined Behavior** theo chuẩn C++. Trên thực tế, trình biên dịch chỉ gọi `~Base()` và bỏ qua `~Derived()`, làm mảng `buf` (`new int[10]`) không bao giờ được giải phóng (**Memory Leak**).',
                },
              ],
              pitfalls: [
                'Quên chữ ký `const` ở lớp dẫn xuất (viết `void show()` thay vì `void show() const`): trình biên dịch coi đó là hàm mới khác chữ ký, không override `Base::show() const` (dùng `override` sẽ bắt lỗi ngay lúc biên dịch).',
                'Lầm tưởng gọi `~Derived()` xong thì dừng mà quên bước C++ luôn tự động gọi nối tiếp `~Base()`.',
                'Gọi `delete buf;` thay vì `delete[] buf;` cho mảng cấp phát bằng `new int[10]` cũng gây Undefined Behavior.',
              ],
            },
          ],
          quickChecklist: [
            'Phân biệt được 3 điều kiện để đa hình động hoạt động (`virtual`, trùng chữ ký, gọi qua con trỏ/tham chiếu lớp cơ sở).',
            'Giải thích được vai trò của `vptr` và `vtable` trong liên kết động.',
            'Luôn viết `virtual ~Base()` cho mọi lớp có khả năng được kế thừa đa hình.',
            'Nhận diện được lỗi Object Slicing và lỗi lệch chữ ký `const` khi đọc đề trace code.',
          ],
          flashcards: [
            {
              id: 'csc10003-fc1',
              question: 'Object Slicing (cắt đối tượng) xảy ra khi nào trong C++?',
              answer:
                'Khi gán hoặc truyền đối tượng `Derived` theo **giá trị** vào một biến/tham số kiểu `Base` (ví dụ `Base b = derivedObj;`). Phần thuộc tính và `vtable` riêng của `Derived` bị cắt bỏ, chỉ còn lại phần `Base`.',
              tag: 'Polymorphism',
            },
            {
              id: 'csc10003-fc2',
              question: 'Tại sao không thể khởi tạo trực tiếp đối tượng từ Abstract Class?',
              answer:
                'Vì Abstract Class chứa ít nhất một hàm thuần ảo (`= 0`) chưa có định nghĩa cài đặt. Chỉ có thể khai báo con trỏ (`Shape*`) hoặc tham chiếu (`Shape&`) tới nó.',
              tag: 'Abstract Class',
            },
            {
              id: 'csc10003-fc3',
              question: 'Từ khóa `override` trong C++11 trở lên mang lại lợi ích gì?',
              answer:
                'Bắt buộc trình biên dịch kiểm tra xem hàm ở lớp dẫn xuất có thực sự ghi đè một hàm `virtual` khớp chính xác tên, tham số và `const` ở lớp cơ sở hay không; nếu lệch sẽ báo lỗi biên dịch ngay.',
              tag: 'C++11',
            },
          ],
        },
      ],
    },
  ],
};
