---
title: Conceptual Design of a Hypersonic VTOL Mars Rocket Aircraft
description: '"Ares Kestrel" — a two-crew, LH₂/LO₂ rocket aircraft for runway-free, point-to-point travel on Mars, built around a complete OpenVSP model.'
importance: 1
period: Jul 2026
affiliation: Modern Aircraft Configuration Design (course) · Beijing Institute of Technology
methods: [Configuration trade study, mass budget from OpenVSP MassProp, ideal rocket equation, thrust-to-weight through the burn]
tools: [OpenVSP, MATLAB, draw.io]
figures:
  - src: /assets/img/projects/mars-render.png
    caption: Ares Kestrel rendered from the OpenVSP geometry.
  - src: /assets/img/projects/mars-three-view.png
    caption: Top, side and front views.
  - src: /assets/img/projects/mars-layout.png
    caption: Labelled configuration — cranked-delta wing, two-crew canopy, payload and tank bay, twin aft engines and VTOL lift pods.
  - src: /assets/img/projects/mars-tanks.png
    caption: Internal arrangement of the payload, LH₂ and LO₂ tanks.
  - src: /assets/img/projects/mars-mission.png
    caption: Reference mission — launch, pitch-over, boost, cruise and glide, target operations, return and vertical landing.
  - src: /assets/img/projects/mars-mass.png
    caption: Mass budget closed against the OpenVSP MassProp total of 48,096 kg.
  - src: /assets/img/projects/mars-stations.png
    caption: Component point masses along the fuselage.
  - src: /assets/img/projects/mars-deltav.png
    caption: Ideal Δv against propellant mass fraction for three specific impulses, with the design point.
  - src: /assets/img/projects/mars-tw.png
    caption: Mars thrust-to-weight at gross, mid-burn and burnout mass, for 240 kN installed thrust.
  - src: /assets/img/projects/mars-precedents.png
    caption: Gross mass compared with Mars flight precedents.
  - src: /assets/img/projects/mars-propulsion.png
    caption: LH₂/LO₂ propulsion architecture — feed, thrust chamber, VTOL manifold and attitude control.
---

- Modelled the full configuration in **OpenVSP**: lifting body, cranked-delta wing, canted vertical
  tails, aft strakes, twin LH₂/LO₂ engines with bell nozzles, VTOL lift pods, a two-crew canopy,
  landing gear, and internal fuel, oxidizer and payload masses.
- Closed the mass budget with **MassProp**: **48,096 kg** gross, of which 10,000 kg LH₂ and
  25,000 kg LO₂ (72.8 % propellant), with a **500 kg** payload; wing span 17.83 m, area 48.86 m²,
  body length 15.9 m.
- With an assumed 450 s specific impulse the ideal **Δv is 5.74 km/s**. With 240 kN installed thrust,
  Mars **T/W rises from 1.35 at lift-off to 2.11 mid-burn and 4.94 at burnout**.
- Compared the concept with a ballistic hopper, a rotorcraft and a pure lifting body, and set out
  what a first-order design leaves open: gravity and drag losses, boil-off, reserves and trajectory
  optimisation.
