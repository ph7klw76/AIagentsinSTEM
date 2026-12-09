## Shared variational spaces at fixed total-energy error

Consider a set of clamped-nuclei Hamiltonians in prescribed, finite orbital bases. A chart identifies occupation labels across inputs. A change of internuclear distance can change the physical orbitals attached to the same labels. Every overlap between states of different geometries below refers to their coefficient vectors in this chart. For a nonzero subspace $W$, define $E(H,W)=\min_{\|v\|=1,\,v\in W}\langle v,Hv\rangle$ and $E(H)=\lambda_{\min}(H)$. Write $r_\epsilon(n)$ for the least dimension of a single $W$ attaining $E(H_x,W)-E(H_x)\le\epsilon$ on every allowed $n$-site input $x$. The error is an absolute error on the complete molecular energy.

**Energy and projection.** Let $P$ project onto the complete ground eigenspace of $H$. If the gap to the next distinct eigenvalue is $\gamma$ and the spectral width is $B$, the spectral decomposition bounds $H-E(H)I$ between $\gamma(I-P)$ and $B(I-P)$ in operator order. Minimizing both quadratic forms over the unit sphere of $W$ gives

$$
\gamma(1-f)\le E(H,W)-E(H)\le B(1-f),
\qquad f=\|P P_W\|_{\rm op}^2 .\qquad\text{(S1.1)}
$$

The maximum $f$ is attained in finite dimension. If $f=0$, any unit vector of $W$ gives the width bound in (S1.1), including when the ground vector's projection vanishes.

Suppose $H_x^0$ has unique normalized product ground state $G_x$, gap at least $\gamma$, and width at most $Bn$. Let $\|H_x-H_x^0\|_{\rm op}\le\eta$ uniformly. Each of the full and restricted minima changes by at most $\eta$ under this perturbation, by its Rayleigh quotient. Define $\delta=(\epsilon+2\eta)/\gamma$ and $e=\epsilon-2\eta$. Assume $e>0$ and $\delta<1$, with all margins uniform in $n$. Every successful subspace must capture $\|P_WG_x\|^2\ge1-\delta$ on every input. Capturing at least $1-e/(Bn)$ suffices. The product trial alone has Ritz error at most $2\eta$. The scalar sum of exact monomer energies has absolute error at most $\eta$. Weyl's eigenvalue inequalities also give an interacting gap of at least $\gamma-2\eta>0$.

### Dimension for independent local choices

Each site has one of finitely many known types $c$. Its allowed letters are a compact nonempty set $\mathcal A_c$ of pure states in a fixed finite-dimensional local space. Every combination of letters is admitted and satisfies the preceding assumptions. In a fixed-particle application the letters of each type occupy its specified local target particle sector. Antisymmetrized products then define vectors in the intended physical sector. For a density matrix $\rho$, put $S(\rho)=-{\rm tr}(\rho\log_2\rho)$, with zero eigenvalues contributing zero. Set

$$
C_c=\max_{\rho\in{\rm conv}\{|\psi\rangle\langle\psi|:\psi\in\mathcal A_c\}}S(\rho),
\qquad S_n=\sum_{i=1}^n C_{c_i}.
$$

**Theorem.** In the fixed site-order chart,

$$
S_n-O(\sqrt n)\le\log_2 r_\epsilon(n)\le S_n+O(\sqrt{n\log n}).
$$

**Proof.** The convex hull of an alphabet's projectors is compact. Its entropy maximizer $\rho_c$ is positive definite on the alphabet span. To see this, suppose some letter has squared norm $q>0$ outside its support. Mixing in that letter with weight $t$ creates one eigenvalue $tq+O(t^2)$ by diagonalizing the first-order perturbation on the kernel. The eigenvalues already positive change by $O(t)$. The net entropy gain $-tq\log_2 t+O(t)$ is positive for sufficiently small $t$. Differentiating the entropy toward each letter at the full-support maximizer now gives $\langle\psi,-\log_2\rho_c\,\psi\rangle\le C_c$.

Let $M$ be the largest $-\log_2\lambda$ of a positive eigenvalue across the finitely many maximizing mixtures. If $M=0$ each type has a single projector and one product vector suffices. Otherwise use the tensor products of their eigenbases. Keep indices of cost $Z=\sum_i-\log_2\lambda_{i,j_i}\le S_n+u$. Their number is at most $2^{S_n+u}$, since the corresponding eigenvalues of the product mixture sum to at most one. For a fixed product input the squared amplitudes define independent coordinate draws. Their individual costs lie in $[0,M]$ and their total mean is at most $S_n$. Hoeffding's inequality therefore bounds the squared norm lost by $\exp[-2u^2/(nM^2)]$, uniformly over all input strings. Choosing $u=M\sqrt{(n/2)\max\{0,\ln(Bn/e)\}}$ proves the upper bound for sufficiently large $n$.

For the converse, draw each letter independently from a finite ensemble realizing the maximizing mixture of its type. Such ensembles exist by finite-dimensional convexity. The mean product projector is $\bigotimes_i\rho_{c_i}$. Under its eigenvalue distribution the cost has mean exactly $S_n$. The total weight at costs below $S_n-u$ is at most $\exp[-2u^2/(nM^2)]$. Every remaining eigenvalue is at most $2^{-S_n+u}$. Consequently a rank-$r$ projector captures at most $\exp[-2u^2/(nM^2)]+r2^{-S_n+u}$ on average. Worst-case success requires the average to exceed or equal $p=1-\delta$. Taking $u=M\sqrt{(n/2)\ln(2/p)}$ gives $r\ge(p/2)2^{S_n-u}$. This proves the theorem for arbitrary, including entangled, shared subspaces.

For $M>0$ and $Bn>e$ the two choices of $u$ give an explicit finite-size form:

$$
 S_n-M\sqrt{\frac n2\ln(2/p)}+\log_2(p/2)
 \ \le\ \log_2 r_\epsilon(n)\ \le\
 S_n+M\sqrt{\frac n2\ln(Bn/e)}. \qquad\text{(S1.2)}
$$

Here $C_c$ is the optimized Holevo information of a pure-state alphabet. It measures the entropy of a mixture of allowed coefficient projectors. Entropy, optimal ensembles and typical-subspace arguments have established precedents in source coding and channel capacity. The specialization above translates a worst-input projection requirement into absolute variational energy at finite coupling. Computing the maximizing ensemble or applying the resulting subspace has a separate cost. [Schumacher (1995)](https://doi.org/10.1103/PhysRevA.51.2738) · [Hausladen et al. (1996)](https://doi.org/10.1103/PhysRevA.54.1869) · [Schumacher and Westmoreland (2001)](https://doi.org/10.1103/PhysRevA.63.022308)

### Binary letters and the effect of site ordering

Choose phases so the two local ground states have overlap $s\in[0,1)$. Their normalized sum and difference form an orthonormal basis in which the letters are $(\sqrt a,\pm\sqrt b)$ with $a=(1+s)/2$ and $b=(1-s)/2$. Each product input has the same squared coefficients $a^{n-j}b^j$, with multiplicity $\binom nj$. Under uniform independent inputs the mean projector is diagonal with these eigenvalues. No rank-$r$ projector can capture more average mass than the sum of the $r$ largest eigenvalues, since its diagonal entries lie in $[0,1]$ and sum to $r$. Selecting the corresponding coordinates attains that mass on **every** input. This gives the exact minimax *projection* curve. Multiplication by the gap or width gives one-sided energy bounds. For unequal site overlaps the same proof uses the product of the individual $(a_i,b_i)$ distributions. Equal mixing maximizes binary entropy because the mixture determinant is $t(1-t)(1-s^2)$ at mixing weight $t$. Thus the dimension exponent per homogeneous site is $h_2(b)=-a\log_2a-b\log_2b$. Parallel letters contribute zero.

For identical sites with a single allowed ray one direction suffices. Now let $k\ge 2$ be fixed, with distinct letter projectors and $s=\max_{a\ne b}|\langle\psi_a,\psi_b\rangle|<1$. Read the input labels and permute sites into a fixed letter order. Map each determinant by permuting its occupied spin orbitals, including the sign required to restore canonical occupation order. Conjugate every Hamiltonian term by this same unitary. A common unitary on every input preserves the required rank. Sorting supplies a different unitary for each observed input and therefore changes which trial spaces count as shared. The reference products then have $N=\binom{n+k-1}{k-1}$ possibilities, one for each histogram of counts. Their span is a successful space of dimension at most $N$. Geometries with the same histogram can still have different finite-separation couplings.

For a lower bound draw one sorted product uniformly per histogram. Histograms $h,h'$ have at least $\|h-h'\|_1/2$ mismatched sites. The product Gram entry therefore has absolute value at most $s^{\|h-h'\|_1/2}$. Extending the row sum to $\mathbb Z^k$ bounds the Gram operator norm by $K=[(1+\sqrt{s})/(1-\sqrt{s})]^k$. The mixture's nonzero eigenvalues are the Gram eigenvalues divided by $N$. A successful space captures at least $p$ on average, hence $r\ge pN/K$. The sorted rank is $\Theta(n^{k-1})$ for fixed $k$. Orthogonal letters give $K=1$, and the one-letter case has rank one.

**Finite binary refinement.** In the sorted binary chart let $v_j=\psi_0^{\otimes(n-j)}\otimes\psi_1^{\otimes j}$ for $0\le j\le n$, with $N=n+1$. The Gram matrix has $K_{ij}=s^{|i-j|}$. The absolutely convergent Fourier series $\sum_{\ell\in\mathbb Z}s^{|\ell|}e^{i\ell t}=(1-s^2)/(1-2s\cos t+s^2)$ has minimum $\kappa=(1-s)/(1+s)$. Integrating its product with $|\sum_j z_je^{ijt}|^2$ and applying orthogonality of exponentials proves $z^\dagger Kz\ge\kappa\|z\|^2$. The uniform mixture thus has $N$ positive eigenvalues each at least $\kappa/N$. A rank-$r$ projection with $r<N$ discards at least $(N-r)\kappa/N$ average mass. Any successful space satisfies

$$
N-\lfloor N\delta/\kappa\rfloor\le r_\epsilon^{\rm sorted}(n)\le N . \qquad\text{(S1.3)}
$$

This finite bound follows from the classical geometric Toeplitz matrix and the uniform energy requirement. For the binary hydrogen example below, $s\le0.825699245$ and $\delta\le(1.08\times10^{-6})/0.00260$. Their conservative rational bounds give $\delta/\kappa\le9858775923/2265909815000$. Thus the sorted rank is **exactly $n+1$ for $1\le n\le228$**. In particular at $n=32$ the fixed-order rank is at least 38,982,644 and the sorted rank equals 33. The first integer follows by accumulating the binomial layers through mass $1-\delta$, including only the needed part of the last layer. The archived rational calculation rounds $b$ down to $0.08715037$, which increases the capturable top mass by majorization and gives a conservative lower bound. The Toeplitz calculation sharpens the archived sorted bound of 4 to 33. [Kac, Murdock and Szegő (1953)](https://doi.org/10.1512/iumj.1953.2.52034)

Sorted binary products also appear as quantum change-point states. Sentís et al. obtained the same Gram matrix in a measurement discrimination problem. Here its smallest eigenvalue controls the mass every trial-space truncation must discard. [Sentís et al. (2016)](https://doi.org/10.1103/PhysRevLett.117.150502)

## Realization by finite-basis Coulomb arrays

Place nuclear pairs at $(iL,\pm d_i/2,0)$ in bohr. Each pair has nuclear charges $(1,1)$ or $(2,1)$ in a consistent orientation, with one contracted STO-3G $1s$ function per center. Normalize the individual atomic orbitals, then their sum and difference, separately on each site. For the complete collection apply the positive symmetric inverse square root of its Gram matrix. There are $2n$ spatial orbitals, $4n$ spin orbitals and a total of $2n$ electrons. Occupations can redistribute between sites. $H_x$ includes every one- and two-electron integral and the full nuclear repulsion. $H_x^0$ sums the isolated-site Fock Hamiltonians in corresponding labels and restricts to the same total number. Additivity and a finite local catalogue give a bound $Bn$ on its spectral width.

### Explicit interaction allowance

The following constants accommodate both species. Distances and energies use atomic units. Normalized primitive Gaussian exponents are $(3.42525091,0.62391373,0.16885540)$ for H and $(6.36242139,1.15892300,0.31364979)$ for He. Both contractions use $(0.15432897,0.53532814,0.44463454)$. For each accepted geometry interval evaluation of the local normalization gives a sum of absolute primitive coefficients below four for each local orbital. For primitive exponents $\alpha,\beta$ define $p=\alpha+\beta$, $\nu=\alpha\beta/p$. Normalized overlap at separation $R$ is $(2\sqrt{\alpha\beta}/p)^{3/2}\exp(-\nu R^2)$, and the kinetic integral is overlap times $\nu(3-2\nu R^2)$. Here $0.08<\nu<3.19$. For $R\ge L\ge1000n^2$, these give overlap at most $1/L$ and kinetic magnitude below $13/L$ by $(3+2z)e^{-z/2}<4$. At arbitrary separation the kinetic magnitude is below $3(3.19)$.

The product of two primitive Gaussians is its overlap times a unit-mass Gaussian centered at their exponent-weighted mean. Its potential at distance $r$ is $\operatorname{erf}(\sqrt{p}r)/r$, bounded by both $1/r$ and $2\sqrt{p/\pi}<4.1$. For two such charge products with exponents $p,q$, replace $p$ in that potential by $pq/(p+q)$, giving an upper bound below three before multiplying by the two overlaps. If either orbital pair crosses between sites, its overlap supplies $1/L$. If both pairs are each within one site but occupy different sites, the Gaussian product centers lie in different planes at distance at least $L$. This controls every intersite Coulomb integral, including exchange.

Before the global change of orbitals, the maximum absolute one-body coefficient difference is below $416n/L$. Crossed pairs cost at most $4^2(13+4.1\cdot3n)/L$ because total nuclear charge is at most $3n$. Same-site pairs see only the additional remote nuclei at cost at most $4^2(3n)/L$. Isolated one-body entries are bounded by $4^2(3\cdot3.19+3\cdot4.1)<368$. The corresponding two-body difference is below $3\cdot4^4/L=768/L$ and the isolated entries have magnitude at most 768.

For the $2n$ orbital Gram matrix $S$, crossed entries have magnitude at most $16/L$ and each local block is the identity. Thus $\|S-I\|_{\rm op}\le32n/L$. Functional calculus for $T=S^{-1/2}$ gives $\|T-I\|_{\rm op}\le2(32n/L)$. Its maximum absolute column sum satisfies $\|T-I\|_1\le\sqrt{2n}\|T-I\|_{\rm op}<100n^2/L$ and $\|T\|_1\le2$. Transform a tensor with $m$ orbital indices by applying $T$ on each index. Its preexisting error grows by at most $2^m$ in maximum-entry norm. The change to the reference tensor, by telescoping, is at most its maximum entry times $(2^m-1)\|T-I\|_1$. The transformed one- and two-body differences are therefore below $113000n^2/L$ and $1.2\times10^6 n^2/L$ respectively.

Every fermionic creation or annihilation monomial has operator norm at most one. Counting all one-body spin-conserving terms gives $2(2n)^2$ and the two-body weighted count including the factor $1/2$ gives $4(2n)^4/2$. Interfragment nuclear repulsion is below $9n^2/L$. The triangle inequality yields

$$
\|H_x-H_x^0\|_{\rm op}< 4\times10^7 n^6/L
\quad\text{for } L\ge 1000n^2. \qquad\text{(S2.1)}
$$

Taking $L_n=10^{15}n^6$ gives $\eta=0.04$ microhartree for every $n$. This is a sufficient family constructed for the proof. Long-range electrostatics, particularly between ions, preclude interpreting these constants as a prediction of accuracy at ordinary intermolecular distances.

### Ground occupation and local numerical certificates

Let $E_i(m)$ denote the bottom of the isolated spectrum in each local occupation $m=0,\ldots,4$, including intrafragment nuclear repulsion. Suppose one chemical potential $\mu$ and a margin $g>0$ satisfy $E_i(m)-E_i(2)-\mu(m-2)\ge g$ for every $m\ne2$. Since $\sum_i(m_i-2)=0$, every competing charge arrangement costs at least $g$. If the two-electron ground states are simple and their excitation gaps exceed $g'$, the full product ground state is unique and its gap is at least $\min(g,g')$. This check includes open-shell competitors. At $\mu=-0.445$ hartree, the two H$_2$ letters at $1.40,5.00$ bohr have minimum charged margin exceeding $0.0062579$ hartree. The two HeH$^+$ letters at $1.46,3.00$ bohr have minimum exceeding $0.0058631$ hartree. All four local target-sector gaps exceed $0.00260$ hartree.

For reproducibility, the interval code builds Slater–Condon matrices for all five occupations from the Gaussian product expressions just used. A strict positive-pivot interval $LDL^\mathsf T$ factorization of $H-\ell I$ proves the lower endpoint $\ell$, while a normalized trial gives an upper endpoint. For the two-electron matrix let $v$ be a normalized trial, $R=\langle v,Hv\rangle$, and $t$ a candidate excited threshold. Positivity of $H+|v\rangle\langle v|-tI$ implies $\lambda_2(H)>t$ by rank-one interlacing (indices start at 1). For $R<t$, expansion of the residual in the eigenbasis gives $\sin\angle(v,\psi)\le\|(H-R)v\|/(t-R)$. After adjusting phase, $\|v-\psi\|\le2\sin\angle(v,\psi)$ bounds every induced error in local Gram entries. The local integral enclosure uses tabulated outward intervals and elementary arithmetic with binary64 rounding assumptions. These are computer-assisted certificates. The endpoint verification and the proofs above have no proof-assistant formalization.

The H$_2$ overlap lies in $[0.8256992425,0.8256992449]$ and the HeH$^+$ overlap is approximately $0.9178983172$. They give fixed-order rates of $0.42688594$ and $0.24708969$ bits per site respectively. With a known equal fraction of the two site types the exponent is $0.33698781$ bits per site. Alternatively, let *each* input site choose H$_2$ at $1.40$ or $5.00$ bohr or HeH$^+$ at $1.46$ bohr, using the same two-electron occupation labels. The ternary exponent is between $0.7087844$ and $0.7087961$ bits per site. Here both species identity and geometry can vary.

For the ternary enclosure, use trial weights $w=(0.15707,0.43337,0.40956)$, the letter Gram matrix $G$, and $D=\operatorname{diag}(\sqrt{w_j})G\operatorname{diag}(\sqrt{w_j})$. If $A$ has columns $\sqrt{w_j}\psi_j$, then $D=A^\dagger A$ and $\rho_w=AA^\dagger$ have identical positive spectra. For $f(t)=-t\log_2 t$, $\operatorname{tr} f(D)=S(\rho_w)$ lower-bounds the maximum. Relative entropy positivity gives $S(\rho)\le-\operatorname{tr}(\rho\log_2\rho_w)$ on this span. Its maximum over mixtures is bounded by the largest single-letter value, $f(D)_{jj}/w_j$, using $A^\dagger(-\log_2\rho_w)A=f(D)$. Three disjoint sign changes of the interval characteristic determinant enclose all three positive eigenvalues. Quadratic spectral projectors $\prod_{\ell\ne j}(D-\lambda_\ell I)/(\lambda_j-\lambda_\ell)$ enclose each diagonal of $f(D)$.

**Failure witness.** Replacing the $3.00$-bohr HeH$^+$ letter by a $4.00$-bohr letter allows electron transfer from $5.00$-bohr H$_2$. The energy of occupations $(1,3)$ minus $(2,2)$ lies in $[-0.01152536,-0.01152527]$ hartree. Thus arbitrarily weak intersite coupling can coexist with the wrong ground occupation for an assumed product of target-charge fragments. The accepted $3.00$-bohr value followed this failure and is a checked construction.

### Scalar queries and molecular checks

For a separate H$_2$ alphabet at $1.40,1.48$ bohr, the certified isolated increment $\Delta$ lies between $1768.05$ and $1768.10$ microhartree. Both letters have charged margins above $0.3335$ hartree at $\mu=-0.25$ hartree. If $j$ bonds are long then the full energy differs from $nE_2(1.40)+j\Delta$ by at most $\eta$. Since $\epsilon+\eta<\Delta/2$, rounding an $\epsilon$-accurate prediction recovers $j$ exactly using the specified exact reference constants. Leaving one unknown length unread makes two counts possible, so every deterministic method must read all $n$ site labels in the worst case. Under uniform independent labels, any decision leaf with an unread label has uniformly random count parity, even after fixing an algorithm's random coins. Thus bounded worst-input failure probability $\beta$ forces average cost at least $(1-2\beta)n$ over these inputs, and at least that expected cost on some input. A single-pass exact count and monomer sum attain $n$ reads. The tabulated monomer energy precision must increase as $O(\log n)$ additional bits to maintain fixed absolute precision. Supplying the histogram directly changes the input model.

**Guarded scalar lookup.** Let A, B and C denote H$_2$(1.40 bohr), H$_2$(5.00 bohr) and HeH$^+$(1.46 bohr), respectively. For each letter $j$ the stored two-electron monomer energy interval $[\ell_j,u_j]$ includes intrafragment nuclear repulsion. Let $m_j$ be its count. After checking the charge and gap premises for this catalogue, the lookup first requires $L\ge1000n^2$ bohr, the domain of (S2.1). With $\eta_L=4\times10^7 n^6/L$ hartree, the interval for the full ground energy is

$$
 [a,b]=\left[\sum_j m_j\ell_j-\eta_L,\ \sum_j m_j u_j+\eta_L\right].\qquad\text{(S2.2)}
$$

The midpoint is the sum of isolated-interval midpoints. The interfragment interaction enters only through the symmetric allowance $\eta_L$ in (S2.2). The implementation treats the stored binary endpoints as exact rationals, rounds the midpoint $q$ to the nearest $10^{-12}$ hartree (ties to even), and returns it only if $\max(q-a,b-q)\le10^{-6}$ hartree. It rounds displayed endpoints outward to 12 decimal places. On failure of either guard the estimator abstains. Direct molecular diagonalization, which includes all interfragment interactions, supplies the numerical comparison.

**Three distinct spacings.** We diagonalized the complete $M_s=0$ matrix (400 determinants, six electrons in six spatial orbitals) for all 27 ordered ternary trimers at each spacing. The historical large-spacing test used **two raised to the seventieth power**, $L=2^{70}=1\,180\,591\,620\,717\,411\,303\,424$ bohr. We added the separate case $L=270$ bohr so the decimal and exponential inputs can be checked directly. For each spacing the following counts compare the bare tabulated monomer midpoint to the floating-point full-CI energy:

| Center spacing (bohr) | Guard accepts | Midpoints within 1 µEh | Largest absolute midpoint error (µEh) |
| --- | ---: | ---: | ---: |
| 32 | 0/27 | 10/27 | 78,087.6 |
| 270 | 0/27 | 20/27 | 9,259.23 |
| $2^{70}$ | 27/27 | 27/27 | 0.0300 |

The 32- and 270-bohr rows both fall below the guard's $9{,}000$-bohr domain threshold. In the all-C trimer at 270 bohr, the full energy is $-8.544162592137$ hartree. The sum of three directly diagonalized isolated-ion energies is $-8.553421789010$ hartree, giving a signed sum-minus-full error of $-9{,}259.197$ µEh. Using the stored midpoint sum instead gives $-9{,}259.227$ µEh. The leading monopole repulsion of three unit charges is $1/L+1/L+1/(2L)=2.5/L$ hartree, which accounts for the sign and scale. At two-to-the-seventieth bohr the all-C lookup instead returns $-8.553421819007$ hartree, with displayed interval $[-8.553421849035,-8.553421788980]$ hartree. All 27 full-CI comparison values at that spacing lie inside their respective intervals. The finite-precision diagonalizations check the calculations numerically. The certificate rests on the charge sectors, stored monomer enclosures and (S2.1).

For a separate panel of neutral binary trimers at $8,16,24,48$ bohr the worst observed **product Ritz** errors were respectively $6.973,0.1110,0.00981,0.000154$ µEh. This comparator evaluates the full Hamiltonian on an isolated-product trial state, retaining its interaction expectation. Establishing a practical spacing criterion for larger arrays requires stronger estimates. The results concern finite-basis clamped-nuclei energies. Gradients, basis-set convergence and delocalized bonding require separate evidence.

The archive's universal/limits directory contains the molecular inputs and interval calculations in charges.py, rank.py, mixed.py, ternary.py and sorting.py, with corresponding JSON records. The historical trimer test is in catalogue_check.py and catalogue_check.json. The predictor and local energy intervals are in histogram.py and mixed.json. The revision's trimer_replay.py and trimer_replay.json add the 270-bohr control, the 81 direct energies, guard outputs and input hashes (see S6 for access). The alternate review includes an exact rational four-site check of the binary projection formula at every rank and a five-site test of all pairwise Gram bounds for three sorted letters. The finite binary Toeplitz refinement uses only the stated molecular overlap and gap endpoints.
