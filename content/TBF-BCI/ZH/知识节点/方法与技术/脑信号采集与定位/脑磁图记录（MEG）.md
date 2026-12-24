---
publish: true
type: method
title: "脑磁图记录（MEG）"
aliases: ["脑磁图", "Magnetoencephalography", "MEG"]
description: "磁传感器非侵入记录神经电流产生的头外磁场，适合快速时间过程与有条件源定位，不直接测单神经元动作电位。"
review_status: needs_review
agent: [DeepSeek-V4.1-Flash, GPT-6.2]
source: "复制自脑科学森林：forAccess/03_方法与模型轴/神经活动测量/脑磁图.md（2026-12-07，二阶段 1:1 对应替换，蓝图条目 M-006）"
---

# 脑磁图记录（MEG）

> **一句话介绍：** [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/脑磁图|脑磁图]]（magnetoencephalography, MEG）以极灵敏的磁传感器非侵入性记录头部周围由神经群体电流产生的微弱磁场，适合研究脑活动的快速时间过程、节律及有条件的空间来源估计；它直接测量的是头外磁场，不是单神经元的动作电位。

## 快速理解

MEG 在 BCI 系统里是换能环节的一种高时间精度但低部署自由度的选择：它能支撑需要毫秒级时间结构的离线分析，代价是把使用场景锁进磁屏蔽与固定几何。其机制是，神经元突触输入可引起树突上的电流。大量方向较一致的皮层锥体细胞在足够同步时，其合成电流产生的磁场可能在头外被探测。MEG 将磁传感器放在头部周围，像“高灵敏的电磁听诊器”一样记录磁场随时间变化的波形。即使采样十分迅速，也**不能从一条磁场曲线直接看见具体细胞、通道或脑区** (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci)。

对 BCI 设计而言，两条技术路线意味着不同的部署约束：超导量子干涉器件（SQUID）通常置于需要低温制冷的固定头盔阵列中；光泵磁力计（OPM）可做成贴近头皮、部分随头部移动的配置。后者有改善儿童贴合及自然运动实验的潜力，但仍依赖磁屏蔽、残余磁场调零、传感器定位、动态范围与信噪条件，**“可穿戴”不等于“无需屏蔽的任意环境录制”** (Boto et al., 2018, Nature; Tierney et al., 2019, Neuroimage; Edgar et al., 2026, Psychophysiology)。

在 BCI 流水线里，一次任务可以输出传感器上的诱发场、频谱和节律变化，这些是可以直接进入解码器的观测；若把磁场重建成大脑皮层活动，还需要结构 MRI、头部几何以及数学逆解，这一步会给下游解码引入模型先验。临床上，MEG 能对部分癫痫样放电进行辅助定位；磁源位置与致痫区、手术切除范围并非同一个概念 (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2020, J Clin Neurophysiol)。

**BCI 设计必须区分的三层证据：** （1）传感器测得的磁场是直接观测；（2）“磁源位于某脑区”是依赖模型的逆问题估计；（3）“该脑区负责某功能或造成某种疾病”还需要独立的机制和因果证据。三层中只有第一层可以不经额外假设地进入在线系统。

## 原理与操作流程

这一节描述的是 BCI 换能与特征生成链路上每一环对下游性能的约束：源朝向决定哪些成分可被解码，传感器几何决定空间可分辨性，逆解决定源空间特征能否安全进入解码器。

### 神经磁场的来源与方向选择性

在 BCI 的换能环节里，源朝向直接决定可解码成分的有无：在常见皮层条件下，MEG 尤其敏感于大群排列方向相似、时间上协调变化的锥体细胞树突突触后电流；这不等于 MEG 信号只由某一种神经过程贡献，也不意味着单个动作电位通常可以从头外独立识别 (Hämäläinen et al., 1993, Rev Mod Phys)。

理想球形头模型下，严格径向电流偶极子的头外磁场为零，因此 MEG 相对偏向对切向源的检测；这条方向选择性是 BCI 范式设计的前置约束——以径向源为主的意图若要在 MEG 上解码，不能假设信号缺失等于该意图不存在。真实头部并非严格球形，且多源电流会混合，**“MEG 完全看不到任何径向活动”并不成立**。EEG 对源取向和导电率的敏感性与 MEG 不同，二者存在互补 (Hämäläinen & Sarvas, 1989, IEEE Trans Biomed Eng; Ahlfors et al., 2010, Brain Topogr)。

### 两类传感器实现

两条传感器路线对应两类 BCI 部署约束：固定头盔把场景锁在实验室，贴头阵列放宽运动自由度但仍要求磁环境控制。

| 维度 | SQUID-MEG | OPM-MEG | 必须说明的边界 |
| --- | --- | --- | --- |
| 原理 | 低温超导磁传感，常有磁力计与梯度计 | 光泵原子磁力计，配置可贴近头皮 | 传感器测量同类磁场，但噪声、方向与标定不同 (Tierney et al., 2019, Neuroimage) |
| 几何 | 固定头盔，头型决定脑—传感器距离 | 可采用随头皮贴合的柔性或定制阵列 | 更近可能提高局部信号，但**更近不等于全脑空间定位总更好** (Feys et al., 2022, Radiology) |
| 运行条件 | 需制冷、磁屏蔽及长期校准 | 不需液氦超导制冷，但通常仍需屏蔽和残余场补偿 | 设备成本、维护与工作场地依具体系统而变 (Boto et al., 2018, Nature) |
| 受试者运动 | 头相对固定阵列运动造成几何变化 | 传感器可以随头移动，但残余磁场梯度仍会产生伪迹 | 允许一定自然动作不是保证任何运动都没有伪迹 (Feys et al., 2022, Radiology) |
| 验证等级 | 多年积累的临床和方法标准 | 已有原型、儿童与成人患者的直接设备比较 | 与另一设备结果相近不是临床金标准已完全验证 (Ren et al., 2025, Neuroimage) |

### 从磁场到脑区的数学逆问题

在 BCI 里，这一小节决定源空间特征能不能被信任：逆解是模型产物，下游解码器继承的误差与逆解的先验同源。在固定模型下，多通道磁场的简化前向表达式为：

$$
\mathbf{b}(t)=\mathbf{L}\mathbf{j}(t)+\boldsymbol{\epsilon}(t)
$$

$\mathbf{b}(t)$ 是传感器读数；$\mathbf{j}(t)$ 是候选神经源电流参数；导联场矩阵 $\mathbf{L}$ 取决于源、头部几何和传感器位置／方向；$\boldsymbol{\epsilon}(t)$ 为噪声与未建模误差。由已知电流源计算磁场是**前向问题**，由磁场反推脑内源是**不适定／欠定逆问题**，即多种内部配置可能解释同一组观测 (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Mosher et al., 1999, IEEE Trans Biomed Eng)。

| 方法 | 通常得到什么 | 假设与风险 |
| --- | --- | --- |
| 等效电流偶极子 ECD | 少数偶极子的位置、方向和强度 | 预设源相对局灶；良好拟合不保证真实只有一个源 (Hämäläinen et al., 1993, Rev Mod Phys) |
| 最小范数估计 MNE 等 | 皮层网格上分布式的源时序和热点 | 正则化、噪声协方差、源深度与方向约束会改变分布 (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput) |
| LCMV／DICS 波束形成 | 特定位置的源时序、功率或相干估计 | 对协方差、相关源及源几何敏感，同步源可能被相互抵消 (Van Veen et al., 1997, IEEE Trans Biomed Eng; Gross et al., 2001, PNAS) |
| MRI 皮层约束和个体头模型 | 使来源估计更符合已知解剖形态 | MRI 提供几何而非神经源的直接“真实值” (Dale & Sereno, 1993, J Cogn Neurosci) |
| 源空间连接分析 | 多脑区时序统计依赖／频带耦合 | 逆解泄漏、共同输入与共同噪声会形成假连接；相关性不是因果 (Schoffelen & Gross, 2009, Hum Brain Mapp; Colclough et al., 2015, Neuroimage) |

### 典型操作与分析链

这条分析链在 BCI 语境下就是特征工程与验证流程：每一步都在为下游解码器决定可用信息的上限，而不是只为解释神经活动。各步骤为：

1. **界定任务和假说**：确定是诱发场（ERF）、非相位锁定的频带功率、静息态网络，还是痫样放电；分别预注册分析窗口与证据等级 (Gross et al., 2013, Neuroimage)。
2. **受试者安全及实验准备**：核实磁性物品、植入设备、眼动、肌电、刺激器与屏蔽室环境；临床应按机构实践规范审批 (Burgess, 2020, J Clin Neurophysiol)。
3. **头形与传感器定位**：记录头位指示、头坐标／设备坐标及 MRI 配准；OPM 还要记录每个传感器位置和灵敏方向 (Tierney et al., 2019, Neuroimage)。
4. **标定及原始采集**：检查空房间背景、坏道、噪声、磁场梯度、采样率、触发延迟、心电／眼电等；保存原始传感器时间序列 (Burgess, 2020, J Clin Neurophysiol)。
5. **可审计去噪**：评估信号空间分离（SSS）、时空 SSS、[[TBF-BS/ZH/03_方法与模型轴/数据分析/独立成分分析|独立成分分析]]、参考通道等是否误删脑信号 (Taulu & Kajola, 2005, J Appl Phys; Taulu & Simola, 2006, Phys Med Biol)。
6. **明确统计单位**：区分受试者、试次、通道、时窗、频带；处理多重比较，不用“最显著热点”倒推完整的起止时间 (Maris & Oostenveld, 2007, J Neurosci Methods)。
7. **开展源重建和连接分析**：公开头模型、源空间、方向约束、协方差、正则化与泄漏修正；检查结果对参数的敏感性 (Schoffelen & Gross, 2009, Hum Brain Mapp; Gross et al., 2013, Neuroimage)。
8. **跨方法验证**：结合 EEG、MRI、行为、临床记录及必要时的颅内电极数据；报告源定位的不确定性而不是只给一张彩色脑图 (Baillet, 2017, Nat Neurosci; Bagić et al., 2011, J Clin Neurophysiol)。

## 能回答什么，不能回答什么？

对 BCI 设计者而言，这一节划的是「可以直接写进解码器」与「必须先补建模或验证才能落地」的界线：能回答的部分对应可用特征，不能回答的部分对应需要额外假设支撑的设计决策。

### 比较直接的观测

以下三类观测可直接作为 BCI 解码特征，前提是触发、采样与信噪条件被完整记录。

- **事件何时在传感器可检测的磁场中出现**：例如声音后诱发场的变化、运动相关的振荡功率变化，以及条件间磁响应潜伏期的差别；精度仍受触发、采样、滤波、试次平均与信噪比影响 (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci)。
- **某种频率范围的神经群体节律如何变化**：可观察任务态、静息态磁场功率或相位统计的变化，不等于测到某一种递质的释放 (Brookes et al., 2011, PNAS)。
- **在特定临床记录期间是否出现痫样磁放电**：可量化磁场事件及其空间拓扑，并在模型条件下估计候选源 (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2011, J Clin Neurophysiol)。

### 需要额外建模、对照或验证的推断

这些推断若要用在 BCI 里，必须连同模型假设一起交付，否则下游解码器无法判断误差来自神经信号还是来自逆解。

- **精确脑源在哪里**：MEG 的源重建是非唯一的逆问题，需要头模型、源方向与正则化；源估计位于某皮层并不等于直接测得那里有单个“负责的神经元” (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput)。
- **深部或径向源是否不存在**：MEG 对深度和方向敏感，记录阴性可由不可观测性而不是生物学沉默造成；有条件检测到深部来源也不能推广为全脑各处都同等灵敏 (Ahlfors et al., 2010, Brain Topogr)。
- **两个脑区是否真的彼此连接**：信号混合、源泄漏及共同输入可在没有直接连接时形成统计同步。虚部相干和正交化等方法有其用途，但也会忽略真实的部分零相位相互作用 (Nolte et al., 2004, Clin Neurophysiol; Colclough et al., 2015, Neuroimage)。
- **临床致痫区／语言功能关键区**：术前 MEG 对定位可有辅助价值，但应结合症候学、EEG、MRI、语言任务和必要时颅内记录；不能直接据单个磁偶极子决定手术切除范围 (Papanicolaou et al., 2004, J Neurosurg; Burgess et al., 2011, J Clin Neurophysiol; Bagić et al., 2020, J Clin Neurophysiol)。

### 不能只凭 MEG 作出的结论

下面这些说法在 BCI 语境里等价于把换能层、建模层与功能层混为一谈，任何一条进入系统设计都会放大成错误约束。

- “看到一个磁场峰，就已经记录到某个神经元的一次动作电位。”
- “源图最亮的体素就是某种心理功能唯一的解剖中心。”
- “两区之间相干高，已证明存在直接结构连接、定向信息流或因果影响。”
- “一次痫样放电的源模型就是完整的发作起始区或最佳手术切除边界。”
- “SQUID 与 OPM 检出的事件相同，所以所有临床设备在所有疾病中都已等效。”
- “MEG 时间分辨率高，因此空间定位一定达到脑图显示的最小像素／网格尺寸。”

这些表述混淆了直接磁场信号、建模所得源分布与高层功能／因果假说 (Gross et al., 2013, Neuroimage; Baillet, 2017, Nat Neurosci)。

## 空间、时间尺度与适用对象

这些尺度直接决定 BCI 的范式可行性与可达的信息传输上限：时间尺度支持快速序列任务的可行性判断，空间尺度限制可分辨的目标数，适用对象限制被试招募与场景部署。

| 维度 | 典型研究能力 | 重要边界 |
| --- | --- | --- |
| 时间 | 能观测快速诱发场、持续性脑振荡及任务相关的快速变化 | 原始传感器采样间隔不等于神经源事件的绝对时间精度；刺激同步、滤波及平均引入误差 (Gross et al., 2013, Neuroimage) |
| 空间 | 多传感器围绕头部采集磁场，结合 MRI 和逆解估计部分皮层或深部来源 | 空间精度不等于传感器间距和源图网格大小；头模型、方向与噪声对定位有影响 (Ahlfors et al., 2010, Brain Topogr) |
| 适用群体 | 成人；具备对应设备／协议时的儿童和部分难以静止的受试者 | 头型匹配、行为状态、移动与植入物限制实际数据质量 (Feys et al., 2022, Radiology; Edgar et al., 2026, Psychophysiology) |
| 覆盖与深度 | 全头 SQUID 或多传感器 OPM 阵列、局部贴头测量 | 局部 OPM 贴头优势不能替代缺失脑区的覆盖；深部及部分方向的源弱 (Ren et al., 2025, Neuroimage) |
| 主要生理尺度 | 较大神经群体的同步电流产生的头外磁场 | 不可直接与单通道电流、细胞膜电压、Ca²⁺ 荧光或 BOLD 互换 (Hämäläinen et al., 1993, Rev Mod Phys) |
| 实验样本 | 可用于健康人任务实验、脑节律研究和特定临床用途 | 结论外推取决于样本、仪器和处理流程；技术可行性不同于临床效能证据 (Bagić et al., 2011, J Clin Neurophysiol) |

**不使用无条件的“MEG 空间分辨率固定为 X 毫米”或“时间分辨率必然等于采样间隔”**。经典综述对理想、有利的皮层源可能达到的定位能力有过估计，但不能把这种条件性结果变成适用于所有脑区、深度和算法的统一承诺 (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci)。

## 质量控制与典型伪迹

在在线闭环 BCI 里，伪迹的代价不是「数据变脏」而是「控制律被污染」：越接近实时，越没有事后剔除的余地，因此下面各类伪迹按对闭环的破坏程度排序处理。

### 1. 环境磁干扰、磁性材料与设备校准

环境磁干扰是 BCI 部署阶段最先遇到的约束：交通、电源、电梯、手机、金属物品、植入装置或刺激器能产生强烈干扰。SQUID 系统通常需要磁屏蔽室、背景噪声审查和传感器标定；OPM 还需关注残余磁场、梯度、零场控制、工作点漂移及通道串扰 (Taulu & Kajola, 2005, J Appl Phys; Tierney et al., 2019, Neuroimage; Burgess, 2020, J Clin Neurophysiol)。

**检查**：记录空房间磁场谱、坏道、磁场调零和设备状态；比较去噪前后的传感器数据。把硬件可在运动条件下记录理解为“已可脱离任何屏蔽环境”是未经支持的外推。

### 2. 头位改变、阵列几何与 OPM 运动伪迹

头位漂移在在线 BCI 中会同时改变解码器的输入分布与导联场，是闭环下最难补偿的一类漂移：在固定 SQUID 系统里，头动改变真实源至传感器的距离和方向；在随头 OPM 系统里，传感器虽然贴合头部，仍可能因穿过残余场梯度产生运动相关信号。头位、传感器朝向误差均可影响导联场计算和逆解 (Boto et al., 2018, Nature; Larson & Taulu, 2017, Brain Topogr; Feys et al., 2022, Radiology)。

**检查**：在任务全过程记录头位或可重建头动的信号；报告 MRI、头型、传感器坐标与朝向的配准误差，必要时对几何假设做灵敏度分析。

### 3. 眼动、心磁、肌肉和高频假信号

这类伪迹在 BCI 里最危险的地方是它们与任务时间锁定，会被解码器学成「意图」：眨眼、眼球转动、心跳、咬肌／面肌运动、呼吸及刺激装置可形成看似脑信号的时间锁定磁活动，尤其不应把高频肌肉活动未经检查就解释为脑内 γ 振荡 (Burgess, 2020, J Clin Neurophysiol)。

**检查**：收集适用的 EOG、ECG 或行为／眼动数据，检查频谱、时序、成分拓扑和空白刺激；应报告哪些独立成分被移除，不能认为 ICA 自动提供客观的“干净脑信号”。

### 4. SSS/tSSS、投影去噪和过度修正

去噪在 BCI 里属于会改变特征分布的处理步骤，过度修正会把可用信息一起删掉：空间分离方法可以在传感器几何与电磁边界条件成立时抑制远处或附近噪声，时空扩展还利用统计信息；这些方法不能保证在所有阵列、伪迹和低信噪比条件下无损恢复真实脑信号 (Taulu & Kajola, 2005, J Appl Phys; Taulu & Simola, 2006, Phys Med Biol)。

**检查**：保留校正前后的波形、频谱和关键实验效应。严重伪迹不宜仅因为软件可以计算出干净图像而视为已经恢复。

### 5. 逆解偏差、深度偏置与多源混合

这一类偏差会直接变成解码器的系统性错误，且无法用更多试次消除：最小范数方法与 ECD、波束形成器有不同的先验；相关源可使空间滤波失效，远处或取向不利的源容易低估。不同算法给出相似热点并不表示其误差来源独立 (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Van Veen et al., 1997, IEEE Trans Biomed Eng)。

**检查**：说明 MRI 头模、皮层网格、源方向与深度加权、噪声协方差、正则化和实验任务；使用模拟／替代参数报告定位的不确定性。

### 6. 功能连接的零延迟伪相关与不稳健性

若把连接特征用作 BCI 的控制变量，零延迟泄漏会把「同一个源的复制」误当成「两个脑区的协同」：同一个真实源可能在多个估计源处泄漏，形成貌似连通的网络图。虚部相干和多变量对称正交化可以处理一些零延迟混合，但其数学假设可能删除真实零相位作用，并不能消除所有共同原因 (Nolte et al., 2004, Clin Neurophysiol; Colclough et al., 2015, Neuroimage)。

一项基于公开数据比较多种 MEG 静息态连通性指标的研究发现，网络指标的重测表现差别明显；某些貌似稳定的结果可能包含稳定泄漏，某些严防泄漏的相位指标可靠性又偏低 (Colclough et al., 2016, Neuroimage)。

**检查**：报告脑区图谱、频带、时窗、空间泄漏校正、统计控制与多种指标敏感性，不能凭单一连边粗线推断因果通信。

### 7. 多重比较、后验选峰与独立样本层级

在 BCI 评价里，这一条决定离线指标能不能代表在线表现：MEG 同时覆盖通道、时间和频率，容易发生大量统计检验。聚类置换检验可在适当设计、交换性假设和统计实施下控制多重比较；但一个显著聚类的边界并不是效应真正发生的精确起止时间或脑区边界 (Maris & Oostenveld, 2007, J Neurosci Methods)。

**检查**：报告试次与被试的层级、坏试次排除标准、分析窗口预定规则、独立验证集，避免把试次作为独立参与者和事后挑选显著时窗。

### 8. 诊断对照与跨设备评估的错误等价

设备比较结论在 BCI 选型中最容易被误用，因此必须连同被试与记录条件一起读：2022 年 OPM 与 SQUID 的儿童小样本研究在传感器覆盖、脑—传感器间距和头动情况下存在差别，因此振幅、信噪比与临床定位能力不能合并成一个“更好”分数 (Feys et al., 2022, Radiology)。

2025 年的患者比较研究观察到相近的发作间期痫样放电检出与源定位，OPM 在其配置中的部分测量性能更好；但**与 SQUID 的一致性不是独立颅内定位／术后结局金标准**，且需评估厂商利益关系及人群和设备范围 (Ren et al., 2025, Neuroimage)。

### 最小可审计数据包

BCI 系统要复现一次在线结果，靠的正是这套记录而不是软件本身：保留传感器原始连续数据、刺激与同步时间戳、仪器和传感器配置、空房间噪声、坐标配准、头位、坏道、伪迹标记、SSS/ICA 设置、滤波与采样参数、原始及校正后轨迹、个体解剖模型、源估计及正则化参数、分析脚本版本、被试数与试次数和排除规则。软件平台提供便利而不自动提供可重复性 (Oostenveld et al., 2011, Comput Intell Neurosci; Tadel et al., 2011, Comput Intell Neurosci; Gramfort et al., 2014, Neuroimage; Niso et al., 2018, Sci Data)。

## 代表性实验或应用

下列证据决定 MEG 能被 BCI 引用到什么程度：每条都注明被试类型、记录条件与任务，因为 BCI 设计只能继承与自身条件匹配的那部分结论。

### 1. 脑磁信号的早期直接记录

在 BCI 视角下，这条证据只说明换能可行、不说明可解码：Cohen 使用超导磁传感器记录到人脑自发活动相关的磁信号，证明高灵敏非侵入式脑磁记录可行；后续电磁场理论与多通道阵列发展构成了 SQUID-MEG 研究基础 (Cohen, 1972, Science; Hämäläinen et al., 1993, Rev Mod Phys)。

**证据边界**：磁场可测不代表当时已具备现代全脑源定位能力，也不能直接分解为特定细胞的放电。

### 2. EEG、MEG 与 MRI 的共同约束

对 BCI 解码器而言，这一条意味着源空间特征必须先绑定个体解剖：早期基于 MRI 皮层几何和电流源模型的研究提出用解剖信息约束电磁源；最低范数及波束形成进一步推动从传感器波形到候选皮层位置的建模 (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Van Veen et al., 1997, IEEE Trans Biomed Eng)。

**证据边界**：前向模型和正则化是对逆问题作出额外假设，不是“证明源真实位于某个高亮像素”。

### 3. 振荡功率、动态相干与静息态网络

节律功率与源空间相干是可以进入 BCI 特征集的量，但它们来自离线建模而非在线控制：DICS 将源空间波束形成与节律相干分析结合。其后基于 MEG 的静息态网络研究显示了与部分 fMRI 网络相近的空间组织，并为神经电磁节律与脑网络动力学的研究提供独立时间尺度的观测 (Gross et al., 2001, PNAS; Brookes et al., 2011, PNAS; Hipp et al., 2012, Nat Neurosci)。

**证据边界**：网络模式相似不等于相同物理信号或信息流方向；源泄漏可能使看似强连通的网络发生偏差 (Colclough et al., 2015, Neuroimage; Colclough et al., 2016, Neuroimage)。

### 4. 癫痫放电与术前辅助源定位

这条临床证据线对 BCI 的意义是「源定位可用但非金标准」，它约束的是临床型 BCI 的验证口径：Sutherling 等在部分临床癫痫病例中对照 MEG 与颅内记录或其他定位证据，展示磁源测量的潜在临床价值；临床学会随后形成自发脑活动记录、术前功能定位和报告规范 (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2011, J Clin Neurophysiol; Burgess et al., 2011, J Clin Neurophysiol)。

临床汇编列举了多种适合考虑 MEG 的术前情境，但它是指南性／案例性证据整合，不是“所有癫痫病例做 MEG 均能改善结局”的随机试验结论 (Bagić et al., 2020, J Clin Neurophysiol)。

**证据边界**：痫样放电的磁偶极子聚类并不必然等于发作起始区或最佳切除边界。

### 5. 语言任务相关皮层定位

语言 BCI 若引用 MEG，只能引用「任务相关活动可定位」这一层，不能引用「功能必要性」：研究者利用 MEG 语言任务评估某些患者语言优势半球，并与其他临床定位方法进行比较，为癫痫或脑损伤相关术前规划提供补充信息 (Papanicolaou et al., 2004, J Neurosurg; Burgess et al., 2011, J Clin Neurophysiol)。

**证据边界**：任务相关的活动位置、语言优势和直接电刺激提示的功能必要性是不同概念；不能直接用 MEG 激活图决定切除范围。

### 6. OPM-MEG 扩展自然运动条件下的记录

这条路线是 MEG 进入 BCI 场景最相关的进展，但它放宽的是运动约束而不是环境约束：可穿戴传感器与残余场补偿结合，使受试者能够做一定幅度的头部自然动作时仍观察到可解释的神经磁信号，展示不同于固定 SQUID 头盔的实验方案 (Boto et al., 2018, Nature; Tierney et al., 2019, Neuroimage)。

**证据边界**：这一技术演示发生在有磁场控制的特定设备与环境；不能被概括为可在任意户外或高磁噪声环境无约束使用。

### 7. 儿童 OPM 与成熟 SQUID 的实测比较

对 BCI 设备选型而言，这两项研究给的是「在特定患者样本与特定配置下可比」，不是通用等效性：2022 年的单中心临床可行性研究，在**五名学龄癫痫儿童**中比较 OPM 和 SQUID 对发作间期痫样放电的检测及估计来源。两者结果在这一小样本里总体相近，但传感器数量／覆盖、脑—传感器间距和头动条件不同 (Feys et al., 2022, Radiology)。

2025 年另有**46 名癫痫患者**的比较研究，显示所测两套设备对发作间期痫样放电检出及亚脑叶级源定位总体一致，OPM 在该具体设备配置下的部分振幅和信噪表现较高 (Ren et al., 2025, Neuroimage)。

**证据边界**：后一研究是患者设备对照而不是颅内电极／术后结局独立金标准。两篇研究的人员、设备、覆盖、统计设计不同，不能直接合并为单一临床准确率。

### 8. 2026 年新发展：儿科展望与 OPM–fNIRS 同步记录

2026 年的两项进展分别对应 BCI 的适用人群与多模态集成两条设计线索：2026 年儿科研究群体对 SQUID 与 OPM 的优缺点、不同年龄头型的适配和源定位标准提出发展方向。这属于**专家前瞻综述**，不能误写为已经完成的独立临床试验 (Edgar et al., 2026, Psychophysiology)。

同年另有一项原始工程和人体实验，证明通过磁兼容设计，可以同步采集 OPM-MEG 与无光纤 fNIRS 的感觉诱发响应，便于在共同任务中比较神经磁活动和血流动力学指标 (Yang et al., 2026, Neuroimage)。

**证据边界**：该同步观测证明系统集成的可行性，不代表脑磁与血流信号彼此等价，更不能仅因同录而确定神经血管耦合的因果方向。

## 与其他方法的关系

在 BCI 的模态选择里，MEG 很少作为唯一模态出现，它更多承担「高时间精度的参照与交叉验证」角色，并与其它模态形成分工而非替代关系。

| 相关方法 | 互补性 | 不能直接互换的层次 |
| --- | --- | --- |
| EEG（[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/脑电图\|脑电图]]） | 同为非侵入性电磁场测量，可在源取向敏感性上互补 (Ahlfors et al., 2010, Brain Topogr) | EEG 测头皮电位，MEG 测头外磁场；不能简单说某一种总更准确 |
| 结构 MRI | 为个体头模型、皮层网格、传感器配准与解剖解释提供约束 (Dale & Sereno, 1993, J Cogn Neurosci) | MRI 的解剖图像不能独立确定 MEG 源解的真实性 |
| fMRI（[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/功能磁共振成像\|功能磁共振成像]]） | 在空间网络与时间节律上互补，可用于检验宏观功能图谱 (Brookes et al., 2011, PNAS) | BOLD 是血氧相关指标，MEG 是神经磁场；不能直接互换或不加模型地换算 |
| fNIRS（功能近红外光谱） | 磁兼容装备允许 OPM-MEG 与局部血流相关测量同步 (Yang et al., 2026, Neuroimage) | 同步变化不代表共同机制或因果方向 |
| 颅内 EEG／皮层电图／SEEG | 可在覆盖允许时与候选致痫源定位作交叉验证 (Sutherling et al., 1987, Ann Neurol) | 侵入记录自身有覆盖偏差，且不能成为全脑完整金标准 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/电压钳\|电压钳]]／[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/膜片钳\|膜片钳]] | 在细胞层面测电流或电位，有助于解释 MEG 的可能生理来源 | MEG 无法直接推断单通道电导、受体亚基、单细胞阈值 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/钙成像\|钙成像]] | 可从另一尺度观察神经细胞／局部群体钙信号 | 钙荧光是离子浓度相关光学读数，非头外神经磁场 |
| [[TBF-BS/ZH/03_方法与模型轴/因果干预/经颅磁刺激\|经颅磁刺激]]（TMS）或电刺激 | 干预特定神经过程可补充部分因果检验 | 任务中 MEG 相关源不等于已经证明该源必要 |
| FieldTrip、MNE、Brainstorm | 提供分析和可复现工作流的工具实现 (Oostenveld et al., 2011, Comput Intell Neurosci; Tadel et al., 2011, Comput Intell Neurosci; Gramfort et al., 2014, Neuroimage) | 不同算法／参数可改变结论，使用软件不等于得到独立验证 |

## 与脑机接口的关系

MEG 在 BCI 系统中对应最前端的信号获取环节：它提供毫秒级、可定位到皮层候选源的神经活动记录，因此主要作为解码器设计与特征选择的离线参照，而非在线控制回路的实际输入 (Baillet, 2017, Nat Neurosci; Hämäläinen et al., 1993, Rev Mod Phys)。它对下游设计施加的约束集中在记录条件上：受试者需在磁屏蔽环境中维持头位稳定，头动必须被监测和补偿；OPM 路线放宽了运动限制，但没有解除环境要求 (Larson & Taulu, 2017, Brain Topogr; Boto et al., 2018, Nature)。

可外推到 BCI 的是与时间进程、频带功率和诱发响应有关的结论，这类特征在离线分析中已有可重复的方法学支撑 (Gross et al., 2013, Neuroimage)。不可外推的是源间连接方向与临床致痫区定位的推断层级：前者受空间泄漏与指标可靠性限制，后者依赖患者样本与设备配置，现有 OPM 与 SQUID 对照只报告小样本或特定配置下的一致性，不构成在线闭环 BCI 的性能证据 (Colclough et al., 2016, Neuroimage; Feys et al., 2022, Radiology; Ren et al., 2025, Neuroimage)。

## 相关节点

- **测量方法**：[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/头皮脑电记录技术（EEG）|头皮脑电记录技术（EEG）]]、[[TBF-BCI/ZH/知识节点/器件与硬件/非电生理传感器/光泵磁力计（OPM）|光泵磁力计（OPM）]]、[[TBF-BCI/ZH/知识节点/器件与硬件/非电生理传感器/SQUID 脑磁传感器|SQUID 脑磁传感器]]、[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能磁共振成像（fMRI）|功能磁共振成像（fMRI）]]、[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/功能近红外光谱（fNIRS）|功能近红外光谱（fNIRS）]]、[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/电压钳|电压钳]]、[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/钙成像与光学电压记录|钙成像与光学电压记录]]、[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/膜片钳|膜片钳]]、颅内脑电图。
- **信号与生理学**：突触后电流、锥体细胞、[[TBF-BCI/ZH/知识节点/概念与原理/神经细胞与电生理/神经振荡|神经振荡]]、事件相关场、[[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]、痫样放电、[[TBF-BCI/ZH/知识节点/神经信号/磁、血流与光学信号/脑磁信号|脑磁信号]]。
- **模型与分析**：电流偶极子、MEG 前向问题、脑电磁逆问题、[[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/MNE-Python 神经信号分析平台|MNE-Python 神经信号分析平台]]、LCMV、DICS、信号空间分离、空间泄漏、[[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/相位与功能连接特征|相位与功能连接特征]]、[[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/脑电源定位|脑电源定位]]、[[TBF-BS/ZH/04_证据与推理轴/证据质量/可重复性|可重复性]]。
- **应用与网络**：癫痫术前评估、语言定位、静息态脑网络、[[TBF-BS/ZH/02_研究对象与尺度轴/神经通路与网络/中央执行网络|中央执行网络]]。

> 本节其余候选词在本库尚未建页，保留纯文本。

- [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/脑电源定位|脑电源定位]]：共享电磁正逆问题框架，但 EEG 与 MEG 的观测量和导联矩阵不同。
- [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/电极定位与影像配准|电极定位与影像配准]]：空间坐标与个体解剖对齐的基础方法。
  知识库正式链接目标尚未确认，暂以主题名称记录。

## 关键文献与资料

正文采用 `(作者 et al., 年份, 期刊简称)`；两作者用 `&`。参考文献表含完整题名、期刊卷页、DOI、证据性质和支持边界。**原始记录、计算方法、同行复核、实践指南、评论／展望是不同证据等级**，表内分别注明。

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Cohen, 1972, Science) | Cohen D. (1972). Magnetoencephalography: detection of the brain's electrical activity with a superconducting magnetometer. | Science 175(4022):664–666 | [DOI 原文](https://doi.org/10.1126/science.175.4022.664) | 经典原始记录 | 验证超导磁传感器可无创测量人脑磁场；不是现代全头源定位能力的验证。 |
| (Sutherling et al., 1987, Ann Neurol) | Sutherling WW, Crandall PH, Engel J Jr, Darcey TM, Cahan LD, Barth DS. (1987). The magnetic field of complex partial seizures agrees with intracranial localizations. | Ann Neurol 21(6):548–558 | [DOI 原文](https://doi.org/10.1002/ana.410210605) | 临床原始研究／有限病例 | 对比癫痫发作时 MEG 与颅内或其他定位证据；病例数少，不能推广全部手术决策。 |
| (Hämäläinen & Sarvas, 1989, IEEE Trans Biomed Eng) | Hämäläinen MS, Sarvas J. (1989). Realistic conductivity geometry model of the human head for interpretation of neuromagnetic data. | IEEE Trans Biomed Eng 36(2):165–171 | [DOI 原文](https://doi.org/10.1109/10.16463) | 前向建模／数值验证 | 真实头部导电几何对外部磁场计算的影响；属于模型假设下的验证。 |
| (Dale & Sereno, 1993, J Cogn Neurosci) | Dale AM, Sereno MI. (1993). Improved Localization of Cortical Activity by Combining EEG and MEG with MRI Cortical Surface Reconstruction: A Linear Approach. | J Cogn Neurosci 5(2):162–176 | [DOI 原文](https://doi.org/10.1162/jocn.1993.5.2.162) | 解剖约束的源建模方法 | MRI 皮层重建帮助电磁逆解；影像约束不令源估计变为直接观测。 |
| (Hämäläinen et al., 1993, Rev Mod Phys) | Hämäläinen M, Hari R, Ilmoniemi RJ, Knuutila J, Lounasmaa OV. (1993). Magnetoencephalography—theory, instrumentation, and applications to noninvasive studies of the working human brain. | Rev Mod Phys 65(2):413–497 | [DOI 原文](https://doi.org/10.1103/RevModPhys.65.413) | 经典物理与方法综述 | 神经磁场来源、传感器、前向／逆问题及应用；其中理想定位精度是条件性的。 |
| (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput) | Hämäläinen MS, Ilmoniemi RJ. (1994). Interpreting magnetic fields of the brain: minimum norm estimates. | Med Biol Eng Comput 32(1):35–42 | [DOI 原文](https://doi.org/10.1007/BF02512476) | 算法原始研究／模拟验证 | 分布源最小范数估计与正则化；没有神经源位置的唯一真实解。 |
| (Van Veen et al., 1997, IEEE Trans Biomed Eng) | Van Veen BD, van Drongelen W, Yuchtman M, Suzuki A. (1997). Localization of brain electrical activity via linearly constrained minimum variance spatial filtering. | IEEE Trans Biomed Eng 44(9):867–880 | [DOI 原文](https://doi.org/10.1109/10.623056) | 原始空间滤波方法 | LCMV 波束形成基本框架；强相关源可限制其性能。 |
| (Mosher et al., 1999, IEEE Trans Biomed Eng) | Mosher JC, Leahy RM, Lewis PS. (1999). EEG and MEG: forward solutions for inverse methods. | IEEE Trans Biomed Eng 46(3):245–259 | [DOI 原文](https://doi.org/10.1109/10.748978) | 前向模型算法／比较验证 | MEG/EEG 源模型正向求解；头模型与电导假设影响逆解。 |
| (Gross et al., 2001, PNAS) | Gross J, Kujala J, Hämäläinen M, Timmermann L, Schnitzler A, Salmelin R. (2001). Dynamic imaging of coherent sources: studying neural interactions in the human brain. | PNAS 98(2):694–699 | [DOI 原文](https://doi.org/10.1073/pnas.98.2.694) | 频域空间滤波／原始研究 | DICS 脑区节律耦合定位方法；相干不证明直接因果传递。 |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, Mari Z, Vorbach S, Hallett M. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115(10):2292–2307 | [DOI 原文](https://doi.org/10.1016/j.clinph.2004.04.029) | 计算理论／EEG 原始示例 | 虚部相干抑制瞬时混合产生的部分假连接；实测演示主要在 EEG，不能宣称消除所有 MEG 偏差。 |
| (Papanicolaou et al., 2004, J Neurosurg) | Papanicolaou AC, Simos PG, Castillo EM, et al. (2004). Magnetocephalography: a noninvasive alternative to the Wada procedure. | J Neurosurg 100(5):867–876 | [DOI 原文](https://doi.org/10.3171/jns.2004.100.5.0867) | 术前语言定位对照研究 | 在特定患者中比较 MEG 语言优势侧与 Wada；不代替全部语言功能损伤风险评估。 |
| (Taulu & Kajola, 2005, J Appl Phys) | Taulu S, Kajola M. (2005). Presentation of electromagnetic multichannel data: the signal space separation method. | J Appl Phys 97(12):124905 | [DOI 原文](https://doi.org/10.1063/1.1935742) | 电磁空间分离算法 | SSS 将内部与外部空间场表述为不同基底；依赖阵列几何和数学假设。 |
| (Taulu & Simola, 2006, Phys Med Biol) | Taulu S, Simola J. (2006). Spatiotemporal signal space separation method for rejecting nearby interference in MEG measurements. | Phys Med Biol 51(7):1759–1768 | [DOI 原文](https://doi.org/10.1088/0031-9155/51/7/008) | 去噪原始方法／实验展示 | 时空 SSS 的干扰抑制；需检查对真实神经信号的影响。 |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R. (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164(1):177–190 | [DOI 原文](https://doi.org/10.1016/j.jneumeth.2007.03.024) | 非参数统计方法 | 聚类置换与多重比较控制；显著簇边界不应直接解释为精确效应范围。 |
| (Schoffelen & Gross, 2009, Hum Brain Mapp) | Schoffelen JM, Gross J. (2009). Source connectivity analysis with MEG and EEG. | Hum Brain Mapp 30(6):1857–1865 | [DOI 原文](https://doi.org/10.1002/hbm.20745) | 源连通性方法综述 | 解释电磁源连接推断与空间混合问题；不是网络结构直接观测。 |
| (Ahlfors et al., 2010, Brain Topogr) | Ahlfors SP, Han J, Belliveau JW, Hämäläinen MS. (2010). Sensitivity of MEG and EEG to source orientation. | Brain Topogr 23(3):227–232 | [DOI 原文](https://doi.org/10.1007/s10548-010-0154-x) | 真实头模型定量模拟 | MEG 与 EEG 对源方向的不同敏感性；不是所有脑区相同的固定阈值。 |
| (Bagić et al., 2011, J Clin Neurophysiol) | Bagić AI, Knowlton RC, Rose DF, Ebersole JS. (2011). American Clinical Magnetoencephalography Society Clinical Practice Guideline 1: recording and analysis of spontaneous cerebral activity. | J Clin Neurophysiol 28(4):348–354 | [DOI 原文](https://doi.org/10.1097/WNP.0b013e3182272fed) | 临床学会实践指南 | 自发 MEG 记录分析建议；是规范，不等于针对所有临床患者的因果试验。 |
| (Brookes et al., 2011, PNAS) | Brookes MJ, Woolrich M, Luckhoo H, et al. (2011). Investigating the electrophysiological basis of resting state networks using magnetoencephalography. | PNAS 108(40):16783–16788 | [DOI 原文](https://doi.org/10.1073/pnas.1112685108) | 原始静息网络电磁研究 | 显示磁场振幅网络与某些宏观网络组织相似；连接不是结构或因果证据。 |
| (Burgess et al., 2011, J Clin Neurophysiol) | Burgess RC, Funke ME, Bowyer SM, Lewine JD, Kirsch HE, Bagić AI. (2011). American Clinical Magnetoencephalography Society Clinical Practice Guideline 2: presurgical functional brain mapping using magnetic evoked fields. | J Clin Neurophysiol 28(4):355–361 | [DOI 原文](https://doi.org/10.1097/WNP.0b013e3182272ffe) | 临床学会实践指南 | 术前功能区磁诱发场的操作建议；需要结合个体临床证据。 |
| (Oostenveld et al., 2011, Comput Intell Neurosci) | Oostenveld R, Fries P, Maris E, Schoffelen JM. (2011). FieldTrip: open source software for advanced analysis of MEG, EEG, and invasive electrophysiological data. | Comput Intell Neurosci 2011:156869 | [DOI 原文](https://doi.org/10.1155/2011/156869) | 开放分析软件／流程论文 | 时频、源估计、统计工具；使用工具不保证特定推断可信。 |
| (Tadel et al., 2011, Comput Intell Neurosci) | Tadel F, Baillet S, Mosher JC, Pantazis D, Leahy RM. (2011). Brainstorm: a user-friendly application for MEG/EEG analysis. | Comput Intell Neurosci 2011:879716 | [DOI 原文](https://doi.org/10.1155/2011/879716) | 开放分析软件／流程论文 | MEG/EEG 与 MRI 联合可视化源建模；算法参数应保存供复核。 |
| (Hipp et al., 2012, Nat Neurosci) | Hipp JF, Hawellek DJ, Corbetta M, Siegel M, Engel AK. (2012). Large-scale cortical correlation structure of spontaneous oscillatory activity. | Nat Neurosci 15:884–890 | [DOI 原文](https://doi.org/10.1038/nn.3101) | 源空间原始实验与正交化方法 | 展示静息态频带特异性空间统计相关；正交化会排除部分零时滞相互作用。 |
| (Gross et al., 2013, Neuroimage) | Gross J, Baillet S, Barnes GR, et al. (2013). Good practice for conducting and reporting MEG research. | Neuroimage 65:349–363 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2012.10.001) | 研究报告规范／专家共识 | 实验设计、分析质量和报告建议；并不代替实验结果独立验证。 |
| (Gramfort et al., 2014, Neuroimage) | Gramfort A, Luessi M, Larson E, et al. (2014). MNE software for processing MEG and EEG data. | Neuroimage 86:446–460 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2013.10.027) | 分析软件与工作流原始论文 | 开源建模、可视化、信号处理；软件版本和数据选择仍影响结论。 |
| (Colclough et al., 2015, Neuroimage) | Colclough GL, Brookes MJ, Smith SM, Woolrich MW. (2015). A symmetric multivariate leakage correction for MEG connectomes. | Neuroimage 117:439–448 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2015.03.071) | 数值模拟＋真实数据方法测试 | 多变量对称正交化减轻某些源泄漏；真实零相位交互可能受损。 |
| (Colclough et al., 2016, Neuroimage) | Colclough GL, Woolrich MW, Tewarie PK, Brookes MJ, Quinn AJ, Smith SM. (2016). How reliable are MEG resting-state connectivity metrics? | Neuroimage 138:284–293 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2016.05.070) | 公开数据测试—重测基准 | 多种连通性指标的可靠性和源泄漏限制；依赖指标、数据和模型。 |
| (Baillet, 2017, Nat Neurosci) | Baillet S. (2017). Magnetoencephalography for brain electrophysiology and imaging. | Nat Neurosci 20:327–339 | [DOI 原文](https://doi.org/10.1038/nn.4504) | 现代方法综述 | 总结源时序、空间定位、振荡网络和技术挑战；不能替代具体实验。 |
| (Larson & Taulu, 2017, Brain Topogr) | Larson E, Taulu S. (2017). The Importance of Properly Compensating for Head Movements During MEG Acquisition Across Different Age Groups. | Brain Topogr 30(2):172–181 | [DOI 原文](https://doi.org/10.1007/s10548-016-0523-1) | 头动影响方法学研究 | 不同年龄受试者头动及补偿重要性；并非单一补偿方案能修复一切位移。 |
| (Boto et al., 2018, Nature) | Boto E, Holmes N, Leggett J, et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. | Nature 555:657–661 | [DOI 原文](https://doi.org/10.1038/nature26147) | OPM 可穿戴原始人体实验 | 磁场调零下的自然头动及脑磁记录可行性；非任意环境免屏蔽验证。 |
| (Niso et al., 2018, Sci Data) | Niso G, Gorgolewski KJ, Bock E, et al. (2018). MEG-BIDS, the brain imaging data structure extended to magnetoencephalography. | Sci Data 5:180110 | [DOI 原文](https://doi.org/10.1038/sdata.2018.110) | 数据结构规范／研究基础设施 | MEG 数据及元数据组织与共享标准；统一格式不能代替数据质控。 |
| (Tierney et al., 2019, Neuroimage) | Tierney TM, Holmes N, Mellor S, et al. (2019). Optically pumped magnetometers: from quantum origins to multi-channel magnetoencephalography. | Neuroimage 199:598–608 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2019.05.063) | 传感器物理与系统综述 | OPM 带宽、交叉耦合、灵敏度与系统取舍；硬件综述不是大规模临床重复。 |
| (Bagić et al., 2020, J Clin Neurophysiol) | Bagić AI, Funke ME, Kirsch HE, Tenney JR, Zillgitt AJ, Burgess RC. (2020). The 10 Common Evidence-Supported Indications for MEG in Epilepsy Surgery: An Illustrated Compendium. | J Clin Neurophysiol 37(6):483–497 | [DOI 原文](https://doi.org/10.1097/WNP.0000000000000726) | 邀请综述／案例及实践说明 | 十种适合考虑术前 MEG 的临床情境；不是单一诊断准确率或结局随机试验。 |
| (Burgess, 2020, J Clin Neurophysiol) | Burgess RC. (2020). Recognizing and Correcting MEG Artifacts. | J Clin Neurophysiol 37(6):508–517 | [DOI 原文](https://doi.org/10.1097/WNP.0000000000000699) | 临床方法综述 | 外界、人为、心磁、眼动与设备干扰处理；不存在保证无损的万能滤除方法。 |
| (Feys et al., 2022, Radiology) | Feys O, Corvilain P, Aeby A, et al. (2022). On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children. | Radiology 304(2):429–434 | [DOI 原文](https://doi.org/10.1148/radiol.212453) | 儿科单中心前瞻性设备比较 | 5 名儿童的痫样放电与源定位比较；规模小、覆盖及运动条件不一致。 |
| (Ren et al., 2025, Neuroimage) | Ren J, Ding M, Peng Y, et al. (2025). A comparative study on the detection and localization of interictal epileptiform discharges in magnetoencephalography using optically pumped magnetometers versus superconducting quantum interference devices. | Neuroimage 312:121232 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2025.121232) | 患者组直接设备对照 | 46 名患者的 OPM/SQUID 检出和定位总体相近；跨仪器一致性不等于独立临床金标准。 |
| (Edgar et al., 2026, Psychophysiology) | Edgar JC, Wilson TW, Taulu S, et al. (2026). Revolutionizing Pediatric Neurophysiology With Magnetoencephalography. | Psychophysiology 63(4):e70262 | [DOI 原文](https://doi.org/10.1111/psyp.70262) | 跨团队儿科专家前瞻综述 | 儿童 SQUID/OPM 研究的潜力和技术议程；未生成新患者数据。 |
| (Yang et al., 2026, Neuroimage) | Yang R, Ru X, Song J, Zhao Y, Fan B, Na S, Gao JH. (2026). Magnetically compatible and fiberless fNIRS enables simultaneous multimodal imaging with optically pumped magnetometer MEG. | Neuroimage 338:122133 | [DOI 原文](https://doi.org/10.1016/j.neuroimage.2026.122133) | 磁兼容工程与人体原始实测 | OPM-MEG 与无光纤 fNIRS 同步感觉任务可行；不是因果脑血流耦合机制的完整验证。 |
| (Hari et al., 2018, Clin Neurophysiol) | Hari R et al. IFCN-endorsed practical guidelines for clinical magnetoencephalography (MEG) | 129(8):1720–1747 | <https://doi.org/10.1016/j.clinph.2018.03.042> | 专业指南 | 摘要及可检索正文片段；观测量、SQUID、梯度计与头位控制；未逐节核验 |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D. EEG Source Imaging: A Practical Review of the Analysis Steps | 10:325 | <https://doi.org/10.3389/fneur.2019.00325> | 方法综述 | 核验正文；电磁逆问题及估计边界 |
| (Mellinger et al., 2007, Neuroimage) | Mellinger J et al. An MEG-based brain-computer interface (BCI) | 36(3):581–593 | <https://doi.org/10.1016/j.neuroimage.2007.03.019> | 原始研究 | [作者手稿](https://pmc.ncbi.nlm.nih.gov/articles/PMC2017111/)可检索正文片段；控制相关节律与源解释；完整实验待核验 |
| (Boto et al., 2018, Nature) | Boto E et al. Moving magnetoencephalography towards real-world applications with a wearable system | 555:657–661 | <https://doi.org/10.1038/nature26147> | 原始研究 | 出版商摘要及补充材料目录；可佩戴 OPM 及背景场控制 |

### 证据层级与待解决的问题

- **高度稳固的基本测量原理：** SQUID 或 OPM 可以测量头部周围来自神经群体电流的磁场；MEG 的电磁基础和时间动力学优势具有持续的物理、仪器与原始实验支撑 (Cohen, 1972, Science; Hämäläinen et al., 1993, Rev Mod Phys; Boto et al., 2018, Nature)。

- **有强方法理论支持但依赖模型的估计：** 头模型、偶极子、MNE 和波束形成可以获得可解释的候选源，但解不唯一，且方向、深度及源相关性影响误差 (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Ahlfors et al., 2010, Brain Topogr)。

- **不能把相关性当成因果的网络证据：** 源泄漏可造成假连通，且连通性指标的重复性不一致；必须公开泄漏校正和反例 (Colclough et al., 2015, Neuroimage; Colclough et al., 2016, Neuroimage)。

- **临床意义成立但外推受限：** 一些癫痫患者的 MEG 源定位可辅助多学科术前评估；规范意见与患者对照研究不等于所有患者都能得到直接手术获益 (Bagić et al., 2020, J Clin Neurophysiol; Ren et al., 2025, Neuroimage)。

- **OPM 新路线已走向患者对照研究，但标准化程度仍有差异：** 2018 年可穿戴人体技术演示、2022 年小样本儿科研究、2025 年更大患者队列与 2026 年新型多模态集成分别支撑“运动下可行、儿科贴合、临床设备一致性、跨模态共录”这些**不同**命题，不能重复计为同一种独立临床验证 (Boto et al., 2018, Nature; Feys et al., 2022, Radiology; Ren et al., 2025, Neuroimage; Yang et al., 2026, Neuroimage)。

- [ ] 对临床段落由专业人员确认：痫样放电磁源、估计致痫区与临床决策的推断层级；本稿不提供个体医疗建议。

- [ ] 核对 2025 年设备对照的厂商利益披露和 2026 年研究的正式卷期；上述 DOI 可直接用于永久核验。

## 库内定位与来源

- 本页正文整页复制自脑科学森林（TBF）页：`forAccess/03_方法与模型轴/神经活动测量/脑磁图.md`（2026-12-07，二阶段 1:1 对应替换，蓝图条目 `M-006`）。
- 判定与处置记录见：帮助文档/二阶段⟲重叠核对台账.md。

---

> ## 增量补充（原「脑磁图记录（MEG）\_已交付」文件，agent: GPT-6.2）
>
> 本段为另一版本的独立撰写，与上文共同部分互为印证；差异之处并列保留，供交叉核对。

> **一句话介绍：** [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/脑磁图|脑磁图]]（magnetoencephalography，MEG）记录头外由脑内神经电流相关活动产生的微弱磁场，为毫秒级脑活动研究及脑源估计提供非侵入式测量 (Hari et al., 2018, Clin Neurophysiol)。

## 快速理解

MEG 的传感器不以测量头皮电位差为主要工作方式，而是测量磁场或磁场的空间变化。它可以记录诱发响应、自发节律和任务相关活动。与 EEG 相似，MEG 的传感器数据不能直接告诉研究者每个脑区的真实电流，需要借助解剖信息和电磁模型进行源定位 (Hari et al., 2018, Clin Neurophysiol; Michel & Brunet, 2019, Front Neurol)。

## 方法目标与适用条件

输入为磁传感器阵列采集数据、设备几何和校准信息、头部位置以及事件时间标记；如需解剖源估计，还需要个体结构 MRI 或明确说明的替代头模型。输出为磁场或梯度时间序列、诱发响应、频域特征及按需得到的源估计。

本节点以传统超导量子干涉器件（superconducting quantum interference device，SQUID）MEG 为基础，同时说明光泵磁强计（optically pumped magnetometer，OPM）路线。设备实现不同，但都以磁场相关量为观测对象 (Hari et al., 2018, Clin Neurophysiol; Boto et al., 2018, Nature)。

## 基本原理

### 磁场与神经电流

MEG 信号与脑内电流分布及头部电磁几何相关。对固定头位、给定源空间及线性正向模型，可用统一的矩阵表示：

$$
\mathbf b(t)=G_{\mathrm{MEG}}\mathbf q(t)+\boldsymbol\eta(t)
$$

其中 $\mathbf b(t)$ 为传感器观测向量，$\mathbf q(t)$ 为选定源模型下的电流偶极矩系数（采用偶极矩时单位 A·m），$G_{\mathrm{MEG}}$ 为磁场导联矩阵，$\boldsymbol\eta$ 为噪声及未建模成分。

磁强计通道的物理量通常为 T，可用 fT 表示；按单位长度定义的磁场梯度为 T/m，可用 fT/cm 等表示。梯度计的具体数据口径取决于设备校准与传感器结构，不能直接混合不同单位的幅值。

源分布是模型估计而非传感器直接读数。不同源分布可能产生相同或难以区分的外部场，源定位须引入约束 (Michel & Brunet, 2019, Front Neurol)。

### 传感器与设备形式

传统 SQUID MEG 采用低温工作的磁测量器件，可配备磁强计、轴向或平面梯度计。系统需要控制环境磁干扰并记录头部与传感器阵列的相对位置 (Hari et al., 2018, Clin Neurophysiol)。

OPM 路线可将磁传感器靠近头表并构成可佩戴阵列。Boto 等展示了带背景磁场控制的可穿戴实验系统；这并不意味着所有 OPM 设备均可在普通环境中无约束记录 (Boto et al., 2018, Nature)。

## 实现流程与关键参数

依据 IFCN 指南及 OPM 研究整理以下记录流程：

1. 根据任务、目标区域及设备类型配置传感器和事件同步。
2. 检查环境磁干扰、传感器状态及头部位置。
3. 采集原始 MEG 数据，按需要同步眼电、心电、行为或刺激信息。
4. 识别坏通道、外部磁场干扰及生理伪迹，并记录采用的降噪方法。
5. 提取诱发响应、频带活动或任务特征；需要解剖定位时进行头位与 MRI 配准及正逆向计算。
6. 保存采集配置、处理参数、数据质量与结果的对应关系。

| 参数 | 单位或记录要求 |
| --- | --- |
| 传感器 | SQUID／OPM；类型、数量、位置、方向 |
| 记录量 | 磁场（T、fT）或按校准定义的梯度量 |
| 采样与带宽 | Hz；采样率、抗混叠与分析频带 |
| 环境控制 | 屏蔽、背景磁场控制及降噪方案 |
| 头部位置 | 头坐标、传感器坐标和配准变换 |
| 任务与同步 | 事件时标、同步误差及试次条件 |
| 源分析（按需） | 头模型、导联矩阵、逆方法与正则化 |

不规定统一的传感器噪声、头位移动或采样率阈值；具体数值需与设备及任务验证条件对应。

## 性能评价与质量控制

质量检查应覆盖环境磁干扰、传感器异常、头动、心电和眼动等与目标无关的成分。对头位变化敏感的系统，需要检查记录期间头部与阵列相对位置，并保存相应校正信息。

建议分别报告可用传感器、有效试次数、基线噪声、目标信号的信噪比及重复性。源估计还应检查模型拟合和独立验证条件；磁场拟合良好不能单独证明脑源位置唯一正确。

MEG 磁强计与梯度计的量纲及噪声特性不同，评价时不能不经转换地比较原始幅值。相关记录与头位控制参见 Hari 等指南；本轮未核验各设备统一质量阈值。

## 与脑机接口的关系

MEG 可利用可调制的感觉运动节律等磁场特征进行控制。Mellinger 等研究将 MEG 作为 BCI 输入，并分析被调制的感觉运动相关信号的空间来源 (Mellinger et al., 2007, Neuroimage)。

MEG 可作为研究非侵入神经解码与空间表征的实验平台。传统系统对设备、环境及头位条件的要求，以及 OPM 系统的背景磁场控制需求，都需要在部署时考虑；可穿戴成像实验本身不等同于已经验证的日常 BCI 系统。

## 代表性研究与复现信息

### MEG 脑机接口

Mellinger 等于 2007 年发表 MEG BCI 原始研究。可检索的论文正文片段报告，研究对任务调制的感觉运动节律进行源分析，部分参与者的估计位置位于中央前回；另有参与者不能在现有定位精度下区分中央前回与中央后回 (Mellinger et al., 2007, Neuroimage)。

该记录说明控制相关磁信号与源解释可以结合，但不代表所有参与者具有相同脑源。本轮未逐项核验样本总数、在线命中率、训练时长及完整反馈协议，暂不填报相关数值。

### 可佩戴 OPM MEG

Boto 等在 2018 年报道可佩戴磁测量系统，以背景磁场控制支持被试在一定活动条件下进行脑功能记录 (Boto et al., 2018, Nature)。本轮核验出版商摘要及补充材料目录；具体运动范围、磁场补偿性能与装置复现参数待核验。

该研究为可移动 MEG 的技术路线提供原始证据，不是专门的闭环 BCI 临床试验。

## 适用限制与失败条件

磁干扰、头动及错误配准可能破坏记录或源解释；传感器类型和位置影响观测敏感性。没有检测到明显磁场响应不代表相应脑区没有神经活动。

MEG 源估计仍受逆问题非唯一性、噪声和头模型误差限制 (Hari et al., 2018, Clin Neurophysiol; Michel & Brunet, 2019, Front Neurol)。本轮未系统核验 OPM 新型系统的现行规格、定量空间分辨率及长期 BCI 应用证据，不给出跨系统性能排名。

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/脑电源定位|脑电源定位]]：共享电磁正逆问题框架，但 EEG 与 MEG 的观测量和导联矩阵不同。
- [[TBF-BCI/ZH/知识节点/方法与技术/脑信号采集与定位/电极定位与影像配准|电极定位与影像配准]]：空间坐标与个体解剖对齐的基础方法。

知识库正式链接目标尚未确认，暂以主题名称记录。
