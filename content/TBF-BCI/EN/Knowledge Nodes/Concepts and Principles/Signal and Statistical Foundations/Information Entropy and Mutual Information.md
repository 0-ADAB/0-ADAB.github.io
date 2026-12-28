---
publish: true
aliases:
  - Information entropy
  - Shannon entropy
  - Mutual information
  - MI
  - information entropy
title: Information Entropy and Mutual Information
description: Quantitative descriptions of uncertainty, conditional uncertainty, and statistical dependence of random variables in information theory, covering Shannon entropy, KL divergence, mutual information, finite-sample estimation, and BCI information transfer rate.
created: 2026-12-18T17:35:43.609Z
---

# Information Entropy and Mutual Information

> **One-sentence definition:** Information entropy quantifies the average amount of information of a random variable under a given probability distribution; mutual information (MI) quantifies the difference between the joint distribution of two random variables and their independent distribution, or the average reduction in uncertainty about one after observing the other (Shannon, 1948, Bell Syst. Tech. J.; Polyanskiy & Wu, 2016, MIT 6.441).

## Quick Understanding

When a BCI has four equally probable targets, before knowing which target the user wants to select, the uncertainty about the target is 2 bits. If the system output can identify the target accurately and uniquely, the target uncertainty is completely eliminated; if the output is unrelated to the true target, the mutual information is zero even if each output appears richly varied.

High entropy indicates that the random variable itself is relatively uncertain; it does not mean that it necessarily carries more information about the user's intention. White noise can have high entropy yet contain no task-label information. Mutual information concerns the statistical relationship between two specified random variables, so it is essential to specify "information between what and what."

The four-target example above is a mathematical illustration, not actual BCI performance. Information entropy differs from physical data bit width, the number of neurons, or the semantic value of communication (Polyanskiy & Wu, 2016, MIT 6.441; Thompson et al., 2013, Biomed. Eng. Online).

## Conceptual Definitions and Boundaries

| Concept | Object and meaning |
| --- | --- |
| Self-information | The degree of surprise of an event under a given probability model. |
| Shannon entropy | The average self-information of a discrete random variable. |
| Joint entropy | The uncertainty of the joint values of multiple random variables. |
| Conditional entropy | The average remaining uncertainty after another variable is obtained. |
| Mutual information | The statistical dependence of two variables; defined as the KL divergence of the joint distribution from the product of the marginal distributions. |
| KL divergence | The asymmetric difference between two probability distributions; not a distance satisfying the triangle inequality. |
| Differential entropy | The entropy of a continuous density; it varies with the coordinate scale and may be negative. |
| Entropy rate / mutual information rate | Information normalized by time steps or physical time for random sequences. |
| Channel capacity | The maximum achievable information rate under a specified channel and input constraints; not the MI of a fixed dataset. |

Basis: (Shannon, 1948, Bell Syst. Tech. J.; Polyanskiy & Wu, 2016, MIT 6.441).

This article centers on Shannon information theory. Sample entropy, approximate entropy, permutation entropy, and spectral entropy have independent definitions and applicability conditions and cannot be regarded as unconditional estimators of the same quantity merely because their names contain "entropy." Thermodynamic entropy is not the subject of this node. Specific mutual information estimation algorithms, neural coding experimental methods, and BCI performance evaluation procedures are maintained separately.

## Core Principles and Key Properties

### Self-Information and Discrete Shannon Entropy

Let the probability mass function of a discrete random variable $X$ be $p(x)=P(X=x)$. Using base 2 logarithms, the self-information is:

$$
s(x)=-\log_2 p(x),\qquad p(x)>0.
$$

Low-probability events have larger self-information when they occur; a certain event has zero self-information. Shannon entropy is defined as the expectation of self-information:

$$
H(X)=-\sum_x p(x)\log_2 p(x).
$$

The limit convention $0\log 0=0$ is adopted. Base 2 gives the unit bit, and the natural logarithm base gives the unit nat; $1$ nat equals $1/\ln2$ bits. For a finite discrete variable with $M$ possible values, $0\le H(X)\le \log_2 M$. A deterministic distribution attains the lower bound, and a uniform distribution attains the upper bound.

The entropy of a binary variable is written $h_2(q)=-q\log_2q-(1-q)\log_2(1-q)$, where $q$ is the probability of one of the outcomes. If $q=0.5$, the entropy is 1 bit; if $q=0.9$, it is about 0.469 bits. This difference comes from the probability distribution, not the code word length (Polyanskiy & Wu, 2016, MIT 6.441; University of Toronto, accessed 2026, CSC311 Information Theory).

### Joint Entropy, Conditional Entropy, and the Chain Rule

For discrete $X,Y$:

$$
H(X,Y)=-\sum_{x,y}p(x,y)\log_2 p(x,y),
$$

$$
H(Y\mid X)=-\sum_{x,y}p(x,y)\log_2p(y\mid x).
$$

Conditional entropy is the probability-weighted average of the entropies under each input condition; it is not obtained by directly adding the entropies under different conditions. Zero-probability conditions contribute nothing to the overall sum. From $p(x,y)=p(x)p(y\mid x)$ we obtain:

$$
H(X,Y)=H(X)+H(Y\mid X)=H(Y)+H(X\mid Y).
$$

In the finite discrete case, $0\le H(Y\mid X)\le H(Y)$, but for a particular rare condition $x$, $H(Y\mid X=x)$ may exceed the unconditional entropy. The average property must not be misread as meaning that any single observation necessarily reduces uncertainty (University of Toronto, accessed 2026, CSC311 Information Theory).

### KL Divergence and Mutual Information

For probability distributions $P,Q$ (with discrete mass functions $p,q$, respectively):

$$
D_{\mathrm{KL}}(P\Vert Q)=\sum_xp(x)\log_2\frac{p(x)}{q(x)}.
$$

If there exists $p(x)>0$ with $q(x)=0$, the divergence is positive infinity. KL divergence is non-negative and is zero only when the two distributions are identical (almost everywhere); it is generally asymmetric. The cross-entropy $H(P,Q)=-\sum_xp(x)\log_2q(x)$ satisfies $H(P,Q)=H(P)+D_{\mathrm{KL}}(P\Vert Q)$ under the corresponding finiteness conditions.

Mutual information is defined as:

$$
I(X;Y)=D_{\mathrm{KL}}(P_{XY}\Vert P_XP_Y)
=\sum_{x,y}p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}.
$$

When the terms are finite:

$$
I(X;Y)=H(Y)-H(Y\mid X)
=H(X)-H(X\mid Y)
=H(X)+H(Y)-H(X,Y).
$$

Therefore, mutual information is non-negative, symmetric, and zero if and only if the two random variables are independent. For finite discrete variables, $I(X;Y)\le\min(H(X),H(Y))$. If $Y$ is a deterministic function of $X$, then $H(Y\mid X)=0$ and $I(X;Y)=H(Y)$; it also equals $H(X)$ only under the corresponding one-to-one correspondence condition (Polyanskiy & Wu, 2016, MIT 6.441; Thompson et al., 2013, Biomed. Eng. Online).

Mutual information can capture nonlinear dependence, whereas Pearson correlation mainly describes linear second-order association. For example, let $X$ take −1, 0, 1 with equal probability and $Y=X^2$. Then $E[XY]=E[X^3]=0$, so the covariance is zero; but $Y$ is determined by $X$ and non-degenerate, and the mutual information is $H(Y)>0$. This is a mathematical counterexample, not a guarantee that any finite-sample MI estimator can identify such a relationship.

### Conditional Mutual Information, Redundancy, and the Data Processing Inequality

Conditional mutual information describes the average dependence given $Z$:

$$
I(X;Y\mid Z)=E_Z[D_{\mathrm{KL}}(P_{XY\mid Z}\Vert P_{X\mid Z}P_{Y\mid Z})].
$$

Under finite discrete conditions it equals $H(Y\mid Z)-H(Y\mid X,Z)$. The chain rule:

$$
I(Y;X_1,X_2)=I(Y;X_1)+I(Y;X_2\mid X_1).
$$

Therefore, the MI of multiple features cannot be simply summed. If two channels are completely duplicated, the second provides no additional information once the first is known; if the XOR of two independent uniform binary variables determines the target, the MI of each variable alone with the target is zero, whereas the two jointly can provide 1 bit. This shows that marginal screening may miss joint information. Conditional MI is not a causal effect in the general sense; choosing the wrong conditioning variable may also change the dependence relationship.

If $Y\to X\to Z$ forms a Markov chain, that is, $Z$ and $Y$ are conditionally independent given $X$, then the data processing inequality gives:

$$
I(Y;Z)\le I(Y;X).
$$

A fixed feature transformation $Z=g(X)$ cannot increase the total amount of information about the target $Y$, but it can make finite-sample decoding easier and reduce estimation variance. If the processor uses external data, historical state, or a language model, these inputs need to be included in the Markov assumption; performance changes brought by external priors cannot be regarded as an increase in the information of the neural signal itself (Polyanskiy & Wu, 2016, MIT 6.441).

### Continuous Variables, Differential Entropy, and the Gaussian Special Case

The differential entropy of a continuous density $p(x)$ is:

$$
h(X)=-\int p(x)\log_2p(x)dx.
$$

It may be negative. For example, for a uniform distribution on an interval of length $a$, $h(X)=\log_2a$ (relative to the chosen numerical coordinate). If $a=0.5$, the differential entropy is −1; changing the units also changes the differential entropy. Therefore, differential entropies of continuous EEG amplitudes in different units should not be directly compared as "absolute information content."

Continuous mutual information is still defined as the KL divergence of the joint probability measure from the product of the marginals; when the corresponding densities exist and the integrals are finite:

$$
I(X;Y)=\iint p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}dxdy.
$$

Under invertible, suitably regular coordinate transformations, the true MI is invariant; but practical discretization, rounding, and estimators may break this numerical invariance. Noiseless deterministic relationships between continuous variables sometimes lead to infinite MI, and finite discrete entropy upper bounds cannot be directly applied.

For scalar variables with a non-degenerate joint Gaussian distribution, let the correlation coefficient be $\rho$ with $\lvert\rho\rvert<1$:

$$
I(X;Y)=-\frac12\log_2(1-\rho^2).
$$

This relationship relies on the joint Gaussian assumption and is not a formula for converting the correlation coefficient of an arbitrary neural signal into MI. For the independent Gaussian additive noise model $Y=X+N$ with Gaussian input and variances $\sigma_X^2,\sigma_N^2>0$, we obtain:

$$
I(X;Y)=\frac12\log_2\left(1+\frac{\sigma_X^2}{\sigma_N^2}\right).
$$

This quantity is the information per single real channel use, not the BCI bit/s without specifying bandwidth, input constraints, and time (Polyanskiy & Wu, 2016, MIT 6.441).

### Amount of Information, Information Rate, and Channel Capacity

For a random sequence $X_1,\ldots,X_n$, if the limit exists, the entropy rate per step can be defined as:

$$
\mathcal H_X=\lim_{n\to\infty}\frac1nH(X_1,\ldots,X_n).
$$

The mutual information rate is similarly defined as $\lim_{n\to\infty}I(X_{1:n};Y_{1:n})/n$. The single-step mutual information is not in general equal to the mutual information rate of a temporally dependent sequence; correlated samples are not independent information units. Converting information per step into bit/s also requires specifying the actual time.

The capacity of a discrete memoryless channel is:

$$
C=\max_{p(x)}I(X;Y),
$$

which holds under the specified channel transition probabilities and input constraints, with unit bit/channel use. The MI under the actually used distribution differs from the capacity after optimizing the input distribution; task probabilities, interaction strategies, and actual time in BCI experiments also need to be specified (Shannon, 1948, Bell Syst. Tech. J.; Polyanskiy & Wu, 2016, MIT 6.441).

### Estimation Bias and Data Dependence

For discrete data, substituting the count frequencies $\hat p(x,y)=n_{xy}/n$ into the population definition gives the plug-in estimator. In finite samples, sparse cells and zero counts alter the expectation of nonlinear functions; the fact that empirical frequencies are unbiased under certain conditions does not justify asserting that entropy or MI are unbiased. In the typical setting of a fixed finite number of categories, independent sampling, and sufficient samples, the plug-in entropy has a downward bias; the plug-in MI of independent variables often has a positive finite-sample bias.

Paninski (2003, Neural Comput.) proved that misuse of certain discretization-based estimation techniques can cause severe distortion, and pointed out that commonly used bias corrections and confidence intervals remain unreliable in some data regimes. Binning, kernel density, nearest-neighbor, or model-based estimators for continuous variables each have their own applicability assumptions, and the true MI cannot be determined from the estimate itself. High-dimensional features, short recordings, temporal autocorrelation, overlapping trials, and nonstationarity may all exacerbate estimation problems.

## Relationship to Brain-Computer Interfaces

### Mutual Information from Task Intention to Decoded Output

Let $Y$ be the true target and $\hat Y$ be the decoded output. For confusion matrix counts $n_{ij}$, the empirical joint distribution is $n_{ij}/n$. The marginal distributions are determined by the row and column sums; substituting them into the definition of mutual information yields an estimate in bit/selection. Accuracy $A=\sum_i n_{ii}/n$ uses only the diagonal and cannot describe the full error structure.

The following is an idealized mathematical example with two equiprobable classes and symmetric errors: if $A=0.9$, the mutual information per selection is $1-h_2(0.1)\approx0.531$ bit. If each selection takes 2 s, then under memoryless and other corresponding conditions this corresponds to about 15.9 bit/min. If the system always outputs the same class, MI is 0; if it always swaps the two classes, accuracy is 0 but MI is 1 bit, because the output can still determine the original class. The latter case does not mean that an uncorrected interactive system is usable.

### Common ITR Formula and Its Conditions

For a stable discrete memoryless channel with $M\ge2$ equiprobable targets, a uniform per-class correctness rate $A$, and errors uniformly distributed among the other $M-1$ classes:

$$
B=\log_2 M+A\log_2A+
(1-A)\log_2\frac{1-A}{M-1}.
$$

$B$ is the number of bits per selection. If each complete selection takes $T$ seconds, then:

$$
\mathrm{ITR}=\frac{60B}{T}\quad\text{bit/min}.
$$

The above is a simplified form of mutual information for a specific symmetric channel model. If target priors are unequal, errors are concentrated in certain classes, rejection is present, control is continuous, there is dependence on history, or selection times differ, this formula cannot be used without explanation to represent the true information rate. $T$ should correspond to the actually defined selection cycle, and it should be made clear whether it includes the inter-stimulus interval, feedback, confirmation, and error correction (Thompson et al., 2013, Biomed. Eng. Online).

| BCI Stage | Object of Information | What Cannot Be Directly Inferred |
| --- | --- | --- |
| Neural coding | MI between stimulus/task and neural signals | Causal direction or the number of independent neural sources. |
| Feature selection | MI between features and task labels | All information in feature combinations or cross-session stability. |
| Decoded output | MI between targets and logical commands | The number of semantic tasks the user has successfully completed. |
| Interactive communication | Effective information transmission per unit time | Usability, error-correction burden, or clinical benefit to daily life. |

## Key Studies and Evidence

### Theory and Validation of Finite-Sample Information Estimation

Paninski (2003, Neural Comput.) studied nonparametric entropy and mutual information estimation, discussing consistency, the central limit theorem, and the bias caused by misuse of common estimators. The abstract notes that some common error bars may severely underestimate the true estimation uncertainty. This work supports cautious interpretation of MI values in high-dimensional, small-sample neural data; here only the abstract was verified, and specific simulation conditions and error bounds not obtained are not supplied.

### Applicability of BCI Communication Performance Metrics

Thompson, Blain-Moraes, and Huggins (2013, Biomed. Eng. Online) reviewed evaluation metrics for BCI-assisted communication from January 2005 to January 2012, distinguishing the first level, which converts neural signals into logical control outputs, from the second level, which converts logical control into semantic selections. Their Table 2 and related text analyze the differences among accuracy, confusion matrices, mutual information, and ITR, recommending conditional information throughput metrics for the first level and consideration of actual selection mechanisms for the second level.

This study is a review of evaluation methods, not a clinical trial of a particular speller. Its significance lies in clarifying evaluation levels, confusion structure, and time costs; it does not thereby provide a unified ITR threshold across systems.

## Applicability Limits and Uncertainties

- The random variables, probability distributions, logarithm base, and discretization or continuous-density definitions must be specified; a single waveform without a defined statistical model has no unique Shannon entropy value.
- Differential entropy and discrete entropy cannot be compared directly; changes in quantization precision, sampling frequency, and units may significantly affect estimates.
- MI is a symmetric dependence measure; it does not prove directionality, causality, or semantic understanding. Conditional MI also requires explaining the conditioning variables and the generative mechanism.
- Finite-sample bias may differ across estimators; null distributions, confidence intervals, or statistical independence assumptions from surrogate data cannot be interchanged unconditionally.
- If test labels are used to estimate MI during feature selection, information leakage occurs; adjacent overlapping windows may also violate evaluation independence.
- Traditional ITR depends on channel assumptions and actual time; hardware data throughput, theoretical channel capacity, or single-selection MI cannot replace real communication effectiveness.
- Independent estimation methods for cross-frequency information, neural entropy, and complexity must be evaluated according to their own definitions and research evidence; "high entropy" cannot be broadly interpreted as health, consciousness, or superior decoding.

Basis: (Polyanskiy & Wu, 2016, MIT 6.441; Paninski, 2003, Neural Comput.; Thompson et al., 2013, Biomed. Eng. Online).

## Related Nodes

Autocorrelation and cross-correlation, coherence: second-order statistical dependence; covariate shift and concept drift: probability distributions changing with domain and time; bias-variance trade-off: estimation error and finite samples. Formal node paths for topics such as information transfer rate, entropy estimation, and neural coding remain to be verified.

## References

| In-text Citation | Author/Institution, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| Shannon, 1948, Bell Syst. Tech. J. | Shannon CE. A Mathematical Theory of Communication | 27:379–423, 623–656 | https://doi.org/10.1002/j.1538-7305.1948.tb01338.x | Foundational theory paper; publication identity verified | Historical source of information theory; the DOI of the second part is https://doi.org/10.1002/j.1538-7305.1948.tb00917.x. |
| Polyanskiy & Wu, 2016, MIT 6.441 | Polyanskiy Y, Wu Y. Information Theory lecture notes | MIT OpenCourseWare, 2016, Ch. 1–5 | https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/ | University course; chapter directory verified, basic identities are standard mathematical formulations | Entropy, divergence, mutual information, data processing, Fano's inequality, and information rate; not a neuroscience study. |
| Paninski, 2003, Neural Comput. | Paninski L. Estimation of entropy and mutual information | 15(6):1191–1253 | https://doi.org/10.1162/089976603321780272 | Original statistical methods research; abstract verified | Finite-sample bias, estimator consistency, and confidence-interval issues. |
| Thompson et al., 2013, Biomed. Eng. Online | Thompson DE, Blain-Moraes S, Huggins JE. Performance assessment in brain-computer interface-based augmentative and alternative communication | 12:43 | https://doi.org/10.1186/1475-925X-12-43 | Review; relevant text and Table 2 verified | Distinction among MI, ITR, logical output, and semantic output. |
| University of Toronto, accessed 2026, CSC311 Information Theory | University of Toronto. Information Theory for Decision Trees | CSC311 Introduction to Machine Learning, online lecture notes | https://www.teach.cs.toronto.edu/~csc311notes/decision\_trees/dt\_infogain.html | University course; text verified | Discrete entropy, conditional entropy, chain rule, and basic properties of mutual information. |
