---
title: Machine Learning
description: From data as random variables to density estimation, maximum likelihood as KL minimisation, risk and the Bayes classifier, mixtures and EM.
unlisted: true
sitemap: true
lastmod: 2026-12-18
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
5. **[[Probability Theory#Probability Density Function|Density]]** <span class="flow-desc">Probabilities as integrals</span>
   - <span class="flow-tag more">Expanded in</span> [[Probability Distributions]] <span class="flow-desc">Gaussian and other densities</span>
6. **[[Probability Theory#Conditional Distributions|Conditional distributions]]** <span class="flow-desc">Conditional and marginal densities</span>

</div>

<div class="flow-group">

<p class="flow-label">Machine Learning</p>

7. **[[Machine Learning#Data as Random Variables|Data as random variables]]** <span class="flow-desc">Data, labels, <abbr data-full="independent and identically distributed">i.i.d.</abbr> dataset</span>
   - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Independence|Independence, i.i.d.]] <span class="flow-desc">Likelihood factorises</span>
8. **[[Machine Learning#The Learning Problem|The learning problem]]** <span class="flow-desc">Unknown distribution: estimate, sample</span>
   - <span class="flow-tag more">Expanded in</span> [[Universal function approximation]] <span class="flow-desc">The function view</span>
9. **[[Machine Learning#Density Estimation|Density estimation]]** <span class="flow-desc">Model, divergence (<abbr data-full="Kullback–Leibler">KL</abbr>), optimisation</span>
   - <span class="flow-tag uses">Builds on</span> [[Point Estimators]] <span class="flow-desc"><abbr data-full="maximum likelihood estimation">MLE</abbr> as an estimator</span>
   - <span class="flow-tag more">Expanded in</span> [[Entropy and KL Divergence]] <span class="flow-desc">Surprisal → entropy → cross-entropy → <abbr data-full="Kullback–Leibler">KL</abbr></span>
10. **[[Machine Learning#Maximum Likelihood|Maximum likelihood]]** <span class="flow-desc"><abbr data-full="maximum likelihood estimation">MLE</abbr> = min <abbr data-full="Kullback–Leibler">KL</abbr>; regression = least squares</span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Sample Averages|Sample averages (WLLN)]] <span class="flow-desc">Expectation ≈ average</span>
       - [[Limit Theorems]]
    - <span class="flow-tag more">Expanded in</span> [[Density Estimation and MLE]] <span class="flow-desc">Gaussian mean, categorical frequencies</span>
11. **[[Machine Learning#Risk Minimisation|Risk minimisation]]** <span class="flow-desc">Loss, risk, <abbr data-full="empirical risk minimisation">ERM</abbr> and its catch</span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Sample Averages|Sample averages (WLLN)]] <span class="flow-desc">Expectation ≈ average</span>
12. **[[Machine Learning#Log Loss: ERM Is MLE|ERM = MLE]]** <span class="flow-desc">Log loss: risk = cross-entropy = <abbr data-full="Kullback–Leibler">KL</abbr> + const</span>
13. **[[Machine Learning#The Bayes Classifier|Bayes classifier]]** <span class="flow-desc">Best h needs densities: estimate them by <abbr data-full="maximum likelihood estimation">MLE</abbr></span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Bayes' Rule|Bayes' rule]] <span class="flow-desc">Posterior ∝ prior × likelihood</span>
    - <span class="flow-tag more">Expanded in</span> [[Risk Minimisation and Bayes Classifier#Bayes Optimal Predictors|Bayes optimal predictors]] <span class="flow-desc">Full proof and every generalisation</span>
       - [[Risk Minimisation and Bayes Classifier#Generalising: the Pointwise Principle|Pointwise principle]]
       - [[Risk Minimisation and Bayes Classifier#Bayes Classifier for Any Loss|Any loss, M classes]]
       - [[Risk Minimisation and Bayes Classifier#Two Classes: a Likelihood-Ratio Threshold|Likelihood-ratio threshold]]
       - [[Risk Minimisation and Bayes Classifier#Zero-One Loss: the Most Probable Class|Zero-one, M classes]]
       - [[Risk Minimisation and Bayes Classifier#Gaussian Class-Conditionals: a Quadratic Boundary|Gaussian classes]]
       - [[Risk Minimisation and Bayes Classifier#Minimax Classifier|Minimax classifier]]
       - [[Risk Minimisation and Bayes Classifier#Squared Loss: the Regression Function|Squared and other losses]]
14. **[[Machine Learning#Mixture Models and EM|Mixture models]]** <span class="flow-desc">Multi-modal data; the <abbr data-full="maximum likelihood estimation">MLE</abbr> is circular</span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Law of Total Probability|Total probability]] <span class="flow-desc">A mixture is a marginal</span>
    - <span class="flow-tag more">Expanded in</span> [[Mixture Models and EM]] <span class="flow-desc"><abbr data-full="Gaussian mixture models">GMMs</abbr>, every <abbr data-full="expectation–maximisation">EM</abbr> step for a <abbr data-full="Gaussian mixture model">GMM</abbr>, K-means</span>
       - [[Matrix Calculus]]
15. **[[Machine Learning#Latent Variables|Latent variables, ELBO]]** <span class="flow-desc">Prior and posterior; Jensen bound; gap is a <abbr data-full="Kullback–Leibler">KL</abbr></span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Lower Bound on the Log of a Sum|Jensen: log of a sum]] <span class="flow-desc">Multiply by q/q, then Jensen</span>
    - <span class="flow-tag more">Expanded in</span> [[Latent Variables and EM]] <span class="flow-desc">Latent models, <abbr data-full="evidence lower bound">ELBO</abbr> and <abbr data-full="Kullback–Leibler">KL</abbr> gap, <abbr data-full="expectation–maximisation">EM</abbr> and its convergence proof</span>
16. **[[Machine Learning#Expectation–Maximisation|EM]]** <span class="flow-desc">Bound over q and θ; E and M steps; K-means as the hard limit</span>
    - <span class="flow-tag uses">Limits</span> [[Curse of Dimensionality]] <span class="flow-desc">Where mixtures run out</span>
17. **[[Machine Learning#Bayesian Estimation|Bayesian estimation]]** <span class="flow-desc">Prior × likelihood; MAP = mode of the posterior</span>
    - <span class="flow-tag uses">Builds on</span> [[Continuous Distributions#Beta|Beta distribution]] <span class="flow-desc">Conjugate prior for a coin</span>
    - <span class="flow-tag more">Expanded in</span> [[Bayesian Estimation and MAP]] <span class="flow-desc">Beta–Bernoulli posterior, MAP derivative, pseudo-counts</span>
    - <span class="flow-tag uses">Builds on</span> [[Probability Tools#Bayes' Rule|Bayes' rule]] <span class="flow-desc">Posterior ∝ prior × likelihood</span>
18. **[[Machine Learning#Non-Parametric Density Estimation|Non-parametric estimation]]** <span class="flow-desc">Count points near x; Parzen windows</span>
    - <span class="flow-tag more">Expanded in</span> [[Non-Parametric Density Estimation]] <span class="flow-desc">Why counting works, Parzen as a density, window width</span>
    - <span class="flow-tag uses">Limits</span> [[Curse of Dimensionality]] <span class="flow-desc">Where mixtures run out</span>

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

</div>
