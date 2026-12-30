// -----------------------------------------------------------------------------
// Single source of truth for site content. Edit THIS file to make it yours.
// -----------------------------------------------------------------------------

export const SITE = {
  name: 'Bishesh Thapa',
  handle: 'bishuthapa',
  githubUser: 'Bishuthapa',
  title: 'Bishesh Thapa — full-stack engineer',
  description:
    'Full-stack engineer. I build ERP systems, developer tools, and things that stay out of the way.',
  email: 'bishuthapa570@gmail.com',
  url: 'https://www.bishesh-thapa.com.np', // keep in sync with `site` in astro.config.mjs. Vercel serves www as primary (apex 308s to www)
} as const;

export const BIO = [
  "full-stack engineer. i build ERP platforms, developer tooling, and web apps.",
  "currently working with .NET, Vue, and TypeScript. minimalist by default — less bloat, faster software.",
] as const;

// nav shown in header + footer
export const NAV = [
  { href: '/', label: 'home' },
  { href: '/blog', label: 'blog' },
  { href: '/activity', label: 'activity' },
  { href: '/links', label: 'links' },
  { href: '/use', label: 'uses' },
] as const;

// -----------------------------------------------------------------------------
// Projects. `repo` = "owner/name" (enables live star count). `href` = link target.
// Set repo to null for non-GitHub projects (no star badge fetched).
// Set href to null for a project with no public link (shown with a "private" tag unless `tag` says otherwise).
// '/projects/<name>' links to its detail page in src/content/projects/<name>.mdx.
// -----------------------------------------------------------------------------
export type Project = {
  name: string;
  desc: string;
  href: string | null;
  repo: string | null;
  tag?: string; // small label beside the row, e.g. 'private' or 'wip'
};

export const PROJECTS: Project[] = [
  { name: 'blogs', desc: 'multi-author blogging platform — next.js + mongodb', href: '/projects/blogs', repo: 'Bishuthapa/Blogs' },
  { name: 'office-in-a-box', desc: 'a whole small-office network as code — ansible + vagrant', href: '/projects/office-in-a-box', repo: 'Bishuthapa/office-in-a-box', tag: 'wip' },
  { name: 'erp',   desc: 'multi-tenant ERP platform — .NET 10 + Vue 3',      href: '/projects/erp', repo: null, tag: 'private' },
  { name: 'esewa-gateway', desc: 'eSewa payment gateway integration — next.js', href: '/projects/esewa-gateway', repo: 'Bishuthapa/Esewa-gateway-integration' },
  { name: 'videotrimmer', desc: 'browser-side video trimming, zero upload',          href: null, repo: null } /* github.com/Bishuthapa/videotrimer returns 404 (private, renamed or deleted?) */,
  { name: '3knot', desc: 'video sharing platform — vite + react + typescript', href: 'https://3-knot.vercel.app', repo: null }, /* www.3knot.com.np did not resolve on 2026-11-26; using the vercel url */
  { name: '2d-rpg', desc: 'web-based 2D RPG game — kaboom.js', href: null, repo: null, tag: 'wip' },
  { name: 'work-log', desc: 'private dev journal — astro site built from markdown work notes', href: '/blog/building-a-work-log', repo: null },
  { name: 'yt-downloader', desc: 'minimal youtube video downloader',                 href: '/projects/yt-downloader', repo: 'Bishuthapa/youtube-video-downloader' },
  { name: 'bishu.xyz',    desc: 'this site\'s scrappy predecessor',                  href: 'https://github.com/Bishuthapa', repo: null },
];

// href null hides the dotfiles section (github.com/Bishuthapa/dotfiles returns 404 — set it back once the repo is public)
export const DOTFILES: { href: string | null; desc: string } = {
  href: null,
  desc: 'shell, editor, and desktop config',
};

// curated links for /links
export const LINKS = [
  { label: 'GitHub',   href: 'https://github.com/Bishuthapa' },
  { label: 'Email',    href: 'mailto:bishuthapa570@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bishu-t-53b239277/' },
  { label: 'X',        href: 'https://x.com/BishuTh46746183' }, 
] as const;

// /use page — gear & software
export const USES = {
  Editor: ['VS Code', 'Neovim (config in dotfiles)'],
  Terminal: ['Windows Terminal + PowerShell', 'Git Bash for POSIX'],
  Languages: ['C# / .NET', 'TypeScript', 'Rust (learning)'],
  Stack: ['Vue 3 + Vite', 'ASP.NET Core Web API', 'SQL Server', 'Astro (this site)'],
  Hardware: ['Windows 11 workstation'],
} as const;
