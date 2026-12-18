---
description: "Probability from the ground up: sample spaces, sigma-algebras, probability measures, random variables, distributions, and joint and conditional densities."
modified: 2026-01-01
lastmod: 2026-12-10
tags: [probability, running-notes]
aliases: [Probability Space, Random Variable, CDF, PDF, Probability Running Notes]
---
## Basic Setup

- **${\htmlData{tip=7}{\Omega}}$**: Sample space, the set of all possible outcomes ${\htmlData{tip=8}{\omega}}$.
- **${\htmlData{tip=9}{\mathbb F}}$**: Collection of subsets of ${\htmlData{tip=7}{\Omega}}$ (the power set for finite or countable ${\htmlData{tip=7}{\Omega}}$; in general, a **${\htmlData{tip=33}{\sigma}}$-algebra**, closed under complements and countable unions).
- Elements of ${\htmlData{tip=9}{\mathbb F}}$ are called **events**.

**Goal:** Assign a *measure* to every set in ${\htmlData{tip=9}{\mathbb F}}$. **Probability** is one such measure.

---

## Probability Measure

$$
{\htmlData{tip=16}{\mathbb P}}:{\htmlData{tip=9}{\mathbb F}}\to[0,1]
$$

${\htmlData{tip=16}{\mathbb P}}$ takes an event and returns a number between 0 and 1.

**Properties** (for events ${\htmlData{tip=10}{A}},{\htmlData{tip=11}{C}}\in{\htmlData{tip=9}{\mathbb F}}$):

1. **Non-negativity:**
   $$
   {\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A}})\geq 0
   $$
2. **Normalization:**
   $$
   {\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=7}{\Omega}})=1,\qquad
   {\htmlData{tip=16}{\mathbb P}}(\varnothing)=0
   $$
3. **Countable Additivity:** For pairwise disjoint events ${\htmlData{tip=10}{A_1}},{\htmlData{tip=10}{A_2}},\ldots$,
   $$
   {\htmlData{tip=16}{\mathbb P}}\left(\bigcup_{{\htmlData{tip=43}{i}}=1}^{\infty}{\htmlData{tip=10}{A_i}}\right)
   =
   \sum_{{\htmlData{tip=43}{i}}=1}^{\infty}{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A_i}})
   $$
   In particular, if ${\htmlData{tip=10}{A}}\cap {\htmlData{tip=11}{C}}=\varnothing$, then ${\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A}}\cup {\htmlData{tip=11}{C}})={\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A}})+{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=11}{C}})$.

---

## Probability Triplet

$$
({\htmlData{tip=7}{\Omega}},{\htmlData{tip=9}{\mathbb F}},{\htmlData{tip=16}{\mathbb P}})
$$

The complete description of a random experiment: outcomes, events, and their probabilities. Also called a **probability space**.

---

## Random Variable

A **random variable** ${\htmlData{tip=0}{X}}$ maps outcomes to real numbers:

$$
{\htmlData{tip=0}{X}}:{\htmlData{tip=7}{\Omega}}\to{\htmlData{tip=39}{\mathbb R}}
$$

It must be **measurable**:

$$
{\htmlData{tip=15}{X^{-1}(B)}}\in{\htmlData{tip=9}{\mathbb F}}
\qquad
\forall {\htmlData{tip=14}{B}}\in{\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}})
$$

where ${\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}})$ is the Borel ${\htmlData{tip=33}{\sigma}}$-algebra, the smallest ${\htmlData{tip=33}{\sigma}}$-algebra containing all intervals $(-\infty,{\htmlData{tip=1}{x}}]$. Its elements ${\htmlData{tip=14}{B}}$ are **Borel sets**: sets of numbers, not events.

It moves the problem from ${\htmlData{tip=7}{\Omega}}$ to the real line. Each part of the triplet has a counterpart:

| Original space | New space (via ${\htmlData{tip=0}{X}}$)                                |
| -------------- | -------------------------------------------------- |
| ${\htmlData{tip=7}{\Omega}}$       | ${\htmlData{tip=39}{\mathbb R}}$ (or ${\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}}$ for a random vector) |
| ${\htmlData{tip=9}{\mathbb F}}$    | Borel ${\htmlData{tip=33}{\sigma}}$-algebra ${\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}})$     |
| ${\htmlData{tip=16}{\mathbb P}}$    | ${\htmlData{tip=17}{\mathbb P_X}}$, the induced distribution            |

---

## Distribution of X (Push-forward)

The **cumulative distribution function (<abbr data-full="cumulative distribution function">CDF</abbr>)** of ${\htmlData{tip=0}{X}}$ is:

$$
{\htmlData{tip=18}{F_X}}({\htmlData{tip=1}{x}})\triangleq{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A}}),
\qquad
{\htmlData{tip=10}{A}}={\htmlData{tip=15}{X^{-1}}}((-\infty,{\htmlData{tip=1}{x}}])=\{{\htmlData{tip=8}{\omega}}\in{\htmlData{tip=7}{\Omega}}:{\htmlData{tip=0}{X}}({\htmlData{tip=8}{\omega}})\leq {\htmlData{tip=1}{x}}\}
$$

i.e. ${\htmlData{tip=18}{F_X}}({\htmlData{tip=1}{x}})={\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=0}{X}}\leq {\htmlData{tip=1}{x}})$.

- ${\htmlData{tip=1}{x}}\in{\htmlData{tip=39}{\mathbb R}}$ is a fixed threshold; ${\htmlData{tip=0}{X}}$ is the random variable.
- ${\htmlData{tip=10}{A}}$ here is the specific event "${\htmlData{tip=0}{X}}$ is at most ${\htmlData{tip=1}{x}}$".
- ${\htmlData{tip=15}{X^{-1}}}$ is the **pre-image**:

  $$
  {\htmlData{tip=15}{X^{-1}(B)}}
  =
  \{{\htmlData{tip=8}{\omega}}\in{\htmlData{tip=7}{\Omega}}:{\htmlData{tip=0}{X}}({\htmlData{tip=8}{\omega}})\in {\htmlData{tip=14}{B}}\}
  $$

  the set of all outcomes that ${\htmlData{tip=0}{X}}$ sends into the Borel set ${\htmlData{tip=14}{B}}$. It exists even when ${\htmlData{tip=0}{X}}$ is not one-to-one.

- ${\htmlData{tip=10}{A}}\in{\htmlData{tip=9}{\mathbb F}}$ is an event (since ${\htmlData{tip=0}{X}}$ is measurable), so ${\htmlData{tip=16}{\mathbb P}}$ can measure it.

**Steps:**

1. Take the set $(-\infty,{\htmlData{tip=1}{x}}]$ on the real line.
2. Pull it back to ${\htmlData{tip=7}{\Omega}}$ using the pre-image ${\htmlData{tip=15}{X^{-1}}}$ to get the event ${\htmlData{tip=10}{A}}$.
3. Measure ${\htmlData{tip=10}{A}}$ using ${\htmlData{tip=16}{\mathbb P}}$.

**Push-forward:** ${\htmlData{tip=16}{\mathbb P}}$ on ${\htmlData{tip=7}{\Omega}}$ is carried by ${\htmlData{tip=0}{X}}$ to a probability measure ${\htmlData{tip=17}{\mathbb P_X}}$ on ${\htmlData{tip=39}{\mathbb R}}$:

$$
\boxed{
{\htmlData{tip=17}{\mathbb P_X}}({\htmlData{tip=14}{B}})
=
{\htmlData{tip=16}{\mathbb P}}\big({\htmlData{tip=15}{X^{-1}(B)}}\big)
}
$$

for every Borel set ${\htmlData{tip=14}{B}}\in{\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}})$. The <abbr data-full="cumulative distribution function">CDF</abbr> is this measure evaluated on intervals: ${\htmlData{tip=18}{F_X}}({\htmlData{tip=1}{x}})={\htmlData{tip=17}{\mathbb P_X}}((-\infty,{\htmlData{tip=1}{x}}])$.

**Distinction:**

- ${\htmlData{tip=17}{\mathbb P_X}}$: Probability distribution (measure, acts on sets).
- ${\htmlData{tip=18}{F_X}}({\htmlData{tip=1}{x}})$: Cumulative distribution function (acts on numbers).

**In one line:** To measure a set of numbers, pull it back to ${\htmlData{tip=7}{\Omega}}$ using the pre-image and measure it there.

---

## Induced Probability Space

$$
({\htmlData{tip=7}{\Omega}},{\htmlData{tip=9}{\mathbb F}},{\htmlData{tip=16}{\mathbb P}})
\xrightarrow{\text{RV }{\htmlData{tip=0}{X}}}
({\htmlData{tip=39}{\mathbb R}},{\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}}),{\htmlData{tip=17}{\mathbb P_X}})
$$

${\htmlData{tip=0}{X}}$ carries the probability space on ${\htmlData{tip=7}{\Omega}}$ to one on ${\htmlData{tip=39}{\mathbb R}}$: outcomes become real numbers, events become Borel sets, and ${\htmlData{tip=16}{\mathbb P}}$ becomes the distribution ${\htmlData{tip=17}{\mathbb P_X}}$.

> [!info] Expanded in [[Transformations of Random Variables]]
> The distribution of ${\htmlData{tip=34}{g}}({\htmlData{tip=0}{X}})$: the <abbr data-full="cumulative distribution function">CDF</abbr> method, monotone maps, the Jacobian.

---

## Vector-Valued Random Variables

In general, the range space of an <abbr data-full="random variable">RV</abbr> is ${\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}}$:

$$
{\htmlData{tip=2}{\mathbf X}}:{\htmlData{tip=7}{\Omega}}\to{\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}},
\qquad
{\htmlData{tip=2}{\mathbf X}}({\htmlData{tip=8}{\omega}})
=
({\htmlData{tip=4}{X_1}}({\htmlData{tip=8}{\omega}}),\ldots,{\htmlData{tip=4}{X_d}}({\htmlData{tip=8}{\omega}}))
$$

- ${\htmlData{tip=4}{X_j}}$ (plain, subscript ${\htmlData{tip=44}{j}}$): the ${\htmlData{tip=44}{j}}$-th **coordinate** of ${\htmlData{tip=2}{\mathbf X}}$, itself a scalar <abbr data-full="random variable">RV</abbr>.
- ${\htmlData{tip=3}{\mathbf x}}=({\htmlData{tip=5}{x_1}},\ldots,{\htmlData{tip=5}{x_d}})\in{\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}}$: a fixed point, with coordinates ${\htmlData{tip=5}{x_j}}$.

The interval $(-\infty,{\htmlData{tip=1}{x}}]$ is replaced by a **Cartesian product** of intervals:

$$
(-\infty,{\htmlData{tip=5}{x_1}}]\times\cdots\times(-\infty,{\htmlData{tip=5}{x_d}}]
$$

The joint <abbr data-full="cumulative distribution function">CDF</abbr> is the probability of the pre-image of this product under ${\htmlData{tip=2}{\mathbf X}}$:

$$
\boxed{
\begin{aligned}
{\htmlData{tip=22}{F_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})
&=
{\htmlData{tip=16}{\mathbb P}}\Big({\htmlData{tip=2}{\mathbf X}}^{-1}\big((-\infty,{\htmlData{tip=5}{x_1}}]\times\cdots\times(-\infty,{\htmlData{tip=5}{x_d}}]\big)\Big)\\
&=
{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=4}{X_1}}\leq {\htmlData{tip=5}{x_1}},\ldots,{\htmlData{tip=4}{X_d}}\leq {\htmlData{tip=5}{x_d}})
\end{aligned}
}
$$

> [!info] Expanded in [[Multivariate Gaussian]]
> The Gaussian on ${\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}}$: density, construction, marginals and conditionals.

---

## Joint Distributions

Let ${\htmlData{tip=0}{X}},{\htmlData{tip=27}{Y}}:{\htmlData{tip=7}{\Omega}}\to{\htmlData{tip=39}{\mathbb R}}$ be two scalar <abbr data-full="random variables">RVs</abbr> on the same ${\htmlData{tip=7}{\Omega}}$, with distributions ${\htmlData{tip=17}{\mathbb P_X}}$ and ${\htmlData{tip=16}{\mathbb P}}_{\htmlData{tip=27}{Y}}$.

The **joint distribution** is the push-forward measure induced by the random vector $({\htmlData{tip=0}{X}},{\htmlData{tip=27}{Y}})$:

$$
{\htmlData{tip=21}{\mathbb P_{X,Y}}}({\htmlData{tip=14}{B}})
=
{\htmlData{tip=16}{\mathbb P}}\left(({\htmlData{tip=0}{X}},{\htmlData{tip=27}{Y}})^{-1}({\htmlData{tip=14}{B}})\right),
\qquad
{\htmlData{tip=14}{B}}\in{\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}}^2)
$$

The **joint <abbr data-full="cumulative distribution function">CDF</abbr>** at fixed thresholds ${\htmlData{tip=29}{a}},{\htmlData{tip=30}{b}}\in{\htmlData{tip=39}{\mathbb R}}$ is the probability of the event ${\htmlData{tip=12}{E}}$ where both conditions hold:

$$
\boxed{
\begin{aligned}
{\htmlData{tip=23}{F_{X,Y}}}({\htmlData{tip=29}{a}},{\htmlData{tip=30}{b}})&={\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=12}{E}}),\\
{\htmlData{tip=12}{E}}&={\htmlData{tip=15}{X^{-1}}}((-\infty,{\htmlData{tip=29}{a}}])\cap {\htmlData{tip=27}{Y}}^{-1}((-\infty,{\htmlData{tip=30}{b}}])
\end{aligned}
}
$$

i.e. ${\htmlData{tip=23}{F_{X,Y}}}({\htmlData{tip=29}{a}},{\htmlData{tip=30}{b}})={\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=0}{X}}\leq {\htmlData{tip=29}{a}},\ {\htmlData{tip=27}{Y}}\leq {\htmlData{tip=30}{b}})$. With ${\htmlData{tip=6}{d}}$ scalar <abbr data-full="random variables">RVs</abbr> ${\htmlData{tip=4}{X_1}},\ldots,{\htmlData{tip=4}{X_d}}$, stacking them gives the random vector ${\htmlData{tip=2}{\mathbf X}}$ (see [[#Vector-Valued Random Variables|Vector-Valued Random Variables]]).

**Note:** The joint distribution is a valid **measure**, since it is ${\htmlData{tip=16}{\mathbb P}}$ evaluated on pre-images of measurable sets.

> [!info] Expanded in [[Probability Tools#Independence|Independence]]
> When the joint <abbr data-full="cumulative distribution function">CDF</abbr> factorises into the marginals; <abbr data-full="independent and identically distributed">i.i.d.</abbr> samples.

---

## Probability Density Function

For a continuous scalar <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=0}{X}}$ with distribution ${\htmlData{tip=17}{\mathbb P_X}}$, the **probability density function (<abbr data-full="probability density function">PDF</abbr>)** is a function ${\htmlData{tip=19}{p_X}}:{\htmlData{tip=39}{\mathbb R}}\to{\htmlData{tip=39}{\mathbb R}}^+$ such that

$$
{\htmlData{tip=18}{F_X}}({\htmlData{tip=1}{x}})=\int_{-\infty}^{\htmlData{tip=1}{{x}}}{\htmlData{tip=19}{p_X}}({\htmlData{tip=31}{t}})\,{\htmlData{tip=36}{d}}{\htmlData{tip=31}{t}}
$$

and more generally, for any Borel set ${\htmlData{tip=14}{B}}$,

$$
\boxed{
{\htmlData{tip=17}{\mathbb P_X}}({\htmlData{tip=14}{B}})
=
\int_{\htmlData{tip=14}{B}} {\htmlData{tip=19}{p_X}}({\htmlData{tip=31}{t}})\,{\htmlData{tip=36}{d}}{\htmlData{tip=31}{t}}
}
$$

where ${\htmlData{tip=31}{t}}$ is the integration variable and ${\htmlData{tip=1}{x}}$ is the fixed threshold from [[#Distribution of X (Push-forward)|Distribution of X (Push-forward)]].

For a random vector ${\htmlData{tip=2}{\mathbf X}}$, the density is ${\htmlData{tip=24}{p_{\mathbf X}}}:{\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}}\to{\htmlData{tip=39}{\mathbb R}}^+$, with ${\htmlData{tip=20}{\mathbb P_{\mathbf X}}}({\htmlData{tip=14}{B}})=\int_{\htmlData{tip=14}{B}} {\htmlData{tip=24}{p_{\mathbf X}}}({\htmlData{tip=32}{\mathbf u}})\,{\htmlData{tip=36}{d}}{\htmlData{tip=32}{\mathbf u}}$ for ${\htmlData{tip=14}{B}}\in{\htmlData{tip=13}{\mathcal B}}({\htmlData{tip=39}{\mathbb R}}^{\htmlData{tip=6}{d}})$.

- The <abbr data-full="probability density function">PDF</abbr> is **not a measure**. ${\htmlData{tip=19}{p_X}}$ can be evaluated at a point, but ${\htmlData{tip=19}{p_X}}({\htmlData{tip=1}{x}})$ is not a probability, and its values can exceed 1.
- Integrating over a set ${\htmlData{tip=14}{B}}$ gives ${\htmlData{tip=17}{\mathbb P_X}}({\htmlData{tip=14}{B}})$, which is a valid probability because ${\htmlData{tip=17}{\mathbb P_X}}$ is a measure.

**Notation:** When a density exists, it determines the distribution one-to-one. So the math is defined in terms of distributions but is often written with densities, e.g. "${\htmlData{tip=3}{\mathbf x}}\sim {\htmlData{tip=24}{p_{\mathbf X}}}$" for "${\htmlData{tip=3}{\mathbf x}}\sim{\htmlData{tip=20}{\mathbb P_{\mathbf X}}}$".

> [!info] Expanded in [[Discrete Distributions]]
> The probability mass function and the standard discrete families.

---

## Conditional Distributions

For events ${\htmlData{tip=10}{A}},{\htmlData{tip=11}{C}}\in{\htmlData{tip=9}{\mathbb F}}$ with ${\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=11}{C}})>0$:

$$
{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A}}\mid {\htmlData{tip=11}{C}})
=
\frac{{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=10}{A}}\cap {\htmlData{tip=11}{C}})}{{\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=11}{C}})}
$$

For two scalar <abbr data-full="random variables">RVs</abbr> ${\htmlData{tip=0}{X}},{\htmlData{tip=27}{Y}}:{\htmlData{tip=7}{\Omega}}\to{\htmlData{tip=39}{\mathbb R}}$ with joint density ${\htmlData{tip=25}{p_{X,Y}}}$, the **conditional density** of ${\htmlData{tip=0}{X}}$ given ${\htmlData{tip=27}{Y}}={\htmlData{tip=28}{y}}$ (where ${\htmlData{tip=46}{p_Y}}({\htmlData{tip=28}{y}})>0$) is:

$$
{\htmlData{tip=26}{p_{X\mid Y=y}}}({\htmlData{tip=1}{x}})
=
\frac{{\htmlData{tip=25}{p_{X,Y}}}({\htmlData{tip=1}{x}},{\htmlData{tip=28}{y}})}{{\htmlData{tip=46}{p_Y}}({\htmlData{tip=28}{y}})}
$$

- ${\htmlData{tip=1}{x}},{\htmlData{tip=28}{y}}\in{\htmlData{tip=39}{\mathbb R}}$: points at which the densities are evaluated.
- ${\htmlData{tip=25}{p_{X,Y}}}$: Joint density.
- ${\htmlData{tip=46}{p_Y}}$: **Marginal density**, obtained by integrating out ${\htmlData{tip=0}{X}}$ over its range ${\htmlData{tip=39}{\mathbb R}}$ (here ${\htmlData{tip=1}{x}}$ is the integration variable):

$$
{\htmlData{tip=46}{p_Y}}({\htmlData{tip=28}{y}})
=
\int_{{\htmlData{tip=39}{\mathbb R}}}{\htmlData{tip=25}{p_{X,Y}}}({\htmlData{tip=1}{x}},{\htmlData{tip=28}{y}})\,{\htmlData{tip=36}{d}}{\htmlData{tip=1}{x}}
$$

**Note:** If ${\htmlData{tip=27}{Y}}$ is continuous, ${\htmlData{tip=16}{\mathbb P}}({\htmlData{tip=27}{Y}}={\htmlData{tip=28}{y}})=0$, so the event formula above cannot be applied with ${\htmlData{tip=11}{C}}={\htmlData{tip=27}{Y}}^{-1}(\{{\htmlData{tip=28}{y}}\})=\{{\htmlData{tip=27}{Y}}={\htmlData{tip=28}{y}}\}$. The density ratio is used instead.

> [!info] Expanded in [[Probability Tools#Law of Total Probability|Conditioning tools]]
> Total probability, Bayes' rule, and conditional expectation with the tower property.

---

<a class="next-note track-next" data-track="probability" href="/probability/probability-distributions" data-no-popover="true">Next: Probability Distributions →</a><a class="next-note track-next" data-track="ml" href="/machine-learning/" data-no-popover="true">Next: Machine Learning →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="1"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="2"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="3"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="4"></span>$X_j$ — $j$-th coordinate of $\mathbf X$, a scalar RV
- <span class="ndef" data-ndef="5"></span>$x_j$ — $j$-th coordinate of $\mathbf x$, a number
- <span class="ndef" data-ndef="6"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="7"></span>$\Omega$ — Sample space: all outcomes
- <span class="ndef" data-ndef="8"></span>$\omega$ — An outcome
- <span class="ndef" data-ndef="9"></span>$\mathbb F$ — $\sigma$-algebra of events on $\Omega$
- <span class="ndef" data-ndef="10"></span>$A$ — An event: a subset of $\Omega$ in $\mathbb F$
- <span class="ndef" data-ndef="11"></span>$C$ — An event
- <span class="ndef" data-ndef="12"></span>$E$ — An event
- <span class="ndef" data-ndef="13"></span>$\mathcal B$ — Borel $\sigma$-algebra
- <span class="ndef" data-ndef="14"></span>$B$ — A Borel set: a subset of $\mathbb R$ or $\mathbb R^d$
- <span class="ndef" data-ndef="15"></span>$X^{-1}(B)$ — Pre-image: all outcomes $X$ sends into $B$
- <span class="ndef" data-ndef="16"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="17"></span>$\mathbb P_X$ — Distribution of $X$: the push-forward, $\mathbb P_X(B)=\mathbb P(X^{-1}(B))$
- <span class="ndef" data-ndef="18"></span>$F_X$ — Cumulative distribution function (CDF) of $X$, $F_X(x)=\mathbb P(X\le x)$
- <span class="ndef" data-ndef="19"></span>$p_X$ — Density of $X$ (acts on points; not a probability)
- <span class="ndef" data-ndef="20"></span>$\mathbb P_{\mathbf X}$ — Distribution of the random vector $\mathbf X$
- <span class="ndef" data-ndef="21"></span>$\mathbb P_{X,Y}$ — Joint distribution of $X$ and $Y$
- <span class="ndef" data-ndef="22"></span>$F_{\mathbf X}$ — Joint CDF of $\mathbf X$
- <span class="ndef" data-ndef="23"></span>$F_{X,Y}$ — Joint CDF of $X$ and $Y$
- <span class="ndef" data-ndef="24"></span>$p_{\mathbf X}$ — Joint density of $\mathbf X$
- <span class="ndef" data-ndef="25"></span>$p_{X,Y}$ — Joint density of $X$ and $Y$
- <span class="ndef" data-ndef="26"></span>$p_{X\mid Y=y}$ — Conditional density of $X$ given $Y=y$
- <span class="ndef" data-ndef="27"></span>$Y$ — A second random variable on the same sample space
- <span class="ndef" data-ndef="28"></span>$y$ — A fixed value of $Y$
- <span class="ndef" data-ndef="29"></span>$a$ — Upper limit for $X$ in the joint CDF $F_{X,Y}(a,b)$
- <span class="ndef" data-ndef="30"></span>$b$ — Upper limit for $Y$ in the joint CDF $F_{X,Y}(a,b)$
- <span class="ndef" data-ndef="31"></span>$t$ — Variable of integration
- <span class="ndef" data-ndef="32"></span>$\mathbf u$ — Variable of integration (a vector)
- <span class="ndef" data-ndef="33"></span>$\sigma$ — Only in "$\sigma$-algebra": a collection of subsets closed under complements and countable unions
- <span class="ndef" data-ndef="34"></span>$g$ — A function applied to a random variable, as in $g(X)$
- <span class="ndef" data-ndef="36"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="39"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="43"></span>$i$ — An index
- <span class="ndef" data-ndef="44"></span>$j$ — An index
- <span class="ndef" data-ndef="46"></span>$p_Y$ — Density of $Y$ (acts on points; not a probability)

</div>
