---
title: 'Airfoil Comparison: The Effect of Camber'
description: How camber changes lift and drag when thickness and flow conditions are held fixed — XFOIL viscous analysis plus my own panel-method flow solver.
importance: 3
period: Nov 2026
affiliation: Personal project
methods: [Viscous airfoil analysis, Hess–Smith panel method, Kutta condition, polar post-processing]
tools: [XFOIL, Python, MATLAB]
figures:
  - src: /assets/video/airfoil-alpha-sweep.mp4
    type: video
    poster: /assets/img/projects/airfoil-alpha-sweep-poster.jpg
    caption: Flow around the NACA 4412 as the angle of attack sweeps from −4° to 12° (panel method).
  - src: /assets/img/projects/airfoil-flow-three.png
    caption: Streamlines and local speed around the NACA 0012, 2412 and 4412 at 6°.
  - src: /assets/img/projects/airfoil-flow-4412-cp.png
    caption: NACA 4412 flow field and surface pressure distribution.
  - src: /assets/img/projects/airfoil-summary.png
    caption: Lift, drag, drag polar and lift-to-drag ratio for the three sections.
  - src: /assets/img/projects/airfoil-ld.png
    caption: Lift-to-drag ratio against angle of attack, with each section's maximum marked.
  - src: /assets/img/projects/airfoil-lift.png
    caption: Lift curves.
  - src: /assets/img/projects/airfoil-drag.png
    caption: Drag curves.
  - src: /assets/img/projects/airfoil-polar.png
    caption: Drag polars.
  - src: /assets/img/projects/airfoil-shapes.png
    caption: The three 12 %-thick sections with 0 %, 2 % and 4 % camber.
---

I compared three 12 %-thick NACA sections — **0012, 2412 and 4412** — with XFOIL at Re = 500,000
(Ncrit = 9), sweeping −4° to 12° in 1° steps; all 51 points converged. I built XFOIL 6.99 from
source, scripted the runs, parsed the polars in Python, and wrote a **Hess–Smith panel method** to
draw the streamlines and surface pressure, cross-checking its lift against XFOIL.

| Airfoil | C_L at 0° | Max L/D | at α |
| --- | --- | --- | --- |
| NACA 0012 | 0.00 | 61.8 | 6° |
| NACA 2412 | 0.23 | 88.9 | 5° |
| NACA 4412 | 0.46 | 108.6 | 7° |

- Each 2 % of camber adds about **0.23** to the zero-angle lift coefficient.
- The 4412's peak L/D is **76 % higher** than the symmetric section's at these conditions.
- The panel-method lift matches XFOIL exactly for the 0012 and is about 10 % high for the cambered
  sections — the expected gap when viscosity is ignored.

A numerical study, not a wind-tunnel validation; the flow images come from the inviscid panel method.
