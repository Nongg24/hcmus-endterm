import type { Chapter } from '../../types/exam';

export const csc10003Chapter2: Chapter = {
  id: 'CSC10003-c2',
  number: 2,
  title: 'Chương 2: Nạp chồng Toán tử (Operator Overloading) & Bộ Ba Kinh điển (The Big Three)',
  topics: [
    // =========================================================================
    // TOPIC 1: Nạp chồng Toán tử Số học, So sánh, Tăng/Giảm, Chỉ mục & Ép kiểu
    // =========================================================================
    {
      id: 'CSC10003-c2-t1',
      title: 'Nạp chồng Toán tử Số học, So sánh, Tăng/Giảm, Chỉ mục & Ép kiểu',
      summary:
        'Hệ thống toàn diện kỹ thuật nạp chồng toán tử từ OOP-04 và 04_Operator Overloading: hàm thành viên vs hàm toàn cục/friend, quy tắc "4 KHÔNG", danh sách 5 toán tử không thể nạp chồng, bảng quy ước chữ ký chuẩn (operator+, operator+=, operator==, operator<, tiền tố/hậu tố ++, operator[], operator double()) và bài toán mẫu Fraction / PhanSo.',
      keywords: [
        'operator overloading',
        'nạp chồng toán tử',
        'member operator',
        'non-member operator',
        'friend',
        'operator+',
        'operator+=',
        'operator==',
        'operator<',
        'operator++',
        'tiền tố',
        'hậu tố',
        'operator[]',
        'type cast',
        'ép kiểu',
        'fraction',
        'phanso',
        '4 không',
      ],
      coreTheory: [
        {
          type: 'bullets',
          title: '1. Bản chất, Quy tắc "4 KHÔNG" & 5 Toán tử KHÔNG nạp chồng được (`OOP-04` Slides 5–9)',
          items: [
            '**Hàm toán tử (Operator Function):** Là hàm đặc biệt có tên dạng `operator<ký hiệu>` cho phép kiểu do người dùng định nghĩa sử dụng trực tiếp các toán tử có sẵn của C++ (như `p1 + p2`, `p1 < p2`, `++p1`, `arr[i]`), giúp mã nguồn tự nhiên và tương thích với **Template** (`std::sort`, `findMax<T>`).',
            '**Quy tắc "4 KHÔNG" (`OOP-04` slide 9, `04_Operator Overloading` slide 9):**\n  1. **Không** thể tự sáng tạo ký hiệu toán tử mới (như `**`, `<>`, `@`).\n  2. **Không** thể nạp chồng lại toán tử cho thuần các kiểu cơ bản có sẵn (`int + int`); ít nhất một toán hạng phải là kiểu lớp/`enum` tự định nghĩa.\n  3. **Không** thể thay đổi **số ngôi (arity)** của toán tử (1 ngôi vẫn là 1 ngôi, 2 ngôi vẫn là 2 ngôi).\n  4. **Không** thể thay đổi **độ ưu tiên (precedence)** và **tính kết hợp (associativity)** của toán tử.',
            '**5 toán tử KHÔNG THỂ nạp chồng trong C++:**\n  • `::` (phân giải phạm vi — Scope Resolution)\n  • `.` (truy cập thành viên — Member Access)\n  • `.*` (truy cập con trỏ thành viên — Pointer-to-Member Access)\n  • `?:` (toán tử điều kiện 3 ngôi — Ternary Conditional)\n  • `sizeof` (kích thước kiểu/đối tượng) *(cùng các chỉ thị tiền xử lý `#`, `##` và `typeid`)*',
            '**4 toán tử BẮT BUỘC cài đặt là hàm thành viên (non-static member):** `=` (gán), `[]` (chỉ mục), `()` (gọi hàm), `->` (truy cập qua con trỏ) *(cùng toán tử ép kiểu `operator Type()`)*.',
          ],
        },
        {
          type: 'table',
          title: '2. So sánh Toán tử Thành viên (Member) vs Toán tử Toàn cục / `friend` (Non-member)',
          headers: ['Tiêu chí', 'Toán tử thuộc lớp (Member)', 'Toán tử độc lập / `friend` (Non-member)'],
          rows: [
            [
              'Số lượng tham số',
              'Bằng **ngôi toán tử - 1** (vì toán hạng trái ngầm là `*this`).\nVd: `Fraction operator+(const Fraction& rhs) const;`',
              'Bằng đúng **ngôi toán tử**.\nVd: `friend Fraction operator+(const Fraction& a, const Fraction& b);`',
            ],
            [
              'Ép kiểu ngầm cho toán hạng TRÁI',
              '**KHÔNG hỗ trợ**: `f + 2` biên dịch được (`f.operator+(Fraction(2))`), nhưng **`2 + f` báo lỗi** vì `2` không phải đối tượng `Fraction`!',
              '**HỖ TRỢ cả 2 vế**: cả `f + 2` và **`2 + f`** đều biên dịch sạch (nếu `Fraction(int)` không có `explicit`).',
            ],
            [
              'Khi nào nên / bắt buộc dùng',
              'Bắt buộc cho `=`, `[]`, `()`, `->`, ép kiểu `operator T()`. Khuyên dùng cho toán tử thay đổi `*this`: `+=`, `-=`, `*=`, `++`, `--`.',
              'Bắt buộc cho `<<`, `>>` (toán hạng trái là `ostream`/`istream`). Khuyên dùng cho toán tử 2 ngôi đối xứng: `+`, `-`, `*`, `/`, `==`, `!=`, `<`.',
            ],
          ],
        },
        {
          type: 'table',
          title: '3. Bảng Quy ước Chữ ký Chuẩn (Canonical Signatures) cho lớp `T`',
          headers: ['Nhóm toán tử', 'Chữ ký chuẩn khuyên dùng', 'Lý do thiết kế'],
          rows: [
            [
              'Số học 2 ngôi (`+`, `-`, `*`, `/`)',
              '`friend T operator+(const T& a, const T& b);`\nhoặc `T operator+(const T& rhs) const;`',
              'Không làm thay đổi toán hạng gốc; trả về **giá trị mới `T`** (không trả về `T&` của biến cục bộ!).',
            ],
            [
              'Gán kép (`+=`, `-=`, `*=`, `/=`)',
              '`T& operator+=(const T& rhs);`',
              'Thay đổi trực tiếp `*this` rồi `return *this;` để cho phép nối biểu thức `(a += b) += c`.',
            ],
            [
              'So sánh (`==`, `!=`, `<`, `>`, `<=`, `>=`)',
              '`friend bool operator==(const T& a, const T& b);`\n`friend bool operator<(const T& a, const T& b);`',
              'Trả về `bool`, không sửa đối tượng (`const`). Chỉ cần cài chuẩn `==` và `<`, 4 toán tử còn lại suy ra trực tiếp!',
            ],
            [
              'Tăng/Giảm tiền tố (`++obj`, `--obj`)',
              '`T& operator++();`',
              'Không tham số; tăng `*this` trước rồi `return *this;` (nhanh, không tạo bản sao tạm).',
            ],
            [
              'Tăng/Giảm hậu tố (`obj++`, `obj--`)',
              '`T operator++(int);`',
              'Tham số giả `int` để phân biệt; lưu `T old = *this;`, tăng `*this`, rồi `return old;` (trả về **giá trị**).',
            ],
            [
              'Chỉ mục mảng (`arr[i]`)',
              '`Elem& operator[](int i);`\n`const Elem& operator[](int i) const;`',
              'Viết đủ **cặp non-const & const**: bản thường cho phép gán `a[0] = 5;`, bản `const` cho phép đọc trên `const Array&`.',
            ],
            [
              'Ép kiểu (`(double)obj`, `static_cast<double>(obj)`)',
              '`explicit operator double() const;` *(hoặc bỏ `explicit` nếu muốn ép ngầm)*',
              'Không ghi kiểu trả về phía trước `operator`; luôn là member `const`. Dùng `explicit` (C++11) để tránh ép kiểu ngầm gây mơ hồ!',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Bẫy phòng thi: Tiền tố `++obj` vs Hậu tố `obj++` (`OOP-04` Slide 13, `04_Operator Overloading` Slide 15)',
          content:
            '• **Tiền tố (`++obj`):** `Fraction& operator++()` → thay đổi `*this` rồi `return *this;` (trả về tham chiếu `T&`).\n• **Hậu tố (`obj++`):** `Fraction operator++(int)` → lưu `Fraction temp = *this;`, tăng `*this`, rồi `return temp;` (trả về **giá trị `T`**). Tuyệt đối KHÔNG trả về `Fraction&` ở bản hậu tố vì `temp` là biến cục bộ sẽ bị hủy ngay khi thoát hàm (*dangling reference*)!',
        },
        {
          type: 'code',
          title: '4. Lớp `Fraction` chuẩn C++17: Đầy đủ `+`, `+=`, `==`, `<`, `++` tiền tố/hậu tố & ép kiểu `double`',
          language: 'cpp',
          code: `#include <cstdlib>
#include <iostream>
#include <numeric>
#include <stdexcept>

class Fraction {
private:
    int m_num;
    int m_denom;

    void normalize() {
        if (m_denom == 0) {
            throw std::invalid_argument("Denominator cannot be zero");
        }
        if (m_denom < 0) {
            m_num = -m_num;
            m_denom = -m_denom;
        }
        int g = std::gcd(std::abs(m_num), m_denom);
        if (g > 0) {
            m_num /= g;
            m_denom /= g;
        }
    }

public:
    // Cho phep chuyen ngam int -> Fraction de ho tro bieu thuc nhu (2 + f)
    Fraction(int num = 0, int denom = 1) : m_num(num), m_denom(denom) {
        normalize();
    }

    // Gan kep: member function tra ve tham chieu *this
    Fraction& operator+=(const Fraction& rhs) {
        m_num = m_num * rhs.m_denom + rhs.m_num * m_denom;
        m_denom = m_denom * rhs.m_denom;
        normalize();
        return *this;
    }

    // Cong 2 ngoi doi xung: non-member friend cai dat qua operator+=
    friend Fraction operator+(Fraction lhs, const Fraction& rhs) {
        lhs += rhs;
        return lhs;
    }

    // So sanh: non-member friend ho tro ca (2 == f) va (f == 2)
    friend bool operator==(const Fraction& a, const Fraction& b) {
        return a.m_num == b.m_num && a.m_denom == b.m_denom;
    }
    friend bool operator!=(const Fraction& a, const Fraction& b) { return !(a == b); }
    friend bool operator<(const Fraction& a, const Fraction& b) {
        return static_cast<long long>(a.m_num) * b.m_denom <
               static_cast<long long>(b.m_num) * a.m_denom;
    }
    friend bool operator>(const Fraction& a, const Fraction& b) { return b < a; }

    // Tien to ++f: tang truoc, tra ve tham chieu *this
    Fraction& operator++() {
        m_num += m_denom;
        normalize();
        return *this;
    }

    // Hau to f++: tham so gia int, luu ban cu, tang *this, tra ve gia tri cu
    Fraction operator++(int) {
        Fraction old = *this;
        ++(*this);
        return old;
    }

    // Toan tu ep kieu sang double (explicit tranh mo ho voi operator+)
    explicit operator double() const {
        return static_cast<double>(m_num) / m_denom;
    }

    friend std::ostream& operator<<(std::ostream& os, const Fraction& f) {
        return os << f.m_num << "/" << f.m_denom;
    }
};

int main() {
    Fraction a(1, 2), b(1, 3);
    Fraction c = a + b;
    Fraction d = 2 + a; // Hoat dong nho operator+ la non-member friend!
    Fraction before = a++;
    Fraction after = ++b;

    std::cout << "c = " << c << ", d = " << d << "\\n";
    std::cout << "before = " << before << ", a = " << a << "\\n";
    std::cout << "after = " << after << ", b = " << b << "\\n";
    std::cout << "double(d) = " << static_cast<double>(d) << "\\n";
    return 0;
}`,
          content:
            'Chú ý `explicit operator double() const`: nếu bỏ `explicit` mà đồng thời cho phép `Fraction(int)` ngầm thì biểu thức `2 + a` sẽ bị lỗi **mơ hồ (ambiguous)** vì trình biên dịch phân vân giữa `Fraction(2) + a` và `2 + double(a)`!',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Tại sao `f + 2` biên dịch được với member operator, còn `2 + f` lại lỗi?',
            content:
              '[Gợi ý tư duy] Toán tử thành viên `Fraction::operator+(const Fraction&)` biến `f + 2` thành `f.operator+(Fraction(2))` — trình biên dịch chỉ ép kiểu ngầm cho **tham số**, KHÔNG ép kiểu ngầm cho đối tượng gọi (`*this`). Do đó `2 + f` tương đương `2.operator+(f)` và thất bại ngay lập tức! Ngược lại, hàm toàn cục `friend Fraction operator+(const Fraction&, const Fraction&)` xem cả 2 vế đều là tham số nên `operator+(Fraction(2), f)` biên dịch trơn tru!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Tại sao `operator[]` phải viết thành cặp `T&` và `const T& const`?',
            content:
              '[Gợi ý tư duy] Nếu chỉ viết `int operator[](int i)` (trả về giá trị), bạn chỉ đọc được `x = arr[0];` mà không gán được `arr[0] = 5;`. Do đó cần trả về **tham chiếu `int&`**. Nhưng nếu chỉ viết bản non-const `int& operator[](int i)`, thì khi truyền `const MyArray& a` vào hàm in mảng, lệnh `a[i]` sẽ bị lỗi biên dịch vì không gọi được hàm non-const trên đối tượng `const` → bắt buộc bổ sung thêm bản quá tải `const int& operator[](int i) const`!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Nguyên tắc cài đặt tối giản (DRY) cho họ toán tử số học và so sánh',
            items: [
              '**Họ số học:** Cài logic chính trong **`operator+=`** (thành viên), sau đó cài `operator+` chỉ trong 2 dòng bằng cách gọi `lhs += rhs; return lhs;` — đảm bảo `+` và `+=` luôn nhất quán 100% logic rút gọn/chuẩn hóa!',
              '**Họ so sánh:** Chỉ cần cài chính xác 2 hạt nhân là **`operator==`** và **`operator<`**; bốn toán tử còn lại suy ra tức thì: `a != b` là `!(a == b)`, `a > b` là `b < a`, `a <= b` là `!(b < a)`, `a >= b` là `!(a < b)`.',
              '**Hậu tố gọi lại tiền tố:** Trong `operator++(int)`, chỉ cần lưu `T old = *this;`, gọi `++(*this);` rồi `return old;` — không bao giờ phải chép lặp lại logic tăng giá trị!',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Câu hỏi lý thuyết/trắc nghiệm hỏi toán tử nào KHÔNG thể nạp chồng trong C++.',
            method: 'Nhớ nhanh bộ 5: **`::`, `.`, `.*`, `?:`, `sizeof`** (và nhớ bộ 4 bắt buộc là member: **`=`, `[]`, `()`, `->`**).',
          },
          {
            signal: 'Đề yêu cầu dùng `std::sort(vec.begin(), vec.end())` trên mảng/vector các đối tượng tự định nghĩa (như `Fraction`, `Date`, `Mobile`).',
            method: 'Chỉ cần nạp chồng **`operator<`** với tham số `const T&` (và đánh dấu `const` nếu là hàm thành viên).',
            note: 'Với `Fraction`, tránh tràn số khi nhân chéo bằng cách ép sang `long long`: `(long long)a.num * b.denom < (long long)b.num * a.denom` (và luôn giữ mẫu số dương!).',
          },
          {
            signal: 'Đề yêu cầu vừa có `Fraction(int)` chuyển ngầm vừa có toán tử ép kiểu `operator double()`.',
            method: 'Bắt buộc gắn `explicit` cho `operator double() const` (hoặc cho `Fraction(int)`) để ngăn lỗi **ambiguous overload** khi viết `f + 2` hay `2 + f`.',
          },
          {
            signal: 'Đề cho lớp `Array` yêu cầu nối mảng `{1,2,3} + {4,5} = {1,2,3,4,5}` và truy cập `arr[i]` (`04_Operator Overloading` Exercise 4.2).',
            method: 'Cài `operator+` trả về đối tượng `Array` mới có kích thước `n1 + n2`, cài `operator+=` cập nhật `*this`, và cặp `operator[]` kiểm tra biên `0 <= i < size`.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c2-ex1',
          title: 'Kiểm thử toàn diện `Fraction`: Giao hoán `2 + f`, `std::sort` và Tiền tố/Hậu tố',
          difficulty: 'medium',
          problem:
            'Mở rộng lớp `Fraction` (chuẩn hóa mẫu dương và tự rút gọn) hỗ trợ biểu thức hỗn hợp `2 + f`, sắp xếp tăng dần một `std::vector<Fraction>` bằng `std::sort`, và tính giá trị biểu thức kết hợp `++a` và `b++`. Kiểm chứng đầu ra chính xác.',
          thinkingSteps: [
            String.raw`Chuẩn hóa mẫu số dương trong ` + '`normalize()`' + String.raw` là điều kiện bắt buộc để phép so sánh nhân chéo $a/b < c/d \iff a \cdot d < c \cdot b$ luôn đúng dấu!`,
            'Dùng `friend Fraction operator+(Fraction lhs, const Fraction& rhs)` để hỗ trợ cả `a + 2` và `2 + a`.',
            'Dùng `friend bool operator<(const Fraction& a, const Fraction& b)` để `std::sort` hoạt động trực tiếp trên `std::vector<Fraction>`.',
            'Theo dõi kỹ `b++`: trả về giá trị TRƯỚC khi cộng 1, còn `++a` trả về giá trị SAU khi cộng 1.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Chương trình C++17 kiểm thử `Fraction` với `std::sort` và biểu thức toán tử',
              language: 'cpp',
              code: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <vector>

class Fraction {
private:
    int m_num;
    int m_denom;

    void normalize() {
        if (m_denom == 0) m_denom = 1;
        if (m_denom < 0) {
            m_num = -m_num;
            m_denom = -m_denom;
        }
        int g = std::gcd(std::abs(m_num), m_denom);
        if (g > 0) {
            m_num /= g;
            m_denom /= g;
        }
    }

public:
    Fraction(int num = 0, int denom = 1) : m_num(num), m_denom(denom) {
        normalize();
    }

    Fraction& operator+=(const Fraction& rhs) {
        m_num = m_num * rhs.m_denom + rhs.m_num * m_denom;
        m_denom *= rhs.m_denom;
        normalize();
        return *this;
    }

    friend Fraction operator+(Fraction lhs, const Fraction& rhs) {
        lhs += rhs;
        return lhs;
    }

    friend bool operator<(const Fraction& a, const Fraction& b) {
        return static_cast<long long>(a.m_num) * b.m_denom <
               static_cast<long long>(b.m_num) * a.m_denom;
    }

    Fraction& operator++() {
        m_num += m_denom;
        normalize();
        return *this;
    }

    Fraction operator++(int) {
        Fraction old = *this;
        ++(*this);
        return old;
    }

    explicit operator double() const {
        return static_cast<double>(m_num) / m_denom;
    }

    friend std::ostream& operator<<(std::ostream& os, const Fraction& f) {
        return os << f.m_num << "/" << f.m_denom;
    }
};

int main() {
    std::vector<Fraction> list = { Fraction(3, 4), Fraction(-2, -4), Fraction(1, -3), Fraction(5, 6) };
    std::sort(list.begin(), list.end());

    std::cout << "Sorted: ";
    for (size_t i = 0; i < list.size(); i++) {
        std::cout << list[i] << (i + 1 < list.size() ? ", " : "\\n");
    }

    Fraction a(1, 2), b(2, 3);
    Fraction sum1 = 2 + a;
    Fraction x = ++a; // a thanh 3/2, x = 3/2
    Fraction y = b++; // y = 2/3, b thanh 5/3

    std::cout << "2 + 1/2 = " << sum1 << " (" << static_cast<double>(sum1) << ")\\n";
    std::cout << "x = " << x << ", a = " << a << "\\n";
    std::cout << "y = " << y << ", b = " << b << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `Sorted: -1/3, 1/2, 3/4, 5/6
2 + 1/2 = 5/2 (2.5)
x = 3/2, a = 3/2
y = 2/3, b = 5/3`,
            },
          ],
          pitfalls: [
            'Quên chuẩn hóa dấu mẫu số (`Fraction(1, -3)`): nếu để `m_denom < 0`, bất đẳng thức nhân chéo `a.num * b.denom < b.num * a.denom` sẽ bị **đảo chiều sai hoàn toàn**!',
            'Bỏ `explicit` ở `operator double()` khiến câu lệnh `2 + a` báo lỗi biên dịch `ambiguous overload for operator+`.',
          ],
        },
        {
          id: 'csc10003-c2-ex2',
          title: 'Cài đặt cặp `operator[]` (`const`/`non-const`) và `operator+` nối mảng (`Exercise 4.2`)',
          difficulty: 'medium',
          problem:
            'Dựa trên `Exercise 4.2` trong `04_Operator Overloading.pdf`: Xây dựng lớp `IntList` (quản lý mảng số nguyên) có toán tử nối mảng `+` (`{1,2,3} + {4,5} = {1,2,3,4,5}`), gán nối `+=`, và cặp toán tử chỉ mục `operator[]` hỗ trợ cả ghi trên đối tượng thường lẫn đọc an toàn trên đối tượng `const` (ném `std::out_of_range` nếu chỉ số vượt biên).',
          thinkingSteps: [
            'Cài đặt hai phiên bản nạp chồng của `operator[]`: `int& operator[](int idx)` (đọc/ghi) và `const int& operator[](int idx) const` (đọc trên `const IntList&`).',
            'Kiểm tra biên `idx < 0 || idx >= m_size` và ném `std::out_of_range` để tránh truy cập ngoài mảng.',
            'Cài `operator+=` để nối thêm phần tử của `rhs` (chú ý xử lý an toàn trường hợp tự nối `a += a` bằng cách cấp phát mảng mới trước khi hủy cũ!), rồi cài `operator+` gọn gàng dựa trên `operator+=`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt hoàn chỉnh `IntList` với `operator[]`, `operator+` và `operator+=` (C++17)',
              language: 'cpp',
              code: `#include <initializer_list>
#include <iostream>
#include <stdexcept>

class IntList {
private:
    int m_size;
    int* m_data;

public:
    IntList() : m_size(0), m_data(nullptr) {}

    IntList(std::initializer_list<int> init)
        : m_size(static_cast<int>(init.size())),
          m_data(m_size > 0 ? new int[m_size] : nullptr) {
        int i = 0;
        for (int v : init) m_data[i++] = v;
    }

    IntList(const IntList& other)
        : m_size(other.m_size),
          m_data(m_size > 0 ? new int[m_size] : nullptr) {
        for (int i = 0; i < m_size; i++) m_data[i] = other.m_data[i];
    }

    IntList& operator=(const IntList& other) {
        if (this == &other) return *this;
        int* tmp = (other.m_size > 0) ? new int[other.m_size] : nullptr;
        for (int i = 0; i < other.m_size; i++) tmp[i] = other.m_data[i];
        delete[] m_data;
        m_data = tmp;
        m_size = other.m_size;
        return *this;
    }

    ~IntList() { delete[] m_data; }

    int size() const { return m_size; }

    // Ban non-const: cho phep ghi a[i] = x
    int& operator[](int idx) {
        if (idx < 0 || idx >= m_size) throw std::out_of_range("Index out of range");
        return m_data[idx];
    }

    // Ban const: cho phep doc tren doi tuong const
    const int& operator[](int idx) const {
        if (idx < 0 || idx >= m_size) throw std::out_of_range("Index out of range");
        return m_data[idx];
    }

    IntList& operator+=(const IntList& rhs) {
        if (rhs.m_size == 0) return *this;
        int newSize = m_size + rhs.m_size;
        int* tmp = new int[newSize]; // Cap phat moi truoc -> an toan ca khi a += a!
        for (int i = 0; i < m_size; i++) tmp[i] = m_data[i];
        for (int j = 0; j < rhs.m_size; j++) tmp[m_size + j] = rhs.m_data[j];
        delete[] m_data;
        m_data = tmp;
        m_size = newSize;
        return *this;
    }

    friend IntList operator+(IntList lhs, const IntList& rhs) {
        lhs += rhs;
        return lhs;
    }
};

void printConstList(const IntList& list) {
    std::cout << "{";
    for (int i = 0; i < list.size(); i++) {
        std::cout << list[i] << (i + 1 < list.size() ? ", " : ""); // Goi ban const operator[]
    }
    std::cout << "}\\n";
}

int main() {
    IntList a = { 1, 2, 3 };
    IntList b = { 4, 5 };
    IntList c = a + b;
    c[0] = 99; // Goi ban non-const operator[]

    std::cout << "a = "; printConstList(a);
    std::cout << "c = "; printConstList(c);

    try {
        std::cout << c[10] << "\\n";
    } catch (const std::out_of_range& ex) {
        std::cout << "Caught: " << ex.what() << "\\n";
    }
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `a = {1, 2, 3}
c = {99, 2, 3, 4, 5}
Caught: Index out of range`,
            },
          ],
          pitfalls: [
            'Chỉ cài `int& operator[](int)` mà quên bản `const int& operator[](int) const`: hàm `printConstList(const IntList& list)` sẽ báo lỗi biên dịch ngay ở biểu thức `list[i]`.',
            'Trong `operator+=`, nếu gọi `delete[] m_data` trước khi chép `rhs.m_data`, lệnh tự nối `a += a;` sẽ đọc vào vùng nhớ vừa giải phóng!',
          ],
        },
        {
          id: 'csc10003-c2-ex3',
          title: 'Truy vết biểu thức nối chuỗi `++++x` vs `x++` và lý do trả về `T&` vs `T`',
          difficulty: 'basic',
          problem:
            'Xét lớp `Counter` có nạp chồng `Counter& operator++()` (tiền tố) và `Counter operator++(int)` (hậu tố). Hãy truy vết kết quả đoạn code dưới đây và giải thích tại sao `(++c) += 5;` hợp lệ còn `(c++) += 5;` không nên dùng / bị chặn nếu trả về `const Counter`.',
          thinkingSteps: [
            '`++c` trả về tham chiếu lvalue (`Counter&`) trỏ trực tiếp vào chính biến `c` đã tăng, nên `++++c` tăng `c` hai lần liên tiếp và `(++c) += 5` cộng thêm `5` vào chính `c`!',
            '`c++` tạo một bản sao cục bộ `old` lưu giá trị trước khi tăng, tăng `c`, rồi trả về **bản sao tạm (rvalue)** `old`. Nếu ai đó cộng thêm vào `c++`, phép cộng tác động lên bản sao tạm (sắp biến mất) chứ KHÔNG tác động lên `c`!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Chương trình C++17 kiểm chứng `++c`, `++++c` và `c++`',
              language: 'cpp',
              code: `#include <iostream>

class Counter {
private:
    int m_val;
public:
    explicit Counter(int v = 0) : m_val(v) {}

    Counter& operator++() {
        ++m_val;
        return *this;
    }

    const Counter operator++(int) { // Tra ve const T chan luon bieu thuc vo nghia (c++) += 5
        Counter old = *this;
        ++m_val;
        return old;
    }

    Counter& operator+=(int delta) {
        m_val += delta;
        return *this;
    }

    int value() const { return m_val; }
};

int main() {
    Counter c(10);
    Counter prev = c++; // prev = 10, c = 11
    ++++c;              // c = 13
    (++c) += 5;         // c tang len 14 roi cong 5 -> 19

    std::cout << "prev = " << prev.value() << ", c = " << c.value() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `prev = 10, c = 19`,
            },
          ],
          pitfalls: [
            'Viết sai `Counter& operator++(int)` trả về tham chiếu tới biến cục bộ `old` → trình biên dịch cảnh báo `-Wreturn-local-addr` và gây **Undefined Behavior** lúc chạy.',
            'Quên tham số giả `int` ở hậu tố khiến trình biên dịch báo lỗi định nghĩa trùng hàm `operator++()`.',
          ],
        },
      ],
      quickChecklist: [
        'Thuộc lòng quy tắc "4 KHÔNG" và danh sách 5 toán tử không thể nạp chồng (`::`, `.`, `.*`, `?:`, `sizeof`).',
        'Phân biệt chính xác khi nào dùng hàm thành viên (`=`, `[]`, `()`, `->`, `+=`, `++`, ép kiểu) vs hàm toàn cục `friend` (`<<`, `>>`, `+`, `==`, `<`).',
        'Viết đúng chữ ký và cài đặt `T& operator++()` (tiền tố) vs `T operator++(int)` (hậu tố).',
        'Cài đủ cặp `T& operator[](int)` và `const T& operator[](int) const` cho lớp mảng/danh sách.',
        'Biết cách gắn `explicit` cho toán tử ép kiểu `operator double() const` để tránh xung đột mơ hồ.',
      ],
      flashcards: [
        {
          id: 'csc10003-c2-fc1',
          question: 'Liệt kê 5 toán tử KHÔNG THỂ nạp chồng trong C++.',
          answer:
            '`::` (phân giải phạm vi), `.` (truy cập thành viên), `.*` (truy cập con trỏ thành viên), `?:` (toán tử 3 ngôi điều kiện), và `sizeof` (cùng chỉ thị tiền xử lý `#`, `##` và `typeid`).',
          tag: 'Rules',
        },
        {
          id: 'csc10003-c2-fc2',
          question: '4 toán tử nào trong C++ BẮT BUỘC phải nạp chồng dưới dạng hàm thành viên (không được viết dạng hàm toàn cục)?',
          answer:
            'Toán tử gán `=`, toán tử chỉ mục mảng `[]`, toán tử gọi hàm `()`, và toán tử truy cập qua con trỏ `->` (cùng các toán tử ép kiểu `operator Type()`).',
          tag: 'Member Only',
        },
        {
          id: 'csc10003-c2-fc3',
          question: 'Làm sao C++ phân biệt `operator++` tiền tố (`++obj`) và hậu tố (`obj++`), và kiểu trả về của chúng khác nhau thế nào?',
          answer:
            'Tiền tố **không có tham số** và trả về **tham chiếu `T&`** (`return *this;`). Hậu tố có **tham số giả `int`** (`operator++(int)`) và trả về **giá trị `T`** (bản sao lưu trước khi tăng).',
          tag: 'Increment',
        },
        {
          id: 'csc10003-c2-fc4',
          question: 'Tại sao nên nạp chồng `operator+` cho `Fraction` dạng hàm toàn cục `friend` thay vì hàm thành viên?',
          answer:
            'Vì hàm toàn cục cho phép ép kiểu ngầm cho **cả hai toán hạng**, giúp cả `frac + 2` lẫn **`2 + frac`** đều biên dịch được (hàm thành viên chỉ cho phép `frac + 2`, còn `2 + frac` báo lỗi).',
          tag: 'Symmetry',
        },
        {
          id: 'csc10003-c2-fc5',
          question: 'Tại sao cài đặt `operator[]` thường gồm cả 2 phiên bản non-const và `const`?',
          answer:
            'Bản `T& operator[](int)` cho phép vừa đọc vừa **gán ghi** (`a[0] = 5;`); còn bản `const T& operator[](int) const` cho phép **đọc** phần tử khi đối tượng được truyền dưới dạng hằng `const MyArray&`.',
          tag: 'Subscript',
        },
      ],
    },

    // =========================================================================
    // TOPIC 2: Toán tử Nhập/Xuất Dòng (operator>>, operator<<) & Chuỗi/Ngày tháng
    // =========================================================================
    {
      id: 'CSC10003-c2-t2',
      title: 'Toán tử Nhập/Xuất Dòng (operator>>, operator<<) & Xử lý Chuỗi/Ngày tháng',
      summary:
        'Chuyên sâu kỹ thuật nạp chồng toán tử dòng theo OOP-04 (slides 15–16), 04_Operator Overloading (slides 17–18) và Câu 1 Đề thi CK CQ2021 (lớp Date & Mobile): lý do bắt buộc dùng hàm toàn cục friend, trả về istream&/ostream& để nối chuỗi, quy tắc const T& vs T&, và xử lý bộ đệm dòng getline/ws chống trôi lệnh.',
      keywords: [
        'operator<<',
        'operator>>',
        'ostream',
        'istream',
        'friend',
        'chaining',
        'nối chuỗi',
        'getline',
        'ws',
        'buffer',
        'trôi lệnh',
        'date',
        'mobile',
        'cq2021',
        'iomanip',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Dạng bài hay ra thi (Câu 1 Đề thi CK CQ2021 — 2.0 điểm)',
          content:
            'Câu 1 đề thi CK CQ2021 yêu cầu khai báo lớp **`Mobile`** (`code`, `name`, `brand`, `manufacturingDate`), cài đặt **`operator>>`**, **`operator<<`** và phương thức so sánh 2 điện thoại theo ngày sản xuất. Nắm chắc chữ ký chuẩn và kỹ thuật xử lý bộ đệm chuỗi/ngày tháng giúp bạn ăn trọn 2.0 điểm phần này trong chưa đầy 10 phút!',
        },
        {
          type: 'bullets',
          title: '1. Bốn nguyên tắc vàng của `operator<<` và `operator>>` (`OOP-04` Slides 15–16)',
          items: [
            '**Tại sao BẮT BUỘC là hàm toàn cục (non-member), thường khai báo `friend`?** Trong biểu thức `std::cout << obj;`, toán hạng bên trái là đối tượng `std::ostream` (`cout`), không phải lớp của ta. Ta không thể chỉnh sửa thư viện chuẩn `std::ostream` để nhét thêm phương thức `operator<<(const Mobile&)`. Nếu viết thành hàm thành viên của `Mobile`, cú pháp gọi sẽ bị đảo ngược kỳ quặc thành `obj << std::cout;`!',
            '**Tại sao BẮT BUỘC trả về tham chiếu `ostream&` / `istream&`?**\n  1. Các lớp dòng `std::ostream` và `std::istream` **cấm sao chép** (*copy constructor bị xóa*) — trả về theo giá trị sẽ **lỗi biên dịch ngay lập tức**!\n  2. Trả về chính tham chiếu dòng (`return os;` / `return is;`) cho phép **nối chuỗi (chaining)** tự nhiên: `std::cout << a << " | " << b << "\\n";` và `std::cin >> a >> b;`.',
            '**Quy tắc `const` ở tham số thứ hai:**\n  • `operator<<` nhận **`const T& obj`** (chỉ đọc) → cho phép xuất cả đối tượng hằng `const Mobile&` lẫn **đối tượng tạm/rvalue** như `std::cout << (f1 + f2);`.\n  • `operator>>` nhận **`T& obj`** (KHÔNG có `const`) vì hàm phải ghi dữ liệu vừa đọc vào các thuộc tính của `obj`.',
            '**Tính tổng quát cho mọi luồng (Stream Agnostic):** Vì tham số là lớp cơ sở `std::ostream&` / `std::istream&`, một cài đặt duy nhất hoạt động đồng thời cho bàn phím/màn hình (`cin`/`cout`), tập tin (`ifstream`/`ofstream`) và chuỗi bộ nhớ (`istringstream`/`ostringstream`). Vì vậy **không nên cứng nhắc gọi `std::cin` / `std::cout`** bên trong thân hàm mà luôn dùng đúng biến `is` / `os`!',
          ],
        },
        {
          type: 'table',
          title: '2. Bảng đối chiếu chữ ký chuẩn `operator<<` vs `operator>>`',
          headers: ['Thành phần', 'Toán tử Xuất (`operator<<`)', 'Toán tử Nhập (`operator>>`)'],
          rows: [
            ['Khai báo trong lớp', '`friend std::ostream& operator<<(std::ostream& os, const T& obj);`', '`friend std::istream& operator>>(std::istream& is, T& obj);`'],
            ['Định nghĩa ngoài lớp', '`std::ostream& operator<<(std::ostream& os, const T& obj) { ... return os; }`', '`std::istream& operator>>(std::istream& is, T& obj) { ... return is; }`'],
            ['Tham số 1 (trái)', '`std::ostream& os` (KHÔNG `const` vì việc ghi làm đổi trạng thái stream)', '`std::istream& is` (KHÔNG `const` vì việc đọc làm đổi vị trí con trỏ đọc)'],
            ['Tham số 2 (phải)', '`const T& obj` (**CÓ `const`**)', '`T& obj` (**KHÔNG `const`**)'],
            ['Lỗi cú pháp hay gặp', 'Lặp lại `friend` hoặc viết `T::operator<<` ở ngoài lớp; quên `const` ở `obj`.', 'Quên trả về `return is;`; quên xử lý `\\n` thừa trước `std::getline`.'],
          ],
        },
        {
          type: 'bullets',
          title: '3. Kỹ thuật xử lý Bộ đệm (Buffer), `std::getline` & Lớp `Date` chống trôi lệnh',
          items: [
            '**Nguyên nhân lỗi "trôi lệnh" kinh điển:** Toán tử trích xuất có định dạng `is >> x` dừng lại ngay trước ký tự xuống dòng `\'\\n\'` và **để nguyên `\'\\n\'` trong bộ đệm**. Nếu lệnh tiếp theo là `std::getline(is, name)`, nó lập tức gặp `\'\\n\'` và trả về chuỗi rỗng `""` mà không chờ nhập!',
            '**Giải pháp tối ưu chuẩn C++17 — `std::getline(is >> std::ws, str)`:** Bộ thao tác `std::ws` (trong `<istream>`) loại bỏ toàn bộ khoảng trắng và ký tự xuống dòng `\'\\n\'` thừa đứng đầu trước khi `getline` đọc cả dòng (kể cả tên có dấu cách như `"iPhone 15 Pro Max"`). Nó an toàn hơn `is.ignore()` vì không bao giờ nuốt nhầm ký tự đầu tiên khi bộ đệm đang sạch!',
            '**Đọc & Xuất định dạng ngày `Date` (`dd/mm/yyyy`):**\n  • Khi nhập: có thể đọc 3 số nguyên `day month year` hoặc đọc định dạng có dấu `/` như `int d, m, y; char s1, s2; is >> d >> s1 >> m >> s2 >> y;` (hoặc hỗ trợ linh hoạt).\n  • Khi xuất: dùng `<iomanip>` với `std::setw(2) << std::setfill(\'0\')` (nhớ đặt lại `setfill(\' \')` nếu cần) để `5/3/2024` hiển thị đẹp thành `05/03/2024`.\n  • Khi so sánh 2 `Date`: so sánh lần lượt từ lớn đến nhỏ **`year` → `month` → `day`** (có thể dùng `std::tie(year, month, day) < std::tie(o.year, o.month, o.day)` từ `<tuple>` cực gọn và khó sai!).',
          ],
        },
        {
          type: 'code',
          title: '4. Lớp `Date` chuẩn C++17: `operator>>`, `operator<<` định dạng `dd/mm/yyyy` & so sánh',
          language: 'cpp',
          code: `#include <iomanip>
#include <iostream>
#include <sstream>
#include <tuple>

class Date {
private:
    int m_day;
    int m_month;
    int m_year;

public:
    Date(int day = 1, int month = 1, int year = 2000)
        : m_day(day), m_month(month), m_year(year) {}

    static bool isLeapYear(int y) {
        return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
    }

    int compare(const Date& other) const {
        auto lhs = std::tie(m_year, m_month, m_day);
        auto rhs = std::tie(other.m_year, other.m_month, other.m_day);
        if (lhs < rhs) return -1;
        if (lhs > rhs) return 1;
        return 0;
    }

    friend bool operator==(const Date& a, const Date& b) { return a.compare(b) == 0; }
    friend bool operator<(const Date& a, const Date& b) { return a.compare(b) < 0; }

    friend std::istream& operator>>(std::istream& is, Date& d) {
        char sep1 = '/', sep2 = '/';
        is >> d.m_day >> sep1 >> d.m_month >> sep2 >> d.m_year;
        return is;
    }

    friend std::ostream& operator<<(std::ostream& os, const Date& d) {
        char oldFill = os.fill('0');
        os << std::setw(2) << d.m_day << "/"
           << std::setw(2) << d.m_month << "/"
           << std::setw(4) << d.m_year;
        os.fill(oldFill);
        return os;
    }
};

int main() {
    std::istringstream input("5/3/2023 19/11/2022");
    Date d1, d2;
    input >> d1 >> d2; // Noi chuoi operator>>

    std::cout << "d1 = " << d1 << ", d2 = " << d2 << "\\n";
    std::cout << "d2 < d1 ? " << (d2 < d1 ? "true" : "false") << "\\n";
    std::cout << "2024 leap? " << (Date::isLeapYear(2024) ? "yes" : "no") << "\\n";
    return 0;
}`,
          content:
            'Việc lưu và khôi phục `oldFill = os.fill(\'0\')` là thói quen tốt giúp `operator<<` không làm ảnh hưởng định dạng căn lề của các lệnh `std::cout` phía sau.',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy tắc "Ai đứng bên trái toán tử?" quyết định `friend` cho `<<` và `>>`',
            content:
              '[Gợi ý tư duy] Khi viết một toán tử 2 ngôi `A op B` dưới dạng hàm thành viên, `A` bắt buộc phải là `*this` (thuộc lớp ta đang định nghĩa). Trong `cout << m`, `A` là `std::ostream` — lớp thuộc thư viện chuẩn C++ nằm ngoài quyền sửa của ta. Do đó `operator<<` và `operator>>` **không có lựa chọn nào khác** ngoài việc là hàm độc lập bên ngoài lớp (và khai báo `friend` để đọc/ghi trực tiếp vào thuộc tính `private`).',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Tại sao `std::getline(is >> std::ws, str)` vượt trội hơn `is.ignore()`?',
            content:
              '[Gợi ý tư duy] Nếu bạn gọi `is.ignore()` trước `getline` khi bộ đệm đang **sạch** (ví dụ đó là trường nhập đầu tiên của file hoặc vừa qua một `getline` trước đó), `is.ignore()` sẽ thẳng tay **xóa mất chữ cái đầu tiên** của chuỗi (biến `"Apple"` thành `"pple"`!). Trong khi đó `is >> std::ws` chỉ bỏ qua các ký tự trắng (`\' \'`, `\'\\t\'`, `\'\\n\'`, `\'\\r\'`) và dừng ngay khi gặp ký tự có nghĩa đầu tiên — an toàn tuyệt đối trong mọi tình huống!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Phân tích bài toán thực chiến Câu 1 Đề thi CK CQ2021 (`Mobile` & `Date`)',
            items: [
              '**Đọc kỹ đề bài gốc CQ2021:** Đề ghi *"gồm 3 thuộc tính: mã nhận dạng (`code`), tên dòng điện thoại (`name`), nhãn hiệu (`brand`), ngày sản xuất (`manufacturingDate`)"* — thực tế liệt kê **4 trường dữ liệu**, nên khi cài đặt phải khai báo **đủ cả 4 thuộc tính** để không mất điểm chức năng!',
              '**Tách lớp `Date` (Composition):** Thay vì nhồi nhét `day`, `month`, `year` rời rạc vào `Mobile`, tách thành lớp `Date` có sẵn `operator>>`, `operator<<` và `compare(const Date&) const`. Khi đó `Mobile::operator>>` chỉ việc gọi `is >> m.m_mfgDate;`, còn so sánh 2 `Mobile` chỉ cần ủy quyền `m_mfgDate.compare(other.m_mfgDate)`!',
              '**Xử lý chuỗi có khoảng trắng:** `name` (vd `"Galaxy S24 Ultra"`) và `brand` (vd `"Samsung Electronics"`) có thể chứa khoảng trắng → dùng `std::getline(is >> std::ws, ...)` thay vì `is >> ...`.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề yêu cầu cài đặt `operator<<` và `operator>>` cho một lớp có cả chuỗi chứa khoảng trắng lẫn ngày tháng/số (kiểu `Mobile`, `Student`, `Product`).',
            method: 'Khai báo `friend std::ostream& operator<<(std::ostream&, const T&)` và `friend std::istream& operator>>(std::istream&, T&)`, dùng `std::getline(is >> std::ws, field)` cho các chuỗi chứa khoảng trắng.',
          },
          {
            signal: 'Câu lệnh `std::cout << (a + b);` báo lỗi biên dịch `cannot bind non-const lvalue reference to an rvalue`.',
            method: 'Kiểm tra tham số thứ 2 của `operator<<`: bạn đã **quên từ khóa `const`** (`T&` thay vì `const T&`). Đối tượng tạm sinh ra từ `a + b` là rvalue nên chỉ gắn được vào `const T&`!',
          },
          {
            signal: 'Đề yêu cầu cài phương thức so sánh 2 đối tượng theo ngày tháng (như `Mobile` theo ngày sản xuất).',
            method: 'Tách lớp `Date(day, month, year)`, so sánh theo thứ tự ưu tiên `year -> month -> day` (trả về `-1 / 0 / 1` và có thể kèm `operator<`, `operator==`).',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c2-ex4',
          title: 'Thực chiến chuẩn Câu 1 Đề CK CQ2021: Lớp `Date` & `Mobile` (`>>`, `<<` & So sánh ngày)',
          difficulty: 'medium',
          problem:
            '*(Mô phỏng sát Câu 1 Đề thi Cuối kỳ LTHDT CQ2021)*: Xây dựng lớp `Date` và lớp `Mobile` gồm đầy đủ 4 thuộc tính (`code`, `name`, `brand`, `manufacturingDate`). Cài đặt toán tử nhập `operator>>` (hỗ trợ tên/nhãn hiệu chứa khoảng trắng), toán tử xuất `operator<<`, phương thức `compareByManufacturingDate(const Mobile& other) const` (trả về `-1`, `0`, `1`) và kiểm thử với dữ liệu đầu vào gồm 2 điện thoại.',
          thinkingSteps: [
            'Thiết kế lớp `Date` trước với `operator>>` (đọc `dd/mm/yyyy`), `operator<<` (in `dd/mm/yyyy` đủ 2 chữ số) và `compare(const Date&) const`.',
            'Thiết kế lớp `Mobile` chứa 4 thuộc tính `private`: `m_code`, `m_name`, `m_brand`, `m_mfgDate`.',
            'Trong `Mobile::operator>>`: đọc lần lượt từng dòng (`m_code`, `m_name`, `m_brand`) bằng `std::getline(is >> std::ws, ...)`, cuối cùng đọc `is >> m.m_mfgDate;` để tái sử dụng `Date::operator>>` và tránh tuyệt đối lỗi trôi lệnh!',
            'Trong `compareByManufacturingDate`: ủy quyền thẳng cho `m_mfgDate.compare(other.m_mfgDate)` theo đúng tinh thần đóng gói.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 hoàn chỉnh cho `Date` và `Mobile` (kiểm thử qua `istringstream`)',
              language: 'cpp',
              code: `#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>
#include <tuple>

class Date {
private:
    int m_day;
    int m_month;
    int m_year;

public:
    Date(int d = 1, int m = 1, int y = 2000) : m_day(d), m_month(m), m_year(y) {}

    int compare(const Date& other) const {
        auto lhs = std::tie(m_year, m_month, m_day);
        auto rhs = std::tie(other.m_year, other.m_month, other.m_day);
        if (lhs < rhs) return -1;
        if (lhs > rhs) return 1;
        return 0;
    }

    friend std::istream& operator>>(std::istream& is, Date& d) {
        char sep1 = '/', sep2 = '/';
        is >> d.m_day >> sep1 >> d.m_month >> sep2 >> d.m_year;
        return is;
    }

    friend std::ostream& operator<<(std::ostream& os, const Date& d) {
        char oldFill = os.fill('0');
        os << std::setw(2) << d.m_day << "/"
           << std::setw(2) << d.m_month << "/"
           << std::setw(4) << d.m_year;
        os.fill(oldFill);
        return os;
    }
};

class Mobile {
private:
    std::string m_code;
    std::string m_name;
    std::string m_brand;
    Date m_mfgDate;

public:
    Mobile() = default;
    Mobile(const std::string& code, const std::string& name,
           const std::string& brand, const Date& mfgDate)
        : m_code(code), m_name(name), m_brand(brand), m_mfgDate(mfgDate) {}

    // Tra ve -1 neu sx truoc, 0 neu cung ngay, 1 neu sx sau
    int compareByManufacturingDate(const Mobile& other) const {
        return m_mfgDate.compare(other.m_mfgDate);
    }

    friend bool operator<(const Mobile& a, const Mobile& b) {
        return a.compareByManufacturingDate(b) < 0;
    }

    friend std::istream& operator>>(std::istream& is, Mobile& m) {
        std::getline(is >> std::ws, m.m_code);
        std::getline(is >> std::ws, m.m_name);
        std::getline(is >> std::ws, m.m_brand);
        is >> m.m_mfgDate;
        return is;
    }

    friend std::ostream& operator<<(std::ostream& os, const Mobile& m) {
        os << "[" << m.m_code << "] " << m.m_brand << " - " << m.m_name
           << " (MFG: " << m.m_mfgDate << ")";
        return os;
    }
};

int main() {
    std::istringstream mockInput(
        "MB001\\n"
        "iPhone 15 Pro\\n"
        "Apple Inc\\n"
        "22/9/2023\\n"
        "MB002\\n"
        "Galaxy S24 Ultra\\n"
        "Samsung Electronics\\n"
        "17/1/2024\\n"
    );

    Mobile m1, m2;
    mockInput >> m1 >> m2; // Kiem tra noi chuoi >> va khong troi lenh sau Date!

    std::cout << m1 << "\\n" << m2 << "\\n";
    int cmp = m1.compareByManufacturingDate(m2);
    std::cout << "Compare(m1, m2) = " << cmp
              << (cmp < 0 ? " (m1 ra mat truoc m2)" : " (m1 khong ra mat truoc m2)") << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `[MB001] Apple Inc - iPhone 15 Pro (MFG: 22/09/2023)
[MB002] Samsung Electronics - Galaxy S24 Ultra (MFG: 17/01/2024)
Compare(m1, m2) = -1 (m1 ra mat truoc m2)`,
            },
          ],
          pitfalls: [
            'Bỏ sót thuộc tính do đọc lướt chữ *"3 thuộc tính"* ở đề CQ2021 (trong khi đề liệt kê đủ 4 trường `code`, `name`, `brand`, `manufacturingDate`).',
            'Dùng `is >> m.m_name;` thay vì `std::getline`: nhập `"iPhone 15 Pro"` sẽ bị cắt làm 3 phần (`m_name = "iPhone"`, `m_brand = "15"`, và `m_mfgDate` đọc lỗi chữ `"Pro"`!).',
            'Quên `>> std::ws` khi đọc `m2` ngay sau `is >> m1.m_mfgDate`: ký tự `\'\\n\'` còn thừa sau `22/9/2023` sẽ làm trôi `m2.m_code` thành chuỗi rỗng!',
          ],
        },
        {
          id: 'csc10003-c2-ex5',
          title: 'Bắt & sửa 3 lỗi kinh điển khi viết `operator<<` / `operator>>` trên giấy thi',
          difficulty: 'medium',
          problem:
            'Đoạn code dưới đây mô phỏng 3 lỗi sai thường gặp nhất của sinh viên khi cài đặt `operator<<` và `operator>>` cho lớp `Book`. Hãy chỉ rõ từng lỗi và viết bản sửa hoàn chỉnh hỗ trợ in cả biểu thức tạm `Book("OOP", 120)`.',
          problemCode: {
            language: 'cpp',
            code: `class Book {
    std::string title;
    int pages;
public:
    Book(std::string t = "", int p = 0) : title(t), pages(p) {}
    friend std::ostream operator<<(std::ostream& os, Book& b); // Loi 1 & Loi 2
    friend std::istream& operator>>(std::istream& is, Book& b);
};

// Loi 3: Lap lai friend + viet Book:: + quen xu ly buffer sau is >> pages
friend std::istream& Book::operator>>(std::istream& is, Book& b) {
    is >> b.pages;
    std::getline(is, b.title);
    return is;
}`,
          },
          thinkingSteps: [
            'Lỗi 1: Kiểu trả về của `operator<<` là `std::ostream` (theo giá trị) thay vì `std::ostream&` (tham chiếu) → `std::ostream` không sao chép được nên lỗi biên dịch!',
            'Lỗi 2: Tham số thứ 2 của `operator<<` là `Book& b` thiếu `const` → không thể gọi `std::cout << Book("OOP", 120);` (rvalue) hay in biến `const Book`.',
            'Lỗi 3: Khi định nghĩa ngoài lớp không được ghi `friend` và không được gắn `Book::` (vì là hàm toàn cục, không phải thành viên của `Book`); đồng thời sau `is >> b.pages` phải dùng `is >> std::ws` trước `std::getline` để không bị trôi dòng `b.title`!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Bản sửa chuẩn C++17 (chạy kiểm chứng bằng g++)',
              language: 'cpp',
              code: `#include <iostream>
#include <sstream>
#include <string>

class Book {
private:
    std::string title;
    int pages;

public:
    Book(const std::string& t = "", int p = 0) : title(t), pages(p) {}

    friend std::ostream& operator<<(std::ostream& os, const Book& b);
    friend std::istream& operator>>(std::istream& is, Book& b);
};

std::ostream& operator<<(std::ostream& os, const Book& b) {
    os << "\\"" << b.title << "\\" (" << b.pages << " pages)";
    return os;
}

std::istream& operator>>(std::istream& is, Book& b) {
    is >> b.pages;
    std::getline(is >> std::ws, b.title);
    return is;
}

int main() {
    std::istringstream ss("320\\nEffective Modern C++\\n");
    Book b;
    ss >> b;

    // In duoc ca doi tuong b lan doi tuong tam (rvalue) nho const Book&
    std::cout << b << " | " << Book("OOP Fundamentals", 180) << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `"Effective Modern C++" (320 pages) | "OOP Fundamentals" (180 pages)`,
            },
          ],
          pitfalls: [
            'Viết `void operator<<(std::ostream& os, const Book& b)`: vẫn biên dịch được cho `cout << b;` nhưng sẽ **lỗi ngay lập tức** khi nối chuỗi `cout << b << "\\n";`!',
            'In cứng `std::cout << "Nhap so trang: ";` bên trong `operator>>`: sẽ làm hỏng hoàn toàn khi tái sử dụng `operator>>` để đọc từ file `std::ifstream` hoặc `std::istringstream`.',
          ],
        },
      ],
      quickChecklist: [
        'Giải thích rõ 2 lý do: tại sao `operator<<` / `operator>>` bắt buộc là hàm toàn cục `friend` và tại sao phải trả về `ostream&` / `istream&`.',
        'Luôn gắn `const T&` cho tham số thứ 2 của `operator<<` và `T&` (không `const`) cho `operator>>`.',
        'Không bao giờ viết lặp từ khóa `friend` hoặc tiền tố `ClassName::` khi định nghĩa `operator<<`/`operator>>` ngoài lớp.',
        'Sử dụng `std::getline(is >> std::ws, str)` để đọc chuỗi có khoảng trắng an toàn, không bị trôi lệnh sau `>>`.',
        'Biết tách lớp `Date` gọn gàng với định dạng `setw(2)/setfill(\'0\')` và so sánh theo thứ tự `year -> month -> day`.',
      ],
      flashcards: [
        {
          id: 'csc10003-c2-fc6',
          question: 'Tại sao `operator<<` và `operator>>` KHÔNG THỂ cài đặt dưới dạng hàm thành viên của lớp ta tự định nghĩa?',
          answer:
            'Vì trong `cout << obj` (hay `cin >> obj`), toán hạng bên trái là `std::ostream` (`std::istream`), không phải lớp của ta. Ta không thể sửa mã nguồn thư viện chuẩn để thêm phương thức vào `ostream`/`istream`, nên buộc phải viết hàm toàn cục (thường khai báo `friend`).',
          tag: 'Stream I/O',
        },
        {
          id: 'csc10003-c2-fc7',
          question: 'Tại sao `operator<<` bắt buộc phải trả về `std::ostream&` (tham chiếu) thay vì `std::ostream` (giá trị) hay `void`?',
          answer:
            '(1) Đối tượng `std::ostream` **không thể sao chép** (*non-copyable*), trả về theo giá trị sẽ lỗi biên dịch; (2) Trả về tham chiếu `ostream&` cho phép **nối chuỗi** `cout << a << b << "\\n";` (nếu trả về `void` sẽ không nối chuỗi được).',
          tag: 'Chaining',
        },
        {
          id: 'csc10003-c2-fc8',
          question: 'Điều gì xảy ra nếu quên từ khóa `const` ở tham số thứ hai của `operator<<(ostream& os, Fraction& f)`?',
          answer:
            'Không thể in các đối tượng `const Fraction` và không thể in đối tượng tạm (*rvalue*) sinh ra từ biểu thức như `cout << (a + b);` (lỗi không thể gắn rvalue vào tham chiếu không hằng).',
          tag: 'Const Correctness',
        },
        {
          id: 'csc10003-c2-fc9',
          question: 'Lệnh `std::getline(is >> std::ws, name)` giải quyết vấn đề gì và tại sao tốt hơn `is.ignore()`?',
          answer:
            '`std::ws` nuốt sạch các ký tự xuống dòng `\'\\n\'` và khoảng trắng thừa còn sót sau `is >> x` để tránh lỗi **trôi lệnh `getline`**. Nó an toàn hơn `is.ignore()` vì khi bộ đệm đang sạch, `std::ws` không xóa nhầm ký tự đầu tiên của `name`.',
          tag: 'Buffer',
        },
        {
          id: 'csc10003-c2-fc10',
          question: 'Thứ tự ưu tiên khi so sánh hai đối tượng `Date(day, month, year)` là gì?',
          answer:
            'So sánh từ đơn vị lớn nhất xuống nhỏ nhất: **`year` → `month` → `day`** (có thể viết cực gọn và không nhầm dấu bằng `std::tie(year, month, day) < std::tie(o.year, o.month, o.day)`).',
          tag: 'Date',
        },
      ],
    },

    // =========================================================================
    // TOPIC 3: Bộ Ba Kinh điển (The Big Three / Rule of Three) & Deep Copy
    // =========================================================================
    {
      id: 'CSC10003-c2-t3',
      title: 'Bộ Ba Kinh điển (The Big Three / Rule of Three) & Sao chép Sâu (Deep Copy)',
      summary:
        'Làm chủ luật "Ba ông lớn" (The Big Three) từ OOP-05 (slides 4–14), 04_Operator Overloading (slides 11–12, 20–26) và kỹ thuật Exception-safe operator= từ 09_Exception Handling (slides 21–22): 3 thảm họa của Shallow Copy (Memory Leak, Dangling Pointer, Double Free), kiểm tra tự gán, cấp phát vùng tạm trước khi delete[] và cài đặt mẫu MyString / DynamicArray.',
      keywords: [
        'the big three',
        'rule of three',
        'bộ ba kinh điển',
        'ba ông lớn',
        'deep copy',
        'shallow copy',
        'sao chép sâu',
        'sao chép nông',
        'double free',
        'dangling pointer',
        'memory leak',
        'self-assignment',
        'tự gán',
        'exception-safe',
        'bad_alloc',
        'copy-and-swap',
        'mystring',
        'dynamicarray',
      ],
      coreTheory: [
        {
          type: 'bullets',
          title: '1. Luật "Ba ông lớn" (The Big Three / Rule of Three — `OOP-05` Slide 14, `04_Operator Overloading` Slide 20)',
          items: [
            '**Ba phương thức trình biên dịch tự sinh mặc định:** Nếu bạn không khai báo, C++ tự cấp: (1) Destructor mặc định (*không giải phóng Heap*), (2) Copy Constructor mặc định (*sao chép nông — member-wise copy*), (3) Copy Assignment Operator `operator=` mặc định (*không thu hồi bộ nhớ cũ + sao chép nông*).',
            '**Phát biểu Luật The Big Three:** Khi một lớp sở hữu tài nguyên cấp phát động (con trỏ `new` / `new[]`, danh sách liên kết `Node*` như `StackByLinkedList` đề CQ2022, file handle...) và cần tự cài đặt **một** trong ba phương thức dưới đây, thì **bắt buộc phải cài đặt tường minh ĐỦ CẢ BA**:\n  1. **Destructor:** `~T()` — thu hồi toàn bộ bộ nhớ động đã cấp phát (`delete[]` khớp `new[]`, `delete` khớp `new`).\n  2. **Copy Constructor:** `T(const T& other)` — cấp phát vùng nhớ mới độc lập trên Heap và chép từng phần tử (**Deep Copy**).\n  3. **Copy Assignment Operator:** `T& operator=(const T& other)` — kiểm tra tự gán, chép sâu an toàn, thu hồi vùng nhớ cũ và trả về `*this`.',
            '**Góc nhìn C++ hiện đại (Rule of Zero):** Nếu dùng các lớp quản lý tài nguyên có sẵn theo chuẩn RAII như `std::string`, `std::vector`, `std::unique_ptr`, bạn không cần tự quản lý con trỏ thô và không phải viết tay The Big Three. Tuy nhiên trong môn OOP C++ và đề thi viết tay, việc cài đặt đúng The Big Three khi dùng con trỏ thô là kỹ năng cốt lõi bắt buộc.',
          ],
        },
        {
          type: 'diagram',
          title: '2. So sánh trực quan Shallow Copy (Thảm họa bộ nhớ) vs Deep Copy (An toàn)',
          mermaid: `flowchart LR
    subgraph Shallow["Shallow Copy (Mac dinh - NGUY HIEM)"]
        direction TB
        S1["a1: m_data = 0x101"] --> H1["Heap [1, 2, 3, 4, 5] tai 0x101"]
        S2["a2: m_data = 0x101"] --> H1
        H1 --> ERR["~a2() delete[] 0x101 -> a1 thanh Dangling Pointer -> ~a1() DOUBLE FREE (Crash!)"]
    end
    subgraph Deep["Deep Copy (Cai dat The Big Three - AN TOAN)"]
        direction TB
        D1["a1: m_data = 0x101"] --> DH1["Heap [1, 2, 3, 4, 5] tai 0x101"]
        D2["a2: m_data = 0x405"] --> DH2["Heap [1, 2, 3, 4, 5] tai 0x405"]
    end`,
        },
        {
          type: 'table',
          title: '3. Ba thảm họa bộ nhớ khi thiếu từng thành viên của The Big Three (`OOP-05` Slides 6, 9, 12)',
          headers: ['Thiếu phương thức', 'Tình huống phát sinh', 'Hậu quả bộ nhớ'],
          rows: [
            [
              'Thiếu `~T()`',
              '`Array a1(5);` thoát khỏi hàm.',
              '**Memory Leak (Rò rỉ bộ nhớ):** Đối tượng `a1` trên Stack biến mất nhưng mảng 5 `int` trên Heap không bao giờ được thu hồi.',
            ],
            [
              'Thiếu `T(const T&)`',
              '`Array a2(a1);` hoặc truyền `a1` theo giá trị vào hàm.',
              '**Dùng chung vùng nhớ → Dangling Pointer → Double Free:** Sửa `a2` làm hỏng dữ liệu `a1`; khi `~a2()` chạy `delete[]`, `a1.m_data` thành con trỏ treo; khi `~a1()` giải phóng lại cùng địa chỉ → **Crash chương trình**!',
            ],
            [
              'Thiếu `operator=`',
              '`Array a1(5), a2(6); a2 = a1;`',
              '**Gánh đủ cả 3 lỗi cùng lúc:** (1) Mảng cũ 6 phần tử của `a2` bị mất dấu → **Memory Leak**; (2) `a2` và `a1` **dùng chung** mảng 5 phần tử; (3) Thoát hàm gọi `delete[]` 2 lần → **Double Free**!',
            ],
          ],
        },
        {
          type: 'bullets',
          title: '4. Giải phẫu `operator=` chuẩn & Nâng cấp Exception-Safe (`09_Exception Handling` Slides 21–22)',
          items: [
            '**Kiểm tra tự gán (`if (this == &other) return *this;`):** Nếu thiếu kiểm tra này, phép gán `s = s;` (hoặc qua 2 tham chiếu/con trỏ cùng trỏ 1 đối tượng `*p = *q;`) sẽ giải phóng chính bộ nhớ của mình rồi cố đọc lại nó → **Undefined Behavior**!',
            '**Lỗ hổng của cách viết cũ (`09_Exception Handling` slide 21 — UNSAFE):**\n  `delete[] s; s = new char[strlen(src.s) + 1];` — Nếu bộ nhớ Heap đầy khiến toán tử `new[]` ném ngoại lệ **`std::bad_alloc`**, thì dòng `delete[] s;` đã chạy mất rồi! Lúc này `s` mang địa chỉ cũ đã giải phóng (**dangling pointer**), dữ liệu ban đầu của đối tượng bị phá hủy hoàn toàn, và khi hàm hủy `~MyStr()` chạy trong lúc stack unwinding sẽ gây **Double Free**!',
            '**Kỹ thuật Exception-Safe chuẩn (`09_Exception Handling` slide 22 — STRONG GUARANTEE):**\n  1. Kiểm tra tự gán: `if (this == &src) return *this;`\n  2. **Cấp phát & sao chép vào con trỏ tạm `tmp` TRƯỚC:** nếu `new[]` ném `std::bad_alloc`, hàm thoát ngay mà `this->s` vẫn **nguyên vẹn 100%**!\n  3. Chỉ sau khi cấp phát & chép xong xuôi mới gọi `delete[] s;`, gán `s = tmp;` (và cập nhật kích thước nếu có), rồi `return *this;`.',
            '**Cảnh báo 2 lỗi ẩn cần tránh khi học slide cũ (`04_Operator Overloading` slide 12 & 26):**\n  • Phải dùng **`delete[] data;`** (có `[]`) cho mảng cấp phát bằng `new int[...]`, tuyệt đối KHÔNG viết `delete data;`.\n  • Phải cập nhật lại **`length = arr.length;`** (nếu quên, vòng `for (int i = 0; i < length; i++)` chạy theo kích thước cũ sẽ ghi tràn bộ nhớ!).',
          ],
        },
        {
          type: 'code',
          title: '5. Cài đặt mẫu chuẩn `MyString`: Đủ The Big Three + Exception-safe `operator=`',
          language: 'cpp',
          code: `#include <cstring>
#include <iostream>

class MyString {
private:
    char* m_str;

    static char* cloneCString(const char* src) {
        if (!src) return nullptr;
        char* buf = new char[std::strlen(src) + 1]; // +1 cho ky tu '\\0'
        std::strcpy(buf, src);
        return buf;
    }

public:
    // Default / Parameterized Constructor
    MyString(const char* src = nullptr) : m_str(cloneCString(src)) {}

    // 1. Copy Constructor (Deep Copy)
    MyString(const MyString& other) : m_str(cloneCString(other.m_str)) {}

    // 2. Exception-safe Copy Assignment Operator (09_Exception Handling slide 22)
    MyString& operator=(const MyString& other) {
        if (this == &other) {
            return *this;
        }
        // Cap phat & chep vao vung tam TRUOC khi delete[] vung cu!
        char* tmp = cloneCString(other.m_str);
        delete[] m_str;
        m_str = tmp;
        return *this;
    }

    // 3. Destructor
    ~MyString() {
        delete[] m_str;
    }

    void setChar(size_t idx, char ch) {
        if (m_str && idx < std::strlen(m_str)) {
            m_str[idx] = ch;
        }
    }

    friend std::ostream& operator<<(std::ostream& os, const MyString& s) {
        return os << (s.m_str ? s.m_str : "(null)");
    }
};

int main() {
    MyString s1("HCMUS");
    MyString s2(s1);   // Copy Ctor -> vung nho doc lap
    s2.setChar(0, 'X');

    MyString s3("Old");
    s3 = s1;           // Copy Assignment -> delete[] "Old", deep copy "HCMUS"
    s1 = s1;           // Tu gan -> an toan nho (this == &other)

    MyString empty;
    s3 = empty;        // Gan chuoi nullptr -> an toan

    std::cout << "s1 = " << s1 << ", s2 = " << s2 << ", s3 = " << s3 << "\\n";
    return 0;
}`,
          content:
            'Hàm `delete[] nullptr;` được chuẩn C++ bảo đảm là hoàn toàn an toàn (không làm gì cả), nên xử lý trạng thái rỗng bằng `nullptr` rất gọn và sạch.',
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy tắc "Xây nhà mới trước khi đập nhà cũ" trong `operator=`',
            content:
              '[Gợi ý tư duy] Trong phép gán `a = b;`, nếu bạn đập bỏ ngôi nhà cũ (`delete[] m_data`) rồi mới đi mua vật liệu xây nhà mới (`new int[...]`), lỡ hết tiền (`std::bad_alloc`) thì bạn mất trắng cả nhà cũ lẫn nhà mới! Ngược lại, hãy **xây xong ngôi nhà tạm `tmp` trước**: nếu thiếu tiền thì nhà cũ của bạn vẫn nguyên vẹn; còn nếu xây thành công thì lúc đó mới yên tâm đập nhà cũ và chuyển sang ở nhà mới (`delete[] m_data; m_data = tmp;`).',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Vì sao Copy-and-Swap vừa tự động chống tự gán vừa Exception-safe?',
            content:
              '[Gợi ý tư duy] Một kỹ thuật cực đẹp trong C++ là viết `MyString& operator=(MyString other)` (nhận tham số **theo giá trị** để tận dụng ngay Copy Constructor tạo bản sao tạm `other`), sau đó chỉ gọi `std::swap(m_str, other.m_str); return *this;`. Khi thoát hàm, `~MyString()` của biến cục bộ `other` sẽ tự dọn dẹp vùng nhớ cũ! Nếu cấp phát thất bại khi tạo `other`, hàm chưa kịp chạm vào `*this` → Strong Exception Safety hoàn hảo!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Checklist 5 dòng tự kiểm khi viết xong The Big Three trong phòng thi',
            items: [
              '**Kiểm tra 1 (Khớp cặp cấp phát/hủy):** `new T[n]` bắt buộc đi với `delete[] ptr;`; `new T` đi với `delete ptr;`.',
              '**Kiểm tra 2 (Đủ `+ 1` cho chuỗi C):** Luôn cấp phát `new char[std::strlen(s) + 1]` để chứa ký tự kết thúc `\'\\0\'`!',
              '**Kiểm tra 3 (An toàn với `nullptr` và `size == 0`):** Kiểm tra `if (src != nullptr)` trước khi gọi `std::strlen` / `std::strcpy` (gọi `strlen(nullptr)` gây crash ngay lập tức!).',
              '**Kiểm tra 4 (Tự gán & Exception-safe):** Luôn có `if (this == &other) return *this;` và luôn cấp phát `tmp` **trước** `delete[]`.',
              '**Kiểm tra 5 (Cập nhật mọi thuộc tính đi kèm & `return *this;`):** Đừng quên `m_size = other.m_size;` và `return *this;` để hỗ trợ gán liên tiếp `a = b = c;`!',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề yêu cầu xây dựng lớp có thuộc tính con trỏ thô (`int*`, `char*`, `Node*` như `StackByLinkedList` ở đề CQ2022 Câu 2).',
            method: 'Lập tức triển khai đầy đủ **The Big Three** (`~T()`, `T(const T&)`, `T& operator=(const T&)`) — dù đề chỉ nhắc ngắn gọn *"và các hàm liên quan"* thì cài đủ Big Three vẫn là điểm phân hóa rất mạnh!',
          },
          {
            signal: 'Đề lý thuyết Câu 2 hỏi điều gì xảy ra nếu chỉ cài Destructor mà quên Copy Constructor và `operator=`.',
            method: 'Giải thích mạch lạc chuỗi nhân quả: mặc định thực hiện **Shallow Copy** (2 đối tượng giữ chung 1 địa chỉ Heap) → sửa bên này làm hỏng bên kia; đối tượng đầu hủy gọi `delete[]` làm con trỏ còn lại thành **Dangling Pointer** → đối tượng thứ hai hủy tiếp gây **Double Free (Undefined Behavior / Crash)**; riêng phép gán `a = b` còn gây thêm **Memory Leak** vùng nhớ cũ của `a`.',
          },
          {
            signal: 'Đề cho đoạn code `operator=` có `delete[] s; s = new char[...];` và hỏi vấn đề tiềm ẩn khi hết bộ nhớ (`09_Exception Handling` slides 21–22).',
            method: 'Chỉ ra lỗi **không an toàn ngoại lệ (Exception-unsafe)**: nếu `new[]` ném `std::bad_alloc`, `s` đã bị giải phóng trước đó nên trở thành dangling pointer; sửa bằng cách cấp phát `tmp` trước rồi mới `delete[] s; s = tmp;`.',
          },
          {
            signal: 'Đề hỏi tại sao `operator=` trả về `T&` thay vì `void` hay `T`.',
            method: 'Trả về `T&` (`return *this;`) để: (1) Hỗ trợ **gán liên tiếp** `a = b = c;` (kết hợp phải sang trái: `a = (b = c)`); (2) Tránh gọi Copy Constructor thừa để tạo bản sao trả về.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c2-ex6',
          title: 'Cài đặt đầy đủ The Big Three (Exception-safe) cho lớp `DynamicArray`',
          difficulty: 'medium',
          problem:
            'Xây dựng lớp `DynamicArray` quản lý mảng động các số nguyên (`m_size`, `m_data`) với đầy đủ Bộ Ba Kinh điển chuẩn Exception-safe, `operator[]` và `operator<<`. Viết chương trình `main()` chứng minh: (1) Copy Constructor tạo bản sao độc lập (sửa `b[0]` không ảnh hưởng `a[0]`), (2) Gán liên tiếp `c = b = a` hoạt động đúng, và (3) Tự gán `a = a` hoàn toàn an toàn.',
          thinkingSteps: [
            'Khởi tạo an toàn khi `size == 0`: đặt `m_size = 0`, `m_data = nullptr` (tránh cấp phát vô nghĩa hoặc dereference con trỏ rác).',
            'Copy Constructor: sao chép sâu từng phần tử vào vùng nhớ mới `new int[m_size]`.',
            'Exception-safe `operator=`: kiểm tra `this == &other`, cấp phát `int* tmp` và chép dữ liệu trước, xong xuôi mới `delete[] m_data; m_data = tmp; m_size = other.m_size; return *this;`.',
            'Destructor: `delete[] m_data;` (an toàn ngay cả khi `m_data == nullptr`).',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt hoàn chỉnh `DynamicArray` (C++17)',
              language: 'cpp',
              code: `#include <iostream>
#include <stdexcept>

class DynamicArray {
private:
    int m_size;
    int* m_data;

public:
    explicit DynamicArray(int size = 0)
        : m_size(size > 0 ? size : 0),
          m_data(m_size > 0 ? new int[m_size]() : nullptr) {}

    // 1. Copy Constructor (Deep Copy)
    DynamicArray(const DynamicArray& other)
        : m_size(other.m_size),
          m_data(m_size > 0 ? new int[m_size] : nullptr) {
        for (int i = 0; i < m_size; i++) {
            m_data[i] = other.m_data[i];
        }
    }

    // 2. Exception-safe Copy Assignment Operator
    DynamicArray& operator=(const DynamicArray& other) {
        if (this == &other) {
            return *this;
        }
        int* tmp = (other.m_size > 0) ? new int[other.m_size] : nullptr;
        for (int i = 0; i < other.m_size; i++) {
            tmp[i] = other.m_data[i];
        }
        delete[] m_data;
        m_data = tmp;
        m_size = other.m_size;
        return *this;
    }

    // 3. Destructor
    ~DynamicArray() {
        delete[] m_data;
    }

    int& operator[](int idx) {
        if (idx < 0 || idx >= m_size) throw std::out_of_range("Index out of range");
        return m_data[idx];
    }

    const int& operator[](int idx) const {
        if (idx < 0 || idx >= m_size) throw std::out_of_range("Index out of range");
        return m_data[idx];
    }

    friend std::ostream& operator<<(std::ostream& os, const DynamicArray& arr) {
        os << "[";
        for (int i = 0; i < arr.m_size; i++) {
            os << arr.m_data[i] << (i + 1 < arr.m_size ? ", " : "");
        }
        return os << "]";
    }
};

int main() {
    DynamicArray a(3);
    a[0] = 10; a[1] = 20; a[2] = 30;

    DynamicArray b(a); // Copy Ctor -> Deep Copy
    b[0] = 999;        // Khong anh huong den a!

    DynamicArray c(1);
    c = b = a;         // Gan lien tiep nho return *this
    c[2] = 777;

    DynamicArray& alias = a;
    a = alias;         // Tu gan an toan

    std::cout << "a = " << a << "\\n";
    std::cout << "b = " << b << "\\n";
    std::cout << "c = " << c << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `a = [10, 20, 30]
b = [10, 20, 30]
c = [10, 20, 777]`,
            },
          ],
          pitfalls: [
            'Viết `delete m_data;` thay vì `delete[] m_data;` cho mảng động — Undefined Behavior.',
            'Quên `m_size = other.m_size;` trong `operator=` khiến mảng mới cấp phát đủ chỗ nhưng vòng in/truy cập vẫn dùng kích thước cũ.',
          ],
        },
        {
          id: 'csc10003-c2-ex7',
          title: 'Kiểm chứng Strong Exception Safety trong `operator=` (`09_Exception Handling` Slides 21–22) & Copy-and-Swap',
          difficulty: 'hard',
          problem:
            'Giải thích vì sao `operator=` ở slide 21 (`09_Exception Handling.pdf`) bị phá hủy trạng thái khi cấp phát ném ngoại lệ, và viết chương trình C++17 so sánh cài đặt **Temp Buffer (Slide 22)** với **Copy-and-Swap Idiom**, mô phỏng tình huống quá trình cấp phát mới ném ngoại lệ để chứng minh đối tượng gốc vẫn giữ nguyên dữ liệu cũ!',
          thinkingSteps: [
            'Để mô phỏng lỗi cấp phát (`std::bad_alloc`) an toàn và tất định trong bài kiểm thử (không làm treo máy vì xin hàng trăm GB RAM), tạo hàm cấp phát có giới hạn dung lượng `MAX_LEN = 16`: nếu nguồn vượt ngưỡng thì ném `std::bad_alloc()`.',
            'Trong **Temp Buffer (Slide 22)**: cấp phát `tmp` trước `delete[] m_buf`. Khi `allocateAndCopy` ném `std::bad_alloc`, câu lệnh `delete[] m_buf` không hề được thực thi → `m_buf` vẫn giữ nguyên chuỗi ban đầu `"SafeOriginal"`.',
            'Trong **Copy-and-Swap**: định nghĩa `SafeString& operator=(SafeString copy)` nhận theo giá trị + `std::swap(m_buf, copy.m_buf)`. Nếu Copy Constructor của tham số `copy` ném ngoại lệ, thân `operator=` còn chưa kịp chạy → đối tượng đích vẫn nguyên vẹn 100%!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Minh họa & Kiểm chứng Strong Exception Safety bằng Copy-and-Swap (C++17)',
              language: 'cpp',
              code: `#include <cstring>
#include <iostream>
#include <new>
#include <utility>

class SafeBuffer {
private:
    char* m_data;
    static constexpr size_t LIMIT = 16;

    static char* allocateCopy(const char* src, bool enforceLimit) {
        if (!src) return nullptr;
        size_t len = std::strlen(src);
        if (enforceLimit && len > LIMIT) {
            throw std::bad_alloc(); // Gia lap loi het bo nho khi sao chep qua lon
        }
        char* buf = new char[len + 1];
        std::strcpy(buf, src);
        return buf;
    }

public:
    SafeBuffer(const char* src = nullptr, bool enforceLimit = false)
        : m_data(allocateCopy(src, enforceLimit)) {}

    // Copy Constructor: kiem tra nguong mo phong bad_alloc
    SafeBuffer(const SafeBuffer& other)
        : m_data(allocateCopy(other.m_data, true)) {}

    // Cach 1 (Slide 22): Temp Buffer — cap phat truoc, delete[] sau
    SafeBuffer& assignWithTemp(const SafeBuffer& other) {
        if (this == &other) return *this;
        char* tmp = allocateCopy(other.m_data, true); // Nem bad_alloc tai day neu loi
        delete[] m_data;                              // Chi chay khi cap phat thanh cong!
        m_data = tmp;
        return *this;
    }

    // Cach 2 (Copy-and-Swap Idiom): truyen tham tri -> swap -> tu don dep
    SafeBuffer& operator=(SafeBuffer copy) noexcept {
        std::swap(m_data, copy.m_data);
        return *this;
    }

    ~SafeBuffer() {
        delete[] m_data;
    }

    const char* c_str() const { return m_data ? m_data : "(null)"; }
};

int main() {
    SafeBuffer target("SafeOriginal");
    SafeBuffer huge("ThisStringIsDefinitelyLongerThan16Chars", false);
    SafeBuffer ok("UpdatedOK");

    try {
        target.assignWithTemp(huge);
    } catch (const std::bad_alloc&) {
        std::cout << "After Temp-Buffer fail:  target = " << target.c_str() << "\\n";
    }

    try {
        target = huge; // Copy-and-Swap: Copy Ctor cua tham so nem bad_alloc truoc khi swap
    } catch (const std::bad_alloc&) {
        std::cout << "After Copy-and-Swap fail: target = " << target.c_str() << "\\n";
    }

    target = ok;
    std::cout << "After valid assignment:  target = " << target.c_str() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `After Temp-Buffer fail:  target = SafeOriginal
After Copy-and-Swap fail: target = SafeOriginal
After valid assignment:  target = UpdatedOK`,
            },
          ],
          pitfalls: [
            'Lầm tưởng chỉ cần `if (this == &other) return *this;` là đủ an toàn cho `operator=`: nếu vẫn để `delete[] m_data;` đứng trước `new[]`, đối tượng vẫn bị hỏng khi `new[]` ném `std::bad_alloc`!',
            'Trong Copy-and-Swap, phải nhận tham số **theo giá trị** `operator=(SafeBuffer copy)` chứ không được nhận `const SafeBuffer&`, và không được khai báo đồng thời cả hai bản `operator=(SafeBuffer)` lẫn `operator=(const SafeBuffer&)` (sẽ gây lỗi quá tải mơ hồ).',
          ],
        },
        {
          id: 'csc10003-c2-ex8',
          title: 'Săn 4 lỗi chết người trong bộ Big Three của lớp `HocSinh` (`char* m_hoTen`)',
          difficulty: 'medium',
          problem:
            'Xét đoạn cài đặt bộ Big Three cho lớp `HocSinh` (`OOP-05` slide 14) dưới đây chứa **4 lỗi bộ nhớ nghiêm trọng**. Hãy phân tích từng lỗi và viết lại bản cài đặt hoàn chỉnh biên dịch sạch không cảnh báo với `-Wall -Wextra`.',
          problemCode: {
            language: 'cpp',
            code: `class HocSinh {
    char* m_hoTen;
public:
    HocSinh(const char* ten) {
        m_hoTen = new char[std::strlen(ten)]; // Loi 1: thieu + 1 cho '\\0'
        std::strcpy(m_hoTen, ten);
    }
    ~HocSinh() {
        delete m_hoTen;                       // Loi 2: thieu [] (phai la delete[])
    }
    HocSinh& operator=(const HocSinh& h) {    // Loi 3: thieu kiem tra tu gan & exception-safe
        delete[] m_hoTen;
        m_hoTen = new char[std::strlen(h.m_hoTen) + 1];
        std::strcpy(m_hoTen, h.m_hoTen);
        // Loi 4: quen return *this; va chua xu ly h.m_hoTen == nullptr!
    }
};`,
          },
          thinkingSteps: [
            'Lỗi 1 (Buffer Overflow): `std::strlen(ten)` không tính ký tự kết thúc `\'\\0\'`, nên `std::strcpy` ghi tràn 1 byte ra ngoài mảng cấp phát (Heap corruption)! Phải cấp phát `std::strlen(ten) + 1`.',
            'Lỗi 2 (Mismatched delete): Cấp phát bằng `new char[...]` nhưng hủy bằng `delete m_hoTen;` thay vì `delete[] m_hoTen;` → Undefined Behavior.',
            'Lỗi 3 (Self-assignment & Exception-unsafe & thiếu Copy Ctor): Quên cài **Copy Constructor** (vi phạm Rule of Three!), thiếu kiểm tra `this == &h`, và `delete[]` trước `new[]`.',
            'Lỗi 4 (Missing return & null check): Thiếu `return *this;` (gây Undefined Behavior khi dùng kết quả gán) và chưa kiểm tra `ten != nullptr` trước khi gọi `std::strlen`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Bản sửa hoàn chỉnh C++17 (đủ The Big Three, Exception-safe, kiểm tra `nullptr`)',
              language: 'cpp',
              code: `#include <cstring>
#include <iostream>

class HocSinh {
private:
    char* m_hoTen;

    static char* copyStr(const char* src) {
        if (!src) return nullptr;
        char* buf = new char[std::strlen(src) + 1];
        std::strcpy(buf, src);
        return buf;
    }

public:
    explicit HocSinh(const char* ten = nullptr) : m_hoTen(copyStr(ten)) {}

    // Bo sung Copy Constructor de du The Big Three
    HocSinh(const HocSinh& h) : m_hoTen(copyStr(h.m_hoTen)) {}

    // Exception-safe + self-assignment check + return *this
    HocSinh& operator=(const HocSinh& h) {
        if (this == &h) return *this;
        char* tmp = copyStr(h.m_hoTen);
        delete[] m_hoTen;
        m_hoTen = tmp;
        return *this;
    }

    ~HocSinh() {
        delete[] m_hoTen; // Dung delete[] khop voi new[]
    }

    void xuat() const {
        std::cout << "HocSinh: " << (m_hoTen ? m_hoTen : "(chua co ten)") << "\\n";
    }
};

int main() {
    HocSinh h1("Nguyen Van A");
    HocSinh h2(h1);
    HocSinh h3;
    h3 = h2;
    h1 = h1; // Tu gan an toan

    h1.xuat();
    h2.xuat();
    h3.xuat();
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả xuất ra màn hình (stdout đã kiểm chứng bằng g++)',
              language: 'plaintext',
              code: `HocSinh: Nguyen Van A
HocSinh: Nguyen Van A
HocSinh: Nguyen Van A`,
            },
          ],
          pitfalls: [
            'Bỏ quên Copy Constructor khi đã viết Destructor và `operator=`: chỉ cần truyền `HocSinh` theo giá trị vào 1 hàm là chương trình bị Double Free ngay lập tức!',
            'Gọi `std::strlen(nullptr)` khi đối tượng được khởi tạo mặc định: luôn kiểm tra `if (!src) return nullptr;` trước.',
          ],
        },
      ],
      quickChecklist: [
        'Phát biểu đúng Luật The Big Three và nhận diện ngay khi nào một lớp bắt buộc phải cài đủ cả 3 phương thức.',
        'Giải thích rõ 3 thảm họa của Shallow Copy: Memory Leak, Dangling Pointer và Double Free.',
        'Viết thuộc lòng mẫu Exception-safe `operator=`: kiểm tra `this == &other` → cấp phát `tmp` trước → `delete[]` cũ → gán `tmp` → cập nhật kích thước → `return *this;`.',
        'Luôn kiểm tra đủ `+ 1` byte cho `\'\\0\'` với chuỗi `char*`, dùng đúng `delete[]` cho `new[]`, và xử lý an toàn trường hợp `nullptr`.',
        'Hiểu tư duy Copy-and-Swap Idiom và mối liên hệ với RAII / Rule of Zero trong C++ hiện đại.',
      ],
      flashcards: [
        {
          id: 'csc10003-c2-fc11',
          question: 'Bộ Ba Kinh điển (The Big Three / Rule of Three) gồm 3 phương thức nào và khi nào bắt buộc phải cài đủ?',
          answer:
            'Gồm: (1) **Destructor** `~T()`, (2) **Copy Constructor** `T(const T&)`, (3) **Copy Assignment Operator** `T& operator=(const T&)`. Bắt buộc cài đủ cả 3 khi lớp tự quản lý tài nguyên động (như con trỏ cấp phát bằng `new`/`new[]`).',
          tag: 'Big Three',
        },
        {
          id: 'csc10003-c2-fc12',
          question: 'Shallow Copy (sao chép nông) trên lớp có con trỏ động gây ra chuỗi lỗi nào?',
          answer:
            'Hai đối tượng cùng giữ một địa chỉ vùng nhớ Heap → sửa bên này làm thay đổi bên kia; khi đối tượng thứ nhất bị hủy (`delete[]`), con trỏ bên còn lại thành **Dangling Pointer**; khi đối tượng thứ hai bị hủy tiếp sẽ gọi `delete[]` lần nữa gây **Double Free (Crash)**.',
          tag: 'Shallow Copy',
        },
        {
          id: 'csc10003-c2-fc13',
          question: 'Vì sao bắt buộc phải kiểm tra tự gán `if (this == &other) return *this;` ở đầu `operator=`?',
          answer:
            'Để ngăn trường hợp gán `a = a;` (hoặc qua hai tham chiếu cùng trỏ 1 đối tượng) tự xóa sạch dữ liệu của chính mình bằng `delete[]` trước khi kịp sao chép, dẫn đến đọc dữ liệu rác / Undefined Behavior.',
          tag: 'Self-Assignment',
        },
        {
          id: 'csc10003-c2-fc14',
          question: 'Làm thế nào để viết `operator=` đạt chuẩn Exception-safe (theo `09_Exception Handling` slides 21–22)?',
          answer:
            '**Cấp phát bộ nhớ mới và sao chép dữ liệu vào con trỏ tạm `tmp` TRƯỚC** khi gọi `delete[]` bộ nhớ cũ. Nếu `new[]` ném ngoại lệ `std::bad_alloc`, đối tượng hiện tại vẫn giữ nguyên trạng thái hợp lệ ban đầu.',
          tag: 'Exception Safety',
        },
        {
          id: 'csc10003-c2-fc15',
          question: 'Tại sao khi cấp phát mảng chuỗi C từ `const char* src` phải dùng `new char[std::strlen(src) + 1]`?',
          answer:
            'Vì `std::strlen(src)` chỉ đếm số ký tự hữu ích và **không tính ký tự kết thúc chuỗi `\'\\0\'`**. Thiếu `+ 1` khiến `std::strcpy` ghi tràn 1 byte ra ngoài vùng nhớ cấp phát (Heap buffer overflow).',
          tag: 'C-String',
        },
      ],
    },
  ],
};
