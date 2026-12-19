/* =====================================================================
   PORTFOLIO DATA — chỉ cần sửa file này để thay thông tin của bạn.
   Mỗi chuỗi song ngữ có dạng { vi: '...', en: '...' }.
   ===================================================================== */
window.PORTFOLIO = {
  defaultLang: 'vi',                   // 'vi' | 'en' — ngôn ngữ mặc định khi khách vào lần đầu
  profile: {
    name: 'Lê Hồ Trung Kiên',
    nameLines: ['Lê Hồ', 'Trung Kiên'],// Cách ngắt dòng tên lớn ở trang chủ
    shortName: 'TKLEE',
    role: { vi: 'Backend Developer', en: 'Backend Developer' },
    headline: {
      vi: 'Sinh viên IT theo hướng Backend — xây dựng web, ứng dụng di động và đang mở rộng sang Data & AI.',
      en: 'IT student focused on backend — building web and mobile apps, now expanding into Data & AI.'
    },
    location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
    timezone: 'Asia/Ho_Chi_Minh',
    tzLabel: 'GMT+7',
    available: false,                  // true = chấm xanh "Đang tìm việc"
    availability: { vi: 'Sinh viên IT · Đang học', en: 'IT student · Studying' },
    stackShort: 'C# · ASP.NET Core · PHP · SQL · Kotlin',
    email: 'kien7708@gmail.com',
    cv: '',                            // Khi có CV: đặt file vào assets/cv.pdf rồi ghi 'assets/cv.pdf'
    bio: {
      vi: 'Tôi là sinh viên Công nghệ Thông tin, định hướng Backend. Tôi đã xây dựng hệ thống quản lý dịch vụ trên ASP.NET Core theo kiến trúc nhiều tầng, ứng dụng chat bằng PHP/MySQL, và tham gia dự án nhóm như API bán hàng Eyewear hay AIPSO, một hệ thống Agent AI viết bằng TypeScript. Trước đó, công việc kỹ thuật tại Lotte Cinema rèn cho tôi thói quen vận hành có checklist, xử lý sự cố bình tĩnh và giữ hệ thống chạy ổn định đúng giờ. Hiện tôi đang tìm hiểu thêm về Data và AI để xây dựng những sản phẩm thông minh hơn.',
      en: 'I am an Information Technology student focused on backend development. I have built a multi-layer service management system on ASP.NET Core, a PHP/MySQL chat application, and contributed to team projects such as the Eyewear store API and AIPSO, an AI-agent system written in TypeScript. Before that, technical work at Lotte Cinema taught me checklist-driven operations, calm troubleshooting and keeping systems running on schedule. I am now learning Data and AI to build smarter products.'
    },
    statement: {
      vi: 'Tôi thích làm cho hệ thống chạy ổn định — từ máy chiếu rạp phim tới API.',
      en: 'I like making systems run reliably — from cinema projectors to APIs.'
    }
  },

  // Hai con số ở phần "Về tôi" trang chủ
  stats: [
    { value: '17', label: { vi: 'pull request trong dự án nhóm', en: 'pull requests in team projects' } },
    { value: '5', label: { vi: 'ngôn ngữ lập trình đã dùng', en: 'programming languages used' } }
  ],

  // Các dòng log ở màn hình khởi động (preloader)
  bootFacts: [
    { vi: 'Backend · ASP.NET Core', en: 'Backend · ASP.NET Core' },
    { vi: 'AIPSO · Eyewear API · KoiPond', en: 'AIPSO · Eyewear API · KoiPond' },
    { vi: 'Kỹ thuật viên @ Lotte Cinema', en: 'Technician @ Lotte Cinema' }
  ],

  socials: [
    { id: 'github',   label: 'GitHub',   url: 'https://github.com/Kien0710' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/trung-kiên-lê-hồ-541335427/' },
    { id: 'email',    label: 'Email',    url: 'mailto:kien7708@gmail.com' },
    { id: 'facebook',   label: 'Facebook',   url: 'https://www.facebook.com/le.ho.trung.kien.0710' }
  ],

  githubUser: 'Kien0710',
  // Ngôn ngữ hiển thị ở trang Stack (GitHub tự đoán chưa chính xác: repo KoiPond bị tính là JavaScript)
  githubLanguages: ['C# / .NET', 'PHP', 'TypeScript', 'Kotlin', 'SQL'],
  // Tên/mô tả hiển thị cho repo chưa có description trên GitHub
  githubRepoInfo: {
    'koipond-management': { desc: { vi: 'Quản lý dịch vụ hồ cá Koi — ASP.NET Core 8 MVC', en: 'Koi pond service management — ASP.NET Core 8 MVC' } },
    'php-chat-app': { desc: { vi: 'Ứng dụng chat PHP/MySQL', en: 'PHP/MySQL chat app' } },
    'android-compose-profile': { desc: { vi: 'Màn hình hồ sơ Android — Jetpack Compose', en: 'Android profile screen — Jetpack Compose' } }
  },

  projects: [
    {
      slug: 'aipso',
      title: 'AIPSO',
      year: 2026,
      type: 'ai',
      role: { vi: 'Thành viên nhóm · Storage & Extension', en: 'Team member · Storage & Extension' },
      duration: { vi: 'Đồ án nhóm · 12/2026', en: 'Team project · Dec 2026' },
      stack: ['TypeScript', 'VS Code Extension API', 'Node.js', 'AI Agents', 'Unit testing'],
      summary: {
        vi: 'AI-driven Project Scaffolding Orchestrator: đội Agent AI tự viết yêu cầu, dựng khung, code và kiểm thử để ra website chạy được.',
        en: 'AI-driven Project Scaffolding Orchestrator: a team of AI agents writes requirements, scaffolds, codes and tests a working website.'
      },
      problem: {
        vi: 'Nhiều Agent AI cùng đọc ghi trạng thái dự án trong thư mục .aipso. Nếu ghi dở dang hoặc hai tiến trình chạy cùng lúc, dữ liệu sẽ hỏng. API key của người dùng cũng không được lưu dạng văn bản thường.',
        en: 'Several AI agents read and write project state in the .aipso folder. A half-written file or two concurrent runs would corrupt it, and user API keys must never be stored as plain text.'
      },
      solution: {
        vi: 'Xây dựng lớp lưu trữ .aipso: ghi ra file tạm rồi đổi tên (ghi nguyên tử), khoá run.lock chống chạy song song, sao lưu vào globalStorage của VS Code. Cấu hình AI cất API key trong SecretStorage. Thêm cơ chế phiếu lỗi chéo module để Agent tổng điều phối. Mỗi tính năng có PR kiểm thử riêng.',
        en: 'Built the .aipso storage layer: write to a temp file then rename (atomic writes), a run.lock against concurrent runs, and backups to VS Code globalStorage. AI settings keep API keys in SecretStorage. Added cross-module issue tickets for the lead agent. Every feature shipped with its own test PR.'
      },
      results: [
        { value: '8', label: { vi: 'PR đã merge', en: 'merged PRs' } },
        { value: '4490', label: { vi: 'dòng code thêm mới', en: 'lines added' } },
        { value: '4', label: { vi: 'tính năng, mỗi cái kèm bộ test', en: 'features, each with its own tests' } }
      ],
      learned: {
        vi: 'Khi nhiều tiến trình cùng ghi một nơi, tính toàn vẹn dữ liệu phải được thiết kế từ đầu: ghi nguyên tử, khoá và sao lưu.',
        en: 'When many processes write to one place, integrity must be designed up front: atomic writes, locks and backups.'
      },
      live: '',
      code: 'https://github.com/Congtai308/AI-Driven_Project-Scaffolding_HKDN/pulls?q=author%3AKien0710',
      hue: 275, pattern: 'dots'
    },
    {
      slug: 'eyewear-api',
      title: 'Eyewear System API',
      year: 2026,
      type: 'backend',
      role: { vi: 'Thành viên nhóm · Backend / QA fix', en: 'Team member · Backend / QA fixes' },
      duration: { vi: 'Đồ án nhóm · 05–07/2026', en: 'Team project · May–Jul 2026' },
      stack: ['PHP', 'REST API', 'MySQL', 'Postman', 'Jira'],
      summary: {
        vi: 'API cho hệ thống bán kính mắt: đơn hàng, thanh toán, giỏ hàng, voucher; quy trình sửa lỗi theo ticket Jira.',
        en: 'API for an eyewear store: orders, payments, cart and vouchers, with a Jira-ticket bug-fix workflow.'
      },
      problem: {
        vi: 'Nhóm QA báo nhiều lỗi ở luồng đặt hàng và thanh toán: route dùng sai phương thức HTTP, truy vấn sai tên bảng, lấy nhầm bản ghi thanh toán, phản hồi lỗi thiếu thông tin để debug.',
        en: 'QA reported bugs across ordering and payment: wrong HTTP methods on routes, a query hitting the wrong table, the wrong payment record being fetched, and error responses too vague to debug.'
      },
      solution: {
        vi: 'Sửa và refactor route đơn hàng, checkout (GET → POST), giỏ hàng và voucher; sửa truy vấn bảng orders và cách lấy trạng thái thanh toán theo id; chuẩn hoá phản hồi lỗi, thêm validation và logging; cập nhật Postman collection để QA kiểm lại. Mỗi thay đổi gắn mã ticket Jira (ESQ-860, ESQ-950…).',
        en: 'Fixed and refactored order, checkout (GET → POST), cart and voucher routes; corrected the orders-table query and fetched payment status by id; standardised error responses with validation and logging; updated the Postman collection for QA. Every change was tied to a Jira ticket (ESQ-860, ESQ-950…).'
      },
      results: [
        { value: '9', label: { vi: 'pull request', en: 'pull requests' } },
        { value: '13', label: { vi: 'commit sửa lỗi & refactor', en: 'fix & refactor commits' } },
        { value: 'Jira', label: { vi: 'quy trình ticket ↔ commit', en: 'ticket ↔ commit workflow' } }
      ],
      learned: {
        vi: 'Viết API cho người khác kiểm thử: lỗi phải rõ ràng, có Postman collection, và mỗi commit truy được về ticket.',
        en: 'Building APIs for others to test: clear errors, a Postman collection, and every commit traceable to a ticket.'
      },
      live: '',
      code: 'https://github.com/NhutIT-flu/Eyewear-System/pulls?q=author%3AKien0710',
      hue: 28, pattern: 'bars'
    },
    {
      slug: 'koipond',
      title: 'KoiPond Management',
      year: 2024,
      type: 'backend',
      role: { vi: 'Thành viên nhóm · Backend', en: 'Team member · Backend' },
      duration: { vi: 'Đồ án nhóm · 11/2024', en: 'Team project · Nov 2024' },
      stack: ['ASP.NET Core 8', 'C#', 'Entity Framework Core', 'SQL Server', 'ASP.NET Identity', 'Bootstrap'],
      summary: {
        vi: 'Hệ thống quản lý dịch vụ thiết kế & thi công hồ cá Koi, có phân quyền theo vai trò.',
        en: 'Service management system for a koi pond design & construction business, with role-based access.'
      },
      problem: {
        vi: 'Doanh nghiệp thiết kế cảnh quan nhận yêu cầu thiết kế, thi công và phản hồi của khách qua nhiều kênh rời rạc; nhân viên khó theo dõi trạng thái từng yêu cầu và quản lý khách hàng, sản phẩm tập trung.',
        en: 'A landscape design business received design requests, construction orders and customer feedback through scattered channels; staff could not track each request or manage customers and products in one place.'
      },
      solution: {
        vi: 'Xây dựng ứng dụng ASP.NET Core 8 MVC theo kiến trúc 3 tầng Repository → Service → Controller, đăng ký qua Dependency Injection. Dữ liệu dùng Entity Framework Core với SQL Server. Đăng nhập, quên mật khẩu và phân quyền Admin / Manager bằng ASP.NET Identity. Khách gửi yêu cầu thi công kèm file đính kèm; quản lý theo dõi trạng thái và phản hồi.',
        en: 'Built an ASP.NET Core 8 MVC app with a 3-layer Repository → Service → Controller architecture wired through dependency injection. Data uses Entity Framework Core on SQL Server. Login, password reset and Admin / Manager roles use ASP.NET Identity. Customers submit construction requests with file attachments; managers track status and reply.'
      },
      results: [
        { value: '3', label: { vi: 'tầng kiến trúc: Repository · Service · Controller', en: 'layers: Repository · Service · Controller' } },
        { value: '10', label: { vi: 'controller MVC', en: 'MVC controllers' } },
        { value: '6', label: { vi: 'module nghiệp vụ (khách hàng, nhân viên, sản phẩm, yêu cầu, đánh giá…)', en: 'business modules (customers, staff, products, requests, reviews…)' } }
      ],
      learned: {
        vi: 'Tách tầng Repository và Service giúp controller gọn, dễ test và dễ thay đổi cơ sở dữ liệu.',
        en: 'Separating repositories and services keeps controllers thin, testable and database-agnostic.'
      },
      live: '',
      code: 'https://github.com/Kien0710/koipond-management',
      hue: 200, pattern: 'grid'
    },
    {
      slug: 'chat-app',
      title: 'Chat Application',
      year: 2025,
      type: 'web',
      role: { vi: 'Thành viên nhóm · PHP / MySQL', en: 'Team member · PHP / MySQL' },
      duration: { vi: 'Đồ án nhóm', en: 'Team project' },
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML / CSS'],
      summary: {
        vi: 'Ứng dụng nhắn tin trên web: tài khoản, danh bạ, lời mời kết bạn và giao diện gọi video.',
        en: 'Web messaging app: accounts, contacts, friend requests and a video-call interface.'
      },
      problem: {
        vi: 'Cần một ứng dụng chat cho phép người dùng đăng ký, kết bạn và trò chuyện, đồng thời đảm bảo an toàn tài khoản trước các lỗi phổ biến như lộ mật khẩu hay SQL injection.',
        en: 'We needed a chat app where users can sign up, add friends and talk, while keeping accounts safe from common flaws such as leaked passwords and SQL injection.'
      },
      solution: {
        vi: 'Xây dựng backend PHP + MySQL: mật khẩu băm bằng password_hash (bcrypt), mọi truy vấn đăng ký/đăng nhập/danh bạ dùng prepared statement, phiên đăng nhập bảo vệ trang chat. Giao diện JavaScript có tab Danh bạ / Lời mời / Đã gửi và hai bố cục gọi video (lưới, người nói).',
        en: 'Built a PHP + MySQL backend: passwords hashed with password_hash (bcrypt), sign-up/sign-in/contact queries use prepared statements, and sessions protect the chat page. The JavaScript UI has Contacts / Requests / Sent tabs and two video-call layouts (grid, speaker).'
      },
      results: [
        { value: 'bcrypt', label: { vi: 'băm mật khẩu', en: 'password hashing' } },
        { value: '3', label: { vi: 'tab quản lý liên hệ', en: 'contact-management tabs' } },
        { value: '2', label: { vi: 'bố cục gọi video', en: 'video-call layouts' } }
      ],
      learned: {
        vi: 'Bảo mật nên làm từ đầu: dùng prepared statement và băm mật khẩu ngay từ phiên bản đầu tiên.',
        en: 'Security belongs at the start: prepared statements and password hashing from the very first version.'
      },
      live: '',
      code: 'https://github.com/Kien0710/php-chat-app',
      hue: 152, pattern: 'chat'
    },
    {
      slug: 'android-profile',
      title: 'Android Profile',
      year: 2025,
      type: 'mobile',
      role: { vi: 'Cá nhân', en: 'Solo' },
      duration: { vi: 'Bài thực hành', en: 'Practice project' },
      stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Android Studio'],
      summary: {
        vi: 'Màn hình hồ sơ cá nhân trên Android viết hoàn toàn bằng Jetpack Compose.',
        en: 'An Android profile screen written entirely in Jetpack Compose.'
      },
      problem: {
        vi: 'Làm quen với cách xây dựng giao diện Android hiện đại theo kiểu khai báo thay cho XML truyền thống.',
        en: 'Learn modern declarative Android UI instead of traditional XML layouts.'
      },
      solution: {
        vi: 'Dựng màn hình bằng các composable: ảnh đại diện bo tròn có viền, tên, địa điểm, trạng thái, nút hành động và thanh điều hướng; dùng theme Material 3 cho màu và kiểu chữ.',
        en: 'Composed the screen from composables — a bordered circular avatar, name, location, status line, action button and navigation icons — styled with a Material 3 theme.'
      },
      results: [
        { value: 'Compose', label: { vi: 'UI khai báo, không XML', en: 'declarative UI, no XML' } },
        { value: 'M3', label: { vi: 'theme Material 3', en: 'Material 3 theming' } },
        { value: 'Kotlin', label: { vi: '100% Kotlin', en: '100% Kotlin' } }
      ],
      learned: {
        vi: 'Compose giúp chia giao diện thành các khối nhỏ tái sử dụng — tư duy giống chia component trên web.',
        en: 'Compose splits UI into small reusable pieces — the same thinking as web components.'
      },
      live: '',
      code: 'https://github.com/Kien0710/android-compose-profile',
      hue: 275, pattern: 'dots'
    }
  ],

  experience: [
    {
      period: { vi: '07/2024 — 03/2026', en: 'Jul 2024 — Mar 2026' },
      title: { vi: 'Nhân viên kỹ thuật', en: 'Technical Staff' },
      org: 'Lotte Cinema',
      note: { vi: 'Vận hành hệ thống trình chiếu, âm thanh và kỹ thuật sự kiện.', en: 'Ran projection, sound and event technical systems.' },
      bullets: [
        { k: { vi: 'Lập lịch TVC & lịch chiếu', en: 'TVC & showtime scheduling' }, v: { vi: 'thiết lập lịch phát hằng ngày/tuần trên hệ thống máy chiếu, đúng giờ, đúng phòng.', en: 'set daily/weekly playback schedules on the projection system — right time, right screen.' } },
        { k: { vi: 'Vận hành thiết bị', en: 'Equipment operations' }, v: { vi: 'kiểm tra, cấu hình và vận hành máy chiếu, âm thanh và thiết bị kỹ thuật trong rạp.', en: 'checked, configured and operated projectors, sound and in-cinema equipment.' } },
        { k: { vi: 'Kỹ thuật sự kiện', en: 'Event support' }, v: { vi: 'setup nhạc, ánh sáng, nội dung trình chiếu và tự động hoá cho sự kiện, họp báo.', en: 'set up music, lighting, presentation content and automation for events and press conferences.' } },
        { k: { vi: 'Xử lý sự cố', en: 'Troubleshooting' }, v: { vi: 'tiếp nhận và xử lý lỗi thiết bị, phần mềm, hệ thống trình chiếu; phối hợp nhà cung cấp khi cần.', en: 'handled device, software and projection incidents; escalated to vendors when needed.' } },
        { k: { vi: 'Kiểm tra định kỳ', en: 'Preventive checks' }, v: { vi: 'chạy checklist trước giờ chiếu và kiểm tra âm thanh hằng ngày để hạn chế gián đoạn.', en: 'ran pre-show checklists and daily sound checks to prevent downtime.' } }
      ]
    }
  ],

  education: [
    { period: { vi: 'Hiện tại', en: 'Present' }, title: { vi: 'Sinh viên Công nghệ Thông tin', en: 'Information Technology student' }, org: { vi: 'Trường ĐH Giao thông Vận tải TP.HCM (UTH)', en: 'Ho Chi Minh City University of Transport (UTH)' } }
  ],

  certifications: [],

  // Mức độ: primary = Thành thạo | secondary = Sử dụng tốt | learning = Đang học
  skills: [
    { group: 'Backend', items: [['C# / ASP.NET Core MVC', 'primary'], ['Entity Framework Core', 'secondary'], ['ASP.NET Identity', 'secondary'], ['PHP', 'secondary'], ['REST API', 'secondary'], ['Postman', 'secondary']] },
    { group: 'Data & AI', items: [['SQL Server', 'secondary'], ['MySQL', 'secondary'], ['Thiết kế CSDL quan hệ', 'secondary'], ['Python', 'learning'], ['Machine Learning', 'learning']] },
    { group: 'Web & App', items: [['HTML / CSS / JavaScript', 'secondary'], ['TypeScript', 'secondary'], ['Bootstrap', 'secondary'], ['Kotlin', 'learning'], ['Jetpack Compose', 'learning']] },
    { group: 'Công cụ & Vận hành', items: [['Git / GitHub', 'secondary'], ['Jira', 'secondary'], ['Visual Studio', 'primary'], ['Android Studio', 'secondary'], ['Xử lý sự cố hệ thống', 'primary']] }
  ],

  uses: [
    { k: 'IDE', v: 'Visual Studio · VS Code' },
    { k: 'Mobile', v: 'Android Studio' },
    { k: 'Database', v: 'SQL Server · MySQL' },
    { k: 'Framework', v: 'ASP.NET Core 8 · EF Core' },
    { k: 'Version control', v: 'Git · GitHub' },
    { k: 'OS', v: 'Windows 11' }
  ],

  // Dữ liệu GitHub dự phòng khi API không khả dụng
  githubFallback: {
    repos: 3, stars: 0, followers: 1, since: 2024,
    languages: ['C# / .NET', 'PHP', 'Kotlin', 'JavaScript', 'SQL'],
    recent: [
      { name: 'koipond-management', lang: 'C#', stars: 0, desc: 'ASP.NET Core 8 MVC', url: 'https://github.com/Kien0710/koipond-management' },
      { name: 'php-chat-app', lang: 'PHP', stars: 0, desc: 'PHP/MySQL chat app', url: 'https://github.com/Kien0710/php-chat-app' },
      { name: 'android-compose-profile', lang: 'Kotlin', stars: 0, desc: 'Jetpack Compose', url: 'https://github.com/Kien0710/android-compose-profile' }
    ]
  }
};
