# EN.625.250 Final — Cheat Sheet (Kreyszig 10e, Ch. 7–10, 13–17)

## Which method? (quick decision)

**Vector line integral $\int_C \mathbf F\cdot d\mathbf r$:**
- $\operatorname{curl}\mathbf F=\mathbf 0$ on simply connected domain (2D: $\partial F_2/\partial x=\partial F_1/\partial y$) → path independent → find potential $f$, answer $f(B)-f(A)$.
- Closed **plane** curve → Green: $\iint_R(\partial F_2/\partial x-\partial F_1/\partial y)\,dA$, ccw.
- Closed **space** curve bounding a surface → Stokes: $\iint_S(\operatorname{curl}\mathbf F)\cdot\mathbf n\,dA$.
- Otherwise parametrize: $\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$.
- Scalar $\int_C f\,ds$ → $\int f(\mathbf r(t))\,|\mathbf r'(t)|\,dt$, split piecewise curves.

**Surface integrals:** closed surface flux → Gauss $\iiint_T\operatorname{div}\mathbf F\,dV$. Open surface flux → $\iint\mathbf F(\mathbf r(u,v))\cdot\mathbf N\,du\,dv$. Integral of curl / circulation → Stokes (either direction). $\oint\partial w/\partial n\,ds$ → $\iint\nabla^2w\,dA$.

**Complex contour $\oint_C f\,dz$:**
1. Locate singularities; test each: inside $C$? ($|z_0-c|<r$ for circle $|z-c|=r$).
2. None inside (analytic on & inside, simply connected) → **0** (Cauchy).
3. $f=g(z)/(z-z_0)^{n+1}$, $g$ analytic → $\frac{2\pi i}{n!}g^{(n)}(z_0)$. **→ M9 › Cauchy's integral formula.**
4. Several poles / essential singularity → $2\pi i\sum\operatorname{Res}$ inside. **→ M12 › Residue table.**
5. Non-analytic integrand ($\bar z$, $\operatorname{Re}z$, $|z|$) → must parametrize. On $|z|=1$: $\bar z=1/z$.
6. Analytic in simply connected domain, open path → antiderivative $F(z_2)-F(z_1)$.
7. Clockwise → negate. Multiply connected: outer ccw + inner cw = $2\pi i\sum$Res in region between.

**Real integrals by residues:**
| Form | Substitution / result |
|---|---|
| $\int_0^{2\pi}F(\cos\theta,\sin\theta)d\theta$ | $z=e^{i\theta}$, $\cos\theta=\frac{z+z^{-1}}{2}$, $\sin\theta=\frac{z-z^{-1}}{2i}$, $d\theta=\frac{dz}{iz}$; $2\pi i\sum\operatorname{Res}_{\lvert z\rvert<1}$ |
| $\int_{-\infty}^{\infty}\frac{p}{q}dx$, $\deg q\ge\deg p+2$, no real zeros | $2\pi i\sum\operatorname{Res}_{\text{UHP}}$ |
| $\int f(x)\cos sx\,dx$, $\int f(x)\sin sx\,dx$ ($s>0$, $\deg q\ge\deg p+1$) | $-2\pi\sum\operatorname{Im}\operatorname{Res}_{\text{UHP}}[f e^{isz}]$, $\;2\pi\sum\operatorname{Re}\operatorname{Res}_{\text{UHP}}[fe^{isz}]$ |
| Simple poles **on** real axis (PV) | $\mathrm{PV}=2\pi i\sum\operatorname{Res}_{\text{UHP}}+\pi i\sum\operatorname{Res}_{\text{real axis}}$ |

**Series convergence test selector:** $a_n\not\to0$ → diverges. Factorials / $n^n$ / $c^n$ → ratio test. $n$-th powers $(\cdot)^n$ → root test. Rational in $n$ → compare with $\sum1/n^p$ ($p>1$ conv.). Complex series converges ⇔ Re and Im parts converge; absolute conv. ⇒ conv.

**Singularity at $z_0$ from Laurent series** (principal part = negative powers): none → removable; finitely many, lowest $(z-z_0)^{-m}$ → pole of order $m$; infinitely many → essential. Quick: $\lim|f|=\infty$ ⇒ pole; $\lim f$ finite ⇒ removable; neither ⇒ essential.

**Möbius from 3 points** $z_1,z_2,z_3\mapsto w_1,w_2,w_3$:
$$\frac{w-w_1}{w-w_3}\cdot\frac{w_2-w_3}{w_2-w_1}=\frac{z-z_1}{z-z_3}\cdot\frac{z_2-z_3}{z_2-z_1}$$
If a point is $\infty$, delete the two factors containing it (their quotient → 1). Solve for $w$.

**Matrix facts at a glance:** consistent ⇔ $\operatorname{rank}A=\operatorname{rank}\tilde A$ ($\tilde A=[A\mid\mathbf b]$, augmented); unique ⇔ that rank $=n$ (#unknowns); free vars $=n-\operatorname{rank}$. Diagonalizable ⇔ $n$ independent eigenvectors (sufficient: $n$ distinct $\lambda$, or symmetric/Hermitian). $\operatorname{tr}A=\sum\lambda$, $\det A=\prod\lambda$.

## M1 Matrices & Linear Systems (Ch. 7)

**Defined expressions**: $A\pm B$ needs same size; $0C$ keeps $C$'s size; $AB$ needs (cols $A$)=(rows $B$), result rows$A\times$cols$B$. $AB\ne BA$ generally; $(AB)^T=B^TA^T$; $(AB)^{-1}=B^{-1}A^{-1}$.
**Equilibrium**: $\mathbf u+\mathbf v+\mathbf w+\mathbf p=\mathbf 0\Rightarrow\mathbf p=-(\mathbf u+\mathbf v+\mathbf w)$.
**Matrix equations**: keep left/right order. $A(XB^{-1}+C)=D\Rightarrow XB^{-1}=A^{-1}D-C\Rightarrow X=A^{-1}DB-CB$.
**Markov / transition**: $\mathbf x_{k+1}=A\mathbf x_k$, columns of $A$ = "from" state, each column sums to 1 (e.g. $\begin{bmatrix}0.9&0.002\\0.1&0.998\end{bmatrix}$). Steady state: eigenvector for $\lambda=1$.
**Gauss elimination**: augmented $[A|\mathbf b]$ → REF → back-substitute. Row ops: swap, scale ($\ne0$), add multiple.
**Rank / consistency / free vars**: rank = #pivots in REF = max # independent rows = cols. Row $[0\cdots0\,|\,c\ne0]$ ⇒ inconsistent. Infinitely many *solutions* (not "components"). "Full rank" = rank $=\min(m,n)$. Proportional rows with non-proportional RHS ⇒ no solution.
**Null space**: nullity $=n-\operatorname{rank}A$ (rank–nullity). Basis: RREF, solve pivots in terms of free vars, set one free var $=1$, others $0$, per vector.
**Row/column space bases:** nonzero rows of REF → row-space basis; pivot columns of **original** $A$ → column-space basis. dim row = dim col = rank.
**Linear independence**: stack vectors as rows, rank = #vectors ⇔ independent. $n$ vectors in $\mathbb R^n$: independent ⇔ $\det\ne0$. $>n$ vectors in $\mathbb R^n$ ⇒ dependent. Arithmetic-progression vectors like $[1,2,3,4],[2,3,4,5],\dots$ have rank 2 (Hilbert-type $[1/(i+j-1)]$ is independent).
**Vector space**: closed under $+$ and scalar mult, contains $\mathbf 0$. dim = #basis vectors; $a\cos2x+b\sin2x$: basis $\{\cos2x,\sin2x\}$, dim 2.

**Kirchhoff circuits**

- **Terms:** $I$ = current (amperes, A); $R$ = resistance (ohms, Ω); $E$ = **EMF** (*electromotive force*) = the voltage a source/battery supplies (volts, V). $RI$ = **voltage drop** across a resistor (Ohm's law $V=RI$). **Node** = junction where ≥3 wires meet; **branch** = path between two nodes (one current per branch); **loop** = closed path.
- **KCL** (Kirchhoff's Current Law): at a node, $\sum I_{\text{in}}=\sum I_{\text{out}}$. Write it at $n-1$ of the $n$ nodes.
- **KVL** (Kirchhoff's Voltage Law): around a loop, $\sum(\pm RI)=\sum(\pm E)$. Independent loops $=b-n+1$ ($b$ branches). Signs: $+RI$ if the assumed current runs **along** your loop direction, $-RI$ if against; $+E$ if the source **pushes along** your loop direction (− terminal → + terminal, short plate → long plate), $-E$ otherwise.
- **Steps:** (1) one current per branch, guess a direction; (2) KCL at $n-1$ nodes; (3) KVL on $b-n+1$ loops; (4) solve — #eqs $=$ #currents $=b$; (5) a negative current ⇒ actual direction is opposite; (6) read directions at a node from KCL.
- **Worked example:** ![circuit](img/kirchhoff-q15.svg)
  KCL (top): $I_1=I_2+I_3$ · Loop 1: $4I_1+12I_2=12+24$ · Loop 2: $-12I_2+8I_3=-24$ ⇒ $I_1=\frac{27}{11},\ I_2=\frac{24}{11},\ I_3=\frac3{11}$ · bottom node: $I_2,I_3$ in, $I_1$ out (two flow the same way).
- **Parallel-branch shortcut** (all branches between the same 2 nodes): node voltage $V=\dfrac{\sum\pm E_k/R_k}{\sum1/R_k}$ ($+$ if $E_k$ pushes toward the top node). Ex: $V=\frac{12/4-24/12}{1/4+1/12+1/8}=\frac{24}{11}$; then $I_1=\frac{12-V}4$, $I_2=\frac{24+V}{12}$, $I_3=\frac V8$.

**Determinants**: $2\times2$: $ad-bc$; cofactor expansion $\det A=\sum_k(-1)^{j+k}a_{jk}M_{jk}$. Swap rows → sign flips; scale row by $c$ → $\times c$; add multiple → unchanged; $\det(kA)=k^n\det A$; $\det(AB)=\det A\det B$; $\det A^T=\det A$; triangular = product of diagonal; two equal/proportional rows → 0. Singular ⇔ $\det=0$ ⇔ rank $<n$ ⇔ $A\mathbf x=\mathbf0$ has nontrivial sol.
**Invertibility equivalences**: $\det A\ne0$ ⇔ rank $n$ ⇔ unique solution of $A\mathbf x=\mathbf b$ ⇔ columns form basis of $\mathbb R^n$. $\begin{bmatrix}a&b\\b&a\end{bmatrix}$: $\det=a^2-b^2$.
**Inverse:** $\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$; general $A^{-1}=\frac{1}{\det A}[C_{jk}]^T$ (adjugate) or Gauss–Jordan $[A|I]\to[I|A^{-1}]$. **Cramer:** $x_k=D_k/D$ ($D_k$: column $k$ replaced by $\mathbf b$).
**Inner product spaces:** $\|\mathbf a\|=\sqrt{\mathbf a\cdot\mathbf a}$; Cauchy–Schwarz $|\mathbf a\cdot\mathbf b|\le\|\mathbf a\|\|\mathbf b\|$; triangle ineq.; linear transformation $\mathbf y=A\mathbf x$.

## M2 Matrix Eigenvalue Problems (Ch. 8)

**Eigenvalues**: solve $\det(A-\lambda I)=0$; then $(A-\lambda I)\mathbf x=\mathbf0$ for $\mathbf x\ne\mathbf0$ (any nonzero multiple OK). $2\times2$: $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$. **Check a candidate pair:** compute $A\mathbf x$ and see if $=\lambda\mathbf x$. Checks: $\sum\lambda=\operatorname{tr}A$, $\prod\lambda=\det A$; $\lambda=0$ ⇔ singular.

**3×3 eigenvalues fast:** $\det(A-\lambda I)=-\lambda^3+(\operatorname{tr}A)\lambda^2-S_2\lambda+\det A$.
- $\operatorname{tr}A=a_{11}+a_{22}+a_{33}$ (sum of diagonal).
- $S_2$ = sum of the 3 principal 2×2 minors (for each $i$ delete row $i$ **and** column $i$, take det of what's left): $S_2=(a_{22}a_{33}-a_{23}a_{32})+(a_{11}a_{33}-a_{13}a_{31})+(a_{11}a_{22}-a_{12}a_{21})$.
- Roots: try integer divisors of $\det A$; check $\sum\lambda=\operatorname{tr}A$, $\prod\lambda=\det A$.
- Ex: $A=\begin{bmatrix}4&1&-1\\2&5&-2\\1&1&2\end{bmatrix}$: $\operatorname{tr}=11$, $S_2=(10+2)+(8+1)+(20-2)=39$, $\det=45$ ⇒ $\lambda^3-11\lambda^2+39\lambda-45=(\lambda-3)^2(\lambda-5)$.
- Eigvec for simple $\lambda$: cross product of two independent rows of $A-\lambda I$. Ex $\lambda=5$: $[-1,1,-1]\times[2,0,-2]=[-2,-4,-2]\propto[1,2,1]$.
- MC triage: compute $A\mathbf x$ for each given $\mathbf x$ first; $X^{-1}AX=\operatorname{diag}(\lambda$'s in $X$'s column order$)$ — no inverse needed.

**Triangular**: eigenvalues = diagonal entries; char. poly $\prod(a_{jj}-\lambda)$. Triangular ≠ non-diagonalizable.
**Multiplicities**: algebraic $M_\lambda$ = root multiplicity; geometric $m_\lambda$ = dim eigenspace = $n-\operatorname{rank}(A-\lambda I)$; $1\le m_\lambda\le M_\lambda$; defect $M-m$. $2\times2$ zero matrix: $\lambda=0$, $M=m=2$, $\det=0$, additive identity.
**Complex eigenvalues**: real $A$ ⇒ complex $\lambda$ occur in conjugate pairs. $\begin{bmatrix}a&b\\-b&a\end{bmatrix}$: $\lambda=a\pm ib$. Rotation $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$: char. eq. $(\cos\theta-\lambda)^2+\sin^2\theta=0$, $\lambda=e^{\pm i\theta}$, eigvecs $[1,\mp i]^T$.
**Diagonalization**: $X=[\mathbf x_1\cdots\mathbf x_n]$ (eigvecs as columns), $D=X^{-1}AX=\operatorname{diag}(\lambda_j)$ in same order. $A^k=XD^kX^{-1}$. Not diagonalizable iff some $m_\lambda<M_\lambda$.
**Similarity**: $\hat A=P^{-1}AP$ has same eigenvalues (same char. poly, trace, det); eigvecs $\mathbf y=P^{-1}\mathbf x$ (i.e. $\mathbf x=P\mathbf y$).
**Deformation / principal directions**: $\mathbf y=A\mathbf x$, $A$ symmetric: eigenvalues = extension/contraction factors, eigvecs = principal directions (orthogonal); angle $=\arctan(x_2/x_1)$. $\begin{bmatrix}a&b\\b&a\end{bmatrix}$: $\lambda=a\pm b$, vecs $[1,\pm1]$ (±45°).
**Other applications:** Markov steady state ($\lambda=1$); Leslie population model $\mathbf x_{k+1}=L\mathbf x_k$; vibrating masses $\mathbf y''=A\mathbf y$, $\mathbf y=\mathbf xe^{\omega t}$, $\lambda=\omega^2$.

| Class (real) | Definition | Eigenvalues | Notes |
|---|---|---|---|
| Symmetric | $A^T=A$ | real | orthonormal eigvecs; always diagonalizable |
| Skew-symm. | $A^T=-A$ | pure imaginary or 0 | diag = 0 |
| Orthogonal | $A^T=A^{-1}$ | $\lvert\lambda\rvert=1$ | $\det=\pm1$; preserves dot product/length; rows & cols orthonormal |

| Class (complex) | Definition ($\bar A^T=A^*$) | Eigenvalues | Notes |
|---|---|---|---|
| Hermitian | $\bar A^T=A$ | real | diag real; $\bar{\mathbf x}^TA\mathbf x$ real |
| Skew-Hermitian | $\bar A^T=-A$ | pure imag. or 0 | diag pure imag/0; form pure imag. |
| Unitary | $\bar A^T=A^{-1}$ | $\lvert\lambda\rvert=1$ | cols orthonormal; $\lvert\det\rvert=1$; preserves inner product |

Test: compute $\bar A^T$, compare with $\pm A$; unitary ⇔ $\bar A^TA=I$. $\begin{bmatrix}0&i\\i&0\end{bmatrix}$ is skew-Hermitian **and** unitary, $\lambda=\pm i$. $A$ Hermitian ⇔ $iA$ skew-Hermitian.
**Quadratic forms:** $Q=\mathbf x^TA\mathbf x$, $A$ symmetric ($a_{12}=a_{21}=\tfrac12$ coeff. of $x_1x_2$). Principal axes: $\mathbf x=X\mathbf y$ ($X$ orthonormal eigvecs) ⇒ $Q=\lambda_1y_1^2+\lambda_2y_2^2$. $Q=c$: both $\lambda>0$ ellipse; opposite signs hyperbola. Positive definite ⇔ all $\lambda>0$.

## M3 Vector Differential Calculus (Ch. 9.1–9.5)

**Vectors**: $\overrightarrow{PQ}=Q-P$; $|\mathbf v|=\sqrt{v_1^2+v_2^2+v_3^2}$; unit $\mathbf u=\mathbf v/|\mathbf v|$.
**Relative velocity**: $\mathbf v_{B/A}=\mathbf v_B-\mathbf v_A$. NE $=[1,1]/\sqrt2$, NW $=[-1,1]/\sqrt2$, SW $=[-1,-1]/\sqrt2$. Perpendicular ⇒ $\sqrt{v_A^2+v_B^2}$.
**Dot product**: $\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\gamma$; $\gamma=\arccos\frac{\mathbf a\cdot\mathbf b}{|\mathbf a||\mathbf b|}$ (convert rad→deg). Orthogonal ⇔ $\mathbf a\cdot\mathbf b=0$. Component of $\mathbf a$ along $\mathbf b$: $\mathbf a\cdot\mathbf b/|\mathbf b|$. Work $W=\mathbf F\cdot\mathbf d$.
**Point–plane distance**: $ax+by+cz=d$, point $P_0$: $\dfrac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$. Normal $=[a,b,c]$.
**Cross product:** $\mathbf a\times\mathbf b=\det\begin{bmatrix}\mathbf i&\mathbf j&\mathbf k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{bmatrix}$; $|\mathbf a\times\mathbf b|=|\mathbf a||\mathbf b|\sin\gamma$ = parallelogram area (triangle ½); $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$; right-handed; $\perp$ both.
**Moment / torque**: $\mathbf m=\mathbf r\times\mathbf p$, $\mathbf r=$ (point on line of action) $-$ (pivot $Q$). $|\boldsymbol\tau|=|\mathbf r||\mathbf F|\sin\theta$ (θ between $\mathbf r$ and $\mathbf F$). Check whether "none of the above" fits.
**Triple product**: $(\mathbf a\,\mathbf b\,\mathbf c)=\mathbf a\cdot(\mathbf b\times\mathbf c)=\det[\mathbf a;\mathbf b;\mathbf c]$; parallelepiped volume $=|\cdot|$; tetrahedron $\tfrac16|\cdot|$; $=0$ ⇔ coplanar/dependent. **Order:** cyclic keeps sign $(\mathbf a\,\mathbf b\,\mathbf c)=(\mathbf b\,\mathbf c\,\mathbf a)=(\mathbf c\,\mathbf a\,\mathbf b)$; swapping two flips it $(\mathbf b\,\mathbf a\,\mathbf c)=-(\mathbf a\,\mathbf b\,\mathbf c)$ (volume unchanged).
**Vector functions**: differentiate componentwise; $(\mathbf u\cdot\mathbf v)'=\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v'$, same for $\times$ (keep order). Chain-rule sign traps: $(\cos2t)'=-2\sin2t$.
**Parametric curves**: line through $A,B$: $\mathbf r(t)=\mathbf a+t(\mathbf b-\mathbf a)$ (direction $B-A$). Circle in plane $x=c$: $[c,\,y_0+r\cos t,\,z_0+r\sin t]$ (parallel to $yz$-plane). Ellipse $[a\cos t,b\sin t,0]$; helix $[a\cos t,a\sin t,ct]$. Eliminate $t$ to identify curve. $t^2$ in $y$ ⇒ $y$ quadratic in $x$ ⇒ opens up/down; $t^2$ in $x$ ⇒ opens left/right. Respect the $t$-range (a point needing $t$ outside it is not on the curve).
**Arc length**: $s=\int_a^b\sqrt{\mathbf r'\cdot\mathbf r'}\,dt$. Helix: $|\mathbf r'|=\sqrt{a^2+c^2}$, so $s=\sqrt{a^2+c^2}\,\Delta t$.
**Curvature / torsion:** $\kappa=\dfrac{|\mathbf r'\times\mathbf r''|}{|\mathbf r'|^3}$, $\tau=\dfrac{(\mathbf r'\,\mathbf r''\,\mathbf r''')}{|\mathbf r'\times\mathbf r''|^2}$; helix $\kappa=\frac{a}{a^2+c^2}$, $\tau=\frac{c}{a^2+c^2}$; circle radius $a$: $\kappa=1/a$. Tangent $\mathbf u=\mathbf r'/|\mathbf r'|$; velocity $\mathbf v=\mathbf r'$, speed $|\mathbf r'|$, acceleration $\mathbf a=\mathbf r''$.
**Chain rule:** $w=f(x(u,v),y(u,v))$: $w_u=f_xx_u+f_yy_u$.

## M4 Gradient, Divergence, Curl (Ch. 9.7–9.9)

**Gradient**: $\nabla f=[f_x,f_y,f_z]$. Points toward max increase, $|\nabla f|$ = max rate; $\nabla f\perp$ level surface $f=c$ (surface normal).
**Potential/electrostatics**: $f=1/r$, $r=\sqrt{x^2+y^2+z^2}$: $\nabla f=-\mathbf r/r^3$. Force along $\nabla f$. Quotient rule: $\nabla\frac{x^2-y^2}{x^2+y^2}=\frac{[4xy^2,\,-4x^2y]}{(x^2+y^2)^2}$; $\nabla\frac{x}{x^2+y^2}=\frac{[y^2-x^2,\,-2xy]}{(x^2+y^2)^2}$.
**Directional derivative**: $D_{\mathbf b}f=\dfrac{\mathbf b\cdot\nabla f}{|\mathbf b|}$ — **normalize $\mathbf b$**; if $\mathbf b$ is a field, evaluate $\mathbf b(P)$ first.
**Divergence**: $\operatorname{div}\mathbf v=\partial_xv_1+\partial_yv_2+\partial_zv_3$ (scalar). $=0$ ⇒ incompressible (source-free); $>0$ source, $<0$ sink. $\operatorname{div}\mathbf u=\operatorname{div}\mathbf v\not\Rightarrow\mathbf u=\mathbf v+\mathbf k$ (one scalar eq vs. componentwise vector equality; e.g. $[y,x,0]$ vs $\mathbf0$).
**Curl**: $\operatorname{curl}\mathbf v=\left[\partial_yv_3-\partial_zv_2,\;\partial_zv_1-\partial_xv_3,\;\partial_xv_2-\partial_yv_1\right]$. 2D field $[v_1,v_2,0]$: curl $=[0,0,\partial_xv_2-\partial_yv_1]$ (e.g. $[2y^2,5x,0]\to[0,0,5-4y]$). Rotation $\mathbf v=\boldsymbol\omega\times\mathbf r$ (e.g. $[-y,x,0]$): curl $=2\boldsymbol\omega$ ($[0,0,2]$). curl $=\mathbf0$: irrotational. Streamlines: solve $dx/v_1=dy/v_2=dz/v_3$.
**Identities**: $\operatorname{curl}(\nabla f)=\mathbf0$; $\operatorname{div}(\operatorname{curl}\mathbf v)=0$; $\nabla\cdot\nabla f=\nabla^2f=f_{xx}+f_{yy}+f_{zz}$ (Laplacian, ≠0 in general); $\nabla\times(\nabla\cdot\mathbf v)$ is meaningless. $\operatorname{div}(f\mathbf v)=f\operatorname{div}\mathbf v+\mathbf v\cdot\nabla f$; $\nabla^2(fg)=g\nabla^2f+2\nabla f\cdot\nabla g+f\nabla^2g$. Laplace's eq. $\nabla^2f=0$ (harmonic). ∇ = operator; ∇² = div grad (scalar).

## M5 Line Integrals, Double Integrals, Green (Ch. 10.1–10.5)

**Line integral**: $\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int F_1dx+F_2dy+F_3dz$. Curve $y=g(x)$: $\mathbf r=[t,g(t)]$. Segment $P\to Q$: $P+t(Q-P)$, $0\le t\le1$. Reversed direction → sign flips.
**Scalar / arc-length integral**: $\int_Cf\,ds=\int f(\mathbf r(t))|\mathbf r'(t)|dt$; $y=g(x)$: $ds=\sqrt{1+g'^2}\,dx$; vertical segment $ds=dy$. Direction-independent.
**Path independence**: equivalent (simply connected domain): $\mathbf F=\nabla f$ ⇔ $\oint=0$ ⇔ $\operatorname{curl}\mathbf F=\mathbf0$ ⇔ $F_1dx+F_2dy+F_3dz$ exact. Exactness tests: $\partial F_3/\partial y=\partial F_2/\partial z$, $\partial F_1/\partial z=\partial F_3/\partial x$, $\partial F_2/\partial x=\partial F_1/\partial y$. Find $f$: integrate $F_1$ in $x$, fix "constant" $g(y,z)$ by the other components. Pitfall: $[-y,x]/(x^2+y^2)$ has curl 0 but $\oint_{|z|=1}=2\pi$ (domain not simply connected).
**Double integrals**: sketch region; find intersections; choose order so bounds are single curves ("left to right": $x$ from left curve to right curve, $dx\,dy$). Volume under $z=f(x,y)$: $\iint_Rf\,dA$.
**Change of variables / Jacobian:** $\iint f\,dx\,dy=\iint f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$; polar $dA=r\,dr\,d\theta$.

**Common regions → coordinates** ($x^2+y^2$ appears → polar/cylindrical):

| Region | Substitution | Bounds | $dA$ / $dV$ |
|---|---|---|---|
| Disk $x^2+y^2\le a^2$ | $x=r\cos\theta,\ y=r\sin\theta$ | $0\le r\le a,\ 0\le\theta\le2\pi$ | $r\,dr\,d\theta$ |
| Annulus | polar | $a\le r\le b$ | $r\,dr\,d\theta$ |
| Half-disk $y\ge0$ / quarter (Q1) | polar | $\theta\in[0,\pi]$ / $[0,\frac\pi2]$ | $r\,dr\,d\theta$ |
| Disk centered $(h,k)$ | $x=h+r\cos\theta,\ y=k+r\sin\theta$ | $0\le r\le a$ | $r\,dr\,d\theta$ |
| $x^2+y^2\le2ax$ (origin on edge) | polar | $0\le r\le2a\cos\theta,\ \lvert\theta\rvert\le\frac\pi2$ | $r\,dr\,d\theta$ |
| Ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$ | $x=ar\cos\theta,\ y=br\sin\theta$ | $0\le r\le1$ | $ab\,r\,dr\,d\theta$ |
| Cylinder $r\le a,\ 0\le z\le h$ | cylindrical | $0\le r\le a,\ 0\le z\le h$ | $r\,dz\,dr\,d\theta$ |
| Under paraboloid $0\le z\le c-x^2-y^2$ | cylindrical | $0\le z\le c-r^2,\ 0\le r\le\sqrt c$ | $r\,dz\,dr\,d\theta$ |
| Cone $\sqrt{x^2+y^2}\le z\le h$ | cylindrical | $r\le z\le h,\ 0\le r\le h$ | $r\,dz\,dr\,d\theta$ |
| Ball $\rho\le a$ | $(\rho\sin\phi\cos\theta,\rho\sin\phi\sin\theta,\rho\cos\phi)$ | $\rho\le a,\ \phi\in[0,\pi]$ | $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ |

Boundary circle ccw: $\mathbf r(t)=[h+a\cos t,\ k+a\sin t]$, $0\le t\le2\pi$ (cw: $t\to-t$). $\int_0^{2\pi}\cos^2=\int_0^{2\pi}\sin^2=\pi$, $\int_0^{2\pi}\sin\cos=0$.

**Mass/moments**: $M=\iint f\,dA$; $\bar x=\frac1M\iint xf\,dA$; $I_x=\iint y^2f\,dA$, $I_y=\iint x^2f\,dA$, $I_0=I_x+I_y$. Symmetric trapezoid (base $a$ at $y=0$, top $b$ at $y=h$): $I_y=\frac{h(a^4-b^4)}{48(a-b)}$.
**Green's theorem**: $\iint_R\left(\frac{\partial F_2}{\partial x}-\frac{\partial F_1}{\partial y}\right)dx\,dy=\oint_C(F_1dx+F_2dy)$, $C$ **ccw** (region on left). Area $=\frac12\oint(x\,dy-y\,dx)$. Disk radius $a$: $\iint c\,dA=c\pi a^2$. **Disk/annulus → polar; clockwise $C$ → negate;** $\iint y^2dA=\iint x^2dA=\pi a^4/4$. Work $W=\oint\mathbf F\cdot d\mathbf r$.
**Normal derivative**: $\oint_C\frac{\partial w}{\partial n}ds=\iint_R\nabla^2w\,dA$ (outward normal, ccw).
**Surface representations**: $\mathbf r(u,v)$, normal $\mathbf N=\mathbf r_u\times\mathbf r_v$, unit $\mathbf n=\mathbf N/|\mathbf N|$. Implicit $g=0$: $\mathbf N=\nabla g$. Graph $z=f(x,y)$: $\mathbf N=[-f_x,-f_y,1]$. Plane $ax+by+cz=d$: $\mathbf N\parallel[a,b,c]$ (any multiple); $\mathbf r=[u,v,(d-au-bv)/c]$.

| Surface | $\mathbf r(u,v)$ | $\mathbf N=\mathbf r_u\times\mathbf r_v$ |
|---|---|---|
| Cylinder $x^2+y^2=a^2$ | $[a\cos u,a\sin u,v]$ | $[a\cos u,a\sin u,0]$ |
| Cylinder $y^2+z^2=a^2$ | $[v,a\cos u,a\sin u]$ | $[0,a\cos u,a\sin u]$ |
| Sphere radius $a$ | $[a\cos v\cos u,a\cos v\sin u,a\sin v]$ | $a\cos v\,\mathbf r$ |
| Cone $z=\sqrt{x^2+y^2}$ | $[u\cos v,u\sin v,u]$ | $[-u\cos v,-u\sin v,u]$ |
| Ell. cone $z=\sqrt{x^2+4y^2}$ | $[u\cos v,\tfrac12u\sin v,u]$ | $\propto[-2u\cos v,-4u\sin v,2u]$ |
| Paraboloid $z=x^2+y^2$ | $[u\cos v,u\sin v,u^2]$ | $[-2u^2\cos v,-2u^2\sin v,u]$ |

## M6 Surface Integrals, Gauss, Stokes (Ch. 10.6–10.9)

**Flux**: $\iint_S\mathbf F\cdot\mathbf n\,dA=\iint_R\mathbf F(\mathbf r(u,v))\cdot\mathbf N(u,v)\,du\,dv$ (use un-normalized $\mathbf N$). Orientation: choose $\mathbf N$ direction asked (e.g. upward/outward); opposite normal → sign flips. **Check:** after $\mathbf N=\mathbf r_u\times\mathbf r_v$, plug in one point — does $\mathbf N$ point the required way? If not, negate (e.g. bowl $z=x^2+y^2$: $\mathbf r_u\times\mathbf r_v$ points up = inward). **Flat faces:** on $z=c$, $\mathbf n=\pm\mathbf k$ ⇒ $\mathbf F\cdot\mathbf n=\pm F_3(x,y,c)$, flux $=\pm\iint F_3\,dA$. Open-surface flux $=$ (Gauss total) $-$ (flat faces).
**Scalar surface integral / mass / moment**: $\iint_SG\,dA=\iint_RG(\mathbf r)\,|\mathbf N|\,du\,dv$. Moment of inertia about axis $B$: $I_B=\iint\sigma\,d^2\,dA$, $d$ = distance to axis (axis $\parallel x$ through $(y,z)=(0,c)$: $d^2=y^2+(z-c)^2$). Surface area $=\iint|\mathbf N|du\,dv$.
**Triple integrals**: mass $=\iiint\sigma\,dV$; separable box: product of 1-D integrals ($\int_0^a x\,dx=a^2/2$…). Cylindrical $dV=r\,dr\,d\theta\,dz$ (axis may be $y$: $x=r\cos\theta$, $z=r\sin\theta$). Spherical: $dV=r^2\sin\phi\,dr\,d\phi\,d\theta$ (polar angle $\phi$) — Kreyszig uses latitude $v$: $dV=r^2\cos v\,dr\,du\,dv$.
**Divergence theorem (Gauss)**: $\iiint_T\operatorname{div}\mathbf F\,dV=\iint_S\mathbf F\cdot\mathbf n\,dA$, $S$ closed, $\mathbf n$ outward. Cone $x^2+y^2\le4z^2$, $0\le z\le2$: $[r\cos v,r\sin v,u]$, $0\le r\le2u$. Interpretation: div = source density; heat flow $\mathbf v=-K\nabla U$, $\partial U/\partial t=c^2\nabla^2U$. $\iint\mathbf r\cdot\mathbf n\,dA=3V$.

**Recipe — flux through PART of a closed surface** (cone side, bowl, cylinder side, dome):

1. **List every boundary piece** of the solid $T$ (table below). A parametrization $\mathbf r(u,v)$ of the curved part never covers a flat cap — at the edge it traces the rim *circle*, not the *disk*.
2. **Total (Gauss):** $\iiint_T\operatorname{div}\mathbf F\,dV$; cylindrical $dV=r\,dz\,dr\,d\theta$, $z$-bounds = the two surfaces.
3. **Each flat cap** $z=c$: top → $\mathbf n=+\mathbf k$, flux $=+\iint F_3(x,y,c)\,dA$; bottom → $\mathbf n=-\mathbf k$, flux $=-\iint F_3\,dA$. $F_3$ constant on the cap ⇒ flux $=\pm F_3\cdot$(area).
4. **Wanted piece = total − (sum of caps).**
5. *(Optional check)* direct $\iint\mathbf F(\mathbf r)\cdot\mathbf N\,du\,dv$, with $\mathbf N$ flipped to point outward.

| Solid | Boundary pieces |
|---|---|
| Cylinder $r\le a,\ 0\le z\le h$ | side + top disk + bottom disk |
| Under paraboloid $0\le z\le c-r^2$ | paraboloid cap + base disk $z=0$ |
| Bowl $r^2\le z\le c$ | bowl + lid $z=c$ |
| Cone $r\le z\le h$ | slanted side + lid $z=h$ |
| Hemisphere $\rho\le a,\ z\ge0$ | dome + base disk $z=0$ |

**Worked ex:** $\mathbf F=[xz,\ yz,\ 1]$, cone $\sqrt{x^2+y^2}\le z\le3$. $\operatorname{div}\mathbf F=2z$. Total $=\int_0^{2\pi}\!\int_0^3\!\int_r^3 2z\,r\,dz\,dr\,d\theta=\frac{81\pi}2$. Lid $z=3$: $F_3=1$, flux $=1\cdot9\pi$. Side $=\frac{81\pi}2-9\pi=\frac{63\pi}2$.

**Stokes**: $\iint_S(\operatorname{curl}\mathbf F)\cdot\mathbf n\,dA=\oint_C\mathbf F\cdot\mathbf r'(s)\,ds$; orientation right-hand rule (thumb along $\mathbf n$, fingers along $C$). Steps: curl $\mathbf F$ → parametrize $S$ → $\mathbf N$ → $\iint(\operatorname{curl}\mathbf F)(\mathbf r)\cdot\mathbf N\,du\,dv$. Sign depends on chosen $\mathbf N$/direction of $C$; with $\mathbf N=\mathbf r_u\times\mathbf r_v$ as in table. Physical: $(\operatorname{curl}\mathbf v)\cdot\mathbf n$ = circulation per unit area; curl $=2\times$angular velocity. Stokes ⊃ Green ($\mathbf n=\mathbf k$).

## M7 Complex Numbers & Analytic Functions (Ch. 13.1–13.4)

**Arithmetic**: $\frac{z_1}{z_2}=\frac{z_1\bar z_2}{|z_2|^2}$; $z\bar z=|z|^2$; $\operatorname{Re}z=\frac{z+\bar z}2$, $\operatorname{Im}z=\frac{z-\bar z}{2i}$; $\overline{z_1/z_2}=\bar z_1/\bar z_2$, $\overline{z_1z_2}=\bar z_1\bar z_2$; $|z_1/z_2|=|z_1|/|z_2|$. Note $\operatorname{Re}(1/w)\ne1/\operatorname{Re}w$. $\operatorname{Re}z$ and $\operatorname{Im}z$ are **real**: $\operatorname{Im}(a+bi)=b$ (no $i$). $\frac1{a+bi}=\frac{a-bi}{a^2+b^2}$.
**Polar**: $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$, $r=|z|$, $\operatorname{Arg}z\in(-\pi,\pi]$ (use quadrant! $\arctan(y/x)$ alone fails for $x<0$). Multiply: moduli ×, args +; divide: ÷, −. De Moivre $z^n=r^ne^{in\theta}$.
**Roots**: $\sqrt[n]z=\sqrt[n]r\,e^{i(\theta+2k\pi)/n}$, $k=0..n-1$; regular $n$-gon on circle radius $\sqrt[n]r$, spaced $2\pi/n$.
**Quadratic**: $z=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ with complex sqrt: $\sqrt{a+ib}=\pm\left(\sqrt{\tfrac{|w|+a}{2}}+i\,\operatorname{sgn}(b)\sqrt{\tfrac{|w|-a}{2}}\right)$. Check: sum $=-b/a$, product $=c/a$.
**Inequalities:** $|z_1+z_2|\le|z_1|+|z_2|$; $|z_1+z_2|\ge\big||z_1|-|z_2|\big|$.
**Regions:** $|z-a|<\rho$ open disk; $\rho_1<|z-a|<\rho_2$ annulus; $\operatorname{Re}z>c$ half-plane; domain = open + connected.
**Function values**: substitute, expand $u+iv$. **Derivative**: usual rules (chain, quotient) in $z$.
**Analyticity / Cauchy–Riemann**: analytic ⇔ $u_x=v_y$, $u_y=-v_x$ (with continuous partials). Polar: $u_r=\frac1rv_\theta$, $v_r=-\frac1ru_\theta$. $f'=u_x+iv_x$. Quick test: expressible in $z$ only (no $\bar z$, $|z|$, $\operatorname{Re}z$) → analytic where defined. $e^x(\cos y-i\sin y)=e^{\bar z}$ ✗; $z\bar z$ ✗ (only diff. at 0); $\ln|z|+i\operatorname{Arg}z=\operatorname{Ln}z$ ✓ (off cut); rational ✓ away from zeros of denominator.
**Harmonic & conjugate**: analytic ⇒ $u,v$ harmonic ($\nabla^2=0$). Given $u$: $v=\int u_x\,dy+h(x)$, fix $h$ via $v_x=-u_y$. Given $v$: $u=\int v_y\,dx+k(y)$, $u_y=-v_x$. Identify $f$ by setting $y=0$ ($f(x)=u(x,0)+iv(x,0)$, then $x\to z$). $v=xy\Rightarrow f=\frac12z^2+C$ ($C$ real); $u=bxy\Rightarrow v=\frac b2(y^2-x^2)$, $f=-\frac{ib}2z^2$; $ax^3$ harmonic only if $a=0$.

## M8 Elementary Complex Functions (Ch. 13.5–13.7)

**Key terms:**
- **Modulus** $|z|=\sqrt{x^2+y^2}$.
- **Argument** $\arg z$: any $\theta$ with $z=|z|e^{i\theta}$; multivalued ($+2n\pi$).
- **Principal argument** $\operatorname{Arg}z\in(-\pi,\pi]$: $x>0$: $\arctan\frac yx$; $x<0,y\ge0$: $\arctan\frac yx+\pi$; $x<0,y<0$: $\arctan\frac yx-\pi$; $x=0$: $\pm\frac\pi2$.
- **Principal value**: the single value using $\operatorname{Arg}$ ($n=0$); capital letter ($\operatorname{Ln}$, $\operatorname{Arg}$) = principal.
- **$\ln z$ vs $\operatorname{Ln}z$**: $\ln z=\ln|z|+i(\operatorname{Arg}z+2n\pi)$ (all values); $\operatorname{Ln}z=\ln|z|+i\operatorname{Arg}z$. $\operatorname{Re}\operatorname{Ln}z=\ln|z|$, $\operatorname{Im}=\operatorname{Arg}z$; **$|\operatorname{Ln}z|=\sqrt{(\ln|z|)^2+(\operatorname{Arg}z)^2}\ne\ln|z|$**.
- **Branch cut**: where the principal value jumps — $\operatorname{Ln}$, $\operatorname{Arg}$: negative real axis (and $0$).
- **Periods**: $e^z,\sinh,\cosh$: $2\pi i$; $\sin,\cos$: $2\pi$.
- **Entire** = analytic on all of $\mathbb C$.

**Exponential**: $e^z=e^x(\cos y+i\sin y)$; $|e^z|=e^x$, $\arg e^z=y$; period $2\pi i$; $e^z\ne0$; entire. Euler: $e^{i\theta}=\cos\theta+i\sin\theta$; $e^{i\pi}=-1$.
**Solve $e^z=w$**: $z=\ln|w|+i(\operatorname{Arg}w+2n\pi)$. $\ln z=a+ib\Rightarrow z=e^ae^{ib}$.
**Trig/hyperbolic**: $\cos z=\frac{e^{iz}+e^{-iz}}2$, $\sin z=\frac{e^{iz}-e^{-iz}}{2i}$; $\cos z=\cos x\cosh y-i\sin x\sinh y$; $\sin z=\sin x\cosh y+i\cos x\sinh y$; $|\cos z|^2=\cos^2x+\sinh^2y$; $|\sin z|^2=\sin^2x+\sinh^2y$. $\cosh z=\cos iz$, $\sinh z=-i\sin iz$; $\cos iy=\cosh y$, $\sin iy=i\sinh y$. Unbounded on $\mathbb C$; zeros of $\sin,\cos$ only real; zeros of $\sinh z$: $n\pi i$, $\cosh z$: $(n+\frac12)\pi i$. All entire.
**Solve $\cos z=w$, $\sin z=w$**: real $w>1$: $\cos z=w\Rightarrow z=2n\pi\pm i\operatorname{arccosh}w$; $\sin z=w\Rightarrow z=\frac\pi2+2n\pi\pm i\operatorname{arccosh}w$. $\operatorname{arccosh}w=\ln(w+\sqrt{w^2-1})$. General: $\arccos z=-i\ln(z+\sqrt{z^2-1})$, $\arcsin z=-i\ln(iz+\sqrt{1-z^2})$ (or solve quadratic in $e^{iz}$).
**Logarithm**: $\ln z=\ln|z|+i(\operatorname{Arg}z+2n\pi)$ (multivalued); principal $\operatorname{Ln}z$: $n=0$, $-\pi<\operatorname{Arg}\le\pi$. $\operatorname{Ln}z$ analytic except $0$ and negative real axis (branch cut); $(\operatorname{Ln}z)'=1/z$. $\operatorname{Ln}(z_1z_2)\ne\operatorname{Ln}z_1+\operatorname{Ln}z_2$ in general. $\operatorname{Ln}(-1)=\pi i$, $\operatorname{Ln}i=\frac{\pi i}2$.
**General power**: $z^c=e^{c\ln z}$, principal value $e^{c\operatorname{Ln}z}$. $i^i=e^{-\pi/2}$; $i^{i/2}=e^{-\pi/4}$.
**Entire** = analytic on all of $\mathbb C$ (polynomials, $e^z$, $\sin$, $\cos$, $\sinh$, $\cosh$); not $\operatorname{Ln}$, $\tan$, rational with poles.

**Trig & hyperbolic calculus** (same rules for complex $z$):

| $f$ | $f'$ | $\int f$ |
|---|---|---|
| $\sin x$ | $\cos x$ | $-\cos x$ |
| $\cos x$ | $-\sin x$ | $\sin x$ |
| $\tan x$ | $\sec^2x$ | $-\ln\lvert\cos x\rvert$ |
| $\cot x$ | $-\csc^2x$ | $\ln\lvert\sin x\rvert$ |
| $\sec x$ | $\sec x\tan x$ | $\ln\lvert\sec x+\tan x\rvert$ |
| $\csc x$ | $-\csc x\cot x$ | $-\ln\lvert\csc x+\cot x\rvert$ |
| $\sinh x$ | $\cosh x$ | $\cosh x$ |
| $\cosh x$ | $\sinh x$ (no minus) | $\sinh x$ |
| $\tanh x$ | $\operatorname{sech}^2x$ | $\ln\cosh x$ |
| $\sin^2x$ | $\sin2x$ | $\frac x2-\frac{\sin2x}4$ |
| $\cos^2x$ | $-\sin2x$ | $\frac x2+\frac{\sin2x}4$ |
| $\arcsin x$ / $\arccos x$ | $\pm\frac1{\sqrt{1-x^2}}$ | |
| $\arctan x$ | $\frac1{1+x^2}$ | |
| $\operatorname{arsinh}x$ / $\operatorname{arcosh}x$ | $\frac1{\sqrt{x^2+1}}$ / $\frac1{\sqrt{x^2-1}}$ | |
| $\operatorname{artanh}x$ | $\frac1{1-x^2}$ | |

Identities: $\sin^2+\cos^2=1$; $\cosh^2-\sinh^2=1$; $\sin2x=2\sin x\cos x$; $\cos2x=\cos^2x-\sin^2x$; $\cos^2x=\frac{1+\cos2x}2$, $\sin^2x=\frac{1-\cos2x}2$; $\cos iy=\cosh y$, $\sin iy=i\sinh y$.

## M9 Complex Integration (Ch. 14)

**Paths**: segment $z_1\to z_2$: $z(t)=z_1+t(z_2-z_1)$, $0\le t\le1$; $z(t)=a+bt$: start $a$, direction $b$. Circle ccw: $z=z_0+re^{it}$, $0\le t\le2\pi$; clockwise: $z_0+re^{-it}$ (e.g. $x=\cos t,y=-\sin t$; $x=\sin t,y=\cos t$; $t\mapsto2t$ on $[0,\pi)$ still one loop). Check radius & direction via $t=0$ and small $t$. Swapping $\sin\leftrightarrow\cos$ reverses direction; one loop ⇔ angle changes by exactly $2\pi$.
**Integration by path**: $\int_Cf\,dz=\int_a^bf(z(t))\,z'(t)\,dt$. Piecewise: sum pieces. Upper unit semicircle: $\int\operatorname{Re}z\,dz=\frac{\pi i}2$.
**Basic result:** $\oint_{|z-z_0|=r,\text{ ccw}}(z-z_0)^m\,dz=2\pi i$ if $m=-1$, else $0$.
**Indefinite integration**: $f$ analytic in simply connected $D$ ⇒ $\int_{z_1}^{z_2}f\,dz=F(z_2)-F(z_1)$, path independent; e.g. $\int_0^{1+i}e^zdz=e^{1+i}-1$.
**ML-inequality:** $\left|\int_Cf\,dz\right|\le ML$ ($|f|\le M$ on $C$, $L$ = length).
**Cauchy's integral theorem**: $f$ analytic in simply connected $D$ ⇒ $\oint_Cf\,dz=0$ for closed $C$ in $D$. Check zeros of denominators (e.g. $\coth\frac z2$: $\sinh\frac z2=0$ at $z=2n\pi i$) vs. contour. Deformation: integral unchanged when path deformed without crossing singularities.
**Cauchy's integral formula**: $\oint_C\frac{f(z)}{z-z_0}dz=2\pi if(z_0)$, $z_0$ inside, $f$ analytic. Factor denominator, keep only factors inside $C$ in the $(z-z_0)$ slot; e.g. $\frac{z^2}{z^2-1}$, only $z=1$ inside: $2\pi i\cdot\frac{z^2}{z+1}|_1=\pi i$. Two poles inside → partial fractions or residues.
**Derivatives**: $\oint_C\frac{f(z)}{(z-z_0)^{n+1}}dz=\frac{2\pi i}{n!}f^{(n)}(z_0)$. Pull out constants: $\frac{1}{(2z-1)^6}=\frac{1}{64(z-\frac12)^6}$.
**Theorems:** Cauchy inequality $|f^{(n)}(z_0)|\le\frac{n!M}{r^n}$ ($|f|\le M$ on $|z-z_0|=r$). Liouville: bounded entire ⇒ constant. Morera: $f$ continuous in simply connected $D$ and $\oint f\,dz=0$ for every closed path ⇒ $f$ analytic.

## M10 Power & Taylor Series (Ch. 15)

**Sequences**: $z_n\to c$ ⇔ $\operatorname{Re},\operatorname{Im}$ converge. $|z_n|\to0$ ⇒ $z_n\to0$. $c^n/n!\to0$ for any $c$; convergent ⇒ bounded, single limit point.
**Series tests**: divergence test ($z_n\not\to0$ ⇒ div.); $a_n\to0$ is necessary not sufficient (e.g. $\frac{n+i}{3n^2+2i}\sim\frac1{3n}$ diverges by comparison with harmonic). Ratio: $L=\lim|z_{n+1}/z_n|$: $<1$ abs. conv., $>1$ div., $=1$ no conclusion. Root: $L=\lim\sqrt[n]{|z_n|}$ same rule. $\lim(1+1/n)^n=e$ ⇒ $\frac{n!}{n^n}$ ratio $\to1/e$.
**Radius of convergence**: $\sum a_n(z-z_0)^n$ converges in $|z-z_0|<R$, diverges outside. $R=\lim|a_n/a_{n+1}|$ (Cauchy–Hadamard) $=1/\lim\sqrt[n]{|a_n|}$. Center from $(z-z_0)$: $(z+1)^n$ → $z_0=-1$. Series in $(z-z_0)^{2n}$: $R=\sqrt{\lim|a_n/a_{n+1}|}$. Handy: $\sum c^n(z-z_0)^n$: $R=1/|c|$; $\frac{n^n}{n!}$: $1/e$; $\frac{(3n)!}{2^n(n!)^3}$: $2/27$; $1/n!$: $\infty$; $n!$: $0$.
**Properties:** termwise differentiation/integration keep $R$; identity (uniqueness) theorem: two power series with the same center equal on a set accumulating at center ⇒ same coefficients; sum is analytic inside $R$; every power series with $R>0$ is the Taylor series of its sum.
**Taylor**: $f(z)=\sum\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n$; $R$ = distance from $z_0$ to **nearest singularity** (entire ⇒ $\infty$; polynomial = finite sum). Prefer known series + substitution/partial fractions over derivatives.
**Standard series:**
$\frac1{1-z}=\sum z^n$ ($|z|<1$); $\frac1{1+z}=\sum(-1)^nz^n$; $\frac1{(1+z)^2}=\sum(-1)^n(n+1)z^n$; $(1+z)^m=\sum\binom mnz^n$, $\binom mn=\frac{m(m-1)\cdots(m-n+1)}{n!}$;
$e^z=\sum\frac{z^n}{n!}$; $\cos z=\sum\frac{(-1)^nz^{2n}}{(2n)!}$; $\sin z=\sum\frac{(-1)^nz^{2n+1}}{(2n+1)!}$; $\cosh z=\sum\frac{z^{2n}}{(2n)!}$; $\sinh z=\sum\frac{z^{2n+1}}{(2n+1)!}$; $\operatorname{Ln}(1+z)=z-\frac{z^2}2+\frac{z^3}3-\cdots$; $\arctan z=z-\frac{z^3}3+\cdots$; $\sin^2z=\frac{1-\cos2z}2=z^2-\frac{z^4}3+\frac{2z^6}{45}-\frac{z^8}{315}+\cdots$.
**Recentering $1/z$ at $z_0$:** $\frac1z=\frac{1}{z_0}\cdot\frac{1}{1+(z-z_0)/z_0}=\sum_{n\ge0}\frac{(-1)^n(z-z_0)^n}{z_0^{n+1}}$, $|z-z_0|<|z_0|$ (so $R=|z_0|$, e.g. $z_0=2i$: $R=2$). $\frac1{z^2}=\sum\binom{-2}{n}\frac{(z-z_0)^n}{z_0^{n+2}}$. Composition: $e^{z(z-2)}=e^{-1}e^{(z-1)^2}$. **General $\frac1{c-z}$ about $z_0$:** $\frac1{(c-z_0)-(z-z_0)}=\sum_{n\ge0}\frac{(z-z_0)^n}{(c-z_0)^{n+1}}$, $R=|c-z_0|$ (check: at $z=z_0$ the denominator is $c-z_0$).
**Partial fractions:** $\frac{z+2}{1-z^2}=\frac{3/2}{1-z}+\frac{1/2}{1+z}=(z+2)\sum z^{2n}=2+z+2z^2+z^3+\cdots$, $R=1$.

## M11 Laurent Series, Zeros, Singularities (Ch. 16.1–16.2)

**Laurent**: $f=\sum_{n\ge0}a_n(z-z_0)^n+\sum_{n\ge1}\frac{b_n}{(z-z_0)^n}$ in annulus $r<|z-z_0|<R$; unique per annulus; different annuli → different series. Get via known series: substitute $1/z$ into $e^w$ ($e^{-1/z^2}=\sum\frac{(-1)^n}{n!}z^{-2n}$), divide Taylor series by $z^k$ ($\frac{\sin\pi z}{z^2}=\frac\pi z-\frac{\pi^3z}6+\cdots$), shift: $\frac{e^{az}}{z-b}=e^{ab}\sum\frac{a^n(z-b)^{n-1}}{n!}$. Product of series: $\frac{e^z}{z^2(1-z)}=z^{-2}(1+z+\tfrac{z^2}{2}+\cdots)(1+z+z^2+\cdots)$.
**Geometric in two annuli**: $\frac1{z-a}=-\frac1a\sum\left(\frac za\right)^n$ for $|z|<|a|$; $=\sum\frac{a^n}{z^{n+1}}$ for $|z|>|a|$. Recentered $1/z$ for $|z-z_0|>|z_0|$: $\sum_{n\ge0}\frac{(-1)^nz_0^n}{(z-z_0)^{n+1}}$ (e.g. $z_0=1$: $(z-1)^{-1}-(z-1)^{-2}+(z-1)^{-3}-\cdots$). Multiple poles: partial fractions, expand each in the given annulus.
**Zeros**: order $n$ ⇔ $f(z_0)=\cdots=f^{(n-1)}(z_0)=0\ne f^{(n)}(z_0)$; $(g)^k$ with simple zeros → order $k$ zeros. Zeros of analytic $f\not\equiv0$ are isolated. $e^{z^2}-1=0\Rightarrow z^2=2n\pi i\Rightarrow z=\pm\sqrt{|n|\pi}(1\pm i)$ ($n\gtrless0$; $n=1$: $\pm\sqrt\pi(1+i)$) ($z=0$: zero of order 2). $z^4=81\Rightarrow\pm3,\pm3i$.
**Zeros ↔ poles:** First list **all** numerator zeros ($\sin z$: every $n\pi$; $1-\cos z$: every $2n\pi$, order 2), then compare orders at each denominator root. $f$ zero of order $n$ at $z_0$ ⇒ $1/f$ pole of order $n$. $p/q$ with $p(z_0)\ne0$, $q$ zero order $m$ ⇒ pole order $m$. If $p$ also vanishes, cancel orders (may be removable). **Removable needs the numerator to vanish at least as fast as the denominator** ($p(z_0)\ne0$ over $q(z_0)=0$ ⇒ always a pole, never removable).
**Classification:** removable (e.g. $\frac{\sin z}z$ at 0), pole order $m$ ($|f|\to\infty$), essential ($e^{1/z}$, $\sin\frac1z$ at 0; Picard: takes every value except ≤1 infinitely often near it).
**Point at ∞ / Riemann sphere**: study $g(w)=f(1/w)$ at $w=0$. Polynomial degree $n$: pole order $n$ at ∞; $e^z,\sin z,\cos z$: essential at ∞; $\tan\pi z$: poles $z=n+\frac12$ accumulate at ∞ (course key: "essential singularity at infinity"). Entire & analytic at ∞ ⇒ constant. Riemann sphere: stereographic projection, $\infty$ ↔ north pole.

## M12 Residue Integration (Ch. 16.3–16.4)

**Residue** = $b_1$ = coefficient of $(z-z_0)^{-1}$ in Laurent series at $z_0$.
| Situation | $\operatorname{Res}_{z_0}f$ |
|---|---|
| Simple pole | $\lim_{z\to z_0}(z-z_0)f(z)$ |
| $f=p/q$, $q$ simple zero, $p(z_0)\ne0$ | $p(z_0)/q'(z_0)$ |
| Pole of order $m$ | $\frac1{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\left[(z-z_0)^mf(z)\right]$ |
| Essential / anything | read $b_1$ from Laurent series |
| Removable | 0 |

 Pitfalls: in $p/q'$ use $q'(z)$, not $q$ with factor removed incorrectly ($\frac{15z+9}{z^3-9z}$: $q'=3z^2-9$; Res $=-1,3,-2$). $e^{-1/(z-1)}$: Res $=-1$. $e^{2/z}$: Res $=2$.
**Residue theorem**: $\oint_Cf\,dz=2\pi i\sum_{\text{inside}}\operatorname{Res}$ (ccw). Check membership: distance from circle center $<$ radius (be careful near boundary, e.g. $\sqrt{10}=3.162<3.2$). Read the question: "sum of poles" ≠ "sum of residues"; $\frac1i\oint$ removes the $i$. **All poles enclosed, rational $p/q$ with $\deg q\ge\deg p+2$** ⇒ residues sum to 0 ⇒ $\oint=0$ (not by Cauchy! e.g. $\frac{15z+9}{z^3-9z}$ on $|z|=4$: $-1+3-2=0$).
**Quick zero checks:** if $\deg q\ge\deg p+2$ and **all** poles inside $C$, $\sum\operatorname{Res}=0$ ⇒ $\oint=0$. $\operatorname{Res}_\infty f=-\operatorname{Res}_{w=0}\frac{1}{w^2}f(\frac1w)$; sum of all residues incl. ∞ $=0$.
**Trig integrals**: $\int_0^{2\pi}\frac{d\theta}{1+\sin^2\theta}$: $\to\oint\frac{4iz\,dz}{z^4-6z^2+1}$; poles $\pm(\sqrt2\pm1)$, inside: $\pm(\sqrt2-1)$; value $\pi\sqrt2$. Handy: $\int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\int_0^{2\pi}\frac{d\theta}{a+b\sin\theta}=\frac{2\pi}{\sqrt{a^2-b^2}}$ ($a>|b|$).
**Improper rational**: close in UHP; semicircle contribution →0 when $\deg q\ge\deg p+2$. $\int\frac{dx}{x^2+b^2}=\frac\pi b$; $\int\frac{dx}{((x-a)^2+b^2)^2}=\frac{\pi}{2b^3}$; $\int\frac{dx}{1+x^4}=\frac{\pi}{\sqrt2}$; $\int\frac{dx}{1+4x^4}=\frac\pi2$ (UHP poles $\frac12(\pm1+i)$, Res $=\frac1{16z_0^3}$). Only UHP poles count (not their conjugates).
**Fourier integrals:** $\int_{-\infty}^\infty\frac{\cos x}{x^2+1}dx=\frac\pi e$ (formula in decision block); use $e^{isz}$, never $\cos sz$ (unbounded in UHP).
**Cauchy principal value**: $\mathrm{PV}\int=\lim_{R\to\infty}\int_{-R}^R$ and symmetric excision around real simple poles; $\mathrm{PV}=2\pi i\sum_{\text{UHP}}\operatorname{Res}+\pi i\sum_{\text{real}}\operatorname{Res}$. Shortcut: partial fractions in $x^2$: $\mathrm{PV}\int\frac{dx}{x^2-a^2}=0$, $\int\frac{dx}{x^2+b^2}=\frac\pi b$ (e.g. $\frac{x^2}{x^4-1}=\frac12[\frac1{x^2+1}+\frac1{x^2-1}]\to\frac\pi2$; $\frac1{x^4+3x^2-4}\to-\frac\pi{10}$; $\frac{x}{8-x^3}\to-\frac{\pi}{2\sqrt3}$).

## M13 Conformal Mapping (Ch. 17)

**Conformal** = angle-preserving (magnitude & sense). $w=f(z)$ analytic is conformal where $f'(z)\ne0$. **Non-conformal points**: critical points $f'(z)=0$ (plus points where $f$ isn't analytic, e.g. poles). At a zero of $f'$ of order $k-1$, angles are multiplied by $k$. $z^2+z^{-2}$: $f'=2z-2z^{-3}=0\Rightarrow z^4=1$; $e^{g(z)}$: $f'=g'e^{g}=0\Leftrightarrow g'=0$.
**Magnification ratio**: $M=|f'(z)|$ (local scale factor); Jacobian $J=|f'(z)|^2$ (area factor). $w=z^n$: $M=n|z|^{n-1}$; $w=1/z^2$: $M=2/|z|^3$. $M=1$ ⇒ solve for $|z|$; $M>1$ expands, $M<1$ contracts.
**Standard maps**:
| $w$ | Effect |
|---|---|
| $z^2$ | angles at 0 doubled; $\lvert z\rvert=r\to\lvert w\rvert=r^2$; $x,y$ lines → parabolas; $u=x^2-y^2$, $v=2xy$ (hyperbola level curves); UHP → $w$-plane minus $u\ge0$ |
| $z^n$ | sector $0\le\theta\le\pi/n$ → UHP |
| $e^z$ | $x=c\to$ circle $\lvert w\rvert=e^c$; $y=c\to$ ray $\arg w=c$; strip $0\le y\le\pi$ → UHP; period strip $0\le y<2\pi$ → $\mathbb C\setminus\{0\}$ |
| $\operatorname{Ln}z$ | inverse of $e^z$: UHP → strip $0<v<\pi$ |
| $\sin z$ | half-strip $-\frac\pi2\le x\le\frac\pi2$, $y\ge0$ → UHP; $\cos z=\sin(z+\frac\pi2)$ |
| $1/z$ | inversion + reflection; circles/lines → circles/lines; $\lvert z\rvert=1$ fixed setwise |
| $z$ | identity (grid unchanged) |

**Möbius / linear fractional**: $w=\frac{az+b}{cz+d}$, $ad-bc\ne0$; composition of translation, rotation-dilation, inversion; maps extended plane 1-1 onto itself; circles & lines → circles & lines (CAS plots: families of circles through common points ⇒ Möbius). $z=-d/c\mapsto\infty$, $\infty\mapsto a/c$. Inverse $z=\frac{dw-b}{-cw+a}$. Fixed points: $cz^2+(d-a)z-b=0$. Determined uniquely by 3 point images (formula in decision block). UHP → unit disk: $w=\frac{z-i}{z+i}$. Unit disk → unit disk, $z_0\mapsto0$ ($|z_0|<1$): $w=\frac{z-z_0}{\bar z_0z-1}$. Check a map: test $z_1,z_2,z_3$; boundary point → boundary; an interior point → interior.
**Riemann surfaces:** $\sqrt z$ needs 2 sheets (branch point 0); $\ln z$ infinitely many.

## Appendix — Derivative toolkit

**Product:** $(uv)'=u'v+uv'$. **Second derivative (Leibniz):** $(uv)''=u''v+2u'v'+uv''$; general $(uv)^{(n)}=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$ (coefficients $1,3,3,1$ for $n=3$). Use this instead of a repeated quotient rule: write $\frac{u}{w}=u\cdot w^{-1}$.
**Quotient:** $\left(\frac uw\right)'=\frac{u'w-uw'}{w^2}$. **Chain:** $(f(g))'=f'(g)\,g'$.
**Building blocks:** $\frac{d^n}{dz^n}e^{az}=a^ne^{az}$; $\frac{d^n}{dz^n}(z+c)^{-1}=\frac{(-1)^nn!}{(z+c)^{n+1}}$; $\frac{d}{dz}(z+c)^{-m}=-m(z+c)^{-m-1}$; $\frac{d^n}{dz^n}\sin z=\sin(z+\frac{n\pi}2)$, $\frac{d^n}{dz^n}\cos z=\cos(z+\frac{n\pi}2)$.
**Ex** (M9 derivative formula): $g=\frac{e^{2z}}{z+3}=e^{2z}(z+3)^{-1}$: $g''=4e^{2z}(z+3)^{-1}+2\cdot2e^{2z}\cdot(-(z+3)^{-2})+e^{2z}\cdot2(z+3)^{-3}$; at $z=1$: $e^2\left(1-\frac14+\frac1{32}\right)=\frac{25e^2}{32}$.
