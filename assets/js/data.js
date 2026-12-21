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
      vi: 'Sinh viên Công nghệ Thông tin tại UTH, theo hướng Backend. Tôi viết API và ứng dụng web bằng C# / ASP.NET Core và PHP, dùng SQL Server và MySQL.',
      en: 'IT student at UTH, focused on backend. I build APIs and web apps with C# / ASP.NET Core and PHP, on SQL Server and MySQL.'
    },
    location: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
    timezone: 'Asia/Ho_Chi_Minh',
    tzLabel: 'GMT+7',
    available: true,                   // true = chấm xanh "Đang tìm việc"
    availability: { vi: 'Tìm vị trí thực tập / Fresher Backend', en: 'Open to backend intern / fresher roles' },
    // Đang làm gì (hiện ở đầu trang chủ). Bỏ trống '' để ẩn.
    current: { vi: 'FPT Software · chương trình AI for Coding (Tech Incubator)', en: 'FPT Software · AI for Coding (Tech Incubator program)' },
    stackShort: 'C# · ASP.NET Core · PHP · SQL Server · MySQL',
    email: 'kien7708@gmail.com',
    cv: '',                            // Khi có CV: đặt file vào assets/cv.pdf rồi ghi 'assets/cv.pdf'
    // File PDF tạo sẵn từ trang #/cv (tiếng Việt / tiếng Anh). Sửa thông tin CV thì nhờ tạo lại 2 file này.
    photo: 'assets/img/avatar.jpg',     // ảnh chân dung ở trang Giới thiệu (để '' nếu không muốn hiện)
    cvPdf: { vi: 'assets/cv/LeHoTrungKien-CV.pdf', en: 'assets/cv/LeHoTrungKien-CV-EN.pdf' },
    bio: {
      vi: 'Tôi đang học Công nghệ Thông tin tại Trường ĐH Giao thông Vận tải TP.HCM và tham gia chương trình AI for Coding (Tech Incubator) của FPT Software sau bài đánh giá FPT Talent Assessment. Trong các đồ án nhóm tôi chủ yếu làm backend: sửa lỗi và refactor API đặt hàng, thanh toán của dự án Eyewear theo ticket Jira; viết lớp lưu trữ và phần cấu hình cho extension VS Code của AIPSO; tham gia backend hệ thống KoiPond bằng ASP.NET Core. Từ 07/2024 đến 03/2026 tôi làm nhân viên kỹ thuật ở Lotte Cinema, lo lịch chiếu, máy chiếu, âm thanh và xử lý sự cố trong giờ chiếu. Từ kinh nghiệm đó tôi tự viết CineBook, một API đặt vé xem phim bằng ASP.NET Core 8 có chặn bán trùng ghế.',
      en: 'I study Information Technology at Ho Chi Minh City University of Transport and take part in FPT Software\'s AI for Coding (Tech Incubator) program, which I joined through the FPT Talent Assessment. In team projects I mostly work on the backend: fixing and refactoring the ordering and payment API of the Eyewear project from Jira tickets, writing the storage layer and settings for the AIPSO VS Code extension, and working on the KoiPond backend in ASP.NET Core. From Jul 2024 to Mar 2026 I was technical staff at Lotte Cinema, handling showtime schedules, projectors, sound and incidents during screenings. That experience led to CineBook, a movie ticket booking API I built solo in ASP.NET Core 8 that prevents double-selling seats.'
    },
    statement: {
      vi: 'Tôi viết backend bằng C# và PHP, quen làm theo ticket, mở pull request và để người khác review code.',
      en: 'I write backend code in C# and PHP, and I am used to working from tickets, opening pull requests and having my code reviewed.'
    }
  },

  // Hai con số ở phần "Về tôi" trang chủ (chỉ ghi số có thật, kiểm chứng được)
  stats: [
    { value: '17', label: { vi: 'pull request ở AIPSO và Eyewear', en: 'pull requests in AIPSO and Eyewear' } },
    { value: '20', label: { vi: 'tháng làm kỹ thuật ở Lotte Cinema', en: 'months of technical work at Lotte Cinema' } },
    { value: '91%', label: { vi: 'FPT Talent Assessment (Common Skills)', en: 'FPT Talent Assessment (Common Skills)' } }
  ],

  socials: [
    { id: 'github',   label: 'GitHub',   url: 'https://github.com/Kien0710' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/trung-kiên-lê-hồ-541335427/' },
    { id: 'email',    label: 'Email',    url: 'mailto:kien7708@gmail.com' },
    { id: 'facebook',   label: 'Facebook',   url: 'https://www.facebook.com/le.ho.trung.kien.0710' }
  ],

  githubUser: 'Kien0710',
  // Ngôn ngữ hiển thị ở trang Stack
  githubLanguages: ['C# / .NET', 'PHP', 'TypeScript', 'Kotlin', 'SQL'],
  // Tên/mô tả hiển thị cho repo chưa có description trên GitHub
  githubRepoInfo: {
    'cinebook-api': { desc: { vi: 'API đặt vé xem phim — ASP.NET Core 8, EF Core, JWT', en: 'Movie ticket booking API — ASP.NET Core 8, EF Core, JWT' } },
    'koipond-management': { desc: { vi: 'Quản lý dịch vụ hồ cá Koi — ASP.NET Core 8 MVC', en: 'Koi pond service management — ASP.NET Core 8 MVC' } },
    'php-chat-app': { desc: { vi: 'Ứng dụng chat PHP/MySQL', en: 'PHP/MySQL chat app' } },
    'life-web': { desc: { vi: 'Quản lý việc và học tiếng Anh — Flask + React', en: 'Tasks and English practice — Flask + React' } },
    'android-compose-profile': { desc: { vi: 'Màn hình hồ sơ Android — Jetpack Compose', en: 'Android profile screen — Jetpack Compose' } }
  },

  /* Mỗi dự án:
     solution: mảng gạch đầu dòng (hoặc 1 đoạn văn)  ·  solutionLabel: tiêu đề riêng cho mục đó
     results / problem / learned / gallery: không bắt buộc, bỏ trống thì không hiện
     cover: ảnh chụp thật; không có thì trang tự vẽ bìa chữ đơn giản */
  projects: [
    {
      slug: 'cinebook',
      users: { vi: 'Khách xem phim đặt vé online; quản lý rạp xếp lịch chiếu', en: 'Moviegoers booking online; cinema managers scheduling showtimes' },
      status: { vi: 'Đang chạy online trên Render (gói miễn phí: lần mở đầu chờ khoảng 1 phút, dữ liệu mẫu tạo lại khi máy chủ khởi động)', en: 'Live on Render (free tier: the first visit takes about a minute; sample data resets when the server restarts)' },
      title: 'CineBook API',
      year: 2026,
      type: 'backend',
      role: { vi: 'Cá nhân · Backend', en: 'Solo · Backend' },
      duration: { vi: 'Dự án cá nhân · 12/2026', en: 'Personal project · Dec 2026' },
      stack: ['ASP.NET Core 8', 'C#', 'Entity Framework Core', 'SQLite', 'JWT', 'xUnit', 'Docker', 'GitHub Actions'],
      summary: {
        vi: 'API đặt vé xem phim: suất chiếu, sơ đồ ghế, đặt và huỷ vé, quản trị xếp lịch. Có Swagger, test tích hợp, CI và một trang demo nhỏ để thử trên trình duyệt.',
        en: 'A movie ticket booking API: showtimes, seat maps, booking and cancelling, admin scheduling. Ships with Swagger, integration tests, CI and a small demo page to try it in the browser.'
      },
      problem: {
        vi: 'Gần hai năm làm kỹ thuật ở rạp, tôi thấy hai lỗi đặt vé hay gặp: hai khách cùng giữ được một ghế, và lịch chiếu xếp sát nhau không đủ thời gian dọn phòng. Tôi muốn tự viết một API chặn được cả hai ngay từ tầng dữ liệu.',
        en: 'In almost two years as cinema technical staff, I saw two common booking problems: two customers holding the same seat, and showtimes packed too close to clean the room. I wanted an API that blocks both at the data layer.'
      },
      solution: [
        { vi: 'Mỗi ghế đã bán là một dòng có unique index (suất chiếu, mã ghế). Hai request đặt cùng ghế cùng lúc thì cơ sở dữ liệu chỉ nhận một, request còn lại nhận 409 Conflict.', en: 'Every sold seat is a row with a unique index on (showtime, seat code). When two requests race for one seat, the database accepts one and the other gets 409 Conflict.' },
        { vi: 'Xếp lịch: một phòng không có hai suất chồng giờ, giữa hai suất phải có ít nhất 15 phút dọn phòng.', en: 'Scheduling: no overlapping showtimes in a room, with at least 15 minutes between them for cleaning.' },
        { vi: 'JWT với hai vai trò Khách / Admin; mật khẩu băm bằng PasswordHasher; đăng nhập giới hạn 10 lần mỗi phút.', en: 'JWT with Customer / Admin roles; passwords hashed with PasswordHasher; sign-in limited to 10 attempts a minute.' },
        { vi: 'Logic nghiệp vụ nằm trong service riêng, endpoint chỉ đổi kết quả thành mã HTTP; lỗi trả về theo chuẩn ProblemDetails.', en: 'Business rules live in services; endpoints only map results to HTTP codes; errors follow ProblemDetails.' },
        { vi: 'Test tích hợp bằng xUnit và WebApplicationFactory trên SQLite thật, chạy lại trên GitHub Actions mỗi lần push.', en: 'Integration tests with xUnit and WebApplicationFactory on a real SQLite database, re-run on GitHub Actions on every push.' }
      ],
      // Hình minh hoạ chạy theo cuộn trang (seatRace trong app.js). Xoá khối này để ẩn.
      race: {
        label: { vi: 'Hai người, một ghế', en: 'Two people, one seat' },
        customer: { vi: 'Khách', en: 'Customer' },
        free: { vi: 'E7 trống', en: 'E7 is free' },
        ok: { vi: 'Đã giữ ghế E7', en: 'Seat E7 is yours' },
        taken: { vi: 'E7 đã có người đặt', en: 'E7 is already taken' },
        steps: [
          { k: { vi: 'Cùng chọn ghế E7', en: 'Both pick seat E7' }, v: { vi: 'Hai khách gửi POST /api/bookings cho cùng một ghế, cùng suất chiếu, cùng lúc.', en: 'Two customers send POST /api/bookings for the same seat and showtime at the same moment.' } },
          { k: { vi: 'Cả hai đều thấy ghế trống', en: 'Both see a free seat' }, v: { vi: 'API kiểm tra trước khi ghi. Lúc này chưa ai ghi xong, nên cả hai request đều qua.', en: 'The API checks before writing. Neither request has been saved yet, so both pass.' } },
          { k: { vi: 'Cơ sở dữ liệu chỉ nhận một', en: 'The database accepts one' }, v: { vi: 'Cả hai cùng ghi vào bảng BookedSeats. Unique index giữ dòng đến trước và từ chối dòng thứ hai.', en: 'Both write to BookedSeats. The unique index keeps the first row and rejects the second.' } },
          { k: { vi: 'Một vé được bán', en: 'One ticket is sold' }, v: { vi: 'Khách A nhận 201 Created. Khách B nhận 409 Conflict và được báo ghế đã có người đặt.', en: 'Customer A gets 201 Created. Customer B gets 409 Conflict and is told the seat is taken.' } }
        ]
      },
      results: [
        { value: '13', label: { vi: 'test tích hợp', en: 'integration tests' } },
        { value: '1/10', label: { vi: 'request đặt cùng một ghế thành công', en: 'concurrent requests for one seat succeed' } }
      ],
      cover: 'assets/img/cinebook-seats.jpg',
      gallery: [
        { src: 'assets/img/cinebook-pick.jpg', cap: { vi: 'Chọn phim và suất chiếu (dữ liệu mẫu)', en: 'Picking a movie and showtime (sample data)' } },
        { src: 'assets/img/cinebook-swagger.jpg', cap: { vi: 'Tài liệu API bằng Swagger', en: 'API docs in Swagger' } }
      ],
      live: 'https://cinebook-api-5a61.onrender.com',
      code: 'https://github.com/Kien0710/cinebook-api',
      hue: 40
    },
    {
      slug: 'aipso',
      users: { vi: 'Lập trình viên dùng VS Code muốn dựng nhanh một website', en: 'Developers in VS Code who want to scaffold a website quickly' },
      title: 'AIPSO',
      year: 2026,
      type: 'ai',
      role: { vi: 'Thành viên nhóm · Storage & cấu hình', en: 'Team member · Storage & settings' },
      duration: { vi: 'FPT Software Tech Incubator · 12/2026', en: 'FPT Software Tech Incubator · Dec 2026' },
      stack: ['TypeScript', 'VS Code Extension API', 'Node.js', 'Unit testing'],
      summary: {
        vi: 'Extension VS Code dùng nhiều Agent AI để viết yêu cầu, dựng khung, sinh code và kiểm thử một website. Tôi làm lớp lưu trữ và phần cấu hình.',
        en: 'A VS Code extension where several AI agents write requirements, scaffold, generate code and test a website. I built the storage layer and settings.'
      },
      problem: {
        vi: 'Nhiều Agent cùng đọc ghi trạng thái dự án trong thư mục .aipso. Nếu một file bị ghi dở hoặc hai lần chạy chồng lên nhau thì dữ liệu hỏng. API key của người dùng cũng không được nằm trong file văn bản thường.',
        en: 'Several agents read and write project state in the .aipso folder. A half-written file or two overlapping runs would corrupt it, and user API keys must not sit in a plain text file.'
      },
      solutionLabel: { vi: 'Phần tôi phụ trách', en: 'What I built' },
      solution: [
        { vi: 'Ghi file kiểu nguyên tử: ghi ra file tạm rồi mới đổi tên, nên không bao giờ còn file ghi dở.', en: 'Atomic writes: write to a temp file, then rename, so a half-written file never remains.' },
        { vi: 'Khoá run.lock để hai lần chạy không ghi đè lên nhau.', en: 'A run.lock file so two runs cannot overwrite each other.' },
        { vi: 'Sao lưu trạng thái vào globalStorage của VS Code.', en: 'State backups in VS Code globalStorage.' },
        { vi: 'Cất API key trong SecretStorage thay vì file cấu hình.', en: 'API keys kept in SecretStorage instead of a settings file.' },
        { vi: 'Phiếu lỗi giữa các module để Agent điều phối biết phần nào đang hỏng.', en: 'Cross-module issue tickets so the lead agent knows which part failed.' },
        { vi: 'Mỗi tính năng có PR kiểm thử riêng.', en: 'Each feature came with its own test PR.' }
      ],
      results: [
        { value: '8', label: { vi: 'PR đã merge', en: 'merged PRs' } },
        { value: '4490', label: { vi: 'dòng code thêm mới', en: 'lines added' } }
      ],
      live: '',
      code: 'https://github.com/Congtai308/AI-Driven_Project-Scaffolding_HKDN/pulls?q=author%3AKien0710',
      codeLabel: { vi: 'Xem PR của tôi', en: 'See my PRs' },
      hue: 275
    },
    {
      slug: 'eyewear-api',
      users: { vi: 'Khách mua kính trên web bán hàng (qua API)', en: 'Shoppers on the eyewear store (through the API)' },
      title: 'Eyewear System API',
      year: 2026,
      type: 'backend',
      role: { vi: 'Thành viên nhóm · Backend, sửa lỗi QA', en: 'Team member · Backend, QA fixes' },
      duration: { vi: 'Đồ án nhóm · 05–07/2026', en: 'Team project · May–Jul 2026' },
      stack: ['PHP', 'REST API', 'MySQL', 'Postman', 'Jira'],
      summary: {
        vi: 'API cho hệ thống bán kính mắt (đơn hàng, thanh toán, giỏ hàng, voucher). Tôi sửa lỗi và refactor theo ticket Jira từ nhóm QA.',
        en: 'API for an eyewear store (orders, payments, cart, vouchers). I fixed and refactored it from QA Jira tickets.'
      },
      problem: {
        vi: 'QA báo lỗi ở luồng đặt hàng và thanh toán: route dùng sai phương thức HTTP, một truy vấn trỏ sai bảng, lấy nhầm bản ghi thanh toán, và thông báo lỗi quá chung chung để debug.',
        en: 'QA reported bugs in ordering and payment: routes on the wrong HTTP method, a query hitting the wrong table, the wrong payment record being read, and error messages too vague to debug.'
      },
      solutionLabel: { vi: 'Phần tôi phụ trách', en: 'What I did' },
      solution: [
        { vi: 'Đổi checkout từ GET sang POST; sửa route đơn hàng, giỏ hàng và voucher.', en: 'Moved checkout from GET to POST; fixed the order, cart and voucher routes.' },
        { vi: 'Sửa truy vấn bảng orders và lấy trạng thái thanh toán theo đúng id.', en: 'Fixed the orders-table query and read payment status by the right id.' },
        { vi: 'Chuẩn hoá phản hồi lỗi, thêm validation và log.', en: 'Standardised error responses, added validation and logging.' },
        { vi: 'Cập nhật Postman collection để QA kiểm lại sau mỗi lần sửa.', en: 'Updated the Postman collection so QA could re-test each fix.' },
        { vi: 'Mỗi commit ghi mã ticket Jira (ví dụ ESQ-860, ESQ-950).', en: 'Every commit references its Jira ticket (e.g. ESQ-860, ESQ-950).' }
      ],
      results: [
        { value: '9', label: { vi: 'pull request', en: 'pull requests' } },
        { value: '13', label: { vi: 'commit sửa lỗi và refactor', en: 'fix and refactor commits' } }
      ],
      live: '',
      code: 'https://github.com/NhutIT-flu/Eyewear-System/pulls?q=author%3AKien0710',
      codeLabel: { vi: 'Xem PR của tôi', en: 'See my PRs' },
      hue: 28
    },
    {
      slug: 'life-web',
      users: { vi: 'Bản thân tôi, dùng hằng ngày', en: 'Myself, every day' },
      status: { vi: 'Chạy local trên laptop (Flask phục vụ bản build React)', en: 'Runs locally on my laptop (Flask serves the React build)' },
      title: 'Life Web',
      year: 2026,
      type: 'web',
      role: { vi: 'Cá nhân · Full-stack', en: 'Solo · Full-stack' },
      duration: { vi: 'Dự án cá nhân · 11–12/2026', en: 'Personal project · Nov–Dec 2026' },
      stack: ['Python', 'Flask', 'SQLite', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Gemini API'],
      summary: {
        vi: 'Web app chạy local để quản lý việc hằng ngày và tự học tiếng Anh: việc có ưu tiên và nhắc hạn, nhật ký, shadowing, chat AI, thẻ từ vựng ôn theo lịch lặp lại.',
        en: 'A local web app for daily tasks and self-study English: prioritised tasks with reminders, a diary, shadowing, AI chat and spaced-repetition flashcards.'
      },
      problem: {
        vi: 'Tôi dùng nhiều app rời rạc cho lịch, nhắc việc, ghi chú và học tiếng Anh, nên khó giữ thói quen học đều mỗi ngày bên cạnh lớp Wall Street English.',
        en: 'I used separate apps for calendar, reminders, notes and English study, which made it hard to keep a daily study habit alongside my Wall Street English classes.'
      },
      solution: [
        { vi: 'Viết SPEC trước (phạm vi, quy tắc, thứ tự làm), rồi làm từng bước MVP và commit theo từng tính năng.', en: 'Wrote a SPEC first (scope, rules, build order), then shipped it step by step with one commit per feature.' },
        { vi: 'Flask + SQLite một file: kiểm tra dữ liệu phía server, việc lặp lại tự dời sang lần kế tiếp, nâng cấp cột cho dữ liệu cũ.', en: 'Flask + single-file SQLite: server-side validation, repeating tasks roll forward, column upgrades for old data.' },
        { vi: 'Thẻ từ vựng ôn theo hộp Leitner (1-2-4-7-15-30-60 ngày); chat với Gemini đặt vai trò gia sư mức A2, khoá API để trong .env.', en: 'Leitner-box flashcards (1-2-4-7-15-30-60 days); Gemini chat set up as an A2 tutor, API key kept in .env.' },
        { vi: 'Sao lưu/khôi phục toàn bộ dữ liệu ra JSON, vẫn đọc được file định dạng cũ; dữ liệu cá nhân không đưa lên Git.', en: 'Full JSON backup/restore that still reads older formats; personal data is kept out of Git.' }
      ],
      results: [
        { value: '33', label: { vi: 'API endpoint', en: 'API endpoints' } },
        { value: '7', label: { vi: 'bảng SQLite', en: 'SQLite tables' } }
      ],
      cover: 'assets/img/lifeweb-today.jpg',
      gallery: [
        { src: 'assets/img/lifeweb-vocab.jpg', cap: { vi: 'Ôn thẻ: lật xem đáp án, phím tắt và thanh tiến độ buổi ôn (dữ liệu mẫu)', en: 'Flashcard review: flip to reveal, keyboard shortcuts and a session progress bar (sample data)' } },
        { src: 'assets/img/lifeweb-diary.jpg', cap: { vi: 'Nhật ký tiếng Anh và góp ý lỗi tự động (dữ liệu mẫu)', en: 'English diary with automatic feedback (sample data)' } }
      ],
      live: '',
      code: 'https://github.com/Kien0710/life-web',
      hue: 152
    },
    {
      slug: 'koipond',
      users: { vi: 'Khách đặt thi công hồ Koi; quản lý và nhân viên công ty', en: 'Customers ordering koi ponds; company managers and staff' },
      status: { vi: 'Chưa triển khai online, chạy local theo README (LocalDB)', en: 'Not deployed; runs locally per the README (LocalDB)' },
      title: 'KoiPond Management',
      year: 2024,
      type: 'backend',
      role: { vi: 'Thành viên nhóm · Backend', en: 'Team member · Backend' },
      duration: { vi: 'Đồ án nhóm · 11/2024', en: 'Team project · Nov 2024' },
      stack: ['ASP.NET Core 8 MVC', 'C#', 'Entity Framework Core', 'SQL Server', 'ASP.NET Identity'],
      // Kiến trúc: lấy đúng từ cấu trúc solution KoiPond.sln (3 project, đếm file thật)
      architecture: [
        { name: 'KoiPond.Web', role: { vi: 'Giao diện MVC, phân quyền', en: 'MVC UI, authorization' }, detail: { vi: '11 controller · Razor views · ASP.NET Identity', en: '11 controllers · Razor views · ASP.NET Identity' } },
        { name: 'KoiPond.Services', role: { vi: 'Nghiệp vụ', en: 'Business logic' }, detail: { vi: '8 service: dự án, yêu cầu dịch vụ, thi công, khách hàng…', en: '8 services: projects, service requests, construction, customers…' } },
        { name: 'KoiPond.Repositories', role: { vi: 'Truy cập dữ liệu', en: 'Data access' }, detail: { vi: '8 repository · 18 entity · EF Core 8', en: '8 repositories · 18 entities · EF Core 8' } },
        { name: 'SQL Server', role: { vi: 'Cơ sở dữ liệu', en: 'Database' }, detail: { vi: 'Migration bằng EF Core', en: 'EF Core migrations' } }
      ],
      summary: {
        vi: 'Hệ thống nhận và theo dõi yêu cầu thiết kế, thi công hồ cá Koi, có phân quyền Admin / Manager.',
        en: 'A system to receive and track koi pond design and construction requests, with Admin / Manager roles.'
      },
      problem: {
        vi: 'Công ty cảnh quan nhận yêu cầu thiết kế, thi công và phản hồi của khách qua nhiều kênh rời rạc, nhân viên khó biết yêu cầu nào đang ở bước nào.',
        en: 'A landscaping business took design requests, construction orders and feedback through scattered channels, so staff could not tell where each request stood.'
      },
      solution: [
        { vi: 'ASP.NET Core 8 MVC chia 3 tầng Repository, Service, Controller, nối với nhau bằng Dependency Injection.', en: 'ASP.NET Core 8 MVC in three layers (Repository, Service, Controller) wired with dependency injection.' },
        { vi: 'Entity Framework Core trên SQL Server; ASP.NET Identity cho đăng nhập, quên mật khẩu và phân quyền.', en: 'Entity Framework Core on SQL Server; ASP.NET Identity for login, password reset and roles.' },
        { vi: 'Khách gửi yêu cầu thi công kèm file; quản lý xem danh sách, cập nhật trạng thái và phản hồi.', en: 'Customers submit construction requests with files; managers list them, update status and reply.' },
        { vi: 'Khi đưa repo lên công khai: gộp migration thành một bản để chạy được trên máy mới, đổi tên file upload sang GUID để không lộ tên và số điện thoại khách.', en: 'When publishing the repo: squashed migrations so it runs on a fresh machine, and renamed uploads to GUIDs so customer names and phone numbers are not exposed.' }
      ],
      results: [
        { value: '17', label: { vi: 'commit của tôi trong repo nhóm', en: 'my commits in the team repo' } },
        { value: '5', label: { vi: 'pull request', en: 'pull requests' } }
      ],
      cover: 'assets/img/koipond-home.jpg',
      gallery: [
        { src: 'assets/img/koipond-requests.jpg', cap: { vi: 'Danh sách yêu cầu thi công (dữ liệu thử)', en: 'Construction request list (test data)' } },
        { src: 'assets/img/koipond-roles.jpg', cap: { vi: 'Trang quản lý vai trò', en: 'Role management page' } }
      ],
      live: '',
      code: 'https://github.com/Kien0710/koipond-management',
      hue: 200
    },
    {
      slug: 'chat-app',
      cvHide: true,                    // không đưa vào CV một trang (vẫn hiện trên web)
      users: { vi: 'Người dùng nhắn tin với bạn bè trên web', en: 'People chatting with friends on the web' },
      status: { vi: 'Chưa triển khai online, chạy local bằng PHP + MySQL', en: 'Not deployed; runs locally with PHP + MySQL' },
      title: 'Chat Application',
      year: 2025,
      type: 'web',
      role: { vi: 'Thành viên nhóm · PHP / MySQL', en: 'Team member · PHP / MySQL' },
      duration: { vi: 'Đồ án nhóm', en: 'Team project' },
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML / CSS'],
      summary: {
        vi: 'Ứng dụng nhắn tin trên web: đăng ký, đăng nhập, danh bạ và lời mời kết bạn. Phần nhắn tin trực tiếp và gọi video mới dừng ở giao diện.',
        en: 'A web messaging app: sign-up, sign-in, contacts and friend requests. Live messaging and video calls are UI only so far.'
      },
      solution: [
        { vi: 'Mật khẩu băm bằng password_hash (bcrypt).', en: 'Passwords hashed with password_hash (bcrypt).' },
        { vi: 'Truy vấn đăng ký, đăng nhập và danh bạ dùng prepared statement để chặn SQL injection.', en: 'Sign-up, sign-in and contact queries use prepared statements against SQL injection.' },
        { vi: 'Phiên đăng nhập bảo vệ trang chat.', en: 'Sessions protect the chat page.' },
        { vi: 'Giao diện có tab Danh bạ / Lời mời / Đã gửi; nút gọi video, gọi thoại chưa nối với server.', en: 'The UI has Contacts / Requests / Sent tabs; the video and voice call buttons are not wired to a server yet.' }
      ],
      cover: 'assets/img/chat-main.jpg',
      gallery: [
        { src: 'assets/img/chat-signin.jpg', cap: { vi: 'Trang đăng nhập / đăng ký', en: 'Sign-in / sign-up page' } }
      ],
      live: '',
      code: 'https://github.com/Kien0710/php-chat-app',
      hue: 152
    },
    {
      slug: 'android-profile',
      status: { vi: 'Bài thực hành, chạy trên emulator', en: 'Practice exercise, runs on an emulator' },
      title: 'Android Profile',
      year: 2025,
      type: 'mobile',
      role: { vi: 'Cá nhân', en: 'Solo' },
      duration: { vi: 'Bài thực hành', en: 'Practice exercise' },
      stack: ['Kotlin', 'Jetpack Compose', 'Material 3'],
      summary: {
        vi: 'Bài thực hành: một màn hình hồ sơ trên Android viết bằng Jetpack Compose.',
        en: 'Practice exercise: an Android profile screen written in Jetpack Compose.'
      },
      solution: {
        vi: 'Dựng màn hình từ các composable: ảnh đại diện bo tròn, tên, địa điểm, trạng thái, nút hành động và thanh điều hướng, dùng theme Material 3. Đây là bài làm quen với cách viết giao diện Android theo kiểu khai báo thay cho XML.',
        en: 'Built the screen from composables (round avatar, name, location, status, action button, navigation icons) with a Material 3 theme. It was my first try at declarative Android UI instead of XML layouts.'
      },
      live: '',
      code: 'https://github.com/Kien0710/android-compose-profile',
      hue: 275
    }
  ],

  experience: [
    {
      // Ngày bắt đầu: nhờ bạn xác nhận lại (đang ghi theo tháng làm bài FPT Talent Assessment)
      period: { vi: '11/2026 — nay', en: 'Nov 2026 — Present' },
      title: { vi: 'Thành viên chương trình AI for Coding (Tech Incubator)', en: 'AI for Coding (Tech Incubator) program member' },
      org: 'FPT Software',
      note: { vi: 'Chương trình ươm tạo công nghệ cho sinh viên, làm dự án nhóm AIPSO.', en: 'Technology incubator program for students, working on the team project AIPSO.' },
      bullets: [
        { k: { vi: 'Dự án AIPSO', en: 'AIPSO project' }, v: { vi: 'cùng nhóm làm extension VS Code dùng nhiều Agent AI để phân tích yêu cầu, dựng khung, sinh code và kiểm thử một website.', en: 'building, as a team, a VS Code extension where several AI agents analyse requirements, scaffold, generate code and test a website.' } },
        { k: { vi: 'Phần tôi làm', en: 'My part' }, v: { vi: 'lớp lưu trữ và cấu hình: ghi file nguyên tử, khoá run.lock, cất API key trong SecretStorage; 8 PR đã merge, mỗi tính năng có test riêng.', en: 'the storage and settings layer: atomic writes, a run.lock file, API keys in SecretStorage; 8 merged PRs, each feature with its own tests.' } },
        { k: { vi: 'Đầu vào', en: 'Selection' }, v: { vi: 'được chọn qua bài đánh giá FPT Talent Assessment, phần Common Skills đạt 91%.', en: 'selected through the FPT Talent Assessment, scoring 91% in Common Skills.' } }
      ],
      cvBullets: 2,
      link: 'https://github.com/Congtai308/AI-Driven_Project-Scaffolding_HKDN/pulls?q=author%3AKien0710',
      linkLabel: { vi: 'Xem PR của tôi', en: 'See my PRs' }
    },
    {
      period: { vi: '07/2024 — 03/2026', en: 'Jul 2024 — Mar 2026' },
      title: { vi: 'Nhân viên kỹ thuật', en: 'Technical Staff' },
      org: 'Lotte Cinema',
      note: { vi: 'Vận hành hệ thống trình chiếu, âm thanh và kỹ thuật sự kiện.', en: 'Ran projection, sound and event technical systems.' },
      cvBullets: 3,                    // CV một trang chỉ lấy 3 ý đầu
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
    { period: { vi: 'Dự kiến tốt nghiệp 06/2027', en: 'Expected graduation Jun 2027' }, title: { vi: 'Sinh viên Công nghệ Thông tin', en: 'Information Technology student' }, org: { vi: 'Trường ĐH Giao thông Vận tải TP.HCM (UTH)', en: 'Ho Chi Minh City University of Transport (UTH)' }, note: 'GPA 3.2/4' }
  ],

  /* Chứng chỉ: thêm mỗi chứng chỉ một dòng theo mẫu dưới (bỏ dấu // ở đầu dòng).
     title: tên chứng chỉ · issuer: nơi cấp · date: tháng/năm · id: mã chứng chỉ (nếu có)
     url: link xác minh (Coursera, Microsoft Learn, Credly...) — có link thì nhà tuyển dụng tin hơn.
     Để trống [] thì mục Chứng chỉ tự ẩn. */
  certifications: [
    // { title: 'Tên chứng chỉ', issuer: 'Nơi cấp', date: '06/2026', id: '', url: 'https://...' },
    {
      // Báo cáo gốc (iMocha) không đưa lên web vì có IP, mã thí sinh và dữ liệu giám sát thi; gửi riêng khi nhà tuyển dụng hỏi
      title: { vi: 'FPT Talent Assessment, Common Skills: 91% (mức Proficient)', en: 'FPT Talent Assessment, Common Skills: 91% (Proficient)' },
      issuer: 'FPT Software',
      date: '11/2026',
      url: '',
      items: [
        { vi: 'Phát triển ứng dụng (code): 30/30', en: 'Application Development (coding): 30/30' },
        { vi: 'Cấu trúc dữ liệu: 6/6', en: 'Data Structures: 6/6' },
        { vi: 'Thuật toán: 4/6', en: 'Algorithms: 4/6' },
        { vi: 'SQL: 2/2', en: 'SQL Concepts: 2/2' }
      ],
      cvItems: 2
    },
    {
      title: { vi: 'Google Cloud: 14 huy hiệu hoàn thành', en: 'Google Cloud: 14 completion badges' },
      issuer: 'Google Skills (Cloud Skills Boost)',
      date: '03–04/2024',
      url: 'https://www.skills.google/public_profiles/f430167c-57f2-4c89-a10b-87c6fc8eef1d',
      items: [
        'Build Infrastructure with Terraform on Google Cloud',
        'Manage Kubernetes in Google Cloud',
        'Monitor and Manage Google Cloud Resources',
        'Build LookML Objects in Looker',
        'Generative AI Explorer',
        'Baseline: Data, ML, AI',
        'Baseline: Infrastructure',
        'Intro to ML: Image Processing',
        'Intro to ML: Language Processing',
        'Analyze Sentiment with Natural Language API',
        'Analyze Images with the Cloud Vision API',
        'Analyze Speech and Language with Google APIs',
        'Classify Images with TensorFlow on Google Cloud',
        'Detect Manufacturing Defects Using Visual Inspection AI'
      ],
      cvItems: 3   // số huy hiệu đầu tiên ghi trong CV
    },
  ],

  // learning = đang học (hiện nhãn nhỏ); primary / secondary = đã dùng trong dự án
  skills: [
    { group: 'Backend', items: [['C# / ASP.NET Core (MVC, Minimal API)', 'primary'], ['Entity Framework Core', 'secondary'], ['ASP.NET Identity / JWT', 'secondary'], ['xUnit', 'secondary'], ['PHP', 'secondary'], ['REST API', 'secondary'], ['Postman', 'secondary']] },
    { group: 'Data & AI', items: [['SQL Server', 'secondary'], ['MySQL', 'secondary'], [{ vi: 'Thiết kế CSDL quan hệ', en: 'Relational database design' }, 'secondary'], ['Python', 'learning'], ['Machine Learning', 'learning']] },
    { group: 'Web & App', items: [['HTML / CSS / JavaScript', 'secondary'], ['TypeScript', 'secondary'], ['Bootstrap', 'secondary'], ['Kotlin', 'learning'], ['Jetpack Compose', 'learning']] },
    { group: { vi: 'Công cụ & Vận hành', en: 'Tools & Operations' }, items: [['Git / GitHub', 'secondary'], ['GitHub Actions', 'secondary'], ['Docker', 'secondary'], ['Jira', 'secondary'], ['Visual Studio', 'primary'], ['Android Studio', 'secondary'], [{ vi: 'Claude Code (trợ lý lập trình AI)', en: 'Claude Code (AI coding assistant)' }, 'secondary'], [{ vi: 'Xử lý sự cố hệ thống', en: 'System troubleshooting' }, 'primary']] }
  ],

  uses: [
    { k: 'IDE', v: 'Visual Studio · VS Code' },
    { k: 'Mobile', v: 'Android Studio' },
    { k: 'Database', v: 'SQL Server · MySQL' },
    { k: 'Framework', v: 'ASP.NET Core 8 · EF Core' },
    { k: 'Version control', v: 'Git · GitHub' },
    { k: 'AI coding', v: 'Claude Code' },
    { k: 'Công việc nhóm', v: 'Jira · Postman · Pull request review' }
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
