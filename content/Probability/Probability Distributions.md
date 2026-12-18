---
description: "How a distribution is written down (PMF, density, CDF) and summarised by mean, variance and MGF, with the standard discrete and continuous families."
modified: 2026-01-02
lastmod: 2026-12-10
tags: [probability, distributions, running-notes]
aliases: [Distributions, Probability Distribution, Standard Distributions]
---

[[Probability Theory]] defined the distribution of a random variable as the push-forward ${\htmlData{tip=58}{\mathbb P_X}}$, described by its cumulative distribution function (<abbr data-full="cumulative distribution function">CDF</abbr>) or its density.


---

## Writing a Distribution Down

### Discrete: the Probability Mass Function

A **discrete** random variable (<abbr data-full="random variable">RV</abbr>) takes values in a finite or countable set. Its distribution is the list of probabilities of each value:

$$
\boxed{{\htmlData{tip=2}{p_X(k)}}={\htmlData{tip=57}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=16}{k}}),\qquad {\htmlData{tip=2}{p_X(k)}}\geq0,\qquad\sum_{\htmlData{tip=16}{k}}{\htmlData{tip=2}{p_X(k)}}=1}
$$

Unlike a density, ${\htmlData{tip=2}{p_X(k)}}$ **is** a probability, so it is at most 1. The <abbr data-full="cumulative distribution function">CDF</abbr> is a step function, ${\htmlData{tip=4}{F_X(x)}}=\sum_{{\htmlData{tip=16}{k}}\leq {\htmlData{tip=1}{x}}}{\htmlData{tip=2}{p_X(k)}}$, jumping by ${\htmlData{tip=2}{p_X(k)}}$ at each value.

### Continuous: the Density

A **continuous** <abbr data-full="random variable">RV</abbr> has a density, ${\htmlData{tip=57}{\mathbb P}}({\htmlData{tip=24}{a}}\leq {\htmlData{tip=0}{X}}\leq {\htmlData{tip=25}{b}})=\int_{\htmlData{tip=24}{a}}^{\htmlData{tip=25}{b}}{\htmlData{tip=3}{p_X(x)}}\,{\htmlData{tip=70}{d}}{\htmlData{tip=1}{x}}$ ([[Probability Theory#Probability Density Function|Probability Density Function]]). Single points have probability 0, and ${\htmlData{tip=3}{p_X(x)}}$ can exceed 1. Sums over ${\htmlData{tip=16}{k}}$ for a probability mass function (<abbr data-full="probability mass function">PMF</abbr>) become integrals over ${\htmlData{tip=1}{x}}$ for a density; everything below holds for both.

---

## Summarising a Distribution

### Mean and Variance

The **mean** is the probability-weighted average of the values; the **variance** is the mean squared distance from it:

$$
\boxed{
{\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}]=\sum_{\htmlData{tip=16}{k}}{\htmlData{tip=16}{k}}\,{\htmlData{tip=2}{p_X(k)}}\ \ \text{or}\ \int {\htmlData{tip=1}{x}}\,{\htmlData{tip=3}{p_X(x)}}\,{\htmlData{tip=70}{d}}{\htmlData{tip=1}{x}},
\qquad
{\htmlData{tip=6}{\operatorname{Var}}}({\htmlData{tip=0}{X}})={\htmlData{tip=5}{\mathbb E}}\big[({\htmlData{tip=0}{X}}-{\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}])^2\big]={\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]-{\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}]^2
}
$$

The average of a function is computed the same way, ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=11}{g}}({\htmlData{tip=0}{X}})]=\sum_{\htmlData{tip=16}{k}}{\htmlData{tip=11}{g}}({\htmlData{tip=16}{k}})\,{\htmlData{tip=2}{p_X(k)}}$, without finding the distribution of ${\htmlData{tip=11}{g}}({\htmlData{tip=0}{X}})$ first. Expectation is linear: ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=24}{a}}{\htmlData{tip=0}{X}}+{\htmlData{tip=25}{b}}{\htmlData{tip=28}{Y}}]={\htmlData{tip=24}{a}}\,{\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}]+{\htmlData{tip=25}{b}}\,{\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=28}{Y}}]$.

### The Moment Generating Function

The mean and variance need ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}]$ and ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]$, the first two **moments** ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=17}{j}}]$. One function holds all of them:

$$
\boxed{{\htmlData{tip=7}{M_X(t)}}={\htmlData{tip=5}{\mathbb E}}\big[{\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}{\htmlData{tip=0}{X}}}\big]}
$$

defined for the ${\htmlData{tip=18}{t}}$ near 0 where the average is finite.

**Why it generates moments.** Expand the exponential, ${\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}{\htmlData{tip=0}{X}}}=\sum_{\htmlData{tip=17}{j}}\frac{({\htmlData{tip=18}{t}}{\htmlData{tip=0}{X}})^{\htmlData{tip=17}{j}}}{{\htmlData{tip=17}{j}}!}$, and average term by term (linearity):

$$
{\htmlData{tip=7}{M_X(t)}}=\sum_{{\htmlData{tip=17}{j}}\geq0}\frac{{\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=17}{j}}]}{{\htmlData{tip=17}{j}}!}\,{\htmlData{tip=18}{t}}^{\htmlData{tip=17}{j}}
\qquad\Longrightarrow\qquad
\boxed{{\htmlData{tip=7}{M_X}}^{({\htmlData{tip=17}{j}})}(0)={\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}^{\htmlData{tip=17}{j}}]}
$$

The ${\htmlData{tip=17}{j}}$-th derivative at ${\htmlData{tip=18}{t}}=0$ picks out the ${\htmlData{tip=17}{j}}$-th moment, so ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}]={\htmlData{tip=7}{M_X}}'(0)$ and ${\htmlData{tip=6}{\operatorname{Var}}}({\htmlData{tip=0}{X}})={\htmlData{tip=7}{M_X}}''(0)-{\htmlData{tip=7}{M_X}}'(0)^2$.

**Example: Bernoulli(${\htmlData{tip=8}{p}}$)**, the value 1 with probability ${\htmlData{tip=8}{p}}$ and 0 with probability ${\htmlData{tip=9}{q}}$. ${\htmlData{tip=7}{M_X(t)}}={\htmlData{tip=9}{q}}\,{\htmlData{tip=71}{e}}^{0}+{\htmlData{tip=8}{p}}\,{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{{t}}}={\htmlData{tip=9}{q}}+{\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}$. Every derivative is ${\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}$, which is ${\htmlData{tip=8}{p}}$ at 0, so ${\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}]={\htmlData{tip=5}{\mathbb E}}[{\htmlData{tip=0}{X}}^2]={\htmlData{tip=8}{p}}$ and ${\htmlData{tip=6}{\operatorname{Var}}}({\htmlData{tip=0}{X}})={\htmlData{tip=8}{p}}-{\htmlData{tip=8}{p}}^2={\htmlData{tip=8}{p}}{\htmlData{tip=9}{q}}$.

**Three rules make it useful:**

1. **Shift and scale:** ${\htmlData{tip=78}{M_{a+bX}}}({\htmlData{tip=18}{t}})={\htmlData{tip=71}{e}}^{{\htmlData{tip=24}{a}}{\htmlData{tip=18}{t}}}{\htmlData{tip=7}{M_X}}({\htmlData{tip=25}{b}}{\htmlData{tip=18}{t}})$.
2. **Independent sums multiply:** ${\htmlData{tip=79}{M_{X+Y}}}({\htmlData{tip=18}{t}})={\htmlData{tip=7}{M_X(t)}}\,{\htmlData{tip=80}{M_Y}}({\htmlData{tip=18}{t}})$, because ${\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}({\htmlData{tip=0}{X}}+{\htmlData{tip=28}{Y}})}={\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}{\htmlData{tip=0}{X}}}{\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}{\htmlData{tip=28}{Y}}}$ and independent factors average separately. A sum's density needs an integral; its moment generating function (<abbr data-full="moment generating function">MGF</abbr>) is a product.
3. **Uniqueness:** if two <abbr data-full="moment generating functions">MGFs</abbr> agree near 0, the distributions are equal. So recognising an <abbr data-full="moment generating function">MGF</abbr> identifies the distribution.

For example, a binomial count is a sum of ${\htmlData{tip=19}{n}}$ independent Bernoullis, so by rule 2 its <abbr data-full="moment generating function">MGF</abbr> is $({\htmlData{tip=9}{q}}+{\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}})^{\htmlData{tip=19}{n}}$, with no sum over $\binom {\htmlData{tip=19}{n}}{\htmlData{tip=17}{j}}$ terms.

> [!info] Expanded in [[Expectation and Moments#Moment Generating Functions|Moment Generating Functions]]
> The rules proved, cumulants, skewness and kurtosis, and when the <abbr data-full="moment generating function">MGF</abbr> fails to exist.

---

## Discrete Families

- **Uniform** on $\{1,\ldots,{\htmlData{tip=19}{n}}\}$: equally likely outcomes, a fair die.
- **Bernoulli(${\htmlData{tip=8}{p}}$):** one trial, success with probability ${\htmlData{tip=8}{p}}$.
- **Binomial(${\htmlData{tip=19}{n}},{\htmlData{tip=8}{p}}$):** successes in ${\htmlData{tip=19}{n}}$ independent trials, a sum of ${\htmlData{tip=19}{n}}$ Bernoullis.
- **Geometric(${\htmlData{tip=8}{p}}$):** the trial on which the first success happens. It is **memoryless**: past failures do not make success "due".
- **Negative binomial(${\htmlData{tip=20}{r}},{\htmlData{tip=8}{p}}$):** the trial of the ${\htmlData{tip=20}{r}}$-th success, a sum of ${\htmlData{tip=20}{r}}$ geometric waits.
- **Poisson(${\htmlData{tip=21}{\lambda}}$):** counts of rare independent events in a window. It is the limit of Binomial(${\htmlData{tip=19}{n}},{\htmlData{tip=21}{\lambda}}/{\htmlData{tip=19}{n}}$) as ${\htmlData{tip=19}{n}}\to\infty$.
- **Categorical** and **multinomial:** one draw, or counts over ${\htmlData{tip=19}{n}}$ draws, from ${\htmlData{tip=42}{K}}$ categories; Bernoulli and binomial are the case ${\htmlData{tip=42}{K}}=2$.

| Distribution             | Values           | <abbr data-full="probability mass function">PMF</abbr> ${\htmlData{tip=57}{\mathbb P}}({\htmlData{tip=0}{X}}={\htmlData{tip=16}{k}})$                     | Mean            | Variance             | <abbr data-full="moment generating function">MGF</abbr> ${\htmlData{tip=7}{M_X(t)}}$                             |
| ------------------------ | ---------------- | ---------------------------------------- | --------------- | -------------------- | ---------------------------------------- |
| Uniform$\{1..{\htmlData{tip=19}{n}}\}$ | $1,\ldots,{\htmlData{tip=19}{n}}$     | $\frac1{\htmlData{tip=19}{n}}$                                | $\frac{{\htmlData{tip=19}{n}}+1}{2}$ | $\frac{{\htmlData{tip=19}{n}}^2-1}{12}$   | $\frac{{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}({\htmlData{tip=71}{e}}^{{\htmlData{tip=19}{n}}{\htmlData{tip=18}{t}}}-1)}{{\htmlData{tip=19}{n}}({\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}-1)}$         |
| Bernoulli$({\htmlData{tip=8}{p}})$ | $0,1$            | ${\htmlData{tip=8}{p}}^{\htmlData{tip=16}{k}} {\htmlData{tip=9}{q}}^{1-{\htmlData{tip=16}{k}}}$                            | ${\htmlData{tip=8}{p}}$             | ${\htmlData{tip=8}{p}}{\htmlData{tip=9}{q}}$                 | ${\htmlData{tip=9}{q}}+{\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}$                                 |
| Binomial$({\htmlData{tip=19}{n}},{\htmlData{tip=8}{p}})$ | $0,\ldots,{\htmlData{tip=19}{n}}$     | $\binom {\htmlData{tip=19}{n}}{\htmlData{tip=16}{k}}{\htmlData{tip=8}{p}}^{\htmlData{tip=16}{k}}{\htmlData{tip=9}{q}}^{{\htmlData{tip=19}{n}}-{\htmlData{tip=16}{k}}}$                    | ${\htmlData{tip=19}{n}}{\htmlData{tip=8}{p}}$            | ${\htmlData{tip=19}{n}}{\htmlData{tip=8}{p}}{\htmlData{tip=9}{q}}$                | $({\htmlData{tip=9}{q}}+{\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}})^{\htmlData{tip=19}{n}}$                             |
| Geometric$({\htmlData{tip=8}{p}})$ | $1,2,\ldots$     | ${\htmlData{tip=9}{q}}^{{\htmlData{tip=16}{k}}-1}{\htmlData{tip=8}{p}}$                               | $\frac1{\htmlData{tip=8}{p}}$       | $\frac{{\htmlData{tip=9}{q}}}{{\htmlData{tip=8}{p}}^2}$      | $\frac{{\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}}{1-{\htmlData{tip=9}{q}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}}$, ${\htmlData{tip=18}{t}}<-\log {\htmlData{tip=9}{q}}$       |
| Negative binomial$({\htmlData{tip=20}{r}},{\htmlData{tip=8}{p}})$ | ${\htmlData{tip=20}{r}},{\htmlData{tip=20}{r}}+1,\ldots$   | $\binom{{\htmlData{tip=16}{k}}-1}{{\htmlData{tip=20}{r}}-1}{\htmlData{tip=8}{p}}^{\htmlData{tip=20}{r}}{\htmlData{tip=9}{q}}^{{\htmlData{tip=16}{k}}-{\htmlData{tip=20}{r}}}$             | $\frac {\htmlData{tip=20}{r}}{\htmlData{tip=8}{p}}$      | $\frac{{\htmlData{tip=20}{r}}{\htmlData{tip=9}{q}}}{{\htmlData{tip=8}{p}}^2}$     | $\Big(\frac{{\htmlData{tip=8}{p}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}}{1-{\htmlData{tip=9}{q}}{\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}}\Big)^{\htmlData{tip=20}{r}}$        |
| Poisson$({\htmlData{tip=21}{\lambda}})$ | $0,1,2,\ldots$   | ${\htmlData{tip=71}{e}}^{-{\htmlData{tip=21}{\lambda}}}\frac{{\htmlData{tip=21}{\lambda}}^{\htmlData{tip=16}{k}}}{{\htmlData{tip=16}{k}}!}$       | ${\htmlData{tip=21}{\lambda}}$       | ${\htmlData{tip=21}{\lambda}}$            | ${\htmlData{tip=71}{e}}^{{\htmlData{tip=21}{\lambda}}({\htmlData{tip=71}{e}}^{\htmlData{tip=18}{t}}-1)}$                     |

> [!info] Expanded in [[Discrete Distributions]]
> Each family's <abbr data-full="probability mass function">PMF</abbr>, mean, variance and <abbr data-full="moment generating function">MGF</abbr> derived.

---

## Continuous Families

- **Uniform(${\htmlData{tip=24}{a}},{\htmlData{tip=25}{b}}$):** every point of $[{\htmlData{tip=24}{a}},{\htmlData{tip=25}{b}}]$ equally likely.
- **Exponential(${\htmlData{tip=21}{\lambda}}$):** the waiting time for an event at constant rate ${\htmlData{tip=21}{\lambda}}$; memoryless, the continuous geometric.
- **Gamma(${\htmlData{tip=22}{\alpha}},{\htmlData{tip=21}{\lambda}}$):** the wait for the ${\htmlData{tip=22}{\alpha}}$-th event; the exponential is ${\htmlData{tip=22}{\alpha}}=1$.
- **Beta(${\htmlData{tip=22}{\alpha}},{\htmlData{tip=23}{\beta}}$):** a random proportion in $[0,1]$.
- **Normal(${\htmlData{tip=26}{\mu}},{\htmlData{tip=27}{\sigma}}^2$):** the bell curve, what sums of many small independent effects look like. Every normal is a standard one shifted and scaled, ${\htmlData{tip=0}{X}}={\htmlData{tip=26}{\mu}}+{\htmlData{tip=27}{\sigma}} {\htmlData{tip=10}{Z}}$; its <abbr data-full="moment generating function">MGF</abbr> is ${\htmlData{tip=71}{e}}^{{\htmlData{tip=26}{\mu}} {\htmlData{tip=18}{t}}+\frac12{\htmlData{tip=27}{\sigma}}^2{\htmlData{tip=18}{t}}^2}$, and independent normals add to a normal (rules 2 and 3 above).
- **Chi-squared ${\htmlData{tip=38}{\chi^2_\nu}}$:** a sum of ${\htmlData{tip=40}{\nu}}$ squared independent standard normals.
- **Student's ${\htmlData{tip=39}{t_\nu}}$:** a standard normal divided by an estimated spread, ${\htmlData{tip=10}{Z}}/\sqrt{{\htmlData{tip=37}{V}}/{\htmlData{tip=40}{\nu}}}$ with ${\htmlData{tip=37}{V}}\sim{\htmlData{tip=38}{\chi^2_\nu}}$; heavier tails than the normal.

| Distribution                 | Values            | <abbr data-full="probability density function">PDF</abbr> ${\htmlData{tip=3}{p_X(x)}}$                                                   | Mean                 | Variance                               | <abbr data-full="moment generating function">MGF</abbr> ${\htmlData{tip=7}{M_X(t)}}$                              |
| ---------------------------- | ----------------- | -------------------------------------------------------------- | -------------------- | -------------------------------------- | ----------------------------------------- |
| Uniform$({\htmlData{tip=24}{a}},{\htmlData{tip=25}{b}})$ | $[{\htmlData{tip=24}{a}},{\htmlData{tip=25}{b}}]$           | $\frac{1}{{\htmlData{tip=25}{b}}-{\htmlData{tip=24}{a}}}$                                                | $\frac{{\htmlData{tip=24}{a}}+{\htmlData{tip=25}{b}}}{2}$      | $\frac{({\htmlData{tip=25}{b}}-{\htmlData{tip=24}{a}})^2}{12}$                   | $\frac{{\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}{\htmlData{tip=25}{b}}}-{\htmlData{tip=71}{e}}^{{\htmlData{tip=18}{t}}{\htmlData{tip=24}{a}}}}{{\htmlData{tip=18}{t}}({\htmlData{tip=25}{b}}-{\htmlData{tip=24}{a}})}$            |
| Exponential$({\htmlData{tip=21}{\lambda}})$ | $[0,\infty)$      | ${\htmlData{tip=21}{\lambda}} {\htmlData{tip=71}{e}}^{-{\htmlData{tip=21}{\lambda}} {\htmlData{tip=1}{x}}}$                                       | $\frac1{\htmlData{tip=21}{\lambda}}$      | $\frac{1}{{\htmlData{tip=21}{\lambda}}^2}$                  | $\frac{{\htmlData{tip=21}{\lambda}}}{{\htmlData{tip=21}{\lambda}}-{\htmlData{tip=18}{t}}}$, ${\htmlData{tip=18}{t}}<{\htmlData{tip=21}{\lambda}}$  |
| Gamma$({\htmlData{tip=22}{\alpha}},{\htmlData{tip=21}{\lambda}})$ | $(0,\infty)$      | $\frac{{\htmlData{tip=21}{\lambda}}^{\htmlData{tip=22}{\alpha}}}{{\htmlData{tip=75}{\Gamma}}({\htmlData{tip=22}{\alpha}})}{\htmlData{tip=1}{x}}^{{\htmlData{tip=22}{\alpha}}-1}{\htmlData{tip=71}{e}}^{-{\htmlData{tip=21}{\lambda}} {\htmlData{tip=1}{x}}}$   | $\frac{\htmlData{tip=22}{\alpha}}{\htmlData{tip=21}{\lambda}}$   | $\frac{{\htmlData{tip=22}{\alpha}}}{{\htmlData{tip=21}{\lambda}}^2}$               | $\big(\frac{{\htmlData{tip=21}{\lambda}}}{{\htmlData{tip=21}{\lambda}}-{\htmlData{tip=18}{t}}}\big)^{\htmlData{tip=22}{\alpha}}$, ${\htmlData{tip=18}{t}}<{\htmlData{tip=21}{\lambda}}$ |
| Beta$({\htmlData{tip=22}{\alpha}},{\htmlData{tip=23}{\beta}})$ | $[0,1]$           | $\frac{{\htmlData{tip=1}{x}}^{{\htmlData{tip=22}{\alpha}}-1}(1-{\htmlData{tip=1}{x}})^{{\htmlData{tip=23}{\beta}}-1}}{{\htmlData{tip=55}{B}}({\htmlData{tip=22}{\alpha}},{\htmlData{tip=23}{\beta}})}$                            | $\frac{{\htmlData{tip=22}{\alpha}}}{{\htmlData{tip=22}{\alpha}}+{\htmlData{tip=23}{\beta}}}$      | $\frac{{\htmlData{tip=22}{\alpha}} {\htmlData{tip=23}{\beta}}}{({\htmlData{tip=22}{\alpha}}+{\htmlData{tip=23}{\beta}})^2({\htmlData{tip=22}{\alpha}}+{\htmlData{tip=23}{\beta}}+1)}$            | (no simple form)                          |
| Normal$({\htmlData{tip=26}{\mu}},{\htmlData{tip=27}{\sigma}}^2)$ | ${\htmlData{tip=73}{\mathbb R}}$       | $\frac{1}{\sqrt{2{\htmlData{tip=72}{\pi}}{\htmlData{tip=27}{\sigma}}^2}}{\htmlData{tip=71}{e}}^{-\frac{({\htmlData{tip=1}{x}}-{\htmlData{tip=26}{\mu}})^2}{2{\htmlData{tip=27}{\sigma}}^2}}$ | ${\htmlData{tip=26}{\mu}}$                | ${\htmlData{tip=27}{\sigma}}^2$                             | ${\htmlData{tip=71}{e}}^{{\htmlData{tip=26}{\mu}} {\htmlData{tip=18}{t}}+\frac12{\htmlData{tip=27}{\sigma}}^2{\htmlData{tip=18}{t}}^2}$            |
| Chi-squared ${\htmlData{tip=38}{\chi^2_\nu}}$ | $(0,\infty)$      | Gamma$(\frac {\htmlData{tip=40}{\nu}}2,\frac12)$                                      | ${\htmlData{tip=40}{\nu}}$                  | $2{\htmlData{tip=40}{\nu}}$                                   | $(1-2{\htmlData{tip=18}{t}})^{-{\htmlData{tip=40}{\nu}}/2}$, ${\htmlData{tip=18}{t}}<\frac12$              |
| Student's ${\htmlData{tip=39}{t_\nu}}$ | ${\htmlData{tip=73}{\mathbb R}}$       | $\propto\big(1+\frac{{\htmlData{tip=1}{x}}^2}{{\htmlData{tip=40}{\nu}}}\big)^{-\frac{{\htmlData{tip=40}{\nu}}+1}{2}}$             | $0$ (${\htmlData{tip=40}{\nu}}>1$)          | $\frac{{\htmlData{tip=40}{\nu}}}{{\htmlData{tip=40}{\nu}}-2}$ (${\htmlData{tip=40}{\nu}}>2$)                | does not exist                            |

> [!info] Expanded in [[Continuous Distributions]]
> Each family's density, mean, variance and <abbr data-full="moment generating function">MGF</abbr> derived.

---

## Transformations

If ${\htmlData{tip=28}{Y}}={\htmlData{tip=11}{g}}({\htmlData{tip=0}{X}})$, the distribution of ${\htmlData{tip=28}{Y}}$ is a push-forward of a push-forward. Four tools find it:

- **<abbr data-full="cumulative distribution function">CDF</abbr> method** (always works): ${\htmlData{tip=81}{F_Y}}({\htmlData{tip=29}{y}})={\htmlData{tip=57}{\mathbb P}}\big({\htmlData{tip=11}{g}}({\htmlData{tip=0}{X}})\leq {\htmlData{tip=29}{y}}\big)$, then differentiate.
- **Monotone ${\htmlData{tip=11}{g}}$**: ${\htmlData{tip=82}{p_Y}}({\htmlData{tip=29}{y}})={\htmlData{tip=60}{p_X}}\big({\htmlData{tip=12}{g^{-1}}}({\htmlData{tip=29}{y}})\big)\,\big|({\htmlData{tip=12}{g^{-1}}})'({\htmlData{tip=29}{y}})\big|$. The factor $|({\htmlData{tip=12}{g^{-1}}})'|$ corrects for ${\htmlData{tip=11}{g}}$ stretching or squeezing the line.
- **Several variables:** the same with the Jacobian, ${\htmlData{tip=83}{p_{\mathbf Y}}}({\htmlData{tip=31}{\mathbf y}})={\htmlData{tip=65}{p_{\mathbf X}}}\big({\htmlData{tip=12}{g^{-1}}}({\htmlData{tip=31}{\mathbf y}})\big)\,\big|\det {\htmlData{tip=43}{J_{g^{-1}}}}({\htmlData{tip=31}{\mathbf y}})\big|$.
- **Sums of independent <abbr data-full="random variables">RVs</abbr>:** the convolution ${\htmlData{tip=84}{p_{X+Y}}}({\htmlData{tip=34}{s}})=\int {\htmlData{tip=3}{p_X(x)}}\,{\htmlData{tip=82}{p_Y}}({\htmlData{tip=34}{s}}-{\htmlData{tip=1}{x}})\,{\htmlData{tip=70}{d}}{\htmlData{tip=1}{x}}$, or multiply the <abbr data-full="moment generating functions">MGFs</abbr>.

Run backwards, the <abbr data-full="cumulative distribution function">CDF</abbr> method gives **inverse transform sampling**: if ${\htmlData{tip=35}{U}}$ is uniform on $(0,1)$, then ${\htmlData{tip=36}{F}}^{-1}({\htmlData{tip=35}{U}})$ has <abbr data-full="cumulative distribution function">CDF</abbr> ${\htmlData{tip=36}{F}}$.

> [!info] Expanded in [[Transformations of Random Variables]]
> Each formula derived, with worked examples.

---

## Multivariate Gaussian

The normal distribution on ${\htmlData{tip=73}{\mathbb R}}^{\htmlData{tip=47}{d}}$, with mean vector ${\htmlData{tip=14}{\boldsymbol\mu}}$ and covariance matrix ${\htmlData{tip=15}{\Sigma}}$:

$$
\boxed{
{\htmlData{tip=74}{\mathcal N}}({\htmlData{tip=44}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu}},{\htmlData{tip=15}{\Sigma}})=\frac{1}{(2{\htmlData{tip=72}{\pi}})^{{\htmlData{tip=47}{d}}/2}\,|{\htmlData{tip=15}{\Sigma}}|^{1/2}}\exp\Big(-\frac12({\htmlData{tip=44}{\mathbf x}}-{\htmlData{tip=14}{\boldsymbol\mu}})^{\htmlData{tip=69}{T}}{\htmlData{tip=15}{\Sigma}}^{-1}({\htmlData{tip=44}{\mathbf x}}-{\htmlData{tip=14}{\boldsymbol\mu}})\Big)
}
$$

- **Construction:** ${\htmlData{tip=13}{\mathbf X}}={\htmlData{tip=14}{\boldsymbol\mu}}+{\htmlData{tip=51}{A}}{\htmlData{tip=32}{\mathbf Z}}$ with ${\htmlData{tip=32}{\mathbf Z}}$ a vector of independent standard normals and ${\htmlData{tip=51}{A}}{\htmlData{tip=51}{A}}^{\htmlData{tip=69}{T}}={\htmlData{tip=15}{\Sigma}}$. This is also how it is sampled.
- **Affine maps keep it Gaussian:** ${\htmlData{tip=55}{B}}{\htmlData{tip=13}{\mathbf X}}+{\htmlData{tip=33}{\mathbf c}}\sim{\htmlData{tip=74}{\mathcal N}}\big({\htmlData{tip=55}{B}}{\htmlData{tip=14}{\boldsymbol\mu}}+{\htmlData{tip=33}{\mathbf c}},\ {\htmlData{tip=55}{B}}{\htmlData{tip=15}{\Sigma}} {\htmlData{tip=55}{B}}^{\htmlData{tip=69}{T}}\big)$.
- **Marginals:** drop the other coordinates' rows and columns of ${\htmlData{tip=14}{\boldsymbol\mu}}$ and ${\htmlData{tip=15}{\Sigma}}$.
- **Conditionals** are Gaussian too, with mean shifted linearly by the observed part.
- **Uncorrelated means independent** for jointly Gaussian blocks, which fails for general distributions.

> [!info] Expanded in [[Multivariate Gaussian]]
> The density, <abbr data-full="moment generating function">MGF</abbr>, marginals and conditionals derived.

---

<a class="next-note" href="/probability/expectation-and-moments" data-no-popover="true">Next: Expectation and Moments →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="1"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="2"></span>$p_X(k)$ — Probability mass function (PMF) of a discrete RV, $\mathbb P(X=k)$
- <span class="ndef" data-ndef="3"></span>$p_X(x)$ — Probability density function (PDF) of a continuous RV
- <span class="ndef" data-ndef="4"></span>$F_X(x)$ — CDF, $\mathbb P(X\leq x)$
- <span class="ndef" data-ndef="5"></span>$\mathbb E$ — Expectation (mean)
- <span class="ndef" data-ndef="6"></span>$\operatorname{Var}$ — Variance
- <span class="ndef" data-ndef="7"></span>$M_X(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="8"></span>$p$ — Success probability, a number in $[0,1]$. (Plain $p$ is not a PMF; PMFs carry a subscript, $p_X$.)
- <span class="ndef" data-ndef="9"></span>$q$ — Failure probability, $1-p$
- <span class="ndef" data-ndef="10"></span>$Z$ — A standard normal RV, $\mathcal N(0,1)$
- <span class="ndef" data-ndef="11"></span>$g$ — A transformation
- <span class="ndef" data-ndef="12"></span>$g^{-1}$ — Its inverse
- <span class="ndef" data-ndef="13"></span>$\mathbf X$ — A random vector in $\mathbb R^d$
- <span class="ndef" data-ndef="14"></span>$\boldsymbol\mu$ — Mean vector
- <span class="ndef" data-ndef="15"></span>$\Sigma$ — Covariance matrix
- <span class="ndef" data-ndef="16"></span>$k$ — A value of a discrete $X$ (a whole number)
- <span class="ndef" data-ndef="17"></span>$j$ — Order of a moment, $\mathbb E[X^j]$
- <span class="ndef" data-ndef="18"></span>$t$ — Argument of the MGF
- <span class="ndef" data-ndef="19"></span>$n$ — Number of trials (binomial), or of equally likely values (discrete uniform)
- <span class="ndef" data-ndef="20"></span>$r$ — Number of successes awaited (negative binomial)
- <span class="ndef" data-ndef="21"></span>$\lambda$ — Rate (Poisson, exponential, gamma)
- <span class="ndef" data-ndef="22"></span>$\alpha$ — Shape parameter (gamma; the first of two for the beta)
- <span class="ndef" data-ndef="23"></span>$\beta$ — Second shape parameter of the beta
- <span class="ndef" data-ndef="24"></span>$a$ — A real constant (an interval end, or a coefficient in $aX+bY$)
- <span class="ndef" data-ndef="25"></span>$b$ — A real constant (an interval end, or a coefficient in $aX+bY$)
- <span class="ndef" data-ndef="26"></span>$\mu$ — Mean of a normal distribution
- <span class="ndef" data-ndef="27"></span>$\sigma$ — Standard deviation of a normal distribution
- <span class="ndef" data-ndef="28"></span>$Y$ — A second random variable
- <span class="ndef" data-ndef="29"></span>$y$ — A value of $Y$
- <span class="ndef" data-ndef="31"></span>$\mathbf y$ — A value of $\mathbf Y$
- <span class="ndef" data-ndef="32"></span>$\mathbf Z$ — A vector of independent standard normals
- <span class="ndef" data-ndef="33"></span>$\mathbf c$ — A fixed vector
- <span class="ndef" data-ndef="34"></span>$s$ — A value of the sum $X+Y$
- <span class="ndef" data-ndef="35"></span>$U$ — A uniform random variable on $(0,1)$
- <span class="ndef" data-ndef="36"></span>$F$ — A CDF; $F^{-1}$ is its inverse
- <span class="ndef" data-ndef="37"></span>$V$ — A chi-squared random variable, $V\sim\chi^2_\nu$
- <span class="ndef" data-ndef="38"></span>$\chi^2_\nu$ — Chi-squared distribution with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="39"></span>$t_\nu$ — Student's $t$ distribution with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="40"></span>$\nu$ — Degrees of freedom
- <span class="ndef" data-ndef="42"></span>$K$ — Number of categories of a categorical or multinomial distribution
- <span class="ndef" data-ndef="43"></span>$J_{g^{-1}}$ — Jacobian matrix of $g^{-1}$
- <span class="ndef" data-ndef="44"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="47"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="51"></span>$A$ — An event: a subset of $\Omega$ in $\mathbb F$
- <span class="ndef" data-ndef="55"></span>$B$ — A Borel set: a subset of $\mathbb R$ or $\mathbb R^d$
- <span class="ndef" data-ndef="57"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="58"></span>$\mathbb P_X$ — Distribution of $X$: the push-forward, $\mathbb P_X(B)=\mathbb P(X^{-1}(B))$
- <span class="ndef" data-ndef="60"></span>$p_X$ — Density of $X$ (acts on points; not a probability)
- <span class="ndef" data-ndef="65"></span>$p_{\mathbf X}$ — Joint density of $\mathbf X$
- <span class="ndef" data-ndef="69"></span>$T$ — Transpose
- <span class="ndef" data-ndef="70"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="71"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="72"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="73"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="74"></span>$\mathcal N$ — Normal (Gaussian) distribution
- <span class="ndef" data-ndef="75"></span>$\Gamma$ — Gamma function, $\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}dx$
- <span class="ndef" data-ndef="78"></span>$M_{a+bX}(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="79"></span>$M_{X+Y}(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="80"></span>$M_Y(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="81"></span>$F_Y(x)$ — CDF, $\mathbb P(Y\leq x)$
- <span class="ndef" data-ndef="82"></span>$p_Y(k)$ — Probability mass function (PMF) of a discrete RV, $\mathbb P(Y=k)$
- <span class="ndef" data-ndef="83"></span>$p_{\mathbf Y}(k)$ — Probability mass function (PMF) of a discrete RV, $\mathbb P(\mathbf Y=k)$
- <span class="ndef" data-ndef="84"></span>$p_{X+Y}(k)$ — Probability mass function (PMF) of a discrete RV, $\mathbb P(X+Y=k)$

</div>
