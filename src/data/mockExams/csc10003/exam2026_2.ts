import type { MockExam } from '../../../types/exam';

export const csc10003Exam2026_2: MockExam = {
  id: 'mock-CSC10003-2026-2',
  subjectCode: 'CSC10003',
  title:
    'Đề luyện chuẩn CK 2026–2027 #02 — Hệ thống Quản lý Tập tin & Không gian Đĩa (Cloud File System)',
  subtitle:
    '3 câu tự luận thống nhất (4.0 + 2.0 + 4.0 = 10.0 điểm) · 100 phút · Không tài liệu · Composite, Singleton, Prototype, Adapter & RAII',
  yearLabel: 'Đề luyện chuẩn CK 2026–2027 · Đề #02',
  format: 'written',
  durationMinutes: 100,
  totalPoints: 10,
  isDemo: false,
  basedOnPastExams: false,
  instructions: [
    '**Cấu trúc chuẩn Đề thi Cuối kỳ CSC10003 năm học 2026–2027 (Thông báo Thầy Trần Duy Thảo, 31/12/2026):** Đề phát triển trực tiếp từ **Exercise 8.1** (`08_Design Pattern.pdf`) & **Bài tập 10.2** (`OOP-10-Design Patterns.pdf`) thành bài toán tổng hợp 3 câu (`4.0 + 2.0 + 4.0 = 10.0` điểm).',
    '**Thời gian làm bài:** `100` phút. **Tài liệu:** **KHÔNG** được sử dụng tài liệu dưới mọi hình thức.',
    '**Câu 1 (4.0 điểm) — Phân tích & Thiết kế:** Vẽ Sơ đồ lớp UML hoàn chỉnh thể hiện rõ các mẫu **Composite**, **Singleton**, **Prototype** và **Adapter**, kèm giải thích thiết kế và khả năng mở rộng.',
    '**Câu 2 (2.0 điểm) — Lý thuyết gắn thiết kế:** Giải thích **Abstract Class vs Pure Interface**, vai trò hàm thuần ảo `getSize()`, vấn đề **rò rỉ bộ nhớ khi ném ngoại lệ** và giải pháp **RAII (`std::unique_ptr`) + Rule of Three** gắn trực tiếp với `FSNode`, `Folder`, `DiskFullException`.',
    '**Câu 3 (4.0 điểm) — Cài đặt C++17:** Cài đặt đầy đủ cây thư mục đa hình, `Disk::getUsedSpace()`/`getFreeSpace()`/`addEntry()` ném `DiskFullException`, `clone()` sao chép sâu toàn cây, `LegacyCloudAdapter` và `main()` kiểm thử `try/catch`.',
  ],
  questions: [
    // =========================================================================
    // CÂU 1 (4.0 điểm) — Phân tích và thiết kế UML + Khả năng mở rộng
    // =========================================================================
    {
      id: 'csc10003-2026-2-q1',
      number: 1,
      section: 'Câu 1 (4.0 điểm) — Phân tích và thiết kế hệ thống (UML & Khả năng mở rộng)',
      kind: 'written',
      points: 4.0,
      prompt: [
        'Một hệ điều hành cần xây dựng phân hệ **Quản lý Tập tin & Không gian Đĩa (Cloud File System)** với các yêu cầu nghiệp vụ sau:',
        '',
        '1. **Hệ thống tập tin và Ổ đĩa:** Trên mỗi máy tính chỉ tồn tại duy nhất một đối tượng quản lý hệ thống tập tin (`FileSystem` — truy cập toàn cục). `FileSystem` quản lý nhiều ổ đĩa (`Disk`), mỗi ổ đĩa có tên (ví dụ `"C:"`, `"D:"`) và dung lượng tối đa tính theo KB (`capacityKB > 0`).',
        '2. **Cấu trúc cây lưu trữ (`FSNode`):** Mỗi ổ đĩa chứa các mục lưu trữ đều có tên (`name`), gồm 3 loại cơ bản:',
        '   - **Tập tin (`File`):** có kích thước `sizeKB >= 0` và loại tập tin (`TEXT` hoặc `BINARY`).',
        '   - **Lối tắt (`Shortcut`):** lưu đường dẫn tới đối tượng nguồn (`targetPath`) và luôn chiếm **kích thước cố định `1 KB`**.',
        '   - **Thư mục (`Folder`):** có thể chứa nhiều `File`, `Shortcut` và các `Folder` con lồng nhau ở độ sâu tùy ý. Kích thước của một thư mục bằng tổng kích thước đệ quy của tất cả các thành phần bên trong nó.',
        '3. **Kiểm soát không gian đĩa & Ngoại lệ:** Ổ đĩa cần hỗ trợ tính dung lượng đã dùng (`getUsedSpace()`), dung lượng còn trống (`getFreeSpace()`) và thêm mục mới (`addEntry()`). Nếu thêm mục mới làm vượt quá `capacityKB`, hệ thống phải **ném ngoại lệ tự định nghĩa `DiskFullException`** và giữ nguyên trạng thái đĩa trước đó.',
        '4. **Hai yêu cầu mở rộng thực tế:**',
        '   - **Sao chép nhanh nhánh thư mục:** Cho phép nhân bản sâu (**deep copy**) bất kỳ nhánh `FSNode` nào (`File`, `Shortcut` hay toàn bộ cây `Folder` con) mà mã gọi không cần biết kiểu cụ thể từng nút bên trong.',
        '   - **Tích hợp thư viện lưu trữ đám mây cũ (`LegacyCloudDrive`):** Doanh nghiệp có sẵn một lớp bên thứ ba `LegacyCloudDrive` (không được phép sửa mã nguồn) chỉ cung cấp hai hàm `getObjectLabel()` và `fetchBytesUsed()` (trả về đơn vị **Byte** thay vì **KB**). Hệ thống cần gắn đối tượng đám mây này trực tiếp vào `Folder` hoặc `Disk` như một `FSNode` bình thường (quy đổi lên KB theo ' +
          String.raw`$\lceil \text{bytes} / 1024 \rceil$` +
          ').',
        '',
        '**Yêu cầu:**',
        '- **(a) (2.5 điểm):** Vẽ **Sơ đồ lớp UML (Class Diagram)** đầy đủ gồm `FileSystem`, `Disk`, `FSNode`, `File`, `Shortcut`, `Folder`, `LegacyCloudDrive`, `LegacyCloudAdapter` và `DiskFullException`. Ghi rõ thuộc tính, phương thức, phạm vi `+ / - / #`, bội số và đúng ký hiệu quan hệ (`--|>`, `*--`, `-->`, `..>`).',
        '- **(b) (1.5 điểm):** Phân tích vai trò phối hợp của 4 mẫu thiết kế (**Composite**, **Singleton**, **Prototype**, **Adapter**) và chứng minh **khả năng mở rộng** khi hệ thống bổ sung thêm loại lưu trữ mới (`CompressedArchive` nén giảm ' +
          String.raw`$50\%$` +
          ' dung lượng) hoặc nhà cung cấp cloud thứ hai (`S3BucketAdapter`) mà không phải sửa lớp `Folder` và `Disk`.',
      ].join('\n'),
      promptTable: {
        headers: ['Yêu cầu bài toán', 'Thành phần thiết kế', 'Design Pattern áp dụng'],
        rows: [
          ['Cây `Folder` chứa `File`, `Shortcut`, `Folder` con', '`FSNode` (abstract), `File`, `Shortcut`, `Folder`', '**Composite**'],
          ['Duy nhất 1 bộ quản lý ổ đĩa trên máy tính', '`FileSystem::getInstance()`', '**Singleton**'],
          ['Sao chép sâu cây thư mục bất kỳ không lệ thuộc kiểu cụ thể', '`virtual unique_ptr<FSNode> clone() const = 0`', '**Prototype**'],
          ['Gắn `LegacyCloudDrive` (Byte) vào cây `FSNode` (KB)', '`LegacyCloudAdapter` kế thừa `FSNode`, bọc `LegacyCloudDrive`', '**Object Adapter**'],
        ],
      },
      rubricSteps: [
        {
          id: 'r1',
          label: 'Thiết kế đúng hệ phân cấp Composite (`FSNode` trừu tượng có `#name`, `getSize()*`, `clone()*`; các lớp con `File`, `Shortcut` cố định `1 KB`, `Folder`)',
          points: 0.75,
        },
        {
          id: 'r2',
          label: 'Thiết kế đúng Singleton `FileSystem`, lớp `Disk` (`capacityKB`, `getUsedSpace()`, `getFreeSpace()`, `addEntry()`) và ngoại lệ `DiskFullException`',
          points: 0.75,
        },
        {
          id: 'r3',
          label: 'Thiết kế đúng Object Adapter (`LegacyCloudAdapter --|> FSNode` và `LegacyCloudAdapter --> LegacyCloudDrive`, không sửa Adaptee)',
          points: 0.5,
        },
        {
          id: 'r4',
          label: 'Thể hiện đầy đủ phạm vi `+ / - / #`, bội số và quan hệ UML chuẩn (`FileSystem "1" *-- "0..*" Disk`, `Disk "1" *-- "0..*" FSNode`, `Folder "1" *-- "0..*" FSNode`, `Disk ..> DiskFullException`)',
          points: 0.5,
        },
        {
          id: 'r5',
          label: 'Giải thích mạch lạc mục đích và cách vận hành của 4 mẫu Composite, Singleton, Prototype và Adapter trong sơ đồ',
          points: 0.75,
        },
        {
          id: 'r6',
          label: 'Phân tích khả năng mở rộng theo OCP & DIP khi thêm `CompressedArchive` hoặc `S3BucketAdapter` mà không sửa `Disk` và `Folder`',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Đối chiếu Exercise 8.1 (`08_Design Pattern.pdf`, Slide 20): cốt lõi là `FileSystem -> Disk -> FSNode {File, Shortcut (1KB), Folder}` dùng Composite + Singleton.',
        'Với yêu cầu nhân bản sâu một nhánh thư mục bất kỳ qua con trỏ lớp cơ sở `FSNode*`: tránh hoàn toàn việc dùng `dynamic_cast` rẽ nhánh theo từng lớp con — dùng **Prototype (`clone()`)** để mỗi lớp tự nhân bản chính mình (và `Folder::clone()` gọi đệ quy `child->clone()`).',
        'Với `LegacyCloudDrive`: dùng **Object Adapter** (kế thừa công khai `FSNode` và giữ thành viên `LegacyCloudDrive adaptee_`) để chuyển đổi `fetchBytesUsed()` sang KB mà không động chạm mã nguồn lớp thư viện cũ.',
      ],
      solutionSteps: [
        {
          type: 'diagram',
          title: 'Sơ đồ lớp UML (Class Diagram) — Hệ thống Cloud File System',
          mermaid: `classDiagram
    class FileSystem {
        <<singleton>>
        -disks: vector~Disk~
        -FileSystem()
        +getInstance() FileSystem$
        +mountDisk(name, capacityKB) Disk
        +getDiskCount() size_t
    }
    class Disk {
        -name: string
        -capacityKB: long
        -entries: vector~FSNode~
        +Disk(name, capacityKB)
        +getUsedSpace() long
        +getFreeSpace() long
        +addEntry(entry: FSNode) void
    }
    class FSNode {
        <<abstract>>
        #name: string
        +FSNode(name: string)
        +getName() string
        +setName(newName: string) void
        +getSize() long*
        +clone() FSNode*
        +countFiles() int*
        +printTree(indent: int) void*
    }
    class File {
        -sizeKB: long
        -type: FileType
        +File(name, sizeKB, type)
        +getSize() long
        +clone() FSNode
        +countFiles() int
    }
    class Shortcut {
        -targetPath: string
        -kFixedSizeKB: long$
        +Shortcut(name, targetPath)
        +getTargetPath() string
        +getSize() long
        +clone() FSNode
        +countFiles() int
    }
    class Folder {
        -children: vector~FSNode~
        +Folder(name: string)
        +addItem(item: FSNode) void
        +getSize() long
        +clone() FSNode
        +countFiles() int
    }
    class LegacyCloudDrive {
        -objectLabel: string
        -bytesUsed: long
        +getObjectLabel() string
        +fetchBytesUsed() long
    }
    class LegacyCloudAdapter {
        -adaptee: LegacyCloudDrive
        +LegacyCloudAdapter(adaptee)
        +getSize() long
        +clone() FSNode
        +countFiles() int
    }
    class DiskFullException {
        -requiredKB: long
        -availableKB: long
        +DiskFullException(disk, req, avail)
        +getRequiredKB() long
        +getAvailableKB() long
    }

    FileSystem "1" *-- "0..*" Disk : manages
    Disk "1" *-- "0..*" FSNode : stores
    File --|> FSNode
    Shortcut --|> FSNode
    Folder --|> FSNode
    LegacyCloudAdapter --|> FSNode
    Folder "1" *-- "0..*" FSNode : contains
    LegacyCloudAdapter "1" --> "1" LegacyCloudDrive : adapts
    Disk ..> DiskFullException : throws`,
        },
        {
          type: 'formula',
          title: 'Công thức không gian đĩa & quy đổi Byte sang KB trong Adapter',
          formula: String.raw`\begin{aligned}
S_{\text{folder}} &= \sum_{c \in \text{children}} S_c, \qquad S_{\text{shortcut}} = 1\ \text{KB} \\
S_{\text{cloud}} &= \left\lceil \frac{\text{bytes}}{1024} \right\rceil = \begin{cases} 0 & \text{if } \text{bytes} = 0 \\ \lfloor (\text{bytes} + 1023) / 1024 \rfloor & \text{if } \text{bytes} > 0 \end{cases} \\
\text{freeSpace} &= \text{capacityKB} - \text{usedSpace} \ge 0
\end{aligned}`,
          condition: String.raw`Khi ` + '`entry->getSize() > getFreeSpace()`' + String.raw`, ` + '`Disk::addEntry()`' + String.raw` ném ` + '`DiskFullException`' + String.raw` trước khi sửa ` + '`entries_`' + String.raw` (Strong Exception Safety).`,
        },
        {
          type: 'bullets',
          title: 'Phân tích 4 Design Patterns & Khả năng mở rộng (OCP / DIP)',
          items: [
            '**Composite (`FSNode`, `File`, `Shortcut`, `Folder`):** Hợp nhất lá và nút phức hợp dưới một giao diện chung. `Disk::getUsedSpace()` chỉ duyệt `entries_` và gọi `entry->getSize()`, hoàn toàn không cần phân biệt phần tử là `File`, `Shortcut` hay `Folder` lồng 5 tầng.',
            '**Singleton (`FileSystem`):** Giữ một điểm truy cập toàn cục duy nhất quản lý danh sách `Disk` gắn trên hệ thống, ngăn việc khởi tạo hai bảng quản lý ổ đĩa mâu thuẫn nhau.',
            '**Prototype (`virtual std::unique_ptr<FSNode> clone() const = 0`):** Ủy quyền việc sao chép cho chính lớp thực tế. Khi sao chép một `Folder`, `Folder::clone()` tạo `Folder` mới và đệ quy gọi `child->clone()` trên từng con (kể cả `LegacyCloudAdapter`), thực hiện **Deep Copy** hoàn chỉnh mà không dùng `typeid` hay `dynamic_cast`.',
            '**Object Adapter (`LegacyCloudAdapter`):** Kế thừa `FSNode` (Target) và đóng gói `LegacyCloudDrive` (Adaptee) bên trong. Chuyển đổi giao diện `fetchBytesUsed()` (Byte) → `getSize()` (KB) và `getObjectLabel()` → `FSNode::name_` mà không chạm vào mã nguồn thư viện cũ.',
            '**Khả năng mở rộng (OCP & DIP):** Vì `Disk` và `Folder` chỉ phụ thuộc vào lớp trừu tượng `FSNode`, khi thêm `CompressedArchive` (kế thừa `FSNode` hoặc `Folder`, ghi đè `getSize()` trả `50%` kích thước con) hoặc thêm `S3BucketAdapter` (Adapter mới cho Amazon S3), ta chỉ cần **thêm lớp mới** cài đặt giao diện `FSNode` — **không phải sửa bất kỳ dòng nào trong `Disk`, `Folder` hay `FileSystem`**.',
          ],
        },
      ],
      pitfalls: [
        'Quên thể hiện `LegacyCloudDrive` là lớp có sẵn độc lập (không kế thừa `FSNode`), hoặc vẽ mũi tên sửa trực tiếp `LegacyCloudDrive --|> FSNode` (sai bản chất Adapter Pattern!).',
        'Trong `LegacyCloudAdapter::getSize()`, chia nguyên `bytes / 1024` thay vì làm tròn lên `(bytes + 1023) / 1024`: một tập tin `500 bytes` sẽ bị tính sai thành `0 KB`!',
        'Vẽ `Folder o-- FSNode` (Aggregation) thay vì `*--` (Composition): trong hệ thống tập tin thực tế (trừ hard link đặc biệt), xóa một thư mục sẽ xóa các nút con trực thuộc nó nên Composition `*--` phản ánh đúng quyền sở hữu `unique_ptr<FSNode>`.',
      ],
      relatedTopicId: 'CSC10003-c6-t1',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #02 · Câu 1 (Exercise 8.1 & Bài 10.2)',
    },

    // =========================================================================
    // CÂU 2 (2.0 điểm) — Lý thuyết gắn thiết kế (Abstract Class, RAII, Rule of 3)
    // =========================================================================
    {
      id: 'csc10003-2026-2-q2',
      number: 2,
      section: 'Câu 2 (2.0 điểm) — Lý thuyết OOP C++ gắn với thiết kế của bạn',
      kind: 'written',
      points: 2.0,
      prompt: [
        'Dựa trực tiếp trên hệ thống **Cloud File System** bạn thiết kế ở **Câu 1**, hãy trả lời hai câu hỏi lý thuyết sau:',
        '',
        '- **(a) (1.0 điểm):** Phân biệt **Abstract Class (`FSNode`)** với **Pure Interface** trong C++ dựa trên các thành phần thực tế của `FSNode` ở Câu 1. Giải thích vì sao phương thức `getSize()` trong `FSNode` bắt buộc phải khai báo là **hàm thuần ảo (`= 0`)** thay vì hàm ảo thông thường trả về `0`.',
        '- **(b) (1.0 điểm):** Giả sử lập trình viên không dùng smart pointer mà dùng con trỏ thô (`FSNode*`) trong hàm khởi tạo đối tượng tạm rồi gọi `disk.addEntry(rawPtr)` (hoặc `folder.addItem(rawPtr)`), và tại đó ngoại lệ **`DiskFullException`** bị ném ra. Hãy phân tích chi tiết **nguyên nhân gây rò rỉ bộ nhớ (memory leak)** khi xảy ra *Stack Unwinding*, và giải thích cách **RAII (`std::unique_ptr<FSNode>`)** kết hợp **Rule of Three** (nếu tự quản lý con trỏ thô trong `Folder`) giải quyết triệt để vấn đề này.',
      ].join('\n'),
      rubricSteps: [
        {
          id: 'r1',
          label: 'Ý (a1): Phân biệt chính xác Abstract Class (`FSNode` có thuộc tính `#name_`, constructor, hàm thường `getName()` + hàm thuần ảo) với Pure Interface (không có dữ liệu thành viên, chỉ gồm hàm thuần ảo + `virtual ~`)',
          points: 0.5,
        },
        {
          id: 'r2',
          label: 'Ý (a2): Giải thích đủ 2 lý do `getSize()` phải thuần ảo `= 0`: (i) một `FSNode` chung không có quy tắc tính kích thước cụ thể (ngữ nghĩa); (ii) ngăn khởi tạo trực tiếp `FSNode` và ép mọi lớp con (`File`, `Shortcut`, `Folder`, `LegacyCloudAdapter`) phải tự cài đặt',
          points: 0.5,
        },
        {
          id: 'r3',
          label: 'Ý (b1): Mô tả chính xác cơ chế Stack Unwinding khi `DiskFullException` được ném: lệnh `delete rawPtr` phía sau bị bỏ qua → đối tượng trên Heap không bao giờ được giải phóng (memory leak)',
          points: 0.5,
        },
        {
          id: 'r4',
          label: 'Ý (b2): Giải thích cách **RAII (`std::unique_ptr<FSNode>`)** tự gọi `~unique_ptr()` giải phóng Heap trong lúc Stack Unwinding, và nêu đủ **Rule of Three** (`~Folder()`, copy constructor, copy assignment dùng deep copy / copy-and-swap) nếu tự quản lý con trỏ thô',
          points: 0.5,
        },
      ],
      thinkingSteps: [
        'Đối chiếu Slide `09_Exception Handling.pdf` (Slide 20 & 24): nguyên nhân kinh điển gây memory leak khi ném ngoại lệ là cấp phát bằng `new`, sau đó ném exception trước khi chạy tới `delete`.',
        'Trong ý (a), chỉ rõ tại sao `FSNode` trong bài này chọn **Abstract Class** chứ không phải Pure Interface: vì mọi nút (`File`, `Shortcut`, `Folder`, `LegacyCloudAdapter`) đều chia sẻ chung thuộc tính `name_` và hành vi `getName()`/`setName()` → đặt ở `FSNode` giúp tránh lặp code (DRY).',
        'Trong ý (b), phân tích cả hai phương án an toàn trong C++: cách hiện đại chuẩn nhất là **RAII (`std::unique_ptr<FSNode>`)** (đạt Rule of Zero), còn nếu viết theo kiểu C++ cổ điển với `std::vector<FSNode*>` thì bắt buộc tuân thủ **Rule of Three** (Destructor + Copy Constructor + Copy Assignment) kết hợp kỹ thuật Copy-and-Swap để đảm bảo exception-safety và tránh double-free.',
      ],
      solutionSteps: [
        {
          type: 'table',
          title: 'Ý (a) — So sánh Abstract Class (`FSNode`) và Pure Interface trong C++',
          headers: ['Tiêu chí', 'Abstract Class (`FSNode` ở Câu 1)', 'Pure Interface (vd: `IClonable` / `IProduct`)'],
          rows: [
            ['Thuộc tính dữ liệu', 'Có thể có thuộc tính chung (`#std::string name_`) để các lớp con tái sử dụng.', 'Không chứa thuộc tính trạng thái dữ liệu (chỉ định nghĩa hợp đồng hành vi).'],
            ['Constructor & cài đặt sẵn', 'Có constructor `FSNode(string name)` kiểm tra tên rỗng và các hàm đã cài đặt như `getName()`, `setName()`.', 'Không có logic dữ liệu; chỉ gồm `virtual ~Interface() = default;` và các hàm thuần ảo `= 0`.'],
            ['Kế thừa trong C++', 'Thường dùng kế thừa đơn theo quan hệ *"is-a"* có chia sẻ trạng thái (`File --|> FSNode`).', 'Rất an toàn cho đa kế thừa giao diện trong C++ vì không gây trùng lặp trạng thái (*Diamond data duplication*).'],
          ],
        },
        {
          type: 'text',
          title: 'Ý (a) — Vì sao `FSNode::getSize()` bắt buộc là thuần ảo (`= 0`)?',
          content:
            'Thứ nhất, về **ngữ nghĩa miền bài toán**, một đối tượng `FSNode` trừu tượng không tồn tại trên đĩa và không có công thức tính kích thước chung (`File` trả `sizeKB_`, `Shortcut` trả hằng `1 KB`, `Folder` tính tổng đệ quy cây con, `LegacyCloudAdapter` quy đổi từ Byte). Thứ hai, về **an toàn biên dịch**, khai báo `virtual long long getSize() const = 0;` biến `FSNode` thành Abstract Class (cấm tạo đối tượng `FSNode("abc")` vô nghĩa) và **cưỡng chế trình biên dịch** báo lỗi nếu bất kỳ lớp dẫn xuất mới nào (như `CompressedArchive`) quên ghi đè `getSize()`, tránh việc âm thầm trả về giá trị mặc định `0` gây sai dung lượng đĩa.',
        },
        {
          type: 'bullets',
          title: 'Ý (b) — Rò rỉ bộ nhớ khi ném `DiskFullException` & Giải pháp RAII + Rule of Three',
          items: [
            '**1. Kịch bản gây Memory Leak với con trỏ thô (`FSNode*`):** Giả sử viết `FSNode* f = new File("video.mp4", 500, FileType::BINARY); disk.addEntry(f);` (kỳ vọng `Disk` tiếp nhận quyền sở hữu hoặc gọi `delete f` ở cuối hàm). Khi `disk.addEntry(f)` phát hiện `500 > freeKB` và thực thi `throw DiskFullException(...)`, quá trình **Stack Unwinding** lập tức thoát khỏi `addEntry()` và hàm gọi để tìm khối `catch`. Con trỏ thô `f` trên Stack bị hủy nhưng **vùng nhớ `File` trên Heap không có hàm hủy tự động nào thu hồi**, trong khi `Disk` cũng chưa lưu `f` vào `entries_` ⇒ **rò rỉ bộ nhớ vĩnh viễn**!',
            '**2. Giải pháp chuẩn C++17 — RAII (`std::unique_ptr<FSNode>`):** Tài nguyên Heap được gắn chặt với vòng đời đối tượng quản lý trên Stack (`std::unique_ptr<FSNode>`). Khi truyền `disk.addEntry(std::make_unique<File>(...))`, nếu `addEntry()` ném `DiskFullException` **trước** dòng `entries_.push_back(std::move(entry))`, thì trong quá trình Stack Unwinding, hàm hủy `~unique_ptr()` của tham số `entry` tự động chạy, gọi `delete` qua `virtual ~FSNode()` để giải phóng sạch toàn bộ đối tượng (kể cả cả một cây `Folder` con). Trạng thái `Disk` vẫn nguyên vẹn (**Strong Exception Safety**).',
            '**3. Vai trò của Rule of Three (khi lớp `Folder` tự quản lý `std::vector<FSNode*>` bằng con trỏ thô):** Nếu không dùng `unique_ptr`, lớp `Folder` sở hữu trực tiếp tài nguyên động bắt buộc phải tự định nghĩa đủ cả 3 hàm: **(i) Destructor (`~Folder()`)** duyệt `delete` từng con trỏ con; **(ii) Copy Constructor (`Folder(const Folder&)`)** thực hiện **Deep Copy** bằng `child->clone()` thay vì copy nông (shallow copy gây **double-free** khi hai `Folder` cùng hủy); và **(iii) Copy Assignment (`operator=`)** dùng kỹ thuật cấp phát bản sao tạm trước rồi mới xóa dữ liệu cũ (*Copy-and-Swap*), đảm bảo nếu quá trình cấp phát ném ngoại lệ thì dữ liệu cũ của `Folder` không bị hỏng.',
          ],
        },
      ],
      pitfalls: [
        'Nhầm lẫn rằng Stack Unwinding tự động gọi `delete` cho con trỏ thô `FSNode*`: Stack Unwinding chỉ gọi destructor của các **đối tượng trên Stack** (như `unique_ptr`, `vector`, `string`), KHÔNG giải phóng vùng nhớ Heap của raw pointer!',
        'Nêu Rule of Three nhưng quên giải thích lỗi **shallow copy → double free** ở `Folder` hoặc quên nguyên tắc cấp phát tạm trước khi xóa cũ trong `operator=` để đạt exception safety.',
      ],
      relatedTopicId: 'CSC10003-c5-t3',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #02 · Câu 2 (Slide 09 Exception & RAII)',
    },

    // =========================================================================
    // CÂU 3 (4.0 điểm) — Cài đặt C++17 đầy đủ + main() kiểm thử (g++ verified)
    // =========================================================================
    {
      id: 'csc10003-2026-2-q3',
      number: 3,
      section: 'Câu 3 (4.0 điểm) — Cài đặt bằng C++17 các chức năng cốt lõi từ thiết kế Câu 1',
      kind: 'written',
      points: 4.0,
      prompt: [
        'Dựa trên thiết kế ở **Câu 1**, hãy viết chương trình **C++17** hoàn chỉnh cài đặt hệ thống **Cloud File System** đáp ứng đủ các yêu cầu sau:',
        '',
        '1. Cài đặt lớp ngoại lệ **`DiskFullException`** kế thừa `std::runtime_error` (lưu thông tin dung lượng cần `requiredKB_` và còn trống `availableKB_`).',
        '2. Cài đặt lớp trừu tượng **`FSNode`** (`virtual ~FSNode() = default;`, `getName()`, `setName()`, và các hàm thuần ảo `getSize()`, `clone()`, `countFiles()`, `printTree()`), cùng 3 lớp con cốt lõi: **`File`** (`TEXT`/`BINARY`), **`Shortcut`** (kích thước cố định `1 KB`, `countFiles() == 0`), và **`Folder`** (chứa `std::vector<std::unique_ptr<FSNode>>`, tính `getSize()` đệ quy và cài đặt **`clone()` thực hiện Deep Copy toàn bộ cây thư mục**).',
        '3. Cài đặt lớp thư viện ngoài **`LegacyCloudDrive`** (`getObjectLabel()`, `fetchBytesUsed()` đơn vị Byte) và bộ chuyển đổi **`LegacyCloudAdapter`** kế thừa `FSNode` (quy đổi ' +
          String.raw`$\lceil \text{bytes} / 1024 \rceil$` +
          ' KB và hỗ trợ `clone()`).',
        '4. Cài đặt lớp **`Disk`** (`getUsedSpace()`, `getFreeSpace()`, `addEntry()` kiểm tra vượt `capacityKB` thì ném `DiskFullException` trước khi thay đổi đĩa) và Singleton **`FileSystem`** (`getInstance()`, `mountDisk()`).',
        '5. Viết hàm **`main()`** kiểm thử đầy đủ:',
        '   - Mount ổ đĩa `C:` dung lượng `2048 KB`. Tạo nhánh thư mục `Projects` chứa `main.cpp` (`120 KB`, `TEXT`), `engine.bin` (`640 KB`, `BINARY`), `readme.lnk` (`Shortcut` `1 KB`), và thư mục con `Assets` chứa `logo.png` (`250 KB`, `BINARY`) + `LegacyCloudAdapter` bọc `cloud_dataset.csv` (`3000 bytes` → `3 KB`).',
        '   - Gọi `projects->clone()` tạo bản sao sâu `Projects_Backup`, thêm tập tin `patch.txt` (`6 KB`) vào bản sao để kiểm chứng bản gốc `Projects` vẫn giữ nguyên `1014 KB` (4 file) còn `Projects_Backup` tăng lên `1020 KB` (5 file).',
        '   - Nạp `Projects`, `boot.cfg` (`10 KB`) và `Projects_Backup` vào đĩa `C:`, in cây thư mục và trạng thái dung lượng (`Used: 2044 KB`, `Free: 4 KB`).',
        '   - Thử nạp tập tin `video.mp4` (`500 KB`) trong khối `try/catch (const DiskFullException&)` để kiểm chứng ngoại lệ được bắt chính xác và dung lượng trống của `C:` vẫn giữ nguyên `4 KB`.',
      ].join('\n'),
      rubricSteps: [
        {
          id: 'r1',
          label: 'Cài đặt đúng ngoại lệ `DiskFullException` (kế thừa `std::runtime_error`) và lớp trừu tượng `FSNode` có `virtual ~FSNode() = default;` cùng các hàm thuần ảo chuẩn `const`',
          points: 0.5,
        },
        {
          id: 'r2',
          label: 'Cài đặt đúng `File` (`TEXT`/`BINARY`), `Shortcut` (hằng `1 KB`) và `LegacyCloudDrive` + `LegacyCloudAdapter` (quy đổi làm tròn lên KB chính xác)',
          points: 0.75,
        },
        {
          id: 'r3',
          label: 'Cài đặt đúng Composite `Folder`: lưu `vector<unique_ptr<FSNode>>`, `getSize()` & `countFiles()` đệ quy, và Prototype `clone()` thực hiện deep copy toàn cây',
          points: 0.75,
        },
        {
          id: 'r4',
          label: 'Cài đặt đúng `Disk` (`getUsedSpace()`, `getFreeSpace()`, `addEntry()` kiểm tra trước khi `push_back` và ném `DiskFullException` đảm bảo Strong Exception Safety)',
          points: 0.75,
        },
        {
          id: 'r5',
          label: 'Cài đặt đúng Singleton `FileSystem` (`private` ctor, xóa copy/assign, quản lý danh sách `Disk` bằng `unique_ptr`)',
          points: 0.5,
        },
        {
          id: 'r6',
          label: 'Hàm `main()` kiểm thử đầy đủ cây thư mục, Adapter, Deep Copy `clone()` độc lập và khối `try/catch (const DiskFullException&)` — biên dịch sạch C++17 không rò rỉ bộ nhớ',
          points: 0.75,
        },
      ],
      thinkingSteps: [
        'Sử dụng `std::unique_ptr<FSNode>` xuyên suốt `Folder` và `Disk`: vừa khớp ngữ nghĩa Composition `*--`, vừa đảm bảo RAII tự giải phóng vùng nhớ khi `DiskFullException` ném ra mà không cần tự viết destructor phức tạp.',
        'Trong `LegacyCloudAdapter::getSize()`: kiểm tra `bytes == 0 ? 0 : (bytes + 1023) / 1024`; với `3000 bytes`, `(3000 + 1023) / 1024 = 4023 / 1024 = 3 KB` chính xác!',
        'Kiểm tra lại tổng dung lượng bằng tay: `Assets = 250 + 3 = 253 KB`; `Projects = 120 + 640 + 1 + 253 = 1014 KB`; `Projects_Backup = 1014 + 6 = 1020 KB`; tổng đã dùng trên `C:` = `1014 + 10 + 1020 = 2044 KB`, còn trống `2048 - 2044 = 4 KB`.',
      ],
      solutionSteps: [
        {
          type: 'code',
          title: 'Mã nguồn C++17 hoàn chỉnh (đã biên dịch & kiểm chứng sạch bằng g++ -std=c++17 -Wall -Wextra)',
          language: 'cpp',
          code: `#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>

class DiskFullException : public std::runtime_error {
private:
    long long requiredKB_;
    long long availableKB_;

public:
    DiskFullException(const std::string& diskName, long long requiredKB, long long availableKB)
        : std::runtime_error(
              "DiskFullException (" + diskName + "): required " +
              std::to_string(requiredKB) + " KB, available " +
              std::to_string(availableKB) + " KB"),
          requiredKB_(requiredKB),
          availableKB_(availableKB) {}

    long long getRequiredKB() const noexcept { return requiredKB_; }
    long long getAvailableKB() const noexcept { return availableKB_; }
};

enum class FileType { TEXT, BINARY };

class FSNode {
protected:
    std::string name_;

public:
    explicit FSNode(std::string name) : name_(std::move(name)) {
        if (name_.empty()) {
            throw std::invalid_argument("Node name must not be empty");
        }
    }

    virtual ~FSNode() = default;

    const std::string& getName() const { return name_; }

    void setName(std::string newName) {
        if (newName.empty()) {
            throw std::invalid_argument("Node name must not be empty");
        }
        name_ = std::move(newName);
    }

    virtual long long getSize() const = 0;
    virtual std::unique_ptr<FSNode> clone() const = 0;
    virtual int countFiles() const = 0;
    virtual void printTree(int indent = 0) const = 0;
};

class File : public FSNode {
private:
    long long sizeKB_;
    FileType type_;

public:
    File(std::string name, long long sizeKB, FileType type)
        : FSNode(std::move(name)), sizeKB_(sizeKB), type_(type) {
        if (sizeKB_ < 0) {
            throw std::invalid_argument("File size must be non-negative");
        }
    }

    long long getSize() const override { return sizeKB_; }
    FileType getType() const { return type_; }
    int countFiles() const override { return 1; }

    std::unique_ptr<FSNode> clone() const override {
        return std::make_unique<File>(name_, sizeKB_, type_);
    }

    void printTree(int indent = 0) const override {
        std::cout << std::string(static_cast<std::size_t>(indent), ' ')
                  << "- [File:" << (type_ == FileType::TEXT ? "TEXT" : "BINARY")
                  << "] " << name_ << " (" << sizeKB_ << " KB)\\n";
    }
};

class Shortcut : public FSNode {
private:
    std::string targetPath_;
    static constexpr long long kFixedSizeKB = 1;

public:
    Shortcut(std::string name, std::string targetPath)
        : FSNode(std::move(name)), targetPath_(std::move(targetPath)) {
        if (targetPath_.empty()) {
            throw std::invalid_argument("Shortcut target path must not be empty");
        }
    }

    const std::string& getTargetPath() const { return targetPath_; }
    long long getSize() const override { return kFixedSizeKB; }
    int countFiles() const override { return 0; }

    std::unique_ptr<FSNode> clone() const override {
        return std::make_unique<Shortcut>(name_, targetPath_);
    }

    void printTree(int indent = 0) const override {
        std::cout << std::string(static_cast<std::size_t>(indent), ' ')
                  << "- [Shortcut] " << name_ << " -> " << targetPath_
                  << " (" << kFixedSizeKB << " KB)\\n";
    }
};

class LegacyCloudDrive {
private:
    std::string objectLabel_;
    long long bytesUsed_;

public:
    LegacyCloudDrive(std::string objectLabel, long long bytesUsed)
        : objectLabel_(std::move(objectLabel)), bytesUsed_(bytesUsed) {
        if (bytesUsed_ < 0) {
            throw std::invalid_argument("Cloud bytes must be non-negative");
        }
    }

    const std::string& getObjectLabel() const { return objectLabel_; }
    long long fetchBytesUsed() const { return bytesUsed_; }
};

class LegacyCloudAdapter : public FSNode {
private:
    LegacyCloudDrive adaptee_;

public:
    explicit LegacyCloudAdapter(LegacyCloudDrive adaptee)
        : FSNode(adaptee.getObjectLabel()), adaptee_(std::move(adaptee)) {}

    long long getSize() const override {
        const long long bytes = adaptee_.fetchBytesUsed();
        return bytes == 0 ? 0 : (bytes + 1023) / 1024;
    }

    int countFiles() const override { return 1; }

    std::unique_ptr<FSNode> clone() const override {
        return std::make_unique<LegacyCloudAdapter>(adaptee_);
    }

    void printTree(int indent = 0) const override {
        std::cout << std::string(static_cast<std::size_t>(indent), ' ')
                  << "- [CloudAdapter] " << name_ << " (" << getSize()
                  << " KB, raw " << adaptee_.fetchBytesUsed() << " B)\\n";
    }
};

class Folder : public FSNode {
private:
    std::vector<std::unique_ptr<FSNode>> children_;

public:
    explicit Folder(std::string name) : FSNode(std::move(name)) {}

    void addItem(std::unique_ptr<FSNode> item) {
        if (!item) {
            throw std::invalid_argument("Cannot add null FSNode to Folder");
        }
        children_.push_back(std::move(item));
    }

    long long getSize() const override {
        long long total = 0;
        for (const auto& child : children_) {
            total += child->getSize();
        }
        return total;
    }

    int countFiles() const override {
        int total = 0;
        for (const auto& child : children_) {
            total += child->countFiles();
        }
        return total;
    }

    std::unique_ptr<FSNode> clone() const override {
        auto copy = std::make_unique<Folder>(name_);
        for (const auto& child : children_) {
            copy->addItem(child->clone());
        }
        return copy;
    }

    void printTree(int indent = 0) const override {
        std::cout << std::string(static_cast<std::size_t>(indent), ' ')
                  << "+ [Folder] " << name_ << " (" << getSize() << " KB)\\n";
        for (const auto& child : children_) {
            child->printTree(indent + 2);
        }
    }
};

class Disk {
private:
    std::string name_;
    long long capacityKB_;
    std::vector<std::unique_ptr<FSNode>> entries_;

public:
    Disk(std::string name, long long capacityKB)
        : name_(std::move(name)), capacityKB_(capacityKB) {
        if (name_.empty() || capacityKB_ <= 0) {
            throw std::invalid_argument("Invalid disk name or capacity");
        }
    }

    const std::string& getName() const { return name_; }
    long long getCapacityKB() const { return capacityKB_; }

    long long getUsedSpace() const {
        long long used = 0;
        for (const auto& entry : entries_) {
            used += entry->getSize();
        }
        return used;
    }

    long long getFreeSpace() const {
        return capacityKB_ - getUsedSpace();
    }

    void addEntry(std::unique_ptr<FSNode> entry) {
        if (!entry) {
            throw std::invalid_argument("Cannot add null entry to disk");
        }
        const long long needed = entry->getSize();
        const long long freeKB = getFreeSpace();
        if (needed > freeKB) {
            throw DiskFullException(name_, needed, freeKB);
        }
        entries_.push_back(std::move(entry));
    }

    void printStatus() const {
        std::cout << "Disk " << name_ << " | Capacity: " << capacityKB_
                  << " KB | Used: " << getUsedSpace()
                  << " KB | Free: " << getFreeSpace() << " KB\\n";
        for (const auto& entry : entries_) {
            entry->printTree(2);
        }
    }
};

class FileSystem {
private:
    std::vector<std::unique_ptr<Disk>> disks_;
    FileSystem() = default;

public:
    FileSystem(const FileSystem&) = delete;
    FileSystem& operator=(const FileSystem&) = delete;

    static FileSystem& getInstance() {
        static FileSystem instance;
        return instance;
    }

    Disk& mountDisk(std::string name, long long capacityKB) {
        disks_.push_back(std::make_unique<Disk>(std::move(name), capacityKB));
        return *disks_.back();
    }

    std::size_t getDiskCount() const { return disks_.size(); }
};

int main() {
    FileSystem& fs = FileSystem::getInstance();
    Disk& diskC = fs.mountDisk("C:", 2048);

    auto projects = std::make_unique<Folder>("Projects");
    projects->addItem(std::make_unique<File>("main.cpp", 120, FileType::TEXT));
    projects->addItem(std::make_unique<File>("engine.bin", 640, FileType::BINARY));
    projects->addItem(std::make_unique<Shortcut>("readme.lnk", "C:/Docs/readme.txt"));

    auto assets = std::make_unique<Folder>("Assets");
    assets->addItem(std::make_unique<File>("logo.png", 250, FileType::BINARY));
    assets->addItem(std::make_unique<LegacyCloudAdapter>(
        LegacyCloudDrive("cloud_dataset.csv", 3000)));
    projects->addItem(std::move(assets));

    auto backupNode = projects->clone();
    backupNode->setName("Projects_Backup");
    auto* backupFolder = dynamic_cast<Folder*>(backupNode.get());
    if (backupFolder) {
        backupFolder->addItem(std::make_unique<File>("patch.txt", 6, FileType::TEXT));
    }

    std::cout << "Original Projects size: " << projects->getSize()
              << " KB (files: " << projects->countFiles() << ")\\n";
    std::cout << "Cloned Backup size    : " << backupNode->getSize()
              << " KB (files: " << backupNode->countFiles() << ")\\n";

    diskC.addEntry(std::move(projects));
    diskC.addEntry(std::make_unique<File>("boot.cfg", 10, FileType::TEXT));
    diskC.addEntry(std::move(backupNode));
    diskC.printStatus();

    try {
        diskC.addEntry(std::make_unique<File>("video.mp4", 500, FileType::BINARY));
    } catch (const DiskFullException& ex) {
        std::cout << "Caught: " << ex.what() << "\\n";
    }

    std::cout << "Post-exception free space on [" << diskC.getName()
              << "]: " << diskC.getFreeSpace() << " KB (disks mounted: "
              << fs.getDiskCount() << ")\\n";
    return 0;
}`,
        },
        {
          type: 'code',
          title: 'Kết quả thực thi đã kiểm chứng thực tế (stdout)',
          language: 'plaintext',
          code: `Original Projects size: 1014 KB (files: 4)
Cloned Backup size    : 1020 KB (files: 5)
Disk C: | Capacity: 2048 KB | Used: 2044 KB | Free: 4 KB
  + [Folder] Projects (1014 KB)
    - [File:TEXT] main.cpp (120 KB)
    - [File:BINARY] engine.bin (640 KB)
    - [Shortcut] readme.lnk -> C:/Docs/readme.txt (1 KB)
    + [Folder] Assets (253 KB)
      - [File:BINARY] logo.png (250 KB)
      - [CloudAdapter] cloud_dataset.csv (3 KB, raw 3000 B)
  - [File:TEXT] boot.cfg (10 KB)
  + [Folder] Projects_Backup (1020 KB)
    - [File:TEXT] main.cpp (120 KB)
    - [File:BINARY] engine.bin (640 KB)
    - [Shortcut] readme.lnk -> C:/Docs/readme.txt (1 KB)
    + [Folder] Assets (253 KB)
      - [File:BINARY] logo.png (250 KB)
      - [CloudAdapter] cloud_dataset.csv (3 KB, raw 3000 B)
    - [File:TEXT] patch.txt (6 KB)
Caught: DiskFullException (C:): required 500 KB, available 4 KB
Post-exception free space on [C:]: 4 KB (disks mounted: 1)`,
        },
      ],
      pitfalls: [
        'Quên kiểm tra `needed > freeKB` **trước** khi `entries_.push_back(std::move(entry))`: nếu đẩy vào rồi mới kiểm tra và ném ngoại lệ thì dữ liệu rác đã lọt vào `Disk` (vi phạm Strong Exception Safety).',
        'Trong `Folder::clone()`, copy nông con trỏ hoặc quên đệ quy `child->clone()` làm bản gốc và bản sao trỏ chung cùng một nhánh thư mục con.',
        'Bắt ngoại lệ theo giá trị `catch (DiskFullException ex)` thay vì tham chiếu hằng `catch (const DiskFullException& ex)` có thể gây cắt đối tượng ngoại lệ (Exception Slicing) nếu bắt qua lớp cơ sở `std::exception`.',
      ],
      relatedTopicId: 'CSC10003-c6-t1',
      sourceTag: 'Chuẩn CK 2026–2027 · Đề #02 · Câu 3 (g++ verified)',
    },
  ],
};
