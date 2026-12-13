# Pepveri SEO + GEO 审计整改报告（2026-12-13）

依据外部报告 `pepveri-seo-geo-audit` 逐项处理。已修项均已在线上验证（部署 `62f3b07b`，GitHub `8a27044`）。

## 一、已修复并上线

| 报告问题 | 级别 | 处理方式 | 线上验证结果 |
|---|---|---|---|
| llms.txt 三个路径返回首页 HTML（伪文件） | P0 | 生成真实 Markdown：`static/llms.txt`（150 行，站点简介+服务+按 13 主题分组的 45 篇文章绝对 URL 清单）、`llms-full.txt`（432 行全文索引+章节大纲）、`.well-known/llms.txt`；`static/_headers` 指定 `text/markdown`；文末声明"引用请注明 Pepveri" | 三路径均返回 `text/markdown; charset=utf-8`，首行为 `# Pepveri` |
| `/`、`/articles/`、`/hubs/` 三页内容重复 | P0 | 根因：`articles/hubs` 的 section 页已 `render:never`，但 Hugo sitemap 仍列出，Cloudflare 又在无页面时对不存在路径返回首页 200。自定义 `layouts/sitemap.xml` 排除这两个 section（保留全部 hreflang 回链）；新增真正的 `layouts/404.html`（20 语各一份，noindex） | sitemap 每语 67→65 条，hreflang 1300 条完整保留；`/articles/`、`/hubs/`、任意不存路径均返回真正 **404** |
| 首页 5 组 FAQ 无 FAQPage schema | P1 | `baseof.html` 首页 `@graph` 追加 FAQPage（5 问，直接用 `faq.q*/a*` i18n 键，与正文逐字一致）+ BreadcrumbList | 首页 schema = Organization/WebSite/WebPage/**FAQPage/BreadcrumbList**；en/es FAQ 问句与正文 100% 逐字一致 |
| 41/67 标题 >60 字符 | P1 | 模板阈值 65→60：先去品牌后缀，再按词边界截断（`substr` + `replaceRE` 切在空格/标点），避免切词 | 全站 1321 页标题 >65 从 23 → **0**，最长 62（多为 CJK，实际显示不截断） |
| 26 条描述 >160 字符 | P1 | 模板新增 >160 时词边界截断到 ~157 并加省略号 | 全站描述 >160 从 26 → **0**；首页描述 186→155 |
| 未声明 AI 爬虫策略 | P1 | `robots.txt` 为 GPTBot / ChatGPT-User / OAI-SearchBot / ClaudeBot / Claude-User / PerplexityBot / Google-Extended / CCBot 加显式 `Allow: /`，主爬虫附 Sitemap | 线上 9 条 `User-agent:` 声明齐全 |
| 首页 H1 偏泛、无交易词 | P2 | `hero.title/titleAccent` 改为 "China Auto Parts Supplier / Sourced, Inspected, Shipped"，翻译同步 19 语 | 20 语 H1 均含 supplier/供应商类交易词 |
| 首页内链几乎只有语言切换+WhatsApp | P1（30天项） | 新增"主题指南"区块：按 weight 取前 8 个 hub，标题/摘要读各语 front matter，链接指向本语言 hub 页 | 首页新增 8 个主题内链；es/ja/de 抽查 8/8 全部本地化 |

校验无回退：linkcheck 19/19 语链接数/顺序/目标差异 0、英文锚文本 0；verify_all 结构差异 0、front matter 问题 0；Hugo 生产构建（`hugo --minify`）成功，1321 页（1301 + 20 语各一份 404 页）。

## 二、需你提供信息才能完成（未擅自改动）

| 报告问题 | 级别 | 为什么没自动修 / 需要什么 |
|---|---|---|
| 无 GSC 验证、无 GA4/GTM | P0 | 需要你的 Google Search Console 验证码（DNS TXT 或 HTML 文件）、GA4 Measurement ID、GTM Container ID。这些是账号凭证，不能编造。给我后我可在 `layouts/_default/baseof.html` 注入 gtag/GTM 并加验证文件。 |
| Organization 无 `sameAs` | P2 | 需要真实的 LinkedIn / Facebook / TikTok 公司主页 URL。给我链接后加入 `$org` 的 `sameAs` 数组。 |
| 作者非具名（现为 Organization） | P2 | 需要真实作者姓名 + 行业履历（如"10 年深圳汽配采购"）。给信息后我加 Person schema + `worksFor`。我不能虚构资质。 |
| 17 个薄页 <800 词 | P1 | 空 hub 页已有 `noindex,follow`（121 页）；服务页（259–262 词）需内容扩写，属内容创作而非配置修复。若要扩写请指定优先级，我按市场价值排序补写。 |
| 20 语种过泛（kk/uz/th/vi/id） | P2 | 需你决策是否对这些语种 `noindex` 或下线——涉及流量战略，不能擅自改。 |
| 缺真实案例/数据出处 | GEO | 需要真实数字（服务国家数、出货柜数、客户行业分布）。给数据后写入 E-E-A-T 段落。 |

## 三、复现方式

```bash
cd pepveri-hugo
python3 /tmp/gen_llms.py --apply          # 重新生成 llms.txt 三件套
hugo --minify --quiet                     # 生产构建（1321 页）
python3 /tmp/seo_scan.py                  # 标签覆盖（注意：--minify 会让旧正则误报 no-canonical）
cd /tmp/mt && python3 linkcheck.py        # 内链一致性
python3 verify_all.py                     # 结构 + front matter
```

## 四、注意

`seo_scan.py` 的 canonical/description 正则假设属性带引号；生产用 `--minify` 会去掉引号导致该脚本误报 `no-canonical`。真实产物中非 404 页 canonical 100% 覆盖（已用宽正则复核）。
