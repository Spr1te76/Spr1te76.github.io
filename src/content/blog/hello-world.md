---
title: "Hello World：基于 Astro 搭建个人静态博客"
description: "记录将博客迁移到 Astro + GitHub Pages 的配置结构与日常 Markdown 写作流程。"
pubDate: 2026-11-15
category: "NOTES"
tags: ["Astro", "GitHub-Pages", "Blog"]
featured: false
---

把个人博客迁到了 `Astro + GitHub Pages`，整体风格参考了经典的 Cactus 与 AstroPaper：去掉一切花哨的卡片与装饰，只保留干净的正文排版、代码高亮和年份归档。这里顺手记录一下日常写新文章的命令与目录约定，方便日后查阅。

## 目录结构

所有文章都以 `.md` 或 `.mdx` 文件存放在 `src/content/blog/` 目录下：

```markdown
---
title: "文章标题"
description: "简短的一句话摘要"
pubDate: 2026-12-04
tags: ["Web-Security", "Notes"]
featured: false
draft: false
---

## 小节标题

在这里开始写正文……
```

常用 Frontmatter 字段：

| 字段 | 必填 | 说明 |
| :--- | :--- | :--- |
| `title` | 是 | 文章标题 |
| `description` | 是 | 文章简介（用于精选文章展示与 SEO 摘要） |
| `pubDate` | 是 | 发布日期，如 `2026-12-04` |
| `updatedDate` | 否 | 修订日期（可选） |
| `tags` | 否 | 标签列表，自动归入 `/tags` 页面 |
| `featured` | 否 | 设为 `true` 时会出现在首页「精选文章」列表 |
| `draft` | 否 | 设为 `true` 时正式构建会自动跳过 |

## 本地预览与发布

仓库配置了 `.github/workflows/deploy.yml`，推送到 `main` 分支后会自动触发 GitHub Actions 编译并更新线上页面：

```bash
# 本地开发预览 (http://localhost:4321)
npm run dev

# 提交并自动部署上线
git add .
git commit -m "post: 新增笔记"
git push origin main
```
