# Foundation Lesson 1  
## Units, pressure, density, specific gravity, and API gravity

This is the base of petroleum engineering. You will use these concepts in drilling fluids, well control, reservoir pressure, production tubing, separators, pipelines, cementing, and surface facilities.

By the end of this lesson, you should be able to:

- Convert the main oilfield pressure units.
- Explain the difference between **pressure**, density, specific gravity, and API gravity.
- Calculate hydrostatic pressure using both metric and oilfield units.
- Explain why true vertical depth—not measured depth—is used for hydrostatic pressure.
- Answer basic interview questions on these concepts.

***

## 1. Essential oilfield units

Petroleum engineering uses both **SI/metric units** and traditional **field units**. In the UAE and other Gulf countries, you may see both in daily reports, data sheets, pressure charts, drilling programs, and client specifications.

### Core unit groups

| Quantity | SI / metric units | Oilfield units | Typical use |
|---|---|---|---|
| Length/depth | m, km | ft | Well depth, casing length, water depth |
| Pressure | Pa, kPa, MPa, bar | psi | Reservoir pressure, mud pressure, BOP pressure |
| Volume | m³, L | bbl, STB, gal | Oil, mud, tank volumes |
| Flow rate | m³/day | BOPD, BWPD, bbl/min, MMSCFD | Production and pumping |
| Density | kg/m³, g/cm³ | ppg, lb/ft³ | Drilling-fluid and hydrocarbon density |
| Temperature | °C, K | °F, °R | PVT, drilling fluids, process facilities |
| Permeability | m², millidarcy | mD | Reservoir flow capacity |
| Viscosity | Pa·s, cP | cP | Oil, gas, drilling-fluid flow behavior |

### Pressure conversions to memorize

| Conversion | Value |
|---|---:|
| 1 bar | 100 kPa |
| 1 bar | 0.1 MPa |
| 1 MPa | 10 bar |
| 1 psi | 6.89476 kPa |
| 1 psi | 0.06895 bar |
| 1 bar | 14.5038 psi |
| 1 MPa | 145.038 psi |
| 1 atm, standard atmosphere | 101.325 kPa |
| 1 atm | 14.6959 psi |

The SI unit of pressure is the pascal, where \(1 \text{ Pa} = 1 \text{ N/m}^2\). In practical oil-and-gas work, pressures are more commonly written as kPa, MPa, bar, or psi because one pascal is very small. NIST lists \(1 \text{ bar} = 100{,}000 \text{ Pa} = 100 \text{ kPa}\) and \(1 \text{ psi} = 6.894757 \text{ kPa}\).[1][2][3]

### Fast conversion examples

\[
350 \text{ bar} = 350 \times 14.5038 = 5{,}076.3 \text{ psi}
\]

\[
5{,}000 \text{ psi} = 5{,}000 \times 6.894757 = 34{,}473.8 \text{ kPa}
\]

\[
34{,}473.8 \text{ kPa} = 34.474 \text{ MPa}
\]

So:

\[
5{,}000 \text{ psi} \approx 34.47 \text{ MPa} \approx 344.7 \text{ bar}
\]

### Important volume conversions

| Conversion | Value |
|---|---:|
| 1 bbl, oilfield barrel | 42 US gallons |
| 1 bbl | 158.987 L |
| 1 bbl | 0.158987 m³ |
| 1 m³ | 6.2898 bbl |
| 1 US gallon | 3.78541 L |
| 1 ft | 0.3048 m |
| 1 m | 3.28084 ft |

In petroleum reports, **STB** means stock-tank barrel: a barrel of oil measured at standard surface conditions. A reservoir barrel is not necessarily equal in volume to a stock-tank barrel because oil expands, contracts, and releases dissolved gas as pressure and temperature change. You will study this later under PVT.

***

## 2. What pressure really means

### Definition

Pressure is force acting over an area:

\[
P = \frac{F}{A}
\]

Where:

- \(P\) = pressure.
- \(F\) = force.
- \(A\) = area.

A fluid creates pressure because the weight of fluid above a point pushes downward. In petroleum engineering, pressure is one of the most important variables because it controls:

- Whether oil, gas, or water flows from the formation into the well.
- Whether drilling mud can prevent formation fluid from entering the wellbore.
- Whether a formation may fracture and cause lost circulation.
- Whether equipment such as tubing, casing, valves, pumps, and BOPs can safely contain pressure.
- How a reservoir produces over time.

### Absolute pressure vs gauge pressure

This distinction is very important.

| Type | Reference point | Example |
|---|---|---|
| Absolute pressure, psia | Perfect vacuum | Reservoir pressure, many PVT measurements |
| Gauge pressure, psig | Atmospheric pressure | Surface pressure gauge, pump pressure, casing pressure |
| Atmospheric pressure | Air pressure around us | Approximately 14.696 psi at standard conditions |

The relationship is:

\[
P_{\text{absolute}} = P_{\text{gauge}} + P_{\text{atmospheric}}
\]

At standard atmospheric pressure:

\[
P_{\text{absolute}} = P_{\text{gauge}} + 14.696 \text{ psi}
\]

### Example

A pressure gauge reads:

\[
1{,}000 \text{ psig}
\]

Then absolute pressure is approximately:

\[
1{,}000 + 14.696 = 1{,}014.696 \text{ psia}
\]

For many field calculations at high pressure, the difference is small relative to the total pressure. But in PVT, gas calculations, vacuum systems, and laboratory work, using the correct absolute pressure is essential.

### Interview answer

**Question: What is the difference between psia and psig?**

> Psia is pressure measured relative to a perfect vacuum, while psig is pressure measured relative to atmospheric pressure. The relationship is psia equals psig plus atmospheric pressure. At standard conditions, atmospheric pressure is approximately 14.7 psi. Reservoir and PVT calculations usually use absolute pressure, while surface gauges commonly display gauge pressure.

***

## 3. Density, specific gravity, and API gravity

### Density

Density is mass per unit volume:

\[
\rho = \frac{m}{V}
\]

Where:

- \(\rho\) = density.
- \(m\) = mass.
- \(V\) = volume.

Common density units are:

\[
\text{kg/m}^3,\quad \text{g/cm}^3,\quad \text{lb/ft}^3,\quad \text{ppg}
\]

Water has a density close to:

\[
1{,}000 \text{ kg/m}^3
\]

or:

\[
1.0 \text{ g/cm}^3
\]

or approximately:

\[
8.33 \text{ ppg}
\]

at standard reference conditions.

### Specific gravity

Specific gravity, usually written as \(SG\), is the density of a fluid compared with the density of water at a stated reference temperature:

\[
SG = \frac{\text{Density of fluid}}{\text{Density of water}}
\]

Specific gravity has **no unit** because it is a ratio.

### Interpretation

| Fluid | Approximate SG | Meaning |
|---|---:|---|
| Fresh water | 1.00 | Reference fluid |
| Typical crude oil | 0.80–0.95 | Usually lighter than water |
| Diesel | about 0.82–0.86 | Lighter than water |
| Brine | greater than 1.00 | Heavier than water |
| 12 ppg drilling mud | about 1.44 | Much heavier than water |

If:

\[
SG < 1
\]

the liquid is lighter than water and tends to float on water.

If:

\[
SG > 1
\]

the liquid is heavier than water and tends to sink in water.

### Conversion: SG, density, and ppg

Useful field relationships are:

\[
SG = \frac{\text{Density in kg/m}^3}{1{,}000}
\]

\[
SG = \frac{\text{Mud Weight in ppg}}{8.345}
\]

\[
\text{Mud Weight, ppg} = 8.345 \times SG
\]

\[
\text{Density, kg/m}^3 = 1{,}000 \times SG
\]

\[
\text{Density, kg/m}^3 \approx 119.8 \times \text{Mud Weight, ppg}
\]

### Example 1: Convert mud weight from ppg to SG

A drilling fluid has mud weight:

\[
12.0 \text{ ppg}
\]

Calculate specific gravity:

\[
SG = \frac{12.0}{8.345}
\]

\[
SG = 1.438
\]

Therefore:

\[
12.0 \text{ ppg} \approx 1.44 \text{ SG}
\]

### Example 2: Convert SG to mud weight

A drilling fluid has:

\[
SG = 1.60
\]

Calculate mud weight:

\[
MW = 8.345 \times 1.60
\]

\[
MW = 13.35 \text{ ppg}
\]

So:

\[
1.60 \text{ SG} \approx 13.35 \text{ ppg}
\]

***

## 4. API gravity

API gravity is a petroleum-industry scale used to express how light or heavy a petroleum liquid is relative to water. It is not the same as density, but it is calculated from specific gravity.

The formula is:

\[
^\circ API = \frac{141.5}{SG_{60^\circ F/60^\circ F}} - 131.5
\]

Where:

- \(^{\circ}API\) = API gravity in degrees API.
- \(SG_{60^\circ F/60^\circ F}\) = specific gravity of the petroleum liquid relative to water, both measured at 60°F.

The EIA defines API gravity as an arbitrary scale expressing the density of liquid petroleum products. It uses the same formula, and higher API gravity means a lighter petroleum liquid.  SLB likewise defines API gravity using the relationship \(^{\circ}API = 141.5/SG - 131.5\), referenced at 60°F.[4][5]

### Important interpretation

| API gravity | Meaning |
|---:|---|
| Greater than 10° API | Liquid is lighter than water |
| Exactly 10° API | Approximately same density as water |
| Less than 10° API | Liquid is heavier than water |
| Higher API gravity | Lighter crude oil |
| Lower API gravity | Heavier crude oil |

### General crude-oil classification

| Crude type | Typical API gravity |
|---|---:|
| Light crude | Greater than about 31° API |
| Medium crude | About 22°–31° API |
| Heavy crude | About 10°–22° API |
| Extra-heavy crude | Below about 10° API |

These ranges are useful industry descriptions, but actual commercial value also depends on sulfur content, wax, metals, acidity, refinery configuration, transport cost, and local market conditions. A high API gravity does not automatically mean a crude is always more valuable.

### Example: Calculate API gravity

Crude oil has:

\[
SG = 0.85
\]

\[
^\circ API = \frac{141.5}{0.85} - 131.5
\]

\[
^\circ API = 166.47 - 131.5
\]

\[
^\circ API = 34.97
\]

Therefore:

\[
SG = 0.85 \Rightarrow 35.0^\circ API
\]

This is generally considered a light crude.

### Reverse calculation: API gravity to SG

Rearrange the API equation:

\[
SG = \frac{141.5}{^\circ API + 131.5}
\]

### Example

A crude oil has:

\[
35^\circ API
\]

\[
SG = \frac{141.5}{35 + 131.5}
\]

\[
SG = \frac{141.5}{166.5}
\]

\[
SG = 0.850
\]

So a 35° API crude has specific gravity of approximately 0.85.

### Interview answer

**Question: What does high API gravity mean?**

> API gravity is a scale used to express the relative density of petroleum liquids. A higher API gravity means the liquid has lower specific gravity and is lighter than water. For example, a 35° API crude is lighter than a 20° API crude. However, crude quality and value also depend on factors such as sulfur content, product yield, contaminants, and refining requirements.

***

## 5. Hydrostatic pressure

Hydrostatic pressure is the pressure created by the weight of a static column of fluid.

Think about diving in the sea: the deeper you go, the more water is above you, so pressure increases. The same principle applies in a wellbore. The deeper the well and the heavier the mud, the greater the hydrostatic pressure at the bottom.

### Basic equation

In SI units:

\[
P = \rho g h
\]

Where:

- \(P\) = hydrostatic pressure, Pa.
- \(\rho\) = fluid density, kg/m³.
- \(g\) = gravitational acceleration, approximately \(9.80665 \text{ m/s}^2\).
- \(h\) = vertical fluid height, m.

### Metric oilfield equation

If fluid density is expressed as specific gravity and depth in metres:

\[
P_{\text{kPa}} = 9.80665 \times SG \times TVD_{\text{m}}
\]

Or:

\[
P_{\text{MPa}} = 0.00980665 \times SG \times TVD_{\text{m}}
\]

For quick field estimates:

\[
P_{\text{MPa}} \approx 0.00981 \times SG \times TVD_{\text{m}}
\]

### Oilfield-unit equation

In oilfield units:

\[
P_h = 0.052 \times MW \times TVD
\]

Where:

- \(P_h\) = hydrostatic pressure, psi.
- \(MW\) = mud weight, ppg.
- \(TVD\) = true vertical depth, ft.
- \(0.052\) = oilfield conversion constant.

SLB gives the standard field formula as \(P = MW \times Depth \times 0.052\), with mud weight in ppg, true vertical depth in feet, and pressure in psi.[6]

### Why TVD matters

Use **true vertical depth**, not measured depth.

- **Measured depth, MD:** Actual length along the well path.
- **True vertical depth, TVD:** Vertical distance from the reference point to the point in the well.

Hydrostatic pressure depends on the **vertical height** of the fluid column above the point—not the curved or horizontal length of the wellbore.

For a vertical well:

\[
MD = TVD
\]

For a deviated or horizontal well:

\[
MD > TVD
\]

### Example 1: Oilfield hydrostatic pressure

A well has:

- Mud weight \(= 12.0 \text{ ppg}\)
- True vertical depth \(= 10{,}000 \text{ ft}\)

\[
P_h = 0.052 \times 12.0 \times 10{,}000
\]

\[
P_h = 6{,}240 \text{ psi}
\]

So the mud column exerts:

\[
\boxed{6{,}240 \text{ psi}}
\]

of hydrostatic pressure at 10,000 ft TVD.

### Example 2: Hydrostatic pressure gradient

The hydrostatic pressure gradient is pressure increase per foot of vertical depth:

\[
\text{Pressure Gradient} = 0.052 \times MW
\]

For 12.0 ppg mud:

\[
\text{Gradient} = 0.052 \times 12.0
\]

\[
\text{Gradient} = 0.624 \text{ psi/ft}
\]

Therefore, every additional foot of vertical depth increases pressure by:

\[
\boxed{0.624 \text{ psi/ft}}
\]

### Example 3: Metric hydrostatic pressure

A fluid has:

- \(SG = 1.20\)
- \(TVD = 3{,}000 \text{ m}\)

\[
P_{\text{MPa}} = 0.00980665 \times 1.20 \times 3{,}000
\]

\[
P_{\text{MPa}} = 35.30 \text{ MPa}
\]

Convert to bar:

\[
35.30 \text{ MPa} \times 10 = 353.0 \text{ bar}
\]

Convert to psi:

\[
35.30 \text{ MPa} \times 145.038 = 5{,}120 \text{ psi approximately}
\]

So hydrostatic pressure is approximately:

\[
\boxed{35.3 \text{ MPa} = 353 \text{ bar} = 5{,}120 \text{ psi}}
\]

***

## Why this matters in drilling

During drilling, mud density is selected to provide enough hydrostatic pressure to control formation pressure, but not so much pressure that the formation fractures.

The basic goal is:

\[
\text{Pore Pressure} < \text{Bottomhole Pressure} < \text{Fracture Pressure}
\]

If bottomhole pressure becomes too low:

- Formation fluid can enter the wellbore.
- A **kick** may occur.
- If the kick is not controlled, it can escalate into a blowout.

If bottomhole pressure becomes too high:

- The formation may fracture.
- Mud can be lost into the formation.
- Lost circulation can reduce effective well control.
- The well may become unstable.

This is why mud weight, ECD, annular friction, pressure margins, and formation-pressure prediction are central drilling-engineering topics.

***

## Key terms to memorize

| Term | Meaning |
|---|---|
| Pressure | Force per unit area |
| psia | Pounds per square inch absolute; referenced to vacuum |
| psig | Pounds per square inch gauge; referenced to atmosphere |
| Bar | Pressure unit equal to 100 kPa |
| MPa | Megapascal; equal to 10 bar |
| Density | Mass per unit volume |
| Specific gravity, SG | Density of a fluid divided by density of water |
| API gravity | Petroleum-liquid density scale derived from SG |
| Hydrostatic pressure | Pressure exerted by the weight of a static fluid column |
| Mud weight, MW | Drilling-fluid density, commonly expressed in ppg or SG |
| TVD | True vertical depth |
| MD | Measured depth |
| Pressure gradient | Pressure increase per unit vertical depth |

***

## Interview questions

### 1. What is pressure?

> Pressure is force acting over a unit area. In petroleum engineering, pressure controls fluid movement in reservoirs, wellbores, pipelines, and production systems. It is commonly measured in psi, bar, kPa, or MPa.

### 2. What is the difference between density and specific gravity?

> Density is mass per unit volume and has units such as kg/m³, g/cm³, or ppg. Specific gravity is the ratio of a fluid’s density to water density at a stated reference temperature, so it has no unit.

### 3. What is API gravity?

> API gravity is a petroleum-industry scale that expresses the relative density of a petroleum liquid. It is calculated from specific gravity using API gravity equals 141.5 divided by specific gravity at 60°F, minus 131.5. Higher API gravity means lighter oil.

### 4. Why do we use true vertical depth in hydrostatic-pressure calculations?

> Hydrostatic pressure depends on the vertical height of the fluid column, not the total length of the wellbore. Therefore, in deviated and horizontal wells, true vertical depth must be used instead of measured depth.

### 5. State the oilfield hydrostatic-pressure formula.

> Hydrostatic pressure in psi equals 0.052 multiplied by mud weight in pounds per gallon multiplied by true vertical depth in feet.

\[
P_h = 0.052 \times MW \times TVD
\]

### 6. What happens if mud weight is too low?

> If mud weight is too low, hydrostatic pressure may be lower than formation pressure. Formation fluids can then enter the wellbore, causing a kick. This can lead to serious well-control problems if not identified and controlled according to approved procedures.

### 7. What happens if mud weight is too high?

> If mud weight is too high, the pressure exerted on the formation can exceed fracture pressure. This may fracture the formation and cause lost circulation, which can also create well-control and wellbore-stability risks.

***

## Practice questions

Try these yourself before checking the answers.

1. Convert \(300 \text{ bar}\) to psi.  
2. Convert \(4{,}500 \text{ psi}\) to MPa.  
3. A mud has density \(1.50 \text{ SG}\). Calculate its mud weight in ppg.  
4. A mud weighs \(11.0 \text{ ppg}\). Calculate its SG.  
5. A crude has \(SG = 0.90\). Calculate API gravity.  
6. Calculate hydrostatic pressure for \(10.5 \text{ ppg}\) mud at \(8{,}000 \text{ ft TVD}\).  
7. A deviated well has \(MD = 15{,}000 \text{ ft}\) and \(TVD = 10{,}000 \text{ ft}\). Which depth should be used for hydrostatic pressure, and why?  

### Answers

1.  
\[
300 \times 14.5038 = 4{,}351.1 \text{ psi}
\]

2.  
\[
4{,}500 \times 6.894757 = 31{,}026.4 \text{ kPa}
\]

\[
31{,}026.4 \text{ kPa} = 31.03 \text{ MPa}
\]

3.  
\[
MW = 8.345 \times 1.50 = 12.52 \text{ ppg}
\]

4.  
\[
SG = \frac{11.0}{8.345} = 1.318
\]

5.  
\[
^\circ API = \frac{141.5}{0.90} - 131.5
\]

\[
^\circ API = 25.72^\circ API
\]

6.  
\[
P_h = 0.052 \times 10.5 \times 8{,}000
\]

\[
P_h = 4{,}368 \text{ psi}
\]

7. Use:

\[
\boxed{TVD = 10{,}000 \text{ ft}}
\]

Hydrostatic pressure depends on the vertical height of the mud column, not the full curved wellbore length.

## Next lesson

**Foundation Lesson 2: Fluid mechanics for petroleum engineering** will cover mass, force, pressure gradient, viscosity, Newtonian versus non-Newtonian fluids, laminar versus turbulent flow, Reynolds number, and Bernoulli’s equation.
