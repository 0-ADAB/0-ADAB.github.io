---
publish: true
type: hardware
title: "采集芯片与嵌入式（ADC/多通道复用/ASIC/FPGA）"
description: "脑电信号链的数字段：ADC 量化、多通道复用组织、植入 ASIC 的功耗体积约束与 FPGA 实时处理"
aliases:
  - "采集芯片"
  - "ADC"
  - "多通道采集"
  - "神经记录 ASIC"
  - "FPGA"
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 采集芯片与嵌入式（ADC/多通道复用/ASIC/FPGA）

> **一句话定义：** 采集芯片与嵌入式是脑电信号链中把模拟电压变成可传输、可运算的数字数据的那一段，由模数转换器（ADC）完成量化、多通道采集与复用芯片把众多电极组织成可扩展的通道阵列、植入式神经记录 ASIC 在功耗与体积的极端约束下完成同样的功能、FPGA 与嵌入式处理器承担实时处理与传输；分辨率、采样率、通道数与功耗是贯穿这四者的共同指标 (TI, 2017, ADS1299 数据手册; Intan, 2026, RHD2000 产品页)。

## 快速理解

本页的四个对象是**数字化的四个层次**，不是四类可互相替代的产品：ADC 是「量化」这一动作本身，多通道采集与复用芯片是「把量化复制成阵列并组织起来」，植入式 ASIC 是「在体内极端的功耗与体积约束下重做前两者」，FPGA 与嵌入式处理器是「拿到数字流之后做实时运算与传输」。一颗商用多通道 AFE（如 TI ADS1299、Intan RHD 系列）内部就已经同时包含了前两项，因此本页的划分是**功能分解**，不是芯片目录。

四层共享同一条约束链：**通道数 × 每通道功耗 × (体积 + 散热) ≤ 场景允许的上限**。头戴系统允许每通道毫瓦级，植入系统只允许微瓦级，这个三到四个数量级的差距不是工艺进步带来的，而是场景对组织温升与电池寿命的硬限制 (Wang et al., 2024, Biosensors)。所以本页的任何参数都不能脱离场景横向比较。

另需注意两点：第一，本页大量参数来自**厂商数据手册**，属厂商标称，与独立实测常有差距，「数值性质」列已逐行标注；第二，模拟前端的噪声与共模抑制在主控的另一节点 [[TBF-BCI/ZH/知识节点/器件与硬件/信号链与植入封装/H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）|H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）]] 中处理，本页只在必要处回指，不重复推导。

## 模数转换器（ADC）

**器件界定与功能。** ADC 是信号链末端的量化环节，把前端输出的连续电压切成离散数字码，其后才进入数字滤波与特征提取。本节只讲通用量化原理与架构取舍；多通道组织见本页「多通道采集与复用芯片」节，植入功耗折中见「植入式神经记录 ASIC」节，数字侧运算见「FPGA 与嵌入式处理器」节。适用场景：脑电等低频生物电信号的采样与量化。

**物理结构与工作原理。** 采样定理要求采样率高于信号最高频率的两倍，采样前须由抗混叠滤波器压住 f\_s/2 以上分量，否则折回带内。SAR 用电荷再分配电容 DAC 阵列逐位比较，每次转换只采样一次，固有异步、延迟近零(Pachchigar, 2016, ADI 技术文章)。ΣΔ 以 K·f\_s 连续过采样，输出是低位码的加权平均，完成一次转换需 2^N 个样本，分辨率越高越慢(Pachchigar, 2016)。过采样把总量化噪声摊到更宽频带，一阶调制器每倍频程 SNR 约改善 9 dB，单纯四倍过采样只有 6 dB(Contadini, 2003, ADI)；抽取滤波器再把码率降回奈奎斯特率(TI, 2023, SBAA230)。

**关键技术规格与性能。** 理想量化 SNR=6.02N+1.76 dB、ENOB=(SNR−1.76)/6.02，属满量程正弦输入下的理论推算(Contadini, 2003, ADI)。ADS1299 在 PGA=24 下 250 SPS 时输入参考噪声 0.14 μV\_RMS、ENOB 19.85 bit，16 kSPS 时升到 1.66 μV\_RMS、ENOB 16.28 bit(TI, 2017, ADS1299 数据手册)，即降码率可直接换噪声。表面 EEG 仅 1–100 μV(Han et al., 2022, Sensors)，而电极直流失调在十几 mV 至数百 mV，故 1 μV 步长下 16 bit 只够 Ag-AgCl，覆盖 ±500 mV 需约 20 bit(Biosemi, 2026, FAQ)。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 分辨率 | 24 bit | ADS1299 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 输出数据率 | 250–16000 SPS | ADS1299，fCLK=2.048 MHz | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 输入参考噪声 | 0.14 μV\_RMS／0.98 μV\_PP | ADS1299，PGA=24，250 SPS，−3 dB 带宽 65 Hz | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| ENOB | 19.85 bit（250 SPS）／16.28 bit（16 kSPS） | ADS1299，PGA=24 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 动态范围 | 108 dB，输入带宽 110.8 kHz | AD7768，Fast 模式 | 厂商标称 | (ADI, 2026, AD7768 产品页) |
| 每通道功耗 | 51.5 mW（Fast，256 kSPS）／9.375 mW（Eco，32 kSPS） | AD7768 | 厂商标称 | (ADI, 2026, AD7768 产品页) |
| 理想量化 SNR | 6.02N+1.76 dB，N=24 时 146.2 dB | 满量程正弦输入的公式推算 | 理论推算 | (Contadini, 2003, ADI) |

**接口与使用条件。** ADS1299 由 2.048 MHz 主时钟分频得到 250 SPS–16 kSPS(TI, 2017, ADS1299 数据手册)。抖动按 SNR\_jitter=−20log₁₀(2πf\_in·t\_jitter) 估算，1 kHz 信号配 100 ps 抖动约 124 dB（公式推算），故低频生物电几乎不受抖动约束。采样率也不只由奈奎斯特决定：工频及谐波要求带内平坦，滤波器阶数又受采样率与功耗夹击；BioSemi ActiveTwo 的数字低通是 −3 dB 落在 1/5 采样率处的五阶 CIC(Biosemi, 2026, FAQ)。成本：本轮未检索到可核验的单价量级。

**安全性、可靠性与适用限制。** 电极直流失调可达数百 mV，直接吃掉量程致饱和(Biosemi, 2026, FAQ)；欠采样把工频谐波与肌电折回带内，折回后无法用数字滤波区分；ΣΔ 群延迟随分辨率增长，伪迹过后恢复更慢(Pachchigar, 2016, ADI 技术文章)。BCI 常选 ΣΔ，是因过采样加噪声整形能在 kHz 带宽做到 100 dB 以上动态范围，而 SAR 受电容失配限制、同精度更依赖校准(Han et al., 2022, Sensors)；但非唯一路线，BioSemi 用 16 bit SAR 配可切换 AC/DC 放大器反驳「位数越高越好」(Biosemi, 2026, FAQ)。

## 多通道采集与复用芯片

**器件界定与功能。** 多通道采集芯片把 N 路电极信号收进同一封装，完成缓冲、通道选择与数字化，处在电极与数字后端之间，决定通道数上限与通道间同步性，不决定单通道噪声底（后者属「模拟前端（AFE）」节）。组织上分两类：每通道独立 ADC 的并行型，如 TI ADS1299 的 4/6/8 通道同时采样 24 bit ΔΣ(TI, 2017, ADS1299 数据手册)，Intan RHD2216/RHD2132/RHD2164 的 16/32/64 通道(Intan, 2026, RHD2000 产品页)；以及通道数远超 ADC 数的复用型。适用场景：8–64 导湿电极 EEG 到百至千导有源探针与高密度电极帽。

**物理结构与工作原理。** 并行型每通道各有 PGA 与调制器，通道间无采样相位差，代价是面积与功耗随通道数线性增长：ADS1299 八通道典型 39 mW，按其通道数折算约 4.9 mW/通道（推算）。复用型在通道前加模拟开关与采样保持，让 M 个电极分时共享一路放大与量化链：1356 记录点的有源探针取 M=8，以 72 个 10 bit SAR ADC 服务 1440 通道，折合 1 个 ADC 对 20 通道，每像素 3 µW、每读出通道 45 µW(Raducanu et al., 2017, Sensors)。分时复用须为开关切换留建立时间，且像素内放不下抗混叠滤波器会引入噪声折叠，该文用 40 kHz 过采样与限带压制；串扰主要出现在复用器输出端的非选通通道上(Pérez-Prieto & Delgado-Restituto, 2021, Front Neurosci)。扩展靠菊花链：ADS1299 可共用 DIN 把 SPI 压到 4 根线，但要求外部时钟、偏置驱动不能跨器件共享，2 kSPS、4 MHz SCLK 下最多 10 片即 80 通道(TI, 2017, ADS1299 数据手册)。

**关键技术规格与性能。** 见下表，每行只对应一个型号，厂商标称与论文报告值分列。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 单芯片通道数与分辨率 | 4／6／8 通道，24 bit | ADS1299-4／-6／ADS1299 | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 通道间串扰 | −110 dB | ADS1299，fIN = 50 Hz 与 60 Hz | 厂商标称 | (TI, 2017, ADS1299 数据手册) |
| 单芯片通道数 | 16／32／64 通道 | RHD2216／RHD2132／RHD2164 | 厂商标称 | (Intan, 2026, RHD2000 产品页) |
| 每通道最高采样率 | 30 kS/s | RHD2000 系列 | 厂商标称 | (Intan, 2026, RHD2000 产品页) |
| 输入参考噪声 | 2.4 µV rms（典型） | RHD2000 系列 | 厂商标称 | (Intan, 2026, RHD2000 产品页) |
| 复用比与 ADC 配比 | M = 8；72 个 10 bit SAR ADC 对 1440 通道 | 1356 记录点有源探针 | 论文报告 | (Raducanu et al., 2017, Sensors) |
| 复用后功耗 | 3 µW／像素，45 µW／读出通道 | 同上 | 论文报告 | (Raducanu et al., 2017, Sensors) |
| 256 导系统级联方式 | 4 台 64 通道放大器级联，1024 S/s | 干电极 256 导帽 | 独立实测 | (Fiedler et al., 2021, Hum Brain Mapp) |

**接口与使用条件。** 参考与偏置是跨通道共用的：ADS1299 的 SRB1、SRB2 与 BIASIN 由 8 通道块共用，VINP/VINN 才各自独立，SRB 可把公共参考路由到全部输入构成 referential montage，BIAS\_SENSP/BIAS\_SENSN 选择参与共模取样的通道(TI, 2017, ADS1299 数据手册)。级联时四片 ADS1299 共用一只 2.048 MHz 外部时钟并共享 DRDY，以消除片内振荡器间漂移(Barras et al., 2026, Sensors)。64 导以上改走有源电极与同轴有源屏蔽：256 导干电极帽用 4 台 64 通道放大器级联，输入阻抗 >1 GΩ、CMRR >100 dB(Fiedler et al., 2021, Hum Brain Mapp)。成本：本轮未检索到可核验的整机价格量级。

**安全性、可靠性与适用限制。** 串扰须低于记录信号的 1% 才可与背景噪声相比而忽略；电极阻抗超过约 1.7 MΩ 时，电极-AFE 接口的通道间串扰会超出该限(Pérez-Prieto & Delgado-Restituto, 2021, Front Neurosci)。复用系统在开关电荷注入与时钟抖动下易建立不足并串到邻道。通道数抬升后瓶颈从芯片转到电极与线束：256 导实测干电极阻抗 532 ± 199 kΩ、失调 7.1 ± 46.6 mV，凝胶电极仅 24 ± 18 kΩ，准备时间分别为 19 ± 4 min 与 62 ± 9 min(Fiedler et al., 2021, Hum Brain Mapp)。128/256 导系统通道间同步误差的独立实测值，本轮未检索到可核验来源。

## 植入式神经记录 ASIC

**器件界定与功能。** 植入式神经记录 ASIC 是与电极阵列共封装、长期留在体内的定制芯片，把前置放大、滤波、数字化与编码集成在裸片上。(Yin et al., 2013, IEEE TBioCAS) 与「多通道采集与复用芯片」节的分界是后者讲商用 AFE 的通道组织，本节讲植入场景功耗、散热与寿命约束逼出来的做法。适用场景：需长期免维护、无经皮引线的皮层或深部电生理记录。

**物理结构与工作原理。** 前端用交流耦合或斩波稳定抑制电极失调，再以 ΣΔ 直接数字化完成量化。Yin 等的 100 通道全植入系统代表「完整植入体」一类做法：电子学封在钛壳与蓝宝石电磁窗内，150 kHz 感应链路为 200 mAh 锂电池充电，3.2–3.8 GHz FSK 以 48 Mbps 回传，整机 56×42×11 mm³、44.5 g；载频从 2 MHz 降到 150 kHz 正是为压低钛壳涡流发热，热设计由此直接改写电路参数。(Yin et al., 2013, IEEE TBioCAS) 省电一路靠把输入管偏置在亚阈值区取更大跨导；(Wang et al., 2024, Biosensors) 另一路靠像素内量化：Jang 等的 1024 通道芯片用 PPM 加 wired-OR 压缩，做到 268 nW/通道、36×36 µm²/通道。(Jang et al., 2024, IEEE JSSC)

**关键技术规格与性能。** 量级是单通道 µW 级、千通道总量 mW 级以下，边界由热学划定：综述归纳植入系统耗散超 40 mW 可使组织温升超 2 °C 并致细胞死亡，单通道宜限在 25–50 µW 以把温升压在 1 °C 以下。(Wang et al., 2024, Biosensors) 但整机不易达标：Yin 等的系统不充电时耗 30.2 mA@3 V（约 90 mW），其中 RF 发射 50 mW、控制 ASIC 10 mW（9 mW 给 VCSEL 驱动）、前置 ASIC 6 mW。(Yin et al., 2013, IEEE TBioCAS) 噪声与功耗不可解耦：由 NEF 式 Vni,rms·√(2Itot/(πUT·4kT·BW)) 可知，NEF 固定时 Vni,rms ∝ 1/√Itot（按该式推算），功耗翻倍只换约 30% 噪声下降，却按比例吃掉温升预算，只能向架构要效率。(Wang et al., 2024, Biosensors)

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| 通道数与单通道功耗 | 1024 通道，268 nW/通道 | 1024 通道记录 IC，28 nm CMOS，单 1 V 供电 | 论文报告 | (Jang et al., 2024, IEEE JSSC) |
| 单通道面积与噪声 | 36×36 µm²，7.4 µVrms（0.3–5 kHz） | 同上 | 论文报告 | (Jang et al., 2024, IEEE JSSC) |
| 全植入系统总功耗 | 30.2 mA@3 V（约 90 mW，不充电时） | Yin 等 100 通道系统整机 | 论文报告 | (Yin et al., 2013, IEEE TBioCAS) |
| 分模块功耗 | 前置 ASIC 6 mW@3 V；控制 ASIC 10 mW@3 V（含 9 mW VCSEL 驱动）；RF 发射 50 mW | 同上 | 论文报告 | (Yin et al., 2013, IEEE TBioCAS) |
| 前置放大器噪声与增益 | 2.83 µVrms（1 Hz–7.8 kHz），NEF 3.3，增益 200（46 dB） | 同上 | 论文报告 | (Yin et al., 2013, IEEE TBioCAS) |
| 单通道功耗建议上限 | 25–50 µW/通道对应温升 <1 °C；>40 mW 总耗散可致温升 >2 °C | 综述归纳，非单一器件实测 | 综述结论 | (Wang et al., 2024, Biosensors) |
| 器件外表面温升限值 | 不高于体温 2 °C | ISO 14708-1:2000 E，由 Yin 等引用 | 标准要求 | (Yin et al., 2013, IEEE TBioCAS) |
| 像素面积、功耗与失调容限 | 0.073/0.09 mm²；3.2/11.7 µW（含抽取滤波 3.5/14 µW）；满量程 125 mVpp，失调容限 ±62.5 mV | Jain 等 8 像素 ECoG 前端，180 nm CMOS，双电源 0.9/0.7 V，1.25/10 kHz 两档 | 论文报告 | (Jain et al., 2024, IEEE JSSC) |

**接口与使用条件。** 电极侧最苛刻的是直流失调：电极-组织界面在差分电极间可产生 1–2 V 失调，须靠串联电容隔断，否则增益余量被吃光。(Wang et al., 2024, Biosensors) 代价是电容占面积，且高通转折频率与伪迹恢复时间互相牵制；先把输入上调制再过电容，可让两者脱钩。(Jain et al., 2024, IEEE JSSC) 直流耦合加伺服回路可省掉耦合电容，但输入范围有限，伪迹仍会使前端饱和。(Jain et al., 2024, IEEE JSSC) 交流耦合还是安全屏障：阻断直流通路，避免单点失效把电源轨直流灌入组织，ISO 14708-3:2017 第 16.2 条把电极直流电流密度限在 0.75 µA/mm²。(Antoniadis & Constandinou, 2026, arXiv) 刺激时电极电流可达 ±5 mA、激励电压超过 10 V；传统对策是刺激期间 blanking 记录并加放电电路，但需同步与保护带，造成数据丢失。(Jain et al., 2024, IEEE JSSC) 交流耦合加直接数字化可把伪迹恢复压到 0.05–0.4 ms，比既有方案快 250 倍以上。(Jain et al., 2024, IEEE JSSC) 成本：全植入定制 ASIC 无公开单价，本轮未检索到可核验的批量成本数据。

**安全性、可靠性与适用限制。** 封装与散热是寿命瓶颈：长期植入需气密封装与生物相容材料，Yin 等的器件在猪与猴体内验证逾一年，属动物实验而非人体，且电池满电仅支撑 6.6 h。(Yin et al., 2013, IEEE TBioCAS) 已进入人体的记录系统多是有线方案：BrainGate 试验 14 名参与者的 20 个 96 通道 Utah 阵列经经皮 pedestal 引出，2319 次记录会话的平均阵列良率 35.6%。(Hahn et al., 2025, medRxiv 预印本) 因此实验室芯片的 µW/通道与千通道数字不能直接读成临床可用；无线全植入、千通道、长期稳定三者在同一器件上同时成立的人体证据，本轮未检索到。

## FPGA 与嵌入式处理器

**器件界定与功能。** 本节讨论 BCI 信号链的数字段载体：FPGA、MCU（Cortex-M 系列）、专用 DSP，以及把 ARM 硬核与可编程 fabric 集成在一颗芯片上的 SoC（如 Zynq-7000，PS 双核 Cortex-A9、PL 为 Artix-7／Kintex-7）。它位于「多通道采集与复用芯片」与「模数转换器（ADC）」之后、解码与刺激输出之前，把位流变成频带功率、事件时刻或控制指令。适用场景：从 8 通道干电极耳机的板载滤波，到百通道在体记录的实时解调与闭环刺激触发。

**物理结构与工作原理。** FPGA 滤波的实质不是「跑得更快的循环」，而是把每个抽头映射成一片乘法器：直接型 FIR 每个 tap 对应一片 DSP48，全并行吞吐为一样本每时钟；线性相位的对称系数用「先加后乘」可把 DSP 切片数近乎减半(FPGARelated, 2026, FPGA 术语表)。优势因此落在并行通道数与确定性延迟，不在主频。定点化是默认：多数设计用 16 或 18 bit 表示权重与状态，比浮点省 LUT/FF 与功耗；完整 Q 格式实现取 24 bit 数据字、约 16 bit 小数位，且位宽须全链一致(London, 2026, arXiv)。经验值为系数 16–18 bit、数据 24 bit、累加器再补 log2(N) 位。FIR 群延迟恒为 (N−1)/2 样本，N=65、48 kHz 时约 667 µs；CORDIC 以移位加法求幅相，适合 SSVEP 相位估计。

**关键技术规格与性能。** 选型变量是通道数、确定性延迟与功耗，不是 GHz。Zynq-7020 的 85 K 逻辑单元与 220 片 DSP 足以铺开数十通道并行滤波；另一端，仅 1280 逻辑单元的 iCE40LP1K 也能以分时共享结构跑完 128 通道棘波检测。主机软件平台的处理延迟常达数十毫秒，是整链最大项；改为片上固定步长后，10 通道内每步仍 <0.4 ms；最硬的对照是 128 通道 20 kSps 的 STM32H747 方案，棘波触发刺激闭环端到端仅 189±14 µs，比经主机 PC 快三个数量级——可见 MCU 在中等通道数下已足够，FPGA 的卖点是通道数与抖动可控。Cyton 用专有 2.4 GHz 而非 BLE，8 通道 250 Hz、16 通道 125 Hz 正是被带宽限制的结果。

| 参数或指标 | 数值／范围及单位 | 型号与测试条件 | 数值性质 | 来源 |
| --- | --- | --- | --- | --- |
| PL 逻辑资源 | 85 K 逻辑单元、4.9 Mb Block RAM、220 DSP 切片 | Zynq-7020 | 厂商标称 | (AMD, 2026, Zynq-7000 产品页) |
| PS 最高主频 | 766 MHz／866 MHz／1 GHz 三档（双核 Cortex-A9） | Zynq 7000S／7000 中低档／高阶器件 | 厂商标称 | (AMD, 2026, Zynq-7000 产品页) |
| 最小可用实现规模 | 1280 逻辑单元、16 个 4 kbit BRAM | Lattice iCE40LP1K，128 通道分时共享 | 论文报告值 | (Zhang et al., 2022, J Neural Eng) |
| 片上闭环端到端延迟 | 189±14 µs | STM32H747 + RHD2132，128 通道 20 kSps | 论文报告值 | (Liang et al., 2026, arXiv) |
| 主机平台处理延迟 | 数十毫秒（10's of ms） | [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]]／Matlab 类平台 | 论文报告值 | (Wilson et al., 2010, IEEE TBME) |
| 固定步长步进耗时 | 1 ms 步长下 6 通道 0.13±0.001 ms，10 通道 <0.4 ms | CLoSES 实时闭环平台 | 论文报告值 | (Zelmann et al., 2020, NeuroImage) |
| BLE 连接间隔与吞吐 | 7.5 ms–4.0 s，粒度 1.25 ms；20 字节载荷理论 236.7 kbit/s | BLE 4.0 | 论文报告值 | (Tosi et al., 2017, Sensors) |
| 无线约束下的采样率 | Cyton 8 通道 250 Hz；Cyton+Daisy 16 通道 125 Hz；Ganglion 4 通道 200 Hz | OpenBCI 板卡 | 厂商文档 | (OpenBCI, 2024, Cyton 硬件文档) |

**接口与使用条件。** AFE 到数字侧多为 SPI（DRDY 中断触发读帧）或 LVDS；采样时钟须由单一晶振分发到所有前端，PL 跨时钟域必须用异步 FIFO 加握手，否则周期性丢样。SoC 内 PS 与 PL 经 AXI4／AXI-Stream 互联，C/C++ 可经 Vitis HLS 综合成 IP 再进 Vivado block design，该流程已在 PYNQ-Z2 上跑通端到端推理(Banjo & Ghoraani, 2026, Sensors)。成本：未检索到可核验的一手报价，宜按每通道逻辑资源 × 片数估算。

**安全性、可靠性与适用限制。** 失效模式集中在四处：一是时钟抖动与采样同步丢失，多片 AFE 共享时钟与 DRDY 时若未握手会静默丢样，而 BLE 架构本身有非确定性延迟，难以多节点同步(Tosi et al., 2017, Sensors)；二是无线丢包，一个连接事件内可发包数受主机栈限制（Android 约 4 包、iOS 至多 6 包）；三是功耗超预算导致降频，FPGA 静态功耗不随负载下降，散热不足只能整体降时钟；四是固件与比特流版本不一致，须同版本烧写，否则寄存器映射错位产生无报错的错误输出。累加器位宽不足还会引起定点饱和削顶。证据不足处：SSVEP、P300 与运动想象各自的延迟容忍阈值未检索到一手实测，现有文献多以 0.1 s 与 1.0 s 两档仿真对比(LaRocco & Paeng, 2020, Front Neuroinform)。

## 相关节点

- [[TBF-BCI/ZH/知识节点/器件与硬件/信号链与植入封装/H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）|H-028 放大器与模拟前端（低噪声 仪表放大器 AFE）]]：本页的量化与复用环节的上游；噪声预算与 CMRR 在该节点处理，本页只承接其输出的模拟信号。
- [[TBF-BCI/ZH/知识节点/器件与硬件/非侵入电生理器件/H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）|H-001 EEG 电极类型（湿式 干式 半干式 主动被动 电容式 耳电 柔性）]]：电极数量与形态直接决定本页的通道数需求；高密度电极帽的通道上限由本页的复用与级联方案决定。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：采样率与抗混叠滤波次序的选择，本质是在对抗这条干扰谱；工频抑制也部分依赖数字侧陷波。
- [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]]：本页 FPGA 侧的实时滤波与该方法节点的离线处理是同一条链路的两端。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：采样率与带宽决定了这些频带能被完整保留还是被抗混叠滤波器截掉。
- 待建设：无线体域网的功耗与协议选型（本库暂未单列节点）；植入器件的生物相容性与长期封装可靠性（本库暂未建立）；BCI 系统的实时性与延迟预算（本库暂未单列节点）。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 模数转换器（ADC） | (Pachchigar, 2016, ADI 技术文章) | Pachchigar, M., 2016, Design Trade-offs of Using Precision SAR and Sigma-Delta Converters for Multiplexed Data Acquisition Systems | Analog Devices 技术文章, 2016-04-01 | https://www.analog.com/en/resources/technical-articles/precision-sar-sigma-delta-converters.html | 厂商文档 | 支持 SAR 与 ΣΔ 架构机制对比、ΣΔ 转换需 2^N 样本、SAR 零延迟与抗混叠需求、ΣΔ 输出数据率低于建立时间；为厂商技术文章而非独立实测，不含噪声实测数据 |
| 模数转换器（ADC） | (Contadini, 2003, ADI) | Contadini, F., 2003, Sigma-Delta ADCs Tutorial | Analog Devices 技术文章, 2003-01-31 | https://www.analog.com/en/resources/technical-articles/sigmadelta-adcs-tutorial.html | 厂商文档 | 支持过采样、噪声整形、抽取滤波原理；给出 SNR=6.02N+1.76 dB、一阶调制器每倍频程 9 dB、四倍过采样 6 dB、1 bit 时 7.78 dB；公式性质为理论推算，不是某型号实测 |
| 模数转换器（ADC） | (TI, 2023, SBAA230) | Texas Instruments, 2023, Digital Filter Types in Delta-Sigma ADCs | TI 应用报告 SBAA230A, 2017-05 首版, 2023-03 修订 | https://www.ti.com/document-viewer/lit/html/SBAA230 | 厂商文档 | 支持「抽取滤波器把码率降回奈奎斯特率」与应用报告范围；本页仅引用其绪论级论述，未取用具体滤波器系数 |
| 模数转换器（ADC） | (TI, 2017, ADS1299 数据手册) | Texas Instruments, 2017, ADS1299-x Low-Noise, 4-, 6-, 8-Channel, 24-Bit Analog-to-Digital Converter for EEG and Biopotential Measurements | TI 数据手册 SBAS499C（Rev. C）, 2012 首版, 2017-01 修订 | https://www.ti.com/document-viewer/ADS1299/datasheet | 数据手册 | 支持 24 bit、250–16000 SPS、PGA=24 下 250 SPS 噪声 0.14 μV\_RMS/0.98 μV\_PP（−3 dB 带宽 65 Hz）、ENOB 19.85 bit，16 kSPS 时 1.66 μV\_RMS/ENOB 16.28 bit；均为厂商标称典型值（TA=25 ℃、输入短接、≥1000 点平均），非独立实测；ENOB 与 noise-free bits 为两条不同公式 |
| 模数转换器（ADC） | (Han et al., 2022, Sensors) | Han, Y., Liu, W., Zhang, X., Wang, X., Liu, X., Liu, Y., 2022, A Wide Dynamic Range Sigma-Delta Modulator for EEG Acquisition Using Randomized DWA and Dynamic-Modulated Scaling-Down Techniques | Sensors, 23(1): 201 | https://doi.org/10.3390/s23010201 | 原始研究 | 支持 EEG 幅度量级 1–100 μV、EEG ADC 需高分辨率与宽动态范围、SAR 受电容失配限制的同精度论述；论文为 180 nm CMOS 二阶 4-bit ΣΔ 调制器（1500 Hz 带宽、SNDR 118.1 dB、DR 126 dB、1.6 mW），其数值属单芯片报告值，不能外推到商用 AFE |
| 模数转换器（ADC） | (Biosemi, 2026, FAQ) | BioSemi, 2026, FAQ: Is BioSemi going to produce systems with more than 16-bit resolution? / Can we adjust the filter settings | BioSemi 厂商 FAQ 网页（无标注出版日期，2026 年访问） | https://www.biosemi.com/faq/more\_than\_16bit.htm | 厂商文档 | 支持 1 μV 步长下 16 bit 仅覆盖 ±33 mV、需约 20 bit 覆盖 ±500 mV、Ag-AgCl 失调十几 mV 而异种金属达数百 mV、ΣΔ 位数意义有限应以动态范围衡量；另有 https://www.biosemi.com/faq/adjust\_filter.htm 说明 ActiveTwo 数字低通为 −3 dB 落在 1/5 采样率处的五阶 CIC；属厂商经验与自家产品说明，非同行评议研究 |
| 模数转换器（ADC） | (ADI, 2026, AD7768 产品页) | Analog Devices, 2026, AD7768: 8-/4-Channel, 24-Bit, Simultaneous Sampling, Sigma-Delta ADC with Power Scaling | Analog Devices 产品页（无标注发布年份，2026 年访问） | https://www.analog.com/cn/products/ad7768.html | 厂商文档 | 支持 110.8 kHz 输入带宽下 108 dB 动态范围、Fast/Median/Eco 三档每通道功耗 51.5/27.5/9.375 mW；为产品页标称值，未取数据手册完整测试条件，不能与 ADS1299 参数拼接 |
| 多通道采集与复用芯片 | (TI, 2017, ADS1299 数据手册) | Texas Instruments, 2017, ADS1299-x Low-Noise, 4-, 6-, 8-Channel, 24-Bit, Analog-to-Digital Converter for EEG and Biopotential Measurements datasheet (Rev. C, SBAS499C) | Texas Instruments 数据手册, 2017 | https://www.ti.com/document-viewer/ADS1299/datasheet/specifications | 数据手册 | 支持 4/6/8 通道与 24 bit、−110 dB 串扰、八通道 39 mW、SRB1/SRB2 与 BIASIN 共用、菊花链 10 片上限；全为厂商标称，未做独立实测 |
| 多通道采集与复用芯片 | (Intan, 2026, RHD2000 产品页) | Intan Technologies, 2026, RHD2000 Series Digital Physiology Interface Chips 产品页 | Intan Technologies 厂商产品页, 2026 | https://intantech.com/products\_RHD2000.html | 厂商文档 | 支持 RHD2216/2132/2164 的 16/32/64 通道、每通道 30 kS/s 上限、2.4 µV rms 典型噪声；为产品页标称值，未含完整数据手册测试条件 |
| 多通道采集与复用芯片 | (Raducanu et al., 2017, Sensors) | Raducanu B. C., Yazicioglu R. F., Lopez C. M., et al., 2017, Time Multiplexed Active Neural Probe with 1356 Parallel Recording Sites | Sensors, 17(10):2388 | https://doi.org/10.3390/s17102388 | 原始研究 | 支持 M=8 分时复用、72 个 10 bit SAR ADC 对 1440 通道、3 µW/像素与 45 µW/读出通道、噪声折叠与 40 kHz 过采样；为单一原型芯片的在体/电学结果，不外推到其他架构 |
| 多通道采集与复用芯片 | (Pérez-Prieto & Delgado-Restituto, 2021, Front Neurosci) | Pérez-Prieto N., Delgado-Restituto M., 2021, Recording Strategies for High Channel Count, Densely Spaced Microelectrode Arrays | Front Neurosci, 15:681085 | https://doi.org/10.3389/fnins.2021.681085 | 综述 | 支持串扰须低于信号 1%、TDM 复用器输出端非选通通道串扰、[[TBF-BCI/ZH/知识节点/概念与原理/测量物理与材料/电极阻抗\|电极阻抗]] >1.7 MΩ 时接口串扰超限；为综述归纳，原始数据来自其引用的仿真研究 |
| 多通道采集与复用芯片 | (Fiedler et al., 2021, Hum Brain Mapp) | Fiedler P., Fonseca C., Supriyanto E., Zanow F., Haueisen J., 2021, A high-density 256-channel cap for dry electroencephalography | Hum Brain Mapp, 43(4):1295-1308 | https://doi.org/10.1002/hbm.25721 | 原始研究 | 支持 256 导系统由 4 台 64 通道放大器级联、1024 S/s、输入阻抗 >1 GΩ 与 CMRR >100 dB、干/凝胶电极阻抗与失调及准备时间对比；为 30 名受试者的单中心实测 |
| 多通道采集与复用芯片 | (Barras et al., 2026, Sensors) | Barras M., Booth L., Bateson A. D., Asghar A. U. R., et al., 2026, Toward Mobile Neuroimaging: Design of a Multi-Modal EEG/fNIRS Instrument for Real-Time Use | Sensors, 26(4):1342 | https://doi.org/10.3390/s26041342 | 原始研究 | 支持四片 ADS1299 共用 2.048 MHz 外部时钟与共享 DRDY、独立片选以消除片间漂移；为系统设计报告，未给出通道间同步误差的定量实测 |
| 植入式神经记录 ASIC | (Yin et al., 2013, IEEE TBioCAS) | Yin M, Borton DA, Aceros J, Patterson WR, Nurmikko AV | IEEE Trans Biomed Circuits Syst, 2013, 7(2):115–128 | 10.1109/TBCAS.2013.2255874（作者稿镜像 https://pmc.ncbi.nlm.nih.gov/articles/PMC3904295） | 原始研究 | 100 通道全植入无线宽带记录系统：钛壳+蓝宝石电磁窗、150 kHz 感应充电、3.2–3.8 GHz FSK 48 Mbps 回传、56×42×11 mm³/44.5 g、不充电时 30.2 mA@3 V、前置 ASIC 6 mW@3 V、控制 ASIC 10 mW@3 V（含 9 mW VCSEL 驱动）、RF 50 mW、前置噪声 2.83 µVrms/NEF 3.3、满电 6.6 h；验证限于猪与猴动物实验，不能当作人体长期安全数据 |
| 植入式神经记录 ASIC | (Jang et al., 2024, IEEE JSSC) | Jang M, Hays M, Yu WH, Lee C, 等 | IEEE J Solid-State Circuits, 2024, 59(4):1123–1136 | 10.1109/JSSC.2023.3344798（作者稿镜像 https://pmc.ncbi.nlm.nih.gov/articles/PMC11463976） | 原始研究 | 1024 通道数据压缩型记录 IC：像素内 PPM 比较器+全局单斜 ADC、wired-OR 有损压缩；268 nW/通道、36×36 µm²/通道、7.4 µVrms（0.3–5 kHz）、单 1 V 供电、28 nm CMOS；属实验室芯片（离体数据验证），非临床植入 |
| 植入式神经记录 ASIC | (Jain et al., 2024, IEEE JSSC) | Jain A, Fogleman E, Botros P, Vatsyayan R, 等 | IEEE J Solid-State Circuits, 2024, 60(3):894–907 | 10.1109/JSSC.2024.3508544（作者稿镜像 https://pmc.ncbi.nlm.nih.gov/articles/PMC12077843） | 原始研究 | 4×2（8 像素）像素内二阶 CT-ΔΣ 直接数字化 ECoG 前端：交流耦合+上调制、亚毫秒刺激伪迹恢复（0.05/0.4 ms，>250× 快于既有方案）、3.5/14 µW 每像素（含抽取滤波）、0.073/0.09 mm²、IRN 5.9/6 µVrms、满量程 125 mVpp、失调容限 ±62.5 mV、DC 输入阻抗 304/38 MΩ、180 nm CMOS 双电源 0.9/0.7 V；在体证据为大鼠 |
| 植入式神经记录 ASIC | (Wang et al., 2024, Biosensors) | Wang Z, Wang X, Shu G, Yin M, Huang S, 等 | Biosensors (Basel), 2024, 14(2):111 | 10.3390/bios14020111（作者稿镜像 https://pmc.ncbi.nlm.nih.gov/articles/PMC10887131） | 原始研究（含转引的综述性归纳） | 提供热学约束的归纳数字（>40 mW 致温升 >2 °C；25–50 µW/通道对应 <1 °C）、电极-组织界面 1–2 V 直流失调与交流耦合必要性、NEF 定义式；热学数字系转引他人结论而非其本人实测 |
| 植入式神经记录 ASIC | (Antoniadis & Constandinou, 2026, arXiv) | Antoniadis C, Constandinou TG | arXiv 预印本 2608.10361 | https://arxiv.org/html/2608.10361 | 预印本（未经同行评审） | 交流耦合前端切断电极直流通路与单点失效安全论证；引 ISO 14708-3:2017 第 16.2 条电极直流电流密度限 0.75 µA/mm²（对应 8533 µm² 电极约 6.4 nA）；文中通道面积与噪声为 corner/MC 仿真，不作实测引用 |
| 植入式神经记录 ASIC | (Hahn et al., 2025, medRxiv 预印本) | Hahn NV, Stein E, Donoghue JP, Simeral JD, Hochberg LR, Willett FR, 等（BrainGate Consortium） | medRxiv 预印本 2025.07.02.25330310 | 10.1101/2025.07.02.25330310（作者稿镜像 https://pmc.ncbi.nlm.nih.gov/articles/PMC12236888） | 预印本（未经同行评审） | 已进入人体的记录系统现状：14 名参与者、20 个 96 通道 Utah 阵列、2319 次记录会话、平均阵列良率 35.6%；经皮 pedestal 有线引出，用于说明实验室芯片指标不等于临床可用 |
| FPGA 与嵌入式处理器 | (AMD, 2026, Zynq-7000 产品页) | AMD (Xilinx), 2026, Zynq-7000 SoC 产品页 | AMD 官方产品页, 2026 | https://www.amd.com/en/products/adaptive-socs-and-fpgas/soc/zynq-7000.html | 厂商文档 | 支持 Z-7020 的 85 K 逻辑单元、4.9 Mb Block RAM、220 DSP 切片与 Zynq 7000 系列 PS 最高主频 766 MHz／866 MHz／1 GHz、双核 Cortex-A9、28 nm；为厂商标称，未含功耗与实测延迟 |
| FPGA 与嵌入式处理器 | (Zhang et al., 2022, J Neural Eng) | Zhang Z., Savolainen O. W., Constandinou T. G., 2022, Algorithm and hardware considerations for real-time neural signal on-implant processing | J Neural Eng, 19(1):016029 | https://doi.org/10.1088/1741-2552/ac5268 | 原始研究 | 支持 Lattice iCE40LP1K 仅 1280 逻辑单元与 16 个 4 kbit BRAM 即可用分时共享结构实现 128 通道棘波检测，并与 Cortex-M0+ 跨平台对比；为单一算法案例的 FPGA/MCU 实现对比，未给出闭环端到端延迟 |
| FPGA 与嵌入式处理器 | (Liang et al., 2026, arXiv) | Liang 等, 2026, An Open-Architecture Dual-Core STM32-Based Neural Interface with Low-Latency On-Device AI for Neuromodulation Applications | arXiv 预印本 2611.15942 | https://arxiv.org/html/2611.15942v1 | 原始研究 | 支持 STM32H747（Cortex-M7 480 MHz + Cortex-M4 240 MHz）配 RHD2132/RHS2116 实现 128 通道 20 kSps、64 刺激通道，棘波触发刺激闭环端到端 189±14 µs，比主机 PC 通路快三个数量级；为预印本自测，未经独立复现 |
| FPGA 与嵌入式处理器 | (Wilson et al., 2010, IEEE TBME) | Wilson J. A., Macefield V. G., et al., 2010, A procedure for measuring latencies in brain-computer interfaces | IEEE Trans Biomed Eng, 57(7):1785-1797 | https://doi.org/10.1109/TBME.2010.2047259 | 原始研究 | 支持系统延迟=ADC 延迟+处理延迟+输出延迟的定义、处理延迟可达数十毫秒且为最大项、不同主机音频/视频输出延迟差异（16.58±1.62 ms 与 40.45±2.35 ms）；为 [[TBF-BCI/ZH/知识节点/系统与产品/非侵入与软件平台/BCI2000\|BCI2000]]/Matlab 类软件平台实测，不代表 FPGA 实现 |
| FPGA 与嵌入式处理器 | (Zelmann et al., 2020, NeuroImage) | Zelmann R., et al., 2020, CLoSES: A platform for closed-loop intracranial stimulation in humans | NeuroImage, 223:117314 | https://doi.org/10.1016/j.neuroimage.2020.117314 | 原始研究 | 支持 1 ms 固定步长下 6 通道采集+特征+检测 0.13±0.001 ms、10 通道每步 <0.4 ms、2 kHz 采样每步 <0.25 ms，以及特征数增加后步长超限（>5 通道相干性即超 1 ms）；为实时闭环平台自测，端到端含检测窗故达数百毫秒 |
| FPGA 与嵌入式处理器 | (Tosi et al., 2017, Sensors) | Tosi J., Taffoni F., Santacatterina M., Sannino R., Formica D., 2017, Performance Evaluation of Bluetooth Low Energy: A Systematic Review | Sensors, 17(12):2898 | https://doi.org/10.3390/s17122898 | 综述 | 支持 BLE 连接间隔 7.5 ms–4.0 s、粒度 1.25 ms、20 字节载荷理论最大吞吐 236.7 kbit/s、单包往返约 675 µs，以及 BLE 架构固有的非确定性延迟不利于节点同步；为文献汇总，非单一平台实测 |
| FPGA 与嵌入式处理器 | (OpenBCI, 2024, Cyton 硬件文档) | OpenBCI, 2024, Cyton Board 硬件与 SDK 文档 | OpenBCI 官方文档 docs.openbci.com | https://docs.openbci.com/FAQ/HardFAQ/ | 厂商文档 | 支持 Cyton 8 通道 250 Hz、Cyton+Daisy 16 通道 125 Hz、Ganglion BLE 4 通道 200 Hz，及「采样率受蓝牙带宽限制」；为厂商自述规格，未给出实测丢包率与链路吞吐 |
| FPGA 与嵌入式处理器 | (Banjo & Ghoraani, 2026, Sensors) | Banjo O., Ghoraani B., 2026, A Cascaded Quantized Spiking Neural Network for Real-Time ECG Arrhythmia Detection on Edge Hardware | Sensors, 26(12):3723 | https://doi.org/10.3390/s26123723 | 原始研究 | 支持 PYNQ-Z2（Zynq-7020）上用 Vitis HLS 2025.1 生成 IP、再经 Vivado 集成单比特流部署、INT8 全整数推理，并以外部功率计与 Vivado 后实现功耗报告核验资源与功耗；为 ECG 而非神经信号案例，不可直接外推到脑电指标 |
| FPGA 与嵌入式处理器 | (London, 2026, arXiv) | London J., 2026, Neuromorphic FPGA Design for Digital Signal Processing | arXiv 预印本 2601.07069 | https://arxiv.org/abs/2601.07069 | 原始研究 | 支持 FPGA 上多数脉冲/神经形态设计采用 16 或 18 bit 定点、Q 格式默认 24 bit 数据字与约 16 bit 小数位、小数位宽须全链一致，及 FIR 直接型每抽头对应一片 DSP 切片的映射关系；为教学性 Verilog/LTSpice 仿真，未给出芯片实测资源与功耗 |
| FPGA 与嵌入式处理器 | (FPGARelated, 2026, FPGA 术语表) | FPGARelated.com, 2026, FIR Filter — FPGA Glossary | FPGARelated.com 技术词条, 2026 | https://www.fpgarelated.com/glossary/fir-filter | 厂商文档 | 支持 FIR 群延迟 (N−1)/2 个样本、N=65 在 48 kHz 下约 667 µs、线性相位对称系数的先加后乘可将 DSP 切片数近乎减半、资源复用与全并行架构的吞吐—面积折中；为工程词条而非原始测量 |
| FPGA 与嵌入式处理器 | (LaRocco & Paeng, 2020, Front Neuroinform) | LaRocco J., Paeng D.-G., 2020, Optimizing Computer–Brain Interface Parameters for Non-invasive Brain-to-Brain Interface | Front Neuroinform, 14:1 | https://doi.org/10.3389/fninf.2020.00001 | 原始研究 | 支持以 0.1 s 与 1.0 s 两档延迟做仿真对比、短延迟档 ITR 更高、窗口更新率 100 ms 与 1 s 窗长设定；为纯仿真研究，明确承认缺乏实验数据，不能作为延迟阈值的实测依据 |
