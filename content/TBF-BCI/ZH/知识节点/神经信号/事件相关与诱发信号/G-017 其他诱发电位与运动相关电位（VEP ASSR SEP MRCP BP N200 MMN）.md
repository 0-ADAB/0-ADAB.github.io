---
publish: true
type: signal
title: "其他诱发电位与运动相关电位（VEP/ASSR/SEP/MRCP/BP/N200/MMN）"
description: "诱发电位与运动相关电位是锁时于刺激或动作的电生理成分：VEP、ASSR、SEP 锁定外部刺激，MRCP 与 BP 锁定自发动作，N200 与 MMN 锁定偏差与冲突，它们共同构成 BCI 中除自发节律之外的第二条信号路线。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 其他诱发电位与运动相关电位（VEP/ASSR/SEP/MRCP/BP/N200/MMN）

> **一句话定义：** 诱发电位与运动相关电位是通过对多次试次做锁时平均而从背景脑电中提取出的、与特定刺激或动作有固定时间关系的电位变化，其核心特征是可预测的波形与潜伏期，而非持续的节律功率 (Luck, 2014, An Introduction to the Event-Related Potential Technique)。

## 快速理解

本页与《G-009 神经振荡频带》构成一对：那一页讲的是**不锁时**的自发节律，功率在频域上表征；本页讲的是**锁时**的诱发成分，波形在时域上表征。这个区别决定了分析方法完全不同——自发节律用功率谱与频带滤波，诱发成分用叠加平均与基线校正。一个成分是否「锁时」，取决于它在每次试次中的潜伏期是否稳定：稳定则平均后浮现，不稳定则在平均中被抹平。

八个成分可以按「被什么锁住」分成三组。第一组锁外部刺激：瞬态视觉诱发电位（VEP）锁闪光或图形翻转，稳态听觉诱发反应（ASSR）锁调制声的包络，躯体感觉诱发电位（SEP）锁电刺激。第二组锁自发动作：运动相关皮层电位（MRCP）与其中的准备电位（Bereitschaftspotential, BP）出现在动作执行之前，反映运动准备。第三组锁认知事件：N200 锁冲突或抑制，失匹配负波（MMN）锁「偏离规律」的听觉事件。[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]（ERP）不是一个具体成分，而是上述所有锁时成分的总称，作为本页的第一节起框架作用。

读这一页要注意三件事。第一，**潜伏期不是常数**：同一个成分在不同被试、不同任务、不同年龄下可以差几十毫秒，报告时必须给出测量条件。第二，**头皮分布不等于神经来源**：一个成分在 Fz 最大，只说明该处电位最强，不说明源在额叶——逆问题的非唯一性是本页所有「神经来源」段落都必须带上的限定。第三，**成分命名有历史包袱**：N200、N2、N2b、N2pc 是不同文献对相似时间窗的不同命名，跨文献比较前必须先对齐定义。

阅读路径：若关心 BCI 中的视觉/听觉范式，先读 VEP 与 ASSR；若关心运动意图检测，先读 MRCP 与 BP；若关心错误相关与被动检测，先读 N200 与 MMN；ERP 一节作为总框架可先读。

## 事件相关电位（ERP）

### 波形与潜伏期定义

[[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位|事件相关电位]]（event-related potential, ERP）是把与同一事件锁时的多段脑电逐试次叠加平均得到的电位序列。平均成立依赖两个假设：非锁时的背景活动在试次间零均值，诱发信号在每次试次中极性稳定、潜伏期一致；故信噪比随叠加次数按 √N 提升 (Luck, 2014, MIT Press)。

成分按「极性 + 潜伏期」命名：P300 为约 300 ms 的正向波，N170 为约 170 ms 的负向波，数字只是峰潜伏期的近似标记，随被试、任务与记录部位漂移 (Polich, 2007, Clin Neurophysiol)。波形不是客观常量：基线校正窗口、滤波与参考电极都会改变幅值和表观极性，「负向上／正向上」的绘图约定各文献不统一 (Picton et al., 2000, Psychophysiology)；在成分窗口内做未校正的多重比较则是常见分析错误 (Woodman, 2010, Atten Percept Psychophys)。

### 诱发条件与范式

最经典的范式是 oddball：在高频标准刺激中随机插入低频偏差刺激，要求计数或按键，偏差刺激即在 300 ms 附近引出更大的正向波，该效应最早以「刺激不确定性」之名报告 (Sutton et al., 1965, Science)，此后成为 P300 研究的标准操作 (Polich, 2007, Clin Neurophysiol)。Go/NoGo 要求对一类刺激执行反应、对另一类抑制反应；按刺激模态则分为视觉、听觉与体感三类。

须与诱导响应区分：诱发响应（evoked）与刺激锁相，平均后保留；诱导响应（induced）是刺激后功率或相位改变但不锁时的振荡，平均后相互抵消，只能靠单试次时频分析提取 (Tallon-Baudry & Bertrand, 1999, Trends Cogn Sci)。事件相关去同步／同步（ERD/ERS）同属不锁时一类，以感觉运动节律的功率增减描述 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。

### 神经来源

头皮 ERP 主要是大量皮层锥体细胞突触后电位同步叠加形成的细胞外场电位，而非动作电位的直接反映：动作电位时程短、空间局限，对低频头皮电位的贡献远小于顶树突上的兴奋性与抑制性突触后电流 (Buzsáki et al., 2012, Nat Rev Neurosci)。幅值更多指示突触输入的同步程度，而非该区域放电率的绝对高低。

由头皮分布反推源位置属逆问题，解不唯一，同一地形可由无数组深浅源组合产生，需解剖与生理约束才能给出候选源 (Michel & Murray, 2012, Neuroimage)。因此「某成分位于某脑区」是模型依赖的推断而非观测事实；脑磁图对切向源更敏感，颅内与皮层表面记录不受颅骨模糊影响、定位更准，代价是侵入性与采样范围有限。

### 在 BCI 中的用途

Farwell 与 Donchin 的 P300 拼写器把字符排成矩阵、按行列随机闪烁，被试注视目标字符，只有包含目标字符的行列闪烁才引出 P300，系统据此推断选择 (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol)，由此确立 oddball 式离散选择的 ERP-BCI 原型；后续工作系统评估了刺激间隔、叠加次数与分类算法对速度的影响 (Donchin et al., 2000, IEEE Trans Rehabil Eng)。

ERP-BCI 的长处是锁时关系稳定、跨场次波形一致性较好，单试次信噪比虽低，经叠加与判别分类可达可用准确率；代价是每次选择须重复若干次刺激，信息传输率受试次长度与叠加次数之积限制，更适合指令集有限、容许秒级延迟的离散选择场景。

### 与相邻成分的区分

ERP 是所有与事件锁时的头皮电位的总称，本页其余七节讨论的成分均为其子集，区分依据是潜伏期范围、极性、头皮分布与诱发条件，而非记录原理；与 ERD/ERS 的分界在锁相性，后者不锁相、以功率变化描述。

外源成分（视觉诱发电位 VEP、体感诱发电位 SEP、听稳态反应 ASSR）的形态与潜伏期主要取决于刺激的物理参数，个体差异较小，临床已有标准化记录规范 (Odom et al., 2016, Doc Ophthalmol)；内源成分（N200、失匹配负波 MMN、P300）则取决于任务要求与注意、预期等认知状态，同一刺激在不同任务下波形迥异，MMN 甚至可在无注意条件下由偏差刺激自动引出 (Näätänen et al., 2007, Clin Neurophysiol)。

## N200 电位

### 波形与潜伏期定义

N200（N2）指刺激后约 150–350 ms 出现的负向偏转，峰值多在 200 ms 附近；Folstein 与 Van Petten 的综述给出的峰窗为 200–350 ms，并强调该区间的负波在头皮分布与功能意义上并不齐一 (Folstein & Van Petten, 2008, Psychophysiology)。

因此「N200」是一族成分的统称：N2a 即失匹配负波（MMN），锁听觉偏差；N2b 额中央分布，锁注意与新异刺激；N2c 位于额区，锁分类加工；N2pc 位于后部且对侧化，锁视觉搜索中的注意选择。命名混乱源于早期按极性与潜伏期命名并被沿用。跨文献比较前须对齐刺激模态、范式、电极与时间窗四项；潜伏期与幅度本身也随任务、模态与年龄系统变化。

### 诱发条件与范式

视觉 oddball 中，小概率偏差试次在额中央引出 N2b，其后紧跟 P3b，二者在同一试次内成对出现，时间窗部分交叠。

Go/NoGo 范式引出 NoGo-N2，长期被当作反应抑制的直接指标，但 Donkers 与 van Boxtel 操纵反应冲突与试次频率后认为它反映的是冲突监测而非抑制本身 (Donkers & van Boxtel, 2004, Brain Cogn)。Flanker 任务的额中央 N2 同属冲突监测一类；视觉搜索则引出 N2pc，即目标对侧电极上 200–300 ms 的负向差异波 (Eimer, 1996, Electroencephalogr Clin Neurophysiol)。范式决定亚型，脱离范式讨论 N200 的幅度与定位没有方法学意义。

### 神经来源

NoGo-N2 的定位证据指向前扣带皮层（anterior cingulate cortex, ACC）与辅助运动区（supplementary motor area, SMA），Nieuwenhuis 等在 Go/NoGo 任务中把该负波与 ACC 的冲突监测功能联系起来 (Nieuwenhuis et al., 2003, Cogn Affect Behav Neurosci)。但这类证据来自 fMRI 与 ERP 的联合研究，属相关性：FCz 处电位最大只说明该处投影最强，不说明源在额叶内侧。

N2pc 的证据指向顶叶注意网络，Luck 与 Hillyard 在视觉搜索实验中系统描述了这一对侧后部负波并给出空间过滤解释 (Luck & Hillyard, 1994, Psychophysiology)；MMN 的定位相对最明确，集中于颞上回听觉皮层，Näätänen 等的综述汇总了 MEG、颅内记录与源分析证据 (Näätänen et al., 2007, Clin Neurophysiol)。需注意「自动性」来自范式操纵、「皮层定位」来自源估计，是两个独立命题。

### 在 BCI 中的用途

N200 在脑机接口中远不如 P300 常用，只见于两类场合。一是作为 oddball 拼写器等 P300 范式中的伴随成分：多数系统仅取 P3b 窗内的幅度作特征，N2b 只作波形形态的佐证。

二是错误检测与自适应辅助，而这一场合真正依赖的并非 N200，而是错误相关负波（error-related negativity, ERN，亦称 Ne）——锁时于错误反应、出现在反应后 50–100 ms 的额中央负波 (Gehring et al., 1993, Psychol Sci)，已被用于模拟脑机交互中的在线纠错与系统自适应 (Ferrez & Millán, 2008, IEEE Trans Biomed Eng)。ERN 锁反应、N200 锁刺激，时间窗相差约一个量级，二者在文献与工程实现中常被混为一谈；BCI 中真正用于错误检测的是 ERN。

### 与相邻成分的区分

MMN 在命名上就是 N2a，但其诱发条件、测量方式（偏差减标准的差异波）与功能解释都自成体系，文献中几乎总是单独命名、单独研究；关键区别在注意，MMN 可在被动条件下引出，N2b 则依赖注意投入。

与 ERN 的形态相似有其道理：二者都被解释为反应层冲突的累积，Yeung 等的冲突监测理论正是在同一框架下处理二者 (Yeung et al., 2004, Psychol Rev)，因此实验上只能靠锁时事件区分，不能由波形相似推断成分相同。与 P300 的关系则是同一试次内的先后次序，Polich 的 P3a/P3b 整合理论为这一配对提供了注意与记忆更新的解释 (Polich, 2007, Clin Neurophysiol)；实测中 N2b 窗口与 P3b 上升支重叠，基线选择与滤波设置会显著改变所测幅度，报告时须交代这些参数。

## 瞬态视觉诱发电位（VEP）

### 波形与潜伏期定义

瞬态视觉诱发电位（transient VEP）是视网膜受光刺激后在枕区记录到的锁时电位。刺激间隔足够长、每次响应可分辨者为瞬态，用叠加平均在时域读峰；频率升高使响应在频域合并为连续谱线者为稳态 VEP（steady-state VEP, SSVEP），属另一节点 (Bach & Meigen, 1999, Doc Ophthalmol)。

临床与 BCI 最常用图形翻转 VEP：棋盘格交换黑白，总亮度不变而只反转对比极性。成分按 ISCEV 惯例记作 N75、P100、N145，P100 最稳定，正常成人峰潜伏期约 100 ms，振幅取 N75 至 P100 的峰间值 (Odom et al., 2010, Doc Ophthalmol)。P100 延长而振幅相对保留是视神经炎与脱髓鞘的经典征象 (Halliday et al., 1972, Lancet)；闪光 VEP 波形变异大、成分难辨，仅用于无法固视或不能配合图形刺激者 (Odom et al., 2010, Doc Ophthalmol)。

### 诱发条件与范式

棋盘格翻转是最标准的范式。ISCEV 核心协议规定 1°（60 分弧）与 0.25°（15 分弧）两档方格，另定义图形给／撤 VEP 与视野不小于 20° 的闪光 VEP，核心记录只需一个导联、活动电极置于枕中线 (Odom et al., 2010, Doc Ophthalmol)。两档方格并存，是因为小方格优先驱动高空间频率通道，二者对同类病变的敏感度并不相同。

全视野刺激把双侧半侧视野的响应叠加，最适合评估视交叉以前的通路；半视野刺激分别探测左右半球，对交叉与交叉后病变更有效 (Tobimatsu & Celesia, 2006, Clin Neurophysiol)。ISCEV 核心协议本身只覆盖视交叉前功能，故一份「VEP 正常」的报告不能外推为整条视觉通路正常 (Odom et al., 2010, Doc Ophthalmol)。

### 神经来源

瞬态 VEP 的主要来源是初级视皮层（V1，纹状皮层）及邻近纹外视区。结合多导联记录、视网膜拓扑映射与偶极子建模的研究给出时间线：C1（起始约 55 ms、峰约 90–92 ms）位于纹状皮层，P1 早期相（峰约 98–110 ms）位于背侧纹外皮层的枕中回、晚期相（峰约 136–146 ms）位于腹侧纹外皮层的梭状回 (Di Russo et al., 2002, Hum Brain Mapp)。头皮上读作一个 P100 的波峰，实际是多个相邻源在时间上重叠的结果。

P100 对中央视野（黄斑区）通路尤为敏感：黄斑在皮层代表区所占比例远大于其在视网膜面积中的比例，中心暗点或黄斑病变会显著压低振幅，判读须结合视野检查 (Tobimatsu & Celesia, 2006, Clin Neurophysiol)。但头皮分布不等于源定位——逆问题非唯一，上述定位依赖 fMRI 与视网膜拓扑映射的交叉约束，不能由单一 EEG 记录独立得出 (Di Russo et al., 2002, Hum Brain Mapp)。

### 在 BCI 中的用途

瞬态 VEP 在 BCI 中不是主流：每次刺激后须等待响应衰减才能呈现下一次，单次判读又常需叠加多个试次，信息传输率被压得很低。稳态 VEP 则允许不同目标以不同频率同时闪烁、用频分多址并行编码，这正是 SSVEP-BCI 高传输率的来源 (Cheng et al., 2002, IEEE Trans Biomed Eng)。编码型范式仍有位置：Sutter 用伪随机 m 序列驱动多个目标，以序列与响应的互相关在单次记录中分离各目标的分量 (Sutter, 1992, J Microcomput Appl)。

对 BCI 而言本节最有价值的落点是前置筛查。SSVEP-BCI 的前提是视网膜—视神经—视皮层通路完整、枕区能对闪烁产生可测的节律响应；若 P100 显著延长或振幅缺失，这个前提即不成立，再优化解码算法也无济于事 (Odom et al., 2010, Doc Ophthalmol)。在长时程 SSVEP 实验前先做一次短时程瞬态 VEP 检查，可用几分钟排除视觉通路层面的失败原因。但现有检索范围内未见「VEP 筛查能否预测 SSVEP-BCI 可用性」的系统研究，该用途属方法学推论，敏感度与特异度待核验。

### 与相邻成分的区分

与 SSVEP 的关系最易混淆：两者走同一条视网膜—丘脑—皮层通路，差别在驱动与读出方式。瞬态 VEP 用长间隔、单次可分辨的刺激，在时域取峰；SSVEP 用高重复频率使响应叠成离散谱线，在频域取幅值与相位 (Bach & Meigen, 1999, Doc Ophthalmol)。两者源有重叠，瞬态 VEP 异常常预示 SSVEP 响应减弱，但信噪比特性与最优刺激参数并不通用。

与视网膜电图（electroretinogram, ERG）的区分在记录对象：ERG 用电极直接记录视网膜细胞的电位，VEP 记录同一刺激传到皮层后的结果，两者异常的不同组合指向不同层次的病变 (Marmor et al., 2009, Doc Ophthalmol)。另一类需撇清的现象是视觉刺激引起的 α 节律功率变化：它属事件相关去同步／同步（ERD/ERS），是节律功率的调制而非锁时电位，试次间潜伏期不固定，叠加平均会把它抹平 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。

## 稳态听觉诱发反应（ASSR）

### 波形与潜伏期定义

ASSR 由周期性调制的声音持续驱动听觉系统，在频域表现为调制频率处的稳定谱峰，调制方式可为调幅（AM）、调频（FM）或混合调制（MM）。刺激与响应同时持续，不存在可逐次标记的时域峰，因而没有潜伏期概念，只能以谱峰幅度与相位描述，判据是该频点功率显著高于相邻背景脑电 (Picton et al., 2003, Int J Audiol)。

替代它的是相位延迟：相对调制包络的相位滞后 P 可换算为等效潜伏期 L = P/(360×fm)，载波 750 至 6000 Hz 对应约 20.7 至 16.1 ms，载波越低越长，约 4.5 ms 的差值在改变调制速率与强度后仍稳定 (John & Picton, 2000, Hear Res)，但该换算依赖假定的周期数，不能与瞬态潜伏期等同。调制频率常用两档：40 Hz 附近清醒成人幅度最大却对睡眠与麻醉敏感；80 Hz 幅度较小但更稳定、允许多刺激并行；幅度随调制深度与强度增加 (Picton et al., 2003, Int J Audiol)。

### 诱发条件与范式

载波频率与调制频率相互独立：前者决定兴奋的耳蜗部位，通常取 500–4000 Hz；后者决定响应节律与神经来源。调幅与调频均在 30–50 Hz 引出最一致响应，调幅另有 2–5 Hz、调频另有 3–7 Hz 的可靠低频响应，40 Hz 的调幅与调频响应被认为同源 (Picton et al., 1987, J Acoust Soc Am)。

多频稳态反应（MSSR）让各载波以不同调制频率并行呈现，响应分落各频点，一次记录即可评估多个频率：八个刺激并行时各响应幅度与单独呈现无显著差异，可辨至行为阈值以上平均 14 dB；同一载波叠加多个调制则因耳蜗压缩性整流而幅度下降 (Lins & Picton, 1995, Electroencephalogr Clin Neurophysiol)。临床据此做客观听阈评估，尤其用于婴幼儿与无法配合行为测听者 (Korczak et al., 2012, J Am Acad Audiol)。

### 神经来源

1000 Hz 载波在 12、39、88 Hz 调制下的源分析给出一个中线脑干源与双侧颞上平面皮层源：88 Hz 以脑干为主、皮层成分很小；39 Hz 脑干成分仍在而皮层活动显著增强；12 Hz 提示两者共同参与 (Herdman et al., 2002, Brain Topogr)。

一般认为低调制频率更多反映皮层、高调制频率更多反映脑干与皮层下通路。但该二分法有争议：各频率下两者同时激活、只是权重不同，把 40 Hz 等同于皮层成分、80 Hz 等同于脑干成分属过度简化 (Herdman et al., 2002, Brain Topogr)；综述的表述是「整个听觉神经系统都参与，较低调制频率下皮层贡献更大」 (Picton et al., 2003, Int J Audiol)。

### 在 BCI 中的用途

ASSR-BCI 是听觉 BCI 的主要范式之一，优势是不占用视觉通道，适用于视觉受损、眼动不可控或视觉通道被占用的场景，并以调制频率做频分多址。以 37 与 43 Hz 刺激分置左右声源、用注意调制引起的 ASSR 功率差做二分类，报告了首个在线免视觉 ASSR-BCI (Kim et al., 2011, Annu Int Conf IEEE Eng Med Biol Soc)。

性能量级须如实说明：ASSR 离线正确率 82.6%、信息传输率 1.48 bpm，SSVEP 拼写为 95.2% 与 19.91 bpm，在线信息传输率仅 0.7±0.24 对 17.78±2.08 bpm (Baek et al., 2013, J Neural Eng)；双耳分听中稳态听觉诱发电位的谱成分可区分给声与静息、左右单侧给声，但注意调制不足以支撑单试次通信 (Hill & Schölkopf, 2012, J Neural Eng)。故其使用者与性能远少于 SSVEP-BCI，「完全闭锁患者中是否可用」亦缺乏证据；听觉疲劳、可懂度低、耳机久戴不适与环境噪声为固有限制。

### 与相邻成分的区分

与瞬态听觉诱发电位（ABR、MLR、ALR）是同一通路的不同驱动方式：后者以短声触发、响应在时域分段出现，用峰潜伏期描述；ASSR 以持续调制驱动同一通路，把信息搬到频域，这解释了等效潜伏期与瞬态潜伏期为何不完全一致 (John & Picton, 2000, Hear Res)。

与稳态视觉诱发电位（SSVEP）是类比关系：都是频域稳态响应，都以节律处谱峰为判据，都可用频率编码多目标，区别只在输入通道与神经通路；正因结构同构，SSVEP 的检测方法常被移植到 ASSR (Baek et al., 2013, J Neural Eng)。与听觉事件相关去同步／同步（ERD/ERS）的区分在锁相性：ASSR 与刺激相位锁定，跨试次平均后相位一致保留；ERD/ERS 是背景节律功率的抑制或增强，不要求锁相。

## 躯体感觉诱发电位（SEP）

### 波形与潜伏期定义

躯体感觉诱发电位（somatosensory evoked potential, SEP）是对躯体感觉通路施加短时电刺激后，在头皮与脊柱表面记录的锁时电位，临床最常用正中神经腕部刺激，尺神经与胫神经亦常用。成分按「极性＋典型潜伏期」命名，如 N9（臂丛）、N13（颈髓）、N20（初级体感皮层）。按潜伏期分三段：短潜伏期（<50 ms）、中潜伏期、长潜伏期（>50 ms）；短潜伏期波形稳定、个体差异小，是临床与科研的主要对象，长潜伏期受注意与觉醒影响，重复性差 (Cruccu et al., 2008, Clin Neurophysiol)。

N20 是本节最重要的成分，正常潜伏期约 20 ms，于刺激对侧中央区记录最清晰，代表初级体感皮层（S1）的首次同步激活。非头参考记录下 N20 呈对侧局限分布，同期 N18 却广泛分布于双侧头皮，二者须分开处理，否则会把 N18 误读为 N20 (Desmedt & Cheron, 1981, Electroencephalogr Clin Neurophysiol)。N20 在麻醉下仍相对稳定，故成为术中监测与预后判断的核心指标 (Nuwer et al., 1993, Electroencephalogr Clin Neurophysiol)。

### 诱发条件与范式

刺激为恒流方波脉冲，脉宽 0.1–0.2 ms，强度取运动阈或感觉阈的固定倍数；上肢频率 3–5 Hz，下肢略低。单次电位仅数微伏，被自发电活动淹没，需数百至数千次叠加。国际临床神经生理学联盟（IFCN）的 SEP 推荐对刺激部位、导联、参考点、滤波与叠加次数给出规范，是跨实验室结果可比的前提 (Cruccu et al., 2008, Clin Neurophysiol)。

判读上，绝对潜伏期受身高、体温与年龄影响，单独使用易误判；侧间潜伏期差与波幅比更稳健，故规范要求双侧分别刺激、以自身为对照。麻醉加深与体温下降会延长潜伏期、降低波幅，术中须以基线动态比较，不能套用实验室正常值 (Nuwer et al., 1993, Electroencephalogr Clin Neurophysiol)。

### 神经来源

解剖基础是背柱-内侧丘系通路：Aβ 大纤维进入脊髓后索，在薄束核与楔束核换元后交叉上行成内侧丘系，经丘脑腹后外侧核投射至 S1。皮层记录与影像定位显示，短潜伏期成分主要起源于 S1 的 3b 区，等效偶极子位于中央沟后壁手区，更晚成分来自 3a、1、2 区及次级体感皮层的顺序激活 (Allison et al., 1989, J Neurophysiol)。该通路只承载触觉、振动觉与本体感觉，不承载痛觉与温度觉，故 SEP 正常不能排除痛觉通路病变，这是最常见的误用。

### 在 BCI 中的用途

在 BCI 中瞬态 SEP 不是主流范式，主要出现在三处：一是作为感觉反馈通路完整性的入组筛查，侵入式 BCI 若要实现触觉反馈，前提是体感通路完好；二是作为电极植入手术的配套术中监测，属手术安全措施而非 BCI 本身；三是极少数以体感刺激构建类 P300 选择范式的研究。

必须明确：现有检索范围内未见以瞬态 SEP 作为主要控制信号的 BCI 系统报告。主要障碍是电刺激的不适感难以长时间佩戴，且需数百次叠加才能提取，单次决策的信息传输率远低于 SSVEP 或运动想象。体感的稳态版本（SSSEP）则已有专门研究，以节律振动或高频电刺激的稳态响应实现控制 (Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng)。

### 与相邻成分的区分

与运动诱发电位（MEP）的分工最清楚：MEP 刺激运动皮层、在肌肉记录，考察皮层—皮质脊髓束—肌肉的运动通路；SEP 刺激外周、在头皮记录，考察感觉通路。二者合用才能分别判断感觉与运动纤维的完整性。

与激光诱发电位（LEP）的区别在纤维类别：SEP 由 Aβ 大纤维介导，反映触觉与本体感觉；LEP 由 Aδ/C 小纤维介导，反映痛觉与温度觉，需激光或同心圆电极选择性激活表层小纤维，其成分与 SEP 不可互换解释 (Treede et al., 2003, Neurophysiol Clin)。与 SSVEP 的区别在模态：SSVEP 是视觉通路对节律闪烁的稳态响应，SSSEP 是体感通路的稳态响应，二者共享频谱分析框架，但刺激通道、伪迹来源与舒适性约束不同。

## 运动相关皮层电位（MRCP）

### 波形与潜伏期定义

运动相关皮层电位（movement-related cortical potentials, MRCP）是自发随意动作前后在头皮记录到的一族慢电位，跨度约从动作前 2 s 到动作后数百毫秒，须以肌电或按键时刻为零点做锁时叠加才能浮现 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。Kornhuber 与 Deecke 在自定节奏屈指动作中首次记录到它并命名了准备电位 (Kornhuber & Deecke, 1965, Pflugers Arch)。

典型序列为动作前约 2000 ms 起的准备电位（BP）、约 400–500 ms 起斜率更陡的 NS'、约 100 ms 起的运动电位（MP），动作后转正相 (Shibasaki & Hallett, 2006, Clin Neurophysiol)；颅内记录给出更细边界，足部 NS' 与 MP 分别约在肌电前 300 ms 与 100 ms 起始 (Ikeda et al., 1992, Brain)。幅度仅几微伏，需数十次叠加；它属 5 Hz 以下慢电位，与 β/μ 频带的事件相关去同步是两条分析路线 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。

### 诱发条件与范式

范式用按键、握拳、脚背屈等简单动作，可自定节奏或按外部提示执行；关键不在动作种类而在动作时刻的精确记录，各成分均以肌电起点或按键闭合对齐 (Neshige et al., 1988, Ann Neurol)。自定节奏下 BP 出现更早、幅度更大，外部提示使准备过程部分外化 (Jahanshahi & Hallett, 2003, The Bereitschaftspotential)。

对 BCI 而言，这一条件的本质是「意图到执行」的时间过程：测的不是动作本身，而是动作前皮层逐渐去极化、在执行瞬间达峰的窗口，故能在动作发生前判断意图 (Lew et al., 2012, Front Neuroeng)。

### 神经来源

主流二分法把 BP 分两段：早期段（约动作前 2000 至 1200 ms）起于 pre-SMA 与 SMA proper，前者无部位特异性、后者按躯体定位组织；晚期段即 NS'（约动作前 400 ms 起）见于对侧初级运动皮层（M1）与外侧前运动皮层 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。

证据主要来自癫痫患者的硬膜下记录：一例植入 64 导电极者，手指伸展前的 BP/NS' 极局限于对侧中央前回手运动区与手感觉区内侧部 (Neshige et al., 1988, Ann Neurol)。限定有三：样本为少数难治性癫痫患者、电极位置由临床需要决定；头皮分布不等于源定位，容积传导混合多个发生器；扣带运动区的人体直接记录远少于 SMA 与 M1，只能列为候选 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。

### 在 BCI 中的用途

MRCP-BCI 属运动意图检测路线，与运动想象（MI）的分野在信号本质：MI-BCI 解码 μ/β 频带的 ERD 功率，MRCP-BCI 解码低频慢电位的时域波形，预处理与特征都不通用 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。

单试次检测可行但上限明确：9 导脑电加 ICA 与匹配滤波检测步态启动，真阳性率 76.9±8.97%、假阳性 2.93±1.09 次/分 (Jiang et al., 2015, Clin Neurophysiol)；单电极检测抓握约 75% 的动作可在前 100 ms 检出，计入力度与速度解码后正确分类降至约 45% (Jochumsen et al., 2015, J Neural Eng)。优势是意图自带 MRCP、无需学习、适合被动检测；劣势是幅度极小、依赖叠加、单试次信噪比差，且「动作真发生」与「只想动作」的差异会破坏训练与使用条件的一致性——在线预测中出现过一批无后续动作的预测，被试常报告当时在想动作 (Bai et al., 2011, Clin Neurophysiol)。系统数量与被试规模都远少于 MI-BCI 与 P300-BCI (Jochumsen et al., 2015, J Neural Eng)。

### 与相邻成分的区分

与 BP 是包含关系而非并列：BP 是 MRCP 的前段（动作前约 2 s 至动作起始），MRCP 涵盖 BP、NS'、MP 与运动后电位整族；本页单列一节是因 BP 形成了独立的概念传统，读波形时不应视为两个独立成分 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。

与 ERD/ERS 的分野在分析维度：后者只看频带功率升降、不保留波形 (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)。与 CNV 的分野在诱发源：CNV 由提示刺激诱发、落在警告与命令刺激之间的期待期，无动作也可记录 (Walter et al., 1964, Nature)；二者同为额中央慢负波，仅凭波形难分，须靠范式设计保证解释唯一。与 LRP 的分野在空间：LRP 是左右手动作时的半球差异成分，对哪只手敏感而对是否动作不敏感 (Eimer & Coles, 2003, The Bereitschaftspotential)。

## 准备电位（Bereitschaftspotential）

### 波形与潜伏期定义

准备电位（Bereitschaftspotential, BP）是运动相关皮层电位（MRCP）的前段：动作前约 1–2 s 的缓慢负向漂移，其后才接负向陡峭化（NS'）与运动电位（MP）(Shibasaki & Hallett, 2006, Clin Neurophysiol)。Kornhuber 与 Deecke 的原始描述已区分缓慢上升的早段与陡峭的晚段，后世文献定名为 BP1（约 −2000 至 −1200 ms，双侧对称、Cz 最大）与 BP2（约 −1200 至 −500 ms，开始对侧化）(Kornhuber & Deecke, 1965, Pflugers Arch; Shibasaki & Hallett, 2006, Clin Neurophysiol)。Cz 处幅度常被引为 5–10 µV（该区间原始出处待核验），实测手指峰值 9.0 µV、肩部 11.6 µV，峰值主要来自 NS' 段 (Jankelowitz & Colebatch, 2002, Exp Brain Res)。

起点并非客观拐点，而是相对基线窗口、按阈值穿越或拟合交点标定出的量；基线取 3 s 或 2 s 即改变估计，这是文献间潜伏期不可比的根源 (Triggiani et al., 2026, Neurosci Biobehav Rev)。更强的质疑是，按动作时刻对齐叠加本身即可造出指数上升曲线，起点可能只是平均的产物 (Schurger et al., 2012, Proc Natl Acad Sci U S A)。

### 诱发条件与范式

自定节奏（self-paced）是定义性范式：被试自定动作时刻、无外部提示，以 EMG 起点对齐叠加 (Kornhuber & Deecke, 1965, Pflugers Arch)。改用外部提示后负波更接近关联负变化（CNV），NS' 出现更早且不清晰，故自定节奏属于 BP 定义本身 (Jankelowitz & Colebatch, 2002, Exp Brain Res)。

动作部位改变头皮分布，复杂度只增强晚成分，用力与近端关节参与主要放大 NS' (Shibasaki & Hallett, 2006, Clin Neurophysiol)；最稳定的调制因素是注意与监控 (Triggiani et al., 2026, Neurosci Biobehav Rev)。想象动作是否产生 BP 证据不一致：想象有慢负波但幅度更小、缺清晰 NS' (Jankelowitz & Colebatch, 2002, Exp Brain Res)，早期波形与执行相近而晚期减弱，归因于初级运动皮层（M1）激活不足 (Kranczioch et al., 2010, PLoS One)。

### 神经来源

早成分源于前辅助运动区（pre-SMA）与辅助运动区（SMA），随后为双侧外侧前运动皮层且缺乏部位特异性；动作前约 400 ms 的陡斜率定位于对侧 M1 与外侧前运动皮层，具精确躯体定位 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。硬膜下记录见 BP 于双侧手区、NS' 仅对侧 (Neshige et al., 1988, Brain)，SMA 与 M1 的分工亦经同步记录确认 (Ikeda et al., 1992, Brain)。

头皮分布不等于来源：Cz 最大只说明该处电位最强，逆问题非唯一性使源定位依赖偶极子模型。推论是早成分双侧对称、不区分左右手，不能用于左右分类；左右信息在 C3/C4 导出的偏侧化准备电位（LRP）中，其偏侧化约在动作前 200–400 ms 才出现 (Schurger et al., 2021, Trends Cogn Sci)。

### 在 BCI 中的用途

价值在两点：作为运动意图的早期标志，动作前 1–2 s 已可观测，支持预测性触发；作为门控信号，非自主运动前不出现典型波形，可判断准备是否由用户主动发起 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。

已有报告多以「准备电位」名义做单试次分类：三分类异步 BCI 在空闲、左手、右手自定节奏按键间判别，14 名被试 kappa 0.769 (Abou Zeid et al., 2017, Front Hum Neurosci)，可用信息主要来自偏侧化而非 BP 幅度 (Abou Zeid et al., 2016, J Neural Eng)；以 BP 波形为唯一控制信号的系统，现有检索范围内未见。限制是幅度小、单试次信噪比低，需叠加或强空间滤波；自定节奏契合「用户主动发起」，代价是持续在线监听，与低功耗、低误触发矛盾 (Triggiani et al., 2026, Neurosci Biobehav Rev)。

### 与相邻成分的区分

与 MRCP 是包含关系：MRCP 覆盖动作前准备到动作后复位，BP 只是其前段。最易混淆的是 CNV：两者都是缓慢负漂移、Cz 附近明显，但 CNV 由「警告—执行」刺激对诱发、出现在间隔中，反映期待与准备 (Walter et al., 1964, Nature)；BP 无外部警告刺激、由被试自己发起，提示触发任务中的负波更应称 CNV 的 S2 相关负波 (Jankelowitz & Colebatch, 2002, Exp Brain Res)。

与 LRP 的区分在信息内容：LRP 只在动作前 200–400 ms 出现，携带「哪只手」；BP 早成分携带「是否准备」。与 NS'、MP 的区分在时间窗与陡度：NS' 是动作前约 400 ms 起的陡斜率，MP 紧贴 EMG 起点、对侧手区最大 (Shibasaki & Hallett, 2006, Clin Neurophysiol)。

## 失匹配负波（MMN）

### 波形与潜伏期定义

失匹配负波（mismatch negativity, MMN）是听觉事件相关电位的差异成分，由偏差刺激（deviant）诱发的波形减去标准刺激（standard）诱发的波形得到，在 100–250 ms 时间窗内呈负向偏转，典型峰潜伏期 100–200 ms，随偏差类型与幅度变动，头皮分布以额中央（Fz、FCz）最大、右半球略强 (Näätänen et al., 2007, Clin Neurophysiol)。由于只能由减法获得，MMN 在单个刺激的原始波形上并不以独立峰出现，其量化方式也因此不同于 N1、P2 等外源性成分。

其定义性特征是不依赖注意。被试忽略声音、执行无关任务时，偏差刺激仍引出 MMN：以 1000 Hz 为标准音、1002–1032 Hz 为偏差音，偏差一旦超过辨别阈即可记录到峰潜伏期约 170 ms 的 MMN (Sams et al., 1985, Electroencephalogr Clin Neurophysiol)。同一批偏差若改为要求按键检出，波形上会另叠加一个潜伏期更长、中线分布更靠后的负成分，即 N2b (Sams et al., 1985, Electroencephalogr Clin Neurophysiol)；这一分离是判读该时间窗负波性质的基本依据，也说明报告 MMN 必须交代注意条件。

### 诱发条件与范式

标准范式为听觉 oddball：标准刺激占 80–90%、偏差刺激占 10–20%，偏差维度可为频率、强度、时程、空间位置、语音，乃至音列模式等抽象规律；偏差幅度越大、出现概率越低，MMN 幅度越大、潜伏期越短，刺激间隔（stimulus onset asynchrony, SOA）越短则幅度越大 (Näätänen et al., 2007, Clin Neurophysiol)。

已核验的原始研究可作参数参照。Sams 等采用 80% 标准音与 20% 单一类型偏差音、固定 1 s 刺激间隔、刺激顺序随机 (Sams et al., 1985, Electroencephalogr Clin Neurophysiol)；Herrera-Diaz 等以 450 ms 固定 SOA 呈现 2400 个纯音，并置时程、频率、强度三类偏差，全程为无行为反应的被动任务 (Herrera-Diaz et al., 2023, Front Neurol)。因此报告 MMN 至少须写明标准与偏差比例、SOA、偏差维度与物理幅度、注意控制方式，否则研究间的幅度与潜伏期不可比，也难以排除 N2b 混入。

### 神经来源

MMN 的主要发生器位于双侧颞上回（superior temporal gyrus, STG）的听觉皮层，额叶另有第二个源，位置大致在额下回一带，被认为与随后的注意转换有关；支持这一双源模型的是脑磁图源定位、颅内记录与局灶病变研究三类证据的收敛 (Näätänen et al., 2007, Clin Neurophysiol)。

其计算含义仍有争论。记忆痕迹假说认为，重复的标准刺激在听觉皮层建立起感觉记忆（echoic memory）中的规律表征，偏差刺激与该表征不匹配时触发负波 (Näätänen & Winkler, 1999, Psychol Bull)。适应说则认为重复标准使特征选择性神经元产生适应（adaptation），偏差激活的是适应程度较低的神经元群，其强制性响应本身更强，减法后同样呈负波 (May & Tiitinen, 2010, Psychophysiology; Fishman, 2014, Brain Topogr)，Fishman 判定这一争论尚未解决。折中路径把 MMN 纳入预测编码（predictive coding）框架，颞叶与额叶源分别对应预测误差的表达与传递 (Garrido et al., 2009, Clin Neurophysiol)，但该整合能否成立取决于预测误差与适应可否在实验上分离。

### 在 BCI 中的用途

在脑机接口（brain-computer interface, BCI）中，MMN 属边缘范式，其独特价值是被动与隐蔽：不需主动注意即可引出，可用于无法主动配合者，也不占用视觉通道。目前最成熟的方向是意识障碍（disorders of consciousness, DoC）的残余听觉加工评估，Fischer 等在昏迷患者中记录 MMN 与晚成分听觉诱发电位以区分预后走向 (Fischer et al., 1999, Clin Neurophysiol)；Herrera-Diaz 等连续追踪发现同一患者在 24 h 内可从可检出变为不可检出，提示单次评估不足以支撑预后判断 (Herrera-Diaz et al., 2023, Front Neurol)。

另一条路线是把 MMN 当作可解码的脑状态指标。Brandmeyer 等用多变量模式分类解码单试次失匹配响应，并将分类器输出作为连续信号用于在线追踪与神经反馈，归入被动 BCI 与认知监测 (Brandmeyer et al., 2013, Front Neurosci)；Hill 等更早提出由两条并行听觉序列构成的范式，让用户将注意集中于其中一条以完成二值选择，但该范式依赖注意选择，并非纯被动的 MMN 范式 (Hill et al., 2004, Adv Neural Inf Process Syst)。限制同样明确：MMN 的单试次信噪比极低，可靠检测通常需要数十到上百次叠加，信息传输率远低于以 P300 为主的拼写器类 BCI；以 MMN 为唯一控制信号的在线 BCI 系统，在现有检索范围内报告很少。

### 与相邻成分的区分

与 N2b 的区分最为关键：MMN 不需要注意、在忽略条件下即出现、只能由差异波获得；N2b 需要主动注意、仅在偏差被任务相关地检出时才明显、在偏差刺激的原始波形上即可见，且潜伏期略长、中线分布更靠后 (Sams et al., 1985, Electroencephalogr Clin Neurophysiol)。与 N1 的区分在于成分性质：N1 是标准与偏差刺激共有的外源性成分，反映刺激到达与初级感觉编码，MMN 是两者相减后剩余的差异，因此不能把偏差刺激上更大的 N1 直接当作 MMN (Näätänen et al., 2007, Clin Neurophysiol)。

与 P300/P3a 的区分在于极性与功能：P3a 出现在 MMN 之后，与新异刺激和注意定向有关；同一批数据中 180–230 ms 的 MMN 与 250–350 ms 的 P3a 在时间与功能上均可分离 (Herrera-Diaz et al., 2023, Front Neurol)。此外还存在与 MMN 极性相反的失匹配正波（mismatch positivity, MMP），据报道与特定类型的刺激变化有关；本次检索未取得可核验的 MMP 原始文献，故此处仅作极性相反的对照提及，其具体诱发条件待核验。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki, G., Anastassiou, C. A., Koch, C. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci. 2012;13(6):407-420. | https://doi.org/10.1038/nrn3241 | 综述 | Crossref 题录核验；未读全文，不能支持特定皮层层的电流密度数值 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Donchin et al., 2000, IEEE Trans Rehabil Eng) | Donchin, E., Spencer, K. M., Wijesinghe, R. The mental prosthesis: assessing the speed of a P300-based brain-computer interface. | IEEE Trans Rehabil Eng. 2000;8(2):174-179. | https://doi.org/10.1109/86.847808 | 原始研究 | Crossref 题录核验；未读全文，不能支持其报告的具体比特率数值 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Farwell, L. A., Donchin, E. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | Electroencephalogr Clin Neurophysiol. 1988;70(6):510-523. | https://doi.org/10.1016/0013-4694(88)90149-6 | 原始研究 | Crossref 题录核验；未读全文，不能支持其拼写器的具体准确率与传输率数字 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Luck, 2014, MIT Press) | Luck, S. J. An Introduction to the Event-Related Potential Technique, 2nd ed. | MIT Press. 2014;416 pp. | 无 DOI；ISBN 9780262525855 | 方法学专著 | 核验至出版社与书商书目页（版次、年份、ISBN、页数）；未读正文，不能支持具体页码或单个实验结论 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Michel & Murray, 2012, Neuroimage) | Michel, C. M., Murray, M. M. Towards the utilization of EEG as a brain imaging tool. | Neuroimage. 2012;61(2):371-385. | https://doi.org/10.1016/j.neuroimage.2011.12.039 | 方法学综述 | Crossref 题录核验；未读全文，不能支持具体源定位算法的精度 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP）；N200 电位；失匹配负波（MMN） | (Näätänen et al., 2007, Clin Neurophysiol) | Näätänen, R., Paavilainen, P., Rinne, T., Alho, K. The mismatch negativity (MMN) in basic research of central auditory processing: a review. | Clin Neurophysiol. 2007;118(12):2544-2590. | https://doi.org/10.1016/j.clinph.2007.04.026 | 综述 | 核验至题录；支持 MMN 由听觉偏差引出、源定位指向颞上回听觉皮层、可由被动范式诱发。不能支持 MMN 与 N2b 属同一成分——正文正是据其区分二者。 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Odom et al., 2016, Doc Ophthalmol) | Odom, J. V., Bach, M., Brigell, M., et al.; International Society for Clinical Electrophysiology of Vision. ISCEV standard for clinical visual evoked potentials: (2016 update). | Doc Ophthalmol. 2016;133(1):1-9. | https://doi.org/10.1007/s10633-016-9553-y | 指南 | Crossref 题录核验；仅题录级，不能支持各 VEP 子型的正常值范围 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP）；瞬态视觉诱发电位（VEP）；运动相关皮层电位（MRCP） | (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller, G., Lopes da Silva, F. H. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol. 1999;110(11):1842-1857. | https://doi.org/10.1016/S1388-2457(99)00141-8 | 方法学综述 | 核验深度：Crossref 题录，未获全文。支持 ERD/ERS 以频带功率为表征、与锁时平均波形属两条分析路线的界定。不能支持 β ERD 与 BP 空间分布差异的具体数据，该判断出自 Shibasaki & Hallett 2006。 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Picton et al., 2000, Psychophysiology) | Picton, T. W., Bentin, S., Berg, P., et al. Guidelines for using human event-related potentials to study cognition: recording standards and publication criteria. | Psychophysiology. 2000;37(2):127-152. | https://doi.org/10.1111/1469-8986.3720127 | 指南 | Crossref 题录核验；仅题录级，不能支持具体记录参数阈值 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP）；N200 电位 | (Polich, 2007, Clin Neurophysiol) | Polich, J. Updating P300: an integrative theory of P3a and P3b. | Clin Neurophysiol. 2007;118(10):2128-2148. | https://doi.org/10.1016/j.clinph.2007.04.019 | 综述／理论 | 核验至题录；支持 P3a/P3b 整合理论及 oddball 中 N2b 与 P3b 的配对关系。不能支持 N2b 的独立功能解释——该综述以 P300 为主体。 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Sutton et al., 1965, Science) | Sutton, S., Braren, M., Zubin, J., John, E. R. Evoked-potential correlates of stimulus uncertainty. | Science. 1965;150(3700):1187-1188. | https://doi.org/10.1126/science.150.3700.1187 | 原始研究 | Crossref 题录核验（短文 2 页）；仅题录，不能支持现代 P300 范式参数 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Tallon-Baudry & Bertrand, 1999, Trends Cogn Sci) | Tallon-Baudry, C., Bertrand, O. Oscillatory gamma activity in humans and its role in object representation. | Trends Cogn Sci. 1999;3(4):151-162. | https://doi.org/10.1016/S1364-6613(99)01299-1 | 综述 | Crossref 题录核验；未读全文，不能支持具体频段功率数值 |
| [[TBF-BS/ZH/03_方法与模型轴/神经活动测量/事件相关电位\|事件相关电位]]（ERP） | (Woodman, 2010, Atten Percept Psychophys) | Woodman, G. F. A brief introduction to the use of event-related potentials in studies of perception and attention. | Atten Percept Psychophys. 2010;72(8):2031-2046. | https://doi.org/10.3758/bf03196680 | 方法学综述 | Crossref 题录核验；未读全文，不能支持具体统计流程细节 |
| N200 电位 | (Donkers & van Boxtel, 2004, Brain Cogn) | Donkers F C L, van Boxtel G J M. The N2 in go/no-go tasks reflects conflict monitoring not response inhibition. | Brain Cogn. 2004;56(2):165-176. | https://doi.org/10.1016/j.bandc.2004.04.005 | 原始研究 | 核验至题录（Crossref／OpenAlex 元数据）；题名与摘要立场支持「NoGo-N2 反映冲突监测而非反应抑制」。不能支持该解释已成共识——同领域存在相反结论，正文已注明分歧。 |
| N200 电位 | (Eimer, 1996, Electroencephalogr Clin Neurophysiol) | Eimer M. The N2pc component as an indicator of attentional selectivity. | Electroencephalogr Clin Neurophysiol. 1996;99(3):225-234. | https://doi.org/10.1016/0013-4694(96)95711-9 | 原始研究 | 核验至题录；支持 N2pc 作为注意选择性指标的系统化描述与 200–300 ms 时间窗。不能支持 N2pc 的单一神经源，也不能支持其时间窗在所有任务中恒定。 |
| N200 电位 | (Ferrez & Millán, 2008, IEEE Trans Biomed Eng) | Ferrez P W, Millán J d R. Error-related EEG potentials generated during simulated brain-computer interaction. | IEEE Trans Biomed Eng. 2008;55(3):923-929. | https://doi.org/10.1109/TBME.2007.908083 | 原始研究 | 核验至题录；支持在模拟 BCI 交互中检出错误相关电位并用于纠错与自适应。不能支持其单试次准确率可泛化到其他范式或被试群体。 |
| N200 电位 | (Folstein & Van Petten, 2008, Psychophysiology) | Folstein J R, Van Petten C. Influence of cognitive control and mismatch on the N2 component of the ERP: A review. | Psychophysiology. 2008;45(1):152-170. | https://doi.org/10.1111/j.1469-8986.2007.00602.x | 综述 | 核验至摘要与完整题录；支持 N2 峰窗 200–350 ms、前部 N2 应分为控制相关与失匹配相关亚成分、视觉 oddball 的 N2 属后部分布的注意相关家族。不能支持具体电极点的源定位，也不能支持跨范式的幅度可比性。 |
| N200 电位 | (Gehring et al., 1993, Psychol Sci) | Gehring W J, Goss B, Coles M G H, Meyer D E, Donchin E. A neural system for error detection and compensation. | Psychol Sci. 1993;4(6):385-390. | https://doi.org/10.1111/j.1467-9280.1993.tb00586.x | 原始研究 | 核验至题录；支持 ERN 作为错误反应后额中央负波的首次报告。不能支持 ERN 潜伏期上限在所有任务与被试群体中一致。 |
| N200 电位 | (Luck & Hillyard, 1994, Psychophysiology) | Luck S J, Hillyard S A. Electrophysiological correlates of feature analysis during visual search. | Psychophysiology. 1994;31(3):291-308. | https://doi.org/10.1111/j.1469-8986.1994.tb02218.x | 原始研究 | 核验至题录；支持视觉搜索中对侧后部负波的系统描述与空间过滤解释。不能支持顶叶为唯一源区。 |
| N200 电位 | (Nieuwenhuis et al., 2003, Cogn Affect Behav Neurosci) | Nieuwenhuis S, Yeung N, van den Wildenberg W, Ridderinkhof K R. Electrophysiological correlates of anterior cingulate function in a go/no-go task: Effects of response conflict and trial type frequency. | Cogn Affect Behav Neurosci. 2003;3(1):17-26. | https://doi.org/10.3758/CABN.3.1.17 | 原始研究 | 核验至题录；支持 Go/NoGo 中 ACC 功能与反应冲突、试次频率的关联。属 ERP 与 ACC 功能的相关性证据，不能作为 ACC 是 N2 发生源的因果证明。 |
| N200 电位 | (Yeung et al., 2004, Psychol Rev) | Yeung N, Botvinick M M, Cohen J D. The neural basis of error detection: Conflict monitoring and the error-related negativity. | Psychol Rev. 2004;111(4):931-959. | https://doi.org/10.1037/0033-295X.111.4.931 | 理论／综述 | 核验至题录；支持以冲突监测框架统一解释 ERN 与冲突相关负波。属计算层面理论模型，不能支持 N2 与 ERN 是同一成分。 |
| 瞬态视觉诱发电位（VEP） | (Bach & Meigen, 1999, Doc Ophthalmol) | Bach M, Meigen T. Do's and don'ts in Fourier analysis of steady-state potentials. | Doc Ophthalmol. 1999;99(1):69-82. | https://doi.org/10.1023/a:1002648202420 | 方法学 | 仅题录核验（未获全文）；支持稳态响应需在频域取幅值与相位这一分析原则，不能支持瞬态 VEP 的波形参数，也不能支持两者在 BCI 中的优劣比较。 |
| 瞬态视觉诱发电位（VEP） | (Cheng et al., 2002, IEEE Trans Biomed Eng) | Cheng M, Gao X, Gao S, Xu D. Design and implementation of a brain-computer interface with high transfer rates. | IEEE Trans Biomed Eng. 2002;49(10):1181-1186. | https://doi.org/10.1109/tbme.2002.803536 | 原始研究 | 仅题录核验；支持 SSVEP-BCI 的高传输率与多目标频率编码，不能支持瞬态 VEP 与 SSVEP 的定量性能对比。 |
| 瞬态视觉诱发电位（VEP） | (Di Russo et al., 2002, Hum Brain Mapp) | Di Russo F, Martínez A, Sereno MI, Pitzalis S, Hillyard SA. Cortical sources of the early components of the visual evoked potential. | Hum Brain Mapp. 2002;15(2):95-111. | https://doi.org/10.1002/hbm.10010 | 原始研究 | 摘要核验，含 C1／P1 早晚期相／N150 的峰潜伏期与解剖定位；源定位基于等亮度棋盘格加偶极子建模与 fMRI 约束，不能外推到闪光刺激或其他刺激参数。 |
| 瞬态视觉诱发电位（VEP） | (Halliday et al., 1972, Lancet) | Halliday AM, McDonald WI, Mushin J. Delayed visual evoked response in optic neuritis. | Lancet. 1972;299(7758):982-985. | https://doi.org/10.1016/s0140-6736(72)91155-5 | 原始研究 | 仅题录核验；确立视神经炎 VEP 延迟这一经典发现，不能支持现代多导联协议或任何定量诊断阈值。 |
| 瞬态视觉诱发电位（VEP） | (Marmor et al., 2009, Doc Ophthalmol) | Marmor MF, Fulton AB, Holder GE, Miyake Y, Brigell M, Bach M. ISCEV Standard for full-field clinical electroretinography (2008 update). | Doc Ophthalmol. 2009;118(1):69-77. | https://doi.org/10.1007/s10633-008-9155-4 | 指南 | 仅题录核验；仅用于界定 ERG 记录视网膜、VEP 记录皮层这一分工，不能支持 ERG 各波细胞起源的逐条引证（该细节属标准正文，本次未核）。 |
| 瞬态视觉诱发电位（VEP） | (Odom et al., 2010, Doc Ophthalmol) | Odom JV, Bach M, Brigell M, Holder GE, McCulloch DL, Tormene AP, Vaegan. ISCEV standard for clinical visual evoked potentials (2009 update). | Doc Ophthalmol. 2010;120(1):111-119. | https://doi.org/10.1007/s10633-009-9195-4 | 指南 | Europe PMC 摘要全文核验，含两档方格尺寸、枕中线单导联、闪光 VEP 视野下限与「核心协议仅覆盖视交叉前功能」等原文表述；不能支持 P100 正常值的具体分布，也不能支持 BCI 用途。 |
| 瞬态视觉诱发电位（VEP） | (Sutter, 1992, J Microcomput Appl) | Sutter EE. The brain response interface: communication through visually-induced electrical brain responses. | J Microcomput Appl. 1992;15(1):31-45. | https://doi.org/10.1016/0745-7138(92)90045-7 | 原始研究 | 仅题录核验；常被误引为 Nature 论文，实际刊于 Journal of Microcomput Appl，引用须按本条著录；不能支持 m 序列解码的具体准确率。 |
| 瞬态视觉诱发电位（VEP） | (Tobimatsu & Celesia, 2006, Clin Neurophysiol) | Tobimatsu S, Celesia GG. Studies of human visual pathophysiology with visual evoked potentials. | Clin Neurophysiol. 2006;117(7):1414-1433. | https://doi.org/10.1016/j.clinph.2006.01.004 | 综述 | Europe PMC 摘要核验，原文明确「全视野翻转 VEP 适于评估前部视路、半视野刺激对交叉后功能最有效」；黄斑代表区放大一句为教科书级共识的概括，该文摘要未给定量比例。 |
| 稳态听觉诱发反应（ASSR） | (Baek et al., 2013, J Neural Eng) | Baek HJ, Kim HS, Heo J, Lim YG, Park KS. Brain-computer interfaces using capacitive measurement of visual or auditory steady-state responses. | J Neural Eng. 2013;10(2):024001. | https://doi.org/10.1088/1741-2560/10/2/024001 | 原始研究 | 核验摘要。支持：ASSR 离线 82.6%/1.48 bpm、在线 ITR 0.7±0.24 bpm，SSVEP 离线 95.2%/19.91 bpm、在线 17.78±2.08 bpm。不能支持：湿电极条件下 ASSR 性能上限的一般化（样本仅 5 人）。 |
| 稳态听觉诱发反应（ASSR） | (Herdman et al., 2002, Brain Topogr) | Herdman AT, Lins O, Van Roon P, Stapells DR, Scherg M, Picton TW. Intracerebral sources of human auditory steady-state responses. | Brain Topogr. 2002;15(2):69-86. | https://doi.org/10.1023/A:1021470822922 | 原始研究 | 核验摘要。支持：中线脑干源与双侧颞上平面皮层源模型，88 Hz 以脑干为主、39 Hz 皮层活动显著增强、12 Hz 两者共同参与。不能支持：源定位的个体化精度与深部源可分辨性。 |
| 稳态听觉诱发反应（ASSR） | (Hill & Schölkopf, 2012, J Neural Eng) | Hill NJ, Schölkopf B. An online brain-computer interface based on shifting attention to concurrent streams of auditory stimuli. | J Neural Eng. 2012;9(2):026011. | https://doi.org/10.1088/1741-2560/9/2/026011 | 原始研究 | 核验摘要。支持：SSAEP 谱成分可区分给声/静息与左右单侧给声，但注意调制不足以支撑单试次通信，ERP 明显更优；13 名健康受试者 ERP 二分类 75%–96%。不能支持：完全闭锁患者的可用性（受试者为健康人）。 |
| 稳态听觉诱发反应（ASSR） | (John & Picton, 2000, Hear Res) | John MS, Picton TW. Human auditory steady-state responses to amplitude-modulated tones: phase and latency measurements. | Hear Res. 2000;141(1-2):57-79. | https://doi.org/10.1016/S0378-5955(99)00209-9 | 原始研究 | 核验摘要。支持：L = P/(360×fm) 换算关系，750/1500/3000/6000 Hz 载波等效潜伏期 20.7/17.7/16.1/16.1 ms，约 4.5 ms 载波相关差值在多种操纵下稳定。不能支持：其他调制频率区间与临床人群的潜伏期常模。 |
| 稳态听觉诱发反应（ASSR） | (Kim et al., 2011, Annu Int Conf IEEE Eng Med Biol Soc) | Kim DW, Cho JH, Hwang HJ, Lim JH, Im CH. A vision-free brain-computer interface (BCI) paradigm based on auditory selective attention. | Annu Int Conf IEEE Eng Med Biol Soc. 2011;2011:3684-7. | https://doi.org/10.1109/IEMBS.2011.6090623 | 原始研究（会议论文） | 核验摘要。支持：37/43 Hz 分置声源、以注意调制引起的 ASSR 功率差做二分类，正确率 64.67%–84.33%，为首个在线免视觉 ASSR-BCI。不能支持：长期使用效果与患者群体适用性。 |
| 稳态听觉诱发反应（ASSR） | (Korczak et al., 2012, J Am Acad Audiol) | Korczak P, Smart J, Delgado R, Strobel TM, Bradford C. Auditory steady-state responses. | J Am Acad Audiol. 2012;23(3):146-70. | https://doi.org/10.3766/jaaa.23.3.3 | 教学综述（tutorial） | 核验摘要。支持：ASSR 用于客观估计听阈、术语与刺激/记录/校准的特殊性、阈值预测精度受人群与听力损失构型影响。不能支持：具体机构的操作规范条文与推荐参数值。 |
| 稳态听觉诱发反应（ASSR） | (Lins & Picton, 1995, Electroencephalogr Clin Neurophysiol) | Lins OG, Picton TW. Auditory steady-state responses to multiple simultaneous stimuli. | Electroencephalogr Clin Neurophysiol. 1995;96(5):420-32. | https://doi.org/10.1016/0168-5597(95)00048-W | 原始研究 | 核验摘要。支持：八刺激并行时幅度与单独呈现无显著差异、可辨至行为阈值以上平均 14 dB、同一载波多调制因压缩性整流而幅度下降。不能支持：MSSR 在婴幼儿临床样本中的阈值一致性。 |
| 稳态听觉诱发反应（ASSR） | (Picton et al., 1987, J Acoust Soc Am) | Picton TW, Skinner CR, Champagne SC, Kellett AJ, Maiste AC. Potentials evoked by the sinusoidal modulation of the amplitude or frequency of a tone. | J Acoust Soc Am. 1987;82(1):165-78. | https://doi.org/10.1121/1.395560 | 原始研究 | 核验摘要。支持：AM 与 FM 在 30–50 Hz 最一致，AM 另有 2–5 Hz、FM 另有 3–7 Hz 可靠响应，40 Hz AM 与 FM 同源。不能支持：调制深度与相位关系的定量模型。 |
| 稳态听觉诱发反应（ASSR） | (Picton et al., 2003, Int J Audiol) | Picton TW, John MS, Dimitrijevic A, Purcell D. Human auditory steady-state responses. | Int J Audiol. 2003;42(4):177-219. | https://doi.org/10.3109/14992020309101316 | 综述 | 仅核验 PubMed 摘要与题录，未读全文。支持：40 Hz 在清醒时最突出、快调制受觉醒影响小、多刺激并行不显著损失幅度、幅度随调制深度与强度增加、全听觉神经系统参与且低频调制皮层贡献更大。不能支持：各临床人群阈值预测误差的具体数值。 |
| 躯体感觉诱发电位（SEP） | (Allison et al., 1989, J Neurophysiol) | Allison T, McCarthy G, Wood CC, Darcey TM, Spencer DD, Williamson PD. Human cortical potentials evoked by stimulation of the median nerve. I. Cytoarchitectonic areas generating short-latency activity. | J Neurophysiol. 1989;62(3):694-710. | https://doi.org/10.1152/jn.1989.62.3.694 | 原始研究 | 仅核验题录（Semantic Scholar，PubMed 2769354），未读全文；支持短潜伏期成分起源于 S1 3b 区及更晚成分的区划顺序，不能支持各成分精确潜伏期数值 |
| 躯体感觉诱发电位（SEP） | (Cruccu et al., 2008, Clin Neurophysiol) | Cruccu G, Aminoff MJ, Curio G, Guerit JM, Kakigi R, Mauguiere F, Rossini PM, Treede RD, Garcia-Larrea L. Recommendations for the clinical use of somatosensory-evoked potentials. | Clin Neurophysiol. 2008;119(8):1705-1719. | https://doi.org/10.1016/j.clinph.2008.03.016 | 指南（IFCN 推荐） | 仅核验题录与刊名卷期（Crossref 与 Semantic Scholar，PubMed 18486546），未读全文；支持成分命名、短/中/长潜伏期划分与刺激记录参数的一般表述，不能支持具体数值阈值与各实验室正常值 |
| 躯体感觉诱发电位（SEP） | (Desmedt & Cheron, 1981, Electroencephalogr Clin Neurophysiol) | Desmedt JE, Cheron G. Non-cephalic reference recording of early somatosensory potentials to finger stimulation in adult or aging normal: differentiation of widespread N18 and contralateral N20 from the prerolandic p22 and N30 components. | Electroencephalogr Clin Neurophysiol. 1981;52(6):553-570. | https://doi.org/10.1016/0013-4694(81)91430-9 | 原始研究 | 仅核验题录（Crossref），未读全文；支持 N18 广泛分布与 N20 对侧局限分布的区分，不能支持其偶极子定位的定量结果 |
| 躯体感觉诱发电位（SEP） | (Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng) | Muller-Putz GR, Scherer R, Neuper C, Pfurtscheller G. Steady-state somatosensory evoked potentials: suitable brain signals for brain-computer interfaces? | IEEE Trans Neural Syst Rehabil Eng. 2006;14(1):30-37. | https://doi.org/10.1109/TNSRE.2005.863842 | 原始研究 | 仅核验题录（Crossref），未读全文；支持 SSSEP 作为 BCI 控制信号的可行性与其属稳态响应，不能支持其分类正确率与舒适性定量的具体数字 |
| 躯体感觉诱发电位（SEP） | (Nuwer et al., 1993, Electroencephalogr Clin Neurophysiol) | Nuwer MR, Daube J, Fischer C, Schramm J, Yingling CD. Neuromonitoring during surgery. Report of an IFCN committee. | Electroencephalogr Clin Neurophysiol. 1993;87(5):263-276. | https://doi.org/10.1016/0013-4694(93)90179-y | 指南（IFCN 委员会报告） | 仅核验题录（Crossref），未读全文；支持术中监测中 SEP 的稳定性与基线比较原则，不能支持具体报警判据（如波幅下降百分比阈值）。任务提示的「Nuwer et al. 1994」在 Crossref 未命中对应 SEP 术中指南，此处以核到的 1993 年该委员会报告替代 |
| 躯体感觉诱发电位（SEP） | (Treede et al., 2003, Neurophysiol Clin) | Treede RD, Lorenz J, Baumgartner U. Clinical usefulness of laser-evoked potentials. | Neurophysiol Clin. 2003;33(6):303-314. | https://doi.org/10.1016/j.neucli.2003.10.009 | 综述 | 仅核验题录（Crossref），未读全文；支持 LEP 由 Aδ/C 小纤维介导、与 SEP 分属不同纤维系统的对照表述，不能支持 LEP 具体波形参数。任务提示的「Kany & Treede」未在 Crossref 命中，此处以 Treede 等 2003 综述替代 |
| 运动相关皮层电位（MRCP） | (Bai et al., 2011, Clin Neurophysiol) | Bai O, Rathi V, Lin P, Huang D, Battapady H, Fei DY, Schneider L, Houdayer E, Chen X, Hallett M. Prediction of human voluntary movement before it occurs. | Clin Neurophysiol. 2011;122(2):364-372. | https://doi.org/10.1016/j.clinph.2010.07.010 | 原始研究（BCI 应用） | 核验深度：PubMed 摘要全文。支持在线预测平均提前 0.62±0.25 s，以及存在无后续动作的预测且被试报告当时在想动作。不能支持「想动作」与「执行」的电位定量差异，该现象为被试口头报告。 |
| 运动相关皮层电位（MRCP） | (Eimer & Coles, 2003, The Bereitschaftspotential) | Eimer M, Coles MGH. The lateralized readiness potential. | In: The Bereitschaftspotential. Boston: Springer. 2003:229-248. | https://doi.org/10.1007/978-1-4615-0189-3\_14 | 专著章节（综述） | 核验深度：Crossref 题录（书名、页码、年份），未获全文。支持 LRP 由左右运动皮层电位差减得到、对反应侧敏感的成分定义。不能支持 LRP 单试次检测性能，本页未引用任何 LRP-BCI 指标。 |
| 运动相关皮层电位（MRCP）；准备电位（Bereitschaftspotential） | (Ikeda et al., 1992, Brain) | Ikeda A, Lüders HO, Burgess RC, Shibasaki H. Movement-related potentials recorded from supplementary motor area and primary motor area. | Brain. 1992;115(Pt 4):1017-1043. | https://doi.org/10.1093/brain/115.4.1017 | 原始研究（颅内硬膜下记录） | 核验深度：PubMed 摘要全文。支持 NS' 与 MP 相对肌电起点的潜伏期（足部 300/100 ms，手指 MP 50 ms）。不能支持人群普遍化，样本仅 2 例癫痫患者；本页仅据其潜伏期数据引用，未采用其 SMA 躯体定位结论。 |
| 运动相关皮层电位（MRCP） | (Jahanshahi & Hallett, 2003, The Bereitschaftspotential) | Jahanshahi M, Hallett M. The Bereitschaftspotential: what does it measure and where does it come from? | In: The Bereitschaftspotential. Boston: Springer. 2003:1-17. | https://doi.org/10.1007/978-1-4615-0189-3\_1 | 专著章节（综述） | 核验深度：Crossref 题录（书名、页码、年份），未获全文。支持自定节奏与提示节奏条件下准备电位形态差异的一般陈述。不能支持具体潜伏期或幅度的量化对比。 |
| 运动相关皮层电位（MRCP） | (Jiang et al., 2015, Clin Neurophysiol) | Jiang N, Gizzi L, Mrachacz-Kersting N, Dremstrup K, Farina D. A brain-computer interface for single-trial detection of gait initiation from movement related cortical potentials. | Clin Neurophysiol. 2015;126(1):154-159. | https://doi.org/10.1016/j.clinph.2014.05.003 | 原始研究（BCI 应用） | 核验深度：PubMed 摘要全文。支持 9 导脑电、ICA 与匹配滤波下的检测指标（TPR 76.9±8.97%，FPR 2.93±1.09 次/分）。不能支持多类解码或闭环控制，样本为 9 名健康被试。 |
| 运动相关皮层电位（MRCP） | (Jochumsen et al., 2015, J Neural Eng) | Jochumsen M, Khan Niazi I, Taylor D, Farina D, Dremstrup K. Detecting and classifying movement-related cortical potentials associated with hand movements in healthy subjects and stroke patients from single-electrode, single-trial EEG. | J Neural Eng. 2015;12(5):056013. | https://doi.org/10.1088/1741-2560/12/5/056013 | 原始研究（BCI 应用） | 核验深度：PubMed 摘要全文。支持单电极下约 75% 动作前 100 ms 检出、检出加分类约 45%，且执行与想象均被纳入检测。不能支持想象与执行在波形上可区分；「系统数量少于 MI/P300」为本页基于文献规模的判断，非该文结论。 |
| 运动相关皮层电位（MRCP）；准备电位（Bereitschaftspotential） | (Kornhuber & Deecke, 1965, Pflugers Arch) | Kornhuber HH, Deecke L. Hirnpotentialänderungen bei Willkürbewegungen und passiven Bewegungen des Menschen: Bereitschaftspotential und reafferente Potentiale. | Pflugers Arch für die gesamte Physiologie des Menschen und der Tiere. 1965;284:1-17. | https://doi.org/10.1007/BF00412364 | 原始研究 | Crossref 元数据核验（题名、作者、卷期页、DOI 可解析）；仅题录，未见全文。支持 BP 的首次描述与 BP1/BP2 二分框架；不能支持具体潜伏期数值的跨被试普适性。 |
| 运动相关皮层电位（MRCP） | (Lew et al., 2012, Front Neuroeng) | Lew E, Chavarriaga R, Silvoni S, Millán Jdel R. Detection of self-paced reaching movement intention from EEG signals. | Front Neuroeng. 2012;5:13. | https://doi.org/10.3389/fneng.2012.00013 | 原始研究（BCI 应用） | 核验深度：PubMed 摘要全文。支持以 0.1–1 Hz 慢电位做单试次意图检测、动作前约 500 ms 判出，12 名被试含 2 名卒中者。不能支持长期使用性能，未与 MI-BCI 同条件对照。 |
| 运动相关皮层电位（MRCP） | (Neshige et al., 1988, Ann Neurol) | Neshige R, Lüders H, Friedman L, Shibasaki H. Recording of movement-related potentials from the human cortex. | Ann Neurol. 1988;24(3):439-445. | https://doi.org/10.1002/ana.410240313 | 原始研究（颅内硬膜下记录） | 核验深度：PubMed 摘要全文。支持以肌电起点为对齐基准的平均方法，以及 BP/NS' 在手运动区与手感觉区的局限分布。不能支持 SMA 参与（该例电极覆盖中央区），样本为 1 例肿瘤继发癫痫患者。 |
| 运动相关皮层电位（MRCP）；准备电位（Bereitschaftspotential） | (Shibasaki & Hallett, 2006, Clin Neurophysiol) | Shibasaki H, Hallett M. What is the Bereitschaftspotential? | Clin Neurophysiol. 2006;117(11):2341-2356. | https://doi.org/10.1016/j.clinph.2006.04.025 | 综述（权威） | PubMed 摘要全文核验。支持早成分（pre-SMA/SMA、双侧前运动）与晚成分（对侧 M1）的源定位总结、复杂度只增强晚成分、非自主运动前无典型 BP；摘要未给幅度区间，不能支持任何具体 µV 数值。 |
| 运动相关皮层电位（MRCP）；准备电位（Bereitschaftspotential） | (Walter et al., 1964, Nature) | Walter WG, Cooper R, Aldridge VJ, McCallum WC, Winter AL. Contingent negative variation: an electric sign of sensori-motor association and expectancy in the human brain. | Nature. 1964;203(4943):380-384. | https://doi.org/10.1038/203380a0 | 原始研究 | Crossref 元数据核验；仅题录，未见全文。作为 CNV 原始文献用于对照，支持「CNV 由警告—执行刺激对诱发、反映期待」的定义来源；不能支持 CNV 与 BP 在头皮下不可区分的说法。 |
| 准备电位（Bereitschaftspotential） | (Abou Zeid et al., 2016, J Neural Eng) | Abou Zeid E, Rezazadeh Sereshkeh A, Chau T. A pipeline of spatio-temporal filtering for predicting the laterality of self-initiated fine movements from single-trial readiness potentials. | J Neural Eng. 2016;13(6):066012. | https://doi.org/10.1088/1741-2560/13/6/066012 | 原始研究（方法学） | Crossref 元数据核验（题名、作者、卷期页、DOI）；仅题录，未见摘要。仅用于说明单试次可用信息偏重偏侧化，不能支持其分类精度数值。 |
| 准备电位（Bereitschaftspotential） | (Abou Zeid et al., 2017, Front Hum Neurosci) | Abou Zeid E, Rezazadeh Sereshkeh A, Schultz B, Chau T. A ternary brain-computer interface based on single-trial readiness potentials of self-initiated fine movements: a diversified classification scheme. | Front Hum Neurosci. 2017;11:254. | https://doi.org/10.3389/fnhum.2017.00254 | 原始研究（BCI 系统） | PubMed 摘要全文核验（PMID 28596725）。支持空闲／左手／右手三分类、14 名被试、Cohen's kappa 0.769；单一数据集离线分析，不能支持在线闭环性能或临床可用性。 |
| 准备电位（Bereitschaftspotential） | (Jankelowitz & Colebatch, 2002, Exp Brain Res) | Jankelowitz SK, Colebatch JG. Movement-related potentials associated with self-paced, cued and imagined arm movements. | Exp Brain Res. 2002;147(1):98-107. | https://doi.org/10.1007/s00221-002-1220-8 | 原始研究 | PubMed 摘要全文核验（PMID 12373374）。支持自定节奏起点均值 1.2 s、手指 9.0 µV／肩 11.6 µV 且峰值主要来自 NS'、想象幅度更小且无清晰 NS'、提示触发负波类似 CNV 的 S2 成分；n=12–14，不能支持「想象动作一律不产生 BP」，也不足以确立 5–10 µV 的通用区间。 |
| 准备电位（Bereitschaftspotential） | (Kranczioch et al., 2010, PLoS One) | Kranczioch C, Mathews S, Dean P, Sterr A. Task complexity differentially affects executed and imagined movement preparation: evidence from movement-related potentials. | PLoS One. 2010;5(2):e9284. | https://doi.org/10.1371/journal.pone.0009284 | 原始研究 | 网页正文核验（PLOS 全文页，含其对既有文献的归纳）。支持想象与执行在准备早期波形相近、晚期幅度减弱并归因于 M1 激活不足；该段为归纳他人结果，不能作为想象 BP 存在与否的判决性证据。 |
| 准备电位（Bereitschaftspotential） | (Neshige et al., 1988, Brain) | Neshige R, Lüders H, Shibasaki H. Recording of movement-related potentials from scalp and cortex in man. | Brain. 1988;111(Pt 3):719-736. | 无 DOI | 原始研究 | PubMed 摘要全文核验（PMID 3382918）；该卷期未见注册 DOI，故写「无 DOI」。支持硬膜下电极下 BP 双侧出现、NS' 仅对侧；样本为 7 例癫痫患者，不能外推为健康人群的普遍源分布。 |
| 准备电位（Bereitschaftspotential） | (Schurger et al., 2012, Proc Natl Acad Sci U S A) | Schurger A, Sitt JD, Dehaene S. An accumulator model for spontaneous neural activity prior to self-initiated movement. | Proc Natl Acad Sci U S A. 2012;109(42). | https://doi.org/10.1073/pnas.1210467109 | 原始研究（建模） | Crossref 摘要核验，全文未取。支持「按动作时刻对齐的平均可造出指数上升曲线、起点可能非神经事件」这一竞争解释；属模型论证，不能据此否定 BP 的神经实在性。 |
| 准备电位（Bereitschaftspotential） | (Schurger et al., 2021, Trends Cogn Sci) | Schurger A, Hu P, Pak J, Roskies AL. What is the readiness potential? | Trends Cogn Sci. 2021;25(7):558-570. | https://doi.org/10.1016/j.tics.2021.04.001 | 综述 | PMC 正文核验（PMC8192467）。支持偏侧化约在动作前 200–400 ms 出现、LRP 与 RP 的信息差异；该文对 RP 的解释持批判立场，不能当作 BP 机制共识。 |
| 准备电位（Bereitschaftspotential） | (Triggiani et al., 2026, Neurosci Biobehav Rev) | Triggiani AI, Whitmarsh A, Schurger A, Maoz U, Hallett M. Factors that influence the amplitude of the Bereitschaftspotential. | Neurosci Biobehav Rev. 2026;187:106738. | https://doi.org/10.1016/j.neubiorev.2026.106738 | 综述 | PMC 正文核验（PMC13240108）。支持「注意是最一致的幅度调制因素」、幅度个体差异大、CNV/BP/SPN 需区分；为叙述性综述而非元分析，不能支持效应量估计，也未给出起点判据的量化标准。 |
| 失匹配负波（MMN） | (Brandmeyer et al., 2013, Front Neurosci) | Brandmeyer A, Sadakata M, Spyrou L, McQueen JM, Desain P. Decoding of single-trial auditory mismatch responses for online perceptual monitoring and neurofeedback. | Front Neurosci. 2013;7:265. | https://doi.org/10.3389/fnins.2013.00265 | 原始研究（方法学） | 全文核验；提供单试次解码、在线追踪与被动 BCI 的可行性证据及序列参数（85%/15%、500 ms 间隔），不能支持闭环系统的信息传输率数值。 |
| 失匹配负波（MMN） | (Fischer et al., 1999, Clin Neurophysiol) | Fischer C, Morlet D, Bouchet P, Luaute J, Jourdan C, Salord F. Mismatch negativity and late auditory evoked potentials in comatose patients. | Clin Neurophysiol. 1999;110(9):1601-1610. | https://doi.org/10.1016/s1388-2457(99)00131-5 | 原始研究 | 仅题录核验（未获摘要与全文）；只能支持「昏迷患者中记录 MMN 与晚成分听觉诱发电位用于预后区分」的方向性表述，不能支持预后准确率或阈值。 |
| 失匹配负波（MMN） | (Fishman, 2014, Brain Topogr) | Fishman YI. The mechanisms and meaning of the mismatch negativity. | Brain Topogr. 2014;27(4):500-526. | https://doi.org/10.1007/s10548-013-0337-3 | 综述 | 摘要全文核验；区分适应说与感觉记忆说并判定争论未决，可支持「争论存在」，但作者立场偏向适应说。注意该文常被误标为 Front Hum Neurosci，实际发表于 Brain Topogr。 |
| 失匹配负波（MMN） | (Garrido et al., 2009, Clin Neurophysiol) | Garrido MI, Kilner JM, Stephan KE, Friston KJ. The mismatch negativity: a review of underlying mechanisms. | Clin Neurophysiol. 2009;120(3):453-463. | https://doi.org/10.1016/j.clinph.2008.11.029 | 综述 | 摘要核验；支持预测编码整合框架的表述，但该框架是作者提出的统一尝试，不能据此认为机制已有定论。 |
| 失匹配负波（MMN） | (Herrera-Diaz et al., 2023, Front Neurol) | Herrera-Diaz A, Boshra R, Tavakoli P, Lin CA, Pajankar N, Bagheri E, Kolesar R, Fox-Robichaud A, Hamielec C, Reilly JP, Connolly JF. Tracking auditory mismatch negativity responses during full conscious state and coma. | Front Neurol. 2023;14:1111691. | https://doi.org/10.3389/fneur.2023.1111691 | 原始研究 | 全文核验；提供 450 ms SOA、2400 个纯音、三类偏差的被动范式参数，及 MMN 与 P3a 的时间窗分离与 24 h 内可检出性波动；样本为 17 名健康对照与 3 名昏迷患者，不能支持 MMN 作为预后指标的效度结论。 |
| 失匹配负波（MMN） | (Hill et al., 2004, Adv Neural Inf Process Syst) | Hill NJ, Lal TN, Bierig K, Birbaumer N, Schölkopf B, Saul LK, Weiss Y, Bottou L. An auditory paradigm for brain-computer interfaces. | Adv Neural Inf Process Syst. 2004;17. | https://proceedings.neurips.cc/paper\_files/paper/2004/hash/921c2dc40d0b979c2910298d2f880152-Abstract.html | 会议论文（原始研究） | 摘要与题录核验，无 DOI；说明听觉序列范式与 SVM 分类的早期尝试，但该范式依赖注意选择，不能作为纯被动 MMN-BCI 的证据。 |
| 失匹配负波（MMN） | (May & Tiitinen, 2010, Psychophysiology) | May PJC, Tiitinen H. Mismatch negativity (MMN), the deviance-elicited auditory deflection, explained. | Psychophysiology. 2010;47(1):66-122. | https://doi.org/10.1111/j.1469-8986.2009.00856.x | 综述 | 仅题录核验（摘要被出版方隐去，未读全文）；代表适应说的强立场，不能作为中立结论引用。 |
| 失匹配负波（MMN） | (Näätänen & Winkler, 1999, Psychol Bull) | Näätänen R, Winkler I. The concept of auditory stimulus representation in cognitive neuroscience. | Psychol Bull. 1999;125(6):826-859. | https://doi.org/10.1037/0033-2909.125.6.826 | 理论综述 | 仅题录核验（出版方隐去摘要，未获全文）；仅支持感觉记忆表征与记忆痕迹假说的理论表述，不能支持任何实验参数或效应量。 |
| 失匹配负波（MMN） | (Sams et al., 1985, Electroencephalogr Clin Neurophysiol) | Sams M, Paavilainen P, Alho K, Näätänen R. Auditory frequency discrimination and event-related potentials. | Electroencephalogr Clin Neurophysiol. 1985;62(6):437-448. | https://doi.org/10.1016/0168-5597(85)90054-1 | 原始研究 | 摘要全文核验；提供忽略条件引出 MMN（峰潜伏期约 170 ms）及与 N2b 分离的原始证据，但仅 6 名被试、只操纵频率维度，不能外推到其他维度或临床人群。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：自发节律与诱发成分是两条互补的信号路线，前者看功率、后者看波形。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/事件相关去同步与同步（ERD与ERS）|事件相关去同步与同步（ERD与ERS）]]（待建设）：ERD/ERS 虽由事件触发，但表征的是功率变化而非锁时波形，属两条路线的交叉地带。
- [[TBF-BCI/ZH/知识节点/神经信号/神经电活动的记录尺度/头皮脑电（EEG 信号）|头皮脑电（EEG 信号）]]（待建设）：本页所有成分在头皮上的可观测性都受容积传导与信噪比限制。
- [[TBF-BCI/ZH/知识节点/神经信号/神经电活动的记录尺度/皮层脑电（ECoG 信号）|皮层脑电（ECoG 信号）]]（待建设）：ECoG 上的诱发成分幅度更大、频率成分更宽，与头皮 ERP 不可直接类比。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-034 辅助生理信号（EOG EMG ECG 运动惯性）|G-034 辅助生理信号（EOG EMG ECG 运动惯性）]]：眼电与肌电是诱发成分分析中最主要的锁时伪迹来源。
- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：刺激伪迹与工频干扰会直接污染短潜伏期成分（如 VEP、SEP）。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：P300 拼写器等范式的性能以分类指标报告，与本节成分参数是两套语言。
