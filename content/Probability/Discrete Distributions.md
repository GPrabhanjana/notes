---
description: "Uniform, Bernoulli, binomial, geometric, negative binomial, Poisson, categorical and multinomial distributions, with means, variances and MGFs derived."
modified: 2026-01-03
lastmod: 2026-12-10
tags: [probability, distributions]
aliases: [PMF, Probability Mass Function, Bernoulli Distribution, Binomial Distribution, Geometric Distribution, Negative Binomial Distribution, Poisson Distribution, Discrete Uniform Distribution, Categorical Distribution, Multinomial Distribution]
---

The moment generating function (<abbr data-full="moment generating function">MGF</abbr>) is ${\htmlData{tip=10}{M_X(t)}}={\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=57}{e}}^{{\htmlData{tip=13}{t}}{\htmlData{tip=0}{X}}}]$. The mean is $\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=12}{k}}\,{\htmlData{tip=1}{p_X(k)}}$, the variance is ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]^2$, and the derivatives of the <abbr data-full="moment generating function">MGF</abbr> at ${\htmlData{tip=13}{t}}=0$ are the moments, ${\htmlData{tip=10}{M_X}}'(0)={\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]$ and ${\htmlData{tip=10}{M_X}}''(0)={\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]$; the derivations use whichever is quickest.


---

## Probability Mass Function

A **discrete** random variable (<abbr data-full="random variable">RV</abbr>) takes values in a finite or countable set. Its distribution is described by the **probability mass function (<abbr data-full="probability mass function">PMF</abbr>)**:

$$
{\htmlData{tip=1}{p_X(k)}}={\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=12}{k}}),
\qquad
{\htmlData{tip=1}{p_X(k)}}\geq0,
\qquad
\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=1}{p_X(k)}}=1
$$

Unlike a density, ${\htmlData{tip=1}{p_X(k)}}$ **is** a probability, so it is at most 1. Mean and variance are sums: ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=12}{k}}\,{\htmlData{tip=1}{p_X(k)}}$ (see [[Expectation and Moments]]).

**Useful sums** used below:

| Sum                                                    | Value                         |
| ------------------------------------------------------ | ----------------------------- |
| $\sum_{{\htmlData{tip=12}{k}}=1}^{\htmlData{tip=7}{{n}}}{\htmlData{tip=12}{k}}$                                      | $\frac{{\htmlData{tip=7}{n}}({\htmlData{tip=7}{n}}+1)}{2}$            |
| $\sum_{{\htmlData{tip=12}{k}}=1}^{\htmlData{tip=7}{{n}}}{\htmlData{tip=12}{k}}^2$                                    | $\frac{{\htmlData{tip=7}{n}}({\htmlData{tip=7}{n}}+1)(2{\htmlData{tip=7}{n}}+1)}{6}$      |
| $\sum_{{\htmlData{tip=12}{k}}=0}^{\infty}{\htmlData{tip=18}{z}}^{\htmlData{tip=12}{k}}$, $\lvert {\htmlData{tip=18}{z}}\rvert<1$           | $\frac{1}{1-{\htmlData{tip=18}{z}}}$ (geometric)   |
| $\sum_{{\htmlData{tip=12}{k}}=0}^{\infty}\frac{{\htmlData{tip=19}{y}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}$                    | ${\htmlData{tip=57}{e}}^{\htmlData{tip=19}{y}}$ (exponential series)    |
| $\sum_{{\htmlData{tip=12}{k}}=0}^{\htmlData{tip=7}{{n}}}{\htmlData{tip=9}{\binom nk}}{\htmlData{tip=20}{a}}^{\htmlData{tip=12}{k}}{\htmlData{tip=21}{b}}^{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}}$                    | $({\htmlData{tip=20}{a}}+{\htmlData{tip=21}{b}})^{\htmlData{tip=7}{n}}$ (binomial theorem)  |

---

## Discrete Summary

| Distribution             | Values           | <abbr data-full="probability mass function">PMF</abbr> ${\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=12}{k}})$                     | Mean            | Variance             | <abbr data-full="moment generating function">MGF</abbr> ${\htmlData{tip=10}{M_X(t)}}$                             |
| ------------------------ | ---------------- | ---------------------------------------- | --------------- | -------------------- | ---------------------------------------- |
| Uniform$\{1..{\htmlData{tip=7}{n}}\}$        | $1,\ldots,{\htmlData{tip=7}{n}}$     | $\frac1{\htmlData{tip=7}{n}}$                                | $\frac{{\htmlData{tip=7}{n}}+1}{2}$ | $\frac{{\htmlData{tip=7}{n}}^2-1}{12}$   | $\frac{{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}({\htmlData{tip=57}{e}}^{{\htmlData{tip=7}{n}}{\htmlData{tip=13}{t}}}-1)}{{\htmlData{tip=7}{n}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}$         |
| Bernoulli$({\htmlData{tip=2}{p}})$           | $0,1$            | ${\htmlData{tip=2}{p}}^{\htmlData{tip=12}{k}} {\htmlData{tip=3}{q}}^{1-{\htmlData{tip=12}{k}}}$                            | ${\htmlData{tip=2}{p}}$             | ${\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}}$                 | ${\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}$                                 |
| Binomial$({\htmlData{tip=7}{n}},{\htmlData{tip=2}{p}})$          | $0,\ldots,{\htmlData{tip=7}{n}}$     | ${\htmlData{tip=9}{\binom nk}}{\htmlData{tip=2}{p}}^{\htmlData{tip=12}{k}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}}$                    | ${\htmlData{tip=7}{n}}{\htmlData{tip=2}{p}}$            | ${\htmlData{tip=7}{n}}{\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}}$                | $({\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{\htmlData{tip=7}{n}}$                             |
| Geometric$({\htmlData{tip=2}{p}})$           | $1,2,\ldots$     | ${\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}{\htmlData{tip=2}{p}}$                               | $\frac1{\htmlData{tip=2}{p}}$       | $\frac{{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}$      | $\frac{{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}{1-{\htmlData{tip=3}{q}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}$, ${\htmlData{tip=13}{t}}<-\log {\htmlData{tip=3}{q}}$       |
| Negative binomial$({\htmlData{tip=25}{r}},{\htmlData{tip=2}{p}})$ | ${\htmlData{tip=25}{r}},{\htmlData{tip=25}{r}}+1,\ldots$   | $\binom{{\htmlData{tip=12}{k}}-1}{{\htmlData{tip=25}{r}}-1}{\htmlData{tip=2}{p}}^{\htmlData{tip=25}{r}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-{\htmlData{tip=25}{r}}}$             | $\frac {\htmlData{tip=25}{r}}{\htmlData{tip=2}{p}}$      | $\frac{{\htmlData{tip=25}{r}}{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}$     | $\Big(\frac{{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}{1-{\htmlData{tip=3}{q}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}\Big)^{\htmlData{tip=25}{r}}$        |
| Poisson$({\htmlData{tip=8}{\lambda}})$       | $0,1,2,\ldots$   | ${\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}$       | ${\htmlData{tip=8}{\lambda}}$       | ${\htmlData{tip=8}{\lambda}}$            | ${\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}$                     |

---

## Discrete Uniform

**Story:** ${\htmlData{tip=7}{n}}$ equally likely outcomes $1,\ldots,{\htmlData{tip=7}{n}}$ (a fair die has ${\htmlData{tip=7}{n}}=6$). ${\htmlData{tip=1}{p_X(k)}}=\frac1{\htmlData{tip=7}{n}}$.

$$
{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\frac{{\htmlData{tip=7}{n}}+1}{2},
\qquad
\operatorname{Var}({\htmlData{tip=0}{X}})=\frac{{\htmlData{tip=7}{n}}^2-1}{12}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: mean.** ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\frac1{\htmlData{tip=7}{n}}\sum_{{\htmlData{tip=12}{k}}=1}^{\htmlData{tip=7}{{n}}}{\htmlData{tip=12}{k}}=\frac1{\htmlData{tip=7}{n}}\cdot\frac{{\htmlData{tip=7}{n}}({\htmlData{tip=7}{n}}+1)}{2}=\frac{{\htmlData{tip=7}{n}}+1}{2}$.
>
> **Step 2: second moment.** ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]=\frac1{\htmlData{tip=7}{n}}\sum_{{\htmlData{tip=12}{k}}=1}^{\htmlData{tip=7}{{n}}}{\htmlData{tip=12}{k}}^2=\frac1{\htmlData{tip=7}{n}}\cdot\frac{{\htmlData{tip=7}{n}}({\htmlData{tip=7}{n}}+1)(2{\htmlData{tip=7}{n}}+1)}{6}=\frac{({\htmlData{tip=7}{n}}+1)(2{\htmlData{tip=7}{n}}+1)}{6}$.
>
> **Step 3: variance** $={\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-{\htmlData{tip=23}{\mu}}^2$. Put both over 12 and factor out $({\htmlData{tip=7}{n}}+1)$:
>
> $$
> \frac{({\htmlData{tip=7}{n}}+1)(2{\htmlData{tip=7}{n}}+1)}{6}-\frac{({\htmlData{tip=7}{n}}+1)^2}{4}
> =\frac{({\htmlData{tip=7}{n}}+1)\big[2(2{\htmlData{tip=7}{n}}+1)-3({\htmlData{tip=7}{n}}+1)\big]}{12}
> =\frac{({\htmlData{tip=7}{n}}+1)({\htmlData{tip=7}{n}}-1)}{12}
> =\frac{{\htmlData{tip=7}{n}}^2-1}{12}
> $$
>
> Check with a die (${\htmlData{tip=7}{n}}=6$): $\frac{35}{12}$.

---

## Bernoulli

**Story:** one trial, success (1) with probability ${\htmlData{tip=2}{p}}$, failure (0) with probability ${\htmlData{tip=3}{q}}=1-{\htmlData{tip=2}{p}}$. Compactly, ${\htmlData{tip=1}{p_X(k)}}={\htmlData{tip=2}{p}}^{\htmlData{tip=12}{k}}{\htmlData{tip=3}{q}}^{1-{\htmlData{tip=12}{k}}}$ for ${\htmlData{tip=12}{k}}\in\{0,1\}$ (plug in ${\htmlData{tip=12}{k}}=1$ and ${\htmlData{tip=12}{k}}=0$ to check).

- Mean: ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=0\cdot {\htmlData{tip=3}{q}}+1\cdot {\htmlData{tip=2}{p}}={\htmlData{tip=2}{p}}$.
- Variance: ${\htmlData{tip=0}{X}}^2={\htmlData{tip=0}{X}}$, so ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]={\htmlData{tip=2}{p}}$, and $\operatorname{Var}({\htmlData{tip=0}{X}})={\htmlData{tip=2}{p}}-{\htmlData{tip=2}{p}}^2={\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}}$.
- <abbr data-full="moment generating function">MGF</abbr>: ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=57}{e}}^{{\htmlData{tip=13}{t}}{\htmlData{tip=0}{X}}}]={\htmlData{tip=3}{q}}\,{\htmlData{tip=57}{e}}^0+{\htmlData{tip=2}{p}}\,{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}={\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}$.

The variance ${\htmlData{tip=2}{p}}(1-{\htmlData{tip=2}{p}})$ is largest at ${\htmlData{tip=2}{p}}=\frac12$ (value $\frac14$) and zero at ${\htmlData{tip=2}{p}}\in\{0,1\}$, where there is no randomness.

Any indicator ${\htmlData{tip=17}{\mathbf 1}}\{{\htmlData{tip=35}{A}}\}$ is Bernoulli with ${\htmlData{tip=2}{p}}={\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=35}{A}})$.

---

## Binomial

**Story:** the number of successes in ${\htmlData{tip=7}{n}}$ independent Bernoulli(${\htmlData{tip=2}{p}}$) trials. ${\htmlData{tip=0}{X}}={\htmlData{tip=29}{X_1}}+\cdots+{\htmlData{tip=29}{X_n}}$ with ${\htmlData{tip=29}{X_i}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> Bernoulli(${\htmlData{tip=2}{p}}$).

$$
\boxed{
{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=12}{k}})={\htmlData{tip=9}{\binom nk}}{\htmlData{tip=2}{p}}^{\htmlData{tip=12}{k}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}},\qquad {\htmlData{tip=12}{k}}=0,1,\ldots,{\htmlData{tip=7}{n}}
}
$$

> [!proof]- Why this <abbr data-full="probability mass function">PMF</abbr> (2 steps)
> **Step 1: one particular sequence.** A specific sequence with ${\htmlData{tip=12}{k}}$ successes and ${\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}$ failures, e.g. SSF…F, has probability ${\htmlData{tip=2}{p}}^{\htmlData{tip=12}{k}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}}$, by independence (multiply the probabilities of each trial).
>
> **Step 2: count the sequences.** Every sequence with ${\htmlData{tip=12}{k}}$ successes has this same probability. There are ${\htmlData{tip=9}{\binom nk}}$ of them (choose which ${\htmlData{tip=12}{k}}$ of the ${\htmlData{tip=7}{n}}$ positions are successes). Add them up.
>
> **It sums to 1** by the binomial theorem: $\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=9}{\binom nk}}{\htmlData{tip=2}{p}}^{\htmlData{tip=12}{k}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}}=({\htmlData{tip=2}{p}}+{\htmlData{tip=3}{q}})^{\htmlData{tip=7}{n}}=1^{\htmlData{tip=7}{n}}=1$.

$$
{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]={\htmlData{tip=7}{n}}{\htmlData{tip=2}{p}},
\qquad
\operatorname{Var}({\htmlData{tip=0}{X}})={\htmlData{tip=7}{n}}{\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}},
\qquad
{\htmlData{tip=10}{M_X(t)}}=({\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{\htmlData{tip=7}{n}}
$$

> [!proof]- Derivation via the sum (3 steps)
> **Step 1: mean** (linearity): ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{\htmlData{tip=63}{i}}{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=29}{X_i}}]={\htmlData{tip=7}{n}}\cdot {\htmlData{tip=2}{p}}$.
>
> **Step 2: variance.** The trials are independent, so variances add ([[Expectation and Moments#Variance of a Sum|Variance of a Sum]]): $\operatorname{Var}({\htmlData{tip=0}{X}})=\sum_{\htmlData{tip=63}{i}}\operatorname{Var}({\htmlData{tip=29}{X_i}})={\htmlData{tip=7}{n}}\cdot {\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}}$.
>
> **Step 3: <abbr data-full="moment generating function">MGF</abbr>.** For independent <abbr data-full="random variables">RVs</abbr> the <abbr data-full="moment generating function">MGF</abbr> of a sum is the product ([[Expectation and Moments#MGF of a Sum|MGF of a Sum]]): $({\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{\htmlData{tip=7}{n}}$.
>
> Doing these directly from the <abbr data-full="probability mass function">PMF</abbr> needs messy binomial-coefficient sums. Writing ${\htmlData{tip=0}{X}}$ as a sum avoids them.

**Sum of binomials:** if ${\htmlData{tip=0}{X}}\sim\text{Bin}({\htmlData{tip=7}{n}},{\htmlData{tip=2}{p}})$ and ${\htmlData{tip=22}{Y}}\sim\text{Bin}({\htmlData{tip=14}{m}},{\htmlData{tip=2}{p}})$ are independent, with the **same** ${\htmlData{tip=2}{p}}$, then ${\htmlData{tip=0}{X}}+{\htmlData{tip=22}{Y}}\sim\text{Bin}({\htmlData{tip=7}{n}}+{\htmlData{tip=14}{m}},{\htmlData{tip=2}{p}})$: it is just ${\htmlData{tip=7}{n}}+{\htmlData{tip=14}{m}}$ trials. (<abbr data-full="moment generating function">MGF</abbr>: $({\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{\htmlData{tip=7}{n}}({\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{\htmlData{tip=14}{m}}=({\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{{\htmlData{tip=7}{n}}+{\htmlData{tip=14}{m}}}$.)

**Example:** 10 fair coin flips. ${\htmlData{tip=41}{\mathbb P}}(\text{exactly 5 heads})=\binom{10}{5}\frac{1}{2^{10}}=\frac{252}{1024}\approx0.246$. Mean 5, variance 2.5.

---

## Geometric

**Story:** repeat independent Bernoulli(${\htmlData{tip=2}{p}}$) trials; ${\htmlData{tip=0}{X}}$ is the number of the trial on which the **first** success happens.

$$
\boxed{{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=12}{k}})={\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}{\htmlData{tip=2}{p}},\qquad {\htmlData{tip=12}{k}}=1,2,\ldots}
$$

${\htmlData{tip=12}{k}}-1$ failures, each with probability ${\htmlData{tip=3}{q}}$, then one success. **It sums to 1:** $\sum_{{\htmlData{tip=12}{k}}\geq1}{\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}{\htmlData{tip=2}{p}}={\htmlData{tip=2}{p}}\cdot\frac{1}{1-{\htmlData{tip=3}{q}}}=\frac {\htmlData{tip=2}{p}}{\htmlData{tip=2}{p}}=1$.

(Some books count failures before the first success, ${\htmlData{tip=22}{Y}}={\htmlData{tip=0}{X}}-1\in\{0,1,\ldots\}$. Then the mean is $\frac {\htmlData{tip=3}{q}}{\htmlData{tip=2}{p}}$ and the variance is unchanged.)

**Tail:** ${\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=12}{k}})={\htmlData{tip=3}{q}}^{\htmlData{tip=12}{k}}$: the first ${\htmlData{tip=12}{k}}$ trials all failed.

$$
{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\frac1{\htmlData{tip=2}{p}},
\qquad
\operatorname{Var}({\htmlData{tip=0}{X}})=\frac{{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}
$$

> [!proof]- Derivation (4 steps)
> **Step 1: mean via the tail-sum formula** ([[Expectation and Moments#Tail-Sum Formula|Tail-Sum Formula]]). ${\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}\geq {\htmlData{tip=12}{k}})={\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=12}{k}}-1)={\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}$, so
>
> $$
> {\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{{\htmlData{tip=12}{k}}=1}^{\infty}{\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}=\frac{1}{1-{\htmlData{tip=3}{q}}}=\frac1{\htmlData{tip=2}{p}}
> $$
>
> **Step 2: differentiate the geometric series** to get the sums needed for the second moment. Start from $\sum_{{\htmlData{tip=12}{k}}\geq0}{\htmlData{tip=3}{q}}^{\htmlData{tip=12}{k}}=\frac{1}{1-{\htmlData{tip=3}{q}}}$. Differentiate in ${\htmlData{tip=3}{q}}$ twice:
>
> $$
> \sum_{{\htmlData{tip=12}{k}}\geq1}{\htmlData{tip=12}{k}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}=\frac{1}{(1-{\htmlData{tip=3}{q}})^2},
> \qquad
> \sum_{{\htmlData{tip=12}{k}}\geq2}{\htmlData{tip=12}{k}}({\htmlData{tip=12}{k}}-1){\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-2}=\frac{2}{(1-{\htmlData{tip=3}{q}})^3}
> $$
>
> **Step 3: the factorial moment** ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}({\htmlData{tip=0}{X}}-1)]$:
>
> $$
> {\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}({\htmlData{tip=0}{X}}-1)]=\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=12}{k}}({\htmlData{tip=12}{k}}-1){\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}{\htmlData{tip=2}{p}}={\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}}\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=12}{k}}({\htmlData{tip=12}{k}}-1){\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-2}={\htmlData{tip=2}{p}}{\htmlData{tip=3}{q}}\cdot\frac{2}{{\htmlData{tip=2}{p}}^3}=\frac{2{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}
> $$
>
> **Step 4: variance.** ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]={\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}({\htmlData{tip=0}{X}}-1)]+{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]$, so
>
> $$
> \operatorname{Var}({\htmlData{tip=0}{X}})=\frac{2{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}+\frac1{\htmlData{tip=2}{p}}-\frac{1}{{\htmlData{tip=2}{p}}^2}=\frac{2{\htmlData{tip=3}{q}}+{\htmlData{tip=2}{p}}-1}{{\htmlData{tip=2}{p}}^2}=\frac{2{\htmlData{tip=3}{q}}-{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}=\frac{{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}
> $$
>
> using ${\htmlData{tip=2}{p}}-1=-{\htmlData{tip=3}{q}}$.

**<abbr data-full="moment generating function">MGF</abbr>:**

$$
{\htmlData{tip=10}{M_X(t)}}=\sum_{{\htmlData{tip=12}{k}}\geq1}{\htmlData{tip=57}{e}}^{{\htmlData{tip=13}{t}}{\htmlData{tip=12}{k}}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-1}{\htmlData{tip=2}{p}}={\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}\sum_{{\htmlData{tip=12}{k}}\geq1}({\htmlData{tip=3}{q}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{{\htmlData{tip=12}{k}}-1}=\frac{{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}{1-{\htmlData{tip=3}{q}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}
$$

valid when ${\htmlData{tip=3}{q}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}<1$, i.e. ${\htmlData{tip=13}{t}}<-\log {\htmlData{tip=3}{q}}$.

### Geometric Memoryless Property

$$
\boxed{{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}}+{\htmlData{tip=7}{n}}\mid {\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}})={\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=7}{n}})}
$$

> [!proof]- Derivation
> $\{{\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}}+{\htmlData{tip=7}{n}}\}$ is inside $\{{\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}}\}$, so the intersection is $\{{\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}}+{\htmlData{tip=7}{n}}\}$:
>
> $$
> {\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}}+{\htmlData{tip=7}{n}}\mid {\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}})=\frac{{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}}+{\htmlData{tip=7}{n}})}{{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=14}{m}})}=\frac{{\htmlData{tip=3}{q}}^{{\htmlData{tip=14}{m}}+{\htmlData{tip=7}{n}}}}{{\htmlData{tip=3}{q}}^{\htmlData{tip=14}{m}}}={\htmlData{tip=3}{q}}^{\htmlData{tip=7}{n}}={\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=7}{n}})
> $$

**In words:** after ${\htmlData{tip=14}{m}}$ failures, the wait for the first success starts afresh. Past failures do not make success "due". The geometric is the only discrete distribution with this property. Its continuous counterpart is the [[Continuous Distributions#Exponential|exponential]].

---

## Negative Binomial

**Story:** the trial on which the ${\htmlData{tip=25}{r}}$-th success happens. It is the sum of ${\htmlData{tip=25}{r}}$ independent geometric waiting times (wait for the first success, then wait afresh for the next, and so on).

$$
{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=12}{k}})=\binom{{\htmlData{tip=12}{k}}-1}{{\htmlData{tip=25}{r}}-1}{\htmlData{tip=2}{p}}^{\htmlData{tip=25}{r}}{\htmlData{tip=3}{q}}^{{\htmlData{tip=12}{k}}-{\htmlData{tip=25}{r}}},\qquad {\htmlData{tip=12}{k}}={\htmlData{tip=25}{r}},{\htmlData{tip=25}{r}}+1,\ldots
$$

**Why:** trial ${\htmlData{tip=12}{k}}$ must be a success, and the first ${\htmlData{tip=12}{k}}-1$ trials must contain exactly ${\htmlData{tip=25}{r}}-1$ successes, in any of $\binom{{\htmlData{tip=12}{k}}-1}{{\htmlData{tip=25}{r}}-1}$ positions.

From the sum of ${\htmlData{tip=25}{r}}$ independent geometrics: ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\frac {\htmlData{tip=25}{r}}{\htmlData{tip=2}{p}}$, $\operatorname{Var}({\htmlData{tip=0}{X}})=\frac{{\htmlData{tip=25}{r}}{\htmlData{tip=3}{q}}}{{\htmlData{tip=2}{p}}^2}$, and ${\htmlData{tip=10}{M_X(t)}}=\Big(\frac{{\htmlData{tip=2}{p}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}{1-{\htmlData{tip=3}{q}}{\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}\Big)^{\htmlData{tip=25}{r}}$.

---

## Poisson

**Story:** counts of rare events in a fixed window (calls per hour, typos per page, decays per second), when events happen independently at a constant average rate ${\htmlData{tip=8}{\lambda}}$ per window.

$$
\boxed{{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=12}{k}})={\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!},\qquad {\htmlData{tip=12}{k}}=0,1,2,\ldots}
$$

**It sums to 1:** $\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}={\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}{\htmlData{tip=57}{e}}^{\htmlData{tip=8}{{\lambda}}}=1$.

$$
{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]={\htmlData{tip=8}{\lambda}},
\qquad
\operatorname{Var}({\htmlData{tip=0}{X}})={\htmlData{tip=8}{\lambda}},
\qquad
{\htmlData{tip=10}{M_X(t)}}={\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}
$$

> [!proof]- Derivation of mean, variance and <abbr data-full="moment generating function">MGF</abbr> (4 steps)
> **Step 1: mean.** The ${\htmlData{tip=12}{k}}=0$ term is 0. For ${\htmlData{tip=12}{k}}\geq1$, cancel ${\htmlData{tip=12}{k}}$ against ${\htmlData{tip=12}{k}}!$ to get $({\htmlData{tip=12}{k}}-1)!$, then shift the index ${\htmlData{tip=64}{j}}={\htmlData{tip=12}{k}}-1$:
>
> $$
> {\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{{\htmlData{tip=12}{k}}\geq1}{\htmlData{tip=12}{k}}\,{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}={\htmlData{tip=8}{\lambda}}\sum_{{\htmlData{tip=12}{k}}\geq1}{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{{\htmlData{tip=12}{k}}-1}}{({\htmlData{tip=12}{k}}-1)!}={\htmlData{tip=8}{\lambda}}\underbrace{\sum_{{\htmlData{tip=64}{j}}\geq0}{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=64}{j}}}{{\htmlData{tip=64}{j}}!}}_{=1}={\htmlData{tip=8}{\lambda}}
> $$
>
> **Step 2: factorial moment.** Same trick, cancelling ${\htmlData{tip=12}{k}}({\htmlData{tip=12}{k}}-1)$ against ${\htmlData{tip=12}{k}}!$:
>
> $$
> {\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}({\htmlData{tip=0}{X}}-1)]=\sum_{{\htmlData{tip=12}{k}}\geq2}{\htmlData{tip=12}{k}}({\htmlData{tip=12}{k}}-1){\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}={\htmlData{tip=8}{\lambda}}^2\sum_{{\htmlData{tip=64}{j}}\geq0}{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=64}{j}}}{{\htmlData{tip=64}{j}}!}={\htmlData{tip=8}{\lambda}}^2
> $$
>
> **Step 3: variance.** ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]={\htmlData{tip=8}{\lambda}}^2+{\htmlData{tip=8}{\lambda}}$, so $\operatorname{Var}({\htmlData{tip=0}{X}})={\htmlData{tip=8}{\lambda}}^2+{\htmlData{tip=8}{\lambda}}-{\htmlData{tip=8}{\lambda}}^2={\htmlData{tip=8}{\lambda}}$.
>
> **Step 4: <abbr data-full="moment generating function">MGF</abbr>.** Weight each ${\htmlData{tip=57}{e}}^{{\htmlData{tip=13}{t}}{\htmlData{tip=12}{k}}}$ by the <abbr data-full="probability mass function">PMF</abbr>:
>
> $$
> {\htmlData{tip=10}{M_X(t)}}=\sum_{\htmlData{tip=12}{k}}{\htmlData{tip=57}{e}}^{{\htmlData{tip=13}{t}}{\htmlData{tip=12}{k}}}{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}={\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}\sum_{\htmlData{tip=12}{k}}\frac{({\htmlData{tip=8}{\lambda}} {\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}})^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}={\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}{\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda}} {\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}}={\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}
> $$
>
> using $\sum_{\htmlData{tip=12}{k}}\frac{{\htmlData{tip=19}{y}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}={\htmlData{tip=57}{e}}^{\htmlData{tip=19}{y}}$ with ${\htmlData{tip=19}{y}}={\htmlData{tip=8}{\lambda}} {\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}$. So the cumulant generating function ([[Expectation and Moments#Cumulant Generating Function|Cumulant Generating Function]]) is ${\htmlData{tip=24}{K_X(t)}}={\htmlData{tip=8}{\lambda}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)$. Every derivative of ${\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}$ is ${\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}$, which is 1 at ${\htmlData{tip=13}{t}}=0$, so **every cumulant equals ${\htmlData{tip=8}{\lambda}}$**.

Mean equals variance: a quick check of whether count data look Poisson.

### Poisson as a Limit of Binomials

If ${\htmlData{tip=7}{n}}\to\infty$ and ${\htmlData{tip=2}{p}}\to0$ with ${\htmlData{tip=7}{n}}{\htmlData{tip=2}{p}}={\htmlData{tip=8}{\lambda}}$ fixed, then $\text{Bin}({\htmlData{tip=7}{n}},{\htmlData{tip=2}{p}})\to\text{Poisson}({\htmlData{tip=8}{\lambda}})$.

> [!proof]- Derivation (3 steps)
> Put ${\htmlData{tip=2}{p}}={\htmlData{tip=8}{\lambda}}/{\htmlData{tip=7}{n}}$ into the binomial <abbr data-full="probability mass function">PMF</abbr> and fix ${\htmlData{tip=12}{k}}$.
>
> **Step 1: rearrange.**
>
> $$
> {\htmlData{tip=9}{\binom nk}}\Big(\frac{\htmlData{tip=8}{\lambda}} {\htmlData{tip=7}{n}}\Big)^{\htmlData{tip=12}{k}}\Big(1-\frac{\htmlData{tip=8}{\lambda}} {\htmlData{tip=7}{n}}\Big)^{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}}
> =\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}\cdot\underbrace{\frac{{\htmlData{tip=7}{n}}({\htmlData{tip=7}{n}}-1)\cdots({\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}+1)}{{\htmlData{tip=7}{n}}^{\htmlData{tip=12}{k}}}}_{\text{(a)}}\cdot\underbrace{\Big(1-\frac{\htmlData{tip=8}{\lambda}} {\htmlData{tip=7}{n}}\Big)^{\htmlData{tip=7}{{n}}}}_{\text{(b)}}\cdot\underbrace{\Big(1-\frac{\htmlData{tip=8}{\lambda}} {\htmlData{tip=7}{n}}\Big)^{-{\htmlData{tip=12}{k}}}}_{\text{(c)}}
> $$
>
> **Step 2: take each limit.**
>
> - (a) is $\frac {\htmlData{tip=7}{n}}{\htmlData{tip=7}{n}}\cdot\frac{{\htmlData{tip=7}{n}}-1}{{\htmlData{tip=7}{n}}}\cdots\frac{{\htmlData{tip=7}{n}}-{\htmlData{tip=12}{k}}+1}{{\htmlData{tip=7}{n}}}$, a fixed number ${\htmlData{tip=12}{k}}$ of factors each tending to 1. So (a) $\to1$.
> - (b) $\to {\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}$, from $(1+\frac {\htmlData{tip=20}{a}}{\htmlData{tip=7}{n}})^{\htmlData{tip=7}{n}}\to {\htmlData{tip=57}{e}}^{\htmlData{tip=20}{a}}$.
> - (c) $\to1^{-{\htmlData{tip=12}{k}}}=1$, since ${\htmlData{tip=12}{k}}$ is fixed.
>
> **Step 3: combine:** $\frac{{\htmlData{tip=8}{\lambda}}^{\htmlData{tip=12}{k}}}{{\htmlData{tip=12}{k}}!}{\htmlData{tip=57}{e}}^{-{\htmlData{tip=8}{\lambda}}}$.
>
> (<abbr data-full="moment generating function">MGF</abbr> check: $(1+\frac{\htmlData{tip=8}{\lambda}} {\htmlData{tip=7}{n}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1))^{\htmlData{tip=7}{n}}\to {\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}$.)

So with many trials, each unlikely, the count is approximately Poisson.

**Sum of Poissons:** independent $\text{Poisson}({\htmlData{tip=8}{\lambda_1}})$ and $\text{Poisson}({\htmlData{tip=8}{\lambda_2}})$ sum to $\text{Poisson}({\htmlData{tip=8}{\lambda_1}}+{\htmlData{tip=8}{\lambda_2}})$. <abbr data-full="moment generating function">MGF</abbr>: ${\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda_1}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}{\htmlData{tip=57}{e}}^{{\htmlData{tip=8}{\lambda_2}}({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}={\htmlData{tip=57}{e}}^{({\htmlData{tip=8}{\lambda_1}}+{\htmlData{tip=8}{\lambda_2}})({\htmlData{tip=57}{e}}^{\htmlData{tip=13}{t}}-1)}$.

---

## Categorical and Multinomial

### Categorical

**Story:** one draw from ${\htmlData{tip=4}{K}}$ categories with probabilities ${\htmlData{tip=5}{p_1}},\ldots,{\htmlData{tip=5}{p_K}}$ (${\htmlData{tip=5}{p_j}}\geq0$, $\sum_{\htmlData{tip=64}{j}}{\htmlData{tip=5}{p_j}}=1$). A die is categorical with ${\htmlData{tip=4}{K}}=6$, ${\htmlData{tip=5}{p_j}}=\frac16$. Bernoulli is the case ${\htmlData{tip=4}{K}}=2$.

**One-hot encoding:** represent the outcome "category ${\htmlData{tip=64}{j}}$" by the vector ${\htmlData{tip=27}{\mathbf X}}={\htmlData{tip=11}{\mathbf e_j}}\in\{0,1\}^{\htmlData{tip=4}{K}}$. Then the <abbr data-full="probability mass function">PMF</abbr> is

$$
{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=27}{\mathbf X}}={\htmlData{tip=28}{\mathbf x}})=\prod_{{\htmlData{tip=64}{j}}=1}^{\htmlData{tip=4}{{K}}}{\htmlData{tip=5}{p_j}}^{{\htmlData{tip=30}{x_j}}}
$$

since exactly one ${\htmlData{tip=30}{x_j}}$ is 1 and the rest contribute ${\htmlData{tip=2}{p}}^0=1$.

**Mean and covariance:**

$$
{\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=27}{\mathbf X}}]={\htmlData{tip=15}{\mathbf p}},
\qquad
\operatorname{Cov}({\htmlData{tip=27}{\mathbf X}})=\operatorname{diag}({\htmlData{tip=15}{\mathbf p}})-{\htmlData{tip=15}{\mathbf p}}{\htmlData{tip=15}{\mathbf p}}^{\htmlData{tip=55}{T}}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: each coordinate is Bernoulli.** ${\htmlData{tip=29}{X_j}}=1$ exactly when the draw is category ${\htmlData{tip=64}{j}}$, so ${\htmlData{tip=29}{X_j}}\sim\text{Bernoulli}({\htmlData{tip=5}{p_j}})$. Hence ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=29}{X_j}}]={\htmlData{tip=5}{p_j}}$ and $\operatorname{Var}({\htmlData{tip=29}{X_j}})={\htmlData{tip=5}{p_j}}(1-{\htmlData{tip=5}{p_j}})$.
>
> **Step 2: off-diagonal.** For ${\htmlData{tip=64}{j}}\neq {\htmlData{tip=65}{l}}$, ${\htmlData{tip=29}{X_j}}{\htmlData{tip=29}{X_l}}=0$ always (two coordinates can't both be 1), so
>
> $$
> \operatorname{Cov}({\htmlData{tip=29}{X_j}},{\htmlData{tip=29}{X_l}})={\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=29}{X_j}}{\htmlData{tip=29}{X_l}}]-{\htmlData{tip=5}{p_j}}{\htmlData{tip=5}{p_l}}=-{\htmlData{tip=5}{p_j}}{\htmlData{tip=5}{p_l}}
> $$
>
> **Step 3: assemble.** The diagonal is ${\htmlData{tip=5}{p_j}}-{\htmlData{tip=5}{p_j}}^2$ and the off-diagonal is $-{\htmlData{tip=5}{p_j}}{\htmlData{tip=5}{p_l}}$. That is $\operatorname{diag}({\htmlData{tip=15}{\mathbf p}})-{\htmlData{tip=15}{\mathbf p}}{\htmlData{tip=15}{\mathbf p}}^{\htmlData{tip=55}{T}}$.

The negative covariances make sense: if the draw lands in category ${\htmlData{tip=64}{j}}$, it cannot be in ${\htmlData{tip=65}{l}}$.

### Multinomial

**Story:** ${\htmlData{tip=7}{n}}$ independent categorical draws; ${\htmlData{tip=16}{\mathbf N}}=({\htmlData{tip=6}{N_1}},\ldots,{\htmlData{tip=6}{N_K}})$ counts how many landed in each category, $\sum_{\htmlData{tip=64}{j}}{\htmlData{tip=6}{N_j}}={\htmlData{tip=7}{n}}$. It is the sum of ${\htmlData{tip=7}{n}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> one-hot vectors.

$$
{\htmlData{tip=41}{\mathbb P}}({\htmlData{tip=6}{N_1}}={\htmlData{tip=7}{n_1}},\ldots,{\htmlData{tip=6}{N_K}}={\htmlData{tip=7}{n_K}})=\frac{{\htmlData{tip=7}{n}}!}{{\htmlData{tip=7}{n_1}}!\cdots {\htmlData{tip=7}{n_K}}!}\,{\htmlData{tip=5}{p_1}}^{{\htmlData{tip=7}{n_1}}}\cdots {\htmlData{tip=5}{p_K}}^{{\htmlData{tip=7}{n_K}}}
$$

The fraction counts the orderings of the draws with those counts, and the product is the probability of each ordering.

Sum of ${\htmlData{tip=7}{n}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> vectors: ${\htmlData{tip=60}{\mathbb E}}[{\htmlData{tip=16}{\mathbf N}}]={\htmlData{tip=7}{n}}{\htmlData{tip=15}{\mathbf p}}$, $\operatorname{Cov}({\htmlData{tip=16}{\mathbf N}})={\htmlData{tip=7}{n}}\big(\operatorname{diag}({\htmlData{tip=15}{\mathbf p}})-{\htmlData{tip=15}{\mathbf p}}{\htmlData{tip=15}{\mathbf p}}^{\htmlData{tip=55}{T}}\big)$. Each count alone is ${\htmlData{tip=6}{N_j}}\sim\text{Bin}({\htmlData{tip=7}{n}},{\htmlData{tip=5}{p_j}})$.

---

<a class="next-note" href="/probability/continuous-distributions" data-no-popover="true">Next: Continuous Distributions →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — A discrete random variable (RV)
- <span class="ndef" data-ndef="1"></span>$p_X(k)$ — Probability mass function (PMF): $\mathbb P(X=k)$
- <span class="ndef" data-ndef="2"></span>$p$ — Success probability, a number in $[0,1]$. (Plain $p$ is not a PMF; PMFs carry a subscript, $p_X$.)
- <span class="ndef" data-ndef="3"></span>$q$ — Failure probability, $1-p$
- <span class="ndef" data-ndef="4"></span>$K$ — Number of categories of a categorical or multinomial
- <span class="ndef" data-ndef="5"></span>$p_j$ — Probability of category $j$
- <span class="ndef" data-ndef="6"></span>$N_j$ — Count of draws in category $j$
- <span class="ndef" data-ndef="7"></span>$n$ — Number of trials
- <span class="ndef" data-ndef="8"></span>$\lambda$ — Poisson rate (mean count)
- <span class="ndef" data-ndef="9"></span>$\binom nk$ — Binomial coefficient $\frac{n!}{k!(n-k)!}$: ways to choose $k$ of $n$ items
- <span class="ndef" data-ndef="10"></span>$M_X(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="11"></span>$\mathbf e_j$ — One-hot vector: 1 in position $j$, 0 elsewhere
- <span class="ndef" data-ndef="12"></span>$k$ — A whole number: a value $X$ can take
- <span class="ndef" data-ndef="13"></span>$t$ — Argument of the MGF
- <span class="ndef" data-ndef="14"></span>$m$ — Number of trials of a second binomial
- <span class="ndef" data-ndef="15"></span>$\mathbf p$ — Vector of category probabilities $(p_1,\ldots,p_K)$
- <span class="ndef" data-ndef="16"></span>$\mathbf N$ — Vector of category counts $(N_1,\ldots,N_K)$
- <span class="ndef" data-ndef="17"></span>$\mathbf 1$ — The vector of ones
- <span class="ndef" data-ndef="18"></span>$z$ — Ratio of a geometric series, $\lvert z\rvert<1$
- <span class="ndef" data-ndef="19"></span>$y$ — A real number in the exponential series $e^y=\sum_ky^k/k!$
- <span class="ndef" data-ndef="20"></span>$a$ — A real constant
- <span class="ndef" data-ndef="21"></span>$b$ — A real constant
- <span class="ndef" data-ndef="22"></span>$Y$ — A second random variable
- <span class="ndef" data-ndef="23"></span>$\mu$ — The mean $\mathbb E[X]$
- <span class="ndef" data-ndef="24"></span>$K_X(t)$ — Cumulant generating function (CGF), $\log M_X(t)$
- <span class="ndef" data-ndef="25"></span>$r$ — Number of successes waited for, in a negative binomial
- <span class="ndef" data-ndef="27"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="28"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="29"></span>$X_j$ — $j$-th coordinate of $\mathbf X$, a scalar RV
- <span class="ndef" data-ndef="30"></span>$x_j$ — $j$-th coordinate of $\mathbf x$, a number
- <span class="ndef" data-ndef="35"></span>$A$ — An event: a subset of $\Omega$ in $\mathbb F$
- <span class="ndef" data-ndef="41"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="55"></span>$T$ — Transpose
- <span class="ndef" data-ndef="57"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="60"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="63"></span>$i$ — An index
- <span class="ndef" data-ndef="64"></span>$j$ — An index
- <span class="ndef" data-ndef="65"></span>$l$ — An index

</div>
