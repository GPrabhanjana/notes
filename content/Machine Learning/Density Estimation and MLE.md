---
description: "Maximum likelihood estimation worked through for a Gaussian mean and a discrete random variable, and why the maximum likelihood estimator is consistent."
modified: 2026-01-13
lastmod: 2026-12-10
tags: [machine-learning]
aliases: [Maximum Likelihood Examples, Categorical MLE, Gaussian MLE]
---

## Setting

Data ${\htmlData{tip=1}{\mathcal D}}=\{{\htmlData{tip=0}{\mathbf x_i}}\}_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}$ are drawn <abbr data-full="independent and identically distributed">i.i.d.</abbr> from an unknown density ${\htmlData{tip=4}{p_{\mathbf X}}}$, and the model is a family ${\htmlData{tip=6}{p_\theta}}$. Minimising the Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence ${\htmlData{tip=41}{D_{KL}}}({\htmlData{tip=4}{p_{\mathbf X}}}\Vert {\htmlData{tip=6}{p_\theta}})$ and replacing the expectation by an average over the data gives the **maximum likelihood estimate (<abbr data-full="maximum likelihood estimation">MLE</abbr>)**:

$$
{\htmlData{tip=8}{\hat\theta_{\text{MLE}}}}
=
\underset{{\htmlData{tip=5}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}}),
\qquad
{\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})=\frac1{\htmlData{tip=2}{N}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}\log {\htmlData{tip=6}{p_\theta}}({\htmlData{tip=0}{\mathbf x_i}})
$$

Below, the maximisation is carried out for two models.

**Does ${\htmlData{tip=8}{\hat\theta_{\text{MLE}}}}\to{\htmlData{tip=7}{\theta^*}}$?** The weak law of large numbers makes ${\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})$ converge to ${\htmlData{tip=129}{\mathbb E}}[\log {\htmlData{tip=6}{p_\theta}}({\htmlData{tip=22}{\mathbf X}})]$ for each fixed ${\htmlData{tip=5}{\theta}}$. The maximiser is chosen using the same data, so its convergence needs more: uniform convergence over ${\htmlData{tip=5}{\theta}}$, or regularity conditions on the model ([[Limit Theorems#Pointwise Is Not Enough|Pointwise Is Not Enough]]). Under such conditions the <abbr data-full="maximum likelihood estimation">MLE</abbr> is consistent.

---

## Examples of ML Estimation

### Gaussian Mean

**Model:** a Gaussian with unknown mean and identity covariance,

$$
{\htmlData{tip=6}{p_\theta}}({\htmlData{tip=21}{\mathbf v}})={\htmlData{tip=38}{\mathcal N}}({\htmlData{tip=21}{\mathbf v}};{\htmlData{tip=5}{\theta}},{\htmlData{tip=11}{I}}),
\qquad
{\htmlData{tip=21}{\mathbf v}},{\htmlData{tip=5}{\theta}}\in{\htmlData{tip=128}{\mathbb R}}^{\htmlData{tip=3}{d}}
$$

$$
{\htmlData{tip=6}{p_\theta}}({\htmlData{tip=21}{\mathbf v}})=\frac{1}{(2{\htmlData{tip=127}{\pi}})^{{\htmlData{tip=3}{d}}/2}\,|{\htmlData{tip=11}{I}}|^{1/2}}\exp\Big\{-\frac12({\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}})^{\htmlData{tip=124}{T}}{\htmlData{tip=11}{I}}^{-1}({\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}})\Big\}
$$

> [!proof]- Derivation (5 steps)
> **Step 1: log-density.** $|{\htmlData{tip=11}{I}}|=1$ and ${\htmlData{tip=11}{I}}^{-1}={\htmlData{tip=11}{I}}$, so
>
> $$
> \log {\htmlData{tip=6}{p_\theta}}({\htmlData{tip=21}{\mathbf v}})
> =
> -\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=127}{\pi}}-\frac12({\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}})^{\htmlData{tip=124}{T}}({\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}})
> =
> -\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=127}{\pi}}-\frac12\Vert{\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}}\Vert^2
> $$
>
> The $\log$ cancels the $\exp$, which leaves a quadratic in ${\htmlData{tip=5}{\theta}}$.
>
> **Step 2: average log-likelihood.**
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})
> =
> \frac1{\htmlData{tip=2}{N}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}\log {\htmlData{tip=6}{p_\theta}}({\htmlData{tip=10}{\mathbf v_i}})
> =
> -\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=127}{\pi}}-\frac{1}{2{\htmlData{tip=2}{N}}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}\Vert{\htmlData{tip=10}{\mathbf v_i}}-{\htmlData{tip=5}{\theta}}\Vert^2
> $$
>
> The first term, $-\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=127}{\pi}}$, does not depend on ${\htmlData{tip=5}{\theta}}$. Adding a constant does not move the maximum, so it can be dropped. What remains is $-\frac{1}{2{\htmlData{tip=2}{N}}}$ times the total squared distance, so maximising ${\htmlData{tip=9}{\ell}}$ is the same as **minimising** the total squared distance from ${\htmlData{tip=5}{\theta}}$ to the data:
>
> $$
> \underset{{\htmlData{tip=5}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})
> =
> \underset{{\htmlData{tip=5}{\theta}}}{\operatorname{argmin}}\ \sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}\Vert{\htmlData{tip=10}{\mathbf v_i}}-{\htmlData{tip=5}{\theta}}\Vert^2
> $$
>
> **Step 3: gradient.** Using $\nabla_{\htmlData{tip=5}{\theta}}\Vert{\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}}\Vert^2=-2({\htmlData{tip=21}{\mathbf v}}-{\htmlData{tip=5}{\theta}})$ ([[Matrix Calculus#Squared Distance|Squared Distance]]):
>
> $$
> \nabla_{\htmlData{tip=5}{\theta}}{\htmlData{tip=9}{\ell}}
> =
> -\frac{1}{2{\htmlData{tip=2}{N}}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}\big(-2({\htmlData{tip=10}{\mathbf v_i}}-{\htmlData{tip=5}{\theta}})\big)
> =
> \frac1{\htmlData{tip=2}{N}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}({\htmlData{tip=10}{\mathbf v_i}}-{\htmlData{tip=5}{\theta}})
> $$
>
> (The chain rule gives a minus sign, because ${\htmlData{tip=5}{\theta}}$ enters as $-{\htmlData{tip=5}{\theta}}$.)
>
> **Step 4: set to zero.**
>
> $$
> \sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}{\htmlData{tip=10}{\mathbf v_i}}-{\htmlData{tip=2}{N}}{\htmlData{tip=5}{\theta}}=0
> \implies
> \boxed{
> {\htmlData{tip=7}{\theta^*}}=\frac1{\htmlData{tip=2}{N}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}{\htmlData{tip=10}{\mathbf v_i}}
> }
> $$
>
> **Step 5: check it is a maximum.** Differentiating again, $\nabla^2_{\htmlData{tip=5}{\theta}}{\htmlData{tip=9}{\ell}}=-{\htmlData{tip=11}{I}}$, which is negative definite everywhere. So ${\htmlData{tip=9}{\ell}}$ is strictly concave and ${\htmlData{tip=7}{\theta^*}}$ is its unique global maximum ([[Matrix Calculus#Second-Order Check|Second-Order Check]]).

$$
\boxed{{\htmlData{tip=7}{\theta^*}}=\frac1{\htmlData{tip=2}{N}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}{\htmlData{tip=10}{\mathbf v_i}}}
$$

The maximum likelihood estimate of a Gaussian mean is the **sample mean**. By the weak law of large numbers (<abbr data-full="weak law of large numbers">WLLN</abbr>), it converges to the true mean as ${\htmlData{tip=2}{N}}\to\infty$. For the variance <abbr data-full="maximum likelihood estimation">MLE</abbr> too (and why it is biased), see [[Point Estimators#Normal|Normal]].

### Discrete Random Variable

**Setup:**

$$
{\htmlData{tip=1}{\mathcal D}}=\{{\htmlData{tip=12}{v_1}},\ldots,{\htmlData{tip=12}{v_N}}\}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=130}{\mathbb P}}_{\htmlData{tip=13}{V}},
\qquad
{\htmlData{tip=12}{v_i}}\in\{{\htmlData{tip=15}{a_1}},\ldots,{\htmlData{tip=15}{a_K}}\}\ \text{with probabilities}\ \{{\htmlData{tip=16}{p_1}},\ldots,{\htmlData{tip=16}{p_K}}\}
$$

i.e. ${\htmlData{tip=13}{V}}$ is categorical with ${\htmlData{tip=130}{\mathbb P}}({\htmlData{tip=13}{V}}={\htmlData{tip=15}{a_j}})={\htmlData{tip=16}{p_j}}$. **Parameters:** ${\htmlData{tip=5}{\theta}}=\{{\htmlData{tip=16}{p_1}},\ldots,{\htmlData{tip=16}{p_K}}\}$.

**Step 1: probability mass function (<abbr data-full="probability mass function">PMF</abbr>) as one formula.** To take logs and derivatives, the <abbr data-full="probability mass function">PMF</abbr> must be one formula in ${\htmlData{tip=5}{\theta}}$. Use the one-hot encoding ([[Discrete Distributions#Categorical|Categorical]]): ${\htmlData{tip=17}{\mathbf z_i}}\in\{0,1\}^{\htmlData{tip=14}{K}}$ has ${\htmlData{tip=18}{z_i^j}}=1$ exactly when ${\htmlData{tip=12}{v_i}}={\htmlData{tip=15}{a_j}}$. Then

$$
\boxed{
{\htmlData{tip=6}{p_\theta}}({\htmlData{tip=12}{v_i}})=\prod_{{\htmlData{tip=25}{j}}=1}^{\htmlData{tip=14}{{K}}}{\htmlData{tip=16}{p_j}}^{{\htmlData{tip=18}{z_i^j}}}
}
$$

The exponents select the right probability: every factor except the observed one is ${\htmlData{tip=16}{p_j}}^0=1$. Example (a die, ${\htmlData{tip=12}{v_i}}\in\{1,\ldots,6\}$): ${\htmlData{tip=12}{v_1}}=2$ gives ${\htmlData{tip=17}{\mathbf z_1}}=[0\ 1\ 0\ 0\ 0\ 0]$.

**Step 2: log-likelihood.** $\log$ turns the product into a sum and brings each exponent down:

$$
{\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})
=\frac1{\htmlData{tip=2}{N}}\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}\sum_{{\htmlData{tip=25}{j}}=1}^{\htmlData{tip=14}{{K}}}{\htmlData{tip=18}{z_i^j}}\log {\htmlData{tip=16}{p_j}}
=\sum_{{\htmlData{tip=25}{j}}=1}^{\htmlData{tip=14}{{K}}}\frac{{\htmlData{tip=19}{n_j}}}{{\htmlData{tip=2}{N}}}\log {\htmlData{tip=16}{p_j}},
\qquad
{\htmlData{tip=19}{n_j}}=\sum_{{\htmlData{tip=24}{i}}=1}^{\htmlData{tip=2}{{N}}}{\htmlData{tip=18}{z_i^j}}
$$

(swap the sums: adding one-hot vectors counts how often each value occurred).

**Step 3: add the constraints.** Without them, increasing any ${\htmlData{tip=16}{p_j}}$ increases ${\htmlData{tip=9}{\ell}}$, so the "maximum" would be ${\htmlData{tip=16}{p_j}}\to\infty$. ${\htmlData{tip=5}{\theta}}$ must be a valid <abbr data-full="probability mass function">PMF</abbr>:

$$
\underset{{\htmlData{tip=5}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})
\quad\text{subject to}\quad
0\leq {\htmlData{tip=16}{p_j}}\leq1,\quad\sum_{{\htmlData{tip=25}{j}}=1}^{\htmlData{tip=14}{{K}}}{\htmlData{tip=16}{p_j}}=1
$$

**Step 4: solve.** This is exactly the problem solved with a Lagrangian in [[Lagrange Multipliers#Worked Example: Probabilities from Counts|Worked Example: Probabilities from Counts]] (one multiplier for the sum, Karush–Kuhn–Tucker (<abbr data-full="Karush–Kuhn–Tucker">KKT</abbr>) multipliers for the bounds, which vanish). The result:

$$
\boxed{{\htmlData{tip=16}{p_j}}^*=\frac{{\htmlData{tip=19}{n_j}}}{{\htmlData{tip=2}{N}}}=\frac{\text{no. of times }{\htmlData{tip=15}{a_j}}\text{ has occurred}}{{\htmlData{tip=2}{N}}}}
$$

The maximum likelihood estimate for a discrete random variable (<abbr data-full="random variable">RV</abbr>) is the **relative frequency**.

**Cross-check without calculus.** With the empirical frequencies ${\htmlData{tip=20}{\hat p_j}}={\htmlData{tip=19}{n_j}}/{\htmlData{tip=2}{N}}$, the objective is ${\htmlData{tip=9}{\ell}}({\htmlData{tip=5}{\theta}})=\sum_{\htmlData{tip=25}{j}}{\htmlData{tip=20}{\hat p_j}}\log {\htmlData{tip=16}{p_j}}=-{\htmlData{tip=40}{H}}({\htmlData{tip=20}{\hat p}},{\htmlData{tip=6}{p_\theta}})$, a negative cross-entropy. By [[Entropy and KL Divergence#Gibbs' Inequality|Gibbs' Inequality]], cross-entropy is minimised exactly when ${\htmlData{tip=6}{p_\theta}}={\htmlData{tip=20}{\hat p}}$. This is <abbr data-full="Kullback–Leibler">KL</abbr> minimisation in its purest form: the model can match the empirical distribution exactly, so it does.

---

<a class="next-note" href="/machine-learning/risk-minimisation-and-bayes-classifier" data-no-popover="true">Next: Risk Minimisation and Bayes Classifier →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathbf x_i$ — $i$-th datapoint
- <span class="ndef" data-ndef="1"></span>$\mathcal D$ — Dataset
- <span class="ndef" data-ndef="2"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="3"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="4"></span>$p_{\mathbf X}$ — True density of the data
- <span class="ndef" data-ndef="5"></span>$\theta$ — Model parameters
- <span class="ndef" data-ndef="6"></span>$p_\theta$ — Model density
- <span class="ndef" data-ndef="7"></span>$\theta^*$ — Parameters minimising the KL divergence to the truth
- <span class="ndef" data-ndef="8"></span>$\hat\theta_{\text{MLE}}$ — Maximum likelihood estimate (MLE)
- <span class="ndef" data-ndef="9"></span>$\ell$ — Average log-likelihood, $\frac1N\sum_i\log p_\theta(\mathbf x_i)$
- <span class="ndef" data-ndef="10"></span>$\mathbf v_i$ — $i$-th datapoint in the Gaussian example
- <span class="ndef" data-ndef="11"></span>$I$ — Identity matrix. (Not the information content $I(A)$ of the running note.)
- <span class="ndef" data-ndef="12"></span>$v_i$ — $i$-th observation in the discrete example
- <span class="ndef" data-ndef="13"></span>$V$ — The discrete random variable (RV) in the example
- <span class="ndef" data-ndef="14"></span>$K$ — Number of values $V$ can take
- <span class="ndef" data-ndef="15"></span>$a_j$ — $j$-th value of $V$
- <span class="ndef" data-ndef="16"></span>$p_j$ — Probability of the $j$-th value
- <span class="ndef" data-ndef="17"></span>$\mathbf z_i$ — One-hot encoding of $v_i$
- <span class="ndef" data-ndef="18"></span>$z_i^j$ — $j$-th entry of the one-hot encoding of $v_i$
- <span class="ndef" data-ndef="19"></span>$n_j$ — Number of times $a_j$ occurs in $\mathcal D$
- <span class="ndef" data-ndef="20"></span>$\hat p$ — Empirical distribution: mass $\frac{n_j}{N}$ on each value
- <span class="ndef" data-ndef="21"></span>$\mathbf v$ — A point in $\mathbb R^d$ (the model's argument)
- <span class="ndef" data-ndef="22"></span>$\mathbf X$ — Random vector the data come from
- <span class="ndef" data-ndef="24"></span>$i$ — Index of a data point
- <span class="ndef" data-ndef="25"></span>$j$ — Index of a category
- <span class="ndef" data-ndef="38"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="40"></span>$H$ — Entropy $H(p_{\mathbf X})$; with two arguments, cross-entropy $H(p_{\mathbf X},p_\theta)$
- <span class="ndef" data-ndef="41"></span>$D_{KL}$ — Kullback–Leibler (KL) divergence
- <span class="ndef" data-ndef="124"></span>$T$ — Transpose
- <span class="ndef" data-ndef="127"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="128"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="129"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="130"></span>$\mathbb P$ — Probability measure

</div>
