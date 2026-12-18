---
description: "Machine learning as probability: density estimation, maximum likelihood as KL minimisation, risk minimisation, the Bayes classifier, mixtures and EM."
modified: 2026-01-12
lastmod: 2026-12-18
tags: [machine-learning, running-notes]
aliases: [ML Index, ML Foundations, Maximum Likelihood, MLE, Risk Minimisation, Empirical Risk Minimisation, ERM, Running Notes, ML Running Notes, The Learning Problem, Fundamental Problem of ML, Discriminative vs Generative]
---
**Continued from:** [[Probability Theory]]


---

## Data as Random Variables

A datapoint, such as an image of ${\htmlData{tip=11}{d}}$ pixels flattened into a list, is a vector ${\htmlData{tip=3}{\mathbf x}}\in{\htmlData{tip=9}{\mathcal X}}={\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}$: the value of a random vector ${\htmlData{tip=2}{\mathbf X}}:{\htmlData{tip=8}{\Omega}}\to{\htmlData{tip=9}{\mathcal X}}$. Its **label** is a second random variable on the same sample space, ${\htmlData{tip=4}{\mathbf Y}}:{\htmlData{tip=8}{\Omega}}\to{\htmlData{tip=10}{\mathcal Y}}$, with ${\htmlData{tip=10}{\mathcal Y}}={\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=52}{m}}$ or $\{1,\ldots,{\htmlData{tip=50}{K}}\}$. Sharing ${\htmlData{tip=8}{\Omega}}$ gives the pair a joint distribution ${\htmlData{tip=14}{\mathbb P_{\mathbf X,\mathbf Y}}}$, and once that is known, ${\htmlData{tip=8}{\Omega}}$ is no longer needed. A label need not be a separate annotation: in image inpainting it is the missing pixels of ${\htmlData{tip=3}{\mathbf x}}$ itself.

Learning starts from ${\htmlData{tip=16}{N}}$ pairs drawn independently from the same distribution (<abbr data-full="independent and identically distributed">i.i.d.</abbr>):

$$
\boxed{
{\htmlData{tip=15}{\mathcal D}}=\{({\htmlData{tip=82}{\mathbf x_i}},{\htmlData{tip=83}{\mathbf y_i}})\}_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}
\overset{\text{i.i.d.}}{\sim}
{\htmlData{tip=14}{\mathbb P_{\mathbf X,\mathbf Y}}}
}
$$

Independence is used twice below: it turns the likelihood of the dataset into a product, and it lets averages over the data stand in for expectations (the weak law of large numbers).

---

## The Learning Problem

${\htmlData{tip=14}{\mathbb P_{\mathbf X,\mathbf Y}}}$ is unknown; only ${\htmlData{tip=15}{\mathcal D}}$ is given. The task is to estimate the distribution, or the part of it that is needed, and to sample from it.

| Approach           | Estimates                                                                                          | Used to                                  |
| ------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| **Discriminative** | ${\htmlData{tip=121}{\mathbb P}}_{{\htmlData{tip=4}{\mathbf Y}}\mid{\htmlData{tip=2}{\mathbf X}}}$                                                               | Predict ${\htmlData{tip=4}{\mathbf Y}}$ from ${\htmlData{tip=2}{\mathbf X}}$     |
| **Generative**     | ${\htmlData{tip=12}{\mathbb P_{\mathbf X}}}$, ${\htmlData{tip=14}{\mathbb P_{\mathbf X,\mathbf Y}}}$ or ${\htmlData{tip=121}{\mathbb P}}_{{\htmlData{tip=2}{\mathbf X}}\mid{\htmlData{tip=4}{\mathbf Y}}}$ | Generate ${\htmlData{tip=2}{\mathbf X}}$ (given ${\htmlData{tip=4}{\mathbf Y}}$) |

The label space sets the task: **classification** when ${\htmlData{tip=10}{\mathcal Y}}=\{1,\ldots,{\htmlData{tip=50}{K}}\}$ is finite, **regression** when it is continuous.

> [!info] Expanded in [[Universal function approximation|Universal Function Approximation]]
> Discriminative modelling as fitting a function ${\htmlData{tip=53}{f}}:{\htmlData{tip=9}{\mathcal X}}\to{\htmlData{tip=10}{\mathcal Y}}$ to examples.

---

## Density Estimation

Take the unlabelled case. The dataset is ${\htmlData{tip=16}{N}}$ datapoints drawn <abbr data-full="independent and identically distributed">i.i.d.</abbr> from an unknown distribution ${\htmlData{tip=12}{\mathbb P_{\mathbf X}}}$ with density ${\htmlData{tip=13}{p_{\mathbf X}}}$:

$$
{\htmlData{tip=15}{\mathcal D}}=\{{\htmlData{tip=82}{\mathbf x_i}}\}_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=12}{\mathbb P_{\mathbf X}}},
\qquad
{\htmlData{tip=82}{\mathbf x_i}}\in{\htmlData{tip=9}{\mathcal X}}={\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}
$$

**Goal:** estimate ${\htmlData{tip=13}{p_{\mathbf X}}}$ from its samples alone. An estimate is built in three steps: a model, a divergence, an optimisation.

### Model Choice

Assume a parametric form ${\htmlData{tip=18}{p_\theta}}$, with ${\htmlData{tip=17}{\theta}}$ the set of parameters. For example a Gaussian,

$$
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=3}{\mathbf x}};{\htmlData{tip=56}{\boldsymbol\mu}},{\htmlData{tip=57}{\Sigma}}),
\qquad
{\htmlData{tip=17}{\theta}}=\{{\htmlData{tip=56}{\boldsymbol\mu}},{\htmlData{tip=57}{\Sigma}}\},
\quad {\htmlData{tip=56}{\boldsymbol\mu}}\in{\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}},\ {\htmlData{tip=57}{\Sigma}}\in{\htmlData{tip=119}{\mathbb R}}^{{\htmlData{tip=11}{d}}\times {\htmlData{tip=11}{d}}}
$$

or a neural network, flexible enough to represent almost any density.

### Divergence

A **divergence** ${\htmlData{tip=22}{D}}({\htmlData{tip=13}{p_{\mathbf X}}}\Vert {\htmlData{tip=18}{p_\theta}})\geq0$ measures the mismatch between the truth and the model. It is zero if and only if (<abbr data-full="if and only if">iff</abbr>) they are equal, but it need not be symmetric, so it is not a distance. The standard one is built from surprise:

- **Information content** of an event ${\htmlData{tip=54}{A}}$: ${\htmlData{tip=20}{I(A)}}=-\log{\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=54}{A}})$ (here ${\htmlData{tip=20}{I}}$ is not an identity matrix). Rare events are surprising; certain ones carry nothing; for independent events it adds.
- **Entropy:** the average surprise of ${\htmlData{tip=2}{\mathbf X}}$ under its own distribution, ${\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}})=-\int {\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\log {\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}$.
- **Cross-entropy:** the average surprise when data come from ${\htmlData{tip=13}{p_{\mathbf X}}}$ but are scored with the model, ${\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}},{\htmlData{tip=18}{p_\theta}})=-\int {\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}$.
- **Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence:** the excess of one over the other,

$$
\boxed{
{\htmlData{tip=22}{D_{KL}}}({\htmlData{tip=13}{p_{\mathbf X}}}\,\Vert\,{\htmlData{tip=18}{p_\theta}})={\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}},{\htmlData{tip=18}{p_\theta}})-{\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}})=\int_{{\htmlData{tip=9}{\mathcal X}}}{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\log\frac{{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})}{{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})}\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}
}
$$

It is not symmetric, it is $\geq0$, and it is $0$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=18}{p_\theta}}={\htmlData{tip=13}{p_{\mathbf X}}}$. The truth goes first because then the average is taken under ${\htmlData{tip=13}{p_{\mathbf X}}}$, and that can be estimated from its samples.

> [!info] Expanded in [[Entropy and KL Divergence]]
> Each quantity built up from surprisal, and the three properties of <abbr data-full="Kullback–Leibler">KL</abbr> proved.

### Optimisation

Training chooses the parameters that minimise the divergence:

$$
\boxed{
{\htmlData{tip=23}{\theta^*}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ {\htmlData{tip=22}{D_{KL}}}({\htmlData{tip=13}{p_{\mathbf X}}}\,\Vert\,{\htmlData{tip=18}{p_\theta}})
}
$$

But ${\htmlData{tip=13}{p_{\mathbf X}}}$ is known only through ${\htmlData{tip=15}{\mathcal D}}$. Making this computable leads to maximum likelihood.

---

## Maximum Likelihood

### KL Minimisation → Maximum Likelihood

**Step 1: expand the <abbr data-full="Kullback–Leibler">KL</abbr>.** Split the log of the ratio into two integrals:

$$
{\htmlData{tip=23}{\theta^*}}
=
\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}
\left[
\underbrace{\int_{{\htmlData{tip=9}{\mathcal X}}}{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\log {\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}}_{-{\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}})}
\ \underbrace{-\int_{{\htmlData{tip=9}{\mathcal X}}}{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}}_{{\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}},\,{\htmlData{tip=18}{p_\theta}})}
\right]
$$

**Step 2: drop the first term.** It is the negative entropy of the truth and contains no ${\htmlData{tip=17}{\theta}}$, so it shifts every value of the objective equally and does not move the argmin. What is left is to minimise the cross-entropy, a negative term. Minimising $-{\htmlData{tip=53}{f}}$ is maximising ${\htmlData{tip=53}{f}}$:

$$
{\htmlData{tip=23}{\theta^*}}
=
\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ {\htmlData{tip=21}{H}}({\htmlData{tip=13}{p_{\mathbf X}}},{\htmlData{tip=18}{p_\theta}})
=
\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\int_{{\htmlData{tip=9}{\mathcal X}}}{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}
=
\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\ \underset{{\htmlData{tip=2}{\mathbf X}}\sim {\htmlData{tip=13}{p_{\mathbf X}}}}{{\htmlData{tip=120}{\mathbb E}}}\big[\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=2}{\mathbf X}})\big]
$$

The best model gives, on average, the highest log-probability to data from the truth.

**Step 3: replace the expectation by a sample average.** The expectation still needs ${\htmlData{tip=13}{p_{\mathbf X}}}$. But $\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_1}}),\ldots,\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_N}})$ are <abbr data-full="independent and identically distributed">i.i.d.</abbr> copies of $\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=2}{\mathbf X}})$, so by the weak law of large numbers, for each fixed ${\htmlData{tip=17}{\theta}}$,

$$
\frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_i}})\ \xrightarrow{\ \text{in probability}\ }\ \underset{{\htmlData{tip=2}{\mathbf X}}\sim {\htmlData{tip=13}{p_{\mathbf X}}}}{{\htmlData{tip=120}{\mathbb E}}}\big[\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=2}{\mathbf X}})\big]
\qquad\text{as }{\htmlData{tip=16}{N}}\to\infty
$$

Maximising the average instead gives an objective that can be computed:

$$
\boxed{
{\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}
=
\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\ \frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_i}})
\ \approx\
{\htmlData{tip=23}{\theta^*}}
}
$$

- ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_i}})$ is the **likelihood** of ${\htmlData{tip=82}{\mathbf x_i}}$: how probable the model finds it.
- ${\htmlData{tip=23}{\theta^*}}$ needs ${\htmlData{tip=13}{p_{\mathbf X}}}$; ${\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}$, the **maximum likelihood estimate (<abbr data-full="maximum likelihood estimation">MLE</abbr>)**, needs only the data.
- The average is the cross-entropy with the data in place of the truth. This is why cross-entropy is used as a training loss.

**Caution:** the weak law holds for each fixed ${\htmlData{tip=17}{\theta}}$, but ${\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}$ is chosen with the same data. That it approaches ${\htmlData{tip=23}{\theta^*}}$ needs the average to be close to the expectation for all ${\htmlData{tip=17}{\theta}}$ at once (uniform convergence).

### Joint Likelihood

The same estimator from a second view: the ${\htmlData{tip=17}{\theta}}$ under which the observed dataset is most probable. By independence, the **likelihood** of the dataset is a product, and its log is a sum:

$$
{\htmlData{tip=25}{L}}({\htmlData{tip=17}{\theta}})={\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_1}},\ldots,{\htmlData{tip=82}{\mathbf x_N}})=\prod_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_i}}),
\qquad
{\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})=\log {\htmlData{tip=25}{L}}({\htmlData{tip=17}{\theta}})=\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_i}})
$$

$\log$ is increasing and $\frac1{\htmlData{tip=16}{N}}>0$, so neither moves the maximum:

$$
\boxed{
{\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=25}{L}}({\htmlData{tip=17}{\theta}})=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\ \frac1{\htmlData{tip=16}{N}}\,{\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})
}
$$

The <abbr data-full="Kullback–Leibler">KL</abbr> route says *why* this is the right estimate; the joint likelihood says *what* it does. The log also avoids multiplying many small numbers.

### Maximum Likelihood in Practice

The argmax rarely has a closed form, so it is solved numerically, by gradient methods. The model is usually a simple family whose parameters come from a flexible function. For labelled data, a Gaussian whose mean is a learned **hypothesis function** ${\htmlData{tip=27}{h_\theta}}$:

$$
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=7}{y}}\mid{\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=19}{\mathcal N}}\big({\htmlData{tip=7}{y}};\,{\htmlData{tip=27}{h_\theta}}({\htmlData{tip=3}{\mathbf x}}),\,1\big)
$$

The flexibility lives in ${\htmlData{tip=27}{h_\theta}}$; the Gaussian makes the output a valid density.

### Regression via MLE

**Setup:** ${\htmlData{tip=15}{\mathcal D}}=\{({\htmlData{tip=82}{\mathbf x_i}},{\htmlData{tip=84}{y_i}})\}_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=121}{\mathbb P}}_{{\htmlData{tip=2}{\mathbf X}},{\htmlData{tip=5}{Y}}}$ with ${\htmlData{tip=84}{y_i}}\in{\htmlData{tip=119}{\mathbb R}}$. Model the label only, ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=7}{y}}\mid{\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=19}{\mathcal N}}\big({\htmlData{tip=7}{y}};{\htmlData{tip=27}{h_\theta}}({\htmlData{tip=3}{\mathbf x}}),1\big)$.

**Step 1: conditional <abbr data-full="maximum likelihood estimation">MLE</abbr>.** Steps 1–3 above carry over with ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=84}{y_i}}\mid{\htmlData{tip=82}{\mathbf x_i}})$ in place of ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=82}{\mathbf x_i}})$. Written as a minimisation:

$$
{\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ -\frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=84}{y_i}}\mid{\htmlData{tip=82}{\mathbf x_i}})
$$

**Step 2: take the log of the Gaussian.** The log of a product is a sum, and $\log$ undoes $\exp$:

$$
\log{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=7}{y}};{\htmlData{tip=55}{\mu}},1)=\log\frac{1}{\sqrt{2{\htmlData{tip=118}{\pi}}}}+\log {\htmlData{tip=117}{e}}^{-\frac12({\htmlData{tip=7}{y}}-{\htmlData{tip=55}{\mu}})^2}=-\frac12({\htmlData{tip=7}{y}}-{\htmlData{tip=55}{\mu}})^2-\frac12\log2{\htmlData{tip=118}{\pi}}
$$

so with ${\htmlData{tip=55}{\mu}}={\htmlData{tip=27}{h_\theta}}({\htmlData{tip=3}{\mathbf x}})$,

$$
-\frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=84}{y_i}}\mid{\htmlData{tip=82}{\mathbf x_i}})=\frac{1}{2{\htmlData{tip=16}{N}}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\big({\htmlData{tip=84}{y_i}}-{\htmlData{tip=27}{h_\theta}}({\htmlData{tip=82}{\mathbf x_i}})\big)^2+\frac12\log2{\htmlData{tip=118}{\pi}}
$$

**Step 3: drop what does not depend on ${\htmlData{tip=17}{\theta}}$:** the constant $\frac12\log2{\htmlData{tip=118}{\pi}}$ and the positive factor $\frac{1}{2{\htmlData{tip=16}{N}}}$.

$$
\boxed{
{\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ \sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\big({\htmlData{tip=84}{y_i}}-{\htmlData{tip=27}{h_\theta}}({\htmlData{tip=82}{\mathbf x_i}})\big)^2
}
$$

<abbr data-full="maximum likelihood estimation">MLE</abbr> with Gaussian noise is **least squares**: a distribution has turned into a loss. Any fixed variance gives the same answer, since it only rescales the sum.

> [!info] Expanded in [[Density Estimation and MLE]]
> Worked estimates: the Gaussian mean (the sample mean) and a categorical variable (relative frequencies).

---

## Risk Minimisation

Regression via <abbr data-full="maximum likelihood estimation">MLE</abbr> started from a distribution and arrived at a loss. **Risk minimisation** starts from the loss and looks for a function directly, without modelling a distribution.

**Setup:** ${\htmlData{tip=15}{\mathcal D}}=\{({\htmlData{tip=82}{\mathbf x_i}},{\htmlData{tip=83}{\mathbf y_i}})\}_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\overset{\text{i.i.d.}}{\sim}{\htmlData{tip=14}{\mathbb P_{\mathbf X,\mathbf Y}}}$, with ${\htmlData{tip=9}{\mathcal X}}={\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}$ and ${\htmlData{tip=10}{\mathcal Y}}={\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=52}{m}}$ or $\{1,\ldots,{\htmlData{tip=50}{K}}\}$.

**Goal:** a **hypothesis** ${\htmlData{tip=28}{h}}:{\htmlData{tip=9}{\mathcal X}}\to{\htmlData{tip=10}{\mathcal Y}}$ from a **hypothesis class** ${\htmlData{tip=29}{\mathcal H}}$, a set of candidate functions (at most, all of them).

### Loss Function

A **loss** ${\htmlData{tip=30}{\mathcal L}}:{\htmlData{tip=10}{\mathcal Y}}\times{\htmlData{tip=10}{\mathcal Y}}\to{\htmlData{tip=119}{\mathbb R}}^+$ is the penalty ${\htmlData{tip=30}{\mathcal L}}\big({\htmlData{tip=28}{h}}({\htmlData{tip=3}{\mathbf x}}),{\htmlData{tip=6}{\mathbf y}}\big)$ for predicting ${\htmlData{tip=28}{h}}({\htmlData{tip=3}{\mathbf x}})$ when the truth is ${\htmlData{tip=6}{\mathbf y}}$:

- **Squared error** (regression): ${\htmlData{tip=30}{\mathcal L}}\big({\htmlData{tip=28}{h}}({\htmlData{tip=3}{\mathbf x}}),{\htmlData{tip=6}{\mathbf y}}\big)=\Vert {\htmlData{tip=28}{h}}({\htmlData{tip=3}{\mathbf x}})-{\htmlData{tip=6}{\mathbf y}}\Vert^2$.
- **Zero-one** (classification): $0$ if ${\htmlData{tip=28}{h}}({\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=7}{y}}$, $1$ otherwise.
- **Log loss** (when the model outputs a distribution over labels): $-\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=7}{y}}\mid{\htmlData{tip=3}{\mathbf x}})$, the surprise at the true label.

### Risk

The **risk** is the expected loss on a fresh datapoint, and the best predictor minimises it:

$$
\boxed{
{\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})=\underset{({\htmlData{tip=2}{\mathbf X}},{\htmlData{tip=4}{\mathbf Y}})\sim{\htmlData{tip=14}{\mathbb P_{\mathbf X,\mathbf Y}}}}{{\htmlData{tip=120}{\mathbb E}}}\Big[{\htmlData{tip=30}{\mathcal L}}\big({\htmlData{tip=28}{h}}({\htmlData{tip=2}{\mathbf X}}),{\htmlData{tip=4}{\mathbf Y}}\big)\Big],
\qquad
{\htmlData{tip=33}{h^*}}=\underset{{\htmlData{tip=28}{h}}\in{\htmlData{tip=29}{\mathcal H}}}{\operatorname{argmin}}\ {\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})
}
$$

### Empirical Risk Minimisation

Same obstacle as with ${\htmlData{tip=23}{\theta^*}}$: ${\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})$ needs the unknown distribution. Same fix: average over the data. This is **empirical risk minimisation (<abbr data-full="empirical risk minimisation">ERM</abbr>)**:

$$
{\htmlData{tip=32}{\hat R}}({\htmlData{tip=28}{h}})=\frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}{\htmlData{tip=30}{\mathcal L}}\big({\htmlData{tip=28}{h}}({\htmlData{tip=82}{\mathbf x_i}}),{\htmlData{tip=83}{\mathbf y_i}}\big),
\qquad
\boxed{
{\htmlData{tip=34}{\hat h}}=\underset{{\htmlData{tip=28}{h}}\in{\htmlData{tip=29}{\mathcal H}}}{\operatorname{argmin}}\ {\htmlData{tip=32}{\hat R}}({\htmlData{tip=28}{h}})
}
$$

- By the weak law, ${\htmlData{tip=32}{\hat R}}({\htmlData{tip=28}{h}})\to {\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})$ for each fixed ${\htmlData{tip=28}{h}}$.
- But ${\htmlData{tip=34}{\hat h}}$ is chosen with the same data, so ${\htmlData{tip=34}{\hat h}}$ need not approach ${\htmlData{tip=33}{h^*}}$. If ${\htmlData{tip=29}{\mathcal H}}$ contains every function, ${\htmlData{tip=34}{\hat h}}$ can memorise ${\htmlData{tip=15}{\mathcal D}}$: ${\htmlData{tip=32}{\hat R}}({\htmlData{tip=34}{\hat h}})=0$ while ${\htmlData{tip=31}{R}}({\htmlData{tip=34}{\hat h}})$ stays large.

**Central question of learning:** when does ${\htmlData{tip=34}{\hat h}}\to {\htmlData{tip=33}{h^*}}$?

### ERM for Regression

Restrict ${\htmlData{tip=29}{\mathcal H}}$ to a parametric family, e.g. ${\htmlData{tip=27}{h_\theta}}({\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=17}{\theta}}^{\htmlData{tip=115}{T}}{\htmlData{tip=3}{\mathbf x}}$. With squared error the empirical risk is the **mean squared error**,

$$
{\htmlData{tip=35}{\hat\theta_{\text{ERM}}}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ \frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\big({\htmlData{tip=27}{h_\theta}}({\htmlData{tip=82}{\mathbf x_i}})-{\htmlData{tip=84}{y_i}}\big)^2
$$

which is the least-squares objective of regression via <abbr data-full="maximum likelihood estimation">MLE</abbr>:

$$
\boxed{
{\htmlData{tip=35}{\hat\theta_{\text{ERM}}}}={\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}
\quad\text{for}\quad
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=7}{y}}\mid{\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=19}{\mathcal N}}\big({\htmlData{tip=7}{y}};{\htmlData{tip=27}{h_\theta}}({\htmlData{tip=3}{\mathbf x}}),1\big)
}
$$

<abbr data-full="empirical risk minimisation">ERM</abbr> needs only a loss, not the distribution, but choosing squared error quietly assumes Gaussian noise.

### Log Loss: ERM Is MLE

The log loss makes this match general.

**Step 1: empirical risk.** With ${\htmlData{tip=30}{\mathcal L}}=-\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=7}{y}}\mid{\htmlData{tip=3}{\mathbf x}})$,

$$
{\htmlData{tip=32}{\hat R}}({\htmlData{tip=18}{p_\theta}})=-\frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=84}{y_i}}\mid{\htmlData{tip=82}{\mathbf x_i}})
$$

the negative average log-likelihood. So **<abbr data-full="empirical risk minimisation">ERM</abbr> with log loss is <abbr data-full="maximum likelihood estimation">MLE</abbr>**.

**Step 2: risk.** Average over ${\htmlData{tip=5}{Y}}$ at each ${\htmlData{tip=3}{\mathbf x}}$ first, then over ${\htmlData{tip=2}{\mathbf X}}$. The inner average is a cross-entropy between the true conditional and the model's:

$$
{\htmlData{tip=31}{R}}({\htmlData{tip=18}{p_\theta}})=\underset{{\htmlData{tip=2}{\mathbf X}}}{{\htmlData{tip=120}{\mathbb E}}}\Big[{\htmlData{tip=21}{H}}\big({\htmlData{tip=13}{p}}_{{\htmlData{tip=5}{Y}}\mid{\htmlData{tip=2}{\mathbf X}}},\ {\htmlData{tip=18}{p_\theta}}(\cdot\mid{\htmlData{tip=2}{\mathbf X}})\big)\Big]
$$

**Step 3: cross-entropy = <abbr data-full="Kullback–Leibler">KL</abbr> + entropy.** The entropy of the truth has no ${\htmlData{tip=17}{\theta}}$, so as in Step 2 of <abbr data-full="maximum likelihood estimation">MLE</abbr> it drops out:

$$
\boxed{
\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ {\htmlData{tip=31}{R}}({\htmlData{tip=18}{p_\theta}})=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmin}}\ \underset{{\htmlData{tip=2}{\mathbf X}}}{{\htmlData{tip=120}{\mathbb E}}}\Big[{\htmlData{tip=22}{D_{KL}}}\big({\htmlData{tip=13}{p}}_{{\htmlData{tip=5}{Y}}\mid{\htmlData{tip=2}{\mathbf X}}}\,\Vert\,{\htmlData{tip=18}{p_\theta}}(\cdot\mid{\htmlData{tip=2}{\mathbf X}})\big)\Big]
}
$$

Risk minimisation with log loss is divergence minimisation, and its sample version is <abbr data-full="maximum likelihood estimation">MLE</abbr>. Squared loss is the Gaussian special case.

---

## The Bayes Classifier

<abbr data-full="empirical risk minimisation">ERM</abbr> works without the distribution. A separate question: if ${\htmlData{tip=121}{\mathbb P}}_{{\htmlData{tip=2}{\mathbf X}},{\htmlData{tip=5}{Y}}}$ were known, which ${\htmlData{tip=28}{h}}$ would have the smallest true risk? Take two classes, ${\htmlData{tip=7}{y}}\in\{0,1\}$, and the zero-one loss. Write ${\htmlData{tip=36}{P_k}}={\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}})$ for the prior of class ${\htmlData{tip=51}{k}}$ and ${\htmlData{tip=37}{g_k}}({\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=36}{P_k}}\,{\htmlData{tip=13}{p}}_{{\htmlData{tip=2}{\mathbf X}}\mid {\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}}}({\htmlData{tip=3}{\mathbf x}})$ (${\htmlData{tip=37}{g_k}}$ is a weighted density, not a transformation). Consider

$$
\boxed{
{\htmlData{tip=38}{h_B}}({\htmlData{tip=3}{\mathbf x}})=
\begin{cases}
0 & \text{if } {\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=5}{Y}}=0\mid{\htmlData{tip=3}{\mathbf x}})>{\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=5}{Y}}=1\mid{\htmlData{tip=3}{\mathbf x}})\\
1 & \text{otherwise}
\end{cases}
}
$$

the **Bayes classifier**: pick the more probable class. By Bayes' rule, ${\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}}\mid{\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=37}{g_k}}({\htmlData{tip=3}{\mathbf x}})/{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})$, and the denominator is shared, so ${\htmlData{tip=38}{h_B}}$ says 1 exactly when ${\htmlData{tip=37}{g_1}}({\htmlData{tip=3}{\mathbf x}})\geq {\htmlData{tip=37}{g_0}}({\htmlData{tip=3}{\mathbf x}})$.

**Claim:** ${\htmlData{tip=31}{R}}({\htmlData{tip=38}{h_B}})\leq {\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})$ for every ${\htmlData{tip=28}{h}}\in{\htmlData{tip=29}{\mathcal H}}$.

> [!proof]- Proof via decision regions (6 steps)
> **Step 1: decision regions.** ${\htmlData{tip=39}{S_k(h)}}=\{{\htmlData{tip=3}{\mathbf x}}\in{\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}:{\htmlData{tip=28}{h}}({\htmlData{tip=3}{\mathbf x}})={\htmlData{tip=51}{k}}\}$, the points ${\htmlData{tip=28}{h}}$ labels ${\htmlData{tip=51}{k}}$. Every ${\htmlData{tip=3}{\mathbf x}}$ gets one label, so ${\htmlData{tip=39}{S_0}}({\htmlData{tip=28}{h}})\cap {\htmlData{tip=39}{S_1}}({\htmlData{tip=28}{h}})=\varnothing$ and ${\htmlData{tip=39}{S_0}}({\htmlData{tip=28}{h}})\cup {\htmlData{tip=39}{S_1}}({\htmlData{tip=28}{h}})={\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}$. These are regions of the whole space, because the true risk averages over every ${\htmlData{tip=3}{\mathbf x}}$.
>
> **Step 2: risk is a probability.** The zero-one loss is the indicator $\mathbf 1\{{\htmlData{tip=28}{h}}({\htmlData{tip=2}{\mathbf X}})\neq {\htmlData{tip=5}{Y}}\}$, a Bernoulli variable, and the expectation of an indicator is the probability of its event:
>
> $$
> {\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})={\htmlData{tip=121}{\mathbb P}}\big({\htmlData{tip=28}{h}}({\htmlData{tip=2}{\mathbf X}})\neq {\htmlData{tip=5}{Y}}\big)={\htmlData{tip=121}{\mathbb P}}\big({\htmlData{tip=2}{\mathbf X}}\in {\htmlData{tip=39}{S_1}}({\htmlData{tip=28}{h}}),\,{\htmlData{tip=5}{Y}}=0\big)+{\htmlData{tip=121}{\mathbb P}}\big({\htmlData{tip=2}{\mathbf X}}\in {\htmlData{tip=39}{S_0}}({\htmlData{tip=28}{h}}),\,{\htmlData{tip=5}{Y}}=1\big)
> $$
>
> **Step 3: condition on the label.** ${\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=54}{A}},\,{\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}})={\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}})\,{\htmlData{tip=121}{\mathbb P}}({\htmlData{tip=54}{A}}\mid {\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}})$, and a conditional probability is an integral of the class-conditional density:
>
> $$
> {\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})={\htmlData{tip=36}{P_0}}\int_{{\htmlData{tip=39}{S_1}}({\htmlData{tip=28}{h}})}{\htmlData{tip=13}{p}}_{{\htmlData{tip=2}{\mathbf X}}\mid {\htmlData{tip=5}{Y}}=0}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}+{\htmlData{tip=36}{P_1}}\int_{{\htmlData{tip=39}{S_0}}({\htmlData{tip=28}{h}})}{\htmlData{tip=13}{p}}_{{\htmlData{tip=2}{\mathbf X}}\mid {\htmlData{tip=5}{Y}}=1}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}=\int_{{\htmlData{tip=39}{S_1}}({\htmlData{tip=28}{h}})}{\htmlData{tip=37}{g_0}}\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}+\int_{{\htmlData{tip=39}{S_0}}({\htmlData{tip=28}{h}})}{\htmlData{tip=37}{g_1}}\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}
> $$
>
> **Step 4: one integrand per point.** The regions partition ${\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}$, so each ${\htmlData{tip=3}{\mathbf x}}$ is in exactly one integral: labelled 1 it costs ${\htmlData{tip=37}{g_0}}({\htmlData{tip=3}{\mathbf x}})$, labelled 0 it costs ${\htmlData{tip=37}{g_1}}({\htmlData{tip=3}{\mathbf x}})$. Either way the cost is at least $\min\big({\htmlData{tip=37}{g_0}}({\htmlData{tip=3}{\mathbf x}}),{\htmlData{tip=37}{g_1}}({\htmlData{tip=3}{\mathbf x}})\big)$.
>
> **Step 5: ${\htmlData{tip=38}{h_B}}$ always pays the minimum.** ${\htmlData{tip=38}{h_B}}$ says 1 exactly when ${\htmlData{tip=37}{g_1}}\geq {\htmlData{tip=37}{g_0}}$, and then pays ${\htmlData{tip=37}{g_0}}$, the smaller; it says 0 when ${\htmlData{tip=37}{g_0}}>{\htmlData{tip=37}{g_1}}$, and then pays ${\htmlData{tip=37}{g_1}}$.
>
> **Step 6: integrate.**
>
> $$
> {\htmlData{tip=31}{R}}({\htmlData{tip=38}{h_B}})=\int_{{\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}}}\min\big({\htmlData{tip=37}{g_0}}({\htmlData{tip=3}{\mathbf x}}),{\htmlData{tip=37}{g_1}}({\htmlData{tip=3}{\mathbf x}})\big)\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}\ \leq\ {\htmlData{tip=31}{R}}({\htmlData{tip=28}{h}})\qquad\forall {\htmlData{tip=28}{h}}\in{\htmlData{tip=29}{\mathcal H}}
> $$
>
> $\blacksquare$

So ${\htmlData{tip=38}{h_B}}$ minimises the probability of misclassification. Its risk, the **Bayes risk** $\int\min({\htmlData{tip=37}{g_0}},{\htmlData{tip=37}{g_1}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=3}{\mathbf x}}$, is a floor no classifier can beat: zero only if the classes never overlap; where they overlap, ${\htmlData{tip=38}{h_B}}$ gives up the smaller mass.

### Back to Density Estimation

${\htmlData{tip=38}{h_B}}$ is built from densities: the priors ${\htmlData{tip=36}{P_k}}$ and the class-conditionals ${\htmlData{tip=13}{p}}_{{\htmlData{tip=2}{\mathbf X}}\mid {\htmlData{tip=5}{Y}}={\htmlData{tip=51}{k}}}$. Each can be estimated by <abbr data-full="maximum likelihood estimation">MLE</abbr>, the priors by class frequencies and each class-conditional by fitting ${\htmlData{tip=13}{p}}_{{\htmlData{tip=17}{\theta_k}}}$ to that class's points. Plugging the estimates in gives a classifier:

$$
{\htmlData{tip=86}{\hat h_B}}({\htmlData{tip=3}{\mathbf x}})=\underset{{\htmlData{tip=51}{k}}}{\operatorname{argmax}}\ {\htmlData{tip=87}{\hat P_k}}\,{\htmlData{tip=13}{p}}_{{\htmlData{tip=88}{\hat\theta_k}}}({\htmlData{tip=3}{\mathbf x}})
$$

The best risk minimiser is made of divergence minimisers, and it is only as good as the density estimates. A single Gaussian per class is often not good enough.

> [!info] Expanded in [[Risk Minimisation and Bayes Classifier|Bayes Optimal Predictors]]
> The same idea for any loss and any number of classes: cost thresholds, Gaussian boundaries, minimax rules for unknown priors, and the best predictor for regression losses.

---

## Mixture Models and EM

Real data are often multi-modal, with several peaks. A single Gaussian fitted by <abbr data-full="maximum likelihood estimation">MLE</abbr> puts its mean between them. A **Gaussian mixture model (<abbr data-full="Gaussian mixture model">GMM</abbr>)** adds ${\htmlData{tip=40}{M}}$ weighted Gaussians instead:

$$
\boxed{
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})=\sum_{{\htmlData{tip=81}{j}}=1}^{\htmlData{tip=40}{{M}}}{\htmlData{tip=41}{\alpha_j}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=3}{\mathbf x}};{\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}}),
\qquad
{\htmlData{tip=41}{\alpha_j}}\geq0,\ \ \sum_{\htmlData{tip=81}{j}}{\htmlData{tip=41}{\alpha_j}}=1
}
$$

Here ${\htmlData{tip=40}{M}}$ is the number of components (not a moment generating function) and ${\htmlData{tip=41}{\alpha_j}}$ the **mixing weights** (not the gamma shape parameter). The constraints on ${\htmlData{tip=41}{\alpha_j}}$ make ${\htmlData{tip=18}{p_\theta}}$ integrate to 1. With enough components a <abbr data-full="Gaussian mixture model">GMM</abbr> can approximate any continuous density.

> **<abbr data-full="Gaussian mixture models">GMMs</abbr> are universal density approximators, and the Bayes classifier is optimal. Why not stop here?**
> The **curse of dimensionality**: in high dimensions the number of components, and of samples needed to fit them, grows exponentially with ${\htmlData{tip=11}{d}}$. See [[Curse of Dimensionality]].

### Why the MLE Is Hard

The log-likelihood

$$
{\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})=\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log\sum_{{\htmlData{tip=81}{j}}=1}^{\htmlData{tip=40}{{M}}}{\htmlData{tip=41}{\alpha_j}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}})
$$

has a **log of a sum**, so the log no longer cancels the exponentials as it did for one Gaussian. Setting the gradient in ${\htmlData{tip=42}{\boldsymbol\mu_j}}$ to zero gives

$$
{\htmlData{tip=42}{\boldsymbol\mu_j}}=\frac{\sum_{\htmlData{tip=80}{i}}{\htmlData{tip=47}{\gamma_{ij}}}\,{\htmlData{tip=82}{\mathbf x_i}}}{\sum_{\htmlData{tip=80}{i}}{\htmlData{tip=47}{\gamma_{ij}}}},
\qquad
{\htmlData{tip=47}{\gamma_{ij}}}=\frac{{\htmlData{tip=41}{\alpha_j}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}})}{\sum_{{\htmlData{tip=66}{l}}=1}^{\htmlData{tip=40}{{M}}}{\htmlData{tip=67}{\alpha_l}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=68}{\boldsymbol\mu_l}},{\htmlData{tip=69}{\Sigma_l}})}
$$

a mean of the data weighted by **responsibilities** ${\htmlData{tip=47}{\gamma_{ij}}}$, how much component ${\htmlData{tip=81}{j}}$ explains point ${\htmlData{tip=80}{i}}$ (${\htmlData{tip=47}{\gamma}}$ here is not a skewness). But the ${\htmlData{tip=47}{\gamma_{ij}}}$ depend on all the parameters, so the equation is circular. If we knew which component produced each point, the problem would split into ${\htmlData{tip=40}{M}}$ separate Gaussian fits.

### Latent Variables

**Idea:** give the missing information a name. A **latent** (hidden) variable is a random variable that is part of the model but never observed. For every datapoint ${\htmlData{tip=82}{\mathbf x_i}}$ the model adds an unobserved ${\htmlData{tip=85}{\mathbf z_i}}$, discrete (which group) or continuous (a lower-dimensional summary), and dependent on ${\htmlData{tip=82}{\mathbf x_i}}$, or it would say nothing about it.

**The model is the joint**, built in the order a point would be generated: draw ${\htmlData{tip=44}{\mathbf z}}$ from the **prior** ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}})$, then ${\htmlData{tip=3}{\mathbf x}}$ from the **conditional** ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}}\mid{\htmlData{tip=44}{\mathbf z}})$:

$$
\boxed{
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})={\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}})\,{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}}\mid{\htmlData{tip=44}{\mathbf z}})
}
$$

Two more densities follow from it:

1. **Marginal**, or **evidence**: only ${\htmlData{tip=3}{\mathbf x}}$ is observed, so the likelihood needs the density of ${\htmlData{tip=3}{\mathbf x}}$ alone. Sum out ${\htmlData{tip=44}{\mathbf z}}$ (law of total probability; an integral if ${\htmlData{tip=44}{\mathbf z}}$ is continuous):

$$
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})=\sum_{{\htmlData{tip=44}{\mathbf z}}}{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})
$$

2. **Posterior**: what an observed ${\htmlData{tip=3}{\mathbf x}}$ says about ${\htmlData{tip=44}{\mathbf z}}$. By Bayes' rule, the joint divided by the marginal:

$$
\boxed{
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}}\mid{\htmlData{tip=3}{\mathbf x}})=\frac{{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}})\,{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}}\mid{\htmlData{tip=44}{\mathbf z}})}{{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})}
}
$$

For a discrete ${\htmlData{tip=44}{\mathbf z}}$ with few values, the denominator is a short sum, so the posterior can be computed.

**Why it helps:** if ${\htmlData{tip=44}{\mathbf z}}$ were observed, $\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})=\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}})+\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}}\mid{\htmlData{tip=44}{\mathbf z}})$ would be a **sum of logs**, each simple. Only ${\htmlData{tip=3}{\mathbf x}}$ is observed, so $\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})=\log\sum_{{\htmlData{tip=44}{\mathbf z}}}{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})$ is a **log of a sum**. The rest of this section turns the second into the first.

**The <abbr data-full="Gaussian mixture model">GMM</abbr> as a latent variable model.** Let ${\htmlData{tip=45}{z}}\in\{1,\ldots,{\htmlData{tip=40}{M}}\}$ be the component that produced the point:

$$
{\htmlData{tip=45}{z}}\sim\operatorname{Categorical}({\htmlData{tip=41}{\alpha_1}},\ldots,{\htmlData{tip=41}{\alpha_M}}),
\quad
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}})={\htmlData{tip=41}{\alpha_j}};
\qquad
{\htmlData{tip=3}{\mathbf x}}\mid {\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}}\ \sim\ {\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}})
$$

$$
{\htmlData{tip=17}{\theta}}=\{{\htmlData{tip=41}{\alpha_1}},\ldots,{\htmlData{tip=41}{\alpha_M}},\ {\htmlData{tip=42}{\boldsymbol\mu_1}},\ldots,{\htmlData{tip=42}{\boldsymbol\mu_M}},\ {\htmlData{tip=43}{\Sigma_1}},\ldots,{\htmlData{tip=43}{\Sigma_M}}\}
$$

$$
0\leq{\htmlData{tip=41}{\alpha_j}}\leq1,\ \ {\htmlData{tip=42}{\boldsymbol\mu_j}}\in{\htmlData{tip=119}{\mathbb R}}^{\htmlData{tip=11}{d}},\ \ {\htmlData{tip=43}{\Sigma_j}}\in{\htmlData{tip=119}{\mathbb R}}^{{\htmlData{tip=11}{d}}\times {\htmlData{tip=11}{d}}}
$$

To produce a point: roll an ${\htmlData{tip=40}{M}}$-sided die with face probabilities ${\htmlData{tip=41}{\alpha_j}}$, then draw ${\htmlData{tip=3}{\mathbf x}}$ from that face's Gaussian.

1. **Joint:** ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}})={\htmlData{tip=18}{p_\theta}}({\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}})\,{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}}\mid {\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}})={\htmlData{tip=41}{\alpha_j}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=3}{\mathbf x}};{\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}})$.
2. **Marginal:** summing the joint over ${\htmlData{tip=81}{j}}$ gives $\sum_{\htmlData{tip=81}{j}}{\htmlData{tip=41}{\alpha_j}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=3}{\mathbf x}};{\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}})$, exactly the <abbr data-full="Gaussian mixture model">GMM</abbr>.
3. **Posterior:** Bayes' rule, with the marginal as the denominator,

$$
\boxed{
{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}}\mid{\htmlData{tip=82}{\mathbf x_i}})=\frac{{\htmlData{tip=41}{\alpha_j}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=42}{\boldsymbol\mu_j}},{\htmlData{tip=43}{\Sigma_j}})}{\sum_{{\htmlData{tip=66}{l}}=1}^{\htmlData{tip=40}{{M}}}{\htmlData{tip=67}{\alpha_l}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=68}{\boldsymbol\mu_l}},{\htmlData{tip=69}{\Sigma_l}})}={\htmlData{tip=47}{\gamma_{ij}}}
}
$$

The responsibilities are the posterior of the latent. A sum of ${\htmlData{tip=40}{M}}$ terms, so it is computable.

### Evidence Lower Bound

Work with one datapoint, ${\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})=\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}})=\log\sum_{{\htmlData{tip=44}{\mathbf z}}}{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})$. (For the dataset, sum over ${\htmlData{tip=80}{i}}$.) Multiply each term by $\frac{{\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})}{{\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})}=1$, for any distribution ${\htmlData{tip=46}{q}}$ over ${\htmlData{tip=44}{\mathbf z}}$, so the sum becomes an expectation under ${\htmlData{tip=46}{q}}$. Then apply Jensen's inequality ($\log$ is concave, so $\log{\htmlData{tip=120}{\mathbb E}}\geq{\htmlData{tip=120}{\mathbb E}}\log$):

$$
\boxed{
{\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})=\log{\htmlData{tip=120}{\mathbb E}}_{{\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})}\Big[\frac{{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})}{{\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})}\Big]
\ \geq\
{\htmlData{tip=120}{\mathbb E}}_{{\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})}\Big[\log\frac{{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})}{{\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})}\Big]\triangleq {\htmlData{tip=49}{F_\theta(q)}}
}
$$

${\htmlData{tip=49}{F_\theta(q)}}$ is computable, because it has "sum of logs" type terms: the log acts on the joint, $\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}})+\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}}\mid{\htmlData{tip=44}{\mathbf z}})-\log {\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})$. It is a lower bound on the log-likelihood, or evidence: the **evidence lower bound (<abbr data-full="evidence lower bound">ELBO</abbr>)**.

**When is it tight?** The gap is a Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) divergence:

$$
\boxed{
{\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})-{\htmlData{tip=49}{F_\theta(q)}}={\htmlData{tip=22}{D_{KL}}}\big({\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})\,\Vert\,{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}}\mid{\htmlData{tip=3}{\mathbf x}})\big)\ \geq0
}
$$

It is 0 <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=46}{q}}$ equals the posterior, ${\htmlData{tip=64}{q^*}}({\htmlData{tip=44}{\mathbf z}})={\htmlData{tip=18}{p_\theta}}({\htmlData{tip=44}{\mathbf z}}\mid{\htmlData{tip=3}{\mathbf x}})$. **So the bound is made tight by computing the posterior.** If it is computable, as for a <abbr data-full="Gaussian mixture model">GMM</abbr>, use it; else, optimise ${\htmlData{tip=46}{q}}({\htmlData{tip=44}{\mathbf z}})$ over a simpler family. For a dataset, each point gets its own ${\htmlData{tip=65}{q_i}}$, its own posterior.

### Expectation–Maximisation

**Formulation:** replace the hard problem by one over the bound, with two arguments:

$$
\underbrace{\max_{\htmlData{tip=17}{{\theta}}}\ {\htmlData{tip=26}{\ell}}({\htmlData{tip=17}{\theta}})}_{\text{original}}
\qquad\longrightarrow\qquad
\underbrace{\max_{{\htmlData{tip=17}{\theta}},\,{\htmlData{tip=46}{q}}}\ {\htmlData{tip=49}{F_\theta(q)}}}_{\text{modified}}
$$

**Expectation–maximisation (<abbr data-full="expectation–maximisation">EM</abbr>)** maximises over the two arguments in turn. ${\htmlData{tip=46}{q}}$ and ${\htmlData{tip=49}{F_\theta(q)}}$ can be evaluated at different values of ${\htmlData{tip=17}{\theta}}$: compute ${\htmlData{tip=46}{q}}$ as the posterior at the current ${\htmlData{tip=59}{\theta^t}}$ and freeze it, and leave the ${\htmlData{tip=17}{\theta}}$ inside ${\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})$ free.

**Algorithm:** initialise ${\htmlData{tip=60}{\theta^0}}$. For ${\htmlData{tip=58}{t}}=0,1,2,\ldots$ until convergence:

1. **E-step:** compute the posterior ${\htmlData{tip=63}{q^{t+1}}}({\htmlData{tip=44}{\mathbf z}})={\htmlData{tip=62}{p_{\theta^t}}}({\htmlData{tip=44}{\mathbf z}}\mid{\htmlData{tip=3}{\mathbf x}})$, which makes the bound tight at ${\htmlData{tip=59}{\theta^t}}$, and form ${\htmlData{tip=49}{F_\theta}}({\htmlData{tip=63}{q^{t+1}}})={\htmlData{tip=120}{\mathbb E}}_{{\htmlData{tip=63}{q^{t+1}}}}\Big[\log\frac{{\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})}{{\htmlData{tip=63}{q^{t+1}}}({\htmlData{tip=44}{\mathbf z}})}\Big]$.
2. **M-step:** ${\htmlData{tip=61}{\theta^{t+1}}}=\operatorname{argmax}_{\htmlData{tip=17}{\theta}}\ {\htmlData{tip=49}{F_\theta}}({\htmlData{tip=63}{q^{t+1}}})$. The $-\log {\htmlData{tip=63}{q^{t+1}}}$ part has no ${\htmlData{tip=17}{\theta}}$, so this maximises ${\htmlData{tip=120}{\mathbb E}}_{{\htmlData{tip=63}{q^{t+1}}}}\big[\log {\htmlData{tip=18}{p_\theta}}({\htmlData{tip=3}{\mathbf x}},{\htmlData{tip=44}{\mathbf z}})\big]$: the log acts on the joint, with no sum inside.

**Guarantee:** the bound is tight at ${\htmlData{tip=59}{\theta^t}}$, the M-step raises it, and it never exceeds ${\htmlData{tip=26}{\ell}}$, so the likelihood never decreases:

$$
\boxed{
{\htmlData{tip=26}{\ell}}({\htmlData{tip=61}{\theta^{t+1}}})\ \geq\ {\htmlData{tip=49}{F}}_{{\htmlData{tip=61}{\theta^{t+1}}}}({\htmlData{tip=63}{q^{t+1}}})\ \geq\ {\htmlData{tip=49}{F}}_{{\htmlData{tip=59}{\theta^t}}}({\htmlData{tip=63}{q^{t+1}}})\ =\ {\htmlData{tip=26}{\ell}}({\htmlData{tip=59}{\theta^t}})
}
$$

<abbr data-full="expectation–maximisation">EM</abbr> climbs to a local maximum, which depends on ${\htmlData{tip=60}{\theta^0}}$.

> [!info] Expanded in [[Latent Variables and EM]]
> Every step derived: the marginal and posterior, the <abbr data-full="evidence lower bound">ELBO</abbr> by Jensen, the gap as a <abbr data-full="Kullback–Leibler">KL</abbr> divergence, and the proof that <abbr data-full="expectation–maximisation">EM</abbr> never lowers the likelihood.

**For a <abbr data-full="Gaussian mixture model">GMM</abbr>**, the E-step computes the responsibilities at the current parameters,

$$
{\htmlData{tip=70}{\gamma_{ij}^t}}={\htmlData{tip=62}{p_{\theta^t}}}({\htmlData{tip=45}{z}}={\htmlData{tip=81}{j}}\mid{\htmlData{tip=82}{\mathbf x_i}})=\frac{{\htmlData{tip=71}{\alpha_j^t}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=72}{\boldsymbol\mu_j^t}},{\htmlData{tip=73}{\Sigma_j^t}})}{\sum_{{\htmlData{tip=66}{l}}=1}^{\htmlData{tip=40}{{M}}}{\htmlData{tip=74}{\alpha_l^t}}\,{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=82}{\mathbf x_i}};{\htmlData{tip=75}{\boldsymbol\mu_l^t}},{\htmlData{tip=76}{\Sigma_l^t}})}
$$

and the M-step has a closed form, with ${\htmlData{tip=48}{N_j}}=\sum_{\htmlData{tip=80}{i}}{\htmlData{tip=70}{\gamma_{ij}^t}}$:

| Parameter   | Update                                                                                                  | Weighted version of  |
| ----------- | ------------------------------------------------------------------------------------------------------- | -------------------- |
| Weights     | ${\htmlData{tip=77}{\alpha_j^{t+1}}}={\htmlData{tip=48}{N_j}}/{\htmlData{tip=16}{N}}$                                                                                        | relative frequency   |
| Means       | ${\htmlData{tip=78}{\boldsymbol\mu_j^{t+1}}}=\frac{1}{{\htmlData{tip=48}{N_j}}}\sum_{\htmlData{tip=80}{i}}{\htmlData{tip=70}{\gamma_{ij}^t}}{\htmlData{tip=82}{\mathbf x_i}}$                                           | sample mean          |
| Covariances | ${\htmlData{tip=79}{\Sigma_j^{t+1}}}=\frac{1}{{\htmlData{tip=48}{N_j}}}\sum_{\htmlData{tip=80}{i}}{\htmlData{tip=70}{\gamma_{ij}^t}}({\htmlData{tip=82}{\mathbf x_i}}-{\htmlData{tip=78}{\boldsymbol\mu_j^{t+1}}})({\htmlData{tip=82}{\mathbf x_i}}-{\htmlData{tip=78}{\boldsymbol\mu_j^{t+1}}})^{\htmlData{tip=115}{T}}$ | sample covariance    |

The mean update is the circular equation from [[#Why the MLE Is Hard|Why the MLE Is Hard]], with the responsibilities frozen at ${\htmlData{tip=59}{\theta^t}}$. <abbr data-full="expectation–maximisation">EM</abbr> solves it by going round the circle one step at a time.

**K-means as a limit.** Give every component the same fixed covariance ${\htmlData{tip=89}{\sigma^2}}{\htmlData{tip=90}{I_d}}$ (${\htmlData{tip=90}{I_d}}$ the ${\htmlData{tip=11}{d}}\times {\htmlData{tip=11}{d}}$ identity) and let ${\htmlData{tip=89}{\sigma^2}}\to0$. The Gaussians' shared constant cancels in ${\htmlData{tip=47}{\gamma_{ij}}}$, and the term of the nearest mean dominates every sum, so ${\htmlData{tip=47}{\gamma_{ij}}}\to1$ for the nearest component and $0$ for the rest:

1. the E-step becomes "assign each point to the cluster ${\htmlData{tip=91}{\mathcal C_j}}$ of its nearest mean";
2. the mean update becomes "move each mean to the average of its cluster".

That is **K-means** clustering. It minimises the within-cluster sum of squares,

$$
{\htmlData{tip=92}{W}}=\sum_{{\htmlData{tip=81}{j}}=1}^{\htmlData{tip=40}{{M}}}\sum_{{\htmlData{tip=82}{\mathbf x_i}}\in{\htmlData{tip=91}{\mathcal C_j}}}\lVert{\htmlData{tip=82}{\mathbf x_i}}-{\htmlData{tip=42}{\boldsymbol\mu_j}}\rVert^2
$$

<abbr data-full="expectation–maximisation">EM</abbr> for a <abbr data-full="Gaussian mixture model">GMM</abbr> is its soft version: fractional assignments and clusters of any shape.

> [!info] Expanded in [[Mixture Models and EM]]
> The <abbr data-full="Gaussian mixture model">GMM</abbr> worked in full: <abbr data-full="expectation–maximisation">EM</abbr> one datapoint at a time with every update derived, and the K-means limit.

---

## Bayesian Estimation

Back to the recipe of [[#Density Estimation|Density Estimation]]: a model, a divergence, an optimisation. Everything so far kept the model ${\htmlData{tip=18}{p_\theta}}$ and solved the optimisation by [[#Maximum Likelihood|Maximum Likelihood]]. Bayesian estimation keeps the model and changes what is optimised.

The <abbr data-full="maximum likelihood estimation">MLE</abbr> treats ${\htmlData{tip=17}{\theta}}$ as a fixed unknown and uses only the data. With little data it can be far off: a coin that gives ${\htmlData{tip=15}{\mathcal D}}=\{1,1,1,0\}$ has ${\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}=\frac34$, even when there is good reason to believe the coin is close to fair.

**Idea:** treat ${\htmlData{tip=17}{\theta}}$ itself as a random variable, with a **prior** ${\htmlData{tip=93}{p(\theta)}}$ that encodes the belief before any data are seen. (The prior's randomness comes from a different experiment from the one that generates the data.) Bayes' rule updates the prior with the likelihood:

$$
\boxed{
{\htmlData{tip=94}{p(\theta\mid\mathcal D)}}=\frac{{\htmlData{tip=95}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=93}{p(\theta)}}}{{\htmlData{tip=96}{p(\mathcal D)}}}\ \propto\ {\htmlData{tip=95}{p(\mathcal D\mid\theta)}}\,{\htmlData{tip=93}{p(\theta)}},
\qquad
{\htmlData{tip=95}{p(\mathcal D\mid\theta)}}=\prod_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}{\htmlData{tip=97}{p(x_i\mid\theta)}}
}
$$

The **posterior** ${\htmlData{tip=94}{p(\theta\mid\mathcal D)}}$ is the belief after seeing the data. ${\htmlData{tip=96}{p(\mathcal D)}}$ does not depend on ${\htmlData{tip=17}{\theta}}$, so it does not move the maximum and can be dropped.

**MAP estimate.** The maximum a posteriori (MAP) estimate is the mode of the posterior. Take logs, which turn the product into a sum:

$$
\boxed{
{\htmlData{tip=100}{\hat\theta_{\text{MAP}}}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\ {\htmlData{tip=94}{p(\theta\mid\mathcal D)}}=\underset{{\htmlData{tip=17}{\theta}}}{\operatorname{argmax}}\Big[\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}\log {\htmlData{tip=97}{p(x_i\mid\theta)}}+\log {\htmlData{tip=93}{p(\theta)}}\Big]
}
$$

This is the <abbr data-full="maximum likelihood estimation">MLE</abbr> objective plus one log-prior term. A uniform prior adds a constant, so then MAP = <abbr data-full="maximum likelihood estimation">MLE</abbr>. As ${\htmlData{tip=16}{N}}$ grows the sum of ${\htmlData{tip=16}{N}}$ terms outweighs the single prior term, and MAP approaches <abbr data-full="maximum likelihood estimation">MLE</abbr>.

**Example: a coin.** Each ${\htmlData{tip=99}{x_i}}\in\{0,1\}$ is Bernoulli: ${\htmlData{tip=98}{p(x\mid\theta)}}={\htmlData{tip=17}{\theta}}^{\htmlData{tip=1}{{x}}}(1-{\htmlData{tip=17}{\theta}})^{1-{\htmlData{tip=1}{x}}}$. As the prior take a Beta distribution, with shape parameters ${\htmlData{tip=101}{\alpha}},{\htmlData{tip=102}{\beta}}>0$ chosen by the user (not mixing weights ${\htmlData{tip=41}{\alpha_j}}$):

$$
{\htmlData{tip=93}{p(\theta)}}=\frac{{\htmlData{tip=122}{\Gamma}}({\htmlData{tip=101}{\alpha}}+{\htmlData{tip=102}{\beta}})}{{\htmlData{tip=122}{\Gamma}}({\htmlData{tip=101}{\alpha}}){\htmlData{tip=122}{\Gamma}}({\htmlData{tip=102}{\beta}})}\,{\htmlData{tip=17}{\theta}}^{{\htmlData{tip=101}{\alpha}}-1}(1-{\htmlData{tip=17}{\theta}})^{{\htmlData{tip=102}{\beta}}-1},
\qquad
0\leq{\htmlData{tip=17}{\theta}}\leq1
$$

With ${\htmlData{tip=103}{n_1}}$ ones and ${\htmlData{tip=104}{n_0}}$ zeros among the ${\htmlData{tip=16}{N}}$ tosses, the likelihood is ${\htmlData{tip=17}{\theta}}^{{\htmlData{tip=103}{n_1}}}(1-{\htmlData{tip=17}{\theta}})^{{\htmlData{tip=104}{n_0}}}$. Multiplying by the prior adds the exponents:

$$
{\htmlData{tip=94}{p(\theta\mid\mathcal D)}}\ \propto\ {\htmlData{tip=17}{\theta}}^{{\htmlData{tip=103}{n_1}}+{\htmlData{tip=101}{\alpha}}-1}(1-{\htmlData{tip=17}{\theta}})^{{\htmlData{tip=104}{n_0}}+{\htmlData{tip=102}{\beta}}-1}
$$

The posterior is again a Beta, $\operatorname{Beta}({\htmlData{tip=103}{n_1}}+{\htmlData{tip=101}{\alpha}},\ {\htmlData{tip=104}{n_0}}+{\htmlData{tip=102}{\beta}})$. A prior whose posterior stays in its own family is called a **conjugate prior**. Setting the derivative of the log-posterior to zero gives its mode:

$$
\boxed{
{\htmlData{tip=100}{\hat\theta_{\text{MAP}}}}=\frac{{\htmlData{tip=103}{n_1}}+{\htmlData{tip=101}{\alpha}}-1}{{\htmlData{tip=16}{N}}+{\htmlData{tip=101}{\alpha}}+{\htmlData{tip=102}{\beta}}-2},
\qquad
{\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}=\frac{{\htmlData{tip=103}{n_1}}}{{\htmlData{tip=16}{N}}}
}
$$

The prior acts like ${\htmlData{tip=101}{\alpha}}-1$ extra ones and ${\htmlData{tip=102}{\beta}}-1$ extra zeros. For ${\htmlData{tip=15}{\mathcal D}}=\{1,1,1,0\}$:

- ${\htmlData{tip=101}{\alpha}}={\htmlData{tip=102}{\beta}}=2$, a bump at $\frac12$: ${\htmlData{tip=100}{\hat\theta_{\text{MAP}}}}=\frac{3+1}{4+2}=\frac23$, pulled from $\frac34$ toward $\frac12$;
- ${\htmlData{tip=101}{\alpha}}={\htmlData{tip=102}{\beta}}=1$, the uniform prior: ${\htmlData{tip=100}{\hat\theta_{\text{MAP}}}}=\frac34={\htmlData{tip=24}{\hat\theta_{\text{MLE}}}}$.

> [!info] Expanded in [[Bayesian Estimation and MAP]]
> The posterior and the MAP derivative step by step, conjugacy, and how the prior's pull fades as ${\htmlData{tip=16}{N}}$ grows.

---

## Non-Parametric Density Estimation

Every estimate so far, maximum likelihood and MAP alike, starts from the first step of [[#Density Estimation|Density Estimation]]: choose a model ${\htmlData{tip=18}{p_\theta}}$, then fit ${\htmlData{tip=17}{\theta}}$. If the model is wrong, as a single Gaussian is for multi-modal data, no amount of data fixes it. **Non-parametric** methods drop the model step: they estimate the density at a point ${\htmlData{tip=3}{\mathbf x}}$ directly from the data near ${\htmlData{tip=3}{\mathbf x}}$, with no assumed form.

**Idea.** Take a small region ${\htmlData{tip=105}{\mathcal R}}$ around ${\htmlData{tip=3}{\mathbf x}}$, with volume ${\htmlData{tip=106}{V}}$.

1. A point lands in ${\htmlData{tip=105}{\mathcal R}}$ with probability ${\htmlData{tip=107}{P_{\mathcal R}}}=\int_{{\htmlData{tip=105}{\mathcal R}}}{\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=108}{\mathbf x'}})\,{\htmlData{tip=116}{d}}{\htmlData{tip=108}{\mathbf x'}}$.
2. Whether each datapoint lands in ${\htmlData{tip=105}{\mathcal R}}$ is a Bernoulli trial with success probability ${\htmlData{tip=107}{P_{\mathcal R}}}$. If ${\htmlData{tip=109}{N_{\mathcal R}}}$ of the ${\htmlData{tip=16}{N}}$ points land in it, the <abbr data-full="maximum likelihood estimation">MLE</abbr> of ${\htmlData{tip=107}{P_{\mathcal R}}}$ is the relative frequency ${\htmlData{tip=109}{N_{\mathcal R}}}/{\htmlData{tip=16}{N}}$.
3. If ${\htmlData{tip=105}{\mathcal R}}$ is small, ${\htmlData{tip=13}{p_{\mathbf X}}}$ is nearly constant over it, so ${\htmlData{tip=107}{P_{\mathcal R}}}\approx {\htmlData{tip=13}{p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})\,{\htmlData{tip=106}{V}}$.

Equating 2 and 3:

$$
\boxed{
{\htmlData{tip=110}{\hat p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})=\frac{{\htmlData{tip=109}{N_{\mathcal R}}}}{{\htmlData{tip=16}{N}}\,{\htmlData{tip=106}{V}}}
}
$$

This is a histogram in ${\htmlData{tip=11}{d}}$ dimensions. There are two ways to use it:

| Fix | Vary | Method |
| --- | --- | --- |
| the volume ${\htmlData{tip=106}{V}}$ | count ${\htmlData{tip=109}{N_{\mathcal R}}}$ | Parzen windows (below) |
| the count ${\htmlData{tip=109}{N_{\mathcal R}}}$ | grow ${\htmlData{tip=106}{V}}$ until ${\htmlData{tip=105}{\mathcal R}}$ holds ${\htmlData{tip=109}{N_{\mathcal R}}}$ points | nearest-neighbour estimate |

**Parzen window estimate.** Let ${\htmlData{tip=105}{\mathcal R}}$ be the hypercube of side ${\htmlData{tip=111}{s}}$ centred at ${\htmlData{tip=3}{\mathbf x}}$, so ${\htmlData{tip=106}{V}}={\htmlData{tip=111}{s}}^{\htmlData{tip=11}{d}}$. A **window function** tests whether a point is inside:

$$
{\htmlData{tip=112}{\varphi}}({\htmlData{tip=113}{\mathbf u}})=\begin{cases}1 & {\htmlData{tip=114}{\lVert\mathbf u\rVert_\infty}}\leq\frac12\ \ \text{(every coordinate of }{\htmlData{tip=113}{\mathbf u}}\text{ within }\pm\tfrac12)\\ 0 & \text{otherwise}\end{cases}
$$

${\htmlData{tip=112}{\varphi}}\big(\frac{{\htmlData{tip=3}{\mathbf x}}-{\htmlData{tip=82}{\mathbf x_i}}}{{\htmlData{tip=111}{s}}}\big)=1$ exactly when ${\htmlData{tip=82}{\mathbf x_i}}$ lies in the cube, so ${\htmlData{tip=109}{N_{\mathcal R}}}=\sum_{\htmlData{tip=80}{i}}{\htmlData{tip=112}{\varphi}}\big(\frac{{\htmlData{tip=3}{\mathbf x}}-{\htmlData{tip=82}{\mathbf x_i}}}{{\htmlData{tip=111}{s}}}\big)$ and

$$
\boxed{
{\htmlData{tip=110}{\hat p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})=\frac{1}{{\htmlData{tip=16}{N}}\,{\htmlData{tip=111}{s}}^{\htmlData{tip=11}{d}}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}{\htmlData{tip=112}{\varphi}}\Big(\frac{{\htmlData{tip=3}{\mathbf x}}-{\htmlData{tip=82}{\mathbf x_i}}}{{\htmlData{tip=111}{s}}}\Big)
}
$$

**Smoother windows.** With the box, ${\htmlData{tip=110}{\hat p_{\mathbf X}}}$ jumps whenever a point enters or leaves the cube. Any bump ${\htmlData{tip=112}{\varphi}}\geq0$ that integrates to 1 can replace it, for example a Gaussian, ${\htmlData{tip=112}{\varphi}}({\htmlData{tip=113}{\mathbf u}})=(2{\htmlData{tip=118}{\pi}})^{-{\htmlData{tip=11}{d}}/2}\exp\!\big(-\frac12\lVert{\htmlData{tip=113}{\mathbf u}}\rVert^2\big)$. Then

$$
{\htmlData{tip=110}{\hat p_{\mathbf X}}}({\htmlData{tip=3}{\mathbf x}})=\frac1{\htmlData{tip=16}{N}}\sum_{{\htmlData{tip=80}{i}}=1}^{\htmlData{tip=16}{{N}}}{\htmlData{tip=19}{\mathcal N}}({\htmlData{tip=3}{\mathbf x}};{\htmlData{tip=82}{\mathbf x_i}},{\htmlData{tip=111}{s}}^2{\htmlData{tip=90}{I_d}})
$$

an equal-weight mixture of ${\htmlData{tip=16}{N}}$ Gaussians, one on each datapoint. It looks like a <abbr data-full="Gaussian mixture model">GMM</abbr> but is not one: nothing is fitted except the width ${\htmlData{tip=111}{s}}$, and the number of bumps grows with the data. The width sets a trade-off: too small gives a spike at every point, too large blurs the modes together. Like every estimate built from nearby points, it needs data that grow exponentially with ${\htmlData{tip=11}{d}}$.

> [!info] Expanded in [[Non-Parametric Density Estimation]]
> Why ${\htmlData{tip=109}{N_{\mathcal R}}}/{\htmlData{tip=16}{N}}$ settles on ${\htmlData{tip=107}{P_{\mathcal R}}}$, how fast ${\htmlData{tip=106}{V}}$ may shrink, a check that the Parzen estimate is a density, and the box and Gaussian windows compared on data.


<div class="notation-defs">

- <span class="ndef" data-ndef="1"></span>$x$ — A fixed value of $X$
- <span class="ndef" data-ndef="2"></span>$\mathbf X$ — Random vector: a datapoint before it is observed
- <span class="ndef" data-ndef="3"></span>$\mathbf x$ — A fixed vector: an observed datapoint
- <span class="ndef" data-ndef="4"></span>$\mathbf Y$ — Label, as a random vector
- <span class="ndef" data-ndef="5"></span>$Y$ — Label, as a random variable
- <span class="ndef" data-ndef="6"></span>$\mathbf y$ — An observed label
- <span class="ndef" data-ndef="7"></span>$y$ — An observed label
- <span class="ndef" data-ndef="8"></span>$\Omega$ — Sample space
- <span class="ndef" data-ndef="9"></span>$\mathcal X$ — Data space, e.g. $\mathbb R^d$
- <span class="ndef" data-ndef="10"></span>$\mathcal Y$ — Label space, e.g. $\mathbb R^m$ or $\{1,\ldots,K\}$
- <span class="ndef" data-ndef="11"></span>$d$ — Dimension of the data space
- <span class="ndef" data-ndef="12"></span>$\mathbb P_{\mathbf X}$ — Distribution of $\mathbf X$
- <span class="ndef" data-ndef="13"></span>$p_{\mathbf X}$ — Density (or mass function) of $\mathbf X$
- <span class="ndef" data-ndef="14"></span>$\mathbb P_{\mathbf X,\mathbf Y}$ — Joint distribution of data and label
- <span class="ndef" data-ndef="15"></span>$\mathcal D$ — Dataset
- <span class="ndef" data-ndef="16"></span>$N$ — Number of datapoints
- <span class="ndef" data-ndef="17"></span>$\theta$ — Model parameters
- <span class="ndef" data-ndef="18"></span>$p_\theta$ — Model density
- <span class="ndef" data-ndef="19"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="20"></span>$I(A)$ — Information content (surprisal) of event $A$. (Not an identity matrix.)
- <span class="ndef" data-ndef="21"></span>$H$ — Entropy $H(p_{\mathbf X})$; with two arguments, cross-entropy $H(p_{\mathbf X},p_\theta)$
- <span class="ndef" data-ndef="22"></span>$D_{KL}$ — Kullback–Leibler (KL) divergence
- <span class="ndef" data-ndef="23"></span>$\theta^*$ — Parameters minimising the KL to the truth
- <span class="ndef" data-ndef="24"></span>$\hat\theta_{\text{MLE}}$ — Maximum likelihood estimate (MLE)
- <span class="ndef" data-ndef="25"></span>$L$ — Likelihood of the whole dataset
- <span class="ndef" data-ndef="26"></span>$\ell$ — Log-likelihood
- <span class="ndef" data-ndef="27"></span>$h_\theta$ — Hypothesis with parameters $\theta$
- <span class="ndef" data-ndef="28"></span>$h$ — Hypothesis: a predictor $\mathcal X\to\mathcal Y$
- <span class="ndef" data-ndef="29"></span>$\mathcal H$ — Hypothesis class
- <span class="ndef" data-ndef="30"></span>$\mathcal L$ — Loss function
- <span class="ndef" data-ndef="31"></span>$R$ — Risk: expected loss
- <span class="ndef" data-ndef="32"></span>$\hat R$ — Empirical risk: average loss on $\mathcal D$
- <span class="ndef" data-ndef="33"></span>$h^*$ — Risk minimiser
- <span class="ndef" data-ndef="34"></span>$\hat h$ — Empirical risk minimiser
- <span class="ndef" data-ndef="35"></span>$\hat\theta_{\text{ERM}}$ — Parameters from empirical risk minimisation (ERM)
- <span class="ndef" data-ndef="36"></span>$P_k$ — Prior of class $k$, $\mathbb P(Y=k)$
- <span class="ndef" data-ndef="37"></span>$g_k$ — Prior × class-conditional density, $P_k\,p_{\mathbf X\mid Y=k}$. (Not a transformation $g$.)
- <span class="ndef" data-ndef="38"></span>$h_B$ — Bayes classifier
- <span class="ndef" data-ndef="39"></span>$S_k(h)$ — Decision region: the points $h$ labels $k$
- <span class="ndef" data-ndef="40"></span>$M$ — Number of mixture components. (Not a moment generating function $M_X$.)
- <span class="ndef" data-ndef="41"></span>$\alpha_j$ — Weight of mixture component $j$. (In the probability notes $\alpha$ is a shape parameter.)
- <span class="ndef" data-ndef="42"></span>$\boldsymbol\mu_j$ — Mean of component $j$
- <span class="ndef" data-ndef="43"></span>$\Sigma_j$ — Covariance of component $j$
- <span class="ndef" data-ndef="44"></span>$\mathbf z$ — Latent variable
- <span class="ndef" data-ndef="45"></span>$z$ — Latent variable: which component produced the point
- <span class="ndef" data-ndef="46"></span>$q$ — A distribution over the latent variable (in EM)
- <span class="ndef" data-ndef="47"></span>$\gamma_{ij}$ — Responsibility of component $j$ for point $i$. (Not a skewness or kurtosis.)
- <span class="ndef" data-ndef="48"></span>$N_j$ — Effective number of points in component $j$
- <span class="ndef" data-ndef="49"></span>$F_\theta(q)$ — Evidence lower bound (ELBO)
- <span class="ndef" data-ndef="50"></span>$K$ — Number of classes, $\mathcal Y=\{1,\ldots,K\}$
- <span class="ndef" data-ndef="51"></span>$k$ — A class label, $k\in\{1,\ldots,K\}$
- <span class="ndef" data-ndef="52"></span>$m$ — Dimension of a vector-valued output, $\mathcal Y=\mathbb R^m$
- <span class="ndef" data-ndef="53"></span>$f$ — The unknown target function $f:\mathcal X\to\mathcal Y$
- <span class="ndef" data-ndef="54"></span>$A$ — An event
- <span class="ndef" data-ndef="55"></span>$\mu$ — Mean of the Gaussian label model, $\mu=h_\theta(\mathbf x)$
- <span class="ndef" data-ndef="56"></span>$\boldsymbol\mu$ — Mean vector of a Gaussian model
- <span class="ndef" data-ndef="57"></span>$\Sigma$ — Covariance matrix of a Gaussian model
- <span class="ndef" data-ndef="58"></span>$t$ — Iteration number of EM
- <span class="ndef" data-ndef="59"></span>$\theta^t$ — Parameters after $t$ EM iterations
- <span class="ndef" data-ndef="60"></span>$\theta^0$ — Initial parameters of EM
- <span class="ndef" data-ndef="61"></span>$\theta^{t+1}$ — Parameters after $t+1$ EM iterations, the output of the M-step
- <span class="ndef" data-ndef="62"></span>$p_{\theta^t}$ — Model density at the current parameters $\theta^t$
- <span class="ndef" data-ndef="63"></span>$q^{t+1}$ — The $q$ computed in the E-step from $\theta^t$: the posterior $p_{\theta^t}(\mathbf z\mid\mathbf x)$
- <span class="ndef" data-ndef="64"></span>$q^*$ — The $q$ that makes the bound tight
- <span class="ndef" data-ndef="65"></span>$q_i$ — The $q$ for the $i$-th data point
- <span class="ndef" data-ndef="66"></span>$l$ — A second index over components, in sums such as $\sum_l\alpha_l$
- <span class="ndef" data-ndef="67"></span>$\alpha_l$ — Weight of mixture component $l$
- <span class="ndef" data-ndef="68"></span>$\boldsymbol\mu_l$ — Mean of component $l$
- <span class="ndef" data-ndef="69"></span>$\Sigma_l$ — Covariance of component $l$
- <span class="ndef" data-ndef="70"></span>$\gamma_{ij}^t$ — Responsibility computed from $\theta^t$
- <span class="ndef" data-ndef="71"></span>$\alpha_j^t$ — Weight of component $j$ after $t$ iterations
- <span class="ndef" data-ndef="72"></span>$\boldsymbol\mu_j^t$ — Mean of component $j$ after $t$ iterations
- <span class="ndef" data-ndef="73"></span>$\Sigma_j^t$ — Covariance of component $j$ after $t$ iterations
- <span class="ndef" data-ndef="74"></span>$\alpha_l^t$ — Weight of component $l$ after $t$ iterations
- <span class="ndef" data-ndef="75"></span>$\boldsymbol\mu_l^t$ — Mean of component $l$ after $t$ iterations
- <span class="ndef" data-ndef="76"></span>$\Sigma_l^t$ — Covariance of component $l$ after $t$ iterations
- <span class="ndef" data-ndef="77"></span>$\alpha_j^{t+1}$ — Updated weight of component $j$
- <span class="ndef" data-ndef="78"></span>$\boldsymbol\mu_j^{t+1}$ — Updated mean of component $j$
- <span class="ndef" data-ndef="79"></span>$\Sigma_j^{t+1}$ — Updated covariance of component $j$
- <span class="ndef" data-ndef="80"></span>$i$ — Index of a data point
- <span class="ndef" data-ndef="81"></span>$j$ — Index of a mixture component
- <span class="ndef" data-ndef="82"></span>$\mathbf x_i$ — The $i$-th data point
- <span class="ndef" data-ndef="83"></span>$\mathbf y_i$ — Label of the $i$-th data point
- <span class="ndef" data-ndef="84"></span>$y_i$ — Real-valued label of the $i$-th data point
- <span class="ndef" data-ndef="85"></span>$\mathbf z_i$ — Latent variable of the $i$-th data point
- <span class="ndef" data-ndef="86"></span>$\hat h_B$ — Plug-in Bayes classifier, built from estimated priors and densities
- <span class="ndef" data-ndef="87"></span>$\hat P_k$ — Estimate of the prior $P_k$
- <span class="ndef" data-ndef="88"></span>$\hat\theta_k$ — Parameters fitted to class $k$
- <span class="ndef" data-ndef="89"></span>$\sigma^2$ — Shared variance of every component in the K-means limit
- <span class="ndef" data-ndef="90"></span>$I_d$ — $d\times d$ identity matrix. (Not the information content $I(A)$.)
- <span class="ndef" data-ndef="91"></span>$\mathcal C_j$ — Cluster $j$ of K-means: the points whose nearest mean is $\boldsymbol\mu_j$
- <span class="ndef" data-ndef="92"></span>$W$ — Within-cluster sum of squares, the K-means objective
- <span class="ndef" data-ndef="93"></span>$p(\theta)$ — Prior: density of the parameters before the data are seen
- <span class="ndef" data-ndef="94"></span>$p(\theta\mid\mathcal D)$ — Posterior: density of the parameters given the data
- <span class="ndef" data-ndef="95"></span>$p(\mathcal D\mid\theta)$ — Likelihood of the dataset, as a function of $\theta$
- <span class="ndef" data-ndef="96"></span>$p(\mathcal D)$ — Evidence: probability of the data, averaged over the prior
- <span class="ndef" data-ndef="97"></span>$p(x_i\mid\theta)$ — Model probability of the $i$-th observation given $\theta$
- <span class="ndef" data-ndef="98"></span>$p(x\mid\theta)$ — Bernoulli mass function $\theta^x(1-\theta)^{1-x}$
- <span class="ndef" data-ndef="99"></span>$x_i$ — $i$-th toss in the coin example, 0 or 1
- <span class="ndef" data-ndef="100"></span>$\hat\theta_{\text{MAP}}$ — Maximum a posteriori (MAP) estimate
- <span class="ndef" data-ndef="101"></span>$\alpha$ — First shape parameter of the Beta prior. (Not a mixing weight $\alpha_j$.)
- <span class="ndef" data-ndef="102"></span>$\beta$ — Second shape parameter of the Beta prior
- <span class="ndef" data-ndef="103"></span>$n_1$ — Number of ones in the coin data
- <span class="ndef" data-ndef="104"></span>$n_0$ — Number of zeros in the coin data
- <span class="ndef" data-ndef="105"></span>$\mathcal R$ — A small region around $\mathbf x$. (Not the risk $R$.)
- <span class="ndef" data-ndef="106"></span>$V$ — Volume of $\mathcal R$
- <span class="ndef" data-ndef="107"></span>$P_{\mathcal R}$ — Probability that a point lands in $\mathcal R$. (Not a prior $P_k$.)
- <span class="ndef" data-ndef="108"></span>$\mathbf x'$ — Integration variable over $\mathcal R$
- <span class="ndef" data-ndef="109"></span>$N_{\mathcal R}$ — Number of datapoints in $\mathcal R$
- <span class="ndef" data-ndef="110"></span>$\hat p_{\mathbf X}$ — Non-parametric estimate of the density $p_{\mathbf X}$
- <span class="ndef" data-ndef="111"></span>$s$ — Side of the Parzen hypercube; the window width
- <span class="ndef" data-ndef="112"></span>$\varphi$ — Window function of the Parzen estimate
- <span class="ndef" data-ndef="113"></span>$\mathbf u$ — Argument of the window function
- <span class="ndef" data-ndef="114"></span>$\lVert\mathbf u\rVert_\infty$ — Largest absolute coordinate of $\mathbf u$
- <span class="ndef" data-ndef="115"></span>$T$ — Transpose
- <span class="ndef" data-ndef="116"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="117"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="118"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="119"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="120"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="121"></span>$\mathbb P$ — Probability measure
- <span class="ndef" data-ndef="122"></span>$\Gamma$ — Gamma function, $\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}dx$

</div>
