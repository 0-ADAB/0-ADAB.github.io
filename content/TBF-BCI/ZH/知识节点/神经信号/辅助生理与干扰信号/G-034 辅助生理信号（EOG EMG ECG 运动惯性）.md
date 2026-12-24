---
publish: true
type: signal
title: "辅助生理信号（EOG/EMG/ECG/运动惯性）"
description: "眼电、肌电、心电与运动惯性四类非脑信号的定义、采集与在脑机接口中的双重角色：既可作为独立控制通道，也是脑电最常见的污染源。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 辅助生理信号（EOG/EMG/ECG/运动惯性）

> **一句话定义：** 辅助生理信号（auxiliary physiological signals）指不来自中枢神经、但可与脑电同步采集并直接影响脑机接口可用性的身体电信号与运动信号，典型为眼电、肌电、心电与运动惯性四类；它们既是脑机接口的补充控制源，也是脑电最主要的污染来源 (Fatourechi et al., 2007, Clin Neurophysiol)。

## 快速理解

这四类信号在脑机接口里有**两副面孔**，这是读本页的主线。第一副是资源：眼电可以做出每分钟几十字符的打字通道，肌电可以驱动假肢，运动惯性可以补偿头动与姿态，它们构成「不依赖脑电也能通信」的备选路径。第二副是威胁：眼动、眨眼、吞咽、心跳、行走都会在头皮电极上留下幅度远大于脑电的电位，若不处理，分类器学到的可能是眼动而不是意图 (Fatourechi et al., 2007, Clin Neurophysiol)。

判断一条辅助信号在本页属于哪一面，问三个问题。第一问**它是否携带独立于脑电的信息**：眼电携带注视与扫视方向，肌电携带残余运动单位募集，两者都能单独构成控制信号；心电与运动惯性则主要作为状态与伪迹的标记。第二问**它与脑电的幅度比是多少**：头皮上眼电可达数百微伏、肌电可达数十至数百微伏，而脑电的诱发成分常在 1–10 微伏量级，比例悬殊决定了「先分离再分析」是必要而非可选 (Fatourechi et al., 2007, Clin Neurophysiol)。第三问**它是否与目标意图共变**：若被试一想动手就先动眼，那么去除眼电的同时也可能去除了意图本身，这类耦合是本节最需要小心的地方。

阅读路径：关心「用眼电做输入」读第一节；关心「肌电作为控制或作为污染」读第二节；关心「心电伪迹与心率状态」读第三节；关心「头动、姿态与可穿戴采集」读第四节。四节共同的收尾问题在第五节集中处理——辅助信号与脑电的耦合与分离不是纯技术问题，它决定了一个系统的性能数字是否可信。

## 眼电（EOG）

### 信号来源与频带

眼球在电学上近似为角膜-视网膜偶极子（corneo-retinal dipole）：角膜侧相对前额约 +13 mV、眼底为负，转动改变偶极子朝向，眼周电极即记录到随注视方向变化的电位 (Lins, 1993, Brain Topogr)。该电位含真实直流分量，通带下限常取直流或 0.1 Hz；工程上上限多设在 30 Hz 附近，因扫视（saccade）呈阶跃、眨眼（blink）呈短促尖峰，能量集中于低频。30 Hz 属常见设置而非规范值，现有检索范围内未见系统界定眼电通带的文献；眨眼时程亦缺可直接引用的数值，磁搜索线圈与眼轮匝肌肌电的同步测量显示自发眨眼比电刺激瞬目更长、变异更大且受眼位调制 (VanderWerf, 2003, J Neurophysiol)，「0.1–0.4 s」这一区间未见原始测量直接给出（检索口径：Crossref 与 PubMed 中 EOG 带宽、滤波与眨眼时程文献）。

### 采集方式

常规配置为双极导联：左右外眦一对记录水平眼动，单眼上下缘一对记录垂直眼动，两路各自差分以抑制共模干扰，再经放大与模数转换进入采集系统 (Belkhiria, 2022, Sensors)。与脑电同步采集时参考安排是首要问题：共用参考则参考点上的眼电同相进入两侧通道，独立参考则须处理两套地电位之差，现有检索范围内未见针对该取舍的系统比较。更根本的约束是双向混入——眼电通道本身含脑电成分 (Jung et al., 2000, Psychophysiology)，故校正结果依赖眼电通道数、传播系数由原始还是分段平均数据估计、是否按眼动类型分别校正，Croft 与 Barry 据此给出分阶段建议流程 (Croft, 2000, Neurophysiol Clin)。

### 在 BCI 中的用途（辅助控制或伪迹校正）

作为独立控制通道，眼电较早由助行系统验证，以眼动驱动轮椅与图形界面 (Barea, 2002, IEEE Trans Neural Syst Rehabil Eng)；打字方向有眼电虚拟键盘 (Usakli, 2010, IEEE Trans Instrum Meas)，以及仅用单通道眨眼的异步拼写器，八名健康被试同步模式平均准确率 94.4%、单字符 4.14 s (He, 2017, IEEE Trans Neural Syst Rehabil Eng)，与 P300 拼写器相比五字母任务平均 25 s 对 105 s (Usakli, 2010, Comput Intell Neurosci)；眼动电位低至 ±40 μV 的肌萎缩侧索硬化患者仍可借听觉引导拼写，表现随幅度衰减 (Tonin, 2020, Sci Rep)。此路线须与眼动追踪（eye tracking）区分：后者靠红外照明与计算机视觉解算瞳孔与角膜反射，功耗高、与戴镜者兼容性差且遮挡视野，眼电只用电极、不遮挡视野 (Belkhiria, 2022, Sensors)，测量对象不同，不可混称。作为伪迹源，校正主要靠回归与盲源分离：全自动回归流程在 22 通道记录上可减少约 80% 眼电伪迹 (Schlögl, 2007, Clin Neurophysiol)，独立成分分析能分离眼动与眨眼成分，优于回归与主成分分析 (Jung et al., 2000, Psychophysiology)；但回归去眼电必然减掉相关脑电，且眨眼源于眼睑滑过带正电角膜、向上扫视源于偶极子转向，头皮地形显著不同，须分别对待 (Picton, 2000, Clin Neurophysiol)；子空间方法在 69 名被试上把残差相关压到 0.1 以下、错误相关与运动相关电位衰减小于 0.5 μV (Kobler, 2020, Neuroimage)。

### 典型干扰特征

眼电伪迹幅度明显高于脑电，眼周记录的眼动电位可达百微伏量级 (Tonin, 2020, Sci Rep)，经传播因子衰减后在额区仍可观，而传播因子随电极位置系统变化 (Lins, 1993, Brain Topogr)，额区正是与眼电空间重叠最重处 (Picton, 2000, Clin Neurophysiol)。时域形态相对可辨：扫视呈阶跃并停留于新注视点，眨眼呈短促尖峰后回落，可据波形检测而非单纯幅度阈值识别 (He, 2017, IEEE Trans Neural Syst Rehabil Eng)。

### 与脑电的耦合与分离

耦合难点集中在低频：额区慢波与 δ 活动同眼电残余在频谱上重叠，去伪迹后的残留易被误读为额区慢活动 (Kobler, 2020, Neuroimage)，而校正又可能削掉真实额区成分 (Jung et al., 2000, Psychophysiology)，「去得干净」与「留得完整」难以兼得。意图层面更难拆：眼动与手部动作在自然任务中常同步，已有工作直接把眨眼与注视当作显式指令与运动想象并行使用 (He, 2020, IEEE Trans Neural Syst Rehabil Eng)，分类器学到的「运动意图」可能部分来自伴随眼动；「想动眼」与「想动手」在无外显动作时是否共变，现有检索范围内未见直接量化实验（检索口径：Crossref 与 PubMed 中 EOG 与运动意图耦合文献）。

## 肌电（EMG）

### 信号来源与频带

肌电源于脊髓前角运动神经元所支配的肌纤维群的同步去极化：单个运动单位在容积导体中叠加为运动单位动作电位（motor unit action potential, MUAP），众多 MUAP 按募集顺序与发放率叠加，才形成体表可测的肌电 (De Luca, 1997, J Appl Biomech)。其能量分布很宽，表面肌电的主要能量集中在 20–300 Hz，而脑电常取的 30–80 Hz γ 频段与之几乎完全重叠，这一重叠是本节全部困难的根源 (Muthukumaraswamy, 2013, Front Hum Neurosci)。下限并无统一定值：对九块面部、下颌、口腔与颈部肌肉的系统测量把最优高通截止频率定在 15–25 Hz，且随肌肉而异，低通取 400–500 Hz 已足够 (van Boxtel, 2001, Psychophysiology)。可见「20 Hz 下限」是工程惯例而非生理边界。

### 采集方式

表面电极（surface EMG, sEMG）贴于皮肤，记录大范围运动单位叠加形成的干涉图样，无创、可长期佩戴，代价是空间选择性与单运动单位分辨力有限；针极（needle EMG）刺入肌肉，可记录单个 MUAP 的时限与波幅，是临床神经肌肉疾病诊断的常规手段，但有创，不宜用于长期接口 (Mills, 2005, J Neurol Neurosurg Psychiatry)。表面记录的质量取决于传感器与贴放程序，SENIAM 项目为此给出系统推荐 (Hermens, 2000, J Electromyogr Kinesiol)；差分放大抑制共模干扰、皮肤清洁与去角质降低接触阻抗，则是获得可用信号的前置条件。面部与颈部肌电在言语类 BCI 中另有地位：面部 sEMG 可在声学信号不可用时直接重建语音，并保留韵律与说话人身份等副语言线索 (Janke, 2017, IEEE/ACM Trans Audio Speech Lang Process)，代价是通道间串扰强，吞咽与表情动作构成持续背景干扰。

### 在 BCI 中的用途（辅助控制或伪迹校正）

作为独立控制通道，肌电最成熟的落地是肌电假肢（myoelectric prosthesis）：截肢者以残余肌肉收缩驱动多自由度上肢假肢，模式识别在离线多类判别上表现良好，临床可用的灵巧度却长期提升有限，属「算法指标优于产品体验」的典型 (Scheme, 2011, J Rehabil Res Dev)。对重度运动障碍者，残余肌肉往往比脑电更早可用，这也是面部肌电在辅助沟通中反复被选中的原因 (Janke, 2017, IEEE/ACM Trans Audio Speech Lang Process)。反过来，肌电是头皮记录中最难缠的伪迹源：额肌、颞肌与咬肌紧邻额区与颞区电极，活动经容积传导直接进入脑电通道，皱眉、咬牙、吞咽与转头都能造成宽带偏移 (Goncharova, 2003, Clin Neurophysiol)。对两百余篇 BCI 文献的综述指出，多数研究未说明是否处理肌电与眼电伪迹，而伪迹足以改变所观察神经现象的特征，甚至被误当作控制信号使用 (Fatourechi et al., 2007, Clin Neurophysiol)。

### 典型干扰特征

肌电伪迹在频域呈宽带分布而非窄带峰，与工频干扰的 50/60 Hz 窄峰形成对照，幅度随收缩强度单调上升，时域包络与肌电爆发同步。空间上有规律可循：额肌活动在 20–30 Hz、颞肌在 40–80 Hz 于相应区域达到最大，向中央区衰减并展宽；即使收缩强度仅为最大随意收缩的 15%，平均数据中顶点附近 12 Hz 以上、部分个体 8 Hz 以上仍可检出显著污染 (Goncharova, 2003, Clin Neurophysiol)。更棘手的是它与认知活动共变：即便没有明显动作，思维活动本身也会使头皮记录中的肌电成分升高，提示「思考时 γ 增强」的部分报道可能来自未被察觉的肌肉紧张 (Whitham, 2008, Clin Neurophysiol)。

### 与脑电的耦合与分离

分离的难度可用一个极端实验标定：在神经肌肉阻滞、肌张力消失的状态下重复认知任务，头皮记录中 20 Hz 以上功率下降 10–200 倍，作者据此判断该频段头皮信号的大部分并非脑源 (Whitham, 2007, Clin Neurophysiol)。肌电污染因此不仅抬高 γ 功率，也可能在多通道间制造同步——同一肌肉源经容积传导同时进入多个电极，足以在相干与连接指标上伪造出「功能连接」，但现有检索范围内未见对该效应的定量实证（检索口径：Crossref 与 OpenAlex 中 muscle artifact 与 connectivity 的交叉检索）。去除手段各有代价：独立成分分析可分离肌电成分，其成分判定已在药物性麻痹条件下得到验证 (Fitzgibbon, 2016, Clin Neurophysiol)，表面拉普拉斯借空间滤波压低广泛分布的肌电 (Fitzgibbon, 2015, Int J Psychophysiol)；提高高通截止能抑制运动伪迹与基线漂移，但截止频率一旦越过肌电主要能量带，就会连同真实的高频脑电一并削掉 (van Boxtel, 2001, Psychophysiology; De Luca, 2010, J Biomech)。最后一层是意图归属：在肌萎缩侧索硬化（amyotrophic lateral sclerosis, ALS）中，肌电与脑电不是替代关系而是先后关系——眼动与残余肌电在病程中支撑沟通，脑机接口是这些通道失效后的兜底；29 例 ALS 与其他重症患者的汇总分析显示沟通能力与身体损伤程度强相关，7 例完全闭锁者无一恢复基本的是否沟通 (Kübler, 2008, Clin Neurophysiol)，而直接比较中眼动仪在信息传输率、可用性与认知负荷上均优于 P300 脑机接口 (Pasqualotto, 2015, Neurorehabil Neural Repair)。

## 心电（ECG）

### 信号来源与频带

心电（electrocardiography, ECG）由窦房结（sinoatrial node）起搏，心室除极在体表记为 P 波、QRS 复合波与 T 波，QRS 斜率最大，R 峰因而是心搏锁时分析的锚点。能量自心率基频按谐波展开：55 次/分（R-R 间期 1.08 秒）的心电，前 30 次谐波（0.9–27 Hz）已能近乎完整重建波形 (Buendía-Fuentes et al., 2012, ISRN Cardiol)。带宽随用途变：诊断须保留 ST 段与 T 波，实时判读的高通截止不宜高于 0.05 Hz，0.5 Hz 会造成 ST 段伪性偏移 (Buendía-Fuentes et al., 2012, ISRN Cardiol)；监护只取心率与心律，带宽可窄。系统规范另见 (Kligfield et al., 2007, Circulation)，但「诊断 0.05–150 Hz、监护 0.5–40 Hz」这一配对数值在本次可读全文中未获一手支持。

### 采集方式

临床标准是 12 导联（12-lead），由肢体导联与胸导联从多个视角重建心电向量，其放置与记录方法由标准化文件规定 (Kligfield et al., 2007, Circulation)。脑机接口（brain-computer interface, BCI）几乎不为此专设电极：常见做法是保留 1–2 个胸导，或干脆不设专设导联，直接从已有的脑电（electroencephalography, EEG）通道识别心搏，因为头皮电极本身就在拾取心脏电场。代价是 R 峰的信噪比由脑电布局决定、不可控；益处是不增加佩戴负担，且伪迹与「信号」同出一份记录，二者的分离因此不是额外工序，而是同一个问题的两个方向。

### 在 BCI 中的用途（辅助控制或伪迹校正）

两面性由此确立。作为状态量，心率与心率变异性（heart rate variability, HRV）反映自主神经张力，被动脑机接口（passive BCI）的框架正是把这类实时状态解码用于人机系统的自适应 (Zander & Kothe, 2011, J Neural Eng)；一项纳入 20 项研究、逾 1.9 万名被试的系统综述显示，交感活动升高与副交感活动降低均与多个认知域的表现变差相关 (Forte et al., 2019, Front Neurosci)，HRV 与神经影像指标的元分析亦支持其作为应激与健康标记 (Thayer et al., 2012, Neurosci Biobehav Rev)，中枢端还有前扣带—岛叶环路调控自主神经输出的证据 (Critchley, 2005, J Comp Neurol)。但这些结果均为组水平相关，不足以支持「用 HRV 实时估计单被试认知负荷并据此触发切换」这一工程主张；现有检索范围内未见可核验的实时性验证。

### 典型干扰特征

作为伪迹源，心电在头皮上表现得高度刻板：与 R 峰锁时的周期性尖峰，节律规则，间隔约 0.6–1.2 秒（对应 50–100 次/分），在多个通道同时出现且极性一致——后两点是与眼电、肌电区分的关键，那两类随眼动或肌肉收缩出现，通道间极性常相反。心脏电场的体表分布本就不均，QRS 与 T 波期间的伪迹最显著，两半球间存在明显不对称，头部转动还会改变场的分布 (Dirlich et al., 1997, Electroencephalogr Clin Neurophysiol)；用平衡非头参考（balanced non-cephalic reference）记录时，伪迹幅度可达约 100 µV (Ishiyama et al., 1982, Electroencephalogr Clin Neurophysiol)，这与参考电极靠近心脏、颈部或耳垂时污染更重的经验一致。

### 与脑电的耦合与分离

分离的难点在频域重叠：心搏谐波落在 δ 与 θ 频段，不处理时慢波与诱发成分的判读会被系统性污染；对脉动伪迹的定量分析显示，逐电极做平均模板减法（average artifact subtraction, AAS）之后多个频段能量同时下降，癫痫样棘波的识别正确率提高 (Allen et al., 1998, Neuroimage)。AAS 依赖可靠的 R 峰检测与干净的平均模板，逐搏波形随呼吸周期变化会留下残差 (Ishiyama et al., 1982, Electroencephalogr Clin Neurophysiol)；盲源分离（blind source separation）提供了不依赖模板的另一条路径 (Jung et al., 2000, Psychophysiology)。但并非所有「心电相关的脑电」都是伪迹：心跳诱发电位（heartbeat-evoked potential, HEP）是心搏与皮层活动的真实耦合，须与心脏场伪迹、脉动伪迹分开处理 (Park & Blanke, 2019, Neuroimage)，否则去伪迹时会连同脑—内脏交互的信号一并删掉。BCI 研究对伪迹处理的报告本身也不充分 (Fatourechi et al., 2007, Clin Neurophysiol)，惟该文摘要未涉及心电，不能当作心电专属证据。

## 运动与惯性传感信号

### 信号来源与频带

运动与惯性信号记录机械量而非生物电：加速度计（accelerometer）测比力，陀螺仪（gyroscope）测角速度，磁力计（magnetometer）测地磁方向，三者常集成为惯性测量单元（inertial measurement unit, IMU），弯曲传感器（flex sensor）与力传感器（force sensor）把关节角度与接触力转为电学量。频带上限由任务决定：三轴加速度计须覆盖人体加速度的幅度与频率范围 (Bouten, 1997, IEEE Trans Biomed Eng)，行走时脑电运动伪迹的基频与步频同步并带谐波 (Kilicarslan & Contreras-Vidal, 2019, J Neural Eng)，震颤更高，手部特发性震颤加速度谱峰均值约 5.8 Hz (Elble, 2000, Neurology)。加速度计输出始终混有重力分量，振荡频率越低占比越大 (Elble, 2005, Clin Neurophysiol)。0–20 Hz 与 20–50 Hz 这一常见分段本次检索未见原始出处，故只写有据的锚点。

### 采集方式

采集形态有三类：独立可穿戴惯性单元贴于前额、腕或足；与脑电帽刚性或柔性集成，使惯性坐标系与电极阵列保持固定几何关系；或直接借用商用头戴设备的内置陀螺仪 (Rosas-Cholula, 2013, Sensors)。真正的难点是时间基准，两套设备的晶振与传输链路各自独立，对齐误差在伪迹回归中直接变成相位误差。已有实验用红外视频追踪电极位移、并在前额与足部另置惯性单元来分段步态 (Kilicarslan & Contreras-Vidal, 2019, J Neural Eng)，但这是为特定实验搭建的外部观测，不是通用同步方案；以「time synchronization」「clock drift」与脑电、多模态组合检索 PubMed 仅得 8 条且均非针对该误差的定量评估，故现有检索范围内未见系统性评估。

### 在 BCI 中的用途（辅助控制或伪迹校正）

用途分两面。作为独立控制通道，[[TBF-BCI/ZH/知识节点/概念与原理/领域边界与分类/混合脑机接口|混合脑机接口]]（hybrid BCI）框架明确允许在主脑电通道之外接入心率或眼动追踪一类外部输入 (Pfurtscheller 等, 2010, Front Neurosci)；落到具体系统，商用头戴设备的陀螺仪可直接驱动光标，配合眨眼检测平均检出率 94.9% (Rosas-Cholula, 2013, Sensors)，另一系统以眼电注视方向与感觉运动节律去同步联合决策，在线正确率 89.3%、耗时 2.4 秒 (Jiang 等, 2014, Biomed Mater Eng)，说明外部输入可与脑电按决策层组合而非替代脑电。作为伪迹参考通道，其价值更稳定：陀螺仪与脑电在特征层、得分层、决策层融合检测头动伪迹，三种融合均优于单模态，特征融合与和规则得分融合提升最大 (O'Regan & Marnane, 2013, J Neurosci Methods)；用前额加速度计导出步频、据此在独立成分中定位运动伪迹，是行走场景可复用的做法 (Arad 等, 2018, PLoS One)。

### 典型干扰特征

机械振动经电极与皮肤的相对位移转成电位变化，中间环节是界面阻抗改变，故伪迹幅度既取决于运动强度，也取决于电极贴合质量；明胶头模加机器人 0–2 Hz 正弦位移的实验显示，线缆摆动是主要贡献者，电极表面积增大只带来小幅改善 (Symeonidou 等, 2018, Sensors)。与肌电伪迹的关系需说清：二者在频域可以重叠，行走时稳定头部的颈部肌电与运动伪迹都在步频处出现谱峰 (Arad 等, 2018, PLoS One)，单看频谱无法区分；但时域因果不同，肌电源于运动单位募集、与肌肉激活同时发生，运动伪迹源于机械位移、滞后于躯体运动。

### 与脑电的耦合与分离

以惯性信号为参考做回归或引导独立成分分析，前提是参考与被校正对象同源，而这个前提不总成立。用不导电泳帽加涂胶假发隔离出纯运动伪迹的实验（9 名被试，0.4–1.6 米每秒）显示，伪迹随速度、被试与电极位置差异很大，与头加速度相关性不好，滑动平均与小波方法只压低低频、无法完全去除 (Kline 等, 2015, J Neural Eng)。机制上，颅骨与皮肤存在非刚体运动，摇头时产生额外伪迹分量，使头皮与参考层信号的幅度和时间进程出现较大差异，参考法效果随头动类型而变、摇头最难校正 (Spencer 等, 2018, Neuroimage)。因此惯性单元测的是头与躯体的整体运动，不是电极与皮肤的微小相对位移，参考通道只解释与刚体运动同相的那一部分；绕开这一限制的思路是直接测噪声本身，双电极方案一极记录信号加噪声、一极电隔离只记噪声，在 1.00–2.00 Hz 正弦运动下把信噪比恢复到接近静止水平 (Nordin 等, 2018, J Neural Eng)。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 眼电（EOG） | (Barea, 2002, IEEE Trans Neural Syst Rehabil Eng) | Barea R, Boquete L, Mazo M, López E. System for assisted mobility using eye movements based on electrooculography. | IEEE Trans Neural Syst Rehabil Eng. 2002;10(4):209-218. | https://doi.org/10.1109/TNSRE.2002.806829 | 原始研究 | 读到 PubMed 摘要。支持基于眼电的助行系统用于轮椅引导与图形界面。未读到准确率与信息传输率，不能支持性能对比。 |
| 眼电（EOG） | (Belkhiria, 2022, Sensors) | Belkhiria C, Boudir A, Hurter C, Peysakhovich V. EOG-Based Human-Computer Interface: 2000-2020 Review. | Sensors (Basel). 2022;22(13):4914. | https://doi.org/10.3390/s22134914 | 综述 | 读到摘要与 PMC 正文片段（正文被截断）。支持电极式采集流程，以及视频眼动追踪需红外照明与计算机视觉、功耗高、与戴镜者兼容性差且遮挡视野。未读到其带宽与滤波参数建议，不能支持 30 Hz 上限。 |
| 眼电（EOG） | (Croft, 2000, Neurophysiol Clin) | Croft RJ, Barry RJ. Removal of ocular artifact from the EEG: a review. | Neurophysiol Clin. 2000;30(1):5-19. | https://doi.org/10.1016/S0987-7053(00)00055-1 | 综述 | 读到 PubMed 摘要。支持校正结果依赖眼电通道数、传播系数由原始或平均数据估计、是否按眼动类型分别校正，并给出分阶段建议流程。不能支持具体算法的量化性能，也未涉及在线 BCI 场景。 |
| 眼电（EOG） | (He, 2017, IEEE Trans Neural Syst Rehabil Eng) | He S, Li Y. A Single-Channel EOG-Based Speller. | IEEE Trans Neural Syst Rehabil Eng. 2017;25(11):1978-1987. | https://doi.org/10.1109/TNSRE.2017.2716109 | 原始研究 | 读到 PubMed 摘要。支持单通道眨眼拼写、8 名健康被试同步模式准确率 94.4% 与单字符 4.14 s、异步模式 93.43% 与空闲假阳性 0.03 次每分、基于波形检测的眨眼识别。限于健康被试，不能支持患者群体表现。 |
| 眼电（EOG） | (He, 2020, IEEE Trans Neural Syst Rehabil Eng) | He S, Zhou Y, Yu T, Zhang R, Huang Q, Chuai L, Mustafa MU, Gu Z, Yu ZL, Tan H, Li Y. EEG- and EOG-Based Asynchronous Hybrid BCI: A System Integrating a Speller, a Web Browser, an E-Mail Client, and a File Explorer. | IEEE Trans Neural Syst Rehabil Eng. 2020;28(2):519-530. | https://doi.org/10.1109/TNSRE.2019.2961309 | 原始研究 | 读到 PubMed 摘要。支持把眨眼与目标闪烁同步用作按钮选择、与运动想象构成混合范式。只能证明眼动与运动想象可并行使用，不能证明「想动眼」与「想动手」在无外显动作时共变。 |
| 眼电（EOG）；心电（ECG） | (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, Lee TW, McKeown MJ, Iragui V, Sejnowski TJ. Removing electroencephalographic artifacts by blind source separation. | Psychophysiology. 2000;37(2):163-178. | https://doi.org/10.1111/1469-8986.3720163 | 方法学原始研究 | 核验深度：仅题录（Crossref）。仅支持「盲源分离可用于去除 EEG 伪迹」这一题录级事实。不能支持：对 ECG 伪迹的具体去除效果、成分数选择、与 AAS 的优劣比较。 |
| 眼电（EOG） | (Kobler, 2020, Neuroimage) | Kobler RJ, Sburlea AI, Lopes-Dias C, Schwarz A, Hirata M, Müller-Putz GR. Corneo-retinal-dipole and eyelid-related eye artifacts can be corrected offline and online in electroencephalographic and magnetoencephalographic signals. | Neuroimage. 2020;218:117000. | https://doi.org/10.1016/j.neuroimage.2020.117000 | 原始研究 | 读到 PubMed 摘要。支持稀疏子空间方法在 69 名被试上残差相关 <0.1、错误相关与运动相关皮层电位衰减 <0.5 μV、校准约 5 分钟后可在线运行、相关伪迹至少 1–1.5 h 平稳。作者报告的是有界衰减而非零损伤，不能支持「校正完全无损」。 |
| 眼电（EOG） | (Lins, 1993, Brain Topogr) | Lins OG, Picton TW, Berg P, Scherg M. Ocular artifacts in EEG and event-related potentials. I: Scalp topography. | Brain Topogr. 1993;6(1):51-63. | https://doi.org/10.1007/BF01234127 | 原始研究 | 读到 PubMed 摘要。支持角膜侧约 +13 mV 稳态直流电位、等效偶极子朝向随眼动改变、传播因子随电极位置变化且眨眼与上扫视不同。不能支持任何通带数值，也不能支持 BCI 控制性能。 |
| 眼电（EOG） | (Picton, 2000, Clin Neurophysiol) | Picton TW, van Roon P, Armilio ML, Berg P, Ille N, Scherg M. The correction of ocular artifacts: a topographic perspective. | Clin Neurophysiol. 2000;111(1):53-65. | https://doi.org/10.1016/S1388-2457(99)00227-8 | 原始研究 | 读到 PubMed 摘要。支持 60 名被试上眨眼与向上扫视头皮地形显著不同，前者源于眼睑滑过带正电角膜、后者源于偶极子朝向改变，故校正须分别处理。不能支持任何特定算法的残差量化。 |
| 眼电（EOG） | (Schlögl, 2007, Clin Neurophysiol) | Schlögl A, Keinrath C, Zimmermann D, Scherer R, Leeb R, Pfurtscheller G. A fully automated correction method of EOG artifacts in EEG recordings. | Clin Neurophysiol. 2007;118(1):98-104. | https://doi.org/10.1016/j.clinph.2006.09.003 | 原始研究 | 读到 PubMed 摘要。支持基于回归的全自动校正、22 通道 18 段记录、可减少约 80% 眼电伪迹、支持在线运行。80% 为该方法自评指标，不能支持校正后脑电无失真。 |
| 眼电（EOG） | (Tonin, 2020, Sci Rep) | Tonin A, Jaramillo-Gonzalez A, Rana A, Khalili-Ardali M, Birbaumer N, Chaudhary U. Auditory Electrooculogram-based Communication System for ALS Patients in Transition from Locked-in to Complete Locked-in State. | Sci Rep. 2020;10(1):8452. | https://doi.org/10.1038/s41598-020-65333-1 | 原始研究 | 读到 PubMed 摘要。支持 4 名 ALS 患者眼动电位自 ±200 μV 衰减至 ±40 μV 仍可拼写、表现随幅度下降。样本极小且为纵向个案系列，不能支持一般人群的幅度-性能关系，也不能支持健康人眼电幅度上限。 |
| 眼电（EOG） | (Usakli, 2010, Comput Intell Neurosci) | Usakli AB, Gurkan S, Aloise F, Vecchiato G, Babiloni F. On the use of electrooculogram for efficient human computer interfaces. | Comput Intell Neurosci. 2010;2010:135629. | https://doi.org/10.1155/2010/135629 | 原始研究 | 读到 PubMed 摘要。支持与 P300 拼写器的速度对比（五字母平均 25 s 对 105 s）。样本与范式规模小，不能支持泛化到其他拼写范式或长期使用。 |
| 眼电（EOG） | (Usakli, 2010, IEEE Trans Instrum Meas) | Usakli AB, Gurkan S. Design of a Novel Efficient Human-Computer Interface: An Electrooculagram Based Virtual Keyboard. | IEEE Trans Instrum Meas. 2010;59(8):2099-2108. | https://doi.org/10.1109/TIM.2009.2030923 | 原始研究 | 仅核到 Crossref 题录（题名原文拼作 Electrooculagram）。支持「存在眼电虚拟键盘」这一事实与题录信息；未读摘要与全文，不能支持按键数、准确率、速度等任何数值。 |
| 眼电（EOG） | (VanderWerf, 2003, J Neurophysiol) | VanderWerf F, Brassinga P, Reits D, Aramideh M, Ongerboer de Visser B. Eyelid movements: behavioral studies of blinking in humans under different stimulus conditions. | J Neurophysiol. 2003;89(5):2784-2796. | https://doi.org/10.1152/jn.00557.2002 | 原始研究 | 读到 PubMed 摘要。支持自发眨眼时程长于电刺激瞬目、变异更大、受眼位调制。摘要未给绝对毫秒值，故不能支持「眨眼 0.1–0.4 s」；且测量对象为眼睑位移与眼轮匝肌肌电，非眼电记录。 |
| 肌电（EMG） | (De Luca, 1997, J Appl Biomech) | De Luca CJ. The use of surface electromyography in biomechanics. | J Appl Biomech. 1997;13(2):135-163. | https://doi.org/10.1123/jab.13.2.135 | 综述／方法学专论 | 读到 OpenAlex 完整摘要。支持表面肌电有三类应用（激活时序、力-肌电关系、疲劳指标）、记录保真度受多重技术因素影响并给出 16 条检测／分析／解释建议。不能支持任何具体频带数值，也不能支持 MUAP 叠加的定量模型；「MUAP 叠加」是摘要所依托的教科书机制，本文只作方法学出处。 |
| 肌电（EMG） | (De Luca, 2010, J Biomech) | De Luca CJ, Gilmore LD, Kuznetsov M, Roy SH. Filtering the surface EMG signal: movement artifact and baseline noise contamination. | J Biomech. 2010;43(8):1573-1579. | https://doi.org/10.1016/j.jbiomech.2010.01.027 | 原始研究／方法学 | 仅题录级核验（Crossref 全记录含作者、卷期页与 17 条参考文献；Elsevier 未提供摘要，未读正文）。只能支持「表面肌电滤波需在运动伪迹与基线噪声之间取舍」这一题目层面的判断，不能支持任何截止频率数值；正文中「越过主要能量带会削掉高频脑电」由 van Boxtel 2001 支撑，本文不承担该结论。 |
| 肌电（EMG）；心电（ECG） | (Fatourechi et al., 2007, Clin Neurophysiol) | Fatourechi M, Bashashati A, Ward RK, Birch GE. EMG and EOG artifacts in brain computer interface systems: a survey. | Clin Neurophysiol. 2007;118(3):480-494. | https://doi.org/10.1016/j.clinph.2006.10.019 | 综述 | 读到完整摘要。支持该综述覆盖 250 篇以上文献、多数 BCI 论文未报告是否考虑肌电与眼电伪迹、仅少数报告自动剔除或去除方法，且伪迹可能改变神经现象特征甚至被误用为控制源。不能支持任何去除算法的性能对比，也不能支持「多数」的确切比例（摘要未给分母口径）。 |
| 肌电（EMG） | (Fitzgibbon, 2015, Int J Psychophysiol) | Fitzgibbon SP, DeLosAngeles D, Lewis TW, Powers DMW, Whitham EM, Willoughby JO, Pope KJ. Surface Laplacian of scalp electrical signals and independent component analysis resolve EMG contamination of electroencephalogram. | Int J Psychophysiol. 2015;97(3):277-284. | https://doi.org/10.1016/j.ijpsycho.2014.10.006 | 原始研究 | 仅题录级核验（题录经 Crossref 双查，卷期页一致；未读摘要与正文）。只能支持「表面拉普拉斯与 ICA 被用于分离脑电中的肌电污染」这一方向，不能支持其残余污染量级或与 ICA 的优劣比较。 |
| 肌电（EMG） | (Fitzgibbon, 2016, Clin Neurophysiol) | Fitzgibbon SP, DeLosAngeles D, Lewis TW, Powers DMW, Grummett TS, Whitham EM, Ward LM, Willoughby JO, Pope KJ. Automatic determination of EMG-contaminated components and validation of independent component analysis using EEG during pharmacologic paralysis. | Clin Neurophysiol. 2016;127(3):1781-1793. | https://doi.org/10.1016/j.clinph.2015.12.009 | 原始研究 | 仅题录级核验（题录经 Crossref 与 OpenAlex 双查，卷期页一致；EuropePMC 摘要请求超时，未读摘要与正文）。只能支持「存在以药物性麻痹为 ground truth 验证 ICA 成分判定与自动识别肌电污染成分的工作」，不能支持其判定准确率、成分数或对 BCI 在线场景的适用性。 |
| 肌电（EMG） | (Goncharova, 2003, Clin Neurophysiol) | Goncharova II, McFarland DJ, Vaughan TM, Wolpaw JR. EMG contamination of EEG: spectral and topographical characteristics. | Clin Neurophysiol. 2003;114(9):1580-1593. | https://doi.org/10.1016/S1388-2457(03)00093-2 | 原始研究 | 读到完整摘要。支持 25 名健康成人、64 头皮电极＋4 面部电极、额肌与颞肌在 15/30/70% 最大收缩下的结果：肌电频率分布 0 至 200 Hz 以上，额区 20–30 Hz、颞区 40–80 Hz 幅度最大，向中央区衰减并展宽，15% 弱收缩即可在顶点附近 12 Hz 以上（部分个体 8 Hz 以上）检出显著污染。不能支持患者群体、不能支持连接性指标层面的效应，也不含吞咽与咬牙的单独测量。 |
| 肌电（EMG） | (Hermens, 2000, J Electromyogr Kinesiol) | Hermens HJ, Freriks B, Disselhorst-Klug C, Rau G. Development of recommendations for SEMG sensors and sensor placement procedures. | J Electromyogr Kinesiol. 2000;10(5):361-374. | https://doi.org/10.1016/S1050-6411(00)00027-4 | 标准／共识（SENIAM） | 仅题录级核验（OpenAlex 与 Crossref 题录一致，摘要字段为空，未读正文）。只能支持「存在一套针对表面肌电传感器与贴放程序的推荐」，不能支持具体电极间距、皮肤处理步骤或共模抑制比数值；正文所述前置条件为通用工程常识，未由本文逐条核验。 |
| 肌电（EMG） | (Janke, 2017, IEEE/ACM Trans Audio Speech Lang Process) | Janke M, Diener L. EMG-to-Speech: direct generation of speech from facial electromyographic signals. | IEEE/ACM Trans Audio Speech Lang Process. 2017;25(12):2375-2385. | https://doi.org/10.1109/TASLP.2017.2738568 | 原始研究 | 读到完整摘要。支持以面部表面肌电在声学信号不可用时直接重建可听语音、保留副语言线索与说话人身份，并给出该方向的系统框架与评价方法。不能支持识别准确率、电极数量或通道串扰的量化值；「电极密度高、串扰强」为方法学推论，摘要未给数据。 |
| 肌电（EMG） | (Kübler, 2008, Clin Neurophysiol) | Kübler A, Birbaumer N. Brain-computer interfaces and communication in paralysis: extinction of goal directed thinking in completely paralysed patients? | Clin Neurophysiol. 2008;119(11):2658-2666. | https://doi.org/10.1016/j.clinph.2008.06.019 | 综述／元分析 | 读到完整摘要。支持对 29 例 ALS 与 6 例其他重症患者的汇总分析：身体损伤程度与 BCI 性能强相关，剔除 7 例完全闭锁者后相关性消失，完全闭锁者无一恢复基本的是／否沟通。不能支持「肌电优先、脑机接口兜底」这一技术排序本身（该排序由本文与 Pasqualotto 2015 合读得出，属推论而非原文结论），也不含肌电通道的性能数据。 |
| 肌电（EMG） | (Mills, 2005, J Neurol Neurosurg Psychiatry) | Mills KR. The basics of electromyography. | J Neurol Neurosurg Psychiatry. 2005;76(Suppl 2):ii32-ii35. | https://doi.org/10.1136/jnnp.2005.069211 | 综述／教程 | 仅题录级核验（题名、刊名、卷期页、DOI 经 Crossref 与 EuropePMC 双查；PMC 正文页与 BMJ 全文均被 Cloudflare 拦截，未读正文）。只能支持「该文是肌电基础教程」这一层面，针极与表面电极的用途差异属神经电生理常识，本文不作为其数据出处；不能支持任何电极参数、幅度或频带数值。 |
| 肌电（EMG） | (Muthukumaraswamy, 2013, Front Hum Neurosci) | Muthukumaraswamy SD. High-frequency brain activity and muscle artifacts in MEG/EEG: a review and recommendations. | Front Hum Neurosci. 2013;7:138. | https://doi.org/10.3389/fnhum.2013.00138 | 综述 | 读到完整摘要。逐字支持「γ（30–80 Hz）与肌肉伪迹带宽（约 20–300 Hz）完全重叠」，并指出该重叠已污染相当数量的已发表高频活动报道。不能支持 20–300 Hz 之外的下限取值，也不含 BCI 场景的量化数据。 |
| 肌电（EMG） | (Pasqualotto, 2015, Neurorehabil Neural Repair) | Pasqualotto E, Matuz T, Federici S, Olivetti Belardinelli M, Birbaumer N, Halder S. Usability and workload of access technology for people with severe motor impairment: a comparison of brain-computer interfacing and eye tracking. | Neurorehabil Neural Repair. 2015;29(10):950-957. | https://doi.org/10.1177/1545968315575611 | 原始研究 | 读到 OpenAlex 完整摘要。支持在 ALS 人群中直接比较视觉 P300 脑机接口与眼动仪：信息传输率与系统可用性量表均以眼动仪更高（Wilcoxon 检验 P=.016 与 P=.035），认知负荷以眼动仪更低（P=.003）。样本为能使用眼动仪的 ALS 患者，不能支持眼动／肌电通道失效后的情形，也不能支持肌电通道本身的性能。 |
| 肌电（EMG） | (Scheme, 2011, J Rehabil Res Dev) | Scheme E, Englehart K. Electromyogram pattern recognition for control of powered upper-limb prostheses: state of the art and challenges for clinical use. | J Rehabil Res Dev. 2011;48(6):643-659. | https://doi.org/10.1682/JRRD.2010.09.0177 | 综述 | 读到完整摘要。支持肌电控制上肢假肢是重要临床选项、使截肢者以残余肌肉收缩获得自主控制，且灵巧度（尤其多自由度）进展很小、模式识别尚未转化为临床可行方案。不能支持任何分类准确率数值，也不能支持其用于非截肢的运动障碍人群。 |
| 肌电（EMG） | (Whitham, 2007, Clin Neurophysiol) | Whitham EM, Pope KJ, Fitzgibbon SP, et al. Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG. | Clin Neurophysiol. 2007;118(8):1877-1888. | https://doi.org/10.1016/j.clinph.2007.04.027 | 原始研究 | 读到完整摘要。支持 2 名被试在神经肌肉阻滞前后对比、20 Hz 以上功率差异达 10–200 倍，作者据此判断该频段头皮信号大部分源自肌电。样本量极小（n=2）且为药物性麻痹这一非自然状态，不能外推为所有被试的定量比例，也不能支持连接性指标被伪造的结论。 |
| 肌电（EMG） | (Whitham, 2008, Clin Neurophysiol) | Whitham EM, Lewis T, Pope KJ, et al. Thinking activates EMG in scalp electrical recordings. | Clin Neurophysiol. 2008;119(5):1166-1175. | https://doi.org/10.1016/j.clinph.2008.01.024 | 原始研究 | 仅题录级核验（题名经 Crossref 与 OpenAlex 双查；Elsevier 摘要被出版商屏蔽，未读摘要与正文）。只能支持题名所断言的「思维活动会激活头皮记录中的肌电」，不能支持具体任务类型（如心算）、效应幅度或频段范围；正文已按此限度表述，未指明任务种类。 |
| 肌电（EMG） | (van Boxtel, 2001, Psychophysiology) | van Boxtel A. Optimal signal bandwidth for the recording of surface EMG activity of facial, jaw, oral, and neck muscles. | Psychophysiology. 2001;38(1):22-34. | https://doi.org/10.1111/1469-8986.3810022 | 原始研究 | 读到完整摘要。支持 24 名被试、9 块面部／下颌／口腔／颈部肌肉的最优高通截止频率为 15–25 Hz（因肌肉而异，不受刺激与反应通道影响），低通 400–500 Hz 适当。样本为健康成人、任务为简单反应时，不能支持患者群体或长时程 BCI 使用下的最优参数。 |
| 心电（ECG） | (Allen et al., 1998, Neuroimage) | Allen PJ, Polizzi G, Krakow K, Fish DR, Lemieux L. Identification of EEG events in the MR scanner: the problem of pulse artifact and a method for its subtraction. | Neuroimage. 1998;8(3):229-239. | https://doi.org/10.1006/nimg.1998.0361 | 原始研究 | 核验深度：摘要。支持：脉动伪迹幅度个体差异大、额区最大、6 人中 5 人至少一个通道 >50 µV；逐电极用前 10 s 平均波形做减法的 AAS 流程；减法后四频段能量均下降且棘波识别改善。不能支持：AAS 对运动或电极漂移的处理能力，也不能支持 HEP 保真性。 |
| 心电（ECG） | (Buendía-Fuentes et al., 2012, ISRN Cardiol) | Buendía-Fuentes F, Arnau-Vives MA, Arnau-Vives A, Jiménez-Jiménez Y, Rueda-Soriano J, Zorio-Grima E, Osa-Sáez A, Martínez-Dolz LV, Almenar-Bonet L, Palencia-Pérez MA. High-Bandpass Filters in Electrocardiography: Source of Error in the Interpretation of the ST Segment. | ISRN Cardiol. 2012;2012:706217. | https://doi.org/10.5402/2012/706217 | 原始研究 | 核验深度：全文已读（PMC3388307）。支持「0.05 与 0.5 Hz 高通的实际取舍」「0.5 Hz 高通致 ST 伪性偏移，42/45 例出现」「40/100/150 Hz 低通」「55 次/分、R-R 1.08 s、前 30 次谐波 0.9–27 Hz 可重建波形」。不能支持：诊断/监护带宽的法定配对（0.05–150 与 0.5–40 Hz），该文未给此规定；也不能支持任何 EEG 场景结论。 |
| 心电（ECG） | (Critchley, 2005, J Comp Neurol) | Critchley HD. Neural mechanisms of autonomic, affective, and cognitive integration. | J Comp Neurol. 2005;493(1):154-166. | https://doi.org/10.1002/cne.20749 | 综述 | 核验深度：摘要。支持：前扣带参与生成自主神经变化、岛叶与眶额皮层映射内脏反应、ACC—岛叶—眶额环路假说。不能支持：HRV 可作认知负荷指标，也不能支持头皮 EEG 层面的推断。 |
| 心电（ECG） | (Dirlich et al., 1997, Electroencephalogr Clin Neurophysiol) | Dirlich G, Vogl L, Plaschke M, Strian F. Cardiac field effects on the EEG. | Electroencephalogr Clin Neurophysiol. 1997;102(4):307-315. | https://doi.org/10.1016/S0013-4694(96)96506-2 | 原始研究 | 核验深度：摘要。支持：心脏电场在体表广泛分布并叠加于头皮电位；伪迹在 QRS 与 T 波期间最显著；两半球明显不对称；转头改变场分布。不能支持：伪迹幅度的具体微伏值、特定导联组合的优劣。 |
| 心电（ECG） | (Forte et al., 2019, Front Neurosci) | Forte G, Favieri F, Casagrande M. Heart Rate Variability and Cognitive Function: A Systematic Review. | Front Neurosci. 2019;13:710. | https://doi.org/10.3389/fnins.2019.00710 | 系统综述 | 核验深度：摘要。支持：20 项研究、19,431 名被试，交感升高与副交感降低均与多认知域表现变差相关。不能支持：单被试实时认知负荷估计、因果方向、任何 BCI 在线应用；作者自陈研究数偏少、机制不明。 |
| 心电（ECG） | (Ishiyama et al., 1982, Electroencephalogr Clin Neurophysiol) | Ishiyama Y, Ebe M, Homma I, Abe Z. Elimination of EKG artifacts from EEGs recorded with balanced non-cephalic reference electrode method. | Electroencephalogr Clin Neurophysiol. 1982;53(6):662-665. | https://doi.org/10.1016/0013-4694(82)90143-2 | 原始研究 | 核验深度：摘要。支持：平衡非头参考下 EEG 受 EKG 伪迹污染、幅度最大约 100 µV、5 个伪迹即可做单通道平均、呼吸周期致逐搏波形变化留下残差。不能支持：现代高密度 EEG 或耳垂参考下的幅度，也不能支持与 ICA 类方法的比较。 |
| 心电（ECG） | (Kligfield et al., 2007, Circulation) | Kligfield P, Gettes LS, Bailey JJ, et al. Recommendations for the standardization and interpretation of the electrocardiogram: part I: the electrocardiogram and its technology. | Circulation. 2007;115(10):1306-1324. | https://doi.org/10.1161/CIRCULATIONAHA.106.180200 | 标准／共识 | 核验深度：仅摘要（全文被出版商反爬拦截，ahajournals.org 安全验证）。支持：存在覆盖导联放置、记录方法、数字采集与信号处理的标准化建议。不能支持：任何具体带宽数值——摘要未出现 0.05–150 或 0.5–40 Hz；也不能支持 ECG 伪迹结论。 |
| 心电（ECG） | (Park & Blanke, 2019, Neuroimage) | Park HD, Blanke O. Heartbeat-evoked cortical responses: Underlying mechanisms, functional roles, and methodological considerations. | Neuroimage. 2019;197:502-511. | https://doi.org/10.1016/j.neuroimage.2019.04.081 | 综述 | 核验深度：摘要。支持：HEP 的机制、脑区与功能角色；须把真 HEP 与心脏场伪迹、脉动伪迹分开；伪迹受控时 HEP 可作为脑—内脏交互指标。不能支持：BCI 中 HEP 的在线可用性、任何单被试信噪比数值。 |
| 心电（ECG） | (Thayer et al., 2012, Neurosci Biobehav Rev) | Thayer JF, Åhs F, Fredrikson M, Sollers JJ 3rd, Wager TD. A meta-analysis of heart rate variability and neuroimaging studies: Implications for heart rate variability as a marker of stress and health. | Neurosci Biobehav Rev. 2012;36(2):747-756. | https://doi.org/10.1016/j.neubiorev.2011.11.009 | 元分析 | 核验深度：仅题录（Crossref，未读摘要）。仅支持「存在 HRV 与神经影像的元分析、其定位为应激与健康标记」这一题录级事实。不能支持：具体效应量、脑区、任何认知负荷数值。 |
| 心电（ECG） | (Zander & Kothe, 2011, J Neural Eng) | Zander TO, Kothe C. Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general. | J Neural Eng. 2011;8(2):025005. | https://doi.org/10.1088/1741-2560/8/2/025005 | 框架性综述 | 核验深度：摘要。支持：passive BCI 的定义与「实时解码用户状态供系统自适应」的定位。不能支持：ECG 或 HRV 作为状态量的可行性——摘要只谈脑信号，未提心电。 |
| 运动与惯性传感信号 | (Arad 等, 2018, PLoS One) | Arad E, Bartsch RP, Kantelhardt JW, Plotnik M. Performance-based approach for movement artifact removal from electroencephalographic data recorded during locomotion. | PLoS One. 2018;13(5):e0197153. | https://doi.org/10.1371/journal.pone.0197153 | 原始研究 | 读摘要（PubMed 29768471）。支持「前额三轴加速度计导出步频用于定位运动伪迹独立成分」「颈部肌电成分与运动伪迹成分在步频处谱峰相似」；跑步机与地面行走两场景，未给跨被试统一阈值。 |
| 运动与惯性传感信号 | (Bouten, 1997, IEEE Trans Biomed Eng) | Bouten CV, Koekkoek KT, Verduin M, Kodde R, Janssen JD. A triaxial accelerometer and portable data processing unit for the assessment of daily physical activity. | IEEE Trans Biomed Eng. 1997;44(3):136-147. | https://doi.org/10.1109/10.554760 | 原始研究 | 读摘要（PubMed 9216127）。支持「三轴加速度计需覆盖人体加速度的幅度与频率范围」这一设计约束；摘要未给频带上限数值，不能支持任何具体 Hz 数字。 |
| 运动与惯性传感信号 | (Elble, 2000, Neurology) | Elble RJ. Essential tremor frequency decreases with time. | Neurology. 2000;55(10):1547-1551. | https://doi.org/10.1212/wnl.55.10.1547 | 原始研究 | 读摘要（PubMed 11094112）。支持特发性震颤加速度谱峰均值 5.79±1.32 Hz；为手部震颤，不能直接外推为头动频带。 |
| 运动与惯性传感信号 | (Elble, 2005, Clin Neurophysiol) | Elble RJ. Gravitational artifact in accelerometric measurements of tremor. | Clin Neurophysiol. 2005;116(7):1638-1643. | https://doi.org/10.1016/j.clinph.2005.03.014 | 原始研究（建模推导） | 读摘要（PubMed 15905122）。支持「重力伪迹在低频振荡时占比更大」「单平面旋转需两只平行加速度计才免重力伪迹」；基于腕部模型，不能支持头部佩戴下的具体误差量。 |
| 运动与惯性传感信号 | (Jiang 等, 2014, Biomed Mater Eng) | Jiang J, Zhou Z, Yin E, Yu Y, Hu D. Hybrid Brain-Computer Interface (BCI) based on the EEG and EOG signals. | Biomed Mater Eng. 2014;24(6):2919-2925. | https://doi.org/10.3233/BME-141111 | 原始研究 | 读摘要（PubMed 25226998）。支持注视方向＋ERD 联合选择任务在线正确率 89.3%、耗时 2.4 秒；通道为眼电而非惯性信号，仅作「外部输入＋脑电联合决策」的例证。 |
| 运动与惯性传感信号 | (Kilicarslan & Contreras-Vidal, 2019, J Neural Eng) | Kilicarslan A, Contreras-Vidal JL. Characterization and real-time removal of motion artifacts from EEG signals. | J Neural Eng. 2019;16(5):056027. | https://doi.org/10.1088/1741-2552/ab2b61 | 原始研究 | 读摘要（PubMed 31220818）。支持「运动伪迹基频与步速同步并含谐波」「用前额与足部 IMU 分段步态」「用红外视频追踪电极位移」；跑步机 1–4 mph，摘要未给定量去伪迹指标，不能支持具体性能数字。 |
| 运动与惯性传感信号 | (Kline 等, 2015, J Neural Eng) | Kline JE, Huang HJ, Snyder KL, Ferris DP. Isolating gait-related movement artifacts in electroencephalography during human walking. | J Neural Eng. 2015;12(4):046022. | https://doi.org/10.1088/1741-2560/12/4/046022 | 原始研究 | 读摘要（PubMed 26083595）。支持「电极记录的运动伪迹与头加速度相关性不好」「常规去伪迹方法只压低低频、不能完全去除」；9 名被试、0.4–1.6 米每秒，是本节否定「IMU 即金标准」的核心证据。 |
| 运动与惯性传感信号 | (Nordin 等, 2018, J Neural Eng) | Nordin AD, Hairston WD, Ferris DP. Dual-electrode motion artifact cancellation for mobile electroencephalography. | J Neural Eng. 2018;15(5):056024. | https://doi.org/10.1088/1741-2552/aad7d7 | 原始研究 | 读摘要（PubMed 30074489）。支持「双电极（信号＋噪声／纯噪声）相减可在 1.00–2.00 Hz 正弦运动下恢复信噪比」；头模＋机器人平台、非人体在体数据，不能支持行走场景性能。 |
| 运动与惯性传感信号 | (O'Regan & Marnane, 2013, J Neurosci Methods) | O'Regan S, Marnane W. Multimodal detection of head-movement artefacts in EEG. | J Neurosci Methods. 2013;218(1):110-120. | https://doi.org/10.1016/j.jneumeth.2013.04.017 | 原始研究 | 读摘要（PubMed 23685269）。支持「脑电与陀螺仪在特征、得分、决策三层融合均优于单模态，特征融合与和规则得分融合提升最大」；结论限于伪迹检测，未涉及伪迹幅度的定量重建。 |
| 运动与惯性传感信号 | (Pfurtscheller 等, 2010, Front Neurosci) | Pfurtscheller G, Allison BZ, Brunner C, Bauernfeind G, Solis-Escalante T, Scherer R, Zander TO, Mueller-Putz G, Neuper C, Birbaumer N. The hybrid BCI. | Front Neurosci. 2010;4:30. | https://doi.org/10.3389/fnpro.2010.00003 | 综述／立场文章 | 读摘要（PubMed 20582271）。支持混合脑机接口的定义与「可接入心率、眼动追踪等非脑电输入」；属概念框架，不能支持任何具体系统的性能数字。 |
| 运动与惯性传感信号 | (Rosas-Cholula, 2013, Sensors) | Rosas-Cholula G, Ramirez-Cortes JM, Alarcon-Aquino V, Gomez-Gil P, Rangel-Magdaleno Jde J, Reyes-Garcia C. Gyroscope-driven mouse pointer with an EMOTIV EEG headset and data analysis based on Empirical Mode Decomposition. | Sensors (Basel). 2013;13(8):10561-10583. | https://doi.org/10.3390/s130810561 | 原始研究 | 读摘要（PubMed 23948873）。支持「商用头戴设备内置陀螺仪可直接驱动光标」「眨眼检出率平均 94.9%」；单系统单场景，不能支持跨被试泛化性能。 |
| 运动与惯性传感信号 | (Spencer 等, 2018, Neuroimage) | Spencer GS, Smith JA, Chowdhury MEH, Bowtell R, Mullinger KJ. Exploring the origins of EEG motion artefacts during simultaneous fMRI acquisition: Implications for motion artefact correction. | Neuroimage. 2018;173:188-198. | https://doi.org/10.1016/j.neuroimage.2018.02.034 | 原始研究 | 读摘要（PubMed 29486322）。支持「颅骨与皮肤非刚体运动在摇头时产生额外伪迹分量」「参考法效果随头动类型变化、摇头最难校正」；实验在磁共振环境内完成，机制可外推、具体幅度不可外推。 |
| 运动与惯性传感信号 | (Symeonidou 等, 2018, Sensors) | Symeonidou ER, Nordin AD, Hairston WD, Ferris DP. Effects of Cable Sway, Electrode Surface Area, and Electrode Mass on EEG Signal Quality during Motion. | Sensors (Basel). 2018;18(4):1073. | https://doi.org/10.3390/s18041073 | 原始研究 | 读摘要（PubMed 29614020）。支持「线缆摆动是运动伪迹主要贡献者」「电极表面积增大有小幅但显著的改善」；明胶头模＋机器人 0–2 Hz 正弦位移，不能换算为人体行走时的幅度。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/神经信号/辅助生理与干扰信号/G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）|G-038 生理与电磁干扰信号（呼吸心血管 工频 刺激伪迹）]]：本页四类信号中有三类同时是 G-038 讨论的干扰源，两页应合读才能分清「信号」与「伪迹」的分界。
- [[TBF-BCI/ZH/知识节点/方法与技术/预处理与伪迹处理/M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）|M-037 滤波、参考与基线处理（抗混叠 带通陷波 重参考 表面拉普拉斯 去趋势）]]：眼电与肌电污染的主要处理手段在此，本页只讲特征与耦合，处理流程不重复。
- [[TBF-BCI/ZH/知识节点/神经信号/节律与频带/G-009 神经振荡频带（δ θ α μ β γ 高γ）|G-009 神经振荡频带（δ θ α μ β γ 高γ）]]：辅助信号的频带与脑电节律高度重叠，尤其肌电与 γ、心电与 δ，判断污染前需先对齐频带口径。
- [[TBF-BCI/ZH/知识节点/神经信号/事件相关与诱发信号/G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）|G-017 其他诱发电位与运动相关电位（VEP ASSR SEP MRCP BP N200 MMN）]]：诱发成分幅度常在微伏量级，与眼电肌电差两个数量级，这是「必须先分离」这一判断的量化依据。
- [[运动想象|运动想象]]：运动想象范式与肌电污染是本节最紧的一对，被试的微小肌紧张会伪装成 ERD。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：去除伪迹的代价最终体现为可用试次与分类指标的变化，报告时应同时给出。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-104 沟通输出指标（WER、CER、每分钟正确字符数）|C-104 沟通输出指标（WER、CER、每分钟正确字符数）]]：以眼电为输入的打字通道，其性能口径与其他 BCI 拼写器必须可比。
