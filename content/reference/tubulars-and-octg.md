# Tubulars and OCTG

OCTG means **Oil Country Tubular Goods**. The term covers the pipe and connections used to drill, case, complete and produce a well.

This note covers the main tubular families, their roles and the core calculations used in drilling and completions. Values are teaching examples, not a specification or selection guide.

## 1. Drill pipe

**Purpose:** transmit rotation and torque, carry weight on bit, and provide a flow path for drilling fluid.

- Common sizes range from about 2-7/8 in to 6-5/8 in OD; 5 in is a common size.
- Grades are often expressed by minimum yield strength, for example E-75, X-95, G-105 and S-135.
- Connections include API NC, FH and IF families, either threaded and coupled or integral joint.
- Design checks cover tension, torque, burst, collapse, fatigue and connection make-up.

**Key calculations:**

- Air weight comes from the pipe table in lb/ft.
- Buoyant weight:

\[
W_{\text{mud}} = W_{\text{air}} \times BF
\]

- Buoyancy factor:

\[
BF = 1 - \frac{MW}{65.5}
\]

where \(MW\) is mud weight in ppg and 65.5 is the approximate density of steel in ppg.

- Tensile capacity and torque capacity come from API tables and connection data. Compare the planned hookload, overpull and drilling torque with those limits, including a safety factor.

## 2. Heavy-weight drill pipe

**Purpose:** provide a transition between drill pipe and drill collars, add weight and stiffness, and reduce fatigue at the transition.

- Thicker wall and shorter joints than standard drill pipe.
- Used in the bottomhole assembly to smooth the stiffness change and improve stability.
- Still subject to tension, torque and fatigue checks.

## 3. Drill collars

**Purpose:** provide weight on bit, stiffness and keep the drill pipe in tension.

- Types include slick, spiral and non-magnetic collars.
- Spiral collars reduce contact area and differential-sticking risk.
- Non-magnetic collars are used around survey instruments.
- Collars are heavy and operate in compression, so buckling, connection strength and fatigue need checking.

## 4. Casing

**Purpose:** line the wellbore, isolate formations, support the wellhead and provide pressure integrity for later drilling and production.

- Common sizes range from about 4-1/2 in to 20 in and larger.
- API 5CT grades include H-40, J-55, K-55, N-80, L-80, C-90, T-95, P-110 and Q-125.
- Design loads include burst, collapse, tension, triaxial loading and thermal effects.

**Capacity and volume:**

Casing or tubing internal capacity in bbl/ft:

\[
C_{\text{cap}} = \frac{ID^2}{1029.4}
\]

Annular capacity in bbl/ft:

\[
C_{\text{ann}} = \frac{D_h^2 - OD^2}{1029.4}
\]

Volume:

\[
V = C \times L
\]

where \(ID\), \(OD\) and hole diameter \(D_h\) are in inches, and \(L\) is length in ft.

**Burst, collapse and tension:** use API formulas or approved design software with the required safety factors. A single load case is not enough; casing design checks the whole life of the well.

## 5. Tubing

**Purpose:** provide the production or injection conduit inside casing.

- Typical sizes range from about 1 in to 4-1/2 in OD.
- Grades are similar to casing, with corrosion-resistant alloys used in aggressive service.
- Design considers erosion, corrosion, scaling, pressure, temperature, artificial lift and future intervention.

## 6. Line pipe, flowlines and choke/kill lines

- **Line pipe** is used for surface flowlines and gathering lines.
- **Choke and kill lines** connect the BOP stack to the choke manifold and kill line. They are pressure-control equipment and must be rated for the expected service.
- These items are outside the main OCTG design scope but are part of the tubular and pressure system.

## 7. Core formulas used across tubular work

**Hydrostatic pressure:**

\[
P_h = 0.052 \times MW \times TVD
\]

**Equivalent mud weight:**

\[
EMW = \frac{P}{0.052 \times TVD}
\]

**Strokes to displace a volume:**

\[
\text{Strokes} = \frac{V_{\text{to displace}}}{ \text{Pump output per stroke}}
\]

**String weight and overpull:**

\[
W_{\text{mud}} = W_{\text{air}} \times BF
\]

\[
\text{Max overpull} = \text{allowable tension} - W_{\text{mud}}
\]

The allowable tension should include the company safety factor and connection limits, not just pipe-body yield.

## 8. Design checks and limitations

A tubular is not selected on one number. Checks normally include:

- Internal pressure and burst.
- External pressure and collapse.
- Axial tension and compression.
- Triaxial stress at critical points.
- Connection strength and make-up torque.
- Fatigue, wear and corrosion allowance.
- Running, landing and future intervention loads.

These notes do not replace API standards, company design manuals or independent review.
