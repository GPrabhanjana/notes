---
description: "The multivariate Gaussian: density and MGF, construction from independent normals, affine maps, why uncorrelated means independent, and conditioning."
modified: 2026-01-06
lastmod: 2026-12-10
tags: [probability, distributions]
aliases: [Multivariate Normal, MVN, Multivariate Normal Distribution, Bivariate Normal, Gaussian Conditioning, Schur Complement]
---

## Multivariate Gaussian Density

$$
\boxed{
{\htmlData{tip=5}{\mathcal N}}({\htmlData{tip=1}{\mathbf x}};{\htmlData{tip=2}{\boldsymbol\mu}},{\htmlData{tip=3}{\Sigma}})=\frac{1}{(2{\htmlData{tip=74}{\pi}})^{{\htmlData{tip=48}{d}}/2}\,|{\htmlData{tip=3}{\Sigma}}|^{1/2}}\exp\Big(-\frac12({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}})^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}^{-1}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}})\Big)
}
$$

**Check with ${\htmlData{tip=48}{d}}=1$:** ${\htmlData{tip=3}{\Sigma}}={\htmlData{tip=19}{\sigma}}^2$, $|{\htmlData{tip=3}{\Sigma}}|^{1/2}={\htmlData{tip=19}{\sigma}}$ and ${\htmlData{tip=3}{\Sigma}}^{-1}=1/{\htmlData{tip=19}{\sigma}}^2$. This gives $\frac{1}{\sqrt{2{\htmlData{tip=74}{\pi}}}\,{\htmlData{tip=19}{\sigma}}}\exp\big(-\frac{({\htmlData{tip=45}{x}}-{\htmlData{tip=40}{\mu}})^2}{2{\htmlData{tip=19}{\sigma}}^2}\big)$, the [[Continuous Distributions#Normal|scalar normal]].

The quantity in the exponent is the squared **Mahalanobis distance**:

$$
{\htmlData{tip=15}{\Delta}}^2({\htmlData{tip=1}{\mathbf x}})=({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}})^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}^{-1}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}})
$$

It measures distance from the mean in units of the spread, direction by direction.

---

## Construction from Independent Normals

### Standard Normal Vector

Let ${\htmlData{tip=20}{Z_1}},\ldots,{\htmlData{tip=20}{Z_d}}$ be <abbr data-full="independent and identically distributed">i.i.d.</abbr> (independent and identically distributed) ${\htmlData{tip=5}{\mathcal N}}(0,1)$. By independence the joint density is the product:

$$
{\htmlData{tip=82}{p_{\mathbf Z}}}({\htmlData{tip=21}{\mathbf z}})=\prod_{{\htmlData{tip=79}{i}}=1}^{\htmlData{tip=48}{{d}}}\frac{1}{\sqrt{2{\htmlData{tip=74}{\pi}}}}{\htmlData{tip=73}{e}}^{-{\htmlData{tip=43}{z_i}}^2/2}=\frac{1}{(2{\htmlData{tip=74}{\pi}})^{{\htmlData{tip=48}{d}}/2}}\exp\Big(-\frac12{\htmlData{tip=21}{\mathbf z}}^{\htmlData{tip=71}{T}}{\htmlData{tip=21}{\mathbf z}}\Big)
$$

using $\sum_{\htmlData{tip=79}{i}}{\htmlData{tip=43}{z_i}}^2={\htmlData{tip=21}{\mathbf z}}^{\htmlData{tip=71}{T}}{\htmlData{tip=21}{\mathbf z}}$. This is ${\htmlData{tip=5}{\mathcal N}}(\mathbf 0,{\htmlData{tip=36}{I}})$.

### General Case

Take any invertible matrix ${\htmlData{tip=7}{A}}$ (a matrix here, not an event) with ${\htmlData{tip=7}{A}}{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}={\htmlData{tip=3}{\Sigma}}$ (for example the Cholesky factor, or the symmetric square root ${\htmlData{tip=3}{\Sigma}}^{1/2}$), and set

$$
\boxed{{\htmlData{tip=0}{\mathbf X}}={\htmlData{tip=2}{\boldsymbol\mu}}+{\htmlData{tip=7}{A}}{\htmlData{tip=6}{\mathbf Z}}}
$$

Then ${\htmlData{tip=0}{\mathbf X}}\sim{\htmlData{tip=5}{\mathcal N(\boldsymbol\mu,\Sigma)}}$.

> [!proof]- Derivation of the density (4 steps)
> **Step 1: linear change of variables** ([[Transformations of Random Variables#Example: Linear Map|Example: Linear Map]]):
>
> $$
> {\htmlData{tip=64}{p_{\mathbf X}}}({\htmlData{tip=1}{\mathbf x}})=\frac{1}{|\det {\htmlData{tip=7}{A}}|}\,{\htmlData{tip=82}{p_{\mathbf Z}}}\big({\htmlData{tip=7}{A}}^{-1}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}})\big)
> $$
>
> **Step 2: the exponent.** With ${\htmlData{tip=22}{\mathbf r}}={\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}}$ and ${\htmlData{tip=21}{\mathbf z}}={\htmlData{tip=7}{A}}^{-1}{\htmlData{tip=22}{\mathbf r}}$:
>
> $$
> {\htmlData{tip=21}{\mathbf z}}^{\htmlData{tip=71}{T}}{\htmlData{tip=21}{\mathbf z}}={\htmlData{tip=22}{\mathbf r}}^{\htmlData{tip=71}{T}}({\htmlData{tip=7}{A}}^{-1})^{\htmlData{tip=71}{T}}{\htmlData{tip=7}{A}}^{-1}{\htmlData{tip=22}{\mathbf r}}={\htmlData{tip=22}{\mathbf r}}^{\htmlData{tip=71}{T}}({\htmlData{tip=7}{A}}{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}})^{-1}{\htmlData{tip=22}{\mathbf r}}={\htmlData{tip=22}{\mathbf r}}^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}^{-1}{\htmlData{tip=22}{\mathbf r}}
> $$
>
> using $({\htmlData{tip=7}{A}}^{-1})^{\htmlData{tip=71}{T}}{\htmlData{tip=7}{A}}^{-1}=({\htmlData{tip=7}{A}}{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}})^{-1}$ (the inverse of a product is the product of inverses in reverse order).
>
> **Step 3: the determinant.** $|{\htmlData{tip=3}{\Sigma}}|=|{\htmlData{tip=7}{A}}{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}|=|{\htmlData{tip=7}{A}}|\,|{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}|=|{\htmlData{tip=7}{A}}|^2$, so $|\det {\htmlData{tip=7}{A}}|=|{\htmlData{tip=3}{\Sigma}}|^{1/2}$.
>
> **Step 4: assemble.** $\frac{1}{|{\htmlData{tip=3}{\Sigma}}|^{1/2}}\cdot\frac{1}{(2{\htmlData{tip=74}{\pi}})^{{\htmlData{tip=48}{d}}/2}}\exp\big(-\frac12{\htmlData{tip=22}{\mathbf r}}^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}^{-1}{\htmlData{tip=22}{\mathbf r}}\big)$, the boxed density.

**Mean and covariance** follow from the linear-transformation rule ([[Expectation and Moments#Linear Transformations|Linear Transformations]]): ${\htmlData{tip=76}{\mathbb E}}[{\htmlData{tip=0}{\mathbf X}}]={\htmlData{tip=2}{\boldsymbol\mu}}+{\htmlData{tip=7}{A}}\mathbf 0={\htmlData{tip=2}{\boldsymbol\mu}}$ and $\operatorname{Cov}({\htmlData{tip=0}{\mathbf X}})={\htmlData{tip=7}{A}}{\htmlData{tip=36}{I}}{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}={\htmlData{tip=3}{\Sigma}}$. So the parameters really are the mean and covariance.

This construction is also how Gaussian vectors are sampled: draw ${\htmlData{tip=48}{d}}$ independent standard normals, multiply by ${\htmlData{tip=7}{A}}$, add ${\htmlData{tip=2}{\boldsymbol\mu}}$.

---

## Multivariate Gaussian MGF

For ${\htmlData{tip=17}{\mathbf t}}\in{\htmlData{tip=75}{\mathbb R}}^{\htmlData{tip=48}{d}}$, the multivariate <abbr data-full="moment generating function">MGF</abbr> (moment generating function) is ${\htmlData{tip=18}{M_{\mathbf X}(\mathbf t)}}={\htmlData{tip=76}{\mathbb E}}\big[{\htmlData{tip=73}{e}}^{{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=0}{\mathbf X}}}\big]$:

$$
\boxed{
{\htmlData{tip=18}{M_{\mathbf X}(\mathbf t)}}=\exp\Big({\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=2}{\boldsymbol\mu}}+\frac12{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}{\htmlData{tip=17}{\mathbf t}}\Big)
}
$$

> [!proof]- Derivation (3 steps)
> **Step 1: substitute ${\htmlData{tip=0}{\mathbf X}}={\htmlData{tip=2}{\boldsymbol\mu}}+{\htmlData{tip=7}{A}}{\htmlData{tip=6}{\mathbf Z}}$.**
>
> $$
> {\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=0}{\mathbf X}}={\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=2}{\boldsymbol\mu}}+({\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}{\htmlData{tip=17}{\mathbf t}})^{\htmlData{tip=71}{T}}{\htmlData{tip=6}{\mathbf Z}}={\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=2}{\boldsymbol\mu}}+{\htmlData{tip=23}{\mathbf s}}^{\htmlData{tip=71}{T}}{\htmlData{tip=6}{\mathbf Z}},
> \qquad{\htmlData{tip=23}{\mathbf s}}={\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}{\htmlData{tip=17}{\mathbf t}}
> $$
>
> **Step 2: independent coordinates.** ${\htmlData{tip=73}{e}}^{{\htmlData{tip=23}{\mathbf s}}^{\htmlData{tip=71}{T}}{\htmlData{tip=6}{\mathbf Z}}}=\prod_{\htmlData{tip=79}{i}}{\htmlData{tip=73}{e}}^{{\htmlData{tip=24}{s_i}}{\htmlData{tip=20}{Z_i}}}$, and the ${\htmlData{tip=20}{Z_i}}$ are independent with <abbr data-full="moment generating function">MGF</abbr> ${\htmlData{tip=73}{e}}^{{\htmlData{tip=24}{s}}^2/2}$ ([[Continuous Distributions#Standard Normal MGF|Standard Normal MGF]]):
>
> $$
> {\htmlData{tip=76}{\mathbb E}}\big[{\htmlData{tip=73}{e}}^{{\htmlData{tip=23}{\mathbf s}}^{\htmlData{tip=71}{T}}{\htmlData{tip=6}{\mathbf Z}}}\big]=\prod_{\htmlData{tip=79}{i}}{\htmlData{tip=73}{e}}^{{\htmlData{tip=24}{s_i}}^2/2}={\htmlData{tip=73}{e}}^{\frac12{\htmlData{tip=23}{\mathbf s}}^{\htmlData{tip=71}{T}}{\htmlData{tip=23}{\mathbf s}}}
> $$
>
> **Step 3:** ${\htmlData{tip=23}{\mathbf s}}^{\htmlData{tip=71}{T}}{\htmlData{tip=23}{\mathbf s}}={\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=7}{A}}{\htmlData{tip=7}{A}}^{\htmlData{tip=71}{T}}{\htmlData{tip=17}{\mathbf t}}={\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}{\htmlData{tip=17}{\mathbf t}}$. Multiply by the constant ${\htmlData{tip=73}{e}}^{{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=2}{\boldsymbol\mu}}}$.

As in one dimension, the <abbr data-full="moment generating function">MGF</abbr> determines the distribution. The <abbr data-full="moment generating function">MGF</abbr> also makes sense when ${\htmlData{tip=3}{\Sigma}}$ is only positive **semi**-definite. That defines a **degenerate** Gaussian, which lives on a lower-dimensional subspace and has no density.

---

## Affine Transformations

For any fixed ${\htmlData{tip=27}{k}}\times {\htmlData{tip=48}{d}}$ matrix ${\htmlData{tip=8}{B}}$ (a matrix, not a set) and vector ${\htmlData{tip=26}{\mathbf c}}\in{\htmlData{tip=75}{\mathbb R}}^{\htmlData{tip=27}{k}}$:

$$
\boxed{
{\htmlData{tip=0}{\mathbf X}}\sim{\htmlData{tip=5}{\mathcal N(\boldsymbol\mu,\Sigma)}}
\implies
{\htmlData{tip=8}{B}}{\htmlData{tip=0}{\mathbf X}}+{\htmlData{tip=26}{\mathbf c}}\sim{\htmlData{tip=5}{\mathcal N}}\big({\htmlData{tip=8}{B}}{\htmlData{tip=2}{\boldsymbol\mu}}+{\htmlData{tip=26}{\mathbf c}},\ {\htmlData{tip=8}{B}}{\htmlData{tip=3}{\Sigma}} {\htmlData{tip=8}{B}}^{\htmlData{tip=71}{T}}\big)
}
$$

> [!proof]- Derivation via the <abbr data-full="moment generating function">MGF</abbr>
> For ${\htmlData{tip=17}{\mathbf t}}\in{\htmlData{tip=75}{\mathbb R}}^{\htmlData{tip=27}{k}}$:
>
> $$
> {\htmlData{tip=76}{\mathbb E}}\big[{\htmlData{tip=73}{e}}^{{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}({\htmlData{tip=8}{B}}{\htmlData{tip=0}{\mathbf X}}+{\htmlData{tip=26}{\mathbf c}})}\big]={\htmlData{tip=73}{e}}^{{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=26}{\mathbf c}}}\,{\htmlData{tip=18}{M_{\mathbf X}}}({\htmlData{tip=8}{B}}^{\htmlData{tip=71}{T}}{\htmlData{tip=17}{\mathbf t}})=\exp\Big({\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=26}{\mathbf c}}+{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=8}{B}}{\htmlData{tip=2}{\boldsymbol\mu}}+\frac12{\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=8}{B}}{\htmlData{tip=3}{\Sigma}} {\htmlData{tip=8}{B}}^{\htmlData{tip=71}{T}}{\htmlData{tip=17}{\mathbf t}}\Big)
> $$
>
> This is the <abbr data-full="moment generating function">MGF</abbr> of ${\htmlData{tip=5}{\mathcal N}}({\htmlData{tip=8}{B}}{\htmlData{tip=2}{\boldsymbol\mu}}+{\htmlData{tip=26}{\mathbf c}},\ {\htmlData{tip=8}{B}}{\htmlData{tip=3}{\Sigma}} {\htmlData{tip=8}{B}}^{\htmlData{tip=71}{T}})$. ${\htmlData{tip=8}{B}}$ need not be square or invertible.

**Consequences:**

- **Any linear combination is normal:** with ${\htmlData{tip=8}{B}}={\htmlData{tip=25}{\mathbf a}}^{\htmlData{tip=71}{T}}$ (one row), ${\htmlData{tip=25}{\mathbf a}}^{\htmlData{tip=71}{T}}{\htmlData{tip=0}{\mathbf X}}\sim{\htmlData{tip=5}{\mathcal N}}({\htmlData{tip=25}{\mathbf a}}^{\htmlData{tip=71}{T}}{\htmlData{tip=2}{\boldsymbol\mu}},\ {\htmlData{tip=25}{\mathbf a}}^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}{\htmlData{tip=25}{\mathbf a}})$.
- **Characterisation:** ${\htmlData{tip=0}{\mathbf X}}$ is multivariate normal <abbr data-full="if and only if">iff</abbr> every linear combination ${\htmlData{tip=25}{\mathbf a}}^{\htmlData{tip=71}{T}}{\htmlData{tip=0}{\mathbf X}}$ is scalar normal. (The "if" direction: ${\htmlData{tip=18}{M_{\mathbf X}(\mathbf t)}}$ is the <abbr data-full="moment generating function">MGF</abbr> of the scalar ${\htmlData{tip=17}{\mathbf t}}^{\htmlData{tip=71}{T}}{\htmlData{tip=0}{\mathbf X}}$ evaluated at 1, and that is a normal <abbr data-full="moment generating function">MGF</abbr>.)
- **Whitening:** ${\htmlData{tip=3}{\Sigma}}^{-1/2}({\htmlData{tip=0}{\mathbf X}}-{\htmlData{tip=2}{\boldsymbol\mu}})\sim{\htmlData{tip=5}{\mathcal N}}(\mathbf 0,{\htmlData{tip=36}{I}})$. So ${\htmlData{tip=15}{\Delta}}^2({\htmlData{tip=0}{\mathbf X}})={\htmlData{tip=6}{\mathbf Z}}^{\htmlData{tip=71}{T}}{\htmlData{tip=6}{\mathbf Z}}\sim{\htmlData{tip=44}{\chi}}^2_{\htmlData{tip=48}{d}}$ ([[Continuous Distributions#Chi-Squared|Chi-Squared]]).

### Marginals

Split ${\htmlData{tip=0}{\mathbf X}}=\begin{bmatrix}{\htmlData{tip=9}{\mathbf X_1}}\\{\htmlData{tip=10}{\mathbf X_2}}\end{bmatrix}$ with

$$
{\htmlData{tip=2}{\boldsymbol\mu}}=\begin{bmatrix}{\htmlData{tip=2}{\boldsymbol\mu_1}}\\{\htmlData{tip=2}{\boldsymbol\mu_2}}\end{bmatrix},
\qquad
{\htmlData{tip=3}{\Sigma}}=\begin{bmatrix}{\htmlData{tip=11}{\Sigma_{11}}}&{\htmlData{tip=13}{\Sigma_{12}}}\\{\htmlData{tip=14}{\Sigma_{21}}}&{\htmlData{tip=12}{\Sigma_{22}}}\end{bmatrix}
$$

Taking ${\htmlData{tip=8}{B}}=\begin{bmatrix}{\htmlData{tip=36}{I}}&0\end{bmatrix}$ picks out ${\htmlData{tip=9}{\mathbf X_1}}$:

$$
\boxed{{\htmlData{tip=9}{\mathbf X_1}}\sim{\htmlData{tip=5}{\mathcal N}}({\htmlData{tip=2}{\boldsymbol\mu_1}},{\htmlData{tip=11}{\Sigma_{11}}})}
$$

Just drop the other rows and columns. No integration needed.

---

## Uncorrelated Means Independent

For a **jointly** Gaussian vector:

$$
\boxed{{\htmlData{tip=13}{\Sigma_{12}}}=0\iff{\htmlData{tip=9}{\mathbf X_1}}\text{ and }{\htmlData{tip=10}{\mathbf X_2}}\text{ are independent}}
$$

> [!proof]- Derivation (3 steps)
> "$\Leftarrow$" holds for any distribution ([[Expectation and Moments#Independent Implies Uncorrelated (Not Conversely)|Independent Implies Uncorrelated (Not Conversely)]]). For "$\Rightarrow$":
>
> **Step 1: block-diagonal inverse.** If ${\htmlData{tip=3}{\Sigma}}=\begin{bmatrix}{\htmlData{tip=11}{\Sigma_{11}}}&0\\0&{\htmlData{tip=12}{\Sigma_{22}}}\end{bmatrix}$, then ${\htmlData{tip=3}{\Sigma}}^{-1}=\begin{bmatrix}{\htmlData{tip=11}{\Sigma_{11}}}^{-1}&0\\0&{\htmlData{tip=12}{\Sigma_{22}}}^{-1}\end{bmatrix}$ and $|{\htmlData{tip=3}{\Sigma}}|=|{\htmlData{tip=11}{\Sigma_{11}}}|\,|{\htmlData{tip=12}{\Sigma_{22}}}|$.
>
> **Step 2: the exponent splits.** With ${\htmlData{tip=22}{\mathbf r_i}}={\htmlData{tip=1}{\mathbf x_i}}-{\htmlData{tip=2}{\boldsymbol\mu_i}}$:
>
> $$
> {\htmlData{tip=22}{\mathbf r}}^{\htmlData{tip=71}{T}}{\htmlData{tip=3}{\Sigma}}^{-1}{\htmlData{tip=22}{\mathbf r}}={\htmlData{tip=22}{\mathbf r_1}}^{\htmlData{tip=71}{T}}{\htmlData{tip=11}{\Sigma_{11}}}^{-1}{\htmlData{tip=22}{\mathbf r_1}}+{\htmlData{tip=22}{\mathbf r_2}}^{\htmlData{tip=71}{T}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=22}{\mathbf r_2}}
> $$
>
> **Step 3: the density factorises.** ${\htmlData{tip=73}{e}}^{{\htmlData{tip=41}{a}}+{\htmlData{tip=42}{b}}}={\htmlData{tip=73}{e}}^{\htmlData{tip=41}{a}}{\htmlData{tip=73}{e}}^{\htmlData{tip=42}{b}}$, and the constant splits by Step 1, so ${\htmlData{tip=59}{p}}({\htmlData{tip=1}{\mathbf x}})={\htmlData{tip=5}{\mathcal N}}({\htmlData{tip=1}{\mathbf x_1}};{\htmlData{tip=2}{\boldsymbol\mu_1}},{\htmlData{tip=11}{\Sigma_{11}}})\,{\htmlData{tip=5}{\mathcal N}}({\htmlData{tip=1}{\mathbf x_2}};{\htmlData{tip=2}{\boldsymbol\mu_2}},{\htmlData{tip=12}{\Sigma_{22}}})$. A factorised joint density means independence.

**"Jointly" matters.** Two random variables (<abbr data-full="random variables">RVs</abbr>) can each be normal, and uncorrelated, yet dependent. Let ${\htmlData{tip=37}{X}}\sim{\htmlData{tip=5}{\mathcal N}}(0,1)$ and ${\htmlData{tip=39}{S}}=\pm1$ with probability $\frac12$ each, independent of ${\htmlData{tip=37}{X}}$, and ${\htmlData{tip=38}{Y}}={\htmlData{tip=39}{S}}{\htmlData{tip=37}{X}}$. Then ${\htmlData{tip=38}{Y}}\sim{\htmlData{tip=5}{\mathcal N}}(0,1)$ by symmetry, and $\operatorname{Cov}({\htmlData{tip=37}{X}},{\htmlData{tip=38}{Y}})={\htmlData{tip=76}{\mathbb E}}[{\htmlData{tip=39}{S}}]\,{\htmlData{tip=76}{\mathbb E}}[{\htmlData{tip=37}{X}}^2]=0$. But $|{\htmlData{tip=38}{Y}}|=|{\htmlData{tip=37}{X}}|$, so they are dependent. $({\htmlData{tip=37}{X}},{\htmlData{tip=38}{Y}})$ is not jointly Gaussian: ${\htmlData{tip=37}{X}}+{\htmlData{tip=38}{Y}}$ is 0 with probability $\frac12$, which no normal distribution does.

---

## Gaussian Conditioning

With the same split, conditioning on ${\htmlData{tip=10}{\mathbf X_2}}={\htmlData{tip=1}{\mathbf x_2}}$:

$$
\boxed{
{\htmlData{tip=9}{\mathbf X_1}}\mid{\htmlData{tip=10}{\mathbf X_2}}={\htmlData{tip=1}{\mathbf x_2}}\ \sim\ {\htmlData{tip=5}{\mathcal N}}\Big({\htmlData{tip=2}{\boldsymbol\mu_1}}+{\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}({\htmlData{tip=1}{\mathbf x_2}}-{\htmlData{tip=2}{\boldsymbol\mu_2}}),\ \ {\htmlData{tip=11}{\Sigma_{11}}}-{\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}\Big)
}
$$

> [!proof]- Derivation by removing the part explained by ${\htmlData{tip=10}{\mathbf X_2}}$ (5 steps)
> Write ${\htmlData{tip=28}{K}}={\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}$.
>
> **Step 1: define a residual.** ${\htmlData{tip=29}{\mathbf W}}={\htmlData{tip=9}{\mathbf X_1}}-{\htmlData{tip=28}{K}}{\htmlData{tip=10}{\mathbf X_2}}$. It is an affine function of ${\htmlData{tip=0}{\mathbf X}}$, so $({\htmlData{tip=29}{\mathbf W}},{\htmlData{tip=10}{\mathbf X_2}})$ is jointly Gaussian.
>
> **Step 2: the residual is uncorrelated with ${\htmlData{tip=10}{\mathbf X_2}}$.** By bilinearity of covariance:
>
> $$
> \operatorname{Cov}({\htmlData{tip=29}{\mathbf W}},{\htmlData{tip=10}{\mathbf X_2}})=\operatorname{Cov}({\htmlData{tip=9}{\mathbf X_1}},{\htmlData{tip=10}{\mathbf X_2}})-{\htmlData{tip=28}{K}}\operatorname{Cov}({\htmlData{tip=10}{\mathbf X_2}},{\htmlData{tip=10}{\mathbf X_2}})={\htmlData{tip=13}{\Sigma_{12}}}-{\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=12}{\Sigma_{22}}}=0
> $$
>
> So, being jointly Gaussian, ${\htmlData{tip=29}{\mathbf W}}$ and ${\htmlData{tip=10}{\mathbf X_2}}$ are **independent** (previous section). That is why ${\htmlData{tip=28}{K}}$ was chosen this way.
>
> **Step 3: condition.** ${\htmlData{tip=9}{\mathbf X_1}}={\htmlData{tip=29}{\mathbf W}}+{\htmlData{tip=28}{K}}{\htmlData{tip=10}{\mathbf X_2}}$. Given ${\htmlData{tip=10}{\mathbf X_2}}={\htmlData{tip=1}{\mathbf x_2}}$, the second term is the constant ${\htmlData{tip=28}{K}}{\htmlData{tip=1}{\mathbf x_2}}$, and ${\htmlData{tip=29}{\mathbf W}}$ keeps its distribution because it is independent of ${\htmlData{tip=10}{\mathbf X_2}}$. So the conditional distribution is that of ${\htmlData{tip=29}{\mathbf W}}+{\htmlData{tip=28}{K}}{\htmlData{tip=1}{\mathbf x_2}}$.
>
> **Step 4: mean of ${\htmlData{tip=29}{\mathbf W}}$.** ${\htmlData{tip=76}{\mathbb E}}[{\htmlData{tip=29}{\mathbf W}}]={\htmlData{tip=2}{\boldsymbol\mu_1}}-{\htmlData{tip=28}{K}}{\htmlData{tip=2}{\boldsymbol\mu_2}}$. Adding ${\htmlData{tip=28}{K}}{\htmlData{tip=1}{\mathbf x_2}}$ gives ${\htmlData{tip=2}{\boldsymbol\mu_1}}+{\htmlData{tip=28}{K}}({\htmlData{tip=1}{\mathbf x_2}}-{\htmlData{tip=2}{\boldsymbol\mu_2}})$.
>
> **Step 5: covariance of ${\htmlData{tip=29}{\mathbf W}}$.** Expand $\operatorname{Cov}({\htmlData{tip=9}{\mathbf X_1}}-{\htmlData{tip=28}{K}}{\htmlData{tip=10}{\mathbf X_2}})$ with bilinearity:
>
> $$
> {\htmlData{tip=11}{\Sigma_{11}}}-{\htmlData{tip=28}{K}}{\htmlData{tip=14}{\Sigma_{21}}}-{\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=28}{K}}^{\htmlData{tip=71}{T}}+{\htmlData{tip=28}{K}}{\htmlData{tip=12}{\Sigma_{22}}}{\htmlData{tip=28}{K}}^{\htmlData{tip=71}{T}}
> $$
>
> Each of the last three terms equals ${\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}$. For example ${\htmlData{tip=28}{K}}{\htmlData{tip=12}{\Sigma_{22}}}{\htmlData{tip=28}{K}}^{\htmlData{tip=71}{T}}={\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=12}{\Sigma_{22}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}={\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}$, and ${\htmlData{tip=28}{K}}^{\htmlData{tip=71}{T}}={\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}$ since ${\htmlData{tip=12}{\Sigma_{22}}}$ is symmetric. So the total is ${\htmlData{tip=11}{\Sigma_{11}}}-{\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}$. Adding a constant does not change covariance.

**What this says:**

- The conditional distribution is again **Gaussian**.
- The conditional **mean is linear** in ${\htmlData{tip=1}{\mathbf x_2}}$: start at ${\htmlData{tip=2}{\boldsymbol\mu_1}}$ and correct by how far ${\htmlData{tip=1}{\mathbf x_2}}$ is from its mean, scaled by ${\htmlData{tip=28}{K}}$. So the best predictor of ${\htmlData{tip=9}{\mathbf X_1}}$ from ${\htmlData{tip=10}{\mathbf X_2}}$ under squared error, ${\htmlData{tip=76}{\mathbb E}}[{\htmlData{tip=9}{\mathbf X_1}}\mid{\htmlData{tip=10}{\mathbf X_2}}]$, is a linear function here.
- The conditional **covariance does not depend on ${\htmlData{tip=1}{\mathbf x_2}}$**, and it is never larger than ${\htmlData{tip=11}{\Sigma_{11}}}$: the subtracted term ${\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}$ is positive semi-definite. Observing ${\htmlData{tip=10}{\mathbf X_2}}$ can only reduce uncertainty about ${\htmlData{tip=9}{\mathbf X_1}}$. The matrix ${\htmlData{tip=11}{\Sigma_{11}}}-{\htmlData{tip=13}{\Sigma_{12}}}{\htmlData{tip=12}{\Sigma_{22}}}^{-1}{\htmlData{tip=14}{\Sigma_{21}}}$ is called the **Schur complement** of ${\htmlData{tip=12}{\Sigma_{22}}}$.

### Two Dimensions

$$
{\htmlData{tip=3}{\Sigma}}=\begin{bmatrix}{\htmlData{tip=19}{\sigma_1}}^2&{\htmlData{tip=16}{\rho}}{\htmlData{tip=19}{\sigma_1}}{\htmlData{tip=19}{\sigma_2}}\\{\htmlData{tip=16}{\rho}}{\htmlData{tip=19}{\sigma_1}}{\htmlData{tip=19}{\sigma_2}}&{\htmlData{tip=19}{\sigma_2}}^2\end{bmatrix}
$$

Here ${\htmlData{tip=28}{K}}=\frac{{\htmlData{tip=16}{\rho}}{\htmlData{tip=19}{\sigma_1}}{\htmlData{tip=19}{\sigma_2}}}{{\htmlData{tip=19}{\sigma_2}}^2}={\htmlData{tip=16}{\rho}}\frac{{\htmlData{tip=19}{\sigma_1}}}{{\htmlData{tip=19}{\sigma_2}}}$, so

$$
{\htmlData{tip=46}{X_1}}\mid {\htmlData{tip=46}{X_2}}={\htmlData{tip=47}{x_2}}\ \sim\ {\htmlData{tip=5}{\mathcal N}}\Big({\htmlData{tip=40}{\mu_1}}+{\htmlData{tip=16}{\rho}}\frac{{\htmlData{tip=19}{\sigma_1}}}{{\htmlData{tip=19}{\sigma_2}}}({\htmlData{tip=47}{x_2}}-{\htmlData{tip=40}{\mu_2}}),\ \ {\htmlData{tip=19}{\sigma_1}}^2(1-{\htmlData{tip=16}{\rho}}^2)\Big)
$$

The variance is ${\htmlData{tip=19}{\sigma_1}}^2-\frac{({\htmlData{tip=16}{\rho}}{\htmlData{tip=19}{\sigma_1}}{\htmlData{tip=19}{\sigma_2}})^2}{{\htmlData{tip=19}{\sigma_2}}^2}={\htmlData{tip=19}{\sigma_1}}^2(1-{\htmlData{tip=16}{\rho}}^2)$.

- ${\htmlData{tip=16}{\rho}}=0$: conditioning changes nothing.
- $|{\htmlData{tip=16}{\rho}}|\to1$: the conditional variance goes to 0, since ${\htmlData{tip=46}{X_1}}$ is then a linear function of ${\htmlData{tip=46}{X_2}}$.
- In standardised units (${\htmlData{tip=19}{\sigma_1}}={\htmlData{tip=19}{\sigma_2}}$), the prediction moves only a fraction ${\htmlData{tip=16}{\rho}}$ of the way: "regression towards the mean".

---

## Gaussian Geometry

The density is constant where ${\htmlData{tip=15}{\Delta}}^2({\htmlData{tip=1}{\mathbf x}})={\htmlData{tip=35}{c}}$. These level sets are **ellipsoids** centred at ${\htmlData{tip=2}{\boldsymbol\mu}}$.

Diagonalise ${\htmlData{tip=3}{\Sigma}}={\htmlData{tip=30}{U}}{\htmlData{tip=32}{\Lambda}} {\htmlData{tip=30}{U}}^{\htmlData{tip=71}{T}}$, with orthonormal eigenvectors ${\htmlData{tip=31}{\mathbf u_i}}$ (columns of ${\htmlData{tip=30}{U}}$) and eigenvalues ${\htmlData{tip=33}{\lambda_i}}>0$. In the rotated coordinates ${\htmlData{tip=34}{\mathbf y}}={\htmlData{tip=30}{U}}^{\htmlData{tip=71}{T}}({\htmlData{tip=1}{\mathbf x}}-{\htmlData{tip=2}{\boldsymbol\mu}})$:

$$
{\htmlData{tip=15}{\Delta}}^2={\htmlData{tip=34}{\mathbf y}}^{\htmlData{tip=71}{T}}{\htmlData{tip=32}{\Lambda}}^{-1}{\htmlData{tip=34}{\mathbf y}}=\sum_{\htmlData{tip=79}{i}}\frac{{\htmlData{tip=67}{y_i}}^2}{{\htmlData{tip=33}{\lambda_i}}}
$$

since ${\htmlData{tip=3}{\Sigma}}^{-1}={\htmlData{tip=30}{U}}{\htmlData{tip=32}{\Lambda}}^{-1}{\htmlData{tip=30}{U}}^{\htmlData{tip=71}{T}}$. So:

- The ellipsoid's axes point along the eigenvectors ${\htmlData{tip=31}{\mathbf u_i}}$.
- The half-length along axis ${\htmlData{tip=79}{i}}$ is $\sqrt{{\htmlData{tip=35}{c}}\,{\htmlData{tip=33}{\lambda_i}}}$: large variance means a long axis.
- In those coordinates the ${\htmlData{tip=38}{Y_i}}$ are independent ${\htmlData{tip=5}{\mathcal N}}(0,{\htmlData{tip=33}{\lambda_i}})$: rotating to the eigenbasis removes the correlations.

**Parameter count:** ${\htmlData{tip=48}{d}}$ for ${\htmlData{tip=2}{\boldsymbol\mu}}$ plus $\frac{{\htmlData{tip=48}{d}}({\htmlData{tip=48}{d}}+1)}{2}$ for the symmetric ${\htmlData{tip=3}{\Sigma}}$. This grows quadratically with ${\htmlData{tip=48}{d}}$.

---

<a class="next-note" href="/probability/expectation-and-moments" data-no-popover="true">Next: Expectation and Moments →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathbf X$ — Random vector
- <span class="ndef" data-ndef="1"></span>$\mathbf x$ — A fixed vector, e.g. an observed datapoint
- <span class="ndef" data-ndef="2"></span>$\boldsymbol\mu$ — Mean vector
- <span class="ndef" data-ndef="3"></span>$\Sigma$ — Covariance matrix, $d\times d$, symmetric positive definite
- <span class="ndef" data-ndef="5"></span>$\mathcal N(\boldsymbol\mu,\Sigma)$ — Multivariate normal (Gaussian) distribution
- <span class="ndef" data-ndef="6"></span>$\mathbf Z$ — Standard normal vector, $\mathcal N(\mathbf 0,I)$
- <span class="ndef" data-ndef="7"></span>$A$ — A fixed invertible matrix with $AA^T=\Sigma$. (Elsewhere $A$ names an event; here it is a matrix.)
- <span class="ndef" data-ndef="8"></span>$B$ — A fixed $k\times d$ matrix. (Elsewhere $B$ names a set; here it is a matrix.)
- <span class="ndef" data-ndef="9"></span>$\mathbf X_1$ — First block of coordinates of $\mathbf X$
- <span class="ndef" data-ndef="10"></span>$\mathbf X_2$ — Second block of coordinates of $\mathbf X$
- <span class="ndef" data-ndef="11"></span>$\Sigma_{11}$ — Covariance of $\mathbf X_1$
- <span class="ndef" data-ndef="12"></span>$\Sigma_{22}$ — Covariance of $\mathbf X_2$
- <span class="ndef" data-ndef="13"></span>$\Sigma_{12}$ — Cross-covariance of $\mathbf X_1$ and $\mathbf X_2$
- <span class="ndef" data-ndef="14"></span>$\Sigma_{21}$ — Cross-covariance of $\mathbf X_2$ and $\mathbf X_1$, $\Sigma_{12}^T$
- <span class="ndef" data-ndef="15"></span>$\Delta(\mathbf x)$ — Mahalanobis distance from $\mathbf x$ to $\boldsymbol\mu$
- <span class="ndef" data-ndef="16"></span>$\rho$ — Correlation coefficient (two-dimensional case)
- <span class="ndef" data-ndef="17"></span>$\mathbf t$ — Argument of the MGF, a vector
- <span class="ndef" data-ndef="18"></span>$M_{\mathbf X}(\mathbf t)$ — Moment generating function (MGF) of $\mathbf X$, $\mathbb E[e^{\mathbf t^T\mathbf X}]$
- <span class="ndef" data-ndef="19"></span>$\sigma$ — Standard deviation in the one-dimensional case, $\Sigma=\sigma^2$
- <span class="ndef" data-ndef="20"></span>$Z_i$ — The $i$-th standard normal in $\mathbf Z$
- <span class="ndef" data-ndef="21"></span>$\mathbf z$ — A value of $\mathbf Z$
- <span class="ndef" data-ndef="22"></span>$\mathbf r$ — Offset from the mean, $\mathbf x-\boldsymbol\mu$
- <span class="ndef" data-ndef="23"></span>$\mathbf s$ — The vector $A^T\mathbf t$
- <span class="ndef" data-ndef="24"></span>$s$ — A real argument of a one-dimensional MGF
- <span class="ndef" data-ndef="25"></span>$\mathbf a$ — A fixed vector, giving the linear combination $\mathbf a^T\mathbf X$
- <span class="ndef" data-ndef="26"></span>$\mathbf c$ — A fixed shift vector in $\mathbb R^k$
- <span class="ndef" data-ndef="27"></span>$k$ — Number of rows of $B$: the dimension after the affine map
- <span class="ndef" data-ndef="28"></span>$K$ — Regression matrix $\Sigma_{12}\Sigma_{22}^{-1}$
- <span class="ndef" data-ndef="29"></span>$\mathbf W$ — Residual $\mathbf X_1-K\mathbf X_2$, independent of $\mathbf X_2$
- <span class="ndef" data-ndef="30"></span>$U$ — Orthogonal matrix of eigenvectors, $\Sigma=U\Lambda U^T$
- <span class="ndef" data-ndef="31"></span>$\mathbf u_i$ — The $i$-th eigenvector of $\Sigma$
- <span class="ndef" data-ndef="32"></span>$\Lambda$ — Diagonal matrix of eigenvalues
- <span class="ndef" data-ndef="33"></span>$\lambda_i$ — The $i$-th eigenvalue of $\Sigma$
- <span class="ndef" data-ndef="34"></span>$\mathbf y$ — Coordinates in the eigenbasis, $U^T(\mathbf x-\boldsymbol\mu)$
- <span class="ndef" data-ndef="35"></span>$c$ — A constant level of $\Delta^2$, fixing one contour
- <span class="ndef" data-ndef="36"></span>$I$ — Identity matrix
- <span class="ndef" data-ndef="37"></span>$X$ — A one-dimensional random variable in the counterexample
- <span class="ndef" data-ndef="38"></span>$Y$ — A second random variable in the counterexample, $Y=SX$
- <span class="ndef" data-ndef="39"></span>$S$ — A random sign, $\pm1$ with probability $\frac12$ each
- <span class="ndef" data-ndef="40"></span>$\mu$ — Mean in the one-dimensional case
- <span class="ndef" data-ndef="41"></span>$a$ — A real number in $e^{a+b}=e^ae^b$
- <span class="ndef" data-ndef="42"></span>$b$ — A real number in $e^{a+b}=e^ae^b$
- <span class="ndef" data-ndef="43"></span>$z_i$ — The $i$-th entry of $\mathbf z$
- <span class="ndef" data-ndef="44"></span>$\chi$ — As $\chi^2_d$: the chi-squared distribution with $d$ degrees of freedom
- <span class="ndef" data-ndef="45"></span>$x$ — A fixed value of an RV
- <span class="ndef" data-ndef="46"></span>$X_j$ — $j$-th coordinate of $\mathbf X$, a scalar RV
- <span class="ndef" data-ndef="47"></span>$x_j$ — $j$-th coordinate of $\mathbf x$, a number
- <span class="ndef" data-ndef="48"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="59"></span>$p_X$ — Density of $X$ (acts on points; not a probability)
- <span class="ndef" data-ndef="64"></span>$p_{\mathbf X}$ — Joint density of $\mathbf X$
- <span class="ndef" data-ndef="67"></span>$y$ — A fixed value of $Y$
- <span class="ndef" data-ndef="71"></span>$T$ — Transpose
- <span class="ndef" data-ndef="73"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="74"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="75"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="76"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="79"></span>$i$ — An index
- <span class="ndef" data-ndef="82"></span>$p_{\mathbf Z}$ — Density of $\mathbf Z$ (acts on points; not a probability)

</div>
