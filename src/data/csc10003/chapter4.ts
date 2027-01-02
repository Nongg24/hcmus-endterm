import type { Chapter } from '../../types/exam';

export const csc10003Chapter4: Chapter = {
  id: 'CSC10003-c4',
  number: 4,
  title: 'Chương 4: Kế thừa (Inheritance) & Vòng đời Đối tượng trong Kế thừa',
  topics: [
    // =========================================================================
    // TOPIC 1: Kế thừa trong C++: 3 Mức Kế thừa, Quy tắc Truy cập, Name Hiding & Diamond Problem
    // =========================================================================
    {
      id: 'CSC10003-c4-t1',
      title: 'Kế thừa trong C++: 3 Mức Kế thừa, Quy tắc Truy cập, Name Hiding & Diamond Problem',
      summary:
        'Nắm chắc toàn bộ quy tắc kế thừa C++ theo bài giảng OOP-07 & 05_Inheritance (HCMUS): ma trận 3x3 chuyển đổi quyền truy cập (public/protected/private), phân biệt Overloading vs Redefining/Name Hiding vs Overriding, dùng `using Base::f;` mở khóa overload, và giải bài toán hình thoi (Diamond Problem) bằng kế thừa ảo `virtual public`.',
      keywords: [
        'kế thừa',
        'inheritance',
        'public inheritance',
        'protected inheritance',
        'private inheritance',
        'access control',
        'overloading',
        'redefining',
        'name hiding',
        'overriding',
        'using base',
        'multiple inheritance',
        'diamond problem',
        'virtual inheritance',
      ],
      coreTheory: [
        {
          type: 'bullets',
          title: '1. Hai dạng trùng lặp dẫn tới Kế thừa & Cú pháp C++ (`OOP-07` Slides 4–7 & `05_Inheritance` Slides 4–7)',
          items: [
            String.raw`**Dạng chia sẻ (Sharing):** Hai lớp $A, B$ có phần giao chung $A \cap B \neq \emptyset$ → rút phần chung lên lớp cơ sở $O$ rồi cho $A, B$ cùng kế thừa $O$.`,
            String.raw`**Dạng mở rộng (Extension):** Lớp $B$ chứa toàn bộ đặc trưng của $A$ cộng thêm thành phần mới $B = A + \varepsilon$ → cho $B$ kế thừa trực tiếp từ $A$ ` + '(vd: `GVCN : public GiaoVien`, `ExchangeStudent : public Student`).',
            '**Cú pháp C++:** `class Derived : <access-specifier> Base { ... };` với `<access-specifier>` là `public`, `protected`, hoặc `private`. **Cảnh báo mặc định:** nếu bỏ qua từ khóa mức kế thừa, `class B : A` mặc định là **`private`**, còn `struct B : A` mặc định là **`public`**!',
            '**Quy tắc Upcasting (chuyển kiểu lên):** Chuyển đổi ngầm `Derived*` $\\rightarrow$ `Base*` hoặc `Derived&` $\\rightarrow$ `Base&` từ bên ngoài lớp **chỉ hợp lệ với kế thừa `public`** (vì chỉ kế thừa `public` mới biểu diễn quan hệ *is-a* công khai).',
          ],
        },
        {
          type: 'table',
          title: '2. Ma trận 3x3 chuyển đổi Mức truy cập trong Kế thừa (`OOP-07` Slide 12 & `05_Inheritance` Slide 15)',
          headers: [
            'Mức truy cập ở Lớp cơ sở (`Base`)',
            'Kế thừa `public` (`class D : public B`)',
            'Kế thừa `protected` (`class D : protected B`)',
            'Kế thừa `private` (`class D : private B`)',
          ],
          rows: [
            ['`public`', '**`public`** (trong `D`, lớp cháu, và bên ngoài đều truy cập được)', '**`protected`** (trong `D` và lớp cháu truy cập được; bên ngoài CẤM)', '**`private`** (chỉ trong `D` truy cập được; lớp cháu và bên ngoài CẤM)'],
            ['`protected`', '**`protected`** (trong `D` và lớp cháu truy cập được; bên ngoài CẤM)', '**`protected`** (trong `D` và lớp cháu truy cập được; bên ngoài CẤM)', '**`private`** (chỉ trong `D` truy cập được; lớp cháu và bên ngoài CẤM)'],
            ['`private`', '**Inaccessible** (không truy cập trực tiếp trong `D`)', '**Inaccessible** (không truy cập trực tiếp trong `D`)', '**Inaccessible** (không truy cập trực tiếp trong `D`)'],
          ],
          content:
            '**Lưu ý quan trọng:** Thành viên `private` của `Base` vẫn **tồn tại đầy đủ trong vùng nhớ** của đối tượng `Derived` (tính vào `sizeof(Derived)`), chỉ là không được gọi trực tiếp bằng tên bên trong `Derived` mà phải truy xuất gián tiếp qua các hàm `public`/`protected` của `Base`!',
        },
        {
          type: 'table',
          title: '3. Phân biệt sắc nét Overloading vs Redefining (Name Hiding) vs Overriding',
          headers: ['Tiêu chí', 'Overloading (Nạp chồng)', 'Redefining / Name Hiding (Định nghĩa lại & Che tên)', 'Overriding (Ghi đè đa hình)'],
          rows: [
            ['Phạm vi khai báo', 'Trong **cùng một lớp** (hoặc cùng namespace)', 'Giữa **Lớp cha và Lớp con**', 'Giữa **Lớp cha (`virtual`) và Lớp con**'],
            ['Yêu cầu chữ ký hàm', 'Cùng tên, **khác danh sách tham số** (số lượng/kiểu/const)', 'Cùng tên (có thể cùng hoặc khác tham số), hàm cha không `virtual` hoặc chữ ký bị lệch', 'Cùng tên, **trùng khớp 100% tham số & `const`** (kiểu trả về giống hoặc covariant)'],
            ['Cơ chế liên kết', 'Static Binding (Compile-time)', 'Static Binding (Compile-time); **che khuất toàn bộ** các overload cùng tên ở lớp cha!', 'Dynamic Binding (Run-time qua `vptr`/`vtable` khi gọi qua `Base*`/`Base&`)'],
            ['Cách xử lý / Từ khóa chuẩn', 'Không cần từ khóa đặc biệt', 'Dùng **`using Base::func;`** trong `Derived` để lộ lại overload cha, hoặc gọi `Base::func(...)`', 'Gắn **`virtual`** ở cha và **`override`** (C++11) ở con để trình biên dịch kiểm soát'],
          ],
        },
        {
          type: 'bullets',
          title: '4. Đa kế thừa (Multiple Inheritance) & Bài toán Hình thoi (Diamond Problem)',
          items: [
            '**Nguyên nhân Diamond Problem:** Khi `Scanner : public Device`, `Printer : public Device`, và `AllInOne : public Scanner, public Printer`: mỗi đối tượng `AllInOne` chứa **2 bản sao độc lập** của lớp ông nội `Device` (một bản nằm trong `Scanner`, một bản nằm trong `Printer`). Khi gọi `aio.getId()`, trình biên dịch báo lỗi **ambiguous** (`request for member \'getId\' is ambiguous`), đồng thời gây dư thừa bộ nhớ và mất nhất quán trạng thái!',
            '**Giải pháp chuẩn C++ — Kế thừa ảo (`virtual inheritance`):** Đặt từ khóa `virtual` ở **hai nhánh giữa** (nơi kế thừa từ đỉnh chung): `class Scanner : virtual public Device` và `class Printer : virtual public Device`. Khi đó, `AllInOne` chỉ chứa **duy nhất 1 bản sao chia sẻ** của `Device`.',
            '**Quy tắc vàng khi khởi tạo Virtual Base (hay ra bẫy Output Trace!):** Trong kế thừa ảo, **lớp cuối cùng được tạo (*most-derived class*, tức `AllInOne`)** chịu trách nhiệm gọi trực tiếp constructor của lớp cơ sở ảo `Device(...)` trong initializer list của nó! Các lời gọi `: Device(...)` viết trong `Scanner` và `Printer` sẽ bị **bỏ qua hoàn toàn** khi tạo đối tượng `AllInOne`. Nếu `AllInOne` không viết `: Device(...)`, trình biên dịch tự gọi default constructor `Device()`.',
          ],
        },
        {
          type: 'diagram',
          title: 'Cấu trúc Bài toán Hình thoi (Diamond Problem) & Giải pháp Kế thừa ảo',
          mermaid: `classDiagram
    class Device {
        #int id
        +Device(int i)
        +getId() int
    }
    class Scanner {
        +Scanner(int i)
    }
    class Printer {
        +Printer(int i)
    }
    class AllInOne {
        +AllInOne(int i)
    }

    Device <|-- Scanner : virtual public
    Device <|-- Printer : virtual public
    Scanner <|-- AllInOne : public
    Printer <|-- AllInOne : public`,
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Công thức 1 dòng thuộc lòng Ma trận Truy cập 3x3',
            content:
              '[Gợi ý tư duy] Đừng học vẹt 9 ô! Hãy nhớ quy tắc **"Trần nén quyền truy cập (Min-Clamp)"**: mức kế thừa (`public` > `protected` > `private`) đóng vai trò là **mức trần tối đa**. Mọi thành viên không phải `private` của `Base` khi xuống `Derived` sẽ có quyền bằng `min(quyền gốc ở Base, mức kế thừa)`. Còn `private` của `Base` thì **mãi mãi là inaccessible** ở mọi chế độ kế thừa!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Vì sao C++ lại có luật Name Hiding (che khuất tên) "khó chịu" như vậy?',
            content:
              '[Gợi ý tư duy] Khi tra cứu tên hàm `b.test(...)`, trình biên dịch C++ tìm từ **phạm vi hẹp nhất (`class B`) trước**. Chỉ cần thấy **ít nhất một** định nghĩa tên `test` trong `B`, trình biên dịch **dừng tìm kiếm ngay** — không leo lên `A` nữa, rồi mới kiểm tra danh sách tham số (overload resolution)! Vì vậy nếu `B` định nghĩa `test(int)` mà bạn gọi `b.test(1, 2)`, trình biên dịch không nhìn thấy `A::test(int, int)` nên báo lỗi ngay, trừ khi bạn mở cửa bằng `using A::test;`.',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Trình tự khởi tạo bất biến khi có Kế thừa ảo (Diamond Problem)',
            items: [
              '**Bước 1:** Khởi tạo toàn bộ các **lớp cơ sở ảo (`virtual base`)** trước tiên (duyệt sâu từ trái sang phải), bằng đúng lời gọi trong initializer list của *most-derived class* (`AllInOne`).',
              '**Bước 2:** Khởi tạo các **lớp cơ sở không ảo** theo đúng thứ tự khai báo sau dấu `:` (`Scanner` trước, rồi `Printer` — cả hai bỏ qua việc khởi tạo lại `Device`!).',
              '**Bước 3:** Khởi tạo các thuộc tính thành viên của `AllInOne` theo thứ tự khai báo, rồi chạy thân hàm dựng `AllInOne()`.',
              '**Bước 4:** Khi hủy, chạy theo đúng chiều **ngược lại hoàn toàn (LIFO)**: `~AllInOne()` $\\rightarrow$ `~Printer()` $\\rightarrow$ `~Scanner()` $\\rightarrow$ `~Device()`.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề cho `class Derived : protected Base` hoặc `private Base`, rồi trong `main()` gọi `d.pubMember` hoặc ép kiểu `Base* p = &d;`.',
            method: 'Kết luận ngay **LỖI BIÊN DỊCH**: bên ngoài lớp không truy cập được thành viên đã bị hạ xuống `protected`/`private`, và upcasting ra ngoài chỉ hợp lệ với kế thừa `public`.',
            note: 'Bên trong chính `Derived::access()`, cả `pub` lẫn `prot` của `Base` vẫn truy cập được bình thường!',
          },
          {
            signal: 'Lớp `Base` có nhiều bản overload `f()`, `f(int)`, `f(int, int)`; lớp `Derived` chỉ viết lại 1 bản `f(int)` rồi `main()` gọi `d.f()` hoặc `d.f(1, 2)`.',
            method: 'Nhận diện ngay lỗi **Name Hiding** → báo lỗi biên dịch ở lời gọi `d.f()` và `d.f(1, 2)`; sửa bằng `using Base::f;` trong `public:` của `Derived`.',
            note: 'Hoặc gọi tường minh qua toán tử phạm vi `d.Base::f(1, 2);`.',
          },
          {
            signal: 'Đề cho `class B : virtual public A`, `class C : virtual public A`, `class D : public B, public C` và hỏi giá trị thuộc tính `A` khởi tạo bởi `D(7) : Device(7), Scanner(107), Printer(207)`.',
            method: '`Device(7)` chạy **đúng 1 lần đầu tiên** với tham số từ `D` (`id = 7`); tham số `107` và `207` ở `Scanner`/`Printer` bị bỏ qua hoàn toàn.',
            note: 'Nếu `D` không ghi `: Device(7)` mà `Device` không có constructor mặc định `Device()`, chương trình sẽ **lỗi biên dịch**!',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c4-t1-ex1',
          title: 'Kiểm soát Truy cập 3 chế độ Kế thừa — Bài tập Lines A..L (`05_Inheritance.pdf` Slide 16)',
          difficulty: 'basic',
          problem:
            'Cho lớp `Base` có 3 thuộc tính `public: int pub`, `protected: int prot`, `private: int priv`, và 3 lớp dẫn xuất `PublicDerived : public Base`, `ProtectedDerived : protected Base`, `PrivateDerived : private Base`. Trong mỗi lớp con có hàm `access()` gán lần lượt `pub = 1; prot = 2; priv = 3;` (Lines A..I), và trong `main()` thực hiện `p1.pub = 10;` (Line J), `p2.pub = 10;` (Line K), `p3.pub = 10;` (Line L). Hãy xác định chính xác từng dòng hợp lệ và từng dòng lỗi biên dịch.',
          thinkingSteps: [
            'Xét bên trong 3 lớp con (Lines A..I): trong cả 3 chế độ kế thừa, `pub` và `prot` của `Base` đều truy cập được trực tiếp trong thân `Derived` (Lines A, B, D, E, G, H đều **HỢP LỆ**). Ngược lại, `priv` là `private` của `Base` nên **inaccessible** ở cả 3 lớp con → Lines **C, F, I LỖI BIÊN DỊCH**.',
            'Xét bên ngoài lớp trong `main()` (Lines J, K, L): áp dụng công thức Min-Clamp cho `pub` của `Base`:',
            '• `PublicDerived`: `min(public, public) = public` → Line **J (`p1.pub = 10`) HỢP LỆ**.',
            '• `ProtectedDerived`: `min(public, protected) = protected` → bên ngoài lớp cấm truy cập → Line **K (`p2.pub = 10`) LỖI BIÊN DỊCH**.',
            '• `PrivateDerived`: `min(public, private) = private` → bên ngoài lớp cấm truy cập → Line **L (`p3.pub = 10`) LỖI BIÊN DỊCH**.',
          ],
          solutionSteps: [
            {
              type: 'table',
              title: 'Bảng kết quả biên dịch cho toàn bộ 12 dòng A..L',
              headers: ['Dòng lệnh', 'Vị trí & Ngữ cảnh', 'Kết quả', 'Giải thích theo ma trận 3x3'],
              rows: [
                ['Lines A, B (`pub`, `prot`)', 'Trong `PublicDerived::access()`', '**OK**', '`pub` là `public`, `prot` là `protected`'],
                ['Line C (`priv = 3`)', 'Trong `PublicDerived::access()`', '**LỖI**', '`private` của `Base` luôn inaccessible từ lớp con'],
                ['Lines D, E (`pub`, `prot`)', 'Trong `ProtectedDerived::access()`', '**OK**', 'Cả hai đều là `protected` trong `ProtectedDerived`'],
                ['Line F (`priv = 3`)', 'Trong `ProtectedDerived::access()`', '**LỖI**', '`private` của `Base` luôn inaccessible'],
                ['Lines G, H (`pub`, `prot`)', 'Trong `PrivateDerived::access()`', '**OK**', 'Cả hai thành `private` của `PrivateDerived` (trong chính nó vẫn dùng được!)'],
                ['Line I (`priv = 3`)', 'Trong `PrivateDerived::access()`', '**LỖI**', '`private` của `Base` luôn inaccessible'],
                ['Line J (`p1.pub = 10`)', 'Trong `main()` (`PublicDerived`)', '**OK**', '`pub` vẫn giữ mức `public`'],
                ['Line K (`p2.pub = 10`)', 'Trong `main()` (`ProtectedDerived`)', '**LỖI**', '`pub` đã bị hạ xuống `protected` → `main()` bị cấm'],
                ['Line L (`p3.pub = 10`)', 'Trong `main()` (`PrivateDerived`)', '**LỖI**', '`pub` đã bị hạ xuống `private` → `main()` bị cấm'],
              ],
            },
            {
              type: 'code',
              title: 'Mã C++17 kiểm chứng (comment các dòng lỗi biên dịch — chạy sạch bằng g++)',
              language: 'cpp',
              code: `#include <iostream>
using namespace std;

class Base {
public:
    int pub = 0;
protected:
    int prot = 0;
private:
    int priv = 0;
public:
    int getPriv() const { return priv; }
};

class PublicDerived : public Base {
public:
    void access() {
        pub = 1;    // Line A: OK
        prot = 2;   // Line B: OK
        // priv = 3; // Line C: LOI
    }
};

class ProtectedDerived : protected Base {
public:
    void access() {
        pub = 1;    // Line D: OK
        prot = 2;   // Line E: OK
        // priv = 3; // Line F: LOI
    }
    int readPub() const { return pub; }
};

class PrivateDerived : private Base {
public:
    void access() {
        pub = 1;    // Line G: OK
        prot = 2;   // Line H: OK
        // priv = 3; // Line I: LOI
    }
    int readPub() const { return pub; }
};

int main() {
    PublicDerived p1;
    p1.access();
    p1.pub = 10;    // Line J: OK

    ProtectedDerived p2;
    p2.access();
    // p2.pub = 10; // Line K: LOI

    PrivateDerived p3;
    p3.access();
    // p3.pub = 10; // Line L: LOI

    cout << p1.pub << " " << p2.readPub() << " " << p3.readPub() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy kiểm chứng (stdout từ g++)',
              language: 'plaintext',
              code: `10 1 1`,
            },
          ],
          pitfalls: [
            'Nhầm tưởng Lines G, H (`pub = 1; prot = 2;` trong `PrivateDerived::access()`) bị lỗi! Không lỗi: kế thừa `private` biến chúng thành `private` **của `PrivateDerived`**, nên bên trong `PrivateDerived` vẫn truy cập bình thường; chỉ có lớp cháu (`GrandChild : public PrivateDerived`) và bên ngoài mới bị cấm!',
            'Quên rằng nếu muốn lấy `priv` của `Base`, lớp con phải gọi hàm `getPriv()` công khai/bảo vệ của `Base`.',
          ],
        },
        {
          id: 'csc10003-c4-t1-ex2',
          title: 'Bẫy Name Hiding khi kế thừa Overload & Cách mở khóa bằng `using A::test;` (`05_Inheritance.pdf` Slides 21–22)',
          difficulty: 'medium',
          problem:
            'Cho lớp `A` có 3 hàm nạp chồng `test()`, `test(int)` và `test(int, int)`. Lớp `B_Hidden : public A` chỉ định nghĩa lại `void test(int)`. Giải thích vì sao `bh.test(5, 6);` gây lỗi biên dịch, trình bày 2 cách khắc phục và đối chiếu stdout thực tế.',
          thinkingSteps: [
            'Khi biên dịch `bh.test(5, 6)`, bộ tra cứu tên của C++ tìm thấy tên `test` ngay trong phạm vi `class B_Hidden` nên **dừng tra cứu**, không xem xét các overload ở `class A`.',
            'Trong `B_Hidden` chỉ có duy nhất `void test(int)` (nhận 1 tham số), không khớp lời gọi 2 tham số `(5, 6)` → **Lỗi biên dịch** (`no matching function for call to B_Hidden::test(int, int)`).',
            'Cách sửa 1 (tại nơi gọi): chỉ định tường minh phạm vi lớp cha `bh.A::test(5, 6);`.',
            'Cách sửa 2 (triệt để trong thiết kế lớp con `B_Fixed`): thêm dòng `using A::test;` vào phần `public:` của lớp con để đưa toàn bộ tập overload `A::test` vào phạm vi của `B_Fixed`, trong khi bản `B_Fixed::test(int)` vẫn ưu tiên khớp cho lời gọi 1 tham số `int`!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Mã C++17 minh họa Name Hiding và giải pháp `using A::test;` (verified by g++)',
              language: 'cpp',
              code: `#include <iostream>
using namespace std;

class A {
public:
    void test() { cout << "A::test()\\n"; }
    void test(int x) { cout << "A::test(int): " << x << "\\n"; }
    void test(int x, int y) { cout << "A::test(int, int): " << x << ", " << y << "\\n"; }
};

class B_Hidden : public A {
public:
    void test(int x) { cout << "B_Hidden::test(int): " << x << "\\n"; }
};

class B_Fixed : public A {
public:
    using A::test; // Dua toan bo overload A::test vao pham vi B_Fixed
    void test(int x) { cout << "B_Fixed::test(int): " << x << "\\n"; }
};

int main() {
    B_Hidden bh;
    bh.test(5);        // OK -> B_Hidden::test(int)
    // bh.test(5, 6);  // LOI BIEN DICH: A::test(int, int) bi che khuat!
    bh.A::test(5, 6);  // Goi tuong minh qua A::

    B_Fixed bf;
    bf.test();         // OK -> A::test()
    bf.test(5);        // OK -> B_Fixed::test(int)
    bf.test(5, 6);     // OK -> A::test(int, int)
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `B_Hidden::test(int): 5
A::test(int, int): 5, 6
A::test()
B_Fixed::test(int): 5
A::test(int, int): 5, 6`,
            },
          ],
          pitfalls: [
            'Đặt `using A::test;` vào phần `private:` của `B_Fixed`: khi đó `bf.test()` từ `main()` vẫn bị lỗi quyền truy cập! Phải đặt trong `public:`.',
            'Nhầm tưởng Name Hiding chỉ xảy ra với hàm không ảo: thực tế **ngay cả khi `A::test` là `virtual`**, việc định nghĩa 1 hàm trùng tên ở `B` vẫn che khuất tất cả các bản overload khác chữ ký của `A`!',
          ],
        },
        {
          id: 'csc10003-c4-t1-ex3',
          title: 'Giải Bài toán Hình thoi (Diamond Problem) bằng Kế thừa ảo & Truy vết thứ tự Constructor/Destructor',
          difficulty: 'hard',
          problem:
            'Xét mô hình đa kế thừa hình thoi `Device` $\\leftarrow$ `Scanner` & `Printer` $\\leftarrow$ `AllInOne` sử dụng kế thừa ảo `virtual public Device`. Hãy dự đoán chính xác từng dòng output của chương trình sau và giải thích vì sao `id` nhận giá trị `7` chứ không phải `107` hay `207`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class Device {
protected:
    int id;
public:
    Device(int i = 0) : id(i) {
        cout << "Device(" << id << ")\\n";
    }
    int getId() const { return id; }
    virtual ~Device() { cout << "~Device(" << id << ")\\n"; }
};

class Scanner : virtual public Device {
public:
    Scanner(int i) : Device(i) { cout << "Scanner()\\n"; }
    ~Scanner() override { cout << "~Scanner()\\n"; }
};

class Printer : virtual public Device {
public:
    Printer(int i) : Device(i) { cout << "Printer()\\n"; }
    ~Printer() override { cout << "~Printer()\\n"; }
};

class AllInOne : public Scanner, public Printer {
public:
    AllInOne(int i) : Device(i), Scanner(i + 100), Printer(i + 200) {
        cout << "AllInOne()\\n";
    }
    ~AllInOne() override { cout << "~AllInOne()\\n"; }
};

int main() {
    AllInOne aio(7);
    cout << "id = " << aio.getId() << "\\n";
    return 0;
}`,
          },
          thinkingSteps: [
            'Vì `Scanner` và `Printer` cùng kế thừa `virtual public Device`, đối tượng `aio` chỉ có **1 bản sao duy nhất** của `Device` (nên `aio.getId()` hoàn toàn không bị mơ hồ!).',
            'Luật C++ cho virtual base: lớp cuối cùng `AllInOne` gọi trực tiếp `Device(7)` **đầu tiên**. Sau đó `Scanner(107)` và `Printer(207)` chạy theo thứ tự khai báo `: public Scanner, public Printer`, nhưng lời gọi `: Device(i)` bên trong chúng đều bị **bỏ qua**!',
            'Cuối cùng chạy thân `AllInOne()`, in `id = 7`.',
            'Khi `aio` thoát scope của `main()`, hủy theo đúng thứ tự ngược lại (LIFO): `~AllInOne()` → `~Printer()` → `~Scanner()` → `~Device(7)`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất màn hình chính xác (đã kiểm chứng 100% bằng g++)',
              language: 'plaintext',
              code: `Device(7)
Scanner()
Printer()
AllInOne()
id = 7
~AllInOne()
~Printer()
~Scanner()
~Device(7)`,
            },
            {
              type: 'text',
              title: 'Điều gì xảy ra nếu xóa `: Device(i)` ở `AllInOne`?',
              content:
                'Nếu xóa `: Device(i)` khỏi initializer list của `AllInOne`, trình biên dịch **vẫn bỏ qua** `: Device(i)` ở `Scanner` và `Printer`, mà tự gọi default constructor `Device(0)` → khi đó `id` sẽ in ra `0`! Nếu `Device` không có constructor mặc định, chương trình sẽ **lỗi biên dịch** ngay lập tức.',
            },
          ],
          pitfalls: [
            'Đặt `virtual` ở sai chỗ (đặt ở `AllInOne : virtual public Scanner, virtual public Printer` thay vì ở 2 lớp giữa `Scanner` và `Printer`) — đặt sai chỗ sẽ KHÔNG hợp nhất được 2 bản sao `Device`!',
            'Nhầm thứ tự hủy `~Scanner()` trước `~Printer()`: vì `Scanner` tạo trước `Printer`, nên theo LIFO `~Printer()` phải hủy trước `~Scanner()`.',
          ],
        },
      ],
      quickChecklist: [
        'Thuộc quy tắc Min-Clamp cho bảng ma trận truy cập 3x3 (`public`, `protected`, `private` inheritance) và nhớ `private` của `Base` luôn inaccessible.',
        'Nhớ mặc định của C++: `class B : A` là `private`, còn `struct B : A` là `public`.',
        'Phân biệt rõ Overloading, Redefining/Name Hiding và Overriding; nhớ cách dùng `using Base::func;` để không bị che khuất overload.',
        'Biết cách giải Diamond Problem bằng `virtual public Base` ở hai lớp nhánh giữa và nhớ luật *most-derived class* khởi tạo trực tiếp lớp cơ sở ảo.',
      ],
      flashcards: [
        {
          id: 'csc10003-c4-t1-fc1',
          question: 'Khi `class D : protected B`, các thành viên `public`, `protected`, `private` của `B` trở thành gì trong `D`?',
          answer:
            '`public` của `B` thành **`protected`** trong `D`; `protected` của `B` giữ **`protected`**; `private` của `B` là **inaccessible** (không truy cập trực tiếp được).',
          tag: 'Access Control',
        },
        {
          id: 'csc10003-c4-t1-fc2',
          question: 'Thành viên `private` của lớp cha có tồn tại trong bộ nhớ đối tượng lớp con không?',
          answer:
            '**Có!** Nó vẫn chiếm bộ nhớ bên trong đối tượng lớp con (`sizeof(Derived)` bao gồm nó), chỉ là trình biên dịch cấm truy cập trực tiếp bằng tên từ lớp con; phải truy xuất qua hàm `public`/`protected` của lớp cha.',
          tag: 'Access Control',
        },
        {
          id: 'csc10003-c4-t1-fc3',
          question: 'Name Hiding trong C++ là gì và khắc phục thế nào?',
          answer:
            'Khi lớp con định nghĩa một hàm cùng tên với hàm nạp chồng ở lớp cha, nó **che khuất toàn bộ** các phiên bản nạp chồng khác chữ ký ở lớp cha. Khắc phục bằng **`using Base::tenHam;`** trong `public:` của lớp con.',
          tag: 'Name Hiding',
        },
        {
          id: 'csc10003-c4-t1-fc4',
          question: 'Trong Diamond Problem (`A` → `B`, `C` → `D`), từ khóa `virtual` đặt ở đâu để loại bỏ 2 bản sao `A`?',
          answer:
            'Đặt ở **hai nhánh giữa**: `class B : virtual public A` và `class C : virtual public A`.',
          tag: 'Diamond Problem',
        },
        {
          id: 'csc10003-c4-t1-fc5',
          question: 'Với kế thừa ảo (`B, C : virtual public A`, `D : public B, public C`), lớp nào chịu trách nhiệm gọi constructor của `A` khi tạo đối tượng `D`?',
          answer:
            'Lớp cuối cùng (*most-derived class*) là **`D`** gọi trực tiếp `: A(...)` đầu tiên; mọi lời gọi `: A(...)` trong initializer list của `B` và `C` đều bị bỏ qua.',
          tag: 'Virtual Inheritance',
        },
      ],
    },

    // =========================================================================
    // TOPIC 2: Vòng đời Đối tượng trong Kế thừa: Constructor, Destructor, Copy Ctor & operator=
    // =========================================================================
    {
      id: 'CSC10003-c4-t2',
      title: 'Vòng đời Đối tượng trong Kế thừa: Constructor, Destructor, Copy Ctor & `operator=`',
      summary:
        'Làm chủ vòng đời đối tượng kế thừa theo bài giảng OOP-08 & 06_Object Life Cycle in Inheritance (HCMUS): thứ tự khởi tạo bất biến Lõi -> Thành viên -> Vỏ, thứ tự hủy ngược LIFO, bẫy quên gọi `Base(args)` trong initializer list (Bài tập 8.1 & 8.3), và Luật "Ba ông lớn" (The Big Three) trong kế thừa khi quản lý bộ nhớ động.',
      keywords: [
        'vòng đời đối tượng',
        'object life cycle',
        'constructor order',
        'destructor order',
        'initializer list',
        'member initialization order',
        'the big three',
        'ba ông lớn',
        'copy constructor',
        'operator=',
        'self-assignment',
        'virtual destructor',
      ],
      coreTheory: [
        {
          type: 'bullets',
          title: '1. Thứ tự Khởi tạo bất biến ("Từ lõi đến vỏ") & Thứ tự Hủy ("Từ vỏ vào lõi") (`OOP-08` Slides 4–10)',
          items: [
            '**Thứ tự Khởi tạo 4 bước (không phụ thuộc thứ tự viết trong initializer list!):** (1) Các **lớp cơ sở ảo** (`virtual base`, nếu có); (2) Các **lớp cơ sở trực tiếp (`Base`)** theo đúng thứ tự liệt kê sau dấu `:`; (3) Các **thuộc tính thành viên dữ liệu (member objects)** của `Derived` theo đúng **thứ tự khai báo trong thân class**; (4) Chạy **thân hàm dựng `{ ... }`** của `Derived`.',
            '**Thứ tự Hủy ngược hoàn toàn (LIFO):** (1) Chạy thân **`~Derived()`**; (2) Tự động gọi destructor của các **thuộc tính thành viên `Derived`** theo thứ tự **ngược lúc khai báo**; (3) Tự động gọi **`~Base()`** (tuyệt đối KHÔNG tự tay gọi `Base::~Base()` trong `~Derived()`); (4) Tự động gọi destructor lớp cơ sở ảo (nếu có).',
            '**Bẫy quên gọi `: Base(args)` ở initializer list (`OOP-08` Slide 5, 16 & `06_Object Life Cycle` Slide 7):** Nếu constructor lớp con không chỉ định `: Base(...)`, trình biên dịch **tự động chèn lời gọi default constructor `Base()`**. Nếu lớp `Base` đã định nghĩa ít nhất một constructor có tham số mà **không khai báo `Base()`**, chương trình lập tức **LỖI BIÊN DỊCH** (`no matching function for call to Base::Base()`)!',
          ],
        },
        {
          type: 'diagram',
          title: 'Chu trình Vòng đời Đối tượng Kế thừa (Lõi → Thành viên → Vỏ & Hủy ngược LIFO)',
          mermaid: `flowchart TD
    A["1. Khoi tao Base (phan loi)"] --> B["2. Khoi tao Members cua Derived (theo thu tu khai bao)"]
    B --> C["3. Chay than Derived() (phan vo)"]
    C --> D["Doi tuong hoat dong"]
    D --> E["4. Chay than ~Derived() (huy vo)"]
    E --> F["5. Huy Members cua Derived (nguoc thu tu khai bao)"]
    F --> G["6. Tu dong goi ~Base() (huy loi)"]`,
        },
        {
          type: 'table',
          title: '2. Luật "Ba ông lớn" (The Big Three) trong Kế thừa (`OOP-08` Slides 12–14 & `06_Object Life Cycle` Slides 13–15)',
          headers: ['Ông lớn trong `Derived`', 'Cách cài đặt chuẩn kích hoạt "Ông lớn" của `Base`', 'Hậu quả CHẾT NGƯỜI nếu viết thiếu'],
          rows: [
            [
              '**1. Copy Constructor** `Derived(const Derived& d)`',
              '`Derived::Derived(const Derived& d) : Base(d) { /* deep copy phần riêng của Derived */ }`',
              'Nếu quên `: Base(d)`, trình biên dịch **KHÔNG gọi `Base(const Base&)`** mà gọi **`Base()` mặc định** → mất sạch dữ liệu phần `Base` (hoặc lỗi biên dịch nếu `Base` thiếu `Base()`)!',
            ],
            [
              '**2. Copy Assignment** `operator=(const Derived& d)`',
              '`if (this == &d) return *this; Base::operator=(d); /* delete[] cũ + deep copy phần Derived */ return *this;`',
              '• Quên `if (this == &d)`: tự gán `a = a` sẽ `delete[]` vùng nhớ của chính mình rồi đọc rác! • Quên `Base::operator=(d)`: phần dữ liệu `Base` giữ nguyên giá trị cũ không được cập nhật!',
            ],
            [
              '**3. Destructor** `~Derived()`',
              'Chỉ giải phóng tài nguyên riêng của `Derived` (`delete[] m_lopCN;`); ở `Base` **phải khai báo `virtual ~Base()`**.',
              '• Nếu `~Base()` thiếu `virtual`: `delete basePtr;` không gọi `~Derived()` → **Memory Leak**! • Nếu gọi nhầm `Base::~Base()` trong `~Derived()`: hủy `Base` 2 lần (**Double Free**)!',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Cạm bẫy tinh vi: Thứ tự khai báo thuộc tính vs Thứ tự trong Initializer List',
          content:
            'Trong `class Derived : public Base { Member first; Member second; };`, dù bạn viết `Derived() : second("B"), Base(10), first("A") {}`, C++ **luôn phớt lờ thứ tự viết sau dấu `:`** mà thực thi cứng theo thứ tự: **`Base(10)` → `first("A")` → `second("B")` → thân `Derived()`** (GCC bật `-Wall` sẽ cảnh báo `-Wreorder`). Hãy luôn viết initializer list khớp đúng thứ tự khai báo để tránh lỗi dùng biến chưa khởi tạo!',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy tắc "Ngôi nhà 3 tầng" (`OOP-08` Slides 4 & 9)',
            content:
              '[Gợi ý tư duy] Xây nhà phải đổ **móng (`Base`)** trước, lắp **nội thất/cột kèo (`Member objects`)**, rồi mới hoàn thiện **mái/vỏ ngoài (`Derived` body)**. Khi tháo dỡ phải gỡ theo đúng thứ tự ngược LIFO: tháo vỏ `~Derived()` → dọn nội thất `~Member()` (từ cuối lên đầu) → phá móng `~Base()`. Nhờ vậy, khi thân `~Derived()` chạy, phần `Base` và các thành viên vẫn còn nguyên vẹn để sử dụng an toàn!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Vì sao `Derived(const Derived& d)` truyền được `d` thẳng vào `: Base(d)`?',
            content:
              '[Gợi ý tư duy] Nhờ tính tương thích kiểu kế thừa công khai (*is-a*), một tham chiếu `const Derived&` có thể tự động gắn (*upcast*) vào tham số `const Base&` của `Base::Base(const Base&)` và `Base::operator=(const Base&)` mà không cần ép kiểu tường minh và **không tạo bản sao trung gian**!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Khi nào trình biên dịch tự sinh (hay NGỪNG sinh) Constructor mặc định & Copy Constructor?',
            items: [
              '**Default Constructor `A()`:** Chỉ được tự sinh khi lớp `A` **KHÔNG khai báo bất kỳ constructor nào**. Ngay khi bạn viết `A(int x)`, trình biên dịch **ngừng sinh `A()`** (trừ khi bạn viết tường minh `A() = default;`).',
              '**Copy Constructor `A(const A&)`:** Vẫn được trình biên dịch **tự sinh** (sao chép từng thành viên / shallow copy) ngay cả khi bạn đã viết `A(int x)`! (Đó là lý do trong Bài tập 8.3 `OOP-08`, `Y(int i)` không có `Y()` nhưng `Y obj2(obj1)` vẫn biên dịch và gọi `X(copy)` bình thường!).',
              '**Lưu ý biểu thức trong Initializer List (Bài tập 8.3):** Với `Z(int i) : Y(i++) { /* i ở đây đã tăng thêm 1! */ }`, toán tử hậu tố `i++` truyền giá trị `i` ban đầu vào `Y(...)` trước, sau đó tăng biến tham số cục bộ `i` lên `i + 1` trước khi vào thân `Z`.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Lớp `A` chỉ khai báo `A(int x)`, lớp `B : public A` viết `B() {}` không có `: A(...)` (`OOP-08` Bài tập 8.1).',
            method: 'Kết luận ngay **LỖI BIÊN DỊCH** ngay tại `B() {}` vì trình biên dịch cố chèn `A()` nhưng `A()` không tồn tại!',
            note: 'Sửa bằng cách thêm `A() = default;` ở `A`, HOẶC viết `B() : A(0) {}` ở `B`.',
          },
          {
            signal: 'Đề cho `Derived` chứa 2 thành viên `Member a; Member b;` nhưng initializer list viết `: b(2), a(1)`.',
            method: 'Truy vết theo **thứ tự khai báo trong class (`a` trước, `b` sau)**, bỏ qua thứ tự viết sau dấu `:`.',
            note: 'Thứ tự hủy luôn ngược lại: `~b` trước, `~a` sau.',
          },
          {
            signal: 'Đề yêu cầu cài đặt The Big Three cho cặp lớp kế thừa có con trỏ `char*` hoặc `int*` (`GiaoVien`/`GVCN` hoặc `Array`/`HistogramArray`).',
            method: 'Kiểm tra đủ 5 điểm: (1) `virtual ~Base()`; (2) `Derived(const Derived& d) : Base(d)`; (3) `if (this == &d) return *this;`; (4) `Base::operator=(d);`; (5) `delete[]` mảng cũ trước khi `new[]` mới và `return *this;`.',
            note: 'Dùng `delete[]` cho mảng cấp phát bằng `new[]` (khắc phục lỗi ghi `delete m_hoTen;` trong slide cũ!).',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c4-t2-ex1',
          title: 'Giải triệt để Bài tập 8.1 & Bài tập 8.3 kinh điển (`OOP-08` Slides 16 & 18)',
          difficulty: 'medium',
          problem:
            '**Phần 1 (Bài tập 8.1):** Cho `class A { public: A(int x) {} };`, `class B : public A { public: B() {} B(int x, int y) : A(x) {} };`, `class C : public B { public: C() {} C(int z) {} C(int x, int y, int z) : B(x, y) {} };`. Xác định lỗi biên dịch tiềm ẩn và thứ tự gọi khởi tạo (sau khi sửa `A`) cho: (a) `C obj(1, 2, 3);`, (b) `C obj(4);`, (c) `C obj;`. **Phần 2 (Bài tập 8.3):** Cho `class X {};`, `class Y : public X { public: Y(int i) {} };`, `class Z : public Y { public: Z(int i) : Y(i++) {} };`. Xác định thứ tự khởi tạo cho `Z z1(5); Z z2(z1);`.',
          thinkingSteps: [
            'Phần 1 — Bẫy biên dịch: `class A` đã tự khai báo `A(int x)` nên **không có default constructor `A()`**. Do đó dòng `B() {}` (không gọi `: A(...)`) bị **LỖI BIÊN DỊCH** ngay cả khi `main()` chỉ gọi `C obj(1, 2, 3)`!',
            'Sau khi sửa (thêm `A() {}` vào `A` hoặc sửa `B() : A(0) {}`):',
            '• (a) `C obj(1, 2, 3)` → gọi `B(1, 2)` → gọi `A(1)` → thứ tự thực thi: `A(1)` → `B(1, 2)` → `C(1, 2, 3)`.',
            '• (b) `C obj(4)` → `C(int z)` KHÔNG ghi `: B(...)` nên tự gọi `B()` → gọi `A()` → thứ tự thực thi: `A()` → `B()` → `C(4)`.',
            '• (c) `C obj;` → `A()` → `B()` → `C()`.',
            'Phần 2 — `Z z1(5)`: `Z(5)` gọi `Y(i++)` với giá trị truyền đi là `5` (rồi `i` trong thân `Z` thành `6`); `Y(5)` không ghi `: X(...)` nên gọi `X()` tự sinh → thứ tự `X()` → `Y(5)` → `Z(6)`. Tiếp theo `Z z2(z1)`: trình biên dịch tự sinh copy ctor cho cả `Z`, `Y`, `X` → gọi nối tiếp `X(const X&)` → `Y(const Y&)` → `Z(const Z&)`!',
          ],
          solutionSteps: [
            {
              type: 'table',
              title: 'Tổng hợp đáp án Bài tập 8.1 (sau khi bổ sung `A()`) và Bài tập 8.3',
              headers: ['Trường hợp', 'Kết quả / Thứ tự thực thi chính xác', 'Ghi chú bẫy'],
              rows: [
                ['Bài 8.1 (nguyên bản slide)', '**LỖI BIÊN DỊCH** tại `B() {}`', '`A` có `A(int)` nên mất `A()` mặc định'],
                ['Bài 8.1a `C obj(1, 2, 3);`', '`A(1)` $\\rightarrow$ `B(1, 2)` $\\rightarrow$ `C(1, 2, 3)`', 'Chuỗi initializer list tường minh'],
                ['Bài 8.1b `C obj(4);`', '`A()` $\\rightarrow$ `B()` $\\rightarrow$ `C(4)`', '`C(int z)` không chỉ định `: B(...)` nên tự gọi `B()`!'],
                ['Bài 8.1c `C obj;`', '`A()` $\\rightarrow$ `B()` $\\rightarrow$ `C()`', 'Chuỗi default constructor từ lõi ra vỏ'],
                ['Bài 8.3 `Z z1(5);`', '`X()` $\\rightarrow$ `Y(5)` $\\rightarrow$ `Z(6)`', '`i++` truyền `5` vào `Y`, thân `Z` nhận `i = 6`'],
                ['Bài 8.3 `Z z2(z1);`', '`X(copy)` $\\rightarrow$ `Y(copy)` $\\rightarrow$ `Z(copy)`', 'Copy ctor mặc định vẫn được tự sinh dù có `Y(int)`!'],
              ],
            },
          ],
          pitfalls: [
            'Bỏ qua lỗi biên dịch của `B() {}` trong Bài tập 8.1 — chính slide `06_Object Life Cycle.pdf` Slide 8 cũng ghi câu hỏi gợi mở *"compiler error?"* để thử sinh viên!',
            'Lầm tưởng trong Bài tập 8.3 thì `Y(int i)` cũng làm mất Copy Constructor mặc định của `Y`: SAI, chỉ làm mất Default Constructor `Y()`, còn Copy Constructor vẫn tự sinh bình thường.',
          ],
        },
        {
          id: 'csc10003-c4-t2-ex2',
          title: 'Bẫy thứ tự Initializer List bị đảo ngược: `Base` → Member theo thứ tự khai báo → `Derived`',
          difficulty: 'medium',
          problem:
            'Xét chương trình C++ dưới đây có initializer list cố tình liệt kê ngược thứ tự `: second("B"), Base(10), first("A")`. Hãy xác định chính xác 8 dòng stdout khi chạy `main()`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
#include <string>
using namespace std;

class Member {
    string tag;
public:
    explicit Member(string t) : tag(move(t)) { cout << "Member(" << tag << ")\\n"; }
    ~Member() { cout << "~Member(" << tag << ")\\n"; }
};

class Base {
public:
    explicit Base(int v) { cout << "Base(" << v << ")\\n"; }
    virtual ~Base() { cout << "~Base()\\n"; }
};

class Derived : public Base {
    Member first;   // Khai bao TRUOC
    Member second;  // Khai bao SAU
public:
    // Co tinh viet nguoc thu tu trong initializer list!
    Derived() : second("B"), Base(10), first("A") {
        cout << "Derived()\\n";
    }
    ~Derived() override { cout << "~Derived()\\n"; }
};

int main() {
    Derived d;
    return 0;
}`,
          },
          thinkingSteps: [
            'Bất chấp initializer list viết `second("B"), Base(10), first("A")`, chuẩn C++ ép thực thi cứng theo thứ tự: (1) Lớp cơ sở `Base(10)`, (2) Thành viên khai báo trước `first("A")`, (3) Thành viên khai báo sau `second("B")`, (4) Thân `Derived()`.',
            'Khi thoát `main()`, `d` bị hủy theo đúng thứ tự ngược LIFO: (5) Thân `~Derived()`, (6) Thành viên khai báo sau `~Member(B)`, (7) Thành viên khai báo trước `~Member(A)`, (8) Lớp cơ sở `~Base()`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất màn hình chính xác (đã biên dịch & chạy kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Base(10)
Member(A)
Member(B)
Derived()
~Derived()
~Member(B)
~Member(A)
~Base()`,
            },
          ],
          pitfalls: [
            'Tin theo thứ tự viết sau dấu `:` mà đoán `Member(B)` chạy trước `Base(10)` — đây là bẫy mất điểm cực phổ biến trong câu Output Trace!',
            'Đảo nhầm thứ tự hủy `~Member(A)` trước `~Member(B)`: thành viên luôn hủy ngược thứ tự khởi tạo.',
          ],
        },
        {
          id: 'csc10003-c4-t2-ex3',
          title: 'Cài đặt chuẩn The Big Three trong Kế thừa cho `GiaoVien` & `GVCN` (`OOP-08` Bài tập 8.2)',
          difficulty: 'hard',
          problem:
            'Cả `GiaoVien` (`char* m_hoTen`, `long long m_mucLuong`) và `GVCN : public GiaoVien` (`char* m_lopCN`) đều quản lý mảng ký tự cấp phát động trên Heap. Hãy cài đặt đầy đủ The Big Three (Copy Constructor, Copy Assignment `operator=`, Virtual Destructor) cho cả hai lớp sao cho sao chép sâu an toàn, chống tự gán (`g3 = g3`), và hủy đúng qua con trỏ `GiaoVien*`.',
          thinkingSteps: [
            'Ở `GiaoVien`: cài đủ `GiaoVien(const GiaoVien&)`, `operator=(const GiaoVien&)` có `if (this == &other) return *this;` + `delete[] m_hoTen`, và **`virtual ~GiaoVien()`** dùng `delete[] m_hoTen`.',
            'Ở `GVCN`: (1) Copy Constructor `GVCN(const GVCN& other) : GiaoVien(other)` để kích hoạt sao chép sâu phần `GiaoVien` trước, rồi cấp phát & `strcpy` cho `m_lopCN`; (2) `operator=` kiểm tra tự gán, gọi tường minh **`GiaoVien::operator=(other);`**, rồi `delete[] m_lopCN` cũ và cấp phát bản sao mới; (3) `~GVCN() override` chỉ `delete[] m_lopCN` (C++ tự động gọi `~GiaoVien()` ngay sau đó).',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt hoàn chỉnh The Big Three cho `GiaoVien` & `GVCN` (verified by g++ -Wall -Wextra -Werror)',
              language: 'cpp',
              code: `#include <cstring>
#include <iostream>
using namespace std;

class GiaoVien {
protected:
    char* m_hoTen;
    long long m_mucLuong;
public:
    GiaoVien(const char* ten = "N/A", long long luong = 0) : m_mucLuong(luong) {
        m_hoTen = new char[strlen(ten) + 1];
        strcpy(m_hoTen, ten);
    }
    GiaoVien(const GiaoVien& other) : m_mucLuong(other.m_mucLuong) {
        m_hoTen = new char[strlen(other.m_hoTen) + 1];
        strcpy(m_hoTen, other.m_hoTen);
    }
    GiaoVien& operator=(const GiaoVien& other) {
        if (this == &other) return *this;
        delete[] m_hoTen;
        m_mucLuong = other.m_mucLuong;
        m_hoTen = new char[strlen(other.m_hoTen) + 1];
        strcpy(m_hoTen, other.m_hoTen);
        return *this;
    }
    virtual ~GiaoVien() {
        delete[] m_hoTen;
    }
    virtual void print() const {
        cout << "GV: " << m_hoTen << ", luong=" << m_mucLuong << "\\n";
    }
};

class GVCN : public GiaoVien {
    char* m_lopCN;
public:
    GVCN(const char* ten = "N/A", long long luong = 0, const char* lop = "None")
        : GiaoVien(ten, luong) {
        m_lopCN = new char[strlen(lop) + 1];
        strcpy(m_lopCN, lop);
    }
    // 1. Copy Ctor: PHAI goi : GiaoVien(other)
    GVCN(const GVCN& other) : GiaoVien(other) {
        m_lopCN = new char[strlen(other.m_lopCN) + 1];
        strcpy(m_lopCN, other.m_lopCN);
    }
    // 2. Copy Assignment: chong tu gan + goi GiaoVien::operator=(other)
    GVCN& operator=(const GVCN& other) {
        if (this == &other) return *this;
        GiaoVien::operator=(other);
        delete[] m_lopCN;
        m_lopCN = new char[strlen(other.m_lopCN) + 1];
        strcpy(m_lopCN, other.m_lopCN);
        return *this;
    }
    // 3. Destructor: chi giai phong phan rieng, ~GiaoVien() tu dong chay sau
    ~GVCN() override {
        delete[] m_lopCN;
    }
    void print() const override {
        cout << "GVCN: " << m_hoTen << ", luong=" << m_mucLuong
             << ", lop=" << m_lopCN << "\\n";
    }
};

int main() {
    GVCN g1("Thay Huy", 15000000, "25CTT2");
    GVCN g2(g1);              // Copy constructor
    GVCN g3;
    g3 = g1;                  // Copy assignment
    GVCN& refG3 = g3;
    g3 = refG3;               // Self-assignment an toan
    GiaoVien* p = new GVCN(g2);
    p->print();
    g3.print();
    delete p;                 // Virtual destructor -> ~GVCN() roi ~GiaoVien()
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy kiểm chứng (stdout từ g++)',
              language: 'plaintext',
              code: `GVCN: Thay Huy, luong=15000000, lop=25CTT2
GVCN: Thay Huy, luong=15000000, lop=25CTT2`,
            },
          ],
          pitfalls: [
            'Dùng `delete m_hoTen;` thay vì `delete[] m_hoTen;` cho mảng cấp phát bằng `new char[...]` (Undefined Behavior).',
            'Quên `return *this;` ở cuối `operator=` làm hỏng phép gán chuỗi (`g3 = g2 = g1;`) và gây Undefined Behavior.',
            'Viết `operator=(other);` thay vì `GiaoVien::operator=(other);` bên trong `GVCN::operator=` → gây **đệ quy vô hạn (Stack Overflow)**!',
          ],
        },
      ],
      quickChecklist: [
        'Nắm vững thứ tự khởi tạo bất biến: `Virtual Base` → `Base` → `Member objects` (theo thứ tự khai báo trong class) → thân `Derived()`.',
        'Nắm vững thứ tự hủy ngược hoàn toàn (LIFO) và tuyệt đối không tự gọi `Base::~Base()` trong `~Derived()`.',
        'Phát hiện ngay lỗi biên dịch khi `Base` chỉ có constructor có tham số mà `Derived` quên gọi `: Base(args)`.',
        'Cài chuẩn 3 mảnh The Big Three trong kế thừa: `: Base(other)`, `if (this == &other) return *this; Base::operator=(other);`, và `virtual ~Base()`.',
      ],
      flashcards: [
        {
          id: 'csc10003-c4-t2-fc1',
          question: 'Thứ tự khởi tạo các thành phần khi tạo một đối tượng lớp dẫn xuất (không kế thừa ảo) là gì?',
          answer:
            '(1) Constructor lớp cơ sở `Base`; (2) Constructor các thuộc tính thành viên của `Derived` theo đúng **thứ tự khai báo trong class** (bất chấp thứ tự trong initializer list); (3) Thân hàm dựng `Derived()`.',
          tag: 'Life Cycle',
        },
        {
          id: 'csc10003-c4-t2-fc2',
          question: 'Điều gì xảy ra nếu bạn tự cài `Derived(const Derived& d)` nhưng QUÊN viết `: Base(d)` ở danh sách khởi tạo?',
          answer:
            'Trình biên dịch **KHÔNG gọi `Base(const Base&)`** mà gọi ngầm **default constructor `Base()`**, làm phần dữ liệu kế thừa từ `Base` không được sao chép (hoặc lỗi biên dịch nếu `Base` không có `Base()`).',
          tag: 'The Big Three',
        },
        {
          id: 'csc10003-c4-t2-fc3',
          question: 'Bên trong `Derived::operator=(const Derived& d)`, 2 dòng bắt buộc phải có trước khi sao chép thuộc tính riêng của `Derived` là gì?',
          answer:
            '(1) `if (this == &d) return *this;` (chống tự gán *self-assignment*); (2) `Base::operator=(d);` (kích hoạt toán tử gán của lớp cơ sở để sao chép phần `Base`).',
          tag: 'The Big Three',
        },
        {
          id: 'csc10003-c4-t2-fc4',
          question: 'Vì sao không được viết `GiaoVien::~GiaoVien();` bên trong thân `GVCN::~GVCN()`?',
          answer:
            'Vì C++ luôn **tự động gọi** `~Base()` ngay sau khi `~Derived()` kết thúc; tự gọi thêm lần nữa sẽ làm `~Base()` chạy 2 lần gây lỗi **Double Free** sập chương trình!',
          tag: 'Destructor',
        },
        {
          id: 'csc10003-c4-t2-fc5',
          question: 'Khi lớp `Base` chỉ định nghĩa `Base(int x)`, trình biên dịch có tự sinh `Base()` và `Base(const Base&)` không?',
          answer:
            'Trình biên dịch **NGỪNG sinh** default constructor `Base()`, nhưng **VẪN tự sinh** copy constructor `Base(const Base&)` (sao chép từng thành viên).',
          tag: 'Constructors',
        },
      ],
    },

    // =========================================================================
    // TOPIC 3: Kỹ thuật Truy vết Output (Output Trace) Kế thừa – Tham trị vs Tham chiếu & Object Slicing
    // =========================================================================
    {
      id: 'CSC10003-c4-t3',
      title: 'Kỹ thuật Truy vết Output (Output Trace) Kế thừa – Truyền Tham trị vs Tham chiếu & Object Slicing',
      summary:
        'Quy trình truy vết Output Trace 5 bước chuẩn phòng thi không dùng máy tính cho dạng bài Câu 2 Cuối kỳ: phân tích sâu sự khác biệt giữa truyền `Base&`/`Base*` (giữ đa hình, 0 bản sao) vs truyền `Base` theo giá trị (Copy Ctor + Object Slicing + Destructor tạm cuối hàm) vs truyền `Derived` theo giá trị, cùng bẫy gọi hàm `virtual` trong Constructor/Destructor — toàn bộ ví dụ đã đối chiếu 100% stdout bằng `g++`.',
      keywords: [
        'output trace',
        'truy vết output',
        'pass by value',
        'pass by reference',
        'object slicing',
        'cắt đối tượng',
        'copy constructor',
        'destructor tạm',
        'virtual in constructor',
        'lifo',
        'stack frame',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Trọng tâm dạng bài Câu 2 (Truy vết Output / Tìm lỗi biên dịch) trong đề thi OOP',
          content:
            'Câu truy vết Output Trace không dùng máy tính cực hay gài đồng thời 4 chiếc bẫy: **(1) Truyền tham trị `Base` gây Object Slicing**, **(2) Destructor của tham số tạm cuối hàm**, **(3) Gọi hàm `virtual` bên trong Constructor/Destructor**, và **(4) Copy Constructor lớp con quên `: Base(other)`**. Chỉ cần sai 1 dòng hủy tạm là lệch toàn bộ chuỗi kết quả!',
        },
        {
          type: 'table',
          title: '1. Bảng đối chiếu 4 Kiểu Truyền Tham số khi gọi `f(d)` với đối số `Derived d`',
          headers: ['Chữ ký hàm `f(...)`', 'Constructor nào được gọi khi vào hàm?', 'Gọi `x.show()` (`virtual`) chạy bản nào?', 'Destructor nào gọi khi thoát `f()`?'],
          rows: [
            [
              '`void f(Base& x)` hoặc `const Base& x`',
              '**KHÔNG** gọi constructor nào (0 bản sao)',
              '**`Derived::show`** (giữ nguyên đa hình động!)',
              '**KHÔNG** gọi destructor nào',
            ],
            [
              '`void f(Base* x)` (gọi `f(&d)`)',
              '**KHÔNG** gọi constructor nào (chỉ chép địa chỉ)',
              '**`Derived::show`** (giữ nguyên đa hình động qua `x->show()`!)',
              '**KHÔNG** gọi destructor nào',
            ],
            [
              '`void f(Base x)` (**Tham trị `Base`** ★ Bẫy Slicing!)',
              'Gọi **`Base(const Base&)`** tạo bản sao tạm bị **cắt mất phần `Derived`** (*Object Slicing*)',
              '**`Base::show`**! (`vptr` của `x` trỏ tới `vtable` của `Base`, mất sạch đa hình!)',
              'Gọi **`~Base()`** hủy bản sao tạm `x` ngay khi thoát `f()`',
            ],
            [
              '`void f(Derived x)` (**Tham trị `Derived`**)',
              'Gọi **`Base(const Base&)`** (hoặc `Base()` nếu quên `: Base(d)`) rồi **`Derived(const Derived&)`**',
              '**`Derived::show`** (`x` là bản sao đầy đủ kiểu `Derived`)',
              'Gọi **`~Derived()`** rồi **`~Base()`** hủy bản sao tạm `x` khi thoát `f()`',
            ],
          ],
        },
        {
          type: 'bullets',
          title: '2. Quy trình 5 bước Truy vết Output Trace không sót 1 dòng trong phòng thi',
          items: [
            '**Bước 1 — Đánh dấu bản đồ hàm:** Gạch chân mọi hàm có `virtual` (kể cả `~Base()`), đối chiếu chữ ký ở lớp con xem có khớp 100% (tên, tham số, `const`) để biết chắc đâu là **Dynamic Binding** và đâu là **Static Binding**.',
            '**Bước 2 — Kẻ bảng Stack Frame nháp:** Mỗi khi tạo đối tượng cục bộ hoặc tham số truyền theo giá trị, **đẩy tên nó vào một danh sách Stack** (kèm phạm vi `{ ... }` chứa nó). Đối tượng tạo bằng `new` ghi riêng sang cột **Heap** (chỉ bị hủy khi gặp đúng lệnh `delete`, KHÔNG tự hủy khi gặp `}`).',
            '**Bước 3 — Kiểm tra chữ ký mọi lời gọi hàm:** Gặp `f(d)` → lập tức nhìn chữ ký `f`: có `&` hoặc `*` không? Nếu **không có `&`/`*`**, lập tức ghi bước **Copy Constructor** trước khi bước vào dòng đầu tiên của thân `f`, và đánh dấu sẽ gọi **Destructor tạm** ngay tại dấu `}` kết thúc `f`!',
            '**Bước 4 — Cảnh giác tối đa với lời gọi hàm `virtual` bên trong Constructor / Destructor:** Khi đang chạy thân `Base()`, phần `Derived` **chưa được khởi tạo** nên `vptr` đang trỏ tới `vtable` của **`Base`**. Tương tự, khi đang chạy thân `~Base()`, phần `Derived` **đã bị hủy rồi** nên `vptr` đã quay về `vtable` của **`Base`**. Do đó: **mọi lời gọi hàm `virtual` bên trong `Base()` hoặc `~Base()` LUÔN gọi bản của `Base`**!',
            '**Bước 5 — Quét dọn LIFO ở mọi dấu `}`:** Mỗi khi rời khỏi một khối `{ ... }` hoặc kết thúc `main()`, pop từng biến cục bộ ra khỏi Stack theo thứ tự **tạo sau hủy trước (LIFO)** và ghi đủ chuỗi `~Derived()` → `~Member()` → `~Base()`.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Bản chất Object Slicing trong bộ nhớ',
          content:
            'Khi viết `Base b = d;` hoặc truyền `Derived d` vào tham số `void f(Base x)`, vùng nhớ cấp trên Stack cho `b`/`x` chỉ rộng đúng `sizeof(Base)` byte. Hàm dựng `Base(const Base&)` chỉ sao chép phần dữ liệu của `Base` và khởi tạo `vptr` trỏ về `vtable` của `Base` — toàn bộ thuộc tính mở rộng và bản ghi đè phương thức của `Derived` bị **cắt bỏ hoàn toàn**. Object Slicing là lý do bắt buộc phải dùng `Base*`, `Base&`, hoặc `std::unique_ptr<Base>` khi làm việc đa hình!',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy luật đếm cặp Constructor – Destructor (Bảo toàn Sinh – Diệt)',
            content:
              '[Gợi ý tư duy] Sau khi truy vết xong toàn bộ `main()`, hãy **đếm nhanh số lần tạo và số lần hủy**! Với mọi đối tượng trên Stack (và mọi đối tượng trên Heap có `delete` kèm `virtual ~Base()`), tổng số dòng Constructor của `Base` **phải bằng đúng** tổng số dòng `~Base()`, và tổng số dòng Constructor của `Derived` **phải bằng đúng** tổng số dòng `~Derived()`! Nếu đếm bị lệch → 99% bạn đã quên 1 lần gọi `~Base()` của tham số tạm hoặc quên 1 bản `Base(copy)`!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Vì sao C++ cấm gọi `Derived::who()` khi đang chạy `Base()`?',
            content:
              '[Gợi ý tư duy] Giả sử `Derived::who()` in ra thuộc tính `string secret;` của `Derived`. Lúc `Base()` đang chạy, `secret` thậm chí **chưa được khởi tạo** (chỉ là rác bộ nhớ)! Nếu C++ cho phép liên kết động nhảy xuống `Derived::who()` ngay trong `Base()`, chương trình sẽ đọc rác và sập ngay lập tức. Vì an toàn tuyệt đối, trong `Base()` đối tượng có kiểu động là `Base`, chỉ sau khi vào `Derived()` nó mới thực sự là `Derived`!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Nhận diện nhanh 3 tình huống kích hoạt Copy Constructor âm thầm trong đề Trace',
            items: [
              '**Tình huống 1 — Truyền tham trị vào hàm:** `void f(Base x)` hoặc `void f(Derived x)` → kích hoạt Copy Ctor ngay trước thân `f`, hủy `x` ngay khi rời `f`.',
              '**Tình huống 2 — Khởi tạo từ đối tượng cùng/khác lớp bằng `=` hoặc `()`:** `Base b = d;` hoặc `Derived d2(d1);` → đây là **khởi tạo (Copy Constructor)**, KHÔNG phải toán tử gán `operator=`! Toán tử gán chỉ chạy khi `b` đã tồn tại từ trước (`b = d;`).',
              '**Tình huống 3 — Đẩy đối tượng theo giá trị vào `std::vector<Base>`:** `vec.push_back(d);` vừa gọi `Base(const Base&)` vừa gây **Object Slicing**!',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Hàm nhận tham số `Base x` (không có `&`, không có `*`) rồi gọi `x.virtualFunc()`.',
            method: 'Ghi đủ 3 pha: (1) `Base(copy)` (Object Slicing), (2) `Base::virtualFunc()` (KHÔNG phải `Derived`!), (3) `~Base()` ngay cuối hàm.',
            note: 'Cực kỳ cẩn thận đừng để bị đánh lừa bởi từ khóa `virtual` khi tham số truyền theo giá trị!',
          },
          {
            signal: 'Trong thân `Base()` hoặc `~Base()` có dòng gọi hàm ảo `who();`.',
            method: 'Luôn ghi kết quả là **`Base::who`**, kể cả khi đối tượng đang được tạo/hủy thực chất là `Derived`!',
            note: 'Chỉ khi gọi `who()` trong `Derived()` hoặc từ ngoài `p->who()` sau khi xây xong mới gọi `Derived::who`.',
          },
          {
            signal: 'Lớp `Derived` tự định nghĩa `Derived(const Derived& other)` nhưng danh sách khởi tạo chỉ có `: y(other.y)` mà THIẾU `: Base(other)`.',
            method: 'Khi copy `Derived d2(d1);`, ghi **`Base()` mặc định** chạy (reset phần `Base` về giá trị mặc định!), KHÔNG ghi `Base(copy)`!',
            note: 'Đây là một trong những câu phân loại điểm 9–10 hay nhất trong đề C++ OOP.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c4-t3-ex1',
          title: 'Output Trace 1: Tham trị `Base` (Object Slicing) vs Tham chiếu `Base&` vs Tham trị `Derived`',
          difficulty: 'medium',
          problem:
            'Không sử dụng máy tính, hãy truy vết chính xác toàn bộ kết quả xuất ra màn hình (stdout) của chương trình C++17 sau đây và giải thích rõ từng cụm output `--1--`, `--2--`, `--3--`, `--4--`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "B()\\n"; }
    Base(const Base&) { cout << "B(copy)\\n"; }
    virtual void show() const { cout << "B::show\\n"; }
    virtual ~Base() { cout << "~B()\\n"; }
};

class Derived : public Base {
public:
    Derived() { cout << "D()\\n"; }
    Derived(const Derived& d) : Base(d) { cout << "D(copy)\\n"; }
    void show() const override { cout << "D::show\\n"; }
    ~Derived() override { cout << "~D()\\n"; }
};

void byValueBase(Base x) {
    x.show();
}

void byRefBase(const Base& x) {
    x.show();
}

void byValueDerived(Derived x) {
    x.show();
}

int main() {
    Derived d;
    cout << "--1--\\n";
    byValueBase(d);
    cout << "--2--\\n";
    byRefBase(d);
    cout << "--3--\\n";
    byValueDerived(d);
    cout << "--4--\\n";
    return 0;
}`,
          },
          thinkingSteps: [
            'Lệnh `Derived d;`: khởi tạo lõi `B()` rồi vỏ `D()`. Đưa `d` vào Stack của `main()`. In `--1--`.',
            'Lệnh `byValueBase(d);`: tham số `Base x` truyền theo **giá trị** → gọi `B(copy)` (Object Slicing! `x` là một `Base` thuần túy) → `x.show()` gọi **`B::show`** → cuối hàm hủy tham số tạm `x` bằng `~B()`. In `--2--`.',
            'Lệnh `byRefBase(d);`: tham số `const Base& x` truyền theo **tham chiếu** → 0 Copy Ctor, giữ nguyên đa hình → `x.show()` gọi **`D::show`**, 0 Destructor cuối hàm! In `--3--`.',
            'Lệnh `byValueDerived(d);`: tham số `Derived x` truyền theo **giá trị** → gọi `Derived(const Derived& d) : Base(d)` nên chạy `B(copy)` rồi `D(copy)` → `x.show()` gọi `D::show` → cuối hàm hủy tham số tạm `x` theo LIFO: `~D()` rồi `~B()`. In `--4--`.',
            'Thoát `main()`: hủy biến cục bộ `d` theo LIFO: `~D()` rồi `~B()`. Kiểm tra bảo toàn Sinh–Diệt: 3 lần tạo `B` (`B()`, 2×`B(copy)`) = 3 lần `~B()`; 2 lần tạo `D` (`D()`, `D(copy)`) = 2 lần `~D()`. Khớp 100%!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất màn hình chính xác (đối chiếu 100% stdout bằng g++ -std=c++17)',
              language: 'plaintext',
              code: `B()
D()
--1--
B(copy)
B::show
~B()
--2--
D::show
--3--
B(copy)
D(copy)
D::show
~D()
~B()
--4--
~D()
~B()`,
            },
            {
              type: 'table',
              title: 'Bảng truy vết từng pha thực thi trong main()',
              headers: ['Pha', 'Lệnh thực thi', 'Cơ chế kích hoạt', 'Dòng output sinh ra'],
              rows: [
                ['Khởi tạo', '`Derived d;`', 'Lõi → Vỏ', '`B()`, `D()`'],
                ['Sau `--1--`', '`byValueBase(d);`', 'Tham trị `Base` → Object Slicing + hủy tạm', '`B(copy)`, `B::show`, `~B()`'],
                ['Sau `--2--`', '`byRefBase(d);`', 'Tham chiếu `const Base&` → Dynamic Binding, 0 copy', '`D::show`'],
                ['Sau `--3--`', '`byValueDerived(d);`', 'Tham trị `Derived` → Copy đầy đủ + hủy tạm LIFO', '`B(copy)`, `D(copy)`, `D::show`, `~D()`, `~B()`'],
                ['Sau `--4--`', '`return 0;`', 'Rời `main()` → hủy biến `d` trên Stack', '`~D()`, `~B()`'],
              ],
            },
          ],
          pitfalls: [
            'Nhầm `byValueBase(d)` in ra `D::show` vì thấy `show()` có `virtual`: SAI — tham số `Base x` đã bị Object Slicing thành đối tượng `Base`!',
            'Quên 2 dòng `~D()` và `~B()` hủy tham số tạm ở cuối `byValueDerived(d)` (hoặc quên `~B()` ở cuối `byValueBase(d)`).',
          ],
        },
        {
          id: 'csc10003-c4-t3-ex2',
          title: 'Output Trace 2: Con trỏ Heap `Base*` + Member Object + Gọi hàm `virtual` trong Constructor/Destructor',
          difficulty: 'hard',
          problem:
            'Truy vết chính xác từng dòng stdout của chương trình C++17 dưới đây. Chú ý đặc biệt hành vi của hàm ảo `who()` khi được gọi bên trong `Base()`, `Derived()`, `main()`, và `~Base()`, cũng như hàm không ảo `label()`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class Tag {
    int id;
public:
    explicit Tag(int i) : id(i) { cout << "Tag(" << id << ")\\n"; }
    ~Tag() { cout << "~Tag(" << id << ")\\n"; }
};

class Base {
public:
    Base() {
        cout << "Base()\\n";
        who(); // Goi ham ao trong constructor!
    }
    virtual void who() const { cout << "Base::who\\n"; }
    void label() const { cout << "Base::label\\n"; }
    virtual ~Base() {
        cout << "~Base()\\n";
        who(); // Goi ham ao trong destructor!
    }
};

class Derived : public Base {
    Tag t1;
    Tag t2;
public:
    Derived() : t1(1), t2(2) {
        cout << "Derived()\\n";
        who();
    }
    void who() const override { cout << "Derived::who\\n"; }
    void label() const { cout << "Derived::label\\n"; }
    ~Derived() override {
        cout << "~Derived()\\n";
    }
};

int main() {
    Base* p = new Derived();
    cout << "---\\n";
    p->who();
    p->label();
    cout << "---\\n";
    delete p;
    return 0;
}`,
          },
          thinkingSteps: [
            'Lệnh `Base* p = new Derived();`: (1) Chạy `Base()` → in `Base()`, sau đó gọi `who()` khi đối tượng mới chỉ ở trạng thái `Base` nên in **`Base::who`**! (2) Khởi tạo thành viên theo thứ tự khai báo: `Tag(1)`, `Tag(2)`. (3) Chạy thân `Derived()` → in `Derived()`, giờ đối tượng đã là `Derived` nên `who()` in **`Derived::who`**!',
            'Sau dấu `---` thứ nhất: `p->who()` (`virtual` + `Base*`) → Dynamic Binding in **`Derived::who`**; `p->label()` (**KHÔNG `virtual`**) → Static Binding theo kiểu `Base*` in **`Base::label`**!',
            'Sau dấu `---` thứ hai: `delete p;` nhờ `virtual ~Base()` chạy đúng LIFO: (1) Thân `~Derived()` in `~Derived()`; (2) Hủy thành viên ngược thứ tự khai báo: `~Tag(2)` rồi `~Tag(1)`; (3) Chạy `~Base()` in `~Base()`, và lúc này phần `Derived` đã hủy xong nên lời gọi `who()` trong `~Base()` lại gọi **`Base::who`**!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất màn hình chính xác (đối chiếu 100% stdout bằng g++ -std=c++17)',
              language: 'plaintext',
              code: `Base()
Base::who
Tag(1)
Tag(2)
Derived()
Derived::who
---
Derived::who
Base::label
---
~Derived()
~Tag(2)
~Tag(1)
~Base()
Base::who`,
            },
            {
              type: 'table',
              title: 'Giải thích các vị trí bẫy trong Output Trace 2',
              headers: ['Dòng gọi', 'Kết quả thực tế', 'Lý do chính xác theo chuẩn C++'],
              rows: [
                ['`who()` trong `Base()`', '`Base::who`', 'Phần `Derived` chưa khởi tạo; `vptr` đang trỏ `Base::vtable`'],
                ['`Tag(1)` → `Tag(2)`', 'Giữa `Base()` và `Derived()`', 'Member objects luôn khởi tạo sau `Base` và trước thân `Derived`'],
                ['`p->label()`', '`Base::label`', '`label()` thiếu `virtual` → Static Binding theo kiểu con trỏ `Base*`'],
                ['`~Tag(2)` → `~Tag(1)`', 'Giữa `~Derived()` và `~Base()`', 'Hủy ngược thứ tự khởi tạo (LIFO)'],
                ['`who()` trong `~Base()`', '`Base::who`', 'Phần `Derived` đã bị hủy; `vptr` đã quay về `Base::vtable`'],
              ],
            },
          ],
          pitfalls: [
            'Đoán `who()` trong `Base()` hoặc `~Base()` in ra `Derived::who` — đây là bẫy số 1 về đa hình trong vòng đời đối tượng!',
            'Đặt `~Tag(2)`, `~Tag(1)` sau `~Base()` hoặc ngược thứ tự `~Tag(1)` trước `~Tag(2)`.',
          ],
        },
        {
          id: 'csc10003-c4-t3-ex3',
          title: 'Output Trace 3: Bẫy Copy Ctor lớp con quên `: Base(other)` & Slicing `Base b = d1;`',
          difficulty: 'hard',
          problem:
            'Xét lớp `BuggyDerived` tự định nghĩa Copy Constructor nhưng **quên ghi `: Base(other)`** trong initializer list. Hãy truy vết toàn bộ 13 dòng stdout của chương trình sau (chú ý giá trị `x` bị mất ở `d2` và thứ tự hủy LIFO của 3 biến `b`, `d2`, `d1`).',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

class Base {
protected:
    int x;
public:
    Base() : x(0) { cout << "Base(def,x=0)\\n"; }
    explicit Base(int v) : x(v) { cout << "Base(" << x << ")\\n"; }
    Base(const Base& b) : x(b.x) { cout << "Base(copy,x=" << x << ")\\n"; }
    virtual void print() const { cout << "B:" << x << "\\n"; }
    virtual ~Base() { cout << "~Base(" << x << ")\\n"; }
};

class BuggyDerived : public Base {
    int y;
public:
    BuggyDerived(int a, int b) : Base(a), y(b) {
        cout << "D(" << x << "," << y << ")\\n";
    }
    // BAY: Tu cai Copy Ctor nhung QUEN ": Base(other)"!
    BuggyDerived(const BuggyDerived& other) : y(other.y) {
        cout << "D(copy," << x << "," << y << ")\\n";
    }
    void print() const override { cout << "D:" << x << "," << y << "\\n"; }
    ~BuggyDerived() override { cout << "~D(" << x << "," << y << ")\\n"; }
};

int main() {
    BuggyDerived d1(10, 20);
    BuggyDerived d2(d1);
    Base b = d1;
    d1.print();
    d2.print();
    b.print();
    return 0;
}`,
          },
          thinkingSteps: [
            'Dòng 1 (`BuggyDerived d1(10, 20)`): gọi `Base(10)` → `D(10,20)`. (Stack: `[d1(10,20)]`).',
            'Dòng 2 (`BuggyDerived d2(d1)`): vì `BuggyDerived(const BuggyDerived&)` **quên `: Base(other)`**, trình biên dịch tự chèn **`Base()` mặc định** (`x = 0`) thay vì `Base(copy)`! Kết quả: `Base(def,x=0)` → `D(copy,0,20)`! (Stack: `[d1(10,20), d2(0,20)]`).',
            'Dòng 3 (`Base b = d1;`): khởi tạo đối tượng `Base` từ `d1` → gọi `Base(const Base&)` → in `Base(copy,x=10)` (Object Slicing: `b` chỉ giữ `x=10`, mất `y` và mất kiểu động `BuggyDerived`). (Stack: `[d1, d2, b(10)]`).',
            'Dòng 4–6 (`print()`): `d1.print()` → `D:10,20`; `d2.print()` → **`D:0,20`** (mất `x=10`!); `b.print()` → **`B:10`** (mất đa hình!).',
            'Thoát `main()` — hủy LIFO ngược thứ tự tạo (`b` → `d2` → `d1`): `~Base(10)` (của `b`), `~D(0,20)` + `~Base(0)` (của `d2`), `~D(10,20)` + `~Base(10)` (của `d1`).',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất màn hình chính xác (đối chiếu 100% stdout bằng g++ -std=c++17)',
              language: 'plaintext',
              code: `Base(10)
D(10,20)
Base(def,x=0)
D(copy,0,20)
Base(copy,x=10)
D:10,20
D:0,20
B:10
~Base(10)
~D(0,20)
~Base(0)
~D(10,20)
~Base(10)`,
            },
            {
              type: 'callout',
              variant: 'info',
              title: 'Cảnh báo từ trình biên dịch `g++ -Wall -Wextra`',
              content:
                'Khi bật cờ `-Wextra`, chính `g++` phát ra cảnh báo: `warning: base class \'class Base\' should be explicitly initialized in the copy constructor` — cách sửa duy nhất là bổ sung `: Base(other), y(other.y)` để `d2` in `Base(copy,x=10)` và giữ nguyên `D:10,20`!',
            },
          ],
          pitfalls: [
            'Đoán `BuggyDerived d2(d1);` gọi `Base(copy,x=10)`: chỉ Copy Constructor **do trình biên dịch tự sinh** mới tự động gọi `Base(copy)`; một khi bạn đã tự viết `Derived(const Derived&)` mà quên `: Base(other)`, trình biên dịch luôn gọi `Base()` mặc định!',
            'Nhầm `Base b = d1;` là toán tử gán `operator=`: vì `b` đang được khai báo mới, C++ luôn gọi **Copy Constructor `Base(const Base&)`**!',
          ],
        },
      ],
      quickChecklist: [
        'Phân biệt tức thì 3 hiệu ứng khi gọi `f(d)`: `Base&`/`Base*` (0 copy, đa hình), `Base` tham trị (Copy Ctor + Object Slicing + `~Base()` cuối hàm), `Derived` tham trị (Copy đầy đủ + `~Derived()` + `~Base()` cuối hàm).',
        'Nhớ quy tắc bất biến: gọi hàm `virtual` bên trong `Base()` hoặc `~Base()` luôn chạy bản `Base`, không bao giờ nhảy xuống `Derived`.',
        'Phát hiện ngay bẫy tự cài `Derived(const Derived&)` quên `: Base(other)` làm chạy `Base()` mặc định.',
        'Luôn kiểm tra chéo sau khi trace: tổng số Constructor = tổng số Destructor (trừ đối tượng `new` không được `delete`), và thứ tự hủy tuân thủ nghiêm ngặt LIFO.',
      ],
      flashcards: [
        {
          id: 'csc10003-c4-t3-fc1',
          question: 'Khi truyền đối tượng `Derived d` vào hàm `void f(Base x)`, có bao nhiêu bản sao được tạo và lời gọi `x.virtualFn()` chạy phiên bản nào?',
          answer:
            'Tạo **1 bản sao tạm kiểu `Base`** qua `Base(const Base&)` (xảy ra **Object Slicing**); `x.virtualFn()` chạy phiên bản **`Base::virtualFn()`** (mất đa hình); và cuối hàm `f` tự gọi **`~Base()`** hủy `x`.',
          tag: 'Output Trace',
        },
        {
          id: 'csc10003-c4-t3-fc2',
          question: 'Khi truyền `Derived d` vào `void f(const Base& x)`, có gọi Copy Constructor và Destructor cuối hàm không?',
          answer:
            '**KHÔNG!** Truyền theo tham chiếu (`Base&`) không tạo bản sao, không gọi Copy Ctor, không gọi Destructor khi thoát hàm, và **giữ nguyên đa hình động** (`x.virtualFn()` gọi bản `Derived`).',
          tag: 'Output Trace',
        },
        {
          id: 'csc10003-c4-t3-fc3',
          question: 'Gọi một phương thức `virtual` bên trong `Base()` hoặc `~Base()` khi tạo/hủy đối tượng `Derived` sẽ chạy phiên bản của lớp nào?',
          answer:
            'Luôn chạy phiên bản của **`Base`**! Vì trong `Base()` phần `Derived` chưa được xây, còn trong `~Base()` phần `Derived` đã bị hủy, nên `vptr` đều đang trỏ vào `vtable` của `Base`.',
          tag: 'Polymorphism Trap',
        },
        {
          id: 'csc10003-c4-t3-fc4',
          question: 'Dòng lệnh `Base b = d;` (với `Derived d;`) gọi hàm nào trong C++?',
          answer:
            'Gọi **Copy Constructor `Base(const Base&)`** (KHÔNG phải `operator=`), đồng thời gây ra **Object Slicing** cắt bỏ toàn bộ phần mở rộng của `Derived`.',
          tag: 'Object Slicing',
        },
        {
          id: 'csc10003-c4-t3-fc5',
          question: 'Mẹo kiểm tra nhanh (sanity check) giúp phát hiện mình có trace sót dòng Destructor trong phòng thi không?',
          answer:
            'Áp dụng **luật bảo toàn Sinh – Diệt**: với mọi đối tượng trên Stack (và đối tượng Heap có `delete` + `virtual ~Base()`), tổng số dòng Constructor `Base` phải bằng đúng tổng số dòng `~Base()`, và tổng số Constructor `Derived` phải bằng tổng số `~Derived()`.',
          tag: 'Exam Strategy',
        },
      ],
    },
  ],
};
