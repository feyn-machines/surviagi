# SurviAGI 公开数据源与指标试算

2026-12-24 · [Issue #24](https://github.com/feyn-machines/surviagi/issues/24) · [非 X 来源接入规范](../development/non-x-sources.md) · [证据账本方法](evidence-ledger-method.md)

本次用公开文件做离线试算。选取工作任务、模型评测和香港采购三个可重复观测的对象，另用企业调查补充治理背景。以下频率为建议，未接通生产采集、事件抽取或自动发布。

| 研究问题 | 公开来源 | 统计单位 | 建议复核时间 |
|---|---|---|---|
| AI 参与了哪些工作？ | Anthropic Economic Index、O\*NET | 产品内的任务占比与协作模式 | 每月，分类版本更新时重做映射 |
| 在给定成功概率下，模型能处理多长的任务？ | METR Time Horizons | 评测中人类专家的任务耗时 | 结果或评测版本更新时 |
| 哪些部门购买了哪些服务？ | 香港数字政策办公室 SOA-QPS | 批标记录、部门、服务类别及批标金额 | 每月 |
| 受访机构如何管理 AI？ | 香港生产力促进局调查 | 同一问卷和分母下的受访比例 | 新报告发布时 |

X 观察名单可用于发现选题。讨论热度、会话分类、模型评测和采购行为各有分母，分开报告。企业成效另查使用方披露的实施前后数据。

## AI 参与哪些工作

[Anthropic Economic Index](https://huggingface.co/datasets/Anthropic/EconomicIndex) 的 [v1.0 说明](https://huggingface.co/datasets/Anthropic/EconomicIndex/blob/f2c8dc763ffb71835f6d1a05b76cd4e67351c2a9/v1.0/README.md)列明分类和抽样方法。本次用 Hugging Face [Parquet 版本](https://huggingface.co/api/datasets/Anthropic/EconomicIndex/parquet)中的 Claude Code 分表，620,255 行聚合指标，涵盖 2026 年 4 至 10 月，行数与[该版清单](https://huggingface.co/datasets/Anthropic/EconomicIndex/blob/f2c8dc763ffb71835f6d1a05b76cd4e67351c2a9/v1.0/manifest.json)一致。全球样本限个人 Free、Pro、Max 方案由用户发起的会话。9 月开始纳入部分跨午夜会话，优先比较 9 月与 10 月。

按 10 月公开的全球数据逐条比对任务和职业。Anthropic 使用 O\*NET 30.2，[工作参考库](work-reference-collection-2026-09-12.md)使用 [O\*NET 31.0](https://www.onetcenter.org/db_releases.html)，其中有 18,838 个任务、1,016 个职业。2,461 个已列出任务中，2,459 个的 ID 和原文完全匹配（99.92%）。任务 21000 和 22597 留待复核。666 个职业编码和名称全部匹配。匹配率分母是来源当月列出的节点，包含四舍五入为零的行，不能据此估算职业覆盖率。

| O\*NET 任务简述 | 编号 | 9 月任务占比 | 10 月任务占比 | 10 月该任务内归入自动化的比例 |
|---|---|---:|---:|---:|
| 检索信息 | 16221 | 4.46% | 5.26% | 84.65% |
| 按需求编写或修改程序 | 16120 | 4.48% | 4.54% | 82.55% |
| 排查程序和系统故障 | 20950 | 4.01% | 2.94% | 94.88% |
| 查阅文件以回应请求 | 834 | 3.20% | 2.85% | 70.13% |

任务占比采用 `pct`。最后一列采用 `collaboration_bucket_automation_pct`，包含直接指令和反馈循环，排除未分类的协作模式。分类器根据会话内容估计，不能解释为工作独立完成率、正确率或工时节省。缺失行保留空值。数据来源为 Anthropic Economic Index v1.0（按该版说明署名，CC BY），任务中文为简述，O\*NET 原始资料归 USDOL/ETA，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。

> 复算时在 `v1.0 / claude_code` 表筛选 `geo_level=global`、`hierarchy_level=0`，分别取 `date_start` 为 2026-09-01 和 2026-10-01 的记录。任务用 `category_name=onet`，职业用 `soc_occupation`。同月同类内按 `node_external_id` 和 `node_name` 核对编号及原文，再按 `metric_id` 读取 `value`。原表百分数已经按 0–100 表示。

例如，10 月排查故障占该样本任务的 2.94%。其中可判定协作模式的记录有 94.88% 归入自动化。要评价排障质量，还需要实际恢复结果和人工介入情况。

## 能力与可靠性

[METR 评测说明](https://metr.org/time-horizons/)及[原始 YAML](https://metr.org/assets/benchmark_results_1_1.yaml)可直接读取。本次 v1.1 有 26 条评测结果。取 `results.gpt_5_3_codex.metrics` 下的 `p50_horizon_length` 与 `p80_horizon_length`，分别读取 `estimate`、`ci_low`、`ci_high`。GPT-5.3-Codex 的 50% 成功概率对应约 350 分钟的人类专家任务，80% 对应约 55 分钟。原表置信区间分别约为 195–816 和 22–122 分钟。时长按人类专家完成同类任务的耗时衡量，模型运行时长和企业工时另计。只在相同评测版本和相近工具条件下比较。

## 香港政府采购了哪些 AI 服务

数字政策办公室的 [SOA-QPS 批标表](https://data.gov.hk/en-data/dataset/hk-dpo-dpo_hp-soa-qps-awarded-service-contracts/resource/8c151c53-e3db-4248-b0f2-23f20e43a082)按月更新。[CSV 原表](https://www.digitalpolicy.gov.hk/open_data/business_window/soa-qps-awarded-service-contracts.csv)共 7,364 行，按七列完全相同去重后数量不变。最晚批标日为 2026 年 11 月 30 日。下表只比较同一框架 SOA-QPS5 各年 1 至 11 月。

| 年份 | 全部批标记录 | 标题明示 AI | 占比 | 明示 AI 的部门数 | 扩大词表后 |
|---|---:|---:|---:|---:|---:|
| 2024 | 733 | 10 | 1.36% | 8 | 22 |
| 2025 | 628 | 11 | 1.75% | 6 | 20 |
| 2026 | 632 | 28 | 4.43% | 13 | 32 |

只检查工作标题，忽略大小写，匹配独立单词 AI 或完整短语 artificial intelligence。扩展口径在此基础上并入下表第二条匹配规则，单行只计一次。2025 至 2026 年，严格口径的记录数增加约 155%，扩展口径增加 60%。两种口径都增加，幅度受命名影响。扩展词可能包含传统聊天机器人，严格口径也可能覆盖打包采购。部门数只统计严格口径下的买方，按部门原名去除首尾空格后去重。

| 复算步骤 | 字段或规则 |
|---|---|
| 限定范围 | `QPS Contract = SOA-QPS5`，按 `Date of Award` 的日、英文月份缩写、两位年份解析，限定同年 1–11 月 |
| 标题明示 AI | 使用下方第一行正则匹配 `Work Assignment Title` |
| 扩展匹配 | 并入同一字段命中第二行正则的记录 |
| 占比 | 标题明示 AI 的批标记录数除以当期全部批标记录数，保留两位小数 |

```text
(?i)\b(?:ai|artificial intelligence)\b
(?i)\b(?:genai|llms?|large language models?|machine learning|chatbots?)\b
```

2026 年的 28 条中，14 条为 A 类，14 条为 B 类。按[官方分类](https://www.digitalpolicy.gov.hk/en/our_work/digital_infrastructure/industry_development/suppliers/soa_qps/)，A 类含前期研究、项目管理、开发、实施及持续服务，B 类含信息安全、私隐评估及独立测试。不能把整个合约金额当成 AI 净支出，也不能把同一系统的不同服务当成多次采用。

公司注册处两条标题均提及 ICRIS 和 AI OCR，可按部门和系统名称关联。2026 年 1 月 13 日定制与集成批给 Aisino Corporation，HK$3,199,800。5 月 13 日安全风险评估与审计批给 SunnyVision Limited，HK$21,850。两个批标日期相隔四个月，实际实施周期未知。表内没有单独的项目编号列，关联依据应保留供复核。

## 香港企业 AI 使用和治理

香港生产力促进局 2025 年调查收到约 800 份回复。受访机构中，45% 已为员工提供正式认可的 AI 平台。这组机构中，46% 已有完善的 AI 治理政策。按公布的整数百分比推算，约 21%（45% × 46%）的受访机构同时具备这两项条件。报告中 88% 指受访企业员工在日常工作中使用 AI 的比例，不能替代机构正式采购率。详见[生产力局调查说明](https://www.hkpc.org/zh-HK/about-us/media-centre/press-releases/2025/ai-readiness-in-workplace-survey-2025)及[原始报告 PDF](https://www.hkpc.org/sites/default/files/2026-11/ai_readiness_survey_report.pdf)。

建议分别保存调查月份、企业规模、调查问题、分母、比例、原表页码和推算公式。该报告发布汇总图表，未找到公开的逐家企业回答或相应 API。保留调查样本范围，避免将结果推广至全港企业。比较不同年份前，须核对抽样方式、题目与分母。

香港政府统计处的工商信息科技调查提供[2023 年统计表](https://www.censtatd.gov.hk/en/wbr.html?ecode=B11100052023BE23&scode=590)和[2025 年报告 PDF](https://www.censtatd.gov.hk/wbr/B1110005/B11100052025BE25/att/en/B11100052025BE25.pdf)。在所查公开表里未找到可直接构造跨年企业 AI 使用率的序列。[表 720-87001](https://www.censtatd.gov.hk/en/web_table.html?id=720-87001)统计电脑、智能手机、互联网和网络存在情况，不能替代 AI 使用率。

## 复核与更新

- **启用前**按[来源规范](../development/non-x-sources.md)登记许可、访问范围、频率、请求成本及条款核查日期。原文、数据文件与导出留在本地，遵守[仓库公开边界](../../SECURITY.md)。
- **抓取时**分别保存来源地址、发行版本、数据截至日、采集时间、文件摘要和解析规则。滚动更新的 CSV、Parquet 和 YAML 可能修订历史。保留旧快照，遇到修订时区分来源修订与统计规则变化。
- **计算前**比对行数、主键、时间覆盖和单位。职业编码冲突及缺失项单列，词表变更后重算相同月份。某来源抓取失败时保留上次有效日期，避免用零填补缺口。
- **评估企业成效时**，按使用方、系统、任务和观察期关联同一案例的多份披露。分别核对任务量、对照方案、质量、耗时、人工复核与完整成本。缺少同期收益和投入时只报告原文支持的单项变化。

### 本次输入的 SHA-256

以下摘要用于判断重新下载的文件是否与试算输入一致。Parquet 摘要只对应 Hugging Face 的转换文件，原版 CSV 使用发行清单中的独立摘要。

| 文件 | SHA-256 |
|---|---|
| Claude Code v1.0 Parquet，分片 0 | `da4dee0c4a8bcdafd7854055f07117f14394cca9676c1ba6b58b9dcf048837c3` |
| METR v1.1 YAML | `aae31902b0519a4da73e16643915e5e8aca13cd3315c3aac893ce3d6dfe92ad9` |
| SOA-QPS 英文 CSV | `16d0d83fce68a55267d54ffe37ab306571c9afc55c8fdbfee8c25bf40da94739` |
