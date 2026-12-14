---
module: 11
title: Laurent Series, Singularities and Zeros
textbook: Kreyszig Ch. 16 (§16.1–16.2); Quiz #7 covers Module 10 (Ch. 15)
sources: [assignment, quiz]
---

# Module 11 — Laurent Series, Singularities and Zeros

## Assignment 11

### A11.1 — Laurent series of $e^{-1/z^2}/z^2$, 5th term
*Numeric · 10/10 · tags: laurent-series, exponential-function · §16.1*
![](<assignment/Pasted Image.png>)

Expand $f(z)$ in a Laurent series and determine the fifth term in the series when $z=\frac{\sqrt2}{2}$ to 3 decimal places.
$$f(z)=\frac{e^{-1/z^2}}{z^2}$$

**Answer:** $1.333$ ✅ ($\sum\frac{(-1)^n}{n!}z^{-2n-2}$; fifth term $\frac{z^{-10}}{24}=\frac{32}{24}$)

### A11.2 — Laurent series of $e^z/(z^2-z^3)$, 5th term
*Numeric · 10/10 · tags: laurent-series, geometric-series · §16.1*
![](<assignment/Pasted Image.png>)

Expand $f(z)$ in a Laurent series and determine the fifth term in the series when $z=1$ to 3 decimal places.
$$f(z)=\frac{e^z}{z^2-z^3}$$

**Answer:** $2.708$ ✅ ($z^{-2}+2z^{-1}+\frac52+\frac83z+\frac{65}{24}z^2+\cdots$; $\frac{65}{24}$)

### A11.3 — Laurent series of $e^{az}/(z-b)$ about $z_0=b$, 3rd term
*Numeric · 10/10 · tags: laurent-series, exponential-function · §16.1*
![](<assignment/Pasted Image.png>)

Find the Laurent series that converges for $0<|z-z_0|<R$ and determine the third term in the series when $a=2$ and $b=1$ for $f(3)$ to 3 decimal places.
$$f(z)=\frac{e^{az}}{z-b},\quad z_0=b$$

**Answer:** $29.556$ ✅ ($e^{ab}\sum\frac{a^n}{n!}(z-b)^{n-1}$; third term $e^2\cdot2(z-1)=4e^2$)

### A11.4 — $1/z$ about $z_0=1$ for $|z-1|>1$, third term
*Multiple choice · 10/10 · tags: laurent-series, geometric-series, annulus · §16.1*
![](<assignment/Pasted Image (Copy 1).png>)

Which is the third term of the series with center $z_0$ and convergent for $|z-1|>1$?
$$f(z)=\frac1z,\quad z_0=1$$

- **$(z-1)^{-3}$**
- $-(z-1)^{-3}$
- $-(z-1)^{-2}$
- $(z-1)^2$

**Answer:** $(z-1)^{-3}$ ✅ ($\frac1z=\sum(-1)^n(z-1)^{-n-1}$)

### A11.5 — $1/z^2$ about $z_0=i$ for $|z-i|<1$
*Multiple choice · 10/10 · tags: taylor-series, binomial-series · §16.1*
![](<assignment/Pasted Image (Copy 1).png>)

Which is the series representation with center $z_0$ and convergent for $|z-i|<1$?
$$f(z)=\frac1{z^2},\quad z_0=i$$

- $\displaystyle\sum_{n=0}^\infty\binom{-2}{n}\frac{(z-i)^{n+2}}{i^{n+1}}$
- $\displaystyle\sum_{n=0}^\infty\binom{-2}{n}\frac{i^n}{(z-i)^n}$
- **$\displaystyle\sum_{n=0}^\infty\binom{-2}{n}\frac{(z-i)^n}{i^{n+2}}$**
- $\displaystyle\sum_{n=0}^\infty\binom{-2}{n}\frac{i^n}{(z-i)^{n+2}}$

**Answer:** $\sum\binom{-2}{n}\frac{(z-i)^n}{i^{n+2}}$ ✅

### A11.6 — Zeros of $(z^4-81)^3$
*Multiple answer · 10/10 · tags: zeros, order-of-zero · §16.2*
![](<assignment/Pasted Image (Copy 2).png>)

Which statements are true concerning the location and order of the zeros of $(z^4-81)^3$?

- [ ] None of the provided answers are correct.
- [ ] Has simple zeros at $\pm3i$
- [x] Has third order zeros at $\pm3$
- [x] Has third order zeros at $\pm3i$
- [ ] Has simple zeros at $\pm3$

**Answer:** third-order zeros at $\pm3,\pm3i$ ✅

### A11.7 — Essential singularity of $\tan\pi z$
*Multiple choice · 10/10 · tags: singularities, essential-singularity, point-at-infinity · §16.2*
![](<assignment/Pasted Image (Copy 2).png>)

If $\tan\pi z$ has simple poles at $z=(2n+1)/2,\ n=0,\pm1,\pm2,\dots$ because $\cos\pi z$ has simple zeros there, then the function $\tan\pi z$ has an essential singularity at $z=$ what?

- $(2n+1)\pi/2$
- **infinity**
- $\cos n\pi$
- zero

**Answer:** infinity ✅ (poles accumulate at $\infty$)

### A11.8 — Third-order zero of $(z^2-8)^3(e^{z^2}-1)$
*Numeric · 10/10 · tags: zeros, order-of-zero · §16.2*
![](<assignment/Pasted Image (Copy 2).png>)

Determine the value at the location of the positive real part of the third order zero for the following function to 3 decimal places where $n=1$ if present.
$$f(z)=(z^2-8)^3(e^{z^2}-1)$$

**Answer:** $2.828$ ✅ ($z=\pm2\sqrt2$)

### A11.9 — Simple zero of $(z^2-8)^3(e^{z^2}-1)$
*Numeric · 10/10 · tags: zeros, order-of-zero, exponential-function · §16.2*
![](<assignment/Pasted Image (Copy 3).png>)

Determine the value at the location of the positive imaginary part of the simple zero for the following function to 3 decimal places where $n=1$ if present.
$$f(z)=(z^2-8)^3(e^{z^2}-1)$$

**Answer:** $1.772$ ✅ ($z^2=2\pi i\Rightarrow z=\pm\sqrt\pi(1+i)$; $\sqrt\pi$)

### A11.10 — Laurent series of $\sin\pi z/z^2$, 3rd term
*Numeric · 10/10 · tags: laurent-series, trigonometric-functions · §16.1*
![](<assignment/Pasted Image (Copy 3).png>)

Expand $f(z)$ in a Laurent series and determine the third term in the series when $z=\pi$ to 3 decimal places.
$$f(z)=\frac{\sin\pi z}{z^2}$$

**Answer:** $79.071$ ✅ ($\frac\pi z-\frac{\pi^3z}{6}+\frac{\pi^5z^3}{120}-\cdots$; $\pi^8/120$)

## Quiz #7 (covers Module 10 — series, convergence tests, power and Taylor series)

### Q7.1 — Convergence behavior of $\sum\frac{n+i}{3n^2+2i}$
*Multiple answer · 10/10 · tags: series, convergence-tests · §15.1*
![](<quiz/Pasted Image.png>)

For the series
$$\sum_{n=0}^\infty\frac{(n+i)}{(3n^2+2i)},$$
which of the following statements are true regarding its convergence behavior?

- [ ] The limit of $|a_{n+1}/a_n|$ as $n\to\infty$ is $1/3$.
- [ ] The series converges absolutely for all complex $z$.
- [ ] The series diverges because the general term does not tend to zero.
- [ ] The radius of convergence can be found using the root test instead of the ratio test.
- [x] The terms $a_n=(n+i)/(3n^2+2i)$ approach 0 as $n\to\infty$.

**Answer:** terms $\to0$ ✅

### Q7.2 — Center and radius of $\sum4^n(z+1)^n$
*Multiple answer · 15/15 · tags: power-series, radius-of-convergence · §15.2*
![](<quiz/Pasted Image.png>)

Consider the power series $\displaystyle\sum_{n=0}^\infty4^n(z+1)^n$. Which of the following correctly identify the center and radius of convergence?

- [x] The radius of convergence is $1/4$.
- [ ] The center is at $z=1$.
- [ ] The radius of convergence is 4.
- [x] The center of the series is at $z=-1$.
- [x] The series converges when $|z+1|<1/4$.

**Answer:** center $-1$, $R=1/4$ ✅

### Q7.3 — Maclaurin series of $(z+2)/(1-z^2)$
*Multiple answer · **15/20** · tags: maclaurin-series, geometric-series, partial-fractions, radius-of-convergence · §15.4*
![](<quiz/Pasted Image (Copy 1).png>)

For the function $f(z)=(z+2)/(1-z^2)$, which of the following are correct regarding its Maclaurin series expansion (centered at $z=0$)?

- [x] The series converges for $|z|<1$. ✅
- [ ] The coefficient of $z^n$ in the Maclaurin series is 1 for all $n\ge0$.
- [x] The Maclaurin series can be derived using partial fraction decomposition. ✅
- [ ] The series is $\displaystyle\sum_{n=0}^\infty(z^{2n+1}+2z^n)$. ❌ (missed — Canvas marks this true)
- [x] The function has poles at $z=\pm1$, so the radius of convergence is 1. ✅

**Answer:** ⚠️ Canvas key also includes "The series is $\sum(z^{2n+1}+2z^n)$". Note the mathematically correct series is $(z+2)\sum z^{2n}=\sum_{n=0}^\infty(z^{2n+1}+2z^{2n})=2+z+2z^2+z^3+\cdots$ (cf. A10.6), so the choice as rendered appears to have a typo ($2z^n$ for $2z^{2n}$); Canvas nonetheless counts it as correct. *(Verified with SymPy: Maclaurin coefficients are $2,1,2,1,\dots$; the series as written gives $2,3,2,3,\dots$, so it is literally false. Partial fractions $\frac{3/2}{1-z}+\frac{1/2}{1+z}$ and poles at $\pm1$ confirm statements 1, 3, 5; statement 2 is false.)*

### Q7.4 — Taylor series of $z^4$ about $z_0=i$
*Multiple answer · 25/25 · tags: taylor-series, entire-functions, binomial-expansion · §15.4*
![](<quiz/Pasted Image (Copy 1).png>)

Let $f(z)=z^4$. Which statements are true about its Taylor series expansion centered at $z_0=i$?

- [x] The general term involves binomial expansion of $(z-i+i)^4$.
- [ ] The series contains only four nonzero terms.
- [x] Since $f(z)$ is entire, the radius of convergence is infinite.
- [x] The Taylor series is $\displaystyle\sum_{n=0}^\infty\left[f^{(n)}(i)/n!\right](z-i)^n$.
- [x] The center of expansion is $z=i$.

**Answer:** the four marked ✅ (the expansion has five nonzero terms, $n=0..4$)

### Q7.5 — Expansion of $1/z$ about $z_0=2i$
*Multiple answer · 30/30 · tags: taylor-series, radius-of-convergence, singularities · §15.4*
![](<quiz/Pasted Image (Copy 2).png>)

For the function $f(z)=1/z$, determine which of the following are correct regarding its Taylor (Laurent) series expansion centered at $z_0=2i$:

- [x] The center of expansion is $z=2i$.
- [ ] The series is a power series in $(z-2i)$ with positive and negative powers.
- [x] The singularity at $z=0$ limits the radius of convergence to $|2i|=2$.
- [ ] The radius of convergence is infinite because $1/z$ is analytic everywhere except zero.
- [ ] The series is valid in the annulus $0<|z-2i|<2\sqrt2$.

**Answer:** center $2i$, $R=2$ ✅
