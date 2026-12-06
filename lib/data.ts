// ✏️ كل محتوى الموقع هون. عدّلي أي نص من هذا الملف فقط.
export type Lang = "en" | "ar";

export const links = {
  github: "https://github.com/DemaBadah2003",
  linkedin: "https://www.linkedin.com/in/dema-badah/",
  whatsapp: "https://wa.me/970568725072",
  cv: "/cv.pdf", // ضعي الملف في public/cv.pdf
  photo: "/me.svg",
};

type L = {
  kind: string;
  title: string;
  short: string;
  idea?: string;
  problem: string;
  solution: string;
  features: string[];
  tools: string[];
  challenge?: string;
};

export const projects: {
  id: string;
  tag: { en: string; ar: string };
  demo: string;
  github: string;
  stack: string[];
  image?: string; // مثال: "/aidmap.png" (الصورة في public/)
  en: L;
  ar: L;
}[] = [
  {
    id: "aidmap",
    tag: { en: "graduation", ar: "مشروع التخرج" },
    demo: "https://lnkd.in/gQQQt3gK",
    github: "https://lnkd.in/gHznSKsW",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "MapLibre GL JS"],
    image: "/aidmap.png",
    en: {
      kind: "NEXT.JS / MAPLIBRE / OPENSTREETMAP",
      title: "AidMap",
      short: "Relief platform for wartime Gaza that helps people reach the nearest shelters, medical points, aid, water and schools on a map.",
      idea: "AidMap came from my belief that technology should serve people when they need it most: a simple platform that connects users to the nearest essential services.",
      problem: "During war and repeated displacement, people struggle to find the nearest essential services. Information is scattered and outdated, and students lose learning time because they cannot find available educational points.",
      solution: "One platform with a full Arabic (RTL) interface and an interactive map that shows service locations and routes to them. After signing in, users can find the nearest educational point to keep learning going.",
      features: [
        "Role-Based Access Control: separate admin dashboard and user interface",
        "Sign up, sign in and password recovery by email, with a remember-me option",
        "Public home page: register as a beneficiary, request aid and check request status without signing in",
        "Aid requests (food, medical, shelter) with full name, ID number, address and notes",
        "My Aid page to check request status by national ID",
        "Dashboard with statistics (beneficiaries, aid, shelters, hospitals) and quick actions",
        "Interactive map with search and routes (walking, driving, cycling) via OSRM",
        "Medical services: browse hospitals (government, private, UNRWA) with search and filters",
        "Education services: filter schools by governorate, area, type, stage, student type and cost",
        "Profile page: edit information and change password",
        "Full Arabic (RTL) interface",
      ],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma ORM", "PostgreSQL + pgAdmin", "MapLibre GL JS", "OpenStreetMap & Overpass API", "Sonner", "Vercel"],
    },
    ar: {
      kind: "NEXT.JS / MAPLIBRE / OPENSTREETMAP",
      title: "AidMap",
      short: "منصة إغاثة في أوقات الحرب بقطاع غزة، تساعد الناس على الوصول لأقرب مراكز الإيواء والنقاط الطبية والمساعدات والمياه والمدارس على الخريطة.",
      idea: "جاءت فكرة AidMap من إيماني بأن التكنولوجيا يجب أن تكون في خدمة الناس حين يحتاجون إليها أكثر من أي وقت: منصة سهلة تربط المستخدمين بأقرب الخدمات الأساسية.",
      problem: "في أوقات الحرب والنزوح المتكرر يصعب على المواطنين معرفة أماكن الخدمات الأساسية وأقربها إليهم. المعلومات مبعثرة وغير محدّثة، ويتعطل تعليم الطلاب بسبب صعوبة معرفة النقاط التعليمية المتاحة.",
      solution: "جمعتُ هذه الخدمات في منصة واحدة بواجهة عربية كاملة (RTL) وخريطة تفاعلية تعرض مواقعها وتحدد المسار إليها. وبعد تسجيل الدخول يستطيع المستخدم تحديد أقرب نقطة تعليمية إليه لدعم استمرار التعليم.",
      features: [
        "نظام صلاحيات (RBAC): فصل كامل بين لوحة تحكم الأدمن وواجهة المستخدم العادي",
        "تسجيل الدخول وإنشاء الحساب واستعادة كلمة المرور عبر البريد، مع خيار «تذكرني»",
        "صفحة رئيسية عامة: تسجيل مستفيد وطلب مساعدة وفحص حالة الطلب بدون تسجيل دخول",
        "طلب مساعدة إغاثية (غذاء، طبي، سكن) مع الاسم الرباعي ورقم الهوية والعنوان والملاحظات",
        "صفحة «مساعداتي» للاستعلام عن حالة الطلب برقم الهوية الوطنية",
        "لوحة تحكم بإحصائيات (المستفيدون، المساعدات، مراكز الإيواء، المستشفيات) وإجراءات سريعة",
        "خريطة تفاعلية مع البحث وطلب المسارات (مشي، سيارة، دراجة) عبر OSRM",
        "الخدمات الطبية: عرض المستشفيات (حكومية، خاصة، ووكالة) مع البحث والفلترة",
        "الخدمات التعليمية: فلترة المدارس حسب المحافظة والمنطقة والنوع والمرحلة والتكلفة",
        "صفحة الملف الشخصي: تعديل المعلومات وتغيير كلمة المرور",
        "واجهة عربية كاملة (RTL)",
      ],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma ORM", "PostgreSQL + pgAdmin", "MapLibre GL JS", "OpenStreetMap & Overpass API", "Sonner", "Vercel"],
    },
  },
  {
    id: "dema-store",
    tag: { en: "e-commerce", ar: "متجر إلكتروني" },
    demo: "https://lnkd.in/d9v7N6FT",
    github: "https://lnkd.in/dYwB4EPc",
    stack: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Zustand"],
    image: "/storeDema.png",
    en: {
      kind: "NEXT.JS / PRISMA / NEXTAUTH / ZUSTAND",
      title: "Dema Store",
      short: "A full-stack e-commerce platform built from scratch, with Arabic and English interfaces and a dedicated admin dashboard.",
      problem: "Finding products, buying them and tracking orders can feel messy when product info, categories and checkout steps are spread across pages. Store owners also need one central place to manage products and review orders.",
      solution: "A store that brings the whole shopping journey together: browse and search products, add to cart, check out, then track and manage orders from a dedicated admin dashboard.",
      features: [
        "Browse products by category and search",
        "Product detail pages and a shopping cart",
        "Sign up, sign in, email verification and password recovery",
        "Checkout, order history and order status tracking",
        "Role-Based Access Control: admin dashboard for products and orders, separate from the user interface",
        "Admin dashboard with charts for sales, inventory and categories",
        "Cart state management with Zustand as a central store",
        "Arabic and English support with a responsive design",
      ],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL + pgAdmin", "NextAuth", "Zustand"],
      challenge: "Connecting the frontend to the database, building clear and secure permission logic, and managing state in a clean, scalable way. It gave me hands-on experience building a complete product for both buyers and admins.",
    },
    ar: {
      kind: "NEXT.JS / PRISMA / NEXTAUTH / ZUSTAND",
      title: "Dema Store",
      short: "متجر إلكتروني متكامل (Full-Stack) بنيته من الصفر، بواجهات عربية وإنجليزية ولوحة أدمن مخصصة.",
      problem: "قد تكون تجربة العثور على المنتجات وشرائها ومتابعة الطلبات معقدة عندما تتوزع معلومات المنتجات والتصنيفات وخطوات الطلب بين صفحات مختلفة. كما يحتاج القائمون على المتجر إلى مكان مركزي لإدارة المنتجات ومراجعة الطلبات.",
      solution: "متجر يجمع رحلة التسوق في مكان واحد: من استعراض المنتجات والبحث، إلى السلة وإتمام الطلب، مع متابعة الطلبات وإدارتها من لوحة أدمن مخصصة.",
      features: [
        "تصفح المنتجات حسب التصنيف والبحث عنها",
        "صفحات تفاصيل المنتجات وسلة مشتريات",
        "إنشاء الحساب وتسجيل الدخول والتحقق من البريد واستعادة كلمة المرور",
        "إتمام الطلب ومتابعة الطلبات السابقة وحالاتها",
        "نظام صلاحيات (RBAC): فصل كامل بين لوحة الأدمن لإدارة المنتجات والطلبات وواجهة المستخدم",
        "لوحة أدمن بمخططات للمبيعات والمخزون والفئات",
        "إدارة حالة السلة باستخدام Zustand كمخزن مركزي",
        "دعم العربية والإنجليزية وتصميم متجاوب مع مختلف الشاشات",
      ],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL + pgAdmin", "NextAuth", "Zustand"],
      challenge: "ربط الواجهة الأمامية بقاعدة البيانات، وبناء منطق صلاحيات واضح وآمن، وإدارة الحالة بطريقة نظيفة وقابلة للتوسع. منحني المشروع تجربة عملية لتطوير منتج متكامل للمشتري والإدارة.",
    },
  },
];

export const toolkit = [
  { icon: "code", en: ["Frontend", "React, Next.js, TypeScript, Tailwind CSS"], ar: ["الواجهات الأمامية", "React، Next.js، TypeScript، Tailwind CSS"] },
  { icon: "server", en: ["Backend", "Laravel, NestJS"], ar: ["الخلفية", "Laravel، NestJS"] },
  { icon: "db", en: ["Databases", "PostgreSQL, Prisma ORM"], ar: ["قواعد البيانات", "PostgreSQL، Prisma ORM"] },
  { icon: "map", en: ["Maps", "MapLibre GL JS, PostGIS, OpenStreetMap"], ar: ["الخرائط", "MapLibre GL JS، PostGIS، OpenStreetMap"] },
  { icon: "shield", en: ["Auth, State & Forms", "NextAuth, Zustand, Zod, React Hook Form"], ar: ["المصادقة والحالة والنماذج", "NextAuth، Zustand، Zod، React Hook Form"] },
  { icon: "term", en: ["Admin & Permissions", "Filament Admin, Spatie Laravel-Permission"], ar: ["لوحات الإدارة والصلاحيات", "Filament Admin، Spatie Laravel-Permission"] },
];

export const t = {
  en: {
    dir: "ltr",
    switch: "العربية",
    cv: "Download CV",
    nav: ["Vision", "Profile", "Metrics", "Projects", "Toolkit", "Contact"],
    badge: "COMPUTER ENGINEER & FRONTEND DEVELOPER",
    h1a: "BUILDING",
    h1b: "DIGITAL IMPACT.",
    heroP: "Computer Engineering graduate building modern, responsive and multilingual web experiences with Next.js and React.",
    cta1: "Explore Projects",
    cta2: "Contact Me",
    profTag: "01 // PROFILE",
    profTitle: "Computer Engineer & Frontend Developer",
    name: "Dema Wael Nassar Badah",
    photoTag: "Dema Badah / ديما بدح",
    role: "COMPUTER ENGINEER · FRONTEND DEVELOPER",
    bio1: "Computer Engineering graduate from the Islamic University of Gaza. I specialize in designing and building modern websites with the latest frameworks like Next.js and React.",
    bio2: "My focus is responsive design that works on every device, clear interfaces, and multi-language support.",
    avail: "Available for opportunities",
    chips: ["Responsive Design", "Next.js", "Multi-language"],
    metTag: "02 // METRICS",
    metTitle: "Impact in Numbers",
    metrics: [
      ["1", "Graduation Project"],
      ["2", "Full-Stack Projects"],
      ["+15", "Technologies Used"],
      ["AR · EN", "Bilingual Interfaces"],
    ],
    projTag: "03 // PROJECTS",
    projTitle: "Selected Work",
    details: "Details",
    live: "Live Demo",
    toolTag: "04 // TOOLKIT",
    toolTitle: "Skills & Toolkit",
    toolSub: "The stack I rely on to build and ship products.",
    conTag: "05 // CONTACT",
    conTitle: "Let's Work Together",
    conSub: "Open for opportunities and collaborations. Reach me through any channel:",
    wa: ["WhatsApp", "Instant Chat"],
    gh: ["GitHub", "Repositories"],
    li: ["LinkedIn", "Professional"],
    foot: "© 2026 Dema Badah. Built with Next.js.",
    L: { idea: "The idea", problem: "The problem", solution: "The solution", features: "Key features", tools: "Tools & technologies", challenge: "The challenge", close: "Close" },
  },
  ar: {
    dir: "rtl",
    switch: "English",
    cv: "تحميل السيرة الذاتية",
    nav: ["الرؤية", "الملف", "الأرقام", "المشاريع", "المهارات", "تواصل"],
    badge: "مهندسة حاسوب · مطورة واجهات أمامية",
    h1a: "أبني",
    h1b: "أثراً رقمياً.",
    heroP: "خريجة هندسة حاسوب، أبني تجارب ويب حديثة ومتجاوبة ومتعددة اللغات باستخدام Next.js وReact.",
    cta1: "استكشفي المشاريع",
    cta2: "تواصل معي",
    profTag: "01 // الملف الشخصي",
    profTitle: "مهندسة حاسوب ومطورة واجهات أمامية",
    name: "ديما وائل نصار بدح",
    photoTag: "ديما بدح / Dema Badah",
    role: "مهندسة حاسوب · مطورة واجهات أمامية",
    bio1: "خريجة هندسة حاسوب من الجامعة الإسلامية بغزة. أتخصص في تصميم وتطوير مواقع الويب الحديثة باستخدام أحدث أطر العمل مثل Next.js وReact.",
    bio2: "أركز على بناء واجهات متجاوبة مع كل الأجهزة (Responsive Design)، وواضحة، وتدعم أكثر من لغة.",
    avail: "متاحة لفرص العمل",
    chips: ["تصميم متجاوب", "Next.js", "دعم لغات متعددة"],
    metTag: "02 // الأرقام",
    metTitle: "الأثر بالأرقام",
    metrics: [
      ["1", "مشروع تخرج"],
      ["2", "مشروعان متكاملان"],
      ["+15", "تقنية مستخدمة"],
      ["AR · EN", "واجهات بلغتين"],
    ],
    projTag: "03 // المشاريع",
    projTitle: "أعمال مختارة",
    details: "التفاصيل",
    live: "الديمو",
    toolTag: "04 // المهارات",
    toolTitle: "المهارات والأدوات",
    toolSub: "التقنيات اللي أعتمد عليها لبناء المنتجات وإطلاقها.",
    conTag: "05 // تواصل",
    conTitle: "خلينا نشتغل مع بعض",
    conSub: "متاحة لفرص العمل والتعاون. تواصلي معي بأي قناة:",
    wa: ["واتساب", "محادثة فورية"],
    gh: ["GitHub", "المشاريع"],
    li: ["LinkedIn", "احترافي"],
    foot: "© 2026 ديما بدح. مبني بـ Next.js.",
    L: { idea: "الفكرة", problem: "المشكلة", solution: "الحل", features: "أبرز المميزات", tools: "الأدوات والتقنيات", challenge: "التحدي", close: "إغلاق" },
  },
};