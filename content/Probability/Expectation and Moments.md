---
description: "Expectation, moments and the MGF: mean, variance, skewness and kurtosis through cumulants, several variables and conditional expectation."
modified: 2026-01-07
lastmod: 2026-12-10
tags: [probability]
aliases: [Expectation and Variance, Expectation, Mean, Expected Value, Variance, Standard Deviation, Covariance, Correlation, Covariance Matrix, LOTUS, Conditional Expectation, Tower Property, Law of Total Expectation, Law of Total Variance, Moments, Moment, Raw Moment, Central Moment, Skewness, Kurtosis, Standardised Moment, Cumulant, Moment Generating Functions, MGF, Moment Generating Function, Cumulant Generating Function, Characteristic Function, Probability Generating Function, Chernoff Bound]
---

[[Probability Distributions]] described each distribution completely. Often a few numbers say enough: where it sits, how spread out it is, how lopsided, how heavy its tails.

One function, the **moment generating function (<abbr data-full="moment generating function">MGF</abbr>)** ${\htmlData{tip=7}{M_X(t)}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}]$, stores every moment ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]$ of a random variable (<abbr data-full="random variable">RV</abbr>) as a derivative at ${\htmlData{tip=30}{t}}=0$. The familiar summaries are then read off it one derivative at a time:

| Derivative at 0 | Gives                     | Summary                         |
| --------------- | ------------------------- | ------------------------------- |
| 1st             | ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]$            | **Mean**: location.             |
| 2nd             | ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]$          | **Variance**: spread.           |
| 3rd             | ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^3]$          | **Skewness**: asymmetry.        |
| 4th             | ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^4]$          | **Kurtosis**: weight of tails.  |



---

## Averages

### Function of an RV (LOTUS)

The **expectation** of a function ${\htmlData{tip=38}{g}}$ of an <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=0}{X}}$ is its probability-weighted average:

$$
\boxed{
{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})]=\sum_{\htmlData{tip=2}{x}}{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\quad\text{(discrete)},
\qquad
{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})]=\int_{{\htmlData{tip=90}{\mathbb R}}}{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}\quad\text{(continuous)}
}
$$

Each possible value ${\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})$ is weighted by how likely ${\htmlData{tip=2}{x}}$ is. The distribution of ${\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})$ itself is never needed. This fact is called the **law of the unconscious statistician (LOTUS)**.

> [!proof]- Why LOTUS holds (discrete case, 2 steps)
> **Step 1: by definition**, the average of the <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})$ is $\sum_{\htmlData{tip=37}{y}}{\htmlData{tip=37}{y}}\,{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})={\htmlData{tip=37}{y}})$, summing over the values ${\htmlData{tip=37}{y}}$ that ${\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})$ can take.
>
> **Step 2: split each probability by which ${\htmlData{tip=2}{x}}$ produced ${\htmlData{tip=37}{y}}$.** ${\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})={\htmlData{tip=37}{y}})=\sum_{{\htmlData{tip=2}{x}}:\,{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})={\htmlData{tip=37}{y}}}{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})$, so
>
> $$
> \sum_{\htmlData{tip=37}{y}}{\htmlData{tip=37}{y}}\sum_{{\htmlData{tip=2}{x}}:\,{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})={\htmlData{tip=37}{y}}}{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})=\sum_{\htmlData{tip=37}{y}}\sum_{{\htmlData{tip=2}{x}}:\,{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})={\htmlData{tip=37}{y}}}{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})=\sum_{\htmlData{tip=2}{x}}{\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})
> $$
>
> The double sum just visits every ${\htmlData{tip=2}{x}}$ once, grouped by its value of ${\htmlData{tip=38}{g}}$.

**Existence:** ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})]$ is defined when ${\htmlData{tip=6}{\mathbb E}}\big[|{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})|\big]<\infty$. Otherwise the positive and negative parts can both be infinite and the sum has no meaning.

### Linearity

For constants ${\htmlData{tip=33}{a}},{\htmlData{tip=34}{b}}$ and any <abbr data-full="random variables">RVs</abbr> ${\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}}$ (independent or not):

$$
\boxed{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}}{\htmlData{tip=1}{Y}}]={\htmlData{tip=33}{a}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]+{\htmlData{tip=34}{b}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]}
$$

> [!proof]- Proof (continuous case, 3 steps)
> **Step 1: write the expectation with the joint density.** ${\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}}{\htmlData{tip=1}{Y}}$ is a function of the pair $({\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}})$, so average it against ${\htmlData{tip=83}{p_{X,Y}}}$:
>
> $$
> {\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}}{\htmlData{tip=1}{Y}}]=\iint({\htmlData{tip=33}{a}}{\htmlData{tip=2}{x}}+{\htmlData{tip=34}{b}}{\htmlData{tip=37}{y}})\,{\htmlData{tip=83}{p_{X,Y}}}({\htmlData{tip=2}{x}},{\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}
> $$
>
> **Step 2: split the integral into two.**
>
> $$
> ={\htmlData{tip=33}{a}}\iint {\htmlData{tip=2}{x}}\,{\htmlData{tip=83}{p_{X,Y}}}({\htmlData{tip=2}{x}},{\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}+{\htmlData{tip=34}{b}}\iint {\htmlData{tip=37}{y}}\,{\htmlData{tip=83}{p_{X,Y}}}({\htmlData{tip=2}{x}},{\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}
> $$
>
> **Step 3: integrate out the other variable.** Integrating the joint over ${\htmlData{tip=37}{y}}$ gives the marginal ${\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})$, and over ${\htmlData{tip=2}{x}}$ gives ${\htmlData{tip=96}{p_Y}}({\htmlData{tip=37}{y}})$:
>
> $$
> ={\htmlData{tip=33}{a}}\int {\htmlData{tip=2}{x}}\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}+{\htmlData{tip=34}{b}}\int {\htmlData{tip=37}{y}}\,{\htmlData{tip=96}{p_Y}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}={\htmlData{tip=33}{a}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]+{\htmlData{tip=34}{b}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]
> $$
>
> Independence was never used.

Special cases: ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=35}{c}}]={\htmlData{tip=35}{c}}$ for a constant ${\htmlData{tip=35}{c}}$; ${\htmlData{tip=6}{\mathbb E}}\big[\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=65}{X_i}}\big]=\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=65}{X_i}}]$; and a constant factor comes out, ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=35}{c}}{\htmlData{tip=0}{X}}]={\htmlData{tip=35}{c}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]$.

**Monotonicity:** if ${\htmlData{tip=0}{X}}\leq {\htmlData{tip=1}{Y}}$ always, then ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]\leq{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]$. (An average of non-negative values is non-negative; apply that to ${\htmlData{tip=1}{Y}}-{\htmlData{tip=0}{X}}$.)

### Independent RVs Multiply in Expectation

If ${\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}}$ are **independent**, then for any functions ${\htmlData{tip=38}{g}},{\htmlData{tip=39}{h}}$:

$$
\boxed{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})\,{\htmlData{tip=39}{h}}({\htmlData{tip=1}{Y}})]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}})]\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=39}{h}}({\htmlData{tip=1}{Y}})]}
$$

In particular ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]$.

> [!proof]- Derivation
> Independence means the joint density factorises: ${\htmlData{tip=83}{p_{X,Y}}}({\htmlData{tip=2}{x}},{\htmlData{tip=37}{y}})={\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=96}{p_Y}}({\htmlData{tip=37}{y}})$. So the double integral splits into a product of two single integrals:
>
> $$
> {\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=0}{X}}){\htmlData{tip=39}{h}}({\htmlData{tip=1}{Y}})]
> =\iint {\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}}){\htmlData{tip=39}{h}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=96}{p_Y}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}
> =\Big(\int {\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}\Big)\Big(\int {\htmlData{tip=39}{h}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=96}{p_Y}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}\Big)
> $$

---

## Moment Generating Functions

### Why a Generating Function?

We want numbers that summarise a distribution: where it sits, how spread out it is, how lopsided, how heavy its tails. These all turn out to be built from the **moments** ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}],\ {\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2],\ {\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^3],\ldots$. Computing each one by a separate sum or integral is tedious. A **generating function** stores a whole sequence of numbers as the coefficients of one power series, so that a single calculation produces all of them.

The function that contains every power of ${\htmlData{tip=0}{X}}$ at once is the exponential:

$$
{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}=1+{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}+\frac{{\htmlData{tip=30}{t}}^2{\htmlData{tip=0}{X}}^2}{2!}+\frac{{\htmlData{tip=30}{t}}^3{\htmlData{tip=0}{X}}^3}{3!}+\cdots
$$

The ${\htmlData{tip=31}{k}}$-th power of ${\htmlData{tip=0}{X}}$ sits in front of ${\htmlData{tip=30}{t}}^{\htmlData{tip=31}{k}}/{\htmlData{tip=31}{k}}!$. Averaging this over ${\htmlData{tip=0}{X}}$ should therefore give a function of ${\htmlData{tip=30}{t}}$ whose coefficients are the moments.

### MGF Definition

$$
\boxed{
{\htmlData{tip=7}{M_X(t)}}={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}\big]=\sum_{\htmlData{tip=2}{x}}{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=2}{x}}}\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\quad\text{or}\quad\int {\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=2}{x}}}\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}
}
\qquad {\htmlData{tip=30}{t}}\in{\htmlData{tip=90}{\mathbb R}}
$$

(by LOTUS with ${\htmlData{tip=38}{g}}({\htmlData{tip=2}{x}})={\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=2}{x}}}$).

- ${\htmlData{tip=30}{t}}$ is just a bookkeeping variable. ${\htmlData{tip=0}{X}}$ has been averaged out, so ${\htmlData{tip=7}{M_X}}$ is an ordinary function of ${\htmlData{tip=30}{t}}$.
- ${\htmlData{tip=7}{M_X}}(0)={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=88}{e}}^0]=1$ always.
- ${\htmlData{tip=7}{M_X(t)}}$ may be infinite for some ${\htmlData{tip=30}{t}}$: ${\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=2}{x}}}$ grows fast, so heavy tails can make the average diverge. The <abbr data-full="moment generating function">MGF</abbr> is useful when it is **finite on an open interval around 0**, $(-{\htmlData{tip=39}{h}},{\htmlData{tip=39}{h}})$ for some ${\htmlData{tip=39}{h}}>0$, and "the <abbr data-full="moment generating function">MGF</abbr> exists" means this.

**First example (Bernoulli).** ${\htmlData{tip=0}{X}}=1$ with probability ${\htmlData{tip=28}{p}}$, ${\htmlData{tip=0}{X}}=0$ with probability $1-{\htmlData{tip=28}{p}}$. Two terms in the sum:

$$
{\htmlData{tip=7}{M_X(t)}}=(1-{\htmlData{tip=28}{p}})\,{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}\cdot0}+{\htmlData{tip=28}{p}}\,{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}\cdot1}=1-{\htmlData{tip=28}{p}}+{\htmlData{tip=28}{p}}{\htmlData{tip=88}{e}}^{\htmlData{tip=30}{t}}
$$

### Why It Generates Moments

$$
\boxed{
{\htmlData{tip=7}{M_X}}^{({\htmlData{tip=31}{k}})}(0)={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}\big]
}
$$

The ${\htmlData{tip=31}{k}}$-th derivative at 0 is the ${\htmlData{tip=31}{k}}$-th moment.

> [!proof]- Derivation via the Taylor series (3 steps)
> **Step 1: expand the exponential.** ${\htmlData{tip=88}{e}}^{\htmlData{tip=37}{y}}=\sum_{{\htmlData{tip=31}{k}}=0}^{\infty}\frac{{\htmlData{tip=37}{y}}^{\htmlData{tip=31}{k}}}{{\htmlData{tip=31}{k}}!}$ with ${\htmlData{tip=37}{y}}={\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}$:
>
> $$
> {\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}=1+{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}+\frac{{\htmlData{tip=30}{t}}^2{\htmlData{tip=0}{X}}^2}{2!}+\frac{{\htmlData{tip=30}{t}}^3{\htmlData{tip=0}{X}}^3}{3!}+\cdots
> $$
>
> **Step 2: take expectations term by term** (linearity; allowed for infinite sums when the <abbr data-full="moment generating function">MGF</abbr> exists near 0). Each ${\htmlData{tip=30}{t}}^{\htmlData{tip=31}{k}}$ is a constant, so it comes out:
>
> $$
> {\htmlData{tip=7}{M_X(t)}}=1+{\htmlData{tip=30}{t}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]+\frac{{\htmlData{tip=30}{t}}^2}{2!}{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]+\frac{{\htmlData{tip=30}{t}}^3}{3!}{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^3]+\cdots=\sum_{{\htmlData{tip=31}{k}}=0}^{\infty}\frac{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]}{{\htmlData{tip=31}{k}}!}{\htmlData{tip=30}{t}}^{\htmlData{tip=31}{k}}
> $$
>
> **Step 3: compare with the Taylor series of ${\htmlData{tip=7}{M_X}}$ at 0**, ${\htmlData{tip=7}{M_X(t)}}=\sum_{\htmlData{tip=31}{k}}\frac{{\htmlData{tip=7}{M_X}}^{({\htmlData{tip=31}{k}})}(0)}{{\htmlData{tip=31}{k}}!}{\htmlData{tip=30}{t}}^{\htmlData{tip=31}{k}}$. Two power series that agree near 0 have the same coefficients, so ${\htmlData{tip=7}{M_X}}^{({\htmlData{tip=31}{k}})}(0)={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]$.

**A second way to see it:** differentiate inside the average. $\frac{{\htmlData{tip=87}{d}}}{{\htmlData{tip=87}{d}}{\htmlData{tip=30}{t}}}{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}={\htmlData{tip=0}{X}}\,{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}$, so

$$
{\htmlData{tip=7}{M_X}}'({\htmlData{tip=30}{t}})={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=0}{X}}\,{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}\big],
\qquad
{\htmlData{tip=7}{M_X}}''({\htmlData{tip=30}{t}})={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=0}{X}}^2\,{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}\big],
\qquad\ldots
$$

Each derivative brings down one more factor of ${\htmlData{tip=0}{X}}$. Setting ${\htmlData{tip=30}{t}}=0$ makes ${\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}=1$, leaving ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]$.

**Bernoulli again:** ${\htmlData{tip=7}{M}}'({\htmlData{tip=30}{t}})={\htmlData{tip=28}{p}}{\htmlData{tip=88}{e}}^{\htmlData{tip=30}{t}}$ and ${\htmlData{tip=7}{M}}''({\htmlData{tip=30}{t}})={\htmlData{tip=28}{p}}{\htmlData{tip=88}{e}}^{\htmlData{tip=30}{t}}$, so ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]={\htmlData{tip=28}{p}}$ and ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]={\htmlData{tip=28}{p}}$. (Indeed ${\htmlData{tip=0}{X}}^2={\htmlData{tip=0}{X}}$ when ${\htmlData{tip=0}{X}}\in\{0,1\}$.)

### Cumulant Generating Function

Taking the log of the <abbr data-full="moment generating function">MGF</abbr> often makes the algebra shorter, and its derivatives turn out to be exactly the summaries we want:

$$
\boxed{
{\htmlData{tip=9}{K_X(t)}}=\log {\htmlData{tip=7}{M_X(t)}},
\qquad
{\htmlData{tip=10}{\kappa_k}}={\htmlData{tip=9}{K_X}}^{({\htmlData{tip=31}{k}})}(0)\ \ \text{(the }{\htmlData{tip=31}{k}}\text{-th \textbf{cumulant})}
}
$$

The next sections show that ${\htmlData{tip=10}{\kappa_1}}$ is the mean, ${\htmlData{tip=10}{\kappa_2}}$ the variance, and ${\htmlData{tip=10}{\kappa_3}},{\htmlData{tip=10}{\kappa_4}}$ give skewness and kurtosis ([[#Cumulants and the Shape of a Distribution|Cumulants and the Shape of a Distribution]]).

### MGF Properties

#### MGF of a Linear Transformation

$$
\boxed{{\htmlData{tip=97}{M_{aX+b}}}({\htmlData{tip=30}{t}})={\htmlData{tip=88}{e}}^{{\htmlData{tip=34}{b}}{\htmlData{tip=30}{t}}}\,{\htmlData{tip=7}{M_X}}({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}})}
$$

> [!proof]- Derivation
> ${\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}({\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}})}\big]={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=88}{e}}^{{\htmlData{tip=34}{b}}{\htmlData{tip=30}{t}}}\,{\htmlData{tip=88}{e}}^{({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}}){\htmlData{tip=0}{X}}}\big]={\htmlData{tip=88}{e}}^{{\htmlData{tip=34}{b}}{\htmlData{tip=30}{t}}}\,{\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=88}{e}}^{({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}}){\htmlData{tip=0}{X}}}\big]$. The factor ${\htmlData{tip=88}{e}}^{{\htmlData{tip=34}{b}}{\htmlData{tip=30}{t}}}$ is a constant, so it comes out. In cumulant form: ${\htmlData{tip=98}{K_{aX+b}}}({\htmlData{tip=30}{t}})={\htmlData{tip=34}{b}}{\htmlData{tip=30}{t}}+{\htmlData{tip=9}{K_X}}({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}})$.

#### MGF of a Sum

If ${\htmlData{tip=0}{X}}$ and ${\htmlData{tip=1}{Y}}$ are independent:

$$
\boxed{{\htmlData{tip=99}{M_{X+Y}}}({\htmlData{tip=30}{t}})={\htmlData{tip=7}{M_X(t)}}\,{\htmlData{tip=100}{M_Y}}({\htmlData{tip=30}{t}})}
\qquad\text{equivalently}\qquad
{\htmlData{tip=101}{K_{X+Y}}}={\htmlData{tip=9}{K_X}}+{\htmlData{tip=102}{K_Y}}
$$

> [!proof]- Derivation
> ${\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}({\htmlData{tip=0}{X}}+{\htmlData{tip=1}{Y}})}={\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=1}{Y}}}$, and for independent <abbr data-full="random variables">RVs</abbr> the expectation of the product is the product of expectations ([[#Independent RVs Multiply in Expectation|Independent RVs Multiply in Expectation]]). Taking logs turns the product into a sum.

For ${\htmlData{tip=36}{n}}$ independent <abbr data-full="random variables">RVs</abbr>, ${\htmlData{tip=103}{M_{X_1+\cdots+X_n}}}=\prod_{\htmlData{tip=94}{i}}{\htmlData{tip=104}{M_{X_i}}}$; if they are also identically distributed, ${\htmlData{tip=7}{M_X(t)}}^{\htmlData{tip=36}{n}}$. **Cumulants add over independent sums.**

This is a main reason to use <abbr data-full="moment generating functions">MGFs</abbr>: the density of a sum needs a convolution integral ([[Transformations of Random Variables#Sums of Independent RVs (Convolution)|Sums of Independent RVs (Convolution)]]), but its <abbr data-full="moment generating function">MGF</abbr> is just a product.

#### MGF Uniqueness

$$
\boxed{
{\htmlData{tip=7}{M_X(t)}}={\htmlData{tip=100}{M_Y}}({\htmlData{tip=30}{t}})\ \text{for all }{\htmlData{tip=30}{t}}\in(-{\htmlData{tip=39}{h}},{\htmlData{tip=39}{h}})
\implies
{\htmlData{tip=0}{X}}\ \text{and}\ {\htmlData{tip=1}{Y}}\ \text{have the same distribution}
}
$$

(The proof needs complex analysis and is not given here.) So the <abbr data-full="moment generating function">MGF</abbr> is a complete fingerprint: to identify the distribution of something, compute its <abbr data-full="moment generating function">MGF</abbr> and recognise it.

#### MGF Continuity

If ${\htmlData{tip=105}{M_{X_n}}}({\htmlData{tip=30}{t}})\to {\htmlData{tip=7}{M_X(t)}}$ for all ${\htmlData{tip=30}{t}}$ in an interval around 0, then the cumulative distribution functions (<abbr data-full="cumulative distribution functions">CDFs</abbr>) converge, ${\htmlData{tip=106}{F_{X_n}}}({\htmlData{tip=2}{x}})\to {\htmlData{tip=47}{F_X}}({\htmlData{tip=2}{x}})$, at every ${\htmlData{tip=2}{x}}$ where ${\htmlData{tip=47}{F_X}}$ is continuous. This is convergence in distribution, and it is how the [[Limit Theorems#Central Limit Theorem|Central Limit Theorem]] is proved.

#### Do Moments Determine the Distribution?

If the <abbr data-full="moment generating function">MGF</abbr> exists near 0, yes: the moments are its Taylor coefficients, so they fix ${\htmlData{tip=7}{M_X}}$, which fixes the distribution. Without that, not always. There are distinct distributions with exactly the same moments of every order (the classic example is the log-normal and certain perturbations of it). Their moments grow too fast for the series $\sum_{\htmlData{tip=31}{k}}\frac{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]}{{\htmlData{tip=31}{k}}!}{\htmlData{tip=30}{t}}^{\htmlData{tip=31}{k}}$ to converge.

### MGF Examples

The <abbr data-full="moment generating function">MGF</abbr> of each standard distribution is derived with the distribution itself, and read there for its moments.

> [!info] Expanded in [[Discrete Distributions]] and [[Continuous Distributions]]
> Every family's <abbr data-full="moment generating function">MGF</abbr> derived.

---

## Moments

The <abbr data-full="moment generating function">MGF</abbr> hands us the **raw moments** ${\htmlData{tip=11}{m_k}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]$. Raw moments mix up location and shape: shifting ${\htmlData{tip=0}{X}}$ changes all of them. Measuring powers of the distance from the mean instead gives **central moments**, which only describe shape.

### Raw and Central Moments

For ${\htmlData{tip=31}{k}}=1,2,\ldots$:

$$
\boxed{
{\htmlData{tip=11}{m_k}}={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}\big]={\htmlData{tip=7}{M_X}}^{({\htmlData{tip=31}{k}})}(0)\quad\text{(raw)},
\qquad
{\htmlData{tip=12}{\mu_k}}={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^{\htmlData{tip=31}{k}}\big]={\htmlData{tip=107}{M_{X-\mu}}}^{({\htmlData{tip=31}{k}})}(0)\quad\text{(central)}
}
$$

where ${\htmlData{tip=13}{\mu}}={\htmlData{tip=11}{m_1}}$. (The central moments are the raw moments of the shifted <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}}$, whose <abbr data-full="moment generating function">MGF</abbr> is ${\htmlData{tip=88}{e}}^{-{\htmlData{tip=13}{\mu}} {\htmlData{tip=30}{t}}}{\htmlData{tip=7}{M_X(t)}}$.)

| Moment                        | Name                     | What it describes                  |
| ----------------------------- | ------------------------ | ---------------------------------- |
| ${\htmlData{tip=11}{m_1}}={\htmlData{tip=13}{\mu}}$                     | Mean                     | Location (centre).                 |
| ${\htmlData{tip=12}{\mu_1}}=0$                     | Always 0                 | Deviations from the mean cancel.   |
| ${\htmlData{tip=12}{\mu_2}}={\htmlData{tip=16}{\sigma^2}}$              | Variance                 | Spread.                            |
| ${\htmlData{tip=12}{\mu_3}}/{\htmlData{tip=17}{\sigma}}^3={\htmlData{tip=19}{\gamma_1}}$     | Skewness                 | Asymmetry.                         |
| ${\htmlData{tip=12}{\mu_4}}/{\htmlData{tip=17}{\sigma}}^4={\htmlData{tip=20}{\gamma_2}}$     | Kurtosis                 | Weight of the tails.               |

**Why ${\htmlData{tip=12}{\mu_1}}=0$:** ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}}]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]-{\htmlData{tip=13}{\mu}}=0$ by linearity.

**Existence.** The ${\htmlData{tip=31}{k}}$-th moment exists when ${\htmlData{tip=6}{\mathbb E}}\big[|{\htmlData{tip=0}{X}}|^{\htmlData{tip=31}{k}}\big]<\infty$. If it does, every lower moment exists too.

> [!proof]- Why lower moments exist (2 steps)
> Take ${\htmlData{tip=32}{j}}<{\htmlData{tip=31}{k}}$.
>
> **Step 1: a pointwise bound.** For every real ${\htmlData{tip=2}{x}}$: $|{\htmlData{tip=2}{x}}|^{\htmlData{tip=32}{j}}\leq1+|{\htmlData{tip=2}{x}}|^{\htmlData{tip=31}{k}}$. If $|{\htmlData{tip=2}{x}}|\leq1$ then $|{\htmlData{tip=2}{x}}|^{\htmlData{tip=32}{j}}\leq1$. If $|{\htmlData{tip=2}{x}}|>1$ then raising to a higher power makes it bigger, so $|{\htmlData{tip=2}{x}}|^{\htmlData{tip=32}{j}}\leq|{\htmlData{tip=2}{x}}|^{\htmlData{tip=31}{k}}$.
>
> **Step 2: take expectations** (monotonicity): ${\htmlData{tip=6}{\mathbb E}}\big[|{\htmlData{tip=0}{X}}|^{\htmlData{tip=32}{j}}\big]\leq1+{\htmlData{tip=6}{\mathbb E}}\big[|{\htmlData{tip=0}{X}}|^{\htmlData{tip=31}{k}}\big]<\infty$.

The converse fails: a distribution can have a finite mean and infinite variance (Student's ${\htmlData{tip=30}{t}}$ with 2 degrees of freedom, see [[Continuous Distributions#Student's t-Distribution|Student's t-Distribution]]). Such a distribution has no <abbr data-full="moment generating function">MGF</abbr>.

### Raw to Central

Central moments can be written in raw moments by expanding with the binomial theorem, $({\htmlData{tip=33}{a}}+{\htmlData{tip=34}{b}})^{\htmlData{tip=31}{k}}=\sum_{\htmlData{tip=32}{j}}{\htmlData{tip=27}{\binom kj}}{\htmlData{tip=33}{a}}^{\htmlData{tip=32}{j}}{\htmlData{tip=34}{b}}^{{\htmlData{tip=31}{k}}-{\htmlData{tip=32}{j}}}$, then taking expectations term by term:

$$
{\htmlData{tip=12}{\mu_k}}={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^{\htmlData{tip=31}{k}}\big]=\sum_{{\htmlData{tip=32}{j}}=0}^{\htmlData{tip=31}{{k}}}{\htmlData{tip=27}{\binom kj}} {\htmlData{tip=11}{m_j}}\,(-{\htmlData{tip=13}{\mu}})^{{\htmlData{tip=31}{k}}-{\htmlData{tip=32}{j}}}
\qquad({\htmlData{tip=11}{m_0}}=1)
$$

**Second** (${\htmlData{tip=31}{k}}=2$): $({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^2={\htmlData{tip=0}{X}}^2-2{\htmlData{tip=13}{\mu}} {\htmlData{tip=0}{X}}+{\htmlData{tip=13}{\mu}}^2$, so

$$
{\htmlData{tip=12}{\mu_2}}={\htmlData{tip=11}{m_2}}-2{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=11}{m_1}}+{\htmlData{tip=13}{\mu}}^2={\htmlData{tip=11}{m_2}}-2{\htmlData{tip=13}{\mu}}^2+{\htmlData{tip=13}{\mu}}^2={\htmlData{tip=11}{m_2}}-{\htmlData{tip=13}{\mu}}^2
$$

**Third** (${\htmlData{tip=31}{k}}=3$):

$$
\begin{aligned}
({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^3&={\htmlData{tip=0}{X}}^3-3{\htmlData{tip=13}{\mu}} {\htmlData{tip=0}{X}}^2+3{\htmlData{tip=13}{\mu}}^2{\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}}^3\\
{\htmlData{tip=12}{\mu_3}}&={\htmlData{tip=11}{m_3}}-3{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=11}{m_2}}+3{\htmlData{tip=13}{\mu}}^2\,{\htmlData{tip=11}{m_1}}-{\htmlData{tip=13}{\mu}}^3\\
&={\htmlData{tip=11}{m_3}}-3{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=11}{m_2}}+3{\htmlData{tip=13}{\mu}}^3-{\htmlData{tip=13}{\mu}}^3\\
&={\htmlData{tip=11}{m_3}}-3{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=11}{m_2}}+2{\htmlData{tip=13}{\mu}}^3
\end{aligned}
$$

**Fourth** (${\htmlData{tip=31}{k}}=4$), the same way: ${\htmlData{tip=12}{\mu_4}}={\htmlData{tip=11}{m_4}}-4{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=11}{m_3}}+6{\htmlData{tip=13}{\mu}}^2{\htmlData{tip=11}{m_2}}-3{\htmlData{tip=13}{\mu}}^4$.

---

## Expectation

The **mean** (expectation, expected value) is the first moment:

$$
\boxed{
{\htmlData{tip=13}{\mu}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{\htmlData{tip=2}{x}}{\htmlData{tip=2}{x}}\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\quad\text{or}\quad\int {\htmlData{tip=2}{x}}\,{\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}
\qquad
={\htmlData{tip=7}{M_X}}'(0)={\htmlData{tip=10}{\kappa_1}}
}
$$

**Why ${\htmlData{tip=10}{\kappa_1}}$ is the mean:** ${\htmlData{tip=9}{K}}'({\htmlData{tip=30}{t}})=\frac{{\htmlData{tip=7}{M}}'({\htmlData{tip=30}{t}})}{{\htmlData{tip=7}{M}}({\htmlData{tip=30}{t}})}$ (chain rule), and ${\htmlData{tip=7}{M}}(0)=1$, so ${\htmlData{tip=9}{K}}'(0)={\htmlData{tip=7}{M}}'(0)$.

**Picture:** put mass ${\htmlData{tip=5}{p_X}}({\htmlData{tip=2}{x}})$ at each point ${\htmlData{tip=2}{x}}$ of a weightless rod. ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]$ is the balance point (centre of mass).

**Example (fair die):** ${\htmlData{tip=5}{p_X}}({\htmlData{tip=31}{k}})=\frac16$ for ${\htmlData{tip=31}{k}}=1,\ldots,6$:

$$
{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\frac16(1+2+3+4+5+6)=\frac{21}{6}=3.5
$$

The mean need not be a value ${\htmlData{tip=0}{X}}$ can take.

**No mean:** the Cauchy distribution, with density $\frac{1}{{\htmlData{tip=89}{\pi}}(1+{\htmlData{tip=2}{x}}^2)}$, has tails decaying like $1/{\htmlData{tip=2}{x}}^2$. So $\int|{\htmlData{tip=2}{x}}|\cdot\frac{1}{{\htmlData{tip=89}{\pi}}(1+{\htmlData{tip=2}{x}}^2)}{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}$ behaves like $\int\frac{1}{|{\htmlData{tip=2}{x}}|}{\htmlData{tip=87}{d}}{\htmlData{tip=2}{x}}=\infty$, and the mean does not exist (nor does the <abbr data-full="moment generating function">MGF</abbr>).

For a random vector, take the expectation of each coordinate: ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=3}{\mathbf X}}]=\big({\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=65}{X_1}}],\ldots,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=65}{X_d}}]\big)$.

### Indicators

For an event ${\htmlData{tip=71}{A}}$, the indicator ${\htmlData{tip=24}{\mathbf 1\{A\}}}$ is a Bernoulli <abbr data-full="random variable">RV</abbr> taking value 1 with probability ${\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=71}{A}})$:

$$
\boxed{
{\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=24}{\mathbf 1\{A\}}}\big]=1\cdot{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=71}{A}})+0\cdot{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=71}{A}}^{\htmlData{tip=35}{c}})={\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=71}{A}})
}
$$

So any probability is an expectation. This lets results about expectations (linearity, inequalities) be used on probabilities.

**Counting with indicators.** If ${\htmlData{tip=0}{X}}$ counts how many of the events ${\htmlData{tip=71}{A_1}},\ldots,{\htmlData{tip=71}{A_n}}$ happen, then ${\htmlData{tip=0}{X}}=\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=63}{\mathbf 1}}\{{\htmlData{tip=71}{A_i}}\}$, and by linearity ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=71}{A_i}})$, even when the events are dependent.

### Tail-Sum Formula

For an <abbr data-full="random variable">RV</abbr> taking values in $\{0,1,2,\ldots\}$:

$$
\boxed{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{{\htmlData{tip=31}{k}}=1}^{\infty}{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}\geq {\htmlData{tip=31}{k}})}
$$

> [!proof]- Derivation (2 steps)
> **Step 1: write ${\htmlData{tip=0}{X}}$ as a count.** A value ${\htmlData{tip=0}{X}}={\htmlData{tip=2}{x}}$ is the number of ${\htmlData{tip=31}{k}}\in\{1,2,\ldots\}$ with ${\htmlData{tip=31}{k}}\leq {\htmlData{tip=2}{x}}$, so
>
> $$
> {\htmlData{tip=0}{X}}=\sum_{{\htmlData{tip=31}{k}}=1}^{\infty}{\htmlData{tip=63}{\mathbf 1}}\{{\htmlData{tip=0}{X}}\geq {\htmlData{tip=31}{k}}\}
> $$
>
> **Step 2: take expectations** (linearity, and the indicator rule): ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{\htmlData{tip=31}{k}}{\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=63}{\mathbf 1}}\{{\htmlData{tip=0}{X}}\geq {\htmlData{tip=31}{k}}\}\big]=\sum_{\htmlData{tip=31}{k}}{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}\geq {\htmlData{tip=31}{k}})$.

The continuous version, for ${\htmlData{tip=0}{X}}\geq0$: ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\int_0^\infty{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}>{\htmlData{tip=56}{w}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=56}{w}}$.

---

## Variance

The **variance** is the second central moment: the average squared distance from the mean. The **standard deviation** ${\htmlData{tip=17}{\sigma}}=\sqrt{{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})}$ has the same units as ${\htmlData{tip=0}{X}}$.

$$
\boxed{
{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^2\big]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-{\htmlData{tip=13}{\mu}}^2={\htmlData{tip=7}{M_X}}''(0)-{\htmlData{tip=7}{M_X}}'(0)^2={\htmlData{tip=10}{\kappa_2}}
}
$$

> [!proof]- Derivation of the shortcut and of ${\htmlData{tip=10}{\kappa_2}}$
> **Shortcut.** Expand $({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^2={\htmlData{tip=0}{X}}^2-2{\htmlData{tip=13}{\mu}} {\htmlData{tip=0}{X}}+{\htmlData{tip=13}{\mu}}^2$ and take expectations term by term (${\htmlData{tip=13}{\mu}}$ is a constant):
>
> $$
> {\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^2\big]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-2{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]+{\htmlData{tip=13}{\mu}}^2={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-2{\htmlData{tip=13}{\mu}}^2+{\htmlData{tip=13}{\mu}}^2={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-{\htmlData{tip=13}{\mu}}^2
> $$
>
> **In <abbr data-full="moment generating function">MGF</abbr> terms**, ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]={\htmlData{tip=7}{M}}''(0)$ and ${\htmlData{tip=13}{\mu}}={\htmlData{tip=7}{M}}'(0)$.
>
> **${\htmlData{tip=10}{\kappa_2}}$.** Differentiate ${\htmlData{tip=9}{K}}'={\htmlData{tip=7}{M}}'/{\htmlData{tip=7}{M}}$ with the quotient rule:
>
> $$
> {\htmlData{tip=9}{K}}''({\htmlData{tip=30}{t}})=\frac{{\htmlData{tip=7}{M}}''({\htmlData{tip=30}{t}}){\htmlData{tip=7}{M}}({\htmlData{tip=30}{t}})-{\htmlData{tip=7}{M}}'({\htmlData{tip=30}{t}})^2}{{\htmlData{tip=7}{M}}({\htmlData{tip=30}{t}})^2}
> $$
>
> At 0, ${\htmlData{tip=7}{M}}(0)=1$, so ${\htmlData{tip=9}{K}}''(0)={\htmlData{tip=7}{M}}''(0)-{\htmlData{tip=7}{M}}'(0)^2={\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})$.

**Non-negative:** ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})\geq0$, since it is the average of a square. So ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]\geq\big({\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]\big)^2$. ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})=0$ <abbr data-full="if and only if">iff</abbr> (if and only if) ${\htmlData{tip=0}{X}}={\htmlData{tip=13}{\mu}}$ with probability 1.

**Examples:**

- **Fair die:** ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]=\frac16(1+4+9+16+25+36)=\frac{91}{6}$, and ${\htmlData{tip=13}{\mu}}^2=\frac{49}{4}$. So ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})=\frac{182}{12}-\frac{147}{12}=\frac{35}{12}\approx2.92$ and ${\htmlData{tip=17}{\sigma}}\approx1.71$.
- **Bernoulli:** ${\htmlData{tip=7}{M}}''(0)-{\htmlData{tip=7}{M}}'(0)^2={\htmlData{tip=28}{p}}-{\htmlData{tip=28}{p}}^2={\htmlData{tip=28}{p}}(1-{\htmlData{tip=28}{p}})$.
- **Normal:** ${\htmlData{tip=9}{K}}({\htmlData{tip=30}{t}})={\htmlData{tip=13}{\mu}} {\htmlData{tip=30}{t}}+\frac12{\htmlData{tip=16}{\sigma^2}}{\htmlData{tip=30}{t}}^2$, so ${\htmlData{tip=9}{K}}''(0)={\htmlData{tip=16}{\sigma^2}}$. The parameters really are the mean and variance.
- **Poisson:** every cumulant is ${\htmlData{tip=48}{\lambda}}$, so the mean and variance are both ${\htmlData{tip=48}{\lambda}}$.
- **Exponential:** ${\htmlData{tip=10}{\kappa_1}}=\frac1{\htmlData{tip=48}{\lambda}}$, ${\htmlData{tip=10}{\kappa_2}}=\frac{1}{{\htmlData{tip=48}{\lambda}}^2}$.

### Shifting and Scaling

$$
\boxed{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}}]={\htmlData{tip=33}{a}}{\htmlData{tip=13}{\mu}}+{\htmlData{tip=34}{b}},\qquad{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}})={\htmlData{tip=33}{a}}^2{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})}
$$

Shifting moves the mean but not the spread; scaling multiplies the spread by ${\htmlData{tip=33}{a}}^2$.

> [!proof]- Derivation from the cumulant generating function
> By the linear-transformation rule, ${\htmlData{tip=98}{K_{aX+b}}}({\htmlData{tip=30}{t}})={\htmlData{tip=34}{b}}{\htmlData{tip=30}{t}}+{\htmlData{tip=9}{K_X}}({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}})$. Differentiate with the chain rule:
>
> - Once: ${\htmlData{tip=98}{K_{aX+b}}}'({\htmlData{tip=30}{t}})={\htmlData{tip=34}{b}}+{\htmlData{tip=33}{a}}{\htmlData{tip=9}{K_X}}'({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}})$. At 0: ${\htmlData{tip=34}{b}}+{\htmlData{tip=33}{a}}{\htmlData{tip=13}{\mu}}$.
> - Twice: ${\htmlData{tip=98}{K_{aX+b}}}''({\htmlData{tip=30}{t}})={\htmlData{tip=33}{a}}^2{\htmlData{tip=9}{K_X}}''({\htmlData{tip=33}{a}}{\htmlData{tip=30}{t}})$. At 0: ${\htmlData{tip=33}{a}}^2{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})$. The shift ${\htmlData{tip=34}{b}}$ disappeared at the first derivative.
>
> (Directly: $({\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}})-({\htmlData{tip=33}{a}}{\htmlData{tip=13}{\mu}}+{\htmlData{tip=34}{b}})={\htmlData{tip=33}{a}}({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})$, so the squared deviation is ${\htmlData{tip=33}{a}}^2({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})^2$.)

**Standardising:** ${\htmlData{tip=49}{Z}}=\dfrac{{\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}}}{{\htmlData{tip=17}{\sigma}}}$ has mean 0 and variance $\dfrac{1}{{\htmlData{tip=16}{\sigma^2}}}{\htmlData{tip=16}{\sigma^2}}=1$.

---

## Skewness and Kurtosis

### Standardised Moments

Mean and variance fix location and scale. To describe **shape** alone, remove both: standardise to ${\htmlData{tip=49}{Z}}=({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})/{\htmlData{tip=17}{\sigma}}$ and take its higher moments.

$$
\boxed{
{\htmlData{tip=19}{\gamma_1}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=49}{Z}}^3]=\frac{{\htmlData{tip=12}{\mu_3}}}{{\htmlData{tip=17}{\sigma}}^3}\quad\text{(skewness)},
\qquad
{\htmlData{tip=20}{\gamma_2}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=49}{Z}}^4]=\frac{{\htmlData{tip=12}{\mu_4}}}{{\htmlData{tip=17}{\sigma}}^4}\quad\text{(kurtosis)}
}
$$

**Invariance:** for ${\htmlData{tip=33}{a}}>0$, ${\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}}$ has the same skewness and kurtosis as ${\htmlData{tip=0}{X}}$. Shifting and scaling change ${\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}}$ to ${\htmlData{tip=33}{a}}({\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}})$ and ${\htmlData{tip=17}{\sigma}}$ to ${\htmlData{tip=33}{a}}{\htmlData{tip=17}{\sigma}}$, so ${\htmlData{tip=33}{a}}^3$ cancels in ${\htmlData{tip=12}{\mu_3}}/{\htmlData{tip=17}{\sigma}}^3$ (and ${\htmlData{tip=33}{a}}^4$ in ${\htmlData{tip=12}{\mu_4}}/{\htmlData{tip=17}{\sigma}}^4$). For ${\htmlData{tip=33}{a}}<0$ the skewness flips sign.

**Reading skewness:**

- ${\htmlData{tip=19}{\gamma_1}}>0$: long right tail (large deviations above the mean, cubed, dominate). Example: incomes, waiting times.
- ${\htmlData{tip=19}{\gamma_1}}<0$: long left tail.
- ${\htmlData{tip=19}{\gamma_1}}=0$: e.g. any distribution symmetric about its mean, since positive and negative cubes cancel.

**Reading kurtosis:** the fourth power makes large deviations count heavily, so ${\htmlData{tip=20}{\gamma_2}}$ measures how much of the variance comes from rare, extreme values. The normal distribution has ${\htmlData{tip=20}{\gamma_2}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=49}{Z}}^4]=3$ ([[Continuous Distributions#Standard Normal MGF|Standard Normal MGF]]), so ${\htmlData{tip=20}{\gamma_2}}-3$, the **excess kurtosis**, compares with it. Positive: heavier tails than the normal.

### Cumulants and the Shape of a Distribution

The cumulant generating function gives the third and fourth central moments directly:

$$
\boxed{
{\htmlData{tip=10}{\kappa_1}}={\htmlData{tip=13}{\mu}},\qquad
{\htmlData{tip=10}{\kappa_2}}={\htmlData{tip=16}{\sigma^2}},\qquad
{\htmlData{tip=10}{\kappa_3}}={\htmlData{tip=12}{\mu_3}},\qquad
{\htmlData{tip=10}{\kappa_4}}={\htmlData{tip=12}{\mu_4}}-3{\htmlData{tip=17}{\sigma}}^4
}
$$

so

$$
\boxed{
{\htmlData{tip=19}{\gamma_1}}=\frac{{\htmlData{tip=10}{\kappa_3}}}{{\htmlData{tip=10}{\kappa_2}}^{3/2}},
\qquad
{\htmlData{tip=20}{\gamma_2}}-3=\frac{{\htmlData{tip=10}{\kappa_4}}}{{\htmlData{tip=10}{\kappa_2}}^2}
}
$$

> [!proof]- Derivation by expanding the log (4 steps)
> **Step 1: remove the mean.** Let ${\htmlData{tip=1}{Y}}={\htmlData{tip=0}{X}}-{\htmlData{tip=13}{\mu}}$. Then ${\htmlData{tip=7}{M_X(t)}}={\htmlData{tip=88}{e}}^{{\htmlData{tip=13}{\mu}} {\htmlData{tip=30}{t}}}{\htmlData{tip=100}{M_Y}}({\htmlData{tip=30}{t}})$, so ${\htmlData{tip=9}{K_X(t)}}={\htmlData{tip=13}{\mu}} {\htmlData{tip=30}{t}}+{\htmlData{tip=102}{K_Y}}({\htmlData{tip=30}{t}})$. The term ${\htmlData{tip=13}{\mu}} {\htmlData{tip=30}{t}}$ only affects ${\htmlData{tip=10}{\kappa_1}}$, so ${\htmlData{tip=10}{\kappa_2}},{\htmlData{tip=10}{\kappa_3}},{\htmlData{tip=10}{\kappa_4}}$ of ${\htmlData{tip=0}{X}}$ and ${\htmlData{tip=1}{Y}}$ are equal.
>
> **Step 2: the <abbr data-full="moment generating function">MGF</abbr> of ${\htmlData{tip=1}{Y}}$.** Its raw moments are the central moments of ${\htmlData{tip=0}{X}}$: $0,{\htmlData{tip=16}{\sigma^2}},{\htmlData{tip=12}{\mu_3}},{\htmlData{tip=12}{\mu_4}},\ldots$. So
>
> $$
> {\htmlData{tip=100}{M_Y}}({\htmlData{tip=30}{t}})=1+{\htmlData{tip=55}{u}},
> \qquad
> {\htmlData{tip=55}{u}}=\frac{{\htmlData{tip=16}{\sigma^2}}}{2}{\htmlData{tip=30}{t}}^2+\frac{{\htmlData{tip=12}{\mu_3}}}{6}{\htmlData{tip=30}{t}}^3+\frac{{\htmlData{tip=12}{\mu_4}}}{24}{\htmlData{tip=30}{t}}^4+{\htmlData{tip=57}{O}}({\htmlData{tip=30}{t}}^5)
> $$
>
> **Step 3: take the log.** $\log(1+{\htmlData{tip=55}{u}})={\htmlData{tip=55}{u}}-\frac{{\htmlData{tip=55}{u}}^2}{2}+\frac{{\htmlData{tip=55}{u}}^3}{3}-\cdots$. Here ${\htmlData{tip=55}{u}}$ starts at ${\htmlData{tip=30}{t}}^2$, so ${\htmlData{tip=55}{u}}^2=\frac{{\htmlData{tip=17}{\sigma}}^4}{4}{\htmlData{tip=30}{t}}^4+{\htmlData{tip=57}{O}}({\htmlData{tip=30}{t}}^5)$, and ${\htmlData{tip=55}{u}}^3$ starts at ${\htmlData{tip=30}{t}}^6$. Up to ${\htmlData{tip=30}{t}}^4$:
>
> $$
> {\htmlData{tip=102}{K_Y}}({\htmlData{tip=30}{t}})=\frac{{\htmlData{tip=16}{\sigma^2}}}{2}{\htmlData{tip=30}{t}}^2+\frac{{\htmlData{tip=12}{\mu_3}}}{6}{\htmlData{tip=30}{t}}^3+\Big(\frac{{\htmlData{tip=12}{\mu_4}}}{24}-\frac{{\htmlData{tip=17}{\sigma}}^4}{8}\Big){\htmlData{tip=30}{t}}^4+{\htmlData{tip=57}{O}}({\htmlData{tip=30}{t}}^5)
> $$
>
> **Step 4: read off the cumulants.** The coefficient of ${\htmlData{tip=30}{t}}^{\htmlData{tip=31}{k}}$ is ${\htmlData{tip=10}{\kappa_k}}/{\htmlData{tip=31}{k}}!$:
>
> - ${\htmlData{tip=30}{t}}^2$: ${\htmlData{tip=10}{\kappa_2}}/2={\htmlData{tip=16}{\sigma^2}}/2$, so ${\htmlData{tip=10}{\kappa_2}}={\htmlData{tip=16}{\sigma^2}}$.
> - ${\htmlData{tip=30}{t}}^3$: ${\htmlData{tip=10}{\kappa_3}}/6={\htmlData{tip=12}{\mu_3}}/6$, so ${\htmlData{tip=10}{\kappa_3}}={\htmlData{tip=12}{\mu_3}}$.
> - ${\htmlData{tip=30}{t}}^4$: ${\htmlData{tip=10}{\kappa_4}}/24=\frac{{\htmlData{tip=12}{\mu_4}}}{24}-\frac{3{\htmlData{tip=17}{\sigma}}^4}{24}$, so ${\htmlData{tip=10}{\kappa_4}}={\htmlData{tip=12}{\mu_4}}-3{\htmlData{tip=17}{\sigma}}^4$.

**Normal:** ${\htmlData{tip=9}{K}}({\htmlData{tip=30}{t}})={\htmlData{tip=13}{\mu}} {\htmlData{tip=30}{t}}+\frac12{\htmlData{tip=16}{\sigma^2}}{\htmlData{tip=30}{t}}^2$ has no ${\htmlData{tip=30}{t}}^3$ or higher terms, so ${\htmlData{tip=10}{\kappa_3}}={\htmlData{tip=10}{\kappa_4}}=0$: skewness 0 and excess kurtosis 0. The normal is the reference shape, and higher cumulants measure departure from it.

**Poisson:** all cumulants equal ${\htmlData{tip=48}{\lambda}}$, so

$$
{\htmlData{tip=19}{\gamma_1}}=\frac{{\htmlData{tip=48}{\lambda}}}{{\htmlData{tip=48}{\lambda}}^{3/2}}=\frac{1}{\sqrt{\htmlData{tip=48}{\lambda}}},
\qquad
{\htmlData{tip=20}{\gamma_2}}-3=\frac{{\htmlData{tip=48}{\lambda}}}{{\htmlData{tip=48}{\lambda}}^2}=\frac1{\htmlData{tip=48}{\lambda}}
$$

Both shrink as ${\htmlData{tip=48}{\lambda}}$ grows: large-rate Poisson counts look normal.

**Exponential:** ${\htmlData{tip=10}{\kappa_k}}=\frac{({\htmlData{tip=31}{k}}-1)!}{{\htmlData{tip=48}{\lambda}}^{\htmlData{tip=31}{k}}}$, so

$$
{\htmlData{tip=19}{\gamma_1}}=\frac{2/{\htmlData{tip=48}{\lambda}}^3}{(1/{\htmlData{tip=48}{\lambda}}^2)^{3/2}}=2,
\qquad
{\htmlData{tip=20}{\gamma_2}}-3=\frac{6/{\htmlData{tip=48}{\lambda}}^4}{1/{\htmlData{tip=48}{\lambda}}^4}=6
$$

The same for every ${\htmlData{tip=48}{\lambda}}$: the rate only rescales, and shape is scale-free. The positive skewness is the long right tail of waiting times.

**Sums:** cumulants add over independent sums. For ${\htmlData{tip=36}{n}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> (independent and identically distributed) copies, ${\htmlData{tip=10}{\kappa_k}}$ of the sum is ${\htmlData{tip=36}{n}}{\htmlData{tip=10}{\kappa_k}}$, so the skewness of the sum is $\frac{{\htmlData{tip=36}{n}}{\htmlData{tip=10}{\kappa_3}}}{({\htmlData{tip=36}{n}}{\htmlData{tip=10}{\kappa_2}})^{3/2}}=\frac{{\htmlData{tip=19}{\gamma_1}}}{\sqrt {\htmlData{tip=36}{n}}}$ and the excess kurtosis is $\frac{{\htmlData{tip=20}{\gamma_2}}-3}{{\htmlData{tip=36}{n}}}$. Sums lose their shape and approach the normal, a first look at the central limit theorem.

### Worked Example: Bernoulli Skewness

The same result through raw moments. ${\htmlData{tip=0}{X}}\in\{0,1\}$ with ${\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}=1)={\htmlData{tip=28}{p}}$; write ${\htmlData{tip=29}{q}}=1-{\htmlData{tip=28}{p}}$.

**Raw moments:** ${\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}={\htmlData{tip=0}{X}}$ for every ${\htmlData{tip=31}{k}}\geq1$ (as $0^{\htmlData{tip=31}{k}}=0$, $1^{\htmlData{tip=31}{k}}=1$), so ${\htmlData{tip=11}{m_k}}={\htmlData{tip=28}{p}}$ for all ${\htmlData{tip=31}{k}}$. (Or: every derivative of ${\htmlData{tip=7}{M}}({\htmlData{tip=30}{t}})={\htmlData{tip=29}{q}}+{\htmlData{tip=28}{p}}{\htmlData{tip=88}{e}}^{\htmlData{tip=30}{t}}$ is ${\htmlData{tip=28}{p}}{\htmlData{tip=88}{e}}^{\htmlData{tip=30}{t}}$, which is ${\htmlData{tip=28}{p}}$ at 0.)

**Variance:** ${\htmlData{tip=12}{\mu_2}}={\htmlData{tip=11}{m_2}}-{\htmlData{tip=13}{\mu}}^2={\htmlData{tip=28}{p}}-{\htmlData{tip=28}{p}}^2={\htmlData{tip=28}{p}}{\htmlData{tip=29}{q}}$.

**Third central moment**, using the raw-to-central formula:

$$
{\htmlData{tip=12}{\mu_3}}={\htmlData{tip=11}{m_3}}-3{\htmlData{tip=13}{\mu}}\,{\htmlData{tip=11}{m_2}}+2{\htmlData{tip=13}{\mu}}^3={\htmlData{tip=28}{p}}-3{\htmlData{tip=28}{p}}^2+2{\htmlData{tip=28}{p}}^3={\htmlData{tip=28}{p}}(1-3{\htmlData{tip=28}{p}}+2{\htmlData{tip=28}{p}}^2)={\htmlData{tip=28}{p}}(1-{\htmlData{tip=28}{p}})(1-2{\htmlData{tip=28}{p}})={\htmlData{tip=28}{p}}{\htmlData{tip=29}{q}}({\htmlData{tip=29}{q}}-{\htmlData{tip=28}{p}})
$$

(Factor: $1-3{\htmlData{tip=28}{p}}+2{\htmlData{tip=28}{p}}^2=(1-{\htmlData{tip=28}{p}})(1-2{\htmlData{tip=28}{p}})$; check by expanding. And ${\htmlData{tip=29}{q}}-{\htmlData{tip=28}{p}}=1-2{\htmlData{tip=28}{p}}$.)

**Skewness:**

$$
{\htmlData{tip=19}{\gamma_1}}=\frac{{\htmlData{tip=28}{p}}{\htmlData{tip=29}{q}}({\htmlData{tip=29}{q}}-{\htmlData{tip=28}{p}})}{({\htmlData{tip=28}{p}}{\htmlData{tip=29}{q}})^{3/2}}=\frac{{\htmlData{tip=29}{q}}-{\htmlData{tip=28}{p}}}{\sqrt{{\htmlData{tip=28}{p}}{\htmlData{tip=29}{q}}}}=\frac{1-2{\htmlData{tip=28}{p}}}{\sqrt{{\htmlData{tip=28}{p}}(1-{\htmlData{tip=28}{p}})}}
$$

- ${\htmlData{tip=28}{p}}=\frac12$: ${\htmlData{tip=19}{\gamma_1}}=0$, symmetric.
- ${\htmlData{tip=28}{p}}$ small: ${\htmlData{tip=19}{\gamma_1}}$ large and positive. Mostly 0, with a rare 1 far above the mean.

---

## Several Variables

### Covariance

The **covariance** is the mixed second central moment of two <abbr data-full="random variables">RVs</abbr>. It measures how they move together:

$$
\boxed{
{\htmlData{tip=21}{\operatorname{Cov}(X,Y)}}={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=0}{X}}-{\htmlData{tip=14}{\mu_X}})({\htmlData{tip=1}{Y}}-{\htmlData{tip=108}{\mu_Y}})\big]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}]-{\htmlData{tip=14}{\mu_X}}{\htmlData{tip=108}{\mu_Y}}
}
$$

Positive: when one is above its mean, the other tends to be too. Negative: they tend to be on opposite sides.

> [!proof]- Derivation of the shortcut
> **Step 1: expand the product.**
>
> $$
> ({\htmlData{tip=0}{X}}-{\htmlData{tip=14}{\mu_X}})({\htmlData{tip=1}{Y}}-{\htmlData{tip=108}{\mu_Y}})={\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}-{\htmlData{tip=108}{\mu_Y}}{\htmlData{tip=0}{X}}-{\htmlData{tip=14}{\mu_X}}{\htmlData{tip=1}{Y}}+{\htmlData{tip=14}{\mu_X}}{\htmlData{tip=108}{\mu_Y}}
> $$
>
> **Step 2: take expectations** (linearity):
>
> $$
> {\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}]-{\htmlData{tip=108}{\mu_Y}}{\htmlData{tip=14}{\mu_X}}-{\htmlData{tip=14}{\mu_X}}{\htmlData{tip=108}{\mu_Y}}+{\htmlData{tip=14}{\mu_X}}{\htmlData{tip=108}{\mu_Y}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}]-{\htmlData{tip=14}{\mu_X}}{\htmlData{tip=108}{\mu_Y}}
> $$

**Properties** (each follows by expanding with linearity):

- ${\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=0}{X}},{\htmlData{tip=0}{X}})={\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})$.
- Symmetric: ${\htmlData{tip=21}{\operatorname{Cov}(X,Y)}}={\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=1}{Y}},{\htmlData{tip=0}{X}})$.
- Constants do not covary: ${\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=0}{X}},{\htmlData{tip=35}{c}})=0$.
- **Bilinear:** ${\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}}{\htmlData{tip=1}{Y}},\,{\htmlData{tip=49}{Z}})={\htmlData{tip=33}{a}}{\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=0}{X}},{\htmlData{tip=49}{Z}})+{\htmlData{tip=34}{b}}{\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=1}{Y}},{\htmlData{tip=49}{Z}})$, and the same in the second slot.

### Independent Implies Uncorrelated (Not Conversely)

If ${\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}}$ are independent, then ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}]={\htmlData{tip=14}{\mu_X}}{\htmlData{tip=108}{\mu_Y}}$ ([[#Independent RVs Multiply in Expectation|Independent RVs Multiply in Expectation]]), so ${\htmlData{tip=21}{\operatorname{Cov}(X,Y)}}=0$.

**The converse fails.** Let ${\htmlData{tip=0}{X}}$ be uniform on $\{-1,0,1\}$ and ${\htmlData{tip=1}{Y}}={\htmlData{tip=0}{X}}^2$. ${\htmlData{tip=1}{Y}}$ is a function of ${\htmlData{tip=0}{X}}$, so they are dependent. But:

- ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\frac13(-1+0+1)=0$.
- ${\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}={\htmlData{tip=0}{X}}^3={\htmlData{tip=0}{X}}$, so ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}{\htmlData{tip=1}{Y}}]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]=0$.
- ${\htmlData{tip=21}{\operatorname{Cov}(X,Y)}}=0-0\cdot{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]=0$.

Covariance only detects **linear** dependence.

### Variance of a Sum

$$
\boxed{
{\htmlData{tip=15}{\operatorname{Var}}}\Big(\sum_{{\htmlData{tip=94}{i}}=1}^{\htmlData{tip=36}{{n}}}{\htmlData{tip=33}{a_i}}{\htmlData{tip=65}{X_i}}\Big)=\sum_{{\htmlData{tip=94}{i}}=1}^{\htmlData{tip=36}{{n}}}{\htmlData{tip=33}{a_i}}^2{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=65}{X_i}})+2\sum_{{\htmlData{tip=94}{i}}<{\htmlData{tip=32}{j}}}{\htmlData{tip=33}{a_i}}{\htmlData{tip=33}{a_j}}{\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=65}{X_i}},{\htmlData{tip=65}{X_j}})
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: variance is covariance with itself.** ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=53}{S}})={\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=53}{S}},{\htmlData{tip=53}{S}})$ with ${\htmlData{tip=53}{S}}=\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=33}{a_i}}{\htmlData{tip=65}{X_i}}$.
>
> **Step 2: expand both slots** (bilinearity):
>
> $$
> {\htmlData{tip=21}{\operatorname{Cov}}}\Big(\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=33}{a_i}}{\htmlData{tip=65}{X_i}},\ \sum_{\htmlData{tip=32}{j}}{\htmlData{tip=33}{a_j}}{\htmlData{tip=65}{X_j}}\Big)=\sum_{\htmlData{tip=94}{i}}\sum_{\htmlData{tip=32}{j}}{\htmlData{tip=33}{a_i}}{\htmlData{tip=33}{a_j}}{\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=65}{X_i}},{\htmlData{tip=65}{X_j}})
> $$
>
> **Step 3: split the double sum.** The ${\htmlData{tip=94}{i}}={\htmlData{tip=32}{j}}$ terms give ${\htmlData{tip=33}{a_i}}^2{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=65}{X_i}})$. Each pair ${\htmlData{tip=94}{i}}\neq {\htmlData{tip=32}{j}}$ appears twice, as $({\htmlData{tip=94}{i}},{\htmlData{tip=32}{j}})$ and $({\htmlData{tip=32}{j}},{\htmlData{tip=94}{i}})$, with equal covariance, giving the factor 2.

**Independent (or just uncorrelated) <abbr data-full="random variables">RVs</abbr>:** all covariances vanish, so

$$
{\htmlData{tip=15}{\operatorname{Var}}}\Big(\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=65}{X_i}}\Big)=\sum_{\htmlData{tip=94}{i}}{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=65}{X_i}})
$$

For independent <abbr data-full="random variables">RVs</abbr> this is also "cumulants add" ([[#MGF of a Sum|MGF of a Sum]]) applied to ${\htmlData{tip=10}{\kappa_2}}$.

**Example:** ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}}-{\htmlData{tip=1}{Y}})={\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})+{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}})-2{\htmlData{tip=21}{\operatorname{Cov}(X,Y)}}$. For independent ${\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}}$ the variance of a **difference** is still the **sum** of the variances.

### Correlation

Covariance depends on units (scale ${\htmlData{tip=0}{X}}$ by 100 and the covariance scales by 100). The **correlation coefficient** removes that:

$$
\boxed{
{\htmlData{tip=22}{\rho_{XY}}}=\frac{{\htmlData{tip=21}{\operatorname{Cov}(X,Y)}}}{{\htmlData{tip=18}{\sigma_X}}\,{\htmlData{tip=109}{\sigma_Y}}}\in[-1,1]
}
$$

> [!proof]- Why $|{\htmlData{tip=52}{\rho}}|\leq1$ (3 steps)
> **Step 1: standardise.** Let ${\htmlData{tip=50}{U}}=({\htmlData{tip=0}{X}}-{\htmlData{tip=14}{\mu_X}})/{\htmlData{tip=18}{\sigma_X}}$ and ${\htmlData{tip=51}{V}}=({\htmlData{tip=1}{Y}}-{\htmlData{tip=108}{\mu_Y}})/{\htmlData{tip=109}{\sigma_Y}}$. Both have mean 0 and variance 1, and ${\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=50}{U}},{\htmlData{tip=51}{V}})={\htmlData{tip=22}{\rho_{XY}}}$ (bilinearity: the constants come out as $\frac{1}{{\htmlData{tip=18}{\sigma_X}}{\htmlData{tip=109}{\sigma_Y}}}$, and shifts don't matter).
>
> **Step 2: a variance is never negative.** Using the variance of a sum:
>
> $$
> 0\leq{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=50}{U}}\pm {\htmlData{tip=51}{V}})=1+1\pm2{\htmlData{tip=52}{\rho}}=2(1\pm{\htmlData{tip=52}{\rho}})
> $$
>
> **Step 3: read off both signs.** With $+$: ${\htmlData{tip=52}{\rho}}\geq-1$. With $-$: ${\htmlData{tip=52}{\rho}}\leq1$.
>
> **Equality:** ${\htmlData{tip=52}{\rho}}=1$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=50}{U}}-{\htmlData{tip=51}{V}})=0$, i.e. ${\htmlData{tip=50}{U}}={\htmlData{tip=51}{V}}$: ${\htmlData{tip=1}{Y}}$ is an increasing linear function of ${\htmlData{tip=0}{X}}$. ${\htmlData{tip=52}{\rho}}=-1$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=1}{Y}}$ is a decreasing linear function of ${\htmlData{tip=0}{X}}$.

### Covariance Matrix

For a random vector ${\htmlData{tip=3}{\mathbf X}}\in{\htmlData{tip=90}{\mathbb R}}^{\htmlData{tip=67}{d}}$ with mean ${\htmlData{tip=58}{\boldsymbol\mu}}$, collect all pairwise covariances:

$$
\boxed{
{\htmlData{tip=23}{\Sigma}}={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})^{\htmlData{tip=86}{T}}\big],
\qquad
{\htmlData{tip=23}{\Sigma_{kl}}}={\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=65}{X_k}},{\htmlData{tip=65}{X_l}})
}
$$

The diagonal holds the variances.

- **Symmetric**, since ${\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=65}{X_k}},{\htmlData{tip=65}{X_l}})={\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=65}{X_l}},{\htmlData{tip=65}{X_k}})$.
- **Positive semi-definite**: ${\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=23}{\Sigma}}{\htmlData{tip=59}{\mathbf a}}\geq0$ for every ${\htmlData{tip=59}{\mathbf a}}$.

> [!proof]- Why positive semi-definite
> ${\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=3}{\mathbf X}}$ is a scalar <abbr data-full="random variable">RV</abbr>. Its variance is
>
> $$
> {\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=3}{\mathbf X}})
> ={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}}))^2\big]
> ={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})^{\htmlData{tip=86}{T}}{\htmlData{tip=59}{\mathbf a}}\big]
> ={\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=23}{\Sigma}}{\htmlData{tip=59}{\mathbf a}}
> $$
>
> (A scalar equals its own transpose, so $({\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=60}{\mathbf r}})^2={\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=60}{\mathbf r}}\,{\htmlData{tip=60}{\mathbf r}}^{\htmlData{tip=86}{T}}{\htmlData{tip=59}{\mathbf a}}$.) A variance is never negative.

The multivariate <abbr data-full="moment generating function">MGF</abbr> is ${\htmlData{tip=42}{M_{\mathbf X}(\mathbf t)}}={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=88}{e}}^{{\htmlData{tip=43}{\mathbf t}}^{\htmlData{tip=86}{T}}{\htmlData{tip=3}{\mathbf X}}}\big]$, ${\htmlData{tip=43}{\mathbf t}}\in{\htmlData{tip=90}{\mathbb R}}^{\htmlData{tip=67}{d}}$. Its gradient at $\mathbf 0$ is ${\htmlData{tip=58}{\boldsymbol\mu}}$, and the Hessian of its log at $\mathbf 0$ is ${\htmlData{tip=23}{\Sigma}}$, by the same arguments as in one dimension.

### Linear Transformations

For a fixed matrix ${\htmlData{tip=61}{B}}$ and vector ${\htmlData{tip=62}{\mathbf b}}$:

$$
\boxed{
{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=61}{B}}{\htmlData{tip=3}{\mathbf X}}+{\htmlData{tip=62}{\mathbf b}}]={\htmlData{tip=61}{B}}{\htmlData{tip=58}{\boldsymbol\mu}}+{\htmlData{tip=62}{\mathbf b}},
\qquad
{\htmlData{tip=21}{\operatorname{Cov}}}({\htmlData{tip=61}{B}}{\htmlData{tip=3}{\mathbf X}}+{\htmlData{tip=62}{\mathbf b}})={\htmlData{tip=61}{B}}{\htmlData{tip=23}{\Sigma}} {\htmlData{tip=61}{B}}^{\htmlData{tip=86}{T}}
}
$$

> [!proof]- Derivation
> **Mean:** linearity, row by row.
>
> **Covariance:** subtract the mean, $({\htmlData{tip=61}{B}}{\htmlData{tip=3}{\mathbf X}}+{\htmlData{tip=62}{\mathbf b}})-({\htmlData{tip=61}{B}}{\htmlData{tip=58}{\boldsymbol\mu}}+{\htmlData{tip=62}{\mathbf b}})={\htmlData{tip=61}{B}}({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})$. Then
>
> $$
> {\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=61}{B}}({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})^{\htmlData{tip=86}{T}}{\htmlData{tip=61}{B}}^{\htmlData{tip=86}{T}}\big]={\htmlData{tip=61}{B}}\,{\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})({\htmlData{tip=3}{\mathbf X}}-{\htmlData{tip=58}{\boldsymbol\mu}})^{\htmlData{tip=86}{T}}\big]{\htmlData{tip=61}{B}}^{\htmlData{tip=86}{T}}={\htmlData{tip=61}{B}}{\htmlData{tip=23}{\Sigma}} {\htmlData{tip=61}{B}}^{\htmlData{tip=86}{T}}
> $$
>
> using $({\htmlData{tip=61}{B}}{\htmlData{tip=60}{\mathbf r}})^{\htmlData{tip=86}{T}}={\htmlData{tip=60}{\mathbf r}}^{\htmlData{tip=86}{T}}{\htmlData{tip=61}{B}}^{\htmlData{tip=86}{T}}$ and pulling the constant matrices out of the expectation.

This is the matrix version of ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=33}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=34}{b}})={\htmlData{tip=33}{a}}^2{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=0}{X}})$. With a single row ${\htmlData{tip=61}{B}}={\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}$ it gives ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=3}{\mathbf X}})={\htmlData{tip=59}{\mathbf a}}^{\htmlData{tip=86}{T}}{\htmlData{tip=23}{\Sigma}}{\htmlData{tip=59}{\mathbf a}}$.

---

## Conditional Expectation

The mean of ${\htmlData{tip=1}{Y}}$ under the conditional distribution given ${\htmlData{tip=3}{\mathbf X}}={\htmlData{tip=4}{\mathbf x}}$:

$$
{\htmlData{tip=41}{m}}({\htmlData{tip=4}{\mathbf x}})\triangleq{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}}={\htmlData{tip=4}{\mathbf x}}]=\int {\htmlData{tip=37}{y}}\,{\htmlData{tip=110}{p_{Y\mid\mathbf X=\mathbf x}}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}
$$

This is an ordinary function of ${\htmlData{tip=4}{\mathbf x}}$. Plugging in the random ${\htmlData{tip=3}{\mathbf X}}$ gives the <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}}]\triangleq {\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})$.

**Tower property:**

$$
\boxed{
{\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=38}{g}}({\htmlData{tip=3}{\mathbf X}})\,{\htmlData{tip=1}{Y}}\big]={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=38}{g}}({\htmlData{tip=3}{\mathbf X}})\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}}]\big]
}
$$

for any function ${\htmlData{tip=38}{g}}$. With ${\htmlData{tip=38}{g}}=1$ this is the **law of total expectation**: ${\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}}]\big]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]$.

> [!proof]- Proof
> **Step 1: write the expectation with the joint density.**
>
> $$
> {\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=38}{g}}({\htmlData{tip=3}{\mathbf X}}){\htmlData{tip=1}{Y}}]=\iint {\htmlData{tip=38}{g}}({\htmlData{tip=4}{\mathbf x}})\,{\htmlData{tip=37}{y}}\,{\htmlData{tip=111}{p_{\mathbf X,Y}}}({\htmlData{tip=4}{\mathbf x}},{\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}\,{\htmlData{tip=87}{d}}{\htmlData{tip=4}{\mathbf x}}
> $$
>
> **Step 2: factor the joint** as marginal times conditional (definition of the conditional density):
>
> $$
> {\htmlData{tip=111}{p_{\mathbf X,Y}}}({\htmlData{tip=4}{\mathbf x}},{\htmlData{tip=37}{y}})={\htmlData{tip=82}{p_{\mathbf X}}}({\htmlData{tip=4}{\mathbf x}})\,{\htmlData{tip=110}{p_{Y\mid\mathbf X=\mathbf x}}}({\htmlData{tip=37}{y}})
> $$
>
> **Step 3: do the ${\htmlData{tip=37}{y}}$ integral first.** ${\htmlData{tip=38}{g}}({\htmlData{tip=4}{\mathbf x}})$ and ${\htmlData{tip=82}{p_{\mathbf X}}}({\htmlData{tip=4}{\mathbf x}})$ do not involve ${\htmlData{tip=37}{y}}$, so they move outside it:
>
> $$
> =\int {\htmlData{tip=38}{g}}({\htmlData{tip=4}{\mathbf x}})\,{\htmlData{tip=82}{p_{\mathbf X}}}({\htmlData{tip=4}{\mathbf x}})\underbrace{\Big[\int {\htmlData{tip=37}{y}}\,{\htmlData{tip=110}{p_{Y\mid\mathbf X=\mathbf x}}}({\htmlData{tip=37}{y}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=37}{y}}\Big]}_{=\,{\htmlData{tip=41}{m}}({\htmlData{tip=4}{\mathbf x}})}{\htmlData{tip=87}{d}}{\htmlData{tip=4}{\mathbf x}}
> $$
>
> **Step 4: recognise an expectation over ${\htmlData{tip=3}{\mathbf X}}$.**
>
> $$
> =\int {\htmlData{tip=38}{g}}({\htmlData{tip=4}{\mathbf x}})\,{\htmlData{tip=41}{m}}({\htmlData{tip=4}{\mathbf x}})\,{\htmlData{tip=82}{p_{\mathbf X}}}({\htmlData{tip=4}{\mathbf x}})\,{\htmlData{tip=87}{d}}{\htmlData{tip=4}{\mathbf x}}={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=38}{g}}({\htmlData{tip=3}{\mathbf X}})\,{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})\big]
> $$

**In words:** to average over everything, first average ${\htmlData{tip=1}{Y}}$ at each fixed ${\htmlData{tip=4}{\mathbf x}}$, then average over ${\htmlData{tip=4}{\mathbf x}}$. Anything depending only on ${\htmlData{tip=3}{\mathbf X}}$ behaves like a constant in the inner average.

**Example:** roll a die to get ${\htmlData{tip=54}{N}}$, then flip ${\htmlData{tip=54}{N}}$ fair coins and let ${\htmlData{tip=1}{Y}}$ be the number of heads. Given ${\htmlData{tip=54}{N}}={\htmlData{tip=36}{n}}$, ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid {\htmlData{tip=54}{N}}={\htmlData{tip=36}{n}}]={\htmlData{tip=36}{n}}/2$. So ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=54}{N}}/2]=3.5/2=1.75$.

### Best Mean-Square Predictor

Among all functions ${\htmlData{tip=40}{f}}$ of ${\htmlData{tip=3}{\mathbf X}}$, the conditional mean is the best guess of ${\htmlData{tip=1}{Y}}$ in mean squared error, and what is left over is the average conditional variance:

$$
\boxed{
{\htmlData{tip=6}{\mathbb E}}\Big[\big({\htmlData{tip=1}{Y}}-{\htmlData{tip=40}{f}}({\htmlData{tip=3}{\mathbf X}})\big)^2\Big]
=
{\htmlData{tip=6}{\mathbb E}}\Big[\big({\htmlData{tip=40}{f}}({\htmlData{tip=3}{\mathbf X}})-{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})\big)^2\Big]
+
{\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}})\big]
}
$$

So the error is smallest exactly when ${\htmlData{tip=40}{f}}={\htmlData{tip=41}{m}}$, and the minimum is ${\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}})\big]$.

> [!proof]- Proof (4 steps)
> **Step 1: add and subtract ${\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})$** inside the square, which changes nothing: ${\htmlData{tip=1}{Y}}-{\htmlData{tip=40}{f}}({\htmlData{tip=3}{\mathbf X}})=\underbrace{{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})-{\htmlData{tip=40}{f}}({\htmlData{tip=3}{\mathbf X}})}_{\htmlData{tip=33}{{a}}}+\underbrace{{\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})}_{\htmlData{tip=34}{{b}}}$.
>
> **Step 2: expand.** ${\htmlData{tip=6}{\mathbb E}}[({\htmlData{tip=33}{a}}+{\htmlData{tip=34}{b}})^2]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}^2]+2\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}{\htmlData{tip=34}{b}}]+{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=34}{b}}^2]$.
>
> **Step 3: the cross term is 0.** ${\htmlData{tip=33}{a}}$ depends only on ${\htmlData{tip=3}{\mathbf X}}$, so by the tower property ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}{\htmlData{tip=34}{b}}]={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=33}{a}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=34}{b}}\mid{\htmlData{tip=3}{\mathbf X}}]\big]$, and ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=34}{b}}\mid{\htmlData{tip=3}{\mathbf X}}]={\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})-{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})=0$.
>
> **Step 4: the last term.** Averaging ${\htmlData{tip=1}{Y}}$ first at each fixed ${\htmlData{tip=3}{\mathbf X}}$ (tower property), ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=34}{b}}^2]={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=6}{\mathbb E}}[({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}}))^2\mid{\htmlData{tip=3}{\mathbf X}}]\big]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}})]$. It does not involve ${\htmlData{tip=40}{f}}$, and ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=33}{a}}^2]\geq0$ with equality <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=40}{f}}={\htmlData{tip=41}{m}}$.

With no ${\htmlData{tip=3}{\mathbf X}}$ at all (${\htmlData{tip=40}{f}}$ a constant ${\htmlData{tip=35}{c}}$), this says ${\htmlData{tip=6}{\mathbb E}}[({\htmlData{tip=1}{Y}}-{\htmlData{tip=35}{c}})^2]$ is smallest at ${\htmlData{tip=35}{c}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]$, with minimum ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}})$.

### Law of Total Variance

The **conditional variance** is the variance under the conditional distribution, ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}})={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}}))^2\mid{\htmlData{tip=3}{\mathbf X}}\big]$. Then

$$
\boxed{
{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}})=\underbrace{{\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}})\big]}_{\text{spread within each }{\htmlData{tip=4}{\mathbf x}}}+\underbrace{{\htmlData{tip=15}{\operatorname{Var}}}\big({\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}}]\big)}_{\text{spread of the means}}
}
$$

> [!proof]- Derivation (4 steps)
> Write ${\htmlData{tip=41}{m}}={\htmlData{tip=41}{m}}({\htmlData{tip=3}{\mathbf X}})={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}}]$ and ${\htmlData{tip=13}{\mu}}={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}]$.
>
> **Step 1: add and subtract ${\htmlData{tip=41}{m}}$.**
>
> $$
> {\htmlData{tip=1}{Y}}-{\htmlData{tip=13}{\mu}}=({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}})+({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})
> $$
>
> **Step 2: square and take expectations.**
>
> $$
> {\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}})={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}})^2\big]+{\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})^2\big]+2\,{\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}})({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})\big]
> $$
>
> **Step 3: the cross term is 0.** ${\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}}$ depends only on ${\htmlData{tip=3}{\mathbf X}}$, so by the tower property with ${\htmlData{tip=38}{g}}({\htmlData{tip=3}{\mathbf X}})={\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}}$:
>
> $$
> {\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})\,{\htmlData{tip=1}{Y}}\big]={\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})\,{\htmlData{tip=41}{m}}\big]
> \implies
> {\htmlData{tip=6}{\mathbb E}}\big[({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}})\big]=0
> $$
>
> **Step 4: name the two remaining terms.**
>
> - ${\htmlData{tip=6}{\mathbb E}}[({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}})^2]={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=6}{\mathbb E}}[({\htmlData{tip=1}{Y}}-{\htmlData{tip=41}{m}})^2\mid{\htmlData{tip=3}{\mathbf X}}]\big]={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid{\htmlData{tip=3}{\mathbf X}})\big]$, by the law of total expectation.
> - ${\htmlData{tip=41}{m}}$ has mean ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=41}{m}}]={\htmlData{tip=13}{\mu}}$ (law of total expectation), so ${\htmlData{tip=6}{\mathbb E}}[({\htmlData{tip=41}{m}}-{\htmlData{tip=13}{\mu}})^2]={\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=41}{m}})$.

**Example (die and coins, continued):** given ${\htmlData{tip=54}{N}}={\htmlData{tip=36}{n}}$, ${\htmlData{tip=1}{Y}}$ is a count of heads in ${\htmlData{tip=36}{n}}$ fair flips, with variance ${\htmlData{tip=36}{n}}\cdot\frac14$. So

- ${\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}}\mid {\htmlData{tip=54}{N}})]={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=54}{N}}]/4=3.5/4=0.875$.
- ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=1}{Y}}\mid {\htmlData{tip=54}{N}}])={\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=54}{N}}/2)=\frac14\cdot\frac{35}{12}\approx0.729$.
- ${\htmlData{tip=15}{\operatorname{Var}}}({\htmlData{tip=1}{Y}})\approx0.875+0.729=1.604$.

---

## Relatives of the MGF

### Characteristic Function

$$
{\htmlData{tip=46}{\varphi_X(t)}}={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=88}{e}}^{{\htmlData{tip=64}{\mathrm i}} {\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}\big]={\htmlData{tip=6}{\mathbb E}}[\cos {\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}]+{\htmlData{tip=64}{\mathrm i}}\,{\htmlData{tip=6}{\mathbb E}}[\sin {\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}]
$$

Since $|{\htmlData{tip=88}{e}}^{{\htmlData{tip=64}{\mathrm i}} {\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}|=1$, this is **always finite**, for every distribution. It has the same sum and uniqueness properties, and its derivatives at 0 give ${\htmlData{tip=94}{i}}^{\htmlData{tip=31}{k}}\,{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=31}{k}}]$ when those moments exist. Use it when the <abbr data-full="moment generating function">MGF</abbr> does not exist (e.g. for the Cauchy distribution, whose <abbr data-full="moment generating function">MGF</abbr> is infinite for all ${\htmlData{tip=30}{t}}\neq0$).

### Probability Generating Function

For ${\htmlData{tip=0}{X}}\in\{0,1,2,\ldots\}$:

$$
{\htmlData{tip=44}{G_X(s)}}={\htmlData{tip=6}{\mathbb E}}\big[{\htmlData{tip=45}{s}}^{\htmlData{tip=0}{X}}\big]=\sum_{{\htmlData{tip=31}{k}}=0}^{\infty}{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=31}{k}})\,{\htmlData{tip=45}{s}}^{\htmlData{tip=31}{k}}
$$

It is a power series whose coefficients are the **probabilities**, so ${\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=31}{k}})={\htmlData{tip=44}{G_X}}^{({\htmlData{tip=31}{k}})}(0)/{\htmlData{tip=31}{k}}!$. Also ${\htmlData{tip=44}{G_X}}'(1)={\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=0}{X}}]$. It is the <abbr data-full="moment generating function">MGF</abbr> with ${\htmlData{tip=45}{s}}={\htmlData{tip=88}{e}}^{\htmlData{tip=30}{t}}$.

### Chernoff Bound

<abbr data-full="moment generating functions">MGFs</abbr> also bound tail probabilities, much more sharply than Chebyshev's inequality. For any ${\htmlData{tip=30}{t}}>0$:

$$
\boxed{
{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=0}{X}}\geq {\htmlData{tip=33}{a}})\leq {\htmlData{tip=88}{e}}^{-{\htmlData{tip=30}{t}}{\htmlData{tip=33}{a}}}\,{\htmlData{tip=7}{M_X(t)}}
}
$$

> [!proof]- Derivation (2 steps)
> **Step 1: make the event about a non-negative <abbr data-full="random variable">RV</abbr>.** For ${\htmlData{tip=30}{t}}>0$, ${\htmlData{tip=2}{x}}\mapsto {\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=2}{x}}}$ is increasing, so ${\htmlData{tip=0}{X}}\geq {\htmlData{tip=33}{a}}$ is the same event as ${\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}\geq {\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=33}{a}}}$.
>
> **Step 2: Markov's inequality** ([[Limit Theorems#Markov's Inequality|Markov's Inequality]]) on the non-negative <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}$:
>
> $$
> {\htmlData{tip=76}{\mathbb P}}\big({\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}\geq {\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=33}{a}}}\big)\leq\frac{{\htmlData{tip=6}{\mathbb E}}[{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=0}{X}}}]}{{\htmlData{tip=88}{e}}^{{\htmlData{tip=30}{t}}{\htmlData{tip=33}{a}}}}
> $$

Then choose the ${\htmlData{tip=30}{t}}$ that makes the bound smallest.

**Example:** ${\htmlData{tip=49}{Z}}\sim{\htmlData{tip=26}{\mathcal N}}(0,1)$, ${\htmlData{tip=33}{a}}>0$. The bound is ${\htmlData{tip=88}{e}}^{-{\htmlData{tip=30}{t}}{\htmlData{tip=33}{a}}+{\htmlData{tip=30}{t}}^2/2}$. The exponent $-{\htmlData{tip=30}{t}}{\htmlData{tip=33}{a}}+{\htmlData{tip=30}{t}}^2/2$ has derivative $-{\htmlData{tip=33}{a}}+{\htmlData{tip=30}{t}}$, which is zero at ${\htmlData{tip=30}{t}}={\htmlData{tip=33}{a}}$. So

$$
{\htmlData{tip=76}{\mathbb P}}({\htmlData{tip=49}{Z}}\geq {\htmlData{tip=33}{a}})\leq {\htmlData{tip=88}{e}}^{-{\htmlData{tip=33}{a}}^2/2}
$$

The tail falls off like ${\htmlData{tip=88}{e}}^{-{\htmlData{tip=33}{a}}^2/2}$, while Chebyshev only gives $1/{\htmlData{tip=33}{a}}^2$.

---

<a class="next-note" href="/probability/limit-theorems" data-no-popover="true">Next: Limit Theorems →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="1"></span>$Y$ — A second RV
- <span class="ndef" data-ndef="2"></span>$x$ — A fixed value
- <span class="ndef" data-ndef="3"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="4"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="5"></span>$p_X$ — Probability mass function (PMF, discrete) or probability density function (PDF, continuous) of $X$
- <span class="ndef" data-ndef="6"></span>$\mathbb E[\cdot]$ — Expectation (average)
- <span class="ndef" data-ndef="7"></span>$M_X(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="9"></span>$K_X(t)$ — Cumulant generating function, $\log M_X(t)$
- <span class="ndef" data-ndef="10"></span>$\kappa_k$ — $k$-th cumulant, $K_X^{(k)}(0)$
- <span class="ndef" data-ndef="11"></span>$m_k$ — $k$-th **raw** moment, $\mathbb E[X^k]$
- <span class="ndef" data-ndef="12"></span>$\mu_k$ — $k$-th **central** moment, $\mathbb E[(X-\mu)^k]$
- <span class="ndef" data-ndef="13"></span>$\mu$ — Mean $\mathbb E[X]$
- <span class="ndef" data-ndef="14"></span>$\mu_X$ — Mean of $X$
- <span class="ndef" data-ndef="15"></span>$\operatorname{Var}$ — Variance
- <span class="ndef" data-ndef="16"></span>$\sigma^2$ — Variance
- <span class="ndef" data-ndef="17"></span>$\sigma$ — Standard deviation
- <span class="ndef" data-ndef="18"></span>$\sigma_X$ — Standard deviation of $X$, $\sqrt{\operatorname{Var}(X)}$
- <span class="ndef" data-ndef="19"></span>$\gamma_1$ — Skewness
- <span class="ndef" data-ndef="20"></span>$\gamma_2$ — Kurtosis, $\mu_4/\sigma^4$; $\gamma_2-3$ is the excess kurtosis
- <span class="ndef" data-ndef="21"></span>$\operatorname{Cov}(X,Y)$ — Covariance of $X$ and $Y$
- <span class="ndef" data-ndef="22"></span>$\rho_{XY}$ — Correlation coefficient of $X$ and $Y$
- <span class="ndef" data-ndef="23"></span>$\Sigma$ — Covariance matrix of a random vector
- <span class="ndef" data-ndef="24"></span>$\mathbf 1\{A\}$ — Indicator of event $A$: 1 if $A$ happens, 0 otherwise
- <span class="ndef" data-ndef="26"></span>$\mathcal N(\mu,\sigma^2)$ — Normal (Gaussian) distribution with mean $\mu$ and variance $\sigma^2$
- <span class="ndef" data-ndef="27"></span>$\binom kj$ — Binomial coefficient, "$k$ choose $j$"
- <span class="ndef" data-ndef="28"></span>$p$ — Success probability of a Bernoulli, a number in $[0,1]$ (not a PMF)
- <span class="ndef" data-ndef="29"></span>$q$ — Failure probability, $1-p$
- <span class="ndef" data-ndef="30"></span>$t$ — Argument of the MGF
- <span class="ndef" data-ndef="31"></span>$k$ — Order of a moment or cumulant
- <span class="ndef" data-ndef="32"></span>$j$ — A summation index (as in $\binom kj$)
- <span class="ndef" data-ndef="33"></span>$a$ — A real constant
- <span class="ndef" data-ndef="34"></span>$b$ — A real constant
- <span class="ndef" data-ndef="35"></span>$c$ — A real constant
- <span class="ndef" data-ndef="36"></span>$n$ — Number of terms in a sum
- <span class="ndef" data-ndef="37"></span>$y$ — A value of $Y$, or of $g(X)$
- <span class="ndef" data-ndef="38"></span>$g$ — A function applied to $X$
- <span class="ndef" data-ndef="39"></span>$h$ — A function applied to $Y$
- <span class="ndef" data-ndef="40"></span>$f$ — A predictor of $Y$ from $\mathbf X$
- <span class="ndef" data-ndef="41"></span>$m$ — The regression function $m(\mathbf x)=\mathbb E[Y\mid\mathbf X=\mathbf x]$ (not a raw moment $m_k$)
- <span class="ndef" data-ndef="42"></span>$M_{\mathbf X}(\mathbf t)$ — MGF of a random vector, $\mathbb E[e^{\mathbf t^T\mathbf X}]$
- <span class="ndef" data-ndef="43"></span>$\mathbf t$ — Argument of a vector MGF
- <span class="ndef" data-ndef="44"></span>$G_X(s)$ — Probability generating function, $\mathbb E[s^X]$
- <span class="ndef" data-ndef="45"></span>$s$ — Argument of the probability generating function
- <span class="ndef" data-ndef="46"></span>$\varphi_X(t)$ — Characteristic function, $\mathbb E[e^{\mathrm i tX}]$
- <span class="ndef" data-ndef="47"></span>$F_X$ — CDF of $X$
- <span class="ndef" data-ndef="48"></span>$\lambda$ — Rate of a Poisson or exponential example
- <span class="ndef" data-ndef="49"></span>$Z$ — Standardised $X$, $(X-\mu)/\sigma$
- <span class="ndef" data-ndef="50"></span>$U$ — Standardised $X$, $(X-\mu_X)/\sigma_X$
- <span class="ndef" data-ndef="51"></span>$V$ — Standardised $Y$, $(Y-\mu_Y)/\sigma_Y$
- <span class="ndef" data-ndef="52"></span>$\rho$ — Short for $\rho_{XY}$
- <span class="ndef" data-ndef="53"></span>$S$ — A weighted sum $\sum_ia_iX_i$
- <span class="ndef" data-ndef="54"></span>$N$ — A random number of terms in a sum
- <span class="ndef" data-ndef="55"></span>$u$ — Shorthand for the small quantity inside $\log(1+u)$
- <span class="ndef" data-ndef="56"></span>$w$ — Variable of integration
- <span class="ndef" data-ndef="57"></span>$O$ — $O(t^5)$: terms of order $t^5$ and higher
- <span class="ndef" data-ndef="58"></span>$\boldsymbol\mu$ — Mean vector of $\mathbf X$
- <span class="ndef" data-ndef="59"></span>$\mathbf a$ — A fixed vector
- <span class="ndef" data-ndef="60"></span>$\mathbf r$ — A fixed vector
- <span class="ndef" data-ndef="61"></span>$B$ — A fixed matrix, in $B\mathbf X+\mathbf b$
- <span class="ndef" data-ndef="62"></span>$\mathbf b$ — A fixed shift vector
- <span class="ndef" data-ndef="63"></span>$\mathbf 1$ — The vector of ones
- <span class="ndef" data-ndef="64"></span>$\mathrm i$ — Imaginary unit, $\mathrm i^2=-1$
- <span class="ndef" data-ndef="65"></span>$X_j$ — $j$-th coordinate of $\mathbf X$, a scalar RV
- <span class="ndef" data-ndef="67"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="71"></span>$A$ — An event: a subset of $\Omega$ in $\mathbb F$
- <span class="ndef" data-ndef="76"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="82"></span>$p_{\mathbf X}$ — Joint density of $\mathbf X$
- <span class="ndef" data-ndef="83"></span>$p_{X,Y}$ — Joint density of $X$ and $Y$
- <span class="ndef" data-ndef="86"></span>$T$ — Transpose
- <span class="ndef" data-ndef="87"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="88"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="89"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="90"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="94"></span>$i$ — An index
- <span class="ndef" data-ndef="96"></span>$p_Y$ — Probability mass function (PMF, discrete) or probability density function (PDF, continuous) of $Y$
- <span class="ndef" data-ndef="97"></span>$M_{aX+b}(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="98"></span>$K_{aX+b}(t)$ — Cumulant generating function, $\log M_aX+b(t)$
- <span class="ndef" data-ndef="99"></span>$M_{X+Y}(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="100"></span>$M_Y(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="101"></span>$K_{X+Y}(t)$ — Cumulant generating function, $\log M_X+Y(t)$
- <span class="ndef" data-ndef="102"></span>$K_Y(t)$ — Cumulant generating function, $\log M_Y(t)$
- <span class="ndef" data-ndef="103"></span>$M_{X_1+\cdots+X_n}(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="104"></span>$M_{X_i}(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="105"></span>$M_{X_n}(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="106"></span>$F_{X_n}$ — CDF of $X_n$
- <span class="ndef" data-ndef="107"></span>$M_{X-\mu}(t)$ — Moment generating function, $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="108"></span>$\mu_Y$ — Mean of $Y$
- <span class="ndef" data-ndef="109"></span>$\sigma_Y$ — Standard deviation of $Y$, $\sqrt{\operatorname{Var}(Y)}$
- <span class="ndef" data-ndef="110"></span>$p_{Y\mid\mathbf X=\mathbf x}$ — Probability mass function (PMF, discrete) or probability density function (PDF, continuous) of $Y\mid\mathbf X=\mathbf x$
- <span class="ndef" data-ndef="111"></span>$p_{\mathbf X,Y}$ — Probability mass function (PMF, discrete) or probability density function (PDF, continuous) of $\mathbf X,Y$

</div>
