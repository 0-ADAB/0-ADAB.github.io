---
publish: true
type: concept
title: "修正 Beer–Lambert 定律"
description: "修正 Beer–Lambert 定律用微分路径长度因子把散射组织中的光衰减变化与色基浓度变化线性相连，因几何项未知而只能给出相对浓度变化。"
aliases: ["modified Beer–Lambert law", "MBLL", "differential MBLL", "dMBLL", "Beer–Lambert law", "BLL", "differential pathlength factor", "DPF", "partial pathlength"]
review_status: needs_review
agent: Qwen3.8-Flash
---

# 修正 Beer–Lambert 定律

> **一句话定义：** 修正 Beer–Lambert 定律（MBLL）把标准 Beer–Lambert 定律中的几何厚度替换为被散射拉长的平均光子路径长度（以无量纲的微分路径长度因子 DPF 乘以源探间距表示），并附加一项取决于几何与耦合、在差分测量中被消去的常数项，从而在散射主导的组织中把光衰减变化与色基浓度变化线性联系起来（Delpy et al., 1988, Phys Med Biol；Oshina & Spigulis, 2021, J Biomed Opt）。

## 快速理解

在比色皿里，吸光度只由"浓度 × 光程"决定，光程就是皿厚。组织不是比色皿：光子进来后被散射得体无完肤，实际走过的路径远长于光源到探测器的直线距离（成人头部 DPF 约 6，即路径约为间距的 6 倍；Duncan et al., 1995, Phys Med Biol，摘要级），而且我们既不知道有多少光真正耦合进组织、也不知道仪器与边界带来的固定损耗有多大。

MBLL 的处理办法是把"路径拉长"用一个可实测的因子吸收掉，把"未知的固定损耗"塞进一个常数项 G，然后靠**同一通道上的前后两次测量相减**把 G 与耦合项一起减掉。代价是：得到的只能是浓度**变化量**，不能是绝对浓度。这正是连续光 fNIRS 在所有 BCI 文献中只报告 ΔcHbO/ΔcHbR 的根本原因（Scholkmann & Wolf, 2013, J Biomed Opt，摘要级）。

## 概念界定与边界

**工作定义。** 本节点界定 MBLL 这一换算律本身：它从哪里来、每项是什么、在什么条件下成立、误差从哪里进入。

**包含内容。** 标准 Beer–Lambert 定律的形式与假设；其在散射介质中失效的原因；MBLL 的 OD 形式与强度形式；差分形式（dMBLL）及其成立条件；DPF 与偏路径长度（partial pathlength）的区别与取值来源；连续光/频域/时域与 MBLL 的关系；已核验的误差量级。

**不包含内容。**

- 组织吸收与散射参数本身的物理来源（μa、μs′、g、光学窗口）属 [[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/光吸收与散射|光吸收与散射]] 概念。
- BOLD 效应及血氧变化的生理解释属其他概念节点；血红蛋白浓度变化作为信号的含义由 02\_signal 侧节点承担。
- 仪器实现（光源、探测器、调制方案）与图像重建算法属方法/硬件节点，本节点只在"与 MBLL 的关系"处简要触及。

**与相邻概念的区分。** "光程（OPL）"是有长度量纲的平均路径长度，"DPF"是其与源探间距之比（无量纲）；"偏路径长度"只统计穿过特定组织层的那部分路径，决定该层吸收变化的灵敏度，三者不可混用（Okada & Delpy, 2003, Appl Opt，摘要级）。

## 核心原理与关键性质

### 1. 标准 Beer–Lambert 定律及其前提条件

$I=I_0\,e^{-\mu_a d},\qquad A=\log\frac{I_0}{I}\propto d,\qquad A(\lambda)=\log\frac{I_0}{I}=\varepsilon(\lambda)\cdot d\cdot c$

- I₀：入射光强度；I：透过厚度 d 后的光强度（同单位，比值无量纲）。
- d：吸收层厚度／几何光程，单位 cm。
- μa：吸收系数，单位 cm⁻¹。
- ε：摩尔消光系数，单位 cm⁻¹ M⁻¹（亦写作 M⁻¹cm⁻¹）。
- c：吸光分子浓度，单位 M（mol/L）。
- A：吸光度（无量纲，以常用对数计）。

以上形式与其提出脉络（Bouguer 1729 提出准直光束强度随路径长度呈指数衰减；Lambert 1760 给出数学表述，即吸光度与光程成正比；Beer 1852 把浓度纳入吸收系数）见 (Oshina & Spigulis, 2021, J Biomed Opt，全文级)。

该定律成立的前提被逐条列出为：辐射束为单色、准直且垂直于样品表面；由单一分子种类独立吸收（不与其他分子耦合）；分子间相互作用不改变吸收概率；样品均匀且不散射辐射（同上，全文级）。Oshina & Spigulis 同时指出，"在现实中严格满足这些条件可能是不可能的，尤其当测量对象是活体组织时"。

### 2. 组织中失效的物理起因

(Oshina & Spigulis, 2021，全文级) 的判断是："散射是恰当应用 Beer–Lambert 定律的主要问题；若散射作用不可忽略，色基浓度的计算就不准确。" 其机理包含两层：

- 组织中介质内同时存在 Mie 散射与 Rayleigh 散射，二者效率随波长变化，因此光学路径长度（OPL）本身依赖波长并反过来影响吸收项（同上）。
- 只有强度的连续光测量无法区分吸收 μa 与散射 μs′，因而不能对组织光学性质作绝对表征（Dehaes et al., 2011, Biomed Opt Express，全文级）。

散射修正的最早尝试来自血液本身：Twersky 在光程项之外补一项红细胞散射损失，写成截距式

$\mathrm{OD}=m\varepsilon+B,\qquad m=cd,\quad B=\text{散射相关的截距}$

其后果是当 ε 较大时 OD 与浓度近似线性，而 ε 较小时散射主导、OD 与浓度呈抛物线关系(Oshina & Spigulis, 2021，全文级)。这说明散射破坏的不只是比例系数，还有线性本身——MBLL 正是在"重新把线性抢回来"的意义上成立，且只在差分与小变化范围内成立。

### 3. MBLL 的形式与每一项的含义

针对组织漫反射测量，Delpy 等给出的 MBLL 为

$\mathrm{OD}(\lambda)=-\log\frac{I}{I_0}=\mathrm{DPF}(\lambda)\cdot\mu_a(\lambda)\cdot d_{io}+G$

- DPF(λ)：微分路径长度因子，无量纲，取决于吸收系数、散射系数与散射相函数；它把几何间距换算为平均光子路径长度。
- μa(λ)：组织吸收系数，单位 cm⁻¹。
- d\_io：光源与探测器之间的间距（inter-optode distance），单位 cm。
- G：与几何相关的因子（无量纲），涵盖耦合、边界与仪器固定损耗。

原文并明确指出："由于 G 通常是未知的，用该式无法求出色基浓度的绝对值。"(Oshina & Spigulis, 2021，全文级)与之等价的强度形式为

$I=\chi\, I_0\, e^{-\mu_a\cdot \mathrm{DPF}\cdot d+G}$

其中 χ 为光耦合效率、d 为光纤间距（同上）。"χ 与 G 均未知，因此近红外光谱通常在 χ 与 G 保持恒定的条件下测量强度变化。"（同上）

需注意对数底数口径：该文式 (8) 的 OD 以常用对数（log₁₀）定义，而其差分形式式 (15) 写作自然对数 ln，两者相差常数因子 ln 10；跨文献比较衰减量或浓度换算系数时必须先核对底数(Oshina & Spigulis, 2021，全文级)。

DPF 的量级：生物组织通常在 3（肌肉）到 6（成人头）之间(Oshina & Spigulis, 2021，全文级)。它必须由实验确定：时域测量给出跨大鼠头部的路径长度为其头径的 5.3 ± 0.3 倍(Delpy et al., 1988，摘要级)；相位分辨测量在 807 nm 处给出成人头 6.26（±14.1%）、新生儿头 4.99（±9%）、成人前臂 4.16（±18.8%）、成人小腿 5.51（±18%）(Duncan et al., 1995，摘要级)。

### 4. 差分形式（dMBLL）与被消去的量

$\Delta A=\ln\frac{I_1}{I_2}=L\cdot\Delta\mu_a$

其中 I₁、I₂ 为同一通道在两个状态（或两个波长）下测得的光强，L 为平均光程长度（单位 cm，等于 DPF 与源探间距之积）。吸收系数的变化由两种血红蛋白贡献：

$\Delta\mu_a(\lambda)=\varepsilon_{\mathrm{O_2Hb}}(\lambda)\,\Delta c_{\mathrm{O_2Hb}}+\varepsilon_{\mathrm{HHb}}(\lambda)\,\Delta c_{\mathrm{HHb}}$

在两个波长 λ₁、λ₂ 上联立即可解出 ΔcO2Hb 与 ΔcHHb（Oshina & Spigulis, 2021，全文级，其式 (17)–(18) 给出显式解；式中 L 为平均路径长度，单位 cm，ε 单位 cm⁻¹ M⁻¹，c 单位 M）。

差分之所以合法，是因为相减把与状态无关的量全部消去：G 与 χ 不出现在 ΔA 中。其成立条件同样被明确写出："MBLL 的微分形式（dMBLL）对于相对较小的衰减变化是正确的，条件是 G（几何相关因子）恒定且吸收是均匀的。"（同上，全文级）

由此可推出三条使用纪律：

1. 衰减变化必须"小"——大变化会改变 μa 进而改变路径长度分布，L 不再是常数。
2. 两次测量间的耦合与几何必须不变——贴附松动、头皮压陷都会改变 G。
3. 吸收必须近似均匀——局部强吸收变化会使按均质假设换算的浓度失真（Strangman et al., 2003, NeuroImage，摘要级）。

### 5. DPF 的依赖结构与误差传播

- **随间距**：DPF 在源探间距大于约 2.5 cm 后近似恒定（Duncan et al., 1995，摘要级；与 Oshina & Spigulis 2021 所述半无限几何下"当 d\_io > 2.5 cm 时 DPF 对 d\_io 依赖可忽略"条件一致）。
- **随波长**：四波长（690/744/807/832 nm）实测 DPF 存在系统性波长差异(Duncan et al., 1995，摘要级)。
- **随年龄**：283 名 1 天至 50 岁被试（200 MHz，间距 4.5 cm）给出经验式 DPF₆₉₀ = 5.38 + 0.049·Age^0.877、DPF₇₄₄ = 5.11 + 0.106·Age^0.723、DPF₈₀₇ = 4.99 + 0.067·Age^0.814、DPF₈₃₂ = 4.67 + 0.062·Age^0.819（Age 单位：岁；Duncan et al., 1996, Pediatr Res，摘要级）；成人值高于新生儿，儿童由插值得到的做法其可靠性未明（同上）。
- **通用解析式**：针对人额部，DPF(λ, Age) = 223.3 + 0.05624·Age^0.8493 − 5.723×10⁻⁷·λ³ + 0.001245·λ² − 0.9025·λ（λ 单位 nm，Age 单位岁）——本库据 (Oshina & Spigulis, 2021，全文级) 转引 (Scholkmann & Wolf, 2013, J Biomed Opt，摘要级) 的式 (10) 记录，后者摘要亦确认 DPF 取决于波长、被试年龄与组织类型，并已对六个独立 DPF 数据集作验证。
- **个体散布与固定值的取舍**：Duncan 等指出"数值散布很宽，这意味着理想情况下 DPF 应在每次研究时实测"(Duncan et al., 1996，摘要级)；支持使用固定值的理由是组织散射系数在可见—近红外区随波长近似线性下降、不同组织类型的衰减斜率接近(Oshina & Spigulis, 2021，全文级)。
- **误差量级**：由于小波长差展开显含 ∂DPF/∂λ 项，DPF 方案与摩尔消光系数表的选择会直接改变结果；一项对照显示，采用常数 6 与采用额部公式、以及选用 Prahl/Cope/Zijlstra 三套不同 ε 值之间，所得血红蛋白变化结果相差 5%–25%（Izzetoglu & Holtzer，转引自 Oshina & Spigulis, 2021，全文级）。

### 6. 偏路径长度：DPF 不等于脑灵敏度

平均光程是全部被探测光子的性质，而"脑内吸收变化引起多少信号变化"由脑层偏光程决定。蒙特卡洛分层成人头模的结果显示：CSF 层中蛛网膜小梁造成的低散射对可用时域实验直接测量的平均光程影响很小，却强烈影响脑组织内的偏光程；在 30 mm 间距下，脑内偏光程主要取决于颅骨内表面深度，而灵敏度剖面显著受 CSF 层厚度影响；颅骨增厚使平均光程上升而脑内偏平均光程下降，因此"用平均光程替代偏光程来补偿颅外层厚度差异是不合适的"（Okada & Delpy, 2003, Appl Opt I/II，摘要级）。就成人而言，颅外层厚度可超过 1 cm，是该类误差的主导来源(Dehaes et al., 2011，全文级)。

### 7. 与不同测量形式及其他定律的关系（简要）

- **时域**：皮秒脉冲飞行时间可直接估计组织中的光程；蒙特卡洛显示时间弥散脉冲的均值与定量光谱计算所采用的路径长度相关，并已在体模中得到验证(Delpy et al., 1988，摘要级)。
- **频域**：强度调制（200 MHz）光的相位与衰减可给出绝对光程(Duncan et al., 1995，摘要级)；频域多距离法利用多间距斜率反演基线光学性质(Dehaes et al., 2011，全文级)。
- **连续光**：只能给出氧合/脱氧血红蛋白的相对浓度变化（Scholkmann & Wolf, 2013，摘要级；Dehaes et al., 2011，全文级），其代价正是本节点第 4 小节的差分形式。
- **扩展 MBLL（EMLB）**：OD(λ) = G₀ + μa·d₀ + G₁λ + λe^(−μa·d₁)，把散射与表皮吸收显式写成波长项；在两层皮肤模型的蒙特卡洛对照中，MBLL 的平均绝对误差为 10%，扩展形式为 0.4%（Huong et al.，转引自 Oshina & Spigulis, 2021，全文级）。
- **替代路径**：完全不使用 MBLL 的做法包括扩散近似（Arridge et al., 1993, Med Phys，摘要级）与蒙特卡洛正演反演(Oshina & Spigulis, 2021，全文级)。

## 与脑机接口的关系

- **输出量的性质由本定律决定。** fNIRS-BCI 的特征是相对浓度变化而非绝对生理量，因而跨会话、跨被试的比较必须先归一化，连续解码指标（相关系数、R²、RMSE）也只能在个体内基线上解释，见 [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]] 与 [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信号模态分类|脑机接口的信号模态分类]]。
- **系统误差与混杂是设计约束。** 波长选择要兼顾随机误差与系统误差的传播，同时须滤除系统生理信号混杂、以重叠测量提高空间分辨率、用结构/功能 MRI 先验减小部分容积误差；该文并明确当时只能提供相对测量（Boas et al., 2004, NeuroImage，摘要级）。
- **通道间比较需谨慎。** 全局变化可可靠测量，而局部变化在均质假设下会产生错误的浓度估计，误差来源被归为四类（波长间路径长度因子的绝对值与相对差异、吸收变化相对探头的位置与范围、两种血红蛋白空间分布可能不同、多区激活同时监测的可能），并通过波长选择与光极布置把各项压到 <10%(Strangman et al., 2003，摘要级)。
- **与生理信号层对接。** 换算得到的 ΔcHbO/ΔcHbR 作为信号对象的解释见 [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/氧合血红蛋白与脱氧血红蛋白浓度变化|氧合血红蛋白与脱氧血红蛋白浓度变化]]。

## 关键研究与证据（按需）

- **奠基（1988）**：Delpy 等给出面向组织漫反射的 MBLL 并证明时域路径长度可用于定量（摘要级）；同期 Cope 等的定量方法学报告本库仅核验题名与出版信息(Cope et al., 1988, Adv Exp Med Biol 222: 183–189)，不用于任何公式或数值细节。
- **人体 DPF 定标（1995/1996）**：Duncan 等以相位分辨光谱给出部位、波长、年龄三维依赖及离散度（摘要级）。
- **偏路径长度与分层结构（2003）**：Okada & Delpy 用分层头模分离"总光程"与"脑内灵敏度"（摘要级）。
- **误差定量（2003/2004）**：Strangman 等定量局部变化的换算误差来源（摘要级）；Boas 等给出提高精度所需的改进方向（摘要级）。
- **系统化整理（2021）**：Oshina & Spigulis 汇编 BLL 假设、MBLL/EMLB 各形式、DPF 取值区间与差分形式的成立条件（全文级），是本节点公式与限制条目的主要依据。

**本节点未做的核验。** 未取得摩尔消光系数 ε 谱的具体数值表，故本节点只报告"选表差异导致 5%–25% 结果差异"这一量级，不给出 ε 数值；基于光强干涉（intensity interferometry）的近红外路线本库尚未核验；Cope（1988）等仅题名级文献不支持本节点任何具体陈述。

## 适用限制与不确定性

1. **成立条件严格且只有相对量。** 差分形式要求"小变化 + G 恒定 + 吸收均匀"三者同时满足（Oshina & Spigulis, 2021）；任一条被破坏，ΔA 与 Δc 的正比关系即不成立；同时 G 未知使绝对浓度不可求（同上），连续光亦无法分离吸收与散射（Dehaes et al., 2011）。
2. **散射并非恒定背景。** 组织散射在肌肉收缩（张力动力学）与脑内神经元激活（生理或病理条件）时会发生变化(Oshina & Spigulis, 2021，全文级)，这会污染"只有吸收在变"的前提，在运动类 BCI 范式中尤其需要警惕。
3. **DPF 需按部位、波长与年龄取值，且不足以描述脑灵敏度。** 肢体与头、成人与新生儿差别明显（Duncan et al., 1995/1996，摘要级），个体散布宽、作者建议实测（Duncan et al., 1996）；同时平均光程不能替代偏光程（Okada & Delpy, 2003），故 DPF 校正后的 Δc 仍应按"加权后的表层＋深层混合信号"理解。
4. **扩展形式以复杂度换精度。** EMLB 一类修正把平均误差从 10% 降到 0.4%（两层皮肤模型，转引自 Oshina & Spigulis, 2021），但该结果属特定模型条件且需额外计算资源，本库不将其外推为脑测量的通用精度。

## 相关节点（按需）

- [[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/氧合血红蛋白与脱氧血红蛋白浓度变化|氧合血红蛋白与脱氧血红蛋白浓度变化]]：本定律输出量的信号学解释。
- [[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/光吸收与散射|光吸收与散射]]：μa、μs′、g 与 650–950 nm 光学窗口的物理来源，即本定律中散射项与几何项的前提。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口的信号模态分类|脑机接口的信号模态分类]]：血流/光学模态相对电生理模态的量纲与口径差异。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-100 连续解码指标（相关系数、R²、RMSE）|C-100 连续解码指标（相关系数、R²、RMSE）]]：相对浓度变化作为连续解码目标时的评价口径。
- [[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/脑机接口（BCI）|脑机接口（BCI）]]：上位概念。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Delpy et al., 1988, Phys Med Biol) | Delpy D. T., Cope M., van der Zee P., Arridge S., Wray S. & Wyatt J., 1988, Estimation of optical pathlength through tissue from direct time of flight measurement | Physics in Medicine and Biology, 33(12): 1433–1442 | https://doi.org/10.1088/0031-9155/33/12/008（PMID 3237772） | 原始方法学研究（时域飞行时间＋蒙特卡洛＋体模＋大鼠头） | 仅摘要级核验：支持"散射介质定量需知光程、可由皮秒脉冲飞行时间估计""时间弥散脉冲均值与定量光谱所用路径长度相关""跨大鼠头部光程为头径 5.3±0.3 倍"；MBLL 公式表述取自 Oshina & Spigulis（2021）对该文的转引 |
| (Cope et al., 1988, Adv Exp Med Biol) | Cope M., Delpy D. T., Reynolds E. O., Wray S., Wyatt J. & van der Zee P., 1988, Methods of quantitating cerebral near infrared spectroscopy data | Advances in Experimental Medicine and Biology, 222: 183–189 | https://doi.org/10.1007/978-1-4615-9510-6\_21（PMID 3129910） | 会议论文集式方法学报告（无公开摘要） | 仅题名与出版信息核验；用于说明 MBLL 的同期提出脉络，不支持本节点任何公式、数值或限制条目 |
| (Duncan et al., 1995, Phys Med Biol) | Duncan A., Meek J. H., Clemence M., Elwell C. E., Tyszczuk L., Cope M. & Delpy D. T., 1995, Optical pathlength measurements on adult head, calf and forearm and the head of the newborn infant using phase resolved optical spectroscopy | Physics in Medicine and Biology, 40(2): 295–304 | https://doi.org/10.1088/0031-9155/40/2/007（PMID 7708855） | 原始人体测量（100 名成人＋35 名新生儿，200 MHz 相位分辨，690/744/807/832 nm，间距 >4 cm） | 仅摘要级核验：支持 DPF 的波长/部位/年龄依赖与具体取值（807 nm：成人头 6.26±14.1%、新生儿头 4.99±9%、成人臂 4.16±18.8%、成人腿 5.51±18%）及"间距 >2.5 cm 后近似恒定"；数值限于该装置与部位条件 |
| (Duncan et al., 1996, Pediatr Res) | Duncan A., Meek J. H., Clemence M., Elwell C. E., Fallon P., Tyszczuk L., Cope M. & Delpy D. T., 1996, Measurement of cranial optical path length as a function of age using phase resolved near infrared spectroscopy | Pediatric Research, 39(5): 889–894 | https://doi.org/10.1203/00006450-199605000-00025（PMID 8726247） | 原始人体测量（283 名 1 d–50 岁，200 MHz，间距 4.5 cm） | 仅摘要级核验：支持四个波长的 DPF–年龄经验式、成人高于新生儿、"散布宽→宜每次实测"的结论；儿童插值可靠性原文即存疑，故本节点不用于儿童定量 |
| (Okada & Delpy, 2003, Appl Opt I/II) | Okada E. & Delpy D. T., 2003, Near-infrared light propagation in an adult head model. I. Modeling of low-level scattering in the cerebrospinal fluid layer；II. Effect of superficial tissue thickness on the sensitivity of the near-infrared spectroscopy signal | Applied Optics, 42(16): 2906–2914；42(16): 2915–2922 | https://doi.org/10.1364/AO.42.002906；https://doi.org/10.1364/AO.42.002915（PMID 12790439；12790440） | 建模研究（分层成人头模蒙特卡洛） | 仅摘要级核验：支持"CSF 低散射层几乎不改变平均光程但显著影响脑内偏光程""30 mm 间距下偏光程主要取决于颅骨内表面深度""平均光程不可替代偏光程"；不提供具体偏光程数值 |
| (Strangman et al., 2003, NeuroImage) | Strangman G., Franceschini M. A. & Boas D. A., 2003, Factors affecting the accuracy of near-infrared spectroscopy concentration calculations for focal changes in oxygenation parameters | NeuroImage, 18(4): 865–879 | https://doi.org/10.1016/S1053-8119(03)00021-1（PMID 12725763） | 方法学研究（含实验与仿真对照） | 仅摘要级核验：支持"全局变化可靠、局部变化可致错误浓度估计"与四类误差来源清单，以及"通过波长选择与光极布置可把各项误差降到 <10%"；该 <10% 属该文方案条件下的结论，不作通用保证 |
| (Boas et al., 2004, NeuroImage) | Boas D. A., Dale A. M. & Franceschini M. A., 2004, Diffuse optical imaging of brain activation: approaches to optimizing image sensitivity, resolution, and accuracy | NeuroImage, 23 Suppl 1: S275–S288 | https://doi.org/10.1016/j.neuroimage.2004.07.011（PMID 15501097） | 综述＋立场性方法学论文 | 仅摘要级核验：支持"漫射光学成像可提供 HbR/HbT 等变化以区分耗氧与血流改变""当时仅提供相对测量"及四项改进方向（波长选择以最小化误差传播、滤除系统生理混杂、重叠测量提高分辨率、以 MRI 先验减小部分容积误差）；不用于具体误差数值 |
| (Scholkmann & Wolf, 2013, J Biomed Opt) | Scholkmann F. & Wolf M., 2013, General equation for the differential pathlength factor of the frontal human head depending on wavelength and age | Journal of Biomedical Optics, 18(10): 105004 | https://doi.org/10.1117/1.JBO.18.10.105004（PMID 24121731） | 方法学研究（解析式拟合与多数据集验证） | 仅摘要级核验：支持"连续光近红外光谱/成像测量的是氧合与脱氧血红蛋白的相对浓度变化""因组织高度散射，光路长于源探间距 d，需乘以 DPF 计入，DPF 取决于波长、年龄与组织类型""已对六个独立 DPF 数据集验证"；解析式具体形式经 Oshina & Spigulis（2021）转引取得 |
| (Oshina & Spigulis, 2021, J Biomed Opt) | Oshina I. & Spigulis J., 2021, Beer–Lambert law for optical tissue diagnostics: current state of the art and the main limitations | Journal of Biomedical Optics, 26(10): 100901 | https://doi.org/10.1117/1.JBO.26.10.100901（PMID 34713647；PMC8553265） | 综述（开放获取） | 全文级核验（PMC8553265）：支持 BLL 形式与假设清单、Twersky OD = mε + B、Delpy MBLL（OD = DPF·μa·d\_io + G）与"因 G 未知不能求绝对浓度"、强度形式 I = χI₀e^(−μa·DPF·d+G) 及"χ、G 未知故测变化"、dMBLL 成立条件、DPF 3–6 与 d\_io > 2.5 cm 条件、双波长求解式、EMLB 10%/0.4% 对照、DPF 随波长的斜率论证、散射随肌肉与神经激活变化、ε 表与 DPF 方案 5%–25% 差异；作为二手综述，其转引数值已标注转引对象 |
| (Dehaes et al., 2011, Biomed Opt Express) | Dehaes M., Grant P. E., Sliva D. D., Roche-Labarbe N., Pienaar R., Boas D. A., Franceschini M. A. & Selb J., 2011, Assessment of the frequency-domain multi-distance method to evaluate the brain optical properties: Monte Carlo simulations from neonate to adult | Biomedical Optics Express, 2(3): 552–567 | https://doi.org/10.1364/BOE.2.000552（PMID 21412461；PMC3047361） | 建模＋方法学研究（MRI 头模蒙特卡洛，四种年龄） | 全文级核验（PMC3047361）：本节点仅用于支持"连续光无法区分 μa 与 μs′、故不能绝对表征光学性质""频域多距离法用多间距相位与衰减反演均质假设下的基线性质""扩散近似在 5–20 mm 失效""成人颅外层厚度可超过 1 cm"；不用于浓度换算数值 |
| (Arridge et al., 1993, Med Phys) | Arridge S. R., Schweiger M., Hiraoka M. & Delpy D. T., 1993, A finite element approach for modeling photon transport in tissue | Medical Physics, 20(2): 299–309 | https://doi.org/10.1118/1.597069 | 方法学研究（有限元求解扩散近似） | 仅摘要级核验（取得出版方摘要，未取全文）：仅用于支持"扩散近似与蒙特卡洛是 MBLL 之外的替代建模路线"；不提供组织参数或精度数值 |
