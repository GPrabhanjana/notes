---
description: "Constrained optimisation with Lagrange multipliers, inequality constraints and the KKT conditions, worked through for probabilities estimated from counts."
modified: 2026-01-20
lastmod: 2026-12-10
tags: [optimisation]
aliases: [Lagrangian, KKT Conditions, Karush-Kuhn-Tucker]
---

## The Problem

Maximise a function subject to constraints:

$$
\max_{\htmlData{tip=0}{{\theta}}}\ {\htmlData{tip=2}{f}}({\htmlData{tip=0}{\theta}})
\quad\text{subject to}\quad
{\htmlData{tip=3}{g}}({\htmlData{tip=0}{\theta}})=0
$$

A typical constraint: the unknowns are probabilities, so they must sum to 1. Setting $\nabla {\htmlData{tip=2}{f}}=0$ alone ignores the constraint, and the answer may violate it (or not exist at all).

---

## Equality Constraints

### Intuition

The feasible set $\{{\htmlData{tip=0}{\theta}}: {\htmlData{tip=3}{g}}({\htmlData{tip=0}{\theta}})=0\}$ is a surface. Moving along the surface in a direction ${\htmlData{tip=13}{\mathbf d}}$ means $\nabla {\htmlData{tip=3}{g}}^{\htmlData{tip=27}{T}}{\htmlData{tip=13}{\mathbf d}}=0$ (you don't leave ${\htmlData{tip=3}{g}}=0$), and it changes ${\htmlData{tip=2}{f}}$ at rate $\nabla {\htmlData{tip=2}{f}}^{\htmlData{tip=27}{T}}{\htmlData{tip=13}{\mathbf d}}$.

At a constrained maximum, no allowed direction can increase ${\htmlData{tip=2}{f}}$. So $\nabla {\htmlData{tip=2}{f}}^{\htmlData{tip=27}{T}}{\htmlData{tip=13}{\mathbf d}}=0$ for every ${\htmlData{tip=13}{\mathbf d}}$ with $\nabla {\htmlData{tip=3}{g}}^{\htmlData{tip=27}{T}}{\htmlData{tip=13}{\mathbf d}}=0$. In other words, $\nabla {\htmlData{tip=2}{f}}$ has no component along the surface: it is perpendicular to it, i.e. **parallel to $\nabla {\htmlData{tip=3}{g}}$**:

$$
\nabla {\htmlData{tip=2}{f}}({\htmlData{tip=1}{\theta^*}})+{\htmlData{tip=9}{\lambda}}\nabla {\htmlData{tip=3}{g}}({\htmlData{tip=1}{\theta^*}})=0
\quad\text{for some }{\htmlData{tip=9}{\lambda}}\in{\htmlData{tip=31}{\mathbb R}}
$$

${\htmlData{tip=9}{\lambda}}$ is the **Lagrange multiplier**.

### The Lagrangian

Package this into one function:

$$
\boxed{
{\htmlData{tip=12}{\mathcal L}}({\htmlData{tip=0}{\theta}},{\htmlData{tip=9}{\lambda}})={\htmlData{tip=2}{f}}({\htmlData{tip=0}{\theta}})+{\htmlData{tip=9}{\lambda}}\,{\htmlData{tip=3}{g}}({\htmlData{tip=0}{\theta}})
}
$$

and set **all** its partial derivatives to zero:

- $\nabla_{\htmlData{tip=0}{\theta}}{\htmlData{tip=12}{\mathcal L}}=0$: the parallel-gradient condition above.
- $\partial{\htmlData{tip=12}{\mathcal L}}/\partial{\htmlData{tip=9}{\lambda}}={\htmlData{tip=3}{g}}({\htmlData{tip=0}{\theta}})=0$: the constraint itself.

With several equality constraints ${\htmlData{tip=4}{g_1}},\ldots,{\htmlData{tip=4}{g_r}}$, use one multiplier each: ${\htmlData{tip=12}{\mathcal L}}={\htmlData{tip=2}{f}}+\sum_{\htmlData{tip=8}{k}}{\htmlData{tip=10}{\lambda_k}}{\htmlData{tip=4}{g_k}}$.

The sign in front of ${\htmlData{tip=9}{\lambda}}$ does not matter for equality constraints, since ${\htmlData{tip=9}{\lambda}}$ can be any real number.

### Small Example

Maximise ${\htmlData{tip=2}{f}}({\htmlData{tip=14}{x}},{\htmlData{tip=15}{y}})={\htmlData{tip=14}{x}}+{\htmlData{tip=15}{y}}$ on the unit circle, ${\htmlData{tip=3}{g}}({\htmlData{tip=14}{x}},{\htmlData{tip=15}{y}})={\htmlData{tip=14}{x}}^2+{\htmlData{tip=15}{y}}^2-1=0$.

- **Step 1: Lagrangian.** ${\htmlData{tip=12}{\mathcal L}}={\htmlData{tip=14}{x}}+{\htmlData{tip=15}{y}}+{\htmlData{tip=9}{\lambda}}({\htmlData{tip=14}{x}}^2+{\htmlData{tip=15}{y}}^2-1)$.
- **Step 2: derivatives in ${\htmlData{tip=14}{x}}$ and ${\htmlData{tip=15}{y}}$.** $\dfrac{\partial{\htmlData{tip=12}{\mathcal L}}}{\partial {\htmlData{tip=14}{x}}}=1+2{\htmlData{tip=9}{\lambda}} {\htmlData{tip=14}{x}}=0$ and $\dfrac{\partial{\htmlData{tip=12}{\mathcal L}}}{\partial {\htmlData{tip=15}{y}}}=1+2{\htmlData{tip=9}{\lambda}} {\htmlData{tip=15}{y}}=0$. So ${\htmlData{tip=14}{x}}={\htmlData{tip=15}{y}}=-\dfrac{1}{2{\htmlData{tip=9}{\lambda}}}$.
- **Step 3: use the constraint.** ${\htmlData{tip=14}{x}}^2+{\htmlData{tip=15}{y}}^2=1$ with ${\htmlData{tip=14}{x}}={\htmlData{tip=15}{y}}$ gives $2{\htmlData{tip=14}{x}}^2=1$, so ${\htmlData{tip=14}{x}}={\htmlData{tip=15}{y}}=\pm\dfrac{1}{\sqrt2}$.
- **Step 4: compare the candidates.** ${\htmlData{tip=2}{f}}=\sqrt2$ at $\big(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2}\big)$ and ${\htmlData{tip=2}{f}}=-\sqrt2$ at the opposite point. The maximum is $\sqrt2$, at ${\htmlData{tip=14}{x}}={\htmlData{tip=15}{y}}=\tfrac{1}{\sqrt2}$ (with ${\htmlData{tip=9}{\lambda}}=-\tfrac{1}{\sqrt2}$).

**Check the picture:** $\nabla {\htmlData{tip=2}{f}}=(1,1)$ and $\nabla {\htmlData{tip=3}{g}}=(2{\htmlData{tip=14}{x}},2{\htmlData{tip=15}{y}})=(\sqrt2,\sqrt2)$ there. They point the same way, as the intuition says they must.

---

## Inequality Constraints (KKT)

Now also allow constraints of the form ${\htmlData{tip=6}{h_k}}({\htmlData{tip=0}{\theta}})\leq0$ (e.g. $-{\htmlData{tip=19}{p_j}}\leq0$, i.e. ${\htmlData{tip=19}{p_j}}\geq0$):

$$
\max_{\htmlData{tip=0}{\theta}}\ {\htmlData{tip=2}{f}}({\htmlData{tip=0}{\theta}})
\quad\text{subject to}\quad
{\htmlData{tip=3}{g}}({\htmlData{tip=0}{\theta}})=0,\quad {\htmlData{tip=6}{h_k}}({\htmlData{tip=0}{\theta}})\leq0\ \ ({\htmlData{tip=8}{k}}=1,\ldots,{\htmlData{tip=7}{m}})
$$

$$
{\htmlData{tip=12}{\mathcal L}}({\htmlData{tip=0}{\theta}},{\htmlData{tip=9}{\lambda}},{\htmlData{tip=26}{\nu}})={\htmlData{tip=2}{f}}({\htmlData{tip=0}{\theta}})+{\htmlData{tip=9}{\lambda}}\,{\htmlData{tip=3}{g}}({\htmlData{tip=0}{\theta}})-\sum_{\htmlData{tip=8}{k}}{\htmlData{tip=11}{\nu_k}}\,{\htmlData{tip=6}{h_k}}({\htmlData{tip=0}{\theta}})
$$

**Karush–Kuhn–Tucker (<abbr data-full="Karush–Kuhn–Tucker">KKT</abbr>) conditions** at an optimum ${\htmlData{tip=1}{\theta^*}}$:

1. **Stationarity:** $\nabla_{\htmlData{tip=0}{\theta}}{\htmlData{tip=12}{\mathcal L}}=0$.
2. **Feasibility:** ${\htmlData{tip=3}{g}}({\htmlData{tip=1}{\theta^*}})=0$ and ${\htmlData{tip=6}{h_k}}({\htmlData{tip=1}{\theta^*}})\leq0$.
3. **Sign:** ${\htmlData{tip=11}{\nu_k}}\geq0$.
4. **Complementary slackness:** ${\htmlData{tip=11}{\nu_k}}\,{\htmlData{tip=6}{h_k}}({\htmlData{tip=1}{\theta^*}})=0$ for each ${\htmlData{tip=8}{k}}$.

**Complementary slackness, in words:** each inequality constraint is either

- **inactive** (${\htmlData{tip=6}{h_k}}<0$, the optimum is strictly inside): then ${\htmlData{tip=11}{\nu_k}}=0$ and the constraint drops out, or
- **active** (${\htmlData{tip=6}{h_k}}=0$, the optimum is on the boundary): then ${\htmlData{tip=11}{\nu_k}}$ may be positive. It acts like an equality constraint, pushing back against a gradient that points out of the feasible set.

**Practical recipe:** guess which constraints are inactive (usually all of them), drop those, solve with the equality constraints only, then **check** that the solution satisfies the inequalities. If it does, the guess was right.

**When is a <abbr data-full="Karush–Kuhn–Tucker">KKT</abbr> point the global maximum?** When ${\htmlData{tip=2}{f}}$ is concave, the ${\htmlData{tip=6}{h_k}}$ are convex and ${\htmlData{tip=3}{g}}$ is affine (linear plus constant). Then the <abbr data-full="Karush–Kuhn–Tucker">KKT</abbr> conditions are sufficient as well as necessary.

**Sign conventions:** some notes write $+{\htmlData{tip=24}{\alpha}}({\htmlData{tip=19}{p_j}}-1)+{\htmlData{tip=25}{\beta}}(-{\htmlData{tip=19}{p_j}})$ instead of $-{\htmlData{tip=11}{\nu_k}} {\htmlData{tip=6}{h_k}}$. This only flips the sign that the multipliers must have (${\htmlData{tip=24}{\alpha}},{\htmlData{tip=25}{\beta}}\leq0$ instead of $\geq0$). Nothing else changes.

---

## Worked Example: Probabilities from Counts

A discrete random variable (<abbr data-full="random variable">RV</abbr>) takes values ${\htmlData{tip=18}{a_1}},\ldots,{\htmlData{tip=18}{a_K}}$ with unknown probabilities ${\htmlData{tip=19}{p_1}},\ldots,{\htmlData{tip=19}{p_K}}$. In ${\htmlData{tip=21}{N}}$ independent and identically distributed (<abbr data-full="independent and identically distributed">i.i.d.</abbr>) samples, value ${\htmlData{tip=18}{a_j}}$ occurs ${\htmlData{tip=20}{n_j}}$ times, so $\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=20}{n_j}}={\htmlData{tip=21}{N}}$. The probability of the observed sample is $\prod_{\htmlData{tip=17}{j}}{\htmlData{tip=19}{p_j}}^{{\htmlData{tip=20}{n_j}}}$. Choosing the ${\htmlData{tip=19}{p_j}}$ that make it largest (maximum likelihood) means maximising its log divided by ${\htmlData{tip=21}{N}}$, over valid probability vectors:

$$
\max_{{\htmlData{tip=19}{p_1}},\ldots,{\htmlData{tip=19}{p_K}}}\ \sum_{{\htmlData{tip=17}{j}}=1}^{\htmlData{tip=16}{{K}}}\frac{{\htmlData{tip=20}{n_j}}}{{\htmlData{tip=21}{N}}}\log {\htmlData{tip=19}{p_j}}
\quad\text{subject to}\quad
\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=19}{p_j}}-1=0,\quad {\htmlData{tip=19}{p_j}}-1\leq0,\quad -{\htmlData{tip=19}{p_j}}\leq0
$$

**Lagrangian:**

$$
{\htmlData{tip=12}{\mathcal L}}
=
\sum_{\htmlData{tip=17}{j}}\frac{{\htmlData{tip=20}{n_j}}}{{\htmlData{tip=21}{N}}}\log {\htmlData{tip=19}{p_j}}
+{\htmlData{tip=9}{\lambda}}\Big(\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=19}{p_j}}-1\Big)
-\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=22}{\alpha_j}}({\htmlData{tip=19}{p_j}}-1)
-\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=23}{\beta_j}}(-{\htmlData{tip=19}{p_j}})
$$

> [!proof]- Solution (5 steps)
> **Step 1: guess the inequality constraints are inactive.** Assume every value was observed (${\htmlData{tip=20}{n_j}}>0$). Then $\log {\htmlData{tip=19}{p_j}}\to-\infty$ as ${\htmlData{tip=19}{p_j}}\to0$, so the optimum has ${\htmlData{tip=19}{p_j}}>0$. If at least two values were observed, each ${\htmlData{tip=19}{p_j}}<1$ as well. Complementary slackness gives ${\htmlData{tip=22}{\alpha_j}}={\htmlData{tip=23}{\beta_j}}=0$.
>
> **Step 2: stationarity in ${\htmlData{tip=19}{p_j}}$.**
>
> $$
> \frac{\partial{\htmlData{tip=12}{\mathcal L}}}{\partial {\htmlData{tip=19}{p_j}}}
> =
> \frac{{\htmlData{tip=20}{n_j}}}{{\htmlData{tip=21}{N}}{\htmlData{tip=19}{p_j}}}+{\htmlData{tip=9}{\lambda}}=0
> \implies
> {\htmlData{tip=19}{p_j}}=-\frac{{\htmlData{tip=20}{n_j}}}{{\htmlData{tip=21}{N}}{\htmlData{tip=9}{\lambda}}}
> $$
>
> **Step 3: use the equality constraint to find ${\htmlData{tip=9}{\lambda}}$.**
>
> $$
> 1=\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=19}{p_j}}=-\frac{1}{{\htmlData{tip=21}{N}}{\htmlData{tip=9}{\lambda}}}\sum_{\htmlData{tip=17}{j}}{\htmlData{tip=20}{n_j}}=-\frac{{\htmlData{tip=21}{N}}}{{\htmlData{tip=21}{N}}{\htmlData{tip=9}{\lambda}}}=-\frac1{\htmlData{tip=9}{\lambda}}
> \implies
> {\htmlData{tip=9}{\lambda}}=-1
> $$
>
> **Step 4: substitute back.**
>
> $$
> \boxed{{\htmlData{tip=19}{p_j}}^*=\frac{{\htmlData{tip=20}{n_j}}}{{\htmlData{tip=21}{N}}}}
> $$
>
> **Step 5: check.** $0\leq {\htmlData{tip=20}{n_j}}/{\htmlData{tip=21}{N}}\leq1$, so the inequality guess was consistent. The objective is concave (a sum of $\log$s with non-negative weights) and the constraints are affine, so this is the **global** maximum.

**Result:**

$$
\boxed{{\htmlData{tip=19}{p_j}}^*=\frac{{\htmlData{tip=20}{n_j}}}{{\htmlData{tip=21}{N}}}}
$$

**Unobserved values (${\htmlData{tip=20}{n_j}}=0$):** ${\htmlData{tip=19}{p_j}}$ does not appear in the objective, so any mass given to it is wasted. The optimum sets ${\htmlData{tip=19}{p_j}}=0$: the constraint $-{\htmlData{tip=19}{p_j}}\leq0$ is active, with ${\htmlData{tip=23}{\beta_j}}$ possibly positive. The formula ${\htmlData{tip=19}{p_j}}^*={\htmlData{tip=20}{n_j}}/{\htmlData{tip=21}{N}}$ still holds.


<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\theta$ — The variable being optimised
- <span class="ndef" data-ndef="1"></span>$\theta^*$ — A constrained optimum
- <span class="ndef" data-ndef="2"></span>$f$ — The objective function
- <span class="ndef" data-ndef="3"></span>$g$ — An equality constraint, $g(\theta)=0$
- <span class="ndef" data-ndef="4"></span>$g_k$ — The $k$-th equality constraint
- <span class="ndef" data-ndef="6"></span>$h_k$ — The $k$-th inequality constraint, $h_k(\theta)\leq0$
- <span class="ndef" data-ndef="7"></span>$m$ — Number of inequality constraints
- <span class="ndef" data-ndef="8"></span>$k$ — Index of a constraint
- <span class="ndef" data-ndef="9"></span>$\lambda$ — Lagrange multiplier of an equality constraint
- <span class="ndef" data-ndef="10"></span>$\lambda_k$ — Multiplier of the $k$-th equality constraint
- <span class="ndef" data-ndef="11"></span>$\nu_k$ — Multiplier of the $k$-th inequality constraint, $\nu_k\geq0$
- <span class="ndef" data-ndef="12"></span>$\mathcal L$ — The Lagrangian
- <span class="ndef" data-ndef="13"></span>$\mathbf d$ — A direction of movement
- <span class="ndef" data-ndef="14"></span>$x$ — First coordinate in the worked example
- <span class="ndef" data-ndef="15"></span>$y$ — Second coordinate in the worked example
- <span class="ndef" data-ndef="16"></span>$K$ — Number of categories
- <span class="ndef" data-ndef="17"></span>$j$ — Index of a category
- <span class="ndef" data-ndef="18"></span>$a_j$ — The $j$-th category
- <span class="ndef" data-ndef="19"></span>$p_j$ — Probability of the $j$-th category
- <span class="ndef" data-ndef="20"></span>$n_j$ — Count of the $j$-th category
- <span class="ndef" data-ndef="21"></span>$N$ — Total count, $\sum_jn_j$
- <span class="ndef" data-ndef="22"></span>$\alpha_j$ — Multiplier of the constraint $p_j\leq1$
- <span class="ndef" data-ndef="23"></span>$\beta_j$ — Multiplier of the constraint $p_j\geq0$
- <span class="ndef" data-ndef="24"></span>$\alpha$ — Multiplier of $p_j\leq1$ for a single $j$
- <span class="ndef" data-ndef="25"></span>$\beta$ — Multiplier of $p_j\geq0$ for a single $j$
- <span class="ndef" data-ndef="26"></span>$\nu$ — The vector of inequality multipliers $\nu_k$
- <span class="ndef" data-ndef="27"></span>$T$ — Transpose
- <span class="ndef" data-ndef="31"></span>$\mathbb R$ — The real numbers

</div>
