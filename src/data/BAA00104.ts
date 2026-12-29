import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';

export const BAA00104: Subject = {
  code: 'BAA00104',
  name: 'Lịch sử Đảng Cộng sản Việt Nam',
  shortName: 'LSĐ',
  category: 'politics',
  accentColor: 'red',
  exam: EXAM_SCHEDULE.BAA00104,
  hasTheoryUploaded: false,
  chapters: [
    {
      id: 'baa00104-c1',
      number: 1,
      title: 'Đảng Cộng sản Việt Nam ra đời (1930) & Bước ngoặt chuyển hướng chỉ đạo chiến lược',
      topics: [
        {
          id: 'baa00104-c1-party-founding-1930',
          title: 'Hội nghị thành lập Đảng (02/1930) & So sánh Cương lĩnh 02/1930 với Luận cương 10/1930',
          summary:
            'Nắm vững bối cảnh, nội dung Cương lĩnh chính trị đầu tiên (02/1930), đối chiếu trực tiếp với Luận cương chính trị (10/1930) và sự hoàn chỉnh tại Hội nghị Trung ương 8 (05/1941).',
          keywords: [
            'thành lập đảng',
            'cương lĩnh chính trị đầu tiên',
            'luận cương chính trị 10/1930',
            'nguyễn ái quốc',
            'trần phú',
            'hội nghị trung ương 8',
            'giải phóng dân tộc',
            'đại đoàn kết',
          ],
          isSample: true,
          coreTheory: [
            {
              type: 'callout',
              variant: 'info',
              title: 'Dữ liệu mẫu kiểm thử UI (chưa nạp tài liệu lý thuyết gốc)',
              content:
                'Nội dung mẫu giúp kiểm thử bảng đối chiếu mốc lịch sử – văn kiện Đảng, nhận diện bẫy câu hỏi trắc nghiệm mốc thời gian và Flashcards.',
            },
            {
              type: 'bullets',
              title: 'Các mốc sự kiện cốt lõi đầu năm 1930',
              items: [
                '**Thời gian & Địa điểm:** Hội nghị hợp nhất các tổ chức cộng sản diễn ra từ ngày **06/01 đến 07/02/1930** tại Cửu Long (Hương Cảng, Trung Quốc) do **Nguyễn Ái Quốc** chủ trì (Đại hội III năm 1960 quyết định lấy ngày **03/02** hằng năm làm ngày kỷ niệm thành lập Đảng).',
                '**Hợp nhất tổ chức:** Thống nhất Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng (sau đó Đông Dương Cộng sản Liên đoàn gia nhập ngày 24/02/1930) thành một chính đảng duy nhất: **Đảng Cộng sản Việt Nam**.',
                '**Văn kiện hợp thành Cương lĩnh chính trị đầu tiên (02/1930):** *Chánh cương vắn tắt*, *Sách lược vắn tắt* (kèm *Chương trình tóm tắt* và *Điều lệ vắn tắt*) do Nguyễn Ái Quốc soạn thảo.',
              ],
            },
            {
              type: 'table',
              title: 'So sánh Cương lĩnh chính trị đầu tiên (02/1930) và Luận cương chính trị (10/1930)',
              headers: ['Tiêu chí so sánh', 'Cương lĩnh chính trị đầu tiên (02/1930 — Nguyễn Ái Quốc)', 'Luận cương chính trị (10/1930 — Trần Phú)'],
              rows: [
                ['**Tên Đảng**', 'Đảng Cộng sản Việt Nam', 'Đổi thành Đảng Cộng sản Đông Dương'],
                ['**Phương hướng chiến lược**', 'Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản', 'Cách mạng tư sản dân quyền (có tính chất thổ địa và phản đế), sau đó tiến thẳng lên XHCN'],
                ['**Nhiệm vụ hàng đầu**', 'Đặt nhiệm vụ **giải phóng dân tộc** (chống đế quốc) lên hàng đầu', 'Chưa đặt giải phóng dân tộc lên hàng đầu; nặng về đấu tranh giai cấp và cách mạng ruộng đất'],
                ['**Lực lượng cách mạng**', 'Rộng rãi: công – nông là gốc, đồng thời **đoàn kết** tiểu tư sản, trí thức, trung nông; tranh thủ/trung lập phú nông, trung tiểu địa chủ, tư sản dân tộc', 'Chủ yếu chỉ xác định **công nhân và nông dân**; đánh giá chưa đúng khả năng cách mạng của tiểu tư sản, tư sản dân tộc, trung tiểu địa chủ'],
                ['**Lãnh đạo cách mạng**', 'Giai cấp công nhân thông qua Đảng Cộng sản', 'Giai cấp vô sản thông qua Đảng Cộng sản'],
              ],
            },
          ],
          intuitionAndThinking: {
            conceptIntuition: [
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Cách nhớ nhanh điểm sáng tạo của Nguyễn Ái Quốc trong Cương lĩnh 02/1930',
                content:
                  '[Gợi ý tư duy] Hãy đặt mình vào xã hội Việt Nam thuộc địa nửa phong kiến năm 1930: mâu thuẫn bao trùm lớn nhất là **toàn thể dân tộc Việt Nam vs thực dân Pháp xâm lược**. Vì hiểu sâu mâu thuẫn này, Cương lĩnh 02/1930 đặt **giải phóng dân tộc** lên số 1 và mở rộng mặt trận **đại đoàn kết toàn dân**. Ngược lại, Luận cương 10/1930 chịu ảnh hưởng khuynh hướng "tả" của Quốc tế Cộng sản lúc bấy giờ nên thiên về mô hình đấu tranh giai cấp ở châu Âu. Đến **Hội nghị Trung ương 8 (05/1941)**, Đảng hoàn chỉnh chuyển hướng, trở lại đúng tinh thần Cương lĩnh 02/1930 và dẫn tới thắng lợi Cách mạng Tháng Tám 1945!',
              },
            ],
            derivations: [
              {
                type: 'bullets',
                title: 'Trục tiến hóa tư duy chiến lược 1930 → 1939 → 1941',
                items: [
                  '**02/1930 (Cương lĩnh đầu tiên):** Đặt đúng ngọn cờ giải phóng dân tộc & đại đoàn kết toàn dân.',
                  '**10/1930 (Luận cương chính trị):** Khẳng định nhiều vấn đề chiến lược đúng (vai trò lãnh đạo Đảng, đoàn kết quốc tế), nhưng hạn chế ở chỗ chưa đặt giải phóng dân tộc lên hàng đầu và thu hẹp lực lượng.',
                  '**11/1939 (HNTW 6) → 11/1940 (HNTW 7) → 05/1941 (HNTW 8 tại Pác Bó):** Hoàn chỉnh chủ trương chuyển hướng chiến lược — đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, tạm gác khẩu hiệu tịch thu ruộng đất của địa chủ, lập **Mặt trận Việt Minh** (19/05/1941).',
                ],
              },
            ],
            patterns: [
              {
                signal:
                  'Câu hỏi hỏi văn kiện nào lần đầu tiên đặt nhiệm vụ chống đế quốc, giải phóng dân tộc lên hàng đầu và chủ trương lôi kéo trung, tiểu địa chủ yêu nước.',
                method: 'Chọn ngay **Cương lĩnh chính trị đầu tiên (02/1930)** (*Chánh cương vắn tắt*, *Sách lược vắn tắt* của Nguyễn Ái Quốc).',
                note: 'Tuyệt đối không nhầm với *Luận cương chính trị (10/1930)* của Trần Phú.',
              },
              {
                signal:
                  'Câu hỏi hỏi hội nghị nào **hoàn chỉnh** chủ trương chuyển hướng chỉ đạo chiến lược (đặt giải phóng dân tộc lên hàng đầu, lập Mặt trận Việt Minh).',
                method: 'Chọn **Hội nghị Ban Chấp hành Trung ương lần thứ 8 (05/1941)** do Nguyễn Ái Quốc chủ trì tại Pác Bó (Cao Bằng).',
                note: 'Mở đầu chuyển hướng là HNTW 6 (11/1939); **hoàn chỉnh** chuyển hướng là HNTW 8 (05/1941).',
              },
              {
                signal:
                  'Đề tự luận hỏi ý nghĩa lịch sử sự ra đời của Đảng Cộng sản Việt Nam (1930).',
                method: 'Nhớ 3 trụ cột: (1) Chấm dứt cuộc **khủng hoảng về đường lối và giai cấp lãnh đạo** kéo dài hàng chục năm; (2) Khẳng định giai cấp công nhân đủ sức lãnh đạo cách mạng; (3) Là **bước ngoặt vĩ đại** mở đường cho thắng lợi Cách mạng Tháng Tám 1945 và các giai đoạn sau.',
                note: 'Ghi rõ cụm từ khóa **"chấm dứt khủng hoảng về đường lối cứu nước"** để chắc chắn ăn điểm.',
              },
            ],
          },
          workedExamples: [
            {
              id: 'baa00104-ex1-compare-1930',
              title: 'Phân tích giá trị sáng tạo của Cương lĩnh 02/1930 so với Luận cương 10/1930',
              difficulty: 'medium',
              problem:
                'Chỉ rõ 2 điểm khác biệt cơ bản nhất giữa **Cương lĩnh chính trị đầu tiên (02/1930)** và **Luận cương chính trị (10/1930)**. Vì sao quan điểm của Cương lĩnh 02/1930 thể hiện sự vận dụng sáng tạo chủ nghĩa Mác – Lênin vào thực tiễn Việt Nam?',
              thinkingSteps: [
                'Xác định 2 điểm khác biệt cốt lõi nhất: (1) Xác định mâu thuẫn chủ yếu & nhiệm vụ hàng đầu; (2) Xác định lực lượng cách mạng và thái độ với các giai tầng trung gian.',
                'Giữ thái độ đánh giá khách quan, khoa học: Luận cương 10/1930 vẫn có những đóng góp lớn (vai trò lãnh đạo của Đảng, phương pháp cách mạng, đoàn kết quốc tế), hạn chế xuất phát từ việc chưa nắm vững đặc điểm xã hội thuộc địa và chịu ảnh hưởng khuynh hướng "tả" của Quốc tế Cộng sản.',
                'Chứng minh tính đúng đắn của Cương lĩnh 02/1930 bằng thực tiễn lịch sử: HNTW 8 (05/1941) khẳng định lại tinh thần này và đưa Cách mạng Tháng Tám 1945 tới thắng lợi.',
              ],
              solutionSteps: [
                {
                  type: 'bullets',
                  title: '1. Hai điểm khác biệt cơ bản nhất',
                  items: [
                    '**Về nhiệm vụ hàng đầu:** Cương lĩnh 02/1930 xác định mâu thuẫn chủ yếu là mâu thuẫn dân tộc nên đặt nhiệm vụ **chống đế quốc, giải phóng dân tộc** lên hàng đầu. Trong khi đó, Luận cương 10/1930 nhấn mạnh song song "vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền", chưa đặt nhiệm vụ giải phóng dân tộc lên vị trí số một.',
                    '**Về lực lượng cách mạng:** Cương lĩnh 02/1930 xác định công – nông là lực lượng cơ bản nhưng chủ trương **tập hợp rộng rãi** tiểu tư sản, trí thức, trung nông và tranh thủ/trung lập phú nông, trung tiểu địa chủ, tư sản dân tộc. Ngược lại, Luận cương 10/1930 thu hẹp động lực chủ yếu trong công nhân và nông dân, chưa thấy hết mặt tích cực yêu nước của các tầng lớp trung gian.',
                  ],
                },
                {
                  type: 'text',
                  title: '2. Giá trị sáng tạo của Cương lĩnh 02/1930',
                  content:
                    'Cương lĩnh 02/1930 không rập khuôn mô hình đấu tranh giai cấp ở các nước tư bản phát triển châu Âu, mà xuất phát trực tiếp từ **thực tiễn xã hội thuộc địa nửa phong kiến Việt Nam**, giải quyết hài hòa mối quan hệ giữa vấn đề **dân tộc** và vấn đề **giai cấp**. Sự đúng đắn ấy được thực tiễn kiểm chứng khi Hội nghị Trung ương 8 (05/1941) kế thừa và phát triển thành công đường lối đại đoàn kết trong Mặt trận Việt Minh, làm nên thắng lợi Cách mạng Tháng Tám 1945.',
                },
              ],
              pitfalls: [
                'Phủ nhận sạch trơn giá trị của Luận cương 10/1930 (sai phương pháp lịch sử: vẫn cần ghi nhận điểm thống nhất về mục tiêu đi lên CNXH, vai trò lãnh đạo của Đảng và đoàn kết quốc tế).',
                'Ghi sai tên văn kiện của Cương lĩnh đầu tiên (đúng là *Chánh cương vắn tắt*, *Sách lược vắn tắt* — không nhầm với *Đường Kách mệnh* năm 1927).',
              ],
            },
          ],
          quickChecklist: [
            'Nhớ chính xác thời gian, địa điểm, người chủ trì Hội nghị hợp nhất thành lập Đảng (02/1930) và ngày kỷ niệm 03/02.',
            'Lập bảng so sánh nhanh Cương lĩnh 02/1930 và Luận cương 10/1930 trên 4 tiêu chí trọng tâm.',
            'Phân biệt mốc **mở đầu** chuyển hướng chiến lược (HNTW 6 — 11/1939) và **hoàn chỉnh** chuyển hướng (HNTW 8 — 05/1941).',
            'Nêu được 3 ý nghĩa lịch sử cốt lõi của sự kiện thành lập Đảng Cộng sản Việt Nam.',
          ],
          flashcards: [
            {
              id: 'baa00104-fc1',
              question: 'Những văn kiện nào hợp thành Cương lĩnh chính trị đầu tiên của Đảng (02/1930)?',
              answer:
                '**Chánh cương vắn tắt của Đảng**, **Sách lược vắn tắt của Đảng** (cùng Chương trình tóm tắt và Điều lệ vắn tắt) do Nguyễn Ái Quốc soạn thảo.',
              tag: 'Cương lĩnh 02/1930',
            },
            {
              id: 'baa00104-fc2',
              question: 'Hạn chế lớn nhất của Luận cương chính trị tháng 10/1930 là gì?',
              answer:
                'Chưa đặt nhiệm vụ **giải phóng dân tộc** lên hàng đầu và chưa đánh giá đúng khả năng cách mạng của các giai cấp, tầng lớp yêu nước khác ngoài công – nông (tiểu tư sản, tư sản dân tộc, trung – tiểu địa chủ).',
              tag: 'Luận cương 10/1930',
            },
            {
              id: 'baa00104-fc3',
              question: 'Hội nghị nào đánh dấu Đảng hoàn chỉnh chủ trương chuyển hướng chỉ đạo chiến lược và thành lập Mặt trận Việt Minh?',
              answer:
                '**Hội nghị Ban Chấp hành Trung ương lần thứ 8 (05/1941)** tại Pác Bó (Cao Bằng) do Nguyễn Ái Quốc chủ trì (Mặt trận Việt Minh thành lập ngày 19/05/1941).',
              tag: 'HNTW 8 (1941)',
            },
            {
              id: 'baa00104-fc4',
              question: 'Vì sao sự ra đời của Đảng Cộng sản Việt Nam (1930) là một bước ngoặt vĩ đại của lịch sử dân tộc?',
              answer:
                'Vì đã chấm dứt hoàn toàn cuộc **khủng hoảng sâu sắc về đường lối cứu nước và giai cấp lãnh đạo** kéo dài từ cuối thế kỷ XIX, gắn cách mạng Việt Nam với cách mạng vô sản thế giới.',
              tag: 'Ý nghĩa 1930',
            },
            {
              id: 'baa00104-fc5',
              question: 'Trong giai đoạn 1920–1930, tác phẩm nào của Nguyễn Ái Quốc tập hợp các bài giảng huấn luyện cán bộ tại Quảng Châu (xuất bản 1927)?',
              answer:
                'Tác phẩm **Đường Kách mệnh** (1927), chuẩn bị trực tiếp về mặt tư tưởng, chính trị và tổ chức cho sự ra đời của Đảng.',
              tag: 'Chuẩn bị 1920–1930',
            },
          ],
        },
      ],
    },
  ],
};
