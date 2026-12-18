---
description: "Estimating a density without a model: counting points in a small region, Parzen windows, smooth Gaussian windows and the choice of width."
modified: 2026-01-17
lastmod: 2026-12-18
tags: [machine-learning]
aliases: [Non-Parametric, Nonparametric Density Estimation, Parzen Window, Parzen Windows, Parzen Window Estimate, Kernel Density Estimation, KDE, Nearest-Neighbour Density Estimate]
---

## Parametric and Non-Parametric

A **parametric** estimate fixes a form ${\htmlData{tip=9}{p_\theta}}$ (a Gaussian, a mixture of ${\htmlData{tip=23}{M}}$ Gaussians) and fits the finite set of parameters ${\htmlData{tip=8}{\theta}}$. If the form is wrong, no amount of data fixes it.

A **non-parametric** estimate assumes no form. It evaluates the density at a point ${\htmlData{tip=1}{\mathbf x}}$ directly from the datapoints near ${\htmlData{tip=1}{\mathbf x}}$.

---

## The Basic Estimate

Fix a point ${\htmlData{tip=1}{\mathbf x}}\in{\htmlData{tip=122}{\mathbb R}}^{\htmlData{tip=6}{d}}$ and a small region ${\htmlData{tip=10}{\mathcal R}}$ around it, with volume ${\htmlData{tip=11}{V}}$. Let ${\htmlData{tip=15}{N_{\mathcal R}}}$ of the ${\htmlData{tip=5}{N}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> datapoints fall in ${\htmlData{tip=10}{\mathcal R}}$. Then

$$
\boxed{
{\htmlData{tip=16}{\hat p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})=\frac{{\htmlData{tip=15}{N_{\mathcal R}}}}{{\htmlData{tip=5}{N}}\,{\htmlData{tip=11}{V}}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: probability of the region.** A point drawn from ${\htmlData{tip=7}{p_{\mathbf X}}}$ lands in ${\htmlData{tip=10}{\mathcal R}}$ with probability
>
> $$
> {\htmlData{tip=14}{P_{\mathcal R}}}=\int_{{\htmlData{tip=10}{\mathcal R}}}{\htmlData{tip=7}{p_{\mathbf X}}}({\htmlData{tip=13}{\mathbf x'}})\,{\htmlData{tip=119}{d}}{\htmlData{tip=13}{\mathbf x'}}
> $$
>
> **Step 2: estimate it by counting.** "Datapoint ${\htmlData{tip=3}{i}}$ lands in ${\htmlData{tip=10}{\mathcal R}}$" is a Bernoulli trial with success probability ${\htmlData{tip=14}{P_{\mathcal R}}}$, the same for every ${\htmlData{tip=3}{i}}$. The <abbr data-full="maximum likelihood estimation">MLE</abbr> of a Bernoulli probability is the relative frequency ([[Point Estimators#Bernoulli|Bernoulli]]), so ${\htmlData{tip=14}{P_{\mathcal R}}}\approx\frac{{\htmlData{tip=15}{N_{\mathcal R}}}}{{\htmlData{tip=5}{N}}}$.
>
> **Step 3: small region.** If ${\htmlData{tip=10}{\mathcal R}}$ is small enough that ${\htmlData{tip=7}{p_{\mathbf X}}}$ is nearly constant over it, the integral is that constant times the volume: ${\htmlData{tip=14}{P_{\mathcal R}}}\approx {\htmlData{tip=7}{p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=11}{V}}$. Equate with Step 2 and divide by ${\htmlData{tip=11}{V}}$.

A histogram is this estimate with fixed bins as the regions. The estimate here is a histogram in ${\htmlData{tip=6}{d}}$ dimensions, with the bin placed around the point of interest.

### Two Approximations Pulling Apart

The estimate made two approximations, and they want opposite things from ${\htmlData{tip=11}{V}}$:

1. **Counting (Step 2):** ${\htmlData{tip=15}{N_{\mathcal R}}}$ counts how many of the ${\htmlData{tip=5}{N}}$ independent trials succeed, so it is binomial ([[Discrete Distributions#Binomial|Binomial]]), with mean ${\htmlData{tip=5}{N}}{\htmlData{tip=14}{P_{\mathcal R}}}$ and variance ${\htmlData{tip=5}{N}}{\htmlData{tip=14}{P_{\mathcal R}}}(1-{\htmlData{tip=14}{P_{\mathcal R}}})$. Dividing by ${\htmlData{tip=5}{N}}$:
   $$
   {\htmlData{tip=123}{\mathbb E}}\Big[\frac{{\htmlData{tip=15}{N_{\mathcal R}}}}{{\htmlData{tip=5}{N}}}\Big]={\htmlData{tip=14}{P_{\mathcal R}}},
   \qquad
   {\htmlData{tip=24}{\operatorname{Var}}}\Big(\frac{{\htmlData{tip=15}{N_{\mathcal R}}}}{{\htmlData{tip=5}{N}}}\Big)=\frac{{\htmlData{tip=14}{P_{\mathcal R}}}(1-{\htmlData{tip=14}{P_{\mathcal R}}})}{{\htmlData{tip=5}{N}}}
   $$
   The frequency is right on average, and its spread shrinks as ${\htmlData{tip=5}{N}}$ grows. But it needs points in ${\htmlData{tip=10}{\mathcal R}}$ to say anything: a **large** ${\htmlData{tip=11}{V}}$ catches more of them.
2. **Constant density (Step 3):** accurate only when ${\htmlData{tip=10}{\mathcal R}}$ is **small**, so that ${\htmlData{tip=7}{p_{\mathbf X}}}$ barely changes across it. A large ${\htmlData{tip=11}{V}}$ averages the density over a wide area and blurs its shape.

With more data both can be satisfied: shrink ${\htmlData{tip=11}{V}}$ as ${\htmlData{tip=5}{N}}$ grows, but slowly enough that ${\htmlData{tip=10}{\mathcal R}}$ still holds many points. The standard conditions for ${\htmlData{tip=16}{\hat p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})\to {\htmlData{tip=7}{p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})$, stated here without proof, are: as ${\htmlData{tip=5}{N}}\to\infty$, ${\htmlData{tip=11}{V}}\to0$, ${\htmlData{tip=15}{N_{\mathcal R}}}\to\infty$ and ${\htmlData{tip=15}{N_{\mathcal R}}}/{\htmlData{tip=5}{N}}\to0$.

---

## Two Ways to Choose the Region

| Fix | Vary | Estimate | Method |
| --- | --- | --- | --- |
| the volume ${\htmlData{tip=11}{V}}$ | count ${\htmlData{tip=15}{N_{\mathcal R}}}$ | $\frac{{\htmlData{tip=15}{N_{\mathcal R}}}}{{\htmlData{tip=5}{N}}\,{\htmlData{tip=11}{V}}}$ | Parzen windows |
| the count ${\htmlData{tip=15}{N_{\mathcal R}}}$ | grow a ball around ${\htmlData{tip=1}{\mathbf x}}$ until it holds ${\htmlData{tip=15}{N_{\mathcal R}}}$ points, volume ${\htmlData{tip=12}{V(\mathbf x)}}$ | $\frac{{\htmlData{tip=15}{N_{\mathcal R}}}}{{\htmlData{tip=5}{N}}\,{\htmlData{tip=12}{V(\mathbf x)}}}$ | nearest-neighbour estimate |

The nearest-neighbour estimate adapts: where data are dense the ball stays small and the estimate detailed; where they are sparse the ball grows.

---

## Parzen Window Estimate

Let ${\htmlData{tip=10}{\mathcal R}}$ be the hypercube of side ${\htmlData{tip=17}{s}}$ centred at ${\htmlData{tip=1}{\mathbf x}}$, so ${\htmlData{tip=11}{V}}={\htmlData{tip=18}{s^d}}$. To count the points inside, define the **window function**

$$
{\htmlData{tip=19}{\varphi}}({\htmlData{tip=20}{\mathbf u}})=\begin{cases}1 & {\htmlData{tip=21}{\lVert\mathbf u\rVert_\infty}}\leq\frac12\\ 0 & \text{otherwise}\end{cases}
$$

${\htmlData{tip=21}{\lVert\mathbf u\rVert_\infty}}\leq\frac12$ means every coordinate of ${\htmlData{tip=20}{\mathbf u}}$ lies in $[-\frac12,\frac12]$: ${\htmlData{tip=19}{\varphi}}$ is the indicator of the unit cube centred at the origin. Shifting by ${\htmlData{tip=1}{\mathbf x}}$ and scaling by ${\htmlData{tip=17}{s}}$, ${\htmlData{tip=19}{\varphi}}\big(\frac{{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{s}}}\big)=1$ exactly when every coordinate of ${\htmlData{tip=2}{\mathbf x_i}}$ is within $\frac {\htmlData{tip=17}{s}}2$ of that of ${\htmlData{tip=1}{\mathbf x}}$, i.e. when ${\htmlData{tip=2}{\mathbf x_i}}$ lies in the cube of side ${\htmlData{tip=17}{s}}$ around ${\htmlData{tip=1}{\mathbf x}}$. Summing counts the points in ${\htmlData{tip=10}{\mathcal R}}$:

$$
{\htmlData{tip=15}{N_{\mathcal R}}}=\sum_{{\htmlData{tip=3}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=19}{\varphi}}\Big(\frac{{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{s}}}\Big)
$$

and substituting into the basic estimate:

$$
\boxed{
{\htmlData{tip=16}{\hat p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})=\frac{1}{{\htmlData{tip=5}{N}}\,{\htmlData{tip=18}{s^d}}}\sum_{{\htmlData{tip=3}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=19}{\varphi}}\Big(\frac{{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{s}}}\Big)
}
$$

### It Is a Density

${\htmlData{tip=16}{\hat p_{\mathbf X}}}\geq0$, and it integrates to 1 for any window ${\htmlData{tip=19}{\varphi}}\geq0$ with $\int{\htmlData{tip=19}{\varphi}}({\htmlData{tip=20}{\mathbf u}})\,{\htmlData{tip=119}{d}}{\htmlData{tip=20}{\mathbf u}}=1$ (the box qualifies: it is 1 on a cube of volume 1).

> [!proof]- Derivation (2 steps)
> **Step 1: one term.** Substitute ${\htmlData{tip=20}{\mathbf u}}=\frac{{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{s}}}$. Each of the ${\htmlData{tip=6}{d}}$ coordinates is scaled by $\frac1{\htmlData{tip=17}{s}}$, so ${\htmlData{tip=119}{d}}{\htmlData{tip=1}{\mathbf x}}={\htmlData{tip=18}{s^d}}\,{\htmlData{tip=119}{d}}{\htmlData{tip=20}{\mathbf u}}$:
>
> $$
> \int{\htmlData{tip=19}{\varphi}}\Big(\frac{{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{s}}}\Big){\htmlData{tip=119}{d}}{\htmlData{tip=1}{\mathbf x}}={\htmlData{tip=18}{s^d}}\int{\htmlData{tip=19}{\varphi}}({\htmlData{tip=20}{\mathbf u}})\,{\htmlData{tip=119}{d}}{\htmlData{tip=20}{\mathbf u}}={\htmlData{tip=18}{s^d}}
> $$
>
> **Step 2: the sum.** There are ${\htmlData{tip=5}{N}}$ terms, each integrating to ${\htmlData{tip=18}{s^d}}$:
>
> $$
> \int{\htmlData{tip=16}{\hat p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=119}{d}}{\htmlData{tip=1}{\mathbf x}}=\frac{1}{{\htmlData{tip=5}{N}}\,{\htmlData{tip=18}{s^d}}}\cdot {\htmlData{tip=5}{N}}\,{\htmlData{tip=18}{s^d}}=1
> $$

---

## Smooth Windows

With the box, ${\htmlData{tip=16}{\hat p_{\mathbf X}}}$ is a staircase: it jumps whenever a datapoint enters or leaves the cube as ${\htmlData{tip=1}{\mathbf x}}$ moves. The proof above used only ${\htmlData{tip=19}{\varphi}}\geq0$ and $\int{\htmlData{tip=19}{\varphi}}=1$, so any smooth bump with those properties can replace the box. The usual choice is the standard Gaussian:

$$
{\htmlData{tip=19}{\varphi}}({\htmlData{tip=20}{\mathbf u}})=(2{\htmlData{tip=121}{\pi}})^{-{\htmlData{tip=6}{d}}/2}\exp\!\Big(-\frac12\lVert{\htmlData{tip=20}{\mathbf u}}\rVert^2\Big)
$$

Each datapoint now counts with a weight that falls off smoothly with its distance from ${\htmlData{tip=1}{\mathbf x}}$, instead of 1 inside the cube and 0 outside. Substituting, the estimate becomes

$$
\boxed{
{\htmlData{tip=16}{\hat p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})=\frac1{\htmlData{tip=5}{N}}\sum_{{\htmlData{tip=3}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=36}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=17}{s}}^2{\htmlData{tip=22}{I_d}})
}
$$

> [!proof]- Derivation
> $\frac{1}{{\htmlData{tip=18}{s^d}}}{\htmlData{tip=19}{\varphi}}\big(\frac{{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{s}}}\big)=(2{\htmlData{tip=121}{\pi}} {\htmlData{tip=17}{s}}^2)^{-{\htmlData{tip=6}{d}}/2}\exp\!\Big(-\frac{\lVert{\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\mathbf x_i}}\rVert^2}{2{\htmlData{tip=17}{s}}^2}\Big)$, which is the Gaussian density with mean ${\htmlData{tip=2}{\mathbf x_i}}$ and covariance ${\htmlData{tip=17}{s}}^2{\htmlData{tip=22}{I_d}}$ ($\lvert {\htmlData{tip=17}{s}}^2{\htmlData{tip=22}{I_d}}\rvert={\htmlData{tip=17}{s}}^{2{\htmlData{tip=6}{d}}}$). The prefactor $\frac{1}{{\htmlData{tip=5}{N}}\,{\htmlData{tip=18}{s^d}}}$ of the Parzen estimate leaves $\frac1{\htmlData{tip=5}{N}}$.

### Not a GMM

The smooth estimate is a mixture of Gaussians, but not a fitted one:

| | Gaussian mixture model (<abbr data-full="Gaussian mixture model">GMM</abbr>) | Parzen estimate, Gaussian window |
| --- | --- | --- |
| Components | ${\htmlData{tip=23}{M}}$, usually far fewer than ${\htmlData{tip=5}{N}}$ | ${\htmlData{tip=5}{N}}$, one per datapoint |
| Centres | learned means | the datapoints themselves |
| Weights | learned | all $\frac1{\htmlData{tip=5}{N}}$ |
| Covariances | learned, any shape | all ${\htmlData{tip=17}{s}}^2{\htmlData{tip=22}{I_d}}$ |
| Fitting | <abbr data-full="expectation–maximisation">EM</abbr>, iterative | none: only ${\htmlData{tip=17}{s}}$ is chosen |

### The Width

${\htmlData{tip=17}{s}}$ is the one choice left, and it sets the trade-off from [[#Two Approximations Pulling Apart|Two Approximations Pulling Apart]]:

- **${\htmlData{tip=17}{s}}$ too small:** each bump is a narrow spike, and the estimate shows every datapoint rather than the density.
- **${\htmlData{tip=17}{s}}$ too large:** the bumps merge and blur the modes together.

![[Parzen Windows.svg]]
*40 points (ticks) from a two-peaked density (dashed). The box window gives a staircase; a narrow Gaussian window a spike at every point; a moderate one recovers both peaks.*

Every estimate built from the points near ${\htmlData{tip=1}{\mathbf x}}$ inherits the [[Curse of Dimensionality]]: in high dimensions a cube that holds a useful fraction of the data is no longer small, so the data needed grow exponentially with ${\htmlData{tip=6}{d}}$.


<div class="notation-defs">

- <span class="ndef" data-ndef="1"></span>$\mathbf x$ — The point where the density is estimated
- <span class="ndef" data-ndef="2"></span>$\mathbf x_i$ — $i$-th datapoint
- <span class="ndef" data-ndef="3"></span>$i$ — Index of a datapoint
- <span class="ndef" data-ndef="5"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="6"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="7"></span>$p_{\mathbf X}$ — True density of the data
- <span class="ndef" data-ndef="8"></span>$\theta$ — Parameters of a parametric model
- <span class="ndef" data-ndef="9"></span>$p_\theta$ — Parametric model density
- <span class="ndef" data-ndef="10"></span>$\mathcal R$ — A small region around $\mathbf x$
- <span class="ndef" data-ndef="11"></span>$V$ — Volume of $\mathcal R$
- <span class="ndef" data-ndef="12"></span>$V(\mathbf x)$ — Volume of the smallest ball around $\mathbf x$ holding $N_{\mathcal R}$ points
- <span class="ndef" data-ndef="13"></span>$\mathbf x'$ — Integration variable over $\mathcal R$
- <span class="ndef" data-ndef="14"></span>$P_{\mathcal R}$ — Probability that a point lands in $\mathcal R$
- <span class="ndef" data-ndef="15"></span>$N_{\mathcal R}$ — Number of datapoints in $\mathcal R$
- <span class="ndef" data-ndef="16"></span>$\hat p_{\mathbf X}$ — Non-parametric estimate of $p_{\mathbf X}$
- <span class="ndef" data-ndef="17"></span>$s$ — Side of the Parzen hypercube; the window width
- <span class="ndef" data-ndef="18"></span>$s^d$ — Volume of the Parzen hypercube
- <span class="ndef" data-ndef="19"></span>$\varphi$ — Window function
- <span class="ndef" data-ndef="20"></span>$\mathbf u$ — Argument of the window function
- <span class="ndef" data-ndef="21"></span>$\lVert\mathbf u\rVert_\infty$ — Largest absolute coordinate of $\mathbf u$
- <span class="ndef" data-ndef="22"></span>$I_d$ — $d\times d$ identity matrix
- <span class="ndef" data-ndef="23"></span>$M$ — Number of components of a Gaussian mixture model (GMM)
- <span class="ndef" data-ndef="24"></span>$\operatorname{Var}$ — Variance
- <span class="ndef" data-ndef="36"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="119"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="121"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="122"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="123"></span>$\mathbb E$ — Expectation

</div>
