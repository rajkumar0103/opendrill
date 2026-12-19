# Foundation Lesson 12  
## Directional drilling, MWD/LWD, and well trajectory fundamentals

Directional drilling allows wells to be steered to reach subsurface targets that cannot be accessed vertically, to increase reservoir exposure, to develop multiple wells from one location, and to avoid hazards or existing wells.

This lesson covers: why wells are deviated, trajectory types, survey basics (inclination, azimuth, MD/TVD), dogleg severity, BHA types for directional control, MWD/LWD roles, geosteering concept, anti-collision, and common directional problems. We will keep it practical and interview-focused.

***

## 1. Why drill directionally?

Reasons to deviate from vertical:

| Reason | Explanation |
|---|---|
| Access targets under obstacles | Cities, rivers, environmentally sensitive areas, infrastructure |
| Offshore development | Multiple wells from a single platform or template |
| Increase reservoir contact | Long horizontal wells in thin reservoirs, shale, tight oil/gas |
| Avoid hazards | Faults, salt, unstable zones, existing wells |
| Improve recovery | Better sweep in waterfloods, targeted drainage of compartments |
| Multilaterals | Multiple laterals from one main wellbore to drain several zones |
| Relief wells | Intercept a blowing well for kill operations |

Directional drilling is now standard in most unconventional developments (shale oil/gas) and many conventional offshore and onshore fields.

***

## 2. Well trajectory types

### 2D vs 3D trajectories

- **2D trajectory:** deviation mainly in one vertical plane (build and hold in one direction).  
- **3D trajectory:** changes in both inclination and azimuth (e.g., S-shaped wells with turn).

### Common trajectory shapes

| Type | Description | Typical use |
|---|---|---|
| Vertical | Minimal deviation; near-straight well | Simple onshore wells, some exploration wells |
| Build-and-hold | Build inclination to a target angle, then hold to TD | Many directional wells, simpler planning |
| S-shaped (build–hold–drop) | Build, hold, then drop back toward vertical | When target is offset but near-vertical completion is desired |
| Horizontal | Build to ~90° and hold through reservoir | Unconventional shale, thin oil rims, waterflood injectors |
| Extended-reach drilling (ERD) | Very high horizontal displacement relative to TVD | Offshore, remote targets from existing platforms |
| Multilateral | One main wellbore with multiple laterals | Multiple zones, complex reservoirs |

A simple build-and-hold profile:

```text
Surface
  │
  │ Vertical section
  │
  └── Build section (inclination increases)
        \
         \ Hold section (constant inclination)
          \
           ───────── Reservoir / horizontal section
```

***

## 3. Survey basics: inclination, azimuth, MD, TVD

### Key terms

| Term | Definition |
|---|---|
| Measured depth (MD) | Distance along the wellbore from a reference point |
| True vertical depth (TVD) | Vertical distance from reference to a point in the well |
| Inclination | Angle from vertical (0° = vertical, 90° = horizontal) |
| Azimuth | Direction of the well in the horizontal plane (e.g., N, NE, E, etc.) |
| Dogleg | Change in well direction (inclination and/or azimuth) |
| Dogleg severity (DLS) | Dogleg angle change per unit length (e.g., °/30 m or °/100 ft) |

Surveys are taken at intervals using MWD or wireline tools. Common survey methods include magnetic and gyro surveys, with corrections for magnetic declination and tool errors.

***

## 4. Dogleg severity (DLS)

Dogleg severity quantifies how sharply the well bends.

Conceptual form:

\[
DLS = \frac{\text{Dogleg angle}}{\text{Length interval}}
\]

Typical units:

- °/30 m (common in metric systems)  
- °/100 ft (common in oilfield units)

High DLS can cause:

- Increased torque and drag.  
- Higher risk of keyseating.  
- More fatigue on drillstring and casing.  
- Difficulty running completion and production equipment.

Directional plans limit DLS to values compatible with drilling, casing, and completion operations.

***

## 5. Directional BHA types

The BHA is designed to achieve the planned trajectory while maintaining hole quality.

| BHA type | Directional behavior | Typical use |
|---|---|---|
| Slick BHA | No stabilizers; flexible; tends to drop angle in many formations | Soft formations, specific strategies |
| Pendulum BHA | Stabilizer placement creates a “pendulum” effect to reduce inclination | Drop-angle sections |
| Packed BHA | Multiple stabilizers; holds angle; reduces dogleg severity | Hold sections, gauge maintenance |
| Steerable motor BHA | Mud motor with bend housing; slides to build/turn, rotates to hold | Conventional directional drilling |
| Rotary steerable system (RSS) | Steers while rotating; smoother wellbore, better hole cleaning | High-performance directional/horizontal wells |

### Motor BHA (slide/rotate)

- **Sliding:** drillstring does not rotate; motor rotates bit; toolface orientation controls direction (build/turn/drop).  
- **Rotating:** entire string rotates; motor may still rotate bit, but directional tendency is more neutral/hold.

Motor systems require frequent toolface adjustments and can produce more tortuosity than RSS.

### Rotary steerable systems (RSS)

RSS provides continuous rotation with directional control.

Advantages:

- Smoother wellbore, lower torque/drag.  
- Better hole cleaning.  
- Higher ROP potential.  
- Improved reservoir placement and geosteering.

Disadvantages:

- Higher cost.  
- More complex tools and data requirements.

***

## 6. MWD and LWD

### MWD (Measurement While Drilling)

MWD tools measure:

- Inclination and azimuth (directional surveys).  
- Toolface (for steering).  
- Downhole temperature and pressure.  
- Vibration/shock (in advanced tools).

Data is transmitted to surface, often via mud-pulse telemetry (pressure pulses in the mud), electromagnetic methods, or wired pipe.

### LWD (Logging While Drilling)

LWD tools measure formation properties while drilling:

- Gamma ray (lithology/shale indicator).  
- Resistivity (fluid saturation, lithology).  
- Density and neutron porosity.  
- Sonic.  
- Pressure and fluid samples (in some advanced tools).  
- Images (in specialized tools).

Benefits:

- Real-time formation evaluation.  
- Geosteering within the reservoir.  
- Faster decisions on coring, casing points, and landing.  
- Reduced need for some wireline logs.

***

## 7. Geosteering concept

Geosteering uses real-time LWD data and geological models to keep the well in the best part of the reservoir.

Typical workflow:

```text
Pre-drill geological model
       ↓
Plan trajectory and landing point
       ↓
Drill and acquire LWD data (GR, resistivity, etc.)
       ↓
Compare actual data with model
       ↓
Adjust trajectory (build/hold/drop, azimuth) to stay in target
       ↓
Update model as more data is acquired
```

In unconventional reservoirs, geosteering aims to:

- Stay in the sweet spot (best rock properties).  
- Avoid faults, water zones, or poor-quality intervals.  
- Maximize productive lateral length.

***

## 8. Anti-collision and well spacing

In crowded fields, new wells must avoid existing wells.

Anti-collision process:

- Use accurate surveys for all wells (magnetic/gyro with quality control).  
- Define uncertainty ellipses (position uncertainty) for each well.  
- Calculate separation distances and collision risk.  
- Apply rules (e.g., minimum center-to-center distance, risk-based criteria).  
- Adjust trajectories if required.

Good surveying and anti-collision are critical for offshore platforms, mature onshore fields, and relief-well operations.

***

## 9. Common directional drilling problems

| Problem | Mechanism / indicators | Typical responses |
|---|---|---|
| High torque and drag | High inclination, doglegs, poor hole cleaning | Optimize trajectory, improve hole cleaning, reduce DLS, use RSS |
| Keyseating | Repeated pipe movement in doglegs creates grooves | Minimize doglegs, use keyseat wipers, careful tripping |
| Wellbore tortuosity | Excessive micro-doglegs from slide/rotate steering | Use RSS, optimize steering practices, smooth trajectory |
| Difficulty running casing/completion | High drag, tight spots, doglegs | Ream/condition hole, adjust trajectory, use buoyancy or rotation |
| Survey errors / collision risk | Inaccurate surveys, poor anti-collision | Use gyro surveys, quality control, re-survey if needed |
| Reservoir miss / poor placement | Geological uncertainty, poor geosteering | Improve models, use better LWD, adjust landing strategy |

***

## 10. Interview-ready explanations

### “Why do we drill directional and horizontal wells?”

> To reach targets that cannot be accessed vertically, to develop multiple wells from one location (especially offshore), to increase reservoir contact in thin or unconventional reservoirs, to avoid hazards and existing wells, and to improve recovery by better drainage and sweep.

### “Explain inclination, azimuth, MD, and TVD.”

> Inclination is the angle from vertical. Azimuth is the compass direction of the well in the horizontal plane. Measured depth is the distance along the wellbore, while true vertical depth is the vertical distance from the reference point. In deviated wells, MD is greater than TVD.

### “What is dogleg severity and why does it matter?”

> Dogleg severity is the change in well direction per unit length, usually in degrees per 30 meters or 100 feet. High DLS increases torque and drag, risk of keyseating, fatigue on drillstring and casing, and can make it difficult to run completion and production equipment.

### “What is the difference between MWD and LWD?”

> MWD measures wellbore and drilling parameters such as inclination, azimuth, toolface, temperature, and pressure. LWD measures formation properties such as gamma ray, resistivity, density, neutron, sonic, and sometimes pressure and fluid samples. Both provide real-time data while drilling.

### “What is geosteering?”

> Geosteering uses real-time LWD data and geological models to adjust the well trajectory while drilling, keeping the well in the best part of the reservoir. It is widely used in horizontal and unconventional wells to maximize contact with high-quality rock and avoid faults or water zones.

***

## Quick practice questions

1. Name three reasons to drill directionally.  
2. What is the difference between MD and TVD?  
3. Define dogleg severity.  
4. What is the main difference between a motor BHA and an RSS BHA?  
5. What data does MWD typically provide?  

### Short answers

1. Access targets under obstacles, offshore multi-well development, increase reservoir contact (horizontal wells), avoid hazards/existing wells, improve recovery, multilaterals, relief wells.  
2. MD is distance along the wellbore; TVD is vertical depth. In deviated wells, MD > TVD.  
3. Dogleg severity is the change in well direction (inclination/azimuth) per unit length, e.g., °/30 m or °/100 ft.  
4. A motor BHA steers mainly by sliding with a bent motor, while RSS steers while rotating the entire string, giving a smoother wellbore.  
5. Inclination, azimuth, toolface, downhole temperature and pressure, and often vibration/shock data.

***
