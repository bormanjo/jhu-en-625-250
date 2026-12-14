---
module: 6
title: Surface Integrals, Divergence Theorem and Stokes's Theorem
textbook: Kreyszig Ch. 10 (§10.6–10.9); Quiz #4 covers Module 5 (§10.1–10.5)
sources: [assignment, quiz]
---

# Module 6 — Surface Integrals, Divergence Theorem and Stokes's Theorem

## Assignment 6

### A6.1 — Flux through a triangular plane portion
*Numeric · 10/10 · tags: surface-integral, flux · §10.6*
![](<assignment/Pasted Image.png>)

Evaluate the flux integral $\displaystyle\int_S \mathbf F\cdot\mathbf n\,dA$ in the region
$$\mathbf F=[e^y,e^x,1],\qquad S: x+y+z=1,\ x\ge0,\ y\ge0,\ z\ge0$$
to three decimal places.

Figure: 3D plot of the triangular portion of the plane $x+y+z=1$ in the first octant (orange surface in a unit box).

**Answer:** $1.937$ ✅ ($\mathbf r=[u,v,1-u-v]$, $\mathbf N=[1,1,1]$: $\iint(e^v+e^u+1)\,du\,dv=2(e-2)+\tfrac12$)

### A6.2 — Moment of inertia of a cylindrical lamina
*Numeric · 10/10 · tags: surface-integral, moment-of-inertia, application · §10.6*
![](<assignment/Pasted Image.png>)

Find the moment of inertia of a lamina $S$ of density 1 about an axis $B$, where
$$S: x^2+y^2=1,\ 0\le z\le1,\qquad B:\ \text{the line } z=1/2 \text{ in the } xz\text{-plane}$$
to 3 decimal places.

**Answer:** $3.665$ ✅ ($I_B=\iint_S\left[y^2+(z-\tfrac12)^2\right]dA=\pi+\tfrac{\pi}{6}=\tfrac{7\pi}{6}$)

### A6.3 — Total mass with density $xyz$ in a box
*Multiple choice · 10/10 · tags: triple-integral, mass · §10.7*
![](<assignment/Pasted Image (Copy 1).png>)

Which statement is true about the total mass of a mass distribution of density $\sigma$ in a region $T$ in space?
$$\sigma=xyz,\qquad T: 0\le x\le a,\ 0\le y\le b,\ 0\le z\le c$$

- **$\tfrac18a^2b^2c^2$**
- None of the answers are correct.
- $2a^25b^2c$
- $a+2bc$
- $\tfrac25a^2bc$

**Answer:** $\tfrac18a^2b^2c^2$ ✅

### A6.4 — Total mass in a cylinder
*Numeric · 10/10 · tags: triple-integral, mass, cylindrical-coordinates · §10.7*
![](<assignment/Pasted Image (Copy 1).png>)

Find the total mass of a mass distribution of density $\sigma$ in a region $T$ in space to one decimal place.
$$\sigma=x^2y^2z^2,\qquad T: x^2+z^2\le16,\ |y|\le4$$

**Answer:** $22{,}876.380$ ✅ ($=\tfrac{2\cdot4^3}{3}\cdot\tfrac{\pi\,4^6}{24}=\tfrac{65536\pi}{9}$)

### A6.5 — Cone: integrating the volume element over $r$
*Multiple choice · 10/10 · tags: divergence-theorem, cylindrical-coordinates, cone · §10.7*
![](<assignment/Pasted Image (Copy 1).png>)

Given $\mathbf F=[xy,yz,zx]$, $S: x^2+y^2\le4z^2,\ 0\le z\le2$. Which statement represents the integration of the volume element $r\,dr\,du\,dv$ over $r$ from 0 to $2u$?

- $2u+u^3(\cos2v+\sin2v)$
- **$2u^3+\tfrac83u^3(\cos v+\sin v)$**
- $2u^3+\tfrac{14}{5}u^2+1$

**Answer:** $2u^3+\tfrac83u^3(\cos v+\sin v)$ ✅ ($\operatorname{div}\mathbf F=y+z+x$ with $x=r\cos v$, $y=r\sin v$, $z=u$)

### A6.6 — Parametrization of the cone
*Multiple choice · 10/10 · tags: parametrization, cone · §10.5, §10.7*
![](<assignment/Pasted Image (Copy 2).png>)

Given $\mathbf F=[xy,yz,zx]$, $S: x^2+y^2\le4z^2,\ 0\le z\le2$. Which statement represents a proper parameterization of the cone $S$?

- $[r,\ r\sin u,\ \cos u]$
- $[r\cos v,\ v,\ r\sin u]$
- $[r\cos v,\ r\sin v,\ \sin u]$
- **$[r\cos v,\ r\sin v,\ u]$**
- None of these statements represent a proper parameterization.

**Answer:** $[r\cos v,r\sin v,u]$ ✅ (with $0\le r\le2u$)

### A6.7 — Flux by the divergence theorem (cone)
*Numeric · 10/10 · tags: divergence-theorem, flux · §10.7*
![](<assignment/Pasted Image (Copy 2).png>)

Evaluate the surface integral $\displaystyle\iint_S\mathbf F\cdot\mathbf n\,dA$ by the Divergence Theorem to 3 decimal places given
$$\mathbf F=[xy,yz,zx],\qquad S: x^2+y^2\le4z^2,\ 0\le z\le2.$$

**Answer:** $50.265$ ✅ ($\int_0^2\int_0^{2\pi}\left[2u^3+\tfrac83u^3(\cos v+\sin v)\right]dv\,du=16\pi$)

### A6.8 — Stokes's theorem on a half-cylinder
*Numeric · 10/10 · tags: stokes-theorem, curl, line-integral · §10.9*
![](<assignment/Pasted Image (Copy 2).png>)

Calculate to 2 decimal places the line integral by Stokes's theorem for
$$\mathbf F=[-y,\ 2z,\ 0],\qquad C: y^2+z^2=4,\ z\ge0,\ 0\le x\le1.$$

**Answer:** $4.00$ ✅

### A6.9 — Normal vector of a cylinder
*Multiple choice · 10/10 · tags: normal-vector, cylinder, parametrization · §10.5, §10.9*
![](<assignment/Pasted Image (Copy 3).png>)

Given $\mathbf F=[0,\cos x,0]$, $C: y^2+z^2=4,\ y\ge0,\ z\ge0,\ 0\le x\le\pi$, which of the following is a normal vector of cylinder $C$?

- **$[0,\ 2\cos u,\ 2\sin u]$**
- $[0,\ \cos u,\ 0]$
- $[2\cos u,\ u,\ 2\sin u]$
- $[v,\ 2\cos 2u,\ 2\sin 2u]$
- None of the statements are normal to the cylinder.

**Answer:** $[0,2\cos u,2\sin u]$ ✅

### A6.10 — Stokes's theorem on a quarter-cylinder
*Numeric · 10/10 · tags: stokes-theorem, curl, line-integral · §10.9*
![](<assignment/Pasted Image (Copy 3).png>)

Calculate to 2 decimal places the line integral by Stokes's theorem for
$$\mathbf F=[0,\ \cos x,\ 0],\qquad C: y^2+z^2=4,\ y\ge0,\ z\ge0,\ 0\le x\le\pi.$$

**Answer:** $-4.00$ ✅

## Quiz #4 (covers Module 5 — line integrals, double integrals, Green's theorem)

### Q4.1 — Path-independent integral
*Numeric · 10/10 · tags: path-independence, exact-differential, potential · §10.2*
![](<quiz/Pasted Image.png>)

Evaluate the path independent integral. Show all the details of your work.
$$\int_{(4,0)}^{(6,1)} e^{4y}\,(2x\,dx+4x^2\,dy)$$

**Answer:** $1{,}949.533$ ✅ (same as A5.3; $f=x^2e^{4y}$, $36e^4-16$)

### Q4.2 — Work around a circle via Green's theorem
*Multiple answer · 25/25 · tags: greens-theorem, work, line-integral · §10.4*
![](<quiz/Pasted Image.png>)

While subject to the force $\mathbf F(x,y)=y^3\,\hat{\mathbf i}+(x^3+3xy^2)\,\hat{\mathbf j}$, a particle travels counterclockwise once around the circle of radius 3. Use Green's Theorem to find the work done by $\mathbf F$.

- [ ] The work done around the circle of radius 3 is $W=\dfrac{1324\pi}{4}$.
- [x] For $P=y^3,\ Q=x^3+3xy^2$, we have $\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}=3x^2$.
- [x] By Green's Theorem, $W=\displaystyle\iint_{x^2+y^2\le9}\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$.
- [ ] The work is zero because the field is conservative on $\mathbb R^2$.

**Answer:** second and third ✅ ($W=\iint3x^2\,dA=\tfrac{243\pi}{4}$)

### Q4.3 — Green's theorem with polar coordinates
*Numeric · 10/10 · tags: greens-theorem, polar-coordinates · §10.4*
![](<quiz/Pasted Image.png>)

Evaluate $\displaystyle\int_C\left(3y-e^{\sin(x)}\right)dx+\left(7x+\sqrt{y^4+1}\right)dy$, where $C$ is the circle $x^2+y^2=9$. *Hint: Change to polar coordinates after applying Green's Theorem. You must show all work.*

**Answer:** $113.097$ ✅ ($\iint(7-3)\,dA=4\cdot9\pi=36\pi$)

### Q4.4 — $\iint_D xy\,dA$ between a line and a parabola
*Multiple answer · 30/30 · tags: double-integral, region-of-integration · §10.3*
![](<quiz/Pasted Image (Copy 1).png>)

Evaluate $\displaystyle\iint_D xy\,dA$, where $D$ is the region bounded by the line $y=x-1$ and the parabola $y^2=2x+6$. *Hint: Draw a picture and evaluate your integral from left to right.*

- [x] The line $x=y+1$ lies to the right of the parabola $x=\frac{y^2-6}{2}$ for $y\in[-2,4]$.
- [ ] $\displaystyle\iint_D xy\,dA=0$ by symmetry of $D$ about the $x$- or $y$-axis.
- [x] The curves intersect at $(-1,-2)$ and $(5,4)$.
- [x] The region $D$ can be written as $\left\{(x,y): -2\le y\le4,\ \frac{y^2-6}{2}\le x\le y+1\right\}$.
- [ ] $\displaystyle\iint_D xy\,dA=\int_{-2}^{4}\int_{(y^2-6)/2}^{y+1}xy\,dx\,dy=26.$

**Answer:** first, third, fourth ✅ (the integral actually equals 36)

### Q4.5 — Scalar line integral over a piecewise curve
*Multiple answer · 25/25 · tags: line-integral, arc-length · §10.1*
![](<quiz/Pasted Image (Copy 1).png>)

Evaluate $\displaystyle\int_C 2x\,ds$ where $C$ consists of the arc $C_1$ of the parabola $y=x^2$ from $(0,0)$ to $(1,1)$ followed by the vertical line segment $C_2$ from $(1,1)$ to $(1,2)$. *Hint: Draw a picture!*

- [x] $\displaystyle\int_C 2x\,ds=\frac{11+5\sqrt5}{6}$.
- [x] On $C_1: y=x^2,\ 0\le x\le1$, $ds=\sqrt{1+(2x)^2}\,dx$, $\displaystyle\int_{C_1}2x\,ds=\int_0^1 2x\sqrt{1+4x^2}\,dx=\tfrac16(5\sqrt5-1)$ *(end cut off in screenshot)*
- [ ] $\displaystyle\int_{C_2}2x\,ds=1$, since $x=1$ and the vertical length is 1.
- [x] On $C_2: x\equiv1,\ 1\le y\le2$, $ds=dy$, $\displaystyle\int_{C_2}2x\,ds=\int_1^2 2\,dy=2$.
- [ ] On $C_1$, $ds=\sqrt{1+x^2}\,dx$, so $\displaystyle\int_{C_1}2x\,ds=\int_0^1 2x\sqrt{1+x^2}\,dx$.

**Answer:** first, second, fourth ✅
