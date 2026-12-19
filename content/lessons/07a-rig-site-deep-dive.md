# Foundation Lesson 7A — Rig-site deep dive

Yes. Since you want to work at a rig site, we should go much deeper into Lesson 7 before moving on. You need to understand not only what a rig component is, but also **what operation is happening, which parameters matter, what abnormal trends may indicate, who is responsible, and how to communicate safely on a live wellsite**.

We will expand Lesson 7 into a dedicated **Rig-Site Drilling Operations Track**. The IADC drilling-practices material treats topics such as drilling dysfunctions, connections, torque and drag, reaming, hole cleaning, tripping, wellbore instability, and lost circulation as core operational knowledge for drilling personnel.[1]

## Rig-site learning track

We will study these parts before moving to advanced drilling fluids and well control:

| Part | Topic | What you will learn |
|---|---|---|
| 7A | Rig-site workflow and crew | How a rig operates during a normal shift; roles and communication |
| 7B | Drillstring and BHA in depth | Every BHA component, purpose, placement, and failure risk |
| 7C | Drilling parameters | WOB, RPM, torque, ROP, SPP, flow rate, hookload, ECD, pits, and flow-out |
| 7D | Drilling-fluid circulation and hole cleaning | How cuttings travel, why cuttings beds form, effects of poor cleaning |
| 7E | Connections, tripping, reaming, and backreaming | What happens when adding pipe or moving drillstring in/out of hole |
| 7F | Casing-running and cementing operations | Pipe handling, casing strings, centralizers, cement job basics |
| 7G | Drilling problems and dysfunctions | Stuck pipe, lost circulation, washout, bit balling, vibration, torque/drag |
| 7H | Wellsite reporting and professional communication | Daily drilling reports, handovers, technical vocabulary, escalation language |
| 7I | Rig-site HSE and well-control awareness | Barriers, permits, dropped objects, H₂S, lifting, stop-work authority, kick indicators |

Today, we will begin with **Part 7A: Rig-site workflow, crew roles, and live drilling operations**.

> Do not try to independently perform rig procedures based on theory. A rig is a high-risk worksite. Learn the concepts now; perform activities later only under competent supervision, approved procedures, permit requirements, and site training.

## 7A. How a rig works daily

### The rig is a continuous operation

A drilling rig usually operates 24 hours per day in shifts or “tours.” The rig does not simply drill continuously. It alternates between drilling, making connections, circulating, reaming, tripping, running casing, cementing, logging, testing, maintenance, and waiting on weather/logistics or other services.

A simplified work cycle looks like this:

```text
Pre-tour handover
       ↓
Safety meeting / toolbox talk
       ↓
Review drilling program and current operation
       ↓
Drill ahead
       ↓
Make connection
       ↓
Drill ahead
       ↓
Monitor hole condition and returns
       ↓
Reach section TD
       ↓
Condition hole / circulate / wiper trip if required
       ↓
Pull out of hole
       ↓
Run casing and cement
       ↓
Drill out and start next hole section
```

### Typical pre-tour handover

At the beginning of a shift, the incoming crew needs to understand the current well status.

A proper handover may include:

- Current depth: MD and TVD.
- Current hole section and bit size.
- Current operation: drilling, circulating, reaming, tripping, casing, cementing, logging, etc.
- BHA and bit currently in the hole.
- Mud weight and key mud properties.
- Pump rate and standpipe pressure.
- Current WOB, RPM, torque, and ROP.
- Hole-cleaning status.
- Torque-and-drag trend.
- Any losses, gains, tight spots, gas shows, or instability.
- Directional survey information.
- Current safety hazards and SIMOPS.
- Planned next operation.
- Equipment under maintenance or out of service.

A good field engineer does not just listen to numbers. They connect the numbers to the operation.

For example:

> “We are drilling 8½-inch hole at 10,200 ft MD. Current mud weight is 11.8 ppg. We have increased torque and drag compared with the trend, so the team is monitoring hole cleaning and restricting parameters within the drilling program. The plan is to drill to section TD, circulate clean, conduct the required hole-conditioning operation, pull out, then run and cement 7-inch casing.”

That is the kind of summary you should eventually be able to understand and communicate.

## Rig crew and service-company roles

Exact job titles and responsibilities differ by rig contractor, operator, country, and company procedure. But this is the common operational structure.

| Role | Employer type | Main responsibility |
|---|---|---|
| Company representative / drilling supervisor | Operator | Represents well owner; oversees execution against drilling program, cost, safety, and technical objectives |
| Drilling engineer | Operator / office or rig support | Designs well program, monitors performance, solves engineering issues, supports operations |
| Toolpusher | Drilling contractor | Senior rig contractor supervisor; responsible for rig operations, personnel, equipment, and execution |
| Driller | Drilling contractor | Controls drilling equipment from driller’s cabin; monitors operational parameters |
| Assistant driller | Drilling contractor | Assists driller, supervises crew, supports operations and equipment |
| Derrickman | Drilling contractor | Works at derrick/monkey board and mud-pit area; assists pipe handling and mud-system checks |
| Floorhand / roughneck | Drilling contractor | Handles drill pipe, tubulars, rig-floor equipment, cleaning, maintenance, and support work |
| Mud engineer | Mud company | Tests and manages drilling-fluid properties and chemical treatment |
| Mud logger | Logging company | Monitors cuttings, gas shows, lithology, drilling data, and formation indicators |
| Directional driller | Directional-drilling service company | Controls well trajectory using motor/RSS and surveys |
| MWD/LWD engineer | Directional/logging service company | Maintains downhole measurement/logging tools and transmits data |
| Cementing engineer | Cementing service company | Designs and executes cementing job with operator approval |
| Wireline engineer | Wireline service company | Acquires logs, runs perforating or intervention tools |
| Casing-running crew | Service company / contractor | Supports casing handling, make-up, running, and related equipment |
| HSE officer | Operator or contractor | Supports safety systems, audits, training, reporting, and compliance |
| Mechanic/electrician | Drilling contractor | Maintains mechanical, electrical, hydraulic, and power equipment |

### Who controls what?

A junior rig-site engineer must understand the chain of responsibility.

```text
Operator drilling program
        ↓
Company representative / drilling supervisor
        ↓
Toolpusher
        ↓
Driller
        ↓
Assistant driller / rig crew
```

Service-company personnel provide specialized equipment and technical expertise. They do not independently change the well plan. Major changes need authorization under the operator’s management system.

### Your professional behavior at a rig

If you join a rig as a junior field engineer, trainee, MWD/LWD engineer, mud engineer, drilling-tools engineer, directional-drilling trainee, or service engineer, your value comes from:

- Arriving on time and prepared.
- Using correct PPE.
- Following site induction and permit requirements.
- Listening before speaking.
- Understanding the current operation.
- Recording data accurately.
- Asking clear, relevant questions at the right time.
- Never guessing about safety-critical information.
- Escalating abnormal observations promptly.
- Respecting the driller, toolpusher, company representative, and service supervisors.
- Avoiding distractions and phone use in operational areas.
- Never entering restricted zones without authorization.

## Rig operations you must recognize

### 1. Drilling ahead

**Drilling ahead** means the bit is on bottom and is actively drilling new formation.

```text
Top drive rotates drillstring
          ↓
WOB applied to bit
          ↓
Bit cuts rock
          ↓
Mud carries cuttings up annulus
          ↓
Surface equipment removes cuttings
```

During drilling, the team monitors:

- ROP.
- WOB.
- RPM.
- Torque.
- Standpipe pressure.
- Flow-in and flow-out.
- Pit volume.
- Mud properties.
- Cuttings shape and volume.
- Gas shows.
- Directional data.
- Vibration data, where available.
- Hookload.
- ECD and pressure window.

### 2. Making a connection

Drill pipe is added in joints or stands. When the current stand is nearly drilled, drilling pauses so another stand can be connected.

Conceptually:

```text
Drill stand reaches end
        ↓
Bit comes off bottom
        ↓
Drillstring is safely supported
        ↓
New pipe stand is added and made up
        ↓
Circulation and rotation resume
        ↓
Drill ahead continues
```

Connection quality matters because poor connection practices can affect:

- Hole cleaning.
- Swab/surge behavior.
- Torque trends.
- Mud circulation continuity.
- BHA performance.
- Pipe-thread integrity.
- Safety.

### 3. Circulating

Circulating means pumping mud through the well without necessarily drilling ahead.

Reasons include:

- Clean cuttings from the hole.
- Condition mud properties.
- Circulate after a connection or trip.
- Confirm stable returns.
- Prepare for casing or logging.
- Improve hole condition.
- Monitor returns before a critical operation.

The term **bottoms up** means the calculated time or volume needed for mud and cuttings from the bottom of the hole to return to surface.

### 4. Reaming

Reaming means rotating and moving the drillstring to condition the hole, remove restrictions, and maintain hole gauge.

Reaming may be required when:

- A tight spot is encountered.
- Formation swells.
- Cuttings accumulate.
- The hole is under-gauge.
- Doglegs or ledges create restrictions.
- The BHA experiences drag while moving.

The purpose is not simply to “force the pipe.” It is controlled hole conditioning according to the drilling program and supervisor direction.

### 5. Backreaming

Backreaming means rotating and conditioning the hole while pulling out of hole.

It may help when the drillstring encounters drag while being pulled, but it has risks:

- Higher torque.
- Increased swab/surge effects.
- Cuttings movement.
- Potential wellbore instability.
- Increased mechanical stress.
- Longer trip time.

The decision to backream depends on the well plan, hole condition, directional profile, drilling-fluid behavior, and supervisor approval.

### 6. Tripping

A **trip** is moving the drillstring in or out of the well.

| Term | Meaning |
|---|---|
| POOH | Pull out of hole |
| RIH | Run in hole |
| Short trip | Pulling up and running back down over a limited interval |
| Wiper trip | A conditioning trip to check hole quality before casing/logging |
| Bit trip | Pulling BHA out, normally to replace bit/BHA |
| Casing trip | Running casing into the well |

Reasons to trip include:

- Change worn bit.
- Change BHA.
- Run logging tools.
- Run casing.
- Address downhole-tool issues.
- Inspect drillstring.
- Conduct well evaluation.
- Prepare for completion.

### 7. Run casing and cement

After reaching planned section depth:

```text
Drill section to TD
       ↓
Circulate and condition hole
       ↓
Pull drilling assembly
       ↓
Run casing with required accessories
       ↓
Cement casing
       ↓
Wait on cement
       ↓
Test / drill out shoe track
       ↓
Start next hole section
```

IADC’s casing/tubing guidance covers pipe types, OCTG materials, API casing grades, marking, transportation, handling, storage, and running procedures/equipment—important knowledge for any rig-site engineer.[2]

## 7B preview: understand the BHA like a field engineer

A BHA is not a random set of tools. Every component is selected for a purpose.

### Basic vertical-well BHA

```text
Surface
   │
Drill pipe
   │
HWDP
   │
Drill collars
   │
Stabilizer
   │
Drill collar
   │
Stabilizer
   │
Bit sub
   │
PDC or roller-cone bit
   ▼
Bottom of hole
```

Purpose:

- Apply WOB.
- Keep drillstring stable.
- Control hole inclination tendency.
- Reduce vibration.
- Maintain hole gauge.
- Transfer torque efficiently.
- Drill safely and economically.

### Directional-drilling BHA

```text
Drill pipe
   │
HWDP
   │
MWD / LWD tools
   │
Mud motor or RSS
   │
Near-bit stabilizer
   │
Bit
   ▼
Bottom of hole
```

Purpose:

- Drill planned inclination and azimuth.
- Measure well direction.
- Obtain formation data while drilling.
- Keep the well in the target zone.
- Control dogleg severity.
- Avoid collisions with nearby wells.

### What a field engineer should know for each BHA run

Before a BHA is sent downhole, understand:

- Bit type, size, IADC code, nozzle configuration, and previous performance.
- BHA schematic and tool order.
- Tool OD and ID.
- Thread connections.
- Make-up torque requirements.
- Stabilizer sizes.
- Motor bend setting, if used.
- Motor flow-rate range and differential-pressure limit.
- MWD/LWD tool type and operating limits.
- Jar placement and jar operating range.
- Reamer/hole-opener size.
- Maximum temperature and pressure ratings.
- Expected drilling parameters.
- Expected vibration limits.
- Directional objective.
- Inspection status and certifications.
- BHA tally and serial numbers.
- Contingency equipment.

The IADC drillstring reference identifies the drillstring’s central functions as transmitting and supporting torsional loads and transmitting hydraulics; that is why tool compatibility, torque capacity, pressure rating, and inspection condition are essential.[3]

## Real-time parameters: what they mean

These are the most important readings you will see on the driller’s screen, mud logging unit, MWD display, or daily drilling report.

| Parameter | What it measures | Why you watch it |
|---|---|---|
| ROP | Metres or feet drilled per hour | Drilling efficiency and formation changes |
| WOB | Axial force applied to bit | Bit cutting efficiency and vibration risk |
| RPM | Drillstring rotation speed | Bit performance, vibration, directional behavior |
| Torque | Resistance to rotation | Friction, hole condition, cuttings, bit/BHA response |
| SPP | Standpipe pressure | Circulation-system pressure loss and potential restrictions |
| Flow rate | Mud volume pumped per unit time | Hole cleaning, motor performance, hydraulics |
| Flow-out | Returns coming from well | Compared with flow-in for well monitoring |
| Pit volume | Active mud volume | Changes can be important well-control indicators |
| Hookload | Load on hook | String weight, drag, overpull, hole condition |
| Drag | Difference in pickup/slack-off behavior | Friction, cuttings beds, tight spots, wellbore condition |
| ECD | Effective mud density while circulating | Pressure-window management |
| Inclination/azimuth | Well direction | Trajectory control and anti-collision |
| Vibration | Downhole shock/axial/lateral/torsional vibration | BHA/bit protection and drilling optimization |

### Example: What abnormal trends can suggest

No single parameter proves one specific problem. Always interpret the full set of data, operation, geology, mud properties, and directional context.

| Trend | Possible meaning |
|---|---|
| Sudden torque increase | Cuttings buildup, formation change, bit/BHA dysfunction, hole restriction, increased drag |
| Gradual torque increase with depth | Expected friction increase, but must be compared with model/trend |
| Sudden SPP increase | Restriction, nozzle plugging, pack-off, cuttings loading, reduced flow path |
| Sudden SPP decrease | Leak, washout, pump issue, loss of restriction, possible fluid loss |
| ROP suddenly increases | Softer formation, pressure change, bit behavior change, possible drilling hazard depending on context |
| ROP suddenly decreases | Harder formation, bit wear, poor cleaning, vibration, balling, reduced hydraulic efficiency |
| Increased pickup weight | Drag, cuttings bed, keyseat, tight hole, wellbore instability |
| Pit gain / unexpected flow behavior | Possible influx; treat as a safety-critical abnormality and follow the site’s approved response/escalation process |
| Pit loss | Possible lost circulation, surface leak, transfer issue, or other volume discrepancy |
| Increased flow-out at constant flow-in | Potential abnormal well behavior; requires immediate verification and escalation under procedure |

A good junior engineer does **not** diagnose alone. Instead, communicate accurately:

> “At 10:30, while drilling at constant planned flow rate, standpipe pressure increased by 250 psi and surface torque rose above the established trend. ROP decreased. The driller and supervisor were informed, and the team is reviewing hole-cleaning, BHA, mud, and formation conditions.”

That is factual, professional, and safer than saying, “The well is definitely packed off.”

## Rig-site problems to understand

### Hole cleaning and cuttings beds

Cuttings are generated at the bit and must be transported up the annulus.

```text
Bit cuts formation
      ↓
Cuttings enter mud flow
      ↓
Mud lifts cuttings up annulus
      ↓
Shale shakers remove cuttings
      ↓
Clean mud returns to tanks
```

In high-angle and horizontal wells, gravity causes cuttings to settle on the low side of the hole.

```text
High-angle wellbore

Upper side of hole
────────────────────
       Mud flow →
────────────────────
Cuttings bed accumulates
████████████████████
Lower side of hole
```

Poor hole cleaning can lead to:

- Higher torque and drag.
- Pack-off.
- Restricted circulation.
- Stuck pipe.
- Difficulty tripping.
- High ECD.
- Lower ROP.
- Excessive wear on drillstring and BHA.
- Poor cement displacement.
- Inability to reach TD.

IADC specifically highlights cuttings-bed dynamics, pack-offs, and resulting drill-pipe/tool-joint drag as major hole-cleaning issues in directional and horizontal wells.[1]

### Stuck pipe

Stuck pipe means the drillstring cannot be moved freely in the intended direction.

Two broad categories are useful to understand:

| Type | General mechanism | Common indicators |
|---|---|---|
| Differential sticking | Pipe becomes pressed against permeable formation by pressure differential and mudcake | Often occurs when pipe is static across permeable zone; circulation may still be possible |
| Mechanical sticking | Pipe is restricted by hole geometry, cuttings, pack-off, keyseat, swelling shale, junk, or wellbore collapse | May involve torque/drag changes, restricted circulation, inability to move pipe |

Common mechanical causes:

- Cuttings pack-off.
- Poor hole cleaning.
- Keyseat.
- Tight hole.
- Swelling shale.
- Wellbore collapse.
- Sloughing formation.
- Junk in hole.
- Cement or formation debris.
- Severe dogleg.
- BHA restriction.

### Torque and drag

- **Torque** is the rotational force needed to rotate drillstring.
- **Drag** is resistance encountered while moving drillstring up or down.

Torque-and-drag models predict expected values. Actual field values are compared with those predictions.

```text
Normal trend:
Torque and drag follow expected model

Abnormal trend:
Torque/drag rise above model
        ↓
Investigate hole condition, cuttings, trajectory,
BHA, mud, formation, and operational history
```

IADC’s drilling-practices material includes connection practices, torque and drag, reaming, tripping, hole cleaning, and wellbore instability because these issues are closely connected in live drilling operations.[1]

### Bit balling

Bit balling happens when sticky clay or shale adheres to the bit and blocks cutters/nozzles.

Possible effects:

- Reduced ROP.
- Increased torque.
- Poor cutting efficiency.
- Higher vibration.
- Reduced hydraulic cleaning.
- Unstable drilling response.

### Vibration

Common vibration types:

| Vibration type | Description |
|---|---|
| Axial vibration | Up-and-down motion; can cause bit bounce |
| Torsional vibration | Twisting/untwisting; can cause stick-slip |
| Lateral vibration | Side-to-side motion; can cause whirl and tool damage |

Excessive vibration can damage:

- PDC cutters.
- Mud motors.
- MWD/LWD electronics.
- RSS components.
- Drillstring connections.
- Jars.
- BHA components.

### Lost circulation

Lost circulation occurs when drilling fluid enters the formation rather than returning fully to surface.

Potential causes:

- Natural fractures.
- Highly permeable or vuggy formation.
- Induced fracture from excessive ECD.
- Weak formation.
- Cavernous carbonate.
- Depleted reservoir zone.

Potential consequences:

- Loss of expensive mud.
- Reduced hydrostatic pressure.
- Well-control risk.
- Poor hole cleaning.
- Cementing difficulty.
- Stuck pipe.
- Formation damage.

We will study prevention, detection, loss categories, and engineering response in the drilling-fluids and well-control lessons.

## What to learn first for rig employment

For a rig-site entry role, prioritize this sequence:

1. Rig components and what each system does.
2. Drillstring and BHA components.
3. Normal drilling cycle and connection cycle.
4. Mud circulation path and mud functions.
5. Casing and cementing purpose.
6. MD, TVD, inclination, azimuth, hole size, and casing sizes.
7. WOB, RPM, torque, ROP, SPP, flow rate, hookload, and ECD.
8. Basic hole cleaning, torque/drag, and stuck-pipe concepts.
9. Well-control awareness and barrier philosophy.
10. HSE, PTW, JSA, lifting, line-of-fire, H₂S, dropped objects, and stop-work authority.

## Quick rig-site knowledge test

Try to answer these aloud.

1. What is the difference between drilling ahead, circulating, reaming, and tripping?  
2. Why is a BHA designed differently for a vertical well and a horizontal well?  
3. What does an increase in standpipe pressure potentially indicate?  
4. Why do cuttings beds form more easily in high-angle and horizontal wells?  
5. What is the difference between torque and drag?  
6. Why is a casing string cemented?  
7. Why is ECD higher than static mud weight while circulating?  
8. What should a junior engineer do if pit volume, flow-out, or other safety-critical parameter behaves abnormally?  

### Short model answers

**1. Operations**

> Drilling ahead means actively cutting new formation. Circulating means pumping mud through the well, often for hole cleaning or conditioning. Reaming means rotating and moving pipe to condition the hole or pass a restriction. Tripping means pulling drillstring out of hole or running it into hole.

**2. BHA design**

> A vertical-well BHA mainly focuses on weight transfer, stability, bit performance, and controlling unwanted deviation. A horizontal-well BHA must also provide directional control, trajectory steering, hole cleaning support, downhole measurements, and the ability to remain within the reservoir target.

**3. Standpipe pressure increase**

> It may indicate increased circulation resistance, such as a restriction, nozzle plugging, cuttings loading, pack-off, or another hydraulic change. The complete drilling parameters, mud system, and operation must be checked before determining the cause.

**4. Cuttings beds in high-angle wells**

> In high-angle and horizontal sections, gravity causes cuttings to settle on the low side of the wellbore. If annular velocity and mud transport capacity are insufficient, cuttings can accumulate, increasing torque, drag, ECD, and pack-off risk.

**5. Torque and drag**

> Torque is the rotational force required to turn the drillstring. Drag is resistance encountered while moving the drillstring upward or downward. Both are influenced by friction, well trajectory, hole condition, BHA design, mud properties, and cuttings accumulation.

**6. Cementing**

> Cement supports casing and provides zonal isolation. It prevents unwanted fluid migration between formations, protects freshwater zones, helps maintain well integrity, and allows continued safe drilling and completion.

**7. ECD**

> ECD is higher than static mud weight because, while circulating, annular friction creates additional pressure. The effective bottomhole pressure is therefore greater than hydrostatic pressure from mud weight alone.

**8. Safety-critical abnormal parameters**

> A junior engineer should not guess or attempt an unauthorized response. They should verify the observation using the approved monitoring system, immediately inform the responsible driller/supervisor, communicate the factual trend clearly, and follow the site’s approved procedure and escalation process.

The next expanded lesson should be **Lesson 7B: Drillstring and BHA in deep detail**. It will cover drill-pipe grades, tool joints, connections, drill collars, HWDP, stabilizers, jars, shock subs, mud motors, RSS, MWD/LWD, reamers, hole openers, bit selection, BHA schematic reading, BHA tally, torque limits, inspection, and common BHA failures.
