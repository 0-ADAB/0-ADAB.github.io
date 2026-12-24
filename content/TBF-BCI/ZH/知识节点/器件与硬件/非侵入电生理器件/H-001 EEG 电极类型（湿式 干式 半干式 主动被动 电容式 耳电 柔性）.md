---
publish: true
type: hardware
title: "EEG 电极类型（湿式/干式/半干式/主动被动/电容式/耳电/柔性）"
description: "EEG 电极三条正交分类轴：接触介质（湿式/干式/半干式/电容式非接触）、信号调理拓扑（主动/被动）、形态与佩戴位置（刚性帽式/柔性可穿戴/耳内）；给出各类型的界面阻抗、结构与材料、接口条件、成本与长期佩戴限制，并区分实测值与厂商标称值。"
aliases: ["EEG 电极", "脑电电极", "干电极", "湿电极"]
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# EEG 电极类型（湿式/干式/半干式/主动被动/电容式/耳电/柔性）

> **一句话定义：** EEG 电极是脑电采集链最前端的换能器件，把头皮处的离子性电位变化转换为可被放大器读取的电子信号；按接触介质可分为湿式、干式、半干式与电容式非接触四类，按信号调理拓扑可分为主动与被动，按形态与佩戴位置又可分为常规刚性电极、柔性可穿戴电极与耳部电极 (Liu et al., 2023, Biosensors; Lopez-Gordo et al., 2014, Sensors)。

## 快速理解

本页的七个对象不是同一层级的并列项，而是三条互相正交的分类轴叠在一起：**接触介质**（湿式、干式、半干式、电容式非接触）、**信号调理拓扑**（主动／被动）、**形态与佩戴位置**（刚性帽式、柔性可穿戴、耳内）。同一支电极可以同时是「干式 + 主动 + 柔性」，因此不能把某一节的结论当作另一节的替代。阅读时应先确定讨论的是哪条轴上的差异，再比较参数。

三条轴背后是同一个权衡：**界面阻抗与稳定性** 对 **佩戴准备成本与长期可接受性**。湿式电极靠电解质建立离子通路，界面阻抗最低、低频最稳，代价是涂胶、清洗与皮肤刺激；干式与非接触电极免去凝胶，但界面阻抗升高数个量级，对前端的输入阻抗与共模抑制提出更高要求（相关电路侧内容见 [[TBF-BCI/ZH/知识节点/器件与硬件/信号链与植入封装/H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）|H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）]]）。主动电极之所以在多数干电极系统中成为默认选择，原因不是接触更好，而是把高阻抗节点在头端就降到欧姆级，使电缆运动、接插件噪声与阻抗失配不再主导误差 (Laszlo et al., 2014, J Neurosci Methods)。

各节的数值多来自单一研究或单一厂商条件，跨节直接比较阻抗、噪声或佩戴时长并不成立；涉及比较时本页均注明测量条件与数值性质（实测／设计取值／厂商标称／公式推算）。

## 湿式 EEG 电极

**器件界定与功能。** 湿式 EEG 电极指在金属电极与头皮之间加入导电凝胶、导电膏或盐水棉等电解质、以离子导电通路连通皮肤与电极的接触式电极 (Vidhya et al., 2023, Biosensors)。因电解质提供可逆界面反应，此类电极属非极化（non-polarizable）电极，与金属直接接触皮肤的干电极、靠微量含水材料缓释的半干电极以及按信号调理划分的主动／被动电极均不同（后者见本页相应各节）(Liu et al., 2023, Biosensors)。适用场景：临床常规 EEG、ERP 与睡眠研究，以及 128 导联级高密度记录等要求低阻抗、高信噪比的场合 (Ferree et al., 2001, Clin Neurophysiol; Ng et al., 2022, Sensors)。

**物理结构与工作原理。** 主流形态为杯形（cup）与盘形（disc）：杯电极以烧结 Ag/AgCl 或银、锡、金等金属制成浅杯，杯内填凝胶或膏；盘电极多为一次性 Ag/AgCl 圆片，经导电膏与皮肤耦合 (Tallgren et al., 2005, Clin Neurophysiol; Liu et al., 2023, Biosensors)。界面进行 AgCl + e⁻ ⇌ Ag + Cl⁻ 的可逆反应，把离子电流转为电子电流；电荷分层形成的双电层以电容 C\_DL 与漏电阻 R\_CT 并联表示，再与电解质串联电阻、角质层电容共同构成等效电路，界面电位差即半电池电位 (Vidhya et al., 2023, Biosensors)；该电位的标准值为 +0.222 V（vs. NHE，25 °C）(BASi, 未标注日期, Reference Electrodes)。反应可逆、交换电流大，故 Ag/AgCl 极化很小，而铂、不锈钢等则出现明显极化与基线漂移 (Tallgren et al., 2005, Clin Neurophysiol)。盐桥电极在电极与皮肤间串一段琼脂糖盐水柱，早期帽式设计用 2% 琼脂糖加 5% NaCl，15 个电极约 100 g (Ohsawa & Mikawa, 1992, No To Shinkei)。

**关键技术规格与性能。**

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 电极—皮肤阻抗（凝胶后） | 5–10 kΩ；涂胶前 150–200 kΩ | 归纳值 | 综述转述 | (Lopez-Gordo et al., 2014, Sensors) |
| 湿电极阻抗门槛 | <5 kΩ | 商用 EEG 产品要求 | 行业要求（综述转述） | (Liu et al., 2023, Biosensors) |
| 磨砂膏去角质后阻抗 | <20 kΩ | 磨砂膏去角质 | 综述转述 | (Liu et al., 2023, Biosensors) |
| 阻抗对信号幅度的影响 | <10 kΩ 与 40 kΩ 各频段无显著差异 | 磨皮与未磨皮对照 | 单一研究实测 | (Ferree et al., 2001, Clin Neurophysiol) |
| 频段阻抗排序 | 低频段湿电极最低、高频段阻抗最高 | 0.1 Hz–10 kHz EIS | 单一研究实测 | (Yang et al., 2022, ACS Omega) |
| 凝胶帽单电极阻抗达标率 | 90% 电极 <30 kΩ | 烧结 Ag/AgCl，ANT Neuro | 多中心实测 | (Ng et al., 2022, Sensors) |
| 表面电极噪声 | 1–20 µVrms（受试者间） | 与凝胶和皮肤性质相关 | 单一研究实测 | (Huigen et al., 2002, Med Biol Eng Comput) |
| 半电池电位 | +0.222 V vs. NHE（25 °C） | Ag/AgCl 标准值 | 手册理论值 | (BASi, 未标注日期, Reference Electrodes) |

阻抗随频率下降，低频段最优而高频段不如干电极 (Yang et al., 2022, ACS Omega)。阻抗对幅度的影响有限：磨皮后 <10 kΩ 与未磨皮 40 kΩ 相比，各 EEG 频段幅度无显著变化，60 Hz 也几乎不随阻抗失配而变 (Ferree et al., 2001, Clin Neurophysiol)。噪声主要源于电解质—皮肤界面而非金属界面，并与接触面积平方根成反比 (Huigen et al., 2002, Med Biol Eng Comput)。

**接口与使用条件。** 佩戴流程为酒精清洁、磨砂膏去角质破坏外层死皮细胞，再由注射器经毛发间隙注入导电膏 (Kappenman & Luck, 2010, Psychophysiology; Ng et al., 2022, Sensors)；阻抗惯用 10 Hz 小电流测量 (Kappenman & Luck, 2010, Psychophysiology)。凝胶帽准备耗时 32.3 ± 13.8 min，显著长于干式多针帽的 12.4 ± 6.5 min (Ng et al., 2022, Sensors)，事后需清洗头发与电极。成本：可重复使用杯电极采购 $US3.25/次、再处理 $US5.57/次，一次性杯电极 \$US18.50/次（2016 年美元，美国四家医院口径）(Sohrt et al., 2018, Pharmacoecon Open)。

**安全性、可靠性与适用限制。** 主要失效模式是凝胶干涸：湿电极因导电膏快速风干通常无法记录超过数小时 (Xue et al., 2023, Microsyst Nanoeng)，脱水后信号质量下降 (Vidhya et al., 2023, Biosensors)；可重复使用的金属电极还会因磨损改变特性 (Tallgren et al., 2005, Clin Neurophysiol)。磨皮破坏皮肤屏障，电极可能接触血液制品，须灭菌而非仅消毒 (Ferree et al., 2001, Clin Neurophysiol)。导电膏过量会渗漏成低阻抗桥，使相邻电极 ERP 人为相似、扭曲地形图 (Tenke & Kayser, 2001, Clin Neurophysiol)。Ag/AgCl 电极可引起局部刺激或瘙痒 (Vidhya et al., 2023, Biosensors)；高阻抗位点低频噪声升高、统计功效下降，并放大头皮皮肤电位的慢漂移 (Kappenman & Luck, 2010, Psychophysiology)。长时程稳定性与受试者不适使其不适合长期监测 (Lopez-Gordo et al., 2014, Sensors)。

## 干式 EEG 电极

**器件界定与功能。** 干式 EEG 电极指与头皮之间不用导电凝胶或液体电解质、直接接触皮肤的电极；Searle 与 Kirkup 把"以良性金属直接接触皮肤、界面无电解质"者归为此类，并区别于介电层电容耦合的绝缘电极 (Searle & Kirkup, 2000, Physiol Meas)。按接触方式分为微针（microneedle）穿透角质层型、柱状／爪状多针（prong/multipin）经发型与平面刚性或柔性干电极 (Lopez-Gordo et al., 2014, Sensors)。其功能是不做皮肤准备即建立可重复的电极—皮肤界面；与湿式的电化学差异见本页湿式电极节。适用场景：快速部署、不便洗头者、长时间或居家记录的可穿戴 EEG 与 BCI 头戴设备 (Li et al., 2022, Nano-Micro Lett)。

**物理结构与工作原理。** 触点多为不锈钢、镀金金属或银涂层弹性体等柔性触点 (Searle & Kirkup, 2000, Physiol Meas; Lopez-Gordo et al., 2014, Sensors)。微针阵列常以硅或聚酰亚胺为基底并复合金属与 PEDOT:PSS 层，如长 400 μm、底径 200 μm、针尖 <10 μm 的锥形阵列，基底厚 <50 μm (Li et al., 2022, Nano-Micro Lett)。经发型用多根弹簧探针：端部为半径 1.3 mm 镀金球头，20 g 预载起缓冲作用，薄铜基底直径 13 mm (Liao et al., 2011, Sensors)。未穿透角质层时界面无电解质，信号须以位移电流穿过角质层，故呈容性、阻抗高，毛发进一步减小有效接触面积 (Liao et al., 2011, Sensors)。微针跨过角质层后，界面阻抗转由离子—电子转换界面双电层的耦合电容主导，故常在金属表面修饰导电聚合物 (Li et al., 2022, Nano-Micro Lett)。

**关键技术规格与性能。** 据综述归纳，未用凝胶时电极—皮肤阻抗为 150–200 kΩ，用凝胶后降到 5–10 kΩ，湿电极通常要求低于 20 kΩ (Lopez-Gordo et al., 2014, Sensors)。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 平面干电极阻抗 | 10–100 kΩ | 无毛发部位 | 厂商标称（综述转引） | (Lopez-Gordo et al., 2014, Sensors) |
| 柔性干电极阻抗 | 100–2000 kΩ | 有毛发部位，限用至多 30 次 | 厂商标称（综述转引） | (Lopez-Gordo et al., 2014, Sensors) |
| 微针阵列归一化阻抗 | 0.98 kΩ·cm² @1 kHz；1.50 kΩ·cm² @10 Hz | 400 μm 聚酰亚胺微针，n=20 对 | 单一研究实测 | (Li et al., 2022, Nano-Micro Lett) |
| 经发型弹簧探针阻抗 | 与含凝胶湿电极相近，有毛发位点可更低 | 17 探针，0.5–1 kHz 阻抗谱 | 单一研究实测 | (Liao et al., 2011, Sensors) |
| 3 h 阻抗漂移 | 4–14 kΩ | 17 探针，6 名受试者 | 单一研究实测 | (Liao et al., 2011, Sensors) |
| 干／湿信噪比差 | MMN 的 SNR 显著更低，t(22)=2.26, p=0.034 | 33 人交叉设计，64 导 multipin | 单一研究实测 | (Ehrhardt et al., 2024, Front Neurosci) |

阻抗不稳定的来源是接触状态：按压力不足或毛发致接触面积减小时升高，出汗使皮肤电阻下降而降低 (Liao et al., 2011, Sensors; Li et al., 2022, Nano-Micro Lett)。该对比为 33 名健康受试者、顺序平衡交叉、64 导设计，MMN 两种系统均可检出，但干电极低估其幅值、峰潜伏期与 theta 功率，剔除通道与试次显著更多 (Ehrhardt et al., 2024, Front Neurosci)。运动伪迹初期显著高于湿电极，随后下降 (Searle & Kirkup, 2000, Physiol Meas)。

**接口与使用条件。** 干电极不需皮肤准备与导电膏，准备时间从湿电极商业系统的 30 min 以上降至数分钟，但帽体须维持按压力，毛发密处接触更差 (Li et al., 2022, Nano-Micro Lett; Liao et al., 2011, Sensors)。微针型可承受 100 次穿刺不断裂，作者主张一次性使用，复用须清洁消毒 (Li et al., 2022, Nano-Micro Lett)。成本：微针阵列单只成本可低至 0.35 美元（作者自报估算），平面与经发型电极帽为可复用硬件，本轮未检索到公开报价 (Li et al., 2022, Nano-Micro Lett)。

**安全性、可靠性与适用限制。** 微针穿刺只引起轻微刺痛，穿刺痕数小时内自行消退，数千只电极用于人体未见炎症或过敏（均为作者自报） (Li et al., 2022, Nano-Micro Lett)；但微观结构易断裂，碎片可致感染与阻抗失配 (Lopez-Gordo et al., 2014, Sensors)。3 h 内干电极阻抗漂移小于湿电极 (Liao et al., 2011, Sensors)，长时间佩戴出汗仍改变界面状态 (Li et al., 2022, Nano-Micro Lett)。按压力所致疼痛与压痕的定量关系、微针疼痛量表评分，本轮未检索到可核验来源。

## 半干式 EEG 电极

**器件界定与功能。** 半干式（semi-dry / quasi-dry）电极指仅需极少量电解液、或头端自带含水材料（水凝胶、多孔陶瓷、海绵）即可建立头皮离子通路的电极，液量介于湿式导电膏与干式零液体之间；据综述可采集与湿电极可比的 EEG，佩戴便捷性接近干电极 (Li et al., 2020, J Neural Eng)。该词命名并不统一，semi-dry、quasi-dry、water-based、moisture electrode 所指结构差异很大，跨研究只能描述性比较 (Liu et al., 2023, Biosensors)；商用产品用法亦不一致，本轮未检索到统一定义或标准。适用场景：长时间可穿戴记录、居家与移动、多毛区快速部署的 BCI。

**物理结构与工作原理。** 常见三类：多孔储液层，陶瓷柱、导电海绵或超多孔水凝胶吸附含盐电解液并微孔缓渗 (Liu et al., 2023, Biosensors)；水凝胶界面层，银纳米线/聚乙烯醇水凝胶复合进三聚氰胺海绵，电解液连续缓释、省去储液结构 (Liu et al., 2022, Research)；Ag/AgCl 扣加含盐水凝胶体，3D 打印半圆模具成型、预聚液经圆形支架小孔灌入固化，加甘油保湿并以 0.75 mol/L KCl 调离子浓度 (Wang et al., 2025, Microsyst Nanoeng)。共同机制是水相离子导电加 Ag/AgCl 离子—电子转换 (Wang et al., 2025, Microsyst Nanoeng)；「微针 + 微量凝胶」路线本轮未检索到可核验实测文献。

**关键技术规格与性能。**

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 电极—皮肤阻抗（人手臂，Nyquist 拟合） | 湿 <800 Ω；半干 ~1.5 kΩ；干 ~80 kΩ | 三类电极同条件对照 | 单一研究实测 | (Yang et al., 2022, ACS Omega) |
| 多毛区头皮阻抗（润湿后） | 10–15 kΩ | AgPHMS 海绵水凝胶 | 单一研究实测 | (Liu et al., 2022, Research) |
| 阻抗稳定性 | 3 h 内 8–14 kΩ；10 h 时 P7/P8 为 6–8.5 kΩ | AgPHMS，10 h 记录 | 单一研究实测 | (Liu et al., 2022, Research) |
| 电极—皮肤接触阻抗 | 12 h 均值 <400 Ω | PNAGA/HACC 水凝胶，离体猪皮四电极法 | 单一研究离体实测 | (Wang et al., 2025, Microsyst Nanoeng) |
| 在体头皮阻抗（12 h） | <100 kΩ | PNAGA/HACC，人体 | 单一研究在体实测 | (Wang et al., 2025, Microsyst Nanoeng) |
| 与湿电极相关性 | >90%；98.2±2.1%（quasi-dry） | 多研究汇总 | 综述转述他人结果 | (Liu et al., 2023, Biosensors) |
| N170 信噪比 | 20.02 dB，与湿电极相当 | PNAGA/HACC | 单一研究实测 | (Wang et al., 2025, Microsyst Nanoeng) |

半干阻抗总体高于湿电极（后者常见 <5 kΩ）(Wang et al., 2025, Microsyst Nanoeng)，而远低于干电极，界面谱形与湿电极相似、无额外电荷转移电阻 (Yang et al., 2022, ACS Omega)；失水是本类的核心变量——同一研究中湿电极因失水在 7–8 h 后即无法检出信号，而水凝胶半干电极的头皮阻抗在 12 h 内保持 <100 kΩ (Wang et al., 2025, Microsyst Nanoeng)。

**接口与使用条件。** 多为标准 Ag/AgCl 按扣与放大器导联相连 (Wang et al., 2025, Microsyst Nanoeng)，高输入阻抗分压关系见本页「湿式电极」节。不需刮角质或涂膏，多毛区可直接压入，免洗头发，只需补液或换凝胶；补液分两代，早期人工补加生理盐水，后续靠凝胶自动缓释 (Li et al., 2020, J Neural Eng)。成本：本轮未检索到可核验量级，仅有定性表述称省去储液结构可降低装配成本 (Liu et al., 2022, Research)。

**安全性、可靠性与适用限制。** 水凝胶电极具抗菌性并通过细胞毒性与皮肤刺激测试，每天佩戴 2 h、连续 21 天的 N170 实验后仍可稳定记录 (Wang et al., 2025, Microsyst Nanoeng)。主要失效模式是失水，可核验窗口为 10 h 内阻抗 5–15 kΩ (Liu et al., 2022, Research)、12 h 内稳定 (Wang et al., 2025, Microsyst Nanoeng)，更长时程本轮未检索到。与湿式比，无大量凝胶黏结毛发、舒适且免清洗，但阻抗更高；与干式比，阻抗低一个量级以上、初始稳定性更好，但需维护含水耗材 (Li et al., 2020, J Neural Eng)。运动下柔性多层半干电极相关性降至 90.65%，实测多来自少数课题组、缺独立复现 (Liu et al., 2023, Biosensors)。

## 主动与被动 EEG 电极

**器件界定与功能。** 本节按信号调理拓扑而非接触介质分类。被动电极仅把头皮电位经界面引出，输出阻抗即电极-皮肤阻抗（1 kΩ–1 MΩ @50 Hz）(Metting van Rijn et al., 1990, Med Biol Eng Comput)，靠后级放大器高输入阻抗承接；主动电极在头端集成缓冲或阻抗变换（源极跟随器、单位增益缓冲、FET/运放），把高阻抗节点就地转为低阻抗输出，标称输出阻抗可低于 1 Ω (BioSemi, 未标注日期, Active Electrode FAQ)。该维度与湿式/干式正交，任何接触类型皆可做主动或被动版本 (Mathewson et al., 2017, Psychophysiology)。适用场景：主动电极用于高密度、干电极与可穿戴低噪声场合；被动电极用于凝胶湿电极＋短导线＋高输入阻抗放大器。

**物理结构与工作原理。** 被动电极为电极体＋引线，屏蔽靠同轴电缆屏蔽层接地；驱屏蔽（guarding）改由内芯信号驱动屏蔽层，等效电缆电容可降约两个数量级，代价是每输入加一个驱动放大器，且该正反馈环在特定电极阻抗与杂散电容组合下可能失稳 (Metting van Rijn et al., 1990, Med Biol Eng Comput)。主动头端有两类：单晶体管源极跟随器，两线即可（信号与电源共用同轴），同功耗下噪声远低于运放 (Degen et al., 2007, IEEE TBME)；运放缓冲的 40 dB 增益版本亦仅需两线、其一兼作屏蔽 (Degen & Jäckel, 2006, IEEE TBME)。早期低成本实现为 11 mm 陶瓷基板、背面印金作电极面 (Metting van Rijn et al., 1996, EMBC)。

**关键技术规格与性能。** 干扰电压正比于节点阻抗及其相对失配：平均 10 nA p-p 耦合电流、20 kΩ [[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/电极阻抗|电极阻抗]]、50% 失配即产生约 200 µV p-p 干扰，可接受量仅 1–10 µV p-p (Metting van Rijn et al., 1990, Med Biol Eng Comput)，故被动方案要求放大器共模输入阻抗 >100 MΩ、CMRR >80 dB @50 Hz (Metting van Rijn et al., 1991, Med Biol Eng Comput)。主动电极把节点降到 Ω 级并提高 CMRR，代价是缓冲器本底与 1/f 噪声 (Shad et al., 2020, IEEE Sensors J)。同一放大器下被动电极仅在极低阻抗时最优，阻抗 >2 kΩ 即劣于主动 (Laszlo et al., 2014, J Neurosci Methods)；主动干电极在极高阻抗下单试次噪声显著升高、统计效力下降 (Mathewson et al., 2017, Psychophysiology)。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 主动电极输出阻抗 | < 1 Ω | BioSemi 主动电极 | 厂商标称 | (BioSemi, 未标注日期, Active Electrode FAQ) |
| 主动电极输入阻抗 | 300 MΩ @50 Hz（10¹² Ω ∥ 11 pF） | BioSemi ActiveTwo | 厂商规格 | (BioSemi, 未标注日期, ActiveTwo 规格) |
| 总输入噪声 | 0.8 µVrms（5 µVpk-pk） | ActiveTwo，Ze<10 kΩ，全带宽（2048 Hz 档） | 厂商规格 | (BioSemi, 未标注日期, ActiveTwo 规格) |
| 1/f 噪声 | 2 µVpk-pk，0.1–10 Hz | ActiveTwo，Ze<100 kΩ | 厂商规格 | (BioSemi, 未标注日期, ActiveTwo 规格) |
| 输入偏置电流 | < 100 pA/通道 | ActiveTwo | 厂商规格 | (BioSemi, 未标注日期, ActiveTwo 规格) |
| CMRR | > 90 dB @50 Hz | ActiveTwo | 厂商规格 | (BioSemi, 未标注日期, ActiveTwo 规格) |
| 电极噪声（含电极） | < 2 µVpp，0.1–35 Hz；输入阻抗 >200 MΩ | actiCAP slim/snap | 厂商标称 | (Brain Products, 未标注日期, actiCAP slim/snap 规格) |
| 增益与 CMRR | 增益 40 dB；CMRR 78 dB（无 DRL） | 两线放大电极原型 | 单一研究实测 | (Degen & Jäckel, 2006, IEEE TBME) |
| 干电极接触阻抗 | 18.62 kΩ@1 Hz（无发区）／122.15 kΩ@1 Hz（有发区） | 爪形干电极，未加主动电路 | 单一研究实测 | (Wang et al., 2024, Bioengineering) |
| 电缆摆动致 SNR 降幅 | 约 10% | ActiveTwo，六足平台位移 4 cm | 单一研究实测 | (Symeonidou et al., 2018, Sensors) |

**接口与使用条件。** 主动电极必须供电，走线为两线（信号＋电源共用同轴）、三线或四线，成组引出可减少接插件，ActiveTwo 每 32 枚电极一个接插件 (BioSemi, 未标注日期, Active Electrode FAQ)；actiCAP slim 厚 6 mm、8–160 通道、以 LED 指示阻抗 (Brain Products, 未标注日期, actiCAP slim/snap 规格)。被动电极沿用同轴屏蔽与独立引线，阻抗须与放大器输入阻抗相容 (Shad et al., 2020, IEEE Sensors J)；界面电化学见本页电极-皮肤界面一节。成本：主动电极另需缓冲电路与供电走线，1996 年原型按大批量计约 US\$10/枚 (Metting van Rijn et al., 1996, EMBC)，成品系统整机价格未检索到可核验来源。

**安全性、可靠性与适用限制。** 主动电极是单点失效结构：缓冲器损坏即整通道失效，供电噪声直接耦合入信号，电极间增益失配限制可达 CMRR，故需失调消除防饱和（原型 ±250 mV）(Degen & Jäckel, 2006, IEEE TBME)。供电隔离以患者漏电流衡量，ActiveTwo 标称正常 <1 µA rms、单故障 <50 µArms (BioSemi, 未标注日期, ActiveTwo 规格)。被动电极的上限在高阻抗源＋长导线时显现；走线处理得当时移动任务中两类系统质量无显著差异 (Scanlon et al., 2021, Eur J Neurosci)，低密度干电极则只有主动设计能部分抑制运动伪迹 (Yang & Lin, 2023, IEEE TNSRE)。主动系统仍不能消除电缆摆动，实测 SNR 降约 10% (Symeonidou et al., 2018, Sensors)。长期失效率公开数据本轮未检索到。

## 电容式非接触 EEG 电极

**器件界定与功能。** 电容式非接触电极指不与皮肤形成电化学接触、也不要求机械贴合的 EEG 电极，信号经「导体极板—绝缘介质—皮肤」的电容耦合取得，文献中亦称 capacitive / non-contact / dry non-contact electrode(Liu et al., 2023, Biosensors)。与绝缘干电极的边界是：后者仍贴合皮肤、保留机械接触，仅以绝缘层替代导电膏；非接触电极则同时去掉电化学与机械接触(Klaić et al., 2026, Sensors)。耦合以电容而非电导为主，是其与电阻性电极差异的来源。适用场景：免皮肤准备、免凝胶的快速佩戴，以及隔毛发或薄织物的穿戴式 EEG 与长时监测(Liu et al., 2023, Biosensors)。

**物理结构与工作原理。** 电极由导体极板与界面绝缘层构成，绝缘层可为织物、氧化物、陶瓷、塑料或有机材料，通常直接接触皮肤；毛发层、棉织物或 PCB 本身亦可充当该介质(Lee et al., 2019, Sensors)。传导机制为位移电流 i\_dis=C\_c·dv\_c/dt+v\_c·dC\_c/dt，第一项承载生理信号，第二项即电极与皮肤间距离或覆盖状态改变引入的伪迹(Klaić et al., 2026, Sensors)。平行板近似 C\_c=ε0·εr·A/d，介质厚度与介电常数决定耦合电容(Klaić et al., 2026, Sensors)。因 C\_c 仅数 pF 至数百 pF，前端须用超高输入阻抗缓冲：自举电压跟随器配 driven shield 有源屏蔽，选用 10 TΩ 级输入阻抗、fA 级偏置电流的运放(Nakamura et al., 2020, Sensors)。介质损耗以 tanδ=1/(ω·R\_c·C\_c) 表征，等效为并联泄漏电阻(Klaić et al., 2026, Sensors)。

**关键技术规格与性能。**

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 耦合电容 C\_c | 数十至数百 pF | 非接触生物电电极的量级归纳 | 综述性归纳 | (Chen et al., 2020, Sensors) |
| 耦合电容 C\_c | 数 pF 量级，配 >1 TΩ 前端 | 电容式心电电极 | 综述性说明 | (Serteyn et al., 2015, IEEE TBME) |
| 耦合电容 C\_c | 1.0 pF | 非接触心电前端的分析取值 | 设计取值 | (Nakamura et al., 2020, Sensors) |
| 高通截止 f\_RS | 0.16 Hz | C\_c=1.0 pF，自举电阻网络 | 按论文公式推算 | (Nakamura et al., 2020, Sensors) |
| 等效串联阻抗 |Z| | ≈1.6×10⁹ Ω @100 Hz；≈1.6×10¹¹ Ω @1 Hz | 由 |Z|=1/(2πf·C\_c)、C\_c=1 pF 计算 | 公式推算，非实测 | (Nakamura et al., 2020, Sensors) |
| 共模抑制 | CMRR\_ch=1/(2α) | 电荷放大器，α 为两路耦合电容相对失配 | 理论式 | (Peng et al., 2013, EMBC) |

C\_c 与输入阻抗 R\_in 构成高通，f\_c=1/(2π·R\_in·(C\_c∥C\_in))，故 R\_in 须达 GΩ–TΩ 量级才能把截止压到 1 Hz 以下（按上表参数推算）。共模抑制的脆弱点在界面失配而非放大器：两路耦合电容的皮法级差异即可显著压低 CMRR，远重于接触电极的千欧级失配(Chen et al., 2020, Sensors)；相对运动可使失配系数 α 超过 50%(Peng et al., 2013, EMBC)。介质吸收、1/f 噪声与输入偏置电流所致长时噪声与漂移，本轮未检索到针对 EEG 电容电极的定量实测。

**接口与使用条件。** 无需皮肤准备，不用导电膏或凝胶；可隔约 1.70 mm 厚衣物取得心电信号(Nakamura et al., 2020, Sensors)。界面为电容性，对间隙与压力变化敏感，dC\_c/dt 直接转化为伪迹(Klaić et al., 2026, Sensors)，佩戴须保证电极相对头皮稳定、避免反复位移。共模干扰需 DRL／接地参考与有源屏蔽配合，且输入阻抗越高对工频及杂散越敏感(Nakamura et al., 2020, Sensors)。成本：本轮未检索到可核验报价；成本驱动项是 10 TΩ 级输入阻抗、fA 级偏置电流的前端器件与屏蔽结构(Nakamura et al., 2020, Sensors)，电路复杂度高于常规方案。

**安全性、可靠性与适用限制。** 无电化学界面与凝胶，被归为舒适度最高的两类干电极之一(Liu et al., 2023, Biosensors)。主要限制是 AC 耦合的增益衰减与相位漂移(Lee et al., 2019, Sensors)，以及运动与间隙变化造成的基线漂移(Klaić et al., 2026, Sensors)；综述把对环境条件、环境噪声、位移与周围物体移动的敏感性列为其普及受限的主因(Klaić et al., 2026, Sensors)。长时漂移量级与皮肤反应发生率，本轮未检索到独立实测。

## 耳脑电电极

**器件界定与功能。** 耳脑电电极（ear-EEG）指置于耳廓、耳甲腔与耳道内的脑电记录电极，其与头部参考间的电位差可反映部分脑电活动，因佩戴隐蔽、位置由耳模几何锁定而适合长期可穿戴监测 (Looney et al., 2012, IEEE Pulse)。与头皮 EEG 电极的区别仅在位置、通道数与覆盖范围，界面原理一致 (Mikkelsen et al., 2015, Front Neurosci)。适用场景：睡眠分期、听觉注意解码（AAD）、癫痫与嗜睡的长期动态监测、可穿戴 BCI (Yan & Xu, 2026, Micromachines)。

**物理结构与工作原理。** 主流形态是耳模式（earpiece）：取耳印模三维扫描，经 CAD 与 3D 打印制成贴合耳道与耳甲腔的塞体，电极嵌于塞体表面接触皮肤 (Kappel et al., 2019, Front Neurosci)。材料有湿电极（导电膏、凝胶）与干电极（Ti/IrO₂、镀银聚碳酸酯、银镀尼龙等），干电极免涂膏可复用但阻抗更高、更易受运动影响 (Yan & Xu, 2026, Micromachines)。电极沿用 Kidmose 命名：E\_x\_A 在耳甲腔最深处、E\_x\_B 最靠耳道口，E\_x\_G/E\_x\_I/E\_x\_K 位于耳道内不同方位，E\_x\_D 为耳垂 (Mikkelsen et al., 2015, Front Neurosci)。参考与地常置耳甲腔，混合布局（耳道内记录＋乳突或耳后参考）优于全耳内布局 (Yan & Xu, 2026, Micromachines)。每只耳塞通道数普遍少于 8 个 (Yan & Xu, 2026, Micromachines)。塞体内导线引出至外部放大器，源到电极的传递关系可由纳入耳廓与耳道解剖的正演模型描述 (Kappel et al., 2019, Front Neurosci)。

**关键技术规格与性能。** 耳部脑电幅度显著低于头皮，综述给出的量级为低 10–20 dB 而 SNR 大致可比 (Yan & Xu, 2026, Micromachines)。采用同一 Cz 参考时，耳电极与头皮电极同步记录的 ERP 波形相关达 0.96 ± 0.03，差异主要来自参考与位置 (Mikkelsen et al., 2015, Front Neurosci)。咀嚼与下颌紧咬伪迹同时污染头皮与耳部，耳部 SNR 恶化更大、gamma 频段最重；眨眼伪迹对耳电极未达统计显著 (Kappel et al., 2017, Biomed Eng Online)，这是主要噪声瓶颈，但 alpha 与 40 Hz ASSR 等频域指标仍可稳定检出 (Mikkelsen et al., 2015, Front Neurosci)。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 幅度相对头皮衰减 | 低 10–20 dB | 耳内 vs 头皮 | 综述结论 | (Yan & Xu, 2026, Micromachines) |
| 干电极接触阻抗 | 约 7–133 kΩ | 耳道干电极 | 综述汇总（跨研究） | (Yan & Xu, 2026, Micromachines) |
| 湿电极接触阻抗 | < 10 kΩ | Ag/AgCl 导电膏 | 综述汇总（跨研究） | (Yan & Xu, 2026, Micromachines) |
| 耳电极-头皮 ERP 相关 | 0.96 ± 0.03 | 定制耳模，Cz 参考，44 试次 | 单一研究实测 | (Mikkelsen et al., 2015, Front Neurosci) |
| 同耳通道间相关 | 0.80 | 定制耳模，7200 刺激 | 单一研究实测 | (Mikkelsen et al., 2015, Front Neurosci) |

**接口与使用条件。** 佩戴前须用乙醇与磨砂膏清洁耳道，插入后逐枚测阻抗，超过 10 kΩ 即重新清洁；电极经引线接 g.tec USBamp 一类科研放大器，湿电极涂 Ten20 膏、耳甲腔补 GAMMAgel (Mikkelsen et al., 2015, Front Neurosci)。耳道皮肤薄、无毛发、位置由耳模锁定，阻抗与位置在多次佩戴间重复性好，为主要工程优势 (Yan & Xu, 2026, Micromachines)。成本：个体化耳模需取印模并三维打印，属定制件，量级显著高于通用湿电极，具体金额未检索到可核验来源。

**安全性、可靠性与适用限制。** 主要失效模式是接触退化与机械压迫：长期佩戴时汗液与温变使塞体形变，持续压迫致耳道皮肤肿胀，需控制插入深度以免损伤鼓膜并定期清洁耳模 (Yan & Xu, 2026, Micromachines)。全封闭塞体在 500–3000 Hz 造成超过 10 dB 听阈衰减，薄型开放框架可降至 3–6 dB (Yan & Xu, 2026, Micromachines)。空间采样受限，信号主要来自颞叶及耳周源，分辨率与源定位能力弱；AAD 上耳周与耳内电极可区分注意声源，但 60 s 窗口准确率 41.3%，远低于高密度头皮的 75.5% (Geirnaert et al., 2025, Sci Rep)。上述多来自小样本实验室研究，居家长期证据有限。

## 柔性可穿戴 EEG 电极

**器件界定与功能。** 柔性可穿戴 EEG 电极指以柔性基板、可拉伸导体或水凝胶电解质构成、可贴合曲面皮肤或头皮、支持长时间贴附的电极，含干式柔性、湿式水凝胶柔性、半干柔性与电子纹身（e-tattoo）形态 (Zhuo et al., 2024, npj Flex Electron; Xue et al., 2023, Microsyst Nanoeng)。「柔性／可拉伸」是形态维度，与接触机制（干／湿／半干）正交：同一基板既可只做无电解质触点，也可叠水凝胶层成半干电极 (Xue et al., 2023, Microsyst Nanoeng)。其功能是以超薄低模量换取共形接触，免研磨即降低界面阻抗 (Zhuo et al., 2024, npj Flex Electron; Lim et al., 2024, Commun Mater)。与其他各类型的差别见本页相应各节。适用场景：额、耳后、颈等无发少发区的居家长期监测与可穿戴 BCI (Hsieh et al., 2026, Sci Adv)。

**物理结构与工作原理。** 典型构型为柔性基板＋图案化导体＋（可选）水凝胶电解质＋粘附层。基板多用 PDMS、聚氨酯、Ecoflex、PI、PET 与 parylene；导体含银纳米线、液态金属 EGaIn、碳纳米管、石墨烯与 PEDOT:PSS (Kisannagar et al., 2020, ACS Omega; Hsieh et al., 2026, Sci Adv; Ferrari et al., 2020, npj Flex Electron)。金属形变超约 2% 即断裂，故可拉伸性靠结构设计而非材料本身，如 kirigami 网格、蛇形走线与岛桥结构 (Lim et al., 2024, Commun Mater)。机械匹配要求厚度降至数十微米、模量接近皮肤，后者跨数 kPa 至数十 MPa (Lim et al., 2024, Commun Mater)；已有水凝胶电子纹身做到 20 µm 厚、37 °C 下 31 kPa (Zhuo et al., 2024, npj Flex Electron)。耦合分两类：PEDOT:PSS 纹身电极以电容性干接触贴合角质层，水凝胶靠离子导电与角质层水合降低界面电阻 (Ferrari et al., 2020, npj Flex Electron; Shen et al., 2021, J Neural Eng)。

**关键技术规格与性能。** 导电水凝胶可做到电导率 9.1 S·m⁻¹、粘附强度 22.4 N·cm⁻²、模量约 36 kPa (Ahn et al., 2025, Materials)；各研究条件不同，下列数值不可拼成一套规格。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 厚度／模量 | 20 µm；31 kPa @37 °C | 水凝胶电子纹身 HET | 单一研究实测 | (Zhuo et al., 2024, npj Flex Electron) |
| 界面阻抗 | 比 Ag/AgCl 湿电极低 234%（原文表述） | HET 皮肤—电极界面 | 单一研究实测 | (Zhuo et al., 2024, npj Flex Electron) |
| 接触阻抗 | 前额 6.43 ± 0.84 kΩ·cm²；毛发区 13.15 ± 3.72 kΩ·cm² | NAGA 水凝胶电极 | 单一研究实测 | (Shen et al., 2021, J Neural Eng) |
| 电位漂移 | 1.974 ± 0.560 µV·min⁻¹ | NAGA 水凝胶电极 | 单一研究实测 | (Shen et al., 2021, J Neural Eng) |
| 阻抗稳定性 | <0.4 kΩ 维持 12 h | 半干双层水凝胶 | 单一研究实测 | (Xue et al., 2023, Microsyst Nanoeng) |
| 拉伸／互连 | 适配 40 cm 耳间距；EGaIn 滞后 0.63% | MindStretcH kirigami 阵列 | 单一研究实测 | (Hsieh et al., 2026, Sci Adv) |
| SNR | 25.4 dB（AgNW/PDMS）vs 24.6 dB（Ag/AgCl） | AgNW/PDMS 与湿电极对照 | 单一研究实测 | (Kisannagar et al., 2020, ACS Omega) |
| 行走时伪迹 RMS | 18.57 µV vs 45.49 µV | 纹身电极 vs 商用头戴 | 单一研究实测 | (Shin et al., 2022, npj Flex Electron) |

阻抗量级与接触机制绑定：同一对照实验中湿电极通常要求 <5 kΩ、干电极约 100 kΩ 量级，实测湿式与半干水凝胶电极均 <0.4 kΩ、实心柱干电极约 15 kΩ (Xue et al., 2023, Microsyst Nanoeng)。PEDOT:PSS 纹身电极 Rs 为 16.7 MΩ·cm²、高于 Ag/AgCl 的 1.32 MΩ·cm²，但听觉诱发电位 SNR 略高（4.07 vs 3.36）(Ferrari et al., 2020, npj Flex Electron)。

**接口与使用条件。** 柔性电极多为免胶或弱胶粘附，像临时纹身贴附，无需研磨皮肤 (Zhuo et al., 2024, npj Flex Electron; Shen et al., 2021, J Neural Eng)。水凝胶类失水后需补水或整片更换，固态导体类可清洗重复使用 (Xue et al., 2023, Microsyst Nanoeng; Zhuo et al., 2024, npj Flex Electron)。毛发部位是主要难点：多数适合额、耳后、颈，能用于浓密卷发头皮的 kirigami＋锥形水凝胶电极属少数例外 (Hsieh et al., 2026, Sci Adv)。电气接口同常规 Ag/AgCl 电极。成本：水凝胶电子纹身可用普通纹身纸、作者称可放大低成本制备，本轮未检索到可核验单价量级 (Zhuo et al., 2024, npj Flex Electron)。

**安全性、可靠性与适用限制。** 低模量减少机械刺激与压痕，但水凝胶失水会抬高阻抗并限制寿命：不含甘油者暴露 7 天即干涸，含甘油者维持原状 (Xue et al., 2023, Microsyst Nanoeng)。该实验中湿电极 4 h 内升至 10 kΩ、5 h 后趋于无穷大，半干水凝胶电极维持工作阻抗至 12 h (Xue et al., 2023, Microsyst Nanoeng)。水凝胶致敏与粘胶过敏的定量发生率、透气性与长期佩戴皮肤健康的定量数据，本轮未检索到可核验来源。超薄电子纹身自由状态易损是文献明确指出的固有限制 (Zhuo et al., 2024, npj Flex Electron)。

## 相关节点

- [[TBF-BCI/ZH/知识节点/器件与硬件/信号链与植入封装/H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）|H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）]]：电极界面阻抗、共模抑制与噪声预算的下游承接方；本页多节把「需何种前端」推给该节点。
- [[TBF-BCI/ZH/知识节点/器件与硬件/信号链与植入封装/H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）|H-031 采集芯片与嵌入式（ADC 多通道复用 ASIC FPGA）]]：电极信号进入量化与通道复用环节；高密度电极帽的通道数上限由该节点决定。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：电极的带宽与低频稳定性决定了这些频带能否被可靠观测。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：干电极与电容式电极对运动、工频与接触状态变化更敏感，干扰谱是该选择的直接后果。
- [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]]：电极阻抗失配与参考选择共同决定重参考与空间滤波的效果。
- 待建设：电极－皮肤界面电化学（本库暂未单列节点，本页按等效电路说明处理）；BCI 电极的临床与法规准入（本库暂未建立）。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 湿式 EEG 电极 | (Vidhya et al., 2023, Biosensors) | Vidhya C.M., Maithani Y., Singh J.P., 2023, Recent Advances and Challenges in Textile Electrodes for Wearable Biopotential Signal Monitoring: A Comprehensive Review | Biosensors (Basel) 13(7):679 | https://doi.org/10.3390/bios13070679 | 综述 | 支持湿电极定义（电极与皮肤间有凝胶层）、非极化与界面电荷转移反应、双电层/半电池电位等效电路（C\_DL、R\_CT、R\_EL、C\_SC）、湿电极低阻抗低成本为临床首选、凝胶脱水致信号变差、Ag/AgCl 致皮肤刺激或瘙痒；限制：以 ECG/EMG 为主，EEG 参数需回原始研究 |
| 湿式 EEG 电极；半干式 EEG 电极；电容式非接触 EEG 电极 | (Liu et al., 2023, Biosensors) | Liu Q., Yang L., Zhang Z., Yang H., Zhang Y., Wu J., 2023, The Feature, Performance, and Prospect of Advanced Electrodes for Electroencephalogram | Biosensors (Basel) 13(1):101 | https://doi.org/10.3390/bios13010101 | 综述 | 支持「半干」命名不统一、各类结构（多孔陶瓷柱、导电海绵、水凝胶、聚合物芯柱）归类、附录表 A2 的半干电极阻抗与相关性汇总（>90%、98.2±2.1% 等）、运动下相关性降至 90.65%、跨研究只能描述性比较；限制：转述他人结果，设备与参考不统一 |
| 湿式 EEG 电极 | (Tallgren et al., 2005, Clin Neurophysiol) | Tallgren P., Vanhatalo S., Kaila K., Voipio J., 2005, Evaluation of commercially available electrodes and gels for recording of slow EEG potentials | Clin Neurophysiol 116(4):799-806 | https://doi.org/10.1016/j.clinph.2004.10.001 | 原始研究 | 支持杯电极形态（银、锡、金杯电极、烧结 Ag-AgCl、铂、不锈钢六类可重复电极）、烧结 Ag-AgCl 最优、其他金属出现极化/基线漂移/低频噪声/高阻抗/磨损特性改变、六种一次性 Ag-AgCl 电气性能合格；限制：慢电位（DC）场景，非全部 EEG 应用 |
| 湿式 EEG 电极 | (Ferree et al., 2001, Clin Neurophysiol) | Ferree T.C., Luu P., Russell G.S., Tucker D.M., 2001, Scalp electrode impedance, infection risk, and EEG data quality | Clin Neurophysiol 112(3):536-544 | https://doi.org/10.1016/S1388-2457(00)00533-2 | 原始研究 | 支持 <10 kΩ（磨皮）与 40 kΩ（未磨皮）各 EEG 频段幅度无显著差异、60 Hz 几乎不依赖阻抗失配、现代高输入阻抗放大器下可不磨皮、磨皮破皮后电极须灭菌而非仅消毒；限制：单一课题组（EGI 128 导联）结果，任务描述中「Physiol Meas 凝胶桥/盐桥」一说不成立，本文非盐桥研究 |
| 湿式 EEG 电极 | (BASi, 未标注日期, Reference Electrodes) | BASi Research Products, 未标注日期, Reference Electrodes（EC Epsilon 手册维护章节） | BASi 产品手册，网页 | https://www.basinc.com/manuals/EC\_epsilon/Maintenance/reference | 厂商文档 | 支持 Ag/AgCl 反应式 AgCl + e⁻ ⇌ Ag + Cl⁻、标准电极电位 +0.222 V vs. NHE（25 °C）、实际参比电极 +0.206 V、非极化电极定义与温度系数 0.5–1 mV/°C；限制：电化学仪器口径，非 EEG 专用 |
| 湿式 EEG 电极 | (Ohsawa & Mikawa, 1992, No To Shinkei) | Ohsawa K., Mikawa J., 1992, A newly designed salt bridge cap-type, a variable, and non-invasive EEG lead electrode and the analytical power spectrum | No To Shinkei 44(3):227-232 | https://pubmed.ncbi.nlm.nih.gov/1591099/ | 原始研究 | 支持盐桥帽式电极结构（2% 琼脂糖凝胶 + 5% NaCl 盐桥）、15 电极约 100 g、一体式快速佩戴、盐桥 NaCl 浓度影响功率谱形态；限制：日文期刊英文摘要，样本为 1 名健康受试者，摘要外正文未获取 |
| 湿式 EEG 电极；干式 EEG 电极 | (Lopez-Gordo et al., 2014, Sensors) | Lopez-Gordo M.A., Sanchez-Morillo D., Pelayo Valle F., 2014, Dry EEG Electrodes | Sensors (Basel) 14(7):12847-12870 | https://doi.org/10.3390/s140712847 | 综述 | 干电极三分类；150–200 kΩ（无凝胶）与 5–10 kΩ（凝胶后）、湿电极 <20 kΩ 要求；微结构断裂致感染与阻抗失配；厂商阻抗表为此处转引。综述归纳值，未统一测试条件 |
| 湿式 EEG 电极；半干式 EEG 电极 | (Yang et al., 2022, ACS Omega) | Yang L., Gan L., Zhang Z., Zhang Z., Yang H., Zhang Y., Wu J., 2022, Insight into the Contact Impedance between the Electrode and the Skin Surface for Electrophysical Recordings | ACS Omega 7(16):13906-13912 | https://doi.org/10.1021/acsomega.2c00282 | 原始研究 | 支持同条件三类电极阻抗对照（湿 <800 Ω、半干 ~1.5 kΩ、干 ~80 kΩ）、半干界面谱形与湿电极相似且无额外电荷转移电阻、半干阻抗介于湿与干之间；限制：阻抗取自人手臂与大鼠皮肤，非头皮多毛区直接测量 |
| 湿式 EEG 电极 | (Huigen et al., 2002, Med Biol Eng Comput) | Huigen E., Peper A., Grimbergen C.A., 2002, Investigation into the origin of the noise of surface electrodes | Med Biol Eng Comput 40(3):332-338 | https://doi.org/10.1007/BF02344216 | 原始研究 | 支持电极噪声主要源于电解质—皮肤界面、依赖凝胶与皮肤性质、受试者间 1–20 µVrms、金属—电解质界面稳定后 <1 µVrms、噪声与接触面积平方根成反比；限制：Ag/AgCl 与多种金属对比，非仅湿电极 |
| 湿式 EEG 电极 | (Kappenman & Luck, 2010, Psychophysiology) | Kappenman E.S., Luck S.J., 2010, The effects of electrode impedance on data quality and statistical significance in ERP recordings | Psychophysiology 47(5):888-904 | https://doi.org/10.1111/j.1469-8986.2010.01009.x | 原始研究 | 支持 10 Hz 小电流测阻抗的惯例、酒精清洁加磨砂膏去角质做法、磨皮传播血源性病原风险、高阻抗位点低频噪声升高与统计功效下降、高阻抗放大头皮皮肤电位慢漂移；限制：ERP 场景，具体阻抗阈值为建议值 |
| 湿式 EEG 电极 | (Tenke & Kayser, 2001, Clin Neurophysiol) | Tenke C.E., Kayser J., 2001, A convenient method for detecting electrolyte bridges in multichannel electroencephalogram and event-related potential recordings | Clin Neurophysiol 112(3):545-550 | https://doi.org/10.1016/S1388-2457(00)00553-8 | 原始研究 | 支持导电膏过量渗漏形成低阻抗桥、相邻电极 ERP 人为相似并扭曲地形图、该伪迹在组平均与目视单试次中易漏检；限制：检出方法学论文，未给桥接发生率 |
| 湿式 EEG 电极 | (Ng et al., 2022, Sensors) | Ng C.R., Fiedler P., Kuhlmann L., Liley D., Vasconcelos B., Fonseca C., Tamburro G., Comani S., Haueisen J., 2022, Multi-Center Evaluation of Gel-Based and Dry Multipin EEG Caps | Sensors (Basel) 22(20):8079 | https://doi.org/10.3390/s22208079 | 原始研究 | 支持凝胶帽使用烧结 Ag/AgCl（waveguard original）加注射器经毛发注胶流程、90% [[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/电极阻抗\|电极阻抗]] <30 kΩ、凝胶帽准备 32.3±13.8 min vs 干帽 12.4±6.5 min；限制：多中心但为特定商用帽型号，准备时间含受试者差异 |
| 湿式 EEG 电极；柔性可穿戴 EEG 电极 | (Xue et al., 2023, Microsyst Nanoeng) | Xue H., Wang D., Jin M., Gao H., Wang X., Xia L., Li Y., Wang H., Cong F., Lin J., 2023, Hydrogel electrodes with conductive and substrate-adhesive layers for noninvasive long-term EEG acquisition | Microsyst. Nanoeng. 9:79 | https://doi.org/10.1038/s41378-023-00524-0 | 原始研究 | 支持柔性/半干双层水凝胶电极的免研磨贴合与组成、湿电极 <5 kΩ 与干电极约 100 kΩ 量级的同条件对照、实测 <0.4 kΩ 与干电极约 15 kΩ、甘油保水 7 天与失水干涸、湿电极 4 h 升至 10 kΩ 且 5 h 后趋于无穷大而在体维持至 12 h；限制：部分阻抗为离体皮肤与模型动物数据，记录窗口限于 12 h |
| 湿式 EEG 电极 | (Sohrt et al., 2018, Pharmacoecon Open) | Sohrt A., Mærkedahl A., Padula W.V., 2018, Cost-Effectiveness Analysis of Single-Use EEG Cup Electrodes Compared with Reusable EEG Cup Electrodes | Pharmacoecon Open 3(2):265-272 | https://doi.org/10.1007/s41669-018-0090-3 | 原始研究 | 支持可重复使用杯电极采购 $US3.25/次、再处理 $US5.57/次、一次性杯电极 $US18.50/次（2016 年美元，美国四家医院）、一次性更省且降低交叉污染风险；限制：美国医院口径与决策模型，价格随年份与地区变动，不可直接外推 |
| 干式 EEG 电极 | (Searle & Kirkup, 2000, Physiol Meas) | Searle A, Kirkup L, 2000, A direct comparison of wet, dry and insulating bioelectric recording electrodes | Physiological Measurement, 21(2):271–283 | https://doi.org/10.1088/0967-3334/21/2/307 | 原始研究 | 干电极定义（良性金属、界面无电解质）及与绝缘电极的区分；运动伪迹在记录初期高于湿电极。样本规模小，非长期佩戴数据 |
| 干式 EEG 电极 | (Li et al., 2022, Nano-Micro Lett) | Li J, et al., 2022, High-Performance Flexible Microneedle Array as a Low-Impedance Surface Biopotential Dry Electrode for Wearable Electrophysiological Recording and Polysomnography | Nano-Micro Letters, 14:132 | https://doi.org/10.1007/s40820-022-00870-0 | 原始研究 | 微针几何与材料（400 μm、底径 200 μm、尖端 <10 μm、PEDOT:PSS）、0.98 kΩ·cm² @1 kHz、48 h 稳定性与出汗影响、0.35 美元成本、轻微刺痛与一次性使用主张。成本、生物安全性均为作者自报 |
| 干式 EEG 电极 | (Liao et al., 2011, Sensors) | Liao LD, et al., 2011, Design, Fabrication and Experimental Validation of a Novel Dry-Contact Sensor for Measuring Electroencephalography Signals without Skin Preparation | Sensors, 11(6):5819–5834 | https://doi.org/10.3390/s110605819 | 原始研究 | 17 根弹簧探针结构（球头半径 1.3 mm、20 g 预载、基底 13 mm）、有毛发位点阻抗不低于湿电极、3 h 漂移 4–14 kΩ、毛发减小有效接触面积。样本 6 人，单一研究 |
| 干式 EEG 电极 | (Ehrhardt et al., 2024, Front Neurosci) | Ehrhardt N, et al., 2024, Comparison of dry and wet electroencephalography for the assessment of cognitive evoked potentials and sensor-level connectivity | Frontiers in Neuroscience, 18:1441799 | https://doi.org/10.3389/fnins.2024.1441799 | 原始研究 | 33 人顺序平衡交叉、64 导干／湿对比；干电极 MMN 的 SNR 更低（t(22)=2.26, p=0.034），剔除通道与试次更多，幅值与潜伏期、theta 功率被低估。健康青年样本，单次实验室记录 |
| 半干式 EEG 电极 | (Li et al., 2020, J Neural Eng) | Li G.-L., Wu J.-T., Xia Y.-H., He Q.-G., Jin H.-G., 2020, Review of semi-dry electrodes for EEG recording | J Neural Eng 17(5):051004 | https://doi.org/10.1088/1741-2552/abbd50 | 综述 | 支持半干电极定义（极少量电解液、介于湿干之间）、与湿电极可比的信号质量与接近干电极的佩戴便捷性、无需皮肤准备与免清洗、两代补液方式（人工补加 vs 自动缓释）、舒适度优劣对比；限制：归纳性陈述，未给出统一命名标准，具体数值需回到原始研究 |
| 半干式 EEG 电极 | (Liu et al., 2022, Research) | Liu J., Lin S., Li W., Zhao Y., Liu D., He Z., Wang D., Lei M., Hong B., 2022, Ten-Hour Stable Noninvasive Brain-Computer Interface Realized by Semidry Hydrogel-Based Electrodes | Research (Wash D C) 2022:9830457 | https://doi.org/10.34133/2022/9830457 | 原始研究 | 支持 AgPHMS（银纳米线/聚乙烯醇水凝胶/三聚氰胺海绵）结构与连续缓释、10–15 kΩ 头皮阻抗、3 h 内 8–14 kΩ、10 h 时 P7/P8 为 6–8.5 kΩ、省去储液结构降低装配成本；限制：单一课题组结果，阻抗条件为特定电解液与记录时长，非独立复现 |
| 半干式 EEG 电极 | (Wang et al., 2025, Microsyst Nanoeng) | Wang D., Xue H., Xia L., Li Z., Zhao Y., Fan X., Sun K., Wang H., Hamalainen T., Zhang C., Cong F., Li Y., Song F., Lin J., 2025, A tough semi-dry hydrogel electrode with anti-bacterial properties for long-term repeatable non-invasive EEG acquisition | Microsyst Nanoeng 11:105 | https://doi.org/10.1038/s41378-025-00908-4 | 原始研究 | 支持 Ag/AgCl 扣加含盐水凝胶体结构（3D 打印半圆模具成型、甘油保湿、0.75 mol/L KCl）、12 h 均值 <400 Ω（离体猪皮四电极法）与在体头皮 <100 kΩ、N170 SNR 20.02 dB、抗菌性与细胞毒性/皮肤刺激测试、21 天（每天 2 h）重复使用、湿电极因失水在 6 h/7 h 后失效的对照；限制：接触阻抗为离体皮肤数据，人体结果限于 12 h 窗口 |
| 主动与被动 EEG 电极 | (Metting van Rijn et al., 1990, Med Biol Eng Comput) | Metting van Rijn, A. C., Peper, A., Grimbergen, C. A., 1990, High-quality recording of bioelectric events. Part 1: interference reduction, theory and practice | Medical & Biological Engineering & Computing, 28:389-397 | https://doi.org/10.1007/BF02441961 | 原始研究／理论分析（作者自存全文已核验） | 支持电极-皮肤阻抗 1 kΩ–1 MΩ@50 Hz、可接受干扰 1–10 µV p-p、10 nA 耦合电流×20 kΩ×50% 失配→200 µV p-p 的定量推导、驱屏蔽（guarding）把等效电缆电容降低约两数量级及其正反馈失稳风险；为电路侧经典一手文献，非人体在体电生理实验 |
| 主动与被动 EEG 电极 | (Metting van Rijn et al., 1991, Med Biol Eng Comput) | Metting van Rijn, A. C., Peper, A., Grimbergen, C. A., 1991, High-quality recording of bioelectric events. Part 2: low-noise, low-power multichannel amplifier design | Medical & Biological Engineering & Computing, 29:433-440 | https://doi.org/10.1007/BF02441666 | 原始研究（作者自存全文已核验） | 支持被动方案对放大器的要求：共模输入阻抗 >100 MΩ@50 Hz、差模 >10 MΩ、CMRR >80 dB@50 Hz、屏蔽线须由 guarding 驱动；其放大器实测 CMRR 91±5 dB@50 Hz、等效输入噪声 0.35 µVrms（0.1–100 Hz）、偏置电流 23±5 nA，属特定原型而非通用规格 |
| 主动与被动 EEG 电极 | (Metting van Rijn et al., 1996, EMBC) | Metting van Rijn, A. C., Kuiper, A. P., Dankers, T. E., Grimbergen, C. A., 1996, Low-cost active electrode improves the resolution in biopotential recordings | Proceedings of the 18th Annual International Conference of the IEEE EMBS, Amsterdam, 101-102 | https://doi.org/10.1109/IEMBS.1996.656866 | 原始研究／工程实现（作者自存全文已核验） | 支持主动电极结构（11 mm 陶瓷基板、背面印金作电极面、环氧封装、1 m 四芯扁平排线）、未处理皮肤＋Elefix 膏下 EEG 噪声约 3 µV pk-pk 且无 50 Hz 干扰、大批量预计成本约 US$10；成本为 1996 年估算，非现行报价 |
| 主动与被动 EEG 电极 | (Degen et al., 2007, IEEE TBME) | Degen, T., Torrent, S., Jäckel, H., 2007, Low-noise two-wired buffer electrodes for bioelectric amplifiers | IEEE Transactions on Biomedical Engineering, 54(7):1328-1332 | https://doi.org/10.1109/TBME.2006.889781 | 原始研究（PubMed 摘要已核验） | 支持「单晶体管源极跟随器可做成两线小型缓冲电极、同功耗下噪声显著低于运放」及输出电阻与增益对 CMRR 的影响；仅据摘要，具体噪声数值未取得 |
| 主动与被动 EEG 电极 | (Degen & Jäckel, 2006, IEEE TBME) | Degen, T., Jäckel, H., 2006, A pseudodifferential amplifier for bioelectric events with DC-offset compensation using two-wired amplifying electrodes | IEEE Transactions on Biomedical Engineering, 53(2):300-310 | https://doi.org/10.1109/TBME.2005.862531 | 原始研究（PubMed 摘要已核验） | 支持「已有主动电极为单位增益且至少三线」「电极间增益容差限制可达 CMRR」「本设计电极上 40 dB 增益、两线其一兼作屏蔽、DC 失调消除 ±250 mV、原型 CMRR 78 dB 无 DRL」；为单原型实测，未做多系统横向比较 |
| 主动与被动 EEG 电极 | (Mathewson et al., 2017, Psychophysiology) | Mathewson, K. E., Harrison, T. J. L., Kizuk, S. A. D., 2017, High and dry? Comparing active dry EEG electrodes to active and passive wet electrodes | Psychophysiology, 54(1):74-82 | https://doi.org/10.1111/psyp.12536 | 原始研究／对照实验（PubMed 摘要已核验） | 支持「主动电极对中等电极间阻抗不敏感」「极高阻抗主动干电极单试次与平均噪声显著升高、统计功效下降需更多试次」；正文未引用其具体阻抗数值，因全文未取得 |
| 主动与被动 EEG 电极 | (Laszlo et al., 2014, J Neurosci Methods) | Laszlo, S., Ruiz-Blondet, M., Khalifian, N., Chu, F., Jin, Z., 2014, A direct comparison of active and passive amplification electrodes in the same amplifier system | Journal of Neuroscience Methods, 235:298-307 | https://doi.org/10.1016/j.jneumeth.2014.05.012 | 原始研究／同系统对照（PubMed 摘要已核验） | 支持「同一放大器下被动电极仅在极低阻抗时最优、阻抗 >2 kΩ 时主动更优」以及「快速电压波动时主动电极跟随能力不及被动」；单一实验室 ERP 范式，摘要未给样本量 |
| 主动与被动 EEG 电极 | (Shad et al., 2020, IEEE Sensors J) | Shad, E. H. T., Molinas, M., Ytterdal, T., 2020, Impedance and Noise of Passive and Active Dry EEG Electrodes: A Review | IEEE Sensors Journal, 20(20):12072-12086（卷期以 DOI 页为准，抓取摘要未给出） | https://doi.org/10.1109/JSEN.2020.3012394 | 综述（开放获取，摘要已核验） | 用于综述性归纳：高阻抗节点像天线拾取 50/60 Hz 环境噪声、故用缓冲器缩短高阻抗走线、电极阻抗须与放大器相容；作为二手归纳标注，不与原始实测混用 |
| 主动与被动 EEG 电极 | (Scanlon et al., 2021, Eur J Neurosci) | Scanlon, J. E. M., Jacobsen, N. S. J., Maack, M. C., Debener, S., 2021, Does the electrode amplification style matter? A comparison of active and passive EEG system configurations during standing and walking | European Journal of Neuroscience, 54(12):8381-8395 | https://doi.org/10.1111/ejn.15037 | 原始研究／重复测量对照（PubMed 摘要已核验） | 关键反证：同一放大器下 18 人户外站立与行走听觉 oddball，两配置信号质量无显著差异，行走使 P3、有效试次与 SNR 显著下降；限制为单一任务与厂商配置，不能外推到高阻抗干电极 |
| 主动与被动 EEG 电极 | (Yang & Lin, 2023, IEEE TNSRE) | Yang, S.-Y., Lin, Y.-P., 2023, Movement Artifact Suppression in Wearable Low-Density and Dry EEG Recordings Using Active Electrodes and Artifact Subspace Reconstruction | IEEE Transactions on Neural Systems and Rehabilitation Engineering（卷页以 DOI 页为准，抓取摘要未给出） | https://doi.org/10.1109/TNSRE.2023.3319355 | 原始研究／对照实验（摘要已核验） | 支持「以被动湿电极为基准，低密度干电极中只有主动设计能部分纠正运动伪迹，ASR 因电极数少而效果受限」；18 人跑步机行走 1/2 km/h，低密度 3 通道设计不能外推到高密度系统 |
| 主动与被动 EEG 电极 | (Symeonidou et al., 2018, Sensors) | Symeonidou, E.-R., Nordin, A. D., Hairston, W. D., Ferris, D. P., 2018, Effects of Cable Sway, Electrode Surface Area, and Electrode Mass on Electroencephalography Signal Quality during Motion | Sensors, 18(4):1073 | https://doi.org/10.3390/s18041073 | 原始研究（开放获取，全文已核验） | 支持「即便使用主动电极系统，电缆摆动仍致 SNR 约 10% 的整体下降」及主动系统下电缆摆动是主要运动伪迹来源；在弹道明胶幻影头上以六足平台施加 4 cm 正弦位移，非人体在体 |
| 主动与被动 EEG 电极 | (Wang et al., 2024, Bioengineering) | Wang, Z., Ding, Y., Yuan, W., Chen, H., Chen, W., Chen, C., 2024, Active Claw-Shaped Dry Electrodes for EEG Measurement in Hair Areas | Bioengineering, 11(3):276 | https://doi.org/10.3390/bioengineering11030276 | 原始研究（PubMed 摘要已核验） | 支持有发区干电极接触阻抗量级（18.62 kΩ@1 Hz 无发区、122.15 kΩ@1 Hz 有发区，为未加主动电路时的电极本体）以及加主动电路后 SNR 提升、工频干扰受抑；单一电极形态与自制电路，阻抗为 1 Hz 单点值 |
| 主动与被动 EEG 电极 | (BioSemi, 未标注日期, ActiveTwo 规格) | BioSemi, 未标注日期（页面未给出发布日期）, ActiveTwo 全规格表 | BioSemi 官方技术规格页 | https://www.biosemi.com/activetwo\_full\_specs.htm | 厂商文档／数据手册 | 支持主动电极输入阻抗 300 MΩ@50 Hz（10¹² Ω∥11 pF）、总输入噪声 0.8 µVrms（Ze<10 kΩ，2048 Hz 档）、1/f 噪声 2 µVpk-pk（0.1–10 Hz）、偏置电流 <100 pA、CMRR >90 dB@50 Hz、输入范围 ±262 mV、漏电流正常 <1 µA rms 与单故障 <50 µArms；全部为厂商标称，非独立实测，且各噪声值绑定特定采样率档 |
| 主动与被动 EEG 电极 | (BioSemi, 未标注日期, Active Electrode FAQ) | BioSemi, 未标注日期（页面未给出发布日期）, What are the advantages of Active electrodes with respect to shielding? | BioSemi 官方 FAQ 页 | https://www.biosemi.com/faq/shielding%20vs%20active%20electrodes.htm | 厂商文档 | 支持主动电极输出阻抗 <1 Ω、被动电极数十至数百 kΩ 的对比、低输出阻抗消除电缆移动伪迹与接插件「咔哒」噪声、可用轻质多极插头与每 32 枚电极一个接插件、以及 guarding 属「主动屏蔽」而电极本体仍为无源之辨析；为厂商立场性论述，数值仅输出阻抗一项 |
| 主动与被动 EEG 电极 | (Brain Products, 未标注日期, actiCAP slim/snap 规格) | Brain Products GmbH, 未标注日期（产品页无发布日期）, actiCAP slim / actiCAP snap 技术规格（经销商 MES 页面转录） | 产品技术规格页（经销商 MES GmbH） | https://mes.gmbh/products/acticap-slim-snap.html | 厂商文档 | 支持 actiCAP slim/snap 为带 Ag/AgCl pellet 的主动凝胶电极、工作频段 DC–5 kHz、输入阻抗 >200 MΩ、固有噪声（含电极噪声）<2 µVpp（0.1–35 Hz）、8–160 通道、slim 厚 6 mm 与阻抗 LED 指示；规格经经销商页面转录而非厂商原始 PDF，且未标注发布日期 |
| 电容式非接触 EEG 电极 | (Chen et al., 2020, Sensors) | Chen M, Wang J, Anzai D, Fischer G, Kirchner J, 2020, Common-Mode Noise Reduction in Noncontact Biopotential Acquisition Circuit Based on Imbalance Cancellation of Electrode-Body Impedance | Sensors, 20(24):7140 | https://doi.org/10.3390/s20247140 | 原始研究 | 支持「耦合电容可达数十至数百 pF」「皮法级失配比接触电极的千欧级失配更严重地压低 CMRR」；为心电/通用生物电电路分析，非 EEG 专项实测 |
| 电容式非接触 EEG 电极 | (Klaić et al., 2026, Sensors) | Klaić L, Cindrić D, Stanešić A, Cifrek M, 2026, A Systematic Review of Design of Electrodes and Interfaces for Non-Contact and Capacitive Biomedical Measurements: Terminology, Electrical Model, and System Analysis | Sensors, 26(4):1374 | https://doi.org/10.3390/s26041374 | 系统综述 | 支持位移电流式与平行板电容式、介质损耗 tanδ、on-body 绝缘电极与 off-body 非接触电极的术语边界、对位移与环境噪声敏感的限制；综述结论，非单一实测 |
| 电容式非接触 EEG 电极 | (Lee et al., 2019, Sensors) | Lee S, Shin Y, Kumar A, Kim K, Lee HN, 2019, Two-Wired Active Spring-Loaded Dry Electrodes for EEG Measurements | Sensors, 19(20):4572 | https://doi.org/10.3390/s19204572 | 原始研究 | 支持「毛发层、棉织物或 PCB 可充当绝缘介质」与「AC 耦合界面带来增益衰减与相位漂移」；该文主体为弹簧加载干电极，电容电极部分为分类性陈述 |
| 电容式非接触 EEG 电极 | (Nakamura et al., 2020, Sensors) | Nakamura H, Sakajiri Y, Ishigami H, Ueno A, 2020, A Novel Analog Front End with Voltage-Dependent Input Impedance and Bandpass Amplification for Capacitive Biopotential Measurements | Sensors, 20(9):2476 | https://doi.org/10.3390/s20092476 | 原始研究 | 支持自举电压跟随器＋driven shield、10 TΩ 级输入阻抗运放、C\_c=1.0 pF 时 f\_RS≅0.16 Hz、可隔 1.70 mm 衣物测量、输入阻抗越高越易受杂散干扰；实测对象为 cECG/cEMG，非 EEG |
| 电容式非接触 EEG 电极 | (Peng et al., 2013, EMBC) | Peng G, Ignjatovic Z, Bocko MF, 2013, Preamplifiers for non-contact capacitive biopotential measurements | 2013 35th Annual International Conference of the IEEE EMBS:1482-1485 | https://doi.org/10.1109/EMBC.2013.6609792 | 原始研究 | 支持电荷放大器 CMRR=1/(2α)、非接触电极相对运动可使失配系数 α 超过 50%、电压放大器与电荷放大器在小源电容下的适用分界；为理论分析与台架实测，未做 EEG 在体记录 |
| 电容式非接触 EEG 电极 | (Serteyn et al., 2015, IEEE TBME) | Serteyn A, Vullings R, Meftah M, Bergmans JWM, 2015, Motion artifacts in capacitive ECG measurements: reducing the combined effect of DC voltages and capacitance changes using an injection signal | IEEE Trans Biomed Eng, 62(1):264-273 | https://doi.org/10.1109/TBME.2014.2348178 | 原始研究 | 支持「电容式电极经数 pF 量级电容耦合、接 >1 TΩ 输入阻抗放大器」与运动致耦合电容变化产生伪迹；为心电场景，非 EEG |
| 耳脑电电极 | (Looney et al., 2012, IEEE Pulse) | Looney, D., Kidmose, P., Park, C., et al., 2012, The in-the-ear recording concept: user-centered and wearable brain monitoring | IEEE Pulse（卷、期、页码未在可抓取页面中给出） | https://doi.org/10.1109/MPUL.2012.2216717 | 概念性综述（IEEE 会刊），ear-EEG 领域的奠基性提出文献 | 提供「耳内记录」概念、隐蔽性与长期可穿戴定位的原始表述；本轮仅依据检索摘要与其被引情况，未取得全文逐字核对，故正文只用其支撑定性表述 |
| 耳脑电电极 | (Mikkelsen et al., 2015, Front Neurosci) | Mikkelsen, K. B., Kappel, S. L., Mandic, D. P., Kidmose, P., 2015, EEG Recorded from the Ear: Characterizing the Ear-EEG Method | Frontiers in Neuroscience, 9:438 | https://doi.org/10.3389/fnins.2015.00438 | 方法学原始研究（开放获取，全文已核验） | 提供耳电极命名体系（E\_x\_A/B/G/I/K/D）、定制耳模制作与佩戴流程（乙醇＋磨砂膏清洁、10 kΩ 复清洁阈值）、g.tec USBamp 与 Ten20/GAMMAgel 用膏、Cz 参考下耳-头皮 ERP 相关 0.96±0.03、同耳通道相关 0.80；限制为小样本（约 10 人量级）实验室研究，电极呈被动湿电极 |
| 耳脑电电极 | (Kappel et al., 2017, Biomed Eng Online) | Kappel, S. L., Looney, D., Mandic, D. P., Kidmose, P., 2017, Physiological artifacts in scalp EEG and ear-EEG | BioMedical Engineering OnLine, 16:103 | https://doi.org/10.1186/s12938-017-0391-2 | 对照实验原始研究（开放获取，全文已核验） | 支持「下颌与咀嚼伪迹同时污染头皮与耳部、耳部恶化更大且 gamma 最重；眨眼伪迹对耳电极未达统计显著」；指标为 40 Hz ASSR 的 SNR 恶化，9 名被试、32 枚头皮电极＋8 枚耳电极，限制为单一课题组设备与受控范式 |
| 耳脑电电极 | (Kappel et al., 2019, Front Neurosci) | Kappel, S. L., Makeig, S., Kidmose, P., 2019, Ear-EEG Forward Models: Improved Head-Models for Ear-EEG | Frontiers in Neuroscience, 13:943 | https://doi.org/10.3389/fnins.2019.00943 | 建模方法原始研究（开放获取，全文已核验） | 支持耳模式结构（耳印模三维扫描→CAD→制造→与头皮网格对齐）与耳脑电正演模型的可行性；含 BEM 导电率参数（头皮 0.33、颅骨 0.0132 S/m）。限制：模型验证依赖少量被试的实测 ERP，个体解剖差异未穷尽 |
| 耳脑电电极 | (Geirnaert et al., 2025, Sci Rep) | Geirnaert, S., Kappel, S. L., Kidmose, P., 2025, A direct comparison of simultaneously recorded scalp, around-ear and in-ear EEG for neural selective auditory attention decoding to speech | Scientific Reports（卷号与文章号以 DOI 页为准，抓取文本未给出） | https://doi.org/10.1038/s41598-025-25576-2 | 同期对照原始研究（开放获取） | 支持「60 s 决策窗口下耳周 AAD 准确率 41.3%、高密度头皮 75.5%」这一对比量级；该数值取自其引言所引的既有比较，非本文新测，且为耳周而非纯耳道布局，故正文按「耳周与耳内」并列表述 |
| 耳脑电电极 | (Yan & Xu, 2026, Micromachines) | Yan, H., Xu, X., 2026, Recent Progress in In-Ear EEG Technology and Its Emerging Real-World Applications: A Review | Micromachines, 17(7):764 | https://doi.org/10.3390/mi17070764 | 系统性综述（开放获取，全文含表格已核验） | 支撑幅度低 10–20 dB、干/湿电极阻抗量级（7–133 kΩ vs <10 kΩ）、干电极材料清单、每耳通道 <8、混合参考布局、长期佩戴形变与耳道压迫、500–3000 Hz 听阈遮挡（>10 dB，开放框架 3–6 dB）、颞叶覆盖与源定位局限；限制为二手汇总，各数值跨不同研究、样本与设备，不可当作同一条件下的实测 |
| 柔性可穿戴 EEG 电极 | (Zhuo et al., 2024, npj Flex Electron) | Zhuo S., Tessier A., Arefi M., Zhang A., Williams C., et al., 2024, Reusable free-standing hydrogel electronic tattoo sensors with superior performance | npj Flex. Electron. 8:49 | https://www.nature.com/articles/s41528-024-00335-x | 原始研究 | 支持水凝胶电子纹身形态与双层（水凝胶＋parylene）结构、20 µm 厚度与 37 °C 下 31 kPa 模量、比 Ag/AgCl 湿电极低 234% 的界面阻抗表述、贴附式免研磨使用、普通纹身纸可放大低成本工艺、自由状态易损的固有限制；限制：单一课题组自制器件，低 234% 为作者原文表述而非独立复现，未给出可比的 kΩ 绝对值 |
| 柔性可穿戴 EEG 电极 | (Shen et al., 2021, J Neural Eng) | Shen G., Gao K., Zhao N., Yi Z., Jiang C., Yang B., Liu J., 2021, A novel flexible hydrogel electrode with a strong moisturizing ability for long-term EEG recording | J. Neural Eng. 18(6):066047 | https://doi.org/10.1088/1741-2552/ac41ab | 原始研究 | 支持 NAGA 水凝胶柔性电极的前额 6.43 ± 0.84 kΩ·cm² 与毛发区 13.15 ± 3.72 kΩ·cm² 接触阻抗、1.974 ± 0.560 µV·min⁻¹ 电位漂移、甘油提高保水性、免研磨佩戴；限制：单一实验室结果，仅摘要级数值，阻抗单位面积归一化条件与参考电极未在摘要中完整给出 |
| 柔性可穿戴 EEG 电极 | (Hsieh et al., 2026, Sci Adv) | Hsieh J.-C., Yao M., Alawieh H., et al., Wang H., 2026, Highly stretchable, hair-compatible multichannel neural interface with time-stable hydrogel for high-fidelity long-term EEG sensing | Sci. Adv. 12(40):eaee1540 | https://doi.org/10.1126/sciadv.aee1540 | 原始研究 | 支持可拉伸多通道形态（kirigami 弹性体网格＋EGaIn 互连＋锥形水凝胶电极）、适配 40 cm 耳间距、EGaIn 单次加载-卸载滞后 0.63%、浓密卷发受试可用、水凝胶 4 周内电荷传输几乎不衰减、适用于可穿戴 BCI；限制：仍属实验室原型，页面未给出可与商用电极直接比较的阻抗绝对值 |
| 柔性可穿戴 EEG 电极 | (Ahn et al., 2025, Materials) | Ahn J.-Y., Oh J., An M.-R., Nam K.-W., et al., 2025, Skin-Conformal Hydrogel-Based EEG Electrodes with Surfactant-Reorganized PEDOT:PSS | Materials 18(20):4781 | https://doi.org/10.3390/ma18204781 | 原始研究 | 支持导电水凝胶电导率 9.1 S·m⁻¹、剪切粘附强度 22.4 N·cm⁻²、模量约 36 kPa、低模量耗散应力减少运动伪迹、α/β 频段功率与商用 Ag/AgCl 相当；限制：为单一配方与单一商用采集系统条件下的实测值，与同组对照水凝胶（约 2–4 S·m⁻¹、<10 kPa）不可外推为通用规格 |
| 柔性可穿戴 EEG 电极 | (Ferrari et al., 2020, npj Flex Electron) | Ferrari L. M., Ismailov U., Badier J.-M., et al., 2020, Conducting polymer tattoo electrodes in clinical electro- and magneto-encephalography | npj Flex. Electron. 4:4 | https://www.nature.com/articles/s41528-020-0067-z | 原始研究 | 支持电子纹身形态（PEDOT:PSS 喷墨打印于临时转印纸）、皮肤模量 0.1–1000 kPa 区间引用、Rs 16.7 MΩ·cm² 对 Ag/AgCl 的 1.32 MΩ·cm²、听觉诱发电位 SNR 4.07 对 3.36、干式容性接触不依赖汗液；限制：单一研究结果，阻抗为归一化界面参数，不能直接与头皮实测阻抗量级互换 |
| 柔性可穿戴 EEG 电极 | (Kisannagar et al., 2020, ACS Omega) | Kisannagar R. R., et al., 2020, Fabrication of Silver Nanowire/PDMS Dry Electrodes by a Vacuum Filtration Method | ACS Omega 5(18):10260–10265 | https://doi.org/10.1021/acsomega.9b03678 | 原始研究 | 支持银纳米线/PDMS 柔性干电极的材料与图案化工艺、SNR 25.4 dB 对商用 Ag/AgCl 24.6 dB、皮肤—电极阻抗略低于湿电极、可重复使用；限制：单一器件与单一被试规模的对照，未覆盖毛发区长期佩戴 |
| 柔性可穿戴 EEG 电极 | (Lim et al., 2024, Commun Mater) | Lim K., Seo H., Chung W. G., et al., 2024, Material and structural considerations for high-performance electrodes for wearable skin devices | Commun. Mater. 5:49 | https://www.nature.com/articles/s43246-024-00490-8 | 综述 | 支持金属形变超约 2% 即断裂、可拉伸性依赖岛桥/蛇形等结构设计、皮肤模量跨数 kPa 至数十 MPa、皮肤皱褶与指纹阻碍共形接触；限制：归纳性陈述，未提供统一器件规格，具体数值须回到原始研究 |
| 柔性可穿戴 EEG 电极 | (Shin et al., 2022, npj Flex Electron) | Shin J. H., et al., 2022, Wearable EEG electronics for a Brain-AI closed-loop system | npj Flex. Electron. 6:32 | https://www.nature.com/articles/s41528-022-00164-w | 原始研究 | 支持纹身式柔性电极在可穿戴闭环系统中的行走运动伪迹 RMS 18.57 µV，对比商用头戴系统 45.49 µV；限制：单通道特定佩戴位置与单一被试队列，伪迹对比不等于头皮阻抗对比 |
