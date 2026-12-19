# Foundation Lesson 15  
## Reserves, resources, and petroleum economics basics

Reserves and resources answer: **how much oil and gas is there, and how much can we realistically produce?**  
Petroleum economics answers: **is it profitable, and under what conditions?**

This lesson covers: resources vs reserves, PRMS-style categories (1P/2P/3P), volumetric and decline-based reserves concepts, recovery factors, and key economic metrics (CAPEX, OPEX, NPV, IRR, breakeven). We will keep it practical and interview-focused.

***

## 1. Resources vs reserves

| Term | Meaning |
|---|---|
| **Resources** | Total quantities of petroleum that exist in the Earth’s crust, discovered and undiscovered, whether recoverable or not |
| **Reserves** | Discovered, recoverable quantities that are **commercially producible** under current conditions (technology, prices, contracts, regulations) |

All reserves are resources, but not all resources are reserves.

***

## 2. PRMS-style categories (1P, 2P, 3P)

The industry commonly follows the **Petroleum Resources Management System (PRMS)** framework.

### 2.1 Resource classes

| Class | Meaning |
|---|---|
| **Reserves** | Discovered, commercially recoverable under current conditions |
| **Contingent resources** | Discovered but not yet commercial (e.g., needs better price, technology, infrastructure, or approvals) |
| **Prospective resources** | Undiscovered; associated with prospects that may or may not contain accumulations |

### 2.2 Reserves categories (uncertainty)

| Category | Confidence | Typical meaning |
|---|---|---|
| **1P (Proved)** | High confidence (≥90% probability of being exceeded, P90) | Expected to be recoverable under current conditions |
| **2P (Proved + Probable)** | Best estimate (≥50% probability, P50) | 1P + additional volumes with lower confidence but still likely |
| **3P (Proved + Probable + Possible)** | Low confidence (≥10% probability, P10) | Includes more speculative volumes |

Interview-friendly summary:

- **1P:** conservative, high-confidence reserves.  
- **2P:** best-estimate reserves (most commonly used for project economics).  
- **3P:** optimistic, includes possible additional volumes.

***

## 3. Volumetric reserves estimation (conceptual)

For oil, a simple volumetric equation is:

\[
N = \frac{7758 \cdot A \cdot h \cdot \phi \cdot (1 - S_{wi})}{B_{oi}}
\]

Where:

- \(N\) = original oil in place (STB).  
- \(7758\) = conversion factor (acre-ft to barrels).  
- \(A\) = area (acres).  
- \(h\) = net thickness (ft).  
- \(\phi\) = porosity (decimal).  
- \(S_{wi}\) = initial water saturation (decimal).  
- \(B_{oi}\) = initial oil formation volume factor (rb/STB).

This gives **oil in place**, not reserves.

**Recoverable oil (reserves)** is:

\[
\text{Reserves} = N \times RF
\]

Where \(RF\) = recovery factor (decimal).

### 3.1 Recovery factor

Recovery factor depends on:

- Reservoir drive mechanism (solution gas, gas cap, water drive, etc.).  
- Rock and fluid properties (permeability, viscosity, heterogeneity).  
- Well placement, spacing, and completion quality.  
- Use of secondary/tertiary recovery (waterflood, gas injection, EOR).  
- Economics and technology.

Typical ranges (very approximate):

- Light oil, strong water drive: 30–50%+.  
- Solution-gas drive: 10–30%.  
- Heavy oil: 5–20% (unless thermal/EOR is used).  
- Gas condensate: 30–60%+ depending on pressure maintenance.

***

## 4. Decline-curve analysis (DCA) basics

Decline-curve analysis uses historical production data to forecast future production and estimate reserves.

### 4.1 Decline types

| Decline type | Behavior |
|---|---|
| **Exponential** | Constant percentage decline per time period |
| **Hyperbolic** | Decline rate decreases with time (most common in unconventional wells) |
| **Harmonic** | Special case of hyperbolic; strong late-time tail |

Simple exponential decline (conceptual):

\[
q(t) = q_i \cdot e^{-D t}
\]

Where:

- \(q(t)\) = rate at time \(t\).  
- \(q_i\) = initial rate.  
- \(D\) = decline rate (1/time).  
- \(t\) = time.

Cumulative production over time can be integrated from the decline curve to estimate **EUR (estimated ultimate recovery)**.

### 4.2 Using DCA for reserves

Steps (conceptual):

1. Plot historical rate vs time.  
2. Fit a decline model (exponential, hyperbolic).  
3. Forecast future rate until economic limit (minimum rate where revenue covers operating cost).  
4. Integrate rate over time to get cumulative production.  
5. Add past production to forecasted future production → EUR (reserves + already produced).

DCA is widely used in unconventional shale wells and mature fields where pressure data may be limited.

***

## 5. Material balance and simulation (high level)

### 5.1 Material balance

Material balance applies conservation of mass to the reservoir:

\[
\text{Initial fluids in place} + \text{Influx} = \text{Produced fluids} + \text{Remaining fluids} + \text{Expansion effects}
\]

Used to estimate:

- Original oil/gas in place.  
- Water influx.  
- Gas-cap size.  
- Drive mechanism.  
- Future pressure and recovery.

### 5.2 Reservoir simulation

Reservoir simulators solve flow equations on a grid to model:

- Pressure and saturation changes over time.  
- Well performance.  
- Waterflood, gas injection, EOR.  
- Different development scenarios (well count, placement, rates).

Simulation helps optimize field development and estimate reserves under different strategies.

***

## 6. Petroleum economics basics

### 6.1 Cost categories

| Cost type | Examples |
|---|---|
| **CAPEX (capital expenditure)** | Exploration, drilling, completion, facilities, pipelines |
| **OPEX (operating expenditure)** | Lifting costs, maintenance, chemicals, power, personnel, workovers |
| **Fiscal costs** | Royalties, taxes, profit oil/gas shares (in production-sharing contracts) |

### 6.2 Revenue

\[
\text{Revenue} = \text{Production rate} \times \text{Price} \times \text{Working interest} \times (1 - \text{Royalty})
\]

(Details depend on contract type: concession, PSA, service contract, etc.)

### 6.3 Key economic metrics

| Metric | Meaning |
|---|---|
| **NPV (Net Present Value)** | Present value of future cash flows minus investment; positive NPV means value-creating |
| **IRR (Internal Rate of Return)** | Discount rate at which NPV = 0; measure of project return |
| **Payback period** | Time to recover initial investment from cash flow |
| **Breakeven price** | Oil/gas price at which NPV = 0 (or profit = 0) for the project |
| **Unit development cost** | CAPEX + OPEX per barrel of reserves or production |

Companies typically require:

- Positive NPV at a target discount rate.  
- IRR above a hurdle rate.  
- Acceptable payback period and risk profile.

***

## 7. Simple reserves and economics examples

### 7.1 Volumetric reserves example

Data:

- Area \(A = 640\) acres.  
- Net thickness \(h = 50\) ft.  
- Porosity \(\phi = 0.18\).  
- Initial water saturation \(S_{wi} = 0.25\).  
- \(B_{oi} = 1.20\) rb/STB.  
- Recovery factor \(RF = 35\%\).

Original oil in place:

\[
N = \frac{7758 \cdot 640 \cdot 50 \cdot 0.18 \cdot (1 - 0.25)}{1.20}
\]

\[
N = \frac{7758 \cdot 640 \cdot 50 \cdot 0.18 \cdot 0.75}{1.20}
\approx 27.9\ \text{MMSTB}
\]

Recoverable reserves:

\[
\text{Reserves} = 27.9 \times 0.35 \approx 9.8\ \text{MMSTB}
\]

### 7.2 Simple economics example

Assume:

- Reserves = 10 MMSTB.  
- Average production over life = 2,000 STB/day.  
- Average oil price = $80/STB.  
- Royalty = 10%.  
- Working interest = 100%.  
- OPEX = $20/STB.  
- CAPEX = $150 million.

Annual production (approx.):

\[
2{,}000 \times 365 = 730{,}000\ \text{STB/year}
\]

Annual revenue:

\[
730{,}000 \times 80 \times (1 - 0.10) = 730{,}000 \times 72 = 52.56\ \text{million USD/year}
\]

Annual OPEX:

\[
730{,}000 \times 20 = 14.6\ \text{million USD/year}
\]

Annual net cash flow (ignoring tax/time value):

\[
52.56 - 14.6 = 37.96\ \text{million USD/year}
\]

Simple payback (very rough):

\[
\frac{150}{37.96} \approx 4.0\ \text{years}
\]

In reality, NPV/IRR would be calculated with a production profile, price forecast, tax, and discount rate.

***

## 8. Interview-ready explanations

### “What is the difference between resources and reserves?”

> Resources are the total quantities of petroleum in the Earth, including undiscovered and non-commercial amounts. Reserves are the discovered, recoverable quantities that are commercially producible under current technology, prices, and regulations.

### “Explain 1P, 2P, and 3P reserves.”

> 1P (proved) reserves have high confidence, typically at least a 90% chance of being exceeded. 2P (proved + probable) is the best estimate, with at least a 50% chance. 3P (proved + probable + possible) is more optimistic, with at least a 10% chance. 2P is often used for project economics.

### “How is volumetric reserves estimation done?”

> You estimate original oil in place using area, net thickness, porosity, water saturation, and formation volume factor in a volumetric equation. Then you apply a recovery factor to convert oil in place into recoverable reserves.

### “What is decline-curve analysis?”

> Decline-curve analysis uses historical production data to fit a decline model (exponential, hyperbolic, or harmonic) and forecast future production. Integrating the rate over time gives estimated ultimate recovery, which is used for reserves estimation.

### “What economic metrics are used to evaluate a project?”

> Common metrics include NPV (net present value), IRR (internal rate of return), payback period, breakeven price, and unit development cost. A project is typically accepted if it has positive NPV at a target discount rate and IRR above the company’s hurdle rate.

***

## Quick practice questions

1. What is the difference between 1P and 2P reserves?  
2. Name two factors that affect recovery factor.  
3. What does decline-curve analysis use as its main input?  
4. Define NPV in simple terms.  
5. What is breakeven price?  

### Short answers

1. 1P (proved) reserves have high confidence (P90), while 2P (proved + probable) is the best estimate (P50) and includes additional volumes with lower confidence.  
2. Reservoir drive mechanism, rock and fluid properties, well placement and spacing, use of EOR, technology, and economics.  
3. Historical production rate vs time.  
4. NPV is the present value of future cash flows minus the initial investment; positive NPV means the project adds value.  
5. Breakeven price is the oil or gas price at which the project’s NPV is zero (or profit is zero), meaning revenues just cover costs and required return.

***
