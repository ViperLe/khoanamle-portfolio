/**
 * ============================================================================
 * NỘI DUNG TRANG KHOANAMLE.ID.VN — CHỈ CẦN SỬA TỆP NÀY
 * ============================================================================
 * 1. Sửa chữ: thay phần nằm trong ngoặc kép "..." ở cả khối en (tiếng Anh)
 *    và khối vi (tiếng Việt), rồi lưu lại.
 * 2. Đổi ảnh chân dung: chép đè tệp assets/avatar.jpg.
 * 3. Đổi CV: chép đè tệp assets/Le_Khoa_Nam_CV.pdf.
 * 4. Gắn video Higgsfield: chép video vào assets/film/ rồi điền đường dẫn
 *    vào mục film bên dưới. Để trống thì trang dùng cảnh 3D có sẵn.
 *    Kịch bản quay và lệnh nén nằm ở KICH-BAN-HIGGSFIELD.md
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  film: {
    hero: "",        // video ngang chạy theo thao tác cuộn, ví dụ "assets/film/hai-trinh.mp4"
    heroMobile: "",  // bản dọc cho điện thoại (không bắt buộc)
    arrival: ""      // video lặp ở phần Liên hệ (không bắt buộc)
  },

  profile: {
    avatarUrl: "assets/avatar.jpg",
    qrUrl: "assets/qr-khoanamle.svg",
    cvPdfUrl: "assets/Le_Khoa_Nam_CV.pdf",
    email: "nampsp2304@gmail.com",
    // Khoá Web3Forms: lời nhắn gửi thẳng về email ở trên
    web3formsKey: "5416ccf9-7a0c-42e1-b231-969eb81d775f",
    phone: "+84 368 190 769",
    phoneRaw: "+84368190769",
    linkedinUrl: "https://www.linkedin.com/in/khoanamle08/",
    linkedinHandle: "linkedin.com/in/khoanamle08",
    dashboardUrl: "https://zsga0egx44w8.sg.larksuite.com/share/base/dashboard/shrlgGGCdvtauB1P2FZtzxVq5jb",
    // Ảnh sự kiện ở mục Kinh nghiệm (thêm hoặc bớt đường dẫn tại đây)
    photos: [
      "assets/illustrations/marketing-big-day-2025-1.jpg",
      "assets/illustrations/marketing-big-day-2025-2.jpg",
      "assets/illustrations/marketing-hive-2025.jpg",
      "assets/illustrations/marketing-big-day-2025-3.jpg"
    ],
    images: {
      schallenge: "assets/certificates/schallenge-2025-cert.jpg",
      logichain: "assets/certificates/logichain-2025-cert.jpg",
      bdAward: "assets/experience/marwuy-best-october.jpg",
      education: "https://media-efl.neu.edu.vn/uploads/2025/10/04/0c94748c-5c13-4671-ae06-fb7646e7c1a9-1759545233.jpg"
    }
  },

  i18n: {
    en: {
      metaTitle: "Le Khoa Nam, business development and international economics",
      name: "Le Khoa Nam",
      nav: { work: "Experience", awards: "Achievements", skills: "Skills", education: "Education", contact: "Contact", cv: "Download CV", menu: "Menu", close: "Close" },
      hero: {
        line: "International Economics student at NEU, doing business development with data.",
        status: "Open to business development, strategy and growth roles in Hanoi.",
        cta: "See my experience",
        scroll: "Scroll to set sail",
        tap: "Tap or scroll to set sail"
      },
      intro: {
        text: "I study in the Advanced Education Program at National Economics University. I digitalize BD work so teams spend far less time on manual reports, grow partner networks nationwide, and compete in national strategy cases.",
        role: "Business development",
        org: "NEU, International Economics",
        year: "Class of 2028",
        flip: "Flip the card",
        qr: "Scan to open this site"
      },
      proofs: [
        { metric: "Top 12", plate: "SCHALLENGE 2025", title: "Semi-finalist among 100+ teams", desc: "Cross-border expansion strategy, financial feasibility and a phased entry roadmap. November 2025." },
        { metric: "Top 40", plate: "LOGICHAIN 2025", title: "Top 40 nationwide in logistics", desc: "A supply chain optimization strategy for a multi-tier logistics network. October 2025." },
        { metric: "10+", plate: "PARTNER GROUPS", title: "Strategic partner groups managed", desc: "Contract drafting, compliance review, negotiation and coordination across departments at Marwuy." },
        { metric: "4,100+", plate: "VIEWS ON THREADS", title: "Views and 200+ reactions for a debate contest", desc: "Ran Threads communications and contestant operations across three seasons of Dau Khau Vo Lam." }
      ],
      dawn: { line: "On the next voyage, I'd like to sail with your team.", cta: "Get in touch" },
      work: { title: "Experience", proof: "Proof of work", dashboard: "Open the live dashboard", photos: "Photos from the field", prev: "Previous photo", next: "Next photo", zoom: "Enlarge", more: "Show the rest", less: "Show less", hint: "Tap the image to zoom in, then drag" },
      experience: [
        {
          organization: "Marwuy Youth Foundation",
          location: "Hanoi, Vietnam",
          role: "Business Development Executive",
          period: "May 2025 – March 2026",
          bullets: [
            "Spearheaded the digitalization of BD operations by automating data workflows and building real-time performance dashboards, **significantly reducing manual reporting time**.",
            "Centralized fragmented partner data, enabling executive leadership to make informed, data-driven strategic decisions.",
            "Orchestrated nationwide ecosystem expansion, developing and executing growth strategies that significantly increased organizational market presence.",
            "Managed and nurtured relationships with **10+ strategic partner groups**, serving as the core liaison for inter-departmental marketing and BD initiatives.",
            "Led end-to-end contract lifecycles including drafting, rigorous review, and negotiation to ensure legal compliance and secure long-term, mutually beneficial partnership terms.",
            "Recognized as **'Best Business Development Team Member' (October 2025)** for exceptional performance and proactive leadership."
          ],
          gallery: [
            {
              img: "assets/experience/marwuy-data-automation.jpg",
              title: "BD Team Digitalization & Live Partner Dashboard",
              desc: "Consolidated fragmented partner tracking sheets into a single real-time Smart Analysis dashboard."
            },
            {
              img: "assets/experience/marwuy-entry-point.jpg",
              title: "Standardizing Core Ecosystem Entry Points",
              desc: "Designed unified seeding guides, Threads playbooks & mentor scoring frameworks across MarWuy."
            },
            {
              img: "assets/experience/marwuy-value-chain.jpg",
              title: "Club Value-Chain Research & Partner Knowledge Vault",
              desc: "Conducted deep stakeholder interviews & built the partner record archive safeguarding strategic deals."
            }
          ]
        },
        {
          organization: "Marwuy Youth Foundation — Dau Khau Vo Lam (Marketer Debate Contest)",
          location: "Hanoi, Vietnam",
          role: "Upstream Project Assistant",
          period: "Across 3 Seasons",
          bullets: [
            "Served as the upstream project assistant across **3 seasons** of the competition, successfully onboarding and coordinating **10+ expert judges**.",
            "Provided end-to-end support for contestants and addressed viewer inquiries throughout all **3 seasons** of the event.",
            "Spearheaded social media communication on Threads over **3 seasons**, achieving viral reach with **4,100+ views** and **200+ reacts**, while expanding brand presence through strategic partner collaborations."
          ]
        }
      ],
      awards: { title: "Achievements", challenge: "Challenge", solution: "What I did", metrics: ["Top 12", "Top 40", "October"], view: "View certificate", viewAward: "View recognition" },
      honors: [
        {
          imageKey: "schallenge",
          title: "SCHALLENGE 2025 — Cross-Border Strategy",
          issuer: "International Business Club (IBC), University of Economics and Law",
          date: "Nov 2025",
          challenge:
            "Formulate a viable cross-border market entry & expansion blueprint against 100+ competing teams.",
          solution:
            "Conducted deep target-market sizing, financial risk & ROI modeling, and designed a phased go-to-market roadmap."
        },
        {
          imageKey: "logichain",
          title: "LOGICHAIN 2025: The Revomotion",
          issuer: "Vietnam Logistics Business Association (VLA) & LSC – NEU",
          date: "Oct 2025",
          challenge:
            "Resolve bottlenecks in modern logistics and multi-tier supply chain operations under real business constraints.",
          solution:
            "Engineered data-backed supply chain optimization strategies balancing cost efficiency, resilience, and throughput."
        },
        {
          imageKey: "bdAward",
          title: "Best Business Development Team Member",
          issuer: "Marwuy Youth Foundation",
          date: "Oct 2025",
          challenge:
            "Eliminate manual partner tracking silos while scaling nationwide partnership velocity.",
          solution:
            "Automated reporting pipelines to significantly reduce manual effort, standardized contract lifecycles, and led 10+ strategic alliances."
        }
      ],
      skills: { title: "Skills", desc: "Three containers, four packages in each. Pick one and the crane brings it up." },
      skillYard: {
        brand: "",
        viewAllLabel: "View All 3 Containers",
        craneViewLabel: "3D Crane View",
        ctaLabel: "Let's Talk",
        watermark: "",
        pkgUnit: "packages",
        hintIdle: "Click a container to hoist it and look inside",
        closeHint: "Press Esc or click outside to lower it",
        containers: [
          {
            id: "data",
            navLabel: "Data & Statistical Analytics",
            shortNav: "Data",
            doorLines: ["DATA &", "ANALYTICS"],
            code: "Container 1, 4 packages",
            color: "#DC2626",
            accent: "#FCA5A5",
            heading: "Data & Statistical Analytics",
            subtitle: "Quantitative research & automated dashboards",
            packages: [
              { code: "Package 1", name: "Excel (Automation & Dashboards)", tag: "Advanced" },
              { code: "Package 2", name: "SPSS Statistical Analysis", tag: "Proficient" },
              { code: "Package 3", name: "SmartPLS (SEM Modeling)", tag: "Proficient" },
              { code: "Package 4", name: "Data Science in Economics", tag: "Academic" }
            ]
          },
          {
            id: "strategy",
            navLabel: "Commercial & Strategy Execution",
            shortNav: "Strategy",
            doorLines: ["COMMERCIAL", "& STRATEGY"],
            code: "Container 2, 4 packages",
            color: "#1D4ED8",
            accent: "#93C5FD",
            heading: "Commercial & Strategy Execution",
            subtitle: "Ecosystem growth & case problem-solving",
            packages: [
              { code: "Package 1", name: "BD Operations & Partner Growth", tag: "Core" },
              { code: "Package 2", name: "Contract Drafting & Negotiation", tag: "Core" },
              { code: "Package 3", name: "Cross-Border Market Strategy", tag: "Competitive" },
              { code: "Package 4", name: "Supply Chain Optimization", tag: "Competitive" }
            ]
          },
          {
            id: "tools",
            navLabel: "Executive Tools & Languages",
            shortNav: "Tools",
            doorLines: ["TOOLS &", "LANGUAGES"],
            code: "Container 3, 4 packages",
            color: "#D97706",
            accent: "#FDE68A",
            heading: "Executive Tools & Languages",
            subtitle: "Presentation storytelling & communication",
            packages: [
              { code: "Package 1", name: "PowerPoint, Word & Google Workspace", tag: "Proficient" },
              { code: "Package 2", name: "Canva & Viral Social Comms (Threads)", tag: "Proficient" },
              { code: "Package 3", name: "Vietnamese", tag: "Native" },
              { code: "Package 4", name: "English", tag: "B2 Level" }
            ]
          }
        ]
      },
      educationTitle: "Education",
      education: {
        school: "National Economics University (NEU)",
        location: "Hanoi, Vietnam",
        degree: "Bachelor of International Economics",
        program: "Advanced Education Program (AEP)",
        period: "Expected Graduation: 2028",
        courseworkLabel: "Core Quantitative & Business Coursework",
        coursework: [
          "International Business",
          "International Economics",
          "Data Science in Economics & Business",
          "Statistics",
          "Accounting Principles"
        ]
      },
      contact: {
        title: "Contact",
        desc: "For business development, strategy and supply chain opportunities.",
        name: "Your name", email: "Your email", message: "Message",
        send: "Send message", sending: "Sending", sent: "Message sent. I'll reply to your email soon.",
        fail: "The message could not be sent. Please email me at",
        copy: "Copy email", copied: "Email copied",
        phone: "Phone and Zalo", call: "Call", chat: "Open a chat", linkedin: "LinkedIn", cv: "CV (PDF)",
        clock: "In Hanoi it is now", views: "views", top: "Back to the harbour"
      }
    },

    vi: {
      metaTitle: "Lê Khoa Nam, phát triển kinh doanh và kinh tế quốc tế",
      name: "Lê Khoa Nam",
      nav: { work: "Kinh nghiệm", awards: "Thành tích", skills: "Kỹ năng", education: "Học vấn", contact: "Liên hệ", cv: "Tải CV", menu: "Menu", close: "Đóng" },
      hero: {
        line: "Sinh viên Kinh tế Quốc tế tại NEU, làm phát triển kinh doanh bằng dữ liệu.",
        status: "Sẵn sàng cho cơ hội BD, chiến lược và tăng trưởng tại Hà Nội.",
        cta: "Xem kinh nghiệm",
        scroll: "Cuộn để ra khơi",
        tap: "Chạm hoặc cuộn để ra khơi"
      },
      intro: {
        text: "Tôi học Chương trình Tiên tiến ngành Kinh tế Quốc tế, Đại học Kinh tế Quốc dân. Tôi số hóa vận hành BD để giảm đáng kể thời gian báo cáo thủ công, mở rộng mạng lưới đối tác toàn quốc và giải các bài toán chiến lược ở cuộc thi case quốc gia.",
        role: "Phát triển kinh doanh",
        org: "NEU, Kinh tế Quốc tế",
        year: "Khóa tốt nghiệp 2028",
        flip: "Lật thẻ",
        qr: "Quét để mở trang này"
      },
      proofs: [
        { metric: "Top 12", plate: "SCHALLENGE 2025", title: "Bán kết, vượt qua hơn 100 đội thi", desc: "Chiến lược mở rộng xuyên biên giới, thẩm định tài chính và lộ trình thâm nhập từng giai đoạn. Tháng 11/2025." },
        { metric: "Top 40", plate: "LOGICHAIN 2025", title: "Top 40 toàn quốc về logistics", desc: "Giải pháp tối ưu vận hành logistics và chuỗi cung ứng đa tầng. Tháng 10/2025." },
        { metric: "10+", plate: "NHÓM ĐỐI TÁC", title: "Nhóm đối tác chiến lược đã phụ trách", desc: "Soạn thảo, rà soát, đàm phán hợp đồng và điều phối liên phòng ban tại Marwuy." },
        { metric: "4.100+", plate: "LƯỢT XEM THREADS", title: "Lượt xem và hơn 200 tương tác cho Đấu Khẩu Võ Lâm", desc: "Phụ trách truyền thông Threads và điều phối thí sinh xuyên suốt ba mùa giải." }
      ],
      dawn: { line: "Chuyến tới, tôi muốn đi cùng đội của bạn.", cta: "Liên hệ với tôi" },
      work: { title: "Kinh nghiệm", proof: "Minh chứng công việc", dashboard: "Mở dashboard đang chạy", photos: "Ảnh tại sự kiện", prev: "Ảnh trước", next: "Ảnh sau", zoom: "Phóng to", more: "Xem thêm", less: "Thu gọn", hint: "Chạm vào ảnh để phóng lớn, rồi kéo để xem" },
      experience: [
        {
          organization: "Marwuy Youth Foundation",
          location: "Hà Nội, Việt Nam",
          role: "Business Development Executive",
          period: "05/2025 – 03/2026",
          bullets: [
            "Tiên phong số hóa hoạt động BD bằng cách tự động hóa luồng dữ liệu và xây dựng dashboard theo dõi thời gian thực, giúp **giảm đáng kể thời gian báo cáo thủ công**.",
            "Tập trung hóa dữ liệu đối tác phân mảnh, giúp ban điều hành đưa ra các quyết định chiến lược dựa trên dữ liệu chính xác.",
            "Điều phối mở rộng hệ sinh thái toàn quốc, hoạch định và triển khai chiến lược tăng trưởng nâng cao độ phủ thị trường.",
            "Quản lý và chăm sóc **10+ nhóm đối tác chiến lược**, làm đầu mối phối hợp trọng tâm giữa Marketing và BD.",
            "Trực tiếp phụ trách vòng đời hợp đồng từ soạn thảo, rà soát chặt chẽ đến đàm phán đảm bảo tuân thủ pháp lý và lợi ích dài hạn.",
            "Được vinh danh **'Best Business Development Team Member' (10/2025)** nhờ hiệu suất vượt trội và tinh thần dẫn dắt chủ động."
          ],
          gallery: [
            {
              img: "assets/experience/marwuy-data-automation.jpg",
              title: "Công Cuộc Số Hóa Team BD & Dashboard Tự Động",
              desc: "Gom toàn bộ dữ liệu đối tác phân mảnh về một hệ thống Dashboard Smart Analysis duy nhất theo thời gian thực."
            },
            {
              img: "assets/experience/marwuy-entry-point.jpg",
              title: "Chuẩn Hóa Toàn Bộ Hệ Thống Entry Point",
              desc: "Thiết lập quy chuẩn guide seeding, guideline Threads đến khung chấm điểm mentor kiểm soát luồng vận hành."
            },
            {
              img: "assets/experience/marwuy-value-chain.jpg",
              title: "Nghiên Cứu Chuỗi Giá Trị CLB & Kho Lưu Trữ Deal",
              desc: "Phỏng vấn sâu các CLB để tìm điểm gia tăng giá trị & xây dựng kho record bảo vệ quyền lợi hợp tác chiến lược."
            }
          ]
        },
        {
          organization: "Marwuy Youth Foundation — Đấu Khẩu Võ Lâm (Marketer Debate Contest)",
          location: "Hà Nội, Việt Nam",
          role: "Trợ lý Dự án Tuyến đầu (Project Assistant)",
          period: "Xuyên suốt 3 mùa giải",
          bullets: [
            "Đảm nhiệm vai trò trợ lý dự án tuyến đầu qua **3 mùa giải liên tiếp**, mời gọi và điều phối thành công **10+ giám khảo chuyên gia**.",
            "Hỗ trợ xuyên suốt cho thí sinh và giải đáp thắc mắc khán giả trong cả **3 mùa sự kiện**.",
            "Chủ trì truyền thông trên nền tảng Threads qua **3 mùa giải**, đạt độ phủ tự nhiên **4.100+ lượt xem** và **200+ tương tác**, mở rộng nhận diện qua hợp tác đối tác."
          ]
        }
      ],
      awards: { title: "Thành tích", challenge: "Bài toán", solution: "Cách tôi giải", metrics: ["Top 12", "Top 40", "Tháng 10"], view: "Xem giấy chứng nhận", viewAward: "Xem vinh danh" },
      honors: [
        {
          imageKey: "schallenge",
          title: "SCHALLENGE 2025 — Cross-Border Strategy",
          issuer: "CLB Kinh doanh Quốc tế (IBC), ĐH Kinh tế – Luật (UEL)",
          date: "11/2025",
          challenge:
            "Xây dựng chiến lược thâm nhập và mở rộng kinh doanh xuyên biên giới cạnh tranh cùng hơn 100 đội thi mạnh.",
          solution:
            "Phân tích quy mô thị trường mục tiêu, lập mô hình thẩm định tài chính & rủi ro, thiết kế lộ trình triển khai đa giai đoạn."
        },
        {
          imageKey: "logichain",
          title: "LOGICHAIN 2025: The Revomotion",
          issuer: "Hiệp hội Doanh nghiệp Dịch vụ Logistics VN (VLA) & CLB LSC – NEU",
          date: "10/2025",
          challenge:
            "Giải quyết điểm nghẽn vận hành logistics và tối ưu chuỗi cung ứng đa tầng dưới áp lực chi phí thực tế.",
          solution:
            "Đề xuất mô hình tối ưu hóa chiến lược chuỗi cung ứng dựa trên dữ liệu, cân bằng tốc độ luân chuyển và hiệu quả chi phí."
        },
        {
          imageKey: "bdAward",
          title: "Best Business Development Team Member",
          issuer: "Marwuy Youth Foundation",
          date: "10/2025",
          challenge:
            "Xóa bỏ tình trạng dữ liệu đối tác rời rạc và rút ngắn thời gian tổng hợp báo cáo khi mở rộng quy mô toàn quốc.",
          solution:
            "Tự động hóa quy trình báo cáo giúp giảm đáng kể thời gian thủ công, chuẩn hóa hợp đồng và dẫn dắt kết nối hơn 10 nhóm đối tác chiến lược."
        }
      ],
      skills: { title: "Kỹ năng", desc: "Ba container, mỗi container bốn kiện hàng. Chọn một chiếc, cần cẩu sẽ nhấc lên cho bạn xem." },
      skillYard: {
        brand: "",
        viewAllLabel: "Xem cả 3 thùng",
        craneViewLabel: "Chế độ Cẩu 3D",
        ctaLabel: "Liên hệ",
        watermark: "",
        pkgUnit: "kiện hàng",
        hintIdle: "Bấm vào một container để cẩu lên và mở ra",
        closeHint: "Nhấn Esc hoặc bấm ra ngoài để hạ xuống",
        containers: [
          {
            id: "data",
            navLabel: "Phân Tích Dữ Liệu & Thống Kê",
            shortNav: "Dữ liệu",
            doorLines: ["DỮ LIỆU &", "THỐNG KÊ"],
            code: "Thùng 1, 4 kiện hàng",
            color: "#DC2626",
            accent: "#FCA5A5",
            heading: "Phân Tích Dữ Liệu & Thống Kê",
            subtitle: "Mô hình định lượng & tự động hóa báo cáo",
            packages: [
              { code: "Kiện 1", name: "Excel (Dashboard & Tự động hóa)", tag: "Nâng cao" },
              { code: "Kiện 2", name: "Phân tích thống kê SPSS", tag: "Thành thạo" },
              { code: "Kiện 3", name: "SmartPLS (Mô hình SEM)", tag: "Thành thạo" },
              { code: "Kiện 4", name: "Khoa học Dữ liệu Kinh tế", tag: "Nền tảng" }
            ]
          },
          {
            id: "strategy",
            navLabel: "Chiến Lược & Phát Triển KD",
            shortNav: "Chiến lược",
            doorLines: ["CHIẾN LƯỢC", "& BD"],
            code: "Thùng 2, 4 kiện hàng",
            color: "#1D4ED8",
            accent: "#93C5FD",
            heading: "Chiến Lược & Phát Triển Kinh Doanh",
            subtitle: "Mở rộng hệ sinh thái & giải quyết Case Study",
            packages: [
              { code: "Kiện 1", name: "Vận hành BD & Phát triển Đối tác", tag: "Mũi nhọn" },
              { code: "Kiện 2", name: "Soạn thảo & Đàm phán Hợp đồng", tag: "Mũi nhọn" },
              { code: "Kiện 3", name: "Chiến lược Xuyên biên giới", tag: "Thực chiến" },
              { code: "Kiện 4", name: "Tối ưu Chuỗi cung ứng", tag: "Thực chiến" }
            ]
          },
          {
            id: "tools",
            navLabel: "Công Cụ Quản Trị & Ngoại Ngữ",
            shortNav: "Công cụ",
            doorLines: ["CÔNG CỤ &", "NGOẠI NGỮ"],
            code: "Thùng 3, 4 kiện hàng",
            color: "#D97706",
            accent: "#FDE68A",
            heading: "Công Cụ Quản Trị & Ngoại Ngữ",
            subtitle: "Trình bày thuyết phục & làm việc song ngữ",
            packages: [
              { code: "Kiện 1", name: "PowerPoint, Word & Google Workspace", tag: "Thành thạo" },
              { code: "Kiện 2", name: "Canva & Truyền thông Threads", tag: "Thành thạo" },
              { code: "Kiện 3", name: "Tiếng Việt", tag: "Bản ngữ" },
              { code: "Kiện 4", name: "Tiếng Anh", tag: "Trình độ B2" }
            ]
          }
        ]
      },
      educationTitle: "Học vấn",
      education: {
        school: "Đại học Kinh tế Quốc dân (NEU)",
        location: "Hà Nội, Việt Nam",
        degree: "Cử nhân Kinh tế Quốc tế",
        program: "Chương trình Tiên tiến (Advanced Education Program — AEP)",
        period: "Dự kiến tốt nghiệp: 2028",
        courseworkLabel: "Các học phần Định lượng & Kinh tế trọng tâm",
        coursework: [
          "Kinh doanh Quốc tế",
          "Kinh tế Quốc tế",
          "Khoa học Dữ liệu trong Kinh tế & Kinh doanh",
          "Thống kê học",
          "Nguyên lý Kế toán"
        ]
      },
      contact: {
        title: "Liên hệ",
        desc: "Cho các cơ hội về phát triển kinh doanh, chiến lược và chuỗi cung ứng.",
        name: "Họ tên hoặc đơn vị", email: "Email của bạn", message: "Nội dung trao đổi",
        send: "Gửi lời nhắn", sending: "Đang gửi", sent: "Đã gửi. Tôi sẽ trả lời qua email của bạn sớm.",
        fail: "Chưa gửi được lời nhắn. Bạn vui lòng viết cho tôi qua",
        copy: "Sao chép email", copied: "Đã sao chép email",
        phone: "Điện thoại và Zalo", call: "Gọi", chat: "Mở cuộc trò chuyện", linkedin: "LinkedIn", cv: "CV (PDF)",
        clock: "Ở Hà Nội đang là", views: "lượt xem", top: "Quay lại bến cảng"
      }
    }
  }
};
