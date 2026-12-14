---
module: 5
title: Line Integrals, Double Integrals and Green's Theorem
textbook: Kreyszig Ch. 10 (§10.1–10.5); Quiz #3 covers Modules 3–4 (Ch. 9)
sources: [assignment, quiz]
---

# Module 5 — Line Integrals, Double Integrals and Green's Theorem

## Assignment 5

### A5.1 — Line integral along a parabola
*Numeric · 10/10 · tags: line-integral · §10.1*
![](<assignment/Pasted Image.png>)

Calculate $\displaystyle\int_C \mathbf F(\mathbf r)\cdot d\mathbf r$ for $\mathbf F=[y^2,-x^2]$, $C: y=4x^2$ from $(0,0)$ to $(1,4)$, to 3 decimal places.

**Answer:** $1.200$ ✅ ($\mathbf r=[t,4t^2]$: $\int_0^1(16t^4-8t^3)\,dt=\tfrac{16}{5}-2$)

### A5.2 — Line integral around a closed polygon
*Numeric · 10/10 · tags: line-integral · §10.1*
![](<assignment/Pasted Image.png>)

Calculate $\displaystyle\oint_C \mathbf F(\mathbf r)\cdot d\mathbf r$ for $\mathbf F=[x,-z,2y]$ from $(0,0,0)$ straight to $(1,1,0)$, then to $(1,1,1)$, back to $(0,0,0)$, to 3 decimal places.

**Answer:** $1.500$ ✅

### A5.3 — Path-independent integral (exact differential)
*Numeric · 10/10 · tags: path-independence, exact-differential, potential · §10.2*
![](<assignment/Pasted Image.png>)

Evaluate
$$\int_{(4,0)}^{(6,1)} e^{4y}\,(2x\,dx+4x^2\,dy)$$
to 2 decimal places.

**Answer:** $1{,}949.53$ ✅ (potential $f=x^2e^{4y}$; $36e^4-16$)

### A5.4 — Path-independent integral in space
*Numeric · 10/10 · tags: path-independence, exact-differential, potential · §10.2*
![](<assignment/Pasted Image (Copy 1).png>)

Evaluate
$$\int_{(5,3,\pi)}^{(3,\pi,3)} \left(\cos yz\,dx - xz\sin yz\,dy - xy\sin yz\,dz\right)$$
to 2 decimal places.

**Answer:** $2.00$ ✅ (potential $f=x\cos yz$; $3\cos3\pi-5\cos3\pi$)

### A5.5 — Iterated double integral
*Numeric · 10/10 · tags: double-integral · §10.3*
![](<assignment/Pasted Image (Copy 1).png>)

Integrate
$$\int_0^2\int_x^{2x}(x+y)^2\,dy\,dx$$
to 3 decimal places.

**Answer:** $25.333$ ✅ ($=76/3$)

### A5.6 — Volume of a first-octant region
*Numeric · 10/10 · tags: double-integral, volume · §10.3*
![](<assignment/Pasted Image (Copy 1).png>)

Find the volume of the first octant region bounded by the coordinate planes and the surfaces $y=1-x^2,\ z=1-x^2$, to 3 decimal places.

**Answer:** $0.533$ ✅ ($\int_0^1(1-x^2)^2\,dx=8/15$)

### A5.7 — Normal derivative integral via Green's theorem
*Numeric · 10/10 · tags: greens-theorem, normal-derivative, laplacian · §10.4*
![](<assignment/Pasted Image (Copy 2).png>)

Find the value of $\displaystyle\oint_C \frac{\partial w}{\partial n}\,ds$ taken counterclockwise over the boundary $C$ of the region $R$, to 3 decimal places, for
$$w=x^2y+xy^2,\qquad R: x^2+y^2\le1,\ x\ge0,\ y\ge0.$$

**Answer:** $1.333$ ✅ ($=\iint_R\nabla^2w\,dA=\iint_R(2x+2y)\,dA=4/3$)

### A5.8 — Representations of a plane
*Multiple answer · 10/10 · tags: surface-representation, parametrization, normal-vector · §10.5*
![](<assignment/Pasted Image (Copy 2).png>)

Given the plane $4x+3y+2z=12$, select all statements that are true.

- [x] The plane can be represented by $\mathbf N\cdot[x,y,z]=c$.
- [x] $[2,1.5,1]$ is a normal vector.
- [x] $\mathbf r(u,v)=[u,\,v,\,6-2u-1.5v]$
- [x] $[4,3,2]$ is a normal vector.

**Answer:** all four ✅

### A5.9 — Moment of inertia $I_y$ of a trapezoid
*Multiple choice · 10/10 · tags: double-integral, moment-of-inertia, application · §10.3*
![](<assignment/Pasted Image (Copy 3).png>)

Which term represents the $I_y$ moment of inertia of a mass of density $f(x,y)=1$ in the region $R$?

Figure: a symmetric trapezoid (shaded) in the $xy$-plane with base on the $x$-axis from $-a/2$ to $a/2$ and top edge at height $y=h$ from $-b/2$ to $b/2$ ($b<a$); slanted sides join $(\mp a/2,0)$ to $(\mp b/2,h)$.

- $\dfrac{h^2(a^4-b^4)}{14(a-b)}$
- $\dfrac{h(a^4-b^4)}{96(ab)}$
- $\dfrac{h(a^2+b^2)}{(a-b)}$
- **$\dfrac{h(a^4-b^4)}{48(a-b)}$**

**Answer:** $\dfrac{h(a^4-b^4)}{48(a-b)}$ ✅ ($I_y=\iint_R x^2\,dA$)

### A5.10 — Normal vector of an elliptic cone
*Multiple choice · 10/10 · tags: surface-representation, normal-vector, cone · §10.5*
![](<assignment/Pasted Image (Copy 3).png>)

Which is a normal vector for the elliptic cone $z=\sqrt{x^2+4y^2}$?

- $[2u\cos v,\ u\sin v,\ 2u]$
- $[u\cos v,\ -2u\sin v,\ u]$
- $[-2v\cos u,\ -4\sin v,\ 2u]$
- **$[-2u\cos v,\ -4u\sin v,\ 2u]$**

**Answer:** $[-2u\cos v,-4u\sin v,2u]$ ✅ ($\mathbf r=[u\cos v,\tfrac12u\sin v,u]$, $\mathbf r_u\times\mathbf r_v\propto$ this)

## Quiz #3 (covers Modules 3–4 — vector calculus: curves, grad/div/curl)

### Q3.1 — Torque on a wrench
*Multiple choice · 10/10 · tags: cross-product, torque, application · §9.3*
![](<quiz/Pasted Image.png>)

In this moment of force problem, a bolt is tightened using a 0.25 m long wrench. A force of 40 N is applied at the end of the wrench at an angle of 75° to its length, as shown in the figure. Determine the magnitude of the torque produced about the center of the bolt.

Figure: a wrench drawn diagonally (handle labeled "25 m" — evidently 0.25 m), with a 40 N force arrow at the handle end making a 75° angle with the dashed extension of the handle.

- 8.66 N·m
- 9.25 N·m
- 10.0 N·m
- 9.96 N·m
- **None of the choices are correct**

**Answer:** None of the choices are correct ✅ ($|\boldsymbol\tau|=0.25\cdot40\sin75°\approx9.659$ N·m)

### Q3.2 — Gradient vector field
*Multiple choice · 6/6 · tags: gradient · §9.7*
![](<quiz/Pasted Image (Copy 1).png>)

Find the gradient vector field of $f(x,y)=x^2y-y^3$.

- **$\nabla f(x,y)=\langle 2xy,\ x^2-3y^2\rangle$**
- $\nabla f(x,y)=\langle 2x,\ x^2-3y^2\rangle$
- $\nabla f(x,y)=\langle 2x,\ x^2+3y^2\rangle$
- $\nabla f(x,y)=\langle y^2,\ 2x-3y^2\rangle$
- None of the choices are correct

**Answer:** $\langle 2xy,\ x^2-3y^2\rangle$ ✅

### Q3.3 — Sketching a parametric curve
*Multiple answer · 15/15 · tags: parametric-curve, eliminating-parameter · §9.5*
![](<quiz/Pasted Image (Copy 1).png>)

Sketch the curve defined by the below parametric equations for integer values of $t$ in the interval $[-2,4]$:
$$x=t^2-2t,\qquad y=t+1.$$

- [x] When $t=0$, the point on the curve is $(0,1)$.
- [ ] The curve is a straight line for all values of $t$.
- [x] The curve traced by $x=t^2-2t,\ y=t+1$ is a parabola in the $xy$-plane.
- [x] Eliminating the parameter gives $x=(y-1)^2-2(y-1)$, confirming it is quadratic in $y$.
- [ ] For $t=2$, the corresponding point on the curve is $(2,3)$.
- [ ] For integer $t\in[-2,4]$, the curve passes through the points $(4,-1),(3,0),(0,1),(-1,2),(0,3),(3,\ldots$ *(cut off in screenshot)*

**Answer:** first, third, fourth ✅

### Q3.4 — Parametric line through two points
*Multiple answer · 15/15 · tags: parametric-line, direction-vector · §9.5*
![](<quiz/Pasted Image (Copy 2).png>)

Find a parametric representation of a straight line that passes through the points $(1,0,0)$ and $(5,7,6)$.

- [ ] The line lies entirely in the $xy$-plane.
- [ ] The line passes through the point $(0,0,0)$.
- [ ] When $t=1$, the line passes through the point $(2,7,6)$.
- [ ] A parametric representation of the line is $x=1+4t,\ y=7t,\ z=t$.
- [x] The direction vector of the line is $(4,7,6)$.

**Answer:** direction vector $(4,7,6)$ ✅

### Q3.5 — Curl of $[2y^2,5x,0]$
*Multiple answer · **9/12** · tags: curl · §9.9*
![](<quiz/Pasted Image (Copy 2).png>)

Find the curl of $\mathbf v$ for the vector given below with respect to the right-handed Cartesian coordinate system: $\mathbf v=[2y^2,5x,0]$.

- [x] The $z$ component of the curl depends linearly on $y$. ✅
- [ ] The curl is the constant vector $(0,0,5)$.
- [ ] The curl vector lies entirely in the $xy$-plane.
- [x] The $x$ and $y$ components of the curl are both zero. ✅
- [x] The curl of $\mathbf v=(2y^2,5x,0)$ is $(0,0,4-5y)$. ❌ (selected, incorrect)

**Answer:** ⚠️ Only the first and fourth statements are true; Canvas marked the last selection incorrect. $\operatorname{curl}\mathbf v=\left[0,0,\ \partial_x(5x)-\partial_y(2y^2)\right]=[0,0,5-4y]$, not $(0,0,4-5y)$. (Same field as A4.5.) *(not shown by Canvas; verified with SymPy: curl $=[0,0,5-4y]$ → statements 1, 4 true; 2, 3, 5 false.)*

### Q3.6 — Directional derivative
*Multiple choice · 8/8 · tags: directional-derivative, gradient · §9.7*
![](<quiz/Pasted Image (Copy 3).png>)

Let $f(x,y,z)=x^2+2y^2+3z^2$. What is the directional derivative of $f$ at $(1,1,1)$ in the direction of the unit vector $u=\frac{1}{\sqrt3}(1,1,1)$?

- $\dfrac{6}{\sqrt3}$
- $12$
- $\dfrac{2}{\sqrt3}$
- **$\dfrac{12}{\sqrt3}$**

**Answer:** $12/\sqrt3$ ✅ ($\nabla f(1,1,1)=[2,4,6]$)

### Q3.7 — Gradient and level surfaces
*Multiple choice · 8/8 · tags: gradient, level-surface, normal-vector · §9.7*
![](<quiz/Pasted Image (Copy 3).png>)

For a differentiable scalar function $f(x,y,z)$, the gradient $\nabla f$ at a point on the surface $f(x,y,z)=c$ is:

- Always zero
- Tangent to the surface
- **Normal to the surface**
- Parallel to the coordinate axes

**Answer:** Normal to the surface ✅

### Q3.8 — Divergence and incompressibility
*Multiple choice · 8/8 · tags: divergence, incompressible-flow · §9.8*
![](<quiz/Pasted Image (Copy 4).png>)

Let $\mathbf v(x,y,z)=[x,y,-2z]$. What is $\nabla\cdot\mathbf v$, and what does it imply?

- 0; flow is compressible
- **0; flow is incompressible**
- −2; flow is incompressible
- 2; flow is compressible

**Answer:** 0; incompressible ✅

### Q3.9 — Vector identities
*Multiple answer · 10/10 · tags: curl, divergence, vector-identities · §9.9*
![](<quiz/Pasted Image (Copy 4).png>)

Which of the following identities is **always true**, assuming sufficient differentiability? Select all that are true.

- [x] $\nabla\times(\nabla f)=0$
- [ ] $\nabla\cdot(\nabla\times\mathbf v)=1$
- [ ] $\nabla\cdot(\nabla f)=0$
- [ ] $\nabla\times(\nabla\cdot\mathbf v)=0$

**Answer:** $\nabla\times(\nabla f)=0$ ✅

### Q3.10 — Curl of a rotation field
*Multiple choice · 8/8 · tags: curl, rotation · §9.9*
![](<quiz/Pasted Image (Copy 4).png>)

Let $\mathbf v(x,y,z)=[-y,x,0]$. Compute $\nabla\times\mathbf v$.

- $[1,0,0]$
- $[0,1,0]$
- **$[0,0,2]$**
- $[0,0,1]$

**Answer:** $[0,0,2]$ ✅
