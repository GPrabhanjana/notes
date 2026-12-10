---
description: "Mixture models and latent variables: why maximum likelihood is hard for mixtures, the EM algorithm, and EM for Gaussian mixture models."
modified: 2026-01-15
tags: [machine-learning]
aliases: [Mixture Models, GMM, Gaussian Mixture Model, Mixture Density, Latent Variable Models and EM, EM, ELBO, Expectation-Maximisation, Evidence Lower Bound, Latent Variable Model]
---

## Density Estimation for Mixture Distributions

### Multi-Modal Distributions

A **mode** is a peak of the density: a local maximum, where the derivative vanishes. A **multi-modal** distribution has several peaks. For example, the heights of a population mixing two groups, or images of ten different digits.

**Problem:** multi-modal densities are not well estimated with uni-modal models. A single Gaussian has one peak. Fitted by maximum likelihood estimation (<abbr data-full="maximum likelihood estimation">MLE</abbr>) to two-peaked data, its mean (the sample mean, from [[Density Estimation and MLE#Gaussian Mean|Gaussian Mean]]) lands **between** the peaks, where there is little data.

**Solution:** try a multi-modal model.

### Mixture Density

Suppose ${\htmlData{tip=0}{\mathbf X}}\in{\htmlData{tip=96}{\mathbb R}}^{\htmlData{tip=3}{d}}$. Define a **mixture density**:

$$
\boxed{
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=31}{p_{\theta_j}}}({\htmlData{tip=1}{\mathbf x}})
}
\qquad
0\leq{\htmlData{tip=12}{\alpha_j}}\leq1,\quad\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_j}}=1
$$

- ${\htmlData{tip=31}{p_{\theta_j}}}$: the ${\htmlData{tip=28}{j}}$-th **component**, itself a density function with parameters ${\htmlData{tip=30}{\theta_j}}$.
- ${\htmlData{tip=12}{\alpha_j}}$: its **mixing weight**.
- ${\htmlData{tip=6}{\theta}}=\{{\htmlData{tip=12}{\alpha_j}},{\htmlData{tip=30}{\theta_j}}\}_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}$.

**It is a valid density:**

- Non-negative: a sum of non-negative terms.
- Integrates to 1:

$$
\int {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=93}{d}}{\htmlData{tip=1}{\mathbf x}}=\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=12}{\alpha_j}}\underbrace{\int {\htmlData{tip=31}{p_{\theta_j}}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=93}{d}}{\htmlData{tip=1}{\mathbf x}}}_{=1}=\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=12}{\alpha_j}}=1
$$

The constraints on ${\htmlData{tip=12}{\alpha_j}}$ are exactly what make this work.

**Generative story:** pick component ${\htmlData{tip=28}{j}}$ with probability ${\htmlData{tip=12}{\alpha_j}}$, then sample from ${\htmlData{tip=31}{p_{\theta_j}}}$. This is made precise in [[Mixture Models and EM#GMM as a Latent Variable Model|GMM as a Latent Variable Model]].

### Gaussian Mixture Model (GMM)

Use Gaussian components, ${\htmlData{tip=31}{p_{\theta_j}}}={\htmlData{tip=10}{\mathcal N}}(\,\cdot\,;{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})$:

$$
\boxed{
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})
}
\qquad
{\htmlData{tip=6}{\theta}}=\{\underbrace{{\htmlData{tip=12}{\alpha_j}}}_{\text{scalars}},\ \underbrace{{\htmlData{tip=13}{\boldsymbol\mu_j}}}_{\text{vectors}},\ \underbrace{{\htmlData{tip=14}{\Sigma_j}}}_{\text{matrices}}\}_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}
$$

**<abbr data-full="Gaussian mixture models">GMMs</abbr> are universal density approximators** for continuous <abbr data-full="random variables">RVs</abbr>: with enough components, a <abbr data-full="Gaussian mixture model">GMM</abbr> can approximate any continuous density arbitrarily well. Intuitively, a smooth density can be built from many narrow Gaussian bumps, like a histogram with smooth bins. (Compare [[Universal Function Approximation]] for functions.)

> **Gaussian mixture models (<abbr data-full="Gaussian mixture models">GMMs</abbr>) are universal density approximators, and the Bayes classifier is optimal. Why do we not stop here?**
> The **curse of dimensionality**: the number of components, and of samples needed to fit them, grows exponentially with ${\htmlData{tip=3}{d}}$. See [[Curse of Dimensionality]].

---

## MLE for Mixtures

**Recall:**

$$
{\htmlData{tip=9}{\theta^*}}=\underset{{\htmlData{tip=6}{\theta}}}{\operatorname{argmax}}\ \sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})
$$

For a <abbr data-full="Gaussian mixture model">GMM</abbr>, ${\htmlData{tip=6}{\theta}}=\{{\htmlData{tip=12}{\alpha_j}},{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}}\}$, ${\htmlData{tip=28}{j}}=1,\ldots,{\htmlData{tip=11}{M}}$ (scalars, vectors and matrices), so

$$
{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})=\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}\log\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})
$$

### Why No Closed Form

In the Gaussian Mean example, the $\log$ acted directly on an $\exp$ and cancelled it, leaving a quadratic whose gradient is linear in ${\htmlData{tip=6}{\theta}}$. Here the $\log$ acts on a **sum** of exponentials. $\log({\htmlData{tip=45}{a}}+{\htmlData{tip=46}{b}})$ does not split, so the exponentials survive.

**Try anyway: the gradient in ${\htmlData{tip=13}{\boldsymbol\mu_j}}$.** Setting the gradient to zero gives

$$
\boxed{
{\htmlData{tip=13}{\boldsymbol\mu_j}}=\frac{\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}\,{\htmlData{tip=2}{\mathbf x_i}}}{\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}},
\qquad
{\htmlData{tip=16}{\gamma_{ij}}}\triangleq\frac{{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})}{\sum_{{\htmlData{tip=29}{l}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_l}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_l}},{\htmlData{tip=14}{\Sigma_l}})}
}
$$

> [!proof]- Derivation (5 steps)
> **Step 1: one datapoint at a time.** ${\htmlData{tip=8}{\ell}}$ is a sum over ${\htmlData{tip=27}{i}}$, so its gradient is the sum of the gradients of each term. Write the term for point ${\htmlData{tip=27}{i}}$ as $\log {\htmlData{tip=33}{u_i}}$, where
>
> $$
> {\htmlData{tip=33}{u_i}}=\sum_{{\htmlData{tip=29}{l}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_l}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_l}},{\htmlData{tip=14}{\Sigma_l}})
> $$
>
> **Step 2: chain rule through the log.** $\nabla\log {\htmlData{tip=34}{u}}=\frac{1}{{\htmlData{tip=34}{u}}}\nabla {\htmlData{tip=34}{u}}$:
>
> $$
> \nabla_{{\htmlData{tip=13}{\boldsymbol\mu_j}}}\log {\htmlData{tip=33}{u_i}}=\frac{1}{{\htmlData{tip=33}{u_i}}}\nabla_{{\htmlData{tip=13}{\boldsymbol\mu_j}}}{\htmlData{tip=33}{u_i}}
> $$
>
> **Step 3: only one term of the sum depends on ${\htmlData{tip=13}{\boldsymbol\mu_j}}$.** The terms with ${\htmlData{tip=29}{l}}\neq {\htmlData{tip=28}{j}}$ have zero gradient:
>
> $$
> \nabla_{{\htmlData{tip=13}{\boldsymbol\mu_j}}}{\htmlData{tip=33}{u_i}}={\htmlData{tip=12}{\alpha_j}}\,\nabla_{{\htmlData{tip=13}{\boldsymbol\mu_j}}}{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})
> $$
>
> **Step 4: gradient of a Gaussian.** $\nabla_{{\htmlData{tip=84}{\boldsymbol\mu}}}{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=84}{\boldsymbol\mu}},{\htmlData{tip=85}{\Sigma}})={\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=84}{\boldsymbol\mu}},{\htmlData{tip=85}{\Sigma}})\,{\htmlData{tip=85}{\Sigma}}^{-1}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=84}{\boldsymbol\mu}})$ ([[Matrix Calculus#Gradient of a Gaussian Density|Gradient of a Gaussian Density]]). Putting Steps 1–4 together:
>
> $$
> \nabla_{{\htmlData{tip=13}{\boldsymbol\mu_j}}}{\htmlData{tip=8}{\ell}}
> =
> \sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}
> \underbrace{\frac{{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})}{{\htmlData{tip=33}{u_i}}}}_{=\,{\htmlData{tip=16}{\gamma_{ij}}}}
> \ {\htmlData{tip=14}{\Sigma_j}}^{-1}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})
> $$
>
> **Step 5: set it to zero and solve.** ${\htmlData{tip=14}{\Sigma_j}}^{-1}$ is the same for every ${\htmlData{tip=27}{i}}$, so multiply it away on the left (by ${\htmlData{tip=14}{\Sigma_j}}$):
>
> $$
> \sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})=0
> \implies
> \sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}{\htmlData{tip=2}{\mathbf x_i}}=\Big(\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}\Big){\htmlData{tip=13}{\boldsymbol\mu_j}}
> $$
>
> Divide by $\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}$ to get the boxed form.

This looks like a closed form, a weighted mean, but the weights ${\htmlData{tip=16}{\gamma_{ij}}}$ themselves depend on ${\htmlData{tip=13}{\boldsymbol\mu_j}}$ and on every other parameter. It is an implicit equation that couples all ${\htmlData{tip=11}{M}}$ components. It cannot be solved analytically.

**What ${\htmlData{tip=16}{\gamma_{ij}}}$ means.** ${\htmlData{tip=16}{\gamma_{ij}}}\in[0,1]$ and $\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=16}{\gamma_{ij}}}=1$: it is a **soft assignment** of point ${\htmlData{tip=27}{i}}$ to component ${\htmlData{tip=28}{j}}$, its **responsibility**. If we knew which component generated each point (${\htmlData{tip=16}{\gamma_{ij}}}\in\{0,1\}$), the problem would split into ${\htmlData{tip=11}{M}}$ separate Gaussian maximum likelihood estimates (MLEs), each with a closed form. The missing piece of information is "which component", and that is the idea behind latent variables.

**Further difficulties:**

- **Non-concave:** ${\htmlData{tip=8}{\ell}}$ has many local maxima, and gradient ascent finds one of them, depending on the start.
- **Symmetry:** relabelling the components gives the same density, so every maximum comes in ${\htmlData{tip=11}{M}}!$ equivalent copies.
- **Unbounded:** if a component sits on a datapoint (${\htmlData{tip=13}{\boldsymbol\mu_j}}={\htmlData{tip=2}{\mathbf x_i}}$) and shrinks (${\htmlData{tip=14}{\Sigma_j}}\to0$), then ${\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})\to\infty$ and ${\htmlData{tip=8}{\ell}}\to\infty$. The "global maximum" is degenerate, so in practice we want a good local maximum.

---

## Latent Variable Models

Given

$$
{\htmlData{tip=4}{\mathcal D}}=\{{\htmlData{tip=2}{\mathbf x_1}},{\htmlData{tip=2}{\mathbf x_2}},\ldots,{\htmlData{tip=2}{\mathbf x_N}}\}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=47}{\mathbb P_{\mathbf X}}},
\qquad
{\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=96}{\mathbb R}}^{\htmlData{tip=3}{d}}
$$

introduce another random variable (<abbr data-full="random variable">RV</abbr>) into the system that is **unobserved**: a hidden, or **latent**, <abbr data-full="random variable">RV</abbr>.

Mathematically, for every ${\htmlData{tip=2}{\mathbf x_i}}\in{\htmlData{tip=4}{\mathcal D}}$, define

$$
{\htmlData{tip=88}{\mathbf z_i}}\in{\htmlData{tip=96}{\mathbb R}}^{\htmlData{tip=20}{k}},\qquad {\htmlData{tip=20}{k}}<{\htmlData{tip=3}{d}}
$$

with a distribution of its own. ${\htmlData{tip=0}{\mathbf X}}$ and ${\htmlData{tip=18}{\mathbf Z}}$ are assumed to be **correlated** (dependent); otherwise ${\htmlData{tip=19}{\mathbf z}}$ would say nothing about ${\htmlData{tip=1}{\mathbf x}}$. ${\htmlData{tip=18}{\mathbf Z}}$ can be continuous or discrete.

With this, a **latent variable model** is defined by marginalising out ${\htmlData{tip=19}{\mathbf z}}$ (law of total probability, [[Probability Tools#Law of Total Probability|Law of Total Probability]]):

$$
\boxed{
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})\ \ \text{if }{\htmlData{tip=18}{\mathbf Z}}\text{ is discrete},
\qquad
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\int {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})\,{\htmlData{tip=93}{d}}{\htmlData{tip=19}{\mathbf z}}\ \ \text{if }{\htmlData{tip=18}{\mathbf Z}}\text{ is continuous}
}
$$

**Note:** the model also defines

| Density                                   | Role                                                     |
| ----------------------------------------- | -------------------------------------------------------- |
| ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}})$                     | **Prior** over the latent.                               |
| ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=19}{\mathbf z}})$        | How a latent value generates data.                       |
| ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$        | **Posterior**: which latent values explain an observed ${\htmlData{tip=1}{\mathbf x}}$. |

These are linked by
$$
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
$$

(the second equality is [[Probability Tools#Bayes' Rule|Bayes' Rule]]).

**Why ${\htmlData{tip=20}{k}}<{\htmlData{tip=3}{d}}$:** high-dimensional data often lie near a lower-dimensional structure. A small ${\htmlData{tip=19}{\mathbf z}}$ that summarises each ${\htmlData{tip=1}{\mathbf x}}$ is the way around the curse of dimensionality.

### GMM as a Latent Variable Model

Take a discrete latent ${\htmlData{tip=15}{Z}}\in\{1,\ldots,{\htmlData{tip=11}{M}}\}$ (equivalently, a [[Discrete Distributions#Categorical|one-hot]] ${\htmlData{tip=19}{\mathbf z}}\in\{0,1\}^{\htmlData{tip=11}{M}}$):

$$
{\htmlData{tip=98}{\mathbb P}}({\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}})={\htmlData{tip=12}{\alpha_j}},
\qquad
{\htmlData{tip=0}{\mathbf X}}\mid {\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}}\ \sim\ {\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})
$$

**Marginal:** sum out ${\htmlData{tip=15}{Z}}$:

$$
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})
=
\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=98}{\mathbb P}}({\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid {\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}})
=
\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})
$$

This is exactly the Gaussian mixture model (<abbr data-full="Gaussian mixture model">GMM</abbr>). The latent ${\htmlData{tip=15}{Z}}$ is the "which component" information missing in [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]].

**Posterior:** by Bayes' rule,

$$
{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})
=
\frac{{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})}{\sum_{\htmlData{tip=29}{l}}{\htmlData{tip=12}{\alpha_l}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_l}},{\htmlData{tip=14}{\Sigma_l}})}
=
{\htmlData{tip=16}{\gamma_{ij}}}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: Bayes' rule** (posterior = prior × likelihood / evidence):
>
> $$
> {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}}\mid{\htmlData{tip=2}{\mathbf x_i}})=\frac{{\htmlData{tip=98}{\mathbb P}}({\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}}\mid {\htmlData{tip=15}{Z}}={\htmlData{tip=28}{j}})}{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})}
> $$
>
> **Step 2: the numerator.** Plug in the model: prior ${\htmlData{tip=12}{\alpha_j}}$, likelihood ${\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})$.
>
> **Step 3: the denominator** is the marginal computed just above, $\sum_{\htmlData{tip=29}{l}}{\htmlData{tip=12}{\alpha_l}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_l}},{\htmlData{tip=14}{\Sigma_l}})$. The summation index is renamed to ${\htmlData{tip=29}{l}}$ so it does not clash with the fixed ${\htmlData{tip=28}{j}}$ in the numerator.

The responsibilities are the posterior over the latent.

---

## MLE for Latent Variable Models

For a latent variable model, both the model parameters and a density over the latent variable need to be estimated.

The likelihood function is

$$
{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})=\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})
$$

(Written for one datapoint to keep the notation light. For the whole dataset, see [[#Whole Dataset|Whole Dataset]].) This has the same problem as mixtures: a log of a sum.

### Evidence Lower Bound (ELBO)

Suppose ${\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})$ is **some** density over ${\htmlData{tip=19}{\mathbf z}}$, positive wherever ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})$ is.

**Bound the log of a sum.** Multiply and divide by ${\htmlData{tip=21}{q}}$, so the sum becomes an expectation under ${\htmlData{tip=21}{q}}$, then apply Jensen ($\log$ is concave, so $\log{\htmlData{tip=97}{\mathbb E}}\geq{\htmlData{tip=97}{\mathbb E}}\log$). This is exactly [[Probability Tools#Lower Bound on the Log of a Sum|Lower Bound on the Log of a Sum]] with ${\htmlData{tip=45}{a}}({\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})$:

$$
\boxed{
{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})\geq {\htmlData{tip=22}{F_\theta(q)}}=\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})}
\qquad\text{for every }{\htmlData{tip=21}{q}}
}
$$

${\htmlData{tip=22}{F_\theta(q)}}$ is now computable, because it has "sum of logs" type terms. The log acts on the joint directly, $\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})=\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}})+\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}}\mid{\htmlData{tip=19}{\mathbf z}})$, and each piece is simple. For a <abbr data-full="Gaussian mixture model">GMM</abbr> it is $\log{\htmlData{tip=12}{\alpha_j}}+\log{\htmlData{tip=10}{\mathcal N}}$, where the log cancels the exp as in Gaussian Mean.

**Name:** ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is called the **evidence**, so $\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ is the log-likelihood, or log-evidence. ${\htmlData{tip=22}{F_\theta(q)}}$ is a lower bound on it: the **evidence lower bound (<abbr data-full="evidence lower bound">ELBO</abbr>)**.

### New Optimisation Problem

$$
\begin{aligned}
{\htmlData{tip=9}{\theta^*}}&=\underset{{\htmlData{tip=6}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})
&&\text{original}\\
{\htmlData{tip=48}{\hat\theta}},{\htmlData{tip=49}{\hat q}}&=\underset{{\htmlData{tip=6}{\theta}},\,{\htmlData{tip=21}{q}}}{\operatorname{argmax}}\ {\htmlData{tip=22}{F_\theta(q)}}
&&\text{modified}
\end{aligned}
$$

Pushing the lower bound up also pushes ${\htmlData{tip=8}{\ell}}$ up, as long as the bound is close to ${\htmlData{tip=8}{\ell}}$.

**Question:** what choice of ${\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})$ would make the <abbr data-full="evidence lower bound">ELBO</abbr> tight?

### The ELBO Gap is a KL Divergence

Consider ${\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})-{\htmlData{tip=22}{F_\theta(q)}}$.

> [!proof]- Derivation (4 steps)
> **Step 1: write out ${\htmlData{tip=22}{F}}$.**
>
> $$
> {\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})-{\htmlData{tip=22}{F_\theta(q)}}=\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})}
> $$
>
> **Step 2: factor the joint** as ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$:
>
> $$
> =\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})}
> $$
>
> **Step 3: split the log.**
>
> $$
> =\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})-\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})}
> $$
>
> **Step 4: the first two terms cancel.** $\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$ does not depend on ${\htmlData{tip=19}{\mathbf z}}$, and $\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})=1$, so $\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})=\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}})$:
>
> $$
> =-\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}{{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})}
> =\sum_{{\htmlData{tip=19}{\mathbf z}}}{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\log\frac{{\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})}
> ={\htmlData{tip=23}{D_{KL}}}\big({\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\,\Vert\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})\big)
> $$

$$
\boxed{
{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})={\htmlData{tip=22}{F_\theta(q)}}+{\htmlData{tip=23}{D_{KL}}}\big({\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})\,\Vert\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})\big)
}
$$

**Consequences:**

- ${\htmlData{tip=23}{D_{KL}}}\geq0$ ([[Entropy and KL Divergence#Non-Negative|Non-Negative]]), so ${\htmlData{tip=8}{\ell}}\geq {\htmlData{tip=22}{F}}$. This is a second proof of the <abbr data-full="evidence lower bound">ELBO</abbr>, without Jensen.
- For fixed ${\htmlData{tip=6}{\theta}}$, ${\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})$ does not depend on ${\htmlData{tip=21}{q}}$. So maximising ${\htmlData{tip=22}{F_\theta(q)}}$ over ${\htmlData{tip=21}{q}}$ is the same as minimising the Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence, and the <abbr data-full="Kullback–Leibler">KL</abbr> divergence is 0 if and only if (<abbr data-full="if and only if">iff</abbr>) the two distributions are equal:

$$
\boxed{
{\htmlData{tip=42}{q^*}}({\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})
}
\qquad\implies\qquad
{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})-{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=42}{q^*}})=0
$$

$\max_{\htmlData{tip=21}{q}}{\htmlData{tip=22}{F_\theta(q)}}={\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})$ by construction: with the posterior as ${\htmlData{tip=21}{q}}$, the bound is tight.

If ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$ is computable (e.g. a <abbr data-full="Gaussian mixture model">GMM</abbr>, where it is the responsibilities ${\htmlData{tip=16}{\gamma_{ij}}}$), use it. Else, optimise ${\htmlData{tip=21}{q}}({\htmlData{tip=19}{\mathbf z}})$ over a tractable family (**variational inference**). Note the direction: the gap is ${\htmlData{tip=23}{D_{KL}}}({\htmlData{tip=21}{q}}\Vert {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}}))$, the **reverse** <abbr data-full="Kullback–Leibler">KL</abbr>, so the fitted ${\htmlData{tip=21}{q}}$ tends to lock onto one mode of the posterior ([[Entropy and KL Divergence#Forward vs Reverse KL|Forward vs Reverse KL]]).

### Whole Dataset

Each datapoint gets its own ${\htmlData{tip=41}{q_i}}({\htmlData{tip=19}{\mathbf z}})$, since the posterior differs from point to point:

$$
{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})
=
\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}})
\geq
\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}\underset{{\htmlData{tip=41}{q_i}}({\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=97}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=41}{q_i}}({\htmlData{tip=19}{\mathbf z}})}\right]
$$

with equality <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=41}{q_i}}({\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p_\theta}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=2}{\mathbf x_i}})$ for every ${\htmlData{tip=27}{i}}$. Everything above applies term by term.

---

## Expectation–Maximisation (EM)

An iterative algorithm for optimising ${\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})$: alternately make the bound tight (choose ${\htmlData{tip=21}{q}}$), then push the bound up (choose ${\htmlData{tip=6}{\theta}}$).

**Initialise** ${\htmlData{tip=6}{\theta}}^0$.

**For** ${\htmlData{tip=24}{t}}=0,1,\ldots$ until convergence, do:

1. **Compute** ${\htmlData{tip=26}{q^t}}({\htmlData{tip=19}{\mathbf z}})={\htmlData{tip=7}{p}}_{{\htmlData{tip=25}{\theta^t}}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$.
2. **Expectation step (E-step):** form the bound as a function of ${\htmlData{tip=6}{\theta}}$,

$$
{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=26}{q^t}})=\underset{{\htmlData{tip=26}{q^t}}({\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=97}{\mathbb E}}}\left[\log\frac{{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})}{{\htmlData{tip=26}{q^t}}({\htmlData{tip=19}{\mathbf z}})}\right]
$$

3. **Maximisation step (M-step):**

$$
{\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1}\leftarrow\underset{{\htmlData{tip=6}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=22}{F_\theta}}({\htmlData{tip=26}{q^t}})
$$

**Note on notation:** ${\htmlData{tip=26}{q^t}}$ is frozen at ${\htmlData{tip=25}{\theta^t}}$, but the ${\htmlData{tip=6}{\theta}}$ in ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})$ is left **free**. That free ${\htmlData{tip=6}{\theta}}$ is what the M-step maximises over. Evaluated at ${\htmlData{tip=6}{\theta}}={\htmlData{tip=25}{\theta^t}}$, the bound is ${\htmlData{tip=22}{F}}_{{\htmlData{tip=25}{\theta^t}}}({\htmlData{tip=26}{q^t}})$.

**Simplifying the M-step:**

$$
{\htmlData{tip=22}{F_\theta}}({\htmlData{tip=26}{q^t}})
=
\underset{{\htmlData{tip=26}{q^t}}}{{\htmlData{tip=97}{\mathbb E}}}\big[\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})\big]
-
\underbrace{\underset{{\htmlData{tip=26}{q^t}}}{{\htmlData{tip=97}{\mathbb E}}}\big[\log {\htmlData{tip=26}{q^t}}({\htmlData{tip=19}{\mathbf z}})\big]}_{\text{no }{\htmlData{tip=6}{\theta}}}
$$

so

$$
{\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1}=\underset{{\htmlData{tip=6}{\theta}}}{\operatorname{argmax}}\ \underset{{\htmlData{tip=26}{q^t}}}{{\htmlData{tip=97}{\mathbb E}}}\big[\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=1}{\mathbf x}},{\htmlData{tip=19}{\mathbf z}})\big]
$$

the **expected complete-data log-likelihood**. The log acts on the joint, with no sum inside, so this usually has a closed form. For a <abbr data-full="Gaussian mixture model">GMM</abbr>, the responsibilities ${\htmlData{tip=16}{\gamma_{ij}}}$ are frozen at ${\htmlData{tip=25}{\theta^t}}$, and the coupled equation from [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]] becomes a plain weighted mean.

**Coordinate ascent view:** the E-step maximises ${\htmlData{tip=22}{F}}$ over ${\htmlData{tip=21}{q}}$ with ${\htmlData{tip=6}{\theta}}$ fixed (that is [[#The ELBO Gap is a KL Divergence|The ELBO Gap is a KL Divergence]]). The M-step maximises ${\htmlData{tip=22}{F}}$ over ${\htmlData{tip=6}{\theta}}$ with ${\htmlData{tip=21}{q}}$ fixed.

### EM Guarantees Monotone Improvement

**Claim:** expectation–maximisation (<abbr data-full="expectation–maximisation">EM</abbr>) never decreases the likelihood.

$$
\boxed{{\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1})\geq{\htmlData{tip=8}{\ell}}({\htmlData{tip=25}{\theta^t}})}
$$

> [!proof]- Proof
> Three facts, chained together.
>
> $$
> {\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1})
> \ \overset{\text{(a)}}{\geq}\
> {\htmlData{tip=22}{F}}_{{\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1}}({\htmlData{tip=26}{q^t}})
> \ \overset{\text{(b)}}{\geq}\
> {\htmlData{tip=22}{F}}_{{\htmlData{tip=25}{\theta^t}}}({\htmlData{tip=26}{q^t}})
> \ \overset{\text{(c)}}{=}\
> {\htmlData{tip=8}{\ell}}({\htmlData{tip=25}{\theta^t}})
> $$
>
> - **(a) <abbr data-full="evidence lower bound">ELBO</abbr>:** ${\htmlData{tip=8}{\ell}}({\htmlData{tip=6}{\theta}})\geq {\htmlData{tip=22}{F_\theta(q)}}$ for **every** ${\htmlData{tip=21}{q}}$ and ${\htmlData{tip=6}{\theta}}$. In particular for ${\htmlData{tip=26}{q^t}}$ and ${\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1}$.
> - **(b) M-step:** ${\htmlData{tip=6}{\theta}}^{{\htmlData{tip=24}{t}}+1}$ maximises ${\htmlData{tip=22}{F_\theta}}({\htmlData{tip=26}{q^t}})$ over ${\htmlData{tip=6}{\theta}}$, so it does at least as well as ${\htmlData{tip=25}{\theta^t}}$.
> - **(c) E-step:** ${\htmlData{tip=26}{q^t}}={\htmlData{tip=7}{p}}_{{\htmlData{tip=25}{\theta^t}}}({\htmlData{tip=19}{\mathbf z}}\mid{\htmlData{tip=1}{\mathbf x}})$, so the <abbr data-full="Kullback–Leibler">KL</abbr> gap at ${\htmlData{tip=25}{\theta^t}}$ is 0 and the bound is tight there.
>
> $\blacksquare$

**Picture:** at ${\htmlData{tip=25}{\theta^t}}$, the curve ${\htmlData{tip=6}{\theta}}\mapsto {\htmlData{tip=22}{F_\theta}}({\htmlData{tip=26}{q^t}})$ touches ${\htmlData{tip=8}{\ell}}$ from below. The M-step climbs to the top of that curve. ${\htmlData{tip=8}{\ell}}$ lies above the curve everywhere, so ${\htmlData{tip=8}{\ell}}$ rises at least as much.

**Consequences:**

- ${\htmlData{tip=8}{\ell}}({\htmlData{tip=25}{\theta^t}})$ never decreases. If ${\htmlData{tip=8}{\ell}}$ is bounded above (e.g. a discrete ${\htmlData{tip=1}{\mathbf x}}$, where ${\htmlData{tip=8}{\ell}}\leq0$), the sequence of values converges.
- <abbr data-full="expectation–maximisation">EM</abbr> converges to a stationary point, typically a **local** maximum, not necessarily the global one. For mixtures, the initialisation ${\htmlData{tip=6}{\theta}}^0$ matters (see [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]]).
- For the whole dataset, run the same steps with one ${\htmlData{tip=43}{q_i^t}}$ per datapoint.

---

## EM for Gaussian Mixture Models

Apply <abbr data-full="expectation–maximisation">EM</abbr> to a Gaussian mixture model, with latent ${\htmlData{tip=32}{Z_i}}\in\{1,\ldots,{\htmlData{tip=11}{M}}\}$ for each datapoint ${\htmlData{tip=2}{\mathbf x_i}}$ (see [[#GMM as a Latent Variable Model|GMM as a Latent Variable Model]]). Every step turns out to have a closed form.

### E-Step: Responsibilities

${\htmlData{tip=43}{q_i^t}}$ is the posterior over ${\htmlData{tip=32}{Z_i}}$ at the current parameters ${\htmlData{tip=25}{\theta^t}}$. That posterior is exactly the responsibility:

$$
\boxed{
{\htmlData{tip=44}{\gamma_{ij}^t}}={\htmlData{tip=43}{q_i^t}}({\htmlData{tip=32}{Z_i}}={\htmlData{tip=28}{j}})=\frac{{\htmlData{tip=12}{\alpha_j}}^{\htmlData{tip=24}{t}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}}^{\htmlData{tip=24}{t}},{\htmlData{tip=14}{\Sigma_j}}^{\htmlData{tip=24}{t}})}{\sum_{{\htmlData{tip=29}{l}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=12}{\alpha_l}}^{\htmlData{tip=24}{t}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_l}}^{\htmlData{tip=24}{t}},{\htmlData{tip=14}{\Sigma_l}}^{\htmlData{tip=24}{t}})}
}
$$

Write ${\htmlData{tip=17}{N_j}}=\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=44}{\gamma_{ij}^t}}$: the **effective number of points** assigned to component ${\htmlData{tip=28}{j}}$. Each point's responsibilities sum to 1, so $\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=17}{N_j}}={\htmlData{tip=5}{N}}$.

### M-Step Objective

The M-step maximises the expected complete-data log-likelihood:

$$
{\htmlData{tip=39}{Q}}({\htmlData{tip=6}{\theta}})=\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}\underset{{\htmlData{tip=43}{q_i^t}}}{{\htmlData{tip=97}{\mathbb E}}}\big[\log {\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=32}{Z_i}})\big]
=
\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}\sum_{{\htmlData{tip=28}{j}}=1}^{\htmlData{tip=11}{{M}}}{\htmlData{tip=44}{\gamma_{ij}^t}}\Big[\log{\htmlData{tip=12}{\alpha_j}}+\log{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})\Big]
$$

> [!proof]- Derivation (2 steps)
> **Step 1: the joint for one point.** ${\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}},{\htmlData{tip=32}{Z_i}}={\htmlData{tip=28}{j}})={\htmlData{tip=98}{\mathbb P}}({\htmlData{tip=32}{Z_i}}={\htmlData{tip=28}{j}})\,{\htmlData{tip=7}{p_\theta}}({\htmlData{tip=2}{\mathbf x_i}}\mid {\htmlData{tip=32}{Z_i}}={\htmlData{tip=28}{j}})={\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})$. Its log is $\log{\htmlData{tip=12}{\alpha_j}}+\log{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})$.
>
> **Step 2: average over ${\htmlData{tip=32}{Z_i}}\sim {\htmlData{tip=43}{q_i^t}}$.** ${\htmlData{tip=32}{Z_i}}$ is discrete, so the expectation is a sum over its values ${\htmlData{tip=28}{j}}$, weighted by ${\htmlData{tip=43}{q_i^t}}({\htmlData{tip=32}{Z_i}}={\htmlData{tip=28}{j}})={\htmlData{tip=44}{\gamma_{ij}^t}}$.

The ${\htmlData{tip=44}{\gamma_{ij}^t}}$ are now **fixed numbers**, so there is no log of a sum any more. ${\htmlData{tip=39}{Q}}$ splits into separate pieces for the ${\htmlData{tip=12}{\alpha}}$'s, for each ${\htmlData{tip=13}{\boldsymbol\mu_j}}$, and for each ${\htmlData{tip=14}{\Sigma_j}}$.

It helps to write the Gaussian log-density with the **precision** ${\htmlData{tip=35}{\Lambda_j}}={\htmlData{tip=14}{\Sigma_j}}^{-1}$. Since $|{\htmlData{tip=14}{\Sigma_j}}|^{-1/2}=|{\htmlData{tip=35}{\Lambda_j}}|^{1/2}$:

$$
\log{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})
=
-\frac {\htmlData{tip=3}{d}}2\log2{\htmlData{tip=95}{\pi}}+\frac12\log|{\htmlData{tip=35}{\Lambda_j}}|-\frac12({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})^{\htmlData{tip=92}{T}}{\htmlData{tip=35}{\Lambda_j}}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})
$$

### Update for the Means

$$
\boxed{
{\htmlData{tip=13}{\boldsymbol\mu_j}}^{{\htmlData{tip=24}{t}}+1}=\frac{1}{{\htmlData{tip=17}{N_j}}}\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=44}{\gamma_{ij}^t}}\,{\htmlData{tip=2}{\mathbf x_i}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: keep only the terms with ${\htmlData{tip=13}{\boldsymbol\mu_j}}$.**
>
> $$
> -\frac12\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=44}{\gamma_{ij}^t}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})^{\htmlData{tip=92}{T}}{\htmlData{tip=35}{\Lambda_j}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})
> $$
>
> **Step 2: gradient.** Each term's gradient is $-2{\htmlData{tip=35}{\Lambda_j}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})$ ([[Matrix Calculus#Mahalanobis Distance|Mahalanobis Distance]]), so
>
> $$
> \nabla_{{\htmlData{tip=13}{\boldsymbol\mu_j}}}{\htmlData{tip=39}{Q}}=-\frac12\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\big(-2{\htmlData{tip=35}{\Lambda_j}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})\big)={\htmlData{tip=35}{\Lambda_j}}\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})
> $$
>
> **Step 3: set to zero.** ${\htmlData{tip=35}{\Lambda_j}}$ is invertible, so the sum must be zero:
>
> $$
> \sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}{\htmlData{tip=2}{\mathbf x_i}}-\Big(\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\Big){\htmlData{tip=13}{\boldsymbol\mu_j}}=0
> \implies
> {\htmlData{tip=13}{\boldsymbol\mu_j}}=\frac{\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}{\htmlData{tip=2}{\mathbf x_i}}}{{\htmlData{tip=17}{N_j}}}
> $$
>
> This is the same equation as in [[Mixture Models and EM#Why No Closed Form|Why No Closed Form]], except that now the ${\htmlData{tip=16}{\gamma}}$'s are frozen at ${\htmlData{tip=25}{\theta^t}}$, so it really is a closed form.

### Update for the Weights

$$
\boxed{
{\htmlData{tip=12}{\alpha_j}}^{{\htmlData{tip=24}{t}}+1}=\frac{{\htmlData{tip=17}{N_j}}}{{\htmlData{tip=5}{N}}}
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: keep only the terms with ${\htmlData{tip=12}{\alpha}}$.** Summing ${\htmlData{tip=44}{\gamma_{ij}^t}}$ over ${\htmlData{tip=27}{i}}$ gives ${\htmlData{tip=17}{N_j}}$:
>
> $$
> \sum_{\htmlData{tip=27}{i}}\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=44}{\gamma_{ij}^t}}\log{\htmlData{tip=12}{\alpha_j}}=\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=17}{N_j}}\log{\htmlData{tip=12}{\alpha_j}}
> \qquad\text{subject to}\qquad\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=12}{\alpha_j}}=1
> $$
>
> **Step 2: Lagrangian.** This has the same form as [[Lagrange Multipliers#Worked Example: Probabilities from Counts|probabilities from counts]], with counts ${\htmlData{tip=17}{N_j}}$. Set the derivative of $\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=17}{N_j}}\log{\htmlData{tip=12}{\alpha_j}}+{\htmlData{tip=40}{\lambda}}\big(\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=12}{\alpha_j}}-1\big)$ to zero:
>
> $$
> \frac{{\htmlData{tip=17}{N_j}}}{{\htmlData{tip=12}{\alpha_j}}}+{\htmlData{tip=40}{\lambda}}=0\implies{\htmlData{tip=12}{\alpha_j}}=-\frac{{\htmlData{tip=17}{N_j}}}{{\htmlData{tip=40}{\lambda}}}
> $$
>
> **Step 3: find ${\htmlData{tip=40}{\lambda}}$.** $1=\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=12}{\alpha_j}}=-\frac{1}{{\htmlData{tip=40}{\lambda}}}\sum_{\htmlData{tip=28}{j}}{\htmlData{tip=17}{N_j}}=-\frac {\htmlData{tip=5}{N}}{\htmlData{tip=40}{\lambda}}$, so ${\htmlData{tip=40}{\lambda}}=-{\htmlData{tip=5}{N}}$ and ${\htmlData{tip=12}{\alpha_j}}={\htmlData{tip=17}{N_j}}/{\htmlData{tip=5}{N}}$.

### Update for the Covariances

$$
\boxed{
{\htmlData{tip=14}{\Sigma_j}}^{{\htmlData{tip=24}{t}}+1}=\frac{1}{{\htmlData{tip=17}{N_j}}}\sum_{{\htmlData{tip=27}{i}}=1}^{\htmlData{tip=5}{{N}}}{\htmlData{tip=44}{\gamma_{ij}^t}}\,({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}}^{{\htmlData{tip=24}{t}}+1})({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}}^{{\htmlData{tip=24}{t}}+1})^{\htmlData{tip=92}{T}}
}
$$

> [!proof]- Derivation (3 steps)
> Maximise over the precision ${\htmlData{tip=35}{\Lambda_j}}$, then invert. Write ${\htmlData{tip=37}{\mathbf r_i}}={\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}}$.
>
> **Step 1: keep only the terms with ${\htmlData{tip=35}{\Lambda_j}}$.**
>
> $$
> \sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\Big[\frac12\log|{\htmlData{tip=35}{\Lambda_j}}|-\frac12{\htmlData{tip=37}{\mathbf r_i}}^{\htmlData{tip=92}{T}}{\htmlData{tip=35}{\Lambda_j}}{\htmlData{tip=37}{\mathbf r_i}}\Big]
> =
> \frac{{\htmlData{tip=17}{N_j}}}{2}\log|{\htmlData{tip=35}{\Lambda_j}}|-\frac12\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\,{\htmlData{tip=37}{\mathbf r_i}}^{\htmlData{tip=92}{T}}{\htmlData{tip=35}{\Lambda_j}}{\htmlData{tip=37}{\mathbf r_i}}
> $$
>
> **Step 2: gradient with respect to the matrix ${\htmlData{tip=35}{\Lambda_j}}$.** Two identities ([[Matrix Calculus#Log-Determinant|Log-Determinant]], [[Matrix Calculus#Quadratic Form in the Matrix|Quadratic Form in the Matrix]]): $\nabla_{\htmlData{tip=36}{\Lambda}}\log|{\htmlData{tip=36}{\Lambda}}|={\htmlData{tip=36}{\Lambda}}^{-1}$ (for symmetric ${\htmlData{tip=36}{\Lambda}}$) and $\nabla_{\htmlData{tip=36}{\Lambda}}({\htmlData{tip=38}{\mathbf r}}^{\htmlData{tip=92}{T}}{\htmlData{tip=36}{\Lambda}}{\htmlData{tip=38}{\mathbf r}})={\htmlData{tip=38}{\mathbf r}}{\htmlData{tip=38}{\mathbf r}}^{\htmlData{tip=92}{T}}$. So
>
> $$
> \nabla_{{\htmlData{tip=35}{\Lambda_j}}}{\htmlData{tip=39}{Q}}=\frac{{\htmlData{tip=17}{N_j}}}{2}{\htmlData{tip=35}{\Lambda_j}}^{-1}-\frac12\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\,{\htmlData{tip=37}{\mathbf r_i}}{\htmlData{tip=37}{\mathbf r_i}}^{\htmlData{tip=92}{T}}
> $$
>
> **Step 3: set to zero.** Multiply by 2 and use ${\htmlData{tip=35}{\Lambda_j}}^{-1}={\htmlData{tip=14}{\Sigma_j}}$:
>
> $$
> {\htmlData{tip=17}{N_j}}{\htmlData{tip=14}{\Sigma_j}}=\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\,{\htmlData{tip=37}{\mathbf r_i}}{\htmlData{tip=37}{\mathbf r_i}}^{\htmlData{tip=92}{T}}
> \implies
> {\htmlData{tip=14}{\Sigma_j}}=\frac{1}{{\htmlData{tip=17}{N_j}}}\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=44}{\gamma_{ij}^t}}\,{\htmlData{tip=37}{\mathbf r_i}}{\htmlData{tip=37}{\mathbf r_i}}^{\htmlData{tip=92}{T}}
> $$
>
> With ${\htmlData{tip=37}{\mathbf r_i}}$ evaluated at the new mean ${\htmlData{tip=13}{\boldsymbol\mu_j}}^{{\htmlData{tip=24}{t}}+1}$ (Step 3 of the mean update holds for any ${\htmlData{tip=35}{\Lambda_j}}$, so the two can be solved in turn).

### EM for GMMs: Summary

| Step                 | Update                                                                                      | Reading                           |
| -------------------- | ------------------------------------------------------------------------------------------- | --------------------------------- |
| E                    | ${\htmlData{tip=16}{\gamma_{ij}}}\propto{\htmlData{tip=12}{\alpha_j}}\,{\htmlData{tip=10}{\mathcal N}}({\htmlData{tip=2}{\mathbf x_i}};{\htmlData{tip=13}{\boldsymbol\mu_j}},{\htmlData{tip=14}{\Sigma_j}})$, normalised over ${\htmlData{tip=28}{j}}$ | soft assignment of points         |
| M: weights           | ${\htmlData{tip=12}{\alpha_j}}={\htmlData{tip=17}{N_j}}/{\htmlData{tip=5}{N}}$                                                                            | fraction of points in component ${\htmlData{tip=28}{j}}$ |
| M: means             | ${\htmlData{tip=13}{\boldsymbol\mu_j}}=\frac1{{\htmlData{tip=17}{N_j}}}\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}{\htmlData{tip=2}{\mathbf x_i}}$                                  | weighted sample mean              |
| M: covariances       | ${\htmlData{tip=14}{\Sigma_j}}=\frac1{{\htmlData{tip=17}{N_j}}}\sum_{\htmlData{tip=27}{i}}{\htmlData{tip=16}{\gamma_{ij}}}({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})({\htmlData{tip=2}{\mathbf x_i}}-{\htmlData{tip=13}{\boldsymbol\mu_j}})^{\htmlData{tip=92}{T}}$ | weighted sample covariance        |

Each M-step update is the ordinary single-Gaussian <abbr data-full="maximum likelihood estimation">MLE</abbr> (frequency, sample mean, sample covariance), with every point counted fractionally by its responsibility. With hard 0/1 responsibilities it would be exactly ${\htmlData{tip=11}{M}}$ separate Gaussian fits.


<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathbf X$ — Random vector: the data
- <span class="ndef" data-ndef="1"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="2"></span>$\mathbf x_i$ — $i$-th datapoint
- <span class="ndef" data-ndef="3"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="4"></span>$\mathcal D$ — Dataset
- <span class="ndef" data-ndef="5"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="6"></span>$\theta$ — Model parameters
- <span class="ndef" data-ndef="7"></span>$p_\theta$ — Model density
- <span class="ndef" data-ndef="8"></span>$\ell$ — Log-likelihood
- <span class="ndef" data-ndef="9"></span>$\theta^*$ — Parameters that maximise the likelihood
- <span class="ndef" data-ndef="10"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="11"></span>$M$ — Number of mixture components
- <span class="ndef" data-ndef="12"></span>$\alpha_j$ — Mixing weight of component $j$. (In the probability notes $\alpha$ is a shape parameter.)
- <span class="ndef" data-ndef="13"></span>$\boldsymbol\mu_j$ — Mean of component $j$
- <span class="ndef" data-ndef="14"></span>$\Sigma_j$ — Covariance of component $j$
- <span class="ndef" data-ndef="15"></span>$Z$ — Which component produced the point, a latent RV with $\mathbb P(Z=j)=\alpha_j$. (Not a standard normal.)
- <span class="ndef" data-ndef="16"></span>$\gamma_{ij}$ — Responsibility of component $j$ for point $i$, $p_\theta(Z=j\mid\mathbf x_i)$. (Not a skewness or kurtosis.)
- <span class="ndef" data-ndef="17"></span>$N_j$ — Effective number of points in component $j$, $\sum_i\gamma_{ij}$
- <span class="ndef" data-ndef="18"></span>$\mathbf Z$ — A general latent variable (the RV)
- <span class="ndef" data-ndef="19"></span>$\mathbf z$ — A value of the latent variable
- <span class="ndef" data-ndef="20"></span>$k$ — Dimension of a continuous latent variable, $k<d$. (Not a class index.)
- <span class="ndef" data-ndef="21"></span>$q$ — A distribution over the latent variable, used to build the bound
- <span class="ndef" data-ndef="22"></span>$F_\theta(q)$ — Evidence lower bound (ELBO)
- <span class="ndef" data-ndef="23"></span>$D_{KL}$ — Kullback–Leibler (KL) divergence
- <span class="ndef" data-ndef="24"></span>$t$ — Iteration counter of expectation–maximisation (EM). (Not the argument of a moment generating function.)
- <span class="ndef" data-ndef="25"></span>$\theta^t$ — Parameters after $t$ EM iterations
- <span class="ndef" data-ndef="26"></span>$q^t$ — Latent distribution after $t$ EM iterations
- <span class="ndef" data-ndef="27"></span>$i$ — Index of a data point
- <span class="ndef" data-ndef="28"></span>$j$ — Index of a mixture component
- <span class="ndef" data-ndef="29"></span>$l$ — A second index over components, in sums such as $\sum_l\alpha_l$
- <span class="ndef" data-ndef="30"></span>$\theta_j$ — Parameters of the $j$-th component
- <span class="ndef" data-ndef="31"></span>$p_{\theta_j}$ — Density of the $j$-th component
- <span class="ndef" data-ndef="32"></span>$Z_i$ — Component that generated $\mathbf x_i$
- <span class="ndef" data-ndef="33"></span>$u_i$ — The mixture density at $\mathbf x_i$, $\sum_l\alpha_l\,\mathcal N(\mathbf x_i;\boldsymbol\mu_l,\Sigma_l)$
- <span class="ndef" data-ndef="34"></span>$u$ — A positive function, in $\nabla\log u=\nabla u/u$
- <span class="ndef" data-ndef="35"></span>$\Lambda_j$ — Precision matrix $\Sigma_j^{-1}$ of the $j$-th component
- <span class="ndef" data-ndef="36"></span>$\Lambda$ — A symmetric matrix being differentiated
- <span class="ndef" data-ndef="37"></span>$\mathbf r_i$ — Offset $\mathbf x_i-\boldsymbol\mu_j$
- <span class="ndef" data-ndef="38"></span>$\mathbf r$ — A fixed vector
- <span class="ndef" data-ndef="39"></span>$Q$ — Expected complete-data log-likelihood, maximised in the M-step
- <span class="ndef" data-ndef="40"></span>$\lambda$ — Lagrange multiplier for $\sum_j\alpha_j=1$
- <span class="ndef" data-ndef="41"></span>$q_i$ — The $q$ for the $i$-th data point
- <span class="ndef" data-ndef="42"></span>$q^*$ — The $q$ that makes the bound tight
- <span class="ndef" data-ndef="43"></span>$q_i^t$ — The $q$ for the $i$-th point at iteration $t$
- <span class="ndef" data-ndef="44"></span>$\gamma_{ij}^t$ — Responsibility at iteration $t$
- <span class="ndef" data-ndef="45"></span>$a$ — A positive number in $\log(a+b)$
- <span class="ndef" data-ndef="46"></span>$b$ — A positive number in $\log(a+b)$
- <span class="ndef" data-ndef="47"></span>$\mathbb P_{\mathbf X}$ — Data distribution
- <span class="ndef" data-ndef="48"></span>$\hat\theta$ — Maximiser of the bound over $\theta$
- <span class="ndef" data-ndef="49"></span>$\hat q$ — Maximiser of the bound over $q$
- <span class="ndef" data-ndef="84"></span>$\boldsymbol\mu$ — Mean vector of a Gaussian model
- <span class="ndef" data-ndef="85"></span>$\Sigma$ — Covariance matrix of a Gaussian model
- <span class="ndef" data-ndef="88"></span>$\mathbf z_i$ — Latent variable of the $i$-th data point
- <span class="ndef" data-ndef="92"></span>$T$ — Transpose
- <span class="ndef" data-ndef="93"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="95"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="96"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="97"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="98"></span>$\mathbb P$ — Probability measure

</div>
