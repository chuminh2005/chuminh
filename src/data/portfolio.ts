export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectFeature {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectItem {
  id: string;
  domain: string;
  title: LocalizedText;
  categoryKey: 'edtech' | 'ai' | 'ecommerce';
  category: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  overview: LocalizedText;
  image: string;
  gallery: { src: string; caption: LocalizedText }[];
  metrics: ProjectMetric[];
  tech: string[];
  features: ProjectFeature[];
  liveUrl?: string;
  liveLabel?: LocalizedText;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  companyCode: string;
  companyName: LocalizedText;
  companyUrl?: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
  tags: string[];
}

export interface ExpertiseItem {
  id: string;
  icon: 'server' | 'layers' | 'network';
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  capabilities: LocalizedText[];
}

export interface SkillItem {
  name: string;
  level: 'proficient' | 'familiar';
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: SkillItem[];
}

export interface AchievementItem {
  id: string;
  badge: LocalizedText;
  year: string;
  title: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
  link?: {
    label: string;
    url: string;
  };
}

export interface EducationItem {
  id: string;
  period: LocalizedText;
  program: LocalizedText;
  school: LocalizedText;
  highlight: LocalizedText;
}

export interface LeadershipItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
}

/**
 * ============================================================================
 * CHU ĐÌNH MINH — CENTRALIZED PORTFOLIO CONFIGURATION
 * Chỉnh sửa thông tin cá nhân, link GitHub/LinkedIn, ảnh đại diện hoặc CV tại đây.
 * ============================================================================
 */
export const profileConfig = {
  fullName: 'Chu Đình Minh',
  shortRole: {
    vi: 'Fullstack & Backend Developer',
    en: 'Fullstack & Backend Developer',
  },
  badgeTagline: {
    vi: 'SINH VIÊN CNTT · ĐH SƯ PHẠM HÀ NỘI',
    en: 'IT STUDENT · HNUE · FULLSTACK DEV',
  },
  badgeId: 'CM-2005',
  birthDate: '04/10/2005',
  email: 'cdminh410@gmail.com',
  phone: '0399 836 777',
  phoneHref: 'tel:0399836777',
  location: {
    vi: 'Hà Nội, Việt Nam',
    en: 'Hanoi, Vietnam',
  },
  /**
   * Để thay ảnh đại diện thật: chép ảnh vào thư mục `public/images/avatar.jpg`
   * rồi đổi đường dẫn bên dưới thành `'/images/avatar.jpg'`.
   */
  avatarUrl: '/images/avatar-badge.jpg',
  /**
   * Đặt file PDF CV thật vào `public/CV-Chu-Minh.pdf` và bật link tải trực tiếp nếu muốn.
   */
  cvPdfUrl: '',
  socials: {
    github: 'https://github.com/chuminh2005',
    linkedin: 'https://www.linkedin.com/',
    ieeePaper: 'https://doi.org/10.1109/ICIET66371.2025.11046250',
  },
  interests: {
    vi: ['Nghe nhạc', 'Thể thao'],
    en: ['Music', 'Sports'],
  },
};

export const navItems = [
  { id: 'about', label: { vi: 'Giới thiệu', en: 'About' } },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' } },
  { id: 'experience', label: { vi: 'Kinh nghiệm', en: 'Experience' } },
  { id: 'expertise', label: { vi: 'Chuyên môn', en: 'Expertise' } },
  { id: 'tech-stack', label: { vi: 'Kỹ năng', en: 'Tech Stack' } },
  { id: 'achievements', label: { vi: 'Thành tựu', en: 'Achievements' } },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' } },
] as const;

export const heroContent = {
  statusPill: {
    vi: 'SẴN SÀNG CHO CÁC CƠ HỘI NGHỀ NGHIỆP',
    en: 'AVAILABLE FOR CAREER OPPORTUNITIES',
  },
  greetingPrefix: {
    vi: 'Xin chào, tôi là ',
    en: "Hello, I'm ",
  },
  headlinePrimary: {
    vi: 'Sinh viên Công nghệ Thông tin & ',
    en: 'IT Student & ',
  },
  headlineOutline: {
    vi: 'Lập trình viên Fullstack',
    en: 'Fullstack Developer',
  },
  leadCopy: {
    vi: 'Tôi xây dựng các hệ thống Web vận hành ổn định, có khả năng mở rộng và phục vụ người dùng thực tế — với trọng tâm là Fullstack & Backend Development.',
    en: 'I architect reliable, scalable web systems built for real-world users — specializing in Fullstack & Backend Development.',
  },
  detailCopy: {
    vi: 'Với kinh nghiệm phát triển các sản phẩm AI, thương mại điện tử và nghiên cứu công nghệ giáo dục (IEEE ICIET 2025), tôi hướng tới trở thành Kỹ sư Phần mềm làm chủ toàn diện từ phân tích yêu cầu, kiến trúc hệ thống, cơ sở dữ liệu đến triển khai cloud và tối ưu hiệu năng.',
    en: 'With practical experience building AI products, e-commerce platforms, and IEEE-published educational software (ICIET 2025), I aim to grow into a well-rounded Software Engineer covering requirements analysis, system & database architecture, cloud deployment, and performance tuning.',
  },
  ctaProjects: {
    vi: 'Khám Phá Các Dự Án',
    en: 'Explore Projects',
  },
  ctaContact: {
    vi: 'Liên Hệ',
    en: 'Contact Me',
  },
  cvButtonTitle: {
    vi: 'CV Chu Đình Minh',
    en: 'Chu Đình Minh CV',
  },
  cvButtonSubtitle: {
    vi: 'XEM HỒ SƠ',
    en: 'VIEW RESUME',
  },
  marqueeLabel: {
    vi: 'KIẾN TRÚC & CÔNG NGHỆ LÕI',
    en: 'CORE ARCHITECTURE & STACK',
  },
  marqueeRow1: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'Angular',
    'PHP',
    'React',
    'SQL & Databases',
    'RESTful API',
    'Node.js',
    'Tailwind CSS',
    'Git',
  ],
  marqueeRow2: [
    'Backend Systems',
    'AI Integration',
    'E-Commerce',
    'Cloud Deployment',
    'System Architecture',
    'Performance Tuning',
    'EdTech Research',
    'Docker',
    'Postman',
  ],
};

export const kpiStats = [
  {
    index: '#1',
    icon: 'terminal' as const,
    value: '2023+',
    label: { vi: 'ĐH Sư phạm Hà Nội', en: 'HNUE IT Major' },
    description: {
      vi: 'Chuyên ngành Công nghệ thông tin, vững nền tảng khoa học máy tính.',
      en: 'Undergraduate in Information Technology with strong CS foundations.',
    },
  },
  {
    index: '#2',
    icon: 'code' as const,
    value: '16M',
    label: { vi: 'Trợ giảng Khoa CNTT', en: 'Faculty Teaching Asst.' },
    description: {
      vi: 'Hỗ trợ giảng dạy Nền tảng Web (HTML/CSS/JS), PHP & Tin học đại cương.',
      en: 'Assisted Web Fundamentals (HTML/CSS/JS), PHP & Informatics courses.',
    },
  },
  {
    index: '#3',
    icon: 'briefcase' as const,
    value: 'VNPT',
    label: { vi: 'Thực tập sinh VNPT-IT', en: 'VNPT-IT Intern' },
    description: {
      vi: 'Thực tập phát triển ứng dụng Web với Angular trong môi trường doanh nghiệp.',
      en: 'Completed enterprise software internship studying Angular web apps.',
    },
  },
  {
    index: '#4',
    icon: 'award' as const,
    value: 'IEEE',
    label: { vi: 'Công bố Quốc tế 2025', en: 'IEEE Published 2025' },
    description: {
      vi: 'Bài báo khoa học ICIET 2025 & Giải Nhất NCKH cấp Khoa.',
      en: 'ICIET 2025 IEEE conference paper & 1st Prize Faculty Research.',
    },
  },
];

export const aboutContent = {
  badge: { vi: '01 // GIỚI THIỆU', en: '01 // INTRODUCTION' },
  headingPrimary: {
    vi: 'Tôi xây dựng phần mềm với ',
    en: 'I build software with ',
  },
  headingOutline: {
    vi: 'tư duy hệ thống và bền vững',
    en: 'engineering discipline & purpose',
  },
  paragraphs: [
    {
      vi: 'Tôi là sinh viên ngành Công nghệ thông tin tại Trường Đại học Sư phạm Hà Nội (2023 – Nay) với định hướng chuyên sâu về Fullstack và Backend Development. Tôi tập trung thiết kế và phát triển các hệ thống Web ổn định, dễ mở rộng và thực sự giải quyết bài toán cho người dùng.',
      en: 'I am an Information Technology student at Hanoi National University of Education (2023 – Present), specializing in Fullstack and Backend Development. I focus on building resilient, scalable web systems that deliver practical value to real users.',
    },
    {
      vi: 'Qua trải nghiệm thực tập tại Công ty CNTT VNPT, vai trò Trợ giảng tại Khoa CNTT cùng thời gian hoạt động tại CLB Nghiên cứu Khoa học (đồng tác giả bài báo IEEE ICIET 2025), tôi luôn chủ động nâng cao năng lực về kiến trúc hệ thống, cơ sở dữ liệu, cloud và tối ưu hiệu năng.',
      en: 'Through my internship at VNPT Information Technology Company, my role as a Teaching Assistant at HNUE Faculty of IT, and active research in the Scientific Research Club (co-authoring an IEEE ICIET 2025 paper), I continuously sharpen my craft in system architecture, databases, cloud infrastructure, and performance optimization.',
    },
  ],
  infoTiles: [
    {
      icon: 'map' as const,
      label: { vi: 'ĐỊA ĐIỂM', en: 'LOCATION' },
      value: { vi: 'Hà Nội, Việt Nam', en: 'Hanoi, Vietnam' },
    },
    {
      icon: 'briefcase' as const,
      label: { vi: 'CHUYÊN NGÀNH', en: 'MAJOR' },
      value: { vi: 'CNTT — ĐH Sư phạm HN', en: 'IT — HNUE' },
    },
    {
      icon: 'code' as const,
      label: { vi: 'ĐỊNH HƯỚNG', en: 'FOCUS' },
      value: { vi: 'Fullstack & Backend', en: 'Fullstack & Backend' },
    },
  ],
  principlesTitle: {
    vi: 'Nguyên Tắc Kỹ Thuật Cốt Lõi',
    en: 'Core Engineering Principles',
  },
  principles: [
    {
      title: {
        vi: 'Kiến trúc Web & Backend Ổn định',
        en: 'Reliable Web & Backend Architecture',
      },
      description: {
        vi: 'Thiết kế cơ sở dữ liệu chuẩn hóa, API rõ ràng và kiến trúc dễ mở rộng, ưu tiên tính ổn định và hiệu năng vận hành.',
        en: 'Designing structured databases, clean APIs, and extensible architectures with reliability and speed at the core.',
      },
    },
    {
      title: {
        vi: 'Sản phẩm AI & Thương mại Điện tử',
        en: 'AI & E-Commerce Product Delivery',
      },
      description: {
        vi: 'Phát triển sản phẩm thực tế tích hợp AI và thương mại điện tử, tối ưu từ luồng nghiệp vụ đến trải nghiệm người dùng.',
        en: 'Shipping practical AI-assisted and e-commerce applications engineered from business logic down to smooth UX.',
      },
    },
    {
      title: {
        vi: 'Toàn diện Vòng đời Phần mềm',
        en: 'End-to-End Engineering Ownership',
      },
      description: {
        vi: 'Tham gia đầy đủ từ phân tích yêu cầu, phát triển sản phẩm, nghiên cứu khoa học đến triển khai cloud và vận hành hệ thống.',
        en: 'Owning the full lifecycle from requirements analysis and research prototyping to cloud deployment and operations.',
      },
    },
  ],
};

export const projectsSectionMeta = {
  badge: {
    vi: '02 // CÁC DỰ ÁN KỸ THUẬT NỔI BẬT',
    en: '02 // SELECTED ENGINEERING WORK',
  },
  headingPrimary: { vi: 'Hệ thống & ', en: 'Featured ' },
  headingOutline: { vi: 'Dự án Tiêu biểu', en: 'Systems & Projects' },
  subtitle: {
    vi: 'Các sản phẩm web thực tế đã triển khai và công trình nghiên cứu khoa học ứng dụng (IEEE ICIET 2025), tập trung vào kiến trúc rõ ràng, vận hành ổn định và trải nghiệm người dùng.',
    en: 'Deployed production web systems and IEEE-published applied research (ICIET 2025), focused on clean architecture, reliability, and real user experience.',
  },
  filters: [
    { key: 'all' as const, label: { vi: 'Tất cả', en: 'All' } },
    { key: 'edtech' as const, label: { vi: 'Nghiên cứu & EdTech', en: 'EdTech & Research' } },
    { key: 'ecommerce' as const, label: { vi: 'Thương mại Điện tử', en: 'E-Commerce' } },
  ],
};

export const projectsList: ProjectItem[] = [
  {
    id: 'math-sld-edtech',
    domain: 'IEEE ICIET 2025 · DOI: 10.1109/ICIET66371.2025.11046250',
    title: {
      vi: 'Hệ thống Hỗ trợ Dạy học Toán Lớp 1 cho Học sinh Khuyết tật Học tập',
      en: 'Grade 1 Math UDL Learning System for Students with Learning Disabilities',
    },
    categoryKey: 'edtech',
    category: { vi: 'Nghiên cứu Khoa học & EdTech', en: 'EdTech & IEEE Research' },
    role: {
      vi: 'ĐỒNG TÁC GIẢ IEEE & LẬP TRÌNH VIÊN FULLSTACK',
      en: 'IEEE CO-AUTHOR & FULLSTACK DEVELOPER',
    },
    summary: {
      vi: 'Ứng dụng web dạy học Toán lớp 1 theo khung Thiết kế Phổ dụng UDL & Chương trình GDPT 2018, tích hợp 4 hình thức trả lời đa phương thức, trợ giúp trực quan (LEGO, que tính, tia số, bảng số) và 9 giọng đọc tiếng Việt AI — đạt Giải Nhất NCKH cấp Khoa và công bố trên IEEE ICIET 2025.',
      en: 'A UDL-based Grade 1 Mathematics web system aligned with Vietnam’s 2018 National Curriculum, featuring 4 multi-modal response options, visual scaffolding (3D LEGO blocks, counting sticks, number lines, tables), and 9 Vietnamese AI TTS voices — awarded 1st Prize Faculty Research and published in IEEE ICIET 2025.',
    },
    overview: {
      vi: 'Công trình nghiên cứu khoa học tại Trường Đại học Sư phạm Hà Nội (HNUE), xây dựng hệ thống hỗ trợ giáo viên, phụ huynh và học sinh khuyết tật học tập tiếp cận môn Toán lớp 1 theo 3 bộ sách giáo khoa chuẩn (Kết nối tri thức, Cánh diều, Chân trời sáng tạo). Hệ thống cho phép cá nhân hóa tốc độ đọc, tốc độ trực quan hóa và phương thức trả lời theo năng lực từng trẻ.',
      en: 'An applied research software platform built at Hanoi National University of Education (HNUE) empowering teachers, parents, and students with learning disabilities across Vietnam’s 3 official Grade 1 Math textbooks. Every learner can personalize AI voice narration, visual scaffolding timing, and interaction modes.',
    },
    image: '/images/toan1-workspace.png',
    gallery: [
      {
        src: '/images/toan1-workspace.png',
        caption: {
          vi: 'Không gian học tập Toán lớp 1 — Cây bài học chuẩn GDPT 2018 & nguyên tắc UDL',
          en: 'Grade 1 Math Learning Portal — GDPT 2018 curriculum tree & UDL principles',
        },
      },
      {
        src: '/images/toan1-exercise.png',
        caption: {
          vi: 'Bài tập đặt tính tương tác với 4 phương thức trả lời UDL (kéo thả thẻ, trắc nghiệm, thu âm giọng nói, điền đáp án)',
          en: 'Interactive vertical math exercise with 4 UDL response modes (drag-and-drop cards, multiple choice, voice recording, direct input)',
        },
      },
      {
        src: '/images/toan1-lego-help.png',
        caption: {
          vi: 'Hệ thống trợ giúp trực quan đa cấp độ — Mô phỏng phép cộng 4 + 3 bằng khối LEGO 3D',
          en: 'Multi-level visual scaffolding modal — Visualizing 4 + 3 with interactive 3D LEGO bricks',
        },
      },
      {
        src: '/images/toan1-login.png',
        caption: {
          vi: 'Cổng đăng nhập phân quyền Học sinh / Giáo viên / Phụ huynh thân thiện với trẻ tiểu học',
          en: 'Child-friendly role-based login portal for Students, Teachers, and Parents',
        },
      },
    ],
    metrics: [
      { value: 'IEEE 25', label: { vi: 'Công bố QT', en: 'Published' } },
      { value: 'Giải Nhất', label: { vi: 'NCKH Khoa', en: 'Faculty 1st' } },
      { value: 'UDL · 4 Modes', label: { vi: 'Trợ năng SLD', en: 'SLD Access' } },
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'HTML5 / CSS3', 'FPT.AI TTS', 'UDL'],
    features: [
      {
        title: {
          vi: 'Thiết kế Phổ dụng UDL & 4 Hình thức Trả lời Đa phương thức',
          en: 'Universal Design for Learning (UDL) & 4 Multi-Modal Responses',
        },
        description: {
          vi: 'Hỗ trợ học sinh thể hiện câu trả lời linh hoạt qua kéo thả thẻ số, chọn đáp án trắc nghiệm, thu âm giọng nói hoặc điền trực tiếp, bám sát 3 bộ sách Kết nối tri thức, Cánh diều và Chân trời sáng tạo.',
          en: 'Enables students to answer via draggable number cards, multiple choice, speech recording, or numeric input across all 3 Vietnamese Grade 1 math textbook curricula.',
        },
      },
      {
        title: {
          vi: 'Hệ thống Trợ giúp Trực quan Đa cấp độ (LEGO, Que tính, Tia số, Bảng số)',
          en: 'Multi-Tier Visual Scaffolding (LEGO, Counting Sticks, Number Line & Table)',
        },
        description: {
          vi: 'Cung cấp chuỗi gợi ý tăng dần từ đọc hiểu đề, tô sáng hàng đơn vị/chục khi đặt tính đến mô phỏng trực quan bằng khối LEGO 3D, que tính, tia số và bảng số tương tác.',
          en: 'Step-by-step scaffolding from audio problem reading and place-value highlighting to interactive 3D LEGO bricks, counting sticks, animated number lines, and number tables.',
        },
      },
      {
        title: {
          vi: 'Cá nhân hóa Giọng đọc AI 3 Miền & Tốc độ Hỗ trợ',
          en: 'Personalized AI Speech Narration & Pacing Controls',
        },
        description: {
          vi: 'Tích hợp FPT.AI Text-to-Speech với 9 giọng đọc tiếng Việt (Bắc – Trung – Nam) cùng bộ thanh trượt điều chỉnh tốc độ đọc, tốc độ bảng tính và tia số phù hợp nhịp tiếp thu từng học sinh.',
          en: 'Integrated FPT.AI Vietnamese TTS with 9 regional voices plus configurable sliders for speech rate, calculation-table animation speed, and number-line pacing.',
        },
      },
      {
        title: {
          vi: 'Quản trị Dạy học, Gamification & Công bố Quốc tế IEEE ICIET 2025',
          en: 'Classroom Management, Gamification & IEEE ICIET 2025 Publication',
        },
        description: {
          vi: 'Phân quyền Giáo viên / Học sinh / Phụ huynh, giao bài tập, lưu vết lịch sử làm bài và tặng phần thưởng động viên; đạt Giải Nhất NCKH cấp Khoa, Giải Khuyến khích cấp Trường và xuất bản trên IEEE Xplore.',
          en: 'Role-based portal for teachers, parents, and students with assignment tracking, attempt history logging, motivational rewards, 1st Prize Faculty Research, and IEEE Xplore publication.',
        },
      },
    ],
    liveUrl: 'https://doi.org/10.1109/ICIET66371.2025.11046250',
    liveLabel: { vi: 'Xem Bài báo IEEE', en: 'View IEEE Paper' },
    // githubUrl: 'https://github.com/ttl2075-stu/Toan1',
  },
  {
    id: 'gio-cha-dung-ly',
    domain: 'gio-cha-dung-ly.vercel.app',
    title: {
      vi: 'Giò Chả Dũng Lý — Website Thương mại Điện tử & Quản trị Bán hàng',
      en: 'Gio Cha Dung Ly — Fullstack E-Commerce & Admin CMS Platform',
    },
    categoryKey: 'ecommerce',
    category: { vi: 'Thương mại Điện tử', en: 'E-Commerce' },
    role: {
      vi: 'FULLSTACK DEVELOPER (NEXT.JS 15 & VERCEL BLOB)',
      en: 'FULLSTACK DEVELOPER (NEXT.JS 15 & VERCEL BLOB)',
    },
    summary: {
      vi: 'Nền tảng đặt hàng thực phẩm gia truyền bán theo cân (0.5kg – 2kg+) xây dựng bằng Next.js 15 App Router, tích hợp giỏ hàng trượt, tra cứu đơn theo mã, gửi email xác nhận tự động qua Nodemailer và cổng quản trị CMS lưu trữ bảo mật trên Vercel Blob.',
      en: 'A production weight-based food e-commerce platform built with Next.js 15 App Router, featuring a slide-over cart & checkout drawer, order lookup by code, asynchronous Nodemailer order notifications, and a secure Vercel Blob-backed Admin CMS.',
    },
    overview: {
      vi: 'Website bán hàng thực tế cho cơ sở Giò Chả Dũng Lý, thiết kế tối ưu cho khách đặt mua theo khối lượng (0.5 kg, 1 kg, 1.5 kg, 2 kg) với giao diện tinh gọn, tốc độ tải nhanh và quy trình đặt hàng chỉ vài thao tác. Phía sau là hệ thống Fullstack API routes, xác thực quản trị /admin, tải ảnh sản phẩm trực tiếp lên Vercel Blob và tự động gửi email xác nhận đơn bất đồng bộ bằng Vercel Functions waitUntil.',
      en: 'A live storefront and operations dashboard built for Gio Cha Dung Ly, tailored for weight-based ordering (0.5 kg – 2 kg+) with frictionless checkout. Powered by Next.js 15 Route Handlers, protected /admin session auth, direct Vercel Blob image & catalog storage, and non-blocking SMTP email confirmations via Vercel Functions waitUntil.',
    },
    image: '/images/giocha-hero.png',
    gallery: [
      {
        src: '/images/giocha-hero.png',
        caption: {
          vi: 'Trang chủ Giò Chả Dũng Lý — Định vị thương hiệu tươi sạch, đặt hàng nhanh & hotline trực tiếp',
          en: 'Gio Cha Dung Ly Homepage — Clean editorial branding, quick ordering & hotline access',
        },
      },
      {
        src: '/images/giocha-catalog.png',
        caption: {
          vi: 'Thực đơn bán theo cân — Lọc nhóm món, thông tin thành phần/bảo quản & chọn nhanh 0.5kg – 2kg',
          en: 'Weight-based Product Catalog — Category filters, storage info & 0.5 kg–2 kg weight selectors',
        },
      },
      {
        src: '/images/giocha-cart.png',
        caption: {
          vi: 'Giỏ hàng & Thanh toán trượt bên — Tăng giảm theo bước 0.5kg, tính tổng khối lượng & tạm tính tức thì',
          en: 'Slide-over Cart & Checkout Drawer — 0.5 kg steppers, live weight & subtotal calculation',
        },
      },
      {
        src: '/images/giocha-admin.png',
        caption: {
          vi: 'Cổng quản trị /admin — Thống kê đơn hàng, chỉnh giá bán, upload ảnh trực tiếp lên Vercel Blob & cấu hình Email SMTP',
          en: 'Protected /admin CMS Dashboard — Live order KPIs, inline pricing, Vercel Blob image uploads & SMTP settings',
        },
      },
    ],
    metrics: [
      { value: 'Next.js 15', label: { vi: 'App Router', en: 'App Router' } },
      { value: 'Vercel Blob', label: { vi: 'Lưu trữ Cloud', en: 'Cloud Storage' } },
      { value: 'Live Prod', label: { vi: 'Đang vận hành', en: 'In Production' } },
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel Blob', 'Nodemailer', 'REST API'],
    features: [
      {
        title: {
          vi: 'Đặt hàng Bán theo Cân & Giỏ hàng Trượt bên Tức thì',
          en: 'Weight-Based Ordering & Slide-Over Cart Checkout',
        },
        description: {
          vi: 'Hỗ trợ lọc danh mục sản phẩm (Các loại Giò / Chả & Mọc), chọn nhanh khối lượng 0.5kg–2kg, tùy chỉnh bước ±0.5kg trong giỏ hàng trượt và đặt đơn COD hoặc chuyển khoản kèm ghi chú giao tỉnh hút chân không.',
          en: 'Supports category filtering, 0.5 kg–2 kg weight selectors, ±0.5 kg cart adjustments, and streamlined COD/transfer checkout with local and provincial vacuum-packed delivery options.',
        },
      },
      {
        title: {
          vi: 'Cổng Quản trị /admin & Lưu trữ Bảo mật trên Vercel Blob',
          en: 'Protected /admin Dashboard & Vercel Blob Storage',
        },
        description: {
          vi: 'Xây dựng hệ thống CRUD sản phẩm, cập nhật giá bán/tình trạng còn hàng, upload ảnh sản phẩm trực tiếp lên Vercel Blob và quản lý vòng đời đơn hàng có xác thực phiên quản trị riêng biệt.',
          en: 'Full product/pricing CRUD, stock toggles, direct image uploads to Vercel Blob, and order workflow management secured behind admin session authentication.',
        },
      },
      {
        title: {
          vi: 'Tự động Gửi Email Xác nhận Bất đồng bộ & Tra cứu Đơn hàng',
          en: 'Async SMTP Email Notifications & Order Tracking',
        },
        description: {
          vi: 'Tích hợp Nodemailer chạy nền qua @vercel/functions (waitUntil) giúp gửi thông báo đơn mới không làm chậm trải nghiệm đặt hàng, kèm endpoint kiểm tra trạng thái email và mục tra cứu đơn theo mã + SĐT.',
          en: 'Dispatches Nodemailer order confirmations in the background via @vercel/functions waitUntil for instant checkout responsiveness, paired with email status polling and public order lookup.',
        },
      },
    ],
    liveUrl: 'https://gio-cha-dung-ly.vercel.app',
    liveLabel: { vi: 'Truy cập Website', en: 'Visit Live Site' },
    githubUrl: 'https://github.com/chuminh2005/gio-cha-dung-ly',
  },
];

export const experienceSectionMeta = {
  badge: { vi: '03 // KINH NGHIỆM LÀM VIỆC', en: '03 // PROFESSIONAL EXPERIENCE' },
  headingPrimary: { vi: 'Quá Trình ', en: 'Career ' },
  headingOutline: { vi: 'Công Tác', en: 'Progression' },
  deliverablesLabel: {
    vi: 'ĐÓNG GÓP CHÍNH & GIÁ TRỊ THỰC TẾ',
    en: 'KEY DELIVERABLES & IMPACT',
  },
};

export const experienceList: ExperienceItem[] = [
  {
    id: 'hnue-ta',
    companyCode: 'HNUE · FACULTY OF IT',
    companyName: {
      vi: 'Khoa CNTT — ĐH Sư phạm Hà Nội',
      en: 'Faculty of IT — HNUE',
    },
    role: { vi: 'Trợ giảng', en: 'Teaching Assistant' },
    period: { vi: '09/2024 — 12/2025', en: 'Sep 2024 — Dec 2025' },
    location: { vi: 'Hà Nội', en: 'Hanoi, Vietnam' },
    summary: {
      vi: 'Đồng hành cùng giảng viên Khoa Công nghệ thông tin trong giảng dạy thực hành, hướng dẫn sinh viên và củng cố kiến thức nền tảng phát triển web.',
      en: 'Assisted faculty lecturers in delivering lab sessions, mentoring undergraduate students, and guiding hands-on web development coursework.',
    },
    deliverables: [
      {
        vi: 'Hỗ trợ giảng viên trong học phần Nền tảng Web (HTML, CSS, JavaScript), hướng dẫn sinh viên xây dựng giao diện chuẩn và tư duy lập trình frontend.',
        en: 'Supported Web Fundamentals courses (HTML, CSS, JavaScript), guiding students through semantic markup, layouts, and interactive DOM scripting.',
      },
      {
        vi: 'Trực tiếp hướng dẫn thực hành, debug và hỗ trợ đồ án học phần Công nghệ Web (PHP) kết nối cơ sở dữ liệu.',
        en: 'Mentored lab exercises, debugging sessions, and term projects for Web Technology (PHP) with database integration.',
      },
      {
        vi: 'Hỗ trợ học phần Tin học đại cương, giải đáp thắc mắc kỹ thuật và nâng cao kỹ năng truyền đạt, review mã nguồn.',
        en: 'Assisted Introduction to Informatics classes, resolving technical questions while honing code review and communication skills.',
      },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Web Fundamentals', 'Mentoring'],
  },
  {
    id: 'vnpt-intern',
    companyCode: 'VNPT-IT',
    companyName: {
      vi: 'Công ty Công nghệ Thông tin VNPT',
      en: 'VNPT Information Technology Company',
    },
    companyUrl: 'https://vnptit.vn',
    role: { vi: 'Thực tập sinh', en: 'Software Engineering Intern' },
    period: { vi: '06/2024 — 09/2024', en: 'Jun 2024 — Sep 2024' },
    location: { vi: 'Hà Nội', en: 'Hanoi, Vietnam' },
    summary: {
      vi: 'Tham gia chương trình thực tập tại doanh nghiệp công nghệ hàng đầu Việt Nam, tập trung nghiên cứu và thực hành phát triển ứng dụng web với Angular.',
      en: 'Completed a technical internship at one of Vietnam’s leading IT enterprises, focusing on studying and building structured frontend applications with Angular.',
    },
    deliverables: [
      {
        vi: 'Tìm hiểu chuyên sâu và thực hành xây dựng giao diện ứng dụng SPA với Angular & TypeScript.',
        en: 'Studied and practiced building single-page web applications using Angular and TypeScript.',
      },
      {
        vi: 'Làm quen kiến trúc Component, Service, Routing và tổ chức dự án frontend theo quy chuẩn doanh nghiệp.',
        en: 'Mastered Angular component architecture, services, routing, and enterprise frontend project conventions.',
      },
      {
        vi: 'Tiếp cận quy trình làm việc nhóm, quản lý mã nguồn và phong cách phát triển phần mềm chuyên nghiệp.',
        en: 'Gained hands-on exposure to professional software team workflows, version control, and code quality standards.',
      },
    ],
    tags: ['Angular', 'TypeScript', 'HTML/CSS', 'Frontend Architecture', 'Git'],
  },
];

export const expertiseSectionMeta = {
  badge: { vi: '04 // CHUYÊN MÔN', en: '04 // DOMAIN EXPERTISE' },
  headingPrimary: { vi: 'Năng Lực ', en: 'Core ' },
  headingOutline: { vi: 'Kiến Trúc Cốt Lõi', en: 'Architectural Capabilities' },
  subtitle: {
    vi: 'Tập trung phát triển năng lực kỹ sư phần mềm toàn diện — từ giao diện trực quan, backend ổn định, cơ sở dữ liệu đến ứng dụng AI và cloud.',
    en: 'Developing well-rounded software engineering depth across responsive interfaces, resilient backends, relational databases, AI workflows, and cloud operations.',
  },
};

export const expertiseList: ExpertiseItem[] = [
  {
    id: 'fullstack',
    icon: 'layers',
    title: { vi: 'Phát triển Fullstack', en: 'Fullstack Development' },
    tagline: {
      vi: 'Từ giao diện người dùng đến logic nghiệp vụ hoàn chỉnh',
      en: 'End-to-end delivery from responsive UI to server logic',
    },
    description: {
      vi: 'Xây dựng ứng dụng web hiện đại đáp ứng yêu cầu thực tế cho thương mại điện tử và giáo dục số, tối ưu trải nghiệm người dùng trên đa thiết bị.',
      en: 'Building modern web applications tailored for real-world e-commerce and EdTech products with seamless cross-device experiences.',
    },
    capabilities: [
      { vi: 'Nền tảng Web vững chắc: HTML5, CSS3, JavaScript & TypeScript', en: 'Solid Web core: HTML5, CSS3, JavaScript & TypeScript' },
      { vi: 'Xây dựng ứng dụng SPA & Component với Angular và React', en: 'Component-driven SPA development with Angular & React' },
      { vi: 'Phát triển ứng dụng Web động Fullstack với PHP & SQL', en: 'Dynamic Fullstack web development with PHP & SQL' },
      { vi: 'Thiết kế luồng thương mại điện tử, giỏ hàng & quản trị', en: 'E-commerce flows, shopping carts & admin dashboards' },
      { vi: 'Tối ưu giao diện Responsive & khả năng tiếp cận (Accessibility)', en: 'Responsive UI & accessible design (including SLD learners)' },
    ],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { vi: 'Backend & Cơ sở Dữ liệu', en: 'Backend & Databases' },
    tagline: {
      vi: 'Hệ thống vận hành ổn định, chuẩn hóa và dễ mở rộng',
      en: 'Stable, well-structured, and scalable server systems',
    },
    description: {
      vi: 'Định hướng phát triển chuyên sâu về kiến trúc backend, thiết kế cơ sở dữ liệu quan hệ, API chuẩn hóa và tối ưu hiệu năng truy vấn.',
      en: 'Focused on backend system architecture, relational database modeling, clean RESTful APIs, and sustained runtime performance.',
    },
    capabilities: [
      { vi: 'Thiết kế lược đồ cơ sở dữ liệu quan hệ & truy vấn SQL', en: 'Relational database schema design & SQL querying' },
      { vi: 'Xây dựng RESTful API chuẩn hóa, dễ bảo trì và mở rộng', en: 'Maintainable and extensible RESTful API engineering' },
      { vi: 'Phân tích yêu cầu hệ thống & tổ chức kiến trúc phân tầng', en: 'Requirements analysis & clean layered system architecture' },
      { vi: 'Triển khai ứng dụng lên Cloud và tối ưu hiệu năng vận hành', en: 'Cloud deployment workflows & performance optimization' },
      { vi: 'Đảm bảo tính toàn vẹn dữ liệu và độ ổn định của dịch vụ', en: 'Data integrity and service stability in production' },
    ],
  },
  {
    id: 'ai-research',
    icon: 'network',
    title: {
      vi: 'Ứng dụng AI & Nghiên cứu Số',
      en: 'AI Products & Applied Research',
    },
    tagline: {
      vi: 'Kết nối nghiên cứu học thuật với sản phẩm công nghệ thực tiễn',
      en: 'Bridging academic research with practical web software',
    },
    description: {
      vi: 'Kinh nghiệm tích hợp công nghệ AI vào sản phẩm web cùng năng lực nghiên cứu khoa học bài bản đã được kiểm chứng qua công bố quốc tế IEEE.',
      en: 'Hands-on experience integrating AI capabilities into web applications alongside rigorous academic research validated by IEEE publication.',
    },
    capabilities: [
      { vi: 'Tích hợp API & giải pháp AI vào sản phẩm web phục vụ người dùng', en: 'Integrating AI APIs & workflows into user-facing products' },
      { vi: 'Thiết kế công cụ số giáo dục (EdTech) có tính thực nghiệm cao', en: 'Designing empirically validated educational software (EdTech)' },
      { vi: 'Phương pháp nghiên cứu khoa học & viết bài báo chuẩn quốc tế', en: 'Scientific research methodology & international paper authoring' },
      { vi: 'Đọc hiểu tài liệu kỹ thuật & nghiên cứu tiếng Anh (TOEIC 2025)', en: 'Technical & academic English proficiency (TOEIC 2025)' },
    ],
  },
];

export const techStackSectionMeta = {
  badge: { vi: '05 // KỸ NĂNG', en: '05 // TECHNOLOGY LANDSCAPE' },
  headingPrimary: { vi: 'Kỹ Năng & ', en: 'Tools & ' },
  headingOutline: { vi: 'Công Nghệ', en: 'Frameworks' },
  subtitle: {
    vi: 'Các ngôn ngữ, framework, cơ sở dữ liệu và công cụ tôi sử dụng để xây dựng hệ thống web ổn định và mở rộng.',
    en: 'Languages, frameworks, databases, and tooling I use to engineer reliable, scalable web software.',
  },
  levelLabels: {
    proficient: { vi: 'Thành thạo', en: 'Proficient' },
    familiar: { vi: 'Làm quen', en: 'Familiar' },
  },
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: { vi: 'Ngôn ngữ', en: 'Languages' },
    description: {
      vi: 'Ngôn ngữ cốt lõi dùng cho phát triển web, backend và truy vấn dữ liệu.',
      en: 'Core languages used for web interfaces, backend logic, and data querying.',
    },
    skills: [
      { name: 'HTML5 / CSS3', level: 'proficient' },
      { name: 'JavaScript', level: 'proficient' },
      { name: 'PHP', level: 'proficient' },
      { name: 'SQL', level: 'proficient' },
      { name: 'TypeScript', level: 'familiar' },
      { name: 'Python', level: 'proficient' },
      { name: 'C / C++', level: 'proficient' },

    ],
  },
  {
    id: 'frontend',
    title: { vi: 'Frontend', en: 'Frontend' },
    description: {
      vi: 'Framework giao diện, kiến trúc component và thiết kế responsive.',
      en: 'Client-side frameworks, component architecture, and responsive design systems.',
    },
    skills: [
      { name: 'Angular', level: 'proficient' },
      { name: 'Responsive Web UI', level: 'proficient' },
      { name: 'React', level: 'familiar' },
      // { name: 'Tailwind CSS', level: 'familiar' },
      { name: 'Accessible EdTech UI', level: 'proficient' },
      { name: 'Javascript', level: 'proficient' },
    ],
  },
  {
    id: 'backend-db',
    title: { vi: 'Backend & Databases', en: 'Backend & Databases' },
    description: {
      vi: 'Xây dựng logic máy chủ, thiết kế CSDL quan hệ và kiến trúc hệ thống.',
      en: 'Server-side architecture, relational databases, and API engineering.',
    },
    skills: [
      { name: 'Relational Databases & SQL', level: 'proficient' },
      { name: 'PHP Web Backend', level: 'proficient' },
      { name: 'RESTful API Design', level: 'proficient' },
      { name: 'Node.js / Express', level: 'proficient' },
      { name: 'System Architecture', level: 'familiar' },
    ],
  },
  {
    id: 'ai-cloud-tools',
    title: { vi: 'AI, Cloud & Công cụ', en: 'AI, Cloud & Tooling' },
    description: {
      vi: 'Tích hợp sản phẩm AI, quản lý mã nguồn, triển khai và nghiên cứu.',
      en: 'AI product workflows, version control, cloud deployment, and research tools.',
    },
    skills: [
      { name: 'AI Product Integration', level: 'proficient' },
      { name: 'Git & GitHub', level: 'proficient' },
      { name: 'Cloud & Deployment', level: 'proficient' },
      { name: 'Performance Optimization', level: 'familiar' },
      { name: 'TOEIC / Technical English', level: 'proficient' },
    ],
  },
];

export const achievementsSectionMeta = {
  badge: { vi: '06 // THÀNH TỰU', en: '06 // RECOGNITION' },
  headingPrimary: { vi: 'Giải Thưởng & ', en: 'Awards & ' },
  headingOutline: { vi: 'Vinh Danh', en: 'Honors' },
  orgPrefix: { vi: 'Tổ chức:', en: 'Organization:' },
};

export const achievementsList: AchievementItem[] = [
  {
    id: 'ieee-iciet-2025',
    badge: { vi: 'Công bố Quốc tế', en: 'IEEE Publication' },
    year: '2025',
    title: {
      vi: 'Bài báo Khoa học đăng trên IEEE (ICIET 2025)',
      en: 'Published Research Paper in IEEE (ICIET 2025)',
    },
    organization: {
      vi: 'IEEE — 13th International Conference on Information and Education Technology',
      en: 'IEEE — 13th International Conference on Information and Education Technology',
    },
    description: {
      vi: 'Công trình nghiên cứu ứng dụng công nghệ thông tin trong giáo dục được thẩm định và xuất bản chính thức trên thư viện số quốc tế IEEE Xplore.',
      en: 'Peer-reviewed research paper on applied educational technology officially published and indexed on IEEE Xplore.',
    },
    link: {
      label: 'DOI: 10.1109/ICIET66371.2025.11046250',
      url: 'https://doi.org/10.1109/ICIET66371.2025.11046250',
    },
  },
  {
    id: 'hnue-research-2025',
    badge: { vi: 'Giải thưởng NCKH', en: 'Research Award' },
    year: '2025',
    title: {
      vi: 'Giải Nhất NCKH cấp Khoa & Giải Khuyến khích cấp Trường',
      en: '1st Prize Faculty & Consolation Prize University Research',
    },
    organization: {
      vi: 'Trường Đại học Sư phạm Hà Nội (HNUE)',
      en: 'Hanoi National University of Education (HNUE)',
    },
    description: {
      vi: 'Đề tài: "Phát triển công cụ số hỗ trợ dạy học môn Toán lớp 1 cho học sinh khuyết tật học tập" — ghi nhận tính ứng dụng thực tiễn và giá trị nhân văn cao.',
      en: 'Topic: "Developing a Digital Tool to Support Grade 1 Mathematics Teaching for Students with Learning Disabilities" — recognized for practical engineering and social impact.',
    },
  },
  {
    id: 'toeic-2025',
    badge: { vi: 'Chứng chỉ', en: 'Certification' },
    year: '2025',
    title: {
      vi: 'Chứng chỉ Tiếng Anh TOEIC',
      en: 'TOEIC English Certification',
    },
    organization: {
      vi: 'ETS / IIG Việt Nam',
      en: 'ETS / IIG Vietnam',
    },
    description: {
      vi: 'Chứng nhận năng lực tiếng Anh phục vụ đọc hiểu tài liệu kỹ thuật chuyên ngành, nghiên cứu học thuật quốc tế và giao tiếp trong môi trường công nghệ.',
      en: 'Certified English proficiency supporting technical documentation comprehension, international academic research, and professional engineering collaboration.',
    },
  },
];

export const educationSectionMeta = {
  badge: { vi: '07 // HỌC VẤN', en: '07 // ACADEMIC BACKGROUND' },
  headingPrimary: { vi: 'Quá Trình ', en: 'Academic ' },
  headingOutline: { vi: 'Học Tập', en: 'Education' },
};

export const educationList: EducationItem[] = [
  {
    id: 'hnue',
    period: { vi: '2023 — Nay', en: '2023 — Present' },
    program: {
      vi: 'Cử nhân ngành Công nghệ thông tin',
      en: 'B.Sc. in Information Technology',
    },
    school: {
      vi: 'Trường Đại học Sư phạm Hà Nội (HNUE)',
      en: 'Hanoi National University of Education (HNUE)',
    },
    highlight: {
      vi: 'Trợ giảng Khoa CNTT · Giải Nhất NCKH 2025',
      en: 'Faculty TA · 1st Prize Research 2025',
    },
  },
];

export const leadershipSectionMeta = {
  badge: { vi: '08 // HOẠT ĐỘNG', en: '08 // COMMUNITY & INITIATIVES' },
  headingPrimary: { vi: 'Hoạt Động & ', en: 'Community & ' },
  headingOutline: { vi: 'Nghiên Cứu', en: 'Initiatives' },
};

export const leadershipList: LeadershipItem[] = [
  {
    id: 'science-club',
    period: { vi: '2024 — 01/2026', en: '2024 — Jan 2026' },
    role: { vi: 'Thành viên', en: 'Active Member' },
    organization: {
      vi: 'CLB NGHIÊN CỨU KHOA HỌC',
      en: 'SCIENTIFIC RESEARCH CLUB (HNUE)',
    },
    description: {
      vi: 'Tham gia trực tiếp các dự án nghiên cứu ứng dụng công nghệ, đăng tải kết quả trên các tạp chí/hội nghị khoa học quốc tế, cấp trường và cấp khoa.',
      en: 'Directly contributed to applied technology research projects published in international scientific venues as well as university and faculty-level competitions.',
    },
    highlights: [
      {
        vi: 'Trực tiếp thiết kế, lập trình và thực nghiệm các hệ thống phần mềm phục vụ đề tài nghiên cứu.',
        en: 'Architected, coded, and empirically tested software systems powering research initiatives.',
      },
      {
        vi: 'Tham gia biên soạn công bố khoa học đạt Giải Nhất cấp Khoa, Giải Khuyến khích cấp Trường và xuất bản trên IEEE (2025).',
        en: 'Co-authored award-winning research earning 1st Prize at Faculty level and IEEE ICIET 2025 publication.',
      },
    ],
  },
  {
    id: 'academic-mentoring',
    period: { vi: '09/2024 — 12/2025', en: 'Sep 2024 — Dec 2025' },
    role: { vi: 'Trợ giảng & Hỗ trợ Học thuật', en: 'Teaching Assistant & Peer Mentor' },
    organization: {
      vi: 'KHOA CNTT — ĐH SƯ PHẠM HÀ NỘI',
      en: 'FACULTY OF IT — HNUE',
    },
    description: {
      vi: 'Hỗ trợ sinh viên khóa dưới nắm vững nền tảng lập trình Web và tư duy giải quyết vấn đề trong các học phần thực hành tại phòng máy.',
      en: 'Mentored junior undergraduates in mastering core web development concepts and debugging strategies during lab sessions.',
    },
    highlights: [
      {
        vi: 'Hướng dẫn thực hành Nền tảng Web (HTML, CSS, JS), Công nghệ Web (PHP) và Tin học đại cương.',
        en: 'Guided hands-on labs for Web Fundamentals (HTML, CSS, JS), Web Tech (PHP), and Informatics.',
      },
      {
        vi: 'Ngoài công việc lập trình, giữ cân bằng cuộc sống qua sở thích nghe nhạc và rèn luyện thể thao.',
        en: 'Maintains creative energy and team discipline outside coding through music and sports.',
      },
    ],
  },
];

export const contactSectionMeta = {
  badge: { vi: '09 // LIÊN HỆ', en: '09 // INITIATE COMMS' },
  headingPrimary: { vi: 'Liên Hệ ', en: 'Contact ' },
  headingOutline: { vi: 'Với Tôi', en: 'Me' },
  subtitle: {
    vi: 'Sẵn sàng trao đổi về cơ hội Thực tập / Fresher / Junior Fullstack & Backend, dự án công nghệ hoặc hợp tác nghiên cứu.',
    en: 'Open to discussing Fullstack & Backend opportunities, engineering collaborations, or applied research projects.',
  },
  infoTitle: { vi: 'Thông Tin Liên Hệ', en: 'Contact Information' },
  emailLabel: { vi: 'EMAIL', en: 'EMAIL' },
  phoneLabel: { vi: 'ĐIỆN THOẠI', en: 'PHONE' },
  locationLabel: { vi: 'ĐỊA ĐIỂM', en: 'LOCATION' },
  statusHeading: { vi: 'Trạng Thái Hiện Tại', en: 'Current Status' },
  statusText: {
    vi: 'SẴN SÀNG CHO CÁC CƠ HỘI NGHỀ NGHIỆP',
    en: 'AVAILABLE FOR CAREER OPPORTUNITIES',
  },
  otherLinksLabel: { vi: 'KẾT NỐI KHÁC', en: 'OTHER CHANNELS' },
  formTitle: { vi: 'Gửi Tin Nhắn', en: 'Send a Message' },
  nameLabel: { vi: 'TÊN CỦA BẠN', en: 'YOUR NAME' },
  namePlaceholder: { vi: 'Nguyễn Văn A', en: 'Alex Nguyen' },
  emailInputLabel: { vi: 'EMAIL CỦA BẠN', en: 'YOUR EMAIL' },
  emailPlaceholder: { vi: 'email@congty.com', en: 'you@company.com' },
  subjectLabel: { vi: 'CHỦ ĐỀ', en: 'SUBJECT' },
  subjectPlaceholder: {
    vi: 'Cơ hội hợp tác Fullstack / Backend',
    en: 'Fullstack / Backend Collaboration',
  },
  messageLabel: { vi: 'NỘI DUNG', en: 'MESSAGE' },
  messagePlaceholder: {
    vi: 'Chào Chu Đình Minh, tôi muốn trao đổi về...',
    en: 'Hi Chu Đình Minh, I would love to discuss...',
  },
  submitLabel: { vi: 'Gửi Tin Nhắn', en: 'Send Message' },
  sentToast: {
    vi: 'Đã mở ứng dụng email & lưu nội dung tin nhắn! Cảm ơn bạn đã liên hệ với Chu Đình Minh.',
    en: 'Email draft ready & message confirmed! Thank you for reaching out to Chu Đình Minh.',
  },
};

export const footerContent = {
  tagline: {
    vi: 'Sinh viên Công nghệ thông tin & [Lập trình viên Fullstack]',
    en: 'IT Student & [Fullstack Developer]',
  },
  backToTop: { vi: 'Back to Top', en: 'Back to Top' },
  copyright: '© 2026 Chu Đình Minh. All rights reserved.',
  builtWith: 'Engineered with TypeScript, React & Tailwind CSS.',
};
