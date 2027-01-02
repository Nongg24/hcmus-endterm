import type { MockExam } from '../../../types/exam';

export const csc10003Exam2026_1: MockExam = {
  id: 'mock-CSC10003-2026-1',
  subjectCode: 'CSC10003',
  title:
    'Đề luyện chuẩn CK 2026–2027 #01 — Hệ thống Quản lý Đơn hàng & Combo Thương mại Điện tử',
  subtitle:
    '3 câu tự luận thống nhất (4.0 + 2.0 + 4.0 = 10.0 điểm) · 100 phút · Không tài liệu · Composite, Strategy & Singleton',
  yearLabel: 'Đề luyện chuẩn CK 2026–2027 · Đề #01',
  format: 'written',
  durationMinutes: 100,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    '**Cấu trúc chuẩn Đề thi Cuối kỳ CSC10003 năm học 2026–2027 (Thông báo Thầy Trần Duy Thảo, 31/12/2026):** Đề xoay quanh **01 bài toán thực tế thống nhất** gồm đúng **3 câu tự luận** (`4.0 + 2.0 + 4.0 = 10.0` điểm).',
    '**Thời gian làm bài:** `100` phút. **Tài liệu:** **KHÔNG** được sử dụng tài liệu dưới mọi hình thức.',
    '**Câu 1 (4.0 điểm) — Phân tích & Thiết kế:** Trình bày rõ lớp/giao diện, thuộc tính, phương thức (`+ / - / #`), bội số (multiplicity) và đúng ký hiệu quan hệ UML (`--|>`, `..|>`, `*--`, `o--`, `-->`, `..>`), kèm giải thích mẫu thiết kế và khả năng mở rộng theo SOLID.',
    '**Câu 2 (2.0 điểm) — Lý thuyết gắn thiết kế:** Mọi luận điểm lý thuyết OOP C++ **bắt buộc dẫn chứng trực tiếp bằng tên lớp, thuộc tính, phương thức từ sơ đồ Câu 1 của bạn**; trả lời chung chung sách giáo khoa không có ánh xạ sẽ bị trừ tối thiểu 50% điểm ý.',
    '**Câu 3 (4.0 điểm) — Cài đặt C++17:** Cài đặt nhất quán với thiết kế Câu 1; chú trọng `virtual ~`, `override`, `const`, quản lý bộ nhớ an toàn không rò rỉ (smart pointers / RAII), kiểm tra dữ liệu đầu vào bằng ngoại lệ và hàm `main()` kiểm thử rõ ràng.',
  ],
  questions: [
    // =========================================================================
    // CÂU 1 (4.0 điểm) — Phân tích và thiết kế UML + Khả năng mở rộng
    // =========================================================================
    {
      id: 'csc10003-2026-1-q1',
      number: 1,
      section: 'Câu 1 (4.0 điểm) — Phân tích và thiết kế hệ thống (UML & Khả năng mở rộng)',
      kind: 'written',
      points: 4.0,
      prompt: [
        'Một cửa hàng bán lẻ thương mại điện tử cần xây dựng phân hệ **Quản lý Đơn hàng & Combo Quà tặng** với các yêu cầu nghiệp vụ sau:',
        '',
        '1. **Sản phẩm đơn lẻ và Combo lồng nhau:** Cửa hàng kinh doanh các sản phẩm đơn lẻ (`SingleProduct`, có mã SKU, tên, đơn giá bán ' +
          String.raw`$\ge 0$` +
          ') và các **Combo / Hộp quà** (`ProductCombo`, có mã SKU, tên, tỷ lệ ưu đãi combo mặc định ' +
          String.raw`$5\%$` +
          '). Một `ProductCombo` có thể chứa nhiều sản phẩm đơn lẻ lẫn các `ProductCombo` con ở nhiều cấp lồng nhau. Giá của một combo bằng tổng giá của tất cả các thành phần bên trong sau khi trừ ưu đãi combo ' +
          String.raw`$r$` +
          ' (mặc định ' +
          String.raw`$r = 5\%$` +
          ', tức nhân hệ số ' +
          String.raw`$1 - r = 0.95$` +
          ').',
        '2. **Đơn hàng & Ảnh chụp giá (`Snapshot`):** Mỗi đơn hàng (`Order`) gồm nhiều dòng chi tiết (`OrderItem`), mỗi dòng ghi nhận một mặt hàng (đơn lẻ hoặc combo), số lượng mua (' +
          String.raw`$> 0$` +
          ') và **đơn giá chốt tại thời điểm đặt hàng** (`unitPriceSnapshot`) sao cho nếu cửa hàng điều chỉnh giá niêm yết của sản phẩm về sau thì tổng tiền của đơn hàng đã lập vẫn giữ nguyên không đổi.',
        '3. **Cấp mã đơn hàng duy nhất toàn cục:** Hệ thống chỉ được tồn tại duy nhất một bộ cấp mã đơn hàng (`OrderIdGenerator`) sinh mã tăng dần dạng `ORD-0001`, `ORD-0002`, ... dùng chung cho mọi đơn hàng.',
        '4. **Chính sách khuyến mãi linh hoạt theo đơn hàng:** Khi thanh toán, đơn hàng có thể áp dụng và thay đổi linh hoạt chiến lược khuyến mãi tại thời điểm chạy (runtime), trước mắt gồm 3 loại: (i) không giảm giá (`NoDiscount`), (ii) giảm theo phần trăm trên tạm tính (`PercentageDiscount`), và (iii) giảm số tiền cố định nếu tạm tính đạt ngưỡng tối thiểu (`ThresholdFlatDiscount`, số tiền giảm không vượt quá tạm tính).',
        '',
        '**Yêu cầu:**',
        '- **(a) (2.5 điểm):** Phân tích bài toán và vẽ **Sơ đồ lớp UML (Class Diagram)** đầy đủ cho hệ thống trên. Thể hiện rõ tên lớp/giao diện (`<<interface>>`, `<<singleton>>`), thuộc tính, phương thức chính, phạm vi truy cập (`+ / - / #`), bội số (multiplicity) và loại quan hệ chính xác (`..|>`, `*--`, `o--`, `-->`, `..>`).',
        '- **(b) (1.5 điểm):** Giải thích lý do lựa chọn từng **Design Pattern** (**Composite**, **Strategy**, **Singleton**) và chứng minh **khả năng mở rộng** theo các nguyên lý **SOLID (SRP, OCP, DIP)** trong hai kịch bản sau: (1) cửa hàng bổ sung chương trình khuyến mãi mới `VipTierDiscount`; (2) cửa hàng bán thêm loại sản phẩm số `DigitalProduct` (có thêm phí bản quyền).',
      ].join('\n'),
      promptTable: {
        headers: ['Thành phần nghiệp vụ', 'Quy tắc cốt lõi cần mô hình hóa', 'Mẫu thiết kế / Quan hệ gợi ý'],
        rows: [
          ['`SingleProduct` & `ProductCombo`', 'Combo lồng nhiều cấp, giảm mặc định `5%` trên tổng giá các phần tử con', 'Composite (`IProduct`)'],
          ['`Order` & `OrderItem`', 'Dòng hàng sống cùng đơn hàng, chụp `unitPriceSnapshot` lúc mua', 'Composition (`*--`) & Aggregation (`o--`)'],
          ['Chính sách khuyến mãi', 'Đổi linh hoạt lúc runtime: `NoDiscount`, `%`, giảm thẳng theo ngưỡng', 'Strategy (`IDiscountStrategy`)'],
          ['Bộ cấp mã `ORD-0001`', 'Duy nhất toàn hệ thống, không cho sao chép, truy cập toàn cục', 'Singleton (`OrderIdGenerator`)'],
        ],
      },
      rubricSteps: [
        {
          id: 'r1',
          label: 'Xác định đúng cấu trúc Composite (`IProduct`, `SingleProduct`, `ProductCombo`) kèm đầy đủ thuộc tính, phương thức và phạm vi `+ / - / #`',
          points: 0.75,
        },
        {
          id: 'r2',
          label: 'Xác định đúng họ Strategy (`IDiscountStrategy`, `NoDiscount`, `PercentageDiscount`, `ThresholdFlatDiscount`) và Singleton (`OrderIdGenerator` có constructor `private` + `getInstance()` `static`)',
          points: 0.75,
        },
        {
          id: 'r3',
          label: 'Thiết kế chuẩn `Order` và `OrderItem` (có `unitPriceSnapshot`, `quantity`, hàm tính tạm tính / giảm giá / thành tiền)',
          points: 0.5,
        },
        {
          id: 'r4',
          label: 'Vẽ đúng ký hiệu quan hệ UML và bội số: `..|>` (Realization), `Order "1" *-- "1..*" OrderItem`, `OrderItem "0..*" o-- "1" IProduct`, `ProductCombo "1" o-- "0..*" IProduct`, `Order --> IDiscountStrategy`, `Order ..> OrderIdGenerator`',
          points: 0.5,
        },
        {
          id: 'r5',
          label: 'Giải thích rõ vai trò 3 mẫu thiết kế (Composite xử lý cây đồng nhất, Strategy tách thuật toán giảm giá, Singleton đảm bảo mã đơn duy nhất)',
          points: 0.75,
        },
        {
          id: 'r6',
          label: 'Phân tích thuyết phục khả năng mở rộng theo SOLID (SRP, OCP, DIP) cho 2 kịch bản thêm `VipTierDiscount` và `DigitalProduct` mà không sửa lớp `Order`',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Tách ngay 4 trục trách nhiệm độc lập (SRP): (1) Cấu trúc sản phẩm/combo lồng nhau → **Composite**; (2) Chính sách khuyến mãi đổi lúc runtime → **Strategy**; (3) Cấp mã đơn hàng duy nhất → **Singleton**; (4) Chốt hóa đơn & dòng hàng → `Order *-- OrderItem`.',
        'Kiểm tra kỹ bản chất quan hệ sở hữu: `OrderItem` không tồn tại độc lập ngoài `Order` → **Composition (`*--`)**; ngược lại `IProduct` nằm trong danh mục hàng dùng chung cho nhiều đơn hàng/combo → **Aggregation (`o--`)**.',
        'Đảm bảo `Order` và `OrderItem` chỉ phụ thuộc vào giao diện trừu tượng `IProduct` và `IDiscountStrategy` (nguyên lý **DIP**), từ đó tự động đạt **OCP** khi thêm sản phẩm hoặc khuyến mãi mới.',
      ],
      solutionSteps: [
        {
          type: 'diagram',
          title: 'Sơ đồ lớp UML (Class Diagram) — Hệ thống Quản lý Đơn hàng & Combo',
          mermaid: `classDiagram
    class IProduct {
        <<interface>>
        +getSku() string*
        +getName() string*
        +getPrice() double*
        +getDescription() string*
    }
    class SingleProduct {
        -sku: string
        -name: string
        -unitPrice: double
        +SingleProduct(sku, name, unitPrice)
        +getSku() string
        +getName() string
        +getPrice() double
        +setUnitPrice(newPrice: double) void
        +getDescription() string
    }
    class ProductCombo {
        -sku: string
        -name: string
        -comboDiscountRate: double
        -items: vector~IProduct~
        +ProductCombo(sku, name, rate)
        +addItem(item: IProduct) void
        +getPrice() double
        +getDescription() string
    }
    class IDiscountStrategy {
        <<interface>>
        +getName() string*
        +calculateDiscount(subtotal: double) double*
    }
    class NoDiscount {
        +getName() string
        +calculateDiscount(subtotal: double) double
    }
    class PercentageDiscount {
        -percent: double
        +PercentageDiscount(percent: double)
        +getName() string
        +calculateDiscount(subtotal: double) double
    }
    class ThresholdFlatDiscount {
        -minThreshold: double
        -flatAmount: double
        +ThresholdFlatDiscount(threshold, amount)
        +getName() string
        +calculateDiscount(subtotal: double) double
    }
    class OrderIdGenerator {
        <<singleton>>
        -counter: int
        -OrderIdGenerator()
        +getInstance() OrderIdGenerator$
        +nextId() string
    }
    class OrderItem {
        -product: IProduct
        -quantity: int
        -unitPriceSnapshot: double
        +OrderItem(product, quantity)
        +getQuantity() int
        +getUnitPriceSnapshot() double
        +getLineTotal() double
    }
    class Order {
        -orderId: string
        -items: vector~OrderItem~
        -strategy: IDiscountStrategy
        +Order(strategy)
        +addItem(product, quantity) void
        +setDiscountStrategy(strategy) void
        +calculateSubtotal() double
        +calculateDiscount() double
        +calculateFinalTotal() double
    }

    SingleProduct ..|> IProduct
    ProductCombo ..|> IProduct
    ProductCombo "1" o-- "0..*" IProduct : contains
    NoDiscount ..|> IDiscountStrategy
    PercentageDiscount ..|> IDiscountStrategy
    ThresholdFlatDiscount ..|> IDiscountStrategy
    Order "1" *-- "1..*" OrderItem : owns
    OrderItem "0..*" o-- "1" IProduct : references
    Order "1" --> "1" IDiscountStrategy : applies
    Order ..> OrderIdGenerator : gets ID`,
        },
        {
          type: 'formula',
          title: 'Công thức nghiệp vụ tính giá Combo và Tổng thanh toán Đơn hàng',
          formula: String.raw`\begin{aligned}
P_{\text{combo}} &= (1 - r) \sum_{k=1}^{m} P_k, \qquad 0 \le r < 1 \quad (\text{default } r = 0.05) \\
\text{subtotal} &= \sum_{j=1}^{n} \text{unitPriceSnapshot}_j \times q_j \\
\text{finalTotal} &= \max\!\big(0,\; \text{subtotal} - \min(\text{subtotal},\; D(\text{subtotal}))\big)
\end{aligned}`,
          condition: String.raw`$P_k$ được gọi đệ quy đa hình qua ` + '`IProduct::getPrice()`' + String.raw`; $D(\cdot)$ do đối tượng ` + '`IDiscountStrategy`' + String.raw` cung cấp.`,
        },
        {
          type: 'table',
          title: 'Phân rã trách nhiệm các lớp & vai trò Design Patterns',
          headers: ['Mẫu thiết kế', 'Các lớp tham gia', 'Vấn đề giải quyết trong hệ thống'],
          rows: [
            [
              '**Composite**',
              '`IProduct` (Component), `SingleProduct` (Leaf), `ProductCombo` (Composite)',
              'Cho phép `OrderItem` và `ProductCombo` làm việc đồng nhất với cả sản phẩm đơn lẫn combo lồng nhiều cấp qua đúng một hàm `getPrice()` mà không cần `if/else` hay `dynamic_cast`.',
            ],
            [
              '**Strategy**',
              '`IDiscountStrategy`, `NoDiscount`, `PercentageDiscount`, `ThresholdFlatDiscount`',
              'Đóng gói mỗi thuật toán giảm giá thành một lớp riêng và tiêm vào `Order`; cho phép đổi khuyến mãi lúc runtime qua `setDiscountStrategy()` và triệt tiêu chuỗi `switch/case` trong `Order`.',
            ],
            [
              '**Singleton**',
              '`OrderIdGenerator` (private constructor, xóa copy/assign, `static getInstance()`)',
              'Đảm bảo toàn chương trình chỉ có một bộ đếm `counter_` duy nhất, tránh tạo hai đơn hàng trùng mã `ORD-0001`.',
            ],
          ],
        },
        {
          type: 'bullets',
          title: 'Chứng minh khả năng mở rộng theo SOLID (SRP, OCP, DIP)',
          items: [
            '**Single Responsibility Principle (SRP):** `ProductCombo` chỉ lo tính giá tổ hợp sản phẩm; `OrderIdGenerator` chỉ lo cấp mã; `IDiscountStrategy` chỉ lo tính chiết khấu; `Order` chỉ điều phối danh sách `OrderItem` và ủy quyền tính giảm giá.',
            '**Open/Closed Principle (OCP) & Dependency Inversion Principle (DIP):** Lớp cấp cao `Order` chỉ phụ thuộc vào trừu tượng `IProduct` và `IDiscountStrategy`, không phụ thuộc lớp cụ thể.',
            '**Kịch bản mở rộng 1 — Thêm `VipTierDiscount`:** Chỉ cần tạo lớp mới `class VipTierDiscount : public IDiscountStrategy` và cài `calculateDiscount(double subtotal) const override`, rồi truyền vào `order.setDiscountStrategy(...)`. **Không sửa bất kỳ dòng mã nào trong `Order`, `OrderItem` hay các chiến lược cũ.**',
            '**Kịch bản mở rộng 2 — Thêm `DigitalProduct` (sản phẩm số có phí bản quyền):** Tạo lớp `class DigitalProduct : public IProduct` lưu thêm `licenseFee_` và trả `basePrice_ + licenseFee_` trong `getPrice()`. Nhờ Composite + DIP, `DigitalProduct` lập tức có thể đưa vào cả `Order::addItem()` lẫn bên trong `ProductCombo::addItem()` mà **không sửa `Order` hay `ProductCombo`**.',
          ],
        },
      ],
      pitfalls: [
        'Nhầm quan hệ `OrderItem` với `IProduct` thành Composition (`*--`): nếu hủy một `Order` mà xóa luôn sản phẩm gốc trong kho thì các đơn hàng khác sẽ trỏ vào vùng nhớ đã giải phóng (dangling pointer)!',
        'Đưa biến `discountType` kiểu `enum` và lệnh `switch/case` vào `Order::calculateFinalTotal()`: vi phạm trực tiếp OCP mỗi khi thêm khuyến mãi mới.',
        'Quên xóa Copy Constructor và Copy Assignment (`= delete`) trên `OrderIdGenerator` Singleton, khiến lập trình viên có thể vô tình sao chép `OrderIdGenerator g2 = OrderIdGenerator::getInstance();` tạo ra hai bộ đếm trùng mã.',
      ],
      relatedTopicId: 'CSC10003-c3-t2',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #01 · Câu 1 (Composite Slide 9)',
    },

    // =========================================================================
    // CÂU 2 (2.0 điểm) — Lý thuyết OOP C++ gắn trực tiếp với thiết kế Câu 1
    // =========================================================================
    {
      id: 'csc10003-2026-1-q2',
      number: 2,
      section: 'Câu 2 (2.0 điểm) — Lý thuyết OOP C++ gắn với thiết kế của bạn',
      kind: 'written',
      points: 2.0,
      prompt: [
        'Dựa trực tiếp trên các lớp, thuộc tính và phương thức bạn đã thiết kế ở **Câu 1**, hãy phân tích và trả lời hai câu hỏi lý thuyết sau:',
        '',
        '- **(a) (1.0 điểm):** Phân biệt quan hệ **Composition (`Order *-- OrderItem`)** và **Aggregation (`OrderItem o-- IProduct`)** trong chính thiết kế của bạn về: (i) sự phụ thuộc vòng đời đối tượng, (ii) cách chọn kiểu lưu trữ dữ liệu tương ứng trong C++ (`std::vector<OrderItem>` theo giá trị so với `std::shared_ptr<const IProduct>` / con trỏ không sở hữu độc quyền), và (iii) giải thích vì sao `OrderItem` phải lưu thêm thuộc tính `unitPriceSnapshot` thay vì luôn gọi `product->getPrice()` mỗi khi tính lại hóa đơn.',
        '- **(b) (1.0 điểm):** Giải thích vai trò bắt buộc của **Virtual Destructor (`virtual ~IProduct() = default;`)** khi giải phóng một cây `ProductCombo`. Đồng thời giải thích điều gì xảy ra nếu trong `ProductCombo` ta khai báo `std::vector<IProduct> items_` thay vì `std::vector<std::shared_ptr<IProduct>>` (hoặc `std::vector<IProduct*>` / `std::vector<std::unique_ptr<IProduct>>`) — làm rõ khái niệm **Abstract Class**, **Object Slicing** và cơ chế **`vptr`/`vtable`**.',
      ].join('\n'),
      rubricSteps: [
        {
          id: 'r1',
          label: 'Ý (a1): Phân biệt chính xác vòng đời & quyền sở hữu giữa Composition (`Order *-- OrderItem`) và Aggregation (`OrderItem o-- IProduct`) gắn với đúng kiểu lưu trữ C++',
          points: 0.5,
        },
        {
          id: 'r2',
          label: 'Ý (a2): Giải thích rõ vai trò của `unitPriceSnapshot` trong `OrderItem` để bảo toàn bất biến lịch sử giá khi `SingleProduct::setUnitPrice()` thay đổi về sau',
          points: 0.5,
        },
        {
          id: 'r3',
          label: 'Ý (b1): Giải thích đúng cơ chế `virtual ~IProduct()` khi hủy đa hình qua con trỏ lớp cơ sở và hậu quả Undefined Behavior / Memory Leak của `ProductCombo::items_` nếu thiếu `virtual`',
          points: 0.5,
        },
        {
          id: 'r4',
          label: 'Ý (b2): Giải thích đủ 3 ý khi dùng `vector<IProduct>`: lỗi biên dịch không thể khởi tạo Abstract Class (`= 0`), hiện tượng Object Slicing (nếu lớp cha không thuần ảo) và lý do đa hình động cần con trỏ/tham chiếu để tra `vptr`/`vtable`',
          points: 0.5,
        },
      ],
      thinkingSteps: [
        'Luôn neo từng khái niệm lý thuyết vào tên lớp cụ thể ở Câu 1: `Order`, `OrderItem`, `IProduct`, `SingleProduct`, `ProductCombo`, `unitPriceSnapshot`, `items_`, `getPrice()`.',
        'Ở ý (a), so sánh bảng 2 cột Composition vs Aggregation sẽ rõ ràng, súc tích và ăn trọn điểm.',
        'Ở ý (b), nhớ tách hai tình huống của `vector<IProduct>`: (1) `IProduct` có hàm thuần ảo `= 0` → lỗi biên dịch ngay vì Abstract Class không tạo được đối tượng giá trị; (2) kể cả nếu bỏ `= 0`, lưu theo giá trị vẫn gây **Object Slicing** làm mất `items_` của `ProductCombo` và cố định `vptr` vào `vtable` của lớp cha.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Ý (a) — So sánh Composition (`Order *-- OrderItem`) và Aggregation (`OrderItem o-- IProduct`)',
          headers: ['Tiêu chí', 'Composition: `Order *-- OrderItem`', 'Aggregation: `OrderItem o-- IProduct`'],
          rows: [
            [
              'Quan hệ vòng đời',
              '**Gắn chặt (Whole owns Part):** `OrderItem` được tạo ra trong `Order::addItem()` và bị hủy ngay lập tức khi đối tượng `Order` bị hủy.',
              '**Độc lập (Shared reference):** `SingleProduct` / `ProductCombo` thuộc danh mục cửa hàng, tồn tại trước khi lập đơn và vẫn sống sau khi `Order` kết thúc.',
            ],
            [
              'Quyền chia sẻ',
              'Độc quyền: một dòng `OrderItem` chỉ thuộc về duy nhất 1 `Order`.',
              'Dùng chung: một `SingleProduct` (ví dụ `Gaming Mouse`) có thể xuất hiện trong nhiều `OrderItem` và nhiều `ProductCombo` cùng lúc.',
            ],
            [
              'Biểu diễn trong C++17',
              'Lưu trực tiếp theo giá trị `std::vector<OrderItem> items_;` (hoặc `std::unique_ptr<OrderItem>`), tự động thu hồi khi `~Order()` chạy.',
              'Lưu qua `std::shared_ptr<const IProduct> product_;` (hoặc `const IProduct*` không gọi `delete`), không hủy sản phẩm gốc khi một đơn hàng bị xóa.',
            ],
          ],
        },
        {
          type: 'text',
          title: 'Ý (a) — Tại sao `OrderItem` phải chụp giá `unitPriceSnapshot`?',
          content:
            'Vì `OrderItem` chỉ tham chiếu (`o--`) tới `IProduct` dùng chung của danh mục cửa hàng. Nếu hôm nay khách mua `Gaming Mouse` giá `800,000 VND`, nhưng ngày mai quản trị viên gọi `mouse->setUnitPrice(950000)` để tăng giá niêm yết, thì việc gọi lại `product_->getPrice()` sẽ làm **sai lệch toàn bộ hóa đơn lịch sử và doanh thu kế toán**. Lưu `unitPriceSnapshot_ = product_->getPrice()` ngay trong constructor `OrderItem` đảm bảo tính bất biến của chứng từ giao dịch.',
        },
        {
          type: 'bullets',
          title: 'Ý (b) — Vai trò `virtual ~IProduct()` và lý do không thể dùng `std::vector<IProduct>`',
          items: [
            '**1. Vai trò bắt buộc của `virtual ~IProduct() = default;`:** Khi một `ProductCombo` hay con trỏ đa hình `IProduct*` bị giải phóng (ví dụ khi `std::unique_ptr<IProduct>` hết scope hoặc `delete ptr` trên con trỏ kiểu `IProduct*`), nhờ hàm hủy là `virtual`, C++ tra `vtable` qua `vptr` của đối tượng thực tế để gọi **`~ProductCombo()`** trước (tự động giải phóng vector `items_` và đệ quy hủy các phần tử con) rồi mới gọi `~IProduct()`. Nếu thiếu `virtual`, `delete basePtr` rơi vào **Undefined Behavior**, chỉ gọi `~IProduct()` và bỏ qua `~ProductCombo()`, gây **rò rỉ bộ nhớ (memory leak)** toàn bộ vùng nhớ động của `std::vector` và các thành phần con.',
            '**2. Lỗi biên dịch nếu khai báo `std::vector<IProduct>`:** Vì `IProduct` chứa các hàm thuần ảo (`virtual double getPrice() const = 0;`), nó là **Abstract Class** (lớp trừu tượng) không thể khởi tạo trực tiếp thực thể theo giá trị; trình biên dịch sẽ báo lỗi ngay lập tức khi cấp phát bộ đệm phần tử kiểu `IProduct`.',
            '**3. Hiện tượng Object Slicing & cơ chế `vptr`/`vtable`:** Giả sử ta bỏ `= 0` để `IProduct` trở thành lớp cụ thể, thì khi đẩy một `ProductCombo` vào `std::vector<IProduct>` theo giá trị, C++ chỉ sao chép phần dữ liệu thuộc lớp `IProduct` và **cắt bỏ hoàn toàn (slice)** các thành viên riêng của `ProductCombo` (`comboDiscountRate_`, `items_`). Đồng thời, `vptr` của bản sao bị đặt cứng trỏ về `vtable` của lớp cha `IProduct`, khiến đa hình động hoàn toàn bị vô hiệu hóa. Do đó, trong C++, muốn kích hoạt **Dynamic Binding** qua `vptr`/`vtable` cho `getPrice()`, container bắt buộc phải lưu **con trỏ** (`std::shared_ptr<IProduct>`, `std::unique_ptr<IProduct>`, hoặc `IProduct*`).',
          ],
        },
      ],
      pitfalls: [
        'Chỉ định nghĩa Composition/Aggregation chung chung kiểu "Xe – Bánh xe" mà không nhắc tới `Order`, `OrderItem`, `IProduct`, `unitPriceSnapshot` từ Câu 1.',
        'Quên nêu lỗi **không thể khởi tạo Abstract Class** khi phân tích `std::vector<IProduct>` mà chỉ nói mỗi Object Slicing (nêu đủ cả hai trường hợp mới đạt điểm tối đa).',
      ],
      relatedTopicId: 'CSC10003-c5-t1',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #01 · Câu 2',
    },

    // =========================================================================
    // CÂU 3 (4.0 điểm) — Cài đặt C++17 đầy đủ + main() kiểm thử (g++ verified)
    // =========================================================================
    {
      id: 'csc10003-2026-1-q3',
      number: 3,
      section: 'Câu 3 (4.0 điểm) — Cài đặt bằng C++17 các chức năng cốt lõi từ thiết kế Câu 1',
      kind: 'written',
      points: 4.0,
      prompt: [
        'Dựa trên thiết kế ở **Câu 1**, hãy viết chương trình **C++17** hoàn chỉnh cài đặt hệ thống Quản lý Đơn hàng & Combo với các yêu cầu cụ thể sau:',
        '',
        '1. Cài đặt giao diện `IProduct` (`virtual ~IProduct() = default;`, các hàm thuần ảo `const`), lớp `SingleProduct` (có `setUnitPrice`) và lớp `ProductCombo` (mặc định giảm `5%`, hỗ trợ lồng nhiều cấp combo, kiểm tra chống con trỏ rỗng và tự chứa chính nó).',
        '2. Cài đặt họ Strategy gồm `IDiscountStrategy`, `NoDiscount`, `PercentageDiscount` và `ThresholdFlatDiscount` (kiểm tra tham số hợp lệ, số tiền giảm không vượt quá tạm tính).',
        '3. Cài đặt **Singleton `OrderIdGenerator`** (chống sao chép, sinh mã tuần tự `ORD-0001`, `ORD-0002`, ...), lớp `OrderItem` (chụp `unitPriceSnapshot`, ném `std::invalid_argument` nếu `quantity <= 0` hoặc `product == nullptr`) và lớp `Order` (`addItem`, `setDiscountStrategy`, `calculateSubtotal`, `calculateDiscount`, `calculateFinalTotal`, `printSummary`).',
        '4. Viết hàm `main()` kiểm thử đầy đủ:',
        '   - Tạo 4 sản phẩm đơn (`Laptop Pro 14`: `18,000,000 VND`, `Gaming Mouse`: `800,000 VND`, `Mechanical Keyboard`: `1,200,000 VND`, `Laptop Backpack`: `1,000,000 VND`), dựng combo con `Gear Combo` (`Mouse + Keyboard`, giảm `5%`) và combo cha lồng combo con `Student Bundle` (`Laptop + Gear Combo + Backpack`, giảm `5%`).',
        '   - Lập đơn hàng `order1` (`1 x Student Bundle` + `2 x Gaming Mouse`), kiểm chứng đổi chiến lược khuyến mãi tại runtime (`NoDiscount` → `PercentageDiscount(10%)` → `ThresholdFlatDiscount(20,000,000; 1,500,000)`).',
        '   - Thay đổi giá niêm yết của `Gaming Mouse` lên `950,000 VND` và kiểm chứng `order1.calculateSubtotal()` không đổi nhờ `unitPriceSnapshot`.',
        '   - Tạo thêm `order2` kiểm chứng `OrderIdGenerator` trả `ORD-0002`, và dùng `try/catch (const std::invalid_argument&)` bắt lỗi khi truyền đơn giá âm hoặc số lượng `<= 0`.',
      ].join('\n'),
      rubricSteps: [
        {
          id: 'r1',
          label: 'Khai báo chuẩn `IProduct` (có `virtual ~IProduct() = default;`, hàm thuần ảo `const`) và cài đặt đúng `SingleProduct` (kèm kiểm tra `unitPrice >= 0` ném `std::invalid_argument`)',
          points: 0.5,
        },
        {
          id: 'r2',
          label: 'Cài đặt đúng Composite `ProductCombo` (lưu `vector<shared_ptr<IProduct>>`, tính giá đệ quy giảm `5%`, kiểm tra null & tự chứa)',
          points: 0.75,
        },
        {
          id: 'r3',
          label: 'Cài đặt đầy đủ họ Strategy `IDiscountStrategy`, `NoDiscount`, `PercentageDiscount`, `ThresholdFlatDiscount` (kiểm tra biên tham số, dùng `override` & `const`)',
          points: 0.75,
        },
        {
          id: 'r4',
          label: 'Cài đặt chuẩn Meyers Singleton `OrderIdGenerator` (`private` ctor, xóa copy/assign, sinh mã `ORD-0001`...)',
          points: 0.5,
        },
        {
          id: 'r5',
          label: 'Cài đặt `OrderItem` (lưu `unitPriceSnapshot`, kiểm tra `quantity > 0`) và `Order` (`calculateSubtotal`, `calculateDiscount`, `calculateFinalTotal`, đổi strategy lúc runtime)',
          points: 0.75,
        },
        {
          id: 'r6',
          label: 'Hàm `main()` kiểm thử đủ 5 kịch bản (combo lồng nhau, đổi strategy runtime, bất biến snapshot, Singleton ID thứ 2, `try/catch` ngoại lệ) — biên dịch sạch C++17 không memory leak',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Dùng `std::shared_ptr<IProduct>` cho cây sản phẩm/combo vì cùng một `SingleProduct` (như `mouse`) vừa nằm trong `Gear Combo` vừa được mua lẻ trong `OrderItem` → mô hình hóa đúng Aggregation và giải phóng tự động bằng RAII.',
        'Dùng `std::unique_ptr<IDiscountStrategy>` trong `Order` để mỗi đơn hàng sở hữu độc quyền chiến lược hiện hành và thay thế an toàn bằng `std::move`.',
        'Kiểm tra tính toán tay trước khi chạy: `GearCombo = (800,000 + 1,200,000) * 0.95 = 1,900,000`; `StudentBundle = (18,000,000 + 1,900,000 + 1,000,000) * 0.95 = 19,855,000`; `Subtotal = 19,855,000 + 2 * 800,000 = 21,455,000 VND`.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Mã nguồn C++17 hoàn chỉnh (đã biên dịch & kiểm chứng sạch bằng g++ -std=c++17 -Wall -Wextra)',
          language: 'cpp',
          code: `#include <algorithm>
#include <iomanip>
#include <iostream>
#include <memory>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>

class IProduct {
public:
    virtual ~IProduct() = default;
    virtual std::string getSku() const = 0;
    virtual std::string getName() const = 0;
    virtual double getPrice() const = 0;
    virtual std::string getDescription() const = 0;
};

class SingleProduct : public IProduct {
private:
    std::string sku_;
    std::string name_;
    double unitPrice_;

public:
    SingleProduct(std::string sku, std::string name, double unitPrice)
        : sku_(std::move(sku)), name_(std::move(name)), unitPrice_(unitPrice) {
        if (sku_.empty() || name_.empty()) {
            throw std::invalid_argument("SKU and product name must not be empty");
        }
        if (unitPrice_ < 0.0) {
            throw std::invalid_argument("Unit price must be non-negative");
        }
    }

    std::string getSku() const override { return sku_; }
    std::string getName() const override { return name_; }
    double getPrice() const override { return unitPrice_; }

    void setUnitPrice(double newPrice) {
        if (newPrice < 0.0) {
            throw std::invalid_argument("Unit price must be non-negative");
        }
        unitPrice_ = newPrice;
    }

    std::string getDescription() const override {
        return "[Single] " + sku_ + " - " + name_;
    }
};

class ProductCombo : public IProduct {
private:
    std::string sku_;
    std::string name_;
    double comboDiscountRate_;
    std::vector<std::shared_ptr<IProduct>> items_;

public:
    ProductCombo(std::string sku, std::string name, double comboDiscountRate = 0.05)
        : sku_(std::move(sku)), name_(std::move(name)), comboDiscountRate_(comboDiscountRate) {
        if (sku_.empty() || name_.empty()) {
            throw std::invalid_argument("Combo SKU and name must not be empty");
        }
        if (comboDiscountRate_ < 0.0 || comboDiscountRate_ >= 1.0) {
            throw std::invalid_argument("Combo discount rate must be in [0, 1)");
        }
    }

    void addItem(const std::shared_ptr<IProduct>& item) {
        if (!item) {
            throw std::invalid_argument("Cannot add null product to combo");
        }
        if (item.get() == this) {
            throw std::invalid_argument("Combo cannot contain itself");
        }
        items_.push_back(item);
    }

    std::string getSku() const override { return sku_; }
    std::string getName() const override { return name_; }

    double getPrice() const override {
        double rawSum = 0.0;
        for (const auto& item : items_) {
            rawSum += item->getPrice();
        }
        return rawSum * (1.0 - comboDiscountRate_);
    }

    std::string getDescription() const override {
        std::ostringstream oss;
        oss << "[Combo -" << static_cast<int>(comboDiscountRate_ * 100)
            << "%] " << sku_ << " - " << name_ << " (" << items_.size() << " items)";
        return oss.str();
    }
};

class IDiscountStrategy {
public:
    virtual ~IDiscountStrategy() = default;
    virtual std::string getName() const = 0;
    virtual double calculateDiscount(double subtotal) const = 0;
};

class NoDiscount : public IDiscountStrategy {
public:
    std::string getName() const override { return "NoDiscount"; }
    double calculateDiscount(double) const override { return 0.0; }
};

class PercentageDiscount : public IDiscountStrategy {
private:
    double percent_;

public:
    explicit PercentageDiscount(double percent) : percent_(percent) {
        if (percent_ < 0.0 || percent_ > 100.0) {
            throw std::invalid_argument("Discount percent must be in [0, 100]");
        }
    }

    std::string getName() const override {
        std::ostringstream oss;
        oss << "PercentageDiscount(" << static_cast<int>(percent_) << "%)";
        return oss.str();
    }

    double calculateDiscount(double subtotal) const override {
        return subtotal * (percent_ / 100.0);
    }
};

class ThresholdFlatDiscount : public IDiscountStrategy {
private:
    double minThreshold_;
    double flatAmount_;

public:
    ThresholdFlatDiscount(double minThreshold, double flatAmount)
        : minThreshold_(minThreshold), flatAmount_(flatAmount) {
        if (minThreshold_ < 0.0 || flatAmount_ < 0.0) {
            throw std::invalid_argument("Threshold and flat amount must be non-negative");
        }
    }

    std::string getName() const override { return "ThresholdFlatDiscount"; }

    double calculateDiscount(double subtotal) const override {
        if (subtotal >= minThreshold_) {
            return std::min(flatAmount_, subtotal);
        }
        return 0.0;
    }
};

class OrderIdGenerator {
private:
    int counter_ = 0;
    OrderIdGenerator() = default;

public:
    OrderIdGenerator(const OrderIdGenerator&) = delete;
    OrderIdGenerator& operator=(const OrderIdGenerator&) = delete;

    static OrderIdGenerator& getInstance() {
        static OrderIdGenerator instance;
        return instance;
    }

    std::string nextId() {
        ++counter_;
        std::ostringstream oss;
        oss << "ORD-" << std::setw(4) << std::setfill('0') << counter_;
        return oss.str();
    }
};

class OrderItem {
private:
    std::shared_ptr<const IProduct> product_;
    int quantity_;
    double unitPriceSnapshot_;

public:
    OrderItem(std::shared_ptr<const IProduct> product, int quantity)
        : product_(std::move(product)), quantity_(quantity), unitPriceSnapshot_(0.0) {
        if (!product_) {
            throw std::invalid_argument("OrderItem requires a valid product");
        }
        if (quantity_ <= 0) {
            throw std::invalid_argument("OrderItem quantity must be positive");
        }
        unitPriceSnapshot_ = product_->getPrice();
    }

    const IProduct& getProduct() const { return *product_; }
    int getQuantity() const { return quantity_; }
    double getUnitPriceSnapshot() const { return unitPriceSnapshot_; }
    double getLineTotal() const { return unitPriceSnapshot_ * quantity_; }
};

class Order {
private:
    std::string orderId_;
    std::vector<OrderItem> items_;
    std::unique_ptr<IDiscountStrategy> strategy_;

public:
    explicit Order(std::unique_ptr<IDiscountStrategy> strategy = std::make_unique<NoDiscount>())
        : orderId_(OrderIdGenerator::getInstance().nextId()),
          strategy_(strategy ? std::move(strategy) : std::make_unique<NoDiscount>()) {}

    const std::string& getOrderId() const { return orderId_; }

    void addItem(const std::shared_ptr<const IProduct>& product, int quantity) {
        items_.emplace_back(product, quantity);
    }

    void setDiscountStrategy(std::unique_ptr<IDiscountStrategy> strategy) {
        if (!strategy) {
            throw std::invalid_argument("Discount strategy must not be null");
        }
        strategy_ = std::move(strategy);
    }

    double calculateSubtotal() const {
        double sum = 0.0;
        for (const auto& item : items_) {
            sum += item.getLineTotal();
        }
        return sum;
    }

    double calculateDiscount() const {
        const double subtotal = calculateSubtotal();
        return std::min(subtotal, strategy_->calculateDiscount(subtotal));
    }

    double calculateFinalTotal() const {
        return std::max(0.0, calculateSubtotal() - calculateDiscount());
    }

    void printSummary() const {
        std::cout << std::fixed << std::setprecision(0);
        std::cout << "Order " << orderId_ << " | Strategy: " << strategy_->getName() << "\\n";
        for (const auto& item : items_) {
            std::cout << "  - " << item.getProduct().getDescription()
                      << " x" << item.getQuantity()
                      << " @ " << item.getUnitPriceSnapshot()
                      << " = " << item.getLineTotal() << " VND\\n";
        }
        std::cout << "  Subtotal: " << calculateSubtotal() << " VND\\n"
                  << "  Discount: " << calculateDiscount() << " VND\\n"
                  << "  Final   : " << calculateFinalTotal() << " VND\\n";
    }
};

int main() {
    auto laptop = std::make_shared<SingleProduct>("SP01", "Laptop Pro 14", 18000000.0);
    auto mouse = std::make_shared<SingleProduct>("SP02", "Gaming Mouse", 800000.0);
    auto keyboard = std::make_shared<SingleProduct>("SP03", "Mechanical Keyboard", 1200000.0);
    auto backpack = std::make_shared<SingleProduct>("SP04", "Laptop Backpack", 1000000.0);

    auto gearCombo = std::make_shared<ProductCombo>("CB01", "Gear Combo");
    gearCombo->addItem(mouse);
    gearCombo->addItem(keyboard);

    auto studentBox = std::make_shared<ProductCombo>("CB02", "Student Bundle");
    studentBox->addItem(laptop);
    studentBox->addItem(gearCombo);
    studentBox->addItem(backpack);

    Order order1;
    order1.addItem(studentBox, 1);
    order1.addItem(mouse, 2);
    order1.printSummary();

    order1.setDiscountStrategy(std::make_unique<PercentageDiscount>(10.0));
    std::cout << "After 10% promo -> Final: " << std::fixed << std::setprecision(0)
              << order1.calculateFinalTotal() << " VND\\n";

    order1.setDiscountStrategy(std::make_unique<ThresholdFlatDiscount>(20000000.0, 1500000.0));
    std::cout << "After threshold promo -> Final: " << order1.calculateFinalTotal() << " VND\\n";

    mouse->setUnitPrice(950000.0);
    std::cout << "After mouse price change -> Order1 Subtotal (snapshot): "
              << order1.calculateSubtotal() << " VND\\n";

    Order order2;
    std::cout << "Next Singleton Order ID: " << order2.getOrderId() << "\\n";

    try {
        SingleProduct invalid("ERR", "Broken Item", -50000.0);
    } catch (const std::invalid_argument& ex) {
        std::cout << "Caught exception: " << ex.what() << "\\n";
    }

    try {
        order1.addItem(mouse, 0);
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
          code: `Order ORD-0001 | Strategy: NoDiscount
  - [Combo -5%] CB02 - Student Bundle (3 items) x1 @ 19855000 = 19855000 VND
  - [Single] SP02 - Gaming Mouse x2 @ 800000 = 1600000 VND
  Subtotal: 21455000 VND
  Discount: 0 VND
  Final   : 21455000 VND
After 10% promo -> Final: 19309500 VND
After threshold promo -> Final: 19955000 VND
After mouse price change -> Order1 Subtotal (snapshot): 21455000 VND
Next Singleton Order ID: ORD-0002
Caught exception: Unit price must be non-negative
Caught exception: OrderItem quantity must be positive`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Kiểm chứng nhanh giá trị bằng tay trong phòng thi',
          content: String.raw`Giá ` + '`Gear Combo`' + String.raw` $= (800\,000 + 1\,200\,000) \times 0.95 = 1\,900\,000\ \text{VND}$. Giá ` + '`Student Bundle`' + String.raw` $= (18\,000\,000 + 1\,900\,000 + 1\,000\,000) \times 0.95 = 19\,855\,000\ \text{VND}$. Tạm tính ` + '`order1`' + String.raw` $= 19\,855\,000 + 2 \times 800\,000 = 21\,455\,000\ \text{VND}$; giảm $10\%$ còn $19\,309\,500\ \text{VND}$; giảm thẳng $1\,500\,000\ \text{VND}$ (vì $\ge 20\,000\,000$) còn $19\,955\,000\ \text{VND}$.`,
        },
      ],
      pitfalls: [
        'Quên kiểm tra `item.get() == this` trong `ProductCombo::addItem()` có thể tạo vòng lặp đệ quy vô hạn (stack overflow) khi gọi `getPrice()`.',
        'Không chặn `std::min(flatAmount_, subtotal)` trong `ThresholdFlatDiscount` dẫn đến tổng tiền hóa đơn bị âm nếu giảm giá lớn hơn tạm tính.',
        'Dùng `std::unique_ptr<IProduct>` trong `ProductCombo` khi một `SingleProduct` (`mouse`) cần dùng chung cho cả `Gear Combo` và `OrderItem` sẽ gây lỗi biên dịch vì `unique_ptr` không cho chia sẻ quyền sở hữu.',
      ],
      relatedTopicId: 'CSC10003-c6-t1',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #01 · Câu 3 (g++ verified)',
    },
  ],
};
