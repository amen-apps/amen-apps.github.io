// =========================================================================
// ملف الإعدادات الرئيسي - عدّل بياناتك هنا فقط وسيتم تحديث الموقع تلقائياً
// =========================================================================
const SITE_CONFIG = {
  // 1. البيانات الشخصية والأكاديمية
  fullName: "امين عبدالرحمن الخالدي",
  englishName: "Amen Al-khalidi",
  roleTitle: "مطور برمجيات وأنظمة | اختصاصي نظم معلومات إدارية",
  university: "جامعة الموصل — كلية الإدارة والاقتصاد (قسم نظم المعلومات الإدارية)",
  location: "الموصل، العراق",
  bio: "مطور برمجيات مهتم ببناء الأنظمة البرمجية، تحليل وتصميم قواعد البيانات، أتمتة المهام، وتطوير الحلول التقنية عالية الأداء بمختلف لغات البرمجة منخفضة وعالية المستوى.",
  
  // 2. حساب GitHub (ضعه هنا لجلب مستودعاتك وإحصائياتك الحية تلقائياً)
  githubUsername: "amen-apps", // <-- استبدل هذا باسم حسابك على GitHub (مثال: torvalds)
  maxReposToShow: 6,

  // 3. اختصارات سريعة للزوار (Quick Shortcuts)
  shortcuts: [
    {
      title: "مستودعات GitHub",
      subtitle: "تصفح الأكواد والمشاريع المفتوحة",
      url: "https://github.com/amen-apps",
      icon: "github",
      badge: "Code"
    },
    {
      title: "تواصل عبر Telegram",
      subtitle: "مراسلة مباشرة وسريعة",
      url: "https://t.me/ssssvs",
      icon: "telegram",
      badge: "Direct"
    },
    {
      title: "صفحة الروابط والأدوات",
      subtitle: "Mirrors & Quick Tools",
      url: "mirror.html",
      icon: "server",
      badge: "Tools"
    },
    {
      title: "البريد الإلكتروني",
      subtitle: "للتعاون والاستشارات البرمجية",
      url: "mailto:amen.devops@gmail.com",
      icon: "mail",
      badge: "Email"
    }
  ],

  // 4. المهارات التقنية ولغات البرمجة
  skills: [
    {
      category: "لغات البرمجة الأساسية",
      items: [
        { name: "Python", level: 92, tag: "Automation & Backend" },
        { name: "C / C++", level: 85, tag: "Systems & Performance" },
        { name: "Lua", level: 82, tag: "Scripting & Embedded" },
        { name: "PHP", level: 84, tag: "Web Backend" },
        { name: "Visual Basic (VB6 / .NET)", level: 88, tag: "Desktop & Enterprise" }
      ]
    },
    {
      category: "قواعد البيانات ونظم المعلومات",
      items: [
        { name: "SQL (MySQL / SQL Server / SQLite)", level: 90, tag: "Queries & Optimization" },
        { name: "Microsoft Access & Relational DB", level: 92, tag: "Database Design" },
        { name: "تحليل وتصميم النظم (MIS / OLTP / OLAP)", level: 90, tag: "جامعة الموصل" },
        { name: "تكامل البيانات وعمليات ETL", level: 85, tag: "Business Intelligence" }
      ]
    }
  ],

  // 5. الإنجازات والتقدم (Timeline & Milestones)
  achievements: [
    {
      year: "2026",
      title: "التخرج في نظم المعلومات الإدارية — جامعة الموصل",
      description: "إتمام الدراسات الجامعية في كلية الإدارة والاقتصاد وتطبيق مشاريع تحليل النظم وقواعد البيانات وأمن المعلومات.",
      status: "مكتمل"
    },
    {
      year: "2026",
      title: "تطوير أنظمة الأتمتة والخدمات السحابية",
      description: "بناء بوتات وأدوات أتمتة بلغة Python وإدارة خوادم Linux وخدمات الشبكات.",
      status: "نشط"
    },
    {
      year: "2025",
      title: "تطوير تطبيقات سطح المكتب وقواعد البيانات",
      description: "تصميم أنظمة إدارية متكاملة باستخدام Visual Basic و SQL Server و Microsoft Access.",
      status: "مكتمل"
    },
    {
      year: "2024",
      title: "البرمجة منخفضة المستوى وهياكل البيانات",
      description: "تطوير خوارزميات وتطبيقات عالية الكفاءة بلغات C و C++ و Lua.",
      status: "مكتمل"
    }
  ],

  // 6. مشاريع احتياطية تظهر فقط إذا لم يتم ربط اسم مستخدم GitHub حقيقي بعد
  fallbackRepos: [
    {
      name: "MIS-Database-Manager",
      description: "نظام متكامل لإدارة قواعد البيانات وتحليل التقارير الإدارية باستخدام SQL و Python.",
      language: "Python",
      stargazers_count: 14,
      forks_count: 4,
      html_url: "https://github.com"
    },
    {
      name: "Cpp-Core-Algorithms",
      description: "مجموعة خوارزميات وهياكل بيانات عالية الأداء مكتوبة بلغة C و C++.",
      language: "C++",
      stargazers_count: 11,
      forks_count: 3,
      html_url: "https://github.com"
    },
    {
      name: "Lua-Automation-Scripts",
      description: "سكربتات خفيفة وسريعة للأتمتة والربط البرمجي بلغة Lua.",
      language: "Lua",
      stargazers_count: 9,
      forks_count: 2,
      html_url: "https://github.com"
    },
    {
      name: "Enterprise-VB-SQL-System",
      description: "نظام مبيعات ومخازن متكامل مبني بـ Visual Basic مع قاعدة بيانات SQL.",
      language: "Visual Basic",
      stargazers_count: 16,
      forks_count: 5,
      html_url: "https://github.com"
    }
  ]
};
