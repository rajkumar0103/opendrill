# Foundation Lesson 8  
## Drilling fluids and drilling hydraulics

Drilling fluids (drilling mud) and drilling hydraulics are the two most important operational levers a drilling team has to:
- Control formation pressure safely.
- Clean the hole efficiently.
- Maintain wellbore stability.
- Protect the reservoir.
- Optimize ROP and bit/BHA life.

IADC describes drilling fluids as providing primary well control by hydrostatic pressure plus any imposed surface/annular pressure, and as the medium that circulates cuttings from beneath the bit to surface. Their principal functions include pressure control, cuttings removal, wellbore stability, hydraulic-energy transmission, cooling/lubrication, formation evaluation support, filter-cake formation, and suspension of solids when pumps are off.[1][2]

We will study this in two tightly connected parts:
- **Part 8A — Drilling fluids:** functions, properties, systems, additives, testing, hole cleaning, and common mud-related problems.
- **Part 8B — Drilling hydraulics:** circulation system, pressure losses, bit hydraulics, ECD, hole-cleaning hydraulics, and optimization.

***

## Part 8A — Drilling fluids

### 1. Main functions of drilling fluid

You should be able to recite these clearly in an interview.

| Function | Why it matters |
|---|---|
| Primary well control | Hydrostatic pressure controls formation pressure and prevents influx. |
| Cuttings transport | Removes drilled rock from the bit and annulus to surface. |
| Wellbore stability | Supports the hole mechanically and chemically; prevents collapse and sloughing. |
| Hydraulic energy transmission | Delivers power to the bit, mud motor, and downhole tools. |
| Cooling and lubrication | Reduces heat and friction on bit, BHA, and drillstring. |
| Formation evaluation | Carries cuttings and gas to surface for geology and mud logging. |
| Filter cake | Forms a thin, low-permeability cake on permeable formations to limit fluid invasion. |
| Suspension | Keeps cuttings and weighting material suspended when pumps stop. |
| Reservoir protection | Minimizes formation damage to preserve productivity. |
| Corrosion/H₂S control | Inhibits corrosion and scavenges harmful gases where required. |

IADC lists these functions explicitly and emphasizes that pressure control, cuttings circulation, and wellbore stability are the three core roles.[1]

***

### 2. Key mud properties and what they control

| Property | What it measures | Operational impact |
|---|---|---|
| Mud weight (density) | Mass per unit volume (ppg, SG, kg/m³, lb/ft³) | Hydrostatic pressure, well control, ECD, fracture risk |
| Rheology (PV, YP, gels) | Flow behavior and internal resistance | Hole cleaning, suspension, ECD, surge/swab, equivalent viscosity |
| Fluid loss (filtration) | Volume of filtrate lost to formation under test conditions | Filter-cake quality, wellbore stability, differential sticking risk |
| Solids content | Percentage and type of solids (low-gravity vs high-gravity) | Rheology, ROP, ECD, stuck-pipe risk, equipment wear |
| Sand content | Abrasive sand-sized solids percentage | Erosion of pumps, bits, tools, and surface equipment |
| pH and alkalinity | Chemical environment of water-based muds | Additive performance, corrosion control, shale inhibition |
| Salinity / chlorides | Dissolved salts in water phase | Shale inhibition, corrosion, flocculation, compatibility |
| Oil/water ratio (for OBM/SBM) | Relative volumes of oil and water in emulsion | Stability, rheology, shale inhibition, environmental handling |
| H₂S and oxygen scavengers | Chemical treatment level | Safety, corrosion control, material integrity |

Routine field tests normally include mud weight, viscosity/rheology, gel strengths, fluid loss, sand content, solids/oil/water content, and key chemical properties.[1]

***

### 3. Mud weight and pressure control

Mud weight creates hydrostatic pressure:

\[
P_h = 0.052 \times MW \times TVD
\]

Where:

- \(P_h\) = hydrostatic pressure, psi.
- \(MW\) = mud weight, ppg.
- \(TVD\) = true vertical depth, ft.
- \(0.052\) = conversion constant.

Primary well control is maintained when:

\[
\text{Pore pressure} < \text{Bottomhole pressure (hydrostatic + any imposed)} < \text{Fracture pressure}
\]

If bottomhole pressure falls below pore pressure, an influx may occur. If it exceeds fracture pressure, losses or formation breakdown may occur.

***

### 4. Rheology: PV, YP, gels, and flow models

Drilling mud is generally non-Newtonian. The most common field model is **Bingham plastic**:

\[
\tau = \tau_y + \mu_p \dot{\gamma}
\]

Where:

- \(\tau\) = shear stress.
- \(\tau_y\) = yield stress (yield point).
- \(\mu_p\) = plastic viscosity.
- \(\dot{\gamma}\) = shear rate.

A Bingham plastic fluid requires a minimum shear stress before it flows; after that, shear stress and shear rate have an approximately linear relationship.[3][4][5]

#### Plastic viscosity (PV)

PV mainly reflects mechanical friction inside the mud:

- Solids concentration and size.
- Base-fluid viscosity.
- Particle interactions.

High PV can increase pump pressure and ECD and may indicate excessive solids.

#### Yield point (YP)

YP reflects attractive forces between particles and is linked to:

- Cuttings-carrying capacity.
- Hole cleaning.
- Suspension of barite and cuttings.
- ECD and surge/swab behavior.

A higher YP can improve transport but may raise ECD and surge/swab pressures.

#### Gel strengths

Gel strengths (10-second, 10-minute) indicate the mud’s ability to suspend solids when static.

- Too low: barite sag, cuttings settling.
- Too high: high break-circulation pressure, swab risk, possible formation breakdown when restarting pumps.

#### Field rheology calculation (from viscometer)

Typical direct-indicating viscometer readings:

\[
\theta_{600},\ \theta_{300}
\]

Then:

\[
PV = \theta_{600} - \theta_{300}
\]

\[
YP = \theta_{300} - PV
\]

\[
AV = \frac{\theta_{600}}{2}
\]

Example: \(\theta_{600} = 50\), \(\theta_{300} = 30\).

\[
PV = 20\ \text{cP},\quad YP = 10\ \text{lb/100 ft}^2,\quad AV = 25\ \text{cP}
\]

***

### 5. Fluid loss and filter cake

Fluid loss (filtration) is the volume of liquid that invades a permeable formation under test conditions. The remaining solids form a **filter cake** (mud cake).[1]

Desired filter cake:

- Thin.
- Tough.
- Low permeability.
- Flexible enough to avoid cracking.

Good filtration control reduces:

- Formation damage.
- Differential sticking risk.
- Wellbore instability from excessive invasion.
- Lost circulation in some cases.

***

### 6. Solids control and surface equipment

Solids-control equipment removes drilled cuttings and controls mud properties.

Typical flow path:

```text
Flowline
   ↓
Shale shakers (primary cuttings removal)
   ↓
Desander (sand-sized solids)
   ↓
Desilter (finer solids)
   ↓
Mud cleaner (hydrocyclones + shaker screen)
   ↓
Centrifuge (very fine solids, barite recovery)
   ↓
Mud tanks (conditioned mud)
   ↓
Mud pumps
```

IADC’s mud-equipment handbook emphasizes solid-size distribution, cut-points, and cuttings removal as central to maintaining rheology, density, and hole-cleaning performance.[6]

Good solids control:

- Reduces PV and ECD.
- Improves ROP.
- Reduces stuck-pipe risk.
- Lowends chemical treatment needs.
- Reduces equipment wear.

***

### 7. Drilling-fluid systems

| System | Base fluid | Typical use |
|---|---|---|
| Water-based mud, WBM | Water (fresh, brine, seawater) | Most common; environmentally simpler; many shale challenges managed with inhibitors |
| Oil-based mud, OBM | Oil (diesel, synthetic base) | High inhibition, lubricity, temperature stability; more complex handling |
| Synthetic-based mud, SBM | Synthetic oil | Similar benefits to OBM with improved environmental profile in some regions |
| Air/foam/gas drilling | Gas or aerated fluid | Used in specific underbalanced or low-pressure applications |

Additives include weighting materials (barite, hematite), viscosifiers (bentonite, polymers), filtration-control agents, pH/alkalinity control, thinners/deflocculants, surfactants/emulsifiers, shale inhibitors, corrosion inhibitors, H₂S scavengers, lubricants, and lost-circulation materials (LCM).[1]

***

### 8. Hole cleaning and cuttings transport

Cuttings must be lifted from the bit to surface.

Main factors:

- Annular velocity (AV).
- Mud rheology (YP, gels, effective viscosity).
- Flow rate.
- Hole angle (vertical vs high-angle/horizontal).
- Drillstring rotation.
- Cuttings size and shape.
- Mud density and buoyancy.
- Wellbore geometry (casing vs open hole, enlargements).

In high-angle and horizontal wells, gravity causes cuttings to settle on the low side, forming **cuttings beds**. IADC drilling-practices material highlights cuttings-bed dynamics, pack-offs, and resulting drag as major hole-cleaning issues in directional wells.[7]

Signs of poor hole cleaning:

- Increasing torque and drag.
- Rising SPP at constant flow.
- Decreasing ROP.
- Erratic returns.
- Difficulty tripping.
- Higher ECD than expected.

Mitigation:

- Adequate flow rate and AV.
- Appropriate rheology (YP/gels).
- Regular conditioning (circulation, reaming, wiper trips).
- Controlled ROP.
- Drillstring rotation and reciprocation.
- Use of sweeps (high-viscosity or high-density pills) where approved.

***

### 9. Common mud-related problems

| Problem | Mechanism | Typical indicators | Prevention focus |
|---|---|---|---|
| Differential sticking | Pressure differential presses pipe into mudcake across permeable zone | Pipe stuck while static, circulation may be possible | Minimize stationary time, optimize filter cake, appropriate MW, keep pipe moving |
| Lost circulation | Mud enters formation via fractures, vugs, or induced breakdown | Pit loss, reduced returns, SPP drop | Respect fracture gradient/ECD, use LCM, manage surge/swab, proper MW |
| Shale instability | Chemical/mechanical interaction causes sloughing | Cavings, tight hole, increased drag, pack-off risk | Correct inhibition (salinity, polymers), appropriate MW, limit exposure |
| Barite sag | Weighting material settles in low-shear zones | MW variation, potential well-control risk | Adequate gels/rheology, avoid long static periods, proper mixing |
| Gas-cut mud | Gas enters mud column | Reduced MW at surface, possible pit gain | Monitor flow/pits, degassers, follow well-control procedure if influx suspected |
| Contamination (cement, salt, CO₂, H₂S) | Chemical interaction changes mud properties | Rheology shifts, gel issues, corrosion risk | Pre-planned treatments, scavengers, compatibility checks |

***

## Part 8B — Drilling hydraulics

Drilling hydraulics is the engineering of the circulating system to deliver the right flow, pressure, and cleaning while staying within the pressure window and equipment limits. IADC’s hydraulics chapter covers density, viscosity, yield point, rheology models, flow rate, fluid velocity, pump output, annular velocity, and bottomhole pressure management.[8]

### 1. Circulating system and pressure path

```text
Mud tanks
   ↓
Mud pumps
   ↓
Standpipe
   ↓
Rotary hose
   ↓
Top drive / swivel
   ↓
Drill pipe (internal)
   ↓
BHA (internal)
   ↓
Bit nozzles
   ↓
Annulus (upflow)
   ↓
Flowline
   ↓
Solids-control equipment
   ↓
Mud tanks
```

Total standpipe pressure is approximately:

\[
SPP \approx
\Delta P_{\text{surface}} +
\Delta P_{\text{pipe}} +
\Delta P_{\text{BHA}} +
\Delta P_{\text{bit}} +
\Delta P_{\text{ann}}
\]

Where each term is the pressure loss in that section.

***

### 2. Flow rate, annular velocity, and hole cleaning

Flow rate (\(Q\)) and annular velocity (\(AV\)) are central to hole cleaning.

**Annular velocity (oilfield):**

\[
AV = \frac{24.5 \times Q}{D_h^2 - D_p^2}
\]

Where:

- \(AV\) = ft/min.
- \(Q\) = gpm.
- \(D_h\) = hole diameter, in.
- \(D_p\) = pipe/tool OD, in.

Higher AV improves cuttings transport but increases ECD and surge/swab. Inside larger annuli (e.g., casing), AV drops for the same flow rate, which can reduce cleaning efficiency.

***

### 3. Bit hydraulics: nozzle area, pressure drop, HHP, HSI

Bit nozzles convert hydraulic energy into jet action to clean the bit and bottomhole.

**Nozzle area:**

For \(n\) nozzles of diameter \(d\) (in inches):

\[
A_t = n \times \frac{\pi d^2}{4}
\]

**Bit pressure drop (simplified field form):**

\[
\Delta P_{\text{bit}} = \frac{\rho Q^2}{C \, A_t^2}
\]

Where:

- \(\rho\) = mud density (often in ppg).
- \(Q\) = flow rate, gpm.
- \(A_t\) = total nozzle area, in².
- \(C\) = constant depending on units (commonly around 10,800–12,000 in field formulas).

**Bit hydraulic horsepower:**

\[
HHP = \frac{\Delta P_{\text{bit}} \times Q}{1714}
\]

**Hydraulic horsepower per square inch:**

\[
HSI = \frac{HHP}{A_{\text{bit}}}
\]

Where \(A_{\text{bit}} = \pi D_{\text{bit}}^2 / 4\).

Higher HSI means more concentrated cleaning energy at the bit, but excessive values can increase erosion or vibration risk.

***

### 4. ECD and pressure-window management

ECD expresses the effective mud density while circulating:

\[
ECD = MW + \frac{\Delta P_{\text{ann}}}{0.052 \times TVD}
\]

Where \(\Delta P_{\text{ann}}\) is the annular friction pressure loss.

In narrow pore-pressure/fracture-gradient windows:

- Static MW may be safe.
- Circulating ECD may approach or exceed fracture pressure.
- Flow rate, rheology, and tripping speed must be managed carefully.

***

### 5. Surge and swab pressures

When pipe moves:

- **Surge** (running in hole) increases bottomhole pressure.
- **Swab** (pulling out) decreases bottomhole pressure.

Magnitude depends on:

- Pipe speed.
- Annular clearance.
- Mud rheology.
- Well geometry.

Excessive swab can cause influx. Excessive surge can induce losses.

***

### 6. Hydraulics optimization goals

Typical objectives:

- Clean the hole effectively at planned ROP.
- Keep ECD within the pressure window.
- Provide adequate bit cleaning (HHP/HSI) without excessive vibration/erosion.
- Maintain acceptable SPP within pump and equipment limits.
- Support motor/RSS performance if used.
- Minimize formation damage.

Optimization is always a compromise between cleaning, pressure limits, ROP, and equipment constraints.

***

## Interview-ready explanations

### “What are the main functions of drilling mud?”

> Drilling fluid provides primary well control through hydrostatic pressure, transports cuttings from the bit to surface, maintains wellbore stability mechanically and chemically, transmits hydraulic energy to the bit and downhole tools, cools and lubricates the drillstring and bit, forms a thin low-permeability filter cake, suspends solids when pumps are off, and supports formation evaluation by carrying cuttings and gas to surface.

### “Explain PV and YP and why they matter.”

> Plastic viscosity reflects the mechanical friction inside the mud, mainly from solids and base-fluid viscosity; it affects pump pressure and ECD. Yield point reflects the attractive forces between particles and influences cuttings transport, suspension, and hole cleaning. High PV can increase ECD and indicate excessive solids, while appropriate YP helps carry cuttings but too high YP can raise ECD and surge/swab pressures.

### “What is ECD and why is it important?”

> Equivalent circulating density is the effective mud density while circulating, calculated as static mud weight plus annular friction pressure expressed in ppg. It is important because bottomhole pressure while circulating is higher than static hydrostatic; in narrow pressure windows, ECD can approach fracture pressure and cause losses even when static mud weight is safe.

### “How do you improve hole cleaning in a horizontal well?”

> Ensure adequate flow rate and annular velocity, maintain appropriate rheology with sufficient yield point and gel strengths, control ROP to match cleaning capacity, use drillstring rotation and reciprocation, perform regular conditioning such as circulating and wiper trips, and monitor torque, drag, and returns. In some cases, high-viscosity or high-density sweeps are used under approved procedures.

***

## Quick practice questions

1. List five main functions of drilling fluid.  
2. What does a high plastic viscosity often indicate?  
3. Why can ECD be higher than static mud weight?  
4. Name two signs of poor hole cleaning.  
5. What is the main purpose of shale shakers, desanders, and desilters?  

### Short answers

1. Pressure control, cuttings transport, wellbore stability, hydraulic energy transmission, cooling/lubrication, filter cake, suspension, formation evaluation, reservoir protection, corrosion/H₂S control.  
2. High solids loading, high base-fluid viscosity, or poor solids control; it increases pump pressure and ECD.  
3. Because annular friction pressure while circulating adds to hydrostatic pressure, increasing the effective bottomhole pressure.  
4. Increasing torque and drag, rising SPP at constant flow, decreasing ROP, erratic returns, difficulty tripping.  
5. To remove drilled cuttings and control solids content: shakers remove coarse cuttings, desanders remove sand-sized solids, desilters remove finer solids.

***
