---
description: "Independence and i.i.d. variables, total probability, Bayes' rule, conditional expectation and the tower property, sample averages and Jensen's inequality."
modified: 2026-01-10
lastmod: 2026-12-10
tags: [probability, prerequisites]
aliases: [Prerequisites, Independence, i.i.d., Law of Total Probability, Bayes' Rule, Tower Property, Conditional Expectation Basics, Jensen, Jensen's Inequality, Convex Function, Concave Function, Lower Bound on the Log of a Sum]
---

## Independence

Events ${\htmlData{tip=4}{A}},{\htmlData{tip=5}{C}}$ are **independent** if knowing one occurred does not change the probability of the other:

$$
{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\cap {\htmlData{tip=5}{C}})={\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})\,{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}})
\quad\Longleftrightarrow\quad
{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\mid {\htmlData{tip=5}{C}})={\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})\ \ (\text{when }{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}})>0)
$$

random variables (<abbr data-full="random variables">RVs</abbr>) ${\htmlData{tip=0}{X}},{\htmlData{tip=16}{Y}}$ are independent if every event about ${\htmlData{tip=0}{X}}$ is independent of every event about ${\htmlData{tip=16}{Y}}$. With densities, the joint factorises, and conditioning changes nothing:

$$
\boxed{
{\htmlData{tip=9}{p_{X,Y}}}({\htmlData{tip=1}{x}},{\htmlData{tip=17}{y}})={\htmlData{tip=8}{p_X}}({\htmlData{tip=1}{x}})\,{\htmlData{tip=65}{p_Y}}({\htmlData{tip=17}{y}})
\quad\Longleftrightarrow\quad
{\htmlData{tip=10}{p_{X\mid Y=y}}}({\htmlData{tip=1}{x}})={\htmlData{tip=8}{p_X}}({\htmlData{tip=1}{x}})
}
$$

Two <abbr data-full="random variables">RVs</abbr> on the same sample space always have a joint distribution; whether it factorises is a separate property.

### i.i.d.

${\htmlData{tip=36}{X_1}},\ldots,{\htmlData{tip=36}{X_N}}$ are **independent and identically distributed** if they are mutually independent and all have the same distribution: ${\htmlData{tip=32}{N}}$ repetitions of one experiment under the same conditions. The joint density is a product of copies of one density:

$$
\boxed{
{\htmlData{tip=31}{p}}({\htmlData{tip=26}{x_1}},\ldots,{\htmlData{tip=26}{x_N}})=\prod_{{\htmlData{tip=62}{i}}=1}^{\htmlData{tip=32}{{N}}}{\htmlData{tip=8}{p_X}}({\htmlData{tip=26}{x_i}})
}
$$

Taking $\log$ turns the product into a sum, $\log {\htmlData{tip=31}{p}}({\htmlData{tip=26}{x_1}},\ldots,{\htmlData{tip=26}{x_N}})=\sum_{\htmlData{tip=62}{i}}\log {\htmlData{tip=8}{p_X}}({\htmlData{tip=26}{x_i}})$.

---

## Law of Total Probability

If events ${\htmlData{tip=6}{C_1}},\ldots,{\htmlData{tip=6}{C_K}}$ partition the sample space (cover it, no overlaps):

$$
\boxed{
{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})=\sum_{\htmlData{tip=21}{{k}}}{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\mid {\htmlData{tip=6}{C_k}})\,{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=6}{C_k}})
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: cut ${\htmlData{tip=4}{A}}$ into pieces.** The ${\htmlData{tip=6}{C_k}}$ cover everything without overlapping, so the pieces ${\htmlData{tip=4}{A}}\cap {\htmlData{tip=6}{C_k}}$ cover ${\htmlData{tip=4}{A}}$ without overlapping: ${\htmlData{tip=4}{A}}=\bigcup_{\htmlData{tip=21}{k}}({\htmlData{tip=4}{A}}\cap {\htmlData{tip=6}{C_k}})$.
>
> **Step 2: add up the pieces** (countable additivity, since they are disjoint): ${\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})=\sum_{\htmlData{tip=21}{k}}{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\cap {\htmlData{tip=6}{C_k}})$.
>
> **Step 3: rewrite each piece** with the definition of conditional probability, ${\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\cap {\htmlData{tip=6}{C_k}})={\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\mid {\htmlData{tip=6}{C_k}})\,{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=6}{C_k}})$.

**Density version** (marginalising), with ${\htmlData{tip=16}{Y}}$ discrete and ${\htmlData{tip=2}{\mathbf X}}$ continuous:

$$
{\htmlData{tip=51}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})=\sum_{\htmlData{tip=21}{{k}}}{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=16}{Y}}={\htmlData{tip=21}{k}})\,{\htmlData{tip=66}{p_{\mathbf X\mid Y=k}}}({\htmlData{tip=3}{\mathbf x}})
$$

A density built this way, as a weighted sum over the values of a hidden discrete variable, is called a **mixture**.

---

## Bayes' Rule

Often ${\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\mid {\htmlData{tip=5}{C}})$ is easy to state (how likely an observation is under each possible cause) while ${\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}}\mid {\htmlData{tip=4}{A}})$ is what is wanted (which cause, given the observation). Bayes' rule turns the conditioning round:

$$
\boxed{
\underbrace{{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=16}{Y}}={\htmlData{tip=21}{k}}\mid{\htmlData{tip=2}{\mathbf X}}={\htmlData{tip=3}{\mathbf x}})}_{\text{posterior}}
=
\frac{\overbrace{{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=16}{Y}}={\htmlData{tip=21}{k}})}^{\text{prior}}\ \overbrace{{\htmlData{tip=66}{p_{\mathbf X\mid Y=k}}}({\htmlData{tip=3}{\mathbf x}})}^{\text{likelihood}}}{\underbrace{{\htmlData{tip=51}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})}_{\text{evidence}}}
}
$$

The evidence is the law of total probability, ${\htmlData{tip=51}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})=\sum_{\htmlData{tip=63}{j}}{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=16}{Y}}={\htmlData{tip=63}{j}})\,{\htmlData{tip=67}{p_{\mathbf X\mid Y=j}}}({\htmlData{tip=3}{\mathbf x}})$. It is the same for every ${\htmlData{tip=21}{k}}$, so comparing posteriors only needs the numerators.

> [!proof]- Derivation (events)
> Write the probability of "both ${\htmlData{tip=4}{A}}$ and ${\htmlData{tip=5}{C}}$" in two ways, using the definition of conditional probability each way round:
>
> $$
> {\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\cap {\htmlData{tip=5}{C}})={\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\mid {\htmlData{tip=5}{C}})\,{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}})
> \qquad\text{and}\qquad
> {\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\cap {\htmlData{tip=5}{C}})={\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}}\mid {\htmlData{tip=4}{A}})\,{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})
> $$
>
> Set them equal and divide by ${\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})$:
>
> $$
> {\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}}\mid {\htmlData{tip=4}{A}})=\frac{{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}\mid {\htmlData{tip=5}{C}})\,{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=5}{C}})}{{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})}
> $$
>
> With ${\htmlData{tip=5}{C}}=\{{\htmlData{tip=16}{Y}}={\htmlData{tip=21}{k}}\}$ and ${\htmlData{tip=4}{A}}=$ "${\htmlData{tip=2}{\mathbf X}}$ near ${\htmlData{tip=3}{\mathbf x}}$", the probabilities of ${\htmlData{tip=4}{A}}$ become densities, giving the boxed form.

---

## Expectation

The probability-weighted average of a function of ${\htmlData{tip=0}{X}}$, computed from the distribution of ${\htmlData{tip=0}{X}}$ alone:

$$
\boxed{
{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=22}{g}}({\htmlData{tip=0}{X}})]=\int {\htmlData{tip=22}{g}}({\htmlData{tip=1}{x}})\,{\htmlData{tip=8}{p_X}}({\htmlData{tip=1}{x}})\,{\htmlData{tip=56}{d}}{\htmlData{tip=1}{x}}
\qquad\Big(\text{discrete: }\textstyle\sum_{\htmlData{tip=1}{x}}{\htmlData{tip=22}{g}}({\htmlData{tip=1}{x}})\,{\htmlData{tip=8}{p_X}}({\htmlData{tip=1}{x}})\Big)
}
$$

- **Linear** for any <abbr data-full="random variables">RVs</abbr>, independent or not: ${\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=18}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=19}{b}}{\htmlData{tip=16}{Y}}]={\htmlData{tip=18}{a}}\,{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]+{\htmlData{tip=19}{b}}\,{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}]$.
- **Preserves order:** if ${\htmlData{tip=22}{g}}({\htmlData{tip=1}{x}})\geq {\htmlData{tip=23}{h}}({\htmlData{tip=1}{x}})$ for every ${\htmlData{tip=1}{x}}$, then ${\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=22}{g}}({\htmlData{tip=0}{X}})]\geq{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=23}{h}}({\htmlData{tip=0}{X}})]$.
- **Probabilities are expectations:** ${\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=13}{\mathbf 1\{A\}}}]=1\cdot{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})+0\cdot{\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}}^{\htmlData{tip=20}{c}})={\htmlData{tip=7}{\mathbb P}}({\htmlData{tip=4}{A}})$.
- **Any weighted sum is an expectation.** If weights ${\htmlData{tip=24}{w}}({\htmlData{tip=1}{x}})\geq0$ sum to 1, then $\sum_{\htmlData{tip=1}{x}}{\htmlData{tip=24}{w}}({\htmlData{tip=1}{x}})\,{\htmlData{tip=22}{g}}({\htmlData{tip=1}{x}})={\htmlData{tip=11}{\mathbb E}}_{{\htmlData{tip=0}{X}}\sim {\htmlData{tip=24}{w}}}[{\htmlData{tip=22}{g}}({\htmlData{tip=0}{X}})]$. So a plain sum $\sum_{\htmlData{tip=1}{x}}{\htmlData{tip=18}{a}}({\htmlData{tip=1}{x}})$ becomes an expectation by multiplying each term by $\frac{{\htmlData{tip=24}{w}}({\htmlData{tip=1}{x}})}{{\htmlData{tip=24}{w}}({\htmlData{tip=1}{x}})}=1$: $\sum_{\htmlData{tip=1}{x}}{\htmlData{tip=18}{a}}({\htmlData{tip=1}{x}})=\sum_{\htmlData{tip=1}{x}}{\htmlData{tip=24}{w}}({\htmlData{tip=1}{x}})\frac{{\htmlData{tip=18}{a}}({\htmlData{tip=1}{x}})}{{\htmlData{tip=24}{w}}({\htmlData{tip=1}{x}})}={\htmlData{tip=11}{\mathbb E}}_{{\htmlData{tip=0}{X}}\sim {\htmlData{tip=24}{w}}}\Big[\frac{{\htmlData{tip=18}{a}}({\htmlData{tip=0}{X}})}{{\htmlData{tip=24}{w}}({\htmlData{tip=0}{X}})}\Big]$.

> [!info] Expanded in [[Expectation and Moments]]
> Variance, moments, the moment generating function, covariance.

---

## Conditional Expectation and the Tower Property

Replace the density by the conditional density:

$$
{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}\mid {\htmlData{tip=0}{X}}={\htmlData{tip=1}{x}}]=\int {\htmlData{tip=17}{y}}\,{\htmlData{tip=68}{p_{Y\mid X=x}}}({\htmlData{tip=17}{y}})\,{\htmlData{tip=56}{d}}{\htmlData{tip=17}{y}}
$$

It is a function of ${\htmlData{tip=1}{x}}$; plugging in the <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=0}{X}}$ gives the <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}\mid {\htmlData{tip=0}{X}}]$. Averaging it over ${\htmlData{tip=0}{X}}$ gives back the plain expectation, the **tower property**:

$$
\boxed{
{\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}\mid {\htmlData{tip=0}{X}}]\big]={\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}]
}
$$

i.e. average within each value of ${\htmlData{tip=0}{X}}$ first, then over ${\htmlData{tip=0}{X}}$. The same holds for any function: ${\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=22}{g}}({\htmlData{tip=0}{X}},{\htmlData{tip=16}{Y}})\big]={\htmlData{tip=11}{\mathbb E}}_{\htmlData{tip=0}{X}}\Big[{\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=22}{g}}({\htmlData{tip=0}{X}},{\htmlData{tip=16}{Y}})\mid {\htmlData{tip=0}{X}}\big]\Big]$.

> [!proof]- Derivation (2 steps)
> **Step 1: write out both averages.** ${\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}\mid {\htmlData{tip=0}{X}}]\big]=\int\Big(\int {\htmlData{tip=17}{y}}\,{\htmlData{tip=68}{p_{Y\mid X=x}}}({\htmlData{tip=17}{y}})\,{\htmlData{tip=56}{d}}{\htmlData{tip=17}{y}}\Big){\htmlData{tip=8}{p_X}}({\htmlData{tip=1}{x}})\,{\htmlData{tip=56}{d}}{\htmlData{tip=1}{x}}$.
>
> **Step 2: conditional × marginal = joint**, then integrate out ${\htmlData{tip=1}{x}}$ (marginal density):
>
> $$
> =\iint {\htmlData{tip=17}{y}}\,{\htmlData{tip=9}{p_{X,Y}}}({\htmlData{tip=1}{x}},{\htmlData{tip=17}{y}})\,{\htmlData{tip=56}{d}}{\htmlData{tip=1}{x}}\,{\htmlData{tip=56}{d}}{\htmlData{tip=17}{y}}=\int {\htmlData{tip=17}{y}}\,{\htmlData{tip=65}{p_Y}}({\htmlData{tip=17}{y}})\,{\htmlData{tip=56}{d}}{\htmlData{tip=17}{y}}={\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=16}{Y}}]
> $$

> [!info] Expanded in [[Expectation and Moments#Conditional Expectation|Conditional Expectation]]
> Its properties, and why it is the best mean-square predictor.

---

## Sample Averages

**Weak law of large numbers (<abbr data-full="weak law of large numbers">WLLN</abbr>).** For <abbr data-full="independent and identically distributed">i.i.d.</abbr> ${\htmlData{tip=36}{X_1}},\ldots,{\htmlData{tip=36}{X_N}}$ with finite mean ${\htmlData{tip=33}{\mu}}$, the sample average converges to the mean in probability:

$$
\boxed{
{\htmlData{tip=14}{\bar X_N}}=\frac1{\htmlData{tip=32}{N}}\sum_{{\htmlData{tip=62}{i}}=1}^{\htmlData{tip=32}{N}}{\htmlData{tip=36}{X_i}}\ \xrightarrow{\ \text{in probability}\ }\ {\htmlData{tip=33}{\mu}}
}
$$

i.e. for every ${\htmlData{tip=34}{\varepsilon}}>0$, ${\htmlData{tip=7}{\mathbb P}}\big(|{\htmlData{tip=14}{\bar X_N}}-{\htmlData{tip=33}{\mu}}|>{\htmlData{tip=34}{\varepsilon}}\big)\to0$ as ${\htmlData{tip=32}{N}}\to\infty$.

- **Averages of functions:** ${\htmlData{tip=22}{g}}({\htmlData{tip=36}{X_1}}),\ldots,{\htmlData{tip=22}{g}}({\htmlData{tip=36}{X_N}})$ are <abbr data-full="independent and identically distributed">i.i.d.</abbr> too, so $\frac1{\htmlData{tip=32}{N}}\sum_{\htmlData{tip=62}{i}}{\htmlData{tip=22}{g}}({\htmlData{tip=36}{X_i}})\to{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=22}{g}}({\htmlData{tip=0}{X}})]$. Any unknown expectation can be estimated by an average over samples.
- **Caution:** this holds for each **fixed** ${\htmlData{tip=22}{g}}$. If ${\htmlData{tip=22}{g}}$ is picked from a family using the same samples (e.g. the ${\htmlData{tip=22}{g}}$ with the smallest average), convergence at each fixed ${\htmlData{tip=22}{g}}$ does not carry over to the picked one; that needs the convergence to be uniform over the family.

> [!info] Expanded in [[Limit Theorems]]
> The weak law proved, pointwise vs uniform convergence, and the central limit theorem.

---

## Jensen's Inequality

### Convex and Concave Functions

A function ${\htmlData{tip=15}{f}}$ is **convex** if the chord between any two points lies on or above the graph: for all ${\htmlData{tip=18}{a}},{\htmlData{tip=19}{b}}$ and ${\htmlData{tip=25}{\lambda}}\in[0,1]$,

$$
{\htmlData{tip=15}{f}}\big({\htmlData{tip=25}{\lambda}} {\htmlData{tip=18}{a}}+(1-{\htmlData{tip=25}{\lambda}}){\htmlData{tip=19}{b}}\big)\leq{\htmlData{tip=25}{\lambda}} {\htmlData{tip=15}{f}}({\htmlData{tip=18}{a}})+(1-{\htmlData{tip=25}{\lambda}}){\htmlData{tip=15}{f}}({\htmlData{tip=19}{b}})
$$

It is **concave** if the inequality is reversed ($-{\htmlData{tip=15}{f}}$ is convex). **Strictly** convex/concave: strict inequality whenever ${\htmlData{tip=18}{a}}\neq {\htmlData{tip=19}{b}}$ and ${\htmlData{tip=25}{\lambda}}\in(0,1)$.

**Test for twice-differentiable ${\htmlData{tip=15}{f}}$:** convex if and only if (<abbr data-full="if and only if">iff</abbr>) ${\htmlData{tip=15}{f}}''\geq0$ everywhere; ${\htmlData{tip=15}{f}}''>0$ is enough for strictly convex. In ${\htmlData{tip=59}{\mathbb R}}^{\htmlData{tip=35}{d}}$: the Hessian is positive semi-definite.

**Key example:** $\log$ is strictly concave on $(0,\infty)$:

$$
\frac{{\htmlData{tip=56}{d}}}{{\htmlData{tip=56}{d}}{\htmlData{tip=1}{x}}}\log {\htmlData{tip=1}{x}}=\frac1{\htmlData{tip=1}{x}},
\qquad
\frac{{\htmlData{tip=35}{d}}^2}{{\htmlData{tip=56}{d}}{\htmlData{tip=1}{x}}^2}\log {\htmlData{tip=1}{x}}=-\frac1{{\htmlData{tip=1}{x}}^2}<0
$$

**Tangent-line property:** if ${\htmlData{tip=15}{f}}$ is convex and differentiable, it lies above each of its tangent lines. For every ${\htmlData{tip=20}{c}}$ and every ${\htmlData{tip=1}{x}}$:

$$
{\htmlData{tip=15}{f}}({\htmlData{tip=1}{x}})\geq {\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})+{\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}})
$$

For strictly convex ${\htmlData{tip=15}{f}}$, this is strict for ${\htmlData{tip=1}{x}}\neq {\htmlData{tip=26}{x_0}}$. (In ${\htmlData{tip=59}{\mathbb R}}^{\htmlData{tip=35}{d}}$: ${\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}})$ becomes $\nabla {\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})^{\htmlData{tip=55}{T}}({\htmlData{tip=3}{\mathbf x}}-{\htmlData{tip=3}{\mathbf x_0}})$.)

> [!proof]- Derivation from the chord definition (3 steps)
> **Step 1: move a little way from ${\htmlData{tip=20}{c}}$ towards ${\htmlData{tip=1}{x}}$.** Apply convexity with ${\htmlData{tip=18}{a}}={\htmlData{tip=1}{x}}$, ${\htmlData{tip=19}{b}}={\htmlData{tip=20}{c}}$ and a small ${\htmlData{tip=25}{\lambda}}\in(0,1]$:
>
> $$
> {\htmlData{tip=15}{f}}\big({\htmlData{tip=26}{x_0}}+{\htmlData{tip=25}{\lambda}}({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}})\big)\leq{\htmlData{tip=25}{\lambda}} {\htmlData{tip=15}{f}}({\htmlData{tip=1}{x}})+(1-{\htmlData{tip=25}{\lambda}}){\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})
> $$
>
> **Step 2: rearrange.** Subtract ${\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})$ from both sides and divide by ${\htmlData{tip=25}{\lambda}}>0$:
>
> $$
> \frac{{\htmlData{tip=15}{f}}\big({\htmlData{tip=26}{x_0}}+{\htmlData{tip=25}{\lambda}}({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}})\big)-{\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})}{{\htmlData{tip=25}{\lambda}}}\leq {\htmlData{tip=15}{f}}({\htmlData{tip=1}{x}})-{\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})
> $$
>
> **Step 3: let ${\htmlData{tip=25}{\lambda}}\to0$.** The left side becomes the derivative of ${\htmlData{tip=15}{f}}$ at ${\htmlData{tip=26}{x_0}}$ in the direction ${\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}}$, which is ${\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}})$. Moving ${\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})$ across gives the tangent-line property.

### Statement

For an <abbr data-full="random variable">RV</abbr> ${\htmlData{tip=0}{X}}$ with finite mean:

$$
\boxed{
\begin{aligned}
{\htmlData{tip=15}{f}}\ \text{convex}&\implies {\htmlData{tip=15}{f}}\big({\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]\big)\leq{\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=15}{f}}({\htmlData{tip=0}{X}})\big]\\
{\htmlData{tip=15}{f}}\ \text{concave}&\implies {\htmlData{tip=15}{f}}\big({\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]\big)\geq{\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=15}{f}}({\htmlData{tip=0}{X}})\big]
\end{aligned}
}
$$

**In words:** for a convex ${\htmlData{tip=15}{f}}$, "the function of the average" is at most "the average of the function". For $\log$ (concave): $\log{\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]\geq{\htmlData{tip=11}{\mathbb E}}[\log {\htmlData{tip=0}{X}}]$.

**Discrete form:** for weights ${\htmlData{tip=24}{w_i}}\geq0$ with $\sum_{\htmlData{tip=62}{i}}{\htmlData{tip=24}{w_i}}=1$ and convex ${\htmlData{tip=15}{f}}$, ${\htmlData{tip=15}{f}}\big(\sum_{\htmlData{tip=62}{i}}{\htmlData{tip=24}{w_i}}{\htmlData{tip=26}{x_i}}\big)\leq\sum_{\htmlData{tip=62}{i}}{\htmlData{tip=24}{w_i}}{\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_i}})$. With two points this is exactly the definition of convexity.

> [!proof]- Proof (convex, differentiable; 2 steps)
> Let ${\htmlData{tip=26}{x_0}}={\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]$.
>
> **Step 1: tangent line at the mean.** For every value ${\htmlData{tip=1}{x}}$ that ${\htmlData{tip=0}{X}}$ can take, ${\htmlData{tip=15}{f}}({\htmlData{tip=1}{x}})\geq {\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})+{\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{x_0}})$.
>
> **Step 2: plug in ${\htmlData{tip=0}{X}}$ and take expectations.** Expectation preserves $\geq$ and is linear:
>
> $$
> {\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=15}{f}}({\htmlData{tip=0}{X}})]\geq {\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})+{\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})\big({\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]-{\htmlData{tip=26}{x_0}}\big)={\htmlData{tip=15}{f}}({\htmlData{tip=26}{x_0}})+{\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})\cdot0={\htmlData{tip=15}{f}}\big({\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]\big)
> $$
>
> For concave ${\htmlData{tip=15}{f}}$, apply this to $-{\htmlData{tip=15}{f}}$. (A non-differentiable convex ${\htmlData{tip=15}{f}}$ still has a supporting line at ${\htmlData{tip=26}{x_0}}$, with a subgradient in place of ${\htmlData{tip=15}{f}}'({\htmlData{tip=26}{x_0}})$.)

**Picture:** the tangent line at the mean is a straight line, so its average equals its value at the average. The curve sits above that line, so the curve's average sits above the curve's value at the average.

### Equality Condition

If ${\htmlData{tip=15}{f}}$ is **strictly** convex (or strictly concave), then

$$
\boxed{
{\htmlData{tip=15}{f}}\big({\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}]\big)={\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=15}{f}}({\htmlData{tip=0}{X}})\big]
\iff
{\htmlData{tip=0}{X}}\ \text{is constant with probability 1}
}
$$

**Why:** the gap ${\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=15}{f}}({\htmlData{tip=0}{X}})]-{\htmlData{tip=15}{f}}({\htmlData{tip=11}{\mathbb E}}[{\htmlData{tip=0}{X}}])$ equals ${\htmlData{tip=11}{\mathbb E}}\big[{\htmlData{tip=15}{f}}({\htmlData{tip=0}{X}})-\text{tangent}({\htmlData{tip=0}{X}})\big]$, the expectation of a non-negative quantity that is strictly positive wherever ${\htmlData{tip=0}{X}}\neq {\htmlData{tip=20}{c}}$. Its expectation is 0 only if ${\htmlData{tip=0}{X}}={\htmlData{tip=20}{c}}$ with probability 1. This is what makes bounds built from Jensen **tight**.

### Lower Bound on the Log of a Sum

A log of a sum, $\log\sum_{\htmlData{tip=27}{z}}{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})$ with ${\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})>0$, has no simple form, but a sum of logs often does. Jensen trades one for the other.

**Step 1: multiply each term by $\frac{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}=1$**, for any distribution ${\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})$ positive wherever ${\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})$ is. The ${\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})$ on top becomes the weight of an expectation ([[#Expectation|Expectation]]):

$$
\log\sum_{\htmlData{tip=27}{z}}{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})
=
\log\sum_{\htmlData{tip=27}{z}}{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})\,\frac{{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})}{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}
=
\log\underset{{\htmlData{tip=27}{z}}\sim {\htmlData{tip=28}{q}}}{{\htmlData{tip=11}{\mathbb E}}}\left[\frac{{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})}{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}\right]
$$

**Step 2: Jensen** ($\log$ is concave, so $\log{\htmlData{tip=11}{\mathbb E}}\geq{\htmlData{tip=11}{\mathbb E}}\log$):

$$
\boxed{
\log\sum_{\htmlData{tip=27}{z}}{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})
\geq
\underset{{\htmlData{tip=27}{z}}\sim {\htmlData{tip=28}{q}}}{{\htmlData{tip=11}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})}{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}\right]
=
\sum_{\htmlData{tip=27}{z}}{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})\log\frac{{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})}{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}
\qquad\text{for every }{\htmlData{tip=28}{q}}
}
$$

**Step 3: when is it tight?** By the equality condition, <abbr data-full="if and only if">iff</abbr> the ratio is constant in ${\htmlData{tip=27}{z}}$: ${\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})/{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})={\htmlData{tip=30}{r}}$. Since ${\htmlData{tip=28}{q}}$ sums to 1, ${\htmlData{tip=30}{r}}=\sum_{\htmlData{tip=27}{z}}{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})$, so

$$
{\htmlData{tip=29}{q^*}}({\htmlData{tip=27}{z}})=\frac{{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})}{\sum_{{\htmlData{tip=27}{z}}'}{\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}}')}
$$

i.e. ${\htmlData{tip=28}{q}}$ proportional to the terms being summed.

**Probabilistic reading:** with ${\htmlData{tip=22}{g}}({\htmlData{tip=27}{z}})={\htmlData{tip=31}{p}}({\htmlData{tip=1}{x}},{\htmlData{tip=27}{z}})$, a joint distribution at a fixed ${\htmlData{tip=1}{x}}$, the sum is the marginal ${\htmlData{tip=31}{p}}({\htmlData{tip=1}{x}})$ (law of total probability). The bound is $\log {\htmlData{tip=31}{p}}({\htmlData{tip=1}{x}})\geq{\htmlData{tip=11}{\mathbb E}}_{\htmlData{tip=28}{q}}\big[\log\frac{{\htmlData{tip=31}{p}}({\htmlData{tip=1}{x}},{\htmlData{tip=27}{z}})}{{\htmlData{tip=28}{q}}({\htmlData{tip=27}{z}})}\big]$, the **evidence lower bound (<abbr data-full="evidence lower bound">ELBO</abbr>)**, and the tight choice is ${\htmlData{tip=29}{q^*}}({\htmlData{tip=27}{z}})={\htmlData{tip=31}{p}}({\htmlData{tip=1}{x}},{\htmlData{tip=27}{z}})/{\htmlData{tip=31}{p}}({\htmlData{tip=1}{x}})={\htmlData{tip=31}{p}}({\htmlData{tip=27}{z}}\mid {\htmlData{tip=1}{x}})$, the posterior (Bayes' rule).



<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="1"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="2"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="3"></span>$\mathbf x$ — A fixed vector
- <span class="ndef" data-ndef="4"></span>$A$ — An event
- <span class="ndef" data-ndef="5"></span>$C$ — An event
- <span class="ndef" data-ndef="6"></span>$C_k$ — $k$-th event of a partition of $\Omega$
- <span class="ndef" data-ndef="7"></span>$\mathbb P$ — Probability measure
- <span class="ndef" data-ndef="8"></span>$p_X$ — Density (or probability mass function) of $X$
- <span class="ndef" data-ndef="9"></span>$p_{X,Y}$ — Joint density of $X$ and $Y$
- <span class="ndef" data-ndef="10"></span>$p_{X\mid Y=y}$ — Conditional density of $X$ given $Y=y$
- <span class="ndef" data-ndef="11"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="13"></span>$\mathbf 1\{A\}$ — Indicator: 1 if $A$ happens, else 0
- <span class="ndef" data-ndef="14"></span>$\bar X_N$ — Sample average $\frac1N\sum_{i=1}^NX_i$
- <span class="ndef" data-ndef="15"></span>$f$ — A convex or concave function
- <span class="ndef" data-ndef="16"></span>$Y$ — A second random variable
- <span class="ndef" data-ndef="17"></span>$y$ — A value of $Y$
- <span class="ndef" data-ndef="18"></span>$a$ — A real constant
- <span class="ndef" data-ndef="19"></span>$b$ — A real constant
- <span class="ndef" data-ndef="20"></span>$c$ — As a superscript, $A^c$: the complement of $A$
- <span class="ndef" data-ndef="21"></span>$k$ — Index of the events $C_k$
- <span class="ndef" data-ndef="22"></span>$g$ — A function
- <span class="ndef" data-ndef="23"></span>$h$ — A second function
- <span class="ndef" data-ndef="24"></span>$w$ — Weights $w(x)\geq0$ summing to 1
- <span class="ndef" data-ndef="25"></span>$\lambda$ — A mixing weight in $[0,1]$
- <span class="ndef" data-ndef="26"></span>$x_0$ — The point where a tangent line touches $f$
- <span class="ndef" data-ndef="27"></span>$z$ — Summation variable in $\log\sum_zg(z)$
- <span class="ndef" data-ndef="28"></span>$q$ — Any distribution over $z$, positive wherever $g(z)$ is
- <span class="ndef" data-ndef="29"></span>$q^*$ — The $q$ that makes the bound tight
- <span class="ndef" data-ndef="30"></span>$r$ — The constant ratio $g(z)/q(z)$ when the bound is tight
- <span class="ndef" data-ndef="31"></span>$p$ — A joint density, as in $p(x_1,\ldots,x_N)$ or $p(x,z)$
- <span class="ndef" data-ndef="32"></span>$N$ — Number of data points
- <span class="ndef" data-ndef="33"></span>$\mu$ — The common mean
- <span class="ndef" data-ndef="34"></span>$\varepsilon$ — A tolerance, $\varepsilon>0$
- <span class="ndef" data-ndef="35"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="36"></span>$X_j$ — $j$-th coordinate of $\mathbf X$, a scalar RV
- <span class="ndef" data-ndef="51"></span>$p_{\mathbf X}$ — Joint density of $\mathbf X$
- <span class="ndef" data-ndef="55"></span>$T$ — Transpose
- <span class="ndef" data-ndef="56"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="59"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="62"></span>$i$ — An index
- <span class="ndef" data-ndef="63"></span>$j$ — An index
- <span class="ndef" data-ndef="65"></span>$p_Y$ — Density (or probability mass function) of $Y$
- <span class="ndef" data-ndef="66"></span>$p_{\mathbf X\mid Y=k}$ — Density (or probability mass function) of $\mathbf X\mid Y=k$
- <span class="ndef" data-ndef="67"></span>$p_{\mathbf X\mid Y=j}$ — Density (or probability mass function) of $\mathbf X\mid Y=j$
- <span class="ndef" data-ndef="68"></span>$p_{Y\mid X=x}$ — Density (or probability mass function) of $Y\mid X=x$

</div>
