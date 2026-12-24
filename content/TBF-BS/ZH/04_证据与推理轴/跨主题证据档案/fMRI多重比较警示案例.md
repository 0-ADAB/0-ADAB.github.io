---
publish: true
type: evidence
title: "fMRI多重比较警示案例"
axis: 证据与推理
category: "跨主题证据档案"
core: false
description: "死鲑鱼演示与两项大规模实证检验共同表明：fMRI 常用参数统计在未校正或集群推断阈值下的假阳性率远超名义水平，多重比较校正是激活推断的必要环节而非可选步骤。"
aliases:
  - 死鲑鱼研究
  - Dead salmon study
  - fMRI 多重比较
  - Cluster failure
tags:
  - 类型/证据
  - 层/证据
review_status: needs_review
evidence_type:
  - 方法学实证检验
  - 演示性个案
study_design: "单被试演示 + 基于真实静息态数据的大规模族系错误率模拟"
species:
  - 人类
methods:
  - 任务态 fMRI 统计推断
  - 族系错误率模拟
  - 非参数置换检验
supports:
  - "fMRI 参数统计在集群推断下违反名义错误率控制"
contradicts:
  - "「常规阈值加平滑足以控制假阳性」的通行做法"
confidence: unassessed
---

# fMRI多重比较警示案例

> **观察到什么：** 一条已死亡的大西洋鲑在「社会观点采择」任务对比中，用未校正多重比较的统计竟然出现显著激活簇，校正后消失 (Bennett et al., 2010, J Serendipitous Unexpected Results)。这不是孤例：对 1,484 个真实静息态数据集的系统分析显示，SPM 参数统计在名义 5% 的族系阈值下，实际假阳性率随参数设置不同在 1%–70% 之间 (Eklund et al., 2012, NeuroImage)；在 SPM、FSL、AFNI 三种主流软件与约 300 万次随机任务组分析中，参数方法的体素推断保守，但**集群（cluster）推断无效** (Eklund et al., 2016, PNAS)。

## 原始研究信息

本节点汇集一条演示性研究与两项方法学实证检验，均围绕同一个问题：fMRI 的常用统计阈值能否控制多重比较带来的假阳性。

- **演示性个案**：Bennett 等（2010，J Serendipitous Unexpected Results）对一条死后大西洋鲑施用与人类被试相同的社会观点采择任务，比较未校正、FWER 校正与 FDR 校正三种统计的结果。该文发表于一份开放获取的小型期刊，无 DOI，永久入口为作者机构网站 PDF；该研究 2012 年获搞笑诺贝尔奖（神经科学奖），但论文本身是严肃的方法学论证。
- **SPM8 族系错误率检验**：Eklund 等（2012，NeuroImage）用 1,484 个真实静息态数据集在 SPM8 中估计真实族系错误率，并同数据集用置换检验作对照。
- **跨软件集群推断检验**：Eklund 等（2016，PNAS）以约 300 万次随机任务组分析比较 SPM、FSL、AFNI 的参数方法与置换检验，在体素与集群两种推断层面分别评估。
- **方法学建议**：Woo 等（2014，NeuroImage）系统梳理集群大小阈值方法的缺陷并给出替代建议。

## 实验设计与对象

| 研究 | 数据与对象 | 核心操作 | 对照条件 |
| --- | --- | --- | --- |
| Bennett 等 2010 | 1 条死后大西洋鲑（单被试） | 与人类相同的社交图片观点采择任务；同一数据分别用未校正、FWER、FDR 三种阈值分析 | 同一数据的三种统计口径互为对照 |
| Eklund 等 2012 | 1,484 个真实静息态 fMRI 数据集，SPM8 | 按不同重复时间、任务设计与参数设置分析，估计名义 5% 阈值下的真实族系错误率 | 同数据集的随机置换检验 |
| Eklund 等 2016 | 约 300 万次随机任务组分析，真实静息态数据 | 比较 SPM、FSL、AFNI 与非参数置换方法 | 参数 vs. 非参数、体素 vs. 集群推断 |
| Woo 等 2014 | 既有文献与模拟 | 评估集群大小阈值推断的行为 | 不同阈值与平滑设定的比较 |

设计上的关键点：Eklund 系列使用**真实数据**而非纯模拟，因此同时包含仪器的真实噪声结构与空间/时间自相关；这是它比早期模拟研究更有说服力的地方。Bennett 研究则为单被试演示，其作用是直观展示，统计上不提供错误率的定量估计。

## 核心结果

**演示性个案。** 未校正多重比较时，鲑鱼数据在「社会」与「非社会」对比中出现位于体腔与脊髓的显著激活簇；控制族系错误率（FWER）与错误发现率（FDR）后，即使在放宽阈值下也没有显著体素 (Bennett et al., 2010, J Serendipitous Unexpected Results)。作者据此指出：典型 fMRI 体积约含 13 万个体素，不做多重比较校正时至少一个假阳性的概率接近必然，依赖常规统计阈值不是有效的多重比较控制。

**SPM8 的系统检验。** 在名义 5% 的族系阈值下，1,484 个数据集中有显著活动的比例随重复时间、任务设计与参数设置在 1%–70% 之间；同数据用随机置换检验时为 1%–19% (Eklund et al., 2012, NeuroImage)。作者将高错误率归因于 SPM 的全局 AR(1) 自相关校正无法刻画残差频谱，尤其在短重复时间下；同时明确声明该结论**不能推广到参数 fMRI 分析一般**，其他软件可能给出不同结果。

**跨软件与集群推断。** 在名义 5% 族系错误率下，三种主流软件的参数方法在体素推断上偏保守，但在集群推断上**无效**；主要成因是空间自相关函数不符合假设的高斯形状。相比之下，非参数置换检验在体素与集群两种推断上都接近名义水平 (Eklund et al., 2016, PNAS)。Woo 等（2014，NeuroImage）进一步说明集群大小阈值方法的系统缺陷与更稳妥的替代做法。

## 与哪些科学主张有关？

- **「某脑区在某任务中显著激活」**：此类主张的统计基础正是上述检验的对象；在未说明多重比较处理时，应视为**证据强度未知**。
- **「集群推断阈值足以控制假阳性」**：被 Eklund 等（2016，PNAS）直接否定，属**已被证据削弱**。
- **「多重比较校正会消灭真实效应」**：是对校正的常见顾虑；Eklund 系列显示未校正时假阳性率远超名义水平，校正的代价需与不校正的代价在同一尺度上比较。

## 证据质量

- **证据类型互补。** Bennett 等（2010，J Serendipitous Unexpected Results）提供直观演示，Eklund 等（2012，NeuroImage; 2016，PNAS）提供基于真实数据的大规模定量检验，Woo 等（2014，NeuroImage）提供方法学建议。
- **模拟而非实测发表文献。** 三项检验都使用受控数据估计错误率，不依赖对已发表文献的抽样；这避免了发表偏倚，但代价是**没有直接测量"已发表 fMRI 文献中有多少结论是假阳性"**。
- **软件与版本特定。** Eklund 等（2012，NeuroImage）的定量结论针对 SPM8 的特定版本与默认设置；Eklund 等（2016，PNAS）扩展到三个软件但仍是特定版本。软件更新后的行为需要重新评估。
- **置换检验并非万能。** Eklund 等（2016，PNAS）发现置换方法在受检设置下接近名义水平，但置换检验的实现细节（交换性假设、方差平滑）本身也可能引入问题，论文对此有明确讨论。

## 不能推出什么？

1. **不能推出 fMRI 结论普遍为假。** 上述检验估计的是**统计阈值的行为**，不是已发表文献的真值比例；未校正研究既可能出假阳性，也可能报告真实效应。
2. **不能推出多重比较校正是充分条件。** 校正只处理多重比较这一种错误来源；分析流程灵活性、非独立分析、循环推断等问题独立存在（参见本目录「[[TBF-BS/ZH/04_证据与推理轴/跨主题证据档案/NARPS多团队脑影像重复研究|NARPS多团队脑影像重复研究]].md」与已发布节点「[[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]」）。
3. **不能把演示性研究的趣味性当作其证据弱的原因，或反之当作其可信的理由。** Bennett 等（2010，J Serendipitous Unexpected Results）的效力来自 Eklund 系列的独立定量验证，而非鲑鱼本身。
4. **不能跨软件、跨版本套用具体数字。** 1%–70% 是针对 SPM8 特定设置的估计，引用时必须同时说明软件、版本与参数条件 (Eklund et al., 2012, NeuroImage)。

## 相关节点

- [[TBF-BS/ZH/04_证据与推理轴/04_证据与推理轴|证据与推理轴]]：证据质量与推断边界在总体框架中的位置。
- [[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]：多重比较是分析灵活性造成假阳性的机制之一，两者在「[[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]」节点中有总体讨论。
- [[TBF-BS/ZH/03_方法与模型轴/03_方法与模型轴|方法与模型轴]]：功能磁共振成像与数据分析方法的推断边界。

## 关键文献与资料

**编排说明：** 正文引注统一为「作者—年份—期刊简称」：括号引注写作 `(Author et al., Year, Journal)`，中文叙述引注写作「作者 等（Year，Journal）」。三位及以上作者用 `et al.`，两位作者用 `&`，单作者用单姓氏。下表按出版年排序，「正文引用」列为对应的括号形式。书目元数据经 Crossref 逐条核对；无 DOI 的条目给出作者机构永久入口并标注待人工核验状态。资料更新至 2026 年 10 月。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Bennett et al., 2010, J Serendipitous Unexpected Results) | Bennett CM; Baird AA; Miller MB; Wolford GL (2010). Neural correlates of interspecies perspective taking in the post-mortem Atlantic salmon: An argument for proper multiple comparisons correction | J Serendipitous Unexpected Results 1(1), 1–5 | [原文入口](http://prefrontal.org/files/papers/Bennett-Salmon-2010.pdf)（该刊无 DOI，入口为作者机构网站） | 演示性研究，单被试（死后鲑鱼） | 直观展示未校正统计可在无神经活动的对象中产生显著簇；不提供错误率的定量估计。 |
| (Eklund et al., 2012, NeuroImage) | Eklund A; Nichols TE; Knutsson H (2012). Does parametric fMRI analysis with SPM yield valid results? An empirical study of 1484 rest datasets | NeuroImage 61(3), 565–578 | [原文入口](https://doi.org/10.1016/j.neuroimage.2012.03.093) | 方法学实证检验，基于真实数据 | 名义 5% 阈值下实际假阳性率 1%–70%；结论限于 SPM8 特定版本与设置。 |
| (Woo et al., 2014, NeuroImage) | Woo CW; Krishnan A; Wager TD (2014). Cluster-extent based thresholding in fMRI analyses: Pitfalls and recommendations | NeuroImage 91, 412–419 | [原文入口](https://doi.org/10.1016/j.neuroimage.2013.12.058) | 方法学分析与建议 | 梳理集群大小阈值的系统缺陷并给出替代做法；属方法建议，非新数据。 |
| (Eklund et al., 2016, PNAS) | Eklund A; Andersson M; Josephson C; Johannesson M; Knutsson H (2016). Cluster failure: Why fMRI inferences for spatial extent have inflated false-positive rates | PNAS 113(28), 7900–7905 | [原文入口](https://doi.org/10.1073/pnas.1602413113) | 方法学实证检验，约 300 万次随机组分析 | 参数方法体素推断保守但集群推断无效；置换检验接近名义水平；针对特定软件版本。 |
