export const siteConfig = {
  name: "Gitignore Generator",
  title: "Gitignore Generator — Create .gitignore Files for Any Language or Framework",
  description:
    "Generate a perfect .gitignore file in seconds. Pick any combination of languages, frameworks, and tools — get a clean, merged .gitignore ready to copy or download. 100% free, no signup.",
  url: "https://gitignore-generator.tools.jagodana.com",
  ogImage: "/opengraph-image",

  headerIcon: "FileX",
  brandAccentColor: "#f59e0b",

  keywords: [
    "gitignore generator",
    "gitignore file generator",
    ".gitignore generator online",
    "gitignore for node",
    "gitignore for python",
    "gitignore for react",
    "gitignore templates",
    "create gitignore",
    "git ignore file",
    "gitignore builder",
    "gitignore for next.js",
    "gitignore for django",
  ],
  applicationCategory: "DeveloperApplication",

  themeColor: "#f97316",

  creator: "Jagodana",
  creatorUrl: "https://jagodana.com",
  twitterHandle: "@jagodana",

  socialProfiles: [
    "https://twitter.com/jagodana",
  ],

  links: {
    github: "https://github.com/Jagodana-Studio-Private-Limited/gitignore-generator",
    website: "https://jagodana.com",
  },

  footer: {
    about:
      "Gitignore Generator creates clean, merged .gitignore files for any combination of languages, frameworks, and tools — instantly in your browser.",
    featuresTitle: "Features",
    features: [
      "100+ language & framework templates",
      "Multi-select and merge templates",
      "Instant preview",
      "One-click copy & download",
    ],
  },

  hero: {
    badge: "Free .gitignore Generator",
    titleLine1: "Generate the perfect",
    titleGradient: ".gitignore file",
    subtitle:
      "Pick any combination of languages, frameworks, and tools. Get a clean, merged .gitignore instantly — no signup, no install, 100% in your browser.",
  },

  featureCards: [
    {
      icon: "📦",
      title: "100+ Templates",
      description:
        "Node, Python, Java, Go, Rust, React, Vue, Django, Rails, Docker, macOS, Windows and more.",
    },
    {
      icon: "🔀",
      title: "Merge Any Combination",
      description:
        "Select multiple templates and get one deduplicated .gitignore file. Perfect for polyglot projects.",
    },
    {
      icon: "⚡",
      title: "Instant & Private",
      description:
        "Everything runs in your browser. Nothing is sent to a server. Copy or download in one click.",
    },
  ],

  relatedTools: [
    {
      name: "Conventional Commit Builder",
      url: "https://conventional-commit-builder.tools.jagodana.com",
      icon: "📝",
      description: "Build conventional commit messages with a visual form.",
    },
    {
      name: "Git Command Builder",
      url: "https://git-command-builder.tools.jagodana.com",
      icon: "🔧",
      description: "Build and explain git commands visually.",
    },
    {
      name: "Package.json Generator",
      url: "https://package-json-generator.tools.jagodana.com",
      icon: "📋",
      description: "Generate a complete package.json for any Node.js project.",
    },
    {
      name: "JSON Formatter",
      url: "https://json-formatter.tools.jagodana.com",
      icon: "{ }",
      description: "Format, validate, and minify JSON instantly.",
    },
    {
      name: "Regex Playground",
      url: "https://regex-playground.tools.jagodana.com",
      icon: "🧪",
      description: "Build, test & debug regular expressions in real-time.",
    },
    {
      name: "GitHub Actions Generator",
      url: "https://github-actions-generator.tools.jagodana.com",
      icon: "⚙️",
      description: "Generate GitHub Actions CI/CD workflows visually.",
    },
  ],

  howToSteps: [
    {
      name: "Search or Browse Templates",
      text: "Type a language or framework name in the search box, or scroll through the full list of 100+ templates.",
      url: "",
    },
    {
      name: "Select Your Templates",
      text: "Click to select one or more templates. Selected templates are highlighted — you can combine as many as you need.",
      url: "",
    },
    {
      name: "Copy or Download",
      text: "The .gitignore output updates instantly as you select. Click Copy to clipboard or Download .gitignore — done in seconds.",
      url: "",
    },
  ],
  howToTotalTime: "PT1M",

  faq: [
    {
      question: "What is a .gitignore file?",
      answer:
        "A .gitignore file tells Git which files and directories to ignore in a repository. Files matching the patterns listed are excluded from version control — they won't be staged, committed, or pushed. Common examples include node_modules, build artifacts, environment files (.env), OS-generated files (.DS_Store), and IDE configuration folders.",
    },
    {
      question: "Can I combine multiple templates?",
      answer:
        "Yes. Select as many templates as you need and the generator merges them into a single deduplicated .gitignore. This is ideal for projects using multiple languages or tools — for example, a Next.js app deployed on Vercel might need Node, React, Next.js, and macOS templates all combined.",
    },
    {
      question: "How is this different from gitignore.io?",
      answer:
        "Gitignore Generator is a fully client-side tool — it runs entirely in your browser with no server round-trip needed. Templates are bundled locally, so generation is instant. The UI is designed to be fast and clean with search, multi-select, and a live preview all on one page.",
    },
    {
      question: "Should I commit my .gitignore file?",
      answer:
        "Yes. The .gitignore file should always be committed to your repository. It ensures all contributors and CI/CD systems use the same ignore rules. For user-specific ignores (e.g. your IDE configuration), use a global gitignore file at ~/.gitignore_global instead.",
    },
    {
      question: "Where should I put the .gitignore file?",
      answer:
        "Place the .gitignore file in the root of your repository. Git applies it recursively to all files in the directory tree from that point down. You can also add .gitignore files in subdirectories to apply rules only to that subtree, but a single root-level file is sufficient for most projects.",
    },
    {
      question: "Is this tool free?",
      answer:
        "Yes, Gitignore Generator is completely free with no account or API key required. All processing happens locally in your browser — nothing is sent to any server.",
    },
  ],

  pages: {
    "/": {
      title:
        "Gitignore Generator — Create .gitignore Files for Any Language or Framework",
      description:
        "Generate a perfect .gitignore file in seconds. Pick any combination of languages, frameworks, and tools — get a clean, merged .gitignore ready to copy or download.",
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
