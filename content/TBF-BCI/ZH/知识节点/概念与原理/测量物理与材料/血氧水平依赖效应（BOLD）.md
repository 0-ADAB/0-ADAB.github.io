---
publish: true
type: concept
title: "血氧水平依赖效应（BOLD）"
description: "血氧水平依赖效应指脱氧血红蛋白的顺磁性改变血管周围磁场均匀性、进而改变磁共振信号的现象，其幅度与时间形态由血流、血容量与氧代谢共同决定。"
aliases: ["Blood Oxygen Level-Dependent effect", "BOLD effect", "BOLD", "BOLD contrast", "oxygenation-sensitive contrast", "deoxyhemoglobin susceptibility contrast"]
review_status: needs_review
agent: Qwen3.8-Flash
---

# 血氧水平依赖效应（BOLD）

> **一句话定义：** 血氧水平依赖（blood-oxygen-level-dependent, BOLD）效应是脱氧血红蛋白的顺磁性改变血液磁化率、在血管周围产生磁场梯度并使水质子失相位程度随血液脱氧含量变化，从而改变磁共振信号的现象；其生理驱动在于神经活动升高时脑血流（CBF）的增加幅度大于脑氧代谢率（CMRO₂）的增加幅度，导致氧抽取分数下降、局部脱氧血红蛋白减少（Ogawa et al., 1990, Magn Reson Med；Buxton, 2012, NeuroImage）。

## 快速理解

BOLD 效应同时有「物理」与「生理」两半：物理半是顺磁性脱氧血红蛋白造成的磁场不均一与体素内失相位，生理半是血流与氧代谢变化幅度不相等。两半合起来才说明为什么神经活动增强通常表现为信号升高，也说明为什么信号幅度同时受血容量、基线脱氧血红蛋白量与序列参数支配（Buxton, 2012, NeuroImage；Davis et al., 1998, PNAS）。

该效应的量级很小：在 1.5 T、视觉刺激范式下 BOLD 信号平均升高 1.7 ± 0.5%，而同期 CBF 升高 45 ± 4%、CMRO₂ 升高 16 ± 1%(Davis et al., 1998, PNAS)。因此 BOLD 幅度天然是多因素竞争的结果，不能读作单一生理量的线性标尺(Buxton, 2010, Front Neuroenergetics)。

## 概念界定与边界

**本节点涵盖：** 磁物理机制（顺磁与抗磁、磁化率差、血管周围场梯度、体素内失相位、梯度回波与自旋回波的对比差异）；生理驱动（CBF、脑血容量 CBV、CMRO₂、氧抽取分数 E 与氧饱和度的相互关系）；决定幅度与时间形态的量（基线脱氧血红蛋白、局部标定因子 M、静脉与毛细血管的相对贡献）；来源给出的定量与动力学模型（稳态 BOLD 模型、气球模型与延迟顺应性）；幅度量级与空间特异性限制，且数值绑定其测量条件。

**本节点不涵盖：** BOLD 信号的观测方式、序列参数选择、时间序列采集与预处理（归属 02\_signal 的 [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/BOLD fMRI 信号|BOLD fMRI 信号]] 与 [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能磁共振成像（fMRI）|功能磁共振成像（fMRI）]]）；以浓度为量的血氧变化表述（归属 [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/氧合血红蛋白与脱氧血红蛋白浓度变化|氧合血红蛋白与脱氧血红蛋白浓度变化]]）；任何解码或分类流程。

**表述纪律：** BOLD 与神经电活动的关系在本节点只按来源写成相关与共变，不写成因果链。效应本身不是神经活动的度量，而是血管内脱氧血红蛋白状态的度量（依据 Ogawa et al., 1990 与 Logothetis et al., 2001 的机制与相关性证据；区分见 [[TBF-BS/ZH/04_证据与推理轴/推断类型/相关与因果|相关与因果]]）。

## 核心原理与关键性质

### 1. 磁物理机制

原始实验给出的对比来源：在 7 与 8.4 T 高场、梯度回波序列（空间分辨率 65 × 65 μm 像素、层厚 700 μm）的大鼠脑图像中出现大量暗线，而自旋回波图像中不存在；这些暗线代表血管，当红细胞内脱氧血红蛋白含量升高时出现，在缺氧脑中最显著，而在含抗磁性氧合或一氧化碳血红蛋白的脑内不存在；血液因顺磁脱氧血红蛋白而产生的磁化率变化所诱导的局部场，导致血液及其周围组织水信号的体素内失相位（Ogawa et al., 1990, Magn Reson Med, DOI 10.1002/mrm.1910140108，摘要级）。

信号层面的表述：早期假设 BOLD 与血液容积分数 f\_v（无量纲）及磁化率差 Δχ 成正比；Davis 等指出该线性假设被 Luz–Meiboom 数据所支持的超线性关系 Δχ^β 取代，其中大血管贡献近线性项、小血管贡献近二次项。在小变化极限（TE·ΔR₂\* ≪ 1）下归一化信号 $B_t \cong 1-\mathrm{TE}\cdot\Delta R_2^{*}(t)$，式中 TE 为回波时间（ms），ΔR₂\* 为观察到的横向弛豫率变化（单位与 TE 互逆，故乘积无量纲）(Davis et al., 1998, PNAS)。参数 β 在 1.5 T 附近约 1.5，场强升高时趋近 1；同一数量的脱氧血红蛋白在毛细血管中造成的效应小于在较大静脉中的效应（Buxton, 2010, Front Neuroenergetics，其中 β 的场强依赖出自 Boxerman 1995b 与 Ogawa 1993 的转引）。脱氧血红蛋白主要容纳于静脉侧，故建模时关心的是静脉血容量(Buxton, 2012, NeuroImage)。

### 2. 生理驱动与信号方向

定量解耦的原始证据：¹⁵O-PET 在静息态测得 33 名正常人被试、每脑区 30–48 次配对测量中 CBF 与 CMRO₂ 平均相关 r＝0.87；而体感刺激诱发局部解耦，9 名被试中血流增加均值 29% 远大于代谢率增加均值 5%，刺激时长对反应幅度与解耦程度无显著影响；作者假设存在依赖神经元放电但独立于 CMRO₂ 的调节机制（Fox & Raichle, 1986, PNAS，摘要级）。BOLD 方向即由此确定：血流相对变化大于氧代谢相对变化 → 氧抽取分数 E 下降 → 局部脱氧血红蛋白减少 → 信号轻度升高；该「解耦」被后续研究视为脑生理的普遍特征(Buxton, 2012, NeuroImage)。血流分数变化通常约为相关 CMRO₂ 分数变化的 2–4 倍（Buxton, 2010）。在 Davis 等的视觉范式中，同时上升的 CMRO₂ 平均把 BOLD 效应限制在其最大值的 68%(Davis et al., 1998, PNAS)。

静息态血流与氧代谢紧密耦合、氧抽取分数在脑区间相对均匀，尽管区域血流差异很大（Buxton, 2010，转引 Gusnard & Raichle, 2001）。前馈机制方面，来源列出的候选包括神经递质释放、一氧化氮生成、胞外钾变化与花生四烯酸通路激活，并涉及星形胶质细胞；同一文献随即告诫：在简单制备中确认某机制，并不必然意味着该机制在体条件下占主导甚至被启用(Buxton, 2010, Front Neuroenergetics)。

### 3. 来源给出的定量关系与参数

稳态 BOLD 模型与氧抽取关系（Buxton, 2010, Front Neuroenergetics，全文级；公式为该文献式 (1)–(2)）：

$$
s=M\left[1-f^{\alpha}\left(\frac{E}{E_0}\right)^{\beta}\right],\qquad r=\frac{E}{E_0}\,f
$$

变量与单位：f＝CBF 相对基线之比（无量纲，推导假设血红细胞压积不变）；E＝氧抽取分数（无量纲），E₀ 为基线值；r＝CMRO₂ 相对基线之比（无量纲）；s＝BOLD 信号相对基线变化（无量纲）；M＝局部比例因子，须由标定实验确定，对应把血管内脱氧血红蛋白完全去除时的信号上限；α 描述血容量效应，β 描述血管内信号变化与扩散效应。模型假设：使用稳态关系描述动态过程，且信号由体素内脱氧血红蛋白总量决定（Buxton, 2010）。

该文表 1 的基线与参数取值（**仅为该来源的设定，非公认常数**）：E₀＝0.4（取自人体 PET 平均氧抽取分数）、pT₀＝25 mmHg（组织平均氧分压基线）、α＝0.4、β＝1.5、p50＝26 mmHg（血红蛋白 50% 饱和氧分压）、h＝2.8（Hill 指数），M 由标定确定。其氧分压链条（同文式 (3)–(4)）为

$$
r=\frac{p_C-p_T}{p_{C0}-p_{T0}},\qquad p_C=p_{50}\left[2E-1\right]^{1/h}
$$

其中 p\_C、p\_T 为血液与组织平均氧分压（mmHg）；配套 Hill 饱和式 $Y=1/\left[1+(p_{50}/pO_2)^{h}\right]$（Y＝血红蛋白氧饱和度，无量纲）。参数存在成文分歧：α 出自 Grubb 幂律 $v(f)=f^{\alpha}$（动物全脑总血容量拟合，α＝0.38；α＝0.4 为 Buxton 表 1 取值，人 PET 报告高达 0.64、VASO 约 0.6、仅静脉约 0.2；后三项为 Buxton, 2010 转引 Rostrup 2005、Lin 2008/2009、Chen & Pike 2009a，α＝0.38 与幂律形式另见 Buxton, 2012 转引 Grubb 1974）；p50 有 26 mmHg 与 Gjedde（2005a）建议的 35 mmHg 两种取值（Buxton, 2010）。同一文献指出 BOLD 响应与组织 pO₂ 的等值线斜率不同，存在二者变化符号相反的区间，并强调「最好记住 BOLD 响应并非纯粹依赖氧合」；标定所用的高二氧化碳（hypercapnia）刺激假设 r＝1，而该假设本身仍有争议（转引 Zappe et al., 2008）（Buxton, 2010）。M 同时取决于基线脱氧血红蛋白量与图像采集细节（如场强与回波时间），因而设定了可能的 BOLD 幅度上限（Buxton, 2010；Davis et al., 1998 给 $M\propto f_v(0)\left[CMRO_2(0)/CBF(0)\right]^{\beta}$）。

### 4. 时间形态：瞬态成分与未决争议

气球模型（Buxton, Wong & Frank, 1998, Magn Reson Med, DOI 10.1002/mrm.1910390602，摘要级）：模型的核心是血流氧合与血容量动态变化的相互冲突效应，可产生初始下沉、过冲与延长的后刺激下冲；作者指出这些瞬态可以在 CBF 与 CMRO₂ 紧密耦合时出现，并已用手指敲击任务的流速与 BOLD 测量作初步比对。该模型中 BOLD 响应的时间尺度由与基线 CBF 成反比的时间常数决定，但实际观察到吸入 CO₂ 提高基线血流后响应并未加速(Buxton, 2012, NeuroImage)。

延迟顺应性（Mandeville et al., 1999, J Cereb Blood Flow Metab, DOI 10.1097/00004647-199906000-00012，摘要级）：大鼠体感皮层前爪刺激下，CBF 可用单指数描述、时间常数 2.4 ± 0.8 s；相对血容量的快相时间常数 1.5 ± 0.8 s（与 CBF 无显著差异），随后出现始于快相之后约 8 s、时间常数 14 ± 13 s 的慢相；据此提出小动脉后血管床具延迟顺应性的「风箱」结构（毛细血管与静脉的快弹性响应后接慢静脉应力松弛），并将静脉延迟顺应性作为后刺激下冲的机制（动物与人体数据中均有该下冲）。另有阻尼振子描述：CBF 在刺激后以阻尼振荡方式回落并可出现下冲，拟合给出约 10 s 的固有共振周期，与血管运动观察一致(Buxton, 2012，转引 Friston 等)。

初始下沉的解释并列呈现：一方为「有合理共识认为初始下沉反映 CMRO₂ 上升快于 CBF」（Buxton, 2010，转引 Malonek & Grinvald, 1996；Devor et al., 2003）；另一方指出初始下沉并非总能观察到、早期光学结果本身含混（脱氧血红蛋白上升但氧合信号未见下降），动脉血容量的体积交换亦可产生初始下沉且该效应随场强增大（Uludag et al., 2009），咖啡因加快 CBF 起迟后初始下沉减小（Behzadi & Liu, 2006），光学研究结论相互矛盾（Devor et al., 2003 支持脱氧血红蛋白先变；Sirotin et al., 2009 支持血容量先变），最终表述为「初始下沉的生理起源仍是开放问题」(Buxton, 2012, NeuroImage)。

后刺激下冲同样无定论：「对于后刺激 BOLD 下冲是神经、血管还是代谢效应，尚无共识」（Buxton, 2010）；「经过 20 年研究，对该现象来源仍无共识」为 Buxton（2012）原话，其列出四种可能——神经活动下冲带动 CBF 与 CMRO₂、CMRO₂ 在 CBF 与 CBV 回基线后慢恢复、静脉 CBV 在 CBF 与 CMRO₂ 回基线后慢恢复（气球模型）、CMRO₂ 回基线后 CBF 瞬态下冲——并归纳为「静脉血饱和度下降」与「静脉/毛细血管血容量增加」两条途径（Buxton, 2012）。同文并列的层位与直接测量证据：深层皮层同时出现 BOLD 下冲与血容量慢恢复、表层皮层出现 BOLD 下冲但无血容量慢恢复（Yacoub et al., 2006；Zhao et al., 2007，转引）提示表层需以氧合下降解释；短刺激下静脉管径几乎不变(Hillman et al., 2007，转引)；静脉血容量变化慢起慢回、仅在长刺激中可见（Drew et al., 2011；Kim & Kim, 2011，转引）；人体注入对比剂、VASO 与 NIRS 多项研究未找到慢血容量恢复（Frahm et al., 2008；Dechent et al., 2011；Lu et al., 2004；Tuunanen et al., 2006；Schroeter et al., 2006，转引），而 VERVE 支持慢恢复(Chen & Pike, 2009，转引)；梯度回波与自旋回波的 BOLD 动力学形状几乎相同，与静脉源血管外信号损失会被自旋回波部分重聚焦的预期矛盾(Poser et al., 2011，转引)。综合结论：原始气球思想「至多只是下冲解释的一部分」，静脉氧合下降同样起作用（Buxton, 2012）。

### 5. 幅度量级与空间特异性（绑定测量条件）

以下幅度全部绑定 Davis et al.（1998）的条件：1.5 T GE Signa；BOLD 非对称自旋回波 TR 2 s、TE 70 ms；FAIR 自旋回波血流 TR 3 s、TI 1 s、TE 45 ms；层厚 7 mm、体素 3.1 mm；12 Hz 交替径向棋盘刺激；气体标定混合比 5:21:74（CO₂/O₂/N₂）。光刺激下 CBF 增加 45 ± 4%、BOLD 增加 1.7 ± 0.5%、CMRO₂ 增加 16 ± 1%；hypercapnia 标定刺激下 CBF 增加 18 ± 3%、BOLD 增加 1.8 ± 0.2%；激活视皮层平均 M＝7.9 ± 0.7%，个体中最大可达 16%，邻近顶叶与枕叶皮层 M＝3–5%；个体间 CBF 反应范围 22%–79%、CMRO₂ 反应范围 11%–23%，BOLD 变化幅度有人仅约 1%、有人反复达到 5% 以上，作者归因于基线组织脱氧血红蛋白浓度决定 BOLD 对比敏感度。同文注明视皮层含不成比例集中的微静脉；大静脉贡献额外噪声、可能需被排除，而 M 的阈值截断即为排除大血管的现成方法；对 BOLD 不敏感的体素「既不能解释为活跃，也不能解释为不活跃」。

空间特异性的另一限制来自位置位移：把检测到的信号变化当作该位置神经活动改变的证据时，须附加「脱氧血红蛋白变化可能由下游静脉主导、而静脉可偏离神经活动改变的精确位置」这一告诫(Buxton, 2010, Front Neuroenergetics)。早在 1994 年即有文献以题名提出「脑还是静脉——氧合还是血流」的信号生理学问题（Frahm et al., 1994, NMR Biomed，仅题名与出版信息级）。

组织氧参照值：基线组织平均 pO₂ 取 25 mmHg(Buxton, 2010，表 1)；毛细血管平均 pO₂ 约 45 mmHg；开始限制 CMRO₂ 动力学的 pO₂ 低于 1 mmHg（Gnaiger et al., 1998，转引自 Buxton, 2012）——三者分属不同空间平均尺度，不可互换。

与神经活动的对应关系：幅值变化最大者为局部场电位（LFP），在具瞬态反应的记录点上它是唯一与血流动力学响应显著相关的信号，且 LFP 比多单元活动更能估计 BOLD；结论为「BOLD 对比机制反映某区域的输入与皮层内加工，而非其放电输出」，神经血管系统的脉冲响应具动物与位点特异性（Logothetis et al., 2001, Nature，摘要级）。依刺激时间特性不同，微电极神经活动与电极尖端附近小区域平均 BOLD 之间存在中到强相关，但 BOLD 变异性显著高于神经活动，提示传统统计方法会低估人类 fMRI 对神经活动可靠性的估计（Logothetis, 2002, Phil Trans R Soc B，摘要级）。BOLD 效应与静脉结构在亚毫米尺度上的研究受静态场均匀性与涡流限制，且不同序列产生在血管与实质间分布不同的激活图（Logothetis, 2008, Nature，摘要级）。

## 与脑机接口的关系

- 可达性与训练增益：基于 BOLD 的神经反馈与 fMRI 类接口，其可用信号幅度由 M 与基线脱氧血红蛋白决定，同一个体不同脑区、不同个体的幅度可相差数倍（Davis et al., 1998；Buxton, 2010），跨被试与跨区的幅度比较需谨慎。
- 时间窗：效应具秒级时间常数、可能出现下冲与约 10 s 尺度的共振样行为（Mandeville et al., 1999；Buxton et al., 1998；Buxton, 2012），这界定了基于 BOLD 的接口在时间对齐与试次间隔上的可行范围；连续解码指标见 [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]。
- 语义边界：BOLD 与放电输出的关系为相关、且更接近输入与局部加工（Logothetis et al., 2001），故以「意图—输出」为目标接口时，BOLD 只能作为下游代理量；相关与因果的区分见 [[TBF-BS/ZH/04_证据与推理轴/推断类型/相关与因果|相关与因果]]。
- 跨模态：BOLD 与近红外手段观测同一段血流—氧合链，但读取的是不同物理量；疾病或用药改变基线血流与代谢即可成为混杂（Buxton, 2010），跨模态对照时须显式处理。模态归属见 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信号模态分类|脑机接口的信号模态分类]] 与 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口（BCI）|脑机接口（BCI）]]，方法层见 [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能磁共振成像（fMRI）|功能磁共振成像（fMRI）]]，信号层见 [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/BOLD fMRI 信号|BOLD fMRI 信号]]。

## 关键研究与证据（按需）

- 机制确立（摘要级）：Ogawa et al.（1990）在大鼠脑高场梯度回波图像中把对比归于脱氧血红蛋白的磁化率效应与体素内失相位。
- 生理量化（摘要级）：Fox & Raichle（1986）给出静息耦合与刺激期 CBF/CMRO₂ 解耦的具体百分比。
- 人体成组数值与标定（全文级）：Davis et al.（1998）提供 M、CBF、CMRO₂、BOLD 幅度与血管排除策略。
- 动力学建模（摘要级）：Buxton et al.（1998）气球模型；Mandeville et al.（1999）延迟顺应性与时间常数。
- 模型综述与争议梳理（全文级）：Buxton（2010）稳态模型参数与争议；Buxton（2012）瞬态成分的多方案并列。
- 电生理对照（摘要级）：Logothetis et al.（2001）、Logothetis（2002）、Logothetis（2008）。

**本节点未做的核验：** 3 T 及以上人体的 BOLD 百分比幅度本库尚未核验，故本文幅度数值一律绑定 1.5 T 视觉/气体标定条件；Ogawa（1990）的 7 与 8.4 T 属动物实验，仅提供对比机制而非人体幅度。血流动力学响应的峰潜伏期（常被表述为刺激后 4–6 s）无可核验的原始量化来源，本库尚未核验，故本节点不给具体峰时。Thulborn（1982）关于 R₂\* 与脱氧血红蛋白浓度定量关系的原文本库尚未核验。Buxton（2001）关于初始下沉时有时无的论述未取得摘要，仅作为 Buxton（2012）中的引用出现。Grubb（1974）、Malonek & Grinvald（1996）、Devor（2003）、Sirotin（2009）、Uludag（2009）、Behzadi & Liu（2006）、Yacoub（2006）、Zhao（2007）、Hillman（2007）、Drew（2011）、Poser（2011）、Donahue（2009）、Fuchtemeier（2010）与 Zappe（2008）等均为经 Buxton（2010, 2012）转引，本库未逐条核验原始文献，其数值与结论仅在该综述支持的范围内使用。

## 适用限制与不确定性

1. **间接性与非唯一映射：** 同一 BOLD 变化可由 CBF、CBV、CMRO₂ 的不同组合产生；模型显示 BOLD 与组织 pO₂ 的变化在某些参数区间符号相反，且来源明示 BOLD 并非纯氧合依赖（Buxton, 2010）。
2. **上限与基线依赖：** BOLD 存在对应于完全去除脱氧血红蛋白的上限，基线血流与代谢状态设定其动态范围；这既造成个体与脑区间幅度不可比（Davis et al., 1998），也构成疾病群体与用药人群研究中的混杂因素（Buxton, 2010）。
3. **场强与序列依赖：** β 随场强降低、体积交换与动脉血容量效应随场强增大（Buxton, 2010；Buxton, 2012）；本文数值不可跨场强或跨序列直接套用。
4. **空间特异性受限：** 下游静脉主导与微静脉分布不均使信号位置可偏离神经活动位置，且不同序列给出血管与实质分布不同的激活图（Buxton, 2010；Davis et al., 1998；Logothetis, 2008）。
5. **参数假设未定：** α（0.2–0.64）、p50（26 与 35 mmHg）、标定假设 r＝1 以及前馈机制在体是否主导，均为来源明列的争议点（Buxton, 2010；Buxton, 2012）。
6. **瞬态机制存疑：** 初始下沉与后刺激下冲各自有多种并列竞争解释，来源本身表述为开放问题与无共识（Buxton, 2010；Buxton, 2012）。
7. **相关而非同一：** BOLD 与神经活动的最佳对应量为 LFP，且 BOLD 变异性高于神经活动（Logothetis et al., 2001；Logothetis, 2002）；不把该相关当作放电输出的度量。

## 相关节点（按需）

- [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/BOLD fMRI 信号|BOLD fMRI 信号]]：本节点只述效应本身，信号观测与时间序列处理归属该信号节点。
- [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/氧合血红蛋白与脱氧血红蛋白浓度变化|氧合血红蛋白与脱氧血红蛋白浓度变化]]：同一血氧链上以浓度为量的表述，用于与光学手段对接。
- [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能磁共振成像（fMRI）|功能磁共振成像（fMRI）]]：该效应所支撑的成像模态及其方法边界。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信号模态分类|脑机接口的信号模态分类]]、[[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口（BCI）|脑机接口（BCI）]]：模态在 BCI 体系中的位置。
- [[TBF-BS/ZH/04_证据与推理轴/推断类型/相关与因果|相关与因果]]、[[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]：解释 BOLD—神经关系与后续量化时的纪律。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
|---|---|---|---|---|---|
| (Ogawa et al., 1990, Magn Reson Med) | Ogawa S., Lee T.-M., Nayak A.S. & Glynn P., 1990, Oxygenation-sensitive contrast in magnetic resonance image of rodent brain at high magnetic fields | Magn Reson Med 14(1):68–78 | https://doi.org/10.1002/mrm.1910140108（PMID 2161986） | 摘要级核验（PubMed 摘要） | 支持顺磁脱氧血红蛋白、磁化率致局部场、体素内失相位、梯度回波与自旋回波差异、缺氧与一氧化碳血红蛋白对照；限定于 7 与 8.4 T 大鼠脑与指定分辨率，不提供人体幅度 |
| (Fox & Raichle, 1986, PNAS) | Fox P.T., Raichle M.E., 1986, Focal physiological uncoupling of cerebral blood flow and oxidative metabolism during somatosensory stimulation in human subjects | PNAS 83(4):1140–1144 | https://doi.org/10.1073/pnas.83.4.1140（PMID 3485282） | 摘要级核验（PubMed 摘要） | 支持静息 CBF–CMRO₂ 相关 r＝0.87、刺激期 29% 对 5% 的解耦、刺激时长无效应；因果机制在原文中为假设，不可当作已证 |
| (Davis et al., 1998, PNAS) | Davis T.L., Kwong K.K., Weisskoff R.M. & Rosen B.R., 1998, Calibrated functional MRI: mapping the dynamics of oxidative metabolism | PNAS 95(4):1834–1839 | https://doi.org/10.1073/pnas.95.4.1834（PMC19199，PMID 9465103） | 全文级核验（PMC19199） | 支持 ΔR₂\* 表述与 TE 线性极限、β＝1.5 与小/大血管项、V＝F^0.38、M 与基线脱氧血红蛋白、1.5 T 全部幅度与体素/气体条件、大血管排除与不可解释体素；限定于该设备、序列与视觉范式 |
| (Buxton et al., 1998, Magn Reson Med) | Buxton R.B., Wong E.C., Frank L.R., 1998, Dynamics of blood flow and oxygenation changes during brain activation: the balloon model | Magn Reson Med 39(6):855–864 | https://doi.org/10.1002/mrm.1910390602（PMID 9621908） | 摘要级核验（PubMed 摘要） | 支持血流与血容量动态冲突产生初始下沉、过冲与后刺激下冲、瞬态可在紧密耦合下出现；未提供本文所用时间常数的具体数值 |
| (Mandeville et al., 1999, JCBFM) | Mandeville J.B., Marota J.J., Ayata C., Zaharchuk G., Moskowitz M.A., Rosen B.R., Weisskoff R.M., 1999, Evidence of a cerebrovascular postarteriole windkessel with delayed compliance | J Cereb Blood Flow Metab 19(6):679–689 | https://doi.org/10.1097/00004647-199906000-00012（PMID 10366199） | 摘要级核验（PubMed 摘要） | 支持 CBF τ＝2.4 ± 0.8 s、CBV 快相 1.5 ± 0.8 s 与始于约 8 s 后、τ＝14 ± 13 s 的慢相、静脉延迟顺应性作为下冲机制；限于大鼠体感皮层前爪刺激范式 |
| (Buxton, 2010, Front Neuroenergetics) | Buxton R.B., 2010, Interpreting oxygenation-based neuroimaging signals: the importance and the challenge of understanding brain oxygen metabolism | Front Neuroenergetics 2:8 | https://doi.org/10.3389/fnene.2010.00008（PMC2899519，PMID 20616882） | 全文级核验（PMC2899519） | 支持稳态模型公式与表 1 全部基线/参数、2–4 倍关系、β 场强依赖、M 与上限、α 与 p50 与 r＝1 的争议、静脉位移告诫、BOLD–组织 pO₂ 符号相反区间、瞬态成分无共识；转引文献未逐条核验 |
| (Buxton, 2012, NeuroImage) | Buxton R.B., 2012, Dynamic models of BOLD contrast | NeuroImage 62(2):953–961 | https://doi.org/10.1016/j.neuroimage.2012.01.012（PMC3545646，PMID 22245339） | 全文级核验（PMC3545646） | 支持生物物理／生理两半的表述、Grubb 幂律 α＝0.38 与静脉主导、气球模型时间常数与实测矛盾、约 10 s 共振、初始下沉开放问题、下冲四种可能与层位证据并列、「气球至多部分解释」；引用的原始实验未按文献核验 |
| (Logothetis et al., 2001, Nature) | Logothetis N.K., Pauls J., Augath M., Trinath T. & Oeltermann A., 2001, Neurophysiological investigation of the basis of the fMRI signal | Nature 412(6843):150–157 | https://doi.org/10.1038/35084005（PMID 11449264） | 摘要级核验（PubMed 摘要） | 支持 LFP 幅值变化最大且唯一显著相关、LFP 优于多单元、BOLD 反映输入与皮层内加工而非放电输出、脉冲响应的动物与位点特异性；为猴视皮层相关证据，不含因果结论 |
| (Logothetis, 2002, Phil Trans R Soc B) | Logothetis N.K., 2002, The neural basis of the blood-oxygen-level-dependent functional magnetic resonance imaging signal | Phil Trans R Soc B 357(1424):1003–1037 | https://doi.org/10.1098/rstb.2002.1114（PMC1693017，PMID 12217171） | 摘要级核验（正文为 PDF，未取得全文文本） | 支持神经活动与小区域平均 BOLD 间中到强相关、BOLD 变异性高于神经活动、传统统计方法低估可靠性；限于摘要范围 |
| (Logothetis, 2008, Nature) | Logothetis N.K., 2008, What we can do and what we cannot do with fMRI | Nature 453(7197):869–878 | https://doi.org/10.1038/nature06976（PMID 18548064） | 摘要级核验（PubMed 摘要） | 支持空间特异性与场均匀性/涡流限制、不同序列的激活图在血管与实质间分布不同、血流动力学响应函数在刺激与脑区间可变、疾病中血流变化与神经活动未必相关；综述性表述 |
| (Frahm et al., 1994, NMR Biomed) | Frahm J., Merboldt K.-D., Hänicke W., Kleinschmidt A. & Boecker H., 1994, Brain or vein—oxygenation or flow? On signal physiology in functional MRI of human brain activation | NMR Biomed 7(1-2):45–53 | https://doi.org/10.1002/nbm.1940070108（PMID 8068525） | 仅题名与出版信息（题录经 PubMed esummary 检索记录核验，摘要未读） | 仅用于说明「脑还是静脉、氧合还是血流」的信号生理学争议在 1994 年已被明确提出；不提供任何参数或幅度支持 |
