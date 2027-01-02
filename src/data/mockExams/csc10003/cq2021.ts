import type { MockExam } from '../../../types/exam';

export const csc10003ExamCQ2021: MockExam = {
  id: 'mock-CSC10003-cq2021',
  subjectCode: 'CSC10003',
  title: 'Đề thi Cuối kỳ Chính thức — LTHDT CQ2021 (HK2 2022–2023)',
  subtitle:
    '3 câu tự luận chính thức HCMUS · 100 phút · Lớp Mobile & Operator Overloading · Truy vết Constructor/Copy/Assignment/Virtual · Thiết kế & mở rộng AlphaTech Hackathon',
  yearLabel: 'Đề thật HK2 2022–2023 · Khóa CQ2021',
  format: 'written',
  durationMinutes: 100,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: true,
  instructions: [
    'Đề thi Kết thúc học phần **Phương pháp lập trình hướng đối tượng (`CSC10003`) — Học kỳ 2, Năm học 2022–2023 (Khóa CQ2021)**, chuyển thể nguyên văn từ `LTHDT-CQ2021-De thi LTCK-Final.pdf` (4 trang).',
    String.raw`Thời gian làm bài **100 phút**, gồm **3 câu tự luận** ($2.0 + 3.0 + 5.0 = 10.0$ điểm). Sinh viên **được phép sử dụng tài liệu giấy** khi làm bài.`,
    'Tất cả cài đặt đều sử dụng ngôn ngữ **C++**. Toàn bộ chương trình và kết quả truy vết trong lời giải đã được biên dịch và đối chiếu thực tế bằng `g++ -std=c++17`.',
  ],
  questions: [
    // =========================================================================
    // CÂU 1 (2.0 điểm) — Lớp Mobile, toán tử nhập/xuất & so sánh theo ngày SX
    // =========================================================================
    {
      id: 'csc10003-cq2021-q1',
      number: 1,
      section: 'Câu 1 (2.0 điểm) — Đóng gói, Operator Overloading & So sánh đối tượng',
      kind: 'written',
      points: 2.0,
      prompt:
        'Khai báo lớp đối tượng (class) `Mobile`, mô tả thông tin của 1 điện thoại, gồm 3 thuộc tính (attribute): mã nhận dạng (`code`), tên dòng điện thoại (`name`), nhãn hiệu (`brand`), ngày sản xuất (`manufacturing date`). Cài đặt toán tử (operator) nhập, toán tử xuất và phương thức (method) so sánh 2 điện thoại (so sánh theo ngày sản xuất).',
      rubricSteps: [
        {
          id: 'r1',
          label:
            'Khai báo lớp `Mobile` đúng đóng gói (`private`) với đủ 4 thuộc tính (`code`, `name`, `brand`, `manufacturingDate` kiểu `Date` gồm `day, month, year`) và hàm dựng mặc định/có tham số',
          points: 0.5,
        },
        {
          id: 'r2',
          label:
            'Cài đặt `friend istream& operator>>(istream& is, Mobile& m)` đọc đúng chuỗi có khoảng trắng (`getline` + `std::ws`), trả về `istream&` để hỗ trợ nối chuỗi nhập',
          points: 0.5,
        },
        {
          id: 'r3',
          label:
            'Cài đặt `friend ostream& operator<<(ostream& os, const Mobile& m)` dùng `const Mobile&`, xuất đủ 4 thuộc tính và trả về `ostream&`',
          points: 0.5,
        },
        {
          id: 'r4',
          label:
            'Cài đặt phương thức so sánh 2 `Mobile` theo đúng thứ tự thời gian (`year` $\\to$ `month` $\\to$ `day`, có `const`), ví dụ `compareByDate()` và/hoặc các toán tử `<`, `==`, `>`',
          points: 0.5,
        },
      ],
      thinkingSteps: [
        'Đọc kỹ danh sách trường dữ liệu: dù đề gốc gõ nhầm "3 thuộc tính", đề liệt kê rõ **4 thông tin** (`code`, `name`, `brand`, `manufacturingDate`) — cần cài đặt đầy đủ cả 4 thuộc tính để không mất ý.',
        'Tách ngày sản xuất thành `struct Date { int day, month, year; }` giúp so sánh theo đúng thứ tự thời gian (`year`, rồi `month`, rồi `day`) thay vì so sánh chuỗi `"dd/mm/yyyy"` sai logic.',
        'Toán tử `operator>>` và `operator<<` có vế trái là `istream` / `ostream` nên phải khai báo dạng hàm bạn (`friend`) bên trong lớp `Mobile` và trả về tham chiếu luồng để hỗ trợ `cin >> m1 >> m2` và `cout << m1 << m2`.',
        'Khi kết hợp `is >>` (đọc số) và `std::getline` (đọc tên dòng điện thoại có khoảng trắng như `"iPhone 15 Pro"`), cần dùng `std::getline(is >> std::ws, ...)` để dọn ký tự xuống dòng còn sót trong bộ đệm.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Phân tích thiết kế lớp Date & Mobile',
          items: [
            '**Kiểu ngày `Date`:** Gồm `day`, `month`, `year` cùng hàm `compare(const Date& other) const` so sánh bộ `(year, month, day)` bằng `std::tie` và trả về `-1` (sớm hơn), `0` (trùng ngày), `1` (muộn hơn).',
            '**Lớp `Mobile`:** Các thuộc tính `code`, `name`, `brand`, `manufacturingDate` đặt trong vùng `private` để đảm bảo tính đóng gói (*Encapsulation*).',
            '**Toán tử nhập/xuất:** Khai báo `friend std::istream& operator>>` (nhận `Mobile&` không `const` vì ghi dữ liệu) và `friend std::ostream& operator<<` (nhận `const Mobile&` để xuất được cả đối tượng hằng).',
            '**So sánh theo ngày sản xuất:** Cài đặt phương thức `int compareByDate(const Mobile& other) const` kết hợp nạp chồng `operator<`, `operator==`, `operator>` (đều là `const` method) giúp gọi linh hoạt hoặc dùng với `std::sort`.',
          ],
        },
        {
          type: 'code',
          title: 'Cài đặt đầy đủ C++17 cho lớp Date và Mobile (đã kiểm chứng g++)',
          language: 'cpp',
          code: `#include <iomanip>
#include <iostream>
#include <string>
#include <tuple>

struct Date {
    int day;
    int month;
    int year;

    Date(int d = 1, int m = 1, int y = 2000) : day(d), month(m), year(y) {}

    int compare(const Date& other) const {
        auto lhs = std::tie(year, month, day);
        auto rhs = std::tie(other.year, other.month, other.day);
        if (lhs < rhs) return -1;
        if (lhs > rhs) return 1;
        return 0;
    }

    friend std::istream& operator>>(std::istream& is, Date& d) {
        is >> d.day >> d.month >> d.year;
        return is;
    }

    friend std::ostream& operator<<(std::ostream& os, const Date& d) {
        os << std::setfill('0') << std::setw(2) << d.day << '/'
           << std::setw(2) << d.month << '/'
           << std::setw(4) << d.year << std::setfill(' ');
        return os;
    }
};

class Mobile {
private:
    std::string code;
    std::string name;
    std::string brand;
    Date manufacturingDate;

public:
    Mobile() = default;

    Mobile(const std::string& code,
           const std::string& name,
           const std::string& brand,
           const Date& manufacturingDate)
        : code(code),
          name(name),
          brand(brand),
          manufacturingDate(manufacturingDate) {}

    // So sanh 2 dien thoai theo ngay san xuat:
    // -1: *this san xuat truoc other (cu hon)
    //  0: cung ngay san xuat
    //  1: *this san xuat sau other (moi hon)
    int compareByDate(const Mobile& other) const {
        return manufacturingDate.compare(other.manufacturingDate);
    }

    bool operator<(const Mobile& other) const {
        return compareByDate(other) < 0;
    }

    bool operator==(const Mobile& other) const {
        return compareByDate(other) == 0;
    }

    bool operator>(const Mobile& other) const {
        return compareByDate(other) > 0;
    }

    friend std::istream& operator>>(std::istream& is, Mobile& m) {
        std::getline(is >> std::ws, m.code);
        std::getline(is >> std::ws, m.name);
        std::getline(is >> std::ws, m.brand);
        is >> m.manufacturingDate;
        return is;
    }

    friend std::ostream& operator<<(std::ostream& os, const Mobile& m) {
        os << "Ma: " << m.code
           << " | Ten: " << m.name
           << " | Nhan hieu: " << m.brand
           << " | NSX: " << m.manufacturingDate;
        return os;
    }
};

int main() {
    Mobile m1, m2;
    std::cin >> m1 >> m2;
    std::cout << "Dien thoai 1: " << m1 << "\\n";
    std::cout << "Dien thoai 2: " << m2 << "\\n";

    int cmp = m1.compareByDate(m2);
    if (cmp < 0) {
        std::cout << "Ket luan: Dien thoai 1 san xuat truoc Dien thoai 2.\\n";
    } else if (cmp > 0) {
        std::cout << "Ket luan: Dien thoai 1 san xuat sau Dien thoai 2.\\n";
    } else {
        std::cout << "Ket luan: Hai dien thoai cung ngay san xuat.\\n";
    }
    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Kết quả chạy thử kiểm chứng (g++ -std=c++17 -Wall -Wextra)',
          language: 'plaintext',
          code: `Dien thoai 1: Ma: IP15P | Ten: iPhone 15 Pro | Nhan hieu: Apple | NSX: 15/09/2023
Dien thoai 2: Ma: S24U | Ten: Galaxy S24 Ultra | Nhan hieu: Samsung | NSX: 17/01/2024
Ket luan: Dien thoai 1 san xuat truoc Dien thoai 2.`,
        },
      ],
      pitfalls: [
        '**Lỗi in ấn của đề thi gốc:** Đề thi ghi *"gồm 3 thuộc tính"* nhưng ngay sau đó liệt kê đầy đủ **4 trường** (`code`, `name`, `brand`, `manufacturingDate`). Khi làm bài phải cài đủ cả **4 thuộc tính** — không tự ý bỏ bớt trường nào.',
        'Lưu `manufacturingDate` dưới dạng `std::string` theo định dạng `"dd/mm/yyyy"` rồi so sánh chuỗi trực tiếp sẽ **sai thứ tự thời gian** (ví dụ `"15/09/2023" > "02/01/2024"` dù năm 2023 nhỏ hơn 2024). Phải tách thành `Date { day, month, year }` hoặc dùng định dạng ISO `"YYYY-MM-DD"`.',
        'Quên dùng `std::ws` (hoặc `is.ignore()`) trước `std::getline` khi nhập nối tiếp `cin >> m1 >> m2` làm `m2.code` đọc phải chuỗi rỗng do ký tự `\\n` còn sót lại sau `is >> m1.manufacturingDate`.',
        'Quên trả về `std::istream&` / `std::ostream&` hoặc khai báo `operator<<` là hàm thành viên của `Mobile` khiến biểu thức `cout << m` không biên dịch được.',
      ],
      relatedTopicId: 'CSC10003-c2-t2',
      sourceTag: 'Đề thật CQ2021 · HK2 2022–2023 (Trang 1)',
    },

    // =========================================================================
    // CÂU 2 (3.0 điểm) — Truy vết Constructor, Copy, Assignment, Virtual & Destructor
    // =========================================================================
    {
      id: 'csc10003-cq2021-q2',
      number: 2,
      section: 'Câu 2 (3.0 điểm) — Truy vết Vòng đời đối tượng & Đa hình trong C++',
      kind: 'written',
      points: 3.0,
      prompt:
        'Giải thích ngắn gọn và cho biết kết quả in ra màn hình của đoạn code sau:',
      promptCode: {
        language: 'cpp',
        code: `#include <iostream>
using namespace std;

class Base
{
public:
    Base()
    {
        cout << "Base::Base()" << endl;
    }
    Base(int t)
    {
        cout << "Base::Base(int)" << endl;
    }
    Base(int t, int k)
    {
        cout<<"Base::Base(int,int)" << endl;
    }
    Base(const Base& src)
    {
        cout<<"Base::Base(const Base&)" << endl;
    }
    Base& operator=(const Base& src)
    {
        cout << "Base::operator=()" << endl;
        return *this;
    }
    virtual void doSth(int x)
    {
        cout << "Base::doSth(int)" << endl;
    }
    void doSthE(int x)
    {
        cout << "Base::doSthE(int)" << endl;
    }
    virtual ~Base()
    {
        cout << "Base::~Base()" << endl;
    }
};

class Derived: public Base
{
public:
    Derived()
    {
        cout<<"Derived::Derived()" << endl;
    }
    Derived(int t): Base(t)
    {
        cout<<"Derived::Derived(int)" << endl;
    }
    Derived(int t, int k)
    {
        cout<<"Derived::Derived(int, int)" << endl;
    }
    Derived(const Derived& src): Base(src)
    {
        cout<<"Derived::Derived(const Derived &)" << endl;
    }
    Derived& operator=(const Derived& src)
    {
        cout<<"Derived::operator=()" << endl;
        return *this;
    }
    void doSth(int x)
    {
        cout << "Derived::doSth(int)" << endl;
    }
    void doSthE(int x)
    {
        cout << "Derived::doSthE(int)" << endl;
    }
    ~Derived()
    {
        cout << "Derived::~Derived()" << endl;
    }
};

void testing(Base& first, Derived second)
{
    cout << "Testing 3: " << endl;
    Derived x;
    x = second;
    first.doSth(1);
    first.doSthE(2);
    cout << "Testing 4: " << endl;
    x.doSth(3);
    x.doSthE(4);
}

int main()
{
    cout << "Testing 1: " << endl;
    Derived x(5), y(3, 7);
    cout << "Testing 2: " << endl;
    testing(x, y);
    cout << "Testing 5: " << endl;
    return 0;
}`,
      },
      rubricSteps: [
        {
          id: 'r1',
          label:
            'Đúng dòng 1–6 (khối `Testing 1`–`Testing 2`): nhận diện bẫy `Derived(int t, int k)` không gọi `Base(t, k)` nên ngầm gọi `Base()`',
          points: 0.75,
        },
        {
          id: 'r2',
          label:
            'Đúng dòng 7–12 (truyền tham số `testing(x, y)` và gán `x = second`): `first` là `Base&` không copy, `second` truyền trị gọi copy ctor trước `Testing 3`, và `Derived::operator=` không gọi `Base::operator=`',
          points: 0.75,
        },
        {
          id: 'r3',
          label:
            'Đúng dòng 13–17 (đa hình động vs liên kết tĩnh): `first.doSth(1)` gọi `Derived::doSth(int)` (`virtual`), `first.doSthE(2)` gọi `Base::doSthE(int)` (non-virtual); `x` cục bộ gọi cả 2 bản `Derived`',
          points: 0.75,
        },
        {
          id: 'r4',
          label:
            'Đúng dòng 18–26 (thứ tự hủy LIFO): thoát `testing()` hủy cục bộ `x` và tham số `second` trước `Testing 5`; kết thúc `main()` hủy `y` rồi `x` (mỗi lần `~Derived()` trước `~Base()`)',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Kiểm tra từng constructor trong `Derived`: `Derived(int t) : Base(t)` gọi `Base(int)`, nhưng `Derived(int t, int k)` **không** có member initializer list cho `Base` nên trình biên dịch tự động gọi `Base()` mặc định.',
        'Kiểm tra chữ ký `void testing(Base& first, Derived second)`: `first` truyền tham chiếu nên không tạo bản sao; `second` truyền theo giá trị nên copy constructor `Derived(const Derived&) : Base(src)` chạy **ngay trước** khi in `"Testing 3: "`.',
        'Trong `Derived::operator=`, lập trình viên đã tự định nghĩa lại nhưng không gọi tường minh `Base::operator=(src);` nên `x = second;` chỉ in duy nhất `Derived::operator=()`.',
        'Phân biệt `virtual`: trên `first` (`Base&` trỏ tới `Derived`), `doSth` là `virtual` (gọi `Derived::doSth(int)`), còn `doSthE` không có `virtual` (gọi `Base::doSthE(int)`).',
        'Đếm đủ số cặp destructor: có đúng **4 đối tượng `Derived`** được tạo trong toàn bộ chương trình (`main::x`, `main::y`, `testing::second`, `testing::x`), nên tổng cộng phải có **4 cặp** `Derived::~Derived()` + `Base::~Base()` (2 cặp khi rời `testing`, 2 cặp khi rời `main`).',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Kết quả xuất ra màn hình chính xác 26 dòng (đã đối chiếu g++ -std=c++17)',
          language: 'plaintext',
          code: `Testing 1: 
Base::Base(int)
Derived::Derived(int)
Base::Base()
Derived::Derived(int, int)
Testing 2: 
Base::Base(const Base&)
Derived::Derived(const Derived &)
Testing 3: 
Base::Base()
Derived::Derived()
Derived::operator=()
Derived::doSth(int)
Base::doSthE(int)
Testing 4: 
Derived::doSth(int)
Derived::doSthE(int)
Derived::~Derived()
Base::~Base()
Derived::~Derived()
Base::~Base()
Testing 5: 
Derived::~Derived()
Base::~Base()
Derived::~Derived()
Base::~Base()`,
        },
        {
          type: 'table',
          title: 'Bảng giải thích chi tiết từng dòng thực thi (26 dòng)',
          headers: ['Dòng', 'Kết quả in ra màn hình', 'Lệnh kích hoạt & giải thích cơ chế C++'],
          rows: [
            ['1', '`Testing 1: `', 'Lệnh `cout << "Testing 1: " << endl;` đầu hàm `main()`.'],
            ['2', '`Base::Base(int)`', 'Khởi tạo `Derived x(5)`: `Derived(int t): Base(t)` gọi `Base(int)` trước.'],
            ['3', '`Derived::Derived(int)`', 'Chạy phần thân constructor `Derived(int)` cho `main::x`.'],
            ['4', '`Base::Base()`', 'Khởi tạo `Derived y(3, 7)`: **bẫy!** `Derived(int, int)` không gọi `: Base(t, k)` nên C++ ngầm gọi `Base()`.'],
            ['5', '`Derived::Derived(int, int)`', 'Chạy phần thân constructor `Derived(int, int)` cho `main::y`.'],
            ['6', '`Testing 2: `', 'Lệnh `cout << "Testing 2: " << endl;` trong `main()`.'],
            ['7', '`Base::Base(const Base&)`', 'Gọi `testing(x, y)`: `first` là `Base&` (không copy), `second` truyền trị nên gọi copy ctor `Derived(const Derived&): Base(src)` cho `second` từ `y` — chạy `Base(const Base&)` trước.'],
            ['8', '`Derived::Derived(const Derived &)`', 'Chạy phần thân copy constructor `Derived` để hoàn tất khởi tạo tham số `second`.'],
            ['9', '`Testing 3: `', 'Vào thân hàm `testing()`: in `"Testing 3: "`.'],
            ['10', '`Base::Base()`', 'Khai báo cục bộ `Derived x;` trong `testing()`: ngầm gọi `Base()` trước.'],
            ['11', '`Derived::Derived()`', 'Chạy thân constructor mặc định `Derived()` cho `testing::x`.'],
            ['12', '`Derived::operator=()`', 'Lệnh `x = second;`: **bẫy!** `Derived::operator=` không gọi `Base::operator=(src)` nên chỉ in `Derived::operator=()`.'],
            ['13', '`Derived::doSth(int)`', 'Lệnh `first.doSth(1);`: `first` kiểu tĩnh `Base&`, kiểu động `Derived` (`main::x`), `doSth` là **`virtual`** nên liên kết động gọi `Derived::doSth(int)`.'],
            ['14', '`Base::doSthE(int)`', 'Lệnh `first.doSthE(2);`: `doSthE` **không có `virtual`** nên liên kết tĩnh theo kiểu `Base&`, gọi `Base::doSthE(int)`.'],
            ['15', '`Testing 4: `', 'Lệnh `cout << "Testing 4: " << endl;` trong `testing()`.'],
            ['16', '`Derived::doSth(int)`', 'Lệnh `x.doSth(3);`: gọi trực tiếp trên đối tượng cục bộ `Derived x`.'],
            ['17', '`Derived::doSthE(int)`', 'Lệnh `x.doSthE(4);`: gọi trực tiếp trên đối tượng cục bộ `Derived x`.'],
            ['18–19', '`Derived::~Derived()` rồi `Base::~Base()`', 'Thoát thân hàm `testing()`: hủy biến cục bộ `testing::x` theo thứ tự lớp con trước, lớp cha sau.'],
            ['20–21', '`Derived::~Derived()` rồi `Base::~Base()`', 'Kết thúc lời gọi `testing(x, y)`: hủy tham số truyền trị `Derived second` trước khi sang câu lệnh tiếp theo ở `main()`.'],
            ['22', '`Testing 5: `', 'Quay về `main()`: in `"Testing 5: "`.'],
            ['23–24', '`Derived::~Derived()` rồi `Base::~Base()`', 'Rời hàm `main()`: hủy các biến cục bộ theo thứ tự ngược (LIFO) — hủy `main::y` trước (`~Derived` rồi `~Base`).'],
            ['25–26', '`Derived::~Derived()` rồi `Base::~Base()`', 'Hủy tiếp `main::x` (`~Derived` rồi `~Base`). Kết thúc chương trình.'],
          ],
        },
      ],
      pitfalls: [
        '**Bẫy 1 — Quên gọi constructor lớp cha có tham số:** `Derived(int t, int k)` không viết `: Base(t, k)` nên KHÔNG bao giờ in `Base::Base(int,int)` mà in `Base::Base()`.',
        '**Bẫy 2 — Copy constructor chạy TRƯỚC dòng đầu tiên trong thân hàm:** Nhiều sinh viên đặt 2 dòng copy của `second` sau `Testing 3: `, nhưng tham số truyền trị được khởi tạo ở phía lời gọi hàm, ngay sau `Testing 2: ` và trước `Testing 3: `.',
        '**Bẫy 3 — `Derived::operator=` không tự động gọi `Base::operator=`:** Khác với constructor/destructor, khi lớp con tự cài đặt `operator=`, C++ KHÔNG tự gọi `Base::operator=`.',
        '**Bẫy 4 — Quên hủy tham số truyền trị `second`:** Rất nhiều thí sinh chỉ hủy `testing::x` (1 cặp destructor trước `Testing 5`) mà quên mất `second` cũng là một đối tượng cục bộ của lời gọi `testing(x, y)` nên phải có **2 cặp** destructor trước `Testing 5: `.',
      ],
      relatedTopicId: 'CSC10003-c4-t3',
      sourceTag: 'Đề thật CQ2021 · HK2 2022–2023 (Trang 1–2)',
    },

    // =========================================================================
    // CÂU 3 (5.0 điểm) — AlphaTech Hackathon: Thiết kế OOP & Mở rộng (3.1 + 3.2 a/b/c/d)
    // =========================================================================
    {
      id: 'csc10003-cq2021-q3',
      number: 3,
      section: 'Câu 3 (5.0 điểm) — Thiết kế OOP & Mở rộng Hệ thống AlphaTech Hackathon',
      kind: 'written',
      points: 5.0,
      prompt: `Công ty AlphaTech mở cuộc thi Hackathon nội bộ cho các nhân viên trong công ty mỗi tháng. Có 2 loại dự án mà nếu chiến thắng sẽ được tài trợ kinh phí như sau:
- **Dự án dạng ý tưởng:** tùy theo số **tháng** nhóm cần để phát triển mà được tài trợ tiền tương ứng. Ban đầu công ty quyết định mỗi tháng sẽ tài trợ **20 triệu**.
- **Dự án dạng sản phẩm tối thiểu:** Dự án loại này đã được phát triển tính năng tối thiểu vừa đủ (MVP - Minimal viable product). Tiền tài trợ sẽ bao gồm hai chi phí là **marketing** để quảng bá và chi phí **vận hành** sản phẩm thử nghiệm với số lượng người dùng ban đầu có được từ việc quảng bá. Chi phí cho mỗi tháng sẽ được tài trợ là **15 triệu** và là như nhau cho cả hai mục đích quảng bá cũng như vận hành.

Bạn được yêu cầu xây dựng ứng dụng giúp công ty quản lí các dự án được tài trợ theo phương pháp lập trình hướng đối tượng. Biết hàm \`main\` chính của chương trình và kết quả mong đợi cho ở khối mã bên dưới.

**Câu 3.1:** Vẽ sơ đồ lớp, khai báo và cài đặt các lớp phục vụ chương trình trên.
*Chú ý: Một giải pháp giải quyết vấn đề theo hướng đối tượng sẽ cân nhắc các yếu tố về tính tiến hóa, dễ mở rộng, dễ bảo trì và mã nguồn có khả năng tái sử dụng cao.*

**Câu 3.2:**
- **Câu 3.2.a:** Trong trường hợp ứng dụng muốn nâng cấp để hiển thị số tiền không phải dạng thô mà có kí tự phân cách hàng ngàn (thousand separator) là dấu chấm (\`"."\`) thì bạn sẽ cải tiến chương trình của mình ra sao? Ngoài ra nếu kí tự phân cách hàng ngàn là dấu phẩy (\`","\`) thì sao?
  *Ví dụ:* Thay vì hiển thị \`120000000\` thì sẽ hiển thị \`120.000.000\` hoặc \`120,000,000\`. Hãy trình bày ý tưởng và **vẽ lại sơ đồ lớp** đã được cập nhật, không cần cài đặt.
- **Câu 3.2.b:** Trong trường hợp ứng dụng muốn hiển thị dạng tiền tệ không chỉ vnd mà hỗ trợ tiền \`$\` thì sao?
  *Ví dụ:* Nếu là tiền tệ của Việt Nam: \`120.000.000 đ\`; Nếu là tiền tệ của Mĩ: \`$ 120,000,000\`. Hãy trình bày ý tưởng và **vẽ lại sơ đồ lớp** đã được cập nhật để hỗ trợ cách thức hiển thị mới này, không cần cài đặt.
- **Câu 3.2.c:** Thay vì hiển thị từng dòng, ứng dụng muốn **cung cấp thêm** cách hiển thị ở dạng bảng như bảng mẫu bên dưới thì sao? Hãy trình bày ý tưởng và **vẽ lại sơ đồ lớp** đã được cập nhật, không cần cài đặt.
- **Câu 3.2.d:** Nếu sau này công ty thay đổi chiến lược tài trợ, chẳng hạn:
  1) Dự án sẽ được tài trợ vừa là tiền pháp định (VND) và tiền mã hóa crypto cũng như tài trợ văn phòng (ví dụ địa chỉ là \`227 Nguyễn Văn Cừ P4 Q5\`, theo sau là tên phòng được cấp).
  2) Dự án kéo dài quá 6 tháng thì từ tháng thứ 7 sẽ nhận thêm 20% tiền pháp định mỗi tháng.
  Bạn sẽ thay đổi thiết kế như thế nào để hỗ trợ chiến lược tài trợ mới này? Hãy trình bày ý tưởng và **vẽ lại sơ đồ lớp** đã được cập nhật để hỗ trợ thay đổi này, không cần cài đặt.`,
      promptCode: {
        language: 'cpp',
        code: `int main()
{
    cout << "Chương trình hỗ trợ Hackathon của AlphaTech tháng 6/2023" << endl;
    vector<Project*> projects = { // Bỏ qua tiềm ẩn rò rỉ vùng nhớ
        new Idea("SuperTech", 6),
        new Mvp("FutureCar", 6, 3),
        new Idea("VirtualHouse", 7),
        new Idea("NightVision", 4),
        new Mvp("SmartKey", 4, 5)
    };
    cout << "Số dự án: " << projects.size() << endl;
    int sum = 0;
    for(int i = 0; i < projects.size(); i++) {
        sum += projects[i]->grantMoney();
        cout << i + 1 << ".";
        projects[i]->print();
        cout << endl;
    }
    cout << "Tổng tiền tài trợ:" << sum;
    return 0;
}

/* Kết quả mong đợi của hàm main:
Chương trình hỗ trợ Hackathon của AlphaTech tháng 6/2023
Số dự án: 5
    1. Ý tưởng: SuperTech. Phát triển: 6 tháng. Kinh phí: 120000000
    2. Sản phẩm: FutureCar. Vận hành: 6 tháng. Marketing: 3 tháng. Kinh phí: 135000000
    3. Ý tưởng: VirtualHouse. Phát triển: 7 tháng. Kinh phí: 140000000
    4. Ý tưởng: NightVision. Phát triển: 4 tháng. Kinh phí: 80000000
    5. Sản phẩm: SmartKey. Vận hành: 4 tháng. Marketing: 5 tháng. Kinh phí: 135000000
Tổng tiền tài trợ: 610000000
*/`,
      },
      promptTable: {
        headers: ['Loại dự án', 'Tên dự án', 'Thông tin', 'Kinh phí'],
        rows: [
          ['Ý tưởng', 'SuperTech', 'Phát triển: 6 tháng', '120.000.000'],
          ['Sản phẩm', 'FutureCar', 'Vận hành: 6 tháng. Marketing: 3 tháng', '135.000.000'],
          ['Ý tưởng', 'VirtualHouse', 'Phát triển: 7 tháng', '140.000.000'],
          ['Ý tưởng', 'NightVision', 'Phát triển: 4 tháng', '80.000.000'],
          ['Sản phẩm', 'SmartKey', 'Vận hành: 4 tháng. Marketing: 5 tháng', '135.000.000'],
        ],
      },
      rubricSteps: [
        {
          id: 'r1',
          label:
            'Câu 3.1 — Vẽ đúng sơ đồ lớp UML (`Project` trừu tượng với `grantMoney()`, `print()`, `virtual ~Project()`; `Idea` và `Mvp` kế thừa công khai, tách rõ `typeName()`/`details()`)',
          points: 1.0,
        },
        {
          id: 'r2',
          label:
            'Câu 3.1 — Cài đặt C++ hoàn chỉnh `Project`, `Idea`, `Mvp` khớp 100% hàm `main()` (đúng constructor, công thức 20tr/15tr, in khớp từng ký tự cho tổng `610000000`, có `virtual ~Project()`)',
          points: 1.5,
        },
        {
          id: 'r3',
          label:
            'Câu 3.2.a & 3.2.b — Tách định dạng số/tiền tệ bằng Strategy Pattern (`INumberFormatter` cho dấu `.`/`,`, `ICurrencyFormatter` cho `VndFormatter` hậu tố `đ` và `UsdFormatter` tiền tố `$`) + sơ đồ lớp cập nhật',
          points: 0.75,
        },
        {
          id: 'r4',
          label:
            'Câu 3.2.c — Tách hiển thị khỏi dữ liệu bằng Strategy Pattern (`IProjectPrinter` gồm `LineProjectPrinter` và `TableProjectPrinter`, sử dụng `ICurrencyFormatter` và các getter đa hình của `Project`) + sơ đồ lớp cập nhật',
          points: 0.75,
        },
        {
          id: 'r5',
          label: String.raw`Câu 3.2.d — Thiết kế gói tài trợ đa thành phần (**Composite**: ` + '`IFundingItem`' + String.raw` $\to$ ` + '`FiatFunding`, `CryptoFunding`, `OfficeFunding`, `FundingPackage`' + String.raw`) kết hợp **Strategy/Decorator** cho thưởng $+20\%$ tiền pháp định từ tháng thứ 7 + sơ đồ lớp cập nhật`,
          points: 1.0,
        },
      ],
      thinkingSteps: [
        'Từ hàm `main()`, suy ra chính xác giao diện bắt buộc của 3.1: lớp cơ sở trừu tượng `Project` có `grantMoney()` và `print()`; hai lớp con `Idea(string, int)` và `Mvp(string, int, int)`. Quan sát kỹ kết quả mẫu của `Mvp("FutureCar", 6, 3)`: tham số thứ nhất `6` là số tháng **Vận hành**, tham số thứ hai `3` là số tháng **Marketing**.',
        'Trong `main()` có lệnh `cout << i + 1 << "."; projects[i]->print();` không có khoảng trắng sau dấu `.`, nên `Project::print()` cần bắt đầu bằng 1 khoảng trắng `" "` để xuất đúng `"1. Ý tưởng: ..."`.',
        'Áp dụng **Template Method** ngay từ 3.1: `Project::print()` dùng chung cho mọi lớp con thông qua `typeName()`, `name()`, `details()`, `grantMoney()`. Điều này giúp 3.2.c (hiển thị dạng bảng 4 cột `Loại dự án | Tên dự án | Thông tin | Kinh phí`) chỉ việc gọi lại đúng 4 phương thức này mà không phải phá vỡ lớp `Project`.',
        'Ở 3.2.a–b–c, tách từng trục biến thiên theo nguyên lý **SRP (Single Responsibility)** và **OCP (Open/Closed)** bằng **Strategy Pattern**: định dạng số (`INumberFormatter`), định dạng tiền tệ (`ICurrencyFormatter`), và cách trình bày danh sách (`IProjectPrinter`).',
        'Ở 3.2.d, nhận diện **2 trục biến thiên mới**: (1) cấu trúc gói tài trợ không còn là 1 số `int` mà là tập hợp đa thành phần (VND + Crypto + Văn phòng) $\\to$ **Composite Pattern** (`IFundingItem` / `FundingPackage`); (2) công thức tính toán theo chính sách thưởng từ tháng thứ 7 $\\to$ **Strategy + Decorator Pattern** (`IFundingStrategy` / `LongTermBonusDecorator`).',
      ],
      solutionSteps: [
        {
          type: 'diagram',
          title: 'Câu 3.1 — Sơ đồ lớp UML (Abstract Base Class + Template Method)',
          mermaid: `classDiagram
    class Project {
        <<abstract>>
        #string _name
        +Project(string name)
        +virtual ~Project()
        +name() string
        +typeName() string*
        +details() string*
        +grantMoney() int*
        +print() void
    }
    class Idea {
        -int _devMonths
        -int MONTHLY_GRANT$
        +Idea(string name, int devMonths)
        +typeName() string
        +details() string
        +grantMoney() int
    }
    class Mvp {
        -int _runMonths
        -int _marketingMonths
        -int MONTHLY_GRANT$
        +Mvp(string name, int runMonths, int marketingMonths)
        +typeName() string
        +details() string
        +grantMoney() int
    }
    Project <|-- Idea
    Project <|-- Mvp`,
          content:
            'Thiết kế tách `typeName()` và `details()` thành hàm thuần ảo để `Project::print()` cài đặt thống nhất khung xuất dữ liệu (Template Method), giảm trùng lặp code và sẵn sàng mở rộng cho Câu 3.2.',
        },
        {
          type: 'code',
          title: 'Câu 3.1 — Cài đặt hoàn chỉnh C++17 (đã kiểm chứng g++ -std=c++17 -Wall -Wextra)',
          language: 'cpp',
          code: `#include <iostream>
#include <string>
#include <vector>

using namespace std;

class Project {
protected:
    string _name;

public:
    explicit Project(const string& name) : _name(name) {}
    virtual ~Project() = default;

    const string& name() const { return _name; }
    virtual string typeName() const = 0;
    virtual string details() const = 0;
    virtual int grantMoney() const = 0;

    // Template Method: gom logic in thong nhat ve lop cha
    virtual void print() const {
        cout << " " << typeName() << ": " << _name
             << ". " << details()
             << ". Kinh phí: " << grantMoney();
    }
};

class Idea : public Project {
private:
    static constexpr int MONTHLY_GRANT = 20000000; // 20 trieu / thang
    int _devMonths;

public:
    Idea(const string& name, int devMonths)
        : Project(name), _devMonths(devMonths) {}

    string typeName() const override {
        return "Ý tưởng";
    }

    string details() const override {
        return "Phát triển: " + to_string(_devMonths) + " tháng";
    }

    int grantMoney() const override {
        return _devMonths * MONTHLY_GRANT;
    }
};

class Mvp : public Project {
private:
    static constexpr int MONTHLY_GRANT = 15000000; // 15 trieu / thang
    int _runMonths;
    int _marketingMonths;

public:
    Mvp(const string& name, int runMonths, int marketingMonths)
        : Project(name),
          _runMonths(runMonths),
          _marketingMonths(marketingMonths) {}

    string typeName() const override {
        return "Sản phẩm";
    }

    string details() const override {
        return "Vận hành: " + to_string(_runMonths) + " tháng. Marketing: "
             + to_string(_marketingMonths) + " tháng";
    }

    int grantMoney() const override {
        return (_runMonths + _marketingMonths) * MONTHLY_GRANT;
    }
};

int main() {
    cout << "Chương trình hỗ trợ Hackathon của AlphaTech tháng 6/2023" << endl;
    vector<Project*> projects = {
        new Idea("SuperTech", 6),
        new Mvp("FutureCar", 6, 3),
        new Idea("VirtualHouse", 7),
        new Idea("NightVision", 4),
        new Mvp("SmartKey", 4, 5)
    };

    cout << "Số dự án: " << projects.size() << endl;
    int sum = 0;
    for (size_t i = 0; i < projects.size(); i++) {
        sum += projects[i]->grantMoney();
        cout << i + 1 << ".";
        projects[i]->print();
        cout << endl;
    }
    cout << "Tổng tiền tài trợ: " << sum << endl;

    // Giai phong bo nho an toan nho virtual ~Project()
    for (Project* p : projects) {
        delete p;
    }
    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Output kiểm chứng thực tế của Câu 3.1 (khớp 100% mẫu đề bài)',
          language: 'plaintext',
          code: `Chương trình hỗ trợ Hackathon của AlphaTech tháng 6/2023
Số dự án: 5
1. Ý tưởng: SuperTech. Phát triển: 6 tháng. Kinh phí: 120000000
2. Sản phẩm: FutureCar. Vận hành: 6 tháng. Marketing: 3 tháng. Kinh phí: 135000000
3. Ý tưởng: VirtualHouse. Phát triển: 7 tháng. Kinh phí: 140000000
4. Ý tưởng: NightVision. Phát triển: 4 tháng. Kinh phí: 80000000
5. Sản phẩm: SmartKey. Vận hành: 4 tháng. Marketing: 5 tháng. Kinh phí: 135000000
Tổng tiền tài trợ: 610000000`,
        },
        {
          type: 'bullets',
          title: 'Câu 3.2.a, 3.2.b & 3.2.c — Ý tưởng cải tiến kiến trúc hiển thị (Strategy Pattern)',
          items: [
            "**Câu 3.2.a (Phân cách hàng ngàn `.` vs `,`):** Không hard-code logic chèn dấu chấm vào `Project`. Tách giao diện `INumberFormatter` với phương thức `formatNumber(long long amount) : string` và lớp `ThousandSeparatorFormatter(char sep)` (nhận tham số `'.'` cho `120.000.000` hoặc `','` cho `120,000,000`). Nhờ vậy đổi dấu phân cách chỉ cần truyền cấu hình mới, không sửa mã `Project`/`Idea`/`Mvp`.",
            '**Câu 3.2.b (Hỗ trợ nhiều đơn vị tiền tệ `đ` và `$`):** Tách giao diện `ICurrencyFormatter` (`formatCurrency(long long amount) : string`), tái sử dụng `INumberFormatter` qua quan hệ kết tập (*Aggregation*). Lớp `VndFormatter` dùng dấu `.` và gắn hậu tố `" đ"` (`120.000.000 đ`); lớp `UsdFormatter` dùng dấu `,`, quy đổi tỉ giá (nếu cần) và gắn tiền tố `"$ "` (`$ 120,000,000`). Sau này thêm EUR/JPY chỉ cần bổ sung lớp thực thi `ICurrencyFormatter` mới (tuân thủ **Open/Closed Principle**).',
            '**Câu 3.2.c (Cung cấp thêm chế độ in dạng bảng):** Tách hoàn toàn trách nhiệm trình bày (*Presentation*) ra khỏi lớp dữ liệu `Project` sang giao diện `IProjectPrinter` (`printAll(vector<Project*>)`, giữ con trỏ `ICurrencyFormatter*`). Tạo hai chiến lược cụ thể: `LineProjectPrinter` (in từng dòng như 3.1) và `TableProjectPrinter` (kẻ khung 4 cột `Loại dự án | Tên dự án | Thông tin | Kinh phí`, gọi đa hình `typeName()`, `name()`, `details()`, `grantMoney()` rồi định dạng qua `ICurrencyFormatter`).',
          ],
        },
        {
          type: 'diagram',
          title: 'Sơ đồ lớp cập nhật cho Câu 3.2.a + 3.2.b + 3.2.c (Formatter & Printer Strategy)',
          mermaid: `classDiagram
    class Project {
        <<abstract>>
        #string _name
        +name() string
        +typeName() string*
        +details() string*
        +grantMoney() long long*
        +totalMonths() int*
    }
    class Idea {
        -int _devMonths
        +typeName() string
        +details() string
        +grantMoney() long long
        +totalMonths() int
    }
    class Mvp {
        -int _runMonths
        -int _marketingMonths
        +typeName() string
        +details() string
        +grantMoney() long long
        +totalMonths() int
    }
    class INumberFormatter {
        <<interface>>
        +formatNumber(long long amount) string*
    }
    class ThousandSeparatorFormatter {
        -char _separator
        +ThousandSeparatorFormatter(char sep)
        +formatNumber(long long amount) string
    }
    class ICurrencyFormatter {
        <<interface>>
        +formatCurrency(long long amount) string*
    }
    class VndFormatter {
        -INumberFormatter* _numFmt
        +formatCurrency(long long amount) string
    }
    class UsdFormatter {
        -INumberFormatter* _numFmt
        -double _exchangeRate
        +formatCurrency(long long amount) string
    }
    class IProjectPrinter {
        <<interface>>
        #ICurrencyFormatter* _currencyFmt
        +printAll(vector~Project*~ projects) void*
    }
    class LineProjectPrinter {
        +printAll(vector~Project*~ projects) void
    }
    class TableProjectPrinter {
        +printAll(vector~Project*~ projects) void
    }

    Project <|-- Idea
    Project <|-- Mvp
    INumberFormatter <|.. ThousandSeparatorFormatter
    ICurrencyFormatter <|.. VndFormatter
    ICurrencyFormatter <|.. UsdFormatter
    VndFormatter o-- INumberFormatter
    UsdFormatter o-- INumberFormatter
    IProjectPrinter <|.. LineProjectPrinter
    IProjectPrinter <|.. TableProjectPrinter
    IProjectPrinter o-- ICurrencyFormatter
    IProjectPrinter ..> Project`,
        },
        {
          type: 'bullets',
          title: 'Câu 3.2.d — Thiết kế chiến lược tài trợ mới (Composite + Strategy/Decorator)',
          items: [
            '**Thay đổi 1 — Gói tài trợ đa thành phần (`Composite Pattern`):** Thay vì hàm `grantMoney()` chỉ trả về một số nguyên `int`, định nghĩa giao diện `IFundingItem` (`describe() : string`, `fiatAmountVnd() : long long`) gồm các thành phần lá: `FiatFunding` (số tiền VND), `CryptoFunding` (mã coin & số lượng), `OfficeFunding` (địa chỉ `"227 Nguyễn Văn Cừ P4 Q5"` + tên phòng cấp) và lớp tổ hợp `FundingPackage` chứa `vector<IFundingItem*>` để gom đồng thời tiền pháp định, crypto và văn phòng.',
            '**Thay đổi 2 — Quy tắc thưởng $+20\\%$ từ tháng thứ 7 (`Strategy` + `Decorator Pattern`):** Tách công thức tính tài trợ khỏi `Idea`/`Mvp` sang giao diện `IFundingStrategy` (`buildFunding(const Project&) : unique_ptr<FundingPackage>`). Lớp `Project` cung cấp `totalMonths()` và `baseMonthlyRate()` (20 triệu với `Idea`, 15 triệu với `Mvp`).',
            '**Cơ chế cộng thưởng linh hoạt:** `StandardFundingStrategy` tính gói cơ bản (tiền VND + crypto + văn phòng theo cấu hình). Lớp bọc `LongTermBonusDecorator` kế thừa `IFundingStrategy`, kiểm tra nếu `totalMonths() > 6` thì tính số tháng vượt $\\Delta m = \\text{totalMonths} - 6$ và bổ sung thêm `FiatFunding` trị giá $0.20 \\times \\Delta m \\times \\text{baseMonthlyRate}$ vào `FundingPackage` (ví dụ `VirtualHouse` 7 tháng nhận $6 \\times 20 + 1 \\times 20 \\times 1.2 = 144$ triệu VND). Thiết kế này cho phép bật/tắt hoặc chồng nhiều chính sách thưởng mới về sau mà không sửa mã `Project`.',
          ],
        },
        {
          type: 'diagram',
          title: 'Sơ đồ lớp cập nhật cho Câu 3.2.d (Composite FundingPackage + FundingStrategy/Decorator)',
          mermaid: `classDiagram
    class IFundingItem {
        <<interface>>
        +describe() string*
        +fiatAmountVnd() long long*
    }
    class FiatFunding {
        -long long _vnd
        +describe() string
        +fiatAmountVnd() long long
    }
    class CryptoFunding {
        -string _coinSymbol
        -double _amount
        +describe() string
        +fiatAmountVnd() long long
    }
    class OfficeFunding {
        -string _address
        -string _roomName
        +describe() string
        +fiatAmountVnd() long long
    }
    class FundingPackage {
        -vector~IFundingItem*~ _items
        +add(IFundingItem* item) void
        +describe() string
        +fiatAmountVnd() long long
    }
    class IFundingStrategy {
        <<interface>>
        +buildFunding(Project project) unique_ptr~FundingPackage~*
    }
    class StandardFundingStrategy {
        +buildFunding(Project project) unique_ptr~FundingPackage~
    }
    class LongTermBonusDecorator {
        -IFundingStrategy* _wrapped
        -int _thresholdMonths
        -double _bonusRate
        +buildFunding(Project project) unique_ptr~FundingPackage~
    }
    class Project {
        <<abstract>>
        #string _name
        #IFundingStrategy* _strategy
        +totalMonths() int*
        +baseMonthlyRate() long long*
        +evaluateFunding() unique_ptr~FundingPackage~
    }

    IFundingItem <|.. FiatFunding
    IFundingItem <|.. CryptoFunding
    IFundingItem <|.. OfficeFunding
    IFundingItem <|.. FundingPackage
    FundingPackage o-- IFundingItem
    IFundingStrategy <|.. StandardFundingStrategy
    IFundingStrategy <|.. LongTermBonusDecorator
    LongTermBonusDecorator o-- IFundingStrategy
    IFundingStrategy ..> FundingPackage
    Project o-- IFundingStrategy`,
        },
      ],
      pitfalls: [
        'Nhầm thứ tự tham số của `Mvp("FutureCar", 6, 3)`: đối chiếu với mẫu output (`Vận hành: 6 tháng. Marketing: 3 tháng.`), tham số đầu là **vận hành**, tham số sau là **marketing**.',
        'Dùng kiểu `int` để cộng tổng kinh phí có nguy cơ tràn số (`INT_MAX` $\\approx 2.14$ tỷ) nếu tổng tài trợ vượt 2.1 tỷ VND — trong thực tế và mở rộng 3.2 nên nâng cấp sang `long long` (vẫn tương thích với `main()` của 3.1 vì 610 triệu nằm gọn trong `int`).',
        'Trong 3.2.a–c, nhiều sinh viên sửa trực tiếp bằng `if/else` bên trong `Project::print()` (ví dụ `if (mode == TABLE)` hoặc `if (currency == USD)`), vi phạm nghiêm trọng nguyên lý **SRP** và **OCP** và sẽ bị trừ điểm thiết kế OOP.',
        'Trong 3.2.d, nhầm thưởng $+20\\%$ cho **toàn bộ** số tháng thay vì chỉ **từ tháng thứ 7 trở đi** (đề ghi rõ: *"từ tháng thứ 7 sẽ nhận thêm 20% tiền pháp định mỗi tháng"*).',
      ],
      relatedTopicId: 'CSC10003-c6-t2',
      sourceTag: 'Đề thật CQ2021 · HK2 2022–2023 (Trang 2–4)',
    },
  ],
};
