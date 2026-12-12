# 内链一致性审计（19 语 × 14 篇）

审计时间：2026-12-12
范围：`content/articles/` 下 14 篇英文原文 + 19 个语种各 14 篇译文（共 280 个文章页）

## 结论

翻译稿的内部链接已与英文版**逐条对齐**：数量、出现顺序、目标地址三方面完全一致，锚文本全部为本地语言。每语种链接总量均为 617 条。

## 本轮修正

| 问题 | 影响范围 | 处理 |
|---|---|---|
| 西语缺第 2 篇（上次写稿被中断） | `guangdong-auto-parts-hubs.es.md` 整篇缺失 | 从会话记录中恢复已写部分（15.9k 字符），续写余下章节（缺点、FAQ、41 条 Related、CTA），现为 50 链接 / 10×h2 / 11×h3 / 8 FAQ / 16 表格行，与英文逐项相等 |
| Related Resources 列表被大幅删减 | es 碳纤维篇 5/32、pt 与 de 中国集群篇 5/42 | 按英文原顺序与分组重建，锚文本沿用同语种站内既有译法，说明文字统一 |
| 锚文本未翻译（仅正文说明被翻译） | sv 34 处、nb 66 处、fi 14 处、da 56 处 | 统一为 13 条英文标题的固定译法后精确替换 |
| 泰语 1 处锚文本残留英文 | th 碳纤维篇 | 补译 |
| 4 个章节标题未翻译 | da/hu/kk/nb/sv 共 13 处 | 逐语种补译 |
| **表格不渲染** | pt / de 中国集群篇各 2 张表（行间夹空行、缺分隔行） | 补分隔行、去空行，表格管道符数由 76 恢复为 87，与英文一致；页面上 `<table>` 由 0 变为 2 |
| **CTA 全站指向 404** | 280 个文章页的 `/about.html#rfq` | 按站点既有约定改为 `/<lang>/contact/#rfq`（首页 CTA 本就使用该地址） |
| 韩语品牌词污染 | ko 8 篇 CTA 被机翻成「Google 팀」 | 改为「저희 팀」 |

## 遗留问题（英文原文同样存在，非翻译缺陷）

### 1. 29 个链接目标尚未建页 — 影响 8,260 处 href

14 篇文章里引用了 29 个"规划中但还没写"的子页面，全部 20 个语种都指向它们：

- `quality-control/`：`chinese-auto-parts-quality`（560）、`auto-parts-certifications`（480）
- `sourcing-process/`：`how-to-vet-auto-parts-suppliers`（560）、`how-to-import-auto-parts-from-china`（380）、`auto-parts-moq-lead-time`（320）
- `logistics/`：`shipping-auto-parts-from-china`（380）、`auto-parts-hs-code-duty`（100）
- `product-categories/`：`ev-parts`（340）、`carbon-fiber-parts`（120）、`off-road-parts`（80）
- `china-auto-part-sourcing-guide/`：8 篇（各 280）
- `auto-parts-terms/`：7 篇（各 280）
- `china-auto-parts-supply-chain`（340）、`industry-knowledge/oem-vs-aftermarket-parts`（100）

三条出路：① 补写这 29 篇（× 20 语）；② 先把链接改指向对应的 13 个主题页；③ 暂时去掉超链接只保留文字。

### 2. 一处错拼 — 20 条（每语种 1 条），已修正

`guangzhou-wholesale-auto-parts-markets` 一文原链接到
`industrial-clusters-markets/guangzhou-auto-parts-hubs/`（该地址不存在）。
按上下文「covers the wider Pearl River Delta」，用户确认改为 `guangdong-auto-parts-hubs`，
全站 20 处已替换，并同步加上各语言前缀。

遗留：该链接的锚文本仍是「Our Guangzhou wholesale market resource list」，
与目标页（Guangdong）语义略有偏差，待确认是否改写锚文本。

### 3. 译文内链不带语言前缀 — 已处理

所有正文链接原写成 `https://pepveri.com/resources/...`，日文页点进去会落到英文页。

已批量处理：**目标页在本语言存在时**加语言前缀，否则保持原样。

| 项目 | 每语种条数 |
|---|---|
| 加前缀（兄弟文章 190 + CTA 14 + 错拼修正后 1） | **205** |
| 目标页尚不存在、保持原样 | 413 |
| 合计 | 617 |

19 语共改写 3,629 处。构建后带语言前缀且 404 的链接为 **0**。
剩余 413 条（每语种）指向 28 个未创建页面，等页面补齐后再统一加前缀。

## 复现方式

```bash
cd /tmp/mt && python3 linkcheck.py      # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py     # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet      # 构建 662 页
```

---

# 第二批：china-auto-part-sourcing-guide 9 篇（2026-12-12）

新增 9 篇英文 + 171 篇译文后重新审计，文章总数 23 篇 / 20 个语种。

## 结论

每语种 989 条正文内链，数量、出现顺序、目标地址与英文版**逐条一致**；锚文本 0 处残留英文（19 语全部 clean）。

| 项目 | 每语种条数 |
|---|---|
| 加语言前缀（兄弟文章 + CTA） | **477** |
| 目标页未建、保持英文绝对地址 | 512 |
| 合计 | 989 |

19 语共改写 9,063 处。带语言前缀且 404 的链接为 **0**。

说明：新增 9 篇互相引用密集（Related Resources 各 35–49 条），且这 9 篇的兄弟文章此前只有英文，因此在旧语种文件里也补加了前缀——旧 266 篇每篇约有 9 条链接由 `https://pepveri.com/resources/...` 变为 `https://pepveri.com/<lang>/resources/...`。

## 新增的死链

这批文章引用了 5 个此前没有的目标：

- `product-categories/carbon-fiber-parts`（6）
- `logistics/auto-parts-hs-code-duty`（5）
- `industry-knowledge/oem-vs-aftermarket-parts`（5）
- `product-categories/off-road-parts`（4）
- `ev-parts/automotive-ev-parts-sourcing-basics`（1）

累计未建页目标 33 个，全站死链 href 由 8,260 增至 **10,240**（512 × 20 语）。处理方案仍是三条：补写 / 改指现有 13 个主题页 / 去掉超链接。

## 复现方式

```bash
cd /tmp/mt2 && python3 loc.py                 # 内链本地化（--apply 写入）
cd /tmp/mt && python3 linkcheck.py            # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py           # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet            # 构建 842 页
```


---

# 第三批：auto-parts-terms 7 篇（2026-12-12）

新增 7 篇英文 + 133 篇译文后，每语种 1,195 条正文内链，数量、出现顺序、目标地址与英文版逐条一致；英文锚文本 0 处残留。

| 项目 | 每语种 | 19 语合计 |
|---|---|---|
| 带本语言前缀（兄弟文章 + CTA） | 740 | 14,060 |
| 目标页未建、保持英文绝对地址 | 455 | 8,645 |
| 合计 | 1,195 | 22,705 |

本批新写入 4,997 处前缀（上一批已有 9,063 处保持不变）。

## 死链变化

这 7 篇正好命中存量中最集中的 7 个死链目标，入库后 3,819 条译文链接全部加上本语言前缀（0 条仍指向英文），转为有效链接：

- aftermarket-auto-parts-sourcing-china-quality-tiers
- carbon-fiber-auto-parts-prepreg-wet-layup-dry-carbon
- carbon-fiber-vs-fiberglass-auto-parts-differences
- cnc-machined-auto-parts-sourcing-china
- forged-vs-cast-wheels-sourcing-china
- oe-oem-vin-genuine-aftermarket-parts-difference
- oe-part-number-sourcing-auto-parts-china

全站死链 href 从 10,240 降至 **8,645**，未建页目标从 33 降至 **28**。新文章自身引入 104 条指向未建页的链接（18 个目标），主要是 `hs-code-carbon-fiber-auto-parts`、`payment-terms-china-auto-parts`、`oem-vs-aftermarket-parts` 等。

## 复现方式

```bash
cd /tmp/mt2 && python3 loc.py                  # 内链本地化（--apply 写入）
cd /tmp/mt && python3 linkcheck.py             # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py            # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet             # 构建 982 页
```


---

# 第四批：supplier audit 5 篇（2026-12-12）

新增 5 篇英文 + 95 篇译文后，每语种 1,280 条正文内链，数量、顺序、目标与英文逐条一致；英文锚文本 0 处残留。

| 项目 | 每语种 | 19 语合计 |
|---|---|---|
| 带本语言前缀 | 859 | 16,321 |
| 目标页未建、保持英文绝对地址 | 421 | 7,999 |
| 合计 | 1,280 | 24,320 |

本批新写入 2,261 处前缀。

## 死链变化

这 5 篇命中存量中的 5 个死链目标（approved-vendor-list、compliance-certifications、carbon-fiber-material-traceability、factory-capacity-audit、virtual-factory-audit），此前每语合计 69 条引用、19 语共 1,311 条，全部转为本语言有效链接。新文章自身引入 665 条指向未建页的链接，净减少 646 条。

全站死链 href 从 8,645 降至 **7,999**，未建页目标从 28 降至 24（其中 `/contact` 是统计误报，实际 23 个）。剩余主要是 `quality-control`、`logistics`、`how-to-import-auto-parts-from-china`、`auto-parts-moq-lead-time` 等。

## 复现方式

```bash
cd /tmp/mt2 && python3 loc.py                  # 内链本地化（--apply 写入）
cd /tmp/mt && python3 linkcheck.py             # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py            # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet             # 构建 1,082 页
```


---

# 第五批：product development 3 篇（2026-12-12）

新增 3 篇英文 + 57 篇译文后，每语种 1,348 条正文内链，数量、顺序、目标与英文逐条一致；英文锚文本 0 处残留。

| 项目 | 每语种 | 19 语合计 |
|---|---|---|
| 带本语言前缀 | 971 | 18,449 |
| 目标页未建、保持英文绝对地址 | 377 | 7,163 |
| 合计 | 1,348 | 25,612 |

本批新写入 2,128 处前缀。全站死链 href 从 7,999 降至 **7,163**。这批文章的 3 个目标此前几乎未被存量引用（新增死链很少），净变化来自这 3 篇新页面消化了少量存量引用。剩余未建页目标仍是 `quality-control`、`logistics`、进口流程、MOQ 交期等。

## 复现方式

```bash
cd /tmp/mt2 && python3 loc.py                  # 内链本地化（--apply 写入）
cd /tmp/mt && python3 linkcheck.py             # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py            # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet             # 构建 1,142 页
```


---

# 第六批：category + trade terms 5 篇（2026-12-12）

新增 5 篇英文 + 95 篇译文后，每语种 1,434 条正文内链，数量、顺序、目标与英文逐条一致；英文锚文本 0 处残留。

| 项目 | 每语种 | 19 语合计 |
|---|---|---|
| 带本语言前缀 | 1,169 | 22,211 |
| 目标页未建、保持英文绝对地址 | 265 | 5,035 |
| 合计 | 1,434 | 27,246 |

本批新写入 3,762 处前缀。这 5 篇命中存量中的 5 个高频死链目标（此前每语合计约 2,320 条引用），全部转为本语言有效链接。**全站死链 href 从 7,163 降至 5,035**，未建页目标从约 23 降至 **16**（其中 `/contact` 是统计误报，实际 15）。剩余主要是 `quality-control`（82）、进口流程（34）、MOQ 交期（32）、供应商筛选（29）、物流（20）等。

## 复现方式

```bash
cd /tmp/mt2 && python3 loc.py                  # 内链本地化（--apply 写入）
cd /tmp/mt && python3 linkcheck.py             # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py            # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet             # 构建 1,242 页
```


---

# 第七批：shipping 2 篇（2026-12-12）

新增 2 篇英文 + 38 篇译文后，每语种 1,462 条正文内链，数量、顺序、目标与英文逐条一致；英文锚文本 0 处残留。

| 项目 | 每语种 | 19 语合计 |
|---|---|---|
| 带本语言前缀 | 1,205 | 22,895 |
| 目标页未建、保持英文绝对地址 | 257 | 4,883 |
| 合计 | 1,462 | 27,778 |

本批新写入 684 处前缀。全站死链 href 从 5,035 降至 **4,883**。

注意：`packing-auto-parts-sea-freight` 的存量死链（100/语）已全部消化；但 `shipping-auto-parts-from-china` 的新页落在 `sourcing-considerations/incoterms-landed-cost-payment/`，而仍有 20/语 的存量链接指向旧路径 `auto-parts-sourcing-basics/logistics/shipping-auto-parts-from-china`，路径不同无法自动消化——需人工决定改指新路径或另建旧路径页。

## 复现方式

```bash
cd /tmp/mt2 && python3 loc.py                  # 内链本地化（--apply 写入）
cd /tmp/mt && python3 linkcheck.py             # 逐篇比对链接序列
cd /tmp/mt && python3 verify_all.py            # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet             # 构建 1,282 页
```


---

# 全站死链清零（2026-12-13）

第七批后剩余 14 个未解析目标：`/contact` 为统计误报（20 个语言页真实存在，检测脚本只扫 articles/hubs 目录）；其余 13 个是早期文章指向"计划中但从未撰写"的姊妹页的存量死链。处理方式：把这 13 个目标全部改指到语义最贴近的真实页面，英文与 19 语译文正文同步替换（共 5,140 处 = 257/语 × 20），再重跑本地化给译文加本语言前缀（新增 4,883 处）。

| 旧死链目标（末段） | 引用/语 | 改指到的真实页面 |
|---|---|---|
| quality-control/chinese-auto-parts-quality | 41 | auto-parts-terms/aftermarket-auto-parts-sourcing-china-quality-tiers |
| quality-control/auto-parts-certifications | 41 | supplier-verification-factory-audit/auto-parts-compliance-certifications |
| sourcing-process/how-to-import-auto-parts-from-china | 34 | incoterms-landed-cost-payment/landed-cost-auto-parts-import |
| sourcing-process/auto-parts-moq-lead-time | 32 | product-development-customization/auto-parts-product-development-workflow |
| sourcing-process/how-to-vet-auto-parts-suppliers | 29 | supplier-verification-factory-audit/approved-vendor-list-auto-parts-suppliers |
| logistics/shipping-auto-parts-from-china | 20 | incoterms-landed-cost-payment/shipping-auto-parts-from-china |
| china-auto-parts-supply-chain | 20 | china-auto-part-sourcing-guide（hub） |
| product-categories/ev-parts | 19 | category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china |
| product-categories/carbon-fiber-parts | 6 | product-development-customization/carbon-fiber-auto-parts-product-development-workflow |
| logistics/auto-parts-hs-code-duty | 5 | incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts |
| industry-knowledge/oem-vs-aftermarket-parts | 5 | auto-parts-terms/oe-oem-vin-genuine-aftermarket-parts-difference |
| product-categories/off-road-parts | 4 | category-auto-parts-sourcing-guides（hub） |
| ev-parts/automotive-ev-parts-sourcing-basics | 1 | category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china |

**结果**：未解析目标 14 → **1（仅 /contact 误报，实际有效）**；唯一内部目标数 59 → 48；每语种内链总数保持 1,462 不变，全部指向真实存在的本语言页面。

校验：linkcheck 19/19 语全部 clean（链接数/顺序/目标差异 0、英文锚文本 0）；verify_all 结构差异 0、front matter 问题 0；Hugo 构建成功 1,282 页。

## 复现方式

```bash
cd /tmp/mt2 && python3 fix_deadlinks.py --apply    # 13 个死链目标改指到真实页面
cd /tmp/mt2 && python3 loc.py --apply              # 译文链接加本语言前缀
cd /tmp/mt && python3 linkcheck.py                 # 未解析目标应为 1（/contact 误报）
cd /tmp/mt && python3 verify_all.py                # 结构 + 残留英文 + front matter
cd pepveri-hugo && hugo -D --quiet                 # 构建 1,282 页
```
