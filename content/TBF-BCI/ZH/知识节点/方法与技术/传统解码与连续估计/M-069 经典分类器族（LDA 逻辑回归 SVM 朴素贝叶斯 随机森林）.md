---
publish: true
type: method
title: "经典分类器族（LDA/逻辑回归/SVM/朴素贝叶斯/随机森林）"
description: "BCI 里最常用的五种经典分类器：LDA 以协方差同质性换小样本稳定性，逻辑回归给出概率输出，SVM 用间隔与核函数处理非线性，朴素贝叶斯以强独立假设换极少参数，随机森林以集成换非线性与鲁棒性；五者的取舍围绕样本量、特征维数与可解释性展开。"
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# 经典分类器族（LDA/逻辑回归/SVM/朴素贝叶斯/随机森林）

> **一句话定义：** 经典分类器族指不依赖深度网络、参数规模与样本量同阶或更小的判别模型，在 BCI 中承担从特征向量到类别标签的映射，其共同约束是「每个被试、每次校准只能提供几十到几百个试次」 (Lotte et al., 2007, J Neural Eng)。

## 快速理解

在 BCI 里选分类器，真正起作用的往往不是「哪个模型更强」，而是**样本量与特征维数的比值**。一次运动想象校准通常给每个类别 20–60 个试次，而 CSP 输出的特征维度是 2–6 维、频带功率特征可能是几十维、ERP 时域特征可达上百维。样本数少于特征维数时，参数多的模型会直接过拟合，参数少的模型反而赢——这是 LDA 与收缩 LDA 长期作为 BCI 默认基线的根本原因，而不是因为它「先进」。

读这一页时抓住四个问题。第一是**模型假设有多强**：LDA 假设两类共享协方差且各自高斯；朴素贝叶斯假设特征在类内条件独立；SVM 不假设分布但假设间隔可分；随机森林几乎不假设。假设越强，需要的样本越少，但违反假设时偏差越大。第二是**输出是什么**：只有逻辑回归与朴素贝叶斯天然给概率，LDA 的距离可以转成后验，SVM 与随机森林的「概率」需要额外校准——这直接影响拒识、置信度门控与在线决策的可用性。第三是**超参数有多少**：LDA 几乎无超参数（只有收缩系数），SVM 有 $C$ 与核宽，随机森林有树数、深度、每次分裂的候选特征数。第四是**能不能解释**：LDA 与逻辑回归的权重可以直接读成空间模式，随机森林的特征重要性不稳定，SVM 的非线性核基本不可解释。

一个常被忽略的事实：这五种方法在**同一份 CSP 特征上的差异通常只有几个百分点**，而预处理、频带、窗长、正则化强度带来的差异往往更大。所以看到「SVM 比 LDA 高 5%」的结论时，先问是不是同一套交叉验证、同一组超参数搜索预算。

阅读路径：先读 LDA 与逻辑回归（线性基线，覆盖大多数场景），再读 SVM（非线性但仍是核方法），最后读朴素贝叶斯与随机森林（分别在极小样本与高维非线性场景有用）。

## 线性判别分析（LDA）

### 模型形式与假设

线性判别分析（linear discriminant analysis, LDA）假设类内特征高斯、各类共享同一协方差 $\Sigma$，此时贝叶斯边界是线性的，判别函数 $w^{T}x+b$ 的权重为 $w=\Sigma^{-1}(\mu_{1}-\mu_{2})$。等价说法是先用 $\Sigma^{-1/2}$ 白化、把各类变成等方差球，再取类均值连线的中垂面，即投影后类内方差归一、类间均值最远。两类只有一个判别方向，$C$ 类取 $C-1$ 个方向，或用 one-vs-rest 拆成 $C$ 个二分类器，后者在类别多时常用，代价是各分类器正负样本极不均衡。高斯与协方差同质这两个假设在 EEG 上都不严格成立，违反时结果常仍可用，边界却会偏向方差大的类别，对未取对数的频带功率尤其敏感；它长期是 BCI 分类器比较的基准 (Lotte et al., 2007, J Neural Eng)。

### 训练与超参数

训练只需估计各类均值与一个共享协方差：前者约 $O(Cd)$ 个参数，后者有 $d(d+1)/2$ 个自由参数、构成参数量主体，所以 LDA 没有学习率、迭代轮数与核宽，唯一要调的是收缩强度 $\hat{\Sigma}_{\gamma}=(1-\gamma)\hat{\Sigma}+\gamma\nu I$，其中 $\nu$ 取 $\mathrm{tr}(\hat{\Sigma})/d$，$\gamma$ 控制向各向同性单位阵收缩的比例。这一族正则化在判别分析中早已系统化 (Friedman, 1989, J Am Stat Assoc)，$\gamma$ 可由 Ledoit-Wolf 解析式直接给出 (Ledoit et al., 2004, J Multivar Anal)，也可用交叉验证选取：前者不消耗试次、试次极少时更稳，后者更贴合具体数据的信噪比结构。$\gamma$ 是小样本下能否使用的分水岭，取 0 在 $N$ 接近 $d$ 时不可逆，取 1 则丢掉全部相关结构、退化为最近类均值；报告结果不写 $\gamma$ 取值与选法，基本无法复现。

### 对小样本与高维特征的表现

当训练试次 $N$ 小于特征维数 $d$ 时样本协方差秩亏、不可逆，经典 LDA 直接失败；即使 $N$ 略大于 $d$，$\hat{\Sigma}^{-1}$ 的最大特征值也会被噪声撑大，判别方向由少数高方差方向主导，维度灾难在 LDA 上的形态不是「样本少所以不准」，而是协方差估计误差决定 $w$ 指向哪里。出路是收缩，或先用 PCA、CSP 把 $d$ 压到远小于 $N$。收缩 LDA 在单试次 ERP 分类上明显优于经典 LDA，且优势随训练集变小而扩大 (Blankertz et al., 2011, Neuroimage)；在 14 个 ERP 数据集上，把噪声的时间结构与锁时成分解耦来改进协方差估计，可在小训练集上再提高最多约四个百分点，并在大训练集上收敛回标准收缩 LDA 的水平 (Sosulski et al., 2021, Neuroinformatics)。

### 可解释性

$w$ 可以直接读，但读法要限定：它是特征空间上的分类器权重，属反向模型（backward model），指出哪些特征组合有判别力，却不等于产生信号的神经源分布。特征为电极电压时 $w$ 可以画回头皮，但通道共线性会让与信号生成无关的电极也拿到非零权重，据此定位脑区会得出错误结论，正确做法是用 $\hat{\Sigma}_{x}w$ 构造前向模式再解释 (Haufe et al., 2014, Neuroimage)。这一区分要与 CSP 分清：CSP 的 $w$ 是投影方向、投影后的方差才是特征 (Ramoser et al., 2000, IEEE Trans Rehabil Eng)，LDA 的 $w$ 作用在已算好的特征上；若特征是 CSP 分量的对数方差，LDA 权重活在「第几个分量」的抽象空间里，不能直接画回头皮，须先映射回电极空间再与 CSP 模式合成。

### 在 BCI 中的典型结果

[[TBF-BCI/ZH/知识节点/概念与原理/神经表征与认知行为/运动想象|运动想象]] BCI 的经典管线是带通滤波、CSP 取 2–6 个分量的对数方差、再交给 LDA，这一组合在 2000 年前后已给出三名被试 90.8%、92.7%、99.7% 的离线二类准确率，并因计算量小而广泛复制 (Ramoser et al., 2000, IEEE Trans Rehabil Eng)。BCI Competition IV 数据集 2a（四类运动想象、22 导）上五个提交全部使用 CSP 特征，冠军方案 kappa 为 0.57，其余四个为 0.52、0.31、0.30、0.29，说明同一特征族内特征选择与分类器的差异足以把结果拉开一倍以上 (Tangermann et al., 2012, Front Neurosci)。Lotte 等的两版综述对 EEG 分类器做过系统比较，2007 年版按性能与适用条件给出选择建议 (Lotte et al., 2007, J Neural Eng)，2018 年版指出收缩 LDA 与随机森林在小训练样本下仍特别有用、深度学习尚未显示令人信服的稳定优势 (Lotte et al., 2018, J Neural Eng)。这些数字来自离线交叉验证或竞赛测试集，不能换算为在线信息传输率。

## 逻辑回归

### 模型形式与假设

逻辑回归（logistic regression）把二分类后验写成 $p(y=1|x)=\sigma(w^{T}x+b)$，等价于假设对数几率（log-odds）是特征的线性函数，而不对特征分布本身作假设 (Hastie et al., 2009, Springer Ser Stat)。其损失为交叉熵（cross-entropy），即负对数似然。与线性判别分析（linear discriminant analysis, LDA）的关系需分清：两类各自高斯且共享协方差时，贝叶斯后验恰为 logistic 形式，两者判别函数同族，差别在估计口径——LDA 对联合分布 $p(x,y)$ 做最大似然，逻辑回归只对条件分布 $p(y|x)$ 做最大似然 (Efron, 1975, J Am Stat Assoc)。正态假设成立时逻辑回归的渐近效率只有正态判别的一半到三分之二 (Efron, 1975, J Am Stat Assoc)，但假设被违反时它更稳，因为条件似然不依赖 $p(x)$ 的形状。

### 训练与超参数

求解用最大似然，以梯度下降、牛顿法或迭代重加权最小二乘（iteratively reweighted least squares, IRLS）实现，凸目标保证全局最优 (Hastie et al., 2009, Springer Ser Stat)。真正的超参数是正则化：L2 把权重向零收缩，L1 产生稀疏解，强度由 $C$ 控制（其倒数为 $\lambda$），$C$ 越小约束越强 (Hastie et al., 2009, Springer Ser Stat)。多类问题用 softmax 直接建模或 one-vs-rest 分解；类别不平衡时以类别权重或重采样对似然加权，效果相当于改变各类在损失中的份额。

### 对小样本与高维特征的表现

无正则时，若特征对类别高度预测或 $N<d$，两类可被超平面完全分开，此时最大似然估计不存在、权重发散到无穷 (Albert et al., 1984, Biometrika; Heinze et al., 2002, Stat Med)，这种完全分离（complete separation）在小样本与不平衡数据中最常见 (Heinze et al., 2002, Stat Med)。L2 正则把解拉回有限值，L1 同时完成特征选择 (Ryali et al., 2010, Neuroimage)；Firth 惩罚相当于用 Jeffreys 不变先验惩罚似然，可在标准软件中以得分函数的迭代修正实现 (Firth, 1993, Biometrika)。与收缩 LDA 相比，逻辑回归在小样本下通常略差，机制上它要估 $d+1$ 个参数且没有可借的协方差结构，而收缩 LDA 合并两类协方差；ERP 单试次的教程也把收缩 LDA 列为首选 (Blankertz et al., 2011, Neuroimage)。换来的收益是输出经校准的概率 (Niculescu-Mizil et al., 2005, Proc ICML)。

### 可解释性

权重可直接读成对数几率比：$w_j$ 是第 $j$ 个特征增加一个单位时对数几率的变化量，符号给方向、绝对值给强度 (Hastie et al., 2009, Springer Ser Stat)。L1 正则下的稀疏解可直接当特征选择结果，非零系数对应的通道或时窗即模型使用的证据 (Ryali et al., 2010, Neuroimage)。但权重依赖特征尺度，未标准化时不可跨特征比较；特征相关时权重向量的解释还需谨慎，已有专文讨论权重与激活模式的差别 (Haufe et al., 2014, Neuroimage)。

### 在 BCI 中的典型结果

在 BCI 中逻辑回归主要出现在两处。其一是 ERP 单试次检测：P300 拼写器的线性基线长期是 Fisher 判别与逐步 LDA，逻辑回归并未进入那次比较的五种方法 (Krusienski et al., 2006, J Neural Eng)；而在 N170 情绪分类中，L1 正则逻辑回归的泛化优于 LDA (Tian et al., 2018, Front Comput Neurosci)。在 P300 单试次管线上，黎曼切空间特征加逻辑回归的平均准确率为 69.22%，高于 LDA 的 56.06%，低于贝叶斯 LDA 的 72.13% (Delgado et al., 2020, IEEE Trans Neural Syst Rehabil Eng)。另一处价值在概率输出：校准过的概率便于按代价设定拒识阈值 (Niculescu-Mizil et al., 2005, Proc ICML)。综述层面，EEG 分类器的取舍被系统化为「按范式与样本量选型」的框架 (Lotte et al., 2007, J Neural Eng)，而 2018 年的更新明确指出小训练样本场景更受推荐的是收缩 LDA 与随机森林 (Lotte et al., 2018, J Neural Eng)。

## 支持向量机（SVM）

### 模型形式与假设

支持向量机（support vector machine, SVM）寻找一个把两类分开的超平面，并要求离它最近的样本到它的距离最大，也就是最大化间隔 $\frac{2}{\|w\|}$；软间隔形式把约束放宽为 $y_i(w^T x_i+b)\ge 1-\xi_i$，$\xi_i\ge 0$ 记录每个样本的违规量，由惩罚系数 $C$ 汇总进目标函数，$C$ 越大越不容忍违规 (Cortes et al., 1995, Mach Learn)。原始空间不线性可分时用核技巧，把内积 $x_i^T x_j$ 换成核函数 $K(x_i,x_j)$，常用线性核、多项式核与高斯径向基（radial basis function, RBF）核，效果等价于在隐式高维空间中构造线性超平面。与 LDA 假设类条件高斯、朴素贝叶斯假设特征条件独立不同，SVM 不对数据分布作参数假设，只假设存在一个间隔可分或近似可分的超平面，其归纳偏置来自间隔而不是概率模型。

### 训练与超参数

训练归结为求解一个凸二次规划，因此有全局最优解、不存在局部极小，计算量随样本数大致从 $O(N^2)$ 增长到 $O(N^3)$，这是试次数上千后 SVM 训练变慢的直接原因。需要调的超参数只有两组：惩罚系数 $C$，它相当于正则强度的倒数，$C$ 小则间隔宽、容忍更多违规、方差更小；以及核参数，RBF 核的宽度 $\gamma$（或 $\sigma$）决定单个支持向量影响的范围。两者必须联合搜索，实践中用对数网格加交叉验证，先粗网格定位再细化；样本类别不平衡时给少数类更大的类别权重，避免分类面被多数类推走。Keerthi 与 Lin 分析了这两个参数取极端值时的退化行为，并据此给出先粗后细的搜索启发式 (Keerthi et al., 2003, Neural Comput)。

### 对小样本与高维特征的表现

高维小样本正是 SVM 的强项：间隔最大化本身起到正则作用，分类面只由少数支持向量决定，特征维数高于试次数时仍可求解，这一点与需要估计完整协方差矩阵的经典 LDA 不同。但核参数在小样本上难调：交叉验证每折只有几十个试次，性能估计方差大，选出的 $\gamma$ 常不稳定。另一个被低估的事实是 RBF 核在高维特征上容易退化：$\gamma$ 偏小时核矩阵趋近常数矩阵，判别函数趋近线性，Keerthi 与 Lin 甚至指出若已对高斯核做过完整模型选择，就不必再单独考虑线性 SVM (Keerthi et al., 2003, Neural Comput)。在 CSP 特征与 P300 时域特征上，线性 SVM 与 LDA 的差异通常很小；五个心理任务自主 EEG 上对 LDA、神经网络与 SVM 的比较也显示非线性只比线性略好 (Garrett et al., 2003, IEEE Trans Neural Syst Rehabil Eng)。

### 可解释性

线性核下 SVM 的可解释性与 LDA 同级：权重向量 $w$ 可以直接读成各特征的贡献方向，投影回电极空间即得到空间模式，但 $w$ 与协方差白化后的模式并不相同，把它直接当作源定位结果是常见误读。RBF 核与多项式核下不存在单一的 $w$，判别函数是支持向量的加权和，只能靠局部梯度或置换重要性做近似解释，可靠性有限。支持向量本身提供了额外信息：它们是被间隔约束顶住的样本，往往对应噪声大、标签可疑或生理状态偏离的试次，可作为数据质量排查的线索；但这只是统计意义上的难例，不能反推具体的生理机制。

### 在 BCI 中的典型结果

P300 拼写器是 SVM 应用最集中的场景，Krusienski 等人在八名被试的离线数据上比较了 Pearson 相关、Fisher 线性判别、逐步 LDA、线性 SVM 与高斯核 SVM，五者都达到可接受水平，但综合性能与实现便利性最好的是逐步 LDA 与 Fisher LDA，而不是 SVM (Krusienski et al., 2006, J Neural Eng)。这条结果对「SVM 优于 LDA」的通行说法构成直接反例，引用时应保留。运动想象中线性 SVM 更多作为对照出现；Lotte 等人的综述把 SVM 列为 EEG 分类的常用算法之一，并在十年更新中指出收缩 LDA 与随机森林在小训练样本下尤其有用 (Lotte et al., 2007, J Neural Eng; Lotte et al., 2018, J Neural Eng)。ERP 单试次分类的教程则把重心放在带收缩的 LDA 上，报告正则化后的 LDA 明显优于经典 LDA (Blankertz et al., 2011, Neuroimage)，提示在同等数据量下先把正则化做对，收益通常大于换用核方法。

## 朴素贝叶斯分类

### 模型形式与假设

朴素贝叶斯把类后验写成 $p(y|x)\propto p(y)\prod_{j=1}^{d}p(x_j|y)$，即在给定类别时把 $d$ 个特征视为相互独立，联合似然因此分解为 $d$ 个一维分布之积；单维似然按特征类型取高斯、多项或伯努利。类内条件独立在 EEG 特征上几乎必然被违反：相邻频带功率高度相关，相邻电极因容积传导共享同一源信号。假设之强与效果之可用的落差有理论解释——零一损失下只要各维类条件分布的正确排序不被破坏即可达贝叶斯最优(Domingos et al., 1997, Mach Learn)；更一般地，只要依赖在各类间分布均匀或相互抵消，依赖再强仍可最优(Zhang, 2004, FLAIRS)。这两个条件在 EEG 上既不被保证也不被排除，实际表现须逐数据集验证。

### 训练与超参数

参数只来自每类每维的类条件分布：高斯假设下每维一个均值与一个方差，共 $O(d\cdot K)$ 个量，是五种方法中最少的，无需估计类内协方差，也无需解对偶问题。训练即按类分组求均值与方差，无迭代、无凸优化、无核矩阵，毫秒级完成，可在每次在线会话开始时用当次标定数据重拟合。可调项只有方差平滑 $\epsilon$（防止某维在某类中方差趋零导致密度发散）与类先验设定（用训练集频率，或在 P300 这类目标稀疏的范式中人为压低阳性先验），二者都不改变模型结构，交叉验证只需扫很窄的网格。

### 对小样本与高维特征的表现

每类只有几个试次时，$O(d\cdot K)$ 的参数量仍可由数据支撑，这是它相对 LDA 与 SVM 的唯一实质优势。代价落在概率尺度上：对数后验是 $d$ 个一维对数似然之和，被重复计入的相关特征使该和随维数膨胀，后验被推向 0 或 1，即严重过度自信。硬决策不受影响，但设拒识阈值或多试次证据累加时必须额外校准，常用手段是 Platt 的 sigmoid 拟合、保序回归与温度缩放(Niculescu-Mizil et al., 2005, ICML)。高维且独立性被严重违反时，重复计入的信息会主导判别方向，判别力明显下降，此时先降维或选特征比换分类器更有效。

### 可解释性

每维的类条件均值可直接读成「该类在这个特征上的典型取值」，方差读成该类的稳定程度；例如运动想象中某电极 mu 频带功率在两类下的均值差，可与神经生理预期逐项对照。这种逐维、带单位的可读性在五种方法中最直观，不需要权重映射或核技巧。但独立假设使单维贡献不能直接相加成后验：加和成立的前提是条件独立，而特征相关时同一份证据被重复计入，各维贡献之和会系统性偏离真实后验。因此逐维均值差宜作描述性统计，不宜作可加的归因分解；需要加性归因时应改用线性模型权重或 Shapley 类方法。

### 在 BCI 中的典型结果

P300 拼写器是朴素贝叶斯出现最多的场景，但方式与直觉不同：被广泛引用的 P300 分类器对比（PCM、FLD、SWLDA、LSVM、GSVM）并未纳入朴素贝叶斯(Krusienski et al., 2006, J Neural Eng)，同场对照因此缺失。它的实际用法是作流水线组件：与 SWLDA 并列接入 trigram 语言模型后，6 名被试准确率与比特率显著提升，比特率增幅 40–60%(Speier et al., 2012, J Neural Eng)；随后用于电极子集的前瞻在线验证，15 名新被试上仅 4 个后部电极与全导联无显著差异(Speier et al., 2015, Clin Neurophysiol)。运动想象中它少见作主分类器，多用于特征评价与改造：用它比较宽带频谱与 mu 与 beta 特征，宽带频谱更优(Kamrunnahar et al., 2010, IEEE Eng Med Biol Soc)；加权朴素贝叶斯按稀疏系数给 CSP 特征加权后在两个公开数据集上优于对照(Miao et al., 2017, J Neurosci Methods)。在 P300 与 SSVEP 分数融合的混合范式中，朴素贝叶斯方案不及多模态证据融合(Yin et al., 2015, IEEE Trans Neural Syst Rehabil Eng)。现有检索范围内未见把它与 LDA、SVM 在统一交叉验证下做系统性对照的研究（PubMed，截至 2026 年 12 月），其定位宜理解为极小样本下的可用下限，而非有竞争力的主分类器。

## 随机森林

### 模型形式与假设

随机森林（random forest）由 $T$ 棵决策树构成：每棵树在一份 bootstrap 重采样得到的伪训练集上生长，每次分裂只在随机抽取的 $m$ 个特征中选最优划分，$m$ 全程固定且远小于特征维数 $d$，分类时多数投票、回归时取平均 (Breiman, 2001, Mach Learn)。它几乎不假设数据分布，能自动表达非线性与特征交互，因此在脑电（electroencephalography, EEG）分类算法的系统梳理中被作为非线性集成方法纳入比较 (Lotte et al., 2007, J Neural Eng)。单棵深树方差大、对样本扰动敏感，bagging 平均压低方差，特征随机化进一步削弱树间相关性，泛化误差随 $T$ 增大收敛到由单树强度与树间相关性共同决定的极限 (Breiman, 2001, Mach Learn)。

### 训练与超参数

关键超参数是树数 $T$、每次分裂的候选特征数 $m$、最大深度与叶节点最小样本数。$T$ 通常取数百棵，继续增加收益递减而计算量近似线性上升；$m$ 较敏感，取值偏小同时降低树间相关性与单树强度，但其最优区间往往较宽，分类常默认取 $m=\sqrt{d}$，这属工程约定而非理论结论 (Breiman, 2001, Mach Learn)。训练不含梯度，各树可完全并行。每棵树约有三分之一样本未被抽中，这些袋外（out-of-bag, OOB）样本可直接给出泛化误差与重要性度量，无需另设验证集，对试次稀缺的 BCI 数据尤其实用 (Breiman, 2001, Mach Learn)。

### 对小样本与高维特征的表现

小样本下的证据并不一致：十年更新综述称随机森林与收缩线性判别分析对训练样本很少的情形特别有用 (Lotte et al., 2018, J Neural Eng)，方法学综述则把其优势限定在变量数远大于观测数且存在复杂交互与强相关变量时 (Boulesteix et al., 2012, Wiley Interdiscip Rev Data Min Knowl Discov)。集成只压低方差，无法抵消每类仅数十个试次带来的估计噪声，故它与线性方法的差距在 BCI 上并不稳定。对特征尺度不敏感是它的实际优点，代价是对类别不平衡敏感，多数类主导分裂与投票，需靠平衡采样或类别权重纠正。

### 可解释性

它能输出特征重要性：各分裂不纯度下降的累加，以及打乱某特征后袋外准确率的下降量即置换重要性（permutation importance），可提示哪些通道或频带贡献较大 (Breiman, 2001, Mach Learn)。但排序不稳定。变量在测量尺度或类别数不同时，基于不纯度的重要性会系统性偏向取值多的变量 (Strobl et al., 2007, BMC Bioinformatics)；特征高度相关时，建树更易选中相关变量，无条件置换又给它们额外优势，须改用条件置换才更可靠 (Strobl et al., 2008, BMC Bioinformatics)。EEG 的相邻通道与相邻频带天然相关，故这类排序只能作探索线索，不能读成因果通路或生理机制。

### 在 BCI 中的典型结果

在运动想象与事件相关电位（event-related potential, ERP）分类中它通常不是首选，线性判别分析与支持向量机仍是主流基准 (Lotte et al., 2007, J Neural Eng; Lotte et al., 2018, J Neural Eng)。可核到的系统性对照不多：一项感觉运动节律 BCI 研究报告离线仿真中随机森林比正则化 LDA 高约 3 个百分点，首次证明可在线运行，且性能在很宽参数范围内恒定 (Steyrl et al., 2016, Biomed Tech)；另一项单试次研究用它解码默读与出声言语，六类任务中默读准确率为 67±9%、出声为 75±7% (Tottrup et al., 2019, IEEE Int Conf Rehabil Robot)。现有检索范围内（PubMed 与 Crossref，检索词为 random forest 与 EEG、P300、motor imagery、brain-computer interface 的组合）未见覆盖多数据集、多分类器的系统性对照，故不宜给出跨研究的平均增益。

## 关键文献与资料

| 归属小节 | 正文引用 | 作者／机构、年份与题名 | 期刊／发布信息 | DOI／稳定链接 | 来源性质 | 主要支持与限制 |
| --- | --- | --- | --- | --- | --- | --- |
| 线性判别分析（LDA）；逻辑回归；支持向量机（SVM） | (Blankertz et al., 2011, Neuroimage) | Blankertz B, Lemm S, Treder M, Haufe S, Müller KR. Single-trial analysis and classification of ERP components—a tutorial. | Neuroimage. 2011;56(2):814-825. | https://doi.org/10.1016/j.neuroimage.2010.06.048 | 教程／方法综述 | 摘要级核验（PubMed 20600976）。能支持「高维传感器空间协方差估计是瓶颈、收缩正则化的 LDA 显著优于经典 LDA、正则化强度在差异模式与空间滤波器之间连续过渡」；不能支持具体准确率、收缩系数取值或数据集规模。 |
| 线性判别分析（LDA） | (Friedman, 1989, J Am Stat Assoc) | Friedman JH. Regularized Discriminant Analysis. | J Am Stat Assoc. 1989;84(405):165-175. | https://doi.org/10.1080/01621459.1989.10478752 | 原始研究 | 仅题录级核验（Crossref，作者、卷期页码一致），未读摘要与全文。能支持「判别分析的正则化收缩族早已系统化」的归属；不能支持具体收缩公式、$\gamma$ 取值建议或性能数值。 |
| 线性判别分析（LDA）；逻辑回归 | (Haufe et al., 2014, Neuroimage) | Haufe S, Meinecke F, Görgen K, Dähne S, Haynes JD, Blankertz B, Bießmann F. On the interpretation of weight vectors of linear models in multivariate neuroimaging. | Neuroimage. 2014;87:96-110. | https://doi.org/10.1016/j.neuroimage.2013.10.067 | 原始研究／方法论文 | 摘要级核验（PubMed 24239590）。能支持「反向模型权重不等于源定位、非零权重可出现在与任务统计独立的通道上、线性情形可转前向模型再解释」；不能支持该转换在具体 BCI 数据集上的解释效力，公式细节未读。 |
| 线性判别分析（LDA） | (Ledoit et al., 2004, J Multivar Anal) | Ledoit O, Wolf M. A well-conditioned estimator for large-dimensional covariance matrices. | J Multivar Anal. 2004;88(2):365-411. | https://doi.org/10.1016/S0047-259X(03)00096-4 | 原始研究 | 仅题录级核验（Crossref，DOI 与卷期页码一致），未读正文。能支持「存在向单位阵收缩、条件数良好的大维协方差解析估计量」；不能支持最优收缩系数的推导、渐近条件与 EEG 适用边界。 |
| 线性判别分析（LDA）；逻辑回归；支持向量机（SVM）；随机森林 | (Lotte et al., 2007, J Neural Eng) | Lotte F, Congedo M, Lécuyer A, Lamarche F, Arnaldi B. A review of classification algorithms for EEG-based brain-computer interfaces. | Journal of Neural Engineering. 2007;4(2):R1-R13. | https://doi.org/10.1088/1741-2560/4/2/R01 | 综述 | 摘要级核验（PubMed 17409472），Crossref 题录核对，卷期页码与线索一致。能支持「对 EEG 分类器按性能与适用条件做系统比较、LDA 为常用基准」；不能支持任何具体准确率数值，全文未读。 |
| 线性判别分析（LDA）；逻辑回归；支持向量机（SVM）；随机森林 | (Lotte et al., 2018, J Neural Eng) | Lotte F, Bougrain L, Cichocki A, Clerc M, Congedo M, Rakotomamonjy A, Yger F. A review of classification algorithms for EEG-based brain-computer interfaces: a 10 year update. | Journal of Neural Engineering. 2018;15(3):031005. | https://doi.org/10.1088/1741-2552/aab2f2 | 综述 | 核验深度：摘要（PubMed）。能支持：收缩 LDA 与随机森林在小训练样本下尤其实用、自适应分类器优于静态分类器。不能支持：SVM 在该综述中的排序或优劣定位（摘要未提及），也不能支持黎曼方法的具体数值优势。 |
| 线性判别分析（LDA） | (Ramoser et al., 2000, IEEE Trans Rehabil Eng) | Ramoser H, Müller-Gerking J, Pfurtscheller G. Optimal spatial filtering of single trial EEG during imagined hand movement. | IEEE Trans Rehabil Eng. 2000;8(4):441-446. | https://doi.org/10.1109/86.895946 | 原始研究 | 摘要级核验（PubMed 11204034）。能支持「CSP 空间滤波器为投影方向、三名被试左右手想象离线准确率 90.8%/92.7%/99.7%」；不能支持分类器内部细节与验证方案，也不能外推为在线性能。 |
| 线性判别分析（LDA） | (Sosulski et al., 2021, Neuroinformatics) | Sosulski J, Kemmer JP, Tangermann M. Improving Covariance Matrices Derived from Tiny Training Datasets for the Classification of Event-Related Potentials with Linear Discriminant Analysis. | Neuroinformatics. 2021;19(3):461-476. | https://doi.org/10.1007/s12021-020-09501-8 | 原始研究 | 全文核验（PMC8233254）。能支持「协方差有 $d(d+1)/2$ 个自由参数、$N<d$ 时不满秩不可逆、Ledoit-Wolf 解析或交叉验证选收缩系数、14 个数据集上小训练集最多提升约四个百分点且大训练集收敛」；不能支持运动想象或在线 BCI 结论，其数据全为 ERP。 |
| 线性判别分析（LDA） | (Tangermann et al., 2012, Front Neurosci) | Tangermann M, Müller KR, Aertsen A, et al. Review of the BCI Competition IV. | Front Neurosci. 2012;6:55. | https://doi.org/10.3389/fnins.2012.00055 | 综述／竞赛报告 | 全文核验（PMC3396284，含数据集 2a 结果表）。能支持「2a 五个提交全部使用 CSP 特征、kappa 依次 0.57/0.52/0.31/0.30/0.29、冠军为 FBCSP 加朴素贝叶斯 Parzen 窗」；不能支持「LDA 优于其他分类器」，冠军方案未用 LDA。 |
| 逻辑回归 | (Albert et al., 1984, Biometrika) | Albert A, Anderson JA. On the existence of maximum likelihood estimates in logistic regression models. | Biometrika. 1984;71(1):1-10. | https://doi.org/10.1093/biomet/71.1.1 | 原始研究（理论） | 核验深度：仅题录（标题与卷期）。仅支持「最大似然估计的存在性是有前提的」这一主题归属；未读正文，不能支持分离条件的具体数学表述。 |
| 逻辑回归 | (Delgado et al., 2020, IEEE Trans Neural Syst Rehabil Eng) | Delgado JMC, Achanccaray D, Villota ER, Chevallier S. Riemann-Based Algorithms Assessment for Single- and Multiple-Trial P300 Classification in Non-Optimal Environments. | IEEE Trans Neural Syst Rehabil Eng. 2020;28(12):2754-2761. | https://doi.org/10.1109/TNSRE.2020.3043418 | 原始研究（对比实验） | 核验深度：摘要（PubMed）。支持 15 名被试的单试次平均准确率：LDA 56.06%、TS-LogR 69.22%、BLDA 72.13%。注意 TS-LogR 是在黎曼切空间特征上做逻辑回归，不能等同于原始时域特征上的逻辑回归；也不能支持其他数据集上的数值。 |
| 逻辑回归 | (Efron, 1975, J Am Stat Assoc) | Efron B. The Efficiency of Logistic Regression Compared to Normal Discriminant Analysis. | J Am Stat Assoc. 1975;70(352):892-898. | https://doi.org/10.1080/01621459.1975.10480319 | 原始研究（理论） | 核验深度：摘要（OpenAlex 摘要重建）。支持「LDA 联合估计、逻辑回归条件估计」的口径差别，以及渐近相对效率约为二分之一到三分之二。不能支持有限样本下的具体差距，也不能支持 BCI 数据上的结论。 |
| 逻辑回归 | (Firth, 1993, Biometrika) | Firth D. Bias reduction of maximum likelihood estimates. | Biometrika. 1993;80(1):27-38. | https://doi.org/10.1093/biomet/80.1.27 | 原始研究（理论） | 核验深度：摘要（OpenAlex 摘要重建）。支持「以 Jeffreys 不变先验惩罚似然可移除一阶偏差、并在标准软件中以得分函数迭代修正实现」。不能支持其在小样本 BCI 分类中的实际增益。 |
| 逻辑回归 | (Hastie et al., 2009, Springer Ser Stat) | Hastie T, Tibshirani R, Friedman J. The Elements of Statistical Learning: Data Mining, Inference, and Prediction. | Springer Series in Statistics. 2nd ed. New York: Springer; 2009. | https://doi.org/10.1007/978-0-387-84858-7 | 专著 | 核验深度：仅题录（Crossref 确认版次、丛书与年份），未读第 4 章正文。支持模型形式、交叉熵与 L1/L2 正则的标准表述；不能支持具体页码、公式编号与书中的数值示例。 |
| 逻辑回归 | (Heinze et al., 2002, Stat Med) | Heinze G, Schemper M. A solution to the problem of separation in logistic regression. | Stat Med. 2002;21(16):2409-2419. | https://doi.org/10.1002/sim.1047 | 原始研究（方法） | 核验深度：摘要（OpenAlex 摘要重建）。支持「分离时参数估计发散、多见于小样本与不平衡／强预测变量」以及 Firth 惩罚可给出有限估计。不能支持 EEG 数据上的收敛行为实测。 |
| 逻辑回归；支持向量机（SVM） | (Krusienski et al., 2006, J Neural Eng) | Krusienski DJ, Sellers EW, Cabestaing F, Bayoudh S, McFarland DJ, Vaughan TM, Wolpaw JR. A comparison of classification techniques for the P300 Speller. | Journal of Neural Engineering. 2006;3(4):299-305. | https://doi.org/10.1088/1741-2560/3/4/007 | 原始研究（对比实验） | 核验深度：摘要（PubMed）。能支持：五种方法（PCM/FLD/SWLDA/LSVM/GSVM）在八名被试离线数据上的比较，以及 SWLDA 与 FLD 综合最优的结论。不能支持：各方法准确率与字符/分钟等具体数字（摘要未给出），也不能支持在线闭环表现。 |
| 逻辑回归 | (Niculescu-Mizil et al., 2005, Proc ICML) | Niculescu-Mizil A, Caruana R. Predicting good probabilities with supervised learning. | Proc 22nd Int Conf Mach Learn (ICML). 2005:625-632. | https://doi.org/10.1145/1102351.1102430 | 会议论文 | 核验深度：摘要（OpenAlex 摘要重建）。支持「最大间隔类方法的概率有系统性偏差，另一些模型校准较好」以及 Platt／isotonic 两类校正。不能支持 BCI 中拒识阈值的具体收益，也不能支持逻辑回归一定优于其他模型。 |
| 逻辑回归 | (Ryali et al., 2010, Neuroimage) | Ryali S, Supekar K, Abrams DA, Menon V. Sparse logistic regression for whole-brain classification of fMRI data. | Neuroimage. 2010;51(2):752-764. | https://doi.org/10.1016/j.neuroimage.2010.02.040 | 原始研究 | 核验深度：仅题录（Crossref 卷期页码，OpenAlex 无摘要）。支持「L1 正则逻辑回归可同时做特征选择与分类」这一用法；数据为 fMRI，不能支持 EEG 场景下的稀疏模式解释。 |
| 逻辑回归 | (Tian et al., 2018, Front Comput Neurosci) | Tian Y, Zhang H, Pang Y, Lin J. Classification for Single-Trial N170 During Responding to Facial Picture With Emotion. | Front Comput Neurosci. 2018;12:68. | https://doi.org/10.3389/fncom.2018.00068 | 原始研究 | 核验深度：摘要（PubMed）。支持「在单试次 N170 情绪分类中 L1 正则逻辑回归泛化较好、LDA 泛化相对较差，RBF-SVM 调参更慢」。单一数据集、单一范式，不能外推到运动想象或其他 ERP 成分。 |
| 支持向量机（SVM） | (Cortes et al., 1995, Mach Learn) | Cortes C, Vapnik V. Support-vector networks. | Machine Learning. 1995;20(3):273-297. | https://doi.org/10.1007/BF00994018 | 原始研究 | 核验深度：仅题录（Crossref 元数据核对卷期页码与 DOI，未读全文）。能支持：SVM 原始形式与软间隔、核技巧的出处归属。不能支持：$O(N^2)$–$O(N^3)$ 复杂度、$C$ 的取值建议，正文中复杂度一句未挂该文献。 |
| 支持向量机（SVM） | (Garrett et al., 2003, IEEE Trans Neural Syst Rehabil Eng) | Garrett D, Peterson DA, Anderson CW, Thaut MH. Comparison of linear, nonlinear, and feature selection methods for EEG signal classification. | IEEE Transactions on Neural Systems and Rehabilitation Engineering. 2003;11(2):141-144. | https://doi.org/10.1109/TNSRE.2003.814441 | 原始研究 | 核验深度：摘要（PubMed）。能支持：五类心理任务上 LDA、神经网络、SVM 的比较结论为「非线性只略优」。不能支持：具体准确率数值（摘要未给出）、单试次在线性能、CSP 特征上的结论。 |
| 支持向量机（SVM） | (Keerthi et al., 2003, Neural Comput) | Keerthi SS, Lin CJ. Asymptotic behaviors of support vector machines with Gaussian kernel. | Neural Computation. 2003;15(7):1667-1689. | https://doi.org/10.1162/089976603321891855 | 原始研究 | 核验深度：摘要（Crossref 摘要全文，未读正文）。能支持：$C$ 与核宽 $\sigma$ 取极端值时的退化分析、粗到细超参数搜索启发式、「高斯核完整模型选择后无需线性 SVM」的论断。不能支持：BCI 数据上 $\gamma$ 的具体推荐值，也不能支持小样本下的稳定性结论。 |
| 朴素贝叶斯分类 | (Domingos et al., 1997, Mach Learn) | Domingos P, Pazzani M. On the Optimality of the Simple Bayesian Classifier under Zero-One Loss | Machine Learning, 1997, 29(2-3): 103-130 | 10.1023/A:1007413511361 | 期刊论文（Crossref 题录＋Springer 出版页核验） | 支持「零一损失下朴素贝叶斯可在属性依赖存在时仍最优」的理论结论。核验深度为出版页与摘要，未读到全文；不能支持任何 EEG 或 BCI 上的具体数值，也不能支持「实践中必然最优」。 |
| 朴素贝叶斯分类 | (Kamrunnahar et al., 2010, IEEE Eng Med Biol Soc) | Kamrunnahar M, Geronimo A. Motor imagery task discrimination using wide-band frequency spectra with Slepian tapers | Annu Int Conf IEEE Eng Med Biol Soc, 2010: 3349-3352 | 10.1109/IEMBS.2010.5627899 | 会议论文（PubMed 摘要核验） | 支持「用朴素贝叶斯比较宽带频谱与 mu/beta 特征，宽带频谱更优」。核验深度为摘要；样本量与效应量未取得，不能支持具体准确率数字。 |
| 朴素贝叶斯分类 | (Krusienski et al., 2006, J Neural Eng) | Krusienski DJ, Sellers EW, Cabestaing F, Bayoudh S, McFarland DJ, Vaughan TM, Wolpaw JR. A comparison of classification techniques for the P300 Speller | J Neural Eng, 2006, 3(4): 299-305 | 10.1088/1741-2560/3/4/007 | 期刊论文（PubMed 摘要核验） | 支持「该对比研究的五种方法为 PCM、FLD、SWLDA、LSVM、GSVM，不含朴素贝叶斯」这一阴性事实。核验深度为摘要；不能支持朴素贝叶斯在该数据集上的任何准确率，也不构成「朴素贝叶斯劣于 SWLDA」的证据。 |
| 朴素贝叶斯分类 | (Miao et al., 2017, J Neurosci Methods) | Miao M, Zeng H, Wang A, Zhao C, Liu F. Discriminative spatial-frequency-temporal feature extraction and classification of motor imagery EEG: a sparse regression and Weighted Naive Bayesian Classifier-based approach | J Neurosci Methods, 2017, 278: 13-24 | 10.1016/j.jneumeth.2016.12.010 | 期刊论文（PubMed 摘要核验） | 支持「加权朴素贝叶斯按稀疏系数给 CSP 特征加权后在两个公开数据集上优于对照」。核验深度为摘要；所述为改造后的加权变体，不能直接支持标准朴素贝叶斯在运动想象上的表现。 |
| 朴素贝叶斯分类 | (Niculescu-Mizil et al., 2005, ICML) | Niculescu-Mizil A, Caruana R. Predicting Good Probabilities with Supervised Learning | ICML 2005: 625-632 | 10.1145/1102351.1102430 | 会议论文（仅 Crossref 题录核验） | 仅用于「概率校准方法存在且必要」这一主题性引用。核验深度为题录，正文未取得；不能支持朴素贝叶斯过度自信的任何具体数值，也不能支持 Platt／保序／温度缩放在 EEG 上的效果比较。 |
| 朴素贝叶斯分类 | (Speier et al., 2012, J Neural Eng) | Speier W, Arnold C, Lu J, Taira RK, Pouratian N. Natural language processing with dynamic classification improves P300 speller accuracy and bit rate | J Neural Eng, 2012, 9(1): 016004 | 10.1088/1741-2560/9/1/016004 | 期刊论文（PubMed 摘要核验） | 支持「朴素贝叶斯与 SWLDA 并列作为分类器接入 trigram 语言模型，6 名被试比特率提升 40–60%」。核验深度为摘要；不能支持朴素贝叶斯与 SWLDA 在该流水线中的单独贡献拆分，提升幅度不能全部归因于分类器选择。 |
| 朴素贝叶斯分类 | (Speier et al., 2015, Clin Neurophysiol) | Speier W, Deshpande A, Pouratian N. A method for optimizing EEG electrode number and configuration for signal acquisition in P300 speller systems | Clin Neurophysiol, 2015, 126(6): 1171-1177 | 10.1016/j.clinph.2014.09.021 | 期刊论文（PubMed 摘要核验） | 支持「以朴素贝叶斯为分类器、4 个后部电极的前瞻在线验证与全导联无显著差异（15 名被试）」。核验深度为摘要；不能支持该结论可推广到运动想象或其他范式。 |
| 朴素贝叶斯分类 | (Yin et al., 2015, IEEE Trans Neural Syst Rehabil Eng) | Yin E, Zeyl T, Saab R, Chau T, Hu D, Zhou Z. A Hybrid Brain-Computer Interface Based on the Fusion of P300 and SSVEP Scores | IEEE Trans Neural Syst Rehabil Eng, 2015, 23(4): 693-701 | 10.1109/TNSRE.2015.2403270 | 期刊论文（PubMed 摘要核验） | 支持「P300 与 SSVEP 分数融合中，朴素贝叶斯方案不及多模态证据融合（MPE）」。核验深度为摘要；不能支持朴素贝叶斯与 MPE 的逐被试差值分布。 |
| 朴素贝叶斯分类 | (Zhang, 2004, FLAIRS) | Zhang H. The Optimality of Naive Bayes | FLAIRS 2004, AAAI Press, 2004 | https://aaai.org/papers/flairs-2004-097/ | 会议论文（AAAI 官方摘要页核验；无 DOI、无卷期） | 支持「依赖在各类间均匀分布或相互抵消时朴素贝叶斯仍可最优」的充要条件式表述。核验深度为官方摘要页，PDF 正文抽取失败；不能支持该条件在 EEG 特征上的成立性判断。 |
| 随机森林 | (Boulesteix et al., 2012, Wiley Interdiscip Rev Data Min Knowl Discov) | Boulesteix AL, Janitza S, Kruppa J, König IR. Overview of random forest methodology and practical guidance with emphasis on computational biology and bioinformatics. | Wiley Interdiscip Rev Data Min Knowl Discov. 2012;2(6):493-507. | https://doi.org/10.1002/widm.1072 | 综述 | 已核验题录与 Crossref 摘要：随机森林在变量数远大于观测数、存在复杂交互与高度相关变量时表现优异。仅摘要深度，不能支持参数取值的定量建议，也不能支持 EEG 场景的结论。 |
| 随机森林 | (Breiman, 2001, Mach Learn) | Breiman L. Random Forests. | Mach Learn. 2001;45(1):5-32. | https://doi.org/10.1023/A:1010933404324 | 原始研究 | 已核验题录与摘要，并核验作者维护的算法说明页：bootstrap 建树、每节点随机抽 $m$ 个特征、树不剪枝、约三分之一袋外样本、泛化误差随树数收敛、误差由单树强度与相关性决定、重要性含不纯度下降与置换两种。不能支持：$m=\sqrt{d}$ 出自实现约定而非该文理论结论；不能支持任何 EEG 数据上的准确率数值。 |
| 随机森林 | (Steyrl et al., 2016, Biomed Tech) | Steyrl D, Scherer R, Faller J, Müller-Putz GR. Random forests in non-invasive sensorimotor rhythm brain-computer interfaces: a practical and convenient non-linear classifier. | Biomed Tech (Berl). 2016;61(1):77-86. | https://doi.org/10.1515/bmt-2014-0117 | 原始研究 | 已核验题录与摘要：离线仿真中随机森林显著优于正则化 LDA 约 3%，性能在很宽参数范围内恒定，首次证明可用于在线感觉运动节律 BCI。仅摘要深度、未见全文，不能支持被试数、数据集来源、统计检验细节与在线实验的具体表现。 |
| 随机森林 | (Strobl et al., 2007, BMC Bioinformatics) | Strobl C, Boulesteix AL, Zeileis A, Hothorn T. Bias in random forest variable importance measures: illustrations, sources and a solution. | BMC Bioinformatics. 2007;8:25. | https://doi.org/10.1186/1471-2105-8-25 | 原始研究 | 已核验题录与摘要：预测变量在测量尺度或类别数不同时重要性不可靠，机制为 Gini 分裂选择偏差与 bootstrap 抽样效应，解决方法是条件推断树加无放回子抽样。不能支持相关特征分摊重要性的说法，也不能支持 EEG 通道重要性的任何经验结论。 |
| 随机森林 | (Strobl et al., 2008, BMC Bioinformatics) | Strobl C, Boulesteix AL, Kneib T, Augustin T, Zeileis A. Conditional variable importance for random forests. | BMC Bioinformatics. 2008;9:307. | https://doi.org/10.1186/1471-2105-9-307 | 原始研究 | 已核验题录与摘要：重要性偏向相关预测变量，机制为建树偏好相关变量与无条件置换方案，提出条件置换以更可靠反映各变量真实影响。仅摘要深度，不能支持排序随随机种子变化的具体幅度，也不能支持因果解释。 |
| 随机森林 | (Tottrup et al., 2019, IEEE Int Conf Rehabil Robot) | Tottrup L, Leerskov K, Hadsund JT, Kamavuako EN, Kaseler RL, Jochumsen M. Decoding covert speech for intuitive control of brain-computer interfaces based on single-trial EEG: a feasibility study. | IEEE Int Conf Rehabil Robot. 2019;2019:689-693. | https://doi.org/10.1109/ICORR.2019.8779499 | 会议论文（原始研究） | 已核验题录与摘要：7 名健康被试、25 通道、六类任务、时域与频域特征加随机森林，默读 67±9%、出声 75±7%。仅摘要深度，不能支持与其他分类器的比较，也不能支持跨被试泛化结论。 |

## 相关节点

- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）|M-057 空间滤波与模板特征（CSP FBCSP CCA FBCCA TRCA xDAWN）]]：CSP 与 FBCSP 的输出是这些分类器最常见的输入，两页是「投影」与「决策」的分工。
- [[TBF-BCI/ZH/知识节点/方法与技术/深度学习与序列解码/M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）|M-081 深度解码模型族（EEGNet RNN-TCN Transformer 自监督 基础模型）]]：深度模型在小样本下的表现正是与本页五种方法对照才能判断。
- [[TBF-BCI/ZH/知识节点/概念与原理/评价指标与证据概念/C-096 分类与检测指标（准确率、灵敏度、AUC）|C-096 分类与检测指标（准确率、灵敏度、AUC）]]：不同分类器的输出形式（概率／距离／硬标签）决定了能报哪些指标。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）|M-137 数据集划分与统计验证（交叉验证 跨被试 数据泄漏 置换检验）]]：超参数搜索必须在训练折内部完成，否则本页所有方法的比较都不可信。
- [[TBF-BCI/ZH/知识节点/方法与技术/实验、基准与临床评价/M-142 离线评估、在线闭环评估与复现|M-142 离线评估、在线闭环评估与复现]]：离线交叉验证的高准确率与在线闭环表现常显著脱节。
- [[TBF-BCI/ZH/知识节点/方法与技术/特征提取与表征/M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）|M-052 谱估计与时频表征（FFT-Welch STFT 小波 频带功率）]]：频带功率特征的维数与分布直接影响分类器的选择。
