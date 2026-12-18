---
description: "Learning a function from input-output data: the domain and range sets, the approximation goal, and the probabilistic framework behind supervised learning."
modified: 2026-01-19
lastmod: 2026-12-10
tags: [machine-learning]
aliases: [Universal Function Approximation, UFA]
---

## Setup

- ${\htmlData{tip=0}{\mathcal X}}$: **domain set** (input space).
- ${\htmlData{tip=1}{\mathcal Y}}$: **range set** (output space).

Given a dataset of ${\htmlData{tip=3}{N}}$ observations

$$
{\htmlData{tip=2}{\mathcal D}}=\{({\htmlData{tip=5}{\mathbf x_i}},{\htmlData{tip=6}{\mathbf y_i}})\}_{{\htmlData{tip=4}{i}}=1}^{\htmlData{tip=3}{{N}}}
$$

where each $({\htmlData{tip=5}{\mathbf x_i}},{\htmlData{tip=6}{\mathbf y_i}})$ is a pair of observations: an input ${\htmlData{tip=5}{\mathbf x_i}}\in{\htmlData{tip=0}{\mathcal X}}$ and its output ${\htmlData{tip=6}{\mathbf y_i}}\in{\htmlData{tip=1}{\mathcal Y}}$.

Assume there exists a function

$$
\exists\, {\htmlData{tip=7}{f}}:{\htmlData{tip=0}{\mathcal X}}\to{\htmlData{tip=1}{\mathcal Y}}
$$

that maps inputs to outputs. ${\htmlData{tip=7}{f}}$ is unknown; only ${\htmlData{tip=2}{\mathcal D}}$ is available.

---

## Goal

Find ${\htmlData{tip=7}{f}}$ given ${\htmlData{tip=2}{\mathcal D}}$.

Start with an initial guess for ${\htmlData{tip=7}{f}}$ and refine it using ${\htmlData{tip=2}{\mathcal D}}$, so that ${\htmlData{tip=7}{f}}({\htmlData{tip=5}{\mathbf x_i}})$ gets close to ${\htmlData{tip=6}{\mathbf y_i}}$ for every ${\htmlData{tip=4}{i}}$.

- **Initial guess:** choosing a parametrised family ${\htmlData{tip=8}{f_\theta}}$ (compare [[Machine Learning#Model Choice|Model Choice]]).
- **Refine:** adjusting ${\htmlData{tip=9}{\theta}}$ using ${\htmlData{tip=2}{\mathcal D}}$, an optimisation problem (compare [[Machine Learning#Optimisation|Optimisation]]).
- **"Close":** informal for now; it is made precise by choosing a measure of error between ${\htmlData{tip=7}{f}}({\htmlData{tip=5}{\mathbf x_i}})$ and ${\htmlData{tip=6}{\mathbf y_i}}$.

---

## Probabilistic Framework

In a probabilistic framework, inputs and outputs are random variables on a common sample space:

$$
{\htmlData{tip=12}{\mathbf X}}:{\htmlData{tip=18}{\Omega}}\to{\htmlData{tip=0}{\mathcal X}},
\qquad
{\htmlData{tip=14}{\mathbf Y}}:{\htmlData{tip=18}{\Omega}}\to{\htmlData{tip=1}{\mathcal Y}}
$$

Each pair $({\htmlData{tip=5}{\mathbf x_i}},{\htmlData{tip=6}{\mathbf y_i}})$ is one observed outcome of $({\htmlData{tip=12}{\mathbf X}},{\htmlData{tip=14}{\mathbf Y}})$, drawn from their joint distribution ${\htmlData{tip=22}{\mathbb P_{\mathbf X,\mathbf Y}}}$ (independently, [[Probability Tools#i.i.d.|i.i.d.]]).

Finding ${\htmlData{tip=7}{f}}$ corresponds to **discriminative modelling**: predicting ${\htmlData{tip=14}{\mathbf Y}}$ given ${\htmlData{tip=12}{\mathbf X}}$ (see [[Machine Learning#The Learning Problem|The Learning Problem]]).

---

<a class="next-note" href="/machine-learning/" data-no-popover="true">Next: Machine Learning →</a>

<div class="notation-defs">

- <span class="ndef" data-ndef="0"></span>$\mathcal X$ — Domain set (input space)
- <span class="ndef" data-ndef="1"></span>$\mathcal Y$ — Range set (output space)
- <span class="ndef" data-ndef="2"></span>$\mathcal D$ — Dataset of $N$ observations
- <span class="ndef" data-ndef="3"></span>$N$ — Number of observations
- <span class="ndef" data-ndef="4"></span>$i$ — Index of an observation
- <span class="ndef" data-ndef="5"></span>$\mathbf x_i$ — The $i$-th input
- <span class="ndef" data-ndef="6"></span>$\mathbf y_i$ — The $i$-th output
- <span class="ndef" data-ndef="7"></span>$f$ — The unknown function with $\mathbf y_i=f(\mathbf x_i)$
- <span class="ndef" data-ndef="8"></span>$f_\theta$ — A parametrised family of functions
- <span class="ndef" data-ndef="9"></span>$\theta$ — Parameters of the family
- <span class="ndef" data-ndef="12"></span>$\mathbf X$ — Random vector: a datapoint before it is observed
- <span class="ndef" data-ndef="14"></span>$\mathbf Y$ — Label, as a random vector
- <span class="ndef" data-ndef="18"></span>$\Omega$ — Sample space
- <span class="ndef" data-ndef="22"></span>$\mathbb P_{\mathbf X,\mathbf Y}$ — Joint distribution of data and label

</div>
