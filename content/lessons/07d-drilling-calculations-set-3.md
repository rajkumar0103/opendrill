# Foundation Lesson 7D — Advanced drilling calculations and operations drill

Perfect—let's level up with **Set 2: Advanced Drilling Calculations & Hydraulics** plus **Operations & Stuck-Pipe Oral Drill**. Work the problems first; solutions follow immediately so you can verify method and units.

***

## Set 2A — Advanced Calculations (with solutions)

Constants (oilfield unless noted):
- Hydrostatic constant: 0.052 (psi/ft per ppg)
- Steel reference density: 65.5 ppg
- HHP constant: 1714 (psi·gpm → hp)
- Bit area: \(A = \pi D^2/4\)

### Problem 1 — ECD with casing vs open-hole annulus
Flow = 650 gpm. MW = 12.2 ppg. TVD = 11,000 ft.  
Annular friction: 380 psi in open hole (8.5×5.0 in), 220 psi in casing (9.85×5.0 in).  
Assume the entire circulating path to TD experiences the open-hole annular friction for this exercise. Compute ECD at TD.

**Solution**  
Use \(\Delta P_{ann} = 380\) psi (conservative).  
\(ECD = 12.2 + \dfrac{380}{0.052 \times 11{,}000} = 12.2 + \dfrac{380}{572} = 12.2 + 0.664 = 12.86\ \text{ppg}\)

*(Interview note: In real hydraulics, you'd sum friction by section. Here we practiced conservative ECD thinking.)*

***

### Problem 2 — Nozzle area, bit pressure, HHP
Bit = 8.5 in. Three nozzles: 12/32 in each. Flow = 600 gpm. Mud weight = 12.0 ppg (not needed for this step).  
Find: (a) total nozzle area, (b) bit pressure drop, (c) HHP.  
Use: \(\Delta P_{bit} = \dfrac{\rho Q^2}{12031 \, A_t^2}\) with \(\rho\) in ppg, \(Q\) in gpm, \(A_t\) in in².

**Solution**  
(a) One nozzle area \(= \pi (12/32)^2 /4 = \pi (0.375)^2/4 = 0.1104\ \text{in}^2\).  
Total \(A_t = 3 \times 0.1104 = 0.3313\ \text{in}^2\).  
(b) \(\Delta P_{bit} = \dfrac{12.0 \times 600^2}{12031 \times (0.3313)^2} = \dfrac{12 \times 360{,}000}{12031 \times 0.1098} = \dfrac{4{,}320{,}000}{1{,}321} \approx 3{,}270\ \text{psi}\).  
(c) \(HHP = \dfrac{3{,}270 \times 600}{1714} = \dfrac{1{,}962{,}000}{1714} \approx 1{,}145\ \text{hp}\).

***

### Problem 3 — HSI and cleaning intensity
From Problem 2, bit = 8.5 in. Compute HSI.

**Solution**  
Bit area \(A = \pi (8.5)^2/4 = 56.75\ \text{in}^2\).  
\(HSI = 1{,}145 / 56.75 \approx 20.18\ \text{hp/in}^2\).

*(Interview note: Very high HSI—would check erosion limits, vibration, and formation.)*

***

### Problem 4 — AV in casing vs open hole
Flow = 550 gpm.  
(a) Open hole: 8.5×5.0 in. (b) Casing: 9.85×5.0 in. Compute AV for both.

**Solution**  
Formula: \(AV = \dfrac{24.5 Q}{D_h^2 - D_p^2}\).  
(a) \(AV_{OH} = \dfrac{24.5 \times 550}{8.5^2 - 5.0^2} = \dfrac{13{,}475}{47.25} \approx 285.2\ \text{ft/min}\).  
(b) \(AV_{Csg} = \dfrac{24.5 \times 550}{9.85^2 - 5.0^2} = \dfrac{13{,}475}{96.52 - 25} = \dfrac{13{,}475}{71.52} \approx 188.4\ \text{ft/min}\).

*(Takeaway: AV drops in larger annulus; hole cleaning strategy may change when inside casing/liner.)*

***

### Problem 5 — SPP split and bit optimization
Measured SPP = 3,400 psi. Losses: surface 220, pipe 1,300, BHA 420, annulus 340.  
(a) Find \(\Delta P_{bit}\). (b) At 620 gpm, compute HHP and HSI for 8.5-in bit.

**Solution**  
(a) \(\Delta P_{bit} = 3{,}400 - (220+1{,}300+420+340) = 3{,}400 - 2{,}280 = 1{,}120\ \text{psi}\).  
(b) \(HHP = \dfrac{1{,}120 \times 620}{1714} = \dfrac{694{,}400}{1714} \approx 405.2\ \text{hp}\).  
Bit area = 56.75 in². \(HSI = 405.2 / 56.75 \approx 7.14\ \text{hp/in}^2\).

***

### Problem 6 — Buoyancy, string weight, and overpull limit
String weight in air = 240,000 lbf. MW = 13.5 ppg.  
(a) BF and apparent weight in mud. (b) If pipe tensile limit is 520,000 lbf and you apply a safety factor of 0.8 on net available tension, what is the maximum allowable overpull at surface (ignoring drag)?

**Solution**  
(a) \(BF = 1 - 13.5/65.5 = 1 - 0.2061 = 0.7939\).  
\(W_{mud} = 240{,}000 \times 0.7939 \approx 190{,}540\ \text{lbf}\).  
(b) Available tension margin = \(0.8 \times 520{,}000 - 190{,}540 = 416{,}000 - 190{,}540 = 225{,}460\ \text{lbf}\).  
So max allowable overpull ≈ 225k lbf (field practice would further reduce for drag, shocks, and connection limits).

***

### Problem 7 — ECD window check
Pore pressure gradient = 0.57 psi/ft. Fracture gradient = 0.78 psi/ft. TVD = 10,000 ft. MW = 11.8 ppg. Annular friction = 460 psi.  
(a) Compute pore and fracture EMW. (b) Compute ECD. (c) Is ECD within the window?

**Solution**  
(a) Pore EMW = \(0.57 / 0.052 = 10.96\ \text{ppg}\). Fracture EMW = \(0.78 / 0.052 = 15.00\ \text{ppg}\).  
(b) \(ECD = 11.8 + 460/(0.052 \times 10{,}000) = 11.8 + 460/520 = 11.8 + 0.885 = 12.69\ \text{ppg}\).  
(c) Yes, 12.69 ppg lies between 10.96 and 15.00 ppg.

***

### Problem 8 — Surge/swab mental model
You must trip through a weak zone with fracture EMW = 13.2 ppg. Current MW = 11.8 ppg at 9,000 ft TVD. Estimated surge from fast running = +1.6 ppg equivalent.  
(a) What is the surge EMW? (b) Is it safe to run fast? (c) What would you do instead?

**Solution**  
(a) Surge EMW = 11.8 + 1.6 = 13.4 ppg.  
(b) No—13.4 > 13.2 ppg (risk of losses).  
(c) Run slower, condition mud, minimize surges (controlled speeds, possibly staged running), and follow the approved tripping/losses procedure.

***

### Problem 9 — MSE trend interpretation
Two intervals:  
- Interval X: MSE ≈ 120,000 psi, stable ROP.  
- Interval Y: MSE ≈ 260,000 psi, ROP dropped, torque erratic.  
What does this suggest and what might you adjust?

**Solution (model answer)**  
Interval Y shows inefficient drilling and likely dysfunction (vibration, poor cleaning, or bit wear). Actions: review WOB/RPM, check bit condition, improve hole cleaning (flow/AV/rheology), consider reaming/conditioning, and evaluate BHA stability.

***

### Problem 10 — Metric hydrostatic and EMW
SG = 1.28, TVD = 3,200 m. (a) Hydrostatic in MPa. (b) Convert to EMW in ppg equivalent.

**Solution**  
(a) \(P_h \approx 0.00981 \times 1.28 \times 3{,}200 = 40.18\ \text{MPa}\).  
(b) Convert MPa to psi: 40.18 MPa × 145.038 ≈ 5,828 psi. TVD in ft = 3,200 × 3.28084 ≈ 10,500 ft.  
EMW = \(5{,}828 / (0.052 \times 10{,}500) = 5{,}828 / 546 = 10.68\ \text{ppg}\).

***

### Problem 11 — Flow change and ECD sensitivity
Base case: MW = 11.5 ppg, \(\Delta P_{ann}\) = 400 psi at 500 gpm, TVD = 9,500 ft.  
If flow increases to 600 gpm and annular friction scales roughly with \(Q^{1.8}\), estimate new ECD.

**Solution**  
Friction ratio ≈ \((600/500)^{1.8} = 1.2^{1.8} \approx 1.39\).  
New \(\Delta P_{ann} \approx 400 \times 1.39 = 556\) psi.  
Base ECD = \(11.5 + 400/(0.052 \times 9{,}500) = 11.5 + 400/494 = 11.5 + 0.81 = 12.31\ \text{ppg}\).  
New ECD = \(11.5 + 556/494 = 11.5 + 1.125 = 12.63\ \text{ppg}\).

*(Takeaway: Moderate flow increase can noticeably raise ECD.)*

***

### Problem 12 — Bit nozzle change (concept + numbers)
From Problem 5, suppose you reduce total nozzle area by 10% at the same flow. What happens qualitatively to \(\Delta P_{bit}\), HHP, and SPP?

**Solution (model answer)**  
Smaller area → higher \(\Delta P_{bit}\). With constant Q, HHP increases. SPP increases because bit takes a larger share of total pressure loss.

***

## Set 2B — Operations & Stuck-Pipe Oral Drill (model answers)

Use this pattern: **mechanism → indicators → immediate action → prevention**.

### Q1) “Walk me through LOT after drilling out the shoe.”
- Circulate and condition hole; ensure stable returns.
- Close BOP appropriately; isolate lines per procedure.
- Pump at controlled rate and record pressure vs volume.
- Identify leak-off/fracture behavior; determine equivalent gradient.
- Bleed off safely; confirm well status.
- Use result to set max allowable MW/ECD for next section.

### Q2) “What’s the difference between FIT and LOT?”
- LOT (Leak-Off Test): determines formation fracture/leak-off pressure.
- FIT (Formation Integrity Test): verifies the formation can withstand a specified pressure (proof test), not necessarily to fracture.

### Q3) “You see pit gain + flow-out increase while drilling. What now?”
- Treat as potential influx.
- Immediately inform driller/supervisor, verify flow and pits, and follow the site’s approved well-control response and escalation process.

### Q4) “Torque and drag rising, SPP up slightly, ROP down, returns poor.”
- Likely hole-cleaning restriction/pack-off developing.
- Alert team, verify flow-out/pits, review shakers/cuttings, circulate/condition hole, adjust parameters or ream per procedure.

### Q5) “Differential sticking vs mechanical sticking—how do you tell and what changes?”
- Differential: often across permeable zone, pipe static, circulation may be possible.
- Mechanical: tight hole/cuttings/keyseat; often torque/drag anomalies, possible circulation restriction.
- Actions differ: spotting fluid and minimizing overpull (differential) vs hole conditioning/reaming/circulation focus (mechanical), always within approved procedures.

### Q6) “Why can AV be lower inside casing, and what’s the risk?”
- Larger annular area reduces AV at the same flow rate.
- Risk: poorer cuttings transport while inside casing/liner; may require adjusted flow, rheology, or conditioning before continuing.

### Q7) “When would you do a wiper trip or short trip?”
- To verify hole condition before critical operations (logging, casing, running completion).
- To break up cuttings beds, confirm ability to pass tight spots, and reduce stuck-pipe risk.

### Q8) “What parameters do you watch most during tripping?”
- Hookload/drag trends, overpull/downloads.
- Fill volume vs calculated displacement.
- Flow-out and pit volume (swab/influx or losses).
- Pump pressures if circulating during the trip.
- Any tight spots and depth correlation.

***

## Set 2C — 10 Rapid-Fire Formula Prompts (say the formula out loud)

1. Hydrostatic pressure (oilfield) → \(P_h = 0.052 \cdot MW \cdot TVD\)  
2. Pressure gradient → \(0.052 \cdot MW\)  
3. EMW → \(P / (0.052 \cdot TVD)\)  
4. ECD → \(MW + \Delta P_{ann}/(0.052 \cdot TVD)\)  
5. AV → \(24.5 Q / (D_h^2 - D_p^2)\)  
6. HHP → \(P \cdot Q / 1714\)  
7. HSI → \(HHP / A_{bit}\)  
8. Buoyancy factor → \(1 - MW/65.5\)  
9. String weight in mud → \(W_{air} \cdot BF\)  
10. MSE (structure) → \(WOB/A + (120 \pi \cdot RPM \cdot T)/(A \cdot ROP)\)

***
