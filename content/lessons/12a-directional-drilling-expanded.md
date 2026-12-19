# Foundation Lesson 12 (Expanded)  
## Directional drilling, MWD/LWD, and well trajectory — deep dive

This expanded version goes deeper into the technical and operational details you will need for rig-site directional work and interviews.

***

## 1. Why directional drilling exists (in more detail)

### 1.1 Access and surface constraints

Many reservoirs lie beneath:

- Cities, industrial areas, farmland, or environmentally sensitive zones.  
- Rivers, lakes, mountains, or infrastructure (roads, pipelines, plants).  

Instead of drilling directly above the target, wells are drilled from available surface locations and deviated to reach subsurface targets.

**Example:**  
An offshore field may have dozens of wells drilled from a single platform or template. Each well has a different subsurface target, but all start from a small surface footprint.

### 1.2 Reservoir contact and productivity

In thin reservoirs or unconventional plays (shale, tight oil/gas), vertical wells may not be economic.

Horizontal wells:

- Increase contact with the reservoir.  
- Improve drainage per well.  
- Enable effective hydraulic fracturing in shale.  
- Reduce the number of surface locations required.

**Example:**  
A 2,000–3,000 m horizontal lateral in a shale play can contact far more rock than a vertical well, enabling commercial production where vertical wells would be marginal.

### 1.3 Field development strategy

Directional wells allow:

- Better sweep in waterfloods (injectors and producers placed optimally).  
- Targeted drainage of fault blocks and compartments.  
- Multilaterals to produce several zones from one main wellbore.  
- Relief wells to intercept and kill a blowing well.

***

## 2. Trajectory design in detail

### 2.1 2D vs 3D trajectories

**2D trajectory:**

- Deviation occurs mainly in one vertical plane.  
- Azimuth is essentially constant after kickoff.  
- Simpler to plan and drill.

**3D trajectory:**

- Both inclination and azimuth change.  
- Used to reach targets that are offset in multiple directions.  
- Requires more complex planning and surveying.

### 2.2 Typical trajectory segments

A directional well is usually designed in segments:

1. **Vertical section**  
   - From surface to kickoff point (KOP).  
   - Drilled as vertically as practical.

2. **Build section**  
   - Inclination increases at a planned build rate (e.g., °/30 m).  
   - May also change azimuth (turn).

3. **Hold (tangent) section**  
   - Constant inclination (and often constant azimuth).  
   - Provides a stable path to the target or reservoir entry.

4. **Drop section (if S-shaped)**  
   - Inclination is reduced back toward vertical.  
   - Used when the surface location is offset but a near-vertical completion is desired.

5. **Horizontal / reservoir section**  
   - Inclination near 90°.  
   - Drilled within the reservoir, often with geosteering.

Conceptual S-shaped well:

```text
Surface
  │
  │ Vertical
  │
  └── Build
        \
         \ Hold (tangent)
          \
           ─── Drop ───
                        │
                        │ Near-vertical below
```

Conceptual horizontal well:

```text
Surface
  │
  │ Vertical
  │
  └── Build
        \
         \ Hold
          \
           ─────────────────── Horizontal reservoir section
```

### 2.3 Key trajectory design parameters

| Parameter | Meaning | Why it matters |
|---|---|---|
| Kickoff point (KOP) | Depth where deviation starts | Affects build profile, torque/drag, and casing points |
| Build rate | Rate of inclination increase (°/30 m or °/100 ft) | Controls dogleg severity and well path |
| Hold angle | Maximum inclination maintained | Determines how “horizontal” the well is |
| Target displacement | Horizontal distance from surface to target | Drives required inclination and trajectory shape |
| Dogleg severity limits | Maximum allowed DLS for drilling/casing/completion | Ensures operability and integrity |
| True vertical depth (TVD) of target | Depth of reservoir below datum | Critical for pressure, correlation, and reservoir placement |

***

## 3. Surveying and well position calculation

### 3.1 Inclination and azimuth

- **Inclination:** angle from vertical.  
  - 0° = vertical.  
  - 90° = horizontal.  
  - >90° = over-horizontal (upward, in special cases).

- **Azimuth:** compass direction, usually in degrees from north (0–360°).  
  - 0°/360° = North.  
  - 90° = East.  
  - 180° = South.  
  - 270° = West.

Surveys are taken at intervals (e.g., every 10–30 m while drilling).

### 3.2 Measured depth (MD) vs true vertical depth (TVD)

- **MD:** length along the wellbore from a reference (e.g., rotary table).  
- **TVD:** vertical projection of that point relative to the same datum.

For a vertical well:

\[
MD \approx TVD
\]

For a deviated well:

\[
MD > TVD
\]

The relationship depends on inclination profile.

### 3.3 Horizontal displacement and closure

- **Horizontal displacement (HD):** horizontal distance from surface location to the wellbore point.  
- **Closure direction:** azimuth from surface location to the wellbore point.  
- **Vertical section:** projection of the well path onto a specific vertical plane (often the target plane).

These are used to confirm that the well is hitting the planned subsurface target.

### 3.4 Survey methods (overview)

| Method | Typical use | Notes |
|---|---|---|
| Magnetic survey (MWD) | While drilling, in non-magnetic environments | Requires correction for magnetic declination and magnetic interference from steel |
| Gyro survey (wireline or MWD) | High-accuracy surveys, key wells, anti-collision, near casing | Not affected by Earth’s magnetic field; used for quality control |
| Multi-station analysis | Post-processing of survey data | Detects systematic errors, improves accuracy |

Survey quality is critical for:

- Hitting reservoir targets.  
- Avoiding collisions with other wells.  
- Accurate TVD for pressure and reserves.

***

## 4. Dogleg severity (DLS) in detail

### 4.1 Definition

Dogleg severity quantifies how sharply the well bends.

Conceptual form:

\[
DLS = \frac{\text{Dogleg angle}}{\text{Length interval}}
\]

Dogleg angle is the total angular change between two survey stations (considering both inclination and azimuth).

Typical units:

- °/30 m (common internationally).  
- °/100 ft (common in US oilfield).

### 4.2 Why DLS matters

High DLS can cause:

- **Increased torque and drag:** more friction, harder to rotate and trip.  
- **Keyseating:** repeated pipe movement cuts a groove in the wellbore at doglegs.  
- **Drillstring and casing fatigue:** repeated bending leads to cracks/failures.  
- **Completion and production issues:** difficulty running tubing, packers, ESPs, etc.  
- **Higher risk of stuck pipe:** especially in combination with poor hole cleaning.

Directional plans specify maximum DLS for:

- Open hole.  
- Cased hole (for running completion).  
- Specific intervals (e.g., reservoir, casing shoes).

***

## 5. Directional BHA design and behavior

### 5.1 Slick BHA

- No stabilizers.  
- Very flexible.  
- In many formations, tends to **drop angle** due to gravity and bit side force.  
- Used in soft formations or specific strategies where drop is desired.

### 5.2 Pendulum BHA

- Typically: bit + short collar + stabilizer (as a pendulum point) + drill collars.  
- Designed to **reduce inclination** (drop angle).  
- Works by creating a pendulum effect: the weight of the BHA below the stabilizer pushes the bit toward lower inclination.

Used in drop sections or to correct excessive build.

### 5.3 Packed BHA

- Multiple stabilizers placed strategically.  
- Very stiff assembly.  
- Tends to **hold angle** and maintain gauge.  
- Reduces dogleg severity and produces a smoother wellbore.

Used in hold (tangent) sections and where hole quality is critical.

### 5.4 Steerable motor BHA

Typical components:

- Bit.  
- Mud motor with a bent housing (e.g., 1.5° bend).  
- Near-bit stabilizer (optional, depending on design).  
- MWD/LWD tools.  
- Stabilizers above motor to control stiffness.

**Sliding:**

- Drillstring does not rotate.  
- Motor rotates the bit.  
- Toolface (orientation of the bend) is controlled from surface.  
- By orienting the toolface, the driller can build, drop, or turn.

**Rotating:**

- Entire drillstring rotates.  
- Motor may still rotate bit, but directional tendency is more neutral (hold).  
- Produces a more averaged path, less aggressive steering.

Motor BHAs can create more tortuosity (micro-doglegs) due to slide/rotate cycles.

### 5.5 Rotary steerable systems (RSS)

RSS tools steer while the entire string rotates.

Main types (conceptual):

- **Push-the-bit:** pads push against the wellbore to steer.  
- **Point-the-bit:** the bit axis is angled relative to the BHA to steer.

Advantages:

- Continuous rotation → better hole cleaning.  
- Smoother wellbore, lower torque/drag.  
- Higher ROP potential.  
- Better for long horizontal sections and ERD.  
- Improved geosteering response.

Disadvantages:

- Higher cost.  
- More complex tools, data, and training.  
- More sensitive to certain downhole conditions.

***

## 6. MWD and LWD in detail

### 6.1 MWD functions

MWD tools provide:

- **Directional surveys:** inclination and azimuth.  
- **Toolface:** orientation of the bent housing or steering unit (for steering).  
- **Downhole temperature and pressure.**  
- **Vibration/shock data** (in advanced tools).  
- Sometimes: gamma ray (basic lithology).

Data transmission methods:

- **Mud-pulse telemetry:** pressure pulses in the mud (most common).  
  - Positive pulses, negative pulses, or continuous wave.  
  - Limited data rate, but robust.  
- **Electromagnetic (EM) telemetry:** uses formation conductivity.  
- **Wired pipe:** high data rate, but requires special pipe and infrastructure.

### 6.2 LWD measurements

Common LWD sensors:

| Measurement | Main use |
|---|---|
| Gamma ray (GR) | Lithology, shale volume, correlation with seismic/geomodel |
| Resistivity (deep, medium, shallow) | Fluid saturation, lithology, invasion, formation pressure indication |
| Density (bulk density) | Porosity, lithology, gas detection |
| Neutron porosity | Porosity, gas detection (with density) |
| Sonic (compressional, shear) | Porosity, mechanical properties, seismic tie |
| Pressure (formation tester while drilling) | Pore pressure, connectivity, sampling |
| Images (resistivity or acoustic) | Fractures, bedding, sedimentology, geosteering |
| NMR (in some tools) | Porosity, permeability index, fluid typing |

LWD allows:

- Real-time formation evaluation.  
- Geosteering within the reservoir.  
- Early detection of hazards (pressure, gas, water).  
- Reduced need for some wireline logs.

***

## 7. Geosteering workflows

### 7.1 Pre-drill preparation

- Build a geological model (seismic, wells, cores, logs).  
- Define target window (TVD, stratigraphic zone, properties).  
- Plan trajectory (KOP, build rate, landing point, lateral path).  
- Define decision rules (when to build/drop/turn based on LWD responses).

### 7.2 Real-time execution

Typical loop:

```text
Drill ahead and acquire LWD data
       ↓
Compare GR, resistivity, etc. with expected model
       ↓
Identify if well is in target, above, or below
       ↓
Adjust trajectory (build/drop/turn) to stay in sweet spot
       ↓
Update geological model with new data
       ↓
Repeat
```

In unconventional reservoirs, geosteering aims to:

- Stay in the best rock (e.g., highest TOC, best brittleness).  
- Avoid faults, water zones, or poor-quality intervals.  
- Maximize productive lateral length within the target window.

### 7.3 Post-well evaluation

- Compare planned vs actual trajectory.  
- Compare predicted vs actual formation tops and properties.  
- Evaluate production performance vs geosteering decisions.  
- Improve models and strategies for future wells.

***

## 8. Anti-collision and well integrity

### 8.1 Collision risk

In crowded fields:

- Many wells from one platform or pad.  
- Complex subsurface trajectories.  
- Risk of intersecting an existing well if not properly planned and monitored.

Consequences can include:

- Well control incidents.  
- Damage to existing wells.  
- Loss of wellbore and equipment.  
- Safety and environmental risks.

### 8.2 Anti-collision process

Key steps:

1. **Accurate surveys** for all wells (magnetic/gyro with quality control).  
2. **Uncertainty modeling:** each well has an uncertainty ellipse (position uncertainty).  
3. **Separation calculations:** compute distance between new well and existing wells at all depths.  
4. **Risk rules:** apply company/regulatory rules (e.g., minimum center-to-center distance, risk-based criteria).  
5. **Trajectory adjustments:** if risk is too high, modify planned path or drilling sequence.  
6. **Monitoring while drilling:** continuous anti-collision checks as new surveys come in.

Good surveying and anti-collision are mandatory for offshore platforms, dense onshore pads, and relief-well operations.

***

## 9. Directional drilling problems and mitigation

### 9.1 High torque and drag

**Causes:**

- High inclination and long horizontal sections.  
- High dogleg severity.  
- Poor hole cleaning (cuttings beds).  
- Rough wellbore (tortuosity).  
- High friction (mud, formation, casing wear).

**Effects:**

- Difficulty rotating and tripping.  
- Limited ability to transfer WOB to bit.  
- Higher risk of stuck pipe.  
- Difficulty running casing/completion.

**Mitigation:**

- Optimize trajectory (lower DLS where possible).  
- Improve hole cleaning (flow rate, rheology, sweeps, rotation).  
- Use RSS for smoother wellbore.  
- Use lubricants or torque-reduction techniques.  
- Careful tripping practices.

### 9.2 Keyseating

**Mechanism:**

- Repeated pipe movement in a dogleg cuts a groove (keyseat) in the wellbore.  
- Drillstring or tools can become stuck in the keyseat.

**Indicators:**

- Drag at specific depths.  
- Tools hang up at same interval repeatedly.  
- Wear marks on pipe.

**Prevention:**

- Limit DLS.  
- Use packed BHA or RSS for smoother wells.  
- Minimize unnecessary reciprocation in doglegs.  
- Use keyseat wipers if required.

### 9.3 Wellbore tortuosity

**Causes:**

- Excessive slide/rotate cycles with motor BHA.  
- Over-steering or aggressive directional changes.  
- Poor BHA design.

**Effects:**

- Higher torque/drag.  
- Increased fatigue.  
- Difficulty running completion.

**Mitigation:**

- Use RSS where possible.  
- Optimize steering practices (smoother corrections).  
- Plan trajectories with realistic DLS limits.

### 9.4 Reservoir miss / poor placement

**Causes:**

- Geological uncertainty (faults, unexpected formation tops).  
- Poor survey quality.  
- Inadequate geosteering response.

**Effects:**

- Well outside target window.  
- Reduced productivity or injection efficiency.  
- Possible need for sidetrack.

**Mitigation:**

- Better pre-drill models (seismic, nearby wells).  
- High-quality surveys (gyro where needed).  
- Real-time geosteering with good LWD data.  
- Clear decision rules and communication.

***

## 10. Extended-Reach Drilling (ERD) and multilaterals (brief)

### 10.1 ERD

ERD wells have very high horizontal displacement relative to TVD.

Challenges:

- Extreme torque and drag.  
- Hole cleaning in long high-angle sections.  
- Casing and completion running.  
- Drillstring and equipment limits.

Solutions often include:

- Optimized low-friction trajectories.  
- High-performance muds and hole-cleaning practices.  
- RSS and advanced BHAs.  
- Careful tubular design and handling.

### 10.2 Multilaterals

Multiple laterals drilled from a single main wellbore.

Benefits:

- Drain multiple zones or compartments.  
- Increase reservoir contact without additional surface locations.  
- Potentially lower cost per barrel.

Challenges:

- More complex completions.  
- More difficult intervention and workovers.  
- Higher planning and execution complexity.

***

## 11. Interview-focused explanations (detailed)

### “Explain how a directional well is planned.”

> A directional well is planned by defining the surface location, subsurface target(s), and any constraints such as other wells or hazards. The trajectory is designed in segments: vertical to kickoff point, build section at a specified build rate, hold or tangent section, and possibly a drop section or horizontal reservoir section. Dogleg severity limits are set to ensure drilling, casing, and completion can be run. The plan includes survey intervals, anti-collision checks, and a BHA strategy (motor or RSS) to achieve the desired path.

### “What is the difference between sliding and rotating in a motor BHA?”

> In a motor BHA, sliding means the drillstring does not rotate; the mud motor rotates the bit, and the toolface orientation of the bent housing controls direction to build, drop, or turn. Rotating means the entire drillstring rotates; this tends to average the directional tendency and is often used to hold angle. Sliding provides steering control but can create more tortuosity; rotating gives a smoother wellbore but less aggressive steering.

### “Why is dogleg severity important?”

> Dogleg severity measures how sharply the well bends. High DLS increases torque and drag, risk of keyseating, fatigue on drillstring and casing, and can make it difficult to run completion and production equipment. Directional plans limit DLS to values compatible with safe drilling and long-term well integrity.

### “How does geosteering work in a horizontal shale well?”

> Before drilling, a geological model defines the target window in the shale. While drilling the lateral, LWD tools measure gamma ray, resistivity, and other properties in real time. The geosteering team compares these measurements with the model to determine if the well is in the sweet spot, above, or below. Based on this, they adjust the trajectory using RSS or a motor to build or drop and keep the well in the best rock, avoiding faults or water zones.

### “What is anti-collision and why is it important?”

> Anti-collision is the process of ensuring a new well does not intersect existing wells. It uses accurate surveys, uncertainty modeling, and separation calculations to assess collision risk. Rules are applied to maintain minimum distances. This is critical in crowded fields, offshore platforms, and for relief wells to avoid well control incidents, damage to existing wells, and safety or environmental risks.

***

## 12. Practice questions (more detailed)

1. Describe the typical segments of a build-and-hold horizontal well.  
2. Why is MD always greater than or equal to TVD?  
3. Explain how a packed BHA helps in a hold section.  
4. What are the main advantages of RSS over a conventional steerable motor?  
5. How do LWD tools help in geosteering?  

### Model answers

1. **Segments:** vertical section to kickoff point, build section where inclination increases at a planned build rate, hold (tangent) section where inclination is constant (often near 90° for a horizontal well), and then the horizontal reservoir section drilled within the target.  
2. **MD vs TVD:** MD is the actual path length along the wellbore, while TVD is the vertical projection. In a vertical well they are nearly equal; in any deviated section, the path is longer than the vertical projection, so MD ≥ TVD.  
3. **Packed BHA:** A packed BHA uses multiple stabilizers to create a stiff assembly that resists changes in inclination, helping to hold angle and maintain gauge while reducing dogleg severity and producing a smoother wellbore.  
4. **RSS advantages:** RSS steers while rotating the entire string, giving better hole cleaning, smoother wellbore, lower torque/drag, higher ROP potential, and improved geosteering response compared to slide/rotate motor systems.  
5. **LWD in geosteering:** LWD provides real-time formation properties (GR, resistivity, density, etc.) that are compared with the geological model to determine if the well is in the target. Based on this, the trajectory is adjusted to stay in the best rock and avoid faults or water zones.

***
