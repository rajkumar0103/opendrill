# Lesson 13X — Drilling problems calculations and field scenarios (workbook)

Work each problem first, then compare with the solution. All are designed to be realistic and interview-relevant.

> Safety note: These are training exercises. Real field decisions must follow your company’s approved procedures, supervisor direction, and certified training.

***

## Constants and formulas (oilfield units)

Use these unless stated.

- Hydrostatic pressure:  
  \[
  P_h = 0.052 \times MW \times TVD
  \]
- ECD:  
  \[
  ECD = MW + \frac{\Delta P_{\text{ann}}}{0.052 \times TVD}
  \]
- EMW:  
  \[
  EMW = \frac{P}{0.052 \times TVD}
  \]
- Buoyancy factor (approx.):  
  \[
  BF = 1 - \frac{MW}{65.5}
  \]
- Buoyant weight:  
  \[
  W_{\text{mud}} = W_{\text{air}} \times BF
  \]
- Overpull limit (simplified):  
  \[
  \text{Max overpull} = (\text{Allowable tension}) - W_{\text{mud}}
  \]
- Annular velocity:  
  \[
  AV = \frac{24.5 \times Q}{D_h^2 - D_p^2}
  \]

***

## Section 1 — Stuck pipe and overpull limits

### Problem 1 — Buoyant weight and overpull limit
Drillstring weight in air = 220,000 lbf. MW = 12.5 ppg.  
Pipe tensile limit = 520,000 lbf. Company policy: use 0.75 safety factor on available tension margin.  
Find: (a) BF, (b) buoyant weight, (c) maximum allowable overpull at surface (ignore drag and doglegs).

**Solution**  
(a) \(BF = 1 - \dfrac{12.5}{65.5} = 1 - 0.1908 = 0.8092\)  
(b) \(W_{\text{mud}} = 220{,}000 \times 0.8092 = 178{,}024\ \text{lbf}\)  
(c) Allowable tension = \(0.75 \times 520{,}000 = 390{,}000\ \text{lbf}\)  
Max overpull = \(390{,}000 - 178{,}024 = 211{,}976\ \text{lbf}\)  
→ Approximately **212,000 lbf**.

***

### Problem 2 — Differential sticking scenario
You are drilling at 9,800 ft TVD with MW = 11.8 ppg. A permeable sand has pore pressure equivalent to 10.2 ppg.  
(a) Compute overbalance in psi at this depth.  
(b) Explain why this increases differential sticking risk.

**Solution**  
(a) Hydrostatic from mud:  
\(P_h = 0.052 \times 11.8 \times 9{,}800 = 6{,}051.5\ \text{psi}\)  

Hydrostatic from formation (pore pressure):  
\(P_p = 0.052 \times 10.2 \times 9{,}800 = 5{,}202.7\ \text{psi}\)  

Overbalance = \(6{,}051.5 - 5{,}202.7 = 848.8\ \text{psi}\)  

(b) This overbalance presses the drillstring into the mudcake on the sand face. The larger the overbalance and contact area, the higher the risk of differential sticking, especially if the pipe is static for a long time.

***

### Problem 3 — Stuck-pipe decision logic
While POOH, the string hangs up at the same depth repeatedly. Torque is normal when rotating, but drag is high when pulling. Circulation is possible.  
(a) What type of stuck pipe is most likely?  
(b) Name two immediate actions and two longer-term prevention measures.

**Solution (model answer)**  
(a) Likely **keyseating** (mechanical sticking) due to repeated hang-ups at the same depth with drag on trips.  
(b) Immediate actions: work pipe carefully within overpull limits; consider running a keyseat wiper or reaming the interval under controlled conditions.  
Longer-term prevention: reduce dogleg severity in future wells; use packed BHA or RSS to smooth the wellbore; minimize unnecessary reciprocation in doglegs.

***

## Section 2 — Lost circulation and ECD window checks

### Problem 4 — ECD vs fracture gradient
TVD = 10,200 ft. MW = 12.2 ppg. Annular friction = 520 psi. Fracture EMW = 13.0 ppg.  
(a) Compute ECD.  
(b) Is it below fracture EMW?  
(c) If not, name two adjustments.

**Solution**  
(a) \(ECD = 12.2 + \dfrac{520}{0.052 \times 10{,}200} = 12.2 + \dfrac{520}{530.4} = 12.2 + 0.98 = 13.18\ \text{ppg}\)  
(b) 13.18 ppg > 13.0 ppg → **above** fracture EMW (not safe).  
(c) Adjustments: reduce flow rate to lower annular friction; optimize rheology (lower YP/gels if compatible with hole cleaning); reduce ROP; consider lighter mud if well-control analysis allows.

***

### Problem 5 — Losses and well-control risk
MW = 11.5 ppg. While drilling at 8,400 ft TVD, severe losses occur: 150 bbl lost. No influx initially.  
(a) Explain why an influx can occur after losses.  
(b) What key parameters must be monitored closely?

**Solution (model answer)**  
(a) Losses reduce the mud column in the annulus, lowering hydrostatic pressure. If hydrostatic falls below pore pressure, formation fluids can enter the wellbore, causing an influx.  
(b) Monitor pit volume, flow-out vs flow-in, SPP, wellhead pressure, and any signs of flow with pumps off. Also monitor hole fill during trips and any gas shows.

***

### Problem 6 — Simple loss-rate estimate
During drilling, flow-in = 550 gpm. Flow-out drops to 400 gpm and is stable.  
(a) Estimate loss rate in gpm and bbl/min.  
(b) If this continues for 10 minutes, how many barrels are lost?

**Solution**  
(a) Loss rate = 550 − 400 = 150 gpm.  
In bbl/min: \(150 / 42 = 3.57\ \text{bbl/min}\).  
(b) In 10 minutes: \(3.57 \times 10 = 35.7\ \text{bbl}\).

***

## Section 3 — Torque/drag and hole cleaning

### Problem 7 — AV and hole-cleaning assessment
Flow = 520 gpm. Hole = 8.5 in. Pipe OD = 5.0 in.  
(a) Compute AV.  
(b) If typical target AV for this hole is ≥ 280 ft/min, is hole cleaning likely adequate from an AV perspective?

**Solution**  
(a) \(AV = \dfrac{24.5 \times 520}{8.5^2 - 5.0^2} = \dfrac{12{,}740}{72.25 - 25} = \dfrac{12{,}740}{47.25} \approx 269.6\ \text{ft/min}\)  
(b) 269.6 ft/min < 280 ft/min → AV is slightly below target. Hole cleaning may be marginal; consider increasing flow (if ECD allows), optimizing rheology, or reducing ROP.

***

### Problem 8 — Torque/drag trend interpretation
Over the last 200 m of drilling, torque and drag have increased steadily by ~15%, SPP has increased by 120 psi at constant flow, and ROP has dropped by 20%. Returns are more erratic.  
(a) What is the most likely primary issue?  
(b) Name two immediate actions.

**Solution (model answer)**  
(a) Most likely **poor hole cleaning / developing pack-off**. The combination of rising torque/drag, rising SPP, dropping ROP, and erratic returns is classic for cuttings accumulation.  
(b) Immediate actions: circulate and condition the hole; reduce ROP and/or adjust parameters to improve cleaning; verify shakers/cuttings volume; consider a wiper trip or short trip if needed.

***

## Section 4 — Wellbore stability and mud weight window

### Problem 9 — Mud weight window check
At 9,000 ft TVD:  
- Pore pressure EMW = 11.2 ppg.  
- Collapse EMW = 11.6 ppg.  
- Fracture EMW = 13.4 ppg.  
Current MW = 11.8 ppg. Estimated ECD addition = +0.9 ppg.  
(a) Is static MW above collapse and pore pressure?  
(b) Is circulating ECD below fracture?  
(c) Comment on operational safety margin.

**Solution**  
(a) Static MW = 11.8 ppg > 11.6 ppg (collapse) and > 11.2 ppg (pore) → yes, statically OK.  
(b) ECD = 11.8 + 0.9 = 12.7 ppg < 13.4 ppg (fracture) → yes, below fracture.  
(c) Window:  
- To pore: 11.8 − 11.2 = 0.6 ppg.  
- To fracture: 13.4 − 12.7 = 0.7 ppg.  
Margins are relatively narrow; operations must be careful with ECD, surge/swab, and trip practices.

***

### Problem 10 — Shale instability scenario
While drilling a shale section, cavings increase (soft, plate-like), torque/drag rise, and the hole feels tight after connections. MW is at the lower end of the predicted stability window.  
(a) What is the likely mechanism?  
(b) Name two mud-related and two operational mitigations.

**Solution (model answer)**  
(a) Likely **chemical and mechanical shale instability** (reactive shale swelling/sloughing, possibly compounded by marginal mud weight).  
(b) Mud-related: increase shale inhibition (salinity, polymers, inhibitors); consider improving fluid-loss control and filter cake.  
Operational: minimize open-hole exposure time; control surge/swab on trips; consider slightly higher MW if within fracture limits; perform regular hole conditioning.

***

## Section 5 — Integrated field case studies

### Problem 11 — Narrow window, losses, and stuck-pipe risk
Data:  
- TVD = 9,600 ft.  
- Pore EMW = 11.4 ppg.  
- Fracture EMW = 12.6 ppg.  
- Current MW = 12.0 ppg.  
- ECD addition = +0.8 ppg.  
- While drilling, partial losses begin (80 gpm loss at 500 gpm pump rate).  
- Torque and drag start increasing.

Tasks:  
(a) Compute static and circulating EMW.  
(b) Are you within the window statically and while circulating?  
(c) Explain how losses plus high torque/drag create a compound risk.  
(d) Name two priorities for managing this situation.

**Solution**  
(a) Static EMW = 12.0 ppg.  
ECD = 12.0 + 0.8 = 12.8 ppg.  

(b) Statically: 12.0 ppg is between 11.4 and 12.6 → OK.  
Circulating: 12.8 ppg > 12.6 ppg → above fracture EMW (consistent with losses).  

(c) Losses reduce hydrostatic, increasing kick risk. At the same time, increasing torque/drag suggests hole-cleaning or stability issues, raising stuck-pipe risk. The combination (losses + potential influx + stuck pipe) is a high-risk scenario.  

(d) Priorities:  
- Follow losses procedure (control pumps, monitor pits/flow, consider LCM as approved).  
- Carefully manage hole cleaning and torque/drag (condition hole, adjust parameters, avoid aggressive tripping).  
- Continuously evaluate well-control risk and be prepared to respond to influx signs.

***

### Problem 12 — Stuck pipe after losses and trip
After severe losses and a partial kill, the crew trips back to bottom. Near bottom, the string becomes stuck. Circulation is possible but restricted; torque is high, rotation is difficult.  
(a) What type(s) of stuck pipe are most likely?  
(b) What key checks would you do before attempting to free the pipe?  
(c) Name two freeing strategies and one escalation step.

**Solution (model answer)**  
(a) Likely **mechanical sticking** due to pack-off/bridging from cuttings/cavings, possibly compounded by wellbore instability after losses and pressure changes. Differential sticking could also contribute if there are permeable zones and overbalance.  
(b) Checks: verify circulation path and maximum safe pump pressure; check torque/drag trends and overpull limits; review recent hole conditions, losses, and any influx; confirm well status and pressures.  
(c) Freeing strategies: gently work pipe (rotate/reciprocate) within safe limits; circulate and condition hole, possibly with sweeps or spotted fluid if approved. Escalation: involve drilling supervisor and fishing specialist if initial attempts fail or if well-control risk increases.

***

### Problem 13 — Vibration, ROP drop, and bit damage
While drilling a hard stringer, ROP drops sharply, torque becomes erratic, and surface vibration increases. After pulling out, the bit shows broken cutters and signs of severe impact.  
(a) What dysfunction likely occurred?  
(b) Name two parameter or BHA changes for the next run.

**Solution (model answer)**  
(a) Likely severe **torsional and axial vibration** (stick-slip and bit bounce) when hitting the hard stringer, leading to impact damage and cutter failure.  
(b) Changes: reduce WOB and/or RPM when approaching hard stringers; use a more vibration-resistant BHA (more stabilization, dampeners); consider a bit type better suited to interbedded/hard formations; improve hole cleaning to reduce bit bounce.

***

### Problem 14 — High-angle well, cuttings beds, and pack-off risk
Horizontal section at 88–90° inclination. Over the last 300 m, torque and drag have increased, SPP has risen by 150 psi at constant flow, and ROP has declined. Shakers show larger, more abundant cuttings.  
(a) What is the primary concern?  
(b) Name three actions to reduce pack-off and stuck-pipe risk.

**Solution (model answer)**  
(a) Primary concern: **cuttings-bed formation and poor hole cleaning** in the horizontal section, leading to pack-off and stuck-pipe risk.  
(b) Actions:  
- Increase flow rate if ECD and formation limits allow.  
- Optimize rheology (YP, gels) and use high-viscosity sweeps as approved.  
- Increase drillstring rotation and reciprocation; perform regular conditioning (reaming, wiper trips).  
- Control ROP to match cleaning capacity; monitor torque/drag and SPP closely.

***

### Problem 15 — Decision-making under uncertainty
You are drilling a new field with limited offset data. The pore-pressure prognosis is uncertain, and the first well experiences unexpected gas shows and higher-than-expected torque/drag.  
(a) What are the main risks?  
(b) How would you adjust the drilling strategy for the next well?

**Solution (model answer)**  
(a) Main risks: underestimating pore pressure (kick risk if MW is too low), wellbore instability (if MW is too low or inhibition is inadequate), and stuck pipe due to poor hole cleaning or instability.  
(b) Adjustments:  
- Use a more conservative mud-weight window with better monitoring (LWD pressure, gas, kicks).  
- Improve hole-cleaning design (flow, rheology, sweeps).  
- Plan earlier casing points to isolate uncertain zones.  
- Invest in better pre-drill pore-pressure prediction and geomechanics; consider gyro surveys and careful anti-collision if trajectories are complex.

***

## How to use this for interviews

- For calculations: **formula → substitution → result → units**.  
- For scenarios: use **mechanism → indicators → action → prevention**.  
- Be ready to explain: how ECD relates to losses and kicks, why torque/drag trends matter, how to recognize pack-off vs differential sticking, and how you would adjust a drilling plan after a problematic well.
