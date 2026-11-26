export type Lang = 'zh' | 'en';

export const site = {
  username: 'Pillow-Thermal',
  repo: 'pillow-portfolio',
  email: 'pillowthermal@gmail.com',
  url: 'https://pillow-portfolio.pages.dev',
  githubUrl: 'https://github.com/Pillow-Thermal',
  repoUrl: 'https://github.com/Pillow-Thermal/pillow-portfolio',
};

export interface Course {
  name: string;
  score: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Fact {
  label: string;
  value: string;
}

export const profile = {
  zh: {
    htmlLang: 'zh-CN',
    switchLabel: 'EN',
    switchHref: '/en/',
    metaTitle: '赵一明 · 计算机科学与技术（大数据方向）',
    metaDescription:
      '赵一明，中国地质大学（武汉）计算机与智能学院 2024 级本科生，计算机科学与技术（大数据方向）。个人简历与作品集。',
    nav: [
      { label: '关于', href: '#about' },
      { label: '教育', href: '#education' },
      { label: '项目', href: '#work' },
      { label: '技能', href: '#skills' },
      { label: '联系', href: '#contact' },
    ],
    hero: {
      eyebrow: '个人简历 / 作品集',
      name: '赵一明',
      roman: 'Yiming Zhao',
      role: '计算机科学与技术 · 大数据方向',
      tagline: '把数据变成可以理解的判断。',
      intro:
        '中国地质大学（武汉）2024 级本科生。关注数据库、数据挖掘与时空大数据，喜欢把一件事从数据清洗做到可视化呈现。',
      status: '2028 届 · 本科在读',
      location: '武汉 · 中国',
      primaryCta: '查看项目',
      secondaryCta: 'GitHub',
      scroll: '向下浏览',
    },
    idCard: {
      label: 'STUDENT / PORTFOLIO',
      rows: [
        { label: '学校', value: '中国地质大学（武汉）' },
        { label: '学院', value: '计算机与智能学院' },
        { label: '专业', value: '计算机科学与技术（大数据方向）' },
        { label: '年级', value: '2024 级 · 2028 届' },
        { label: '绩点', value: '3.47', note: '平均学分绩点' },
      ],
      sealTop: 'CUG',
      sealYears: '2024—2028',
      sealPlace: 'WUHAN',
    },
    about: {
      kicker: '01 / 关于',
      title: '先把问题拆清楚，再让数据说话。',
      paragraphs: [
        '我在中国地质大学（武汉）计算机与智能学院学习计算机科学与技术（大数据方向），2028 届。大一大二期间担任学院志愿者协会副部长，参与部门协调与活动执行。',
        '课程里，我系统学习了数据库、数据挖掘、并行计算、计算机视觉与时空大数据分析。比起只记住结论，我更在意数据从哪里来、处理过程是否可复现、结论能不能被解释。',
        '现在，我在继续补齐工程能力：把课程中的分析写成可以运行的项目，学习用清晰的界面把结果交付给真实的人。',
      ],
      facts: [
        { label: '现在关注', value: '时空大数据 · 数据挖掘 · 数据库' },
        { label: '正在做', value: '把课程分析整理成可复现的项目' },
        { label: '工作方式', value: '先定义问题，再清洗、验证、表达' },
      ],
      quote: '“可复现”比“看起来厉害”更重要。',
    },
    education: {
      kicker: '02 / 教育',
      title: '教育背景',
      school: '中国地质大学（武汉）',
      schoolEn: 'China University of Geosciences (Wuhan)',
      degree: '计算机科学与技术（大数据方向） · 本科',
      period: '2024 — 2028',
      gpaLabel: '平均学分绩点',
      gpa: '3.47',
      courseworkTitle: '核心课程',
      courses: [
        { name: '数据库管理', score: '94' },
        { name: '数据挖掘', score: '90' },
        { name: '并行计算', score: '92' },
        { name: '计算机视觉', score: '89' },
        { name: '时空大数据挖掘与分析', score: '89' },
        { name: '人工智能与信息社会', score: '98' },
      ],
      courseworkNote: '以上为部分课程成绩。',
    },
    projects: {
      kicker: '03 / 项目',
      title: '做过的东西',
      intro: '一个正在生长的作品集。GitHub 上的公开仓库会自动同步到这里。',
      featured: {
        title: '个人简历 / 作品集',
        subtitle: 'A bilingual portfolio, built from scratch.',
        description:
          '用 Astro 构建的双语静态站点：GitHub 仓库自动同步、响应式排版、打印样式，部署在 Cloudflare Pages。',
        tags: ['Astro', 'TypeScript', 'GitHub API', 'Cloudflare Pages'],
        year: '2026',
        role: '设计 / 开发',
        demo: '在线访问',
        code: '查看源码',
      },
      githubTitle: '来自 GitHub',
      githubEmpty: '公开仓库还在整理中。这个作品集本身，就是第一个。',
      githubCta: '打开 GitHub 主页',
      updated: '最近更新',
      stars: '星标',
      languageFallback: '项目',
    },
    skills: {
      kicker: '04 / 技能',
      title: '工具箱',
      intro: '以课程与项目中使用过的工具为准，不追求把清单写满。',
      groups: [
        {
          title: '数据',
          items: ['SQL / 关系数据库', '数据清洗与探索', '分类、聚类与关联规则', '时空数据分析'],
        },
        {
          title: '编程',
          items: ['Python', 'Java', 'C / C++', 'JavaScript / TypeScript'],
        },
        {
          title: '工具',
          items: ['Git / GitHub', 'Linux', 'Astro', 'Cloudflare Pages'],
        },
      ],
      note: '未标注熟练程度，避免把“用过”写成“精通”。',
    },
    experience: {
      kicker: '05 / 经历',
      title: '校园经历',
      role: '副部长',
      org: '计算机学院志愿者协会',
      period: '2024 — 2026',
      bullets: [
        '参与学院志愿服务活动的策划与执行，协调部门内部分工。',
        '协助志愿者招募、排班与现场统筹，保证活动按计划推进。',
        '在学业与社团之间保持平衡，习惯了先沟通、再落地。',
      ],
      note: '大一大二期间参与，2026 年卸任。',
    },
    contact: {
      kicker: '06 / 联系',
      title: '有想法，欢迎来信。',
      body: '无论是数据、后端、校园项目，还是只是想聊聊，都可以通过邮件或 GitHub 找到我。',
      emailLabel: '邮箱',
      githubLabel: 'GitHub',
      locationLabel: '所在地',
      location: '武汉 · 中国',
      copy: '复制邮箱',
      copied: '已复制',
    },
    footer: {
      rights: '© 2026 赵一明',
      built: '用 Astro 构建',
      hosted: '托管于 Cloudflare Pages',
      backTop: '回到顶部',
      note: '保持好奇，保持可复现。',
    },
  },
  en: {
    htmlLang: 'en',
    switchLabel: '中文',
    switchHref: '/',
    metaTitle: 'Yiming Zhao · Computer Science (Big Data)',
    metaDescription:
      'Yiming Zhao is an undergraduate in Computer Science (Big Data Track) at China University of Geosciences (Wuhan). Portfolio and resume.',
    nav: [
      { label: 'About', href: '#about' },
      { label: 'Education', href: '#education' },
      { label: 'Work', href: '#work' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ],
    hero: {
      eyebrow: 'RESUME / PORTFOLIO',
      name: 'Yiming Zhao',
      roman: '赵一明',
      role: 'Computer Science · Big Data Track',
      tagline: 'Making data legible, one decision at a time.',
      intro:
        'Undergraduate at China University of Geosciences (Wuhan), class of 2028. I work across databases, data mining, and spatio-temporal data — and care about taking an analysis from raw data to a clear story.',
      status: 'Class of 2028 · Undergraduate',
      location: 'Wuhan, China',
      primaryCta: 'Selected work',
      secondaryCta: 'GitHub',
      scroll: 'Scroll to explore',
    },
    idCard: {
      label: 'STUDENT / PORTFOLIO',
      rows: [
        { label: 'University', value: 'China University of Geosciences (Wuhan)' },
        { label: 'School', value: 'Computer Science & Intelligence' },
        { label: 'Major', value: 'Computer Science (Big Data Track)' },
        { label: 'Class', value: '2024 cohort · 2028' },
        { label: 'GPA', value: '3.47', note: 'average GPA' },
      ],
      sealTop: 'CUG',
      sealYears: '2024—2028',
      sealPlace: 'WUHAN',
    },
    about: {
      kicker: '01 / ABOUT',
      title: 'Start with the question. Then let the data speak.',
      paragraphs: [
        'I study Computer Science (Big Data Track) at the School of Computer Science and Intelligence, China University of Geosciences (Wuhan), class of 2028. In my first two years I served as vice minister of the school’s volunteer association, coordinating teams and helping events run on schedule.',
        'My coursework covers databases, data mining, parallel computing, computer vision, and spatio-temporal data analysis. I care less about memorising conclusions than about where data comes from, whether a pipeline can be reproduced, and whether a result can be explained.',
        'Right now I am building the engineering side of that foundation: turning course analyses into runnable projects, and learning to deliver results through interfaces that real people can use.',
      ],
      facts: [
        { label: 'Focus', value: 'Spatio-temporal data · Data mining · Databases' },
        { label: 'Currently', value: 'Turning coursework into reproducible projects' },
        { label: 'Approach', value: 'Define, clean, verify, communicate' },
      ],
      quote: '“Reproducible” matters more than “impressive”.',
    },
    education: {
      kicker: '02 / EDUCATION',
      title: 'Education',
      school: 'China University of Geosciences (Wuhan)',
      schoolEn: '中国地质大学（武汉）',
      degree: 'B.Eng. in Computer Science (Big Data Track)',
      period: '2024 — 2028',
      gpaLabel: 'Average GPA',
      gpa: '3.47',
      courseworkTitle: 'Selected coursework',
      courses: [
        { name: 'Database Management', score: '94' },
        { name: 'Data Mining', score: '90' },
        { name: 'Parallel Computing', score: '92' },
        { name: 'Computer Vision', score: '89' },
        { name: 'Spatio-temporal Data Mining', score: '89' },
        { name: 'AI & the Information Society', score: '98' },
      ],
      courseworkNote: 'A selection of course results.',
    },
    projects: {
      kicker: '03 / WORK',
      title: 'Selected work',
      intro: 'A portfolio in progress. Public GitHub repositories sync here automatically.',
      featured: {
        title: 'Personal Portfolio',
        subtitle: 'A bilingual portfolio, built from scratch.',
        description:
          'A bilingual static site built with Astro: GitHub repository sync, responsive typography, print styles, and deployment on Cloudflare Pages.',
        tags: ['Astro', 'TypeScript', 'GitHub API', 'Cloudflare Pages'],
        year: '2026',
        role: 'Design / Development',
        demo: 'Visit site',
        code: 'View source',
      },
      githubTitle: 'From GitHub',
      githubEmpty: 'Public repositories are still being organised. This portfolio is the first one.',
      githubCta: 'Open GitHub profile',
      updated: 'Updated',
      stars: 'stars',
      languageFallback: 'Project',
    },
    skills: {
      kicker: '04 / SKILLS',
      title: 'Toolkit',
      intro: 'Tools I have actually used in coursework and projects — not a list padded for length.',
      groups: [
        {
          title: 'Data',
          items: ['SQL / relational databases', 'Data cleaning & exploration', 'Classification, clustering & association rules', 'Spatio-temporal analysis'],
        },
        {
          title: 'Programming',
          items: ['Python', 'Java', 'C / C++', 'JavaScript / TypeScript'],
        },
        {
          title: 'Tools',
          items: ['Git / GitHub', 'Linux', 'Astro', 'Cloudflare Pages'],
        },
      ],
      note: 'No proficiency labels — “used it” should not read as “mastered it”.',
    },
    experience: {
      kicker: '05 / EXPERIENCE',
      title: 'Campus experience',
      role: 'Vice Minister',
      org: 'School of Computer Science Volunteer Association',
      period: '2024 — 2026',
      bullets: [
        'Helped plan and run volunteer events, coordinating responsibilities across the department.',
        'Supported volunteer recruitment, scheduling, and on-site logistics so events stayed on track.',
        'Balanced coursework with association work — learned to communicate first, then execute.',
      ],
      note: 'Served during my first two years; stepped down in 2026.',
    },
    contact: {
      kicker: '06 / CONTACT',
      title: 'Say hello.',
      body: 'Whether it is data, backend engineering, a campus project, or just a conversation — email or GitHub is the best way to reach me.',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      locationLabel: 'Location',
      location: 'Wuhan, China',
      copy: 'Copy email',
      copied: 'Copied',
    },
    footer: {
      rights: '© 2026 Yiming Zhao',
      built: 'Built with Astro',
      hosted: 'Hosted on Cloudflare Pages',
      backTop: 'Back to top',
      note: 'Stay curious. Stay reproducible.',
    },
  },
} as const;

export type Profile = (typeof profile)[Lang];
