# Foundation Lesson 2 — Fluid mechanics for petroleum engineering

Lesson 2 builds the fluid-mechanics base you will use later in drilling hydraulics, drilling-fluid design, well control, reservoir flow, production tubing, pipelines, pumps, and separators. The key idea is simple: petroleum engineering is largely about understanding **how fluids behave under pressure and how they flow through rock, pipe, annuli, and equipment**.

## 1. Fluid-mechanics foundation

### What is a fluid?

A **fluid** is a substance that continuously deforms when a shear force is applied. Liquids and gases are fluids:

- Liquids have a nearly fixed volume but take the shape of their container.
- Gases have neither fixed shape nor fixed volume; they are highly compressible.
- In petroleum engineering, the main fluids are oil, gas, water, drilling fluid, cement slurry, completion brine, stimulation fluids, and multiphase mixtures.

Fluid mechanics has two main parts:

| Area | Main question | Petroleum examples |
|---|---|---|
| Fluid statics | What pressure does a fluid exert when it is not moving? | Mud hydrostatic pressure, reservoir pressure, tank pressure |
| Fluid dynamics | How does a fluid behave when it moves? | Flow through drill pipe, annulus, tubing, pipelines, chokes, pumps |

### Important basic quantities

| Quantity | Symbol | SI unit | Meaning |
|---|---|---|---|
| Mass | \(m\) | kg | Amount of matter |
| Force | \(F\) | N | Push or pull |
| Pressure | \(P\) | Pa, kPa, MPa | Force per unit area |
| Density | \(\rho\) | kg/m³ | Mass per unit volume |
| Volume | \(V\) | m³ | Space occupied by fluid |
| Flow rate | \(Q\) | m³/s | Volume flowing per unit time |
| Mass flow rate | \(\dot{m}\) | kg/s | Mass flowing per unit time |
| Velocity | \(v\) | m/s | Speed of fluid movement |
| Viscosity | \(\mu\) | Pa·s or cP | Fluid resistance to flow |
| Elevation | \(z\) | m | Height relative to reference level |

### Flow rate

Volumetric flow rate is:

\[
Q = \frac{V}{t}
\]

Where:

- \(Q\) = flow rate.
- \(V\) = volume.
- \(t\) = time.

For flow inside a pipe:

\[
Q = A \times v
\]

Where:

- \(A\) = cross-sectional flow area.
- \(v\) = average fluid velocity.

For a circular pipe:

\[
A = \frac{\pi D^2}{4}
\]

Therefore:

\[
Q = \frac{\pi D^2}{4} \times v
\]

### Worked example: Flow velocity in a pipe

Water flows at:

\[
Q = 0.03 \text{ m}^3/\text{s}
\]

through a pipe with internal diameter:

\[
D = 0.10 \text{ m}
\]

First, calculate area:

\[
A = \frac{\pi (0.10)^2}{4}
\]

\[
A = 0.007854 \text{ m}^2
\]

Now calculate velocity:

\[
v = \frac{Q}{A}
\]

\[
v = \frac{0.03}{0.007854}
\]

\[
v = 3.82 \text{ m/s}
\]

So the average flow velocity is:

\[
\boxed{3.82 \text{ m/s}}
\]

This same principle applies to drilling-fluid flow through drill pipe, bit nozzles, annulus, flowlines, and surface equipment.

***

## 2. Viscosity and fluid rheology

### What is viscosity?

Viscosity is a fluid’s internal resistance to flow. It describes how strongly layers of fluid resist sliding past each other.

Think of these examples:

- Water has low viscosity and flows easily.
- Diesel has low viscosity.
- Heavy oil has high viscosity.
- Honey has much higher viscosity than water.
- Drilling mud may have complex viscosity because it contains solids, polymers, clay, weighting material, and chemical additives.

Viscosity matters because it affects:

- Pressure losses in pipes and annuli.
- Pump pressure.
- Hole cleaning.
- Cuttings transport.
- ECD, equivalent circulating density.
- Drill-bit hydraulic performance.
- Oil and gas production rates.
- Pipeline transportability.
- Artificial-lift requirements.

### Dynamic viscosity

Dynamic viscosity is represented by:

\[
\mu
\]

The SI unit is:

\[
\text{Pa·s}
\]

In petroleum work, viscosity is often expressed in **centipoise**, cP.

\[
1 \text{ Pa·s} = 1{,}000 \text{ cP}
\]

\[
1 \text{ cP} = 0.001 \text{ Pa·s}
\]

Approximate examples:

| Fluid | Approximate viscosity |
|---|---:|
| Air | 0.018 cP |
| Water at room temperature | 1 cP |
| Diesel | 2–5 cP |
| Light crude | 1–10 cP |
| Heavy crude oil | Hundreds to thousands of cP |
| Drilling fluid | Depends strongly on solids, additives, temperature, and shear rate |

### Shear stress and shear rate

Imagine two flat plates with fluid between them:

```text
Top plate moves right  →
────────────────────────
        Fluid
────────────────────────
Bottom plate remains still
```

The moving top plate drags the fluid layer next to it. That layer drags the next layer, and so on. This creates **shear**.

- **Shear stress**, \(\tau\): force per unit area acting parallel to the fluid layer.
- **Shear rate**, \(\dot{\gamma}\): rate at which one fluid layer moves relative to another.

For a simple Newtonian fluid:

\[
\tau = \mu \dot{\gamma}
\]

Where:

- \(\tau\) = shear stress.
- \(\mu\) = dynamic viscosity.
- \(\dot{\gamma}\) = shear rate.

### Newtonian fluids

A Newtonian fluid has constant viscosity at a fixed temperature and pressure.

Examples, approximately:

- Water.
- Diesel.
- Light oils.
- Many simple liquids.

If you double the shear rate, the shear stress also doubles. The viscosity remains the same.

```text
Shear stress
     |
     |         /
     |       /
     |     /
     |___/____________ Shear rate
```

### Non-Newtonian fluids

A non-Newtonian fluid does not have one constant viscosity under all flow conditions. Its resistance to flow changes with shear rate, time, temperature, or fluid structure.

Drilling fluids are commonly treated as non-Newtonian fluids because they contain clay, barite, polymers, cuttings, and chemical additives.

Important non-Newtonian behavior includes:

| Fluid behavior | Meaning | Petroleum relevance |
|---|---|---|
| Shear-thinning | Viscosity decreases as shear rate increases | Common and desirable in many drilling fluids |
| Shear-thickening | Viscosity increases as shear rate increases | Can create pumping and handling difficulties |
| Yield-stress behavior | Fluid needs a minimum force before it starts flowing | Helps suspend barite and lift cuttings |
| Thixotropy | Fluid becomes thinner when agitated and thickens when static | Important for gel strengths and suspension |

### Bingham plastic model

The Bingham plastic model is commonly used as a practical approximation for drilling-fluid rheology:

\[
\tau = \tau_y + \mu_p \dot{\gamma}
\]

Where:

- \(\tau\) = shear stress.
- \(\tau_y\) = yield stress or yield point.
- \(\mu_p\) = plastic viscosity.
- \(\dot{\gamma}\) = shear rate.

A Bingham plastic fluid needs a minimum shear stress before it begins to flow. After that threshold, shear stress and shear rate have an approximately linear relationship. SLB describes plastic viscosity as the slope of this relationship after the yield point, while yield point is the extrapolated stress at zero shear rate.[1][2][3]

```text
Shear stress
     |
     |             /
     |           /
     |         /
     |       /
     |______|____________ Shear rate
            ↑
       Yield point
```

### Plastic viscosity, PV

Plastic viscosity mainly reflects mechanical friction inside drilling mud, including:

- Solids concentration.
- Size and shape of solids.
- Barite content.
- Clay content.
- Base-fluid viscosity.

High PV often means the fluid has high solids loading or higher internal resistance. It can increase pump pressure and friction losses.

A lower PV generally supports lower pressure losses and can help drilling efficiency, but mud properties must always be optimized as a complete system—not by targeting one number alone. SLB notes that PV is the slope of the Bingham-plastic shear-stress/shear-rate line and that lower PV can support faster drilling due to lower mud viscosity at the bit.[2]

### Yield point, YP

Yield point reflects the attractive forces between particles in the mud. It is especially relevant to:

- Cuttings carrying capacity.
- Hole cleaning.
- Suspension of weighting material.
- Barite sag prevention.
- Transport of solids in the annulus.

A higher YP can improve cuttings transport, but excessively high YP can increase pressure losses, surge/swab risk, ECD, and pump demand. SLB states that YP is used to evaluate a mud’s ability to lift cuttings from the annulus and that a higher YP can improve carrying capacity relative to a lower-YP fluid of similar density.[3][4]

### Apparent viscosity, AV

Apparent viscosity is the viscosity measured at a particular shear rate. It is not necessarily constant for non-Newtonian fluids.

For a standard direct-indicating rotational viscometer:

\[
AV = \frac{\theta_{600}}{2}
\]

Where \(\theta_{600}\) is the 600-rpm dial reading.

SLB defines apparent viscosity as viscosity measured at a specified shear rate and notes that, in the Bingham model, apparent viscosity is one-half of the 600-rpm rotational-viscometer dial reading.[5]

### Basic mud-rheology calculation

Suppose viscometer readings are:

\[
\theta_{600} = 50
\]

\[
\theta_{300} = 30
\]

Calculate plastic viscosity:

\[
PV = \theta_{600} - \theta_{300}
\]

\[
PV = 50 - 30 = 20 \text{ cP}
\]

Calculate yield point:

\[
YP = \theta_{300} - PV
\]

\[
YP = 30 - 20 = 10 \text{ lb}/100\text{ ft}^2
\]

Calculate apparent viscosity:

\[
AV = \frac{\theta_{600}}{2}
\]

\[
AV = \frac{50}{2} = 25 \text{ cP}
\]

Therefore:

| Property | Result |
|---|---:|
| Plastic viscosity | 20 cP |
| Yield point | 10 lb/100 ft² |
| Apparent viscosity | 25 cP |

***

## 3. Flow regimes and Reynolds number

### Laminar flow

Laminar flow is smooth, orderly flow. Fluid layers move in relatively parallel paths with minimal mixing between layers.

```text
Flow direction →
────────────────────────
────────────────────────
────────────────────────
────────────────────────
```

Laminar flow generally occurs at lower flow velocity, higher viscosity, or smaller pipe diameter.

### Turbulent flow

Turbulent flow is irregular, highly mixed flow with eddies and fluctuating velocity.

```text
Flow direction →
~ ↗ ~ ↘ ~ ↗ ~ ↘ ~ ↗ ~
 ↘ ~ ↗ ~ ↘ ~ ↗ ~ ↘ ~
```

Turbulent flow generally occurs at higher velocity, lower viscosity, or larger pipe diameter.

Turbulence can improve mixing and cleaning, but it causes larger friction losses and higher pressure requirements.

### Reynolds number

Reynolds number predicts whether flow is more likely to be laminar or turbulent. It represents the ratio of inertial forces to viscous forces:

\[
Re = \frac{\rho v D}{\mu}
\]

Or, using kinematic viscosity:

\[
Re = \frac{vD}{\nu}
\]

Where:

- \(Re\) = Reynolds number; no unit.
- \(\rho\) = density.
- \(v\) = average velocity.
- \(D\) = pipe diameter.
- \(\mu\) = dynamic viscosity.
- \(\nu\) = kinematic viscosity.

NPTEL describes Reynolds number as the ratio of inertia effects to viscous effects, with the standard form \(\rho u d / \mu\).[6][7]

### Approximate flow-regime guide for a circular pipe

| Reynolds number | Typical flow regime |
|---:|---|
| Less than 2,100 | Laminar |
| 2,100–4,000 | Transitional |
| Greater than 4,000 | Turbulent |

These limits are a useful starting point for Newtonian flow in smooth circular pipes. Actual drilling-fluid flow is more complicated because mud can be non-Newtonian and the annulus is not a simple circular pipe. For drilling-fluid calculations, later lessons will use generalized Reynolds numbers and annular-flow models.

### Worked example: Reynolds number

Water flows through a pipe with:

\[
\rho = 1{,}000 \text{ kg/m}^3
\]

\[
v = 3.82 \text{ m/s}
\]

\[
D = 0.10 \text{ m}
\]

\[
\mu = 0.001 \text{ Pa·s}
\]

\[
Re = \frac{\rho vD}{\mu}
\]

\[
Re = \frac{1{,}000 \times 3.82 \times 0.10}{0.001}
\]

\[
Re = 382{,}000
\]

Therefore:

\[
\boxed{Re = 382{,}000}
\]

This is clearly turbulent flow.

### Interview answer

**Question: What is Reynolds number?**

> Reynolds number is a dimensionless number that compares inertial forces with viscous forces in fluid flow. It helps predict whether flow is laminar, transitional, or turbulent. In a circular pipe, a Reynolds number below approximately 2,100 is usually laminar, while values above approximately 4,000 are generally turbulent. In drilling applications, fluid rheology and annular geometry must also be considered.

***

## 4. Bernoulli equation, friction, and pressure losses

### Bernoulli principle

Bernoulli’s equation is an energy-balance equation for an ideal flowing fluid. It connects pressure energy, velocity energy, and elevation energy:

\[
\frac{P}{\rho g} + \frac{v^2}{2g} + z = \text{constant}
\]

Where:

- \(\frac{P}{\rho g}\) = pressure head.
- \(\frac{v^2}{2g}\) = velocity head.
- \(z\) = elevation head.

In real oilfield systems, fluids lose energy due to friction. Pumps add energy to the fluid, while turbines or restrictions can remove energy.

A practical energy equation is:

\[
\frac{P_1}{\rho g} + \frac{v_1^2}{2g} + z_1 + H_p
=
\frac{P_2}{\rho g} + \frac{v_2^2}{2g} + z_2 + h_L + H_t
\]

Where:

- \(H_p\) = head added by a pump.
- \(h_L\) = head loss due to friction and restrictions.
- \(H_t\) = head removed by a turbine or other device.

### What causes pressure loss?

Pressure loss occurs when moving fluid loses energy due to friction and changes in direction or area.

Common causes include:

- Pipe-wall friction.
- Long flow paths.
- Small internal diameter.
- High velocity.
- High viscosity.
- Rough pipe surfaces.
- Bends and elbows.
- Valves.
- Chokes.
- Bit nozzles.
- Annular restrictions.
- Solids and cuttings in the fluid.

### Darcy–Weisbach equation

For steady, incompressible pipe flow, major friction loss can be estimated by the Darcy–Weisbach equation:

\[
\Delta P = f \left(\frac{L}{D}\right)\left(\frac{\rho v^2}{2}\right)
\]

Where:

- \(\Delta P\) = friction pressure loss.
- \(f\) = Darcy friction factor.
- \(L\) = pipe length.
- \(D\) = internal pipe diameter.
- \(\rho\) = fluid density.
- \(v\) = average velocity.

The Darcy–Weisbach relationship links pressure loss to pipe length, diameter, density, velocity, and a friction factor. The friction factor depends on Reynolds number and pipe roughness.[8]

### Worked example: Pipe friction loss

Assume water flows through a pipe with:

\[
L = 100 \text{ m}
\]

\[
D = 0.10 \text{ m}
\]

\[
\rho = 1{,}000 \text{ kg/m}^3
\]

\[
v = 3.82 \text{ m/s}
\]

Assume:

\[
f = 0.02
\]

Then:

\[
\Delta P = 0.02 \left(\frac{100}{0.10}\right)
\left(\frac{1{,}000 \times 3.82^2}{2}\right)
\]

\[
\Delta P = 145{,}900 \text{ Pa approximately}
\]

\[
\Delta P = 145.9 \text{ kPa}
\]

\[
\Delta P = 0.146 \text{ MPa}
\]

\[
\Delta P = 1.46 \text{ bar}
\]

So the estimated pressure loss is:

\[
\boxed{145.9 \text{ kPa} \approx 1.46 \text{ bar}}
\]

### Minor pressure losses

In addition to pipe friction, fittings create local losses:

\[
\Delta P_{\text{minor}} = K \left(\frac{\rho v^2}{2}\right)
\]

Where \(K\) is the loss coefficient for an elbow, valve, sudden expansion, sudden contraction, choke, or other fitting.

In drilling, the total circulating pressure loss includes losses through:

```text
Mud pumps
   ↓
Standpipe
   ↓
Rotary hose
   ↓
Top drive / swivel
   ↓
Drill pipe
   ↓
BHA
   ↓
Bit nozzles
   ↓
Annulus
   ↓
Flowline
   ↓
Surface solids-control equipment
```

Later, this becomes the basis for drilling hydraulics, bit-nozzle selection, ECD calculation, pump selection, and hole-cleaning design.

***

## 5. Petroleum applications and interview practice

### Drilling-fluid circulation system

The drilling-fluid system is the best example of fluid mechanics in petroleum engineering.

```text
Mud tanks → Mud pumps → Standpipe → Rotary hose → Top drive
     ↑                                              ↓
Solids-control equipment ← Flowline ← Annulus ← Bit nozzles
```

The mud-pump system must provide sufficient flow rate and pressure to:

- Carry drilled cuttings from the bit to surface.
- Clean and cool the drill bit.
- Maintain wellbore pressure.
- Transport cuttings through the annulus.
- Power certain downhole tools, such as positive-displacement mud motors.
- Support hole cleaning and reduce cuttings-bed formation.

However, increasing flow rate can also increase:

- Pressure losses.
- ECD.
- Risk of lost circulation.
- Erosion risk.
- Pump load.
- Vibration and hydraulic forces.

This is why drilling-fluid hydraulics is an optimization problem, not simply “more pump rate is always better.”

### Reservoir-flow connection

In reservoir engineering, fluid mechanics appears through Darcy’s law:

\[
q = -\frac{kA}{\mu}\frac{dP}{dx}
\]

Where:

- \(q\) = flow rate.
- \(k\) = permeability.
- \(A\) = cross-sectional area.
- \(\mu\) = fluid viscosity.
- \(\frac{dP}{dx}\) = pressure gradient.

This shows a major principle:

- Higher permeability increases flow.
- Greater pressure difference increases flow.
- Higher viscosity reduces flow.

A light oil may flow more easily than a heavy oil because it has lower viscosity. A low-permeability reservoir may require stimulation because the rock restricts fluid movement.

### Production-system connection

Fluid mechanics also determines:

- Tubing pressure loss.
- Multiphase pressure drop.
- Choke performance.
- Gas-lift design.
- ESP operating conditions.
- Pipeline pressure drop.
- Separator pressure selection.
- Flow-assurance problems such as hydrates, wax, slugging, scale, and erosion.

### Common interview questions

**Question: What is viscosity?**

> Viscosity is the internal resistance of a fluid to flow. A high-viscosity fluid requires more force or pressure to move at the same rate than a low-viscosity fluid. In petroleum engineering, viscosity affects drilling hydraulics, pump pressure, reservoir flow, production tubing performance, and pipeline pressure losses.

**Question: What is the difference between Newtonian and non-Newtonian fluids?**

> A Newtonian fluid has constant viscosity at a given temperature and pressure, meaning shear stress is directly proportional to shear rate. A non-Newtonian fluid has viscosity that changes with shear rate or time. Drilling mud is commonly non-Newtonian because it contains solids, clays, polymers, and weighting materials.

**Question: What is plastic viscosity?**

> Plastic viscosity is a Bingham-plastic rheology parameter that represents the slope of the shear-stress versus shear-rate line above the yield point. It is mainly affected by internal mechanical friction, solids content, particle size, and base-fluid viscosity. High plastic viscosity can increase circulating pressure losses.

**Question: What is yield point?**

> Yield point is the stress required to initiate flow in a Bingham-plastic fluid. In drilling fluids, it indicates the attractive forces between suspended particles and is used as an indicator of cuttings-carrying capacity. Higher yield point can improve hole cleaning, but excessive yield point can increase ECD and circulating pressure loss.

**Question: What is Reynolds number?**

> Reynolds number is a dimensionless ratio of inertial forces to viscous forces. It helps identify whether flow is laminar, transitional, or turbulent. It depends on fluid density, velocity, characteristic diameter, and viscosity.

**Question: Why does pressure loss increase when flow rate increases?**

> When flow rate increases, fluid velocity increases. Frictional pressure loss generally rises strongly with velocity, especially in turbulent flow. Higher flow rate can improve hole cleaning or fluid transport, but it also increases pump-pressure requirement and may increase ECD.

### Practice questions

1. A fluid flows at \(0.015 \text{ m}^3/\text{s}\) through a pipe with internal diameter \(0.08 \text{ m}\). Calculate average velocity.

2. Water has:
   \[
   \rho = 1{,}000 \text{ kg/m}^3
   \]
   \[
   v = 2.5 \text{ m/s}
   \]
   \[
   D = 0.05 \text{ m}
   \]
   \[
   \mu = 0.001 \text{ Pa·s}
   \]
   Calculate Reynolds number and identify the likely flow regime.

3. A mud rheology report gives:
   \[
   \theta_{600} = 64
   \]
   \[
   \theta_{300} = 40
   \]
   Calculate PV, YP, and AV.

4. Explain why a drilling fluid needs both adequate density and suitable rheology.

5. Explain why increasing mud-pump flow rate may improve hole cleaning but also increase ECD.

### Practice answers

**1. Velocity**

\[
A = \frac{\pi (0.08)^2}{4}
\]

\[
A = 0.005027 \text{ m}^2
\]

\[
v = \frac{0.015}{0.005027}
\]

\[
\boxed{v = 2.98 \text{ m/s}}
\]

**2. Reynolds number**

\[
Re = \frac{\rho v D}{\mu}
\]

\[
Re = \frac{1{,}000 \times 2.5 \times 0.05}{0.001}
\]

\[
\boxed{Re = 125{,}000}
\]

This is turbulent flow.

**3. Mud rheology**

\[
PV = \theta_{600} - \theta_{300}
\]

\[
PV = 64 - 40 = \boxed{24 \text{ cP}}
\]

\[
YP = \theta_{300} - PV
\]

\[
YP = 40 - 24 = \boxed{16 \text{ lb}/100\text{ ft}^2}
\]

\[
AV = \frac{\theta_{600}}{2}
\]

\[
AV = \frac{64}{2} = \boxed{32 \text{ cP}}
\]

**4. Adequate density and rheology**

> Mud density provides hydrostatic pressure to control formation pressure. Rheology controls how the mud flows, carries cuttings, suspends solids, affects friction pressure, and influences ECD. A drilling fluid can have correct density but poor rheology, leading to ineffective hole cleaning or excessive pressure losses.

**5. Higher pump rate and ECD**

> Increasing flow rate increases annular velocity, which can improve transport of cuttings to surface. However, higher flow rate also increases frictional pressure loss in the annulus. The extra annular friction raises ECD, which may increase the risk of formation fracture and lost circulation.

The next lesson should be **Foundation Lesson 3: Thermodynamics and PVT fundamentals**, covering temperature scales, ideal-gas law, real-gas behavior, phase diagrams, bubble point, dew point, oil formation volume factor, gas compressibility factor, and why oil/gas volume changes between reservoir and surface conditions.
