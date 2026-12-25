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
    planned: 'Sẽ bổ sung',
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
            kicker: 'Quản lý công việc cho đội ngũ người, AI và máy',
            desc: 'ORDO chạy kế hoạch của bạn từng việc một. Máy làm những bước tự động, AI viết và review, con người duyệt và quyết định. Việc nào cần bạn thì dừng lại và chờ đúng người.',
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
            desc: 'LUNA đặt một backend ứng dụng và một không gian làm việc mới bên cạnh hệ thống lõi đang chạy. Hệ thống lõi vẫn giữ quy tắc, dữ liệu và quyền quyết định; bạn cải thiện từng dịch vụ một.',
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
            { name: 'ORDO', desc: 'Quản lý công việc cho đội ngũ người, AI và máy. Đang xây trên NOVA; các hình trên trang là bản thiết kế mục tiêu.', state: 'Đang phát triển', tone: 'progress' },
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
          lead: 'Orbit là vị trí của backend ứng dụng: phục vụ nghiệp vụ cho giao diện và làm việc với các hệ thống sẵn có của doanh nghiệp. Mỗi dự án có backend riêng ở vị trí này: ORDO và LUNA.',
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
            { tag: 'Đang phát triển', name: 'ORDO', kicker: 'Quản lý công việc cho đội ngũ người, AI và máy', desc: 'Máy, AI và con người làm việc theo một kế hoạch đã duyệt; con người chỉ vào khi cần quyết định.', link: { label: 'Xem ORDO', to: 'ordo' } },
            { tag: 'Có bản trình diễn', name: 'LUNA', kicker: 'Hiện đại hóa hệ thống lõi bảo hiểm', desc: 'Một backend và một không gian làm việc mới bên cạnh hệ thống lõi đang chạy; cải thiện từng dịch vụ một.', link: { label: 'Xem LUNA', to: 'luna' } },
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
        title: 'ORDO — Người, AI và máy làm việc theo một kế hoạch',
        description: 'ORDO chạy kế hoạch từng việc một: máy làm bước tự động, AI viết và review, con người duyệt và quyết định. Việc cần bạn thì dừng lại chờ đúng người.',
        social: 'Người, AI và máy làm việc theo một kế hoạch. Bạn chỉ vào khi cần quyết định.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'ORDO · Quản lý công việc cho đội ngũ người, AI và máy',
          status: { label: 'Đang phát triển', tone: 'progress' },
          title: 'Người, AI và\u00a0máy làm\u00a0việc theo một\u00a0kế\u00a0hoạch.',
          accent: 'Bạn chỉ vào khi cần quyết\u00a0định.',
          lead: 'ORDO chạy kế hoạch của bạn từng việc một. Máy làm những bước tự động, AI viết và review, con người duyệt và quyết định. Việc nào cần bạn thì dừng lại và chờ đúng người.',
          actions: [
            { label: 'Xem một việc đi qua ORDO', to: '#flow' },
            { label: 'ORDO đang ở đâu', to: '#status' },
          ],
          note: 'ORDO đang được phát triển và chưa phát hành. Các hình trên trang là bản thiết kế với dữ liệu mẫu.',
          figure: {
            kind: 'shot',
            shot: 'home',
            caption: 'Màn hình chính: việc đang chờ bạn, công việc đang chạy và các thành viên đang trực.',
            alt: 'Bản thiết kế màn hình chính của ORDO: danh sách việc đang chờ người dùng quyết định, phê duyệt và trả lời, các công việc đang chạy và các thành viên AI đang trực.',
          },
        },
        {
          type: 'features',
          id: 'why',
          style: 'plain',
          eyebrow: 'Vì sao cần ORDO',
          title: 'Tác nhân AI làm rất nhanh. Phần chậm là người đứng canh.',
          lead: 'Ba tình huống quen thuộc với những đội đang dùng tác nhân AI để viết mã.',
          items: [
            { title: 'Bạn mở từng phiên AI bằng tay', desc: 'Giao việc, ngồi xem, rồi chuyển bước tiếp theo cho nó. Mười việc là mười lần như vậy.' },
            { title: '“Xong rồi, đã review”, nhưng không ai chỉ ra được', desc: 'Kiểm tra nào đã chạy? Bên review thấy gì? Câu trả lời nằm trong một phiên trò chuyện đã đóng.' },
            { title: 'Kế hoạch nằm chờ một chữ “đồng ý”', desc: 'Qua một đêm, không có nơi nào ghi lại công việc đang dừng ở đâu và đang chờ ai.' },
          ],
        },
        {
          type: 'split',
          id: 'members',
          eyebrow: 'Ba loại thành viên',
          title: 'Mỗi bước giao cho đúng loại thành viên.',
          text: 'Một đội trong ORDO gồm máy, AI và con người. Máy rẻ nhất, thời gian của con người quý nhất: bước nào máy làm được thì không dùng AI, bước nào AI làm được thì không gọi người. Bước nào đã ổn định sẽ được chuyển dần từ AI sang máy.',
          columns: [
            { icon: 'machine', title: 'Máy', note: 'Rẻ nhất', desc: 'Tác nhân máy nhận những bước tự động, lần nào cũng cho cùng một kết quả: chạy bộ kiểm tra, xét kết luận review, commit.' },
            { icon: 'agent', title: 'AI', note: 'Khi cần suy luận', desc: 'Tác nhân AI nhận những bước cần đọc hiểu và suy luận: viết thay đổi, review bài của tác nhân khác, đặt câu hỏi khi thiếu thông tin.' },
            { icon: 'person', title: 'Con người', note: 'Khi cần quyết định', desc: 'Con người nhận những bước cần người chịu trách nhiệm: duyệt kế hoạch, trả lời câu hỏi, quyết định khi một việc bị kẹt.' },
          ],
        },
        {
          type: 'rows',
          id: 'flow',
          tone: 'alt',
          eyebrow: 'Cách làm việc',
          title: 'Một việc đi qua ORDO như thế nào.',
          lead: 'Kế hoạch quy định thứ tự và loại thành viên nào làm bước nào. Không bước nào phụ thuộc vào việc bạn có đang ngồi xem hay không.',
          items: [
            {
              by: [{ actor: 'person', who: 'Con người' }],
              title: 'Bạn duyệt kế hoạch.',
              desc: 'Kế hoạch chia công việc thành các việc nhỏ có thứ tự. Chưa có người duyệt thì chưa việc nào bắt đầu. Những gì đang chờ bạn nằm trong một danh sách, kèm thời gian đã chờ.',
              crop: 'waiting',
              alt: 'Bản thiết kế danh sách việc đang chờ: một quyết định, một kế hoạch cần duyệt và một câu hỏi của tác nhân, mỗi mục kèm thời gian đã chờ.',
            },
            {
              by: [{ actor: 'agent', who: 'AI' }, { actor: 'machine', who: 'Máy' }],
              title: 'AI thực hiện, máy kiểm tra.',
              desc: 'Mỗi việc được giao cho một tác nhân viết, làm trên bản sao riêng của mã nguồn. Xong thì máy chạy bộ kiểm tra tự động. Trên sơ đồ, bạn thấy việc nào đã xong, việc nào đang chạy và đang ở lượt thứ mấy.',
              crop: 'flow',
              alt: 'Bản thiết kế sơ đồ tiến độ: các việc nối với nhau theo thứ tự, mỗi việc ghi tác nhân phụ trách, số lượt và trạng thái như đã xong, đang chạy hay đang chờ bạn.',
            },
            {
              by: [{ actor: 'agent', who: 'AI khác' }, { actor: 'machine', who: 'Máy' }],
              title: 'Một AI khác review, máy xét kết luận.',
              desc: 'Tác nhân viết không tự duyệt bài của mình. Tác nhân review đọc kết quả mà không được sửa. Máy xét kết luận: đạt thì đi tiếp, chưa đạt thì trả về làm lại, mặc định tối đa ba lượt. Từng nhận xét được lưu cùng công việc.',
              crop: 'review',
              alt: 'Bản thiết kế luồng trao đổi: tác nhân viết báo đã làm xong và kiểm tra đạt, tác nhân review yêu cầu sửa với hai nhận xét cụ thể.',
            },
            {
              by: [{ actor: 'person', who: 'Con người' }],
              title: 'Bạn quyết định khi việc bị kẹt.',
              desc: 'Hết số lượt mà vẫn còn vấn đề, việc đó dừng lại chờ bạn: làm thêm một lượt, hoặc bỏ. Các việc khác vẫn chạy.',
              crop: 'decide',
              alt: 'Bản thiết kế biểu mẫu quyết định: một việc đã hết số lượt, với hai lựa chọn là làm lại hoặc bỏ việc đó, và ô ghi chú cho tác nhân viết.',
            },
          ],
          outcome: 'Việc đạt thì máy commit kèm tên việc; kết quả kiểm tra và báo cáo review được lưu lại cùng nó.',
          disclaimer: 'Các hình trên là bản thiết kế giao diện với dữ liệu mẫu, chưa phải sản phẩm đã phát hành.',
          planned: [
            'Một lượt chạy thật: từ kế hoạch được duyệt tới commit, kèm kết quả kiểm tra và báo cáo review của chính lượt đó.',
          ],
        },
        {
          type: 'board',
          id: 'status',
          eyebrow: 'Hiện trạng',
          title: 'ORDO đang ở đâu.',
          lead: 'ORDO chưa phát hành. Dưới đây là những gì đã chạy, đang làm và chưa có, tính đến tháng 12/2026.',
          columns: [
            {
              title: 'Đã chạy trong môi trường phát triển',
              tone: 'demo',
              items: [
                'Duyệt kế hoạch trên giao diện web trước khi công việc bắt đầu',
                'Một tác nhân viết, máy chạy bộ kiểm tra, một tác nhân khác review: đã chạy trọn một việc',
                'Danh sách công việc và luồng trao đổi của từng việc',
                'Thành viên và vai trò trong đội: người, AI và máy',
                'Lưu báo cáo review, kết quả kiểm tra và commit theo từng việc',
              ],
            },
            {
              title: 'Đang xây và thiết kế',
              tone: 'progress',
              items: [
                'Làm lại theo lượt và quyết định khi một việc bị kẹt',
                'Màn hình gom các việc đang chờ bạn',
                'Sơ đồ tiến độ của kế hoạch',
                'Trả lời câu hỏi của tác nhân',
                'Giao diện trên điện thoại',
              ],
            },
            {
              title: 'Chưa có',
              tone: 'idle',
              items: [
                'Bản phát hành, giá và điều khoản sử dụng',
                'Tạo kế hoạch ngay trên màn hình',
                'Tích hợp với công cụ khác',
                'Dịch vụ đám mây',
              ],
            },
          ],
        },
        {
          type: 'stack',
          id: 'stack',
          tone: 'alt',
          eyebrow: 'Thành phần',
          title: 'ORDO được xây từ những gì.',
          lead: 'ORDO không tự xây lại giao diện, đăng nhập hay luồng công việc. Nó là phần backend, chạy cùng sáu thành phần dùng chung dưới đây.',
          layers: [
            { name: 'Vista', role: 'Giao diện', desc: 'Danh sách công việc, sơ đồ tiến độ và luồng trao đổi mở ra trong khung làm việc của Vista.' },
            { name: 'ORDO', role: 'Backend', here: true, desc: 'Giữ kế hoạch, từng việc và vai trò trong đội; tự chạy các bước máy và biết việc nào đang chờ ai.' },
          ],
          base: {
            role: 'Nền tảng',
            parts: [
              { name: 'SPINE', role: 'Luồng công việc', desc: 'Đưa từng việc qua các bước theo đúng thứ tự của kế hoạch.' },
              { name: 'BASE', role: 'Kiểu giá trị', desc: 'Quy tắc về số và giá trị, không làm tròn ngầm.' },
              { name: 'ENGINE', role: 'Dữ liệu và màn hình', desc: 'Chuyển đổi và kiểm tra dữ liệu, mô tả màn hình cho giao diện.' },
              { name: 'AS', role: 'Đăng nhập', desc: 'Đăng nhập, tài khoản và vai trò qua Binean ID.' },
            ],
          },
          side: { name: 'AIRA', role: 'Tác nhân AI', desc: 'Đưa tác nhân AI vào đội như một thành viên: nhận việc được giao và làm trong phạm vi của vai trò.' },
          note: 'Toàn bộ các thành phần đang được phát triển cùng ORDO.',
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Hỏi đáp',
          title: 'Câu hỏi thường gặp về ORDO.',
          items: [
            { q: 'ORDO đã dùng được chưa?', a: 'Chưa. ORDO đang được phát triển; chưa có bản phát hành và chưa có giá. Mục Hiện trạng ở trên ghi rõ phần nào đã chạy và phần nào còn là thiết kế.' },
            { q: 'ORDO khác gì một công cụ quản lý công việc thông thường?', a: 'Công cụ quản lý công việc ghi lại trạng thái. ORDO chạy công việc: giao việc cho tác nhân, chạy kiểm tra, gọi review và dừng lại khi cần người quyết định. Việc đã xong mang theo kết quả kiểm tra, báo cáo review và commit của nó.' },
            { q: 'Khác gì việc tự tay chạy các tác nhân AI viết mã?', a: 'Thứ tự, ai làm và ai review do kế hoạch quy định, không phụ thuộc vào một phiên làm việc. Phê duyệt đang chờ và tiến độ vẫn còn đó khi phiên kết thúc.' },
            { q: 'Vì sao có “máy” bên cạnh AI?', a: 'Bước nào lần nào cũng cho cùng một kết quả, như chạy bộ kiểm tra hay commit, thì không cần AI. Để máy làm vừa rẻ hơn vừa chắc hơn; AI dành cho phần cần suy luận, con người dành cho phần quyết định. Hướng đi của ORDO là khi một bước do AI làm đã ổn định thì viết nó thành chương trình và chuyển sang cho máy; số tác nhân máy sẽ tăng dần.' },
            { q: 'Nếu tác nhân làm sai thì sao?', a: 'Mỗi việc đi qua bộ kiểm tra tự động và một tác nhân khác review. Còn vấn đề thì làm lại, mặc định tối đa ba lượt; sau đó việc dừng lại và chờ bạn quyết định.' },
            { q: 'ORDO chỉ dành cho việc phát triển phần mềm?', a: 'Phần mềm là loại việc đầu tiên ORDO phục vụ, nên mọi ví dụ trên trang đều là việc viết mã. Cách chia việc, giao theo vai trò và review không gắn với một loại công việc nào.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Bạn đang tự tay điều phối các tác nhân AI?',
          lead: 'Hãy kể cho chúng tôi đội của bạn đang làm thế nào. ORDO đang được xây, và những trao đổi sớm giúp chúng tôi xây đúng thứ cần.',
          action: { label: 'Gửi email cho Binean', subject: 'Binean - Trao đổi về ORDO', body: 'Đội của tôi đang dùng tác nhân AI như thế nào:\nĐiều tôi muốn ORDO làm được:\nTổ chức và vai trò của tôi:\n' },
          note: 'Trao đổi ban đầu qua email.',
        },
      ],
    },

    /* ------------------------------------------------------------ luna -- */
    luna: {
      seo: {
        title: 'LUNA — Hiện đại hóa lõi bảo hiểm, từng dịch vụ một',
        description: 'LUNA đặt một backend ứng dụng và một không gian làm việc mới bên cạnh hệ thống lõi bảo hiểm đang chạy. Lõi vẫn giữ quy tắc, dữ liệu và quyền quyết định.',
        social: 'Cải thiện từng dịch vụ. Hệ thống lõi vẫn giữ quy tắc, dữ liệu và quyền quyết định.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'LUNA · Hiện đại hóa hệ thống lõi bảo hiểm',
          status: { label: 'Có bản trình diễn', tone: 'demo' },
          title: 'Hiện\u00a0đại\u00a0hóa lõi\u00a0bảo\u00a0hiểm, không\u00a0cần thay\u00a0lõi\u00a0trước.',
          accent: 'Từng dịch\u00a0vụ\u00a0một.',
          lead: 'LUNA đặt một backend ứng dụng và một không gian làm việc mới bên cạnh hệ thống lõi đang chạy. Hệ thống lõi vẫn giữ quy tắc, dữ liệu và quyền quyết định; bạn cải thiện từng dịch vụ sau khi đã kiểm chứng.',
          actions: [
            { label: 'Đề xuất đánh giá một dịch vụ', to: '#contact' },
            { label: 'Xem LUNA làm được gì', to: '#demo' },
          ],
          note: 'Bản trình diễn chạy trên Aster, phần mềm mẫu với dữ liệu mẫu. Mức tương thích với từng hệ thống thật được xác nhận qua đánh giá.',
          figure: {
            kind: 'bridge',
            label: 'Sơ đồ cách tiếp cận: hệ thống lõi hiện có được giữ nguyên, LUNA kết nối với nó, Vista đưa nghiệp vụ tới người dùng; ứng dụng đang dùng giữ cách tích hợp quen thuộc.',
            core: { title: 'Hệ thống lõi hiện có', chips: ['Quy tắc', 'Dữ liệu', 'Quyết định'], note: 'Giữ nguyên' },
            link: { key: 'O', name: 'LUNA', mark: 'L', role: 'Kết nối và điều phối' },
            top: { key: 'V', role: 'Không gian làm việc mới' },
            existing: { title: 'Ứng dụng đang dùng', note: 'Giữ cách tích hợp quen thuộc' },
          },
        },
        {
          type: 'features',
          id: 'problem',
          style: 'plain',
          eyebrow: 'Bài toán',
          title: 'Mỗi thay đổi nhỏ đều chạm vào hệ thống lõi.',
          lead: 'Ba tình huống mà đội vận hành và đội công nghệ của doanh nghiệp bảo hiểm gặp thường xuyên.',
          items: [
            { title: 'Thêm một trường, sửa nhiều hệ thống', desc: 'Một trường, một màn hình hay một bước kiểm tra mới phải đi qua nhiều hệ thống, và mỗi lần đều đặt hệ thống lõi đang chạy vào rủi ro.' },
            { title: 'Cần màn hình tốt hơn, không cần lõi mới', desc: 'Nhân viên cần tra cứu và sửa hợp đồng dễ hơn. Thay cả hệ thống lõi chỉ vì việc đó thì không đáng.' },
            { title: 'Không rõ một thay đổi sẽ chạm tới đâu', desc: 'Nhiều ứng dụng đang phụ thuộc vào hệ thống lõi. Đội công nghệ cần biết trước thay đổi nào ảnh hưởng tới kết nối nào.' },
          ],
        },
        {
          type: 'status',
          id: 'demo',
          tone: 'alt',
          eyebrow: 'Năng lực',
          title: 'LUNA làm được gì hôm nay.',
          lead: 'Mỗi dòng ghi rõ phần nào đã có trong bản trình diễn, và phần nào đã xây nhưng nằm ngoài bản trình diễn.',
          rows: [
            { name: 'Tra cứu hợp đồng', desc: 'Nhập số hợp đồng, nhận về phần tóm tắt, các nhóm thông tin và bảng dữ liệu trên một trang. Số không tồn tại thì quay lại biểu mẫu kèm thông báo.', state: 'Trong bản trình diễn', tone: 'demo' },
            { name: 'Cập nhật có kiểm soát', desc: 'Sửa những trường được phép, rồi đọc lại giá trị đã lưu. Yêu cầu bị từ chối hay bản ghi đang bị khóa thì hiện thông báo, không báo thành công.', state: 'Trong bản trình diễn', tone: 'demo' },
            { name: 'Một không gian làm việc', desc: 'Menu, tab, biểu mẫu, bảng dữ liệu và ô lệnh nhanh dùng chung cho mọi dịch vụ; có nhắc khi phiên sắp hết và khi còn thay đổi chưa lưu.', state: 'Trong bản trình diễn', tone: 'demo' },
            { name: 'Luồng nhiều bước do backend dẫn', desc: 'LUNA gọi các chương trình hiện có và chọn trang tiếp theo. Giao diện dựng lại theo mô tả đó, nên một không gian làm việc phục vụ được nhiều dịch vụ.', state: 'Trong bản trình diễn', tone: 'demo' },
            { name: 'Đăng nhập tập trung', desc: 'Đăng nhập qua Binean ID. Quyền nghiệp vụ vẫn do hệ thống phía sau LUNA quyết định.', state: 'Trong bản trình diễn', tone: 'demo' },
            { name: 'Giữ các kết nối đang dùng', desc: 'API web, chuẩn thông điệp XML của ngành bảo hiểm, trao đổi bản ghi với chương trình hiện có và truy vấn chỉ đọc trên cơ sở dữ liệu hiện có.', state: 'Đã xây', tone: 'progress' },
            { name: 'Vận hành có kiểm soát', desc: 'Mật khẩu cơ sở dữ liệu được mã hóa, hàng đợi yêu cầu có giới hạn, số liệu đo và nhật ký cho từng yêu cầu.', state: 'Đã xây', tone: 'progress' },
          ],
          planned: [
            'Ảnh chụp bản trình diễn: tra cứu một hợp đồng và cập nhật có kiểm soát, với dữ liệu mẫu.',
            'So sánh cùng một tra cứu trên màn hình hiện tại và trên không gian làm việc mới.',
          ],
        },
        {
          type: 'statement',
          eyebrow: 'Nguyên tắc vận hành',
          title: 'Giao dịch chưa rõ kết quả không bị gửi lại âm thầm.',
          text: 'Nếu mất phản hồi sau khi đã gửi, LUNA không tự gửi lại. Người vận hành kiểm tra giá trị đã lưu rồi mới quyết định, để một thay đổi không bị áp dụng hai lần.',
        },
        {
          type: 'steps',
          id: 'start',
          eyebrow: 'Cách bắt đầu',
          title: 'Bắt đầu từ một dịch vụ tra cứu.',
          lead: 'Ở mọi bước, hệ thống lõi vẫn là nơi áp dụng quy tắc, giữ dữ liệu và quyết định kết quả.',
          items: [
            { title: 'So sánh một tra cứu', desc: 'Chạy cùng một tra cứu trên màn hình hiện tại và qua Vista với LUNA. Màn hình hiện tại giữ nguyên.' },
            { title: 'Thử nghiệm trên hệ thống của bạn', desc: 'Kiểm tra cấu trúc bản ghi, kết nối, danh tính và quyền, độ phủ màn hình, giao dịch chưa rõ kết quả và hiệu năng.' },
            { title: 'Mở rộng từng dịch vụ', desc: 'Thêm dịch vụ tiếp theo, kể cả cập nhật được phép, và đánh giá tương thích lại ở mỗi lần.' },
            { title: 'Quyết định bước tiếp theo', desc: 'Chọn phần tiếp theo dựa trên kết quả kiểm chứng, mức đầu tư và điều kiện chuyển đổi.' },
          ],
        },
        {
          type: 'stack',
          id: 'stack',
          tone: 'alt',
          eyebrow: 'Thành phần',
          title: 'LUNA được xây từ những gì.',
          lead: 'LUNA là phần backend. Stack đầy đủ gồm bảy thành phần; mỗi thành phần ghi rõ đã có mặt trong bản trình diễn hay chưa.',
          layers: [
            { name: 'Vista', role: 'Giao diện', desc: 'Menu, tab, biểu mẫu và bảng dữ liệu theo cùng một cách dùng cho mọi dịch vụ.', state: 'Trong bản trình diễn', tone: 'demo' },
            { name: 'LUNA', role: 'Backend', here: true, desc: 'Kết nối với hệ thống lõi hiện có, chạy luồng của từng dịch vụ và trả về màn hình cho giao diện.', state: 'Trong bản trình diễn', tone: 'demo' },
          ],
          base: {
            role: 'Nền tảng',
            parts: [
              { name: 'SPINE', role: 'Luồng công việc', desc: 'Điều phối quy trình nhiều bước theo sự kiện.', state: 'Chưa dùng', tone: 'idle' },
              { name: 'BASE', role: 'Kiểu giá trị', desc: 'Quy tắc về số và giá trị, không làm tròn ngầm.', state: 'Chưa dùng', tone: 'idle' },
              { name: 'ENGINE', role: 'Dữ liệu và màn hình', desc: 'Chuyển đổi và kiểm tra dữ liệu, mô tả màn hình cho giao diện.', state: 'Vista đang dùng', tone: 'progress' },
              { name: 'AS', role: 'Đăng nhập', desc: 'Đăng nhập, tài khoản và vai trò qua Binean ID.', state: 'Trong bản trình diễn', tone: 'demo' },
            ],
          },
          side: { name: 'AIRA', role: 'Tác nhân AI', desc: 'Đưa tác nhân AI vào nhận việc được giao, dưới quyền của người đã đăng nhập.', state: 'Chưa dùng', tone: 'idle' },
          note: 'Ba thành phần chưa dùng trong LUNA thuộc stack mục tiêu và sẽ được đưa vào theo kế hoạch riêng.',
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Hỏi đáp',
          title: 'Những điều cần rõ trước khi bắt đầu.',
          items: [
            { q: 'LUNA có thay thế hệ thống lõi không?', a: 'Chưa. LUNA chưa phải bản thay thế hệ thống lõi sẵn sàng triển khai. Hệ thống lõi vẫn là nơi áp dụng quy tắc, giữ dữ liệu và quyết định kết quả; LUNA cải thiện cách nhân viên và ứng dụng dùng các dịch vụ đó.' },
            { q: 'Bản trình diễn chạy trên gì?', a: 'Trên Aster, phần mềm mẫu đi kèm, với dữ liệu mẫu. Nhờ vậy có thể xem trọn một luồng mà không dùng tới hệ thống đang vận hành. Với hệ thống thật, mức tương thích phải được đánh giá riêng cho từng hệ thống và từng dịch vụ.' },
            { q: 'Các ứng dụng đang kết nối với hệ thống lõi có phải thay đổi không?', a: 'Mục tiêu là giữ cách tích hợp quen thuộc. LUNA đã có API web, chuẩn thông điệp XML của ngành bảo hiểm và trao đổi bản ghi với chương trình hiện có; mức tương thích được đánh giá theo từng hệ thống.' },
            { q: 'Có phải bỏ màn hình hiện tại ngay không?', a: 'Không. Bước đầu tiên là chạy cùng một tra cứu trên cả hai và so sánh. Màn hình hiện tại giữ nguyên cho tới khi bạn quyết định.' },
            { q: 'LUNA chưa làm được gì?', a: 'Chưa tạo hợp đồng mới. Bảng dữ liệu chưa sắp xếp và phân trang. Chưa có cụm nhiều máy chủ hay tự mở rộng. Chúng tôi cũng không đưa ra con số về tốc độ hay chi phí khi chưa đo trên hệ thống của bạn.' },
            { q: 'Cần chuẩn bị gì cho một lần đánh giá?', a: 'Một dịch vụ cần đánh giá, thông tin về hệ thống lõi và các ứng dụng đang kết nối, mục tiêu cần đạt và dữ liệu kiểm thử được phép dùng. Chi phí, bảo mật và điều kiện vận hành được thống nhất trước khi bắt đầu.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Chọn một dịch vụ tra cứu để bắt đầu.',
          lead: 'Chia sẻ hệ thống lõi đang dùng, các ứng dụng cần giữ kết nối và mục tiêu cần đạt. Binean sẽ cùng bạn xác định phạm vi đánh giá.',
          action: { label: 'Đề xuất đánh giá một dịch vụ', subject: 'Binean - Đánh giá một dịch vụ bảo hiểm', body: 'Dịch vụ bảo hiểm cần đánh giá:\nHệ thống lõi hiện có:\nỨng dụng hoặc kênh cần giữ kết nối:\nMục tiêu cải thiện:\nThông tin liên hệ:\n' },
          note: 'Trao đổi ban đầu qua email. Phạm vi và điều kiện đánh giá được xác nhận trước khi thực hiện.',
        },
      ],
    },
  },
};
