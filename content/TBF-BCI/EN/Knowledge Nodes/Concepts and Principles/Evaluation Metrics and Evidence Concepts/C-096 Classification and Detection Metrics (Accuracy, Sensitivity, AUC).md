---
publish: true
type: concept
title: Classification and Detection Metrics (Accuracy, Sensitivity, AUC)
description: The family of performance measures for discriminative tasks in BCI—accuracy and balanced accuracy, sensitivity and specificity, precision, F1 score, and ROC AUC—including their definitions, calculation formulas, failure modes under class imbalance, and reporting standards.
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
source: "⟲ Topic correspondence to Brain Science Forest (stage-2 verification record, 2026-12-07; for verdicts and candidates, see Help Documentation/Stage-2 ⟲ Overlap Verification Ledger.md; this page was substantiated by DeepSeek-V4.1-Flash and does not replace the main text)"
---

# Classification and Detection Metrics (Accuracy, Sensitivity, AUC)

> **One-sentence definition:** Classification and detection metrics are a family of measures that compare "model output" with "ground-truth labels" and compress the comparison into a single number, answering two distinct questions—whether the model's predictions are correct (accuracy, F1), and whether the model can separate the two classes and at what threshold it separates them (sensitivity, specificity, ROC AUC); in brain–computer interfaces (BCIs), the same set of metrics frequently breaks down because classes are severely imbalanced, so metric choice is itself a methodological decision (Sokolova & Lapalme, 2009, Inf Process Manag; Fawcett, 2006, Pattern Recognit Lett).

## Quick Understanding

The three sections of this page are not three parallel metrics but a decision chain. **First ask about the class distribution**: if the positive proportion is close to 1/2 (as in two-class motor imagery), accuracy may still be usable; if the positive proportion is far below 1/2 (for example, target stimuli in P300 spelling account for about 1/6 to 1/12 of flashes, and seizure segments in epilepsy detection often account for less than 1%), accuracy is swamped by the majority class—"predict everything as negative" can yield very high accuracy—so balanced accuracy or AUC is required instead. **Then ask about the cost structure**: are the costs of missed detections and false alarms symmetric? In P300 spelling, missing a target character and misselecting a character carry different costs; in command-following detection for disorders of consciousness, the ethical consequences of misclassifying a non-responsive patient as conscious (a false positive) are far graver than the reverse error. When costs are asymmetric, a single composite score (F1, AUC) conceals the direction of the trade-off, and sensitivity and specificity must be reported separately. **Finally ask about the threshold**: AUC is threshold-independent, whereas F1 and accuracy depend on a threshold—reporting the latter without stating the threshold is equivalent to not reporting them at all.

The division of labor between this page and adjacent pages is as follows: this page addresses **discrete discrimination** tasks (each trial is assigned to a class); continuous decoding performance measures (correlation coefficient, R², RMSE) are covered in `C-100`; output quality of communication systems (word error rate, correct characters per minute) in `C-104`; and interaction efficiency and system-level performance (information transfer rate, latency, available time) in `C-099`. These four families of metrics cannot be converted into one another, nor can "better performance" be compared across families.

Suggested reading order: first read "Classification Accuracy and Balanced Accuracy" to understand why imbalance breaks accuracy, then "Sensitivity, Specificity, and Precision" to understand the roles of threshold and prevalence, and finally "F1 Score and ROC AUC" to understand the applicability limits of composite scores. The confusion matrix and chance-level concepts shared by all three sections are developed only in the first section and are not repeated in the latter two.

## Classification Accuracy and Balanced Accuracy

### Definitions

Accuracy is the proportion of all samples that are correctly predicted; for multiple classes, it equals the sum of the main diagonal of the confusion matrix divided by the total number of samples, with the meaning "the probability that a randomly drawn sample is answered correctly." Balanced accuracy (BA) first computes the recall of each class and then takes the arithmetic mean; in binary classification, it equals the mean of sensitivity (TPR) and specificity (TNR) (Brodersen et al., 2010, ICPR).

The two diverge only when the class distribution is unbalanced: accuracy weights by sample count, so the majority class dominates the total, whereas BA weights each class equally and measures whether the model performs well on every class (Sokolova & Lapalme, 2009, Inf Process Manag). When the classes are balanced, the two are close.

### Calculation Formulas

Let the four cells of the confusion matrix be TP, TN, FP, and FN. Accuracy is `Acc = (TP + TN) / (TP + TN + FP + FN)`; the two class-specific recall values are `TPR = TP / (TP + FN)` and `TNR = TN / (TN + FP)`, so `BA = (TPR + TNR) / 2`. It satisfies BA = (J + 1) / 2 with Youden's index J = TPR − FPR, so the baseline for BA is 0.5 rather than 0.

For multiple classes, let the number of classes be K and the recall of class k be Recall\_k; then `BA = (1/K) Σ Recall_k`, i.e., macro-averaged recall. This is not the same quantity as the sample-weighted micro average (which in this case equals accuracy); the numerical gap between them grows with class imbalance, and the report must state which one is used (Sokolova & Lapalme, 2009, Inf Process Manag).

### Ranges and Interpretation

Both take values in \[0, 1], with 1 indicating that all classifications are correct. For binary classification, the chance level of BA is 0.5, and for K classes it is 1/K, independent of class distribution—this is the source of its interpretability. The chance level of accuracy, by contrast, is the prior proportion of the majority class: if positives account for only 1/6—the typical proportion for flash-by-flash discrimination in P300 spelling—an "all negative" model has accuracy 5/6 ≈ 83.3%, while its BA is (0 + 1) / 2 = 0.5 (Krusienski et al., 2006, J Neural Eng).

Therefore, accuracy above 80% on imbalanced data does not imply that the model is effective; one should examine the gain in BA relative to 1/K, not the gain in accuracy relative to the majority-class proportion.

### Effects of Class Imbalance

The bias of accuracy can be seen from the expectation formula: E\[Acc] = Σ p\_k · Recall\_k, where p\_k is the proportion of class k. When one class accounts for a proportion near 1, that term almost alone determines accuracy, and even a minority-class recall of 0 pulls it down very little (Sokolova & Lapalme, 2009, Inf Process Manag).

Imbalance in BCI varies by paradigm. In P300 spelling, only 2 of the 12 row/column groups in each flash contain the target character, so the target proportion is about 1/6 (Krusienski et al., 2006, J Neural Eng); in epilepsy detection, seizure segments often account for less than 1% (Ali et al., 2024, R Soc Open Sci); two-class motor imagery is usually close to balanced, so accuracy and BA differ little. In the first two scenarios, reporting accuracy alone is misleading, because "detecting targets" and "calling everything background" can produce similar numbers.

### Reporting Standards

Reporting accuracy requires also stating the class distribution (sample counts and proportions for each class), the chance-level baseline, and a metric robust to imbalance (BA or AUC). Without a baseline the number cannot be interpreted; without a robust metric, majority-class bias cannot be detected (Fawcett, 2006, Pattern Recognit Lett). Uncertainty must also be reported: give confidence intervals or cross-validation standard deviations, and specify the number of folds, the granularity of partitioning (within-participant or cross-participant), and whether stratified sampling was used (Jayaram & Barachant, 2018, J Neural Eng).

The decision threshold and post-processing rules should also be stated. BA and accuracy depend on a fixed threshold, whereas AUC traverses all thresholds; the two cannot be interchanged directly. If smoothing, voting, or event-level merging is used, it must be stated whether parameters were tuned outside the training set.

### Representative Literature

The definition of balanced accuracy and estimation of its posterior distribution come from Brodersen et al., whose work made BA an estimator amenable to statistical inference (Brodersen et al., 2010, ICPR). Sokolova and Lapalme reviewed the relationships among accuracy, recall, and macro/micro averaging, pointing out the conditions under which accuracy fails on imbalanced data (Sokolova & Lapalme, 2009, Inf Process Manag). Fawcett's introduction to ROC analysis gives the definition of AUC and the prerequisites for its use (Fawcett, 2006, Pattern Recognit Lett).

On the BCI side, Krusienski et al. compared several classifiers for P300 spelling, and their 6×6 matrix paradigm established the flash-by-flash binary evaluation setting (Krusienski et al., 2006, J Neural Eng); Jayaram and Barachant's MOABB framework codified data partitioning and cross-participant evaluation into a reproducible pipeline (Jayaram & Barachant, 2018, J Neural Eng); Ali et al. identified class imbalance in continuous EEG as a generally neglected problem (Ali et al., 2024, R Soc Open Sci).

## Sensitivity, Specificity, and Precision

### Definitions

The confusion matrix gives four counts—true positives (TP), false positives (FP), true negatives (TN), and false negatives (FN)—from which four basic metrics are derived: sensitivity (also called recall or the true positive rate, TPR) is the proportion of positive cases that are detected; specificity (the true negative rate, TNR) is the proportion of negative cases that are excluded; precision (positive predictive value, PPV) is the proportion of predicted positives that are truly positive; and negative predictive value (NPV) is the proportion of predicted negatives that are truly negative (Altman & Bland, 1994, BMJ).

The key difference is the direction of conditioning. TPR and TNR have the true class as denominator and are intrinsic properties of the detector: if the threshold is unchanged, they do not change across populations or prevalences. PPV and NPV have the prediction as denominator and drift with prevalence; the same detector can differ several-fold in PPV between high-risk and general populations (Altman & Bland, 1994, BMJ). Confusing the two groups of quantities is a common metric misuse in the BCI literature (Sokolova & Lapalme, 2009, Inf Process Manag).

### Calculation Formulas

The four formulas are `TPR = TP/(TP+FN)`, `TNR = TN/(TN+FP)`, `PPV = TP/(TP+FP)`, and `NPV = TN/(TN+FN)`. The denominators of the first two are the true class sizes and those of the last two are the predicted class sizes; TPR and PPV are close only incidentally when classes are balanced and the threshold is 0.5.

The Bayesian relationship between PPV and prevalence π is `PPV = TPR·π / (TPR·π + (1−TNR)·(1−π))`. PPV increases monotonically with π: as π approaches 0, PPV approaches 0 regardless of how high TPR is; as π approaches 1, PPV approaches 1 regardless of how low TNR is. Taking (1−TNR) as the false positive rate, this formula is "posterior odds = prior odds × likelihood ratio," so PPV cannot be transported without prevalence (Fawcett, 2006, Pattern Recognit Lett).

### Ranges and Interpretation

All four metrics take values in \[0,1]; the miss rate = 1 − sensitivity, and the false positive rate (FPR) = 1 − specificity. Sweeping the threshold with FPR on the horizontal axis and TPR on the vertical axis yields the ROC curve; each point on the curve corresponds to a threshold rather than a model, so "90% sensitivity" cannot be located without its threshold (Fawcett, 2006, Pattern Recognit Lett).

Which metric should take priority in BCI depends on the cost structure. For a P300 speller, a missed detection merely costs an extra round of output, whereas a misselection outputs the wrong character and must be undone; in command-following detection for disorders of consciousness, misclassifying a non-responsive patient as able to follow commands can affect treatment and life-sustaining decisions, so the ethical consequences of a false positive far outweigh those of a false negative, and the threshold should favor high specificity.

### Effects of Class Imbalance

Imbalance changes only PPV and NPV, not TPR or TNR. For a detector with 90% sensitivity and 90% specificity applied to a population with 1% prevalence: of 10,000 people, 90 of the 100 true cases are detected and 990 of the 9,900 negatives are falsely flagged, giving a PPV of about 8.3%, with false positives about 11 times the true positives; the same detector applied to a population with 50% prevalence yields 90% (Sokolova & Lapalme, 2009, Inf Process Manag).

In BCI, under a 6×6 P300 speller matrix each character corresponds to only 2 of the 12 flashes, so targets account for about 1/6, and with larger matrices this can fall to 1/12 (Farwell & Donchin, 1988, EEG Clin Neurophysiol); the two motor imagery classes are roughly balanced; in long-term epilepsy recordings, seizure segments often account for less than 1% (no attachable public statistic was found within the present search scope; search scope: keyword searches on Crossref and Semantic Scholar). Reporting only accuracy then allows the majority class to dominate, so balanced accuracy, AUC, or class-wise metrics must be added (Jayaram & Barachant, 2018, J Neural Eng).

### Reporting Standards

Reports must include the decision threshold (when converting a continuous decoder to binary, a training-set quantile, the maximum Youden index point, or a cost-ratio-based threshold), the prevalence or class distribution, and confidence intervals—uncertainty for single-participant results based on a few dozen trials can reach ±10 percentage points; choosing the chance level or the majority-class proportion as baseline can reverse significance conclusions (Billinger et al., 2012, Towards Practical Brain-Computer Interfaces).

For multiclass problems, the reduction scheme must be declared: with one-vs-rest, sensitivity is column-normalized and precision is row-normalized, and one-vs-one results cannot be compared directly with these; macro averaging is sensitive to minority classes, whereas micro averaging is dominated by the majority class, and the two can differ by more than ten percentage points under imbalance—therefore the convention must be stated and class-wise results given first (Sokolova & Lapalme, 2009, Inf Process Manag).

### Representative Literature

Altman and Bland's BMJ Statistics Notes give the standard definitions of sensitivity, specificity, and predictive values, and make clear that the first two do not vary with prevalence while predictive values do (Altman & Bland, 1994, BMJ). Fawcett's introduction to ROC analysis organizes the TPR/FPR space, threshold sweeping, and area under the curve, and discusses the effect of class skew on precision–recall analysis (Fawcett, 2006, Pattern Recognit Lett).

Sokolova and Lapalme systematically review definitional differences between precision and recall in binary and multiclass settings, and macro/micro averaging conventions (Sokolova & Lapalme, 2009, Inf Process Manag). Farwell and Donchin's P300 speller established the 6×6 matrix and row/column flashing paradigm, which directly determines that target stimuli account for about 1/6 (Farwell & Donchin, 1988, EEG Clin Neurophysiol).

Billinger et al.'s guideline chapter discusses chance-level baselines, differences between offline and online analysis, statistical testing, and the lack of confidence intervals in small samples (Billinger et al., 2012, Towards Practical Brain-Computer Interfaces). Jayaram and Barachant's MOABB benchmark identifies data-partition leakage and inconsistent metric conventions in BCI evaluation (Jayaram & Barachant, 2018, J Neural Eng).

## F1 Score and ROC AUC

### Definitions

The F1 score is the harmonic mean of precision and recall. The harmonic mean is dominated by the smaller term, so if either precision or recall is near 0, F1 is near 0; F1 is high only when both are high. Its general form Fβ weights recall with parameter β: β>1 favors recall, β<1 favors precision, and β=1 is F1 (van Rijsbergen, 1979, Information Retrieval).

The ROC curve (receiver operating characteristic curve) plots the false positive rate (FPR) on the horizontal axis against the true positive rate (TPR, i.e., sensitivity) on the vertical axis, generated by sweeping the classifier's continuous output score as the threshold; AUC is the area under the curve and is equivalent to "the probability that a randomly chosen positive example has a higher score than a randomly chosen negative example," the Mann-Whitney U statistic (Hanley & McNeil, 1982, Radiology; Fawcett, 2006, Pattern Recognit Lett).

Their fundamental difference is the threshold: AUC integrates over the entire curve and evaluates the ranking ability of scores, independently of threshold; F1 requires first binarizing scores at a particular threshold to count TP, FP, and FN, so it evaluates only one operating point. The same ROC curve can correspond to many F1 values; F1 is undefined without a threshold.

### Calculation Formulas

Let TP, FP, FN, and TN denote true positives, false positives, false negatives, and true negatives; precision P = TP/(TP+FP) and recall R = TP/(TP+FN), so F1 = 2·P·R/(P+R) = 2TP/(2TP+FP+FN), with weighted form Fβ = (1+β²)·P·R/(β²·P+R). The second expression shows that neither numerator nor denominator contains TN, which is the starting point for the later discussion of imbalance.

AUC = ∫TPR d(FPR). For discrete computation, represent the curve by a sequence of (FPR, TPR) vertices and sum by the trapezoidal rule; when scores are tied, thresholds must be moved in groups, otherwise the area is overestimated. The equivalent pairwise comparison formula is AUC = \[Σ1(s\_i>s\_j) + 0.5·Σ1(s\_i=s\_j)]/(n₊·n₋), where s\_i ranges over positive scores and s\_j over negative scores.

When comparing two correlated ROC curves on the same sample, one cannot use an independent-samples test. DeLong et al. used the structure of the U statistic to give a covariance matrix estimator and a normal-approximation test without assuming a score distribution (DeLong et al., 1988, Biometrics).

### Ranges and Interpretation

Both F1 and AUC take values in \[0, 1]. An AUC of 0.5 corresponds to a random classifier with no discriminative power, below 0.5 indicates that score direction is systematically reversed, and 1.0 means a threshold exists that perfectly separates positives and negatives. In the literature, the bands 0.7–0.8 acceptable, 0.8–0.9 good, and >0.9 excellent are empirical conventions rather than statistical definitions, and do not account for sample size, class proportions, or task costs.

AUC has two known shortcomings. First, it is insensitive to extreme imbalance: the denominator of FPR is the total number of negatives, so when negatives are very numerous, a few misclassifications change FPR only slightly. Second, equal-weight integration over the whole curve dilutes differences useful only in a local interval—clinical screening is usable only over a high-specificity segment, and the remaining intervals can interfere with the judgment. Partial AUC (pAUC) was therefore proposed to integrate and normalize only over a prespecified FPR interval (McClish, 1989, Med Decis Making).

### Effects of Class Imbalance

F1 excludes TN, so it cannot reflect the performance of "correctly remaining silent most of the time." In brain–computer interfaces (BCIs), this is precisely a core advantage of asynchronous systems: a conservative classifier that almost never predicts a positive and a classifier that triggers falsely often can achieve similar F1 scores. In the P300 spelling paradigm, target stimuli account for only a small fraction of flash events (Farwell & Donchin, 1988, EEG Clin Neurophysiol); if F1 is computed per flash, correct rejections of the majority class barely count.

AUC is not directly affected by class proportions because TPR and FPR are each normalized within their class, but it can still be high when negative scores are only slightly lower overall than positive scores, producing the situation "high AUC yet poor F1 at a fixed threshold": ranking is acceptable, yet no threshold can both contain false alarms and preserve recall. In such cases, the precision–recall curve and its area should also be reported.

### Reporting Standards

Reporting F1 requires stating the threshold used and its selection basis (F1 maximization on a validation set, a fixed false-positive rate, or task costs), together with the component precision and recall values. Reporting only F1 conceals the direction of the trade-off: the same value can come from high precision with low recall or the reverse, and the two carry different consequences in BCI settings. If the threshold was swept on the test set, that F1 is an optimistically biased estimate and this must be declared.

Reporting AUC requires stating whether it is binary or multiclass; for multiclass, specify macro, micro, or one-vs-one averaging, which are not directly comparable. AUC should be accompanied by a confidence interval, using the DeLong method or bootstrap; cross-participant studies must also specify whether the resampling unit is the trial or the participant (DeLong et al., 1988, Biometrics). Whether data leakage exists must also be stated, including whether normalization used the full dataset and whether adjacent trials from the same participant were split across training and test sets. Benchmark comparisons can follow reproducible evaluation frameworks (Jayaram & Barachant, 2018, J Neural Eng), and the rationale for metric selection should be explained, because different metrics give different rankings for the same classifier (Sokolova & Lapalme, 2009, Inf Process Manag).

### Representative Literature

The formalization of the F-measure can be traced to van Rijsbergen's information retrieval monograph, which gave an effectiveness measure weighting recall by β, from which later F-measures evolved; the book is a textbook and has no DOI. The establishment of F1 as a fixed name in evaluation conventions is generally attributed to the Fourth Message Understanding Conference (MUC-4) metrics paper, after which it became the default metric of that evaluation series (Chinchor, 1992, MUC-4 Proceedings).

Fawcett's introduction systematically covers ROC construction, AUC calculation, and classifier comparison, and discusses interpretation under imbalance and cost sensitivity; it is the most cited introductory review on the subject (Fawcett, 2006, Pattern Recognit Lett). Hanley and McNeil give the probabilistic interpretation of AUC and a standard-error estimator under the binormal assumption (Hanley & McNeil, 1982, Radiology). DeLong et al. solved the problem of comparing correlated ROC curves, and their nonparametric covariance estimator remains a common implementation for AUC confidence intervals (DeLong et al., 1988, Biometrics). McClish proposed partial ROC curve analysis because full-curve integration is diluted by irrelevant intervals, and this is the standard source for pAUC (McClish, 1989, Med Decis Making). Sokolova and Lapalme systematically review common metrics for classification tasks, analyzing applicability conditions and failure modes item by item (Sokolova & Lapalme, 2009, Inf Process Manag).

## 关键文献与资料

| Section | In-text citation | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- | --- |
| Definitions; representative literature | (Brodersen et al., 2010, ICPR) | Brodersen K H, Ong C S, Stephan K E, et al., 2010, The Balanced Accuracy and Its Posterior Distribution | 2010 20th International Conference on Pattern Recognition (ICPR): 3121-3124 | 10.1109/ICPR.2010.764 | Original methodology paper (conference paper) | Gives the definition of balanced accuracy and a framework for estimating its posterior distribution/confidence interval, supporting "BA in binary classification equals the mean of TPR and TNR"; conference paper and does not address BCI reporting details |
| Definitions; calculation formulas; sensitivity, specificity, and precision; F1 score and ROC AUC | (Sokolova & Lapalme, 2009, Inf Process Manag) | Sokolova, M., & Lapalme, G., 2009, A systematic analysis of performance measures for classification tasks | Inf Process Manag 45(4): 427-437 | 10.1016/j.ipm.2009.03.002 | Review (methodological) | Synthesizes definitions and interrelations of accuracy, recall, F-measure, and macro/micro averaging, noting accuracy's limitations on imbalanced data; oriented to text classification, not specific to BCI |
| Reporting standards; representative literature; sensitivity, specificity, and precision; F1 score and ROC AUC | (Fawcett, 2006, Pattern Recognit Lett) | Fawcett, T., 2006, An introduction to ROC analysis | Pattern Recognit Lett 27(8): 861-874 | 10.1016/j.patrec.2005.10.010 | Review (methodological introduction) | Gives ROC/AUC definitions, probabilistic interpretation, and conditions of use, supporting "supplement accuracy with AUC under imbalance"; does not address EEG data characteristics |
| Ranges and interpretation; effects of class imbalance; representative literature | (Krusienski et al., 2006, J Neural Eng) | Krusienski D J, Sellers E W, Cabestaing F, et al., 2006, A comparison of classification techniques for the P300 Speller | J Neural Eng 3(4): 299-305 | 10.1088/1741-2560/3/4/007 | Original research (BCI methodological comparison) | Compares classifiers for flash-by-flash binary classification in a 6×6 character-matrix paradigm, supporting "target stimuli account for about 1/6"; the paper did not use balanced accuracy as its main reported metric |
| Reporting standards; representative literature; F1 score and ROC AUC; sensitivity, specificity, and precision | (Jayaram & Barachant, 2018, J Neural Eng) | Jayaram, V., & Barachant, A., 2018, MOABB: trustworthy algorithm benchmarking for BCIs | J Neural Eng 15(6): 066011 | 10.1088/1741-2552/aadea0 | Benchmark framework (original methodology paper) | Proposes a reproducible evaluation workflow across datasets and participants, supporting "number of folds and partitioning granularity must be stated"; based mainly on motor imagery and SSVEP datasets |
| Effects of class imbalance; representative literature | (Ali et al., 2024, R Soc Open Sci) | Ali E, Angelova M, Karmakar C, 2024, Epileptic seizure detection using CHB-MIT dataset: The overlooked perspectives | Royal Society Open Science 11(5) | 10.1098/rsos.230601 | Original research | Identifies three neglected issues—class imbalance in continuous EEG, cross-participant variability, and event-level evaluation—supporting "seizure segments account for a low proportion in epilepsy detection"; abstract only verified, full-text data tables not checked |
| Sensitivity, specificity, and precision | (Altman & Bland, 1994, BMJ) | Altman, D. G., Bland, J. M., 1994, Statistics Notes: Diagnostic tests 1: sensitivity and specificity | BMJ 308(6943):1552 | 10.1136/bmj.308.6943.1552 | Original methodology paper (statistics note) | Supports definitions of sensitivity/specificity and their invariance to prevalence; very short and does not develop multiclass reduction |
| Sensitivity, specificity, and precision; F1 score and ROC AUC | (Farwell & Donchin, 1988, EEG Clin Neurophysiol) | Farwell, L. A., & Donchin, E., 1988, Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials | EEG Clin Neurophysiol 70(6): 510–523 | 10.1016/0013-4694(88)90149-6 | Original experimental paper (origin of a BCI paradigm) | Supports the imbalanced structure in which target stimuli account for a low proportion in the P300 paradigm; abstract only verified, specific proportion values not obtained |
| Sensitivity, specificity, and precision | (Billinger et al., 2012, Towards Practical Brain-Computer Interfaces) | Billinger, M., Daly, I., Kaiser, V., et al., 2012, Is It Significant? Guidelines for Reporting BCI Performance | Towards Practical Brain-Computer Interfaces, Springer, pp 333-354 | 10.1007/978-3-642-29746-5\_17 | Book chapter/reporting standard | Supports requirements for baselines, statistical testing, and confidence intervals in BCI performance reporting; subscription required, only abstract and chapter structure verified |
| F1 score and ROC AUC | (van Rijsbergen, 1979, Information Retrieval) | van Rijsbergen, C. J., 1979, Information Retrieval (2nd ed.) | Butterworths, London | No DOI (ISBN bibliographic record) | Textbook | Supports the origin of the F-measure and its β-weighted form; Crossref has no DOI for this edition, only the bibliographic record was verified, and the text was not read |
| F1 score and ROC AUC | (Chinchor, 1992, MUC-4 Proceedings) | Chinchor, N., 1992, MUC-4 evaluation metrics | Proceedings of the 4th Conference on Message Understanding (MUC-4), 1992 | 10.3115/1072064.1072067 | Original methodology paper (evaluation specification) | Supports the origin of F1 as the default evaluation metric; conference paper without volume/issue/page numbers, bibliographic verification only |
| F1 score and ROC AUC | (Hanley & McNeil, 1982, Radiology) | Hanley, J. A., & McNeil, B. J., 1982, The meaning and use of the area under a receiver operating characteristic (ROC) curve | Radiology 143(1): 29–36 | 10.1148/radiology.143.1.7063747 | Original methodology paper | Supports the probabilistic interpretation of AUC and standard-error estimation; based on the binormal assumption |
| F1 score and ROC AUC | (DeLong et al., 1988, Biometrics) | DeLong, E. R., DeLong, D. M., & Clarke-Pearson, D. L., 1988, Comparing the areas under two or more correlated receiver operating characteristic curves: a nonparametric approach | Biometrics 44(3): 837 | 10.2307/2531595 | Original methodology paper | Supports nonparametric comparison and confidence intervals for correlated ROC curves; Crossref lists only the starting page 837, and the ending page was not verified |
| F1 score and ROC AUC | (McClish, 1989, Med Decis Making) | McClish, D. K., 1989, Analyzing a portion of the ROC curve | Med Decis Making 9(3): 190–195 | 10.1177/0272989X8900900307 | Original methodology paper | Supports the proposal of partial AUC (pAUC) and its normalization method; abstract only verified |

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-099 Interaction Efficiency and System Performance Metrics (ITR, Target Acquisition, Latency, Available Time)|C-099 Interaction Efficiency and System Performance Metrics (ITR, Target Acquisition, Latency, Available Time)]]: The discriminative performance on this page enters system-level evaluation after conversion through time and throughput; information transfer rate is built on the relationship between accuracy and time established here.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-100 Continuous Decoding Metrics (Correlation Coefficient, R2, RMSE)|C-100 Continuous Decoding Metrics (Correlation Coefficient, R2, RMSE)]]: Continuous decoding tasks do not use the metrics on this page; together the two pages form the "discrete vs. continuous" division of metrics.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-104 Communication Output Metrics (WER, CER, Correct Characters per Minute)|C-104 Communication Output Metrics (WER, CER, Correct Characters per Minute)]]: The final output quality of spelling and speech-decoding systems must be distinguished from the classification accuracy on this page—the latter is an intermediate stage and cannot be converted directly into communication rate.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Evaluation Metrics and Evidence Concepts/C-108 Clinical and User Outcome Metrics (MCID, ADL, Quality of Life)|C-108 Clinical and User Outcome Metrics (MCID, ADL, Quality of Life)]]: Metrics advance from "whether the model classifies accurately" to "whether the patient benefits," a layer of evidence judgment above this page.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]]: One of the typical BCI application scenarios for most metrics on this page, with roughly balanced binary classes—one of the few situations in which accuracy remains usable.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Clinical and Rehabilitation Foundations/C-085 Major Clinical Populations and Functional Impairments for BCI|C-085 Major Clinical Populations and Functional Impairments for BCI]]: For the specific uses and cost structures of this page's metrics in command-following detection for disorders of consciousness and in P300 spelling, see the evidence-level sections of that page.
