---
module: 13
title: Conformal Mapping
textbook: Kreyszig Ch. 17 (§17.1–17.4); Quiz #8 covers Module 12 (§16.3–16.4)
sources: [assignment, quiz]
---

# Module 13 — Conformal Mapping

## Assignment 13

### A13.1 — CAS experiment: identify the map (bipolar-circle image)
*Multiple choice · 20/20 · tags: conformal-mapping, linear-fractional-transformation, cas-experiment · §17.1–17.2*
![](<assignment/Pasted Image.png>)

**CAS EXPERIMENT:** For the contour plots below, $z$ is on the left, $f(z)$ is in the middle, and the conformal mapping $w=f(z)$ is on the right.

*Figure:* Left — polar grid in the $z$-plane on $[-1,1]^2$: concentric circles $|z|=0.2,0.4,\dots$ (blue) and radial rays labeled by angle (orange). Middle — contour plot of $f$ over the same square: distorted level curves, with a family of nested arcs near the top edge (near $z=i$) and circle-like curves lower down. Right — the image $w$-plane ($u\in[-1,1]$, $v\in[0,2]$): two orthogonal families of circles all passing through/tangent at a single point near $w=i$ (a "bipolar"/Apollonian circle pattern typical of a linear fractional transformation).

Which analytic function conformally maps to the above plot?

- None of the provided answers are correct
- $f(z)=\dfrac{z}{(1+z)^4}$
- $f(z)=\dfrac{i}{z^2}$
- **$f(z)=\dfrac{z+i}{1+iz}$**
- $f(z)=z+1$

**Answer:** $f(z)=\dfrac{z+i}{1+iz}$ ✅ (Möbius map; circles → circles)

### A13.2 — CAS experiment: evaluate $w=f(0.35)$
*Numeric · 20/20 · tags: conformal-mapping, identity-map, cas-experiment · §17.1*
![](<assignment/Pasted Image (Copy 1).png>)

**CAS EXPERIMENT:** For the contour plots below, $z$ is on the left, $f(z)$ is in the middle, and the conformal mapping $w=f(z)$ is on the right.

*Figure:* Left and middle — identical polar grids (concentric circles $|z|=0.2,\dots,1.2$ and labeled radial rays) on $[-1,1]^2$. Right — a rectilinear grid of vertical (blue) and horizontal (orange) lines with labels $\pm0.2,\pm0.4,\pm0.6,\pm0.8$, i.e. the Cartesian coordinate lines $u=\text{const}$, $v=\text{const}$ — the map is the identity.

Find $w=f(0.35)$ to three decimal places.

**Answer:** $0.35$ ✅ ($f(z)=z$)

### A13.3 — CAS experiment: identify $f(z)$ (angle-doubling image)
*Multiple choice · 20/20 · tags: conformal-mapping, z-squared, cas-experiment · §17.1*
![](<assignment/Pasted Image (Copy 2).png>)

**CAS EXPERIMENT:** For the contour plots below, $z$ is on the left, $f(z)$ is in the middle, and the conformal mapping $w=f(z)$ is on the right.

*Figure:* Left — polar grid in the $z$-plane. Middle — concentric circles again but with twice as many radial rays (labels repeat, e.g. 1.2 and 0.2 appearing twice around the circle), i.e. angles doubled. Right — two families of crossing curves forming an "X" through the origin with hyperbola-like curves in each sector (level curves of $x^2-y^2$ and $2xy$).

What is $f(z)$?

- **$f(z)=z^2$**
- $f(z)=\dfrac1z$
- $f(z)=\dfrac{z^2}{1-z}$
- $f(z)=\sqrt{z-i}$
- None of the given functions are correct.

**Answer:** $f(z)=z^2$ ✅

### A13.4 — Non-conformal points of $z^2+1/z^2$
*Multiple answer · 10/10 · tags: conformal-mapping, critical-points · §17.1*
![](<assignment/Pasted Image (Copy 3).png>)

Choose all points at which the mapping of $z^2+1/z^2$ is not conformal.

- [ ] $-1-i$
- [x] $i$
- [ ] $2+i$
- [x] $-1$
- [ ] $1-i$

**Answer:** $i$ and $-1$ ✅ ($f'=2z-2z^{-3}=0\iff z^4=1$: $\pm1,\pm i$; also $z=0$)

### A13.5 — Non-conformal points of $e^{z^5-80z}$
*Multiple answer · 10/10 · tags: conformal-mapping, critical-points · §17.1*
![](<assignment/Pasted Image (Copy 3).png>)

Choose all points at which the mapping of $e^{z^5-80z}$ is not conformal.

- [ ] $i$
- [ ] $1-i$
- [ ] $2-\frac32 i$
- [ ] $1+2i$
- [x] $-2$

**Answer:** $-2$ ✅ ($f'=(5z^4-80)e^{z^5-80z}=0\iff z^4=16$: $\pm2,\pm2i$)

### A13.6 — Magnification ratio of $w=1/z^2$
*Numeric · 10/10 · tags: magnification-ratio, conformal-mapping · §17.1*
![](<assignment/Pasted Image (Copy 4).png>)

Find the magnification ratio $M$ for $w=\dfrac1{z^2}$ and determine $|z|$ when $M=1$ to three decimal places.

**Answer:** $1.260$ ✅ ($M=|w'|=2/|z|^3=1\Rightarrow|z|=2^{1/3}$)

### A13.7 — Magnification ratio of $w=z^3$
*Numeric · 10/10 · tags: magnification-ratio, conformal-mapping · §17.1*
![](<assignment/Pasted Image (Copy 4).png>)

Find the magnification ratio $M$ for $w=z^3$ and determine $|z|$ when $M=1$ to three decimal places.

**Answer:** $0.577$ ✅ ($3|z|^2=1\Rightarrow|z|=1/\sqrt3$)

## Quiz #8 (covers Module 12 — residue theorem and residue integration of real integrals)

### Q8.1 — $\int_0^{2\pi}\frac{d\theta}{1+\sin^2\theta}=\pi\sqrt2$ via residues
*Multiple answer · 30/30 · tags: residue-integration, trigonometric-integrals, residue-theorem · §16.4*
![](<quiz/Pasted Image.png>)

Which of the following statements are **true** regarding the evaluation of the integral
$$\int_0^{2\pi}\frac{d\theta}{1+\sin^2\theta}=\pi\sqrt2$$
using the **residue theorem**?

- [x] Using $\sin\theta=\dfrac{z-z^{-1}}{2i}$ and $d\theta=\dfrac{dz}{iz}$, the integrand becomes $\dfrac{4iz}{z^4-6z^2+1}\,dz$.
- [ ] The poles occur at $z=e^{\pm i\pi/3}$, leading to the value $\dfrac{4\pi}{\sqrt3}$.
- [x] The substitution $z=e^{i\theta}$ transforms the real integral into a contour integral over the unit circle $|z|=1$.
- [x] The poles inside the unit circle are $z=\pm(\sqrt2-1)$, and both contribute to the value of the integral.
- [x] The poles of the integrand occur at the roots of $z^4-6z^2+1=0$, which are $z=\pm(\sqrt2+1),\ z=\pm(\sqrt2-1)$.
- [ ] Only one pole lies inside the unit circle, so only one residue contributes to the integral.
- [x] The value of the contour integral is $2\pi i$ times the sum of the residues inside the unit circle, which evaluates to $\pi\sqrt2$.

**Answer:** the five marked ✅

*(Canvas failed to render the inline LaTeX in this quiz — shown as "Unexpected text node" boxes; the LaTeX source in those boxes is transcribed above.)*

### Q8.2 — $\oint\frac{15z+9}{z^3-9z}dz$ on $|z|=4$
*Multiple answer · **10/20** · tags: residue-theorem, residues, simple-pole · §16.3*
![](<quiz/Pasted Image (Copy 1).png>)

Consider the contour integral
$$\oint_C\frac{15z+9}{z^3-9z}\,dz$$
where $C:|z|=4$ is traversed **counterclockwise**. Which of the following statements are **true**?

- [x] The integrand has poles at $z=0,\ 3,\ -3$, all of which lie inside $C$ since $|3|=3<4$ and $|-3|=3<4$. ✅
- [x] The pole at $z=0$ is a simple pole, and its residue is $\operatorname{Res}_{z=0}=\lim_{z\to0}z\cdot\dfrac{15z+9}{z(z^2-9)}=\dfrac{9}{-9}=-1$. ✅
- [ ] The total integral is $2\pi i$ times the sum of residues: $(-1)+3+(-3)=-1\Rightarrow\oint_C=2\pi i(-1)=-2\pi i$.
- [x] The poles at $z=3$ and $z=-3$ are simple poles with residues $\operatorname{Res}_{z=3}=\dfrac{15(3)+9}{3^2-9}=\dfrac{54}{0}$ (undefined), but the correct residue formula is $\operatorname{Res}_{z=3}=\dfrac{15z+9}{3z^2-9}\Big|_{z=3}=\dfrac{54}{18}=3$. ❌ (selected, incorrect)
- [ ] Since the contour is large and the function is rational with degree of denominator 3 and numerator 1, the integral must be zero by Cauchy's theorem.

**Answer:** ❌ Only the first two statements are true (Canvas: the fourth was "Selected Answer – Incorrect", no other options flagged as missed; the 10/20 score is consistent with a two-option key). Residues: $\operatorname{Res}_0=-1$, $\operatorname{Res}_3=\frac{54}{18}=3$, $\operatorname{Res}_{-3}=\frac{-36}{18}=-2$; sum $=0$, so $\oint_C=0$ *(not shown by Canvas; verified with SymPy: `residue` gives $-1,3,-2$, and mpmath quadrature on $|z|=4$ gives $\approx0$ to 30 digits)*. The third statement is wrong ($\operatorname{Res}_{-3}=-2$, not $-3$), and the last reaches the right value ($0$) for the wrong reason (the integrand is not analytic inside $C$; it vanishes because numerator degree $\le$ denominator degree $-2$, i.e. zero residue at $\infty$).

### Q8.3 — $\oint e^{2/z}dz$ on $|z-1-i|=2$
*Multiple answer · 20/20 · tags: residue-theorem, laurent-series, essential-singularity · §16.1, §16.3*
![](<quiz/Pasted Image (Copy 2).png>)

Consider the contour integral
$$\oint_C\frac{e^{2/z}}{1}\,dz=\oint_C e^{2/z}\,dz$$
where $C:|z-1-i|=2$ is traversed **counterclockwise**. Which of the following statements are **true**?

- [x] The Laurent series of $e^{2/z}$ around $z=0$ is $e^{2/z}=\sum_{n=0}^\infty\frac{(2/z)^n}{n!}=\sum_{n=0}^\infty\frac{2^n}{n!}z^{-n}$, so the residue at $z=0$ is the coefficient of $z^{-1}$, which occurs when $n=1$: $\operatorname{Res}_{z=0}e^{2/z}=\frac{2^1}{1!}=2$.
- [x] By the residue theorem, the contour integral is $\oint_C e^{2/z}dz=2\pi i\cdot\operatorname{Res}_{z=0}=2\pi i\cdot2=4\pi i$.
- [x] The function $e^{2/z}$ has an **essential singularity** at $z=0$, and this is the only singularity in the complex plane.
- [ ] Since $e^{2/z}$ is analytic everywhere except at $z=0$, and $C$ is a simple closed curve not passing through 0, Cauchy's integral theorem implies the integral is zero.
- [x] The center of the contour $C$ is at $z=1+i$, and its radius is 2, so the distance from the center to $z=0$ is $|(1+i)-0|=\sqrt{1^2+1^2}=\sqrt2\approx1.414<2$, hence $z=0$ lies **inside** $C$.

**Answer:** $4\pi i$ (the four marked) ✅

### Q8.4 — $\int_{-\infty}^\infty\frac{dx}{1+4x^4}$
*Multiple answer · 30/30 · tags: residue-integration, improper-integrals, rational-functions · §16.4*
![](<quiz/Pasted Image (Copy 3).png>)

Which of the following are **true** for
$$\int_{-\infty}^{\infty}\frac{dx}{1+4x^4}\,?$$

- [x] Residue at $z_0$ is $\dfrac{1}{16z_0^3}$.
- [ ] The real integral equals $\dfrac{\pi\sqrt2}{4}$.
- [ ] Sum of residues is $\dfrac{i\sqrt2}{8}$, so integral is $-\dfrac{\pi\sqrt2}{4}$.
- [x] The integral over the semicircular arc in the upper half-plane vanishes as $R\to\infty$.
- [ ] The poles in the upper half-plane are at $z=\frac1{\sqrt2}(1+i)$ and $z=\frac1{\sqrt2}(1-i)$.

**Answer:** the two marked ✅ (UHP poles are $\frac12(\pm1+i)$; the integral equals $\frac\pi2$)
