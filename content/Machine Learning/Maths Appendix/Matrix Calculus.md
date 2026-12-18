---
description: "Matrix calculus with gradients shaped like the variable: identities for linear and quadratic forms, gradients with respect to a matrix, and second-order checks."
modified: 2026-01-21
lastmod: 2026-12-10
tags: [calculus]
aliases: [Gradient Identities, Hessian]
---

## Convention

For a scalar function ${\htmlData{tip=0}{f}}:{\htmlData{tip=29}{\mathbb R}}^{\htmlData{tip=3}{d}}\to{\htmlData{tip=29}{\mathbb R}}$, the **gradient** is the vector of partial derivatives, with the same shape as ${\htmlData{tip=1}{\theta}}$:

$$
{\htmlData{tip=4}{\nabla_\theta f}}
=
\begin{bmatrix}
\dfrac{\partial {\htmlData{tip=0}{f}}}{\partial{\htmlData{tip=2}{\theta_1}}}\\ \vdots\\ \dfrac{\partial {\htmlData{tip=0}{f}}}{\partial{\htmlData{tip=2}{\theta_d}}}
\end{bmatrix}
$$

The **Hessian** ${\htmlData{tip=5}{\nabla^2_\theta f}}$ is the ${\htmlData{tip=3}{d}}\times {\htmlData{tip=3}{d}}$ matrix of second derivatives, $[{\htmlData{tip=4}{\nabla}}^2{\htmlData{tip=0}{f}}]_{{\htmlData{tip=6}{k}}{\htmlData{tip=7}{l}}}=\dfrac{\partial^2{\htmlData{tip=0}{f}}}{\partial{\htmlData{tip=2}{\theta_k}}\,\partial{\htmlData{tip=2}{\theta_l}}}$.

**How to derive any identity:** write the expression with indices (as sums), take $\partial/\partial{\htmlData{tip=2}{\theta_k}}$ of the scalar, then reassemble the vector.

---

## Identities

### Linear Function

$$
\boxed{\nabla_{\htmlData{tip=1}{\theta}}\big({\htmlData{tip=9}{\mathbf a}}^{\htmlData{tip=25}{T}}{\htmlData{tip=1}{\theta}}\big)={\htmlData{tip=9}{\mathbf a}}}
$$

> [!proof]- Derivation
> ${\htmlData{tip=9}{\mathbf a}}^{\htmlData{tip=25}{T}}{\htmlData{tip=1}{\theta}}=\sum_{\htmlData{tip=8}{j}}{\htmlData{tip=10}{a_j}}{\htmlData{tip=2}{\theta_j}}$, so $\partial/\partial{\htmlData{tip=2}{\theta_k}}={\htmlData{tip=10}{a_k}}$.

### Quadratic Form

For a ${\htmlData{tip=3}{d}}\times {\htmlData{tip=3}{d}}$ matrix ${\htmlData{tip=11}{A}}$:

$$
\boxed{\nabla_{\htmlData{tip=1}{\theta}}\big({\htmlData{tip=1}{\theta}}^{\htmlData{tip=25}{T}}{\htmlData{tip=11}{A}}{\htmlData{tip=1}{\theta}}\big)=({\htmlData{tip=11}{A}}+{\htmlData{tip=11}{A}}^{\htmlData{tip=25}{T}}){\htmlData{tip=1}{\theta}}}
\qquad
\big(=2{\htmlData{tip=11}{A}}{\htmlData{tip=1}{\theta}}\ \text{if }{\htmlData{tip=11}{A}}\text{ is symmetric}\big)
$$

> [!proof]- Derivation
> ${\htmlData{tip=1}{\theta}}^{\htmlData{tip=25}{T}}{\htmlData{tip=11}{A}}{\htmlData{tip=1}{\theta}}=\sum_{\htmlData{tip=8}{j}}\sum_{\htmlData{tip=7}{l}}{\htmlData{tip=2}{\theta_j}}{\htmlData{tip=12}{A_{jl}}}{\htmlData{tip=2}{\theta_l}}$. Differentiating by ${\htmlData{tip=2}{\theta_k}}$ hits the terms with ${\htmlData{tip=8}{j}}={\htmlData{tip=6}{k}}$ and the terms with ${\htmlData{tip=7}{l}}={\htmlData{tip=6}{k}}$:
>
> $$
> \frac{\partial}{\partial{\htmlData{tip=2}{\theta_k}}}
> =
> \sum_{\htmlData{tip=7}{l}}{\htmlData{tip=12}{A_{kl}}}{\htmlData{tip=2}{\theta_l}}+\sum_{\htmlData{tip=8}{j}}{\htmlData{tip=2}{\theta_j}}{\htmlData{tip=12}{A_{jk}}}
> =
> ({\htmlData{tip=11}{A}}{\htmlData{tip=1}{\theta}})_{\htmlData{tip=6}{k}}+({\htmlData{tip=11}{A}}^{\htmlData{tip=25}{T}}{\htmlData{tip=1}{\theta}})_{\htmlData{tip=6}{k}}
> $$

### Squared Distance

$$
\boxed{\nabla_{\htmlData{tip=1}{\theta}}\Vert{\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=1}{\theta}}\Vert^2=-2({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=1}{\theta}})}
$$

> [!proof]- Derivation
> $\Vert{\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=1}{\theta}}\Vert^2=\sum_{\htmlData{tip=8}{j}}({\htmlData{tip=16}{v_j}}-{\htmlData{tip=2}{\theta_j}})^2$, so
>
> $$
> \frac{\partial}{\partial{\htmlData{tip=2}{\theta_k}}}=2({\htmlData{tip=16}{v_k}}-{\htmlData{tip=2}{\theta_k}})\cdot\underbrace{(-1)}_{\text{inner derivative}}
> $$

**Note:** the minus sign comes from the chain rule, since ${\htmlData{tip=1}{\theta}}$ enters as $-{\htmlData{tip=1}{\theta}}$, and it is easy to drop. Dropping it doesn't change where the gradient is zero, but it flips the Hessian, and with it the max-vs-min check.

### Mahalanobis Distance

For symmetric invertible ${\htmlData{tip=20}{\Sigma}}$:

$$
\boxed{{\htmlData{tip=4}{\nabla}}_{{\htmlData{tip=19}{\boldsymbol\mu}}}\Big[({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})^{\htmlData{tip=25}{T}}{\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})\Big]=-2\,{\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})}
$$

> [!proof]- Derivation (3 steps)
> - **Step 1: substitute.** Let ${\htmlData{tip=21}{\mathbf r}}={\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}}$ and ${\htmlData{tip=11}{A}}={\htmlData{tip=20}{\Sigma}}^{-1}$, which is symmetric. The expression is the quadratic form ${\htmlData{tip=21}{\mathbf r}}^{\htmlData{tip=25}{T}}{\htmlData{tip=11}{A}}{\htmlData{tip=21}{\mathbf r}}$.
> - **Step 2: gradient in ${\htmlData{tip=21}{\mathbf r}}$.** By the quadratic-form rule with symmetric ${\htmlData{tip=11}{A}}$, it is $2{\htmlData{tip=11}{A}}{\htmlData{tip=21}{\mathbf r}}$.
> - **Step 3: chain rule back to ${\htmlData{tip=19}{\boldsymbol\mu}}$.** ${\htmlData{tip=21}{\mathbf r}}={\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}}$ changes by $-1$ for each unit change in ${\htmlData{tip=19}{\boldsymbol\mu}}$, so multiply by $-1$: $-2{\htmlData{tip=11}{A}}{\htmlData{tip=21}{\mathbf r}}=-2{\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})$.

With ${\htmlData{tip=20}{\Sigma}}={\htmlData{tip=23}{I}}$ this is the squared distance identity.

### Gradient of a Gaussian Density

$$
\boxed{
{\htmlData{tip=4}{\nabla}}_{{\htmlData{tip=19}{\boldsymbol\mu}}}\,{\htmlData{tip=22}{\mathcal N}}({\htmlData{tip=15}{\mathbf v}};{\htmlData{tip=19}{\boldsymbol\mu}},{\htmlData{tip=20}{\Sigma}})
=
{\htmlData{tip=22}{\mathcal N}}({\htmlData{tip=15}{\mathbf v}};{\htmlData{tip=19}{\boldsymbol\mu}},{\htmlData{tip=20}{\Sigma}})\ {\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})
}
$$

> [!proof]- Derivation (4 steps)
> - **Step 1: the log trick.** For a positive ${\htmlData{tip=0}{f}}$, ${\htmlData{tip=4}{\nabla}}\log {\htmlData{tip=0}{f}}=\frac{\nabla {\htmlData{tip=0}{f}}}{{\htmlData{tip=0}{f}}}$ (chain rule), so $\nabla {\htmlData{tip=0}{f}}={\htmlData{tip=0}{f}}\,{\htmlData{tip=4}{\nabla}}\log {\htmlData{tip=0}{f}}$. The log of a Gaussian is easier to differentiate than the Gaussian itself.
> - **Step 2: the log-density.** Only the exponent depends on ${\htmlData{tip=19}{\boldsymbol\mu}}$; the normalising constant does not:
>
> $$
> \log{\htmlData{tip=22}{\mathcal N}}({\htmlData{tip=15}{\mathbf v}};{\htmlData{tip=19}{\boldsymbol\mu}},{\htmlData{tip=20}{\Sigma}})
> =
> \text{const}-\tfrac12({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})^{\htmlData{tip=25}{T}}{\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})
> $$
>
> - **Step 3: differentiate** with the Mahalanobis identity: $-\tfrac12\cdot\big(-2{\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})\big)={\htmlData{tip=20}{\Sigma}}^{-1}({\htmlData{tip=15}{\mathbf v}}-{\htmlData{tip=19}{\boldsymbol\mu}})$.
> - **Step 4: multiply back by ${\htmlData{tip=0}{f}}$** (Step 1) to get the boxed result.

---

## Gradients with Respect to a Matrix

For a scalar function ${\htmlData{tip=0}{f}}$ of a ${\htmlData{tip=3}{d}}\times {\htmlData{tip=3}{d}}$ matrix ${\htmlData{tip=11}{A}}$, $\nabla_{\htmlData{tip=11}{A}}{\htmlData{tip=0}{f}}$ is the ${\htmlData{tip=3}{d}}\times {\htmlData{tip=3}{d}}$ matrix of partial derivatives, $[\nabla_{\htmlData{tip=11}{A}}{\htmlData{tip=0}{f}}]_{{\htmlData{tip=6}{k}}{\htmlData{tip=7}{l}}}=\dfrac{\partial {\htmlData{tip=0}{f}}}{\partial {\htmlData{tip=12}{A_{kl}}}}$. The method is the same as for vectors: write ${\htmlData{tip=0}{f}}$ with indices and differentiate one entry at a time.

### Quadratic Form in the Matrix

For a fixed vector ${\htmlData{tip=21}{\mathbf r}}$:

$$
\boxed{\nabla_{\htmlData{tip=11}{A}}\big({\htmlData{tip=21}{\mathbf r}}^{\htmlData{tip=25}{T}}{\htmlData{tip=11}{A}}{\htmlData{tip=21}{\mathbf r}}\big)={\htmlData{tip=21}{\mathbf r}}{\htmlData{tip=21}{\mathbf r}}^{\htmlData{tip=25}{T}}}
$$

> [!proof]- Derivation
> ${\htmlData{tip=21}{\mathbf r}}^{\htmlData{tip=25}{T}}{\htmlData{tip=11}{A}}{\htmlData{tip=21}{\mathbf r}}=\sum_{\htmlData{tip=6}{k}}\sum_{\htmlData{tip=7}{l}}{\htmlData{tip=24}{r_k}}{\htmlData{tip=12}{A_{kl}}}{\htmlData{tip=24}{r_l}}$. Each entry ${\htmlData{tip=12}{A_{kl}}}$ appears in exactly one term, multiplied by ${\htmlData{tip=24}{r_k}}{\htmlData{tip=24}{r_l}}$. So $\dfrac{\partial}{\partial {\htmlData{tip=12}{A_{kl}}}}={\htmlData{tip=24}{r_k}}{\htmlData{tip=24}{r_l}}$, which is the $({\htmlData{tip=6}{k}},{\htmlData{tip=7}{l}})$ entry of the outer product ${\htmlData{tip=21}{\mathbf r}}{\htmlData{tip=21}{\mathbf r}}^{\htmlData{tip=25}{T}}$.

### Log-Determinant

For invertible ${\htmlData{tip=11}{A}}$ with $|{\htmlData{tip=11}{A}}|>0$:

$$
\boxed{\nabla_{\htmlData{tip=11}{A}}\log|{\htmlData{tip=11}{A}}|=({\htmlData{tip=11}{A}}^{-1})^{\htmlData{tip=25}{T}}}
\qquad\big(={\htmlData{tip=11}{A}}^{-1}\ \text{if }{\htmlData{tip=11}{A}}\text{ is symmetric}\big)
$$

> [!proof]- Derivation (4 steps)
> - **Step 1: cofactor expansion.** Expanding the determinant along row ${\htmlData{tip=6}{k}}$ gives $|{\htmlData{tip=11}{A}}|=\sum_{\htmlData{tip=7}{l}}{\htmlData{tip=12}{A_{kl}}}{\htmlData{tip=14}{C_{kl}}}$, where ${\htmlData{tip=14}{C_{kl}}}$ is the cofactor of entry $({\htmlData{tip=6}{k}},{\htmlData{tip=7}{l}})$. ${\htmlData{tip=14}{C_{kl}}}$ is built from the other rows and columns, so it does not contain ${\htmlData{tip=12}{A_{kl}}}$.
> - **Step 2: differentiate the determinant.** Only the term with ${\htmlData{tip=12}{A_{kl}}}$ depends on it, so $\dfrac{\partial|{\htmlData{tip=11}{A}}|}{\partial {\htmlData{tip=12}{A_{kl}}}}={\htmlData{tip=14}{C_{kl}}}$.
> - **Step 3: chain rule through the log.** $\dfrac{\partial\log|{\htmlData{tip=11}{A}}|}{\partial {\htmlData{tip=12}{A_{kl}}}}=\dfrac{1}{|{\htmlData{tip=11}{A}}|}\dfrac{\partial|{\htmlData{tip=11}{A}}|}{\partial {\htmlData{tip=12}{A_{kl}}}}=\dfrac{{\htmlData{tip=14}{C_{kl}}}}{|{\htmlData{tip=11}{A}}|}$.
> - **Step 4: recognise the inverse.** The inverse is the transposed cofactor matrix divided by the determinant: $({\htmlData{tip=11}{A}}^{-1})_{{\htmlData{tip=7}{l}}{\htmlData{tip=6}{k}}}={\htmlData{tip=14}{C_{kl}}}/|{\htmlData{tip=11}{A}}|$. So the gradient matrix is $({\htmlData{tip=11}{A}}^{-1})^{\htmlData{tip=25}{T}}$.

**Note:** for a symmetric ${\htmlData{tip=11}{A}}$, the entries ${\htmlData{tip=12}{A_{kl}}}$ and ${\htmlData{tip=12}{A_{lk}}}$ are really the same variable. Treating them as separate, as above, still gives the correct stationary point.

---

## Second-Order Check

At a stationary point ${\htmlData{tip=1}{\theta}}^*$ ($\nabla {\htmlData{tip=0}{f}}({\htmlData{tip=1}{\theta}}^*)=0$):

| Hessian at ${\htmlData{tip=1}{\theta}}^*$  | Conclusion                |
| ---------------------- | ------------------------- |
| Negative definite      | Strict local **maximum**  |
| Positive definite      | Strict local **minimum**  |
| Indefinite             | Saddle point              |

If the Hessian is negative semi-definite **everywhere**, ${\htmlData{tip=0}{f}}$ is concave. Then any stationary point is a **global** maximum, and it is unique if ${\htmlData{tip=0}{f}}$ is strictly concave.

**Example:** given points ${\htmlData{tip=17}{\mathbf v_1}},\ldots,{\htmlData{tip=17}{\mathbf v_N}}\in{\htmlData{tip=29}{\mathbb R}}^{\htmlData{tip=3}{d}}$, maximise

$$
{\htmlData{tip=0}{f}}({\htmlData{tip=1}{\theta}})=-\frac12\sum_{{\htmlData{tip=33}{i}}=1}^{\htmlData{tip=18}{{N}}}\Vert{\htmlData{tip=17}{\mathbf v_i}}-{\htmlData{tip=1}{\theta}}\Vert^2
$$

- **Gradient** (squared distance identity): $\nabla {\htmlData{tip=0}{f}}=\sum_{\htmlData{tip=33}{i}}({\htmlData{tip=17}{\mathbf v_i}}-{\htmlData{tip=1}{\theta}})$. It is zero at ${\htmlData{tip=1}{\theta}}^*=\frac1{\htmlData{tip=18}{N}}\sum_{\htmlData{tip=33}{i}}{\htmlData{tip=17}{\mathbf v_i}}$, the mean of the points.
- **Hessian:** differentiating $\sum_{\htmlData{tip=33}{i}}{\htmlData{tip=17}{\mathbf v_i}}-{\htmlData{tip=18}{N}}{\htmlData{tip=1}{\theta}}$ once more gives ${\htmlData{tip=4}{\nabla}}^2{\htmlData{tip=0}{f}}=-{\htmlData{tip=18}{N}}\,{\htmlData{tip=23}{I}}$. This is negative definite everywhere, so ${\htmlData{tip=0}{f}}$ is strictly concave and the mean is its unique global maximum.


<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$f$ — A scalar function $f:\mathbb R^d\to\mathbb R$
- <span class="ndef" data-ndef="1"></span>$\theta$ — The vector being differentiated with respect to
- <span class="ndef" data-ndef="2"></span>$\theta_k$ — The $k$-th entry of $\theta$
- <span class="ndef" data-ndef="3"></span>$d$ — Dimension of $\theta$
- <span class="ndef" data-ndef="4"></span>$\nabla_\theta f$ — Gradient of $f$
- <span class="ndef" data-ndef="5"></span>$\nabla^2_\theta f$ — Hessian matrix of $f$
- <span class="ndef" data-ndef="6"></span>$k$ — An entry index
- <span class="ndef" data-ndef="7"></span>$l$ — A second entry index
- <span class="ndef" data-ndef="8"></span>$j$ — A summation index
- <span class="ndef" data-ndef="9"></span>$\mathbf a$ — A fixed vector
- <span class="ndef" data-ndef="10"></span>$a_k$ — The $k$-th entry of $\mathbf a$
- <span class="ndef" data-ndef="11"></span>$A$ — A fixed square matrix
- <span class="ndef" data-ndef="12"></span>$A_{kl}$ — Entry $(k,l)$ of $A$
- <span class="ndef" data-ndef="14"></span>$C_{kl}$ — Cofactor of entry $(k,l)$
- <span class="ndef" data-ndef="15"></span>$\mathbf v$ — A fixed vector
- <span class="ndef" data-ndef="16"></span>$v_k$ — The $k$-th entry of $\mathbf v$
- <span class="ndef" data-ndef="17"></span>$\mathbf v_i$ — The $i$-th of $N$ fixed vectors
- <span class="ndef" data-ndef="18"></span>$N$ — Number of vectors
- <span class="ndef" data-ndef="19"></span>$\boldsymbol\mu$ — A mean vector
- <span class="ndef" data-ndef="20"></span>$\Sigma$ — A covariance matrix
- <span class="ndef" data-ndef="21"></span>$\mathbf r$ — Offset $\mathbf v-\boldsymbol\mu$
- <span class="ndef" data-ndef="22"></span>$\mathcal N$ — Normal (Gaussian) density
- <span class="ndef" data-ndef="23"></span>$I$ — Identity matrix
- <span class="ndef" data-ndef="24"></span>$r_k$ — The $k$-th entry of $\mathbf r$
- <span class="ndef" data-ndef="25"></span>$T$ — Transpose
- <span class="ndef" data-ndef="29"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="33"></span>$i$ — An index

</div>
