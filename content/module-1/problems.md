---
module: 1
title: Matrices and Linear Systems
textbook: Kreyszig Ch. 7 (§7.1–7.9)
sources: [assignment]
---

# Module 1 — Matrices and Linear Systems

## Assignment 1

### A1.1 — Undefined matrix expressions
*Multiple choice · 10/10 · tags: matrix-addition, matrix-dimensions · §7.1*
![](<assignment/Pasted Image.png>)

Let

$$
A=\begin{bmatrix}0&2&4\\6&5&5\\1&0&-3\end{bmatrix},\;
B=\begin{bmatrix}0&5&2\\5&3&4\\-2&4&-2\end{bmatrix},\;
C=\begin{bmatrix}5&2\\-2&4\\1&0\end{bmatrix},\;
D=\begin{bmatrix}-4&1\\5&0\\2&-1\end{bmatrix},\;
E=\begin{bmatrix}0&2\\3&4\\3&-1\end{bmatrix}
$$

$$
\mathbf u=\begin{bmatrix}1.5\\0\\-3.0\end{bmatrix},\;
\mathbf v=\begin{bmatrix}-1\\3\\2\end{bmatrix},\;
\mathbf w=\begin{bmatrix}-5\\-30\\10\end{bmatrix}
$$

Which number of the following expressions is undefined?
1. $(C+D)+E$
2. $0(C-E)+4D$
3. $A-0C$
4. $B-\sqrt2 A$

Choices: 4 · **3** · 1, 2, 4 · 1, 3

**Answer:** 3 ✅

### A1.2 — Force equilibrium
*Numeric · 10/10 · tags: vector-addition · §7.1*
![](<assignment/Pasted Image (Copy 1).png>)

With $\mathbf u,\mathbf v,\mathbf w$ as in A1.1, find the third component of a force $\mathbf p$ such that $\mathbf u,\mathbf v,\mathbf w$ (and $\mathbf p$) are at equilibrium.

**Answer:** $-9$ ✅

### A1.3 — Markov-type subscription model
*Multiple choice · 10/10 · tags: matrix-multiplication, markov-process, application · §7.2*
![](<assignment/Pasted Image (Copy 1).png>)

In a community of 100,000 adults, subscribers to a concert series tend to renew their subscription with probability 90% and persons presently not subscribing will subscribe for the next season with probability 0.2%. If the present number of subscribers is 1200, which statement is true?

- Future states 1108, 1085, 930 → substantial decrease likely.
- **Future states 1278, 1347, 1410 → substantial increase likely.**
- Future states 1585, 1991, 2715 → substantial increase likely.
- Future states 1280, 1214, 1205 → little change likely.

**Answer:** 1278, 1347, 1410 ✅

### A1.4 — Solve a 2×2 linear system
*Numeric · 10/10 · tags: linear-system, gauss-elimination · §7.3*
![](<assignment/Pasted Image (Copy 2).png>)

Determine the $y$-component of the solution of

$$
3x-\frac{y}{2}=\frac35,\qquad \frac{3x}{2}+\frac{9y}{2}=6 .
$$

**Answer:** $1.2$ ✅

### A1.5 — Augmented matrix: consistency, rank, free variables
*Multiple answer · **0/10** · tags: augmented-matrix, rank, consistency, free-variables · §7.3, §7.5*
![](<assignment/Pasted Image (Copy 2).png>)

Which statements about the augmented matrix are true?

$$
\tilde A=\left[\begin{array}{cccc|c}
2&3&1&-11&1\\
5&-2&5&-4&5\\
1&-1&3&-3&3\\
3&4&-7&2&-7
\end{array}\right]
$$

- [ ] The system represented by the augmented matrix is consistent.
- [ ] There are no free variables in this system.
- [x] There are infinitely many components in the solution vector. ← selected, **graded incorrect**
- [ ] The augmented matrix is full rank.

**Answer:** Only the first statement is true *(not shown by Canvas; verified with SymPy)*. RREF gives rank $A=\operatorname{rank}\tilde A=3$, so the system is consistent (**true**); 4 unknowns − rank 3 = 1 free variable ($x_4$), so "no free variables" is **false**; the solution vector has 4 components (there are infinitely many *solutions*, not components) → **false**; rank $3<4$, so not full rank → **false**. General solution $\mathbf x=[0,0,1,0]^T+t\,[0,3,2,1]^T$.

### A1.6 — Kirchhoff circuit
*Numeric · 10/10 · tags: linear-system, kirchhoff, application · §7.3*
![](<assignment/Pasted Image (Copy 3).png>)

Circuit (see image): three parallel branches between a top and bottom node — left branch $4\,\Omega$ with a $12\,\text V$ source (current $I_1$), middle branch $12\,\Omega$ with a $24\,\text V$ source (current $I_2$), right branch $8\,\Omega$ (current $I_3$). What is $I_1+I_2$, rounded to 2 decimal places?

**Answer:** $4.64$ ✅

### A1.7 — Properties of $\begin{bmatrix}a&b\\b&a\end{bmatrix}$
*Multiple answer · 10/10 · tags: invertibility, rank, basis · §7.4, §7.7*
![](<assignment/Pasted Image (Copy 3).png>)

Which statements are true about $A=\begin{bmatrix}a&b\\b&a\end{bmatrix}$ if $a\ne0$ and $a^2\ne b^2$?

- [x] There is a unique solution.
- [x] The basis consists of two vectors.
- [ ] The matrix is rank deficient.
- [ ] The matrix is inconsistent because it cannot be reduced.

**Answer:** unique solution; basis has two vectors ✅

### A1.8 — Linear independence of two vector sets
*Multiple answer · 10/10 · tags: linear-independence, rank, free-variables · §7.4*
![](<assignment/Pasted Image (Copy 4).png>)

Set A: $\left[1,\tfrac12,\tfrac13,\tfrac14\right],\left[\tfrac12,\tfrac13,\tfrac14,\tfrac15\right],\left[\tfrac13,\tfrac14,\tfrac15,\tfrac16\right],\left[\tfrac14,\tfrac15,\tfrac16,\tfrac17\right]$
Set B: $[1,2,3,4],[2,3,4,5],[3,4,5,6],[4,5,6,7]$

- [ ] Both sets A and B are linearly independent.
- [x] Only set A is linearly independent.
- [ ] Set B is full rank.
- [x] Set B has two free variables.

**Answer:** only A independent; B has two free variables ✅

### A1.9 — Singular matrices
*Multiple answer · 10/10 · tags: determinant, singular, rank · §7.7*
![](<assignment/Pasted Image (Copy 4).png>)

$A=\begin{bmatrix}1&2\\3&4\end{bmatrix},\;B=\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}$. Which statements are true?

- [x] Matrix B is singular.
- [ ] Both matrices are full rank.
- [ ] Matrix A is singular.
- [ ] Matrix A is singular, therefore so is matrix B.

**Answer:** B is singular ✅

### A1.10 — Function space $a\cos2x+b\sin2x$
*Multiple choice · 10/10 · tags: vector-space, basis, dimension · §7.4, §7.9*
![](<assignment/Pasted Image (Copy 5).png>)

Do all functions $y(x)=a\cos2x+b\sin2x$ (arbitrary $a,b$; usual addition and scalar multiplication) constitute a vector space?

- No. Vector spaces have full rank.
- No. With dimension 2 and basis $\{x,2x\}$.
- **Yes. With dimension 2 and basis $\{\cos2x,\sin2x\}$.**
- Yes. With dimension 3 and basis $\{\cos2x,\sin2x\}$.

**Answer:** Yes, dim 2, basis $\{\cos2x,\sin2x\}$ ✅
