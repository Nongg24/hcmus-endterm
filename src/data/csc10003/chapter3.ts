import type { Chapter } from '../../types/exam';

export const csc10003Chapter3: Chapter = {
  id: 'CSC10003-c3',
  number: 3,
  title: 'Chương 3: Sơ đồ Lớp UML (Class Diagram) & Phân tích Thiết kế OOP',
  topics: [
    // =========================================================================
    // TOPIC 1: Ký pháp Sơ đồ Lớp UML (Class Diagram) & 6 Quan hệ Cốt lõi
    // =========================================================================
    {
      id: 'CSC10003-c3-t1',
      title: 'Ký pháp Sơ đồ Lớp UML (Class Diagram) & 6 Quan hệ Cốt lõi',
      summary:
        'Hệ thống hóa đầy đủ chuẩn ký pháp UML Class Diagram theo bài giảng OOP-06 / 05_Class Diagram (HCMUS): cấu trúc 3 ngăn của lớp, 4 phạm vi truy cập, static/abstract/interface, bội số Multiplicity, cơ chế mở rộng (Stereotype, Tagged Value, Constraint), 6 quan hệ cốt lõi và bảng ánh xạ trực tiếp từ UML sang mã C++17.',
      keywords: [
        'uml',
        'class diagram',
        'sơ đồ lớp',
        'visibility',
        'multiplicity',
        'dependency',
        'association',
        'aggregation',
        'composition',
        'generalization',
        'realization',
        'interface',
        'abstract',
        'static',
        'stereotype',
        'tagged value',
        'constraint',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Vai trò của UML Class Diagram trong đề thi Cuối kỳ CSC10003',
          content:
            'Trong cấu trúc đề thi Cuối kỳ OOP (100 phút, không dùng máy tính), **Sơ đồ lớp UML (Class Diagram)** là ngôn ngữ mô hình hóa tĩnh (*static view*) bắt buộc ở Câu 1 (thiết kế hệ thống, chiếm 3–4/10 điểm). Mọi lớp, thuộc tính, phương thức, ký hiệu truy cập và loại đường nối phải nhất quán tuyệt đối với mã C++ cài đặt.',
        },
        {
          type: 'bullets',
          title: '1. Cấu trúc 3 ngăn của một Lớp (Class) & Ký pháp chuẩn UML (`OOP-06` Slides 27–33)',
          items: [
            '**Ngăn 1 — Tên lớp (`Name`):** Định danh duy nhất trong cùng phạm vi/package, viết theo chuẩn `PascalCase` (vd: `Employee`, `Prescription`). Lớp **trừu tượng (*abstract*)** viết *in nghiêng* tên lớp (hoặc gắn stereotype `<<abstract>>`).',
            '**Ngăn 2 — Thuộc tính (`Attributes`):** Cú pháp `[phạm vi] tênThuộcTính : KiểuDữLiệu [= giáTrịMặcĐịnh] {ràng buộc}` (lưu ý kiểu dữ liệu đặt **sau dấu hai chấm `:`**, khác thứ tự trong C++). Ví dụ trong slide Bệnh viện: `-title: String {default = "Staff"}`, `-baseSalary: float {default = 11K}`.',
            '**Ngăn 3 — Phương thức (`Operations`):** Cú pháp `[phạm vi] tênHàm(thamSố1: Kiểu1, ...): KiểuTrảVề`. Hàm trừu tượng (*pure virtual*) viết *in nghiêng* hoặc gắn `<<abstract>>` (vd: `<<abstract>> +calcSalary(year: int): float`).',
            '**4 ký hiệu phạm vi truy cập (*Visibility*):** `+` là `public` (truy cập mọi nơi), `-` là `private` (chỉ trong chính lớp), `#` là `protected` (trong lớp và các lớp dẫn xuất), `~` là `package` (trong cùng gói/module theo chuẩn UML 2).',
            '**Thành viên `static` và *abstract*:** Trong bản vẽ UML chuẩn, thuộc tính/phương thức `static` (mức lớp) được **gạch chân** (trong Mermaid đánh dấu bằng hậu tố `$` ở cuối dòng); phương thức *abstract* được **in nghiêng** (trong Mermaid đánh dấu bằng hậu tố `*`).',
            '**Giao diện (`<<interface>>`):** Tập các phương thức thuần ảo đặc tả hợp đồng hành vi mà không chứa cài đặt; biểu diễn bằng stereotype `<<interface>>` (vd: `<<interface>> IDiagnosis`) hoặc ký hiệu hình tròn (*lollipop*).',
            '**Cơ chế mở rộng chuẩn UML (`OOP-06` Slides 41–44):** gồm **Stereotypes** (`<<interface>>`, `<<abstract>>`, `<<constructor>>`), **Tagged Values** (`{default = "Staff"}`, `{version = 2.0}`), và **Constraints** (`{age > 0}`, `{secure}`, `{male, female, or other}`).',
          ],
        },
        {
          type: 'table',
          title: '2. Bội số quan hệ (Multiplicity) ở hai đầu đường kết nối (`OOP-06` Slides 37–38)',
          headers: ['Ký hiệu UML', 'Ý nghĩa', 'Ví dụ điển hình', 'Ánh xạ phổ biến trong C++'],
          rows: [
            ['`1`', 'Chính xác 1 đối tượng (bắt buộc)', 'Mỗi `Order` thuộc đúng `1` `Customer`', 'Thành viên giá trị `T`, tham chiếu `T&`, hoặc `unique_ptr<T>` (khác null)'],
            ['`0..1`', 'Không có hoặc tối đa 1 đối tượng (tùy chọn)', 'Một `Employee` có `0..1` `Manager` trực tiếp', 'Con trỏ `T*` (có thể `nullptr`) hoặc `std::optional<T>`'],
            ['`0..*` hoặc `*`', 'Không giới hạn từ 0 trở lên', 'Một `Company` liên kết `0..*` `Person` (hoặc ngược lại)', '`std::vector<T>` / `std::vector<T*>` / `std::vector<unique_ptr<T>>` (có thể rỗng)'],
            ['`1..*`', 'Ít nhất 1 đối tượng trở lên (không được rỗng)', 'Một `University` có `1..*` `Faculty`; `Order` có `1..*` `OrderItem`', '`std::vector<...>` kèm bất biến kiểm tra `!vec.empty()`'],
            ['`m..n`', 'Trong đoạn từ $m$ đến $n$ đối tượng', 'Một `NhanVienPhucVu` phục vụ `0..5` `BanAn`', 'Mảng kích thước cố định hoặc `std::vector` kiểm tra ràng buộc ' + String.raw`$\le n$`],
          ],
        },
        {
          type: 'table',
          title: '3. Phân biệt sắc nét 6 Quan hệ Cốt lõi UML & Ánh xạ trực tiếp sang C++17',
          headers: [
            'Quan hệ UML',
            'Ký hiệu mũi tên',
            'Ngữ nghĩa & Vòng đời',
            'Ví dụ từ slide HCMUS',
            'Ánh xạ trực tiếp trong C++17',
          ],
          rows: [
            [
              '**1. Dependency** (Phụ thuộc)',
              'Nét đứt, mũi tên mở: `A ..> B`',
              '*"uses-a"* (yếu nhất). `A` dùng tạm `B` trong 1 thao tác; thay đổi ở `B` có thể ảnh hưởng `A`. Không giữ thuộc tính `B` lâu dài.',
              '`Patient ..> Prescription` (bệnh nhân dùng đơn thuốc)',
              '`B` xuất hiện làm **tham số hàm**, **biến cục bộ**, hoặc **kiểu trả về** của `A`: `void take(const Prescription& p);`',
            ],
            [
              '**2. Association** (Kết hợp)',
              'Nét liền: `A -- B` hoặc có hướng `A --> B`',
              '*"knows-a"*. Liên kết cấu trúc lâu dài giữa hai lớp độc lập, thường có tên quan hệ, vai trò (*role*) và *multiplicity*.',
              '`Doctor --> Prescription`, `Person "1..*" -- "0..*" Company`',
              '`A` lưu thuộc tính con trỏ/tham chiếu/ID trỏ tới `B`: `Prescription* lastRx;` hoặc `Customer* customer;`',
            ],
            [
              '**3. Aggregation** (Tụ hợp)',
              'Hình thoi **rỗng** ở phía Toàn thể: `Whole o-- Part`',
              '*"has-a"* lỏng (Toàn thể – Bộ phận). **Vòng đời độc lập**: `Whole` hủy thì `Part` vẫn sống và có thể thuộc nhiều `Whole`.',
              '`Faculty o-- Lecturer`, `Hospital o-- Employee`',
              '`Whole` nhận con trỏ/tham chiếu `Part` từ **bên ngoài** (`vector<Lecturer*>`) và **KHÔNG `delete`** trong `~Whole()`.',
            ],
            [
              '**4. Composition** (Hợp thành)',
              'Hình thoi **đặc** ở phía Toàn thể: `Whole *-- Part`',
              '*"owns-a"* chặt (Toàn thể – Bộ phận độc quyền). **Cha hủy → Con hủy theo**, `Part` chỉ thuộc duy nhất 1 `Whole`.',
              '`University *-- Faculty`, `Car *-- Engine`, `Order *-- OrderItem`',
              'Thành viên **theo giá trị** (`Engine eng;`, `vector<OrderItem>`) hoặc sở hữu độc quyền `std::unique_ptr<Faculty>` (tự hủy khi `Whole` hủy).',
            ],
            [
              '**5. Generalization** (Kế thừa)',
              'Nét liền, tam giác **rỗng** hướng về Cha: `Child --|> Parent`',
              '*"is-a"*. Lớp con thừa hưởng thuộc tính/phương thức của lớp cha và có thể mở rộng hoặc ghi đè (`override`).',
              '`Employee --|> Person`, `Doctor --|> Employee`',
              '`class Doctor : public Employee { ... };` (luôn dùng kế thừa `public` cho quan hệ *is-a* chuẩn).',
            ],
            [
              '**6. Realization** (Hiện thực hóa)',
              'Nét đứt, tam giác **rỗng** hướng về Interface: `Class ..|> Interface`',
              '*"implements"*. Lớp cụ thể cài đặt toàn bộ các phương thức thuần ảo trong hợp đồng `<<interface>>`.',
              '`Doctor ..|> IDiagnosis`',
              'C++ dùng lớp cơ sở thuần ảo (`= 0` + `virtual ~I() = default;`) và lớp con kế thừa công khai `class Doctor : public IDiagnosis`.',
            ],
          ],
        },
        {
          type: 'diagram',
          title: 'Sơ đồ lớp UML tổng hợp đầy đủ 6 quan hệ cốt lõi (dựa trên mô hình Bệnh viện & Đại học — OOP-06)',
          mermaid: `classDiagram
    class IDiagnosis {
        <<interface>>
        +basicExamine()* void
    }
    class Person {
        <<abstract>>
        #string name
        +Person(string name)
        +getName() string
    }
    class Patient {
        +takeMedicine(Prescription p) void
    }
    class Doctor {
        -string specialty
        +basicExamine() void
        +prescribe(string med) Prescription
    }
    class Prescription {
        -string medicine
        +print() void
    }
    class University {
        -string name
        +createFaculty(string title) Faculty
    }
    class Faculty {
        -string title
        +addLecturer(Lecturer lec) void
    }
    class Lecturer {
        -string name
        +getName() string
    }

    Person <|-- Patient : Generalization
    Person <|-- Doctor : Generalization
    IDiagnosis <|.. Doctor : Realization
    Doctor --> Prescription : Association
    Patient ..> Prescription : Dependency
    University "1" *-- "1..*" Faculty : Composition
    Faculty "0..*" o-- "0..*" Lecturer : Aggregation`,
        },
        {
          type: 'code',
          title: 'Ánh xạ trọn vẹn 6 quan hệ UML trên sang mã C++17 (đã biên dịch & kiểm chứng bằng g++)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

// 1. Realization (..|>): <<interface>> IDiagnosis
class IDiagnosis {
public:
    virtual void basicExamine() const = 0;
    virtual ~IDiagnosis() = default;
};

// 2. Generalization (--|>): Person -> Patient / Doctor
class Person {
protected:
    string name;
public:
    explicit Person(string n) : name(move(n)) {}
    virtual ~Person() = default;
    const string& getName() const { return name; }
};

class Prescription {
    string medicine;
public:
    explicit Prescription(string med) : medicine(move(med)) {}
    void print() const { cout << "Don thuoc: " << medicine << "\\n"; }
};

// Dependency (..>): Patient chi dung Prescription qua tham so ham
class Patient : public Person {
public:
    explicit Patient(string n) : Person(move(n)) {}
    void takeMedicine(const Prescription& p) const {
        cout << name << " nhan -> ";
        p.print();
    }
};

// Generalization (--|>) + Realization (..|>) + Association (-->)
class Doctor : public Person, public IDiagnosis {
    string specialty;
public:
    Doctor(string n, string sp) : Person(move(n)), specialty(move(sp)) {}
    void basicExamine() const override {
        cout << "BS. " << name << " (" << specialty << ") kham tong quat.\\n";
    }
    Prescription prescribe(const string& med) const {
        return Prescription(med);
    }
};

// 3. Aggregation (o--): Faculty luu Lecturer* khong so huu (vong doi doc lap)
class Lecturer {
    string name;
public:
    explicit Lecturer(string n) : name(move(n)) {}
    const string& getName() const { return name; }
};

class Faculty {
    string title;
    vector<Lecturer*> lecturers;
public:
    explicit Faculty(string t) : title(move(t)) {}
    void addLecturer(Lecturer* lec) { lecturers.push_back(lec); }
    void show() const {
        cout << "Khoa " << title << " (" << lecturers.size() << " GV)\\n";
    }
};

// 4. Composition (*--): University so huu doc quyen Faculty (unique_ptr)
class University {
    string name;
    vector<unique_ptr<Faculty>> faculties;
public:
    explicit University(string n) : name(move(n)) {}
    Faculty* createFaculty(const string& t) {
        faculties.push_back(make_unique<Faculty>(t));
        return faculties.back().get();
    }
    void summary() const {
        cout << "Truong " << name << ":\\n";
        for (const auto& f : faculties) f->show();
    }
};

int main() {
    Doctor doc("Minh", "Noi khoa");
    Patient pat("An");
    doc.basicExamine();
    Prescription rx = doc.prescribe("Paracetamol 500mg");
    pat.takeMedicine(rx);

    Lecturer gv("Thay Huy");
    {
        University hcmus("HCMUS");
        Faculty* fit = hcmus.createFaculty("CNTT");
        fit->addLecturer(&gv);
        hcmus.summary();
    } // University huy -> Faculty huy theo; gv van ton tai!
    cout << "Sau khi truong dong cua, GV van ton tai: " << gv.getName() << "\\n";
    return 0;
}`,
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Thang đo độ gắn kết (Coupling Ladder) của 4 quan hệ liên kết',
            content:
              '[Gợi ý tư duy] Hãy sắp xếp 4 quan hệ *không phải kế thừa* theo trục **độ chặt của vòng đời tăng dần**: **Dependency (`..>`)** ("mượn dùng thoáng qua trong 1 hàm") $\\rightarrow$ **Association (`-->`)** ("giữ địa chỉ liên lạc lâu dài") $\\rightarrow$ **Aggregation (`o--`)** ("gom vào tập hợp nhưng ai sống đời nấy") $\\rightarrow$ **Composition (`*--`)** ("sinh tử có nhau, cha chết con chết theo"). Chỉ cần tự hỏi 2 câu: *(1) Có lưu làm thuộc tính không?* và *(2) Cha hủy thì con có bị hủy theo không?* là chốt được đúng mũi tên 100%!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Mẹo nhớ vị trí đặt hình thoi & tam giác không bao giờ vẽ ngược',
            content:
              '[Gợi ý tư duy] **Hình thoi (`o` hoặc `*`) luôn dính sát vào phía TOÀN THỂ (Whole / Cái chứa)** — hãy tưởng tượng hình thoi là "cái túi" đựng bộ phận bên trong (`University *-- Faculty`: túi nằm ở `University`). **Tam giác rỗng (`--|>`, `..|>`) luôn chĩa vào phía CHA / INTERFACE** — đọc là "Con trỏ lên Cha" (`Doctor --|> Employee`).',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Quy trình 3 câu hỏi phân loại nhanh 6 quan hệ UML khi đọc đề hoặc dịch từ C++',
            items: [
              '**Câu hỏi 1 — Có phải quan hệ *is-a* (kế thừa / thực thi hợp đồng) không?** Nếu `B` kế thừa lớp `A` có trạng thái/cài đặt → **Generalization (`B --|> A`)**. Nếu `B` cài đặt hoàn toàn một lớp thuần ảo không dữ liệu (`<<interface>>`) → **Realization (`B ..|> I`)**.',
              '**Câu hỏi 2 — Nếu không phải *is-a*, `A` có lưu `B` thành thuộc tính dữ liệu (member field) không?** Nếu KHÔNG (chỉ xuất hiện ở tham số hàm, biến cục bộ, hoặc kiểu trả về) → chắc chắn là **Dependency (`A ..> B`)**.',
              '**Câu hỏi 3 — Nếu `A` có lưu `B` làm thuộc tính, `B` có phải bộ phận thuộc sở hữu độc quyền của `A` và bị hủy theo `A` không?** Nếu CÓ (C++: biến giá trị `B`, `vector<B>`, `unique_ptr<B>`, hay `new`/`delete` nội bộ) → **Composition (`A *-- B`)**. Nếu là quan hệ toàn thể – bộ phận nhưng vòng đời độc lập (`B*` truyền từ ngoài, không `delete`) → **Aggregation (`A o-- B`)**. Nếu chỉ là liên kết ngang hàng hai thực thể độc lập → **Association (`A --> B`)**.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề ghi "Khi X bị xóa/hủy thì tất cả Y thuộc X cũng bị xóa theo" hoặc C++ dùng `vector<Y>` / `unique_ptr<Y>`.',
            method: 'Vẽ **Composition (`X *-- Y`)** với hình thoi **đặc** gắn vào `X`.',
            note: 'Đầu phía `X` trong Composition luôn có multiplicity tối đa là `1` (hoặc `0..1`), vì bộ phận không thể thuộc đồng thời hai chủ sở hữu độc quyền.',
          },
          {
            signal: 'Đề ghi "X gồm nhiều Y, nhưng Y có thể chuyển sang X khác hoặc tồn tại độc lập" hoặc C++ truyền `Y*` từ ngoài vào `add(Y*)`.',
            method: 'Vẽ **Aggregation (`X o-- Y`)** với hình thoi **rỗng** gắn vào `X`.',
            note: 'Tuyệt đối không gọi `delete` lên con trỏ `Y*` trong hàm hủy `~X()`.',
          },
          {
            signal: 'Lớp `A` chỉ gọi `b.print()` qua tham số `void f(const B& b)` mà không khai báo trường dữ liệu kiểu `B`.',
            method: 'Vẽ **Dependency (`A ..> B`)** nét đứt mũi tên mở hướng về `B`.',
            note: 'Không vẽ nhầm thành Association nét liền khi không có thuộc tính lưu trữ.',
          },
          {
            signal: 'Lớp cơ sở chỉ gồm toàn hàm thuần ảo `= 0` và `virtual ~I() = default;` (không thuộc tính trạng thái).',
            method: 'Gắn stereotype `<<interface>>` và dùng **Realization (`..|>`)** nét đứt tam giác rỗng.',
            note: 'Nếu lớp cơ sở có sẵn thuộc tính chung (`hoTen`, `namVaoLam`) và phương thức dùng chung → dùng `<<abstract>>` + **Generalization (`--|>`)** nét liền.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c3-t1-ex1',
          title: 'Giải mã Sơ đồ lớp Hệ thống Bệnh viện (`OOP-06` Slides 26–43) & Ánh xạ sang C++',
          difficulty: 'basic',
          problem:
            'Trong sơ đồ lớp Bệnh viện chuẩn của bài giảng `OOP-06`: `Person` (*abstract*: `+name: String`, `#age: int {age > 0}`) là lớp cha của `Patient` và `Employee` (*abstract*: `-baseSalary: float {default = 11K}`, `<<abstract>> +calcSalary(year: int): float`). `Doctor`, `Nurse`, `Clerk` kế thừa `Employee`, trong đó `Doctor` hiện thực giao diện `<<interface>> Diagnosis`. `Hospital` chứa tập hợp `Employee` (tồn tại độc lập) và liên kết với `Patient`. `Patient` sử dụng `Prescription` do `Doctor` kê. Hãy xác định chính xác từng loại quan hệ UML, bội số (multiplicity) hợp lý và khai báo khung lớp C++ tương ứng.',
          thinkingSteps: [
            'Bước 1: Xác định các phân cấp kế thừa (*is-a*): `Patient --|> Person`, `Employee --|> Person`, và `Doctor / Nurse / Clerk --|> Employee` (đều là Generalization nét liền tam giác rỗng).',
            'Bước 2: Xác định giao diện (`<<interface>> Diagnosis`): `Doctor` cài đặt hợp đồng khám bệnh → Realization `Doctor ..|> Diagnosis` (nét đứt tam giác rỗng).',
            'Bước 3: Xét vòng đời giữa `Hospital` và `Employee`: nhân viên/bác sĩ là con người có thể chuyển bệnh viện hoặc vẫn tồn tại nếu bệnh viện đóng cửa → Aggregation `Hospital "1" o-- "1..*" Employee` (hình thoi rỗng ở `Hospital`).',
            'Bước 4: Xét `Doctor` – `Prescription` (Association `1` – `0..*`), `Hospital` – `Patient` (Association `1` – `0..*`), và `Patient` – `Prescription` (Dependency `Patient ..> Prescription` vì bệnh nhân sử dụng đơn thuốc).',
          ],
          solutionSteps: [
            {
              type: 'table',
              title: 'Bảng xác định quan hệ UML & cơ sở C++ tương ứng',
              headers: ['Cặp lớp', 'Quan hệ UML', 'Multiplicity gợi ý', 'Cài đặt tương ứng trong C++'],
              rows: [
                ['`Employee`, `Patient` $\\rightarrow$ `Person`', 'Generalization (`--|>`)', '—', '`class Employee : public Person` (`Person` có `virtual ~Person()`)'],
                ['`Doctor`, `Nurse`, `Clerk` $\\rightarrow$ `Employee`', 'Generalization (`--|>`)', '—', '`class Doctor : public Employee` + override `calcSalary(int)`'],
                ['`Doctor` $\\rightarrow$ `Diagnosis`', 'Realization (`..|>`)', '—', '`class Doctor : public Employee, public Diagnosis`'],
                ['`Hospital` $\\rightarrow$ `Employee`', 'Aggregation (`o--`)', '`1` — `1..*`', '`vector<Employee*> staff;` (không `delete` trong `~Hospital()`)'],
                ['`Doctor` $\\rightarrow$ `Prescription`', 'Association (`-->`)', '`1` — `0..*`', 'Bác sĩ phát hành/liên kết danh sách đơn thuốc đã kê'],
                ['`Patient` $\\rightarrow$ `Prescription`', 'Dependency (`..>`)', '—', '`void follow(const Prescription& rx);` (dùng qua tham số)'],
              ],
            },
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML chuẩn hóa từ bài giảng OOP-06 (Hospital System)',
              mermaid: `classDiagram
    class Person {
        <<abstract>>
        +string name
        #int age
        #string address
    }
    class Employee {
        <<abstract>>
        -string title
        -float baseSalary
        +calcSalary(int year)* float
    }
    class Diagnosis {
        <<interface>>
        +basicExamine()* void
        +takeXray()* void
    }
    class Doctor {
        #string specialty
        -int cases
        +calcSalary(int year) float
        +basicExamine() void
        +takeXray() void
    }
    class Nurse {
        +float hourRate
        +calcSalary(int year) float
    }
    class Patient {
        +string healthPrecondition
    }
    class Hospital {
        +string name
        +string address
    }
    class Prescription {
        +string items
        +string date
        +print() void
    }

    Person <|-- Patient
    Person <|-- Employee
    Employee <|-- Doctor
    Employee <|-- Nurse
    Diagnosis <|.. Doctor
    Hospital "1" o-- "1..*" Employee
    Hospital "1" -- "0..*" Patient
    Doctor "1" --> "0..*" Prescription
    Patient ..> Prescription`,
            },
          ],
          pitfalls: [
            'Vẽ ngược mũi tên kế thừa từ `Person` chỉ sang `Employee` (đúng phải là tam giác rỗng chĩa vào lớp cha `Person`).',
            'Nhầm `Hospital` – `Employee` thành Composition (`*--`): bệnh viện giải thể không làm con người (`Employee`) bị hủy diệt theo!',
            'Quên ghi `<<abstract>>` (hoặc in nghiêng) cho `Employee` và `calcSalary()`, khiến sơ đồ không thể hiện được lớp cơ sở trừu tượng.',
          ],
        },
        {
          id: 'csc10003-c3-t1-ex2',
          title: 'Phân biệt Aggregation (`o--`) vs Composition (`*--`) vs Dependency (`..>`) trên 6 cặp thực tế',
          difficulty: 'medium',
          problem:
            'Xác định loại quan hệ UML chính xác nhất (kèm chiều ký hiệu và lý do vòng đời) cho 6 cặp đối tượng sau: (1) `University` – `Faculty`; (2) `Faculty` – `Lecturer`; (3) `Order` – `OrderItem`; (4) `Library` – `Book`; (5) `House` – `Room`; (6) `Order` – `InvoicePrinter` (chỉ truyền vào hàm `printReceipt(InvoicePrinter&)`).',
          thinkingSteps: [
            'Kiểm tra từng cặp theo 2 tiêu chí: (a) Có lưu thuộc tính thành viên không? (b) Xóa đối tượng chứa có làm mất ý nghĩa / hủy diệt đối tượng con không?',
            'Cặp (1) `University`–`Faculty` (`OOP-06` Slide 38), (3) `Order`–`OrderItem`, (5) `House`–`Room`: bộ phận gắn sống chết với toàn thể, không thể tồn tại độc lập bên ngoài → Composition (`*--`).',
            'Cặp (2) `Faculty`–`Lecturer` (`OOP-06` Slide 38) và (4) `Library`–`Book` (`05_Inheritance` Slide 26): giảng viên / sách có thể tồn tại độc lập hoặc chuyển sang khoa / thư viện khác → Aggregation (`o--`).',
            'Cặp (6) `Order` chỉ nhận `InvoicePrinter&` làm tham số trong 1 hàm, không lưu trữ làm thuộc tính → Dependency (`..>`).',
          ],
          solutionSteps: [
            {
              type: 'table',
              title: 'Kết quả phân loại 6 cặp quan hệ & Cài đặt C++ chuẩn',
              headers: ['Cặp đối tượng', 'Quan hệ UML', 'Kiểm chứng vòng đời', 'Khai báo C++ điển hình'],
              rows: [
                ['(1) `University` – `Faculty`', '**Composition** (`University *-- Faculty`)', 'Trường giải thể → các Khoa thuộc trường không còn tồn tại.', '`vector<unique_ptr<Faculty>> faculties;`'],
                ['(2) `Faculty` – `Lecturer`', '**Aggregation** (`Faculty o-- Lecturer`)', 'Khoa sáp nhập/giải thể → Giảng viên vẫn tồn tại, dạy khoa khác.', '`vector<Lecturer*> lecturers;`'],
                ['(3) `Order` – `OrderItem`', '**Composition** (`Order *-- OrderItem`)', 'Hủy đơn hàng → mọi dòng chi tiết đơn hàng biến mất theo.', '`vector<OrderItem> items;`'],
                ['(4) `Library` – `Book`', '**Aggregation** (`Library o-- Book`)', 'Thư viện đóng cửa → quyển sách vật lý vẫn còn, chuyển thư viện khác.', '`vector<Book*> books;`'],
                ['(5) `House` – `Room`', '**Composition** (`House *-- Room`)', 'Phá dỡ ngôi nhà → các căn phòng không thể tồn tại tách rời.', '`vector<Room> rooms;`'],
                ['(6) `Order` – `InvoicePrinter`', '**Dependency** (`Order ..> InvoicePrinter`)', '`Order` không sở hữu máy in, chỉ dùng tạm trong 1 lời gọi hàm.', '`void printReceipt(InvoicePrinter& pr) const;`'],
              ],
            },
          ],
          pitfalls: [
            'Nhầm lẫn *vật lý* với *nghiệp vụ*: với `Order` – `Product` (sản phẩm danh mục) là Aggregation/Association, còn `Order` – `OrderItem` (dòng hàng trong đơn đó) mới là **Composition**!',
            'Dùng Composition (`*--`) cho `Faculty` – `Lecturer` là sai trực tiếp với ví dụ chuẩn trong slide `OOP-06` Slide 38.',
          ],
        },
        {
          id: 'csc10003-c3-t1-ex3',
          title: 'Dịch ngược mã C++17 sang Sơ đồ lớp UML chuẩn xác',
          difficulty: 'hard',
          problem:
            'Cho đoạn mã C++17 dưới đây (đã kiểm chứng biên dịch sạch bằng `g++`). Hãy vẽ sơ đồ lớp UML tương ứng thể hiện đầy đủ phạm vi truy cập (`+`/`-`), stereotype `<<interface>>`, và đúng loại mũi tên cho mọi cặp lớp.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class INotifier {
public:
    virtual void send(const string& msg) const = 0;
    virtual ~INotifier() = default;
};

class EmailNotifier : public INotifier {
public:
    void send(const string& msg) const override {
        cout << "[Email] " << msg << "\\n";
    }
};

class Customer {
    string name;
public:
    explicit Customer(string n) : name(move(n)) {}
    const string& getName() const { return name; }
};

class OrderItem {
    string product;
    int qty;
    double unitPrice;
public:
    OrderItem(string p, int q, double price)
        : product(move(p)), qty(q), unitPrice(price) {}
    double subtotal() const { return qty * unitPrice; }
};

class Order {
    Customer* customer;
    vector<OrderItem> items;
public:
    explicit Order(Customer* c) : customer(c) {}
    void addItem(const string& p, int q, double price) {
        items.emplace_back(p, q, price);
    }
    double total() const {
        double s = 0;
        for (const auto& it : items) s += it.subtotal();
        return s;
    }
    void confirm(const INotifier& notifier) const {
        notifier.send("Don hang cua " + customer->getName()
                      + " tong = " + to_string(static_cast<int>(total())));
    }
};

int main() {
    Customer kh("Binh");
    Order ord(&kh);
    ord.addItem("Sach OOP", 2, 120000);
    ord.addItem("But bi", 3, 5000);
    EmailNotifier email;
    ord.confirm(email);
    return 0;
}`,
          },
          thinkingSteps: [
            'Quét từng lớp: `INotifier` chỉ có hàm thuần ảo `send() = 0` và `virtual ~INotifier() = default` → `<<interface>> INotifier`. `EmailNotifier : public INotifier` → Realization `EmailNotifier ..|> INotifier`.',
            'Quét thuộc tính của `Order`: (1) `Customer* customer;` được truyền từ ngoài vào constructor và không bị `delete` trong `~Order()` → Association có hướng `Order --> Customer` (multiplicity `0..*` ở `Order`, `1` ở `Customer`).',
            '(2) `vector<OrderItem> items;` lưu theo giá trị trực tiếp bên trong `Order`, sinh ra qua `emplace_back` và tự hủy cùng `Order` → Composition `Order "1" *-- "0..*" OrderItem`.',
            'Quét tham số các phương thức của `Order`: `confirm(const INotifier& notifier)` dùng `INotifier` làm tham số mà không lưu thành trường dữ liệu → Dependency `Order ..> INotifier`.',
            'Kiểm tra kết quả chạy thực tế: `2 * 120000 + 3 * 5000 = 255000` → stdout in `[Email] Don hang cua Binh tong = 255000`.',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML dịch ngược từ mã C++17',
              mermaid: `classDiagram
    class INotifier {
        <<interface>>
        +send(string msg)* void
    }
    class EmailNotifier {
        +send(string msg) void
    }
    class Customer {
        -string name
        +Customer(string n)
        +getName() string
    }
    class OrderItem {
        -string product
        -int qty
        -double unitPrice
        +subtotal() double
    }
    class Order {
        +Order(Customer c)
        +addItem(string p, int q, double price) void
        +total() double
        +confirm(INotifier notifier) void
    }

    INotifier <|.. EmailNotifier : Realization
    Order "0..*" --> "1" Customer : Association
    Order "1" *-- "0..*" OrderItem : Composition
    Order ..> INotifier : Dependency`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy kiểm chứng (stdout từ g++)',
              language: 'plaintext',
              code: `[Email] Don hang cua Binh tong = 255000`,
            },
          ],
          pitfalls: [
            'Liệt kê lại thuộc tính `customer` và `items` vừa ở ngăn Attributes của `Order` VỪA vẽ đường Association/Composition — trong chuẩn UML chuyên nghiệp, khi đã vẽ đường quan hệ với vai trò/multiplicity thì không cần lặp lại thuộc tính tham chiếu đó bên trong hộp lớp (hoặc chỉ giữ thuộc tính nguyên thủy).',
            'Vẽ `Order ..> EmailNotifier` thay vì `Order ..> INotifier`: đọc kỹ chữ ký `confirm(const INotifier&)` — `Order` chỉ phụ thuộc vào trừu tượng `INotifier` (đúng nguyên lý DIP!).',
          ],
        },
      ],
      quickChecklist: [
        'Vẽ đúng cấu trúc 3 ngăn (`Name` / `Attributes` / `Operations`) với kiểu dữ liệu đặt sau dấu `:` và đúng 4 ký hiệu `+`, `-`, `#`, `~`.',
        'Phân biệt chính xác hình thoi rỗng `o--` (Aggregation, vòng đời độc lập) và hình thoi đặc `*--` (Composition, cha hủy con hủy).',
        'Đặt hình thoi ở đúng phía Toàn thể (Whole) và mũi tên tam giác rỗng chỉ đúng vào phía Lớp cha / Interface.',
        'Phân biệt Dependency (`..>`, tham số/biến cục bộ) với Association (`-->`, thuộc tính lưu trữ lâu dài).',
        'Phân biệt Generalization (`--|>`, kế thừa lớp có trạng thái/cài đặt) với Realization (`..|>`, cài đặt `<<interface>>`).',
        'Ghi rõ Multiplicity (`1`, `0..1`, `0..*`, `1..*`) ở hai đầu quan hệ khi vẽ sơ đồ Câu 1.',
      ],
      flashcards: [
        {
          id: 'csc10003-c3-t1-fc1',
          question: 'Khác biệt cốt lõi nhất giữa Aggregation (`o--`) và Composition (`*--`) trong UML & C++ là gì?',
          answer:
            'Cả hai đều là quan hệ Toàn thể–Bộ phận (*has-a*), nhưng **Composition (`*--`, hình thoi đặc)** ràng buộc sở hữu độc quyền và **cha hủy → con hủy theo** (C++: biến giá trị hoặc `unique_ptr`), còn **Aggregation (`o--`, hình thoi rỗng)** có **vòng đời độc lập** (C++: con trỏ/tham chiếu truyền từ ngoài, không `delete` trong `~Whole()`).',
          tag: 'UML Relationships',
        },
        {
          id: 'csc10003-c3-t1-fc2',
          question: 'Trong UML Class Diagram, 4 ký hiệu `+`, `-`, `#`, `~` lần lượt biểu diễn phạm vi truy cập nào?',
          answer: '`+` = `public`, `-` = `private`, `#` = `protected`, `~` = `package` (cùng gói/module).',
          tag: 'UML Syntax',
        },
        {
          id: 'csc10003-c3-t1-fc3',
          question: 'Khi nào vẽ mũi tên Dependency (`..>`) thay vì Association (`-->`)?',
          answer:
            'Vẽ **Dependency (`A ..> B`)** khi lớp `A` chỉ sử dụng tạm `B` thông qua **tham số hàm, biến cục bộ, hoặc kiểu trả về** mà **không** lưu trữ `B` làm thuộc tính thành viên của `A`.',
          tag: 'UML Relationships',
        },
        {
          id: 'csc10003-c3-t1-fc4',
          question: 'Generalization (`--|>`) và Realization (`..|>`) khác nhau ở điểm nào?',
          answer:
            '**Generalization (`--|>`, nét liền)** là kế thừa từ một lớp cha (cụ thể hoặc `<<abstract>>` có thuộc tính/cài đặt chung); **Realization (`..|>`, nét đứt)** là lớp cụ thể hiện thực hợp đồng hành vi thuần ảo của một `<<interface>>`.',
          tag: 'UML Relationships',
        },
        {
          id: 'csc10003-c3-t1-fc5',
          question: 'Trong UML chuẩn (`OOP-06`), thành viên `static` và thành viên *abstract* được biểu diễn như thế nào?',
          answer:
            'Thành viên `static` (mức lớp) được **gạch chân** (underline); lớp hoặc phương thức *abstract* được viết **in nghiêng** (*italic*) hoặc gắn stereotype `<<abstract>>`.',
          tag: 'UML Syntax',
        },
        {
          id: 'csc10003-c3-t1-fc6',
          question: '3 cơ chế mở rộng chuẩn (Extensibility Mechanisms) của UML trong bài giảng `OOP-06` là gì?',
          answer:
            '(1) **Stereotypes** (`<<interface>>`, `<<abstract>>`, `<<constructor>>`); (2) **Tagged Values** (`{default = "Staff"}`); (3) **Constraints** (`{age > 0}`, `{secure}`).',
          tag: 'UML Extensibility',
        },
      ],
    },

    // =========================================================================
    // TOPIC 2: Quy trình Phân tích Thiết kế OOP & Lập luận Khả năng Mở rộng
    // =========================================================================
    {
      id: 'CSC10003-c3-t2',
      title: 'Quy trình Phân tích Thiết kế OOP & Lập luận Khả năng Mở rộng (Trọng tâm Câu 1 = 4/10đ)',
      summary:
        'Quy trình 4 bước thực chiến chuyển đề bài văn bản thành Sơ đồ lớp UML chuẩn mực, nguyên tắc vàng Ưu tiên Composition hơn Inheritance (tránh bùng nổ tổ hợp M x N lớp), 5 nguyên lý SOLID (đặc biệt SRP, OCP, LSP, DIP) và khung lập luận khả năng mở rộng ăn trọn 4/10 điểm Câu 1 Cuối kỳ.',
      keywords: [
        'phân tích thiết kế oop',
        'quy trình 4 bước',
        'danh từ động từ',
        'composition over inheritance',
        'solid',
        'srp',
        'ocp',
        'lsp',
        'isp',
        'dip',
        'khả năng mở rộng',
        'câu 1 cuối kỳ',
        'rectangle square',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Bí quyết ăn trọn 4/10 điểm Câu 1 (Phân tích Thiết kế & Khả năng Mở rộng)',
          content:
            'Đề thi Cuối kỳ CSC10003 không chỉ chấm hình vẽ sơ đồ lớp, mà còn chấm **tư duy phân rã hướng đối tượng** và **lập luận chứng minh khả năng mở rộng (Extensibility)** khi nghiệp vụ bổ sung loại đối tượng mới hoặc thay đổi quy tắc tính toán. Nắm vững Quy trình 4 bước + 5 nguyên lý **SOLID** dưới đây giúp bài làm thuyết phục tuyệt đối.',
        },
        {
          type: 'bullets',
          title: '1. Quy trình 4 bước từ Đề bài văn bản → Sơ đồ lớp UML hoàn chỉnh (`OOP-06` Slides 45–47)',
          items: [
            '**Bước 1 — Lọc Danh từ (Noun Extraction) → Xác định Lớp & Thuộc tính:** Đọc đề và gạch chân mọi danh từ. Danh từ có **trạng thái nội tại + hành vi độc lập** (vd: `Employee`, `Invoice`, `Room`, `Shape`) trở thành **Lớp (Class)**; danh từ chỉ giá trị đơn lẻ mô tả lớp khác (vd: `name`, `unitPrice`, `days`) trở thành **Thuộc tính (Attribute)**. Nhóm các lớp cùng vai trò nghiệp vụ để rút ra **Lớp cơ sở trừu tượng (`<<abstract>>`)** hoặc **Giao diện (`<<interface>>`)**.',
            '**Bước 2 — Lọc Động từ (Verb Extraction) → Phân bổ Trách nhiệm & Phương thức:** Gắn mỗi động từ (tính lương, tính tiền thuê, xuất hóa đơn, kiểm tra chỗ trống...) vào **đúng lớp đang nắm giữ dữ liệu cần thiết** (*Information Expert*). Tránh dồn hết `if-else` tính toán vào lớp quản lý trung tâm (`God Class` như `Company` hay `Hotel`).',
            '**Bước 3 — Xác định Quan hệ (`is-a` vs `has-a`) & Ưu tiên Composition hơn Inheritance:** Chỉ dùng kế thừa (`--|>`) khi quan hệ *is-a* thực sự thỏa thay thế hành vi (LSP) và không tạo trục biến thiên chéo. Khi đối tượng có **nhiều chiều thay đổi độc lập** (vd: *Hình dạng* $\\times$ *Kiểu bút vẽ*, hay *Loại phòng* $\\times$ *Chính sách giảm giá*), **tách chiều biến thiên thứ hai thành `<<interface>>` rồi ghép bằng Composition (`*--`)**!',
            '**Bước 4 — Kiểm định bằng SOLID & Viết Lập luận Mở rộng:** Kiểm tra xem khi thêm 1 loại thực thể mới hoặc 1 quy tắc giảm giá mới, ta có phải sửa dòng nào trong lớp quản lý cũ hay không. Nếu câu trả lời là **KHÔNG** (0 dòng sửa code cũ, chỉ thêm lớp con mới) → thiết kế đạt chuẩn **OCP & DIP**!',
          ],
        },
        {
          type: 'table',
          title: '2. Năm nguyên lý SOLID — Trọng tâm thực chiến trong đề thi OOP HCMUS',
          headers: ['Nguyên lý', 'Phát biểu cốt lõi', 'Dấu hiệu vi phạm phổ biến', 'Cách thiết kế chuẩn để ghi điểm'],
          rows: [
            [
              '**SRP** (Single Responsibility)',
              'Mỗi lớp chỉ nên đảm nhận **một trách nhiệm duy nhất** (1 lý do để thay đổi).',
              'Lớp `Employee` vừa tính lương, vừa định dạng HTML/JSON, vừa lưu xuống file.',
              'Tách riêng mô hình dữ liệu/nghiệp vụ (`Employee`), chính sách tính toán (`IPayPolicy`), và lớp xuất báo cáo (`ReportPrinter`).',
            ],
            [
              '**OCP** (Open/Closed) ★',
              '**Mở để mở rộng, Đóng để sửa đổi** (*Open for extension, Closed for modification*).',
              'Dùng `enum Type` + `if (type == A) ... else if (type == B)` trong hàm `tongLuong()`. Thêm loại `C` phải sửa code cũ!',
              'Định nghĩa lớp trừu tượng / interface có hàm ảo (`calcSalary() = 0`). Thêm loại `C` chỉ cần tạo lớp con kế thừa và `override`; hàm `tongLuong()` giữ nguyên 100%!',
            ],
            [
              '**LSP** (Liskov Substitution) ★',
              'Đối tượng lớp con phải **thay thế được** lớp cha ở mọi ngữ cảnh mà không phá vỡ đúng đắn hay bất biến.',
              'Cho `Square` kế thừa `Rectangle` có `setWidth()` và `setHeight()` độc lập → gọi `r.setWidth(4); r.setHeight(5);` trên `Square` cho diện tích 25 thay vì 20!',
              'Không kế thừa chỉ vì giống toán học nếu bất biến hành vi mâu thuẫn; đưa cả `Rectangle` và `Square` cùng thực thi `IShape { area() = 0 }`.',
            ],
            [
              '**ISP** (Interface Segregation)',
              'Không ép lớp cài đặt những phương thức nó không dùng; tách thành các interface nhỏ chuyên biệt.',
              'Một interface `IWorker` gộp cả `code()`, `design()`, `manageTeam()` ép `Tester` cài hàm rỗng.',
              'Tách nhỏ theo đúng khả năng: `IPayable`, `IPrintable`, `IDiscountable` — lớp nào cần vai trò nào thì thực thi giao diện đó.',
            ],
            [
              '**DIP** (Dependency Inversion) ★',
              'Mô-đun cấp cao **không phụ thuộc trực tiếp vào mô-đun cấp thấp**; cả hai cùng phụ thuộc vào **trừu tượng**.',
              '`PayrollSystem` giữ 3 mảng riêng `vector<SalariedEmployee>`, `vector<HourlyEmployee>`, `vector<Invoice>`.',
              '`PayrollSystem` chỉ giữ duy nhất `vector<unique_ptr<IPayable>>` — hoàn toàn không biết lớp cụ thể nào nằm bên dưới!',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Tại sao phải "Ưu tiên Composition hơn Inheritance" (Prefer Composition over Inheritance)?',
          content:
            'Kế thừa tạo liên kết **tĩnh lúc biên dịch (compile-time, white-box)** và làm bùng nổ số lượng lớp theo tích Đề-các $M \\times N$ khi có 2 trục biến thiên độc lập. Ví dụ (`10_Bai tap thiet ke.pdf` Bài 2): có $M = 3$ hình (`Line`, `Circle`, `Rectangle`) và $N = 2$ kiểu vẽ (`Brush`, `BallPen`). Nếu dùng kế thừa sẽ phải tạo $3 \\times 2 = 6$ lớp (`BrushCircle`, `BallPenCircle`...), thêm 1 kiểu bút mới phải tạo thêm 3 lớp! Ngược lại, dùng **Composition (`Shape *-- IPainter`)** chỉ cần $M + N = 5$ lớp, thêm bút mới chỉ tạo đúng **1 lớp**, thậm chí đổi bút động lúc *runtime* bằng `setPainter(...)`!',
        },
        {
          type: 'diagram',
          title: 'Minh họa ưu tiên Composition over Inheritance (`Shape` + `IPainter` — 10_Bai tap thiet ke.pdf Bài 2)',
          mermaid: `classDiagram
    class IPainter {
        <<interface>>
        +strokeName()* string
    }
    class Brush {
        +strokeName() string
    }
    class BallPen {
        +strokeName() string
    }
    class Shape {
        <<abstract>>
        #string color
        +setPainter(IPainter p) void
        +print()* void
    }
    class Circle {
        -double radius
        +print() void
    }
    class Rectangle {
        -double width
        -double height
        +print() void
    }
    class Image {
        +addShape(Shape s) void
        +print() void
    }

    IPainter <|.. Brush
    IPainter <|.. BallPen
    Shape "1" *-- "1" IPainter : Composition
    Shape <|-- Circle
    Shape <|-- Rectangle
    Image "1" *-- "0..*" Shape : Composition`,
        },
        {
          type: 'bullets',
          title: '3. Khung lập luận 3 ý chuẩn ăn trọn điểm "Giải thích khả năng mở rộng" (Câu 1)',
          items: [
            '**Ý 1 — Chỉ rõ Điểm mở rộng (*Extension Point*):** Nêu đích danh lớp cơ sở trừu tượng / giao diện đóng vai trò hợp đồng (vd: `IPayable`, `NhanVien`, `IDiscountPolicy`) và phương thức thuần ảo nào gánh phần thay đổi (`getPaymentAmount()`, `applyRoomCharge()`).',
            '**Ý 2 — Diễn giải Kịch bản mở rộng cụ thể (Thêm loại đối tượng / Đổi quy tắc mới):** Nêu rõ khi yêu cầu thêm 1 thực thể mới (vd: `Contractor` hoặc `PhongVIP`) hay 1 chính sách giảm giá mới (vd: `HolidayDiscount`), lập trình viên **chỉ cần tạo 1 lớp con mới** kế thừa/hiện thực giao diện và `override` phương thức ảo tương ứng.',
            '**Ý 3 — Chứng minh 0 dòng sửa mã cũ (OCP + DIP):** Khẳng định lớp quản lý cấp cao (`PayrollSystem`, `CongTy`, `KhachSan`) chỉ làm việc qua con trỏ lớp cơ sở/interface (`vector<unique_ptr<IPayable>>`), nhờ liên kết động (*dynamic binding*) mà vòng lặp tính tổng, in ấn, tìm kiếm **không phải sửa bất kỳ dòng mã nào**, không phát sinh rủi ro hồi quy (*regression bug*) trên mã đã kiểm thử.',
          ],
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy tắc "Đóng gói phần thay đổi" (Encapsulate what varies)',
            content:
              '[Gợi ý tư duy] Mọi bài toán thiết kế OOP dù đề dài đến đâu cũng chỉ xoay quanh một câu hỏi: **"Trong tương lai, cái gì dễ thay đổi hoặc mở rộng nhất?"** Cách tính lương thay đổi theo loại nhân viên → tách thành đa hình trên `NhanVien`. Chính sách giảm giá thay đổi theo mùa/loại phòng → tách thành interface `IDiscountPolicy`. Hình dạng miếng đất có thể thêm tam giác/tròn → tách thành `IHinhDang`. Phần bất biến (nhập danh sách, tính tổng, quản lý mã số) đặt ở lớp cha/lớp chứa; phần hay đổi đẩy vào hàm ảo hoặc đối tượng Composition!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Phép thử nhanh vi phạm OCP: "Mùi `enum` + `switch-case`"',
            content:
              '[Gợi ý tư duy] Hễ thấy trong thiết kế có thuộc tính `int loai;` hoặc `string type;` đi kèm câu lệnh `if (loai == 1) ... else if (loai == 2) ...` lặp lại ở nhiều hàm (`tinhLuong`, `inThongTin`, `tinhThue`), đó là **tín hiệu báo động đỏ vi phạm OCP**. Thay ngay cấu trúc `switch-case` đó bằng phân cấp đa hình (`virtual` + `override`)!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'So sánh toán học độ phức tạp số lượng lớp: Kế thừa thuần vs Composition',
            items: [
              String.raw`Giả sử hệ thống có 2 chiều biến thiên độc lập với $M$ biến thể ở chiều 1 (vd: $M$ loại hình học) và $N$ biến thể ở chiều 2 (vd: $N$ loại bút vẽ / chính sách giá).`,
              String.raw`**Nếu dùng Kế thừa thuần (Cartesian Inheritance):** Số lớp cụ thể cần viết là $M \times N$. Khi thêm 1 biến thể ở chiều 2, phải viết thêm $M$ lớp mới!`,
              '**Nếu dùng Composition (`ClassA *-- IAxisB`):** Số lớp cần viết giảm xuống chỉ còn $M + N$ (cộng 2 lớp trừu tượng/interface). Khi thêm 1 biến thể ở bất kỳ chiều nào, chỉ viết thêm đúng **1 lớp duy nhất**!',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Hai nhóm thực thể hoàn toàn khác bản chất (vd: `Invoice` và `Employee` trong `10_Bai tap thiet ke.pdf` Bài 1) nhưng cùng có 1 hành vi chung (`getPaymentAmount`).',
            method: 'Tạo **`<<interface>> IPayable`** để cả hai cùng hiện thực (`..|>`) — tuyệt đối KHÔNG ép `Invoice` kế thừa `Employee`!',
            note: 'Đây là ví dụ kinh điển phân biệt **Interface (`can-do`)** với **Abstract Class (`is-a`)**.',
          },
          {
            signal: 'Đề có 2 yếu tố thay đổi độc lập (Hình dạng × Bút vẽ; Phòng × Chính sách giảm giá; Nhân vật × Vũ khí).',
            method: 'Áp dụng **Composition over Inheritance** (Strategy / Bridge): tách yếu tố thứ 2 thành `<<interface>>` và chứa bằng `unique_ptr<I...>`.',
            note: 'Cho phép thay đổi hành vi động lúc runtime mà không cần tạo đối tượng mới.',
          },
          {
            signal: 'Lớp con muốn kế thừa lớp cha nhưng phải "vô hiệu hóa" hoặc ném ngoại lệ ở một số hàm của lớp cha (vd: `Penguin` kế thừa `Bird::fly()`, `Square` kế thừa `Rectangle::setWidth()`).',
            method: 'Cảnh báo **vi phạm LSP** → tái cấu trúc lớp cha thành mức trừu tượng chung hơn (`Bird` không ép `fly()`, tách `IFlyable`; hoặc `IShape` chung cho `Rectangle` và `Square`).',
            note: 'Kế thừa trong OOP phải tuân thủ *is-a* về **hành vi**, không chỉ giống nhau về mặt danh từ ngoài đời.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c3-t2-ex1',
          title: 'Áp dụng Quy trình 4 bước cho Hệ thống Thanh toán Payroll (`10_Bai tap thiet ke.pdf` Bài 1)',
          difficulty: 'medium',
          problem:
            'Công ty A cần hệ thống thanh toán tiền cho cả **Hóa đơn mua hàng (`Invoice`)** và **Nhân viên (`Employee`)**. `Invoice` chứa danh sách mặt hàng `Goods` (tên, số lượng, đơn giá); tiền thanh toán bằng tổng `số lượng * đơn giá`. `Employee` có `name`, `address` và gồm 3 loại: `SalariedEmployee` (lương cố định theo tuần), `HourlyEmployee` (`h * hourSalary`), `CommissionEmployee` (`commissionRate * grossSales`). Hãy áp dụng Quy trình 4 bước để thiết kế sơ đồ lớp UML, cài đặt C++17 và lập luận khả năng mở rộng theo SOLID.',
          thinkingSteps: [
            'Bước 1 (Danh từ): `Invoice`, `Goods`, `Employee`, `SalariedEmployee`, `HourlyEmployee`, `CommissionEmployee`. Nhận xét: `Invoice` KHÔNG phải là `Employee`, nhưng cả hai đều là **đối tượng cần chi trả tiền** → rút ra giao diện chung `<<interface>> IPayable` với `getPaymentAmount()`.',
            'Bước 2 (Động từ): `getPaymentAmount()` là trách nhiệm riêng của từng lớp (Invoice tự cộng các `Goods`; từng loại `Employee` tự tính lương theo công thức riêng). `Employee` giữ phần chung (`name`, `address`) và để `getPaymentAmount()` thuần ảo nên `Employee` là `<<abstract>>`.',
            'Bước 3 (Quan hệ): `Invoice ..|> IPayable`, `Employee ..|> IPayable` (Realization); `SalariedEmployee / HourlyEmployee / CommissionEmployee --|> Employee` (Generalization); `Invoice "1" *-- "1..*" Goods` (Composition — dòng hàng thuộc về hóa đơn đó).',
            'Bước 4 (SOLID): Nhờ `IPayable`, bộ phận kế toán chỉ duyệt duy nhất một mảng `vector<unique_ptr<IPayable>>` (DIP). Muốn thêm `BasePlusCommissionEmployee` (kế thừa `CommissionEmployee`) hay `UtilityBill` (thực thi `IPayable`), vòng lặp thanh toán không sửa 1 dòng nào (OCP)!',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML Hệ thống Payroll (Abstract Class + Interface)',
              mermaid: `classDiagram
    class IPayable {
        <<interface>>
        +getPaymentAmount()* double
        +getLabel()* string
    }
    class Goods {
        +string name
        +int quantity
        +double price
    }
    class Invoice {
        -string invoiceId
        +addGoods(string name, int qty, double price) void
        +getPaymentAmount() double
        +getLabel() string
    }
    class Employee {
        <<abstract>>
        #string name
        #string address
        +getLabel() string
    }
    class SalariedEmployee {
        -double weeklySalary
        +getPaymentAmount() double
    }
    class HourlyEmployee {
        -double hours
        -double hourRate
        +getPaymentAmount() double
    }
    class CommissionEmployee {
        -double commissionRate
        -double grossSales
        +getPaymentAmount() double
    }

    IPayable <|.. Invoice
    IPayable <|.. Employee
    Invoice "1" *-- "1..*" Goods
    Employee <|-- SalariedEmployee
    Employee <|-- HourlyEmployee
    Employee <|-- CommissionEmployee`,
            },
            {
              type: 'code',
              title: 'Mã cài đặt C++17 kiểm chứng (biên dịch sạch g++ -std=c++17 -Wall -Wextra)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class IPayable {
public:
    virtual double getPaymentAmount() const = 0;
    virtual string getLabel() const = 0;
    virtual ~IPayable() = default;
};

struct Goods {
    string name;
    int quantity;
    double price;
};

class Invoice : public IPayable {
    string invoiceId;
    vector<Goods> items;
public:
    explicit Invoice(string id) : invoiceId(move(id)) {}
    void addGoods(const string& name, int qty, double price) {
        items.push_back({name, qty, price});
    }
    double getPaymentAmount() const override {
        double total = 0;
        for (const auto& g : items) total += g.quantity * g.price;
        return total;
    }
    string getLabel() const override { return "Invoice " + invoiceId; }
};

class Employee : public IPayable {
protected:
    string name;
    string address;
public:
    Employee(string n, string addr) : name(move(n)), address(move(addr)) {}
    string getLabel() const override { return "Employee " + name; }
};

class SalariedEmployee : public Employee {
    double weeklySalary;
public:
    SalariedEmployee(string n, string addr, double salary)
        : Employee(move(n), move(addr)), weeklySalary(salary) {}
    double getPaymentAmount() const override { return weeklySalary; }
};

class HourlyEmployee : public Employee {
    double hours;
    double hourRate;
public:
    HourlyEmployee(string n, string addr, double h, double rate)
        : Employee(move(n), move(addr)), hours(h), hourRate(rate) {}
    double getPaymentAmount() const override { return hours * hourRate; }
};

class CommissionEmployee : public Employee {
    double commissionRate;
    double grossSales;
public:
    CommissionEmployee(string n, string addr, double rate, double sales)
        : Employee(move(n), move(addr)), commissionRate(rate), grossSales(sales) {}
    double getPaymentAmount() const override { return commissionRate * grossSales; }
};

int main() {
    vector<unique_ptr<IPayable>> payables;
    auto inv = make_unique<Invoice>("HD01");
    inv->addGoods("May in", 2, 3500);
    inv->addGoods("Giay A4", 10, 80);
    payables.push_back(move(inv));
    payables.push_back(make_unique<SalariedEmployee>("An", "Q5", 5000));
    payables.push_back(make_unique<HourlyEmployee>("Binh", "Thu Duc", 40, 120));
    payables.push_back(make_unique<CommissionEmployee>("Chi", "Q1", 0.1, 60000));

    double grandTotal = 0;
    for (const auto& p : payables) {
        double amt = p->getPaymentAmount();
        cout << p->getLabel() << ": " << amt << "\\n";
        grandTotal += amt;
    }
    cout << "Tong thanh toan: " << grandTotal << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `Invoice HD01: 7800
Employee An: 5000
Employee Binh: 4800
Employee Chi: 6000
Tong thanh toan: 23600`,
            },
            {
              type: 'bullets',
              title: 'Lập luận Khả năng Mở rộng theo khuôn mẫu 3 ý Câu 1',
              items: [
                '**Điểm mở rộng:** Giao diện `IPayable` (`getPaymentAmount()`) và lớp trừu tượng `Employee` đóng vai trò 2 điểm mở rộng độc lập.',
                '**Kịch bản mở rộng:** (a) Nếu công ty tuyển thêm nhân viên `InternEmployee` → chỉ tạo lớp con mới kế thừa `Employee` và `override getPaymentAmount()`; (b) Nếu công ty phát sinh khoản chi ngoài nhân sự như `ElectricityBill` → chỉ cần hiện thực `IPayable` mà không ép kế thừa `Employee`.',
                '**Thỏa OCP & DIP:** Vòng lặp tính tổng trong mô-đun thanh toán chỉ phụ thuộc vào trừu tượng `IPayable`, giữ nguyên **0 dòng sửa đổi** cho cả hai kịch bản trên.',
              ],
            },
          ],
          pitfalls: [
            'Cho `Invoice` kế thừa `Employee` (hoặc ngược lại) để gộp vào 1 mảng — vi phạm nghiêm trọng quan hệ *is-a* và LSP vì hóa đơn không có `address` hay lương!',
            'Quên `virtual ~IPayable() = default;` khiến `unique_ptr<IPayable>` giải phóng sai (Undefined Behavior).',
          ],
        },
        {
          id: 'csc10003-c3-t2-ex2',
          title: 'Refactor tránh bùng nổ lớp $M \\times N$: Bài toán `Shape` × `Painter` (`10_Bai tap thiet ke.pdf` Bài 2)',
          difficulty: 'medium',
          problem:
            'Thiết kế mô hình bản vẽ `Image` chứa nhiều `Shape` (`Circle`, `Rectangle`, `Line`). Mỗi hình có màu sắc (`color`) và kiểu nét vẽ `Painter` (`Brush` hoặc `BallPen`), hỗ trợ in thông tin `print()`. Một sinh viên đề xuất tạo các lớp `BrushCircle`, `BallPenCircle`, `BrushRectangle`, `BallPenRectangle`... Hãy phân tích nhược điểm của thiết kế đó và cài đặt lại theo nguyên tắc **Composition over Inheritance**.',
          thinkingSteps: [
            'Đánh giá thiết kế cũ: `Shape` và `Painter` là **2 trục biến thiên độc lập**. Kế thừa kết hợp sinh ra $M \\times N$ lớp (3 hình × 2 bút = 6 lớp; thêm 1 loại bút `Pencil` phải viết thêm 3 lớp; không thể đổi bút cho một `Circle` đã tạo lúc runtime!).',
            'Tái cấu trúc bằng Composition (Bridge/Strategy): tách `IPainter` thành interface (`Brush`, `BallPen`), để `Shape` chứa `unique_ptr<IPainter> painter;` kèm hàm `setPainter(...)`.',
            'Kiểm tra độ mở rộng: thêm `Triangle` → chỉ viết 1 lớp kế thừa `Shape`; thêm `MarkerPen` → chỉ viết 1 lớp thực thi `IPainter`; tổng số lớp chỉ là $M + N$!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt chuẩn Composition over Inheritance (`Shape` + `IPainter`)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class IPainter {
public:
    virtual string strokeName() const = 0;
    virtual ~IPainter() = default;
};

class Brush : public IPainter {
public:
    string strokeName() const override { return "Brush (co ve)"; }
};

class BallPen : public IPainter {
public:
    string strokeName() const override { return "BallPen (but bi)"; }
};

class Shape {
protected:
    string color;
    unique_ptr<IPainter> painter;
public:
    Shape(string c, unique_ptr<IPainter> p) : color(move(c)), painter(move(p)) {}
    virtual ~Shape() = default;
    void setPainter(unique_ptr<IPainter> p) { painter = move(p); }
    virtual void print() const = 0;
};

class Circle : public Shape {
    double r;
public:
    Circle(double radius, string c, unique_ptr<IPainter> p)
        : Shape(move(c), move(p)), r(radius) {}
    void print() const override {
        cout << "Circle(r=" << r << ", color=" << color
             << ", painter=" << painter->strokeName() << ")\\n";
    }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double width, double height, string c, unique_ptr<IPainter> p)
        : Shape(move(c), move(p)), w(width), h(height) {}
    void print() const override {
        cout << "Rectangle(" << w << "x" << h << ", color=" << color
             << ", painter=" << painter->strokeName() << ")\\n";
    }
};

class Image {
    vector<unique_ptr<Shape>> shapes;
public:
    void addShape(unique_ptr<Shape> s) { shapes.push_back(move(s)); }
    void print() const {
        for (const auto& s : shapes) s->print();
    }
};

int main() {
    Image img;
    auto c = make_unique<Circle>(5.0, "Red", make_unique<Brush>());
    c->setPainter(make_unique<BallPen>()); // Doi kieu ve dong luc runtime!
    img.addShape(move(c));
    img.addShape(make_unique<Rectangle>(4.0, 6.0, "Blue", make_unique<Brush>()));
    img.print();
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `Circle(r=5, color=Red, painter=BallPen (but bi))
Rectangle(4x6, color=Blue, painter=Brush (co ve))`,
            },
          ],
          pitfalls: [
            'Lạm dụng đa kế thừa `class BrushCircle : public Circle, public Brush` — vẫn gây bùng nổ tổ hợp $M \\times N$ và không đổi được bút lúc runtime.',
            'Quên kiểm tra `painter != nullptr` khi gọi `painter->strokeName()` trong hệ thống thực tế nếu cho phép truyền con trỏ rỗng.',
          ],
        },
        {
          id: 'csc10003-c3-t2-ex3',
          title: 'Phát hiện & sửa vi phạm nguyên lý LSP kinh điển: `Rectangle` vs `Square`',
          difficulty: 'hard',
          problem:
            'Trong hình học Euclid, hình vuông là một trường hợp đặc biệt của hình chữ nhật. Tuy nhiên, nếu thiết kế `class Rectangle` có 2 setter độc lập `virtual void setWidth(double w)` và `virtual void setHeight(double h)`, rồi cho `class Square : public Rectangle` ghi đè cả hai setter để ép `w = h = val`, điều gì sẽ hỏng khi truyền `Square` vào hàm kiểm thử `void resize(Rectangle& r)` đặt `r.setWidth(4); r.setHeight(5);` và kỳ vọng `r.area() == 20`? Hãy sửa thiết kế để tuân thủ LSP.',
          thinkingSteps: [
            'Phân tích hợp đồng hành vi (*behavioral contract*) của `Rectangle`: chiều rộng và chiều cao có thể thay đổi **độc lập nhau**, tức sau `r.setWidth(4); r.setHeight(5);` hậu điều kiện (*postcondition*) là `r.area() == 20`.',
            'Khi truyền đối tượng `Square` vào `resize(Rectangle& r)`: `r.setWidth(4)` đặt `w=4, h=4`; tiếp theo `r.setHeight(5)` lại ghi đè luôn `w=5, h=5` → `r.area()` trả về `25 != 20`!',
            'Kết luận: `Square` **không thể thay thế an toàn** cho `Rectangle` có setter khả biến → vi phạm nguyên lý **LSP (Liskov Substitution Principle)**.',
            'Cách sửa chuẩn: đưa giao diện bất biến `IShape` (`virtual double area() const = 0;`) làm lớp cơ sở chung; cho `Rectangle` và `Square` là hai lớp anh em độc lập cùng hiện thực `IShape` (mỗi lớp bảo toàn đúng bất biến riêng của mình).',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Thiết kế tuân thủ LSP (`IShape` → `Rectangle` & `Square` độc lập)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class IShape {
public:
    virtual double area() const = 0;
    virtual ~IShape() = default;
};

class Rectangle : public IShape {
    double w, h;
public:
    Rectangle(double width, double height) : w(width), h(height) {}
    void setWidth(double width) { w = width; }
    void setHeight(double height) { h = height; }
    double area() const override { return w * h; }
};

class Square : public IShape {
    double side;
public:
    explicit Square(double s) : side(s) {}
    void setSide(double s) { side = s; }
    double area() const override { return side * side; }
};

int main() {
    vector<unique_ptr<IShape>> shapes;
    shapes.push_back(make_unique<Rectangle>(4, 5));
    shapes.push_back(make_unique<Square>(5));
    for (const auto& s : shapes) {
        cout << "Area = " << s->area() << "\\n";
    }
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `Area = 20
Area = 25`,
            },
          ],
          pitfalls: [
            'Nhầm lẫn quan hệ tập hợp trong toán học với quan hệ kế thừa hành vi trong OOP: nếu `Rectangle` là bất biến (*immutable*, không có setter) thì `Square : public Rectangle` vẫn hợp lệ; chỉ khi có setter độc lập thì kế thừa mới phá vỡ LSP!',
            'Cố sửa bằng `dynamic_cast<Square*>(&r)` trong `resize()` — đây là dấu hiệu **vừa vi phạm LSP vừa vi phạm OCP**!',
          ],
        },
      ],
      quickChecklist: [
        'Thực hiện đủ 4 bước: Danh từ → Lớp/Thuộc tính, Động từ → Trách nhiệm/Phương thức, `is-a` vs `has-a` (Composition), Kiểm định SOLID.',
        'Nhận diện ngay bẫy 2 trục biến thiên độc lập để tách bằng **Composition (`*--`)** thay vì kế thừa $M \\times N$ lớp.',
        'Thuộc định nghĩa và ví dụ cụ thể cho 5 nguyên lý SOLID, đặc biệt **SRP, OCP, LSP, DIP**.',
        'Tránh "God Class" và tránh dùng `enum type` + `switch-case` ở lớp quản lý.',
        'Luyện viết gọn 3 ý lập luận mở rộng (Điểm mở rộng → Kịch bản thêm lớp mới → 0 dòng sửa code cũ) cho Câu 1.',
      ],
      flashcards: [
        {
          id: 'csc10003-c3-t2-fc1',
          question: 'Nguyên lý OCP (Open/Closed Principle) phát biểu như thế nào và cài đặt bằng cơ chế nào trong C++?',
          answer:
            '**Mở để mở rộng, Đóng để sửa đổi**: thêm loại thực thể hoặc quy tắc mới bằng cách tạo lớp con mới `override` phương thức `virtual` (hoặc cài `<<interface>>`), mà **không sửa đổi** mã nguồn lớp quản lý cũ.',
          tag: 'SOLID',
        },
        {
          id: 'csc10003-c3-t2-fc2',
          question: 'Vì sao phải ưu tiên Composition hơn Inheritance khi hệ thống có 2 chiều biến thiên độc lập ($M$ và $N$)?',
          answer:
            'Kế thừa làm bùng nổ số lớp thành $M \\times N$ và khóa cứng lúc biên dịch; Composition giảm còn $M + N$ lớp, thêm biến thể mới chỉ tạo đúng 1 lớp và cho phép đổi hành vi động lúc *runtime*.',
          tag: 'Design Principle',
        },
        {
          id: 'csc10003-c3-t2-fc3',
          question: 'Vì sao `Square` kế thừa `Rectangle` (có `setWidth`/`setHeight` độc lập) thường được nêu làm phản ví dụ kinh điển của LSP?',
          answer:
            'Vì mã dùng `Rectangle&` kỳ vọng thay đổi `width` không làm thay đổi `height` (`area() == w * h`); `Square` buộc `w == h` đã phá vỡ hậu điều kiện của lớp cha khi thay thế vào cùng ngữ cảnh.',
          tag: 'SOLID',
        },
        {
          id: 'csc10003-c3-t2-fc4',
          question: 'Nguyên lý DIP (Dependency Inversion Principle) thể hiện ra sao trong lớp quản lý danh sách ở C++?',
          answer:
            'Lớp quản lý cấp cao (`CongTy`, `PayrollSystem`) chỉ giữ `vector<unique_ptr<BaseInterface>>` (phụ thuộc vào trừu tượng), tuyệt đối không lưu từng mảng riêng cho từng lớp cụ thể (`NVSanXuat`, `NVVanPhong`).',
          tag: 'SOLID',
        },
        {
          id: 'csc10003-c3-t2-fc5',
          question: 'Trong quy trình 4 bước từ đề bài văn bản sang sơ đồ lớp, Danh từ và Động từ tương ứng với thành phần nào?',
          answer:
            '**Danh từ** có trạng thái + hành vi → **Lớp**, danh từ giá trị đơn lẻ → **Thuộc tính**; **Động từ** → **Phương thức** được gắn vào đúng lớp nắm giữ dữ liệu (*Information Expert*).',
          tag: 'OOAD Process',
        },
      ],
    },

    // =========================================================================
    // TOPIC 3: Phân tích Thiết kế Kinh điển từ Bài tập HCMUS
    // =========================================================================
    {
      id: 'CSC10003-c3-t3',
      title: 'Phân tích Thiết kế Kinh điển từ Bài tập HCMUS (`10_Bai tap thiet ke.pdf` & `OOP-10`)',
      summary:
        'Giải phẫu trọn vẹn 3 hệ thống thiết kế kinh điển trong tài liệu HCMUS (`OOP-10` Bài 10.3–10.5) kèm sơ đồ Mermaid, mã C++17 đã kiểm chứng bằng g++ và lập luận mở rộng: Quản lý Nhân viên Công ty Sản xuất, Khách sạn 5 sao & Chính sách giảm giá, Công ty Bất động sản — đồng thời liên hệ cấu trúc Composite trong `10_Bai tap thiet ke.pdf` (FS & Alpha Software) cho Câu 1 + Câu 3 đề 100 phút.',
      keywords: [
        'công ty sản xuất',
        'nhân viên sản xuất',
        'nhân viên văn phòng',
        'khách sạn 5 sao',
        'chính sách giảm giá',
        'strategy',
        'công ty bất động sản',
        'miếng đất',
        'composite',
        'alpha software',
        'file system',
        'template method',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Liên hệ trực tiếp Cấu trúc Đề thi 100 phút: Câu 1 (4đ Thiết kế) + Câu 3 (4đ Cài đặt)',
          content:
            'Các bài tập trong `OOP-10-Design Patterns.pdf` (Bài 10.1–10.5) và `10_Bai tap thiet ke.pdf` (Bài 1–5) chính là ngân hàng khuôn mẫu điển hình của Khoa CNTT – HCMUS. Khi gặp đề mới, hãy đối chiếu xem bài toán thuộc **1 trong 4 mẫu kiến trúc gốc** dưới đây để dựng ngay sơ đồ lớp trong 10 phút đầu!',
        },
        {
          type: 'table',
          title: '1. Bản đồ 4 Khuôn mẫu Thiết kế Kinh điển HCMUS (`OOP-10` & `10_Bai tap thiet ke.pdf`)',
          headers: ['Bài toán mẫu trong tài liệu', 'Cốt lõi nghiệp vụ', 'Mẫu kiến trúc chuẩn OOP', 'Điểm ăn tiền khi chấm mở rộng (OCP)'],
          rows: [
            [
              '**Công ty Sản xuất** (`OOP-10` Bài 10.3)',
              '2 loại NV (`NVSanXuat`: $10{,}000$/sp; `NVVanPhong`: `mucLuong` $- 10{,}000 \\times$ ngày nghỉ) + phụ cấp chung $500{,}000 + 50{,}000 \\times \\text{years}$.',
              '**Abstract Class + Template Method** (`NhanVien::tinhThuNhap()` gọi hàm ảo `tinhLuongCoBan()` + `tinhPhuCap()`).',
              'Không trùng lặp công thức phụ cấp; thêm `NVQuanLy` / `NVThoiVu` chỉ viết 1 lớp con, `CongTy` không sửa dòng nào.',
            ],
            [
              '**Khách sạn 5 sao** (`OOP-10` Bài 10.4)',
              'Phòng A (`300$` + dịch vụ), B (`200$`), C (`100$`); giảm $10\\%$ từ ngày thứ 10 cho phòng A và B.',
              '**Polymorphism (`Phong`) + Strategy/Composition (`IDiscountPolicy`)**.',
              'Tách chính sách giảm giá thành đối tượng độc lập: đổi ngưỡng ngày, áp giảm giá mùa Lễ hay thêm Phòng VIP đều không sửa lớp Phòng cũ!',
            ],
            [
              '**Công ty Bất động sản** (`OOP-10` Bài 10.5)',
              'Miếng đất (`maSo`, `donGiaM2`) có hình dạng HCN (`dai * rong`) hoặc Hình thang (`(a+b)*h/2`, giảm $5\\%$). Tính tổng DT & tổng giá.',
              '**Composition / Bridge** (`MiengDat *-- IHinhDang`) thay vì kế thừa cứng `MiengDatHCN : MiengDat`.',
              'Tách rời thông tin pháp lý đất (`maSo`, `donGiaM2`) khỏi hình học (`IHinhDang`): thêm Hình tròn / Tam giác chỉ cần thêm 1 lớp hình dạng!',
            ],
            [
              '**Hệ thống Tập tin `FS` & Công ty `Alpha`** (`10_Bai tap thiet ke.pdf` Bài 3 & 4)',
              '`Folder` chứa `File`, `Shortcut` và `Folder` con; `Manager` quản lý `Programmer`, `Designer`, `Tester` và cả `Manager` khác.',
              '**Composite Pattern** (`FSItem` / `Employee` có nhánh lá và nhánh phức hợp chứa danh sách `Base*` đệ quy).',
              'Tính tổng dung lượng thư mục hay đếm nhân viên cấp dưới gián tiếp bằng 1 hàm đệ quy đa hình cực ngắn, không phân biệt cấp bậc!',
            ],
          ],
        },
        {
          type: 'bullets',
          title: '2. Chiến thuật trình bày ăn trọn điểm Câu 1 (4đ) + Câu 3 (4đ) trong 100 phút',
          items: [
            '**Phần Câu 1 (Vẽ UML & Giải thích — 25–30 phút):** (1) Vẽ sơ đồ lớp rõ ràng 3 ngăn (chỉ cần các thuộc tính & phương thức cốt lõi, ghi đủ `+`/`-`/`#`, `<<abstract>>`, `<<interface>>`, multiplicity và 6 loại mũi tên chuẩn); (2) Viết 1 bảng ngắn giải thích vai trò từng lớp; (3) Viết 3 gạch đầu dòng chứng minh **khả năng mở rộng (OCP & DIP)** bằng đúng 1 kịch bản thêm loại mới cụ thể.',
            '**Phần Câu 3 (Cài đặt C++ — 30–35 phút):** Khai báo đầy đủ `virtual ~Base() = default;`, phương thức thuần ảo `= 0` gắn `const` hợp lý, lớp con gắn `override`, lớp quản lý dùng `vector<unique_ptr<Base>>` (hoặc nếu dùng raw pointer `vector<Base*>` thì **bắt buộc viết destructor giải phóng từng con trỏ** để không bị trừ điểm memory leak!).',
            '**Xử lý linh hoạt phần công thức dễ gây hiểu nhầm:** Ví dụ ở bài Khách sạn 5 sao ("giảm 10% từ ngày thứ 10 trở đi"), hãy nêu ngắn gọn quy ước tính toán rõ ràng trước khi viết code (9 ngày đầu nguyên giá, từ ngày thứ 10 trở đi nhân $0.9$: $9p + (d - 9) \\cdot 0.9p$ khi $d \\ge 10$), và nhấn mạnh nếu quy ước đổi sang "giảm 10% toàn bộ hóa đơn khi $d \\ge 10$" thì chỉ cần thay Strategy `IDiscountPolicy` mới!',
          ],
        },
        {
          type: 'diagram',
          title: 'Sơ đồ lớp Composite kinh điển từ 10_Bai tap thiet ke.pdf (Bài 3 FS & Bài 4 Alpha Software)',
          mermaid: `classDiagram
    class FSItem {
        <<abstract>>
        #string name
        +getSize()* double
    }
    class File {
        -double size
        -string fileType
        +getSize() double
    }
    class Shortcut {
        -FSItem target
        +getSize() double
    }
    class Folder {
        +addItem(FSItem item) void
        +getSize() double
    }
    class Disk {
        -string name
        -double capacity
        +getFreeSpace() double
    }

    FSItem <|-- File
    FSItem <|-- Shortcut
    FSItem <|-- Folder
    Folder "1" *-- "0..*" FSItem : Composite
    Shortcut "0..*" --> "1" FSItem : references
    Disk "1" *-- "0..*" FSItem`,
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Template Method: Gom phần cố định lên Cha, đẩy phần biến thiên xuống Con',
            content:
              '[Gợi ý tư duy] Trong bài Công ty Sản xuất (`OOP-10` Bài 10.3), **mọi nhân viên** đều có tổng thu nhập = `lương cơ bản + phụ cấp`, trong đó công thức phụ cấp (`500000 + 50000 * soNam`) là **giống hệt nhau**. Đừng bắt `NVSanXuat` và `NVVanPhong` copy-paste công thức phụ cấp vào từng lớp! Hãy viết `tinhThuNhap()` (không ảo hoặc gọi hàm ảo) ngay ở `NhanVien`: `return tinhLuongCoBan() + tinhPhuCap(namHienTai);` — các lớp con chỉ việc cài đúng 1 dòng `tinhLuongCoBan()`!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Khi nào dùng Composite Pattern trong đề thiết kế HCMUS?',
            content:
              '[Gợi ý tư duy] Bất cứ khi nào đề bài có câu trúc **cây phân cấp đệ quy** ("X có thể chứa các phần tử đơn lẻ HOẶC chứa chính X khác" — ví dụ: `ChiTietPhuc` chứa chi tiết đơn/phức ở Bài 10.1, `Folder` chứa `File`/thư mục con ở Bài 10.2 & Bài 3 FS, `Manager` quản lý nhân viên/`Manager` khác ở Bài 4 Alpha Software) → hãy bật ngay **Composite Pattern**: một lớp cơ sở `Component`, lớp lá `Leaf`, và lớp hợp thành `Composite` vừa kế thừa `Component` vừa chứa `vector<Component*>`!',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Đối chiếu 2 phương án cho bài Công ty Bất động sản (`OOP-10` Bài 10.5)',
            items: [
              '**Phương án 1 (Kế thừa trực tiếp):** `MiengDat` (`maSo`, `donGiaM2`, `tinhDienTich() = 0`, `tinhGia() = 0`) → `DatHinhChuNhat`, `DatHinhThang`. Đơn giản, đủ điểm cơ bản khi số loại hình ít.',
              '**Phương án 2 (Composition / Bridge — Điểm tuyệt đối):** `MiengDat` (`maSo`, `donGiaM2`) sở hữu `unique_ptr<IHinhDang>` (`HinhChuNhat`, `HinhThang`). Ưu thế vượt trội: (1) Nếu mai này 1 miếng đất có thêm phân loại *đất thổ cư / đất nông nghiệp* (thuế suất khác nhau), ta **không bị bùng nổ lớp** `DatThoCuHinhThang`, `DatNongNghiepHinhChuNhat`!; (2) `IHinhDang` tái sử dụng được ở các bài toán hình học khác (SRP + OCP).',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề cho danh sách nhiều loại nhân viên có **phần phụ cấp/thưởng chung** và **công thức lương cơ bản khác nhau** (`OOP-10` Bài 10.3).',
            method: 'Dùng **Abstract Base Class + Template Method** (`tinhThuNhap() = tinhLuongCoBan() + tinhPhuCap()`).',
            note: 'Chỉ để `tinhLuongCoBan() = 0` thuần ảo; phần tính phụ cấp viết duy nhất 1 lần ở lớp cha.',
          },
          {
            signal: 'Đề có **chính sách giảm giá / khuyến mãi** áp dụng cho một nhóm loại phòng/sản phẩm và dễ thay đổi trong tương lai (`OOP-10` Bài 10.4).',
            method: 'Tách **Strategy Pattern (`IDiscountPolicy`)** ghép vào `Phong` qua Composition (`*--`).',
            note: 'Tránh nhét cứng `if (soNgay >= 10)` lặp lại ở cả `PhongA` và `PhongB` (vi phạm DRY & OCP).',
          },
          {
            signal: 'Đề có đối tượng nghiệp vụ mang **hình dạng hình học khác nhau** (`OOP-10` Bài 10.5 — Công ty Bất động sản).',
            method: 'Dùng **Composition `MiengDat *-- IHinhDang`** để tách dữ liệu kinh doanh khỏi công thức hình học.',
            note: 'Giải thích rõ lợi thế tránh bùng nổ tổ hợp khi bổ sung phân loại đất theo vị trí/pháp lý.',
          },
          {
            signal: 'Đề yêu cầu `Manager` quản lý danh sách cấp dưới gồm cả `Manager` khác (`10_Bai tap thiet ke.pdf` Bài 4 Alpha Software).',
            method: 'Kết hợp **Generalization** (`Manager --|> Employee`) và **Aggregation đệ quy** (`Manager o-- Employee`), viết hàm `countSubordinates()` đệ quy.',
            note: 'Chú ý dùng Aggregation (`o--`) chứ không dùng Composition (`*--`) cho `Manager` – `subordinates` vì nhân viên thuộc sở hữu của `Company`, không hủy theo `Manager`!',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c3-t3-ex1',
          title: 'Bài toán Kinh điển 1: Quản lý Nhân viên Công ty Sản xuất (`OOP-10` Bài 10.3)',
          difficulty: 'medium',
          problem:
            'Một công ty sản xuất có 2 loại nhân viên: **Nhân viên sản xuất** (`lương = số sản phẩm * 10,000`) và **Nhân viên văn phòng** (`lương = mức lương - số ngày nghỉ * 10,000`). Mỗi nhân viên có thông tin chung: `họ tên`, `năm vào làm`, và được **phụ cấp** `500,000` cộng thêm `50,000` cho mỗi năm công tác ở công ty. Hãy vẽ sơ đồ lớp UML, cài đặt C++17 tính tổng số tiền công ty phải trả hàng tháng, kiểm chứng với dữ liệu mẫu năm 2026: (1) Nguyễn An — NV sản xuất, vào làm 2022, 400 sản phẩm; (2) Trần Bình — NV văn phòng, vào làm 2020, mức lương 6,000,000, nghỉ 2 ngày; và lập luận khả năng mở rộng khi thêm `NVQuanLy`.',
          thinkingSteps: [
            'Bước 1 (Tách phần chung lên `NhanVien`): thuộc tính `#hoTen`, `#namVaoLam`; hàm dùng chung `tinhPhuCap(namHienTai) = 500000 + 50000 * (namHienTai - namVaoLam)`; hàm thuần ảo `tinhLuongCoBan() const = 0`; Template Method `tinhThuNhap(namHienTai) = tinhLuongCoBan() + tinhPhuCap(namHienTai)`.',
            'Bước 2 (Các lớp con): `NVSanXuat` lưu `soSanPham` và cài `tinhLuongCoBan()`; `NVVanPhong` lưu `mucLuong`, `soNgayNghi` và cài `tinhLuongCoBan()`.',
            'Bước 3 (Lớp quản lý `CongTy`): sở hữu `vector<unique_ptr<NhanVien>>` (Composition `*--`), hàm `tongChiTra(namHienTai)` duyệt đa hình không cần biết loại nhân viên.',
            'Bước 4 (Kiểm toán bằng tay): Nguyễn An (4 năm): lương `400 * 10,000 = 4,000,000`, phụ cấp `500,000 + 4 * 50,000 = 700,000` → `4,700,000`. Trần Bình (6 năm): lương `6,000,000 - 20,000 = 5,980,000`, phụ cấp `500,000 + 6 * 50,000 = 800,000` → `6,780,000`. Tổng = `11,480,000 VND`.',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML Hệ thống Công ty Sản xuất (OOP-10 Bài 10.3)',
              mermaid: `classDiagram
    class NhanVien {
        <<abstract>>
        #string hoTen
        #int namVaoLam
        +tinhPhuCap(int namHienTai) long
        +tinhLuongCoBan()* long
        +tinhThuNhap(int namHienTai) long
    }
    class NVSanXuat {
        -int soSanPham
        +tinhLuongCoBan() long
    }
    class NVVanPhong {
        -long mucLuong
        -int soNgayNghi
        +tinhLuongCoBan() long
    }
    class CongTy {
        +themNhanVien(NhanVien nv) void
        +tongChiTra(int namHienTai) long
    }

    NhanVien <|-- NVSanXuat
    NhanVien <|-- NVVanPhong
    CongTy "1" *-- "0..*" NhanVien`,
            },
            {
              type: 'code',
              title: 'Mã C++17 hoàn chỉnh (đã biên dịch & chạy kiểm chứng bằng g++)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class NhanVien {
protected:
    string hoTen;
    int namVaoLam;
public:
    NhanVien(string ten, int nam) : hoTen(move(ten)), namVaoLam(nam) {}
    virtual ~NhanVien() = default;

    long long tinhPhuCap(int namHienTai) const {
        int soNam = (namHienTai > namVaoLam) ? (namHienTai - namVaoLam) : 0;
        return 500000LL + 50000LL * soNam;
    }
    virtual long long tinhLuongCoBan() const = 0;

    // Template Method: gom phan chung + goi ham ao
    long long tinhThuNhap(int namHienTai) const {
        return tinhLuongCoBan() + tinhPhuCap(namHienTai);
    }
    const string& getHoTen() const { return hoTen; }
};

class NVSanXuat : public NhanVien {
    int soSanPham;
public:
    NVSanXuat(string ten, int nam, int sp)
        : NhanVien(move(ten), nam), soSanPham(sp) {}
    long long tinhLuongCoBan() const override {
        return static_cast<long long>(soSanPham) * 10000LL;
    }
};

class NVVanPhong : public NhanVien {
    long long mucLuong;
    int soNgayNghi;
public:
    NVVanPhong(string ten, int nam, long long luong, int nghi)
        : NhanVien(move(ten), nam), mucLuong(luong), soNgayNghi(nghi) {}
    long long tinhLuongCoBan() const override {
        return mucLuong - static_cast<long long>(soNgayNghi) * 10000LL;
    }
};

class CongTy {
    vector<unique_ptr<NhanVien>> dsNhanVien;
public:
    void themNhanVien(unique_ptr<NhanVien> nv) {
        dsNhanVien.push_back(move(nv));
    }
    long long tongChiTra(int namHienTai) const {
        long long tong = 0;
        for (const auto& nv : dsNhanVien) {
            tong += nv->tinhThuNhap(namHienTai);
        }
        return tong;
    }
};

int main() {
    CongTy ct;
    ct.themNhanVien(make_unique<NVSanXuat>("Nguyen An", 2022, 400));
    ct.themNhanVien(make_unique<NVVanPhong>("Tran Binh", 2020, 6000000, 2));

    int namHienTai = 2026;
    cout << "Tong chi tra (" << namHienTai << "): "
         << ct.tongChiTra(namHienTai) << " VND\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `Tong chi tra (2026): 11480000 VND`,
            },
            {
              type: 'text',
              title: 'Lập luận mở rộng (Câu 1)',
              content:
                'Khi công ty bổ sung loại **Nhân viên quản lý (`NVQuanLy`)** có lương bằng `heSoChucVu * luongCoBan + thuong`, ta chỉ cần tạo 1 lớp `NVQuanLy : public NhanVien` và cài đặt đúng 1 phương thức `tinhLuongCoBan() const override`. Công thức phụ cấp theo thâm niên được kế thừa nguyên vẹn từ `NhanVien` và hàm `CongTy::tongChiTra()` không phải sửa 1 dòng nào (thỏa **OCP** và **DIP**).',
            },
          ],
          pitfalls: [
            'Dùng kiểu `int` 32-bit cho tiền lương VND dễ tràn số khi tính tổng công ty lớn — nên dùng `long long`!',
            'Copy-paste hàm `tinhPhuCap()` vào cả hai lớp con làm vi phạm DRY và khiến bảo trì khó khăn khi mức phụ cấp 500,000 đổi thành 700,000.',
          ],
        },
        {
          id: 'csc10003-c3-t3-ex2',
          title: 'Bài toán Kinh điển 2: Khách sạn 5 sao & Chính sách Giảm giá (`OOP-10` Bài 10.4)',
          difficulty: 'hard',
          problem:
            'Một khách sạn 5 sao có 3 loại phòng: **Phòng A** (`300 USD/ngày` + tiền dịch vụ sử dụng), **Phòng B** (`200 USD/ngày`), **Phòng C** (`100 USD/ngày`). Chính sách giảm giá: **giảm 10% từ ngày thứ 10 trở đi** cho khách thuê phòng loại A và B. Thiết kế hệ thống dùng **Composition + Strategy (`IDiscountPolicy`)**, cài đặt C++17 và kiểm chứng với 3 lượt thuê: `A101` (12 ngày, dịch vụ 150 USD), `B202` (10 ngày), `C303` (12 ngày).',
          thinkingSteps: [
            'Nhận diện 2 trục thay đổi độc lập: (1) **Loại phòng** (đơn giá & dịch vụ đi kèm — `PhongA`, `PhongB`, `PhongC`) và (2) **Chính sách giảm giá** (`IDiscountPolicy` — `NoDiscountPolicy`, `FromDay10DiscountPolicy`).',
            'Ghép `Phong *-- IDiscountPolicy` bằng `unique_ptr<IDiscountPolicy>` để tách hoàn toàn logic khuyến mãi ra khỏi phân cấp lớp Phòng. Nhờ đó không bị lặp lại công thức giảm 10% ở cả `PhongA` và `PhongB`!',
            String.raw`Kiểm toán số liệu theo quy ước "giảm 10% từ ngày thứ 10 trở đi" (9 ngày đầu nguyên giá, từ ngày thứ 10 nhân $0.9$):`,
            '• `A101` ($d = 12, p = 300$, dịch vụ $150$): $9 \\times 300 + 3 \\times 270 + 150 = 2700 + 810 + 150 = 3660.0$ USD.',
            '• `B202` ($d = 10, p = 200$): $9 \\times 200 + 1 \\times 180 = 1980.0$ USD.',
            '• `C303` ($d = 12, p = 100$, không giảm): $12 \\times 100 = 1200.0$ USD. Tổng doanh thu = $6840.0$ USD.',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML Khách sạn 5 sao với Strategy IDiscountPolicy (OOP-10 Bài 10.4)',
              mermaid: `classDiagram
    class IDiscountPolicy {
        <<interface>>
        +applyRoomCharge(double unitPrice, int days)* double
    }
    class NoDiscountPolicy {
        +applyRoomCharge(double unitPrice, int days) double
    }
    class FromDay10DiscountPolicy {
        +applyRoomCharge(double unitPrice, int days) double
    }
    class Phong {
        <<abstract>>
        #string maPhong
        #int soNgayThue
        +donGia()* double
        +tienDichVu() double
        +tinhTienThue() double
    }
    class PhongA {
        -double phiDichVu
        +donGia() double
        +tienDichVu() double
    }
    class PhongB {
        +donGia() double
    }
    class PhongC {
        +donGia() double
    }

    IDiscountPolicy <|.. NoDiscountPolicy
    IDiscountPolicy <|.. FromDay10DiscountPolicy
    Phong "1" *-- "1" IDiscountPolicy : Strategy
    Phong <|-- PhongA
    Phong <|-- PhongB
    Phong <|-- PhongC`,
            },
            {
              type: 'code',
              title: 'Mã C++17 hoàn chỉnh (đã biên dịch & chạy kiểm chứng bằng g++)',
              language: 'cpp',
              code: `#include <iomanip>
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class IDiscountPolicy {
public:
    virtual double applyRoomCharge(double unitPrice, int days) const = 0;
    virtual ~IDiscountPolicy() = default;
};

class NoDiscountPolicy : public IDiscountPolicy {
public:
    double applyRoomCharge(double unitPrice, int days) const override {
        return unitPrice * days;
    }
};

class FromDay10DiscountPolicy : public IDiscountPolicy {
public:
    double applyRoomCharge(double unitPrice, int days) const override {
        if (days < 10) return unitPrice * days;
        int fullDays = 9;
        int discountedDays = days - 9;
        return fullDays * unitPrice + discountedDays * unitPrice * 0.9;
    }
};

class Phong {
protected:
    string maPhong;
    int soNgayThue;
    unique_ptr<IDiscountPolicy> giamGia;
public:
    Phong(string ma, int ngay, unique_ptr<IDiscountPolicy> policy)
        : maPhong(move(ma)), soNgayThue(ngay), giamGia(move(policy)) {}
    virtual ~Phong() = default;

    virtual double donGia() const = 0;
    virtual double tienDichVu() const { return 0.0; }

    double tinhTienThue() const {
        return giamGia->applyRoomCharge(donGia(), soNgayThue) + tienDichVu();
    }
    const string& getMaPhong() const { return maPhong; }
};

class PhongA : public Phong {
    double phiDichVu;
public:
    PhongA(string ma, int ngay, double dichVu)
        : Phong(move(ma), ngay, make_unique<FromDay10DiscountPolicy>()),
          phiDichVu(dichVu) {}
    double donGia() const override { return 300.0; }
    double tienDichVu() const override { return phiDichVu; }
};

class PhongB : public Phong {
public:
    PhongB(string ma, int ngay)
        : Phong(move(ma), ngay, make_unique<FromDay10DiscountPolicy>()) {}
    double donGia() const override { return 200.0; }
};

class PhongC : public Phong {
public:
    PhongC(string ma, int ngay)
        : Phong(move(ma), ngay, make_unique<NoDiscountPolicy>()) {}
    double donGia() const override { return 100.0; }
};

int main() {
    vector<unique_ptr<Phong>> ds;
    ds.push_back(make_unique<PhongA>("A101", 12, 150.0));
    ds.push_back(make_unique<PhongB>("B202", 10));
    ds.push_back(make_unique<PhongC>("C303", 12));

    double tong = 0;
    cout << fixed << setprecision(1);
    for (const auto& p : ds) {
        double tien = p->tinhTienThue();
        cout << p->getMaPhong() << ": " << tien << " USD\\n";
        tong += tien;
    }
    cout << "Tong doanh thu: " << tong << " USD\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `A101: 3660.0 USD
B202: 1980.0 USD
C303: 1200.0 USD
Tong doanh thu: 6840.0 USD`,
            },
            {
              type: 'text',
              title: 'Lập luận mở rộng (2 chiều độc lập)',
              content:
                '(1) Khi khách sạn mở thêm hạng **Phòng VIP (`PhongVIP`, 500 USD/ngày)**, chỉ cần tạo 1 lớp kế thừa `Phong` và gắn chính sách giảm giá phù hợp. (2) Khi khách sạn áp dụng khuyến mãi mùa lễ (**giảm 15% toàn bộ tiền phòng**) hoặc đổi cách hiểu sang giảm 10% tổng tiền khi $d \\ge 10$, chỉ cần tạo lớp `HolidayDiscountPolicy : public IDiscountPolicy` mà **không sửa bất kỳ dòng mã nào trong `PhongA`, `PhongB`, `PhongC`** (đạt chuẩn **OCP + Composition over Inheritance**)!',
            },
          ],
          pitfalls: [
            'Áp giảm 10% nhầm cả lên `phiDichVu` của Phòng A: đề bài chỉ giảm 10% **tiền thuê phòng** từ ngày thứ 10, tiền dịch vụ tính riêng cộng vào sau.',
            'Viết lặp điều kiện `if (soNgayThue >= 10)` trong cả `PhongA` và `PhongB` thay vì tách `IDiscountPolicy`, làm mất điểm kiến trúc mở rộng.',
          ],
        },
        {
          id: 'csc10003-c3-t3-ex3',
          title: 'Bài toán Kinh điển 3: Công ty Bất động sản (`OOP-10` Bài 10.5) — Ưu tiên Composition `MiengDat *-- IHinhDang`',
          difficulty: 'hard',
          problem:
            'Một công ty bất động sản sở hữu $N$ miếng đất, mỗi miếng có `maSo` (vd: `MD001`) và `donGiaM2`. Hiện có 2 hình dạng: **Hình chữ nhật** (`dài * rộng`) và **Hình thang** (`(đáy lớn + đáy nhỏ) * chiều cao / 2`, được công ty **giảm giá 5%**). Thiết kế hệ thống dùng Composition (`MiengDat *-- IHinhDang`), tính tổng diện tích & tổng giá tiền với 2 miếng đất mẫu: `MD001` (HCN $20 \\times 10\\text{ m}$, đơn giá $50$ tr/$m^2$) và `MD002` (Hình thang đáy $24, 16$, cao $10\\text{ m}$, đơn giá $40$ tr/$m^2$).',
          thinkingSteps: [
            'Tách dữ liệu pháp lý–kinh doanh (`MiengDat`: `maSo`, `donGiaM2`) khỏi hình học & ưu đãi theo hình dạng (`IHinhDang`: `dienTich() = 0`, `heSoGia()` mặc định `1.0`).',
            '`HinhChuNhat` cài `dienTich() = dai * rong` (`heSoGia() = 1.0`); `HinhThang` cài `dienTich() = (dayLon + dayNho) * chieuCao / 2.0` và ghi đè `heSoGia() = 0.95` (giảm 5%).',
            'Kiểm toán: `MD001`: $S = 200\\text{ m}^2$, giá $= 200 \\times 50 \\times 1.0 = 10{,}000.0$ tr. `MD002`: $S = (24+16)\\times 10/2 = 200\\text{ m}^2$, giá $= 200 \\times 40 \\times 0.95 = 7{,}600.0$ tr. Tổng DT $= 400.0\\text{ m}^2$, tổng giá $= 17{,}600.0$ tr.',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML Công ty Bất động sản — Composition MiengDat *-- IHinhDang (OOP-10 Bài 10.5)',
              mermaid: `classDiagram
    class IHinhDang {
        <<interface>>
        +dienTich()* double
        +heSoGia() double
    }
    class HinhChuNhat {
        -double dai
        -double rong
        +dienTich() double
    }
    class HinhThang {
        -double dayLon
        -double dayNho
        -double chieuCao
        +dienTich() double
        +heSoGia() double
    }
    class MiengDat {
        -string maSo
        -double donGiaM2
        +dienTich() double
        +giaTien() double
    }

    IHinhDang <|.. HinhChuNhat
    IHinhDang <|.. HinhThang
    MiengDat "1" *-- "1" IHinhDang : Composition`,
            },
            {
              type: 'code',
              title: 'Mã C++17 hoàn chỉnh (đã biên dịch & chạy kiểm chứng bằng g++)',
              language: 'cpp',
              code: `#include <iomanip>
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class IHinhDang {
public:
    virtual double dienTich() const = 0;
    virtual double heSoGia() const { return 1.0; }
    virtual ~IHinhDang() = default;
};

class HinhChuNhat : public IHinhDang {
    double dai, rong;
public:
    HinhChuNhat(double d, double r) : dai(d), rong(r) {}
    double dienTich() const override { return dai * rong; }
};

class HinhThang : public IHinhDang {
    double dayLon, dayNho, chieuCao;
public:
    HinhThang(double a, double b, double h)
        : dayLon(a), dayNho(b), chieuCao(h) {}
    double dienTich() const override { return (dayLon + dayNho) * chieuCao / 2.0; }
    double heSoGia() const override { return 0.95; }
};

class MiengDat {
    string maSo;
    double donGiaM2;
    unique_ptr<IHinhDang> hinhDang;
public:
    MiengDat(string ma, double donGia, unique_ptr<IHinhDang> shape)
        : maSo(move(ma)), donGiaM2(donGia), hinhDang(move(shape)) {}

    double dienTich() const { return hinhDang->dienTich(); }
    double giaTien() const {
        return dienTich() * donGiaM2 * hinhDang->heSoGia();
    }
    const string& getMaSo() const { return maSo; }
};

int main() {
    vector<MiengDat> ds;
    ds.emplace_back("MD001", 50.0, make_unique<HinhChuNhat>(20.0, 10.0));
    ds.emplace_back("MD002", 40.0, make_unique<HinhThang>(24.0, 16.0, 10.0));

    double tongDT = 0, tongGia = 0;
    cout << fixed << setprecision(1);
    for (const auto& d : ds) {
        cout << d.getMaSo() << " | DT = " << d.dienTich()
             << " m2 | Gia = " << d.giaTien() << " tr\\n";
        tongDT += d.dienTich();
        tongGia += d.giaTien();
    }
    cout << "Tong DT = " << tongDT << " m2 | Tong gia = " << tongGia << " tr\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả chạy thực tế (stdout từ g++)',
              language: 'plaintext',
              code: `MD001 | DT = 200.0 m2 | Gia = 10000.0 tr
MD002 | DT = 200.0 m2 | Gia = 7600.0 tr
Tong DT = 400.0 m2 | Tong gia = 17600.0 tr`,
            },
          ],
          pitfalls: [
            'Quên hệ số giảm 5% (`0.95`) cho miếng đất hình thang hoặc trừ 5% lên diện tích thay vì lên giá tiền!',
            'Lưu `vector<MiengDat>` khi `MiengDat` chứa `unique_ptr` hoàn toàn hợp lệ miễn là dùng `emplace_back` / `push_back(move(...))`, nhưng nếu truyền `MiengDat` theo giá trị (copy) sẽ lỗi biên dịch vì `unique_ptr` không cho sao chép nông!',
          ],
        },
      ],
      quickChecklist: [
        'Thành thạo nhận diện 4 mẫu kiến trúc HCMUS: Template Method (Công ty Sản xuất), Strategy (Khách sạn 5 sao), Composition/Bridge (Bất động sản), và Composite (FS / Alpha Software).',
        'Trong bài Công ty Sản xuất, đặt `tinhPhuCap()` và `tinhThuNhap()` ở lớp cha `NhanVien` để tránh trùng lặp mã nguồn.',
        'Trong bài Khách sạn 5 sao, tách `IDiscountPolicy` khỏi `PhongA`/`PhongB`/`PhongC` và chỉ áp giảm giá cho tiền phòng, không giảm tiền dịch vụ.',
        'Trong bài Bất động sản, giải thích được vì sao `MiengDat *-- IHinhDang` ưu việt hơn kế thừa trực tiếp `MiengDatHCN : MiengDat`.',
        'Kiểm tra lại câu cài đặt C++ có đủ `virtual ~Base()`, `override`, `const`, và giải phóng bộ nhớ sạch (hoặc dùng `unique_ptr`).',
      ],
      flashcards: [
        {
          id: 'csc10003-c3-t3-fc1',
          question: 'Trong bài Công ty Sản xuất (`OOP-10` Bài 10.3), tại sao nên thiết kế `tinhThuNhap()` theo mẫu Template Method ở lớp cha `NhanVien`?',
          answer:
            'Vì mọi nhân viên đều dùng chung công thức `tinhThuNhap = tinhLuongCoBan() + tinhPhuCap(namHienTai)` và cùng công thức phụ cấp (`500000 + 50000 * soNam`). Đặt ở lớp cha tránh lặp code; lớp con chỉ `override tinhLuongCoBan()`.',
          tag: 'Design Case',
        },
        {
          id: 'csc10003-c3-t3-fc2',
          question: 'Trong bài Khách sạn 5 sao (`OOP-10` Bài 10.4), việc tách `IDiscountPolicy` (Strategy Pattern) mang lại lợi ích gì?',
          answer:
            'Tránh lặp logic giảm 10% ở cả `PhongA` và `PhongB`, đồng thời cho phép bổ sung chính sách khuyến mãi mới (mùa lễ, khách VIP, đổi ngưỡng ngày) mà **không sửa** mã của các lớp `Phong` cũ (thỏa OCP).',
          tag: 'Strategy Pattern',
        },
        {
          id: 'csc10003-c3-t3-fc3',
          question: 'Tại sao thiết kế `MiengDat *-- IHinhDang` (Composition) ở bài Công ty Bất động sản lại tốt hơn kế thừa `MiengDatHinhThang : MiengDat`?',
          answer:
            'Vì tách biệt thông tin kinh doanh (`maSo`, `donGiaM2`) với hình học (`IHinhDang`): khi thêm hình tròn/tam giác chỉ tạo 1 lớp `IHinhDang`, và khi mở rộng thêm loại đất (thổ cư/nông nghiệp) không bị bùng nổ tổ hợp $M \\times N$ lớp.',
          tag: 'Composition',
        },
        {
          id: 'csc10003-c3-t3-fc4',
          question: 'Trong bài Hệ thống Tập tin `FS` (`10_Bai tap thiet ke.pdf` Bài 3), `Folder` có quan hệ gì với `FSItem`?',
          answer:
            '**Composite Pattern**: `Folder` vừa **kế thừa** (`--|>`) từ `FSItem` để đối xử đồng nhất như một phần tử lưu trữ, vừa **chứa** (`*--`) danh sách `FSItem` (gồm `File`, `Shortcut`, và các `Folder` con).',
          tag: 'Composite Pattern',
        },
        {
          id: 'csc10003-c3-t3-fc5',
          question: 'Trong bài Công ty phần mềm `Alpha` (`10_Bai tap thiet ke.pdf` Bài 4), quan hệ giữa `Manager` và danh sách nhân viên cấp dưới nên là Aggregation (`o--`) hay Composition (`*--`)?',
          answer:
            '**Aggregation (`Manager o-- Employee`)**: vì nhân viên thuộc quyền quản lý của `Company`; nếu 1 `Manager` nghỉ việc hoặc đổi dự án, các nhân viên cấp dưới vẫn tồn tại và được phân công cho `Manager` khác.',
          tag: 'Design Case',
        },
      ],
    },
  ],
};
