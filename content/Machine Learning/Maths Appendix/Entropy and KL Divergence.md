---
description: "Information content, entropy, cross-entropy and KL divergence with their properties, Gibbs' inequality, entropy bounds, and forward versus reverse KL."
modified: 2026-01-18
lastmod: 2026-12-10
tags: [information-theory, theorem]
aliases: [KL Divergence Properties, KL Divergence, Kullback-Leibler Divergence, Entropy, Cross-Entropy, Information Content, Surprisal, Gibbs' Inequality, Forward vs Reverse KL]
---

Every proof below is one application of Jensen's inequality ([[Probability Tools]]), after rewriting a sum as an expectation under ${\htmlData{tip=2}{p}}$.


---

## Information Content

For an event ${\htmlData{tip=15}{A}}$ with probability ${\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=15}{A}})$, the **information content** (or **surprisal**) is

$$
\boxed{{\htmlData{tip=5}{I(A)}}\triangleq-\log{\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=15}{A}})}
$$

- It measures how surprising it is to observe ${\htmlData{tip=15}{A}}$: rare events carry a lot of information, likely events carry little.
- A certain event (${\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=15}{A}})=1$) carries zero information; as ${\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=15}{A}})\to 0$, ${\htmlData{tip=5}{I(A)}}\to\infty$.
- For independent events, ${\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=15}{A}}\cap {\htmlData{tip=16}{C}})={\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=15}{A}})\,{\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=16}{C}})$, so ${\htmlData{tip=5}{I}}({\htmlData{tip=15}{A}}\cap {\htmlData{tip=16}{C}})={\htmlData{tip=5}{I(A)}}+{\htmlData{tip=5}{I}}({\htmlData{tip=16}{C}})$: the $\log$ makes information **add** for independent events.
- Units: bits for $\log_2$, nats for $\ln$.

---

## Entropy

Let ${\htmlData{tip=11}{X}}$ be a discrete random variable (<abbr data-full="random variable">RV</abbr>) with probability mass function (<abbr data-full="probability mass function">PMF</abbr>) ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})={\htmlData{tip=0}{\mathbb P}}({\htmlData{tip=11}{X}}={\htmlData{tip=12}{x}})$. Observing the value ${\htmlData{tip=12}{x}}$ has surprisal $-\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$. Averaging this over all values gives the **entropy**:

$$
\boxed{
{\htmlData{tip=6}{H(\mathbb P)}}
=
\underset{{\htmlData{tip=4}{X\sim\mathbb P}}}{{\htmlData{tip=33}{\mathbb E}}}\big[-\log {\htmlData{tip=2}{p}}({\htmlData{tip=11}{X}})\big]
=
-\sum_{\htmlData{tip=12}{{x}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})
}
$$

- Entropy is the **expected surprisal**: the average information gained per observation of ${\htmlData{tip=11}{X}}$, i.e. how uncertain ${\htmlData{tip=11}{X}}$ is.
- For ${\htmlData{tip=10}{K}}$ possible values, $0\leq {\htmlData{tip=6}{H(\mathbb P)}}\leq\log {\htmlData{tip=10}{K}}$. It is 0 <abbr data-full="if and only if">iff</abbr> (if and only if) ${\htmlData{tip=11}{X}}$ is deterministic, and $\log {\htmlData{tip=10}{K}}$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=11}{X}}$ is uniform: then no value is more predictable than another. (Proof in [[#Corollary: Entropy Bounds|Corollary: Entropy Bounds]], since it uses the Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence.)

**Continuous case (differential entropy).** For a density, ${\htmlData{tip=23}{h}}({\htmlData{tip=2}{p}})=-\int {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\,{\htmlData{tip=29}{d}}{\htmlData{tip=12}{x}}$. It is used the same way, but it is **not** a limit of the discrete entropy and can be **negative** (a density can exceed 1), so the bounds above do not apply. Example: the uniform density on $[0,\tfrac12]$ equals 2, giving ${\htmlData{tip=23}{h}}=-\log2<0$.

---

## Cross-Entropy

Let ${\htmlData{tip=0}{\mathbb P}}$ and ${\htmlData{tip=1}{\mathbb Q}}$ be two distributions on the same space, with <abbr data-full="probability mass functions">PMFs</abbr> ${\htmlData{tip=2}{p}}$ and ${\htmlData{tip=3}{q}}$ (two whole distributions here, not a success probability and its complement). The **cross-entropy** is

$$
\boxed{
{\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}
=
\underset{{\htmlData{tip=4}{X\sim\mathbb P}}}{{\htmlData{tip=33}{\mathbb E}}}\big[-\log {\htmlData{tip=3}{q}}({\htmlData{tip=11}{X}})\big]
=
-\sum_{\htmlData{tip=12}{{x}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})
}
$$

i.e. the average surprisal when data come from ${\htmlData{tip=0}{\mathbb P}}$ but are scored using ${\htmlData{tip=1}{\mathbb Q}}$. With ${\htmlData{tip=1}{\mathbb Q}}={\htmlData{tip=0}{\mathbb P}}$ it is the entropy.

**From samples.** If ${\htmlData{tip=0}{\mathbb P}}$ is known only through samples ${\htmlData{tip=22}{x_1}},\ldots,{\htmlData{tip=22}{x_N}}$ drawn from it, the expectation becomes an average: ${\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}\approx-\frac1{\htmlData{tip=21}{N}}\sum_{\htmlData{tip=36}{i}}\log {\htmlData{tip=3}{q}}({\htmlData{tip=22}{x_i}})$. This is exact for the **empirical distribution** $\hat{{\htmlData{tip=0}{\mathbb P}}}$ (mass $\frac1{\htmlData{tip=21}{N}}$ on each sample): ${\htmlData{tip=6}{H}}(\hat{{\htmlData{tip=0}{\mathbb P}}},{\htmlData{tip=1}{\mathbb Q}})=-\frac1{\htmlData{tip=21}{N}}\sum_{\htmlData{tip=36}{i}}\log {\htmlData{tip=3}{q}}({\htmlData{tip=22}{x_i}})$.

---

## KL Divergence

The excess of cross-entropy over entropy, i.e. the **extra** average surprisal paid for scoring ${\htmlData{tip=0}{\mathbb P}}$'s data with ${\htmlData{tip=1}{\mathbb Q}}$:

$$
\begin{aligned}
{\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}-{\htmlData{tip=6}{H(\mathbb P)}}
&=
\sum_{\htmlData{tip=12}{{x}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})-\sum_{\htmlData{tip=12}{{x}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})\\
&=
\sum_{\htmlData{tip=12}{{x}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log\frac{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}{{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})}
\triangleq
{\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=0}{\mathbb P}}\,\Vert\,{\htmlData{tip=1}{\mathbb Q}})
\end{aligned}
$$

For densities on ${\htmlData{tip=32}{\mathbb R}}^{\htmlData{tip=27}{d}}$, the sum becomes an integral:

$$
\boxed{
{\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=2}{p}}\,\Vert\,{\htmlData{tip=3}{q}})
=
\int {\htmlData{tip=2}{p}}({\htmlData{tip=13}{\mathbf x}})\log\frac{{\htmlData{tip=2}{p}}({\htmlData{tip=13}{\mathbf x}})}{{\htmlData{tip=3}{q}}({\htmlData{tip=13}{\mathbf x}})}\,{\htmlData{tip=29}{d}}{\htmlData{tip=13}{\mathbf x}}
=
\underset{{\htmlData{tip=14}{\mathbf X}}\sim {\htmlData{tip=2}{p}}}{{\htmlData{tip=33}{\mathbb E}}}\Big[\log\frac{{\htmlData{tip=2}{p}}({\htmlData{tip=14}{\mathbf X}})}{{\htmlData{tip=3}{q}}({\htmlData{tip=14}{\mathbf X}})}\Big]
}
$$

**Conventions:**

- $0\log\frac{0}{{\htmlData{tip=3}{q}}}=0$: values with ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})=0$ contribute nothing. Equivalently, the sum runs over the **support** ${\htmlData{tip=9}{\operatorname{supp}(p)}}=\{{\htmlData{tip=12}{x}}:{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})>0\}$.
- If ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})>0$ but ${\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})=0$ for some ${\htmlData{tip=12}{x}}$, then ${\htmlData{tip=8}{D_{KL}}}=+\infty$: ${\htmlData{tip=1}{\mathbb Q}}$ calls impossible something that actually happens.

For densities, replace sums with integrals. Every step below carries over, with "for all ${\htmlData{tip=12}{x}}$" weakened to "almost everywhere".

**Properties** (proved below):

1. **Not symmetric:** in general ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}\neq {\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=1}{\mathbb Q}}\Vert{\htmlData{tip=0}{\mathbb P}})$.
2. **Non-negative:** ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}\geq 0$.
3. **Zero <abbr data-full="if and only if">iff</abbr> equal:** ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}=0$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=0}{\mathbb P}}={\htmlData{tip=1}{\mathbb Q}}$.

A **divergence** is a mismatch measure with properties 2 and 3. Property 1 is why <abbr data-full="Kullback–Leibler">KL</abbr> is not a distance (metric).

---

## KL Properties

### Not Symmetric

> [!proof]- Proof by counterexample
> A counterexample suffices. Take ${\htmlData{tip=0}{\mathbb P}}=\text{Bernoulli}(\tfrac12)$ and ${\htmlData{tip=1}{\mathbb Q}}=\text{Bernoulli}(\tfrac14)$, in nats:
>
> $$
> \begin{aligned}
> {\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}
> &=\tfrac12\log\frac{1/2}{1/4}+\tfrac12\log\frac{1/2}{3/4}
> =\tfrac12\log2+\tfrac12\log\tfrac23
> =\tfrac12\log\Big(2\cdot\tfrac23\Big)
> =\tfrac12\log\tfrac43
> \approx0.144\\
> {\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=1}{\mathbb Q}}\Vert{\htmlData{tip=0}{\mathbb P}})
> &=\tfrac14\log\frac{1/4}{1/2}+\tfrac34\log\frac{3/4}{1/2}
> =\tfrac14\log\tfrac12+\tfrac34\log\tfrac32
> =-\tfrac14\log2+\tfrac34\log\tfrac32
> \approx0.131
> \end{aligned}
> $$
>
> (Each term is $\text{prob under the first}\times\log\frac{\text{prob under the first}}{\text{prob under the second}}$, summed over the two outcomes $1$ and $0$. Simplify each fraction first, then combine logs with $\log {\htmlData{tip=19}{a}}+\log {\htmlData{tip=20}{b}}=\log {\htmlData{tip=19}{a}}{\htmlData{tip=20}{b}}$. Numerically: $\log\tfrac43\approx0.288$, $\log2\approx0.693$, $\log\tfrac32\approx0.405$.)
>
> These differ, so ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}\neq {\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=1}{\mathbb Q}}\Vert{\htmlData{tip=0}{\mathbb P}})$ in general. $\blacksquare$

**A sharper example:** if ${\htmlData{tip=1}{\mathbb Q}}$ gives 0 probability to a value that ${\htmlData{tip=0}{\mathbb P}}$ allows, then ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}=\infty$, while ${\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=1}{\mathbb Q}}\Vert{\htmlData{tip=0}{\mathbb P}})$ can be finite.

**Why the asymmetry:** the expectation is taken under the **first** argument. ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}$ heavily penalises places where ${\htmlData{tip=0}{\mathbb P}}$ has mass and ${\htmlData{tip=1}{\mathbb Q}}$ does not, and barely cares about the reverse.

### Non-Negative

> [!proof]- Proof (3 steps)
> **Step 1: flip the ratio.** Work with $-{\htmlData{tip=8}{D_{KL}}}$ so the ratio is ${\htmlData{tip=3}{q}}/{\htmlData{tip=2}{p}}$:
>
> $$
> -{\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}
> =
> \sum_{{\htmlData{tip=12}{x}}\in{\htmlData{tip=9}{\operatorname{supp}(p)}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log\frac{{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})}{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}
> $$
>
> This is ${\htmlData{tip=33}{\mathbb E}}_{{\htmlData{tip=11}{X}}\sim {\htmlData{tip=2}{p}}}\big[\log\frac{{\htmlData{tip=3}{q}}({\htmlData{tip=11}{X}})}{{\htmlData{tip=2}{p}}({\htmlData{tip=11}{X}})}\big]$.
>
> **Step 2: Jensen.** $\log$ is concave, so ${\htmlData{tip=33}{\mathbb E}}[\log {\htmlData{tip=17}{Y}}]\leq\log{\htmlData{tip=33}{\mathbb E}}[{\htmlData{tip=17}{Y}}]$ ([[Probability Tools#Jensen's Inequality|Jensen's inequality]]), with ${\htmlData{tip=17}{Y}}={\htmlData{tip=3}{q}}({\htmlData{tip=11}{X}})/{\htmlData{tip=2}{p}}({\htmlData{tip=11}{X}})$. Writing the expectation out, each ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$ weight cancels the ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$ in the denominator:
>
> $$
> -{\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}
> \leq
> \log\sum_{{\htmlData{tip=12}{x}}\in{\htmlData{tip=9}{\operatorname{supp}(p)}}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\frac{{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})}{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}
> =
> \log\sum_{{\htmlData{tip=12}{x}}\in{\htmlData{tip=9}{\operatorname{supp}(p)}}}{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})
> $$
>
> Read right to left, this is the usual trick of multiplying each term ${\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})$ by $\frac{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}=1$, which turns the plain sum $\sum_{\htmlData{tip=12}{x}}{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})$ into an expectation under ${\htmlData{tip=2}{p}}$ ([[Probability Tools#Expectation|Expectation]]).
>
> **Step 3: bound the sum.** ${\htmlData{tip=3}{q}}$ sums to 1 over all of ${\htmlData{tip=24}{\mathcal X}}$, so its sum over the support of ${\htmlData{tip=2}{p}}$ is at most 1, and $\log$ is increasing:
>
> $$
> \log\sum_{{\htmlData{tip=12}{x}}\in{\htmlData{tip=9}{\operatorname{supp}(p)}}}{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})\leq\log1=0
> $$
>
> So $-{\htmlData{tip=8}{D_{KL}}}\leq0$, i.e.
>
> $$
> \boxed{{\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}\geq0}
> $$
>
> $\blacksquare$

### Zero iff Equal

> [!proof]- Proof
> **($\Leftarrow$)** If ${\htmlData{tip=2}{p}}={\htmlData{tip=3}{q}}$, every term is ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log1=0$.
>
> **($\Rightarrow$)** If ${\htmlData{tip=8}{D_{KL}}}=0$, both inequalities in [[#Non-Negative|Non-Negative]] must be equalities.
>
> - **Step 2 (Jensen) is an equality.** $\log$ is strictly concave, so by the [[Probability Tools#Equality Condition|Equality Condition]], the ratio ${\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})/{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$ is a constant ${\htmlData{tip=18}{c}}$ on ${\htmlData{tip=9}{\operatorname{supp}(p)}}$. So ${\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})={\htmlData{tip=18}{c}}\,{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$ there.
> - **Step 3 is an equality.** $\sum_{{\htmlData{tip=12}{x}}\in{\htmlData{tip=9}{\operatorname{supp}(p)}}}{\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})=1$, so ${\htmlData{tip=1}{\mathbb Q}}$ puts no mass outside the support of ${\htmlData{tip=2}{p}}$. Also $1=\sum_{{\htmlData{tip=9}{\operatorname{supp}(p)}}}{\htmlData{tip=18}{c}}\,{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})={\htmlData{tip=18}{c}}$.
>
> So ${\htmlData{tip=3}{q}}={\htmlData{tip=2}{p}}$ on the support of ${\htmlData{tip=2}{p}}$, and both are 0 outside it:
>
> $$
> \boxed{{\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}=0\iff{\htmlData{tip=0}{\mathbb P}}={\htmlData{tip=1}{\mathbb Q}}}
> $$
>
> $\blacksquare$

---

## Gibbs' Inequality

Since ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}={\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}-{\htmlData{tip=6}{H(\mathbb P)}}$, non-negativity and the zero case say:

$$
\boxed{
{\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}\geq {\htmlData{tip=6}{H(\mathbb P)}},
\qquad\text{equality iff }{\htmlData{tip=1}{\mathbb Q}}={\htmlData{tip=0}{\mathbb P}}
}
$$

Scoring data from ${\htmlData{tip=0}{\mathbb P}}$ with any other ${\htmlData{tip=1}{\mathbb Q}}$ costs extra surprisal on average. Equivalently, **over ${\htmlData{tip=1}{\mathbb Q}}$, the cross-entropy ${\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}$ is minimised exactly at ${\htmlData{tip=1}{\mathbb Q}}={\htmlData{tip=0}{\mathbb P}}$**, and since ${\htmlData{tip=6}{H(\mathbb P)}}$ does not involve ${\htmlData{tip=1}{\mathbb Q}}$, minimising ${\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}$ over ${\htmlData{tip=1}{\mathbb Q}}$ is the same problem as minimising ${\htmlData{tip=7}{H(\mathbb P,\mathbb Q)}}$.

---

## Corollary: Entropy Bounds

$$
\boxed{0\leq {\htmlData{tip=6}{H(\mathbb P)}}\leq\log {\htmlData{tip=10}{K}}}
$$

> [!proof]- Proof
> **Lower bound.** Each ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\in[0,1]$, so $\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\leq0$ and every term $-{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$ is $\geq0$. A sum of non-negative terms is non-negative.
>
> It is 0 only if every term is 0, i.e. each ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})$ is 0 or 1 (using $0\log0=0$). Since the probabilities sum to 1, exactly one value has probability 1: ${\htmlData{tip=11}{X}}$ is deterministic.
>
> **Upper bound.** Let ${\htmlData{tip=25}{u}}({\htmlData{tip=12}{x}})=\frac1{\htmlData{tip=10}{K}}$ be the uniform <abbr data-full="probability mass function">PMF</abbr> on the ${\htmlData{tip=10}{K}}$ values.
>
> **Step 1: compare with the uniform distribution:**
>
> $$
> {\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=0}{\mathbb P}}\Vert{\htmlData{tip=26}{\mathbb U}})=\sum_{\htmlData{tip=12}{x}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log\frac{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}{1/{\htmlData{tip=10}{K}}}
> $$
>
> **Step 2: split the log.** $\log\frac{{\htmlData{tip=2}{p}}}{1/{\htmlData{tip=10}{K}}}=\log {\htmlData{tip=2}{p}}+\log {\htmlData{tip=10}{K}}$:
>
> $$
> =\sum_{\htmlData{tip=12}{x}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log {\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})+\log {\htmlData{tip=10}{K}}\underbrace{\sum_{\htmlData{tip=12}{x}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}_{=1}=-{\htmlData{tip=6}{H(\mathbb P)}}+\log {\htmlData{tip=10}{K}}
> $$
>
> **Step 3: use ${\htmlData{tip=8}{D_{KL}}}\geq0$** ([[#Non-Negative|Non-Negative]]): $-{\htmlData{tip=6}{H(\mathbb P)}}+\log {\htmlData{tip=10}{K}}\geq0$, i.e. ${\htmlData{tip=6}{H(\mathbb P)}}\leq\log {\htmlData{tip=10}{K}}$. Equality holds exactly when ${\htmlData{tip=8}{D_{KL}}}=0$, i.e. when ${\htmlData{tip=0}{\mathbb P}}$ is uniform ([[#Zero iff Equal|Zero iff Equal]]).
>
> **Direct route (Jensen with $\frac{{\htmlData{tip=2}{p}}}{{\htmlData{tip=2}{p}}}$).** Entropy is an expectation under ${\htmlData{tip=2}{p}}$ of $\log\frac1{{\htmlData{tip=2}{p}}({\htmlData{tip=11}{X}})}$, and $\log$ is concave:
>
> $$
> {\htmlData{tip=6}{H(\mathbb P)}}=\sum_{\htmlData{tip=12}{x}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\log\frac1{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}\leq\log\sum_{\htmlData{tip=12}{x}}{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\frac1{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}=\log\sum_{\htmlData{tip=12}{x}}1=\log {\htmlData{tip=10}{K}}
> $$
>
> Read right to left: ${\htmlData{tip=10}{K}}=\sum_{\htmlData{tip=12}{x}}1$, and multiplying each 1 by $\frac{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}{{\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})}$ makes it an expectation under ${\htmlData{tip=2}{p}}$.

---

## Forward vs Reverse KL

Asymmetry matters when ${\htmlData{tip=0}{\mathbb P}}$ is fixed (a target) and ${\htmlData{tip=1}{\mathbb Q}}$ is chosen from a family to approximate it. The two directions behave differently.

**Forward, $\min_{{\htmlData{tip=1}{\mathbb Q}}}{\htmlData{tip=8}{D_{KL}(\mathbb P\Vert\mathbb Q)}}$:**

- The average is under ${\htmlData{tip=0}{\mathbb P}}$. Wherever ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})>0$, a ${\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})\approx0$ makes $\log\frac{{\htmlData{tip=2}{p}}}{{\htmlData{tip=3}{q}}}$ huge, so ${\htmlData{tip=1}{\mathbb Q}}$ is forced to **cover all of ${\htmlData{tip=0}{\mathbb P}}$'s mass** ("mass-covering").
- If ${\htmlData{tip=0}{\mathbb P}}$ is known only through samples, this direction is still estimable: the ${\htmlData{tip=1}{\mathbb Q}}$-dependent part, $-{\htmlData{tip=33}{\mathbb E}}_{{\htmlData{tip=0}{\mathbb P}}}[\log {\htmlData{tip=3}{q}}({\htmlData{tip=11}{X}})]$, becomes an average of $-\log {\htmlData{tip=3}{q}}$ over the samples.

**Reverse, $\min_{{\htmlData{tip=1}{\mathbb Q}}}{\htmlData{tip=8}{D_{KL}}}({\htmlData{tip=1}{\mathbb Q}}\Vert{\htmlData{tip=0}{\mathbb P}})$:**

- The average is under ${\htmlData{tip=1}{\mathbb Q}}$. Wherever ${\htmlData{tip=2}{p}}({\htmlData{tip=12}{x}})\approx0$, a ${\htmlData{tip=3}{q}}({\htmlData{tip=12}{x}})>0$ is heavily penalised, while ignoring regions where ${\htmlData{tip=0}{\mathbb P}}$ has mass costs nothing. So ${\htmlData{tip=1}{\mathbb Q}}$ tends to **settle on one region of high ${\htmlData{tip=0}{\mathbb P}}$** ("mode-seeking").
- This direction is natural when ${\htmlData{tip=1}{\mathbb Q}}$ is the distribution we can sample from and evaluate.

**Example:** if ${\htmlData{tip=0}{\mathbb P}}$ has two well-separated peaks and ${\htmlData{tip=1}{\mathbb Q}}$ must be a single Gaussian, the forward fit spreads over both peaks, centred between them. The reverse fit locks onto one peak.


<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathbb P$ — A distribution on $\mathcal X$
- <span class="ndef" data-ndef="1"></span>$\mathbb Q$ — A second distribution on $\mathcal X$
- <span class="ndef" data-ndef="2"></span>$p$ — Probability mass function (PMF) or density of $\mathbb P$. (Not a success probability.)
- <span class="ndef" data-ndef="3"></span>$q$ — PMF or density of $\mathbb Q$. (Not $1-p$.)
- <span class="ndef" data-ndef="4"></span>$X\sim\mathbb P$ — Random variable (RV) $X$ with distribution $\mathbb P$
- <span class="ndef" data-ndef="5"></span>$I(A)$ — Information content (surprisal) of event $A$
- <span class="ndef" data-ndef="6"></span>$H(\mathbb P)$ — Entropy of $\mathbb P$ (a function of a distribution, not of an RV)
- <span class="ndef" data-ndef="7"></span>$H(\mathbb P,\mathbb Q)$ — Cross-entropy: data from $\mathbb P$ scored with $\mathbb Q$
- <span class="ndef" data-ndef="8"></span>$D_{KL}(\mathbb P\Vert\mathbb Q)$ — KL divergence of $\mathbb Q$ from $\mathbb P$
- <span class="ndef" data-ndef="9"></span>$\operatorname{supp}(p)$ — Support: $\{x:p(x)>0\}$
- <span class="ndef" data-ndef="10"></span>$K$ — Number of values of a discrete RV
- <span class="ndef" data-ndef="11"></span>$X$ — A random variable with distribution $\mathbb P$
- <span class="ndef" data-ndef="12"></span>$x$ — A value of $X$
- <span class="ndef" data-ndef="13"></span>$\mathbf x$ — A value of a random vector
- <span class="ndef" data-ndef="14"></span>$\mathbf X$ — A random vector
- <span class="ndef" data-ndef="15"></span>$A$ — An event
- <span class="ndef" data-ndef="16"></span>$C$ — A second event
- <span class="ndef" data-ndef="17"></span>$Y$ — The random variable $q(X)/p(X)$
- <span class="ndef" data-ndef="18"></span>$c$ — A constant
- <span class="ndef" data-ndef="19"></span>$a$ — A positive number
- <span class="ndef" data-ndef="20"></span>$b$ — A positive number
- <span class="ndef" data-ndef="21"></span>$N$ — Number of samples
- <span class="ndef" data-ndef="22"></span>$x_i$ — The $i$-th sample
- <span class="ndef" data-ndef="23"></span>$h$ — Differential entropy, $-\int p\log p$
- <span class="ndef" data-ndef="24"></span>$\mathcal X$ — The set of values of $X$
- <span class="ndef" data-ndef="25"></span>$u$ — The uniform PMF on $K$ values, $u(x)=1/K$
- <span class="ndef" data-ndef="26"></span>$\mathbb U$ — The uniform distribution on $K$ values
- <span class="ndef" data-ndef="27"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="29"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="32"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="33"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="36"></span>$i$ — An index

</div>
