---
module: 9
title: Complex Integration
textbook: Kreyszig Ch. 14 (§14.1–14.4); Quiz #5 covers Modules 7–8 (Ch. 13)
sources: [assignment, quiz]
---

# Module 9 — Complex Integration

## Assignment 9

### A9.1 — Path of $z(t)=3+i+(1-i)t$
*Multiple choice · 10/10 · tags: parametrization, line-segment · §14.1*
![](<assignment/Pasted Image.png>)

Which of the following describes the path of $z(t)=3+i+(1-i)t\quad(0\le t\le3)$?

- **Straight segment from $(3,1)$ sloping downward to $(6,-2)$.**
- Straight segment from $(2,1/3)$ sloping upward to $(1,2)$.
- Straight segment from $(2,1/3)$ sloping upward to $(2,3)$.
- Straight segment from $(3,-1)$ sloping downward to $(-6,-2)$.

**Answer:** $(3,1)\to(6,-2)$ ✅

### A9.2 — $\int_C \operatorname{Re}z\,dz$ along a parabola
*Numeric · 10/10 · tags: complex-line-integral, parametrization · §14.1*
![](<assignment/Pasted Image.png>)

Calculate the magnitude of
$$\int_C \operatorname{Re}(z)\,dz,\qquad C\text{ is the parabola } y=1+\tfrac12(x-1)^2 \text{ from } 1+i \text{ to } 3+3i$$
to 3 decimal places.

**Answer:** $6.146$ ✅ ($z=t+i(1+\tfrac12(t-1)^2)$, $1\le t\le3$; integral $=4+\tfrac{14}{3}i$)

### A9.3 — $\oint \operatorname{Re}(z^2)\,dz$ around a square, clockwise
*Numeric · 10/10 · tags: complex-line-integral, parametrization, orientation · §14.1*
![](<assignment/Pasted Image.png>)

Calculate the magnitude of
$$\int_C \operatorname{Re}(z^2)\,dz,\quad\text{clockwise around the boundary of the square with vertices } 0,\ i,\ 1+i,\ 1$$
to 3 decimal places.

**Answer:** $1.414$ ✅ (integral $=-1-i$, $|{-1-i}|=\sqrt2$)

### A9.4 — $\oint 1/\bar z\,dz$ on the unit circle
*Numeric · 10/10 · tags: complex-line-integral, conjugate, unit-circle · §14.1*
![](<assignment/Pasted Image (Copy 1).png>)

Integrate $f(z)=1/\bar z$ counterclockwise around the unit circle to 3 decimal places.

**Answer:** $0.000$ ✅ (on $|z|=1$, $1/\bar z=z$, and $\oint z\,dz=0$)

### A9.5 — $\int_C\operatorname{Re}z\,dz$ over the upper unit semicircle
*Numeric · 10/10 · tags: complex-line-integral, parametrization · §14.1*
![](<assignment/Pasted Image (Copy 1).png>)

Find the magnitude of $\int_C \operatorname{Re}(z)\,dz$ where $C$ is shown in the figure, to 3 decimal places.

*Figure:* $C$ is the upper half of the unit circle, traversed counterclockwise from $z=1$ to $z=-1$ (arrow near the top right pointing left/up).

**Answer:** $1.571$ ✅ (integral $=\tfrac{\pi i}{2}$)

### A9.6 — Cauchy's formula for $z^2/(z^2-1)$
*Numeric · 10/10 · tags: cauchy-integral-formula · §14.3*
![](<assignment/Pasted Image (Copy 2).png>)

Find the magnitude of $\oint_C \dfrac{z^2}{z^2-1}\,dz$ by Cauchy's formula, integrating counterclockwise around the circle $|z-1-i|=\pi/2$, to 3 decimal places.

**Answer:** $3.142$ ✅ (only $z=1$ inside; $2\pi i\cdot\frac{z^2}{z+1}\big|_{z=1}=\pi i$)

### A9.7 — $\oint \sin z/(4z^2-8iz)$ over a multiply connected domain
*Numeric · 10/10 · tags: cauchy-integral-formula, multiply-connected, orientation · §14.3*
![](<assignment/Pasted Image (Copy 2).png>)

Find the magnitude of
$$\oint_C \frac{\sin z\,dz}{4z^2-8iz}$$
where $C$ consists of the boundaries of the square with vertices $\pm3,\pm3i$ counterclockwise and $\pm1,\pm i$ clockwise, to 3 decimal places.

*Figure:* two concentric "diamond" squares centered at the origin — the outer with vertices $\pm3,\pm3i$, the inner with vertices $\pm1,\pm i$; a small open circle marks the singular point $2i$, which lies in the annular region between them.

**Answer:** $2.849$ ✅ ($\frac{\sin z}{4z(z-2i)}$; $z=0$ is excluded, $z=2i$ enclosed: $2\pi i\cdot\frac{\sin 2i}{8i}=\frac{\pi i}{4}\sinh 2$)

### A9.8 — $\int (z^2+\bar z^2)\,dz$ along an L-shaped path
*Numeric · 10/10 · tags: complex-line-integral, conjugate, path-dependence · §14.1*
![](<assignment/Pasted Image (Copy 3).png>)

Find the magnitude of the following to 3 decimal places:
$$\int_C (z^2+\bar z^2)\,dz \text{ from } z=0 \text{ horizontally to } z=2, \text{ then vertically upward to } 2+2i.$$

**Answer:** $11.926$ ✅ (integral $=\tfrac{16}{3}+\tfrac{32}{3}i$)

### A9.9 — $\oint \operatorname{Ln}z/(z-2i)^2$
*Numeric · 10/10 · tags: derivatives-of-analytic-functions, cauchy-integral-formula · §14.4*
![](<assignment/Pasted Image (Copy 3).png>)

Evaluate to 3 decimal places:
$$\oint_C \frac{\operatorname{Ln}z\,dz}{(z-2i)^2}\quad\text{counterclockwise around } |z-(1+i)|=\frac{3}{\sqrt2}.$$

**Answer:** $3.142$ ✅ (intended: $2\pi i\,(\operatorname{Ln}z)'|_{2i}=2\pi i/(2i)=\pi$. Caveat: this circle actually encloses $0$ and crosses the branch cut of $\operatorname{Ln}$, so the literal contour integral is $\approx2.641+1.150i$; Canvas's key is the Cauchy-formula value $\pi$. Both values verified with SymPy/mpmath: principal-branch quadrature on the circle gives $2.64091+1.14989i$, which matches $-2\pi i/(a-2i)$ where $a\approx-0.8708$ is where the circle crosses the cut.)

### A9.10 — Does Cauchy's theorem apply to $\oint\coth\tfrac12 z\,dz$?
*Multiple choice · 10/10 · tags: cauchy-integral-theorem, singularities, hyperbolic-functions · §14.2*
![](<assignment/Pasted Image (Copy 4).png>)

Evaluate
$$\oint_C \coth\tfrac12 z\,dz\quad\text{where } C \text{ is the circle } |z-\tfrac12\pi i|=1 \text{ clockwise}.$$
Does Cauchy's theorem apply?

- No because the points $\pm2n\pi i$ at which $\cosh\frac12 z=\pi$ all lie outside the contour of integration, so that Cauchy's theorem does not apply everywhere.
- Yes because the points $\pm2n\pi i$ at which $\cosh\frac12 z=\pi$ all lie outside the contour of integration, so that Cauchy's theorem applies.
- **Yes because the points $\pm4\pi i$ at which $\sinh\frac12 z=0$ all lie outside the contour of integration, so that Cauchy's theorem applies.**
- No because the points $\pm4\pi i$ at which $\sinh\frac12 z=0$ all lie inside the contour of integration, so that Cauchy's theorem does not apply.

**Answer:** Yes — the zeros of $\sinh\frac12 z$ lie outside $C$; integral $=0$ ✅ (zeros at $2n\pi i$; nearest ones $0,2\pi i$ are at distance $\pi/2>1$)

## Quiz #5 (covers Modules 7–8 — complex numbers, analytic functions, elementary functions)

### Q5.1 — Modulus of a quotient
*Numeric · 10/10 · tags: complex-numbers, modulus · §13.1–13.2*
![](<quiz/Pasted Image.png>)

Calculate the magnitude of the number $\dfrac{-1+3i}{2+5i}$ to four decimal places.

**Answer:** $0.5872$ ✅ ($\sqrt{10}/\sqrt{29}$)

### Q5.2 — Solve $\sin z=100$
*Multiple answer · 20/20 · tags: complex-sine, inverse-functions · §13.6*
![](<quiz/Pasted Image.png>)

Find all $z\in\mathbb C$ satisfying $\sin z=100$. Select **all true** statements.

- [ ] There are no true choices.
- [ ] $z=\frac{3\pi}{2}+2\pi n\pm i\,\operatorname{arccosh}(100),\ n\in\mathbb Z$
- [ ] $z=\frac{\pi}{2}+\pi n\pm i\,\operatorname{arccosh}(100),\ n\in\mathbb Z$
- [x] $z=\frac{\pi}{2}+2\pi n- i\,\operatorname{arccosh}(100),\ n\in\mathbb Z$
- [x] $z=\frac{\pi}{2}+2\pi n+ i\,\operatorname{arccosh}(100),\ n\in\mathbb Z$
- [ ] $z=\frac{\pi}{2}+2\pi n\pm i\,\operatorname{arccosh}(-100),\ n\in\mathbb Z$

**Answer:** $z=\frac\pi2+2\pi n\pm i\operatorname{arccosh}100$ ✅ ($\sin x\cosh y=100$, $\cos x\sinh y=0$)

### Q5.3 — Analytic function with $v=xy$
*Multiple answer · 20/20 · tags: cauchy-riemann, harmonic-conjugate, analytic-functions · §13.4*
![](<quiz/Pasted Image (Copy 1).png>)

Find the corresponding analytic function $f(z)=u(x,y)+iv(x,y)$ if $v(x,y)=xy$. *Select all that apply.*

- [ ] $f(z)=\frac12 z^2+iC,\ C\in\mathbb R$
- [ ] None of the choices are correct.
- [x] $f(x,y)=\frac12(x^2-y^2)+ixy+C,\ C\in\mathbb R$
- [x] $f(z)=\frac12 z^2+C,\ C\in\mathbb R$
- [ ] $f(z)=\frac12 \bar z^2+C,\ C\in\mathbb R$
- [ ] $f(z)=-\frac12 z^2+C,\ C\in\mathbb R$

**Answer:** $f=\frac12z^2+C$ (equivalently $\frac12(x^2-y^2)+ixy+C$) ✅

### Q5.4 — Modulus of a power
*Numeric · 10/10 · tags: complex-numbers, polar-form, powers · §13.2*
![](<quiz/Pasted Image (Copy 1).png>)

Find the magnitude of $\left(\frac12+\frac12 i\right)^{10}$ to three decimal places.

**Answer:** $0.031$ ✅ ($(1/\sqrt2)^{10}=1/32$)

### Q5.5 — Conjugating a quotient
*Multiple answer · 10/10 · tags: complex-conjugate, complex-numbers · §13.1*
![](<quiz/Pasted Image (Copy 2).png>)

What happens to the quotient $q=\dfrac{z}{w}$ (where $z,w\in\mathbb C$ and $w\ne0$) when you take the complex conjugates of the numerator and denominator? *Select all that apply.*

- [x] $\left|\dfrac{\bar z}{\bar w}\right|=|\bar q|$
- [ ] $\dfrac{\bar z}{\bar w}=-q$
- [ ] No choice is correct
- [x] $\dfrac{\bar z}{\bar w}=\bar q$
- [ ] $\dfrac{\bar z}{\bar w}=q$

**Answer:** $\bar z/\bar w=\bar q$ and hence equal moduli ✅

### Q5.6 — Making $u=ax^3+bxy$ harmonic
*Multiple answer · 20/20 · tags: harmonic-functions, harmonic-conjugate, laplace-equation · §13.4*
![](<quiz/Pasted Image (Copy 2).png>)

Consider the function $u(x,y)=ax^3+bxy$. Which of the following statements are true after determining $a$ and $b$ to make $u$ harmonic and finding its conjugate $v$? *Select all that apply.*

- [ ] The corresponding analytic function is $f(z)=bz^2$.
- [x] A harmonic conjugate is $v(x,y)=\frac b2(y^2-x^2)$.
- [x] The value of $b$ must be a real number.
- [x] The value of $a$ must be 0 for $u$ to be harmonic.

**Answer:** last three ✅ ($\nabla^2u=6ax=0\Rightarrow a=0$; $f=-\frac{ib}{2}z^2+C$)

### Q5.7 — Principal value $|\operatorname{Ln}(3-4i)|$
*Numeric · 10/10 · tags: complex-logarithm, principal-value · §13.7*
![](<quiz/Pasted Image (Copy 3).png>)

Calculate the magnitude of the principal value of $\operatorname{Ln}(3-4i)$ to 3 decimal places.

**Answer:** $1.857$ ✅ ($\ln5-0.9273i$)
