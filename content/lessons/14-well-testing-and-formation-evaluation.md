# Foundation Lesson 14  
## Well testing and formation evaluation basics

Well testing and formation evaluation answer the key questions:  
- Does this zone contain movable hydrocarbons?  
- How much can it flow?  
- What are the reservoir pressure, permeability, and boundaries?  
- Is the well damaged or stimulated?

This lesson covers: formation-evaluation data sources, drillstem tests (DST), pressure-buildup and drawdown concepts, permeability and skin from well tests, integration with logs/cores, and simple interpretation cases. We will keep it conceptual and interview-focused, with a few basic calculations.

***

## 1. Formation evaluation: the big picture

Formation evaluation (FE) combines all subsurface data to characterize the reservoir.

| Data source | Main contribution |
|---|---|
| Mud logging | Lithology, gas shows, drilling parameters, shows evaluation |
| Wireline logs | Continuous measurements of GR, resistivity, density, neutron, sonic, etc. |
| LWD/MWD | Real-time logs and directional data while drilling |
| Core (conventional & sidewall) | Direct rock samples for porosity, permeability, saturation, SCAL |
| Formation pressure tests (MDT/RFT) | Pressure gradients, fluid contacts, mobility |
| Well tests (DST, buildup, drawdown, interference) | Dynamic reservoir behavior: pressure, permeability, skin, boundaries |
| Production data | Long-term performance, decline, water/gas breakthrough |

The goal is to integrate all these into a consistent reservoir model for reserves, completion design, and field development.

***

## 2. Drillstem testing (DST)

A drillstem test is a temporary completion run on drillpipe or tubing to evaluate a zone before permanent completion.

### 2.1 Typical DST objectives

- Measure reservoir pressure.  
- Obtain flow rates and fluid samples.  
- Estimate productivity (PI).  
- Evaluate damage/stimulation (skin).  
- Determine fluid contacts (oil/water/gas).  
- Assess reservoir continuity and boundaries.

### 2.2 Basic DST sequence (conceptual)

```text
Run DST tool on drillpipe/tubing
       ↓
Set packer (isolates annulus)
       ↓
Open flow valve → flow period(s)
       ↓
Close valve → shut-in (buildup) period(s)
       ↓
Recover fluids, measure pressures and rates
       ↓
Retrieve tool and analyze data
```

A typical DST may include:

- Initial flow period (cleanup).  
- Initial buildup (pressure recovery).  
- Main flow period at controlled rates.  
- Final buildup (for detailed analysis).

### 2.3 DST data and interpretation

From DST, engineers estimate:

- **Initial reservoir pressure** (from buildup).  
- **Flowing bottomhole pressure** during flow periods.  
- **Productivity index** (rate vs drawdown).  
- **Permeability** and **skin** (from pressure-transient analysis).  
- **Fluid type** and properties (from samples).  
- **Boundaries** (faults, no-flow boundaries, aquifer support) from pressure behavior.

***

## 3. Pressure-transient testing: buildup and drawdown

Well testing analyzes how pressure changes with time when flow rate changes.

### 3.1 Drawdown test

- Well starts producing at a known rate.  
- Bottomhole pressure declines with time.  
- Pressure response is analyzed to estimate reservoir properties.

Used less often than buildup in exploration/appraisal because it requires a completed well producing at stable rates.

### 3.2 Pressure-buildup test

- Well has been producing at a known rate.  
- Well is shut in.  
- Bottomhole pressure builds up toward reservoir pressure.  
- Pressure vs time is analyzed.

Buildup tests are common in exploration, appraisal, and production wells to estimate:

- Average reservoir pressure.  
- Permeability-thickness (\(kh\)).  
- Skin factor.  
- Reservoir boundaries and drainage area.

***

## 4. Key well-test concepts

### 4.1 Pressure derivative and flow regimes

In modern well-test analysis, pressure and pressure derivative are plotted vs time on log–log scales.

Typical flow regimes:

| Flow regime | Description |
|---|---|
| Wellbore storage | Early time; pressure response dominated by wellbore fluid expansion/compression |
| Radial flow (infinite-acting) | Middle time; pressure transient moves outward in radial pattern; used to estimate \(kh\) and skin |
| Boundary-dominated flow | Late time; pressure feels reservoir boundaries; used to estimate drainage area and boundary types |

Identifying these regimes is key to correct interpretation.

### 4.2 Permeability from well test

For a vertical well in radial flow, a simplified relationship (conceptual) is:

\[
k \propto \frac{q \mu B}{h \cdot m}
\]

Where:

- \(k\) = permeability.  
- \(q\) = flow rate.  
- \(\mu\) = viscosity.  
- \(B\) = formation volume factor.  
- \(h\) = net thickness.  
- \(m\) = slope of the straight line on a semi-log plot of pressure vs time (in radial flow).

Exact equations depend on units and test type, but the concept is: **higher permeability → smaller pressure change for a given rate**.

### 4.3 Skin factor

Skin (\(s\)) quantifies additional pressure drop (or reduction) near the wellbore compared with an ideal well.

| Skin value | Meaning |
|---:|---|
| Positive (\(s > 0\)) | Formation damage or flow restriction near wellbore |
| Zero (\(s = 0\)) | Near-ideal wellbore condition |
| Negative (\(s < 0\)) | Stimulated well (e.g., acidized or fractured) |

High positive skin reduces productivity; negative skin enhances it.

### 4.4 Reservoir boundaries

Late-time pressure behavior can indicate:

- **No-flow boundaries** (sealing faults, pinch-outs).  
- **Constant-pressure boundaries** (strong aquifer, gas cap).  
- **Drainage area size and shape**.

This helps in reservoir modeling, well spacing, and development planning.

***

## 5. Integration with logs, cores, and pressure data

Well tests do not stand alone. They are integrated with other FE data.

### 5.1 Logs

- **Gamma ray, resistivity, density, neutron, sonic**: lithology, porosity, saturation.  
- **Image logs**: fractures, bedding, breakouts.  
- **NMR**: pore-size distribution, permeability index, fluid typing.

Logs identify potential reservoir intervals and fluid contacts.

### 5.2 Cores

- **Routine core analysis (RCA)**: porosity, permeability, saturation.  
- **Special core analysis (SCAL)**: relative permeability, capillary pressure, wettability.

Core gives direct rock properties at specific depths; well tests give average behavior over a larger volume.

### 5.3 Formation pressure tests (MDT/RFT)

- Measure pressure at multiple depths.  
- Define pressure gradients for oil, gas, and water.  
- Identify fluid contacts (GOC, OWC).  
- Estimate mobility (permeability/viscosity) from pretests.

These help calibrate well-test interpretations and reservoir models.

### 5.4 Consistency checks

Good formation evaluation checks for consistency:

- Do log-derived net pay and core permeability match well-test \(kh\)?  
- Does DST pressure align with MDT gradients?  
- Do fluid contacts from logs, cores, and tests agree?  
- Does well-test skin match completion quality and damage indicators?

Inconsistencies often reveal important insights (e.g., fractures, compartments, or damage).

***

## 6. Simple well-test calculations (conceptual)

### 6.1 Productivity index from a DST

For a single-phase oil test (simplified):

\[
J = \frac{q_o}{\bar{p} - p_{wf}}
\]

Where:

- \(J\) = productivity index (STB/day/psi).  
- \(q_o\) = oil rate (STB/day).  
- \(\bar{p}\) = average reservoir pressure (psi).  
- \(p_{wf}\) = flowing bottomhole pressure (psi).

### 6.2 Skin effect on drawdown (conceptual)

For radial flow, drawdown is increased by skin:

\[
\Delta p \propto q \left[ \ln\left(\frac{r_e}{r_w}\right) + s \right]
\]

Where:

- \(r_e\) = drainage radius.  
- \(r_w\) = wellbore radius.  
- \(s\) = skin factor.

Higher skin → higher pressure drop for the same rate → lower productivity.

***

## 7. Well-test scenarios and interpretation logic

### 7.1 Exploration well with good pressure but low rate

Observations:

- DST shows high initial reservoir pressure.  
- Flow rate is lower than expected from logs and core.  
- Well-test analysis indicates high positive skin.

Interpretation:

- Reservoir quality may be good, but the well is damaged (mud invasion, completion damage).  
- Stimulation (acid, matrix treatment, or frac) may improve productivity.

### 7.2 Appraisal well with lower pressure than expected

Observations:

- First exploration well had high pressure.  
- Appraisal well shows significantly lower pressure at similar depth.  
- Logs and core show similar rock quality.

Interpretation:

- Possible compartmentalization (faults or barriers separating reservoir volumes).  
- May require separate development strategies for each compartment.

### 7.3 Production well with increasing skin over time

Observations:

- Initial well test: low or moderate skin.  
- Later well test: skin has increased significantly.  
- Rate has declined more than expected from reservoir pressure decline.

Interpretation:

- Possible formation damage (scale, asphaltenes, fines migration).  
- Completion or near-wellbore issues (perforation plugging, gravel-pack damage).  
- May require cleanup, stimulation, or workover.

***

## 8. Interview-ready explanations

### “What is the purpose of well testing?”

> Well testing measures how reservoir pressure responds to changes in flow rate. It provides dynamic information on reservoir pressure, permeability, skin, boundaries, and productivity. This complements static data from logs and cores and is essential for reserves estimation, completion design, and field development planning.

### “Explain the difference between a drawdown and a buildup test.”

> In a drawdown test, the well starts producing at a known rate and bottomhole pressure declines with time. In a buildup test, the well has been producing and is then shut in; bottomhole pressure builds up toward reservoir pressure. Buildup tests are more common in exploration and appraisal because they can be done on wells that are not yet on long-term production.

### “What does skin factor represent?”

> Skin factor quantifies the additional pressure drop or improvement near the wellbore compared with an ideal well. Positive skin indicates damage or flow restriction, zero skin indicates near-ideal conditions, and negative skin indicates stimulation such as acidizing or fracturing.

### “How do well tests integrate with logs and cores?”

> Logs identify potential reservoir intervals and fluid contacts, cores provide direct rock properties like porosity and permeability, and well tests give average reservoir behavior over a larger volume, including permeability-thickness, skin, and boundaries. Together they form a consistent reservoir model.

### “What can pressure-buildup analysis tell you?”

> It can estimate average reservoir pressure, permeability-thickness, skin factor, drainage area, and boundary types (no-flow or constant-pressure boundaries). This information is critical for understanding reservoir performance and planning development.

***

## Quick practice questions

1. Name three data sources used in formation evaluation.  
2. What is a drillstem test (DST)?  
3. What is the main difference between drawdown and buildup tests?  
4. What does a positive skin factor indicate?  
5. Why integrate well-test results with logs and cores?  

### Short answers

1. Mud logging, wireline logs, LWD/MWD, cores, formation pressure tests, well tests, production data.  
2. A temporary test on drillpipe/tubing using a packer and flow/shut-in periods to measure reservoir pressure, flow rates, fluid samples, and estimate productivity, permeability, and skin.  
3. Drawdown: well starts producing and pressure declines. Buildup: well is shut in after production and pressure recovers.  
4. Formation damage or flow restriction near the wellbore, reducing productivity.  
5. Because each data type covers different scales and aspects; integration ensures a consistent and reliable reservoir model for decisions on completion, reserves, and development.

***
