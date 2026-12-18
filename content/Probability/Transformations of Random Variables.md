---
description: "The distribution of a function of a random variable: the CDF method, monotone transformations, the Jacobian for several variables, and convolution for sums."
modified: 2026-01-05
lastmod: 2026-12-10
tags: [probability, distributions]
aliases: [Change of Variables, Jacobian Formula, Convolution, Inverse Transform Sampling, CDF Method]
---

Given the distribution of a random variable ${\htmlData{tip=0}{X}}$, find the distribution of ${\htmlData{tip=1}{Y}}={\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})$.


---

## Distribution of a Function of an RV

Given the distribution of ${\htmlData{tip=0}{X}}$ and a function ${\htmlData{tip=4}{g}}$, what is the distribution of ${\htmlData{tip=1}{Y}}={\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})$?

For **expectations** alone this is not needed: ${\htmlData{tip=63}{\mathbb E}}[{\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})]=\int {\htmlData{tip=4}{g}}({\htmlData{tip=32}{x}}){\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}}){\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}$ ([[Expectation and Moments#Function of an RV (LOTUS)|Function of an RV (LOTUS)]]). It is needed for probabilities, quantiles, or when ${\htmlData{tip=1}{Y}}$ is studied further.

For **discrete** ${\htmlData{tip=0}{X}}$ it is just bookkeeping: ${\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=1}{Y}}={\htmlData{tip=9}{y}})=\sum_{{\htmlData{tip=32}{x}}:\,{\htmlData{tip=4}{g}}({\htmlData{tip=32}{x}})={\htmlData{tip=9}{y}}}{\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=32}{x}})$.

---

## The CDF Method

Always works, for any ${\htmlData{tip=4}{g}}$:

1. Write ${\htmlData{tip=69}{F_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})\leq {\htmlData{tip=9}{y}})$.
2. Rewrite the event $\{{\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})\leq {\htmlData{tip=9}{y}}\}$ as an event about ${\htmlData{tip=0}{X}}$, and compute it with ${\htmlData{tip=3}{F_X}}$.
3. Differentiate in ${\htmlData{tip=9}{y}}$ to get ${\htmlData{tip=70}{p_Y}}$.

### Example: Square of a Standard Normal

${\htmlData{tip=1}{Y}}={\htmlData{tip=20}{Z}}^2$ with ${\htmlData{tip=20}{Z}}\sim{\htmlData{tip=64}{\mathcal N}}(0,1)$. For ${\htmlData{tip=9}{y}}>0$:

- **Step 1:** ${\htmlData{tip=69}{F_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=20}{Z}}^2\leq {\htmlData{tip=9}{y}})$.
- **Step 2:** ${\htmlData{tip=20}{Z}}^2\leq {\htmlData{tip=9}{y}}$ <abbr data-full="if and only if">iff</abbr> $-\sqrt {\htmlData{tip=9}{y}}\leq {\htmlData{tip=20}{Z}}\leq\sqrt {\htmlData{tip=9}{y}}$, so ${\htmlData{tip=69}{F_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=30}{\Phi}}(\sqrt {\htmlData{tip=9}{y}})-{\htmlData{tip=30}{\Phi}}(-\sqrt {\htmlData{tip=9}{y}})$, where ${\htmlData{tip=30}{\Phi}}$ is the cumulative distribution function (<abbr data-full="cumulative distribution function">CDF</abbr>) of ${\htmlData{tip=20}{Z}}$.
- **Step 3:** differentiate (chain rule; $\frac{{\htmlData{tip=59}{d}}}{{\htmlData{tip=59}{d}}{\htmlData{tip=9}{y}}}\sqrt {\htmlData{tip=9}{y}}=\frac{1}{2\sqrt {\htmlData{tip=9}{y}}}$, and ${\htmlData{tip=30}{\Phi}}'={\htmlData{tip=21}{\varphi}}$ is the standard normal density):

$$
{\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=21}{\varphi}}(\sqrt {\htmlData{tip=9}{y}})\frac{1}{2\sqrt {\htmlData{tip=9}{y}}}+{\htmlData{tip=21}{\varphi}}(-\sqrt {\htmlData{tip=9}{y}})\frac{1}{2\sqrt {\htmlData{tip=9}{y}}}=\frac{{\htmlData{tip=21}{\varphi}}(\sqrt {\htmlData{tip=9}{y}})}{\sqrt {\htmlData{tip=9}{y}}}=\frac{1}{\sqrt{2{\htmlData{tip=61}{\pi}}}}\,{\htmlData{tip=9}{y}}^{-1/2}{\htmlData{tip=60}{e}}^{-{\htmlData{tip=9}{y}}/2}
$$

using ${\htmlData{tip=21}{\varphi}}(-{\htmlData{tip=23}{z}})={\htmlData{tip=21}{\varphi}}({\htmlData{tip=23}{z}})$. This is the $\text{Gamma}(\frac12,\frac12)$ density, i.e. ${\htmlData{tip=31}{\chi}}^2_1$ (the constant matches because ${\htmlData{tip=65}{\Gamma}}(\frac12)=\sqrt{\htmlData{tip=61}{\pi}}$, see [[Gaussian and Gamma Integrals#Half-Integer Values|Half-Integer Values]]). Compare [[Continuous Distributions#Chi-Squared|Chi-Squared]].

---

## Monotone Transformations

If ${\htmlData{tip=4}{g}}$ is strictly increasing or strictly decreasing and differentiable:

$$
\boxed{
{\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=2}{p_X}}\big({\htmlData{tip=5}{g^{-1}}}({\htmlData{tip=9}{y}})\big)\,\left|\frac{{\htmlData{tip=59}{d}}}{{\htmlData{tip=59}{d}}{\htmlData{tip=9}{y}}}{\htmlData{tip=5}{g^{-1}}}({\htmlData{tip=9}{y}})\right|
}
$$

> [!proof]- Derivation (2 cases)
> Write ${\htmlData{tip=12}{h}}={\htmlData{tip=5}{g^{-1}}}$, so ${\htmlData{tip=0}{X}}={\htmlData{tip=12}{h}}({\htmlData{tip=1}{Y}})$.
>
> **Increasing ${\htmlData{tip=4}{g}}$:** ${\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})\leq {\htmlData{tip=9}{y}}$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=0}{X}}\leq {\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}})$ (applying an increasing function keeps the order). So ${\htmlData{tip=69}{F_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=3}{F_X}}({\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}}))$. Differentiate with the chain rule: ${\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})={\htmlData{tip=2}{p_X}}({\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}}))\,{\htmlData{tip=12}{h}}'({\htmlData{tip=9}{y}})$, with ${\htmlData{tip=12}{h}}'>0$.
>
> **Decreasing ${\htmlData{tip=4}{g}}$:** applying it flips the order, so ${\htmlData{tip=4}{g}}({\htmlData{tip=0}{X}})\leq {\htmlData{tip=9}{y}}$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=0}{X}}\geq {\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}})$. So ${\htmlData{tip=69}{F_Y}}({\htmlData{tip=9}{y}})=1-{\htmlData{tip=3}{F_X}}({\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}}))$, and ${\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})=-{\htmlData{tip=2}{p_X}}({\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}}))\,{\htmlData{tip=12}{h}}'({\htmlData{tip=9}{y}})$, with ${\htmlData{tip=12}{h}}'<0$.
>
> Both cases are ${\htmlData{tip=2}{p_X}}({\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}}))\,|{\htmlData{tip=12}{h}}'({\htmlData{tip=9}{y}})|$.

**Picture:** probability is conserved. The mass in a small interval ${\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}$ near ${\htmlData{tip=32}{x}}$ ends up in an interval ${\htmlData{tip=59}{d}}{\htmlData{tip=9}{y}}$ near ${\htmlData{tip=9}{y}}={\htmlData{tip=4}{g}}({\htmlData{tip=32}{x}})$, so ${\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})|{\htmlData{tip=59}{d}}{\htmlData{tip=9}{y}}|={\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}})|{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}|$. Where ${\htmlData{tip=4}{g}}$ stretches the line, the density thins out, and where it compresses, the density piles up.

### Example: Linear Transformation

${\htmlData{tip=1}{Y}}={\htmlData{tip=15}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=16}{b}}$ with ${\htmlData{tip=15}{a}}\neq0$. Here ${\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}})=\frac{{\htmlData{tip=9}{y}}-{\htmlData{tip=16}{b}}}{{\htmlData{tip=15}{a}}}$ and ${\htmlData{tip=12}{h}}'({\htmlData{tip=9}{y}})=\frac1{\htmlData{tip=15}{a}}$:

$$
{\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})=\frac{1}{|{\htmlData{tip=15}{a}}|}\,{\htmlData{tip=2}{p_X}}\Big(\frac{{\htmlData{tip=9}{y}}-{\htmlData{tip=16}{b}}}{{\htmlData{tip=15}{a}}}\Big)
$$

With ${\htmlData{tip=0}{X}}={\htmlData{tip=20}{Z}}$, ${\htmlData{tip=15}{a}}={\htmlData{tip=27}{\sigma}}$, ${\htmlData{tip=16}{b}}={\htmlData{tip=26}{\mu}}$ this turns the standard normal density into the ${\htmlData{tip=64}{\mathcal N}}({\htmlData{tip=26}{\mu}},{\htmlData{tip=27}{\sigma}}^2)$ density.

### Example: Log of a Uniform

${\htmlData{tip=8}{U}}\sim\text{Uniform}(0,1)$, ${\htmlData{tip=1}{Y}}=-\frac1{\htmlData{tip=25}{\lambda}}\log {\htmlData{tip=8}{U}}$. This ${\htmlData{tip=4}{g}}$ is decreasing, with ${\htmlData{tip=12}{h}}({\htmlData{tip=9}{y}})={\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=9}{y}}}$ and $|{\htmlData{tip=12}{h}}'({\htmlData{tip=9}{y}})|={\htmlData{tip=25}{\lambda}} {\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=9}{y}}}$. Since ${\htmlData{tip=71}{p_U}}=1$ on $(0,1)$:

$$
{\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})=1\cdot{\htmlData{tip=25}{\lambda}} {\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=9}{y}}},\qquad {\htmlData{tip=9}{y}}>0
$$

So ${\htmlData{tip=1}{Y}}\sim\text{Exponential}({\htmlData{tip=25}{\lambda}})$.

### Inverse Transform Sampling

The previous example is a special case of a general fact. If ${\htmlData{tip=24}{F}}$ is a continuous, strictly increasing <abbr data-full="cumulative distribution function">CDF</abbr> and ${\htmlData{tip=8}{U}}\sim\text{Uniform}(0,1)$:

$$
\boxed{{\htmlData{tip=24}{F}}^{-1}({\htmlData{tip=8}{U}})\ \text{has CDF}\ {\htmlData{tip=24}{F}}}
$$

> [!proof]- Derivation
> ${\htmlData{tip=47}{\mathbb P}}\big({\htmlData{tip=24}{F}}^{-1}({\htmlData{tip=8}{U}})\leq {\htmlData{tip=32}{x}}\big)={\htmlData{tip=47}{\mathbb P}}\big({\htmlData{tip=8}{U}}\leq {\htmlData{tip=24}{F}}({\htmlData{tip=32}{x}})\big)={\htmlData{tip=24}{F}}({\htmlData{tip=32}{x}})$. The first step applies the increasing ${\htmlData{tip=24}{F}}$ to both sides. The second uses ${\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=8}{U}}\leq {\htmlData{tip=22}{u}})={\htmlData{tip=22}{u}}$.

So uniform random numbers can be turned into samples from any distribution whose <abbr data-full="cumulative distribution function">CDF</abbr> can be inverted. (For the exponential, ${\htmlData{tip=24}{F}}^{-1}({\htmlData{tip=22}{u}})=-\frac1{\htmlData{tip=25}{\lambda}}\log(1-{\htmlData{tip=22}{u}})$, and $1-{\htmlData{tip=8}{U}}$ is also uniform.)

**The reverse:** if ${\htmlData{tip=0}{X}}$ has continuous <abbr data-full="cumulative distribution function">CDF</abbr> ${\htmlData{tip=3}{F_X}}$, then ${\htmlData{tip=3}{F_X}}({\htmlData{tip=0}{X}})\sim\text{Uniform}(0,1)$.

---

## Several Variables: the Jacobian

For a one-to-one, differentiable map ${\htmlData{tip=10}{\mathbf Y}}={\htmlData{tip=4}{g}}({\htmlData{tip=33}{\mathbf X}})$ on ${\htmlData{tip=62}{\mathbb R}}^{\htmlData{tip=37}{d}}$ with inverse ${\htmlData{tip=12}{h}}={\htmlData{tip=5}{g^{-1}}}$:

$$
\boxed{
{\htmlData{tip=72}{p_{\mathbf Y}}}({\htmlData{tip=11}{\mathbf y}})={\htmlData{tip=53}{p_{\mathbf X}}}\big({\htmlData{tip=12}{h}}({\htmlData{tip=11}{\mathbf y}})\big)\,\big|\det {\htmlData{tip=13}{J_h}}({\htmlData{tip=11}{\mathbf y}})\big|,
\qquad
[{\htmlData{tip=13}{J_h}}]_{{\htmlData{tip=66}{i}}{\htmlData{tip=67}{j}}}=\frac{\partial {\htmlData{tip=12}{h_i}}}{\partial {\htmlData{tip=9}{y_j}}}
}
$$

This is the multivariable change-of-variables rule from calculus. $|\det {\htmlData{tip=6}{J}}|$ is the factor by which ${\htmlData{tip=12}{h}}$ scales small volumes, replacing $|{\htmlData{tip=12}{h}}'|$.

### Example: Linear Map

${\htmlData{tip=10}{\mathbf Y}}={\htmlData{tip=41}{A}}{\htmlData{tip=33}{\mathbf X}}+{\htmlData{tip=17}{\mathbf b}}$ with invertible ${\htmlData{tip=41}{A}}$. Then ${\htmlData{tip=12}{h}}({\htmlData{tip=11}{\mathbf y}})={\htmlData{tip=41}{A}}^{-1}({\htmlData{tip=11}{\mathbf y}}-{\htmlData{tip=17}{\mathbf b}})$, whose Jacobian is the constant matrix ${\htmlData{tip=41}{A}}^{-1}$, with $|\det {\htmlData{tip=41}{A}}^{-1}|=1/|\det {\htmlData{tip=41}{A}}|$:

$$
{\htmlData{tip=72}{p_{\mathbf Y}}}({\htmlData{tip=11}{\mathbf y}})=\frac{1}{|\det {\htmlData{tip=41}{A}}|}\,{\htmlData{tip=53}{p_{\mathbf X}}}\big({\htmlData{tip=41}{A}}^{-1}({\htmlData{tip=11}{\mathbf y}}-{\htmlData{tip=17}{\mathbf b}})\big)
$$

This is how the [[Multivariate Gaussian|Multivariate Gaussian]] density is derived from independent standard normals.

---

## Sums of Independent RVs (Convolution)

If ${\htmlData{tip=0}{X}}$ and ${\htmlData{tip=1}{Y}}$ are independent with densities ${\htmlData{tip=2}{p_X}},{\htmlData{tip=70}{p_Y}}$, then ${\htmlData{tip=18}{S}}={\htmlData{tip=0}{X}}+{\htmlData{tip=1}{Y}}$ has the **convolution** density:

$$
\boxed{
{\htmlData{tip=28}{p_S}}({\htmlData{tip=19}{s}})=\int_{-\infty}^{\infty}{\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}})\,{\htmlData{tip=70}{p_Y}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})\,{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: <abbr data-full="cumulative distribution function">CDF</abbr> of the sum.** Integrate the joint density, which factorises by independence, over the region ${\htmlData{tip=32}{x}}+{\htmlData{tip=9}{y}}\leq {\htmlData{tip=19}{s}}$:
>
> $$
> {\htmlData{tip=29}{F_S}}({\htmlData{tip=19}{s}})=\iint_{{\htmlData{tip=32}{x}}+{\htmlData{tip=9}{y}}\leq {\htmlData{tip=19}{s}}}{\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}}){\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})\,{\htmlData{tip=59}{d}}{\htmlData{tip=9}{y}}\,{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}=\int {\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}})\Big[\int_{-\infty}^{{\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}}}{\htmlData{tip=70}{p_Y}}({\htmlData{tip=9}{y}})\,{\htmlData{tip=59}{d}}{\htmlData{tip=9}{y}}\Big]{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}=\int {\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}})\,{\htmlData{tip=69}{F_Y}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})\,{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}
> $$
>
> **Step 2: differentiate in ${\htmlData{tip=19}{s}}$** (the derivative passes inside the integral; $\frac{{\htmlData{tip=59}{d}}}{{\htmlData{tip=59}{d}}{\htmlData{tip=19}{s}}}{\htmlData{tip=69}{F_Y}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})={\htmlData{tip=70}{p_Y}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})$).
>
> **Step 3:** read off ${\htmlData{tip=28}{p_S}}({\htmlData{tip=19}{s}})=\int {\htmlData{tip=2}{p_X}}({\htmlData{tip=32}{x}})\,{\htmlData{tip=70}{p_Y}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})\,{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}$.
>
> **In words:** to land at ${\htmlData{tip=19}{s}}$, ${\htmlData{tip=0}{X}}$ takes some value ${\htmlData{tip=32}{x}}$ and ${\htmlData{tip=1}{Y}}$ must make up the rest, ${\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}}$. Add over all ways of doing that.

The discrete version is ${\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=18}{S}}={\htmlData{tip=19}{s}})=\sum_{\htmlData{tip=14}{k}}{\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=14}{k}})\,{\htmlData{tip=47}{\mathbb P}}({\htmlData{tip=1}{Y}}={\htmlData{tip=19}{s}}-{\htmlData{tip=14}{k}})$.

Often the [[Expectation and Moments#MGF of a Sum|MGF product rule]] is quicker: multiply the moment generating functions (<abbr data-full="moment generating functions">MGFs</abbr>) and recognise the result.

### Example: Two Uniforms

${\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}}\sim\text{Uniform}(0,1)$ independent. ${\htmlData{tip=70}{p_Y}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})=1$ when $0\leq {\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}}\leq1$, i.e. ${\htmlData{tip=19}{s}}-1\leq {\htmlData{tip=32}{x}}\leq {\htmlData{tip=19}{s}}$. Together with $0\leq {\htmlData{tip=32}{x}}\leq1$, the integrand is 1 on the overlap of $[0,1]$ and $[{\htmlData{tip=19}{s}}-1,{\htmlData{tip=19}{s}}]$, so ${\htmlData{tip=28}{p_S}}({\htmlData{tip=19}{s}})$ is the length of that overlap:

$$
{\htmlData{tip=28}{p_S}}({\htmlData{tip=19}{s}})=
\begin{cases}
{\htmlData{tip=19}{s}}, & 0\leq {\htmlData{tip=19}{s}}\leq1\\
2-{\htmlData{tip=19}{s}}, & 1\leq {\htmlData{tip=19}{s}}\leq2
\end{cases}
$$

A triangle: the sum of two flat distributions is already peaked in the middle, the first hint of the [[Limit Theorems#Central Limit Theorem|Central Limit Theorem]].

### Example: Two Exponentials

${\htmlData{tip=0}{X}},{\htmlData{tip=1}{Y}}\sim\text{Exponential}({\htmlData{tip=25}{\lambda}})$ independent. Both are 0 for negative values, so ${\htmlData{tip=32}{x}}$ runs over $[0,{\htmlData{tip=19}{s}}]$:

$$
{\htmlData{tip=28}{p_S}}({\htmlData{tip=19}{s}})=\int_0^{\htmlData{tip=19}{s}}{\htmlData{tip=25}{\lambda}} {\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=32}{x}}}\,{\htmlData{tip=25}{\lambda}} {\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}}({\htmlData{tip=19}{s}}-{\htmlData{tip=32}{x}})}{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}={\htmlData{tip=25}{\lambda}}^2{\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=19}{s}}}\int_0^{\htmlData{tip=19}{s}}1\,{\htmlData{tip=59}{d}}{\htmlData{tip=32}{x}}={\htmlData{tip=25}{\lambda}}^2{\htmlData{tip=19}{s}}\,{\htmlData{tip=60}{e}}^{-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=19}{s}}}
$$

The ${\htmlData{tip=32}{x}}$ terms cancel in the exponent ($-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=32}{x}}-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=19}{s}}+{\htmlData{tip=25}{\lambda}} {\htmlData{tip=32}{x}}=-{\htmlData{tip=25}{\lambda}} {\htmlData{tip=19}{s}}$). The result is the $\text{Gamma}(2,{\htmlData{tip=25}{\lambda}})$ density, since ${\htmlData{tip=65}{\Gamma}}(2)=1$.

---

<a class="next-note" href="/probability/multivariate-gaussian" data-no-popover="true">Next: Multivariate Gaussian →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — A random variable (RV)
- <span class="ndef" data-ndef="1"></span>$Y$ — The transformed random variable, $Y=g(X)$
- <span class="ndef" data-ndef="2"></span>$p_X$ — Probability density function (PDF) of $X$
- <span class="ndef" data-ndef="3"></span>$F_X$ — Cumulative distribution function (CDF) of $X$
- <span class="ndef" data-ndef="4"></span>$g$ — The transformation
- <span class="ndef" data-ndef="5"></span>$g^{-1}$ — Its inverse
- <span class="ndef" data-ndef="6"></span>$J$ — Jacobian matrix of a map $\mathbb R^d\to\mathbb R^d$
- <span class="ndef" data-ndef="8"></span>$U$ — A $\text{Uniform}(0,1)$ RV
- <span class="ndef" data-ndef="9"></span>$y$ — A value of $Y$
- <span class="ndef" data-ndef="10"></span>$\mathbf Y$ — A random vector, $\mathbf Y=g(\mathbf X)$
- <span class="ndef" data-ndef="11"></span>$\mathbf y$ — A value of $\mathbf Y$
- <span class="ndef" data-ndef="12"></span>$h$ — The inverse map, $h=g^{-1}$
- <span class="ndef" data-ndef="13"></span>$J_h$ — Jacobian matrix of $h$, with entries $\partial h_i/\partial y_j$
- <span class="ndef" data-ndef="14"></span>$k$ — A value of a discrete $X$ (a whole number)
- <span class="ndef" data-ndef="15"></span>$a$ — Scale of a linear map $Y=aX+b$, $a\neq0$
- <span class="ndef" data-ndef="16"></span>$b$ — Shift of a linear map $Y=aX+b$
- <span class="ndef" data-ndef="17"></span>$\mathbf b$ — Shift vector of an affine map $\mathbf Y=A\mathbf X+\mathbf b$
- <span class="ndef" data-ndef="18"></span>$S$ — A sum of independent random variables, $S=X+Y$
- <span class="ndef" data-ndef="19"></span>$s$ — A value of $S$
- <span class="ndef" data-ndef="20"></span>$Z$ — A standard normal random variable
- <span class="ndef" data-ndef="21"></span>$\varphi$ — Standard normal density, $\Phi'=\varphi$
- <span class="ndef" data-ndef="22"></span>$u$ — A value of $U$
- <span class="ndef" data-ndef="23"></span>$z$ — A real number, the argument of $\varphi$
- <span class="ndef" data-ndef="24"></span>$F$ — A CDF; $F^{-1}$ is its inverse
- <span class="ndef" data-ndef="25"></span>$\lambda$ — Rate of an exponential distribution
- <span class="ndef" data-ndef="26"></span>$\mu$ — Mean of a normal distribution
- <span class="ndef" data-ndef="27"></span>$\sigma$ — Standard deviation of a normal distribution
- <span class="ndef" data-ndef="28"></span>$p_S$ — Density of the sum $S$
- <span class="ndef" data-ndef="29"></span>$F_S$ — CDF of the sum $S$
- <span class="ndef" data-ndef="30"></span>$\Phi$ — Standard normal CDF
- <span class="ndef" data-ndef="31"></span>$\chi$ — As $\chi^2_1$: the chi-squared distribution with 1 degree of freedom
- <span class="ndef" data-ndef="32"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="33"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="37"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="41"></span>$A$ — An event: a subset of $\Omega$ in $\mathbb F$
- <span class="ndef" data-ndef="47"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="53"></span>$p_{\mathbf X}$ — Joint density of $\mathbf X$
- <span class="ndef" data-ndef="59"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="60"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="61"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="62"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="63"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="64"></span>$\mathcal N$ — Normal (Gaussian) distribution
- <span class="ndef" data-ndef="65"></span>$\Gamma$ — Gamma function, $\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}dx$
- <span class="ndef" data-ndef="66"></span>$i$ — An index
- <span class="ndef" data-ndef="67"></span>$j$ — An index
- <span class="ndef" data-ndef="69"></span>$F_Y$ — Cumulative distribution function (CDF) of $Y$
- <span class="ndef" data-ndef="70"></span>$p_Y$ — Probability density function (PDF) of $Y$
- <span class="ndef" data-ndef="71"></span>$p_U$ — Probability density function (PDF) of $U$
- <span class="ndef" data-ndef="72"></span>$p_{\mathbf Y}$ — Probability density function (PDF) of $\mathbf Y$

</div>
