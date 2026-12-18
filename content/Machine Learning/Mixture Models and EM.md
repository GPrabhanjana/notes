---
description: "Latent variable models and Gaussian mixtures: why maximum likelihood is hard, the evidence lower bound, EM and its convergence, EM for GMMs, and K-means as its hard-assignment limit."
modified: 2026-01-15
lastmod: 2026-12-18
tags: [machine-learning]
aliases: [Mixture Models, K-Means, K-Means Clustering, GMM, Gaussian Mixture Model, Mixture Density, Latent Variable Models and EM, EM, ELBO, Expectation-Maximisation, Evidence Lower Bound, Latent Variable Model]
---

## Density Estimation for Mixture Distributions

### Multi-Modal Distributions

A **mode** is a peak of the density: a local maximum, where the derivative vanishes. A **multi-modal** distribution has several peaks. For example, the heights of a population mixing two groups, or images of ten different digits.

**Problem:** multi-modal densities are not well estimated with uni-modal models. A single Gaussian has one peak. Fitted by maximum likelihood estimation (<abbr data-full="maximum likelihood estimation">MLE</abbr>) to two-peaked data, its mean (the sample mean, from [[Density Estimation and MLE#Gaussian Mean|Gaussian Mean]]) lands **between** the peaks, where there is little data.

**Solution:** try a multi-modal model.

### Mixture Density

Suppose ${\htmlData{tip=0}{\mathbf X}}\in{\htmlData{tip=147}{\mathbb R}}^{\htmlData{tip=3}{d}}$. Define a **mixture density**:

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=20}{p_{\theta_j}}}({\htmlData{tip=1}{\mathbf x}})
}
\qquad
0\leq{\htmlData{tip=13}{\alpha_j}}\leq1,\quad\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}=1
$$

- ${\htmlData{tip=20}{p_{\theta_j}}}$: the ${\htmlData{tip=22}{j}}$-th **component**, itself a density function with parameters ${\htmlData{tip=19}{\theta_j}}$.
- ${\htmlData{tip=13}{\alpha_j}}$: its **mixing weight**.
- ${\htmlData{tip=7}{\theta}}=\{{\htmlData{tip=13}{\alpha_j}},{\htmlData{tip=19}{\theta_j}}\}_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}$.

**It is a valid density:**

- Non-negative: a sum of non-negative terms.
- Integrates to 1:

$$
\int {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=144}{d}}{\htmlData{tip=1}{\mathbf x}}=\sum_{\htmlData{tip=22}{j}}{\htmlData{tip=13}{\alpha_j}}\underbrace{\int {\htmlData{tip=20}{p_{\theta_j}}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=144}{d}}{\htmlData{tip=1}{\mathbf x}}}_{=1}=\sum_{\htmlData{tip=22}{j}}{\htmlData{tip=13}{\alpha_j}}=1
$$

The constraints on ${\htmlData{tip=13}{\alpha_j}}$ are exactly what make this work.

### Gaussian Mixture Model (GMM)

Use Gaussian components, ${\htmlData{tip=20}{p_{\theta_j}}}={\htmlData{tip=11}{\mathcal N}}(\,\cdot\,;{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$:

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
}
\qquad
{\htmlData{tip=7}{\theta}}=\{\underbrace{{\htmlData{tip=13}{\alpha_j}}}_{\text{scalars}},\ \underbrace{{\htmlData{tip=14}{\boldsymbol\mu_j}}}_{\text{vectors}},\ \underbrace{{\htmlData{tip=15}{\Sigma_j}}}_{\text{matrices}}\}_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}
$$

**<abbr data-full="Gaussian mixture models">GMMs</abbr> are universal density approximators** for continuous <abbr data-full="random variables">RVs</abbr>: with enough components, a <abbr data-full="Gaussian mixture model">GMM</abbr> can approximate any continuous density arbitrarily well. Intuitively, a smooth density can be built from many narrow Gaussian bumps, like a histogram with smooth bins. (Compare [[Universal Function Approximation]] for functions.)

> **Gaussian mixture models (<abbr data-full="Gaussian mixture models">GMMs</abbr>) are universal density approximators, and the Bayes classifier is optimal. Why do we not stop here?**
> The **curse of dimensionality**: the number of components, and of samples needed to fit them, grows exponentially with ${\htmlData{tip=3}{d}}$. See [[Curse of Dimensionality]].

So far the <abbr data-full="Gaussian mixture model">GMM</abbr> is only a formula for a density. [[#GMM as a Latent Variable Model|GMM as a Latent Variable Model]] gives it a generating mechanism, and that is what makes it trainable.

---

## MLE for Mixtures

**Recall:**

$$
{\htmlData{tip=10}{\theta^*}}=\underset{{\htmlData{tip=7}{\theta}}}{\operatorname{argmax}}\ \sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})
$$

For a <abbr data-full="Gaussian mixture model">GMM</abbr>, ${\htmlData{tip=7}{\theta}}=\{{\htmlData{tip=13}{\alpha_j}},{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}}\}$, ${\htmlData{tip=22}{j}}=1,\ldots,{\htmlData{tip=12}{M}}$ (scalars, vectors and matrices), so

$$
{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})=\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\log\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
$$

### Why No Closed Form

In the Gaussian Mean example, the $\log$ acted directly on an $\exp$ and cancelled it, leaving a quadratic whose gradient is linear in ${\htmlData{tip=7}{\theta}}$. Here the $\log$ acts on a **sum** of exponentials. $\log({\htmlData{tip=41}{a}}+{\htmlData{tip=42}{b}})$ does not split, so the exponentials survive.

**Try anyway: the gradient in ${\htmlData{tip=14}{\boldsymbol\mu_j}}$.** Setting the gradient to zero gives

$$
\boxed{
{\htmlData{tip=14}{\boldsymbol\mu_j}}=\frac{\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}\,{\htmlData{tip=2}{\mathbf x_i}}}{\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}},
\qquad
{\htmlData{tip=30}{\gamma_{ij}}}\triangleq\frac{{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})}{\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=16}{\alpha_l}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=17}{\boldsymbol\mu_l}},{\htmlData{tip=18}{\Sigma_l}})}
}
$$

> [!proof]- Derivation (5 steps)
> **Step 1: one datapoint at a time.** ${\htmlData{tip=9}{\ell}}$ is a sum over ${\htmlData{tip=21}{i}}$, so its gradient is the sum of the gradients of each term. Write the term for point ${\htmlData{tip=21}{i}}$ as $\log {\htmlData{tip=32}{u_i}}$, where
>
> $$
> {\htmlData{tip=32}{u_i}}=\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=16}{\alpha_l}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=17}{\boldsymbol\mu_l}},{\htmlData{tip=18}{\Sigma_l}})
> $$
>
> **Step 2: chain rule through the log.** $\nabla\log {\htmlData{tip=33}{u}}=\frac{1}{{\htmlData{tip=33}{u}}}\nabla {\htmlData{tip=33}{u}}$:
>
> $$
> \nabla_{{\htmlData{tip=14}{\boldsymbol\mu_j}}}\log {\htmlData{tip=32}{u_i}}=\frac{1}{{\htmlData{tip=32}{u_i}}}\nabla_{{\htmlData{tip=14}{\boldsymbol\mu_j}}}{\htmlData{tip=32}{u_i}}
> $$
>
> **Step 3: only one term of the sum depends on ${\htmlData{tip=14}{\boldsymbol\mu_j}}$.** The terms with ${\htmlData{tip=23}{l}}\neq {\htmlData{tip=22}{j}}$ have zero gradient:
>
> $$
> \nabla_{{\htmlData{tip=14}{\boldsymbol\mu_j}}}{\htmlData{tip=32}{u_i}}={\htmlData{tip=13}{\alpha_j}}\,\nabla_{{\htmlData{tip=14}{\boldsymbol\mu_j}}}{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
> $$
>
> **Step 4: gradient of a Gaussian.** $\nabla_{{\htmlData{tip=114}{\boldsymbol\mu}}}{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=114}{\boldsymbol\mu}},{\htmlData{tip=115}{\Sigma}})={\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=114}{\boldsymbol\mu}},{\htmlData{tip=115}{\Sigma}})\,{\htmlData{tip=115}{\Sigma}}^{-1}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=114}{\boldsymbol\mu}})$ ([[Matrix Calculus#Gradient of a Gaussian Density|Gradient of a Gaussian Density]]). Putting Steps 1–4 together:
>
> $$
> \nabla_{{\htmlData{tip=14}{\boldsymbol\mu_j}}}{\htmlData{tip=9}{\ell}}
> =
> \sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}
> \underbrace{\frac{{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})}{{\htmlData{tip=32}{u_i}}}}_{=\,{\htmlData{tip=30}{\gamma_{ij}}}}
> \ {\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})
> $$
>
> **Step 5: set it to zero and solve.** ${\htmlData{tip=15}{\Sigma_j}}^{-1}$ is the same for every ${\htmlData{tip=21}{i}}$, so multiply it away on the left (by ${\htmlData{tip=15}{\Sigma_j}}$):
>
> $$
> \sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})=0
> \implies
> \sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}{\htmlData{tip=2}{\mathbf x_i}}=\Big(\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}\Big){\htmlData{tip=14}{\boldsymbol\mu_j}}
> $$
>
> Divide by $\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}$ to get the boxed form.

This looks like a closed form, a weighted mean, but the weights ${\htmlData{tip=30}{\gamma_{ij}}}$ themselves depend on ${\htmlData{tip=14}{\boldsymbol\mu_j}}$ and on every other parameter. It is an implicit equation that couples all ${\htmlData{tip=12}{M}}$ components. It cannot be solved analytically.

**What ${\htmlData{tip=30}{\gamma_{ij}}}$ means.** ${\htmlData{tip=30}{\gamma_{ij}}}\in[0,1]$ and $\sum_{\htmlData{tip=22}{j}}{\htmlData{tip=30}{\gamma_{ij}}}=1$: it is a **soft assignment** of point ${\htmlData{tip=21}{i}}$ to component ${\htmlData{tip=22}{j}}$, its **responsibility**. If we knew which component generated each point (${\htmlData{tip=30}{\gamma_{ij}}}\in\{0,1\}$), the problem would split into ${\htmlData{tip=12}{M}}$ separate Gaussian maximum likelihood estimates (MLEs), each with a closed form. The missing piece of information is "which component", and that is the idea behind latent variables.

**Further difficulties:**

- **Non-concave:** ${\htmlData{tip=9}{\ell}}$ has many local maxima, and gradient ascent finds one of them, depending on the start.
- **Symmetry:** relabelling the components gives the same density, so every maximum comes in ${\htmlData{tip=12}{M}}!$ equivalent copies.
- **Unbounded:** if a component sits on a datapoint (${\htmlData{tip=14}{\boldsymbol\mu_j}}={\htmlData{tip=2}{\mathbf x_i}}$) and shrinks (${\htmlData{tip=15}{\Sigma_j}}\to0$), then ${\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})\to\infty$ and ${\htmlData{tip=9}{\ell}}\to\infty$. The "global maximum" is degenerate, so in practice we want a good local maximum.

---

## Latent Variable Models

### What a Latent Variable Is

Given

$$
{\htmlData{tip=4}{\mathcal D}}=\{{\htmlData{tip=2}{\mathbf x_1}},{\htmlData{tip=2}{\mathbf x_2}},\ldots,{\htmlData{tip=2}{\mathbf x_N}}\}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=6}{\mathbb P_{\mathbf X}}},
\qquad
{\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=147}{\mathbb R}}^{\htmlData{tip=3}{d}}
$$

introduce another random variable (<abbr data-full="random variable">RV</abbr>) into the system that is **unobserved**: a hidden, or **latent**, <abbr data-full="random variable">RV</abbr>. It is part of the model, but it never appears in the data.

Mathematically, for every ${\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=4}{\mathcal D}}$, define a latent ${\htmlData{tip=26}{\mathbf z_i}}$ with a distribution of its own:

- ${\htmlData{tip=24}{\mathbf Z}}$ can be **discrete**, e.g. ${\htmlData{tip=26}{\mathbf z_i}}\in\{1,\ldots,{\htmlData{tip=12}{M}}\}$, which of ${\htmlData{tip=12}{M}}$ groups ${\htmlData{tip=2}{\mathbf x_i}}$ came from.
- Or **continuous**, e.g. ${\htmlData{tip=26}{\mathbf z_i}}\in{\htmlData{tip=147}{\mathbb R}}^{\htmlData{tip=27}{k}}$ with ${\htmlData{tip=27}{k}}<{\htmlData{tip=3}{d}}$, a compact summary of ${\htmlData{tip=2}{\mathbf x_i}}$.
- ${\htmlData{tip=0}{\mathbf X}}$ and ${\htmlData{tip=24}{\mathbf Z}}$ are assumed to be **correlated** (dependent). Otherwise ${\htmlData{tip=25}{\mathbf z}}$ would say nothing about ${\htmlData{tip=1}{\mathbf x}}$, and adding it would change nothing.
- Each pair $({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=26}{\mathbf z_i}})$ is drawn independently of the other pairs, but only ${\htmlData{tip=2}{\mathbf x_i}}$ is recorded.

**Why add something that is never observed?** Two reasons:

1. **It names the missing information.** For a mixture, "which component produced this point" is exactly what makes maximum likelihood hard ([[#Why No Closed Form|Why No Closed Form]]). Making it a variable lets the model reason about it.
2. **Lower dimension.** High-dimensional data often lie near a lower-dimensional structure. A small ${\htmlData{tip=25}{\mathbf z}}$ that summarises each ${\htmlData{tip=1}{\mathbf x}}$ is the way around the curse of dimensionality.

### The Joint, Prior and Conditional

A latent variable model is specified by the **joint** density of the observed and latent variables, ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})$. It is usually built in **generative order**, the order in which a datapoint would be produced:

1. Draw the latent from its **prior** ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})$.
2. Draw the data from the **conditional** ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})$, given that latent value.

By the definition of conditional density, these two multiply to the joint:

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})
}
$$

Everything else about the model follows from the joint:

| Density | Name | Role |
| --- | --- | --- |
| ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})$ | **Prior** | The latent before any data are seen. |
| ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})$ | **Conditional** | How a latent value generates data. |
| ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ | **Marginal**, or **evidence** | The model's density for what is actually observed. |
| ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ | **Posterior** | Which latent values explain an observed ${\htmlData{tip=1}{\mathbf x}}$. |

### The Marginal

Only ${\htmlData{tip=1}{\mathbf x}}$ is observed, so maximum likelihood must use the density of ${\htmlData{tip=1}{\mathbf x}}$ alone. Get it by marginalising out ${\htmlData{tip=25}{\mathbf z}}$ (law of total probability, [[Probability Tools#Law of Total Probability|Law of Total Probability]]):

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})\ \ \text{if }{\htmlData{tip=24}{\mathbf Z}}\text{ is discrete},
\qquad
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\int {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})\,{\htmlData{tip=144}{d}}{\htmlData{tip=25}{\mathbf z}}\ \ \text{if }{\htmlData{tip=24}{\mathbf Z}}\text{ is continuous}
}
$$

This is the **latent variable model** for the data: a density for ${\htmlData{tip=1}{\mathbf x}}$ defined through a variable that is never seen. ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is also called the **evidence**: how well the model explains the observed data.

### The Posterior

Having observed ${\htmlData{tip=1}{\mathbf x}}$, what does it say about ${\htmlData{tip=25}{\mathbf z}}$? That is the **posterior**, by [[Probability Tools#Bayes' Rule|Bayes' Rule]]:

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})=\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})}=\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})}
}
$$

> [!proof]- Derivation (2 steps)
> **Step 1: factor the joint both ways.** By the definition of conditional density, the joint is the prior times the conditional, and also the marginal times the posterior:
>
> $$
> {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
> $$
>
> **Step 2: divide by ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$.** It is positive at any observed ${\htmlData{tip=1}{\mathbf x}}$.

**Reading it:** the denominator ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the same for every value of ${\htmlData{tip=25}{\mathbf z}}$. So the posterior is the joint ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})$, read as a function of ${\htmlData{tip=25}{\mathbf z}}$ with ${\htmlData{tip=1}{\mathbf x}}$ fixed, rescaled so that it sums (or integrates) to 1 over ${\htmlData{tip=25}{\mathbf z}}$.

**Computing it** needs the marginal in the denominator. For a discrete ${\htmlData{tip=25}{\mathbf z}}$ with few values that is a finite sum, so the posterior can be computed exactly. For a continuous ${\htmlData{tip=25}{\mathbf z}}$ the integral often has no closed form.

### Complete and Incomplete Data

Compare the log-likelihood with and without the latent:

- **Complete data** (if ${\htmlData{tip=25}{\mathbf z}}$ were observed too): $\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})=\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})+\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})$. A **sum of logs**, and each piece is a simple density.
- **Incomplete data** (only ${\htmlData{tip=1}{\mathbf x}}$ observed, the real case): $\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})$. A **log of a sum**, the difficulty met in [[#Why No Closed Form|Why No Closed Form]].

The method below replaces the unknown ${\htmlData{tip=25}{\mathbf z}}$ by an average over its posterior, so that only the easy complete-data log-likelihood has to be maximised.

### GMM as a Latent Variable Model

The Gaussian mixture is a latent variable model with one discrete latent per datapoint.

**Latent:** ${\htmlData{tip=28}{z}}\in\{1,\ldots,{\htmlData{tip=12}{M}}\}$, the component that produced the point. Its prior is a [[Discrete Distributions#Categorical|categorical]] distribution, a discrete distribution on ${\htmlData{tip=12}{M}}$ values with the mixing weights as probabilities:

$$
{\htmlData{tip=28}{z}}\sim\operatorname{Categorical}({\htmlData{tip=13}{\alpha_1}},\ldots,{\htmlData{tip=13}{\alpha_M}}),
\qquad
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=13}{\alpha_j}}
$$

**Conditional:** given the component, the point is Gaussian with that component's mean and covariance:

$$
{\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}\ \sim\ {\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}}),
\qquad
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
$$

**Parameters:**

$$
{\htmlData{tip=7}{\theta}}=\{{\htmlData{tip=13}{\alpha_1}},\ldots,{\htmlData{tip=13}{\alpha_M}},\ {\htmlData{tip=14}{\boldsymbol\mu_1}},\ldots,{\htmlData{tip=14}{\boldsymbol\mu_M}},\ {\htmlData{tip=15}{\Sigma_1}},\ldots,{\htmlData{tip=15}{\Sigma_M}}\},
\qquad
0\leq{\htmlData{tip=13}{\alpha_j}}\leq1,\ \ \sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}=1,\ \ {\htmlData{tip=14}{\boldsymbol\mu_j}}\in{\htmlData{tip=147}{\mathbb R}}^{\htmlData{tip=3}{d}},\ \ {\htmlData{tip=15}{\Sigma_j}}\in{\htmlData{tip=147}{\mathbb R}}^{{\htmlData{tip=3}{d}}\times {\htmlData{tip=3}{d}}}
$$

Each ${\htmlData{tip=15}{\Sigma_j}}$ must be a valid covariance matrix: symmetric, with a positive determinant so that the density exists.

**Generative story:** to produce one point, roll an ${\htmlData{tip=12}{M}}$-sided die whose face ${\htmlData{tip=22}{j}}$ has probability ${\htmlData{tip=13}{\alpha_j}}$, then draw ${\htmlData{tip=1}{\mathbf x}}$ from ${\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$. Only ${\htmlData{tip=1}{\mathbf x}}$ is recorded; the face ${\htmlData{tip=28}{z}}$ is forgotten.

**Joint:** prior times conditional,

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
}
$$

**Marginal:** sum the joint over the ${\htmlData{tip=12}{M}}$ values of ${\htmlData{tip=28}{z}}$:

$$
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})
=
\sum_{\htmlData{tip=28}{{z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=28}{z}})
=
\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})
=
\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
$$

This is exactly the Gaussian mixture model (<abbr data-full="Gaussian mixture model">GMM</abbr>). The latent ${\htmlData{tip=28}{z}}$ is the "which component" information missing in [[#Why No Closed Form|Why No Closed Form]].

**Posterior:** for a datapoint ${\htmlData{tip=2}{\mathbf x_i}}$ with latent ${\htmlData{tip=29}{z_i}}$, Bayes' rule gives the probability that component ${\htmlData{tip=22}{j}}$ produced it:

$$
\boxed{
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=29}{z_i}}={\htmlData{tip=22}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})
=
\frac{{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})}{\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=16}{\alpha_l}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=17}{\boldsymbol\mu_l}},{\htmlData{tip=18}{\Sigma_l}})}
=
{\htmlData{tip=30}{\gamma_{ij}}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: Bayes' rule** (posterior = prior × conditional / evidence):
>
> $$
> {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=29}{z_i}}={\htmlData{tip=22}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})=\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=29}{z_i}}={\htmlData{tip=22}{j}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}}\mid {\htmlData{tip=29}{z_i}}={\htmlData{tip=22}{j}})}{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})}
> $$
>
> **Step 2: the numerator** is the joint: prior ${\htmlData{tip=13}{\alpha_j}}$ times conditional ${\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$.
>
> **Step 3: the denominator** is the marginal computed just above, $\sum_{\htmlData{tip=23}{l}}{\htmlData{tip=16}{\alpha_l}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=17}{\boldsymbol\mu_l}},{\htmlData{tip=18}{\Sigma_l}})$. The summation index is renamed to ${\htmlData{tip=23}{l}}$ so it does not clash with the fixed ${\htmlData{tip=22}{j}}$ in the numerator.

- **It is a distribution over ${\htmlData{tip=22}{j}}$:** each ${\htmlData{tip=30}{\gamma_{ij}}}\geq0$, and summing the numerators over ${\htmlData{tip=22}{j}}$ gives exactly the denominator, so $\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=30}{\gamma_{ij}}}=1$.
- **It is computable:** the denominator is a sum of only ${\htmlData{tip=12}{M}}$ terms.
- **It is the responsibility:** the ${\htmlData{tip=30}{\gamma_{ij}}}$ that appeared in the gradient in [[#Why No Closed Form|Why No Closed Form]] is the posterior over the latent.

**Complete data for a <abbr data-full="Gaussian mixture model">GMM</abbr>:** if ${\htmlData{tip=29}{z_i}}={\htmlData{tip=22}{j}}$ were known, the log-likelihood of the point would be $\log{\htmlData{tip=13}{\alpha_j}}+\log{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$. The log acts on a single Gaussian and cancels its exponential. The data would split into ${\htmlData{tip=12}{M}}$ groups, each fitted by its own Gaussian maximum likelihood estimate.

---

## MLE for Latent Variable Models

For a latent variable model, both the model parameters and a density over the latent variable need to be estimated.

The likelihood function is

$$
{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})=\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})
$$

(Written for one datapoint to keep the notation light. For the whole dataset, see [[#Whole Dataset|Whole Dataset]].) This has the same problem as mixtures: a log of a sum.

**Plan:**

1. Bound ${\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$ from below by something that has only sums of logs.
2. Find the choice that makes the bound tight.
3. Alternate between the two to climb ${\htmlData{tip=9}{\ell}}$: that is expectation–maximisation.

### Evidence Lower Bound (ELBO)

Suppose ${\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})$ is **some** distribution over ${\htmlData{tip=25}{\mathbf z}}$, positive wherever ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})$ is. Then

$$
\boxed{
{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})
=
\log\underset{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}\right]
\ \geq\
\underset{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}\right]
=
{\htmlData{tip=35}{F_\theta(q)}}
\qquad\text{for every }{\htmlData{tip=34}{q}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: multiply each term by $\frac{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}=1$.** This changes nothing:
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})=\log\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})=\log\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\,\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}
> $$
>
> **Step 2: read the sum as an expectation.** ${\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})$ is a distribution over ${\htmlData{tip=25}{\mathbf z}}$, so a sum of ${\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})$ times a function of ${\htmlData{tip=25}{\mathbf z}}$ is the expectation of that function under ${\htmlData{tip=34}{q}}$:
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})=\log\underset{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}\right]
> $$
>
> **Step 3: Jensen's inequality.** $\log$ is concave, so the log of an average is at least the average of the logs, $\log{\htmlData{tip=148}{\mathbb E}}[\,\cdot\,]\geq{\htmlData{tip=148}{\mathbb E}}[\log\,\cdot\,]$:
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})\geq\underset{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}\right]=\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}
> $$
>
> This is [[Probability Tools#Lower Bound on the Log of a Sum|Lower Bound on the Log of a Sum]] with the joint ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})$ as the terms being summed.

**${\htmlData{tip=35}{F_\theta(q)}}$ is computable**, because it has "sum of logs" type terms. The log now acts on the joint directly, and the joint splits into prior times conditional:

$$
{\htmlData{tip=35}{F_\theta(q)}}=\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\Big[\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}})+\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=25}{\mathbf z}})-\log {\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\Big]
$$

Each piece is the log of a simple density. For a <abbr data-full="Gaussian mixture model">GMM</abbr> it is $\log{\htmlData{tip=13}{\alpha_j}}+\log{\htmlData{tip=11}{\mathcal N}}$, where the log cancels the exponential as in Gaussian Mean.

**Name:** ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the **evidence**, so ${\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})=\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the log-likelihood, or log-evidence. ${\htmlData{tip=35}{F_\theta(q)}}$ is a lower bound on it: the **evidence lower bound (<abbr data-full="evidence lower bound">ELBO</abbr>)**.

### New Optimisation Problem

$$
\begin{aligned}
{\htmlData{tip=10}{\theta^*}}&=\underset{{\htmlData{tip=7}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})
&&\text{original}\\
{\htmlData{tip=36}{\hat\theta}},{\htmlData{tip=37}{\hat q}}&=\underset{{\htmlData{tip=7}{\theta}},\,{\htmlData{tip=34}{q}}}{\operatorname{argmax}}\ {\htmlData{tip=35}{F_\theta(q)}}
&&\text{modified}
\end{aligned}
$$

The modified problem has two arguments, ${\htmlData{tip=7}{\theta}}$ and ${\htmlData{tip=34}{q}}$, but only sums of logs. Since ${\htmlData{tip=35}{F_\theta(q)}}\leq{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$ everywhere, pushing the bound up also pushes ${\htmlData{tip=9}{\ell}}$ up, as long as the bound is close to ${\htmlData{tip=9}{\ell}}$.

**Question:** what choice of ${\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})$ would make the <abbr data-full="evidence lower bound">ELBO</abbr> tight?

### The ELBO Gap is a KL Divergence

Consider ${\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})-{\htmlData{tip=35}{F_\theta(q)}}$.

> [!proof]- Derivation (4 steps)
> **Step 1: write out ${\htmlData{tip=35}{F}}$.**
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})-{\htmlData{tip=35}{F_\theta(q)}}=\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}
> $$
>
> **Step 2: factor the joint** as ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$:
>
> $$
> =\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}
> $$
>
> **Step 3: split the log.**
>
> $$
> =\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}
> $$
>
> **Step 4: the first two terms cancel.** $\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ does not depend on ${\htmlData{tip=25}{\mathbf z}}$, and $\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})=1$, so $\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$. Flipping the fraction flips the sign of the log:
>
> $$
> =-\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}
> =\sum_{{\htmlData{tip=25}{\mathbf z}}}{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\log\frac{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}
> ={\htmlData{tip=38}{D_{KL}}}\big({\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\,\Vert\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})\big)
> $$

$$
\boxed{
{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})={\htmlData{tip=35}{F_\theta(q)}}+{\htmlData{tip=38}{D_{KL}}}\big({\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})\,\Vert\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})\big)
}
$$

**Consequences:**

- ${\htmlData{tip=38}{D_{KL}}}\geq0$ ([[Entropy and KL Divergence#Non-Negative|Non-Negative]]), so ${\htmlData{tip=9}{\ell}}\geq {\htmlData{tip=35}{F}}$. This is a second proof of the <abbr data-full="evidence lower bound">ELBO</abbr>, without Jensen.
- For fixed ${\htmlData{tip=7}{\theta}}$, ${\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$ does not depend on ${\htmlData{tip=34}{q}}$. So maximising ${\htmlData{tip=35}{F_\theta(q)}}$ over ${\htmlData{tip=34}{q}}$ is the same as minimising the Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence, and the <abbr data-full="Kullback–Leibler">KL</abbr> divergence is 0 if and only if (<abbr data-full="if and only if">iff</abbr>) the two distributions are equal:

$$
\boxed{
{\htmlData{tip=39}{q^*}}({\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
}
\qquad\implies\qquad
{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})-{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=39}{q^*}})=0
$$

$\max_{\htmlData{tip=34}{q}}{\htmlData{tip=35}{F_\theta(q)}}={\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$ by construction: with the posterior as ${\htmlData{tip=34}{q}}$, the bound is tight.

**So the bound is made tight by computing the posterior** ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ from [[#The Posterior|The Posterior]]. If it is computable (e.g. a <abbr data-full="Gaussian mixture model">GMM</abbr>, where it is the responsibilities ${\htmlData{tip=30}{\gamma_{ij}}}$), use it. Else, optimise ${\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})$ over a tractable family (**variational inference**). Note the direction: the gap is ${\htmlData{tip=38}{D_{KL}}}({\htmlData{tip=34}{q}}\Vert {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}}))$, the **reverse** <abbr data-full="Kullback–Leibler">KL</abbr>, so the fitted ${\htmlData{tip=34}{q}}$ tends to lock onto one mode of the posterior ([[Entropy and KL Divergence#Forward vs Reverse KL|Forward vs Reverse KL]]).

### Whole Dataset

The datapoints are independent, so the log-likelihood of the dataset is a sum of one term per point. Bound each term with its own ${\htmlData{tip=40}{q_i}}({\htmlData{tip=25}{\mathbf z}})$, since the posterior differs from point to point:

$$
{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})
=
\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})
\geq
\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=40}{q_i}})
=
\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\underset{{\htmlData{tip=40}{q_i}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=40}{q_i}}({\htmlData{tip=25}{\mathbf z}})}\right]
$$

The gap is the sum of the per-point gaps, $\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=38}{D_{KL}}}\big({\htmlData{tip=40}{q_i}}({\htmlData{tip=25}{\mathbf z}})\,\Vert\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=2}{\mathbf x_i}})\big)$. Each is $\geq0$, so the total is 0 <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=40}{q_i}}({\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=2}{\mathbf x_i}})$ for every ${\htmlData{tip=21}{i}}$.

So everything above can be worked out **for a single datapoint** and then summed over ${\htmlData{tip=21}{i}}=1,\ldots,{\htmlData{tip=5}{N}}$.

---

## Expectation–Maximisation (EM)

### Two Values of θ

Recall

$$
{\htmlData{tip=35}{F_\theta(q)}}=\underset{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})}\right],
\qquad
\text{optimal }{\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
$$

${\htmlData{tip=35}{F_\theta(q)}}$ has two inputs, and they need not use the same parameters. **${\htmlData{tip=34}{q}}({\htmlData{tip=25}{\mathbf z}})$ and ${\htmlData{tip=35}{F_\theta(q)}}$ can be evaluated at different values of ${\htmlData{tip=7}{\theta}}$:**

- Build ${\htmlData{tip=34}{q}}$ from the current parameters ${\htmlData{tip=45}{\theta^t}}$: ${\htmlData{tip=48}{q^{t+1}}}({\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$. Once computed, ${\htmlData{tip=48}{q^{t+1}}}$ is a fixed distribution (for a discrete ${\htmlData{tip=25}{\mathbf z}}$, a fixed list of numbers).
- Leave the ${\htmlData{tip=7}{\theta}}$ inside ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})$ **free**. Then ${\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})$ is a function of ${\htmlData{tip=7}{\theta}}$ alone.

Two facts about this function of ${\htmlData{tip=7}{\theta}}$:

1. **At ${\htmlData{tip=7}{\theta}}={\htmlData{tip=45}{\theta^t}}$ it equals ${\htmlData{tip=9}{\ell}}$.** ${\htmlData{tip=48}{q^{t+1}}}$ is the posterior at ${\htmlData{tip=45}{\theta^t}}$, so the <abbr data-full="Kullback–Leibler">KL</abbr> gap there is 0: ${\htmlData{tip=35}{F}}_{{\htmlData{tip=45}{\theta^t}}}({\htmlData{tip=48}{q^{t+1}}})={\htmlData{tip=9}{\ell}}({\htmlData{tip=45}{\theta^t}})$.
2. **Everywhere else it is below ${\htmlData{tip=9}{\ell}}$.** The <abbr data-full="evidence lower bound">ELBO</abbr> holds for every ${\htmlData{tip=34}{q}}$: ${\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})\leq{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$ for all ${\htmlData{tip=7}{\theta}}$.

So ${\htmlData{tip=7}{\theta}}\mapsto {\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})$ is a curve that lies below ${\htmlData{tip=9}{\ell}}$ and touches it at ${\htmlData{tip=45}{\theta^t}}$. Raising this curve raises ${\htmlData{tip=9}{\ell}}$.

**Superscripts:** ${\htmlData{tip=45}{\theta^t}}$ is the parameters after ${\htmlData{tip=43}{t}}$ iterations. ${\htmlData{tip=48}{q^{t+1}}}$ is built from ${\htmlData{tip=45}{\theta^t}}$ and is used to find ${\htmlData{tip=46}{\theta^{t+1}}}$.

### The Algorithm

An iterative algorithm for optimising ${\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$: alternately make the bound tight (choose ${\htmlData{tip=34}{q}}$), then push the bound up (choose ${\htmlData{tip=7}{\theta}}$).

**Initialise** ${\htmlData{tip=44}{\theta^0}}$.

**For** ${\htmlData{tip=43}{t}}=0,1,2,\ldots$ until convergence, do:

1. **Expectation step (E-step):**
	- Compute the posterior at the current parameters, ${\htmlData{tip=48}{q^{t+1}}}({\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$.
	- Form the bound as a function of ${\htmlData{tip=7}{\theta}}$:

$$
{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})=\underset{{\htmlData{tip=48}{q^{t+1}}}({\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})}{{\htmlData{tip=48}{q^{t+1}}}({\htmlData{tip=25}{\mathbf z}})}\right]
$$

2. **Maximisation step (M-step):**

$$
{\htmlData{tip=46}{\theta^{t+1}}}=\underset{{\htmlData{tip=7}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})
$$

**End for.** Stop when ${\htmlData{tip=9}{\ell}}({\htmlData{tip=45}{\theta^t}})$, or ${\htmlData{tip=45}{\theta^t}}$ itself, stops changing.

The E-step is named after the expectation that defines ${\htmlData{tip=35}{F}}$. The M-step is named after the argmax.

**Simplifying the M-step:** split the log of the ratio into two expectations:

$$
{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})
=
\underset{{\htmlData{tip=48}{q^{t+1}}}}{{\htmlData{tip=148}{\mathbb E}}}\big[\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})\big]
-
\underbrace{\underset{{\htmlData{tip=48}{q^{t+1}}}}{{\htmlData{tip=148}{\mathbb E}}}\big[\log {\htmlData{tip=48}{q^{t+1}}}({\htmlData{tip=25}{\mathbf z}})\big]}_{\text{no }{\htmlData{tip=7}{\theta}}}
$$

The second term is built from ${\htmlData{tip=48}{q^{t+1}}}$ alone, which is fixed. It shifts every value of the objective equally, so it does not move the argmax:

$$
\boxed{
{\htmlData{tip=46}{\theta^{t+1}}}=\underset{{\htmlData{tip=7}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=50}{Q}}({\htmlData{tip=7}{\theta}}),
\qquad
{\htmlData{tip=50}{Q}}({\htmlData{tip=7}{\theta}})=\underset{{\htmlData{tip=48}{q^{t+1}}}}{{\htmlData{tip=148}{\mathbb E}}}\big[\log {\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=25}{\mathbf z}})\big]
}
$$

${\htmlData{tip=50}{Q}}$ is the **expected complete-data log-likelihood**: the complete-data log-likelihood from [[#Complete and Incomplete Data|Complete and Incomplete Data]], averaged over the posterior in place of the unseen ${\htmlData{tip=25}{\mathbf z}}$. The log acts on the joint, with no sum inside, so this usually has a closed form. For a <abbr data-full="Gaussian mixture model">GMM</abbr>, the responsibilities are frozen at ${\htmlData{tip=45}{\theta^t}}$, and the coupled equation from [[#Why No Closed Form|Why No Closed Form]] becomes a plain weighted mean.

**Coordinate ascent view:** the E-step maximises ${\htmlData{tip=35}{F}}$ over ${\htmlData{tip=34}{q}}$ with ${\htmlData{tip=7}{\theta}}$ fixed (that is [[#The ELBO Gap is a KL Divergence|The ELBO Gap is a KL Divergence]]). The M-step maximises ${\htmlData{tip=35}{F}}$ over ${\htmlData{tip=7}{\theta}}$ with ${\htmlData{tip=34}{q}}$ fixed.

### EM Guarantees Monotone Improvement

**Claim:** with expectation–maximisation (<abbr data-full="expectation–maximisation">EM</abbr>), the likelihood never decreases.

$$
\boxed{{\htmlData{tip=9}{\ell}}({\htmlData{tip=46}{\theta^{t+1}}})\geq{\htmlData{tip=9}{\ell}}({\htmlData{tip=45}{\theta^t}})}
$$

> [!proof]- Proof (3 facts)
> **(a) The E-step makes the bound tight at ${\htmlData{tip=45}{\theta^t}}$.** ${\htmlData{tip=48}{q^{t+1}}}({\htmlData{tip=25}{\mathbf z}})={\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=25}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ is the posterior at ${\htmlData{tip=45}{\theta^t}}$, so the <abbr data-full="Kullback–Leibler">KL</abbr> gap at ${\htmlData{tip=45}{\theta^t}}$ is 0:
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=45}{\theta^t}})={\htmlData{tip=35}{F}}_{{\htmlData{tip=45}{\theta^t}}}({\htmlData{tip=48}{q^{t+1}}})
> $$
>
> **(b) The M-step raises the bound.** ${\htmlData{tip=46}{\theta^{t+1}}}$ maximises ${\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})$ over ${\htmlData{tip=7}{\theta}}$, so it does at least as well as any other value, ${\htmlData{tip=45}{\theta^t}}$ included:
>
> $$
> {\htmlData{tip=35}{F}}_{{\htmlData{tip=46}{\theta^{t+1}}}}({\htmlData{tip=48}{q^{t+1}}})\geq {\htmlData{tip=35}{F}}_{{\htmlData{tip=45}{\theta^t}}}({\htmlData{tip=48}{q^{t+1}}})
> $$
>
> **(c) The bound stays below ${\htmlData{tip=9}{\ell}}$.** By Jensen's inequality, ${\htmlData{tip=35}{F_\theta(q)}}\leq{\htmlData{tip=9}{\ell}}({\htmlData{tip=7}{\theta}})$ for every ${\htmlData{tip=34}{q}}$ and ${\htmlData{tip=7}{\theta}}$, in particular for ${\htmlData{tip=48}{q^{t+1}}}$ and ${\htmlData{tip=46}{\theta^{t+1}}}$:
>
> $$
> {\htmlData{tip=35}{F}}_{{\htmlData{tip=46}{\theta^{t+1}}}}({\htmlData{tip=48}{q^{t+1}}})\leq{\htmlData{tip=9}{\ell}}({\htmlData{tip=46}{\theta^{t+1}}})
> $$
>
> **Chain them**, (c) then (b) then (a):
>
> $$
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=46}{\theta^{t+1}}})
> \ \overset{\text{(c)}}{\geq}\
> {\htmlData{tip=35}{F}}_{{\htmlData{tip=46}{\theta^{t+1}}}}({\htmlData{tip=48}{q^{t+1}}})
> \ \overset{\text{(b)}}{\geq}\
> {\htmlData{tip=35}{F}}_{{\htmlData{tip=45}{\theta^t}}}({\htmlData{tip=48}{q^{t+1}}})
> \ \overset{\text{(a)}}{=}\
> {\htmlData{tip=9}{\ell}}({\htmlData{tip=45}{\theta^t}})
> $$
>
> $\blacksquare$

**Picture:** at ${\htmlData{tip=45}{\theta^t}}$, the curve ${\htmlData{tip=7}{\theta}}\mapsto {\htmlData{tip=35}{F_\theta}}({\htmlData{tip=48}{q^{t+1}}})$ touches ${\htmlData{tip=9}{\ell}}$ from below. The M-step climbs to the top of that curve. ${\htmlData{tip=9}{\ell}}$ lies above the curve everywhere, so ${\htmlData{tip=9}{\ell}}$ rises at least as much.

**Consequences:**

- ${\htmlData{tip=9}{\ell}}({\htmlData{tip=45}{\theta^t}})$ never decreases. If ${\htmlData{tip=9}{\ell}}$ is bounded above (e.g. a discrete ${\htmlData{tip=1}{\mathbf x}}$, where ${\htmlData{tip=9}{\ell}}\leq0$), the sequence of values converges.
- <abbr data-full="expectation–maximisation">EM</abbr> converges to a stationary point, typically a **local** maximum, not necessarily the global one. For mixtures, the initialisation ${\htmlData{tip=44}{\theta^0}}$ matters (see [[#Why No Closed Form|Why No Closed Form]]).
- For the whole dataset, run the same steps with one ${\htmlData{tip=49}{q_i^{t+1}}}$ per datapoint ([[#Whole Dataset|Whole Dataset]]).

---

## EM for Gaussian Mixture Models

Now run the algorithm on the Gaussian mixture. Every step turns out to have a closed form.

**One datapoint at a time.** The derivation is written for a **single datapoint** ${\htmlData{tip=2}{\mathbf x_i}}$ with its latent ${\htmlData{tip=29}{z_i}}$. The log-likelihood and the bound are sums over datapoints ([[#Whole Dataset|Whole Dataset]]), so in principle each quantity is then **summed over all datapoints** ${\htmlData{tip=21}{i}}=1,\ldots,{\htmlData{tip=5}{N}}$. That sum is taken in [[#The Bound for the Whole Dataset|The Bound for the Whole Dataset]], just before the M-step.

### The Model

From [[#GMM as a Latent Variable Model|GMM as a Latent Variable Model]]:

$$
{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{\htmlData{tip=28}{{z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=28}{z}})=\sum_{\htmlData{tip=28}{{z}}}{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=28}{z}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=28}{z}})=\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
$$

with ${\htmlData{tip=28}{z}}\sim\operatorname{Categorical}({\htmlData{tip=13}{\alpha_1}},\ldots,{\htmlData{tip=13}{\alpha_M}})$, ${\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}\sim{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$, and ${\htmlData{tip=7}{\theta}}=\{{\htmlData{tip=13}{\alpha_j}},{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}}\}_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}$. Start from some initial ${\htmlData{tip=44}{\theta^0}}$; at iteration ${\htmlData{tip=43}{t}}$ the current parameters are ${\htmlData{tip=45}{\theta^t}}=\{{\htmlData{tip=52}{\alpha_j^t}},{\htmlData{tip=53}{\boldsymbol\mu_j^t}},{\htmlData{tip=54}{\Sigma_j^t}}\}_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}$.

### E-Step: Compute the Posterior

**Compute the posterior** of the latent at the current parameters ${\htmlData{tip=45}{\theta^t}}$. For point ${\htmlData{tip=21}{i}}$, ${\htmlData{tip=49}{q_i^{t+1}}}({\htmlData{tip=28}{z}})={\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}\mid{\htmlData{tip=2}{\mathbf x_i}})$, and by Bayes' rule:

$$
\boxed{
{\htmlData{tip=49}{q_i^{t+1}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})
=
{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})
=
\frac{{\htmlData{tip=52}{\alpha_j^t}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=53}{\boldsymbol\mu_j^t}},{\htmlData{tip=54}{\Sigma_j^t}})}{\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=55}{\alpha_l^t}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=56}{\boldsymbol\mu_l^t}},{\htmlData{tip=57}{\Sigma_l^t}})}
\triangleq
{\htmlData{tip=51}{\gamma_{ij}^t}}
}
\tag{1}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: Bayes' rule at ${\htmlData{tip=45}{\theta^t}}$.**
>
> $$
> {\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})=\frac{{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=2}{\mathbf x_i}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})\,{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})}{{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=2}{\mathbf x_i}})}
> $$
>
> **Step 2: the numerator.** The conditional is ${\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=53}{\boldsymbol\mu_j^t}},{\htmlData{tip=54}{\Sigma_j^t}})$ and the prior is ${\htmlData{tip=52}{\alpha_j^t}}$.
>
> **Step 3: the denominator.** By the law of total probability it is the numerator summed over every component, $\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=2}{\mathbf x_i}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=23}{l}})\,{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}={\htmlData{tip=23}{l}})=\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=55}{\alpha_l^t}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=56}{\boldsymbol\mu_l^t}},{\htmlData{tip=57}{\Sigma_l^t}})$. The index is renamed to ${\htmlData{tip=23}{l}}$ so it does not clash with the fixed ${\htmlData{tip=22}{j}}$.

- Everything on the right uses ${\htmlData{tip=45}{\theta^t}}$, which is known, so each ${\htmlData{tip=51}{\gamma_{ij}^t}}$ is a **number**.
- For each point there are ${\htmlData{tip=12}{M}}$ of them, one per component, and they sum to 1 over ${\htmlData{tip=22}{j}}$.
- These are the responsibilities from [[#Why No Closed Form|Why No Closed Form]], now evaluated at fixed parameters, so they are no longer circular.

Write

$$
{\htmlData{tip=31}{N_j}}=\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}
$$

the **effective number of points** assigned to component ${\htmlData{tip=22}{j}}$. Each point's responsibilities sum to 1, so $\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=31}{N_j}}=\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=51}{\gamma_{ij}^t}}=\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}1={\htmlData{tip=5}{N}}$.

### E-Step: The Bound as a Sum

**Form the bound** for point ${\htmlData{tip=21}{i}}$, with ${\htmlData{tip=49}{q_i^{t+1}}}$ fixed by (1) and ${\htmlData{tip=7}{\theta}}$ free:

$$
\boxed{
{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=49}{q_i^{t+1}}})
=
\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\log\frac{{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})}{{\htmlData{tip=51}{\gamma_{ij}^t}}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: the definition.** The bound with ${\htmlData{tip=49}{q_i^{t+1}}}$ from (1):
>
> $$
> {\htmlData{tip=35}{F_\theta}}({\htmlData{tip=49}{q_i^{t+1}}})
> =
> \underset{{\htmlData{tip=28}{z}}\sim {\htmlData{tip=49}{q_i^{t+1}}}}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=28}{z}})}{{\htmlData{tip=49}{q_i^{t+1}}}({\htmlData{tip=28}{z}})}\right]
> =
> \underset{{\htmlData{tip=28}{z}}\sim {\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}\mid{\htmlData{tip=2}{\mathbf x_i}})}{{\htmlData{tip=148}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=28}{z}})}{{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}\mid{\htmlData{tip=2}{\mathbf x_i}})}\right]
> $$
>
> **Step 2: the expectation becomes a sum.** ${\htmlData{tip=28}{z}}$ is discrete, taking the values $1,\ldots,{\htmlData{tip=12}{M}}$ with probabilities ${\htmlData{tip=49}{q_i^{t+1}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=51}{\gamma_{ij}^t}}$. The expectation of a function of a discrete variable is the sum of the function's values, each weighted by its probability ([[Probability Tools#Expectation|Expectation]]). So substitute each value ${\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}$ into the bracket, multiply by ${\htmlData{tip=51}{\gamma_{ij}^t}}$, and add:
>
> $$
> {\htmlData{tip=35}{F_\theta}}({\htmlData{tip=49}{q_i^{t+1}}})
> =
> \sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})\,\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})}{{\htmlData{tip=47}{p_{\theta^t}}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})}
> =
> \sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\log\frac{{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})}{{\htmlData{tip=51}{\gamma_{ij}^t}}}
> $$
>
> **Step 3: the joint.** Prior times conditional, now at the free ${\htmlData{tip=7}{\theta}}$: ${\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=8}{p_\theta}}({\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})\,{\htmlData{tip=8}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}}\mid {\htmlData{tip=28}{z}}={\htmlData{tip=22}{j}})={\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$. Substituting gives the boxed form.

The two sets of parameters are visible: ${\htmlData{tip=51}{\gamma_{ij}^t}}$, outside the log and in its denominator, is built from ${\htmlData{tip=45}{\theta^t}}$ and is a fixed number. The ${\htmlData{tip=13}{\alpha_j}},{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}}$ inside the log are the free ${\htmlData{tip=7}{\theta}}$ the M-step will choose.

**Split the log** into the pieces that contain ${\htmlData{tip=7}{\theta}}$ and the piece that does not:

$$
{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=49}{q_i^{t+1}}})
=
\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\Big[\log{\htmlData{tip=13}{\alpha_j}}+\log{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})\Big]
\ \underbrace{-\ \sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\log{\htmlData{tip=51}{\gamma_{ij}^t}}}_{\text{no }{\htmlData{tip=7}{\theta}}}
$$

since the log of a product is the sum of the logs, and dividing subtracts a log. The last term contains only the fixed numbers ${\htmlData{tip=51}{\gamma_{ij}^t}}$, so it does not move the argmax. This is the general step from [[#The Algorithm|The Algorithm]]: the bound minus a constant is ${\htmlData{tip=50}{Q}}$.

**Expand the Gaussian log-density.** With

$$
{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})=(2{\htmlData{tip=146}{\pi}})^{-{\htmlData{tip=3}{d}}/2}\,|{\htmlData{tip=15}{\Sigma_j}}|^{-1/2}\exp\Big(-\tfrac12({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})\Big)
$$

the log turns the product into a sum and cancels the exponential:

$$
\log{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})
=
-\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=146}{\pi}}-\frac12\log|{\htmlData{tip=15}{\Sigma_j}}|-\frac12({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})
$$

No exponential is left. Each term is a simple function of one component's parameters.

### The Bound for the Whole Dataset

Sum over all datapoints, dropping the terms with no ${\htmlData{tip=7}{\theta}}$:

$$
\boxed{
{\htmlData{tip=50}{Q}}({\htmlData{tip=7}{\theta}})
=
\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\Big[\log{\htmlData{tip=13}{\alpha_j}}-\frac12\log|{\htmlData{tip=15}{\Sigma_j}}|-\frac12({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})\Big]
}
$$

This is $\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=35}{F_\theta}}({\htmlData{tip=49}{q_i^{t+1}}})$ minus a constant. Besides $\sum_{\htmlData{tip=22}{j}}{\htmlData{tip=51}{\gamma_{ij}^t}}\log{\htmlData{tip=51}{\gamma_{ij}^t}}$, the constant includes $-\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=146}{\pi}}$, which is multiplied by $\sum_{\htmlData{tip=22}{j}}{\htmlData{tip=51}{\gamma_{ij}^t}}=1$ for every point.

**It separates.** Swap the order of the sums so that each component's terms are together:

$$
{\htmlData{tip=50}{Q}}({\htmlData{tip=7}{\theta}})
=
\underbrace{\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=31}{N_j}}\log{\htmlData{tip=13}{\alpha_j}}}_{\text{weights only}}
+
\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}\underbrace{\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\Big[-\frac12\log|{\htmlData{tip=15}{\Sigma_j}}|-\frac12({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})\Big]}_{\text{component }{\htmlData{tip=22}{j}}\text{ only}}
$$

The weights appear only in the first sum. The mean and covariance of component ${\htmlData{tip=22}{j}}$ appear only in its own term. So each can be maximised separately, and there is no log of a sum anywhere.

### M-Step: Update for the Means

Differentiate with respect to ${\htmlData{tip=14}{\boldsymbol\mu_j}}$, first for one datapoint ${\htmlData{tip=2}{\mathbf x_i}}$, then summed over all of them:

$$
\boxed{
{\htmlData{tip=59}{\boldsymbol\mu_j^{t+1}}}=\frac{1}{{\htmlData{tip=31}{N_j}}}\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=2}{\mathbf x_i}}
}
$$

> [!proof]- Derivation (5 steps)
> **Step 1: one datapoint; keep only the terms with ${\htmlData{tip=14}{\boldsymbol\mu_j}}$.** In the sum over components for point ${\htmlData{tip=21}{i}}$, only the ${\htmlData{tip=22}{j}}$-th term contains ${\htmlData{tip=14}{\boldsymbol\mu_j}}$, and within it only the quadratic. Everything else has zero gradient:
>
> $$
> -\frac12\,{\htmlData{tip=51}{\gamma_{ij}^t}}\,({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})
> $$
>
> **Step 2: expand the quadratic.** Multiply out the brackets. ${\htmlData{tip=15}{\Sigma_j}}^{-1}$ is symmetric, so the two cross terms are equal: ${\htmlData{tip=2}{\mathbf x_i}}^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=14}{\boldsymbol\mu_j}}$ is a number, so it equals its own transpose ${\htmlData{tip=14}{\boldsymbol\mu_j}}^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=2}{\mathbf x_i}}$. Hence
>
> $$
> ({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})
> =
> {\htmlData{tip=2}{\mathbf x_i}}^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=2}{\mathbf x_i}}-2{\htmlData{tip=14}{\boldsymbol\mu_j}}^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=2}{\mathbf x_i}}+{\htmlData{tip=14}{\boldsymbol\mu_j}}^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=14}{\boldsymbol\mu_j}}
> $$
>
> **Step 3: differentiate term by term** ([[Matrix Calculus#Linear Function|Linear Function]], [[Matrix Calculus#Quadratic Form|Quadratic Form]]). The first term has no ${\htmlData{tip=14}{\boldsymbol\mu_j}}$, so its gradient is $\mathbf 0$. The linear term gives $-2{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=2}{\mathbf x_i}}$. The quadratic term gives $2{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=14}{\boldsymbol\mu_j}}$, using symmetry. Together, $-2{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})$ ([[Matrix Calculus#Mahalanobis Distance|Mahalanobis Distance]]). Multiplying by $-\frac12{\htmlData{tip=51}{\gamma_{ij}^t}}$, the gradient of point ${\htmlData{tip=21}{i}}$'s term is
>
> $$
> {\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})
> $$
>
> On its own, a single point would set this to zero at ${\htmlData{tip=14}{\boldsymbol\mu_j}}={\htmlData{tip=2}{\mathbf x_i}}$: the mean would sit on that one point. The rest of the data enter through the sum.
>
> **Step 4: sum over all datapoints.** The gradient of a sum is the sum of the gradients, and ${\htmlData{tip=15}{\Sigma_j}}^{-1}$ is the same for every ${\htmlData{tip=21}{i}}$:
>
> $$
> \nabla_{{\htmlData{tip=14}{\boldsymbol\mu_j}}}{\htmlData{tip=50}{Q}}=\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=15}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})={\htmlData{tip=15}{\Sigma_j}}^{-1}\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})
> $$
>
> **Step 5: set to zero.** ${\htmlData{tip=15}{\Sigma_j}}^{-1}$ is invertible, so multiply by ${\htmlData{tip=15}{\Sigma_j}}$ on the left; the sum itself must be zero:
>
> $$
> \sum_{\htmlData{tip=21}{i}}{\htmlData{tip=51}{\gamma_{ij}^t}}{\htmlData{tip=2}{\mathbf x_i}}-\Big(\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=51}{\gamma_{ij}^t}}\Big){\htmlData{tip=14}{\boldsymbol\mu_j}}=\mathbf 0
> \implies
> {\htmlData{tip=14}{\boldsymbol\mu_j}}=\frac{\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=51}{\gamma_{ij}^t}}{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=31}{N_j}}}
> $$
>
> It is a maximum: the term is a negative multiple of a quadratic with positive definite ${\htmlData{tip=15}{\Sigma_j}}^{-1}$, so it is concave in ${\htmlData{tip=14}{\boldsymbol\mu_j}}$.

This is the same equation as in [[#Why No Closed Form|Why No Closed Form]], except that now the ${\htmlData{tip=30}{\gamma}}$'s are frozen at ${\htmlData{tip=45}{\theta^t}}$, so it really is a closed form: a **weighted sample mean**.

### M-Step: Update for the Weights

$$
\boxed{
{\htmlData{tip=58}{\alpha_j^{t+1}}}=\frac{{\htmlData{tip=31}{N_j}}}{{\htmlData{tip=5}{N}}}
}
$$

> [!proof]- Derivation (4 steps)
> **Step 1: keep only the terms with ${\htmlData{tip=129}{\alpha}}$.** From the separated form of ${\htmlData{tip=50}{Q}}$, with the constraint that the weights are probabilities:
>
> $$
> \max_{{\htmlData{tip=13}{\alpha_1}},\ldots,{\htmlData{tip=13}{\alpha_M}}}\ \sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=31}{N_j}}\log{\htmlData{tip=13}{\alpha_j}}
> \qquad\text{subject to}\qquad\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}=1
> $$
>
> The constraint is needed: without it, each $\log{\htmlData{tip=13}{\alpha_j}}$ grows without bound as ${\htmlData{tip=13}{\alpha_j}}$ grows.
>
> **Step 2: Lagrange multiplier.** This has the same form as [[Lagrange Multipliers#Worked Example: Probabilities from Counts|probabilities from counts]], with counts ${\htmlData{tip=31}{N_j}}$. Add ${\htmlData{tip=64}{\lambda}}$ times the constraint and set the derivative in ${\htmlData{tip=13}{\alpha_j}}$ to zero:
>
> $$
> \frac{\partial}{\partial{\htmlData{tip=13}{\alpha_j}}}\Big[\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=31}{N_l}}\log{\htmlData{tip=16}{\alpha_l}}+{\htmlData{tip=64}{\lambda}}\Big(\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=16}{\alpha_l}}-1\Big)\Big]
> =
> \frac{{\htmlData{tip=31}{N_j}}}{{\htmlData{tip=13}{\alpha_j}}}+{\htmlData{tip=64}{\lambda}}=0
> \implies
> {\htmlData{tip=13}{\alpha_j}}=-\frac{{\htmlData{tip=31}{N_j}}}{{\htmlData{tip=64}{\lambda}}}
> $$
>
> **Step 3: find ${\htmlData{tip=64}{\lambda}}$ from the constraint.** Sum over ${\htmlData{tip=22}{j}}$, using $\sum_{\htmlData{tip=22}{j}}{\htmlData{tip=31}{N_j}}={\htmlData{tip=5}{N}}$ from the E-step:
>
> $$
> 1=\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=13}{\alpha_j}}=-\frac{1}{{\htmlData{tip=64}{\lambda}}}\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=31}{N_j}}=-\frac{{\htmlData{tip=5}{N}}}{{\htmlData{tip=64}{\lambda}}}
> \implies
> {\htmlData{tip=64}{\lambda}}=-{\htmlData{tip=5}{N}}
> \implies
> {\htmlData{tip=13}{\alpha_j}}=\frac{{\htmlData{tip=31}{N_j}}}{{\htmlData{tip=5}{N}}}
> $$
>
> **Step 4: check.** ${\htmlData{tip=31}{N_j}}\geq0$, so $0\leq{\htmlData{tip=13}{\alpha_j}}\leq1$ holds automatically. Each ${\htmlData{tip=31}{N_j}}\log{\htmlData{tip=13}{\alpha_j}}$ is concave in ${\htmlData{tip=13}{\alpha_j}}$, so this is a maximum.

The new weight is the **fraction of the points** that component ${\htmlData{tip=22}{j}}$ is responsible for.

### M-Step: Update for the Covariances

$$
\boxed{
{\htmlData{tip=60}{\Sigma_j^{t+1}}}=\frac{1}{{\htmlData{tip=31}{N_j}}}\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=59}{\boldsymbol\mu_j^{t+1}}})({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=59}{\boldsymbol\mu_j^{t+1}}})^{\htmlData{tip=143}{T}}
}
$$

> [!proof]- Derivation (5 steps)
> Maximise over the precision ${\htmlData{tip=65}{\Lambda_j}}={\htmlData{tip=15}{\Sigma_j}}^{-1}$, then invert. Write ${\htmlData{tip=67}{\mathbf r_i}}={\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}}$.
>
> **Step 1: keep only the terms with ${\htmlData{tip=15}{\Sigma_j}}$.** From component ${\htmlData{tip=22}{j}}$'s term of the separated ${\htmlData{tip=50}{Q}}$:
>
> $$
> \sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\Big[-\frac12\log|{\htmlData{tip=15}{\Sigma_j}}|-\frac12{\htmlData{tip=67}{\mathbf r_i}}^{\htmlData{tip=143}{T}}{\htmlData{tip=15}{\Sigma_j}}^{-1}{\htmlData{tip=67}{\mathbf r_i}}\Big]
> $$
>
> **Step 2: rewrite with the precision.** The determinant of an inverse is the inverse of the determinant, $|{\htmlData{tip=15}{\Sigma_j}}|=1/|{\htmlData{tip=65}{\Lambda_j}}|$, so $-\frac12\log|{\htmlData{tip=15}{\Sigma_j}}|=\frac12\log|{\htmlData{tip=65}{\Lambda_j}}|$. Summing ${\htmlData{tip=51}{\gamma_{ij}^t}}$ over ${\htmlData{tip=21}{i}}$ in the first term gives ${\htmlData{tip=31}{N_j}}$:
>
> $$
> \frac{{\htmlData{tip=31}{N_j}}}{2}\log|{\htmlData{tip=65}{\Lambda_j}}|-\frac12\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=67}{\mathbf r_i}}^{\htmlData{tip=143}{T}}{\htmlData{tip=65}{\Lambda_j}}{\htmlData{tip=67}{\mathbf r_i}}
> $$
>
> Each ${\htmlData{tip=15}{\Sigma_j}}$ matches exactly one ${\htmlData{tip=65}{\Lambda_j}}$, so maximising over either gives the same answer.
>
> **Step 3: gradient with respect to the matrix ${\htmlData{tip=65}{\Lambda_j}}$.** Two identities ([[Matrix Calculus#Log-Determinant|Log-Determinant]], [[Matrix Calculus#Quadratic Form in the Matrix|Quadratic Form in the Matrix]]): $\nabla_{\htmlData{tip=66}{\Lambda}}\log|{\htmlData{tip=66}{\Lambda}}|={\htmlData{tip=66}{\Lambda}}^{-1}$ (for symmetric ${\htmlData{tip=66}{\Lambda}}$) and $\nabla_{\htmlData{tip=66}{\Lambda}}({\htmlData{tip=68}{\mathbf r}}^{\htmlData{tip=143}{T}}{\htmlData{tip=66}{\Lambda}}{\htmlData{tip=68}{\mathbf r}})={\htmlData{tip=68}{\mathbf r}}{\htmlData{tip=68}{\mathbf r}}^{\htmlData{tip=143}{T}}$. So
>
> $$
> \nabla_{{\htmlData{tip=65}{\Lambda_j}}}{\htmlData{tip=50}{Q}}=\frac{{\htmlData{tip=31}{N_j}}}{2}{\htmlData{tip=65}{\Lambda_j}}^{-1}-\frac12\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=67}{\mathbf r_i}}{\htmlData{tip=67}{\mathbf r_i}}^{\htmlData{tip=143}{T}}
> $$
>
> **Step 4: set to zero.** Multiply by 2 and use ${\htmlData{tip=65}{\Lambda_j}}^{-1}={\htmlData{tip=15}{\Sigma_j}}$:
>
> $$
> {\htmlData{tip=31}{N_j}}{\htmlData{tip=15}{\Sigma_j}}=\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=67}{\mathbf r_i}}{\htmlData{tip=67}{\mathbf r_i}}^{\htmlData{tip=143}{T}}
> \implies
> {\htmlData{tip=15}{\Sigma_j}}=\frac{1}{{\htmlData{tip=31}{N_j}}}\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=67}{\mathbf r_i}}{\htmlData{tip=67}{\mathbf r_i}}^{\htmlData{tip=143}{T}}
> $$
>
> **Step 5: which mean?** The mean update did not involve ${\htmlData{tip=15}{\Sigma_j}}$ (${\htmlData{tip=15}{\Sigma_j}}^{-1}$ was multiplied away in its Step 5), so solve for the mean first and evaluate ${\htmlData{tip=67}{\mathbf r_i}}$ at the new mean ${\htmlData{tip=59}{\boldsymbol\mu_j^{t+1}}}$.

The new covariance is a **weighted sample covariance** around the new mean.

### EM for GMMs: Summary

**Initialise** ${\htmlData{tip=44}{\theta^0}}=\{{\htmlData{tip=61}{\alpha_j^0}},{\htmlData{tip=62}{\boldsymbol\mu_j^0}},{\htmlData{tip=63}{\Sigma_j^0}}\}_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}$. **For** ${\htmlData{tip=43}{t}}=0,1,2,\ldots$ until ${\htmlData{tip=9}{\ell}}$ stops increasing:

1. **E-step:** compute every ${\htmlData{tip=51}{\gamma_{ij}^t}}$ by (1), and ${\htmlData{tip=31}{N_j}}=\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=51}{\gamma_{ij}^t}}$.
2. **M-step:** compute ${\htmlData{tip=58}{\alpha_j^{t+1}}}$, ${\htmlData{tip=59}{\boldsymbol\mu_j^{t+1}}}$, then ${\htmlData{tip=60}{\Sigma_j^{t+1}}}$, by the updates below.

| Step                 | Update                                                                                      | Reading                           |
| -------------------- | ------------------------------------------------------------------------------------------- | --------------------------------- |
| E                    | ${\htmlData{tip=30}{\gamma_{ij}}}\propto{\htmlData{tip=13}{\alpha_j}}\,{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=15}{\Sigma_j}})$, normalised over ${\htmlData{tip=22}{j}}$ | soft assignment of points         |
| M: weights           | ${\htmlData{tip=13}{\alpha_j}}={\htmlData{tip=31}{N_j}}/{\htmlData{tip=5}{N}}$                                                                            | fraction of points in component ${\htmlData{tip=22}{j}}$ |
| M: means             | ${\htmlData{tip=14}{\boldsymbol\mu_j}}=\frac1{{\htmlData{tip=31}{N_j}}}\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}{\htmlData{tip=2}{\mathbf x_i}}$                                  | weighted sample mean              |
| M: covariances       | ${\htmlData{tip=15}{\Sigma_j}}=\frac1{{\htmlData{tip=31}{N_j}}}\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}})^{\htmlData{tip=143}{T}}$ | weighted sample covariance        |

Each M-step update is the ordinary single-Gaussian <abbr data-full="maximum likelihood estimation">MLE</abbr> (frequency, sample mean, sample covariance), with every point counted fractionally by its responsibility. With hard 0/1 responsibilities it would be exactly ${\htmlData{tip=12}{M}}$ separate Gaussian fits. By [[#EM Guarantees Monotone Improvement|EM Guarantees Monotone Improvement]], each pass can only raise the log-likelihood.

---

## K-Means as a Limit of EM

**K-means** clustering (here with ${\htmlData{tip=12}{M}}$ clusters) repeats two steps until nothing changes:

1. **Assign:** put each point in the cluster ${\htmlData{tip=77}{\mathcal C_j}}$ of its nearest mean.
2. **Update:** move each mean to the average of its cluster, ${\htmlData{tip=14}{\boldsymbol\mu_j}}=\frac{1}{{\htmlData{tip=78}{\lvert\mathcal C_j\rvert}}}\sum_{{\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=77}{\mathcal C_j}}}{\htmlData{tip=2}{\mathbf x_i}}$.

**Claim:** this is <abbr data-full="expectation–maximisation">EM</abbr> for a <abbr data-full="Gaussian mixture model">GMM</abbr> whose components all have the same spherical covariance ${\htmlData{tip=15}{\Sigma_j}}={\htmlData{tip=69}{\sigma^2}}{\htmlData{tip=70}{I_d}}$, with ${\htmlData{tip=69}{\sigma^2}}$ fixed (not learned) and taken to $0$.

### Responsibilities Become Hard Assignments

Write ${\htmlData{tip=71}{\delta_{ij}}}=\lVert{\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}}\rVert^2$, and let ${\htmlData{tip=73}{j_i^*}}$ be the component with the smallest ${\htmlData{tip=71}{\delta_{ij}}}$ (assume no ties). Then

$$
\boxed{
{\htmlData{tip=30}{\gamma_{ij}}}=\frac{{\htmlData{tip=13}{\alpha_j}}\exp\!\big(-\frac{{\htmlData{tip=71}{\delta_{ij}}}}{2{\htmlData{tip=69}{\sigma^2}}}\big)}{\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=16}{\alpha_l}}\exp\!\big(-\frac{{\htmlData{tip=72}{\delta_{il}}}}{2{\htmlData{tip=69}{\sigma^2}}}\big)}
\ \xrightarrow{\ {\htmlData{tip=69}{\sigma^2}}\to0\ }\
\begin{cases}1 & {\htmlData{tip=22}{j}}={\htmlData{tip=73}{j_i^*}}\\ 0 & {\htmlData{tip=22}{j}}\neq {\htmlData{tip=73}{j_i^*}}\end{cases}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: the spherical Gaussian.** With ${\htmlData{tip=15}{\Sigma_j}}={\htmlData{tip=69}{\sigma^2}}{\htmlData{tip=70}{I_d}}$, $\lvert{\htmlData{tip=15}{\Sigma_j}}\rvert=({\htmlData{tip=69}{\sigma^2}})^{\htmlData{tip=3}{d}}$ and ${\htmlData{tip=15}{\Sigma_j}}^{-1}=\frac{1}{{\htmlData{tip=69}{\sigma^2}}}{\htmlData{tip=70}{I_d}}$, so
>
> $$
> {\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=14}{\boldsymbol\mu_j}},{\htmlData{tip=69}{\sigma^2}}{\htmlData{tip=70}{I_d}})=(2{\htmlData{tip=146}{\pi}}{\htmlData{tip=69}{\sigma^2}})^{-{\htmlData{tip=3}{d}}/2}\exp\!\Big(-\frac{{\htmlData{tip=71}{\delta_{ij}}}}{2{\htmlData{tip=69}{\sigma^2}}}\Big)
> $$
>
> The factor $(2{\htmlData{tip=146}{\pi}}{\htmlData{tip=69}{\sigma^2}})^{-{\htmlData{tip=3}{d}}/2}$ is the same for every component, so it cancels between the numerator and the denominator of ${\htmlData{tip=30}{\gamma_{ij}}}$ (1). This gives the first form above.
>
> **Step 2: divide by the largest term.** Divide the numerator and the denominator by $\exp\!\big(-\frac{{\htmlData{tip=74}{\delta_{ij_i^*}}}}{2{\htmlData{tip=69}{\sigma^2}}}\big)$:
>
> $$
> {\htmlData{tip=30}{\gamma_{ij}}}=\frac{{\htmlData{tip=13}{\alpha_j}}\exp\!\big(-\frac{{\htmlData{tip=71}{\delta_{ij}}}-{\htmlData{tip=74}{\delta_{ij_i^*}}}}{2{\htmlData{tip=69}{\sigma^2}}}\big)}{\sum_{{\htmlData{tip=23}{l}}=1}^{\htmlData{tip=12}{{M}}}{\htmlData{tip=16}{\alpha_l}}\exp\!\big(-\frac{{\htmlData{tip=72}{\delta_{il}}}-{\htmlData{tip=74}{\delta_{ij_i^*}}}}{2{\htmlData{tip=69}{\sigma^2}}}\big)}
> $$
>
> **Step 3: let ${\htmlData{tip=69}{\sigma^2}}\to0$.** For ${\htmlData{tip=23}{l}}\neq {\htmlData{tip=73}{j_i^*}}$, ${\htmlData{tip=72}{\delta_{il}}}-{\htmlData{tip=74}{\delta_{ij_i^*}}}>0$, so the exponent tends to $-\infty$ and the term to $0$. For ${\htmlData{tip=23}{l}}={\htmlData{tip=73}{j_i^*}}$ the exponent is $0$ and the term is ${\htmlData{tip=75}{\alpha_{j_i^*}}}$. The denominator tends to ${\htmlData{tip=75}{\alpha_{j_i^*}}}$, so ${\htmlData{tip=30}{\gamma}}_{{\htmlData{tip=21}{i}}{\htmlData{tip=73}{j_i^*}}}\to1$ and every other ${\htmlData{tip=30}{\gamma_{ij}}}\to0$. The weights cancel, provided each ${\htmlData{tip=13}{\alpha_j}}>0$.

The nearest component takes the whole point: the **E-step becomes the assign step.** As ${\htmlData{tip=69}{\sigma^2}}$ shrinks, each Gaussian's tail decays faster, and the nearest one dominates every sum.

### The M-Step Becomes the Update Step

With ${\htmlData{tip=30}{\gamma_{ij}}}\in\{0,1\}$, ${\htmlData{tip=31}{N_j}}=\sum_{\htmlData{tip=21}{i}}{\htmlData{tip=30}{\gamma_{ij}}}={\htmlData{tip=78}{\lvert\mathcal C_j\rvert}}$, and the mean update of [[#M-Step: Update for the Means|M-Step: Update for the Means]] becomes

$$
{\htmlData{tip=59}{\boldsymbol\mu_j^{t+1}}}=\frac{1}{{\htmlData{tip=31}{N_j}}}\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=51}{\gamma_{ij}^t}}\,{\htmlData{tip=2}{\mathbf x_i}}=\frac{1}{{\htmlData{tip=78}{\lvert\mathcal C_j\rvert}}}\sum_{{\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=77}{\mathcal C_j}}}{\htmlData{tip=2}{\mathbf x_i}}
$$

the K-means update. The covariances are fixed at ${\htmlData{tip=69}{\sigma^2}}{\htmlData{tip=70}{I_d}}$ and are not updated; the weights no longer affect the assignments.

### What K-Means Minimises

With hard assignments, the bound <abbr data-full="expectation–maximisation">EM</abbr> maximises is the complete-data log-likelihood. Up to a constant ${\htmlData{tip=80}{c}}$ that does not involve the means,

$$
\sum_{{\htmlData{tip=21}{i}}=1}^{\htmlData{tip=5}{{N}}}\log{\htmlData{tip=11}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=76}{\boldsymbol\mu_{j_i^*}}},{\htmlData{tip=69}{\sigma^2}}{\htmlData{tip=70}{I_d}})=-\frac{1}{2{\htmlData{tip=69}{\sigma^2}}}\,{\htmlData{tip=79}{W}}+{\htmlData{tip=80}{c}},
\qquad
\boxed{
{\htmlData{tip=79}{W}}=\sum_{{\htmlData{tip=22}{j}}=1}^{\htmlData{tip=12}{{M}}}\sum_{{\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=77}{\mathcal C_j}}}\lVert{\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=14}{\boldsymbol\mu_j}}\rVert^2
}
$$

So maximising it means minimising ${\htmlData{tip=79}{W}}$, the **within-cluster sum of squares**. Each step can only lower ${\htmlData{tip=79}{W}}$: the assign step picks the nearest mean for each point, and the update step picks the point minimising each cluster's squared distances, its average. Like <abbr data-full="expectation–maximisation">EM</abbr>, K-means converges to a local minimum that depends on the initial means.

| | <abbr data-full="expectation–maximisation">EM</abbr> for a <abbr data-full="Gaussian mixture model">GMM</abbr> | K-means |
| --- | --- | --- |
| Assignment | soft, ${\htmlData{tip=30}{\gamma_{ij}}}\in[0,1]$ | hard, ${\htmlData{tip=30}{\gamma_{ij}}}\in\{0,1\}$ |
| Cluster shape | any covariance ${\htmlData{tip=15}{\Sigma_j}}$ | spheres, equal size |
| Learns | ${\htmlData{tip=13}{\alpha_j}}$, ${\htmlData{tip=14}{\boldsymbol\mu_j}}$, ${\htmlData{tip=15}{\Sigma_j}}$ | ${\htmlData{tip=14}{\boldsymbol\mu_j}}$ only |

---

<a class="next-note" href="/machine-learning/bayesian-estimation-and-map" data-no-popover="true">Next: Bayesian Estimation and MAP →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathbf X$ — Random vector: the data
- <span class="ndef" data-ndef="1"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="2"></span>$\mathbf x_i$ — $i$-th datapoint
- <span class="ndef" data-ndef="3"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="4"></span>$\mathcal D$ — Dataset
- <span class="ndef" data-ndef="5"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="6"></span>$\mathbb P_{\mathbf X}$ — Data distribution
- <span class="ndef" data-ndef="7"></span>$\theta$ — Model parameters
- <span class="ndef" data-ndef="8"></span>$p_\theta$ — Model density
- <span class="ndef" data-ndef="9"></span>$\ell$ — Log-likelihood
- <span class="ndef" data-ndef="10"></span>$\theta^*$ — Parameters that maximise the likelihood
- <span class="ndef" data-ndef="11"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="12"></span>$M$ — Number of mixture components
- <span class="ndef" data-ndef="13"></span>$\alpha_j$ — Mixing weight of component $j$. (In the probability notes $\alpha$ is a shape parameter.)
- <span class="ndef" data-ndef="14"></span>$\boldsymbol\mu_j$ — Mean of component $j$
- <span class="ndef" data-ndef="15"></span>$\Sigma_j$ — Covariance of component $j$
- <span class="ndef" data-ndef="16"></span>$\alpha_l$ — Mixing weight of component $l$
- <span class="ndef" data-ndef="17"></span>$\boldsymbol\mu_l$ — Mean of component $l$
- <span class="ndef" data-ndef="18"></span>$\Sigma_l$ — Covariance of component $l$
- <span class="ndef" data-ndef="19"></span>$\theta_j$ — Parameters of the $j$-th component
- <span class="ndef" data-ndef="20"></span>$p_{\theta_j}$ — Density of the $j$-th component
- <span class="ndef" data-ndef="21"></span>$i$ — Index of a data point
- <span class="ndef" data-ndef="22"></span>$j$ — Index of a mixture component
- <span class="ndef" data-ndef="23"></span>$l$ — A second index over components, in sums such as $\sum_l\alpha_l$
- <span class="ndef" data-ndef="24"></span>$\mathbf Z$ — A general latent variable (the RV)
- <span class="ndef" data-ndef="25"></span>$\mathbf z$ — A value of the latent variable
- <span class="ndef" data-ndef="26"></span>$\mathbf z_i$ — Latent variable of the $i$-th datapoint
- <span class="ndef" data-ndef="27"></span>$k$ — Dimension of a continuous latent variable, $k<d$. (Not a class index.)
- <span class="ndef" data-ndef="28"></span>$z$ — Latent variable of a GMM: which component produced the point, $p_\theta(z=j)=\alpha_j$
- <span class="ndef" data-ndef="29"></span>$z_i$ — Component that produced $\mathbf x_i$
- <span class="ndef" data-ndef="30"></span>$\gamma_{ij}$ — Responsibility of component $j$ for point $i$, $p_\theta(z=j\mid\mathbf x_i)$. (Not a skewness or kurtosis.)
- <span class="ndef" data-ndef="31"></span>$N_j$ — Effective number of points in component $j$, $\sum_i\gamma_{ij}^t$
- <span class="ndef" data-ndef="32"></span>$u_i$ — The mixture density at $\mathbf x_i$, $\sum_l\alpha_l\,\mathcal N(\mathbf x_i;\boldsymbol\mu_l,\Sigma_l)$
- <span class="ndef" data-ndef="33"></span>$u$ — A positive function, in $\nabla\log u=\nabla u/u$
- <span class="ndef" data-ndef="34"></span>$q$ — A distribution over the latent variable, used to build the bound
- <span class="ndef" data-ndef="35"></span>$F_\theta(q)$ — Evidence lower bound (ELBO)
- <span class="ndef" data-ndef="36"></span>$\hat\theta$ — Maximiser of the bound over $\theta$
- <span class="ndef" data-ndef="37"></span>$\hat q$ — Maximiser of the bound over $q$
- <span class="ndef" data-ndef="38"></span>$D_{KL}$ — Kullback–Leibler (KL) divergence
- <span class="ndef" data-ndef="39"></span>$q^*$ — The $q$ that makes the bound tight
- <span class="ndef" data-ndef="40"></span>$q_i$ — The $q$ for the $i$-th data point
- <span class="ndef" data-ndef="41"></span>$a$ — A positive number in $\log(a+b)$
- <span class="ndef" data-ndef="42"></span>$b$ — A positive number in $\log(a+b)$
- <span class="ndef" data-ndef="43"></span>$t$ — Iteration counter of expectation–maximisation (EM). (Not the argument of a moment generating function.)
- <span class="ndef" data-ndef="44"></span>$\theta^0$ — Initial parameters of EM
- <span class="ndef" data-ndef="45"></span>$\theta^t$ — Parameters after $t$ EM iterations
- <span class="ndef" data-ndef="46"></span>$\theta^{t+1}$ — Parameters after $t+1$ EM iterations, the output of the M-step
- <span class="ndef" data-ndef="47"></span>$p_{\theta^t}$ — Model density at the current parameters $\theta^t$
- <span class="ndef" data-ndef="48"></span>$q^{t+1}$ — The $q$ computed in the E-step from $\theta^t$: the posterior $p_{\theta^t}(\mathbf z\mid\mathbf x)$
- <span class="ndef" data-ndef="49"></span>$q_i^{t+1}$ — The $q^{t+1}$ for the $i$-th point, $p_{\theta^t}(z\mid\mathbf x_i)$
- <span class="ndef" data-ndef="50"></span>$Q$ — Expected complete-data log-likelihood, maximised in the M-step
- <span class="ndef" data-ndef="51"></span>$\gamma_{ij}^t$ — Responsibility computed from $\theta^t$
- <span class="ndef" data-ndef="52"></span>$\alpha_j^t$ — Mixing weight of component $j$ after $t$ iterations
- <span class="ndef" data-ndef="53"></span>$\boldsymbol\mu_j^t$ — Mean of component $j$ after $t$ iterations
- <span class="ndef" data-ndef="54"></span>$\Sigma_j^t$ — Covariance of component $j$ after $t$ iterations
- <span class="ndef" data-ndef="55"></span>$\alpha_l^t$ — Mixing weight of component $l$ after $t$ iterations
- <span class="ndef" data-ndef="56"></span>$\boldsymbol\mu_l^t$ — Mean of component $l$ after $t$ iterations
- <span class="ndef" data-ndef="57"></span>$\Sigma_l^t$ — Covariance of component $l$ after $t$ iterations
- <span class="ndef" data-ndef="58"></span>$\alpha_j^{t+1}$ — Updated mixing weight of component $j$
- <span class="ndef" data-ndef="59"></span>$\boldsymbol\mu_j^{t+1}$ — Updated mean of component $j$
- <span class="ndef" data-ndef="60"></span>$\Sigma_j^{t+1}$ — Updated covariance of component $j$
- <span class="ndef" data-ndef="61"></span>$\alpha_j^0$ — Initial mixing weight of component $j$
- <span class="ndef" data-ndef="62"></span>$\boldsymbol\mu_j^0$ — Initial mean of component $j$
- <span class="ndef" data-ndef="63"></span>$\Sigma_j^0$ — Initial covariance of component $j$
- <span class="ndef" data-ndef="64"></span>$\lambda$ — Lagrange multiplier for $\sum_j\alpha_j=1$
- <span class="ndef" data-ndef="65"></span>$\Lambda_j$ — Precision matrix $\Sigma_j^{-1}$ of the $j$-th component
- <span class="ndef" data-ndef="66"></span>$\Lambda$ — A symmetric matrix being differentiated
- <span class="ndef" data-ndef="67"></span>$\mathbf r_i$ — Offset $\mathbf x_i-\boldsymbol\mu_j$
- <span class="ndef" data-ndef="68"></span>$\mathbf r$ — A fixed vector
- <span class="ndef" data-ndef="69"></span>$\sigma^2$ — Shared variance of every component in the K-means limit, $\Sigma_j=\sigma^2I_d$
- <span class="ndef" data-ndef="70"></span>$I_d$ — $d\times d$ identity matrix
- <span class="ndef" data-ndef="71"></span>$\delta_{ij}$ — Squared distance $\lVert\mathbf x_i-\boldsymbol\mu_j\rVert^2$ from point $i$ to mean $j$
- <span class="ndef" data-ndef="72"></span>$\delta_{il}$ — Squared distance from point $i$ to mean $l$
- <span class="ndef" data-ndef="73"></span>$j_i^*$ — The component whose mean is nearest to $\mathbf x_i$
- <span class="ndef" data-ndef="74"></span>$\delta_{ij_i^*}$ — Squared distance from point $i$ to its nearest mean
- <span class="ndef" data-ndef="75"></span>$\alpha_{j_i^*}$ — Mixing weight of the component nearest to $\mathbf x_i$
- <span class="ndef" data-ndef="76"></span>$\boldsymbol\mu_{j_i^*}$ — Mean nearest to $\mathbf x_i$
- <span class="ndef" data-ndef="77"></span>$\mathcal C_j$ — Cluster $j$: the points whose nearest mean is $\boldsymbol\mu_j$
- <span class="ndef" data-ndef="78"></span>$\lvert\mathcal C_j\rvert$ — Number of points in cluster $j$
- <span class="ndef" data-ndef="79"></span>$W$ — Within-cluster sum of squares, the K-means objective
- <span class="ndef" data-ndef="80"></span>$c$ — A constant that does not depend on the means
- <span class="ndef" data-ndef="114"></span>$\boldsymbol\mu$ — Mean vector of a Gaussian model
- <span class="ndef" data-ndef="115"></span>$\Sigma$ — Covariance matrix of a Gaussian model
- <span class="ndef" data-ndef="129"></span>$\alpha$ — First shape parameter of the Beta prior. (Not a mixing weight $\alpha_j$.)
- <span class="ndef" data-ndef="143"></span>$T$ — Transpose
- <span class="ndef" data-ndef="144"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="146"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="147"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="148"></span>$\mathbb E$ — Expectation

</div>
