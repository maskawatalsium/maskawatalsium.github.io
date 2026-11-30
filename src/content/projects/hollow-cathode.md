---
title: Thermal and Discharge Characterisation of a 50 A LaB₆ Hollow Cathode
description: Designing, building and instrumenting a high-current, heater-less hollow cathode to measure how its emitter temperature and discharge change with current and xenon flow.
category: research
importance: 2
period: Jan 2024 – Jun 2025
affiliation: BSc thesis, North China Electric Power University · Supervisor Dr. Zhang Hui
methods: [Type-C (W-Re) thermocouples in the emitter, voltage–current and power sweeps, 0-D plasma-thermal model]
tools: [SolidWorks, AutoCAD, MATLAB, CNC and EDM machining]
status: Completed June 2025
figures:
  - src: /assets/video/hc-discharge.mp4
    type: video
    poster: /assets/img/research/hc-discharge-poster.jpg
    caption: The cathode running in xenon inside the vacuum chamber.
  - src: /assets/video/hc-viewport.mp4
    type: video
    poster: /assets/img/research/hc-viewport-poster.jpg
    caption: The discharge seen through the chamber viewport.
  - src: /assets/img/research/hc-mode-map.jpg
    caption: Discharge appearance across 20–50 A and 5–20 sccm. The plume-to-spot transition happens at about 30–35 A.
  - src: /assets/img/research/hc-20A.jpg
    caption: 20 A, 10 sccm — diffuse plume mode.
  - src: /assets/img/research/hc-40A.jpg
    caption: 40 A, 10 sccm — bright, concentrated spot mode.
  - src: /assets/img/research/hc-temp-vs-current.png
    caption: Measured emitter temperature against discharge current for 5, 10, 15 and 20 sccm xenon.
  - src: /assets/img/research/hc-temp-vs-time.png
    caption: Temperature at the three thermocouple positions (T1–T3) during warm-up to steady state.
  - src: /assets/img/research/hc-flow-10A.png
    caption: Temperature against xenon flow rate at 10 A.
  - src: /assets/img/research/hc-flow-30A.png
    caption: Temperature against xenon flow rate at 30 A.
  - src: /assets/img/research/hc-flow-40A.png
    caption: Temperature against xenon flow rate at 40 A.
  - src: /assets/img/research/hc-flow-50A.png
    caption: Temperature against xenon flow rate at 50 A.
  - src: /assets/img/research/hc-exp-model-5.png
    caption: Measured temperature and 0-D model prediction against discharge current at 5 sccm.
  - src: /assets/img/research/hc-exp-model-10.png
    caption: Measured temperature and 0-D model prediction at 10 sccm.
  - src: /assets/img/research/hc-exp-model-15.png
    caption: Measured temperature and 0-D model prediction at 15 sccm.
  - src: /assets/img/research/hc-exp-model-20.png
    caption: Measured temperature and 0-D model prediction at 20 sccm.
  - src: /assets/img/research/hc-model-temp.png
    caption: 0-D model — predicted temperature against discharge current for the four flow rates.
  - src: /assets/img/research/hc-schematic.png
    caption: Insert and orifice regions of the hollow cathode, as treated in the 0-D model.
  - src: /assets/img/research/hc-cad.jpg
    caption: SolidWorks model of the cathode assembly.
  - src: /assets/img/research/hc-cad-section.png
    caption: Section view showing the LaB₆ emitter inside the graphite tube and keeper.
  - src: /assets/img/research/hc-thermocouples.jpg
    caption: Type-C thermocouples routed through ports in the keeper to the emitter, orifice plate and tube.
  - src: /assets/img/research/hc-stand.jpg
    caption: The cathode on its mounting stand before installation.
---

Every Hall and ion thruster needs a hollow cathode, and its emitter temperature decides both
electron emission and lifetime. I designed a 50 A-class, heater-less cathode with a LaB₆ emitter
(Ø 6.3 × 25.4 mm) in a graphite tube and keeper, machined the parts by CNC and EDM, and fed Type-C
thermocouples through the keeper so the emitter could be measured while running.

Over 10–50 A and 5–20 sccm xenon the emitter ran at about **920–1,470 K** with a gradient of roughly
**400 K**. Temperature rose steadily with discharge current at every flow rate. The discharge showed
negative-resistance behaviour — voltage fell as current rose — and switched from plume to spot mode
at about **30–35 A**. A 0-D MATLAB plasma-thermal model of the insert and orifice regions followed
the measured trends but over-predicted temperature by about **18% at 50 A**, pointing to radiative and
conductive losses that a 0-D model leaves out.
