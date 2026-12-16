<div align="center">

<a href="https://mich43l.pro">
  <img src="frontend/public/brand/og-image.png" alt="Michael Dang, DevOps and Platform Engineer" width="100%">
</a>

# 👋 mich43l — Engineering Portfolio

**The portfolio of Michael Dang (Đặng Bảo Phong): DevOps & Platform Engineer and founder of ApexVoid.**

☁ Cloud Architecture · 🔗 Distributed Systems · 🤖 Infrastructure Automation

[![Website](https://img.shields.io/badge/website-mich43l.pro-7951D2?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mich43l.pro)

[![CI](https://github.com/st-mich43l/portfolio/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/st-mich43l/portfolio/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/package-json/v/st-mich43l/portfolio?filename=frontend%2Fpackage.json&label=version&color=7951D2)](CHANGELOG.md)
[![License](https://img.shields.io/github/license/st-mich43l/portfolio?color=7951D2)](LICENSE)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22.23.4-5FA04E?logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12.28.0-F69220?logo=pnpm&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33)
![AWS](https://img.shields.io/badge/AWS-S3_%2B_CloudFront-FF9900)
![Terraform](https://img.shields.io/badge/Terraform-IaC-844FBA?logo=terraform&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)

[✨ Highlights](#-highlights) ·
[🧰 Tech stack](#-tech-stack) ·
[🧭 Architecture](#-architecture) ·
[🚀 Quick start](#-quick-start) ·
[🧪 Quality checks](#-quality-checks) ·
[🌐 Deployment](#-deployment) ·
[🤝 Connect](#-connect)

</div>

---

## ✨ Highlights

|     | Feature                   | What you get                                                                                                  |
| :-: | ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 🌏  | **Bilingual**             | English and Vietnamese, each with its own routes and typefaces                                                |
| 🌗  | **Themes**                | Light, dark and system                                                                                        |
| 🧩  | **Architecture diagrams** | ApexVoid Trading, CCSS, Zalo–Genesys and OpenSIPS, drawn as SVG that follows the theme and the screen width   |
| ⚡  | **Fast**                  | Static HTML, about 1 KB of gzipped JavaScript, self-hosted fonts and responsive images                        |
| ♿  | **Accessible**            | Keyboard friendly, respects reduced motion, works without JavaScript, checked with axe against WCAG 2.2 AA    |
| 🗃  | **Typed content**         | Profile, experience, projects and metrics live in TypeScript modules, with both languages side by side        |
| 🔒  | **Publish checks**        | CI fails on unapproved email addresses, extra PDFs and Vietnamese phone numbers in page files                 |

### 🗺 Pages

| Page         | 🇬🇧 English    | 🇻🇳 Tiếng Việt    |
| ------------ | ------------- | ---------------- |
| 🏠 Home      | `/`           | `/vi/`           |
| 💼 Portfolio | `/portfolio/` | `/vi/portfolio/` |

## 🧰 Tech stack

| Area           | Tools                                                  |
| -------------- | ------------------------------------------------------ |
| 🎨 Frontend    | Astro 7, strict TypeScript, Tailwind CSS 4, CSS tokens |
| 🧪 Testing     | Vitest, Playwright, axe, visual regression             |
| 🧹 Code health | ESLint, Prettier, `astro check`                        |
| ⚙ CI           | GitHub Actions                                         |
| ☁ Hosting      | Amazon S3, CloudFront (OAC), ACM, Route 53             |
| 🏗 Infra        | Terraform                                              |
| 🐳 Local       | Docker Compose                                         |

## 🧭 Architecture

Astro renders every page at build time. There is no server runtime, database or client-side framework; small scripts handle only the theme and the mobile menu.

```mermaid
flowchart LR
    content["📝 Typed content"] --> build["🚀 Astro build"]
    views["🧩 Views and components"] --> build
    build --> dist["📦 Static files"]
    dist -- "manual release" --> s3[("🪣 Private S3")]
    s3 --> cdn["🌐 CloudFront"]
    cdn --> visitor(["👤 Visitor"])
    tf["🏗 Terraform"] -. manages .-> s3
    tf -. manages .-> cdn
```

## 🚀 Quick start

**You need:** Node.js `22.23.4` and pnpm `12.28.0` (or just Docker).

```bash
git clone https://github.com/st-mich43l/portfolio.git
cd portfolio/frontend

nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

🌍 Open <http://localhost:4321>.

<details>
<summary>🐳 <b>Prefer Docker?</b></summary>

From the repository root:

```bash
docker compose up --build   # start
docker compose down         # stop
```

More in [DOCKER.md](DOCKER.md).

</details>

## 🧪 Quality checks

Run from `frontend/`, in this order. Before the first browser test, install Chromium with `pnpm exec playwright install chromium`.

| Command               | What it checks                       |
| --------------------- | ------------------------------------ |
| `pnpm format:check`   | 🧹 Formatting                        |
| `pnpm lint`           | 🔍 Lint rules                        |
| `pnpm check`          | 🧠 Astro and TypeScript types        |
| `pnpm test`           | 🧪 Content unit tests                |
| `pnpm build`          | 📦 Static build into `dist/`         |
| `pnpm test:artifacts` | 🔒 Required files and publish safety |
| `pnpm test:budgets`   | ⚖ Page weight budgets                |
| `pnpm test:e2e`       | 🎭 Browser and accessibility tests   |

📸 Visual regression runs in a pinned Playwright container so fonts render the same everywhere. See [docs/testing.md](docs/testing.md) for the command.

🤖 CI runs the `verify` and `visual` jobs on every pull request to `master` and every push to it.

## 📁 Project structure

```text
portfolio/
├── 🎨 frontend/
│   ├── src/
│   │   ├── components/   # UI pieces and SVG diagrams
│   │   ├── data/         # profile, experience, projects, metrics
│   │   ├── i18n/         # interface text and routes
│   │   ├── views/        # one view per page type, both languages
│   │   ├── pages/        # routes
│   │   └── styles/       # design tokens and sections
│   ├── public/           # brand assets, résumé, small scripts
│   ├── scripts/          # build checks and local server
│   └── tests/            # unit, browser and visual tests
├── 🏗 infra/              # Terraform for AWS
├── 📚 docs/
└── 🐳 docker-compose.yml
```

✏ **Updating content?** Edit the modules in [frontend/src/data/](frontend/src/data/) and follow the [content guide](docs/content-guide.md).

## 🌐 Deployment

[mich43l.pro](https://mich43l.pro) is hosted on a private S3 bucket behind CloudFront. The Terraform in [infra/](infra/) includes a CloudFront Function that maps paths such as `/portfolio/` to their `index.html`, and returns a real `404` for missing pages.

Releases are **manual**: merging to `master` does not deploy. Follow [docs/aws-deployment.md](docs/aws-deployment.md).

> [!WARNING]
> Review the Terraform plan and the S3 deletion list before applying or syncing anything to production.

## 📚 Documentation

| Document                                                                   | About                         |
| -------------------------------------------------------------------------- | ----------------------------- |
| 🧭 [Architecture](docs/architecture.md)                                    | Rendering, locales, contracts |
| 🎨 [Design system](docs/design-system.md)                                  | Colours, type and patterns    |
| ✏ [Content guide](docs/content-guide.md)                                   | What can be published and how |
| 🧪 [Testing](docs/testing.md)                                              | Gates and visual regression   |
| ☁ [AWS deployment](docs/aws-deployment.md)                                 | Release and rollback          |
| 🌍 [Route 53 setup](docs/Route53_Domain_Setup.md)                          | DNS delegation                |
| 🔑 [Terraform IAM setup](docs/terraform-iam-user-setup.md)                 | Credentials and remote state  |
| 🏗 [Infrastructure](infra/README.md)                                        | Terraform module              |
| 📝 [Changelog](CHANGELOG.md)                                               | Release notes                 |

## 🪐 ApexVoid

This portfolio is the personal profile; [ApexVoid](https://apexvoid.net) is the venture I founded. The two sites are independent, and nothing here depends on ApexVoid at runtime.

## 🤝 Connect

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/st-mich43l)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/mich43l)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/st_mich43l)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:michaeldang.me@gmail.com)
[![Hack The Box](https://img.shields.io/badge/Hack_The_Box-111927?style=for-the-badge&logo=hackthebox&logoColor=9FEF00)](https://app.hackthebox.com/profile/83903)
[![HackerRank](https://img.shields.io/badge/HackerRank-00EA64?style=for-the-badge&logo=hackerrank&logoColor=black)](https://www.hackerrank.com/profile/mich43l)

</div>

## 📄 License

Released under the [MIT License](LICENSE). The bundled fonts use the SIL Open Font License; see [frontend/public/fonts/](frontend/public/fonts/).

<div align="center">

_From infrastructure to architecture. From code to production._ 🚀

</div>
