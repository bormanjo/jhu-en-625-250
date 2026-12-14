---
module: 12
title: Residue Integration
textbook: Kreyszig Ch. 16 (§16.3–16.4)
sources: [assignment]
---

# Module 12 — Residue Integration

## Assignment 12

### A12.1 — Residue of $z^4/(z^2-iz+2)$ at $z=-i$
*Numeric · 10/10 · tags: residues, simple-pole · §16.3*
![](<assignment/Pasted Image.png>)

Find the magnitude to 3 decimal places of the residue corresponding to the singularity at the simple pole $z=-i$ for
$$\frac{z^4}{z^2-iz+2}$$

**Answer:** $0.333$ ✅ ($z^2-iz+2=(z-2i)(z+i)$; $\operatorname{Res}=\frac{(-i)^4}{-3i}=\frac{i}{3}$)

### A12.2 — Residue of $e^{1/(1-z)}$ at $z=1$
*Numeric · 10/10 · tags: residues, laurent-series, essential-singularity · §16.3*
![](<assignment/Pasted Image.png>)

Find the magnitude to 3 decimal places of the residue corresponding to the singularity at the simple pole $z=1$ for
$$e^{1/(1-z)}$$

**Answer:** $1.000$ ✅ ($e^{-1/(z-1)}=1-\frac1{z-1}+\cdots$, residue $-1$; note $z=1$ is actually an essential singularity, not a simple pole; verified with SymPy: series of $e^{-1/w}$ in $1/w$ has coefficient $-1$ on $w^{-1}$, $|\operatorname{Res}|=1$)

### A12.3 — Sum of the simple poles inside $|z-2-i|=3.2$
*Numeric · 10/10 · tags: residue-theorem, poles · §16.3*
![](<assignment/Pasted Image.png>)

Calculate the sum of the simple poles to 3 decimal places for
$$\oint_C\frac{z-23}{z^2-4z-5}\,dz,\qquad C:|z-2-i|=3.2$$

**Answer:** $4.000$ ✅ (poles $5$ and $-1$, both at distance $\sqrt{10}\approx3.162<3.2$)

### A12.4 — Sum of the residues inside $|z-2-i|=3.2$
*Numeric · 10/10 · tags: residue-theorem, residues · §16.3*
![](<assignment/Pasted Image (Copy 1).png>)

What is the sum of the residues to 3 decimal places for
$$\oint_C\frac{z-23}{z^2-4z-5}\,dz,\qquad C:|z-2-i|=3.2$$

**Answer:** $1.000$ ✅ ($\operatorname{Res}_{5}=-3$, $\operatorname{Res}_{-1}=4$)

### A12.5 — Evaluate $\frac1i\oint\frac{z-23}{z^2-4z-5}dz$
*Numeric · 10/10 · tags: residue-theorem · §16.3*
![](<assignment/Pasted Image (Copy 1).png>)

Evaluate
$$\frac1i\oint_C\frac{z-23}{z^2-4z-5}\,dz,\qquad C:|z-2-i|=3.2$$
to 3 decimal places.

**Answer:** $6.283$ ✅ ($\frac1i\cdot2\pi i\cdot1=2\pi$)

### A12.6 — $\oint dz/(z^2+1)^3$ on $|z-i|=3$
*Numeric · 10/10 · tags: residue-theorem, higher-order-poles · §16.3*
![](<assignment/Pasted Image (Copy 1).png>)

Evaluate
$$\oint_C\frac{dz}{(z^2+1)^3},\qquad C:|z-i|=3$$
to 3 decimal places.

**Answer:** $0.000$ ✅ (both poles $\pm i$ inside; residues $\mp\frac{3i}{16}$ cancel)

### A12.7 — $\int_{-\infty}^\infty dx/(x^2-2x+5)^2$
*Numeric · 10/10 · tags: residue-integration, improper-integrals, rational-functions · §16.4*
![](<assignment/Pasted Image (Copy 2).png>)

Evaluate
$$\int_{-\infty}^{\infty}\frac{dx}{(x^2-2x+5)^2}$$
to 3 decimal places.

**Answer:** $0.196$ ✅ ($(x-1)^2+4$; $\frac{\pi}{2\cdot2^3}=\frac\pi{16}$)

### A12.8 — $\int_{-\infty}^\infty \frac{x}{8-x^3}dx$
*Numeric · 10/10 · tags: residue-integration, principal-value, pole-on-real-axis · §16.4*
![](<assignment/Pasted Image (Copy 2).png>)

Evaluate
$$\int_{-\infty}^{\infty}\frac{x}{8-x^3}\,dx$$
to 3 decimal places.

**Answer:** $-0.907$ ✅ (principal value $=-\frac{\pi}{2\sqrt3}$; simple pole at $x=2$ on the axis, pole $-1+\sqrt3 i$ in the upper half-plane)

### A12.9 — PV of $\int dx/(x^4+3x^2-4)$
*Numeric · 10/10 · tags: principal-value, residue-integration, pole-on-real-axis · §16.4*
![](<assignment/Pasted Image (Copy 2).png>)

Find the Cauchy principal value of
$$\int_{-\infty}^{\infty}\frac{dx}{(x^4+3x^2-4)}$$
to 3 decimal places.

**Answer:** $-0.314$ ✅ ($\frac15\left[\frac1{x^2-1}-\frac1{x^2+4}\right]$; $\mathrm{PV}=\frac15(0-\frac\pi2)=-\frac\pi{10}$)

### A12.10 — PV of $\int x^2/(x^4-1)\,dx$
*Numeric · 10/10 · tags: principal-value, residue-integration, pole-on-real-axis · §16.4*
![](<assignment/Pasted Image (Copy 3).png>)

Find the Cauchy principal value of
$$\int_{-\infty}^{\infty}\frac{x^2}{x^4-1}\,dx$$
to 3 decimal places.

**Answer:** $1.571$ ✅ ($\frac12\left[\frac1{x^2+1}+\frac1{x^2-1}\right]$; $\mathrm{PV}=\frac\pi2$)
