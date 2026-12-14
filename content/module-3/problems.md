---
module: 3
title: Vector Differential Calculus
textbook: Kreyszig Ch. 9 (§9.1–9.5); Quiz #2 covers Module 2 (Ch. 8)
sources: [assignment, quiz]
---

# Module 3 — Vector Differential Calculus

## Assignment 3

### A3.1 — Vector from two points, norm, unit vector
*Multiple answer · 10/10 · tags: vectors, norm, unit-vector · §9.1*
![](<assignment/Pasted Image.png>)

Find the components of $\mathbf v$ from $P:(1,1,1)$ to $Q:(2,2,0)$, then $|\mathbf v|$ and the unit vector $\mathbf u$ in the direction of $\mathbf v$. Choose all true statements.

- [x] $|\mathbf v|=\sqrt3$
- [ ] $\mathbf v=[1,-1,1]$
- [ ] $\mathbf u=[1/3,1/3,-1/3]$
- [x] $\mathbf v=[1,1,-1]$

**Answer:** $|\mathbf v|=\sqrt3$, $\mathbf v=[1,1,-1]$ ✅

### A3.2 — Relative velocity
*Numeric · 10/10 · tags: vectors, relative-velocity, application · §9.1*
![](<assignment/Pasted Image (Copy 1).png>)

Airplanes A and B move southwest with speed $|\mathbf v_A|=550$ mph and northwest with speed $|\mathbf v_B|=450$ mph, respectively. Find the relative speed $|\mathbf v|=|\mathbf v_B-\mathbf v_A|$ of B with respect to A to three decimal places.

**Answer:** $710.635$ ✅ ($=\sqrt{550^2+450^2}$, since the directions are perpendicular)

### A3.3 — Angle between vectors
*Numeric · 10/10 · tags: dot-product, angle · §9.2*
![](<assignment/Pasted Image (Copy 1).png>)

$\mathbf a=[1,1,0],\ \mathbf b=[3,2,1],\ \mathbf c=[1,0,2]$. Find the angle between $(\mathbf a+\mathbf c)$ and $(\mathbf b+\mathbf c)$ in degrees to 2 decimal places.

**Answer:** $7.96^\circ$ ✅

### A3.4 — Distance from a point to a plane
*Numeric · 10/10 · tags: dot-product, projection, plane-distance · §9.2*
![](<assignment/Pasted Image (Copy 1).png>)

Find the distance of $A:(1,0,2)$ from the plane $P:3x+y+z=9$ to three decimal places.

**Answer:** $1.206$ ✅ ($=|3+0+2-9|/\sqrt{11}$)

### A3.5 — Moment of a force
*Numeric · 10/10 · tags: cross-product, moment · §9.3*
![](<assignment/Pasted Image (Copy 2).png>)

Find $|\mathbf m|$ of the moment of $\mathbf p=[1,0,3]$ about $Q:(2,0,3)$ acting on a line through $A:(4,3,5)$, to 2 decimal places.

**Answer:** $10.30$ ✅

### A3.6 — Volume of a parallelepiped
*Numeric · 10/10 · tags: scalar-triple-product, volume · §9.3*
![](<assignment/Pasted Image (Copy 2).png>)

Edge vectors $\mathbf i+\mathbf j,\ -2\mathbf i+2\mathbf k,\ -2\mathbf i-3\mathbf k$. Find the volume.

**Answer:** $10$ ✅

### A3.7 — Derivatives of a vector function
*Multiple answer · 10/10 · tags: vector-derivative · §9.4*
![](<assignment/Pasted Image (Copy 2).png>)

$\mathbf r(t)=[3\cos2t,\ 3\sin2t,\ 4t]$. Mark all true statements.

- [ ] $\mathbf r'(t)=[6\sin2t,-6\cos2t,4]$
- [ ] $\mathbf r'(t)=[6\cos2t,-6\sin2t,4]$
- [ ] $\mathbf r''(t)=[-12\sin2t,-12\cos2t,0]$
- [x] $\mathbf r''(t)=[-12\cos2t,-12\sin2t,0]$

**Answer:** $\mathbf r''(t)=[-12\cos2t,-12\sin2t,0]$ ✅

### A3.8 — Arc length of a helix
*Numeric · 10/10 · tags: arc-length, helix · §9.5*
![](<assignment/Pasted Image (Copy 3).png>)

Find the length of the circular helix $\mathbf r(t)=[4\cos t,4\sin t,5t]$ from $(4,0,0)$ to $(4,0,10\pi)$ to 3 decimal places.

**Answer:** $40.232$ ✅ ($=2\pi\sqrt{41}$)

### A3.9 — Identify a parametric curve
*Multiple choice · 10/10 · tags: parametric-curves, circle · §9.5*
![](<assignment/Pasted Image (Copy 3).png>)

What curve is $[-2,\ 2+5\cos t,\ -1+5\sin t]$?

- Circle of radius 5, center $(2,-1)$, in the plane $x=-2$, parallel to the $xy$-plane.
- **Circle of radius 5, center $(2,-1)$, in the plane $x=-2$, parallel to the $yz$-plane.**
- Circle of radius 5, center $(-2,1)$, in the plane $x=2$, parallel to the $xy$-plane.
- Circle of radius 5, center $(2,-1)$, in the plane $y=-2$, parallel to the $yz$-plane.

**Answer:** radius 5, center $(2,-1)$, plane $x=-2$, parallel to $yz$-plane ✅

### A3.10 — Parametric line, magnitude at a parameter value
*Numeric · **0/10** · tags: parametric-line · §9.5*
![](<assignment/Pasted Image (Copy 3).png>)

Find a parametric representation for the straight line through $(1,1,1)$ and $(4,0,2)$ and evaluate its magnitude when the parameter is $3.7$, to 4 decimal places.

Submitted: $13.6451$ ❌

**Answer:** $\approx 13.2586$ *(not shown by Canvas; verified with SymPy: $\sqrt{17579}/10\approx13.25858$; assumes the textbook parametrization — a different base point/direction would give a different value)*. Textbook form $\mathbf r(t)=\mathbf a+t\mathbf b=[1,1,1]+t[3,-1,1]$ → $\mathbf r(3.7)=[12.1,-2.7,4.7]$, $|\mathbf r(3.7)|=\sqrt{175.79}$.

## Quiz #2 (covers Module 2 — eigenvalue problems)

### Q2.1 — Eigenvalues of a 2×2
*Multiple answer · 25/25 · tags: eigenvalues, eigenvectors · §8.1*
![](<quiz/Pasted Image.png>)

$A=\begin{bmatrix}1&6\\5&2\end{bmatrix}$.

- [ ] 9 is an eigenvalue.
- [x] The eigenvectors are independent.
- [x] 7 is an eigenvalue.
- [x] There are two distinct eigenvalues.
- [ ] This matrix is rank deficient.

**Answer:** independent eigenvectors; $\lambda=7$ (and $-4$); two distinct ✅

### Q2.2 — Upper-triangular 3×3: diagonalizability
*Multiple answer · 25/25 · tags: eigenvalues, characteristic-polynomial, diagonalization, triangular-matrix · §8.1, §8.4*
![](<quiz/Pasted Image.png>)

$B=\begin{bmatrix}5&-8&1\\0&0&7\\0&0&-2\end{bmatrix}$.

- [ ] The only eigenvalue of $B$ is 5.
- [x] The characteristic polynomial of $B$ is $(5-\lambda)(\lambda)(\lambda+2)$.
- [x] Because it has three distinct eigenvalues, $B$ is diagonalizable.
- [x] $B$ has three distinct eigenvalues: $5,0,-2$.
- [ ] $B$ is not diagonalizable because it is upper triangular.

**Answer:** as checked ✅

### Q2.3 — Upper-triangular 4×4: multiplicities
*Multiple answer · 25/25 · tags: eigenvalues, algebraic-multiplicity, triangular-matrix · §8.1*
![](<quiz/Pasted Image (Copy 1).png>)

$C=\begin{bmatrix}5&-2&6&-1\\0&3&-8&0\\0&0&5&4\\0&0&0&1\end{bmatrix}$.

- [ ] The eigenvalue 5 has algebraic multiplicity 1.
- [x] The characteristic polynomial of $C$ is $(5-\lambda)^2(3-\lambda)(1-\lambda)$.
- [x] $C$ has three distinct eigenvalues: $5,3,1$.
- [ ] $C$ has four distinct eigenvalues.
- [ ] The eigenvalues of $C$ are $5,-2,0$.

**Answer:** as checked ✅

### Q2.4 — Complex matrix $\begin{bmatrix}0&i\\i&0\end{bmatrix}$
*Multiple answer · 25/25 · tags: complex-matrices, unitary, skew-hermitian, eigenvalues · §8.5*
![](<quiz/Pasted Image (Copy 1).png>)

$D=\begin{bmatrix}0&i\\i&0\end{bmatrix}$.

- [x] $D$ is unitary.
- [x] The eigenvalues of $D$ are $i$ and $-i$.
- [x] $D$ is skew-Hermitian.
- [x] An eigenvector for $-i$ is proportional to $[1,-1]^T$.
- [x] An eigenvector for $i$ is proportional to $[1,1]^T$.

**Answer:** all true ✅
