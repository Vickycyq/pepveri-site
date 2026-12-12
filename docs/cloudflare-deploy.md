# 部署到 GitHub + Cloudflare Pages

站点为 Hugo 静态站（20 语言、1,301 页），源码在 Git 仓库，`public/` 为构建产物（已 gitignore，不由 Cloudflare 直接上传，而是从源码自动构建）。

## 一、GitHub

仓库已初始化，首次提交已完成（`Initial commit`）。本地分支 `main`。

```bash
git remote add origin <你的仓库地址>   # 例：git@github.com:<user>/pepveri.git 或 https://github.com/<user>/pepveri.git
git push -u origin main
```

若仓库已在线上创建并带 README，首次 push 被拒时用 `git pull origin main --allow-unrelated-histories` 合并后再 push。

## 二、Cloudflare Pages（连接 GitHub 自动构建）

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → 选 GitHub 仓库。
2. 构建设置：

| 项 | 值 |
|---|---|
| Production branch | `main` |
| Framework preset | Hugo |
| Build command | `hugo --minify` |
| Build output directory | `public` |
| Root directory | `/` |

3. 环境变量（Settings → Environment variables，Production 与 Preview 都加）：

| 变量 | 值 | 说明 |
|---|---|---|
| `HUGO_VERSION` | `0.118.2` | 与本地构建一致，避免版本差异导致模板报错 |

4. 保存并 Deploy。首次构建约 1–2 分钟，成功后得到 `*.pages.dev` 预览域名。

> 说明：站内 canonical / hreflang / 内链均为绝对地址 `https://pepveri.com/`（`hugo.toml` 的 `baseURL`）。因此 `*.pages.dev` 预览域名上点击内链会跳到正式域名，属预期行为；绑定自定义域名后完全一致。

## 三、绑定已有域名 pepveri.com

1. Pages 项目 → **Custom domains** → **Set up a custom domain** → 输入 `pepveri.com`（同时可加 `www.pepveri.com`）。
2. 按 Cloudflare 提示添加 DNS 记录：
   - 若域名 NS 已在 Cloudflare：自动添加 CNAME（或 A/AAAA）指向 Pages，勾选代理状态即可。
   - 若域名 NS 不在 Cloudflare：改为把域名 NS 迁到 Cloudflare，或手动添加 Cloudflare 给出的 CNAME 记录。
3. 等待 DNS 生效（几分钟到数小时）。SSL 由 Cloudflare 自动签发。

## 四、更新流程

以后改完内容：

```bash
git add -A && git commit -m "update"
git push
```

Cloudflare Pages 检测到 `main` 有新 commit 会自动重新构建并发布，无需手动操作。

## 五、可选：wrangler 本地直传（不走 GitHub 自动构建）

```bash
npm i -g wrangler
wrangler login
wrangler pages deploy public --project-name=pepveri
```

需要先有 Cloudflare 账号登录态。此方式跳过 Git 自动构建，直接上传本地已构建的 `public/`。

## 前置条件

- GitHub 仓库地址 + 写权限（token 或已授权的 SSH key）。
- Cloudflare 账号，且 `pepveri.com` 的 DNS 可编辑（NS 在 Cloudflare 或可加 CNAME）。
