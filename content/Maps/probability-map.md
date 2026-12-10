---
title: Probability
description: Probability spaces and random variables, the standard distributions, moments and the moment generating function, limit theorems and estimators.
unlisted: true
---

<div class="flow-intro">

<a class="start-reading" href="/probability/probability-theory" data-no-popover="true">Start reading →</a>

</div>

<div class="flow">

<div class="flow-group">

<p class="flow-label">Probability Theory</p>

1. **[[Probability Theory#Basic Setup|Probability space]]** <span class="flow-desc">$(\Omega,\mathbb F,\mathbb P)$: measure events</span>
2. **[[Probability Theory#Random Variable|Random variable]]** <span class="flow-desc">Outcomes to numbers</span>
3. **[[Probability Theory#Distribution of X (Push-forward)|Push-forward]]** <span class="flow-desc">$\mathbb P_X(B)=\mathbb P(X^{-1}(B))$, CDF</span>
4. **[[Probability Theory#Joint Distributions|Vectors and joints]]** <span class="flow-desc">Several RVs on one sample space</span>
   - <span class="flow-tag more">Expanded in</span> [[Probability Tools#Independence|Independence, i.i.d.]] <span class="flow-desc">Joint CDF factorises</span>
5. **[[Probability Theory#Probability Density Function|Density]]** <span class="flow-desc">Probabilities as integrals</span>
6. **[[Probability Theory#Conditional Distributions|Conditional distributions]]** <span class="flow-desc">Conditional and marginal densities</span>
   - <span class="flow-tag more">Expanded in</span> [[Probability Tools#Law of Total Probability|Total probability, Bayes' rule]] <span class="flow-desc">Split over a partition; flip the conditioning</span>
   - <span class="flow-tag more">Expanded in</span> [[Expectation and Moments#Conditional Expectation|Conditional expectation]] <span class="flow-desc">Tower property, total variance</span>

</div>

<div class="flow-group">

<p class="flow-label">Probability Distributions</p>

7. **[[Probability Distributions#Writing a Distribution Down|PMF and density]]** <span class="flow-desc">Writing a distribution down</span>
8. **[[Probability Distributions#Summarising a Distribution|Mean, variance, MGF]]** <span class="flow-desc">$M_X(t)=\mathbb E[e^{tX}]$ stores every moment</span>
   - <span class="flow-tag more">Expanded in</span> [[Expectation and Moments#Moment Generating Functions|MGF in full]] <span class="flow-desc">Rules proved, cumulants, where it fails</span>
9. **[[Probability Distributions#Discrete Families|Discrete families]]** <span class="flow-desc">Bernoulli, binomial, geometric, Poisson</span>
   - <span class="flow-tag more">Expanded in</span> [[Discrete Distributions]] <span class="flow-desc">Each PMF, mean, variance, MGF derived</span>
      - [[Discrete Distributions#Geometric Memoryless Property|Memoryless waiting]]
10. **[[Probability Distributions#Continuous Families|Continuous families]]** <span class="flow-desc">Exponential, gamma, beta, normal, $\chi^2$, $t$</span>
    - <span class="flow-tag uses">Builds on</span> [[Gaussian and Gamma Integrals]] <span class="flow-desc">Normalising constants</span>
    - <span class="flow-tag more">Expanded in</span> [[Continuous Distributions]] <span class="flow-desc">Each density, mean, variance, MGF derived</span>
       - [[Continuous Distributions#Standard Normal MGF|Normal MGF]]
11. **[[Probability Distributions#Transformations|Transformations]]** <span class="flow-desc">Distribution of $g(X)$; sums</span>
    - <span class="flow-tag more">Expanded in</span> [[Transformations of Random Variables]] <span class="flow-desc">CDF method, Jacobian, convolution</span>
       - [[Transformations of Random Variables#Inverse Transform Sampling|Inverse transform sampling]]
12. **[[Probability Distributions#Multivariate Gaussian|Multivariate Gaussian]]** <span class="flow-desc">$\mathcal N(\boldsymbol\mu,\Sigma)$ on $\mathbb R^d$</span>
    - <span class="flow-tag more">Expanded in</span> [[Multivariate Gaussian]] <span class="flow-desc">Construction, marginals, conditioning</span>
       - [[Multivariate Gaussian#Gaussian Conditioning|Gaussian conditioning]]

</div>

<div class="flow-group">

<p class="flow-label">Moments, Limits, Estimation</p>

13. **[[Expectation and Moments]]** <span class="flow-desc">Moments, cumulants, covariance</span>
14. **[[Limit Theorems]]** <span class="flow-desc">Averages settle (WLLN) and turn normal (CLT)</span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Sample Averages|Sample averages]] <span class="flow-desc">Expectation ≈ average</span>
15. **[[Point Estimators]]** <span class="flow-desc">Bias, variance, consistency, MLE</span>

</div>

</div>
