# Lesson 15X — Reserves and economics calculations and cases (workbook)

Work each problem first, then compare with the solution. All are designed to be realistic and interview-relevant.

***

## Constants and formulas

Use these unless stated.

- **Volumetric oil in place (STB):**  
  \[
  N = \frac{7758 \cdot A \cdot h \cdot \phi \cdot (1 - S_{wi})}{B_{oi}}
  \]
- **Recoverable reserves:**  
  \[
  \text{Reserves} = N \times RF
  \]
- **Simple exponential decline:**  
  \[
  q(t) = q_i \cdot e^{-D t}
  \]
- **Cumulative production (exponential, to infinity):**  
  \[
  N_p = \frac{q_i}{D}
  \]
  (when \(q_i\) and \(D\) are in consistent time units)
- **Revenue (simplified):**  
  \[
  \text{Revenue} = \text{Production} \times \text{Price} \times (1 - \text{Royalty}) \times \text{WI}
  \]
- **Operating profit (simplified):**  
  \[
  \text{Profit} = \text{Revenue} - \text{OPEX}
  \]
- **Simple payback:**  
  \[
  \text{Payback} = \frac{\text{CAPEX}}{\text{Annual net cash flow}}
  \]

*(NPV/IRR in real work use discounted cash-flow tables or spreadsheets; we’ll keep examples conceptual.)*

***

## Section 1 — Volumetric OOIP and reserves

### Problem 1 — OOIP and reserves
Data:  
- Area \(A = 480\) acres.  
- Net thickness \(h = 40\) ft.  
- Porosity \(\phi = 0.20\).  
- Initial water saturation \(S_{wi} = 0.25\).  
- \(B_{oi} = 1.25\) rb/STB.  
- Recovery factor \(RF = 30\%\).

Find: (a) OOIP, (b) recoverable reserves.

**Solution**  
(a)  
\[
N = \frac{7758 \cdot 480 \cdot 40 \cdot 0.20 \cdot (1 - 0.25)}{1.25}
\]
\[
= \frac{7758 \cdot 480 \cdot 40 \cdot 0.20 \cdot 0.75}{1.25}
\]
\[
= \frac{7758 \cdot 480 \cdot 40 \cdot 0.15}{1.25}
\]
\[
7758 \cdot 480 = 3{,}724{,}800
\]
\[
3{,}724{,}800 \cdot 40 = 148{,}992{,}000
\]
\[
148{,}992{,}000 \cdot 0.15 = 22{,}348{,}800
\]
\[
N = \frac{22{,}348{,}800}{1.25} = 17{,}879{,}040\ \text{STB} \approx 17.9\ \text{MMSTB}
\]

(b)  
\[
\text{Reserves} = 17.9 \times 0.30 = 5.37\ \text{MMSTB}
\]

***

### Problem 2 — Effect of recovery factor
Same OOIP = 17.9 MMSTB.  
Compare reserves for RF = 25%, 35%, and 45%.

**Solution**  
- RF = 25%: \(17.9 \times 0.25 = 4.48\ \text{MMSTB}\)  
- RF = 35%: \(17.9 \times 0.35 = 6.27\ \text{MMSTB}\)  
- RF = 45%: \(17.9 \times 0.45 = 8.06\ \text{MMSTB}\)

Shows how sensitive reserves are to recovery factor assumptions.

***

## Section 2 — Decline-curve analysis (simple)

### Problem 3 — Exponential decline EUR
Initial rate \(q_i = 1{,}200\) STB/day.  
Decline rate \(D = 0.0003\) per day (exponential).  
Assume economic limit is near zero for this exercise.

Find: (a) approximate EUR (cumulative to infinity), (b) rate after 5 years (1,825 days).

**Solution**  
(a)  
\[
N_p = \frac{q_i}{D} = \frac{1{,}200}{0.0003} = 4{,}000{,}000\ \text{STB} = 4.0\ \text{MMSTB}
\]

(b)  
\[
q(1825) = 1{,}200 \cdot e^{-0.0003 \times 1{,}825}
\]
\[
= 1{,}200 \cdot e^{-0.5475} \approx 1{,}200 \cdot 0.578 = 694\ \text{STB/day}
\]

***

### Problem 4 — Remaining life to economic limit (conceptual)
Same well: \(q_i = 1{,}200\) STB/day, \(D = 0.0003\)/day.  
Economic limit \(q_{\text{el}} = 100\) STB/day.

Find approximate time to reach economic limit.

Use:  
\[
q(t) = q_i e^{-D t} \Rightarrow
\frac{q_{\text{el}}}{q_i} = e^{-D t}
\]
\[
t = -\frac{1}{D} \ln\left(\frac{q_{\text{el}}}{q_i}\right)
\]

**Solution**  
\[
\frac{q_{\text{el}}}{q_i} = \frac{100}{1{,}200} = 0.08333
\]
\[
t = -\frac{1}{0.0003} \ln(0.08333)
\]
\[
\ln(0.08333) \approx -2.4849
\]
\[
t = \frac{2.4849}{0.0003} \approx 8{,}283\ \text{days} \approx 22.7\ \text{years}
\]

***

## Section 3 — Simple project economics

### Problem 5 — Revenue, OPEX, and annual cash flow
Assume:  
- Reserves = 6 MMSTB.  
- Average production = 1,800 STB/day.  
- Oil price = $75/STB.  
- Royalty = 12.5%.  
- Working interest = 100%.  
- OPEX = $18/STB.  
- CAPEX = $120 million.

Find: (a) annual revenue, (b) annual OPEX, (c) annual net cash flow (ignoring tax and time value).

**Solution**  
Annual production:  
\[
1{,}800 \times 365 = 657{,}000\ \text{STB/year}
\]

(a) Revenue:  
\[
657{,}000 \times 75 \times (1 - 0.125) = 657{,}000 \times 75 \times 0.875
\]
\[
657{,}000 \times 75 = 49{,}275{,}000
\]
\[
49{,}275{,}000 \times 0.875 = 43{,}115{,}625\ \text{USD/year} \approx 43.1\ \text{M$/yr}
\]

(b) OPEX:  
\[
657{,}000 \times 18 = 11{,}826{,}000\ \text{USD/year} \approx 11.8\ \text{M$/yr}
\]

(c) Net cash flow:  
\[
43.1 - 11.8 = 31.3\ \text{M$/year}
\]

***

### Problem 6 — Simple payback and breakeven price
From Problem 5: CAPEX = $120 million, annual net cash flow ≈ $31.3 million.

(a) Estimate simple payback period.  
(b) Estimate breakeven price (price at which annual revenue = annual OPEX, ignoring CAPEX and time value for this simple exercise).

**Solution**  
(a) Payback:  
\[
\frac{120}{31.3} \approx 3.8\ \text{years}
\]

(b) Breakeven price (operating breakeven):  
Let \(P\) = price ($/STB).  
Revenue = \(657{,}000 \times P \times 0.875\).  
Set Revenue = OPEX:

\[
657{,}000 \times P \times 0.875 = 11{,}826{,}000
\]
\[
P = \frac{11{,}826{,}000}{657{,}000 \times 0.875}
= \frac{11{,}826{,}000}{574{,}875}
\approx 20.6\ \text{$/STB}
\]

So at roughly **$20–21/bbl**, operating revenue covers OPEX (very simplified; real breakeven includes CAPEX, tax, discounting).

***

## Section 4 — Integrated reserves and economics cases

### Problem 7 — Comparing two development concepts

Concept A:  
- Reserves = 6 MMSTB.  
- CAPEX = $120 million.  
- OPEX = $18/STB.  
- Average production = 1,800 STB/day.

Concept B (more aggressive):  
- Reserves = 7 MMSTB (higher recovery via infill wells/EOR).  
- CAPEX = $160 million.  
- OPEX = $22/STB.  
- Average production = 2,200 STB/day.

Assume: price = $75/STB, royalty = 12.5%, WI = 100%.

(a) Compute annual net cash flow for each concept (as in Problem 5).  
(b) Compute simple payback for each.  
(c) Which looks better on a simple payback basis?

**Solution**  
Annual production:  
- A: \(1{,}800 \times 365 = 657{,}000\) STB/yr  
- B: \(2{,}200 \times 365 = 803{,}000\) STB/yr

Revenue factor: \((1 - 0.125) = 0.875\).

(a) Concept A:  
Revenue = \(657{,}000 \times 75 \times 0.875 = 43.1\ \text{M$/yr}\) (from Problem 5).  
OPEX = \(657{,}000 \times 18 = 11.8\ \text{M$/yr}\).  
Net cash flow = \(43.1 - 11.8 = 31.3\ \text{M$/yr}\).

Concept B:  
Revenue = \(803{,}000 \times 75 \times 0.875 = 803{,}000 \times 65.625 = 52.7\ \text{M$/yr (approx.)}\)  
OPEX = \(803{,}000 \times 22 = 17.7\ \text{M$/yr}\).  
Net cash flow = \(52.7 - 17.7 = 35.0\ \text{M$/yr}\).

(b) Payback:  
- A: \(120 / 31.3 \approx 3.8\) years.  
- B: \(160 / 35.0 \approx 4.6\) years.

(c) On a simple payback basis, **Concept A** is better (shorter payback), even though Concept B recovers more reserves and has higher annual cash flow. In real work, you would also consider NPV, IRR, risk, and strategic factors.

***

### Problem 8 — Impact of price change on project viability

From Problem 5 base case:  
- Annual production = 657,000 STB.  
- OPEX = $18/STB.  
- Royalty = 12.5%.  
- CAPEX = $120 million.

(a) Compute annual net cash flow at $60/STB and $90/STB.  
(b) Comment on how price affects project attractiveness.

**Solution**  
Revenue factor = \(0.875\).

At $60/STB:  
Revenue = \(657{,}000 \times 60 \times 0.875 = 657{,}000 \times 52.5 = 34.5\ \text{M$/yr}\).  
OPEX = 11.8 M$/yr.  
Net cash flow = \(34.5 - 11.8 = 22.7\ \text{M$/yr}\).  
Payback = \(120 / 22.7 \approx 5.3\) years.

At $90/STB:  
Revenue = \(657{,}000 \times 90 \times 0.875 = 657{,}000 \times 78.75 = 51.7\ \text{M$/yr}\).  
Net cash flow = \(51.7 - 11.8 = 39.9\ \text{M$/yr}\).  
Payback = \(120 / 39.9 \approx 3.0\) years.

(b) Higher price significantly increases cash flow and reduces payback, making the project more attractive. Lower price does the opposite and can push some projects below economic thresholds.

***

### Problem 9 — Reserves growth and economics

A field initially has 10 MMSTB 2P reserves. After infill drilling and improved reservoir management, 2P reserves increase to 13 MMSTB. Additional CAPEX = $40 million. Additional average production = 300 STB/day. Price = $75/STB, royalty = 12.5%, OPEX = $18/STB.

(a) Compute additional annual net cash flow.  
(b) Compute simple payback on the incremental investment.  
(c) Is this attractive on a simple payback basis (<5 years)?

**Solution**  
Additional annual production:  
\(300 \times 365 = 109{,}500\ \text{STB/yr}\).

Additional revenue:  
\(109{,}500 \times 75 \times 0.875 = 109{,}500 \times 65.625 = 7.19\ \text{M$/yr}\).

Additional OPEX:  
\(109{,}500 \times 18 = 1.97\ \text{M$/yr}\).

Additional net cash flow:  
\(7.19 - 1.97 = 5.22\ \text{M$/yr}\).

(b) Payback on incremental $40 million:  
\(40 / 5.22 \approx 7.7\) years.

(c) At ~7.7 years, this is **longer than 5 years**, so on a simple payback basis it is marginal or unattractive. In reality, NPV/IRR and strategic value (extended field life, infrastructure utilization) might still justify it.

***

## How to use this for interviews

- For reserves: be comfortable with the **volumetric equation structure** and the idea of **OOIP vs recoverable reserves**.  
- For decline curves: understand **exponential vs hyperbolic behavior** and how EUR is estimated.  
- For economics: be able to explain **NPV, IRR, payback, and breakeven** conceptually and do simple revenue/OPEX/payback calculations.
