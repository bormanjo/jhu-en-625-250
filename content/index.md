# EN.625.250 — Problem-Type Index (Kreyszig 10e, Modules 1–13)

Every graded assignment/quiz problem in this repo, grouped by **problem type** (the method an exam question calls for). Type IDs (`Mk.slug`) are stable — use them to tag drills and progress notes.
- **Cheat sheet:** [notes/cheat-sheet.pdf](notes/cheat-sheet.pdf) (print) · [notes/cheat-sheet.md](notes/cheat-sheet.md) (source); the "Cheat sheet" column names the bold lead-in to look under.
- **Textbook:** [textbook/index.md](textbook/index.md) — one file per section (✅ = clean LaTeX; others are raw text, open the PDF page) · **Schedule & objectives:** [overview/course-schedule.md](overview/course-schedule.md)
- **Where quizzes live:** Quiz #1 → [module-2](module-2/problems.md), #2 → [module-3](module-3/problems.md), #3 → [module-5](module-5/problems.md), #4 → [module-6](module-6/problems.md), #5 → [module-9](module-9/problems.md), #6 → [module-10](module-10/problems.md), #7 → [module-11](module-11/problems.md), #8 → [module-13](module-13/problems.md). Quiz problems are indexed under the module whose **material** they test (e.g. Q1.x under M1).

## M1 — Matrices and Linear Systems

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M1.matrix-algebra` | Decide which matrix expressions are defined (sizes); vector sums / force equilibrium | [§7.1](textbook/ch07/7.1-matrices-vectors-addition-scalar-multiplication.md), [§7.2](textbook/ch07/7.2-matrix-multiplication.md) | [A1.1](module-1/problems.md), [A1.2](module-1/problems.md) | M1 › Defined expressions; Equilibrium |
| `M1.markov` | Transition-matrix model: set up $\mathbf x_{k+1}=A\mathbf x_k$, compute next state / steady state | [§7.2](textbook/ch07/7.2-matrix-multiplication.md) | [A1.3](module-1/problems.md) | M1 › Markov / transition |
| `M1.gauss-elimination` | Solve a small linear system by Gauss elimination / back-substitution | [§7.3](textbook/ch07/7.3-linear-systems-gauss-elimination.md) | [A1.4](module-1/problems.md) | M1 › Gauss elimination |
| `M1.rank-consistency` | From an (augmented) matrix: rank, consistent or not, number of solutions / free variables | [§7.3](textbook/ch07/7.3-linear-systems-gauss-elimination.md), [§7.5](textbook/ch07/7.5-solutions-linear-systems-existence-uniqueness.md) | [A1.5](module-1/problems.md), [Q1.1](module-2/problems.md), [Q1.6](module-2/problems.md) | M1 › Rank / consistency / free vars |
| `M1.null-space` | Nullity (rank–nullity) and a basis of the null space via RREF | [§7.4](textbook/ch07/7.4-linear-independence-rank-vector-space.md), [§7.5](textbook/ch07/7.5-solutions-linear-systems-existence-uniqueness.md) | [Q1.3](module-2/problems.md), [Q1.4](module-2/problems.md) | M1 › Null space; Row/column space bases |
| `M1.independence-basis` | Linear independence of a vector set; basis / dimension of a (function) vector space | [§7.4](textbook/ch07/7.4-linear-independence-rank-vector-space.md), [§7.9](textbook/ch07/7.9-vector-spaces-inner-product-linear-transformations.md) | [A1.8](module-1/problems.md), [A1.10](module-1/problems.md) | M1 › Linear independence; Vector space |
| `M1.kirchhoff` | Set up KCL/KVL for a circuit and solve for currents | [§7.3](textbook/ch07/7.3-linear-systems-gauss-elimination.md) | [A1.6](module-1/problems.md), [Q1.5](module-2/problems.md) | M1 › Kirchhoff circuits |
| `M1.det-invertibility` | Determinant / singularity; which properties (rank, basis, unique solution) hold for a given matrix | [§7.4](textbook/ch07/7.4-linear-independence-rank-vector-space.md), [§7.7](textbook/ch07/7.7-determinants-cramers-rule.md) | [A1.7](module-1/problems.md), [A1.9](module-1/problems.md) | M1 › Determinants; Invertibility equivalences |
| `M1.matrix-equation-inverse` | Solve a matrix equation for $X$ (order of inverses), $2\times2$ / Gauss–Jordan inverse, Cramer | [§7.7](textbook/ch07/7.7-determinants-cramers-rule.md), [§7.8](textbook/ch07/7.8-inverse-matrix-gauss-jordan.md) | [Q1.2](module-2/problems.md) | M1 › Matrix equations; Inverse |

## M2 — Matrix Eigenvalue Problems

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M2.eigenpairs` | Find eigenvalues/eigenvectors (spectrum) or check whether a given pair is an eigenpair | [§8.1](textbook/ch08/8.1-matrix-eigenvalue-problem.md) | [A2.8](module-2/problems.md), [Q2.1](module-3/problems.md), [A2.3](module-2/problems.md) | M2 › Eigenvalues |
| `M2.triangular-multiplicity` | Triangular / special matrices: eigenvalues from diagonal, algebraic vs geometric multiplicity | [§8.1](textbook/ch08/8.1-matrix-eigenvalue-problem.md) | [A2.3](module-2/problems.md), [Q2.3](module-3/problems.md), [A2.10](module-2/problems.md) | M2 › Triangular; Multiplicities |
| `M2.complex-eigenvalues` | Real matrix with complex eigenvalues ($\begin{bmatrix}a&b\\-b&a\end{bmatrix}$, rotation) | [§8.1](textbook/ch08/8.1-matrix-eigenvalue-problem.md) | [A2.1](module-2/problems.md), [A2.2](module-2/problems.md) | M2 › Complex eigenvalues |
| `M2.diagonalization` | Eigenbasis, diagonalizability, $D=X^{-1}AX$ | [§8.4](textbook/ch08/8.4-eigenbases-diagonalization-quadratic-forms.md) | [A2.6](module-2/problems.md), [Q2.2](module-3/problems.md) | M2 › Diagonalization |
| `M2.similarity` | Similar matrix $P^{-1}AP$: same eigenvalues, transformed eigenvectors | [§8.4](textbook/ch08/8.4-eigenbases-diagonalization-quadratic-forms.md) | [A2.5](module-2/problems.md) | M2 › Similarity |
| `M2.deformation` | Elastic deformation: extension factors / principal directions from a symmetric matrix | [§8.2](textbook/ch08/8.2-applications-eigenvalue-problems.md) | [A2.4](module-2/problems.md), [A2.9](module-2/problems.md) | M2 › Deformation / principal directions; Other applications |
| `M2.matrix-class` | Classify a (complex) matrix as symmetric/skew/orthogonal or Hermitian/skew-Hermitian/unitary; eigenvalue consequences | [§8.3](textbook/ch08/8.3-symmetric-skew-symmetric-orthogonal-matrices.md), [§8.5](textbook/ch08/8.5-complex-matrices-forms.md) | [A2.7](module-2/problems.md), [Q2.4](module-3/problems.md) | M2 › Class tables; Test |
| `M2.quadratic-form` | Quadratic form → principal axes, conic type, definiteness | [§8.4](textbook/ch08/8.4-eigenbases-diagonalization-quadratic-forms.md) | — | M2 › Quadratic forms |

## M3 — Vector Differential Calculus

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M3.vector-basics` | Vector between points, norm, unit vector; relative velocity | [§9.1](textbook/ch09/9.1-vectors-2-space-3-space.md) | [A3.1](module-3/problems.md), [A3.2](module-3/problems.md) | M3 › Vectors; Relative velocity |
| `M3.dot-angle` | Dot product: angle between vectors, orthogonality, projection, work | [§9.2](textbook/ch09/9.2-inner-product-dot-product.md) | [A3.3](module-3/problems.md) | M3 › Dot product |
| `M3.point-plane-distance` | Distance from a point to a plane | [§9.2](textbook/ch09/9.2-inner-product-dot-product.md) | [A3.4](module-3/problems.md) | M3 › Point–plane distance |
| `M3.cross-moment` | Cross product: moment / torque of a force, area | [§9.3](textbook/ch09/9.3-vector-product-cross-product.md) | [A3.5](module-3/problems.md), [Q3.1](module-5/problems.md) | M3 › Cross product; Moment / torque |
| `M3.triple-product` | Scalar triple product: parallelepiped/tetrahedron volume, coplanarity | [§9.3](textbook/ch09/9.3-vector-product-cross-product.md) | [A3.6](module-3/problems.md) | M3 › Triple product |
| `M3.vector-function-derivative` | Derivatives of vector functions (product rules for dot/cross) | [§9.4](textbook/ch09/9.4-vector-scalar-functions-fields-derivatives.md) | [A3.7](module-3/problems.md) | M3 › Vector functions |
| `M3.parametric-curves` | Parametrize a line/circle/ellipse/helix, or identify a curve from $\mathbf r(t)$ | [§9.5](textbook/ch09/9.5-curves-arc-length-curvature-torsion.md) | [A3.9](module-3/problems.md), [A3.10](module-3/problems.md), [Q3.3](module-5/problems.md), [Q3.4](module-5/problems.md) | M3 › Parametric curves |
| `M3.arc-length` | Arc length of a curve (helix) | [§9.5](textbook/ch09/9.5-curves-arc-length-curvature-torsion.md) | [A3.8](module-3/problems.md) | M3 › Arc length |
| `M3.curvature-torsion` | Curvature, torsion, tangent, velocity/acceleration of a curve | [§9.5](textbook/ch09/9.5-curves-arc-length-curvature-torsion.md) | — | M3 › Curvature / torsion |

## M4 — Gradient, Divergence and Curl

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M4.gradient` | Compute $\nabla f$ (incl. quotient rule) or its magnitude at a point | [§9.7](textbook/ch09/9.7-gradient-directional-derivative.md) | [A4.1](module-4/problems.md), [A4.6](module-4/problems.md), [Q3.2](module-5/problems.md) | M4 › Gradient |
| `M4.potential-force` | Force field from a potential ($1/r$, $x/(x^2+y^2)$): components / direction of $\nabla f$ | [§9.7](textbook/ch09/9.7-gradient-directional-derivative.md) | [A4.2](module-4/problems.md), [A4.3](module-4/problems.md), [A4.7](module-4/problems.md) | M4 › Potential/electrostatics |
| `M4.level-surface-normal` | Gradient as normal to a level surface / direction of max increase | [§9.7](textbook/ch09/9.7-gradient-directional-derivative.md) | [Q3.7](module-5/problems.md) | M4 › Gradient |
| `M4.directional-derivative` | Directional derivative $D_{\mathbf b}f$ (normalize $\mathbf b$; $\mathbf b$ may be a field) | [§9.7](textbook/ch09/9.7-gradient-directional-derivative.md) | [A4.8](module-4/problems.md), [A4.10](module-4/problems.md), [Q3.6](module-5/problems.md) | M4 › Directional derivative |
| `M4.divergence` | Divergence at a point; incompressibility; conceptual div questions | [§9.8](textbook/ch09/9.8-divergence.md) | [A4.4](module-4/problems.md), [A4.9](module-4/problems.md), [Q3.8](module-5/problems.md) | M4 › Divergence |
| `M4.curl` | Curl of a field (magnitude, 2-D fields, rotation fields) | [§9.9](textbook/ch09/9.9-curl.md) | [A4.5](module-4/problems.md), [Q3.5](module-5/problems.md), [Q3.10](module-5/problems.md) | M4 › Curl |
| `M4.identities` | Which grad/div/curl/Laplacian identities hold or are meaningful | [§9.8](textbook/ch09/9.8-divergence.md), [§9.9](textbook/ch09/9.9-curl.md) | [Q3.9](module-5/problems.md) | M4 › Identities |

## M5 — Green's Integral Theorem

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M5.line-integral` | Vector line integral $\int_C\mathbf F\cdot d\mathbf r$ by parametrization (curves, polygons) | [§10.1](textbook/ch10/10.1-line-integrals.md) | [A5.1](module-5/problems.md), [A5.2](module-5/problems.md) | M5 › Line integral |
| `M5.scalar-line-integral` | Scalar / arc-length integral $\int_C f\,ds$ over a piecewise curve | [§10.1](textbook/ch10/10.1-line-integrals.md) | [Q4.5](module-6/problems.md) | M5 › Scalar / arc-length integral |
| `M5.path-independence` | Test exactness, find potential $f$, evaluate $f(B)-f(A)$ | [§10.2](textbook/ch10/10.2-path-independence.md) | [A5.3](module-5/problems.md), [A5.4](module-5/problems.md), [Q4.1](module-6/problems.md) | M5 › Path independence |
| `M5.double-integral` | Iterated / region double integral, volume under a surface (set bounds, change order, polar) | [§10.3](textbook/ch10/10.3-double-integrals.md) | [A5.5](module-5/problems.md), [A5.6](module-5/problems.md), [Q4.4](module-6/problems.md) | M5 › Double integrals; Change of variables / Jacobian |
| `M5.mass-moments` | Mass, center of mass, moments of inertia of a plane lamina | [§10.3](textbook/ch10/10.3-double-integrals.md) | [A5.9](module-5/problems.md) | M5 › Mass/moments |
| `M5.green` | Closed plane curve: line integral / work via Green's theorem (often polar) | [§10.4](textbook/ch10/10.4-greens-theorem.md) | [Q4.2](module-6/problems.md), [Q4.3](module-6/problems.md) | M5 › Green's theorem |
| `M5.normal-derivative` | $\oint\partial w/\partial n\,ds$ via $\iint\nabla^2w\,dA$ | [§10.4](textbook/ch10/10.4-greens-theorem.md) | [A5.7](module-5/problems.md) | M5 › Normal derivative |
| `M5.surface-representation` | Parametric representation of a surface and its normal $\mathbf N=\mathbf r_u\times\mathbf r_v$ (plane, cone, cylinder) | [§10.5](textbook/ch10/10.5-surfaces.md) | [A5.8](module-5/problems.md), [A5.10](module-5/problems.md), [A6.6](module-6/problems.md), [A6.9](module-6/problems.md) | M5 › Surface representations (+ table) |

## M6 — Gauss and Stokes Theorems

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M6.flux` | Flux $\iint_S\mathbf F\cdot\mathbf n\,dA$ through an open surface by parametrization | [§10.6](textbook/ch10/10.6-surface-integrals.md) | [A6.1](module-6/problems.md) | M6 › Flux |
| `M6.scalar-surface-integral` | Scalar surface integral: area, mass, moment of inertia of a shell | [§10.6](textbook/ch10/10.6-surface-integrals.md) | [A6.2](module-6/problems.md) | M6 › Scalar surface integral / mass / moment |
| `M6.triple-integral` | Triple integral / mass in a box or cylinder (cylindrical/spherical coords) | [§10.7](textbook/ch10/10.7-divergence-theorem.md) | [A6.3](module-6/problems.md), [A6.4](module-6/problems.md) | M6 › Triple integrals |
| `M6.gauss` | Closed-surface flux via divergence theorem (set up volume in cylindrical coords, e.g. cone) | [§10.7](textbook/ch10/10.7-divergence-theorem.md), [§10.8](textbook/ch10/10.8-divergence-theorem-applications.md) | [A6.5](module-6/problems.md), [A6.6](module-6/problems.md), [A6.7](module-6/problems.md) | M6 › Divergence theorem (Gauss) |
| `M6.stokes` | Circulation / flux of curl via Stokes's theorem on a (part-)cylinder; orientation of $\mathbf N$ | [§10.9](textbook/ch10/10.9-stokes-theorem.md) | [A6.8](module-6/problems.md), [A6.9](module-6/problems.md), [A6.10](module-6/problems.md) | M6 › Stokes |

## M7 — Cauchy-Riemann Equations

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M7.arithmetic` | Complex arithmetic: quotients, conjugates, Re/Im, modulus | [§13.1](textbook/ch13/13.1-complex-numbers.md) | [A7.1](module-7/problems.md), [A7.2](module-7/problems.md), [Q5.1](module-9/problems.md), [Q5.5](module-9/problems.md) | M7 › Arithmetic |
| `M7.polar-powers` | Polar form (correct Arg quadrant), products/quotients, De Moivre powers | [§13.2](textbook/ch13/13.2-polar-form-powers-roots.md) | [A7.3](module-7/problems.md), [Q5.4](module-9/problems.md) | M7 › Polar |
| `M7.roots` | $n$-th roots of a complex number and their geometry | [§13.2](textbook/ch13/13.2-polar-form-powers-roots.md) | [A7.4](module-7/problems.md) | M7 › Roots |
| `M7.quadratic` | Solve a complex quadratic (complex square root) | [§13.2](textbook/ch13/13.2-polar-form-powers-roots.md) | [A7.5](module-7/problems.md) | M7 › Quadratic |
| `M7.function-values-derivative` | Evaluate $f(z)$ as $u+iv$; differentiate with chain/quotient rules | [§13.3](textbook/ch13/13.3-derivative-analytic-function.md) | [A7.6](module-7/problems.md), [A7.7](module-7/problems.md), [A7.8](module-7/problems.md) | M7 › Function values; Derivative |
| `M7.analyticity-cr` | Decide which functions are analytic (Cauchy–Riemann, $z$-only test) | [§13.3](textbook/ch13/13.3-derivative-analytic-function.md), [§13.4](textbook/ch13/13.4-cauchy-riemann-laplace.md) | [A7.9](module-7/problems.md) | M7 › Analyticity / Cauchy–Riemann |
| `M7.harmonic-conjugate` | Check harmonicity, find harmonic conjugate and analytic $f(z)$ | [§13.4](textbook/ch13/13.4-cauchy-riemann-laplace.md) | [A7.10](module-7/problems.md), [Q5.3](module-9/problems.md), [Q5.6](module-9/problems.md) | M7 › Harmonic & conjugate |

## M8 — Complex Trigonometric Functions

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M8.exp-modulus` | Modulus / argument of $e^z$ | [§13.5](textbook/ch13/13.5-exponential-function.md) | [A8.1](module-8/problems.md), [A8.2](module-8/problems.md) | M8 › Exponential |
| `M8.solve-exp-log` | Solve $e^z=w$ or $\ln z=w$ (all solutions / periodicity) | [§13.5](textbook/ch13/13.5-exponential-function.md), [§13.7](textbook/ch13/13.7-logarithm-general-power.md) | [A8.3](module-8/problems.md), [A8.9](module-8/problems.md) | M8 › Solve $e^z=w$ |
| `M8.trig-values` | Values / modulus of complex $\sin,\cos,\sinh,\cosh$ | [§13.6](textbook/ch13/13.6-trigonometric-hyperbolic-functions.md) | [A8.4](module-8/problems.md), [A8.5](module-8/problems.md) | M8 › Trig/hyperbolic |
| `M8.solve-trig` | Solve $\cos z=w$ / $\sin z=w$ (real $w>1$) | [§13.6](textbook/ch13/13.6-trigonometric-hyperbolic-functions.md) | [A8.6](module-8/problems.md), [Q5.2](module-9/problems.md) | M8 › Solve $\cos z=w$, $\sin z=w$ |
| `M8.logarithm` | Principal $\operatorname{Ln}z$ and other branches $\ln z$; modulus of the result | [§13.7](textbook/ch13/13.7-logarithm-general-power.md) | [A8.7](module-8/problems.md), [A8.8](module-8/problems.md), [Q5.7](module-9/problems.md) | M8 › Logarithm |
| `M8.general-power` | Principal value of $z^c=e^{c\operatorname{Ln}z}$ | [§13.7](textbook/ch13/13.7-logarithm-general-power.md) | [A8.10](module-8/problems.md) | M8 › General power |

## M9 — Complex Integration

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M9.path-parametrization` | Identify / choose a path parametrization (segments, circles, cw vs ccw) | [§14.1](textbook/ch14/14.1-complex-line-integral.md) | [A9.1](module-9/problems.md), [Q6.1](module-10/problems.md), [Q6.2](module-10/problems.md) | M9 › Paths |
| `M9.integrate-by-path` | $\int_C f\,dz$ by parametrization for non-analytic integrands ($\bar z$, Re $z$), incl. $\bar z=1/z$ on the unit circle | [§14.1](textbook/ch14/14.1-complex-line-integral.md) | [A9.2](module-9/problems.md), [A9.3](module-9/problems.md), [A9.4](module-9/problems.md), [A9.5](module-9/problems.md), [A9.8](module-9/problems.md), [Q6.5](module-10/problems.md) | M9 › Integration by path; Basic result |
| `M9.antiderivative` | Analytic integrand on open path: path independence, $F(z_2)-F(z_1)$ | [§14.1](textbook/ch14/14.1-complex-line-integral.md), [§14.2](textbook/ch14/14.2-cauchy-integral-theorem.md) | [Q6.3](module-10/problems.md) | M9 › Indefinite integration |
| `M9.cauchy-theorem` | Does Cauchy's integral theorem apply (singularities vs contour)? → 0 | [§14.2](textbook/ch14/14.2-cauchy-integral-theorem.md) | [A9.10](module-9/problems.md) | M9 › Cauchy's integral theorem |
| `M9.cauchy-formula` | $\oint f(z)/(z-z_0)\,dz=2\pi i f(z_0)$, incl. multiply connected regions | [§14.3](textbook/ch14/14.3-cauchy-integral-formula.md) | [A9.6](module-9/problems.md), [A9.7](module-9/problems.md), [Q6.4](module-10/problems.md) | M9 › Cauchy's integral formula |
| `M9.derivative-formula` | $\oint f(z)/(z-z_0)^{n+1}\,dz=\frac{2\pi i}{n!}f^{(n)}(z_0)$ | [§14.4](textbook/ch14/14.4-derivatives-analytic-functions.md) | [A9.9](module-9/problems.md), [Q6.6](module-10/problems.md) | M9 › Derivatives |
| `M9.bounds-theorems` | ML-inequality, Cauchy inequality, Liouville, Morera | [§14.1](textbook/ch14/14.1-complex-line-integral.md), [§14.4](textbook/ch14/14.4-derivatives-analytic-functions.md) | — | M9 › ML-inequality; Theorems |

## M10 — Power Series

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M10.sequences` | Convergence / boundedness / limit points of a complex sequence | [§15.1](textbook/ch15/15.1-sequences-series-convergence-tests.md) | [A10.1](module-10/problems.md) | M10 › Sequences |
| `M10.series-tests` | Convergence of a complex series (divergence, ratio, root, comparison tests) | [§15.1](textbook/ch15/15.1-sequences-series-convergence-tests.md) | [A10.2](module-10/problems.md), [Q7.1](module-11/problems.md) | M10 › Series tests; Series convergence test selector |
| `M10.radius-of-convergence` | Center and radius of convergence of a power series | [§15.2](textbook/ch15/15.2-power-series.md) | [A10.3](module-10/problems.md), [A10.4](module-10/problems.md), [A10.5](module-10/problems.md), [Q7.2](module-11/problems.md) | M10 › Radius of convergence |
| `M10.maclaurin` | Maclaurin series (k-th nonzero term) via known series / partial fractions | [§15.4](textbook/ch15/15.4-taylor-maclaurin-series.md) | [A10.6](module-10/problems.md), [A10.7](module-10/problems.md), [Q7.3](module-11/problems.md) | M10 › Taylor; Standard series; Partial fractions |
| `M10.taylor-recentered` | Taylor series about $z_0\ne0$ (recentered $1/z$, shifts, binomial) and its radius = distance to nearest singularity | [§15.4](textbook/ch15/15.4-taylor-maclaurin-series.md) | [A10.8](module-10/problems.md), [A10.9](module-10/problems.md), [A10.10](module-10/problems.md), [Q7.4](module-11/problems.md), [Q7.5](module-11/problems.md) | M10 › Taylor; Recentering $1/z$ at $z_0$ |
| `M10.series-properties` | Termwise differentiation/integration, identity theorem, uniform convergence | [§15.3](textbook/ch15/15.3-functions-given-by-power-series.md), [§15.5](textbook/ch15/15.5-uniform-convergence.md) | — | M10 › Properties |

## M11 — Laurent Series

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M11.laurent-known-series` | Laurent series (k-th term) by substitution / division / product of known series | [§16.1](textbook/ch16/16.1-laurent-series.md) | [A11.1](module-11/problems.md), [A11.2](module-11/problems.md), [A11.3](module-11/problems.md), [A11.10](module-11/problems.md) | M11 › Laurent |
| `M11.laurent-annulus` | Expansion valid in a given annulus/disk (geometric series inside vs outside) | [§16.1](textbook/ch16/16.1-laurent-series.md) | [A11.4](module-11/problems.md), [A11.5](module-11/problems.md) | M11 › Geometric in two annuli |
| `M11.zeros-order` | Locate zeros and their orders | [§16.2](textbook/ch16/16.2-singularities-zeros-infinity.md) | [A11.6](module-11/problems.md), [A11.8](module-11/problems.md), [A11.9](module-11/problems.md) | M11 › Zeros |
| `M11.singularity-classify` | Classify singularities (removable / pole order / essential), incl. at $\infty$ | [§16.2](textbook/ch16/16.2-singularities-zeros-infinity.md) | [A11.7](module-11/problems.md) | M11 › Zeros ↔ poles; Classification; Point at ∞; Singularity from Laurent series |

## M12 — Residue Integration Method

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M12.residue-simple-pole` | Residue at a simple pole ($\lim(z-z_0)f$ or $p/q'$) | [§16.3](textbook/ch16/16.3-residue-integration.md) | [A12.1](module-12/problems.md), [Q8.2](module-13/problems.md) | M12 › Residue table |
| `M12.residue-pole-order-m` | Residue at a pole of order $m$ (derivative formula) | [§16.3](textbook/ch16/16.3-residue-integration.md) | [A12.6](module-12/problems.md) | M12 › Residue table |
| `M12.residue-essential` | Residue at an essential singularity: read $b_1$ from the Laurent series | [§16.1](textbook/ch16/16.1-laurent-series.md), [§16.3](textbook/ch16/16.3-residue-integration.md) | [A12.2](module-12/problems.md), [Q8.3](module-13/problems.md) | M12 › Residue table; Pitfalls |
| `M12.residue-theorem` | $\oint_C f\,dz=2\pi i\sum$Res inside $C$ (which poles inside; sum of poles vs residues) | [§16.3](textbook/ch16/16.3-residue-integration.md) | [A12.3](module-12/problems.md), [A12.4](module-12/problems.md), [A12.5](module-12/problems.md), [A12.6](module-12/problems.md), [Q8.2](module-13/problems.md), [Q8.3](module-13/problems.md) | M12 › Residue theorem; Quick zero checks |
| `M12.trig-integral` | $\int_0^{2\pi}F(\cos\theta,\sin\theta)\,d\theta$ via $z=e^{i\theta}$ | [§16.4](textbook/ch16/16.4-residue-integration-real-integrals.md) | [Q8.1](module-13/problems.md) | M12 › Trig integrals |
| `M12.improper-rational` | $\int_{-\infty}^{\infty}p/q\,dx$ via UHP residues | [§16.4](textbook/ch16/16.4-residue-integration-real-integrals.md) | [A12.7](module-12/problems.md), [Q8.4](module-13/problems.md) | M12 › Improper rational |
| `M12.fourier-integral` | $\int f(x)\cos sx\,dx$, $\int f(x)\sin sx\,dx$ via $e^{isz}$ | [§16.4](textbook/ch16/16.4-residue-integration-real-integrals.md) | — | M12 › Fourier integrals |
| `M12.principal-value` | Cauchy principal value with simple poles on the real axis | [§16.4](textbook/ch16/16.4-residue-integration-real-integrals.md) | [A12.8](module-12/problems.md), [A12.9](module-12/problems.md), [A12.10](module-12/problems.md) | M12 › Cauchy principal value |

## M13 — Conformal Mapping

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `M13.non-conformal-points` | Find points where a map is not conformal ($f'(z)=0$ or $f$ not analytic) | [§17.1](textbook/ch17/17.1-conformal-mapping.md) | [A13.4](module-13/problems.md), [A13.5](module-13/problems.md) | M13 › Non-conformal points |
| `M13.magnification` | Magnification ratio $\lvert f'(z)\rvert$ (value, or where it equals 1) | [§17.1](textbook/ch17/17.1-conformal-mapping.md) | [A13.6](module-13/problems.md), [A13.7](module-13/problems.md) | M13 › Magnification ratio |
| `M13.identify-standard-map` | Identify a map from an image of a grid ($z$, $z^2$, $e^z$, ...) or evaluate it | [§17.1](textbook/ch17/17.1-conformal-mapping.md), [§17.4](textbook/ch17/17.4-conformal-mapping-other-functions.md) | [A13.2](module-13/problems.md), [A13.3](module-13/problems.md) | M13 › Standard maps |
| `M13.mobius` | Recognize / analyze a linear fractional (Möbius) map: circles→circles, fixed points, inverse | [§17.2](textbook/ch17/17.2-linear-fractional-transformations.md), [§17.3](textbook/ch17/17.3-special-linear-fractional-transformations.md) | [A13.1](module-13/problems.md) | M13 › Möbius / linear fractional |
| `M13.mobius-three-points` | Find the Möbius map sending three given points to three given points (disk/half-plane maps) | [§17.3](textbook/ch17/17.3-special-linear-fractional-transformations.md) | — | Which method? › Möbius from 3 points |
| `M13.riemann-surfaces` | Number of sheets / branch points of $\sqrt z$, $\ln z$ | [§17.5](textbook/ch17/17.5-riemann-surfaces.md) | — | M13 › Riemann surfaces |

## Cross-module

| Type ID | Problem type | Textbook § | Examples | Cheat sheet |
|---|---|---|---|---|
| `X.choose-line-integral` | Pick the method for $\int_C\mathbf F\cdot d\mathbf r$: potential vs Green vs Stokes vs parametrize | [§10.1](textbook/ch10/10.1-line-integrals.md)–[§10.4](textbook/ch10/10.4-greens-theorem.md), [§10.9](textbook/ch10/10.9-stokes-theorem.md) | [A5.1](module-5/problems.md), [A5.3](module-5/problems.md), [Q4.2](module-6/problems.md), [Q4.5](module-6/problems.md), [A6.8](module-6/problems.md) | Which method? › Vector line integral |
| `X.choose-surface-integral` | Pick the method for a surface integral: direct flux vs Gauss vs Stokes vs normal-derivative Green | [§10.4](textbook/ch10/10.4-greens-theorem.md), [§10.6](textbook/ch10/10.6-surface-integrals.md), [§10.7](textbook/ch10/10.7-divergence-theorem.md), [§10.9](textbook/ch10/10.9-stokes-theorem.md) | [A6.1](module-6/problems.md), [A6.7](module-6/problems.md), [A6.10](module-6/problems.md), [A5.7](module-5/problems.md) | Which method? › Surface integrals |
| `X.choose-contour-method` | Pick the method for $\oint_C f\,dz$: Cauchy (0) / integral formula / derivative formula / residues / parametrize / antiderivative | [§14.1](textbook/ch14/14.1-complex-line-integral.md)–[§14.4](textbook/ch14/14.4-derivatives-analytic-functions.md), [§16.3](textbook/ch16/16.3-residue-integration.md) | [A9.3](module-9/problems.md), [A9.10](module-9/problems.md), [A9.6](module-9/problems.md), [Q6.3](module-10/problems.md), [Q6.4](module-10/problems.md), [A12.4](module-12/problems.md), [Q8.3](module-13/problems.md) | Which method? › Complex contour |
| `X.real-integral-by-residues` | Recognize which residue template fits a real integral (trig / rational / Fourier / PV) | [§16.4](textbook/ch16/16.4-residue-integration-real-integrals.md) | [Q8.1](module-13/problems.md), [A12.7](module-12/problems.md), [A12.8](module-12/problems.md) | Which method? › Real integrals by residues |
