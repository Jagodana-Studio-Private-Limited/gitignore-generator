"use client";

import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Copy, Download, Check, X, FileX } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToolEvents } from "@/lib/analytics";

// ──────────────────────────────────────────────────────────────────────────────
// Template data
// ──────────────────────────────────────────────────────────────────────────────

type Template = {
  id: string;
  name: string;
  category: string;
  content: string;
};

const TEMPLATES: Template[] = [
  // ── Languages ──────────────────────────────────────────────────────────────
  {
    id: "node",
    name: "Node.js",
    category: "Language",
    content: `# Node.js
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.pnpm-store/
.npm
.yarn/cache
.yarn/unplugged
.yarn/build-state.yml
.yarn/install-state.gz
.pnp.*
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
dist/
build/
coverage/
*.tgz
package-lock.json.bak`,
  },
  {
    id: "python",
    name: "Python",
    category: "Language",
    content: `# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
pip-wheel-metadata/
share/python-wheels/
*.egg-info/
.installed.cfg
*.egg
MANIFEST
.env
.venv
env/
venv/
ENV/
env.bak/
venv.bak/
.pytest_cache/
.coverage
htmlcov/
.tox/
.mypy_cache/
.pytype/
.ruff_cache/
*.pyc`,
  },
  {
    id: "java",
    name: "Java",
    category: "Language",
    content: `# Java
*.class
*.log
*.jar
*.war
*.ear
*.zip
*.tar.gz
*.rar
hs_err_pid*
replay_pid*
target/
.mvn/timing.properties
.mvn/wrapper/maven-wrapper.jar
pom.xml.tag
pom.xml.releaseBackup
pom.xml.versionsBackup
pom.xml.next
release.properties
dependency-reduced-pom.xml
buildNumber.properties
.mvn/timing.properties
.classpath
.project
.settings/`,
  },
  {
    id: "go",
    name: "Go",
    category: "Language",
    content: `# Go
*.exe
*.exe~
*.dll
*.so
*.dylib
*.test
*.out
go.work
vendor/
bin/
dist/`,
  },
  {
    id: "rust",
    name: "Rust",
    category: "Language",
    content: `# Rust
/target/
Cargo.lock
**/*.rs.bk
*.pdb`,
  },
  {
    id: "ruby",
    name: "Ruby",
    category: "Language",
    content: `# Ruby
*.gem
*.rbc
/.config
/coverage/
/InstalledFiles
/pkg/
/spec/reports/
/spec/examples.txt
/test/tmp/
/test/version_tmp/
/tmp/
.byebug_history
.datamapper
rerun.txt
pickle-email-*.html
.bundle
/vendor/bundle
/lib/bundler/man/
/.yardoc/
/_yardoc/
/doc/
/rdoc/
/.bundle/
/spec/tmp/
*.bridgesupport
build-iPhoneOS/
build-iPhoneSimulator/
/.rbx/
Gemfile.lock`,
  },
  {
    id: "php",
    name: "PHP",
    category: "Language",
    content: `# PHP
/vendor/
composer.phar
composer.lock
.env
.phpunit.result.cache
/nbproject/private/
/tmp/
*.cache
*.lock
*.log`,
  },
  {
    id: "csharp",
    name: "C#",
    category: "Language",
    content: `# C#
*.rsuser
*.suo
*.user
*.userosscache
*.sln.docstates
*.userprefs
[Dd]ebug/
[Dd]ebugPublic/
[Rr]elease/
[Rr]eleases/
x64/
x86/
[Ww][Ii][Nn]32/
[Aa][Rr][Mm]/
[Aa][Rr][Mm]64/
bld/
[Bb]in/
[Oo]bj/
[Ll]og/
[Ll]ogs/
.vs/
*.pidb
*.svclog
*.scc
_Chutzpah*
ipch/
*.VC.db
*.VC.VC.opendb
*.opensdf
*.sdf
*.cachefile
*.apsdb
TestResult.xml
*.Trx
*.coverage
[Tt]est[Rr]esult*.xml
*.ncrunchproject
*.ncrunchsolution
*.shfbproj_ShFB
*.GhostDoc.xml
.ncrunch*
packages/
csx/
*.nuget.props
*.nuget.targets
project.lock.json
project.fragment.lock.json
artifacts/
*.psess
*.vsp
*.vspx
*.sap
$tf/`,
  },
  {
    id: "cpp",
    name: "C / C++",
    category: "Language",
    content: `# C / C++
*.d
*.slo
*.lo
*.o
*.obj
*.gch
*.pch
*.so
*.dylib
*.dll
*.mod
*.smod
*.lai
*.la
*.a
*.lib
*.exe
*.out
*.app
*.i*86
*.x86_64
*.hex
build/
*.cmake
CMakeCache.txt
CMakeFiles/
Makefile
cmake_install.cmake`,
  },
  {
    id: "kotlin",
    name: "Kotlin",
    category: "Language",
    content: `# Kotlin
*.class
*.jar
*.war
*.ear
*.zip
*.tar.gz
*.rar
target/
.gradle/
build/
.kotlin/`,
  },
  {
    id: "swift",
    name: "Swift",
    category: "Language",
    content: `# Swift
.DS_Store
/.build
/Packages
xcuserdata/
DerivedData/
.swp
.swm
*.xcworkspace
*.xcodeproj/*
!*.xcodeproj/project.pbxproj
!*.xcodeproj/xcshareddata/
!*.xcworkspace/contents.xcworkspacedata
*.moved-aside
*.pbxuser
!default.pbxuser
*.mode1v3
!default.mode1v3
*.mode2v3
!default.mode2v3
*.perspectivev3
!default.perspectivev3
xcuserdata/`,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Language",
    content: `# TypeScript
*.js.map
*.d.ts
dist/
build/
out/
.tsbuildinfo`,
  },
  {
    id: "elixir",
    name: "Elixir",
    category: "Language",
    content: `# Elixir
/_build/
/cover/
/deps/
/doc/
/.fetch
erl_crash.dump
*.ez
*.beam
/config/*.secret.exs
.elixir_ls/`,
  },
  {
    id: "haskell",
    name: "Haskell",
    category: "Language",
    content: `# Haskell
dist/
dist-newstyle/
.stack-work/
*.hi
*.o
*.prof
*.aux
*.hp
*.eventlog
cabal.project.local
cabal.project.local~
.ghc.environment.*`,
  },
  // ── Frontend Frameworks ────────────────────────────────────────────────────
  {
    id: "react",
    name: "React",
    category: "Framework",
    content: `# React
.env.local
.env.development.local
.env.test.local
.env.production.local
build/
.cache/`,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Framework",
    content: `# Next.js
.next/
out/
.env*.local
.vercel
*.tsbuildinfo
next-env.d.ts`,
  },
  {
    id: "vue",
    name: "Vue.js",
    category: "Framework",
    content: `# Vue.js
.DS_Store
node_modules
/dist
.env.local
.env.*.local
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.idea
.vscode
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?`,
  },
  {
    id: "nuxt",
    name: "Nuxt.js",
    category: "Framework",
    content: `# Nuxt.js
.nuxt/
.output/
.data/
.cache/
dist/
.env
.env.*
!.env.example`,
  },
  {
    id: "svelte",
    name: "Svelte",
    category: "Framework",
    content: `# Svelte
.svelte-kit/
build/
.env
.env.*
!.env.example
vite.config.js.timestamp-*
vite.config.ts.timestamp-*`,
  },
  {
    id: "angular",
    name: "Angular",
    category: "Framework",
    content: `# Angular
dist/
tmp/
out-tsc/
bazel-out/
node_modules/
.sass-cache/
connect.lock
coverage/
libpeerconnection.log
npm-debug.log
yarn-error.log
testem.log
/typings
.angular/
.devkit/`,
  },
  {
    id: "remix",
    name: "Remix",
    category: "Framework",
    content: `# Remix
build/
public/build/
.cache/
.env`,
  },
  {
    id: "astro",
    name: "Astro",
    category: "Framework",
    content: `# Astro
dist/
.astro/
.env
.env.*
!.env.example`,
  },
  // ── Backend Frameworks ─────────────────────────────────────────────────────
  {
    id: "django",
    name: "Django",
    category: "Framework",
    content: `# Django
*.log
local_settings.py
db.sqlite3
db.sqlite3-journal
media/
staticfiles/
*.pot
*.pyc
__pycache__/
.env
.venv
env/
venv/
*.mo`,
  },
  {
    id: "flask",
    name: "Flask",
    category: "Framework",
    content: `# Flask
instance/
.webassets-cache
.env
.venv
env/
venv/
*.pyc
__pycache__/
*.db`,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Framework",
    content: `# FastAPI
.env
.venv
env/
venv/
__pycache__/
*.pyc
*.pyo
.pytest_cache/
.mypy_cache/`,
  },
  {
    id: "rails",
    name: "Ruby on Rails",
    category: "Framework",
    content: `# Ruby on Rails
*.rbc
capybara-*.html
/log
/tmp
/db/*.sqlite3
/db/*.sqlite3-journal
/db/*.sqlite3-shm
/db/*.sqlite3-wal
/public/system
/coverage/
/spec/tmp
*.orig
rerun.txt
pickle-email-*.html
config/initializers/secret_token.rb
config/master.key
config/credentials.yml.enc
.env
/vendor/bundle`,
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Framework",
    content: `# Laravel
/vendor/
node_modules/
public/hot
public/storage
storage/*.key
.env
.env.backup
.env.production
.phpunit.result.cache
Homestead.json
Homestead.yaml
auth.json
npm-debug.log
yarn-error.log
/.fleet
/.idea
/.vscode`,
  },
  {
    id: "express",
    name: "Express.js",
    category: "Framework",
    content: `# Express.js
node_modules/
.env
.env.*
!.env.example
npm-debug.log*
yarn-debug.log*
dist/
build/
logs/
*.log`,
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "Framework",
    content: `# NestJS
/dist/
/node_modules/
.env
.env.local
.env.production
*.tsbuildinfo`,
  },
  {
    id: "spring",
    name: "Spring Boot",
    category: "Framework",
    content: `# Spring Boot
HELP.md
target/
!.mvn/wrapper/maven-wrapper.jar
!**/src/main/**/target/
!**/src/test/**/target/
.mvn/timing.properties
.mvn/wrapper/maven-wrapper.jar
*.class
*.log
*.xml.bak`,
  },
  // ── Build Tools & Package Managers ────────────────────────────────────────
  {
    id: "vite",
    name: "Vite",
    category: "Build Tool",
    content: `# Vite
dist/
dist-ssr/
*.local
.vite/
vite.config.js.timestamp-*
vite.config.ts.timestamp-*`,
  },
  {
    id: "webpack",
    name: "Webpack",
    category: "Build Tool",
    content: `# Webpack
.webpack/
dist/
bundle-stats.json`,
  },
  {
    id: "gradle",
    name: "Gradle",
    category: "Build Tool",
    content: `# Gradle
.gradle/
build/
!gradle/wrapper/gradle-wrapper.jar
!**/src/main/**/build/
!**/src/test/**/build/`,
  },
  {
    id: "maven",
    name: "Maven",
    category: "Build Tool",
    content: `# Maven
target/
pom.xml.tag
pom.xml.releaseBackup
pom.xml.versionsBackup
pom.xml.next
release.properties
dependency-reduced-pom.xml
buildNumber.properties
.mvn/timing.properties
.mvn/wrapper/maven-wrapper.jar`,
  },
  // ── DevOps & Infrastructure ───────────────────────────────────────────────
  {
    id: "docker",
    name: "Docker",
    category: "DevOps",
    content: `# Docker
.docker/
docker-compose.override.yml
.dockerignore
*.env`,
  },
  {
    id: "terraform",
    name: "Terraform",
    category: "DevOps",
    content: `# Terraform
**/.terraform/*
*.tfstate
*.tfstate.*
*.tfvars
*.tfvars.json
crash.log
crash.*.log
override.tf
override.tf.json
*_override.tf
*_override.tf.json
.terraformrc
terraform.rc`,
  },
  {
    id: "ansible",
    name: "Ansible",
    category: "DevOps",
    content: `# Ansible
*.retry
.vault_pass
roles/
collections/`,
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "DevOps",
    content: `# Kubernetes
*.kubeconfig
kubeconfig
.kube/
secrets/
*-secret.yaml
*-secrets.yaml`,
  },
  // ── IDEs & Editors ────────────────────────────────────────────────────────
  {
    id: "vscode",
    name: "VS Code",
    category: "IDE",
    content: `# VS Code
.vscode/*
!.vscode/settings.json
!.vscode/tasks.json
!.vscode/launch.json
!.vscode/extensions.json
!.vscode/*.code-snippets
.history/
*.vsix`,
  },
  {
    id: "jetbrains",
    name: "JetBrains (IntelliJ, WebStorm, etc.)",
    category: "IDE",
    content: `# JetBrains IDEs
.idea/
*.iws
*.iml
*.ipr
out/
.idea_modules/
atlassian-ide-plugin.xml
com_crashlytics_export_strings.xml
crashlytics.properties
crashlytics-build.properties
fabric.properties`,
  },
  {
    id: "vim",
    name: "Vim / Neovim",
    category: "IDE",
    content: `# Vim / Neovim
[._]*.s[a-v][a-z]
!*.svg
[._]*.sw[a-p]
[._]s[a-rt-v][a-z]
[._]ss[a-gi-z]
[._]sw[a-p]
Session.vim
Sessionx.vim
.netrwhist
*~
tags
[._]*.un~
.vim/`,
  },
  {
    id: "emacs",
    name: "Emacs",
    category: "IDE",
    content: `# Emacs
*~
\#*\#
/.emacs.desktop
/.emacs.desktop.lock
*.elc
auto-save-list
tramp
.\#*
.org-id-locations
*_archive
/eshell/history
/eshell/lastdir
/elpa/
*.rel
/auto/
.cask/
dist/
flycheck_*.el
/server/
.projectile
.dir-locals.el
/network-security.data`,
  },
  {
    id: "sublime",
    name: "Sublime Text",
    category: "IDE",
    content: `# Sublime Text
*.tmlanguage.cache
*.tmPreferences.cache
*.stTheme.cache
*.sublime-workspace
sftp-config.json
sftp-config-alt*.json
Package Control.last-run
Package Control.ca-list
Package Control.ca-bundle
Package Control.system-ca-bundle
Package Control.cache/
Package Control.ca-certs/
Package Control.merged-ca-bundle
Package Control.user-ca-bundle
oscrypto-ca-bundle.crt
bh_unicode_properties.cache
GitHub.sublime-settings`,
  },
  // ── Operating Systems ─────────────────────────────────────────────────────
  {
    id: "macos",
    name: "macOS",
    category: "OS",
    content: `# macOS
.DS_Store
.AppleDouble
.LSOverride
Icon
._*
.DocumentRevisions-V100
.fseventsd
.Spotlight-V100
.TemporaryItems
.Trashes
.VolumeIcon.icns
.com.apple.timemachine.donotpresent
.AppleDB
.AppleDesktop
Network Trash Folder
Temporary Items
.apdisk`,
  },
  {
    id: "windows",
    name: "Windows",
    category: "OS",
    content: `# Windows
Thumbs.db
Thumbs.db:encryptable
ehthumbs.db
ehthumbs_vista.db
*.stackdump
[Dd]esktop.ini
$RECYCLE.BIN/
*.cab
*.msi
*.msix
*.msm
*.msp
*.lnk`,
  },
  {
    id: "linux",
    name: "Linux",
    category: "OS",
    content: `# Linux
*~
.fuse_hidden*
.directory
.Trash-*
.nfs*`,
  },
  // ── Databases ─────────────────────────────────────────────────────────────
  {
    id: "sqlite",
    name: "SQLite",
    category: "Database",
    content: `# SQLite
*.sqlite
*.sqlite3
*.db
*.db3
*.s3db
*.sl3`,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    content: `# MongoDB
*.bson
dump/
mongodump/`,
  },
  // ── Misc ──────────────────────────────────────────────────────────────────
  {
    id: "env",
    name: "Environment Files (.env)",
    category: "Security",
    content: `# Environment Files
.env
.env.*
!.env.example
!.env.template
!.env.sample
*.env
.envrc`,
  },
  {
    id: "logs",
    name: "Logs",
    category: "Misc",
    content: `# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*`,
  },
  {
    id: "coverage",
    name: "Test Coverage",
    category: "Testing",
    content: `# Test Coverage
coverage/
.nyc_output/
lcov.info
*.lcov
.coverage
htmlcov/
.pytest_cache/
`,
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Deployment",
    content: `# Vercel
.vercel
.next/
out/`,
  },
  {
    id: "netlify",
    name: "Netlify",
    category: "Deployment",
    content: `# Netlify
.netlify/
netlify.toml.local`,
  },
  {
    id: "aws",
    name: "AWS / SAM",
    category: "Deployment",
    content: `# AWS
.aws-sam/
samconfig.toml
*.zip
cdk.out/
.cdk.staging/`,
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "Deployment",
    content: `# Firebase
.firebase/
firebase-debug.log*
ui-debug.log*
.runtimeconfig.json`,
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Deployment",
    content: `# Supabase
.temp/
supabase/.branches/
supabase/.temp/`,
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "Database",
    content: `# Prisma
prisma/migrations/dev/
.env`,
  },
  {
    id: "drizzle",
    name: "Drizzle ORM",
    category: "Database",
    content: `# Drizzle
drizzle/meta/
.drizzle/`,
  },
  {
    id: "storybook",
    name: "Storybook",
    category: "Testing",
    content: `# Storybook
storybook-static/
.storybook/cache/`,
  },
  {
    id: "cypress",
    name: "Cypress",
    category: "Testing",
    content: `# Cypress
cypress/videos/
cypress/screenshots/
cypress/downloads/`,
  },
  {
    id: "playwright",
    name: "Playwright",
    category: "Testing",
    content: `# Playwright
/test-results/
/playwright-report/
/playwright/.cache/`,
  },
];

const CATEGORIES = Array.from(new Set(TEMPLATES.map((t) => t.category)));

// ──────────────────────────────────────────────────────────────────────────────
// Merge helper
// ──────────────────────────────────────────────────────────────────────────────

function mergeTemplates(templates: Template[]): string {
  if (templates.length === 0) return "";

  const sections: string[] = [];
  const seenLines = new Set<string>();

  for (const t of templates) {
    const header = `# ──────────────────────────────\n# ${t.name}\n# ──────────────────────────────`;
    const dedupedLines: string[] = [];

    for (const line of t.content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        dedupedLines.push(line);
      } else if (!seenLines.has(trimmed)) {
        seenLines.add(trimmed);
        dedupedLines.push(line);
      }
    }

    const body = dedupedLines.join("\n").trim();
    if (body) {
      sections.push(`${header}\n${body}`);
    }
  }

  return sections.join("\n\n");
}

// ──────────────────────────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────────────────────────

export function GitignoreGeneratorTool() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return TEMPLATES.filter((t) => {
      const matchesSearch =
        !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === "All" || t.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const selectedTemplates = useMemo(
    () => TEMPLATES.filter((t) => selected.has(t.id)),
    [selected]
  );

  const output = useMemo(() => mergeTemplates(selectedTemplates), [selectedTemplates]);

  const toggle = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      ToolEvents.toolUsed("select-template");
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setSelected(new Set());
  }, []);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard!");
    ToolEvents.resultCopied();
    setTimeout(() => setCopied(false), 2000);
  }, [output]);

  const handleDownload = useCallback(() => {
    if (!output) return;
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ".gitignore";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded .gitignore!");
    ToolEvents.resultExported(".gitignore");
  }, [output]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="max-w-6xl mx-auto"
    >
      <div className="grid lg:grid-cols-2 gap-6">
        {/* ── Left: Template Selector ───────────────────────────────────────── */}
        <div className="rounded-2xl border border-border/50 bg-card p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base">
              Templates
              <span className="ml-2 text-xs text-muted-foreground font-normal">
                ({TEMPLATES.length} available)
              </span>
            </h2>
            {selected.size > 0 && (
              <button
                onClick={clearAll}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                <X className="h-3 w-3" />
                Clear all
              </button>
            )}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search languages, frameworks…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-brand/40 transition-shadow"
            />
          </div>

          {/* Category tabs */}
          <div className="flex gap-1 flex-wrap">
            {["All", ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-brand text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/70"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Template list */}
          <div className="overflow-y-auto max-h-[420px] -mx-1 pr-1">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No templates match &ldquo;{search}&rdquo;
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filtered.map((t) => {
                  const isSelected = selected.has(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggle(t.id)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left text-sm transition-all ${
                        isSelected
                          ? "border-brand bg-brand/10 text-foreground"
                          : "border-border/50 bg-background hover:border-brand/30 hover:bg-muted/30 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`flex-shrink-0 h-4 w-4 rounded border flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-brand border-brand"
                            : "border-border"
                        }`}
                      >
                        {isSelected && (
                          <Check className="h-3 w-3 text-white" />
                        )}
                      </span>
                      <span className="font-medium truncate">{t.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Selected badges */}
          {selected.size > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-border/50">
              {selectedTemplates.map((t) => (
                <Badge
                  key={t.id}
                  variant="secondary"
                  className="gap-1 pr-1 text-xs cursor-pointer hover:bg-destructive/10"
                  onClick={() => toggle(t.id)}
                >
                  {t.name}
                  <X className="h-3 w-3" />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* ── Right: Output ─────────────────────────────────────────────────── */}
        <div className="rounded-2xl border border-border/50 bg-card p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileX className="h-4 w-4 text-brand" />
              <h2 className="font-semibold text-base">.gitignore</h2>
              {output && (
                <span className="text-xs text-muted-foreground">
                  {output.split("\n").length} lines
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={handleCopy}
                disabled={!output}
                className="gap-1.5 h-8 text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </Button>
              <Button
                size="sm"
                onClick={handleDownload}
                disabled={!output}
                className="gap-1.5 h-8 text-xs bg-gradient-to-r from-brand to-brand-accent text-white hover:opacity-90 border-0"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </Button>
            </div>
          </div>

          <div className="flex-1 rounded-lg border border-border/50 bg-muted/20 overflow-hidden">
            {output ? (
              <pre className="overflow-auto h-[480px] p-4 text-xs leading-relaxed font-mono text-foreground/80 whitespace-pre">
                {output}
              </pre>
            ) : (
              <div className="h-[480px] flex flex-col items-center justify-center gap-3 text-center p-8">
                <div className="h-12 w-12 rounded-2xl bg-brand/10 flex items-center justify-center">
                  <FileX className="h-6 w-6 text-brand" />
                </div>
                <p className="text-sm font-medium">Select templates to get started</p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Pick one or more languages, frameworks, or tools from the left panel.
                  Your .gitignore will appear here instantly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
