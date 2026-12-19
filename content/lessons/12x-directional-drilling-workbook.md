# Lesson 12X — Directional-drilling calculations and trajectory scenarios (workbook)

Work each problem first, then compare with the solution. All are designed to be realistic and interview-relevant.

> Note: Real directional planning uses specialized software and survey-quality controls. These exercises build conceptual understanding and calculation skills.

***

## Constants and formulas

Use these unless stated.

- **Dogleg severity (DLS)** (conceptual):  
  \[
  DLS = \frac{\text{Dogleg angle}}{\text{Length interval}}
  \]
  Common units: °/30 m or °/100 ft.

- **Build rate** (average):  
  \[
  \text{Build rate} = \frac{\Delta \text{Inclination}}{\Delta MD}
  \]

- **Simple horizontal displacement (for constant inclination segment)**:  
  For a segment of length \(L\) at constant inclination \(\theta\):  
  \[
  \text{Horizontal displacement} \approx L \times \sin(\theta)
  \]  
  \[
  \text{TVD contribution} \approx L \times \cos(\theta)
  \]

- **MD/TVD relationship (very simplified, single build from vertical to angle \(\theta\))**:  
  If build is approximately uniform from 0° to \(\theta\) over MD \(L\):  
  \[
  \text{Average inclination} \approx \frac{\theta}{2}
  \]  
  \[
  \text{TVD} \approx L \times \cos(\text{average inclination})
  \]  
  (This is a simplification for learning; real wells use survey-integration methods like minimum curvature.)

- **Torque-and-drag conceptual**:  
  Torque and drag increase with:
  - Higher inclination.
  - Higher dogleg severity.
  - Poor hole cleaning.
  - Longer high-angle sections.

***

## Section 1 — Build rate and dogleg severity

### Problem 1 — Average build rate
A well builds from 0° to 84° inclination over a measured depth interval of 1,200 m.  
Find average build rate in °/30 m.

**Solution**  
Total inclination change = 84°.  
Interval = 1,200 m.

Build rate per meter:  
\[
\frac{84}{1{,}200} = 0.07\ \text{°/m}
\]

Per 30 m:  
\[
0.07 \times 30 = 2.1\ \text{°/30 m}
\]

***

### Problem 2 — Dogleg severity between two surveys
Survey 1: MD = 2,400 m, inclination = 30°, azimuth = 10°.  
Survey 2: MD = 2,430 m, inclination = 33°, azimuth = 14°.  
Interval = 30 m.  
Approximate dogleg angle ≈ 5° (given for this exercise).  
Find DLS in °/30 m.

**Solution**  
Dogleg angle = 5° over 30 m.  
DLS = 5°/30 m.

*(In real work, dogleg angle is calculated from both inclination and azimuth changes using a dogleg formula; here we focus on DLS concept.)*

***

### Problem 3 — Is DLS acceptable?
Company limit for open hole: max 3.0°/30 m.  
From Problem 2, DLS = 5.0°/30 m.  
Is this acceptable? If not, what might you do?

**Solution (model answer)**  
No, 5.0°/30 m exceeds the 3.0°/30 m limit.  
Possible actions: reduce build rate, lengthen the build section, adjust trajectory to smooth doglegs, or use a different BHA (e.g., RSS with smoother steering). In existing wells, you might limit tripping speeds and monitor torque/drag closely.

***

## Section 2 — MD, TVD, and horizontal displacement (simplified)

### Problem 4 — TVD and HD for a constant-angle hold section
Hold section length = 1,500 m. Inclination = 80°.  
Find approximate: (a) TVD contribution, (b) horizontal displacement contribution.

Use:  
\[
TVD \approx L \cos(\theta),\quad HD \approx L \sin(\theta)
\]

**Solution**  
\(\theta = 80^\circ\), \(L = 1{,}500\ \text{m}\).

\[
\cos(80^\circ) \approx 0.1736,\quad \sin(80^\circ) \approx 0.9848
\]

(a) \(TVD \approx 1{,}500 \times 0.1736 = 260.4\ \text{m}\)  
(b) \(HD \approx 1{,}500 \times 0.9848 = 1{,}477.2\ \text{m}\)

***

### Problem 5 — Simple build-section TVD estimate
A build section runs from MD 1,000 m to 1,600 m (length 600 m), building from 0° to 60° uniformly.  
Estimate TVD contribution of this build section using average inclination.

**Solution**  
Average inclination ≈ \(60^\circ / 2 = 30^\circ\).  
Length \(L = 600\ \text{m}\).

\[
TVD \approx 600 \times \cos(30^\circ) = 600 \times 0.8660 = 519.6\ \text{m}
\]

*(Real wells use minimum-curvature or other survey-integration methods; this is for concept.)*

***

### Problem 6 — Total TVD and MD check
A simplified well:

- Vertical section: 0–800 m MD, inclination ≈ 0°.  
- Build section: 800–1,400 m MD, 0°→60° (use average inclination 30° for TVD).  
- Hold section: 1,400–2,400 m MD, constant 60°.

Find approximate total TVD.

**Solution**  
1) Vertical section (0–800 m, 0°):  
TVD ≈ 800 m.

2) Build section (600 m length, avg 30°):  
TVD ≈ \(600 \times \cos(30^\circ) = 600 \times 0.8660 = 519.6\ \text{m}\).

3) Hold section (1,000 m at 60°):  
TVD ≈ \(1{,}000 \times \cos(60^\circ) = 1{,}000 \times 0.5 = 500\ \text{m}\).

Total TVD ≈ \(800 + 519.6 + 500 = 1{,}819.6\ \text{m}\).  
Total MD = 2,400 m.

***

## Section 3 — Trajectory design scenarios

### Problem 7 — Required hold angle for a target displacement
Target horizontal displacement = 1,800 m.  
Planned trajectory:

- Vertical to 800 m MD.  
- Build from 800–1,400 m MD (600 m) from 0° to \(\theta\).  
- Hold from 1,400–2,600 m MD (1,200 m) at constant \(\theta\).

Assume average inclination in build = \(\theta/2\).  
Find \(\theta\) such that total HD ≈ 1,800 m (simplified).

Use:  
- HD_build ≈ \(600 \times \sin(\theta/2)\)  
- HD_hold ≈ \(1{,}200 \times \sin(\theta)\)

Solve approximately (trial and error or reasoning).

**Solution (model approach)**  
We need:

\[
600 \sin(\theta/2) + 1{,}200 \sin(\theta) \approx 1{,}800
\]

Try \(\theta = 60^\circ\):  
\(\sin(30^\circ) = 0.5\), \(\sin(60^\circ) = 0.866\).  
HD ≈ \(600 \times 0.5 + 1{,}200 \times 0.866 = 300 + 1{,}039 = 1{,}339\ \text{m}\) → too low.

Try \(\theta = 80^\circ\):  
\(\sin(40^\circ) \approx 0.643\), \(\sin(80^\circ) \approx 0.985\).  
HD ≈ \(600 \times 0.643 + 1{,}200 \times 0.985 = 386 + 1{,}182 = 1{,}568\ \text{m}\) → still low.

Try \(\theta = 90^\circ\) (horizontal):  
\(\sin(45^\circ) = 0.707\), \(\sin(90^\circ) = 1\).  
HD ≈ \(600 \times 0.707 + 1{,}200 \times 1 = 424 + 1{,}200 = 1{,}624\ \text{m}\) → still below 1,800 m.

Conclusion: with this geometry, 1,800 m displacement is not achievable; you would need either a longer hold section, earlier kickoff, or higher displacement design (ERD-style). This shows the interplay between KOP, build length, hold length, and angle.

***

### Problem 8 — Effect of moving kickoff point deeper
Same target displacement, but KOP is moved deeper (build starts later), with same build rate and hold length.  
Explain qualitatively how this affects achievable displacement and maximum inclination.

**Solution (model answer)**  
Moving KOP deeper shortens the available build+hold length to reach the same target. For the same build rate and hold length, this reduces achievable horizontal displacement. To compensate, you might need a higher maximum inclination (closer to horizontal), a longer hold section (if possible), or a higher build rate (within DLS limits).

***

## Section 4 — Torque, drag, and keyseat reasoning

### Problem 9 — Torque/drag comparison between two wells
Well A: max inclination 45°, max DLS 2°/30 m.  
Well B: max inclination 88°, max DLS 3.5°/30 m.  
Both have similar MD and formation.  
Which well will likely have higher torque and drag, and why?

**Solution (model answer)**  
Well B will have higher torque and drag because it has higher maximum inclination (more of the string is lying on the low side of the hole) and higher dogleg severity (more bending and contact forces). This increases friction, makes rotation and tripping harder, and raises stuck-pipe risk.

***

### Problem 10 — Keyseat risk interval
A well has a 150 m interval with average DLS = 4.5°/30 m and inclination changing from 30° to 55°. The driller reports repeated hang-ups at the same depth while tripping.  
What is the likely issue, and what would you check or recommend?

**Solution (model answer)**  
Likely issue: keyseat formation in the high-DLS interval. Repeated pipe movement has cut a groove, causing hang-ups.  
Checks/recommendations: review survey data and DLS, inspect pipe for wear marks, consider using a keyseat wiper, reduce unnecessary reciprocation in that interval, and evaluate future trajectory designs to limit DLS.

***

## Section 5 — Geosteering case studies (conceptual + simple numbers)

### Problem 11 — Staying in a thin reservoir
Reservoir top at TVD 2,200 m, thickness 12 m (TVD). Target is to stay in the upper 8 m of the reservoir.  
Current well TVD = 2,205 m, inclination = 88°. LWD shows you are approaching the top of the reservoir (shallower than expected).  
Should you build or drop, and why?

**Solution (model answer)**  
You are too shallow (above the target window) and close to the reservoir top. To stay within the upper 8 m of the reservoir, you should drop angle slightly (reduce inclination) to move the wellbore deeper in TVD while continuing along the reservoir, then re-adjust to maintain the desired path within the target.

***

### Problem 12 — Fault encounter
While drilling a horizontal lateral, GR and resistivity suddenly change, indicating a fault. The well may have moved out of the target zone.  
Name two immediate actions and two longer-term adjustments.

**Solution (model answer)**  
Immediate actions:  
- Pause drilling and evaluate LWD data and geological model.  
- Inform company representative and geoscience team; consider a short sidetrack decision window.

Longer-term adjustments:  
- Update the geological model with the fault location.  
- Adjust trajectory for future wells to avoid the fault or target a different compartment; consider a sidetrack if this lateral is no longer in economic target.

***

### Problem 13 — Water approach in a horizontal well
In a horizontal oil well, resistivity starts decreasing and water saturation indicators rise, suggesting approaching water.  
What steering response might you consider, and what production risk are you trying to reduce?

**Solution (model answer)**  
You might steer slightly up (drop angle or adjust azimuth) to stay away from the water zone, keeping the well in the oil column. The risk you are trying to reduce is early water breakthrough and high water cut, which can reduce oil production and increase water-handling costs.

***

## Section 6 — Anti-collision reasoning (no heavy math)

### Problem 14 — Minimum separation rule
Platform policy: minimum center-to-center separation between wells = 5 m at any depth.  
Your planned well passes within 3.5 m of an existing well at MD 1,800–1,900 m, considering uncertainty ellipses.  
Is this acceptable? If not, what would you do?

**Solution (model answer)**  
No, 3.5 m is less than the 5 m minimum, so it is not acceptable. You would modify the trajectory (change azimuth or inclination, adjust KOP, or change target) to increase separation, or change the drilling sequence. In some cases, you might re-survey the existing well to reduce uncertainty and re-evaluate separation.

***

### Problem 15 — Relief well concept (qualitative)
A relief well is drilled to intercept a blowing well.  
Why is survey accuracy and anti-collision especially critical here, and what additional challenges exist?

**Solution (model answer)**  
Survey accuracy is critical because the relief well must intersect the target well at a specific depth and location; errors could cause a miss and delay kill operations. Anti-collision is critical to avoid accidentally hitting other wells while maneuvering. Additional challenges include time pressure, possible well-control hazards near the blowing well, and the need for very precise ranging and interception techniques.

***

## How to use this for interviews

- For calculations: **state formula → show substitution → give result → add units**.  
- For scenario questions: use **mechanism → indicators → action → prevention**.  
- Be ready to explain: build rate, DLS, MD/TVD/HD relationships, why high DLS is bad, how geosteering keeps a well in target, and why anti-collision matters.
