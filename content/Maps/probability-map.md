---
title: Probability
description: Probability spaces and random variables, the standard distributions, moments and the moment generating function, limit theorems and estimators.
unlisted: true
sitemap: true
lastmod: 2026-12-11
---

<div class="flow-intro">

<a class="start-reading" href="/probability/probability-theory" data-no-popover="true">Start reading →</a>

</div>

<div class="flow">

<div class="flow-group">

<p class="flow-label">Probability Theory</p>

1. **[[Probability Theory#Basic Setup|Probability space]]** <span class="flow-desc">$({\htmlData{tip=7}{\Omega}},{\htmlData{tip=9}{\mathbb F}},{\htmlData{tip=16}{\mathbb P}})$: measure events</span>
2. **[[Probability Theory#Random Variable|Random variable]]** <span class="flow-desc">Outcomes to numbers</span>
3. **[[Probability Theory#Distribution of X (Push-forward)|Push-forward]]** <span class="flow-desc">${\htmlData{tip=34}{\mathbb P_X}}({\htmlData{tip=31}{B}})={\htmlData{tip=33}{\mathbb P}}({\htmlData{tip=32}{X^{-1}(B)}})$, <abbr data-full="cumulative distribution function">CDF</abbr></span>
4. **[[Probability Theory#Joint Distributions|Vectors and joints]]** <span class="flow-desc">Several <abbr data-full="random variables">RVs</abbr> on one sample space</span>
   - <span class="flow-tag more">Expanded in</span> [[Probability Tools#Independence|Independence, i.i.d.]] <span class="flow-desc">Joint <abbr data-full="cumulative distribution function">CDF</abbr> factorises</span>
5. **[[Probability Theory#Probability Density Function|Density]]** <span class="flow-desc">Probabilities as integrals</span>
6. **[[Probability Theory#Conditional Distributions|Conditional distributions]]** <span class="flow-desc">Conditional and marginal densities</span>
   - <span class="flow-tag more">Expanded in</span> [[Probability Tools#Law of Total Probability|Total probability, Bayes' rule]] <span class="flow-desc">Split over a partition; flip the conditioning</span>
   - <span class="flow-tag more">Expanded in</span> [[Expectation and Moments#Conditional Expectation|Conditional expectation]] <span class="flow-desc">Tower property, total variance</span>

</div>

<div class="flow-group">

<p class="flow-label">Probability Distributions</p>

7. **[[Probability Distributions#Writing a Distribution Down|PMF and density]]** <span class="flow-desc">Writing a distribution down</span>
8. **[[Probability Distributions#Summarising a Distribution|Mean, variance, MGF]]** <span class="flow-desc">${\htmlData{tip=42}{M_X(t)}}={\htmlData{tip=40}{\mathbb E}}[{\htmlData{tip=281}{e}}^{{\htmlData{tip=53}{t}}{\htmlData{tip=35}{X}}}]$ stores every moment</span>
   - <span class="flow-tag more">Expanded in</span> [[Expectation and Moments#Moment Generating Functions|MGF in full]] <span class="flow-desc">Rules proved, cumulants, where it fails</span>
9. **[[Probability Distributions#Discrete Families|Discrete families]]** <span class="flow-desc">Bernoulli, binomial, geometric, Poisson</span>
   - <span class="flow-tag more">Expanded in</span> [[Discrete Distributions]] <span class="flow-desc">Each <abbr data-full="probability mass function">PMF</abbr>, mean, variance, <abbr data-full="moment generating function">MGF</abbr> derived</span>
      - [[Discrete Distributions#Geometric Memoryless Property|Memoryless waiting]]
10. **[[Probability Distributions#Continuous Families|Continuous families]]** <span class="flow-desc">Exponential, gamma, beta, normal, ${\htmlData{tip=552}{\chi}}^2$, Student's t</span>
    - <span class="flow-tag uses">Builds on</span> [[Gaussian and Gamma Integrals]] <span class="flow-desc">Normalising constants</span>
    - <span class="flow-tag more">Expanded in</span> [[Continuous Distributions]] <span class="flow-desc">Each density, mean, variance, <abbr data-full="moment generating function">MGF</abbr> derived</span>
       - [[Continuous Distributions#Standard Normal MGF|Normal MGF]]
11. **[[Probability Distributions#Transformations|Transformations]]** <span class="flow-desc">Distribution of ${\htmlData{tip=564}{g}}({\htmlData{tip=553}{X}})$; sums</span>
    - <span class="flow-tag more">Expanded in</span> [[Transformations of Random Variables]] <span class="flow-desc"><abbr data-full="cumulative distribution function">CDF</abbr> method, Jacobian, convolution</span>
       - [[Transformations of Random Variables#Inverse Transform Sampling|Inverse transform sampling]]
12. **[[Probability Distributions#Multivariate Gaussian|Multivariate Gaussian]]** <span class="flow-desc">${\htmlData{tip=865}{\mathcal N(\boldsymbol\mu,\Sigma)}}$ on ${\htmlData{tip=888}{\mathbb R}}^{\htmlData{tip=612}{d}}$</span>
    - <span class="flow-tag more">Expanded in</span> [[Multivariate Gaussian]] <span class="flow-desc">Construction, marginals, conditioning</span>
       - [[Multivariate Gaussian#Gaussian Conditioning|Gaussian conditioning]]

</div>

<div class="flow-group">

<p class="flow-label">Moments, Limits, Estimation</p>

13. **[[Expectation and Moments]]** <span class="flow-desc">Moments, cumulants, covariance</span>
14. **[[Limit Theorems]]** <span class="flow-desc">Averages settle (<abbr data-full="weak law of large numbers">WLLN</abbr>) and turn normal (<abbr data-full="central limit theorem">CLT</abbr>)</span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Sample Averages|Sample averages]] <span class="flow-desc">Expectation ≈ average</span>
15. **[[Point Estimators]]** <span class="flow-desc">Bias, variance, consistency, <abbr data-full="maximum likelihood estimation">MLE</abbr></span>

</div>

</div>


<div class="notation-defs">

- <span class="ndef" data-ndef="7"></span>$\Omega$ — Sample space: all outcomes
- <span class="ndef" data-ndef="9"></span>$\mathbb F$ — $\sigma$-algebra of events on $\Omega$
- <span class="ndef" data-ndef="16"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="31"></span>$B$ — A Borel set: a subset of $\mathbb R$ or $\mathbb R^d$
- <span class="ndef" data-ndef="32"></span>$X^{-1}(B)$ — Pre-image: all outcomes $X$ sends into $B$
- <span class="ndef" data-ndef="33"></span>$\mathbb P$ — Probability measure on $\Omega$ (acts on events)
- <span class="ndef" data-ndef="34"></span>$\mathbb P_X$ — Distribution of $X$: the push-forward, $\mathbb P_X(B)=\mathbb P(X^{-1}(B))$
- <span class="ndef" data-ndef="35"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="40"></span>$\mathbb E$ — Expectation (mean)
- <span class="ndef" data-ndef="42"></span>$M_X(t)$ — Moment generating function (MGF), $\mathbb E[e^{tX}]$
- <span class="ndef" data-ndef="53"></span>$t$ — Argument of the MGF
- <span class="ndef" data-ndef="281"></span>$e$ — Euler's number, $e\approx2.718$
- <span class="ndef" data-ndef="552"></span>$\chi$ — As $\chi^2_\nu$: the chi-squared distribution with $\nu$ degrees of freedom
- <span class="ndef" data-ndef="553"></span>$X$ — Random variable (RV)
- <span class="ndef" data-ndef="564"></span>$g$ — A transformation
- <span class="ndef" data-ndef="612"></span>$d$ — Dimension of the data space $\mathbb R^d$
- <span class="ndef" data-ndef="865"></span>$\mathcal N(\boldsymbol\mu,\Sigma)$ — Multivariate normal (Gaussian) distribution
- <span class="ndef" data-ndef="888"></span>$\mathbb R$ — The real numbers

</div>
