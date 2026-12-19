# Lesson 10X — Well control calculations and kill-sheet scenarios

Excellent—here is **Lesson 10X: Well control calculations and kill-sheet scenarios**.  
Work each problem first, then compare with the solution. All are IWCF/IADC-style conceptual calculations.

> Safety note: These are training exercises. Real well-control operations must follow your company’s approved procedures, supervisor direction, and certified training.

***

## Constants and formulas (oilfield units)

Use these unless stated.

- Hydrostatic:  
  \[
  P_h = 0.052 \times MW \times TVD
  \]
- Kill mud weight (basic):  
  \[
  KMW = MW_{\text{current}} + \frac{SIDPP}{0.052 \times TVD_{\text{bit}}}
  \]
- Formation pressure (from SIDPP):  
  \[
  P_{\text{form}} = 0.052 \times MW_{\text{current}} \times TVD_{\text{bit}} + SIDPP
  \]
- EMW:  
  \[
  EMW = \frac{P}{0.052 \times TVD}
  \]
- Drillstring volume (bbl):  
  \[
  V_{\text{DS}} = \sum \left( C_{\text{cap,pipe/collar}} \times L \right)
  \]
- Strokes to bit:  
  \[
  \text{Strokes to bit} = \frac{V_{\text{DS}}}{\text{Pump output (bbl/stk)}}
  \]

***

## Section 1 — SIDPP, SICP, formation pressure, KMW

### Problem 1 — Formation pressure from SIDPP
Bit TVD = 9,800 ft. MW = 11.5 ppg. SIDPP = 420 psi.  
Find: (a) current hydrostatic at bit, (b) formation pressure, (c) EMW of formation pressure.

**Solution**  
(a) \(P_h = 0.052 \times 11.5 \times 9{,}800 = 5{,}851.6\ \text{psi}\)  
(b) \(P_{\text{form}} = 5{,}851.6 + 420 = 6{,}271.6\ \text{psi}\)  
(c) \(EMW = \dfrac{6{,}271.6}{0.052 \times 9{,}800} = \dfrac{6{,}271.6}{509.6} = 12.31\ \text{ppg}\)

***

### Problem 2 — Kill mud weight
From Problem 1: MW = 11.5 ppg, SIDPP = 420 psi, TVD_bit = 9,800 ft.  
Find KMW.

**Solution**  
\(KMW = 11.5 + \dfrac{420}{0.052 \times 9{,}800} = 11.5 + \dfrac{420}{509.6} = 11.5 + 0.824 = 12.32\ \text{ppg}\)  
(Usually rounded up to 12.4 ppg for operations.)

***

### Problem 3 — Effect of SICP
Same well: SIDPP = 420 psi, SICP = 620 psi.  
Explain why SICP > SIDPP and what this suggests about the influx.

**Solution (model answer)**  
SICP is higher because the annulus contains an influx (likely gas or light fluid) that reduces hydrostatic in the annulus compared to the drillpipe. The difference between SICP and SIDPP reflects the lighter influx column in the annulus and annular geometry. A large SICP–SIDPP difference often suggests a light (gas) influx.

***

### Problem 4 — KMW with different SIDPP
Bit TVD = 8,400 ft. MW = 10.8 ppg. SIDPP = 320 psi.  
Find KMW.

**Solution**  
\(KMW = 10.8 + \dfrac{320}{0.052 \times 8{,}400} = 10.8 + \dfrac{320}{436.8} = 10.8 + 0.732 = 11.53\ \text{ppg}\)  
→ Use 11.6 ppg.

***

## Section 2 — Strokes to bit and drillstring volume

### Problem 5 — Drillstring volume and strokes to bit
Drillstring:  
- Drill pipe: 8,200 ft, capacity = 0.0178 bbl/ft  
- HWDP: 600 ft, capacity = 0.0088 bbl/ft  
- Drill collars: 400 ft, capacity = 0.0077 bbl/ft  
Pump output = 0.136 bbl/stk.  
Find: (a) total drillstring volume, (b) strokes to bit.

**Solution**  
Pipe volume = \(8{,}200 \times 0.0178 = 145.96\ \text{bbl}\)  
HWDP volume = \(600 \times 0.0088 = 5.28\ \text{bbl}\)  
DC volume = \(400 \times 0.0077 = 3.08\ \text{bbl}\)  
Total \(V_{\text{DS}} = 145.96 + 5.28 + 3.08 = 154.32\ \text{bbl}\)  
Strokes to bit = \(154.32 / 0.136 = 1{,}135\ \text{strokes (approx.)}\)

***

### Problem 6 — Effect of changing pump output
From Problem 5, V_DS = 154.32 bbl.  
If pump output is actually 0.142 bbl/stk (measured), what are strokes to bit?

**Solution**  
Strokes = \(154.32 / 0.142 = 1{,}087\ \text{strokes (approx.)}\)  
*(Shows why measured pump output matters for kill-sheet accuracy.)*

***

## Section 3 — Kill-sheet pressure schedule (surface stack, conceptual)

We’ll use a simplified **Wait & Weight** style concept:

- Initial circulating pressure (ICP):  
  \[
  ICP = SPP_{\text{kill rate}} + SIDPP
  \]
- Final circulating pressure (FCP) with KMW:  
  \[
  FCP = SPP_{\text{kill rate}} \times \frac{KMW}{MW_{\text{current}}}
  \]
- Drillpipe pressure is stepped down from ICP to FCP as kill mud moves down the string (over “strokes to bit”).

### Problem 7 — ICP and FCP
MW = 11.0 ppg. SIDPP = 400 psi. SPP at kill rate = 1,200 psi. KMW = 12.0 ppg.  
Find: (a) ICP, (b) FCP.

**Solution**  
(a) \(ICP = 1{,}200 + 400 = 1{,}600\ \text{psi}\)  
(b) \(FCP = 1{,}200 \times \dfrac{12.0}{11.0} = 1{,}200 \times 1.091 = 1{,}309\ \text{psi}\)

***

### Problem 8 — Drillpipe pressure schedule (simplified)
From Problem 7: ICP = 1,600 psi, FCP = 1,309 psi, strokes to bit = 1,100.  
Assume a linear step-down over 1,100 strokes.  
Find drillpipe pressure target at: (a) 0 strokes, (b) 550 strokes, (c) 1,100 strokes.

**Solution**  
Pressure drop = \(1{,}600 - 1{,}309 = 291\ \text{psi}\) over 1,100 strokes.  
Drop per stroke ≈ \(291 / 1{,}100 = 0.2645\ \text{psi/stk}\).  

(a) 0 strokes → 1,600 psi  
(b) 550 strokes → \(1{,}600 - 0.2645 \times 550 = 1{,}600 - 145.5 = 1{,}454.5\ \text{psi}\)  
(c) 1,100 strokes → 1,309 psi (by design)

*(Real kill sheets use discrete steps and account for different string components; this practices the concept.)*

***

### Problem 9 — What if SPP changes during kill?
During a kill, SPP at the same pump rate increases by 150 psi due to cuttings loading.  
Explain how this affects ICP/FCP logic and what must be re-evaluated.

**Solution (model answer)**  
ICP and FCP are based on SPP at kill rate. If SPP changes (e.g., due to cuttings, rheology change, or restriction), the pressure schedule must be re-evaluated using the new SPP at kill rate. The kill sheet may need updating, and the choke operator must follow the revised schedule under supervisor direction.

***

## Section 4 — Kick scenarios and pressure-window checks

### Problem 10 — Kick with narrow window
Shoe TVD = 7,200 ft. LOT = 14.5 ppg. Current MW = 11.8 ppg. SIDPP = 380 psi at bit TVD = 9,400 ft. KMW calculated = 12.6 ppg.  
(a) Compute EMW at shoe if circulating with KMW and annular friction equivalent = +0.8 ppg at shoe.  
(b) Is it below LOT?  
(c) What might you consider if it were above LOT?

**Solution**  
(a) Max EMW at shoe = KMW + ECD_add = 12.6 + 0.8 = 13.4 ppg.  
(b) 13.4 ppg < 14.5 ppg → below LOT, acceptable from this check.  
(c) If above LOT: consider lower KMW with controlled choke pressure, adjust pump rate to reduce annular friction, use a modified kill method under supervision, or strengthen the well (additional casing/liner) before proceeding.

***

### Problem 11 — Gas kick vs water kick
Two kicks at same depth, same SIDPP.  
Kick A: SICP = 450 psi. Kick B: SICP = 850 psi.  
Which is more likely to be a gas kick and why?

**Solution (model answer)**  
Kick B (higher SICP) is more likely to involve a lighter influx (gas). A light influx creates a larger difference between annular hydrostatic and drillpipe hydrostatic, leading to higher SICP for the same SIDPP.

***

### Problem 12 — Swabbed kick during trip
While tripping out, the well flows with pumps off. Pit gain = 8 bbl. Well is shut in. SIDPP = 280 psi, SICP = 520 psi. Bit TVD = 8,800 ft, MW = 11.2 ppg.  
Find KMW.

**Solution**  
\(KMW = 11.2 + \dfrac{280}{0.052 \times 8{,}800} = 11.2 + \dfrac{280}{457.6} = 11.2 + 0.612 = 11.81\ \text{ppg}\)  
→ Use 11.9 ppg.

***

## Section 5 — Integrated kick case studies

### Problem 13 — Full kick case (surface stack)
Data:  
- Bit TVD = 10,200 ft  
- MW = 11.8 ppg  
- SIDPP = 460 psi, SICP = 720 psi  
- SPP at kill rate = 1,300 psi  
- Drillstring volume = 162 bbl  
- Pump output = 0.138 bbl/stk  
- KMW to be calculated  

Tasks:  
(a) Compute formation pressure and EMW.  
(b) Compute KMW.  
(c) Compute strokes to bit.  
(d) Compute ICP and FCP.  
(e) Briefly state what the driller and choke operator are trying to maintain during the kill.

**Solution**  
(a)  
\(P_h = 0.052 \times 11.8 \times 10{,}200 = 6{,}251.5\ \text{psi}\)  
\(P_{\text{form}} = 6{,}251.5 + 460 = 6{,}711.5\ \text{psi}\)  
\(EMW = 6{,}711.5 / (0.052 \times 10{,}200) = 6{,}711.5 / 530.4 = 12.65\ \text{ppg}\)  

(b)  
\(KMW = 11.8 + \dfrac{460}{0.052 \times 10{,}200} = 11.8 + \dfrac{460}{530.4} = 11.8 + 0.867 = 12.67\ \text{ppg}\)  
→ Use 12.7 ppg.  

(c)  
Strokes to bit = \(162 / 0.138 = 1{,}174\ \text{strokes (approx.)}\)  

(d)  
ICP = 1,300 + 460 = 1,760 psi  
FCP = \(1{,}300 \times \dfrac{12.7}{11.8} = 1{,}300 \times 1.076 = 1{,}399\ \text{psi}\)  

(e)  
They maintain constant bottomhole pressure (≥ formation pressure, ≤ fracture/LOT limits) by controlling choke pressure while circulating kill mud down and up, following the kill sheet and supervisor direction.

***

### Problem 14 — Lost circulation then kick
MW = 12.2 ppg. While drilling, severe losses occur: 120 bbl lost. Later, well flows with pumps off; pit gain = 10 bbl. Shut-in: SIDPP = 340 psi, SICP = 680 psi. Bit TVD = 9,600 ft.  
(a) Compute KMW.  
(b) Identify two special concerns for this kill.

**Solution**  
(a)  
\(KMW = 12.2 + \dfrac{340}{0.052 \times 9{,}600} = 12.2 + \dfrac{340}{499.2} = 12.2 + 0.681 = 12.88\ \text{ppg}\)  
→ Use 12.9 ppg.  

(b) Special concerns:  
- Weak formation that already took losses; risk of repeating losses during kill.  
- Narrow or negative margin between pore and fracture pressure; requires careful choke and rate control, possibly modified kill method.

***

### Problem 15 — Trip tank and swab detection (conceptual)
During POOH, the trip sheet shows that less mud is required to fill the hole than calculated for the last three stands. At the same time, a small pit gain is observed.  
What should the crew suspect and what is the immediate priority?

**Solution (model answer)**  
Suspect a swabbed influx (kick). Immediate priority: stop tripping, ensure the well is safe, and follow the approved procedure for suspected kick (which typically includes shutting in the well and notifying supervision).

***

## How to use this for interviews

- For calculations: **formula → substitution → result → units**.  
- For scenario questions: **mechanism → indicators → action → prevention**.  
- Be ready to explain: SIDPP/SICP meaning, KMW logic, ICP/FCP concept, and why constant BHP is the goal during a kill.
