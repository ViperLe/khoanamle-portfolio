/**
 * ============================================================================
 * TỆP DỮ LIỆU CÁ NHÂN — KHOANAMLE.ID.VN (CHỈNH SỬA NỘI DUNG TẠI ĐÂY)
 * ============================================================================
 * Hướng dẫn chỉnh sửa nhanh:
 * 1. Sửa chữ (tên, giới thiệu, kinh nghiệm, thành tích, kỹ năng...):
 *    Chỉnh nội dung nằm trong dấu ngoặc kép "..." bên dưới rồi Lưu lại (Cmd+S).
 * 2. Thêm ảnh chân dung LinkedIn cá nhân:
 *    Chép ảnh chân dung vào thư mục `assets/` và đặt tên là `avatar.jpg`.
 *    Trang web sẽ tự động áp dụng 2 phong cách nghệ thuật khác nhau cho ảnh:
 *    - Chế độ Tối (Cyber 3D): Khung viền ánh sáng Hologram & tương phản Studio.
 *    - Chế độ Sáng (Editorial Magazine): Khung ảnh tạp chí Film đen-trắng ấm,
 *      tự động chuyển sang ảnh màu tự nhiên khi di chuột vào!
 * 3. Cập nhật file CV tải về:
 *    Ghi đè file PDF mới vào `assets/Le_Khoa_Nam_CV.pdf`.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    domain: "khoanamle.id.vn",
    initials: "LKN",
    passId: "NEU-AEP-2028",
    avatarUrl: "assets/avatar.jpg",
    qrUrl: "assets/qr-khoanamle.svg",
    strapText: "✦ LE KHOA NAM ✦ NEU · BD ✦ KHOANAMLE.ID.VN ✦ LE KHOA NAM ✦ NEU · BD",
    cvPdfUrl: "assets/Le_Khoa_Nam_CV.pdf",
    email: "nampsp2304@gmail.com",
    // Web3Forms access key (free, from https://web3forms.com) - messages go straight to the email above
    web3formsKey: "5416ccf9-7a0c-42e1-b231-969eb81d775f",
    phone: "+84 368 190 769",
    phoneRaw: "+84368190769",
    linkedinUrl: "https://www.linkedin.com/in/khoanamle08/",
    linkedinHandle: "linkedin.com/in/khoanamle08",
    timezone: "Asia/Ho_Chi_Minh",
    // Anh trinh chieu o muc Professional Experience (them/bot duong dan anh vao day)
    experienceSlides: [
      "assets/illustrations/marketing-big-day-2025-1.jpg",
      "assets/illustrations/marketing-big-day-2025-2.jpg",
      "assets/illustrations/marketing-big-day-2025-3.jpg",
      "assets/illustrations/marketing-hive-2025.jpg"
    ],
    illustrations: {
      experience: "assets/illustrations/bd-analytics.jpg",
      schallenge: "assets/certificates/schallenge-2025-cert.jpg",
      logichain: "assets/certificates/logichain-2025-cert.jpg",
      bdAward: "assets/experience/marwuy-best-october.jpg",
      education: "https://media-efl.neu.edu.vn/uploads/2025/10/04/0c94748c-5c13-4671-ae06-fb7646e7c1a9-1759545233.jpg"
    }
  },

  i18n: {
    en: {
      metaTitle: "Le Khoa Nam — Dual-Style Portfolio (Cyber 3D & Editorial) | khoanamle.id.vn",
      modes: {
        darkLabel: "Cyber 3D",
        lightLabel: "Editorial",
        darkTag: "DARK MODE · CYBER 3D STUDIO",
        lightTag: "LIGHT MODE · EDITORIAL PRINT ISSUE",
        stampText: "NEU AEP · VERIFIED",
        uploadAvatar: "📷 Try Your Avatar Photo"
      },
      nav: {
        home: "Home",
        bento: "Overall",
        experience: "Experience",
        honors: "Achievements",
        education: "Education",
        contact: "Contact Me",
        downloadCv: "Download CV",
        cmdHint: "Quick Menu"
      },
      hero: {
        availability: "Available for BD, Strategy & Growth Roles · Hanoi, VN",
        greetingDark: "Hi, I'm",
        greetingLight: "WELCOME TO MY PORTFOLIO",
        name: "Le Khoa Nam",
        nameUpper: "LE KHOA NAM",
        rolePrefix: "A Data-Driven",
        findMe: "FIND ME",
        roles: [
          "BD EXECUTIVE",
          "GROWTH STRATEGIST",
          "CASE COMPETITOR",
          "ECOSYSTEM BUILDER"
        ],
        summary:
          "International Economics student (Advanced Education Program) at National Economics University — blending workflow digitalization (significantly reducing manual reporting time), nationwide partner development, and top-tier national case competition strategy.",
        primaryCta: "Explore Overall",
        secondaryCta: "Download CV",
        cmdCta: "Press ⌘K",
        lanyardHintDark: "Drag to swing · Flick to spin 360°",
        lanyardHintLight: "Drag to swing · Flick to spin 360°",
        badgeRole: "BUSINESS DEVELOPMENT ENTHUSIAST",
        badgeOrg: "NEU | INTERNATIONAL ECONOMICS",
        badgeStatusDark: "VERIFIED PROFILE",
        badgeStatusLight: "HANOI · EDITION '26",
        cardPoster: {
          pillTop: "BD",
          headlineTop: "ENTHUSIAST",
          schoolTop: "NEU · HANOI",
          schoolSub: "AEP · 2028",
          sideVertical: "INT'L ECONOMICS",
          bottomLeft: "PORTFOLIO",
          backCorner: "SCAN HERE",
          backConnect: "SCAN TO VISIT PORTFOLIO",
          flipBtn: "↻ Flip Card (QR)"
        },
        copyEmail: "Copy Email",
        copied: "Copied email to clipboard!",
        avatarUpdated: "Avatar preview updated across both Dark & Light styles!"
      },
      marquee: [
        "BUSINESS DEVELOPMENT DIGITALIZATION",
        "TOP 12 SCHALLENGE 2025",
        "TOP 40 LOGICHAIN 2025",
        "AUTOMATED LIVE BD DASHBOARDS",
        "10+ STRATEGIC PARTNER GROUPS",
        "CROSS-BORDER MARKET STRATEGY",
        "SPSS · SMARTPLS · EXCEL DASHBOARDS",
        "NEU ADVANCED EDUCATION PROGRAM"
      ],
      bento: {
        tag: "01 / Overview",
        title: "Overall",
        desc: "Key operational metrics, national competition rankings, and live availability structured for rapid executive review.",
        automation: {
          badge: "WORKFLOW DIGITALIZATION",
          metric: "Significantly",
          title: "Manual Reporting Time Reduced",
          desc: "Built automated BD data pipelines & real-time executive dashboards at Marwuy Youth Foundation.",
          beforeLabel: "Legacy Manual Reporting",
          afterLabel: "Automated Live Dashboard",
          linkLabel: "View detailed output",
          linkUrl: "https://zsga0egx44w8.sg.larksuite.com/share/base/dashboard/shrlgGGCdvtauB1P2FZtzxVq5jb"
        },
        partners: {
          badge: "ECOSYSTEM EXPANSION",
          metric: "10+",
          title: "Strategic Partner Groups & Judge Panels",
          desc: "End-to-end contract drafting, compliance review, negotiation & cross-functional alignment.",
          pills: ["Contract Lifecycle", "Nationwide BD", "10+ Expert Judges"]
        },
        clock: {
          badge: "LIVE BASE · GMT+7",
          city: "Hanoi, Vietnam",
          status: "Open to Interviews & Case Projects",
          copyBtn: "Copy Direct Email"
        },
        schallenge: {
          badge: "NOV 2025 · UEL IBC",
          metric: "Top 12",
          sub: "Out of 100+ Teams",
          title: "SCHALLENGE 2025 Semi-Finalist",
          desc: "Cross-border expansion strategy, financial feasibility & phased entry roadmap."
        },
        logichain: {
          badge: "OCT 2025 · VLA & NEU",
          metric: "Top 40",
          sub: "Nationwide Ranking",
          title: "LOGICHAIN 2025: The Revomotion",
          desc: "Awarded for innovative supply chain optimization & logistics strategy."
        },
        threads: {
          badge: "3 SEASONS · THREADS VIRAL",
          metric: "4,100+",
          sub: "Views & 200+ Reacts",
          title: "Đấu Khẩu Võ Lâm Growth",
          desc: "Spearheaded viral Threads communications & contestant operations across 3 contest seasons."
        }
      },
      sections: {
        experienceTag: "02 / Career Track",
        experienceTitle: "Professional Experience",
        experienceDesc:
          "Transforming fragmented operations into scalable data systems and high-trust partner ecosystems.",
        experienceFigCaption: "IN THE FIELD: CLIENT & PARTNER ENGAGEMENT",
        honorsTag: "03 / Validated Credentials",
        honorsTitle: "Certificates & Achievements",
        honorsDesc:
          "Official competition certificates and organizational honors structured around challenge, execution, and outcome.",
        honorsTabs: {
          all: "All",
          certificate: "Certificates",
          award: "Achievements"
        },
        educationTag: "04 / Academic & Analytical Stack",
        educationTitle: "Educational Background",
        educationDesc:
          "Rigorous training in International Economics paired with statistical modeling and business productivity software.",
        educationFigCaption: "A2 BUILDING LOBBY · NEU",
        contactTag: "05 / Get In Touch",
        contactTitle: "Contact Me",
        contactDesc:
          "Choose any channel below or send a direct message — available for Business Development, Strategy, and Supply Chain opportunities."
      },
      experience: [
        {
          organization: "Marwuy Youth Foundation",
          location: "Hanoi, Vietnam",
          role: "Business Development Executive",
          period: "May 2025 – March 2026",
          highlightBadge: "🏆 Best Business Development Team Member (Oct 2025)",
          tags: [
            "BD Digitalization",
            "Real-Time Dashboards",
            "10+ Partner Groups",
            "Contract Negotiation"
          ],
          bullets: [
            "Spearheaded the digitalization of BD operations by automating data workflows and building real-time performance dashboards, **significantly reducing manual reporting time**.",
            "Centralized fragmented partner data, enabling executive leadership to make informed, data-driven strategic decisions.",
            "Orchestrated nationwide ecosystem expansion, developing and executing growth strategies that significantly increased organizational market presence.",
            "Managed and nurtured relationships with **10+ strategic partner groups**, serving as the core liaison for inter-departmental marketing and BD initiatives.",
            "Led end-to-end contract lifecycles including drafting, rigorous review, and negotiation to ensure legal compliance and secure long-term, mutually beneficial partnership terms.",
            "Recognized as **'Best Business Development Team Member' (October 2025)** for exceptional performance and proactive leadership."
          ],
          galleryLabel: "VERIFIED PROOF-OF-WORK ARTIFACTS · CLICK ANY SLIDE TO ENLARGE",
          awardPreviewImg: "assets/experience/marwuy-best-october.jpg",
          gallery: [
            {
              img: "assets/experience/marwuy-data-automation.jpg",
              tag: "01 · DATA & AUTOMATION",
              title: "BD Team Digitalization & Live Partner Dashboard",
              desc: "Consolidated fragmented partner tracking sheets into a single real-time Smart Analysis dashboard."
            },
            {
              img: "assets/experience/marwuy-entry-point.jpg",
              tag: "02 · ECOSYSTEM ARCHITECTURE",
              title: "Standardizing Core Ecosystem Entry Points",
              desc: "Designed unified seeding guides, Threads playbooks & mentor scoring frameworks across MarWuy."
            },
            {
              img: "assets/experience/marwuy-value-chain.jpg",
              tag: "03 · VALUE CHAIN & DEAL PROTECTION",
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
          highlightBadge: "4,100+ Viral Views on Threads",
          tags: [
            "10+ Expert Judges",
            "Contestant Operations",
            "Threads Viral Comms",
            "Brand Partnerships"
          ],
          bullets: [
            "Served as the upstream project assistant across **3 seasons** of the competition, successfully onboarding and coordinating **10+ expert judges**.",
            "Provided end-to-end support for contestants and addressed viewer inquiries throughout all **3 seasons** of the event.",
            "Spearheaded social media communication on Threads over **3 seasons**, achieving viral reach with **4,100+ views** and **200+ reacts**, while expanding brand presence through strategic partner collaborations."
          ]
        }
      ],
      honors: [
        {
          category: "certificate",
          imageKey: "schallenge",
          figCode: "OFFICIAL CERTIFICATE · TOP 12",
          rank: "SEMI-FINALIST · TOP 12",
          title: "SCHALLENGE 2025 — Cross-Border Strategy",
          issuer: "International Business Club (IBC), University of Economics and Law",
          date: "Nov 2025",
          challengeLabel: "Challenge",
          challenge:
            "Formulate a viable cross-border market entry & expansion blueprint against 100+ competing teams.",
          solutionLabel: "Strategic Execution",
          solution:
            "Conducted deep target-market sizing, financial risk & ROI modeling, and designed a phased go-to-market roadmap.",
          metric: "Outperformed 100+ High-Achieving Teams"
        },
        {
          category: "certificate",
          imageKey: "logichain",
          figCode: "OFFICIAL CERTIFICATE · TOP 40",
          rank: "TOP 40 NATIONWIDE",
          title: "LOGICHAIN 2025: The Revomotion",
          issuer: "Vietnam Logistics Business Association (VLA) & LSC – NEU",
          date: "Oct 2025",
          challengeLabel: "Challenge",
          challenge:
            "Resolve bottlenecks in modern logistics and multi-tier supply chain operations under real business constraints.",
          solutionLabel: "Strategic Execution",
          solution:
            "Engineered data-backed supply chain optimization strategies balancing cost efficiency, resilience, and throughput.",
          metric: "Top 40 Nationwide Distinction"
        },
        {
          category: "award",
          imageKey: "bdAward",
          figCode: "OCTOBER MVP · MARWUY RECOGNITION",
          rank: "EXCELLENCE AWARD",
          title: "Best Business Development Team Member",
          issuer: "Marwuy Youth Foundation",
          date: "Oct 2025",
          challengeLabel: "Challenge",
          challenge:
            "Eliminate manual partner tracking silos while scaling nationwide partnership velocity.",
          solutionLabel: "Strategic Execution",
          solution:
            "Automated reporting pipelines to significantly reduce manual effort, standardized contract lifecycles, and led 10+ strategic alliances.",
          metric: "#1 BD Team Recognition"
        }
      ],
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
      skillYard: {
        brand: "khoanamle.cargo",
        viewAllLabel: "⊞ View All 3 Containers",
        craneViewLabel: "⬡ 3D Crane View",
        ctaLabel: "Let's Talk →",
        watermark: "TOOLKIT",
        pkgUnit: "PACKAGES",
        hintIdle: "CLICK ANY OF THE 3 CONTAINERS OR TABS ABOVE TO HOIST & INSPECT CARGO",
        closeHint: "CLICK ✕, ESC, OR OUTSIDE TO LOWER CONTAINER BACK TO DOCK",
        containers: [
          {
            id: "data",
            navLabel: "01 · Data & Statistical Analytics",
            shortNav: "Data & Analytics",
            doorLines: ["DATA &", "ANALYTICS"],
            code: "CONTAINER 01 · 4 PACKAGES",
            color: "#DC2626",
            accent: "#FCA5A5",
            heading: "Data & Statistical Analytics",
            subtitle: "Quantitative research & automated dashboards",
            packages: [
              { code: "PKG-01", name: "Excel (Automation & Dashboards)", tag: "Advanced" },
              { code: "PKG-02", name: "SPSS Statistical Analysis", tag: "Proficient" },
              { code: "PKG-03", name: "SmartPLS (SEM Modeling)", tag: "Proficient" },
              { code: "PKG-04", name: "Data Science in Economics", tag: "Academic" }
            ]
          },
          {
            id: "strategy",
            navLabel: "02 · Commercial & Strategy Execution",
            shortNav: "Commercial & Strategy",
            doorLines: ["COMMERCIAL", "& STRATEGY"],
            code: "CONTAINER 02 · 4 PACKAGES",
            color: "#1D4ED8",
            accent: "#93C5FD",
            heading: "Commercial & Strategy Execution",
            subtitle: "Ecosystem growth & case problem-solving",
            packages: [
              { code: "PKG-01", name: "BD Operations & Partner Growth", tag: "Core" },
              { code: "PKG-02", name: "Contract Drafting & Negotiation", tag: "Core" },
              { code: "PKG-03", name: "Cross-Border Market Strategy", tag: "Competitive" },
              { code: "PKG-04", name: "Supply Chain Optimization", tag: "Competitive" }
            ]
          },
          {
            id: "tools",
            navLabel: "03 · Executive Tools & Languages",
            shortNav: "Tools & Languages",
            doorLines: ["TOOLS &", "LANGUAGES"],
            code: "CONTAINER 03 · 4 PACKAGES",
            color: "#D97706",
            accent: "#FDE68A",
            heading: "Executive Tools & Languages",
            subtitle: "Presentation storytelling & communication",
            packages: [
              { code: "PKG-01", name: "PowerPoint, Word & Google Workspace", tag: "Proficient" },
              { code: "PKG-02", name: "Canva & Viral Social Comms (Threads)", tag: "Proficient" },
              { code: "PKG-03", name: "Vietnamese", tag: "Native" },
              { code: "PKG-04", name: "English", tag: "B2 Level" }
            ]
          }
        ]
      },
      skillCategories: [
        {
          code: "01 / DATA & ANALYTICS",
          yardLabel: ["DATA &", "ANALYTICS"],
          title: "Data & Statistical Analytics",
          titleLead: "Data & Statistical",
          titleAccent: "Analytics.",
          color: "red",
          subtitle: "Quantitative research & automated dashboards",
          items: [
            { name: "Excel (Automation & Dashboards)", tag: "Advanced" },
            { name: "SPSS Statistical Analysis", tag: "Proficient" },
            { name: "SmartPLS (SEM Modeling)", tag: "Proficient" },
            { name: "Data Science in Economics", tag: "Academic" }
          ]
        },
        {
          code: "02 / COMMERCIAL & STRATEGY",
          yardLabel: ["STRATEGY", "& BD"],
          title: "Commercial & Strategy Execution",
          titleLead: "Commercial & Strategy",
          titleAccent: "Execution.",
          color: "blue",
          subtitle: "Ecosystem growth & case problem-solving",
          items: [
            { name: "BD Operations & Partner Growth", tag: "Core" },
            { name: "Contract Drafting & Negotiation", tag: "Core" },
            { name: "Cross-Border Market Strategy", tag: "Competitive" },
            { name: "Supply Chain Optimization", tag: "Competitive" }
          ]
        },
        {
          code: "03 / TOOL KIT & LANGUAGES",
          yardLabel: ["TOOL", "KIT"],
          title: "Executive Tools & Languages",
          titleLead: "Executive Tools &",
          titleAccent: "Languages.",
          color: "amber",
          subtitle: "Presentation storytelling & bilingual communication",
          items: [
            { name: "PowerPoint, Word & Google Workspace", tag: "Proficient" },
            { name: "Canva & Viral Social Comms (Threads)", tag: "Proficient" },
            { name: "Vietnamese · Native", tag: "Native" },
            { name: "English · B2 Level", tag: "B2 Level" }
          ]
        }
      ],
      contact: {
        formTitle: "Send a Quick Message",
        formSubtitle: "Compose a direct message right to my personal inbox.",
        nameLabel: "Your Name",
        namePlaceholder: "e.g. Nguyen Minh Anh / HR Team",
        emailInputLabel: "Your Email",
        emailPlaceholder: "name@company.com",
        msgLabel: "Message",
        msgPlaceholder: "Hello Khoa Nam, I'd like to connect regarding...",
        sendBtn: "Send Message ↗",
        sendingBtn: "Sending…",
        sentToast: "Message sent! I'll reply to your email soon.",
        failToast: "Could not send directly — opening your email app instead.",
        channelsTitle: "Direct Contact Channels",
        channelsSubtitle: "Prefer instant outreach? Connect via any platform below:",
        emailLabel: "Direct Email (Click to Copy)",
        phoneLabel: "Phone / Zalo",
        linkedinLabel: "LinkedIn Profile",
        cvLabel: "Official Curriculum Vitae",
        cvAction: "Download PDF Resume",
        backToTop: "Back to Top ↑",
        footerNote: "Dual-Design Edition (Cyber 3D & Editorial Print) · khoanamle.id.vn"
      },
      cmd: {
        placeholder: "Type a command or jump to section...",
        actions: [
          { id: "flip-card", label: "↻ Flip 3D ID Card (Front ↔ Back QR Code)", shortcut: "F" },
          { id: "switch-dark", label: "🌙 Switch to Dark Mode — Cyber 3D Studio Style", shortcut: "D" },
          { id: "switch-light", label: "☀️ Switch to Light Mode — Editorial Magazine Style", shortcut: "E" },
          { id: "copy-email", label: "Copy Email Address (nampsp2304@gmail.com)", shortcut: "C" },
          { id: "download-cv", label: "Download Official CV (PDF)", shortcut: "R" },
          { id: "toggle-lang", label: "Switch Language (English ↔ Tiếng Việt)", shortcut: "L" },
          { id: "go-bento", label: "1. Jump to Overall", shortcut: "1" },
          { id: "go-exp", label: "2. Jump to Professional Experience", shortcut: "2" },
          { id: "go-honors", label: "3. Jump to Certificates & Achievements", shortcut: "3" },
          { id: "go-edu", label: "4. Jump to Educational Background", shortcut: "4" },
          { id: "go-contact", label: "5. Jump to Contact Me", shortcut: "5" }
        ]
      }
    },

    vi: {
      metaTitle: "Lê Khoa Nam — Portfolio 2 Phong Cách (Cyber 3D & Tạp Chí) | khoanamle.id.vn",
      modes: {
        darkLabel: "Cyber 3D",
        lightLabel: "Tạp chí",
        darkTag: "CHẾ ĐỘ TỐI · CYBER 3D STUDIO",
        lightTag: "CHẾ ĐỘ SÁNG · ẤN PHẨM TẠP CHÍ EDITORIAL",
        stampText: "NEU AEP · XÁC THỰC",
        uploadAvatar: "📷 Đổi ảnh Avatar"
      },
      nav: {
        home: "Trang chủ",
        bento: "Tổng quan",
        experience: "Kinh nghiệm",
        honors: "Thành tích",
        education: "Học vấn",
        contact: "Liên hệ",
        downloadCv: "Tải CV",
        cmdHint: "Menu nhanh"
      },
      hero: {
        availability: "Sẵn sàng cho cơ hội BD, Chiến lược & Tăng trưởng · Hà Nội",
        greetingDark: "Xin chào, tôi là",
        greetingLight: "CHÀO MỪNG ĐẾN PORTFOLIO CỦA TÔI",
        name: "Lê Khoa Nam",
        nameUpper: "LÊ KHOA NAM",
        rolePrefix: "Định hướng dữ liệu trong",
        findMe: "KẾT NỐI",
        roles: [
          "PHÁT TRIỂN KINH DOANH",
          "CHIẾN LƯỢC TĂNG TRƯỞNG",
          "GIẢI CASE QUỐC GIA",
          "MỞ RỘNG ĐỐI TÁC"
        ],
        summary:
          "Sinh viên Chương trình Tiên tiến ngành Kinh tế Quốc tế — Đại học Kinh tế Quốc dân (NEU), kết hợp tư duy số hóa vận hành BD (giảm đáng kể thời gian báo cáo thủ công), mở rộng mạng lưới đối tác toàn quốc và giải quyết bài toán chiến lược kinh doanh xuyên biên giới.",
        primaryCta: "Xem Tổng Quan",
        secondaryCta: "Tải CV (PDF)",
        cmdCta: "Bấm ⌘K",
        lanyardHintDark: "Kéo thả đung đưa · Vuốt để xoay thẻ 360°",
        lanyardHintLight: "Kéo thả đung đưa · Vuốt để xoay thẻ 360°",
        badgeRole: "BUSINESS DEVELOPMENT ENTHUSIAST",
        badgeOrg: "NEU | INTERNATIONAL ECONOMICS",
        badgeStatusDark: "HỒ SƠ XÁC THỰC",
        badgeStatusLight: "HÀ NỘI · ẤN BẢN '26",
        cardPoster: {
          pillTop: "BD",
          headlineTop: "ENTHUSIAST",
          schoolTop: "NEU · HÀ NỘI",
          schoolSub: "AEP · 2028",
          sideVertical: "KINH TẾ QUỐC TẾ",
          bottomLeft: "PORTFOLIO",
          backCorner: "QUÉT MÃ",
          backConnect: "QUÉT ĐỂ TRUY CẬP PORTFOLIO",
          flipBtn: "↻ Lật mặt sau (QR)"
        },
        copyEmail: "Sao chép Email",
        copied: "Đã sao chép địa chỉ Email!",
        avatarUpdated: "Đã cập nhật ảnh Avatar cho cả 2 chế độ Tối & Sáng!"
      },
      marquee: [
        "SỐ HÓA VẬN HÀNH BUSINESS DEVELOPMENT",
        "TOP 12 SCHALLENGE 2025",
        "TOP 40 LOGICHAIN 2025",
        "TỰ ĐỘNG HÓA BÁO CÁO & DASHBOARD BD",
        "10+ NHÓM ĐỐI TÁC CHIẾN LƯỢC",
        "CHIẾN LƯỢC MỞ RỘNG XUYÊN BIÊN GIỚI",
        "SPSS · SMARTPLS · EXCEL DASHBOARDS",
        "KINH TẾ QUỐC TẾ CHƯƠNG TRÌNH TIÊN TIẾN"
      ],
      bento: {
        tag: "01 / Bức Tranh Tổng Thể",
        title: "Tổng Quan",
        desc: "Tổng hợp trực quan các chỉ số tối ưu vận hành, thứ hạng thi giải Case toàn quốc và trạng thái kết nối trực tiếp.",
        automation: {
          badge: "SỐ HÓA QUY TRÌNH BD",
          metric: "Giảm Đáng Kể",
          title: "Thời Gian Báo Cáo Thủ Công",
          desc: "Tự động hóa luồng dữ liệu BD & xây dựng dashboard thời gian thực tại Marwuy Youth Foundation.",
          beforeLabel: "Quy trình thủ công cũ",
          afterLabel: "Dashboard tự động hóa",
          linkLabel: "Xem chi tiết kết quả tại đây",
          linkUrl: "https://zsga0egx44w8.sg.larksuite.com/share/base/dashboard/shrlgGGCdvtauB1P2FZtzxVq5jb"
        },
        partners: {
          badge: "MỞ RỘNG HỆ SINH THÁI",
          metric: "10+",
          title: "Nhóm Đối Tác Chiến Lược & Giám Khảo",
          desc: "Phụ trách trọn vòng đời soạn thảo, rà soát pháp lý, đàm phán hợp đồng & điều phối liên phòng ban.",
          pills: ["Đàm phán Hợp đồng", "BD Toàn quốc", "10+ Giám khảo"]
        },
        clock: {
          badge: "TRỰC TUYẾN · GMT+7",
          city: "Hà Nội, Việt Nam",
          status: "Sẵn sàng phỏng vấn & hợp tác dự án",
          copyBtn: "Sao chép Email ngay"
        },
        schallenge: {
          badge: "11/2025 · IBC UEL",
          metric: "Top 12",
          sub: "Vượt qua 100+ đội thi",
          title: "Bán Kết SCHALLENGE 2025",
          desc: "Đề án chiến lược mở rộng xuyên biên giới, thẩm định tài chính & lộ trình thâm nhập."
        },
        logichain: {
          badge: "10/2025 · VLA & NEU",
          metric: "Top 40",
          sub: "Bảng xếp hạng Toàn quốc",
          title: "LOGICHAIN 2025: The Revomotion",
          desc: "Giải pháp đổi mới tối ưu hóa vận hành Logistics và quản trị chuỗi cung ứng."
        },
        threads: {
          badge: "3 MÙA GIẢI · THREADS VIRAL",
          metric: "4.100+",
          sub: "Lượt xem & 200+ tương tác",
          title: "Tăng Trưởng Đấu Khẩu Võ Lâm",
          desc: "Dẫn dắt truyền thông lan tỏa trên Threads & điều phối thí sinh xuyên suốt 3 mùa giải."
        }
      },
      sections: {
        experienceTag: "02 / Hành Trình Sự Nghiệp",
        experienceTitle: "Kinh Nghiệm Chuyên Môn",
        experienceDesc:
          "Chuyển đổi quy trình rời rạc thành hệ thống dữ liệu tập trung và phát triển mạng lưới đối tác bền vững.",
        experienceFigCaption: "LÀM VIỆC TRỰC TIẾP CÙNG KHÁCH HÀNG & ĐỐI TÁC",
        honorsTag: "03 / Ghi Nhận Năng Lực",
        honorsTitle: "Chứng Chỉ & Thành Tích",
        honorsDesc:
          "Tổng hợp các giấy chứng nhận cuộc thi cấp quốc gia và danh hiệu xuất sắc qua bài toán, giải pháp và kết quả thực tế.",
        honorsTabs: {
          all: "Tất cả",
          certificate: "Chứng chỉ",
          award: "Thành tích & Vinh danh"
        },
        educationTag: "04 / Học Thuật & Bộ Công Cụ",
        educationTitle: "Nền Tảng Học Vấn",
        educationDesc:
          "Kết hợp nền tảng Kinh tế Quốc tế (AEP) cùng các phần mềm phân tích thống kê và quản trị hiện đại.",
        educationFigCaption: "SẢNH A2 NEU",
        contactTag: "05 / Kết Nối Trực Tiếp",
        contactTitle: "Liên Hệ Với Tôi",
        contactDesc:
          "Chọn hình thức liên hệ phù hợp bên dưới hoặc gửi lời nhắn trực tiếp — sẵn sàng cho các cơ hội Business Development, Chiến lược & Chuỗi cung ứng."
      },
      experience: [
        {
          organization: "Marwuy Youth Foundation",
          location: "Hà Nội, Việt Nam",
          role: "Business Development Executive",
          period: "05/2025 – 03/2026",
          highlightBadge: "🏆 Thành viên BD Xuất sắc nhất (10/2025)",
          tags: [
            "Số hóa Vận hành BD",
            "Dashboard Thời gian thực",
            "10+ Nhóm Đối tác",
            "Đàm phán Hợp đồng"
          ],
          bullets: [
            "Tiên phong số hóa hoạt động BD bằng cách tự động hóa luồng dữ liệu và xây dựng dashboard theo dõi thời gian thực, giúp **giảm đáng kể thời gian báo cáo thủ công**.",
            "Tập trung hóa dữ liệu đối tác phân mảnh, giúp ban điều hành đưa ra các quyết định chiến lược dựa trên dữ liệu chính xác.",
            "Điều phối mở rộng hệ sinh thái toàn quốc, hoạch định và triển khai chiến lược tăng trưởng nâng cao độ phủ thị trường.",
            "Quản lý và chăm sóc **10+ nhóm đối tác chiến lược**, làm đầu mối phối hợp trọng tâm giữa Marketing và BD.",
            "Trực tiếp phụ trách vòng đời hợp đồng từ soạn thảo, rà soát chặt chẽ đến đàm phán đảm bảo tuân thủ pháp lý và lợi ích dài hạn.",
            "Được vinh danh **'Best Business Development Team Member' (10/2025)** nhờ hiệu suất vượt trội và tinh thần dẫn dắt chủ động."
          ],
          galleryLabel: "MINH CHỨNG THỰC CHIẾN TẠI MARWUY · BẤM VÀO ẢNH ĐỂ PHÓNG TO",
          awardPreviewImg: "assets/experience/marwuy-best-october.jpg",
          gallery: [
            {
              img: "assets/experience/marwuy-data-automation.jpg",
              tag: "01 · DATA & AUTOMATION",
              title: "Công Cuộc Số Hóa Team BD & Dashboard Tự Động",
              desc: "Gom toàn bộ dữ liệu đối tác phân mảnh về một hệ thống Dashboard Smart Analysis duy nhất theo thời gian thực."
            },
            {
              img: "assets/experience/marwuy-entry-point.jpg",
              tag: "02 · KIẾN TRÚC HỆ SINH THÁI",
              title: "Chuẩn Hóa Toàn Bộ Hệ Thống Entry Point",
              desc: "Thiết lập quy chuẩn guide seeding, guideline Threads đến khung chấm điểm mentor kiểm soát luồng vận hành."
            },
            {
              img: "assets/experience/marwuy-value-chain.jpg",
              tag: "03 · VALUE CHAIN & DỮ LIỆU ĐỐI TÁC",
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
          highlightBadge: "4.100+ lượt xem lan tỏa trên Threads",
          tags: [
            "10+ Giám khảo Chuyên gia",
            "Điều phối Thí sinh",
            "Truyền thông Threads",
            "Hợp tác Thương hiệu"
          ],
          bullets: [
            "Đảm nhiệm vai trò trợ lý dự án tuyến đầu qua **3 mùa giải liên tiếp**, mời gọi và điều phối thành công **10+ giám khảo chuyên gia**.",
            "Hỗ trợ xuyên suốt cho thí sinh và giải đáp thắc mắc khán giả trong cả **3 mùa sự kiện**.",
            "Chủ trì truyền thông trên nền tảng Threads qua **3 mùa giải**, đạt độ phủ tự nhiên **4.100+ lượt xem** và **200+ tương tác**, mở rộng nhận diện qua hợp tác đối tác."
          ]
        }
      ],
      honors: [
        {
          category: "certificate",
          imageKey: "schallenge",
          figCode: "GIẤY CHỨNG NHẬN · TOP 12",
          rank: "BÁN KẾT · TOP 12",
          title: "SCHALLENGE 2025 — Cross-Border Strategy",
          issuer: "CLB Kinh doanh Quốc tế (IBC), ĐH Kinh tế – Luật (UEL)",
          date: "11/2025",
          challengeLabel: "Bài toán",
          challenge:
            "Xây dựng chiến lược thâm nhập và mở rộng kinh doanh xuyên biên giới cạnh tranh cùng hơn 100 đội thi mạnh.",
          solutionLabel: "Giải pháp triển khai",
          solution:
            "Phân tích quy mô thị trường mục tiêu, lập mô hình thẩm định tài chính & rủi ro, thiết kế lộ trình triển khai đa giai đoạn.",
          metric: "Vượt qua 100+ đội thi toàn quốc"
        },
        {
          category: "certificate",
          imageKey: "logichain",
          figCode: "GIẤY CHỨNG NHẬN · TOP 40",
          rank: "TOP 40 TOÀN QUỐC",
          title: "LOGICHAIN 2025: The Revomotion",
          issuer: "Hiệp hội Doanh nghiệp Dịch vụ Logistics VN (VLA) & CLB LSC – NEU",
          date: "10/2025",
          challengeLabel: "Bài toán",
          challenge:
            "Giải quyết điểm nghẽn vận hành logistics và tối ưu chuỗi cung ứng đa tầng dưới áp lực chi phí thực tế.",
          solutionLabel: "Giải pháp triển khai",
          solution:
            "Đề xuất mô hình tối ưu hóa chiến lược chuỗi cung ứng dựa trên dữ liệu, cân bằng tốc độ luân chuyển và hiệu quả chi phí.",
          metric: "Top 40 Đội xuất sắc Toàn quốc"
        },
        {
          category: "award",
          imageKey: "bdAward",
          figCode: "CÁ NHÂN XUẤT SẮC NHẤT THÁNG 10",
          rank: "VINH DANH XUẤT SẮC",
          title: "Best Business Development Team Member",
          issuer: "Marwuy Youth Foundation",
          date: "10/2025",
          challengeLabel: "Bài toán",
          challenge:
            "Xóa bỏ tình trạng dữ liệu đối tác rời rạc và rút ngắn thời gian tổng hợp báo cáo khi mở rộng quy mô toàn quốc.",
          solutionLabel: "Giải pháp triển khai",
          solution:
            "Tự động hóa quy trình báo cáo giúp giảm đáng kể thời gian thủ công, chuẩn hóa hợp đồng và dẫn dắt kết nối hơn 10 nhóm đối tác chiến lược.",
          metric: "Danh hiệu Nhân sự BD Tiêu biểu"
        }
      ],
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
      skillYard: {
        brand: "khoanamle.cargo",
        viewAllLabel: "⊞ Xem cả 3 thùng",
        craneViewLabel: "⬡ Chế độ Cẩu 3D",
        ctaLabel: "Liên hệ →",
        watermark: "TOOLKIT",
        pkgUnit: "KIỆN HÀNG",
        hintIdle: "BẤM VÀO 1 TRONG 3 THÙNG CONTAINER HOẶC THANH MENU TRÊN ĐỂ CẨU & XEM KIỆN HÀNG",
        closeHint: "BẤM ✕, NHẤN ESC HOẶC BẤM RA NGOÀI ĐỂ HẠ THÙNG VỀ BÃI",
        containers: [
          {
            id: "data",
            navLabel: "01 · Phân Tích Dữ Liệu & Thống Kê",
            shortNav: "Dữ liệu & Thống kê",
            doorLines: ["DỮ LIỆU &", "THỐNG KÊ"],
            code: "THÙNG 01 · 4 KIỆN HÀNG",
            color: "#DC2626",
            accent: "#FCA5A5",
            heading: "Phân Tích Dữ Liệu & Thống Kê",
            subtitle: "Mô hình định lượng & tự động hóa báo cáo",
            packages: [
              { code: "PKG-01", name: "Excel (Dashboard & Tự động hóa)", tag: "Nâng cao" },
              { code: "PKG-02", name: "Phân tích thống kê SPSS", tag: "Thành thạo" },
              { code: "PKG-03", name: "SmartPLS (Mô hình SEM)", tag: "Thành thạo" },
              { code: "PKG-04", name: "Khoa học Dữ liệu Kinh tế", tag: "Nền tảng" }
            ]
          },
          {
            id: "strategy",
            navLabel: "02 · Chiến Lược & Phát Triển KD",
            shortNav: "Chiến lược & BD",
            doorLines: ["CHIẾN LƯỢC", "& BD"],
            code: "THÙNG 02 · 4 KIỆN HÀNG",
            color: "#1D4ED8",
            accent: "#93C5FD",
            heading: "Chiến Lược & Phát Triển Kinh Doanh",
            subtitle: "Mở rộng hệ sinh thái & giải quyết Case Study",
            packages: [
              { code: "PKG-01", name: "Vận hành BD & Phát triển Đối tác", tag: "Mũi nhọn" },
              { code: "PKG-02", name: "Soạn thảo & Đàm phán Hợp đồng", tag: "Mũi nhọn" },
              { code: "PKG-03", name: "Chiến lược Xuyên biên giới", tag: "Thực chiến" },
              { code: "PKG-04", name: "Tối ưu Chuỗi cung ứng", tag: "Thực chiến" }
            ]
          },
          {
            id: "tools",
            navLabel: "03 · Công Cụ Quản Trị & Ngoại Ngữ",
            shortNav: "Công cụ & Ngoại ngữ",
            doorLines: ["CÔNG CỤ &", "NGOẠI NGỮ"],
            code: "THÙNG 03 · 4 KIỆN HÀNG",
            color: "#D97706",
            accent: "#FDE68A",
            heading: "Công Cụ Quản Trị & Ngoại Ngữ",
            subtitle: "Trình bày thuyết phục & làm việc song ngữ",
            packages: [
              { code: "PKG-01", name: "PowerPoint, Word & Google Workspace", tag: "Thành thạo" },
              { code: "PKG-02", name: "Canva & Truyền thông Threads", tag: "Thành thạo" },
              { code: "PKG-03", name: "Tiếng Việt", tag: "Bản ngữ" },
              { code: "PKG-04", name: "Tiếng Anh", tag: "Trình độ B2" }
            ]
          }
        ]
      },
      skillCategories: [
        {
          code: "01 / PHÂN TÍCH & THỐNG KÊ",
          yardLabel: ["DỮ LIỆU &", "THỐNG KÊ"],
          title: "Phân Tích Dữ Liệu & Thống Kê",
          titleLead: "Phân Tích Dữ Liệu &",
          titleAccent: "Thống Kê.",
          color: "red",
          subtitle: "Mô hình định lượng & tự động hóa báo cáo",
          items: [
            { name: "Excel (Dashboard & Tự động hóa)", tag: "Nâng cao" },
            { name: "Phân tích thống kê SPSS", tag: "Thành thạo" },
            { name: "SmartPLS (Mô hình SEM)", tag: "Thành thạo" },
            { name: "Khoa học Dữ liệu Kinh tế", tag: "Nền tảng" }
          ]
        },
        {
          code: "02 / CHIẾN LƯỢC & BD",
          yardLabel: ["CHIẾN LƯỢC", "& BD"],
          title: "Chiến Lược & Phát Triển Kinh Doanh",
          titleLead: "Chiến Lược & Phát Triển",
          titleAccent: "Kinh Doanh.",
          color: "blue",
          subtitle: "Mở rộng hệ sinh thái & giải quyết Case Study",
          items: [
            { name: "Vận hành BD & Phát triển Đối tác", tag: "Mũi nhọn" },
            { name: "Soạn thảo & Đàm phán Hợp đồng", tag: "Mũi nhọn" },
            { name: "Chiến lược Xuyên biên giới", tag: "Thực chiến" },
            { name: "Tối ưu Chuỗi cung ứng", tag: "Thực chiến" }
          ]
        },
        {
          code: "03 / BỘ CÔNG CỤ & NGOẠI NGỮ",
          yardLabel: ["TOOL", "KIT"],
          title: "Công Cụ Quản Trị & Ngoại Ngữ",
          titleLead: "Công Cụ Quản Trị &",
          titleAccent: "Ngoại Ngữ.",
          color: "amber",
          subtitle: "Trình bày thuyết phục & làm việc song ngữ",
          items: [
            { name: "PowerPoint, Word & Google Workspace", tag: "Thành thạo" },
            { name: "Canva & Truyền thông Threads", tag: "Thành thạo" },
            { name: "Tiếng Việt · Bản ngữ", tag: "Bản ngữ" },
            { name: "Tiếng Anh · Trình độ B2", tag: "Trình độ B2" }
          ]
        }
      ],
      contact: {
        formTitle: "Gửi Lời Nhắn Nhanh",
        formSubtitle: "Soạn nhanh lời nhắn gửi trực tiếp tới hộp thư cá nhân của tôi.",
        nameLabel: "Họ tên / Đơn vị",
        namePlaceholder: "VD: Nguyễn Minh Anh / Phòng Nhân sự",
        emailInputLabel: "Email của bạn",
        emailPlaceholder: "tenban@congty.com",
        msgLabel: "Nội dung trao đổi",
        msgPlaceholder: "Chào Khoa Nam, mình muốn trao đổi về cơ hội...",
        sendBtn: "Gửi Tin Nhắn ↗",
        sendingBtn: "Đang gửi…",
        sentToast: "Đã gửi tin nhắn! Mình sẽ phản hồi qua email của bạn sớm.",
        failToast: "Chưa gửi trực tiếp được — đang mở ứng dụng email thay thế.",
        channelsTitle: "Các Hình Thức Liên Hệ Trực Tiếp",
        channelsSubtitle: "Kết nối nhanh với tôi qua bất kỳ kênh nào thuận tiện nhất:",
        emailLabel: "Email Trực Tiếp (Bấm để sao chép)",
        phoneLabel: "Điện thoại / Zalo",
        linkedinLabel: "Hồ sơ LinkedIn",
        cvLabel: "Hồ sơ Năng lực (CV)",
        cvAction: "Tải bản PDF chính thức",
        backToTop: "Lên đầu trang ↑",
        footerNote: "Phiên bản 2 Phong Cách (Cyber 3D & Tạp Chí Editorial) · khoanamle.id.vn"
      },
      cmd: {
        placeholder: "Nhập lệnh hoặc chuyển nhanh tới mục...",
        actions: [
          { id: "flip-card", label: "↻ Lật Thẻ ID 3D (Mặt trước ↔ Mặt sau Mã QR)", shortcut: "F" },
          { id: "switch-dark", label: "🌙 Chuyển sang Chế độ Tối — Phong cách Cyber 3D", shortcut: "D" },
          { id: "switch-light", label: "☀️ Chuyển sang Chế độ Sáng — Phong cách Tạp chí Editorial", shortcut: "E" },
          { id: "copy-email", label: "Sao chép Email (nampsp2304@gmail.com)", shortcut: "C" },
          { id: "download-cv", label: "Tải xuống CV chính thức (PDF)", shortcut: "R" },
          { id: "toggle-lang", label: "Đổi ngôn ngữ (Tiếng Việt ↔ English)", shortcut: "L" },
          { id: "go-bento", label: "1. Đi tới Tổng Quan (Overall)", shortcut: "1" },
          { id: "go-exp", label: "2. Đi tới Kinh Nghiệm Chuyên Môn", shortcut: "2" },
          { id: "go-honors", label: "3. Đi tới Chứng Chỉ & Thành Tích", shortcut: "3" },
          { id: "go-edu", label: "4. Đi tới Nền Tảng Học Vấn", shortcut: "4" },
          { id: "go-contact", label: "5. Đi tới Liên Hệ Với Tôi", shortcut: "5" }
        ]
      }
    }
  }
};
