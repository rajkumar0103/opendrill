# Foundation Lesson 6  
## Reservoir engineering and flow in porous media

Reservoir engineering studies how oil, gas, and water move through porous rock over the life of a field. Its goals are to estimate hydrocarbons in place, understand reservoir pressure and drive energy, forecast production, select recovery methods, optimize wells, and maximize economic recovery.

Applied reservoir-engineering study normally connects rock and fluid properties with Darcy flow, material balance, drive mechanisms, well testing, inflow performance, recovery, and reservoir simulation.[1][2]

## 1. Flow in porous media

### What is porous-media flow?

Porous-media flow is fluid flow through the interconnected pore spaces inside reservoir rock.

```text
Reservoir rock

Rock grain   Pore throat   Rock grain
    ●───────╲     │     ╱───────●
             ╲ oil ╱
              ╲   ╱
    ●──────────╲ ╱──────────────●
               water
```

Unlike flow through a clean pipe, reservoir flow is affected by:

- Very small and irregular pore throats.
- Changing rock properties.
- Multiple fluid phases: oil, gas, and water.
- Capillary pressure.
- Wettability.
- Relative permeability.
- Compressibility.
- Pressure depletion.
- Natural fractures.
- Heterogeneity and anisotropy.

### Continuity equation

The basic conservation-of-mass idea is:

\[
\text{Accumulation} =
\text{Inflow} -
\text{Outflow}
\]

For a reservoir control volume:

```text
Fluid entering
      +
Fluid originally present
      =
Fluid produced
      +
Fluid remaining
      +
Fluid stored by expansion
```

This concept becomes the basis of material balance and reservoir simulation.

### Darcy’s law

For one-dimensional, single-phase flow through porous rock:

\[
q = -\frac{kA}{\mu}\frac{dP}{dx}
\]

Where:

- \(q\) = flow rate.
- \(k\) = permeability.
- \(A\) = flow area.
- \(\mu\) = fluid viscosity.
- \(\frac{dP}{dx}\) = pressure gradient.

The negative sign means fluid flows from high pressure to low pressure.

### What Darcy’s law teaches

| If this increases | Effect on flow rate |
|---|---|
| Permeability, \(k\) | Flow rate increases |
| Flow area, \(A\) | Flow rate increases |
| Pressure difference | Flow rate increases |
| Fluid viscosity, \(\mu\) | Flow rate decreases |
| Flow distance | Flow rate decreases |

### Linear flow

Linear flow is flow along a relatively straight path.

```text
High pressure                           Low pressure
Reservoir boundary ─────────────────────────── Well
      \(P_1\)                                  \(P_2\)
```

For a constant pressure gradient:

\[
q =
\frac{kA(P_1-P_2)}
{\mu L}
\]

Where \(L\) is flow distance.

Linear flow is useful for simple laboratory-core experiments, some fractured reservoirs, and conceptual calculations.

### Radial flow

Most conventional wells experience radial flow near the wellbore because fluid converges from all directions toward the well.

```text
Top view

          Reservoir flow
               ↓
       ↘       ↓       ↙
          \    │    /
           \   │   /
            \  │  /
             \ │ /
              \│/
             WELL
```

Near-wellbore radial flow is one of the most important concepts in reservoir engineering.

A simplified radial-flow equation is:

\[
q =
\frac{2\pi kh}
{\mu B}
\frac{(p_e-p_{wf})}
{\ln(r_e/r_w)+s}
\]

Where:

- \(q\) = production rate.
- \(k\) = permeability.
- \(h\) = net reservoir thickness.
- \(\mu\) = fluid viscosity.
- \(B\) = formation volume factor.
- \(p_e\) = external boundary pressure.
- \(p_{wf}\) = flowing bottomhole pressure.
- \(r_e\) = drainage radius.
- \(r_w\) = wellbore radius.
- \(s\) = skin factor.

You do not need to memorize every constant yet. First understand the physical meaning:

- Higher \(k\) and \(h\) improve well productivity.
- Higher viscosity reduces productivity.
- Lower flowing bottomhole pressure increases drawdown and production rate.
- Positive skin reduces flow.
- Larger drainage area can support longer-term production.

### Pressure states in a reservoir

| Flow condition | Meaning |
|---|---|
| Static condition | Well is shut in; pressure may approach reservoir pressure over time |
| Transient flow | Early-time pressure disturbance is still moving outward through the reservoir |
| Steady-state flow | Pressure distribution does not change with time; often requires external recharge |
| Pseudo-steady-state flow | In a bounded reservoir, pressure declines throughout the drainage area while the pressure-shape profile becomes stable |
| Boundary-dominated flow | Well “feels” reservoir boundaries; production is influenced by field size and support mechanisms |

### Reservoir heterogeneity

Real reservoirs are not uniform.

**Heterogeneity** means rock properties vary with location.

Examples:

- Permeability varies layer to layer.
- One sand body is cleaner than another.
- A shale streak blocks vertical flow.
- A carbonate contains fractures and vugs.
- One part of the reservoir is water-wet while another is mixed-wet.

**Anisotropy** means permeability differs by direction.

\[
k_h \neq k_v
\]

Where:

- \(k_h\) = horizontal permeability.
- \(k_v\) = vertical permeability.

A reservoir may have high horizontal permeability but low vertical permeability due to shale laminations. This affects waterflood design, crossflow, perforation selection, well spacing, and production forecasts.

## 2. Well productivity and inflow performance

### Drawdown pressure

Drawdown is the pressure difference that drives fluid from the reservoir into the wellbore:

\[
\Delta P = \bar{p} - p_{wf}
\]

Where:

- \(\bar{p}\) = average reservoir pressure.
- \(p_{wf}\) = flowing bottomhole pressure.

If average reservoir pressure is 3,000 psi and flowing bottomhole pressure is 2,000 psi:

\[
\Delta P = 3{,}000 - 2{,}000
\]

\[
\boxed{\Delta P = 1{,}000 \text{ psi}}
\]

Higher drawdown may increase production, but it can also cause:

- Gas coning.
- Water coning.
- Sand production.
- Fines migration.
- Excessive pressure depletion.
- Increased GOR.
- Higher water cut.
- Formation damage.
- Reduced long-term recovery.

### Productivity index, PI

Productivity index measures a well’s ability to deliver fluid from the reservoir to the wellbore.

\[
J =
\frac{q}
{\bar{p}-p_{wf}}
\]

Where:

- \(J\) = productivity index.
- \(q\) = liquid production rate.
- \(\bar{p}-p_{wf}\) = drawdown pressure.

Common field units:

\[
\text{STB/day/psi}
\]

or:

\[
\text{bbl/day/psi}
\]

SLB defines PI as a mathematical measure of a reservoir’s ability to deliver fluid to the wellbore, commonly stated as volume delivered per psi of sandface drawdown.[3]

### PI worked example

An oil well produces:

\[
q = 800 \text{ STB/day}
\]

Average reservoir pressure:

\[
\bar{p} = 3{,}000 \text{ psi}
\]

Flowing bottomhole pressure:

\[
p_{wf} = 2{,}000 \text{ psi}
\]

\[
J =
\frac{800}
{3{,}000-2{,}000}
\]

\[
J =
\frac{800}{1{,}000}
\]

\[
\boxed{J = 0.80 \text{ STB/day/psi}}
\]

If the well remains undersaturated and PI is assumed constant, then at:

\[
p_{wf} = 1{,}500 \text{ psi}
\]

\[
q = J(\bar{p}-p_{wf})
\]

\[
q = 0.80(3{,}000-1{,}500)
\]

\[
q = 1{,}200 \text{ STB/day}
\]

### Inflow performance relationship, IPR

An IPR shows the relationship between well flow rate and flowing bottomhole pressure.

For an undersaturated oil reservoir, the relationship is approximately linear:

\[
q = J(\bar{p}-p_{wf})
\]

```text
Flow rate
   ↑
   │\
   │ \
   │  \
   │   \
   │    \
   └────────────→ Flowing bottomhole pressure
```

For saturated oil reservoirs—where pressure is below bubble point and gas evolves—the IPR becomes nonlinear.

A common Vogel IPR relationship is:

\[
\frac{q}{q_{\max}} =
1 - 0.2
\left(
\frac{p_{wf}}{\bar{p}}
\right)
- 0.8
\left(
\frac{p_{wf}}{\bar{p}}
\right)^2
\]

Where:

- \(q\) = flow rate at a given flowing bottomhole pressure.
- \(q_{\max}\) = theoretical flow rate at \(p_{wf}=0\).
- \(\bar{p}\) = average reservoir pressure.
- \(p_{wf}\) = flowing bottomhole pressure.

### Nodal analysis

Nodal analysis combines:

- Reservoir inflow performance, IPR.
- Tubing performance, TPR/VLP.
- Surface-pressure constraints.
- Choke behavior.
- Artificial-lift performance.

```text
Reservoir → Perforations → Tubing → Wellhead → Choke → Separator
     IPR                    VLP / TPR
```

The operating point occurs where inflow and outflow performance meet.

```text
Production rate
      ↑
IPR   │\
      │ \
      │  ● Operating point
      │ / 
TPR   │/
      └──────────────→ Pressure
```

Nodal analysis helps engineers optimize:

- Tubing size.
- Choke size.
- Gas-lift injection rate.
- ESP design.
- Separator pressure.
- Stimulation candidate selection.
- Production rate.

## 3. Reservoir drive mechanisms and material balance

### What drives hydrocarbons to the well?

A reservoir produces because it contains energy. This energy may come from fluid expansion, dissolved-gas expansion, a gas cap, water influx, gravity drainage, rock compaction, or a combination of mechanisms.

| Drive mechanism | Main source of energy |
|---|---|
| Rock and liquid expansion | Expansion of rock, connate water, and undersaturated oil |
| Solution-gas drive | Gas evolves from oil as pressure declines below bubble point |
| Gas-cap drive | Expansion of an initial free gas cap |
| Water drive | Water influx from an aquifer supports reservoir pressure |
| Gravity drainage | Density difference allows gas to rise and oil to drain downward |
| Compaction drive | Rock compaction reduces pore volume and expels fluids |
| Combination drive | More than one mechanism contributes |

Reservoir-engineering courses treat drive mechanisms, material balance, well testing, and primary recovery as connected subjects because each drive mechanism affects pressure decline, production rate, recovery factor, and development planning.[4][1]

### Rock and liquid expansion drive

This occurs when the reservoir is above bubble point and no major gas cap or aquifer support exists.

As pressure declines:

- Oil expands slightly.
- Connate water expands slightly.
- Rock matrix compresses slightly.
- Reservoir pressure declines relatively quickly.
- Production rates are often limited unless pressure maintenance is introduced.

### Solution-gas drive

In a solution-gas-drive reservoir, pressure declines below bubble point and gas comes out of solution from oil.

```text
Pressure declines
       ↓
Gas evolves from oil
       ↓
Free gas saturation increases
       ↓
Gas provides expansion energy
```

Typical characteristics:

- Reservoir pressure declines rapidly.
- GOR often rises over time.
- Gas saturation increases.
- Oil relative permeability can decrease.
- Recovery factor may be relatively low without secondary recovery.

### Gas-cap drive

A gas-cap-drive reservoir has free gas above the oil zone.

```text
Seal
────────────────────
Gas cap
────────────────────
Oil zone
────────────────────
Water zone
```

As reservoir pressure declines:

- Gas cap expands.
- Gas pushes oil downward and toward wells.
- Pressure decline is slower than in a pure solution-gas-drive reservoir.
- GOR may increase, especially if wells are completed near the gas–oil contact.

### Water drive

A water-drive reservoir is connected to an aquifer that provides water influx as pressure falls.

```text
Aquifer water → Oil reservoir → Producing well
```

Typical characteristics:

- Reservoir pressure is maintained more effectively.
- Water cut may increase over time.
- Recovery factor can be good if sweep efficiency is favorable.
- Premature water breakthrough can reduce oil production.

### Gravity drainage

Gravity drainage occurs because fluids have different densities:

```text
Gas moves upward
Oil drains downward
Water remains lower
```

It can be effective in thick reservoirs with good vertical permeability, strong structural dip, and favorable completion strategy.

### Combination drive

Most real reservoirs are combination-drive reservoirs. For example, a reservoir may have:

- Solution-gas drive.
- Small gas cap.
- Partial water influx.
- Rock and fluid expansion.

The dominant mechanism can change during field life.

### Material balance

Material balance applies conservation of mass to the reservoir.

Simple concept:

\[
\text{Initial fluids in place}
+
\text{Fluid influx}
=
\text{Fluids produced}
+
\text{Fluids remaining}
+
\text{Fluid expansion effects}
\]

Material balance can be used to estimate:

- Original oil in place, OOIP or STOIIP.
- Original gas in place, OGIP.
- Water influx.
- Gas-cap size.
- Dominant drive mechanism.
- Future pressure behavior.
- Ultimate recovery.

A general material-balance framework relates underground withdrawal to expansion of oil, gas, rock, connate water, initial gas cap, and aquifer influx.[5][6]

### Volumetric OOIP calculation

A commonly used oilfield-unit volumetric equation is:

\[
N =
\frac{7758Ah\phi(1-S_{wi})}
{B_{oi}}
\]

Where:

- \(N\) = original oil in place, STB.
- \(7758\) = conversion factor from acre-ft to barrels.
- \(A\) = area, acres.
- \(h\) = net thickness, ft.
- \(\phi\) = porosity as decimal.
- \(S_{wi}\) = initial water saturation as decimal.
- \(B_{oi}\) = initial oil formation volume factor, rb/STB.

### OOIP worked example

Assume:

\[
A = 640 \text{ acres}
\]

\[
h = 50 \text{ ft}
\]

\[
\phi = 0.18
\]

\[
S_{wi} = 0.25
\]

\[
B_{oi} = 1.20 \text{ rb/STB}
\]

\[
N =
\frac{7758 \times 640 \times 50 \times 0.18 \times (1-0.25)}
{1.20}
\]

\[
N =
\frac{7758 \times 640 \times 50 \times 0.18 \times 0.75}
{1.20}
\]

\[
\boxed{N \approx 27.93 \text{ million STB}}
\]

This is an **in-place volume**, not reserves. Not all oil in place can be produced.

### Recovery factor

Recovery factor is:

\[
RF =
\frac{N_p}{N}
\]

Where:

- \(RF\) = recovery factor.
- \(N_p\) = cumulative oil produced.
- \(N\) = original oil in place.

If OOIP is:

\[
N = 27.93 \text{ MMSTB}
\]

and expected recovery factor is:

\[
RF = 35\%
\]

then recoverable oil is:

\[
\text{Reserves} = N \times RF
\]

\[
= 27.93 \times 0.35
\]

\[
\boxed{9.78 \text{ MMSTB approximately}}
\]

Recovery factor depends on reservoir drive, heterogeneity, wettability, fluid properties, well placement, waterflood quality, gas injection, completion design, operating strategy, economics, and technology.

### Gas reservoir \(p/z\) analysis

For a volumetric dry-gas reservoir with no water influx, a plot of:

\[
\frac{p}{z}
\]

against cumulative gas produced, \(G_p\), is often approximately linear.

```text
p/z
 ↑
 │\
 │ \
 │  \
 │   \
 │    \
 └──────────→ Cumulative gas produced, Gp
```

If the straight line is extrapolated to:

\[
\frac{p}{z}=0
\]

the horizontal intercept estimates original gas in place, OGIP.

This simple approach becomes less reliable when important water influx, changing reservoir volume, unusual fluid behavior, compartmentalization, or data-quality problems exist.

## 4. Well testing, skin, and reservoir surveillance

### What is well testing?

Well testing measures pressure response as a well produces, shuts in, or changes rate.

Well-test data can estimate:

- Initial reservoir pressure.
- Average reservoir pressure.
- Permeability-thickness product, \(kh\).
- Skin factor.
- Wellbore storage.
- Drainage area.
- Reservoir boundaries.
- Faults and barriers.
- Inter-well communication.
- Completion efficiency.

Well testing combines known rate history with measured pressure response. Common tests include drawdown, pressure buildup, and multi-rate tests.[6]

### Drawdown test

In a drawdown test:

1. A well begins producing at a known rate.
2. Bottomhole pressure declines over time.
3. Pressure behavior is analyzed.

```text
Well starts production
       ↓
Pressure declines
       ↓
Pressure transient travels outward
```

### Pressure-buildup test

In a buildup test:

1. A well has been producing.
2. The well is shut in.
3. Bottomhole pressure rises toward reservoir pressure.
4. The pressure response is analyzed.

```text
Well shut in
       ↓
Pressure builds up
       ↓
Data used to estimate permeability, skin, and pressure
```

### Skin factor

Skin is a dimensionless measure of extra pressure drop or improved flow capacity near the wellbore relative to an ideal well.

| Skin value | Meaning |
|---:|---|
| Positive skin | Flow restriction or formation damage |
| Zero skin | Near-ideal wellbore condition |
| Negative skin | Enhanced productivity, often after stimulation |

SLB defines skin as a dimensionless productivity-efficiency factor: positive skin indicates impaired productivity, while negative skin indicates enhanced productivity, typically from stimulation.[7]

### Causes of positive skin

- Mud-filtrate invasion.
- Fines migration.
- Clay swelling.
- Scale deposition.
- Wax or asphaltene deposition.
- Poor cementing/perforation performance.
- Partial penetration.
- Inadequate perforation density.
- Formation damage during drilling/completion.
- Near-wellbore condensate banking.
- Crushed zone around perforations.

### Causes of negative skin

- Matrix acidizing.
- Hydraulic fracturing.
- Effective perforation cleanup.
- Stimulation treatment.
- Improved near-wellbore permeability.

### Wellbore storage

Immediately after a well starts producing or shuts in, measured surface rate may come partly from fluid expansion inside the wellbore—not directly from the reservoir.

This is called **wellbore storage**.

Early-time pressure data influenced by wellbore storage should not be interpreted as pure reservoir behavior.

### Reservoir surveillance

Reservoir surveillance means continuously monitoring reservoir and well performance.

Common surveillance data:

| Data | Why it matters |
|---|---|
| Production rate | Tracks oil, gas, and water performance |
| GOR | Can indicate gas breakthrough, gas-cap movement, or pressure decline |
| Water cut | Tracks water encroachment and breakthrough |
| Flowing pressure | Evaluates drawdown and well performance |
| Static pressure | Tracks average reservoir-pressure decline |
| PLT | Identifies which zones produce oil, gas, or water |
| Tracer studies | Evaluates injector-producer communication |
| Pressure-transient tests | Estimates \(kh\), skin, boundaries |
| 4D seismic | Monitors fluid movement in some fields |
| Saturation logs | Tracks water/gas movement behind casing |

### Decline-curve analysis

Decline-curve analysis uses historical production trends to forecast future production.

Common decline types:

| Decline type | General trend |
|---|---|
| Exponential decline | Constant percentage decline rate |
| Hyperbolic decline | Decline rate decreases with time |
| Harmonic decline | Strongly decreasing decline rate; special case of hyperbolic decline |

Decline analysis is useful, but it must be combined with reservoir understanding. A production decline may result from pressure depletion, water breakthrough, changing choke settings, artificial-lift problems, facility constraints, workovers, or operating decisions—not only reservoir behavior.

## 5. Interview answers and practice

### Question: What is reservoir engineering?

> Reservoir engineering is the branch of petroleum engineering that evaluates reservoir-rock and fluid behavior to estimate hydrocarbons in place, understand pressure and drive mechanisms, forecast production, optimize well performance, plan recovery methods, and maximize economic hydrocarbon recovery.

### Question: State Darcy’s law and explain it.

> Darcy’s law describes fluid flow through porous media. Flow rate increases with permeability, flow area, and pressure gradient, while it decreases with fluid viscosity and flow distance. It is the basic equation used to understand reservoir flow for single-phase laminar flow.

\[
q = -\frac{kA}{\mu}\frac{dP}{dx}
\]

### Question: What is drawdown pressure?

> Drawdown is the difference between average reservoir pressure and flowing bottomhole pressure. It provides the pressure force that drives fluid from the reservoir into the wellbore.

\[
\Delta P = \bar{p} - p_{wf}
\]

### Question: What is productivity index?

> Productivity index is the production rate divided by drawdown pressure. It indicates how effectively a reservoir can deliver fluid to the wellbore. It is usually expressed in barrels per day per psi.

\[
J =
\frac{q}{\bar{p}-p_{wf}}
\]

### Question: What is skin?

> Skin is a dimensionless factor that represents additional flow restriction or enhanced flow near the wellbore compared with an ideal well. Positive skin indicates damage or restriction, while negative skin indicates improved productivity, often due to acidizing or hydraulic fracturing.

### Question: What is material balance?

> Material balance applies conservation of mass to a reservoir. It relates fluids initially in place, fluids produced, fluid expansion, gas-cap expansion, rock and water expansion, and water influx. It is used to estimate hydrocarbons in place, drive mechanisms, water influx, pressure behavior, and recovery.

### Question: What is the difference between water drive and solution-gas drive?

> In water drive, water enters from an aquifer as pressure declines and helps maintain reservoir pressure, though water cut may increase. In solution-gas drive, gas evolves from oil below bubble point and provides expansion energy. Solution-gas-drive reservoirs often show faster pressure decline and increasing GOR.

### Practice questions

1. An oil well produces 1,000 STB/day. Average reservoir pressure is 3,500 psi and flowing bottomhole pressure is 2,500 psi. Calculate PI.  
2. A reservoir has:
   \[
   A = 320 \text{ acres}
   \]
   \[
   h = 40 \text{ ft}
   \]
   \[
   \phi = 0.22
   \]
   \[
   S_{wi} = 0.20
   \]
   \[
   B_{oi} = 1.25 \text{ rb/STB}
   \]
   Calculate OOIP.  
3. Name three reasons a well can have positive skin.  
4. A field shows relatively stable reservoir pressure but rising water cut. Which drive mechanism is likely important?  
5. Why is a high permeability-thickness product, \(kh\), favorable for well productivity?  
6. What is the difference between transient flow and pseudo-steady-state flow?  

### Practice answers

**1. Productivity index**

\[
J =
\frac{1{,}000}{3{,}500-2{,}500}
\]

\[
\boxed{J = 1.0 \text{ STB/day/psi}}
\]

**2. OOIP**

\[
N =
\frac{7758Ah\phi(1-S_{wi})}{B_{oi}}
\]

\[
N =
\frac{7758 \times 320 \times 40 \times 0.22 \times (1-0.20)}
{1.25}
\]

\[
N =
\frac{7758 \times 320 \times 40 \times 0.22 \times 0.80}
{1.25}
\]

\[
\boxed{N \approx 14.0 \text{ MMSTB}}
\]

**3. Positive skin causes**

> Examples include mud-filtrate invasion, clay swelling, fines migration, scale deposition, inadequate perforations, wax/asphaltene deposition, partial penetration, and near-wellbore condensate banking.

**4. Stable pressure with rising water cut**

> A water-drive mechanism or strong aquifer support is likely important. The aquifer helps maintain pressure while water increasingly moves toward producing wells.

**5. Why high \(kh\) is favorable**

> Permeability, \(k\), controls flow capacity, while thickness, \(h\), represents the vertical flow interval. A higher \(kh\) means the reservoir has more effective flow capacity, so it can usually deliver fluid to the wellbore more easily at the same drawdown.

**6. Transient versus pseudo-steady-state flow**

> During transient flow, the pressure disturbance from the well is still moving outward and has not reached reservoir boundaries. During pseudo-steady-state flow, the pressure disturbance has reached the boundaries of a closed reservoir, and average reservoir pressure declines throughout the drainage area while the pressure-profile shape remains similar over time.

The next lesson is **Foundation Lesson 7: Drilling engineering fundamentals**—well planning, rig types, rig systems, well sections, drillstring, BHA, drill bits, drilling parameters, mud circulation, casing, cementing, and the complete well-construction sequence.
