---
module: 2
title: Matrix Eigenvalue Problems
textbook: Kreyszig Ch. 8 (§8.1–8.5); Quiz #1 covers Module 1 (Ch. 7)
sources: [assignment, quiz]
---

# Module 2 — Matrix Eigenvalue Problems

## Assignment 2

### A2.1 — Eigenvalues of $\begin{bmatrix}a&b\\-b&a\end{bmatrix}$
*Multiple answer · 10/10 · tags: eigenvalues, complex-eigenvalues · §8.1*
![](<assignment/Pasted Image.png>)

For $A=\begin{bmatrix}a&b\\-b&a\end{bmatrix}$, which statements are true?

- [ ] Eigenvalues are NOT complex because the matrix is real.
- [x] Eigenvalues are complex.
- [ ] This system has only one eigenvector.
- [ ] Eigenvalues do not exist because the matrix is not invertible.

**Answer:** Eigenvalues are complex ✅

### A2.2 — Rotation matrix eigenproblem
*Multiple answer · **3.333/10** · tags: eigenvalues, eigenvectors, rotation, characteristic-equation · §8.1*
![](<assignment/Pasted Image.png>)

For $A=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$, select all true statements.

- [ ] Eigenvectors are obtained from $(\lambda-\cos\theta)x_1+(\sin\theta)x_2=(\sin\theta)(\pm i x_1+x_2)=0$.
- [ ] Eigenvectors are $\mathbf x_1=\begin{bmatrix}1\\i\end{bmatrix},\ \mathbf x_2=\begin{bmatrix}1\\-i\end{bmatrix}$.
- [ ] Eigenvalues are $\lambda=\sin\theta\pm i\cos\theta$.
- [x] The characteristic equation is $(\cos\theta-\lambda)^2+\sin^2\theta=0$. ✅

**Answer:** Statements 1, 2 and 4 are true; statement 3 is false *(not shown by Canvas; verified with SymPy — consistent with the $1/3$ partial score)*. (1) **True**: with $\lambda=\cos\theta\pm i\sin\theta$, $(\lambda-\cos\theta)x_1+(\sin\theta)x_2=(\sin\theta)(\pm ix_1+x_2)$, which is $-1\times$ the first row of $(A-\lambda I)\mathbf x=\mathbf 0$. (2) **True**: $A[1,i]^T=e^{-i\theta}[1,i]^T$ and $A[1,-i]^T=e^{i\theta}[1,-i]^T$. (3) **False**: eigenvalues are $\cos\theta\pm i\sin\theta=e^{\pm i\theta}$, not $\sin\theta\pm i\cos\theta$. (4) **True**: $\det(A-\lambda I)=(\cos\theta-\lambda)^2+\sin^2\theta$.

### A2.3 — Eigenpairs of an upper-triangular matrix (select those that do NOT apply)
*Multiple answer · 10/10 · tags: eigenvalues, eigenvectors, triangular-matrix · §8.1*
![](<assignment/Pasted Image (Copy 1).png>)

$A=\begin{bmatrix}3&5&3\\0&4&6\\0&0&1\end{bmatrix}$. Select all sets that do **NOT** apply.

- [x] $\{\lambda=1,\ [7,2,3]^T\}$
- [ ] $\{\lambda=3,\ [1,0,0]^T\}$
- [ ] $\{\lambda=4,\ [5,1,0]^T\}$

**Answer:** $\{\lambda=1,[7,2,3]^T\}$ does not apply ✅

### A2.4 — Extension factors of a deformation
*Multiple choice · 10/10 · tags: eigenvalues, symmetric-matrix, deformation, application · §8.2*
![](<assignment/Pasted Image (Copy 1).png>)

Given $A=\begin{bmatrix}5&2\\2&13\end{bmatrix}$ in a deformation $\mathbf y=A\mathbf x$, which extension factor pair is correct?

Choices: $(76.7,-13.3)$ · None · $(2,7)$ · **$(9+2\sqrt5,\ 9-2\sqrt5)$**

**Answer:** $(9+2\sqrt5,\ 9-2\sqrt5)$ ✅

### A2.5 — Similarity transformation $\hat A=P^{-1}AP$
*Multiple answer · 10/10 · tags: similar-matrices, eigenvectors · §8.4*
![](<assignment/Pasted Image (Copy 2).png>)

$A=\begin{bmatrix}1&0\\2&-1\end{bmatrix},\ P=\begin{bmatrix}7&-5\\10&-7\end{bmatrix}$. Which statements are correct for $\hat A=P^{-1}AP$?

- [ ] $-2$ is an eigenvalue of $\hat A$.
- [x] $\mathbf x=P\mathbf y$ where $\mathbf x$ is an eigenvector of $A$ and $\mathbf y$ is an eigenvector of $\hat A$.
- [x] $\mathbf y=[5,7]^T$ is an eigenvector of $\hat A$.
- [x] $\hat A=\begin{bmatrix}-29&20\\-42&29\end{bmatrix}$

**Answer:** last three ✅

### A2.6 — Eigenbasis and diagonalization
*Multiple answer · 10/10 · tags: diagonalization, eigenbasis · §8.4*
![](<assignment/Pasted Image (Copy 3).png>)

Find an eigenbasis and diagonalize $A=\begin{bmatrix}1&0\\2&-1\end{bmatrix}$. Choose all true statements.

- [x] The eigenvalues of $A$ are $\{1,-1\}$.
- [ ] $D=X^{-1}AX=\begin{bmatrix}1&0\\0&1\end{bmatrix}$
- [ ] $X^{-1}=\begin{bmatrix}1&0\\1&1\end{bmatrix}$
- [ ] $A$ is not diagonalizable.

**Answer:** eigenvalues $\{1,-1\}$ ✅

### A2.7 — Complex matrix: skew-Hermitian / eigenpairs
*Multiple answer · 10/10 · tags: complex-matrices, hermitian, skew-hermitian, unitary, eigenvalues · §8.5*
![](<assignment/Pasted Image (Copy 3).png>)

$A=\begin{bmatrix}i&1+i\\-1+i&0\end{bmatrix}$. Select all true statements.

- [ ] $A$ is skew-Hermitian and unitary.
- [x] $2i$ is an eigenvalue.
- [ ] $\mathbf x=[2,\ 1+i]^T$ is an eigenvector that corresponds to $\lambda=-i$.
- [x] $\mathbf x=[-1+i,\ 2]^T$ is an eigenvector.

**Answer:** $2i$ is an eigenvalue; $[-1+i,2]^T$ is an eigenvector ✅

### A2.8 — Spectrum of a 2×2 matrix
*Multiple choice · 10/10 · tags: spectrum, eigenvalues, eigenvectors · §8.1*
![](<assignment/Pasted Image (Copy 4).png>)

Which statement represents the spectrum of $A=\begin{bmatrix}-7&4\\-12&7\end{bmatrix}$?

- **$\lambda$'s $=\{1,-1\}$, $\mathbf x_1=[2,3]^T$, $\mathbf x_2=[1,2]^T$**
- $\lambda$'s $=\{2,-1\}$, $\mathbf x_1=[2,0]^T$, $\mathbf x_2=[1,2]^T$
- $\lambda$'s $=\{2,-1\}$, $\mathbf x_1=[2,3]^T$, $\mathbf x_2=[1,2]^T$
- $\lambda$'s $=\{1,-1\}$, $\mathbf x_1=[2,0]^T$, $\mathbf x_2=[1,2]^T$

**Answer:** $\{1,-1\}$ with $[2,3]^T,[1,2]^T$ ✅

### A2.9 — Principal directions of a deformation
*Multiple choice · 10/10 · tags: eigenvalues, symmetric-matrix, principal-directions, application · §8.2*
![](<assignment/Pasted Image (Copy 5).png>)

Given $A=\begin{bmatrix}2.0&0.4\\0.4&2.0\end{bmatrix}$ in $\mathbf y=A\mathbf x$, find the principal directions and factors of extension/contraction.

- Eigenpairs 2.2, $[-2,2]^T$ and 1, $[-1,-1]^T$; orthogonal; directions $-45°$ and $45°$.
- **Eigenpairs 1.6, $[1,-1]^T$ and 2.4, $[1,1]^T$; orthogonal; directions $-45°$ and $45°$.**
- Eigenpairs 3, $[2,-1]^T$ and 0.7, $[1,1]^T$; not orthogonal; $-30°$ and $60°$.
- Eigenpairs 1, $[-1,0]^T$ and 2.3, $[2,-1]^T$; not orthogonal; $-52°$ and $39°$.

**Answer:** 1.6 / $[1,-1]^T$, 2.4 / $[1,1]^T$, orthogonal, $\mp45°$ ✅

### A2.10 — The 2×2 zero matrix
*Multiple answer · 10/10 · tags: zero-matrix, determinant, multiplicity · §8.1*
![](<assignment/Pasted Image (Copy 5).png>)

Which statements are true about $\begin{bmatrix}0&0\\0&0\end{bmatrix}$?

- [ ] It has a basis of $\mathbf x_1=[1,0]^T,\ \mathbf x_2=[0,1]^T$.
- [x] The determinant of the zero matrix is equal to zero.
- [ ] The algebraic multiplicity and geometric multiplicity are both equal to 3.
- [x] The addition of the zero matrix to any matrix does not change the matrix.

**Answer:** determinant is 0; additive identity ✅

## Quiz #1 (covers Module 1 — linear systems)

### Q1.1 — Consistency of a 2×3 system
*Multiple choice · **0/10** · tags: consistency, rank · §7.3, §7.5*
![](<quiz/Pasted Image.png>)

What is the correct conclusion for
$$2x+3y-7z=3,\qquad -4x-6y+14z=7 ?$$

Choices: infinitely many solutions (selected ❌) · **no solution (inconsistent)** · unique solution

**Answer:** The system has no solution (inconsistent). (Row 2 = −2·Row 1 on the left, but $7\ne-6$.)

### Q1.2 — Solve a matrix equation for $X$
*Multiple choice · **0/15** · tags: matrix-algebra, inverse · §7.8*
![](<quiz/Pasted Image.png>)

Solve $A(XB^{-1}+C)=D$ for $X$.

Choices: $X=B(A^{-1}D-C)$ (selected ❌) · $X=A^{-1}DB-C$ · $X=DBA^{-1}-C$ · **$X=A^{-1}DB-CB$**

**Answer:** $X=A^{-1}DB-CB$. (Left-multiply by $A^{-1}$, subtract $C$, right-multiply by $B$ — order matters.)

### Q1.3 — Nullity of a homogeneous system
*Multiple choice · **0/10** · tags: null-space, nullity, rank · §7.4, §7.5*
![](<quiz/Pasted Image (Copy 1).png>)

What is the dimension (nullity) of the null space of
$$
\begin{aligned}
-3x_1+6x_2-x_3+x_4-7x_5&=0\\
x_1-2x_2+2x_3+3x_4-x_5&=0\\
2x_1-4x_2+5x_3+8x_4-4x_5&=0
\end{aligned}
$$

Choices: 4 · 2 (selected ❌) · **3**

**Answer:** 3. (Rank 2, five unknowns → nullity $5-2=3$.)

### Q1.4 — Basis for the null space
*Multiple choice · 20/20 · tags: null-space, basis, rref · §7.4*
![](<quiz/Pasted Image (Copy 2).png>)

Same system as Q1.3. Row-equivalent augmented matrices:
$$
A=\left[\begin{array}{ccccc|c}-3&6&-1&1&-7&0\\1&-2&2&3&-1&0\\2&-1&5&8&-4&0\end{array}\right],\quad
B=\left[\begin{array}{ccccc|c}1&-2&0&-1&3&0\\0&0&1&2&-2&0\\0&0&0&0&0&0\end{array}\right]
$$
> Note: the screenshot's matrix $A$ shows row 3 as $[2,-1,5,8,-4]$, but the system above has $-4x_2$; the system (and $B$) are consistent with $[2,-4,5,8,-4]$ — a typo in the original problem.

Find a basis for the null space.

**Answer:** $\left\{[2,1,0,0,0]^T,\ [1,0,-2,1,0]^T,\ [-3,0,2,0,1]^T\right\}$ ✅

### Q1.5 — Kirchhoff circuit currents
*Multiple answer · 15/20 · tags: kirchhoff, linear-system, application · §7.3*
![](<quiz/Pasted Image (Copy 3).png>)

Find $I_1,I_2,I_3$ for the circuit (same as A1.6: $4\,\Omega$ + 12 V | $12\,\Omega$ + 24 V | $8\,\Omega$).

- [x] $I_1=2.4546$ and $I_3=0.2727$ ✅
- [x] Only three equations are required to solve for the currents. ✅
- [ ] $I_1=4.5172$ and $I_2=2.1818$
- [ ] $I_1=1.7292$ and $I_2=0.1818$
- [x] From the perspective of the bottom node, all currents flow in the same direction. ❌ (selected, incorrect)
- [ ] From the perspective of the bottom node, two currents flow in the same direction. ❌ (missed — this is true)
- [x] There are two independent loop circuits and two nodes present in the diagram. ✅
- [ ] $I_2=3.822$ and $I_3=0.2727$

**Answer:** $I_1\approx2.4546,\ I_2\approx2.1818,\ I_3\approx0.2727$; three equations; two currents flow the same direction at the bottom node; two loops + two nodes.

### Q1.6 — Rank and solution count
*Multiple answer · 25/25 · tags: rank, augmented-matrix, free-variables, null-space · §7.5*
![](<quiz/Pasted Image (Copy 4).png>)

Determine rank of the coefficient and augmented matrices and the number of solutions:
$$-6x+39y-9z=-12,\qquad 2x-13y+3z=4$$

- [ ] Unique solution.
- [x] Infinitely many solutions.
- [ ] Rank coeff 1, rank aug 2, so at least one solution.
- [ ] Rank coeff 1, rank aug 2, therefore no solution.
- [ ] No free variables.
- [x] Rank coeff 1, rank aug 1; first row equals −3 times the second row.
- [x] The dimension of the basis of the null space is 2.

**Answer:** infinitely many; ranks both 1; nullity 2 ✅
