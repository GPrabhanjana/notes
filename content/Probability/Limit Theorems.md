---
description: "The weak law of large numbers and the central limit theorem, proved with Chebyshev's inequality and MGFs, with a worked coin-flip example."
modified: 2026-01-08
lastmod: 2026-12-10
tags: [probability, theorem]
aliases: [Weak Law of Large Numbers, WLLN, Law of Large Numbers, Markov's Inequality, Chebyshev's Inequality, Uniform Convergence, Central Limit Theorem, CLT, Convergence in Distribution, Normal Approximation]
---

[[Expectation and Moments]] summarised one random variable by its mean and variance. Averages of many independent random variables (<abbr data-full="random variables">RVs</abbr>) settle at the mean, by the weak law of large numbers (<abbr data-full="weak law of large numbers">WLLN</abbr>), and their fluctuations are normal, by the central limit theorem (<abbr data-full="central limit theorem">CLT</abbr>).


---

## Weak Law of Large Numbers

### Why the WLLN Matters

An expectation ${\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=36}{X}}]$ needs the distribution of ${\htmlData{tip=36}{X}}$. Often the distribution is unknown, and all we have is samples. The natural estimate is the average of the samples. The weak law of large numbers (<abbr data-full="weak law of large numbers">WLLN</abbr>) justifies this: with enough independent and identically distributed (<abbr data-full="independent and identically distributed">i.i.d.</abbr>) samples, the average is close to the expectation, with high probability.

---

### WLLN Statement

Let ${\htmlData{tip=0}{X_1}},{\htmlData{tip=0}{X_2}},\ldots$ be <abbr data-full="independent and identically distributed">i.i.d.</abbr> scalar random variables (<abbr data-full="random variables">RVs</abbr>) with finite mean ${\htmlData{tip=2}{\mu}}={\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=0}{X_i}}]$. Define the **sample mean**

$$
{\htmlData{tip=4}{\bar X_N}}\triangleq\frac1{\htmlData{tip=1}{N}}\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=0}{X_i}}
$$

Then for every ${\htmlData{tip=12}{\varepsilon}}>0$:

$$
\boxed{
\lim_{{\htmlData{tip=1}{N}}\to\infty}{\htmlData{tip=51}{\mathbb P}}\big(|{\htmlData{tip=4}{\bar X_N}}-{\htmlData{tip=2}{\mu}}|\geq{\htmlData{tip=12}{\varepsilon}}\big)=0
}
$$

written ${\htmlData{tip=4}{\bar X_N}}\xrightarrow{\ \text{in probability}\ }{\htmlData{tip=2}{\mu}}$.

- ${\htmlData{tip=4}{\bar X_N}}$ is itself a random variable: a different sample gives a different average.
- ${\htmlData{tip=12}{\varepsilon}}$ is any tolerance, however small.

#### Convergence in Probability

"${\htmlData{tip=4}{\bar X_N}}\to{\htmlData{tip=2}{\mu}}$ in probability" means: pick any tolerance ${\htmlData{tip=12}{\varepsilon}}$. The probability that the average misses ${\htmlData{tip=2}{\mu}}$ by more than ${\htmlData{tip=12}{\varepsilon}}$ goes to 0 as ${\htmlData{tip=1}{N}}$ grows. For a large sample, it is very unlikely that the average is far off.

**Note:** this is a statement about probabilities of bad events, not about every individual sequence of samples. The **strong** law says more: ${\htmlData{tip=4}{\bar X_N}}\to{\htmlData{tip=2}{\mu}}$ with probability 1. The weak law is enough to justify estimating an expectation from a finite sample.

---

### Proof (Finite Variance)

Assume additionally $\operatorname{Var}({\htmlData{tip=0}{X_i}})={\htmlData{tip=3}{\sigma^2}}<\infty$. (The law holds without this, but the proof needs more machinery.) The proof uses two inequalities.

#### Markov's Inequality

For a **non-negative** <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=36}{X}}$ and any ${\htmlData{tip=13}{a}}>0$:

$$
\boxed{
{\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}})\leq\frac{{\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=36}{X}}]}{{\htmlData{tip=13}{a}}}
}
$$

> [!proof]- Proof
> Compare ${\htmlData{tip=36}{X}}$ with the indicator ${\htmlData{tip=14}{\mathbf 1}}\{{\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}}\}$ (see [[Expectation and Moments#Indicators|Indicators]]):
>
> - If ${\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}}$: the right side below is ${\htmlData{tip=13}{a}}$, and ${\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}}$.
> - If ${\htmlData{tip=36}{X}}<{\htmlData{tip=13}{a}}$: the right side is $0$, and ${\htmlData{tip=36}{X}}\geq 0$.
>
> So in every case
>
> $$
> {\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}}\,{\htmlData{tip=14}{\mathbf 1}}\{{\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}}\}
> $$
>
> Take expectations (they preserve $\geq$) and use ${\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=14}{\mathbf 1}}\{{\htmlData{tip=45}{A}}\}]={\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=45}{A}})$:
>
> $$
> {\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=36}{X}}]\geq {\htmlData{tip=13}{a}}\,{\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=36}{X}}\geq {\htmlData{tip=13}{a}})
> $$
>
> Divide by ${\htmlData{tip=13}{a}}$. $\blacksquare$

**Intuition:** a non-negative <abbr data-full="random variable">RV</abbr> cannot put much probability far above its mean, or the mean would be bigger.

#### Chebyshev's Inequality

For any <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=36}{X}}$ with mean ${\htmlData{tip=2}{\mu}}$ and variance ${\htmlData{tip=3}{\sigma^2}}$, and any ${\htmlData{tip=12}{\varepsilon}}>0$:

$$
\boxed{
{\htmlData{tip=51}{\mathbb P}}(|{\htmlData{tip=36}{X}}-{\htmlData{tip=2}{\mu}}|\geq{\htmlData{tip=12}{\varepsilon}})\leq\frac{{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=12}{\varepsilon}}^2}
}
$$

> [!proof]- Proof
> $|{\htmlData{tip=36}{X}}-{\htmlData{tip=2}{\mu}}|\geq{\htmlData{tip=12}{\varepsilon}}$ is the same event as $({\htmlData{tip=36}{X}}-{\htmlData{tip=2}{\mu}})^2\geq{\htmlData{tip=12}{\varepsilon}}^2$: both sides are non-negative, and squaring keeps the order of non-negative numbers. The <abbr data-full="random variable">RV</abbr> $({\htmlData{tip=36}{X}}-{\htmlData{tip=2}{\mu}})^2$ is non-negative, so apply Markov with ${\htmlData{tip=13}{a}}={\htmlData{tip=12}{\varepsilon}}^2$:
>
> $$
> {\htmlData{tip=51}{\mathbb P}}\big(({\htmlData{tip=36}{X}}-{\htmlData{tip=2}{\mu}})^2\geq{\htmlData{tip=12}{\varepsilon}}^2\big)
> \leq
> \frac{{\htmlData{tip=71}{\mathbb E}}[({\htmlData{tip=36}{X}}-{\htmlData{tip=2}{\mu}})^2]}{{\htmlData{tip=12}{\varepsilon}}^2}
> =
> \frac{{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=12}{\varepsilon}}^2}
> $$
>
> $\blacksquare$

#### Mean and Variance of the Sample Mean

**Mean** (linearity of expectation):

$$
{\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=4}{\bar X_N}}]
=
\frac1{\htmlData{tip=1}{N}}\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=0}{X_i}}]
=
\frac1{\htmlData{tip=1}{N}}\cdot {\htmlData{tip=1}{N}}{\htmlData{tip=2}{\mu}}
=
{\htmlData{tip=2}{\mu}}
$$

**Variance.** Constants come out squared, and for **independent** <abbr data-full="random variables">RVs</abbr> variances add (the covariance terms are 0, see [[Expectation and Moments#Variance of a Sum|Variance of a Sum]]):

$$
\operatorname{Var}({\htmlData{tip=4}{\bar X_N}})
=
\frac1{{\htmlData{tip=1}{N}}^2}\operatorname{Var}\Big(\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=0}{X_i}}\Big)
=
\frac1{{\htmlData{tip=1}{N}}^2}\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}\operatorname{Var}({\htmlData{tip=0}{X_i}})
=
\frac{{\htmlData{tip=1}{N}}{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=1}{N}}^2}
=
\frac{{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=1}{N}}}
$$

Averaging keeps the mean and shrinks the spread by a factor of ${\htmlData{tip=1}{N}}$.

#### Putting It Together

> [!proof]- Proof of the weak law
> Apply Chebyshev to ${\htmlData{tip=4}{\bar X_N}}$ (mean ${\htmlData{tip=2}{\mu}}$, variance ${\htmlData{tip=3}{\sigma^2}}/{\htmlData{tip=1}{N}}$):
>
> $$
> {\htmlData{tip=51}{\mathbb P}}\big(|{\htmlData{tip=4}{\bar X_N}}-{\htmlData{tip=2}{\mu}}|\geq{\htmlData{tip=12}{\varepsilon}}\big)
> \leq
> \frac{{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=1}{N}}{\htmlData{tip=12}{\varepsilon}}^2}
> \ \xrightarrow{\ {\htmlData{tip=1}{N}}\to\infty\ }\ 0
> $$
>
> $\blacksquare$

**Bonus, a rate:** the standard deviation of ${\htmlData{tip=4}{\bar X_N}}$ is ${\htmlData{tip=11}{\sigma}}/\sqrt {\htmlData{tip=1}{N}}$. To halve the typical error you need four times the data.

---

### Averages of Functions

For any function ${\htmlData{tip=20}{g}}$ with ${\htmlData{tip=71}{\mathbb E}}\big[|{\htmlData{tip=20}{g}}({\htmlData{tip=36}{X}})|\big]<\infty$, the values ${\htmlData{tip=20}{g}}({\htmlData{tip=0}{X_1}}),\ldots,{\htmlData{tip=20}{g}}({\htmlData{tip=0}{X_N}})$ are again <abbr data-full="independent and identically distributed">i.i.d.</abbr> So the <abbr data-full="weak law of large numbers">WLLN</abbr> applies to them too:

$$
\boxed{
\frac1{\htmlData{tip=1}{N}}\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=20}{g}}({\htmlData{tip=0}{X_i}})\ \xrightarrow{\ \text{in probability}\ }\ {\htmlData{tip=71}{\mathbb E}}\big[{\htmlData{tip=20}{g}}({\htmlData{tip=36}{X}})\big]
}
$$

This turns any expectation into something estimable from samples:

| ${\htmlData{tip=20}{g}}({\htmlData{tip=37}{x}})$                  | Average estimates                    |
| ----------------------- | ------------------------------------ |
| ${\htmlData{tip=37}{x}}$                     | the mean ${\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=36}{X}}]$              |
| ${\htmlData{tip=14}{\mathbf 1}}\{{\htmlData{tip=37}{x}}\in {\htmlData{tip=45}{A}}\}$   | the probability ${\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=36}{X}}\in {\htmlData{tip=45}{A}})$ (the fraction of samples landing in ${\htmlData{tip=45}{A}}$) |
| ${\htmlData{tip=37}{x}}^2$                   | the second moment ${\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=36}{X}}^2]$   |
| $\log {\htmlData{tip=22}{f}}({\htmlData{tip=37}{x}})$             | ${\htmlData{tip=71}{\mathbb E}}[\log {\htmlData{tip=22}{f}}({\htmlData{tip=36}{X}})]$, for a positive function ${\htmlData{tip=22}{f}}$ |

For random vectors, apply it coordinate by coordinate. An estimator that converges in probability to the quantity it estimates is called **consistent**. The sample mean is a consistent estimator of the mean.

---

### Pointwise Is Not Enough

Often there is a whole **family** of functions ${\htmlData{tip=33}{g_\theta}}$, indexed by a parameter ${\htmlData{tip=21}{\theta}}$, and we pick the ${\htmlData{tip=21}{\theta}}$ whose average is largest:

$$
{\htmlData{tip=45}{A_N}}({\htmlData{tip=21}{\theta}})=\frac1{\htmlData{tip=1}{N}}\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=33}{g_\theta}}({\htmlData{tip=0}{X_i}}),
\qquad
{\htmlData{tip=47}{E}}({\htmlData{tip=21}{\theta}})={\htmlData{tip=71}{\mathbb E}}\big[{\htmlData{tip=33}{g_\theta}}({\htmlData{tip=36}{X}})\big],
\qquad
{\htmlData{tip=34}{\hat\theta_N}}=\underset{{\htmlData{tip=21}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=45}{A_N}}({\htmlData{tip=21}{\theta}})
$$

The <abbr data-full="weak law of large numbers">WLLN</abbr> gives ${\htmlData{tip=45}{A_N}}({\htmlData{tip=21}{\theta}})\to {\htmlData{tip=47}{E}}({\htmlData{tip=21}{\theta}})$ for each **fixed** ${\htmlData{tip=21}{\theta}}$. It does **not** give ${\htmlData{tip=34}{\hat\theta_N}}\to\operatorname{argmax}_{\htmlData{tip=21}{\theta}} {\htmlData{tip=47}{E}}({\htmlData{tip=21}{\theta}})$. The reason is that ${\htmlData{tip=34}{\hat\theta_N}}$ is chosen after seeing the samples, so it can exploit their random fluctuations.

**Counterexample:** let ${\htmlData{tip=36}{X}}$ be continuous, and for each finite set ${\htmlData{tip=21}{\theta}}\subset{\htmlData{tip=70}{\mathbb R}}$ let ${\htmlData{tip=33}{g_\theta}}({\htmlData{tip=37}{x}})={\htmlData{tip=14}{\mathbf 1}}\{{\htmlData{tip=37}{x}}\in{\htmlData{tip=21}{\theta}}\}$.

- For every fixed ${\htmlData{tip=21}{\theta}}$: ${\htmlData{tip=47}{E}}({\htmlData{tip=21}{\theta}})={\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=36}{X}}\in{\htmlData{tip=21}{\theta}})=0$, and ${\htmlData{tip=45}{A_N}}({\htmlData{tip=21}{\theta}})\to0$ as the <abbr data-full="weak law of large numbers">WLLN</abbr> promises.
- But ${\htmlData{tip=21}{\theta}}=\{{\htmlData{tip=0}{X_1}},\ldots,{\htmlData{tip=0}{X_N}}\}$, the sample itself, gives ${\htmlData{tip=45}{A_N}}({\htmlData{tip=21}{\theta}})=1$ for every ${\htmlData{tip=1}{N}}$. The maximiser of the average "memorises" the sample, and its average never approaches its expectation.

**What is needed** is **uniform convergence**, the average being close to the expectation for all ${\htmlData{tip=21}{\theta}}$ at once:

$$
\sup_{\htmlData{tip=21}{{\theta}}}\big|{\htmlData{tip=45}{A_N}}({\htmlData{tip=21}{\theta}})-{\htmlData{tip=47}{E}}({\htmlData{tip=21}{\theta}})\big|\xrightarrow{\ \text{in probability}\ }0
$$

Whether this holds depends on how rich the family $\{{\htmlData{tip=33}{g_\theta}}\}$ is. The family in the counterexample is far too rich. Characterising which families are small enough is the subject of empirical process theory.

---

## Central Limit Theorem

### CLT Statement

$$
\boxed{
{\htmlData{tip=5}{Z_N}}=\frac{\sqrt {\htmlData{tip=1}{N}}\,({\htmlData{tip=4}{\bar X_N}}-{\htmlData{tip=2}{\mu}})}{{\htmlData{tip=11}{\sigma}}}=\frac{\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=0}{X_i}}-{\htmlData{tip=1}{N}}{\htmlData{tip=2}{\mu}}}{{\htmlData{tip=11}{\sigma}}\sqrt {\htmlData{tip=1}{N}}}\ \xrightarrow{\ {\htmlData{tip=29}{d}}\ }\ {\htmlData{tip=72}{\mathcal N}}(0,1)
}
$$

**Convergence in distribution** means the <abbr data-full="cumulative distribution functions">CDFs</abbr> converge: for every ${\htmlData{tip=19}{z}}$,

$$
{\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=5}{Z_N}}\leq {\htmlData{tip=19}{z}})\to{\htmlData{tip=7}{\Phi}}({\htmlData{tip=19}{z}})\qquad\text{as }{\htmlData{tip=1}{N}}\to\infty
$$

**In practice:** for large ${\htmlData{tip=1}{N}}$, approximately

$$
{\htmlData{tip=4}{\bar X_N}}\approx{\htmlData{tip=72}{\mathcal N}}\Big({\htmlData{tip=2}{\mu}},\ \frac{{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=1}{N}}}\Big),
\qquad
\sum_{\htmlData{tip=74}{i}}{\htmlData{tip=0}{X_i}}\approx{\htmlData{tip=72}{\mathcal N}}\big({\htmlData{tip=1}{N}}{\htmlData{tip=2}{\mu}},\ {\htmlData{tip=1}{N}}{\htmlData{tip=3}{\sigma^2}}\big)
$$

whatever the distribution of the ${\htmlData{tip=0}{X_i}}$ (discrete, skewed, bounded…), as long as the variance is finite.

---

### Why Divide by $\sqrt N$?

From [[Limit Theorems#Mean and Variance of the Sample Mean|Mean and Variance of the Sample Mean]]: ${\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=4}{\bar X_N}}]={\htmlData{tip=2}{\mu}}$ and $\operatorname{Var}({\htmlData{tip=4}{\bar X_N}})={\htmlData{tip=3}{\sigma^2}}/{\htmlData{tip=1}{N}}$.

- ${\htmlData{tip=4}{\bar X_N}}-{\htmlData{tip=2}{\mu}}$ shrinks to 0. This is the weak law of large numbers (<abbr data-full="weak law of large numbers">WLLN</abbr>). Its spread is ${\htmlData{tip=11}{\sigma}}/\sqrt {\htmlData{tip=1}{N}}$.
- Multiplying by $\sqrt {\htmlData{tip=1}{N}}/{\htmlData{tip=11}{\sigma}}$ blows the deviation back up to a fixed scale: ${\htmlData{tip=5}{Z_N}}$ has mean 0 and variance $\frac{{\htmlData{tip=1}{N}}}{{\htmlData{tip=3}{\sigma^2}}}\cdot\frac{{\htmlData{tip=3}{\sigma^2}}}{{\htmlData{tip=1}{N}}}=1$ for every ${\htmlData{tip=1}{N}}$.

The <abbr data-full="weak law of large numbers">WLLN</abbr> says **where** ${\htmlData{tip=4}{\bar X_N}}$ goes. The central limit theorem (<abbr data-full="central limit theorem">CLT</abbr>) says the **shape** of its fluctuations around ${\htmlData{tip=2}{\mu}}$, on the $1/\sqrt {\htmlData{tip=1}{N}}$ scale, is always normal.

---

### Proof via MGFs

Assume the moment generating function (<abbr data-full="moment generating function">MGF</abbr>) of ${\htmlData{tip=0}{X_i}}$ exists near 0. (The general proof is the same, with characteristic functions, which always exist.)

> [!proof]- Proof (5 steps)
> **Step 1: standardise each term.** Let ${\htmlData{tip=18}{Y_i}}=({\htmlData{tip=0}{X_i}}-{\htmlData{tip=2}{\mu}})/{\htmlData{tip=11}{\sigma}}$. These are <abbr data-full="independent and identically distributed">i.i.d.</abbr> with mean 0 and variance 1, and
>
> $$
> {\htmlData{tip=5}{Z_N}}=\frac{1}{\sqrt {\htmlData{tip=1}{N}}}\sum_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=18}{Y_i}}
> $$
>
> **Step 2: <abbr data-full="moment generating function">MGF</abbr> of ${\htmlData{tip=5}{Z_N}}$.** Pull the $\frac{1}{\sqrt {\htmlData{tip=1}{N}}}$ into ${\htmlData{tip=15}{t}}$ (linear-transformation rule), then use the product rule for independent sums ([[Expectation and Moments#MGF Properties|MGF Properties]]):
>
> $$
> {\htmlData{tip=77}{M_{Z_N}}}({\htmlData{tip=15}{t}})={\htmlData{tip=71}{\mathbb E}}\Big[{\htmlData{tip=68}{e}}^{\frac{{\htmlData{tip=15}{t}}}{\sqrt {\htmlData{tip=1}{N}}}\sum_{\htmlData{tip=74}{i}}{\htmlData{tip=18}{Y_i}}}\Big]=\prod_{{\htmlData{tip=74}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=78}{M_Y}}\Big(\frac{{\htmlData{tip=15}{t}}}{\sqrt {\htmlData{tip=1}{N}}}\Big)=\Big[{\htmlData{tip=78}{M_Y}}\Big(\frac{{\htmlData{tip=15}{t}}}{\sqrt {\htmlData{tip=1}{N}}}\Big)\Big]^{\htmlData{tip=1}{N}}
> $$
>
> **Step 3: Taylor-expand ${\htmlData{tip=78}{M_Y}}$ near 0.** ${\htmlData{tip=78}{M_Y}}(0)=1$, ${\htmlData{tip=78}{M_Y}}'(0)={\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=62}{Y}}]=0$ and ${\htmlData{tip=78}{M_Y}}''(0)={\htmlData{tip=71}{\mathbb E}}[{\htmlData{tip=62}{Y}}^2]=1$, so
>
> $$
> {\htmlData{tip=78}{M_Y}}({\htmlData{tip=16}{s}})=1+0\cdot {\htmlData{tip=16}{s}}+\frac{1}{2}{\htmlData{tip=16}{s}}^2+{\htmlData{tip=10}{o(s^2)}}
> $$
>
> With ${\htmlData{tip=16}{s}}={\htmlData{tip=15}{t}}/\sqrt {\htmlData{tip=1}{N}}$, ${\htmlData{tip=16}{s}}^2={\htmlData{tip=15}{t}}^2/{\htmlData{tip=1}{N}}$:
>
> $$
> {\htmlData{tip=77}{M_{Z_N}}}({\htmlData{tip=15}{t}})=\Big[1+\frac{{\htmlData{tip=15}{t}}^2}{2{\htmlData{tip=1}{N}}}+{\htmlData{tip=10}{o}}\Big(\frac1{\htmlData{tip=1}{N}}\Big)\Big]^{\htmlData{tip=1}{N}}
> $$
>
> **Step 4: take the limit.** Use $\log(1+{\htmlData{tip=17}{u}})={\htmlData{tip=17}{u}}+{\htmlData{tip=10}{o}}({\htmlData{tip=17}{u}})$ for small ${\htmlData{tip=17}{u}}$:
>
> $$
> \log {\htmlData{tip=77}{M_{Z_N}}}({\htmlData{tip=15}{t}})={\htmlData{tip=1}{N}}\log\Big(1+\frac{{\htmlData{tip=15}{t}}^2}{2{\htmlData{tip=1}{N}}}+{\htmlData{tip=10}{o}}\Big(\frac1{\htmlData{tip=1}{N}}\Big)\Big)={\htmlData{tip=1}{N}}\Big(\frac{{\htmlData{tip=15}{t}}^2}{2{\htmlData{tip=1}{N}}}+{\htmlData{tip=10}{o}}\Big(\frac1{\htmlData{tip=1}{N}}\Big)\Big)=\frac{{\htmlData{tip=15}{t}}^2}{2}+{\htmlData{tip=1}{N}}\cdot {\htmlData{tip=10}{o}}\Big(\frac1{\htmlData{tip=1}{N}}\Big)\to\frac{{\htmlData{tip=15}{t}}^2}{2}
> $$
>
> since ${\htmlData{tip=1}{N}}\cdot {\htmlData{tip=10}{o}}(1/{\htmlData{tip=1}{N}})\to0$ by definition of ${\htmlData{tip=10}{o}}$. So ${\htmlData{tip=77}{M_{Z_N}}}({\htmlData{tip=15}{t}})\to {\htmlData{tip=68}{e}}^{{\htmlData{tip=15}{t}}^2/2}$. This is the same limit as $(1+\frac {\htmlData{tip=13}{a}}{\htmlData{tip=1}{N}})^{\htmlData{tip=1}{N}}\to {\htmlData{tip=68}{e}}^{\htmlData{tip=13}{a}}$.
>
> **Step 5: recognise the limit.** ${\htmlData{tip=68}{e}}^{{\htmlData{tip=15}{t}}^2/2}$ is the <abbr data-full="moment generating function">MGF</abbr> of ${\htmlData{tip=72}{\mathcal N}}(0,1)$ ([[Continuous Distributions#Standard Normal MGF|Standard Normal MGF]]). By the continuity theorem ([[Expectation and Moments#MGF Continuity|MGF Continuity]]), <abbr data-full="moment generating functions">MGFs</abbr> converging near 0 means distributions converge. $\blacksquare$

**Why every distribution gives the same limit:** only the mean and variance survive Step 3. Every higher moment enters through terms of order ${\htmlData{tip=16}{s}}^3={\htmlData{tip=15}{t}}^3/{\htmlData{tip=1}{N}}^{3/2}$ or smaller, which vanish even after multiplying by ${\htmlData{tip=1}{N}}$. The skewness, for example, affects the approximation at finite ${\htmlData{tip=1}{N}}$ (with an error that shrinks like $1/\sqrt {\htmlData{tip=1}{N}}$) but not the limit.

---

### Worked Example: Coin Flips

Flip a fair coin ${\htmlData{tip=1}{N}}=100$ times. Let ${\htmlData{tip=23}{S}}$ be the number of heads, a sum of 100 Bernoulli($\frac12$) <abbr data-full="random variables">RVs</abbr>, so ${\htmlData{tip=2}{\mu}}=\frac12$ and ${\htmlData{tip=3}{\sigma^2}}=\frac14$.

- **Mean of ${\htmlData{tip=23}{S}}$:** ${\htmlData{tip=1}{N}}{\htmlData{tip=2}{\mu}}=50$.
- **Standard deviation of ${\htmlData{tip=23}{S}}$:** $\sqrt{{\htmlData{tip=1}{N}}{\htmlData{tip=3}{\sigma^2}}}=\sqrt{25}=5$.
- **<abbr data-full="central limit theorem">CLT</abbr>:** ${\htmlData{tip=23}{S}}\approx{\htmlData{tip=72}{\mathcal N}}(50,25)$.

**${\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=23}{S}}\geq60)$:**

$$
{\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=23}{S}}\geq60)\approx{\htmlData{tip=51}{\mathbb P}}\Big({\htmlData{tip=6}{Z}}\geq\frac{60-50}{5}\Big)={\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=6}{Z}}\geq2)=1-{\htmlData{tip=7}{\Phi}}(2)\approx0.023
$$

**Continuity correction:** ${\htmlData{tip=23}{S}}$ is whole-number valued, so $\{{\htmlData{tip=23}{S}}\geq60\}=\{{\htmlData{tip=23}{S}}\geq59.5\}$. Using 59.5 gives ${\htmlData{tip=51}{\mathbb P}}({\htmlData{tip=6}{Z}}\geq1.9)\approx0.029$, closer to the exact binomial value ($\approx0.028$).

---

### CLT Variants

**Multivariate <abbr data-full="central limit theorem">CLT</abbr>:** for <abbr data-full="independent and identically distributed">i.i.d.</abbr> random vectors with mean ${\htmlData{tip=30}{\boldsymbol\mu}}$ and covariance ${\htmlData{tip=35}{\Sigma}}$,

$$
\sqrt {\htmlData{tip=1}{N}}(\bar{{\htmlData{tip=38}{\mathbf X}}}_{\htmlData{tip=1}{N}}-{\htmlData{tip=30}{\boldsymbol\mu}}){\htmlData{tip=9}{\xrightarrow{d}}}{\htmlData{tip=72}{\mathcal N}}({\htmlData{tip=32}{\mathbf 0}},{\htmlData{tip=35}{\Sigma}})
$$

(Apply the scalar <abbr data-full="central limit theorem">CLT</abbr> to every linear combination ${\htmlData{tip=31}{\mathbf a}}^{\htmlData{tip=66}{T}}{\htmlData{tip=38}{\mathbf X_i}}$, and use the fact that a vector is Gaussian <abbr data-full="if and only if">iff</abbr> every linear combination is: [[Multivariate Gaussian#Affine Transformations|Affine Transformations]].)

**Normal approximations** that follow:

- $\text{Binomial}({\htmlData{tip=24}{n}},{\htmlData{tip=25}{p}})\approx{\htmlData{tip=72}{\mathcal N}}\big({\htmlData{tip=24}{n}}{\htmlData{tip=25}{p}},\ {\htmlData{tip=24}{n}}{\htmlData{tip=25}{p}}(1-{\htmlData{tip=25}{p}})\big)$ for large ${\htmlData{tip=24}{n}}$ (sum of Bernoullis).
- $\text{Poisson}({\htmlData{tip=26}{\lambda}})\approx{\htmlData{tip=72}{\mathcal N}}({\htmlData{tip=26}{\lambda}},{\htmlData{tip=26}{\lambda}})$ for large ${\htmlData{tip=26}{\lambda}}$ (sum of ${\htmlData{tip=26}{\lambda}}$ independent Poisson(1), for whole-number ${\htmlData{tip=26}{\lambda}}$).
- ${\htmlData{tip=27}{\chi^2_\nu}}\approx{\htmlData{tip=72}{\mathcal N}}({\htmlData{tip=28}{\nu}},2{\htmlData{tip=28}{\nu}})$ for large ${\htmlData{tip=28}{\nu}}$ (sum of ${\htmlData{tip=28}{\nu}}$ squared normals).

---

### When the CLT Fails

**Infinite variance.** For the Cauchy distribution (density $\frac{1}{{\htmlData{tip=69}{\pi}}(1+{\htmlData{tip=37}{x}}^2)}$), the average ${\htmlData{tip=4}{\bar X_N}}$ of ${\htmlData{tip=1}{N}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> copies is again **standard Cauchy**, for every ${\htmlData{tip=1}{N}}$. Averaging does not concentrate it at all. (Its characteristic function is ${\htmlData{tip=68}{e}}^{-|{\htmlData{tip=15}{t}}|}$, and that of ${\htmlData{tip=4}{\bar X_N}}$ is $\big({\htmlData{tip=68}{e}}^{-|{\htmlData{tip=15}{t}}|/{\htmlData{tip=1}{N}}}\big)^{\htmlData{tip=1}{N}}={\htmlData{tip=68}{e}}^{-|{\htmlData{tip=15}{t}}|}$.) No mean, no variance, no <abbr data-full="central limit theorem">CLT</abbr>.

**Strong dependence.** The <abbr data-full="independent and identically distributed">i.i.d.</abbr> assumption can be relaxed (independent but not identical with no single term dominating, or weakly dependent sequences), but if the terms are strongly correlated, e.g. all equal, then ${\htmlData{tip=4}{\bar X_N}}={\htmlData{tip=0}{X_1}}$ and nothing averages out.

---

<a class="next-note" href="/probability/point-estimators" data-no-popover="true">Next: Point Estimators →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X_i$ — The $i$-th of $N$ i.i.d. (independent and identically distributed) random variables
- <span class="ndef" data-ndef="1"></span>$N$ — Number of random variables averaged
- <span class="ndef" data-ndef="2"></span>$\mu$ — Common mean of the $X_i$
- <span class="ndef" data-ndef="3"></span>$\sigma^2$ — Common variance of the $X_i$, $0<\sigma^2<\infty$
- <span class="ndef" data-ndef="4"></span>$\bar X_N$ — Sample mean, $\frac1N\sum_{i=1}^{N}X_i$
- <span class="ndef" data-ndef="5"></span>$Z_N$ — Standardised sample mean, $\frac{\sqrt N(\bar X_N-\mu)}{\sigma}$
- <span class="ndef" data-ndef="6"></span>$Z$ — A standard normal RV, $\mathcal N(0,1)$
- <span class="ndef" data-ndef="7"></span>$\Phi$ — Standard normal cumulative distribution function (CDF)
- <span class="ndef" data-ndef="9"></span>$\xrightarrow{d}$ — Convergence in distribution
- <span class="ndef" data-ndef="10"></span>$o(s^2)$ — A term that shrinks faster than $s^2$: $o(s^2)/s^2\to0$ as $s\to0$
- <span class="ndef" data-ndef="11"></span>$\sigma$ — Common standard deviation of the $X_i$
- <span class="ndef" data-ndef="12"></span>$\varepsilon$ — A tolerance, $\varepsilon>0$
- <span class="ndef" data-ndef="13"></span>$a$ — A threshold in Markov's inequality, $a>0$
- <span class="ndef" data-ndef="14"></span>$\mathbf 1$ — Indicator, $\mathbf 1\{\cdot\}$: 1 if the condition holds, else 0
- <span class="ndef" data-ndef="15"></span>$t$ — Argument of the MGF
- <span class="ndef" data-ndef="16"></span>$s$ — The scaled argument $t/\sqrt N$
- <span class="ndef" data-ndef="17"></span>$u$ — A small number in $\log(1+u)=u+o(u)$
- <span class="ndef" data-ndef="18"></span>$Y_i$ — Standardised $X_i$, $(X_i-\mu)/\sigma$
- <span class="ndef" data-ndef="19"></span>$z$ — A real number, as in $\mathbb P(Z_N\le z)$
- <span class="ndef" data-ndef="20"></span>$g$ — A function of $X$
- <span class="ndef" data-ndef="21"></span>$\theta$ — A parameter indexing a family of functions $g_\theta$
- <span class="ndef" data-ndef="22"></span>$f$ — A density
- <span class="ndef" data-ndef="23"></span>$S$ — Number of heads in the coin example
- <span class="ndef" data-ndef="24"></span>$n$ — Number of trials of a binomial
- <span class="ndef" data-ndef="25"></span>$p$ — Success probability of a binomial
- <span class="ndef" data-ndef="26"></span>$\lambda$ — Rate of a Poisson
- <span class="ndef" data-ndef="27"></span>$\chi^2_\nu$ — Chi-squared distribution with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="28"></span>$\nu$ — Degrees of freedom
- <span class="ndef" data-ndef="29"></span>$d$ — Above an arrow, $\xrightarrow{d}$: convergence in distribution
- <span class="ndef" data-ndef="30"></span>$\boldsymbol\mu$ — Mean vector
- <span class="ndef" data-ndef="31"></span>$\mathbf a$ — A fixed vector
- <span class="ndef" data-ndef="32"></span>$\mathbf 0$ — The zero vector
- <span class="ndef" data-ndef="33"></span>$g_\theta$ — The function $g$ for parameter $\theta$
- <span class="ndef" data-ndef="34"></span>$\hat\theta_N$ — The estimator from $N$ data points
- <span class="ndef" data-ndef="35"></span>$\Sigma$ — Covariance matrix of a random vector
- <span class="ndef" data-ndef="36"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="37"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="38"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="45"></span>$A$ — An event: a subset of $\Omega$ in $\mathbb F$
- <span class="ndef" data-ndef="47"></span>$E$ — An event
- <span class="ndef" data-ndef="51"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="62"></span>$Y$ — A second random variable on the same sample space
- <span class="ndef" data-ndef="66"></span>$T$ — Transpose
- <span class="ndef" data-ndef="68"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="69"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="70"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="71"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="72"></span>$\mathcal N$ — Normal (Gaussian) distribution
- <span class="ndef" data-ndef="74"></span>$i$ — An index
- <span class="ndef" data-ndef="77"></span>$M_{Z_N}(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="78"></span>$M_Y(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$

</div>
