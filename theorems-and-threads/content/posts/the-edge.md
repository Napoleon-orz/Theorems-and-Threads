---
title: "The Edge"
date: 2026-12-09
category: Mathematics
summary: "Reflections on an object's hidden nature and the mathematical dialogue between what lies inside a domain and what can be observed along its boundary."
---

*Reflections on an object's/area's hidden nature and also on the interaction between the observable and true natures of an object.*

Boundaries can be utilised to differentiate between various objects, and so can be employed to establish a system.

Walls are used to divide up spaces. Likewise, the coast is a boundary between the land and the sea. And similarly, a star's surface is a boundary between the star's core and space.

Whilst we frequently perceive boundaries to be fixed, they typically only show us an object's limiting extent, and not always what is outside of it.

However, maths perceives this in a slightly differing manner.

Often, given suitable circumstances, it is possible to infer the nature of an area based on data regarding its boundary. Even if we are unable to directly study an area's inner workings, these inner workings can still exert a mathematical effect upon the area's boundary.

Whilst this is an interesting feature for one differential equation in particular, it is also applicable to other areas of science including fluid dynamics, medical imaging, electrodynamics and elasticity—and indeed numerous further branches of applied mathematics.

Furthermore, as previously mentioned, the connection can be reversed. Not only can an area's internal field affect its boundary, but the boundary can also supply us with data regarding this internal field. Complicating matters further, if a boundary starts to change, then both the boundary and the associated field can develop simultaneously.

I initially encountered this in an unexpected area.

## Motivation for my investigation

Dr Amlan K. Barua from IIT Dhanbad gave a talk concerning the use of boundary integral techniques in a Hele-Shaw problem at ICRTACM 2026 at REVA University.

Whilst I am not familiar with fluid mechanics in great detail, it was difficult for me to follow the mathematics in the talk. However, I was intrigued by the method that was being utilised.

Typically, in fluid mechanics, a domain will be split up into sub-domains and the relevant equations are solved on each sub-domain to model the system.

In some situations though, it is feasible to express the relevant equations in terms of boundary data.

On initial inspection, this seems extremely similar to standard numerical modelling. If boundary data is sufficient to investigate a system then why consider internal data?

There is, nevertheless, a deeper concept associated with this technique.

Although a boundary and the domain that it surrounds are generally considered as being separate entities, they are in fact linked mathematically. The domain's field is dependent on both the domain and the boundary conditions and conversely, the boundary can react to the domain's field. With an understanding of this link, it is perhaps not essential to individually assess each point inside a domain to gather insightful information regarding that domain.

I started to question whether this principle was unique to fluid mechanics or whether it is a broader mathematical phenomenon.

This area has in fact been researched in depth. It is especially prominent within partial differential equations and inverse problems.

Amazingly, it is even applicable to our own bodies.

## 1. Recovering an inner structure

Imagine that a doctor wants to assess the condition of a patient's chest. Directly examining the internal structure is not always practical. Instead, medical technologies can use measurements taken from outside the body to construct an image of what lies within.

One such technology is known as Electrical Impedance Tomography (EIT).

In EIT, multiple electrodes are placed around the patient's chest. Small electrical currents are applied through selected electrodes, and the resulting voltages are measured at others.

The process is repeated using different electrode arrangements.

How does this help us understand the body's internal structure?

Different biological tissues have different electrical conductivities. Consequently, the distribution of electrical current inside the body depends on the properties of the tissues through which it passes.

The internal conductivity distribution therefore influences the measurements made at the body's boundary.

Our task is to work backwards: to use the external measurements to infer the internal structure.

![Electrode layout for Electrical Impedance Tomography (EIT) and cross-section of reconstructed lungs](/images/the-edge/eit-lungs.jpg)

*Electrode layout for Electrical Impedance Tomography (EIT) and cross-section of reconstructed internal conductivity.*

### Mathematics of an unseen inner structure

In a basic static model, the electric potential $u$ in a conducting region satisfies

$$
\nabla\cdot\left(\sigma(x)\nabla u(x)\right)=0,
$$

where $\sigma(x)$ is the electrical conductivity at position $x$.

This equation assumes that the medium is conducting, that there are no internal current sources or sinks, and that the situation can be treated as quasi-static.

If we know the conductivity distribution of a region, we can calculate the electric potential and current at its boundary, provided suitable boundary conditions are specified.

This is called a **forward problem**.

But what if we do not know the conductivity distribution? Suppose we have access only to measurements made at the boundary. Can we recover $\sigma(x)$?

$$
\boxed{
\text{Boundary measurements}
\longrightarrow
\text{Interior conductivity}
}
$$

This is an **inverse problem**.

It is closely related to the famous Calderón inverse conductivity problem, one of the central questions in inverse boundary value theory.

An important mathematical object in this problem is the **Dirichlet-to-Neumann map**. It describes how a prescribed electric potential on the boundary produces a corresponding normal current flux.

If $u$ solves the conductivity equation with boundary value $f$, the map can be written as

$$
\Lambda_\sigma(f) =
\left.
\sigma\frac{\partial u}{\partial n}
\right|_{\partial\Omega},
$$

where $n$ is the outward unit normal to the boundary and $\Omega$ is the region under consideration.

In other words, we prescribe the potential at the boundary and measure the resulting current flowing through it.

Can this information be used to recover the internal conductivity distribution?

The answer depends on the assumptions and the type of data available.

For certain classes of scalar conductivity distributions, uniqueness results show that complete boundary measurements can determine the conductivity. However, the situation changes when the conductivity is anisotropic, when only part of the boundary is accessible, or when measurements are incomplete.

There is also a separate difficulty: **stability**.

Even when a solution is theoretically unique, small errors in boundary measurements can produce large errors in the reconstructed internal structure. A reconstruction may therefore be mathematically possible but practically unreliable.

These are not merely engineering concerns. They are fundamental mathematical questions about what information boundary measurements actually contain.

### Mathematics to hide an inner structure

If an internal structure can be investigated using external boundary measurements, could we also engineer a structure so that it becomes difficult to detect?

Research in transformation optics and electromagnetic cloaking investigates precisely this possibility.

By carefully designing material properties, it is possible, in idealised theoretical settings, to guide electromagnetic fields around a region. This can alter the fields observed outside the region and, under suitable conditions, make the hidden object difficult to detect.

Mathematically, this is closely related to the same relationship between an interior and its boundary, but the objective is different.

Medical imaging attempts to recover information about an internal structure from external measurements. Cloaking attempts to control the information that an external observer can obtain.

Both, nevertheless, rely on the relationship between the properties of a region and the fields measured at its boundary.

## 2. Why does a liquid form fingers?

Now consider some less intuitive connections.

Look at photographs of lightning, a crack spreading through glass, and a less viscous fluid displacing a more viscous fluid through a narrow channel.

There is a striking visual similarity between these patterns.

![Crack propagation patterns in glass over time](/images/the-edge/glass-fracture.webp)

*Progressive crack branching patterns in glass, illustrating how evolving boundary geometry concentrates stress and shapes further propagation.*

Although these systems involve very different physical processes—lightning is an electrical phenomenon, glass fractures under mechanical stress, and fluids displace one another through fluid dynamics—they share some interesting mathematical features.

Consider the familiar equation

$$
\boxed{\Delta u=0}.
$$

Laplace's equation appears in each of these areas under suitable assumptions.

The physical meaning of $u$ differs between applications. It might represent pressure, electric potential or another field. What matters here is that the field is governed by an equation whose solution depends strongly on the geometry of the region and its boundary conditions.

Now suppose that the boundary is allowed to move.

In certain simplified free-boundary models, its normal velocity can be expressed as

$$
V_n=-\mu\frac{\partial u}{\partial n},
$$

where $V_n$ is the normal velocity, $n$ is the outward normal, and $\mu$ is a model-dependent coefficient.

This is not a universal law for every moving boundary. It represents a particular class of models in which the normal derivative of a field determines the speed of the interface.

The important feature is the feedback between the field and the boundary.

The field depends on the current geometry, while the field's normal derivative determines how the geometry changes.

We can summarise the interaction as

$$
\text{Geometry}
\rightarrow
\text{Field}
\rightarrow
\text{Motion}
\rightarrow
\text{New geometry}.
$$

This is a concise description of a much more complicated physical interaction.

### Hele-Shaw flow – fluid geometry

A Hele-Shaw cell consists of two parallel plates separated by a small gap. Fluid flows through the narrow space between them.

For an incompressible Newtonian fluid, under the usual Hele-Shaw approximation and away from sources and sinks, the pressure satisfies Laplace's equation:

$$
\Delta p=0.
$$

The depth-averaged fluid velocity is described by Darcy's law:

$$
\mathbf{v} = -\frac{b^2}{12\mu}\nabla p,
$$

where $b$ is the separation between the plates and $\mu$ is the fluid's dynamic viscosity.

Now consider a less viscous fluid invading a more viscous one.

Even if the interface is initially flat, it may not remain so. A small irregularity can protrude slightly into the neighbouring fluid. This changes the pressure field, which in turn changes the flow near the interface. Under the appropriate conditions, the flow can amplify the original irregularity.

The protrusion may continue to grow into a finger-like structure.

This is known as the **Saffman–Taylor instability**, commonly associated with viscous fingering.

What determines whether an irregularity grows or disappears?

Mathematicians investigate this through stability analysis.

For example, consider a roughly circular interface. A small perturbation can be represented as

$$
r(\theta, t) = R(t)+\epsilon a_n(t)\cos(n\theta),
$$

where $R(t)$ is the average radius, $\epsilon$ is a small perturbation parameter, and $a_n(t)$ describes the amplitude of a particular angular mode.

If the amplitude of a mode grows with time, that mode is unstable. If it decays, the mode is stable.

Different modes correspond to different patterns along the boundary. Surface tension tends to suppress sufficiently short-wavelength disturbances, while the fluid instability can amplify other disturbances.

The resulting pattern is therefore not arbitrary. It emerges from the interaction between the system's physical properties and its geometry.

This is particularly interesting when considered alongside boundary integral methods.

In Hele-Shaw flow, the pressure field is related to the geometry of the fluid region. The pressure gradient determines the fluid velocity, and the velocity influences the movement of the interface. That new interface then changes the domain in which the pressure field is defined.

The boundary is therefore both a geometrical feature of the problem and an unknown that evolves as the system develops.

### Lightning – a field that helps construct its own boundary

Another example can be found in electrical discharge.

In a region where there is no free charge, the electric potential may satisfy

$$
\Delta\phi=0,
$$

provided the electric field is also electrostatic. The electric field is then given by

$$
\mathbf{E}=-\nabla\phi.
$$

As an electrical discharge develops, the geometry of its advancing boundary affects the electric field around it. Local concentrations of the electric field can, in turn, influence where the discharge develops next.

The discharge therefore changes the environment that partly determines its own subsequent formation.

Free-boundary models can be useful for studying aspects of this process.

However, actual lightning is considerably more complicated. It involves ionisation, space charge, plasma behaviour and other physical processes. It would therefore be misleading to describe lightning purely as Laplacian growth.

Simplified models are still valuable because they help illustrate how field concentration and boundary geometry can contribute to the formation of irregular patterns.

Researchers have investigated free-boundary models motivated by electrical breakdown. Work by Kao, Brau, Ebert, Schäfer and Tanveer is one example: [Research paper](https://ir.cwi.nl/pub/17224).

### Cracks – geometry and stress concentration

Finally, imagine replacing electric potential with mechanical stress.

Within linear elasticity theory, the displacement field $\mathbf{u}$ in a homogeneous, isotropic elastic region, in the absence of body forces, satisfies the Navier–Cauchy equation:

$$
\mu\nabla^2\mathbf{u} + (\lambda+\mu)\nabla(\nabla\cdot\mathbf{u}) = 0,
$$

where $\lambda$ and $\mu$ are the Lamé parameters describing the material's elastic properties.

When a crack forms, the geometry of the material changes. More importantly, mechanical stresses become concentrated near the crack tip.

Within idealised linear elastic fracture mechanics, the leading-order stress field near a crack tip has the form

$$
\sigma_{ij}(r,\theta)
\sim
\frac{K_I}{\sqrt{2\pi r}}f_{ij}(\theta),
$$

where $K_I$ is the mode-I stress intensity factor, $r$ is the distance from the crack tip, and $f_{ij}(\theta)$ describes the angular variation of the stress components.

The expression shows that the stress becomes increasingly large as the crack tip is approached. In a real material, this idealised singularity is limited by processes such as plastic deformation or other material-scale effects.

Under suitable loading conditions, a crack can propagate. Its changing geometry then alters the stress field around it.

A fluid finger and a crack are not physically equivalent. The interesting connection is instead the mathematical feedback between a boundary and a field: the field is governed by equations in the surrounding region, while the boundary's geometry influences that field and can itself evolve in response to it.

In fracture mechanics, boundary element methods can be particularly useful because the crack surfaces and their boundary conditions play a central role in the analysis.

As these examples suggest, the most important part of a physical problem is not always the entire region. Sometimes it is the boundary through which the system interacts with its surroundings.

## 3. Altering a boundary's future

So far, we have considered boundaries that provide information and boundaries that can move.

Moving boundaries introduce an additional difficulty.

If a region is represented by $\Omega(t)$, its geometry can change over time. We therefore cannot always specify the region on which the governing equations are defined before solving the problem.

A free-boundary problem generally involves an equation governing an internal field and a separate condition describing how the boundary moves.

A general form for the normal velocity is

$$
V_n =
F\left(
u,\frac{\partial u}{\partial n},
\kappa,\ldots
\right),
$$

where $V_n$ is the normal velocity, $u$ is an internal field, $\kappa$ is the boundary curvature, and $F$ represents a model-dependent relationship.

The internal field influences the boundary's movement, while the boundary's changing geometry affects the field.

The two therefore evolve together.

It may be relatively straightforward to analyse a physical quantity inside a fixed region. It is considerably more challenging to analyse that quantity while simultaneously determining how the region itself changes.

### A plasma contained by invisible barriers

Plasma can be confined within a tokamak using magnetic fields.

Unlike a conventional container, there is no solid vessel holding the plasma in its desired shape. Instead, the equilibrium geometry is determined by the interaction between the magnetic field and the plasma pressure.

For an axisymmetric equilibrium, the Grad–Shafranov equation can be written as

$$
\Delta^*\psi = -\mu_0 R^2 p'(\psi) - F(\psi)F'(\psi),
$$

where

$$
\Delta^* =
R\frac{\partial}{\partial R}
\left(
\frac{1}{R}\frac{\partial}{\partial R}
\right)
+ \frac{\partial^2}{\partial Z^2}.
$$

Here, $\psi$ is the poloidal magnetic flux function, $p(\psi)$ is the plasma pressure expressed as a function of that flux, and $F(\psi) = R B_\phi$, where $B_\phi$ is the toroidal magnetic-field component. The primes denote differentiation with respect to $\psi$.

The plasma boundary is an important part of the equilibrium problem. External magnetic coils produce fields that influence the plasma, while the plasma's own current and pressure contribute to the overall magnetic equilibrium.

Consequently, the plasma geometry is part of the solution and cannot always be specified independently in advance.

This is an example of a free-boundary equilibrium problem.

There is an interesting mathematical connection between the geometry of an otherwise inaccessible plasma and the magnetic behaviour that can be observed and controlled externally.

### When two boundaries unite

Consider two liquid droplets approaching one another.

Initially, they have separate interfaces. Eventually, a small liquid bridge forms between them. This bridge grows, and the droplets coalesce.

Geometrically, the change is significant: two separate liquid regions become one.

![Progressive stages of droplet coalescence](/images/the-edge/droplet-coalescence.webp)

*Progressive stages of droplet contact and coalescence, showing how surface tension and interface geometry govern topological change.*

The pressure difference across a curved liquid interface is related to its curvature through the Young–Laplace equation:

$$
\Delta p = \gamma\kappa,
$$

where $\gamma$ is the surface tension and $\kappa$ is the sum of the principal curvatures, with the sign depending on the chosen convention for the surface normal.

Initially, the liquid bridge can be extremely narrow. Its curvature can therefore be large, producing strong local pressure differences and rapid flow near the bridge.

Mathematical analysis often involves identifying the relevant scaling relationships and understanding the behaviour near the formation of the bridge, where the geometry changes rapidly.

It is important to understand not only how quickly the droplets approach one another, but also what happens as the topology of the liquid region changes.

This phenomenon has applications in inkjet printing, sprays, emulsions, pharmaceutical manufacturing and microfluidics.

It is also mathematically interesting because it raises questions about how to formulate and analyse free-boundary equations when the connectivity of a boundary changes.

### A blood vessel boundary

A cerebral aneurysm provides another example of an active boundary.

An aneurysm is a localised dilation of a blood vessel. The vessel's geometry affects the blood-flow field, while the blood flow exerts mechanical stresses on the vessel wall.

A simplified representation of this interaction is

$$
\text{Vessel geometry}
\rightarrow
\text{Blood flow}
\rightarrow
\text{Wall stress}
\rightarrow
\text{Wall deformation}.
$$

This type of problem involves fluid mechanics, elasticity and fluid–structure interaction.

Here, the boundary is not merely a geometrical feature. It is also an active part of the physical system, responding to the forces exerted by the fluid.

Realistic modelling of aneurysms generally requires computational fluid dynamics, models of vessel-wall mechanics and, where relevant, patient-specific information. These are not straightforward boundary integral problems.

Nevertheless, the example is useful because it demonstrates how the behaviour of an internal flow and the mechanics of its surrounding boundary can become closely connected.

## 4. Analysis and prediction

Across all these examples, there is an important distinction to make.

Recovering the internal conductivity of a body from external electrical measurements is an **inverse problem**.

Calculating the pressure field in a Hele-Shaw cell from its domain geometry and boundary conditions is a **forward problem**. The calculation may be reformulated using a boundary integral method.

Analysing how the fluid interface itself evolves is a **free-boundary problem**.

Although these ideas are mathematically related, they address different questions.

It is therefore important to ask whether a boundary contains enough information to determine the internal structure of a system.

For certain elliptic equations, boundary information can uniquely determine an internal solution, provided the relevant conditions are satisfied.

For other problems, the available information may be insufficient. Different internal structures can produce the same measured boundary data, depending on the model and the measurements available.

Even when uniqueness is possible, stability can remain a problem.

There are therefore at least two different limitations on how much a boundary can tell us about an internal structure:

- **Uniqueness:** There may not be enough information to determine the internal structure uniquely.
- **Stability:** Even if the internal structure is uniquely determined in theory, small errors in the boundary measurements may make its recovery unreliable in practice.

For time-dependent systems, knowing the boundary at one particular instant may also be insufficient to predict its future evolution. We would need to understand the governing physical laws, relevant parameters and initial conditions.

A boundary is not a substitute for physics. Rather, it can provide a way to express, impose and investigate physical constraints.

This interplay between mathematical and physical questions is what makes the subject so interesting. We are not simply looking for a clever computational shortcut. We are exploring how physical information relates to mathematical observability.

## 5. Is there a shared mathematics for disparate physical worlds?

I believe this is where the topic becomes especially engaging.

The physical mechanisms in the examples we have discussed are distinct. A fluid forms fingers because of an interfacial instability. An electrical discharge branches through the interaction between an advancing discharge and the electric field. A crack propagates because of mechanical stresses near its tip. A droplet coalesces as its interface evolves and its topology changes.

Yet these systems share several mathematical features.

They involve equations governing fields within a region, relationships connecting those fields to boundaries, and normal derivatives that describe how fields behave at those boundaries.

Their geometry can influence the evolution of their interfaces. Their stability can depend on whether perturbations are amplified or suppressed. Some also involve singular behaviour or changes in topology.

Although the physical systems differ, there is potential to investigate the mathematical structures they have in common.

Do different moving-boundary systems exhibit analogous stability properties? Can similar singular behaviours arise from different governing equations? Under what conditions can boundary integral methods be used to represent different physical systems?

These questions are more meaningful than simply pointing out visual similarities between lightning and liquid fingers.

Visual resemblance may provide a starting point, but the mathematics behind the patterns is what allows us to determine whether a deeper connection exists.

## 6. What does a boundary really know?

Returning to my initial question, suppose we have access to a boundary and can collect all the information it provides.

Can we then determine what lies within?

As discussed earlier, the answer depends partly on what we mean by *all the information*.

Do we know the potential but not the current? The pressure but not the normal velocity? Do we have a single snapshot or a complete record of the boundary over time? Is the geometry known precisely? Are measurements collected continuously or only at a limited number of points?

These distinctions can substantially change the mathematical problem and its solution.

The Dirichlet problem for Laplace's equation provides a relatively clear example: under suitable conditions, specifying the boundary values determines a unique harmonic function inside the region.

Recovering an unknown conductivity distribution from boundary measurements is considerably more difficult.

Predicting the evolution of a moving fluid boundary introduces another layer of complexity.

There is no general theorem stating that the exterior of every physical system contains complete information about its interior.

Instead, we can ask:

> What specific conditions allow boundary measurements to determine an internal state uniquely and robustly? How does this change when the boundary itself is moving?

These questions connect several subject areas that are often studied independently. They also suggest a possible direction for further mathematical investigation.

One starting point would be to study the Dirichlet-to-Neumann map and the inverse conductivity problem, identifying what information can be recovered from boundary measurements.

Green's functions and boundary integral methods could then be used to investigate how internal fields can be represented through boundary quantities.

Finally, free-boundary evolution could be studied to understand how internal fields influence the development of surrounding interfaces.

Hele-Shaw flow is particularly useful as a starting example because it provides a concrete physical setting in which boundary shape, internal pressure and interface development are directly connected.

Such a system could provide a foundation for exploring the broader questions raised throughout this article.

## 7. A boundary is more than just a boundary

We usually think of the interior of an object as the place where its true behaviour occurs, and its boundary as the interface separating it from the external environment.

Mathematics suggests that a boundary can be considerably more important than this simple description implies.

It can provide information about an internal region, constrain the possible states of a system and, in some cases, help determine the field that causes it to move. Its geometry can also influence how the system develops.

Sometimes internal information can be recovered from boundary data. In other situations, that information may be incomplete or difficult to recover reliably. And in certain physical systems, the boundary itself becomes a dynamic part of the problem.

These are not simply different applications of the same mathematical method. They raise broader questions about the relationship between a physical system and the information that can be obtained about it.

We cannot always access or observe a system in its entirety. Often, what we can measure is how it behaves at its boundary or how it interacts with its surroundings.

Mathematics allows us to investigate how much information can be extracted from these observations, while also identifying the fundamental limitations of doing so.

Perhaps this is the most fascinating aspect of a boundary.

It does not always contain complete information about the region it encloses. Nevertheless, it may reveal substantially more than we initially expect.

Understanding precisely how much information it can provide is a question that connects fluid mechanics, inverse problems, geometry and the physics of evolving systems.

Indeed, the boundary of a world can be remarkably informative.

## Further reading

### On Hele-Shaw flow and moving interfaces
- Morrow, Moroney, Dallaston and McCue (2021), [A Review of One-Phase Hele-Shaw Flows and a Level-Set Method for Nonstandard Configurations](https://journal.austms.org.au/ojs/index.php/ANZIAMJ/article/view/16689).
- Casademunt (2004), [Viscous Fingering as a Paradigm of Interfacial Pattern Formation](https://pubmed.ncbi.nlm.nih.gov/15446992/).

### On inverse problems and boundary information
- Günther Uhlmann (2009), [Electrical Impedance Tomography and Calderón's Problem](https://doi.org/10.1088/0266-5611/25/12/123011).
- Günther Uhlmann (2014), [Inverse Problems: Seeing the Unseen](https://link.springer.com/article/10.1007/s13373-014-0051-9).

### On other moving-boundary systems
- Kao et al. (2010), [A Moving Boundary Model Motivated by Electric Breakdown](https://ir.cwi.nl/pub/17224).
- Aliabadi (1997), [Boundary Element Formulations in Fracture Mechanics](https://www.scilit.com/publications/ec33baad7b4bb57dc4a67ee36901b89e).
- Eggers, Sprittles and Snoeijer (2025), [Coalescence Dynamics](https://doi.org/10.1146/annurev-fluid-121021-044919).

### On mathematical foundations
- Colton and Kress, [Integral Equation Methods in Scattering Theory](https://epubs.siam.org/doi/10.1137/1.9781611973167).

---

> **Author's Note (An Apology):** Out of frustration and a shortage of time, I used AI to help correct my grammar, punctuation, and the structure of the mathematical formulation in this essay. I do not support AI writing at all—I genuinely believe there is nothing more beautiful than seeing humans articulate their own thoughts in their own voice—and for turning to it here, I am truly sorry.
