---
description: "Point estimation: bias, variance and MSE, consistency, the sample mean and variance, sampling distributions for normal data, and maximum likelihood."
modified: 2026-01-09
lastmod: 2026-12-10
tags: [statistics, probability]
aliases: [Estimator, Point Estimation, Bias, Mean Squared Error, MSE, Bias-Variance Decomposition, Consistency, Consistent Estimator, Unbiased Estimator, Sample Mean, Sample Variance, Bessel's Correction, Standard Error, Confidence Interval, Maximum Likelihood Estimator]
---

The [[Limit Theorems]] say that averages of data settle at the mean. Turned around, data can be used to estimate an unknown parameter of the distribution that produced them.


---

## Setup

Data ${\htmlData{tip=0}{X_1}},\ldots,{\htmlData{tip=0}{X_N}}$ are drawn <abbr data-full="independent and identically distributed">i.i.d.</abbr> from a distribution that depends on an unknown parameter ${\htmlData{tip=2}{\theta}}$. An **estimator** is any function of the data meant to approximate ${\htmlData{tip=2}{\theta}}$:

$$
{\htmlData{tip=3}{\hat\theta}}={\htmlData{tip=15}{g}}({\htmlData{tip=0}{X_1}},\ldots,{\htmlData{tip=0}{X_N}})
$$

- The **estimator** ${\htmlData{tip=3}{\hat\theta}}$ is a random variable (<abbr data-full="random variable">RV</abbr>): a different sample gives a different value.
- An **estimate** is its value on the observed data, a number.
- Its distribution over repeated samples is its **sampling distribution**. Judging an estimator means judging that distribution.

---

## Bias, Variance and MSE

$$
\operatorname{Bias}({\htmlData{tip=3}{\hat\theta}})={\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=3}{\hat\theta}}]-{\htmlData{tip=2}{\theta}},
\qquad
\operatorname{Var}({\htmlData{tip=3}{\hat\theta}})={\htmlData{tip=82}{\mathbb E}}\big[({\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=3}{\hat\theta}}])^2\big],
\qquad
{\htmlData{tip=9}{\operatorname{MSE}}}({\htmlData{tip=3}{\hat\theta}})={\htmlData{tip=82}{\mathbb E}}\big[({\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=2}{\theta}})^2\big]
$$

- **Bias:** is it right on average? ${\htmlData{tip=3}{\hat\theta}}$ is **unbiased** if ${\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=3}{\hat\theta}}]={\htmlData{tip=2}{\theta}}$ for every ${\htmlData{tip=2}{\theta}}$.
- **Variance:** how much does it scatter from sample to sample?
- **<abbr data-full="mean squared error">MSE</abbr>:** the average squared distance from the truth. It combines both:

$$
\boxed{
{\htmlData{tip=9}{\operatorname{MSE}}}({\htmlData{tip=3}{\hat\theta}})=\operatorname{Var}({\htmlData{tip=3}{\hat\theta}})+\operatorname{Bias}({\htmlData{tip=3}{\hat\theta}})^2
}
$$

> [!proof]- Derivation (3 steps)
> Write ${\htmlData{tip=18}{m}}={\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=3}{\hat\theta}}]$.
>
> **Step 1: add and subtract ${\htmlData{tip=18}{m}}$.** ${\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=2}{\theta}}=({\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=18}{m}})+({\htmlData{tip=18}{m}}-{\htmlData{tip=2}{\theta}})$. The second bracket is a constant: the bias.
>
> **Step 2: square and take expectations.**
>
> $$
> {\htmlData{tip=82}{\mathbb E}}\big[({\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=2}{\theta}})^2\big]={\htmlData{tip=82}{\mathbb E}}\big[({\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=18}{m}})^2\big]+2({\htmlData{tip=18}{m}}-{\htmlData{tip=2}{\theta}})\,{\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=18}{m}}]+({\htmlData{tip=18}{m}}-{\htmlData{tip=2}{\theta}})^2
> $$
>
> **Step 3: the middle term is 0**, since ${\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=3}{\hat\theta}}-{\htmlData{tip=18}{m}}]={\htmlData{tip=18}{m}}-{\htmlData{tip=18}{m}}=0$. The first term is the variance and the last is the squared bias.

**Picture:** darts at a bullseye. Bias is how far the centre of the cluster is from the bullseye. Variance is how spread out the cluster is.

---

## Consistency

${\htmlData{tip=4}{\hat\theta_N}}$ is **consistent** if it converges to ${\htmlData{tip=2}{\theta}}$ in probability as ${\htmlData{tip=1}{N}}$ grows: for every ${\htmlData{tip=22}{\varepsilon}}>0$,

$$
{\htmlData{tip=60}{\mathbb P}}\big(|{\htmlData{tip=4}{\hat\theta_N}}-{\htmlData{tip=2}{\theta}}|\geq{\htmlData{tip=22}{\varepsilon}}\big)\to0
$$

**Sufficient condition:** ${\htmlData{tip=9}{\operatorname{MSE}}}({\htmlData{tip=4}{\hat\theta_N}})\to0$, i.e. both the bias and the variance vanish.

> [!proof]- Why (2 steps)
> **Step 1: square both sides of the event.** $|{\htmlData{tip=4}{\hat\theta_N}}-{\htmlData{tip=2}{\theta}}|\geq{\htmlData{tip=22}{\varepsilon}}$ <abbr data-full="if and only if">iff</abbr> $({\htmlData{tip=4}{\hat\theta_N}}-{\htmlData{tip=2}{\theta}})^2\geq{\htmlData{tip=22}{\varepsilon}}^2$.
>
> **Step 2: Markov's inequality** ([[Limit Theorems#Markov's Inequality|Markov's Inequality]]) on the non-negative <abbr data-full="random variable">RV</abbr> $({\htmlData{tip=4}{\hat\theta_N}}-{\htmlData{tip=2}{\theta}})^2$:
>
> $$
> {\htmlData{tip=60}{\mathbb P}}\big(|{\htmlData{tip=4}{\hat\theta_N}}-{\htmlData{tip=2}{\theta}}|\geq{\htmlData{tip=22}{\varepsilon}}\big)\leq\frac{{\htmlData{tip=82}{\mathbb E}}\big[({\htmlData{tip=4}{\hat\theta_N}}-{\htmlData{tip=2}{\theta}})^2\big]}{{\htmlData{tip=22}{\varepsilon}}^2}=\frac{{\htmlData{tip=9}{\operatorname{MSE}}}({\htmlData{tip=4}{\hat\theta_N}})}{{\htmlData{tip=22}{\varepsilon}}^2}\to0
> $$

Unbiasedness and consistency are different. ${\htmlData{tip=3}{\hat\theta}}={\htmlData{tip=0}{X_1}}$ (ignore all but the first point) is unbiased for ${\htmlData{tip=5}{\mu}}$ but not consistent. $\frac{1}{{\htmlData{tip=1}{N}}+1}\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=0}{X_i}}$ is biased but consistent.

---

## The Sample Mean

$$
{\htmlData{tip=7}{\bar X}}=\frac1{\htmlData{tip=1}{N}}\sum_{{\htmlData{tip=85}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=0}{X_i}},
\qquad
{\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=7}{\bar X}}]={\htmlData{tip=5}{\mu}},
\qquad
\operatorname{Var}({\htmlData{tip=7}{\bar X}})=\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}
$$

(Derived in [[Limit Theorems#Mean and Variance of the Sample Mean|Mean and Variance of the Sample Mean]].) So ${\htmlData{tip=7}{\bar X}}$ is unbiased with ${\htmlData{tip=9}{\operatorname{MSE}}}={\htmlData{tip=6}{\sigma^2}}/{\htmlData{tip=1}{N}}\to0$, hence consistent.

**Standard error:** the standard deviation of an estimator. For ${\htmlData{tip=7}{\bar X}}$ it is ${\htmlData{tip=20}{\sigma}}/\sqrt {\htmlData{tip=1}{N}}$. Since ${\htmlData{tip=20}{\sigma}}$ is usually unknown, it is estimated by ${\htmlData{tip=21}{S}}/\sqrt {\htmlData{tip=1}{N}}$. Halving the standard error takes four times the data.

---

## The Sample Variance

The natural guess, the variance of the sample, divides by ${\htmlData{tip=1}{N}}$:

$$
{\htmlData{tip=42}{\hat\sigma}}^2=\frac1{\htmlData{tip=1}{N}}\sum_{{\htmlData{tip=85}{i}}=1}^{\htmlData{tip=1}{{N}}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}})^2
$$

It is **biased** low:

$$
\boxed{
{\htmlData{tip=82}{\mathbb E}}\Big[\sum_{{\htmlData{tip=85}{i}}=1}^{\htmlData{tip=1}{{N}}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}})^2\Big]=({\htmlData{tip=1}{N}}-1)\,{\htmlData{tip=6}{\sigma^2}}
}
$$

> [!proof]- Derivation (4 steps)
> **Step 1: expand the sum of squares.** Using $\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=0}{X_i}}={\htmlData{tip=1}{N}}{\htmlData{tip=7}{\bar X}}$:
>
> $$
> \sum_{\htmlData{tip=85}{i}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}})^2=\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=0}{X_i}}^2-2{\htmlData{tip=7}{\bar X}}\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=0}{X_i}}+{\htmlData{tip=1}{N}}{\htmlData{tip=7}{\bar X}}^2=\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=0}{X_i}}^2-2{\htmlData{tip=1}{N}}{\htmlData{tip=7}{\bar X}}^2+{\htmlData{tip=1}{N}}{\htmlData{tip=7}{\bar X}}^2=\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=0}{X_i}}^2-{\htmlData{tip=1}{N}}{\htmlData{tip=7}{\bar X}}^2
> $$
>
> **Step 2: second moment of one ${\htmlData{tip=0}{X_i}}$.** From $\operatorname{Var}({\htmlData{tip=44}{X}})={\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=44}{X}}^2]-{\htmlData{tip=5}{\mu}}^2$:
>
> $$
> {\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=0}{X_i}}^2]={\htmlData{tip=6}{\sigma^2}}+{\htmlData{tip=5}{\mu}}^2
> $$
>
> **Step 3: second moment of ${\htmlData{tip=7}{\bar X}}$.** Same identity, with $\operatorname{Var}({\htmlData{tip=7}{\bar X}})={\htmlData{tip=6}{\sigma^2}}/{\htmlData{tip=1}{N}}$:
>
> $$
> {\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=7}{\bar X}}^2]=\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}+{\htmlData{tip=5}{\mu}}^2
> $$
>
> **Step 4: combine.**
>
> $$
> {\htmlData{tip=82}{\mathbb E}}\Big[\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}})^2\Big]={\htmlData{tip=1}{N}}({\htmlData{tip=6}{\sigma^2}}+{\htmlData{tip=5}{\mu}}^2)-{\htmlData{tip=1}{N}}\Big(\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}+{\htmlData{tip=5}{\mu}}^2\Big)={\htmlData{tip=1}{N}}{\htmlData{tip=6}{\sigma^2}}-{\htmlData{tip=6}{\sigma^2}}=({\htmlData{tip=1}{N}}-1){\htmlData{tip=6}{\sigma^2}}
> $$
>
> The ${\htmlData{tip=5}{\mu}}^2$ terms cancel.

So ${\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=42}{\hat\sigma}}^2]=\frac{{\htmlData{tip=1}{N}}-1}{{\htmlData{tip=1}{N}}}{\htmlData{tip=6}{\sigma^2}}$, and dividing by ${\htmlData{tip=1}{N}}-1$ instead fixes the bias (**Bessel's correction**):

$$
\boxed{
{\htmlData{tip=8}{S^2}}=\frac{1}{{\htmlData{tip=1}{N}}-1}\sum_{{\htmlData{tip=85}{i}}=1}^{\htmlData{tip=1}{{N}}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}})^2,
\qquad
{\htmlData{tip=82}{\mathbb E}}[{\htmlData{tip=8}{S^2}}]={\htmlData{tip=6}{\sigma^2}}
}
$$

**Why the sum is too small:** ${\htmlData{tip=7}{\bar X}}$ is the value ${\htmlData{tip=19}{c}}$ that minimises $\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=19}{c}})^2$ (its derivative $-2\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=19}{c}})$ is zero at ${\htmlData{tip=19}{c}}={\htmlData{tip=7}{\bar X}}$). So measuring spread around ${\htmlData{tip=7}{\bar X}}$ gives a smaller sum than measuring around the true ${\htmlData{tip=5}{\mu}}$ would. Equivalently, the ${\htmlData{tip=1}{N}}$ deviations ${\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}}$ always sum to 0, so only ${\htmlData{tip=1}{N}}-1$ of them are free: ${\htmlData{tip=1}{N}}-1$ **degrees of freedom**.

---

## Unbiased Is Not Always Best

A small bias can buy a large drop in variance. Example: estimate ${\htmlData{tip=5}{\mu}}$ with a shrunk mean ${\htmlData{tip=19}{c}}{\htmlData{tip=7}{\bar X}}$, for a constant ${\htmlData{tip=19}{c}}$.

- **Bias:** ${\htmlData{tip=19}{c}}{\htmlData{tip=5}{\mu}}-{\htmlData{tip=5}{\mu}}=({\htmlData{tip=19}{c}}-1){\htmlData{tip=5}{\mu}}$.
- **Variance:** ${\htmlData{tip=19}{c}}^2{\htmlData{tip=6}{\sigma^2}}/{\htmlData{tip=1}{N}}$.
- **<abbr data-full="mean squared error">MSE</abbr>:** ${\htmlData{tip=19}{c}}^2\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}+({\htmlData{tip=19}{c}}-1)^2{\htmlData{tip=5}{\mu}}^2$.

Set the derivative in ${\htmlData{tip=19}{c}}$ to zero:

$$
2{\htmlData{tip=19}{c}}\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}+2({\htmlData{tip=19}{c}}-1){\htmlData{tip=5}{\mu}}^2=0
\implies
{\htmlData{tip=19}{c}}\Big(\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}+{\htmlData{tip=5}{\mu}}^2\Big)={\htmlData{tip=5}{\mu}}^2
\implies
{\htmlData{tip=19}{c}}^*=\frac{{\htmlData{tip=5}{\mu}}^2}{{\htmlData{tip=5}{\mu}}^2+{\htmlData{tip=6}{\sigma^2}}/{\htmlData{tip=1}{N}}}<1
$$

Some shrinkage towards 0 always lowers the <abbr data-full="mean squared error">MSE</abbr> below that of the unbiased ${\htmlData{tip=7}{\bar X}}$ (${\htmlData{tip=19}{c}}=1$). The catch: ${\htmlData{tip=19}{c}}^*$ depends on the unknown ${\htmlData{tip=5}{\mu}}$. Still, it shows that the bias–variance trade-off, not unbiasedness alone, decides what is best.

---

## Sampling Distributions for Normal Data

If the ${\htmlData{tip=0}{X_i}}$ are <abbr data-full="independent and identically distributed">i.i.d.</abbr> ${\htmlData{tip=83}{\mathcal N}}({\htmlData{tip=5}{\mu}},{\htmlData{tip=6}{\sigma^2}})$, the sampling distributions are known exactly:

$$
\boxed{
\begin{aligned}
&{\htmlData{tip=7}{\bar X}}\sim{\htmlData{tip=83}{\mathcal N}}\Big({\htmlData{tip=5}{\mu}},\frac{{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}}\Big)\\
&\frac{({\htmlData{tip=1}{N}}-1){\htmlData{tip=8}{S^2}}}{{\htmlData{tip=6}{\sigma^2}}}\sim{\htmlData{tip=43}{\chi}}^2_{{\htmlData{tip=1}{N}}-1}\\
&{\htmlData{tip=7}{\bar X}}\text{ and }{\htmlData{tip=8}{S^2}}\text{ are independent}
\end{aligned}
}
$$

The first holds because a sum of independent normals is normal ([[Continuous Distributions#General Normal MGF|General Normal MGF]]).

> [!proof]- Derivation of the other two by rotation (5 steps)
> **Step 1: standardise.** ${\htmlData{tip=29}{Y_i}}=({\htmlData{tip=0}{X_i}}-{\htmlData{tip=5}{\mu}})/{\htmlData{tip=20}{\sigma}}$ are <abbr data-full="independent and identically distributed">i.i.d.</abbr> ${\htmlData{tip=83}{\mathcal N}}(0,1)$, i.e. ${\htmlData{tip=30}{\mathbf Y}}\sim{\htmlData{tip=83}{\mathcal N}}({\htmlData{tip=38}{\mathbf 0}},{\htmlData{tip=34}{I_N}})$. Also ${\htmlData{tip=7}{\bar X}}={\htmlData{tip=5}{\mu}}+{\htmlData{tip=20}{\sigma}}{\htmlData{tip=40}{\bar Y}}$ and $\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=0}{X_i}}-{\htmlData{tip=7}{\bar X}})^2={\htmlData{tip=6}{\sigma^2}}\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=29}{Y_i}}-{\htmlData{tip=40}{\bar Y}})^2$.
>
> **Step 2: rotate.** Pick an orthogonal ${\htmlData{tip=1}{N}}\times {\htmlData{tip=1}{N}}$ matrix ${\htmlData{tip=31}{Q}}$ (${\htmlData{tip=31}{Q}}{\htmlData{tip=31}{Q}}^{\htmlData{tip=77}{T}}={\htmlData{tip=34}{I}}$) whose first row is $\frac{1}{\sqrt {\htmlData{tip=1}{N}}}(1,\ldots,1)$. (This row has length 1, and any unit vector can be extended to an orthonormal basis.) Let ${\htmlData{tip=32}{\mathbf W}}={\htmlData{tip=31}{Q}}{\htmlData{tip=30}{\mathbf Y}}$. By [[Multivariate Gaussian#Affine Transformations|Affine Transformations]], ${\htmlData{tip=32}{\mathbf W}}\sim{\htmlData{tip=83}{\mathcal N}}({\htmlData{tip=38}{\mathbf 0}},{\htmlData{tip=31}{Q}}{\htmlData{tip=34}{I}}{\htmlData{tip=31}{Q}}^{\htmlData{tip=77}{T}})={\htmlData{tip=83}{\mathcal N}}({\htmlData{tip=38}{\mathbf 0}},{\htmlData{tip=34}{I}})$: the ${\htmlData{tip=33}{W_i}}$ are again <abbr data-full="independent and identically distributed">i.i.d.</abbr> ${\htmlData{tip=83}{\mathcal N}}(0,1)$.
>
> **Step 3: the first coordinate is the mean.** ${\htmlData{tip=33}{W_1}}=\frac{1}{\sqrt {\htmlData{tip=1}{N}}}\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=29}{Y_i}}=\sqrt {\htmlData{tip=1}{N}}\,{\htmlData{tip=40}{\bar Y}}$.
>
> **Step 4: the rest carry the spread.** A rotation preserves length, so $\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=33}{W_i}}^2=\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=29}{Y_i}}^2$. Then, by Step 1 of the bias derivation above,
>
> $$
> \sum_{{\htmlData{tip=85}{i}}=2}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=33}{W_i}}^2=\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=29}{Y_i}}^2-{\htmlData{tip=1}{N}}{\htmlData{tip=40}{\bar Y}}^2=\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=29}{Y_i}}-{\htmlData{tip=40}{\bar Y}})^2=\frac{({\htmlData{tip=1}{N}}-1){\htmlData{tip=8}{S^2}}}{{\htmlData{tip=6}{\sigma^2}}}
> $$
>
> **Step 5: read off.** The left side is a sum of ${\htmlData{tip=1}{N}}-1$ squared independent standard normals, so it is ${\htmlData{tip=43}{\chi}}^2_{{\htmlData{tip=1}{N}}-1}$. It uses only ${\htmlData{tip=33}{W_2}},\ldots,{\htmlData{tip=33}{W_N}}$, which are independent of ${\htmlData{tip=33}{W_1}}$. So ${\htmlData{tip=8}{S^2}}$ is independent of ${\htmlData{tip=33}{W_1}}$, and hence of ${\htmlData{tip=7}{\bar X}}={\htmlData{tip=5}{\mu}}+{\htmlData{tip=20}{\sigma}} {\htmlData{tip=33}{W_1}}/\sqrt {\htmlData{tip=1}{N}}$.

### The t-Statistic

Replacing the unknown ${\htmlData{tip=20}{\sigma}}$ by ${\htmlData{tip=21}{S}}$ in the standardised mean gives a Student's ${\htmlData{tip=75}{t}}$:

$$
\boxed{
{\htmlData{tip=36}{T}}=\frac{\sqrt {\htmlData{tip=1}{N}}({\htmlData{tip=7}{\bar X}}-{\htmlData{tip=5}{\mu}})}{{\htmlData{tip=21}{S}}}\sim {\htmlData{tip=13}{t_{N-1}}}
}
$$

> [!proof]- Derivation
> Divide top and bottom by ${\htmlData{tip=20}{\sigma}}$:
>
> $$
> {\htmlData{tip=36}{T}}=\frac{\sqrt {\htmlData{tip=1}{N}}({\htmlData{tip=7}{\bar X}}-{\htmlData{tip=5}{\mu}})/{\htmlData{tip=20}{\sigma}}}{\sqrt{\dfrac{({\htmlData{tip=1}{N}}-1){\htmlData{tip=8}{S^2}}/{\htmlData{tip=6}{\sigma^2}}}{{\htmlData{tip=1}{N}}-1}}}=\frac{{\htmlData{tip=14}{Z}}}{\sqrt{{\htmlData{tip=35}{V}}/({\htmlData{tip=1}{N}}-1)}}
> $$
>
> with ${\htmlData{tip=14}{Z}}\sim{\htmlData{tip=83}{\mathcal N}}(0,1)$ and ${\htmlData{tip=35}{V}}\sim{\htmlData{tip=43}{\chi}}^2_{{\htmlData{tip=1}{N}}-1}$ independent. That is the definition of ${\htmlData{tip=13}{t_{N-1}}}$ ([[Continuous Distributions#Student's t-Distribution|Student's t-Distribution]]).

### Confidence Interval for the Mean

Let ${\htmlData{tip=19}{c}}$ be the point with ${\htmlData{tip=60}{\mathbb P}}(|{\htmlData{tip=36}{T}}|\leq {\htmlData{tip=19}{c}})=0.95$ for ${\htmlData{tip=36}{T}}\sim {\htmlData{tip=13}{t_{N-1}}}$ (from tables; ${\htmlData{tip=19}{c}}\approx1.96$ for large ${\htmlData{tip=1}{N}}$). Then

$$
0.95={\htmlData{tip=60}{\mathbb P}}\Big(-{\htmlData{tip=19}{c}}\leq\frac{\sqrt {\htmlData{tip=1}{N}}({\htmlData{tip=7}{\bar X}}-{\htmlData{tip=5}{\mu}})}{{\htmlData{tip=21}{S}}}\leq {\htmlData{tip=19}{c}}\Big)={\htmlData{tip=60}{\mathbb P}}\Big({\htmlData{tip=7}{\bar X}}-{\htmlData{tip=19}{c}}\frac{{\htmlData{tip=21}{S}}}{\sqrt {\htmlData{tip=1}{N}}}\leq{\htmlData{tip=5}{\mu}}\leq{\htmlData{tip=7}{\bar X}}+{\htmlData{tip=19}{c}}\frac{{\htmlData{tip=21}{S}}}{\sqrt {\htmlData{tip=1}{N}}}\Big)
$$

The second form multiplies through by ${\htmlData{tip=21}{S}}/\sqrt {\htmlData{tip=1}{N}}$ and rearranges for ${\htmlData{tip=5}{\mu}}$. So ${\htmlData{tip=7}{\bar X}}\pm {\htmlData{tip=19}{c}}\,{\htmlData{tip=21}{S}}/\sqrt {\htmlData{tip=1}{N}}$ is a **95% confidence interval**.

**Interpretation:** ${\htmlData{tip=5}{\mu}}$ is fixed and the interval is random. Over many repeated samples, 95% of the intervals built this way contain ${\htmlData{tip=5}{\mu}}$. For non-normal data and large ${\htmlData{tip=1}{N}}$, the [[Limit Theorems#Central Limit Theorem|Central Limit Theorem]] makes this approximately right anyway.

---

## Maximum Likelihood Estimators

A general recipe for building estimators. The **likelihood** is the joint density (or <abbr data-full="probability mass function">PMF</abbr>, probability mass function) of the observed data, viewed as a function of ${\htmlData{tip=2}{\theta}}$:

$$
{\htmlData{tip=10}{L}}({\htmlData{tip=2}{\theta}})=\prod_{{\htmlData{tip=85}{i}}=1}^{\htmlData{tip=1}{{N}}}{\htmlData{tip=17}{p_\theta}}({\htmlData{tip=16}{x_i}}),
\qquad
{\htmlData{tip=11}{\ell}}({\htmlData{tip=2}{\theta}})=\log {\htmlData{tip=10}{L}}({\htmlData{tip=2}{\theta}})=\sum_{{\htmlData{tip=85}{i}}=1}^{\htmlData{tip=1}{{N}}}\log {\htmlData{tip=17}{p_\theta}}({\htmlData{tip=16}{x_i}})
$$

The **maximum likelihood estimator** is ${\htmlData{tip=3}{\hat\theta}}=\operatorname{argmax}_{\htmlData{tip=2}{\theta}}{\htmlData{tip=11}{\ell}}({\htmlData{tip=2}{\theta}})$: the parameter under which the observed data were most probable. The log turns the product into a sum and doesn't move the maximum, since $\log$ is increasing.

### Bernoulli

Data: ${\htmlData{tip=1}{N}}$ trials with ${\htmlData{tip=24}{k}}$ successes.

- **Log-likelihood:** each success contributes $\log {\htmlData{tip=23}{p}}$, each failure $\log(1-{\htmlData{tip=23}{p}})$, so ${\htmlData{tip=11}{\ell}}({\htmlData{tip=23}{p}})={\htmlData{tip=24}{k}}\log {\htmlData{tip=23}{p}}+({\htmlData{tip=1}{N}}-{\htmlData{tip=24}{k}})\log(1-{\htmlData{tip=23}{p}})$.
- **Derivative:** ${\htmlData{tip=11}{\ell}}'({\htmlData{tip=23}{p}})=\dfrac {\htmlData{tip=24}{k}}{\htmlData{tip=23}{p}}-\dfrac{{\htmlData{tip=1}{N}}-{\htmlData{tip=24}{k}}}{1-{\htmlData{tip=23}{p}}}$.
- **Set to zero:** ${\htmlData{tip=24}{k}}(1-{\htmlData{tip=23}{p}})=({\htmlData{tip=1}{N}}-{\htmlData{tip=24}{k}}){\htmlData{tip=23}{p}}\implies {\htmlData{tip=24}{k}}={\htmlData{tip=1}{N}}{\htmlData{tip=23}{p}}\implies{\htmlData{tip=39}{\hat p}}=\dfrac {\htmlData{tip=24}{k}}{\htmlData{tip=1}{N}}$.
- **Check:** ${\htmlData{tip=11}{\ell}}''({\htmlData{tip=23}{p}})=-\dfrac{{\htmlData{tip=24}{k}}}{{\htmlData{tip=23}{p}}^2}-\dfrac{{\htmlData{tip=1}{N}}-{\htmlData{tip=24}{k}}}{(1-{\htmlData{tip=23}{p}})^2}<0$, a maximum.

The observed fraction of successes, which is unbiased.

### Exponential

- **Log-likelihood:** ${\htmlData{tip=11}{\ell}}({\htmlData{tip=25}{\lambda}})=\sum_{\htmlData{tip=85}{i}}\big(\log{\htmlData{tip=25}{\lambda}}-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=16}{x_i}}\big)={\htmlData{tip=1}{N}}\log{\htmlData{tip=25}{\lambda}}-{\htmlData{tip=25}{\lambda}}\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=16}{x_i}}$.
- **Derivative:** $\dfrac {\htmlData{tip=1}{N}}{\htmlData{tip=25}{\lambda}}-\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=16}{x_i}}=0\implies{\htmlData{tip=26}{\hat\lambda}}=\dfrac{{\htmlData{tip=1}{N}}}{\sum_{\htmlData{tip=85}{i}}{\htmlData{tip=16}{x_i}}}=\dfrac{1}{{\htmlData{tip=41}{\bar x}}}$.

Mean waiting time ${\htmlData{tip=41}{\bar x}}$, so the rate is its reciprocal.

### Normal

$$
{\htmlData{tip=11}{\ell}}({\htmlData{tip=5}{\mu}},{\htmlData{tip=6}{\sigma^2}})=-\frac {\htmlData{tip=1}{N}}2\log(2{\htmlData{tip=80}{\pi}})-\frac {\htmlData{tip=1}{N}}2\log{\htmlData{tip=6}{\sigma^2}}-\frac{1}{2{\htmlData{tip=6}{\sigma^2}}}\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=16}{x_i}}-{\htmlData{tip=5}{\mu}})^2
$$

- **In ${\htmlData{tip=5}{\mu}}$:** only the last term depends on it. Its derivative is $\frac{1}{{\htmlData{tip=6}{\sigma^2}}}\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=16}{x_i}}-{\htmlData{tip=5}{\mu}})=0$, so ${\htmlData{tip=27}{\hat\mu}}={\htmlData{tip=41}{\bar x}}$.
- **In ${\htmlData{tip=28}{v}}={\htmlData{tip=6}{\sigma^2}}$:** $-\dfrac{{\htmlData{tip=1}{N}}}{2{\htmlData{tip=28}{v}}}+\dfrac{1}{2{\htmlData{tip=28}{v}}^2}\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=16}{x_i}}-{\htmlData{tip=27}{\hat\mu}})^2=0$. Multiply by $2{\htmlData{tip=28}{v}}^2$: $-{\htmlData{tip=1}{N}}{\htmlData{tip=28}{v}}+\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=16}{x_i}}-{\htmlData{tip=41}{\bar x}})^2=0$, so ${\htmlData{tip=42}{\hat\sigma}}^2=\dfrac1{\htmlData{tip=1}{N}}\sum_{\htmlData{tip=85}{i}}({\htmlData{tip=16}{x_i}}-{\htmlData{tip=41}{\bar x}})^2$.

The maximum likelihood variance divides by ${\htmlData{tip=1}{N}}$, so it is the biased ${\htmlData{tip=42}{\hat\sigma}}^2$ from above. Maximum likelihood estimators are often biased in small samples, but under mild conditions they are consistent, and their bias vanishes as ${\htmlData{tip=1}{N}}\to\infty$ (as $\frac{{\htmlData{tip=1}{N}}-1}{{\htmlData{tip=1}{N}}}\to1$ here).



<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X_i$ — The $i$-th data point; the sample is i.i.d. (independent and identically distributed)
- <span class="ndef" data-ndef="1"></span>$N$ — Sample size
- <span class="ndef" data-ndef="2"></span>$\theta$ — An unknown, fixed parameter of their distribution
- <span class="ndef" data-ndef="3"></span>$\hat\theta$ — An estimator: a function of the sample, so itself an RV
- <span class="ndef" data-ndef="4"></span>$\hat\theta_N$ — The estimator built from $N$ data points
- <span class="ndef" data-ndef="5"></span>$\mu$ — Mean of each $X_i$
- <span class="ndef" data-ndef="6"></span>$\sigma^2$ — Variance of each $X_i$
- <span class="ndef" data-ndef="7"></span>$\bar X$ — Sample mean, $\frac1N\sum_iX_i$
- <span class="ndef" data-ndef="8"></span>$S^2$ — Sample variance, $\frac{1}{N-1}\sum_i(X_i-\bar X)^2$
- <span class="ndef" data-ndef="9"></span>$\operatorname{MSE}$ — Mean squared error
- <span class="ndef" data-ndef="10"></span>$L$ — Likelihood
- <span class="ndef" data-ndef="11"></span>$\ell$ — Log-likelihood
- <span class="ndef" data-ndef="13"></span>$t_\nu$ — Student's $t$ distribution, $\nu$ degrees of freedom
- <span class="ndef" data-ndef="14"></span>$Z$ — A standard normal RV, $\mathcal N(0,1)$
- <span class="ndef" data-ndef="15"></span>$g$ — The function of the sample that defines an estimator
- <span class="ndef" data-ndef="16"></span>$x_i$ — Observed value of $X_i$
- <span class="ndef" data-ndef="17"></span>$p_\theta$ — Density (or PMF) of the data when the parameter is $\theta$
- <span class="ndef" data-ndef="18"></span>$m$ — Mean of the estimator, $\mathbb E[\hat\theta]$
- <span class="ndef" data-ndef="19"></span>$c$ — A constant (a candidate centre)
- <span class="ndef" data-ndef="20"></span>$\sigma$ — Standard deviation of each $X_i$
- <span class="ndef" data-ndef="21"></span>$S$ — Sample standard deviation, $\sqrt{S^2}$
- <span class="ndef" data-ndef="22"></span>$\varepsilon$ — A tolerance, $\varepsilon>0$
- <span class="ndef" data-ndef="23"></span>$p$ — Success probability of a Bernoulli
- <span class="ndef" data-ndef="24"></span>$k$ — Number of successes
- <span class="ndef" data-ndef="25"></span>$\lambda$ — Rate of an exponential
- <span class="ndef" data-ndef="26"></span>$\hat\lambda$ — Maximum likelihood estimate of $\lambda$
- <span class="ndef" data-ndef="27"></span>$\hat\mu$ — Estimate of $\mu$
- <span class="ndef" data-ndef="28"></span>$v$ — Shorthand for the variance $\sigma^2$
- <span class="ndef" data-ndef="29"></span>$Y_i$ — Standardised $X_i$, $(X_i-\mu)/\sigma$
- <span class="ndef" data-ndef="30"></span>$\mathbf Y$ — The vector $(Y_1,\ldots,Y_N)$
- <span class="ndef" data-ndef="31"></span>$Q$ — An orthogonal matrix, $QQ^T=I$
- <span class="ndef" data-ndef="32"></span>$\mathbf W$ — Rotated vector $Q\mathbf Y$
- <span class="ndef" data-ndef="33"></span>$W_i$ — The $i$-th entry of $\mathbf W$
- <span class="ndef" data-ndef="34"></span>$I$ — Identity matrix
- <span class="ndef" data-ndef="35"></span>$V$ — A chi-squared random variable
- <span class="ndef" data-ndef="36"></span>$T$ — The $t$ statistic $\sqrt N(\bar X-\mu)/S$
- <span class="ndef" data-ndef="38"></span>$\mathbf 0$ — The zero vector
- <span class="ndef" data-ndef="39"></span>$\hat p$ — Maximum likelihood estimate of $p$
- <span class="ndef" data-ndef="40"></span>$\bar Y$ — Average of the $Y_i$
- <span class="ndef" data-ndef="41"></span>$\bar x$ — Average of the observed $x_i$
- <span class="ndef" data-ndef="42"></span>$\hat\sigma$ — Maximum likelihood estimate of $\sigma$; $\hat\sigma^2$ estimates $\sigma^2$
- <span class="ndef" data-ndef="43"></span>$\chi$ — As $\chi^2_\nu$: the chi-squared distribution with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="44"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="60"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="75"></span>$t$ — Variable of integration
- <span class="ndef" data-ndef="77"></span>$T$ — Transpose
- <span class="ndef" data-ndef="80"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="82"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="83"></span>$\mathcal N$ — Normal (Gaussian) distribution
- <span class="ndef" data-ndef="85"></span>$i$ — An index

</div>
