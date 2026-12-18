---
description: "Parameters as random variables: prior, posterior and the MAP estimate, conjugate priors, and the Beta prior for a coin with its MAP derivation."
modified: 2026-01-16
lastmod: 2026-12-18
tags: [machine-learning]
aliases: [MAP, MAP Estimate, Maximum A Posteriori, Maximum A Posteriori Estimate, Bayesian Estimation, Bayesian Methods for Density Estimation, Conjugate Prior, Prior, Posterior]
---

## Why a Prior

The maximum likelihood estimate (<abbr data-full="maximum likelihood estimation">MLE</abbr>) treats the parameters ${\htmlData{tip=0}{\theta}}$ as a fixed, unknown number and lets the data alone decide:

$$
{\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}=\underset{{\htmlData{tip=0}{\theta}}}{\operatorname{argmax}}\ \sum_{{\htmlData{tip=5}{i}}=1}^{\htmlData{tip=2}{{N}}}\log {\htmlData{tip=7}{p(x_i\mid\theta)}}
$$

With few datapoints this can be far off. For a coin with ${\htmlData{tip=4}{x_i}}\in\{0,1\}$, the <abbr data-full="maximum likelihood estimation">MLE</abbr> is the fraction of ones ([[Point Estimators#Bernoulli|Bernoulli]]). Four tosses ${\htmlData{tip=1}{\mathcal D}}=\{1,1,1,0\}$ give

$$
{\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}=\frac{3}{4}
$$

If coins are known to be close to fair, $\frac34$ is not a good estimate: the true value is probably near $\frac12$. (How to measure "better", and how to bound the error, is the subject of bias, variance and mean squared error in [[Point Estimators#Bias, Variance and MSE|Bias, Variance and MSE]].)

**Bayesian estimation** brings in that prior knowledge about the parameters.

---

## Parameters as Random Variables

Treat ${\htmlData{tip=0}{\theta}}$ as a random variable with a density ${\htmlData{tip=8}{p(\theta)}}$, the **prior**. It encodes the belief about ${\htmlData{tip=0}{\theta}}$ before any data are seen. Its randomness comes from a different random experiment from the one that generates the data: one draw picks the coin, then the tosses are made with that coin.

The data are drawn from the model given ${\htmlData{tip=0}{\theta}}$, <abbr data-full="independent and identically distributed">i.i.d.</abbr> as before:

$$
{\htmlData{tip=0}{\theta}}\sim {\htmlData{tip=8}{p(\theta)}},
\qquad
{\htmlData{tip=4}{x_1}},\ldots,{\htmlData{tip=4}{x_N}}\mid{\htmlData{tip=0}{\theta}}\ \overset{\text{i.i.d.}}{\sim}\ {\htmlData{tip=6}{p(x\mid\theta)}}
$$

After seeing the data, the belief about ${\htmlData{tip=0}{\theta}}$ is the **posterior**:

$$
\boxed{
{\htmlData{tip=9}{p(\theta\mid\mathcal D)}}=\frac{{\htmlData{tip=10}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=8}{p(\theta)}}}{{\htmlData{tip=12}{p(\mathcal D)}}}\ \propto\ {\htmlData{tip=10}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=8}{p(\theta)}},
\qquad
{\htmlData{tip=10}{p(\mathcal D\mid\theta)}}=\prod_{{\htmlData{tip=5}{i}}=1}^{\htmlData{tip=2}{{N}}}{\htmlData{tip=7}{p(x_i\mid\theta)}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: Bayes' rule.** The joint density of data and parameters factors both ways, ${\htmlData{tip=11}{p(\mathcal D,\theta)}}={\htmlData{tip=10}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=8}{p(\theta)}}={\htmlData{tip=9}{p(\theta\mid\mathcal D)}}\,{\htmlData{tip=12}{p(\mathcal D)}}$. Divide by ${\htmlData{tip=12}{p(\mathcal D)}}$ ([[Probability Tools#Bayes' Rule|Bayes' Rule]]).
>
> **Step 2: the likelihood is a product.** Given ${\htmlData{tip=0}{\theta}}$, the observations are independent, so their joint probability is the product of the single ones.
>
> **Step 3: the evidence is a constant.** By the law of total probability, ${\htmlData{tip=12}{p(\mathcal D)}}=\int {\htmlData{tip=10}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=8}{p(\theta)}}\,{\htmlData{tip=121}{d}}{\htmlData{tip=0}{\theta}}$. The integral uses up ${\htmlData{tip=0}{\theta}}$, so ${\htmlData{tip=12}{p(\mathcal D)}}$ is the same for every ${\htmlData{tip=0}{\theta}}$. It only rescales the posterior to integrate to 1, which is why "$\propto$" is enough.

---

## The MAP Estimate

The posterior is a whole distribution over ${\htmlData{tip=0}{\theta}}$. To get one number, the **maximum a posteriori (MAP)** estimate takes its **mode**, the most probable value:

$$
\boxed{
{\htmlData{tip=14}{\hat\theta_{\text{MAP}}}}=\underset{{\htmlData{tip=0}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=9}{p(\theta\mid\mathcal D)}}=\underset{{\htmlData{tip=0}{\theta}}}{\operatorname{argmax}}\Big[\sum_{{\htmlData{tip=5}{i}}=1}^{\htmlData{tip=2}{{N}}}\log {\htmlData{tip=7}{p(x_i\mid\theta)}}+\log {\htmlData{tip=8}{p(\theta)}}\Big]
}
$$

> [!proof]- Derivation (2 steps)
> **Step 1: drop the evidence.** ${\htmlData{tip=9}{p(\theta\mid\mathcal D)}}={\htmlData{tip=10}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=8}{p(\theta)}}/{\htmlData{tip=12}{p(\mathcal D)}}$, and dividing by a positive constant does not move the maximum.
>
> **Step 2: take logs.** $\log$ is increasing, so it does not move the maximum either. It turns the product into a sum:
>
> $$
> \log\big[{\htmlData{tip=10}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=8}{p(\theta)}}\big]=\sum_{{\htmlData{tip=5}{i}}=1}^{\htmlData{tip=2}{{N}}}\log {\htmlData{tip=7}{p(x_i\mid\theta)}}+\log {\htmlData{tip=8}{p(\theta)}}
> $$

**Compared with the <abbr data-full="maximum likelihood estimation">MLE</abbr>**, the objective has one extra term, $\log {\htmlData{tip=8}{p(\theta)}}$. Two consequences:

1. **Uniform prior:** if ${\htmlData{tip=8}{p(\theta)}}$ is constant, $\log {\htmlData{tip=8}{p(\theta)}}$ is a constant, and ${\htmlData{tip=14}{\hat\theta_{\text{MAP}}}}={\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}$. The <abbr data-full="maximum likelihood estimation">MLE</abbr> is the MAP estimate with no preference among parameters.
2. **Large ${\htmlData{tip=2}{N}}$:** the sum has ${\htmlData{tip=2}{N}}$ terms and the prior only one, so as ${\htmlData{tip=2}{N}}$ grows the data outweigh the prior and ${\htmlData{tip=14}{\hat\theta_{\text{MAP}}}}$ approaches ${\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}$. The prior matters most when data are scarce, which is when it is needed.

---

## Conjugate Priors

A prior is **conjugate** to a model if the posterior is in the same family of distributions as the prior. Then:

- the posterior has a closed form: only its parameters change;
- updating can go on as data arrive: today's posterior is the prior for tomorrow's data.

The Beta distribution is conjugate to the Bernoulli model, shown next.

---

## Example: Bernoulli with a Beta Prior

### Setup

Each toss is Bernoulli with parameter ${\htmlData{tip=0}{\theta}}\in[0,1]$:

$$
{\htmlData{tip=6}{p(x\mid\theta)}}={\htmlData{tip=0}{\theta}}^{\htmlData{tip=3}{{x}}}(1-{\htmlData{tip=0}{\theta}})^{1-{\htmlData{tip=3}{x}}},
\qquad
{\htmlData{tip=3}{x}}\in\{0,1\}
$$

As the prior take a Beta distribution ([[Continuous Distributions#Beta|Beta]]), with shape parameters ${\htmlData{tip=15}{\alpha}},{\htmlData{tip=16}{\beta}}>0$ chosen by the user:

$$
{\htmlData{tip=8}{p(\theta)}}=\frac{{\htmlData{tip=127}{\Gamma}}({\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}})}{{\htmlData{tip=127}{\Gamma}}({\htmlData{tip=15}{\alpha}}){\htmlData{tip=127}{\Gamma}}({\htmlData{tip=16}{\beta}})}\,{\htmlData{tip=0}{\theta}}^{{\htmlData{tip=15}{\alpha}}-1}(1-{\htmlData{tip=0}{\theta}})^{{\htmlData{tip=16}{\beta}}-1}
$$

${\htmlData{tip=127}{\Gamma}}$ is the gamma function ([[Gaussian and Gamma Integrals#Gamma Function Definition|Gamma Function Definition]]); the fraction in front only makes the density integrate to 1. ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}=1$ gives the uniform distribution on $[0,1]$; ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}>1$ a bump centred at $\frac12$, narrower as ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}$ grows.

### The Posterior

With ${\htmlData{tip=17}{n_1}}$ ones and ${\htmlData{tip=18}{n_0}}={\htmlData{tip=2}{N}}-{\htmlData{tip=17}{n_1}}$ zeros among the ${\htmlData{tip=2}{N}}$ tosses:

$$
\boxed{
{\htmlData{tip=9}{p(\theta\mid\mathcal D)}}\ \propto\ {\htmlData{tip=0}{\theta}}^{\,{\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1}(1-{\htmlData{tip=0}{\theta}})^{\,{\htmlData{tip=18}{n_0}}+{\htmlData{tip=16}{\beta}}-1},
\qquad
\text{i.e.}\quad
{\htmlData{tip=0}{\theta}}\mid{\htmlData{tip=1}{\mathcal D}}\ \sim\ \operatorname{Beta}({\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}},\ {\htmlData{tip=18}{n_0}}+{\htmlData{tip=16}{\beta}})
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: likelihood.** Each toss contributes ${\htmlData{tip=0}{\theta}}$ if it is a 1 and $1-{\htmlData{tip=0}{\theta}}$ if it is a 0, so
>
> $$
> {\htmlData{tip=10}{p(\mathcal D\mid\theta)}}=\prod_{{\htmlData{tip=5}{i}}=1}^{\htmlData{tip=2}{{N}}}{\htmlData{tip=0}{\theta}}^{{\htmlData{tip=4}{x_i}}}(1-{\htmlData{tip=0}{\theta}})^{1-{\htmlData{tip=4}{x_i}}}={\htmlData{tip=0}{\theta}}^{\sum_{\htmlData{tip=5}{i}}{\htmlData{tip=4}{x_i}}}(1-{\htmlData{tip=0}{\theta}})^{\sum_{\htmlData{tip=5}{i}}(1-{\htmlData{tip=4}{x_i}})}={\htmlData{tip=0}{\theta}}^{{\htmlData{tip=17}{n_1}}}(1-{\htmlData{tip=0}{\theta}})^{{\htmlData{tip=18}{n_0}}}
> $$
>
> **Step 2: multiply by the prior.** Drop the constant in front of the prior and add exponents of the same base:
>
> $$
> {\htmlData{tip=0}{\theta}}^{{\htmlData{tip=17}{n_1}}}(1-{\htmlData{tip=0}{\theta}})^{{\htmlData{tip=18}{n_0}}}\cdot{\htmlData{tip=0}{\theta}}^{{\htmlData{tip=15}{\alpha}}-1}(1-{\htmlData{tip=0}{\theta}})^{{\htmlData{tip=16}{\beta}}-1}={\htmlData{tip=0}{\theta}}^{{\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1}(1-{\htmlData{tip=0}{\theta}})^{{\htmlData{tip=18}{n_0}}+{\htmlData{tip=16}{\beta}}-1}
> $$
>
> **Step 3: recognise the family.** This is the shape of a Beta density with parameters ${\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}$ and ${\htmlData{tip=18}{n_0}}+{\htmlData{tip=16}{\beta}}$. A density is fixed by its shape (the constant must make it integrate to 1), so the posterior is that Beta. The prior and posterior are both Beta: the Beta is conjugate to the Bernoulli.

### The MAP Estimate

$$
\boxed{
{\htmlData{tip=14}{\hat\theta_{\text{MAP}}}}=\frac{{\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1}{{\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2},
\qquad
{\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}=\frac{{\htmlData{tip=17}{n_1}}}{{\htmlData{tip=2}{N}}}
}
$$

> [!proof]- Derivation (4 steps)
> Write ${\htmlData{tip=19}{a}}={\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1$ and ${\htmlData{tip=20}{b}}={\htmlData{tip=18}{n_0}}+{\htmlData{tip=16}{\beta}}-1$, and assume ${\htmlData{tip=15}{\alpha}},{\htmlData{tip=16}{\beta}}\geq1$ with ${\htmlData{tip=2}{N}}\geq1$, so ${\htmlData{tip=19}{a}},{\htmlData{tip=20}{b}}\geq0$ and ${\htmlData{tip=19}{a}}+{\htmlData{tip=20}{b}}>0$.
>
> **Step 1: log-posterior.** Take the log of the posterior shape; the constant becomes ${\htmlData{tip=21}{c}}$:
>
> $$
> {\htmlData{tip=22}{g}}({\htmlData{tip=0}{\theta}})=\log {\htmlData{tip=9}{p(\theta\mid\mathcal D)}}={\htmlData{tip=19}{a}}\log{\htmlData{tip=0}{\theta}}+{\htmlData{tip=20}{b}}\log(1-{\htmlData{tip=0}{\theta}})+{\htmlData{tip=21}{c}}
> $$
>
> **Step 2: derivative.** $\frac{{\htmlData{tip=121}{d}}}{{\htmlData{tip=121}{d}}{\htmlData{tip=0}{\theta}}}\log{\htmlData{tip=0}{\theta}}=\frac1{\htmlData{tip=0}{\theta}}$ and, by the chain rule, $\frac{{\htmlData{tip=121}{d}}}{{\htmlData{tip=121}{d}}{\htmlData{tip=0}{\theta}}}\log(1-{\htmlData{tip=0}{\theta}})=-\frac{1}{1-{\htmlData{tip=0}{\theta}}}$:
>
> $$
> {\htmlData{tip=22}{g}}'({\htmlData{tip=0}{\theta}})=\frac{{\htmlData{tip=19}{a}}}{{\htmlData{tip=0}{\theta}}}-\frac{{\htmlData{tip=20}{b}}}{1-{\htmlData{tip=0}{\theta}}}
> $$
>
> **Step 3: set to zero.** Multiply by ${\htmlData{tip=0}{\theta}}(1-{\htmlData{tip=0}{\theta}})$:
>
> $$
> {\htmlData{tip=19}{a}}(1-{\htmlData{tip=0}{\theta}})-{\htmlData{tip=20}{b}}{\htmlData{tip=0}{\theta}}=0
> \implies
> {\htmlData{tip=19}{a}}=({\htmlData{tip=19}{a}}+{\htmlData{tip=20}{b}}){\htmlData{tip=0}{\theta}}
> \implies
> {\htmlData{tip=0}{\theta}}=\frac{{\htmlData{tip=19}{a}}}{{\htmlData{tip=19}{a}}+{\htmlData{tip=20}{b}}}=\frac{{\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1}{{\htmlData{tip=17}{n_1}}+{\htmlData{tip=18}{n_0}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2}=\frac{{\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1}{{\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2}
> $$
>
> **Step 4: it is a maximum.** ${\htmlData{tip=22}{g}}''({\htmlData{tip=0}{\theta}})=-\frac{{\htmlData{tip=19}{a}}}{{\htmlData{tip=0}{\theta}}^2}-\frac{{\htmlData{tip=20}{b}}}{(1-{\htmlData{tip=0}{\theta}})^2}<0$, so ${\htmlData{tip=22}{g}}$ is concave and the stationary point is its maximum. (If ${\htmlData{tip=19}{a}}=0$ or ${\htmlData{tip=20}{b}}=0$, ${\htmlData{tip=22}{g}}$ is monotone and the maximum is at ${\htmlData{tip=0}{\theta}}=0$ or $1$, which the formula also gives.)
>
> The <abbr data-full="maximum likelihood estimation">MLE</abbr> is the case ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}=1$: $\frac{{\htmlData{tip=17}{n_1}}+0}{{\htmlData{tip=2}{N}}+0}=\frac{{\htmlData{tip=17}{n_1}}}{{\htmlData{tip=2}{N}}}$.

### Pseudo-Counts

Compare the two formulas: the MAP estimate is the <abbr data-full="maximum likelihood estimation">MLE</abbr> computed on the data **plus ${\htmlData{tip=15}{\alpha}}-1$ imagined ones and ${\htmlData{tip=16}{\beta}}-1$ imagined zeros**. The prior is worth ${\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2$ tosses.

So the prior's influence fades as real tosses accumulate:

$$
{\htmlData{tip=14}{\hat\theta_{\text{MAP}}}}-{\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}=\frac{({\htmlData{tip=15}{\alpha}}-1){\htmlData{tip=2}{N}}-({\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2)\,{\htmlData{tip=17}{n_1}}}{{\htmlData{tip=2}{N}}\,({\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2)}\ \xrightarrow{\ {\htmlData{tip=2}{N}}\to\infty\ }\ 0
$$

> [!proof]- Derivation (2 steps)
> **Step 1: common denominator.**
>
> $$
> \frac{{\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1}{{\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2}-\frac{{\htmlData{tip=17}{n_1}}}{{\htmlData{tip=2}{N}}}=\frac{{\htmlData{tip=2}{N}}({\htmlData{tip=17}{n_1}}+{\htmlData{tip=15}{\alpha}}-1)-{\htmlData{tip=17}{n_1}}({\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2)}{{\htmlData{tip=2}{N}}\,({\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2)}=\frac{({\htmlData{tip=15}{\alpha}}-1){\htmlData{tip=2}{N}}-({\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2)\,{\htmlData{tip=17}{n_1}}}{{\htmlData{tip=2}{N}}\,({\htmlData{tip=2}{N}}+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2)}
> $$
>
> **Step 2: limit.** $0\leq {\htmlData{tip=17}{n_1}}\leq {\htmlData{tip=2}{N}}$, so the numerator is at most a constant times ${\htmlData{tip=2}{N}}$ in size, while the denominator grows like ${\htmlData{tip=2}{N}}^2$. The difference shrinks like $\frac1{\htmlData{tip=2}{N}}$.

### Worked Numbers

For ${\htmlData{tip=1}{\mathcal D}}=\{1,1,1,0\}$, so ${\htmlData{tip=17}{n_1}}=3$, ${\htmlData{tip=18}{n_0}}=1$, ${\htmlData{tip=2}{N}}=4$ and ${\htmlData{tip=13}{\hat\theta_{\text{MLE}}}}=\frac34$:

| Prior | Belief | ${\htmlData{tip=14}{\hat\theta_{\text{MAP}}}}=\frac{3+{\htmlData{tip=15}{\alpha}}-1}{4+{\htmlData{tip=15}{\alpha}}+{\htmlData{tip=16}{\beta}}-2}$ |
| --- | --- | --- |
| ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}=1$ | none (uniform) | $\frac{3}{4}=0.75$, the <abbr data-full="maximum likelihood estimation">MLE</abbr> |
| ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}=2$ | mildly fair | $\frac{4}{6}\approx0.667$ |
| ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}=5$ | fairly sure it is fair | $\frac{7}{12}\approx0.583$ |
| ${\htmlData{tip=15}{\alpha}}={\htmlData{tip=16}{\beta}}=10$ | very sure it is fair | $\frac{12}{22}\approx0.545$ |

The stronger the prior, the further the estimate is pulled from $\frac34$ toward $\frac12$.

![[MAP Coin.svg]]
*Prior $\operatorname{Beta}(2,2)$, the likelihood of $\{1,1,1,0\}$ and the posterior $\operatorname{Beta}(5,3)$. The likelihood peaks at the <abbr data-full="maximum likelihood estimation">MLE</abbr>, $\frac34$; the posterior, pulled toward the prior, peaks at the MAP estimate, $\frac23$.*

---

<a class="next-note" href="/machine-learning/non-parametric-density-estimation" data-no-popover="true">Next: Non-Parametric Density Estimation →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\theta$ — Model parameters; in the coin example, the probability of a 1
- <span class="ndef" data-ndef="1"></span>$\mathcal D$ — Dataset
- <span class="ndef" data-ndef="2"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="3"></span>$x$ — One observation
- <span class="ndef" data-ndef="4"></span>$x_i$ — $i$-th observation; in the coin example, 0 or 1
- <span class="ndef" data-ndef="5"></span>$i$ — Index of an observation
- <span class="ndef" data-ndef="6"></span>$p(x\mid\theta)$ — Model: probability (or density) of an observation given $\theta$
- <span class="ndef" data-ndef="7"></span>$p(x_i\mid\theta)$ — Model probability of the $i$-th observation
- <span class="ndef" data-ndef="8"></span>$p(\theta)$ — Prior: density of the parameters before the data are seen
- <span class="ndef" data-ndef="9"></span>$p(\theta\mid\mathcal D)$ — Posterior: density of the parameters given the data
- <span class="ndef" data-ndef="10"></span>$p(\mathcal D\mid\theta)$ — Likelihood of the dataset, as a function of $\theta$
- <span class="ndef" data-ndef="11"></span>$p(\mathcal D,\theta)$ — Joint density of data and parameters
- <span class="ndef" data-ndef="12"></span>$p(\mathcal D)$ — Evidence: probability of the data, averaged over the prior
- <span class="ndef" data-ndef="13"></span>$\hat\theta_{\text{MLE}}$ — Maximum likelihood estimate (MLE)
- <span class="ndef" data-ndef="14"></span>$\hat\theta_{\text{MAP}}$ — Maximum a posteriori (MAP) estimate
- <span class="ndef" data-ndef="15"></span>$\alpha$ — First shape parameter of the Beta prior
- <span class="ndef" data-ndef="16"></span>$\beta$ — Second shape parameter of the Beta prior
- <span class="ndef" data-ndef="17"></span>$n_1$ — Number of ones in the coin data
- <span class="ndef" data-ndef="18"></span>$n_0$ — Number of zeros in the coin data, $N-n_1$
- <span class="ndef" data-ndef="19"></span>$a$ — Exponent of $\theta$ in the posterior, $n_1+\alpha-1$
- <span class="ndef" data-ndef="20"></span>$b$ — Exponent of $1-\theta$ in the posterior, $n_0+\beta-1$
- <span class="ndef" data-ndef="21"></span>$c$ — A constant that does not depend on $\theta$
- <span class="ndef" data-ndef="22"></span>$g$ — Log-posterior of the coin example, up to $c$
- <span class="ndef" data-ndef="121"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="127"></span>$\Gamma$ — Gamma function, $\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}dx$

</div>
