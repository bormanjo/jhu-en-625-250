---
module: 7
title: Complex Numbers and Analytic Functions
textbook: Kreyszig Ch. 13 (§13.1–13.4)
sources: [assignment]
---

# Module 7 — Complex Numbers and Analytic Functions

## Assignment 7

### A7.1 — Real part of $1/z_2^2$
*Numeric · 10/10 · tags: complex-arithmetic, complex-division · §13.1*
![](<assignment/Pasted Image.png>)

Let $z_1=-2+11i,\ z_2=2-i$. Find $\operatorname{Re}\left(\dfrac{1}{z_2^2}\right)$ to 3 decimal places.

**Answer:** $0.120$ ✅ ($z_2^2=3-4i$, $1/z_2^2=(3+4i)/25$)

### A7.2 — $-1/\operatorname{Re}(z_2^2)$
*Numeric · 10/10 · tags: complex-arithmetic · §13.1*
![](<assignment/Pasted Image.png>)

Let $z_1=-2+11i,\ z_2=2-i$. Find $\dfrac{-1}{\operatorname{Re}(z_2^2)}$ to 3 decimal places.

**Answer:** $-0.333$ ✅ ($\operatorname{Re}(z_2^2)=3$)

### A7.3 — Polar form of a quotient
*Multiple choice · 10/10 · tags: polar-form, complex-division · §13.2*
![](<assignment/Pasted Image.png>)

Which of the following represent $\dfrac{\sqrt3-10i}{-\frac12\sqrt3+5i}$ in polar form?

- None of these answers are correct.
- $2(\cos3\pi-i\sin3\pi)$
- $-2(\cos3\pi+i\sin3\pi)$
- $2(\cos\pi-i\sin\pi)$
- **$2(\cos\pi+i\sin\pi)$**

**Answer:** $2(\cos\pi+i\sin\pi)$ ✅ (the quotient is $-2$)

### A7.4 — Graph of the cube roots of $3+4i$
*Multiple choice · 10/10 · tags: roots, polar-form, de-moivre · §13.2*
![](<assignment/Pasted Image (Copy 1).png>)

Which graph is $\sqrt[3]{3+4i}$ where the radius is normalized as $\dfrac{r}{\sqrt[3]{5}}$?

Each choice is a plot of the unit circle in the complex plane with three red points (the roots) joined to the origin by blue segments and to each other by a dashed magenta triangle.

- Graph 1: roots near $(0.2,\,1.0)$, $(-1.0,\,-0.3)$, $(0.75,\,-0.65)$.
- **Graph 2: roots near $(0.95,\,0.30)$, $(-0.74,\,0.67)$, $(-0.21,\,-0.98)$.**
- Graph 3: (cut off in screenshot).

**Answer:** Graph 2 ✅ (roots at angles $\tfrac13\arctan\tfrac43+\tfrac{2k\pi}{3}\approx17.7°,137.7°,257.7°$)

### A7.5 — Sum of moduli of the roots of a complex quadratic
*Numeric · 10/10 · tags: quadratic-equation, modulus · §13.2*
![](<assignment/Pasted Image (Copy 2).png>)

Find the sum of the modulus of the solutions to the following complex equation to 3 decimal places:
$$z^2-(6-2i)z+17-6i=0$$

**Answer:** $8.606$ ✅ (roots $3+2i$, $3-4i$: $\sqrt{13}+5$)

### A7.6 — Function values: real part
*Numeric · 10/10 · tags: complex-function, function-values · §13.3*
![](<assignment/Pasted Image (Copy 2).png>)

**Function Values.** Find $\operatorname{Re}f$ and the value at $4-3i$ for $5z^2-12z+3+2i$.

**Answer:** $-10$ ✅ ($f(4-3i)=-10-82i$)

### A7.7 — Function values: imaginary part
*Numeric · 10/10 · tags: complex-function, function-values · §13.3*
![](<assignment/Pasted Image (Copy 2).png>)

**Function Values.** Find $\operatorname{Im}f$ and the value at $4-3i$ for $5z^2-12z+3+2i$.

**Answer:** $-82$ ✅

### A7.8 — Derivative of $(iz^3+3z^2)^3$
*Numeric · 10/10 · tags: complex-derivative, chain-rule · §13.3*
![](<assignment/Pasted Image (Copy 2).png>)

**Differentiation.** Find the value of the derivative of $f(z)=(iz^3+3z^2)^3$ and evaluate $f'(2i)$.

**Answer:** $0$ ✅ ($f'=3(iz^3+3z^2)^2(3iz^2+6z)$ and $3i(2i)^2+6(2i)=-12i+12i=0$)

### A7.9 — Which functions are analytic?
*Multiple answer · 10/10 · tags: analytic-functions, cauchy-riemann · §13.4*
![](<assignment/Pasted Image (Copy 3).png>)

Choose all functions that are analytic.

- [x] $f(z)=\ln|z|+i\operatorname{Arg}z,\ z\ne0$
- [x] $f(z)=\dfrac{1}{z-z^5},\ z\ne0,\pm1,\pm i$
- [ ] $f(z)=e^x(\cos y-i\sin y)$
- [ ] $f(z)=iz\bar z$

**Answer:** first two ✅

### A7.10 — Analytic function with harmonic $v=xy$
*Multiple answer · 10/10 · tags: harmonic-functions, harmonic-conjugate, cauchy-riemann · §13.4*
![](<assignment/Pasted Image (Copy 3).png>)

Which is the corresponding function $f(z)=u(x,y)+iv(x,y)$ for the harmonic function $v=xy$?

- [x] $\tfrac12z^2+c$
- [ ] $\tfrac12z^2+2z+c$
- [ ] $-\dfrac{3z}{2}+c$
- [ ] $\tfrac13z^3+\tfrac13z^2-5z+c$

**Answer:** $\tfrac12z^2+c$ ✅
