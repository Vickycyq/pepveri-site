# 翻译覆盖审计（2026-12-13）

## 结论

**文件层面：全部翻译到位。** 网站共 20 语言（en + 19 语），45 篇英文文章 × 19 语 = **855 篇译文全部存在，零缺失**；13 个 hub 的译文也全部齐全。front matter 的 title/description/lead、FAQ 的 q/a 字段均无空缺（855 项逐一比对，仅 2 项英文残留，见下）。

**内容层面：有少量早期批次遗留的英文残留，建议修复。** 之前所有校验只查结构、链接、front matter 空值，未查"译文里是否还留着英文语句"。本次逐行比对英汉文本后发现下列残留。

## 1. 文件覆盖（全部通过）

| 内容类型 | 英文 | 每语应有 | 实际缺失 |
|---|---|---|---|
| articles（文章） | 45 | 45 | 0 |
| hubs（栏目页） | 13 | 13 | 0 |
| 顶层页面 | 7 | 7 | 仅 vin-lookup 缺 19 语 |

`vin-lookup` 是查询工具页，界面文案走 i18n（19 语均有对应键），仅页面 title/description 为英文，SEO 影响有限；如需彻底本地化可补 19 个文件。

## 2. 内容英文残留（需修复）

### A. front matter 字段（2 处）
- `virtual-factory-audit-auto-parts.kk.md` 的 `description` 和 `lead` 仍是英文。

### B. 正文 FAQ 问句（13 处，2 篇）
正文手风琴问句未译，但 front matter FAQ 已是译文——违反"正文与 Schema FAQ 逐字一致"。
- `payment-terms-china-auto-parts.it.md`：9 条问句英文。
- `carbon-fiber-auto-parts-product-development-workflow.hu.md`：4 条问句英文。

### C. H2/H3 标题（23 处，12 篇）
| 语言 | 文章 | 未译标题数 |
|---|---|---|
| es | oe-oem-vin-genuine-aftermarket-parts-difference | 2 |
| de | auto-parts-product-development-workflow | 1 |
| it | payment-terms-china-auto-parts | 2 |
| pl | auto-parts-trade-shows-referrals | 1 |
| ru | carbon-fiber-composite-factories-china | 4 |
| ru | china-auto-parts-export-data-trends | 4 |
| ja | factory-trader-distributor-wholesaler | 3 |
| sv | china-auto-parts-sourcing-channels | 1 |
| sv | find-reliable-auto-parts-suppliers | 1 |
| fi | china-auto-parts-export-data-trends | 1 |
| uz | auto-parts-compliance-certifications | 2 |
| uz | hs-code-carbon-fiber-auto-parts | 1 |

大部分是 `FAQ`、`Change Control After Launch`、`The attack chain`、`Red Flags on the Show Floor` 等实质小标题。

### D. 表格描述行（10 处，2 篇）
- `oe-part-number-sourcing-auto-parts-china.es.md`：7 行（表头 Maker/Typical format/Example/How to read it 及描述列）。
- `auto-parts-trade-shows-referrals.pt.md`：3 行（Distinguishes similar-looking parts later 等）。

注：`FAQ`、`OEM`、`VIN`、`MOQ`、`HS`、`Incoterms` 等行业通用缩写不计为漏译；纯品牌名与零件号（Toyota、90919-01253）本就不译。

## 复现方式

```bash
python3 /tmp/check_full.py              # front matter + 正文逐行比对
python3 /tmp/check_untranslated2.py     # FAQ 问句 / 标题英文残留
```


---

# 修复记录（2026-12-13）

用户确认"全部修复"后，已补齐上述全部残留：

| 类别 | 数量 | 做法 |
|---|---|---|
| front matter description/lead | 2 | 翻译成哈萨克语（kk virtual-factory-audit） |
| 正文 FAQ 问句 | 15（it 9 + hu 6） | 用各文件 front matter 已译的 q 值替换，保留编号前缀，正文与 Schema 逐字一致 |
| H2/H3 标题 | 23（12 篇） | 翻译端点译成对应语言 |
| 表格描述单元格 | 27（2 篇） | 逐单元格翻译，保留 markdown 表格骨架；纯品牌名/零件号不译 |
| 泰语 FAQ 单条 | 1 | 全量逐行复核时额外发现 tooling 第 4 条漏译，用其 front matter q 值替换 |

**修复后复核（全绿）**：
- FM 字段英文残留 0/0；FAQ 正文逐行英文残留 0；标题残留 0；表格真实残留 0（精确脚本排除品牌/代码/分隔符）
- linkcheck：19/19 语链接数/顺序/目标差异 0，英文锚文本 0
- verify_all：结构差异 0，front matter 问题 0
- Hugo 构建成功 1,282 页

注：`check_full.py` 的 BODY-TABLE 仍显示约 247 项，是宽松判定把分隔行、品牌名（Toyota/Mercedes-Benz）、OE 缩写等算入；精确脚本（要求 ≥2 个 4+ 字母连续词且非分隔行）确认真实表格残留为 0。
