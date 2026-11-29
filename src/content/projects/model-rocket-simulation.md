---
title: Model Rocket Flight Simulation and Wind Study
description: The first stage of a model-rocket flight-computer project — simulating the flight in code before building any hardware.
importance: 6
period: Nov 2026
affiliation: Personal project
methods: [Flight simulation, steady-wind sensitivity study, logger data contract and test plan]
tools: [OpenRocket, Java, Python, MATLAB, PyVista]
figures:
  - src: /assets/video/rocket-wind-study.mp4
    type: video
    poster: /assets/img/projects/rocket-wind-study-poster.jpg
    caption: 3-D replay of the four wind cases.
  - src: /assets/img/projects/rocket-3d.png
    caption: Trajectories, apogee positions and landing points for winds of 1–4 m/s.
  - src: /assets/img/projects/rocket-profile.png
    caption: Baseline flight profile — altitude, vertical velocity and acceleration, with burnout, apogee and deployment.
  - src: /assets/img/projects/rocket-wind.png
    caption: Wind study — altitude, downrange drift, apogee and landing distance against wind speed.
---

- Wrote **Java exporters** that drive OpenRocket 24.12 headlessly, rerunning each simulation and
  exporting full time histories and flight events, with a Python pipeline for analysis and charts.
- Ran a baseline flight on an Estes A8-3 motor: apogee **50.6 m** at 3.48 s, top speed
  **29.3 m/s**, burnout at 0.73 s, flight time 15.9 s.
- Ran a **steady-wind study at 1–4 m/s** with turbulence off. The rocket weathercocks into the wind
  on the way up and drifts downwind under the parachute: landing distance grows about **10 m per
  1 m/s** of wind (9.6 m → 39.0 m), while apogee drops by only 3 %.
- Wrote the plan for the onboard logger — sensor channels, CSV data contract, bench tests, and how
  to compare body-frame accelerometer data with the simulated world-frame acceleration.

Simulations of OpenRocket's bundled example rocket; the flight-computer hardware is still at the
planning stage.
