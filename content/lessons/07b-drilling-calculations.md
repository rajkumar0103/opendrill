# Foundation Lesson 7B — Drilling calculations and hydraulics

You are right: drilling calculations and hydraulics are central to rig-site work and interviews. We will now add a focused **Lesson 7X: Drilling calculations and hydraulics**, followed by **Lesson 7Y: Drillstring mechanics, BHA, and stuck-pipe prevention**, and **Lesson 7Z: Rig operations sequence and data interpretation**.

I will keep everything practical, formula-based, and interview-ready. You can use these as a study checklist and practice sheet.

***

# Lesson 7X — Drilling calculations and hydraulics

All formulas below are standard field-unit relationships used in drilling operations and well-control training. Always use the constants and units your company or training provider specifies.

## 1. Hydrostatic pressure

Hydrostatic pressure is the pressure exerted by a static column of fluid.

**Oilfield units:**

\[
P_h = 0.052 \times MW \times TVD
\]

Where:

- \(P_h\) = hydrostatic pressure, psi.
- \(MW\) = mud weight, ppg.
- \(TVD\) = true vertical depth, ft.
- \(0.052\) = conversion constant.

**Metric form:**

\[
P_h (\text{kPa}) = 9.81 \times \rho (\text{kg/m}^3) \times TVD (\text{m}) \times 10^{-3}
\]

or using specific gravity:

\[
P_h (\text{kPa}) \approx 9.81 \times SG \times TVD (\text{m})
\]

***

## 2. Pressure gradient

Pressure gradient is pressure increase per unit vertical depth.

**Oilfield:**

\[
\text{Gradient} = 0.052 \times MW
\]

Units: psi/ft.

**Metric:**

\[
\text{Gradient} \approx 0.00981 \times SG
\]

Units: MPa/m or kPa/m depending on scaling.

***

## 3. Equivalent mud weight (EMW)

EMW expresses a given pressure as an equivalent mud weight.

\[
EMW = \frac{P}{0.052 \times TVD}
\]

Where:

- \(P\) = pressure, psi.
- \(TVD\) = ft.
- \(EMW\) = ppg.

Used to compare formation pressure, fracture pressure, or bottomhole pressure in mud-weight terms.

***

## 4. Equivalent circulating density (ECD)

ECD includes static mud weight plus annular friction pressure while circulating.

\[
ECD = MW + \frac{\Delta P_{\text{ann}}}{0.052 \times TVD}
\]

Where:

- \(ECD\) = ppg.
- \(MW\) = static mud weight, ppg.
- \(\Delta P_{\text{ann}}\) = annular friction pressure loss, psi.
- \(TVD\) = ft.

ECD is critical in narrow pressure windows.

***

## 5. Annular velocity (AV)

Annular velocity is the average upward velocity of fluid in the annulus.

**Oilfield:**

\[
AV = \frac{24.5 \times Q}{D_h^2 - D_p^2}
\]

Where:

- \(AV\) = ft/min.
- \(Q\) = flow rate, gpm.
- \(D_h\) = hole diameter, in.
- \(D_p\) = pipe or tool OD, in.

**Metric (approximate):**

\[
AV (\text{m/min}) = \frac{Q (\text{m}^3/\text{min}) \times 10^3}{\pi (D_h^2 - D_p^2)/4}
\]

with diameters in meters.

Higher AV improves hole cleaning but increases ECD and surge/swab.

***

## 6. Pump output

Pump output is the volume pumped per stroke.

For a triplex pump:

\[
Q_{\text{per stroke}} = \frac{\pi}{4} \times d^2 \times L \times \text{efficiency}
\]

Where:

- \(d\) = liner diameter.
- \(L\) = stroke length.
- Efficiency accounts for volumetric losses.

In practice, you often use the pump’s published output table:

\[
Q = \text{output per stroke} \times \text{strokes per minute}
\]

Units: bbl/min or gpm.

***

## 7. Flow rate

Flow rate is the volume of mud pumped per unit time.

Common units:

- gpm (gallons per minute).
- bbl/min.
- m³/min.

Flow rate controls:

- Hole cleaning.
- Motor performance.
- Bit hydraulics.
- ECD.
- Cuttings transport.

***

## 8. Bit hydraulic horsepower (HHP)

Bit hydraulic horsepower is the power delivered to the bit by the mud.

\[
HHP = \frac{P \times Q}{1714}
\]

Where:

- \(HHP\) = hydraulic horsepower.
- \(P\) = pressure drop across bit, psi.
- \(Q\) = flow rate, gpm.
- \(1714\) = conversion constant.

Bit HHP is used to optimize cleaning and cutter cooling.

***

## 9. Hydraulic horsepower per square inch (HSI)

HSI normalizes bit hydraulic power to bit area.

\[
HSI = \frac{HHP}{A_{\text{bit}}}
\]

Where:

- \(A_{\text{bit}}\) = bit area, in².

\[
A_{\text{bit}} = \frac{\pi D^2}{4}
\]

with \(D\) in inches.

HSI helps compare cleaning intensity across different bit sizes.

***

## 10. Pressure losses in the circulating system

Total standpipe pressure is approximately the sum of losses:

\[
SPP \approx
\Delta P_{\text{surface}} +
\Delta P_{\text{pipe}} +
\Delta P_{\text{BHA}} +
\Delta P_{\text{bit}} +
\Delta P_{\text{ann}}
\]

Where:

- Surface losses: standpipe, hose, top drive.
- Pipe losses: inside drill pipe.
- BHA losses: inside collars, tools.
- Bit losses: across nozzles.
- Annular losses: up the annulus.

These are estimated using hydraulics models, charts, or software.

***

## 11. Surge and swab pressures

When pipe moves in the hole, it creates additional pressure effects.

- **Surge:** pressure increase when running pipe into hole.
- **Swab:** pressure decrease when pulling pipe out.

Approximate influence:

\[
\Delta P_{\text{surge/swab}} \propto
\text{pipe speed},\ 
\text{annular clearance},\ 
\text{mud rheology},\ 
\text{well geometry}
\]

Excessive swab can reduce bottomhole pressure and cause influx. Excessive surge can fracture weak formations.

***

## 12. Buoyancy factor

Drillstring weight in mud is reduced by buoyancy.

\[
BF = 1 - \frac{MW}{65.5}
\]

Where:

- \(BF\) = buoyancy factor (dimensionless).
- \(MW\) = mud weight, ppg.
- \(65.5\) = density of steel in ppg (approximate reference).

Apparent string weight in mud:

\[
W_{\text{mud}} = W_{\text{air}} \times BF
\]

***

## 13. Hook load and drillstring weight

Hook load is the measured load at the hook while moving pipe.

In a vertical well, ignoring friction:

\[
\text{Hook load} \approx
\sum (L_i \times w_i) \times BF
\]

Where:

- \(L_i\) = length of component \(i\).
- \(w_i\) = weight per foot of component \(i\) in air.
- \(BF\) = buoyancy factor.

In deviated wells, torque, drag, doglegs, and friction change hookload.

***

## 14. Ton-miles basics

Ton-miles measure mechanical work done by the hoisting system. They are used to estimate drilling-line wear and schedule line slips/cuts.

A simplified concept:

\[
\text{Ton-miles} \propto
\text{load} \times \text{distance}
\]

In practice, ton-mile calculations follow API or company formulas that consider:

- Round-trip ton-miles.
- Drilling ton-miles.
- Casing ton-miles.
- Coring ton-miles.
- Short-trip ton-miles.

You do not need to derive these for an interview; you need to know:

> Ton-miles track cumulative hoisting work and are used to manage drilling-line life and schedule line maintenance.

***

## 15. Torque and drag fundamentals

Torque and drag models estimate the force needed to rotate and move the drillstring.

Conceptually:

- **Torque** is affected by:
  - Well trajectory.
  - Friction factor.
  - String weight.
  - Doglegs.
  - Hole condition.
  - Mud properties.
  - BHA design.

- **Drag** is affected by:
  - Friction.
  - Inclination.
  - Cuttings beds.
  - Keyseats.
  - Tight hole.
  - Wellbore instability.

Field use:

- Compare actual torque/drag with model.
- Investigate deviations.
- Adjust parameters, hole cleaning, or trajectory.
- Identify potential stuck-pipe risk early.

***

## 16. ROP, WOB, RPM

- **ROP:**

\[
ROP = \frac{\text{Depth drilled}}{\text{Time}}
\]

Units: m/h or ft/h.

- **WOB:** axial force on bit.
- **RPM:** rotational speed.

General relationships (not exact):

- Higher WOB → higher ROP, up to a limit.
- Higher RPM → higher ROP, up to a limit.
- Excessive WOB/RPM → vibration, bit damage, poor steering.

Optimization balances ROP, bit life, hole quality, and tool limits.

***

## 17. Mechanical Specific Energy (MSE)

MSE estimates energy required to drill a unit volume of rock.

**Simplified form:**

\[
MSE =
\frac{WOB}{A_{\text{bit}}} +
\frac{120 \pi \times RPM \times T}{A_{\text{bit}} \times ROP}
\]

Where:

- \(WOB\) in lbf.
- \(T\) = torque, ft-lbf.
- \(ROP\) in ft/h.
- \(A_{\text{bit}}\) = bit area, in².
- Constants adjust units.

Interpretation:

- Lower MSE → more efficient drilling.
- Higher MSE → inefficient drilling, possible dysfunction, bit wear, poor cleaning, or unsuitable parameters.

MSE is used to:

- Optimize WOB/RPM.
- Detect dysfunctions.
- Compare bit/BHA performance.
- Identify formation changes.

***

## Interview-ready calculation examples

### Example 1: Hydrostatic pressure

Mud weight: 12.0 ppg. TVD: 10,000 ft.

\[
P_h = 0.052 \times 12.0 \times 10{,}000
\]

\[
P_h = 6{,}240 \text{ psi}
\]

### Example 2: Pressure gradient

MW = 11.0 ppg.

\[
\text{Gradient} = 0.052 \times 11.0
\]

\[
\text{Gradient} = 0.572 \text{ psi/ft}
\]

### Example 3: ECD

MW = 11.5 ppg. Annular friction = 400 psi. TVD = 8,000 ft.

\[
ECD = 11.5 + \frac{400}{0.052 \times 8{,}000}
\]

\[
ECD = 11.5 + 0.96 \approx 12.46 \text{ ppg}
\]

### Example 4: Annular velocity

Flow rate \(Q = 500\) gpm. Hole \(D_h = 8.5\) in. Pipe \(D_p = 5.0\) in.

\[
AV = \frac{24.5 \times 500}{8.5^2 - 5.0^2}
\]

\[
AV = \frac{12{,}250}{72.25 - 25}
\]

\[
AV = \frac{12{,}250}{47.25} \approx 259 \text{ ft/min}
\]

### Example 5: Buoyancy factor and string weight

MW = 12.0 ppg. String weight in air = 200,000 lbf.

\[
BF = 1 - \frac{12.0}{65.5}
\]

\[
BF = 1 - 0.183 = 0.817
\]

\[
W_{\text{mud}} = 200{,}000 \times 0.817 \approx 163{,}400 \text{ lbf}
\]

***

## How to talk about these in an interview

Use simple, structured answers:

> “Hydrostatic pressure is mud weight times depth times a constant. It provides primary well control. ECD adds annular friction to that. Annular velocity depends on flow rate and annular area; it controls hole cleaning. Bit hydraulic horsepower and HSI describe how much hydraulic energy reaches the bit and how concentrated it is. Torque and drag models help us understand friction and hole condition. MSE tells us how efficiently we are drilling; high MSE suggests dysfunction or poor parameters.”

That shows you understand purpose, not only formulas.

***

# Lesson 7Y — Drillstring mechanics, BHA, and stuck-pipe prevention

## 1. Drillstring components and load path

From surface to bit:

```text
Top drive
   ↓
Drill pipe
   ↓
Heavy-weight drill pipe (HWDP)
   ↓
Drill collars
   ↓
BHA tools (stabilizers, jars, MWD/LWD, motor/RSS, reamers)
   ↓
Bit
```

Functions:

- Transmit torque and WOB.
- Transmit mud flow.
- Support tensile and compressive loads.
- Provide directional control.
- House measurement tools.
- Maintain hole gauge.

***

## 2. Tensile strength, compression, neutral point, buckling

- **Tensile strength:** maximum axial pulling load the pipe can sustain without failure.
- **Compression:** axial pushing load; drill pipe is not designed for long compression sections.
- **Neutral point:** depth along the string where axial load changes from tension to compression.
- **Buckling:** occurs when compressive load exceeds critical limit; can cause helical or sinusoidal deformation.

Design goal:

- Keep most of the drill pipe in tension.
- Place compression mainly in drill collars.
- Avoid excessive compression in pipe.

***

## 3. Torque, drag, fatigue, connections

- **Torque capacity:** must exceed expected drilling and reaming torque.
- **Drag:** affects tripping, connection, and hole-cleaning behavior.
- **Fatigue:** repeated bending and rotation can cause cracks, especially in doglegs or high-vibration environments.
- **Make-up torque:** correct connection torque is critical to avoid leaks, galling, or thread failure.
- **API connections:** standardized thread forms (e.g., NC, FH, IF, etc.) with defined torque and inspection criteria.

***

## 4. BHA types

| BHA type | Typical use |
|---|---|
| Slick BHA | No stabilizers; flexible; used in some soft formations or specific directional strategies |
| Pendulum BHA | Designed to reduce inclination; uses stabilizer placement to create pendulum effect |
| Packed BHA | Multiple stabilizers; holds angle; maintains gauge; reduces dogleg severity |
| Motor BHA | Includes mud motor for sliding/rotating directional drilling |
| Rotary steerable BHA | RSS provides continuous rotation with directional control |

Stabilizer placement controls:

- Build/drop/hold tendency.
- Gauge maintenance.
- Vibration behavior.
- Hole quality.

***

## 5. Jars, shock subs, reamers

- **Jars:** deliver impact to free stuck pipe (mechanical or hydraulic).
- **Shock subs / vibrational dampeners:** reduce axial/torsional vibration.
- **Reamers / hole openers:** maintain or enlarge hole gauge.

Placement is critical for effectiveness and to avoid damaging other tools.

***

## 6. Stuck pipe: types, signs, prevention

### Differential sticking

Mechanism:

- Pipe is stationary against permeable formation.
- Mudcake forms.
- Pressure differential presses pipe into filter cake.

Indicators:

- Pipe stuck while stationary.
- Circulation may still be possible.
- Often across sand or permeable zone.

Prevention:

- Minimize stationary time in permeable zones.
- Optimize mud properties and filter cake.
- Keep pipe moving when safe.
- Use appropriate mud weight.

### Mechanical sticking

Causes:

- Cuttings pack-off.
- Bridging.
- Keyseat.
- Tight hole.
- Swelling shale.
- Wellbore collapse.
- Junk.

Indicators:

- Increased torque/drag.
- Difficulty moving pipe.
- Possible circulation restrictions.
- Abnormal SPP.

### Prevention strategies

- Good hole cleaning.
- Appropriate mud weight and rheology.
- Controlled tripping speeds.
- Avoid excessive stationary time in risky intervals.
- Monitor torque/drag trends.
- Ream tight spots carefully.
- Use wiper trips and short trips when required.

### Basic freeing strategies (conceptual)

- Work pipe within safe limits (rotate, reciprocate).
- Adjust mud properties.
- Use spotting fluid for differential sticking, if approved.
- Jar carefully if jars are in BHA and procedure allows.
- Reduce overpull to stay within pipe limits.
- Escalate to fishing specialist if basic methods fail.

Fishing escalation may involve:

- Overshot.
- Spear.
- Junk basket.
- Milling.
- Washover.
- Specialized fishing tools.

Never exceed pipe or tool limits. Always follow approved procedures.

***

# Lesson 7Z — Rig operations sequence and data interpretation

## 1. Typical well-construction sequence

You should be able to narrate this naturally.

```text
Rig up and commissioning
   ↓
Pre-spud checks and BOP installation/testing
   ↓
Spud well and drill conductor hole
   ↓
Run and cement conductor casing
   ↓
Drill surface hole
   ↓
Run and cement surface casing
   ↓
Install/test BOP system
   ↓
Drill intermediate hole section(s)
   ↓
Run and cement intermediate casing/liner
   ↓
Drill production/reservoir section
   ↓
Logging and formation evaluation
   ↓
Run and cement production casing/liner
   ↓
Completion, testing, suspension, or abandonment
```

Key operations in between:

- Surveys.
- Connections.
- Circulate bottoms-up.
- Reaming/backreaming.
- Wiper trips.
- Short trips.
- LOT/FIT.
- Pressure tests.
- Fishing if required.

***

## 2. Making a connection (conceptual walk-through)

You should be able to explain this clearly.

```text
Drill stand down to planned length
       ↓
Stop drilling; lift bit off bottom
       ↓
Secure drillstring safely
       ↓
Stop rotation; verify conditions
       ↓
Break out top of stand
       ↓
Add new pipe stand
       ↓
Make up connection to specified torque
       ↓
Resume circulation and rotation
       ↓
Lower bit to bottom
       ↓
Continue drilling
```

Emphasize:

- Safe pipe handling.
- Correct torque.
- Maintaining hole condition.
- Monitoring parameters before/after.

***

## 3. After reaching section TD

Typical sequence:

```text
Reach planned section depth
       ↓
Circulate and condition hole
       ↓
Perform required hole-conditioning operation (reaming, wiper trip, short trip)
       ↓
Pull out of hole
       ↓
Run casing with required accessories
       ↓
Cement casing
       ↓
Wait on cement
       ↓
Drill out shoe track and perform LOT/FIT if required
       ↓
Start next hole section
```

Exact steps depend on the drilling program and operator procedure.

***

## 4. Data interpretation: parameter → trend → possible problem → action

Use this mental model at the rig and in interviews.

### Example 1

- **Parameters:** SPP increasing, torque increasing, returns deteriorating.
- **Possible problem:** Restricted annulus, poor hole cleaning, developing pack-off.
- **Action:** Inform driller/supervisor, review hole-cleaning plan, consider circulating, reaming, adjusting parameters, or conditioning hole according to procedure.

### Example 2

- **Parameters:** Sudden ROP increase, flow-out increase, pit gain.
- **Possible problem:** Potential influx/kick depending on full context.
- **Action:** Immediately alert driller/supervisor, verify flow and pit behavior, and follow the site’s approved well-control response and escalation process.

### Example 3

- **Parameters:** Increasing drag, erratic torque, difficulty picking up weight.
- **Possible problem:** Cuttings bed, keyseat, tight hole, wellbore instability.
- **Action:** Evaluate hole-cleaning, consider conditioning, adjust tripping speed, and follow program guidance.

### Example 4

- **Parameters:** Sudden SPP drop, no change in pump speed.
- **Possible problem:** Washout, leak, lost circulation, equipment issue.
- **Action:** Check surface equipment, verify flow, monitor pits/returns, and escalate per procedure.

***

## How to use this for interviews

Practice answering:

- “Explain hydrostatic pressure and ECD.”
- “How do you calculate annular velocity and why does it matter?”
- “What is MSE and how would you use it?”
- “Walk me through a connection.”
- “What happens after you reach section TD?”
- “Describe differential sticking and how you would try to prevent it.”
- “If SPP and torque increase while ROP drops, what might be happening?”

Answer with:

- Short definition.
- Key formula or concept.
- Operational meaning.
- One realistic example.
