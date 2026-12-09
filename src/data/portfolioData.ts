export type PageRoute = 'home' | 'projects' | 'music' | 'github' | 'connect';

export type ProjectCategory = 'web' | 'audio' | 'security';

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  stack: string;
  summary: string;
  highlights: string[];
  githubHandle: string;
  repoUrl: string;
  liveActionRoute?: PageRoute;
  liveActionLabel?: string;
}

export interface TrackChapter {
  id: string;
  timeSeconds: number;
  timeLabel: string;
  title: string;
  mood: string;
  excerpt: string;
}

export interface GithubProfile {
  index: string;
  role: string;
  handle: string;
  username: string;
  url: string;
  description: string;
}

export interface SocialChannel {
  index: string;
  platform: string;
  label: string;
  handle: string;
  url: string;
  description: string;
  ctaLabel: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Rishi Shrivastav',
  handle: '@Rishishri0123',
  kicker: 'Web & App Developer · AI Music Creator · Future Cybersecurity Expert',
  headline: 'Building resilient web applications and meditative AI soundscapes.',
  bio: 'I design and build responsive websites and applications across three active GitHub profiles, produce AI-assisted devotional music released on YouTube and submitted to FreshTunes, and am actively advancing toward a career as a Cybersecurity Expert.',
  futureGoal: 'Future Cybersecurity Expert',
  email: 'rishishrivastav23@gmail.com',
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'devotional-video-showcase',
    index: '01',
    category: 'audio',
    categoryLabel: 'Music & Video',
    title: 'Devotional Music Video Showcase & Popup Player',
    stack: 'React · TypeScript · YouTube Embed · Tailwind CSS',
    summary:
      'Interactive YouTube video showcase and accessible modal player for आदि अनंत शिव - Om Namah Shivaya, pairing movement-based composition notes with direct YouTube playback.',
    highlights: [
      'Embedded YouTube player modal with keyboard Escape dismissal',
      'Movement breakdown aligned to the official music video timeline',
      'Direct integration with YouTube channel @RISHISHRIVASTAV-n3g',
    ],
    githubHandle: '@Rishishri0123',
    repoUrl: 'https://github.com/Rishishri0123',
    liveActionRoute: 'music',
    liveActionLabel: 'Open Music Page',
  },
  {
    id: 'multi-page-portfolio-architecture',
    index: '02',
    category: 'web',
    categoryLabel: 'Web & Apps',
    title: 'Modular Multi-Page Developer Portfolio',
    stack: 'TypeScript · Tailwind CSS · Vite · Hash Routing',
    summary:
      'Responsive multi-view portfolio platform organizing engineering work, project filtering, music video releases, and contact channels into dedicated views with accessible keyboard navigation.',
    highlights: [
      'Three-line drawer navigation across desktop and mobile viewports',
      'Zero-dependency client-side routing with clean separation of views',
      'WCAG AA contrast pairing and responsive CSS grid layouts',
    ],
    githubHandle: '@Rishishri0123',
    repoUrl: 'https://github.com/Rishishri0123',
  },
  {
    id: 'ui-interface-explorations',
    index: '03',
    category: 'web',
    categoryLabel: 'Web & Apps',
    title: 'Modern UI Systems & Layout Prototypes',
    stack: 'HTML5 · CSS3 · Responsive Grid · UI Design',
    summary:
      'Collection of front-end interface concepts, dark-mode layouts, and interactive web components built to strengthen visual hierarchy and cross-device responsiveness.',
    highlights: [
      'Mobile-first breakpoints with fluid typography scaling',
      'Semantic HTML structure and clean CSS custom properties',
      'Focused component reusability across web prototypes',
    ],
    githubHandle: '@rishishrivastav16-design',
    repoUrl: 'https://github.com/rishishrivastav16-design',
  },
  {
    id: 'coding-practice-sandbox',
    index: '04',
    category: 'web',
    categoryLabel: 'Web & Apps',
    title: 'Application Logic & JavaScript Practice Builds',
    stack: 'JavaScript · TypeScript · DOM APIs · Git',
    summary:
      'Hands-on software development exercises and experimental web utilities exploring state management, browser APIs, and clean code organization.',
    highlights: [
      'Iterative problem solving and algorithmic fundamentals',
      'Modular component composition and type-safe patterns',
      'Continuous repository commits and workflow practice',
    ],
    githubHandle: '@devilkali131-ux',
    repoUrl: 'https://github.com/devilkali131-ux',
  },
  {
    id: 'cybersecurity-foundations',
    index: '05',
    category: 'security',
    categoryLabel: 'Security & Learning',
    title: 'Secure Coding & Cybersecurity Path',
    stack: 'AppSec · Network Fundamentals · Secure Web Practices',
    summary:
      'Structured learning track bridging full-stack development with security best practices—focusing on input sanitization, safe client-server boundaries, and threat modeling.',
    highlights: [
      'OWASP-aligned web application security principles',
      'Safe handling of external links, headers, and browser state',
      'Foundation for ethical hacking and defensive engineering',
    ],
    githubHandle: '@Rishishri0123',
    repoUrl: 'https://github.com/Rishishri0123',
    liveActionRoute: 'github',
    liveActionLabel: 'View Security Path',
  },
  {
    id: 'aadi-anant-shiv-release',
    index: '06',
    category: 'audio',
    categoryLabel: 'Music & Video',
    title: 'आदि अनंत शिव — AI Devotional Music Video',
    stack: 'AI Music Production · Video Release · YouTube & FreshTunes',
    summary:
      'Original devotional rock and meditation release transitioning from tranquil bansuri flute into high-energy percussion and calm closing mantra, published on YouTube and submitted to FreshTunes.',
    highlights: [
      'Four distinct musical movements across a 3-minute arc',
      'Published on YouTube under @RISHISHRIVASTAV-n3g',
      'Submitted for streaming distribution review on FreshTunes',
    ],
    githubHandle: '@Rishishri0123',
    repoUrl: 'https://www.youtube.com/watch?v=zN8ukOEDh9c',
    liveActionRoute: 'music',
    liveActionLabel: 'Watch Video',
  },
];

export const FEATURED_TRACK = {
  title: 'आदि अनंत शिव - Om Namah Shivaya',
  subtitle: 'Official YouTube Music Video',
  artist: 'Rishi Shrivastav',
  youtubeEmbedUrl: 'https://www.youtube-nocookie.com/embed/zN8ukOEDh9c',
  youtubeUrl: 'https://www.youtube.com/watch?v=zN8ukOEDh9c',
  channelUrl: 'https://www.youtube.com/@RISHISHRIVASTAV-n3g',
  distributionNote: 'The music is for review on FreshTunes.',
  description:
    'A three-minute devotional composition moving from tranquil bansuri stillness into a driving Rudra Tandav crescendo before returning to calm surrender.',
  chapters: [
    {
      id: 'invocation',
      timeSeconds: 0,
      timeLabel: '0:00',
      title: 'Flute Invocation',
      mood: 'Stillness · Bansuri & Chant',
      excerpt: 'Shoonya se anant tak tera hi prakash hai...',
    },
    {
      id: 'rudra',
      timeSeconds: 44,
      timeLabel: '0:44',
      title: 'Rudra Avatar Surge',
      mood: 'Energy · Devotional Rock',
      excerpt: 'Har Har Mahadev tu hi aadi, tu hi anant, Har Har Shambhu...',
    },
    {
      id: 'nataraj',
      timeSeconds: 83,
      timeLabel: '1:23',
      title: 'Damru & Nataraj',
      mood: 'Rhythm · Kailash & Ganga',
      excerpt: 'Damru ki thap par naache saara ye sansaar...',
    },
    {
      id: 'surrender',
      timeSeconds: 160,
      timeLabel: '2:40',
      title: 'Shant Roop Surrender',
      mood: 'Meditation · Closing Mantra',
      excerpt: 'Shant roop Shiv Shankar, man ko tera sahara...',
    },
  ] satisfies TrackChapter[],
};

export const GITHUB_PROFILES: GithubProfile[] = [
  {
    index: '01',
    role: 'Primary GitHub',
    handle: '@Rishishri0123',
    username: 'Rishishri0123',
    url: 'https://github.com/Rishishri0123',
    description:
      'Primary GitHub account for web and app builds, core repositories, and software development experiments.',
  },
  {
    index: '02',
    role: 'GitHub Account 2',
    handle: '@devilkali131-ux',
    username: 'devilkali131-ux',
    url: 'https://github.com/devilkali131-ux',
    description:
      'Additional GitHub profile hosting code projects, experiments, and ongoing development practice.',
  },
  {
    index: '03',
    role: 'GitHub Account 3',
    handle: '@rishishrivastav16-design',
    username: 'rishishrivastav16-design',
    url: 'https://github.com/rishishrivastav16-design',
    description:
      'GitHub profile under my full name handle for web design, interface ideas, and learning builds.',
  },
];

export const INSTAGRAM_PROFILES: SocialChannel[] = [
  {
    index: '01',
    platform: 'Personal Instagram',
    label: 'Rishi Shrivastav',
    handle: '@rishi.shri23',
    url: 'https://www.instagram.com/rishi.shri23?jplx=M2E5dTh6b3A0cW9j',
    description:
      'Personal Instagram profile sharing daily life, coding progress, and behind-the-scenes updates.',
    ctaLabel: 'Open @rishi.shri23',
  },
  {
    index: '02',
    platform: 'Music Studio Instagram',
    label: 'Rishi Music Studio',
    handle: '@rishi_musicstudio',
    url: 'https://www.instagram.com/rishi_musicstudio?avpt=ZTVhODZobDV0dTlw',
    description:
      'Official Music Studio Instagram page for AI devotional compositions, studio clips, and upcoming releases.',
    ctaLabel: 'Open @rishi_musicstudio',
  },
];

export const YOUTUBE_CHANNELS: SocialChannel[] = [
  {
    index: '01',
    platform: 'YouTube Channel',
    label: 'RISHI',
    handle: '@RISHISHRIVASTAV-n3g',
    url: 'https://www.youtube.com/@RISHISHRIVASTAV-n3g',
    description:
      'Official channel for devotional bhajans, meditative compositions, and AI music creations by Rishi Shrivastav.',
    ctaLabel: 'Open Channel',
  },
  {
    index: '02',
    platform: 'YouTube Release',
    label: 'आदि अनंत शिव - Om Namah Shivaya',
    handle: 'Featured Music Video',
    url: 'https://www.youtube.com/watch?v=zN8ukOEDh9c',
    description:
      'Full devotional rock and meditation bhajan video release moving from calm stillness to Rudra energy.',
    ctaLabel: 'Watch on YouTube',
  },
];

export const CRAFT_PILLARS = [
  {
    index: '01',
    title: 'Websites, Apps & Coding Growth',
    description:
      'Building responsive web applications and interfaces step by step while sharpening core programming fundamentals and deployment workflows across three active GitHub profiles.',
  },
  {
    index: '02',
    title: 'Future Goal: Cybersecurity Expert',
    description:
      'Advancing from full-stack development into network security, ethical hacking, vulnerability analysis, and defensive architecture with the long-term mission of becoming a Cybersecurity Expert.',
  },
  {
    index: '03',
    title: 'AI Devotional Music & Production',
    description:
      'Crafting devotional and meditative tracks with AI tools, shaping mood transitions from quiet bansuri openings to high-energy choruses, and sharing releases on YouTube while the music is for review on FreshTunes.',
  },
];
