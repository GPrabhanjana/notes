---
description: "Why high dimensions break density estimation: cells and parameters grow exponentially, all points become far apart, and structural assumptions are the way out."
modified: 2026-01-19
lastmod: 2026-12-10
tags: [machine-learning]
aliases: []
---

## The Question

Two facts seem to solve classification completely:

- **Gaussian mixture models (<abbr data-full="Gaussian mixture models">GMMs</abbr>)**, ${\htmlData{tip=13}{p_\theta}}({\htmlData{tip=18}{\mathbf x}})=\sum_{{\htmlData{tip=86}{j}}=1}^{\htmlData{tip=7}{{M}}}{\htmlData{tip=8}{\alpha_j}}\,{\htmlData{tip=35}{\mathcal N}}({\htmlData{tip=18}{\mathbf x}};{\htmlData{tip=9}{\boldsymbol\mu_j}},{\htmlData{tip=10}{\Sigma_j}})$, are **universal density approximators**: with enough components they can approximate any continuous density.
- The **Bayes classifier**, ${\htmlData{tip=14}{h_B}}({\htmlData{tip=18}{\mathbf x}})=\operatorname{argmax}_{\htmlData{tip=15}{k}}\,{\htmlData{tip=125}{\mathbb P}}({\htmlData{tip=16}{Y}}={\htmlData{tip=15}{k}})\,{\htmlData{tip=13}{p}}_{{\htmlData{tip=17}{\mathbf X}}\mid {\htmlData{tip=16}{Y}}={\htmlData{tip=15}{k}}}({\htmlData{tip=18}{\mathbf x}})$, built from the true densities, has the lowest possible error ([[Risk Minimisation and Bayes Classifier#Bayes Optimal Predictors|Bayes Optimal Predictors]]).

So why not estimate each class-conditional density ${\htmlData{tip=13}{p}}_{{\htmlData{tip=17}{\mathbf X}}\mid {\htmlData{tip=16}{Y}}={\htmlData{tip=15}{k}}}$ with a <abbr data-full="Gaussian mixture model">GMM</abbr>, plug the estimates into the Bayes classifier, and stop?

**Answer:** in high dimensions, estimating a density well needs an amount of data (and of model) that grows **exponentially** with ${\htmlData{tip=0}{d}}$. This is the **curse of dimensionality**.

---

## Counting Cells

Think of the crudest density estimator, a histogram. Split each of the ${\htmlData{tip=0}{d}}$ axes into ${\htmlData{tip=1}{b}}$ bins:

$$
\#\text{cells}={\htmlData{tip=1}{b}}^{\htmlData{tip=0}{d}}
$$

To estimate the probability of each cell, every cell needs at least a few samples.

| ${\htmlData{tip=0}{d}}$                        | ${\htmlData{tip=1}{b}}=10$ bins per axis |
| -------------------------- | -------------------- |
| 1                          | $10$                 |
| 3                          | $10^3$               |
| 100 (a $10\times10$ image) | $10^{100}$           |

Real datasets have around $10^4$ to $10^9$ points. In high dimensions almost every cell is empty, and the estimate is zero almost everywhere.

A <abbr data-full="Gaussian mixture model">GMM</abbr> with narrow components is a smooth histogram, so the same counting applies. To be universal it may need a number of components that grows exponentially with ${\htmlData{tip=0}{d}}$, and enough data to place each one.

---

## Counting Parameters

Even a single full-covariance Gaussian in ${\htmlData{tip=123}{\mathbb R}}^{\htmlData{tip=0}{d}}$ has

$$
\underbrace{{\htmlData{tip=120}{d}}}_{{\htmlData{tip=11}{\boldsymbol\mu}}}+\underbrace{\tfrac{{\htmlData{tip=0}{d}}({\htmlData{tip=0}{d}}+1)}{2}}_{{\htmlData{tip=12}{\Sigma}}\text{ (symmetric)}}
$$

parameters. A <abbr data-full="Gaussian mixture model">GMM</abbr> with ${\htmlData{tip=7}{M}}$ components has

$$
{\htmlData{tip=7}{M}}\Big({\htmlData{tip=0}{d}}+\tfrac{{\htmlData{tip=0}{d}}({\htmlData{tip=0}{d}}+1)}{2}\Big)+({\htmlData{tip=7}{M}}-1)
$$

> [!proof]- Counting, step by step
> **Mean ${\htmlData{tip=11}{\boldsymbol\mu}}$:** one number per coordinate, so ${\htmlData{tip=0}{d}}$.
>
> **Covariance ${\htmlData{tip=12}{\Sigma}}$:** a ${\htmlData{tip=0}{d}}\times {\htmlData{tip=0}{d}}$ matrix has ${\htmlData{tip=0}{d}}^2$ entries, but it is symmetric (${\htmlData{tip=10}{\Sigma_{kl}}}={\htmlData{tip=10}{\Sigma_{lk}}}$), so only the diagonal and one triangle are free:
>
> $$
> \underbrace{{\htmlData{tip=120}{d}}}_{\text{diagonal}}+\underbrace{\frac{{\htmlData{tip=0}{d}}^2-{\htmlData{tip=0}{d}}}{2}}_{\text{one triangle}}=\frac{2{\htmlData{tip=0}{d}}+{\htmlData{tip=0}{d}}^2-{\htmlData{tip=0}{d}}}{2}=\frac{{\htmlData{tip=0}{d}}({\htmlData{tip=0}{d}}+1)}{2}
> $$
>
> **Weights ${\htmlData{tip=8}{\alpha_1}},\ldots,{\htmlData{tip=8}{\alpha_M}}$:** ${\htmlData{tip=7}{M}}$ numbers, but they must sum to 1, so the last one is fixed by the others. That leaves ${\htmlData{tip=7}{M}}-1$ free.
>
> **Total:** ${\htmlData{tip=7}{M}}$ components, each with a mean and a covariance, plus the weights.

**Example:** $28\times28$ greyscale images (${\htmlData{tip=0}{d}}=784$) with ${\htmlData{tip=7}{M}}=10$ components:

$$
\frac{{\htmlData{tip=0}{d}}({\htmlData{tip=0}{d}}+1)}{2}=\frac{784\times785}{2}=307{,}720,
\qquad
10\,(784+307{,}720)+9=3{,}085{,}049\ \text{parameters}
$$

That is from only 10 components, which is far too few to be "universal" in 784 dimensions.

---

## Geometry: Everything Is Far Away

**Volume concentrates in the shell.** The fraction of the unit ball's volume lying in the outer shell of thickness ${\htmlData{tip=2}{\varepsilon}}$ is

$$
\boxed{1-(1-{\htmlData{tip=2}{\varepsilon}})^{\htmlData{tip=0}{d}}\ \xrightarrow{\ {\htmlData{tip=0}{d}}\to\infty\ }\ 1}
$$

> [!proof]- Derivation
> **Step 1: volume scales like ${\htmlData{tip=3}{r}}^{\htmlData{tip=0}{d}}$.** Scaling a shape by ${\htmlData{tip=3}{r}}$ in each of ${\htmlData{tip=0}{d}}$ directions multiplies its volume by ${\htmlData{tip=3}{r}}^{\htmlData{tip=0}{d}}$. So a ball of radius ${\htmlData{tip=3}{r}}$ has volume ${\htmlData{tip=4}{c_d}}\,{\htmlData{tip=3}{r}}^{\htmlData{tip=0}{d}}$, for a constant ${\htmlData{tip=4}{c_d}}$ that depends only on ${\htmlData{tip=0}{d}}$.
>
> **Step 2: the inner ball.** Removing the shell leaves a ball of radius $1-{\htmlData{tip=2}{\varepsilon}}$. Its share of the unit ball's volume is
>
> $$
> \frac{{\htmlData{tip=4}{c_d}}(1-{\htmlData{tip=2}{\varepsilon}})^{\htmlData{tip=0}{d}}}{{\htmlData{tip=4}{c_d}}\cdot1^{\htmlData{tip=0}{d}}}=(1-{\htmlData{tip=2}{\varepsilon}})^{\htmlData{tip=0}{d}}
> $$
>
> **Step 3: the shell is the rest:** $1-(1-{\htmlData{tip=2}{\varepsilon}})^{\htmlData{tip=0}{d}}$.
>
> **Step 4: the limit.** $0<1-{\htmlData{tip=2}{\varepsilon}}<1$, and a number below 1 raised to a growing power goes to 0. So the shell's share goes to 1.

**Example:** ${\htmlData{tip=2}{\varepsilon}}=0.01$, ${\htmlData{tip=0}{d}}=1000$. Using $\ln(1-{\htmlData{tip=2}{\varepsilon}})\approx-{\htmlData{tip=2}{\varepsilon}}$ for small ${\htmlData{tip=2}{\varepsilon}}$:

$$
0.99^{1000}={\htmlData{tip=121}{e}}^{1000\ln0.99}\approx {\htmlData{tip=121}{e}}^{1000\times(-0.01)}={\htmlData{tip=121}{e}}^{-10}\approx0.000045
$$

so the shell holds about $1-0.000045=99.995\%$ of the volume. Almost all the volume is in a thin skin near the boundary.

**Neighbourhoods are empty.** To capture a fraction ${\htmlData{tip=5}{f}}$ of data spread uniformly over the unit cube, a smaller cube needs side length

$$
\boxed{{\htmlData{tip=6}{s}}={\htmlData{tip=5}{f}}^{1/{\htmlData{tip=0}{d}}}}
$$

> [!proof]- Derivation
> A cube of side ${\htmlData{tip=6}{s}}$ in ${\htmlData{tip=0}{d}}$ dimensions has volume ${\htmlData{tip=6}{s}}^{\htmlData{tip=0}{d}}$. For uniform data, the fraction captured equals the fraction of volume, so ${\htmlData{tip=6}{s}}^{\htmlData{tip=0}{d}}={\htmlData{tip=5}{f}}$. Take the ${\htmlData{tip=0}{d}}$-th root of both sides: ${\htmlData{tip=6}{s}}={\htmlData{tip=5}{f}}^{1/{\htmlData{tip=0}{d}}}$.

**Example:** to capture $1\%$ of the data in ${\htmlData{tip=0}{d}}=100$:

$$
{\htmlData{tip=6}{s}}=0.01^{1/100}={\htmlData{tip=121}{e}}^{\frac{\ln0.01}{100}}={\htmlData{tip=121}{e}}^{-0.046}\approx0.955
$$

The "small" cube must span $95.5\%$ of the range along every axis. A "local" neighbourhood is no longer local.

So density estimates that rely on nearby samples (histograms, narrow Gaussian bumps) have almost nothing nearby to rely on.

---

## The Way Out: Structure

Real high-dimensional data are **not** spread over all of ${\htmlData{tip=123}{\mathbb R}}^{\htmlData{tip=0}{d}}$. Natural images occupy a tiny, highly structured region: pixels are strongly correlated, and most random pixel arrays are noise. The data concentrate near a much lower-dimensional set.

This motivates **latent variable models**: explain each ${\htmlData{tip=18}{\mathbf x}}\in{\htmlData{tip=123}{\mathbb R}}^{\htmlData{tip=0}{d}}$ with a hidden ${\htmlData{tip=19}{\mathbf z}}\in{\htmlData{tip=123}{\mathbb R}}^{\htmlData{tip=20}{m}}$, ${\htmlData{tip=20}{m}}<{\htmlData{tip=0}{d}}$. If a few latent factors generate the data, the problem lives in ${\htmlData{tip=20}{m}}$ dimensions rather than ${\htmlData{tip=0}{d}}$.

---

<a class="next-note" href="/machine-learning/mixture-models-and-em" data-no-popover="true">Next: Mixture Models and EM →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$d$ — Dimension of the feature space
- <span class="ndef" data-ndef="1"></span>$b$ — Number of bins per axis
- <span class="ndef" data-ndef="2"></span>$\varepsilon$ — Thickness of the outer shell, as a fraction of the radius
- <span class="ndef" data-ndef="3"></span>$r$ — Radius of a ball
- <span class="ndef" data-ndef="4"></span>$c_d$ — Volume of the unit ball in $\mathbb R^d$
- <span class="ndef" data-ndef="5"></span>$f$ — Fraction of the data a neighbourhood should hold
- <span class="ndef" data-ndef="6"></span>$s$ — Side of a sub-cube holding a fraction $f$
- <span class="ndef" data-ndef="7"></span>$M$ — Number of mixture components
- <span class="ndef" data-ndef="8"></span>$\alpha_j$ — Weight of the $j$-th component
- <span class="ndef" data-ndef="9"></span>$\boldsymbol\mu_j$ — Mean of the $j$-th component
- <span class="ndef" data-ndef="10"></span>$\Sigma_j$ — Covariance of the $j$-th component
- <span class="ndef" data-ndef="11"></span>$\boldsymbol\mu$ — A mean vector
- <span class="ndef" data-ndef="12"></span>$\Sigma$ — A covariance matrix
- <span class="ndef" data-ndef="13"></span>$p_\theta$ — Model density
- <span class="ndef" data-ndef="14"></span>$h_B$ — Bayes classifier
- <span class="ndef" data-ndef="15"></span>$k$ — A class label
- <span class="ndef" data-ndef="16"></span>$Y$ — The class label as a random variable
- <span class="ndef" data-ndef="17"></span>$\mathbf X$ — Random feature vector
- <span class="ndef" data-ndef="18"></span>$\mathbf x$ — A feature vector
- <span class="ndef" data-ndef="19"></span>$\mathbf z$ — Latent vector
- <span class="ndef" data-ndef="20"></span>$m$ — Dimension of the latent space, $m<d$
- <span class="ndef" data-ndef="35"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="86"></span>$j$ — Index of a mixture component
- <span class="ndef" data-ndef="120"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="121"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="123"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="125"></span>$\mathbb P$ — Probability measure

</div>
