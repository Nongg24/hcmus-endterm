import type { Chapter } from '../../types/exam';

export const csc10003Chapter1: Chapter = {
  id: 'CSC10003-c1',
  number: 1,
  title: 'Chương 1: Tổng quan OOP, Đóng gói, Vòng đời Đối tượng & Template',
  topics: [
    // =========================================================================
    // TOPIC 1: Tư duy OOP, Đóng gói, Quy tắc Hộp đen & Chuẩn viết mã
    // =========================================================================
    {
      id: 'CSC10003-c1-t1',
      title: 'Tư duy Hướng đối tượng, Đóng gói (Encapsulation), Quy tắc Hộp đen & Chuẩn viết mã',
      summary:
        'Hệ thống nền tảng từ OOP-01, OOP-02, OOP-05 và 01_General Programming, 02_Introduction to OOP: chuyển dịch tư duy Hướng thủ tục sang Hướng đối tượng, 4 trụ cột OOP, class vs struct, tầm vực private/protected/public, Quy tắc Hộp đen & "Tell, Don\'t Ask", con trỏ this, const, static, friend, tách file .h/.cpp với header guard và chuẩn viết mã (Coding Convention).',
      keywords: [
        'oop',
        'hướng đối tượng',
        'procedural',
        'encapsulation',
        'đóng gói',
        'black box',
        'quy tắc hộp đen',
        'tell don\'t ask',
        'class',
        'struct',
        'private',
        'protected',
        'public',
        'this',
        'const',
        'const member function',
        'const reference',
        'static',
        'friend',
        'header guard',
        'coding convention',
        'function overloading',
        'chữ ký hàm',
        'scope resolution',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Vị trí trong đề thi Cuối kỳ CSC10003 (100 phút, không tài liệu)',
          content:
            'Các khái niệm **Đóng gói (Encapsulation)**, **Quy tắc Hộp đen**, `const`, `static`, `friend` và chuẩn viết mã là nền tảng bắt buộc cho cả **Câu 2 (Lý thuyết gắn thiết kế — 2đ)** lẫn **Câu 3 (Cài đặt C++ chuẩn — 4đ)**. Viết thiếu `const`, để thuộc tính `public` hoặc lạm dụng getter/setter kéo dữ liệu ra ngoài xử lý là các lỗi trừ điểm rất phổ biến.',
        },
        {
          type: 'table',
          title: '1. Chuyển dịch tư duy: Hướng thủ tục (Procedural) vs Hướng đối tượng (OOP)',
          headers: ['Tiêu chí', 'Lập trình Hướng thủ tục (Procedural)', 'Lập trình Hướng đối tượng (OOP)'],
          rows: [
            [
              'Trọng tâm tổ chức',
              '**Hành động (Action) làm gốc**: `Hàm(Dữ liệu)` — `(Verb) + (Object)`.',
              '**Dữ liệu (Data) làm gốc**: `Đối tượng.Phương thức()` — `(Object) does (Verb)`.',
            ],
            [
              'Ví dụ kinh điển (`OOP-02`)',
              'Nấu ăn: `Luoc(Trung)`, `BocVo(Trung)`, `Uop(Thit)`, `Kho(Thit, Trung)`.',
              'Nấu ăn: `Trung.Luoc()`, `Trung.BocVo()`, `Thit.Uop()`, `Thit.Kho(Trung)`.',
            ],
            [
              'Quan hệ Dữ liệu & Hàm',
              'Tách rời nhau (`struct` chỉ chứa dữ liệu, hàm đứng ngoài xử lý).',
              'Gói gọn chung trong **Đối tượng (Object)** = Thuộc tính (*Attributes*) + Phương thức (*Methods*).',
            ],
            [
              'Bảo vệ & Tái sử dụng',
              'Kém an toàn (dữ liệu dễ bị sửa tự do); tái sử dụng chủ yếu qua hàm.',
              'An toàn nhờ **Đóng gói (Encapsulation)**; tái sử dụng và mở rộng qua **Kế thừa & Đa hình**.',
            ],
          ],
          content:
            'Bốn trụ cột cốt lõi của OOP (`02_Introduction to OOP` slide 5): **Encapsulation** (Đóng gói — che giấu dữ liệu), **Abstraction** (Trừu tượng hóa — ẩn độ phức tạp), **Inheritance** (Kế thừa — tái sử dụng mã), và **Polymorphism** (Đa hình — một giao diện nhiều hành vi). **Lớp (Class)** là bản thiết kế (*blueprint*), còn **Đối tượng (Object)** là một thể hiện cụ thể (*instance*) sinh ra từ lớp đó.',
        },
        {
          type: 'table',
          title: '2. Phân biệt `class` vs `struct` và 3 mức Tầm vực (Access Specifiers) trong C++',
          headers: ['Khái niệm / Từ khóa', 'Quy tắc trong C++', 'Phạm vi truy xuất & Ứng dụng'],
          rows: [
            [
              '`class` vs `struct`',
              'Khác biệt ngôn ngữ **duy nhất**: tầm vực thành viên và kế thừa mặc định của `class` là `private`, còn của `struct` là `public`.',
              'Quy ước thực tế: dùng `struct` cho gói dữ liệu thuần túy (*POD / DTO*), dùng `class` khi có bất biến (*invariant*) và đóng gói hành vi.',
            ],
            [
              '`private`',
              'Tầm ảnh hưởng **hẹp nhất** — chỉ bên trong chính lớp đó (và các hàm/lớp `friend`) mới truy cập được.',
              'Dùng cho **mọi thuộc tính dữ liệu** và các hàm phụ trợ nội bộ (*helper methods*).',
            ],
            [
              '`protected`',
              'Tầm ảnh hưởng **vừa** — truy cập được bên trong lớp đó và các **lớp dẫn xuất (kế thừa)**, nhưng bên ngoài lớp vẫn bị chặn.',
              'Dùng cho các phương thức/dữ liệu cần chia sẻ cho lớp con khi thiết kế cây kế thừa.',
            ],
            [
              '`public`',
              'Tầm ảnh hưởng **rộng nhất** — truy cập được cả trong lẫn ngoài lớp.',
              'Dùng cho **giao diện công khai (public interface)**: các phương thức nghiệp vụ, constructor, destructor.',
            ],
            [
              'Toán tử `::` (Scope Resolution)',
              'Cú pháp `<TenLop>::<TenThanhPhan>` dùng để định nghĩa phương thức bên ngoài lớp (file `.cpp`) hoặc gọi thành viên `static`.',
              'Phân biệt thành phần thuộc lớp với hàm toàn cục cùng tên (`OOP-02` slide 16).',
            ],
          ],
        },
        {
          type: 'bullets',
          title: '3. Đóng gói (Encapsulation): Quy tắc Hộp đen & "Tell, Don\'t Ask" (OOP-05 Slides 16–20)',
          items: [
            '**Quy tắc Hộp đen (Rule of Black Box):** Xem đối tượng như một hộp đen — che giấu toàn bộ dữ liệu bên trong (`private`) và chỉ phơi bày các tính năng cần thiết ra ngoài qua phương thức (`public`).',
            '**Hai sai lầm phổ biến phá vỡ Quy tắc Hộp đen (`OOP-05` slide 17):** (1) Đổi thuộc tính từ `private` thành `public`; (2) Giữ thuộc tính `private` nhưng tạo tràn lan các hàm getter (`layDiemVan()`, `layDiemToan()`) rồi kéo dữ liệu ra `main()` để tự tính toán.',
            '**Quy tắc "Tell, Don\'t Ask" (Dr. Guru — `OOP-05` slide 19):** *"Đừng hỏi tôi thông tin → Hãy nhờ tôi làm giùm!"* — Đối tượng nào nắm giữ thông tin thì chính đối tượng đó phải chịu trách nhiệm xử lý thông tin ấy (ví dụ thay vì lấy điểm Văn, Toán ra ngoài tính trung bình, hãy trang bị `hs.tinhDTB()` và `hs.xepLoai()` ngay trong lớp `HocSinh`).',
            '**Lợi ích bảo trì:** Khi công thức tính ĐTB hay cấu trúc lưu trữ nội bộ thay đổi (ví dụ đổi `char*` sang `std::string`, thêm hệ số môn Toán), ta chỉ sửa **bên trong lớp `HocSinh`** mà không làm vỡ bất kỳ đoạn code nào bên ngoài.',
          ],
        },
        {
          type: 'bullets',
          title: '4. Bộ tứ công cụ cài đặt lớp chuẩn C++: `this`, `const`, `static` và `friend`',
          items: [
            '**Con trỏ `this`:** Là con trỏ ẩn trỏ tới chính đối tượng đang gọi phương thức (`T* const this` trong hàm thường; `const T* const this` trong hàm `const`). Dùng để phân biệt thuộc tính với tham số trùng tên (`this->num = num;`) và trả về `*this` để nối chuỗi lời gọi (*method chaining*).',
            '**Hàm thành viên `const` & Tham chiếu hằng `const T&`:** Đặt `const` sau danh sách tham số (ví dụ `double tinhDTB() const;`) cam kết hàm **không sửa đổi trạng thái đối tượng** — chỉ hàm `const` mới gọi được trên đối tượng `const` hoặc tham chiếu `const T&`. Truyền tham số kiểu lớp bằng `const T&` giúp tránh sao chép thừa vừa bảo vệ đối tượng gốc không bị thay đổi.',
            '**Thành viên tĩnh `static` (`OOP-03` slides 13–14, `03_Object Life Cycle` slides 17–19):** Thuộc về **lớp** chứ không thuộc riêng đối tượng nào, chỉ tồn tại **1 bản sao duy nhất** trong bộ nhớ dùng chung cho mọi đối tượng (dùng để đếm số đối tượng, sinh mã ID tự tăng, cấu hình toàn cục). Thuộc tính `static` bắt buộc phải **định nghĩa/khởi tạo bên ngoài lớp** (vd `int Fraction::count = 0;`, trừ `inline static` C++17). Phương thức `static` **không có con trỏ `this`**, do đó **chỉ truy cập được thành viên `static`** và gọi qua `ClassName::method()`.',
            '**Hàm bạn `friend` (`OOP-04` slide 16, `04_Operator Overloading` slide 17):** Là hàm đứng ngoài lớp (không có `this`), được lớp cấp quyền truy cập thành viên `private`/`protected`. Khai báo bên trong lớp có từ khóa `friend`; khi định nghĩa ngoài lớp **KHÔNG** viết `friend` và **KHÔNG** gắn `ClassName::`. Quan hệ `friend` không có tính đối xứng và không được kế thừa.',
            '**Tách file `.h` / `.cpp` & Header Guard:** File `.h` chứa khai báo lớp được bọc bởi `#ifndef TEN_FILE_H` / `#define TEN_FILE_H` / `#endif` (hoặc `#pragma once`) nhằm ngăn lỗi định nghĩa trùng (*multiple definition*) khi nhiều file cùng `#include`; file `.cpp` chứa định nghĩa chi tiết các phương thức bằng toán tử `::`.',
          ],
        },
        {
          type: 'table',
          title: '5. Chuẩn viết mã (Coding Convention) & Nạp chồng hàm (`01_General Programming` & `OOP-01`)',
          headers: ['Nhóm quy ước', 'Nên làm (Should)', 'Tránh làm (Should not)'],
          rows: [
            [
              'Quy ước #0',
              'Nhất quán theo chuẩn của ngôn ngữ / công ty / nhóm (*không có 1 chuẩn duy nhất toàn cầu*).',
              'Trộn lẫn nhiều phong cách đặt tên và thụt lề trong cùng dự án.',
            ],
            [
              'Đặt tên biến & hằng',
              'Biến dùng `camelCase` hoặc `snake_case`, tên có nghĩa (`totalCount`, `price`); hằng dùng `UPPER_CASE` (`const double PI = 3.14159;`).',
              'Tên vô nghĩa (`int x, y, z;`), viết hoa sai chuẩn (`int TotalCount;`, `const double pi = ...;`).',
            ],
            [
              'Đặt tên hàm & lớp',
              'Hàm bắt đầu bằng **động từ** (`calculateArea()`, `getTotalUsers()`); Lớp/Struct dùng **danh từ `PascalCase`** (`class UserAccount`).',
              'Hàm là danh từ hoặc viết hoa đầu (`int distance();`, `void Calculate_area();`); lớp `class user_account`.',
            ],
            [
              'Câu lệnh & Bố cục',
              'Cách trắng quanh toán tử (`x = a + b;`), mỗi dòng 1 lệnh, nhóm lệnh liên quan thành đoạn, thụt lề rõ khối lệnh, tách hàm dài (`> 10` lệnh) thành hàm con.',
              'Viết dính (`for(int i=0;i<n;i++)`), dồn nhiều lệnh 1 dòng (`int a; float b;`), không thụt lề khối `{}`.',
            ],
            [
              'Chú thích (Comment)',
              'Chú thích mục đích hàm (khuyến nghị **Doxygen**: `/** @brief ... @param ... @return ... */`) và giải thích nhánh/vòng lặp phức tạp.',
              'Để trống không chú thích ở đoạn thuật toán phức tạp hoặc viết chú thích hiển nhiên vô ích.',
            ],
            [
              'Nạp chồng hàm (Overloading)',
              'Nhiều hàm cùng tên nhưng **khác số lượng hoặc kiểu/thứ tự tham số** (`add(int, int)` vs `add(int, float)`).',
              'Chỉ khác **tên tham số** hoặc chỉ khác **kiểu trả về** (`int add(int, int)` vs `float add(int, int)`) → **Lỗi biên dịch**!',
            ],
          ],
        },
        {
          type: 'code',
          title: '6. Mẫu chuẩn C++17: Header Guard, Đóng gói "Tell, Don\'t Ask", `const`, `static` & `this`',
          language: 'cpp',
          code: `#include <iomanip>
#include <iostream>
#include <string>

// --- Phan khai bao lop (thuong dat trong file Student.h voi Header Guard) ---
#ifndef STUDENT_H
#define STUDENT_H

class Student {
private:
    std::string fullName;
    double mathScore;
    double litScore;
    static int totalStudents; // Thuoc ve lop, dung chung cho moi doi tuong

public:
    Student(const std::string& fullName, double mathScore, double litScore);
    ~Student();

    // Phuong thuc const: cam ket khong sua trang thai doi tuong
    double calculateAverage() const;
    std::string classify() const;
    void printReport() const;

    // Tra ve tham chieu *this de ho tro method chaining
    Student& updateScores(double newMath, double newLit);

    // Phuong thuc static: khong co con tro this, chi doc thanh vien static
    static int getTotalStudents();
};

#endif // STUDENT_H

// --- Phan cai dat lop (thuong dat trong file Student.cpp) ---
int Student::totalStudents = 0; // Bat buoc dinh nghia static ngoai lop

Student::Student(const std::string& fullName, double mathScore, double litScore) {
    this->fullName = fullName;
    this->mathScore = mathScore;
    this->litScore = litScore;
    totalStudents++;
}

Student::~Student() {
    totalStudents--;
}

double Student::calculateAverage() const {
    return (mathScore + litScore) / 2.0;
}

std::string Student::classify() const {
    double avg = calculateAverage();
    if (avg >= 8.0) return "Gioi";
    if (avg >= 7.0) return "Kha";
    if (avg >= 5.0) return "Trung binh";
    return "Yeu";
}

Student& Student::updateScores(double newMath, double newLit) {
    this->mathScore = newMath;
    this->litScore = newLit;
    return *this;
}

void Student::printReport() const {
    std::cout << fullName << " | DTB = " << std::fixed << std::setprecision(2)
              << calculateAverage() << " | Xep loai: " << classify() << "\\n";
}

int Student::getTotalStudents() {
    return totalStudents;
}

// --- Su dung doi tuong (file main.cpp) ---
int main() {
    Student s1("Nguyen An", 8.5, 7.5);
    const Student s2("Tran Binh", 6.0, 6.5); // Doi tuong const chi goi duoc ham const

    s1.printReport();
    s2.printReport();
    std::cout << "So luong hien tai: " << Student::getTotalStudents() << "\\n";

    s1.updateScores(9.0, 8.5).printReport(); // Method chaining nho return *this
    return 0;
}`,
          content:
            'Kết quả chạy chuẩn: in báo cáo `Nguyen An | DTB = 8.00 | Xep loai: Gioi`, `Tran Binh | DTB = 6.25 | Xep loai: Trung binh`, `So luong hien tai: 2`, và sau cập nhật `Nguyen An | DTB = 8.75 | Xep loai: Gioi`.',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Phân biệt "Hộp đen thực thụ" với "Struct đội lốt Class"',
            content:
              '[Gợi ý tư duy] Nhiều bạn đặt mọi thuộc tính là `private` rồi tự động sinh đủ cặp `getX()/setX()` cho mọi thuộc tính và viết hết nghiệp vụ ngoài `main()`. Khi đó lớp chỉ còn là một túi đựng dữ liệu rỗng tuếch (*Anemic Domain Model*): mọi thay đổi bên trong lớp đều kéo theo sửa hàng loạt chỗ gọi `getX()`. Hãy tự hỏi trước khi viết getter: *"Người gọi lấy dữ liệu này ra để làm gì?"* — nếu để tính toán, kiểm tra điều kiện hay so sánh, hãy đưa thẳng hàm đó vào **bên trong lớp** theo quy tắc **Tell, Don\'t Ask**!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Tại sao hàm `static` không có `this` và đối tượng `const` chỉ gọi được hàm `const`?',
            content:
              '[Gợi ý tư duy] Với hàm thường `s1.calculateAverage()`, trình biên dịch ngầm biến nó thành `calculateAverage(&s1)` — tham số ẩn chính là `this`. Nếu `s2` là `const Student`, địa chỉ truyền vào là `const Student*`, nên nó **không thể** truyền cho hàm thường nhận `Student* const this` (vì sợ hàm đó sửa mất dữ liệu `const`), mà chỉ truyền được cho hàm có gắn `const` ở cuối (`const Student* const this`). Còn hàm `static` được gọi qua tên lớp `Student::getTotalStudents()` khi chẳng có đối tượng nào được chỉ định — nên không hề tồn tại `this` để truy cập thuộc tính thường!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Quy trình chuyển đổi từ thiết kế vi phạm Đóng gói sang thiết kế chuẩn "Tell, Don\'t Ask"',
            items: [
              '**Bước 1 (Nhận diện mùi code xấu):** Thấy đoạn code bên ngoài liên tục gọi `hs.layDiemVan()`, `hs.layDiemToan()` rồi tự viết `(hs.layDiemVan() + hs.layDiemToan()) / 2 >= 8.0` trong `BangDiem` hay `main()`.',
              '**Bước 2 (Ủy quyền hành vi về nơi giữ dữ liệu):** Chuyển phép tính `tinhDTB() const` và `laHocSinhGioi() const` vào bên trong lớp `HocSinh`.',
              '**Bước 3 (Phối hợp giữa các lớp — `OOP-05` slide 20):** Lớp `BangDiem` chứa `vector<HocSinh>` chỉ cần lặp qua từng `hs` và hỏi `if (hs.laHocSinhGioi()) hs.xuat();`, hoàn toàn không cần biết `HocSinh` tính ĐTB theo công thức nào hay có mấy môn học!',
              '**Bước 4 (Kiểm tra `const` correctness):** Mọi phương thức chỉ đọc/tính toán/in ấn đều gắn `const`; mọi tham số đối tượng truyền vào chỉ đọc đều viết `const T&`.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề cho nhiều hàm trùng tên và hỏi cặp nạp chồng (overloading) nào không hợp lệ (`01_General Programming` slide 15, `OOP-01` slide 8).',
            method: 'Chỉ so sánh **(tên hàm + danh sách kiểu tham số)**; bỏ qua tên biến tham số và **bỏ qua kiểu trả về**. Hai hàm giống hệt tên và kiểu tham số (dù khác kiểu trả về) → không hợp lệ!',
            note: 'Lưu ý các hàm thành viên có thể phân biệt nạp chồng dựa trên có/không có `const` ở cuối hàm (ví dụ cặp `operator[]`).',
          },
          {
            signal: 'Đề cho tham số `const Foo& obj` (hoặc `const Foo obj`) gọi `obj.getValue()` và hỏi có biên dịch được không.',
            method: 'Kiểm tra chữ ký `getValue()` trong lớp `Foo`: nếu thiếu từ khóa `const` ở cuối (`int getValue() const`) → **LỖI BIÊN DỊCH** (`discards qualifiers`).',
            note: 'Khi làm bài tự luận Câu 3, hãy hình thành phản xạ gắn `const` cho tất cả hàm getter, hàm tính toán (`area()`, `grantMoney()`, `print()`).',
          },
          {
            signal: 'Đề có `static int count;` trong lớp nhưng chạy/liên kết báo `undefined reference to Class::count`, hoặc hàm `static` truy cập biến thường.',
            method: 'Nhớ 2 quy tắc: (1) Phải có dòng định nghĩa `int Class::count = 0;` bên ngoài lớp (trừ `inline static` C++17); (2) Hàm `static` không có `this` nên cấm đụng vào thuộc tính/phương thức non-static.',
          },
          {
            signal: 'Đề Câu 2 hỏi giải thích Tính đóng gói (Encapsulation) gắn với sơ đồ lớp bạn thiết kế.',
            method: 'Nêu rõ: (1) Thuộc tính cụ thể nào để `private` để bảo vệ bất biến; (2) Phương thức `public` nào cung cấp hành vi thay vì mở truy cập trực tiếp (dẫn chứng Quy tắc Hộp đen & "Tell, Don\'t Ask").',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c1-ex1',
          title: 'Tái cấu trúc `HocSinh` & `BangDiem` theo Quy tắc Hộp đen & "Tell, Don\'t Ask"',
          difficulty: 'basic',
          problem: String.raw`Từ bài luyện tập trong ` + '`OOP-05`' + String.raw` slide 20: Cho lớp ` + '`HocSinh`' + String.raw` gồm họ tên, điểm Văn, điểm Toán và lớp ` + '`BangDiem`' + String.raw` chứa danh sách học sinh. Hãy thiết kế và cài đặt bằng C++17 sao cho **không phơi bày getter điểm Văn/Toán ra ngoài** nhưng vẫn lọc và in được danh sách học sinh giỏi (ĐTB $\ge 8.0$), đồng thời thống kê tổng số học sinh đang tồn tại bằng thành viên ` + '`static`' + '.',
          thinkingSteps: [
            'Áp dụng Quy tắc Hộp đen & "Tell, Don\'t Ask": `BangDiem` không được hỏi `hs.getDiemVan()` hay `hs.getDiemToan()` để tự tính trung bình.',
            'Trang bị cho `HocSinh` các phương thức nghiệp vụ `const`: `tinhDTB() const`, `laHocSinhGioi() const` và `xuat() const`.',
            'Để đếm số học sinh còn sống trong bộ nhớ (kể cả khi copy vào `std::vector`), cần tăng biến `static int soLuong` ở **cả constructor thường lẫn copy constructor** và giảm ở destructor!',
            'Trong `BangDiem`, cung cấp `themHocSinh(const HocSinh&)` và `xuatDanhSachGioi() const` gọi trực tiếp `hs.laHocSinhGioi()` và `hs.xuat()`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 tuân thủ Encapsulation & Tell, Don\'t Ask',
              language: 'cpp',
              code: `#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

class HocSinh {
private:
    std::string m_hoTen;
    double m_diemVan;
    double m_diemToan;
    static int s_soLuong;

public:
    HocSinh(const std::string& hoTen, double diemVan, double diemToan)
        : m_hoTen(hoTen), m_diemVan(diemVan), m_diemToan(diemToan) {
        s_soLuong++;
    }

    HocSinh(const HocSinh& other)
        : m_hoTen(other.m_hoTen), m_diemVan(other.m_diemVan), m_diemToan(other.m_diemToan) {
        s_soLuong++;
    }

    ~HocSinh() {
        s_soLuong--;
    }

    double tinhDTB() const {
        return (m_diemVan + m_diemToan) / 2.0;
    }

    bool laHocSinhGioi() const {
        return tinhDTB() >= 8.0;
    }

    void xuat() const {
        std::cout << m_hoTen << " (DTB: " << std::fixed << std::setprecision(1)
                  << tinhDTB() << ")\\n";
    }

    static int laySoLuong() {
        return s_soLuong;
    }
};

int HocSinh::s_soLuong = 0;

class BangDiem {
private:
    std::vector<HocSinh> m_danhSach;

public:
    void themHocSinh(const HocSinh& hs) {
        m_danhSach.push_back(hs);
    }

    void xuatDanhSachGioi() const {
        std::cout << "Danh sach hoc sinh gioi:\\n";
        for (const HocSinh& hs : m_danhSach) {
            if (hs.laHocSinhGioi()) {
                hs.xuat();
            }
        }
    }
};

int main() {
    BangDiem bd;
    bd.themHocSinh(HocSinh("Le Minh", 8.5, 9.0));
    bd.themHocSinh(HocSinh("Pham Lan", 6.5, 7.0));
    bd.themHocSinh(HocSinh("Vo Tuan", 8.0, 8.0));

    bd.xuatDanhSachGioi();
    std::cout << "Tong doi tuong HocSinh trong bo nho: " << HocSinh::laySoLuong() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Danh sach hoc sinh gioi:
Le Minh (DTB: 8.8)
Vo Tuan (DTB: 8.0)
Tong doi tuong HocSinh trong bo nho: 3`,
            },
          ],
          pitfalls: [
            'Quên tăng `s_soLuong` trong **Copy Constructor**: khi `vector::push_back` sao chép đối tượng vào mảng động (hoặc cấp phát lại bộ nhớ khi tăng capacity), đối tượng tạm bị hủy sẽ gọi `~HocSinh()` trừ `s_soLuong`, khiến bộ đếm bị lệch thành số âm nếu copy ctor mặc định không tăng `s_soLuong`!',
            'Phá vỡ "Tell, Don\'t Ask" bằng cách viết `getDiemVan()`/`getDiemToan()` rồi tính `(hs.getDiemVan() + hs.getDiemToan()) / 2.0 >= 8.0` ngay trong `BangDiem`.',
          ],
        },
        {
          id: 'csc10003-c1-ex2',
          title: 'Săn 4 lỗi kinh điển: Function Overloading, `const`, `static` và `friend`',
          difficulty: 'medium',
          problem:
            'Đoạn mã C++ dưới đây chứa **4 lỗi biên dịch / liên kết** rất hay xuất hiện trong bài thi tự luận. Hãy chỉ rõ từng lỗi, giải thích nguyên nhân theo chuẩn C++ và viết lại phiên bản hoàn chỉnh biên dịch sạch.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>

class Counter {
private:
    int value;
    static int instanceCount;

public:
    Counter(int v) : value(v) { instanceCount++; }

    int getValue() { return value; }
    double getValue() { return static_cast<double>(value); } // Loi 1

    static void printInfo() {
        std::cout << "Value = " << value << ", Count = " << instanceCount << "\\n"; // Loi 2
    }

    friend void showSecret(const Counter& c);
};

// Loi 3: Thieu dinh nghia Counter::instanceCount ngoai lop!

friend void showSecret(const Counter& c) { // Loi 4
    std::cout << "Secret = " << c.getValue() << "\\n"; // Kem loi goi ham non-const tren const&
}`,
          },
          thinkingSteps: [
            'Lỗi 1 (Function Overloading): `int getValue()` và `double getValue()` có cùng tên và cùng danh sách tham số rỗng — kiểu trả về KHÔNG thuộc chữ ký phân biệt nạp chồng → lỗi biên dịch `ambiguating new declaration`.',
            'Lỗi 2 (`static` method): `printInfo()` là phương thức `static`, không có con trỏ `this` → không thể truy cập thuộc tính đối tượng `value` (chỉ đọc được `instanceCount`).',
            'Lỗi 3 (`static` attribute): `static int instanceCount;` trong lớp mới chỉ là **khai báo (declaration)**, thiếu **định nghĩa (definition)** `int Counter::instanceCount = 0;` ngoài lớp → lỗi linker `undefined reference`.',
            'Lỗi 4 (`friend` & `const`): Khi định nghĩa hàm `friend` ngoài lớp **không được lặp lại từ khóa `friend`**; đồng thời `c` có kiểu `const Counter&` nên chỉ gọi được `c.getValue()` nếu `getValue()` được đánh dấu `const` (hoặc truy cập trực tiếp `c.value` vì là hàm `friend`).',
          ],
          solutionSteps: [
            {
              type: 'bullets',
              title: 'Tổng hợp 4 lỗi và cách sửa chuẩn',
              items: [
                '**Sửa lỗi 1:** Xóa bản nạp chồng trùng tham số (nếu cần cả kiểu `double`, đặt tên rõ ràng như `getValueAsDouble() const`), và thêm `const` cho `int getValue() const`.',
                '**Sửa lỗi 2:** Trong `static void printCount()` chỉ truy cập `instanceCount` (hoặc truyền tường minh `const Counter& c` vào nếu muốn in `c.value`).',
                '**Sửa lỗi 3:** Bổ sung `int Counter::instanceCount = 0;` ở tầm vực toàn cục ngoài định nghĩa lớp.',
                '**Sửa lỗi 4:** Bỏ từ khóa `friend` ở phần định nghĩa `void showSecret(const Counter& c)` ngoài lớp.',
              ],
            },
            {
              type: 'code',
              title: 'Phiên bản đã sửa hoàn chỉnh (C++17)',
              language: 'cpp',
              code: `#include <iostream>

class Counter {
private:
    int value;
    static int instanceCount;

public:
    explicit Counter(int v) : value(v) { instanceCount++; }
    ~Counter() { instanceCount--; }

    int getValue() const { return value; }
    double getValueAsDouble() const { return static_cast<double>(value); }

    static void printCount() {
        std::cout << "Count = " << instanceCount << "\\n";
    }

    friend void showSecret(const Counter& c);
};

int Counter::instanceCount = 0;

void showSecret(const Counter& c) {
    std::cout << "Secret = " << c.value << " (via const getter: " << c.getValue() << ")\\n";
}

int main() {
    const Counter c1(42);
    Counter c2(7);
    Counter::printCount();
    showSecret(c1);
    std::cout << "Double = " << c2.getValueAsDouble() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Count = 2
Secret = 42 (via const getter: 42)
Double = 7`,
            },
          ],
          pitfalls: [
            'Nhầm lẫn khi định nghĩa hàm `friend` ngoài lớp mà viết `void Counter::showSecret(...)`: hàm `friend` KHÔNG phải là thành viên của `Counter` nên tuyệt đối không có tiền tố `Counter::`!',
            'Quên kiểm tra chữ ký `const` khi hàm nhận `const T&`: đây là nguyên nhân hàng đầu khiến code viết tay trên giấy bị mất điểm biên dịch.',
          ],
        },
        {
          id: 'csc10003-c1-ex3',
          title: 'Chuẩn hóa mã nguồn theo Coding Convention (`01_Coding Convention Excercise`)',
          difficulty: 'basic',
          problem:
            'Xét đoạn mã nguồn vi phạm chuẩn viết mã từ bài thực hành `01_Coding Convention Excercise.pdf` (dùng `#define maxarray 100`, hàm `read_sort_array` làm quá nhiều việc, hàm tên vô nghĩa `f`, viết nhiều lệnh trên cùng 1 dòng, thiếu khoảng trắng quanh toán tử và dùng `void main()`). Hãy liệt kê các vi phạm và viết lại bằng C++17 đạt chuẩn.',
          problemCode: {
            language: 'cpp',
            code: `#define maxarray 100
void read_sort_array(int a[], int &n) { /* vua nhap vua sap xep > 15 lenh */ }
void f(int a[], int n) {
    for(int i=0;i<n;i++) printf("%d ", a[i]);
}
void main() { int a[maxarray]; int n; read_sort_array(a, n); f(a, n); }`,
          },
          thinkingSteps: [
            'Vi phạm Naming: hằng `#define maxarray 100` viết thường → đổi thành `const int MAX_ARRAY = 100;` (`UPPER_CASE`); hàm `f` vô nghĩa → đổi thành động từ mô tả rõ ràng `printArray`.',
            'Vi phạm Modularity (tách hàm > 10 lệnh): `read_sort_array` gộp 2 nhiệm vụ → tách riêng thành `sortAscending` và `printArray` (mỗi hàm làm đúng 1 việc, ngắn gọn).',
            'Vi phạm Statement & Comment Convention: thêm khoảng trắng quanh toán tử (`int i = 0; i < n; i++`), mỗi dòng 1 câu lệnh, thụt lề chuẩn, thêm chú thích Doxygen `/** @brief ... */`, và sửa `void main()` thành chuẩn C++ `int main()`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Mã nguồn đã tái cấu trúc đạt chuẩn Coding Convention (C++17)',
              language: 'cpp',
              code: `#include <iostream>

const int MAX_ARRAY = 100;

/**
 * @brief Sorts an integer array in ascending order using selection sort.
 * @param arr The integer array to sort.
 * @param size Number of valid elements in the array.
 */
void sortAscending(int arr[], int size) {
    for (int i = 0; i < size - 1; i++) {
        for (int j = i + 1; j < size; j++) {
            // Swap out-of-order pair
            if (arr[j] < arr[i]) {
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }
}

/**
 * @brief Prints all elements of an integer array separated by spaces.
 * @param arr The integer array to display.
 * @param size Number of elements to print.
 */
void printArray(const int arr[], int size) {
    std::cout << "Elements of array: ";
    for (int i = 0; i < size; i++) {
        std::cout << arr[i] << (i + 1 < size ? " " : "\\n");
    }
}

int main() {
    int numbers[MAX_ARRAY] = { 9, 2, 7, 4, 1 };
    int count = 5;

    sortAscending(numbers, count);
    printArray(numbers, count);
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Elements of array: 1 2 4 7 9`,
            },
          ],
          pitfalls: [
            'Viết `void main()` theo thói quen cũ trên Turbo C / slide minh họa: chuẩn ISO C++ bắt buộc `int main()` (g++ báo lỗi biên dịch ngay với `void main()`).',
            'Để thiếu `const` ở tham số mảng chỉ đọc `printArray(const int arr[], int size)` làm mất khả năng bảo vệ dữ liệu.',
          ],
        },
      ],
      quickChecklist: [
        'Giải thích rõ khác biệt tư duy Hướng thủ tục (`Verb(Object)`) vs Hướng đối tượng (`Object.Verb()`) và 4 trụ cột OOP.',
        'Phân biệt chính xác `class` vs `struct` và 3 tầm vực `private` / `protected` / `public`.',
        'Áp dụng thành thạo Quy tắc Hộp đen và "Tell, Don\'t Ask" (đưa xử lý vào bên trong lớp giữ dữ liệu).',
        'Dùng đúng con trỏ `this`, gắn `const` cho phương thức chỉ đọc & `const T&` cho tham số truyền vào.',
        'Nhớ 3 quy tắc `static` (khởi tạo ngoài lớp, không có `this`, gọi qua `Class::member`), quy tắc `friend` và điều kiện nạp chồng hàm hợp lệ.',
      ],
      flashcards: [
        {
          id: 'csc10003-c1-fc1',
          question: 'Khác biệt ngôn ngữ duy nhất giữa `class` và `struct` trong C++ là gì?',
          answer:
            'Trong `class`, tầm vực thành viên và kiểu kế thừa mặc định là `private`; còn trong `struct`, cả hai mặc định là `public`. Mọi tính năng OOP khác (constructor, destructor, kế thừa, đa hình) đều giống hệt nhau.',
          tag: 'Class vs Struct',
        },
        {
          id: 'csc10003-c1-fc2',
          question: 'Quy tắc "Tell, Don\'t Ask" (OOP-05) trong tính Đóng gói có nghĩa là gì?',
          answer:
            'Không kéo dữ liệu từ bên trong đối tượng ra ngoài (qua thuộc tính `public` hoặc lạm dụng getter) để tự xử lý. Thay vào đó, hãy **giao luôn hành vi xử lý cho chính đối tượng đang nắm giữ dữ liệu** (vd gọi `hs.tinhDTB()` thay vì lấy điểm Văn, Toán ra ngoài tính).',
          tag: 'Encapsulation',
        },
        {
          id: 'csc10003-c1-fc3',
          question: 'Tại sao hai hàm `int add(int a, int b)` và `float add(int x, int y)` KHÔNG phải là nạp chồng hàm hợp lệ?',
          answer:
            'Vì chữ ký phân biệt nạp chồng hàm chỉ gồm **tên hàm + danh sách kiểu/số lượng tham số**; **kiểu trả về không thuộc chữ ký nạp chồng**, nên trình biên dịch không biết phải gọi hàm nào khi viết `add(2, 3);`.',
          tag: 'Overloading',
        },
        {
          id: 'csc10003-c1-fc4',
          question: 'Vì sao phương thức `static` không thể truy cập trực tiếp vào thuộc tính thường (non-static) của lớp?',
          answer:
            'Vì phương thức `static` thuộc về cả lớp (có thể gọi qua `ClassName::func()` khi chưa có đối tượng nào) nên **không có con trỏ `this`** để xác định thuộc tính của đối tượng cụ thể nào.',
          tag: 'Static',
        },
        {
          id: 'csc10003-c1-fc5',
          question: 'Khi định nghĩa một hàm `friend` ở bên ngoài thân lớp, cần chú ý 2 quy tắc cú pháp nào?',
          answer:
            '(1) **Không** lặp lại từ khóa `friend`; (2) **Không** gắn tiền tố `<TenLop>::` vì hàm `friend` là hàm độc lập ngoài lớp, không phải phương thức thành viên của lớp.',
          tag: 'Friend',
        },
      ],
    },

    // =========================================================================
    // TOPIC 2: Vòng đời Đối tượng (Constructor, Destructor & Initializer List)
    // =========================================================================
    {
      id: 'CSC10003-c1-t2',
      title: 'Vòng đời Đối tượng (Object Life Cycle): Constructor, Destructor & Member Initializer List',
      summary:
        'Làm chủ toàn bộ vòng đời đối tượng C++ từ OOP-03 và 03_Object Life Cycle: Default/Parameterized/Copy Constructor, từ khóa explicit, Destructor duy nhất, thứ tự khởi tạo & hủy trên Stack vs Heap vs Static/Global, và Member Initializer List (3 trường hợp bắt buộc & bẫy thứ tự khai báo).',
      keywords: [
        'object life cycle',
        'vòng đời đối tượng',
        'constructor',
        'default constructor',
        'parameterized constructor',
        'copy constructor',
        'explicit',
        'destructor',
        'member initializer list',
        'danh sách khởi tạo',
        'stack',
        'heap',
        'static',
        'global',
        'lifo',
        'most vexing parse',
        'wreorder',
      ],
      coreTheory: [
        {
          type: 'bullets',
          title: '1. Phương thức Khởi tạo (Constructor — "Làm khai sinh" cho đối tượng)',
          items: [
            '**Đặc điểm (`OOP-03` slide 5, `03_Object Life Cycle` slide 3):** Có tên **trùng tên lớp**, **không có kiểu trả về** (kể cả `void`), tự động được gọi ngay khi đối tượng được tạo ra và có thể **nạp chồng** nhiều phiên bản.',
            '**Default Constructor (`T()`):** Không có tham số (hoặc mọi tham số đều có giá trị mặc định). Trình biên dịch chỉ tự tạo Default Constructor ngầm **khi và chỉ khi lớp không khai báo bất kỳ constructor nào khác**. Ngay khi bạn viết `Fraction(int n, int d)`, default constructor ngầm biến mất → khai báo `Fraction f;` sẽ **lỗi biên dịch** nếu không tự định nghĩa thêm `Fraction()`.',
            '**Parameterized Constructor (`T(args...)`):** Cho phép khởi tạo đối tượng với các giá trị cụ thể ngay lúc khai báo (`Fraction f(1, 2);`, `new Fraction(1, 2)`).',
            '**Copy Constructor (`T(const T& other)`):** Khởi tạo đối tượng mới từ một đối tượng cùng lớp sẵn có. **Bắt buộc truyền tham chiếu `const T&`** (nếu viết `T(T other)` sẽ gây đệ quy vô hạn để sao chép tham số). Tự động được gọi trong 3 trường hợp (`03_Object Life Cycle` slide 10): **(1)** Khởi tạo từ đối tượng khác (`T b(a);` hoặc `T b = a;`); **(2)** Truyền đối tượng theo **giá trị** vào hàm (`void f(T x)`); **(3)** Trả về đối tượng theo **giá trị** từ hàm *(lưu ý C++17 áp dụng tối ưu Copy Elision/RVO trong nhiều tình huống)*.',
            '**Khuyên dùng của Dr. Guru (`OOP-03` slide 8, `03_Object Life Cycle` slide 12):** Một lớp nên cung cấp tối thiểu **3 constructor**: mặc định, sao chép, và khởi tạo đầy đủ thuộc tính.',
            '**Từ khóa `explicit`:** Gắn trước constructor 1 tham số (vd `explicit Array(int size);`) để **cấm ép kiểu ngầm** ngoài ý muốn (ngăn `Array a = 10;` hay truyền nhầm `int` vào hàm nhận `const Array&`).',
          ],
        },
        {
          type: 'bullets',
          title: '2. Phương thức Hủy (Destructor — "Làm di chúc" dọn dẹp tài nguyên)',
          items: [
            '**Đặc điểm (`OOP-03` slide 11, `03_Object Life Cycle` slide 14):** Có tên `~<TenLop>()`, **không nhận tham số**, **không có kiểu trả về**, và mỗi lớp chỉ có **duy nhất 1 Destructor** (không thể nạp chồng).',
            '**Vai trò:** Tự động thực thi ngay trước khi bộ nhớ của đối tượng bị thu hồi nhằm giải phóng tài nguyên ngoài (bộ nhớ Heap cấp bằng `new`/`new[]`, file đang mở, kết nối mạng) — chống rò rỉ bộ nhớ (*Memory Leak*).',
          ],
        },
        {
          type: 'table',
          title: '3. Vòng đời & Thứ tự Khởi tạo / Hủy theo Vùng nhớ (Stack vs Heap vs Static/Global)',
          headers: ['Loại đối tượng', 'Thời điểm gọi Constructor', 'Thời điểm gọi Destructor', 'Thứ tự hủy & Rủi ro'],
          rows: [
            [
              '**Local trên Stack** (`T a; T b;`)',
              'Khi luồng chạy đi tới dòng khai báo.',
              'Tự động ngay khi thoát khối lệnh `{ ... }` chứa nó.',
              'Theo nguyên tắc **LIFO (vào sau ra trước)**: `~b()` chạy trước, rồi mới tới `~a()`.',
            ],
            [
              '**Dynamic trên Heap** (`T* p = new T();`)',
              'Ngay khi thực thi toán tử `new` / `new[]`.',
              '**CHỈ** chạy khi gọi tường minh `delete p;` / `delete[] arr;`.',
              'Nếu quên `delete`, **Destructor không bao giờ chạy** → rò rỉ bộ nhớ & tài nguyên!',
            ],
            [
              '**Global** (khai báo ngoài mọi hàm)',
              'Trước khi chương trình bước vào `main()`.',
              'Sau khi `main()` kết thúc `return`.',
              'Ngược thứ tự khởi tạo giữa các biến global trong cùng đơn vị biên dịch.',
            ],
            [
              '**Local `static`** (`static T s;` trong hàm)',
              '**Chỉ 1 lần duy nhất**, ở lần đầu tiên luồng chạy đi qua dòng khai báo.',
              'Sau khi `main()` kết thúc (cùng nhóm với đối tượng global).',
              'Không bị hủy khi hàm kết thúc; giữ nguyên giá trị giữa các lần gọi hàm.',
            ],
          ],
        },
        {
          type: 'bullets',
          title: '4. Member Initializer List (`: a(x), b(y)`) — 3 trường hợp BẮT BUỘC & Bẫy thứ tự',
          items: [
            '**Cơ chế:** Khởi tạo trực tiếp các thuộc tính **trước khi bước vào thân `{ ... }` của Constructor**. Khác với gán trong thân hàm (phải default-construct thuộc tính trước rồi mới gọi `operator=` gán đè — tốn gấp đôi chi phí với `std::string`, `std::vector`).',
            '**3 trường hợp BẮT BUỘC dùng Member Initializer List (gán trong thân sẽ LỖI BIÊN DỊCH):**\n  1. Thuộc tính hằng **`const`** (ví dụ `const int m_id;`).\n  2. Thuộc tính **tham chiếu `&`** (ví dụ `std::string& m_label;`).\n  3. Thuộc tính là **đối tượng thành viên (Composition)** mà lớp của nó **không có Default Constructor**.',
            '**BẪY KINH ĐIỂN VỀ THỨ TỰ KHỞI TẠO:** Các thuộc tính trong Member Initializer List **LUÔN được khởi tạo theo đúng thứ tự khai báo bên trong định nghĩa `class`**, hoàn toàn **KHÔNG** theo thứ tự bạn viết sau dấu `:`! Khi hủy, các thuộc tính thành viên được hủy theo **thứ tự ngược lại** sau khi chạy xong thân `~ClassName()`.',
          ],
        },
        {
          type: 'diagram',
          title: '5. Trình tự Xây dựng & Phá hủy đối tượng có Thành viên (Composition)',
          mermaid: `flowchart LR
    A["1. Cap phat vung nho"] --> B["2. Khoi tao thuoc tinh (theo thu tu khai bao trong class)"]
    B --> C["3. Chay than Constructor"]
    C --> D["4. Su dung doi tuong"]
    D --> E["5. Chay than Destructor"]
    E --> F["6. Huy thuoc tinh (thu tu nguoc lai LIFO)"]
    F --> G["7. Thu hoi vung nho"]`,
        },
        {
          type: 'code',
          title: '6. Minh họa hoàn chỉnh: Member Initializer List (`const`, `&`, Composition) & `explicit`',
          language: 'cpp',
          code: `#include <iostream>
#include <string>

class Point {
private:
    int m_x;
    int m_y;

public:
    // Khong co default constructor!
    Point(int x, int y) : m_x(x), m_y(y) {
        std::cout << "  Point(" << m_x << ", " << m_y << ")\\n";
    }
    ~Point() {
        std::cout << "  ~Point(" << m_x << ", " << m_y << ")\\n";
    }
    void print() const {
        std::cout << "(" << m_x << ", " << m_y << ")";
    }
};

class Segment {
private:
    const int m_id;         // 1. Thuoc tinh const -> BAT BUOC Initializer List
    std::string& m_owner;   // 2. Thuoc tinh tham chieu & -> BAT BUOC Initializer List
    Point m_start;          // 3. Thanh vien khong co default ctor -> BAT BUOC Initializer List
    Point m_end;

public:
    Segment(int id, std::string& owner, int x1, int y1, int x2, int y2)
        : m_id(id), m_owner(owner), m_start(x1, y1), m_end(x2, y2) {
        std::cout << "Segment #" << m_id << " (" << m_owner << ") created\\n";
    }

    ~Segment() {
        std::cout << "~Segment #" << m_id << " destroyed\\n";
    }

    void display() const {
        std::cout << "Segment #" << m_id << " [" << m_owner << "]: ";
        m_start.print();
        std::cout << " -> ";
        m_end.print();
        std::cout << "\\n";
    }
};

int main() {
    std::string user = "TeamA";
    {
        Segment seg(101, user, 0, 0, 3, 4);
        seg.display();
    } // Thoat block: chay ~Segment() -> ~Point(3,4) -> ~Point(0,0)
    return 0;
}`,
          content:
            'Chú ý thứ tự hủy LIFO: `~Segment #101` chạy thân destructor trước, rồi hủy `m_end` `(3, 4)` trước `m_start` `(0, 0)` (ngược thứ tự khai báo trong lớp `Segment`).',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Phân biệt sắc nét Khởi tạo (`T b = a;`) với Gán (`b = a;`)',
            content:
              '[Gợi ý tư duy] Đừng bị dấu `=` đánh lừa! Nếu phía trước là **kiểu dữ liệu để khai báo biến mới** (`Fraction b = a;`), đó là **Khởi tạo sao chép** → C++ gọi **Copy Constructor** `Fraction(const Fraction&)`. Chỉ khi biến `b` **đã tồn tại từ trước** rồi mới viết `b = a;`, C++ mới gọi **Toán tử gán** `operator=`.',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Cạm bẫy "Most Vexing Parse": `Fraction f();` KHÔNG tạo đối tượng!',
            content:
              '[Gợi ý tư duy] Trong C++, viết `Fraction f();` bên trong hàm được trình biên dịch hiểu là **khai báo một hàm tên `f` không tham số, trả về `Fraction`** — hoàn toàn không gọi Default Constructor! Để tạo đối tượng mặc định trên Stack, luôn viết `Fraction f;` hoặc cú pháp C++11 `Fraction f{};`. (Chỉ khi dùng `new` trên Heap thì `new Fraction()` mới hợp lệ).',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Tại sao Copy Constructor BẮT BUỘC nhận tham chiếu `T(const T&)` chứ không được nhận giá trị `T(T)`?',
            items: [
              'Giả sử ta viết sai `Fraction(Fraction other)`. Khi thực hiện `Fraction b(a);`, để truyền đối số `a` theo giá trị vào tham số `other`, C++ phải tạo bản sao `other` bằng cách gọi... chính Copy Constructor `Fraction(Fraction)`!',
              'Lời gọi đó lại cần sao chép tham số theo giá trị một lần nữa → **vòng đệ quy vô tận**! Do vậy chuẩn C++ cấm tuyệt đối Copy Constructor nhận tham số theo giá trị và báo lỗi biên dịch ngay lập tức.',
              'Thêm `const` vào `const T&` giúp Copy Constructor sao chép được cả đối tượng hằng (`const Fraction`) lẫn đối tượng tạm (*temporary/rvalue*).',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề khai báo lớp có `Foo(int x)` (không khai báo `Foo()`), sau đó trong `main()` viết `Foo a;` hoặc `Foo arr[5];`.',
            method: 'Kết luận ngay **Lỗi biên dịch** (*no matching function for call to `Foo::Foo()`*) vì khai báo ctor có tham số đã làm mất default constructor ngầm.',
            note: 'Sửa bằng cách thêm `Foo() = default;` hoặc cho giá trị mặc định `Foo(int x = 0)`.',
          },
          {
            signal: 'Đề có thuộc tính `int a; int b;` (khai báo `a` trước `b`) nhưng constructor viết `: b(x), a(b + 1)`.',
            method: 'Nhận diện ngay **bẫy thứ tự Member Initializer List**: `a` khởi tạo TRƯỚC `b`, nên `a(b + 1)` đọc giá trị rác chưa khởi tạo của `b` → **Undefined Behavior**!',
            note: 'Luôn viết danh sách sau dấu `:` trùng khớp 100% thứ tự khai báo thuộc tính trong `class`.',
          },
          {
            signal: 'Đề bài trace output có trộn lẫn biến Global, Local `static`, biến Stack trong `{ ... }` và con trỏ `new` / `delete`.',
            method: 'Vẽ cột dòng thời gian: (1) Global tạo trước `main()`; (2) Stack tạo theo dòng lệnh và hủy LIFO khi gặp `}`; (3) Heap tạo tại `new` và hủy đúng tại `delete` (không `delete` = không hủy); (4) Local `static` tạo 1 lần ở lần gọi đầu tiên và hủy sau `main()` theo thứ tự ngược lại với Global.',
          },
          {
            signal: 'Đề cho constructor 1 tham số `explicit Box(int w)` rồi gọi `Box b = 5;` hoặc truyền `5` vào `void show(Box b)`.',
            method: 'Do có `explicit`, ép kiểu ngầm từ `int` sang `Box` bị **cấm** → báo lỗi biên dịch. Phải gọi tường minh `Box b(5);` hoặc `show(Box(5));`.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c1-ex4',
          title: 'Truy vết vòng đời đối tượng (Output Trace): Global, Local `static`, Stack & Heap',
          difficulty: 'medium',
          problem:
            'Cho chương trình C++17 dưới đây. Hãy dự đoán chính xác từng dòng kết quả xuất ra màn hình và giải thích thứ tự gọi Constructor / Destructor của từng đối tượng.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
#include <string>

class Tracer {
private:
    std::string name;
public:
    explicit Tracer(const std::string& n) : name(n) {
        std::cout << "+ Ctor " << name << "\\n";
    }
    ~Tracer() {
        std::cout << "- Dtor " << name << "\\n";
    }
};

Tracer g("Global");

void helper(int round) {
    static Tracer s("LocalStatic");
    Tracer local("HelperLocal_" + std::to_string(round));
}

int main() {
    std::cout << "=== Start main ===\\n";
    Tracer a("StackA");
    Tracer* h = new Tracer("HeapH");
    {
        Tracer b("BlockB");
        helper(1);
    }
    helper(2);
    delete h;
    std::cout << "=== End main ===\\n";
    return 0;
}`,
          },
          thinkingSteps: [
            'Trước khi `main()` chạy: đối tượng toàn cục `g("Global")` được khởi tạo đầu tiên → in `+ Ctor Global`.',
            'Trong `main()`: in `=== Start main ===`, tạo `a("StackA")`, tạo trên Heap `h("HeapH")`.',
            'Vào khối `{ ... }`: tạo `b("BlockB")`, gọi `helper(1)` → tạo `static s("LocalStatic")` (lần đầu duy nhất!) và `local("HelperLocal_1")`. Thoát `helper(1)` → hủy `HelperLocal_1` (KHÔNG hủy `LocalStatic`). Thoát khối `{ ... }` → hủy `BlockB`.',
            'Gọi `helper(2)`: `LocalStatic` đã tồn tại nên KHÔNG gọi ctor lại; chỉ tạo rồi hủy `HelperLocal_2`.',
            'Chạy `delete h;`: gọi ngay `~Tracer()` của `HeapH`. In `=== End main ===`.',
            'Thoát `main()`: hủy biến Stack `StackA`, sau đó kết thúc chương trình hủy các đối tượng thời gian sống tĩnh theo thứ tự LIFO: `LocalStatic` (tạo sau) hủy trước, rồi mới tới `Global` (tạo đầu tiên)!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `+ Ctor Global
=== Start main ===
+ Ctor StackA
+ Ctor HeapH
+ Ctor BlockB
+ Ctor LocalStatic
+ Ctor HelperLocal_1
- Dtor HelperLocal_1
- Dtor BlockB
+ Ctor HelperLocal_2
- Dtor HelperLocal_2
- Dtor HeapH
=== End main ===
- Dtor StackA
- Dtor LocalStatic
- Dtor Global`,
            },
            {
              type: 'table',
              title: 'Bảng truy vết những mốc dễ nhầm nhất',
              headers: ['Mốc thực thi', 'Hành vi chính xác', 'Lý do'],
              rows: [
                ['`helper(1)` vs `helper(2)`', '`LocalStatic` chỉ tạo ở lần 1, không tạo lại ở lần 2.', 'Biến cục bộ `static` có thời gian sống đến hết chương trình.'],
                ['Thoát `helper(1)` & `{}`', '`HelperLocal_1` hủy trước, `BlockB` hủy khi gặp `}`.', 'Đối tượng Stack hủy ngay khi ra khỏi block khai báo nó.'],
                ['`delete h;`', '`HeapH` hủy ngay trước `=== End main ===`.', 'Đối tượng Heap hủy tại đúng thời điểm gọi `delete`.'],
                ['Sau `return 0;`', '`StackA` → `LocalStatic` → `Global`.', 'Stack của `main` hủy trước; các đối tượng static/global hủy theo thứ tự ngược lúc khởi tạo (LIFO).'],
              ],
            },
          ],
          pitfalls: [
            'Nhầm tưởng `LocalStatic` bị hủy khi thoát hàm `helper(1)` hoặc tưởng `Global` hủy trước `LocalStatic` (thực tế `Global` tạo trước nên phải hủy SAU CÙNG).',
            'Nếu đề bỏ quên dòng `delete h;`, dòng `- Dtor HeapH` sẽ biến mất hoàn toàn (rò rỉ bộ nhớ trên Heap)!',
          ],
        },
        {
          id: 'csc10003-c1-ex5',
          title: 'Bẫy thứ tự Member Initializer List & Cài đặt đúng khi có phụ thuộc giữa thuộc tính',
          difficulty: 'medium',
          problem:
            'Một sinh viên khai báo lớp `Rectangle` với thứ tự `int m_area; int m_width; int m_height;` và viết constructor `Rectangle(int w, int h) : m_width(w), m_height(h), m_area(m_width * m_height) {}`. Hãy giải thích tại sao kết quả `m_area` bị **sai (giá trị rác)** và cách sửa dứt điểm bằng C++17.',
          thinkingSteps: [
            'Trong lớp `Rectangle`, `m_area` được khai báo **đầu tiên**, trước cả `m_width` và `m_height`.',
            'Theo chuẩn C++, trình biên dịch bỏ qua thứ tự viết sau dấu `:` mà khởi tạo theo thứ tự khai báo trong class: nó chạy `m_area(m_width * m_height)` TRƯỚC khi `m_width` và `m_height` được khởi tạo → đọc bộ nhớ rác (Undefined Behavior)!',
            'Cách sửa đúng: (1) Sắp xếp lại thứ tự khai báo trong class sao cho `m_width`, `m_height` đứng trước `m_area` (hoặc tốt hơn: tính `m_area(w * h)` trực tiếp từ tham số `w, h` thay vì phụ thuộc vào thuộc tính khác, hoặc tính động bằng hàm `area() const`).',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Phiên bản chuẩn C++17 (thứ tự khai báo khớp Initializer List & không cảnh báo -Wreorder)',
              language: 'cpp',
              code: `#include <iostream>

class Rectangle {
private:
    const int m_width;
    const int m_height;
    const int m_area; // Khai bao SAU m_width, m_height

public:
    Rectangle(int w, int h)
        : m_width(w), m_height(h), m_area(w * h) {}

    void print() const {
        std::cout << m_width << " x " << m_height << " = " << m_area << "\\n";
    }
};

int main() {
    Rectangle rect(4, 7);
    rect.print();
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `4 x 7 = 28`,
            },
          ],
          pitfalls: [
            'Đổi vị trí các biểu thức sau dấu `:` mà KHÔNG đổi vị trí khai báo thuộc tính trong `class`: lỗi đọc giá trị rác vẫn giữ nguyên!',
            'Bật cờ biên dịch `-Wall -Wextra` sẽ phát hiện ngay lỗi này qua cảnh báo `-Wreorder`.',
          ],
        },
        {
          id: 'csc10003-c1-ex6',
          title: 'Phân biệt Copy Constructor vs `operator=` và vai trò của `explicit`',
          difficulty: 'basic',
          problem:
            'Xét chương trình minh họa lớp `Box` có theo dõi từng lời gọi `Default Ctor`, `Param Ctor`, `Copy Ctor`, `operator=`. Hãy xác định từng lệnh trong `main()` kích hoạt hàm nào và giải thích điều gì xảy ra nếu ta cố viết `Box b5 = 20;` khi `Box(int)` có từ khóa `explicit`.',
          thinkingSteps: [
            '`Box b1;` gọi Default Constructor (chú ý không có cặp ngoặc `()`).',
            '`Box b2(10);` gọi `explicit` Parameterized Constructor.',
            '`Box b3 = b2;` đang **khai báo biến mới `b3`** từ `b2` → gọi **Copy Constructor**, KHÔNG gọi `operator=`.',
            '`b1 = b2;` là hai đối tượng đã tồn tại từ trước → gọi **Copy Assignment Operator (`operator=`)**.',
            '`Box b5 = 20;` là copy-initialization yêu cầu ép kiểu ngầm từ `int` sang `Box` → bị từ khóa `explicit` chặn ngay lúc biên dịch!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Chương trình C++17 kiểm chứng từng loại lời gọi',
              language: 'cpp',
              code: `#include <iostream>

class Box {
private:
    int size;
public:
    Box() : size(0) { std::cout << "Default Ctor\\n"; }
    explicit Box(int s) : size(s) { std::cout << "Param Ctor(" << size << ")\\n"; }
    Box(const Box& other) : size(other.size) { std::cout << "Copy Ctor(" << size << ")\\n"; }
    Box& operator=(const Box& other) {
        size = other.size;
        std::cout << "Copy Assign(" << size << ")\\n";
        return *this;
    }
};

void inspectByRef(const Box&) {
    std::cout << "Inside inspectByRef (no copy)\\n";
}

void inspectByVal(Box) {
    std::cout << "Inside inspectByVal\\n";
}

int main() {
    Box b1;          // Default Ctor
    Box b2(10);      // Param Ctor(10)
    Box b3 = b2;     // Copy Ctor(10) - KHONG phai operator=!
    b1 = b2;         // Copy Assign(10)
    inspectByRef(b3);// Khong sao chep
    inspectByVal(b2);// Copy Ctor(10) do truyen tham tri
    // Box b5 = 20;  // LOI BIEN DICH vi Box(int) co tu khoa explicit!
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Default Ctor
Param Ctor(10)
Copy Ctor(10)
Copy Assign(10)
Inside inspectByRef (no copy)
Copy Ctor(10)
Inside inspectByVal`,
            },
          ],
          pitfalls: [
            'Nhầm lẫn dòng `Box b3 = b2;` gọi `operator=`: thực chất luôn gọi Copy Constructor.',
            'Truyền đối tượng nặng theo giá trị (`void inspectByVal(Box)`) làm phát sinh Copy Constructor & Destructor không cần thiết; hãy luôn truyền `const Box&` nếu chỉ đọc.',
          ],
        },
      ],
      quickChecklist: [
        'Nhớ quy tắc Default Constructor ngầm biến mất ngay khi lớp có bất kỳ constructor tự định nghĩa nào.',
        'Liệt kê đủ 3 tình huống tự động gọi Copy Constructor và lý do tham số bắt buộc là `const T&`.',
        'Thuộc lòng 3 trường hợp bắt buộc dùng Member Initializer List (`const`, `&`, thành viên không có default ctor) và quy tắc khởi tạo theo thứ tự khai báo.',
        'Truy vết chính xác thứ tự Constructor / Destructor cho tổ hợp Global, Local `static`, Stack (LIFO) và Heap (`new`/`delete`).',
        'Biết cách dùng `explicit` chống ép kiểu ngầm và tránh bẫy Most Vexing Parse `T obj();`.',
      ],
      flashcards: [
        {
          id: 'csc10003-c1-fc6',
          question: 'Khi nào trình biên dịch C++ KHÔNG tự động sinh Default Constructor cho một lớp?',
          answer:
            'Ngay khi lớp đó đã khai báo tường minh **bất kỳ constructor nào khác** (kể cả parameterized constructor hoặc copy constructor). Khi đó muốn dùng `T obj;` phải tự khai báo thêm `T()` hoặc `T() = default;`.',
          tag: 'Constructor',
        },
        {
          id: 'csc10003-c1-fc7',
          question: '3 trường hợp nào BẮT BUỘC phải khởi tạo thuộc tính bằng Member Initializer List thay vì gán trong thân Constructor?',
          answer:
            '(1) Thuộc tính hằng `const`; (2) Thuộc tính tham chiếu `&`; (3) Thuộc tính là đối tượng thành viên của lớp khác không có Default Constructor.',
          tag: 'Initializer List',
        },
        {
          id: 'csc10003-c1-fc8',
          question: 'Thứ tự khởi tạo các thuộc tính trong Member Initializer List được quyết định bởi điều gì?',
          answer:
            'Luôn tuân theo **thứ tự khai báo các thuộc tính bên trong định nghĩa `class`**, hoàn toàn KHÔNG phụ thuộc vào thứ tự viết sau dấu `:`.',
          tag: 'Initializer List',
        },
        {
          id: 'csc10003-c1-fc9',
          question: 'Sự khác nhau giữa hai lệnh `Fraction f2 = f1;` và `f2 = f1;` là gì?',
          answer:
            '`Fraction f2 = f1;` tạo đối tượng mới nên gọi **Copy Constructor** `Fraction(const Fraction&)`. Còn `f2 = f1;` gán vào đối tượng `f2` đã tồn tại từ trước nên gọi **Copy Assignment Operator** `operator=`.',
          tag: 'Copy Ctor',
        },
        {
          id: 'csc10003-c1-fc10',
          question: 'Từ khóa `explicit` đặt trước constructor 1 tham số có tác dụng gì?',
          answer:
            'Ngăn chặn trình biên dịch thực hiện **ép kiểu ngầm (implicit conversion)** (ví dụ cấm viết `Array a = 5;` hay truyền `5` vào hàm nhận `const Array&`), buộc lập trình viên phải khởi tạo tường minh `Array a(5);`.',
          tag: 'Explicit',
        },
      ],
    },

    // =========================================================================
    // TOPIC 3: Lập trình Tổng quát với Template (Function & Class Template)
    // =========================================================================
    {
      id: 'CSC10003-c1-t3',
      title: 'Lập trình Tổng quát với Template (Function Template & Class Template)',
      summary:
        'Làm chủ Lập trình Tổng quát từ OOP-01, OOP-03, 01_General Programming và 03_Object Life Cycle: 3 cấp độ tham số hóa, mục tiêu của Template, cú pháp template <typename T>, cơ chế sinh mã tại compile-time (instantiation), Function Template kết hợp Function Pointer, Class Template MyArray<T> và liên hệ trực tiếp Câu 1a Đề thi CK CQ2022.',
      keywords: [
        'template',
        'lập trình tổng quát',
        'generic programming',
        'function template',
        'class template',
        'typename',
        'instantiation',
        'compile-time',
        'type deduction',
        'function pointer',
        'myarray',
        'cq2022',
        'swapval',
        'findmax',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Liên hệ trực tiếp Đề thi Cuối kỳ CQ2022 — Câu 1a (1.0 điểm)',
          content:
            '**Đề thi gốc CQ2022 (02/07/2024):** *"Mục tiêu của việc sử dụng template là gì? Hãy cho một ví dụ minh họa cài đặt và sử dụng function template."* — Để đạt trọn 1.0 điểm cần nêu đủ: (1) Tham số hóa kiểu dữ liệu (*Write once, use everywhere*), tái sử dụng mã & tránh lặp code; (2) An toàn kiểu (*Type Safety*) ở compile-time; (3) Viết đúng cú pháp `template <typename T>` và minh họa gọi hàm trên ít nhất 2 kiểu dữ liệu khác nhau (ví dụ `int` và `double`).',
        },
        {
          type: 'table',
          title: '1. Ba cấp độ Tham số hóa trong Lập trình Tổng quát (`OOP-01` Slides 10–16)',
          headers: ['Cấp độ', 'Kỹ thuật C++', 'Ý nghĩa', 'Ví dụ tiêu biểu'],
          rows: [
            [
              'Tham số hóa dữ liệu',
              'Tham số hàm thông thường',
              'Hàm xử lý được nhiều giá trị đầu vào khác nhau cùng 1 kiểu.',
              '`int add(int x, int y)` thay vì viết cứng `3 + 5`.',
            ],
            [
              'Tham số hóa kiểu dữ liệu',
              '**Function Template & Class Template**',
              'Hàm/lớp làm việc độc lập với kiểu dữ liệu (`int`, `double`, `string`, `Fraction`...).',
              '`template <typename T> T findMax(T a, T b);` và `MyArray<T>`.',
            ],
            [
              'Tham số hóa xử lý (hành vi)',
              '**Con trỏ hàm (Function Pointer)** / Lambda',
              'Truyền thuật toán so sánh/xử lý làm đối số để đổi hành vi lúc chạy.',
              '`sortArray(arr, n, ascending)` vs `sortArray(arr, n, descending)`.',
            ],
          ],
        },
        {
          type: 'bullets',
          title: '2. Mục tiêu & Cơ chế sinh mã (Compile-time Instantiation) của Template',
          items: [
            '**Mục tiêu cốt lõi (`03_Object Life Cycle` slide 21, `OOP-01` slide 12):**\n  • **Tái sử dụng mã nguồn (Code Reusability)** & **giảm lặp mã (Code Duplication Reduction)**: viết 1 khuôn mẫu duy nhất thay vì nạp chồng thủ công hàng loạt hàm/lớp giống hệt logic cho `int`, `double`, `PhanSo`.\n  • **An toàn kiểu (Type Safety):** Trình biên dịch kiểm tra chặt kiểu dữ liệu tại compile-time (an toàn hơn hẳn macro `#define` hay con trỏ `void*` trong C).\n  • **Hiệu năng tối đa (Zero Runtime Overhead):** Mã cụ thể được sinh ra ngay lúc biên dịch, không tốn chi phí tra cứu lúc chạy.',
            '**Cơ chế "Khuôn đúc" (Template Instantiation — `OOP-01` slide 13):** Bản thân định nghĩa `template <typename T>` **chưa sinh mã máy**. Khi chương trình gọi `swapVal(a, b)` với `int` hay khai báo `MyArray<Fraction>`, trình biên dịch sẽ tự động **"đúc" (instantiate)** ra một phiên bản hàm/lớp cụ thể bằng cách thay `T` bằng kiểu tương ứng tại **thời điểm biên dịch (compile-time)**.',
            '**Yêu cầu ngầm lên kiểu `T`:** Nếu thân template dùng phép so sánh `a < b`, phép cộng `a + b` hay xuất `os << x`, thì bất kỳ lớp tự định nghĩa nào truyền vào `T` (như `Fraction`) **bắt buộc phải nạp chồng toán tử đó**, nếu không trình biên dịch sẽ báo lỗi ngay tại dòng khởi tạo mẫu!',
          ],
        },
        {
          type: 'bullets',
          title: '3. Quy tắc cú pháp & Bẫy tổ chức file của Template (`01_General Programming` Slide 18)',
          items: [
            '**`typename` vs `class`:** Trong danh sách tham số kiểu (`template <typename T>` hay `template <class T>`), hai từ khóa `typename` và `class` hoàn toàn **tương đương** nhau.',
            '**Suy diễn kiểu (Type Deduction) ở Function Template:** Khi gọi `findMax(3, 7)`, compiler tự suy `T = int`. Nếu 2 đối số khác kiểu như `findMax(3, 4.5)`, compiler báo lỗi mơ hồ (*conflicting types `int` vs `double`*) — phải chỉ định tường minh `findMax<double>(3, 4.5)`.',
            '**Class Template bắt buộc chỉ định `<Type>` khi khai báo đối tượng** (trước C++17 CTAD): `MyArray<int> arr1(5);`, `MyArray<Fraction> arr2(3);`.',
            '**Định nghĩa phương thức Class Template bên ngoài lớp:** Bắt buộc lặp lại dòng `template <typename T>` phía trên mỗi hàm và dùng tên lớp kèm tham số mẫu `MyArray<T>::method(...)`.',
            '**QUY TẮC FILE QUAN TRỌNG:** Phần **cài đặt (implementation)** của Function Template và Class Template phải nằm **cùng file `.h` với phần khai báo** (hoặc cùng file chứa `main()`). Nếu tách cài đặt sang file `.cpp` riêng như lớp thông thường, compiler không thấy thân hàm lúc instantiate tại `main.cpp` → gây lỗi **Linker (`undefined reference`)**!',
          ],
        },
        {
          type: 'code',
          title: '4. Ví dụ chuẩn Function Template: `swapVal<T>`, `findMax<T>` và `findMaxInArray<T>`',
          language: 'cpp',
          code: `#include <iostream>
#include <string>

template <typename T>
void swapVal(T& a, T& b) {
    T temp = a;
    a = b;
    b = temp;
}

template <typename T>
T findMax(const T& a, const T& b) {
    return (a > b) ? a : b;
}

template <typename T>
T findMaxInArray(const T arr[], int n) {
    T best = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > best) {
            best = arr[i];
        }
    }
    return best;
}

int main() {
    int x = 10, y = 25;
    swapVal(x, y); // Suy dien tu dong T = int
    std::cout << "After swap int: " << x << ", " << y << "\\n";

    std::string s1 = "Alpha", s2 = "Omega";
    swapVal(s1, s2); // Suy dien tu dong T = std::string
    std::cout << "After swap string: " << s1 << ", " << s2 << "\\n";

    std::cout << "Max(int, double) = " << findMax<double>(3, 4.5) << "\\n"; // Chi dinh tuong minh

    double scores[] = { 7.5, 9.2, 8.4, 6.8 };
    std::cout << "Max score = " << findMaxInArray(scores, 4) << "\\n";
    return 0;
}`,
          content:
            'Cùng một khuôn mẫu `swapVal<T>` và `findMax<T>` hoạt động mượt mà cho `int`, `double`, `std::string` và cả các lớp người dùng định nghĩa có nạp chồng `operator>`.',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Template giống như "Khuôn đúc bánh" ở giai đoạn biên dịch',
            content:
              '[Gợi ý tư duy] Khi bạn viết `template <typename T> class MyArray`, bạn chưa tạo ra chiếc bánh (mã máy) nào cả — bạn mới chỉ chế tạo **cái khuôn**. Chỉ khi `main()` yêu cầu `MyArray<int>` và `MyArray<double>`, trình biên dịch mới đổ bột `int` và `double` vào khuôn để đúc ra **2 lớp độc lập hoàn toàn** (`MyArray_int` và `MyArray_double`). Đó cũng là lý do bạn phải để toàn bộ khuôn mẫu trong file `.h` để `main.cpp` nhìn thấy lúc đúc!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Đa hình tĩnh (Template — Compile-time) vs Đa hình động (`virtual` — Run-time)',
            content:
              '[Gợi ý tư duy] Template thực hiện **đa hình tại thời điểm biên dịch** (các kiểu khác nhau không cần cùng kế thừa 1 lớp cha, miễn là có đủ toán tử cần dùng, chạy nhanh tối đa không cần `vtable`). Ngược lại, `virtual` thực hiện **đa hình tại thời điểm chạy** (cho phép trộn nhiều loại đối tượng khác nhau vào chung một `vector<Shape*>`). Chọn đúng công cụ theo bài toán là dấu hiệu của tư duy thiết kế OOP chín chắn.',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Giải mã lỗi kinh điển trong `OOP-04` slide 4: `timMin(PhanSo p1, PhanSo p2)`',
            items: [
              'Xét khuôn mẫu `template <class T> T timMin(T a, T b) { return (a < b) ? a : b; }`.',
              'Khi gọi `timMin(3, 5)`: trình biên dịch đúc bản `T = int`; phép `a < b` hợp lệ sẵn trên kiểu `int` → biên dịch thành công.',
              'Khi gọi `timMin(p1, p2)` với `p1, p2` thuộc lớp `PhanSo`: trình biên dịch đúc bản `T = PhanSo` và kiểm tra biểu thức `a < b`. Nếu `PhanSo` **chưa nạp chồng `operator<`**, trình biên dịch lập tức báo lỗi `no match for operator<`!',
              'Kết luận: **Template + Operator Overloading** là cặp bài trùng giúp kiểu tự định nghĩa cư xử tự nhiên hệt như kiểu nguyên thủy trong C++.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề lý thuyết hỏi: *"Mục tiêu của việc sử dụng template là gì? Cho ví dụ Function Template."* (Đề thi CK CQ2022 Câu 1a).',
            method: 'Trả lời 3 ý sắc nét: (1) Tổng quát hóa độc lập kiểu dữ liệu / tái sử dụng mã giảm lặp code; (2) An toàn kiểu tại compile-time; (3) Cơ chế compile-time instantiation — kèm ví dụ ngắn gọn chuẩn xác `swapVal<T>` hoặc `findMax<T>` và hàm `main()` gọi thử ít nhất 2 kiểu.',
          },
          {
            signal: 'Đề gọi `add(5, 3.5)` trên `template <typename T> T add(T a, T b)` và hỏi có biên dịch được không.',
            method: 'Trả lời **LỖI BIÊN DỊCH** vì đối số 1 là `int`, đối số 2 là `double` → suy diễn `T` mâu thuẫn. Khắc phục: gọi tường minh `add<double>(5, 3.5)` hoặc dùng 2 tham số kiểu `template <typename T, typename U>`.',
          },
          {
            signal: 'Đề yêu cầu viết hàm sắp xếp tổng quát cho mảng kiểu bất kỳ VÀ đổi được tiêu chí tăng/giảm động lúc chạy (`01_General Programming` Exercise 1.3).',
            method: 'Kết hợp **Function Template + Con trỏ hàm**: `template <typename T> void sortArray(T arr[], int n, bool (*cmp)(const T&, const T&))`.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c1-ex7',
          title: 'Trả lời trọn điểm Câu 1a Đề thi CK CQ2022: Mục tiêu Template & Function Template',
          difficulty: 'basic',
          problem:
            '*(Trích đề thi Cuối kỳ LTHDT CQ2022 — Câu 1a, 1.0 điểm)*: Mục tiêu của việc sử dụng template là gì? Hãy cho một ví dụ minh họa cài đặt và sử dụng function template.',
          thinkingSteps: [
            'Chia câu trả lời thành 2 phần rõ ràng bám sát thang điểm: Phần 1 nêu mục tiêu (0.5đ) và Phần 2 viết code minh họa ngắn gọn, chuẩn cú pháp, có đủ cả phần khai báo/cài đặt lẫn lời gọi trong `main()` trên nhiều kiểu (0.5đ).',
            'Trong Phần 1 nhấn mạnh đủ các từ khóa chấm điểm: viết mã độc lập kiểu dữ liệu (Generic Programming), tái sử dụng mã nguồn, tránh trùng lặp mã (tránh nạp chồng lặp lại), kiểm tra an toàn kiểu tại thời điểm biên dịch (compile-time).',
            'Trong Phần 2 chọn ví dụ an toàn, khó sai nhất trong phòng thi không có máy tính: `findMax<T>(const T& a, const T& b)` gọi cho `int`, `double` và `std::string`.',
          ],
          solutionSteps: [
            {
              type: 'bullets',
              title: 'Phần 1 — Mục tiêu của Template (0.5 điểm)',
              items: [
                '**Tái sử dụng mã nguồn & giảm trùng lặp mã:** Cho phép viết một hàm hoặc một lớp tổng quát duy nhất hoạt động được với nhiều kiểu dữ liệu khác nhau (*Write once, use everywhere*), không cần viết nhiều bản nạp chồng giống hệt thuật toán cho `int`, `float`, `double`, `string` hay kiểu tự định nghĩa.',
                '**An toàn kiểu (Type Safety) & Hiệu năng:** Kiểu dữ liệu được trình biên dịch kiểm tra chặt và sinh mã cụ thể ngay tại **thời điểm biên dịch (compile-time instantiation)**, không tốn chi phí ép kiểu lúc chạy như `void*` và không tiềm ẩn lỗi thay thế văn bản như macro `#define`.',
                '**Dễ bảo trì & mở rộng:** Khi cần sửa thuật toán, chỉ phải cập nhật tại một khuôn mẫu duy nhất; tự động hỗ trợ cả các lớp mới định nghĩa về sau miễn là lớp đó cung cấp đủ các toán tử cần thiết (như `>`, `<`, `=`).',
              ],
            },
            {
              type: 'code',
              title: 'Phần 2 — Ví dụ cài đặt và sử dụng Function Template (0.5 điểm)',
              language: 'cpp',
              code: `#include <iostream>
#include <string>

// Cai dat Function Template tim gia tri lon hon giua hai phan tu kieu bat ky T
template <typename T>
T getMax(const T& a, const T& b) {
    return (a > b) ? a : b;
}

int main() {
    // 1. Su dung voi kieu int (suy dien tu dong T = int)
    std::cout << "Max(int): " << getMax(10, 25) << "\\n";

    // 2. Su dung voi kieu double (suy dien tu dong T = double)
    std::cout << "Max(double): " << getMax(3.14, 2.71) << "\\n";

    // 3. Su dung voi std::string (so sanh theo thu tu tu dien)
    std::cout << "Max(string): " << getMax(std::string("apple"), std::string("banana")) << "\\n";

    // 4. Chi dinh tuong minh kieu T khi 2 doi so khac kieu
    std::cout << "Max(explicit double): " << getMax<double>(7, 7.5) << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Max(int): 25
Max(double): 3.14
Max(string): banana
Max(explicit double): 7.5`,
            },
          ],
          pitfalls: [
            'Gọi `getMax("apple", "banana")` trực tiếp với chuỗi C-string `const char*`: phép `a > b` sẽ so sánh **địa chỉ con trỏ** chứ KHÔNG so sánh nội dung chuỗi! Phải ép sang `std::string` hoặc chuyên biệt hóa (*template specialization*).',
            'Quên truyền kiểu tường minh `<double>` khi viết `getMax(7, 7.5)` → lỗi biên dịch do xung đột suy diễn kiểu `int` và `double`.',
          ],
        },
        {
          id: 'csc10003-c1-ex8',
          title: 'Xây dựng Class Template `MyArray<T>` cài đặt ngoài lớp & dùng với `Fraction`',
          difficulty: 'medium',
          problem:
            'Dựa trên `OOP-03` Bài 3.4 & `03_Object Life Cycle` slide 22: Xây dựng lớp mẫu `MyArray<T>` quản lý mảng động các phần tử kiểu bất kỳ `T`, cài đặt phương thức **bên ngoài định nghĩa lớp** (gồm constructor, copy constructor, `operator=`, destructor, `getElement`, `findMax`) và kiểm thử với cả `int` lẫn lớp tự định nghĩa `Fraction`.',
          thinkingSteps: [
            'Mọi phương thức của `MyArray<T>` định nghĩa ngoài thân lớp phải có `template <typename T>` ở trên đầu và tên đầy đủ `MyArray<T>::tenHam(...)`.',
            'Vì `MyArray<T>` cấp phát động `T* m_data`, phải cài đủ **Bộ ba kinh điển (Big Three)** để tránh rò rỉ bộ nhớ và lỗi shallow copy.',
            'Hàm `findMax()` sử dụng toán tử `>` (hoặc `<`) trên `T`, do đó lớp `Fraction` truyền vào `MyArray<Fraction>` bắt buộc phải có default constructor `Fraction()` (để `new Fraction[n]` chạy được) và nạp chồng toán tử so sánh `operator>` cùng `operator<<` để in.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt hoàn chỉnh Class Template `MyArray<T>` và kiểm thử với `int` & `Fraction`',
              language: 'cpp',
              code: `#include <iostream>
#include <stdexcept>

template <typename T>
class MyArray {
private:
    int m_size;
    T* m_data;

public:
    explicit MyArray(int size = 0);
    MyArray(const MyArray<T>& other);
    MyArray<T>& operator=(const MyArray<T>& other);
    ~MyArray();

    int getSize() const;
    T& getElement(int index);
    const T& getElement(int index) const;
    T findMax() const;
};

template <typename T>
MyArray<T>::MyArray(int size) : m_size(size > 0 ? size : 0), m_data(nullptr) {
    if (m_size > 0) {
        m_data = new T[m_size](); // Khoi tao mac dinh cac phan tu
    }
}

template <typename T>
MyArray<T>::MyArray(const MyArray<T>& other) : m_size(other.m_size), m_data(nullptr) {
    if (m_size > 0) {
        m_data = new T[m_size];
        for (int i = 0; i < m_size; i++) {
            m_data[i] = other.m_data[i];
        }
    }
}

template <typename T>
MyArray<T>& MyArray<T>::operator=(const MyArray<T>& other) {
    if (this == &other) return *this;
    T* tmp = (other.m_size > 0) ? new T[other.m_size] : nullptr;
    for (int i = 0; i < other.m_size; i++) {
        tmp[i] = other.m_data[i];
    }
    delete[] m_data;
    m_data = tmp;
    m_size = other.m_size;
    return *this;
}

template <typename T>
MyArray<T>::~MyArray() {
    delete[] m_data;
}

template <typename T>
int MyArray<T>::getSize() const {
    return m_size;
}

template <typename T>
T& MyArray<T>::getElement(int index) {
    if (index < 0 || index >= m_size) throw std::out_of_range("Index out of range");
    return m_data[index];
}

template <typename T>
const T& MyArray<T>::getElement(int index) const {
    if (index < 0 || index >= m_size) throw std::out_of_range("Index out of range");
    return m_data[index];
}

template <typename T>
T MyArray<T>::findMax() const {
    if (m_size == 0) throw std::runtime_error("Empty array");
    T best = m_data[0];
    for (int i = 1; i < m_size; i++) {
        if (m_data[i] > best) {
            best = m_data[i];
        }
    }
    return best;
}

class Fraction {
private:
    int m_num;
    int m_denom;
public:
    Fraction(int num = 0, int denom = 1) : m_num(num), m_denom(denom == 0 ? 1 : denom) {
        if (m_denom < 0) { m_num = -m_num; m_denom = -m_denom; }
    }
    bool operator>(const Fraction& other) const {
        return static_cast<long long>(m_num) * other.m_denom >
               static_cast<long long>(other.m_num) * m_denom;
    }
    friend std::ostream& operator<<(std::ostream& os, const Fraction& f) {
        return os << f.m_num << "/" << f.m_denom;
    }
};

int main() {
    MyArray<int> a1(4);
    a1.getElement(0) = 12;
    a1.getElement(1) = 45;
    a1.getElement(2) = 9;
    a1.getElement(3) = 33;
    std::cout << "Max int = " << a1.findMax() << "\\n";

    MyArray<Fraction> a2(3);
    a2.getElement(0) = Fraction(1, 2);
    a2.getElement(1) = Fraction(5, 6);
    a2.getElement(2) = Fraction(3, 4);
    std::cout << "Max Fraction = " << a2.findMax() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Max int = 45
Max Fraction = 5/6`,
            },
          ],
          pitfalls: [
            'Quên `MyArray<T>::` (viết nhầm `MyArray::findMax()`) khi định nghĩa phương thức ngoài lớp → lỗi biên dịch.',
            'Kiểu `T` dùng trong `new T[m_size]` bắt buộc phải có **Default Constructor**; nếu lớp `Fraction` không có `Fraction()` mặc định thì `MyArray<Fraction>` sẽ không biên dịch được!',
            'Tách định nghĩa `MyArray<T>::...` sang file `MyArray.cpp` riêng biệt sẽ gây lỗi Linker `undefined reference`.',
          ],
        },
        {
          id: 'csc10003-c1-ex9',
          title: 'Kết hợp Function Template + Con trỏ hàm: Sắp xếp mảng kiểu bất kỳ theo tiêu chí động',
          difficulty: 'medium',
          problem:
            '*(Giải bài tập 1.3 trong `OOP-01` & `Exercise 1.3` trong `01_General Programming`)*: Viết một hàm sắp xếp tổng quát hoạt động trên mảng kiểu bất kỳ (`int`, `double`,...) và cho phép truyền tiêu chí sắp xếp **tăng dần** hoặc **giảm dần** thông qua con trỏ hàm.',
          thinkingSteps: [
            'Kết hợp 2 cấp độ tổng quát hóa: Tham số hóa kiểu (`template <typename T>`) + Tham số hóa xử lý (con trỏ hàm `bool (*shouldSwap)(const T&, const T&)`).',
            'Theo ghi chú ở `OOP-01` slide 16 & `01_General Programming` slide 22: khi dùng con trỏ hàm cùng Function Template, viết trực tiếp kiểu con trỏ hàm `bool (*cmp)(const T&, const T&)` trong danh sách tham số (hoặc dùng alias template `using`).',
            'Định nghĩa 2 khuôn mẫu hàm so sánh `isGreater<T>` (để sắp tăng) và `isLess<T>` (để sắp giảm), truyền trực tiếp khi gọi `sortArray`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt Function Template kết hợp Function Pointer (C++17)',
              language: 'cpp',
              code: `#include <iostream>

template <typename T>
bool isGreater(const T& a, const T& b) {
    return a > b;
}

template <typename T>
bool isLess(const T& a, const T& b) {
    return a < b;
}

template <typename T>
void sortArray(T arr[], int n, bool (*shouldSwap)(const T&, const T&)) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = i + 1; j < n; j++) {
            if (shouldSwap(arr[i], arr[j])) {
                T temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }
}

template <typename T>
void printArray(const T arr[], int n) {
    for (int i = 0; i < n; i++) {
        std::cout << arr[i] << (i + 1 < n ? " " : "\\n");
    }
}

int main() {
    int nums[] = { 5, 1, 8, 3, 2 };
    sortArray(nums, 5, isGreater<int>);
    std::cout << "Int ascending:  ";
    printArray(nums, 5);

    sortArray(nums, 5, isLess<int>);
    std::cout << "Int descending: ";
    printArray(nums, 5);

    double vals[] = { 2.5, 0.8, 4.1, 1.9 };
    sortArray(vals, 4, isGreater<double>);
    std::cout << "Double asc:     ";
    printArray(vals, 4);
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Int ascending:  1 2 3 5 8
Int descending: 8 5 3 2 1
Double asc:     0.8 1.9 2.5 4.1`,
            },
          ],
          pitfalls: [
            'Quên ghi `<int>` khi truyền tên function template làm con trỏ hàm (`sortArray(nums, 5, isGreater)` có thể gây lỗi suy diễn tham số mẫu trên một số ngữ cảnh phức tạp; viết rõ `isGreater<int>` luôn rõ ràng và an toàn).',
            'Nhầm lẫn điều kiện đổi chỗ: muốn sắp tăng dần thì đổi chỗ khi `arr[i] > arr[j]` (`isGreater`), không phải `<`.',
          ],
        },
      ],
      quickChecklist: [
        'Trả lời mạch lạc 3 mục tiêu của Template (tái sử dụng & giảm lặp mã, an toàn kiểu tại compile-time, độc lập kiểu dữ liệu — chuẩn Câu 1a CQ2022).',
        'Hiểu cơ chế Compile-time Instantiation ("khuôn đúc") và giải thích được vì sao phần cài đặt Template phải đặt cùng file `.h`.',
        'Viết thành thạo cả Function Template (`swapVal<T>`, `findMax<T>`) lẫn Class Template (`MyArray<T>` cài đặt ngoài lớp).',
        'Biết chỉ định tường minh `<Type>` khi đối số khác kiểu để tránh lỗi suy diễn kiểu mâu thuẫn.',
        'Biết kết hợp Function Template với Con trỏ hàm (`bool (*cmp)(const T&, const T&)`) để tham số hóa cả kiểu lẫn tiêu chí xử lý.',
      ],
      flashcards: [
        {
          id: 'csc10003-c1-fc11',
          question: 'Mục tiêu chính của việc sử dụng Template trong C++ là gì? (Câu 1a CK CQ2022)',
          answer:
            'Cho phép lập trình tổng quát (độc lập kiểu dữ liệu) để **tái sử dụng mã nguồn**, **giảm trùng lặp mã** thay vì nạp chồng lặp lại cho từng kiểu, đồng thời đảm bảo **an toàn kiểu (type safety)** và hiệu năng cao ngay tại **compile-time**.',
          tag: 'Template',
        },
        {
          id: 'csc10003-c1-fc12',
          question: 'Quá trình khởi tạo mẫu (Template Instantiation) diễn ra ở thời điểm nào?',
          answer:
            'Diễn ra tại **thời điểm biên dịch (compile-time)**. Trình biên dịch dựa trên kiểu dữ liệu cụ thể được truyền vào (vd `int`, `Fraction`) để "đúc" ra mã hàm/lớp tương ứng.',
          tag: 'Instantiation',
        },
        {
          id: 'csc10003-c1-fc13',
          question: 'Tại sao phần cài đặt (implementation) của Template không nên tách sang file `.cpp` riêng như lớp thông thường?',
          answer:
            'Vì trình biên dịch cần nhìn thấy **toàn bộ định nghĩa thân template** tại thời điểm biên dịch file gọi (`main.cpp`) để sinh mã cụ thể cho kiểu `T`. Tách sang `.cpp` riêng sẽ gây lỗi Linker (`undefined reference`).',
          tag: 'Header',
        },
        {
          id: 'csc10003-c1-fc14',
          question: 'Điều gì xảy ra khi gọi `add(3, 4.5)` đối với `template <typename T> T add(T a, T b)`?',
          answer:
            '**Lỗi biên dịch** do xung đột suy diễn kiểu (`T` vừa là `int`, vừa là `double`). Cách khắc phục: gọi tường minh `add<double>(3, 4.5)` hoặc khai báo 2 tham số kiểu `template <typename T, typename U>`.',
          tag: 'Type Deduction',
        },
        {
          id: 'csc10003-c1-fc15',
          question: 'Khi dùng lớp tự định nghĩa `Fraction` cho `MyArray<Fraction>::findMax()`, lớp `Fraction` phải đáp ứng điều kiện gì?',
          answer:
            'Phải hỗ trợ đúng các thao tác mà thân template sử dụng: có **Default Constructor** (nếu dùng `new T[n]`) và **nạp chồng toán tử so sánh** (`operator>` hoặc `operator<`) dùng trong `findMax()`.',
          tag: 'Class Template',
        },
      ],
    },
  ],
};
