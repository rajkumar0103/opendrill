# Foundation Lesson 5  
## Reservoir rock properties and petrophysics

Petrophysics is the science of measuring and interpreting **rock and fluid properties in the subsurface**. Its purpose is to answer four fundamental questions:

1. Is this interval a reservoir?
2. How much fluid can it store?
3. Can the fluid flow?
4. Is the fluid water, oil, or gas?

A petrophysical evaluation combines core data, mud logs, wireline logs, LWD data, fluid samples, pressure data, and production/well-test information to estimate lithology, porosity, permeability, fluid saturation, and net pay. SPE identifies porosity, permeability, resistivity, fluid saturation, core analysis, wireline/LWD logs, and well testing as central formation-evaluation measurements.[1]

## 1. Petrophysics and reservoir data

### What petrophysics measures

| Property | Main question answered |
|---|---|
| Lithology | What rock is present—sandstone, shale, limestone, dolomite? |
| Shale volume | How much clay/shale exists in the interval? |
| Porosity, \(\phi\) | How much pore space does the rock contain? |
| Permeability, \(k\) | How easily can fluids flow through the rock? |
| Water saturation, \(S_w\) | What fraction of pore space contains water? |
| Hydrocarbon saturation, \(S_h\) | What fraction of pore space contains oil and/or gas? |
| Fluid contacts | Where are the gas–oil, oil–water, or gas–water contacts? |
| Net reservoir | Which intervals have usable reservoir-quality rock? |
| Net pay | Which intervals are likely to produce hydrocarbons commercially? |

### Main data sources

| Data source | What it provides |
|---|---|
| Drill cuttings | Basic lithology, shows, mineralogy, hydrocarbons |
| Mud logging | Gas shows, cuttings description, drilling parameters, formation indicators |
| Conventional core | Direct rock samples for porosity, permeability, grain density, saturation, lithology |
| Sidewall core | Small rock samples from selected depths |
| Wireline logs | Continuous downhole measurements after drilling |
| LWD/MWD logs | Measurements acquired while drilling |
| Formation-pressure tests | Pressure gradients, fluid contacts, mobility |
| Fluid samples | Oil, gas, water composition and PVT properties |
| Well test | Productivity, permeability, skin, boundaries, reservoir pressure |

No single log or measurement is enough by itself. A good petrophysical interpretation integrates multiple data types and calibrates logs with core and pressure information. SPE notes that porosity can be calculated from density, sonic, or neutron logs and calibrated with routine core data, while water saturation may be estimated from cores, SCAL capillary-pressure data, and resistivity logs.[2]

### Basic workflow

```text
Drilling data and mud logs
          ↓
Wireline / LWD logs
          ↓
Core and laboratory measurements
          ↓
Lithology and shale-volume evaluation
          ↓
Porosity calculation
          ↓
Water-saturation calculation
          ↓
Permeability estimate
          ↓
Net reservoir and net-pay calculation
          ↓
Volumetrics, reserves, completion, and production decisions
```

## 2. Porosity, permeability, and saturation

### Total porosity

Total porosity is all pore space in a rock:

\[
\phi_t =
\frac{V_{\text{total pore}}}{V_{\text{bulk}}}
\]

Where:

- \(\phi_t\) = total porosity.
- \(V_{\text{total pore}}\) = all pore volume.
- \(V_{\text{bulk}}\) = total rock volume.

### Effective porosity

Effective porosity is pore space that is interconnected and available for fluid flow:

\[
\phi_e =
\frac{V_{\text{connected pore}}}{V_{\text{bulk}}}
\]

This is more important than total porosity for most reservoir calculations.

```text
Total pore space
├── Connected pores → effective porosity
└── Isolated pores → may store fluid but do not contribute to flow
```

### Example

A rock has bulk volume:

\[
V_{\text{bulk}} = 100 \text{ cm}^3
\]

Total pore volume:

\[
V_{\text{pore}} = 24 \text{ cm}^3
\]

Connected pore volume:

\[
V_{\text{connected}} = 18 \text{ cm}^3
\]

Then:

\[
\phi_t = \frac{24}{100} = 0.24 = 24\%
\]

\[
\phi_e = \frac{18}{100} = 0.18 = 18\%
\]

So the rock has 24% total porosity but only 18% effective porosity.

### Primary and secondary porosity

| Porosity type | Description | Example |
|---|---|---|
| Primary porosity | Formed during deposition of the rock | Intergranular pores in sandstone |
| Secondary porosity | Formed after deposition | Dissolution vugs, fractures, moldic pores |
| Intergranular porosity | Pore space between grains | Common in sandstone |
| Vuggy porosity | Large irregular pores formed by dissolution | Common in carbonate reservoirs |
| Fracture porosity | Pore space created by natural fractures | Important in tight carbonates and basement reservoirs |
| Moldic porosity | Dissolved grains/fossils leave pore molds | Carbonates and some sandstones |

### Permeability

Permeability is the ability of a porous medium to transmit fluid through interconnected pores.

Common units:

\[
\text{darcy}
\]

\[
\text{millidarcy, mD}
\]

\[
1 \text{ darcy} = 1{,}000 \text{ mD}
\]

A high-porosity rock is not always high permeability. Pores must be connected, sufficiently large, and not blocked by clay, cement, fines, water, or hydrocarbons.

| Rock condition | Porosity | Permeability | Production implication |
|---|---:|---:|---|
| Well-sorted clean sandstone | Often good | Often good | Usually favorable reservoir |
| Tight sandstone | Can be moderate | Very low | May require hydraulic fracturing |
| Shale | Can contain pores | Extremely low | Usually not conventional flow reservoir |
| Fractured carbonate | Can vary | Can be high locally | May produce well but be highly heterogeneous |
| Vuggy carbonate | Can be high | Variable | Large pores do not always connect well |

### Darcy’s law

For simple single-phase, linear flow:

\[
q = -\frac{kA}{\mu}\frac{dP}{dx}
\]

Where:

- \(q\) = flow rate.
- \(k\) = permeability.
- \(A\) = flow area.
- \(\mu\) = fluid viscosity.
- \(\frac{dP}{dx}\) = pressure gradient.

This equation tells you:

- Higher permeability increases flow.
- Higher pressure difference increases flow.
- Higher fluid viscosity reduces flow.
- Larger flow area increases flow.

### Absolute, effective, and relative permeability

| Permeability type | Meaning |
|---|---|
| Absolute permeability | Rock’s permeability when only one fluid saturates the rock |
| Effective permeability | Permeability to one fluid when multiple fluids are present |
| Relative permeability | Effective permeability divided by absolute permeability |

For oil-water flow:

\[
k_{ro} =
\frac{k_{\text{oil effective}}}{k_{\text{absolute}}}
\]

\[
k_{rw} =
\frac{k_{\text{water effective}}}{k_{\text{absolute}}}
\]

For gas flow:

\[
k_{rg} =
\frac{k_{\text{gas effective}}}{k_{\text{absolute}}}
\]

The values range from 0 to 1.

### Why relative permeability matters

Suppose a reservoir initially produces mostly oil. As water saturation rises, water occupies more connected pore pathways.

Then:

- Oil relative permeability decreases.
- Water relative permeability increases.
- Oil production may decline.
- Water cut may increase.

```text
Increasing water saturation
          ↓
Oil flow capacity decreases
Water flow capacity increases
```

### Fluid saturation

Fluid saturation is the fraction of pore volume occupied by a specific fluid.

\[
S_w =
\frac{V_w}{V_{\text{pore}}}
\]

\[
S_o =
\frac{V_o}{V_{\text{pore}}}
\]

\[
S_g =
\frac{V_g}{V_{\text{pore}}}
\]

The saturation relationship is:

\[
S_w + S_o + S_g = 1
\]

Or in percentage form:

\[
S_w + S_o + S_g = 100\%
\]

### Example

A reservoir zone has:

\[
S_w = 0.25
\]

\[
S_o = 0.65
\]

Then gas saturation is:

\[
S_g = 1 - S_w - S_o
\]

\[
S_g = 1 - 0.25 - 0.65
\]

\[
\boxed{S_g = 0.10}
\]

So the pore space contains:

| Fluid | Saturation |
|---|---:|
| Water | 25% |
| Oil | 65% |
| Gas | 10% |

## 3. Wettability, capillary pressure, and recoverable fluids

### Wettability

Wettability describes which fluid preferentially coats the rock surface.

| Wettability state | Meaning |
|---|---|
| Water-wet | Water preferentially adheres to the rock surface |
| Oil-wet | Oil preferentially adheres to the rock surface |
| Mixed-wet | Some parts are water-wet and other parts are oil-wet |

Many conventional reservoirs are at least partly water-wet, but wettability can vary due to crude-oil composition, mineralogy, aging, surfactants, drilling fluids, and reservoir history.

### Why wettability matters

Wettability affects:

- Distribution of oil, gas, and water in pores.
- Capillary pressure.
- Relative permeability.
- Residual oil saturation.
- Waterflood efficiency.
- Log interpretation.
- Enhanced oil recovery performance.

### Capillary pressure

Capillary pressure is the pressure difference across the interface between two immiscible fluids:

\[
P_c = P_{\text{non-wetting}} - P_{\text{wetting}}
\]

For a water-wet oil reservoir:

\[
P_c = P_o - P_w
\]

For a water-wet gas reservoir:

\[
P_c = P_g - P_w
\]

Capillary pressure is controlled by:

- Pore-throat size.
- Fluid interfacial tension.
- Wettability.
- Rock geometry.
- Fluid density difference.

Small pore throats create higher capillary pressure. This is why tight rock can hold water strongly and why hydrocarbon saturation often changes gradually above an oil–water contact rather than changing sharply at one exact depth.

### Transition zone

Near the oil–water contact, a transition zone often exists:

```text
Higher in reservoir
│
├── Lower water saturation
├── Higher hydrocarbon saturation
│
├── Transition zone
│   └── Water saturation changes gradually
│
└── Free-water level / oil–water contact
    Higher water saturation
```

### Irreducible water saturation

Irreducible water saturation, often written \(S_{wir}\) or \(S_{wi}\), is water that remains trapped in the pore system and cannot be displaced by hydrocarbon flow under normal reservoir conditions.

At irreducible water saturation:

- Water is present.
- Water may not be mobile.
- Hydrocarbon may flow.
- Water relative permeability is near zero.

### Residual oil saturation

Residual oil saturation, often written \(S_{or}\), is oil that remains trapped after waterflooding or displacement by another fluid.

At residual oil saturation:

- Oil exists in the pores.
- Oil is usually not mobile.
- Water may flow.
- Remaining oil may require EOR methods to improve recovery.

### Example: Hydrocarbon pore volume

A reservoir interval has:

\[
\phi = 0.20
\]

\[
S_w = 0.30
\]

Hydrocarbon saturation is:

\[
S_h = 1 - S_w
\]

\[
S_h = 1 - 0.30 = 0.70
\]

Hydrocarbon pore volume fraction is:

\[
\phi \times S_h
\]

\[
0.20 \times 0.70 = 0.14
\]

Therefore:

\[
\boxed{14\%}
\]

of the bulk rock volume is occupied by hydrocarbons.

This value is called **hydrocarbon pore volume fraction**.

### Bulk volume water

Bulk volume water, BVW, is:

\[
BVW = \phi \times S_w
\]

For the same reservoir:

\[
BVW = 0.20 \times 0.30
\]

\[
\boxed{BVW = 0.06}
\]

So 6% of total bulk rock volume is occupied by water.

## 4. Core analysis, well logs, and Archie’s equation

### Core analysis

Core analysis gives direct measurements from rock samples.

| Core-analysis type | Main measurements |
|---|---|
| Routine core analysis, RCA | Porosity, permeability, grain density, fluid saturation |
| Special core analysis, SCAL | Relative permeability, capillary pressure, wettability, electrical properties |
| Geomechanical core testing | Compressive strength, elastic properties, failure behavior |
| Thin-section petrography | Minerals, grain size, cement, pore types, diagenesis |
| CT scanning | Internal pore structure, fractures, heterogeneity |

Core data is valuable, but it covers only limited depths and locations. Logs provide continuous depth coverage but need calibration. SPE emphasizes that core-analysis data quality, methods, handling, and reporting can significantly affect petrophysical interpretation.[3]

### Main well logs

| Log | Main use | Basic interpretation |
|---|---|---|
| Gamma ray, GR | Shale-volume/lithology indicator | High GR often indicates shale; low GR often indicates cleaner sand/carbonate |
| Spontaneous potential, SP | Permeable bed and formation-water indication | Useful mainly in water-based mud systems |
| Resistivity | Fluid-saturation evaluation | Hydrocarbon zones are often more resistive than water-bearing zones |
| Density log, RHOB | Bulk density and porosity | Lower density can indicate higher porosity or gas effect |
| Neutron log, NPHI | Hydrogen index and porosity estimate | Reads hydrogen-rich fluids; useful with density log |
| Sonic log, DT | Acoustic travel time, porosity, geomechanics | Higher travel time often indicates more porosity |
| Caliper log | Borehole diameter | Identifies washouts, mudcake, and poor-hole conditions |
| Photoelectric factor, PEF | Lithology indicator | Helps distinguish minerals/lithologies |
| NMR log | Pore-size distribution, fluid mobility, porosity | Estimates bound fluid, free fluid, permeability index |
| Image log | Fractures, bedding, breakouts, thin beds | High-resolution borehole image |

### Gamma ray log

Gamma-ray logs measure natural radioactivity.

General interpretation:

```text
High gamma ray → commonly shale/clay-rich rock
Low gamma ray  → commonly cleaner sandstone, limestone, or dolomite
```

But this is not absolute.

Examples of limitations:

- Some clean sands can contain radioactive minerals.
- Some carbonates can have elevated gamma-ray values.
- Organic-rich shale may show very high gamma ray.
- Potassium-bearing feldspar or mica can increase gamma-ray response.

### Resistivity log

Resistivity measures how strongly the formation resists electrical current.

Typical interpretation:

```text
Low resistivity → often saline formation water
High resistivity → often hydrocarbons or tight rock
```

However, high resistivity does not automatically mean hydrocarbon. Tight dry rock can also show high resistivity. Low-salinity formation water can also make water-bearing rock appear more resistive.

### Density log

A density tool measures bulk density, \(\rho_b\). In a simple clean formation, density porosity can be estimated as:

\[
\phi_D =
\frac{\rho_{ma} - \rho_b}
{\rho_{ma} - \rho_f}
\]

Where:

- \(\phi_D\) = density porosity.
- \(\rho_{ma}\) = matrix density.
- \(\rho_b\) = measured bulk density.
- \(\rho_f\) = fluid density.

Typical matrix densities:

| Lithology | Approximate matrix density |
|---|---:|
| Sandstone, quartz | 2.65 g/cm³ |
| Limestone, calcite | 2.71 g/cm³ |
| Dolomite | 2.87 g/cm³ |

### Neutron log

The neutron log responds mainly to hydrogen. Because water and oil contain hydrogen, a neutron log is often used as a porosity indicator.

A gas zone may show a **density-neutron crossover**:

```text
Gas-bearing zone:
Density porosity appears higher
Neutron porosity appears lower
```

This happens because gas has low hydrogen content and low density.

### Sonic log

The sonic log measures acoustic travel time through the formation.

A simple Wyllie time-average equation is:

\[
\phi_S =
\frac{\Delta t_{\text{log}} - \Delta t_{\text{matrix}}}
{\Delta t_{\text{fluid}} - \Delta t_{\text{matrix}}}
\]

Where:

- \(\Delta t_{\text{log}}\) = measured formation transit time.
- \(\Delta t_{\text{matrix}}\) = matrix transit time.
- \(\Delta t_{\text{fluid}}\) = fluid transit time.

This is a simplified model. Shale, compaction, fractures, gas, pressure, and lithology changes can affect sonic response.

### Archie’s equation

Archie’s equation is used to estimate water saturation in clean, water-wet, consolidated formations with conductive formation water.

The Archie saturation equation is:

\[
S_w =
\left(
\frac{aR_w}
{\phi^m R_t}
\right)^{\frac{1}{n}}
\]

Where:

- \(S_w\) = water saturation.
- \(a\) = tortuosity factor.
- \(R_w\) = formation-water resistivity.
- \(\phi\) = porosity as a decimal.
- \(m\) = cementation exponent.
- \(R_t\) = true formation resistivity.
- \(n\) = saturation exponent.

The formation factor is:

\[
F = \frac{a}{\phi^m}
\]

For the simplified case where \(a = 1\):

\[
F = \frac{1}{\phi^m}
\]

SLB defines the porosity exponent \(m\) as the exponent linking formation factor to porosity in Archie’s relationship.[4]

### Archie worked example

Assume a clean sandstone has:

\[
\phi = 0.20
\]

\[
R_w = 0.10 \ \Omega\text{m}
\]

\[
R_t = 20 \ \Omega\text{m}
\]

\[
a = 1
\]

\[
m = 2
\]

\[
n = 2
\]

Use Archie’s equation:

\[
S_w =
\left(
\frac{aR_w}
{\phi^m R_t}
\right)^{\frac{1}{n}}
\]

First calculate:

\[
\phi^m = 0.20^2 = 0.04
\]

Then:

\[
\phi^mR_t = 0.04 \times 20 = 0.80
\]

Then:

\[
\frac{aR_w}{\phi^mR_t}
=
\frac{1 \times 0.10}{0.80}
=
0.125
\]

Now take square root because \(n = 2\):

\[
S_w = \sqrt{0.125}
\]

\[
S_w = 0.354
\]

Therefore:

\[
\boxed{S_w = 35.4\%}
\]

Hydrocarbon saturation is:

\[
S_h = 1 - S_w
\]

\[
S_h = 1 - 0.354
\]

\[
\boxed{S_h = 64.6\%}
\]

### Archie limitations

Archie’s equation is not reliable in every reservoir.

It is most appropriate for:

- Clean formations.
- Water-wet formations.
- Consolidated sands/carbonates.
- Conductive formation water.
- Properly calibrated \(a\), \(m\), \(n\), and \(R_w\).

It can be inaccurate in:

- Shaly sands.
- Formations with conductive clay minerals.
- Low-salinity water formations.
- Complex carbonates.
- Fractured reservoirs.
- Unconsolidated formations.

Clay minerals can conduct electricity, making the formation resistivity lower than Archie predicts. In shaly formations, engineers may use shaly-sand models such as Simandoux, Indonesian, Waxman–Smits, or Dual Water models.

SPE notes that resistivity-log water-saturation calculations require Archie cementation and saturation exponents, \(m\) and \(n\), ideally measured on cores; Archie relates porosity, formation resistivity, formation-water resistivity, and water saturation quantitatively.[3]

## 5. Net pay, interview answers, and practice

### Gross thickness, net reservoir, and net pay

| Term | Meaning |
|---|---|
| Gross thickness | Entire geological interval being evaluated |
| Net reservoir | Thickness that meets reservoir-quality criteria |
| Net pay | Thickness likely to contain movable hydrocarbons and meet commercial criteria |
| Net-to-gross, NTG | Net thickness divided by gross thickness |

\[
NTG =
\frac{h_{\text{net}}}
{h_{\text{gross}}}
\]

### Net-pay cutoffs

A company may define net pay using cutoffs for:

- Minimum porosity.
- Minimum permeability.
- Maximum water saturation.
- Maximum shale volume.
- Minimum hydrocarbon pore volume.
- Minimum producible thickness.
- Fluid type.
- Economic criteria.

Example only:

```text
Porosity > 10%
Water saturation < 60%
Shale volume < 40%
Permeability > 1 mD
```

These are not universal values. Actual cutoffs depend on reservoir type, completion method, fluid properties, economics, and field-development strategy.

### Simple net-pay example

A 30 m gross interval has:

\[
h_{\text{gross}} = 30 \text{ m}
\]

After applying porosity, shale-volume, and saturation cutoffs:

\[
h_{\text{net}} = 18 \text{ m}
\]

Then:

\[
NTG = \frac{18}{30}
\]

\[
NTG = 0.60
\]

\[
\boxed{NTG = 60\%}
\]

### Interview question: What is petrophysics?

> Petrophysics is the evaluation of rock and fluid properties in the subsurface using core data, well logs, pressure data, fluid samples, and production information. Its main objective is to determine lithology, shale volume, porosity, permeability, fluid saturation, net reservoir, and net pay.

### Interview question: What is the difference between porosity and permeability?

> Porosity is the fraction of total rock volume occupied by pore space, so it indicates storage capacity. Permeability is the ability of connected pores to allow fluid flow. A rock can have high porosity but low permeability if the pores are poorly connected or very small.

### Interview question: What is effective porosity?

> Effective porosity is the interconnected pore volume available for fluid flow. It excludes isolated pores and, depending on the evaluation method, may exclude bound-water volume associated with clays.

### Interview question: What is water saturation?

> Water saturation is the fraction of pore volume occupied by water. It is calculated as water volume divided by pore volume. In an oil reservoir, hydrocarbon saturation equals one minus water saturation if there is no free gas.

### Interview question: Why is resistivity important in log interpretation?

> Formation water, especially saline water, is electrically conductive and usually gives lower resistivity. Oil and gas are relatively nonconductive, so hydrocarbon-bearing intervals often have higher resistivity. Resistivity must be interpreted with porosity, shale volume, water salinity, invasion effects, and core data.

### Interview question: When should Archie’s equation not be used directly?

> Archie’s equation should not be used directly in shaly sands or other formations with significant conductive clay minerals because the clay conductivity can make resistivity lower than predicted by a clean-formation model. In such cases, a shaly-sand saturation model and core-calibrated parameters are needed.

### Practice questions

1. A reservoir has pore volume of 30 cm³ and bulk volume of 150 cm³. Calculate porosity.  
2. A reservoir zone has:
   \[
   S_w = 0.28
   \]
   \[
   S_g = 0.12
   \]
   Calculate oil saturation.  
3. A 40 m gross interval contains 22 m of net pay. Calculate net-to-gross ratio.  
4. What is the difference between absolute permeability and relative permeability?  
5. Why can a high-resistivity zone still fail to be a commercial hydrocarbon reservoir?  
6. A clean sandstone has:
   \[
   \phi = 0.25
   \]
   \[
   R_w = 0.08 \ \Omega\text{m}
   \]
   \[
   R_t = 12 \ \Omega\text{m}
   \]
   \[
   a = 1,\quad m = 2,\quad n = 2
   \]
   Calculate \(S_w\).  

### Practice answers

**1. Porosity**

\[
\phi = \frac{30}{150}
\]

\[
\boxed{\phi = 0.20 = 20\%}
\]

**2. Oil saturation**

\[
S_w + S_o + S_g = 1
\]

\[
S_o = 1 - 0.28 - 0.12
\]

\[
\boxed{S_o = 0.60 = 60\%}
\]

**3. Net-to-gross ratio**

\[
NTG = \frac{22}{40}
\]

\[
\boxed{NTG = 0.55 = 55\%}
\]

**4. Absolute versus relative permeability**

> Absolute permeability is measured when only one fluid saturates the rock. Relative permeability is the effective permeability of one phase, such as oil, water, or gas, divided by absolute permeability when multiple phases are present.

**5. High-resistivity interval may not be commercial**

> High resistivity can indicate hydrocarbons, but it can also result from tight rock, low-porosity rock, low-salinity water, or measurement effects. The interval may still have poor permeability, high water saturation, low net thickness, poor completion quality, or insufficient economics.

**6. Archie calculation**

\[
S_w =
\left(
\frac{aR_w}{\phi^mR_t}
\right)^{\frac{1}{n}}
\]

\[
\phi^m = 0.25^2 = 0.0625
\]

\[
\phi^mR_t = 0.0625 \times 12 = 0.75
\]

\[
\frac{aR_w}{\phi^mR_t}
=
\frac{0.08}{0.75}
=
0.1067
\]

\[
S_w = \sqrt{0.1067}
\]

\[
\boxed{S_w = 0.327 = 32.7\%}
\]

Hydrocarbon saturation is:

\[
S_h = 1 - 0.327
\]

\[
\boxed{S_h = 67.3\%}
\]

The next lesson is **Foundation Lesson 6: Reservoir engineering and fluid flow in porous media**—Darcy’s law in depth, linear/radial flow, productivity index, skin, pressure transient behavior, reservoir drive mechanisms, material balance, OOIP, OGIP, and recovery factor.
