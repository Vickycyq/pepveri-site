# Pepveri 站点 SEO 检查报告（2026-12-13 更新）

范围：1,301 页面（20 语言，含草稿）· 构建：`hugo -D --quiet`

## 一句话结论

技术 SEO 全部就绪：canonical / hreflang / OG / Twitter / JSON-LD / meta description / 图片尺寸 全站覆盖。上线前唯一硬性动作是把 900 篇 `draft: true` 放开。

---

## 一、本次修复（2026-12-13）

| 问题 | 影响面 | 处理方式 | 结果 |
|---|---|---|---|
| Article 结构化数据缺 `image` | 900 篇文章 | article.html 的 $article 加 image = og-default.jpg 绝对地址 | 900 篇 Schema 含 image |
| 非文章页没有任何结构化数据 | 381 页 | baseof.html 输出 Organization + WebSite + WebPage（含 logo/email/电话/地址） | JSON-LD 901 → **1,300 页** |
| 全站 `<img>` 无 width/height（CLS） | 1,281 页 | 按图片实际尺寸给所有模板的 img 补 width/height（logo 1242×200、产品图 1200×900、svc 1000×625、about 1920×1440、品牌 400×250 等） | 缺尺寸图片 **1,281 → 0** |
| vin-lookup 只有英文页，界面文案 136 个 vl.* 键 19 语全缺 | 1 页 × 19 语 | 翻译 136 键写入各语 i18n，生成 19 个语言页并本地化 title/description | 20 语页齐全，hreflang 21/页 |
| 页面标题跨语言重复（de/sv/pl "Kontakt"、sv/da/nb "Om Pepveri"） | 10 页 | 给 i18n title 加国别/品类语境 | 重复 10 → **4 页**（仅 da/nb hub 同形词，自然语言现象） |

---

## 二、SEO 现状（修复后）

| 检查项 | 覆盖 | 状态 |
|---|---|---|
| `<title>` | 1,301 / 1,301 | ✅ |
| meta description | 1,300 / 1,300（`/en/` 跳转页除外） | ✅ |
| canonical | 1,301 / 1,301 | ✅ |
| hreflang（含 x-default，21 条/页） | 1,300 / 1,300 | ✅ |
| OG / Twitter 卡片 | 1,300 / 1,300 | ✅ |
| JSON-LD（文章 Article+ Breadcrumb+ FAQ；非文章 Organization+ WebSite+ WebPage） | 1,300 / 1,300 | ✅ |
| 图片 width/height | 全站 | ✅ |
| 描述重复 | 0 | ✅ |
| canonical 重复 | 0 | ✅ |
| noindex（空 hub） | 121 页 | ✅ 有意为之 |

`/en/index.html` 是 `defaultContentLanguageInSubdir=false` 生成的 meta refresh 跳转页，已 `noindex` 且 robots.txt `Disallow: /en/`，无 title/description 属正常，不影响 SEO。

---

## 三、上线前待处理（非本次技术项）

1. **900 篇 `draft: true`** —— 生产构建只出约 380 页，绝大多数文章与译文不发布。上线前统一 `draft: false`。
2. **标题超长 450 页（66–70 字符）** —— 模板已在 >65 时去掉品牌后缀、>70 时截断到 68 字符；剩余为译文标题偏长，多为 CJK/乌兹别克语，Google 会自行截断，不建议机器截断切在词中。
3. **短描述 26 页（<60 字符）** —— 集中在日语/韩语，CJK 字符信息密度高，实际不短，属阈值误报。
4. **机翻质量** —— 19 语为机翻，建议 fr/de/es/ja 主力市场人工过一遍术语一致性。
5. **图片体积** —— 全 JPG/PNG，最大 478 KB，0 张 WebP；可批量转 WebP（纯前端，不动内容）。
6. **空 hub 进 sitemap** —— 121 个 noindex 页仍在 sitemap，Google 会忽略，Search Console 会报 Excluded by noindex；需要可自定义 sitemap 模板排除。

---

## 四、复现命令

```bash
cd pepveri-hugo
hugo -D --quiet                       # 1,301 页（含草稿）
python3 /tmp/seo_scan.py              # 标签覆盖扫描
python3 /tmp/seo_deep.py              # 重复/长度/hreflang 分析
cd /tmp/mt && python3 linkcheck.py    # 内链一致性
python3 verify_all.py                 # 结构 + front matter
```
