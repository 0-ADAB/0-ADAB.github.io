---
publish: true
type: method
title: "深度解码模型族（EEGNet/RNN-TCN/Transformer/自监督/基础模型）"
description: "BCI 解码的五类现代模型：EEGNet 以紧凑卷积核嵌入脑电先验，RNN 与 TCN 处理时序依赖，Transformer 用注意力替代循环，自监督与基础模型试图用大规模无标注数据换取跨被试泛化；共同瓶颈不是结构而是数据量与评估口径。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 深度解码模型族（EEGNet/RNN-TCN/Transformer/自监督/基础模型）

> **一句话定义：** 深度解码模型族指用可学习的多层网络替代手工特征与浅层分类器，直接从小段神经信号回归到类别、轨迹或文本的模型家族，其价值取决于能否在**每被试仅数十试次**的 BCI 数据条件下胜过 CSP 加线性分类器 (Lotte et al., 2018, J Neural Eng)。

## 快速理解

这一页最容易犯的错，是把「模型结构先进」当成「解码效果更好」。在 BCI 上，一个 EEGNet 与一个调好参数的 FBCSP + LDA 在同一份数据上的差距，通常小于**预处理方式、评估协议、被试划分**带来的差距 (Schirrmeister et al., 2017, Hum Brain Mapp)。所以读每一节时，请把注意力放在四个约束上。

第一是**数据量的量级**。深度模型在计算机视觉里靠百万级样本取胜，而 BCI 的典型场景是：一个被试、一次校准、每类 20–60 个试次，合计几百个样本、几千到几万个时间点。EEGNet 之所以被广泛采用，正是因为它把参数量压到约几千、把脑电的通道-时间-频率结构写进卷积核，从而在这个量级上仍能训练 (Lawhern et al., 2018, J Neural Eng)。任何参数量上到百万级的结构，在没有跨被试预训练的前提下，都很难在这个数据量上稳定收敛。

第二是**跨被试泛化才是真问题**。被试内的离线交叉验证准确率可以很高，但临床与消费级 BCI 的痛点是新用户开箱可用。跨被试（leave-one-subject-out）设置下，多数深度模型的准确率会明显回落，落回甚至低于被试内调参的经典方法。自监督与基础模型这一支的全部动机，就是试图用大规模无标注脑电预训练来填这个缺口——但这一支的证据目前仍以离线基准为主，尚未在在线闭环中确立。

第三是**输入表示的差异比结构差异更大**。同一份原始波形、时频图、或空间滤波后的特征张量喂给同一个网络，结果可以差出十个百分点。所以「某模型在某数据集上达到多少」这句话，离开输入表示与预处理就不成立。

第四是**评估口径不统一**。离线重放（把已录数据喂进模型）与在线闭环（模型输出实时驱动反馈）之间常存在系统性落差；同一模型在不同论文里的「SOTA」也常因比较对象不同而不可比。这正是 MOABB 这类统一基准存在的理由 (Jayaram & Barachant, 2018, J Neural Eng)。

阅读路径：先读 EEGNet（最小可用基线，其余各节都以它为对照），再读 RNN/TCN（时序建模），再读 Transformer（长程依赖但更吃数据），最后读自监督与基础模型（跨被试泛化的当前前沿，也是证据最弱的一环）。

## EEGNet 与脑电卷积网络

### 网络结构与关键设计

EEGNet 的可学习部分只有两块卷积。第一块用 $F_1$ 个长度约等于采样率一半的时间卷积核（128 Hz 数据上约 0.5 s）提取带通特征，紧接一层深度卷积（depthwise convolution）在通道维做空间滤波，深度乘子 $D$ 决定每个时间滤波器配几组空间权重，从而把共空间模式（common spatial pattern, CSP）与滤波器组 CSP 的思路写进网络；随后是批归一化、指数线性单元（exponential linear unit, ELU）、平均池化与 Dropout。第二块是可分离卷积（深度卷积加逐点卷积），经同样正则化后展平接全连接与 softmax，分类层加 max-norm 约束，卷积层不带偏置 (Lawhern et al., 2018, J Neural Eng)。由此参数量压到几千量级：P300 数据集上 EEGNet-8,2 为 2258 个参数，同一实验中的 ShallowConvNet 为 104002、DeepConvNet 为 174127 (Lawhern et al., 2018, J Neural Eng)。常被与之并列的 ShallowConvNet 并非同一思路：它在卷积后显式做平方、平均池化与对数变换以模拟频带功率，EEGNet 不计算功率 (Schirrmeister et al., 2017, Hum Brain Mapp)。

### 输入表示

输入是未经手工特征工程的原始波形张量，形状为通道数乘时间点数，卷积同时跨越通道与时间两个轴。原文四个数据集全部重采样到 128 Hz，带通分别为 1–40 Hz（P300、ERN）、0.1–40 Hz（MRCP）与 4–40 Hz（[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]]，即 BCI Competition IV 2a），此外不做频带分解 (Lawhern et al., 2018, J Neural Eng)。这与滤波器组共空间模式（filter bank CSP, FBCSP）必须先显式划分子带、逐带求 CSP 再拼接特征形成对照：EEGNet 让第一层时间卷积自学带通，代价是频率选择性由核长决定，长度 $T$ 的核在频域的分辨率量级为 $1/T$，0.5 s 的核难以分辨窄带节律，官方实现亦提示核长与两级池化长度须随采样率成比例缩放 (Lawhern et al., 2018, GitHub)。

### 训练策略与数据需求

训练采用被试内（within-subject）设置，损失为交叉熵，优化器为 Adam，原文训练 500 轮并以验证集早停保留最优权重，Dropout 在被试内取 0.5、跨被试取 0.25 (Lawhern et al., 2018, J Neural Eng)。四个数据集规模分别为 P300 15 名被试约 2000 试次、ERN 26 名被试 340 试次、MRCP 13 名被试约 1100 试次、[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]] 9 名被试 288 试次，可见该结构能在每名被试数百试次的量级上收敛 (Lawhern et al., 2018, J Neural Eng)。它被广泛采用的原因不是单范式最优，而是一套结构同时跑通 P300、ERN、MRCP 与感觉运动节律四类范式；在运动想象数据集上 EEGNet-8,2 与 FBCSP 表现相近，未显著超越 (Lawhern et al., 2018, J Neural Eng)。

### 跨被试泛化表现

原文的跨被试协议须说明：P300 与 MRCP 随机取 4 名被试做验证、1 名被试做测试、其余训练，重复 30 折；ERN 使用公开竞赛数据的 10 名测试被试；运动想象对每名被试从另外 5 名被试取训练、3 名验证，共 90 折 (Lawhern et al., 2018, J Neural Eng)。原文结论是被试内模型普遍优于跨被试模型，跨被试需额外适配而非开箱即用；ERN 上传统的 xDAWN 加正则化逻辑回归在跨被试条件下显著优于所有卷积网络，是该结构通用性最明显的反例 (Lawhern et al., 2018, J Neural Eng)。第三方结果方向并不一致：有研究在四类运动想象的跨被试验证下报告 EEGNet 比 FBCSP 高约 25% 且差异显著，摘要未给被试数 (Zancanaro et al., 2021, IEEE CIBCB)；另有研究在 BCI Competition IV 2a（9 名被试）上报告被试内经典方法 68.58%±13.76 优于 EEGNet，而留一被试协议下 EEGNet 为 68.20%±12.13 反而更强 (Aktar et al., 2026, IEEE QPAIN)。

### 可复现要点

官方实现在 arl-eegmodels 仓库，入口为 EEGNet(nb\_classes, Chans=64, Samples=128, dropoutRate=0.5, kernLength=64, F1=8, D=2, F2=16, norm\_rate=0.25)，默认参数即 EEGNet-8,2，仓库另存 EEGNet\_old 与 EEGNet\_SSVEP 变体，引用时须指明版本 (Lawhern et al., 2018, GitHub)。复现最易被忽略的是实现间默认值差异：braindecode 的实现默认 Dropout 为 0.25，批归一化动量与 eps 亦不同于 Keras 版，直接对比两个实现得到的差距可能来自正则化强度而非结构 (Braindecode developers, 2026, GitHub)，因此跨实现比较至少须固定 $F_1$、$D$、$F_2$、时间核长、两级池化长度、Dropout 比例与归一化超参数。至于统一基准上的头对头比较，现有检索范围内只核到上述两项第三方研究与一项覆盖 36 个公开数据集的大规模复现，后者据其摘要指出深度学习流水线整体仍不及黎曼几何方法，未见在相同预处理与交叉验证下同时运行 EEGNet 与调参良好 FBCSP+LDA 的公开基准 (Chevallier et al., 2024, arXiv)。

## 循环神经网络与 LSTM 神经解码

### 网络结构与关键设计

循环神经网络（recurrent neural network, RNN）以 $h_t=f(Wx_t+Uh_{t-1})$ 沿时间递推，参数量与序列长度无关，代价是梯度须沿时间反传。长短期记忆网络（long short-term memory, LSTM）另设细胞状态 $c_t$，用输入门、遗忘门、输出门三个乘性门控控制写入、保留与读出，使误差经常数误差传送带回流，可桥接逾千步时滞 (Hochreiter et al., 1997, Neural Comput)；门控循环单元（gated recurrent unit, GRU）把输入门与遗忘门并为更新门、另设重置门 (Cho et al., 2014, Proc Conf Empir Methods Nat Lang Process)。BCI 中它有两类须分开的用途：作解码器时吃神经特征、吐运动学参数或文本；作语言模型时吃已输出字符、吐下一字符概率，与神经信号无关。后者在拼写器中多以 n-gram 实现 (Speier et al., 2012, J Neural Eng)，把循环网络本身用作拼写器字符级语言模型的直接研究，本页检索范围内未见。

### 输入表示

解码器侧输入是时间 × 特征的二维张量，行为 bin：皮层内阵列常用 $20$ ms 分箱的阈值穿越计数并逐通道平滑 (Willett et al., 2021, Nature)，EEG 与 ECoG 侧多用频带功率，分箱与平滑口径各异。语言模型侧输入是离散字符序列，一个 token 对应一次选择，节奏由被试点击速度决定，居家 ALS 用户实测为每分钟至少六字符 (Speier et al., 2017, Brain Comput Interfaces)，与 $50$ 字符每秒量级的神经 bin 相差两个数量级以上，隐藏单元数与截断长度不可互搬。还须交代输入是否平滑、标准化统计量取自哪个集合、bin 边界是否与事件对齐，这三项决定离线重放与在线闭环能否对上。

### 训练策略与数据需求

训练按时间截断的反向传播（backpropagation through time, BPTT）进行，梯度沿序列累积，长序列既占显存又易爆炸，须按固定长度截断并跨批传递隐状态，截断长度本身即超参；按范数裁剪梯度是抑制爆炸的常用手段 (Pascanu et al., 2013, arXiv)。输出为文本时训练用真实上一字符、推理用自产字符，分布不一致使误差沿序列累积，需以计划采样（scheduled sampling）逐步过渡 (Bengio et al., 2015, arXiv)。神经解码中常与卡尔曼滤波（Kalman filter）对比，后者是线性高斯状态空间模型，参数可由闭式解从少量数据学得 (Wu et al., 2006, Neural Comput)；两只恒河猴的 center-out 任务里，$96$ 通道阵列、$300$ 至 $500$ 个试次训练、ABA 区组交替，用 FORCE 规则训练的循环解码器以目标获取时间计显著优于速度卡尔曼滤波，并能在随机点对点任务上继续工作 (Sussillo et al., 2012, J Neural Eng)。

### 跨被试泛化表现

循环结构本身不含跨被试机制，被试间差异只能靠数据覆盖、对齐或微调消化。可核验的量化来自 CNN-LSTM 混合模型：PhysioNet EEGMMI 上按严格被试无关协议，$4$ s 试次五折交叉验证下二分类 $82.63\%$、四分类 $74.10\%$，留一被试下三分类均值 $74.9\%$；零样本迁移到 ISLab-MI 时三分类 $64.60\%$、四分类 $63.02\%$，用每 session $20\%$ 数据做被试特异微调后回升至 $81.38\%$ 与 $73.48\%$ (Zini et al., 2026, Sensors)，增益来自目标被试的少量标注而非结构本身，且系原论文自报，本页检索范围内未见 MOABB 一类统一基准的第三方复现 (Jayaram et al., 2018, J Neural Eng)。循环解码器对记录漂移的稳健性有闭环证据，但那属同一被试的时间维度而非被试维度 (Sussillo et al., 2016, Nat Commun)。语言模型侧相反，六名 ALS 患者居家使用时语言模型对每名被试的离线结果均有改善 (Speier et al., 2017, Brain Comput Interfaces)，该收益不依赖个体神经解剖。

### 可复现要点

最小报告集应含隐藏单元数、层数、门控类型、序列切分长度与隐状态是否跨段传递、优化器与梯度裁剪阈值，以及是否使用教师强制（teacher forcing）及其调度 (Bengio et al., 2015, arXiv)。已发表工作报告并不齐整：闭环 iBCI 的循环解码器有用 FORCE 这类递归最小二乘规则训练的，并非 BPTT，超参与收敛判据完全不同，只写「RNN 解码器」不足以复现 (Sussillo et al., 2012, J Neural Eng)。作语言模型时须报语料来源与规模、字符集与困惑度，否则无从判断先验强度。比较拼写增益还须区分在线与离线：单被试 T5、被试内留句评估下，在线原始字符错误率 $5.9\%$，加离线语言模型重打分后 $0.89\%$，完全离线的双向循环模型加语言模型 $0.17\%$，三者口径不同不可混引 (Willett et al., 2021, Nature)。

## 时间卷积网络（TCN）

### 网络结构与关键设计

TCN 的骨架是一维全卷积叠加因果卷积：第 $l$ 层在时刻 $t$ 的输出只由 $t$ 及之前的样本决定，绝不读取未来；其上再叠膨胀，核以间隔 $d$ 跨越历史，单层有效历史为 $(k-1)d$，膨胀因子按 $2^k$ 逐层加倍时感受野随层数指数增长而参数量只线性增加 (Bai et al., 2018, arXiv)。残差块由膨胀因果卷积、权重归一化、激活与 dropout 组成，再用 $1\times1$ 卷积把输入直连输出，使深层堆叠仍可训练，这套结构源自 WaveNet 的自回归生成 (van den Oord et al., 2016, arXiv)。相对循环网络，它的卖点是工程性质而非精度：训练时全序列并行计算，不必沿时间串行展开；代价是没有循环状态可携带，推理须把整段历史作为输入 (Bai et al., 2018, arXiv)。因果性在 BCI 里尤其要紧：普通一维 CNN 用居中填充保持长度，卷积核在 $t$ 两侧取样，实际用到了未来；离线重放把整段试次一次喂入，边界处的偷看不会暴露，指标偏高，而在闭环中未来样本尚不存在，同样权重只能以零填充应对，输入分布与训练不一致，性能随即塌陷。因果卷积把可用信息与在线可得信息对齐，这是它与普通一维 CNN 的实质区别 (Ingolfsson et al., 2020, IEEE Int Conf Syst Man Cybern)。

### 输入表示

输入是以时间为行、特征为列的二维张量。BCI 中 TCN 很少直接吃裸波形：EEG-TCNet 把 $22$ 通道、$4.5$ s ($250$ Hz 下 $1125$ 点) 的原始片段先送进三层前端，时间卷积学频率滤波器、深度卷积学空间滤波器、可分离卷积做逐特征图的时间摘要，压成时间 × 特征图后再进 TCN，全程只按训练集统计做逐通道零均值单位方差标准化，不加额外带通 (Ingolfsson et al., 2020, IEEE Int Conf Syst Man Cybern)。若直接喂多通道原始波形，通道维被当作特征维，膨胀卷积只沿时间轴作用，通道间关系须由前端卷积或图结构另行建模。标准化统计量须在训练集上估计后冻结，在线沿用同一组均值方差，逐试次重估会带来分布漂移。

### 训练策略与数据需求

膨胀因子常取 $d=2^k$，核长常取 $2$ 到 $3$，层数决定感受野。EEG-TCNet 让每个残差块内含两级膨胀 ($d=1$ 与 $d=2$)、块间加倍，感受野为 $1+2(K_T-1)(2^L-1)$，取感受野不小于 $17$ 步以覆盖整段 $4.5$ s 信息；训练 $750$ 轮、Adam、学习率 $0.001$、批大小 $64$，全部可训练参数 $4272$ 个 (Ingolfsson et al., 2020, IEEE Int Conf Syst Man Cybern)。它还把权重归一化换成批归一化、ReLU 换成 ELU，可见 TCN 并无通用超参。数据需求上，BCI Competition IV-2a 为 $9$ 名被试、每人约 $576$ 试次，属典型小样本；参数量由通道宽度、核长与块数共同决定，并不必然少于循环网络，EEG-TCNet 能压到四千余个靠的是前端先降采样，块数越多越易过拟合。

### 跨被试泛化表现

TCN 架构本身不含跨被试机制，既无域对齐也无被试条件输入，被试间差异只能靠数据覆盖消化，跨被试表现取决于训练方案而非卷积结构。可核验的量化不多：EEG-TCNet 在 BCI Competition IV-2a 的 $9$ 名被试上，按官方训练与评估划分做离线被试内评测，固定超参得 $77.35\%$，逐被试网格搜索最优超参后升至 $83.84\%$，提升 $6.49$ 个百分点 (Ingolfsson et al., 2020, IEEE Int Conf Syst Man Cybern)，说明该数字对超参相当敏感。跨被试一侧，WMA-TCNet 在 2a 与 2b 各 $9$ 名被试上采用留一被试交叉验证，得 $68.6\%$ 与 $79.5\%$，同一模型的被试内结果为 $85.8\%$ 与 $90.0\%$，作者亦自陈跨被试泛化仍有限 (Song et al., 2026, Front Bioeng Biotechnol)。两文的预处理与训练轮数不同，上述数字不可直接相减；现有检索范围内未见 TCN 在 BCI 中经在线闭环验证的跨被试量化结果。

### 可复现要点

复现时首先要报清感受野：通用式为 $1+(k-1)(2^n-1)$，即核长 $k$、膨胀因子从 $1$ 起逐层加倍、共 $n$ 层；若像 EEG-TCNet 那样每块含两级膨胀，则写成 $1+2(K_T-1)(2^L-1)$。其次要验证因果性是否严格：填充只加在序列左端，并用脉冲输入检查 $y_t$ 对 $x_{t+1}$ 的梯度是否恒为零，这是离线重放与在线闭环能否对得上的判据。还需逐项记录膨胀因子序列、层数、核长、归一化类型、激活函数与 dropout 位置，这些在 EEG-TCNet 中都与原始 TCN 不同；参考实现见作者公开代码 (Bai et al., 2018, arXiv)。

## Transformer 神经解码

### 网络结构与关键设计

基本单元是多头自注意力，每个头对查询、键、值做 $\mathrm{softmax}(QK^{T}/\sqrt{d_{k}})V$ 加权求和，多头结果拼接后线性投影；注意力对顺序无感，须另加位置编码补回时间次序，其后接前馈层，并以残差与层归一化维持深层训练稳定 (Vaswani et al., 2017, Adv Neural Inf Process Syst)。相对循环网络，其优势是任意两时刻间存在直接通路，路径长度为 $O(1)$ 而非随序列长度线性增长，代价是注意力矩阵的显存与计算随 $n$ 以 $O(n^{2})$ 增长。在脑机接口中它有两条用法，须分开写：信号侧把一段脑电切成 token 做序列建模，代表是卷积与自注意力混合的 EEG Conformer (Song et al., 2023, IEEE Trans Neural Syst Rehabil Eng) 与把每通道切片展平为句子的 BIOT (Yang et al., 2023, Adv Neural Inf Process Syst)；语言侧即语音神经假体，但须更正一处常见误读，Willett et al. 与 Card et al. 的神经解码器本身是循环网络，每 80 ms 输出一个音素概率，Transformer 在其后的语言模型里负责把音素改写成词句 (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med)。

### 输入表示

输入表示决定 token 粒度。信号侧把连续时间切成 patch 再线性投影为 token，EEG Conformer 以时间卷积与空间卷积构成 stem，经时间池化与线性层投影，官方复现实现的默认池化窗为 75 个采样点、步长 15 个采样点，250 Hz 下约合 0.3 s 窗与 0.06 s 步进，patch 长度与重叠率由此决定，并非固定为某个秒数 (Song et al., 2023, IEEE Trans Neural Syst Rehabil Eng)；该实现模块清单中未见显式位置编码，顺序信息主要由卷积 stem 与池化步进携带，此为软件文档级核验，不能替代原文描述。BIOT 把每通道切定长段展平为生物信号句子，用通道嵌入加相对位置嵌入保留时空信息，从而容忍导联不匹配与缺失值 (Yang et al., 2023, Adv Neural Inf Process Syst)。语言侧输入不是 patch 而是逐 bin 神经特征，按 80 ms 分箱的阈值穿越率与 spike band power，输出为音素 token (Willett et al., 2023, Nature)。

### 训练策略与数据需求

Transformer 参数多、对数据量敏感，小样本脑电上信号侧通常靠强正则与预训练支撑，EEG Conformer 默认用 0.5 的 dropout 与注意力 dropout，各数据集分别训练，属被试内监督学习 (Song et al., 2023, IEEE Trans Neural Syst Rehabil Eng)；BIOT 先在多数据集联合预训练，跨源预训练在 CHB-MIT 癫痫检测上比不预训练再高最多 4 个百分点 (Yang et al., 2023, Adv Neural Inf Process Syst)。语言侧能工作，起决定作用的是大规模文本语料带来的语言模型先验，不是神经数据量大，这一点极易被误读。Willett et al. 训练语料 10,850 句，每个评测日再录 260 至 480 句、约 41 分钟，单被试 T12 上原始音素错误率 19.7%，125,000 词词表词错误率 23.8%，换更强语言模型后 17.4%，再把测试集限到与训练分布接近的句子后 11.8% (Willett et al., 2023, Nature)。

### 跨被试泛化表现

两侧证据强度差别很大。信号侧 EEG Conformer 自报 BCI Competition IV-2a 78.66%、2b 84.63% (留出法)、SEED 95.30% (五折)，均为被试内协议下的作者自报结果，不含留一被试评估 (Song et al., 2023, IEEE Trans Neural Syst Rehabil Eng)；信号侧 Transformer 在统一跨被试协议下的系统性证据，现有检索范围内未见，检索口径为 PubMed 与 arXiv 关键词检索，不等于文献中不存在。语言侧的跨被试收益部分来自语言模型通用性，但 Willett et al. 与 Card et al. 均为单被试，后者自述尚不能确定其他使用者能否获得相近结果 (Card et al., 2024, N Engl J Med)，故跨使用者可迁移性目前无直接证据。

### 可复现要点

须报结构超参数与语言模型配置两端。结构侧应报头数、层数、$d_{model}$、patch 长度与重叠率、位置编码类型、是否加载预训练权重与学习率预热步数；EEG Conformer 默认 6 层、10 头、40 个时间滤波器，取自官方复现实现而非论文正文，第三方复现须自行确认 (Song et al., 2023, IEEE Trans Neural Syst Rehabil Eng)。语言侧还须报语言模型规模与训练语料，因同一神经解码器换语言模型会显著改变词错误率，前述 23.8% 到 17.4% 即来自替换 (Willett et al., 2023, Nature)；其公开代码库在测试分区报告配三元语法 18.8%、配五元语法与 OPT 13.7%，可作量级参考。

## 自监督神经信号表征学习

### 网络结构与关键设计

骨架是预训练主干加 pretext 头，头只存在于预训练期，下游换成线性分类器或轻量微调头。pretext 目标分三类：对比学习以同一样本的不同视图为正样本、批内其余为负样本，用 InfoNCE 损失 (Chen et al., 2020, ICML)，其信号版本改为预测未来潜变量 (van den Oord et al., 2018, arXiv)；掩码重建遮住部分时间点或通道令网络还原 (He et al., 2022, CVPR)，脑电上常与量化 token 结合，把通道切成 patch 后预测被遮 patch 的神经码 (Jiang et al., 2024, ICLR)，或沿用 wav2vec 2.0 式的掩码 token 对比损失 (Kostas et al., 2021, Front Hum Neurosci)；预测式以相对位置或时间顺序作标签 (Banville et al., 2021, J Neural Eng)。三类目标共享同一主干，差别只在输出头与损失，但换目标等于换了对有用表征的定义，这是同结构模型之间差异的主要来源。

### 输入表示

表示须与主干感受野匹配。掩码重建把连续时间片打成 patch，掩码单位是 patch 而非单采样点，否则邻点插值即泄漏答案：BENDR 在 256 Hz、20 通道、60 s 序列上把 96 个采样点压成一个 token，一次遮连续 10 个 (Kostas et al., 2021, Front Hum Neurosci)。对比学习在同一次试次内取不同时间裁剪或不同通道子集作视图，前者保留频带结构而改变事件锁时，后者反之。patch 化还使变长输入与可变导联数可处理，REVE 用四维位置编码支持任意序列长度与任意电极布置 (El Ouahidi et al., 2025, arXiv)。

### 训练策略与数据需求

动机只有一条：标注脑电稀缺而无标注记录充裕，故预训练可跨被试、跨数据集乃至跨范式，下游只给少量标注做线性探测或全量微调。成败主要在增广设计。图像增广在脑电上没有对应物：时移破坏事件相关电位相对刺激的锁时关系，通道丢弃破坏空间协方差结构，加噪直接改变频带功率，而这三者恰是多数解码器实际依赖的特征。系统比较在两个公开数据集上针对睡眠分期与运动想象测试了 13 种增广，低数据条件下最高提升 45% 准确率，且不存在单一最优增广；该摘要未列数据集名称与被试数，待核验 (Rommel et al., 2022, J Neural Eng)。较可辩护的做法是只用幅值缩放、频率偏移、通道线性混合这类保生理结构的变换。

### 跨被试泛化表现

必须区分冻结表征的线性探测质量与微调后的实际解码性能，二者并不同向：在 23 个任务、25,067 至 79,910 小时预训练的多档设置下，线性探测最强的检查点（54.33% 平均平衡准确率）与全量微调最强的检查点（59.05%）并非同一模型，作者明确报告更强的线性探测不保证更强的全量微调，各任务被试数与划分方案待核验 (Pan et al., 2026, arXiv)。跨数据集迁移更弱：BENDR 在 TUEG 预训练后于 BCIC 四分类线性探测仅 42.6%，9 名被试、9 折即留一被试，接近随机水平；同批最佳配置下 MMI 平衡准确率 86.7%，105 名被试、5 折，P300 的 AUROC 0.72，9 名被试、9 折 (Kostas et al., 2021, Front Hum Neurosci)。任务分布亦须看清：Banville 等的下游是睡眠分期与病理检测而非 BCI 范式 (Banville et al., 2021, J Neural Eng)，LaBraM 的下游不含运动想象 (Jiang et al., 2024, ICLR)。MOABB 统一基准上的脑电自监督线性探测对比，现有检索范围内未见。

### 可复现要点

至少要交代六件事。预训练语料来源与规模：BENDR 用 TUEG 约 1.5 TB、逾万名被试 (Kostas et al., 2021, Front Hum Neurosci)，REVE 用 92 个数据集、25,000 名被试、逾 60,000 小时 (El Ouahidi et al., 2025, arXiv)，相差两个量级，直接比较没有意义。掩码比例与掩码单位。批大小，对比学习对此极敏感，负样本全部来自批内 (Chen et al., 2020, ICML)。温度系数，BENDR 取 0.1。是否用动量编码器或队列式负样本。下游是线性探测还是全量微调，以及划分按记录还是按窗，同一记录的不同窗落到训练与测试两侧会系统性高估性能 (Banville et al., 2021, J Neural Eng)。

## 神经信号基础模型的适配

### 网络结构与关键设计

神经信号基础模型（foundation model）与上一节的自监督表征学习不在同一分类轴上：自监督是训练目标，基础模型是规模与适配范式，指在超大规模异构神经数据上预训练、再适配到下游任务的模型；基础模型通常用自监督目标训练，但只服务单一任务的自监督模型不构成基础模型。主干以 Transformer 及卷积混合结构为主，掩码时序重建是当前主流组合 (Kuruppu et al., 2026, J Neural Eng; Yao et al., 2025, J Neural Eng)。关键设计在两端接口：一是把不同导联数、采样率的数据映射到同一 token 空间，BIOT 把每通道切成定长片段展平为生物信号句子，加通道嵌入与相对位置嵌入保留时空信息 (Yang et al., 2023, Adv Neural Inf Process Syst)；二是任务与被试条件的条件化，用提示 token 或适配器把任务身份注入共享主干。LaBraM 用通道级 patch 与向量量化神经频谱预测训练分词器，使导联数不匹配的数据进入同一框架 (Jiang et al., 2024, ICLR)。

### 输入表示

输入表示是这类模型最大的工程难点。不同数据集的导联数、采样率、参考方式与滤波流程都不同，跨数据集预训练必须先做通道标准化，把电极名映射到统一蒙太奇，再重采样到统一频率并切分为定长 patch；通道缺失应显式掩码，否则通道嵌入会学到采集配置而非神经活动 (Yang et al., 2023, Adv Neural Inf Process Syst)。LaBraM 以通道 patch 加神经分词器绕开电极数量不一致，但绕开不等于无关：一项针对五个已发表模型的探针研究显示，置换 LaBraM 的位置编码虽大幅改变其嵌入，运动想象准确率仅下降约 1.2 个百分点，即电极身份被编码却未必被下游依赖 (Avramidis et al., 2026, arXiv)（预印本，未经同行评审）。因此「通道无关」是需在目标数据集上单独验证的经验主张，不能由架构设计默认成立。

### 训练策略与数据需求

预训练规模的报告口径差异很大，必须连同数据集清单一起读。LaBraM 在约 20 个数据集、约 2500 小时脑电上预训练 (Jiang et al., 2024, ICLR)；同一团队的扩展工作把语料扩到 25067 至 79910 小时、编码器从 580 万到 19.7 亿参数，并在 23 个任务上评测 (Pan et al., 2026, arXiv)（预印本，未经同行评审）。下游适配至少三条路径，成本与收益必须分开报：线性探测只训练分类头，检验表征本身的线性可分性；参数高效微调只更新适配器或低秩增量；全量微调更新整个主干。三者在同一预训练权重上的排序并不稳定，上述扩展工作报出 23 任务平均平衡准确率全量微调 59.05%、线性探测 54.33%，并明确指出线性探测更强不保证全量微调更强 (Pan et al., 2026, arXiv)。

### 跨被试泛化表现

跨被试泛化是基础模型声称解决的核心问题，但现有证据尚不足以支持开箱可用。BENDR 报告单个预训练模型可建模来自不同硬件、不同被试、不同任务的原始脑电，微调后在睡眠分期上优于此前的任务特异性自监督方法 (Kostas et al., 2021, Front Hum Neurosci)，其比较对象是自监督基线，不含调好参数的经典方法。更严格的统一协议评测给出相反信号：在两份言语解码语料上以同一预处理与微调流程比较 LaBraM、EEGMamba 与 EEGNet、ShallowFBCSPNet、EEGConformer，大规模预训练相对一个约 1.6 万参数的小卷积网络没有稳定优势 (Khanday et al., 2026, arXiv)（预印本，未经同行评审）。评估须警惕三点：预训练语料与评估集重叠会使结果失效，而多数工作的预训练清单粒度不足以排除；线性探测的高分不等于微调后的高分，也不等于在线闭环可用；基线若为未调参的经典方法则比较不公平。

### 可复现要点

复现一套基础模型适配结果需固定五件事。预训练数据清单与许可，逐数据集列出名称、小时数、导联配置与许可条款，因为许可常限制权重再分发；通道映射规则，给出电极名到统一蒙太奇的映射表及缺失通道处理；归一化方式，按通道、按试次还是按数据集统计量做标准化，会直接改变跨被试结果；适配范式与超参数，明确是线性探测、参数高效微调还是全量微调，并给出学习率、批大小与早停准则；权重是否发布，LaBraM 与 BIOT 均公开代码与预训练权重 (Jiang et al., 2024, ICLR; Yang et al., 2023, Adv Neural Inf Process Syst)，但公开发布不等于第三方已在统一基准上复现，引用其数字时应标明为作者自报。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| EEGNet 与脑电卷积网络 | (Aktar et al., 2026, IEEE QPAIN) | Aktar F, Ameen MR, Islam A, Hamid ME. Balancing interpretability and performance in motor imagery EEG classification: a comparative study of ANFIS-FBCSP-PSO and EEGNet. | Proc IEEE Int Conf Quantum Photonics, Artif Intell Netw (QPAIN). 2026. | https://doi.org/10.1109/QPAIN69676.2026.11545962 | 会议论文 | 仅摘要核验；可支持 BCI Competition IV 2a 上被试内 68.58%±13.76 与 LOSO 68.20%±12.13 的对比，不能支持预处理、调参预算与统计检验细节，年份卷期以出版方页面为准。 |
| EEGNet 与脑电卷积网络 | (Braindecode developers, 2026, GitHub) | Schirrmeister RT, Aristimunha B, Gramfort A, et al. Braindecode: deep learning software to decode EEG, ECG or MEG signals (v2.1.0). | PyPI 包 braindecode 2.1.0 / GitHub braindecode. | https://pypi.org/project/braindecode | 软件文档 | 源码默认参数与 PyPI 元数据核验；可支持默认 Dropout 0.25、批归一化动量与 eps 与 Keras 版不同，不能支持两实现精度差异的方向与幅度。 |
| EEGNet 与脑电卷积网络 | (Chevallier et al., 2024, arXiv) | Chevallier S, Carrara I, Aristimunha B, Guetschel P, Sedlar S, Lopes B, Velut S, Khazem S, Moreau T. The largest EEG-based BCI reproducibility study for open science: the MOABB benchmark. | arXiv:2404.15319 \[cs.LG]. 2024. 预印本，未经同行评审. | https://arxiv.org/abs/2404.15319 | 预印本 | 仅摘要核验；可支持「36 个公开数据集上深度学习流水线整体不及黎曼几何方法」的方向性结论，不能支持具体数值、EEGNet 单项排名与统计细节。 |
| EEGNet 与脑电卷积网络 | (Lawhern et al., 2018, GitHub) | Lawhern VJ, et al. ARL EEGModels: a collection of convolutional neural network models for EEG signal processing and classification. | GitHub repository vlawhern/arl-eegmodels, Keras/TensorFlow 实现. | https://github.com/vlawhern/arl-eegmodels | 软件文档 | 源码逐行核验；可支持 EEGNet 函数签名、默认 F1/D/F2/核长/norm\_rate 与 EEGNet\_old、EEGNet\_SSVEP 变体的存在，不能支持两实现的性能等价。 |
| EEGNet 与脑电卷积网络 | (Lawhern et al., 2018, J Neural Eng) | Lawhern VJ, Solon AJ, Waytowich NR, Gordon SM, Hung CP, Lance BJ. EEGNet: a compact convolutional neural network for EEG-based brain-computer interfaces. | J Neural Eng. 2018;15(5):056013. | https://doi.org/10.1088/1741-2552/aace8c | 原始研究 | 全文核验（arXiv:1611.08024v4 正文与官方代码逐层对照）；可支持两块卷积结构、参数量表与四范式结果，不能支持批大小、在线闭环表现及四数据集之外的泛化结论。 |
| EEGNet 与脑电卷积网络 | (Schirrmeister et al., 2017, Hum Brain Mapp) | Schirrmeister RT, Springenberg JT, Fiederer LDJ, Glasstetter M, Eggensperger K, Tangermann M, Hutter F, Burgard W, Ball T. Deep learning with convolutional neural networks for EEG decoding and visualization. | Hum Brain Mapp. 2017;38(11):5391-5420. | https://doi.org/10.1002/hbm.23730 | 原始研究 | 题录与 DOI 经 Crossref 核验，结构细节据官方实现中的 ShallowConvNet 代码核对，未读原文全文；只能支持「平方—平均池化—对数」这一设计差异，不能支持其性能数值与超参数。 |
| EEGNet 与脑电卷积网络 | (Zancanaro et al., 2021, IEEE CIBCB) | Zancanaro A, Cisotto G, Paulo JR, Pires G, Nunes UJ. CNN-based approaches for cross-subject classification in motor imagery: from the state-of-the-art to DynamicNet. | Proc IEEE Conf Comput Intell Bioinform Comput Biol (CIBCB). 2021. | https://doi.org/10.1109/CIBCB49929.2021.9562821 | 会议论文 | 仅摘要核验；可支持「跨被试验证下 EEGNet 较 FBCSP 高约 25% 且显著」这一自报结论，不能支持被试数、折数划分、预处理与是否公平调参。 |
| 循环神经网络与 LSTM 神经解码 | (Bengio et al., 2015, arXiv) | Bengio S, Vinyals O, Jaitly N, Shazeer N. Scheduled sampling for sequence prediction with recurrent neural networks. | arXiv:1506.03099，v1 提交于 2015-06-09，v3 修订于 2015-09-23. | https://arxiv.org/abs/1506.03099 | 预印本，未经同行评审 | 摘要级核验（arXiv 摘要页与提交历史）；支持训练用真实上一 token、推理用模型自产 token 造成不一致并使误差沿序列累积、以课程式策略从完全引导过渡到少引导。不能支持 BCI 场景的任何增益数字，原文实验为机器翻译与图像描述；其 NeurIPS 2015 正式版未核验。 |
| 循环神经网络与 LSTM 神经解码 | (Cho et al., 2014, Proc Conf Empir Methods Nat Lang Process) | Cho K, van Merriënboer B, Gulcehre C, Bahdanau D, Bougares F, Schwenk H, et al. Learning phrase representations using RNN encoder–decoder for statistical machine translation. | Proc Conf Empir Methods Nat Lang Process (EMNLP). 2014:1724-1734. | https://doi.org/10.3115/v1/d14-1179 | 会议论文，同行评审（另有预印本 arXiv:1406.1078） | 题录级核验（Crossref 确认会议名、页码 $1724$ 至 $1734$、七名作者；arXiv 摘要确认 RNN 编码器-解码器框架）；支持 GRU 随该框架提出。摘要未逐字列出更新门与重置门定义，门控构成据正文通行表述；不能支持 BCI 场景，原文为机器翻译实验。 |
| 循环神经网络与 LSTM 神经解码 | (Hochreiter et al., 1997, Neural Comput) | Hochreiter S, Schmidhuber J. Long short-term memory. | Neural Comput. 1997;9(8):1735-1780. | https://doi.org/10.1162/neco.1997.9.8.1735 | 期刊论文，同行评审 | 摘要级核验（PubMed 9377276 摘要全文与 esummary 题录）；支持细胞状态与三个乘性门控、常数误差传送带可桥接逾千步时滞、每步每权重复杂度 $O(1)$。不能支持任何 BCI 或 EEG 结果，该文实验全为人工序列；原文仅两名作者，按本页统一体例记作 et al.。 |
| 循环神经网络与 LSTM 神经解码 | (Jayaram et al., 2018, J Neural Eng) | Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCI. | J Neural Eng. 2018;15(6):066011. | https://doi.org/10.1088/1741-2552/aadea0 | 期刊论文，同行评审 | 题录级核验（Crossref 确认卷期页），未读正文；仅用于区分原论文自报与第三方统一基准复现，并界定本页「未见第三方复现」的检索边界。不能支持任何具体精度数值，本页未引用其基准结果。 |
| 循环神经网络与 LSTM 神经解码 | (Pascanu et al., 2013, arXiv) | Pascanu R, Mikolov T, Bengio Y. On the difficulty of training recurrent neural networks. | arXiv:1211.5063，v1 提交于 2012-11-21，v2 修订于 2013-02-16. | https://arxiv.org/abs/1211.5063 | 预印本，未经同行评审 | 摘要级核验（arXiv 摘要页与提交历史）；支持梯度消失与爆炸的成因分析、按范数裁剪梯度应对爆炸、对消失问题给软约束。不能支持具体阈值取值，摘要未给适用于 EEG 或 iBCI 的推荐值；其 ICML 2013 正式版未核验。 |
| 循环神经网络与 LSTM 神经解码 | (Speier et al., 2012, J Neural Eng) | Speier W, Arnold C, Lu J, Taira RK, Pouratian N. Natural language processing with dynamic classification improves P300 speller accuracy and bit rate. | J Neural Eng. 2012;9(1):016004. | https://doi.org/10.1088/1741-2560/9/1/016004 | 期刊论文，同行评审 | 摘要级核验（PubMed 22156110 摘要全文）；支持将步进线性判别分析与朴素贝叶斯分类器加三元 n-gram 语言模型结合、六名被试试点中准确率显著提升且比特率提高 $40\%$ 至 $60\%$。不能支持循环网络，其语言模型为 n-gram 而非 RNN；仅作历史对照引用，亦不能支持居家或患者群体。 |
| 循环神经网络与 LSTM 神经解码 | (Speier et al., 2017, Brain Comput Interfaces) | Speier W, Chandravadia N, Roberts D, Pendekanti S, Pouratian N. Online BCI typing using language model classifiers by ALS patients in their homes. | Brain Comput Interfaces. 2017;4(1-2):114-121. | https://doi.org/10.1080/2326263X.2016.1252143 | 期刊论文，同行评审 | 摘要级核验（PubMed 29051907 摘要全文与 esummary 题录）；支持六名 ALS 患者居家使用、全部被试的离线结果在使用语言模型后改善、五名在线达到每分钟至少六字符且准确率逾 $84\%$。不能支持循环网络语言模型，其分类器为线性判别加 n-gram 类先验；亦不能支持在线闭环的实时延迟指标，摘要未报。 |
| 循环神经网络与 LSTM 神经解码 | (Sussillo et al., 2012, J Neural Eng) | Sussillo D, Nuyujukian P, Fan JM, Kao JC, Stavisky SD, Ryu SI, et al. A recurrent neural network for closed-loop intracortical brain–machine interface decoders. | J Neural Eng. 2012;9(2):026027. | https://doi.org/10.1088/1741-2560/9/2/026027 | 期刊论文，同行评审 | 全文核验（PMC3638090 正文；Table 1、Table 2 在抓取结果中被截断，未读到表内数值）；支持闭环 iBCI 中循环解码器的角色、两只成年雄性恒河猴（J、L）、$96$ 通道 Utah 阵列（猴 L 植于 PMd 与 M1 交界、猴 J 植于 M1）、center-out 八目标、ABA 区组交替、$300$ 至 $500$ 个试次作训练、平均四轮遍历、训练约 $15$ 分钟、$50$ ms 分箱，以及「以目标获取时间计显著优于速度卡尔曼滤波并能在随机点对点任务上工作」的结论。不能支持 LSTM 或 BPTT 的效果，该文用回声状态网络加 FORCE 递归最小二乘规则；不能支持任何成功率百分比，本页未引用表内数值；也不能支持人类被试或跨被试结论。 |
| 循环神经网络与 LSTM 神经解码 | (Sussillo et al., 2016, Nat Commun) | Sussillo D, Stavisky SD, Kao JC, Ryu SI, Shenoy KV. Making brain–machine interfaces robust to future neural variability. | Nat Commun. 2016;7:13749（勘误见 Nat Commun. 2017;8:14490）. | https://doi.org/10.1038/ncomms13749 | 期刊论文，同行评审 | 摘要级核验（PubMed 27958268 摘要全文）；支持乘性循环网络解码器以数月历史数据加合成扰动训练、训练数据越多越稳健、在使最优卡尔曼滤波解码器失效的记录条件下仍可用、非人灵长类临床前模型、目的是减少重训停机。不能支持跨被试泛化，其稳健性针对同一被试随时间变化的记录条件；也不能支持人类在线表现，摘要未给精度数字。 |
| 循环神经网络与 LSTM 神经解码 | (Willett et al., 2021, Nature) | Willett FR, Avansino DT, Hochberg LR, Henderson JM, Shenoy KV. High-performance brain-to-text communication via handwriting. | Nature. 2021;593(7858):249-254. | https://doi.org/10.1038/s41586-021-03506-2 | 期刊论文，同行评审 | 全文核验（PMC8163299 正文与 Table 1）；支持 $20$ ms 分箱多单位阈值穿越计数并逐通道平滑的输入表示、单被试 T5、被试内留句评估（$5$ 个评估日、每日 $4$ 个 block、每 block $7$ 至 $10$ 句未参与训练的句子）、在线原始字符错误率 $5.9\%$、在线加离线语言模型重打分 $0.89\%$、完全离线的双向循环模型加语言模型 $0.17\%$。不能支持跨被试结论，全流程仅一名被试；作者亦明言离线模拟不总能预测在线表现。 |
| 循环神经网络与 LSTM 神经解码 | (Wu et al., 2006, Neural Comput) | Wu W, Gao Y, Bienenstock E, Donoghue JP, Black MJ. Bayesian population decoding of motor cortical activity using a Kalman filter. | Neural Comput. 2006;18(1):80-118. | https://doi.org/10.1162/089976606774841585 | 期刊论文，同行评审 | 摘要级核验（PubMed 16354382 摘要与 esummary 题录）；支持卡尔曼滤波作为线性高斯状态空间模型用于运动皮层群体解码、参数可由训练集解析推断。不能支持「少量神经元时更稳」的严格量化，本页未读到随神经元数目变化的系统对比；也不能支持与循环网络的直接对照。 |
| 循环神经网络与 LSTM 神经解码 | (Zini et al., 2026, Sensors) | Zini S, Bidone F, Napoletano P. A robust multi-branch CNN-LSTM architecture for cross-subject motor imagery classification. | Sensors. 2026;26(11):3310. | https://doi.org/10.3390/s26113310 | 期刊论文，同行评审 | 摘要级核验（PubMed 42280831 摘要全文；MDPI 全文页返回 Access Denied，未读到正文）；支持四分支一维卷积各接 LSTM 加晚期融合的结构、组归一化与子窗口序列监督、PhysioNet EEGMMI 上严格被试无关条件的 $4$ s 试次五折交叉验证二分类 $82.63\%$ 与四分类 $74.10\%$、留一被试三分类均值 $74.9\%$、零样本迁移至 ISLab-MI 的三分类 $64.60\%$ 与四分类 $63.02\%$、以每 session $20\%$ 数据微调后的 $81.38\%$ 与 $73.48\%$、以及较 EEGNet 式基线高 $1$ 至 $10$ 个百分点。不能支持纯循环结构的效果，增益来自卷积前端与融合；亦不能支持在线闭环，全部为离线交叉验证且系原论文自报。 |
| 时间卷积网络（TCN） | (Bai et al., 2018, arXiv) | Bai S, Kolter JZ, Koltun V. An empirical evaluation of generic convolutional and recurrent networks for sequence modeling. | arXiv:1803.01271, 2018（v2 2018-04-19）. | https://arxiv.org/abs/1803.01271 | 预印本，未经同行评审 | 全文核验（arXiv 正文）；支持因果卷积与膨胀卷积的定义、有效历史 $(k-1)d$、膨胀因子 $2^k$、残差块含权重归一化、并行训练与"须保留整段历史"的代价、公开代码。不能支持任何 EEG／BCI 精度结论，该文实验为合成序列与文本等非生理信号任务。 |
| 时间卷积网络（TCN） | (Ingolfsson et al., 2020, IEEE Int Conf Syst Man Cybern) | Ingolfsson TM, Hersche M, Wang X, Kobayashi N, Cavigelli L, Benini L. EEG-TCNet: an accurate temporal convolutional network for embedded motor-imagery brain–machine interfaces. | IEEE Int Conf Syst Man Cybern (SMC). 2020:2958-2965. | https://doi.org/10.1109/SMC42975.2020.9283028 | 会议论文，同行评审（另有预印本 arXiv:2006.00622） | 全文核验；支持前端三层卷积加 TCN 的输入张量构造、$22$ 通道 $4.5$ s／$1125$ 点、仅训练集统计标准化且无带通、感受野式 $1+2(K_T-1)(2^L-1)$ 与 $17$ 步下限、$4272$ 参数、$750$ 轮训练配置、批归一化与 ELU 的替换、BCI IV-2a 九名被试离线被试内 $77.35\%$ 与 $83.84\%$。不能支持跨被试或在线闭环表现，其评估为离线重放、官方划分、被试内。 |
| 时间卷积网络（TCN） | (Song et al., 2026, Front Bioeng Biotechnol) | Song Z, Zhang X. A weighted multi-scale attention-enhanced temporal convolutional network for motor imagery EEG decoding in brain-computer interfaces. | Front Bioeng Biotechnol. 2026;14:1842610. | https://doi.org/10.3389/fbioe.2026.1842610 | 期刊论文，同行评审 | 全文核验；支持 BCI IV-2a 与 2b 各九名被试、留一被试交叉验证下 $68.6\%$ 与 $79.5\%$、同模型被试内 $85.8\%$ 与 $90.0\%$、作者自陈跨被试泛化有限且"尚未在真实在线 BCI 系统中验证"。原文仅两名作者，按本页统一体例记作 Song et al.；不能支持在线闭环性能，也未给出延迟或吞吐数据。 |
| 时间卷积网络（TCN） | (van den Oord et al., 2016, arXiv) | van den Oord A, Dieleman S, Zen H, Simonyan K, Vinyals O, Graves A, et al. WaveNet: a generative model for raw audio. | arXiv:1609.03499, 2016. | https://arxiv.org/abs/1609.03499 | 预印本，未经同行评审 | 摘要级核验；支持膨胀因果卷积用于自回归生成的来源，以及"输出只条件于已生成历史"的表述。不能支持分类任务、EEG 数据或任何量化指标；该文为音频生成，与 BCI 无直接实验对应。 |
| Transformer 神经解码 | (Card et al., 2024, N Engl J Med) | Card NS, Wairagkar M, Iacobacci C, Hou X, Singer-Clark T, Willett FR, et al., Brandman DM, Stavisky SD. An accurate and rapidly calibrating speech neuroprosthesis. | N Engl J Med. 2024;391(7):609-618. | https://doi.org/10.1056/NEJMoa2314132 | 原始研究（同行评审） | 核验深度：PMC 全文与 PubMed 题录。支持：单被试（45 岁男性 ALS，ALSFRS-R 23），左中央前回四个 64 电极阵列共 256 电极；术后 25 天首日 30 分钟数据后 50 词词表 99.6%，次日追加 1.4 h 后 125,000 词 90.2%，8.4 个月内维持 97.5%，自定节奏对话约 32 词/分，84 个 session 覆盖 32 周；每 80 ms 预测音素再交语言模型合成。不能支持：n=1 且作者自述不确定其他使用者能否复现，不能支持跨被试泛化；不能支持神经侧使用 Transformer。 |
| Transformer 神经解码 | (Song et al., 2023, IEEE Trans Neural Syst Rehabil Eng) | Song Y, Zheng Q, Liu B, Gao X. EEG Conformer: Convolutional Transformer for EEG Decoding and Visualization. | IEEE Trans Neural Syst Rehabil Eng. 2023;31:710-719. | https://doi.org/10.1109/TNSRE.2022.3230250 | 原始研究（同行评审） | 核验深度：PubMed 题录与摘要全文；代码默认值与分数取自官方代码库 README 与第三方复现库文档。支持：时间卷积加空间卷积提局部特征、自注意力建模全局依赖、类激活映射可视化。作者为 Song Y, Zheng Q, Liu B, Gao X 四人。不能支持：78.66%／84.63%／95.30% 与 6 层、10 头、40 滤波器等默认值非论文正文所载，且均为被试内协议，不能支持跨被试表现；亦不能支持第三方统一基准上的独立复现结论。 |
| Transformer 神经解码 | (Vaswani et al., 2017, Adv Neural Inf Process Syst) | Vaswani A, Shazeer N, Parmar N, Uszkoreit J, Jones L, Gomez AN, Kaiser Ł, Polosukhin I. Attention is all you need. | Adv Neural Inf Process Syst. 2017;30. | https://papers.nips.cc/paper\_files/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html | 会议论文（NeurIPS 2017，同行评审） | 核验深度：NeurIPS 官方摘要页摘要全文，未读正文。支持纯注意力架构去掉循环与卷积、165M 参数单模型 EN-DE 27.5 BLEU，可支撑自注意力与位置编码的定位性陈述。不能支持具体层数、头数、训练细节；常引页码 5998-6008 未在官方页出现，故本表不填页码，引用时亦不应给出未核页码。 |
| Transformer 神经解码 | (Willett et al., 2023, Nature) | Willett FR, Kunz EM, Fan C, Avansino DT, Wilson GH, Choi EY, Kamdar F, Glasser MF, Hochberg LR, Druckmann S, Shenoy KV, Henderson JM. A high-performance speech neuroprosthesis. | Nature. 2023;620(7976):1031-1036. | https://doi.org/10.1038/s41586-023-06377-x | 原始研究（同行评审） | 核验深度：PMC 全文与 PubMed 题录。支持：单被试 T12（ALS），四个 64 电极阵列植入 6v，神经解码器为 RNN、每 80 ms 输出音素概率，语言模型在后；50 词词表 9.1% WER，125,000 词 23.8% WER，62 词/分；Table 1 换改进语言模型后 17.4%，加 proximal 测试集后 11.8%；神经侧原始音素错误率 19.7%；训练语料 10,850 句，每日再录 260–480 句约 41 分钟。不能支持：不能证明神经编码器是 Transformer（Transformer 在语言模型侧）；n=1 不能外推跨被试；62 词/分为离线重放指标而非闭环打字速率。 |
| Transformer 神经解码；神经信号基础模型的适配 | (Yang et al., 2023, Adv Neural Inf Process Syst) | Yang C, Westover MB, Sun J. BIOT: Biosignal Transformer for Cross-data Learning in the Wild. | Adv Neural Inf Process Syst. 2023;36:78240-78260. | https://doi.org/10.52202/075280-3420 | 会议论文（NeurIPS 2023，同行评审；另有 arXiv:2305.10351 预印本，未经同行评审） | 核验深度：Crossref 会议录题录与 arXiv 摘要。支持通道切定长段展平为生物信号句子、通道嵌入加相对位置嵌入、可处理导联不匹配与缺失值、支持跨数据集预训练；CHB-MIT 上较基线平衡准确率高 3%，跨源预训练再高最多 4%。不能支持运动想象等任务上的被试数与跨被试划分细节，3%–4% 不可外推到其他任务。 |
| 自监督神经信号表征学习 | (Banville et al., 2021, J Neural Eng) | Banville H, Chehab O, Hyvärinen A, Engemann DA, Gramfort A. Uncovering the structure of clinical EEG signals with self-supervised learning | J Neural Eng. 2021;18(4):046020 | 10.1088/1741-2552/abca18 | 同行评审期刊论文（arXiv:2007.16104 为预印本版） | 全文核验：相对定位与时间打乱两个 pretext 任务加 CPC；PC18 994 名被试、TUHab 2329 名被试，划分按记录；批大小 256。不能支持：其下游为睡眠分期与病理检测，非 BCI 范式，不能据此推断运动想象解码性能 |
| 自监督神经信号表征学习 | (Chen et al., 2020, ICML) | Chen T, Kornblith S, Norouzi M, Hinton G. A Simple Framework for Contrastive Learning of Visual Representations | ICML 2020, PMLR 119:1597-1607 | https://proceedings.mlr.press/v119/chen20j.html | 同行评审会议论文 | 题录经 PMLR 页面核验；批大小敏感性与负样本取自批内的论断出自该文视觉实验。不能支持：结论限于图像，不能直接外推到脑电增广 |
| 自监督神经信号表征学习 | (El Ouahidi et al., 2025, arXiv) | El Ouahidi Y, Lys J, Thölke P, Farrugia N, Pasdeloup B, Gripon V, Jerbi K, Lioi G. REVE: A Foundation Model for EEG — Adapting to Any Setup with Large-Scale Pretraining on 25,000 Subjects | arXiv:2510.21585 | https://arxiv.org/abs/2510.21585 | 预印本，未经同行评审 | 摘要核验：四维位置编码、掩码自编码目标、92 个数据集、25,000 名被试、逾 60,000 小时、10 个下游任务含运动想象。不能支持：仅摘要层面核验，未核对其线性探测的具体协议与逐任务数字；预印本结论未经同行评审 |
| 自监督神经信号表征学习 | (He et al., 2022, CVPR) | He K, Chen X, Xie S, Li Y, Dollár P, Girshick R. Masked Autoencoders Are Scalable Vision Learners | CVPR 2022:15979-15988 | 10.1109/cvpr52688.2022.01553 | 同行评审会议论文 | 题录经 Crossref 核验，页码为 15979-15988，与常见转引的 16000-16009 不符。仅作掩码重建范式来源，不含脑电证据，不能支持任何脑电性能声明 |
| 自监督神经信号表征学习；神经信号基础模型的适配 | (Jiang et al., 2024, ICLR) | Jiang W-B, Zhao L-M, Lu B-L. Large Brain Model for Learning Generic Representations with Tremendous EEG Data in BCI | International Conference on Learning Representations (ICLR), 2024. | https://arxiv.org/abs/2405.18765 | 同行评审会议论文（arXiv 为同文预印本） | 核验到 arXiv 题录页标注 ICLR 2024 与摘要全文；支持通道级 patch、向量量化神经频谱预测、约 20 个数据集约 2500 小时预训练、代码开源。不能支持：摘要只称在异常检测、事件分类、情绪识别、步态预测上优于各自领域的 SOTA，未给被试数与统一基准下的第三方复现结果。 |
| 自监督神经信号表征学习 | (Kostas et al., 2021, Front Hum Neurosci) | Kostas D, Aroca-Ouellette S, Rudzicz F. BENDR: Using Transformers and a Contrastive Self-Supervised Learning Task to Learn From Massive Amounts of EEG Data | Front Hum Neurosci. 2021;15:653659 | 10.3389/fnhum.2021.653659 | 同行评审期刊论文 | 全文核验：TUEG 预训练，6 层卷积下采样 96× 加 8 层 Transformer，掩码 10 个 token、温度 0.1；下游 MMI 105 名被试 5 折、BCIC 9 名被试 9 折、P300 9 名被试 9 折。不能支持：表中数字为作者自报最佳配置，非统一协议下的第三方复现；BCIC 42.6% 说明四类跨数据集迁移接近随机，不能作为「自监督已解决跨被试」的证据 |
| 自监督神经信号表征学习；神经信号基础模型的适配 | (Pan et al., 2026, arXiv) | Pan J-Y, Yin R, Lu B-L, Li D, Zheng W-L, Wang Y. LaBraM at Scale: Scaling Data and Models for EEG Pretraining | arXiv:2611.03165. 2026. | https://arxiv.org/abs/2611.03165 | 预印本（arXiv，未经同行评审） | 核验到 arXiv 摘要全文；支持预训练语料 25067–79910 小时、编码器 580 万–19.7 亿参数、23 任务平均平衡准确率全量微调 59.05% 与线性探测 54.33%、以及「线性探测更强不保证全量微调更强」与「预训练损失下降时下游可退化」。不能支持：未经同行评审、无第三方复现；摘要未给 23 个任务的数据集与被试数明细，故不能作为跨被试结论的独立证据。 |
| 自监督神经信号表征学习 | (Rommel et al., 2022, J Neural Eng) | Rommel C, Paillard J, Moreau T, Gramfort A. Data augmentation for learning predictive models on EEG: a systematic comparison | J Neural Eng. 2022;19(6):066020 | 10.1088/1741-2552/aca220 | 同行评审期刊论文 | 摘要核验：13 种增广、两个任务、两个数据集、两种模型，低数据条件下最高 45% 准确率提升，无单一最优增广。不能支持：摘要未列数据集名称与被试数，具体量级待核验；45% 为特定低数据设置的上限而非普遍增益 |
| 自监督神经信号表征学习 | (van den Oord et al., 2018, arXiv) | van den Oord A, Li Y, Vinyals O. Representation Learning with Contrastive Predictive Coding | arXiv:1807.03748（2018-07-10 提交，v2 2019-01-22） | https://arxiv.org/abs/1807.03748 | 预印本，未经同行评审 | 摘要核验：以预测未来潜变量替代重构原始信号。不能支持：无脑电实验，仅作目标函数来源 |
| 神经信号基础模型的适配 | (Avramidis et al., 2026, arXiv) | Avramidis K, Tashev I, Emmanouilidou D. Probing Spatial and Spectral Grounding in EEG Foundation Models. | arXiv:2610.29367. 2026. | https://arxiv.org/abs/2610.29367 | 预印本（arXiv，未经同行评审；已投 IEEE） | 核验到 arXiv 摘要全文；支持「置换 LaBraM 位置编码大幅改变嵌入但运动想象准确率仅降约 1.2 个百分点」，即电极身份被编码而未必需被下游依赖。不能支持：五个模型的探针结论不等于所有基础模型的通道无关性；预印本、未复现，1.2 个百分点的具体数据集与被试数未在摘要给出。 |
| 神经信号基础模型的适配 | (Khanday et al., 2026, arXiv) | Khanday OM, Ben Ticha MB, Belfrouh S, Ouellet M, Gonzalez-Lopez JA. Do EEG Foundation Models Transfer to Speech? A Benchmark on Overt and Imagined Speech Decoding. | arXiv:2607.27268. 2026. | https://arxiv.org/abs/2607.27268 | 预印本（arXiv，未经同行评审；投稿 IberSPEECH 2026） | 核验到 arXiv 摘要全文；支持在 UGR-MINDVOICE 与 BCI Competition 2020 Track 3 两份语料、统一预处理与微调流程下，LaBraM 与 EEGMamba 相对 EEGNet、ShallowFBCSPNet、EEGConformer 及约 1.6 万参数 CNN 无稳定优势。不能支持：仅言语解码两类任务，不能外推到运动想象或临床任务；未经同行评审，且未给被试数。 |
| 神经信号基础模型的适配 | (Kostas et al., 2021, Front Hum Neurosci) | Kostas D, Aroca-Ouellette S, Rudzicz F. BENDR: Using Transformers and a Contrastive Self-Supervised Learning Task to Learn From Massive Amounts of EEG Data. | Front Hum Neurosci. 2021;15:653659. | https://doi.org/10.3389/fnhum.2021.653659 | 原始研究（同行评审） | 核验到 Crossref 题录与 arXiv 2101.12037 摘要全文；支持「单一预训练模型可建模异构硬件与被试的原始脑电、微调后在睡眠分期优于此前自监督方法」。不能支持：其比较对象为自监督基线而非调参后的经典方法，故不能据此断言跨被试优于 FBCSP 类基线；未读到结果表中的被试数与具体准确率。 |
| 神经信号基础模型的适配 | (Kuruppu et al., 2026, J Neural Eng) | Kuruppu G, Wagh N, Kremen V, Pati S, Worrell G, Varatharajah Y. EEG foundation models: a critical review of current progress and future directions. | J Neural Eng. 2026;23(2):021001. | https://doi.org/10.1088/1741-2552/ae4455 | 综述（同行评审） | 核验到 Crossref 题录（卷期页）与 arXiv 2507.11783 摘要；支持「多数 EEG 基础模型采用 Transformer 主干加掩码时序重建自监督，评估异质且有限」。仅摘要级核验，未读正文表格，故不能支持任何具体模型的数值比较，也不能支持其对十个模型的逐一评述细节。 |
| 神经信号基础模型的适配 | (Yao et al., 2025, J Neural Eng) | Yao Y, Wang H, Chen L, Peng Y, Luo J. Foundation models for EEG decoding: current progress and prospective research. | J Neural Eng. 2025;22(6):061002. | https://doi.org/10.1088/1741-2552/ae17e9 | 综述（Topical Review，同行评审） | 核验到 IOP 页面（卷期页、发表日期 2025-11-13、单盲评审 2 轮）与摘要；仅支持「该领域仍以监督学习为主、基础模型是当前进展方向」这类定位性陈述。不能支持具体架构或性能数字，正文需订阅。 |
| 快速理解 | (Lotte et al., 2018, J Neural Eng) | Lotte F, Bougrain L, Cichocki A, Clerc M, Congedo M, Rakotomamonjy A, Yger F. A review of classification algorithms for EEG-based brain-computer interfaces: a 10-year update | J Neural Eng, 2018, 15(3): 031005 | 10.1088/1741-2552/aab2f2 | 综述（PubMed 摘要核验） | 支持「BCI 解码算法在十年间的整体格局与主流方法族划分」。核验深度为摘要；不能支持任何单一人群或单一范式上的具体准确率，也不能支持「深度模型已取代经典方法」的判断。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/传统解码与连续估计/M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）|M-069 经典分类器族（LDA 逻辑回归 SVM 朴素贝叶斯 随机森林）]]：深度模型是否值得用，判据是与这五种基线在同一协议下的对照。
- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）|M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）]]：FBCSP 长期是深度模型在运动想象上的比较基准。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）|M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）]]：被试内与被试间协议不同，本页所有数字的解读都依赖这一页。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：深度模型的离线优势能否转化为在线收益，是这一页的核心追问。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：不平衡类别下准确率会误导，深度模型论文尤其常见。
- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）|M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）]]：时频图作为输入表示时，谱估计的参数直接决定网络看到什么。
