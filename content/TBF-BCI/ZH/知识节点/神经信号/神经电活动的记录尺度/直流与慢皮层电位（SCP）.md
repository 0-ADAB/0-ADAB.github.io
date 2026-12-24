---
publish: true
type: signal
title: 直流与慢皮层电位（SCP）
description: 区分 DC 耦合和慢皮层电位，说明皮层电流、非神经源直流偏移、低频测量失真及 SCP 通信和运动检测证据。
aliases:
- SCP
- Slow cortical potential
- Slow cortical potentials
- DC-EEG
- 直流脑电
- 慢皮层电位
review_status: needs_review
agent: GPT-6.2
---

# 直流与慢皮层电位（SCP）

> **一句话定义：** 直流脑电（direct-current EEG，DC-EEG）是保留直流及极低频电位变化的脑电记录形式；慢皮层电位（slow cortical potential，SCP）是脑电或皮层表面电位中持续数百毫秒至数秒或更久的慢性正向、负向变化，可反映持续的皮层群体电流及兴奋性相关过程，但其观测值亦可能包含非神经源直流偏移。(Birbaumer et al., 1990, Physiol Rev; Tallgren et al., 2005, Clin Neurophysiol; Voipio et al., 2003, J Neurophysiol)

## 快速理解

普通脑电分析往往关注振荡及较快的事件响应；SCP 关注的是电压基线附近缓慢上升或下降的过程。例如运动准备和预期任务可伴随负向慢电位。通过实时反馈，一些使用者能够学习调节指定头皮通道的慢电位，将这种调节映射为二元选择。(Birbaumer et al., 1990, Physiol Rev; Shibasaki & Hallett, 2006, Clin Neurophysiol; Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

SCP 与 DC 不是完全同义。DC 描述测量系统能否保留零频及极慢变化，也可指持续电压偏移；SCP 描述具有一定生理或任务意义的缓慢电位成分。DC 耦合能够保留真实的极慢变化，也会保留电极极化、皮肤电位及其他缓慢的非神经源变化。因此，记录到直流偏移并不能自动确认其为皮层神经活动。(Tallgren et al., 2005, Clin Neurophysiol; Voipio et al., 2003, J Neurophysiol)

本节点以慢性电压变化的生理含义和观测条件为中心，兼顾 SCP 自我调节与运动相关慢电位的 BCI 用途；具体神经反馈训练协议、临床治疗及放大器设计不在此完整展开。

## 信号来源与形成机制

### 持续跨膜电流与表面慢电位

皮层神经元的持续突触活动及其他膜电流可以在胞外组织形成持续电流源与汇。当锥体细胞群的树突具有适当的空间排列和活动组织时，其净电场可在皮层表面或头皮形成缓慢的电位变化。

经典 SCP 生理模型认为，浅层持续突触输入造成的树突去极化，可在某些源构型下形成皮层表面负向电位，并与局部网络较容易被激活的状态相关。其他深部输入、膜电流和电流回流配置也可产生不同极性的表面电位。因此，皮层兴奋性与 SCP 极性的关系具有模型和记录条件，不可简化为所有负波都表示兴奋、所有正波都表示抑制。(Birbaumer et al., 1990, Physiol Rev; He & Raichle, 2009, Trends Cogn Sci; Buzsáki et al., 2012, Nat Rev Neurosci)

兴奋性（excitability）指神经元或网络在给定条件下对输入产生响应的倾向，并非同一时刻的动作电位频率。慢电位可以与这种倾向相关，但不是对神经元放电阈值（mV）、突触输入量或群体放电率的直接标定。

### 极性由源与参考共同决定

头皮通道的直接物理量是

$$
v_k(t)=\phi(\mathbf r_k,t)-\phi(\mathbf r_{\mathrm{ref}},t).
$$

$\phi$ 是相应位置的细胞外电势（V），$\mathbf r_k$ 与 $\mathbf r_{\mathrm{ref}}$ 分别为记录及参考位置。负向 SCP 指按所定义的相减顺序，相对于参考时段电压减小，而非必然表明神经元胞内膜电位更负。交换参考端、源方向变化、头部体积传导及多个电流源叠加均可能改变极性。(Buzsáki et al., 2012, Nat Rev Neurosci; He & Raichle, 2009, Trends Cogn Sci)

应分别标注图形的显示方向（负向朝上或朝下）、电压定义和控制映射。图中曲线朝上不一定为正向电位，控制光标向上也不一定对应正向 SCP。

### 非神经源 DC 电位及病理性慢偏移

头皮直流读数包含的不只是突触相关皮层活动。血液与脑组织／脑脊液之间的电化学电位差及其随酸碱和气体状态的变化，可能形成非神经元来源的直流分量。Voipio 等的人体实验在过度通气条件下记录到 Cz 相对颞部参考的负向变化，最大可达约 −2 mV；当使用能够避免显著低碳酸血症的呼吸条件时，该负向变化接近消失。作者据此提出血脑屏障相关非神经源机制。该实验支持呼吸和 CO₂ 是 DC-EEG 的重要混杂，不代表所有慢电位均由血脑屏障产生。(Voipio et al., 2003, J Neurophysiol)

在神经重症监测中，扩布性去极化（spreading depolarization，SD）可表现为皮层表面大幅缓慢负向 DC 偏移，并在邻近记录位置依次出现；其生理背景涉及大规模膜去极化及离子稳态破坏，与健康人自愿调节的任务性 SCP 不同。COSBID 研究组将保留极低频信号及识别传播模式用于相关临床判读。不能将这类病理 DC 偏移解释为普通认知准备或学习性皮层激活。(Dreier et al., 2017, J Cereb Blood Flow Metab)

### 与相邻信号的区别

| 对象 | 含义及边界 |
| --- | --- |
| DC-EEG | 保留直流和极低频分量的记录方式；包含神经源与非神经源成分。 |
| SCP | 相对于基线的慢电位变化，强调皮层生理或任务性含义；需有适当源证据。 |
| 超慢活动（infraslow activity） | 强调低频动态的频率尺度；可含自发振荡或非周期性慢变化，并不等同于特定事件相关 SCP。 |
| 运动相关皮层电位（movement-related cortical potential，MRCP） | 运动准备、执行及后续相关的慢性电位过程，按任务和事件对齐描述。 |
| 准备电位（Bereitschaftspotential，BP） | 自主运动前的特征性慢电位；通常由多次运动开始对齐后平均获得。 |
| 关联性负变（contingent negative variation，CNV） | 警告刺激与后续指令/事件之间的负向慢电位，涉及预期及准备等过程。 |
| ERD/ERS | 频带功率相对参考的变化，而非有符号电压偏移。 |

(Birbaumer et al., 1990, Physiol Rev; Shibasaki & Hallett, 2006, Clin Neurophysiol; He & Raichle, 2009, Trends Cogn Sci)

## 信号特征与表征

### 幅值及计算口径

SCP 常以 μV 表示相对于指定基线的平均电位变化，而非功率。对于参考时段 $B$ 与目标时段 $W$，一种直接的计算定义为：

$$
\bar v_B=\frac{1}{|B|}\int_B v(t)dt,\quad
\bar v_W=\frac{1}{|W|}\int_W v(t)dt,\quad
\Delta V_{\mathrm{SCP}}=\bar v_W-\bar v_B.
$$

$|B|$、$|W|$ 为时长（s），电压量单位一致，如 μV；离散均匀采样时可用各窗样本的算术平均代替积分。负值表示相对于参考时段电压下降。本式是用于明确基线及符号的计算约定，而非唯一标准；研究也可采用峰值、斜率（μV/s）、面积（μV·s）或连续时序。试次间基线、前一试次残留与反馈持续时间会影响数值。(Birbaumer et al., 1990, Physiol Rev; Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

皮层任务慢电位通常与头皮 EEG 一样采用微伏尺度；在特殊生理操作、病理过程或界面漂移时也可出现远大于任务响应的偏移。Voipio 等报告的毫伏级 DC 变化不能作为认知 SCP 的典型幅值。跨研究不存在不依赖任务和记录条件的固定 SCP 控制阈值。(Voipio et al., 2003, J Neurophysiol)

### 时间尺度与低频边界

SCP 传统上描述约数百毫秒至数秒乃至更慢的电位偏移。持续时间与频率不是严格一一对应的关系：有限时长非周期性电压偏移可以同时包含多个频率成分。不能因分析频带设置为 0–1 Hz 或 0.05–2 Hz 就认定其中所有活动均为 SCP。

对于 BP，Shibasaki 与 Hallett 综述区分早期缓慢负向变化与更接近运动开始时的较陡负向变化；前者和后者的空间分布及可能来源不同。BP 的试次平均起始时间不等于每次运动均存在一个可精确检测的意识决策时刻，亦不构成对自主意志因果机制的单独证明。(Shibasaki & Hallett, 2006, Clin Neurophysiol)

### 直流耦合与交流耦合的数学差异

理想 DC 耦合在零频仍具有有限非零增益；传统 AC 耦合通常抑制直流。用一阶高通的简化模型表示后者：

$$
H(s)=\frac{s\tau}{1+s\tau},\qquad
f_c=\frac{1}{2\pi\tau}.
$$

$s$ 为拉普拉斯复频率（s⁻¹），$\tau$ 是时间常数（s），$f_c$ 是 −3 dB 截止频率（Hz）。对稳态起始、理想阶跃输入 $A\,u(t)$，输出为

$$
y(t)=A e^{-t/\tau}u(t).
$$

$A$ 为电压阶跃幅度（V 或 μV），$u(t)$ 为单位阶跃。持续偏移在高通输出中逐渐衰减，结束时还可出现反向瞬态。以上为线性一阶模型的数学推导，用于理解实际记录系统需要测量的低频失真；不是所有设备均采用一阶滤波。

例如，若 $\tau=10$ s，$f_c\approx0.0159$ Hz，则持续 5 s 的阶跃在结束前剩余初始输出的 $e^{-0.5}\approx60.7\%$。这是理论计算示例，不是 SCP 实验幅值。较长时间常数有助于保留慢响应，但仍不能恢复真正的静态 DC，且可能使漂移更难处理。硬件已经抑制或饱和丢失的信息，通常不能凭后处理可靠恢复。(Tallgren et al., 2005, Clin Neurophysiol)

### 空间及试次表征

SCP 可在头皮 EEG 或皮层表面记录。经典自我调节训练常关注头顶中央区域（Cz）及其参考电位；这不意味着生理来源仅限于该电极下方。BP、CNV 等可具有不同空间分布，依赖任务阶段、源方向及记录参考。头皮拓扑、源模型估计和反馈控制通道不是同一层次。(Birbaumer et al., 1990, Physiol Rev; Shibasaki & Hallett, 2006, Clin Neurophysiol; Kübler & Birbaumer, 2008, Clin Neurophysiol)

多次试次对齐平均能够提高可重复慢电位的可见性，但不会直接提高单次在线读数本身的信噪比。BCI 必须使用实际可获得的单次或连续特征进行验证。

## 观测条件与干扰因素

### 电极界面、记录链和动态范围

直流记录时，电极–电解质–皮肤界面产生的半电池电位、极化、缓慢漂移及接触噪声可能远大于目标 SCP。记录链需要具有足够输入动态范围、高输入阻抗和适当低频响应，避免持续偏移导致饱和。仅有较高采样率并不能保证低频或 DC 信号保真。

Tallgren 等对六类可复用电极、六种一次性 Ag/AgCl 电极和九种凝胶／膏进行比较，表明电极及凝胶选择对 DC 或长时间常数记录至关重要；不同材料在极化、漂移及低频噪声方面存在差异。这项实验用于约束电极界面选择，不提供跨设备的统一 SCP 质量门限。(Tallgren et al., 2005, Clin Neurophysiol)

应报告电极材料及接触方式、参考、输入范围、模拟耦合、时间常数或实际低频响应、数字高通、基线重置、采样及漂移处理。对在线反馈，还应说明滤波是否因果及实际延迟。

### 非目标电位来源

| 因素 | 影响及控制边界 |
| --- | --- |
| 皮肤电位与出汗 | 汗腺和皮肤界面产生缓慢电位变化；可能与任务负荷、情绪和反馈同步。 |
| 电极极化与凝胶变化 | 产生低频漂移、阶跃及基线不稳；需有界面质量监测。 |
| 眼动及眨眼 | 眼球偶极改变可形成很强的慢电位；固定注视并不证明没有眼电混杂。 |
| 呼吸、CO₂ 和血脑屏障相关电位 | 产生真实非神经元 DC 变化；呼吸模式可能随任务改变。 |
| 头部、导线与肌肉活动 | 可产生接触和电气伪迹，运动任务尤其需要独立监测。 |
| 前一试次活动及慢漂移 | 污染参考窗，造成虚假的方向性调节或跨试次依赖。 |
| 去趋势、高通及基线重置 | 可能删除真实持续慢电位，或者引入反向波形；需明示处理配置。 |
| 警觉、疾病与药物 | 影响真实神经活动及训练可用性；不是单纯仪器噪声。 |

(Tallgren et al., 2005, Clin Neurophysiol; Voipio et al., 2003, J Neurophysiol; Birbaumer et al., 1990, Physiol Rev; Kübler & Birbaumer, 2008, Clin Neurophysiol)

### 质量验证与因果实时性

SCP 研究可采用眼电、肌电、呼吸及必要的皮肤生理辅助记录，检查任务标签是否与非目标电位共同变化。辅助回归后残余仍需结合空间拓扑、对照任务及可重复性解释，不可仅凭去噪程序判断脑源真实性。

运动相关检测的离线模型若使用零相位滤波、运动后数据或以已知运动开始为中心的完整窗口，则可能在分析中引入在线不可获得的信息。声称运动前实时预警时，应检查因果时间窗、检测时间相对于独立运动起点的定义和无运动期误报；这些是验证要求，不是对某项研究实施细节的默认描述。

## 与脑机接口的关系

### 自愿调节与二元通信

SCP BCI 的经典应用是思维翻译装置（thought translation device，TTD）。通过操作性学习（operant conditioning）和实时反馈，用户学习按照目标产生相对正向或负向的 SCP 变化。达到规定控制标准后，可用两种状态选择或拒绝项目，在语言程序中完成逐级字符、词语或图标选择。(Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

控制规则可抽象为从某个窗内平均电压 $d=\Delta V_{\mathrm{SCP}}$ 得到离散动作：若 $d<-\theta_-$ 则输出一个命令，若 $d>\theta_+$ 则输出另一个命令，其余保持无输出。$\theta_-,\theta_+>0$ 与 $d$ 使用相同电压单位。此为说明阈值和拒绝状态的通用示意，不是某个 TTD 版本的实际决策规则；极性与命令可按系统约定对调。

Kübler 等 1998 年报告两名接近完全运动瘫痪的患者学习双向 SCP 调节。其中一名在继续训练四个月后，按指令产生正向偏移的准确率约 95%。这一数值专指该患者、训练阶段和目标极性的控制，不是总体字符选择准确率或所有使用者的平均性能。(Kübler et al., 1998, Neurosci Lett)

Birbaumer 等 1999 年报告通过 SCP 驱动的电子拼写装置，并在 2000 年的 TTD 研究中描述从调节学习到语言支持程序的转换。这类证据表明 SCP 能成为经过训练的通信控制变量，并非自动将内在语言转换为文字。(Birbaumer et al., 1999, Nature; Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

### 运动准备与异步触发

不同于上述主动调节 SCP 的范式，运动相关皮层电位（MRCP）可用于估计自然或尝试运动的开始。Niazi 等在健康受试者和卒中患者的自定步调任务中，以多通道头皮 EEG 提取的 MRCP 初始负向阶段检测运动执行或想象，支持其作为异步 BCI 输入的可行性。(Niazi et al., 2011, J Neural Eng)

评价这种检测时，至少应区分：

- 真阳性率：有目标运动事件时成功检测的比例，并明确匹配时间窗。
- 误触发：无目标事件时的错误检测，可采用每分钟误报次数等指标。
- 检测延迟：相对肌电、动作传感器或实验定义的运动开始时刻，区分提前与滞后。
- 实际控制结果：检测信号用于刺激或外部设备后产生的功能表现。

这些指标属于不同问题；运动前的平均负向波形并不保证每个单试次都可提前检测。闭环触发康复装置也不等于已经验证长期临床改善。

### 转化中的负面证据

Kübler 与 Birbaumer 2008 年汇总瘫痪患者的 BCI 使用表现，主要包含自我调节类信号，并报告完全闭锁状态（completely locked-in state，CLIS）患者中未能建立通信的情况。该结果提示严重疾病阶段、训练适应和可用认知控制等因素可能限制成功率；不能将早期论文题名中的“完全瘫痪”自动等同于临床严格定义的 CLIS。研究提出的机制解释不应视为已经证明 CLIS 患者丧失意图或意识，也不能由一次或多次 BCI 失败推断患者缺乏认知活动。(Kübler & Birbaumer, 2008, Clin Neurophysiol)

## 关键研究与证据

| 研究 | 对象、条件与测量 | 结果及边界 |
| --- | --- | --- |
| (Birbaumer et al., 1990, Physiol Rev) | 皮层慢电位及行为的生理研究综述 | 建立经典慢电位生理、调节和行为框架；不代表所有 DC 源均为神经元。 |
| (Kübler et al., 1998, Neurosci Lett) | 两名接近完全运动瘫痪患者，顶区 SCP 双向反馈训练 | 一名继续训练四个月后正向调节约 95%；非拼写正确率。 |
| (Birbaumer et al., 1999, Nature) | SCP 驱动的电子拼写 | 支持瘫痪患者通信概念验证；不证明所有 CLIS 患者均可使用。 |
| (Voipio et al., 2003, J Neurophysiol) | 人体呼吸及 CO₂ 条件改变，头皮 DC-EEG | Cz 相对颞部参考负向偏移可达约 −2 mV；支持非神经元发生源，非普通任务幅值。 |
| (Tallgren et al., 2005, Clin Neurophysiol) | 多种电极和凝胶的慢 EEG 性能测试 | 记录材料及极化漂移影响 DC 保真；不是 BCI 临床研究。 |
| (Kübler & Birbaumer, 2008, Clin Neurophysiol) | 多类瘫痪患者的 BCI 使用资料 | 包含 CLIS 通信失败证据；不能证明失败源于意识或意图缺失。 |
| (Niazi et al., 2011, J Neural Eng) | 健康人及卒中患者，自定步调运动执行／想象，单试次 MRCP | 支持运动检测方向；不能等同于实际康复疗效。 |
| (Dreier et al., 2017, J Cereb Blood Flow Metab) | 神经重症扩布性去极化研究及 COSBID 记录建议 | 区分病理 DC 偏移与常规任务慢电位；不是 SCP 自我调节研究。 |

## 适用限制与解释边界

- **DC 与 SCP：** DC 耦合是记录特性，SCP 是缓慢电位的生理或任务相关表征。并非所有直流变化均由皮层神经元形成。
- **电压极性：** 负向慢电位不直接表示单细胞膜超极化或去极化，也不能一律对应兴奋性增加；正向同理。
- **慢波与频带：** 滤波保留的低频成分不等于已分离的 SCP；时间常数、参考及基线共同决定测得的形态。
- **生理混杂：** 皮肤电位、呼吸及 CO₂ 可与任务共同变化；即使解码正确，也需验证目标脑源。
- **时间与意图：** 运动前的平均 BP 不能确定个体单试次的意识决策时间或直接证明某种因果机制。
- **转化边界：** 能够调节电位、实现符号选择、维持家庭通信和改善临床功能需分别验证；CLIS 患者的通信失败不能解释为意识缺失。

(Birbaumer et al., 1990, Physiol Rev; Voipio et al., 2003, J Neurophysiol; Shibasaki & Hallett, 2006, Clin Neurophysiol; Kübler & Birbaumer, 2008, Clin Neurophysiol)

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki、Anastassiou、Koch（2012）. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | 综述 | 出版商摘要、正文索引摘录（电流来源、记录形式及局部性）；未逐页审阅全文。 |
| Birbaumer et al., 1990, Physiol Rev | Birbaumer、Elbert、Canavan、Rockstroh（1990）. Slow potentials of the cerebral cortex and behavior. | Physiol Rev 70:1–41 | https://pubmed.ncbi.nlm.nih.gov/2404287/ | 经典综述 | PubMed 书目信息；经典机制的内容另经 He & Raichle 综述及后续研究摘要交叉核对，未逐页取得原综述。 |
| He & Raichle, 2009, Trends Cogn Sci | He & Raichle（2009）. The fMRI signal, slow cortical potential and consciousness. | Trends Cogn Sci | https://doi.org/10.1016/j.tics.2009.04.004 | 综述与研究观点 | 摘要及 PMC 生理机制、表面极性图示的索引摘录；其意识机制观点不作为确定结论。 |
| Tallgren et al., 2005, Clin Neurophysiol | Tallgren、Vanhatalo、Kaila、Voipio（2005）. Evaluation of commercially available electrodes and gels for recording of slow EEG potentials. | Clin Neurophysiol 116:799–806 | https://pubmed.ncbi.nlm.nih.gov/15792889/ | 原始方法研究 | PubMed 摘要、出版商正文索引摘录；电极、凝胶、漂移及 DC 条件。 |
| Voipio et al., 2003, J Neurophysiol | Voipio 等（2003）. Millivolt-scale DC shifts in the human scalp EEG: evidence for a nonneuronal generator. | J Neurophysiol | https://doi.org/10.1152/jn.00915.2002 | 原始研究 | PubMed 摘要及出版商正文索引摘录；CO₂ 操作、−2 mV 条件与非神经源解释。 |
| Shibasaki & Hallett, 2006, Clin Neurophysiol | Shibasaki & Hallett（2006）. What is the Bereitschaftspotential? | Clin Neurophysiol | https://pubmed.ncbi.nlm.nih.gov/16876476/ | 综述 | PubMed 摘要及出版商索引摘录；BP 时间与空间成分、ERD 区别及解释。 |
| Kübler et al., 1998, Neurosci Lett | Kübler 等（1998）. Self-regulation of slow cortical potentials in completely paralyzed human patients. | Neurosci Lett | https://doi.org/10.1016/S0304-3940(98)00570-9 | 原始研究 | PubMed 和出版商摘要；两名近完全瘫痪患者、四个月继续训练及约 95% 正向控制。 |
| Birbaumer et al., 1999, Nature | Birbaumer 等（1999）. A spelling device for the paralysed. | Nature 398:297–298 | https://doi.org/10.1038/18581 | 原始研究 | 出版商摘要及 PubMed 书目信息；SCP 拼写演示，未取得全文细节。 |
| Birbaumer et al., 2000, IEEE Trans Rehabil Eng | Birbaumer 等（2000）. The thought translation device (TTD) for completely paralyzed patients. | IEEE Trans Rehabil Eng | https://doi.org/10.1109/86.847812 | 系统研究 | PubMed 摘要；操作性学习及语言程序选择。 |
| Kübler & Birbaumer, 2008, Clin Neurophysiol | Kübler & Birbaumer（2008）. Brain-computer interfaces and communication in paralysis: extinction of goal directed thinking in completely paralysed patients? | Clin Neurophysiol | https://pubmed.ncbi.nlm.nih.gov/18824406/ | 研究资料汇总 | 摘要及 PMC 正文索引摘录；CLIS 失败及受试者分层；不接受题名机制问题为确定结论。 |
| Niazi et al., 2011, J Neural Eng | Niazi 等（2011）. Detection of movement intention from single-trial movement-related cortical potentials. | J Neural Eng 8:066009 | https://doi.org/10.1088/1741-2560/8/6/066009 | 原始研究 | PubMed 与出版商摘要；自定步调运动及想象检测，未补写未核验性能。 |
| Dreier et al., 2017, J Cereb Blood Flow Metab | Dreier 等（2017；2016 在线）. Recording, analysis, and interpretation of spreading depolarizations in neurointensive care: Review and recommendations of the COSBID research group. | J Cereb Blood Flow Metab | https://doi.org/10.1177/0271678X16654496 | 综述与专业建议 | 出版商正文索引摘录；DC-ECoG 中缓慢负偏移及传播；用于病理边界。 |
