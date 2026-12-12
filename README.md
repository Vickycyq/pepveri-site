# Pepveri Auto Parts — Hugo 多语言站点

B2B 汽配外贸独立站，Hugo 构建，20 种语言，视觉参考 fulfill-lab.cn，内容结构参考 kymonparts.com。

## 本地运行

```bash
hugo server          # http://localhost:1313
hugo --minify        # 构建到 public/（生产构建）
```

## 部署

源码在 Git 仓库，`public/` 为构建产物（已 gitignore）。通过 GitHub 连接 Cloudflare Pages 自动构建：Build command `hugo --minify`，output `public`，环境变量 `HUGO_VERSION=0.118.2`，绑定域名 `pepveri.com`。完整步骤见 `docs/cloudflare-deploy.md`。

## 语言

默认语言英文在根目录 `/`，其余语言在子目录（`/es/`、`/de/`、`/ja/` …）。

| 代码 | 语言 | 代码 | 语言 |
|---|---|---|---|
| en | English（默认） | vi | Tiếng Việt |
| es | Español | id | Bahasa Indonesia |
| pt | Português | ja | 日本語 |
| de | Deutsch | ko | 한국어 |
| fr | Français | sv | Svenska |
| it | Italiano | nb | Norsk |
| pl | Polski | fi | Suomi |
| ru | Русский | da | Dansk |
| hu | Magyar | kk | Қазақша |
| th | ไทย | uz | Oʻzbekcha |

新增语言三步：
1. `hugo.toml` 里加 `[languages.xx]` 段
2. 复制 `i18n/en.toml` → `i18n/xx.toml` 并翻译
3. 生成内容骨架：`content/_index.xx.md`、`products.xx.md`、`about.xx.md`、`contact.xx.md`

缺少的翻译键会自动回退到英文，不会报错。

## 目录结构

```
hugo.toml            # 站点与 20 个语言配置
i18n/                # 各语言文案（导航、首页各板块、表单、页脚）
content/             # 页面骨架（正文全部来自 i18n，便于统一维护）
layouts/
  _default/baseof.html   # <head>、hreflang、CSS/JS 引入
  index.html             # 首页：Hero → 数据 → 品类 → EV → 品牌 → 服务 → 流程 → 市场 → FAQ → RFQ
  _default/products.html # 产品页
  _default/about.html    # 关于我们
  _default/contact.html  # 联系 / RFQ 表单
  partials/              # header / footer / 语言切换 / RFQ 表单
assets/css/main.css   # 样式（深炭灰 #3d3d40 + 橙 #f26a21，16px 圆角）
assets/js/main.js     # 移动端菜单、语言下拉、滚动入场、表单 mailto 提交
data/brands.yaml      # 车系品牌清单
static/images/        # 产品分类图、实拍图、logo、favicon
```

## 待接入

- **RFQ 表单目前用 mailto 提交**（`assets/js/main.js`），正式上线建议接后端（Cloudflare Pages Functions / Formspree / 云服务数据库）收询盘并邮件通知。
- 产品页目前是品类级展示，后续可加「具体型号/EO 号」数据表。
- sitemap 已按语言生成，如需 hreflang 交叉声明可在 `layouts/sitemap.xml` 自定义。
