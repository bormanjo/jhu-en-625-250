---
module: 4
title: Gradient, Divergence and Curl
textbook: Kreyszig Ch. 9 (§9.7–9.9)
sources: [assignment]
---

# Module 4 — Gradient, Divergence and Curl

## Assignment 4

### A4.1 — Magnitude of a gradient
*Numeric · 10/10 · tags: gradient · §9.7*
![](<assignment/Pasted Image.png>)

Calculate $|\nabla f|$ at $x=1,y=1$ for $f(x,y)=9x^2+4y^2$, to 3 decimal places.

**Answer:** $19.6977$ ✅ ($\nabla f=[18,8]$, $\sqrt{388}$)

### A4.2 — Electrostatic force: $y$-component of $\nabla f$
*Numeric · 10/10 · tags: gradient, potential, application · §9.7*
![](<assignment/Pasted Image.png>)

The force in an electrostatic field $f(x,y,z)$ has the direction of the gradient. Find $\nabla f$ and its value at $P$ for $f=(x^2+y^2+z^2)^{-1/2}$, $P:(12,0,16)$. Value of the $y$ component to four decimal places?

**Answer:** $0.0000$ ✅

### A4.3 — Electrostatic force: $x$-component of $\nabla f$
*Numeric · 10/10 · tags: gradient, potential, application · §9.7*
![](<assignment/Pasted Image.png>)

Same $f$ and $P$ as A4.2. Value of the $x$ component to four decimal places?

**Answer:** $-0.0015$ ✅ ($\nabla f=-(x^2+y^2+z^2)^{-3/2}[x,y,z]$; $r=20$)

### A4.4 — Divergence at a point
*Numeric · 10/10 · tags: divergence · §9.8*
![](<assignment/Pasted Image (Copy 1).png>)

Find $\operatorname{div}\mathbf v$ and its value at $P$ to four decimal places: $\mathbf v=[0,\cos xyz,\sin xyz]$, $P:(2,\tfrac12\pi,0)$.

**Answer:** $3.1416$ ✅

### A4.5 — Magnitude of the curl
*Numeric · 10/10 · tags: curl · §9.9*
![](<assignment/Pasted Image (Copy 1).png>)

Find $|\operatorname{curl}\mathbf v|$ at $(0,1,0)$ to 3 decimal places for $\mathbf v=[2y^2,5x,0]$.

**Answer:** $1.000$ ✅ ($\operatorname{curl}\mathbf v=[0,0,5-4y]$)

### A4.6 — Gradient of $\frac{x^2-y^2}{x^2+y^2}$
*Multiple answer · 10/10 · tags: gradient, quotient-rule · §9.7*
![](<assignment/Pasted Image (Copy 1).png>)

$f=\dfrac{x^2-y^2}{x^2+y^2}$. Select all true statements.

- [x] $\operatorname{grad}f=(x^2+y^2)^{-2}[4xy^2,\,-4yx^2]$
- [ ] $|\operatorname{grad}f|$ at $P:(1.3,\sqrt2)=6.2$
- [ ] $|\operatorname{grad}f|$ does not exist.
- [ ] $\operatorname{grad}f=(x^2+y^2)^{-2}[4xy,\,2yx^2]$

**Answer:** first statement ✅

### A4.7 — Gradient direction of $x/(x^2+y^2)$
*Multiple answer · 10/10 · tags: gradient, potential · §9.7*
![](<assignment/Pasted Image (Copy 2).png>)

The force in an electrostatic field $f(x,y,z)$ has the direction of the gradient. For $f=\dfrac{x}{x^2+y^2}$ at $P:(1,1)$, select all true statements.

- [ ] None of the statements are true.
- [ ] The point $P:(1,1)$ is not in the domain.
- [ ] $\nabla f=[0,-1/3]$
- [x] The gradient is pointing in the negative $y$ direction.

**Answer:** points in $-y$ direction ✅ ($\nabla f(1,1)=[0,-\tfrac12]$)

### A4.8 — Directional derivative
*Numeric · 10/10 · tags: directional-derivative, gradient · §9.7*
![](<assignment/Pasted Image (Copy 2).png>)

Find the directional derivative of $f=x^2+y^2+z^2$ at $P:(2,2,-1)$ in the direction of $\mathbf a=[1,1,3]$, to 3 decimal places.

**Answer:** $0.603$ ✅ ($=2/\sqrt{11}$)

### A4.9 — Does $\operatorname{div}\mathbf u=\operatorname{div}\mathbf v$ imply $\mathbf u=\mathbf v$ (+ const)?
*Multiple answer · **5/10** · tags: divergence, conceptual · §9.8*
![](<assignment/Pasted Image (Copy 3).png>)

Does $\operatorname{div}\mathbf u=\operatorname{div}\mathbf v$ imply $\mathbf u=\mathbf v$ or $\mathbf u=\mathbf v+\mathbf k$ ($\mathbf k$ constant)? Select all true statements.

- [x] No. Because $\operatorname{div}\mathbf u$ and $\operatorname{div}\mathbf v$ are sums of component contributions. ✅
- [ ] No. Because $\mathbf u=\mathbf v$ concerns components.
- [ ] Yes. Because we are talking about equal quantities.
- [ ] Yes. Because $\operatorname{div}\mathbf u$ and $\operatorname{div}\mathbf v$ are sums of component contributions.
- [ ] Maybe. It depends on the domain of the field.

**Answer:** ⚠️ Partial credit — one more true statement was missed; most likely "No. Because $\mathbf u=\mathbf v$ concerns components." (equality of vectors is componentwise; equality of divergences is only one scalar condition — e.g. $\mathbf u=[y,x,0]$, $\mathbf v=\mathbf 0$). *(not shown by Canvas; counterexample verified with SymPy: $\operatorname{div}[y,x,0]=0=\operatorname{div}\mathbf 0$, yet $\mathbf u-\mathbf v=[y,x,0]$ is not constant, so the answer is "No".)* Per statement: "No … sums of component contributions" **true**; "No … $\mathbf u=\mathbf v$ concerns components" **true** (inferred; consistent with the 5/10 score for 1 of 2); both "Yes" statements **false**; "Maybe … domain" **false** (the counterexample works on any domain).

### A4.10 — Directional derivative along a vector field
*Numeric · **0/10** · tags: directional-derivative, gradient · §9.7*
![](<assignment/Pasted Image (Copy 3).png>)

$f(x,y,z)=xy-yz$, $\mathbf v=[2y,2z,4x+z]$. Find $D_{\mathbf v}f$ at $P:(1,1,2)$ to 3 decimal places.

Submitted: $-0.535$ ❌

**Answer:** $-1.069$ *(not shown by Canvas; verified with SymPy: $-2\sqrt{14}/7\approx-1.06905$)*. $\nabla f=[y,\,x-z,\,-y]=[1,-1,-1]$; $\mathbf v(P)=[2,4,6]$, $|\mathbf v|=\sqrt{56}$; $D_{\mathbf v}f=-8/\sqrt{56}$.
