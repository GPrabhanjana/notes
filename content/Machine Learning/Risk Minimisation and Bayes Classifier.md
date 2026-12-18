---
description: "Bayes-optimal predictors: the Bayes classifier for any loss, likelihood-ratio thresholds, quadratic Gaussian boundaries, minimax, and regression."
modified: 2026-01-14
lastmod: 2026-12-10
tags: [machine-learning]
aliases: [Bayes Classifier, Bayes Risk, Bayes Optimal Predictors, Regression Function, Bayes Optimal Classifier, Conditional Risk, Minimax Classifier, Quadratic Discriminant]
---

## Bayes Optimal Predictors

The **risk** of a predictor ${\htmlData{tip=5}{h}}$ is its expected loss, ${\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})={\htmlData{tip=144}{\mathbb E}}\big[{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=5}{h}}({\htmlData{tip=1}{\mathbf X}}),{\htmlData{tip=3}{Y}})\big]$. A predictor that minimises ${\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})$ over **all** functions is **Bayes optimal**, and its risk, the **Bayes risk**, is a floor no learned predictor can go below.

For two classes and the zero-one loss the answer is the **Bayes classifier**: with priors ${\htmlData{tip=71}{P_k}}={\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=82}{k}})$ and ${\htmlData{tip=72}{g_k}}({\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=71}{P_k}}\,{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}={\htmlData{tip=82}{k}}}({\htmlData{tip=2}{\mathbf x}})$,

$$
{\htmlData{tip=16}{h_B}}({\htmlData{tip=2}{\mathbf x}})=
\begin{cases}
0 & \text{if } {\htmlData{tip=15}{g_0}}({\htmlData{tip=2}{\mathbf x}})>{\htmlData{tip=15}{g_1}}({\htmlData{tip=2}{\mathbf x}})\\
1 & \text{otherwise}
\end{cases},
\qquad
{\htmlData{tip=8}{R}}({\htmlData{tip=16}{h_B}})=\int\min\big({\htmlData{tip=15}{g_0}}({\htmlData{tip=2}{\mathbf x}}),{\htmlData{tip=15}{g_1}}({\htmlData{tip=2}{\mathbf x}})\big)\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
$$

It decides each point on its own, putting it where it costs less. Everything below generalises that idea.

### Generalising: the Pointwise Principle

The two-class rule decided each ${\htmlData{tip=2}{\mathbf x}}$ on its own. The same idea works for **any** loss.

**Step 1: condition on ${\htmlData{tip=1}{\mathbf X}}$** (tower property): average the loss over ${\htmlData{tip=3}{Y}}$ at each fixed ${\htmlData{tip=2}{\mathbf x}}$ first, then over ${\htmlData{tip=2}{\mathbf x}}$:

$$
{\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})
=
\underset{{\htmlData{tip=1}{\mathbf X}},{\htmlData{tip=3}{Y}}}{{\htmlData{tip=144}{\mathbb E}}}\Big[{\htmlData{tip=7}{\mathcal L}}\big({\htmlData{tip=5}{h}}({\htmlData{tip=1}{\mathbf X}}),{\htmlData{tip=3}{Y}}\big)\Big]
=
\underset{{\htmlData{tip=1}{\mathbf X}}}{{\htmlData{tip=144}{\mathbb E}}}\Big[\underbrace{\underset{{\htmlData{tip=3}{Y}}\mid{\htmlData{tip=1}{\mathbf X}}}{{\htmlData{tip=144}{\mathbb E}}}\big[{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=5}{h}}({\htmlData{tip=1}{\mathbf X}}),{\htmlData{tip=3}{Y}})\mid{\htmlData{tip=1}{\mathbf X}}\big]}_{\text{conditional risk}}\Big]
=
\int {\htmlData{tip=8}{R}}\big({\htmlData{tip=5}{h}}({\htmlData{tip=2}{\mathbf x}})\mid{\htmlData{tip=2}{\mathbf x}}\big)\,{\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
$$

**Step 2: define the conditional risk** of a decision ${\htmlData{tip=46}{\alpha}}$ at ${\htmlData{tip=2}{\mathbf x}}$, the expected loss if the predictor outputs ${\htmlData{tip=46}{\alpha}}$ there:

$$
\boxed{
{\htmlData{tip=45}{R(\alpha\mid\mathbf x)}}\triangleq{\htmlData{tip=144}{\mathbb E}}\big[{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=46}{\alpha}},{\htmlData{tip=3}{Y}})\mid{\htmlData{tip=1}{\mathbf X}}={\htmlData{tip=2}{\mathbf x}}\big]
}
$$

**Step 3: minimise point by point.** ${\htmlData{tip=5}{h}}$ may choose its output at each ${\htmlData{tip=2}{\mathbf x}}$ independently of every other point (this needs ${\htmlData{tip=6}{\mathcal H}}$ to contain all functions). The weights ${\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})\geq0$ do not depend on ${\htmlData{tip=5}{h}}$. So the integral is smallest when the integrand is smallest at every ${\htmlData{tip=2}{\mathbf x}}$:

$$
\boxed{
{\htmlData{tip=9}{h^*}}({\htmlData{tip=2}{\mathbf x}})=\underset{{\htmlData{tip=46}{\alpha}}}{\operatorname{argmin}}\ {\htmlData{tip=45}{R(\alpha\mid\mathbf x)}},
\qquad
{\htmlData{tip=8}{R}}({\htmlData{tip=9}{h^*}})=\int\min_{\htmlData{tip=46}{\alpha}} {\htmlData{tip=45}{R(\alpha\mid\mathbf x)}}\,{\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
}
$$

i.e. ${\htmlData{tip=8}{R}}({\htmlData{tip=9}{h^*}}({\htmlData{tip=2}{\mathbf x}})\mid{\htmlData{tip=2}{\mathbf x}})\leq {\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}}'({\htmlData{tip=2}{\mathbf x}})\mid{\htmlData{tip=2}{\mathbf x}})$ for every ${\htmlData{tip=2}{\mathbf x}}$ and every ${\htmlData{tip=5}{h}}'\in{\htmlData{tip=6}{\mathcal H}}$. Every result below is this principle with a particular loss plugged in.

---

### Bayes Classifier for Any Loss

**Setup:**

- True labels ${\htmlData{tip=3}{Y}}\in\{{\htmlData{tip=11}{c_0}},{\htmlData{tip=11}{c_1}},\ldots,{\htmlData{tip=11}{c_{K-1}}}\}$.
- Decisions ${\htmlData{tip=5}{h}}({\htmlData{tip=2}{\mathbf x}})\in\{{\htmlData{tip=12}{\alpha_0}},{\htmlData{tip=12}{\alpha_1}},\ldots\}$, usually ${\htmlData{tip=12}{\alpha_i}}$ = "say ${\htmlData{tip=11}{c_i}}$". There can be more decisions than classes, e.g. an extra "reject / ask a human" decision. (Here ${\htmlData{tip=46}{\alpha}}$ names a decision, not a mixture weight.)
- A **loss matrix** ${\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})\geq0$: the cost of deciding ${\htmlData{tip=12}{\alpha_i}}$ when the truth is ${\htmlData{tip=11}{c_j}}$. Different mistakes may cost different amounts (missing a disease vs a false alarm).

**Conditional risk of decision ${\htmlData{tip=12}{\alpha_i}}$.** ${\htmlData{tip=3}{Y}}$ is discrete, so the conditional expectation is a sum over the classes, weighted by the posterior:

$$
{\htmlData{tip=8}{R}}({\htmlData{tip=12}{\alpha_i}}\mid{\htmlData{tip=2}{\mathbf x}})
=
\underset{{\htmlData{tip=3}{Y}}\mid{\htmlData{tip=1}{\mathbf X}}}{{\htmlData{tip=144}{\mathbb E}}}\big[{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=3}{Y}})\mid{\htmlData{tip=1}{\mathbf X}}={\htmlData{tip=2}{\mathbf x}}\big]
=
\sum_{{\htmlData{tip=25}{j}}=0}^{{\htmlData{tip=10}{K}}-1}{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=1}{\mathbf X}}={\htmlData{tip=2}{\mathbf x}})
$$

So the total risk is ${\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})=\int\sum_{\htmlData{tip=25}{{j}}}{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=5}{h}}({\htmlData{tip=2}{\mathbf x}}),{\htmlData{tip=11}{c_j}})\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})\,{\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}$.

**Bayes classifier** (by [[#Generalising: the Pointwise Principle|Generalising: the Pointwise Principle]]): ${\htmlData{tip=16}{h_B}}({\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=12}{\alpha_i}}$ if

$$
\boxed{
\sum_{{\htmlData{tip=25}{j}}=0}^{{\htmlData{tip=10}{K}}-1}{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})
\ \leq\
\sum_{{\htmlData{tip=25}{j}}=0}^{{\htmlData{tip=10}{K}}-1}{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_t}},{\htmlData{tip=11}{c_j}})\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})
\qquad\forall {\htmlData{tip=26}{t}}
}
$$

i.e. take the decision with the smallest expected cost. Ties can be broken arbitrarily: tied decisions have the same conditional risk, so the total risk is unchanged.

#### Two Classes: a Likelihood-Ratio Threshold

**Setup:** two classes and two decisions, ${\htmlData{tip=3}{Y}}\in\{{\htmlData{tip=11}{c_0}},{\htmlData{tip=11}{c_1}}\}$, ${\htmlData{tip=5}{h}}({\htmlData{tip=2}{\mathbf x}})\in\{{\htmlData{tip=12}{\alpha_0}},{\htmlData{tip=12}{\alpha_1}}\}$, with ${\htmlData{tip=12}{\alpha_i}}$ = "say ${\htmlData{tip=11}{c_i}}$". Write ${\htmlData{tip=27}{\mathcal L(i,j)}}={\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})$, and assume a correct decision costs nothing: ${\htmlData{tip=7}{\mathcal L}}(0,0)={\htmlData{tip=7}{\mathcal L}}(1,1)=0$.

**Step 1: compare the two conditional risks.** ${\htmlData{tip=16}{h_B}}({\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=12}{\alpha_0}}$ <abbr data-full="if and only if">iff</abbr> (if and only if)

$$
\underbrace{{\htmlData{tip=7}{\mathcal L}}(0,0)}_{0}{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}0\mid{\htmlData{tip=2}{\mathbf x}})+{\htmlData{tip=7}{\mathcal L}}(0,1)\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}1\mid{\htmlData{tip=2}{\mathbf x}})
\ \leq\
{\htmlData{tip=7}{\mathcal L}}(1,0)\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}0\mid{\htmlData{tip=2}{\mathbf x}})+\underbrace{{\htmlData{tip=7}{\mathcal L}}(1,1)}_{0}{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}1\mid{\htmlData{tip=2}{\mathbf x}})
$$

**Step 2: the zero terms drop**, leaving a posterior ratio against a cost ratio:

$$
{\htmlData{tip=7}{\mathcal L}}(0,1)\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}1\mid{\htmlData{tip=2}{\mathbf x}})\leq{\htmlData{tip=7}{\mathcal L}}(1,0)\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}0\mid{\htmlData{tip=2}{\mathbf x}})
\iff
\frac{{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}=0\mid{\htmlData{tip=2}{\mathbf x}})}{{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}=1\mid{\htmlData{tip=2}{\mathbf x}})}\geq\frac{{\htmlData{tip=7}{\mathcal L}}(0,1)}{{\htmlData{tip=7}{\mathcal L}}(1,0)}
$$

**Step 3: switch to class-conditionals** with Bayes' rule, ${\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}{=}{\htmlData{tip=25}{j}}\mid{\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=13}{P_j}}\,{\htmlData{tip=14}{p_{\mathbf X\mid Y=j}}}({\htmlData{tip=2}{\mathbf x}})/{\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})$. The common denominator ${\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})>0$ cancels:

$$
\boxed{
{\htmlData{tip=16}{h_B}}({\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=12}{\alpha_0}}
\iff
{\htmlData{tip=7}{\mathcal L}}(0,1)\,{\htmlData{tip=13}{P_1}}\,{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}({\htmlData{tip=2}{\mathbf x}})\ \leq\ {\htmlData{tip=7}{\mathcal L}}(1,0)\,{\htmlData{tip=13}{P_0}}\,{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=0}({\htmlData{tip=2}{\mathbf x}})
\iff
\frac{{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=0}({\htmlData{tip=2}{\mathbf x}})}{{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}({\htmlData{tip=2}{\mathbf x}})}\geq\frac{{\htmlData{tip=7}{\mathcal L}}(0,1)\,{\htmlData{tip=13}{P_1}}}{{\htmlData{tip=7}{\mathcal L}}(1,0)\,{\htmlData{tip=13}{P_0}}}
}
$$

Compare the **likelihood ratio** with a threshold set by the priors and the costs. Making "missing class 1" more expensive (raising ${\htmlData{tip=7}{\mathcal L}}(0,1)$) raises the threshold, so class 0 is chosen less often.

#### Zero-One Loss: the Most Probable Class

**Setup:** one decision per class, and ${\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})=0$ if ${\htmlData{tip=24}{i}}={\htmlData{tip=25}{j}}$, else 1.

**Step 1: the conditional risk is the error probability.** Only the wrong classes cost 1, and the posteriors sum to 1:

$$
{\htmlData{tip=8}{R}}({\htmlData{tip=12}{\alpha_i}}\mid{\htmlData{tip=2}{\mathbf x}})=\sum_{{\htmlData{tip=25}{j}}\neq {\htmlData{tip=24}{i}}}{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})=1-{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_i}}\mid{\htmlData{tip=2}{\mathbf x}})
$$

**Step 2: minimise.** $1-{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_i}}\mid{\htmlData{tip=2}{\mathbf x}})\leq1-{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})$ for all ${\htmlData{tip=25}{j}}$ is the same as ${\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_i}}\mid{\htmlData{tip=2}{\mathbf x}})\geq{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})$ for all ${\htmlData{tip=25}{j}}$:

$$
\boxed{
{\htmlData{tip=16}{h_B}}({\htmlData{tip=2}{\mathbf x}})
=
\underset{{\htmlData{tip=24}{i}}}{\operatorname{argmax}}\ {\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_i}}\mid{\htmlData{tip=1}{\mathbf X}}={\htmlData{tip=2}{\mathbf x}})
=
\underset{{\htmlData{tip=24}{i}}}{\operatorname{argmax}}\ {\htmlData{tip=15}{g_i}}({\htmlData{tip=2}{\mathbf x}}),
\qquad
{\htmlData{tip=15}{g_i}}({\htmlData{tip=2}{\mathbf x}})\triangleq {\htmlData{tip=13}{P_i}}\,{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}={\htmlData{tip=24}{i}}}({\htmlData{tip=2}{\mathbf x}})
}
$$

(the two argmaxes agree because Bayes' rule divides every posterior by the same ${\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})$). The zero-one risk is ${\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=5}{h}}({\htmlData{tip=1}{\mathbf X}})\neq {\htmlData{tip=3}{Y}})$, so the **Bayes classifier minimises the probability of misclassification**. It is also the two-class threshold rule with ${\htmlData{tip=7}{\mathcal L}}(0,1)={\htmlData{tip=7}{\mathcal L}}(1,0)=1$.

**Bayes risk.** Plug $\min_{\htmlData{tip=24}{i}} {\htmlData{tip=8}{R}}({\htmlData{tip=12}{\alpha_i}}\mid{\htmlData{tip=2}{\mathbf x}})=1-\max_{\htmlData{tip=24}{i}}{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_i}}\mid{\htmlData{tip=2}{\mathbf x}})$ into [[#Generalising: the Pointwise Principle|Generalising: the Pointwise Principle]]; ${\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_i}}\mid{\htmlData{tip=2}{\mathbf x}})\,{\htmlData{tip=54}{p_{\mathbf X}}}({\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=15}{g_i}}({\htmlData{tip=2}{\mathbf x}})$ and $\int {\htmlData{tip=54}{p_{\mathbf X}}}=1$:

$$
\boxed{
{\htmlData{tip=8}{R}}({\htmlData{tip=16}{h_B}})=1-\int\max_{\htmlData{tip=24}{i}} {\htmlData{tip=15}{g_i}}({\htmlData{tip=2}{\mathbf x}})\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
\ \overset{{\htmlData{tip=10}{K}}=2}{=}\
\int\min\big({\htmlData{tip=15}{g_0}}({\htmlData{tip=2}{\mathbf x}}),{\htmlData{tip=15}{g_1}}({\htmlData{tip=2}{\mathbf x}})\big)\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
}
$$

For two classes, ${\htmlData{tip=15}{g_0}}+{\htmlData{tip=15}{g_1}}={\htmlData{tip=54}{p_{\mathbf X}}}$ integrates to 1 and $\max+\min={\htmlData{tip=15}{g_0}}+{\htmlData{tip=15}{g_1}}$, which gives the second form. This recovers ${\htmlData{tip=16}{h_B}}$ and its Bayes risk from [[#Bayes Optimal Predictors|Bayes Optimal Predictors]], now as a special case.

#### Gaussian Class-Conditionals: a Quadratic Boundary

**Setup:** two classes, scalar feature ${\htmlData{tip=47}{x}}\in{\htmlData{tip=143}{\mathbb R}}$, Gaussian class-conditionals

$$
{\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}={\htmlData{tip=24}{i}}}({\htmlData{tip=47}{x}})=\frac{1}{{\htmlData{tip=35}{\sigma_i}}\sqrt{2{\htmlData{tip=142}{\pi}}}}\exp\Big\{-\frac{({\htmlData{tip=47}{x}}-{\htmlData{tip=19}{\mu_i}})^2}{2{\htmlData{tip=20}{\sigma_i^2}}}\Big\},
\qquad {\htmlData{tip=24}{i}}=0,1
$$

with general losses as in [[#Two Classes: a Likelihood-Ratio Threshold|Two Classes: a Likelihood-Ratio Threshold]].

**Step 1: take logs of the rule.** ${\htmlData{tip=16}{h_B}}({\htmlData{tip=47}{x}})={\htmlData{tip=12}{\alpha_0}}$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=7}{\mathcal L}}(1,0){\htmlData{tip=13}{P_0}}\,{\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}=0}({\htmlData{tip=47}{x}})\geq{\htmlData{tip=7}{\mathcal L}}(0,1){\htmlData{tip=13}{P_1}}\,{\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}=1}({\htmlData{tip=47}{x}})$. Both sides are positive and $\ln$ is increasing, so the inequality survives taking logs, and logs turn products into sums:

$$
\ln\big({\htmlData{tip=13}{P_0}}{\htmlData{tip=7}{\mathcal L}}(1,0)\big)+\ln {\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}=0}({\htmlData{tip=47}{x}})
\ \geq\
\ln\big({\htmlData{tip=13}{P_1}}{\htmlData{tip=7}{\mathcal L}}(0,1)\big)+\ln {\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}=1}({\htmlData{tip=47}{x}})
$$

**Step 2: log of a Gaussian.** $\ln$ undoes $\exp$; expand the square:

$$
\ln {\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}={\htmlData{tip=24}{i}}}({\htmlData{tip=47}{x}})
=
-\ln{\htmlData{tip=35}{\sigma_i}}-\tfrac12\ln(2{\htmlData{tip=142}{\pi}})-\frac{{\htmlData{tip=47}{x}}^2}{2{\htmlData{tip=20}{\sigma_i^2}}}+\frac{2{\htmlData{tip=47}{x}}{\htmlData{tip=19}{\mu_i}}}{2{\htmlData{tip=20}{\sigma_i^2}}}-\frac{{\htmlData{tip=19}{\mu_i}}^2}{2{\htmlData{tip=20}{\sigma_i^2}}}
$$

**Step 3: substitute and move everything to the left.** The $-\frac12\ln2{\htmlData{tip=142}{\pi}}$ terms cancel. Grouping by powers of ${\htmlData{tip=47}{x}}$:

$$
\boxed{
\underbrace{\tfrac12\Big(\frac{1}{{\htmlData{tip=35}{\sigma_1}}^2}-\frac{1}{{\htmlData{tip=35}{\sigma_0}}^2}\Big)}_{{\htmlData{tip=28}{w_2}}}{\htmlData{tip=47}{x}}^2
+
\underbrace{\Big(\frac{{\htmlData{tip=19}{\mu_0}}}{{\htmlData{tip=35}{\sigma_0}}^2}-\frac{{\htmlData{tip=19}{\mu_1}}}{{\htmlData{tip=35}{\sigma_1}}^2}\Big)}_{{\htmlData{tip=29}{w_1}}}{\htmlData{tip=47}{x}}
+
\underbrace{\tfrac12\Big(\frac{{\htmlData{tip=19}{\mu_1}}^2}{{\htmlData{tip=35}{\sigma_1}}^2}-\frac{{\htmlData{tip=19}{\mu_0}}^2}{{\htmlData{tip=35}{\sigma_0}}^2}\Big)+\ln\frac{{\htmlData{tip=35}{\sigma_1}}}{{\htmlData{tip=35}{\sigma_0}}}+\ln\frac{{\htmlData{tip=13}{P_0}}\,{\htmlData{tip=7}{\mathcal L}}(1,0)}{{\htmlData{tip=13}{P_1}}\,{\htmlData{tip=7}{\mathcal L}}(0,1)}}_{{\htmlData{tip=30}{w_0}}}
>0
}
$$

So ${\htmlData{tip=16}{h_B}}({\htmlData{tip=47}{x}})={\htmlData{tip=12}{\alpha_0}}$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=28}{w_2}}{\htmlData{tip=47}{x}}^2+{\htmlData{tip=29}{w_1}}{\htmlData{tip=47}{x}}+{\htmlData{tip=30}{w_0}}>0$: the **Bayes classifier is a quadratic discriminant function**, and the boundary is where the quadratic is 0 (up to two points in 1-D).

**Special cases:**

- **Equal variances** ${\htmlData{tip=35}{\sigma_0}}={\htmlData{tip=35}{\sigma_1}}={\htmlData{tip=36}{\sigma}}$: then ${\htmlData{tip=28}{w_2}}=0$ and the $\ln\frac{{\htmlData{tip=35}{\sigma_1}}}{{\htmlData{tip=35}{\sigma_0}}}$ term vanishes, so the rule is **linear**, a single threshold. With also equal priors and equal losses, ${\htmlData{tip=30}{w_0}}=\frac{{\htmlData{tip=19}{\mu_1}}^2-{\htmlData{tip=19}{\mu_0}}^2}{2{\htmlData{tip=115}{\sigma^2}}}$ and the threshold is the midpoint ${\htmlData{tip=47}{x}}=\frac{{\htmlData{tip=19}{\mu_0}}+{\htmlData{tip=19}{\mu_1}}}{2}$.
- **${\htmlData{tip=4}{d}}$ dimensions**, ${\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}={\htmlData{tip=24}{i}}}={\htmlData{tip=60}{\mathcal N}}({\htmlData{tip=33}{\boldsymbol\mu_i}},{\htmlData{tip=34}{\Sigma_i}})$: the same three steps (log of [[Multivariate Gaussian#Multivariate Gaussian Density|Multivariate Gaussian Density]]) give ${\htmlData{tip=2}{\mathbf x}}^{\htmlData{tip=139}{T}} {\htmlData{tip=31}{W}}{\htmlData{tip=2}{\mathbf x}}+{\htmlData{tip=32}{\mathbf w_1}}^{\htmlData{tip=139}{T}}{\htmlData{tip=2}{\mathbf x}}+{\htmlData{tip=30}{w_0}}>0$ with ${\htmlData{tip=31}{W}}=\frac12({\htmlData{tip=34}{\Sigma_1}}^{-1}-{\htmlData{tip=34}{\Sigma_0}}^{-1})$: a quadratic surface. With ${\htmlData{tip=34}{\Sigma_0}}={\htmlData{tip=34}{\Sigma_1}}$, ${\htmlData{tip=31}{W}}=0$ and the boundary is a hyperplane (linear discriminant analysis).

---

### Minimax Classifier

The Bayes classifier needs the priors ${\htmlData{tip=13}{P_0}},{\htmlData{tip=13}{P_1}}$. If they are unknown, or change after deployment, a classifier tuned to one prior can do badly at another. The minimax classifier protects against the worst prior.

**Step 1: risk of a fixed classifier as a function of the prior.** Two classes, ${\htmlData{tip=7}{\mathcal L}}(0,0)={\htmlData{tip=7}{\mathcal L}}(1,1)=0$. As in the decision-region proof, the only costly cases are "say 1, truth 0" (on ${\htmlData{tip=18}{S_1}}({\htmlData{tip=5}{h}})$) and "say 0, truth 1" (on ${\htmlData{tip=18}{S_0}}({\htmlData{tip=5}{h}})$):

$$
{\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})
=
{\htmlData{tip=7}{\mathcal L}}(1,0)\,{\htmlData{tip=13}{P_0}}\int_{{\htmlData{tip=18}{S_1}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=0}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
+
{\htmlData{tip=7}{\mathcal L}}(0,1)\,{\htmlData{tip=13}{P_1}}\int_{{\htmlData{tip=18}{S_0}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
$$

**Step 2: substitute ${\htmlData{tip=13}{P_1}}=1-{\htmlData{tip=13}{P_0}}$** (two classes) and collect the terms with ${\htmlData{tip=13}{P_0}}$:

$$
\boxed{
{\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})
=
\underbrace{{\htmlData{tip=7}{\mathcal L}}(0,1)\int_{{\htmlData{tip=18}{S_0}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}}_{\text{intercept}}
+
{\htmlData{tip=13}{P_0}}\underbrace{\Big[{\htmlData{tip=7}{\mathcal L}}(1,0)\int_{{\htmlData{tip=18}{S_1}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=0}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}-{\htmlData{tip=7}{\mathcal L}}(0,1)\int_{{\htmlData{tip=18}{S_0}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}\Big]}_{\text{slope}}
}
$$

For a **fixed** classifier the regions, and so both integrals, are fixed: **risk varies linearly with the prior** ${\htmlData{tip=13}{P_0}}$.

**Step 3: compare with the Bayes risk.** For each ${\htmlData{tip=13}{P_0}}$, the Bayes classifier for that prior gives the lowest risk, ${\htmlData{tip=8}{R}}^*({\htmlData{tip=13}{P_0}})=\min_{\htmlData{tip=5}{h}}{\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})$. A minimum of straight lines is **concave** in ${\htmlData{tip=13}{P_0}}$. The line of a Bayes classifier designed at ${\htmlData{tip=13}{P_0}}^\circ$ touches this curve at ${\htmlData{tip=13}{P_0}}^\circ$ and lies above it elsewhere, so at other priors its risk can grow steeply.

**Step 4: make the line flat.** Choose ${\htmlData{tip=5}{h}}$ so the slope is zero:

$$
\boxed{
{\htmlData{tip=7}{\mathcal L}}(1,0)\int_{{\htmlData{tip=18}{S_1}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=0}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
=
{\htmlData{tip=7}{\mathcal L}}(0,1)\int_{{\htmlData{tip=18}{S_0}}({\htmlData{tip=5}{h}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}
}
\qquad(\text{minimax condition})
$$

Then ${\htmlData{tip=8}{R}}({\htmlData{tip=17}{h_{\text{minimax}}}})={\htmlData{tip=7}{\mathcal L}}(0,1)\int_{{\htmlData{tip=18}{S_0}}({\htmlData{tip=17}{h_{\text{minimax}}}})}{\htmlData{tip=14}{p}}_{{\htmlData{tip=1}{\mathbf X}}\mid {\htmlData{tip=3}{Y}}=1}\,{\htmlData{tip=140}{d}}{\htmlData{tip=2}{\mathbf x}}$, **independent of the prior**.

**Why it is minimax:** every classifier's line lies on or above the concave curve ${\htmlData{tip=8}{R}}^*$, so its worst case over ${\htmlData{tip=13}{P_0}}$ is at least $\max_{{\htmlData{tip=13}{P_0}}}{\htmlData{tip=8}{R}}^*({\htmlData{tip=13}{P_0}})$. The flat line that touches ${\htmlData{tip=8}{R}}^*$ at its peak attains exactly that value at every prior, so it has the smallest worst-case risk.

![[Minimax Risk.svg]]

*Two Gaussian classes (${\htmlData{tip=19}{\mu_0}}=0$, ${\htmlData{tip=19}{\mu_1}}=2$, ${\htmlData{tip=35}{\sigma_0}}={\htmlData{tip=35}{\sigma_1}}=1$, zero-one loss). Blue: the Bayes risk ${\htmlData{tip=8}{R}}^{\ast}({\htmlData{tip=13}{P_0}})$, concave. Red dashed: the Bayes rule tuned to ${\htmlData{tip=13}{P_0}}^\circ=0.2$; its line touches ${\htmlData{tip=8}{R}}^{\ast}$ there and climbs to 0.38 at ${\htmlData{tip=13}{P_0}}=1$. Green: the minimax rule; its line is flat at the peak of ${\htmlData{tip=8}{R}}^{\ast}$ (0.159), so no prior can make it worse.*

#### Example: Gaussian Class-Conditionals

**Setup:** 1-D features, ${\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}={\htmlData{tip=24}{i}}}={\htmlData{tip=60}{\mathcal N}}({\htmlData{tip=19}{\mu_i}},{\htmlData{tip=20}{\sigma_i^2}})$ with ${\htmlData{tip=19}{\mu_0}}<{\htmlData{tip=19}{\mu_1}}$, and equal costs ${\htmlData{tip=7}{\mathcal L}}(1,0)={\htmlData{tip=7}{\mathcal L}}(0,1)$. Restrict to threshold rules: ${\htmlData{tip=5}{h}}({\htmlData{tip=47}{x}})=0$ <abbr data-full="if and only if">iff</abbr> ${\htmlData{tip=47}{x}}<{\htmlData{tip=37}{\tau}}$, so ${\htmlData{tip=18}{S_0}}=(-\infty,{\htmlData{tip=37}{\tau}})$ and ${\htmlData{tip=18}{S_1}}=[{\htmlData{tip=37}{\tau}},\infty)$.

**Step 1: minimax condition.** Equal costs cancel, leaving equal error probabilities for the two classes:

$$
\int_{\htmlData{tip=37}{\tau}}^{\infty}{\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}=0}({\htmlData{tip=47}{x}})\,{\htmlData{tip=140}{d}}{\htmlData{tip=47}{x}}=\int_{-\infty}^{\htmlData{tip=37}{{\tau}}}{\htmlData{tip=14}{p}}_{{\htmlData{tip=0}{X}}\mid {\htmlData{tip=3}{Y}}=1}({\htmlData{tip=47}{x}})\,{\htmlData{tip=140}{d}}{\htmlData{tip=47}{x}}
$$

**Step 2: standardise.** With ${\htmlData{tip=38}{z}}=\frac{{\htmlData{tip=47}{x}}-{\htmlData{tip=19}{\mu_0}}}{{\htmlData{tip=35}{\sigma_0}}}$ in the first integral and ${\htmlData{tip=38}{z}}=\frac{{\htmlData{tip=47}{x}}-{\htmlData{tip=19}{\mu_1}}}{{\htmlData{tip=35}{\sigma_1}}}$ in the second, both become standard normal integrals ([[Continuous Distributions#Normal|Normal]]):

$$
1-{\htmlData{tip=21}{\Phi}}\Big(\frac{{\htmlData{tip=37}{\tau}}-{\htmlData{tip=19}{\mu_0}}}{{\htmlData{tip=35}{\sigma_0}}}\Big)={\htmlData{tip=21}{\Phi}}\Big(\frac{{\htmlData{tip=37}{\tau}}-{\htmlData{tip=19}{\mu_1}}}{{\htmlData{tip=35}{\sigma_1}}}\Big)
$$

**Step 3: use symmetry.** The standard normal density is symmetric about 0, so $1-{\htmlData{tip=21}{\Phi}}({\htmlData{tip=38}{z}})={\htmlData{tip=21}{\Phi}}(-{\htmlData{tip=38}{z}})$:

$$
{\htmlData{tip=21}{\Phi}}\Big(\frac{{\htmlData{tip=19}{\mu_0}}-{\htmlData{tip=37}{\tau}}}{{\htmlData{tip=35}{\sigma_0}}}\Big)={\htmlData{tip=21}{\Phi}}\Big(\frac{{\htmlData{tip=37}{\tau}}-{\htmlData{tip=19}{\mu_1}}}{{\htmlData{tip=35}{\sigma_1}}}\Big)
$$

**Step 4: drop ${\htmlData{tip=21}{\Phi}}$.** ${\htmlData{tip=21}{\Phi}}$ is strictly increasing, so equal values mean equal arguments. Cross-multiply and solve for ${\htmlData{tip=37}{\tau}}$:

$$
\frac{{\htmlData{tip=19}{\mu_0}}-{\htmlData{tip=37}{\tau}}}{{\htmlData{tip=35}{\sigma_0}}}=\frac{{\htmlData{tip=37}{\tau}}-{\htmlData{tip=19}{\mu_1}}}{{\htmlData{tip=35}{\sigma_1}}}
\implies
{\htmlData{tip=35}{\sigma_1}}{\htmlData{tip=19}{\mu_0}}-{\htmlData{tip=35}{\sigma_1}}{\htmlData{tip=37}{\tau}}={\htmlData{tip=35}{\sigma_0}}{\htmlData{tip=37}{\tau}}-{\htmlData{tip=35}{\sigma_0}}{\htmlData{tip=19}{\mu_1}}
\implies
\boxed{{\htmlData{tip=37}{\tau}}=\frac{{\htmlData{tip=19}{\mu_0}}{\htmlData{tip=35}{\sigma_1}}+{\htmlData{tip=19}{\mu_1}}{\htmlData{tip=35}{\sigma_0}}}{{\htmlData{tip=35}{\sigma_0}}+{\htmlData{tip=35}{\sigma_1}}}}
$$

Equivalently ${\htmlData{tip=37}{\tau}}={\htmlData{tip=19}{\mu_0}}+{\htmlData{tip=35}{\sigma_0}}\frac{{\htmlData{tip=19}{\mu_1}}-{\htmlData{tip=19}{\mu_0}}}{{\htmlData{tip=35}{\sigma_0}}+{\htmlData{tip=35}{\sigma_1}}}$: the threshold sits between the means, a distance from each mean proportional to that class's spread.

**Observations:**

1. The minimax rule here is **linear** (one threshold), while the Bayes rule for unequal variances was **quadratic**.
2. When ${\htmlData{tip=35}{\sigma_0}}={\htmlData{tip=35}{\sigma_1}}={\htmlData{tip=36}{\sigma}}$, ${\htmlData{tip=37}{\tau}}=\frac{{\htmlData{tip=19}{\mu_0}}+{\htmlData{tip=19}{\mu_1}}}{2}$: the minimax classifier is the **same as the Bayes classifier** for equal priors and equal costs.

---

### Squared Loss: the Regression Function

**Setup:** ${\htmlData{tip=3}{Y}}\in{\htmlData{tip=143}{\mathbb R}}$, loss ${\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=39}{\hat y}},{\htmlData{tip=40}{y}})=({\htmlData{tip=39}{\hat y}}-{\htmlData{tip=40}{y}})^2$.

**Step 1: conditional risk.** Expand the square inside the conditional expectation:

$$
{\htmlData{tip=8}{R}}({\htmlData{tip=39}{\hat y}}\mid{\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=144}{\mathbb E}}\big[({\htmlData{tip=39}{\hat y}}-{\htmlData{tip=3}{Y}})^2\mid{\htmlData{tip=2}{\mathbf x}}\big]={\htmlData{tip=39}{\hat y}}^2-2{\htmlData{tip=39}{\hat y}}\,{\htmlData{tip=144}{\mathbb E}}[{\htmlData{tip=3}{Y}}\mid{\htmlData{tip=2}{\mathbf x}}]+{\htmlData{tip=144}{\mathbb E}}[{\htmlData{tip=3}{Y}}^2\mid{\htmlData{tip=2}{\mathbf x}}]
$$

**Step 2: minimise over ${\htmlData{tip=39}{\hat y}}$.** It is a convex parabola in ${\htmlData{tip=39}{\hat y}}$; setting $\frac{{\htmlData{tip=140}{d}}}{{\htmlData{tip=140}{d}}{\htmlData{tip=39}{\hat y}}}=2{\htmlData{tip=39}{\hat y}}-2\,{\htmlData{tip=144}{\mathbb E}}[{\htmlData{tip=3}{Y}}\mid{\htmlData{tip=2}{\mathbf x}}]=0$ gives

$$
\boxed{
{\htmlData{tip=9}{h^*}}({\htmlData{tip=2}{\mathbf x}})={\htmlData{tip=22}{m}}({\htmlData{tip=2}{\mathbf x}})\triangleq{\htmlData{tip=144}{\mathbb E}}[{\htmlData{tip=3}{Y}}\mid{\htmlData{tip=1}{\mathbf X}}={\htmlData{tip=2}{\mathbf x}}]
}
$$

the **regression function**. The risk of any ${\htmlData{tip=5}{h}}$ splits as ([[Expectation and Moments#Best Mean-Square Predictor|Best Mean-Square Predictor]])

$$
{\htmlData{tip=8}{R}}({\htmlData{tip=5}{h}})={\htmlData{tip=144}{\mathbb E}}\Big[\big({\htmlData{tip=5}{h}}({\htmlData{tip=1}{\mathbf X}})-{\htmlData{tip=22}{m}}({\htmlData{tip=1}{\mathbf X}})\big)^2\Big]+\underbrace{{\htmlData{tip=144}{\mathbb E}}\big[\operatorname{Var}({\htmlData{tip=3}{Y}}\mid{\htmlData{tip=1}{\mathbf X}})\big]}_{\text{irreducible error}}
$$

- The second term is the Bayes risk for regression: the noise in ${\htmlData{tip=3}{Y}}$ that ${\htmlData{tip=1}{\mathbf X}}$ cannot explain. No predictor removes it.
- Least squares on data is the sample version of this risk, so it is trying to learn ${\htmlData{tip=22}{m}}$ (and it is <abbr data-full="maximum likelihood estimation">MLE</abbr> under Gaussian noise).

### Other Losses

- **Absolute loss** $|{\htmlData{tip=39}{\hat y}}-{\htmlData{tip=40}{y}}|$: the best prediction is the **conditional median**. At a point ${\htmlData{tip=39}{\hat y}}$, moving right by a small ${\htmlData{tip=41}{\delta}}$ adds ${\htmlData{tip=41}{\delta}}$ to the loss for every ${\htmlData{tip=40}{y}}$ below ${\htmlData{tip=39}{\hat y}}$ and removes ${\htmlData{tip=41}{\delta}}$ for every ${\htmlData{tip=40}{y}}$ above, so the change is ${\htmlData{tip=41}{\delta}}\,[{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}<{\htmlData{tip=39}{\hat y}}\mid{\htmlData{tip=2}{\mathbf x}})-{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}>{\htmlData{tip=39}{\hat y}}\mid{\htmlData{tip=2}{\mathbf x}})]$. It stops helping to move exactly when half the conditional mass is on each side.
- **Log loss** for a predicted distribution ${\htmlData{tip=42}{q}}$, ${\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=42}{q}},{\htmlData{tip=40}{y}})=-\log {\htmlData{tip=42}{q}}({\htmlData{tip=40}{y}})$: the conditional risk is the cross-entropy ${\htmlData{tip=43}{H}}\big({\htmlData{tip=44}{p_{Y\mid\mathbf x}}},{\htmlData{tip=42}{q}}\big)$, minimised exactly at ${\htmlData{tip=42}{q}}={\htmlData{tip=44}{p_{Y\mid\mathbf x}}}$ by [[Entropy and KL Divergence#Gibbs' Inequality|Gibbs' Inequality]]. The best prediction is the **true conditional distribution** itself.

### Optimal Predictors Summary

| Loss | Bayes optimal prediction at ${\htmlData{tip=2}{\mathbf x}}$ |
| --- | --- |
| Loss matrix ${\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})$ | Decision with the smallest $\sum_{\htmlData{tip=25}{j}}{\htmlData{tip=7}{\mathcal L}}({\htmlData{tip=12}{\alpha_i}},{\htmlData{tip=11}{c_j}})\,{\htmlData{tip=145}{\mathbb P}}({\htmlData{tip=3}{Y}}={\htmlData{tip=11}{c_j}}\mid{\htmlData{tip=2}{\mathbf x}})$ |
| Two classes, costs ${\htmlData{tip=7}{\mathcal L}}(0,1),{\htmlData{tip=7}{\mathcal L}}(1,0)$ | Likelihood ratio vs $\frac{{\htmlData{tip=7}{\mathcal L}}(0,1){\htmlData{tip=13}{P_1}}}{{\htmlData{tip=7}{\mathcal L}}(1,0){\htmlData{tip=13}{P_0}}}$ |
| Zero-one | Most probable class (posterior mode) |
| Squared | Conditional mean |
| Absolute | Conditional median |
| Log loss | The conditional distribution itself |
| Unknown prior (two classes) | Minimax: equalise the two weighted error terms |

### From Risk Minimisation to Density Estimation

Every row needs the conditional distribution of ${\htmlData{tip=3}{Y}}$ given ${\htmlData{tip=1}{\mathbf X}}$; each loss reads off a different summary of it. For classification that means:

- the class priors ${\htmlData{tip=13}{P_j}}$, estimated from the labels $\{{\htmlData{tip=110}{y_i}}\}$;
- the class-conditional densities ${\htmlData{tip=14}{p_{\mathbf X\mid Y=j}}}$, estimated from the datapoints with label ${\htmlData{tip=25}{j}}$ and evaluated at any ${\htmlData{tip=2}{\mathbf x}}$.

Each is a [[Machine Learning#Density Estimation|density estimation]] problem, solved by Kullback–Leibler (<abbr data-full="Kullback–Leibler">KL</abbr>) minimisation, i.e. maximum likelihood. So the best **risk minimiser** is built from **divergence minimisers**.

---

<a class="next-note" href="/machine-learning/mixture-models-and-em" data-no-popover="true">Next: Mixture Models and EM →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="1"></span>$\mathbf X$ — Random vector: the data
- <span class="ndef" data-ndef="2"></span>$\mathbf x$ — A fixed point of the data space
- <span class="ndef" data-ndef="3"></span>$Y$ — The label, a random variable
- <span class="ndef" data-ndef="4"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="5"></span>$h$ — A hypothesis (predictor)
- <span class="ndef" data-ndef="6"></span>$\mathcal H$ — Hypothesis class
- <span class="ndef" data-ndef="7"></span>$\mathcal L$ — Loss function (calligraphic, not the likelihood $L$)
- <span class="ndef" data-ndef="8"></span>$R$ — Risk: expected loss, $R(h)$; conditional risk at a point, $R(\alpha\mid\mathbf x)$
- <span class="ndef" data-ndef="9"></span>$h^*$ — Risk minimiser over all functions
- <span class="ndef" data-ndef="10"></span>$K$ — Number of classes
- <span class="ndef" data-ndef="11"></span>$c_j$ — The $j$-th class ($Y$ takes one of $c_0,\ldots,c_{K-1}$)
- <span class="ndef" data-ndef="12"></span>$\alpha_i$ — A decision the classifier can output, usually "say $c_i$". (In the mixture notes $\alpha_j$ is a mixture weight.)
- <span class="ndef" data-ndef="13"></span>$P_j$ — Class prior $\mathbb P(Y=c_j)$
- <span class="ndef" data-ndef="14"></span>$p_{\mathbf X\mid Y=j}$ — Class-conditional density of $\mathbf X$ given class $j$
- <span class="ndef" data-ndef="15"></span>$g_i$ — $P_i\,p_{\mathbf X\mid Y=i}$: class prior times class-conditional density
- <span class="ndef" data-ndef="16"></span>$h_B$ — Bayes classifier
- <span class="ndef" data-ndef="17"></span>$h_{\text{minimax}}$ — Minimax classifier
- <span class="ndef" data-ndef="18"></span>$S_i$ — Decision region $S_i(h)$: the points $h$ assigns to decision $i$
- <span class="ndef" data-ndef="19"></span>$\mu_i$ — Mean of the 1-D Gaussian for class $i$
- <span class="ndef" data-ndef="20"></span>$\sigma_i^2$ — Variance of the 1-D Gaussian for class $i$
- <span class="ndef" data-ndef="21"></span>$\Phi$ — Standard normal cumulative distribution function (CDF)
- <span class="ndef" data-ndef="22"></span>$m$ — Regression function $m(\mathbf x)=\mathbb E[Y\mid\mathbf X=\mathbf x]$. (Not a dimension.)
- <span class="ndef" data-ndef="24"></span>$i$ — Index of a class or a decision
- <span class="ndef" data-ndef="25"></span>$j$ — Index of a class
- <span class="ndef" data-ndef="26"></span>$t$ — Index of a decision
- <span class="ndef" data-ndef="27"></span>$\mathcal L(i,j)$ — Short for $\mathcal L(\alpha_i,c_j)$
- <span class="ndef" data-ndef="28"></span>$w_2$ — Coefficient of $x^2$ in the one-dimensional discriminant
- <span class="ndef" data-ndef="29"></span>$w_1$ — Coefficient of $x$ in the one-dimensional discriminant
- <span class="ndef" data-ndef="30"></span>$w_0$ — Constant term of the discriminant
- <span class="ndef" data-ndef="31"></span>$W$ — Matrix of the quadratic term in $d$ dimensions
- <span class="ndef" data-ndef="32"></span>$\mathbf w$ — Vector of the linear term in $d$ dimensions
- <span class="ndef" data-ndef="33"></span>$\boldsymbol\mu_i$ — Mean vector of class $i$
- <span class="ndef" data-ndef="34"></span>$\Sigma_i$ — Covariance matrix of class $i$
- <span class="ndef" data-ndef="35"></span>$\sigma_i$ — Standard deviation of class $i$
- <span class="ndef" data-ndef="36"></span>$\sigma$ — Common standard deviation when $\sigma_0=\sigma_1$
- <span class="ndef" data-ndef="37"></span>$\tau$ — Threshold of a one-dimensional rule
- <span class="ndef" data-ndef="38"></span>$z$ — A standardised value, $(x-\mu_i)/\sigma_i$
- <span class="ndef" data-ndef="39"></span>$\hat y$ — A prediction of $Y$
- <span class="ndef" data-ndef="40"></span>$y$ — A value of $Y$
- <span class="ndef" data-ndef="41"></span>$\delta$ — A small step
- <span class="ndef" data-ndef="42"></span>$q$ — A predicted distribution over $Y$
- <span class="ndef" data-ndef="43"></span>$H$ — Cross-entropy
- <span class="ndef" data-ndef="44"></span>$p_{Y\mid\mathbf x}$ — Conditional distribution of $Y$ given $\mathbf X=\mathbf x$
- <span class="ndef" data-ndef="45"></span>$R(\alpha\mid\mathbf x)$ — Conditional risk of decision $\alpha$ at $\mathbf x$
- <span class="ndef" data-ndef="46"></span>$\alpha$ — A decision
- <span class="ndef" data-ndef="47"></span>$x$ — A fixed value of $X$
- <span class="ndef" data-ndef="54"></span>$p_{\mathbf X}$ — Density (or mass function) of $\mathbf X$
- <span class="ndef" data-ndef="60"></span>$\mathcal N$ — Gaussian density $\mathcal N(\mathbf x;\boldsymbol\mu,\Sigma)$
- <span class="ndef" data-ndef="71"></span>$P_k$ — Prior of class $k$, $\mathbb P(Y=k)$
- <span class="ndef" data-ndef="72"></span>$g_k$ — Prior × class-conditional density, $P_k\,p_{\mathbf X\mid Y=k}$. (Not a transformation $g$.)
- <span class="ndef" data-ndef="82"></span>$k$ — A class label, $k\in\{1,\ldots,K\}$
- <span class="ndef" data-ndef="110"></span>$y_i$ — Real-valued label of the $i$-th data point
- <span class="ndef" data-ndef="115"></span>$\sigma^2$ — Shared variance of every component in the K-means limit
- <span class="ndef" data-ndef="139"></span>$T$ — Transpose
- <span class="ndef" data-ndef="140"></span>$d$ — Differential: $dx$ marks the variable of integration or differentiation
- <span class="ndef" data-ndef="142"></span>$\pi$ — $\pi\approx3.14159$
- <span class="ndef" data-ndef="143"></span>$\mathbb R$ — The real numbers
- <span class="ndef" data-ndef="144"></span>$\mathbb E$ — Expectation
- <span class="ndef" data-ndef="145"></span>$\mathbb P$ — Probability measure

</div>
