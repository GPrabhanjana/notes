---
description: "The Gaussian integral evaluated in polar coordinates, and the gamma function with its recursion, factorial values and Gamma(1/2) = sqrt(pi)."
modified: 2026-01-11
lastmod: 2026-12-10
tags: [calculus]
aliases: [Gaussian Integral, Euler-Poisson Integral, Completing the Square, Gamma Function, Beta Function, Factorial]
---

## Gaussian Integral

### The Basic Integral

$$
\boxed{\int_{-\infty}^{\infty}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}^2}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\sqrt{\htmlData{tip=34}{\pi}}}
$$

${\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}^2}$ has no antiderivative in terms of elementary functions, so this cannot be done by the usual "find ${\htmlData{tip=23}{F}}$ and subtract". The trick is to square the integral and move to two dimensions.

> [!proof]- Derivation by polar coordinates (4 steps)
> **Step 1: square it.** Call the integral ${\htmlData{tip=0}{I}}$ (just a name for this value). Write the second copy with a different variable name, ${\htmlData{tip=12}{y}}$:
>
> $$
> {\htmlData{tip=0}{I}}^2=\Big(\int {\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}\Big)\Big(\int {\htmlData{tip=24}{e}}^{-{\htmlData{tip=12}{y}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=12}{y}}\Big)=\iint_{{\htmlData{tip=35}{\mathbb R}}^2}{\htmlData{tip=24}{e}}^{-({\htmlData{tip=11}{x}}^2+{\htmlData{tip=12}{y}}^2)}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=12}{y}}
> $$
>
> **Step 2: switch to polar coordinates.** ${\htmlData{tip=11}{x}}^2+{\htmlData{tip=12}{y}}^2={\htmlData{tip=3}{r}}^2$, and the area element is ${\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=12}{y}}={\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=4}{\theta}}$ (a small polar patch has sides ${\htmlData{tip=33}{d}}{\htmlData{tip=3}{r}}$ and ${\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=4}{\theta}}$). The plane is ${\htmlData{tip=3}{r}}\in[0,\infty)$, ${\htmlData{tip=4}{\theta}}\in[0,2{\htmlData{tip=34}{\pi}})$:
>
> $$
> {\htmlData{tip=0}{I}}^2=\int_0^{2{\htmlData{tip=34}{\pi}}}\int_0^\infty {\htmlData{tip=24}{e}}^{-{\htmlData{tip=3}{r}}^2}\,{\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=4}{\theta}}
> $$
>
> **Step 3: the extra ${\htmlData{tip=3}{r}}$ makes it integrable.** Substitute ${\htmlData{tip=13}{u}}={\htmlData{tip=3}{r}}^2$, ${\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}=2{\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=3}{r}}$:
>
> $$
> \int_0^\infty {\htmlData{tip=24}{e}}^{-{\htmlData{tip=3}{r}}^2}{\htmlData{tip=3}{r}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=3}{r}}=\frac12\int_0^\infty {\htmlData{tip=24}{e}}^{-{\htmlData{tip=13}{u}}}{\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}=\frac12
> $$
>
> **Step 4: the angle integral** is $\int_0^{2{\htmlData{tip=34}{\pi}}}{\htmlData{tip=33}{d}}{\htmlData{tip=4}{\theta}}=2{\htmlData{tip=34}{\pi}}$. So ${\htmlData{tip=0}{I}}^2=2{\htmlData{tip=34}{\pi}}\cdot\frac12={\htmlData{tip=34}{\pi}}$. Since ${\htmlData{tip=0}{I}}>0$, ${\htmlData{tip=0}{I}}=\sqrt{\htmlData{tip=34}{\pi}}$.

---

### Scaled Version

$$
\boxed{\int_{-\infty}^{\infty}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\sqrt{\frac{{\htmlData{tip=34}{\pi}}}{{\htmlData{tip=1}{a}}}}}
\qquad({\htmlData{tip=1}{a}}>0)
$$

> [!proof]- Derivation
> Substitute ${\htmlData{tip=13}{u}}=\sqrt {\htmlData{tip=1}{a}}\,{\htmlData{tip=11}{x}}$, ${\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}={\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}/\sqrt {\htmlData{tip=1}{a}}$: $\frac{1}{\sqrt {\htmlData{tip=1}{a}}}\int {\htmlData{tip=24}{e}}^{-{\htmlData{tip=13}{u}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}=\frac{\sqrt{\htmlData{tip=34}{\pi}}}{\sqrt {\htmlData{tip=1}{a}}}$.

**Special case** ${\htmlData{tip=1}{a}}=\frac{1}{2{\htmlData{tip=20}{\sigma}}^2}$:

$$
\int_{-\infty}^{\infty}{\htmlData{tip=24}{e}}^{-\frac{{\htmlData{tip=11}{x}}^2}{2{\htmlData{tip=20}{\sigma}}^2}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\sqrt{2{\htmlData{tip=34}{\pi}}{\htmlData{tip=20}{\sigma}}^2}
$$

This is where the normalising constant $\frac{1}{\sqrt{2{\htmlData{tip=34}{\pi}}{\htmlData{tip=20}{\sigma}}^2}}$ of the normal density comes from. With ${\htmlData{tip=20}{\sigma}}=1$: $\int {\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}^2/2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\sqrt{2{\htmlData{tip=34}{\pi}}}$.

---

### With a Linear Term

$$
\boxed{\int_{-\infty}^{\infty}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2+{\htmlData{tip=2}{b}}{\htmlData{tip=11}{x}}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\sqrt{\frac{{\htmlData{tip=34}{\pi}}}{{\htmlData{tip=1}{a}}}}\;{\htmlData{tip=24}{e}}^{\frac{{\htmlData{tip=2}{b}}^2}{4{\htmlData{tip=1}{a}}}}}
$$

> [!proof]- Derivation by completing the square (3 steps)
> **Step 1: factor out $-{\htmlData{tip=1}{a}}$** from the ${\htmlData{tip=11}{x}}$ terms:
>
> $$
> -{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2+{\htmlData{tip=2}{b}}{\htmlData{tip=11}{x}}=-{\htmlData{tip=1}{a}}\Big({\htmlData{tip=11}{x}}^2-\frac {\htmlData{tip=2}{b}}{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}\Big)
> $$
>
> **Step 2: complete the square.** ${\htmlData{tip=11}{x}}^2-\frac {\htmlData{tip=2}{b}}{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}=\big({\htmlData{tip=11}{x}}-\frac{{\htmlData{tip=2}{b}}}{2{\htmlData{tip=1}{a}}}\big)^2-\frac{{\htmlData{tip=2}{b}}^2}{4{\htmlData{tip=1}{a}}^2}$ (expand the square to check: it gives ${\htmlData{tip=11}{x}}^2-\frac {\htmlData{tip=2}{b}}{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}+\frac{{\htmlData{tip=2}{b}}^2}{4{\htmlData{tip=1}{a}}^2}$, so subtract that last term). Multiply back by $-{\htmlData{tip=1}{a}}$:
>
> $$
> -{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2+{\htmlData{tip=2}{b}}{\htmlData{tip=11}{x}}=-{\htmlData{tip=1}{a}}\Big({\htmlData{tip=11}{x}}-\frac{{\htmlData{tip=2}{b}}}{2{\htmlData{tip=1}{a}}}\Big)^2+\frac{{\htmlData{tip=2}{b}}^2}{4{\htmlData{tip=1}{a}}}
> $$
>
> **Step 3: integrate.** ${\htmlData{tip=24}{e}}^{{\htmlData{tip=2}{b}}^2/4{\htmlData{tip=1}{a}}}$ is a constant. Shifting ${\htmlData{tip=11}{x}}$ by $\frac{{\htmlData{tip=2}{b}}}{2{\htmlData{tip=1}{a}}}$ doesn't change an integral over the whole line, so the rest is the scaled version, $\sqrt{{\htmlData{tip=34}{\pi}}/{\htmlData{tip=1}{a}}}$.

**Completing the square is the key move** for any Gaussian computation: rewrite the exponent as $-{\htmlData{tip=1}{a}}({\htmlData{tip=11}{x}}-{\htmlData{tip=19}{c}})^2+\text{const}$, then read off the centre ${\htmlData{tip=19}{c}}$ and the constant.

---

### Gaussian Moments

$$
\int_{-\infty}^{\infty}{\htmlData{tip=11}{x}}\,{\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=0,
\qquad
\int_{-\infty}^{\infty}{\htmlData{tip=11}{x}}^2{\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\frac{1}{2{\htmlData{tip=1}{a}}}\sqrt{\frac{\htmlData{tip=34}{\pi}} {\htmlData{tip=1}{a}}}
$$

- **Odd powers vanish:** ${\htmlData{tip=11}{x}}\,{\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}$ is odd, so the two halves cancel.
- **Second moment, by differentiating in ${\htmlData{tip=1}{a}}$.** Differentiate both sides of $\int {\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\sqrt{\htmlData{tip=34}{\pi}}\,{\htmlData{tip=1}{a}}^{-1/2}$ with respect to ${\htmlData{tip=1}{a}}$. The left side gives $\int(-{\htmlData{tip=11}{x}}^2){\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}$, and the right side $-\frac12\sqrt{\htmlData{tip=34}{\pi}}\,{\htmlData{tip=1}{a}}^{-3/2}$. Cancel the minus signs: $\int {\htmlData{tip=11}{x}}^2{\htmlData{tip=24}{e}}^{-{\htmlData{tip=1}{a}}{\htmlData{tip=11}{x}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\frac{\sqrt{\htmlData{tip=34}{\pi}}}{2}{\htmlData{tip=1}{a}}^{-3/2}=\frac{1}{2{\htmlData{tip=1}{a}}}\sqrt{\frac{\htmlData{tip=34}{\pi}} {\htmlData{tip=1}{a}}}$.

Repeating gives every even moment.

---

### Multivariate Version

For a symmetric positive definite matrix ${\htmlData{tip=5}{A}}$:

$$
\boxed{\int_{{\htmlData{tip=35}{\mathbb R}}^{\htmlData{tip=30}{d}}}\exp\Big(-\frac12{\htmlData{tip=25}{\mathbf x}}^{\htmlData{tip=32}{T}}{\htmlData{tip=5}{A}}{\htmlData{tip=25}{\mathbf x}}\Big)\,{\htmlData{tip=33}{d}}{\htmlData{tip=25}{\mathbf x}}=\frac{(2{\htmlData{tip=34}{\pi}})^{{\htmlData{tip=30}{d}}/2}}{|{\htmlData{tip=5}{A}}|^{1/2}}}
$$

> [!proof]- Derivation by rotating to the eigenbasis (3 steps)
> **Step 1: diagonalise.** ${\htmlData{tip=5}{A}}={\htmlData{tip=27}{U}}{\htmlData{tip=28}{\Lambda}} {\htmlData{tip=27}{U}}^{\htmlData{tip=32}{T}}$ with ${\htmlData{tip=27}{U}}$ orthogonal and ${\htmlData{tip=28}{\Lambda}}=\operatorname{diag}({\htmlData{tip=29}{\lambda_1}},\ldots,{\htmlData{tip=29}{\lambda_d}})$, all ${\htmlData{tip=29}{\lambda_i}}>0$.
>
> **Step 2: rotate.** Substitute ${\htmlData{tip=26}{\mathbf y}}={\htmlData{tip=27}{U}}^{\htmlData{tip=32}{T}}{\htmlData{tip=25}{\mathbf x}}$. A rotation has $|\det {\htmlData{tip=27}{U}}|=1$, so ${\htmlData{tip=33}{d}}{\htmlData{tip=25}{\mathbf x}}={\htmlData{tip=33}{d}}{\htmlData{tip=26}{\mathbf y}}$, and ${\htmlData{tip=25}{\mathbf x}}^{\htmlData{tip=32}{T}}{\htmlData{tip=5}{A}}{\htmlData{tip=25}{\mathbf x}}={\htmlData{tip=26}{\mathbf y}}^{\htmlData{tip=32}{T}}{\htmlData{tip=28}{\Lambda}}{\htmlData{tip=26}{\mathbf y}}=\sum_{\htmlData{tip=40}{i}}{\htmlData{tip=29}{\lambda_i}}{\htmlData{tip=12}{y_i}}^2$. The exponential of a sum is a product:
>
> $$
> \int\exp\Big(-\frac12\sum_{\htmlData{tip=40}{i}}{\htmlData{tip=29}{\lambda_i}}{\htmlData{tip=12}{y_i}}^2\Big){\htmlData{tip=33}{d}}{\htmlData{tip=26}{\mathbf y}}=\prod_{{\htmlData{tip=40}{i}}=1}^{\htmlData{tip=30}{{d}}}\int {\htmlData{tip=24}{e}}^{-\frac12{\htmlData{tip=29}{\lambda_i}}{\htmlData{tip=12}{y_i}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=12}{y_i}}
> $$
>
> **Step 3: one-dimensional pieces.** Each factor is the scaled version with ${\htmlData{tip=1}{a}}={\htmlData{tip=29}{\lambda_i}}/2$: $\sqrt{2{\htmlData{tip=34}{\pi}}/{\htmlData{tip=29}{\lambda_i}}}$. The product is $\frac{(2{\htmlData{tip=34}{\pi}})^{{\htmlData{tip=30}{d}}/2}}{\sqrt{\prod_{\htmlData{tip=40}{i}}{\htmlData{tip=29}{\lambda_i}}}}=\frac{(2{\htmlData{tip=34}{\pi}})^{{\htmlData{tip=30}{d}}/2}}{|{\htmlData{tip=5}{A}}|^{1/2}}$, since the determinant is the product of the eigenvalues.

With ${\htmlData{tip=5}{A}}={\htmlData{tip=31}{\Sigma}}^{-1}$, $|{\htmlData{tip=5}{A}}|^{-1/2}=|{\htmlData{tip=31}{\Sigma}}|^{1/2}$, which gives the normalising constant of the multivariate normal density.

---

## Gamma Function

### Gamma Function Definition

$$
\boxed{{\htmlData{tip=7}{\Gamma(\alpha)}}=\int_0^\infty {\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}},\qquad{\htmlData{tip=16}{\alpha}}>0}
$$

**It converges:** near $0$, ${\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}\approx1$ and $\int_0{\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}$ is finite when ${\htmlData{tip=16}{\alpha}}>0$. For large ${\htmlData{tip=11}{x}}$, the exponential decay beats any power.

It extends the factorial from whole numbers to all positive reals.

---

### Recursion

$$
\boxed{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=16}{\alpha}}+1)={\htmlData{tip=16}{\alpha}}\,{\htmlData{tip=7}{\Gamma(\alpha)}}}
$$

> [!proof]- Derivation by parts
> ${\htmlData{tip=7}{\Gamma}}({\htmlData{tip=16}{\alpha}}+1)=\int_0^\infty {\htmlData{tip=11}{x}}^{\htmlData{tip=16}{{\alpha}}}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}$. Take ${\htmlData{tip=13}{u}}={\htmlData{tip=11}{x}}^{\htmlData{tip=16}{\alpha}}$ and ${\htmlData{tip=33}{d}}{\htmlData{tip=22}{v}}={\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}$, so ${\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}={\htmlData{tip=16}{\alpha}} {\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}$ and ${\htmlData{tip=22}{v}}=-{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}$:
>
> $$
> {\htmlData{tip=7}{\Gamma}}({\htmlData{tip=16}{\alpha}}+1)=\Big[-{\htmlData{tip=11}{x}}^{\htmlData{tip=16}{\alpha}} {\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}\Big]_0^\infty+{\htmlData{tip=16}{\alpha}}\int_0^\infty {\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=0+{\htmlData{tip=16}{\alpha}}\,{\htmlData{tip=7}{\Gamma(\alpha)}}
> $$
>
> The boundary term is 0 at both ends: at ${\htmlData{tip=11}{x}}=0$ because ${\htmlData{tip=11}{x}}^{\htmlData{tip=16}{\alpha}}=0$ for ${\htmlData{tip=16}{\alpha}}>0$, and as ${\htmlData{tip=11}{x}}\to\infty$ because ${\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}$ wins over ${\htmlData{tip=11}{x}}^{\htmlData{tip=16}{\alpha}}$.

#### Factorials

${\htmlData{tip=7}{\Gamma}}(1)=\int_0^\infty {\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=1$. Apply the recursion repeatedly:

$$
{\htmlData{tip=7}{\Gamma}}(2)=1\cdot{\htmlData{tip=7}{\Gamma}}(1)=1,\quad
{\htmlData{tip=7}{\Gamma}}(3)=2\cdot{\htmlData{tip=7}{\Gamma}}(2)=2,\quad
{\htmlData{tip=7}{\Gamma}}(4)=3\cdot2=6,\ \ldots
$$

$$
\boxed{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=18}{n}})=({\htmlData{tip=18}{n}}-1)!\qquad {\htmlData{tip=18}{n}}=1,2,3,\ldots}
$$

---

### Half-Integer Values

$$
\boxed{{\htmlData{tip=7}{\Gamma}}\big(\tfrac12\big)=\sqrt{\htmlData{tip=34}{\pi}}}
$$

> [!proof]- Derivation (2 steps)
> **Step 1: substitute ${\htmlData{tip=11}{x}}={\htmlData{tip=13}{u}}^2$**, ${\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=2{\htmlData{tip=13}{u}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}$. Then ${\htmlData{tip=11}{x}}^{-1/2}={\htmlData{tip=13}{u}}^{-1}$, and the ${\htmlData{tip=13}{u}}$'s cancel:
>
> $$
> {\htmlData{tip=7}{\Gamma}}\big(\tfrac12\big)=\int_0^\infty {\htmlData{tip=11}{x}}^{-1/2}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\int_0^\infty {\htmlData{tip=13}{u}}^{-1}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=13}{u}}^2}\,2{\htmlData{tip=13}{u}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}=2\int_0^\infty {\htmlData{tip=24}{e}}^{-{\htmlData{tip=13}{u}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}
> $$
>
> **Step 2: half of the Gaussian integral.** ${\htmlData{tip=24}{e}}^{-{\htmlData{tip=13}{u}}^2}$ is symmetric, so $\int_0^\infty {\htmlData{tip=24}{e}}^{-{\htmlData{tip=13}{u}}^2}{\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}=\frac12\sqrt{\htmlData{tip=34}{\pi}}$ ([[Gaussian and Gamma Integrals#Gaussian Integral|Gaussian Integral]]). Twice that is $\sqrt{\htmlData{tip=34}{\pi}}$.

With the recursion: ${\htmlData{tip=7}{\Gamma}}(\tfrac32)=\tfrac12\sqrt{\htmlData{tip=34}{\pi}}$, ${\htmlData{tip=7}{\Gamma}}(\tfrac52)=\tfrac32\cdot\tfrac12\sqrt{\htmlData{tip=34}{\pi}}=\tfrac34\sqrt{\htmlData{tip=34}{\pi}}$, and so on.

---

### A Useful Integral

For ${\htmlData{tip=16}{\alpha}},{\htmlData{tip=2}{b}}>0$:

$$
\boxed{\int_0^\infty {\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=2}{b}} {\htmlData{tip=11}{x}}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\frac{{\htmlData{tip=7}{\Gamma(\alpha)}}}{{\htmlData{tip=2}{b}}^{\htmlData{tip=16}{\alpha}}}}
$$

> [!proof]- Derivation
> Substitute ${\htmlData{tip=13}{u}}={\htmlData{tip=2}{b}} {\htmlData{tip=11}{x}}$, ${\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}={\htmlData{tip=33}{d}}{\htmlData{tip=13}{u}}/{\htmlData{tip=2}{b}}$, and ${\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}={\htmlData{tip=13}{u}}^{{\htmlData{tip=16}{\alpha}}-1}/{\htmlData{tip=2}{b}}^{{\htmlData{tip=16}{\alpha}}-1}$. The powers of ${\htmlData{tip=2}{b}}$ combine to ${\htmlData{tip=2}{b}}^{-{\htmlData{tip=16}{\alpha}}}$, leaving ${\htmlData{tip=7}{\Gamma(\alpha)}}$.

---

### Beta Function

$$
\boxed{{\htmlData{tip=8}{B(\alpha,\beta)}}=\int_0^1{\htmlData{tip=15}{t}}^{{\htmlData{tip=16}{\alpha}}-1}(1-{\htmlData{tip=15}{t}})^{{\htmlData{tip=17}{\beta}}-1}\,{\htmlData{tip=33}{d}}{\htmlData{tip=15}{t}}=\frac{{\htmlData{tip=7}{\Gamma(\alpha)}}\,{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=17}{\beta}})}{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=16}{\alpha}}+{\htmlData{tip=17}{\beta}})}}
$$

> [!proof]- Derivation by a change of variables (4 steps)
> **Step 1: multiply two Gamma integrals.**
>
> $$
> {\htmlData{tip=7}{\Gamma(\alpha)}}{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=17}{\beta}})=\int_0^\infty\int_0^\infty {\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=12}{y}}^{{\htmlData{tip=17}{\beta}}-1}{\htmlData{tip=24}{e}}^{-({\htmlData{tip=11}{x}}+{\htmlData{tip=12}{y}})}\,{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=12}{y}}
> $$
>
> **Step 2: new variables: total and fraction.** Let ${\htmlData{tip=14}{s}}={\htmlData{tip=11}{x}}+{\htmlData{tip=12}{y}}\in(0,\infty)$ and ${\htmlData{tip=15}{t}}=\frac{{\htmlData{tip=11}{x}}}{{\htmlData{tip=11}{x}}+{\htmlData{tip=12}{y}}}\in(0,1)$. Going back: ${\htmlData{tip=11}{x}}={\htmlData{tip=14}{s}}{\htmlData{tip=15}{t}}$ and ${\htmlData{tip=12}{y}}={\htmlData{tip=14}{s}}(1-{\htmlData{tip=15}{t}})$.
>
> **Step 3: the Jacobian.**
>
> $$
> \det {\htmlData{tip=10}{J}}=\det\begin{bmatrix}\partial {\htmlData{tip=11}{x}}/\partial {\htmlData{tip=14}{s}}&\partial {\htmlData{tip=11}{x}}/\partial {\htmlData{tip=15}{t}}\\\partial {\htmlData{tip=12}{y}}/\partial {\htmlData{tip=14}{s}}&\partial {\htmlData{tip=12}{y}}/\partial {\htmlData{tip=15}{t}}\end{bmatrix}=\det\begin{bmatrix}{\htmlData{tip=15}{t}}&{\htmlData{tip=14}{s}}\\1-{\htmlData{tip=15}{t}}&-{\htmlData{tip=14}{s}}\end{bmatrix}=-{\htmlData{tip=14}{s}}{\htmlData{tip=15}{t}}-{\htmlData{tip=14}{s}}(1-{\htmlData{tip=15}{t}})=-{\htmlData{tip=14}{s}}
> $$
>
> so ${\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=12}{y}}=|\det {\htmlData{tip=10}{J}}|\,{\htmlData{tip=33}{d}}{\htmlData{tip=14}{s}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=15}{t}}={\htmlData{tip=14}{s}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=14}{s}}\,{\htmlData{tip=33}{d}}{\htmlData{tip=15}{t}}$.
>
> **Step 4: substitute and separate.** ${\htmlData{tip=11}{x}}^{{\htmlData{tip=16}{\alpha}}-1}{\htmlData{tip=12}{y}}^{{\htmlData{tip=17}{\beta}}-1}={\htmlData{tip=14}{s}}^{{\htmlData{tip=16}{\alpha}}+{\htmlData{tip=17}{\beta}}-2}\,{\htmlData{tip=15}{t}}^{{\htmlData{tip=16}{\alpha}}-1}(1-{\htmlData{tip=15}{t}})^{{\htmlData{tip=17}{\beta}}-1}$. With the extra ${\htmlData{tip=14}{s}}$ from the Jacobian:
>
> $$
> {\htmlData{tip=7}{\Gamma(\alpha)}}{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=17}{\beta}})=\underbrace{\int_0^\infty {\htmlData{tip=14}{s}}^{{\htmlData{tip=16}{\alpha}}+{\htmlData{tip=17}{\beta}}-1}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=14}{s}}}{\htmlData{tip=33}{d}}{\htmlData{tip=14}{s}}}_{{\htmlData{tip=7}{\Gamma}}({\htmlData{tip=16}{\alpha}}+{\htmlData{tip=17}{\beta}})}\cdot\underbrace{\int_0^1{\htmlData{tip=15}{t}}^{{\htmlData{tip=16}{\alpha}}-1}(1-{\htmlData{tip=15}{t}})^{{\htmlData{tip=17}{\beta}}-1}{\htmlData{tip=33}{d}}{\htmlData{tip=15}{t}}}_{{\htmlData{tip=8}{B(\alpha,\beta)}}}
> $$
>
> Divide by ${\htmlData{tip=7}{\Gamma}}({\htmlData{tip=16}{\alpha}}+{\htmlData{tip=17}{\beta}})$.

**Example:** ${\htmlData{tip=8}{B}}(2,3)=\int_0^1{\htmlData{tip=15}{t}}(1-{\htmlData{tip=15}{t}})^2{\htmlData{tip=33}{d}}{\htmlData{tip=15}{t}}$. By the formula: $\frac{{\htmlData{tip=7}{\Gamma}}(2){\htmlData{tip=7}{\Gamma}}(3)}{{\htmlData{tip=7}{\Gamma}}(5)}=\frac{1!\cdot2!}{4!}=\frac{2}{24}=\frac1{12}$. Directly: $\int_0^1({\htmlData{tip=15}{t}}-2{\htmlData{tip=15}{t}}^2+{\htmlData{tip=15}{t}}^3){\htmlData{tip=33}{d}}{\htmlData{tip=15}{t}}=\frac12-\frac23+\frac14=\frac{6-8+3}{12}=\frac1{12}$.

---

### Stirling's Approximation

For large ${\htmlData{tip=18}{n}}$:

$$
{\htmlData{tip=9}{n!}}\approx\sqrt{2{\htmlData{tip=34}{\pi}} {\htmlData{tip=18}{n}}}\,\Big(\frac {\htmlData{tip=18}{n}}{\htmlData{tip=24}{e}}\Big)^{\htmlData{tip=18}{n}}
$$

> [!proof]- Sketch: Laplace's method (3 steps)
> **Step 1: write the integrand as one exponential.** ${\htmlData{tip=9}{n!}}={\htmlData{tip=7}{\Gamma}}({\htmlData{tip=18}{n}}+1)=\int_0^\infty {\htmlData{tip=11}{x}}^{\htmlData{tip=18}{n}}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=11}{x}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}=\int_0^\infty {\htmlData{tip=24}{e}}^{{\htmlData{tip=21}{f}}({\htmlData{tip=11}{x}})}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}$ with ${\htmlData{tip=21}{f}}({\htmlData{tip=11}{x}})={\htmlData{tip=18}{n}}\log {\htmlData{tip=11}{x}}-{\htmlData{tip=11}{x}}$.
>
> **Step 2: expand around the peak.** ${\htmlData{tip=21}{f}}'({\htmlData{tip=11}{x}})=\frac {\htmlData{tip=18}{n}}{\htmlData{tip=11}{x}}-1=0$ at ${\htmlData{tip=11}{x}}={\htmlData{tip=18}{n}}$, where ${\htmlData{tip=21}{f}}({\htmlData{tip=18}{n}})={\htmlData{tip=18}{n}}\log {\htmlData{tip=18}{n}}-{\htmlData{tip=18}{n}}$ and ${\htmlData{tip=21}{f}}''({\htmlData{tip=18}{n}})=-\frac{{\htmlData{tip=18}{n}}}{{\htmlData{tip=18}{n}}^2}=-\frac1{\htmlData{tip=18}{n}}$. Near the peak, ${\htmlData{tip=21}{f}}({\htmlData{tip=11}{x}})\approx {\htmlData{tip=21}{f}}({\htmlData{tip=18}{n}})-\frac{({\htmlData{tip=11}{x}}-{\htmlData{tip=18}{n}})^2}{2{\htmlData{tip=18}{n}}}$.
>
> **Step 3: Gaussian integral.** For large ${\htmlData{tip=18}{n}}$ almost all of the integral comes from near the peak, so
>
> $$
> {\htmlData{tip=9}{n!}}\approx {\htmlData{tip=24}{e}}^{{\htmlData{tip=18}{n}}\log {\htmlData{tip=18}{n}}-{\htmlData{tip=18}{n}}}\int {\htmlData{tip=24}{e}}^{-\frac{({\htmlData{tip=11}{x}}-{\htmlData{tip=18}{n}})^2}{2{\htmlData{tip=18}{n}}}}{\htmlData{tip=33}{d}}{\htmlData{tip=11}{x}}={\htmlData{tip=18}{n}}^{\htmlData{tip=18}{n}}{\htmlData{tip=24}{e}}^{-{\htmlData{tip=18}{n}}}\sqrt{2{\htmlData{tip=34}{\pi}} {\htmlData{tip=18}{n}}}
> $$
>
> using the scaled Gaussian integral with ${\htmlData{tip=20}{\sigma}}^2={\htmlData{tip=18}{n}}$.

Check at ${\htmlData{tip=18}{n}}=10$: $\sqrt{20{\htmlData{tip=34}{\pi}}}\,(10/{\htmlData{tip=24}{e}})^{10}\approx3.599\times10^6$, against $10!=3.629\times10^6$: under 1% off.


<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$I$ — The integral $\int_{-\infty}^{\infty}e^{-x^2}dx$, used only in its own derivation. (Not an identity matrix.)
- <span class="ndef" data-ndef="1"></span>$a$ — A constant, $a>0$
- <span class="ndef" data-ndef="2"></span>$b$ — A constant
- <span class="ndef" data-ndef="3"></span>$r$ — Polar radius, $x=r\cos\theta$, $y=r\sin\theta$
- <span class="ndef" data-ndef="4"></span>$\theta$ — Polar angle
- <span class="ndef" data-ndef="5"></span>$A$ — A symmetric positive definite $d\times d$ matrix. (In probability $A$ is often an event.)
- <span class="ndef" data-ndef="7"></span>$\Gamma(\alpha)$ — Gamma function, defined for $\alpha>0$
- <span class="ndef" data-ndef="8"></span>$B(\alpha,\beta)$ — Beta function, defined for $\alpha,\beta>0$
- <span class="ndef" data-ndef="9"></span>$n!$ — Factorial, $1\cdot2\cdots n$, with $0!=1$
- <span class="ndef" data-ndef="10"></span>$J$ — Jacobian matrix of a change of variables; $\lvert\det J\rvert$ rescales areas
- <span class="ndef" data-ndef="11"></span>$x$ — Variable of integration
- <span class="ndef" data-ndef="12"></span>$y$ — A second variable of integration
- <span class="ndef" data-ndef="13"></span>$u$ — A substitution variable
- <span class="ndef" data-ndef="14"></span>$s$ — The total $x+y$ in the Beta derivation
- <span class="ndef" data-ndef="15"></span>$t$ — Variable of the Beta integral: the fraction $x/(x+y)$
- <span class="ndef" data-ndef="16"></span>$\alpha$ — Argument of the Gamma function; first argument of the Beta function
- <span class="ndef" data-ndef="17"></span>$\beta$ — Second argument of the Beta function
- <span class="ndef" data-ndef="18"></span>$n$ — A whole number
- <span class="ndef" data-ndef="19"></span>$c$ — Centre after completing the square
- <span class="ndef" data-ndef="20"></span>$\sigma$ — Standard deviation in the normalising constant of a normal density
- <span class="ndef" data-ndef="21"></span>$f$ — The exponent $n\log x-x$ in Stirling's approximation
- <span class="ndef" data-ndef="22"></span>$v$ — In integration by parts: the part that is integrated
- <span class="ndef" data-ndef="23"></span>$F$ — An antiderivative
- <span class="ndef" data-ndef="24"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="25"></span>$\mathbf x$ — A vector in $\mathbb R^d$
- <span class="ndef" data-ndef="26"></span>$\mathbf y$ — Coordinates in the eigenbasis, $U^T\mathbf x$
- <span class="ndef" data-ndef="27"></span>$U$ — Orthogonal matrix of eigenvectors, $A=U\Lambda U^T$
- <span class="ndef" data-ndef="28"></span>$\Lambda$ — Diagonal matrix of eigenvalues
- <span class="ndef" data-ndef="29"></span>$\lambda_i$ — The $i$-th eigenvalue of $A$
- <span class="ndef" data-ndef="30"></span>$d$ — Dimension of $\mathbb R^d$
- <span class="ndef" data-ndef="31"></span>$\Sigma$ — A covariance matrix, with $A=\Sigma^{-1}$
- <span class="ndef" data-ndef="32"></span>$T$ — Transpose
- <span class="ndef" data-ndef="33"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="34"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="35"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="40"></span>$i$ — An index

</div>
