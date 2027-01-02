import type { MockExam } from '../../../types/exam';

export const csc10003Exam2026_3: MockExam = {
  id: 'mock-CSC10003-2026-3',
  subjectCode: 'CSC10003',
  title:
    'Đề luyện chuẩn CK 2026–2027 #03 — Hệ thống Quản lý Đặt phòng & Dịch vụ Khách sạn 5 Sao',
  subtitle:
    '3 câu tự luận thống nhất (4.0 + 2.0 + 4.0 = 10.0 điểm) · 100 phút · Không tài liệu · Factory Method, Strategy, Composite & Operator Overloading',
  yearLabel: 'Đề luyện chuẩn CK 2026–2027 · Đề #03',
  format: 'written',
  durationMinutes: 100,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    '**Cấu trúc chuẩn Đề thi Cuối kỳ CSC10003 năm học 2026–2027 (Thông báo Thầy Trần Duy Thảo, 31/12/2026):** Đề nâng tầm trực tiếp từ **Bài tập 10.4** (`OOP-10-Design Patterns.pdf`) thành bài toán thiết kế & cài đặt hoàn chỉnh gồm đúng **3 câu tự luận** (`4.0 + 2.0 + 4.0 = 10.0` điểm).',
    '**Thời gian làm bài:** `100` phút. **Tài liệu:** **KHÔNG** được sử dụng tài liệu dưới mọi hình thức.',
    '**Câu 1 (4.0 điểm) — Phân tích & Thiết kế:** Vẽ Sơ đồ lớp UML chuẩn xác thể hiện **Factory Method (`RoomFactory`)**, **Strategy (`IPricingPolicy`)** và **Composite (`IService`)**, đồng thời phân tích khả năng mở rộng khi thêm hạng phòng `Penthouse` hoặc chính sách giá mùa lễ.',
    '**Câu 2 (2.0 điểm) — Lý thuyết gắn thiết kế:** Phân tích **thứ tự Constructor / Destructor** khi tạo và hủy `RoomA` qua con trỏ `Room*`, và phân biệt **Static Binding vs Dynamic Binding** trên chính phương thức `calculateRoomFee()`, kèm vai trò từ khóa `override` và `const` method.',
    '**Câu 3 (4.0 điểm) — Cài đặt C++17:** Cài đặt đầy đủ hệ thống phòng, `RoomFactory`, `IPricingPolicy`, dịch vụ `IService`, lớp `Booking` nạp chồng `operator<<` in hóa đơn + kiểm tra ngoại lệ `days <= 0`, và `HotelManager::totalRevenue()`.',
  ],
  questions: [
    // =========================================================================
    // CÂU 1 (4.0 điểm) — Phân tích và thiết kế UML + Khả năng mở rộng
    // =========================================================================
    {
      id: 'csc10003-2026-3-q1',
      number: 1,
      section: 'Câu 1 (4.0 điểm) — Phân tích và thiết kế hệ thống (UML & Khả năng mở rộng)',
      kind: 'written',
      points: 4.0,
      prompt: [
        'Một **khách sạn 5 sao** cần xây dựng hệ thống **Quản lý Đặt phòng & Dịch vụ** với các yêu cầu nghiệp vụ chi tiết sau:',
        '',
        '1. **Ba hạng phòng (`Room`):** Khách sạn hiện kinh doanh 3 hạng phòng đều có số phòng (`roomNumber`) và đơn giá niêm yết (`baseRate`):',
        '   - **Phòng loại A (`RoomA`):** đơn giá `300 USD/ngày`; khách ở phòng A được sử dụng thêm các **dịch vụ phụ trợ** của khách sạn (tiền dịch vụ cộng trực tiếp vào tổng tiền thuê phòng).',
        '   - **Phòng loại B (`RoomB`):** đơn giá `200 USD/ngày` (không tính dịch vụ phụ trợ vào hóa đơn phòng).',
        '   - **Phòng loại C (`RoomC`):** đơn giá `100 USD/ngày` (không tính dịch vụ phụ trợ vào hóa đơn phòng).',
        '2. **Dịch vụ đơn lẻ và Gói dịch vụ kết hợp (`IService`):** Đối với `RoomA`, khách có thể đăng ký từng dịch vụ đơn lẻ (`SingleService`, ví dụ `AirportTransfer` `45 USD`, `SpaTherapy` `80 USD`) hoặc các **Gói dịch vụ kết hợp** (`ServicePackage` — có thể chứa nhiều dịch vụ đơn lẻ lẫn gói con và hưởng ưu đãi gói mặc định ' +
          String.raw`$10\%$` +
          ').',
        '3. **Chính sách tính giá & giảm giá linh hoạt (`IPricingPolicy`):** Tiền phòng cơ bản được tính theo ' +
          String.raw`$\text{baseRate} \times \text{days}$` +
          '. Đặc biệt, khách sạn có chính sách dài ngày (`LongStayDiscountPolicy`): **giảm `10%` trên đơn giá phòng cho mỗi ngày lưu trú từ ngày thứ `10` trở đi** (tức ' +
          String.raw`$9$` +
          ' ngày đầu tính ' +
          String.raw`$100\%$` +
          ' đơn giá, từ ngày thứ ' +
          String.raw`$10$` +
          ' trở đi tính ' +
          String.raw`$90\%$` +
          ' đơn giá) chỉ áp dụng cho phòng loại **A và B** (phòng loại C không áp dụng). Ngoài ra hệ thống cần dễ dàng bổ sung chính sách giá chuẩn không giảm (`StandardPricingPolicy`) và chính sách ưu đãi mùa lễ/VIP (`SeasonalVipPolicy`).',
        '4. **Khởi tạo phòng tập trung & Quản lý đặt phòng:** Việc tạo đối tượng phòng theo mã loại (`RoomType::A / B / C`) cần tách riêng qua **`RoomFactory`**. Mỗi phiếu đặt phòng (**`Booking`**) gắn một `Room`, thông tin khách, số ngày thuê (`days > 0`), và một `IPricingPolicy`, hỗ trợ xuất hóa đơn qua toán tử `operator<<`. Lớp **`HotelManager`** quản lý toàn bộ danh sách `Booking` và thống kê tổng doanh thu (`totalRevenue()`).',
        '',
        '**Yêu cầu:**',
        '- **(a) (2.5 điểm):** Vẽ **Sơ đồ lớp UML (Class Diagram)** đầy đủ cho hệ thống trên, ghi rõ thuộc tính, phương thức, phạm vi `+ / - / #`, bội số và chính xác ký hiệu các mối quan hệ (`--|>`, `..|>`, `*--`, `-->`, `..>`).',
        '- **(b) (1.5 điểm):** Giải thích cách phân tách trách nhiệm bằng **Factory Method**, **Strategy** và **Composite**, đồng thời chứng minh **khả năng mở rộng (OCP & DIP)** trong 2 tình huống: (1) khách sạn khai trương thêm hạng phòng siêu sang **`Penthouse`** (`800 USD/ngày`, có dịch vụ quản gia riêng); (2) khách sạn thêm chính sách giảm giá theo mùa **`HolidayDiscountPolicy`** mà **không cần sửa mã nguồn `Booking` và `HotelManager`**.',
      ].join('\n'),
      promptTable: {
        headers: ['Hạng phòng', 'Đơn giá (USD/ngày)', 'Dịch vụ phụ trợ (`IService`)', 'Giảm 10% từ ngày thứ 10 (`LongStay`)'],
        rows: [
          ['`RoomA`', '`300`', 'Có (đơn lẻ & gói `ServicePackage`)', 'Có (9 ngày đầu `100%`, từ ngày 10 tính `90%`)'],
          ['`RoomB`', '`200`', 'Không', 'Có (9 ngày đầu `100%`, từ ngày 10 tính `90%`)'],
          ['`RoomC`', '`100`', 'Không', 'Không (tính `100%` toàn bộ số ngày)'],
        ],
      },
      rubricSteps: [
        {
          id: 'r1',
          label: 'Thiết kế đúng hệ phân cấp phòng (`Room` trừu tượng + `RoomA`, `RoomB`, `RoomC`) và `RoomFactory::createRoom()` (Factory Method)',
          points: 0.75,
        },
        {
          id: 'r2',
          label: 'Thiết kế đúng họ Strategy `IPricingPolicy` (`StandardPricingPolicy`, `LongStayDiscountPolicy`, `SeasonalVipPolicy`) tách biệt khỏi `Room` và `Booking`',
          points: 0.75,
        },
        {
          id: 'r3',
          label: 'Thiết kế đúng Composite `IService` (`SingleService`, `ServicePackage`) gắn riêng cho `RoomA`',
          points: 0.5,
        },
        {
          id: 'r4',
          label: 'Thiết kế đầy đủ `Booking` và `HotelManager`, thể hiện đúng phạm vi `+ / - / #`, bội số và quan hệ UML (`--|>`, `..|>`, `*--`, `-->`, `..>`)',
          points: 0.5,
        },
        {
          id: 'r5',
          label: 'Giải thích rõ trách nhiệm từng Design Pattern (Factory Method tách khởi tạo, Strategy tách công thức giá, Composite đồng nhất dịch vụ đơn/gói)',
          points: 0.75,
        },
        {
          id: 'r6',
          label: 'Chứng minh rõ khả năng mở rộng theo OCP & DIP cho 2 kịch bản thêm `Penthouse` và `HolidayDiscountPolicy` không làm thay đổi `Booking` và `HotelManager`',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Tách 3 chiều biến động độc lập trong bài toán khách sạn: (1) Loại phòng & khởi tạo (`Room` + `RoomFactory`); (2) Công thức tính tiền/khuyến mãi (`IPricingPolicy` Strategy); (3) Dịch vụ đi kèm (`IService` Composite).',
        'Đặt `virtual bool isLongStayDiscountEligible() const = 0;` trên `Room` giúp `LongStayDiscountPolicy` kiểm tra điều kiện áp dụng bằng đa hình thay vì dùng `dynamic_cast<RoomA*>` hay `typeid` (tránh cứng hóa với lớp con!).',
        'Đặt `virtual double calculateRoomFee(int days, const IPricingPolicy& policy) const` trên `Room` để `RoomA` ghi đè cộng thêm `getServiceFee()` còn `Booking` chỉ gọi đa hình một dòng duy nhất `room_->calculateRoomFee(days_, *policy_)`.',
      ],
      solutionSteps: [
        {
          type: 'diagram',
          title: 'Sơ đồ lớp UML (Class Diagram) — Hệ thống Khách sạn 5 Sao',
          mermaid: `classDiagram
    class IService {
        <<interface>>
        +getName() string*
        +getCost() double*
    }
    class SingleService {
        -name: string
        -cost: double
        +SingleService(name, cost)
        +getName() string
        +getCost() double
    }
    class ServicePackage {
        -name: string
        -packageDiscountRate: double
        -services: vector~IService~
        +addService(service: IService) void
        +getName() string
        +getCost() double
    }
    class IPricingPolicy {
        <<interface>>
        +getPolicyName() string*
        +computeBaseRoomCharge(room, days) double*
    }
    class StandardPricingPolicy {
        +getPolicyName() string
        +computeBaseRoomCharge(room, days) double
    }
    class LongStayDiscountPolicy {
        -thresholdDay: int
        -discountRate: double
        +getPolicyName() string
        +computeBaseRoomCharge(room, days) double
    }
    class SeasonalVipPolicy {
        -vipDiscountRate: double
        +getPolicyName() string
        +computeBaseRoomCharge(room, days) double
    }
    class Room {
        <<abstract>>
        #roomNumber: string
        #baseRate: double
        +Room(roomNumber, baseRate)
        +getRoomNumber() string
        +getBaseRate() double
        +getTierName() string*
        +isLongStayDiscountEligible() bool*
        +getServiceFee() double
        +calculateRoomFee(days, policy) double
    }
    class RoomA {
        -services: vector~IService~
        +RoomA(roomNumber: string)
        +addService(service: IService) void
        +getTierName() string
        +isLongStayDiscountEligible() bool
        +getServiceFee() double
        +calculateRoomFee(days, policy) double
    }
    class RoomB {
        +RoomB(roomNumber: string)
        +getTierName() string
        +isLongStayDiscountEligible() bool
    }
    class RoomC {
        +RoomC(roomNumber: string)
        +getTierName() string
        +isLongStayDiscountEligible() bool
    }
    class RoomFactory {
        +createRoom(type, roomNumber) Room$
    }
    class Booking {
        -bookingId: string
        -guestName: string
        -days: int
        -room: Room
        -policy: IPricingPolicy
        +Booking(id, guest, days, room, policy)
        +calculateTotal() double
    }
    class HotelManager {
        -bookings: vector~Booking~
        +addBooking(booking: Booking) void
        +totalRevenue() double
        +printInvoices(os: ostream) void
    }

    SingleService ..|> IService
    ServicePackage ..|> IService
    ServicePackage "1" *-- "0..*" IService : composes
    StandardPricingPolicy ..|> IPricingPolicy
    LongStayDiscountPolicy ..|> IPricingPolicy
    SeasonalVipPolicy ..|> IPricingPolicy
    RoomA --|> Room
    RoomB --|> Room
    RoomC --|> Room
    RoomA "1" *-- "0..*" IService : uses services
    RoomFactory ..> Room : creates
    Booking "1" *-- "1" Room : reserves
    Booking "0..*" --> "1" IPricingPolicy : applies
    Room ..> IPricingPolicy : delegates pricing
    HotelManager "1" *-- "0..*" Booking : manages`,
        },
        {
          type: 'formula',
          title: 'Công thức tính tiền phòng dài ngày (LongStayDiscountPolicy) và tổng hóa đơn',
          formula: String.raw`\begin{aligned}
C_{\text{base}}(r, d) &= \begin{cases}
r \cdot d & \text{if not eligible or } d < 10 \\
9r + (d - 9) \cdot 0.9r = r \cdot d - 0.1r(d - 9) & \text{if eligible and } d \ge 10
\end{cases} \\
C_{\text{total}} &= C_{\text{base}}(r, d) + C_{\text{services}} \qquad (C_{\text{services}} = 0 \text{ for } \text{RoomB}, \text{RoomC})
\end{aligned}`,
          condition: String.raw`Với ` + '`RoomA`' + String.raw` ($r = 300$, $d = 12$): $C_{\text{base}} = 9 \times 300 + 3 \times 270 = 3510\ \text{USD}$; cộng dịch vụ $153\ \text{USD}$ được $3663\ \text{USD}$.`,
        },
        {
          type: 'bullets',
          title: 'Phân tách trách nhiệm & Chứng minh khả năng mở rộng (OCP / DIP)',
          items: [
            '**Factory Method (`RoomFactory`):** Đóng gói toàn bộ logic khởi tạo `RoomA`/`RoomB`/`RoomC` tại một điểm duy nhất, trả về `std::unique_ptr<Room>`. Mã nghiệp vụ (`Booking`, `HotelManager`, giao diện đặt phòng) không cần gọi trực tiếp `new RoomA/B/C` rải rác khắp nơi. Khi cần mở rộng thuần OCP hơn nữa, có thể chuyển thành họ Creator (`IRoomCreator` → `RoomACreator`, `PenthouseCreator`).',
            '**Strategy (`IPricingPolicy`):** Tách công thức tính tiền phòng ra khỏi lớp `Room` và `Booking`. Thay vì nhồi điều kiện `if (days >= 10)` cứng trong `RoomA` và lặp lại trong `RoomB`, mọi chính sách giá nằm gọn trong một lớp chiến lược độc lập.',
            '**Composite (`IService`, `SingleService`, `ServicePackage`):** Cho phép `RoomA` cộng dồn chi phí cả dịch vụ đơn lẻ lẫn gói dịch vụ lồng nhau thông qua duy nhất hàm `s->getCost()`.',
            '**Kịch bản mở rộng 1 — Thêm `Penthouse` (`800 USD/ngày`):** Tạo lớp mới `class Penthouse : public Room` (hoặc kế thừa chung từ lớp hỗ trợ dịch vụ `ServiceableRoom`), khai báo `baseRate = 800`, ghi đè `getTierName()`, `isLongStayDiscountEligible()`, `calculateRoomFee()`, và đăng ký thêm 1 nhánh trong `RoomFactory`. **`Booking` và `HotelManager` không thay đổi một dòng nào!**',
            '**Kịch bản mở rộng 2 — Thêm `HolidayDiscountPolicy`:** Tạo lớp `class HolidayDiscountPolicy : public IPricingPolicy` cài đặt `computeBaseRoomCharge()`, sau đó tiêm trực tiếp vào constructor của `Booking`. Không sửa `Room`, `RoomA/B/C`, `Booking` hay `HotelManager` → thỏa trọn vẹn **OCP & DIP**.',
          ],
        },
      ],
      pitfalls: [
        'Dùng `dynamic_cast<RoomA*>` bên trong `LongStayDiscountPolicy` để kiểm tra hạng phòng thay vì hỏi đa hình `room.isLongStayDiscountEligible()`: cách đó phá vỡ OCP ngay khi thêm `Penthouse`!',
        'Tính nhầm "giảm 10% từ ngày thứ 10 trở đi" cho `days = 10` thành `days - 10 = 0` ngày được giảm: từ ngày thứ `10` trở đi gồm cả ngày thứ `10`, nên số ngày giảm là `days - 9` (`10 - 9 = 1` ngày)!',
        'Đưa danh sách `services` lên thẳng lớp cơ sở `Room` cho cả `RoomB` và `RoomC` mặc dù nghiệp vụ chỉ cho phép `RoomA` dùng dịch vụ (làm phình giao diện lớp cha không cần thiết).',
      ],
      relatedTopicId: 'CSC10003-c3-t3',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #03 · Câu 1 (Bài 10.4)',
    },

    // =========================================================================
    // CÂU 2 (2.0 điểm) — Thứ tự Ctor/Dtor + Static vs Dynamic Binding + override/const
    // =========================================================================
    {
      id: 'csc10003-2026-3-q2',
      number: 2,
      section: 'Câu 2 (2.0 điểm) — Lý thuyết OOP C++ gắn với thiết kế của bạn',
      kind: 'written',
      points: 2.0,
      prompt: [
        'Dựa trực tiếp trên thiết kế **Hệ thống Khách sạn 5 Sao** ở **Câu 1**, hãy phân tích và trả lời hai câu hỏi lý thuyết sau:',
        '',
        '- **(a) (1.0 điểm):** Giả sử chương trình thực hiện lệnh khởi tạo và giải phóng đa hình `Room* r = new RoomA("A-501"); /* thêm các dịch vụ vào RoomA */ ... delete r;`. Hãy trình bày chính xác **thứ tự gọi Constructor và Destructor** (bao gồm cả phần thành viên dữ liệu của `Room` và `RoomA`), và giải thích điều gì xảy ra với danh sách `services_` của `RoomA` nếu lớp `Room` quên từ khóa `virtual` trước `~Room()`.',
        '- **(b) (1.0 điểm):** Phân biệt **Static Binding (Liên kết tĩnh)** và **Dynamic Binding (Liên kết động)** khi lớp `Booking` thực hiện lời gọi `room_->calculateRoomFee(days_, *policy_)` thông qua con trỏ lớp cơ sở `Room*` (hoặc `std::unique_ptr<Room>`). Giải thích vai trò thiết yếu của từ khóa **`override`** và chỉ định **`const` method** trên `RoomA::calculateRoomFee(...) const override` (đặc biệt khi được gọi từ bên trong `operator<<`).',
      ].join('\n'),
      rubricSteps: [
        {
          id: 'r1',
          label: 'Ý (a1): Nêu đúng thứ tự Constructor (Top-down: cấp phát `RoomA` → khởi tạo thành viên & chạy `Room::Room("A-501", 300.0)` → khởi tạo thành viên `RoomA::services_` → chạy thân `RoomA::RoomA`)',
          points: 0.5,
        },
        {
          id: 'r2',
          label: 'Ý (a2): Nêu đúng thứ tự Destructor (Bottom-up/LIFO: `~RoomA()` → hủy `services_` giải phóng mọi `IService` → `~Room()`) và chỉ rõ hậu quả Undefined Behavior / Memory Leak của `services_` nếu `~Room()` thiếu `virtual`',
          points: 0.5,
        },
        {
          id: 'r3',
          label: 'Ý (b1): Phân biệt chính xác Static Binding (compile-time, dựa vào kiểu tĩnh `Room*`, bỏ sót tiền dịch vụ `RoomA`) với Dynamic Binding (runtime, tra `vptr`/`vtable` gọi đúng `RoomA::calculateRoomFee()`)',
          points: 0.5,
        },
        {
          id: 'r4',
          label: 'Ý (b2): Giải thích rõ vai trò của `override` (bắt lỗi lệch chữ ký/tên/const ngay lúc biên dịch, tránh name hiding) và `const` method (đảm bảo tính bất biến trạng thái, bắt buộc để gọi được trên `const Booking& b` trong `operator<<` và để khớp chữ ký hàm ảo)',
          points: 0.5,
        },
      ],
      thinkingSteps: [
        'Áp dụng quy tắc ngăn xếp (LIFO) cho vòng đời kế thừa: khởi tạo từ cha xuống con (Base → Member → Derived), hủy ngược hoàn toàn từ con lên cha (~Derived → ~Member → ~Base).',
        'Nhấn mạnh điểm liên kết thực tế ở Câu 1 & Câu 3: trong `operator<<(std::ostream& os, const Booking& b)`, tham số `b` là `const Booking&` → `b.calculateTotal()` phải là `const` → `room_->calculateRoomFee(...)` bắt buộc phải là `const` method!',
        'Nếu sinh viên viết `RoomA::calculateRoomFee(int days, const IPricingPolicy& policy)` mà quên `const`, thì không những mất đa hình (name hiding) mà còn bị trình biên dịch báo lỗi ngay nếu gắn `override`.',
      ],
      solutionSteps: [
        {
          type: 'bullets',
          title: 'Ý (a) — Thứ tự Constructor & Destructor cho `Room* r = new RoomA("A-501"); ... delete r;`',
          items: [
            '**Bước 1 — Khởi tạo (Top-down: Cha → Thành viên con → Thân con):** (1) Cấp phát bộ nhớ trên Heap đủ cho `sizeof(RoomA)`; (2) Chạy member initializer list & thân **`Room::Room("A-501", 300.0)`** (khởi tạo `roomNumber_`, `baseRate_`, gán tạm `vptr` tới `vtable` của `Room`); (3) Khởi tạo thành viên dữ liệu riêng của `RoomA` (`std::vector<std::unique_ptr<IService>> services_` rỗng) và cập nhật `vptr` trỏ tới `vtable` của `RoomA`; (4) Chạy thân hàm dựng **`RoomA::RoomA(...)`**.',
            '**Bước 2 — Hủy khi `~Room()` là `virtual` (Bottom-up / LIFO):** Khi gọi `delete r;`, C++ tra `r->vptr` trong `vtable` của `RoomA` và chạy: (1) thân **`~RoomA()`**; (2) tự động gọi destructor của thành viên `services_` (`~vector()` → gọi `~unique_ptr<IService>()` → gọi `virtual ~IService()` giải phóng sạch mọi `SingleService` và `ServicePackage`); (3) tự động gọi tiếp **`~Room()`** (hủy `roomNumber_`); (4) thu hồi vùng nhớ Heap của `RoomA`.',
            '**Hậu quả nếu xóa `virtual` khỏi `~Room()`:** Lệnh `delete r;` trên con trỏ kiểu tĩnh `Room*` trỏ tới đối tượng `RoomA` rơi vào **Undefined Behavior**. Thực tế, trình biên dịch chỉ liên kết tĩnh gọi `~Room()` mà **bỏ qua hoàn toàn `~RoomA()`**, khiến destructor của `services_` không được chạy và toàn bộ đối tượng `IService` (`WellnessPack`, `AirportTransfer`, ...) bị **rò rỉ bộ nhớ (memory leak)**.',
          ],
        },
        {
          type: 'table',
          title: 'Ý (b) — Static Binding vs Dynamic Binding khi gọi `room_->calculateRoomFee(days_, *policy_)`',
          headers: ['Tiêu chí', 'Static Binding (nếu bỏ `virtual` ở `Room`)', 'Dynamic Binding (có `virtual` ở `Room`)'],
          rows: [
            ['Thời điểm liên kết', 'Lúc biên dịch (*compile-time*).', 'Lúc thực thi (*run-time*).'],
            ['Căn cứ chọn hàm', 'Dựa vào kiểu tĩnh của con trỏ là `Room*`.', 'Dựa vào kiểu động thực tế của đối tượng (`RoomA`, `RoomB`, `RoomC`) qua `vptr`/`vtable`.'],
            ['Kết quả thực tế cho `RoomA` (`12` ngày + `153 USD` dịch vụ)', 'Gọi nhầm `Room::calculateRoomFee()` → chỉ trả `3510.00 USD`, **mất hoàn toàn `153.00 USD` phí dịch vụ**!', 'Nhảy đúng vào `RoomA::calculateRoomFee()` → trả `3510.00 + 153.00 = 3663.00 USD` chính xác.'],
          ],
        },
        {
          type: 'bullets',
          title: 'Ý (b) — Vai trò của từ khóa `override` và `const` method',
          items: [
            '**Từ khóa `override` (C++11+):** Khẳng định với trình biên dịch rằng `RoomA::calculateRoomFee(...) const override` bắt buộc phải ghi đè một hàm `virtual` khớp chính xác tên, danh sách tham số và `const` ở lớp cha `Room`. Nếu lỡ gõ nhầm tên (`calcRoomFee`), sai kiểu tham số hoặc quên `const`, trình biên dịch **báo lỗi ngay lập tức** thay vì âm thầm tạo một hàm mới (*name hiding*) làm hỏng đa hình.',
            '**Chỉ định `const` method:** (1) Cam kết hàm chỉ đọc trạng thái đối tượng (không làm thay đổi `roomNumber_`, `baseRate_`, `services_`); (2) Là điều kiện bắt buộc để gọi hàm trên đối tượng/tham chiếu hằng — cụ thể trong `friend std::ostream& operator<<(std::ostream& os, const Booking& b)`, vì `b` là `const Booking&`, nên `b.calculateTotal()`, `room_->calculateRoomFee(...)`, `room_->getServiceFee()` và `policy_->computeBaseRoomCharge(...)` **đều bắt buộc phải là `const` method**; (3) `const` là một phần chữ ký hàm nên thiếu `const` ở lớp con sẽ làm sai chữ ký override.',
          ],
        },
      ],
      pitfalls: [
        'Nhầm thứ tự khởi tạo/hủy thành `RoomA()` trước rồi mới `Room()`, hoặc nghĩ gọi `~RoomA()` xong thì không tự động gọi `~Room()`.',
        'Chỉ nói chung chung "`const` là hằng số không đổi" mà không chỉ ra mối liên hệ trực tiếp với `const Booking& b` trong `operator<<` và chữ ký hàm `override`.',
      ],
      relatedTopicId: 'CSC10003-c4-t2',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #03 · Câu 2',
    },

    // =========================================================================
    // CÂU 3 (4.0 điểm) — Cài đặt C++17 đầy đủ + main() kiểm thử (g++ verified)
    // =========================================================================
    {
      id: 'csc10003-2026-3-q3',
      number: 3,
      section: 'Câu 3 (4.0 điểm) — Cài đặt bằng C++17 các chức năng cốt lõi từ thiết kế Câu 1',
      kind: 'written',
      points: 4.0,
      prompt: [
        'Dựa trên thiết kế ở **Câu 1**, hãy viết chương trình **C++17** hoàn chỉnh cài đặt hệ thống **Quản lý Đặt phòng & Dịch vụ Khách sạn 5 Sao** với các yêu cầu sau:',
        '',
        '1. Cài đặt **Composite `IService`** gồm `SingleService` và `ServicePackage` (giảm mặc định `10%` trên tổng giá các dịch vụ trong gói).',
        '2. Cài đặt **Strategy `IPricingPolicy`** gồm `StandardPricingPolicy`, **`LongStayDiscountPolicy`** (giảm `10%` từ ngày thứ `10` trở đi cho các phòng có `isLongStayDiscountEligible() == true`) và **`SeasonalVipPolicy`** (giảm theo tỷ lệ phần trăm tùy chọn).',
        '3. Cài đặt lớp trừu tượng **`Room`** (`virtual ~Room() = default;`, `calculateRoomFee` là hàm `virtual const`), 3 lớp con **`RoomA`** (`300 USD/ngày`, quản lý danh sách `IService`, ghi đè `calculateRoomFee` cộng thêm `getServiceFee()`), **`RoomB`** (`200 USD/ngày`), **`RoomC`** (`100 USD/ngày`), và **`RoomFactory::createRoom(RoomType, roomNumber)`**.',
        '4. Cài đặt lớp **`Booking`** (ném `std::invalid_argument` nếu `days <= 0` hoặc `room`/`policy` rỗng; **nạp chồng toán tử `operator<<`** để in thông tin hóa đơn rõ ràng) và lớp **`HotelManager`** (`addBooking`, **`totalRevenue()`**, `printInvoices`).',
        '5. Viết hàm **`main()`** kiểm thử đầy đủ 4 phiếu đặt phòng qua `RoomFactory`:',
        '   - `BK-01` (`RoomA "A-501"`, `12` ngày, `LongStayDiscountPolicy`) kèm gói `WellnessPack` (`SpaTherapy 80 USD` + `SaunaAccess 40 USD`, giảm `10%` = `108 USD`) và `AirportTransfer (45 USD)` ⇒ tổng `3663.00 USD`.',
        '   - `BK-02` (`RoomB "B-302"`, `10` ngày, `LongStayDiscountPolicy`) ⇒ `1980.00 USD`.',
        '   - `BK-03` (`RoomC "C-105"`, `15` ngày, `LongStayDiscountPolicy` — không áp dụng giảm dài ngày) ⇒ `1500.00 USD`.',
        '   - `BK-04` (`RoomB "B-308"`, `4` ngày, `SeasonalVipPolicy(15%)`) ⇒ `680.00 USD`.',
        '   - In toàn bộ hóa đơn bằng `operator<<`, in `totalRevenue()` (`7823.00 USD`), và kiểm thử khối `try/catch (const std::invalid_argument&)` khi tạo `Booking` với `days = 0`.',
      ].join('\n'),
      rubricSteps: [
        {
          id: 'r1',
          label: 'Cài đặt đúng Composite `IService`, `SingleService`, `ServicePackage` (dùng `unique_ptr<IService>`, tính phí gói chính xác)',
          points: 0.5,
        },
        {
          id: 'r2',
          label: 'Cài đặt đúng Strategy `IPricingPolicy`, `StandardPricingPolicy`, `LongStayDiscountPolicy` (đúng công thức 9 ngày nguyên giá + `(days - 9)` ngày giảm 10% cho phòng đủ điều kiện) và `SeasonalVipPolicy`',
          points: 0.75,
        },
        {
          id: 'r3',
          label: 'Cài đặt chuẩn `Room`, `RoomA`, `RoomB`, `RoomC` (có `virtual ~Room() = default;`, `override`, `const`, `RoomA::calculateRoomFee` cộng `getServiceFee()`)',
          points: 0.75,
        },
        {
          id: 'r4',
          label: 'Cài đặt đúng `RoomFactory::createRoom()` trả về `std::unique_ptr<Room>`',
          points: 0.5,
        },
        {
          id: 'r5',
          label: 'Cài đặt `Booking` (kiểm tra `days <= 0` ném `std::invalid_argument`, nạp chồng `friend operator<<`) và `HotelManager::totalRevenue()`',
          points: 0.75,
        },
        {
          id: 'r6',
          label: 'Hàm `main()` kiểm thử đủ 4 booking, `totalRevenue() = 7823.00 USD` và `try/catch` ngoại lệ `days <= 0` — biên dịch sạch C++17 không memory leak',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Khai báo trước (`class Room;`) trước khi định nghĩa `IPricingPolicy` để tránh phụ thuộc vòng giữa `Room` và `IPricingPolicy` trong một tập tin nguồn duy nhất.',
        'Trong `LongStayDiscountPolicy::computeBaseRoomCharge()`, kiểm tra `if (!room.isLongStayDiscountEligible() || days < thresholdDay_) return rate * days;`; ngược lại `fullDays = thresholdDay_ - 1` (`9` ngày) và `discountedDays = days - fullDays`.',
        'Kiểm tra lại từng con số bằng tay: `BK-01 = 9*300 + 3*270 + (80+40)*0.9 + 45 = 3510 + 108 + 45 = 3663.00`; `BK-02 = 9*200 + 1*180 = 1980.00`; `BK-03 = 15*100 = 1500.00`; `BK-04 = 4*200*0.85 = 680.00`; tổng doanh thu = `7823.00 USD`.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Mã nguồn C++17 hoàn chỉnh (đã biên dịch & kiểm chứng sạch bằng g++ -std=c++17 -Wall -Wextra)',
          language: 'cpp',
          code: `#include <iomanip>
#include <iostream>
#include <memory>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>

class IService {
public:
    virtual ~IService() = default;
    virtual std::string getName() const = 0;
    virtual double getCost() const = 0;
};

class SingleService : public IService {
private:
    std::string name_;
    double cost_;

public:
    SingleService(std::string name, double cost)
        : name_(std::move(name)), cost_(cost) {
        if (name_.empty() || cost_ < 0.0) {
            throw std::invalid_argument("Invalid service name or cost");
        }
    }

    std::string getName() const override { return name_; }
    double getCost() const override { return cost_; }
};

class ServicePackage : public IService {
private:
    std::string name_;
    double packageDiscountRate_;
    std::vector<std::unique_ptr<IService>> services_;

public:
    ServicePackage(std::string name, double packageDiscountRate = 0.10)
        : name_(std::move(name)), packageDiscountRate_(packageDiscountRate) {
        if (name_.empty() || packageDiscountRate_ < 0.0 || packageDiscountRate_ >= 1.0) {
            throw std::invalid_argument("Invalid service package configuration");
        }
    }

    void addService(std::unique_ptr<IService> service) {
        if (!service) {
            throw std::invalid_argument("Cannot add null service to package");
        }
        services_.push_back(std::move(service));
    }

    std::string getName() const override { return name_; }

    double getCost() const override {
        double rawTotal = 0.0;
        for (const auto& s : services_) {
            rawTotal += s->getCost();
        }
        return rawTotal * (1.0 - packageDiscountRate_);
    }
};

class Room;

class IPricingPolicy {
public:
    virtual ~IPricingPolicy() = default;
    virtual std::string getPolicyName() const = 0;
    virtual double computeBaseRoomCharge(const Room& room, int days) const = 0;
};

class Room {
protected:
    std::string roomNumber_;
    double baseRate_;

public:
    Room(std::string roomNumber, double baseRate)
        : roomNumber_(std::move(roomNumber)), baseRate_(baseRate) {
        if (roomNumber_.empty() || baseRate_ <= 0.0) {
            throw std::invalid_argument("Invalid room number or base rate");
        }
    }

    virtual ~Room() = default;

    const std::string& getRoomNumber() const { return roomNumber_; }
    double getBaseRate() const { return baseRate_; }

    virtual std::string getTierName() const = 0;
    virtual bool isLongStayDiscountEligible() const = 0;
    virtual double getServiceFee() const { return 0.0; }

    virtual double calculateRoomFee(int days, const IPricingPolicy& policy) const {
        return policy.computeBaseRoomCharge(*this, days);
    }
};

class StandardPricingPolicy : public IPricingPolicy {
public:
    std::string getPolicyName() const override { return "StandardPricing"; }

    double computeBaseRoomCharge(const Room& room, int days) const override {
        return room.getBaseRate() * days;
    }
};

class LongStayDiscountPolicy : public IPricingPolicy {
private:
    int thresholdDay_;
    double discountRate_;

public:
    LongStayDiscountPolicy(int thresholdDay = 10, double discountRate = 0.10)
        : thresholdDay_(thresholdDay), discountRate_(discountRate) {
        if (thresholdDay_ <= 1 || discountRate_ < 0.0 || discountRate_ >= 1.0) {
            throw std::invalid_argument("Invalid long-stay policy parameters");
        }
    }

    std::string getPolicyName() const override {
        std::ostringstream oss;
        oss << "LongStay" << static_cast<int>(discountRate_ * 100.0 + 0.5)
            << "%FromDay" << thresholdDay_;
        return oss.str();
    }

    double computeBaseRoomCharge(const Room& room, int days) const override {
        const double rate = room.getBaseRate();
        if (!room.isLongStayDiscountEligible() || days < thresholdDay_) {
            return rate * days;
        }
        const int fullDays = thresholdDay_ - 1;
        const int discountedDays = days - fullDays;
        return fullDays * rate + discountedDays * rate * (1.0 - discountRate_);
    }
};

class SeasonalVipPolicy : public IPricingPolicy {
private:
    double vipDiscountRate_;

public:
    explicit SeasonalVipPolicy(double vipDiscountRate)
        : vipDiscountRate_(vipDiscountRate) {
        if (vipDiscountRate_ < 0.0 || vipDiscountRate_ >= 1.0) {
            throw std::invalid_argument("VIP discount rate must be in [0, 1)");
        }
    }

    std::string getPolicyName() const override {
        std::ostringstream oss;
        oss << "SeasonalVip" << static_cast<int>(vipDiscountRate_ * 100.0 + 0.5) << "%";
        return oss.str();
    }

    double computeBaseRoomCharge(const Room& room, int days) const override {
        return room.getBaseRate() * days * (1.0 - vipDiscountRate_);
    }
};

class RoomA : public Room {
private:
    std::vector<std::unique_ptr<IService>> services_;

public:
    explicit RoomA(std::string roomNumber) : Room(std::move(roomNumber), 300.0) {}

    void addService(std::unique_ptr<IService> service) {
        if (!service) {
            throw std::invalid_argument("Cannot add null service to RoomA");
        }
        services_.push_back(std::move(service));
    }

    std::string getTierName() const override { return "RoomA"; }
    bool isLongStayDiscountEligible() const override { return true; }

    double getServiceFee() const override {
        double total = 0.0;
        for (const auto& s : services_) {
            total += s->getCost();
        }
        return total;
    }

    double calculateRoomFee(int days, const IPricingPolicy& policy) const override {
        return policy.computeBaseRoomCharge(*this, days) + getServiceFee();
    }
};

class RoomB : public Room {
public:
    explicit RoomB(std::string roomNumber) : Room(std::move(roomNumber), 200.0) {}

    std::string getTierName() const override { return "RoomB"; }
    bool isLongStayDiscountEligible() const override { return true; }
};

class RoomC : public Room {
public:
    explicit RoomC(std::string roomNumber) : Room(std::move(roomNumber), 100.0) {}

    std::string getTierName() const override { return "RoomC"; }
    bool isLongStayDiscountEligible() const override { return false; }
};

enum class RoomType { A, B, C };

class RoomFactory {
public:
    static std::unique_ptr<Room> createRoom(RoomType type, const std::string& roomNumber) {
        switch (type) {
            case RoomType::A:
                return std::make_unique<RoomA>(roomNumber);
            case RoomType::B:
                return std::make_unique<RoomB>(roomNumber);
            case RoomType::C:
                return std::make_unique<RoomC>(roomNumber);
        }
        throw std::invalid_argument("Unsupported room type");
    }
};

class Booking {
private:
    std::string bookingId_;
    std::string guestName_;
    int days_;
    std::unique_ptr<Room> room_;
    std::shared_ptr<const IPricingPolicy> policy_;

public:
    Booking(std::string bookingId,
            std::string guestName,
            int days,
            std::unique_ptr<Room> room,
            std::shared_ptr<const IPricingPolicy> policy)
        : bookingId_(std::move(bookingId)),
          guestName_(std::move(guestName)),
          days_(days),
          room_(std::move(room)),
          policy_(std::move(policy)) {
        if (bookingId_.empty() || guestName_.empty()) {
            throw std::invalid_argument("Booking ID and guest name must not be empty");
        }
        if (days_ <= 0) {
            throw std::invalid_argument("Stay duration must be greater than 0 days");
        }
        if (!room_ || !policy_) {
            throw std::invalid_argument("Room and pricing policy must not be null");
        }
    }

    double calculateTotal() const {
        return room_->calculateRoomFee(days_, *policy_);
    }

    friend std::ostream& operator<<(std::ostream& os, const Booking& b) {
        os << std::fixed << std::setprecision(2);
        os << "[" << b.bookingId_ << "] Guest: " << b.guestName_
           << " | " << b.room_->getTierName() << " (" << b.room_->getRoomNumber() << ")"
           << " | Days: " << b.days_
           << " | Policy: " << b.policy_->getPolicyName()
           << " | Services: " << b.room_->getServiceFee() << " USD"
           << " | Total: " << b.calculateTotal() << " USD";
        return os;
    }
};

class HotelManager {
private:
    std::vector<Booking> bookings_;

public:
    void addBooking(Booking booking) {
        bookings_.push_back(std::move(booking));
    }

    double totalRevenue() const {
        double sum = 0.0;
        for (const auto& b : bookings_) {
            sum += b.calculateTotal();
        }
        return sum;
    }

    void printInvoices(std::ostream& os) const {
        for (const auto& b : bookings_) {
            os << b << "\\n";
        }
        os << std::fixed << std::setprecision(2)
           << "Total Hotel Revenue: " << totalRevenue() << " USD\\n";
    }
};

int main() {
    auto longStayPolicy = std::make_shared<LongStayDiscountPolicy>();
    auto vipPolicy = std::make_shared<SeasonalVipPolicy>(0.15);

    auto roomA = RoomFactory::createRoom(RoomType::A, "A-501");
    if (auto* suiteA = dynamic_cast<RoomA*>(roomA.get())) {
        auto wellness = std::make_unique<ServicePackage>("WellnessPack", 0.10);
        wellness->addService(std::make_unique<SingleService>("SpaTherapy", 80.0));
        wellness->addService(std::make_unique<SingleService>("SaunaAccess", 40.0));
        suiteA->addService(std::move(wellness));
        suiteA->addService(std::make_unique<SingleService>("AirportTransfer", 45.0));
    }

    HotelManager hotel;
    hotel.addBooking(Booking("BK-01", "Nguyen Minh An", 12, std::move(roomA), longStayPolicy));
    hotel.addBooking(Booking("BK-02", "Tran Thu Ha", 10,
                             RoomFactory::createRoom(RoomType::B, "B-302"), longStayPolicy));
    hotel.addBooking(Booking("BK-03", "Le Quoc Bao", 15,
                             RoomFactory::createRoom(RoomType::C, "C-105"), longStayPolicy));
    hotel.addBooking(Booking("BK-04", "Pham Gia Huy", 4,
                             RoomFactory::createRoom(RoomType::B, "B-308"), vipPolicy));

    hotel.printInvoices(std::cout);

    try {
        Booking invalid("BK-ERR", "Test Guest", 0,
                        RoomFactory::createRoom(RoomType::C, "C-101"), longStayPolicy);
    } catch (const std::invalid_argument& ex) {
        std::cout << "Caught exception: " << ex.what() << "\\n";
    }

    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Kết quả thực thi đã kiểm chứng thực tế (stdout)',
          language: 'plaintext',
          code: `[BK-01] Guest: Nguyen Minh An | RoomA (A-501) | Days: 12 | Policy: LongStay10%FromDay10 | Services: 153.00 USD | Total: 3663.00 USD
[BK-02] Guest: Tran Thu Ha | RoomB (B-302) | Days: 10 | Policy: LongStay10%FromDay10 | Services: 0.00 USD | Total: 1980.00 USD
[BK-03] Guest: Le Quoc Bao | RoomC (C-105) | Days: 15 | Policy: LongStay10%FromDay10 | Services: 0.00 USD | Total: 1500.00 USD
[BK-04] Guest: Pham Gia Huy | RoomB (B-308) | Days: 4 | Policy: SeasonalVip15% | Services: 0.00 USD | Total: 680.00 USD
Total Hotel Revenue: 7823.00 USD
Caught exception: Stay duration must be greater than 0 days`,
        },
      ],
      pitfalls: [
        'Nạp chồng `operator<<` là hàm thành viên bên trong `Booking` thay vì `friend` toàn cục: sẽ buộc phải viết cú pháp ngược `booking << std::cout` thay vì `std::cout << booking`!',
        'Quên khai báo trước `class Room;` trước `IPricingPolicy`, hoặc viết `std::cout << b` mà quên trả về `return os;` (làm hỏng chuỗi toán tử `std::cout << b1 << "\\n";`).',
        'Trong `HotelManager::addBooking(Booking booking)`, gọi `bookings_.push_back(booking)` không có `std::move`: sẽ báo lỗi biên dịch vì `Booking` chứa `std::unique_ptr<Room>` (chỉ hỗ trợ move, không hỗ trợ copy).',
      ],
      relatedTopicId: 'CSC10003-c6-t2',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #03 · Câu 3 (g++ verified)',
    },
  ],
};
