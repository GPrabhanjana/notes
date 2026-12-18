---
description: "Latent variable models in general: joint, marginal and posterior, the evidence lower bound and its KL gap, the EM algorithm and the proof that it never lowers the likelihood."
modified: 2026-01-16
lastmod: 2026-12-18
tags: [machine-learning]
aliases: [Latent Variable Models, Latent Variable Model, Latent Variables, EM, Expectation-Maximisation, Expectation–Maximisation, ELBO, Evidence Lower Bound, EM Convergence]
---

The general theory behind [[Mixture Models and EM]]: models with a hidden variable, a lower bound on their log-likelihood, and the algorithm that climbs it. Nothing here is specific to Gaussians.

## Latent Variable Models

### What a Latent Variable Is

Given

$$
{\htmlData{tip=4}{\mathcal D}}=\{{\htmlData{tip=2}{\mathbf x_1}},{\htmlData{tip=2}{\mathbf x_2}},\ldots,{\htmlData{tip=2}{\mathbf x_N}}\}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=6}{\mathbb P_{\mathbf X}}},
\qquad
{\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=124}{\mathbb R}}^{\htmlData{tip=3}{d}}
$$

introduce another random variable (<abbr data-full="random variable">RV</abbr>) into the system that is **unobserved**: a hidden, or **latent**, <abbr data-full="random variable">RV</abbr>. It is part of the model, but it never appears in the data.

Mathematically, for every ${\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=4}{\mathcal D}}$, define a latent ${\htmlData{tip=14}{\mathbf z_i}}$ with a distribution of its own:

- ${\htmlData{tip=12}{\mathbf Z}}$ can be **discrete**, e.g. ${\htmlData{tip=14}{\mathbf z_i}}\in\{1,\ldots,{\htmlData{tip=15}{M}}\}$, which of ${\htmlData{tip=15}{M}}$ groups ${\htmlData{tip=2}{\mathbf x_i}}$ came from.
- Or **continuous**, e.g. ${\htmlData{tip=14}{\mathbf z_i}}\in{\htmlData{tip=124}{\mathbb R}}^{\htmlData{tip=16}{k}}$ with ${\htmlData{tip=16}{k}}<{\htmlData{tip=3}{d}}$, a compact summary of ${\htmlData{tip=2}{\mathbf x_i}}$.
- ${\htmlData{tip=0}{\mathbf X}}$ and ${\htmlData{tip=12}{\mathbf Z}}$ are assumed to be **correlated** (dependent). Otherwise ${\htmlData{tip=13}{\mathbf z}}$ would say nothing about ${\htmlData{tip=1}{\mathbf x}}$, and adding it would change nothing.
- Each pair $({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=14}{\mathbf z_i}})$ is drawn independently of the other pairs, but only ${\htmlData{tip=2}{\mathbf x_i}}$ is recorded.

**Why add something that is never observed?** Two reasons:

1. **It names the missing information.** For a mixture, "which component produced this point" is exactly what makes maximum likelihood hard ([[Mixture Models and EM#Why No Closed Form|Why No Closed Form]]). Making it a variable lets the model reason about it.
2. **Lower dimension.** High-dimensional data often lie near a lower-dimensional structure. A small ${\htmlData{tip=13}{\mathbf z}}$ that summarises each ${\htmlData{tip=1}{\mathbf x}}$ is the way around the curse of dimensionality.

### The Joint, Prior and Conditional

A latent variable model is specified by the **joint** density of the observed and latent variables, ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})$. It is usually built in **generative order**, the order in which a datapoint would be produced:

1. Draw the latent from its **prior** ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})$.
2. Draw the data from the **conditional** ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})$, given that latent value.

By the definition of conditional density, these two multiply to the joint:

$$
\boxed{
{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})
}
$$

Everything else about the model follows from the joint:

| Density | Name | Role |
| --- | --- | --- |
| ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})$ | **Prior** | The latent before any data are seen. |
| ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})$ | **Conditional** | How a latent value generates data. |
| ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ | **Marginal**, or **evidence** | The model's density for what is actually observed. |
| ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ | **Posterior** | Which latent values explain an observed ${\htmlData{tip=1}{\mathbf x}}$. |

### The Marginal

Only ${\htmlData{tip=1}{\mathbf x}}$ is observed, so maximum likelihood must use the density of ${\htmlData{tip=1}{\mathbf x}}$ alone. Get it by marginalising out ${\htmlData{tip=13}{\mathbf z}}$ (law of total probability, [[Probability Tools#Law of Total Probability|Law of Total Probability]]):

$$
\boxed{
{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})\ \ \text{if }{\htmlData{tip=12}{\mathbf Z}}\text{ is discrete},
\qquad
{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\int {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})\,{\htmlData{tip=121}{d}}{\htmlData{tip=13}{\mathbf z}}\ \ \text{if }{\htmlData{tip=12}{\mathbf Z}}\text{ is continuous}
}
$$

This is the **latent variable model** for the data: a density for ${\htmlData{tip=1}{\mathbf x}}$ defined through a variable that is never seen. ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is also called the **evidence**: how well the model explains the observed data.

### The Posterior

Having observed ${\htmlData{tip=1}{\mathbf x}}$, what does it say about ${\htmlData{tip=13}{\mathbf z}}$? That is the **posterior**, by [[Probability Tools#Bayes' Rule|Bayes' Rule]]:

$$
\boxed{
{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})=\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})}=\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})}
}
$$

> [!proof]- Derivation (2 steps)
> **Step 1: factor the joint both ways.** By the definition of conditional density, the joint is the prior times the conditional, and also the marginal times the posterior:
>
> $$
> {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
> $$
>
> **Step 2: divide by ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$.** It is positive at any observed ${\htmlData{tip=1}{\mathbf x}}$.

**Reading it:** the denominator ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the same for every value of ${\htmlData{tip=13}{\mathbf z}}$. So the posterior is the joint ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})$, read as a function of ${\htmlData{tip=13}{\mathbf z}}$ with ${\htmlData{tip=1}{\mathbf x}}$ fixed, rescaled so that it sums (or integrates) to 1 over ${\htmlData{tip=13}{\mathbf z}}$.

**Computing it** needs the marginal in the denominator. For a discrete ${\htmlData{tip=13}{\mathbf z}}$ with few values that is a finite sum, so the posterior can be computed exactly. For a continuous ${\htmlData{tip=13}{\mathbf z}}$ the integral often has no closed form.

### Complete and Incomplete Data

Compare the log-likelihood with and without the latent:

- **Complete data** (if ${\htmlData{tip=13}{\mathbf z}}$ were observed too): $\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})=\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})+\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})$. A **sum of logs**, and each piece is a simple density.
- **Incomplete data** (only ${\htmlData{tip=1}{\mathbf x}}$ observed, the real case): $\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})$. A **log of a sum**, the difficulty met in [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]].

The method below replaces the unknown ${\htmlData{tip=13}{\mathbf z}}$ by an average over its posterior, so that only the easy complete-data log-likelihood has to be maximised.

## MLE for Latent Variable Models

For a latent variable model, both the model parameters and a density over the latent variable need to be estimated.

The likelihood function is

$$
{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})=\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})
$$

(Written for one datapoint to keep the notation light. For the whole dataset, see [[#Whole Dataset|Whole Dataset]].) This has the same problem as mixtures: a log of a sum.

**Plan:**

1. Bound ${\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$ from below by something that has only sums of logs.
2. Find the choice that makes the bound tight.
3. Alternate between the two to climb ${\htmlData{tip=10}{\ell}}$: that is expectation–maximisation.

### Evidence Lower Bound (ELBO)

Suppose ${\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})$ is **some** distribution over ${\htmlData{tip=13}{\mathbf z}}$, positive wherever ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})$ is. Then

$$
\boxed{
{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})
=
\log\underset{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}\right]
\ \geq\
\underset{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}\right]
=
{\htmlData{tip=22}{F_\theta(q)}}
\qquad\text{for every }{\htmlData{tip=21}{q}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: multiply each term by $\frac{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}=1$.** This changes nothing:
>
> $$
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})=\log\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})=\log\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\,\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}
> $$
>
> **Step 2: read the sum as an expectation.** ${\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})$ is a distribution over ${\htmlData{tip=13}{\mathbf z}}$, so a sum of ${\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})$ times a function of ${\htmlData{tip=13}{\mathbf z}}$ is the expectation of that function under ${\htmlData{tip=21}{q}}$:
>
> $$
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})=\log\underset{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}\right]
> $$
>
> **Step 3: Jensen's inequality.** $\log$ is concave, so the log of an average is at least the average of the logs, $\log{\htmlData{tip=125}{\mathbb E}}[\,\cdot\,]\geq{\htmlData{tip=125}{\mathbb E}}[\log\,\cdot\,]$:
>
> $$
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})\geq\underset{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}\right]=\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}
> $$
>
> This is [[Probability Tools#Lower Bound on the Log of a Sum|Lower Bound on the Log of a Sum]] with the joint ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})$ as the terms being summed.

**${\htmlData{tip=22}{F_\theta(q)}}$ is computable**, because it has "sum of logs" type terms. The log now acts on the joint directly, and the joint splits into prior times conditional:

$$
{\htmlData{tip=22}{F_\theta(q)}}=\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\Big[\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}})+\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=13}{\mathbf z}})-\log {\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\Big]
$$

Each piece is the log of a simple density. For a <abbr data-full="Gaussian mixture model">GMM</abbr> it is $\log{\htmlData{tip=17}{\alpha_j}}+\log{\htmlData{tip=19}{\mathcal N}}$, where the log cancels the exponential as in [[Density Estimation and MLE#Gaussian Mean|Gaussian Mean]].

**Name:** ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the **evidence**, so ${\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})=\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the log-likelihood, or log-evidence. ${\htmlData{tip=22}{F_\theta(q)}}$ is a lower bound on it: the **evidence lower bound (<abbr data-full="evidence lower bound">ELBO</abbr>)**.

### New Optimisation Problem

$$
\begin{aligned}
{\htmlData{tip=11}{\theta^*}}&=\underset{{\htmlData{tip=8}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})
&&\text{original}\\
{\htmlData{tip=23}{\hat\theta}},{\htmlData{tip=24}{\hat q}}&=\underset{{\htmlData{tip=8}{\theta}},\,{\htmlData{tip=21}{q}}}{\operatorname{argmax}}\ {\htmlData{tip=22}{F_\theta(q)}}
&&\text{modified}
\end{aligned}
$$

The modified problem has two arguments, ${\htmlData{tip=8}{\theta}}$ and ${\htmlData{tip=21}{q}}$, but only sums of logs. Since ${\htmlData{tip=22}{F_\theta(q)}}\leq{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$ everywhere, pushing the bound up also pushes ${\htmlData{tip=10}{\ell}}$ up, as long as the bound is close to ${\htmlData{tip=10}{\ell}}$.

**Question:** what choice of ${\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})$ would make the <abbr data-full="evidence lower bound">ELBO</abbr> tight?

### The ELBO Gap is a KL Divergence

Consider ${\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})-{\htmlData{tip=22}{F_\theta(q)}}$.

> [!proof]- Derivation (4 steps)
> **Step 1: write out ${\htmlData{tip=22}{F}}$.**
>
> $$
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})-{\htmlData{tip=22}{F_\theta(q)}}=\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}
> $$
>
> **Step 2: factor the joint** as ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$:
>
> $$
> =\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}
> $$
>
> **Step 3: split the log.**
>
> $$
> =\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}
> $$
>
> **Step 4: the first two terms cancel.** $\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ does not depend on ${\htmlData{tip=13}{\mathbf z}}$, and $\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})=1$, so $\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$. Flipping the fraction flips the sign of the log:
>
> $$
> =-\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}
> =\sum_{{\htmlData{tip=13}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\log\frac{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}
> ={\htmlData{tip=25}{D_{KL}}}\big({\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\,\Vert\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})\big)
> $$

$$
\boxed{
{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})={\htmlData{tip=22}{F_\theta(q)}}+{\htmlData{tip=25}{D_{KL}}}\big({\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})\,\Vert\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})\big)
}
$$

**Consequences:**

- ${\htmlData{tip=25}{D_{KL}}}\geq0$ ([[Entropy and KL Divergence#Non-Negative|Non-Negative]]), so ${\htmlData{tip=10}{\ell}}\geq {\htmlData{tip=22}{F}}$. This is a second proof of the <abbr data-full="evidence lower bound">ELBO</abbr>, without Jensen.
- For fixed ${\htmlData{tip=8}{\theta}}$, ${\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$ does not depend on ${\htmlData{tip=21}{q}}$. So maximising ${\htmlData{tip=22}{F_\theta(q)}}$ over ${\htmlData{tip=21}{q}}$ is the same as minimising the Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence, and the <abbr data-full="Kullback–Leibler">KL</abbr> divergence is 0 if and only if (<abbr data-full="if and only if">iff</abbr>) the two distributions are equal:

$$
\boxed{
{\htmlData{tip=26}{q^*}}({\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
}
\qquad\implies\qquad
{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})-{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=26}{q^*}})=0
$$

$\max_{\htmlData{tip=21}{q}}{\htmlData{tip=22}{F_\theta(q)}}={\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$ by construction: with the posterior as ${\htmlData{tip=21}{q}}$, the bound is tight.

**So the bound is made tight by computing the posterior** ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ from [[#The Posterior|The Posterior]]. If it is computable (e.g. a <abbr data-full="Gaussian mixture model">GMM</abbr>, where it is the responsibilities ${\htmlData{tip=20}{\gamma_{ij}}}$), use it. Else, optimise ${\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})$ over a tractable family (**variational inference**). Note the direction: the gap is ${\htmlData{tip=25}{D_{KL}}}({\htmlData{tip=21}{q}}\Vert {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}}))$, the **reverse** <abbr data-full="Kullback–Leibler">KL</abbr>, so the fitted ${\htmlData{tip=21}{q}}$ tends to lock onto one mode of the posterior ([[Entropy and KL Divergence#Forward vs Reverse KL|Forward vs Reverse KL]]).

### Whole Dataset

The datapoints are independent, so the log-likelihood of the dataset is a sum of one term per point. Bound each term with its own ${\htmlData{tip=27}{q_i}}({\htmlData{tip=13}{\mathbf z}})$, since the posterior differs from point to point:

$$
{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})
=
\sum_{{\htmlData{tip=7}{i}}=1}^{\htmlData{tip=5}{{N}}}\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})
\geq
\sum_{{\htmlData{tip=7}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=27}{q_i}})
=
\sum_{{\htmlData{tip=7}{i}}=1}^{\htmlData{tip=5}{{N}}}\underset{{\htmlData{tip=27}{q_i}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=27}{q_i}}({\htmlData{tip=13}{\mathbf z}})}\right]
$$

The gap is the sum of the per-point gaps, $\sum_{\htmlData{tip=7}{i}}{\htmlData{tip=25}{D_{KL}}}\big({\htmlData{tip=27}{q_i}}({\htmlData{tip=13}{\mathbf z}})\,\Vert\,{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=2}{\mathbf x_i}})\big)$. Each is $\geq0$, so the total is 0 <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=27}{q_i}}({\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=2}{\mathbf x_i}})$ for every ${\htmlData{tip=7}{i}}$.

So everything above can be worked out **for a single datapoint** and then summed over ${\htmlData{tip=7}{i}}=1,\ldots,{\htmlData{tip=5}{N}}$.

---

## Expectation–Maximisation (EM)

### Two Values of θ

Recall

$$
{\htmlData{tip=22}{F_\theta(q)}}=\underset{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})}\right],
\qquad
\text{optimal }{\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=9}{p_\theta}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
$$

${\htmlData{tip=22}{F_\theta(q)}}$ has two inputs, and they need not use the same parameters. **${\htmlData{tip=21}{q}}({\htmlData{tip=13}{\mathbf z}})$ and ${\htmlData{tip=22}{F_\theta(q)}}$ can be evaluated at different values of ${\htmlData{tip=8}{\theta}}$:**

- Build ${\htmlData{tip=21}{q}}$ from the current parameters ${\htmlData{tip=30}{\theta^t}}$: ${\htmlData{tip=33}{q^{t+1}}}({\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=32}{p_{\theta^t}}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$. Once computed, ${\htmlData{tip=33}{q^{t+1}}}$ is a fixed distribution (for a discrete ${\htmlData{tip=13}{\mathbf z}}$, a fixed list of numbers).
- Leave the ${\htmlData{tip=8}{\theta}}$ inside ${\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})$ **free**. Then ${\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})$ is a function of ${\htmlData{tip=8}{\theta}}$ alone.

Two facts about this function of ${\htmlData{tip=8}{\theta}}$:

1. **At ${\htmlData{tip=8}{\theta}}={\htmlData{tip=30}{\theta^t}}$ it equals ${\htmlData{tip=10}{\ell}}$.** ${\htmlData{tip=33}{q^{t+1}}}$ is the posterior at ${\htmlData{tip=30}{\theta^t}}$, so the <abbr data-full="Kullback–Leibler">KL</abbr> gap there is 0: ${\htmlData{tip=22}{F}}_{{\htmlData{tip=30}{\theta^t}}}({\htmlData{tip=33}{q^{t+1}}})={\htmlData{tip=10}{\ell}}({\htmlData{tip=30}{\theta^t}})$.
2. **Everywhere else it is below ${\htmlData{tip=10}{\ell}}$.** The <abbr data-full="evidence lower bound">ELBO</abbr> holds for every ${\htmlData{tip=21}{q}}$: ${\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})\leq{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$ for all ${\htmlData{tip=8}{\theta}}$.

So ${\htmlData{tip=8}{\theta}}\mapsto {\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})$ is a curve that lies below ${\htmlData{tip=10}{\ell}}$ and touches it at ${\htmlData{tip=30}{\theta^t}}$. Raising this curve raises ${\htmlData{tip=10}{\ell}}$.

**Superscripts:** ${\htmlData{tip=30}{\theta^t}}$ is the parameters after ${\htmlData{tip=28}{t}}$ iterations. ${\htmlData{tip=33}{q^{t+1}}}$ is built from ${\htmlData{tip=30}{\theta^t}}$ and is used to find ${\htmlData{tip=31}{\theta^{t+1}}}$.

### The Algorithm

An iterative algorithm for optimising ${\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$: alternately make the bound tight (choose ${\htmlData{tip=21}{q}}$), then push the bound up (choose ${\htmlData{tip=8}{\theta}}$).

**Initialise** ${\htmlData{tip=29}{\theta^0}}$.

**For** ${\htmlData{tip=28}{t}}=0,1,2,\ldots$ until convergence, do:

1. **Expectation step (E-step):**
	- Compute the posterior at the current parameters, ${\htmlData{tip=33}{q^{t+1}}}({\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=32}{p_{\theta^t}}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$.
	- Form the bound as a function of ${\htmlData{tip=8}{\theta}}$:

$$
{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})=\underset{{\htmlData{tip=33}{q^{t+1}}}({\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=125}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})}{{\htmlData{tip=33}{q^{t+1}}}({\htmlData{tip=13}{\mathbf z}})}\right]
$$

2. **Maximisation step (M-step):**

$$
{\htmlData{tip=31}{\theta^{t+1}}}=\underset{{\htmlData{tip=8}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})
$$

**End for.** Stop when ${\htmlData{tip=10}{\ell}}({\htmlData{tip=30}{\theta^t}})$, or ${\htmlData{tip=30}{\theta^t}}$ itself, stops changing.

The E-step is named after the expectation that defines ${\htmlData{tip=22}{F}}$. The M-step is named after the argmax.

**Simplifying the M-step:** split the log of the ratio into two expectations:

$$
{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})
=
\underset{{\htmlData{tip=33}{q^{t+1}}}}{{\htmlData{tip=125}{\mathbb E}}}\big[\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})\big]
-
\underbrace{\underset{{\htmlData{tip=33}{q^{t+1}}}}{{\htmlData{tip=125}{\mathbb E}}}\big[\log {\htmlData{tip=33}{q^{t+1}}}({\htmlData{tip=13}{\mathbf z}})\big]}_{\text{no }{\htmlData{tip=8}{\theta}}}
$$

The second term is built from ${\htmlData{tip=33}{q^{t+1}}}$ alone, which is fixed. It shifts every value of the objective equally, so it does not move the argmax:

$$
\boxed{
{\htmlData{tip=31}{\theta^{t+1}}}=\underset{{\htmlData{tip=8}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=35}{Q}}({\htmlData{tip=8}{\theta}}),
\qquad
{\htmlData{tip=35}{Q}}({\htmlData{tip=8}{\theta}})=\underset{{\htmlData{tip=33}{q^{t+1}}}}{{\htmlData{tip=125}{\mathbb E}}}\big[\log {\htmlData{tip=9}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=13}{\mathbf z}})\big]
}
$$

${\htmlData{tip=35}{Q}}$ is the **expected complete-data log-likelihood**: the complete-data log-likelihood from [[#Complete and Incomplete Data|Complete and Incomplete Data]], averaged over the posterior in place of the unseen ${\htmlData{tip=13}{\mathbf z}}$. The log acts on the joint, with no sum inside, so this usually has a closed form. For a <abbr data-full="Gaussian mixture model">GMM</abbr>, the responsibilities are frozen at ${\htmlData{tip=30}{\theta^t}}$, and the coupled equation from [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]] becomes a plain weighted mean.

**Coordinate ascent view:** the E-step maximises ${\htmlData{tip=22}{F}}$ over ${\htmlData{tip=21}{q}}$ with ${\htmlData{tip=8}{\theta}}$ fixed (that is [[#The ELBO Gap is a KL Divergence|The ELBO Gap is a KL Divergence]]). The M-step maximises ${\htmlData{tip=22}{F}}$ over ${\htmlData{tip=8}{\theta}}$ with ${\htmlData{tip=21}{q}}$ fixed.

### EM Guarantees Monotone Improvement

**Claim:** with expectation–maximisation (<abbr data-full="expectation–maximisation">EM</abbr>), the likelihood never decreases.

$$
\boxed{{\htmlData{tip=10}{\ell}}({\htmlData{tip=31}{\theta^{t+1}}})\geq{\htmlData{tip=10}{\ell}}({\htmlData{tip=30}{\theta^t}})}
$$

> [!proof]- Proof (3 facts)
> **(a) The E-step makes the bound tight at ${\htmlData{tip=30}{\theta^t}}$.** ${\htmlData{tip=33}{q^{t+1}}}({\htmlData{tip=13}{\mathbf z}})={\htmlData{tip=32}{p_{\theta^t}}}({\htmlData{tip=13}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ is the posterior at ${\htmlData{tip=30}{\theta^t}}$, so the <abbr data-full="Kullback–Leibler">KL</abbr> gap at ${\htmlData{tip=30}{\theta^t}}$ is 0:
>
> $$
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=30}{\theta^t}})={\htmlData{tip=22}{F}}_{{\htmlData{tip=30}{\theta^t}}}({\htmlData{tip=33}{q^{t+1}}})
> $$
>
> **(b) The M-step raises the bound.** ${\htmlData{tip=31}{\theta^{t+1}}}$ maximises ${\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})$ over ${\htmlData{tip=8}{\theta}}$, so it does at least as well as any other value, ${\htmlData{tip=30}{\theta^t}}$ included:
>
> $$
> {\htmlData{tip=22}{F}}_{{\htmlData{tip=31}{\theta^{t+1}}}}({\htmlData{tip=33}{q^{t+1}}})\geq {\htmlData{tip=22}{F}}_{{\htmlData{tip=30}{\theta^t}}}({\htmlData{tip=33}{q^{t+1}}})
> $$
>
> **(c) The bound stays below ${\htmlData{tip=10}{\ell}}$.** By Jensen's inequality, ${\htmlData{tip=22}{F_\theta(q)}}\leq{\htmlData{tip=10}{\ell}}({\htmlData{tip=8}{\theta}})$ for every ${\htmlData{tip=21}{q}}$ and ${\htmlData{tip=8}{\theta}}$, in particular for ${\htmlData{tip=33}{q^{t+1}}}$ and ${\htmlData{tip=31}{\theta^{t+1}}}$:
>
> $$
> {\htmlData{tip=22}{F}}_{{\htmlData{tip=31}{\theta^{t+1}}}}({\htmlData{tip=33}{q^{t+1}}})\leq{\htmlData{tip=10}{\ell}}({\htmlData{tip=31}{\theta^{t+1}}})
> $$
>
> **Chain them**, (c) then (b) then (a):
>
> $$
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=31}{\theta^{t+1}}})
> \ \overset{\text{(c)}}{\geq}\
> {\htmlData{tip=22}{F}}_{{\htmlData{tip=31}{\theta^{t+1}}}}({\htmlData{tip=33}{q^{t+1}}})
> \ \overset{\text{(b)}}{\geq}\
> {\htmlData{tip=22}{F}}_{{\htmlData{tip=30}{\theta^t}}}({\htmlData{tip=33}{q^{t+1}}})
> \ \overset{\text{(a)}}{=}\
> {\htmlData{tip=10}{\ell}}({\htmlData{tip=30}{\theta^t}})
> $$
>
> $\blacksquare$

**Picture:** at ${\htmlData{tip=30}{\theta^t}}$, the curve ${\htmlData{tip=8}{\theta}}\mapsto {\htmlData{tip=22}{F_\theta}}({\htmlData{tip=33}{q^{t+1}}})$ touches ${\htmlData{tip=10}{\ell}}$ from below. The M-step climbs to the top of that curve. ${\htmlData{tip=10}{\ell}}$ lies above the curve everywhere, so ${\htmlData{tip=10}{\ell}}$ rises at least as much.

**Consequences:**

- ${\htmlData{tip=10}{\ell}}({\htmlData{tip=30}{\theta^t}})$ never decreases. If ${\htmlData{tip=10}{\ell}}$ is bounded above (e.g. a discrete ${\htmlData{tip=1}{\mathbf x}}$, where ${\htmlData{tip=10}{\ell}}\leq0$), the sequence of values converges.
- <abbr data-full="expectation–maximisation">EM</abbr> converges to a stationary point, typically a **local** maximum, not necessarily the global one. For mixtures, the initialisation ${\htmlData{tip=29}{\theta^0}}$ matters (see [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]]).
- For the whole dataset, run the same steps with one ${\htmlData{tip=34}{q_i^{t+1}}}$ per datapoint ([[#Whole Dataset|Whole Dataset]]).

---

<a class="next-note" href="/machine-learning/mixture-models-and-em" data-no-popover="true">Next: Mixture Models and EM →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathbf X$ — Random vector: the data
- <span class="ndef" data-ndef="1"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="2"></span>$\mathbf x_i$ — $i$-th datapoint
- <span class="ndef" data-ndef="3"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="4"></span>$\mathcal D$ — Dataset
- <span class="ndef" data-ndef="5"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="6"></span>$\mathbb P_{\mathbf X}$ — Data distribution
- <span class="ndef" data-ndef="7"></span>$i$ — Index of a datapoint
- <span class="ndef" data-ndef="8"></span>$\theta$ — Model parameters
- <span class="ndef" data-ndef="9"></span>$p_\theta$ — Model density
- <span class="ndef" data-ndef="10"></span>$\ell$ — Log-likelihood
- <span class="ndef" data-ndef="11"></span>$\theta^*$ — Parameters that maximise the likelihood
- <span class="ndef" data-ndef="12"></span>$\mathbf Z$ — The latent variable (the RV)
- <span class="ndef" data-ndef="13"></span>$\mathbf z$ — A value of the latent variable
- <span class="ndef" data-ndef="14"></span>$\mathbf z_i$ — Latent variable of the $i$-th datapoint
- <span class="ndef" data-ndef="15"></span>$M$ — Number of values of a discrete latent, e.g. mixture components
- <span class="ndef" data-ndef="16"></span>$k$ — Dimension of a continuous latent variable, $k<d$
- <span class="ndef" data-ndef="17"></span>$\alpha_j$ — Mixing weight of component $j$ of a Gaussian mixture model (GMM)
- <span class="ndef" data-ndef="19"></span>$\mathcal N$ — Gaussian density
- <span class="ndef" data-ndef="20"></span>$\gamma_{ij}$ — Responsibility of component $j$ for point $i$: the GMM posterior. (Not a skewness or kurtosis.)
- <span class="ndef" data-ndef="21"></span>$q$ — A distribution over the latent variable, used to build the bound
- <span class="ndef" data-ndef="22"></span>$F_\theta(q)$ — Evidence lower bound (ELBO)
- <span class="ndef" data-ndef="23"></span>$\hat\theta$ — Maximiser of the bound over $\theta$
- <span class="ndef" data-ndef="24"></span>$\hat q$ — Maximiser of the bound over $q$
- <span class="ndef" data-ndef="25"></span>$D_{KL}$ — Kullback–Leibler (KL) divergence
- <span class="ndef" data-ndef="26"></span>$q^*$ — The $q$ that makes the bound tight
- <span class="ndef" data-ndef="27"></span>$q_i$ — The $q$ for the $i$-th datapoint
- <span class="ndef" data-ndef="28"></span>$t$ — Iteration counter of expectation–maximisation (EM). (Not the argument of a moment generating function.)
- <span class="ndef" data-ndef="29"></span>$\theta^0$ — Initial parameters of EM
- <span class="ndef" data-ndef="30"></span>$\theta^t$ — Parameters after $t$ EM iterations
- <span class="ndef" data-ndef="31"></span>$\theta^{t+1}$ — Parameters after $t+1$ EM iterations, the output of the M-step
- <span class="ndef" data-ndef="32"></span>$p_{\theta^t}$ — Model density at the current parameters $\theta^t$
- <span class="ndef" data-ndef="33"></span>$q^{t+1}$ — The $q$ computed in the E-step from $\theta^t$: the posterior $p_{\theta^t}(\mathbf z\mid\mathbf x)$
- <span class="ndef" data-ndef="34"></span>$q_i^{t+1}$ — The $q^{t+1}$ for the $i$-th datapoint
- <span class="ndef" data-ndef="35"></span>$Q$ — Expected complete-data log-likelihood, maximised in the M-step
- <span class="ndef" data-ndef="121"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="124"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="125"></span>$\mathbb E$ — Expectation

</div>
