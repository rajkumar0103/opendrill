# Foundation Lesson 3  
## Thermodynamics and PVT fundamentals

Thermodynamics explains energy, temperature, pressure, volume, and phase changes. PVT—**pressure, volume, temperature**—applies those principles to reservoir fluids, helping engineers predict how oil, gas, and water behave from the reservoir to the wellbore, separator, pipeline, and storage tank.

PVT data is essential for reserves estimation, material balance, reservoir simulation, well-performance modelling, facilities design, and production forecasting.[1][2]

## 1. Thermodynamics basics

### System, surroundings, and properties

A **thermodynamic system** is the part of the world we choose to study.

Examples in petroleum engineering:

- A sample of reservoir oil in a PVT cell.
- Gas inside a separator.
- Drilling mud inside a mud tank.
- Fluid flowing through production tubing.
- A reservoir compartment.

Everything outside the selected system is called the **surroundings**.

| Type of system | What can cross the boundary? | Oil-and-gas example |
|---|---|---|
| Closed system | Energy can cross; mass cannot | Sealed PVT cell containing a fluid sample |
| Open system | Both mass and energy can cross | Separator, pump, pipeline, wellbore |
| Isolated system | Neither mass nor energy can cross ideally | Theoretical concept; no perfectly isolated field system |

### Intensive and extensive properties

| Property type | Meaning | Examples |
|---|---|---|
| Intensive | Does not depend on system size | Pressure, temperature, density, viscosity |
| Extensive | Depends on system size | Mass, volume, total internal energy |

For example, if you divide 10 m³ of oil into two equal tanks:

- Each tank contains 5 m³, so volume changes.
- The oil density, pressure, and temperature can remain the same.

### Temperature scales

| Scale | Water freezing point | Water boiling point | Common petroleum use |
|---|---:|---:|---|
| Celsius, °C | 0°C | 100°C | UAE/GCC operations, facilities, laboratory reports |
| Fahrenheit, °F | 32°F | 212°F | US oilfield documents and some equipment data |
| Kelvin, K | 273.15 K | 373.15 K | Scientific and SI thermodynamics |
| Rankine, °R | 491.67°R | 671.67°R | Field-unit gas calculations |

Conversions:

\[
^\circ F = \frac{9}{5}(^\circ C) + 32
\]

\[
^\circ C = \frac{5}{9}(^\circ F - 32)
\]

\[
K = ^\circ C + 273.15
\]

\[
^\circ R = ^\circ F + 459.67
\]

### Example

Convert:

\[
100^\circ C
\]

to Fahrenheit and Kelvin:

\[
^\circ F = \frac{9}{5}(100) + 32 = 212^\circ F
\]

\[
K = 100 + 273.15 = 373.15 K
\]

### First law of thermodynamics

The first law is the law of conservation of energy:

\[
\Delta U = Q - W
\]

Where:

- \(\Delta U\) = change in internal energy.
- \(Q\) = heat added to the system.
- \(W\) = work done by the system.

For petroleum fluids, pressure, temperature, and volume changes affect energy. When gas expands through a choke or separator, it may cool. When a fluid is compressed by a pump, its pressure and temperature may rise.

### Enthalpy

Enthalpy is written as:

\[
H = U + PV
\]

Where:

- \(H\) = enthalpy.
- \(U\) = internal energy.
- \(P\) = pressure.
- \(V\) = volume.

Enthalpy is especially important in gas processing, compressors, refrigeration, LNG, separator calculations, and Joule–Thomson cooling.

### Second law and entropy

Entropy, \(S\), is associated with energy dispersal and the direction of natural processes. You do not need deep entropy calculations yet, but you should know this practical idea:

- Heat naturally flows from higher temperature to lower temperature.
- Real processes have losses and are not perfectly reversible.
- Compression, expansion, cooling, heating, and phase separation must obey energy and phase-equilibrium principles.

NPTEL’s thermodynamics curriculum includes systems and surroundings, intensive/extensive properties, phases, ideal and non-ideal gases, PVT behavior, equations of state, and vapor–liquid equilibrium.[3]

## 2. Gas laws, real gases, and phase behavior

### Ideal gas law

The ideal-gas law is:

\[
PV = nRT
\]

Where:

- \(P\) = absolute pressure.
- \(V\) = volume.
- \(n\) = number of moles.
- \(R\) = universal gas constant.
- \(T\) = absolute temperature.

Important: use **absolute pressure** and **absolute temperature**.

- Use psia, not psig.
- Use Kelvin or Rankine, not °C or °F.

For a fixed amount of ideal gas:

\[
\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}
\]

### Example: Ideal-gas behavior

A gas occupies:

\[
V_1 = 2.0 \text{ m}^3
\]

at:

\[
P_1 = 100 \text{ bar}
\]

If temperature stays constant and pressure falls to:

\[
P_2 = 50 \text{ bar}
\]

then:

\[
P_1V_1 = P_2V_2
\]

\[
100 \times 2.0 = 50 \times V_2
\]

\[
V_2 = 4.0 \text{ m}^3
\]

When pressure is reduced by half at constant temperature, ideal-gas volume doubles.

### Why reservoir gas is not ideal

Real natural gas does not behave exactly like an ideal gas, especially at high pressure, low temperature, or near the phase envelope. Natural gas contains multiple components, such as methane, ethane, propane, butane, heavier hydrocarbons, nitrogen, carbon dioxide, and hydrogen sulfide.

To account for real behavior, engineers use the **gas compressibility factor**, \(Z\):

\[
PV = ZnRT
\]

Or:

\[
Z = \frac{PV}{nRT}
\]

| Z factor | Interpretation |
|---:|---|
| \(Z = 1\) | Ideal-gas behavior |
| \(Z < 1\) | Attractive molecular forces are significant |
| \(Z > 1\) | Repulsive effects are significant |

In practice, \(Z\) changes with pressure, temperature, and gas composition. PVT models and equations of state use pressure, volume, temperature, and composition—often written as \(p\)-\(V\)-\(T\)-\(z\)—to predict fluid phase and volumetric behavior.[4]

### Equation of state, EOS

An **equation of state** is a fluid model that predicts phase and volumetric behavior from pressure, temperature, and composition.

Common petroleum EOS models include:

- Peng–Robinson EOS.
- Soave–Redlich–Kwong EOS.
- Cubic equations of state.
- Black-oil PVT correlations for simpler reservoir models.

EOS models can predict:

- Phase behavior.
- Density.
- Formation volume factor.
- Gas compressibility factor.
- Bubble point.
- Dew point.
- Liquid and vapor composition.
- Viscosity, with additional modelling.

### Phases

A fluid system may exist as:

- **Liquid phase**
- **Gas/vapor phase**
- **Solid phase**

In petroleum reservoirs, we are most concerned with liquid hydrocarbons, gas hydrocarbons, water, and sometimes solids such as wax, hydrates, asphaltenes, or scale.

### Phase diagram for a pure substance

A pure fluid has a phase diagram with pressure on one axis and temperature on the other:

```text
Pressure
   ↑
   │                    Liquid
   │                   /
   │                  /
   │                 ● Critical point
   │                / \
   │               /   \
   │      Solid   /     \ Gas
   │             /
   └────────────────────────→ Temperature
```

At the **critical point**, liquid and gas become indistinguishable.

- Critical temperature: highest temperature at which a substance can exist as a liquid by increasing pressure.
- Critical pressure: pressure required at the critical temperature.

### Hydrocarbon-mixture phase envelope

Reservoir fluids are mixtures, so they have a more complex pressure-temperature diagram called a **phase envelope**.

```text
Pressure
   ↑
   │                 ● Cricondenbar
   │              .-     -.
   │            .'  Liquid  '.
   │           /   + Gas      \
   │          /  two-phase     \
   │         ●------------------●
   │   Bubble-point line   Dew-point line
   │
   └────────────────────────────────→ Temperature
                      ● Cricondentherm
```

Inside the envelope:

\[
\text{Liquid + Gas coexist}
\]

Outside the envelope:

- On one side, the fluid is single-phase liquid.
- On the other side, the fluid is single-phase gas.

### Bubble point

The bubble point is the pressure and temperature at which the **first bubble of gas** evolves from oil as pressure decreases at constant temperature.

SLB defines bubble point as the pressure-temperature condition at which the first gas bubble comes out of solution in oil.[5]

For an oil reservoir:

```text
Pressure decreases

Undersaturated oil → Bubble point → Oil + free gas
```

### Dew point

The dew point is the pressure and temperature at which the **first liquid drop of condensate** forms from gas as pressure decreases at constant temperature.

SLB defines dew point as the pressure at which the first condensate liquid comes out of solution in a gas-condensate system.[6]

For a gas-condensate reservoir:

```text
Pressure decreases

Single-phase gas → Dew point → Gas + condensate liquid
```

### Retrograde condensation

In a normal pure substance, reducing pressure tends to vaporize liquid. But in a gas-condensate reservoir, pressure reduction below the dew point can cause liquid condensate to form from gas inside the reservoir.

This is called **retrograde condensation**.

It matters because condensate can accumulate near the wellbore and reduce gas permeability, damaging gas deliverability. SLB describes this as “retrograde” because liquid forms during pressure reduction under isothermal reservoir conditions, contrary to the behavior people expect from pure substances.[6]

## 3. Reservoir-fluid types and PVT properties

### Main reservoir-fluid categories

| Reservoir fluid | General behavior |
|---|---|
| Black oil | Oil-dominated fluid; gas comes out of solution as pressure falls below bubble point |
| Volatile oil | Lighter oil with more dissolved gas and stronger compositional changes |
| Gas condensate | Initially gas-like reservoir fluid; condensate forms below dew point |
| Wet gas | Produces mainly gas but yields some liquid at surface |
| Dry gas | Produces gas with little or no liquid hydrocarbon at surface |
| Heavy oil | Very viscous oil; may require thermal methods or special production techniques |

These categories are not determined by only one number. Engineers use laboratory PVT data, composition, phase behavior, gas–oil ratio, formation volume factors, separator behavior, and reservoir conditions.

### Reservoir conditions versus surface conditions

A petroleum fluid changes as it travels from reservoir to surface.

```text
Reservoir → Wellbore → Choke → Separator → Stock tank
High P,T                                  Lower P,T
```

As pressure decreases:

- Oil may expand.
- Dissolved gas may evolve from oil.
- Gas volume may increase dramatically.
- Condensate may form from gas.
- Fluid density and viscosity may change.
- Separator liquid and gas volumes differ from reservoir-fluid volume.

This is why a reservoir barrel, stock-tank barrel, standard cubic foot, and actual cubic foot are not interchangeable.

### Solution gas–oil ratio, \(R_s\)

Solution gas–oil ratio is:

\[
R_s = \frac{\text{Volume of gas dissolved in reservoir oil at standard conditions}}{\text{Volume of stock-tank oil}}
\]

Typical field units are:

\[
\text{scf/STB}
\]

Where:

- scf = standard cubic feet of gas.
- STB = stock-tank barrel of oil.

A higher \(R_s\) generally means more gas is dissolved in the oil at reservoir conditions.

### Oil formation volume factor, \(B_o\)

Oil formation volume factor is:

\[
B_o =
\frac{\text{Volume of reservoir oil at reservoir pressure and temperature}}
{\text{Volume of stock-tank oil at standard conditions}}
\]

Typical units:

\[
\text{rb/STB}
\]

Where rb means reservoir barrel.

### Example

If:

\[
B_o = 1.25 \text{ rb/STB}
\]

then 1 STB of surface oil occupied:

\[
1.25 \text{ reservoir barrels}
\]

while it was inside the reservoir.

This occurs because reservoir oil is usually hotter, under higher pressure, and contains dissolved gas.

### Gas formation volume factor, \(B_g\)

Gas formation volume factor is:

\[
B_g =
\frac{\text{Volume of gas at reservoir conditions}}
{\text{Volume of gas at standard conditions}}
\]

Typical units can be:

\[
\text{ft}^3/\text{scf}
\]

or:

\[
\text{rb/scf}
\]

For real gas in field units:

\[
B_g = \frac{0.02827ZT}{P}
\]

where:

- \(B_g\) = gas formation volume factor in ft³/scf.
- \(Z\) = gas compressibility factor.
- \(T\) = temperature in °R.
- \(P\) = pressure in psia.

To convert to reservoir barrels per standard cubic foot:

\[
B_g(\text{rb/scf}) = \frac{0.00504ZT}{P}
\]

### Example: Gas formation volume factor

A gas has:

\[
Z = 0.90
\]

\[
T = 660^\circ R
\]

\[
P = 3{,}000 \text{ psia}
\]

\[
B_g = \frac{0.02827 \times 0.90 \times 660}{3{,}000}
\]

\[
B_g = 0.00560 \text{ ft}^3/\text{scf}
\]

Convert to reservoir barrels:

\[
B_g = \frac{0.00560}{5.615}
\]

\[
B_g = 0.000997 \text{ rb/scf}
\]

This means one standard cubic foot of gas occupies only about \(0.00560 \text{ ft}^3\) at this high reservoir pressure.

### Oil compressibility, \(c_o\)

Oil compressibility measures how oil volume changes with pressure:

\[
c_o =
-\frac{1}{V}
\left(
\frac{\partial V}{\partial P}
\right)_T
\]

Oil is much less compressible than gas, but it still expands as reservoir pressure declines.

### Gas compressibility, \(c_g\)

Gas compressibility is:

\[
c_g =
-\frac{1}{V}
\left(
\frac{\partial V}{\partial P}
\right)_T
\]

Gas is highly compressible. As pressure falls, gas expands strongly, which is why gas reservoirs and gas caps can provide energy for production.

### Traditional black-oil PVT model

In black-oil reservoir simulation, three core PVT properties are commonly used:

| Property | Symbol | Meaning |
|---|---|---|
| Solution gas–oil ratio | \(R_s\) | Gas dissolved in oil |
| Oil formation volume factor | \(B_o\) | Reservoir-oil volume per stock-tank oil volume |
| Gas formation volume factor | \(B_g\) | Reservoir-gas volume per standard-gas volume |

SPE’s black-oil PVT formulation identifies \(R_s\), \(B_o\), and \(B_g\) as the three primary PVT properties used to quantify the volumetric behavior and distribution of reservoir oil and gas mixtures.[7]

### Behavior of oil above and below bubble point

For an undersaturated oil reservoir:

```text
Pressure above bubble point:
Oil remains single phase.
No free gas exists in the reservoir.
```

As pressure declines toward bubble point:

- Oil expands.
- \(B_o\) generally increases.
- Viscosity may reduce slightly.
- No free gas has evolved yet.

At bubble point:

```text
First gas bubble evolves from oil.
```

Below bubble point:

- Free gas appears.
- Solution gas–oil ratio, \(R_s\), decreases.
- Oil shrinks as gas leaves solution.
- \(B_o\) often decreases after reaching its maximum near bubble point.
- Two-phase flow can reduce oil relative permeability.
- Production behavior becomes more complex.

## 4. PVT experiments and field use

### Why representative PVT samples matter

A PVT report is only reliable if the fluid sample represents the reservoir fluid. Bad sampling can produce incorrect bubble point, dew point, composition, formation volume factor, gas–oil ratio, density, and viscosity.

Common sampling methods include:

| Method | Description |
|---|---|
| Bottomhole sample | Sample collected downhole near reservoir conditions |
| Separator-fluid sample | Oil and gas samples taken at surface separator conditions |
| Recombined sample | Separator oil and gas recombined in the laboratory to represent reservoir fluid |
| Surface stock-tank sample | Surface liquid sample; often insufficient alone for full reservoir-fluid characterization |

SPE notes that reservoir-fluid study is based on the behavior of vapor and liquid as a function of pressure, volume, temperature, and composition, and that bottomhole samples or recombined surface samples are common PVT data sources.[1]

### Main PVT laboratory tests

| Test | Purpose |
|---|---|
| Flash liberation | Simulates a single pressure reduction and phase separation |
| Differential liberation | Simulates successive pressure reductions with evolved gas removed each step |
| Constant composition expansion, CCE | Measures fluid expansion while composition remains constant |
| Constant volume depletion, CVD | Commonly used for gas-condensate fluid behavior |
| Separator test | Studies how separator stages affect oil and gas properties |
| Viscosity test | Measures oil, gas, or condensate viscosity versus pressure and temperature |
| Swelling test | Evaluates effect of injected gas or CO₂ on reservoir fluid |
| Slim-tube test | Used in miscible-gas-injection studies |

### Differential liberation

Differential liberation is important for oil PVT analysis.

Basic process:

1. Start with reservoir oil at high pressure.
2. Reduce pressure in steps.
3. At each step, allow gas to evolve.
4. Remove the evolved gas.
5. Measure remaining oil volume, gas volume, and composition.

It helps determine:

- Bubble-point pressure.
- \(R_s\).
- \(B_o\).
- Oil density.
- Oil viscosity.
- Gas composition and gas properties.

### Constant-volume depletion

CVD is important for gas-condensate systems.

Basic process:

1. Start with a gas-condensate sample above the dew point.
2. Reduce pressure.
3. Allow condensate to form.
4. Remove a portion of gas while maintaining constant cell volume.
5. Measure liquid dropout, gas composition, and phase behavior.

CVD helps engineers predict:

- Condensate dropout in the reservoir.
- Gas composition changes during depletion.
- Reservoir-gas recovery.
- Risk of near-wellbore condensate banking.

### PVT data in reservoir engineering

PVT data is used to calculate:

- Original oil in place, OOIP.
- Original gas in place, OGIP.
- Recovery factor.
- Material balance.
- Reservoir simulation input.
- Well deliverability.
- Nodal analysis.
- Separator design.
- Pipeline behavior.
- Compression requirements.
- CO₂ injection and EOR design.

SPE’s PVT training identifies well testing, in-place volumes, material balance, black-oil and gas correlations, \(B_o\), \(R_s\), bubble-point pressure, gas gravity, \(Z\)-factor, EOS modelling, PVT experiments, viscosity, and PVT-report quality control as core topics.[8]

## 5. Interview answers and practice

### Question: What is PVT?

> PVT means pressure, volume, and temperature. In petroleum engineering, PVT describes how reservoir fluids behave as pressure and temperature change from reservoir conditions to surface conditions. PVT data includes fluid composition, bubble point, dew point, formation volume factors, solution gas–oil ratio, density, viscosity, and gas compressibility factor. It is required for reservoir calculations, reserves estimation, simulation, well performance, and facilities design.

### Question: What is the difference between bubble point and dew point?

> Bubble point is the pressure and temperature at which the first bubble of gas comes out of solution from oil. Dew point is the pressure and temperature at which the first drop of liquid condensate forms from gas. Bubble point is mainly associated with oil systems, while dew point is mainly associated with gas-condensate systems.

### Question: What is \(B_o\)?

> Oil formation volume factor, \(B_o\), is the ratio of oil volume at reservoir conditions to oil volume at stock-tank conditions. It shows how much reservoir oil volume corresponds to one stock-tank barrel of oil. Its usual units are reservoir barrels per stock-tank barrel.

### Question: Why does oil volume change from reservoir to surface?

> Reservoir oil is at high pressure and temperature and may contain dissolved gas. As it flows to surface, pressure and temperature decrease, dissolved gas evolves, and the fluid changes phase and volume. Therefore, one reservoir barrel of oil does not equal one stock-tank barrel.

### Question: What is the gas compressibility factor?

> The gas compressibility factor, \(Z\), corrects the ideal-gas law for real-gas behavior. It is defined as actual gas volume divided by ideal-gas volume at the same pressure and temperature. A value of one represents ideal-gas behavior, while values different from one indicate real-gas effects.

### Question: What is retrograde condensation?

> Retrograde condensation occurs in a gas-condensate reservoir when pressure drops below the dew point and liquid condensate forms from the gas inside the reservoir. The liquid can accumulate near the wellbore, reduce gas relative permeability, and decrease well productivity.

### Practice questions

1. Convert \(80^\circ C\) to °F and K.  
2. A gas occupies 5 m³ at 200 bar. At constant temperature, what volume will it occupy at 100 bar if ideal-gas behavior is assumed?  
3. A reservoir oil has \(B_o = 1.32 \text{ rb/STB}\). What reservoir-oil volume corresponds to 2,000 STB?  
4. Explain why gas requires a \(Z\)-factor correction at high reservoir pressure.  
5. Is an oil reservoir above bubble point saturated or undersaturated?  
6. What PVT experiment is commonly used to study condensate dropout in a gas-condensate reservoir?  

### Practice answers

**1. Temperature conversion**

\[
^\circ F = \frac{9}{5}(80) + 32
\]

\[
\boxed{80^\circ C = 176^\circ F}
\]

\[
K = 80 + 273.15
\]

\[
\boxed{80^\circ C = 353.15 K}
\]

**2. Ideal-gas expansion**

\[
P_1V_1 = P_2V_2
\]

\[
200 \times 5 = 100 \times V_2
\]

\[
\boxed{V_2 = 10 \text{ m}^3}
\]

**3. Reservoir-oil volume**

\[
V_{\text{reservoir}} = B_o \times V_{\text{STB}}
\]

\[
V_{\text{reservoir}} = 1.32 \times 2{,}000
\]

\[
\boxed{V_{\text{reservoir}} = 2{,}640 \text{ rb}}
\]

**4. Why use \(Z\)?**

> At high pressure and certain temperatures, natural-gas molecules do not behave as ideal particles because intermolecular attraction and repulsion become significant. The \(Z\)-factor corrects the ideal-gas equation so that calculated volume and density better match real-gas behavior.

**5. Oil above bubble point**

> The oil is **undersaturated** because no free gas has evolved from the oil yet.

**6. Gas-condensate PVT test**

> Constant-volume depletion, or **CVD**, is commonly used to study condensate dropout and compositional changes in gas-condensate systems.

The next lesson is **Foundation Lesson 4: Petroleum geology and the petroleum system**—source rock, kerogen, maturation, migration, reservoir rock, seal, traps, porosity, permeability, and how hydrocarbons accumulate underground.
