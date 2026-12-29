import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';

export const BAA00103: Subject = {
  code: 'BAA00103',
  name: 'Chủ nghĩa xã hội khoa học',
  shortName: 'CNXHKH',
  category: 'politics',
  accentColor: 'purple',
  exam: EXAM_SCHEDULE.BAA00103,
  hasTheoryUploaded: false,
  chapters: [
    {
      id: 'baa00103-c1',
      number: 1,
      title: 'Sứ mệnh lịch sử của Giai cấp công nhân & Thời kỳ quá độ lên CNXH',
      topics: [
        {
          id: 'baa00103-c1-working-class-mission',
          title: 'Sứ mệnh lịch sử của Giai cấp công nhân & Điều kiện thực hiện',
          summary:
            'Hệ thống hóa khái niệm giai cấp công nhân trên hai phương diện, nội dung sứ mệnh lịch sử ở 3 lĩnh vực và phân tích điều kiện khách quan – nhân tố chủ quan.',
          keywords: [
            'giai cấp công nhân',
            'sứ mệnh lịch sử',
            'điều kiện khách quan',
            'nhân tố chủ quan',
            'đảng cộng sản',
            'liên minh công nông trí thức',
            'thời kỳ quá độ',
            'phương thức sản xuất công nghiệp',
          ],
          isSample: true,
          coreTheory: [
            {
              type: 'callout',
              variant: 'info',
              title: 'Dữ liệu mẫu kiểm thử UI (chưa nạp tài liệu lý thuyết gốc)',
              content:
                'Nội dung mẫu kiểm thử khung ôn tập các môn Lý luận chính trị: sơ đồ hóa luận điểm, nhận diện từ khóa trắc nghiệm/tự luận và Flashcards.',
            },
            {
              type: 'bullets',
              title: 'Hai phương diện cơ bản xác định Giai cấp công nhân',
              items: [
                '**Phương diện Kinh tế – Xã hội:** Là những người lao động trực tiếp hoặc gián tiếp vận hành các công cụ sản xuất có tính chất **công nghiệp ngày càng hiện đại và xã hội hóa cao** (đại biểu cho lực lượng sản xuất tiên tiến).',
                '**Phương diện Chính trị – Xã hội:** Trong chủ nghĩa tư bản, họ không sở hữu tư liệu sản xuất chủ yếu của xã hội, phải bán sức lao động và bị giai cấp tư sản bóc lột giá trị thặng dư $\\implies$ có lợi ích cơ bản đối lập trực tiếp với giai cấp tư sản.',
              ],
            },
            {
              type: 'table',
              title: 'Nội dung Sứ mệnh lịch sử của Giai cấp công nhân trên 3 lĩnh vực',
              headers: ['Lĩnh vực', 'Nội dung cốt lõi', 'Mục tiêu định hướng'],
              rows: [
                ['**Kinh tế**', 'Là nhân tố hàng đầu của lực lượng sản xuất xã hội hóa cao; tạo tiền đề vật chất – kỹ thuật cho xã hội mới', 'Giải phóng lực lượng sản xuất, xây dựng quan hệ sản xuất công hữu phù hợp, nâng cao năng suất lao động'],
                ['**Chính trị – Xã hội**', 'Dưới sự lãnh đạo của Đảng Cộng sản, lật đổ quyền thống trị cũ, giành chính quyền về tay nhân dân', 'Thiết lập nhà nước kiểu mới mang bản chất giai cấp công nhân, thực hiện dân chủ và công bằng xã hội'],
                ['**Văn hóa – Tư tưởng**', 'Cải tạo cái cũ lỗi thời, xây dựng hệ giá trị mới (lao động, công bằng, dân chủ, bình đẳng, tự do)', 'Củng cố ý thức hệ tiên tiến của giai cấp công nhân (chủ nghĩa Mác – Lênin), phát triển con người mới XHCN'],
              ],
            },
            {
              type: 'bullets',
              title: 'Điều kiện quy định và thực hiện Sứ mệnh lịch sử',
              items: [
                '**Điều kiện khách quan (2 yếu tố):** (1) Địa vị kinh tế của giai cấp công nhân (đại diện cho LLSX hiện đại); (2) Địa vị chính trị – xã hội (có tính tổ chức kỷ luật cao, tinh thần cách mạng triệt để, bản chất quốc tế).',
                '**Nhân tố chủ quan (3 yếu tố):** (1) Sự phát triển của bản thân giai cấp công nhân về số lượng và chất lượng; (2) **Đảng Cộng sản** — *nhân tố chủ quan quan trọng nhất*; (3) Xây dựng khối **liên minh giai cấp** giữa công nhân – nông dân và các tầng lớp lao động khác.',
              ],
            },
          ],
          intuitionAndThinking: {
            conceptIntuition: [
              {
                type: 'callout',
                variant: 'intuition',
                title: '[Gợi ý tư duy] Logic xuyên suốt: Vì sao chỉ Giai cấp công nhân mới mang sứ mệnh lịch sử?',
                content:
                  '[Gợi ý tư duy] Đừng học vẹt rời rạc! Hãy nhớ chuỗi nhân–quả của chủ nghĩa duy vật lịch sử: **Sản xuất đại công nghiệp** $\\to$ tạo ra **giai cấp công nhân** có tính tập trung, kỷ luật, gắn với LLSX xã hội hóa cao $\\to$ lợi ích của họ **thống nhất với xu hướng phát triển của lịch sử** và với đa số nhân dân lao động $\\to$ họ trở thành giai cấp duy nhất có đủ phẩm chất lãnh đạo cuộc cách mạng xóa bỏ áp bức, xây dựng xã hội mới.',
              },
            ],
            derivations: [
              {
                type: 'bullets',
                title: 'Chuỗi lập luận chuẩn khi viết bài tự luận phân tích vai trò Đảng Cộng sản',
                items: [
                  '**Bước 1 (Quy luật ra đời):** Đảng Cộng sản ra đời là sản phẩm của sự kết hợp giữa **Chủ nghĩa xã hội khoa học (Chủ nghĩa Mác – Lênin)** với **phong trào công nhân** (tại Việt Nam có thêm yếu tố thứ ba là **phong trào yêu nước**).',
                  '**Bước 2 (Chuyển biến về chất):** Trước khi có Đảng, phong trào công nhân mang tính **tự phát** (đòi tăng lương, giảm giờ làm). Khi có Đảng lãnh đạo, phong trào chuyển lên trình độ **tự giác** (có cương lĩnh, đường lối chính trị rõ ràng).',
                  '**Bước 3 (Kết luận):** Đảng là đội tiên phong, bộ tham mưu chiến đấu, đảm bảo sự thống nhất về tư tưởng và hành động nên là **nhân tố chủ quan quan trọng nhất** quyết định thắng lợi của sứ mệnh lịch sử.',
                ],
              },
            ],
            patterns: [
              {
                signal:
                  'Đề trắc nghiệm hỏi: "Yếu tố nào quyết định khách quan sứ mệnh lịch sử của giai cấp công nhân?" hoặc "Nguyên nhân sâu xa?".',
                method: 'Tìm ngay từ khóa **Địa vị kinh tế** / **đại diện cho phương thức sản xuất tiên tiến (LLSX xã hội hóa cao)**.',
                note: 'Phân biệt với câu hỏi "Nhân tố **chủ quan** quan trọng nhất" → đáp án là **Đảng Cộng sản**.',
              },
              {
                signal:
                  'Đề hỏi về đặc điểm nổi bật nhất của **Thời kỳ quá độ lên chủ nghĩa xã hội**.',
                method: 'Chọn luận điểm: **Tồn tại đan xen và đấu tranh giữa những nhân tố của xã hội mới (CNXH) và tàn dư của xã hội cũ trên mọi lĩnh vực**.',
                note: 'Trong kinh tế biểu hiện rõ nhất là nền **kinh tế nhiều thành phần**.',
              },
              {
                signal:
                  'Đề tự luận yêu cầu "Liên hệ giai cấp công nhân Việt Nam hiện nay".',
                method: 'Nhấn mạnh 3 ý: (1) Gắn với công nghiệp hóa – hiện đại hóa & kinh tế tri thức; (2) Đa dạng cơ cấu ngành nghề, tăng tỷ lệ công nhân tri thức; (3) Giữ vững vai trò lãnh đạo thông qua Đảng Cộng sản Việt Nam.',
                note: 'Luôn gắn liên hệ thực tiễn với bối cảnh chuyển đổi số và hội nhập quốc tế để đạt điểm tối đa.',
              },
            ],
          },
          workedExamples: [
            {
              id: 'baa00103-ex1-party-role',
              title: 'Câu hỏi tự luận trọng tâm: Vai trò quyết định của Đảng Cộng sản trong sứ mệnh lịch sử GCCN',
              difficulty: 'medium',
              problem:
                'Phân tích vì sao Đảng Cộng sản là **nhân tố chủ quan quan trọng nhất** để giai cấp công nhân thực hiện thắng lợi sứ mệnh lịch sử của mình? Rút ra liên hệ ngắn với thực tiễn Việt Nam.',
              thinkingSteps: [
                'Xác định đúng trọng tâm câu hỏi: nằm ở mục **Nhân tố chủ quan** (không lan man sang phần điều kiện khách quan).',
                'Dựng dàn ý 4 luận điểm rõ ràng: (1) Quy luật hình thành Đảng; (2) Mối quan hệ Đảng – Giai cấp công nhân; (3) Chuyển hóa phong trào từ tự phát sang tự giác; (4) Liên hệ quy luật đặc thù ra đời Đảng Cộng sản Việt Nam.',
                'Trình bày từng ý theo cấu trúc **Luận điểm in đậm → Giải thích ngắn gọn → Khẳng định chốt** để giảng viên chấm điểm dễ bắt ý.',
              ],
              solutionSteps: [
                {
                  type: 'bullets',
                  title: 'Dàn ý trình bày đạt trọn điểm tự luận',
                  items: [
                    '**1. Quy luật ra đời của Đảng Cộng sản:** Đảng Cộng sản là sự kết hợp giữa **Chủ nghĩa Mác – Lênin** với **phong trào công nhân**. Nhờ đó, Đảng đại biểu trung thành cho lợi ích của giai cấp công nhân, nhân dân lao động và cả dân tộc.',
                    '**2. Đưa phong trào công nhân từ tự phát lên tự giác:** Giai cấp công nhân có tiềm năng cách mạng lớn nhưng tự bản thân phong trào chỉ dừng ở đấu tranh kinh tế (tự phát). Đảng trang bị lý luận khoa học, đề ra **Cương lĩnh, đường lối, chiến lược** để giai cấp công nhân nhận thức đầy đủ sứ mệnh chính trị của mình.',
                    '**3. Bộ tham mưu chiến đấu và hạt nhân đoàn kết:** Đảng tổ chức, giáo dục, giác ngộ và tập hợp không chỉ giai cấp công nhân mà còn xây dựng khối **liên minh công – nông – trí thức**, tạo sức mạnh tổng hợp đánh bại các thế lực phản động và xây dựng thành công CNXH.',
                    '**4. Liên hệ Việt Nam:** Đảng Cộng sản Việt Nam ra đời (03/02/1930) là sự kết hợp của **3 yếu tố**: Chủ nghĩa Mác – Lênin, phong trào công nhân và **phong trào yêu nước**. Hiện nay, xây dựng chỉnh đốn Đảng trong sạch vững mạnh gắn với phát triển đội ngũ công nhân tri thức là điều kiện tiên quyết để thực hiện mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh.',
                  ],
                },
              ],
              pitfalls: [
                'Nhầm lẫn giữa **điều kiện khách quan** (địa vị kinh tế – chính trị) và **nhân tố chủ quan** (sự trưởng thành của giai cấp, Đảng Cộng sản, liên minh giai cấp).',
                'Khi liên hệ Việt Nam, quên yếu tố đặc thù thứ ba là **phong trào yêu nước** trong công thức ra đời Đảng Cộng sản Việt Nam.',
              ],
            },
          ],
          quickChecklist: [
            'Trình bày được 2 phương diện xác định giai cấp công nhân (Kinh tế – xã hội và Chính trị – xã hội).',
            'Nhớ đầy đủ 3 lĩnh vực của sứ mệnh lịch sử: Kinh tế, Chính trị – xã hội, Văn hóa – tư tưởng.',
            'Phân biệt dứt khoát 2 điều kiện khách quan và 3 nhân tố chủ quan (nhấn mạnh Đảng Cộng sản).',
            'Nắm quy luật ra đời chung của Đảng Cộng sản (2 yếu tố) và quy luật đặc thù ở Việt Nam (3 yếu tố).',
          ],
          flashcards: [
            {
              id: 'baa00103-fc1',
              question: 'Phạm trù trung tâm, hạt nhân lý luận của Chủ nghĩa xã hội khoa học là gì?',
              answer:
                '**Sứ mệnh lịch sử thế giới của giai cấp công nhân**.',
              tag: 'Trọng tâm',
            },
            {
              id: 'baa00103-fc2',
              question: 'Nhân tố chủ quan quan trọng nhất để giai cấp công nhân hoàn thành sứ mệnh lịch sử là gì?',
              answer:
                'Sự ra đời và lãnh đạo đúng đắn của **Đảng Cộng sản** — đội tiên phong chính trị của giai cấp công nhân.',
              tag: 'Nhân tố chủ quan',
            },
            {
              id: 'baa00103-fc3',
              question: 'Quy luật ra đời chung của Đảng Cộng sản khác với quy luật ra đời của Đảng Cộng sản Việt Nam ở điểm nào?',
              answer:
                'Quy luật chung: Chủ nghĩa Mác – Lênin + Phong trào công nhân. Ở Việt Nam có thêm yếu tố thứ ba đặc thù là **Phong trào yêu nước**.',
              tag: 'Liên hệ VN',
            },
            {
              id: 'baa00103-fc4',
              question: 'Đặc điểm nổi bật nhất của Thời kỳ quá độ lên chủ nghĩa xã hội là gì?',
              answer:
                'Là sự **tồn tại đan xen và đấu tranh** giữa các nhân tố của xã hội mới (XHCN) và tàn dư của xã hội cũ trên tất cả các lĩnh vực kinh tế, chính trị, tư tưởng – văn hóa, xã hội.',
              tag: 'Thời kỳ quá độ',
            },
            {
              id: 'baa00103-fc5',
              question: 'Cơ sở kinh tế của nền dân chủ xã hội chủ nghĩa là gì?',
              answer:
                'Chế độ **công hữu** về những tư liệu sản xuất chủ yếu của xã hội nhằm thỏa mãn ngày càng cao nhu cầu vật chất và tinh thần của toàn thể nhân dân lao động.',
              tag: 'Dân chủ XHCN',
            },
          ],
        },
      ],
    },
  ],
};
