---
publish: true
type: concept
title: "VIP中间神经元"
axis: 研究对象与尺度
category: "细胞类型"
core: false
description: "VIP中间神经元是一组以血管活性肠肽表达为分子标记、通常采用GABA能传递的异质性抑制神经元，可通过亚型及状态依赖的直接抑制与去抑制调节感觉、学习和局部网络活动。"
aliases:
  - VIP阳性中间神经元
  - VIP神经元
  - Vasoactive intestinal peptide interneurons
  - Vasoactive intestinal polypeptide interneurons
  - VIP-expressing interneurons
tags:
  - 类型/概念
  - 层/世界
review_status: needs_review
agent: "GPT-6"
---

# VIP中间神经元

> **一句话定义：** VIP中间神经元（vasoactive intestinal peptide-expressing interneurons，VIP⁺ interneurons）是以表达血管活性肠肽（VIP）为重要分子特征的一组异质性抑制性神经元；在哺乳动物皮层和部分海马、杏仁核回路中，它们常通过抑制其他中间神经元产生**去抑制**，但某些亚型也直接抑制锥体细胞，其净效应取决于亚型、靶细胞、输入路径和行为状态。(Rudy et al., 2011, Dev Neurobiol) (Pfeffer et al., 2013, Nat Neurosci) (Iloun et al., 2026, J Physiol)

## 快速理解

神经回路中，“抑制一个抑制者”有时会**间接增加**兴奋性神经元的输出。典型 VIP–SST 微回路可以这样理解：VIP 神经元释放 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]]，抑制某些负责树突抑制的 SST 中间神经元；SST 神经元输出减弱后，锥体神经元原先受到的部分抑制得到解除。这种机制称为**去抑制（disinhibition）**。它是帮助解释 VIP 细胞功能的经典起点，但不是 VIP 细胞的唯一功能。(Pi et al., 2013, Nature) (Lee et al., 2013, Nat Neurosci) (Pfeffer et al., 2013, Nat Neurosci)

理解这一类细胞，建议先区分四个层次：

1. **细胞身份：** VIP 是分子/肽表达标记；一大类 VIP 细胞内部存在形态、膜电、转录组与层次差异，不能把所有 VIP⁺ 细胞视为同一个“去抑制开关”。(Prönneke et al., 2015, Cereb Cortex) (Gouwens et al., 2020, Cell) (Machold & Rudy, 2024, Front Cell Neurosci)
2. **连接方式：** 经典皮层 VIP→SST 是**抑制性连接**，而 VIP→SST→锥体细胞才可能表现为**间接去抑制**；VIP 还可能作用于 PV、其他 VIP 细胞乃至锥体细胞。(Pfeffer et al., 2013, Nat Neurosci) (Walker et al., 2016, Nat Commun) (Iloun et al., 2026, J Physiol)
3. **状态与行为：** 跑动、觉醒、长程反馈、奖励与惩罚都可能在一定任务中招募 VIP 细胞，但“行为中 VIP 活动升高”不等于它编码某个唯一认知变量。(Fu et al., 2014, Cell) (Pi et al., 2013, Nature) (Khan et al., 2018, Nat Neurosci)
4. **重要反例：** 有的视觉刺激或声音输入会抑制 VIP 活动；VIP 操纵效应与任务注意效应也可能彼此独立。近年来的海马研究甚至同时发现**直接抑制与去抑制**，因此“VIP 激活必然提高锥体细胞放电”不成立。(Ibrahim et al., 2016, Neuron) (Myers-Joseph et al., 2024, Neuron) (Iloun et al., 2026, J Physiol)

## 概念界定与边界

### 1. VIP神经肽、VIP阳性细胞与去抑制效应不是一回事

- **VIP 神经肽：** 血管活性肠肽属于 VIP/PACAP 相关肽系统；经典 VIP 受体 **VPAC1/VPAC2** 属于代谢型 G 蛋白偶联受体。研究 VIP 肽及其受体时，不能直接替代研究 VIP⁺ 细胞的 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 能突触。(Harmar et al., 2012, Br J Pharmacol)
- **VIP⁺ 中间神经元：** 指经 VIP 蛋白、Vip 基因转录本或遗传驱动工具识别的细胞群。在经典大鼠新皮层免疫共定位研究中，大多数 VIP 阳性细胞也有 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 标记；这支持其抑制性身份，但**不能仅靠同位标记证明一次细胞激活时究竟释放了多少 VIP 肽**。(Bayraktar et al., 1997, Brain Res)
- **VIP相关“去抑制”：** 其快速回路效应通常首先来自 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 对其他 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 能中间神经元的作用。若要归因于**VIP肽—VPAC受体**，需另有肽释放、受体阻断、遗传去除或适当药理对照。(Pi et al., 2013, Nature) (Harmar et al., 2012, Br J Pharmacol)

在 Obsidian 的知识关系中，**“VIP中间神经元”是细胞类型**；“VIP/血管活性肠肽”宜作为独立的**分子与递质**候选节点，不要把两者合并成一种分子。

### 2. 与PV、SST及5-HT3aR类群的关系

| 常见皮层类群 | 一种经典功能倾向 | 必须避免的过度概括 |
| --- | --- | --- |
| PV相关中间神经元 | 多数经典亚型以快速、较近胞体的 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA\|GABA]] 抑制影响时序 | “所有 PV 只能抑制锥体细胞，不能抑制 SST” |
| SST相关中间神经元 | 许多亚型靶向树突，也可抑制其他中间神经元 | “SST 全部等于 Martinotti 细胞” |
| VIP相关中间神经元 | 部分 VIP 群体优先抑制 SST 等中间神经元 | “所有 VIP 都不接触锥体细胞，且只负责去抑制” |
| 5-HT3aR相关非VIP细胞 | 可包含神经胶质样等具有不同靶区与放电表型的细胞 | “所有 5-HT3aR 阳性细胞都属于 VIP 群体” |

经典粗分类将皮层抑制性神经元组织成 PV、SST、5-HT3aR 三大相关类群，VIP 是后者中的一部分，而非与 5-HT3aR 完全平行的第四种互不重叠类。现代转录组分类更细，并会受到采样脑区和分类粒度影响。(Rudy et al., 2011, Dev Neurobiol) (Tremblay et al., 2016, Neuron) (Tasic et al., 2018, Nature)

### 3. 形态、亚型及层次

在小鼠桶状皮层，VIP⁺ 神经元富集于 L2/3，也分布于其他层；部分细胞呈\*\*双极/双束状（bipolar/bitufted）\*\*形态，其他则呈多极型，且不同层的膜电、轴突范围和输入输出不同。(Prönneke et al., 2015, Cereb Cortex)

交叉遗传标记、基因表达和多模态分类提示 VIP 类群中存在 **VIP/Calb2（钙网蛋白 CR）**、**VIP/CCK（胆囊收缩素）** 等并非完全等价的候选亚群，以及其他不同转录特征的细胞。部分以抑制中间神经元为主，部分可能直接抑制主细胞。以一组转录特征、某个 Cre 标记或“VIP/CCK”简称代替完整突触表型都不够严谨。(He et al., 2016, Neuron) (Paul et al., 2017, Cell) (Gouwens et al., 2020, Cell)

2025 年一份交叉遗传研究预印本进一步报告小鼠 vS1 VIP/CR、VIP/CCK 与其他亚群具有不同的神经调质敏感性和靶细胞连接偏向；**这一条仍是 bioRxiv 预印本，不能写成已经经过期刊同行评议或广泛独立重复的分类标准**。(Dellal et al., 2025, bioRxiv)

### 4. 胚胎来源和发育身份

许多皮层 VIP 神经元属于\*\*尾侧神经节隆起（caudal ganglionic eminence, CGE）\*\*衍生的 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 能神经元，但 CGE 同时产生多个非 VIP 类群。命运追踪支持 CGE 产生多样的浅层抑制神经元，而其皮层层次定位还受出生后分层排序影响；因此“CGE来源＝VIP”与“VIP细胞一出生就具有成人连接模式”都不成立。(Miyoshi et al., 2010, J Neurosci) (Miyoshi & Fishell, 2011, Cereb Cortex)

### 5. 遗传工具与实际表达存在差距

**Vip-IRES-Cre、VIP-Flp、报告蛋白、病毒表达、VIP 免疫组化与 RNA 原位杂交**提供了不同的细胞可及性和时间信息：报告基因有可能保留历史重组结果，钙成像不能直接等同于动作电位频率，光遗传群体驱动也不等于生理状态下自然发生的 VIP 肽释放。小鼠桶状皮层有对 VIP-Cre 工具特异性和敏感性的直接比较，但这一结论也需与实验的脑区、年龄及病毒表达核对。(Taniguchi et al., 2011, Neuron) (Prönneke et al., 2015, Cereb Cortex) (He et al., 2016, Neuron) (Machold & Rudy, 2024, Front Cell Neurosci)

### 6. 皮层、海马、杏仁核与人脑并不能无条件互换

小鼠皮层 VIP 多以局部抑制网络研究为主；**海马 CA1** 中可辨识偏向抑制其他中间神经元的 VIP 亚群与直接抑制锥体细胞的 VIP 篮状亚群；**基底外侧杏仁核**的 VIP 细胞则参与特定厌恶事件及联想学习回路。它们并非同一投射靶点、同一形态或同一行为计算。(Turi et al., 2019, Neuron) (Krabbe et al., 2019, Nat Neurosci) (Iloun et al., 2026, J Physiol)

人鼠皮层虽然存在可对齐的某些转录学类群，细胞比例和分子表达仍可能分化。本文大量因果证据来自小鼠，**不能由这些实验直接推出人类宏观认知网络完全采用相同 VIP 细胞计算**。(Hodge et al., 2019, Nature)

## 结构与机制（适用时）

### A. 经典VIP→SST→锥体细胞去抑制微回路

局部实验支持典型 VIP–SST 通路中：VIP⁺ [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 神经元抑制 SST⁺ 神经元，而 SST⁺ 细胞原本对锥体细胞施加抑制。因此当第二段 SST→锥体细胞的抑制因第一段输入而减小时，锥体细胞可能表现为去抑制。Pfeffer 等的连接图谱、Pi 等的细胞功能与奖惩信号、Lee 等的运动→躯体感觉皮层反馈提供了不同方法与行为情境下的支持。(Pfeffer et al., 2013, Nat Neurosci) (Pi et al., 2013, Nature) (Lee et al., 2013, Nat Neurosci)

但需要明确**三个不同的可测量量**：

1. **VIP→SST 的连接：** 测得 SST 的 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]]\_A 突触后电流、膜电位或放电降低，是对“连接存在及作用”的证据。
2. **SST→锥体的变化：** SST 输出下降不意味着其所有突触一定等幅减少，也不等于所有主细胞同步被解除抑制。
3. **锥体细胞最终输出：** 其实际放电受到直接抑制、其他抑制细胞、兴奋性输入、背景状态和短时突触塑性的共同影响。

这几个环节必须通过靶向记录、局部阻断或光/化学遗传控制尽量逐层检验，而不能仅凭 VIP 钙活动与锥体细胞活动的正相关宣称完整因果链。(Cottam et al., 2013, J Neurosci) (Kuchibhotla et al., 2017, Nat Neurosci)

### B. 单位连接、短时塑性和抑制的时间结构

小鼠桶状皮层的配对与光遗传研究显示，**PV 与 VIP 均可抑制 SST/Martinotti 细胞**，但单位输入的强度、频率依赖性和短时突触变化不同；其中被研究的 VIP→SST 连接可随高频活动表现易化，而 PV→SST 连接更常表现短时压低。(Walker et al., 2016, Nat Commun)

2026 年进一步的配对记录直接测量了前突触 PV/VIP 单细胞放电对后突触 SST 放电数量的影响：**即使单位突触性质不同，两类神经元在该实验中均能显著减少 SST 神经元的动作电位输出。** 这反对将 VIP 严格归为只控制“输入”、PV 严格归为只控制“输出”的二分法，但并未证明两类细胞在所有生理频率和组织中产生相同效应。(Preuss et al., 2026, Commun Biol)

### C. 局部空间尺度与VIP群体协同

VIP 抑制网络并不一定是覆盖整个皮层的全局“放行信号”。在体双光子单细胞操纵提示，单个或少数 VIP 神经元可以对附近 SST 群体产生**空间较局限的抑制窗口**；这说明局部微回路有潜力对选择性输入作出限制范围的调节。(Karnani et al., 2016, J Neurosci)

与此同时，另一组体内/体外工作发现 VIP 群体可通过相互抑制/去抑制、局部兴奋性输入及电耦合相关机制呈现**群体协同活动**，因此“VIP只做彼此独立的单点调节”也不恰当。实际覆盖范围受到轴突重叠、回路连接、脑状态以及实验操作范围制约。(Karnani et al., 2016, Neuron)

### D. 行为状态、胆碱能与其他神经调质

在小鼠视觉皮层，跑动期间部分浅层 VIP 细胞活动显著变化，与前脑胆碱能输入和感觉响应增益相关；经典实验通过操纵细胞和通路证明了状态依赖的局部调节机制。(Fu et al., 2014, Cell)

另有新皮层多状态成像实验表明，VIP 活动不只是一个单调记录跑动速度的“运动传感器”；静息、觉醒及网络兴奋性背景会影响它们与其他细胞的活动关系。**运动开始同时伴随觉醒、瞳孔、感觉流和神经调质变化，相关性不能自动归因于单一运动指令。**(Jackson et al., 2016, J Neurophysiol)

在小鼠听皮层脑片中，尼古丁可经烟碱型乙酰胆碱受体直接使 VIP 细胞去极化，并间接改变锥体细胞的抑制性输入；实验也观察到 VIP 对锥体细胞可能存在**直接抑制**。但是外源浴液尼古丁作用并不等于在体自然乙酰胆碱释放的时空模式，也不构成推荐使用尼古丁的临床证据。(Askew et al., 2019, Synapse)

### E. 长程反馈与跨模态感觉：并非所有输入都激活VIP

在小鼠运动皮层→躯体感觉皮层路径以及前扣带相关长程反馈→视觉皮层路径中，部分长程输入可招募 VIP/SST 相关局部微回路，使特定感官响应发生门控或增益变化。(Lee et al., 2013, Nat Neurosci) (Zhang et al., 2014, Science)

不过另一项小鼠实验显示，声音或听觉皮层到 V1 的跨模态输入可以**抑制部分浅层 VIP 细胞的视觉响应**，同时联合 L1 相关抑制通路改变视觉方位选择。长程输入影响 VIP 的方向不是固定正值：输入起源、细胞层次、兴奋性/抑制性受体及当前视觉刺激都可能影响符号与大小。(Ibrahim et al., 2016, Neuron)

### F. 感觉刺激特异性：视觉对比度、方向、音调与注意

VIP 细胞可在一定条件下对真实视觉/听觉刺激发放，并非仅在无感觉信息的“觉醒”时活动。早期 V1/A1 在体记录发现一部分浅层 VIP 细胞具有相对宽的感觉调谐；这类观测与后来特定刺激组合下的偏好可以并存，因为测试刺激、视觉对比度和行为状态不同。(Mesik et al., 2015, Front Neural Circuits)

例如，小鼠 V1 的群体刺激研究观察到 VIP 细胞对特定**低对比度、与自身运动相符的视觉运动方向**反应较强，VIP/SST 呈互补的对比度调谐；其网络模型说明可能存在维持弱刺激敏感性同时限制整体不稳定的回路计算。但模型重建的机制不应直接写成完整逐突触因果证明。(Millman et al., 2020, eLife)

视觉判别学习期间对锥体、PV、SST、VIP 群体的同步成像还发现，部分细胞类群随学习提高了刺激选择性，而**被测 VIP 群体并没有表现出相同的选择性增强**。因此不能简单称“学习必然提高 VIP 对任务刺激的选择性”。(Khan et al., 2018, Nat Neurosci)

尤其重要的是 2024 年小鼠跨模态注意切换实验：研究者同时测量 VIP、SST、PV 和锥体细胞，并对 VIP 进行双向光调控，发现**注意调节与 VIP–SST 去抑制操纵的作用模式可以相互正交**。这并不否认 VIP 可能参与其他注意机制，但直接反驳了“所有注意增益都由 VIP 去抑制驱动”的普适解释。(Myers-Joseph et al., 2024, Neuron)

### G. 任务情境与短时记忆：网络不是单向VIP开关

小鼠听觉任务中，同一声刺激在被动聆听与主动辨认情境下，部分锥体细胞被抑制、另一部分增强；PV、SST、VIP 三类细胞的调制可以并行发生。该研究结合在体成像、全细胞记录与网络模型指出：**只提高兴奋性或者只做统一去抑制，都不足以重现全部情境依赖的活动模式**。(Kuchibhotla et al., 2017, Nat Neurosci)

在另一个小鼠前额叶延迟 Go/No-Go 及延迟两选任务中，阶段限定的 VIP 群体光遗传激活提高了所测行为表现和行动计划表征，激活 SST/PV 则产生不同效应。**外源激活“能够改善某一任务”是针对操控的因果证据，不能自动推出自然状态下 VIP 的所有活动对工作记忆都必要，也不能推出人类治疗上的有效性。**(Kamigaki & Dan, 2017, Nat Neurosci)

### H. VIP去抑制与特定条件下的突触可塑性

在小鼠躯体感觉皮层丘脑高级核（如 POm）相关输入激活与局部皮层兴奋配对的脑片实验中，VIP 与 PV 活动增强、SST 活动下降，部分 **NMDAR依赖的 LTP** 得以诱发；进一步的通路操作支持 VIP 去抑制参与该实验范式的可塑性门控。(Williams & Holtmaat, 2019, Neuron)

但“该范式中 VIP 对 LTP 很重要”不等于“任何皮层/海马 LTP 都由 VIP 触发”。必须核对诱发输入、发育时期、记录层次、NMDAR 阻断、VIP 群体操控和可塑性测量终点。(Williams & Holtmaat, 2019, Neuron) (Machold & Rudy, 2024, Front Cell Neurosci)

### I. 海马CA1：奖励学习、位置细胞与双向抑制

CA1 的 VIP 细胞至少存在不同连接和活动群体。在小鼠觅食及目标导向奖励任务中，对 VIP 神经元的纵向钙成像与光遗传操纵表明它们与目标导向学习及锥体细胞群体活动重组有关。这是特定回路和任务的因果证据，不能将 VIP 直接描述成“生成所有位置细胞”的必要条件。(Turi et al., 2019, Neuron)

2026 年小鼠虚拟现实奖励位置变换实验进一步区分了\*\*[[TBF-BS/ZH/02_研究对象与尺度轴/功能性神经元群体/位置细胞|位置细胞]]（place cells）**与相对于奖励位置活动的**奖励细胞（reward cells）\*\*。VIP 群体的抑制/激活改变奖励细胞形成、目标相关表征和任务表现，而所测位置细胞数量与位置解码没有出现同方向的整体变化。这是对“VIP 去抑制普遍增加整个空间地图精度”的重要限制，也是一篇尚需独立重复的新近研究。(Dhanerawala et al., 2026, Curr Biol)

同在 2026 年，另一个 CA1 研究结合路径选择性电生理、光遗传、化学遗传与免疫染色发现：VIP 细胞既可向浅层和深层锥体细胞提供**直接抑制**，也可根据 CA3 Schaffer 侧支或内嗅皮层 temporoammonic 输入及主细胞亚层进行不同程度的**间接去抑制**。故“CA1 VIP 激活必然解除所有 CA1 主细胞抑制”不成立。(Iloun et al., 2026, J Physiol)

### J. 杏仁核：显著事件与联想学习、消退

在基底外侧杏仁核厌恶性条件学习中，VIP 神经元可在惩罚性显著事件期间被招募并抑制其他中间神经元，其活动还随事件预期变化；特定时间窗口的干预证明此回路与该范式的联想学习有关。(Krabbe et al., 2019, Nat Neurosci)

2025 年的自由活动动物微型显微镜成像则观察到，[[TBF-BS/ZH/02_研究对象与尺度轴/脑区与核团/杏仁核|杏仁核]] VIP 与 SST 等抑制细胞在获取、表达及消退过程中发生**异质性群体重塑**：VIP 群体偏向显著外部事件，SST 群体还与内部状态变量相关。两项研究从不同角度提供互补证据，不能说“[[TBF-BS/ZH/02_研究对象与尺度轴/脑区与核团/杏仁核|杏仁核]] VIP 所有细胞都只表示恐惧预测误差”。(Favila et al., 2025, Nat Commun)

### K. 胚胎后成熟、神经发育障碍与疾病解释

小鼠 V1 的 VIP 特异性 ErbB4 发育期缺失实验发现，VIP 活动、皮层时间组织和感觉表现出现后续变化；这些改变可在成熟阶段更明显，但并非因为研究者已证明 VIP 细胞整体死亡，也不意味着成年临时抑制 VIP 必然复制发育性缺失的结果。(Batista-Brito et al., 2017, Neuron)

2025 年对出生后小鼠 vS1 浅层 VIP 的多年龄阶段电生理研究发现，膜被动/主动性质、兴奋性与抑制性突触输入及其时间过程逐步成熟。论文所报告的 E/I 指标是**特定电流/电荷测量定义**，不能将其当作所有行为与脑区共用的单一“兴抑平衡分数”。(Simacek et al., 2025, Acta Physiol)

在 Dravet 综合征相关 **Scn1a** 小鼠模型中，VIP 活动以及跑动时对锥体细胞的调控可受到损害；VIP 选择性 Scn1a 缺失产生部分自闭症相关行为表型，**却没有重现全身模型的全部癫痫和死亡表型**。这有助于区分不同细胞群对不同疾病维度的贡献，不支持“VIP 细胞单独造成 Dravet 综合征”或直接外推治疗结论。(Goff et al., 2023, Cell Rep)

### L. 神经肽释放、受体作用与血流的推断限制

VIP 最初作为具有血管活性等作用的肽被识别，其 VPAC 受体的激活可产生慢性调制；然而**命名为“血管活性肠肽中间神经元”不表示每个相关脑电、血流或 BOLD 效应均由 VIP 肽直接释放造成**。主流 VIP–SST 光遗传/电生理证据多首先支持 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 能的局部抑制连接。若研究问题明确针对 VIP 肽，须另做肽释放量、受体亚型与细胞来源控制。(Harmar et al., 2012, Br J Pharmacol) (Bayraktar et al., 1997, Brain Res) (Pfeffer et al., 2013, Nat Neurosci)

## 关键研究与可重复性

### 证据链一：从分子标记到细胞类型

早期免疫组化支持 VIP 与 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 共定位；胚胎命运追踪确认 CGE 来源的多样神经元谱系；VIP-Cre 的在位杂交/蛋白验证进一步确认其使用边界。转录组和 Patch-seq 则揭示同一 VIP 粗类内部具有可细分的亚型特征。**这是跨方法的相互支持，不应称为同一协议的完全独立复制。**(Bayraktar et al., 1997, Brain Res) (Miyoshi et al., 2010, J Neurosci) (Prönneke et al., 2015, Cereb Cortex) (Paul et al., 2017, Cell) (Tasic et al., 2018, Nature) (Gouwens et al., 2020, Cell)

此外，遗传驱动工具有自身选择性与发育表达历史问题；He 等 2016 年的交叉遗传工具论文附有后续 Erratum，核验时不能忽略修订记录。(Taniguchi et al., 2011, Neuron) (He et al., 2016, Neuron) (Machold & Rudy, 2024, Front Cell Neurosci)

### 证据链二：去抑制的经典发现与后续靶区限制

2013 年的 V1 细胞连接、感觉运动输入与强化事件实验为 VIP–SST 去抑制提供互补证据。后续局部单细胞光调控、PV/VIP 到 Martinotti 的单位连接研究以及 2026 年直接 SST 放电输出记录进一步表明，**连接既具有靶点偏好，也具有时间动力学与其他抑制细胞的竞争性贡献**。不宜将一张静态 VIP→SST 电路图当成任意行为条件下完整的输入—输出函数。(Pfeffer et al., 2013, Nat Neurosci) (Pi et al., 2013, Nature) (Lee et al., 2013, Nat Neurosci) (Karnani et al., 2016, J Neurosci) (Walker et al., 2016, Nat Commun) (Preuss et al., 2026, Commun Biol)

### 证据链三：行为状态、感觉与注意的支持—反例配对

跑动/VIP 活动及增益控制研究支持某些状态依赖的去抑制；听觉→视觉输入对 VIP 的抑制、学习过程中 VIP 选择性未普遍提高，以及注意效应与 VIP 操纵效应相互正交的实验，分别反对“所有相关刺激都激活 VIP”“学习总提升 VIP 选择性”和“注意就是 VIP–SST 去抑制”三种过度概括。(Fu et al., 2014, Cell) (Ibrahim et al., 2016, Neuron) (Khan et al., 2018, Nat Neurosci) (Myers-Joseph et al., 2024, Neuron)

听觉任务网络研究还显示 PV/SST/VIP 可同时改变；视觉弱刺激调谐研究则进一步限定何种感觉输入更有利于某些 VIP 活动。不同实验使用的刺激集和任务状态不同，不构成相互之间的等条件失败重复。(Mesik et al., 2015, Front Neural Circuits) (Kuchibhotla et al., 2017, Nat Neurosci) (Millman et al., 2020, eLife)

### 证据链四：从离体突触到学习行为的因果强度

高阶丘脑输入配对皮层 LTP、前额叶延迟行为、海马空间奖励与杏仁核恐惧学习均包含一定选择性干预，但研究问题、因果终点及脑区不同。较稳妥的汇合结论是“VIP 相关抑制网络**能在特定条件下参与学习/可塑性**”，而不是“VIP 是所有记忆形成必需的统一开关”。(Williams & Holtmaat, 2019, Neuron) (Kamigaki & Dan, 2017, Nat Neurosci) (Turi et al., 2019, Neuron) (Krabbe et al., 2019, Nat Neurosci)

2025–2026 年的杏仁核细胞异质性、海马奖励细胞和 CA1 路径选择性研究又分别扩展了这一结论的适用范围；它们属于近期正式发表的原始研究，**并不自动满足多年、多物种、多实验室独立重复的条件**。(Favila et al., 2025, Nat Commun) (Dhanerawala et al., 2026, Curr Biol) (Iloun et al., 2026, J Physiol)

### 证据链五：疾病模型的细胞特异性与外推

VIP 特异性 ErbB4 发育干预与 Scn1a-Dravet 细胞特异干预支持某些发育及疾病表型具有细胞非均一性；但特定基因缺失与发育期操作包含长期回路适应，不能据此推断成年人短期操作有相同后果或该细胞群单独决定人类诊断。(Batista-Brito et al., 2017, Neuron) (Goff et al., 2023, Cell Rep) (Simacek et al., 2025, Acta Physiol) (Hodge et al., 2019, Nature)

### 证据链六：未同行评议材料要单独处理

2025 年 Dellal 等的交叉遗传亚群研究虽提示 VIP/CCK、VIP/CR 等群体可能产生不同的直接抑制与去抑制结果，但它在核验入口中被明确标为 **bioRxiv 预印本（未经过期刊同行评议）**。当前更适合将其列为有价值的待复核亚型假说，而不应借此声称领域已经形成“只有四种固定 VIP 细胞类型”的共识。(Dellal et al., 2025, bioRxiv)

**可重复性总评：** 本稿完成了经典原始研究、跨方法证据、限制性实验与近年研究的结构化整理；未执行系统评价、独立重算效应量、重新分析全部原始代码/数据或跨实验室同协议复制。因此**不报告未经核实的统一效应量、重复成功率或共识等级**。

## 当前较稳定的认识

1. **VIP中间神经元通常是中枢 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 能抑制细胞中的异质性亚群，不能只凭 VIP 染色或单一 Cre 系确定完整细胞型身份。** 胚胎来源、层次、膜电和转录组均存在可研究的差异。(Bayraktar et al., 1997, Brain Res) (Prönneke et al., 2015, Cereb Cortex) (Paul et al., 2017, Cell) (Gouwens et al., 2020, Cell)
2. **VIP→SST 是部分皮层中得到多方法验证的常见抑制性连接，可以在适当条件下促成锥体细胞去抑制。** 它不排除 PV→SST 或 VIP→PV、VIP→锥体等其他连接，更不保证净输出方向恒定。(Pfeffer et al., 2013, Nat Neurosci) (Lee et al., 2013, Nat Neurosci) (Walker et al., 2016, Nat Commun) (Iloun et al., 2026, J Physiol)
3. **VIP细胞活动与感觉、运动/觉醒、神经调质和反馈信号存在情境依赖联系。** 感觉刺激偏好及任务注意效应不能全部归为一个统一去抑制模型。(Fu et al., 2014, Cell) (Ibrahim et al., 2016, Neuron) (Millman et al., 2020, eLife) (Myers-Joseph et al., 2024, Neuron)
4. **特定 VIP 回路能够因果性影响部分学习、可塑性与记忆任务。** 具体效应依脑区、行为范式、干预时间窗口和亚型而异。(Kamigaki & Dan, 2017, Nat Neurosci) (Williams & Holtmaat, 2019, Neuron) (Turi et al., 2019, Neuron) (Krabbe et al., 2019, Nat Neurosci)
5. **VIP回路具有发育与疾病模型相关的生理重要性，但不能从动物基因操纵直接推出人类疾病机制和治疗结论。** 不同的细胞特异缺失可以重现疾病表型中的部分而非全部维度。(Batista-Brito et al., 2017, Neuron) (Goff et al., 2023, Cell Rep) (Simacek et al., 2025, Acta Physiol)

## 争议与推断边界

- **“VIP 是兴奋性神经元”是术语错误。** 典型皮层 VIP⁺ 神经元以 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]] 能方式抑制目标细胞；它们对锥体细胞产生的“兴奋效果”在经典回路中通常是**去抑制的间接结果**。(Bayraktar et al., 1997, Brain Res) (Pi et al., 2013, Nature)
- **“VIP只抑制SST、不抑制锥体”不成立。** 最近 CA1 路径/亚层实验直接记录了 VIP→锥体抑制，并揭示同一 VIP 大类的净作用可随输入路径改变；皮层亚型直接抑制主细胞的更细分类仍需审查同行评议证据。(Iloun et al., 2026, J Physiol) (Dellal et al., 2025, bioRxiv)
- **“PV负责输出控制、VIP只负责输入控制”的强二分受限。** 在特定 SST 放电干预实验中单个 PV 或 VIP 输入均足以改变后突触动作电位输出，尽管其单位突触特性不同。(Walker et al., 2016, Nat Commun) (Preuss et al., 2026, Commun Biol)
- **VIP活动不能替代注意、奖赏或觉醒的专一指标。** 奖惩与跑动可招募 VIP，但某些跨模态声音输入抑制 VIP，特定跨模态注意任务的调节模式和 VIP 操纵模式也可以正交。(Pi et al., 2013, Nature) (Fu et al., 2014, Cell) (Ibrahim et al., 2016, Neuron) (Myers-Joseph et al., 2024, Neuron)
- **不能将所有学习相关变化写成“VIP选择性越来越强”。** 视觉辨别学习中被测 VIP 未表现与 PV 等群体相同的选择性增强；杏仁核学习/消退也显示高度异质性的细胞活动重塑。(Khan et al., 2018, Nat Neurosci) (Favila et al., 2025, Nat Commun)
- **“VIP决定整个海马空间地图”的表述过强。** 2026 年实验支持其调控奖励细胞与奖励目标表征，却没有发现所有位置细胞指标均被同步改变。(Dhanerawala et al., 2026, Curr Biol)
- **VPAC受体调制不等于VIP–SST快速GABA微回路。** 不能从 VIP-Cre 光遗传引发某种现象直接推断分泌 VIP 肽是必要机制，也不能把脑血流变化单独归结到 VIP 肽作用。(Harmar et al., 2012, Br J Pharmacol)
- **年龄、层次、脑区和物种外推必须限定。** CGE 发育谱系、小鼠桶状皮层局部连接、视觉皮层行为、海马 CA1 与杏仁核数据不可直接相互替换；人鼠表达同源不等于人类因果机制被证实。(Miyoshi et al., 2010, J Neurosci) (Prönneke et al., 2015, Cereb Cortex) (Hodge et al., 2019, Nature) (Iloun et al., 2026, J Physiol)
- **遗传驱动及干预伪影：** Cre 可能报告历史表达，病毒与组织/层次覆盖不同；光遗传群体驱动、DREADD、钙信号、病理基因缺失和原位生理放电测量不回答完全相同的因果问题。(Taniguchi et al., 2011, Neuron) (He et al., 2016, Neuron) (Machold & Rudy, 2024, Front Cell Neurosci)
- **预印本边界：** Dellal 等 2025 年材料可以用于提出亚型候选与可证伪预测，但在后续刊物确认前不能将其描述为已同行评议和多实验室广泛重复的结果。(Dellal et al., 2025, bioRxiv)

## 相关节点

- **同属细胞类型：** [[TBF-BS/ZH/02_研究对象与尺度轴/细胞类型/PV中间神经元|PV中间神经元]]；[[TBF-BS/ZH/02_研究对象与尺度轴/细胞类型/SST中间神经元|SST中间神经元]]；Martinotti细胞；VIP/CR中间神经元；VIP/CCK中间神经元；[[TBF-BS/ZH/02_研究对象与尺度轴/细胞类型/锥体神经元|锥体神经元]]；海马中间神经元。
- **分子与递质：** VIP（血管活性肠肽）；[[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]]；[[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]]\_A受体；[[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA|GABA]]\_B受体；VPAC1/VPAC2受体；PACAP；乙酰胆碱与烟碱型乙酰胆碱受体；5-HT3A受体；Calb2（Calretinin）；CCK；NRG1–ErbB4；SCN1A/Nav1.1。
- **神经通路与网络：** VIP–SST去抑制微回路；兴奋—抑制平衡；神经调质；皮层反馈通路；运动皮层→躯体感觉皮层；前扣带→[[TBF-BCI/ZH/知识节点/概念与原理/脑区与功能组织/视觉皮层|视觉皮层]]；丘脑POm→桶状皮层；海马CA1回路；杏仁核联想学习回路；[[TBF-BS/ZH/02_研究对象与尺度轴/神经通路与网络/中央执行网络|中央执行网络]]。
- **科学问题与功能：** 增益控制；注意与情境依赖处理；感觉选择性；皮层LTP门控；工作记忆；位置细胞与奖励细胞；目标导向学习；恐惧学习和消退；神经发育疾病模型。
- **跨尺度关系：** VIP 微回路可以成为解释局部视觉、注意和前额叶任务调节的候选机制，但**局部小鼠 VIP 干预不等于已经证明人类中央执行网络（CEN）等大尺度脑网络的总体因果生成机制**。

## 关键文献与资料

> **表格说明：** “正文引用”与前文完全一致；“资料性质”区分原始研究、领域综述、药理学规范资源和 **未同行评议的预印本**。最后一列同时写出文章的直接证据与不得过度外推的范围。DOI 为便于核验的永久入口，并不意味着已经对每个原始数据集执行了重新计算。

| 正文引用 | 作者、年份与论文题名 | 期刊卷页／文章号 | DOI／永久链接 | 资料性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- |
| (Bayraktar et al., 1997, Brain Res) | Bayraktar, T. et al. (1997) — _Co-localization of vasoactive intestinal polypeptide, gamma-aminobutyric acid and choline acetyltransferase in neocortical interneurons of the adult rat_ | Brain Res 757: 209–217 | [10.1016/S0006-8993(97)00218-7](https://doi.org/10.1016/S0006-8993\(97\)00218-7) | 原始研究·免疫共定位 | 大鼠新皮层 VIP 标记细胞大多同时有 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA\|GABA]] 免疫信号；部分 ChAT 共表达不能据此推断实际乙酰胆碱共释放。 |
| (Rudy et al., 2011, Dev Neurobiol) | Rudy, B. et al. (2011) — _Three groups of interneurons account for nearly 100% of neocortical GABAergic neurons_ | Dev Neurobiol 71: 45–61 | [10.1002/dneu.20853](https://doi.org/10.1002/dneu.20853) | 分类综述 | PV、SST、5HT3aR 大类分类主要建立于啮齿动物新皮层，VIP 属于 5HT3aR 相关细胞中的部分亚群。 |
| (Tremblay et al., 2016, Neuron) | Tremblay, R., Lee, S. & Rudy, B. (2016) — _GABAergic Interneurons in the Neocortex: From Cellular Properties to Circuits_ | Neuron 91: 260–292 | [10.1016/j.neuron.2016.06.033](https://doi.org/10.1016/j.neuron.2016.06.033) | 领域综述 | 涵盖抑制性神经元的身份、连接与状态作用；非新的实验重复。 |
| (Machold & Rudy, 2024, Front Cell Neurosci) | Machold, R. & Rudy, B. (2024) — _Genetic approaches to elucidating cortical and hippocampal GABAergic interneuron diversity_ | Front Cell Neurosci 18: 1414955 | [10.3389/fncel.2024.1414955](https://doi.org/10.3389/fncel.2024.1414955) | 方法与遗传工具综述 | 讨论 VIP 亚群、交叉遗传工具、品系及报告基因局限；不等同于证明所有标记对应完全功能纯净细胞。 |
| (Harmar et al., 2012, Br J Pharmacol) | Harmar, A. J. et al. (2012) — _Pharmacology and functions of receptors for vasoactive intestinal peptide and pituitary adenylate cyclase-activating polypeptide: IUPHAR review 1_ | Br J Pharmacol 166: 4–17 | [10.1111/j.1476-5381.2012.01871.x](https://doi.org/10.1111/j.1476-5381.2012.01871.x) | IUPHAR 受体药理综述 | 区分 VIP/PACAP、VPAC1/VPAC2/PAC1 受体药理；不能证明每次 VIP-Cre 操作都会释放神经肽。 |
| (Miyoshi et al., 2010, J Neurosci) | Miyoshi, G. et al. (2010) — _Genetic Fate Mapping Reveals That the Caudal Ganglionic Eminence Produces a Large and Diverse Population of Superficial Cortical Interneurons_ | J Neurosci 30: 1582–1594 | [10.1523/JNEUROSCI.4515-09.2010](https://doi.org/10.1523/JNEUROSCI.4515-09.2010) | 原始研究·胚胎命运追踪 | 支持 CGE 来源的多样浅层抑制神经元；CGE 衍生细胞不能全部视为 VIP。 |
| (Miyoshi & Fishell, 2011, Cereb Cortex) | Miyoshi, G. & Fishell, G. (2011) — _GABAergic Interneuron Lineages Selectively Sort into Specific Cortical Layers during Early Postnatal Development_ | Cereb Cortex 21: 845–852 | [10.1093/cercor/bhq155](https://doi.org/10.1093/cercor/bhq155) | 原始研究·早期发育谱系 | CGE 与 MGE 来源的空间分层受出生后选择性排序影响；不是 VIP 所有亚型的直接谱系追踪。 |
| (Taniguchi et al., 2011, Neuron) | Taniguchi, H. et al. (2011) — _A Resource of Cre Driver Lines for Genetic Targeting of GABAergic Neurons in Cerebral Cortex_ | Neuron 71: 995–1013 | [10.1016/j.neuron.2011.07.026](https://doi.org/10.1016/j.neuron.2011.07.026) | 原始研究·遗传工具资源 | Cre 驱动系提供细胞可及性；报告基因标记可能保留表达历史，需核查覆盖率与脱靶。 |
| (Prönneke et al., 2015, Cereb Cortex) | Prönneke, A. et al. (2015) — _Characterizing VIP Neurons in the Barrel Cortex of VIPcre/tdTomato Mice Reveals Layer-Specific Differences_ | Cereb Cortex 25: 4854–4868 | [10.1093/cercor/bhv202](https://doi.org/10.1093/cercor/bhv202) | 原始研究·形态/膜电/标记验证 | 在小鼠桶状皮层比较 VIP-Cre 报告与在位杂交/蛋白及层次差异；比例非跨脑区常数。 |
| (He et al., 2016, Neuron) | He, M. et al. (2016) — _Strategies and Tools for Combinatorial Targeting of GABAergic Neurons in Mouse Cerebral Cortex_ | Neuron 91: 1228–1243 | [10.1016/j.neuron.2016.08.021](https://doi.org/10.1016/j.neuron.2016.08.021) | 原始研究·交叉遗传资源 | 交叉/减法重组靶向更细亚群；2016 年另有 Erratum，使用时应查阅修订说明。 |
| (Paul et al., 2017, Cell) | Paul, A. et al. (2017) — _Transcriptional Architecture of Synaptic Communication Delineates GABAergic Neuron Identity_ | Cell 171: 522–539.e20 | [10.1016/j.cell.2017.08.032](https://doi.org/10.1016/j.cell.2017.08.032) | 原始研究·转录组与细胞表型 | 描述细胞类型身份的转录结构；表达谱不自动证明每条预测连接有功能。 |
| (Tasic et al., 2018, Nature) | Tasic, B. et al. (2018) — _Shared and distinct transcriptomic cell types across neocortical areas_ | Nature 563: 72–78 | [10.1038/s41586-018-0654-5](https://doi.org/10.1038/s41586-018-0654-5) | 原始研究·跨脑区单细胞转录组 | 细胞类型有共享也有区域差异，RNA 簇并非不可变功能单位。 |
| (Gouwens et al., 2020, Cell) | Gouwens, N. W. et al. (2020) — _Integrated Morphoelectric and Transcriptomic Classification of Cortical GABAergic Cells_ | Cell 183: 935–953.e19 | [10.1016/j.cell.2020.09.057](https://doi.org/10.1016/j.cell.2020.09.057) | 原始研究·Patch-seq 多模态分类 | 同细胞 RNA、形态与膜电的整合支持细分；抽样与聚类粒度限制“最终类型”判断。 |
| (Hodge et al., 2019, Nature) | Hodge, R. D. et al. (2019) — _Conserved cell types with divergent features in human versus mouse cortex_ | Nature 573: 61–68 | [10.1038/s41586-019-1506-7](https://doi.org/10.1038/s41586-019-1506-7) | 原始研究·人鼠分子细胞分类比较 | 可以识别部分共享谱系，但表达和比例等不完全一致；不足以证明人类活体因果。 |
| (Pfeffer et al., 2013, Nat Neurosci) | Pfeffer, C. K. et al. (2013) — _Inhibition of inhibition in visual cortex: the logic of connections between molecularly distinct interneurons_ | Nat Neurosci 16: 1068–1076 | [10.1038/nn.3446](https://doi.org/10.1038/nn.3446) | 原始研究·V1 抑制性连接图谱 | VIP 对 SST 的强偏好及亚类间抑制连接；来自特定小鼠视觉皮层的连接概率和突触效应。 |
| (Pi et al., 2013, Nature) | Pi, H.-J. et al. (2013) — _Cortical interneurons that specialize in disinhibitory control_ | Nature 503: 521–524 | [10.1038/nature12676](https://doi.org/10.1038/nature12676) | 原始研究·抑制/去抑制与行为读出 | VIP 类细胞可优先抑制中间神经元、在奖惩时被招募；不是奖励编码的唯一通路。 |
| (Lee et al., 2013, Nat Neurosci) | Lee, S. et al. (2013) — _A disinhibitory circuit mediates motor integration in the somatosensory cortex_ | Nat Neurosci 16: 1662–1670 | [10.1038/nn.3544](https://doi.org/10.1038/nn.3544) | 原始研究·运动→感觉皮层回路 | 在小鼠 vM1–vS1 路径中出现 VIP–SST 去抑制；不能外推为所有皮层反馈线路。 |
| (Fu et al., 2014, Cell) | Fu, Y. et al. (2014) — _A cortical circuit for gain control by behavioral state_ | Cell 156: 1139–1152 | [10.1016/j.cell.2014.01.050](https://doi.org/10.1016/j.cell.2014.01.050) | 原始研究·行为状态/光遗传与胆碱能 | 跑动伴随 VIP 招募与局部感觉增益变化；跑动包含觉醒、视觉流和运动信号。 |
| (Zhang et al., 2014, Science) | Zhang, S. et al. (2014) — _Selective attention. Long-range and local circuits for top-down modulation of visual cortex processing_ | Science 345: 660–665 | [10.1126/science.1254126](https://doi.org/10.1126/science.1254126) | 原始研究·长程反馈与 V1 VIP 回路 | 扣带皮层反馈可通过局部抑制/去抑制影响视觉响应；不能单独解释所有注意任务。 |
| (Cottam et al., 2013, J Neurosci) | Cottam, J. C. H., Smith, S. L. & Häusser, M. (2013) — _Target-Specific Effects of Somatostatin-Expressing Interneurons on Neocortical Visual Processing_ | J Neurosci 33: 19567–19578 | [10.1523/JNEUROSCI.2624-13.2013](https://doi.org/10.1523/JNEUROSCI.2624-13.2013) | 原始研究·抑制亚类靶点差异 | SST 对不同细胞的抑制效应不一致，VIP 回路净效应需依靶细胞和状态判断。 |
| (Walker et al., 2016, Nat Commun) | Walker, F. et al. (2016) — _Parvalbumin- and vasoactive intestinal polypeptide-expressing neocortical interneurons impose differential inhibition on Martinotti cells_ | Nat Commun 7: 13664 | [10.1038/ncomms13664](https://doi.org/10.1038/ncomms13664) | 原始研究·配对记录/短时突触塑性 | 所测 PV→SST 与 VIP→SST 的单位连接动力学不同；主要是小鼠桶状皮层 Martinotti 亚群。 |
| (Preuss et al., 2026, Commun Biol) | Preuss, F. et al. (2026) — _Cortical PV and VIP interneurons similarly influence SST neuron output despite distinct unitary properties_ | Commun Biol 9: 756 | [10.1038/s42003-026-10418-2](https://doi.org/10.1038/s42003-026-10418-2) | 原始研究·单位连接对 SST 放电输出 | 小鼠桶状皮层配对记录表明两类输入都能减少 SST 放电；不代表全脑同一空间计算。 |
| (Karnani et al., 2016, Neuron) | Karnani, M. M. et al. (2016) — _Cooperative Subnetworks of Molecularly Similar Interneurons in Mouse Neocortex_ | Neuron 90: 86–100 | [10.1016/j.neuron.2016.02.037](https://doi.org/10.1016/j.neuron.2016.02.037) | 原始研究·群体协同与电/化学连接 | VIP/SST 细胞同类群体能出现协同活跃；并非每个同类细胞都以强直接 [[TBF-BS/ZH/02_研究对象与尺度轴/分子与递质/GABA\|GABA]] 突触连接。 |
| (Karnani et al., 2016, J Neurosci) | Karnani, M. M. et al. (2016) — _Opening Holes in the Blanket of Inhibition: Localized Lateral Disinhibition by VIP Interneurons_ | J Neurosci 36: 3471–3480 | [10.1523/JNEUROSCI.3646-15.2016](https://doi.org/10.1523/JNEUROSCI.3646-15.2016) | 原始研究·在体单细胞双光子光遗传 | 局部 VIP 激活可产生空间限制的 SST 抑制；此处正向网络结果依空间和刺激条件。 |
| (Jackson et al., 2016, J Neurophysiol) | Jackson, J. et al. (2016) — _VIP+ interneurons control neocortical activity across brain states_ | J Neurophysiol 115: 3008–3017 | [10.1152/jn.01124.2015](https://doi.org/10.1152/jn.01124.2015) | 原始研究·脑状态变化/双光子成像 | VIP 活动与状态变化有关，也可影响静息/活动时网络；不同脑状态与操作时点必须分开。 |
| (Mesik et al., 2015, Front Neural Circuits) | Mesik, L. et al. (2015) — _Functional response properties of VIP-expressing inhibitory neurons in mouse visual and auditory cortex_ | Front Neural Circuits 9: 22 | [10.3389/fncir.2015.00022](https://doi.org/10.3389/fncir.2015.00022) | 原始研究·V1/A1 感觉生理 | 某些 VIP 视觉/听觉反应宽调谐，证明它们不是仅由“觉醒”驱动且对刺激毫无响应。 |
| (Ibrahim et al., 2016, Neuron) | Ibrahim, L. A. et al. (2016) — _Cross-Modality Sharpening of Visual Cortical Processing through Layer-1-Mediated Inhibition and Disinhibition_ | Neuron 89: 1031–1045 | [10.1016/j.neuron.2016.01.027](https://doi.org/10.1016/j.neuron.2016.01.027) | 原始研究·听觉→视觉皮层跨模态 | 听觉输入可抑制部分 V1 VIP 活动并改变视觉选择性；说明非所有长程输入都激活 VIP。 |
| (Millman et al., 2020, eLife) | Millman, D. J. et al. (2020) — _VIP interneurons in mouse primary visual cortex selectively enhance responses to weak but specific stimuli_ | eLife 9: e55130 | [10.7554/eLife.55130](https://doi.org/10.7554/eLife.55130) | 原始研究·视觉刺激/群体动力学模型 | 低对比度与特定运动方向下 VIP/SST 出现互补调谐，模型不等于逐突触因果重建。 |
| (Khan et al., 2018, Nat Neurosci) | Khan, A. G. et al. (2018) — _Distinct learning-induced changes in stimulus selectivity and interactions of GABAergic interneuron classes in visual cortex_ | Nat Neurosci 21: 851–859 | [10.1038/s41593-018-0143-z](https://doi.org/10.1038/s41593-018-0143-z) | 原始研究·学习中四类细胞同时成像 | 部分 PYR/PV/SST 选择性随学习增强，但群体 VIP 未呈同样变化；不能称 VIP 无功能。 |
| (Myers-Joseph et al., 2024, Neuron) | Myers-Joseph, D. et al. (2024) — _Disinhibition by VIP interneurons is orthogonal to cross-modal attentional modulation in primary visual cortex_ | Neuron 112: 628–645.e7 | [10.1016/j.neuron.2023.11.006](https://doi.org/10.1016/j.neuron.2023.11.006) | 原始研究·跨模态注意/全光学因果反例 | 在所测注意切换任务，注意效应与 VIP 操纵效应相互正交；反驳两者必然共用同一路线。 |
| (Kuchibhotla et al., 2017, Nat Neurosci) | Kuchibhotla, K. V. et al. (2017) — _Parallel processing by cortical inhibition enables context-dependent behavior_ | Nat Neurosci 20: 62–71 | [10.1038/nn.4436](https://doi.org/10.1038/nn.4436) | 原始研究·听觉任务/细胞成像与网络模型 | 任务情境可同时调动 PV/SST/VIP 与兴奋性细胞，单靠“全面去抑制”不能重现数据。 |
| (Kamigaki & Dan, 2017, Nat Neurosci) | Kamigaki, T. & Dan, Y. (2017) — _Delay activity of specific prefrontal interneuron subtypes modulates memory-guided behavior_ | Nat Neurosci 20: 854–863 | [10.1038/nn.4554](https://doi.org/10.1038/nn.4554) | 原始研究·前额叶任务期间定时干预 | 特定延迟选择任务下激活 VIP 改善表现；不意味着自然 VIP 活动对全部工作记忆必需。 |
| (Williams & Holtmaat, 2019, Neuron) | Williams, L. E. & Holtmaat, A. (2019) — _Higher-Order Thalamocortical Inputs Gate Synaptic Long-Term Potentiation via Disinhibition_ | Neuron 101: 91–102.e4 | [10.1016/j.neuron.2018.10.049](https://doi.org/10.1016/j.neuron.2018.10.049) | 原始研究·丘脑反馈/脑片 LTP | POm–VIP 参与特定 L2/3 皮层 LTP 门控；并非所有 LTP 依赖 VIP 的统一机制。 |
| (Askew et al., 2019, Synapse) | Askew, C. E. et al. (2019) — _Nicotine excites VIP interneurons to disinhibit pyramidal neurons in auditory cortex_ | Synapse 73: e22116 | [10.1002/syn.22116](https://doi.org/10.1002/syn.22116) | 原始研究·胆碱受体/脑片/化学遗传 | 尼古丁可直接激活 VIP 并改变间接/直接抑制；药理刺激不能等同于自然乙酰胆碱释放。 |
| (Krabbe et al., 2019, Nat Neurosci) | Krabbe, S. et al. (2019) — _Adaptive disinhibitory gating by VIP interneurons permits associative learning_ | Nat Neurosci 22: 1834–1843 | [10.1038/s41593-019-0508-y](https://doi.org/10.1038/s41593-019-0508-y) | 原始研究·基底外侧杏仁核恐惧学习 | 特定厌恶事件中的 VIP 去抑制对所测联想学习必要；并非所有恐惧/奖赏学习共识。 |
| (Turi et al., 2019, Neuron) | Turi, G. F. et al. (2019) — _Vasoactive Intestinal Polypeptide-Expressing Interneurons in the Hippocampus Support Goal-Oriented Spatial Learning_ | Neuron 101: 1150–1165.e8 | [10.1016/j.neuron.2019.01.009](https://doi.org/10.1016/j.neuron.2019.01.009) | 原始研究·CA1 纵向成像/光遗传 | 所测目标导向空间学习与 VIP 去抑制及群体重组有关；不等于全部位置细胞对 VIP 依赖。 |
| (Favila et al., 2025, Nat Commun) | Favila, N. et al. (2025) — _Heterogeneous plasticity of amygdala interneurons in associative learning and extinction_ | Nat Commun 16: 9926 | [10.1038/s41467-025-66122-y](https://doi.org/10.1038/s41467-025-66122-y) | 原始研究·杏仁核微型显微成像 | VIP 细胞响应外界显著事件、SST 还与内部状态关联；群体/细胞层学习重塑高度异质。 |
| (Dhanerawala et al., 2026, Curr Biol) | Dhanerawala, Z. et al. (2026) — _VIP+ interneuron control of the hippocampal cognitive map_ | Curr Biol 36: 4399–4414.e9 | [10.1016/j.cub.2026.07.050](https://doi.org/10.1016/j.cub.2026.07.050) | 原始研究·虚拟现实奖励位置变更/光遗传 | 所测 VIP 操作影响 CA1 奖励细胞及任务行为、未同样改变位置细胞数和位置解码；尚缺独立重复。 |
| (Iloun et al., 2026, J Physiol) | Iloun, P. et al. (2026) — _Sublayer- and pathway-specific control of CA1 input processing by VIP interneurons_ | J Physiol 604: 7890–7910 | [10.1113/JP291223](https://doi.org/10.1113/JP291223) | 原始研究·CA1 亚层/传入路径电生理 | VIP 可直接抑制锥体细胞，也能以路径/亚层依赖方式去抑制；不能简化为净激活。 |
| (Batista-Brito et al., 2017, Neuron) | Batista-Brito, R. et al. (2017) — _Developmental Dysfunction of VIP Interneurons Impairs Cortical Circuits_ | Neuron 95: 884–895.e9 | [10.1016/j.neuron.2017.07.034](https://doi.org/10.1016/j.neuron.2017.07.034) | 原始研究·VIP 特异 ErbB4 发育干预 | 小鼠特定发育期改变 VIP 生理与感觉回路，成熟后行为缺陷不应解读为细胞死亡或临床因果。 |
| (Goff et al., 2023, Cell Rep) | Goff, K. M. et al. (2023) — _VIP interneuron impairment promotes in vivo circuit dysfunction and autism-related behaviors in Dravet syndrome_ | Cell Rep 42: 112628 | [10.1016/j.celrep.2023.112628](https://doi.org/10.1016/j.celrep.2023.112628) | 原始研究·Scn1a [[TBF-BS/ZH/02_研究对象与尺度轴/研究对象与模型系统/小鼠模型\|小鼠模型]]/细胞特异干预 | VIP 细胞选择性 Scn1a 缺失出现部分 ASD 相关行为但非完整癫痫表型；不能外推患者致病唯一原因。 |
| (Simacek et al., 2025, Acta Physiol) | Simacek, C. A. et al. (2025) — _Postnatal development of vasoactive intestinal polypeptide-expressing GABAergic interneurons in mouse somatosensory cortex_ | Acta Physiol 241: e14265 | [10.1111/apha.14265](https://doi.org/10.1111/apha.14265) | 原始研究·出生后膜电与突触输入发育 | 小鼠 vS1 的 VIP 细胞膜特性与兴抑输入随年龄变化；不同发育期的 E/I 定义不能任意跨实验比较。 |
| (Dellal et al., 2025, bioRxiv) | Dellal, S. et al. (2025) — _Inhibitory and disinhibitory VIP IN-mediated circuits in neocortex_ | bioRxiv 2025.02.26.640383 (v2) | [10.1101/2025.02.26.640383](https://doi.org/10.1101/2025.02.26.640383) | 预印本·未经过期刊同行评议 | 小鼠 vS1 VIP/CR、VIP/CCK 等交叉标记分群提示存在直接抑制型与去抑制型；暂不能视为同行评议共识。 |

- **资料范围：** 经典研究、原创实验、跨方法证据、反例与 2025–2026 年的新近正式发表研究均已在参考表中逐条归档；另保留一篇 **bioRxiv 未同行评议预印本**，不纳入正式实验结论的同等级证据。未发现足以支持“VIP激活在所有脑区恒定提高锥体放电”的普遍因果证据。
