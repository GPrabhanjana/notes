---
description: "Uniform, exponential, gamma, beta, normal, chi-squared and Student's t distributions, with densities, means, variances and MGFs derived step by step."
modified: 2026-01-04
lastmod: 2026-12-10
tags: [probability, distributions]
aliases: [Uniform Distribution, Exponential Distribution, Gamma Distribution, Beta Distribution, Normal Distribution, Gaussian Distribution, Standard Normal, Normal MGF, Chi-Squared Distribution, Student's t, t-Distribution, Cauchy Distribution]
---

Means and variances are integrals against the probability density function; the ${\htmlData{tip=16}{k}}$-th derivative of the moment generating function (<abbr data-full="moment generating function">MGF</abbr>) ${\htmlData{tip=14}{M_X(t)}}={\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=37}{X}}}]$ at ${\htmlData{tip=15}{t}}=0$ is ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^{\htmlData{tip=16}{k}}]$.


---

## Densities

A continuous random variable (<abbr data-full="random variable">RV</abbr>) has a **probability density function (<abbr data-full="probability density function">PDF</abbr>)** ${\htmlData{tip=56}{p_X}}\geq0$ with $\int {\htmlData{tip=56}{p_X}}=1$ and ${\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=5}{a}}\leq {\htmlData{tip=37}{X}}\leq {\htmlData{tip=6}{b}})=\int_{\htmlData{tip=5}{a}}^{\htmlData{tip=6}{b}}{\htmlData{tip=0}{p_X(x)}}\,{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}$ (see [[Probability Theory#Probability Density Function|Probability Density Function]]). Single points have probability 0. Mean and variance are integrals ([[Expectation and Moments]]).

**Integration by parts** is used repeatedly below: $\int {\htmlData{tip=24}{u}}\,{\htmlData{tip=68}{d}}{\htmlData{tip=25}{v}}={\htmlData{tip=24}{u}}{\htmlData{tip=25}{v}}-\int {\htmlData{tip=25}{v}}\,{\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}$.

---

## Continuous Summary

| Distribution                 | Values            | <abbr data-full="probability density function">PDF</abbr> ${\htmlData{tip=0}{p_X(x)}}$                                                   | Mean                 | Variance                               | <abbr data-full="moment generating function">MGF</abbr> ${\htmlData{tip=14}{M_X(t)}}$                              |
| ---------------------------- | ----------------- | -------------------------------------------------------------- | -------------------- | -------------------------------------- | ----------------------------------------- |
| Uniform$({\htmlData{tip=5}{a}},{\htmlData{tip=6}{b}})$               | $[{\htmlData{tip=5}{a}},{\htmlData{tip=6}{b}}]$           | $\frac{1}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}$                                                | $\frac{{\htmlData{tip=5}{a}}+{\htmlData{tip=6}{b}}}{2}$      | $\frac{({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})^2}{12}$                   | $\frac{{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=6}{b}}}-{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=5}{a}}}}{{\htmlData{tip=15}{t}}({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})}$            |
| Exponential$({\htmlData{tip=2}{\lambda}})$       | $[0,\infty)$      | ${\htmlData{tip=2}{\lambda}} {\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}$                                       | $\frac1{\htmlData{tip=2}{\lambda}}$      | $\frac{1}{{\htmlData{tip=2}{\lambda}}^2}$                  | $\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}$, ${\htmlData{tip=15}{t}}<{\htmlData{tip=2}{\lambda}}$  |
| Gamma$({\htmlData{tip=4}{\alpha}},{\htmlData{tip=2}{\lambda}})$        | $(0,\infty)$      | $\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}{\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}$   | $\frac{\htmlData{tip=4}{\alpha}}{\htmlData{tip=2}{\lambda}}$   | $\frac{{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=2}{\lambda}}^2}$               | $\big(\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}\big)^{\htmlData{tip=4}{\alpha}}$, ${\htmlData{tip=15}{t}}<{\htmlData{tip=2}{\lambda}}$ |
| Beta$({\htmlData{tip=4}{\alpha}},{\htmlData{tip=3}{\beta}})$                  | $[0,1]$           | $\frac{{\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}(1-{\htmlData{tip=38}{x}})^{{\htmlData{tip=3}{\beta}}-1}}{{\htmlData{tip=8}{B(\alpha,\beta)}}}$                            | $\frac{{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}}$      | $\frac{{\htmlData{tip=4}{\alpha}} {\htmlData{tip=3}{\beta}}}{({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})^2({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)}$            | (no simple form)                          |
| Normal$({\htmlData{tip=20}{\mu}},{\htmlData{tip=21}{\sigma}}^2)$       | ${\htmlData{tip=71}{\mathbb R}}$       | $\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}{\htmlData{tip=21}{\sigma}}^2}}{\htmlData{tip=69}{e}}^{-\frac{({\htmlData{tip=38}{x}}-{\htmlData{tip=20}{\mu}})^2}{2{\htmlData{tip=21}{\sigma}}^2}}$ | ${\htmlData{tip=20}{\mu}}$                | ${\htmlData{tip=21}{\sigma}}^2$                             | ${\htmlData{tip=69}{e}}^{{\htmlData{tip=20}{\mu}} {\htmlData{tip=15}{t}}+\frac12{\htmlData{tip=21}{\sigma}}^2{\htmlData{tip=15}{t}}^2}$            |
| Chi-squared ${\htmlData{tip=12}{\chi^2_\nu}}$       | $(0,\infty)$      | Gamma$(\frac {\htmlData{tip=33}{\nu}}2,\frac12)$                                      | ${\htmlData{tip=33}{\nu}}$                  | $2{\htmlData{tip=33}{\nu}}$                                   | $(1-2{\htmlData{tip=15}{t}})^{-{\htmlData{tip=33}{\nu}}/2}$, ${\htmlData{tip=15}{t}}<\frac12$              |
| Student's ${\htmlData{tip=13}{t_\nu}}$              | ${\htmlData{tip=71}{\mathbb R}}$       | $\propto\big(1+\frac{{\htmlData{tip=38}{x}}^2}{{\htmlData{tip=33}{\nu}}}\big)^{-\frac{{\htmlData{tip=33}{\nu}}+1}{2}}$             | $0$ (${\htmlData{tip=33}{\nu}}>1$)          | $\frac{{\htmlData{tip=33}{\nu}}}{{\htmlData{tip=33}{\nu}}-2}$ (${\htmlData{tip=33}{\nu}}>2$)                | does not exist                            |

---

## Continuous Uniform

**Story:** every point of $[{\htmlData{tip=5}{a}},{\htmlData{tip=6}{b}}]$ equally likely. ${\htmlData{tip=0}{p_X(x)}}=\frac{1}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}$ on $[{\htmlData{tip=5}{a}},{\htmlData{tip=6}{b}}]$, 0 elsewhere. Cumulative distribution function (<abbr data-full="cumulative distribution function">CDF</abbr>): ${\htmlData{tip=1}{F_X(x)}}=\frac{{\htmlData{tip=38}{x}}-{\htmlData{tip=5}{a}}}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}$ on $[{\htmlData{tip=5}{a}},{\htmlData{tip=6}{b}}]$.

$$
{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\frac{{\htmlData{tip=5}{a}}+{\htmlData{tip=6}{b}}}{2},
\qquad
\operatorname{Var}({\htmlData{tip=37}{X}})=\frac{({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})^2}{12}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: mean.**
>
> $$
> {\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\frac{1}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}\int_{\htmlData{tip=5}{a}}^{\htmlData{tip=6}{b}}{\htmlData{tip=38}{x}}\,{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=\frac{1}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}\cdot\frac{{\htmlData{tip=6}{b}}^2-{\htmlData{tip=5}{a}}^2}{2}=\frac{({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})({\htmlData{tip=6}{b}}+{\htmlData{tip=5}{a}})}{2({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})}=\frac{{\htmlData{tip=5}{a}}+{\htmlData{tip=6}{b}}}{2}
> $$
>
> **Step 2: second moment**, using ${\htmlData{tip=6}{b}}^3-{\htmlData{tip=5}{a}}^3=({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})({\htmlData{tip=6}{b}}^2+{\htmlData{tip=5}{a}}{\htmlData{tip=6}{b}}+{\htmlData{tip=5}{a}}^2)$:
>
> $$
> {\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^2]=\frac{1}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}\cdot\frac{{\htmlData{tip=6}{b}}^3-{\htmlData{tip=5}{a}}^3}{3}=\frac{{\htmlData{tip=5}{a}}^2+{\htmlData{tip=5}{a}}{\htmlData{tip=6}{b}}+{\htmlData{tip=6}{b}}^2}{3}
> $$
>
> **Step 3: variance.** Over a common denominator of 12:
>
> $$
> \frac{4({\htmlData{tip=5}{a}}^2+{\htmlData{tip=5}{a}}{\htmlData{tip=6}{b}}+{\htmlData{tip=6}{b}}^2)-3({\htmlData{tip=5}{a}}+{\htmlData{tip=6}{b}})^2}{12}=\frac{4{\htmlData{tip=5}{a}}^2+4{\htmlData{tip=5}{a}}{\htmlData{tip=6}{b}}+4{\htmlData{tip=6}{b}}^2-3{\htmlData{tip=5}{a}}^2-6{\htmlData{tip=5}{a}}{\htmlData{tip=6}{b}}-3{\htmlData{tip=6}{b}}^2}{12}=\frac{{\htmlData{tip=5}{a}}^2-2{\htmlData{tip=5}{a}}{\htmlData{tip=6}{b}}+{\htmlData{tip=6}{b}}^2}{12}=\frac{({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})^2}{12}
> $$

**<abbr data-full="moment generating function">MGF</abbr>:** $\frac{1}{{\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}}}\int_{\htmlData{tip=5}{a}}^{\htmlData{tip=6}{b}}{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=\frac{{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=6}{b}}}-{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=5}{a}}}}{{\htmlData{tip=15}{t}}({\htmlData{tip=6}{b}}-{\htmlData{tip=5}{a}})}$ for ${\htmlData{tip=15}{t}}\neq0$ (and 1 at ${\htmlData{tip=15}{t}}=0$).

---

## Exponential

**Story:** the waiting time until an event, when events occur at a constant rate ${\htmlData{tip=2}{\lambda}}$ with no memory, e.g. the time to the next arrival.

$$
\boxed{
{\htmlData{tip=0}{p_X(x)}}={\htmlData{tip=2}{\lambda}} {\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}},
\qquad
{\htmlData{tip=1}{F_X(x)}}=1-{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}},
\qquad
{\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=37}{X}}>{\htmlData{tip=38}{x}})={\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}},
\qquad {\htmlData{tip=38}{x}}\geq0
}
$$

**<abbr data-full="cumulative distribution function">CDF</abbr>:** $\int_0^{\htmlData{tip=38}{x}}{\htmlData{tip=2}{\lambda}} {\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=26}{y}}}{\htmlData{tip=68}{d}}{\htmlData{tip=26}{y}}=\big[-{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=26}{y}}}\big]_0^{\htmlData{tip=38}{x}}=1-{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}$. Letting ${\htmlData{tip=38}{x}}\to\infty$ shows the density integrates to 1.

$$
{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\frac1{\htmlData{tip=2}{\lambda}},
\qquad
\operatorname{Var}({\htmlData{tip=37}{X}})=\frac{1}{{\htmlData{tip=2}{\lambda}}^2},
\qquad
{\htmlData{tip=14}{M_X(t)}}=\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}\ \ ({\htmlData{tip=15}{t}}<{\htmlData{tip=2}{\lambda}})
$$

> [!proof]- Derivation (3 steps)
> **Step 1: <abbr data-full="moment generating function">MGF</abbr>.** Combine the exponentials:
>
> $$
> {\htmlData{tip=14}{M_X(t)}}=\int_0^\infty {\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=38}{x}}}{\htmlData{tip=2}{\lambda}} {\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}={\htmlData{tip=2}{\lambda}}\int_0^\infty {\htmlData{tip=69}{e}}^{-({\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}){\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}={\htmlData{tip=2}{\lambda}}\Big[\frac{-{\htmlData{tip=69}{e}}^{-({\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}){\htmlData{tip=38}{x}}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}\Big]_0^\infty=\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}
> $$
>
> The upper limit vanishes only if ${\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}>0$.
>
> **Step 2: moments from the series.** For $|{\htmlData{tip=15}{t}}|<{\htmlData{tip=2}{\lambda}}$, the geometric series gives
>
> $$
> \frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}=\frac{1}{1-{\htmlData{tip=15}{t}}/{\htmlData{tip=2}{\lambda}}}=\sum_{{\htmlData{tip=16}{k}}\geq0}\frac{{\htmlData{tip=15}{t}}^{\htmlData{tip=16}{k}}}{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=16}{k}}}
> $$
>
> Matching with $\sum_{\htmlData{tip=16}{k}}\frac{{\htmlData{tip=17}{m_k}}}{{\htmlData{tip=16}{k}}!}{\htmlData{tip=15}{t}}^{\htmlData{tip=16}{k}}$ ([[Expectation and Moments#Why It Generates Moments|Why It Generates Moments]]): ${\htmlData{tip=17}{m_k}}=\frac{{\htmlData{tip=16}{k}}!}{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=16}{k}}}$. So ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\frac1{\htmlData{tip=2}{\lambda}}$ and ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^2]=\frac{2}{{\htmlData{tip=2}{\lambda}}^2}$.
>
> **Step 3: variance.** $\frac{2}{{\htmlData{tip=2}{\lambda}}^2}-\frac{1}{{\htmlData{tip=2}{\lambda}}^2}=\frac{1}{{\htmlData{tip=2}{\lambda}}^2}$.
>
> (Directly, by parts with ${\htmlData{tip=24}{u}}={\htmlData{tip=38}{x}}$, ${\htmlData{tip=68}{d}}{\htmlData{tip=25}{v}}={\htmlData{tip=2}{\lambda}} {\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}$, ${\htmlData{tip=25}{v}}=-{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}$: ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\big[-{\htmlData{tip=38}{x}}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}\big]_0^\infty+\int_0^\infty {\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=0+\frac1{\htmlData{tip=2}{\lambda}}$.)

**Cumulants** ([[Expectation and Moments#Cumulant Generating Function|Cumulant Generating Function]]): ${\htmlData{tip=18}{K_X(t)}}=-\log(1-{\htmlData{tip=15}{t}}/{\htmlData{tip=2}{\lambda}})=\sum_{{\htmlData{tip=16}{k}}\geq1}\frac{({\htmlData{tip=15}{t}}/{\htmlData{tip=2}{\lambda}})^{\htmlData{tip=16}{k}}}{{\htmlData{tip=16}{k}}}$, using $-\log(1-{\htmlData{tip=24}{u}})={\htmlData{tip=24}{u}}+\frac{{\htmlData{tip=24}{u}}^2}{2}+\frac{{\htmlData{tip=24}{u}}^3}{3}+\cdots$. Matching $\frac{{\htmlData{tip=19}{\kappa_k}}}{{\htmlData{tip=16}{k}}!}=\frac{1}{{\htmlData{tip=16}{k}}{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=16}{k}}}$ gives

$$
{\htmlData{tip=19}{\kappa_k}}=\frac{({\htmlData{tip=16}{k}}-1)!}{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=16}{k}}}
$$

### Exponential Memoryless Property

$$
\boxed{{\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=37}{X}}>{\htmlData{tip=28}{s}}+{\htmlData{tip=29}{h}}\mid {\htmlData{tip=37}{X}}>{\htmlData{tip=28}{s}})={\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=37}{X}}>{\htmlData{tip=29}{h}})}
$$

> [!proof]- Derivation
> $\dfrac{{\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=37}{X}}>{\htmlData{tip=28}{s}}+{\htmlData{tip=29}{h}})}{{\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=37}{X}}>{\htmlData{tip=28}{s}})}=\dfrac{{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}}({\htmlData{tip=28}{s}}+{\htmlData{tip=29}{h}})}}{{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=28}{s}}}}={\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=29}{h}}}$. Having waited ${\htmlData{tip=28}{s}}$ already tells you nothing about the remaining wait. It is the continuous version of the [[Discrete Distributions#Geometric Memoryless Property|geometric]] property, and the exponential is the only continuous distribution with it.

### Link to the Poisson Distribution

If events occur so that the number in any window of length ${\htmlData{tip=29}{h}}$ is $\text{Poisson}({\htmlData{tip=2}{\lambda}} {\htmlData{tip=29}{h}})$, then the time ${\htmlData{tip=30}{W}}$ to the first event is $\text{Exponential}({\htmlData{tip=2}{\lambda}})$:

$$
{\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=30}{W}}>{\htmlData{tip=29}{h}})={\htmlData{tip=53}{\mathbb P}}(\text{no events in }[0,{\htmlData{tip=29}{h}}])={\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=29}{h}}}\frac{({\htmlData{tip=2}{\lambda}} {\htmlData{tip=29}{h}})^0}{0!}={\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=29}{h}}}
$$

---

## Gamma

**Story:** the waiting time until the ${\htmlData{tip=4}{\alpha}}$-th event (for whole-number ${\htmlData{tip=4}{\alpha}}$) in the same process. It generalises the exponential, which is $\text{Gamma}(1,{\htmlData{tip=2}{\lambda}})$. ${\htmlData{tip=4}{\alpha}}$ is the **shape**, ${\htmlData{tip=2}{\lambda}}$ the **rate**.

$$
{\htmlData{tip=0}{p_X(x)}}=\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}{\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}},\qquad {\htmlData{tip=38}{x}}>0
$$

**Key integral:** for ${\htmlData{tip=4}{\alpha}},{\htmlData{tip=2}{\lambda}}>0$,

$$
\boxed{\int_0^\infty {\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}\,{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=\frac{{\htmlData{tip=7}{\Gamma(\alpha)}}}{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}}
$$

> [!proof]- Derivation
> Substitute ${\htmlData{tip=24}{u}}={\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}$, so ${\htmlData{tip=38}{x}}={\htmlData{tip=24}{u}}/{\htmlData{tip=2}{\lambda}}$ and ${\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}={\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}/{\htmlData{tip=2}{\lambda}}$:
>
> $$
> \int_0^\infty\Big(\frac {\htmlData{tip=24}{u}}{\htmlData{tip=2}{\lambda}}\Big)^{{\htmlData{tip=4}{\alpha}}-1}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=24}{u}}}\frac{{\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}}{{\htmlData{tip=2}{\lambda}}}=\frac{1}{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}\int_0^\infty {\htmlData{tip=24}{u}}^{{\htmlData{tip=4}{\alpha}}-1}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=24}{u}}}{\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}=\frac{{\htmlData{tip=7}{\Gamma(\alpha)}}}{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}
> $$

This shows the density integrates to 1, and it gives every moment.

$$
{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\frac{\htmlData{tip=4}{\alpha}}{\htmlData{tip=2}{\lambda}},
\qquad
\operatorname{Var}({\htmlData{tip=37}{X}})=\frac{{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=2}{\lambda}}^2},
\qquad
{\htmlData{tip=14}{M_X(t)}}=\Big(\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}\Big)^{\htmlData{tip=4}{\alpha}}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: any moment** via the key integral with ${\htmlData{tip=4}{\alpha}}$ replaced by ${\htmlData{tip=4}{\alpha}}+{\htmlData{tip=16}{k}}$:
>
> $$
> {\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^{\htmlData{tip=16}{k}}]=\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}\int_0^\infty {\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}+{\htmlData{tip=16}{k}}-1}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=2}{\lambda}} {\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}\cdot\frac{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=16}{k}})}{{\htmlData{tip=2}{\lambda}}^{{\htmlData{tip=4}{\alpha}}+{\htmlData{tip=16}{k}}}}=\frac{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=16}{k}})}{{\htmlData{tip=7}{\Gamma(\alpha)}}\,{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=16}{k}}}
> $$
>
> **Step 2: simplify with ${\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+1)={\htmlData{tip=4}{\alpha}}{\htmlData{tip=7}{\Gamma(\alpha)}}$** ([[Gaussian and Gamma Integrals#Recursion|Recursion]]):
>
> - ${\htmlData{tip=16}{k}}=1$: $\frac{{\htmlData{tip=4}{\alpha}}{\htmlData{tip=7}{\Gamma(\alpha)}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}{\htmlData{tip=2}{\lambda}}}=\frac{\htmlData{tip=4}{\alpha}}{\htmlData{tip=2}{\lambda}}$.
> - ${\htmlData{tip=16}{k}}=2$: ${\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+2)=({\htmlData{tip=4}{\alpha}}+1){\htmlData{tip=4}{\alpha}}{\htmlData{tip=7}{\Gamma(\alpha)}}$, so ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^2]=\frac{{\htmlData{tip=4}{\alpha}}({\htmlData{tip=4}{\alpha}}+1)}{{\htmlData{tip=2}{\lambda}}^2}$. Variance: $\frac{{\htmlData{tip=4}{\alpha}}^2+{\htmlData{tip=4}{\alpha}}-{\htmlData{tip=4}{\alpha}}^2}{{\htmlData{tip=2}{\lambda}}^2}=\frac{{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=2}{\lambda}}^2}$.
>
> **Step 3: <abbr data-full="moment generating function">MGF</abbr>.** The ${\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=38}{x}}}$ just changes the rate from ${\htmlData{tip=2}{\lambda}}$ to ${\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}$ in the key integral:
>
> $$
> {\htmlData{tip=14}{M_X(t)}}=\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}\int_0^\infty {\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}{\htmlData{tip=69}{e}}^{-({\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}){\htmlData{tip=38}{x}}}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}\cdot\frac{{\htmlData{tip=7}{\Gamma(\alpha)}}}{({\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}})^{\htmlData{tip=4}{\alpha}}}=\Big(\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=2}{\lambda}}-{\htmlData{tip=15}{t}}}\Big)^{\htmlData{tip=4}{\alpha}}
> $$

**Sums:** independent $\text{Gamma}({\htmlData{tip=4}{\alpha_1}},{\htmlData{tip=2}{\lambda}})$ and $\text{Gamma}({\htmlData{tip=4}{\alpha_2}},{\htmlData{tip=2}{\lambda}})$ (same rate) sum to $\text{Gamma}({\htmlData{tip=4}{\alpha_1}}+{\htmlData{tip=4}{\alpha_2}},{\htmlData{tip=2}{\lambda}})$: multiply the <abbr data-full="moment generating functions">MGFs</abbr> and add the exponents. In particular, a sum of ${\htmlData{tip=31}{n}}$ independent $\text{Exponential}({\htmlData{tip=2}{\lambda}})$ waiting times is $\text{Gamma}({\htmlData{tip=31}{n}},{\htmlData{tip=2}{\lambda}})$, as the story says.

---

## Beta

**Story:** a random proportion or probability in $[0,1]$. Very flexible in shape: $\text{Beta}(1,1)$ is uniform; ${\htmlData{tip=4}{\alpha}},{\htmlData{tip=3}{\beta}}>1$ gives a single bump; ${\htmlData{tip=4}{\alpha}},{\htmlData{tip=3}{\beta}}<1$ a U shape.

$$
{\htmlData{tip=0}{p_X(x)}}=\frac{{\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}(1-{\htmlData{tip=38}{x}})^{{\htmlData{tip=3}{\beta}}-1}}{{\htmlData{tip=8}{B(\alpha,\beta)}}},
\qquad
{\htmlData{tip=8}{B(\alpha,\beta)}}=\int_0^1{\htmlData{tip=38}{x}}^{{\htmlData{tip=4}{\alpha}}-1}(1-{\htmlData{tip=38}{x}})^{{\htmlData{tip=3}{\beta}}-1}{\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}=\frac{{\htmlData{tip=7}{\Gamma(\alpha)}}{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=3}{\beta}})}{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})}
$$

The second form of ${\htmlData{tip=51}{B}}$ is proved in [[Gaussian and Gamma Integrals#Beta Function|Beta Function]].

$$
{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]=\frac{{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}},
\qquad
\operatorname{Var}({\htmlData{tip=37}{X}})=\frac{{\htmlData{tip=4}{\alpha}} {\htmlData{tip=3}{\beta}}}{({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})^2({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: moments are ratios of Beta functions.** Multiplying the integrand by ${\htmlData{tip=38}{x}}^{\htmlData{tip=16}{k}}$ raises ${\htmlData{tip=4}{\alpha}}$ by ${\htmlData{tip=16}{k}}$:
>
> $$
> {\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^{\htmlData{tip=16}{k}}]=\frac{{\htmlData{tip=51}{B}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=16}{k}},{\htmlData{tip=3}{\beta}})}{{\htmlData{tip=8}{B(\alpha,\beta)}}}
> $$
>
> **Step 2: mean.** Write both with Gamma functions and use ${\htmlData{tip=7}{\Gamma}}({\htmlData{tip=27}{w}}+1)={\htmlData{tip=27}{w}}\,{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=27}{w}})$ twice:
>
> $$
> \frac{{\htmlData{tip=51}{B}}({\htmlData{tip=4}{\alpha}}+1,{\htmlData{tip=3}{\beta}})}{{\htmlData{tip=8}{B(\alpha,\beta)}}}=\frac{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+1){\htmlData{tip=7}{\Gamma}}({\htmlData{tip=3}{\beta}})}{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)}\cdot\frac{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})}{{\htmlData{tip=7}{\Gamma(\alpha)}}{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=3}{\beta}})}=\frac{{\htmlData{tip=4}{\alpha}}\,{\htmlData{tip=7}{\Gamma(\alpha)}}}{({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}){\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})}\cdot\frac{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})}{{\htmlData{tip=7}{\Gamma(\alpha)}}}=\frac{{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}}
> $$
>
> **Step 3: variance.** In the same way, ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}^2]=\frac{{\htmlData{tip=4}{\alpha}}({\htmlData{tip=4}{\alpha}}+1)}{({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)}$. Over the common denominator $({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})^2({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)$:
>
> $$
> \operatorname{Var}({\htmlData{tip=37}{X}})=\frac{{\htmlData{tip=4}{\alpha}}({\htmlData{tip=4}{\alpha}}+1)({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})-{\htmlData{tip=4}{\alpha}}^2({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)}{({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})^2({\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}}+1)}
> $$
>
> The numerator is ${\htmlData{tip=4}{\alpha}}\big[({\htmlData{tip=4}{\alpha}}^2+{\htmlData{tip=4}{\alpha}} {\htmlData{tip=3}{\beta}}+{\htmlData{tip=4}{\alpha}}+{\htmlData{tip=3}{\beta}})-({\htmlData{tip=4}{\alpha}}^2+{\htmlData{tip=4}{\alpha}} {\htmlData{tip=3}{\beta}}+{\htmlData{tip=4}{\alpha}})\big]={\htmlData{tip=4}{\alpha}} {\htmlData{tip=3}{\beta}}$.

---

## Normal

**Story:** the bell curve. It is what sums of many small independent effects look like ([[Limit Theorems#Central Limit Theorem|Central Limit Theorem]]).

$$
\boxed{
{\htmlData{tip=0}{p_X(x)}}=\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}{\htmlData{tip=21}{\sigma}}^2}}\exp\Big(-\frac{({\htmlData{tip=38}{x}}-{\htmlData{tip=20}{\mu}})^2}{2{\htmlData{tip=21}{\sigma}}^2}\Big)
}
$$

**Standard normal:** ${\htmlData{tip=10}{Z}}\sim{\htmlData{tip=9}{\mathcal N}}(0,1)$, density $\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}$. Any normal is a shifted, scaled standard normal:

$$
{\htmlData{tip=37}{X}}={\htmlData{tip=20}{\mu}}+{\htmlData{tip=21}{\sigma}} {\htmlData{tip=10}{Z}}
\qquad\Longleftrightarrow\qquad
{\htmlData{tip=10}{Z}}=\frac{{\htmlData{tip=37}{X}}-{\htmlData{tip=20}{\mu}}}{{\htmlData{tip=21}{\sigma}}}
$$

**It integrates to 1:** substitute ${\htmlData{tip=22}{z}}=({\htmlData{tip=38}{x}}-{\htmlData{tip=20}{\mu}})/{\htmlData{tip=21}{\sigma}}$, ${\htmlData{tip=68}{d}}{\htmlData{tip=38}{x}}={\htmlData{tip=21}{\sigma}}\,{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}$. The ${\htmlData{tip=21}{\sigma}}$ cancels the ${\htmlData{tip=21}{\sigma}}$ in $\sqrt{2{\htmlData{tip=70}{\pi}}{\htmlData{tip=21}{\sigma}}^2}$, leaving $\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}\int {\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}=\frac{\sqrt{2{\htmlData{tip=70}{\pi}}}}{\sqrt{2{\htmlData{tip=70}{\pi}}}}=1$, using $\int {\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}=\sqrt{2{\htmlData{tip=70}{\pi}}}$ ([[Gaussian and Gamma Integrals#Gaussian Integral|Gaussian Integral]]).

$$
{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]={\htmlData{tip=20}{\mu}},
\qquad
\operatorname{Var}({\htmlData{tip=37}{X}})={\htmlData{tip=21}{\sigma}}^2
$$

> [!proof]- Derivation for ${\htmlData{tip=10}{Z}}$, then ${\htmlData{tip=37}{X}}$ (3 steps)
> **Step 1: ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}]=0$.** The integrand ${\htmlData{tip=22}{z}}\,{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}$ is odd (${\htmlData{tip=23}{f}}(-{\htmlData{tip=22}{z}})=-{\htmlData{tip=23}{f}}({\htmlData{tip=22}{z}})$), so the negative half cancels the positive half.
>
> **Step 2: ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}^2]=1$** by parts, with ${\htmlData{tip=24}{u}}={\htmlData{tip=22}{z}}$ and ${\htmlData{tip=68}{d}}{\htmlData{tip=25}{v}}={\htmlData{tip=22}{z}}\,{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}$, so ${\htmlData{tip=25}{v}}=-{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}$:
>
> $$
> \int {\htmlData{tip=22}{z}}^2{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}=\Big[-{\htmlData{tip=22}{z}}\,{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}\Big]_{-\infty}^{\infty}+\int {\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}=0+\sqrt{2{\htmlData{tip=70}{\pi}}}
> $$
>
> Divide by $\sqrt{2{\htmlData{tip=70}{\pi}}}$: ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}^2]=1$, so $\operatorname{Var}({\htmlData{tip=10}{Z}})=1$.
>
> **Step 3: transfer to ${\htmlData{tip=37}{X}}={\htmlData{tip=20}{\mu}}+{\htmlData{tip=21}{\sigma}} {\htmlData{tip=10}{Z}}$.** ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=37}{X}}]={\htmlData{tip=20}{\mu}}+{\htmlData{tip=21}{\sigma}}\cdot0={\htmlData{tip=20}{\mu}}$ and $\operatorname{Var}({\htmlData{tip=37}{X}})={\htmlData{tip=21}{\sigma}}^2\cdot1$.

### Standard Normal MGF

${\htmlData{tip=10}{Z}}\sim{\htmlData{tip=9}{\mathcal N}}(0,1)$, density $\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}$:

$$
\boxed{{\htmlData{tip=78}{M_Z}}({\htmlData{tip=15}{t}})={\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}^2/2}}
$$

> [!proof]- Derivation by completing the square (4 steps)
> **Step 1: write the integral.**
>
> $$
> {\htmlData{tip=78}{M_Z}}({\htmlData{tip=15}{t}})=\int_{-\infty}^{\infty}{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=22}{z}}}\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}\,{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}=\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}\int {\htmlData{tip=69}{e}}^{-\frac12({\htmlData{tip=22}{z}}^2-2{\htmlData{tip=15}{t}}{\htmlData{tip=22}{z}})}\,{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}
> $$
>
> **Step 2: complete the square** in the exponent: ${\htmlData{tip=22}{z}}^2-2{\htmlData{tip=15}{t}}{\htmlData{tip=22}{z}}=({\htmlData{tip=22}{z}}-{\htmlData{tip=15}{t}})^2-{\htmlData{tip=15}{t}}^2$. (Expand $({\htmlData{tip=22}{z}}-{\htmlData{tip=15}{t}})^2={\htmlData{tip=22}{z}}^2-2{\htmlData{tip=15}{t}}{\htmlData{tip=22}{z}}+{\htmlData{tip=15}{t}}^2$ and subtract the extra ${\htmlData{tip=15}{t}}^2$.)
>
> $$
> -\tfrac12({\htmlData{tip=22}{z}}^2-2{\htmlData{tip=15}{t}}{\htmlData{tip=22}{z}})=-\tfrac12({\htmlData{tip=22}{z}}-{\htmlData{tip=15}{t}})^2+\tfrac12{\htmlData{tip=15}{t}}^2
> $$
>
> **Step 3: pull out the part without ${\htmlData{tip=22}{z}}$.**
>
> $$
> {\htmlData{tip=78}{M_Z}}({\htmlData{tip=15}{t}})={\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}^2/2}\cdot\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}\int {\htmlData{tip=69}{e}}^{-\frac12({\htmlData{tip=22}{z}}-{\htmlData{tip=15}{t}})^2}\,{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}
> $$
>
> **Step 4: the remaining integral is 1.** It is the density of ${\htmlData{tip=9}{\mathcal N}}({\htmlData{tip=15}{t}},1)$ integrated over the whole line (or: substitute ${\htmlData{tip=24}{u}}={\htmlData{tip=22}{z}}-{\htmlData{tip=15}{t}}$ and use $\int {\htmlData{tip=69}{e}}^{-{\htmlData{tip=24}{u}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}=\sqrt{2{\htmlData{tip=70}{\pi}}}$).

**Higher moments of ${\htmlData{tip=10}{Z}}$:** expand ${\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}^2/2}=\sum_{\htmlData{tip=76}{j}}\frac{{\htmlData{tip=15}{t}}^{2{\htmlData{tip=76}{j}}}}{2^{\htmlData{tip=76}{j}}{\htmlData{tip=76}{j}}!}$. Only even powers appear, so odd moments are 0 (symmetry). Matching ${\htmlData{tip=15}{t}}^4$: $\frac{{\htmlData{tip=17}{m_4}}}{4!}=\frac{1}{2^2\cdot2!}$, so ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}^4]=\frac{24}{8}=3$. That is why the normal has kurtosis 3 ([[Expectation and Moments#Standardised Moments|Standardised Moments]]).

### General Normal MGF

${\htmlData{tip=37}{X}}={\htmlData{tip=20}{\mu}}+{\htmlData{tip=21}{\sigma}} {\htmlData{tip=10}{Z}}\sim{\htmlData{tip=9}{\mathcal N(\mu,\sigma^2)}}$. By the linear-transformation rule ([[Expectation and Moments#MGF of a Linear Transformation|MGF of a Linear Transformation]]):

$$
\boxed{{\htmlData{tip=14}{M_X(t)}}={\htmlData{tip=69}{e}}^{{\htmlData{tip=20}{\mu}} {\htmlData{tip=15}{t}}}\,{\htmlData{tip=78}{M_Z}}({\htmlData{tip=21}{\sigma}} {\htmlData{tip=15}{t}})=\exp\Big({\htmlData{tip=20}{\mu}} {\htmlData{tip=15}{t}}+\tfrac12{\htmlData{tip=21}{\sigma}}^2{\htmlData{tip=15}{t}}^2\Big),
\qquad
{\htmlData{tip=18}{K_X(t)}}={\htmlData{tip=20}{\mu}} {\htmlData{tip=15}{t}}+\tfrac12{\htmlData{tip=21}{\sigma}}^2{\htmlData{tip=15}{t}}^2}
$$

**Linear combinations:** if ${\htmlData{tip=41}{X_i}}\sim{\htmlData{tip=9}{\mathcal N}}({\htmlData{tip=20}{\mu_i}},{\htmlData{tip=21}{\sigma_i}}^2)$ are independent, then $\sum_{\htmlData{tip=75}{i}}{\htmlData{tip=5}{a_i}}{\htmlData{tip=41}{X_i}}\sim{\htmlData{tip=9}{\mathcal N}}\big(\sum_{\htmlData{tip=75}{i}}{\htmlData{tip=5}{a_i}}{\htmlData{tip=20}{\mu_i}},\ \sum_{\htmlData{tip=75}{i}}{\htmlData{tip=5}{a_i}}^2{\htmlData{tip=21}{\sigma_i}}^2\big)$. (Multiply the <abbr data-full="moment generating functions">MGFs</abbr>, [[Expectation and Moments#MGF of a Sum|MGF of a Sum]]; the product is again a normal <abbr data-full="moment generating function">MGF</abbr>, so by [[Expectation and Moments#MGF Uniqueness|uniqueness]] the sum is normal.)

### Normal CDF

**The <abbr data-full="cumulative distribution function">CDF</abbr>** ${\htmlData{tip=11}{\Phi}}({\htmlData{tip=22}{z}})=\int_{-\infty}^{\htmlData{tip=22}{z}}\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=24}{u}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}$ has no closed form; it is tabulated. Symmetry gives ${\htmlData{tip=11}{\Phi}}(-{\htmlData{tip=22}{z}})=1-{\htmlData{tip=11}{\Phi}}({\htmlData{tip=22}{z}})$. Probabilities for ${\htmlData{tip=37}{X}}$ go through ${\htmlData{tip=10}{Z}}$: ${\htmlData{tip=53}{\mathbb P}}({\htmlData{tip=37}{X}}\leq {\htmlData{tip=38}{x}})={\htmlData{tip=11}{\Phi}}\big(\frac{{\htmlData{tip=38}{x}}-{\htmlData{tip=20}{\mu}}}{{\htmlData{tip=21}{\sigma}}}\big)$.

**Rule of thumb:**

| Interval             | Probability |
| -------------------- | ----------- |
| ${\htmlData{tip=20}{\mu}}\pm{\htmlData{tip=21}{\sigma}}$       | $\approx68\%$   |
| ${\htmlData{tip=20}{\mu}}\pm2{\htmlData{tip=21}{\sigma}}$      | $\approx95\%$   |
| ${\htmlData{tip=20}{\mu}}\pm3{\htmlData{tip=21}{\sigma}}$      | $\approx99.7\%$ |

---

## Chi-Squared

**Definition:** for ${\htmlData{tip=35}{Z_1}},\ldots,{\htmlData{tip=35}{Z_\nu}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> (independent and identically distributed) ${\htmlData{tip=9}{\mathcal N}}(0,1)$,

$$
\boxed{{\htmlData{tip=32}{V}}={\htmlData{tip=35}{Z_1}}^2+\cdots+{\htmlData{tip=35}{Z_\nu}}^2\sim{\htmlData{tip=12}{\chi^2_\nu}}}
$$

${\htmlData{tip=33}{\nu}}$ is the number of **degrees of freedom**. It appears whenever sums of squared normal errors do, e.g. the sample variance ([[Point Estimators#Sampling Distributions for Normal Data|Sampling Distributions for Normal Data]]).

$$
{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=32}{V}}]={\htmlData{tip=33}{\nu}},
\qquad
\operatorname{Var}({\htmlData{tip=32}{V}})=2{\htmlData{tip=33}{\nu}},
\qquad
{\htmlData{tip=79}{M_V}}({\htmlData{tip=15}{t}})=(1-2{\htmlData{tip=15}{t}})^{-{\htmlData{tip=33}{\nu}}/2},
\qquad
{\htmlData{tip=12}{\chi^2_\nu}}=\text{Gamma}\big(\tfrac {\htmlData{tip=33}{\nu}}2,\tfrac12\big)
$$

> [!proof]- Derivation (4 steps)
> **Step 1: <abbr data-full="moment generating function">MGF</abbr> of one ${\htmlData{tip=10}{Z}}^2$.** By LOTUS, then collecting the ${\htmlData{tip=22}{z}}^2$ terms:
>
> $$
> {\htmlData{tip=72}{\mathbb E}}\big[{\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=10}{Z}}^2}\big]=\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}\int {\htmlData{tip=69}{e}}^{{\htmlData{tip=15}{t}}{\htmlData{tip=22}{z}}^2}{\htmlData{tip=69}{e}}^{-{\htmlData{tip=22}{z}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}=\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}\int {\htmlData{tip=69}{e}}^{-\frac12(1-2{\htmlData{tip=15}{t}}){\htmlData{tip=22}{z}}^2}{\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}
> $$
>
> **Step 2: rescale.** For ${\htmlData{tip=15}{t}}<\frac12$, substitute ${\htmlData{tip=24}{u}}=\sqrt{1-2{\htmlData{tip=15}{t}}}\,{\htmlData{tip=22}{z}}$, ${\htmlData{tip=68}{d}}{\htmlData{tip=22}{z}}={\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}/\sqrt{1-2{\htmlData{tip=15}{t}}}$:
>
> $$
> =\frac{1}{\sqrt{1-2{\htmlData{tip=15}{t}}}}\cdot\frac{1}{\sqrt{2{\htmlData{tip=70}{\pi}}}}\int {\htmlData{tip=69}{e}}^{-{\htmlData{tip=24}{u}}^2/2}{\htmlData{tip=68}{d}}{\htmlData{tip=24}{u}}=(1-2{\htmlData{tip=15}{t}})^{-1/2}
> $$
>
> **Step 3: sum of ${\htmlData{tip=33}{\nu}}$ independent terms:** multiply the <abbr data-full="moment generating functions">MGFs</abbr>, $(1-2{\htmlData{tip=15}{t}})^{-{\htmlData{tip=33}{\nu}}/2}$. Compare with the Gamma <abbr data-full="moment generating function">MGF</abbr> at ${\htmlData{tip=4}{\alpha}}=\frac {\htmlData{tip=33}{\nu}}2$, ${\htmlData{tip=2}{\lambda}}=\frac12$: $\big(\frac{1/2}{1/2-{\htmlData{tip=15}{t}}}\big)^{{\htmlData{tip=33}{\nu}}/2}=\big(\frac{1}{1-2{\htmlData{tip=15}{t}}}\big)^{{\htmlData{tip=33}{\nu}}/2}$. Same function, so ${\htmlData{tip=12}{\chi^2_\nu}}=\text{Gamma}(\frac {\htmlData{tip=33}{\nu}}2,\frac12)$ by uniqueness.
>
> **Step 4: mean and variance.** Each ${\htmlData{tip=35}{Z_i}}^2$ has mean ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}^2]=1$ and variance ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}^4]-1=3-1=2$. Sum ${\htmlData{tip=33}{\nu}}$ independent copies: mean ${\htmlData{tip=33}{\nu}}$, variance $2{\htmlData{tip=33}{\nu}}$. (Or from the Gamma formulas: $\frac{{\htmlData{tip=33}{\nu}}/2}{1/2}={\htmlData{tip=33}{\nu}}$ and $\frac{{\htmlData{tip=33}{\nu}}/2}{1/4}=2{\htmlData{tip=33}{\nu}}$.)

---

## Student's t-Distribution

**Definition:** for ${\htmlData{tip=10}{Z}}\sim{\htmlData{tip=9}{\mathcal N}}(0,1)$ and ${\htmlData{tip=32}{V}}\sim{\htmlData{tip=12}{\chi^2_\nu}}$ independent,

$$
\boxed{{\htmlData{tip=34}{T}}=\frac{{\htmlData{tip=10}{Z}}}{\sqrt{{\htmlData{tip=32}{V}}/{\htmlData{tip=33}{\nu}}}}\sim {\htmlData{tip=13}{t_\nu}}}
$$

**Why it matters:** standardising a normal mean with an **estimated** standard deviation gives a ${\htmlData{tip=15}{t}}$, not a normal. The extra randomness in the denominator fattens the tails.

**Density:**

$$
{\htmlData{tip=36}{p_T}}({\htmlData{tip=38}{x}})=\frac{{\htmlData{tip=7}{\Gamma}}\big(\frac{{\htmlData{tip=33}{\nu}}+1}{2}\big)}{\sqrt{{\htmlData{tip=33}{\nu}}{\htmlData{tip=70}{\pi}}}\,{\htmlData{tip=7}{\Gamma}}\big(\frac {\htmlData{tip=33}{\nu}}2\big)}\Big(1+\frac{{\htmlData{tip=38}{x}}^2}{{\htmlData{tip=33}{\nu}}}\Big)^{-\frac{{\htmlData{tip=33}{\nu}}+1}{2}}
$$

(It follows by writing the joint density of $({\htmlData{tip=10}{Z}},{\htmlData{tip=32}{V}})$, changing variables to $({\htmlData{tip=34}{T}},{\htmlData{tip=32}{V}})$ and integrating out ${\htmlData{tip=32}{V}}$ with the Gamma key integral. The method is in [[Transformations of Random Variables|Transformations of Random Variables]].)

**Heavy tails:** for large $|{\htmlData{tip=38}{x}}|$ the density behaves like $|{\htmlData{tip=38}{x}}|^{-({\htmlData{tip=33}{\nu}}+1)}$, a power law, not ${\htmlData{tip=69}{e}}^{-{\htmlData{tip=38}{x}}^2/2}$. So ${\htmlData{tip=72}{\mathbb E}}\big[|{\htmlData{tip=34}{T}}|^{\htmlData{tip=76}{j}}\big]$ is finite only for ${\htmlData{tip=76}{j}}<{\htmlData{tip=33}{\nu}}$.

- ${\htmlData{tip=33}{\nu}}=1$: the **Cauchy** distribution, $\frac{1}{{\htmlData{tip=70}{\pi}}(1+{\htmlData{tip=38}{x}}^2)}$, with no mean.
- ${\htmlData{tip=33}{\nu}}>1$: ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=34}{T}}]=0$ by symmetry.
- ${\htmlData{tip=33}{\nu}}>2$: $\operatorname{Var}({\htmlData{tip=34}{T}})=\frac{{\htmlData{tip=33}{\nu}}}{{\htmlData{tip=33}{\nu}}-2}$, larger than 1.

> [!proof]- Derivation of the variance (3 steps)
> **Step 1: use independence.** ${\htmlData{tip=34}{T}}^2={\htmlData{tip=33}{\nu}}\,{\htmlData{tip=10}{Z}}^2\cdot\frac1{\htmlData{tip=32}{V}}$, and ${\htmlData{tip=10}{Z}},{\htmlData{tip=32}{V}}$ are independent, so ${\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=34}{T}}^2]={\htmlData{tip=33}{\nu}}\,{\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=10}{Z}}^2]\,{\htmlData{tip=72}{\mathbb E}}\big[\tfrac1{\htmlData{tip=32}{V}}\big]={\htmlData{tip=33}{\nu}}\,{\htmlData{tip=72}{\mathbb E}}\big[\tfrac1{\htmlData{tip=32}{V}}\big]$.
>
> **Step 2: ${\htmlData{tip=72}{\mathbb E}}[1/{\htmlData{tip=32}{V}}]$ for ${\htmlData{tip=32}{V}}\sim\text{Gamma}({\htmlData{tip=4}{\alpha}},{\htmlData{tip=2}{\lambda}})$.** Multiplying by ${\htmlData{tip=38}{x}}^{-1}$ lowers the power by one, so with the key integral:
>
> $$
> {\htmlData{tip=72}{\mathbb E}}\Big[\frac1{\htmlData{tip=32}{V}}\Big]=\frac{{\htmlData{tip=2}{\lambda}}^{\htmlData{tip=4}{\alpha}}}{{\htmlData{tip=7}{\Gamma(\alpha)}}}\cdot\frac{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}-1)}{{\htmlData{tip=2}{\lambda}}^{{\htmlData{tip=4}{\alpha}}-1}}=\frac{{\htmlData{tip=2}{\lambda}}}{{\htmlData{tip=4}{\alpha}}-1}
> \qquad({\htmlData{tip=4}{\alpha}}>1)
> $$
>
> using ${\htmlData{tip=7}{\Gamma(\alpha)}}=({\htmlData{tip=4}{\alpha}}-1){\htmlData{tip=7}{\Gamma}}({\htmlData{tip=4}{\alpha}}-1)$.
>
> **Step 3: plug in** ${\htmlData{tip=4}{\alpha}}=\frac {\htmlData{tip=33}{\nu}}2$, ${\htmlData{tip=2}{\lambda}}=\frac12$: ${\htmlData{tip=72}{\mathbb E}}[1/{\htmlData{tip=32}{V}}]=\frac{1/2}{{\htmlData{tip=33}{\nu}}/2-1}=\frac{1}{{\htmlData{tip=33}{\nu}}-2}$, valid for ${\htmlData{tip=33}{\nu}}>2$. So $\operatorname{Var}({\htmlData{tip=34}{T}})={\htmlData{tip=72}{\mathbb E}}[{\htmlData{tip=34}{T}}^2]=\frac{{\htmlData{tip=33}{\nu}}}{{\htmlData{tip=33}{\nu}}-2}$.

**Large ${\htmlData{tip=33}{\nu}}$:** ${\htmlData{tip=32}{V}}/{\htmlData{tip=33}{\nu}}$ is an average of ${\htmlData{tip=33}{\nu}}$ <abbr data-full="independent and identically distributed">i.i.d.</abbr> ${\htmlData{tip=35}{Z_i}}^2$ with mean 1, so ${\htmlData{tip=32}{V}}/{\htmlData{tip=33}{\nu}}\to1$ ([[Limit Theorems#Weak Law of Large Numbers|Weak Law of Large Numbers]]) and ${\htmlData{tip=13}{t_\nu}}\to{\htmlData{tip=9}{\mathcal N}}(0,1)$. Also $\frac{{\htmlData{tip=33}{\nu}}}{{\htmlData{tip=33}{\nu}}-2}\to1$.

---

<a class="next-note" href="/probability/transformations-of-random-variables" data-no-popover="true">Next: Transformations of Random Variables →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$p_X(x)$ — Probability density function (PDF)
- <span class="ndef" data-ndef="1"></span>$F_X(x)$ — Cumulative distribution function (CDF), $\mathbb P(X\leq x)$
- <span class="ndef" data-ndef="2"></span>$\lambda$ — Rate: events per unit time (exponential, gamma)
- <span class="ndef" data-ndef="3"></span>$\beta$ — Second shape parameter of the beta distribution
- <span class="ndef" data-ndef="4"></span>$\alpha$ — Shape parameter (gamma; the first of two for the beta)
- <span class="ndef" data-ndef="5"></span>$a$ — Lower end of the uniform
- <span class="ndef" data-ndef="6"></span>$b$ — Upper end of the uniform
- <span class="ndef" data-ndef="7"></span>$\Gamma(\alpha)$ — Gamma function, $\int_0^\infty x^{\alpha-1}e^{-x}dx$ (see [[Gaussian and Gamma Integrals#Gamma Function
- <span class="ndef" data-ndef="8"></span>$B(\alpha,\beta)$ — Beta function, $\frac{\Gamma(\alpha)\Gamma(\beta)}{\Gamma(\alpha+\beta)}$
- <span class="ndef" data-ndef="9"></span>$\mathcal N(\mu,\sigma^2)$ — Normal distribution, mean $\mu$, variance $\sigma^2$
- <span class="ndef" data-ndef="10"></span>$Z$ — A standard normal RV, $\mathcal N(0,1)$
- <span class="ndef" data-ndef="11"></span>$\Phi$ — CDF of $Z$
- <span class="ndef" data-ndef="12"></span>$\chi^2_\nu$ — Chi-squared with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="13"></span>$t_\nu$ — Student's $t$ with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="14"></span>$M_X(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="15"></span>$t$ — Argument of the MGF
- <span class="ndef" data-ndef="16"></span>$k$ — Order of a moment or cumulant
- <span class="ndef" data-ndef="17"></span>$m_k$ — The $k$-th moment, $\mathbb E[X^k]$
- <span class="ndef" data-ndef="18"></span>$K_X(t)$ — Cumulant generating function (CGF), $\log M_X(t)$
- <span class="ndef" data-ndef="19"></span>$\kappa_k$ — The $k$-th cumulant
- <span class="ndef" data-ndef="20"></span>$\mu$ — Mean of the normal
- <span class="ndef" data-ndef="21"></span>$\sigma$ — Standard deviation of the normal
- <span class="ndef" data-ndef="22"></span>$z$ — A value of the standard normal $Z$
- <span class="ndef" data-ndef="23"></span>$f$ — A function (used for the odd-function argument $f(-z)=-f(z)$)
- <span class="ndef" data-ndef="24"></span>$u$ — In integration by parts, $\int u\,dv=uv-\int v\,du$: the part that is differentiated
- <span class="ndef" data-ndef="25"></span>$v$ — In integration by parts: the part that is integrated
- <span class="ndef" data-ndef="26"></span>$y$ — Variable of integration
- <span class="ndef" data-ndef="27"></span>$w$ — Argument of the Gamma function in $\Gamma(w+1)=w\,\Gamma(w)$
- <span class="ndef" data-ndef="28"></span>$s$ — Time already waited
- <span class="ndef" data-ndef="29"></span>$h$ — Further waiting time, or the length of a time window
- <span class="ndef" data-ndef="30"></span>$W$ — Waiting time to the first event
- <span class="ndef" data-ndef="31"></span>$n$ — A whole number of events (a gamma with whole-number shape)
- <span class="ndef" data-ndef="32"></span>$V$ — A chi-squared random variable, $V\sim\chi^2_\nu$
- <span class="ndef" data-ndef="33"></span>$\nu$ — Degrees of freedom
- <span class="ndef" data-ndef="34"></span>$T$ — A Student's $t$ random variable, $T=Z/\sqrt{V/\nu}$
- <span class="ndef" data-ndef="35"></span>$Z_i$ — The $i$-th of several independent standard normals
- <span class="ndef" data-ndef="36"></span>$p_T$ — Density of a Student's $t$ random variable $T$
- <span class="ndef" data-ndef="37"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="38"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="41"></span>$X_j$ — $j$-th coordinate of $\mathbf X$, a scalar RV
- <span class="ndef" data-ndef="51"></span>$B$ — A Borel set: a subset of $\mathbb R$ or $\mathbb R^d$
- <span class="ndef" data-ndef="53"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="56"></span>$p_X$ — Density of $X$ (acts on points; not a probability)
- <span class="ndef" data-ndef="68"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="69"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="70"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="71"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="72"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="75"></span>$i$ — An index
- <span class="ndef" data-ndef="76"></span>$j$ — An index
- <span class="ndef" data-ndef="78"></span>$M_Z(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="79"></span>$M_V(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$

</div>
