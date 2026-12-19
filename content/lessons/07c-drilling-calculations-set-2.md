# Foundation Lesson 7C — Advanced drilling calculations and hydraulics

Great—let’s continue with a focused **Drilling Calculations & Hydraulics Workbook** plus a **Stuck-Pipe & Operations Drill**. Work through these like interview practice. I’ll give you problems first, then full solutions right after so you can check your method and units.

***

## Part A — Drilling Calculations Workbook (with solutions)

Use oilfield units unless stated. Constants:
- Hydrostatic constant: 0.052 (psi/ft per ppg)
- Buoyancy reference steel density: 65.5 ppg
- Bit area: \(A = \pi D^2 / 4\)
- HHP constant: 1714 (psi·gpm → hp)

### Problem 1 — Hydrostatic pressure and gradient
Mud weight = 11.7 ppg, TVD = 9,800 ft.  
Find: (a) hydrostatic pressure, (b) pressure gradient.

**Solution**  
(a) \(P_h = 0.052 \times 11.7 \times 9{,}800 = 5{,}958.7\ \text{psi}\)  
(b) Gradient \(= 0.052 \times 11.7 = 0.6084\ \text{psi/ft}\)

***

### Problem 2 — EMW from a pressure
Pressure = 7,200 psi at TVD = 12,000 ft. Find EMW (ppg).

**Solution**  
\(EMW = \dfrac{7{,}200}{0.052 \times 12{,}000} = \dfrac{7{,}200}{624} = 11.54\ \text{ppg}\)

***

### Problem 3 — ECD
MW = 12.0 ppg, annular friction \(\Delta P_{ann}\) = 520 psi, TVD = 10,400 ft. Find ECD.

**Solution**  
\(ECD = 12.0 + \dfrac{520}{0.052 \times 10{,}400} = 12.0 + \dfrac{520}{540.8} = 12.0 + 0.962 = 12.96\ \text{ppg}\)

***

### Problem 4 — Annular velocity (AV)
Flow rate \(Q = 550\) gpm. Hole \(D_h = 8.5\) in. Pipe \(D_p = 5.0\) in. Find AV (ft/min).

**Solution**  
\(AV = \dfrac{24.5 \times 550}{8.5^2 - 5.0^2} = \dfrac{13{,}475}{72.25 - 25} = \dfrac{13{,}475}{47.25} \approx 285.2\ \text{ft/min}\)

***

### Problem 5 — Pump output and flow rate
A triplex pump has output = 0.136 bbl/stroke at 95% efficiency. At 110 spm, find: (a) bbl/min, (b) gpm (1 bbl = 42 gal).

**Solution**  
(a) \(Q = 0.136 \times 110 = 14.96\ \text{bbl/min}\)  
(b) \(14.96 \times 42 = 628.3\ \text{gpm}\)

***

### Problem 6 — Bit hydraulics (HHP and HSI)
Bit size = 8.5 in. Flow = 600 gpm. Pressure drop across bit = 1,900 psi. Find: (a) HHP, (b) HSI.

**Solution**  
Bit area \(A = \pi (8.5)^2 /4 = 56.75\ \text{in}^2\)  
(a) \(HHP = \dfrac{1{,}900 \times 600}{1714} = \dfrac{1{,}140{,}000}{1714} \approx 665.1\ \text{hp}\)  
(b) \(HSI = \dfrac{665.1}{56.75} \approx 11.72\ \text{hp/in}^2\)

***

### Problem 7 — Pressure losses (SPP split)
Measured SPP = 3,200 psi. Estimated losses: surface 200 psi, pipe 1,200 psi, BHA 400 psi, annulus 300 psi. Find bit pressure drop.

**Solution**  
\(\Delta P_{bit} = 3{,}200 - (200+1{,}200+400+300) = 3{,}200 - 2{,}100 = 1{,}100\ \text{psi}\)

***

### Problem 8 — Buoyancy and hook load
String weight in air = 220,000 lbf. MW = 13.0 ppg. Find BF and apparent weight in mud (ignore friction).

**Solution**  
\(BF = 1 - \dfrac{13.0}{65.5} = 1 - 0.1985 = 0.8015\)  
\(W_{mud} = 220{,}000 \times 0.8015 \approx 176{,}330\ \text{lbf}\)

***

### Problem 9 — Ton-miles concept (qualitative)
Explain what ton-miles represent and why they matter on a rig.

**Solution (model answer)**  
Ton-miles measure cumulative hoisting work (load × distance) done by the drawworks. They are used to track drilling-line fatigue and schedule line inspection, slipping, and cutting to prevent line failure.

***

### Problem 10 — Torque & drag trend interpretation
While drilling, torque and drag rise above the model, SPP increases slightly, and ROP drops. Give two possible causes and two immediate checks.

**Solution (model answer)**  
Possible causes: cuttings buildup/poor hole cleaning; developing pack-off or tight hole.  
Immediate checks: verify flow-out and pit volume; review shaker returns/cuttings volume; consider circulating/conditioning hole and adjusting parameters per procedure.

***

### Problem 11 — ROP, MSE setup
Given: WOB = 35,000 lbf, RPM = 130, Torque = 18,000 ft-lbf, ROP = 120 ft/h, bit diameter = 8.5 in.  
Compute bit area and set up MSE (you may leave the final number as an expression if you prefer).

**Solution**  
Bit area \(A = \pi (8.5)^2 /4 = 56.75\ \text{in}^2\)  
MSE ≈ \(\dfrac{WOB}{A} + \dfrac{120 \pi \times RPM \times T}{A \times ROP}\)  
Plug values:  
Term1 = \(35{,}000 / 56.75 = 616.7\ \text{psi}\)  
Term2 = \(\dfrac{120 \pi \times 130 \times 18{,}000}{56.75 \times 120}\)  
Cancel 120: Term2 = \(\dfrac{\pi \times 130 \times 18{,}000}{56.75}\)  
Compute numerator: \(\pi \times 130 \times 18{,}000 \approx 3.1416 \times 2{,}340{,}000 \approx 7{,}351{,}000\)  
Term2 ≈ \(7{,}351{,}000 / 56.75 \approx 129{,}540\ \text{psi}\)  
MSE ≈ \(616.7 + 129{,}540 \approx 130{,}157\ \text{psi}\)  
(Use your preferred MSE form; interviewers care that you know the structure and units.)

***

### Problem 12 — Surge/swab reasoning
Why can fast tripping out cause a kick risk, and fast tripping in cause losses?

**Solution (model answer)**  
Fast POOH creates swab (reduces BHP) which can drop below pore pressure and allow influx. Fast RIH creates surge (increases BHP) which can exceed fracture gradient and induce losses.

***

### Problem 13 — Flow-rate change effect on ECD
If flow rate increases, what happens to annular friction and ECD, all else equal?

**Solution (model answer)**  
Annular friction increases with flow rate, so ECD increases. This can narrow the operating window in tight pore/fracture margins.

***

### Problem 14 — Nozzle area and bit pressure (concept)
If total nozzle area is reduced (smaller nozzles) at constant flow, what happens to bit pressure drop and HHP?

**Solution (model answer)**  
Smaller nozzles increase bit pressure drop; with constant flow, HHP increases. This can improve cleaning but raises SPP and may increase vibration/erosion risk.

***

### Problem 15 — Metric hydrostatic check
SG = 1.25, TVD = 2,800 m. Estimate hydrostatic pressure in MPa.

**Solution**  
\(P_h \approx 0.00981 \times 1.25 \times 2{,}800 = 34.34\ \text{MPa}\)

***

## Part B — Stuck-Pipe & BHA Decision Drill (scenarios with model actions)

Treat these as verbal interview scenarios. Keep answers crisp: mechanism → indicators → immediate action → prevention.

### Scenario 1 — Differential sticking
You’re across a clean sand. Pipe has been static 8 minutes. Circulation is possible. String won’t move.

- Mechanism: differential sticking (mudcake + overbalance).
- Immediate action: inform driller/supervisor; attempt gentle working within limits (rotate/reciprocate if safe); consider approved spotting fluid; avoid excessive overpull.
- Prevention: minimize stationary time in permeable zones; optimize filter cake; keep pipe moving when safe; maintain appropriate MW.

### Scenario 2 — Pack-off from poor hole cleaning
Torque and drag rising, SPP creeping up, returns poor, ROP dropping.

- Mechanism: cuttings accumulation/pack-off.
- Action: alert team; circulate and condition hole; reduce parameters if needed; consider reaming/backreaming per program; verify shakers/returns; avoid forcing pipe.
- Prevention: maintain adequate AV and rheology; periodic conditioning; monitor torque/drag vs model; manage ROP to hole-cleaning capacity.

### Scenario 3 — Keyseat
Drag high when pulling through a specific interval; rotation possible; localized dogleg history.

- Mechanism: keyseat wear in dogleg.
- Action: work pipe carefully; avoid high overpull; consider reaming with appropriate BHA; evaluate trajectory; use keyseat wiper if approved.
- Prevention: limit dogleg severity; use packed BHA where needed; control tripping speed; maintain good hole condition.

### Scenario 4 — Wellbore instability/shale
Sloughing returns, cavings on shakers, tight hole after connections, increased drag.

- Mechanism: shale instability (chemical/mechanical).
- Action: inform supervisor; condition hole; review mud inhibition (salinity, additives); adjust MW window if directed; minimize exposure time.
- Prevention: correct mud chemistry/inhibition; appropriate MW; limit open-hole time; minimize surges/swabs.

### Scenario 5 — Lost circulation followed by stuck-pipe risk
Sudden pit loss, SPP drop, then increased drag.

- Mechanism: losses reduce annular fill and cuttings transport; cuttings bed/pack-off risk.
- Action: follow losses procedure (reduce/stop pumps as directed, LCM if approved, monitor pits/returns); avoid aggressive tripping; condition hole once stabilized.
- Prevention: respect fracture gradient/ECD limits; manage surge/swab; use LCM strategy where expected.

***

## Part C — Rig Operations Walkthroughs (interview scripts)

Practice saying these out loud until they sound natural.

### A) “Walk me through making a connection.”
- Drill the stand down to the planned length.
- Lift bit off bottom and secure the string.
- Stop rotation and verify parameters.
- Break out the top of the stand, add a new stand, and make up the connection to the specified torque.
- Resume circulation and rotation, lower to bottom, and continue drilling.
- Monitor SPP, torque, and returns before and after to confirm hole condition.

### B) “What happens after reaching section TD?”
- Circulate and condition the hole (clean returns, verify parameters).
- Perform required hole conditioning (reaming/wiper trip/short trip) per program.
- POOH the drilling assembly.
- Run casing with required accessories (centralizers, float equipment).
- Cement the casing, wait on cement.
- Drill out the shoe track and perform LOT/FIT as required.
- Begin the next hole section.

### C) “How do you interpret this trend: SPP ↑, torque ↑, ROP ↓, returns worse?”
- Possible restricted annulus/poor hole cleaning/pack-off developing.
- Actions: alert driller/supervisor, verify flow-out and pits, review shakers/cuttings, circulate/condition hole, adjust parameters or ream per procedure.

### D) “Sudden ROP ↑ with pit gain and flow-out ↑ — what do you do?”
- Treat as a potential influx until proven otherwise.
- Immediately inform driller/supervisor, verify flow and pit behavior, and follow the site’s approved well-control response and escalation process.

***

## Part D — Quick Formula Sheet (memorize these)

- \(P_h = 0.052 \cdot MW \cdot TVD\)  
- Gradient \(= 0.052 \cdot MW\)  
- \(EMW = \dfrac{P}{0.052 \cdot TVD}\)  
- \(ECD = MW + \dfrac{\Delta P_{ann}}{0.052 \cdot TVD}\)  
- \(AV = \dfrac{24.5 \cdot Q}{D_h^2 - D_p^2}\)  
- \(HHP = \dfrac{P \cdot Q}{1714}\)  
- \(HSI = \dfrac{HHP}{A_{bit}}\)  
- \(BF = 1 - \dfrac{MW}{65.5}\)  
- \(W_{mud} = W_{air} \cdot BF\)  
- \(SPP \approx \Delta P_{surf} + \Delta P_{pipe} + \Delta P_{BHA} + \Delta P_{bit} + \Delta P_{ann}\)  
- \(MSE \approx \dfrac{WOB}{A} + \dfrac{120 \pi \cdot RPM \cdot T}{A \cdot ROP}\)

***
