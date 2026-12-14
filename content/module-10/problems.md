---
module: 10
title: Power Series, Taylor Series
textbook: Kreyszig Ch. 15 (§15.1–15.4); Quiz #6 covers Module 9 (Ch. 14)
sources: [assignment, quiz]
---

# Module 10 — Power Series, Taylor Series

## Assignment 10

### A10.1 — The sequence $(3+4i)^n/n!$
*Multiple answer · 10/10 · tags: complex-sequences, convergence, bounded-sequence · §15.1*
![](<assignment/Pasted Image.png>)

Mark all statements that are true regarding the sequence $z_1,z_2,\dots,z_n,\dots$ where
$$z_n=\frac{(3+4i)^n}{n!}.$$

- [x] Convergence implies that there are no limit points other than the limit itself.
- [ ] The sequence is divergent.
- [x] Convergent to zero
- [x] Sequence is bounded

**Answer:** first, third, fourth ✅ ($|z_n|=5^n/n!\to0$)

### A10.2 — $\sum (3i)^n n!/n^n$
*Multiple answer · 10/10 · tags: series, ratio-test, divergence · §15.1*
![](<assignment/Pasted Image.png>)

Is the below series convergent or divergent?
$$\sum_{n=1}^{\infty}\frac{(3i)^n\,n!}{n^n}$$

- [ ] Convergent by harmonic series.
- [ ] Neither convergent or divergent.
- [x] Divergent by the Ratio Test.
- [ ] Convergent because the denominator grows faster than numerator.

**Answer:** Divergent by the Ratio Test ✅ (ratio $\to3/e>1$)

### A10.3 — Radius of convergence of $\sum 4^n(z+1)^n$
*Numeric · 10/10 · tags: power-series, radius-of-convergence · §15.2*
![](<assignment/Pasted Image (Copy 1).png>)

Find the radius of convergence for the following to three decimal places:
$$\sum_{n=0}^{\infty}4^n(z+1)^n$$

**Answer:** $0.250$ ✅

### A10.4 — Radius of convergence of $\sum \frac{n^n}{n!}(z-\pi i)^n$
*Numeric · 10/10 · tags: power-series, radius-of-convergence, ratio-test · §15.2*
![](<assignment/Pasted Image (Copy 1).png>)

Find the radius of convergence for the following to three decimal places:
$$\sum_{n=0}^{\infty}\frac{n^n}{n!}(z-\pi i)^n$$

**Answer:** $0.368$ ✅ ($R=1/e$)

### A10.5 — Radius of convergence of $\sum \frac{(3n)!}{2^n(n!)^3}z^n$
*Numeric · 10/10 · tags: power-series, radius-of-convergence, ratio-test · §15.2*
![](<assignment/Pasted Image (Copy 1).png>)

Find the radius of convergence for the following to three decimal places:
$$\sum_{n=0}^{\infty}\frac{(3n)!}{2^n(n!)^3}z^n$$

**Answer:** $0.074$ ✅ ($R=2/27$)

### A10.6 — Maclaurin series of $(z+2)/(1-z^2)$, 5th term
*Numeric · 10/10 · tags: maclaurin-series, geometric-series · §15.4*
![](<assignment/Pasted Image (Copy 2).png>)

Find the Maclaurin series for the following and evaluate the 5th term when $z=2.25$ to three decimal places:
$$f(z)=\frac{z+2}{1-z^2}$$

**Answer:** $51.258$ ✅ ($2+z+2z^2+z^3+2z^4+\cdots$; $2(2.25)^4$)

### A10.7 — Maclaurin series of $\sin^2 z$, 4th term
*Numeric · 10/10 · tags: maclaurin-series, trigonometric-functions · §15.4*
![](<assignment/Pasted Image (Copy 2).png>)

Find the Maclaurin series for the following and evaluate the 4th term when $z=2$ to three decimal places:
$$f(z)=\sin^2 z$$

**Answer:** $-0.813$ ✅ ($z^2-\frac{z^4}{3}+\frac{2z^6}{45}-\frac{z^8}{315}+\cdots$; $-256/315$)

### A10.8 — Taylor series of $1/z$ about $z_0=i$, 3rd term
*Numeric · 10/10 · tags: taylor-series, geometric-series · §15.4*
![](<assignment/Pasted Image (Copy 2).png>)

Find the Taylor series for the following with center $z_0$ and evaluate the third term when $z=1$ to three decimal places:
$$f(z)=\frac1z,\quad z_0=i$$

**Answer:** $2.000$ ✅ ($\frac1z=\sum(-1)^n\frac{(z-i)^n}{i^{n+1}}$; third term $\frac{(1-i)^2}{i^3}=2$)

### A10.9 — Taylor series of $e^{z(z-2)}$ about $z_0=1$, 1st term
*Numeric · 10/10 · tags: taylor-series, exponential-function · §15.4*
![](<assignment/Pasted Image (Copy 3).png>)

Find the first term of the Taylor series for the following with center $z_0$ to three decimal places:
$$f(z)=e^{z(z-2)},\quad z_0=1$$

**Answer:** $0.368$ ✅ ($f(1)=e^{-1}$)

### A10.10 — Taylor series of $\cosh(z-\pi i)$ about $z_0=\pi i$, 4th term
*Numeric · 10/10 · tags: taylor-series, hyperbolic-functions · §15.4*
![](<assignment/Pasted Image (Copy 3).png>)

Find the magnitude of the fourth term of the Taylor series for the following with center $z_0$ when $z=1$ to three decimal places:
$$f(z)=\cosh(z-\pi i),\quad z_0=\pi i$$

**Answer:** $1.784$ ✅ (fourth term $\frac{(z-\pi i)^6}{6!}$; $(1+\pi^2)^3/720$)

## Quiz #6 (covers Module 9 — complex line integrals, Cauchy's theorem and formula)

### Q6.1 — Clockwise parametrizations of the unit circle
*Multiple answer · 10/10 · tags: parametrization, unit-circle, orientation · §14.1*
![](<quiz/Pasted Image.png>)

Find all parametric representations of a unit circle, clockwise. Select all true answer(s).

- [ ] $x=\cosh t,\ y=-\sinh t,\ t\in\mathbb R$
- [ ] $x=\cos t,\ y=\sin t,\ t\in[0,2\pi)$
- [x] $x=\cos t,\ y=-\sin t,\ t\in[0,2\pi)$
- [ ] $x=2\cos t,\ y=-2\sin t,\ t\in[0,2\pi)$
- [x] $x=\sin t,\ y=\cos t,\ t\in[0,2\pi)$
- [x] $x=\cos(2t),\ y=-\sin(2t),\ t\in[0,\pi)$

**Answer:** the three marked ✅

### Q6.2 — Counterclockwise parametrizations of the unit circle
*Multiple answer · 10/10 · tags: parametrization, unit-circle, orientation · §14.1*
![](<quiz/Pasted Image.png>)

Find all parametric representations of the unit circle traced counterclockwise. Select only the true answer(s).

- [x] $x=\cos t,\ y=\sin t,\ t\in[0,2\pi)$
- [ ] $x=\cos t,\ y=-\sin t,\ t\in[0,2\pi)$
- [ ] $x=\cosh t,\ y=\sinh t,\ t\in\mathbb R$
- [ ] $x=2\cos t,\ y=2\sin t,\ t\in[0,2\pi)$

**Answer:** $x=\cos t,\ y=\sin t$ ✅

### Q6.3 — Path independence for $\int e^z\,dz$
*Multiple answer · 20/20 · tags: path-independence, entire-functions, complex-line-integral · §14.1–14.2*
![](<quiz/Pasted Image (Copy 1).png>)

Evaluate the complex line integral $\displaystyle\int_C e^z\,dz$ from $0$ to $(1+i)$ along different paths, and determine which statements correctly demonstrate the **Independence of Path Theorem**.

- [ ] $e^z$ is not analytic everywhere, so the theorem does not apply.
- [x] $e^z$ is entire, so the integral depends only on the endpoints.
- [ ] The two path integrals give different results, so $e^z$ is not path independent.
- [x] Path 1: $C_1(t)=(1+i)t,\ 0\le t\le1$; $\displaystyle\int_{C_1}e^z\,dz=e^{1+i}-1$
- [x] $C_2(t)=t,\ 0\le t\le1$; $C_3(t)=1+it,\ 0\le t\le1$; $\displaystyle\int_{C_2+C_3}e^z\,dz=e^{1+i}-1$

**Answer:** the three marked ✅

### Q6.4 — $\oint z/(z^2+4z+3)$ on $|z+1|=1.75$
*Multiple answer · 20/20 · tags: cauchy-integral-formula, partial-fractions, residues · §14.3*
![](<quiz/Pasted Image (Copy 2).png>)

Consider the contour integral
$$\int_C\frac{z}{z^2+4z+3}\,dz,$$
where $C$ is the circle centered at $-1$ with radius $1.75$ (positively oriented). Select **all** statements that are correct.

- [x] The poles are at $z=-1$ and $z=-3$; only $z=-1$ lies inside $C$.
- [ ] Both poles $z=-1$ and $z=-3$ lie inside $C$, so the integral equals $2\pi i\cdot\left(-\frac12+\frac32\right)=2\pi i$.
- [x] Using partial fractions, $\dfrac{z}{z^2+4z+3}=\dfrac{-1/2}{z+1}+\dfrac{3/2}{z+3}$; therefore the integral equals $2\pi i\cdot\left(-\frac12\right)=-\pi i$.
- [ ] The integrand is analytic on and inside $C$, so the integral is 0 by Cauchy's theorem.
- [x] The residue of $\dfrac{z}{(z+1)(z+3)}$ at $z=-1$ is $-\frac12$, hence $\displaystyle\int_C\frac{z}{z^2+4z+3}\,dz=-\pi i$.

**Answer:** integral $=-\pi i$ (first, third, fifth) ✅

### Q6.5 — $\int_C\operatorname{Re}z\,dz$ over the upper unit semicircle
*Multiple answer · 20/20 · tags: complex-line-integral, parametrization · §14.1*
![](<quiz/Pasted Image (Copy 3).png>)

Evaluate the contour integral $\displaystyle\int_C\Re(z)\,dz$, where $C$ is the upper half of the unit circle $|z|=1$, oriented counterclockwise. Select **all** correct statements.

- [x] Using $\Re(z)=\frac12(z+\bar z)$ and $\bar z=1/z$ on $|z|=1$, we get $\displaystyle\int_C\Re(z)\,dz=\frac12\int_C\left(z+\frac1z\right)dz=\frac i2\int_0^\pi(1+e^{2it})\,dt=\frac{\pi i}{2}$.
- [ ] Since $\Re(z)$ is harmonic but not analytic, Cauchy's theorem implies $\int_C\Re(z)\,dz=0$.
- [x] The value of the integral is $\frac{\pi i}{2}$.
- [x] With the parametrization $z=e^{it}$ for $0\le t\le\pi$, one has $\Re(z)=\cos t$ and $dz=ie^{it}dt$, so $\displaystyle\int_C\Re(z)\,dz=i\int_0^\pi\cos t\,e^{it}\,dt=i\int_0^\pi\cos^2t\,dt=\frac{\pi i}{2}$.
- [ ] The integral is real and equals $\frac\pi2$.

**Answer:** $\frac{\pi i}{2}$ (first, third, fourth) ✅

### Q6.6 — $\oint z^6/(2z-1)^6$ on $|z|=1$
*Multiple answer · 20/20 · tags: derivatives-of-analytic-functions, cauchy-integral-formula · §14.4*
![](<quiz/Pasted Image (Copy 4).png>)

Evaluate the contour integral
$$\int_C\frac{z^6}{(2z-1)^6}\,dz,$$
where $C$ is the unit circle $|z|=1$ oriented counterclockwise. Select **all** correct statements.

- [ ] The integrand is analytic on and inside $C$, so the integral is 0 by Cauchy's theorem.
- [x] The integrand has a single pole of order 6 at $z=\frac12$, which lies inside $C$.
- [x] Therefore, $\displaystyle\int_C\frac{z^6}{(2z-1)^6}\,dz=2\pi i\cdot\frac1{5!}\cdot\frac{45}{8}=2\pi i\cdot\frac3{64}=\frac{3\pi i}{32}$.
- [x] Using the higher-order Cauchy integral formula with $g(z)=\frac{z^6}{64}$ and $a=\frac12$, $\displaystyle\int_C\frac{z^6}{(2z-1)^6}\,dz=\frac{2\pi i}{5!}g^{(5)}\!\left(\tfrac12\right)$ and $g^{(5)}\!\left(\tfrac12\right)=\frac{45}{8}$.
- [ ] The singularity at $z=\frac12$ lies outside $|z|=1$, so the integral equals 0.

**Answer:** $\frac{3\pi i}{32}$ (second, third, fourth) ✅
