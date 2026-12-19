# Foundation Lesson 11  
## Completions and production engineering basics

Completions turn a drilled well into a **controlled, safe, and efficient producer** (or injector). Production engineering then manages how fluids flow from the reservoir, through the wellbore, to surface facilities.

This lesson covers: completion objectives and types, key completion equipment, perforating basics, inflow performance (IPR), tubing performance and nodal analysis concept, artificial-lift overview, and common production problems. We will keep it practical and interview-focused.

***

## 1. From drilling to completion: the handover

Typical sequence:

```text
Drill production/reservoir section
       ↓
Log and evaluate reservoir (wireline/LWD, cores, tests)
       ↓
Run and cement production casing/liner
       ↓
Perforate or otherwise establish flow path into reservoir
       ↓
Install completion equipment (tubing, packer, safety valves, etc.)
       ↓
Install wellhead and Christmas tree
       ↓
Flow the well, test, and put on production/injection
```

The completion must:

- Provide a safe, controlled flow path.
- Protect casing and wellhead.
- Enable zonal control (isolate/select zones).
- Allow monitoring and intervention.
- Support artificial lift if needed.
- Minimize formation damage.

***

## 2. Completion objectives

| Objective | Why it matters |
|---|---|
| Safe pressure containment | Prevent uncontrolled flow; protect people, equipment, environment |
| Controlled flow path | Manage rate, pressure, sand, water, and gas production |
| Zonal isolation/selectivity | Produce/inject specific zones; shut off unwanted water/gas |
| Reservoir protection | Minimize damage during completion and workover |
| Monitoring and intervention | Enable logging, testing, stimulation, and repairs |
| Artificial-lift readiness | Allow ESP, gas lift, rod pump, etc., if required |
| Long-term integrity | Corrosion/scale management, reliable barriers over field life |

***

## 3. Completion types (high level)

### By flow path

| Type | Description | Typical use |
|---|---|---|
| Open-hole completion | No cemented/perforated casing across reservoir; screen or barefoot | Carbonates, some sandstones, horizontal wells |
| Cased-hole completion | Casing cemented across reservoir; flow via perforations | Most conventional wells |
| Gravel-pack completion | Sand control with gravel pack and screens | Unconsolidated sandstone reservoirs |
| Frac-pack completion | Hydraulic fracturing + gravel pack | High-rate, unconsolidated sands |

### By zone configuration

| Type | Description |
|---|---|
| Single-zone completion | One reservoir interval produced at a time |
| Multizone completion | Multiple intervals produced/injected, often with packers and flow-control devices |
| Intelligent completion | Downhole sensors and controllable valves for real-time zonal control |

### By well type

- Vertical/deviated wells  
- Horizontal/multilateral wells  
- Injectors (water, gas, CO₂)  
- Observation/monitor wells  

***

## 4. Key completion equipment

```text
Surface: Christmas tree (valves, chokes, controls)
   ↓
Wellhead
   ↓
Tubing (production conduit inside casing)
   ↓
Packer (isolates annulus, supports tubing)
   ↓
Safety valves (SCSSV, subsurface safety valve)
   ↓
Flow-control devices (chokes, sleeves, ICVs)
   ↓
Perforations / screens / gravel pack
   ↓
Reservoir
```

### Tubing

- Provides the main production/injection conduit.  
- Sized for expected rates, pressure, artificial lift, and erosion limits.  
- Materials selected for corrosion, pressure, and temperature.

### Packers

- Isolate tubing–casing annulus.  
- Provide pressure barrier and zonal isolation.  
- Support tubing weight (in some configurations).  
- Types: permanent, retrievable, hydraulic, mechanical.

### Safety valves

- Subsurface safety valve (SCSSV): closes automatically on loss of surface control to prevent uncontrolled flow.  
- Often required by regulation for offshore and many onshore wells.

### Flow-control and monitoring

- Surface chokes (fixed or adjustable).  
- Downhole chokes/ICVs (intelligent completions).  
- Gauges (pressure, temperature, flow).  
- Sliding sleeves for zone selection or circulation.

### Sand control (when required)

| Method | Description |
|---|---|
| Screens | Mechanical barrier to sand; used in open hole or cased hole |
| Gravel pack | Gravel placed around screen to stabilize formation sand |
| Frac pack | Combine hydraulic fracturing and gravel packing |
| Chemical consolidation | Resin treatments to bind sand grains (specific applications) |

***

## 5. Perforating basics

Perforating creates holes through casing and cement into the reservoir to allow flow.

| Aspect | Key points |
|---|---|
| Perforating guns | Shaped charges fired by wireline, tubing-conveyed, or coiled-tubing methods |
| Shot density | Shots per foot/meter; affects inflow and skin |
| Penetration depth | How far charges penetrate into formation |
| Underbalance vs overbalance | Pressure difference during perforating; affects cleanup and damage |
| Phasing | Angular arrangement of shots around the wellbore |

Good perforating design balances:

- Inflow improvement (more/better perforations).  
- Formation damage (shock, debris, cleanup).  
- Operational constraints (pressure, safety, cost).

***

## 6. Inflow performance: IPR and productivity index

### Productivity Index (PI)

For single-phase oil (simplified):

\[
J = \frac{q_o}{\bar{p} - p_{wf}}
\]

Where:

- \(J\) = productivity index (STB/day/psi).  
- \(q_o\) = oil rate (STB/day).  
- \(\bar{p}\) = average reservoir pressure (psi).  
- \(p_{wf}\) = flowing bottomhole pressure (psi).

Higher \(J\) means the well can produce more at the same drawdown.

### Inflow Performance Relationship (IPR)

IPR shows how rate varies with \(p_{wf}\).

- **Undersaturated oil (single-phase):** often approximated as linear (Darcy flow).  
- **Saturated oil (gas comes out of solution):** nonlinear; commonly modeled with **Vogel’s equation**:

\[
\frac{q_o}{q_{o,\max}} =
1 - 0.2 \left(\frac{p_{wf}}{\bar{p}}\right)
- 0.8 \left(\frac{p_{wf}}{\bar{p}}\right)^2
\]

Where \(q_{o,\max}\) is the theoretical rate at \(p_{wf} = 0\).

For gas wells, deliverability is often described with:

- Backpressure equation: \(q_g = C (\bar{p}^2 - p_{wf}^2)^n\)  
- Or pseudo-pressure methods in more advanced work.

***

## 7. Tubing performance and nodal analysis concept

### Tubing Performance Relationship (TPR) / VLP

TPR (or Vertical Lift Performance, VLP) describes the pressure required at the bottomhole to lift fluids to surface at a given rate.

Factors affecting TPR:

- Tubing size and roughness.  
- Fluid properties (oil, gas, water; GOR; viscosity).  
- Flow regime (bubble, slug, churn, mist).  
- Surface pressure (wellhead pressure).  
- Deviation and depth.

Higher rates generally require higher bottomhole pressure to overcome friction and lift.

### Nodal analysis (systems analysis)

Nodal analysis finds the operating point where **inflow (IPR)** equals **outflow (TPR/VLP)**.

```text
Bottomhole pressure
       ↑
TPR    │\
       │ \
       │  ● Operating point (IPR = TPR)
IPR    │ /
       │/
       └────────────→ Rate
```

Steps (conceptual):

1. Build IPR for current reservoir conditions.  
2. Build TPR for a given tubing size, fluid, and wellhead pressure.  
3. Intersection gives expected rate and \(p_{wf}\).  
4. Repeat for different tubing sizes, chokes, or artificial-lift options to optimize.

Nodal analysis is used to:

- Select tubing size.  
- Evaluate choke changes.  
- Design artificial lift.  
- Diagnose production problems.  
- Plan workovers and stimulation.

***

## 8. Artificial lift overview

When reservoir energy is insufficient for natural flow, artificial lift is used.

| Method | Typical application | Key points |
|---|---|---|
| Gas lift | Medium–high rate wells, offshore, deviated/horizontal | Gas injected into annulus/tubing to reduce fluid density; flexible, good for sand/gas |
| ESP (Electrical Submersible Pump) | High-rate wells, low PI, waterflood producers | High capacity, sensitive to solids/gas, requires power cable |
| Sucker-rod pump (beam pump) | Onshore, moderate/low rate, mature fields | Simple, robust, widely used; limited in deviated wells |
| Progressive Cavity Pump (PCP) | Viscous oil, moderate solids | Good for heavy oil and some solids; limited depth/temperature |
| Hydraulic pumping | Remote or difficult wells | Surface hydraulic power; specialized equipment |
| Plunger lift | Gas wells with liquid loading | Intermittent lift using gas energy and plunger |

Selection depends on:

- Reservoir drive and pressure.  
- Expected rates and GOR.  
- Fluid properties (viscosity, sand, scale, corrosion).  
- Well geometry and location.  
- Economics and reliability.

***

## 9. Production problems and diagnostics

Common issues:

| Problem | Typical signs | Typical responses |
|---|---|---|
| Declining rate/pressure | Lower production at same choke; falling reservoir pressure | Reservoir management, infill drilling, EOR, artificial lift |
| Water breakthrough | Rising water cut, changing chemistry | Zone isolation, water shut-off, completion changes, reservoir management |
| Gas coning / high GOR | Increasing GOR, gas slugging | Rate management, completion changes, gas handling upgrades |
| Sand production | Sand at surface, erosion, equipment wear | Sand control completions, rate limits, chemical consolidation |
| Scale/wax/asphaltene | Pressure changes, restrictions, equipment fouling | Chemical treatment, mechanical removal, thermal methods, inhibition |
| Corrosion | Metal loss, leaks, equipment failure | Material selection, inhibitors, coatings, monitoring |
| Liquid loading in gas wells | Intermittent production, high tubing pressure, slugging | Plunger lift, gas lift, smaller tubing, deliquification strategies |

Diagnostics tools include:

- Production logging (PLT).  
- Pressure gauges (permanent or temporary).  
- Fluid sampling and analysis.  
- Nodal analysis updates.  
- Surveillance data (rates, pressures, water cut, GOR).

***

## 10. Interview-ready explanations

### “What is the purpose of a completion?”

> The completion provides a safe, controlled flow path between the reservoir and surface. It isolates zones, protects casing and wellhead, enables monitoring and intervention, supports artificial lift if needed, and minimizes formation damage while maintaining long-term well integrity.

### “Explain IPR and TPR.”

> IPR (inflow performance relationship) describes how much fluid the reservoir can deliver to the wellbore at different bottomhole pressures. TPR (tubing performance relationship) describes how much bottomhole pressure is required to lift fluids to surface at different rates through a given tubing and wellhead configuration. The intersection of IPR and TPR gives the expected production rate and bottomhole pressure.

### “What is productivity index?”

> Productivity index is the ratio of production rate to drawdown pressure. It measures how efficiently a well can produce from the reservoir. Higher PI means more production for the same pressure drawdown.

### “Name three artificial-lift methods and when they are used.”

> Gas lift is used for medium to high-rate wells, especially offshore and deviated wells. ESPs are used for high-rate, low-PI wells and waterflood producers. Sucker-rod pumps are common for onshore, moderate to low-rate wells in mature fields.

### “What are common production problems?”

> Declining rate and pressure, water breakthrough and high water cut, increasing GOR or gas coning, sand production, scale/wax/asphaltene deposition, corrosion, and liquid loading in gas wells. These are managed through reservoir management, completion changes, artificial lift, chemical/mechanical treatments, and surveillance.

***

## Quick practice questions

1. What is the main difference between open-hole and cased-hole completions?  
2. What does a packer do?  
3. Define productivity index.  
4. What does nodal analysis find?  
5. Name two signs of water breakthrough.  

### Short answers

1. Open-hole completions flow directly from the reservoir into the wellbore without perforated casing across the reservoir; cased-hole completions flow through perforations in cemented casing.  
2. A packer isolates the tubing–casing annulus, provides zonal isolation, and can support tubing weight.  
3. Productivity index is production rate divided by drawdown pressure (rate per psi of drawdown).  
4. Nodal analysis finds the operating point where inflow (IPR) equals outflow (TPR/VLP), giving expected rate and bottomhole pressure.  
5. Rising water cut, changes in water chemistry/salinity, increased water handling at surface, and sometimes pressure/rate changes.

***
