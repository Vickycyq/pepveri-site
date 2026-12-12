# 翻译进度（45 篇 × 19 语）

方式：结构化机翻（逐行/逐表格单元格，链接与加粗占位保护），全部 `draft: true`，未发布。
英文原文 45 篇（industrial clusters 14 + china-auto-part-sourcing-guide 9 + auto-parts-terms 7 + supplier audit 5 + product development 3 + category/trade terms 5 + shipping 2）。全部 19 语言 × 45 篇 + 13 主题页已完成。

| 语言 | 文章 | 主题页 |
|---|---|---|
| es | 45/45（首篇人工精译） | 13/13 |
| pt | 45/45（首篇人工精译） | 13/13 |
| de | 45/45（首篇人工精译） | 13/13 |
| fr | 45/45 | 13/13 |
| it | 45/45 | 13/13 |
| pl | 45/45 | 13/13 |
| ru | 45/45 | 13/13 |
| hu | 45/45 | 13/13 |
| th | 45/45 | 13/13 |
| vi | 45/45 | 13/13 |
| id | 45/45 | 13/13 |
| ja | 45/45 | 13/13 |
| ko | 45/45 | 13/13 |
| sv | 45/45 | 13/13 |
| nb | 45/45 | 13/13 |
| fi | 45/45 | 13/13 |
| da | 45/45 | 13/13 |
| kk | 45/45 | 13/13 |
| uz | 45/45 | 13/13 |

合计 437 / 437 篇译文 + 247 个主题页（不含英文 13 个）。

## 2026-12-12 第二批：china-auto-part-sourcing-guide 9 篇

来源：`~/Desktop/pepveri/auto part sourcing guide/` 下 9 个 md（含 frontmatter、JSON-LD、H1、FAQ 手风琴、Related、CTA）。

| slug | weight | 说明 |
|---|---|---|
| find-reliable-auto-parts-suppliers | 10 | 供应商发现与初筛全流程 |
| china-auto-parts-sourcing-channels | 20 | 四渠道对比 |
| sourcing-auto-parts-alibaba-1688 | 30 | 平台操作与验真 |
| factory-trader-distributor-wholesaler | 40 | 四类供应商辨别 |
| verify-auto-parts-suppliers-bulk-orders | 50 | 大货前尽调清单 |
| why-work-with-sourcing-agent | 60 | 代理费用与价值 |
| auto-parts-trade-shows-referrals | 70 | 展会与转介绍 |
| china-auto-parts-export-data-trends | 80 | 出口数据解读 |
| carbon-fiber-composite-factories-china | 90 | 碳纤维工厂分层 |

转换处理：
- 原文件的 `slug` / `canonical` 转成 `url`（加尾斜杠），JSON-LD 的 FAQPage 抽成 front matter `faqs`（8 条，正文手风琴与之逐字一致），H1 与 `<script>` 移除（模板已生成三型 JSON-LD）。
- `lead` = `description`；`category` 统一 `auto-parts-sourcing-basics`，`categoryTitle` 沿用同语种既有译法（不重新机翻，避免同一栏目出现两种叫法）。
- 3 处 `about.html#rfq` 改为 `contact/#rfq`（全站既有约定）。

机翻兜底修复（批量脚本逐条验证）：
- 部分批次请求失败会静默返回英文 → 逐语种补译 335 行正文 + 59 条 FAQ 字段（ru/fr/pl/fi/th/vi/sv/da/ja/ko）。
- 法语的 `] (` 空格断链 23 处、印尼语 `[文字] kami (url)` 被拆 23 处 → 合并回 `](url)`。
- de 篇 1 处 `(@p1@@)` 占位符泄漏 → 按英文原句补回目标 URL。
- 机翻给字段套了引号并二次转义（`\"…\"`）→ 统一清洗并重新序列化 front matter（60 个文件）。
- 4 个标题机翻未生效（fr/ru/pl/kk）→ 补译。
- 19 语共 104 条英文锚文本残留 → 补译；3 条 MT 无法处理的（Forged vs Cast、Prepreg…）人工译。

## 质量校验（全部通过）

- 结构：表格行数、`<details>` 数、h2/h3、`**` 加粗与英文逐项一致（4 篇人工译文除外，见下）。
- 无未翻译的英文残留（正文 >30 字符的行与英文原文重合数为 0；front matter 标题/描述/FAQ 与英文重合数为 0）。
- 无占位符泄漏（`@@pN@@` / `@pN@@` 全库为 0）。
- 构建 842 个页面；文章页 460 个（20 语 × 23），Article + BreadcrumbList + FAQPage 三型 JSON-LD 齐全，每页 8 条 FAQ。
- 每语种 989 条内链，数量/顺序/目标与英文逐条一致；其中 477 条指向本语言页面，512 条因目标页未建保持英文绝对地址。

## 已知待人工校订

1. `china-auto-parts-industrial-clusters`（es/pt/de）与 `carbon-fiber-auto-parts-clusters`（es）为人工译文，正文完整但**缺少英文版的 30+ 条内链**（写作时写成纯文本），表格行数比英文少约 11 行。
2. 机翻草稿建议由母语者过一遍再发布，重点：fr/de/es 的习语与术语（如 “bait and switch”）、ja 的复合名词语序（如 “中国の炭素繊維および複合自動車部品産業クラスター”）。
3. 正文里指向 `quality-control`、`product-categories` 等尚未建页的内链，需补页后再接（见 link-audit.md）。


---

# 第三批：auto-parts-terms 7 篇（2026-12-12）

来源：`~/Desktop/pepveri/auto parts terms/`。7 篇均为成品格式（front matter + JSON-LD + H1 + 9 条 FAQ 手风琴 + Related + CTA），每篇 9 条 FAQ（此前各批为 8 条）。

| slug | weight | 主题 |
|---|---|---|
| oe-oem-vin-genuine-aftermarket-parts-difference | 10 | OE/OEM/VIN/副厂件术语辨析 |
| oe-part-number-sourcing-auto-parts-china | 20 | OE 号读取、替代与 RFQ |
| aftermarket-auto-parts-sourcing-china-quality-tiers | 30 | 副厂件四档质量与验真 |
| carbon-fiber-vs-fiberglass-auto-parts-differences | 40 | 碳纤 vs 玻纤鉴别 |
| carbon-fiber-auto-parts-prepreg-wet-layup-dry-carbon | 50 | 三种碳纤维工艺 |
| forged-vs-cast-wheels-sourcing-china | 60 | 锻造 vs 铸造轮毂 |
| cnc-machined-auto-parts-sourcing-china | 70 | CNC 件定制采购 |

转换脚本 `/tmp/mt2/import_terms.py`；翻译脚本 `/tmp/mt2/run_terms.py`（复用 `run_new.py`），19 语耗时约 42 分钟。全部 `draft: true`。

## 校验结果

- `verify_all.py`：结构差异 0、残留英文正文行 0、front matter 与英文重合 0
- `linkcheck.py`：19 语每语 989→1,195 条链接，数量/顺序/目标 0 差异、英文锚文本 0
- `hugo -D`：982 页（原 842），auto-parts-terms hub 从空态 noindex 变为 7 张卡片正常索引
- 文章页抽查：每页 9 条 FAQ JSON-LD + 9 个手风琴 + 表格齐全，hreflang 21 条

## 本批修掉的机翻问题

- 批次静默返回英文：104 行正文 + 27 条 FAQ 字段补译
- 法语/北欧排版空格拆断链接 13 处（`] (` → `](`），涉及 44 个文件
- sv/nb/da 4 条 H2 标题、es/ru/uz 7 条 front matter 字段因翻译端点限流改为人工翻译
- 42 条残留英文锚文本：优先复用同语言同链接的众数译法，剩余 13 条改用目标页本地化标题（`fix_anchors3.py` / `fix_anchors4.py`）


---

# 第四批：supplier audit 5 篇（2026-12-12）

来源：`~/Desktop/pepveri/supplier audit/`。5 篇均为成品格式，每篇 9 条 FAQ。这是首批 `category: sourcing-considerations` 的文章（前三批均为 `auto-parts-sourcing-basics`）。

| slug | weight | 主题 |
|---|---|---|
| approved-vendor-list-auto-parts-suppliers | 10 | 审核后的供应商评级与 AVL 管理 |
| auto-parts-compliance-certifications | 20 | IATF 16949 / ECE / CCC 与进口规则 |
| carbon-fiber-material-traceability | 30 | 碳纤维批次追溯 |
| factory-capacity-audit-auto-parts | 40 | 工厂产能审核 |
| virtual-factory-audit-auto-parts | 50 | 远程视频验厂 |

## 分类标题本地化

`categoryTitle` 取 `Sourcing Considerations` 的 19 语译法，其中 es/de 复用 `data/resources.yaml` 既有 i18n（`Decisiones de abastecimiento` / `Beschaffungsentscheidungen`），其余 17 语新译。西语文章面包屑渲染为 `Inicio / Recursos / Decisiones de abastecimiento / Auditoría y verificación de proveedores`。

## 校验结果

- `verify_all.py`：结构差异 0、残留英文正文行 0、front matter 与英文重合 0
- `linkcheck.py`：19 语每语 1,280 条链接，数量/顺序/目标 0 差异、英文锚文本 0
- `hugo -D`：1,082 页（原 982），supplier-verification-factory-audit hub 5 张卡片正常索引
- 每页 9 条 FAQ JSON-LD + 9 个手风琴 + 表格齐全

## 本批修掉的机翻问题

- 208 行正文 + 53 条 FAQ 字段静默返回英文，已补译
- 匈牙利语把 `] szóló útmutatónk (url)` 拆成三段 → 扩展 `fix_links.py` 的 MERGE 规则（允许多个词）
- kk/uz 共 4 条 front matter 字段 + 1 条 H2 标题因端点限流改为人工翻译
- 31 条残留英文锚文本：两级脚本替换为同语言众数译法或目标页本地化标题，最后 1 条 sv 用同链接的既有译法补齐


---

# 第五批：product development 3 篇（2026-12-12）

来源：`~/Desktop/pepveri/product development/`。3 篇均为成品格式，每篇 9 条 FAQ。category 同上一批为 `sourcing-considerations`，hub 为 `product-development-customization`（此前为空态，现已 3 张卡片正常索引）。

| slug | weight | 主题 |
|---|---|---|
| auto-parts-product-development-workflow | 10 | 定制开发七道门：DFM/样品/模具/试产/PPAP |
| auto-parts-tooling-mold-making-china | 20 | 模具所有权、交期与付款陷阱 |
| carbon-fiber-auto-parts-product-development-workflow | 30 | 碳纤件 3D 扫描→模具→铺层→固化 |

`categoryTitle` 复用 `cat_sourcing.json`（es/de 用 resources.yaml 既定译法）。脚本 `/tmp/mt2/import_product.py` + `/tmp/mt2/run_product.py`（19 语约 12 分钟）。全部 `draft: true`。

## 校验结果

- `verify_all.py`：结构差异 0、残留英文正文行 0、front matter 与英文重合 0
- `linkcheck.py`：19 语每语 1,348 条链接，数量/顺序/目标 0 差异、英文锚文本 0
- `hugo -D`：1,142 页（原 1,082）；每篇 9 条 FAQ JSON-LD + 9 个手风琴 + 3 个表格齐全，hreflang 21 条

## 本批修掉的机翻问题

- 63 行正文 + 7 条 FAQ 字段静默返回英文，已补译
- 法语/北欧排版空格拆断链接 10 处（15 文件）
- es 一篇 title/description/lead 因端点限流人工翻译
- de 1 处 `(@p1@@)` 占位符按英文原句补 URL
- 约 40 条英文锚文本：两级脚本替换为同语言众数译法或目标页本地化标题


---

# 第六批：category + trade terms 5 篇（2026-12-12）

来源：`~/Desktop/pepveri/category/`（1 篇）与 `~/Desktop/pepveri/Trade Terms/`（4 篇）。每篇 9 条 FAQ。category 为 `sourcing-considerations`，分属两个 hub：`category-auto-parts-sourcing-guides`（EV 篇）与 `incoterms-landed-cost-payment`（4 篇）。

| slug | weight | 主题 | hub |
|---|---|---|---|
| sourcing-ev-auto-parts-from-china | 10 | 电动车配件合规/运输/适配 | category guides |
| incoterms-for-auto-parts-import | 10 | EXW/FOB/CIF/DAP/DDP 对比 | incoterms |
| landed-cost-auto-parts-import | 20 | 到岸成本计算 | incoterms |
| payment-terms-china-auto-parts | 30 | T/T、L/C、Escrow、付款风险 | incoterms |
| hs-code-carbon-fiber-auto-parts | 40 | 碳纤件 HS 归类与关税 | incoterms |

两个 hub 此前均为空态，现已分别 1 / 4 张卡片正常索引。脚本 `/tmp/mt2/import_cat_trade.py` + `/tmp/mt2/run_cat_trade.py`（19 语约 17 分钟）。全部 `draft: true`。

## 校验结果

- `verify_all.py`：结构差异 0、残留英文正文行 0、front matter 与英文重合 0
- `linkcheck.py`：19 语每语 1,434 条链接，数量/顺序/目标 0 差异、英文锚文本 0
- `hugo -D`：1,242 页（原 1,142）；每篇 9 条 FAQ JSON-LD + 9 个手风琴 + 3–4 个表格齐全，hreflang 21 条

## 本批修掉的机翻问题

- 119 行正文静默返回英文，已补译
- 法语 4 处 `] (` 在文件末尾（fix_links 常规扫描后仍残留），单独重跑归一
- 德语一段漏 2 处加粗、表格混入葡语 `Custo total no destino`，人工修正
- 瑞典语 4 条 FAQ `<summary>` 问句残留英文，人工翻译
- 哈萨克语 1 处 `(@p1@@)` 占位符按英文原句补 URL
- 约 44 条英文锚文本两级脚本清零


---

# 第七批：shipping 2 篇（2026-12-12）

来源：`~/Desktop/pepveri/Shipping/`。2 篇均 9 条 FAQ，category `sourcing-considerations`，都落在 `incoterms-landed-cost-payment` hub（现 6 张卡片）。

| slug | weight | 主题 |
|---|---|---|
| shipping-auto-parts-from-china | 50 | 海运/空运/LCL/FCL/铁路对比与计费重 |
| packing-auto-parts-sea-freight | 60 | 海运包装防损、木箱、防潮、熏蒸 |

脚本 `/tmp/mt2/import_shipping.py` + `/tmp/mt2/run_shipping.py`（19 语约 6 分钟）。全部 `draft: true`。

## 校验结果

- `verify_all.py`：结构差异 0、残留英文正文行 0、front matter 与英文重合 0
- `linkcheck.py`：19 语每语 1,462 条链接，数量/顺序/目标 0 差异、英文锚文本 0
- `hugo -D`：1,282 页（原 1,242）；每篇 9 条 FAQ JSON-LD + 9 个手风琴 + 3–6 个表格齐全，hreflang 21 条

## 本批修掉的机翻问题

- 正文静默返回英文少量行，已补译
- 3 处 `] (` 链接拆散（10 文件）
- sv 1 条 H2 标题因端点限流人工翻译
- 约 11 条英文锚文本两级脚本清零
