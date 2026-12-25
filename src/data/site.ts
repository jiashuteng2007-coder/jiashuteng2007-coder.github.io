export type Locale = "en" | "zh";

export interface SiteContent {
  locale: Locale;
  alternatePath: string;
  alternateLabel: string;
  skipLabel: string;
  navigation: {
    home: string;
    research: string;
    writing: string;
  };
  hero: {
    name: string;
    chineseName: string;
    role: string;
    affiliation: string;
    disciplines: string[];
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  research: {
    label: string;
    projects: Array<{ title: string; status: string; statusHref?: string; href?: string }>;
  };
  featured: {
    title: string;
    readLabel: string;
    articles: Array<{
      source: string;
      title: string;
      year: string;
      href: string;
    }>;
  };
  writing: {
    title: string;
    introduction: string;
    entries: Array<{
      slug: string;
      date: string;
      image: string;
      imageAlt: string;
      imageFit?: "cover" | "contain";
      imageBackground?: string;
      imagePosition?: string;
      title: string;
      excerpt: string;
    }>;
  };
  education: {
    label: string;
    title: string;
    institution: string;
    degree: string;
    period: string;
    metrics: Array<{ value: string; label: string }>;
  };
  honors: {
    label: string;
    title: string;
    items: Array<{ title: string; year: string; detail?: string }>;
  };
  contact: {
    title: string;
    emailLabel: string;
    footer: string;
  };
}

const shared = {
  name: "Jiashu Teng",
  chineseName: "滕佳树",
  emailAddress: "jiashuteng2007@gmail.com",
};

export const content: Record<Locale, SiteContent> = {
  en: {
    locale: "en",
    alternatePath: "/zh/",
    alternateLabel: "中文",
    skipLabel: "Skip to content",
    navigation: {
      home: "Home",
      research: "Research",
      writing: "Writing",
    },
    hero: {
      name: shared.name,
      chineseName: shared.chineseName,
      role: "Undergraduate in Applied Physics",
      affiliation: "School of Science, Tianjin University",
      disciplines: ["Waveguide QED", "Quantum Computing", "Science of AI"],
    },
    about: {
      title: "About",
      paragraphs: [
        "I am an undergraduate student in Applied Physics at Tianjin University, interested in waveguide QED, quantum computing, and the science of AI.",
        "My current research combines analytical modeling and numerical simulation in two areas: probing atomic cavity QED through an auxiliary waveguide, and studying ion-crystal stability with optical-tweezer control and full-micromotion simulations.",
      ],
    },
    research: {
      label: "Research",
      projects: [
        {
          title: "Optical detection of atomic cavity QED in a two-waveguide system",
          status: "Preprint · arXiv:2612.41097",
          statusHref: "https://arxiv.org/abs/2612.41097",
          href: "/research/project-01/",
        },
        {
          title: "Stability of Trapped-Ion Systems",
          status: "Manuscript in preparation",
          href: "/research/project-02/",
        },
      ],
    },
    featured: {
      title: "Media Coverage",
      readLabel: "Read on WeChat",
      articles: [
        {
          source: "TJU Beijing Admissions",
          title: "Yesterday as Prologue, Today as a New Chapter",
          year: "2025",
          href: "https://mp.weixin.qq.com/s/8Zduj427vciIXn8DgINI7Q",
        },
        {
          source: "TJU Sports Department",
          title: "Give It Time, and Greater Heights Will Come",
          year: "2026",
          href: "https://mp.weixin.qq.com/s/2QEH8jLzdwqqsMdjxV6vsA",
        },
      ],
    },
    writing: {
      title: "Writing",
      introduction:
        "A space for observations, notes, and essays beyond the laboratory, including moments from music, reading, and everyday life.",
      entries: [],
    },
    education: {
      label: "Education",
      title: "Education",
      institution: "Tianjin University · School of Science",
      degree: "B.S. candidate in Applied Physics",
      period: "2024 — present",
      metrics: [
        { value: "95.9", label: "Weighted average / 100" },
        { value: "3.97", label: "GPA / 4.00" },
        { value: "1st", label: "Applied Physics program" },
      ],
    },
    honors: {
      label: "Selected Honors",
      title: "Selected Honors",
      items: [
        {
          title: "National Scholarship for Undergraduate Students",
          year: "2025, 2026",
          detail: "Two consecutive years",
        },
        {
          title: "First Prize, Chinese Mathematics Competitions",
          year: "2025",
          detail: "Tianjin Division · Non-Mathematics Category A",
        },
        {
          title: "1st Place, Men’s High Jump",
          year: "2025",
          detail: "5th Wang Zhengting Cup Comprehensive Sports Meeting · Tianjin University",
        },
      ],
    },
    contact: {
      title: "Contact",
      emailLabel: "Email",
      footer: "Designed and built with care in Beijing.",
    },
  },
  zh: {
    locale: "zh",
    alternatePath: "/",
    alternateLabel: "EN",
    skipLabel: "跳至正文",
    navigation: {
      home: "首页",
      research: "科研",
      writing: "随笔",
    },
    hero: {
      name: shared.chineseName,
      chineseName: shared.name,
      role: "应用物理专业本科生",
      affiliation: "天津大学理学院",
      disciplines: ["波导 QED", "量子计算", "Science of AI"],
    },
    about: {
      title: "关于我",
      paragraphs: [
        "我是天津大学理学院应用物理专业本科生，研究兴趣包括波导 QED、量子计算与 Science of AI。",
        "目前，我结合解析建模与数值模拟开展两项研究：通过辅助波导探测原子腔 QED，以及利用光镊调控与全微运动模拟研究离子晶体的稳定性。",
      ],
    },
    research: {
      label: "研究",
      projects: [
        {
          title: "Optical detection of atomic cavity QED in a two-waveguide system",
          status: "预印本 · arXiv:2612.41097",
          statusHref: "https://arxiv.org/abs/2612.41097",
          href: "/zh/research/project-01/",
        },
        {
          title: "离子阱系统稳定性",
          status: "稿件撰写中",
          href: "/zh/research/project-02/",
        },
      ],
    },
    featured: {
      title: "媒体报道",
      readLabel: "在微信中阅读",
      articles: [
        {
          source: "北洋京招",
          title: "昨日之序，今日之章",
          year: "2025",
          href: "https://mp.weixin.qq.com/s/8Zduj427vciIXn8DgINI7Q",
        },
        {
          source: "天大体育",
          title: "给时间以耐心，让高度如期而至",
          year: "2026",
          href: "https://mp.weixin.qq.com/s/2QEH8jLzdwqqsMdjxV6vsA",
        },
      ],
    },
    writing: {
      title: "随笔",
      introduction:
        "这里收录一些实验室之外的观察、札记与随笔，也记录音乐、阅读与日常生活中偶然停驻的时刻。",
      entries: [],
    },
    education: {
      label: "教育背景",
      title: "教育背景",
      institution: "天津大学 · 理学院",
      degree: "应用物理专业本科生",
      period: "2024 — 至今",
      metrics: [
        { value: "95.9", label: "加权平均成绩 / 100" },
        { value: "3.97", label: "GPA / 4.00" },
        { value: "第 1", label: "应用物理专业排名" },
      ],
    },
    honors: {
      label: "代表性荣誉",
      title: "代表性荣誉",
      items: [
        {
          title: "本科生国家奖学金",
          year: "2025、2026",
          detail: "连续两年",
        },
        {
          title: "全国大学生数学竞赛省级一等奖",
          year: "2025",
          detail: "非数学 A 类 · 天津赛区",
        },
        {
          title: "学生组男子跳高第一名",
          year: "2025",
          detail: "天津大学第五届“王正廷杯”综合运动会",
        },
      ],
    },
    contact: {
      title: "联系",
      emailLabel: "邮箱",
      footer: "设计与构建于北京。",
    },
  },
};

export const links = {
  email: `mailto:${shared.emailAddress}`,
  emailAddress: shared.emailAddress,
};
