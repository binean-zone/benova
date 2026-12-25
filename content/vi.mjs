/**
 * NGUỒN NỘI DUNG tiếng Việt cho cả bốn trang: trang chủ, NOVA, ORDO và LUNA.
 *
 * Mỗi trang là một danh sách khối (`blocks`); `scripts/build.mjs` dựng từng
 * khối theo `type`. Liên kết viết bằng `to`: tên trang (`nova`), trang kèm
 * mục (`home#status`) hoặc mục trong trang hiện tại (`#contact`).
 * Sửa file này thì sửa cả `en.mjs`: build sẽ dừng nếu hai bản lệch cấu trúc.
 */
export default {
  locale: { code: 'vi', path: '', label: 'Tiếng Việt', short: 'VI', og: 'vi_VN' },

  ui: {
    skip: 'Bỏ qua điều hướng',
    mainNav: 'Điều hướng chính',
    footerNav: 'Liên kết cuối trang',
    openMenu: 'Mở menu',
    closeMenu: 'Đóng menu',
    theme: 'Đổi giao diện sáng/tối',
    language: 'Chọn ngôn ngữ',
    homeLink: 'Binean, về trang chủ',
    contact: 'Liên hệ',
    preview: 'Bản thiết kế',
    scroll: 'Vuốt ngang để xem hết màn hình.',
    people: 'Con người',
    applications: 'Ứng dụng',
  },

  nav: [
    { label: 'Mô hình NOVA', to: 'nova' },
    { label: 'ORDO', to: 'ordo' },
    { label: 'LUNA', to: 'luna' },
    { label: 'Hiện trạng', to: 'home#status' },
  ],

  footer: {
    blurb: 'Binean phát triển NOVA, mô hình kiến trúc cho phần mềm nghiệp vụ.',
    columns: [
      {
        title: 'Mô hình NOVA',
        links: [
          { label: 'Tổng quan', to: 'nova' },
          { label: 'Nexus', to: 'nova#nexus' },
          { label: 'Orbit', to: 'nova#orbit' },
          { label: 'Vista', to: 'nova#vista' },
          { label: 'AIRA', to: 'nova#aira' },
        ],
      },
      {
        title: 'Dự án',
        links: [
          { label: 'ORDO', to: 'ordo' },
          { label: 'LUNA', to: 'luna' },
          { label: 'Hiện trạng', to: 'home#status' },
        ],
      },
    ],
    contactTitle: 'Liên hệ',
    copyright: '© 2026 Binean.',
    privacy: 'Trang không dùng cookie quảng cáo. Lượt truy cập được đo ở dạng tổng hợp bởi dịch vụ hạ tầng mạng của trang, không dùng cookie. Lựa chọn giao diện được lưu trên trình duyệt của bạn.',
  },

  notFound: {
    title: 'Không tìm thấy trang',
    desc: 'Đường dẫn bạn mở không tồn tại hoặc đã thay đổi.',
    home: 'Về trang chủ',
  },

  pages: {
    /* ------------------------------------------------------------ home -- */
    home: {
      seo: {
        title: 'Binean — NOVA, kiến trúc cho phần mềm nghiệp vụ',
        description: 'Binean phát triển NOVA, mô hình kiến trúc tách phần mềm nghiệp vụ thành bốn nhóm độc lập: nền tảng, backend ứng dụng, giao diện và phần mở rộng AI.',
        social: 'Bốn nhóm độc lập: nền tảng, backend ứng dụng, giao diện và phần mở rộng AI.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Binean · Mô hình kiến trúc NOVA',
          title: 'Kiến trúc cho phần\u00a0mềm nghiệp\u00a0vụ.',
          accent: 'Rõ từng lớp. Kiểm\u00a0soát từng\u00a0bước.',
          lead: 'NOVA tách phần mềm nghiệp vụ thành bốn nhóm độc lập: nền tảng, backend ứng dụng, giao diện và phần mở rộng AI. Mỗi nhóm được thiết kế để thay đổi theo nhịp riêng, không kéo theo cả hệ thống.',
          actions: [
            { label: 'Xem mô hình NOVA', to: 'nova' },
            { label: 'Xem hai dự án', to: '#projects' },
          ],
          note: 'NOVA đang được phát triển. Hiện trạng từng phần được ghi rõ ở cuối trang.',
          figure: {
            kind: 'orbit',
            label: 'Sơ đồ NOVA: Binean ở giữa, bốn nhóm Nexus, Orbit, Vista và AIRA quay quanh.',
            nodes: [
              { key: 'N', role: 'Nền tảng' },
              { key: 'O', role: 'Backend ứng dụng' },
              { key: 'V', role: 'Giao diện' },
              { key: 'A', role: 'Mở rộng AI' },
            ],
          },
        },
        {
          type: 'families',
          id: 'model',
          eyebrow: 'Mô hình NOVA',
          title: 'Bốn chữ cái, bốn trách nhiệm.',
          lead: 'N, O, V, A là bốn nhóm của mô hình. Mỗi ứng dụng nghiệp vụ được xây từ cả bốn, và mỗi nhóm chỉ giữ một trách nhiệm.',
          items: [
            { key: 'N', role: 'Nền tảng', desc: 'Phần lõi dùng chung cho mọi ứng dụng: mô tả dữ liệu và màn hình, điều phối luồng công việc, đăng nhập và phân quyền.' },
            { key: 'O', role: 'Backend ứng dụng', desc: 'Backend riêng của từng ứng dụng: phục vụ nghiệp vụ cho giao diện và kết nối với các hệ thống sẵn có.' },
            { key: 'V', role: 'Giao diện độc lập', desc: 'Một không gian làm việc cho mọi ứng dụng, với cùng cách dùng menu, tab, biểu mẫu và bảng dữ liệu.' },
            { key: 'A', role: 'Mở rộng AI', desc: 'Đưa tác nhân AI vào làm việc như một thành viên của đội ngũ, trong phạm vi được giao.' },
          ],
          more: { label: 'Đọc về mô hình NOVA', to: 'nova' },
        },
        {
          type: 'features',
          id: 'principles',
          tone: 'alt',
          eyebrow: 'Nguyên tắc thiết kế',
          title: 'Thiết kế để kiểm soát được.',
          lead: 'Ba nguyên tắc áp dụng cho mọi ứng dụng xây trên NOVA.',
          items: [
            { icon: 'layers', title: 'Thay đổi từng lớp', desc: 'Giao diện, backend và nền tảng tách rời nhau, nên mỗi phần có thể thay đổi và kiểm thử riêng.' },
            { icon: 'flow', title: 'Mỗi bước có kết quả rõ ràng', desc: 'Một luồng công việc đi qua từng bước với trạng thái được ghi lại. Khi một bước không đi tiếp được, việc được chuyển đến đúng người.' },
            { icon: 'decide', title: 'Con người quyết định', desc: 'Tác nhân AI làm việc trong phạm vi được giao. Duyệt kế hoạch, trả lời câu hỏi và quyết định khi có vướng mắc là việc của con người.' },
          ],
        },
        {
          type: 'showcase',
          id: 'projects',
          eyebrow: 'Dự án trên NOVA',
          title: 'Hai dự án, một kiến trúc.',
          lead: 'ORDO và LUNA dùng chung nền tảng, chung không gian làm việc và chung cách kiểm soát.',
          product: {
            tag: 'Đang phát triển',
            name: 'ORDO',
            kicker: 'Quản lý công việc cho đội ngũ người và AI',
            desc: 'Một chủ đề công việc được chia thành các đơn vị nhỏ. Tác nhân AI thực hiện và review chéo; con người duyệt kế hoạch, trả lời câu hỏi và quyết định khi có vướng mắc.',
            link: { label: 'Xem ORDO', to: 'ordo' },
          },
          shots: [
            {
              shot: 'home',
              title: 'Việc đang chờ bạn',
              caption: 'Ba loại việc cần con người: quyết định, phê duyệt và trả lời. Bên phải là các thành viên AI đang làm việc.',
              alt: 'Bản thiết kế màn hình chính của ORDO: danh sách việc đang chờ người dùng quyết định, phê duyệt và trả lời, các chủ đề đang chạy và các thành viên AI đang trực.',
            },
          ],
          disclaimer: 'Hình trên là bản thiết kế giao diện với dữ liệu mẫu, chưa phải sản phẩm đã phát hành.',
          second: {
            tag: 'Có bản trình diễn',
            name: 'LUNA',
            kicker: 'Hiện đại hóa hệ thống lõi bảo hiểm',
            desc: 'Giữ nghiệp vụ và dữ liệu đang vận hành, mở thêm cách kết nối và một không gian làm việc mới, rồi chuyển đổi từng nghiệp vụ khi đủ điều kiện.',
            link: { label: 'Xem LUNA', to: 'luna' },
          },
        },
        {
          type: 'status',
          id: 'status',
          tone: 'alt',
          eyebrow: 'Hiện trạng',
          title: 'Đang ở đâu, nói rõ.',
          lead: 'NOVA đang được phát triển. Bảng dưới đây ghi trạng thái của từng phần ở lần cập nhật gần nhất.',
          rows: [
            { name: 'Bốn nhóm của NOVA', desc: 'Nền tảng, backend ứng dụng, giao diện và phần mở rộng AI. Nền tảng là trọng tâm hiện nay.', state: 'Đang phát triển', tone: 'progress' },
            { name: 'ORDO', desc: 'Quản lý công việc cho đội ngũ người và AI. Đang xây trên NOVA; các hình trên trang là bản thiết kế mục tiêu.', state: 'Đang phát triển', tone: 'progress' },
            { name: 'LUNA', desc: 'Hiện đại hóa hệ thống lõi bảo hiểm. Có bản trình diễn chạy với phần mềm mẫu; mức sẵn sàng với từng hệ thống cụ thể được xác nhận qua đánh giá.', state: 'Có bản trình diễn', tone: 'demo' },
          ],
          note: 'Chưa có sản phẩm nào phát hành thương mại. Cập nhật tháng 12/2026.',
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Trao đổi với Binean.',
          lead: 'Bạn muốn hiểu thêm về mô hình NOVA, xem bản trình diễn hoặc có một bài toán cụ thể? Hãy gửi email cho chúng tôi.',
          action: { label: 'Gửi email cho Binean', subject: 'Binean - Trao đổi về NOVA', body: 'Tôi quan tâm đến:\nTổ chức và vai trò của tôi:\nBài toán hoặc câu hỏi:\n' },
          note: 'Trao đổi ban đầu qua email.',
        },
      ],
    },

    /* ------------------------------------------------------------ nova -- */
    nova: {
      seo: {
        title: 'NOVA — mô hình kiến trúc của Binean',
        description: 'NOVA gồm bốn nhóm: Nexus là nền tảng, Orbit là backend ứng dụng, Vista là giao diện độc lập và AIRA đưa tác nhân AI vào công việc.',
        social: 'Nexus, Orbit, Vista và AIRA: bốn nhóm của một mô hình.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Mô hình NOVA',
          title: 'Bốn nhóm, một\u00a0mô\u00a0hình.',
          accent: 'Mỗi nhóm một trách\u00a0nhiệm.',
          lead: 'NOVA là mô hình kiến trúc của Binean. Nó quy định phần nào thuộc nền tảng, phần nào thuộc ứng dụng, phần nào thuộc giao diện, và tác nhân AI tham gia ở đâu.',
          actions: [
            { label: 'Xem bốn nhóm', to: '#nexus' },
            { label: 'Câu hỏi thường gặp', to: '#faq' },
          ],
          figure: {
            kind: 'layers',
            label: 'Sơ đồ các lớp của NOVA: con người làm việc trong Vista, bên dưới là backend ứng dụng Orbit và nền tảng Nexus; AIRA đưa tác nhân AI vào cùng luồng công việc.',
            people: 'Con người',
            agents: 'Tác nhân AI',
            rows: [
              { key: 'V', role: 'Giao diện độc lập', chips: ['Một không gian làm việc'] },
              { key: 'O', role: 'Backend ứng dụng', chips: ['ORDO', 'LUNA'] },
              { key: 'N', role: 'Nền tảng', chips: ['Dữ liệu và màn hình', 'Luồng công việc', 'Đăng nhập'] },
            ],
            side: { key: 'A', role: 'Mở rộng AI', chips: ['Tác nhân'] },
          },
        },
        {
          type: 'family',
          id: 'nexus',
          key: 'N',
          role: 'Nền tảng',
          title: 'Phần lõi mà mọi ứng dụng dùng chung.',
          lead: 'Nexus giữ những thứ ứng dụng nào cũng cần, để mỗi ứng dụng không phải tự xây lại.',
          points: [
            { title: 'Một cách mô tả dữ liệu và màn hình', desc: 'Kiểu dữ liệu, biểu mẫu và bảng được mô tả một lần và hiểu giống nhau ở backend lẫn giao diện.' },
            { title: 'Luồng công việc nhiều bước', desc: 'Việc đi qua từng bước với trạng thái rõ ràng. Bước nào cần con người thì dừng lại chờ đúng người.' },
            { title: 'Một lần đăng nhập', desc: 'Binean ID cấp quyền cho mọi ứng dụng. Mật khẩu chỉ đi tới Binean ID, không tới ứng dụng.' },
          ],
          state: 'Đang phát triển · trọng tâm hiện nay',
          shot: {
            shot: 'signin',
            caption: 'Bản thiết kế trang đăng nhập Binean ID.',
            alt: 'Bản thiết kế trang đăng nhập Binean ID với ô tên đăng nhập và mật khẩu.',
          },
        },
        {
          type: 'family',
          id: 'orbit',
          key: 'O',
          tone: 'alt',
          role: 'Backend ứng dụng',
          title: 'Mỗi ứng dụng một backend, trên nền tảng chung.',
          lead: 'Orbit là vị trí của backend ứng dụng: phục vụ nghiệp vụ cho giao diện và làm việc với các hệ thống sẵn có của doanh nghiệp. Mỗi dự án có backend của mình ở vị trí này: ORDO trong stack của ORDO, LUNA trong stack của LUNA.',
          points: [
            { title: 'Kết nối với hệ thống sẵn có', desc: 'Ứng dụng mới dùng được chương trình và dữ liệu đang vận hành. Mức tương thích được đánh giá theo từng hệ thống.' },
            { title: 'Trả về dữ liệu, kết quả và mô tả màn hình', desc: 'Backend nói rõ cần hiển thị gì. Giao diện chỉ việc dựng lại theo cùng một cách.' },
            { title: 'Ranh giới rõ với nghiệp vụ gốc', desc: 'Quyền và quy tắc nghiệp vụ vẫn thuộc về hệ thống chịu trách nhiệm về chúng.' },
          ],
          state: 'Đang phát triển · đã phục vụ bản trình diễn của LUNA',
        },
        {
          type: 'family',
          id: 'vista',
          key: 'V',
          role: 'Giao diện độc lập',
          title: 'Một không gian làm việc cho mọi ứng dụng.',
          lead: 'Vista không gắn với một ứng dụng nào. Người dùng học cách dùng một lần và gặp lại nó ở mọi nghiệp vụ.',
          points: [
            { title: 'Cùng một khung làm việc', desc: 'Thanh điều hướng, các ngăn và tab giống nhau ở mọi ứng dụng.' },
            { title: 'Màn hình dựng từ mô tả', desc: 'Biểu mẫu và bảng dữ liệu được dựng từ mô tả do backend gửi tới, bằng cùng một bộ thành phần.' },
            { title: 'Định dạng nhất quán', desc: 'Số, tiền và ngày hiển thị theo cùng một quy ước ở mọi màn hình.' },
          ],
          state: 'Đang phát triển · dùng chung cho cả hai dự án',
          shot: {
            shot: 'thread',
            caption: 'Bản thiết kế khung làm việc của Vista trong ORDO: điều hướng bên trái, nội dung ở giữa, chi tiết bên phải.',
            alt: 'Bản thiết kế khung làm việc ba ngăn của Vista với danh sách chủ đề, luồng trao đổi và bảng chi tiết.',
          },
        },
        {
          type: 'family',
          id: 'aira',
          key: 'A',
          tone: 'alt',
          role: 'Mở rộng AI',
          title: 'Tác nhân AI là thành viên của đội ngũ.',
          lead: 'AIRA đưa tác nhân AI vào cùng luồng công việc với con người, với vị trí và phạm vi được giao rõ ràng.',
          points: [
            { title: 'Làm việc trong phạm vi được giao', desc: 'Mỗi thành viên AI nhận việc theo vị trí của mình trong tổ chức.' },
            { title: 'Chạy trong hạ tầng của tổ chức', desc: 'AIRA được thiết kế để chạy gần mã nguồn và dữ liệu của tổ chức.' },
            { title: 'Con người giữ quyền quyết định', desc: 'Duyệt kế hoạch, trả lời câu hỏi và quyết định khi có vướng mắc là việc của con người.' },
          ],
          state: 'Đang phát triển',
        },
        {
          type: 'steps',
          id: 'together',
          eyebrow: 'Phối hợp',
          title: 'Một việc đi qua NOVA như thế nào.',
          lead: 'Bốn nhóm tách rời nhưng cùng phục vụ một luồng.',
          items: [
            { title: 'Người dùng thao tác trong Vista', desc: 'Mọi nghiệp vụ mở ra trong cùng một không gian làm việc.' },
            { title: 'Backend ứng dụng xử lý', desc: 'Orbit thực hiện nghiệp vụ và gọi tới hệ thống sẵn có khi cần.' },
            { title: 'Nền tảng điều phối', desc: 'Nexus đưa việc qua từng bước và ghi lại kết quả.' },
            { title: 'Việc trở lại đúng người', desc: 'Bước cần quyết định được giao cho một người hoặc một tác nhân AI trong phạm vi của họ.' },
          ],
        },
        {
          type: 'apps',
          id: 'apps',
          tone: 'alt',
          eyebrow: 'Dự án trên NOVA',
          title: 'Mô hình được kiểm chứng bằng hai\u00a0dự\u00a0án.',
          items: [
            { tag: 'Đang phát triển', name: 'ORDO', kicker: 'Quản lý công việc cho đội ngũ người và AI', desc: 'Con người và tác nhân AI cùng hoàn thành công việc theo một quy trình có kiểm soát.', link: { label: 'Xem ORDO', to: 'ordo' } },
            { tag: 'Có bản trình diễn', name: 'LUNA', kicker: 'Hiện đại hóa hệ thống lõi bảo hiểm', desc: 'Mở rộng trên hệ thống lõi hiện có, chuyển đổi từng nghiệp vụ khi đủ điều kiện.', link: { label: 'Xem LUNA', to: 'luna' } },
          ],
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Hỏi đáp',
          title: 'Câu hỏi thường gặp.',
          items: [
            { q: 'NOVA là sản phẩm hay kiến trúc?', a: 'NOVA là mô hình kiến trúc. Sản phẩm là các dự án xây trên mô hình đó; hai dự án đầu tiên là ORDO và LUNA.' },
            { q: 'NOVA có chỉ dành cho bảo hiểm không?', a: 'Không. LUNA, dự án bảo hiểm, là dự án đầu tiên. Mô hình không gắn với một ngành nào; ORDO là dự án quản lý công việc trên cùng mô hình.' },
            { q: 'Có phải dùng cả bốn nhóm cùng lúc không?', a: 'Bốn nhóm được thiết kế tách rời. Phạm vi áp dụng được xác định theo từng bài toán cụ thể.' },
            { q: 'Tác nhân AI được tự quyết định những gì?', a: 'Tác nhân AI làm việc trong phạm vi được giao. Duyệt kế hoạch, trả lời câu hỏi và quyết định khi có vướng mắc do con người thực hiện.' },
            { q: 'Hiện đã dùng được chưa?', a: 'NOVA đang được phát triển và chưa có sản phẩm phát hành thương mại. Hiện trạng từng phần được ghi ở trang chủ.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Trao đổi về mô hình NOVA.',
          lead: 'Chia sẻ bài toán của bạn. Chúng tôi sẽ cùng xem mô hình phù hợp ở đâu và chưa phù hợp ở đâu.',
          action: { label: 'Gửi email cho Binean', subject: 'Binean - Trao đổi về mô hình NOVA', body: 'Tôi quan tâm đến:\nTổ chức và vai trò của tôi:\nBài toán hoặc câu hỏi:\n' },
          note: 'Trao đổi ban đầu qua email.',
        },
      ],
    },

    /* ------------------------------------------------------------ ordo -- */
    ordo: {
      seo: {
        title: 'ORDO — Quản lý công việc cho đội ngũ người và AI',
        description: 'ORDO chia một chủ đề công việc thành các đơn vị nhỏ: tác nhân AI thực hiện và review chéo, con người duyệt kế hoạch, trả lời câu hỏi và quyết định.',
        social: 'Tác nhân AI thực hiện và review chéo. Con người duyệt, trả lời và quyết định.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Dự án trên NOVA · ORDO',
          title: 'Quản lý công việc cho đội\u00a0ngũ người\u00a0và\u00a0AI.',
          accent: 'AI thực hiện. Con\u00a0người quyết\u00a0định.',
          lead: 'ORDO chia một chủ đề công việc thành các đơn vị nhỏ. Tác nhân AI thực hiện và review chéo từng đơn vị; con người duyệt kế hoạch, trả lời câu hỏi và quyết định khi có vướng mắc.',
          actions: [
            { label: 'Xem các màn hình', to: '#screens' },
            { label: 'Cách một chủ đề chạy', to: '#flow' },
          ],
          note: 'ORDO đang được phát triển. Các hình trên trang là bản thiết kế với dữ liệu mẫu, chưa phải sản phẩm đã phát hành.',
          figure: {
            kind: 'shot',
            shot: 'home',
            caption: 'Màn hình chính: việc đang chờ bạn, các chủ đề đang chạy và các thành viên AI đang trực.',
            alt: 'Bản thiết kế màn hình chính của ORDO: danh sách việc đang chờ người dùng quyết định, phê duyệt và trả lời, các chủ đề đang chạy và các thành viên AI đang trực.',
          },
        },
        {
          type: 'features',
          id: 'why',
          eyebrow: 'Bài toán',
          title: 'Khi AI làm phần lớn công việc, ai giữ quyền kiểm soát?',
          lead: 'ORDO coi tác nhân AI là thành viên chính thức của đội ngũ và giữ các quyết định quan trọng cho con người.',
          items: [
            { icon: 'layers', title: 'Việc lớn chia thành đơn vị nhỏ', desc: 'Mỗi chủ đề có một kế hoạch gồm các đơn vị nhỏ, đủ rõ để giao, kiểm tra và review riêng.' },
            { icon: 'agent', title: 'Thành viên AI có vị trí rõ ràng', desc: 'Việc được giao theo vị trí trong tổ chức. Thực hiện và review là hai vị trí khác nhau.' },
            { icon: 'decide', title: 'Việc của con người nằm ở một nơi', desc: 'Phê duyệt, câu hỏi và quyết định đang chờ bạn được gom về một màn hình, kèm thời gian đã chờ.' },
          ],
        },
        {
          type: 'shots',
          id: 'screens',
          tone: 'alt',
          eyebrow: 'Bản thiết kế',
          title: 'Theo dõi từng bước, quyết định đúng lúc.',
          lead: 'Hai màn hình dưới đây cho thấy một chủ đề đang chạy và nơi con người ra quyết định.',
          shots: [
            {
              shot: 'flow',
              title: 'Luồng của một chủ đề',
              caption: 'Mỗi đơn vị đi qua các bước chuẩn bị, thực hiện, cổng kiểm tra và review độc lập. Thời gian và lượng token đã dùng được ghi lại.',
              alt: 'Bản thiết kế màn hình luồng công việc của ORDO: sơ đồ các đơn vị với trạng thái từng bước và bảng chi tiết của một bước.',
            },
            {
              shot: 'thread',
              title: 'Quyết định ngay trong luồng trao đổi',
              caption: 'Kết quả từng vòng làm việc và nhận xét của người review nằm trong cùng một luồng. Biểu mẫu quyết định nằm ngay cuối.',
              alt: 'Bản thiết kế màn hình trao đổi của một chủ đề trong ORDO: tin nhắn của các thành viên AI, kết luận review và biểu mẫu quyết định.',
            },
          ],
          disclaimer: 'Các hình trên là bản thiết kế giao diện với dữ liệu mẫu, chưa phải sản phẩm đã phát hành.',
        },
        {
          type: 'steps',
          id: 'flow',
          eyebrow: 'Cách làm việc',
          title: 'Một chủ đề đi qua ORDO như thế nào.',
          lead: 'Từ kế hoạch tới kết quả, mỗi bước có vị trí chịu trách nhiệm và có trạng thái được ghi lại.',
          items: [
            { title: 'Lập và duyệt kế hoạch', desc: 'Chủ đề được chia thành các đơn vị. Con người duyệt kế hoạch trước khi đơn vị đầu tiên bắt đầu.' },
            { title: 'Thực hiện', desc: 'Một thành viên AI nhận đơn vị theo vị trí của mình, thực hiện và chạy các cổng kiểm tra.' },
            { title: 'Review độc lập', desc: 'Một thành viên khác review kết quả. Chưa đạt thì làm lại, trong giới hạn số vòng đã định.' },
            { title: 'Quyết định', desc: 'Hết số vòng hoặc cần một câu trả lời, việc chuyển tới đúng người: làm lại, bỏ đơn vị hoặc trả lời câu hỏi.' },
          ],
        },
        {
          type: 'features',
          id: 'on-nova',
          tone: 'alt',
          eyebrow: 'Trên NOVA',
          title: 'ORDO trong mô hình NOVA.',
          lead: 'Trong bốn nhóm của NOVA, ORDO đứng ở vị trí Orbit: nó là backend ứng dụng. Ba nhóm còn lại là những phần mọi dự án trên NOVA dùng chung.',
          items: [
            { key: 'O', title: 'ORDO là backend ứng dụng', desc: 'ORDO giữ chủ đề, kế hoạch, đơn vị và vị trí, và quyết định việc nào đang chờ ai.' },
            { key: 'V', title: 'Không gian làm việc', desc: 'Danh sách chủ đề, luồng công việc và luồng trao đổi mở ra trong khung làm việc của Vista.' },
            { key: 'N', title: 'Luồng công việc và đăng nhập', desc: 'Nexus đưa từng đơn vị qua các bước, ghi lại kết quả và cấp quyền đăng nhập qua Binean ID.' },
            { key: 'A', title: 'Thành viên AI', desc: 'AIRA đưa tác nhân AI vào làm việc theo vị trí và phạm vi được giao.' },
          ],
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Hỏi đáp',
          title: 'Câu hỏi thường gặp về ORDO.',
          items: [
            { q: 'ORDO đã dùng được chưa?', a: 'Chưa. ORDO đang được phát triển và chưa phát hành. Các hình trên trang là bản thiết kế mục tiêu với dữ liệu mẫu.' },
            { q: 'Tác nhân AI được tự quyết định những gì?', a: 'Tác nhân AI làm việc trong phạm vi được giao. Duyệt kế hoạch, trả lời câu hỏi và quyết định khi một đơn vị hết số vòng làm lại là việc của con người.' },
            { q: 'ORDO chỉ dành cho việc phát triển phần mềm?', a: 'Các ví dụ trên trang là công việc phần mềm vì đó là loại việc ORDO được xây để phục vụ trước tiên. Mô hình chủ đề, đơn vị và vị trí không gắn với một loại công việc nào.' },
            { q: 'ORDO liên quan gì tới NOVA?', a: 'ORDO là một dự án xây trên NOVA. Trong mô hình này ORDO là backend ứng dụng, ở vị trí của Orbit; nó dùng không gian làm việc Vista, nền tảng Nexus và các thành viên AI của AIRA.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Trao đổi về ORDO.',
          lead: 'Bạn muốn theo dõi tiến độ của ORDO, hoặc kể về cách đội ngũ của bạn làm việc với AI? Hãy gửi email cho chúng tôi.',
          action: { label: 'Gửi email cho Binean', subject: 'Binean - Trao đổi về ORDO', body: 'Tôi quan tâm tới:\nTổ chức và vai trò của tôi:\nCâu hỏi:\n' },
          note: 'Trao đổi ban đầu qua email.',
        },
      ],
    },

    /* ------------------------------------------------------------ luna -- */
    luna: {
      seo: {
        title: 'LUNA — Hiện đại hóa hệ thống lõi bảo hiểm',
        description: 'LUNA giữ nghiệp vụ và dữ liệu đang vận hành, mở thêm cách kết nối và không gian làm việc mới, rồi chuyển đổi từng nghiệp vụ bảo hiểm khi đủ điều kiện.',
        social: 'Giữ nghiệp vụ đang vận hành. Chuyển đổi từng nghiệp vụ khi đủ điều kiện.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Dự án trên NOVA · LUNA',
          title: 'Hiện\u00a0đại\u00a0hóa hệ\u00a0thống lõi\u00a0bảo\u00a0hiểm.',
          accent: 'Từng bước, có\u00a0kiểm\u00a0soát.',
          lead: 'LUNA giữ nghiệp vụ và dữ liệu đang vận hành, mở thêm cách kết nối và một không gian làm việc mới, rồi chuyển đổi từng nghiệp vụ khi đủ điều kiện.',
          actions: [
            { label: 'Đề xuất đánh giá một nghiệp vụ', to: '#contact' },
            { label: 'Xem cách tiếp cận', to: '#approach' },
          ],
          note: 'Có bản trình diễn chạy với phần mềm mẫu. Mức sẵn sàng với từng hệ thống cụ thể được xác nhận qua đánh giá.',
          figure: {
            kind: 'bridge',
            label: 'Sơ đồ cách tiếp cận: hệ thống lõi hiện có được giữ nguyên, LUNA kết nối với nó, Vista đưa nghiệp vụ tới người dùng; ứng dụng đang dùng giữ cách tích hợp quen thuộc.',
            core: { title: 'Hệ thống lõi hiện có', chips: ['Nghiệp vụ', 'Dữ liệu'], note: 'Giữ nguyên' },
            link: { key: 'O', name: 'LUNA', role: 'Kết nối và điều phối' },
            top: { key: 'V', role: 'Không gian làm việc mới' },
            existing: { title: 'Ứng dụng đang dùng', note: 'Giữ cách tích hợp quen thuộc' },
          },
        },
        {
          type: 'features',
          id: 'problem',
          eyebrow: 'Bài toán',
          title: 'Hệ thống lõi cần tiến lên. Giá\u00a0trị nghiệp\u00a0vụ cần\u00a0được\u00a0giữ.',
          lead: 'Đổi mới hệ thống lõi bảo hiểm chạm tới nghiệp vụ, dữ liệu và cách đội ngũ vận hành.',
          items: [
            { icon: 'vault', title: 'Giá trị đã tích lũy', desc: 'Quy tắc nghiệp vụ, dữ liệu và kinh nghiệm vận hành nhiều năm không thể viết lại trong một lần.' },
            { icon: 'plug', title: 'Những kết nối đang chạy', desc: 'Một thay đổi trong lõi kéo theo giao diện và các hệ thống tích hợp. Phạm vi ảnh hưởng cần được biết trước.' },
            { icon: 'layout', title: 'Trải nghiệm chưa thống nhất', desc: 'Mỗi nghiệp vụ một kiểu menu, biểu mẫu và bảng dữ liệu, nên người dùng phải học lại nhiều lần.' },
          ],
        },
        {
          type: 'features',
          id: 'approach',
          tone: 'alt',
          eyebrow: 'Cách tiếp cận',
          title: 'Mở rộng trước, chuyển đổi sau.',
          lead: 'Hệ thống lõi tiếp tục chịu trách nhiệm về quyền và quy tắc nghiệp vụ. Phần mới được thêm vào bên cạnh, từng lớp một.',
          items: [
            { key: 'O', name: 'LUNA', title: 'Kết nối với lõi hiện có', desc: 'LUNA làm việc với chương trình và dữ liệu hiện hữu và điều phối các bước của một nghiệp vụ. Ứng dụng đang dùng giữ cách tích hợp quen thuộc.' },
            { key: 'V', title: 'Một không gian làm việc', desc: 'Vista đưa các nghiệp vụ về cùng một cách dùng: menu, tab, biểu mẫu và bảng dữ liệu. Có thể chạy song song với giao diện hiện tại.' },
            { icon: 'tool', title: 'Công cụ cho đội phát triển và vận hành', desc: 'Build chương trình, làm mới môi trường và chuẩn bị dữ liệu kiểm thử bằng cùng một bộ công cụ.' },
          ],
        },
        {
          type: 'statement',
          eyebrow: 'Nguyên tắc vận hành',
          title: 'Giao dịch chưa rõ kết quả không bị gửi lại âm thầm.',
          text: 'Khi kết quả của một giao dịch chưa rõ, hệ thống dừng và báo để đội vận hành đối soát. Hết thời gian chờ không có nghĩa là giao dịch đã hoàn tác.',
        },
        {
          type: 'stack',
          id: 'stack',
          eyebrow: 'Trên NOVA',
          title: 'Stack của LUNA.',
          lead: 'LUNA là backend ứng dụng, ở vị trí Orbit trong mô hình NOVA. Stack đầy đủ gồm LUNA, Vista, AIRA và bốn thành phần của nền tảng Nexus.',
          items: [
            { key: 'O', name: 'LUNA', title: 'Backend ứng dụng', desc: 'LUNA phục vụ nghiệp vụ bảo hiểm cho giao diện và làm việc với chương trình, dữ liệu của hệ thống lõi hiện có.' },
            { key: 'V', title: 'Không gian làm việc', desc: 'Vista đưa các nghiệp vụ về cùng một cách dùng: menu, tab, biểu mẫu và bảng dữ liệu.' },
            { key: 'A', title: 'Thành viên AI', desc: 'AIRA đưa tác nhân AI vào cùng luồng công việc với con người, trong phạm vi được giao.' },
          ],
          base: {
            key: 'N',
            title: 'Nền tảng dùng chung, gồm bốn thành phần',
            parts: [
              { name: 'SPINE', role: 'Luồng công việc', desc: 'Đưa một nghiệp vụ qua từng bước, với trạng thái rõ ràng ở mỗi bước.' },
              { name: 'BASE', role: 'Kiểu giá trị', desc: 'Số được tính chính xác; mọi lớp hiểu một giá trị theo cùng một cách.' },
              { name: 'ENGINE', role: 'Dữ liệu và màn hình', desc: 'Biểu mẫu, bảng và dữ liệu trao đổi được mô tả một lần, dựng lại giống nhau ở mọi lớp.' },
              { name: 'AS', role: 'Đăng nhập', desc: 'Một lần đăng nhập qua Binean ID. Mật khẩu không đi tới ứng dụng.' },
            ],
          },
          note: 'Các thành phần đang được phát triển ở những mức khác nhau; hiện trạng được ghi ở trang chủ.',
        },
        {
          type: 'steps',
          id: 'start',
          tone: 'alt',
          eyebrow: 'Cách bắt đầu',
          title: 'Bắt đầu từ một nghiệp vụ.',
          lead: 'Thống nhất điều cần chứng minh và cách đo trước khi mở rộng.',
          items: [
            { title: 'Làm rõ hiện trạng', desc: 'Chọn một nghiệp vụ bảo hiểm, hệ thống lõi và các ứng dụng đang kết nối; xác định vấn đề ưu tiên.' },
            { title: 'Chốt phạm vi đánh giá', desc: 'Thống nhất mức tương thích cần giữ, dữ liệu kiểm thử, cách đo và tiêu chí nghiệm thu.' },
            { title: 'Kiểm chứng kết quả', desc: 'Đối chiếu kết quả nghiệp vụ, hiệu năng và công sức vận hành với hiện trạng trên cùng phạm vi.' },
            { title: 'Quyết định bước tiếp theo', desc: 'Xác định phần có thể triển khai hoặc cần kiểm chứng thêm, cùng điều kiện và mức đầu tư dự kiến.' },
          ],
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Hỏi đáp',
          title: 'Những điều cần rõ trước khi bắt đầu.',
          items: [
            { q: 'Có phải thay toàn bộ hệ thống lõi ngay từ đầu không?', a: 'Không. Có thể bắt đầu bằng việc để LUNA làm việc với chương trình và dữ liệu hiện có, sau khi kiểm tra tương thích. Mỗi nghiệp vụ được chuyển đổi khi đủ điều kiện, với phạm vi và kiểm thử riêng.' },
            { q: 'Vista có thay giao diện hiện tại ngay không?', a: 'Không bắt buộc. Có thể bắt đầu với một nhóm chức năng và chạy song song với giao diện hiện tại.' },
            { q: 'Bản trình diễn chạy trên gì?', a: 'Trên Aster, phần mềm mẫu đi kèm, nên có thể xem trọn một luồng mà không dùng tới hệ thống đang vận hành. Đánh giá trên hệ thống thật vẫn cần rà soát tương thích và thống nhất phạm vi kiểm thử.' },
            { q: 'Bắt đầu từ một nghiệp vụ nghĩa là thế nào?', a: 'Chọn một chức năng cụ thể, thống nhất hiện trạng, tiêu chí nghiệm thu và những kết nối cần giữ. Kết quả đánh giá là cơ sở để quyết định mở rộng hay kiểm chứng thêm.' },
            { q: 'Cần chuẩn bị gì cho một lần đánh giá?', a: 'Một nghiệp vụ cần đánh giá, thông tin về hệ thống lõi và các ứng dụng đang kết nối, mục tiêu cần đạt và dữ liệu kiểm thử được phép dùng. Chi phí, bảo mật và điều kiện vận hành được thống nhất trước khi bắt đầu.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Chọn một nghiệp vụ bảo hiểm để bắt đầu.',
          lead: 'Chia sẻ hệ thống lõi đang dùng, các ứng dụng cần giữ kết nối và mục tiêu cần đạt. Binean sẽ cùng bạn xác định phạm vi đánh giá.',
          action: { label: 'Đề xuất đánh giá một nghiệp vụ', subject: 'Binean - Đánh giá một nghiệp vụ bảo hiểm', body: 'Nghiệp vụ bảo hiểm cần đánh giá:\nHệ thống lõi hiện có:\nỨng dụng hoặc kênh cần giữ kết nối:\nMục tiêu cải thiện:\nThông tin liên hệ:\n' },
          note: 'Trao đổi ban đầu qua email. Phạm vi và điều kiện đánh giá được xác nhận trước khi thực hiện.',
        },
      ],
    },
  },
};
