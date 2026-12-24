---
publish: true
type: method
title: BIDS 神经数据组织规范与应用
description: 依据 BIDS 1.11.2 说明神经数据的目录、命名、元数据、事件与多模态组织规则，以及原始数据、衍生数据、验证、转换与 BCI 可复现工作流。
aliases:
- Brain Imaging Data Structure
- BIDS
- EEG-BIDS
- iEEG-BIDS
- MEG-BIDS
- NIRS-BIDS
- 脑影像数据结构
review_status: needs_review
agent: GPT-6.2
---

# BIDS 神经数据组织规范与应用

> **一句话介绍：** 脑影像数据结构（Brain Imaging Data Structure, BIDS）是一项社区维护的数据组织规范，通过统一目录、文件命名、数据格式与机器可读元数据，使神经影像和电生理实验数据更容易查找、解释、验证与复用；它不是单一的信号二进制格式，也不能代替信号质量、同步和科学有效性的验证 (Gorgolewski et al., 2016, Sci Data; Poldrack et al., 2024, Imaging Neurosci)。

## 快速理解

不同实验室可能用各自的文件名保存 EEG、运动想象提示、通道位置及实验参数。即使研究者获得了信号文件，也未必能判断其中哪个事件是左手想象、哪个通道坏了、采样率和参考是什么。BIDS 为这些对象建立共同的组织与描述规则，使分析软件能够按受试者、会话、任务、模态和运行批次查找数据，并读取相关元数据。

例如，`sub-01_ses-02_task-mi_run-01_eeg.vhdr` 表示特定受试者、会话和任务的 EEG 记录入口文件；相关的 JSON 和 TSV 文件可分别描述采集参数、通道和事件。信号仍可存储为 BrainVision、EDF 等规范允许的既有格式，而非必须转换到一种名为 BIDS 的专有二进制编码。

BIDS Validator 可以检查许多结构和元数据问题，但即使验证成功，也不能证明事件时钟对齐、标签正确、伪迹充分处理或解码评价无数据泄漏。

## 方法目标与适用条件

### 1. 本节点采用的规范版本

本节点以 2026-12-08 检索时 BIDS 官方 stable 页面显示的 **1.11.2** 为规则依据。正式标准、BIDS Extension Proposal（BEP，扩展提案）、历史扩展论文和具体工具的支持范围必须区别。历史论文可以说明某种数据结构形成的理由，但实际必需字段、可用实体和文件格式以目标版本正式规范为准。对长期数据集应固定采用的版本而非每次自动使用 stable 链接所指版本。

BIDS 1.11.2 正式规范目录已列出 EEG、iEEG、MEG、NIRS、Motion、EMG 等模态，以及通用事件、辅助生理记录和衍生数据规则 (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, EMG)。

### 2. 输入、输出与适用范围

输入包括实际采集文件、设备和实验元数据、事件日志、通道字典、电极/传感器位置、同步资料、受试者和会话信息以及适用的同意、分享权限和数据许可。输出为指定版本的 BIDS 数据集、验证结果、数据转换和来源记录；衍生数据、特征和解码模型另行组织。

| 对象 | 主要职责 | 不应混同 |
| --- | --- | --- |
| BIDS 规范 | 文件组织、名称、格式、字段和关联 | 不规定全部解码算法 |
| 信号载体格式 | 实际编码样本、事件或设备数据 | EDF、BrainVision、SNIRF、NWB 等并非等价格式 |
| BIDS Validator | 检查实现是否符合支持的规则 | 不能保证科学正确性或隐私充分 |
| MNE-BIDS | 电生理数据读取、写入与转换接口 | 软件支持范围不等于全部规范 |
| BIDS Derivatives | 定义已覆盖的衍生数据组织和来源 | 任意模型/特征文件不自动属于标准衍生类型 |
| 数据仓库 | 存储、访问、版本、发布与权限 | BIDS 合规不等于允许公开发布 |

(Gorgolewski et al., 2016, Sci Data; Appelhoff et al., 2019, J Open Source Softw; BIDS, 1.11.2, Derivatives)

BIDS 可以应用于个人或机构的私有数据管理，并不要求将所有数据公开。人体神经记录与行为数据可能涉及敏感信息，分享必须符合原有同意、伦理与机构制度。不能因符合目录规范便推定可以重新利用任意患者数据。

### 3. BCI 特有的知识边界

BCI 数据除神经波形外，还可能包含刺激码、意图代理标签、动作轨迹、非控制状态、解码器置信度、模型版本及实际控制输出。部分对象已有正式 BIDS 表达路径，部分可能尚无标准化衍生类型或专门字段。可在允许的表格中增加已定义的列、保存可追溯的项目元数据，或将未被规范覆盖的对象按明确说明另行组织；不得自行发明一个 suffix 就声称已被 BIDS 接纳。

## 基本原理

### 1. 数据层级、实体与文件名

BIDS 数据集由根目录及受试者目录构成；在适用情况下，受试者目录包含 `ses-<label>`，再按数据类型（datatype）组织。文件名由有顺序限制的 `key-value` 实体、suffix 和扩展名组成。实际可用实体取决于数据类型与文件类型，不能把所有通用实体任意加入每个名称。

| 常见元素 | 语义 | BCI 示例 |
| --- | --- | --- |
| `sub-` | 受试者标识 | `sub-01` |
| `ses-` | 会话标识 | `ses-02` |
| `task-` | 任务标识 | `task-mi` |
| `run-` | 重复运行索引 | `run-01` |
| `acq-` | 采集方案标签 | 在允许的文件类型区分采集配置 |
| `recording-` | 记录流标签 | 辅助生理记录的流区分 |
| `tracksys-` | 运动追踪系统标签 | `tracksys-imu` |
| suffix | 文件对象类型 | `eeg`、`events`、`channels` |
| extension | 实际文件编码 | `.vhdr`、`.tsv`、`.json` |

实体标签与索引的允许字符、顺序和条件须查目标版本的 Entities 及 Entity table。不要用带空格、下划线或自由文本的任务名代替合法实体值；任务的人类可读说明可放入适当元数据。

受试者身份映射不应直接使用姓名、身份证号或原临床编号。`ses`、`run` 是结构化标签而非自动具有某种时间间隔含义；研究者应在文档中定义其实际实验含义。不同受试者的 `ses-01` 不必对应同一天，文件名不能取代实际采集顺序或研究设计 (BIDS, 1.11.2, Common principles)。

### 2. REQUIRED、RECOMMENDED、OPTIONAL 与额外字段

规范按文件、实体或字段指定要求等级。REQUIRED 是相应适用条件下必须提供的内容；RECOMMENDED 表示应尽可能提供；OPTIONAL 表示规范允许但不要求。有些项仅在特定条件成立时变为 REQUIRED。例如 EEG 提供电极坐标 TSV 时，必须同时存在适用坐标系 JSON。不能因为某个文件内列被标为 REQUIRED，就断言该文件本身在所有数据集中必需；应同时核查文件级和字段级规定。

同样，允许额外列不意味着可以任意解释标准保留列。项目自定义数据应清楚定义描述、单位、类别水平及缺失含义，尽可能使用规范提供的机制，而不是将设备参数填入语义无关字段。对缺失值按相应文件允许的 `n/a` 等规定处理，不把未知值写为 0 或假造设备参数 (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, EEG)。

### 3. 原始数据、源数据与衍生数据

BIDS Common principles 区分数据产生及处理层次。可在允许位置保存原始设备导出（source data），再进行必要格式转换以构建 BIDS raw 数据；与采集含义不同的预处理或分析结果应作为衍生数据管理。应保留源文件及转换的可追溯信息，不应以覆盖 raw 文件的方式记录滤波、伪迹消除、重新参考或模型输出。

例如厂商采集格式转换为 BIDS 允许的 BrainVision 编码，若尽可能保留原始测量与元数据，属于整理原始数据；ICA 去伪迹之后的信号、计算的协方差及预测标签是后续处理结果。具体 raw 转换可能不可避免带来编码精度变化，因此必须检验转换保真度。原始与衍生的边界不能单靠文件名后缀定义 (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, Derivatives)。

### 4. JSON、TSV 与继承原则

JSON 用于结构化键值元数据；TSV 用于参与者、事件、通道、位置等表格。必须核对规范规定的列名、顺序、单位、数据类型、大小写、缺失值及是否具有表头。某些压缩时间序列 TSV.GZ 使用 JSON 的 `Columns` 定义列名而不使用 TSV 表头，因此不能将普通事件 TSV 的规则一律套给生理时间序列。

BIDS 的 Inheritance Principle 允许适用的元数据文件位于较高层级，为多个符合实体条件的数据文件提供共同描述。更具体的适用元数据可以提供或覆盖相应键；继承并不是对所有类型文件任意拼接，也不是直接以文件路径最近者为唯一规则。必须根据实体子集、层级、数据类型和规范条件判断。

例：所有 MI 记录共享的任务元数据可放在根级适用文件；某一运行实际采样率或硬件配置不同，应在更具体的适用 sidecar 中明确，避免把错误的全局默认值继承给不同设备。改变一个高层文件可能影响多个记录，因此需要验证解析后的有效元数据，而不只是逐个看磁盘上的 JSON (BIDS, 1.11.2, Common principles)。

### 5. 数据集根级描述

`dataset_description.json` 为数据集身份的重要入口。`Name` 和 `BIDSVersion` 为 REQUIRED；应根据实际情况设置 `DatasetType`、作者、许可、版本、引用及其他字段，不能把示例中任意许可复制到真实人体数据。

下面仅为演示 JSON，不代表真实项目元数据：

```json
{
  "Name": "Example MI EEG dataset",
  "BIDSVersion": "1.11.2",
  "DatasetType": "raw"
}
```

`participants.tsv` 可用于记录受试者标识和允许共享的必要属性；若提供相应附加列，应按规范描述含义与单位。`README` 说明实验背景、数据组织、设备限制、同步策略和使用说明；许可证、引用、变更记录按规范和实际项目政策提供。版本号声明不能替代真实规则核验 (BIDS, 1.11.2, Dataset description)。

### 6. 事件时间、试次标签与语义

`*_events.tsv` 用于记录实验事件及其时间。1.11.2 Events 章节规定 `onset`、`duration` 为前两列，单位秒。`onset` 相对对应任务数据文件的首个已存储数据点；负值可表示记录开始前事件。`duration` 非负，0 可表示近似瞬时事件；未知或不可用值按规范允许的 `n/a` 处理。`trial_type`、`response_time`、`HED` 等为可选列，并可按规则增加其他列。对 `trial_type` 及自定义列应提供配套描述。

以下为假设 MI 实验的事件表示意，数值及事件定义并非真实采集：

```tsv
onset	duration	trial_type	trial_id
0.000	2.000	rest	1
2.000	4.000	cue_left	1
6.000	2.000	rest	2
8.000	4.000	cue_right	2
```

其 `events.json` 可描述：

```json
{
  "trial_type": {
    "Description": "Experimental event category",
    "Levels": {
      "rest": "Rest interval",
      "cue_left": "Instruction to imagine left-hand movement",
      "cue_right": "Instruction to imagine right-hand movement"
    }
  },
  "trial_id": {
    "Description": "Identifier linking events belonging to the same experimental trial"
  }
}
```

这里提示是实验条件，不是直接测量的使用者真实意图。实际动作、错误反馈、解码预测和目标提示应按不同语义记录，避免将它们混为一个标签。

如果首个已存储采样的共同参考时刻为 $t_0$，同步后的物理事件时刻为 $t_e$，则

$$
\mathrm{onset}=t_e-t_0.
$$

规则采样、无间断条件下，事件的连续样本坐标为 $q=f_s\cdot\mathrm{onset}$。若取最近索引 $n=\operatorname{round}(q)$，应记录取整方法及时间误差；负 onset 不对应文件中的有效样本索引。事件表保留秒值，不应因索引取整丢弃物理时序。若记录存在不连续、丢样或变采样率，不能直接应用这一线性公式。

BIDS 建议时间数字以与实验相适应的精度记录；官方 Events 举例 1000 Hz EEG 应至少提供三位小数，但小数位数并不能证明事件硬件同步精度 (BIDS, 1.11.2, Events)。

### 7. EEG-BIDS：文件格式及采集元数据

1.11.2 EEG 章节允许 EDF（`.edf`）、BrainVision（`.vhdr/.vmrk/.eeg`）、EEGLAB（`.set` 及可选 `.fdt`）、BioSemi BDF（`.bdf`）；其中推荐 EDF 或 BrainVision。BrainVision 是相互引用的文件组，转换或移动必须保证头文件及 marker 文件内的引用一致，不能仅复制 `.vhdr` 便声称数据完整 (BIDS, 1.11.2, EEG)。

EEG JSON 关键字段包括规范明确列出的 `EEGReference`、`SamplingFrequency`、`PowerLineFrequency`、`SoftwareFilters`（均 REQUIRED），还应按任务通用及其他适用要求填写 `TaskName` 等。下列为部分字段示意，而非已通过 validator 的完整真实元数据：

```json
{
  "TaskName": "motor imagery",
  "EEGReference": "Cz",
  "SamplingFrequency": 500,
  "PowerLineFrequency": 50,
  "SoftwareFilters": "n/a",
  "RecordingType": "continuous"
}
```

`SoftwareFilters: "n/a"` 只有在符合规范所述未知或不适用条件时才应使用，不可将已知滤波隐藏掉。应从设备和采集日志核实采样率、参考及电网频率。推荐的 `RecordingType` 等用于区分连续、不连续和分段记录；不要将 epoch 数据写成连续采集。

### 8. 通道、电极与坐标

通道是记录或计算得到的信号路径；电极是实际接触点。一个双极通道可能由两个电极的电位差构成，参考/地电极不一定是独立记录通道；触发、加速度等通道也不一定对应电极。

EEG 规范推荐 `*_channels.tsv`，其中 `name`、`type`、`units` 为前三个必需列（在该文件提供时）。通道名须唯一，类型采用规范允许的大写值。可记录每通道采样率、状态、状态描述及其他适用元数据。示例：

```tsv
name	type	units	status	status_description
C3	EEG	uV	good	n/a
C4	EEG	uV	good	n/a
VEOG	EOG	uV	bad	excessive_noise
```

实际数据应检查表格顺序与数据文件通道顺序、单位写法及版本要求一致。坏道状态不能保证该通道已被插值；保留原始质量标记及后续处理记录。

`*_electrodes.tsv` 在提供时使用 `name,x,y,z` 为必需列，位置需与 `*_coordsystem.json` 中的 `EEGCoordinateSystem`、`EEGCoordinateUnits` 等相容。相同数值的坐标可能属于不同空间或单位，不能只靠文件匹配完成配准。iEEG 还需考虑术前/术后影像、植入电极位置、坐标系统和电极重新定位等问题；不能将 scalp EEG 的头部坐标规则直接套用所有颅内记录 (BIDS, 1.11.2, EEG; BIDS, 1.11.2, iEEG)。

### 9. 其他神经与行为模态

| 模态 | 规范覆盖的对象及示例 | 实际整理注意点 |
| --- | --- | --- |
| iEEG | ECoG、深部电极等颅内电生理；`ieeg/` | EDF、BrainVision、EEGLAB、NWB、MEF3 等允许格式；核对坐标、参考及电极/通道差异 |
| MEG | 磁场记录；`meg/` | 根据仪器及 MEG 专门章节选择载体、系统及坐标，不将 EEG 格式套给 MEG |
| NIRS | `nirs/`、`.snirf` | BIDS 要求每个 SNIRF 文件仅包含一个 run；核对光源、探测器、波长及通道关系 |
| Motion | `motion/`、`tracksys-` | 区分追踪系统、运动类型、轴、单位、参考框架及有效采样率 |
| EMG | `emg/` | 核对电极放置方案、参考、采样率、肌肉及跨模态同步 |
| 辅助生理记录 | `*_physio.tsv.gz` 和 JSON 等 | 规则采样、独立流、开始时间、列语义；异步事件需对应机制 |

(BIDS, 1.11.2, iEEG; BIDS, 1.11.2, Common principles; BIDS, 1.11.2, NIRS; BIDS, 1.11.2, Motion; BIDS, 1.11.2, EMG; BIDS, 1.11.2, Physiological recordings)

NIRS-BIDS 与 Motion-BIDS 均已有正式扩展论文及当前规范章节 (Luke et al., 2025, Sci Data; Jeung et al., 2024, Sci Data)。尤其 EMG 在本轮采用的版本已经有独立正式章节，不应沿用旧版教程声称 EMG 只能作为 EEG 辅助通道。若 EMG 与 EEG 由同一设备直接记录为辅助通道，也需按实际记录方式和适用规则判断，而非必然拆分。

iEEG 章节允许 NWB 作为一种存储格式，不意味着任何单元 spike、钙成像或植入式 BCI 的专有数据流均已被标准化；需核对数据类别、格式和正式规范的范围。NWB 和 BIDS 各自具有数据结构及语义约束。

### 10. 辅助生理记录、多流同步与时间语义

规范允许在适用模态目录中用 `_physio.tsv.gz` 配套 JSON 保存规则采样的生理记录，并另有 `_physioevents` 等形式处理相关异步事件。对于常见规则采样生理文件，按规范声明采样频率、开始时间、列名；不同采样率或记录系统按相应 `recording` 标签及文件规则组织。

一个假设的 EEG 伴随 ECG/呼吸流 JSON 片段示意：

```json
{
  "SamplingFrequency": 1000,
  "StartTime": -0.25,
  "Columns": ["cardiac", "respiratory"]
}
```

`StartTime` 在相应语义下相对于关联记录的起始时间；负值表示生理流先开始。实际使用须核对各列描述、单位及附加字段。不能用规则采样表示本质不规则的事件或有未处理时间缺口的流。原始时间戳、实际时钟校正模型和残差可能需要通过适当额外元数据或来源记录保留 (BIDS, 1.11.2, Physiological recordings)。

若 EEG 第一个数据点在参考时刻 10 s、EMG 第一个数据点在 10.25 s，而同一事件发生在 12 s，则对应 onset 应分别为 2 s 和 1.75 s（假设均已可靠同步）。不同模态的 onset 不需要相等。`scans.tsv` 的采集开始时间、公共触发或共同时间戳可提供跨记录的参照；单一开始时间无法自动补偿漂移。EMG 1.11.2 章节建议记录同步方式及参考时钟；Motion 章节也讨论多追踪系统及与其他模态共享事件的时间对应 (BIDS, 1.11.2, EMG; BIDS, 1.11.2, Motion)。

### 11. 衍生数据与计算来源

BIDS Derivatives 规定已覆盖的衍生数据命名、目录、元数据与来源约定。衍生数据集需有适用的 `dataset_description.json`，其中记录 `GeneratedBy` 等来源信息；源数据引用应遵守相应版本的规则。不同管线的结果应避免覆盖彼此及 raw 数据。

对于尚无正式 BIDS 类型的 BCI 输出，如特定模型权重、神经网络中间表示、在线置信度日志，可按明确的项目规则存放在与 raw 分离的位置，保留来源及数据字典，但不能仅凭使用 `desc-` 或 `derivatives/` 就宣称完全符合 BIDS Derivatives。

建议记录（工程扩展，不是统一规范必需字段）：源数据版本和文件哈希、预处理配置、训练/验证/测试索引、特征字典、模型权重版本、随机种子、软件依赖、校准预算、预测时间及标签定义。这样可以区分仅复用数据文件和真正复现解码流程 (BIDS, 1.11.2, Derivatives; BIDS, 1.11.2, Dataset description)。

## 实现流程与关键参数

### 1. 原始数据盘点和转换

1. 固定目标规范版本，盘点原始设备文件、研究对象、会话、任务、运行批次及辅助记录；确认实际可用元数据。
2. 制定受试者去标识映射、命名词典、会话/运行规则及共享范围；身份映射安全保存于独立受控位置。
3. 保留源文件，选用适合模态的 BIDS 载体；检查转换过程是否改变采样值、精度、通道、事件或记录时长。
4. 写入根级数据集描述和适用元数据；按文件级与字段级要求填充 JSON/TSV。
5. 根据实际事件时间和数据起点生成事件表；校验时钟、单位、缺失与事件编码。
6. 检查通道、参考、位置、坐标系以及生理/运动数据之间的关系。
7. 运行与目标规范兼容的 Validator，处理错误和警告并保存报告；再进行科学质量核查。
8. 用另一读取工具或独立代码抽样读取，对照源数据，记录转换软件、版本、参数及已知差异。
9. 冻结数据集版本；分开保存衍生数据、运行日志和解码评价协议，分享前进行权限和隐私审核。

(Appelhoff et al., 2019, J Open Source Softw; BIDS, 1.11.2, Common principles; BIDS Validator, 2026, CLI)

### 2. 示例目录

以下是单受试者、双模态项目的一部分结构示意，文件名使用正式 EEG 和运动规范的常见实体；不包含全部必需数据、文件内容或真实二进制数据，不能视为已通过验证的数据集：

```text
example-bci/
├── dataset_description.json
├── README
├── participants.tsv
├── task-mi_events.json
├── sub-01/
│   └── ses-01/
│       ├── eeg/
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.vhdr
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.vmrk
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.eeg
│       │   ├── sub-01_ses-01_task-mi_run-01_eeg.json
│       │   ├── sub-01_ses-01_task-mi_run-01_channels.tsv
│       │   └── sub-01_ses-01_task-mi_run-01_events.tsv
│       └── motion/
│           ├── sub-01_ses-01_task-mi_tracksys-imu_run-01_motion.tsv
│           ├── sub-01_ses-01_task-mi_tracksys-imu_run-01_motion.json
│           └── sub-01_ses-01_task-mi_tracksys-imu_run-01_channels.tsv
├── sourcedata/
└── derivatives/
    └── pipelineA/
        └── dataset_description.json
```

目录中 `sourcedata` 与 `derivatives` 为来源和衍生数据组织示意；实际分发原始厂商导出须满足隐私与许可。运动数据的列定义、坐标、参考框架和同步信息应依据 Motion 章节填写；如果 EEG 提供测量电极位置，则添加相应 `electrodes.tsv` 和 `coordsystem.json`。不能仅根据该树自动推断所有元数据齐全 (BIDS, 1.11.2, Common principles; BIDS, 1.11.2, EEG; BIDS, 1.11.2, Motion)。

### 3. MNE-BIDS 转换工具

MNE-BIDS 提供与 MNE-Python 配合的电生理 BIDS 读写接口。检索时官方 stable 文档显示 0.20.0，实际复现应记录安装版本、MNE-Python 版本和转换依赖。工具自动生成部分文件并不意味着知道全部真实实验条件；必须核查事件语义、引用、设备元数据与坐标。

以下为接口层示意，需先具有实际 `raw`、正确的事件和事件映射、适用软件及合法目标路径，未在本轮真实数据上执行：

```python
from mne_bids import BIDSPath, write_raw_bids, read_raw_bids

path = BIDSPath(
    root="example-bci",
    subject="01", session="01", task="mi", run="01",
    datatype="eeg"
)
# raw、events 与 event_id 应来自经核验的源记录
write_raw_bids(
    raw, path, events=events, event_id=event_id,
    format="BrainVision", overwrite=False
)
roundtrip = read_raw_bids(path)
```

某些已经预加载、转换或处理的 Raw 对象以及特定格式需要额外参数或不同操作，不可为了绕过软件保护而直接宣称是未经处理 raw 数据。实际接口需以安装版本 API 为准。示例中的变量与数据需由真实采集提供，不是可直接运行的完整数据生成脚本 (Appelhoff et al., 2019, J Open Source Softw; MNE-BIDS, 0.20.0, Documentation)。

### 4. Validator 的使用及版本

官方 CLI 文档给出使用 Deno 运行 validator 的方式，例如：

```bash
deno run -ERWN jsr:@bids/validator /path/to/dataset
```

若已安装命令，可使用：

```bash
bids-validator /path/to/dataset --format json --outfile validation.json
```

以上根据检索时官方 CLI 页面，仅为命令说明。应先检查软件及 schema 版本支持所声明的 BIDS 版本，尤其新加入的模态。官方文档也列出替代 schema、配置和递归检查衍生数据等选项；不应为通过验证而无理由隐藏警告、修改规则或排除数据。保留命令、版本、检查范围和输出文件。若工具暂不支持某个正式模态，需区分工具实现缺口与数据本身违反规范 (BIDS Validator, 2026, CLI)。

### 5. 关键配置与记录

| 配置 | 作用 | 审核依据 |
| --- | --- | --- |
| BIDSVersion | 固定规范规则 | 发布版页面及 schema |
| 实体词典 | 定义数据身份和任务 | 适用文件模板、实体顺序与唯一性 |
| 原始载体 | 保存观测与元数据 | 格式支持及转换精度 |
| 参考与单位 | 确定信号解释 | 源文件、设备及 sidecar |
| 坐标系统 | 确定空间位置 | 单位、轴、空间、定位来源 |
| 事件零点 | 定义相对时间 | 首个存储点与物理事件同步 |
| 同步元数据 | 支持跨模态对应 | 锚点、时钟映射和实测误差 |
| validator/schema | 规范检查 | 实际版本、支持范围、警告记录 |
| 源与衍生版本 | 保留来源 | 转换配置、数据集版本、文件标识 |
| 数据分享规则 | 权限和隐私 | 同意、机构政策与实际授权 |

## 性能评价与质量控制

### 1. 规范一致性

检查目录和文件名、实体关系、引用文件存在性、扩展名、JSON 语法及数据类型、TSV 列名和约束、继承关系及适用必需项。对 Validator 返回的错误逐项修正；对警告说明原因或补齐信息。应分别记录 raw 与衍生数据验证范围。检查通过只说明指定工具和 schema 能核查的项目满足条件，并非涵盖全部标准解释或科学内容。

### 2. 转换保真与独立读取

对同一记录的源数据和 BIDS 读回数据，统一物理单位及通道映射后比较样本数、采样率、首末时刻、通道顺序、有效区间和事件时间。若编码发生量化，设对应容差，计算每通道最大绝对差与均方根误差：

$$
e_{\max}=\max_n|x_n-\hat x_n|,\qquad
e_{\rm RMS}=\sqrt{\frac1N\sum_n(x_n-\hat x_n)^2}.
$$

这些为通用转换检查公式，不是 BIDS Validator 内置的必然指标。对于无损转换，应在正确解码和单位换算后符合相应数值精度；若 EDF 等格式转换存在量化误差，则应根据实际编码、增益和动态范围判断，不能假定零误差。特别注意饱和、缺失、截断、分段数据变连续、标记编码冲突及不连续记录。

### 3. 科学与同步核查

- 抽样核查刺激/运动日志和 `events.tsv` 的时间、条件、持续时间、试次数及物理事件对齐；不要用文件起点相同作为同步证据。
- 核对 EEG 参考、通道名、坏道和坐标，特别注意重复电极名、单位换算及坐标轴。
- 检查是否在 raw 数据中混入预处理结果，或将模型预测伪装为真实意图标签。
- 对多模态记录检查时间映射、丢包、漂移及残差，并在数据字典中定义未知值。
- 核对衍生数据可追溯至明确版本的源数据和处理代码，验证训练/测试独立性。
- 对实际 BCI 研究分别报告离线评价与在线闭环表现；数据规范合规不等于算法研究无偏。

### 4. 隐私、安全和访问控制

检查受试者标签、文件名、设备原始头信息、自由文本、视频、照片、位置、精确日期、日志及临床记录是否包含可识别信息。日期移动若用于去标识，应保留研究允许的相对时间关系和跨模态一致性；不能破坏同步而不记录。去标识编号也可能与其他元数据结合产生重识别风险。BIDS 不构成隐私法规、伦理同意或安全评估的替代，不能将人体数据自动上传公开数据平台。

### 5. 可复用性验收

通过独立人员或脚本根据数据字典完成：按人/会话/任务查找文件、加载波形与事件、得到正确单位、重建试次、对照原始质量标记并追踪处理版本。对于项目自定义输出，还需确保使用者能确定预测标签与真值的区别、训练数据范围及时间语义。可复用性测试是实际工程验收，不由文件名通过校验自动证明。

## 与脑机接口的关系

BIDS 为 BCI 的跨实验室数据复用、校准算法比较、长期跨会话评价、多模态行为对齐及开放基准建立提供共同数据基础。典型 MI 数据可利用 `sub/ses/task/run` 建立独立划分；ERP 数据利用事件时间、任务和通道元数据重建试次；侵入式 BCI 可利用颅内电生理结构及相应数据载体组织记录。模型校准、数据泄漏、在线因果性和控制安全仍需另行定义。

在持续闭环实验中，建议保留设备时间、预测、置信度、拒识、实际执行及反馈的不同事件类型，并记录模型版本与原始文件关联。此类项目日志并非全有统一的 BIDS 标准字段，必须清楚区分标准支持与本地扩展。BIDS 的核心价值是组织和可追溯性，不是保证某个算法表现优于其他方法 (Poldrack et al., 2024, Imaging Neurosci; Appelhoff et al., 2019, J Open Source Softw)。

## 代表性研究与复现信息

### 1. 原始 BIDS 与扩展历史

Gorgolewski 等 2016 年发表 BIDS 原始方法论文，最初面向脑影像实验输出的标准化组织。后续 MEG、EEG、iEEG 的扩展将其用于多种电生理数据，进一步扩展到 NIRS、Motion 等。Poldrack 等 2024 年历史与发展综述记录社区标准的形成及多模态扩展过程。历史论文的发布日期和某项 BEP 并入正式规范的日期可能不同，例如 NIRS 的正式扩展论文发表于 2025 年，但历史综述记录其较早纳入 BIDS 1.8.0。因此不能依据论文年份判断当前规则是否支持该模态 (Gorgolewski et al., 2016, Sci Data; Poldrack et al., 2024, Imaging Neurosci; Luke et al., 2025, Sci Data)。

### 2. EEG、iEEG 与 MEG 的标准化

Pernet 等 2019 年提出 EEG-BIDS；Holdgraf 等同年发表 iEEG-BIDS；Niso 等 2018 年发表 MEG-BIDS。三者均以各自数据类型的实际采集、记录格式与元数据需求扩展 BIDS。其来源身份、论文题名和 DOI 已按规范引用列表核验。本轮实际字段规则依据 1.11.2 正式网页，而非假设原始扩展论文的字段从未变化 (Pernet et al., 2019, Sci Data; Holdgraf et al., 2019, Sci Data; Niso et al., 2018, Sci Data)。

### 3. NIRS 与 Motion 数据

Luke 等 2025 年 NIRS-BIDS 论文及 Jeung 等 2024 年 Motion-BIDS 论文提供对应模态的规范化工作依据。当前 NIRS 正式章节要求 SNIRF 每文件仅一个 run；Motion 正式章节则使用追踪系统、通道成分和参考框架等描述。两类标准解决的是记录可组织性与互操作性，不能据此推断 fNIRS 解码或运动识别准确率 (Luke et al., 2025, Sci Data; Jeung et al., 2024, Sci Data; BIDS, 1.11.2, NIRS; BIDS, 1.11.2, Motion)。

### 4. MNE-BIDS 及实际工作流

Appelhoff 等 2019 年软件论文介绍了电生理 BIDS 整理及与 MNE-Python 的联系；检索时 MNE-BIDS stable 为 0.20.0。官方 Validator CLI 提供自动结构检查接口。实际复现资源包括正式规范、MNE-BIDS 文档及验证器文档，均列于参考资料。此处未下载或转换真实数据集，未执行示例脚本或 Validator；不声称目录示例、字段片段或本地工具版本已完成实测验证 (Appelhoff et al., 2019, J Open Source Softw; MNE-BIDS, 0.20.0, Documentation; BIDS Validator, 2026, CLI)。

## 适用限制与失败条件

- BIDS 是持续维护的规范，历史论文、旧工具和当前 schema 可能存在版本差异；应固定版本和检查范围。
- 合法文件名、完整元数据和验证通过不能证明信号正确、事件同步、标签真实性或研究无偏。
- 原始厂商格式可能包含不能完整转换的设备信息或时间语义，需保留源数据并说明损失。
- 继承规则可能使不合适的高层元数据覆盖多个记录；必须检查解析后的实际信息。
- 尚无正式标准表达的 BCI 特征、模型及闭环日志不得擅自标为标准数据类型。
- 数据组织不自动满足隐私、伦理、数据许可或访问控制要求。
- 本轮仅核验正式规范网页、工具文档及论文公开身份/摘要，没有真实数据集可执行转换和独立验证；具体跨模态完整字段、坐标系统和未覆盖衍生格式应在实施时依据目标版本逐项确认。

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| Gorgolewski et al., 2016, Sci Data | Gorgolewski KJ et al. The brain imaging data structure, a format for organizing and describing outputs of neuroimaging experiments. | 3:160044 | https://doi.org/10.1038/sdata.2016.44 | 原始规范论文 | 正式规范引用列表核对；标准初始定位 |
| Poldrack et al., 2024, Imaging Neurosci | Poldrack RA et al. The past, present, and future of the brain imaging data structure (BIDS). | 2；2024 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11415029/ | 历史与综述 | 公开正文历史表；扩展并入与论文年份区别 |
| Pernet et al., 2019, Sci Data | Pernet CR et al. EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. | 6:103 | https://doi.org/10.1038/s41597-019-0104-8 | 扩展规范论文 | 规范引用列表；EEG 扩展身份 |
| Holdgraf et al., 2019, Sci Data | Holdgraf C et al. iEEG-BIDS, extending the Brain Imaging Data Structure specification to human intracranial electrophysiology. | 6:102 | https://doi.org/10.1038/s41597-019-0105-7 | 扩展规范论文 | 规范引用列表；iEEG 扩展身份 |
| Niso et al., 2018, Sci Data | Niso G et al. MEG-BIDS, the brain imaging data structure extended to magnetoencephalography. | 5:180110 | https://doi.org/10.1038/sdata.2018.110 | 扩展规范论文 | 规范引用列表；MEG 扩展身份 |
| Luke et al., 2025, Sci Data | Luke R et al. NIRS-BIDS: Brain Imaging Data Structure Extended to Near-Infrared Spectroscopy. | 12:159 | https://doi.org/10.1038/s41597-024-04136-9 | 扩展规范论文 | PubMed 元数据；扩展身份，规则另查正式规范 |
| Jeung et al., 2024, Sci Data | Jeung S et al. Motion-BIDS: an extension to the brain imaging data structure to organize motion data for reproducible research. | 11:716 | https://doi.org/10.1038/s41597-024-03559-8 | 扩展规范论文 | PubMed 元数据；扩展身份，规则另查正式规范 |
| BIDS, 1.11.2, Common principles | BIDS Specification. Common principles. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/common-principles.html | 正式规范 | stable 页面显示 1.11.2；命名、继承、数据层次 |
| BIDS, 1.11.2, Dataset description | BIDS Specification. Dataset description. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/dataset-description.html | 正式规范 | Name、BIDSVersion、衍生数据来源 |
| BIDS, 1.11.2, Events | BIDS Specification. Events. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html | 正式规范 | onset、duration、额外列、时间精度 |
| BIDS, 1.11.2, EEG | BIDS Specification. Electroencephalography. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electroencephalography.html | 正式规范 | 格式、必需 JSON 字段、通道、电极及坐标 |
| BIDS, 1.11.2, iEEG | BIDS Specification. Intracranial Electroencephalography. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/intracranial-electroencephalography.html | 正式规范 | 允许格式、坐标与定位 |
| BIDS, 1.11.2, NIRS | BIDS Specification. Near-Infrared Spectroscopy. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/near-infrared-spectroscopy.html | 正式规范 | SNIRF 与单 run 约束 |
| BIDS, 1.11.2, Motion | BIDS Specification. Motion. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/motion.html | 正式规范 | tracksys、通道、参考框架与同步 |
| BIDS, 1.11.2, EMG | BIDS Specification. Electromyography. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electromyography.html | 正式规范 | 独立 EMG 模态、放置与同步要求 |
| BIDS, 1.11.2, Physiological recordings | BIDS Specification. Physiological recordings. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/physiological-recordings.html | 正式规范 | 压缩表格与配套 JSON；生理及异步事件 |
| BIDS, 1.11.2, Derivatives | BIDS Specification. BIDS Derivatives. | 1.11.2；核验 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/derivatives/introduction.html | 正式规范 | 衍生数据组织及命名；未覆盖类型需明确 |
| Appelhoff et al., 2019, J Open Source Softw | Appelhoff S et al. MNE-BIDS: Organizing electrophysiological data into the BIDS format and facilitating their analysis. | 4(44):1896 | https://doi.org/10.21105/joss.01896 | 软件论文 | 出版信息与摘要；转换及读取 |
| MNE-BIDS, 0.20.0, Documentation | MNE-BIDS. Official documentation. | 0.20.0；核验 2026-12-08 | https://mne.tools/mne-bids/stable/ | 官方软件文档 | 软件职责、支持范围和接口入口；示例未运行 |
| BIDS Validator, 2026, CLI | BIDS Validator. Using the command line. | 官方 latest 文档；核验 2026-12-08；具体工具版本未安装核对 | https://bids-validator.readthedocs.io/en/latest/user\_guide/command-line.html | 官方软件文档 | Deno、输出和 schema 选项；未执行 |
