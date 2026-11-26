# pillow-portfolio

赵一明 / Yiming Zhao 的个人简历与作品集。双语静态站点，构建时自动同步 GitHub 公开仓库，部署在 Cloudflare Pages。

- **线上地址**：https://pillow-portfolio.pages.dev
- **GitHub 仓库**：https://github.com/Pillow-Thermal/pillow-portfolio

## 技术栈

- **Astro 7** — 静态站点生成
- **TypeScript** — 内容与组件类型
- **原生 CSS** — 自定义排版、响应式、打印样式
- **GitHub REST API** — 构建时同步公开仓库
- **Cloudflare Pages** — 托管与自动部署

没有前端框架运行时，没有外部字体请求，首屏只有 HTML/CSS 和少量原生 JS。

## 本地开发

```bash
npm install
npm run dev
```

打开 `http://localhost:4321`。

生产构建：

```bash
npm run build
npm run preview
```

构建产物在 `dist/`。

## GitHub 数据同步

`scripts/fetch-github.mjs` 会在每次构建前读取：

- `GITHUB_USERNAME`，默认 `Pillow-Thermal`
- `GITHUB_TOKEN`，可选；用于提高 API 速率限制

然后把公开仓库写入 `src/data/github.json`。如果 API 不可用，会保留上一次的快照，构建不会失败。

本地想避免 60 次/小时的匿名限额，可以在 `.env` 中放一个只读 token；Cloudflare Pages 不需要配置 token，公开 API 足够一次构建使用。

## 部署到 Cloudflare Pages

站点已经通过 Cloudflare Pages 的 Git 集成上线。当前配置：

1. Cloudflare Pages 项目：`pillow-portfolio`
2. 生产分支：`main`
3. 框架预设：`Astro`
4. 构建命令：`npm run build`
5. 输出目录：`dist`
6. 环境变量：`NODE_VERSION=22`

之后每次推送到 `main`，Cloudflare Pages 会自动重新构建并部署。若需要在新账号下复现：

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages → Create → Pages → Connect to Git**。
3. 授权 GitHub，选择 `Pillow-Thermal/pillow-portfolio`。
4. 按上面的构建设置填写。
5. 点击 **Save and Deploy**。

`astro.config.mjs` 和 `src/data/profile.ts` 里的站点地址已经指向 `https://pillow-portfolio.pages.dev`；如果更换项目名，需要同步修改这两处。

仓库包含 `public/favicon.svg`、`public/og.png`、`public/_headers` 和 `public/robots.txt`。

## 内容修改

- 个人资料、双语文案：`src/data/profile.ts`
- 页面结构：`src/components/Portfolio.astro`
- 样式与响应式：`src/styles/global.css`
- GitHub 同步逻辑：`scripts/fetch-github.mjs`

如果更换 GitHub 用户名，需要同时修改：

- `src/data/profile.ts` 里的 `site.username`、`site.githubUrl`、`site.repoUrl`
- `src/data/github.json` 里的 `username`
- `scripts/fetch-github.mjs` 的默认 `USERNAME`

## 目录

```text
.
├── public/
│   ├── _headers
│   ├── favicon.svg
│   ├── og.png
│   ├── og.svg
│   └── robots.txt
├── scripts/
│   └── fetch-github.mjs
├── src/
│   ├── components/Portfolio.astro
│   ├── data/
│   │   ├── github.json
│   │   └── profile.ts
│   ├── layouts/Base.astro
│   ├── pages/
│   │   ├── en/index.astro
│   │   └── index.astro
│   └── styles/global.css
├── astro.config.mjs
└── package.json
```

## 说明

站点上的课程成绩来自本人成绩单中的部分高分课程；未列出的课程不代表没有学习。项目区会随 GitHub 公开仓库自动更新。

---

Designed and built by Yiming Zhao · 2026
