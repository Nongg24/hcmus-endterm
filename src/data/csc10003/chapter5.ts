import type { Chapter } from '../../types/exam';

export const csc10003Chapter5: Chapter = {
  id: 'CSC10003-c5',
  number: 5,
  title: 'Chương 5: Đa hình, Giao diện (Interface) & Xử lý Ngoại lệ (Exception Handling)',
  topics: [
    // =========================================================================
    // TOPIC 1: Đa hình Động, vptr/vtable, override & Virtual Destructor
    // =========================================================================
    {
      id: 'CSC10003-c5-t1',
      title: 'Đa hình Động (Runtime Polymorphism), Cơ chế vptr/vtable, override & Virtual Destructor',
      summary:
        'Làm chủ hoàn toàn Đa hình động (Dynamic Binding) theo OOP-09 và 07_Polymorphism: 3 điều kiện kích hoạt, bảng vtable và con trỏ ẩn vptr, từ khóa override/final, bắt buộc virtual ~Base() tránh rò rỉ bộ nhớ, lỗi lệch chữ ký gây Name Hiding, Object Slicing và ép kiểu an toàn dynamic_cast.',
      keywords: [
        'đa hình động',
        'runtime polymorphism',
        'virtual',
        'override',
        'final',
        'static binding',
        'dynamic binding',
        'vtable',
        'vptr',
        'virtual destructor',
        'object slicing',
        'name hiding',
        'upcasting',
        'dynamic_cast',
        'memory leak',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Phân loại Đa hình (Polymorphism) trong C++ (07_Polymorphism, Slide 11)',
          content:
            '**Đa hình** là khả năng cùng một lời gọi hàm hoặc cùng một giao diện nhưng thể hiện **hành vi khác nhau tùy theo ngữ cảnh/kiểu thực tế của đối tượng**. Trong C++ có 2 loại:\n• **Đa hình tĩnh (Compile-time Polymorphism / Early Binding):** Quyết định lúc biên dịch thông qua *Function Overloading* (nạp chồng hàm), *Operator Overloading* (nạp chồng toán tử) và *Template*.\n• **Đa hình động (Runtime Polymorphism / Late Binding):** Quyết định lúc thực thi thông qua **Hàm ảo (`virtual`)** kết hợp **Liên kết động (Dynamic Binding)**.',
        },
        {
          type: 'bullets',
          title: '1. Ba điều kiện bắt buộc kích hoạt Đa hình động (OOP-09 Slides 10–11 & 07_Polymorphism Slides 6–8)',
          items: [
            '**Điều kiện 1 — Khai báo `virtual` ở lớp cơ sở:** Phương thức ở lớp cơ sở phải được gắn từ khóa `virtual` (hoặc thuần ảo `= 0`). Một khi đã là `virtual` ở lớp gốc, tất cả các lớp dẫn xuất bên dưới tự động thừa hưởng tính `virtual` cho phương thức trùng chữ ký.',
            '**Điều kiện 2 — Ghi đè khớp chính xác chữ ký (Override):** Lớp dẫn xuất định nghĩa lại hàm với **cùng tên, cùng danh sách kiểu tham số, cùng `const`-qualifier** và kiểu trả về giống (hoặc *covariant* khi trả về con trỏ/tham chiếu lớp con). Từ C++11, luôn gắn **`override`** ở lớp con để trình biên dịch bắt ngay lỗi gõ sai chữ ký; dùng **`final`** nếu muốn cấm các lớp cháu ghi đè tiếp (`07_Polymorphism` Slide 12).',
            '**Điều kiện 3 — Gọi qua Con trỏ hoặc Tham chiếu lớp cơ sở:** Phải gọi thông qua `Base*`, `Base&`, hoặc con trỏ thông minh `std::unique_ptr<Base>` trỏ tới đối tượng `Derived`. Nếu gán/truyền theo **giá trị** (`Base obj = derivedObj;`), C++ chỉ giữ phần `Base` (**Object Slicing**) và liên kết tĩnh!',
          ],
        },
        {
          type: 'table',
          title: '2. So sánh Liên kết tĩnh (Static Binding) vs Liên kết động (Dynamic Binding)',
          headers: ['Tiêu chí', 'Static Binding (Early Binding)', 'Dynamic Binding (Late Binding)'],
          rows: [
            ['Điều kiện xảy ra', 'Hàm không có `virtual`, hoặc gọi trực tiếp qua biến giá trị `Base obj`', 'Hàm có `virtual` ở lớp cơ sở và gọi qua `Base*` hoặc `Base&`'],
            ['Thời điểm quyết định hàm', 'Lúc biên dịch (**Compile-time**)', 'Lúc chạy chương trình (**Run-time**)'],
            ['Căn cứ chọn phiên bản hàm', 'Kiểu tĩnh (kiểu khai báo) của con trỏ/biến (`Base*`)', 'Kiểu động (kiểu thực tế) của đối tượng được tạo (`Derived`)'],
            ['Cơ chế thực thi & chi phí', 'Nhảy thẳng tới địa chỉ hàm cố định; nhanh hơn, không tốn con trỏ ẩn', 'Tra bảng hàm ảo **`vtable`** thông qua con trỏ ẩn **`vptr`** (tốn thêm 1 con trỏ/object)'],
            ['Khi gọi `delete basePtr;`', 'Nếu `~Base()` thiếu `virtual`: **Undefined Behavior**, thường chỉ chạy `~Base()` → rò rỉ tài nguyên lớp con', 'Khi `~Base()` có `virtual`: chạy `~Derived()` trước, sau đó tự động chạy `~Base()`'],
          ],
        },
        {
          type: 'diagram',
          title: 'Cơ chế ẩn sau đa hình động: Con trỏ vptr trong đối tượng và bảng vtable của từng lớp',
          mermaid: `flowchart LR
    P["Base* p = new Dog()"] --> OBJ["Heap Object: Dog\\n[vptr] | name | breed"]
    OBJ --> VT_DOG["Dog vtable (1 ban/lop)\\n[0] &Dog::talk\\n[1] &Dog::~Dog"]
    VT_DOG --> F1["Dog::talk()"]
    VT_DOG --> F2["Dog::~Dog()"]
    VT_ANI["Animal vtable (1 ban/lop)\\n[0] &Animal::talk\\n[1] &Animal::~Animal"] --> F3["Animal::talk()"]
    VT_ANI --> F4["Animal::~Animal()"]`,
          content:
            'Mỗi lớp có ít nhất một hàm `virtual` sở hữu duy nhất một bảng tĩnh `vtable` chứa địa chỉ các hàm ảo. Mỗi đối tượng tạo từ lớp đó chứa một con trỏ ẩn `vptr` (được Constructor gán tự động) trỏ đúng tới `vtable` của lớp thực tế.',
        },
        {
          type: 'bullets',
          title: '3. Virtual Destructor, Object Slicing, Lỗi Name Hiding & Ép kiểu dynamic_cast',
          items: [
            '**Phương thức hủy ảo (`virtual ~Base()`) — Bắt buộc (`OOP-09` Slides 16–17, `07_Polymorphism` Slide 17):** Trong C++ **KHÔNG tồn tại virtual constructor** (vì constructor tạo ra chính đối tượng và thiết lập `vptr`), nhưng **mọi lớp cơ sở đa hình bắt buộc phải khai báo `virtual ~Base()`** (hoặc `virtual ~Base() = default;`). Nếu xóa `GiaoVien* p = new GVCN();` mà thiếu `virtual ~GiaoVien()`, chương trình rơi vào Undefined Behavior (thực tế bỏ qua `~GVCN()`, gây rò rỉ `m_lopCN`).',
            '**Cắt đối tượng (Object Slicing — `07_Polymorphism` Slides 2, 18):** Khi gán `Animal a = dogObj;` hoặc khai báo `std::vector<Employee> list;` rồi đẩy `Engineer` vào, phần thuộc tính riêng và `vptr` của lớp con bị cắt cụt. Muốn lưu tập hợp đa hình bắt buộc dùng **`std::vector<Base*>`** (nhớ tự `delete` từng phần tử) hoặc chuẩn C++17 là **`std::vector<std::unique_ptr<Base>>`**.',
            '**Bẫy lệch chữ ký gây Name Hiding thay vì Override:** Nếu lớp cha khai báo `virtual void show() const;` nhưng lớp con viết `void show()` (thiếu `const`) hoặc lệch kiểu tham số, hàm ở lớp con sẽ trở thành **hàm mới che khuất (Name Hiding)** hàm cha chứ KHÔNG ghi đè slot trong `vtable`! Từ khóa `override` chặn đứng lỗi này ngay khi biên dịch.',
            '**Upcasting vs `dynamic_cast` Downcasting:** **Upcasting** (`Derived*` → `Base*`, `Derived&` → `Base&`) luôn hợp lệ, an toàn và ngầm định. **Downcasting** (`Base*` → `Derived*`) chỉ nên dùng **`dynamic_cast<Derived*>(basePtr)`** (yêu cầu `Base` là lớp đa hình — có ít nhất 1 hàm `virtual`): trả về **`nullptr`** nếu con trỏ thực tế không phải `Derived` (hoặc ném `std::bad_cast` nếu ép tham chiếu sai kiểu).',
          ],
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17: Đa hình động, override, final, virtual destructor & dynamic_cast (Exercise 7.1)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Employee {
protected:
    std::string name;
    double baseSalary;
public:
    Employee(std::string n, double base) : name(std::move(n)), baseSalary(base) {}
    virtual ~Employee() = default; // Bat buoc virtual de tranh memory leak

    virtual std::string getRole() const = 0;
    virtual double getSalary() const = 0;
    virtual void describeWork() const {
        std::cout << name << " (" << getRole() << "): base task\\n";
    }
};

class Engineer final : public Employee {
    int overtimeHours;
    double bonusRate;
public:
    Engineer(std::string n, double base, int hours, double rate)
        : Employee(std::move(n), base), overtimeHours(hours), bonusRate(rate) {}

    std::string getRole() const override { return "Engineer"; }
    double getSalary() const override { return baseSalary + overtimeHours * bonusRate; }
    void describeWork() const override {
        std::cout << name << " [Engineer] builds software, OT = " << overtimeHours << "h\\n";
    }
};

class Manager : public Employee {
    int teamSize;
    double bonusRate;
public:
    Manager(std::string n, double base, int size, double rate)
        : Employee(std::move(n), base), teamSize(size), bonusRate(rate) {}

    std::string getRole() const override { return "Manager"; }
    double getSalary() const override { return baseSalary + teamSize * bonusRate; }
    void describeWork() const override {
        std::cout << name << " [Manager] leads team of " << teamSize << "\\n";
    }
    int getTeamSize() const { return teamSize; }
};

int main() {
    std::vector<std::unique_ptr<Employee>> empList;
    empList.push_back(std::make_unique<Engineer>("An", 1500.0, 10, 20.0));
    empList.push_back(std::make_unique<Manager>("Binh", 2000.0, 5, 100.0));

    double totalSalary = 0.0;
    for (const auto& emp : empList) {
        emp->describeWork();             // Dynamic binding qua vtable
        totalSalary += emp->getSalary();
        if (const auto* mgr = dynamic_cast<const Manager*>(emp.get())) {
            std::cout << "  -> Downcast OK: manages " << mgr->getTeamSize() << " members\\n";
        }
    }
    std::cout << "Total salary = " << totalSalary << "\\n";
    return 0;
}`,
          content:
            'Ví dụ bám sát `Exercise 7.1` (`07_Polymorphism` Slide 21): sử dụng `std::unique_ptr<Employee>` để vừa kích hoạt đa hình động vừa tự động giải phóng bộ nhớ an toàn không rò rỉ.',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Hình dung vptr và vtable như "thẻ nhân viên trỏ tới sổ quy trình"',
            content:
              '[Gợi ý tư duy] Hãy tưởng tượng mỗi loại đối tượng (`Engineer`, `Manager`) có duy nhất **1 cuốn sổ quy trình chung** gọi là `vtable` đặt sẵn trong bộ nhớ tĩnh. Khi sinh ra một đối tượng, trình biên dịch gắn vào đầu nó một **thẻ chỉ dẫn ẩn `vptr`** (8 byte trên máy 64-bit) trỏ tới đúng cuốn sổ của lớp thực sự tạo ra nó. Lúc chạy `emp->getSalary()`, CPU không đoán theo nhãn `Employee*`, mà đọc thẻ `emp->vptr`, mở đúng cuốn sổ `vtable` tại dòng `getSalary` rồi gọi chính xác hàm của `Engineer` hoặc `Manager`.',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Vì sao không có Virtual Constructor nhưng bắt buộc có Virtual Destructor?',
            content:
              '[Gợi ý tư duy] Để tra `vtable` thì đối tượng phải có sẵn `vptr`, nhưng **chính Constructor mới là nơi dựng đối tượng và gán `vptr`** — nên gọi Constructor theo kiểu ảo là nghịch lý "con gà quả trứng". Ngược lại, khi phá hủy qua `Base*`, đối tượng đã tồn tại đầy đủ cùng `vptr` của `Derived`; nhờ `virtual ~Base()`, C++ tra `vtable` tháo dỡ tầng trên (`~Derived()`) trước rồi mới tự động tháo dỡ móng (`~Base()`) đúng nguyên tắc LIFO.',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Bẫy kinh điển: Hàm thường gọi hàm ảo bên trong chính lớp cha',
            content:
              '[Gợi ý tư duy] Nếu hàm không ảo `A::f1()` gọi `f2()` bên trong thân nó, trình biên dịch thực chất dịch thành `this->f2()`. Vì `this` là con trỏ `A*` đang trỏ tới đối tượng thực `B`, nên **chỉ cần `f2()` là `virtual`**, lời gọi `f2()` bên trong `A::f1()` vẫn bật liên kết động và nhảy sang **`B::f2()`**! Đây chính là điểm ăn tiền của Bài tập 9.1 (`OOP-09` Slide 19).',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Trình tự 4 bước trong bộ nhớ khi chạy `Base* p = new Derived(); p->show(); delete p;`',
            items: [
              '**Bước 1 (Cấp phát Heap):** Cấp phát khối nhớ kích thước `sizeof(Derived)` chứa phần dữ liệu `Base`, con trỏ ẩn `vptr` và các thuộc tính riêng của `Derived`.',
              '**Bước 2 (Khởi tạo cha → con):** Chạy `Base::Base()` (tạm gán `vptr = &Base::vtable`), sau đó chạy `Derived::Derived()` (cập nhật `vptr = &Derived::vtable`). *(Lưu ý: do đó không bao giờ nên gọi hàm ảo trong Constructor/Destructor vì lúc chạy `Base()` đối tượng chưa thành `Derived`!)*',
              '**Bước 3 (Phát lệnh hàm):** Với hàm `virtual` khớp chữ ký, CPU đọc `p->vptr[slot]` để gọi `Derived::show()`. Với hàm không `virtual`, trình biên dịch gắn cứng địa chỉ `Base::ping()` từ lúc dịch.',
              '**Bước 4 (Hủy con → cha):** Khi gọi `delete p;`, nhờ `virtual ~Base()`, CPU tra `vtable` gọi `Derived::~Derived()` giải phóng tài nguyên riêng của `Derived`, sau đó C++ tự động gọi nối tiếp `Base::~Base()` và trả khối nhớ về Heap.',
            ],
          },
        ],
        patterns: [
          {
            signal:
              'Đề trace code có `Base* p = new Derived();` gọi xen kẽ hàm có `virtual` và hàm không có `virtual`.',
            method:
              'Lập bảng 2 cột: hàm có `virtual` + khớp chữ ký (tên, tham số, `const`) → chạy bản `Derived`; hàm không có `virtual` (hoặc lệch `const`/tham số) → chạy bản `Base`.',
            note: 'Luôn kiểm tra kỹ chữ `const` ở cuối hàm trong lớp cha và lớp con trước khi kết luận!',
          },
          {
            signal:
              'Đề cho lớp cha `A` có hàm `f1()` gọi `f2()`, hỏi kết quả theo 4 tổ hợp đặt/bỏ `virtual` trước `f1` và `f2`.',
            method:
              'Xác định từng lời gọi: `p->f1()` phụ thuộc `f1` có `virtual` không; lời gọi `f2()` bên trong `A::f1()` hay `B::f1()` tương đương `this->f2()` nên phụ thuộc `f2` có `virtual` không; còn lời gọi ghi rõ `A::f1()` luôn gọi tĩnh `A::f1()`.',
            note: 'Dạng bài kinh điển `OOP-09` BT 9.1 & `07_Polymorphism` Slide 10.',
          },
          {
            signal:
              'Đề hỏi hậu quả khi xóa `virtual` trước `~Base()` trong khi `Derived` cấp phát con trỏ động `new[]`.',
            method:
              'Khẳng định 2 ý: (1) Theo chuẩn C++, `delete basePtr` là **Undefined Behavior**; (2) Thực tế `~Derived()` không được gọi nên tài nguyên động của `Derived` bị **rò rỉ bộ nhớ (Memory Leak)**.',
            note: 'Cách khắc phục chuẩn: khai báo `virtual ~Base()` ở lớp cơ sở.',
          },
          {
            signal:
              'Đề yêu cầu lưu nhiều loại đối tượng con chung một danh sách và xử lý riêng một loại con cụ thể (như lọc `Manager`).',
            method:
              'Dùng `std::vector<std::unique_ptr<Base>>` (hoặc `std::vector<Base*>` kèm vòng lặp `delete` trong destructor), tránh tuyệt đối `std::vector<Base>`; khi cần truy cập hàm riêng của lớp con, dùng `dynamic_cast<Derived*>(ptr)` và kiểm tra `!= nullptr`.',
            note: 'Không lạm dụng `dynamic_cast` khi có thể giải quyết sạch hơn bằng hàm ảo!',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c5-t1-ex1',
          title: 'Truy vết Output nâng cao: virtual, non-virtual, Object Slicing & Virtual Destructor',
          difficulty: 'medium',
          problem:
            'Cho chương trình C++17 dưới đây. Hãy xác định chính xác từng dòng kết quả in ra màn hình khi chạy `main()`, giải thích nguyên nhân của từng dòng và phân tích hậu quả nếu xóa từ khóa `virtual` trước `~Base()`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "Base()\\n"; }
    Base(const Base&) { cout << "Base(const Base&)\\n"; }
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

void callByRef(const Base& b) { b.show(); }
void callByVal(Base b) { b.show(); }

int main() {
    Base* p = new Derived();
    p->show();
    p->ping();
    callByRef(*p);
    callByVal(*p);
    delete p;
    return 0;
}`,
          },
          thinkingSteps: [
            'Lệnh `Base* p = new Derived();`: khởi tạo phần lớp cha `Base()` trước, sau đó cấp phát `buf` và chạy thân `Derived()`.',
            'Lệnh `p->show();`: `show() const` là `virtual` và khớp hoàn toàn chữ ký ở `Derived` → Dynamic Binding gọi `Derived::show`.',
            'Lệnh `p->ping();`: `ping()` KHÔNG có `virtual` → Static Binding theo kiểu tĩnh `Base*`, gọi `Base::ping`.',
            'Lệnh `callByRef(*p);`: truyền theo tham chiếu `const Base&`, không sao chép, giữ nguyên `vptr` của `Derived` → gọi `Derived::show`.',
            'Lệnh `callByVal(*p);`: truyền theo GIÁ TRỊ `Base b` → kích hoạt Copy Constructor `Base(const Base&)` tạo đối tượng `Base` độc lập (Object Slicing cắt sạch phần `Derived`!), nên `b.show()` gọi `Base::show`, rồi cuối hàm hủy biến tạm `~Base()`.',
            'Lệnh `delete p;`: nhờ `virtual ~Base()`, tra `vtable` gọi `~Derived()` (giải phóng `buf`) rồi tự động gọi nối tiếp `~Base()`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất chính xác ra màn hình (đã kiểm chứng bằng g++ -std=c++17)',
              language: 'plaintext',
              code: `Base()
Derived()
Derived::show
Base::ping
Derived::show
Base(const Base&)
Base::show
~Base()
~Derived()
~Base()`,
            },
            {
              type: 'table',
              title: 'Bảng truy vết từng lệnh trong main()',
              headers: ['Lệnh trong main()', 'Cơ chế thực thi', 'Dòng in ra'],
              rows: [
                ['`Base* p = new Derived();`', 'Khởi tạo cha → con trên Heap', '`Base()`, `Derived()`'],
                ['`p->show();`', 'Dynamic Binding (`virtual` + `Base*`)', '`Derived::show`'],
                ['`p->ping();`', 'Static Binding (không có `virtual`)', '`Base::ping`'],
                ['`callByRef(*p);`', 'Truyền tham chiếu `const Base&` giữ đa hình', '`Derived::show`'],
                ['`callByVal(*p);`', 'Object Slicing: copy vào biến tạm `Base b`, gọi tĩnh `Base::show`, hủy `b` cuối hàm', '`Base(const Base&)`, `Base::show`, `~Base()`'],
                ['`delete p;`', 'Virtual Destructor: gọi `~Derived()` giải phóng `buf` rồi gọi `~Base()`', '`~Derived()`, `~Base()`'],
              ],
            },
            {
              type: 'text',
              title: 'Nếu xóa từ khóa `virtual` ở `~Base()`',
              content:
                'Lệnh `delete p;` (hủy đối tượng `Derived` qua con trỏ kiểu tĩnh `Base*`) rơi vào **Undefined Behavior**. Trong thực tế biên dịch, chỉ có `~Base()` được gọi tĩnh, còn `~Derived()` bị bỏ qua hoàn toàn → mảng động `buf = new int[10]` không bao giờ được `delete[]`, gây **rò rỉ bộ nhớ (Memory Leak)**.',
            },
          ],
          pitfalls: [
            'Quên 2 dòng `Base(const Base&)` và `~Base()` sinh ra khi truyền tham trị `callByVal(*p)` (đối tượng tạm được tạo lúc vào hàm và hủy lúc rời hàm).',
            'Nhầm tưởng `callByVal(*p)` vẫn in `Derived::show` vì thấy `show()` là `virtual` — thực tế Object Slicing đã biến `b` thành đối tượng thuần `Base`!',
            'Quên chữ `const` ở `Derived::show() const` khiến trình biên dịch coi đó là hàm khác chữ ký (Name Hiding), làm mất đa hình nếu không có `override` bảo vệ.',
          ],
        },
        {
          id: 'csc10003-c5-t1-ex2',
          title: 'Bài tập kinh điển OOP-09 (BT 9.1): Truy vết 4 tổ hợp virtual cho f1() và f2()',
          difficulty: 'hard',
          problem:
            'Xét chương trình trích từ `OOP-09-Interface and Polymorphism.pdf` (Slide 19). Hãy xác định chính xác kết quả in ra màn hình trong cả 4 trường hợp của hai vị trí `[yyy]` và `[zzz]`:\n- **(a)** `[yyy]` trống, `[zzz]` trống\n- **(b)** `[yyy]` trống, `[zzz]` là `virtual`\n- **(c)** `[yyy]` là `virtual`, `[zzz]` trống\n- **(d)** `[yyy]` là `virtual`, `[zzz]` là `virtual`',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class A {
public:
    [yyy] void f1() { cout << "Good morning.\\n"; f2(); }
    [zzz] void f2() { cout << "Good afternoon.\\n"; }
    virtual ~A() = default;
};

class B : public A {
public:
    void f1() { cout << "Good evening.\\n"; A::f1(); }
    void f2() { cout << "Good night.\\n"; }
};

int main() {
    A* p = new B();
    p->f1();
    delete p;
    return 0;
}`,
          },
          thinkingSteps: [
            'Điểm mấu chốt 1: Lời gọi `p->f1()` dùng kiểu tĩnh `A*` và kiểu động `B`. Nếu `[yyy]` trống → gọi tĩnh `A::f1()`; nếu `[yyy]` là `virtual` → gọi động `B::f1()`.',
            'Điểm mấu chốt 2: Bên trong `B::f1()`, câu lệnh `A::f1();` dùng toán tử phân giải phạm vi `A::` nên LUÔN gọi tĩnh thân hàm `A::f1()` (tránh đệ quy vô hạn).',
            'Điểm mấu chốt 3 (bẫy sâu nhất!): Bên trong thân `A::f1()`, lời gọi `f2();` thực chất là `this->f2();`, mà `this` đang trỏ tới đối tượng thực `B`! Do đó nếu `[zzz]` là `virtual`, kể cả khi `[yyy]` trống, `this->f2()` vẫn kích hoạt Dynamic Binding và gọi `B::f2()` ("Good night.")!',
          ],
          solutionSteps: [
            {
              type: 'table',
              title: 'Kết quả chính xác cho cả 4 tổ hợp (đã biên dịch & đối chiếu 100% bằng g++)',
              headers: ['Trường hợp', '`[yyy]` / `[zzz]`', 'Luồng gọi thực tế', 'Kết quả in ra màn hình'],
              rows: [
                [
                  '**(a)**',
                  'trống / trống',
                  '`p->f1()` (tĩnh) → `A::f1()` → `A::f2()` (tĩnh)',
                  '`Good morning.`\n`Good afternoon.`',
                ],
                [
                  '**(b)** *(Bẫy kinh điển!)*',
                  'trống / `virtual`',
                  '`p->f1()` (tĩnh) → `A::f1()` → `this->f2()` (động → `B::f2()`)',
                  '`Good morning.`\n`Good night.`',
                ],
                [
                  '**(c)**',
                  '`virtual` / trống',
                  '`p->f1()` (động) → `B::f1()` → `A::f1()` (tĩnh) → `A::f2()` (tĩnh)',
                  '`Good evening.`\n`Good morning.`\n`Good afternoon.`',
                ],
                [
                  '**(d)**',
                  '`virtual` / `virtual`',
                  '`p->f1()` (động) → `B::f1()` → `A::f1()` (tĩnh) → `this->f2()` (động → `B::f2()`)',
                  '`Good evening.`\n`Good morning.`\n`Good night.`',
                ],
              ],
            },
            {
              type: 'callout',
              variant: 'tip',
              title: 'So sánh với biến thể ở Slide 10 (07_Polymorphism.pdf)',
              content:
                'Trong slide tiếng Anh `07_Polymorphism.pdf` (Slide 10), `B::f1()` viết `f2();` thay vì `A::f1();`. Khi đó ở trường hợp **(c)** và **(d)**, `B::f1()` in `Good evening.` rồi gọi trực tiếp `B::f2()` (vì đang ở phạm vi lớp `B`) nên **cả (c) lẫn (d) đều chỉ in 2 dòng**: `Good evening.` và `Good night.`! Khi đi thi cần đọc kỹ xem `B::f1()` gọi `A::f1()` hay gọi `f2()`.',
            },
          ],
          pitfalls: [
            'Sai trường hợp **(b)**: nhiều sinh viên thấy `A::f1()` không có `virtual` nên tưởng mọi lời gọi bên trong `A::f1()` đều là liên kết tĩnh — thực tế `f2()` được gọi qua `this->f2()`, hoàn toàn kích hoạt Dynamic Binding!',
            'Sai trường hợp **(c)**: thấy `p->f1()` gọi `B::f1()` nên tưởng vào `A::f1()` rồi `f2()` vẫn gọi `B::f2()` — nhưng `[zzz]` không có `virtual` nên bên trong `A::f1()`, kiểu tĩnh của `this` là `A*` → gọi tĩnh `A::f2()`.',
          ],
        },
        {
          id: 'csc10003-c5-t1-ex3',
          title: 'Kiểm chứng lỗi lệch chữ ký const (Name Hiding) & sửa chuẩn bằng override',
          difficulty: 'basic',
          problem:
            'Một sinh viên cài đặt lớp `Account` và `SavingAccount` như dưới đây với mong muốn `acc->fee()` in ra `0` cho tài khoản tiết kiệm, nhưng chương trình lại in `5000`. Hãy chỉ ra lỗi sai, giải thích cơ chế, và viết lại bản sửa chuẩn C++17.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class Account {
public:
    virtual int fee() const { return 5000; }
    virtual ~Account() = default;
};

class SavingAccount : public Account {
public:
    // LOI: thieu tu khoa const -> khong override, ma tao ham moi!
    int fee() { return 0; }
};

int main() {
    Account* acc = new SavingAccount();
    cout << "Fee = " << acc->fee() << "\\n"; // In 5000 thay vi 0!
    delete acc;
    return 0;
}`,
          },
          thinkingSteps: [
            'So sánh từng ký tự chữ ký hàm: ở `Account` là `int fee() const`, còn ở `SavingAccount` là `int fee()` (thiếu `const`).',
            'Trong C++, `const` ở cuối hàm thành viên là một phần của chữ ký hàm (thay đổi kiểu con trỏ ẩn `this` từ `T*` sang `const T*`).',
            'Vì khác chữ ký, `SavingAccount::fee()` KHÔNG ghi đè slot `Account::fee() const` trong `vtable` mà chỉ che khuất (Name Hiding). Khi gọi `acc->fee()` qua `Account*`, trình biên dịch gọi đúng bản `Account::fee() const` trả về `5000`.',
            'Cách sửa: thêm `const override` ở `SavingAccount::fee()` để vừa khớp chữ ký vừa buộc trình biên dịch kiểm chứng.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Bản sửa chuẩn C++17 (dùng const override)',
              language: 'cpp',
              code: `#include <iostream>
using namespace std;

class Account {
public:
    virtual int fee() const { return 5000; }
    virtual ~Account() = default;
};

class SavingAccount : public Account {
public:
    int fee() const override { return 0; }
};

int main() {
    Account* acc = new SavingAccount();
    cout << "Fee = " << acc->fee() << "\\n";
    delete acc;
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả sau khi sửa (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Fee = 0`,
            },
          ],
          pitfalls: [
            'Viết code trên giấy mà không gắn `override` khiến bạn rất dễ bỏ sót lỗi thiếu `const` hoặc lệch tham số (`double` vs `int`).',
            'Nhầm lẫn giữa `const` ở kiểu trả về (`const int fee()`) với `const` ở cuối chữ ký hàm (`int fee() const`).',
          ],
        },
      ],
      quickChecklist: [
        'Nêu trôi chảy 3 điều kiện kích hoạt Đa hình động: `virtual` ở lớp cơ sở, ghi đè khớp chữ ký (`const`, tham số) kèm `override`, và gọi qua `Base*` hoặc `Base&`.',
        'Giải thích rành mạch vai trò của `vptr` (1 con trỏ ẩn/đối tượng) và `vtable` (1 bảng tĩnh/lớp) trong liên kết động.',
        'Luôn khai báo `virtual ~Base()` cho mọi lớp cơ sở đa hình và giải thích được vì sao không tồn tại virtual constructor.',
        'Nhận diện ngay Object Slicing (`Base b = d;`, `vector<Base>`) và lỗi lệch chữ ký `const` gây Name Hiding khi trace code.',
        'Biết dùng `dynamic_cast<Derived*>(basePtr)` kèm kiểm tra `!= nullptr` khi cần downcast an toàn.',
      ],
      flashcards: [
        {
          id: 'csc10003-c5-t1-fc1',
          question: '3 điều kiện bắt buộc để Đa hình động (Dynamic Binding) hoạt động trong C++ là gì?',
          answer:
            '(1) Phương thức lớp cơ sở khai báo `virtual`; (2) Lớp dẫn xuất ghi đè khớp chính xác chữ ký (tên, tham số, `const` — nên gắn `override`); (3) Gọi hàm thông qua con trỏ (`Base*`) hoặc tham chiếu (`Base&`) lớp cơ sở.',
          tag: 'Polymorphism',
        },
        {
          id: 'csc10003-c5-t1-fc2',
          question: 'Mối quan hệ giữa `vptr` và `vtable` trong cơ chế liên kết động là gì?',
          answer:
            'Mỗi lớp có hàm `virtual` có duy nhất 1 bảng `vtable` chứa địa chỉ các hàm ảo; mỗi đối tượng sinh từ lớp đó chứa 1 con trỏ ẩn `vptr` trỏ tới `vtable` của lớp thực tế tạo ra nó để tra hàm lúc chạy.',
          tag: 'vtable / vptr',
        },
        {
          id: 'csc10003-c5-t1-fc3',
          question: 'Điều gì xảy ra khi `delete basePtr;` (trỏ tới `Derived`) nếu `~Base()` KHÔNG phải `virtual`?',
          answer:
            'Rơi vào **Undefined Behavior** theo chuẩn C++. Thực tế thường chỉ gọi tĩnh `~Base()` và bỏ qua `~Derived()`, gây **rò rỉ bộ nhớ (Memory Leak)** cho mọi tài nguyên động mà `Derived` quản lý.',
          tag: 'Virtual Destructor',
        },
        {
          id: 'csc10003-c5-t1-fc4',
          question: 'Object Slicing (cắt đối tượng) xảy ra khi nào và khắc phục ra sao?',
          answer:
            'Xảy ra khi gán/truyền đối tượng `Derived` theo **giá trị** vào biến/tham số kiểu `Base` (VD `Base b = d;`, `vector<Base>`). Phần thuộc tính riêng và `vptr` của `Derived` bị cắt bỏ. Khắc phục: dùng con trỏ/tham chiếu (`Base*`, `Base&`, `unique_ptr<Base>`).',
          tag: 'Object Slicing',
        },
        {
          id: 'csc10003-c5-t1-fc5',
          question: 'Sự khác nhau giữa Upcasting và `dynamic_cast` Downcasting là gì?',
          answer:
            'Upcasting (`Derived*` → `Base*`) luôn an toàn và ngầm định. Downcasting (`Base*` → `Derived*`) phải kiểm tra kiểu lúc chạy bằng `dynamic_cast<Derived*>(p)` (đòi hỏi `Base` có ít nhất 1 hàm `virtual`); trả về `nullptr` nếu ép sai kiểu con trỏ.',
          tag: 'Casting',
        },
      ],
    },

    // =========================================================================
    // TOPIC 2: Hàm thuần ảo, Lớp Trừu tượng & Giao diện (Interface)
    // =========================================================================
    {
      id: 'CSC10003-c5-t2',
      title: 'Hàm thuần ảo (Pure Virtual Function), Lớp Trừu tượng (Abstract Class) & Giao diện (Interface)',
      summary:
        'Phân biệt sắc nét Virtual Function vs Pure Virtual Function (= 0) (trọng tâm Câu 1b CQ2022), Abstract Class vs Pure Interface trong C++, quy tắc hộp đen (OOP-09), lý do không thể tạo đối tượng trực tiếp từ lớp trừu tượng và kỹ thuật thiết kế giao diện IStack / IShape / IPayable / IComparable.',
      keywords: [
        'pure virtual function',
        'hàm thuần ảo',
        'abstract class',
        'lớp trừu tượng',
        'interface',
        'giao diện',
        'pure interface',
        'quy tắc hộp đen',
        'istack',
        'ipayable',
        'ishape',
        'icomparable',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Trọng tâm sát đề thi thật (Câu 1b & Câu 2a CQ2022)',
          content:
            'Câu hỏi **"Phân biệt hàm ảo (`virtual function`) và hàm thuần ảo (`pure virtual function`), cho ví dụ minh họa và giải thích vì sao hàm ảo quan trọng cho kế thừa OOP"** cùng bài cài đặt giao diện **`IStack` / `IShape` / `IPayable`** là mảng lý thuyết – thực hành cực kỳ hay ra trong đề thi cuối kỳ CSC10003.',
        },
        {
          type: 'bullets',
          title: '1. Khái niệm Interface theo Quy tắc Hộp đen & Hàm thuần ảo (OOP-09 Slides 4–13, 07_Polymorphism Slides 13–15)',
          items: [
            '**Giao diện (Interface) theo Quy tắc Hộp đen (`OOP-09` Slides 4–5):** Đối tượng giấu dữ liệu ở phần `private` và chỉ giao tiếp với thế giới bên ngoài qua tập các phương thức `public`. Phần khai báo `public` đó chính là **"phần vỏ" (Interface)**: `Lớp = Interface + Khai báo private + Cài đặt`.',
            '**Hàm thuần ảo (Pure Virtual Function):** Là hàm ảo chỉ có khai báo chữ ký, gắn thêm **`= 0`** ở cuối và **không cần cài đặt mặc định** ở lớp cơ sở: `virtual <kiểu_trả_về> <tên_hàm>(<tham_số>) [const] = 0;`. Hàm thuần ảo đóng vai trò "bản hợp đồng" ép buộc mọi lớp con cụ thể phải tự cung cấp phần cài đặt.',
            '**Lớp Trừu tượng (Abstract Class):** Bất kỳ lớp nào chứa **ít nhất một hàm thuần ảo** đều trở thành Abstract Class. **KHÔNG thể khởi tạo trực tiếp đối tượng** từ Abstract Class (`Shape s;` hay `new Shape();` đều báo lỗi biên dịch) vì bảng `vtable` của nó có ô trống chưa cài đặt; ta chỉ có thể khai báo **con trỏ (`Shape*`)**, **tham chiếu (`Shape&`)** hoặc `std::unique_ptr<Shape>` tới nó.',
            '**Quy tắc bắt buộc ở lớp dẫn xuất (`07_Polymorphism` Slide 15):** Nếu lớp dẫn xuất **chưa ghi đè đầy đủ tất cả** các hàm thuần ảo thừa kế từ lớp cha, thì bản thân lớp dẫn xuất đó cũng tiếp tục là **Abstract Class** và vẫn chưa thể tạo đối tượng.',
          ],
        },
        {
          type: 'table',
          title: '2. Phân biệt sắc nét Virtual Function vs Pure Virtual Function (= 0)',
          headers: ['Tiêu chí', 'Hàm ảo (Virtual Function)', 'Hàm thuần ảo (Pure Virtual Function)'],
          rows: [
            ['Cú pháp khai báo', '`virtual void talk() const { ... }`', '`virtual void talk() const = 0;`'],
            ['Cài đặt ở lớp cơ sở', '**Có sẵn** thân hàm mặc định ở lớp cơ sở', '**Không có** cài đặt mặc định (chỉ có chữ ký giao diện)*'],
            ['Trạng thái lớp cơ sở', 'Vẫn là lớp cụ thể (Concrete Class) — **khởi tạo được đối tượng**', 'Lớp trở thành **Abstract Class** — **KHÔNG thể khởi tạo trực tiếp đối tượng**'],
            ['Nghĩa vụ lớp dẫn xuất', 'Tùy chọn: có thể override hoặc dùng lại bản mặc định của lớp cha', '**Bắt buộc** override đầy đủ mọi hàm thuần ảo nếu muốn tạo đối tượng từ lớp con'],
            ['Mục đích thiết kế', 'Cung cấp hành vi chung hợp lý nhưng vẫn cho phép lớp con tùy biến', 'Định nghĩa **hợp đồng/giao diện bắt buộc** khi lớp cha quá trừu tượng không thể cài chung (VD `Shape::area()`, `IStack::push()`)'],
          ],
          content:
            '*Lưu ý nâng cao C++: Về mặt ngữ pháp chuẩn C++, hàm thuần ảo vẫn có thể được định nghĩa thân hàm ở ngoài class (thường dùng cho `virtual ~Base() = 0;` vì destructor lớp cha luôn bị gọi khi hủy lớp con), nhưng lớp vẫn giữ nguyên tính trừu tượng không khởi tạo trực tiếp được.*',
        },
        {
          type: 'table',
          title: '3. Phân biệt Abstract Class vs Pure Interface trong C++ (Trả lời trọn Quiz 07_Polymorphism Slide 16)',
          headers: ['Đặc điểm', 'Abstract Class (Lớp trừu tượng)', 'Pure Interface (Giao diện thuần trong C++)'],
          rows: [
            ['Hàm thuần ảo (`= 0`)?', '**Có** (ít nhất 1 hàm thuần ảo)', '**Có** (100% phương thức nghiệp vụ đều là `public` thuần ảo)'],
            ['Hàm thường / hàm ảo có cài đặt?', '**Có thể có** (chia sẻ logic chung cho các lớp con)', '**Không** (chỉ trừ `virtual ~IFoo() = default;`)'],
            ['Thuộc tính dữ liệu (data members)?', '**Có thể có** (VD `name`, `address` trong `Employee`)', '**Không có** thuộc tính trạng thái'],
            ['Có thể kế thừa / đa kế thừa?', 'Kế thừa theo quan hệ ***is-a*** (thường đơn kế thừa)', 'Thực thi theo quan hệ ***can-do***; hỗ trợ **đa kế thừa nhiều Interface** không lo Diamond Problem dữ liệu'],
            ['Có thể tạo đối tượng trực tiếp?', '**Không**', '**Không**'],
            ['Quy ước đặt tên & UML', 'Tên danh từ in nghiêng + `<<abstract>>` (`Employee`, `Shape`)', 'Tiền tố `I` + `<<interface>>` (`IStack`, `IPayable`, `IComparable`)'],
          ],
        },
        {
          type: 'diagram',
          title: 'Phối hợp Pure Interface (IPayable) và Abstract Class (Employee) trong hệ thống Payroll (10_Bai tap thiet ke, BT 1)',
          mermaid: `classDiagram
    class IPayable {
        <<interface>>
        +getPaymentAmount()* double
        +getSummary()* string
    }
    class Invoice {
        -string code
        -vector~Goods~ items
        +addGoods(Goods g) void
        +getPaymentAmount() double
        +getSummary() string
    }
    class Employee {
        <<abstract>>
        #string name
        #string address
        +Employee(string name, string addr)
        +getPaymentAmount()* double
        +getSummary() string
    }
    class SalariedEmployee {
        -double weeklySalary
        +getPaymentAmount() double
    }
    class HourlyEmployee {
        -double hours
        -double hourSalary
        +getPaymentAmount() double
    }
    class CommissionEmployee {
        -double commissionRate
        -double grossSales
        +getPaymentAmount() double
    }
    IPayable <|.. Invoice
    IPayable <|.. Employee
    Employee <|-- SalariedEmployee
    Employee <|-- HourlyEmployee
    Employee <|-- CommissionEmployee`,
          content:
            '`Invoice` (hóa đơn mua hàng) và `Employee` (nhân viên) không chung quan hệ *is-a* nhưng cùng có năng lực chi trả `getPaymentAmount()` → gom qua Pure Interface `IPayable`. Riêng 3 loại nhân viên dùng chung `name`, `address` → gom qua Abstract Class `Employee`.',
        },
        {
          type: 'code',
          title: 'Cài đặt Pure Interface (IComparable) & hàm tổng quát không phụ thuộc lớp cụ thể (OOP-09 Slide 14 & BT 9.3)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>

// Pure Interface trong C++: chi gom ham thuan ao va virtual destructor
class IComparableSpeed {
public:
    virtual ~IComparableSpeed() = default;
    virtual std::string getName() const = 0;
    virtual double getSpeedKmh() const = 0;
};

class Cheetah : public IComparableSpeed {
public:
    std::string getName() const override { return "Cheetah"; }
    double getSpeedKmh() const override { return 100.0; }
};

class Horse : public IComparableSpeed {
public:
    std::string getName() const override { return "Horse"; }
    double getSpeedKmh() const override { return 60.0; }
};

// Ham tong quat chi phu thuoc Interface -> them loai dong vat moi KHONG can sua ham nay!
void compareSpeed(const IComparableSpeed& a, const IComparableSpeed& b) {
    if (a.getSpeedKmh() > b.getSpeedKmh()) {
        std::cout << a.getName() << " is faster than " << b.getName() << "\\n";
    } else if (a.getSpeedKmh() < b.getSpeedKmh()) {
        std::cout << b.getName() << " is faster than " << a.getName() << "\\n";
    } else {
        std::cout << a.getName() << " and " << b.getName() << " have the same speed\\n";
    }
}

int main() {
    Cheetah c;
    Horse h;
    compareSpeed(c, h);
    return 0;
}`,
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Tại sao phải viết `= 0` thay vì cài một thân hàm rỗng `{}`?',
            content:
              '[Gợi ý tư duy] Nếu bạn viết `virtual double area() const { return 0; }` mà quên cài `area()` ở lớp con `Triangle`, chương trình **vẫn biên dịch êm ru** nhưng cho kết quả sai `0` lúc chạy! Ngược lại, viết `= 0` biến trình biên dịch thành **"người gác cổng nghiêm khắc"**: thiếu cài đặt ở bất kỳ lớp con nào là báo lỗi biên dịch ngay lập tức, không cho phép tạo đối tượng dang dở.',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Chọn Abstract Class hay Pure Interface? Hỏi câu "is-a" hay "can-do"!',
            content:
              '[Gợi ý tư duy] Nếu các lớp có chung **bản chất và dữ liệu/hành vi nền** (như `SalariedEmployee`, `HourlyEmployee` đều là `Employee` có `name`, `address`) → dùng **Abstract Class**. Nếu các lớp **khác hẳn bản chất** nhưng chia sẻ **một năng lực/hợp đồng** (như `Invoice` và `Employee` đều có thể thanh toán `IPayable`, hay `Bat` vừa là `IMammal` vừa `IFlyable` trong BT 9.4 `OOP-09`) → tách thành **Pure Interface** nhỏ gọn để đa kế thừa an toàn không đụng Diamond Problem.',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Bốn lý do khiến Hàm ảo / Thuần ảo là "xương sống" của kế thừa OOP (trả lời trọn Câu 1b CQ2022)',
            items: [
              '**1. Tách biệt Giao diện (*What*) khỏi Cài đặt (*How*):** Mã khách hàng chỉ làm việc với `IStack*` hoặc `IPayable*`, không phụ thuộc chi tiết bên trong là mảng, danh sách liên kết hay công thức cụ thể.',
              '**2. Triệt tiêu chuỗi `if/else` phân nhánh theo loại (`OOP-09` Slide 14):** Thay vì viết `if (type == 0) ... else if (type == 1) ...`, chỉ cần một dòng `p->talk();` duy nhất.',
              '**3. Xử lý đồng nhất tập hợp dị thể:** Lưu chung nhiều loại đối tượng con vào một `std::vector<Base*>` / `std::vector<std::unique_ptr<Base>>` và duyệt bằng một vòng lặp thống nhất.',
              '**4. Đạt nguyên lý Đóng/Mở (OCP):** Khi thêm loại mới (ví dụ thêm `Circle` vào BT 9.2 hoặc thêm `Horse` vào BT 9.3), hàm xử lý tổng quát **không cần sửa bất kỳ dòng code nào**!',
            ],
          },
        ],
        patterns: [
          {
            signal:
              'Đề hỏi lý thuyết: "Phân biệt virtual function và pure virtual function; giải thích vai trò trong kế thừa OOP".',
            method:
              'Trình bày 3 ý gọn sắc: (1) Bảng/gạch đầu dòng so sánh cú pháp, cài đặt mặc định, khả năng tạo object, nghĩa vụ override; (2) Ví dụ ngắn `Shape` (`virtual describe()` vs `pure virtual area() = 0`); (3) 3 vai trò cốt lõi (đa hình động, xóa `if/else`, dễ mở rộng OCP).',
            note: 'Trúng trực tiếp Câu 1b đề thi CK CQ2022.',
          },
          {
            signal:
              'Đề cho hai nhóm thực thể khác bản chất (VD `Invoice` và `Employee`) nhưng cần đưa vào chung một danh sách chi trả/hiển thị.',
            method:
              'Khai báo Pure Interface (`IPayable`) chỉ chứa hàm thuần ảo chung (`getPaymentAmount() = 0`) + `virtual ~IPayable() = default;`, rồi cho cả `Invoice` và lớp trừu tượng `Employee` kế thừa công khai.',
            note: 'Bám sát Bài tập 1 (`10_Bai tap thiet ke.pdf`).',
          },
          {
            signal:
              'Đề cho một cấu trúc dữ liệu trừu tượng (`IStack`, `IQueue`) và yêu cầu cài đặt cụ thể bên dưới (`StackByLinkedList`, `StackByArray`).',
            method:
              'Đặt toàn bộ các thao tác đề cho thành `virtual ... = 0;` trong `IStack`, **luôn thêm `virtual ~IStack() = default;`** (dù đề không nhắc trực tiếp!), rồi để lớp con cài đủ 100% các hàm kèm `override`.',
            note: 'Quên `virtual ~IStack()` hoặc quên cài 1 hàm thuần ảo là lỗi mất điểm nặng nhất ở dạng bài này.',
          },
          {
            signal:
              'Đề cho bảng động vật có nhiều đặc tính giao nhau (bơi, bay, bò, đẻ trứng, đẻ con — `OOP-09` BT 9.4).',
            method:
              'Không nhồi vào một cây kế thừa đơn duy nhất (sẽ gãy với Cá voi, Dơi, Cá sấu!). Tách thành các Pure Interface đơn trách nhiệm (`ISwimmable`, `IFlyable`, `ICrawlable`, `IOviparous`, `IViviparous`) và cho từng loài đa kế thừa đúng các interface nó sở hữu.',
            note: 'Minh họa trực tiếp nguyên lý Interface Segregation Principle (ISP).',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c5-t2-ex1',
          title: 'Phân biệt Virtual vs Pure Virtual & Quy tắc lớp con chưa cài đủ hàm thuần ảo',
          difficulty: 'basic',
          problem:
            'Cho hệ thống phân cấp `Shape` → `Polygon` → `Rectangle` dưới đây. Hãy giải thích: (1) Sự khác nhau giữa `label()` và `area()` / `perimeter()`; (2) Tại sao cả `Shape` lẫn `Polygon` đều KHÔNG khởi tạo được đối tượng trực tiếp; (3) Viết chương trình C++17 chạy kiểm chứng.',
          problemCode: {
            language: 'cpp',
            code: `class Shape {
public:
    virtual ~Shape() = default;
    virtual std::string label() const { return "Generic Shape"; } // Virtual function
    virtual double area() const = 0;                               // Pure virtual
    virtual double perimeter() const = 0;                          // Pure virtual
};

class Polygon : public Shape {
protected:
    int sides;
public:
    explicit Polygon(int s) : sides(s) {}
    std::string label() const override { return "Polygon"; }
    // Chua override area() va perimeter() -> Polygon van la Abstract Class!
};`,
          },
          thinkingSteps: [
            '`label()` là **virtual function** bình thường: đã có cài đặt mặc định `"Generic Shape"`, lớp con có thể override hoặc bỏ qua.',
            '`area()` và `perimeter()` là **pure virtual functions (`= 0`)**: không có cài đặt mặc định, biến `Shape` thành **Abstract Class**.',
            '`Polygon` kế thừa `Shape`, có override `label()`, nhưng **vẫn còn 2 hàm thuần ảo chưa cài đặt** (`area()` và `perimeter()`), nên theo quy tắc C++ (`07_Polymorphism` Slide 15), `Polygon` **vẫn là Abstract Class** và không thể tạo trực tiếp `Polygon p(4);`.',
            'Chỉ khi lớp `Rectangle : public Polygon` cài đặt đủ cả `area()` và `perimeter()` thì `Rectangle` mới trở thành Concrete Class và khởi tạo được đối tượng.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Hoàn thiện lớp cụ thể Rectangle và chạy kiểm chứng đa hình (C++17)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>

class Shape {
public:
    virtual ~Shape() = default;
    virtual std::string label() const { return "Generic Shape"; }
    virtual double area() const = 0;
    virtual double perimeter() const = 0;
};

class Polygon : public Shape {
protected:
    int sides;
public:
    explicit Polygon(int s) : sides(s) {}
    std::string label() const override { return "Polygon(" + std::to_string(sides) + " sides)"; }
};

class Rectangle : public Polygon {
    double w, h;
public:
    Rectangle(double width, double height) : Polygon(4), w(width), h(height) {}
    double area() const override { return w * h; }
    double perimeter() const override { return 2.0 * (w + h); }
};

int main() {
    // Shape s;        // LOI bien dich: Abstract Class
    // Polygon p(4);   // LOI bien dich: chua cai du ham thuan ao
    std::unique_ptr<Shape> r = std::make_unique<Rectangle>(3.0, 5.0);
    std::cout << r->label() << " | area=" << r->area()
              << " | perimeter=" << r->perimeter() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Polygon(4 sides) | area=15 | perimeter=16`,
            },
          ],
          pitfalls: [
            'Lầm tưởng lớp con `Polygon` đã có thuộc tính `sides` và constructor thì không còn là lớp trừu tượng nữa — chỉ cần còn sót dù **1 hàm thuần ảo chưa được override**, lớp đó vẫn là Abstract Class.',
            'Lệch `const` ở lớp con (viết `double area() override` thiếu `const`) khiến hàm thuần ảo `area() const = 0` vẫn chưa được cài đặt!',
          ],
        },
        {
          id: 'csc10003-c5-t2-ex2',
          title: 'Thiết kế & Cài đặt Hệ thống Payroll (10_Bai tap thiet ke, Bài tập 1): IPayable + Employee',
          difficulty: 'medium',
          problem:
            'Công ty A cần tính tổng chi trả hàng tháng (`getPaymentAmount()`) cho cả **Hóa đơn (`Invoice`)** chứa danh sách hàng hóa (`Goods`: tên, số lượng, đơn giá) lẫn **3 loại Nhân viên (`Employee`: tên, địa chỉ)**: `SalariedEmployee` (lương tuần cố định `weeklySalary`), `HourlyEmployee` (`h * hourSalary`), `CommissionEmployee` (`commissionRate * grossSales`). Hãy cài đặt bằng C++17 sử dụng kết hợp Pure Interface `IPayable` và Abstract Class `Employee`, tính tổng tiền chi trả từ một danh sách duy nhất.',
          thinkingSteps: [
            '`Invoice` và `Employee` không có quan hệ kế thừa tự nhiên với nhau, nhưng đều cần trả về số tiền phải trả `getPaymentAmount()` → tạo Pure Interface `IPayable`.',
            'Cả 3 loại nhân viên đều có chung `name`, `address` và có thể chia sẻ cách in thông tin cơ bản → tạo Abstract Class `Employee : public IPayable`, giữ `getPaymentAmount() const = 0`.',
            '3 lớp cụ thể `SalariedEmployee`, `HourlyEmployee`, `CommissionEmployee` kế thừa `Employee` và override `getPaymentAmount() const override`.',
            'Trong `main()`, gom tất cả vào `std::vector<std::unique_ptr<IPayable>>` để duyệt và cộng tổng đồng nhất bằng đa hình động.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 hoàn chỉnh cho hệ thống Payroll',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>

class IPayable {
public:
    virtual ~IPayable() = default;
    virtual double getPaymentAmount() const = 0;
    virtual std::string getSummary() const = 0;
};

struct Goods {
    std::string productName;
    int quantity;
    double unitPrice;
};

class Invoice : public IPayable {
    std::string code;
    std::vector<Goods> goodsList;
public:
    explicit Invoice(std::string c) : code(std::move(c)) {}
    void addGoods(const Goods& g) { goodsList.push_back(g); }

    double getPaymentAmount() const override {
        double sum = 0.0;
        for (const auto& g : goodsList) {
            sum += g.quantity * g.unitPrice;
        }
        return sum;
    }

    std::string getSummary() const override {
        return "Invoice[" + code + "]";
    }
};

class Employee : public IPayable {
protected:
    std::string name;
    std::string address;
public:
    Employee(std::string n, std::string addr)
        : name(std::move(n)), address(std::move(addr)) {}

    std::string getSummary() const override {
        return "Employee(" + name + ", " + address + ")";
    }
};

class SalariedEmployee : public Employee {
    double weeklySalary;
public:
    SalariedEmployee(std::string n, std::string addr, double salary)
        : Employee(std::move(n), std::move(addr)), weeklySalary(salary) {}
    double getPaymentAmount() const override { return weeklySalary; }
};

class HourlyEmployee : public Employee {
    double hours;
    double hourSalary;
public:
    HourlyEmployee(std::string n, std::string addr, double h, double rate)
        : Employee(std::move(n), std::move(addr)), hours(h), hourSalary(rate) {}
    double getPaymentAmount() const override { return hours * hourSalary; }
};

class CommissionEmployee : public Employee {
    double commissionRate;
    double grossSales;
public:
    CommissionEmployee(std::string n, std::string addr, double rate, double sales)
        : Employee(std::move(n), std::move(addr)), commissionRate(rate), grossSales(sales) {}
    double getPaymentAmount() const override { return commissionRate * grossSales; }
};

int main() {
    std::vector<std::unique_ptr<IPayable>> payables;

    auto inv = std::make_unique<Invoice>("INV-01");
    inv->addGoods({"Laptop", 2, 1000.0});
    inv->addGoods({"Mouse", 5, 20.0});
    payables.push_back(std::move(inv));

    payables.push_back(std::make_unique<SalariedEmployee>("An", "Q5", 800.0));
    payables.push_back(std::make_unique<HourlyEmployee>("Binh", "Q1", 40.0, 15.0));
    payables.push_back(std::make_unique<CommissionEmployee>("Chi", "Q3", 0.1, 12000.0));

    double total = 0.0;
    for (const auto& item : payables) {
        double amount = item->getPaymentAmount();
        std::cout << item->getSummary() << " -> " << amount << "\\n";
        total += amount;
    }
    std::cout << "Total Payroll = " << total << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Invoice[INV-01] -> 2100
Employee(An, Q5) -> 800
Employee(Binh, Q1) -> 600
Employee(Chi, Q3) -> 1200
Total Payroll = 4700`,
            },
          ],
          pitfalls: [
            'Cho `Invoice` kế thừa `Employee` (sai bản chất *is-a*, ép hóa đơn mang thuộc tính `name`/`address` vô nghĩa) thay vì trích ra Pure Interface `IPayable`.',
            'Quên khai báo `virtual ~IPayable() = default;` ở giao diện gốc.',
          ],
        },
        {
          id: 'csc10003-c5-t2-ex3',
          title: 'Thiết kế Pure Interface IStack & hoán đổi cài đặt qua Đa hình (liên hệ CQ2022 Câu 2)',
          difficulty: 'medium',
          problem:
            'Khai báo Pure Interface `IStack` quản lý ngăn xếp số nguyên gồm 4 hàm thuần ảo `push(int)`, `pop()`, `size() const`, `clear()`. Cài đặt lớp cụ thể `StackByArray` (không dùng `std::stack`) có quản lý bộ nhớ động an toàn và viết hàm `drainAndPrint(IStack&)` làm việc hoàn toàn qua giao diện `IStack`.',
          thinkingSteps: [
            'Khai báo `IStack` gồm 4 hàm thuần ảo và bắt buộc có `virtual ~IStack() = default;`.',
            'Lớp `StackByArray` dùng mảng động `int* data` kèm `capacity`, `count` → phải cài đủ Destructor (và xóa copy/gán hoặc cài Rule of Three để không rò rỉ hay double-free).',
            'Khi `push` đầy mảng, tự cấp phát gấp đôi dung lượng theo hướng an toàn (tạo mảng mới, copy, xóa mảng cũ).',
            'Hàm `drainAndPrint(IStack& st)` chỉ gọi `st.size()` và `st.pop()` — sau này đổi sang `StackByLinkedList` vẫn dùng y nguyên hàm này không cần sửa!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 cho IStack & StackByArray',
              language: 'cpp',
              code: `#include <iostream>
#include <stdexcept>

class IStack {
public:
    virtual ~IStack() = default;
    virtual void push(int x) = 0;
    virtual int pop() = 0;
    virtual int size() const = 0;
    virtual void clear() = 0;
};

class StackByArray : public IStack {
    int* data;
    int capacity;
    int count;

    void grow() {
        int newCap = (capacity == 0) ? 4 : capacity * 2;
        int* newData = new int[newCap];
        for (int i = 0; i < count; ++i) newData[i] = data[i];
        delete[] data;
        data = newData;
        capacity = newCap;
    }

public:
    explicit StackByArray(int initCap = 4)
        : data(new int[initCap]), capacity(initCap), count(0) {}

    StackByArray(const StackByArray&) = delete;
    StackByArray& operator=(const StackByArray&) = delete;

    ~StackByArray() override { delete[] data; }

    void push(int x) override {
        if (count == capacity) grow();
        data[count++] = x;
    }

    int pop() override {
        if (count == 0) throw std::underflow_error("Stack is empty");
        return data[--count];
    }

    int size() const override { return count; }
    void clear() override { count = 0; }
};

void drainAndPrint(IStack& st) {
    std::cout << "Size before drain = " << st.size() << " | Popped:";
    while (st.size() > 0) {
        std::cout << " " << st.pop();
    }
    std::cout << "\\n";
}

int main() {
    IStack* st = new StackByArray(2);
    st->push(10);
    st->push(20);
    st->push(30); // Kich hoat grow()
    drainAndPrint(*st);
    delete st;    // Goi dung ~StackByArray() nho virtual ~IStack()
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Size before drain = 3 | Popped: 30 20 10`,
            },
          ],
          pitfalls: [
            'Quên `virtual ~IStack() = default;`: khi gọi `delete st;` trên con trỏ `IStack*`, destructor `~StackByArray()` sẽ không chạy và mảng `data` bị rò rỉ.',
            'Không ngăn chặn shallow copy (hoặc không cài Rule of Three) khi lớp sở hữu con trỏ thô `int* data`.',
          ],
        },
      ],
      quickChecklist: [
        'Phân biệt trôi chảy `Virtual Function` vs `Pure Virtual Function (= 0)` trên 5 tiêu chí và nêu được 4 vai trò cốt lõi trong kế thừa OOP.',
        'Trả lời đúng toàn bộ 5 câu Quiz về Abstract Class (`07_Polymorphism` Slide 16) và phân biệt rõ Abstract Class vs Pure Interface.',
        'Giải thích được vì sao không thể khởi tạo trực tiếp đối tượng từ Abstract Class và hệ quả khi lớp con bỏ sót 1 hàm thuần ảo.',
        'Biết chọn Pure Interface cho quan hệ *can-do* (`IPayable`, `IStack`, `IComparable`) và Abstract Class cho quan hệ *is-a* có dữ liệu chung (`Employee`, `Shape`).',
        'Luôn thêm `virtual ~InterfaceName() = default;` vào mọi Pure Interface trong C++.',
      ],
      flashcards: [
        {
          id: 'csc10003-c5-t2-fc1',
          question: 'Khác biệt cốt lõi nhất giữa Virtual Function và Pure Virtual Function (`= 0`) là gì?',
          answer:
            'Virtual Function có sẵn thân cài đặt mặc định (lớp vẫn tạo được object, lớp con tùy chọn override). Pure Virtual Function (`= 0`) không có cài đặt mặc định, biến lớp thành **Abstract Class** (không tạo trực tiếp được object) và **bắt buộc** lớp con cụ thể phải override.',
          tag: 'Virtual vs Pure Virtual',
        },
        {
          id: 'csc10003-c5-t2-fc2',
          question: 'Một lớp dẫn xuất kế thừa từ Abstract Class nhưng chỉ cài đặt 2 trên 3 hàm thuần ảo thì sao?',
          answer:
            'Hàm thuần ảo chưa được ghi đè vẫn giữ nguyên trạng thái thuần ảo, do đó **lớp dẫn xuất đó cũng trở thành Abstract Class** và không thể khởi tạo trực tiếp đối tượng.',
          tag: 'Abstract Class',
        },
        {
          id: 'csc10003-c5-t2-fc3',
          question: 'Trong C++ (không có từ khóa `interface`), làm thế nào xây dựng một Pure Interface chuẩn?',
          answer:
            'Khai báo một `class` không có thuộc tính dữ liệu, chỉ chứa các phương thức nghiệp vụ `public` thuần ảo (`virtual ... = 0;`) kèm `virtual ~IName() = default;`.',
          tag: 'Interface',
        },
        {
          id: 'csc10003-c5-t2-fc4',
          question: 'Abstract Class có thể chứa thuộc tính dữ liệu (data members) và hàm thành viên thường (non-virtual) không?',
          answer:
            '**Có!** Abstract Class có thể chứa đầy đủ thuộc tính dữ liệu, constructor (để lớp con gọi qua initializer list), hàm thành viên thường và hàm ảo thường — miễn là có ít nhất 1 hàm thuần ảo.',
          tag: 'Abstract Class',
        },
        {
          id: 'csc10003-c5-t2-fc5',
          question: 'Tại sao đa kế thừa nhiều Pure Interface trong C++ lại an toàn hơn đa kế thừa nhiều lớp có dữ liệu?',
          answer:
            'Vì Pure Interface không chứa thuộc tính trạng thái nên không gây ra trùng lặp dữ liệu (Diamond Problem dữ liệu); mỗi lớp con có thể sở hữu đồng thời nhiều năng lực độc lập (`ISwimmable`, `IFlyable`...).',
          tag: 'ISP / Interface',
        },
      ],
    },

    // =========================================================================
    // TOPIC 3: Xử lý Ngoại lệ (try-throw-catch), Stack Unwinding & RAII
    // =========================================================================
    {
      id: 'CSC10003-c5-t3',
      title: 'Xử lý Ngoại lệ (try-throw-catch), Stack Unwinding & Nguyên lý RAII',
      summary:
        'Hệ thống toàn diện 09_Exception Handling.pdf: 4 cách xử lý lỗi truyền thống vs try/throw/catch, 4 quy tắc khớp catch, thứ tự bắt lớp con trước lớp cha, Stack Unwinding, bẫy rò rỉ bộ nhớ khi throw giữa hàm & trong operator=, và nguyên lý RAII (File wrapper & std::unique_ptr).',
      keywords: [
        'exception handling',
        'try',
        'throw',
        'catch',
        'stack unwinding',
        'raii',
        'resource acquisition is initialization',
        'std::exception',
        'std::runtime_error',
        'rethrow',
        'exception safety',
        'unique_ptr',
        'noexcept',
      ],
      coreTheory: [
        {
          type: 'table',
          title: '1. So sánh 4 cách xử lý lỗi truyền thống với Exception Handling (09_Exception Handling, Slides 3–8)',
          headers: ['Cách xử lý lỗi', 'Cơ chế', 'Hạn chế cốt lõi'],
          rows: [
            ['[1] Dừng ngay lập tức (`exit`/`abort`)', 'Kết thúc toàn bộ tiến trình khi gặp lỗi', 'Không cho phép khôi phục lỗi hay dọn dẹp tài nguyên lịch sự'],
            ['[2] Trả về giá trị đặc biệt (`-1`, `nullptr`)', 'Quy ước một giá trị ngoài miền kết quả làm mã lỗi', 'Nhiều hàm dùng hết miền giá trị; phải `if` kiểm tra mọi lần gọi; **Constructor không có kiểu trả về**!'],
            ['[3] Đổi cờ lỗi toàn cục (`errno`)', 'Hàm trả giá trị bình thường nhưng gán biến toàn cục sang trạng thái lỗi', 'Người gọi dễ quên kiểm tra; **không an toàn cho lập trình song song / đa luồng**'],
            ['[4] Gọi hàm callback xử lý lỗi', 'Kích hoạt một hàm cố định khi có sự cố', 'Khó cắt ngang đúng vị trí lỗi để hoàn nguyên trạng thái ở tầng gọi trên'],
            ['**`try - throw - catch` (C++)**', 'Ném đối tượng ngoại lệ từ nơi phát hiện lỗi và bắt tại nơi có đủ ngữ cảnh xử lý', '**Tách biệt hoàn toàn** mã xử lý lỗi khỏi luồng nghiệp vụ chính; dùng được trong Constructor & toán tử; buộc lỗi không bị bỏ qua âm thầm'],
          ],
        },
        {
          type: 'bullets',
          title: '2. Cơ chế try-throw-catch & 4 Quy tắc khớp catch (09_Exception Handling, Slides 9–18)',
          items: [
            '**Cấu trúc bắt buộc:** Sau mỗi khối `try { ... }` phải có **ít nhất 1 khối `catch`**. Khối `catch` chỉ chạy khi có lệnh `throw <giá_trị>;` phát sinh bên trong `try` (hoặc hàm được gọi từ `try`).',
            '**4 Quy tắc khớp `catch (H)` với đối tượng được ném `throw E();` (Slide 14):** (1) `H` **cùng kiểu chính xác** với `E` *(không tự ép kiểu ngầm như `int` → `double`!)*; (2) `H` là **lớp cơ sở công khai** của `E`; (3) `H` và `E` đều là **con trỏ** thỏa (1) hoặc (2); (4) `H` là **tham chiếu** thỏa (1) hoặc (2).',
            '**Thứ tự `catch` (BẮT BUỘC):** Phải xếp `catch` **lớp con (cụ thể)** TRƯỚC `catch` **lớp cha (tổng quát)**, vì C++ kiểm tra lần lượt từ trên xuống và dừng ở nhánh khớp đầu tiên! Nhánh **`catch(...)`** bắt mọi ngoại lệ còn lại nên **luôn đặt cuối cùng** (Slide 15).',
            '**Chuẩn C++ hiện đại:** Nên kế thừa ngoại lệ riêng từ `std::runtime_error` / `std::logic_error` (`<stdexcept>`), **ném theo giá trị** (`throw MyError("msg");`) và **bắt theo tham chiếu hằng** (`catch (const std::exception& e)`) để giữ đa hình cho `e.what()` (tránh Object Slicing). Lưu ý: khi ném chuỗi hằng `"divide by zero"`, trong C++11+ kiểu là `const char*` nên phải bắt bằng `catch (const char* s)`.',
            '**Ném tiếp ngoại lệ (Rethrow — Slide 16):** Trong khối `catch`, dùng `throw;` (không toán hạng) để đẩy nguyên đối tượng ngoại lệ gốc (giữ nguyên kiểu động) lên tầng cao hơn; còn `throw NewError();` ném một ngoại lệ mới. *(Cảnh báo: `throw;` ngoài khối `catch` sẽ gọi `std::terminate()` dừng chương trình!)*',
            '**Đặc tả hàm không ném ngoại lệ (Slide 18 cập nhật C++17):** Cú pháp cũ `int foo(int x) throw(char, int);` đã bị loại bỏ từ C++17; hiện nay chuẩn C++11/17 dùng từ khóa **`noexcept`** (thay cho `throw()` cũ) để cam kết hàm không ném ngoại lệ.',
          ],
        },
        {
          type: 'bullets',
          title: '3. Stack Unwinding & 2 Bẫy Rò rỉ Bộ nhớ khi có Ngoại lệ (09_Exception Handling, Slides 17, 19–22)',
          items: [
            '**Stack Unwinding (Tháo gỡ ngăn xếp — Slide 17):** Khi `throw` không tìm thấy `catch` khớp ở hàm hiện tại, C++ tự động **thoát ngược từng stack frame** trên ngăn xếp gọi hàm cho tới khi gặp `catch` khớp (nếu lên tới `main()` vẫn không khớp → gọi `std::terminate()`). Trong quá trình tháo gỡ, C++ **tự động gọi Destructor của mọi đối tượng cục bộ (automatic objects) đã khởi tạo xong** theo thứ tự ngược LIFO.',
            '**Bẫy 1 — Rò rỉ con trỏ thô khi `throw` giữa hàm (Slide 20):** Nếu cấp phát `int* arrTest = new int[size];` rồi câu lệnh phía dưới ném ngoại lệ trước khi tới `delete[] arrTest;`, Stack Unwinding chỉ hủy biến con trỏ `arrTest` chứ **KHÔNG giải phóng mảng Heap** → rò rỉ bộ nhớ chắc chắn!',
            '**Bẫy 2 — Phá hỏng đối tượng trong `operator=` khi `new[]` ném `std::bad_alloc` (Slides 21–22):** Nếu viết `delete[] s;` TRƯỚC rồi mới chạy `s = new char[strlen(src.s) + 1];`, khi hệ thống hết RAM khiến `new[]` ném ngoại lệ, con trỏ `s` sẽ trỏ vào vùng nhớ đã giải phóng (**Dangling Pointer**, đối tượng bị hỏng trạng thái!). **Cách sửa (Strong Exception Safety):** Cấp phát & chép vào biến tạm **`char* tmpS`** thành công hoàn toàn **TRƯỚC**, rồi mới `delete[] s; s = tmpS;`.',
          ],
        },
        {
          type: 'diagram',
          title: 'So sánh đường đi khi xảy ra throw: Con trỏ thô (rò rỉ) vs Đối tượng RAII (tự dọn dẹp an toàn)',
          mermaid: `flowchart TD
    A["Khoi tao tai nguyen (Heap / File)"] --> B{"Co lenh throw giua ham?"}
    B -- "Khong" --> C["Chay den cuoi ham: goi delete[] / fclose()"]
    B -- "Co (Raw Pointer)" --> D["Stack Unwinding nhay qua delete[] -> RO RI TAI NGUYEN!"]
    B -- "Co (RAII: unique_ptr / File wrapper)" --> E["Stack Unwinding tu dong goi ~RAII() -> Giai phong 100% an toan"]`,
        },
        {
          type: 'bullets',
          title: '4. Nguyên lý RAII — Resource Acquisition Is Initialization (09_Exception Handling, Slides 24–29)',
          items: [
            '**Định nghĩa (Bjarne Stroustrup):** **RAII** là kỹ thuật gắn chặt vòng đời của một tài nguyên (bộ nhớ động, file handle `std::FILE*`, khóa luồng `std::mutex`, kết nối mạng) vào vòng đời của một **đối tượng cục bộ trên Stack**.',
            '**Quy tắc vàng 2 đầu:** (1) **Chiếm hữu tài nguyên trong Constructor** (nếu thất bại thì ném ngoại lệ ngay, không để tồn tại đối tượng nửa vời); (2) **Giải phóng tài nguyên trong Destructor** (cam kết không ném ngoại lệ).',
            '**Vì sao RAII giải quyết triệt để Exception Safety?** Dù hàm kết thúc bình thường, `return` sớm ở bất kỳ nhánh `if` nào (Slide 27), hay bị cắt ngang bởi `throw` và Stack Unwinding, C++ **luôn bảo đảm gọi Destructor** của đối tượng RAII cục bộ khi rời khỏi scope!',
            '**Các lớp RAII chuẩn có sẵn trong C++17:** `std::unique_ptr<T>` (quản lý con trỏ động sở hữu duy nhất), `std::shared_ptr<T>`, `std::vector<T>`, `std::string`, `std::ifstream`/`std::ofstream`, `std::lock_guard<std::mutex>`.',
          ],
        },
        {
          type: 'code',
          title: 'Minh họa RAII: Lớp bọc tài nguyên SafeFile (09_Exception Handling Slides 28–29) & std::unique_ptr',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>

// Mo phong lop boc RAII (tuong tu class file boc FILE* o Slide 28-29)
class SafeResource {
    std::string resourceName;
    bool open;
public:
    explicit SafeResource(std::string name, bool failToOpen = false)
        : resourceName(std::move(name)), open(false) {
        if (failToOpen) {
            throw std::runtime_error("Cannot open " + resourceName);
        }
        open = true;
        std::cout << "[Acquire] Opened " << resourceName << "\\n";
    }

    // Cam sao chep nong de tranh giai phong 2 lan (Double Close)
    SafeResource(const SafeResource&) = delete;
    SafeResource& operator=(const SafeResource&) = delete;

    ~SafeResource() noexcept {
        if (open) {
            std::cout << "[Release] Closed " << resourceName << " automatically\\n";
            open = false;
        }
    }

    void write(const std::string& msg) const {
        std::cout << "[Write:" << resourceName << "] " << msg << "\\n";
    }
};

void processTask(bool triggerError) {
    SafeResource log("app.log");
    auto buffer = std::make_unique<int[]>(100); // RAII cho mang dong Heap
    buffer[0] = 42;
    log.write("Start processing, buf[0]=" + std::to_string(buffer[0]));

    if (triggerError) {
        throw std::runtime_error("Processing failed midway!");
    }
    log.write("Finished normally");
} // Ra khoi scope: ~unique_ptr va ~SafeResource tu dong chay theo thu tu nguoc!

int main() {
    try {
        processTask(true);
    } catch (const std::exception& e) {
        std::cout << "[Caught] " << e.what() << "\\n";
    }
    return 0;
}`,
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Câu thần chú 4 nhịp của Exception Handling C++',
            content:
              '[Gợi ý tư duy] Luôn khắc cốt ghi tâm 4 quy tắc: **(1) Throw by value** (ném giá trị tạm `throw MyError(...)`); **(2) Catch by `const&`** (`catch (const std::exception& e)` tránh slicing & copy); **(3) Child before Parent** (bắt lớp con trước lớp cha, `catch(...)` cuối cùng); **(4) Acquire in Ctor, Release in Dtor** (dùng RAII để Stack Unwinding tự dọn rác!).',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Giải mã câu hỏi khó Slide 23: Tại sao `std::stack::pop()` trả về `void`?',
            content:
              '[Gợi ý tư duy] Nếu `T pop()` vừa xóa phần tử trên đỉnh stack vừa trả về bản sao kiểu `T`, mà trong lúc tạo bản sao trả về thì Copy Constructor của `T` lại ném ngoại lệ (hết RAM), phần tử đó đã bị xóa vĩnh viễn khỏi stack và không ai nhận được! Vì vậy STL tách làm hai thao tác exception-safe: `top()` (chỉ đọc) và `void pop()` (chỉ xóa). Với đề thi yêu cầu `int pop()` (như `IStack`), kiểu `int` không bao giờ ném ngoại lệ khi copy nên trả `int` và ném ngoại lệ khi stack rỗng hoàn toàn an toàn.',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Không bao giờ để Destructor ném ngoại lệ ra ngoài!',
            content:
              '[Gợi ý tư duy] Hãy tưởng tượng một ngoại lệ A đang kích hoạt Stack Unwinding, gọi Destructor của biến cục bộ `x`, và chính `~X()` lại `throw` thêm ngoại lệ B. Tại một thời điểm C++ không thể xử lý đồng thời 2 ngoại lệ đang hoạt động → chương trình lập tức gọi **`std::terminate()`** và sập hẳn!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Cơ chế khi Constructor ném ngoại lệ (Slide 23 — 09_Exception Handling)',
            items: [
              'Nếu Constructor của lớp `X` ném ngoại lệ giữa chừng, đối tượng `X` được xem là **chưa bao giờ được tạo xong**, nên **Destructor `~X()` sẽ KHÔNG được gọi**!',
              'Tuy nhiên, C++ **vẫn tự động gọi Destructor** cho tất cả các phần lớp cha (`Base`) và các thuộc tính thành viên đã khởi tạo hoàn tất trước thời điểm `throw`.',
              'Hệ quả thực chiến: nếu lớp sở hữu 2 tài nguyên động bằng con trỏ thô `p1 = new ...; p2 = new ...;` mà `p2` lỗi thì `p1` sẽ bị rò rỉ (vì `~X()` không chạy!). Thay `p1`, `p2` bằng `std::unique_ptr` sẽ triệt tiêu 100% rủi ro này.',
            ],
          },
        ],
        patterns: [
          {
            signal:
              'Đề yêu cầu xử lý lỗi cho thao tác `pop()` stack rỗng, chia cho 0, rút tiền vượt số dư hoặc dung lượng đĩa đầy.',
            method:
              'Tạo lớp ngoại lệ riêng kế thừa `std::runtime_error` (hoặc dùng `std::invalid_argument` / `std::out_of_range`), `throw` ngay tại điều kiện sai, và viết `try { ... } catch (const MyException& e)` trong `main()`.',
            note: 'Trúng trực tiếp Câu 2d đề thi CK CQ2022 (`IStack::pop()`).',
          },
          {
            signal:
              'Đề cho đoạn code có nhiều khối `catch` kế thừa nhau (VD `BaseEx` và `DerivedEx`) hoặc có `throw;` bên trong `catch`.',
            method:
              'Kiểm tra thứ tự `catch` từ trên xuống theo 4 quy tắc khớp (nhớ: không tự ép kiểu nguyên thủy `int` → `double`!). Nếu thấy `throw;` không toán hạng, đối tượng gốc tiếp tục bay lên tầng `try/catch` bao ngoài và kích hoạt Stack Unwinding.',
            note: 'Nếu `catch (const BaseEx&)` đứng trước `catch (const DerivedEx&)`, nhánh cha sẽ nuốt trọn ngoại lệ con!',
          },
          {
            signal:
              'Đề cho hàm `operator=` viết `delete[] s; s = new char[...];` hoặc hàm có `new int[n]` rồi `throw` ở giữa, hỏi vấn đề và cách sửa.',
            method:
              'Chỉ rõ: (1) Nếu `new` ném `std::bad_alloc` sau `delete[] s`, đối tượng hỏng (`s` thành dangling pointer) → sửa bằng cấp phát & copy vào con trỏ tạm `tmpS` trước khi `delete[] s`; (2) Với hàm có `new[]` ở giữa → bọc bằng RAII (`std::unique_ptr<int[]>` hoặc `std::vector<int>`).',
            note: 'Bám sát Slides 20–22 & 24–29 (`09_Exception Handling.pdf`).',
          },
          {
            signal:
              'Đề Câu 2 lý thuyết hỏi: "Áp dụng RAII trong thiết kế Câu 1 của bạn như thế nào?"',
            method:
              'Nêu khái niệm RAII (chiếm tài nguyên ở ctor, giải phóng ở dtor, tận dụng Stack Unwinding) và chỉ ngay tên lớp quản lý trong Câu 1 dùng `std::unique_ptr<Base>` / `std::vector` (hoặc destructor giải phóng con trỏ) giúp an toàn ngay cả khi `addItem()` ném ngoại lệ.',
            note: 'Cực kỳ dễ ăn trọn 1.0–2.0đ ở Câu 2 đề chuẩn 2026–2027.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c5-t3-ex1',
          title: 'Truy vết Stack Unwinding, thứ tự catch lớp con–cha & Rethrow (throw;)',
          difficulty: 'medium',
          problem:
            'Cho chương trình C++17 sử dụng lớp RAII `Tracer` và phân cấp ngoại lệ `AppError` → `ValidationError`. Hãy dự đoán chính xác từng dòng output in ra màn hình và giải thích vì sao `e.what()` ở `main()` vẫn giữ được thông điệp gốc của `ValidationError`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
#include <stdexcept>
#include <string>

class AppError : public std::runtime_error {
public:
    using std::runtime_error::runtime_error;
};

class ValidationError : public AppError {
public:
    using AppError::AppError;
};

struct Tracer {
    std::string label;
    explicit Tracer(std::string l) : label(std::move(l)) {
        std::cout << "+ Enter " << label << "\\n";
    }
    ~Tracer() {
        std::cout << "- Exit " << label << "\\n";
    }
};

void validate(int age) {
    Tracer t("validate");
    if (age < 0) {
        throw ValidationError("Age cannot be negative");
    }
    std::cout << "Valid age: " << age << "\\n";
}

void registerUser(int age) {
    Tracer t("registerUser");
    try {
        validate(age);
    } catch (const AppError& e) {
        std::cout << "[Log in registerUser] " << e.what() << "\\n";
        throw; // Rethrow giu nguyen kieu dong ValidationError!
    }
}

int main() {
    try {
        registerUser(-5);
    } catch (const ValidationError& e) {
        std::cout << "[Main ValidationError] " << e.what() << "\\n";
    } catch (const AppError& e) {
        std::cout << "[Main AppError] " << e.what() << "\\n";
    }
    return 0;
}`,
          },
          thinkingSteps: [
            'Vào `registerUser(-5)` → khởi tạo `Tracer("registerUser")` → in `+ Enter registerUser`.',
            'Gọi `validate(-5)` → khởi tạo `Tracer("validate")` → in `+ Enter validate`.',
            '`age < 0` đúng → `throw ValidationError(...)`. Không có `catch` trong `validate` → Stack Unwinding hủy `Tracer("validate")` trước (in `- Exit validate`), bỏ qua dòng `Valid age`.',
            'Khối `catch (const AppError& e)` trong `registerUser` khớp theo quy tắc 2 & 4 (tham chiếu lớp cha của `ValidationError`) → in `[Log in registerUser] Age cannot be negative`.',
            'Lệnh `throw;` ném tiếp nguyên đối tượng `ValidationError` gốc ra ngoài `registerUser` → Stack Unwinding hủy `Tracer("registerUser")` (in `- Exit registerUser`).',
            'Ở `main()`, nhánh `catch (const ValidationError& e)` đặt TRƯỚC `AppError` nên khớp chính xác → in `[Main ValidationError] Age cannot be negative`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả thực thi chính xác (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `+ Enter registerUser
+ Enter validate
- Exit validate
[Log in registerUser] Age cannot be negative
- Exit registerUser
[Main ValidationError] Age cannot be negative`,
            },
            {
              type: 'text',
              title: 'Vì sao dùng `throw;` thay vì `throw e;`?',
              content:
                'Nếu viết `throw e;` (với `e` là `const AppError&`), C++ sẽ tạo bản sao mới có kiểu tĩnh **`AppError`** (xảy ra **Object Slicing** làm mất kiểu `ValidationError`!), khiến `main()` rơi vào nhánh `[Main AppError]` thay vì `[Main ValidationError]`. Lệnh `throw;` không toán hạng bảo toàn 100% đối tượng ngoại lệ gốc.',
            },
          ],
          pitfalls: [
            'Viết sai thứ tự hủy: quên rằng `- Exit validate` xảy ra **TRƯỚC** khi vào thân `catch` của `registerUser`, còn `- Exit registerUser` xảy ra **SAU** khi thực hiện `throw;` để thoát khỏi `registerUser`.',
            'Đặt `catch (const AppError&)` phía trên `catch (const ValidationError&)` trong `main()` khiến nhánh lớp con không bao giờ được chạy tới (compiler sẽ bật warning!).',
          ],
        },
        {
          id: 'csc10003-c5-t3-ex2',
          title: 'Exception-Safe operator= & Chống rò rỉ bộ nhớ khi throw (09_Exception Handling Slides 20–22)',
          difficulty: 'medium',
          problem:
            'Xét đoạn cài đặt `MyStr::operator=` lỗi kinh điển từ Slide 21 (`09_Exception Handling.pdf`) bên dưới. Hãy giải thích rủi ro nếu `new[]` ném ngoại lệ `std::bad_alloc`, sau đó viết bản sửa đạt **Strong Exception Safety** (Slide 22) kèm hàm kiểm chứng chạy được bằng `g++`.',
          problemCode: {
            language: 'cpp',
            code: `MyStr& MyStr::operator=(const MyStr& src) {
    if (this == &src) return *this;
    delete[] s;
    if (src.s) {
        s = new char[std::strlen(src.s) + 1]; // Gia su throw std::bad_alloc tai day!
        std::strcpy(s, src.s);
    } else {
        s = nullptr;
    }
    return *this;
}`,
          },
          thinkingSteps: [
            'Ở bản lỗi, ta đã xóa mất vùng nhớ cũ `s` trước khi chắc chắn cấp phát thành công vùng nhớ mới. Nếu `new char[...]` ném `std::bad_alloc`, hàm thoát ngay: dữ liệu cũ của `*this` đã mất vĩnh viễn và `s` trỏ vào vùng nhớ đã giải phóng (**Dangling Pointer**); khi destructor `~MyStr()` chạy sau đó sẽ gọi `delete[] s;` lần nữa → **Double Free / Crash**!',
            'Giải pháp Strong Exception Safety (Slide 22): kiểm tra tự gán `if (this == &src) return *this;`, cấp phát & sao chép toàn bộ sang biến con trỏ tạm `char* tmpS` **TRƯỚC**. Chỉ khi mọi thao tác có thể ném ngoại lệ đã thành công 100%, ta mới thực hiện 2 thao tác không bao giờ ném ngoại lệ: `delete[] s; s = tmpS;`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt chuẩn Exception-Safe MyStr (Rule of Three + Strong Exception Safety)',
              language: 'cpp',
              code: `#include <cstring>
#include <iostream>
#include <stdexcept>

class MyStr {
    char* s;
public:
    explicit MyStr(const char* init = nullptr) : s(nullptr) {
        if (init) {
            s = new char[std::strlen(init) + 1];
            std::strcpy(s, init);
        }
    }

    MyStr(const MyStr& src) : s(nullptr) {
        if (src.s) {
            s = new char[std::strlen(src.s) + 1];
            std::strcpy(s, src.s);
        }
    }

    // Strong Exception-Safe operator= (09_Exception Handling, Slide 22)
    MyStr& operator=(const MyStr& src) {
        if (this == &src) return *this;

        // Buoc 1: Cap phat & sao chep vao vung tam TRUOC
        char* tmpS = nullptr;
        if (src.s) {
            tmpS = new char[std::strlen(src.s) + 1]; // Neu throw tai day, this->s van nguyen ven!
            std::strcpy(tmpS, src.s);
        }

        // Buoc 2: Chi xoa du lieu cu va doi con tro sau khi buoc 1 thanh cong 100%
        delete[] s;
        s = tmpS;
        return *this;
    }

    ~MyStr() noexcept { delete[] s; }

    const char* c_str() const { return s ? s : "(null)"; }
};

int main() {
    MyStr a("HCMUS");
    MyStr b("OOP");
    a = b;
    a = a; // Tu gan an toan
    std::cout << "a=" << a.c_str() << ", b=" << b.c_str() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `a=OOP, b=OOP`,
            },
          ],
          pitfalls: [
            'Quên kiểm tra `if (this == &src) return *this;` (tự gán sẽ vẫn tốn cấp phát không cần thiết hoặc hỏng dữ liệu nếu viết theo kiểu cũ).',
            'Quên khởi tạo `s(nullptr)` trước khi `new` trong Constructor: nếu `src.s == nullptr` mà `s` mang giá trị rác, `delete[] s` sẽ crash.',
          ],
        },
        {
          id: 'csc10003-c5-t3-ex3',
          title: 'Ứng dụng tổng hợp: Interface IStack + LinkedList + Exception Handling khi pop() rỗng',
          difficulty: 'hard',
          problem:
            'Mô phỏng sát dạng bài Câu 2 đề CK CQ2022: xây dựng lớp ngoại lệ `EmptyStackException` kế thừa `std::runtime_error`, cài đặt `SafeLinkedStack` (dùng danh sách liên kết đơn, KHÔNG dùng `std::stack`) triển khai `IStack`, ném `EmptyStackException` khi gọi `pop()` trên stack rỗng, và viết `main()` minh họa đầy đủ cả trường hợp bình thường lẫn trường hợp bắt ngoại lệ.',
          thinkingSteps: [
            'Thiết kế `EmptyStackException : public std::runtime_error` để tương thích với cả `catch (const EmptyStackException&)` và `catch (const std::exception&)`.',
            'Trong `SafeLinkedStack`, quản lý các `Node` cấp phát động → cần `clear()` giải phóng toàn bộ node, gọi `clear()` trong `~SafeLinkedStack()`, và cấm shallow copy (`= delete`) hoặc cài deep copy.',
            'Trong `pop()`: kiểm tra `if (!topNode) throw EmptyStackException("Cannot pop from an empty stack");` trước khi truy xuất `topNode->value`, tránh dereference con trỏ `nullptr`!',
            'Trong `main()`: bọc lời gọi trong `try/catch`, test lần lượt push 2 phần tử, pop 2 lần bình thường, rồi cố pop lần thứ 3 để kích hoạt và bắt `EmptyStackException`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 hoàn chỉnh: IStack + SafeLinkedStack + EmptyStackException',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>

class EmptyStackException : public std::runtime_error {
public:
    explicit EmptyStackException(const std::string& msg)
        : std::runtime_error(msg) {}
};

class IStack {
public:
    virtual ~IStack() = default;
    virtual void push(int x) = 0;
    virtual int pop() = 0;
    virtual int size() const = 0;
    virtual void clear() = 0;
};

class SafeLinkedStack : public IStack {
    struct Node {
        int value;
        Node* next;
        Node(int v, Node* n) : value(v), next(n) {}
    };

    Node* topNode;
    int count;

public:
    SafeLinkedStack() : topNode(nullptr), count(0) {}
    SafeLinkedStack(const SafeLinkedStack&) = delete;
    SafeLinkedStack& operator=(const SafeLinkedStack&) = delete;
    ~SafeLinkedStack() override { clear(); }

    void push(int x) override {
        topNode = new Node(x, topNode);
        ++count;
    }

    int pop() override {
        if (!topNode) {
            throw EmptyStackException("Cannot pop from an empty stack!");
        }
        Node* oldTop = topNode;
        int val = oldTop->value;
        topNode = topNode->next;
        delete oldTop;
        --count;
        return val;
    }

    int size() const override { return count; }

    void clear() override {
        while (topNode) {
            Node* tmp = topNode;
            topNode = topNode->next;
            delete tmp;
        }
        count = 0;
    }
};

int main() {
    std::unique_ptr<IStack> st = std::make_unique<SafeLinkedStack>();
    st->push(100);
    st->push(200);

    try {
        std::cout << "Pop 1: " << st->pop() << "\\n";
        std::cout << "Pop 2: " << st->pop() << "\\n";
        int v3 = st->pop(); // Nem EmptyStackException truoc khi in
        std::cout << "Pop 3: " << v3 << "\\n";
    } catch (const EmptyStackException& e) {
        std::cout << "[Handled EmptyStackException] " << e.what() << "\\n";
    } catch (const std::exception& e) {
        std::cout << "[Handled std::exception] " << e.what() << "\\n";
    }
    std::cout << "Remaining size: " << st->size() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Pop 1: 200
Pop 2: 100
[Handled EmptyStackException] Cannot pop from an empty stack!
Remaining size: 0`,
            },
          ],
          pitfalls: [
            'Quên giải phóng `oldTop` (`delete oldTop;`) trong `pop()` hoặc quên viết `clear()` trong `~SafeLinkedStack()` gây rò rỉ bộ nhớ từng Node.',
            'Quên lưu `int val = oldTop->value;` trước khi `delete oldTop;`, dẫn đến đọc bộ nhớ đã giải phóng (Use-After-Free).',
          ],
        },
      ],
      quickChecklist: [
        'Giải thích được ưu thế của `try-throw-catch` so với 4 cách xử lý lỗi truyền thống (đặc biệt với Constructor và lập trình đa luồng).',
        'Thuộc lòng 4 quy tắc khớp `catch` (exact type, public base, pointer, reference) và nguyên tắc xếp lớp con trước lớp cha, `catch(...)` cuối cùng.',
        'Mô tả đúng cơ chế Stack Unwinding và phân biệt `throw;` (rethrow giữ nguyên kiểu động) với `throw e;` (có thể slicing).',
        'Viết đúng `operator=` an toàn ngoại lệ (cấp phát tạm trước khi `delete[]` cũ) và nhận diện bẫy rò rỉ con trỏ thô khi `throw` giữa hàm.',
        'Trình bày được nguyên lý RAII (Acquire in Constructor, Release in Destructor) và ứng dụng bằng lớp bọc tài nguyên hoặc `std::unique_ptr`.',
      ],
      flashcards: [
        {
          id: 'csc10003-c5-t3-fc1',
          question: '4 quy tắc khớp `catch (H)` khi `try` thực hiện `throw E();` trong C++ là gì?',
          answer:
            '(1) `H` cùng kiểu chính xác với `E`; (2) `H` là lớp cơ sở công khai của `E`; (3) `H` và `E` đều là con trỏ thỏa (1) hoặc (2); (4) `H` là tham chiếu thỏa (1) hoặc (2).',
          tag: 'Exception Matching',
        },
        {
          id: 'csc10003-c5-t3-fc2',
          question: 'Stack Unwinding (tháo gỡ ngăn xếp) thực hiện những gì khi một ngoại lệ được ném ra?',
          answer:
            'C++ lần ngược từng khung hàm trên Call Stack cho tới khi gặp `catch` khớp, đồng thời **tự động gọi Destructor của mọi biến cục bộ (automatic objects) đã khởi tạo xong** theo thứ tự ngược LIFO. Nếu không có `catch` nào khớp, chương trình gọi `std::terminate()`.',
          tag: 'Stack Unwinding',
        },
        {
          id: 'csc10003-c5-t3-fc3',
          question: 'Nguyên lý RAII (Resource Acquisition Is Initialization) hoạt động như thế nào?',
          answer:
            'Gắn vòng đời tài nguyên (bộ nhớ Heap, file, mutex...) vào vòng đời đối tượng cục bộ trên Stack: **chiếm tài nguyên trong Constructor** và **giải phóng trong Destructor**. Nhờ Stack Unwinding luôn gọi Destructor khi thoát scope, tài nguyên không bao giờ rò rỉ dù có `throw`.',
          tag: 'RAII',
        },
        {
          id: 'csc10003-c5-t3-fc4',
          question: 'Tại sao trong `operator=` không nên `delete[] s;` trước khi gọi `s = new char[...];`?',
          answer:
            'Vì nếu `new[]` ném `std::bad_alloc` do hết RAM, dữ liệu cũ đã bị xóa mất còn `s` thành Dangling Pointer (dễ Double Free khi hủy). Phải cấp phát và sao chép vào con trỏ tạm `tmpS` thành công **TRƯỚC**, rồi mới `delete[] s; s = tmpS;`.',
          tag: 'Exception Safety',
        },
        {
          id: 'csc10003-c5-t3-fc5',
          question: 'Sự khác nhau giữa `throw;` và `throw e;` bên trong khối `catch (const BaseEx& e)` là gì?',
          answer:
            '`throw;` (không toán hạng) ném tiếp **chính đối tượng ngoại lệ gốc** và giữ nguyên kiểu động của lớp con; còn `throw e;` tạo một bản sao mới có kiểu tĩnh `BaseEx` (gây Object Slicing làm mất thông tin lớp con).',
          tag: 'Rethrow',
        },
      ],
    },
  ],
};
