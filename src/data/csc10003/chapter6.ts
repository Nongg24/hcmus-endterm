import type { Chapter } from '../../types/exam';

export const csc10003Chapter6: Chapter = {
  id: 'CSC10003-c6',
  number: 6,
  title: 'Chương 6: Mẫu Thiết kế (Design Patterns) & Cẩm nang Thi Cuối kỳ 100 phút',
  topics: [
    // =========================================================================
    // TOPIC 1: 5 Mẫu Thiết kế Trọng tâm (GoF)
    // =========================================================================
    {
      id: 'CSC10003-c6-t1',
      title: '5 Mẫu Thiết kế Trọng tâm (GoF): Singleton, Composite, Adapter, Factory Method & Prototype',
      summary:
        'Bám sát 100% OOP-10-Design Patterns.pdf và 08_Design Pattern.pdf: nắm trọn Ý định, Dấu hiệu nhận diện trong đề thi, Sơ đồ lớp UML, Mã C++17 chuẩn (đã kiểm chứng g++) và Ưu–Nhược điểm của 5 mẫu GoF cốt lõi: Singleton, Composite, Adapter, Factory Method và Prototype.',
      keywords: [
        'design pattern',
        'mẫu thiết kế',
        'gof',
        'gang of four',
        'singleton',
        'composite',
        'adapter',
        'factory method',
        'prototype',
        'clone',
        'nhanvienphucvu',
        'machdien',
        'chitietmay',
        'filesystem',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Tổng quan Mẫu thiết kế Gang of Four (OOP-10 Slides 4–6 & 08_Design Pattern Slides 2–4)',
          content:
            '**Mẫu thiết kế (Design Pattern)** là mô tả trừu tượng, đã được kiểm chứng thực tiễn về một **bài toán thiết kế lặp lại** và **bản chất của giải pháp** dựa trên Đóng gói, Kế thừa và Đa hình. Bộ **Gang of Four (GoF, 1994)** hệ thống hóa 23 mẫu thiết kế gồm 4 yếu tố: **Name** (Tên gọi), **Problem** (Vấn đề), **Solution** (Khuôn mẫu cấu trúc), và **Consequences** (Ưu–nhược điểm / đánh đổi). Chương trình CSC10003 tập trung 5 mẫu nền tảng thuộc nhóm **Creational** (Singleton, Factory Method, Prototype) và **Structural** (Composite, Adapter).',
        },

        // --- PATTERN 1: SINGLETON ---
        {
          type: 'bullets',
          title: '1. Mẫu SINGLETON (Nhóm Creational — OOP-10 Slides 8–9 & 08_Design Pattern Slides 5–8)',
          items: [
            '**Ý định (Intent):** Bảo đảm một lớp chỉ có **duy nhất MỘT thực thể (instance)** trong suốt vòng đời chương trình, đồng thời cung cấp một **điểm truy cập toàn cục** tới thực thể đó (`getInstance()`).',
            '**Dấu hiệu nhận diện trong đề thi:** Đề nhấn mạnh *"duy nhất một đối tượng"*, *"dùng chung toàn hệ thống"*, *"cấu hình / nhật ký / bộ sinh mã / hệ thống tập tin duy nhất"* — tiêu biểu: `NhanVienPhucVu` (nhà hàng chỉ thuê 1 nhân viên, `OOP-10` Slide 8), `Config` (`08_Design Pattern` Slide 6), `FileSystem`, `Logger`, `OrderIdGenerator`.',
            '**Cấu trúc chuẩn C++17 (Meyers\' Singleton):** (1) Đặt Constructor ở `private` (cấm `new` hoặc tạo biến cục bộ tự do); (2) Xóa Copy Constructor và Copy Assignment bằng `= delete` (cấm sao chép ra bản thứ 2); (3) Viết hàm tĩnh `static T& getInstance()` chứa biến cục bộ tĩnh `static T instance; return instance;` (tự động khởi tạo lười *lazy init*, **an toàn đa luồng từ C++11** và tự động hủy khi thoát chương trình!). *(Biến thể con trỏ `static T* instance = nullptr;` trong slide cũ cần lưu ý đồng bộ khóa đa luồng và giải phóng bộ nhớ.)*',
            '**Ưu điểm:** Chắc chắn chỉ có 1 thể hiện; điểm truy cập thống nhất toàn cục; khởi tạo lười chỉ khi lần đầu cần dùng. **Nhược điểm:** Vi phạm nhẹ nguyên lý **Single Responsibility Principle (SRP)** (vừa lo nghiệp vụ vừa lo kiểm soát vòng đời tạo đối tượng); tạo trạng thái toàn cục ẩn gây khó viết kiểm thử đơn vị (Unit Test); biến thể con trỏ cần khóa đồng bộ trong môi trường đa luồng.',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — Singleton (NhanVienPhucVu, OOP-10 Slide 8)',
          mermaid: `classDiagram
    class Client {
        +serveRestaurant() void
    }
    class NhanVienPhucVu {
        -int soBan
        -double tongTien
        -NhanVienPhucVu()
        +getInstance()$ NhanVienPhucVu&
        +donKhach() bool
        +tinhTienKhach(double soTien) void
        +tinhTienThuong() double
    }
    Client --> NhanVienPhucVu : uses getInstance()`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Singleton NhanVienPhucVu (OOP-10 Slide 8)',
          language: 'cpp',
          code: `#include <iostream>

class NhanVienPhucVu {
    int soBan;
    double tongTien;

    // Constructor private: khong cho ben ngoai tu y tao doi tuong
    NhanVienPhucVu() : soBan(0), tongTien(0.0) {}

public:
    // Cam sao chep va gan de dam bao duy nhat 1 the hien
    NhanVienPhucVu(const NhanVienPhucVu&) = delete;
    NhanVienPhucVu& operator=(const NhanVienPhucVu&) = delete;

    // Meyers' Singleton (C++11+ thread-safe, lazy initialization)
    static NhanVienPhucVu& getInstance() {
        static NhanVienPhucVu instance;
        return instance;
    }

    bool donKhach() {
        if (soBan >= 5) return false; // Phuc vu toi da 5 ban cung luc
        ++soBan;
        return true;
    }

    void tinhTienKhach(double soTien) {
        if (soBan > 0 && soTien > 0) {
            --soBan;
            tongTien += soTien;
        }
    }

    double tinhTienThuong() const { return tongTien * 0.05; } // Thuong 5%
    int getSoBan() const { return soBan; }
};

int main() {
    NhanVienPhucVu& nv1 = NhanVienPhucVu::getInstance();
    NhanVienPhucVu& nv2 = NhanVienPhucVu::getInstance();

    nv1.donKhach();
    nv2.donKhach();
    nv1.tinhTienKhach(500000.0);

    std::cout << "Same instance: " << (&nv1 == &nv2 ? "YES" : "NO") << "\\n";
    std::cout << "Active tables: " << nv2.getSoBan() << "\\n";
    std::cout << "Bonus (5%): " << nv2.tinhTienThuong() << "\\n";
    return 0;
}`,
        },

        // --- PATTERN 2: COMPOSITE ---
        {
          type: 'bullets',
          title: '2. Mẫu COMPOSITE (Nhóm Structural — OOP-10 Slides 10–11, BT 10.1–10.2 & 08_Design Pattern Slides 9–11, 20)',
          items: [
            '**Ý định (Intent):** Tổ chức các đối tượng thành **cấu trúc cây (tree structure)** biểu diễn quan hệ *bộ phận – tổng thể (part–whole)*, cho phép mã khách hàng xử lý **đồng nhất** giữa đối tượng đơn lẻ (**Leaf**) và đối tượng phức hợp (**Composite**).',
            '**Dấu hiệu nhận diện trong đề thi:** Đề xuất hiện cấu trúc **lồng nhau đệ quy dạng cây**: **Mạch điện** (`CuonDay` đơn + `MachNoiTiep` chứa nhiều mạch con — `OOP-10` Slide 10), **Chi tiết máy** (`ChiTietDon` + `ChiTietPhuc` — BT 10.1), **Hệ thống tập tin** (`File`, `Shortcut` + `Folder` chứa tập tin và thư mục con — BT 10.2 & Exercise 8.1), **Hũ tài chính** (`CQ2022` Câu 3c), **Hộp hàng / Combo lồng nhau** (`08_Design Pattern` Slide 9).',
            '**3 thành phần cốt lõi:** (1) **`Component`** (lớp trừu tượng/interface chung khai báo phép toán đồng nhất như `tinhDienTro()`, `getSize()`, `getValue()`); (2) **`Leaf`** (nút lá — cài đặt trực tiếp công thức cho phần tử đơn); (3) **`Composite`** (nút phức — vừa **kế thừa `Component` `--|>`** vừa **chứa danh sách `0..*` con kiểu `Component`** bằng `o--`/`*--`, cài đặt phép toán bằng cách duyệt đệ quy qua danh sách con!).',
            '**Ưu điểm:** Client làm việc cực kỳ gọn gàng qua một giao diện chung không phân biệt đơn hay phức; thêm loại nút lá/phức mới (VD thêm `MachSongSong`) đạt trọn **OCP** không sửa mã cũ. **Nhược điểm:** Khó ràng buộc tĩnh loại nút con được phép chứa bên trong một Composite cụ thể nếu giao diện `Component` quá tổng quát.',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — Composite (MachDien: CuonDay, MachNoiTiep, MachSongSong)',
          mermaid: `classDiagram
    class MachDien {
        <<abstract>>
        +tinhDienTro()* double
    }
    class CuonDay {
        -double tietDien
        -double chieuDai
        +CuonDay(double s, double l)
        +tinhDienTro() double
    }
    class MachNoiTiep {
        -vector~unique_ptr~MachDien~~ children
        +add(unique_ptr~MachDien~ m) void
        +tinhDienTro() double
    }
    class MachSongSong {
        -vector~unique_ptr~MachDien~~ children
        +add(unique_ptr~MachDien~ m) void
        +tinhDienTro() double
    }
    MachDien <|-- CuonDay
    MachDien <|-- MachNoiTiep
    MachDien <|-- MachSongSong
    MachNoiTiep *-- "0..*" MachDien : children
    MachSongSong *-- "0..*" MachDien : children`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Composite MachDien (OOP-10 Slide 10 mở rộng thêm MachSongSong)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <vector>

class MachDien {
public:
    virtual ~MachDien() = default;
    virtual double tinhDienTro() const = 0;
};

// Leaf: Cuon day don, R = 0.5 * L / S
class CuonDay : public MachDien {
    double tietDien;
    double chieuDai;
public:
    CuonDay(double s, double l) : tietDien(s), chieuDai(l) {}
    double tinhDienTro() const override { return 0.5 * chieuDai / tietDien; }
};

// Composite 1: Mach noi tiep, R = R1 + R2 + ... + Rn
class MachNoiTiep : public MachDien {
    std::vector<std::unique_ptr<MachDien>> children;
public:
    void add(std::unique_ptr<MachDien> m) { children.push_back(std::move(m)); }
    double tinhDienTro() const override {
        double total = 0.0;
        for (const auto& c : children) total += c->tinhDienTro();
        return total;
    }
};

// Composite 2: Mach song song, 1/R = 1/R1 + 1/R2 + ...
class MachSongSong : public MachDien {
    std::vector<std::unique_ptr<MachDien>> children;
public:
    void add(std::unique_ptr<MachDien> m) { children.push_back(std::move(m)); }
    double tinhDienTro() const override {
        double invSum = 0.0;
        for (const auto& c : children) {
            double r = c->tinhDienTro();
            if (r > 0.0) invSum += 1.0 / r;
        }
        return (invSum > 0.0) ? (1.0 / invSum) : 0.0;
    }
};

int main() {
    auto r1 = std::make_unique<CuonDay>(2.0, 20.0); // R1 = 0.5 * 20 / 2 = 5
    auto r2 = std::make_unique<CuonDay>(1.0, 20.0); // R2 = 0.5 * 20 / 1 = 10
    auto r3 = std::make_unique<CuonDay>(1.0, 20.0); // R3 = 10

    auto parallel = std::make_unique<MachSongSong>();
    parallel->add(std::move(r2));
    parallel->add(std::move(r3)); // R2 // R3 = 5

    MachNoiTiep root;
    root.add(std::move(r1));
    root.add(std::move(parallel)); // R_total = 5 + 5 = 10

    std::cout << "Total Resistance R = " << root.tinhDienTro() << " Ohm\\n";
    return 0;
}`,
          content:
            String.raw`Công thức kiểm tra tay theo Slide 10 (` + '`OOP-10`' + String.raw`): $R_1 = 0.5 \cdot \frac{20}{2} = 5\,\Omega$, $R_2 = R_3 = 0.5 \cdot \frac{20}{1} = 10\,\Omega$, $R_{23} = \frac{10 \times 10}{10 + 10} = 5\,\Omega$, tổng mắc nối tiếp $R = R_1 + R_{23} = 10\,\Omega$.`,
        },

        // --- PATTERN 3: ADAPTER ---
        {
          type: 'bullets',
          title: '3. Mẫu ADAPTER (Nhóm Structural — OOP-10 Slides 12–14 & 08_Design Pattern Slides 16–19)',
          items: [
            '**Ý định (Intent):** Chuyển đổi giao diện của một lớp có sẵn (**Adaptee**) sang giao diện mà hệ thống khách hàng mong đợi (**Target**), giúp các lớp có giao diện không tương thích phối hợp làm việc mà **không cần sửa mã nguồn gốc**.',
            '**Dấu hiệu nhận diện trong đề thi:** Đề yêu cầu *"tích hợp thư viện bên thứ 3 / lớp cũ có sẵn"*, ***"KHÔNG được chỉnh sửa chương trình hiện có"***, hai bên lệch tên hàm hoặc định dạng dữ liệu — tiêu biểu: đưa `WildAnimal` (`hunt/eatMeat/shout`) vào `trainPet(Pet*)` (`eat/talk`) (`OOP-10` Slides 12–13), chuyển dữ liệu `XML` sang thư viện biểu đồ `JSON` (`08_Design Pattern` Slides 16–18), tích hợp `LegacyCloudDrive` hoặc `Line::drawLine()`/`Rectangle::drawRect()` (`OOP-09` BT 9.5).',
            '**2 biến thể cài đặt (`08_Design Pattern` Slide 19):** (1) **Object Adapter *(Ưu tiên dùng)***: lớp `Adapter` kế thừa `Target` (`--|>`) và **chứa con trỏ/tham chiếu `Adaptee`** (`-->`), linh hoạt bọc được mọi lớp con của `Adaptee` (`Tiger`, `Wolf`); (2) **Class Adapter**: lớp `Adapter` **đa kế thừa** `public Target, private Adaptee` (chỉ áp dụng cho 1 lớp cụ thể `Adaptee`, ít linh hoạt hơn).',
            '**Ưu điểm:** Thỏa **SRP** (tách logic chuyển đổi giao diện khỏi nghiệp vụ) và **OCP** (mở rộng tích hợp mà không đụng mã cũ). **Nhược điểm:** Tăng thêm số lượng lớp bọc trung gian khiến kiến trúc dài hơn một chút so với việc sửa thẳng mã nguồn (nếu có quyền sửa).',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — Object Adapter (WildAnimalAdapter cho hệ thống trainPet, OOP-10 Slides 12–14)',
          mermaid: `classDiagram
    class Pet {
        <<interface>>
        +eat()* void
        +talk()* void
    }
    class Dog {
        +eat() void
        +talk() void
    }
    class WildAnimal {
        <<interface>>
        +hunt()* void
        +eatMeat()* void
        +shout()* void
    }
    class Tiger {
        +hunt() void
        +eatMeat() void
        +shout() void
    }
    class WildAnimalAdapter {
        -WildAnimal* wild
        +WildAnimalAdapter(WildAnimal* w)
        +eat() void
        +talk() void
    }
    Pet <|.. Dog
    Pet <|.. WildAnimalAdapter
    WildAnimal <|.. Tiger
    WildAnimalAdapter --> WildAnimal : adapts`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Object Adapter đưa WildAnimal vào trainPet(Pet*) (0 dòng sửa mã cũ!)',
          language: 'cpp',
          code: `#include <iostream>

// ===== He thong hien co (KHONG DUOC SUA) =====
class Pet {
public:
    virtual ~Pet() = default;
    virtual void eat() = 0;
    virtual void talk() = 0;
};

void trainPet(Pet* p) {
    p->eat();
    p->talk();
}

// ===== Thu vien / Lop co san khac giao dien (KHONG DUOC SUA) =====
class WildAnimal {
public:
    virtual ~WildAnimal() = default;
    virtual void hunt() = 0;
    virtual void eatMeat() = 0;
    virtual void shout() = 0;
};

class Tiger : public WildAnimal {
public:
    void hunt() override { std::cout << "Tiger hunts prey\\n"; }
    void eatMeat() override { std::cout << "Tiger eats meat\\n"; }
    void shout() override { std::cout << "Tiger roars!\\n"; }
};

// ===== OBJECT ADAPTER: Ke thua Pet + chua con tro WildAnimal =====
class WildAnimalAdapter : public Pet {
    WildAnimal* adaptee;
public:
    explicit WildAnimalAdapter(WildAnimal* w) : adaptee(w) {}
    void eat() override {
        adaptee->hunt();
        adaptee->eatMeat();
    }
    void talk() override {
        adaptee->shout();
    }
};

int main() {
    Tiger tiger;
    WildAnimalAdapter adaptedTiger(&tiger);
    trainPet(&adaptedTiger); // Huan luyen Cop bang ham trainPet(Pet*) nguyen ban!
    return 0;
}`,
        },

        // --- PATTERN 4: FACTORY METHOD ---
        {
          type: 'bullets',
          title: '4. Mẫu FACTORY METHOD (Nhóm Creational — 08_Design Pattern Slides 12–13)',
          items: [
            '**Ý định (Intent):** Định nghĩa một **giao diện tạo đối tượng ở lớp cơ sở (`Creator`)**, nhưng để các **lớp con (`ConcreteCreator`) quyết định chính xác lớp sản phẩm cụ thể (`ConcreteProduct`)** sẽ được khởi tạo.',
            '**Dấu hiệu nhận diện trong đề thi:** Đề cần *tách mã tạo đối tượng (`new ConcreteClass`) khỏi mã sử dụng*, khởi tạo đối tượng theo cấu hình/loại phòng/loại động vật/loại phương tiện (`RoomFactory`, `AnimalFactory`, `VehicleCreator`), hoặc muốn dễ dàng thêm sản phẩm mới mà không rải rác toán tử `new` khắp chương trình.',
            '**Phân biệt Simple Factory (`08_Design Pattern` Slide 13) vs GoF Factory Method (`08_Design Pattern` Slide 12):** *Simple Factory* gom lệnh `switch (type)` vào một hàm tĩnh `AnimalFactory::createAnimal(type)` (cực nhanh, gọn cho bài thi C++ 4đ); còn *GoF Factory Method* chuẩn có lớp trừu tượng `Creator` khai báo `virtual std::unique_ptr<Product> createProduct() const = 0;` để thêm sản phẩm mới chỉ cần tạo thêm `ConcreteCreator` mà **không phải sửa `switch`** (đạt OCP tuyệt đối!).',
            '**Ưu điểm:** Giảm phụ thuộc trực tiếp vào lớp cụ thể (Loose Coupling), tập trung logic khởi tạo (SRP), hỗ trợ mở rộng sản phẩm mới (OCP với GoF Factory Method). **Nhược điểm:** Dễ sinh thêm nhiều cặp lớp `ConcreteCreator` tương ứng với mỗi `ConcreteProduct`.',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — GoF Factory Method (AnimalCreator & IAnimal)',
          mermaid: `classDiagram
    class IAnimal {
        <<interface>>
        +speak()* string
    }
    class Dog {
        +speak() string
    }
    class Cat {
        +speak() string
    }
    class AnimalCreator {
        <<abstract>>
        +createAnimal()* unique_ptr~IAnimal~
        +introduce() void
    }
    class DogCreator {
        +createAnimal() unique_ptr~IAnimal~
    }
    class CatCreator {
        +createAnimal() unique_ptr~IAnimal~
    }
    IAnimal <|.. Dog
    IAnimal <|.. Cat
    AnimalCreator <|-- DogCreator
    AnimalCreator <|-- CatCreator
    AnimalCreator ..> IAnimal : creates`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Factory Method (GoF Creator) & Simple Factory (08_Design Pattern Slides 12–13)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <string>

class IAnimal {
public:
    virtual ~IAnimal() = default;
    virtual std::string speak() const = 0;
};

class Dog : public IAnimal {
public:
    std::string speak() const override { return "Woof!"; }
};

class Cat : public IAnimal {
public:
    std::string speak() const override { return "Meow!"; }
};

// GoF Factory Method: Creator khai bao factory method thuan ao
class AnimalCreator {
public:
    virtual ~AnimalCreator() = default;
    virtual std::unique_ptr<IAnimal> createAnimal() const = 0;

    void introduce() const {
        auto pet = createAnimal(); // Khong phu thuoc Dog hay Cat
        std::cout << "Animal says: " << pet->speak() << "\\n";
    }
};

class DogCreator : public AnimalCreator {
public:
    std::unique_ptr<IAnimal> createAnimal() const override {
        return std::make_unique<Dog>();
    }
};

class CatCreator : public AnimalCreator {
public:
    std::unique_ptr<IAnimal> createAnimal() const override {
        return std::make_unique<Cat>();
    }
};

int main() {
    std::unique_ptr<AnimalCreator> c1 = std::make_unique<DogCreator>();
    std::unique_ptr<AnimalCreator> c2 = std::make_unique<CatCreator>();
    c1->introduce();
    c2->introduce();
    return 0;
}`,
        },

        // --- PATTERN 5: PROTOTYPE ---
        {
          type: 'bullets',
          title: '5. Mẫu PROTOTYPE (Nhóm Creational — 08_Design Pattern Slides 14–15)',
          items: [
            '**Ý định (Intent):** Cho phép **sao chép (nhân bản) các đối tượng hiện có** mà **không làm mã khách hàng phụ thuộc vào lớp cụ thể** của chúng — còn gọi là *"Virtual Copy Constructor"* trong C++.',
            '**Dấu hiệu nhận diện trong đề thi:** Bạn đang giữ một con trỏ lớp cơ sở `Shape*` / `FSNode*` và cần tạo **bản sao độc lập hoàn chỉnh** của đối tượng thực tế (hoặc cả một nhánh cây thư mục / danh sách hình vẽ) mà **không dùng `if/dynamic_cast`** kiểm tra từng lớp con, và tránh **Object Slicing**.',
            '**Cấu trúc chuẩn C++17:** Lớp cơ sở khai báo hàm thuần ảo **`virtual std::unique_ptr<Shape> clone() const = 0;`** (hoặc `virtual Shape* clone() const = 0;`). Mỗi lớp con cài đặt bằng cách gọi chính **Copy Constructor** của mình: `return std::make_unique<Circle>(*this);` (hoặc `return new Circle(*this);`).',
            '**Ưu điểm:** Nhân bản đa hình sạch đẹp, tránh Object Slicing, nhân bản nhanh đối tượng có trạng thái khởi tạo phức tạp mà không cần lặp lại toàn bộ cấu hình. **Nhược điểm:** Khi đối tượng chứa con trỏ động hoặc cấu trúc lồng nhau (VD `Folder` chứa con trỏ `FSNode*`), bắt buộc phải cài đặt **Deep Copy** cực kỳ cẩn thận trong Copy Constructor / `clone()`!',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — Prototype (Shape::clone, 08_Design Pattern Slide 15)',
          mermaid: `classDiagram
    class Application {
        -vector~unique_ptr~Shape~~ shapes
        +duplicateAll() vector~unique_ptr~Shape~~
    }
    class Shape {
        <<abstract>>
        #int x
        #int y
        #string color
        +Shape(int x, int y, string color)
        +clone()* unique_ptr~Shape~
        +describe()* string
    }
    class Rectangle {
        -int width
        -int height
        +clone() unique_ptr~Shape~
        +describe() string
    }
    class Circle {
        -int radius
        +clone() unique_ptr~Shape~
        +describe() string
    }
    Application o-- "0..*" Shape
    Shape <|-- Rectangle
    Shape <|-- Circle`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Prototype Shape::clone() (08_Design Pattern Slides 14–15)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Shape {
protected:
    int x, y;
    std::string color;
public:
    Shape(int px, int py, std::string c) : x(px), y(py), color(std::move(c)) {}
    virtual ~Shape() = default;
    virtual std::unique_ptr<Shape> clone() const = 0; // Virtual Copy Constructor
    virtual std::string describe() const = 0;
    void setColor(std::string c) { color = std::move(c); }
};

class Rectangle : public Shape {
    int width, height;
public:
    Rectangle(int px, int py, std::string c, int w, int h)
        : Shape(px, py, std::move(c)), width(w), height(h) {}

    std::unique_ptr<Shape> clone() const override {
        return std::make_unique<Rectangle>(*this);
    }

    std::string describe() const override {
        return "Rect(" + color + ", " + std::to_string(width) + "x" + std::to_string(height) + ")";
    }
};

class Circle : public Shape {
    int radius;
public:
    Circle(int px, int py, std::string c, int r)
        : Shape(px, py, std::move(c)), radius(r) {}

    std::unique_ptr<Shape> clone() const override {
        return std::make_unique<Circle>(*this);
    }

    std::string describe() const override {
        return "Circle(" + color + ", r=" + std::to_string(radius) + ")";
    }
};

int main() {
    std::vector<std::unique_ptr<Shape>> originals;
    originals.push_back(std::make_unique<Rectangle>(0, 0, "Red", 10, 20));
    originals.push_back(std::make_unique<Circle>(5, 5, "Blue", 7));

    // Nhan ban da hinh KHONG can biet la Rectangle hay Circle!
    std::vector<std::unique_ptr<Shape>> copies;
    for (const auto& s : originals) {
        copies.push_back(s->clone());
    }
    copies[0]->setColor("Green"); // Sua ban sao khong anh huong ban goc

    std::cout << "Orig[0]: " << originals[0]->describe() << "\\n";
    std::cout << "Copy[0]: " << copies[0]->describe() << "\\n";
    std::cout << "Copy[1]: " << copies[1]->describe() << "\\n";
    return 0;
}`,
        },
        {
          type: 'table',
          title: '6. Bảng tổng hợp 5 Mẫu Thiết kế Trọng tâm GoF trong CSC10003',
          headers: ['Mẫu (Nhóm)', 'Ý định cốt lõi', 'Từ khóa nhận diện trong đề thi', 'Chìa khóa cài đặt C++17'],
          rows: [
            ['**Singleton** *(Creational)*', 'Đảm bảo đúng 1 đối tượng + điểm truy cập toàn cục', '*"duy nhất một"*, `Config`, `Logger`, `FileSystem`, `NhanVienPhucVu`', '`private` ctor, `= delete` copy/assign, `static T& getInstance()`'],
            ['**Composite** *(Structural)*', 'Cấu trúc cây lồng nhau, xử lý đơn & phức đồng nhất', '*"cây"*, *"chứa đơn và phức"*, `Folder/File`, `MachDien`, `ChiTietMay`, `Hũ tài chính`', '`Composite` vừa `--|>` vừa `*--`/`o--` `0..*` `Component`'],
            ['**Adapter** *(Structural)*', 'Bắc cầu 2 giao diện không tương thích', '*"tái sử dụng thư viện/lớp cũ"*, *"KHÔNG sửa code cũ"*, `WildAnimal→Pet`, `XML→JSON`', 'Object Adapter: `--|>` `Target` và `-->` `Adaptee`'],
            ['**Factory Method** *(Creational)*', 'Ủy quyền tạo sản phẩm cụ thể cho lớp con / nhà máy', '*"khởi tạo linh hoạt theo loại"*, tách `new` khỏi client, `AnimalFactory`, `RoomFactory`', '`virtual unique_ptr<Product> createProduct() const = 0;`'],
            ['**Prototype** *(Creational)*', 'Sao chép đa hình không phụ thuộc lớp cụ thể', '*"sao chép / nhân bản đối tượng qua `Base*`"*, tránh Object Slicing', '`virtual unique_ptr<Base> clone() const = 0;` → `make_unique<Derived>(*this)`'],
          ],
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Phân biệt nhanh 3 mẫu Creational trong 5 giây',
            content:
              '[Gợi ý tư duy] Cả 3 mẫu đều xoay quanh chuyện **tạo đối tượng**, chỉ khác câu hỏi trung tâm:\n• **Singleton:** Hỏi *"Có được tạo quá 1 đối tượng không?"* → Khóa lại chỉ cho phép **đúng 1**.\n• **Factory Method:** Hỏi *"Tạo đối tượng thuộc lớp con nào?"* → Giao việc `new` cho **Creator/Factory**.\n• **Prototype:** Hỏi *"Đã có sẵn 1 đối tượng mẫu qua `Base*`, làm sao nhân bản chính nó?"* → Gọi **`clone()`**!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Dấu ấn thị giác trên UML để không bao giờ vẽ thiếu mũi tên của Composite & Adapter',
            content:
              '[Gợi ý tư duy] • **Composite:** Bắt buộc có **2 đường nối** giữa `Composite` và `Component`: 1 mũi tên kế thừa `--|>` (*"Folder CŨNG LÀ một FSNode"*) VÀ 1 mũi tên chứa `*--` / `o--` (`0..*`) (*"Folder CHỨA nhiều FSNode"*). Thiếu 1 trong 2 mũi tên là mất trọn ý nghĩa Composite!\n• **Object Adapter:** Bắt buộc có **2 đường nối** từ `Adapter`: 1 mũi tên cài đặt/kế thừa tới `Target` (`..|>` / `--|>`) VÀ 1 mũi tên liên kết tới `Adaptee` (`-->`).',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Cách chọn giữa Object Adapter và Class Adapter trong bài thi C++',
            items: [
              '**Luôn ưu tiên Object Adapter** (`class WildAnimalAdapter : public Pet { WildAnimal* wild; };`): một lớp Adapter duy nhất có thể thích ứng cho **cả `Tiger`, `Wolf` và mọi lớp con tương lai của `WildAnimal`**!',
              'Class Adapter (`class TigerAdapter : public Pet, private Tiger`) chỉ chuyển đổi được duy nhất lớp `Tiger` (phải viết thêm `WolfAdapter` riêng cho `Wolf`) và dễ vướng rắc rối đa kế thừa.',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề nói *"một hệ thống/nhà hàng/cơ sở dữ liệu chỉ tồn tại duy nhất MỘT thực thể dùng chung"*.',
            method: 'Áp dụng **Singleton**: private constructor + xóa copy ctor & copy assign (`= delete`) + `static T& getInstance()`.',
            note: 'Nhớ ký hiệu static trên UML (`+getInstance()$` trong Mermaid hoặc gạch chân khi vẽ tay).',
          },
          {
            signal: 'Đề mô tả cấu trúc cây: *"Chi tiết phức chứa các chi tiết đơn hoặc chi tiết phức khác"* / *"Hũ chứa tài khoản và hũ con"* / *"Thư mục chứa tập tin và thư mục con"*.',
            method: 'Áp dụng **Composite**: tách `Component` trừu tượng → `Leaf` & `Composite` (kế thừa + chứa `vector<unique_ptr<Component>>`).',
            note: 'Đây là mẫu xuất hiện nhiều bậc nhất trong đề thi CSC10003 (`OOP-10` BT 10.1, 10.2, Exercise 8.1, CQ2022 Câu 3c)!',
          },
          {
            signal: 'Đề cho sẵn 1–2 lớp cũ (`Line::drawLine()`, `WildAnimal`, `LegacyCloudDrive`) và cấm sửa mã nguồn cũ.',
            method: 'Áp dụng **Object Adapter**: tạo lớp bọc kế thừa giao diện đích (`Target`) và giữ con trỏ/tham chiếu tới đối tượng cũ (`Adaptee`), chuyển tiếp lời gọi hàm bên trong.',
            note: 'Trúng `OOP-10` Vấn đề 3 & `OOP-09` BT 9.5.',
          },
          {
            signal: 'Đề cần khởi tạo nhiều loại đối tượng theo mã/cấu hình mà không muốn rải `new Concrete` trong lớp quản lý.',
            method: 'Áp dụng **Factory Method** (Creator trừu tượng + ConcreteCreator, hoặc Simple Factory nếu đề yêu cầu code gọn trong 1 hàm).',
            note: 'Kết hợp rất mượt với Abstract Base Class & Polymorphism.',
          },
          {
            signal: 'Đề yêu cầu *"sao chép sâu một nhánh cây thư mục / danh sách đối tượng đa hình thông qua `Base*`"* mà không biết trước lớp con.',
            method: 'Áp dụng **Prototype**: khai báo `virtual std::unique_ptr<Base> clone() const = 0;` và cài đặt Deep Copy ở cả Leaf lẫn Composite.',
            note: 'Đặc biệt chú ý: trong `Composite::clone()`, phải lặp gọi `child->clone()` cho từng con để đạt Deep Copy thực sự!',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c6-t1-ex1',
          title: 'Composite + Prototype: Cỗ máy gồm Chi tiết đơn & Chi tiết phức (OOP-10, Bài tập 10.1)',
          difficulty: 'hard',
          problem:
            'Bám sát **Bài tập 10.1 (`OOP-10` Slide 16)**: Một cỗ máy cấu tạo từ các chi tiết máy (có mã số `maSo`): **Chi tiết đơn** có trọng lượng và giá thành cố định; **Chi tiết phức** cấu tạo từ các chi tiết con (đơn hoặc phức), có **trọng lượng = tổng trọng lượng các con + 10% phụ kiện kết nối**, và **giá thành = tổng giá thành các con + 20% công lắp ráp**. Ngoài ra, hãy hỗ trợ sao chép sâu một cụm chi tiết bất kỳ bằng **Prototype (`clone()`)**.\nHãy vẽ Mermaid `classDiagram` và cài đặt C++17 kiểm chứng trọng lượng, giá thành và phép `clone()`.',
          thinkingSteps: [
            'Nhận diện ngay mẫu **Composite**: lớp trừu tượng `ChiTietMay` (`maSo`, thuần ảo `tinhTrongLuong()`, `tinhGiaThanh()`, `clone()`), nút lá `ChiTietDon`, nút phức `ChiTietPhuc` vừa kế thừa `ChiTietMay` vừa chứa `std::vector<std::unique_ptr<ChiTietMay>>`.',
            'Áp dụng công thức của `ChiTietPhuc`: `trongLuong = sumWeight * 1.10` (+10% phụ kiện) và `giaThanh = sumCost * 1.20` (+20% công lắp ráp).',
            'Để cài **Prototype `clone()`** cho `ChiTietPhuc` (Deep Copy toàn cây con!), không thể dùng default copy constructor (vì `std::unique_ptr` không copy được) — ta phải tạo một `ChiTietPhuc` mới và duyệt gọi `child->clone()` cho từng con!',
            String.raw`Tính tay kiểm chứng: ` + '`CT01` (10 kg, 100k), `CT02` (20 kg, 200k) trong cụm `P1` → `P1`: trọng lượng ' + String.raw`$= (10+20)\times 1.1 = 33$` + ' kg, giá ' + String.raw`$= (100+200)\times 1.2 = 360$` + 'k. Lắp `P1` + `CT03` (17 kg, 140k) vào `MayChinh` → trọng lượng ' + String.raw`$= (33+17)\times 1.1 = 55$` + ' kg, giá ' + String.raw`$= (360+140)\times 1.2 = 600$` + 'k.',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML — Composite + Prototype cho ChiTietMay',
              mermaid: `classDiagram
    class ChiTietMay {
        <<abstract>>
        #string maSo
        +ChiTietMay(string ma)
        +tinhTrongLuong()* double
        +tinhGiaThanh()* double
        +clone()* unique_ptr~ChiTietMay~
    }
    class ChiTietDon {
        -double trongLuong
        -double giaThanh
        +tinhTrongLuong() double
        +tinhGiaThanh() double
        +clone() unique_ptr~ChiTietMay~
    }
    class ChiTietPhuc {
        -vector~unique_ptr~ChiTietMay~~ dsCon
        +themChiTiet(unique_ptr~ChiTietMay~ ct) void
        +tinhTrongLuong() double
        +tinhGiaThanh() double
        +clone() unique_ptr~ChiTietMay~
    }
    ChiTietMay <|-- ChiTietDon
    ChiTietMay <|-- ChiTietPhuc
    ChiTietPhuc *-- "0..*" ChiTietMay : dsCon`,
            },
            {
              type: 'code',
              title: 'Cài đặt C++17 hoàn chỉnh cho Bài tập 10.1 (Composite + Prototype Deep Clone)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>

class ChiTietMay {
protected:
    std::string maSo;
public:
    explicit ChiTietMay(std::string ma) : maSo(std::move(ma)) {}
    virtual ~ChiTietMay() = default;
    virtual double tinhTrongLuong() const = 0;
    virtual double tinhGiaThanh() const = 0;
    virtual std::unique_ptr<ChiTietMay> clone() const = 0;
    const std::string& getMaSo() const { return maSo; }
};

class ChiTietDon : public ChiTietMay {
    double trongLuong;
    double giaThanh;
public:
    ChiTietDon(std::string ma, double w, double price)
        : ChiTietMay(std::move(ma)), trongLuong(w), giaThanh(price) {}

    double tinhTrongLuong() const override { return trongLuong; }
    double tinhGiaThanh() const override { return giaThanh; }
    std::unique_ptr<ChiTietMay> clone() const override {
        return std::make_unique<ChiTietDon>(*this);
    }
};

class ChiTietPhuc : public ChiTietMay {
    std::vector<std::unique_ptr<ChiTietMay>> dsCon;
public:
    explicit ChiTietPhuc(std::string ma) : ChiTietMay(std::move(ma)) {}

    void themChiTiet(std::unique_ptr<ChiTietMay> ct) {
        dsCon.push_back(std::move(ct));
    }

    double tinhTrongLuong() const override {
        double sum = 0.0;
        for (const auto& c : dsCon) sum += c->tinhTrongLuong();
        return sum * 1.10; // +10% phu kien ket noi
    }

    double tinhGiaThanh() const override {
        double sum = 0.0;
        for (const auto& c : dsCon) sum += c->tinhGiaThanh();
        return sum * 1.20; // +20% cong lap rap
    }

    // Prototype Deep Copy: de quy clone() tung chi tiet con
    std::unique_ptr<ChiTietMay> clone() const override {
        auto copy = std::make_unique<ChiTietPhuc>(maSo + "_copy");
        for (const auto& c : dsCon) {
            copy->themChiTiet(c->clone());
        }
        return copy;
    }
};

int main() {
    auto cumP1 = std::make_unique<ChiTietPhuc>("P1");
    cumP1->themChiTiet(std::make_unique<ChiTietDon>("CT01", 10.0, 100.0));
    cumP1->themChiTiet(std::make_unique<ChiTietDon>("CT02", 20.0, 200.0));

    auto mayChinh = std::make_unique<ChiTietPhuc>("MAY01");
    mayChinh->themChiTiet(std::move(cumP1));
    mayChinh->themChiTiet(std::make_unique<ChiTietDon>("CT03", 17.0, 140.0));

    auto banSao = mayChinh->clone();
    std::cout << mayChinh->getMaSo() << ": Weight=" << mayChinh->tinhTrongLuong()
              << " kg, Cost=" << mayChinh->tinhGiaThanh() << "k\\n";
    std::cout << banSao->getMaSo() << ": Weight=" << banSao->tinhTrongLuong()
              << " kg, Cost=" << banSao->tinhGiaThanh() << "k\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `MAY01: Weight=55 kg, Cost=600k
MAY01_copy: Weight=55 kg, Cost=600k`,
            },
          ],
          pitfalls: [
            'Quên nhân hệ số cộng thêm (`* 1.10` trọng lượng, `* 1.20` giá thành) cho từng cấp `ChiTietPhuc` lồng nhau.',
            'Viết `return std::make_unique<ChiTietPhuc>(*this);` trong `ChiTietPhuc::clone()` — sẽ lỗi biên dịch với `unique_ptr` (hoặc gây Shallow Copy + Double Free nếu dùng `vector<ChiTietMay*>`!).',
          ],
        },
        {
          id: 'csc10003-c6-t1-ex2',
          title: 'Object Adapter (OOP-09, Bài tập 9.5): Tích hợp Line & Rectangle cũ không sửa mã nguồn',
          difficulty: 'medium',
          problem:
            'Bám sát **Bài tập 9.5 (`OOP-09` Slide 24)**: Cho sẵn hai lớp `LegacyLine` (có hàm `drawLine()`) và `LegacyRect` (có hàm `drawRect()`) không kế thừa nhau. Hãy thiết kế và cài đặt hàm vẽ toàn bộ danh sách hình sao cho: (1) **KHÔNG chỉnh sửa** `LegacyLine` và `LegacyRect`; (2) Khi thêm hình mới vào sau này, hàm vẽ `renderAll()` **không thay đổi**.',
          thinkingSteps: [
            'Đề cấm sửa 2 lớp cũ nhưng bắt phải gọi thống nhất từ một danh sách → tạo Pure Interface đích `IDrawable` có `virtual void draw() const = 0;`.',
            'Tạo 2 lớp **Object Adapter**: `LineAdapter : public IDrawable` bọc `LegacyLine` (gọi `line.drawLine()` trong `draw()`), và `RectAdapter : public IDrawable` bọc `LegacyRect` (gọi `rect.drawRect()` trong `draw()`).',
            'Hàm `renderAll(const std::vector<std::unique_ptr<IDrawable>>& shapes)` chỉ gọi `s->draw()`. Sau này thêm `Circle` mới chỉ cần cài `IDrawable` (hoặc `CircleAdapter`), `renderAll()` giữ nguyên 100% (OCP)!',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML — Object Adapter cho LegacyLine & LegacyRect',
              mermaid: `classDiagram
    class IDrawable {
        <<interface>>
        +draw()* void
    }
    class LegacyLine {
        +drawLine() void
    }
    class LegacyRect {
        +drawRect() void
    }
    class LineAdapter {
        -LegacyLine line
        +draw() void
    }
    class RectAdapter {
        -LegacyRect rect
        +draw() void
    }
    IDrawable <|.. LineAdapter
    IDrawable <|.. RectAdapter
    LineAdapter *-- LegacyLine
    RectAdapter *-- LegacyRect`,
            },
            {
              type: 'code',
              title: 'Cài đặt C++17 — LineAdapter & RectAdapter',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <vector>

struct Point { int x, y; };

// ===== Lop cu co san (KHONG CHINH SUA) =====
class LegacyLine {
    Point p1, p2;
public:
    LegacyLine(Point a, Point b) : p1(a), p2(b) {}
    void drawLine() const {
        std::cout << "Line(" << p1.x << "," << p1.y << ")->(" << p2.x << "," << p2.y << ")\\n";
    }
};

class LegacyRect {
    Point topLeft, bottomRight;
public:
    LegacyRect(Point tl, Point br) : topLeft(tl), bottomRight(br) {}
    void drawRect() const {
        std::cout << "Rect[" << topLeft.x << "," << topLeft.y
                  << " to " << bottomRight.x << "," << bottomRight.y << "]\\n";
    }
};

// ===== Giao dien dich & Cac lop Object Adapter =====
class IDrawable {
public:
    virtual ~IDrawable() = default;
    virtual void draw() const = 0;
};

class LineAdapter : public IDrawable {
    LegacyLine line;
public:
    explicit LineAdapter(LegacyLine l) : line(l) {}
    void draw() const override { line.drawLine(); }
};

class RectAdapter : public IDrawable {
    LegacyRect rect;
public:
    explicit RectAdapter(LegacyRect r) : rect(r) {}
    void draw() const override { rect.drawRect(); }
};

// Ham ve tong quat: KHONG DOI khi them hinh moi
void renderAll(const std::vector<std::unique_ptr<IDrawable>>& shapes) {
    for (const auto& s : shapes) s->draw();
}

int main() {
    std::vector<std::unique_ptr<IDrawable>> canvas;
    canvas.push_back(std::make_unique<LineAdapter>(LegacyLine({0, 0}, {10, 5})));
    canvas.push_back(std::make_unique<RectAdapter>(LegacyRect({1, 2}, {8, 6})));
    renderAll(canvas);
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Line(0,0)->(10,5)
Rect[1,2 to 8,6]`,
            },
          ],
          pitfalls: [
            'Lỡ tay thêm `: public IDrawable` trực tiếp vào `LegacyLine` — vi phạm điều kiện đề bài *"không chỉnh sửa lớp Line và Rectangle"*!',
            'Quên `const` ở `drawLine() const` / `draw() const` gây lệch chữ ký nếu gọi từ tham chiếu hằng.',
          ],
        },
        {
          id: 'csc10003-c6-t1-ex3',
          title: 'Phối hợp 3 mẫu Creational: Singleton + Prototype Registry + Factory Method',
          difficulty: 'medium',
          problem:
            'Xây dựng kho đăng ký mẫu đối tượng duy nhất `ShapeRegistry` (**Singleton**) lưu các hình mẫu theo khóa chuỗi (`"unit_circle"`, `"banner_rect"`) và cấp phát bản sao mới theo khóa bằng `create(key)` (**Factory** + **Prototype `clone()`**), ném `std::out_of_range` nếu khóa không tồn tại.',
          thinkingSteps: [
            'Áp dụng **Singleton** cho `ShapeRegistry` (private ctor, xóa copy/assign, `static ShapeRegistry& getInstance()`).',
            'Lưu bảng mẫu trong `std::unordered_map<std::string, std::unique_ptr<IShape>> prototypes;`.',
            'Khi client gọi `create("unit_circle")`, Registry tìm mẫu tương ứng rồi gọi `it->second->clone()` — tách hoàn toàn client khỏi `new Circle` / `new Rect` và không cần `switch/case`!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 — Singleton Prototype Registry',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <unordered_map>

class IShape {
public:
    virtual ~IShape() = default;
    virtual std::unique_ptr<IShape> clone() const = 0;
    virtual std::string info() const = 0;
};

class CircleProto : public IShape {
    double r;
public:
    explicit CircleProto(double radius) : r(radius) {}
    std::unique_ptr<IShape> clone() const override {
        return std::make_unique<CircleProto>(*this);
    }
    std::string info() const override { return "Circle(r=" + std::to_string(static_cast<int>(r)) + ")"; }
};

class RectProto : public IShape {
    int w, h;
public:
    RectProto(int width, int height) : w(width), h(height) {}
    std::unique_ptr<IShape> clone() const override {
        return std::make_unique<RectProto>(*this);
    }
    std::string info() const override {
        return "Rect(" + std::to_string(w) + "x" + std::to_string(h) + ")";
    }
};

class ShapeRegistry {
    std::unordered_map<std::string, std::unique_ptr<IShape>> prototypes;
    ShapeRegistry() = default;
public:
    ShapeRegistry(const ShapeRegistry&) = delete;
    ShapeRegistry& operator=(const ShapeRegistry&) = delete;

    static ShapeRegistry& getInstance() {
        static ShapeRegistry instance;
        return instance;
    }

    void registerPrototype(const std::string& key, std::unique_ptr<IShape> proto) {
        prototypes[key] = std::move(proto);
    }

    std::unique_ptr<IShape> create(const std::string& key) const {
        auto it = prototypes.find(key);
        if (it == prototypes.end()) {
            throw std::out_of_range("Unknown prototype key: " + key);
        }
        return it->second->clone();
    }
};

int main() {
    auto& reg = ShapeRegistry::getInstance();
    reg.registerPrototype("unit_circle", std::make_unique<CircleProto>(1.0));
    reg.registerPrototype("banner_rect", std::make_unique<RectProto>(100, 20));

    auto s1 = reg.create("unit_circle");
    auto s2 = reg.create("banner_rect");
    std::cout << s1->info() << " | " << s2->info() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Circle(r=1) | Rect(100x20)`,
            },
          ],
          pitfalls: [
            'Trả về con trỏ tới chính bản mẫu lưu trong map thay vì gọi `->clone()`: khi client sửa đối tượng trả về sẽ làm hỏng bản mẫu dùng chung của toàn hệ thống!',
          ],
        },
      ],
      quickChecklist: [
        'Vẽ được UML và viết sạch C++17 (không cần tài liệu) cho cả 5 mẫu: **Singleton, Composite, Adapter, Factory Method, Prototype**.',
        'Nhớ đủ 3 khóa của **Singleton** trong C++17: `private` ctor, `= delete` copy/assign, `static T& getInstance()`.',
        'Nhớ đủ 2 đường nối của **Composite** (`--|> Component` VÀ `*--`/`o-- 0..* Component`) và cách `clone()` đệ quy Deep Copy.',
        'Phân biệt được **Object Adapter** (ưu tiên dùng, bọc `Adaptee`) với **Class Adapter** (đa kế thừa).',
        'Phân biệt được **Simple Factory** vs **GoF Factory Method** và nêu đúng ưu–nhược điểm của từng mẫu khi trả lời Câu 1/Câu 2.',
      ],
      flashcards: [
        {
          id: 'csc10003-c6-t1-fc1',
          question: '3 thành phần bắt buộc khi cài Singleton chuẩn C++17 (Meyers\' Singleton) là gì?',
          answer:
            '(1) Constructor đặt ở `private`; (2) Xóa Copy Constructor và `operator=` bằng `= delete`; (3) Phương thức tĩnh `static T& getInstance() { static T instance; return instance; }` (thread-safe từ C++11).',
          tag: 'Singleton',
        },
        {
          id: 'csc10003-c6-t1-fc2',
          question: 'Dấu hiệu nhận diện chắc chắn 100% bài toán cần mẫu Composite là gì?',
          answer:
            'Mô hình dữ liệu có cấu trúc **cây lồng nhau đệ quy** (*part–whole*): một nút phức vừa đóng vai trò như phần tử đơn vừa chứa danh sách nhiều phần tử đơn hoặc phức con khác (VD `Folder/File`, `MachDien`, `ChiTietMay`, `Hũ tài chính`).',
          tag: 'Composite',
        },
        {
          id: 'csc10003-c6-t1-fc3',
          question: 'Tại sao Object Adapter thường được ưu tiên hơn Class Adapter trong C++?',
          answer:
            'Object Adapter dùng **Composition** (bọc con trỏ `Adaptee*` và kế thừa `Target`), nên một lớp Adapter duy nhất thích ứng được cho **cả `Adaptee` lẫn mọi lớp con của nó** (`Tiger`, `Wolf`), đồng thời tránh phức tạp của đa kế thừa.',
          tag: 'Adapter',
        },
        {
          id: 'csc10003-c6-t1-fc4',
          question: 'Khác biệt giữa Simple Factory và GoF Factory Method đối với nguyên lý OCP là gì?',
          answer:
            'Simple Factory dùng `switch/if` tập trung trong 1 hàm tĩnh → khi thêm sản phẩm mới vẫn phải sửa `switch` (chưa hoàn toàn OCP). GoF Factory Method định nghĩa `createProduct()` thuần ảo ở `Creator` → thêm sản phẩm mới chỉ cần tạo thêm `ConcreteCreator` mới (thỏa OCP 100%).',
          tag: 'Factory Method',
        },
        {
          id: 'csc10003-c6-t1-fc5',
          question: 'Mẫu Prototype giải quyết bài toán gì trong C++ mà Copy Constructor bình thường không làm được?',
          answer:
            'Copy Constructor trong C++ không thể khai báo `virtual`, nên nếu chỉ có `Base* p` thì không biết tạo bản sao `Derived` ra sao (gọi copy `Base` sẽ bị Object Slicing). Prototype dùng hàm ảo `virtual unique_ptr<Base> clone() const = 0;` để ủy quyền việc nhân bản đúng kiểu động cho chính lớp con.',
          tag: 'Prototype',
        },
        {
          id: 'csc10003-c6-t1-fc6',
          question: 'Nhược điểm lớn nhất của Singleton đối với nguyên lý SOLID là gì?',
          answer:
            'Vi phạm nguyên lý **Single Responsibility Principle (SRP)** vì lớp phải gánh cùng lúc 2 trách nhiệm: logic nghiệp vụ riêng và quản lý số lượng/vòng đời thể hiện duy nhất; đồng thời tạo phụ thuộc toàn cục khó kiểm thử đơn vị.',
          tag: 'Singleton / SOLID',
        },
      ],
    },

    // =========================================================================
    // TOPIC 2: Strategy, Decorator & Chiến thuật Mở rộng Thiết kế (SOLID / OCP)
    // =========================================================================
    {
      id: 'CSC10003-c6-t2',
      title: 'Mẫu Strategy, Decorator & Chiến thuật Mở rộng Thiết kế (SOLID / OCP)',
      summary:
        'Làm chủ vũ khí ăn trọn điểm mở rộng Câu 1 & Câu 3.2: bóc tách thuật toán hay thay đổi (giảm giá, tính lương/tài trợ, định dạng tiền tệ, xuất bảng) thành Interface IStrategy + Dependency Injection; cộng dồn tính năng bằng Decorator; và Bảng tra cứu vàng "Yêu cầu mở rộng X → Chọn Design Pattern Y".',
      keywords: [
        'strategy',
        'decorator',
        'solid',
        'ocp',
        'open closed principle',
        'srp',
        'dip',
        'dependency injection',
        'composition over inheritance',
        'mở rộng thiết kế',
        'formatter',
        'pricing policy',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'tip',
          title: 'Vũ khí quyết định điểm 9–10 cho Câu 1 (4đ) và Câu 3.2 đề thi thật',
          content:
            'Mọi đề thi CK CSC10003 hiện đại đều có phần yêu cầu **mở rộng nghiệp vụ mà không sửa mã nguồn cũ**: đổi chính sách giảm giá/tính lương, hỗ trợ nhiều đơn vị tiền tệ (`VND` / `USD`) & dấu phân cách hàng nghìn (`.` / `,`), xuất danh sách dạng dòng lẫn dạng bảng (`CQ2021` Câu 3.2a–c), hoặc cộng dồn gói tài trợ tiền pháp định + tiền mã hóa + văn phòng + thưởng `+20%` (`CQ2021` Câu 3.2d). Chìa khóa giải trọn tất cả chính là **SOLID (SRP, OCP, DIP)** + **Strategy** & **Decorator**!',
        },
        {
          type: 'bullets',
          title: '1. Nguyên lý Open/Closed (OCP) & "Ưu tiên Composition hơn Inheritance"',
          items: [
            '**Nguyên lý Mở/Đóng (OCP):** *Một thực thể phần mềm nên **mở để mở rộng** (Open for extension — thêm lớp mới), nhưng **đóng với việc sửa đổi** (Closed for modification — không đụng vào mã đã kiểm thử chạy ổn định).*',
            '**Tại sao kế thừa cứng thất bại khi quy tắc nghiệp vụ thay đổi?** Giả sử khách sạn có 3 hạng phòng (`RoomA/B/C`) và 3 chính sách giảm giá (`NoDiscount`, `LongStay10%`, `Vip20%`). Nếu kế thừa trực tiếp để tổ hợp, ta phải viết tới $3 \\times 3 = 9$ lớp con (`RoomA_LongStay`, `RoomA_Vip`...) — gọi là **Bùng nổ lớp con (Class Explosion)** — và không thể đổi chính sách lúc chạy!',
            '**Nguyên tắc vàng — Bóc tách phần thay đổi + Dependency Injection (DIP):** Rút phần thuật toán hay thay đổi ra thành một **Pure Interface** (`IDiscountStrategy`, `IMoneyFormatter`, `IPainter`), để lớp ngữ cảnh (`Context`) chỉ giữ con trỏ/tham chiếu tới Interface đó (phụ thuộc trừu tượng thay vì lớp cụ thể) và nhận cài đặt cụ thể từ bên ngoài qua Constructor hoặc Setter (**Dependency Injection**).',
          ],
        },
        {
          type: 'bullets',
          title: '2. Mẫu STRATEGY (Nhóm Behavioral — Thay đổi thuật toán linh hoạt lúc chạy)',
          items: [
            '**Ý định:** Đóng gói một họ các thuật toán cùng mục tiêu (tính giảm giá, tính phí, định dạng tiền tệ, xuất báo cáo, kiểu bút vẽ `Painter`) vào các lớp độc lập cùng thực thi chung 1 giao diện **`IStrategy`**, cho phép hoán đổi thuật toán tùy ý ở runtime mà `Context` hoàn toàn không đổi.',
            '**3 thành phần:** (1) **`IStrategy`** (interface định nghĩa phép toán chung, VD `applyDiscount(double baseAmount, int days)`); (2) **`ConcreteStrategy`** (`NoDiscount`, `LongStayDiscount`, `HolidayDiscount`); (3) **`Context`** (`Booking` giữ `IStrategy*` / `std::shared_ptr<IStrategy>` và ủy quyền tính toán cho strategy).',
            '**Dấu hiệu nhận diện:** Đề có cụm *"thay đổi chính sách giảm giá / công thức tính lương / cách hiển thị dòng hoặc bảng / cách định dạng dấu `.` hay `,` và đơn vị tiền tệ `VND` hay `USD`"*.',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — Strategy + Dependency Injection (Khách sạn 5 sao, OOP-10 BT 10.4)',
          mermaid: `classDiagram
    class Booking {
        -double dailyRate
        -int days
        -IDiscountStrategy* discountPolicy
        -IMoneyFormatter* formatter
        +calculateTotal() double
        +formatTotal() string
    }
    class IDiscountStrategy {
        <<interface>>
        +calculate(double rate, int days)* double
    }
    class NoDiscount {
        +calculate(double rate, int days) double
    }
    class LongStayDiscount {
        -int thresholdDay
        -double discountRate
        +calculate(double rate, int days) double
    }
    class IMoneyFormatter {
        <<interface>>
        +format(double amount)* string
    }
    class UsdFormatter {
        +format(double amount) string
    }
    class VndFormatter {
        +format(double amount) string
    }
    Booking o-- IDiscountStrategy : injected
    Booking o-- IMoneyFormatter : injected
    IDiscountStrategy <|.. NoDiscount
    IDiscountStrategy <|.. LongStayDiscount
    IMoneyFormatter <|.. UsdFormatter
    IMoneyFormatter <|.. VndFormatter`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Strategy & Dependency Injection cho Booking Khách sạn',
          language: 'cpp',
          code: `#include <cmath>
#include <iostream>
#include <memory>
#include <string>

class IDiscountStrategy {
public:
    virtual ~IDiscountStrategy() = default;
    virtual double calculate(double dailyRate, int days) const = 0;
};

class NoDiscount : public IDiscountStrategy {
public:
    double calculate(double dailyRate, int days) const override {
        return dailyRate * days;
    }
};

// Giam 10% tu ngay thu 10 tro di (OOP-10 Bai 10.4)
class LongStayDiscount : public IDiscountStrategy {
public:
    double calculate(double dailyRate, int days) const override {
        if (days < 10) return dailyRate * days;
        int fullDays = 9;
        int discountedDays = days - 9;
        return dailyRate * fullDays + dailyRate * discountedDays * 0.9;
    }
};

class IMoneyFormatter {
public:
    virtual ~IMoneyFormatter() = default;
    virtual std::string format(double amount) const = 0;
};

class UsdFormatter : public IMoneyFormatter {
public:
    std::string format(double amount) const override {
        return "USD " + std::to_string(static_cast<long long>(std::llround(amount)));
    }
};

class Booking {
    double dailyRate;
    int days;
    const IDiscountStrategy* discountPolicy;
    const IMoneyFormatter* formatter;
public:
    Booking(double rate, int d, const IDiscountStrategy* policy, const IMoneyFormatter* fmt)
        : dailyRate(rate), days(d), discountPolicy(policy), formatter(fmt) {}

    // Doi chinh sach linh hoat o runtime khong sua lop Booking!
    void setDiscountPolicy(const IDiscountStrategy* policy) { discountPolicy = policy; }

    double calculateTotal() const { return discountPolicy->calculate(dailyRate, days); }
    std::string formatTotal() const { return formatter->format(calculateTotal()); }
};

int main() {
    NoDiscount noDisc;
    LongStayDiscount longStay;
    UsdFormatter usd;

    Booking b(300.0, 12, &noDisc, &usd);
    std::cout << "NoDiscount (12 days): " << b.formatTotal() << "\\n";

    b.setDiscountPolicy(&longStay); // 9*300 + 3*270 = 2700 + 810 = 3510
    std::cout << "LongStayDiscount (12 days): " << b.formatTotal() << "\\n";
    return 0;
}`,
        },
        {
          type: 'bullets',
          title: '3. Mẫu DECORATOR (Nhóm Structural — Cộng dồn trách nhiệm / gói dịch vụ theo nhiều lớp bọc)',
          items: [
            '**Ý định:** Gắn thêm hành vi, phụ phí, ưu đãi hoặc bộ lọc một cách **động và có thể xếp chồng nhiều lớp** lên một đối tượng tại runtime, bằng cách bọc nó trong các lớp **Decorator có cùng giao diện** với đối tượng gốc.',
            '**Cấu trúc:** `ServiceDecorator` vừa **kế thừa `ICostComponent` (`--|>` / `..|>`)** vừa **chứa đúng 1 đối tượng `ICostComponent` bị bọc (`*-- 1`)**. Mỗi lớp con Decorator cộng thêm phần chi phí/mô tả của riêng nó lên kết quả gọi `wrapped->getCost()`.',
            '**Dấu hiệu nhận diện:** Đề cho nhiều tùy chọn **có thể kết hợp cộng dồn tùy ý** (VD phòng khách sạn + buffet sáng + spa + trả phòng trễ; hoặc gói tài trợ vừa có tiền pháp định + tiền mã hóa + văn phòng + thưởng `+20%` theo tháng).',
          ],
        },
        {
          type: 'diagram',
          title: 'UML Class Diagram — Decorator Pattern (Cộng dồn Dịch vụ Khách sạn)',
          mermaid: `classDiagram
    class ICostComponent {
        <<interface>>
        +getCost()* double
        +getDesc()* string
    }
    class BaseRoomCost {
        -string roomType
        -double price
        +getCost() double
        +getDesc() string
    }
    class ServiceDecorator {
        <<abstract>>
        #unique_ptr~ICostComponent~ wrapped
        +ServiceDecorator(unique_ptr~ICostComponent~ inner)
    }
    class BreakfastDecorator {
        +getCost() double
        +getDesc() string
    }
    class SpaDecorator {
        +getCost() double
        +getDesc() string
    }
    ICostComponent <|.. BaseRoomCost
    ICostComponent <|.. ServiceDecorator
    ServiceDecorator *-- "1" ICostComponent : wraps
    ServiceDecorator <|-- BreakfastDecorator
    ServiceDecorator <|-- SpaDecorator`,
        },
        {
          type: 'code',
          title: 'Cài đặt chuẩn C++17 — Decorator Pattern cộng dồn dịch vụ phòng khách sạn',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <string>

class ICostComponent {
public:
    virtual ~ICostComponent() = default;
    virtual double getCost() const = 0;
    virtual std::string getDesc() const = 0;
};

class BaseRoomCost : public ICostComponent {
    std::string roomType;
    double price;
public:
    BaseRoomCost(std::string type, double p) : roomType(std::move(type)), price(p) {}
    double getCost() const override { return price; }
    std::string getDesc() const override { return roomType; }
};

class ServiceDecorator : public ICostComponent {
protected:
    std::unique_ptr<ICostComponent> wrapped;
public:
    explicit ServiceDecorator(std::unique_ptr<ICostComponent> inner)
        : wrapped(std::move(inner)) {}
};

class BreakfastDecorator : public ServiceDecorator {
public:
    using ServiceDecorator::ServiceDecorator;
    double getCost() const override { return wrapped->getCost() + 25.0; }
    std::string getDesc() const override { return wrapped->getDesc() + " + Breakfast"; }
};

class SpaDecorator : public ServiceDecorator {
public:
    using ServiceDecorator::ServiceDecorator;
    double getCost() const override { return wrapped->getCost() + 60.0; }
    std::string getDesc() const override { return wrapped->getDesc() + " + Spa"; }
};

int main() {
    std::unique_ptr<ICostComponent> pkg = std::make_unique<BaseRoomCost>("RoomA", 300.0);
    pkg = std::make_unique<BreakfastDecorator>(std::move(pkg));
    pkg = std::make_unique<SpaDecorator>(std::move(pkg));

    std::cout << pkg->getDesc() << " => USD " << pkg->getCost() << "\\n";
    return 0;
}`,
        },
        {
          type: 'table',
          title: '4. Phân biệt nhanh Strategy vs Decorator vs Composite (Tránh nhầm lẫn trong phòng thi!)',
          headers: ['Tiêu chí', 'Strategy', 'Decorator', 'Composite'],
          rows: [
            ['Ẩn dụ trực quan', '**Thay ruột** (chọn 1 thuật toán tại 1 thời điểm)', '**Mặc nhiều lớp áo** (bọc chồng tính năng lên nhau)', '**Cây thư mục** (nhóm nhiều phần tử thành 1 tổng thể)'],
            ['Quan hệ với Interface gốc', '`Context` **chứa** `IStrategy` (không kế thừa `IStrategy`)', '`Decorator` **vừa kế thừa vừa chứa 1** `IComponent`', '`Composite` **vừa kế thừa vừa chứa `0..*`** `IComponent`'],
            ['Mục đích chính', 'Hoán đổi thuật toán tính giá, giảm giá, định dạng, xuất báo cáo', 'Cộng dồn tùy chọn/phụ phí/gói tài trợ linh hoạt không bùng nổ lớp', 'Biểu diễn cấu trúc phân cấp đệ quy dạng cây'],
          ],
        },
        {
          type: 'table',
          title: '5. BẢNG TRA CỨU VÀNG — "Đề yêu cầu mở rộng X → Chọn Design Pattern & SOLID Y"',
          headers: ['Yêu cầu mở rộng trong đề thi (Câu 1 / Câu 3.2)', 'Design Pattern & Nguyên lý SOLID chọn ngay', 'Cách giải thích ghi trọn điểm'],
          rows: [
            ['Thêm loại sản phẩm / nhân viên / tài khoản / phòng mới mà không sửa lớp quản lý', '**Polymorphism + Abstract Class + OCP**', 'Tạo lớp con mới kế thừa lớp cơ sở và override hàm thuần ảo; lớp quản lý duyệt qua `Base*` không đổi.'],
            ['Gom nhóm đối tượng dạng cây lồng nhau (Hũ tài chính, Thư mục, Combo, Mạch điện)', '**Composite Pattern + OCP**', 'Tạo giao diện `Component` chung cho cả `Leaf` và `Composite`; `Composite` chứa danh sách `Component` để đệ quy.'],
            ['Đổi dấu phân cách nghìn (`.` vs `,`), đơn vị tiền tệ (`VND` vs `USD`), cách in dòng vs bảng', '**Strategy Pattern + SRP + DIP**', 'Tách `IMoneyFormatter` và `IReportRenderer` thành interface độc lập rồi tiêm (inject) vào lớp nghiệp vụ/hiển thị.'],
            ['Đổi công thức giảm giá, tính lương, tính thuế hoặc thưởng theo mùa/số ngày', '**Strategy Pattern + OCP**', 'Bóc thuật toán thành `IPricingStrategy` / `IDiscountStrategy`; thêm chính sách mới chỉ cần tạo lớp cài đặt mới.'],
            ['Cộng dồn nhiều gói tài trợ / dịch vụ phụ trợ / bộ lọc tùy chọn theo nhiều tổ hợp', '**Decorator Pattern + OCP**', 'Bọc lần lượt các lớp Decorator cùng giao diện để cộng dồn chi phí/mô tả động, tránh bùng nổ $M \\times N$ lớp con.'],
            ['Tích hợp lớp cũ / thư viện bên ngoài có tên hàm khác mà CẤM sửa mã cũ', '**Object Adapter + SRP + OCP**', 'Tạo lớp Adapter kế thừa giao diện đích và bọc con trỏ tới lớp cũ để chuyển đổi lời gọi hàm.'],
            ['Đảm bảo toàn hệ thống chỉ có đúng 1 đối tượng cấu hình / quản lý / bộ sinh mã', '**Singleton Pattern**', 'Khóa constructor ở `private`, `= delete` copy/assign và truy cập thống nhất qua `static getInstance()`.'],
            ['Tách logic khởi tạo `new` nhiều loại đối tượng theo mã/cấu hình khỏi lớp sử dụng', '**Factory Method Pattern + DIP**', 'Ủy quyền việc khởi tạo cho `Creator::createProduct()` (hoặc Factory) để client không phụ thuộc lớp cụ thể.'],
            ['Sao chép sâu đối tượng đa hình qua `Base*` mà không biết kiểu cụ thể', '**Prototype Pattern (`clone()`)**', 'Khai báo `virtual unique_ptr<Base> clone() const = 0;` để mỗi lớp con tự nhân bản đúng kiểu động, tránh Object Slicing.'],
            ['Nhiều thực thể có các năng lực giao nhau (bơi, bay, thanh toán, xuất file)', '**Interface Segregation (ISP) + Pure Interface**', 'Tách thành các Pure Interface nhỏ đơn trách nhiệm thay vì 1 lớp cha "béo", đa kế thừa giao diện sạch không Diamond Problem.'],
          ],
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy tắc "Ngửi thấy chữ THAY ĐỔI → Rút ngay ra thành Interface!"',
            content:
              '[Gợi ý tư duy] Mỗi khi đọc đề Câu 1 hoặc Câu 3.2 thấy các cụm từ như *"ban đầu là 20 triệu, sau này có thể đổi"*, *"hỗ trợ thêm dấu phẩy và đơn vị USD"*, *"cung cấp thêm chế độ in bảng"*, *"áp dụng thêm giảm giá ngày lễ"*, phản xạ đầu tiên của bạn KHÔNG phải là thêm biến `if (mode == 1)` vào lớp cũ, mà là **rút đúng phần biến thiên đó ra thành 1 Pure Interface (`I...Strategy` / `I...Formatter` / `I...Renderer`)** rồi tiêm vào lớp gốc!',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Phân biệt 2 chữ "S–O–D" trong SOLID để lập luận cực sắc trong bài thi',
            content:
              '[Gợi ý tư duy] Trong bài giải thích thiết kế 100 phút, chỉ cần viết gọn 3 trụ cột mạnh nhất gắn tên lớp thật của bạn:\n• **SRP (Single Responsibility):** Lớp `Project` chỉ quản lý dữ liệu dự án, KHÔNG tự lo định dạng dấu chấm tiền tệ hay vẽ khung bảng.\n• **OCP (Open/Closed):** Thêm `EuroFormatter` hay `SeasonalDiscount` chỉ tạo lớp mới, KHÔNG sửa một dòng nào trong `Project` hay `Booking`.\n• **DIP (Dependency Inversion):** Lớp cấp cao `Booking` phụ thuộc vào trừu tượng `IDiscountStrategy`, không phụ thuộc lớp cụ thể `LongStayDiscount`.',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Công thức 3 bước viết phần "Giải thích Khả năng Mở rộng" ăn trọn điểm Câu 1 & Câu 3.2',
            items: [
              '**Bước 1 — Chỉ rõ nút thắt của cách làm cứng:** Nếu gộp cứng logic vào lớp chính bằng `if/else` hoặc kế thừa trực tiếp, mỗi lần thêm quy tắc mới đều phải sửa lớp cũ (vi phạm SRP/OCP) hoặc sinh $M \\times N$ lớp tổ hợp.',
              '**Bước 2 — Gọi đúng tên Mẫu Thiết kế & Interface mới:** Nêu rõ tên mẫu (Strategy / Decorator / Composite / Adapter), tên Interface tách ra, và mối quan hệ tiêm/bọc trên sơ đồ UML.',
              '**Bước 3 — Chứng minh bằng kịch bản mở rộng cụ thể:** Viết 1 câu khẳng định: *"Khi tương lai hệ thống cần bổ sung [tính năng X mới], lập trình viên chỉ cần tạo thêm 1 lớp mới cài đặt `[Interface Y]` mà không chỉnh sửa bất kỳ lớp hiện có nào — thỏa mãn nguyên lý OCP."*',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đề yêu cầu nâng cấp cách định dạng số tiền (`.` vs `,`), đổi đơn vị tiền tệ (`VND` vs `USD`) hoặc thêm cách xuất bảng (`CQ2021` Câu 3.2a–c).',
            method: 'Tách riêng 2 trách nhiệm (SRP): `IMoneyFormatter` (chứa cấu hình dấu phân cách & ký hiệu tiền tệ, hoặc 2 lớp `VndFormatter`/`UsdFormatter`) và `IProjectRenderer` (`LineRenderer` vs `TableRenderer`) theo **Strategy Pattern**.',
            note: 'Tuyệt đối KHÔNG nhét hàm `printAsTable()` kèm `if (isUsd)` thẳng vào bên trong lớp `Project`!',
          },
          {
            signal: 'Đề cho nhiều hình thức hỗ trợ/dịch vụ cộng dồn trên cùng một đối tượng (`CQ2021` Câu 3.2d: tiền pháp định + crypto + văn phòng + thưởng `+20%` từ tháng 7).',
            method: 'Kết hợp **Decorator Pattern** (bọc cộng dồn từng hạng mục tài trợ) hoặc **Composite/List of `IFundingComponent`** + **Strategy** tính thưởng theo thời gian.',
            note: 'Cả hai hướng đều thỏa OCP; nêu rõ ưu điểm tránh bùng nổ lớp con khi kết hợp nhiều loại tài trợ.',
          },
          {
            signal: 'Đề có 2 chiều biến thiên độc lập nhau (VD `10_Bai tap thiet ke` BT 2: `Shape` có `Line/Circle/Rectangle` VÀ `Painter` có `Brush/BallPen`).',
            method: 'Tách `IPainter` thành Interface độc lập và cho `Shape` giữ tham chiếu/con trỏ `IPainter*` (**Strategy / Bridge Injection**), giảm từ $3 \\times 2 = 6$ lớp tổ hợp xuống chỉ còn $3 + 2 = 5$ lớp độc lập!',
            note: 'Minh họa xuất sắc cho nguyên tắc *"Ưu tiên Composition hơn Inheritance"*.',
          },
          {
            signal: 'Đề yêu cầu giữ nguyên hàm `main()` cũ trong Câu 3.1 rồi mới mở rộng ở Câu 3.2.',
            method: 'Giữ mặc định (default strategy) ở Constructor để tương thích ngược, đồng thời cho phép truyền strategy mới qua tham số mặc định hoặc setter!',
            note: 'Chi tiết nhỏ nhưng thể hiện tư duy kiến trúc cực kỳ chuyên nghiệp.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c6-t2-ex1',
          title: 'Chiến thuật Strategy + SRP (Kiểu CQ2021 Câu 3.2a–c): Tách Định dạng Tiền tệ & Xuất Dòng/Bảng',
          difficulty: 'hard',
          problem:
            'Một ứng dụng quản lý danh sách dự án tài trợ ban đầu chỉ in thô từng dòng (`120000000`). Nay cần nâng cấp để linh hoạt: (1) Định dạng số tiền có dấu phân cách hàng nghìn `.` (kèm `VND`) hoặc `,` (kèm `USD`); (2) Hỗ trợ xuất danh sách theo cả **dạng dòng** lẫn **dạng bảng** mà không sửa lớp `ProjectItem`. Hãy vẽ Mermaid `classDiagram` và cài đặt C++17 kiểm chứng.',
          thinkingSteps: [
            'Áp dụng **SRP + Strategy**: lớp `ProjectItem` chỉ giữ dữ liệu (`type`, `name`, `months`, `amount`), KHÔNG tự định dạng chuỗi tiền hay kẻ bảng.',
            'Tách Strategy 1 — `IMoneyFormatter`: có `format(long long amount) const = 0;`, cài lớp tổng quát `CurrencyFormatter(char sep, string symbol, bool prefix)` tạo ra `VND` (dấu `.`) và `USD` (dấu `,`) cực gọn!',
            'Tách Strategy 2 — `IReportRenderer`: nhận danh sách `ProjectItem` và `const IMoneyFormatter&`, có 2 cài đặt `LineRenderer` và `TableRenderer`.',
            'Khi sau này thêm định dạng `EUR` hoặc `JsonRenderer`, ta chỉ thêm lớp mới mà **0 dòng sửa** trong `ProjectItem` (đạt OCP 100%).',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Sơ đồ lớp UML — Tách IMoneyFormatter & IReportRenderer theo Strategy + DIP',
              mermaid: `classDiagram
    class ProjectItem {
        +string type
        +string name
        +long long amount
    }
    class IMoneyFormatter {
        <<interface>>
        +format(long long amount)* string
    }
    class CurrencyFormatter {
        -char separator
        -string symbol
        -bool symbolPrefix
        +format(long long amount) string
    }
    class IReportRenderer {
        <<interface>>
        +render(vector~ProjectItem~ items, IMoneyFormatter& fmt)* void
    }
    class LineRenderer {
        +render(vector~ProjectItem~ items, IMoneyFormatter& fmt) void
    }
    class TableRenderer {
        +render(vector~ProjectItem~ items, IMoneyFormatter& fmt) void
    }
    IMoneyFormatter <|.. CurrencyFormatter
    IReportRenderer <|.. LineRenderer
    IReportRenderer <|.. TableRenderer
    IReportRenderer ..> ProjectItem : reads
    IReportRenderer ..> IMoneyFormatter : uses`,
            },
            {
              type: 'code',
              title: 'Cài đặt C++17 hoàn chỉnh cho IMoneyFormatter & IReportRenderer',
              language: 'cpp',
              code: `#include <algorithm>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

struct ProjectItem {
    std::string type;
    std::string name;
    long long amount;
};

class IMoneyFormatter {
public:
    virtual ~IMoneyFormatter() = default;
    virtual std::string format(long long amount) const = 0;
};

class CurrencyFormatter : public IMoneyFormatter {
    char separator;
    std::string symbol;
    bool prefix;
public:
    CurrencyFormatter(char sep, std::string sym, bool isPrefix)
        : separator(sep), symbol(std::move(sym)), prefix(isPrefix) {}

    std::string format(long long amount) const override {
        std::string raw = std::to_string(amount);
        std::string grouped;
        int count = 0;
        for (int i = static_cast<int>(raw.size()) - 1; i >= 0; --i) {
            if (count > 0 && count % 3 == 0) grouped.push_back(separator);
            grouped.push_back(raw[i]);
            ++count;
        }
        std::reverse(grouped.begin(), grouped.end());
        return prefix ? (symbol + " " + grouped) : (grouped + " " + symbol);
    }
};

class IReportRenderer {
public:
    virtual ~IReportRenderer() = default;
    virtual void render(const std::vector<ProjectItem>& items, const IMoneyFormatter& fmt) const = 0;
};

class LineRenderer : public IReportRenderer {
public:
    void render(const std::vector<ProjectItem>& items, const IMoneyFormatter& fmt) const override {
        for (std::size_t i = 0; i < items.size(); ++i) {
            std::cout << (i + 1) << ". " << items[i].type << ": " << items[i].name
                      << " | Budget: " << fmt.format(items[i].amount) << "\\n";
        }
    }
};

class TableRenderer : public IReportRenderer {
public:
    void render(const std::vector<ProjectItem>& items, const IMoneyFormatter& fmt) const override {
        std::cout << std::left << std::setw(10) << "Type"
                  << "| " << std::setw(14) << "Name"
                  << "| Budget\\n";
        std::cout << "------------------------------------------\\n";
        for (const auto& item : items) {
            std::cout << std::left << std::setw(10) << item.type
                      << "| " << std::setw(14) << item.name
                      << "| " << fmt.format(item.amount) << "\\n";
        }
    }
};

int main() {
    std::vector<ProjectItem> list = {
        {"Idea", "SuperTech", 120000000},
        {"MVP", "FutureCar", 135000000}
    };

    CurrencyFormatter vndFmt('.', "VND", false);
    CurrencyFormatter usdFmt(',', "USD", true);
    LineRenderer lineView;
    TableRenderer tableView;

    std::cout << "=== LINE VIEW (VND) ===\\n";
    lineView.render(list, vndFmt);
    std::cout << "=== TABLE VIEW (USD) ===\\n";
    tableView.render(list, usdFmt);
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `=== LINE VIEW (VND) ===
1. Idea: SuperTech | Budget: 120.000.000 VND
2. MVP: FutureCar | Budget: 135.000.000 VND
=== TABLE VIEW (USD) ===
Type      | Name          | Budget
------------------------------------------
Idea      | SuperTech     | USD 120,000,000
MVP       | FutureCar     | USD 135,000,000`,
            },
          ],
          pitfalls: [
            'Gộp chung logic định dạng tiền tệ vào bên trong `TableRenderer` khiến mỗi khi thêm 1 loại tiền mới phải sửa cả `LineRenderer` lẫn `TableRenderer`!',
          ],
        },
        {
          id: 'csc10003-c6-t2-ex2',
          title: 'Decorator Pattern: Gói tài trợ cộng dồn (Tiền pháp định + Thưởng +20% + Crypto + Văn phòng)',
          difficulty: 'medium',
          problem:
            'Mô phỏng bài toán mở rộng chiến lược tài trợ cộng dồn (tương tự `CQ2021` Câu 3.2d): Một dự án khởi điểm nhận tài trợ **tiền pháp định** (`20 triệu/tháng`, từ tháng thứ 7 trở đi mỗi tháng thưởng thêm **`+20%`**), sau đó có thể gắn thêm tùy chọn **Tiền mã hóa (Crypto)** và **Hỗ trợ Văn phòng** (địa chỉ + tên phòng). Hãy dùng **Decorator Pattern** để kết hợp linh hoạt các hạng mục tài trợ và in bản tóm tắt đầy đủ.',
          thinkingSteps: [
            'Xây dựng giao diện chung `IFundingPackage` gồm `fiatTotal() const` (tổng tiền pháp định, đơn vị triệu VND) và `describe() const`.',
            '`BaseFiatFunding(months, basePerMonth)`: nếu `months <= 6` thì `months * basePerMonth`; nếu `months > 6` thì `6 * basePerMonth + (months - 6) * basePerMonth * 1.2`. Với 8 tháng, 20tr/tháng: $6 \\times 20 + 2 \\times 24 = 120 + 48 = 168$ triệu.',
            'Tạo lớp trừu tượng `FundingDecorator : public IFundingPackage` bọc 1 `std::unique_ptr<IFundingPackage>`, cùng 2 lớp con `CryptoBonusDecorator` và `OfficeSpaceDecorator`.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 — Decorator Pattern cho Gói tài trợ cộng dồn',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>

class IFundingPackage {
public:
    virtual ~IFundingPackage() = default;
    virtual double fiatMillionVnd() const = 0;
    virtual std::string describe() const = 0;
};

class BaseFiatFunding : public IFundingPackage {
    int months;
    double ratePerMonth;
public:
    BaseFiatFunding(int m, double rate) : months(m), ratePerMonth(rate) {}

    double fiatMillionVnd() const override {
        if (months <= 6) return months * ratePerMonth;
        return 6 * ratePerMonth + (months - 6) * ratePerMonth * 1.2; // +20% tu thang 7
    }

    std::string describe() const override {
        return "Fiat(" + std::to_string(static_cast<int>(fiatMillionVnd())) + "M VND)";
    }
};

class FundingDecorator : public IFundingPackage {
protected:
    std::unique_ptr<IFundingPackage> inner;
public:
    explicit FundingDecorator(std::unique_ptr<IFundingPackage> pkg) : inner(std::move(pkg)) {}
};

class CryptoBonusDecorator : public FundingDecorator {
    std::string tokenInfo;
public:
    CryptoBonusDecorator(std::unique_ptr<IFundingPackage> pkg, std::string info)
        : FundingDecorator(std::move(pkg)), tokenInfo(std::move(info)) {}

    double fiatMillionVnd() const override { return inner->fiatMillionVnd(); }
    std::string describe() const override {
        return inner->describe() + " + Crypto(" + tokenInfo + ")";
    }
};

class OfficeSpaceDecorator : public FundingDecorator {
    std::string address;
    std::string roomName;
public:
    OfficeSpaceDecorator(std::unique_ptr<IFundingPackage> pkg, std::string addr, std::string room)
        : FundingDecorator(std::move(pkg)), address(std::move(addr)), roomName(std::move(room)) {}

    double fiatMillionVnd() const override { return inner->fiatMillionVnd(); }
    std::string describe() const override {
        return inner->describe() + " + Office(" + address + ", " + roomName + ")";
    }
};

int main() {
    std::unique_ptr<IFundingPackage> grant = std::make_unique<BaseFiatFunding>(8, 20.0);
    grant = std::make_unique<CryptoBonusDecorator>(std::move(grant), "500 USDT");
    grant = std::make_unique<OfficeSpaceDecorator>(std::move(grant), "227 Nguyen Van Cu Q5", "Lab B2");

    std::cout << "Fiat total = " << grant->fiatMillionVnd() << "M VND\\n";
    std::cout << "Package: " << grant->describe() << "\\n";
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Fiat total = 168M VND
Package: Fiat(168M VND) + Crypto(500 USDT) + Office(227 Nguyen Van Cu Q5, Lab B2)`,
            },
          ],
          pitfalls: [
            'Áp dụng `+20%` nhầm cho TOÀN BỘ 8 tháng thay vì chỉ tính từ tháng thứ 7 trở đi (`months - 6`).',
          ],
        },
        {
          id: 'csc10003-c6-t2-ex3',
          title: 'Bài tập 2 (10_Bai tap thiet ke.pdf): Shape + IPainter (Strategy Injection) & Image',
          difficulty: 'medium',
          problem:
            'Trong mô hình bản vẽ (`10_Bai tap thiet ke.pdf`, Bài tập 2), các hình `Shape` gồm `Circle`, `Rectangle`, mỗi hình có màu (`color`) và kiểu bút vẽ (`IPainter`: `BrushPainter` vẽ nét bút lông, `BallPenPainter` vẽ nét bút bi). Lớp `Image` chứa nhiều `Shape` và cung cấp `print()` in tất cả hình. Hãy cài đặt bằng C++17 tránh bùng nổ lớp con `CircleWithBrush` / `CircleWithBallPen`!',
          thinkingSteps: [
            'Thay vì kế thừa 2 chiều (sinh $N \\times M$ lớp), ta áp dụng **Composition + Strategy Injection**: `Shape` giữ con trỏ `const IPainter* painter`.',
            '`Image` chứa `std::vector<std::unique_ptr<Shape>>` và hàm `print()` gọi đa hình `s->print()`.',
            'Thêm kiểu bút mới `PencilPainter` hoặc hình mới `Line` hoàn toàn độc lập nhau — thỏa mãn OCP trên cả 2 chiều!',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Cài đặt C++17 — Shape + IPainter Injection & Image',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>

class IPainter {
public:
    virtual ~IPainter() = default;
    virtual std::string strokeStyle() const = 0;
};

class BrushPainter : public IPainter {
public:
    std::string strokeStyle() const override { return "Brush"; }
};

class BallPenPainter : public IPainter {
public:
    std::string strokeStyle() const override { return "BallPen"; }
};

class Shape {
protected:
    std::string color;
    const IPainter* painter;
public:
    Shape(std::string c, const IPainter* p) : color(std::move(c)), painter(p) {}
    virtual ~Shape() = default;
    virtual void print() const = 0;
};

class Circle : public Shape {
    int cx, cy, r;
public:
    Circle(int x, int y, int radius, std::string c, const IPainter* p)
        : Shape(std::move(c), p), cx(x), cy(y), r(radius) {}
    void print() const override {
        std::cout << "Circle((" << cx << "," << cy << "), r=" << r
                  << ", color=" << color << ", style=" << painter->strokeStyle() << ")\\n";
    }
};

class Rectangle : public Shape {
    int x1, y1, x2, y2;
public:
    Rectangle(int ax, int ay, int bx, int by, std::string c, const IPainter* p)
        : Shape(std::move(c), p), x1(ax), y1(ay), x2(bx), y2(by) {}
    void print() const override {
        std::cout << "Rect([" << x1 << "," << y1 << "]->[" << x2 << "," << y2
                  << "], color=" << color << ", style=" << painter->strokeStyle() << ")\\n";
    }
    bool equals(const Rectangle& other) const {
        return x1 == other.x1 && y1 == other.y1 && x2 == other.x2 && y2 == other.y2;
    }
};

class Image {
    std::vector<std::unique_ptr<Shape>> shapes;
public:
    void add(std::unique_ptr<Shape> s) { shapes.push_back(std::move(s)); }
    void print() const {
        for (const auto& s : shapes) s->print();
    }
};

int main() {
    BrushPainter brush;
    BallPenPainter ballPen;

    Image img;
    img.add(std::make_unique<Circle>(0, 0, 5, "Red", &brush));
    img.add(std::make_unique<Rectangle>(1, 1, 6, 4, "Blue", &ballPen));
    img.print();
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Circle((0,0), r=5, color=Red, style=Brush)
Rect([1,1]->[6,4], color=Blue, style=BallPen)`,
            },
          ],
          pitfalls: [
            'Để `Shape` sở hữu (`delete`) con trỏ `painter` dùng chung giữa nhiều hình → gây Double Free! Vì `BrushPainter`/`BallPenPainter` có thể chia sẻ giữa nhiều hình (Aggregation `o--`), `Shape` chỉ mượn con trỏ không xóa (hoặc dùng `std::shared_ptr<IPainter>`).',
          ],
        },
      ],
      quickChecklist: [
        'Áp dụng thành thạo **Strategy + Dependency Injection** để tách thuật toán giảm giá, tính phí, định dạng tiền tệ, xuất báo cáo thành Interface độc lập.',
        'Phân biệt rõ **Strategy** (*thay ruột*) vs **Decorator** (*bọc chồng nhiều lớp*) vs **Composite** (*cây lồng nhau `0..*`*).',
        'Thuộc lòng **Bảng tra cứu 10 kịch bản mở rộng → Design Pattern & SOLID** để phản xạ ngay trong 10 giây khi đọc Câu 1 / Câu 3.2.',
        'Trình bày mạch lạc 3 nguyên lý **SRP, OCP, DIP** gắn trực tiếp bằng tên lớp/interface trong thiết kế của mình.',
        'Luôn kiểm tra tránh lỗi sở hữu kép (Double Free) khi tiêm con trỏ Strategy dùng chung giữa nhiều đối tượng.',
      ],
      flashcards: [
        {
          id: 'csc10003-c6-t2-fc1',
          question: 'Nguyên lý Open/Closed (OCP) phát biểu như thế nào và Strategy giúp đạt OCP ra sao?',
          answer:
            'OCP yêu cầu phần mềm **mở để mở rộng** (thêm lớp mới) nhưng **đóng với việc sửa đổi** (không sửa mã cũ). Strategy tách phần thuật toán hay đổi ra thành `IStrategy`; khi cần chính sách mới chỉ tạo thêm lớp cài đặt `IStrategy` mà không sửa `Context`.',
          tag: 'OCP / Strategy',
        },
        {
          id: 'csc10003-c6-t2-fc2',
          question: 'Điểm khác nhau căn bản trên sơ đồ UML giữa Decorator và Composite là gì?',
          answer:
            'Cả hai đều có 2 nối với `IComponent` (kế thừa + chứa), nhưng **Decorator** chứa **đúng 1 (`1`)** đối tượng bị bọc để cộng dồn tính năng theo lớp, còn **Composite** chứa **danh sách (`0..*`)** nhiều con để tổ chức cấu trúc cây.',
          tag: 'Decorator vs Composite',
        },
        {
          id: 'csc10003-c6-t2-fc3',
          question: 'Dependency Injection (DI) là gì và liên hệ thế nào với nguyên lý DIP?',
          answer:
            '**DIP** yêu cầu lớp cấp cao phụ thuộc vào trừu tượng (`IStrategy`) thay vì lớp cụ thể. **Dependency Injection** là kỹ thuật đưa cài đặt cụ thể từ bên ngoài vào qua Constructor/Setter thay vì tự `new` cứng bên trong lớp cấp cao.',
          tag: 'DIP / DI',
        },
        {
          id: 'csc10003-c6-t2-fc4',
          question: 'Khi đề thi yêu cầu hỗ trợ cả `120.000.000 VND`, `USD 120,000,000` lẫn chế độ xuất bảng, nên chọn mẫu nào?',
          answer:
            'Dùng **Strategy Pattern** kết hợp **SRP**: tách `IMoneyFormatter` (chuyên định dạng số & ký hiệu tiền) và `IReportRenderer` (`LineRenderer` vs `TableRenderer`, chuyên bố cục hiển thị), giữ lớp dữ liệu `Project` sạch hoàn toàn.',
          tag: 'Exam Extension',
        },
        {
          id: 'csc10003-c6-t2-fc5',
          question: 'Vì sao nói "Ưu tiên Composition hơn Inheritance" giúp tránh Class Explosion?',
          answer:
            'Nếu có $M$ loại đối tượng (VD 3 hình vẽ) và $N$ chiều hành vi độc lập (VD 4 kiểu bút vẽ), kế thừa trực tiếp cần $M \\times N = 12$ lớp tổ hợp; tách bằng Composition (`Shape` giữ `IPainter*`) chỉ cần $M + N = 7$ lớp và đổi được bút vẽ lúc chạy.',
          tag: 'Composition',
        },
      ],
    },

    // =========================================================================
    // TOPIC 3: Cẩm nang Thi Cuối kỳ CSC10003 (100 phút · 4đ UML – 2đ Lý thuyết – 4đ C++)
    // =========================================================================
    {
      id: 'CSC10003-c6-t3',
      title: 'Cẩm nang Chinh phục Đề thi Cuối kỳ CSC10003 (100 phút · Không tài liệu · 3 Câu: 4đ – 2đ – 4đ)',
      summary:
        'Chiến thuật toàn diện cho kỳ thi tự luận 100 phút không tài liệu chuẩn 2026–2027: phân bổ thời gian vàng 25p–15p–50p–10p, khung ăn trọn 4đ Câu 1 UML & mở rộng, Bộ 10 câu hỏi Lý thuyết Câu 2 (2đ) gắn trực tiếp thiết kế, và Checklist 10 lỗi kinh điển khi viết C++ trên giấy.',
      keywords: [
        'cẩm nang thi cuối kỳ',
        'csc10003',
        '100 phút',
        'không tài liệu',
        'chiến thuật làm bài',
        'câu 1 uml',
        'câu 2 lý thuyết',
        'câu 3 c++',
        'checklist lỗi c++',
        'phân bổ thời gian',
      ],
      coreTheory: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Cấu trúc Đề thi Cuối kỳ CSC10003 chuẩn 2026–2027 (100 phút · KHÔNG tài liệu)',
          content:
            'Toàn bộ đề thi xoay quanh **MỘT bài toán thực tế thống nhất xuyên suốt 3 câu (`4.0 + 2.0 + 4.0 = 10.0 điểm`)**:\n• **Câu 1 (4.0 điểm) — Phân tích & Thiết kế:** Vẽ sơ đồ lớp **UML (Class Diagram)** đầy đủ + giải thích thiết kế, Design Pattern và khả năng mở rộng (SOLID).\n• **Câu 2 (2.0 điểm) — Lý thuyết gắn với thiết kế của bạn:** Trả lời 2–3 ý lý thuyết OOP C++ và **bắt buộc dẫn chứng trực tiếp bằng tên lớp/phương thức từ Câu 1**.\n• **Câu 3 (4.0 điểm) — Cài đặt bằng C++:** Hiện thực các lớp cốt lõi, hàm nghiệp vụ và `main()` **nhất quán 100% với sơ đồ Câu 1**.',
        },
        {
          type: 'diagram',
          title: 'Lộ trình phân bổ 100 phút vàng trong phòng thi (25p – 15p – 50p – 10p)',
          mermaid: `flowchart LR
    P1["0-25p: CAU 1 (4.0d)\\nDoc de 4p + Nhap UML 6p\\nVe UML sach 10p + Giai thich OCP 5p"] --> P2["25-40p: CAU 2 (2.0d)\\nTra loi 2-3 y ly thuyet\\nDan chung ten lop/ham Cau 1"]
    P2 --> P3["40-90p: CAU 3 (4.0d)\\nKhung class 15p + Ham nghiep vu 25p\\nmain() & try/catch 10p"]
    P3 --> P4["90-100p: SOAT LOI\\nQuet 10 loi C++ kinh dien\\nDoi chieu ten lop Cau 1-2-3"]`,
        },
        {
          type: 'table',
          title: '1. Bảng phân bổ Thời gian Vàng `25p – 15p – 50p – 10p` & Kỷ luật chống cháy giờ',
          headers: ['Giai đoạn', 'Thời lượng', 'Đầu ra bắt buộc phải hoàn thành', 'Kỷ luật phòng thi'],
          rows: [
            ['**Phân tích & Câu 1 (4.0đ)**', '**25 phút** *(0 → 25)*', 'Gạch chân danh từ/động từ, chọn Pattern, vẽ sơ đồ UML sạch rõ + 3 gạch đầu dòng giải thích mở rộng SOLID/OCP', 'Dùng thước vẽ khung lớp rộng rãi; chọn **tên lớp ngắn gọn, không dấu** để viết nhanh ở cả 3 câu!'],
            ['**Câu 2 Lý thuyết (2.0đ)**', '**15 phút** *(25 → 40)*', 'Trả lời đủ 2–3 ý theo công thức: *Định nghĩa ngắn + Cơ chế C++ + Ví dụ tên lớp/hàm ngay từ Câu 1*', 'Không viết lan man! Mỗi ý gói gọn 5–7 dòng đánh gạch đầu dòng rõ ràng, tô đậm từ khóa.'],
            ['**Câu 3 Cài đặt C++ (4.0đ)**', '**50 phút** *(40 → 90)*', 'Khai báo đủ lớp cơ sở trừu tượng, lớp con (`override`, `const`, `virtual ~`), lớp quản lý + hàm tính/thống kê + `main()` có `try/catch`', 'Viết **khung tất cả class trước**, rồi mới điền chi tiết hàm nghiệp vụ để bảo đảm ăn chắc khung điểm.'],
            ['**Tổng rà soát cuối giờ**', '**10 phút** *(90 → 100)*', 'Chạy **Checklist 10 lỗi kinh điển C++** và đối chiếu tên lớp/hàm trùng khớp 100% giữa Câu 1 – Câu 2 – Câu 3', 'Tuyệt đối không bỏ qua 10 phút này: sửa 1 dấu `;`, 1 chữ `virtual ~`, 1 lệnh `delete` có thể cứu 0.5–1.0đ!'],
          ],
        },
        {
          type: 'bullets',
          title: '2. Khung trình bày ăn trọn 4/4 điểm Câu 1 (Phân tích Thiết kế UML + Giải thích Mở rộng)',
          items: [
            '**Phần 1A — Vẽ Sơ đồ Lớp UML chuẩn mực (2.5–3.0đ):** (1) Đủ 3 ngăn mỗi lớp (`Tên lớp`, `Thuộc tính`, `Phương thức`); (2) Ghi đủ phạm vi truy cập **`-` (private), `#` (protected), `+` (public)**; (3) Ghi rõ stereotype **`<<abstract>>` / `<<interface>>`** (và gạch chân hoặc ghi `{static}` cho thành viên tĩnh); (4) Dùng chính xác **6 loại mũi tên** (`--|>` kế thừa, `..|>` cài interface, `*--` Composition vòng đời gắn chặt, `o--` Aggregation vòng đời độc lập, `-->` Association, `..>` Dependency); (5) Ghi **Multiplicity (`1`, `0..1`, `0..*`, `1..*`)** trên các đầu quan hệ!',
            '**Phần 1B — Giải thích Thiết kế & Mẫu áp dụng (0.5–0.75đ):** Trình bày ngắn gọn 3 gạch đầu dòng: (1) Đóng gói dữ liệu `private/protected` và tách lớp trừu tượng/interface để dùng đa hình động; (2) Giải thích lý do chọn đúng quan hệ `*--` vs `o--` ở các nút chính; (3) Gọi đích danh **Design Pattern** đã dùng (Composite / Strategy / Singleton / Factory / Adapter / Prototype) và vai trò của từng lớp trong mẫu.',
            '**Phần 1C — Lập luận Khả năng Mở rộng theo SOLID (0.5–0.75đ):** Đưa ra **2 kịch bản mở rộng cụ thể sát đề bài** (*"Nếu sau này thêm loại X..."* và *"Nếu thay đổi chính sách/định dạng Y..."*), rồi chứng minh chỉ cần tạo lớp mới kế thừa/cài đặt Interface đã tách mà **không sửa lớp quản lý hiện có** → thỏa **SRP, OCP, DIP**.',
          ],
        },
        {
          type: 'table',
          title: '3. Bộ 10 Câu hỏi Lý thuyết Câu 2 (2.0đ) Hay Ra Nhất — Gắn trực tiếp Thiết kế Câu 1',
          headers: ['#', 'Chủ đề Câu hỏi Lý thuyết', 'Dàn ý trả lời 3 ý sắc nét (ăn trọn điểm)', 'Cách dẫn chứng ngay bằng Câu 1'],
          rows: [
            ['1', '**Virtual vs Pure Virtual (`= 0`) & Vai trò trong kế thừa**', '(1) Virtual có thân mặc định, lớp vẫn tạo được object; Pure virtual (`= 0`) không có thân mặc định, biến lớp thành Abstract và ép lớp con override. (2) Vai trò: kích hoạt đa hình động, bỏ `if/else`, đạt OCP.', 'Chỉ ngay hàm thuần ảo ở lớp gốc Câu 1 (VD `IProduct::getPrice() = 0` hay `FSNode::getSize() = 0`).'],
            ['2', '**Abstract Class vs Pure Interface**', '(1) Abstract Class có thể có dữ liệu & hàm thường + ít nhất 1 hàm `= 0` (*is-a*); Pure Interface không có dữ liệu, 100% hàm thuần ảo + `virtual ~` (*can-do*, đa kế thừa an toàn). (2) Cả hai đều không khởi tạo trực tiếp được.', 'So sánh lớp trừu tượng (`Employee`/`Room`) và Pure Interface (`IPayable`/`IDiscountStrategy`) ngay trong Câu 1.'],
            ['3', '**Đa hình động, Static vs Dynamic Binding & `vptr/vtable`**', '(1) 3 điều kiện: `virtual`, override đúng chữ ký (`override`), gọi qua `Base*`/`Base&`. (2) Static chọn lúc dịch theo kiểu tĩnh; Dynamic chọn lúc chạy qua con trỏ ẩn `vptr` tra bảng `vtable` của lớp thực.', 'Minh họa bằng vòng lặp duyệt danh sách trong Câu 1 (VD `item->getPrice()`).'],
            ['4', '**Tại sao bắt buộc có `virtual ~Base()`? Tại sao không có virtual constructor?**', '(1) Khi `delete basePtr`, `virtual ~Base()` đảm bảo chạy `~Derived()` giải phóng tài nguyên lớp con rồi mới chạy `~Base()`; thiếu sẽ gây Undefined Behavior & Memory Leak. (2) Không có virtual ctor vì ctor là nơi khởi tạo đối tượng và thiết lập `vptr`.', 'Chỉ thẳng lệnh `delete` / `unique_ptr<Base>` quản lý lớp con (`ProductCombo`, `Folder`, `RoomA`).'],
            ['5', '**Object Slicing & Tại sao dùng `vector<Base*>` / `vector<unique_ptr<Base>>`?**', '(1) Gán/lưu `Derived` vào biến giá trị `Base` sẽ cắt bỏ thuộc tính riêng & `vptr` của `Derived` (và báo lỗi biên dịch nếu `Base` là Abstract). (2) Lưu con trỏ/smart pointer giữ nguyên đối tượng con và bật đa hình.', 'Nêu đúng thuộc tính danh sách trong lớp quản lý Câu 1 (`Order`, `Disk`, `HotelManager`).'],
            ['6', '**Composition (`*--`) vs Aggregation (`o--`) & Ưu tiên Composition hơn Inheritance**', '(1) Composition: sở hữu trọn vòng đời (cha hủy → con hủy). Aggregation: tham chiếu dùng chung (cha hủy → con vẫn tồn tại). (2) Composition giúp tránh bùng nổ lớp con và đổi hành vi ở runtime.', 'Đối chiếu trực tiếp 2 mối quan hệ trong Câu 1 (VD `Order *-- OrderItem` vs `OrderItem o-- IProduct` hay `Booking o-- IDiscountStrategy`).'],
            ['7', '**Thứ tự Constructor / Destructor trong kế thừa & Member Initializer List**', '(1) Khởi tạo: `Base` → thuộc tính thành viên theo thứ tự khai báo trong class → thân `Derived`; Hủy ngược lại hoàn toàn (LIFO). (2) Initializer list bắt buộc cho `const`, tham chiếu `&`, và truyền tham số lên `Base(args)`.', 'Truy vết khởi tạo/hủy 1 lớp con cụ thể trong Câu 1 (VD `RoomA : public Room`).'],
            ['8', '**Bộ ba kinh điển (Rule of Three) & Deep Copy vs Shallow Copy**', '(1) Bắt buộc cài đủ `~T()`, `T(const T&)`, `T& operator=(const T&)` khi lớp tự quản lý tài nguyên động (`new`/`new[]`). (2) Shallow copy sao chép địa chỉ → Double Free / Dangling Pointer; `operator=` cần `if (this == &other)` và cấp phát tạm trước khi `delete[]`.', 'Chỉ vào lớp tự quản lý con trỏ động (`StackByLinkedList`, `Folder` dùng con trỏ thô) hoặc giải thích dùng `unique_ptr`/Rule of Zero.'],
            ['9', '**Exception Handling (`try-throw-catch`), Stack Unwinding & RAII**', '(1) `throw` thoát ngược ngăn xếp gọi destructor mọi biến cục bộ (Stack Unwinding); bắt lớp con trước lớp cha bằng `const&`. (2) RAII: chiếm tài nguyên ở ctor, giải phóng ở dtor (`unique_ptr`, `vector`, lớp bọc File) để không rò rỉ khi `throw`.', 'Gắn với ngoại lệ nghiệp vụ ở Câu 1/Câu 3 (VD `DiskFullException`, giá/số ngày âm `std::invalid_argument`).'],
            ['10', '**Giải thích Design Pattern & SOLID (SRP/OCP/LSP/DIP) ngay trên thiết kế**', '(1) Gọi tên Pattern, nêu vai trò từng lớp. (2) Chứng minh SRP (mỗi lớp 1 trách nhiệm), OCP (thêm loại/chính sách mới không sửa code cũ), DIP (phụ thuộc Interface).', 'Dẫn đúng tên `Composite` / `Strategy` / `Singleton` / `Adapter` đã vẽ ở Câu 1!'],
          ],
        },
        {
          type: 'table',
          title: '4. Checklist 10 Lỗi Kinh điển Mất điểm Oan khi Viết C++ trên Giấy (Quét kỹ trong 10 phút cuối!)',
          headers: ['#', 'Lỗi kinh điển khi viết tay C++', 'Hậu quả mất điểm', 'Cách sửa chuẩn 100%'],
          rows: [
            ['1', 'Thiếu `virtual ~Base()` ở lớp cơ sở đa hình', 'Undefined Behavior / Memory Leak khi `delete basePtr`', 'Luôn viết dòng đầu tiên trong `public:` của mọi lớp gốc: `virtual ~Base() = default;`'],
            ['2', 'Thiếu dấu chấm phẩy `;` sau `}` kết thúc định nghĩa `class` / `struct`', 'Lỗi cú pháp cơ bản, trừ điểm trình bày C++', 'Quét từng dấu `}` đóng của mọi `class` để chắc chắn có `;`!'],
            ['3', 'Quên `const` hoặc lệch kiểu tham số ở lớp con, không ghi `override`', 'Gây Name Hiding, **mất hoàn toàn đa hình động**!', 'Đối chiếu từng chữ ký với lớp cha và luôn gắn `const override`'],
            ['4', 'Rò rỉ bộ nhớ con trỏ `new` trong `std::vector<Base*>`', 'Không giải phóng Heap khi đối tượng quản lý bị hủy', 'Ưu tiên dùng `std::vector<std::unique_ptr<Base>>`; nếu dùng raw pointer phải viết destructor `for (auto* p : list) delete p;`'],
            ['5', 'Khai báo `std::vector<Base>` thay vì con trỏ', 'Lỗi biên dịch nếu `Base` abstract, hoặc Object Slicing', 'Đổi ngay sang `std::vector<std::unique_ptr<Base>>` hoặc `std::vector<Base*>`'],
            ['6', 'Quên `if (this == &other) return *this;`, quên trả `*this`, hoặc `delete[]` trước `new[]` trong `operator=`', 'Hỏng dữ liệu khi tự gán hoặc mất an toàn ngoại lệ', 'Kiểm tra tự gán → cấp phát & chép vào `tmp` trước → `delete[]` cũ → gán `tmp` → `return *this;`'],
            ['7', 'Quên gọi `Base(args)` ở Member Initializer List của lớp con (khi `Base` không có default ctor)', 'Lỗi biên dịch không tìm thấy `Base()`', 'Gọi tường minh `: Base(a, b), field(c)` ở ngay dòng khai báo constructor lớp con'],
            ['8', 'Nhầm `delete arr;` thay vì `delete[] arr;` với mảng động, hoặc `delete` con trỏ chưa gán `nullptr`', 'Undefined Behavior / Crash', 'Khởi tạo con trỏ bằng `nullptr`; khớp cặp `new ↔ delete` và `new[] ↔ delete[]`'],
            ['9', 'Sai chữ ký `operator<<` / `operator>>` (quên `friend`, quên trả `ostream&`/`istream&`, quên `const T&`, quên `cin.ignore()`)', 'Không nối được `cout << a << b`, trôi chuỗi `getline`', '`friend ostream& operator<<(ostream& os, const T& obj)` và xử lý `std::ws` / `ignore()` trước `getline`'],
            ['10', 'Đặt `catch (const std::exception&)` TRƯỚC `catch (const SpecificError&)`, hoặc tên lớp Câu 3 **khác** Câu 1', 'Nhánh bắt chuyên biệt bị nuốt mất; mất điểm tính nhất quán giữa Câu 1 & Câu 3', 'Xếp `catch` con trước cha; đối chiếu 1–1 tên mọi lớp và hàm giữa Câu 1, Câu 2 và Câu 3!'],
          ],
        },
      ],
      intuitionAndThinking: {
        conceptIntuition: [
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Quy tắc "Một sợi chỉ đỏ xuyên suốt 3 câu"',
            content:
              '[Gợi ý tư duy] Giám khảo chấm Câu 2 và Câu 3 sẽ liên tục **lật lại trang Câu 1** để đối chiếu! Vì vậy ngay từ phút thứ 5, hãy chốt bộ tên lớp **ngắn, sáng nghĩa, không dấu** (VD `Vehicle`, `EBike`, `ECar`, `IPricing`, `FleetManager`) và tuyệt đối không đổi tên giữa chừng ở Câu 2 hay Câu 3.',
          },
          {
            type: 'callout',
            variant: 'intuition',
            title: '[Gợi ý tư duy] Chiến thuật viết Câu 3 từ "bộ xương" đến "phần thịt"',
            content:
              '[Gợi ý tư duy] Khi viết C++ trên giấy trong 50 phút, đừng viết chi tiết từ đầu tới cuối theo kiểu tuyến tính (dễ bị thiếu hàm `main()` nếu hết giờ). Hãy viết theo thứ tự: **(1)** `#include` + lớp ngoại lệ (nếu có); **(2)** Khai báo lớp cơ sở trừu tượng / Interface (đủ `virtual ~`, `= 0`); **(3)** Các lớp con cụ thể (`override`, `const`); **(4)** Lớp quản lý + hàm tính toán/thống kê chính; **(5)** Hàm `main()` ngắn gọn chạy minh họa đa hình + `try/catch`.',
          },
        ],
        derivations: [
          {
            type: 'bullets',
            title: 'Bộ `#include` tối giản cần nhớ thuộc lòng khi thi KHÔNG tài liệu',
            items: [
              '`#include <iostream>` — nhập xuất `std::cin`, `std::cout`.',
              '`#include <string>` — chuỗi `std::string`, `std::getline`, `std::to_string`.',
              '`#include <vector>` — danh sách động `std::vector<T>`.',
              '`#include <memory>` — smart pointer RAII `std::unique_ptr`, `std::make_unique`, `std::shared_ptr`.',
              '`#include <stdexcept>` — các lớp ngoại lệ chuẩn `std::runtime_error`, `std::invalid_argument`, `std::out_of_range`.',
              '`#include <iomanip>` — căn cột/số thập phân `std::fixed`, `std::setprecision`, `std::setw` (khi cần in bảng đẹp).',
            ],
          },
        ],
        patterns: [
          {
            signal: 'Đọc đề thấy nhiều thực thể và yêu cầu mở rộng ngay trong phần mô tả bài toán.',
            method: 'Dành 4 phút đầu vẽ nháp nhanh bằng bút chì: Khoanh Danh từ → Lớp, Động từ → Phương thức, đối chiếu Bảng tra cứu Pattern ở `c6-t2` để chọn đúng 1–2 mẫu đắt giá nhất (đừng nhồi quá nhiều mẫu không cần thiết!).',
            note: 'Thiết kế gọn, đúng trọng tâm luôn đạt điểm cao hơn thiết kế rườm rà thừa lớp.',
          },
          {
            signal: 'Câu 2 hỏi một khái niệm OOP quen thuộc (VD: Đa hình, Virtual Destructor, RAII, Composition vs Aggregation).',
            method: 'Chia câu trả lời thành 2 đoạn rõ ràng: **Đoạn A (Lý thuyết cốt lõi 3–4 dòng)** và **Đoạn B ("Áp dụng trong thiết kế Câu 1 của tôi: ..." nêu đích danh tên lớp & phương thức)**.',
            note: 'Nếu chỉ chép lý thuyết chung mà quên dẫn chứng từ Câu 1, bạn có thể mất tới 50% số điểm Câu 2!',
          },
          {
            signal: 'Đề Câu 3 yêu cầu cài đặt quản lý danh sách đa hình và xử lý dữ liệu không hợp lệ.',
            method: 'Dùng `std::vector<std::unique_ptr<Base>>` để vừa kích hoạt đa hình động vừa đạt RAII 0 rò rỉ bộ nhớ, kiểm tra điều kiện đầu vào ở constructor/method rồi ném `std::invalid_argument` / `std::runtime_error`, và bọc `main()` bằng `try/catch (const std::exception& e)`.',
            note: 'Vừa an toàn bộ nhớ vừa ghi điểm tuyệt đối về chuẩn C++ hiện đại.',
          },
          {
            signal: 'Còn đúng 10 phút cuối giờ làm bài.',
            method: 'Dừng viết thêm tính năng phụ; cầm bút kiểm tra lần lượt **10 dòng Checklist lỗi kinh điển** (đặc biệt: `virtual ~Base()`, dấu `;` sau class, `const override`, `delete`/`unique_ptr`, thứ tự `catch`, khớp tên lớp Câu 1–2–3).',
            note: 'Thói quen chuyên nghiệp giúp bảo toàn trọn vẹn điểm số đã làm ra.',
          },
        ],
      },
      workedExamples: [
        {
          id: 'csc10003-c6-t3-ex1',
          title: 'Mô phỏng trọn bộ Đề thi 100 phút (Đủ 3 Câu: 4đ UML – 2đ Lý thuyết – 4đ C++): Thuê Xe Điện Xanh',
          difficulty: 'hard',
          problem:
            'Một công ty cho thuê phương tiện xanh quản lý 2 loại xe: **Xe đạp điện (`EBike`)** có phí cơ bản `30k/giờ` và **Ô tô điện (`ECar`)** có phí cơ bản `150k/giờ` kèm phụ phí sạc nhanh `50k/lượt`. Công ty hỗ trợ 2 gói tính tiền linh hoạt: **Theo giờ (`HourlyPricing`)** và **Theo ngày (`DailyPricing` — giảm 20% nếu thuê từ 8 giờ trở lên)**. Hệ thống cần thêm xe vào đội xe (`FleetManager`), tính tổng doanh thu thuê cho một chuyến đi với số giờ $h > 0$ (ném ngoại lệ nếu $h \\le 0$).\nHãy trình bày mẫu bài làm điểm 10 cho cả **Câu 1 (UML + Mở rộng)**, **Câu 2 (Lý thuyết gắn thiết kế)** và **Câu 3 (Cài đặt C++17)**.',
          thinkingSteps: [
            '**Câu 1 (4đ):** Tách lớp trừu tượng `Vehicle` (`id`, `hourlyRate`, thuần ảo `baseTripCost(int hours)`), 2 lớp con `EBike`, `ECar`; tách chính sách tính tiền thành **Strategy** `IPricingStrategy` (`HourlyPricing`, `DailyPricing`) để mở rộng theo OCP; lớp `FleetManager` quản lý `Vehicle` (Composition `*--`) và dùng `IPricingStrategy` (Association/Dependency).',
            '**Câu 2 (2đ):** Mẫu câu hỏi điển hình: (a) Vì sao `Vehicle` có `virtual ~Vehicle()` và lưu `vector<unique_ptr<Vehicle>>`? (b) Thiết kế này đạt OCP thế nào khi thêm loại xe `EScooter` hoặc gói `WeekendPricing`? Trả lời ngắn gọn kèm dẫn chứng tên lớp thật ở Câu 1.',
            '**Câu 3 (4đ):** Cài đặt đúng tên lớp Câu 1 (`Vehicle`, `EBike`, `ECar`, `IPricingStrategy`, `HourlyPricing`, `DailyPricing`, `FleetManager`), kiểm tra `hours <= 0` ném `std::invalid_argument`, và viết `main()` kiểm chứng cả ca hợp lệ lẫn ca ngoại lệ.',
          ],
          solutionSteps: [
            {
              type: 'diagram',
              title: 'Câu 1 (4.0đ) — Sơ đồ Lớp UML chuẩn mực (Abstract Class + Strategy Pattern)',
              mermaid: `classDiagram
    class Vehicle {
        <<abstract>>
        #string id
        #double hourlyRate
        +Vehicle(string id, double rate)
        +baseTripCost(int hours)* double
        +getId() string
    }
    class EBike {
        +baseTripCost(int hours) double
    }
    class ECar {
        -double fastChargeFee
        +baseTripCost(int hours) double
    }
    class IPricingStrategy {
        <<interface>>
        +finalPrice(double baseCost, int hours)* double
    }
    class HourlyPricing {
        +finalPrice(double baseCost, int hours) double
    }
    class DailyPricing {
        +finalPrice(double baseCost, int hours) double
    }
    class FleetManager {
        -vector~unique_ptr~Vehicle~~ vehicles
        +addVehicle(unique_ptr~Vehicle~ v) void
        +totalRevenue(int hours, IPricingStrategy& policy) double
    }
    Vehicle <|-- EBike
    Vehicle <|-- ECar
    IPricingStrategy <|.. HourlyPricing
    IPricingStrategy <|.. DailyPricing
    FleetManager *-- "0..*" Vehicle : owns
    FleetManager ..> IPricingStrategy : uses`,
              content:
                '**Lập luận mở rộng Câu 1 (SRP/OCP/DIP):** (1) Nếu thêm xe mới `EScooter`, chỉ tạo lớp kế thừa `Vehicle` và cài `baseTripCost()`; (2) Nếu thêm gói `WeekendPricing`, chỉ tạo lớp mới cài đặt `IPricingStrategy` — lớp `FleetManager` không phải sửa bất kỳ dòng nào (thỏa OCP & DIP).',
            },
            {
              type: 'bullets',
              title: 'Câu 2 (2.0đ) — Mẫu trả lời Lý thuyết gắn trực tiếp tên lớp Câu 1',
              items: [
                '**(a) Virtual Destructor & Tránh Object Slicing:** `Vehicle` phải có `virtual ~Vehicle() = default;` để khi `FleetManager` hủy các phần tử qua `std::unique_ptr<Vehicle>`, destructor của `EBike`/`ECar` chạy đúng trước `~Vehicle()`, tránh rò rỉ tài nguyên. Dùng `std::vector<std::unique_ptr<Vehicle>>` thay vì `std::vector<Vehicle>` vì `Vehicle` là Abstract Class (không thể tạo giá trị) và để giữ nguyên `vptr` của `EBike`/`ECar`, không bị Object Slicing.',
                '**(b) Tính mở rộng OCP nhờ Strategy:** Thuật toán giảm giá theo gói (`HourlyPricing`, `DailyPricing`) được bóc tách khỏi `Vehicle` và `FleetManager` thành Pure Interface `IPricingStrategy`. Nhờ đó `FleetManager::totalRevenue()` chỉ phụ thuộc trừu tượng `IPricingStrategy&` (DIP), dễ dàng thêm gói cước mới mà không sửa code cũ.',
              ],
            },
            {
              type: 'code',
              title: 'Câu 3 (4.0đ) — Cài đặt C++17 nhất quán 100% với Câu 1',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>

class Vehicle {
protected:
    std::string id;
    double hourlyRate;
public:
    Vehicle(std::string vid, double rate) : id(std::move(vid)), hourlyRate(rate) {
        if (rate <= 0) throw std::invalid_argument("Hourly rate must be positive");
    }
    virtual ~Vehicle() = default;
    virtual double baseTripCost(int hours) const = 0;
    const std::string& getId() const { return id; }
};

class EBike : public Vehicle {
public:
    explicit EBike(std::string vid) : Vehicle(std::move(vid), 30.0) {}
    double baseTripCost(int hours) const override {
        return hourlyRate * hours;
    }
};

class ECar : public Vehicle {
    double fastChargeFee;
public:
    ECar(std::string vid, double chargeFee = 50.0)
        : Vehicle(std::move(vid), 150.0), fastChargeFee(chargeFee) {}
    double baseTripCost(int hours) const override {
        return hourlyRate * hours + fastChargeFee;
    }
};

class IPricingStrategy {
public:
    virtual ~IPricingStrategy() = default;
    virtual double finalPrice(double baseCost, int hours) const = 0;
};

class HourlyPricing : public IPricingStrategy {
public:
    double finalPrice(double baseCost, int /*hours*/) const override {
        return baseCost;
    }
};

class DailyPricing : public IPricingStrategy {
public:
    double finalPrice(double baseCost, int hours) const override {
        return (hours >= 8) ? (baseCost * 0.8) : baseCost;
    }
};

class FleetManager {
    std::vector<std::unique_ptr<Vehicle>> vehicles;
public:
    void addVehicle(std::unique_ptr<Vehicle> v) {
        vehicles.push_back(std::move(v));
    }

    double totalRevenue(int hours, const IPricingStrategy& policy) const {
        if (hours <= 0) {
            throw std::invalid_argument("Rental hours must be > 0");
        }
        double sum = 0.0;
        for (const auto& v : vehicles) {
            sum += policy.finalPrice(v->baseTripCost(hours), hours);
        }
        return sum;
    }
};

int main() {
    FleetManager fleet;
    fleet.addVehicle(std::make_unique<EBike>("EB-01"));
    fleet.addVehicle(std::make_unique<ECar>("EC-01"));

    HourlyPricing hourly;
    DailyPricing daily;

    try {
        // 10h: EBike=300k, ECar=1550k -> base=1850k; Daily (-20%) = 1480k
        std::cout << "Hourly (10h): " << fleet.totalRevenue(10, hourly) << "k\\n";
        std::cout << "Daily  (10h): " << fleet.totalRevenue(10, daily) << "k\\n";
        double badRev = fleet.totalRevenue(0, daily); // Nem std::invalid_argument
        std::cout << "Invalid (0h): " << badRev << "k\\n";
    } catch (const std::invalid_argument& e) {
        std::cout << "[Caught invalid_argument] " << e.what() << "\\n";
    } catch (const std::exception& e) {
        std::cout << "[Caught exception] " << e.what() << "\\n";
    }
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Hourly (10h): 1850k
Daily  (10h): 1480k
[Caught invalid_argument] Rental hours must be > 0`,
            },
          ],
          pitfalls: [
            'Ở Câu 1 vẽ tên lớp `XeDien` nhưng sang Câu 3 lại đặt là `Vehicle` — luôn giữ nhất quán tên lớp & tên phương thức 100% giữa 3 câu!',
            'Quên kiểm tra ngoại lệ đầu vào (`hours <= 0`) dù đề yêu cầu rõ.',
          ],
        },
        {
          id: 'csc10003-c6-t3-ex2',
          title: 'Thực hành 10 phút cuối: Săn & Sửa 6 lỗi kinh điển trong bài thi viết tay Câu 3',
          difficulty: 'medium',
          problem:
            'Đoạn mã C++ viết tay dưới đây cố tình chứa **6 lỗi kinh điển cực kỳ hay gặp trong phòng thi**. Hãy tìm đủ cả 6 lỗi và viết lại phiên bản chuẩn C++17 biên dịch sạch `0` lỗi, `0` cảnh báo bằng `g++ -std=c++17 -Wall -Wextra`.',
          problemCode: {
            language: 'cpp',
            code: `#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class Asset {
public:
    ~Asset() {}                        // LOI 1
    virtual double value() const = 0;
}                                      // LOI 2

class Cash : public Asset {
    double amount;
public:
    Cash(double a) : amount(a) {}
    double value() { return amount; }  // LOI 3
};

class Portfolio {
    vector<Asset> items;               // LOI 4
    // (gia su co operator= thieu if (this == &other) ...) // LOI 5
};

void checkDemo() {
    try {
        throw out_of_range("Index invalid");
    } catch (const exception& e) {     // LOI 6
        cout << "Base: " << e.what() << "\\n";
    } catch (const out_of_range& e) {
        cout << "OutOfRange: " << e.what() << "\\n";
    }
}`,
          },
          thinkingSteps: [
            '**Lỗi 1:** `~Asset() {}` thiếu `virtual` → hủy đối tượng lớp con qua `Asset*` gây Undefined Behavior / rò rỉ bộ nhớ.',
            '**Lỗi 2:** Thiếu dấu chấm phẩy `;` sau dấu `}` đóng của `class Asset`.',
            '**Lỗi 3:** `Cash::value()` thiếu `const` (và thiếu `override`) → không khớp chữ ký `value() const = 0`, khiến `Cash` vẫn là Abstract Class không tạo được object!',
            '**Lỗi 4:** `vector<Asset> items;` lưu lớp trừu tượng theo giá trị → lỗi biên dịch (và gây Object Slicing nếu lớp không trừu tượng) → sửa thành `vector<unique_ptr<Asset>>` (hoặc `vector<Asset*>` kèm destructor xóa từng con trỏ).',
            '**Lỗi 5:** Nếu tự viết `operator=` quản lý tài nguyên động mà quên `if (this == &other) return *this;` và quên giải phóng an toàn sẽ hỏng dữ liệu khi tự gán (dùng `unique_ptr` hoặc cài đủ kiểm tra tự gán + exception-safe).',
            '**Lỗi 6:** Đặt `catch (const exception&)` TRƯỚC `catch (const out_of_range&)` → lớp cha nuốt trọn ngoại lệ con, nhánh `out_of_range` trở thành mã chết! Phải đảo `out_of_range` lên trước.',
          ],
          solutionSteps: [
            {
              type: 'code',
              title: 'Bản sửa sạch 100% chuẩn C++17 (0 errors, 0 warnings với -Wall -Wextra)',
              language: 'cpp',
              code: `#include <iostream>
#include <memory>
#include <stdexcept>
#include <vector>

class Asset {
public:
    virtual ~Asset() = default;              // Sua Loi 1: virtual destructor
    virtual double value() const = 0;
};                                           // Sua Loi 2: dau cham phay ;

class Cash : public Asset {
    double amount;
public:
    explicit Cash(double a) : amount(a) {}
    double value() const override { return amount; } // Sua Loi 3: const override
};

class Portfolio {
    std::vector<std::unique_ptr<Asset>> items;       // Sua Loi 4 & 5: RAII unique_ptr
public:
    void add(std::unique_ptr<Asset> a) { items.push_back(std::move(a)); }
    double totalValue() const {
        double sum = 0.0;
        for (const auto& a : items) sum += a->value();
        return sum;
    }
};

void checkDemo() {
    try {
        throw std::out_of_range("Index invalid");
    } catch (const std::out_of_range& e) {           // Sua Loi 6: con truoc cha!
        std::cout << "OutOfRange: " << e.what() << "\\n";
    } catch (const std::exception& e) {
        std::cout << "Base: " << e.what() << "\\n";
    }
}

int main() {
    Portfolio pf;
    pf.add(std::make_unique<Cash>(500.0));
    pf.add(std::make_unique<Cash>(250.0));
    std::cout << "Total Asset = " << pf.totalValue() << "\\n";
    checkDemo();
    return 0;
}`,
            },
            {
              type: 'code',
              title: 'Kết quả thực thi (stdout xác thực bằng g++)',
              language: 'plaintext',
              code: `Total Asset = 750
OutOfRange: Index invalid`,
            },
          ],
          pitfalls: [
            'Khi soát bài trên giấy, mắt thường rất dễ lướt qua lỗi **thiếu `;` sau class** và **thiếu `const` cuối hàm override** — hãy rà từng lớp bằng một lượt đọc chuyên biệt chỉ tìm 2 lỗi này!',
          ],
        },
      ],
      quickChecklist: [
        'Tuân thủ kỷ luật thời gian vàng **`25p (Câu 1) – 15p (Câu 2) – 50p (Câu 3) – 10p (Soát lỗi)`**.',
        'Câu 1 UML đủ 3 ngăn, phạm vi `+/-/#`, `<<abstract>>`/`<<interface>>`, đúng 6 mũi tên, có Multiplicity và 2 kịch bản mở rộng SOLID/OCP.',
        'Câu 2 Lý thuyết **luôn gắn tên lớp và phương thức thật từ Câu 1** vào từng ý trả lời.',
        'Câu 3 C++ có đủ `virtual ~Base()`, `const override`, không rò rỉ bộ nhớ (`unique_ptr` hoặc destructor `delete`), tên lớp trùng khớp 100% với Câu 1.',
        'Thuộc lòng bộ `#include` tối giản (`iostream, string, vector, memory, stdexcept, iomanip`) cho phòng thi không tài liệu.',
        'Dành trọn 10 phút cuối quét đủ **10 lỗi kinh điển** (đặc biệt dấu `;` sau class, `virtual ~`, `const override`, `if (this == &other)`, thứ tự `catch`).',
      ],
      flashcards: [
        {
          id: 'csc10003-c6-t3-fc1',
          question: 'Phân bổ thời gian chuẩn cho đề thi cuối kỳ CSC10003 (100 phút · 4đ UML – 2đ Lý thuyết – 4đ C++) là gì?',
          answer:
            '**25 phút Câu 1** (UML + giải thích mở rộng) → **15 phút Câu 2** (Lý thuyết gắn Câu 1) → **50 phút Câu 3** (Code C++17 nhất quán Câu 1) → **10 phút cuối** chạy Checklist 10 lỗi kinh điển & đối chiếu tên lớp.',
          tag: 'Time Management',
        },
        {
          id: 'csc10003-c6-t3-fc2',
          question: 'Sai lầm phổ biến nhất làm mất nửa số điểm Câu 2 (2đ) trong cấu trúc đề mới là gì?',
          answer:
            'Chỉ chép lại định nghĩa lý thuyết sách giáo khoa một cách chung chung mà **quên dẫn chứng trực tiếp bằng tên lớp, thuộc tính và phương thức từ chính sơ đồ Câu 1** của mình.',
          tag: 'Exam Strategy',
        },
        {
          id: 'csc10003-c6-t3-fc3',
          question: 'Khi viết C++ trên giấy ở Câu 3, tại sao nên ưu tiên `std::vector<std::unique_ptr<Base>>` thay vì `std::vector<Base*>`?',
          answer:
            'Vừa hỗ trợ đầy đủ đa hình động (không Object Slicing), vừa tự động giải phóng toàn bộ đối tượng trên Heap theo nguyên lý **RAII** (an toàn kể cả khi có `throw` ngoại lệ), đỡ phải viết tay destructor & Rule of Three dài dòng dễ sai sót.',
          tag: 'C++17 Exam Tip',
        },
        {
          id: 'csc10003-c6-t3-fc4',
          question: 'Kể tên 5 lỗi cú pháp/logic C++ dễ mất điểm nhất cần rà trong 10 phút cuối giờ!',
          answer:
            '(1) Thiếu `virtual ~Base()`; (2) Thiếu dấu `;` sau `class ... {};`; (3) Lệch `const`/tham số khi ghi đè (quên `override`); (4) Rò rỉ bộ nhớ `new` trong `vector<Base*>` hoặc lưu nhầm `vector<Base>`; (5) Đặt `catch` lớp cha trước lớp con hoặc quên `if (this == &other)` trong `operator=`.',
          tag: '10-Min Checklist',
        },
        {
          id: 'csc10003-c6-t3-fc5',
          question: '6 thư viện chuẩn C++ cốt lõi cần nhớ thuộc lòng khi thi không tài liệu gồm những header nào?',
          answer:
            '`<iostream>` (nhập/xuất), `<string>` (chuỗi), `<vector>` (danh sách động), `<memory>` (`unique_ptr`/`make_unique`), `<stdexcept>` (`runtime_error`/`invalid_argument`/`out_of_range`), và `<iomanip>` (`setw`/`fixed`/`setprecision`).',
          tag: 'Closed-Book C++',
        },
      ],
    },
  ],
};
