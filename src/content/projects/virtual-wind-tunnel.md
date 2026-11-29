---
title: 'Virtual Wind Tunnel: Design and CFD Verification'
description: Sizing a small open-circuit wind tunnel and checking the design with 2-D and 3-D RANS CFD before any hardware is built.
importance: 2
period: Nov 2026
affiliation: Personal project
methods: [Wind-tunnel sizing, structured mesh generation, steady incompressible SST RANS, mesh-sensitivity check]
tools: [SU2, Python, MATLAB, PyVista]
figures:
  - src: /assets/video/tunnel-flow.mp4
    type: video
    poster: /assets/img/projects/tunnel-flow-poster.jpg
    caption: Particles flowing through the 3-D CFD solution of the empty tunnel.
  - src: /assets/img/projects/tunnel-streamlines.png
    caption: 3-D streamlines coloured by speed, from the settling chamber through the contraction and test section.
  - src: /assets/img/projects/tunnel-cfd-2d.png
    caption: 2-D velocity and gauge-pressure fields along the tunnel.
  - src: /assets/img/projects/tunnel-cfd-3d.png
    caption: 3-D quarter-domain solution — axial velocity on the symmetry plane.
  - src: /assets/img/projects/tunnel-mesh.png
    caption: Mesh verification — centre-line speed, test-section profile, mean speed and pressure loss on three meshes.
  - src: /assets/img/projects/tunnel-sizing.png
    caption: Sizing — volume flow, Reynolds number, required pressure rise and model blockage against speed and angle.
  - src: /assets/img/projects/tunnel-layout.png
    caption: Conceptual layout — settling chamber, 4:1 contraction, 200 × 200 mm test section, diffuser and fan housing.
---

- Sized a 1.8 m open-circuit tunnel: settling chamber, **4:1 contraction**, **200 × 200 mm** test
  section, a diffuser with a 4.8° half-angle and a fan allowance, with flow rate, Reynolds number,
  dynamic pressure, fan pressure and power scenarios, and the blockage of a 60 mm-chord test wing.
- Generated structured meshes in Python and ran **SU2** steady incompressible SST RANS in 2-D on
  three meshes (5.9k–23.7k cells), then a **3-D quarter domain** with symmetry planes (13k and 45k
  cells, near-wall y⁺ ≈ 1).
- Accepted results only with residuals below 1e-7, mass imbalance below 0.1 % and a mesh check.

| Quantity | 2-D (medium mesh) | 3-D (refined mesh) |
| --- | --- | --- |
| Test-section mean speed | 9.998 m/s | 9.993 m/s |
| Mass imbalance | 0.009 % | 0.048 % |
| Total-pressure loss | 2.60 Pa | 14.5 Pa |
| Mesh sensitivity (pressure loss) | 0.1 % | 0.5 % |

The contraction delivers the 10 m/s design speed with a uniform core. The 3-D pressure loss is about
five times the 2-D value, because corner and side-wall boundary layers matter. The tunnel is not yet
built, and the CFD covers the empty tunnel only.
